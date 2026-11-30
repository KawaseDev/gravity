// @ts-nocheck
/*
 * Antigravity v2.34.0 — Pre-build ES Module (20_chat_steps_and_diff_ui)
 * Description: Chat steps, code blocks, diff presentation UI
 * Top-level functions: 282 | JSX elements: 1162 | Exports: 116 | Imports from 19 modules
 */

import { React, ReactDOM } from "../runtime/vendors";
import { __S } from "../runtime/sharedState";
import {
  codeiumCommonPb,
  create,
  fromBinary,
  useAgentManagerServices,
  useAgentManagerServicesContext,
  equalityFn,
} from "./01_closure_runtime_and_contexts";
import { cortexPb } from "./03_protobuf_schemas_b";
import {
  extractRunCommandStep,
  getGenericStepRenderInfo,
  isBlankOrGenericCommand,
  trajectoryFileDiffsSelector,
  getUriBasenameOrRaw,
  formatStepRenderTitle,
  selector2,
  getEffectiveStepCase,
  artifactSnapshotsSelector,
  backgroundTasksSelector,
  resolveTypedTrajectoryStep,
  analyticsEvents,
  isPlannerResponseError,
  uiErrorIds,
  generateUuid,
  resolveLanguageFromPath,
  parseUri,
  geminiCoderTrajectoryPb,
  lowercaseSentenceStart,
  timestampDate,
  UriUtils,
  normalizeUri2,
  tryNormalizeUri,
  areUrisEqual,
  accumulatedSectionsSelector,
  toFileUri,
  tryToFileUri,
  matchUriAuthority,
  URI,
  findBackgroundTaskById,
  sliceContainsLastStep,
  stripUriFragment,
} from "./04_protobuf_xstate_diff";
import {
  resolveKeybindingModifiers,
  formatKeybinding,
  MarketplaceCustomizationSchema,
  asWorkspaceUri,
  asWorkspaceUri2,
  useFeatureManager,
  useLatestRef4,
  extUriRelativePath,
  UploadToDriveRequestSchema,
  ResolveContextUriRequestSchema,
  joinClassNames,
  InlineFileSchema,
  parseCssStyleString,
  isRemoteCustomizations,
  ObservableState,
} from "./05_connectrpc_services";
import {
  findSidePanelTabContent,
  getDiffSource,
  unwrapUrl,
  ScreenReaderOnly,
  recordUiClientError,
  useFileSystemProvider,
  slice,
  setSelectedDiffViewModeId,
  toggleFileTreeExpand,
  objectUrlFromSafeSource,
  expandFileTreeUris,
  setIsFindBarVisible,
  setFileTreeScrollTop,
  setFileTreeSelectedFromTree,
  removeNotification,
  setFileTreeFilterQuery,
  formatDiffSourceLabel,
  editFileComment,
  setFileTreeFilterResolution,
  createPanelScope,
  toggleFileTreeFilterExpand,
  clearSidePanelFocusRequest,
  getSidePanelPane,
  getPanelScopeKey,
  getTrajectorySummary,
  setSidePanelOpen,
  setContent2,
  findBrowserOrAgentTabId,
  updateDirectoryContents,
  setElementPrefixedAttribute,
  openSidePanelAndActivateTab,
  ReactReduxContext,
  getStepError,
  getSidePanelViewMode,
  resultEqualityCheck,
  useStore,
  selectSidePanelCustomView,
  useDispatch,
  recordLspJump,
  useSelector,
  stepLspNavigation,
  useObservableSelector,
  formatErrorMessage,
  useStoreState,
  hasSidePanelFocusRequest,
  EMPTY_FILE_TREE_STATE,
  useObservableState,
  openUrlInNewTab,
  useShowNotification,
  selectSidePanelTabContent2,
  useTokenizationService,
  getMcpAppTabId,
  selectFileViewState,
  useTokenizationState,
  selectReviewChangesState,
  clearPendingAnnouncement,
  resolveBattleModeInfo,
  options,
  announceToScreenReader,
  skipToken,
  setSearchTerm,
  announceScreenReaderThrottled,
  goToNextMatch,
  prefersReducedMotion,
  goToPreviousMatch,
  FileSystemProvidersContext,
  setOptions,
  useProjectManagementService,
  battleWorktreeDiffApi,
  parseEditorState,
  setMatches,
  triggerFindFocus,
  useNuxesProvider,
  addFileComment,
  deleteFileComment,
  clearPendingBattleWinnerSurvey,
  EMPTY_FIND_MATCHES,
  toggleSubagentExpanded2,
  expandSubagent2,
  setActiveCommentTarget,
  selectArtifactComments,
} from "./06_redux_settings_zod";
import {
  SymbolIcon,
  getGoogleProductIconUri,
  renderIconFromUri,
  hashStringCached,
  escapeRegExp,
  isTextBlockScopeWithLabel,
  createQuoteScopeItem,
  getInlineMediaDataUrl,
  safeAttrPrefix,
  dataUrlToUint8Array,
  formatUserInputPreview,
} from "./07_icons_and_svg_primitives";
import {
  useLazyGetConversationFileDiffsQuery,
  dirname,
  api2,
  extractTextFileContents,
  getBinaryFileBlobUrl,
  LoadingSpinner,
  LogoComponent,
  LogoComponent2,
  LogoComponent3,
  TerminalSquareIcon,
  SymbolOrTerminalIcon,
  LogoComponent5,
  LogoComponent6,
  findSideQuestionParentCascadeId,
  api3,
  editorStateJsonToChunks,
  insertContextScopeMention,
  api8,
  vcsApi,
  isEditorStateEmpty,
  useGetFileContentsQuery,
  watchDirectoryChanges,
  isSameDay,
  differenceInCalendarDays,
  selectVcsResolvedState,
  AgentServiceContext,
  useRecordError,
  clearLexicalEditor,
  differenceInMinutes,
  floor,
  focusEditorWithoutScroll,
  recordInlineCardAnswer,
  timestampToMillis,
  clearInlineCardAnswer,
  formatDuration,
  setInlineCardError,
  clearInlineCardError,
  selectColorThemeMode,
  isElement,
  isHTMLElement2,
  useLspHover,
  usePortalContainer,
  isShadowRoot,
  useLspDefinition,
  defaultDownloadFeature,
  getElementComputedStyle,
  LogoComponent8,
  useContextMenuPopup,
  isWebKit2,
  isLastTraversableNode,
  useGetTurnDiffSummaryQuery,
  useLazyGetTurnFileDiffQuery,
  parseUri2,
  getParentNode,
  getOverflowAncestors,
  parseDiffGroupSources,
  getNextReadyNux,
  uriFromFilePath,
  selectParentConversationId,
  useResolveCommandPluginQuery,
  isEqual,
  useAgentServiceContext,
  removeTrailingPathSeparator,
  basename2,
  getFileContentsError,
  useFirstWaitingPermissionSubagent,
  isEqualOrParent2,
  getNormalizedFolderUris,
} from "./08_ui_primitives_floating_date";
import {
  useDraggableFileScopeItem,
  isInteractiveElement2,
  Button,
  useBookmarkTargetUrl,
  useBuildBindings,
  HoverPreviewPopover,
  ContextMenu,
  LinkWrapper,
  MediaContextMenu,
  ImageContextMenu,
  CompactTooltipBaseUi,
  classifyUrlBadge,
  CortexStepHandlerContext,
  useCortexStepHandler,
  ScrollToBottomButton,
  Modal,
  useFloating,
  useConversationId,
  isPlainLeftClick,
  useArtifactFileAccessMode,
  canOpenUrlExternally,
  TooltipProvider2,
  useConversationLocation,
  BrowserPaneContext,
  HoverOverlay,
  useBrowserPane,
  HoverOverlayTrigger,
  useLinkOpenMenuLabels,
  HoverOverlayPortal,
  useCanvasActionHandler,
  HoverOverlayPositioner,
  useLinkOpenPolicy,
  HoverOverlayPopup,
  VoiceRecordButton,
  isEditableElement,
  isInsideAriaModal,
  TruncatedPath,
  useScrollOverflow,
  HorizontalScrollFade,
  FileOrFolderIcon,
  whileElementsMounted,
  createArtifactRef,
  copyImageToClipboard,
  offset,
  normalizeContextMenuItems,
  shift,
  flip,
  TEXT_FILE_EXTENSIONS,
  copyTextToClipboard,
  IMAGE_FILE_EXTENSIONS,
  VIDEO_FILE_EXTENSIONS,
  AUDIO_FILE_EXTENSIONS,
  getFileKindFromExtension,
  getArtifactIconName,
  isUserUploadedArtifactUri,
  formatArtifactDisplayName,
  isBookmarkUrlUri,
  nextLinkOpenGeneration,
  isOfficeDocumentUri,
  useAgentStateProvider,
  getSnapshotBookmarkUrl,
  findArtifactSnapshot,
  getUrlHostname,
  buildArtifactUrl,
  isDocumentArtifact,
} from "./09_agent_state_and_modals";
import {
  useClaimScrollContainer,
  ArtifactCascadeContext,
  FileLinkPill,
  ArtifactServiceProvider,
  ArtifactsViewProvider,
  useLogEvent,
  useLogObservabilityData,
  useSyncedObservableState,
  useLogClickEvent,
  useOptimisticTrajectory,
  useApplyOptimisticRemoveQueuedMessage,
  getCachedFileBytes,
  useResolveAgentMsgId,
  useReadFile,
  useFileChangeNonce,
  svgToDataUrl,
  resolveArtifactFileUri,
  useFileBlobUrl,
  shouldStretchSvgToPane,
  useStableUuid,
  extractQuotableRange,
  classifyLinkTarget,
  wrapMarkdownLinkSpaces,
  useOpenUrlHandlers,
  InputBoxContext,
  useArtifactsViewContext,
  useCssVariablesProvider,
  ScrollContainerContext,
} from "./10_window_render_artifacts";
import {
  isTargetWithinContainer,
  useCommandHandler,
  Popover,
  PopoverTrigger2,
  PopoverContent,
  useCommandMetadata,
  useKeybindingLabel,
} from "./11_tanstack_dnd_browser_history";
import {
  computeSelectionPopupAnchor,
  useAnyCascadeRunning,
  buildScrollableHtmlDocument,
  useParentCascadeId,
  useSubagentSummary,
  Link,
  HtmlSandboxFrame,
  LexicalMessageInput,
  CommentCard,
  DraftCommentHighlights,
  AnchoredCommentHighlights,
  FloatingCommentBox,
  CommentBubbleGutter,
  setInFlightUriResolution,
  useTrajectoryTitle,
  useCurrentProjectId,
  useActiveDraftSelection,
  useOpenConversation,
  useIsCascadeKilled,
  BASE_INPUT_EDITOR_CONFIG,
  CommentBox,
  PendingCommentItem,
  inFlightUriResolutions,
  useCascadeActivityState,
  SelectionPopup,
  buildCosCanvasHtmlDocument,
  useOpenConversationFromSource,
  formatProviderUriKey,
  cacheResolvedContextItem,
  getCachedContextItemByUri,
  useIsAuxPaneRedesignEnabled,
  clearInFlightContextResolve,
  FindContext,
  usePanelScope,
  InputRegistryContext,
  CommentsContext,
  useContextProviders,
  useJsonStableMemo,
  useActiveCascadeId,
  useGetActiveCascadeId,
  useIsSidePanelPopover,
  useNavigateToPlugin,
  createOverlayCommentSelection,
  useDraftCommentSelection,
  useOnCommentScopeChange,
  useCommentBubbleLayout,
  useCommentScope,
  useSortedChildTrajectoryIds,
  useVoiceDictation,
  useActiveSubagentIds,
  useIsTouchInput,
  useGetConversationEnvironmentId,
} from "./12_comments_find_editor";
import {
  useCopyToClipboard,
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  useIsMac,
  useClaimCustomFind,
  useAuxPaneFeatureFlags,
  useResolvedPanelScope,
  useOpenAuxTab,
  useBrowserPane2,
} from "./13_dev_controls_and_flags";
import {
  findInstalledPluginBySource,
  findPluginById,
  isPluginBundle,
  DropdownMenu,
  OverlayScrollbar,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  getPluginReadyStatus,
  useConversationTerminals,
  OverlayMenuSubmenu,
  OverlayMenuSubmenuTrigger,
  useConversationTerminalScope,
  useMcpServerStates,
  McpConfigModal,
  getPluginMcpVariableSpecs,
  useInterval,
  usePluginConnections,
  formatDepotCautionMessage,
  useAgentExecutionConfig,
  useSelectedModelConfig,
  useCascadeConfig,
  getCatalogEntryId,
  isSkillCatalogEntry,
  CAUTION_DISPLAY_LABELS,
  isBuiltinPluginPath,
  useTerminalStore,
  formatGeminiDisplayPath,
  getGoogle3DepotPath,
  getDepotPathCautions,
  createPluginMcpVarsRequest,
  getPluginId,
} from "./14_terminal_settings_onboarding";
import {
  BattleModeTurnMarkers,
  VoiceChatMarker,
  HeaderButtonIcon,
  getSourceStepIndex,
  ShimmerText,
  beforeTurnMarkers,
  getStepCreatedAtMs,
  getStepFileUris,
  isEditTrajectoryStep,
  CustomViewHeaderTitle,
  isStepInProgress,
  isInvokeSubagentStep,
  isActiveToolStep,
  isBrowserSubagentStep,
  getStepCategory,
  useBattleModeSession,
  isMediaStep,
  isHiddenTrajectoryStep,
  useSubConversationLabel,
  hasVisibleToolSteps,
  useIsBattleModeFork,
  isMediaOrInteractiveStep,
  getStepDisplayMode,
  getTurnEndTimeMs,
  isCollapsibleToolGroup,
  findMidTurnStopTimeMs,
  continuesIntoNextVoiceTurn,
  getStepsTargetNoun,
  findLastFinalPlannerStep,
  getLatestStepFocusTitle,
  interleaveMidTurnMarkers,
  groupToolAndTextSteps,
  getLeadingSteps,
  getVoiceChatMarkerKey,
  useIsVoiceRelayEnabled,
  getLeadingSystemSteps,
  useVoiceChats,
  getTrailingSteps,
  anchorVoiceChatsToSteps,
  getStepsDurationMs,
  getSegmentExecutionId,
  segmentStepsByExecution,
  buildExecutionSegmentKeys,
  splitTurnStepsIntoParts,
  getLastVisibleToolSegment,
  hasCollapsibleTailToolGroup,
} from "./15_xterm_terminal_engine";
import {
  useVcsUiStrategy,
  useIsMendelExperimentEnabled,
  useConversationWorkspaceUris,
  SplitActionButton,
  FileThemeIcon,
  useCacheBustedImageUrl,
  useTerminalFeatureConfig,
  useIsLsWindows,
  useAutomationsNavigation,
  useOpenExternalLink,
  useHiddenNuxes,
  useValidProjectId,
  findInstalledSkill,
  useArtifactRef,
  getInstalledSkillDir,
  getSkillDiscoverySources,
  useArtifactIconName,
  useIsAgentRunning,
  useMermaidDiagramComponent,
  useOptionalCustomizationsStore,
  useTerminationReason,
  useArtifactSnapshots,
  buildMarketplaceItemRoute,
  useIsCoordinator,
  useTrajectoryId2,
  useVcsSubscription,
  useCancelInvocationSuppressor,
  getStepsIndexRange,
  useConversationProjectId,
  groupStepsIntoTurns,
  useSelectedProjectEnvironment,
  useProjectWorkspaceUri,
  useGroupedStepTurns,
  useCurrentWorkspaceUri,
  useBrowserLinkTarget,
  useArtifactsDir,
  useCustomizationsStore,
  useOpenLink,
  useWorkspaceFolderUris2,
  useAgentConversationId,
  useInsertPromptIntoEditor,
  useConversationWorkspaceUri,
} from "./16_customizations_fastpick_sidebar";
import {
  BaseConversationPill,
  CosCanvasBanner,
  useVirtualizer,
  isCosCanvasPath,
  unified,
  normalizeLocalFileUri2,
  feature2,
  useTokenizedLines,
  getUriDirectorySegments,
  cosCanvasBrainIds,
  useEmbedDownloadHandler,
  useEmbedInteractionHandler,
  remarkParse,
  remarkGfm,
  queryPrintRootElement,
  expandPrintRootElements,
} from "./17_markdown_unified_remark";
import {
  AgentStatusSpinner,
  TransitionText,
  MemoizedCascadeStepItem,
  InlineCommentSpacer,
  McpAppResourceView,
  CompactionNotice,
  AnimatedCollapse,
  CollapsibleSection2,
  UserInputStepView,
  UserInputStep,
  AgentStatusIcon,
  HighlightedCommandLine,
  ThinkingProcessSection,
  useUpdateConversationAnnotations,
  SUBAGENT_DISPLAY_META,
  CommentableContent,
  extractAgentEmbedSrcs,
  stripLeadingSlash,
  useResolveAuxPaneSidecarView,
  useOpenSidecarView,
  StepTextTransitionProvider,
  useOpenAuxPaneSidecarLink,
  useCancelCascade,
  CustomMarkdown,
  PillButton,
  useTextSelection,
  useRelativeTimestamp,
  useCascadeUserInteraction,
  getToolCallLabel,
  useLiveStepAutoOpen,
  useShowBrowserSubagents,
  widenNestedCodeFences,
  useKeybindingMatcher,
  ProgressUpdatesContext,
} from "./18_mcp_and_tool_cards";
import {
  CustomFileViewer,
  useUrlArtifacts,
  CascadeSystemMessageToolbar,
  TrajectoryDebugStats,
  NuxCardOverlay,
  McpAppPaneStatus,
  DeclaredPermissionsModal,
  OverlayScrollableContainer,
  useCustomFileViewer,
  getTextOffsetInNode,
  useTurnForkActions,
  resolveTextOffset,
  normalizeFileUri,
  getIdentifierAtColumn,
  findIdentifierMatchesInLine,
  getCodePositionFromPoint,
  getLineRangeBoundingRect,
  usePeekReferencesPanel,
  SideQuestionActionsContext,
  useResponseFeedback,
  VirtualizedCodeLineRow,
  useFileViewerWordWrap,
  useFileViewerFindHighlights,
  useExecutionStatusText,
  useFileViewerSelection,
  AgentLoadingIndicator,
  useLaunchMcpApp,
  useChatPills,
  buildSidecarAnalyticsExtra,
  hasDeclaredSidecarPermissions,
  useRunningActivityStatus,
  useCloseInTabSidebar,
  useFileExtension,
} from "./19_onboarding_and_chat_steps_a";
import { PluginDisabledBadge, PluginSuggestionCardLoading } from "./21_workflows_and_panels";
export let OverviewPanelContent;
export let HeaderActionButtons;
export let VirtualizedLogViewer;
export let ActionIcon;
export let BackgroundTaskOutputView;
export let FilePathBreadcrumbs;
export let HeaderTitle;
export let HeaderTitle3;
export let HeaderTitle4;
export let FileTitle;
export let HeaderTitle5;
export let InlinePermissionCard;
export let MarkdownRenderer2;
export let SubagentPermissionCard;
export let SidebarSection;
export let BackgroundTaskHeaderTitle;
export let EmptyListMessage;
export let SidePanelHeaderTitle;
export let McpAppView;
export let CommentableImageViewer;
export let SidePanelArtifactView;
export let ArtifactHeaderTitle;
export let TrajectorySliceView;
export let ArtifactListSkeleton;
export let SidebarArtifactsSection;
export let BackgroundTasksSection;
export let useOpenDiffFile;
export let TerminalPasswordWarning;
export let InteractiveQuestionCard;
export let TerminalsHeaderTitle;
export let TerminalHeaderActions;
export let ChangedFilesList;
export let Feature;
export let useFileContents;
export let ArtifactPreviewFallback;
export let useRestoreScrollPosition;
export let DocumentsSection;
export let useResolveArtifactUrl;
export let PdfArtifactViewer;
export let AudioFilePlayer;
export let Component2;
export let useSidePanelFileTreeState;
export let artifactAcceptCommand;
export let useFocusComposerOnClick;
export let useScopedOpenAuxTab;
export let useArtifactViewHeader;
export let useOpenReviewChangesTab;
export let useCascadeContextValue;
let NAMED_JSDOC_TAGS;
let style6;
let RecordingArtifactViewer;
let useLocalFileTreeState;
let AUDIO_VIDEO_FILE_EXTENSIONS;
let InlineApprovalCardBody;
let ResourceItem;
let VALID_PLAN_STEP_STATUSES;
let ForkableConversationTurn;
let MODIFIER_AND_TAB_KEYS;
let FloatingListContext;
let HtmlSelectionPopup;
let EMPTY_DIFF_GROUPS;
let AccumulatedItemRow;
let numberFormat;
let containsDomNode;
let FadeScrollContainer;
let CHECKBOX_TO_STEP_STATUS;
let numberFormat2;
let AudioArtifactViewer;
let InlineCardStatusView;
let PdfArtifactContainer;
let BackgroundTaskCommandHeader;
let ArtifactNoPreviewFallback;
let FileBreadcrumbSegment;
let InlineCardQuestionBody;
let ProgressUpdatesTimeline;
let AgentTextMessageBubble;
let HtmlArtifactViewer;
let ProgressUpdatesCollapsible;
let ArtifactContentRenderer;
let ArtifactNuxOverlay;
let StepPlanStatusIcon;
let ArtifactOpenErrorView;
let StepPlanItem;
let ArtifactReviewCommentItem;
let CustomSidePanelHeader;
let ArtifactReviewPopover;
let StepPlanCard;
let StepPlanProgressRing;
let AnnotatableImage;
let HeaderOverflowMenuContent;
let StepPlanChip;
let HeaderOverflowActionItem;
let McpAppViewInner;
let InlineCardExpiryBadge;
let InlinePermissionSlot;
let ArtifactViewHeader;
let InlineCardInteractiveView;
let ImageCommentMarker;
let EmptyArtifactPlaceholder;
let TurnArtifactCardList;
let MemoizedInlineCard;
let ArtifactView;
let ToolGroupElapsedTimer;
let BubbleArtifactCardList;
let StepStatusLabel;
let MessageTimestamp;
let ClearedStepNotice;
let ImageArtifactViewer;
let ToolGroupCollapsible;
let AgentErrorMessageBubble;
let TurnDiffProactiveSync;
let EphemeralToolStatus;
let AgentStepMessageBubble;
let StepGroupList;
let PendingUserMessages;
let WorkedForCollapsible;
let ForkableConversationTurn2;
let ConversationTurn;
let isValidBoundingRect;
let STEP_PLAN_CHECKBOX_REGEX;
let clampRectToBounds;
let inlineCardStepCache;
let noopStoreSubscribe4;
let clampRectsToBounds;
let ArtifactSidebarItem;
let CompositeContext;
let DYNAMIC_UI_ARTIFACT_ORIGIN;
let ArtifactListSkeletonItem;
let decodedUserInputCache;
let horizontal;
let useScrollContainerHeight;
let EMPTY_DIFF_GROUPS_RESULT;
let vertical;
let DynamicUiRenderer;
let ArtifactSidebarList;
let both;
let CosCanvasArtifactViewer;
let hasNonEmptyEditableInput;
let useLayoutEffect3;
let SidebarBackgroundTasksList;
let getOptionShortcutKey;
let BLANK_LINE_REGEX2;
let EMPTY_TOKENIZED_LINES;
let serverHandoffComplete;
let MarkdownArtifactViewer;
let MARKDOWN_ATX_HEADING_REGEX;
let getNextOptionShortcutKey;
let count;
let URI_SCHEME_PREFIX_REGEX2;
let MARKDOWN_CODE_FENCE_REGEX;
let getQuestionOptionRowClassName;
let genId;
let HTTP_URL_REGEX;
let MARKDOWN_TABLE_REGEX;
let EMPTY_INLINE_CARD_LOOKUP;
let QuestionOptionsList;
let DATA_OR_BLOB_URI_REGEX;
let MARKDOWN_LIST_ITEM_REGEX;
let FindInPaneProvider;
let useId2;
let DraggableFileTitle;
let PARAGRAPH_BREAK_REGEX;
let CodeFileViewer;
let useLayoutEffect4;
let BATTLE_WINNER_SURVEY_REASONS;
let ArtifactUpdateNotice;
let ArtifactDownloadButton;
let SCROLL_INTERRUPT_EVENTS;
let ChangedFilesSection;
let BattleWinnerSurveyCard;
let FloatingNodeContext2;
let DocumentsInfoTooltip;
let AgentLiveStatusRow;
let BattleWinnerSurvey;
let FloatingTreeContext2;
let ExecutionSegmentView;
let TurnChangedFilesCard;
let DISCOVERY_CATEGORY_LABELS;
let OverviewScrollContainer;
let EMPTY_TURN_PENDING_INPUTS;
let useObservableProviderLookup;
let safePolygonIdentifier;
let AgentMessageBubble;
let dateTimeFormat4;
let steps;
let FileTreeNode;
let SidebarSubagentNode;
let MDAST_BLOCK_CONTAINER_TYPES;
let dateTimeFormat5;
let SubagentsSection;
let MDAST_INLINE_WRAPPER_TYPES;
let dateTimeFormat6;
let TurnDiffSummaryCard;
let useLayoutEffect5;
let TerminalsSection;
let remarkGfmParser;
let dateTimeFormat7;
let TrajectoryTurnView;
let KNOWN_JSDOC_TAGS;
let setCurrentId;
let UploadsSection;
let MEDIA_DATA_URL_REGEX;
let ChatDateSeparator;
let PLUGIN_ICON_BY_NAME;
let HORIZONTAL_RULE_REGEX;
let activePrintCleanup;
let lockCount;
let EMPTY_DIRECTORY_CONTENTS;
let LONG_DASH_DIVIDER_REGEX;
let printRequestGeneration;
let OPTION_LETTER_LABELS;
let PERMISSION_ACTION_VERBS;
let SHORT_DASH_DIVIDER_REGEX;
let cleanup;
let observableState5;
let PERMISSION_ACTION_PHRASES;
let CODE_FENCE_START_REGEX;
let bubbleHandlerKeys;
let formatPermissionPromptTitle;
let MARKDOWN_HEADING_LINE_REGEX;
let useArtifactHeaderActions;
let captureHandlerKeys;
let EMPTY_INLINE_CARD_ANSWERS;
let DOWNLOAD_DETAIL_LABELS;
let JSDOC_TAG_TOKEN_REGEX;
let normalizeProp;
let MARKDOWN_LINK_OR_AUTOLINK_REGEX;
let STEP_PLAN_STATUS_LABELS;
let MARKDOWN_OR_GOLINK_REGEX;
let LOGO_FALLBACK_COLORS;
let MARKDOWN_BLOCK_SYNTAX_REGEX;
let useLayoutEffect6;
let MARKDOWN_ESCAPE_CHARS_REGEX;
let preventAndStopEvent;
let EMPTY_JSDOC_BODY;
let isTargetInCurrentTarget;
let useNormalizedBoxDrag;
let EMPTY_PENDING_USER_INPUTS;
let IMAGE_MIME_SUBTYPE_MAP;
let useLogArtifactRendered;
let RESERVED_CARD_DECISION_IDS;
let SafeReact2;
let toDOMRect;
let DEFAULT_EMPTY_PENDING_USER_INPUTS;
let setCascadeId2;
let DEFAULT_APPROVAL_CARD_OPTIONS;
let NOOP_FORK_PROPS;
let useInsertionEffect2;
let useLayoutEffect7;
let DISABLED_BROWSER_PANE_CONTEXT;
let TAG_PILL_VARIANT_CLASSES;
function useLspDefinitionNavigation(options) {
  var store = React.useContext(ReactReduxContext)?.store,
    getDefinition = useLspDefinition(),
    ref = React.useRef({
      ...options,
      store: store,
      getDefinition: getDefinition,
    }),
    ref2 = React.useRef(null),
    ref3 = React.useRef(null);
  React.useLayoutEffect(() => {
    ref.current = {
      ...options,
      store: store,
      getDefinition: getDefinition,
    };
  });
  React.useEffect(() => {
    ref2.current?.abort();
    ref2.current = null;
    return () => {
      ref2.current?.abort();
      ref2.current = null;
    };
  }, [options.enabled, options.fileUri]);
  var recordDefinitionPointerDown = React.useCallback((event) => {
      if (event.button === 0) {
        ref3.current = {
          x: event.clientX,
          y: event.clientY,
        };
      }
    }, []),
    recordJump = React.useCallback((from, to) => {
      var latestOptions = ref.current;
      if (latestOptions.panelScope && latestOptions.store) {
        latestOptions.store.dispatch(
          recordLspJump({
            panelScope: latestOptions.panelScope,
            from: from,
            to: to,
          })
        );
      }
    }, []),
    navigateToHistoryEntry = React.useCallback((col, endCol) => {
      var latestOptions = ref.current;
      latestOptions.onBeforeNavigate?.();
      var target = normalizeFileUri(col.uri),
        line = Math.max(1, col.line);
      col = Math.max(0, col.col);
      if (target !== normalizeFileUri(latestOptions.fileUri)) {
        if (latestOptions.onNavigateToFileLocation)
          latestOptions.onNavigateToFileLocation(
            target,
            line,
            col,
            endCol !== undefined ? Math.max(col, endCol) : undefined
          );
      } else {
        target = {
          line: line,
          col: col,
        };
        latestOptions.onUpdateClickedPosition(target);
        latestOptions.scrollLineIntoView(target.line, "center");
        endCol = Math.max(target.col, endCol ?? target.col);
        if (latestOptions.isKeyboardNavEnabled)
          latestOptions.setSelection(target, {
            line: target.line,
            col: endCol,
          });
        else
          latestOptions.setHighlightRange({
            startLine: target.line - 1,
            endLineInclusive: target.line - 1,
            startCol: target.col,
            endCol: endCol,
          });
        if (document.hasFocus())
          latestOptions.parentRef.current?.focus({
            preventScroll: true,
          });
      }
    }, []),
    goToDefinition = React.useCallback(
      async (position) => {
        let latestOptions = ref.current;
        if (!latestOptions.enabled || !latestOptions.getDefinition) return false;
        let identifierAtColumn = getIdentifierAtColumn(
          latestOptions.getLineText(position.line),
          position.col
        );
        if (!identifierAtColumn) return false;
        ref2.current?.abort();
        let current = new AbortController();
        ref2.current = current;
        let fileUri = normalizeFileUri(latestOptions.fileUri),
          col = Math.min(
            position.col,
            Math.max(identifierAtColumn.startCol, identifierAtColumn.endCol - 1)
          );
        try {
          let definitionLocation = (
            await latestOptions.getDefinition({
              fileUri: fileUri,
              contentHash: latestOptions.contentHash,
              line: Math.max(0, position.line - 1),
              column: identifierAtColumn.startCol,
              signal: current.signal,
            })
          )?.locations?.[0];
          if (current.signal.aborted || ref2.current !== current) return false;
          ref2.current = null;
          if (!definitionLocation?.uri) return false;
          let range = definitionLocation.range,
            line = Number(range?.startPosition?.row ?? 0) + 1,
            col2 = Number(range?.startPosition?.col ?? 0),
            endCol =
              Number(range?.endPosition?.row) + 1 === line
                ? Number(range?.endPosition?.col ?? col2)
                : col2,
            targetLocation = {
              uri: normalizeFileUri(definitionLocation.uri),
              line: line,
              col: col2,
            };
          recordJump(
            {
              uri: fileUri,
              line: position.line,
              col: col,
            },
            targetLocation
          );
          navigateToHistoryEntry(targetLocation, endCol);
          return true;
        } catch {
          undefined;
          if (ref2.current === current) {
            ref2.current = null;
          }
          return false;
        }
      },
      [navigateToHistoryEntry, recordJump]
    ),
    handleDefinitionClick = React.useCallback(
      (event) => {
        var t = ref3.current;
        ref3.current = null;
        var latestOptions = ref.current;
        if (
          !latestOptions.enabled ||
          !latestOptions.getDefinition ||
          event.button !== 0 ||
          event.altKey ||
          event.shiftKey ||
          (latestOptions.isMac ? !event.metaKey : !event.ctrlKey) ||
          (t !== null &&
            (Math.abs(event.clientX - t.x) > 4 || Math.abs(event.clientY - t.y) > 4)) ||
          !(
            latestOptions.isKeyboardNavEnabled ||
            t === null ||
            (window.getSelection()?.isCollapsed ?? true)
          )
        )
          return false;
        t = latestOptions.parentRef.current;
        var codePositionFromPoint = getCodePositionFromPoint(
          t,
          event.clientX,
          event.clientY,
          latestOptions.getLineText
        );
        if (!codePositionFromPoint?.exactTextHit) return false;
        var col = getIdentifierAtColumn(
          latestOptions.getLineText(codePositionFromPoint.line),
          codePositionFromPoint.col,
          {
            allowPreviousChar: codePositionFromPoint.allowPreviousChar,
          }
        );
        if (!col) return false;
        col = Math.min(codePositionFromPoint.col, Math.max(col.startCol, col.endCol - 1));
        event.preventDefault();
        latestOptions.onUpdateClickedPosition({
          line: codePositionFromPoint.line,
          col: col,
        });
        if (document.hasFocus()) {
          t?.focus({
            preventScroll: true,
          });
        }
        goToDefinition({
          line: codePositionFromPoint.line,
          col: col,
        });
        return true;
      },
      [goToDefinition]
    ),
    handleLspKeyDown = React.useCallback(
      (event) => {
        var latestOptions = ref.current;
        if (!latestOptions.enabled || isEditableElement(event.target)) return false;
        var direction = !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey;
        if (
          event.key === "F12" &&
          direction &&
          latestOptions.getDefinition &&
          latestOptions.activePosition
        ) {
          if (
            !getIdentifierAtColumn(
              latestOptions.getLineText(latestOptions.activePosition.line),
              latestOptions.activePosition.col
            )
          )
            return false;
          goToDefinition(latestOptions.activePosition);
          event.preventDefault();
          event.stopPropagation();
          return true;
        }
        if (
          !event.altKey ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          (event.key !== "ArrowLeft" && event.key !== "ArrowRight") ||
          !latestOptions.panelScope ||
          !latestOptions.store
        )
          return false;
        direction = event.key === "ArrowLeft" ? "back" : "forward";
        {
          let navHistory =
            latestOptions.store.getState()?.sidePanelV2?.lspNavigation?.byTreeKey[
              getPanelScopeKey(latestOptions.panelScope)
            ];
          if (navHistory) {
            var v = navHistory.index + (direction === "back" ? -1 : 1);
            v = v < 0 || v >= navHistory.entries.length ? null : navHistory.entries[v];
          } else v = null;
        }
        if (v === null) return false;
        ref2.current?.abort();
        ref2.current = null;
        latestOptions.store.dispatch(
          stepLspNavigation({
            panelScope: latestOptions.panelScope,
            direction: direction,
          })
        );
        navigateToHistoryEntry(v);
        event.preventDefault();
        event.stopPropagation();
        return true;
      },
      [goToDefinition, navigateToHistoryEntry]
    );
  return {
    recordDefinitionPointerDown: recordDefinitionPointerDown,
    handleDefinitionClick: handleDefinitionClick,
    handleLspKeyDown: handleLspKeyDown,
    navigateToHistoryEntry: navigateToHistoryEntry,
    recordJump: recordJump,
  };
}
function parseCodeFenceOpenLine(line) {
  line = /^[ ]{0,3}(`{3,}|~{3,})(.*)$/.exec(line);
  return !line || (line[1][0] === "`" && line[2].includes("`"))
    ? null
    : {
        fence: line[1],
        lang: line[2].trim().split(/\s+/)[0] ?? "",
      };
}
function findClosedCodeFence(lines, closeIdx) {
  var codeFenceOpenLine = parseCodeFenceOpenLine(lines[closeIdx]);
  if (!codeFenceOpenLine) return null;
  for (closeIdx += 1; closeIdx < lines.length; closeIdx++) {
    let closeMatch = /^[ ]{0,3}(`{3,}|~{3,})[ \t]*$/.exec(lines[closeIdx]);
    if (
      closeMatch &&
      closeMatch[1][0] === codeFenceOpenLine.fence[0] &&
      closeMatch[1].length >= codeFenceOpenLine.fence.length
    )
      return {
        lang: codeFenceOpenLine.lang,
        closeIdx: closeIdx,
      };
  }
  return null;
}
function trimBlankLines(text) {
  return text.replace(/^(?:[ \t]*\n)+/, "").replace(/(?:[ \t]*\n)*[ \t]*$/, "");
}
function trimAndJoinLines(lines) {
  return trimBlankLines(lines.map((item) => item.replace(/[ \t]+$/, "")).join("\n")) || undefined;
}
function parseHoverMetadataLine(line) {
  return (line = /^[ \t]*(Initialized with|Declared by)[ \t]+(.+?)[ \t]*$/.exec(line))
    ? {
        label: line[1] === "Initialized with" ? "Initialized with" : "Declared by",
        value: line[2].replace(/^`([\s\S]*)`$/, "$1"),
      }
    : null;
}
function extractLeadingHoverMetadata(nextIdx, startIdx) {
  for (var metadata = []; ;) {
    let idx = startIdx;
    for (; idx < nextIdx.length && BLANK_LINE_REGEX2.test(nextIdx[idx]);) idx++;
    let entry = idx < nextIdx.length ? parseHoverMetadataLine(nextIdx[idx]) : null;
    if (!entry) {
      nextIdx =
        idx < nextIdx.length && HORIZONTAL_RULE_REGEX.test(nextIdx[idx]) ? idx + 1 : startIdx;
      return {
        metadata: metadata,
        nextIdx: nextIdx,
      };
    }
    metadata.push(entry);
    startIdx = idx + 1;
  }
}
function extractTrailingHoverMetadata(lines) {
  var metadata = [],
    endIdx = lines.length;
  for (let d = endIdx - 1; d >= 0; d = endIdx - 1) {
    for (; d >= 0 && BLANK_LINE_REGEX2.test(lines[d]);) d--;
    let entry = d >= 0 ? parseHoverMetadataLine(lines[d]) : null;
    if (!entry) break;
    metadata.push(entry);
    endIdx = d;
  }
  return {
    headerLines: lines.slice(0, endIdx),
    metadata: metadata.reverse(),
  };
}
function escapeMarkdownPreservingLinks(contents) {
  return contents.replace(
    /\[([^\[\]]+)\]\(([^()\s]+)\)|[\\`*_{}[\]()#+\-.!~<>|]/g,
    (match, label, url) =>
      url !== undefined
        ? `[${(label ?? "").replace(MARKDOWN_ESCAPE_CHARS_REGEX, "\\$&")}](${url})`
        : `\\${match}`
  );
}
function visitMarkdownLinesAndFences(lines, onFence, onLine) {
  for (let d = 0; d < lines.length; d++) {
    let closedCodeFence = findClosedCodeFence(lines, d);
    if (closedCodeFence) {
      onFence(closedCodeFence.lang, d, closedCodeFence.closeIdx);
      d = closedCodeFence.closeIdx;
    } else {
      onLine(lines[d], d);
    }
  }
}
function normalizeMarkdownDividers(lines) {
  var outputLines = [];
  visitMarkdownLinesAndFences(
    lines,
    (lang, startIdx, closeIdx) => outputLines.push(...lines.slice(startIdx, closeIdx + 1)),
    (line, idx) => {
      if (LONG_DASH_DIVIDER_REGEX.test(line)) {
        if (
          outputLines.length > 0 &&
          !BLANK_LINE_REGEX2.test(outputLines[outputLines.length - 1])
        ) {
          outputLines.push("");
        }
        outputLines.push("---");
        if (idx + 1 < lines.length && !BLANK_LINE_REGEX2.test(lines[idx + 1])) {
          outputLines.push("");
        }
      } else {
        outputLines.push(line);
      }
    }
  );
  return outputLines.join("\n");
}
function skipInlineCodeSpan(bodyMarkdown, startIdx) {
  var backticks = /^`+/.exec(bodyMarkdown.slice(startIdx))?.[0] ?? "`";
  return (bodyMarkdown = new RegExp(`(?<!\`)${backticks}(?!\`)`).exec(
    bodyMarkdown.slice(startIdx + backticks.length)
  ))
    ? startIdx + backticks.length * 2 + bodyMarkdown.index
    : startIdx + backticks.length;
}
function findBalancedDelimiterEnd(
  bodyMarkdown,
  idx,
  openChar,
  closeChar,
  stopOnNewline,
  skipCodeSpans = false
) {
  for (var depth = 0; idx < bodyMarkdown.length; idx++) {
    let ch = bodyMarkdown[idx];
    if (ch === "\\" && idx + 1 < bodyMarkdown.length && bodyMarkdown[idx + 1] !== "\n") idx++;
    else if (ch === "\n" && (stopOnNewline || bodyMarkdown[idx + 1] === "\n")) break;
    else if (skipCodeSpans && ch === "`") idx = skipInlineCodeSpan(bodyMarkdown, idx) - 1;
    else if (ch === openChar) depth++;
    else if (ch === closeChar && --depth === 0) return idx + 1;
  }
  return -1;
}
function parseJsdocTypeAnnotation(text) {
  if (!text.startsWith("{") || text.startsWith("{@")) return null;
  var balancedDelimiterEnd = findBalancedDelimiterEnd(text, 0, "{", "}", true);
  if (
    balancedDelimiterEnd === -1 ||
    (text[balancedDelimiterEnd] !== undefined && !/[ \t\n]/.test(text[balancedDelimiterEnd]))
  )
    return null;
  var type = text.slice(1, balancedDelimiterEnd - 1).trim();
  return type
    ? {
        type: type,
        rest: text.slice(balancedDelimiterEnd),
      }
    : null;
}
function parseJsdocTagEntry(tagName, rest) {
  rest = rest.replace(/^[ \t]+/, "");
  var c = parseJsdocTypeAnnotation(rest),
    type = c?.type;
  if (c) {
    rest = c.rest.replace(/^[ \t]+/, "");
  }
  var firstLine = rest.split("\n", 1)[0] ?? "";
  if (NAMED_JSDOC_TAGS.has(tagName)) {
    c = (offset) => /^(?:$|[ \t:\u2014\u2013-])/.test(firstLine.slice(offset));
    let backtickMatch = /^`([^`\n]+)`/.exec(firstLine),
      bracketEnd = firstLine.startsWith("[")
        ? findBalancedDelimiterEnd(firstLine, 0, "[", "]", true)
        : -1,
      identMatch = /^(\.{0,3}[\p{L}_$][\p{L}\p{N}_$.[\]]*)/u.exec(firstLine);
    if (
      (c =
        backtickMatch && c(backtickMatch[0].length)
          ? [backtickMatch[1], backtickMatch[0].length]
          : bracketEnd > 2 && firstLine[bracketEnd] !== "(" && c(bracketEnd)
            ? [firstLine.slice(0, bracketEnd), bracketEnd]
            : identMatch && c(identMatch[0].length)
              ? [identMatch[1], identMatch[0].length]
              : null)
    ) {
      [name] = c;
      rest = rest.slice(c[1]);
      if ((c = type ? null : parseJsdocTypeAnnotation(rest.replace(/^[ \t]+/, ""))))
        ({ type: type, rest: rest } = c);
    }
  } else if (
    (tagName === "throws" || tagName === "exception") &&
    !type &&
    (c =
      /^(?:`([^`\n]+)`|([\p{L}_$][\p{L}\p{N}_$.]*))(?=[ \t]+(?:\u2014|\u2013|-)(?:[ \t]+|$))/u.exec(
        firstLine
      ))
  ) {
    var name = c[1] ?? c[2];
    rest = rest.slice(c[0].length);
  }
  rest = rest.replace(/^[ \t]*(?:(?:\u2014|\u2013|-|:)(?:[ \t]+|(?=\n|$))|[ \t]+)/, "");
  return {
    tag: `@${tagName}`,
    ...(name !== undefined && {
      name: name,
    }),
    ...(type !== undefined && {
      type: type,
    }),
    description: trimBlankLines(rest),
  };
}
function parseHoverDocTags(markdown) {
  var bodyMarkdown = trimBlankLines(markdown);
  if (!bodyMarkdown) return EMPTY_JSDOC_BODY;
  var tagMatches = [],
    tagsEnd = bodyMarkdown.length;
  markdown = "";
  for (let tokenStart = 0, lineStart = 0; tokenStart < bodyMarkdown.length;) {
    if (tokenStart === lineStart) {
      var f = bodyMarkdown.indexOf("\n", tokenStart),
        known = f === -1 ? bodyMarkdown.slice(tokenStart) : bodyMarkdown.slice(tokenStart, f),
        h = parseCodeFenceOpenLine(known);
      if (h) {
        known = h.fence;
        known = new RegExp(`\\n[ ]{0,3}${known[0]}{${known.length},}[ \\t]*(?=\\n|$)`);
        tokenStart = lineStart =
          (known = f !== -1 ? known.exec(bodyMarkdown.slice(f)) : null) && f !== -1
            ? Math.min(bodyMarkdown.length, f + known.index + known[0].length + 1)
            : bodyMarkdown.length;
        continue;
      }
      if (tagMatches.length > 0 && HORIZONTAL_RULE_REGEX.test(known)) {
        tagsEnd = tokenStart;
        markdown = f === -1 ? "" : trimBlankLines(bodyMarkdown.slice(f + 1));
        break;
      }
      if (
        (f = /^([ \t]*)(\*{1,2}|_{1,2})@([A-Za-z][A-Za-z0-9_-]*)\2(?=$|[ \t\n])/.exec(
          bodyMarkdown.slice(tokenStart)
        )) &&
        (KNOWN_JSDOC_TAGS.has(f[3]) || tagMatches.length > 0)
      ) {
        tagMatches.push({
          known: KNOWN_JSDOC_TAGS.has(f[3]),
          tokenStart: tokenStart + f[1].length,
          bodyStart: tokenStart + f[0].length,
          tagName: f[3],
        });
        tokenStart += f[0].length;
        continue;
      }
    }
    f = bodyMarkdown[tokenStart];
    if (f === "\n") lineStart = ++tokenStart;
    else if (f === "\\")
      tokenStart +=
        tokenStart + 1 < bodyMarkdown.length && bodyMarkdown[tokenStart + 1] !== "\n" ? 2 : 1;
    else if (f === "`") tokenStart = skipInlineCodeSpan(bodyMarkdown, tokenStart);
    else if (f === "{" && bodyMarkdown[tokenStart + 1] === "@") {
      f = findBalancedDelimiterEnd(bodyMarkdown, tokenStart, "{", "}", false);
      tokenStart = f !== -1 ? f : tokenStart + 1;
    } else if (f === "<") {
      f = /^<(?:https?:\/\/|mailto:)[^>\s]+>/i.exec(bodyMarkdown.slice(tokenStart));
      tokenStart += f ? f[0].length : 1;
    } else if (f === "[") {
      f = findBalancedDelimiterEnd(bodyMarkdown, tokenStart, "[", "]", false, true);
      f =
        f !== -1 && bodyMarkdown[f] === "("
          ? findBalancedDelimiterEnd(bodyMarkdown, f, "(", ")", true)
          : -1;
      tokenStart = f !== -1 ? f : tokenStart + 1;
    } else if (f === "@") {
      f = JSDOC_TAG_TOKEN_REGEX.exec(bodyMarkdown.slice(tokenStart));
      var k = tagMatches[tagMatches.length - 1];
      h = bodyMarkdown.slice(lineStart, tokenStart);
      known = !(!f || !KNOWN_JSDOC_TAGS.has(f[1]));
      k =
        k?.known &&
        k.tagName === "deprecated" &&
        /^[ \t]+$/.test(bodyMarkdown.slice(k.bodyStart, tokenStart));
      h = BLANK_LINE_REGEX2.test(h) || k || (known && /[.!?;:][ \t]+$/.test(h));
      if (f && h && (known || tagMatches.length > 0)) {
        tagMatches.push({
          known: known,
          tokenStart: tokenStart,
          bodyStart: tokenStart + f[0].length,
          tagName: f[1],
        });
        tokenStart += f[0].length;
      } else {
        tokenStart++;
      }
    } else tokenStart++;
  }
  if (tagMatches.length === 0)
    return {
      bodyMarkdown: bodyMarkdown,
      tags: [],
      trailingMarkdown: "",
    };
  var tags = [],
    trailingSections = [];
  tagMatches.forEach((item, index) => {
    index = tagMatches[index + 1]?.tokenStart ?? tagsEnd;
    if (item.known) {
      tags.push(parseJsdocTagEntry(item.tagName, bodyMarkdown.slice(item.bodyStart, index)));
    } else {
      if (trimBlankLines(bodyMarkdown.slice(item.tokenStart, index))) {
        trailingSections.push(trimBlankLines(bodyMarkdown.slice(item.tokenStart, index)));
      }
    }
  });
  if (markdown) {
    trailingSections.push(markdown);
  }
  return {
    bodyMarkdown: trimBlankLines(bodyMarkdown.slice(0, tagMatches[0].tokenStart)),
    tags: tags,
    trailingMarkdown: trailingSections.join("\n\n"),
  };
}
function buildParsedHoverDoc(parsedBody, metadata, signature, fenceLanguage, signatureMarkdown) {
  return {
    ...(signature !== undefined && {
      signature: signature,
    }),
    ...(fenceLanguage
      ? {
          fenceLanguage: fenceLanguage,
        }
      : {}),
    ...(signatureMarkdown !== undefined && {
      signatureMarkdown: signatureMarkdown,
    }),
    metadata: metadata,
    ...parsedBody,
  };
}
function parseLspHoverContents(contents) {
  contents = trimBlankLines(contents.replace(/\r\n?/g, "\n"));
  if (!contents) return buildParsedHoverDoc(EMPTY_JSDOC_BODY, []);
  var lines = contents.split("\n");
  if ((contents = findClosedCodeFence(lines, 0))) {
    let { metadata: metadata, nextIdx: nextIdx } = extractLeadingHoverMetadata(
      lines,
      contents.closeIdx + 1
    );
    var c = trimAndJoinLines(lines.slice(1, contents.closeIdx));
    return buildParsedHoverDoc(
      parseHoverDocTags(lines.slice(nextIdx).join("\n")),
      metadata,
      c,
      contents.lang
    );
  }
  if ((contents = /^###[ \t]+(.+)$/.exec(lines[0]))) {
    contents = contents[1].trim();
    let { metadata: metadata, nextIdx: nextIdx } = extractLeadingHoverMetadata(lines, 1);
    return /\[[^\[\]]+\]\([^()\s]+\)/.test(contents)
      ? buildParsedHoverDoc(
          parseHoverDocTags(lines.slice(nextIdx).join("\n")),
          metadata,
          undefined,
          undefined,
          escapeMarkdownPreservingLinks(contents)
        )
      : buildParsedHoverDoc(parseHoverDocTags(lines.slice(nextIdx).join("\n")), metadata, contents);
  }
  if (
    !CODE_FENCE_START_REGEX.test(lines[0]) &&
    !MARKDOWN_HEADING_LINE_REGEX.test(lines[0]) &&
    ((contents = lines.findIndex(
      (item, index) =>
        index > 0 &&
        ((LONG_DASH_DIVIDER_REGEX.test(item) && !BLANK_LINE_REGEX2.test(lines[index - 1])) ||
          (SHORT_DASH_DIVIDER_REGEX.test(item) &&
            lines.slice(0, index).every((item) => !BLANK_LINE_REGEX2.test(item)))) &&
        !MARKDOWN_LINK_OR_AUTOLINK_REGEX.test(lines.slice(0, index).join("\n"))
    )),
    contents !== -1)
  ) {
    let { headerLines: headerLines, metadata: metadata } = extractTrailingHoverMetadata(
      lines.slice(0, contents)
    );
    contents = normalizeMarkdownDividers(lines.slice(contents + 1));
    return buildParsedHoverDoc(
      parseHoverDocTags(contents),
      metadata,
      trimAndJoinLines(headerLines)
    );
  }
  var { headerLines: headerLines, metadata: metadata } = extractTrailingHoverMetadata(lines);
  contents = trimBlankLines(headerLines.join("\n"));
  c = parseHoverDocTags(contents);
  return metadata.length > 0 ||
    (c.tags.length === 0 &&
      !MARKDOWN_OR_GOLINK_REGEX.test(contents) &&
      !MARKDOWN_BLOCK_SYNTAX_REGEX.test(contents) &&
      !/\n[ \t]*\n/.test(contents))
    ? buildParsedHoverDoc(EMPTY_JSDOC_BODY, metadata, trimAndJoinLines(headerLines))
    : buildParsedHoverDoc(c, []);
}
function splitMarkdownCodeSegments(markdown, fenceLanguage) {
  markdown = trimBlankLines(markdown.replace(/\r\n?/g, "\n"));
  if (!markdown) return [];
  var lines = markdown.split("\n"),
    defaultLanguage = fenceLanguage.trim() || "plaintext",
    segments = [],
    markdownLines = [],
    flushMarkdown = () => {
      var content = trimBlankLines(markdownLines.join("\n"));
      if (content) {
        segments.push({
          kind: "markdown",
          content: content,
        });
      }
      markdownLines = [];
    };
  visitMarkdownLinesAndFences(
    lines,
    (lang, code, closeIdx) => {
      flushMarkdown();
      code = trimAndJoinLines(lines.slice(code + 1, closeIdx));
      if (code !== undefined) {
        segments.push({
          kind: "code",
          language: lang || defaultLanguage,
          code: code,
        });
      }
    },
    (line) => markdownLines.push(line)
  );
  flushMarkdown();
  return segments;
}
function TokenizedCodeBlock({
  code: code,
  languageId: languageId,
  tokenizationService: tokenizationService,
}) {
  var { data: data } = useTokenizedLines({
    contents: code,
    language: languageId,
    tokenizationService: tokenizationService,
  });
  languageId = React.useMemo(
    () =>
      data ??
      code.split("\n").map((text, index) => ({
        lineNumber: index + 1,
        tokens:
          text.length > 0
            ? [
                {
                  type: "",
                  text: text,
                },
              ]
            : [],
      })),
    [data, code]
  );
  return (
    <div
      dir="ltr"
      className="code-block w-full font-mono text-sm leading-snug text-foreground select-text"
    >
      {languageId.map((item) => (
        <div key={item.lineNumber} className="code-line">
          <div className="line-content whitespace-pre-wrap break-words">
            {item.tokens.some((token) => token.text.length > 0) ? (
              item.tokens.map((token, index) => (
                <span
                  key={index}
                  className={token.type || undefined}
                  style={parseCssStyleString(token.style)}
                >
                  {token.text}
                </span>
              ))
            ) : (
              <br />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
function LspSymbolHoverCard({
  contents: contents,
  languageId: languageId,
  tokenizationService: tokenizationService,
  onOpenUri: onOpenUri,
}) {
  var {
      parsed: parsed,
      effectiveLanguageId: effectiveLanguageId,
      bodySegments: bodySegments,
      tagRows: tagRows,
      trailingSegments: trailingSegments,
    } = React.useMemo(() => {
      var parsed = parseLspHoverContents(contents),
        fenceLanguage = parsed.fenceLanguage || languageId.trim() || "plaintext";
      return {
        parsed: parsed,
        effectiveLanguageId: fenceLanguage,
        bodySegments: splitMarkdownCodeSegments(parsed.bodyMarkdown, fenceLanguage),
        tagRows: parsed.tags.map((tag) => ({
          tag: tag,
          segments: splitMarkdownCodeSegments(tag.description, fenceLanguage),
        })),
        trailingSegments: splitMarkdownCodeSegments(parsed.trailingMarkdown, fenceLanguage),
      };
    }, [contents, languageId]),
    renderSegments = (segmentList) =>
      segmentList.length === 0
        ? null
        : segmentList.map((item, index) =>
            item.kind === "code" ? (
              <div
                key={`c:${index}`}
                className="rounded-md border border-border bg-muted/50 px-2.5 py-1.5"
              >
                <TokenizedCodeBlock
                  code={item.code}
                  languageId={item.language}
                  tokenizationService={tokenizationService}
                />
              </div>
            ) : (
              <CustomMarkdown
                key={`m:${index}`}
                markdown={item.content}
                tokenizationService={tokenizationService}
                openUri={onOpenUri}
                disableHeadingSlugs
                className={
                  "bleed-contain !text-sm !leading-snug text-secondary-foreground [&>p+p]:!mt-1.5 [&_strong]:!font-medium [&_b]:!font-medium [&_h1]:!text-sm [&_h1]:!font-medium [&_h1]:!mt-1 [&_h1]:!mb-0.5 [&_h2]:!text-sm [&_h2]:!font-medium [&_h2]:!mt-1 [&_h2]:!mb-0.5 [&_h3]:!text-sm [&_h3]:!mt-1 [&_h3]:!mb-0.5 [&_h4]:!text-sm [&_h4]:!mt-1 [&_h4]:!mb-0.5"
                }
              />
            )
          ),
    renderedBody = renderSegments(bodySegments),
    renderedTrailing = renderSegments(trailingSegments),
    hasBody = !!(renderedBody || tagRows.length > 0 || renderedTrailing);
  return (
    <div data-testid="lsp-symbol-hover-card" className="flex flex-col min-w-0 text-sm break-words">
      {(parsed.signature !== undefined ||
        parsed.signatureMarkdown !== undefined ||
        parsed.metadata.length > 0) && (
        <div
          data-testid="lsp-hover-signature"
          className={joinClassNames(
            "max-h-40 overflow-y-auto bg-muted/40 px-3 py-2 flex flex-col gap-1 min-w-0",
            hasBody && "border-b border-border"
          )}
        >
          {parsed.signature !== undefined && (
            <TokenizedCodeBlock
              code={parsed.signature}
              languageId={effectiveLanguageId}
              tokenizationService={tokenizationService}
            />
          )}
          {parsed.signatureMarkdown !== undefined && (
            <CustomMarkdown
              markdown={parsed.signatureMarkdown}
              tokenizationService={tokenizationService}
              openUri={onOpenUri}
              disableHeadingSlugs
              className="bleed-contain font-mono !text-sm !leading-snug text-foreground"
            />
          )}
          {parsed.metadata.map((item, index) => (
            <div
              key={`${item.label}:${index}`}
              className="flex flex-wrap items-baseline gap-1 text-xs text-muted-foreground"
            >
              <span>{item.label}</span>
              <code className="font-mono text-xs text-code bg-muted rounded px-1 py-0.5">
                {item.value}
              </code>
            </div>
          ))}
        </div>
      )}
      {hasBody && (
        <div
          data-testid="lsp-hover-body"
          className="max-h-56 overflow-y-auto px-3 py-2 flex flex-col gap-1.5 min-w-0 text-sm leading-snug text-secondary-foreground"
        >
          {renderedBody}
          {tagRows.length > 0 && (
            <div data-testid="lsp-hover-tags" className="flex flex-col gap-1">
              {tagRows.map(({ tag: tag, segments: segments }, index) => {
                var startsWithCode = segments[0]?.kind === "code";
                segments = renderSegments(segments);
                var tagHeader = (
                  <>
                    <span className="font-mono text-xs text-muted-foreground shrink-0">
                      {tag.tag}
                    </span>
                    {tag.name && (
                      <code
                        data-testid="lsp-hover-tag-name"
                        className="font-mono text-xs text-code bg-muted rounded px-1.5 py-0.5 shrink-0"
                      >
                        {tag.name}
                      </code>
                    )}
                    {tag.type && (
                      <span className="font-mono text-xs text-muted-foreground shrink-0">{`{${tag.type}}`}</span>
                    )}
                  </>
                );
                return (
                  <div
                    key={`${tag.tag}:${tag.name ?? ""}:${index}`}
                    data-testid="lsp-hover-tag-row"
                    className={joinClassNames(
                      "flex min-w-0",
                      startsWithCode ? "flex-col gap-1" : "items-baseline gap-1.5"
                    )}
                  >
                    {startsWithCode ? (
                      <div className="flex items-baseline gap-1.5 min-w-0">{tagHeader}</div>
                    ) : (
                      tagHeader
                    )}
                    {!startsWithCode && segments && (
                      <span
                        aria-hidden="true"
                        className="text-muted-foreground select-none shrink-0"
                      >
                        {"\u2014"}
                      </span>
                    )}
                    {segments && (
                      <div
                        className={joinClassNames(
                          "flex flex-col gap-1.5 min-w-0",
                          !startsWithCode && "flex-1"
                        )}
                      >
                        {segments}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
          {renderedTrailing}
        </div>
      )}
    </div>
  );
}
function useLspSymbolHover(options) {
  var enabled = options.enabled,
    handleHoverMouseMove = options.fileUri,
    languageId = options.languageId,
    handleHoverMouseLeave = options.contentHash,
    parentRef = options.parentRef,
    getHover = useLspHover(),
    recordError = useRecordError(),
    tokenizationService = useTokenizationState(),
    [hover, setHover] = React.useState(null),
    ref = React.useRef({
      ...options,
      getHover: getHover,
      recordError: recordError,
      hover: hover,
    });
  React.useLayoutEffect(() => {
    ref.current = {
      ...options,
      getHover: getHover,
      recordError: recordError,
      hover: hover,
    };
  });
  var ref2 = React.useRef(null),
    ref3 = React.useRef(null),
    ref4 = React.useRef(null),
    ref5 = React.useRef(null),
    ref6 = React.useRef(false),
    popupRef = React.useRef(null),
    cancelPendingHover = React.useCallback((clearHideTimer) => {
      if (ref2.current !== null) {
        clearTimeout(ref2.current);
      }
      ref2.current = null;
      ref4.current?.abort();
      ref4.current = null;
      ref5.current = null;
      if (clearHideTimer) {
        if (ref3.current !== null) {
          clearTimeout(ref3.current);
        }
        ref3.current = null;
      }
    }, []),
    dismissHover = React.useCallback(() => {
      cancelPendingHover(true);
      ref6.current = false;
      setHover(null);
    }, [cancelPendingHover]),
    scheduleHideHover = React.useCallback(() => {
      if (ref3.current === null) {
        ref3.current = setTimeout(() => {
          ref3.current = null;
          if (!ref6.current) {
            setHover(null);
          }
        }, 160);
      }
    }, []),
    handleMouseEnter = React.useCallback(() => {
      ref6.current = true;
      cancelPendingHover(true);
    }, [cancelPendingHover]),
    handleMouseLeave = React.useCallback(
      (event) => {
        if (event && containsDomNode(popupRef.current, event.relatedTarget)) {
          handleMouseEnter();
        } else {
          ref6.current = false;
          scheduleHideHover();
        }
      },
      [handleMouseEnter, scheduleHideHover]
    );
  React.useEffect(() => {
    dismissHover();
    var parent = parentRef.current;
    if (enabled && parent) {
      parent.addEventListener("scroll", dismissHover, {
        passive: true,
      });
      return () => {
        parent.removeEventListener("scroll", dismissHover);
      };
    }
  }, [enabled, handleHoverMouseMove, handleHoverMouseLeave, parentRef, dismissHover]);
  React.useEffect(
    () => () => {
      cancelPendingHover(true);
    },
    [cancelPendingHover]
  );
  handleHoverMouseMove = React.useCallback(
    (event) => {
      var latestOptions = ref.current,
        L = event.target,
        getHover = latestOptions.getHover,
        N =
          isInsideAriaModal(document.activeElement) ||
          (L instanceof Element && isInsideAriaModal(L));
      if (latestOptions.enabled && getHover && event.buttons === 0 && !N) {
        N = () => {
          cancelPendingHover(false);
          if (latestOptions.hover && !ref6.current) {
            scheduleHideHover();
          }
        };
        var isButtonTarget = L instanceof Element && L.closest('button, [role="button"]') !== null;
        if (isEditableElement(L) || isButtonTarget) N();
        else {
          L = latestOptions.getLineText;
          var codePositionFromPoint = getCodePositionFromPoint(
              latestOptions.parentRef.current,
              event.clientX,
              event.clientY,
              L
            ),
            identifier = codePositionFromPoint?.exactTextHit
              ? getIdentifierAtColumn(L(codePositionFromPoint.line), codePositionFromPoint.col, {
                  allowPreviousChar: codePositionFromPoint.allowPreviousChar,
                })
              : null;
          if (codePositionFromPoint && identifier) {
            if (ref3.current !== null) {
              clearTimeout(ref3.current);
            }
            ref3.current = null;
            var fileUri = normalizeFileUri(latestOptions.fileUri),
              contentHash = latestOptions.contentHash,
              key = `${fileUri}:${contentHash}:${codePositionFromPoint.line}:${identifier.startCol}:${identifier.endCol}`;
            if (latestOptions.hover?.key !== key && ref5.current !== key) {
              cancelPendingHover(false);
              ref5.current = key;
              var line = codePositionFromPoint.line - 1;
              ref2.current = setTimeout(() => {
                ref2.current = null;
                var current = new AbortController(),
                  signal = current.signal;
                ref4.current = current;
                getHover({
                  fileUri: fileUri,
                  contentHash: contentHash,
                  line: line,
                  column: identifier.startCol,
                  signal: signal,
                })
                  .then((rect) => {
                    if (!signal.aborted && ref5.current === key) {
                      ref5.current = null;
                      var contents = (rect?.contents ?? "").trim();
                      if (contents) {
                        var U = rect.range,
                          getPositionCol = (pos, fallbackCol = 0) =>
                            Number(pos?.row) === line
                              ? Number(pos?.col ?? fallbackCol)
                              : fallbackCol;
                        rect = getPositionCol(U?.startPosition, identifier.startCol);
                        U = getPositionCol(U?.endPosition, identifier.endCol);
                        if (
                          (rect = getLineRangeBoundingRect(
                            ref.current.parentRef.current,
                            codePositionFromPoint.line,
                            rect,
                            U
                          ))
                        ) {
                          setHover({
                            key: key,
                            contents: contents,
                            rect: rect,
                          });
                        }
                      } else setHover(null);
                    }
                  })
                  .catch((error) => {
                    if (!(signal.aborted || ref5.current !== key)) {
                      ref5.current = null;
                      setHover(null);
                      if (!(
                        (error instanceof Error || (typeof error === "object" && error !== null)) &&
                        error.name === "AbortError"
                      )) {
                        ref.current.recordError(uiErrorIds.SYMBOL_HOVER_FAILED, error);
                      }
                    }
                  });
              }, 220);
            }
          } else N();
        }
      }
    },
    [cancelPendingHover, scheduleHideHover]
  );
  handleHoverMouseLeave = React.useCallback(
    (event) => {
      if (containsDomNode(popupRef.current, event.relatedTarget)) {
        handleMouseEnter();
      } else {
        cancelPendingHover(false);
        if (ref.current.hover) {
          scheduleHideHover();
        }
      }
    },
    [cancelPendingHover, handleMouseEnter, scheduleHideHover]
  );
  var style = hover
      ? {
          position: "fixed",
          ...hover.rect,
          pointerEvents: "none",
        }
      : undefined,
    handleOpenChange = (isOpen) => {
      if (!isOpen) {
        dismissHover();
      }
    },
    handleOpenUri = (uri) => {
      dismissHover();
      ref.current.onOpenUri?.(uri);
    };
  languageId =
    enabled && hover ? (
      <HoverOverlay mode="popover" open openOnClick={false} onOpenChange={handleOpenChange}>
        <HoverOverlayTrigger asChild nativeButton={false}>
          <span data-testid="lsp-hover-trigger" aria-hidden style={style} />
        </HoverOverlayTrigger>
        <HoverOverlayPortal>
          <HoverOverlayPositioner side="top" align="start" sideOffset={6}>
            <HoverOverlayPopup
              size="sm"
              className="surface-opaque !w-auto max-w-[520px] !rounded-lg !p-0 !gap-0 overflow-hidden !shadow-md !backdrop-filter-none text-sm"
              popupRef={popupRef}
              initialFocus={false}
              finalFocus={false}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <LspSymbolHoverCard
                key={hover.key}
                contents={hover.contents}
                languageId={languageId}
                tokenizationService={tokenizationService}
                onOpenUri={handleOpenUri}
              />
            </HoverOverlayPopup>
          </HoverOverlayPositioner>
        </HoverOverlayPortal>
      </HoverOverlay>
    ) : null;
  return {
    dismissHover: dismissHover,
    handleHoverMouseMove: handleHoverMouseMove,
    handleHoverMouseLeave: handleHoverMouseLeave,
    hoverPopover: languageId,
  };
}
function useFileReviewComments(fileUri2, options = {}) {
  var dispatch = useDispatch(),
    scope = useCommentScope(),
    fileUri = React.useMemo(() => stripUriFragment(fileUri2), [fileUri2]),
    onStartCommentRef = React.useRef(options.onStartComment),
    onCancelCommentRef = React.useRef(options.onCancelComment);
  React.useLayoutEffect(() => {
    onStartCommentRef.current = options.onStartComment;
    onCancelCommentRef.current = options.onCancelComment;
  });
  var selector = useSelector((state) => state.comments.files?.[scope]?.[fileUri]),
    pendingComments = React.useMemo(
      () =>
        selector
          ? selector.map((item) => ({
              id: item.commentId,
              comment: item.comment,
              textSelection: item.initialPositioning.textSelection,
              initialPositioning: item.initialPositioning,
            }))
          : [],
      [selector]
    ),
    { activeDraftSelection: activeDraftSelection } = useActiveDraftSelection(fileUri2, "file"),
    [activeDraftSelection2, setActiveDraftSelection2] = React.useState(activeDraftSelection),
    [prevFileUri, setPrevFileUri] = React.useState(fileUri2);
  if (prevFileUri !== fileUri2) {
    setPrevFileUri(fileUri2);
    setActiveDraftSelection2(activeDraftSelection);
  }
  var endLine = activeDraftSelection2?.context.endLine ?? null;
  useOnCommentScopeChange(() => {
    setActiveDraftSelection2(activeDraftSelection);
  });
  var handleStartComment = React.useCallback((draftSelection) => {
      setActiveDraftSelection2(draftSelection);
      onStartCommentRef.current?.(draftSelection);
    }, []),
    handleCancelComment = React.useCallback(() => {
      setActiveDraftSelection2(null);
      onCancelCommentRef.current?.();
    }, []),
    handleSubmitComment = React.useCallback(
      (comment) => {
        if (activeDraftSelection2) {
          dispatch(
            addFileComment({
              fileUri: fileUri,
              scope: scope,
              commentId: `${fileUri}-${generateUuid()}`,
              selection: create(codeiumCommonPb.TextSelectionSchema, {
                startLine: activeDraftSelection2.context.startLine - 1,
                endLine: activeDraftSelection2.context.endLine,
                content: activeDraftSelection2.context.textSelection,
              }),
              comment: comment,
              initialPositioning: activeDraftSelection2.context,
            })
          );
          handleCancelComment();
        }
      },
      [dispatch, fileUri, scope, activeDraftSelection2, handleCancelComment]
    ),
    handleEditComment = React.useCallback(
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
    handleDeleteComment = React.useCallback(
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
    ),
    activeCommentTarget = useSelector((state) => state.comments.activeCommentTarget),
    handleActiveCommentTargetFocused = React.useCallback(() => {
      dispatch(setActiveCommentTarget(undefined));
    }, [dispatch]),
    draftComment = React.useMemo(
      () =>
        endLine === null
          ? null
          : {
              id: "__draft__",
              comment: "",
              textSelection: activeDraftSelection2?.context.textSelection ?? "",
              initialPositioning: activeDraftSelection2?.context ?? {
                startLine: endLine,
                endLine: endLine,
                beforeText: "",
                afterText: "",
                textSelection: "",
              },
            },
      [activeDraftSelection2, endLine]
    ),
    commentsByLine = React.useMemo(() => {
      var byLine = {},
        I = [...pendingComments];
      if (draftComment) {
        I.push(draftComment);
      }
      for (let comment of I) {
        var line = Math.max(1, comment.initialPositioning.startLine);
        I = comment.initialPositioning.endLine;
        if (!(I < 1))
          for (; line <= I; line++) {
            byLine[line] = byLine[line] ?? [];
            byLine[line].push(comment);
          }
      }
      return byLine;
    }, [pendingComments, draftComment]),
    commentsByEndLine = React.useMemo(() => {
      var byEndLine = {};
      for (let comment of pendingComments) {
        let endLine = comment.initialPositioning.endLine;
        if (!(endLine < 1)) {
          byEndLine[endLine] = byEndLine[endLine] ?? [];
          byEndLine[endLine].push(comment);
        }
      }
      return byEndLine;
    }, [pendingComments]);
  return {
    cleanUri: fileUri,
    scope: scope,
    pendingComments: pendingComments,
    commentsByLine: commentsByLine,
    commentsByEndLine: commentsByEndLine,
    activeDraftSelection: activeDraftSelection2,
    activeDraftLine: endLine,
    handleStartComment: handleStartComment,
    handleCancelComment: handleCancelComment,
    handleSubmitComment: handleSubmitComment,
    handleEditComment: handleEditComment,
    handleDeleteComment: handleDeleteComment,
    activeCommentTarget: activeCommentTarget,
    handleActiveCommentTargetFocused: handleActiveCommentTargetFocused,
  };
}
export function useSidePanelFocusRequest(panelScope, b = "newTab") {
  var store = React.useContext(ReactReduxContext)?.store;
  return React.useSyncExternalStore(store?.subscribe ?? noopStoreSubscribe4, () =>
    hasSidePanelFocusRequest(store?.getState(), panelScope, b)
  );
}
export function SidePanelFocusHandler({ panelScope: panelScope, target = "newTab", focus: focus }) {
  var store = React.useContext(ReactReduxContext)?.store,
    sidePanelFocusRequest = useSidePanelFocusRequest(panelScope, target);
  React.useEffect(() => {
    if (sidePanelFocusRequest && store) {
      if (focus && document.hasFocus()) {
        focus();
      }
      store.dispatch(
        clearSidePanelFocusRequest({
          panelScope: panelScope,
          target: target,
        })
      );
    }
  }, [sidePanelFocusRequest, focus, store, panelScope, target]);
  return null;
}
function computeCodeFoldRanges(tokenizedLines) {
  var map = new Map();
  if (!tokenizedLines || tokenizedLines.length <= 1) return map;
  var c = tokenizedLines.map((item) => item.tokens.map((token) => token.text).join("")),
    length = c.length;
  tokenizedLines = computeBracketFoldRanges(tokenizedLines);
  var indentFoldRanges = computeIndentFoldRanges(c);
  c = computeCommentFoldRanges(c);
  for (let lineNumber = 1; lineNumber <= length; lineNumber++) {
    let bracketRange = tokenizedLines.get(lineNumber),
      indentRange = indentFoldRanges.get(lineNumber),
      commentRange = c.get(lineNumber),
      foldRange;
    if (commentRange) {
      foldRange = commentRange;
    } else {
      if (bracketRange && indentRange) {
        foldRange = bracketRange.endLine >= indentRange.endLine - 1 ? bracketRange : indentRange;
      } else {
        if (bracketRange) {
          foldRange = bracketRange;
        } else {
          if (indentRange) {
            foldRange = indentRange;
          }
        }
      }
    }
    if (foldRange && foldRange.endLine > foldRange.startLine) {
      map.set(lineNumber, foldRange);
    }
  }
  return map;
}
function computeBracketFoldRanges(tokenizedLines) {
  var map = new Map(),
    stack = [];
  for (let k = 0; k < tokenizedLines.length; k++) {
    let line = k + 1;
    for (let token of tokenizedLines[k].tokens) {
      var d = (token.type || "").toLowerCase(),
        f = (token.style || "").toLowerCase();
      if (!(
        d.includes("string") ||
        d.includes("comment") ||
        f.includes("--syntax-string") ||
        f.includes("--syntax-regex") ||
        f.includes("--syntax-comment")
      ))
        for (d = token.text, f = 0; f < d.length; f++) {
          var char = d[f];
          if (char === "{" || char === "[" || char === "(")
            stack.push({
              char: char,
              line: line,
            });
          else if (char === "}" || char === "]" || char === ")") {
            var h = char === "}" ? "{" : char === "]" ? "[" : "(";
            for (char = stack.length - 1; char >= 0; char--)
              if (stack[char].char === h) {
                h = stack[char];
                stack.splice(char);
                if (h.line < line) {
                  char = map.get(h.line);
                  if (!char || line > char.endLine) {
                    map.set(h.line, {
                      startLine: h.line,
                      endLine: line,
                    });
                  }
                }
                break;
              }
          }
        }
    }
  }
  return map;
}
function computeIndentFoldRanges(lines) {
  var map = new Map(),
    length = lines.length,
    indents = lines.map((item) => {
      var indent = 0;
      for (let charIndex = 0; charIndex < item.length; charIndex++) {
        let char = item[charIndex];
        if (char === " ") indent++;
        else if (char === "\t") indent += 4 - (indent % 4);
        else break;
      }
      return indent;
    });
  lines = lines.map((item) => item.trim().length === 0);
  for (let lineIndex = 0; lineIndex < length; lineIndex++) {
    let startLine = lineIndex + 1;
    if (lines[lineIndex]) continue;
    var endLine = indents[lineIndex],
      nextIndex = -1;
    for (var endIndex = lineIndex + 1; endIndex < length; endIndex++)
      if (!lines[endIndex]) {
        nextIndex = endIndex;
        break;
      }
    if (nextIndex === -1 || indents[nextIndex] <= endLine) continue;
    endIndex = nextIndex;
    for (nextIndex += 1; nextIndex < length; nextIndex++)
      if (!lines[nextIndex])
        if (indents[nextIndex] > endLine) endIndex = nextIndex;
        else break;
    endLine = endIndex + 1;
    if (endLine > startLine) {
      map.set(startLine, {
        startLine: startLine,
        endLine: endLine,
      });
    }
  }
  return map;
}
function computeCommentFoldRanges(lines) {
  var map = new Map(),
    length = lines.length,
    startLine = -1;
  for (var endLine = 0; endLine < length; endLine++) {
    var endLine2 = endLine + 1,
      h = lines[endLine].trim();
    if (startLine !== -1) {
      if (h.includes("*/") || h.endsWith("'''") || h.endsWith('"""')) {
        if (endLine2 > startLine)
          map.set(startLine, {
            startLine: startLine,
            endLine: endLine2,
          });
        startLine = -1;
      }
    } else if (h.startsWith("/*") || h.startsWith("'''") || h.startsWith('"""')) {
      if (!(
        (h.length > 3 && h.endsWith("*/")) ||
        (h.length > 3 && (h.endsWith('"""') || h.endsWith("'''")))
      ))
        startLine = endLine2;
    }
  }
  endLine = startLine = -1;
  for (endLine2 = 0; endLine2 < length; endLine2++) {
    h = endLine2 + 1;
    let trimmedLine = lines[endLine2].trim();
    if (
      trimmedLine.startsWith("//") ||
      (trimmedLine.startsWith("#") && !trimmedLine.startsWith("#!"))
    ) {
      if (startLine === -1) {
        startLine = h;
      }
      endLine = h;
    } else {
      if (startLine !== -1 && endLine > startLine) {
        map.set(startLine, {
          startLine: startLine,
          endLine: endLine,
        });
      }
      endLine = startLine = -1;
    }
  }
  if (startLine !== -1 && endLine > startLine) {
    map.set(startLine, {
      startLine: startLine,
      endLine: endLine,
    });
  }
  return map;
}
function getCodeDomSelectionRange(current, getLineText) {
  var selectionRange = window.getSelection();
  if (!current || !selectionRange || selectionRange.rangeCount === 0 || selectionRange.isCollapsed)
    return null;
  selectionRange = selectionRange.getRangeAt(0);
  if (
    !current.contains(selectionRange.startContainer) &&
    !current.contains(selectionRange.endContainer)
  )
    return null;
  var end = (container, offset, boundary) => {
      var element = container.nodeType === Node.ELEMENT_NODE ? container : container.parentElement,
        lineElement = element?.closest(".code-line[data-line-number]");
      if (!lineElement || !current.contains(lineElement)) return null;
      var line = Number(lineElement.getAttribute("data-line-number"));
      return !Number.isFinite(line) || line <= 0
        ? null
        : element?.closest('[data-testid="code-gutter"]')
          ? {
              line: line,
              col: 0,
            }
          : (element =
                lineElement.querySelector("[data-line-tokens]") ??
                lineElement.querySelector(".line-content")) && element.contains(container)
            ? container.nodeType === Node.TEXT_NODE
              ? {
                  line: line,
                  col: getTextOffsetInNode(element, container, offset),
                }
              : offset <= 0
                ? {
                    line: line,
                    col: getTextOffsetInNode(element, container, 0),
                  }
                : offset < container.childNodes.length
                  ? {
                      line: line,
                      col: getTextOffsetInNode(element, container.childNodes[offset], 0),
                    }
                  : {
                      line: line,
                      col:
                        getTextOffsetInNode(element, container, 0) +
                        (container.textContent?.length ?? 0),
                    }
            : {
                line: line,
                col: boundary === "start" ? 0 : getLineText(line).length,
              };
    },
    start = end(selectionRange.startContainer, selectionRange.startOffset, "start");
  end = end(selectionRange.endContainer, selectionRange.endOffset, "end");
  if (!start || !end) {
    let line,
      line2,
      lineElements = current.querySelectorAll(".code-line[data-line-number]");
    for (let l = 0; l < lineElements.length; l++) {
      if (!selectionRange.intersectsNode(lineElements[l])) continue;
      let lineNumber = Number(lineElements[l].getAttribute("data-line-number"));
      if (Number.isFinite(lineNumber) && !(lineNumber <= 0)) {
        if (line === undefined || lineNumber < line) line = lineNumber;
        if (line2 === undefined || lineNumber > line2) line2 = lineNumber;
      }
    }
    if (!(start || line === undefined)) {
      start = {
        line: line,
        col: 0,
      };
    }
    if (!(end || line2 === undefined)) {
      end = {
        line: line2,
        col: getLineText(line2).length,
      };
    }
  }
  return start && end
    ? {
        start: start,
        end: end,
      }
    : null;
}
function handleFocus(event) {
  event.currentTarget.toggleAttribute(
    "data-nested-editor-focused",
    isEditableElement(event.target)
  );
}
export function useFindInPane(tabId, maxMatches) {
  var dispatch = useDispatch(),
    isFindBarVisible = useSelector((state) => !!state.findInPane[tabId]?.isFindBarVisible),
    searchTerm = useSelector((state) => state.findInPane[tabId]?.searchTerm ?? ""),
    currentMatchIndex = useSelector((state) => state.findInPane[tabId]?.currentMatchIndex ?? 0),
    options2 = useSelector((state) => state.findInPane[tabId]?.options ?? options),
    matches = useSelector((state) => state.findInPane[tabId]?.matches ?? EMPTY_FIND_MATCHES),
    totalMatches = useSelector((state) => state.findInPane[tabId]?.totalMatches ?? 0),
    scrollTrigger = useSelector((state) => state.findInPane[tabId]?.scrollTrigger ?? 0),
    focusTrigger = useSelector((state) => state.findInPane[tabId]?.focusTrigger ?? 0),
    setIsFindBarVisible2 = React.useCallback(
      (isFindBarVisible) => {
        dispatch(
          setIsFindBarVisible({
            tabId: tabId,
            isFindBarVisible: isFindBarVisible,
          })
        );
      },
      [dispatch, tabId]
    ),
    setSearchTerm2 = React.useCallback(
      (searchTerm) => {
        dispatch(
          setSearchTerm({
            tabId: tabId,
            searchTerm: searchTerm,
          })
        );
      },
      [dispatch, tabId]
    ),
    goToNextMatch2 = React.useCallback(() => {
      dispatch(
        goToNextMatch({
          tabId: tabId,
        })
      );
    }, [dispatch, tabId]),
    goToPreviousMatch2 = React.useCallback(() => {
      dispatch(
        goToPreviousMatch({
          tabId: tabId,
        })
      );
    }, [dispatch, tabId]),
    setOptions2 = React.useCallback(
      (options) => {
        dispatch(
          setOptions({
            tabId: tabId,
            options: options,
          })
        );
      },
      [dispatch, tabId]
    ),
    setMatches2 = React.useCallback(
      (matches, currentMatchIndex) => {
        dispatch(
          setMatches({
            tabId: tabId,
            matches: matches,
            currentMatchIndex: currentMatchIndex,
          })
        );
      },
      [dispatch, tabId]
    ),
    triggerFindFocus2 = React.useCallback(() => {
      dispatch(
        triggerFindFocus({
          tabId: tabId,
        })
      );
    }, [dispatch, tabId]);
  return React.useMemo(
    () => ({
      isFindBarVisible: isFindBarVisible,
      searchTerm: searchTerm,
      currentMatchIndex: currentMatchIndex,
      options: options2,
      matches: matches,
      totalMatches: totalMatches,
      maxMatches: maxMatches,
      scrollTrigger: scrollTrigger,
      focusTrigger: focusTrigger,
      setIsFindBarVisible: setIsFindBarVisible2,
      setSearchTerm: setSearchTerm2,
      goToNextMatch: goToNextMatch2,
      goToPreviousMatch: goToPreviousMatch2,
      setOptions: setOptions2,
      setMatches: setMatches2,
      triggerFindFocus: triggerFindFocus2,
    }),
    [
      isFindBarVisible,
      searchTerm,
      currentMatchIndex,
      options2,
      matches,
      totalMatches,
      maxMatches,
      scrollTrigger,
      focusTrigger,
      setIsFindBarVisible2,
      setSearchTerm2,
      goToNextMatch2,
      goToPreviousMatch2,
      setOptions2,
      setMatches2,
      triggerFindFocus2,
    ]
  );
}
function useArtifactUpdateNotice(sourceUri, contents, enabled) {
  var [prev, setPrev] = React.useState({
      sourceUri: sourceUri,
      contents: contents,
    }),
    [updateCount, setUpdateCount] = React.useState(0),
    [isVisible, setIsVisible] = React.useState(false);
  if (prev.sourceUri !== sourceUri || prev.contents !== contents) {
    let shouldShow =
      enabled && prev.sourceUri === sourceUri && prev.contents != null && contents != null;
    setPrev({
      sourceUri: sourceUri,
      contents: contents,
    });
    setIsVisible(shouldShow);
    if (shouldShow) {
      setUpdateCount((count) => count + 1);
    }
  }
  React.useEffect(() => {
    if (isVisible) {
      var timeoutId = setTimeout(() => {
        setIsVisible(false);
      }, 5e3);
      return () => {
        clearTimeout(timeoutId);
      };
    }
  }, [isVisible, updateCount]);
  sourceUri = React.useCallback(() => {
    setIsVisible(false);
  }, []);
  return {
    visible: enabled && isVisible,
    dismiss: sourceUri,
  };
}
export function useOpenConversationLink(cascadeId2) {
  var openConversation = useOpenConversation(),
    isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled(),
    openAuxTab = useOpenAuxTab(),
    getActiveCascadeId = useGetActiveCascadeId(),
    panelScope = useResolvedPanelScope(cascadeId2),
    { sideQuestionView: sideQuestionView } = useAuxPaneFeatureFlags(),
    showNotification = useShowNotification(),
    store = useStore();
  return React.useCallback(
    (cascadeId, options) => {
      if (cascadeId) {
        var p = getActiveCascadeId(),
          currentCascadeId = cascadeId2 ?? p;
        if (!isAuxPaneRedesignEnabled || (cascadeId !== currentCascadeId && cascadeId !== p)) {
          p = store.getState();
          var parentCascadeId = findSideQuestionParentCascadeId(
              p,
              panelScope?.kind === "cascadeId" ? panelScope.cascadeId : undefined,
              cascadeId
            ),
            isSideQuestion =
              parentCascadeId !== undefined &&
              (!options?.childOnly || parentCascadeId === currentCascadeId);
          if (isSideQuestion && sideQuestionView) {
            openAuxTab(
              {
                type: "sideQuestionView",
                sideQuestionView: {
                  cascadeId: cascadeId,
                  parentCascadeId: parentCascadeId,
                },
              },
              undefined,
              {
                panelScope: panelScope,
                source: "conversation_pill",
              }
            );
          } else {
            if (isSideQuestion || (options?.source === "side_question" && !options.childOnly)) {
              showNotification({
                tag: "side-question-unavailable",
                title: "This side question isn't available in this conversation.",
              });
            } else {
              if (parentCascadeId === undefined) {
                p = selectParentConversationId(p, cascadeId);
                if (
                  isAuxPaneRedesignEnabled &&
                  (options?.childOnly ? currentCascadeId && p === currentCascadeId : p)
                ) {
                  openAuxTab(
                    {
                      type: "subagentView",
                      subagentView: {
                        childCascadeId: cascadeId,
                      },
                    },
                    undefined,
                    {
                      panelScope: panelScope,
                      source: "conversation_pill",
                    }
                  );
                } else {
                  if (!options?.childOnly) {
                    openConversation(cascadeId);
                  }
                }
              }
            }
          }
        }
      }
    },
    [
      getActiveCascadeId,
      isAuxPaneRedesignEnabled,
      store,
      sideQuestionView,
      panelScope,
      openAuxTab,
      showNotification,
      cascadeId2,
      openConversation,
    ]
  );
}
export function useRefreshFileContents(sourceUri) {
  var conversationId = useConversationId(),
    context = React.useContext(FileSystemProvidersContext),
    dispatch = useDispatch();
  return React.useCallback(() => {
    if (sourceUri) {
      var uri = stripUriFragment(sourceUri),
        fileSystemProvider = context.get(parseUri(uri).authority);
      if (fileSystemProvider) {
        dispatch(
          api3.endpoints.getFileContents.initiate(
            {
              uri: uri,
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
        fileSystemProvider.notifyFileChange?.(uri, conversationId);
      }
    }
  }, [sourceUri, conversationId, context, dispatch]);
}
function useExportFileDialog({
  dialogService: dialogService,
  getSourceUri: getSourceUri,
  getDefaultPath: getDefaultPath,
  dialogTitle = "Export",
}) {
  var [exportSuccess, setExportSuccess] = React.useState(false);
  React.useEffect(() => {
    if (exportSuccess) {
      let timeoutId = setTimeout(() => setExportSuccess(false), 2e3);
      return () => clearTimeout(timeoutId);
    }
  }, [exportSuccess]);
  var handleExport = React.useCallback(async () => {
    let sourceUri = getSourceUri();
    if (sourceUri) {
      var defaultPath = getDefaultPath();
      try {
        if (
          await dialogService.saveFileWithDialog(
            {
              title: dialogTitle,
              defaultPath: defaultPath,
              filters: [
                {
                  name: "All Files",
                  extensions: ["*"],
                },
              ],
            },
            sourceUri
          )
        ) {
          setExportSuccess(true);
        }
      } catch (error) {
        undefined;
        console.error("Failed to export file:", error);
      }
    }
  }, [dialogService, getSourceUri, getDefaultPath, dialogTitle]);
  return {
    exportSuccess: exportSuccess,
    handleExport: handleExport,
  };
}
function copyPrintElementAttributes(source, target) {
  if (source.style.width) {
    target.style.width = source.style.width;
  }
  if (source.style.height) {
    target.style.height = source.style.height;
  }
  if (source.className) {
    target.className = source.className;
  }
  if ((source = source.getAttribute("aria-label"))) {
    target.setAttribute("aria-label", source);
  }
}
function cloneElementForPrint(source, contentDocument) {
  var c = contentDocument.createElement("div"),
    d = contentDocument.importNode(source, true);
  c.appendChild(d);
  var f = d;
  c = f;
  d = [];
  var g = [];
  if (source.tagName.toLowerCase() === "canvas" && f.tagName.toLowerCase() === "canvas") {
    d.push(source);
    g.push(f);
  }
  d.push(...Array.from(source.querySelectorAll("canvas")));
  g.push(...Array.from(f.querySelectorAll("canvas")));
  f = Math.min(d.length, g.length);
  for (var h = 0; h < f; h++) {
    let sourceCanvas = d[h],
      clonedCanvas = g[h];
    try {
      var src = sourceCanvas.toDataURL("image/png"),
        l = contentDocument.createElement("img");
      l.src = src;
      l.setAttribute("data-inlined-canvas", "true");
      copyPrintElementAttributes(sourceCanvas, l);
      clonedCanvas.replaceWith(l);
      if (clonedCanvas === c) {
        c = l;
      }
    } catch {}
  }
  src = d = c;
  l = [];
  c = [];
  if (source.tagName.toLowerCase() === "video" && d.tagName.toLowerCase() === "video") {
    l.push(source);
    c.push(d);
  }
  l.push(...Array.from(source.querySelectorAll("video")));
  c.push(...Array.from(d.querySelectorAll("video")));
  source = Math.min(l.length, c.length);
  for (d = 0; d < source; d++) {
    g = l[d];
    f = c[d];
    if (!(g.readyState < 2 || g.videoWidth <= 0 || g.videoHeight <= 0))
      try {
        let element = (g.ownerDocument ?? contentDocument).createElement("canvas");
        element.width = g.videoWidth;
        element.height = g.videoHeight;
        let context = element.getContext("2d");
        if (!context) continue;
        context.drawImage(g, 0, 0, element.width, element.height);
        a: {
          let { data: data } = context.getImageData(0, 0, element.width, element.height);
          for (h = 3; h < data.length; h += 4)
            if (data[h] > 0) {
              var hasOpaquePixel = true;
              break a;
            }
          hasOpaquePixel = false;
        }
        if (!hasOpaquePixel) continue;
        let src2 = element.toDataURL("image/png"),
          element2 = contentDocument.createElement("img");
        element2.src = src2;
        element2.setAttribute("data-inlined-video", "true");
        copyPrintElementAttributes(g, element2);
        f.replaceWith(element2);
        if (f === src) {
          src = element2;
        }
      } catch {}
  }
  d = src;
  d.remove();
  return d;
}
async function waitForPrintAssets(contentDocument, assetTimeoutMs) {
  let imagePromises = Array.from(contentDocument.images)
      .filter((item) => !item.complete)
      .map(
        (item) =>
          new Promise((resolve) => {
            item.addEventListener("load", () => void resolve(), {
              once: true,
            });
            item.addEventListener("error", () => void resolve(), {
              once: true,
            });
          })
      ),
    fontsPromise = contentDocument.fonts
      ? contentDocument.fonts.ready.then(() => {})
      : Promise.resolve();
  await Promise.race([
    Promise.all([...imagePromises, fontsPromise]).then(() => {}),
    new Promise((resolve) => {
      setTimeout(resolve, assetTimeoutMs);
    }),
  ]);
}
async function printViaHiddenIframe({
  doc: doc,
  source: source,
  title: title,
  assetTimeoutMs: assetTimeoutMs,
  onCopied: onCopied,
}) {
  activePrintCleanup?.();
  let element = doc.createElement("iframe");
  element.setAttribute("aria-hidden", "true");
  element.setAttribute("tabindex", "-1");
  element.style.position = "fixed";
  element.style.right = "0";
  element.style.bottom = "0";
  element.style.width = "0";
  element.style.height = "0";
  element.style.border = "0";
  element.style.visibility = "hidden";
  doc.body.appendChild(element);
  let title2 = "",
    didChangeTitle = false,
    cleanedUp = false,
    timeoutId,
    cleanup = () => {
      if (!cleanedUp) {
        cleanedUp = true;
        if (timeoutId !== undefined) {
          clearTimeout(timeoutId);
          timeoutId = undefined;
        }
        if (activePrintCleanup === cleanup) {
          activePrintCleanup = null;
        }
        if (didChangeTitle) {
          doc.title = title2;
          didChangeTitle = false;
        }
        element.remove();
      }
    };
  activePrintCleanup = cleanup;
  try {
    let contentDocument = element.contentDocument,
      contentWindow = element.contentWindow;
    if (!contentDocument || !contentWindow) {
      cleanup();
      return false;
    }
    contentDocument.title = title;
    let element2 = contentDocument.createElement("style");
    element2.textContent =
      "\n  @page {\n    margin: 15mm 20mm;\n    size: letter portrait;\n  }\n\n  /* Print backgrounds (table headers, code surfaces) instead of dropping them. */\n  * {\n    box-sizing: border-box;\n    -webkit-print-color-adjust: exact !important;\n    print-color-adjust: exact !important;\n  }\n\n  html,\n  body {\n    background: #ffffff !important;\n    color: #1f2328 !important;\n    margin: 0;\n    padding: 0;\n    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto,\n      Helvetica, Arial, sans-serif;\n    font-size: 11pt;\n    line-height: 1.6;\n  }\n\n  /* The app renders on a dark surface; force every inherited colour to print. */\n  body * {\n    background-color: transparent;\n    color: #1f2328 !important;\n    border-color: #d1d9e0 !important;\n  }\n\n  h1,\n  h2,\n  h3,\n  h4,\n  h5,\n  h6 {\n    color: #0f172a !important;\n    font-weight: 700;\n    margin-top: 1.5em;\n    margin-bottom: 0.5em;\n    page-break-after: avoid;\n    break-after: avoid;\n  }\n\n  h1 {\n    font-size: 20pt;\n    border-bottom: 2px solid #d1d9e0;\n    padding-bottom: 6px;\n  }\n\n  h2 {\n    font-size: 15pt;\n    border-bottom: 1px solid #e2e8f0;\n    padding-bottom: 4px;\n  }\n\n  h3 {\n    font-size: 13pt;\n  }\n\n  p,\n  ul,\n  ol {\n    margin-top: 0.5em;\n    margin-bottom: 0.75em;\n  }\n\n  li {\n    margin-bottom: 0.35em;\n  }\n\n  a {\n    color: #0b57d0 !important;\n    text-decoration: underline;\n  }\n\n  table {\n    width: 100%;\n    border-collapse: collapse;\n    margin: 1.2em 0;\n    font-size: 10pt;\n    page-break-inside: avoid;\n    break-inside: avoid;\n  }\n\n  th,\n  td {\n    border: 1px solid #d1d9e0 !important;\n    padding: 8px 10px;\n    text-align: left;\n    vertical-align: top;\n  }\n\n  th {\n    background-color: #f1f5f9 !important;\n    font-weight: 600;\n  }\n\n  tr:nth-child(even) td {\n    background-color: #f8fafc !important;\n  }\n\n  blockquote {\n    margin: 1.2em 0;\n    padding: 10px 16px;\n    background-color: #f8fafc !important;\n    border-left: 4px solid #0b57d0 !important;\n    page-break-inside: avoid;\n    break-inside: avoid;\n  }\n\n  code,\n  pre {\n    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,\n      monospace;\n    font-size: 9.5pt;\n  }\n\n  code {\n    background-color: #f1f5f9 !important;\n    padding: 2px 4px;\n    border-radius: 4px;\n  }\n\n  pre {\n    background-color: #f8fafc !important;\n    border: 1px solid #e2e8f0 !important;\n    border-radius: 6px;\n    padding: 12px;\n    white-space: pre-wrap;\n    word-break: break-word;\n    page-break-inside: avoid;\n    break-inside: avoid;\n  }\n\n  pre code {\n    background-color: transparent !important;\n    padding: 0;\n  }\n\n  /* Override theme-coloured tokens so dark-theme code stays readable. */\n  pre code,\n  pre code * {\n    color: #1f2328 !important;\n  }\n\n  hr {\n    border: none;\n    border-top: 1px solid #e2e8f0;\n    margin: 1.5em 0;\n  }\n\n  img,\n  svg,\n  video {\n    max-width: 100% !important;\n    height: auto !important;\n    page-break-inside: avoid;\n    break-inside: avoid;\n  }\n\n  video {\n    display: block;\n    width: 100%;\n    min-height: 120px;\n    background-color: #f1f5f9 !important;\n    border: 1px solid #d1d9e0 !important;\n    border-radius: 6px;\n  }\n\n  /* Mermaid colours its own inline SVG; leave that intact. */\n  svg * {\n    color: revert !important;\n  }\n\n  /* Interactive chrome carries no meaning on paper. */\n  button,\n  input,\n  textarea,\n  select,\n  /* Clickable wrappers around media (e.g. Mermaid diagrams that open a\n     lightbox) are content, not chrome. This selector still hides a\n     role=button wrapper whose image has no src yet (render in flight), which\n     would otherwise print a broken-image glyph. Src-less images outside\n     role=button wrappers are not covered here. */\n  [role='button']:not(:has(img[src], video, canvas)),\n  [data-testid='comment-thread'],\n  /* Screen-reader-only text is hidden by app CSS that is not loaded here. */\n  .sr-only,\n  .no-print {\n    display: none !important;\n  }\n\n  /* Position the fallback video play overlay inside its card without Tailwind CSS. */\n  :has(> [data-testid='video-play-overlay']) {\n    position: relative !important;\n  }\n\n  [data-testid='video-play-overlay'] {\n    position: absolute !important;\n    inset: 0 !important;\n    display: flex !important;\n    align-items: center !important;\n    justify-content: center !important;\n    pointer-events: none !important;\n  }\n\n  [data-testid='video-play-overlay'] > div {\n    display: flex !important;\n    flex-shrink: 0 !important;\n    width: 48px !important;\n    height: 48px !important;\n    align-items: center !important;\n    justify-content: center !important;\n    border-radius: 9999px !important;\n    background-color: rgba(0, 0, 0, 0.5) !important;\n    color: #ffffff !important;\n  }\n\n  [data-testid='video-play-overlay'] svg,\n  [data-testid='video-play-overlay'] svg * {\n    color: #ffffff !important;\n    fill: currentColor !important;\n  }\n\n  /* Hide the video play overlay when the video was inlined into a static frame. */\n  :has(img[data-inlined-video='true']) > [data-testid='video-play-overlay'],\n  img[data-inlined-video='true'] ~ [data-testid='video-play-overlay'] {\n    display: none !important;\n  }\n";
    contentDocument.head.appendChild(element2);
    let clonedElement;
    try {
      clonedElement = cloneElementForPrint(source, contentDocument);
    } finally {
      onCopied?.();
    }
    contentDocument.body.appendChild(clonedElement);
    await waitForPrintAssets(contentDocument, assetTimeoutMs);
    if (cleanedUp || !element.isConnected || !element.contentWindow) {
      cleanup();
      return false;
    }
    if (title) {
      title2 = doc.title;
      doc.title = title;
      didChangeTitle = true;
    }
    contentWindow.addEventListener("afterprint", cleanup, {
      once: true,
    });
    timeoutId = setTimeout(cleanup, 6e4);
    if (doc.hasFocus()) {
      contentWindow.focus();
    }
    contentWindow.print();
    return true;
  } catch (error) {
    undefined;
    cleanup();
    throw error;
  }
}
export async function printElementToPdf({
  source: source,
  title = "Document",
  assetTimeoutMs = 3e3,
}) {
  if (typeof document === "undefined") return false;
  let doc = source.ownerDocument ?? document;
  var onCopied = ++printRequestGeneration;
  if (source.querySelector("[data-print-expandable]") === null)
    return printViaHiddenIframe({
      doc: doc,
      source: source,
      title: title,
      assetTimeoutMs: assetTimeoutMs,
    });
  let restoreExpanded = await expandPrintRootElements(source);
  if (onCopied !== printRequestGeneration) {
    restoreExpanded();
    return false;
  }
  let restored = false;
  onCopied = () => {
    if (!restored) {
      restored = true;
      restoreExpanded();
    }
  };
  try {
    return await printViaHiddenIframe({
      doc: doc,
      source: source,
      title: title,
      assetTimeoutMs: assetTimeoutMs,
      onCopied: onCopied,
    });
  } finally {
    undefined;
    onCopied();
  }
}
function ConversationPill({ cascadeId: cascadeId, ...restProps }) {
  var icon = useFeatureManager().get("conversationView")?.hideSubagents ?? false,
    cascadeActivityState = useCascadeActivityState(cascadeId),
    isSubagent = !!useParentCascadeId(cascadeId),
    label = useTrajectoryTitle(cascadeId);
  if (isSubagent && icon) return <span>{restProps.children}</span>;
  icon = (
    <AgentStatusIcon
      isLoading={cascadeActivityState?.isLoading ?? false}
      isBackgroundWorking={cascadeActivityState?.isBackgroundWorking ?? false}
      isPendingUserInteraction={cascadeActivityState?.isPendingUserInteraction ?? false}
      toolName={cascadeActivityState?.toolName}
      isUnread={false}
      size={14}
      idleFallback={
        <SymbolIcon
          name={isSubagent ? "robot_2" : "chat_bubble"}
          size={14}
          className="stroke-1"
          data-testid={
            isSubagent ? "conversation-pill-icon-subagent" : "conversation-pill-icon-conversation"
          }
        />
      }
    />
  );
  return <BaseConversationPill cascadeId={cascadeId} label={label} {...restProps} icon={icon} />;
}
export function parseLogoUrl(logo) {
  if (!logo) return {};
  try {
    var parsedUrl = new URL(logo);
  } catch {
    return {};
  }
  return parsedUrl.protocol === "https:"
    ? {
        remote: parsedUrl.href,
      }
    : parsedUrl.protocol === "file:"
      ? {
          file: parsedUrl.href,
        }
      : {};
}
function getLogoFallbackBadge(name) {
  if (name) {
    var firstChar = name.match(/[\p{L}\p{N}]/u)?.[0];
    if (firstChar) {
      var hash = 0;
      for (let char of name) hash = (hash * 31 + (char.codePointAt(0) ?? 0)) >>> 0;
      return {
        letter: firstChar.toUpperCase(),
        color: LOGO_FALLBACK_COLORS[hash % LOGO_FALLBACK_COLORS.length],
      };
    }
  }
}
function isFileBytesCached(file) {
  return file
    ? (file = resolveArtifactFileUri(file))
      ? getCachedFileBytes(file) !== undefined
      : false
    : false;
}
export function CustomizationLogo({
  src: src,
  name: name,
  className: className,
  iconClassName: iconClassName,
  bare: bare,
}) {
  var { remote: remote, file: file } = parseLogoUrl(src),
    ref = React.useRef(null),
    [activatedFile, setActivatedFile] = React.useState(() =>
      isFileBytesCached(file) ? file : undefined
    );
  if (file && activatedFile !== file && isFileBytesCached(file)) {
    setActivatedFile(file);
  }
  var shouldLoadFile =
    !file || typeof IntersectionObserver !== "function" || activatedFile === file;
  React.useEffect(() => {
    if (file && !shouldLoadFile) {
      var container = ref.current;
      if (container && container.isConnected) {
        var intersectionObserver = new IntersectionObserver(
          (entries) => {
            if (entries.some((item) => item.isIntersecting)) {
              setActivatedFile(file);
              intersectionObserver.disconnect();
            }
          },
          {
            rootMargin: "200px",
          }
        );
        intersectionObserver.observe(container);
        return () => {
          intersectionObserver.disconnect();
        };
      }
      setActivatedFile(file);
    }
  }, [file, shouldLoadFile]);
  var { blobUrl: blobUrl, loading: loading } = useFileBlobUrl(shouldLoadFile ? file : undefined),
    src2 = remote ?? blobUrl,
    [failedSrc, setFailedSrc] = React.useState(),
    [loadedSrc, setLoadedSrc] = React.useState();
  src = React.useCallback(
    (img) => {
      if (img?.complete && img.naturalWidth > 0 && src2) {
        setLoadedSrc(src2);
      }
    },
    [src2]
  );
  var showImage = !!src2 && src2 !== failedSrc,
    isLoadingFile = !!file && (!shouldLoadFile || (!blobUrl && loading)),
    showSkeleton =
      !bare && ((isLoadingFile && shouldLoadFile) || (showImage && loadedSrc !== src2));
  name = showImage || isLoadingFile ? undefined : getLogoFallbackBadge(name);
  var content = null;
  if (showImage) {
    content = (
      <img
        ref={src}
        src={src2}
        alt=""
        className={joinClassNames(
          "w-full h-full rounded-[inherit] object-contain",
          showSkeleton && "opacity-0"
        )}
        referrerPolicy="no-referrer"
        onLoad={() => {
          setLoadedSrc(src2);
        }}
        onError={() => {
          setFailedSrc(src2);
        }}
      />
    );
  } else {
    if (!isLoadingFile) {
      content = name ? (
        <svg
          viewBox="0 0 40 40"
          aria-hidden="true"
          className="w-full h-full rounded-[inherit] select-none"
        >
          <text
            x="50%"
            y="50%"
            dy="0.35em"
            textAnchor="middle"
            fontSize="20"
            fontWeight="500"
            fill="currentColor"
          >
            {name.letter}
          </text>
        </svg>
      ) : (
        <SymbolIcon name="extension" className={iconClassName} />
      );
    }
  }
  return (
    <div
      ref={ref}
      style={
        name
          ? {
              backgroundColor: name.color,
            }
          : undefined
      }
      className={joinClassNames(
        showImage
          ? ""
          : name
            ? "text-white"
            : joinClassNames("text-muted-foreground", !bare && "bg-muted"),
        showSkeleton && "skeleton-shimmer",
        "flex items-center justify-center flex-shrink-0 overflow-hidden",
        className
      )}
    >
      {content}
    </div>
  );
}
export function PluginLogoIcon({ sidecarId: sidecarId, mcpServerName: mcpServerName, size = 16 }) {
  var src = useFeatureManager().get("extensibility");
  src = useObservableState(src?.provider) ?? [];
  var installedPlugins = useOptionalCustomizationsStore();
  installedPlugins = useObservableState(installedPlugins?.provider)?.installedPlugins ?? [];
  if (sidecarId !== undefined) {
    let pluginPath = src.find((item) => item.sidecarId === sidecarId)?.pluginPath;
    src = pluginPath ? installedPlugins.find((item) => item.path === pluginPath)?.logo : undefined;
  } else
    src = installedPlugins.find((item) =>
      item.mcpServers.some((mcpServer) => mcpServer.serverName === mcpServerName)
    )?.logo;
  return src ? (
    <span
      className="flex"
      style={{
        width: size,
        height: size,
      }}
    >
      <CustomizationLogo src={src} bare className="w-full h-full rounded-sm" />
    </span>
  ) : (
    <SymbolIcon name="extension" size={size} />
  );
}
function useSidecarLinkHandlers() {
  var extensibilityFeature = useFeatureManager().get("extensibility"),
    resolveAuxPaneSidecarView = useResolveAuxPaneSidecarView(),
    openSidecarView = useOpenSidecarView(),
    openAuxPaneSidecarLink = useOpenAuxPaneSidecarLink(),
    { navigate: navigate, config: config } = useAutomationsNavigation(),
    { logEvent: logEvent } = useLogEvent(),
    getActiveCascadeId = useGetActiveCascadeId(),
    resolveSidecarLink = React.useCallback(
      (link) => {
        if (stripLeadingSlash(link) === "dashboard")
          return {
            title: `Open ${config.title}`,
            variant: "dashboard",
            icon: "dashboard",
          };
        link = resolveAuxPaneSidecarView(link);
        return link !== undefined
          ? {
              title: link.view.title,
              variant: "aux-pane",
              icon: <PluginLogoIcon sidecarId={link.view.sidecarId} size={14} />,
            }
          : undefined;
      },
      [config.title, resolveAuxPaneSidecarView]
    ),
    onSidecarLinkClick = React.useCallback(
      (link) => {
        if (stripLeadingSlash(link) === "dashboard") navigate();
        else if ((link = resolveAuxPaneSidecarView(link))) {
          let conversationId = getActiveCascadeId(),
            sidecars = extensibilityFeature?.provider?.getState?.();
          logEvent("sidecar_link_open_extension_click", {
            extra: buildSidecarAnalyticsExtra({
              sidecarId: link.view.sidecarId,
              sidecars: sidecars,
              conversationId: conversationId,
            }),
          });
          openSidecarView({
            view: link.view,
            queryParams: link.queryParams,
            conversationId: conversationId,
            forceReload: true,
          });
        }
      },
      [
        navigate,
        extensibilityFeature,
        resolveAuxPaneSidecarView,
        getActiveCascadeId,
        logEvent,
        openSidecarView,
      ]
    ),
    autoOpenSidecarLink = React.useCallback(
      (link) => {
        var queryIndex = link.indexOf("?");
        return queryIndex >= 0 &&
          new URLSearchParams(link.slice(queryIndex + 1)).get("auto_open") === "false"
          ? false
          : openAuxPaneSidecarLink(link);
      },
      [openAuxPaneSidecarLink]
    );
  return {
    onSidecarLinkClick: onSidecarLinkClick,
    resolveSidecarLink: resolveSidecarLink,
    autoOpenSidecarLink: autoOpenSidecarLink,
  };
}
function getPlatform() {
  var userAgentData = navigator.userAgentData;
  return userAgentData?.platform ? userAgentData.platform : navigator.platform;
}
function stopEvent2(event) {
  event.preventDefault();
  event.stopPropagation();
}
function isMouseLikePointerType2(current) {
  var pointerTypes = ["mouse", "pen"];
  pointerTypes.push("", undefined);
  return pointerTypes.includes(current);
}
function findNonDisabledIndex2(
  elementsRef,
  { startingIndex = -1, decrement = false, disabledIndices: disabledIndices, amount = 1 } = {}
) {
  do startingIndex += decrement ? -amount : amount;
  while (
    startingIndex >= 0 &&
    startingIndex <= elementsRef.current.length - 1 &&
    isIndexDisabled(elementsRef, startingIndex, disabledIndices)
  );
  return startingIndex;
}
function getGridNavigatedIndex2(
  elementsRef,
  {
    event: event,
    orientation: orientation,
    loop: loop,
    rtl: rtl,
    cols: amount,
    disabledIndices: disabledIndices,
    minIndex: minIndex,
    maxIndex: maxIndex,
    prevIndex: startingIndex,
    stopEvent = false,
  }
) {
  var startingIndex2 = startingIndex;
  if (event.key === "ArrowUp") {
    if (stopEvent) {
      stopEvent2(event);
    }
    if (startingIndex === -1) startingIndex2 = maxIndex;
    else {
      startingIndex2 = findNonDisabledIndex2(elementsRef, {
        startingIndex: startingIndex2,
        amount: amount,
        decrement: true,
        disabledIndices: disabledIndices,
      });
      if (loop && (startingIndex - amount < minIndex || startingIndex2 < 0)) {
        startingIndex2 = startingIndex % amount;
        let maxCol = maxIndex % amount,
          lastRowIndex = maxIndex - (maxCol - startingIndex2);
        startingIndex2 =
          maxCol === startingIndex2
            ? maxIndex
            : maxCol > startingIndex2
              ? lastRowIndex
              : lastRowIndex - amount;
      }
    }
    if (startingIndex2 < 0 || startingIndex2 >= elementsRef.current.length) {
      startingIndex2 = startingIndex;
    }
  }
  if (event.key === "ArrowDown") {
    if (stopEvent) {
      stopEvent2(event);
    }
    if (startingIndex === -1) {
      startingIndex2 = minIndex;
    } else {
      startingIndex2 = findNonDisabledIndex2(elementsRef, {
        startingIndex: startingIndex,
        amount: amount,
        disabledIndices: disabledIndices,
      });
      if (loop && startingIndex + amount > maxIndex) {
        startingIndex2 = findNonDisabledIndex2(elementsRef, {
          startingIndex: (startingIndex % amount) - amount,
          amount: amount,
          disabledIndices: disabledIndices,
        });
      }
    }
    if (startingIndex2 < 0 || startingIndex2 >= elementsRef.current.length) {
      startingIndex2 = startingIndex;
    }
  }
  if (orientation === "both") {
    orientation = floor(startingIndex / amount);
    if (event.key === (rtl ? "ArrowLeft" : "ArrowRight")) {
      if (stopEvent) {
        stopEvent2(event);
      }
      if (startingIndex % amount !== amount - 1) {
        startingIndex2 = findNonDisabledIndex2(elementsRef, {
          startingIndex: startingIndex,
          disabledIndices: disabledIndices,
        });
        if (loop && Math.floor(startingIndex2 / amount) !== orientation) {
          startingIndex2 = findNonDisabledIndex2(elementsRef, {
            startingIndex: startingIndex - (startingIndex % amount) - 1,
            disabledIndices: disabledIndices,
          });
        }
      } else {
        if (loop) {
          startingIndex2 = findNonDisabledIndex2(elementsRef, {
            startingIndex: startingIndex - (startingIndex % amount) - 1,
            disabledIndices: disabledIndices,
          });
        }
      }
      if (Math.floor(startingIndex2 / amount) !== orientation) {
        startingIndex2 = startingIndex;
      }
    }
    if (event.key === (rtl ? "ArrowRight" : "ArrowLeft")) {
      if (stopEvent) {
        stopEvent2(event);
      }
      if (startingIndex % amount !== 0) {
        startingIndex2 = findNonDisabledIndex2(elementsRef, {
          startingIndex: startingIndex,
          decrement: true,
          disabledIndices: disabledIndices,
        });
        if (loop && Math.floor(startingIndex2 / amount) !== orientation) {
          startingIndex2 = findNonDisabledIndex2(elementsRef, {
            startingIndex: startingIndex + (amount - (startingIndex % amount)),
            decrement: true,
            disabledIndices: disabledIndices,
          });
        }
      } else {
        if (loop) {
          startingIndex2 = findNonDisabledIndex2(elementsRef, {
            startingIndex: startingIndex + (amount - (startingIndex % amount)),
            decrement: true,
            disabledIndices: disabledIndices,
          });
        }
      }
      if (Math.floor(startingIndex2 / amount) !== orientation) {
        startingIndex2 = startingIndex;
      }
    }
    stopEvent = floor(maxIndex / amount) === orientation;
    if (startingIndex2 < 0 || startingIndex2 >= elementsRef.current.length) {
      startingIndex2 =
        loop && stopEvent
          ? event.key === (rtl ? "ArrowRight" : "ArrowLeft")
            ? maxIndex
            : findNonDisabledIndex2(elementsRef, {
                startingIndex: startingIndex - (startingIndex % amount) - 1,
                disabledIndices: disabledIndices,
              })
          : startingIndex;
    }
  }
  return startingIndex2;
}
function createGrid2(sizes, cols, dense) {
  var grid = [],
    cellIndex = 0;
  sizes.forEach(({ width: width, height: height }, index) => {
    var placed = false;
    for (dense && (cellIndex = 0); !placed;) {
      let cellIndices = [];
      for (let colOffset = 0; colOffset < width; colOffset++)
        for (let rowOffset = 0; rowOffset < height; rowOffset++)
          cellIndices.push(cellIndex + colOffset + rowOffset * cols);
      if ((cellIndex % cols) + width <= cols && cellIndices.every((item) => grid[item] == null)) {
        cellIndices.forEach((item) => {
          grid[item] = index;
        });
        placed = true;
      } else {
        cellIndex++;
      }
    }
  });
  return [...grid];
}
function getGridCellIndexOfCorner2(index, sizes, grid2, cols, corner) {
  if (index === -1) return -1;
  var topLeftIndex = grid2.indexOf(index);
  sizes = sizes[index];
  switch (corner) {
    case "tl":
      return topLeftIndex;
    case "tr":
      return sizes ? topLeftIndex + sizes.width - 1 : topLeftIndex;
    case "bl":
      return sizes ? topLeftIndex + (sizes.height - 1) * cols : topLeftIndex;
    case "br":
      return grid2.lastIndexOf(index);
  }
}
function getGridCellIndices2(indices, grid2) {
  return grid2.flatMap((item, index) => (indices.includes(item) ? [index] : []));
}
function isIndexDisabled(elementsRef, index, disabledIndices) {
  if (typeof disabledIndices === "function") return disabledIndices(index);
  if (disabledIndices) return disabledIndices.includes(index);
  elementsRef = elementsRef.current[index];
  return (
    elementsRef == null ||
    elementsRef.hasAttribute("disabled") ||
    elementsRef.getAttribute("aria-disabled") === "true"
  );
}
function contains2(parent, child) {
  if (!parent || !child) return false;
  var rootNode = child.getRootNode?.();
  if (parent.contains(child)) return true;
  if (rootNode && isShadowRoot(rootNode))
    for (; child;) {
      if (parent === child) return true;
      child = child.parentNode || child.host;
    }
  return false;
}
function getTarget2(event) {
  return "composedPath" in event ? event.composedPath()[0] : event.target;
}
function isEventTargetWithin2(event, floating) {
  return floating == null
    ? false
    : "composedPath" in event
      ? event.composedPath().includes(floating)
      : event.target != null && floating.contains(event.target);
}
function useLatestRef3(current) {
  var ref = React.useRef(current);
  useLayoutEffect5(() => {
    ref.current = current;
  });
  return ref;
}
function useEffectEvent(current) {
  var ref = React.useRef(() => {});
  useInsertionEffect2(() => {
    ref.current = current;
  });
  return React.useCallback((...args) => ref.current?.(...args), []);
}
function getNodeChildren2(current, id, onlyOpenChildren = true) {
  return current
    .filter((item) => item.parentId === id && (!onlyOpenChildren || item.context?.open))
    .flatMap((item) => [item, ...getNodeChildren2(current, item.id, onlyOpenChildren)]);
}
function sortByDocumentPosition2(nodeA, nodeB) {
  nodeA = nodeA.compareDocumentPosition(nodeB);
  return nodeA & Node.DOCUMENT_POSITION_FOLLOWING || nodeA & Node.DOCUMENT_POSITION_CONTAINED_BY
    ? -1
    : nodeA & Node.DOCUMENT_POSITION_PRECEDING || nodeA & Node.DOCUMENT_POSITION_CONTAINS
      ? 1
      : 0;
}
function FloatingList(props) {
  var children = props.children,
    elementsRef = props.elementsRef,
    labelsRef = props.labelsRef,
    [nodes, setNodes] = React.useState(() => new Set()),
    register = React.useCallback((node) => {
      setNodes((prevNodes) => new Set(prevNodes).add(node));
    }, []),
    unregister = React.useCallback((node) => {
      setNodes((prevNodes) => {
        prevNodes = new Set(prevNodes);
        prevNodes.delete(node);
        return prevNodes;
      });
    }, []),
    map = React.useMemo(() => {
      var map = new Map();
      Array.from(nodes.keys())
        .sort(sortByDocumentPosition2)
        .forEach((item, index) => {
          map.set(item, index);
        });
      return map;
    }, [nodes]);
  return (
    <FloatingListContext.Provider
      value={React.useMemo(
        () => ({
          register: register,
          unregister: unregister,
          map: map,
          elementsRef: elementsRef,
          labelsRef: labelsRef,
        }),
        [register, unregister, map, elementsRef, labelsRef]
      )}
    >
      {children}
    </FloatingListContext.Provider>
  );
}
function useListItem() {
  var label = {}.label,
    {
      register: register,
      unregister: unregister,
      map: map,
      elementsRef: elementsRef,
      labelsRef: labelsRef,
    } = React.useContext(FloatingListContext),
    [index, setIndex] = React.useState(null),
    ref2 = React.useRef(null),
    ref = React.useCallback(
      (current) => {
        ref2.current = current;
        if (index !== null) {
          elementsRef.current[index] = current;
          if (labelsRef) {
            labelsRef.current[index] = label !== undefined ? label : (current?.textContent ?? null);
          }
        }
      },
      [index, elementsRef, labelsRef, label]
    );
  useLayoutEffect7(() => {
    var node = ref2.current;
    if (node) {
      register(node);
      return () => {
        unregister(node);
      };
    }
  }, [register, unregister]);
  useLayoutEffect7(() => {
    var mappedIndex = ref2.current ? map.get(ref2.current) : null;
    if (mappedIndex != null) {
      setIndex(mappedIndex);
    }
  }, [map]);
  return React.useMemo(
    () => ({
      ref: ref,
      index: index == null ? -1 : index,
    }),
    [index, ref]
  );
}
function useMergeRefs(refs) {
  var undefinedRef = React.useRef(undefined),
    attachRefs = React.useCallback((current) => {
      var cleanups = refs.map((item) => {
        if (item != null) {
          if (typeof item === "function") {
            let cleanup = item(current);
            return typeof cleanup === "function"
              ? cleanup
              : () => {
                  item(null);
                };
          }
          item.current = current;
          return () => {
            item.current = null;
          };
        }
      });
      return () => {
        cleanups.forEach((item) => item?.());
      };
    }, refs);
  return React.useMemo(
    () =>
      refs.every((item) => item == null)
        ? null
        : (value) => {
            if (undefinedRef.current) {
              undefinedRef.current();
              undefinedRef.current = undefined;
            }
            if (value != null) {
              undefinedRef.current = attachRefs(value);
            }
          },
    refs
  );
}
function renderJsx(render, props) {
  return typeof render === "function" ? (
    render(props)
  ) : render ? (
    React.cloneElement(render, props)
  ) : (
    <div {...props} />
  );
}
function useFloatingId() {
  var [id, setId] = React.useState(() => (serverHandoffComplete ? genId() : undefined));
  useLayoutEffect3(() => {
    if (id == null) {
      setId(genId());
    }
  }, []);
  React.useEffect(() => {
    serverHandoffComplete = true;
  }, []);
  return id;
}
function createEventEmitter2() {
  var map = new Map();
  return {
    emit(event, data) {
      map.get(event)?.forEach((item) => item(data));
    },
    on(event, listener) {
      if (!map.has(event)) {
        map.set(event, new Set());
      }
      map.get(event).add(listener);
    },
    off(event, listener) {
      map.get(event)?.delete(listener);
    },
  };
}
function clearTimeoutIfSet(timeoutRef) {
  if (timeoutRef.current !== -1) {
    clearTimeout(timeoutRef.current);
    timeoutRef.current = -1;
  }
}
function createAttribute2(name) {
  return `data-floating-ui-${name}`;
}
function getDelay2(current, prop, current2) {
  return current2 && !isMouseLikePointerType2(current2)
    ? 0
    : typeof current === "number"
      ? current
      : typeof current === "function"
        ? ((current = current()), typeof current === "number" ? current : current?.[prop])
        : current?.[prop];
}
function getRestMs2(current) {
  return typeof current === "function" ? current() : current;
}
function useHover(context, props = {}) {
  var open = context.open,
    onOpenChange = context.onOpenChange,
    dataRef = context.dataRef,
    events = context.events,
    elements = context.elements,
    {
      enabled = true,
      delay = 0,
      handleClose = null,
      mouseOnly = false,
      restMs = 0,
      move = true,
    } = props,
    tree = React.useContext(FloatingTreeContext2),
    id = React.useContext(FloatingNodeContext2)?.id || null,
    latestRef3 = useLatestRef3(handleClose),
    latestRef32 = useLatestRef3(delay),
    latestRef33 = useLatestRef3(open),
    latestRef34 = useLatestRef3(restMs),
    undefinedRef = React.useRef(),
    ref = React.useRef(-1),
    undefinedRef2 = React.useRef(),
    ref2 = React.useRef(-1),
    ref3 = React.useRef(true),
    ref4 = React.useRef(false),
    ref5 = React.useRef(() => {}),
    ref6 = React.useRef(false),
    effectEvent = useEffectEvent(() => {
      var type = dataRef.current.openEvent?.type;
      return type?.includes("mouse") && type !== "mousedown";
    });
  React.useEffect(() => {
    function handleOpenChange({ open: open }) {
      if (!open) {
        clearTimeoutIfSet(ref);
        clearTimeoutIfSet(ref2);
        ref3.current = true;
        ref6.current = false;
      }
    }
    if (enabled) {
      events.on("openchange", handleOpenChange);
      return () => {
        events.off("openchange", handleOpenChange);
      };
    }
  }, [enabled, events]);
  React.useEffect(() => {
    function onDocumentMouseLeave(event) {
      if (effectEvent()) {
        onOpenChange(false, event, "hover");
      }
    }
    if (enabled && latestRef3.current && open) {
      var documentElement = (elements.floating?.ownerDocument || document).documentElement;
      documentElement.addEventListener("mouseleave", onDocumentMouseLeave);
      return () => {
        documentElement.removeEventListener("mouseleave", onDocumentMouseLeave);
      };
    }
  }, [elements.floating, open, onOpenChange, enabled, latestRef3, effectEvent]);
  var closeWithDelay = React.useCallback(
      (event, isInstant = true, reason = "hover") => {
        var delay2 = getDelay2(latestRef32.current, "close", undefinedRef.current);
        if (delay2 && !undefinedRef2.current) {
          clearTimeoutIfSet(ref);
          ref.current = window.setTimeout(() => onOpenChange(false, event, reason), delay2);
        } else {
          if (isInstant) {
            clearTimeoutIfSet(ref);
            onOpenChange(false, event, reason);
          }
        }
      },
      [latestRef32, onOpenChange]
    ),
    effectEvent2 = useEffectEvent(() => {
      ref5.current();
      undefinedRef2.current = undefined;
    }),
    effectEvent3 = useEffectEvent(() => {
      if (ref4.current) {
        let body = (elements.floating?.ownerDocument || document).body;
        body.style.pointerEvents = "";
        body.removeAttribute(safePolygonIdentifier);
        ref4.current = false;
      }
    }),
    effectEvent4 = useEffectEvent(() =>
      dataRef.current.openEvent
        ? ["click", "mousedown"].includes(dataRef.current.openEvent.type)
        : false
    );
  React.useEffect(() => {
    function onMouseEnter(event) {
      clearTimeoutIfSet(ref);
      ref3.current = false;
      if (!(
        (mouseOnly && !isMouseLikePointerType2(undefinedRef.current)) ||
        (getRestMs2(latestRef34.current) > 0 && !getDelay2(latestRef32.current, "open"))
      )) {
        var delay2 = getDelay2(latestRef32.current, "open", undefinedRef.current);
        if (delay2) {
          ref.current = window.setTimeout(() => {
            if (!latestRef33.current) {
              onOpenChange(true, event, "hover");
            }
          }, delay2);
        } else {
          if (!open) {
            onOpenChange(true, event, "hover");
          }
        }
      }
    }
    function onReferenceMouseLeave(event) {
      if (effectEvent4()) effectEvent3();
      else {
        ref5.current();
        var ownerDocument = elements.floating?.ownerDocument || document;
        clearTimeoutIfSet(ref2);
        ref6.current = false;
        if (latestRef3.current && dataRef.current.floatingContext) {
          if (!open) {
            clearTimeoutIfSet(ref);
          }
          undefinedRef2.current = latestRef3.current({
            ...dataRef.current.floatingContext,
            tree: tree,
            x: event.clientX,
            y: event.clientY,
            onClose() {
              effectEvent3();
              effectEvent2();
              if (!effectEvent4()) {
                closeWithDelay(event, true, "safe-polygon");
              }
            },
          });
          let handler = undefinedRef2.current;
          ownerDocument.addEventListener("mousemove", handler);
          ref5.current = () => {
            ownerDocument.removeEventListener("mousemove", handler);
          };
        } else if (
          undefinedRef.current === "touch" ? !contains2(elements.floating, event.relatedTarget) : 1
        )
          closeWithDelay(event);
      }
    }
    function onSafePolygonMouseLeave(event) {
      if (!effectEvent4()) {
        if (dataRef.current.floatingContext) {
          latestRef3.current?.({
            ...dataRef.current.floatingContext,
            tree: tree,
            x: event.clientX,
            y: event.clientY,
            onClose() {
              effectEvent3();
              effectEvent2();
              if (!effectEvent4()) {
                closeWithDelay(event);
              }
            },
          })(event);
        }
      }
    }
    function onFloatingMouseEnter() {
      clearTimeoutIfSet(ref);
    }
    function onFloatingMouseLeave(event) {
      if (!effectEvent4()) {
        closeWithDelay(event, false);
      }
    }
    if (enabled && isElement(elements.domReference)) {
      let domReference = elements.domReference,
        floating = elements.floating;
      if (open) {
        domReference.addEventListener("mouseleave", onSafePolygonMouseLeave);
      }
      if (move) {
        domReference.addEventListener("mousemove", onMouseEnter, {
          once: true,
        });
      }
      domReference.addEventListener("mouseenter", onMouseEnter);
      domReference.addEventListener("mouseleave", onReferenceMouseLeave);
      if (floating) {
        floating.addEventListener("mouseleave", onSafePolygonMouseLeave);
        floating.addEventListener("mouseenter", onFloatingMouseEnter);
        floating.addEventListener("mouseleave", onFloatingMouseLeave);
      }
      return () => {
        if (open) {
          domReference.removeEventListener("mouseleave", onSafePolygonMouseLeave);
        }
        if (move) {
          domReference.removeEventListener("mousemove", onMouseEnter);
        }
        domReference.removeEventListener("mouseenter", onMouseEnter);
        domReference.removeEventListener("mouseleave", onReferenceMouseLeave);
        if (floating) {
          floating.removeEventListener("mouseleave", onSafePolygonMouseLeave);
          floating.removeEventListener("mouseenter", onFloatingMouseEnter);
          floating.removeEventListener("mouseleave", onFloatingMouseLeave);
        }
      };
    }
  }, [
    elements,
    enabled,
    context,
    mouseOnly,
    move,
    closeWithDelay,
    effectEvent2,
    effectEvent3,
    onOpenChange,
    open,
    latestRef33,
    tree,
    latestRef32,
    latestRef3,
    dataRef,
    effectEvent4,
    latestRef34,
  ]);
  useLayoutEffect5(() => {
    if (enabled && open && latestRef3.current?.__options?.blockPointerEvents && effectEvent()) {
      ref4.current = true;
      let floating = elements.floating;
      if (isElement(elements.domReference) && floating) {
        let body = (elements.floating?.ownerDocument || document).body;
        setElementPrefixedAttribute(
          [safeAttrPrefix`data-floating-ui-`],
          body,
          safePolygonIdentifier,
          ""
        );
        let domReference = elements.domReference,
          floating2 = tree?.nodesRef.current.find((item) => item.id === id)?.context?.elements
            .floating;
        if (floating2) {
          floating2.style.pointerEvents = "";
        }
        body.style.pointerEvents = "none";
        domReference.style.pointerEvents = "auto";
        floating.style.pointerEvents = "auto";
        return () => {
          body.style.pointerEvents = "";
          domReference.style.pointerEvents = "";
          floating.style.pointerEvents = "";
        };
      }
    }
  }, [enabled, open, id, elements, tree, latestRef3, effectEvent]);
  useLayoutEffect5(() => {
    if (!open) {
      undefinedRef.current = undefined;
      ref6.current = false;
      effectEvent2();
      effectEvent3();
    }
  }, [open, effectEvent2, effectEvent3]);
  React.useEffect(
    () => () => {
      effectEvent2();
      clearTimeoutIfSet(ref);
      clearTimeoutIfSet(ref2);
      effectEvent3();
    },
    [enabled, elements.domReference, effectEvent2, effectEvent3]
  );
  var reference = React.useMemo(() => {
    function onPointerDown(event) {
      undefinedRef.current = event.pointerType;
    }
    return {
      onPointerDown: onPointerDown,
      onPointerEnter: onPointerDown,
      onMouseMove(event) {
        function openHover() {
          if (!(ref3.current || latestRef33.current)) {
            onOpenChange(true, nativeEvent, "hover");
          }
        }
        var nativeEvent = event.nativeEvent;
        if (!(
          (mouseOnly && !isMouseLikePointerType2(undefinedRef.current)) ||
          open ||
          getRestMs2(latestRef34.current) === 0 ||
          (ref6.current && event.movementX ** 2 + event.movementY ** 2 < 2)
        )) {
          clearTimeoutIfSet(ref2);
          if (undefinedRef.current === "touch") {
            openHover();
          } else {
            ref6.current = true;
            ref2.current = window.setTimeout(openHover, getRestMs2(latestRef34.current));
          }
        }
      },
    };
  }, [mouseOnly, onOpenChange, open, latestRef33, latestRef34]);
  return React.useMemo(
    () =>
      enabled
        ? {
            reference: reference,
          }
        : {},
    [enabled, reference]
  );
}
function enableScrollLock() {
  var a = getPlatform(),
    isIOS = /iP(hone|ad|od)|iOS/.test(a) || (a === "MacIntel" && navigator.maxTouchPoints > 1),
    style = document.body.style,
    paddingProperty =
      Math.round(document.documentElement.getBoundingClientRect().left) +
      document.documentElement.scrollLeft
        ? "paddingLeft"
        : "paddingRight";
  a = window.innerWidth - document.documentElement.clientWidth;
  var scrollLeft = style.left ? parseFloat(style.left) : window.scrollX,
    scrollTop = style.top ? parseFloat(style.top) : window.scrollY;
  style.overflow = "hidden";
  style.setProperty("--floating-ui-scrollbar-width", `${a}px`);
  if (a) {
    style[paddingProperty] = `${a}px`;
  }
  if (isIOS) {
    Object.assign(style, {
      position: "fixed",
      top: `${-(scrollTop - Math.floor(window.visualViewport?.offsetTop || 0))}px`,
      left: `${-(scrollLeft - Math.floor(window.visualViewport?.offsetLeft || 0))}px`,
      right: "0",
    });
  }
  return () => {
    Object.assign(style, {
      overflow: "",
      [paddingProperty]: "",
    });
    style.removeProperty("--floating-ui-scrollbar-width");
    if (isIOS) {
      Object.assign(style, {
        position: "",
        top: "",
        left: "",
        right: "",
      });
      window.scrollTo(scrollLeft, scrollTop);
    }
  };
}
function useDismiss2(context2, options = {}) {
  var open = context2.open,
    onOpenChange = context2.onOpenChange,
    elements = context2.elements,
    dataRef = context2.dataRef,
    {
      enabled = true,
      escapeKey = true,
      outsidePress = true,
      outsidePressEvent = "pointerdown",
      referencePress = false,
      referencePressEvent = "pointerdown",
      ancestorScroll = false,
      bubbles: bubbles,
      capture: capture,
    } = options,
    context = React.useContext(FloatingTreeContext2);
  context2 = useEffectEvent(typeof outsidePress === "function" ? outsidePress : () => false);
  var resolvedOutsidePress = typeof outsidePress === "function" ? context2 : outsidePress,
    ref = React.useRef(false),
    { escapeKey: escapeKey2, outsidePress: outsidePress2 } = normalizeProp(bubbles),
    { escapeKey: escapeKey3, outsidePress: outsidePress3 } = normalizeProp(capture),
    ref2 = React.useRef(false),
    onKeyDown = useEffectEvent((event) => {
      if (open && enabled && escapeKey && event.key === "Escape" && !ref2.current) {
        var childNodes = dataRef.current.floatingContext?.nodeId;
        childNodes = context ? getNodeChildren2(context.nodesRef.current, childNodes) : [];
        if (!escapeKey2 && (event.stopPropagation(), childNodes.length > 0)) {
          let shouldClose = true;
          childNodes.forEach((item) => {
            if (item.context?.open && !item.context.dataRef.current.__escapeKeyBubbles) {
              shouldClose = false;
            }
          });
          if (!shouldClose) return;
        }
        onOpenChange(false, "nativeEvent" in event ? event.nativeEvent : event, "escape-key");
      }
    }),
    effectEvent = useEffectEvent((event) => {
      var handleKeyDown = () => {
        onKeyDown(event);
        getTarget2(event)?.removeEventListener("keydown", handleKeyDown);
      };
      getTarget2(event)?.addEventListener("keydown", handleKeyDown);
    }),
    effectEvent2 = useEffectEvent((event) => {
      var N = dataRef.current.insideReactTree;
      dataRef.current.insideReactTree = false;
      var R = ref.current;
      ref.current = false;
      if (!(
        (outsidePressEvent === "click" && R) ||
        N ||
        (typeof resolvedOutsidePress === "function" && !resolvedOutsidePress(event))
      )) {
        N = getTarget2(event);
        R = (elements.floating?.ownerDocument || document).querySelectorAll(
          `[${createAttribute2("inert")}]`
        );
        for (
          var ancestorElement = isElement(N) ? N : null;
          ancestorElement && !isLastTraversableNode(ancestorElement);
        ) {
          var P = getParentNode(ancestorElement);
          if (isLastTraversableNode(P) || !isElement(P)) break;
          ancestorElement = P;
        }
        if (
          !R.length ||
          !isElement(N) ||
          N.matches("html,body") ||
          contains2(N, elements.floating) ||
          !Array.from(R).every((item) => !contains2(ancestorElement, item))
        ) {
          if (isHTMLElement2(N) && floating) {
            var Q = isLastTraversableNode(N);
            P = getElementComputedStyle(N);
            let scrollableRegex = /auto|scroll/;
            R = Q || scrollableRegex.test(P.overflowX);
            Q = Q || scrollableRegex.test(P.overflowY);
            P = P.direction === "rtl";
            R =
              R &&
              N.clientWidth > 0 &&
              N.scrollWidth > N.clientWidth &&
              event.offsetY > N.clientHeight;
            if (
              (Q &&
                N.clientHeight > 0 &&
                N.scrollHeight > N.clientHeight &&
                (P
                  ? event.offsetX <= N.offsetWidth - N.clientWidth
                  : event.offsetX > N.clientWidth)) ||
              R
            )
              return;
          }
          N = dataRef.current.floatingContext?.nodeId;
          R =
            context &&
            getNodeChildren2(context.nodesRef.current, N).some((item) =>
              isEventTargetWithin2(event, item.context?.elements.floating)
            );
          if (!(
            isEventTargetWithin2(event, elements.floating) ||
            isEventTargetWithin2(event, elements.domReference) ||
            R
          )) {
            N = context ? getNodeChildren2(context.nodesRef.current, N) : [];
            if (N.length > 0) {
              let shouldClose = true;
              N.forEach((item) => {
                if (item.context?.open && !item.context.dataRef.current.__outsidePressBubbles) {
                  shouldClose = false;
                }
              });
              if (!shouldClose) return;
            }
            onOpenChange(false, event, "outside-press");
          }
        }
      }
    }),
    effectEvent3 = useEffectEvent((event) => {
      var handleOutsidePress = () => {
        effectEvent2(event);
        getTarget2(event)?.removeEventListener(outsidePressEvent, handleOutsidePress);
      };
      getTarget2(event)?.addEventListener(outsidePressEvent, handleOutsidePress);
    });
  React.useEffect(() => {
    function onScroll(event) {
      onOpenChange(false, event, "ancestor-scroll");
    }
    function onCompositionStart() {
      window.clearTimeout(compositionTimeoutId);
      ref2.current = true;
    }
    function onCompositionEnd() {
      compositionTimeoutId = window.setTimeout(
        () => {
          ref2.current = false;
        },
        isWebKit2() ? 5 : 0
      );
    }
    if (open && enabled) {
      dataRef.current.__escapeKeyBubbles = escapeKey2;
      dataRef.current.__outsidePressBubbles = outsidePress2;
      var compositionTimeoutId = -1,
        ownerDocument = elements.floating?.ownerDocument || document;
      if (escapeKey) {
        ownerDocument.addEventListener("keydown", escapeKey3 ? effectEvent : onKeyDown, escapeKey3);
        ownerDocument.addEventListener("compositionstart", onCompositionStart);
        ownerDocument.addEventListener("compositionend", onCompositionEnd);
      }
      if (resolvedOutsidePress) {
        ownerDocument.addEventListener(
          outsidePressEvent,
          outsidePress3 ? effectEvent3 : effectEvent2,
          outsidePress3
        );
      }
      var overflowAncestors = [];
      if (ancestorScroll) {
        if (isElement(elements.domReference)) {
          overflowAncestors = getOverflowAncestors(elements.domReference);
        }
        if (isElement(elements.floating)) {
          overflowAncestors = overflowAncestors.concat(getOverflowAncestors(elements.floating));
        }
        if (
          !isElement(elements.reference) &&
          elements.reference &&
          elements.reference.contextElement
        ) {
          overflowAncestors = overflowAncestors.concat(
            getOverflowAncestors(elements.reference.contextElement)
          );
        }
      }
      overflowAncestors = overflowAncestors.filter(
        (item) => item !== ownerDocument.defaultView?.visualViewport
      );
      overflowAncestors.forEach((item) => {
        item.addEventListener("scroll", onScroll);
      });
      return () => {
        if (escapeKey) {
          ownerDocument.removeEventListener(
            "keydown",
            escapeKey3 ? effectEvent : onKeyDown,
            escapeKey3
          );
          ownerDocument.removeEventListener("compositionstart", onCompositionStart);
          ownerDocument.removeEventListener("compositionend", onCompositionEnd);
        }
        if (resolvedOutsidePress) {
          ownerDocument.removeEventListener(
            outsidePressEvent,
            outsidePress3 ? effectEvent3 : effectEvent2,
            outsidePress3
          );
        }
        overflowAncestors.forEach((item) => {
          item.removeEventListener("scroll", onScroll);
        });
        window.clearTimeout(compositionTimeoutId);
      };
    }
  }, [
    dataRef,
    elements,
    escapeKey,
    resolvedOutsidePress,
    outsidePressEvent,
    open,
    onOpenChange,
    ancestorScroll,
    enabled,
    escapeKey2,
    outsidePress2,
    onKeyDown,
    escapeKey3,
    effectEvent,
    effectEvent2,
    outsidePress3,
    effectEvent3,
  ]);
  React.useEffect(() => {
    dataRef.current.insideReactTree = false;
  }, [dataRef, resolvedOutsidePress, outsidePressEvent]);
  var reference = React.useMemo(
      () => ({
        onKeyDown: onKeyDown,
        ...(referencePress && {
          [bubbleHandlerKeys[referencePressEvent]]: (event) => {
            onOpenChange(false, event.nativeEvent, "reference-press");
          },
          ...(referencePressEvent !== "click" && {
            onClick(event) {
              onOpenChange(false, event.nativeEvent, "reference-press");
            },
          }),
        }),
      }),
      [onKeyDown, onOpenChange, referencePress, referencePressEvent]
    ),
    floating = React.useMemo(() => {
      function onMouseDown(event) {
        if (event.button === 0) {
          ref.current = true;
        }
      }
      return {
        onKeyDown: onKeyDown,
        onMouseDown: onMouseDown,
        onMouseUp: onMouseDown,
        [captureHandlerKeys[outsidePressEvent]]: () => {
          dataRef.current.insideReactTree = true;
        },
      };
    }, [onKeyDown, outsidePressEvent, dataRef]);
  return React.useMemo(
    () =>
      enabled
        ? {
            reference: reference,
            floating: floating,
          }
        : {},
    [enabled, reference, floating]
  );
}
function useFloatingRootContext2(options) {
  var { open = false, onOpenChange: onOpenChange, elements: elements } = options,
    floatingId = useId2(),
    dataRef = React.useRef({}),
    [events] = React.useState(() => createEventEmitter2()),
    nested = (React.useContext(FloatingNodeContext2)?.id || null) != null,
    [positionReference, setPositionReference] = React.useState(elements.reference),
    onOpenChange2 = useEffectEvent((open, event, reason) => {
      dataRef.current.openEvent = open ? event : undefined;
      events.emit("openchange", {
        open: open,
        event: event,
        reason: reason,
        nested: nested,
      });
      onOpenChange?.(open, event, reason);
    }),
    refs = React.useMemo(
      () => ({
        setPositionReference: setPositionReference,
      }),
      []
    ),
    elements2 = React.useMemo(
      () => ({
        reference: positionReference || elements.reference || null,
        floating: elements.floating || null,
        domReference: elements.reference,
      }),
      [positionReference, elements.reference, elements.floating]
    );
  return React.useMemo(
    () => ({
      dataRef: dataRef,
      open: open,
      onOpenChange: onOpenChange2,
      elements: elements2,
      events: events,
      floatingId: floatingId,
      refs: refs,
    }),
    [open, onOpenChange2, elements2, events, floatingId, refs]
  );
}
function useFloating2(options = {}) {
  var nodeId = options.nodeId,
    c = useFloatingRootContext2({
      ...options,
      elements: {
        reference: null,
        floating: null,
        ...options.elements,
      },
    }),
    rootContext = options.rootContext || c;
  c = rootContext.elements;
  var [domReferenceState, setDomReference] = React.useState(null),
    [reference, setReference2] = React.useState(null),
    domReference = c?.domReference || domReferenceState,
    domReference2 = React.useRef(null),
    context2 = React.useContext(FloatingTreeContext2);
  useLayoutEffect6(() => {
    if (domReference) {
      domReference2.current = domReference;
    }
  }, [domReference]);
  var floating = useFloating({
      ...options,
      elements: {
        ...c,
        ...(reference && {
          reference: reference,
        }),
      },
    }),
    setPositionReference = React.useCallback(
      (contextElement) => {
        var virtualElement = isElement(contextElement)
          ? {
              getBoundingClientRect: () => contextElement.getBoundingClientRect(),
              getClientRects: () => contextElement.getClientRects(),
              contextElement: contextElement,
            }
          : contextElement;
        setReference2(virtualElement);
        floating.refs.setReference(virtualElement);
      },
      [floating.refs]
    ),
    setReference = React.useCallback(
      (current) => {
        if (isElement(current) || current === null) {
          domReference2.current = current;
          setDomReference(current);
        }
        if (
          isElement(floating.refs.reference.current) ||
          floating.refs.reference.current === null ||
          (current !== null && !isElement(current))
        ) {
          floating.refs.setReference(current);
        }
      },
      [floating.refs]
    ),
    refs = React.useMemo(
      () => ({
        ...floating.refs,
        setReference: setReference,
        setPositionReference: setPositionReference,
        domReference: domReference2,
      }),
      [floating.refs, setReference, setPositionReference]
    ),
    elements = React.useMemo(
      () => ({
        ...floating.elements,
        domReference: domReference,
      }),
      [floating.elements, domReference]
    ),
    context = React.useMemo(
      () => ({
        ...floating,
        ...rootContext,
        refs: refs,
        elements: elements,
        nodeId: nodeId,
      }),
      [floating, refs, elements, nodeId, rootContext]
    );
  useLayoutEffect6(() => {
    rootContext.dataRef.current.floatingContext = context;
    var node = context2?.nodesRef.current.find((item) => item.id === nodeId);
    if (node) {
      node.context = context;
    }
  });
  return React.useMemo(
    () => ({
      ...floating,
      context: context,
      refs: refs,
      elements: elements,
    }),
    [floating, refs, elements, context]
  );
}
function mergeProps2(userProps, propsList, elementKey) {
  var map = new Map(),
    isItem = elementKey === "item",
    baseProps = userProps;
  if (isItem && userProps) {
    let { active: active, selected: selected, ...restProps } = userProps;
    baseProps = restProps;
  }
  return {
    ...(elementKey === "floating" && {
      tabIndex: -1,
      ["data-floating-ui-focusable"]: "",
    }),
    ...baseProps,
    ...propsList
      .map((item) => {
        item = item ? item[elementKey] : null;
        return typeof item === "function" ? (userProps ? item(userProps) : null) : item;
      })
      .concat(userProps)
      .reduce((acc, item) => {
        if (!item) return acc;
        Object.entries(item).forEach(([key, value]) => {
          if (!(isItem && ["active", "selected"].includes(key))) {
            if (key.indexOf("on") === 0) {
              if (!map.has(key)) {
                map.set(key, []);
              }
              if (typeof value === "function") {
                map.get(key)?.push(value);
                acc[key] = (...args) =>
                  map
                    .get(key)
                    ?.map((item) => item(...args))
                    .find((item) => item !== undefined);
              }
            } else {
              acc[key] = value;
            }
          }
        });
        return acc;
      }, {}),
  };
}
function useInteractions(propsList = []) {
  var referenceDeps = propsList.map((item) => item?.reference),
    floatingDeps = propsList.map((item) => item?.floating),
    itemDeps = propsList.map((item) => item?.item),
    getReferenceProps = React.useCallback(
      (userProps) => mergeProps2(userProps, propsList, "reference"),
      referenceDeps
    ),
    getFloatingProps = React.useCallback(
      (userProps) => mergeProps2(userProps, propsList, "floating"),
      floatingDeps
    ),
    getItemProps = React.useCallback(
      (userProps) => mergeProps2(userProps, propsList, "item"),
      itemDeps
    );
  return React.useMemo(
    () => ({
      getReferenceProps: getReferenceProps,
      getFloatingProps: getFloatingProps,
      getItemProps: getItemProps,
    }),
    [getReferenceProps, getFloatingProps, getItemProps]
  );
}
function isPointInPolygon2(point, polygon) {
  var [c, d] = point;
  point = false;
  var length = polygon.length;
  for (let g = 0, h = length - 1; g < length; h = g++) {
    let [xi, yi] = polygon[g] || [0, 0],
      [xj, yj] = polygon[h] || [0, 0];
    if (yi >= d !== yj >= d && c <= ((xj - xi) * (d - yi)) / (yj - yi) + xi) {
      point = !point;
    }
  }
  return point;
}
function safePolygon2() {
  function getCursorSpeed(clientX, clientY) {
    var now = performance.now(),
      t = now - lastTimestamp;
    if (lastX === null || lastY === null || t === 0) {
      lastX = clientX;
      lastY = clientY;
      lastTimestamp = now;
      return null;
    }
    var dx = clientX - lastX,
      dy = clientY - lastY;
    t = Math.sqrt(dx * dx + dy * dy) / t;
    lastX = clientX;
    lastY = clientY;
    lastTimestamp = now;
    return t;
  }
  var { buffer = 0.5, blockPointerEvents = false, requireIntent = true } = {},
    timeoutRef = {
      current: -1,
    },
    hasEntered = false,
    lastX = null,
    lastY = null,
    lastTimestamp = typeof performance !== "undefined" ? performance.now() : 0,
    handleClose = ({
      x: n,
      y: p,
      placement: placement,
      elements: elements,
      onClose: onClose,
      nodeId: nodeId,
      tree: tree,
    }) =>
      function (event) {
        function close() {
          clearTimeoutIfSet(timeoutRef);
          onClose();
        }
        clearTimeoutIfSet(timeoutRef);
        if (
          elements.domReference &&
          elements.floating &&
          placement != null &&
          n != null &&
          p != null
        ) {
          var clientX = event.clientX,
            clientY = event.clientY,
            C = [clientX, clientY],
            B = getTarget2(event),
            isLeave = event.type === "mouseleave",
            G = contains2(elements.floating, B),
            isOverDomReference = contains2(elements.domReference, B);
          B = elements.domReference.getBoundingClientRect();
          var boundingClientRect = elements.floating.getBoundingClientRect(),
            side = placement.split("-")[0],
            isPastFloatingCenterX = n > boundingClientRect.right - boundingClientRect.width / 2,
            isPastFloatingCenterY = p > boundingClientRect.bottom - boundingClientRect.height / 2;
          C = C[0] >= B.x && C[0] <= B.x + B.width && C[1] >= B.y && C[1] <= B.y + B.height;
          var isFloatingWider = boundingClientRect.width > B.width,
            isFloatingTaller = boundingClientRect.height > B.height,
            left = (isFloatingWider ? B : boundingClientRect).left,
            right = (isFloatingWider ? B : boundingClientRect).right,
            top = (isFloatingTaller ? B : boundingClientRect).top,
            bottom = (isFloatingTaller ? B : boundingClientRect).bottom;
          if (G && ((hasEntered = true), !isLeave)) return;
          if (isOverDomReference) {
            hasEntered = false;
          }
          if (isOverDomReference && !isLeave) hasEntered = true;
          else if (!(
            (isLeave &&
              isElement(event.relatedTarget) &&
              contains2(elements.floating, event.relatedTarget)) ||
            (tree && getNodeChildren2(tree.nodesRef.current, nodeId).length)
          )) {
            if (
              (side === "top" && p >= B.bottom - 1) ||
              (side === "bottom" && p <= B.top + 1) ||
              (side === "left" && n >= B.right - 1) ||
              (side === "right" && n <= B.left + 1)
            )
              return close();
            G = [];
            switch (side) {
              case "top":
                G = [
                  [left, B.top + 1],
                  [left, boundingClientRect.bottom - 1],
                  [right, boundingClientRect.bottom - 1],
                  [right, B.top + 1],
                ];
                break;
              case "bottom":
                G = [
                  [left, boundingClientRect.top + 1],
                  [left, B.bottom - 1],
                  [right, B.bottom - 1],
                  [right, boundingClientRect.top + 1],
                ];
                break;
              case "left":
                G = [
                  [boundingClientRect.right - 1, bottom],
                  [boundingClientRect.right - 1, top],
                  [B.left + 1, top],
                  [B.left + 1, bottom],
                ];
                break;
              case "right":
                G = [
                  [B.right - 1, bottom],
                  [B.right - 1, top],
                  [boundingClientRect.left + 1, top],
                  [boundingClientRect.left + 1, bottom],
                ];
            }
            if (!isPointInPolygon2([clientX, clientY], G)) {
              if (
                (hasEntered && !C) ||
                (!isLeave &&
                  requireIntent &&
                  ((event = getCursorSpeed(event.clientX, event.clientY)),
                  event !== null && event < 0.1))
              )
                return close();
              if (
                isPointInPolygon2(
                  [clientX, clientY],
                  (function ([cursorX, cursorY]) {
                    switch (side) {
                      case "top":
                        return [
                          [
                            isFloatingWider
                              ? cursorX + buffer / 2
                              : isPastFloatingCenterX
                                ? cursorX + buffer * 4
                                : cursorX - buffer * 4,
                            cursorY + buffer + 1,
                          ],
                          [
                            isFloatingWider
                              ? cursorX - buffer / 2
                              : isPastFloatingCenterX
                                ? cursorX + buffer * 4
                                : cursorX - buffer * 4,
                            cursorY + buffer + 1,
                          ],
                          [
                            boundingClientRect.left,
                            isPastFloatingCenterX
                              ? boundingClientRect.bottom - buffer
                              : isFloatingWider
                                ? boundingClientRect.bottom - buffer
                                : boundingClientRect.top,
                          ],
                          [
                            boundingClientRect.right,
                            isPastFloatingCenterX
                              ? isFloatingWider
                                ? boundingClientRect.bottom - buffer
                                : boundingClientRect.top
                              : boundingClientRect.bottom - buffer,
                          ],
                        ];
                      case "bottom":
                        return [
                          [
                            isFloatingWider
                              ? cursorX + buffer / 2
                              : isPastFloatingCenterX
                                ? cursorX + buffer * 4
                                : cursorX - buffer * 4,
                            cursorY - buffer,
                          ],
                          [
                            isFloatingWider
                              ? cursorX - buffer / 2
                              : isPastFloatingCenterX
                                ? cursorX + buffer * 4
                                : cursorX - buffer * 4,
                            cursorY - buffer,
                          ],
                          [
                            boundingClientRect.left,
                            isPastFloatingCenterX
                              ? boundingClientRect.top + buffer
                              : isFloatingWider
                                ? boundingClientRect.top + buffer
                                : boundingClientRect.bottom,
                          ],
                          [
                            boundingClientRect.right,
                            isPastFloatingCenterX
                              ? isFloatingWider
                                ? boundingClientRect.top + buffer
                                : boundingClientRect.bottom
                              : boundingClientRect.top + buffer,
                          ],
                        ];
                      case "left":
                        return [
                          [
                            isPastFloatingCenterY
                              ? boundingClientRect.right - buffer
                              : isFloatingTaller
                                ? boundingClientRect.right - buffer
                                : boundingClientRect.left,
                            boundingClientRect.top,
                          ],
                          [
                            isPastFloatingCenterY
                              ? isFloatingTaller
                                ? boundingClientRect.right - buffer
                                : boundingClientRect.left
                              : boundingClientRect.right - buffer,
                            boundingClientRect.bottom,
                          ],
                          [
                            cursorX + buffer + 1,
                            isFloatingTaller
                              ? cursorY + buffer / 2
                              : isPastFloatingCenterY
                                ? cursorY + buffer * 4
                                : cursorY - buffer * 4,
                          ],
                          [
                            cursorX + buffer + 1,
                            isFloatingTaller
                              ? cursorY - buffer / 2
                              : isPastFloatingCenterY
                                ? cursorY + buffer * 4
                                : cursorY - buffer * 4,
                          ],
                        ];
                      case "right":
                        return [
                          [
                            cursorX - buffer,
                            isFloatingTaller
                              ? cursorY + buffer / 2
                              : isPastFloatingCenterY
                                ? cursorY + buffer * 4
                                : cursorY - buffer * 4,
                          ],
                          [
                            cursorX - buffer,
                            isFloatingTaller
                              ? cursorY - buffer / 2
                              : isPastFloatingCenterY
                                ? cursorY + buffer * 4
                                : cursorY - buffer * 4,
                          ],
                          [
                            isPastFloatingCenterY
                              ? boundingClientRect.left + buffer
                              : isFloatingTaller
                                ? boundingClientRect.left + buffer
                                : boundingClientRect.right,
                            boundingClientRect.top,
                          ],
                          [
                            isPastFloatingCenterY
                              ? isFloatingTaller
                                ? boundingClientRect.left + buffer
                                : boundingClientRect.right
                              : boundingClientRect.left + buffer,
                            boundingClientRect.bottom,
                          ],
                        ];
                    }
                  })([n, p])
                )
              ) {
                if (!hasEntered && requireIntent) {
                  timeoutRef.current = window.setTimeout(close, 40);
                }
              } else {
                close();
              }
            }
          }
        }
      };
  handleClose.__options = {
    blockPointerEvents: blockPointerEvents,
  };
  return handleClose;
}
function EnhancedViewerPortal({ open: open, children: children }) {
  var portalContainer = usePortalContainer(),
    enabled = useFeatureManager().get("enhancedFileViewer")?.enabled ?? false;
  return open ? <>{enabled ? ReactDOM.createPortal(children, portalContainer) : children}</> : null;
}
async function cropImageRegionToMedia(imageUrl, region, imageWidthPx, imageHeightPx) {
  let isDataUrl = imageUrl.startsWith("data:"),
    objectUrl;
  try {
    if (!isDataUrl) {
      let response = await fetch(imageUrl),
        blob = await response.blob();
      objectUrl = unwrapUrl(objectUrlFromSafeSource(blob));
    }
    let image = new Image();
    await new Promise((resolve, reject) => {
      image.onload = () => {
        resolve();
      };
      image.onerror = reject;
      image.src = objectUrl ?? imageUrl;
    });
    let element = document.createElement("canvas");
    element.width = Math.max(1, Math.round(region.width * imageWidthPx));
    element.height = Math.max(1, Math.round(region.height * imageHeightPx));
    let context = element.getContext("2d");
    if (!context) throw Error("could not create a 2d canvas context");
    if (imageUrl.startsWith("data:image/svg+xml")) {
      context.drawImage(
        image,
        -region.x * imageWidthPx,
        -region.y * imageHeightPx,
        imageWidthPx,
        imageHeightPx
      );
    } else {
      context.drawImage(
        image,
        region.x * imageWidthPx,
        region.y * imageHeightPx,
        Math.max(1, region.width * imageWidthPx),
        Math.max(1, region.height * imageHeightPx),
        0,
        0,
        element.width,
        element.height
      );
    }
    let promise = await new Promise((resolve) => {
      element.toBlob(resolve, "image/png");
    });
    if (!promise) throw Error("canvas.toBlob returned no blob");
    return create(codeiumCommonPb.MediaSchema, {
      mimeType: "image/png",
      payload: {
        case: "inlineData",
        value: new Uint8Array(await promise.arrayBuffer()),
      },
    });
  } finally {
    undefined;
    if (objectUrl) {
      URL.revokeObjectURL(objectUrl);
    }
  }
}
export function useAddTextToChat() {
  var { getActiveEditor: getActiveEditor, isNoop: isNoop } = React.useContext(InputRegistryContext);
  return {
    addTextToChat: React.useCallback(
      (text) => {
        if (!text.trim()) return false;
        var activeEditor = getActiveEditor();
        if (!activeEditor) return false;
        insertContextScopeMention(activeEditor, createQuoteScopeItem(text));
        if (typeof document !== "undefined" && document.hasFocus()) {
          activeEditor.focus();
        }
        return true;
      },
      [getActiveEditor]
    ),
    isNoop: isNoop,
  };
}
function HtmlArtifactCommentsOverlay({
  host: host,
  artifactUri: fileUri,
  selection: selection,
  clearSelection: clearSelection,
  submitComment: submitComment,
  pendingComments: pendingComments,
  anchorRects: anchorRects,
  offscreenAnchorIds: offscreenAnchorIds,
  editComment: editComment,
  removeComment: removeComment,
  onDraftAnchorChange: onDraftAnchorChange,
  activeCommentTarget: activeCommentTarget,
  onActiveCommentTargetFocused: onActiveCommentTargetFocused,
  handleRef: handleRef,
}) {
  var context = React.useContext(CommentsContext),
    [hoveredCommentId, handleCommentHover] = React.useState(null),
    layout = React.useMemo(() => {
      var rectMap = {};
      for (let [anchorId, rects] of Object.entries(anchorRects))
        rectMap[anchorId] = rects.map(toDOMRect);
      return rectMap;
    }, [anchorRects]),
    {
      commentSelection: commentSelection,
      autoFocus: autoFocus,
      draftOverlayRects: draftOverlayRects,
      startComment: startComment,
      clearDraft: clearDraft,
    } = useDraftCommentSelection({
      fileUri: fileUri,
      surface: "artifact",
      draftAnchorId: "__agy_html_draft_comment__",
      anchorRects: layout,
      onDraftAnchorChange: onDraftAnchorChange,
    }),
    [retainedTarget, setRetainedTarget] = React.useState(null);
  if (
    !activeCommentTarget ||
    (retainedTarget?.target === activeCommentTarget && retainedTarget.uri === fileUri)
  ) {
    if (!activeCommentTarget && retainedTarget && retainedTarget.uri !== fileUri) {
      setRetainedTarget(null);
    }
  } else {
    setRetainedTarget({
      uri: fileUri,
      target: activeCommentTarget,
    });
  }
  onDraftAnchorChange =
    activeCommentTarget ?? (retainedTarget?.uri === fileUri ? retainedTarget.target : undefined);
  activeCommentTarget = React.useCallback(() => {
    setRetainedTarget(null);
  }, []);
  var id = onDraftAnchorChange?.id,
    I = React.useMemo(
      () => pendingComments.filter((item) => item.id === id || !offscreenAnchorIds.has(item.id)),
      [pendingComments, offscreenAnchorIds, id]
    );
  layout = useCommentBubbleLayout(I, layout);
  React.useImperativeHandle(
    handleRef,
    () => ({
      startComment(targetSelection) {
        if ((targetSelection = targetSelection ?? selection)) {
          startComment(
            createOverlayCommentSelection(
              (targetSelection.rects && targetSelection.rects.length > 0
                ? targetSelection.rects
                : [targetSelection.rect]
              ).map(toDOMRect),
              {
                text: targetSelection.text,
                beforeText: targetSelection.beforeText ?? "",
                afterText: targetSelection.afterText ?? "",
              }
            )
          );
          clearSelection();
        }
      },
    }),
    [selection, startComment, clearSelection]
  );
  handleRef = React.useCallback(
    (comment) => {
      if (commentSelection) {
        submitComment(commentSelection.context, comment);
        clearDraft();
      }
    },
    [commentSelection, submitComment, clearDraft]
  );
  var J = host?.getBoundingClientRect();
  I = J?.height || host?.clientHeight || 0;
  host = J?.width || host?.clientWidth || Infinity;
  J = draftOverlayRects.length > 0 ? Math.max(...draftOverlayRects.map((item) => item.bottom)) : 0;
  return (
    <>
      <AnchoredCommentHighlights
        layout={layout}
        hoveredCommentId={hoveredCommentId}
        activeCommentId={id}
        onCommentHover={handleCommentHover}
        testId="html-artifact-anchored-comment-highlight"
      />
      {commentSelection !== null && (
        <>
          <DraftCommentHighlights
            rects={draftOverlayRects}
            testId="html-artifact-comment-highlight"
          />
          <div data-find-ignore="true">
            <FloatingCommentBox
              key={`${context}:${fileUri}`}
              selection={commentSelection}
              top={Math.min(Math.max(8, J + 8), Math.max(8, I - 220))}
              fileUri={fileUri}
              surface="artifact"
              autoFocus={autoFocus}
              onCancel={clearDraft}
              onSubmit={handleRef}
            />
          </div>
        </>
      )}
      <CommentBubbleGutter
        layout={layout}
        hoveredCommentId={hoveredCommentId}
        onCommentHover={handleCommentHover}
        pendingComments={pendingComments}
        editComment={editComment}
        removeComment={removeComment}
        hostWidth={host}
        fileUri={fileUri}
        activeCommentTarget={onDraftAnchorChange}
        onActiveCommentTargetFocused={onActiveCommentTargetFocused}
        onActiveCommentTargetDismissed={activeCommentTarget}
      />
    </>
  );
}
function useInsertMentionShortcuts() {
  var keybindings = useCommandMetadata("insertMentionSelection")?.keybindings,
    serializedShortcuts = JSON.stringify(
      (Array.isArray(keybindings) ? keybindings : keybindings ? [keybindings] : []).flatMap(
        ({ binding: binding }) => {
          var {
            ctrl: ctrl,
            meta: meta,
            shift: shift,
            alt: alt,
          } = resolveKeybindingModifiers(binding);
          binding = binding.key?.toLowerCase();
          return !binding || (!ctrl && !meta) || shift || alt
            ? []
            : [
                {
                  key: binding,
                  ctrl: ctrl,
                  meta: meta,
                },
              ];
        }
      )
    );
  return React.useMemo(() => JSON.parse(serializedShortcuts), [serializedShortcuts]);
}
function useArtifactCommentKeybindings() {
  var keybindings = useCommandMetadata("artifactStartComment")?.keybindings;
  return (Array.isArray(keybindings) ? keybindings : keybindings ? [keybindings] : []).filter(
    ({ binding: binding }) => {
      var { ctrl: ctrl, meta: meta, shift: shift, alt: alt } = resolveKeybindingModifiers(binding);
      return (ctrl || meta) && alt && !shift;
    }
  );
}
function useArtifactCommentShortcuts() {
  var serializedShortcuts = JSON.stringify(
    useArtifactCommentKeybindings().map(({ binding: binding }) => {
      var { ctrl: ctrl, meta: meta } = resolveKeybindingModifiers(binding);
      return {
        key: binding.key?.toLowerCase() ?? "",
        code: binding.code ?? "",
        ctrl: ctrl,
        meta: meta,
      };
    })
  );
  return React.useMemo(() => JSON.parse(serializedShortcuts), [serializedShortcuts]);
}
function useArtifactTextSelectionComments() {
  var {
      reviewCommentsBatch: reviewCommentsBatch,
      submitArtifactComment: submitArtifactComment,
      editComment: editComment,
      removeBatchComment: removeBatchComment,
    } = useArtifactsViewContext(),
    { anchorSpecs: anchorSpecs, pendingComments: pendingComments } = React.useMemo(() => {
      var anchorSpecs = [],
        pendingComments = [];
      for (let reviewComment of reviewCommentsBatch) {
        let textSelection =
            reviewComment.artifactSelection.selection.case === "textSelection"
              ? reviewComment.artifactSelection.selection.value
              : undefined,
          content = textSelection?.content ?? reviewComment.initialPositioning.textSelection ?? "";
        if (textSelection && content) {
          anchorSpecs.push({
            id: reviewComment.id,
            text: content,
            beforeText:
              textSelection.beforeText ?? reviewComment.initialPositioning.beforeText ?? "",
            afterText: textSelection.afterText ?? reviewComment.initialPositioning.afterText ?? "",
          });
          pendingComments.push({
            id: reviewComment.id,
            comment: reviewComment.comment,
            initialPositioning: reviewComment.initialPositioning,
          });
        }
      }
      return {
        anchorSpecs: anchorSpecs,
        pendingComments: pendingComments,
      };
    }, [reviewCommentsBatch]),
    submitComment = React.useCallback(
      (initInfo, comment) => {
        submitArtifactComment({
          selection: create(codeiumCommonPb.ArtifactSelectionSchema, {
            selection: {
              case: "textSelection",
              value: create(codeiumCommonPb.TextSelectionSchema, {
                content: initInfo.textSelection,
                beforeText: initInfo.beforeText,
                afterText: initInfo.afterText,
              }),
            },
          }),
          comment: comment,
          initInfo: initInfo,
        });
      },
      [submitArtifactComment]
    );
  return {
    pendingComments: pendingComments,
    anchorSpecs: anchorSpecs,
    submitComment: submitComment,
    editComment: editComment,
    removeComment: removeBatchComment,
  };
}
function getHtmlAttributes(a, lineRange) {
  return {
    ["data-line-start"]: lineRange.start.toFixed(0),
    ["data-line-end"]: lineRange.end.toFixed(0),
  };
}
function usePdfFindControllerSync(findController, context, containerRef, current) {
  var isFindBarVisible = context?.isFindBarVisible ?? false,
    searchTerm = context?.searchTerm ?? "",
    caseSensitive = context?.options.caseSensitive ?? false,
    wholeWord = context?.options.wholeWord ?? false,
    setMatchesRef = React.useRef(context?.setMatches),
    ref = React.useRef(context?.currentMatchIndex ?? 0),
    ref2 = React.useRef(current),
    ref3 = React.useRef({
      caseSensitive: caseSensitive,
      wholeWord: wholeWord,
    }),
    ref4 = React.useRef(null),
    ref5 = React.useRef(false);
  React.useEffect(() => {
    setMatchesRef.current = context?.setMatches;
    ref.current = context?.currentMatchIndex ?? 0;
    ref2.current = current;
    ref3.current = {
      caseSensitive: caseSensitive,
      wholeWord: wholeWord,
    };
  }, [context?.setMatches, context?.currentMatchIndex, current, caseSensitive, wholeWord]);
  React.useEffect(() => {
    if (findController) {
      ref4.current = null;
      var updateMatches = (length, activeIndex) => {
          var matches = Array.from(
            {
              length: length,
            },
            (D, startIdx) => ({
              startIdx: startIdx,
              endIdx: startIdx + 1,
            })
          );
          setMatchesRef.current?.(matches, length > 0 ? Math.max(0, activeIndex) : 0);
        },
        unsubscribeSearchComplete = findController.on(
          "searchComplete",
          ({ query: query, total: total }) => {
            if (query === findController.query) {
              ref5.current = total > 0;
              updateMatches(total, findController.activeMatchIndex);
              query = query.trim();
              total = ref3.current;
              total = `${query}:${total.caseSensitive ? 1 : 0}:${total.wholeWord ? 1 : 0}`;
              if (query && ref4.current !== total) {
                ref4.current = total;
                ref2.current?.();
              }
            }
          }
        ),
        unsubscribeActiveMatch = findController.on("activeMatchChange", ({ index: index }) => {
          if (index >= 0 && index !== ref.current) {
            updateMatches(findController.totalMatches, index);
          }
        }),
        unsubscribeSearchCleared = findController.on("searchCleared", () => {
          ref5.current = false;
          ref4.current = null;
          updateMatches(0, 0);
        });
      return () => {
        unsubscribeSearchComplete();
        unsubscribeActiveMatch();
        unsubscribeSearchCleared();
      };
    }
  }, [findController]);
  var ref6 = React.useRef(isFindBarVisible);
  React.useEffect(() => {
    var w = ref6.current;
    ref6.current = isFindBarVisible;
    if (
      w &&
      !isFindBarVisible &&
      typeof document !== "undefined" &&
      document.hasFocus() &&
      ((w = document.activeElement), !w || w === document.body) &&
      (w = containerRef.current?.querySelector('[data-testid="pdf-viewport"], .pdf-viewport'))
    ) {
      if (!w.hasAttribute("tabindex")) {
        w.tabIndex = -1;
      }
      w.focus({
        preventScroll: true,
      });
    }
    ref5.current = false;
    if (findController) {
      if (isFindBarVisible && searchTerm.trim()) {
        findController.search(searchTerm, {
          caseSensitive: caseSensitive,
          wholeWord: wholeWord,
        });
      } else {
        if (findController.query || findController.totalMatches > 0) {
          findController.clearSearch();
        } else {
          setMatchesRef.current?.([], 0);
        }
      }
    }
  }, [findController, isFindBarVisible, searchTerm, caseSensitive, wholeWord, containerRef]);
  var ref7 = React.useRef(context?.scrollTrigger ?? 0);
  React.useEffect(() => {
    var current = context?.scrollTrigger ?? 0,
      currentMatchIndex = context?.currentMatchIndex ?? 0,
      didScrollTriggerChange = current !== ref7.current;
    ref7.current = current;
    current = ref5.current;
    ref5.current = false;
    if (findController && context?.isFindBarVisible) {
      var totalMatches = findController.totalMatches,
        activeMatchIndex = findController.activeMatchIndex;
      if (!(totalMatches <= 0)) {
        if (activeMatchIndex < 0) {
          findController.nextMatch();
        } else {
          if (currentMatchIndex === activeMatchIndex) {
            if (!current && totalMatches === 1 && didScrollTriggerChange) {
              findController.nextMatch();
            }
          } else {
            if (currentMatchIndex === (activeMatchIndex + 1) % totalMatches) {
              findController.nextMatch();
            } else {
              if (currentMatchIndex === (activeMatchIndex - 1 + totalMatches) % totalMatches) {
                findController.previousMatch();
              }
            }
          }
        }
      }
    }
  }, [findController, context]);
}
function getPdfPageElement(container, pageNumber) {
  return container
    ? container.querySelector(
        `[data-testid="page-container"][data-page="${pageNumber}"], .page-container[data-page="${pageNumber}"]`
      )
    : null;
}
function getPdfViewportElement(container) {
  return container ? container.querySelector('[data-testid="pdf-viewport"], .pdf-viewport') : null;
}
function getPdfSourceRect(source) {
  return source.box ?? (source.rects && source.rects.length > 0 ? source.rects[0] : undefined);
}
function isPdfRectInViewport(container, pageNumber, rect) {
  if (!rect) return true;
  pageNumber = getPdfPageElement(container, pageNumber);
  if (!pageNumber) return false;
  var boundingClientRect = pageNumber.getBoundingClientRect();
  pageNumber = boundingClientRect.top + rect.y * boundingClientRect.height;
  rect = pageNumber + rect.height * boundingClientRect.height;
  if ((container = getPdfViewportElement(container))) {
    container = container.getBoundingClientRect();
    if (container.height > 0 && (rect < container.top || pageNumber > container.bottom))
      return false;
  }
  return true;
}
function observePdfLayoutChanges(container, pageNumber, onLayoutChange) {
  var onScroll = () => {
    onLayoutChange();
  };
  container.addEventListener("scroll", onScroll, {
    capture: true,
    passive: true,
  });
  var resizeObserver =
    typeof ResizeObserver === "function"
      ? new ResizeObserver(() => {
          onLayoutChange();
        })
      : null;
  resizeObserver?.observe(container);
  var viewportElement = getPdfViewportElement(container);
  if (viewportElement) {
    resizeObserver?.observe(viewportElement);
  }
  var pageElement = getPdfPageElement(container, pageNumber);
  if (pageElement) {
    resizeObserver?.observe(pageElement);
  }
  var syncObservedElements = () => {
      var nextElement = getPdfViewportElement(container);
      if (nextElement !== viewportElement) {
        if (viewportElement) {
          resizeObserver?.unobserve(viewportElement);
        }
        if ((viewportElement = nextElement)) {
          resizeObserver?.observe(viewportElement);
        }
      }
      nextElement = getPdfPageElement(container, pageNumber);
      if (nextElement !== pageElement) {
        if (pageElement) {
          resizeObserver?.unobserve(pageElement);
        }
        if ((pageElement = nextElement)) {
          resizeObserver?.observe(pageElement);
        }
      }
    },
    rafId = null,
    transitionEndTime = 0,
    onAnimationFrame = () => {
      rafId = null;
      syncObservedElements();
      onLayoutChange();
      if (performance.now() < transitionEndTime) {
        rafId = window.requestAnimationFrame(onAnimationFrame);
      }
    },
    onTransitionStart = () => {
      syncObservedElements();
      onLayoutChange();
      transitionEndTime = performance.now() + 260;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(onAnimationFrame);
      }
    },
    onTransitionEnd = () => {
      syncObservedElements();
      onLayoutChange();
    };
  container.addEventListener("transitionrun", onTransitionStart);
  container.addEventListener("transitionstart", onTransitionStart);
  container.addEventListener("transitionend", onTransitionEnd);
  container.addEventListener("transitioncancel", onTransitionEnd);
  var mutationObserver =
    typeof MutationObserver === "function"
      ? new MutationObserver((mutations) => {
          if (
            mutations.some(
              (item) => item.type === "attributes" && item.attributeName === "data-sidebar-open"
            )
          )
            onTransitionStart();
          else {
            var prevPageElement = pageElement,
              prevViewportElement = viewportElement;
            syncObservedElements();
            mutations = mutations.some(
              (item) =>
                viewportElement !== null &&
                item.target instanceof Node &&
                viewportElement.contains(item.target)
            );
            if (
              pageElement !== prevPageElement ||
              viewportElement !== prevViewportElement ||
              mutations
            ) {
              onLayoutChange();
            }
          }
        })
      : null;
  mutationObserver?.observe(container, {
    attributes: true,
    childList: true,
    subtree: true,
    attributeFilter: ["data-sidebar-open", "style"],
  });
  return () => {
    container.removeEventListener("scroll", onScroll, true);
    container.removeEventListener("transitionrun", onTransitionStart);
    container.removeEventListener("transitionstart", onTransitionStart);
    container.removeEventListener("transitionend", onTransitionEnd);
    container.removeEventListener("transitioncancel", onTransitionEnd);
    resizeObserver?.disconnect();
    mutationObserver?.disconnect();
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
    }
  };
}
function buildPdfTextSelection(source, globalRect, fileUri) {
  var localRect = globalRect?.getBoundingClientRect(),
    pdfPageElement = getPdfPageElement(globalRect, source.pageNumber),
    viewportRect = getPdfSourceRect(source);
  globalRect = source.clientRect.left;
  var element = source.clientRect.top,
    width = source.clientRect.width,
    height = source.clientRect.height;
  if (pdfPageElement && viewportRect) {
    height = pdfPageElement.getBoundingClientRect();
    globalRect = height.left + viewportRect.x * height.width;
    element = height.top + viewportRect.y * height.height;
    width = viewportRect.width * height.width;
    height = viewportRect.height * height.height;
  }
  localRect = new DOMRect(
    globalRect - (localRect?.left ?? 0),
    element - (localRect?.top ?? 0),
    width,
    height
  );
  viewportRect = new DOMRect(globalRect, element, width, height);
  globalRect = new DOMRect(globalRect + window.scrollX, element + window.scrollY, width, height);
  element = document.createElement("div");
  if (fileUri) {
    element.setAttribute("data-file-uri", fileUri);
  }
  return {
    element: element,
    globalRect: globalRect,
    localRect: localRect,
    viewportRect: viewportRect,
    overlayRects: [localRect],
    context: {
      beforeText: "",
      afterText: "",
      textSelection: source.targetText ?? "",
      startLine: source.pageNumber,
      endLine: source.pageNumber,
      box: source.box,
      rects: source.rects,
    },
  };
}
function shouldUseCodeFileViewer(fileUri, extension) {
  switch (getFileKindFromExtension(extension)) {
    case "image":
    case "recording":
    case "audio":
    case "pdf":
    case "html":
      return false;
    default:
      return (
        !isOfficeDocumentUri(fileUri) && !TEXT_FILE_EXTENSIONS.includes(extension.toLowerCase())
      );
  }
}
function ArtifactHeaderReviewActions({ reviewTrailingMargin = true } = {}) {
  var [open, handleOpenChange] = React.useState(false),
    {
      reviewCommentsBatch: reviewCommentsBatch,
      ari: ari,
      contents: contents,
      onExport: onExport,
    } = useArtifactsViewContext(),
    { logEvent: logEvent } = React.useContext(ArtifactCascadeContext),
    id = React.useId(),
    id2 = React.useId(),
    hasComments = React.useMemo(
      () => reviewCommentsBatch.some((item) => item.ari.sourceUri === ari.sourceUri),
      [reviewCommentsBatch, ari.sourceUri]
    ),
    numComments = React.useMemo(
      () => reviewCommentsBatch.filter((item) => item.ari.sourceUri === ari.sourceUri).length,
      [reviewCommentsBatch, ari.sourceUri]
    ),
    handleClick = React.useCallback(() => {
      logEvent("artifact_review_opened", {
        extra: {
          numComments: String(numComments),
          hasComments: String(hasComments),
        },
      });
      handleOpenChange((prev) => !prev);
    }, [logEvent, numComments, hasComments]),
    handleClick2 = React.useCallback(() => {
      if (onExport) {
        logEvent("artifact_export_clicked");
        onExport();
      }
    }, [onExport, logEvent]),
    [copied, setCopied] = React.useState(false);
  React.useEffect(() => {
    if (copied) {
      let timeoutId = setTimeout(() => setCopied(false), 2e3);
      return () => clearTimeout(timeoutId);
    }
  }, [copied]);
  var handleClick3 = React.useCallback(() => {
    copyTextToClipboard(contents);
    logEvent("artifact_copy_clicked");
    setCopied(true);
  }, [contents, logEvent]);
  return (
    <div
      className={joinClassNames("flex items-center transition-all duration-50 ease-in-out min-w-0")}
    >
      <div
        className={joinClassNames(
          "transition-opacity duration-50 ease-in-out flex flex-wrap items-center gap-1",
          "opacity-100"
        )}
      >
        {onExport && (
          <>
            {copied ? (
              <SymbolIcon name="check" className="h-4 w-4 mr-2 text-secondary-foreground" />
            ) : (
              <>
                <SymbolIcon
                  name="content_copy"
                  onClick={handleClick3}
                  data-tooltip-id={id}
                  className="h-4 w-4 cursor-pointer mr-2 text-muted-foreground hover:text-secondary-foreground transition-colors"
                />
                <CompactTooltipBaseUi id={id} content="Copy to clipboard" />
              </>
            )}
            <SymbolIcon
              name="file_download"
              onClick={handleClick2}
              data-tooltip-id={id2}
              className="h-4 w-4 cursor-pointer mr-2 text-muted-foreground hover:text-secondary-foreground transition-colors"
            />
            <CompactTooltipBaseUi id={id2} content="Export artifact" />
          </>
        )}
        <ArtifactReviewPopover
          open={open}
          onOpenChange={handleOpenChange}
          trigger={
            <Button
              variant={hasComments ? "primary" : "secondary"}
              size="xs"
              className={reviewTrailingMargin ? "mr-2" : undefined}
              onClick={handleClick}
            >
              <span className="flex items-center gap-1">
                Review
                {numComments > 0 && (
                  <>
                    {" "}
                    {"\u2022 "}
                    {numComments}
                    <SymbolIcon name="chat_bubble" size={12} className="translate-y-[0.5px]" />
                  </>
                )}
                <SymbolIcon name="keyboard_arrow_down" size={12} />
              </span>
            </Button>
          }
        />
      </div>
    </div>
  );
}
function useDisabledAutonomousModeToggle() {
  return {
    showToggle: false,
    isEnabled: false,
  };
}
export function shouldShowArtifactHeaderTitle(sourceUri, currentWorkspaceUri) {
  if (!(currentWorkspaceUri = !!currentWorkspaceUri || isCosCanvasPath(sourceUri)))
    a: {
      sourceUri = getUriDirectorySegments(sourceUri);
      for (
        currentWorkspaceUri = 0;
        currentWorkspaceUri + 1 < sourceUri.length;
        currentWorkspaceUri++
      )
        if (
          sourceUri[currentWorkspaceUri] === "brain" &&
          cosCanvasBrainIds.has(sourceUri[currentWorkspaceUri + 1])
        ) {
          currentWorkspaceUri = true;
          break a;
        }
      currentWorkspaceUri = false;
    }
  return currentWorkspaceUri;
}
function useBattleArmWorktreeDiffs(conversationId) {
  var dispatch = useDispatch(),
    { subConversationIds: subConversationIds, session: session } =
      useBattleModeSession(conversationId),
    { getBattleWorktreeDiff: getBattleWorktreeDiff } = useAgentServiceContext(),
    recordError = useRecordError(),
    workspaces = useBuildBindings()?.workspaces,
    conversationWorkspaceUris = useConversationWorkspaceUris(subConversationIds),
    conversationWorkspaceUri = useConversationWorkspaceUri(conversationId),
    parentWorkspaceUri = conversationWorkspaceUri ? conversationWorkspaceUri : undefined,
    [armDiffs, setArmDiffs] = React.useState({}),
    [loading, setLoading] = React.useState(false),
    ref = React.useRef("");
  React.useEffect(() => {
    if (conversationId && session && subConversationIds.length !== 0) {
      if (parentWorkspaceUri) {
        var current = subConversationIds
          .map((item) => conversationWorkspaceUris[item] || "missing")
          .join(",");
        current = `${conversationId}:${parentWorkspaceUri}:${current}`;
        if (ref.current !== current) {
          ref.current = current;
          setLoading(true);
          setArmDiffs(
            Object.fromEntries(
              subConversationIds.map((cascadeId) => [
                cascadeId,
                {
                  cascadeId: cascadeId,
                  loading: true,
                },
              ])
            )
          );
          var nextArmDiffs = {};
          (async () => {
            await Promise.all(
              subConversationIds.map(async (cascadeId) => {
                var armWorkspaceUri = conversationWorkspaceUris[cascadeId];
                if ((armWorkspaceUri = armWorkspaceUri ? armWorkspaceUri : undefined))
                  try {
                    let fileChanges = (
                      (
                        await dispatch(
                          battleWorktreeDiffApi.endpoints.getBattleWorktreeDiff.initiate({
                            armWorkspaceUri: armWorkspaceUri,
                            parentWorkspaceUri: parentWorkspaceUri,
                            client: {
                              getBattleWorktreeDiff: getBattleWorktreeDiff,
                            },
                          })
                        ).unwrap()
                      ).fileChanges ?? []
                    )
                      .map((item) => {
                        var uri = item.uri || item.originalUri || "",
                          contentSpec = {
                            original:
                              item.operation === 1
                                ? {
                                    type: "empty",
                                  }
                                : {
                                    type: "live",
                                    uri: item.originalUri || item.uri,
                                  },
                            modified:
                              item.operation === 3
                                ? {
                                    type: "empty",
                                  }
                                : {
                                    type: "live",
                                    uri: item.uri,
                                  },
                          };
                        return {
                          path: workspaces?.extractGoogle3Path(uri) ?? uri,
                          uri: item.uri,
                          status: item.operation,
                          contentSpec: contentSpec,
                        };
                      })
                      .sort((left, right) => left.path.localeCompare(right.path));
                    nextArmDiffs[cascadeId] = {
                      cascadeId: cascadeId,
                      fileChanges: fileChanges,
                      filesChanged: fileChanges.length,
                      loading: false,
                    };
                  } catch (error) {
                    undefined;
                    recordError(uiErrorIds.BATTLE_MODE_DIFF_LOAD_FAILED, error);
                    nextArmDiffs[cascadeId] = {
                      cascadeId: cascadeId,
                      loading: false,
                      error: formatErrorMessage(error) || "Failed to load diff.",
                    };
                  }
                else {
                  recordError(
                    uiErrorIds.BATTLE_MODE_DIFF_LOAD_FAILED,
                    `Workspace URI not found for battle arm ${cascadeId}`
                  );
                  nextArmDiffs[cascadeId] = {
                    cascadeId: cascadeId,
                    loading: false,
                    error: "Workspace URI not found",
                  };
                }
              })
            );
          })()
            .catch((error) => {
              recordError(uiErrorIds.BATTLE_MODE_DIFF_LOAD_FAILED, error);
              error = formatErrorMessage(error) || "Failed to load diff.";
              for (let cascadeId of subConversationIds) {
                let armId;
                nextArmDiffs[(armId = cascadeId)] ??
                  (nextArmDiffs[armId] = {
                    cascadeId: cascadeId,
                    loading: false,
                    error: error,
                  });
              }
            })
            .finally(() => {
              setArmDiffs(nextArmDiffs);
              setLoading(false);
            });
        }
      } else {
        recordError(
          uiErrorIds.BATTLE_MODE_DIFF_LOAD_FAILED,
          `Parent workspace not found for battle ${conversationId}`
        );
        setArmDiffs(
          Object.fromEntries(
            subConversationIds.map((cascadeId) => [
              cascadeId,
              {
                cascadeId: cascadeId,
                loading: false,
                error: "Parent workspace not found for this battle.",
              },
            ])
          )
        );
        ref.current = "";
      }
    } else {
      setArmDiffs((prev) => (Object.keys(prev).length === 0 ? prev : {}));
      ref.current = "";
    }
  }, [
    conversationId,
    session,
    subConversationIds,
    parentWorkspaceUri,
    conversationWorkspaceUris,
    dispatch,
    getBattleWorktreeDiff,
    recordError,
    workspaces,
  ]);
  return {
    armDiffs: armDiffs,
    orderedArmIds: subConversationIds ?? [],
    loading: loading,
  };
}
export function useCommitDetailsMap(workspaceUri, commitIds) {
  var dispatch = useDispatch(),
    client = useAgentServiceContext(),
    jsonStableMemo = useJsonStableMemo(commitIds);
  React.useEffect(() => {
    if (workspaceUri) {
      var subscriptions = jsonStableMemo.map((commitId) =>
        dispatch(
          vcsApi.endpoints.getCommitDetails.initiate({
            workspaceUri: workspaceUri,
            commitId: commitId,
            client: client,
          })
        )
      );
      return () => {
        for (let subscription of subscriptions) subscription.unsubscribe();
      };
    }
  }, [dispatch, client, workspaceUri, jsonStableMemo]);
  return useSelector((state) => {
    var detailsMap = {};
    if (!workspaceUri) return detailsMap;
    for (let commitId of jsonStableMemo) {
      let queryResult = vcsApi.endpoints.getCommitDetails.select({
        workspaceUri: workspaceUri,
        commitId: commitId,
        client: client,
      })(state);
      if (queryResult?.isSuccess && queryResult.data) {
        detailsMap[commitId] = queryResult.data;
      } else {
        if (queryResult?.isError) {
          detailsMap[commitId] = {
            changedFiles: [],
            parentCommitIds: [],
            error: formatErrorMessage(queryResult.error),
          };
        }
      }
    }
    return detailsMap;
  }, resultEqualityCheck);
}
function resolveWorkingDirBaseCommitId(vcsState) {
  var activeCommit = vcsState.commits?.find((commit) => commit.id === vcsState.activeCommitId);
  return vcsState.vcsType === 3
    ? (activeCommit?.parentIds[0] ?? vcsState.activeCommitId ?? "")
    : (vcsState.activeCommitId ?? "");
}
function buildVcsDiffGroupsData(commitErrors, branch, commitId, conversationId) {
  if (commitErrors?.status === "active") {
    commitErrors = commitErrors.state;
    var {
        needsStaged: needsStaged,
        needsWorkingDir: needsWorkingDir,
        needsBranch: needsBranch,
      } = parseDiffGroupSources(branch),
      set = new Set(commitErrors.conflicts || []),
      staged = {},
      workingDirectory = {};
    branch = {};
    var uri = (repoState) => {
      for (let stagedChange of repoState.stagedChanges || []) {
        let uri2 = stagedChange.uri,
          uri = stagedChange.originalUri || uri2,
          original = repoState.activeCommitId
            ? {
                type: "vcs",
                key: {
                  uri: uri,
                  conversationId: conversationId,
                  contentVersion: {
                    type: "commitId",
                    commitId: repoState.activeCommitId,
                  },
                },
              }
            : {
                type: "empty",
              };
        staged[uri2] = {
          language: resolveLanguageFromPath(uri2),
          contentSpec: {
            original: original,
            modified: {
              type: "vcs",
              key: {
                uri: uri,
                conversationId: conversationId,
                contentVersion: {
                  type: "staged",
                  contentHash: stagedChange.contentHash || "__missing_content_hash__",
                },
              },
            },
          },
          isConflict: set.has(uri2),
          operation: stagedChange.operation,
          diffStats: stagedChange.stats,
        };
      }
    };
    if (needsStaged && (uri(commitErrors), commitErrors.subRepos))
      for (var uri3 of commitErrors.subRepos) uri(uri3);
    uri3 = (repoState) => {
      var commitId = resolveWorkingDirBaseCommitId(repoState),
        useStagedBase = repoState.vcsType === 4;
      for (let workingDirChange of repoState.workingDirectoryChanges || []) {
        let uri = workingDirChange.uri;
        var original = workingDirChange.originalUri || uri;
        let matchingStagedChange = useStagedBase
          ? repoState.stagedChanges?.find(
              (stagedChange) =>
                stagedChange.uri === uri ||
                stagedChange.originalUri === (workingDirChange.originalUri || uri)
            )
          : undefined;
        original = matchingStagedChange
          ? {
              type: "vcs",
              key: {
                uri: original,
                conversationId: conversationId,
                contentVersion: {
                  type: "staged",
                  contentHash: matchingStagedChange.contentHash || "__missing_content_hash__",
                },
              },
            }
          : commitId
            ? {
                type: "vcs",
                key: {
                  uri: original,
                  conversationId: conversationId,
                  contentVersion: {
                    type: "commitId",
                    commitId: commitId,
                  },
                },
              }
            : {
                type: "empty",
              };
        workingDirectory[uri] = {
          language: resolveLanguageFromPath(uri),
          contentSpec: {
            original: original,
            modified: {
              type: "live",
              uri: uri,
            },
          },
          isConflict: set.has(uri),
          operation: workingDirChange.operation,
          diffStats: workingDirChange.stats,
        };
      }
    };
    if (needsWorkingDir && (uri3(commitErrors), commitErrors.subRepos))
      for (var uri2 of commitErrors.subRepos) uri3(uri2);
    if (needsBranch && commitErrors.mergeBaseCommitId)
      for (var commits of commitErrors.branchChanges || []) {
        uri2 = commits.uri;
        uri3 = commits.originalUri || uri2;
        branch[uri2] = {
          language: resolveLanguageFromPath(uri2),
          contentSpec: {
            original: {
              type: "vcs",
              key: {
                uri: uri3,
                conversationId: conversationId,
                contentVersion: {
                  type: "commitId",
                  commitId: commitErrors.mergeBaseCommitId,
                },
              },
            },
            modified: {
              type: "live",
              uri: uri2,
            },
          },
          isConflict: set.has(uri2),
          operation: commits.operation,
          diffStats: commits.stats,
        };
      }
    commits = {};
    commitErrors = {};
    if (commitId)
      for (let [entryCommitId, commitDetails] of Object.entries(commitId)) {
        commitId = entryCommitId;
        uri = commitDetails;
        uri2 = {};
        if (uri.error) commitErrors[commitId] = uri.error;
        else if ((uri3 = uri.parentCommitIds[0]))
          for (let changedFile of uri.changedFiles) {
            uri = changedFile.uri;
            let originalUri = changedFile.originalUri || uri;
            uri2[uri] = {
              language: resolveLanguageFromPath(uri),
              contentSpec: {
                original: {
                  type: "vcs",
                  key: {
                    uri: originalUri,
                    conversationId: conversationId,
                    contentVersion: {
                      type: "commitId",
                      commitId: uri3,
                    },
                  },
                },
                modified: {
                  type: "vcs",
                  key: {
                    uri: uri,
                    conversationId: conversationId,
                    contentVersion: {
                      type: "commitId",
                      commitId: commitId,
                    },
                  },
                },
              },
              operation: changedFile.operation,
              diffStats: changedFile.stats,
            };
          }
        commits[commitId] = uri2;
      }
    return {
      staged: staged,
      workingDirectory: workingDirectory,
      branch: branch,
      commits: commits,
      commitErrors: commitErrors,
    };
  }
}
function useTurnDiffInfoMap(enabled = true) {
  var panelScope = usePanelScope(),
    selector = useSelector((state) =>
      enabled ? selectReviewChangesState(state, panelScope) : undefined
    ),
    turnDiff = selector?.turnDiff,
    cascadeId = selector?.cascadeId;
  return React.useMemo(() => {
    if (turnDiff && cascadeId) {
      var turnStartIndex = turnDiff.turnStartIndex;
      let turnEndIndexExclusive = turnDiff.turnEndIndexExclusive,
        diffInfoMap = {};
      for (let [fileUri, fileDiffEntry] of Object.entries(turnDiff.fileDiffs)) {
        let uri = fileUri,
          fileDiff = fileDiffEntry;
        if (fileDiff.isArtifactFile) continue;
        let baseKey = {
          conversationId: cascadeId,
          turnStartIndex: turnStartIndex,
          turnEndIndexExclusive: turnEndIndexExclusive,
          uri: uri,
        };
        diffInfoMap[uri] = {
          language: resolveLanguageFromPath(uri),
          contentSpec: {
            original: {
              type: "turn",
              key: {
                ...baseKey,
                side: "original",
              },
            },
            modified: {
              type: "turn",
              key: {
                ...baseKey,
                side: "modified",
              },
            },
          },
          diffStats: {
            additions: fileDiff.additions,
            deletions: fileDiff.deletions,
          },
        };
      }
      turnStartIndex = diffInfoMap;
    } else turnStartIndex = undefined;
    return {
      data: turnStartIndex,
      active: !!turnDiff,
    };
  }, [turnDiff, cascadeId]);
}
function useVcsDiffGroupsData(commitIds, cascadeId, diffGroups, enabled = true) {
  var workspaceUriStr = enabled ? commitIds?.toString() : undefined;
  useVcsSubscription(workspaceUriStr, cascadeId);
  var selector = useSelector((state) => selectVcsResolvedState(state, workspaceUriStr, cascadeId));
  ({ commitIds: commitIds } = React.useMemo(() => parseDiffGroupSources(diffGroups), [diffGroups]));
  var commitDetailsMap = useCommitDetailsMap(workspaceUriStr, commitIds),
    data = React.useMemo(
      () => buildVcsDiffGroupsData(selector, diffGroups, commitDetailsMap, cascadeId),
      [selector, diffGroups, commitDetailsMap, cascadeId]
    );
  return React.useMemo(
    () => ({
      data: data,
      active: selector.status === "active",
      loading: selector.status === "loading",
    }),
    [selector.status, data]
  );
}
function useTrajectoryFileDiffs(cascadeId, workspaceUri, enabled = true) {
  cascadeId = useAgentStateProvider(enabled ? cascadeId : undefined);
  var data = useObservableSelector(
    cascadeId,
    trajectoryFileDiffsSelector,
    enabled && workspaceUri ? workspaceUri : undefined
  );
  return React.useMemo(
    () => ({
      data: data,
      active: true,
    }),
    [data]
  );
}
function useBattleArmDiffInfoMap(cascadeId) {
  var isBattleModeFork = useIsBattleModeFork(cascadeId),
    selector = useSelector((state) =>
      cascadeId ? resolveBattleModeInfo(state, cascadeId) : undefined
    ),
    { armDiffs: armDiffs, loading: loading } = useBattleArmWorktreeDiffs(
      isBattleModeFork ? selector?.battleId : undefined
    ),
    armDiff = cascadeId ? armDiffs[cascadeId] : undefined;
  return React.useMemo(() => {
    if (!isBattleModeFork)
      return {
        data: undefined,
        active: false,
      };
    if (loading || armDiff?.loading || !armDiff)
      return {
        data: undefined,
        active: true,
        loading: true,
      };
    if (armDiff.error)
      return {
        data: {},
        active: true,
        loading: false,
        error: armDiff.error,
      };
    var data = {};
    for (let fileChange of armDiff.fileChanges ?? [])
      data[fileChange.uri] = {
        language: resolveLanguageFromPath(fileChange.path),
        contentSpec: fileChange.contentSpec,
        operation: fileChange.status,
      };
    return {
      data: data,
      active: true,
      loading: false,
    };
  }, [isBattleModeFork, loading, armDiff]);
}
function useBattleDiffViewModes(battleCurrentDiffViewMode, selectedDiffViewModeId) {
  var isBattleChild = useIsBattleModeFork(battleCurrentDiffViewMode),
    battleDiffViewModes = React.useMemo(
      () =>
        isBattleChild
          ? [
              {
                id: "battle_manifest",
                label: "Manifest Changes",
                subtitle: "True changes vs the parent workspace",
                groups: [
                  {
                    type: "preset",
                    key: "battleManifest",
                  },
                ],
              },
              {
                id: "agent_edits",
                label: "Agent Edits",
                subtitle: "Files modified by the agent in this conversation",
                groups: [
                  {
                    type: "preset",
                    key: "agentEdits",
                  },
                ],
              },
            ]
          : [],
      [isBattleChild]
    );
  battleCurrentDiffViewMode = React.useMemo(() => {
    if (isBattleChild) {
      var targetModeId = selectedDiffViewModeId ?? "battle_manifest";
      return battleDiffViewModes.find((item) => item.id === targetModeId) ?? battleDiffViewModes[0];
    }
  }, [isBattleChild, selectedDiffViewModeId, battleDiffViewModes]);
  return {
    battleDiffViewModes: battleDiffViewModes,
    battleCurrentDiffViewMode: battleCurrentDiffViewMode,
    isBattleChild: isBattleChild,
  };
}
function useVcsDiffViewModes(cascadeId, selectedDiffViewModeId, enabled = true) {
  var currentWorkspaceUri = useCurrentWorkspaceUri(cascadeId),
    { vcsResolvedState: vcsResolvedState, strategy: strategy } = useVcsUiStrategy(
      enabled ? currentWorkspaceUri?.toString() : undefined,
      cascadeId
    ),
    diffViewModes = React.useMemo(
      () =>
        strategy && vcsResolvedState.status === "active"
          ? strategy.getDiffViewModes(vcsResolvedState.state)
          : [],
      [strategy, vcsResolvedState]
    );
  return {
    currentDiffViewMode: React.useMemo(
      () => diffViewModes.find((item) => item.id === selectedDiffViewModeId) ?? diffViewModes.at(0),
      [diffViewModes, selectedDiffViewModeId]
    ),
    diffViewModes: diffViewModes,
  };
}
export function useDiffViewModes(cascadeId, enabled = true) {
  cascadeId = enabled ? cascadeId : undefined;
  var panelScope = usePanelScope(),
    currentDiffViewMode = useSelector((state) =>
      enabled ? selectReviewChangesState(state, panelScope) : undefined
    ),
    selectedDiffViewModeId = currentDiffViewMode?.selectedDiffViewModeId,
    diffGroupKey = currentDiffViewMode?.diffGroupKey,
    {
      battleDiffViewModes: battleDiffViewModes,
      battleCurrentDiffViewMode: battleCurrentDiffViewMode,
      isBattleChild: isBattleChild,
    } = useBattleDiffViewModes(cascadeId, selectedDiffViewModeId);
  cascadeId = useVcsDiffViewModes(cascadeId, selectedDiffViewModeId, enabled);
  var diffViewModes = isBattleChild ? battleDiffViewModes : cascadeId.diffViewModes;
  currentDiffViewMode = React.useMemo(() => {
    if (diffGroupKey && !selectedDiffViewModeId)
      return diffViewModes.find((item) =>
        item.groups.some((group) =>
          group.type === "preset" ? group.key === diffGroupKey : group.commitId === diffGroupKey
        )
      );
  }, [diffGroupKey, selectedDiffViewModeId, diffViewModes]);
  return isBattleChild
    ? {
        currentDiffViewMode: currentDiffViewMode ?? battleCurrentDiffViewMode,
        diffViewModes: battleDiffViewModes,
      }
    : currentDiffViewMode
      ? {
          currentDiffViewMode: currentDiffViewMode,
          diffViewModes: cascadeId.diffViewModes,
        }
      : cascadeId;
}
export function useResolvedDiffGroups(cascadeId, options = {}) {
  var { disableTurnDiffs = false, enabled = true } = options;
  cascadeId = enabled ? cascadeId : undefined;
  options = useCurrentWorkspaceUri(cascadeId);
  var { currentDiffViewMode: currentDiffViewMode } = useDiffViewModes(cascadeId, enabled),
    turnDiffInfoMap = useTurnDiffInfoMap(enabled && !disableTurnDiffs),
    vcsDiffGroupsData = useVcsDiffGroupsData(
      options,
      cascadeId,
      currentDiffViewMode?.groups || EMPTY_DIFF_GROUPS,
      enabled
    ),
    trajectoryFileDiffs = useTrajectoryFileDiffs(cascadeId, options, enabled),
    battleArmDiffInfoMap = useBattleArmDiffInfoMap(cascadeId);
  return React.useMemo(() => {
    if (!enabled) return EMPTY_DIFF_GROUPS_RESULT;
    var diffInfoMap = {};
    if (turnDiffInfoMap.active)
      return {
        groups: [
          {
            key: "agentEdits",
            title: "Agent Edits",
            diffInfoMap: turnDiffInfoMap.data ?? diffInfoMap,
          },
        ],
      };
    if (currentDiffViewMode) {
      let groups = [];
      for (let diffGroup of currentDiffViewMode.groups)
        switch (diffGroup.type) {
          case "preset":
            if (diffGroup.key === "staged") {
              if (vcsDiffGroupsData.loading)
                groups.push({
                  key: "staged",
                  title: "Staged Changes",
                  diffInfoMap: diffInfoMap,
                  loading: true,
                });
              else if (vcsDiffGroupsData.active && vcsDiffGroupsData.data)
                groups.push({
                  key: "staged",
                  title: "Staged Changes",
                  diffInfoMap: vcsDiffGroupsData.data.staged,
                });
            } else if (diffGroup.key === "workingDirectory") {
              if (vcsDiffGroupsData.loading)
                groups.push({
                  key: "workingDirectory",
                  title: "Changes",
                  diffInfoMap: diffInfoMap,
                  loading: true,
                });
              else if (vcsDiffGroupsData.active && vcsDiffGroupsData.data)
                groups.push({
                  key: "workingDirectory",
                  title: "Changes",
                  diffInfoMap: vcsDiffGroupsData.data.workingDirectory,
                });
            } else if (diffGroup.key === "branch") {
              if (vcsDiffGroupsData.loading)
                groups.push({
                  key: "branch",
                  title: "Branch Changes",
                  diffInfoMap: diffInfoMap,
                  loading: true,
                });
              else if (vcsDiffGroupsData.active && vcsDiffGroupsData.data)
                groups.push({
                  key: "branch",
                  title: "Branch Changes",
                  diffInfoMap: vcsDiffGroupsData.data.branch,
                });
            } else if (diffGroup.key === "agentEdits")
              groups.push({
                key: "agentEdits",
                title: "Agent Edits",
                diffInfoMap: trajectoryFileDiffs.data ?? diffInfoMap,
                error: trajectoryFileDiffs.error,
                loading: trajectoryFileDiffs.loading,
              });
            else if (diffGroup.key === "battleManifest")
              groups.push({
                key: "battleManifest",
                title: "Changes",
                diffInfoMap: battleArmDiffInfoMap.data ?? diffInfoMap,
                error: battleArmDiffInfoMap.error,
                loading: battleArmDiffInfoMap.loading,
              });
            break;
          case "commit":
            if (vcsDiffGroupsData.active && vcsDiffGroupsData.data)
              groups.push({
                key: diffGroup.commitId,
                title: diffGroup.label,
                commitId: diffGroup.commitId,
                diffInfoMap: vcsDiffGroupsData.data.commits?.[diffGroup.commitId] ?? diffInfoMap,
                error: vcsDiffGroupsData.data.commitErrors?.[diffGroup.commitId],
                loading: !(diffGroup.commitId in (vcsDiffGroupsData.data.commits ?? {})),
              });
        }
      if (groups.length > 0)
        return {
          groups: groups,
        };
    }
    return vcsDiffGroupsData.loading
      ? {
          groups: [],
          loading: true,
        }
      : {
          groups: [
            {
              key: "agentEdits",
              title: "Files Changed",
              diffInfoMap: trajectoryFileDiffs.data ?? diffInfoMap,
              error: trajectoryFileDiffs.error,
              loading: trajectoryFileDiffs.loading,
            },
          ],
        };
  }, [
    enabled,
    turnDiffInfoMap,
    vcsDiffGroupsData,
    trajectoryFileDiffs,
    battleArmDiffInfoMap,
    currentDiffViewMode,
  ]);
}
function buildCommitContentSpec(commitId, uri, isAdded, conversationId) {
  return isAdded || !commitId
    ? {
        type: "empty",
      }
    : {
        type: "vcs",
        key: {
          uri: uri,
          conversationId: conversationId,
          contentVersion: {
            type: "commitId",
            commitId: commitId,
          },
        },
      };
}
function extractVcsFileDiffsForUris(state, targetUris, conversationId) {
  var fileDiffs = {},
    collectRepoDiffs = (repoState) => {
      var workingDirBaseCommitId = resolveWorkingDirBaseCommitId(repoState),
        map = new Map(),
        set = new Set();
      for (var uri of repoState.stagedChanges ?? []) {
        if (uri.operation === 4 && uri.originalUri && targetUris.has(uri.originalUri))
          set.add(uri.originalUri);
      }
      for (var uri2 of repoState.stagedChanges ?? []) {
        uri = uri2.uri;
        if (!targetUris.has(uri)) continue;
        var operation = uri2.operation === 1 && set.has(uri) ? 2 : uri2.operation;
        map.set(uri, {
          ...uri2,
          operation: operation,
        });
        fileDiffs[uri] = {
          language: resolveLanguageFromPath(uri),
          contentSpec: {
            original: buildCommitContentSpec(
              workingDirBaseCommitId,
              uri2.originalUri || uri,
              operation === 1,
              conversationId
            ),
            modified: {
              type: "live",
              uri: uri,
            },
          },
          operation: operation,
        };
      }
      for (let workingDirChange of repoState.workingDirectoryChanges ?? []) {
        uri2 = workingDirChange.uri;
        if (!targetUris.has(uri2)) continue;
        operation = uri = map.get(uri2);
        var operation2 = workingDirChange.operation,
          wasRenamedFrom = set.has(uri2);
        operation =
          operation2 !== 3 || (operation?.operation !== 1 && operation?.operation !== 5)
            ? operation
              ? operation2 === 3
                ? 3
                : operation.operation === 3
                  ? 2
                  : operation.operation
              : operation2 === 1 && wasRenamedFrom
                ? 2
                : operation2
            : "omit";
        if (operation === "omit") {
          delete fileDiffs[uri2];
          continue;
        }
        uri = uri?.originalUri || workingDirChange.originalUri || uri2;
        fileDiffs[uri2] = {
          language: resolveLanguageFromPath(uri2),
          contentSpec: {
            original: buildCommitContentSpec(
              workingDirBaseCommitId,
              uri,
              operation === 1,
              conversationId
            ),
            modified: {
              type: "live",
              uri: uri2,
            },
          },
          operation: operation,
        };
      }
      for (let subRepo of repoState.subRepos ?? []) collectRepoDiffs(subRepo);
    };
  collectRepoDiffs(state);
  return fileDiffs;
}
export function useVcsFileDiff(workspaceUri, fileUri, cascadeId) {
  var state = useSelector((rootState) => {
      rootState =
        workspaceUri && rootState.vcsWorkspaceState
          ? selectVcsResolvedState(rootState, workspaceUri, cascadeId)
          : undefined;
      return rootState?.status === "active" ? rootState.state : undefined;
    }),
    fileDiff = React.useMemo(() => {
      var diffResult =
        state && state.vcsType !== 0
          ? {
              status: "active",
              state: state,
            }
          : undefined;
      var resolvedState = diffResult;
      if (fileUri && resolvedState?.status === "active") {
        diffResult = stripUriFragment(fileUri);
        var matchedFileUri = stripUriFragment(
          matchUriAuthority(diffResult, workspaceUri).toString()
        );
        resolvedState = extractVcsFileDiffsForUris(
          resolvedState.state,
          new Set([diffResult, matchedFileUri]),
          cascadeId
        );
        diffResult = resolvedState[diffResult] ?? resolvedState[matchedFileUri];
      } else diffResult = undefined;
      return diffResult;
    }, [state, fileUri, workspaceUri, cascadeId]);
  return useJsonStableMemo(fileDiff);
}
export function ReviewChangesHeaderTitle({ paneId: paneId }) {
  var dispatch = useDispatch(),
    panelScope = usePanelScope(),
    selector = useSelector((state) => selectReviewChangesState(state, panelScope)),
    cascadeId = selector?.cascadeId,
    turnDiff = selector?.turnDiff,
    { currentDiffViewMode: currentDiffViewMode, diffViewModes: diffViewModes } =
      useDiffViewModes(cascadeId),
    hasDiffViewMode = !!currentDiffViewMode,
    handleClick = React.useCallback(
      (event) => {
        event.stopPropagation();
        if (panelScope) {
          dispatch(
            setContent2({
              panelScope: panelScope,
              content: {
                type: "reviewChanges",
                reviewChanges: {
                  ...selector,
                  cascadeId: cascadeId ?? "",
                  turnDiff: undefined,
                  scrollToFileUri: undefined,
                },
              },
              tabId: paneId,
            })
          );
        }
      },
      [dispatch, panelScope, selector, paneId, cascadeId]
    ),
    handleValueChange = React.useCallback(
      (selectedDiffViewModeId) => {
        if (panelScope) {
          dispatch(
            setSelectedDiffViewModeId({
              panelScope: panelScope,
              selectedDiffViewModeId: selectedDiffViewModeId,
            })
          );
        }
      },
      [dispatch, panelScope]
    ),
    title = formatUserInputPreview(turnDiff?.userInput),
    isRedesignEnabled = useFeatureManager().get("auxPaneComponent")?.redesignEnabled === true;
  return (
    <div className="flex items-center gap-2 w-full min-w-0">
      {!isRedesignEnabled && <span className="shrink-0 font-medium">Review</span>}
      {turnDiff ? (
        <div className="flex h-6 items-center bg-border rounded-md text-sm select-none overflow-hidden min-w-0">
          <div className="px-2 h-full flex items-center bg-border text-foreground font-medium whitespace-nowrap">
            For Turn
          </div>
          <div
            className="px-2 h-full flex items-center truncate text-secondary-foreground min-w-0"
            title={title}
          >
            {title}
          </div>
          <button
            onClick={handleClick}
            className="pr-1.5 hover:text-foreground text-muted-foreground flex items-center justify-center focus:outline-none"
            aria-label="Clear filter"
          >
            <SymbolIcon name="close" size={14} />
          </button>
        </div>
      ) : hasDiffViewMode ? (
        <Select
          value={currentDiffViewMode.id}
          onValueChange={handleValueChange}
          placement="bottom-start"
        >
          <SelectTrigger asChild>
            <button
              data-testid="diff-view-mode-trigger"
              data-current-mode-id={currentDiffViewMode.id}
              className="px-2 h-6 text-sm text-foreground rounded-md bg-secondary hover:bg-secondary/80 focus:outline-none flex items-center justify-between gap-1 select-none min-w-0 overflow-hidden"
            >
              <span className="truncate min-w-0">{currentDiffViewMode.label}</span>
              {currentDiffViewMode.detail ? (
                <span
                  data-testid="diff-view-mode-detail"
                  className="text-secondary-foreground truncate max-w-[160px]"
                  title={currentDiffViewMode.detail}
                >
                  {currentDiffViewMode.detail}
                </span>
              ) : null}
              <SymbolIcon
                name="keyboard_arrow_down"
                size={12}
                className="text-secondary-foreground shrink-0"
              />
            </button>
          </SelectTrigger>
          <SelectContent
            className="border border-border rounded-lg min-w-[200px] max-w-[400px] bg-card shadow-md z-[100]"
            hideScrollbar
            scrollable
          >
            {diffViewModes.map((item) => (
              <SelectItem
                key={item.id}
                value={item.id}
                subtitle={
                  item.subtitle ? <span className="line-clamp-2">{item.subtitle}</span> : undefined
                }
              >
                <span className="flex items-baseline gap-1.5 min-w-0">
                  <span data-testid="diff-view-mode-option" data-mode-id={item.id}>
                    {item.label}
                  </span>
                  {item.detail ? (
                    <span className="text-muted-foreground truncate">{item.detail}</span>
                  ) : null}
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ) : null}
    </div>
  );
}
function findEnclosingWorkspaceUri(targetUri, workspaceUris) {
  if (targetUri && workspaceUris.length !== 0) {
    var uri2 = parseUri2(normalizeUri2(targetUri));
    return [...workspaceUris]
      .sort((uriA, uriB) => {
        uriA = parseUri2(normalizeUri2(uriA)).path;
        return parseUri2(normalizeUri2(uriB)).path.length - uriA.length;
      })
      .find((item) => {
        item = parseUri2(normalizeUri2(item));
        return isEqualOrParent2(uri2, item);
      });
  }
}
export function useWorkspaceExplorer({ uri: uri, cascadeId: cascadeId }) {
  var workspaceFolderUris2 = useWorkspaceFolderUris2(),
    workspaceUris = React.useMemo(() => workspaceFolderUris2(), [workspaceFolderUris2]),
    title = useSubConversationLabel(cascadeId),
    readDir = React.useMemo(() => (uri ? parseUri2(uri) : undefined), [uri]),
    fileSystemProvider = useFileSystemProvider(readDir?.authority ?? ""),
    openLink = useOpenLink(cascadeId),
    conversationId = useConversationId();
  cascadeId = React.useMemo(
    () => findEnclosingWorkspaceUri(uri, workspaceUris),
    [uri, workspaceUris]
  );
  readDir = React.useCallback(
    async (dirUri, options) => {
      if (!fileSystemProvider?.readDir) throw Error("File system provider not available");
      var readOptions = {
        conversationId: conversationId,
      };
      if (options?.userInitiated) {
        readOptions.userInitiated = true;
      }
      return fileSystemProvider.readDir(dirUri, false, readOptions);
    },
    [fileSystemProvider, conversationId]
  );
  var stat = React.useCallback(
      async (targetUri) => {
        if (!fileSystemProvider?.stat) throw Error("File system provider not available");
        return fileSystemProvider.stat(targetUri, {
          conversationId: conversationId,
        });
      },
      [fileSystemProvider, conversationId]
    ),
    watchDir = React.useCallback(
      (dirUri, t) => {
        if (!fileSystemProvider) return () => {};
        var disposable = watchDirectoryChanges(dirUri, fileSystemProvider, t, conversationId);
        return () => {
          disposable.dispose();
        };
      },
      [fileSystemProvider, conversationId]
    ),
    handleNavigate = React.useCallback(
      (targetUri, isDirectory, options) => {
        openLink(targetUri, {
          isDirectory: isDirectory,
          keepOpen: options?.keepOpen,
          userInitiated: options?.userInitiated,
        });
      },
      [openLink]
    );
  return {
    title: title,
    readDir: readDir,
    stat: stat,
    watchDir: watchDir,
    handleNavigate: handleNavigate,
    workspaceUriStr: cascadeId ? cascadeId : undefined,
  };
}
export function normalizeUriForCompare(uri) {
  var strippedUri = uri;
  try {
    strippedUri = parseUri2(uri)
      .with({
        query: null,
        fragment: null,
      })
      .toString();
  } catch {}
  uri = normalizeUri2(strippedUri);
  return uri.endsWith(":///") || /^[a-zA-Z]+:\/\/\/[a-zA-Z]:\/$/.test(uri)
    ? uri
    : uri.endsWith("/") && uri !== "/"
      ? uri.slice(0, -1)
      : uri;
}
function getUriBasename3(uri) {
  try {
    return basename2(parseUri2(uri)) || uri;
  } catch {
    return uri;
  }
}
function findLongestMatchingRootUri(targetUri, rootUris) {
  targetUri = normalizeUriForCompare(targetUri);
  var longestMatch;
  for (let rootUri of rootUris) {
    rootUris = rootUri.endsWith("/") ? rootUri : rootUri + "/";
    if (
      (targetUri === rootUri || targetUri.startsWith(rootUris)) &&
      (longestMatch === undefined || rootUri.length > longestMatch.length)
    )
      longestMatch = rootUri;
  }
  return longestMatch;
}
export function getAncestorDirectoryUris(targetUri, rootUris) {
  targetUri = normalizeUriForCompare(targetUri);
  if (rootUris.includes(targetUri)) return [];
  var ancestorUris = [];
  try {
    let uri2 = parseUri2(targetUri),
      path = uri2.path;
    for (; path && path !== "/";) {
      if (path.endsWith("/") && path !== "/") {
        path = path.slice(0, -1);
      }
      let lastSlashIndex = path.lastIndexOf("/");
      if (lastSlashIndex === -1) break;
      path = lastSlashIndex === 0 ? "/" : path.substring(0, lastSlashIndex);
      if (/^\/[a-zA-Z]:$/.test(path)) {
        path += "/";
      }
      let rawParentUri = uri2
          .with({
            path: path,
          })
          .toString(),
        parentUri = normalizeUriForCompare(rawParentUri),
        index = rootUris.findIndex((item) => item === parentUri);
      if (index !== -1) {
        ancestorUris.push(rootUris[index]);
        break;
      } else ancestorUris.push(parentUri);
    }
  } catch (error) {}
  return ancestorUris;
}
export function resolveFileTreeRootUris({
  workspaceUris: workspaceUris,
  fileUri: fileUri,
  directoryUri: directoryUri,
  knownDirectoryUris: knownDirectoryUris,
}) {
  if (workspaceUris.length > 0) return workspaceUris;
  var rootUri;
  if (fileUri)
    try {
      let normalizedFileUri = normalizeUriForCompare(fileUri),
        parentDirUri = normalizeUriForCompare(dirname(parseUri2(normalizedFileUri)).toString());
      if (parentDirUri && parentDirUri !== normalizedFileUri) {
        rootUri = parentDirUri;
      }
    } catch {}
  else if (directoryUri) rootUri = normalizeUriForCompare(directoryUri);
  if (!rootUri) return [];
  if (knownDirectoryUris) {
    workspaceUris = new Set();
    for (var dirUri of knownDirectoryUris) workspaceUris.add(normalizeUriForCompare(dirUri));
    if (workspaceUris.size > 0)
      for (
        knownDirectoryUris = getAncestorDirectoryUris(rootUri, []),
          dirUri = knownDirectoryUris.length - 1;
        dirUri >= 0;
        dirUri--
      ) {
        fileUri = knownDirectoryUris[dirUri];
        if (
          normalizeUriForCompare(dirname(parseUri2(fileUri)).toString()) !== fileUri &&
          workspaceUris.has(fileUri)
        )
          return [fileUri];
      }
  }
  return [rootUri];
}
function getTreeNodeAncestors(nodes, index) {
  if (index <= 0 || index >= nodes.length) return [];
  var ancestors = [],
    targetDepth = nodes[index].depth - 1;
  for (--index; index >= 0; index--) {
    let node = nodes[index];
    if (
      node.entry.fileType === 2 &&
      node.depth === targetDepth &&
      (ancestors.unshift({
        node: node,
        index: index,
      }),
      targetDepth--,
      targetDepth < 0)
    )
      break;
  }
  return ancestors;
}
function flattenVisibleFileTree(rootUris, includeRootNodes, expandedUris, directoryContents) {
  var visibleNodes = [],
    visitEntry = (entry, depth, key) => {
      var uri = entry.uri,
        isDirectory = entry.fileType === 2,
        isExpanded = expandedUris.has(uri);
      key = key ? `${key}/${uri}` : uri;
      visibleNodes.push({
        entry: entry,
        depth: depth,
        isExpanded: isExpanded,
        key: key,
      });
      if (isDirectory && isExpanded) {
        entry = directoryContents[uri] || [];
        for (let childEntry of entry) visitEntry(childEntry, depth + 1, key);
      }
    };
  if (includeRootNodes)
    for (let uri of rootUris)
      visitEntry(
        {
          uri: uri,
          fileType: 2,
        },
        0
      );
  else
    for (let rootUri of rootUris) {
      rootUris = directoryContents[rootUri] || [];
      for (let child of rootUris) visitEntry(child, 0);
    }
  return visibleNodes;
}
function buildFilePathBreadcrumbs(name, workspaceUri, isDirectory = false) {
  var breadcrumbs = [],
    currentUri = removeTrailingPathSeparator(parseUri2(name)),
    matchedWorkspaceUri = workspaceUri;
  name = "";
  if (workspaceUri) {
    var parsedWorkspaceUri = removeTrailingPathSeparator(parseUri2(workspaceUri));
    if (isEqualOrParent2(currentUri, parsedWorkspaceUri)) {
      matchedWorkspaceUri = workspaceUri;
      name = basename2(parsedWorkspaceUri) || "Workspace";
    } else {
      matchedWorkspaceUri = undefined;
    }
  }
  if (matchedWorkspaceUri) {
    workspaceUri = removeTrailingPathSeparator(parseUri2(matchedWorkspaceUri));
    for (matchedWorkspaceUri = []; currentUri && !isEqual(currentUri, workspaceUri);) {
      parsedWorkspaceUri = matchedWorkspaceUri.length === 0;
      matchedWorkspaceUri.push({
        name: basename2(currentUri),
        uri: currentUri.toString(),
        isDirectory: !parsedWorkspaceUri || isDirectory,
      });
      parsedWorkspaceUri = dirname(currentUri);
      if (isEqual(parsedWorkspaceUri, currentUri)) break;
      currentUri = parsedWorkspaceUri;
    }
    matchedWorkspaceUri.push({
      name: name,
      uri: workspaceUri.toString(),
      isDirectory: true,
    });
    breadcrumbs.push(...matchedWorkspaceUri.reverse());
  } else {
    workspaceUri = currentUri;
    for (name = []; workspaceUri && workspaceUri.path !== "/" && workspaceUri.path !== "";) {
      currentUri = name.length === 0;
      name.push({
        name: basename2(workspaceUri),
        uri: workspaceUri.toString(),
        isDirectory: !currentUri || isDirectory,
      });
      currentUri = dirname(workspaceUri);
      if (isEqual(currentUri, workspaceUri)) break;
      workspaceUri = currentUri;
    }
    if (name.length === 0) {
      isDirectory = uriFromFilePath("/");
      name.push({
        name: "/",
        uri: isDirectory.toString(),
        isDirectory: true,
      });
    }
    breadcrumbs.push(...name.reverse());
  }
  return breadcrumbs;
}
function FileExplorerHeaderTitle() {
  return <CustomViewHeaderTitle text="File explorer" />;
}
export function FileExplorerPanelView({ panelScope: panelScope }) {
  var Component = useFeatureManager().get("fileTreeFeature")?.Component,
    {
      readDir: readDir,
      handleNavigate: handleNavigate,
      watchDir: watchDir,
    } = useWorkspaceExplorer({
      uri: undefined,
      cascadeId: panelScope.kind === "cascadeId" ? panelScope.cascadeId : undefined,
    }),
    workspaceFolderUris2 = useWorkspaceFolderUris2(),
    rootUris = React.useMemo(
      () => workspaceFolderUris2().map(asWorkspaceUri2),
      [workspaceFolderUris2]
    ),
    sidePanelFileTreeState = useSidePanelFileTreeState({
      panelScope: panelScope,
      rootUris: rootUris,
    });
  return rootUris.length === 0 ? (
    <div className="flex h-full w-full items-center justify-center p-4 text-muted">
      No workspaces open.
    </div>
  ) : (
    <div className="flex h-full w-full flex-col bg-background p-4 overflow-hidden">
      {Component ? (
        <div className="flex-1 min-h-0 overflow-y-auto">
          {React.createElement(Component, {
            key: getPanelScopeKey(panelScope),
            rootUris: rootUris,
            readDir: readDir,
            watchDirectory: watchDir,
            onSelect: (fileUri) => {
              handleNavigate(fileUri, false, {
                userInitiated: true,
              });
            },
            onDoubleClick: (fileUri) => {
              handleNavigate(fileUri, false, {
                keepOpen: true,
                userInitiated: true,
              });
            },
            ...sidePanelFileTreeState,
          })}
        </div>
      ) : (
        <div className="flex h-full w-full items-center justify-center p-4 text-muted">
          File Tree Component is not loaded.
        </div>
      )}
    </div>
  );
}
export function getRelativeDirAndFilename(fileUri, workspaceUris, workspaceUri) {
  var dirUri = parseUri2(fileUri.replace(/^(staged|unstaged):/, ""));
  fileUri = basename2(dirUri);
  dirUri = dirname(dirUri);
  var candidateRoots =
    workspaceUris && workspaceUris.length > 0
      ? workspaceUris
      : workspaceUri
        ? [workspaceUri]
        : undefined;
  workspaceUris = dirUri instanceof URI ? dirUri : parseUri(dirUri.toString());
  workspaceUri = undefined;
  if (candidateRoots && candidateRoots.length > 0)
    for (let rootUri of candidateRoots) {
      candidateRoots = parseUri(rootUri);
      candidateRoots = extUriRelativePath(candidateRoots, workspaceUris);
      if (
        candidateRoots !== undefined &&
        !candidateRoots.startsWith("..") &&
        (workspaceUri === undefined || candidateRoots.length < workspaceUri.length)
      )
        workspaceUri = candidateRoots;
    }
  return [(workspaceUri !== undefined ? workspaceUri : workspaceUris.path) ?? dirUri.path, fileUri];
}
function useCustomizationLinkHandler() {
  var navigateToPlugin = useNavigateToPlugin();
  return {
    onCustomizationLinkClick: React.useCallback(
      (b) => {
        if (b) {
          navigateToPlugin(b);
        }
      },
      [navigateToPlugin]
    ),
  };
}
function ContextProviderHoverCardContent({
  provider: iconUri,
  href: href,
  resolved: resolved,
  openUri: openUri,
}) {
  var { copied: copied, copy: copy } = useCopyToClipboard(),
    label = iconUri.label || resolved.label || href,
    title = resolved.label && resolved.label !== label ? resolved.label : undefined,
    description = resolved.description;
  iconUri = resolved.iconUri || iconUri.iconUri || getGoogleProductIconUri(href);
  iconUri = renderIconFromUri({
    iconUri: iconUri,
    size: 14,
    className: "h-3.5 w-3.5 shrink-0",
  });
  return (
    <>
      <div className="flex items-center gap-1.5 min-w-0 text-compact">
        {iconUri ? <span className="shrink-0 flex items-center">{iconUri}</span> : null}
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="context-provider-hover-card-link"
          className="text-link hover:underline truncate no-underline"
          onClick={(event) => {
            if (openUri && !event.defaultPrevented) {
              event.preventDefault();
              openUri(href, event);
            }
          }}
        >
          {label}
        </a>
        <Button
          variant="ghost"
          size="icon-sm"
          data-testid="context-provider-hover-card-copy"
          tooltip={copied ? "Copied" : "Copy link"}
          aria-label={copied ? "Copied" : "Copy link"}
          onClick={(event) => {
            event.stopPropagation();
            copy(href);
          }}
        >
          <SymbolIcon name={copied ? "check" : "content_copy"} size={14} />
        </Button>
      </div>
      {title && (
        <div
          data-testid="context-provider-hover-card-title"
          className="text-compact font-medium break-words text-foreground"
        >
          {title}
        </div>
      )}
      {description && (
        <div
          data-testid="context-provider-hover-card-description"
          className="text-sm leading-snug break-words text-muted-foreground"
        >
          {description}
        </div>
      )}
    </>
  );
}
function resolveContextProviderUri(provider, uri2, resolveContextUri) {
  var inFlight = inFlightUriResolutions.get(formatProviderUriKey(provider.id, uri2));
  if (inFlight) return inFlight;
  var resolutionPromise = (async () => {
    let contextUri = await resolveContextUri(
      create(ResolveContextUriRequestSchema, {
        providerId: provider.id,
        uri: uri2,
      })
    );
    if (!contextUri.ok || !contextUri.item) throw Error();
    let uri = contextUri.item.uri || uri2,
      resolvedItem = {
        value: uri,
        label: contextUri.item.label || uri2,
        description: contextUri.item.description || undefined,
        iconUri: contextUri.item.iconUri || provider.iconUri || undefined,
        uri: uri,
      };
    cacheResolvedContextItem(provider.id, resolvedItem, 3e5, uri2, Date.now());
    return resolvedItem;
  })();
  inFlight = () => {
    clearInFlightContextResolve(provider.id, uri2, resolutionPromise);
  };
  resolutionPromise.then(inFlight, inFlight);
  setInFlightUriResolution(provider.id, uri2, resolutionPromise);
  return resolutionPromise;
}
function useResolvedContextItem(provider, uri) {
  var resolveContextUri = React.useContext(AgentServiceContext)?.resolveContextUri,
    key = formatProviderUriKey(provider.id, uri),
    [resolvedEntry, setResolvedEntry] = React.useState(() => {
      var item = getCachedContextItemByUri(provider.id, uri, Date.now());
      return item
        ? {
            key: key,
            item: item,
          }
        : null;
    });
  React.useEffect(() => {
    var item = getCachedContextItemByUri(provider.id, uri, Date.now());
    if (item)
      setResolvedEntry((prev) =>
        prev?.key === key && prev.item === item
          ? prev
          : {
              key: key,
              item: item,
            }
      );
    else if (resolveContextUri) {
      var cancelled = false;
      resolveContextProviderUri(provider, uri, resolveContextUri)
        .then((item) => {
          if (!cancelled) {
            setResolvedEntry({
              key: key,
              item: item,
            });
          }
        })
        .catch(() => {
          if (!cancelled) {
            setResolvedEntry({
              key: key,
              item: null,
            });
          }
        });
      return () => {
        cancelled = true;
      };
    }
  }, [provider, uri, key, resolveContextUri]);
  if (resolvedEntry?.key === key) return resolvedEntry.item;
  if (!resolveContextUri) return null;
}
function ContextProviderHoverCard({
  provider: provider,
  href: href,
  openUri: openUri,
  side = "top",
  sideOffset: sideOffset,
  children: children,
}) {
  var resolved = useResolvedContextItem(provider, href);
  return resolved ? (
    <HoverPreviewPopover
      className="w-80"
      side={side}
      sideOffset={sideOffset}
      content={
        <ContextProviderHoverCardContent
          provider={provider}
          href={href}
          resolved={resolved}
          openUri={openUri}
        />
      }
    >
      {React.isValidElement(children) ? children : <span>{children}</span>}
    </HoverPreviewPopover>
  ) : (
    <>{children}</>
  );
}
function compileProviderUriRegex(uriPatterns) {
  var patternSources = [];
  for (let pattern of uriPatterns)
    if (pattern)
      try {
        patternSources.push(`(?:${new RegExp(pattern).source})`);
      } catch {}
  if (patternSources.length !== 0)
    return new RegExp(`^(?=https?://).*?(?:${patternSources.join("|")})`);
}
function createContextProviderPill(provider) {
  if (!provider.disabled) {
    var match = compileProviderUriRegex(provider.uriPatterns ?? []);
    if (match)
      return {
        id: provider.id,
        match: match,
        usePillDecoration: (iconUri) => {
          var resolvedContextItem = useResolvedContextItem(provider, iconUri),
            label = resolvedContextItem?.label || iconUri;
          iconUri =
            resolvedContextItem?.iconUri || provider.iconUri || getGoogleProductIconUri(iconUri);
          iconUri =
            resolvedContextItem === undefined
              ? undefined
              : (renderIconFromUri({
                  iconUri: iconUri,
                  size: 14,
                  className: "h-3.5 w-3.5 shrink-0",
                }) ?? (
                  <SymbolIcon name="link" size={14} className="shrink-0 text-muted-foreground" />
                ));
          return {
            kind: "pill",
            label: label,
            icon: iconUri,
            ariaLabel: resolvedContextItem?.label
              ? resolvedContextItem.description
                ? `${resolvedContextItem.label} (${resolvedContextItem.description})`
                : resolvedContextItem.label
              : undefined,
          };
        },
        HoverCard: (props) => <ContextProviderHoverCard provider={provider} {...props} />,
      };
  }
}
function useContextProviderPills() {
  var { providers: providers } = useContextProviders({
    subscribeToPluginStream: false,
  });
  return React.useMemo(() => {
    var pills = [];
    for (let provider of providers) {
      let contextProviderPill = createContextProviderPill(provider);
      if (contextProviderPill) {
        pills.push(contextProviderPill);
      }
    }
    return pills;
  }, [providers]);
}
export function useWorkspaceUris(cascadeId) {
  var rawProjectId = useConversationProjectId(cascadeId),
    currentProjectId = useCurrentProjectId();
  rawProjectId = rawProjectId ?? currentProjectId;
  var projectId = useValidProjectId(rawProjectId),
    projectWorkspaceUri = useProjectWorkspaceUri(rawProjectId),
    projectManagementService = useProjectManagementService();
  rawProjectId = React.useMemo(
    () => (projectId ? projectManagementService.getProjectStateProvider(projectId) : undefined),
    [projectId, projectManagementService]
  );
  var observableState = useObservableState(rawProjectId);
  rawProjectId = useSelectedProjectEnvironment({
    projectId: projectId,
  });
  var selectedEnvironmentId =
      rawProjectId.selectedEnvironment.type === "environment"
        ? rawProjectId.selectedEnvironment.id
        : undefined,
    getConversationEnvironmentId = useGetConversationEnvironmentId(),
    environmentId = React.useMemo(
      () => (cascadeId ? getConversationEnvironmentId(cascadeId) : selectedEnvironmentId),
      [cascadeId, getConversationEnvironmentId, selectedEnvironmentId]
    );
  return React.useMemo(() => {
    if (!observableState || !observableState.project)
      return projectWorkspaceUri ? [projectWorkspaceUri] : [];
    var project = observableState.project;
    if (environmentId) {
      let matchedEnvironment = project.environments?.environments?.find(
        (environment) => environment.id === environmentId
      );
      if (matchedEnvironment)
        return getNormalizedFolderUris(matchedEnvironment.resources?.resources ?? []).map(
          asWorkspaceUri
        );
    }
    project = getNormalizedFolderUris(project.projectResources?.resources ?? []);
    return project.length > 0
      ? project.map(asWorkspaceUri)
      : projectWorkspaceUri
        ? [projectWorkspaceUri]
        : [];
  }, [observableState, environmentId, projectWorkspaceUri]);
}
function SidebarAccumulatedSections({
  collapsible: collapsible,
  showCountBadge: showCountBadge,
  cascadeId: cascadeId,
}) {
  var agentStateProvider = useAgentStateProvider(cascadeId),
    logClickEvent = useLogClickEvent(),
    openLink = useOpenLink(cascadeId),
    openAuxTab = useOpenAuxTab(),
    workspaceUris = useWorkspaceUris(cascadeId),
    observableSelector = useObservableSelector(agentStateProvider, accumulatedSectionsSelector),
    sections = React.useMemo(
      () =>
        (observableSelector ?? []).filter((item) =>
          item.key !== "background_tasks" && item.locations && item.locations.length !== 0
            ? item.locations.includes(cortexPb.RenderLocation.SIDE_PANEL)
            : false
        ),
      [observableSelector]
    );
  return sections.length === 0 ? null : (
    <>
      {sections.map((item) => {
        var renderableItems = (item.items ?? []).filter((item) => !!item.renderInfo);
        return renderableItems.length === 0 ? null : (
          <SidebarSection
            key={item.key}
            title={item.title || item.key}
            count={renderableItems.length}
            collapsible={collapsible}
            showCountBadge={showCountBadge}
            defaultVisibleCount={item.maxVisibleItems || undefined}
            onToggle={(isOpen) => {
              logClickEvent(analyticsEvents.CASCADE_CLICK_EVENT, `aux_sidebar_${item.key}_toggle`, {
                extra: {
                  sections_count: String(sections.length),
                  items_count: String(renderableItems.length),
                  isOpen: String(isOpen),
                },
              });
            }}
          >
            {(visibleCount) => (
              <div className="flex flex-col gap-px">
                {renderableItems.slice(0, visibleCount).map((item) => {
                  var renderInfo = item.renderInfo,
                    name = renderInfo?.content,
                    fileUri = name?.case === "fileUri" ? name.value : undefined,
                    taskView = name?.case === "taskView" ? name.value : undefined;
                  name = (name = renderInfo?.icon) ? (
                    <SymbolIcon
                      name={name}
                      className={`w-4 h-4 shrink-0 ${name === "progress_activity" ? "animate-spin opacity-50" : "opacity-50 stroke-[1.5]"}`}
                    />
                  ) : undefined;
                  return fileUri ? (
                    <FileTitle
                      key={item.id}
                      fileUri={fileUri}
                      overrideLabel={renderInfo?.label}
                      onClick={() => {
                        openLink(fileUri);
                      }}
                      Icon={name ?? <FileThemeIcon uri={fileUri} size={16} isDirectory={false} />}
                      workspaceUris={workspaceUris}
                    />
                  ) : taskView ? (
                    <FileTitle
                      key={item.id}
                      fileUri={taskView.logUri}
                      overrideLabel={renderInfo?.label || taskView.header}
                      onClick={() => {
                        openAuxTab({
                          type: "backgroundTaskView",
                          backgroundTaskView: {
                            cascadeId: cascadeId ?? "",
                            taskId: item.id,
                            trajectoryId: "",
                            commandText: taskView.header,
                            logUri: taskView.logUri,
                          },
                        });
                      }}
                      Icon={
                        name ?? (
                          <FileThemeIcon uri={taskView.logUri} size={16} isDirectory={false} />
                        )
                      }
                      workspaceUris={workspaceUris}
                    />
                  ) : (
                    <AccumulatedItemRow key={item.id} item={item} cascadeId={cascadeId} />
                  );
                })}
              </div>
            )}
          </SidebarSection>
        );
      })}
    </>
  );
}
export function useArtifactSidebarItem(artifactSnapshot, reviewState, cascadeIdOrOptions) {
  var onClick = typeof cascadeIdOrOptions === "object" ? cascadeIdOrOptions : undefined;
  cascadeIdOrOptions =
    typeof cascadeIdOrOptions === "string" ? cascadeIdOrOptions : onClick?.cascadeId;
  var surface = onClick?.surface,
    { logEvent: logEvent } = useLogEvent(),
    ref = useActiveCascadeId(),
    detail = useConversationId(),
    cascadeId = cascadeIdOrOptions ?? detail ?? ref;
  cascadeIdOrOptions = useCurrentWorkspaceUri(cascadeId);
  var artifactRef = useArtifactRef(artifactSnapshot, cascadeIdOrOptions),
    name = useArtifactIconName(artifactRef),
    openLink = useOpenLink(cascadeId),
    openExternalLink = useOpenExternalLink(cascadeId),
    {
      resolveLinkOpenTarget: resolveLinkOpenTarget,
      browserPane: browserPane,
      openUrlInBrowserPane: openUrlInBrowserPane,
      canOpenUrlInPreview: canOpenUrlInPreview,
    } = useBrowserLinkTarget(cascadeId),
    { openInPreviewLabel: openInPreviewLabel, openInExternalLabel: openInExternalLabel } =
      useLinkOpenMenuLabels(browserPane),
    source =
      onClick?.source ??
      (surface
        ? surface === "new_tab"
          ? "new_tab_artifacts"
          : "overview_panel_artifacts"
        : undefined),
    source2 = surface
      ? surface === "new_tab"
        ? "new_tab_preview_hover"
        : "overview_panel_preview_hover"
      : undefined,
    comments = React.useMemo(
      () =>
        (reviewState[artifactRef.sourceUri]?.comments || []).filter(
          (item) => item.cascadeId === cascadeId
        ),
      [reviewState, artifactRef.sourceUri, cascadeId]
    ),
    isBookmark = isBookmarkUrlUri(artifactRef.sourceUri);
  cascadeIdOrOptions =
    artifactSnapshot.payload?.case === "urlArtifactPayload"
      ? artifactSnapshot.payload.value
      : undefined;
  var url = useBookmarkTargetUrl(
      isBookmark ? artifactRef.sourceUri : undefined,
      cascadeIdOrOptions?.url
    ),
    canPreview = !!(
      isBookmark &&
      url &&
      classifyLinkTarget(url) === "web" &&
      canOpenUrlInPreview(url)
    );
  onClick = React.useCallback(
    (event) => {
      if (
        isBookmark &&
        url &&
        (surface &&
          logEvent("overview_link_row_click", {
            extra: {
              surface: surface,
            },
          }),
        classifyLinkTarget(url) !== "web")
      ) {
        openExternalLink(url);
        return;
      }
      if (isBookmark) {
        openLink(artifactRef.sourceUri, {
          event: event,
        });
      } else {
        if (isPlainLeftClick(event)) {
          openLink(
            artifactRef.sourceUri,
            source
              ? {
                  source: source,
                }
              : undefined
          );
        } else {
          openLink(artifactRef.sourceUri, {
            source: source,
            useExternalBrowser: true,
          });
        }
      }
    },
    [openLink, artifactRef.sourceUri, isBookmark, url, openExternalLink, logEvent, surface, source]
  );
  cascadeIdOrOptions = cascadeIdOrOptions?.title;
  var onClick2 = React.useCallback(() => {
      if (isBookmark) {
        nextLinkOpenGeneration();
      }
      if (isBookmark && url && classifyLinkTarget(url) !== "web") {
        openExternalLink(url);
      } else {
        openLink(artifactRef.sourceUri, {
          useExternalBrowser: true,
          target: "external",
        });
      }
    }, [isBookmark, url, openExternalLink, openLink, artifactRef.sourceUri]),
    onClick3 = React.useCallback(() => {
      if (url) {
        if (isBookmark) {
          nextLinkOpenGeneration();
        }
        if (
          canOpenUrlInPreview(url) &&
          openUrlInBrowserPane(
            url,
            source2
              ? {
                  source: source2,
                }
              : undefined
          ) !== false
        )
          return true;
        onClick2();
        return false;
      }
      openLink(artifactRef.sourceUri, {
        target: "preview",
        ...(source
          ? {
              source: source,
            }
          : {}),
      });
      return true;
    }, [
      url,
      isBookmark,
      artifactRef.sourceUri,
      canOpenUrlInPreview,
      openUrlInBrowserPane,
      source2,
      onClick2,
      openLink,
      source,
    ]);
  ({ ref: ref } = useDraggableFileScopeItem(artifactRef.sourceUri));
  var hostname = React.useMemo(() => (url ? getUrlHostname(url) : undefined), [url]);
  artifactSnapshot = artifactSnapshot.artifactMetadata?.summary;
  var descriptionTitle = comments.length === 0 && isBookmark && hostname ? url : undefined;
  detail = React.useMemo(() => {
    if (comments.length > 0)
      return (
        <span className="inline-flex items-center gap-1 ml-1 opacity-50">
          <SymbolIcon name="chat" className="w-3.5 h-3.5 stroke-[1.5]" />
          <span className="text-sm">{comments.length}</span>
        </span>
      );
    if (isBookmark && hostname)
      return (
        <span className="text-sm text-secondary-foreground" title={descriptionTitle}>
          {hostname}
        </span>
      );
  }, [comments.length, isBookmark, hostname, descriptionTitle]);
  var iconNode = useBuildBindings(),
    Critique = iconNode?.critique,
    classifyCorpUrlBadge = iconNode?.corpHost?.classifyCorpUrlBadge;
  iconNode = React.useMemo(() => {
    if (isBookmark && url) {
      let UrlBadge = classifyUrlBadge(url, Critique?.isCritiqueUrl, classifyCorpUrlBadge);
      if (UrlBadge.type === "critique" && Critique?.statusIcon)
        return <Critique.statusIcon url={url} size={16} className="w-4 h-4 shrink-0" />;
      if (UrlBadge.LogoComponent)
        return <UrlBadge.LogoComponent size={16} className="w-4 h-4 shrink-0" />;
      if (UrlBadge.iconName)
        return <SymbolIcon name={UrlBadge.iconName} className="w-4 h-4 opacity-50 stroke-[1.5]" />;
    }
    return <SymbolOrTerminalIcon name={name} size={16} className="w-4 h-4 shrink-0 opacity-50" />;
  }, [isBookmark, url, name, Critique, classifyCorpUrlBadge]);
  var hoverAction = React.useMemo(() => {
    if (isBookmark && url && canPreview)
      return resolveLinkOpenTarget(url) === "preview"
        ? canOpenUrlExternally(url, browserPane)
          ? {
              icon: "open_in_new",
              label: openInExternalLabel,
              tooltip: openInExternalLabel,
              tooltipPlace: "bottom",
              ariaLabel: openInExternalLabel,
              onClick: onClick2,
            }
          : undefined
        : {
            icon: "language",
            label: openInPreviewLabel,
            tooltip: openInPreviewLabel,
            tooltipPlace: "bottom",
            ariaLabel: openInPreviewLabel,
            onClick: onClick3,
          };
  }, [
    isBookmark,
    url,
    canPreview,
    resolveLinkOpenTarget,
    browserPane,
    openInExternalLabel,
    openInPreviewLabel,
    onClick2,
    onClick3,
  ]);
  return {
    label: isBookmark && cascadeIdOrOptions ? cascadeIdOrOptions : artifactRef.displayName,
    detail: detail,
    iconNode: iconNode,
    labelTitle: isBookmark ? artifactSnapshot : undefined,
    descriptionTitle: descriptionTitle,
    title: isBookmark ? undefined : artifactSnapshot,
    onClick: onClick,
    hoverAction: hoverAction,
    ref: ref,
    uri: artifactRef.sourceUri,
    bookmarkUri: isBookmark ? artifactRef.sourceUri : undefined,
    targetUrl: isBookmark ? url : undefined,
    canPreview: canPreview,
    onOpenInPreview: canPreview || (isBookmark && !url) ? onClick3 : undefined,
    onOpenInExternal: isBookmark ? onClick2 : undefined,
  };
}
function useOpenAgentEditDiff() {
  var addAgentEdit = useFeatureManager().get("windowNavigationFeature")?.addAgentEdit,
    { getTrajectoryFileDiffs: getTrajectoryFileDiffs, getTurnDiff: getTurnDiff } =
      useAgentServiceContext(),
    [triggerGetConversationFileDiffs] = useLazyGetConversationFileDiffsQuery(),
    [triggerGetTurnFileDiff] = useLazyGetTurnFileDiffQuery();
  return React.useCallback(
    (g, originalContents, modifiedContents, diffEntry, onFallback) => {
      if (!addAgentEdit) return false;
      if (modifiedContents !== undefined) {
        addAgentEdit(
          g,
          originalContents ?? "",
          modifiedContents,
          false,
          undefined,
          undefined,
          true
        );
        return true;
      }
      originalContents = diffEntry?.diffInfo.contentSpec?.modified;
      if (originalContents?.type === "turn") {
        modifiedContents = originalContents.key;
        triggerGetTurnFileDiff(
          {
            conversationId: modifiedContents.conversationId,
            turnStartIndex: modifiedContents.turnStartIndex,
            turnEndIndexExclusive: modifiedContents.turnEndIndexExclusive,
            uri: originalContents.key.uri,
            fetch: getTurnDiff,
          },
          true
        )
          .unwrap()
          .then(
            (result) => {
              if (result) {
                addAgentEdit(
                  g,
                  result.originalContents,
                  result.modifiedContents,
                  false,
                  undefined,
                  undefined,
                  true
                );
              } else {
                onFallback();
              }
            },
            () => {
              onFallback();
            }
          );
        return true;
      }
      if (!getTrajectoryFileDiffs || originalContents?.type !== "trajectory") return false;
      originalContents = originalContents.key;
      var uri = originalContents.uri;
      triggerGetConversationFileDiffs(
        {
          conversationId: originalContents.conversationId,
          fetchVersion: originalContents.fetchVersion,
          fetch: getTrajectoryFileDiffs,
        },
        true
      )
        .unwrap()
        .then(
          (result) => {
            if ((result = result.diffs.find((diff) => diff.uri === uri))) {
              addAgentEdit(
                g,
                result.originalContent,
                result.modifiedContent,
                false,
                undefined,
                undefined,
                true
              );
            } else {
              onFallback();
            }
          },
          () => {
            onFallback();
          }
        );
      return true;
    },
    [
      addAgentEdit,
      triggerGetConversationFileDiffs,
      getTrajectoryFileDiffs,
      triggerGetTurnFileDiff,
      getTurnDiff,
    ]
  );
}
export function useResolvedDiffStats(data, modifiedContents, existingDiffStats) {
  var diffComputationFeature = useFeatureManager().get("diffComputation") ?? feature2;
  ({ data: data } = api2.endpoints.getDiffStats.useQuery(
    {
      originalContents: data ?? "",
      modifiedContents: modifiedContents ?? "",
      diffComputationFeature: diffComputationFeature,
    },
    {
      skip: !(!existingDiffStats && data !== undefined && modifiedContents !== undefined),
    }
  ));
  return existingDiffStats ?? data;
}
export function buildPermissionInteraction(firstWaitingStep, allow) {
  var sourceStepInfo = firstWaitingStep.metadata?.sourceTrajectoryStepInfo;
  if (
    sourceStepInfo &&
    ((sourceStepInfo = {
      trajectoryId: sourceStepInfo.trajectoryId,
      stepIndex: sourceStepInfo.stepIndex,
    }),
    (firstWaitingStep = firstWaitingStep.requestedInteraction?.interaction?.case))
  )
    switch (firstWaitingStep) {
      case "permission":
        return create(cortexPb.CascadeUserInteractionSchema, {
          ...sourceStepInfo,
          interaction: {
            case: "permission",
            value: create(cortexPb.PermissionInteractionSchema, {
              allow: allow,
              scope: cortexPb.PermissionScope.ONCE,
            }),
          },
        });
    }
}
function selectVisibleSubagentIds(
  sortedChildTrajectoryIds,
  maxVisible,
  activeSubagentIds,
  selectedSubagentId
) {
  if (
    sortedChildTrajectoryIds.length <= maxVisible ||
    (activeSubagentIds.length === 0 && !selectedSubagentId)
  )
    return sortedChildTrajectoryIds.slice(0, maxVisible);
  activeSubagentIds = new Set(activeSubagentIds);
  if (selectedSubagentId) {
    activeSubagentIds.add(selectedSubagentId);
  }
  selectedSubagentId = [];
  var inactiveIds = [];
  for (let trajectoryId of sortedChildTrajectoryIds) {
    if (activeSubagentIds.has(trajectoryId)) selectedSubagentId.push(trajectoryId);
    else inactiveIds.push(trajectoryId);
  }
  return selectedSubagentId.length === 0
    ? sortedChildTrajectoryIds.slice(0, maxVisible)
    : [...selectedSubagentId, ...inactiveIds].slice(0, maxVisible);
}
function getScrollOverflowMaskImage(isExpanded, overflow) {
  if (!isExpanded)
    return overflow.bottom ? "linear-gradient(to bottom, black 65%, transparent)" : undefined;
  if (overflow.top && overflow.bottom)
    return "linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)";
  if (overflow.top) return "linear-gradient(to bottom, transparent, black 10%)";
  if (overflow.bottom) return "linear-gradient(to bottom, black 90%, transparent)";
}
function countStepPlanItems(node) {
  var countByStatus = (status) => node.items.filter((item) => item.status === status).length,
    skipped = countByStatus("skipped");
  return {
    done: countByStatus("done"),
    total: node.items.length - skipped,
    skipped: skipped,
    failed: countByStatus("failed"),
  };
}
function formatActiveToolStepLabel(step, typedStep) {
  var uriBasenameOrRaw = getUriBasenameOrRaw(getStepFileUris(typedStep)[0]);
  if (isEditTrajectoryStep(step))
    return uriBasenameOrRaw ? `Editing ${uriBasenameOrRaw}` : undefined;
  if (
    typedStep.step.case === "viewFile" ||
    step.metadata?.toolCall?.name === "read_file" ||
    getGenericStepRenderInfo(step)?.aggregationKey === "files"
  )
    return uriBasenameOrRaw ? `Reading ${uriBasenameOrRaw}` : undefined;
  if (typedStep.step.case === "listDirectory")
    return (step = getUriBasenameOrRaw(typedStep.step.value.directoryPathUri))
      ? `Listing ${step}`
      : undefined;
  if (typedStep.step.case === "codeSearch" || typedStep.step.case === "grepSearch") {
    step = typedStep.step.value.query || undefined;
  } else {
    if (typedStep.step.case === "find") {
      step = typedStep.step.value.pattern || undefined;
    } else {
      typedStep = step.metadata?.toolCall?.name ?? "";
      if (step.step.case === "generic" && /search|find|grep/i.test(typedStep)) {
        step = step.step.value.args;
        step = step?.Query ?? step?.query ?? step?.Pattern;
        step = typeof step === "string" && step ? step : undefined;
      } else {
        step = undefined;
      }
    }
  }
  return step ? `Searching ${step}` : undefined;
}
function formatActiveStepStatus(step, artifactsDir) {
  var typedStep = resolveTypedTrajectoryStep(step),
    stepCategory = getStepCategory(step);
  if (stepCategory === "terminal") {
    if (
      (artifactsDir = typedStep.metadata?.toolAction?.trim()) &&
      !isBlankOrGenericCommand(artifactsDir)
    )
      return artifactsDir;
    if (
      (artifactsDir = typedStep.metadata?.toolSummary?.trim()) &&
      !isBlankOrGenericCommand(artifactsDir)
    ) {
      step = artifactsDir;
    } else {
      if (
        (artifactsDir = step.taskDetails?.title?.trim()) &&
        artifactsDir !== 'Task ""' &&
        artifactsDir !== `Task "${step.taskDetails?.id ?? ""}"` &&
        !isBlankOrGenericCommand(artifactsDir)
      ) {
        step = artifactsDir;
      } else {
        artifactsDir = getGenericStepRenderInfo(step)?.titleParts?.[0]?.part;
        step =
          (artifactsDir = artifactsDir?.case === "text" ? artifactsDir.value.trim() : "") &&
          !isBlankOrGenericCommand(artifactsDir)
            ? artifactsDir !== extractRunCommandStep(step)?.commandLine.trim()
              ? artifactsDir
              : undefined
            : undefined;
      }
    }
    return step
      ? /^running\b/i.test(step)
        ? step.replace(/^running\b/i, "Running")
        : `Running ${lowercaseSentenceStart(step)}`
      : "Running command";
  }
  var toolCallLabel = getToolCallLabel({
    toolAction: typedStep.metadata?.toolAction,
    toolSummary: typedStep.metadata?.toolSummary,
    isRunning: true,
  });
  if (toolCallLabel && !isBlankOrGenericCommand(toolCallLabel)) return toolCallLabel;
  if ((typedStep = formatActiveToolStepLabel(step, typedStep)) == null) {
    typedStep = isActiveToolStep(step)
      ? formatStepRenderTitle(getGenericStepRenderInfo(step)) || undefined
      : undefined;
  }
  return typedStep
    ? typedStep
    : stepCategory === "edit"
      ? `Editing ${getStepsTargetNoun([step], artifactsDir)}`
      : "Exploring";
}
function formatToolStepsSummary({
  steps: steps,
  isRunning: isRunning,
  artifactsDir: artifactsDir,
  focus: focus,
}) {
  if (isRunning && focus) return focus;
  focus = steps.filter((item) => !isHiddenTrajectoryStep(item) && !item.error);
  if (isRunning) {
    isRunning = [...focus].reverse().find(isActiveToolStep);
    steps = steps[steps.length - 1];
    return isRunning || !steps || steps.error || getEffectiveStepCase(steps) !== "plannerResponse"
      ? (focus = isRunning ?? focus[focus.length - 1])
        ? formatActiveStepStatus(focus, artifactsDir)
        : "Working"
      : "Thinking";
  }
  isRunning = focus.filter((item) => getStepCategory(item) === "other");
  steps = focus.filter((item) => getStepCategory(item) === "terminal");
  var editSteps = focus.filter((item) => getStepCategory(item) === "edit");
  focus = [];
  if (isRunning.length > 0) {
    isRunning = getStepsTargetNoun(isRunning, artifactsDir);
    focus.push(isRunning ? `Explored ${isRunning}` : "Explored");
  }
  if (steps.length > 0) {
    focus.push(
      `${focus.length === 0 ? "Ran" : "ran"} ${steps.length === 1 ? "command" : "commands"}`
    );
  }
  if (editSteps.length > 0) {
    artifactsDir = getStepsTargetNoun(editSteps, artifactsDir);
    focus.push(`${focus.length === 0 ? "Edited" : "edited"} ${artifactsDir}`);
  }
  return focus.length > 0 ? focus.join(", ") : "Done";
}
function formatElapsedDuration2(elapsedMs) {
  var seconds = Math.max(0, Math.floor(elapsedMs / 1e3));
  elapsedMs = Math.floor(seconds / 3600);
  var minutes = Math.floor((seconds % 3600) / 60);
  seconds %= 60;
  return elapsedMs > 0
    ? `${elapsedMs}h ${minutes}m ${seconds}s`
    : minutes > 0
      ? `${minutes}m ${seconds}s`
      : `${seconds}s`;
}
function LastTextResponseStep({ step: step }) {
  var { renderers: Renderers } = useCortexStepHandler(),
    response = (step.step.case === "plannerResponse" ? step.step.value : null)?.response;
  if (!response) return null;
  var stepIndex = getSourceStepIndex(step.metadata);
  return (
    <div className="px-2 py-1" data-step-index={stepIndex >= 0 ? stepIndex : undefined}>
      <Renderers.markdown
        animate={
          step.status === cortexPb.CortexStepStatus.RUNNING ||
          step.status === cortexPb.CortexStepStatus.GENERATING
        }
        stepIndex={stepIndex >= 0 ? stepIndex : undefined}
      >
        {response}
      </Renderers.markdown>
      <CompactionNotice stepIndex={stepIndex} />
    </div>
  );
}
function buildStepPlanNode(stepPlan, isRunning) {
  return {
    type: "stepPlan",
    key: `step-plan-${stepPlan.anchorStepIndex}`,
    items: stepPlan.items.map((item) => ({
      key: item.key,
      title: item.title,
      status: item.status,
      isRunning: isRunning && item.status === "in_progress",
    })),
  };
}
function buildStepGroupListNode(groups2) {
  var {
    groups: groups,
    debugMode: debugMode,
    isRunning: isRunning,
    isLastTurn: isLastTurn,
    hasTrailingSteps = false,
    verboseAgentChat: verboseAgentChat,
  } = groups2;
  groups2 = [];
  var hasActiveToolStep = groups.some(
    (item) => item.kind === "tools" && item.steps.some(isActiveToolStep)
  );
  for (let groupIndex = 0; groupIndex < groups.length; groupIndex++) {
    var group = groups[groupIndex];
    if (group.kind === "text") {
      groups2.push({
        type: "step",
        key: `step-${getSourceStepIndex(group.step.metadata)}`,
        step: group.step,
        debugMode: debugMode,
      });
      continue;
    }
    let steps = group.steps;
    if (steps.length === 0) continue;
    var isRunning2 = groupIndex === groups.length - 1 && !hasTrailingSteps,
      hasActiveStep = steps.some(isActiveToolStep),
      step = steps.some((item) => item.status === cortexPb.CortexStepStatus.WAITING);
    step =
      (isRunning2 =
        (hasActiveStep || (isRunning2 && !hasActiveToolStep)) && isLastTurn && isRunning) &&
      (verboseAgentChat || step);
    if (!isCollapsibleToolGroup(group)) {
      for (group = 0; group < steps.length; group++) {
        step = steps[group];
        isRunning2 = getSourceStepIndex(step.metadata);
        groups2.push({
          type: "step",
          key: isRunning2 >= 0 ? `step-${isRunning2}` : `step-g${groupIndex}-${group}`,
          step: step,
          debugMode: debugMode,
        });
      }
      continue;
    }
    hasActiveStep = getSourceStepIndex(steps[0]?.metadata);
    groups2.push({
      type: "toolGroupCollapsible",
      key: `tools-${hasActiveStep >= 0 ? hasActiveStep : `pos${groupIndex}`}`,
      steps: steps,
      debugMode: debugMode,
      isActive: step,
      isRunning: isRunning2,
      focus: group.focus,
    });
  }
  return {
    groups: groups2,
  };
}
function parseStepPlanItems(steps) {
  var parsed = steps;
  if (typeof parsed === "string")
    try {
      parsed = JSON.parse(parsed);
    } catch {
      return;
    }
  if (parsed && typeof parsed === "object" && !Array.isArray(parsed) && "steps" in parsed)
    return parseStepPlanItems(parsed.steps);
  if (Array.isArray(parsed)) {
    steps = [];
    for (let item of parsed) {
      if (!item || typeof item !== "object") continue;
      parsed = item.title;
      var status = item.status;
      if (typeof parsed !== "string" || !parsed.trim()) continue;
      status =
        typeof status === "string" && VALID_PLAN_STEP_STATUSES.has(status) ? status : "pending";
      steps.push({
        title: parsed.trim(),
        status: status,
      });
    }
    return steps.length > 0 ? steps : undefined;
  }
}
function extractUpdateStepsItems(step) {
  if (step.metadata?.toolCall?.name === "update_steps" && !step.error) {
    var markdown = getGenericStepRenderInfo(step)?.markdown;
    if (markdown) {
      var items = [];
      for (let line of markdown.split("\n")) {
        if ((markdown = STEP_PLAN_CHECKBOX_REGEX.exec(line)))
          items.push({
            title: markdown[2],
            status: CHECKBOX_TO_STEP_STATUS[markdown[1]] ?? "pending",
          });
      }
      items = items.length > 0 ? items : undefined;
    } else items = undefined;
    if (step.status === cortexPb.CortexStepStatus.CLEARED) return items;
    if (
      step.status === cortexPb.CortexStepStatus.DONE ||
      step.status === cortexPb.CortexStepStatus.UNSPECIFIED
    )
      return items ||
        (step.step.case === "generic" && (items = parseStepPlanItems(step.step.value.args?.steps)))
        ? items
        : parseStepPlanItems(step.metadata?.toolCall?.argumentsJson);
  }
}
function extractLatestStepPlan(steps) {
  var anchorStepIndex;
  for (let step of steps)
    if ((steps = extractUpdateStepsItems(step))) {
      anchorStepIndex ??= getSourceStepIndex(step.metadata);
      var latestItems = steps;
    }
  if (latestItems && anchorStepIndex !== undefined) {
    var set = new Set();
    return {
      items: latestItems.map((item) => {
        var normalizedTitle = item.title.trim().toLowerCase().replace(/\s+/g, " "),
          key = normalizedTitle;
        for (let suffix = 2; set.has(key); suffix++) key = `${normalizedTitle}#${suffix}`;
        set.add(key);
        return {
          key: key,
          title: item.title,
          status: item.status,
        };
      }),
      anchorStepIndex: anchorStepIndex,
    };
  }
}
function createIsStepRendered(getStepRendererConfig) {
  return (step) => {
    step = resolveTypedTrajectoryStep(step);
    return getStepRendererConfig(step).isRendered(step, false);
  };
}
function buildLeadingStepItems(steps) {
  return steps.map((step) => ({
    type: "step",
    key: `leading-item-${getSourceStepIndex(step.metadata)}`,
    step: step,
    debugMode: false,
  }));
}
function buildTailStepItems(steps) {
  return steps
    ? steps.flatMap((step) => {
        var sourceStepIndex = getSourceStepIndex(step.metadata);
        return step.step.case === "plannerResponse"
          ? step.step.value?.response?.trim()
            ? [
                {
                  type: "lastTextResponse",
                  key: `tail-text-${sourceStepIndex}`,
                  step: step,
                },
              ]
            : []
          : [
              {
                type: "step",
                key: `tail-item-${sourceStepIndex}`,
                step: step,
                debugMode: false,
              },
            ];
      })
    : [];
}
function buildWorkedForBodyProps(params) {
  var steps = params.steps,
    effectiveShouldCollapse = params.effectiveShouldCollapse,
    content = params.content;
  return {
    headerText: params.liveLabel ?? `Worked for ${formatDuration(getStepsDurationMs(steps))}`,
    isActive: !effectiveShouldCollapse,
    triggerVisible: effectiveShouldCollapse,
    defaultExpanded: !effectiveShouldCollapse,
    content: content,
  };
}
function createStepGroupItem(step, debugMode, length) {
  var sourceStepIndex = getSourceStepIndex(step.metadata);
  return {
    type: "step",
    key: sourceStepIndex >= 0 ? `step-${sourceStepIndex}` : `step-unindexed-${length}`,
    step: step,
    debugMode: debugMode,
  };
}
function isSubstantiveProgressText(text) {
  text = text.trim();
  return !!(
    text.length >= 900 ||
    MARKDOWN_TABLE_REGEX.test(text) ||
    (MARKDOWN_ATX_HEADING_REGEX.test(text) && text.length >= 300) ||
    (text.length >= 450 &&
      (MARKDOWN_CODE_FENCE_REGEX.test(text) ||
        (text.match(MARKDOWN_LIST_ITEM_REGEX)?.length ?? 0) >= 3 ||
        text.split(PARAGRAPH_BREAK_REGEX).filter((item) => item.trim().length > 0).length >= 2))
  );
}
function buildEphemeralSegmentLayout(
  steps2,
  isRunning,
  isStepRendered,
  debugMode,
  isMediaOrInteractive,
  ephemeralProgressTextMode = "none"
) {
  var groups = [],
    steps = [],
    progressStartIdx = 0,
    pendingProgress = [],
    flushProgress = (nextStartIdx) => {
      if (pendingProgress.length !== 0) {
        var headerText = progressStartIdx,
          collapsedUpdates = [];
        for (let w = 0; w < pendingProgress.length; w++) {
          let entry = pendingProgress[w];
          if (w === pendingProgress.length - 1 || isSubstantiveProgressText(entry.text)) {
            if (collapsedUpdates.length > 0) {
              headerText = steps2.slice(headerText, entry.stepArrayIdx);
              headerText = getStepsDurationMs(headerText);
              var updateCount = collapsedUpdates.length;
              updateCount = `${updateCount} ${updateCount === 1 ? "update" : "updates"}`;
              headerText =
                headerText > 0
                  ? `Worked for ${formatDuration(headerText)} \u00b7 ${updateCount}`
                  : updateCount;
              updateCount = getSourceStepIndex(collapsedUpdates[0].step.metadata);
              groups.push({
                type: "progressUpdatesCollapsible",
                key:
                  updateCount >= 0
                    ? `progress-${updateCount}`
                    : `progress-unindexed-${groups.length}`,
                items: collapsedUpdates.map((item, index) => {
                  var sourceStepIndex = getSourceStepIndex(item.step.metadata);
                  return {
                    key:
                      sourceStepIndex >= 0
                        ? `progress-item-${sourceStepIndex}`
                        : `progress-item-idx-${index}`,
                    step: item.step,
                    debugMode: debugMode,
                  };
                }),
                headerText: headerText,
              });
            }
            collapsedUpdates = [];
            groups.push(createStepGroupItem(entry.step, debugMode, groups.length));
            headerText = entry.stepArrayIdx + 1;
          } else collapsedUpdates.push(entry);
        }
        pendingProgress = [];
      }
      progressStartIdx = nextStartIdx;
    };
  for (let stepArrayIdx = 0; stepArrayIdx < steps2.length; stepArrayIdx++) {
    let step = steps2[stepArrayIdx];
    var text = getStepDisplayMode(step, isStepRendered, debugMode, isMediaOrInteractive);
    if (text !== "invisible") {
      if (text === "text") {
        steps = [];
        text = step.step.case === "plannerResponse" ? step.step.value?.response : undefined;
        if (ephemeralProgressTextMode !== "none" && text?.trim()) {
          pendingProgress.push({
            step: step,
            stepArrayIdx: stepArrayIdx,
            text: text,
          });
        } else {
          flushProgress(stepArrayIdx + 1);
          groups.push(createStepGroupItem(step, debugMode, groups.length));
        }
      } else {
        if (step.status === cortexPb.CortexStepStatus.WAITING) {
          flushProgress(stepArrayIdx + 1);
          groups.push(createStepGroupItem(step, debugMode, groups.length));
        }
        steps.push(step);
      }
    }
  }
  flushProgress(steps2.length);
  isMediaOrInteractive = steps.some((item) => item.status === cortexPb.CortexStepStatus.WAITING);
  if (isRunning && !isMediaOrInteractive) {
    isRunning = steps.filter((item) => !isHiddenTrajectoryStep(item) && !item.error);
    isMediaOrInteractive = [...isRunning].reverse().find(isActiveToolStep);
    ephemeralProgressTextMode = steps.at(-1);
    isRunning =
      isMediaOrInteractive ||
      !ephemeralProgressTextMode ||
      ephemeralProgressTextMode.error ||
      getEffectiveStepCase(ephemeralProgressTextMode) !== "plannerResponse"
        ? (isMediaOrInteractive ?? isRunning.at(-1))
        : undefined;
    groups.push({
      type: "ephemeralToolStatus",
      key: "status",
      steps: steps,
      isSubagent: !!isRunning && isInvokeSubagentStep(isRunning),
      focus: getLatestStepFocusTitle(steps2, isStepRendered, debugMode),
    });
  }
  return {
    leadingSteps: [],
    body: {
      type: "inline",
      content: {
        groups: groups,
      },
    },
    tailSteps: [],
  };
}
function buildTurnSegmentLayout(effectiveShouldCollapse) {
  var {
      segment: segment,
      isRunning: isRunning,
      isLastTurn: isLastTurn,
      debugMode: debugMode,
      getStepRendererConfig: getStepRendererConfig,
      currentExecutionId: currentExecutionId,
      hasBeenCollapsed: hasBeenCollapsed,
      verboseAgentChat = false,
      ephemeralToolCalls = false,
      ephemeralProgressTextMode = "none",
      showBrowserSubagents = false,
      hasWaitingUserMessage = false,
      artifactsDir: artifactsDir,
      planSteps: planSteps,
    } = effectiveShouldCollapse,
    isStepRendered = (item, debugMode) => getStepRendererConfig(item).isRendered(item, debugMode);
  effectiveShouldCollapse = getSegmentExecutionId(segment) === currentExecutionId;
  if (ephemeralToolCalls)
    return buildEphemeralSegmentLayout(
      segment.steps,
      segment.isLatest && isLastTurn && isRunning && effectiveShouldCollapse,
      isStepRendered,
      debugMode,
      showBrowserSubagents
        ? (candidateStep) =>
            isMediaOrInteractiveStep(candidateStep) || isBrowserSubagentStep(candidateStep)
        : isMediaOrInteractiveStep,
      ephemeralProgressTextMode
    );
  var isRunning2 =
    !!(segment.isLatest && isLastTurn && isRunning && effectiveShouldCollapse) && !hasBeenCollapsed;
  effectiveShouldCollapse = !isRunning2 || hasWaitingUserMessage;
  var tailSteps = createIsStepRendered(getStepRendererConfig),
    hasVisibleTools = hasVisibleToolSteps(segment.steps, tailSteps),
    leadingSystemSteps = hasVisibleTools ? getLeadingSystemSteps(segment.steps, tailSteps) : [],
    filteredLeadingSteps = getLeadingSteps(segment.steps, tailSteps).filter(
      (item) => !leadingSystemSteps.includes(item)
    ),
    leadingSteps = buildLeadingStepItems(filteredLeadingSteps),
    nonLeadingSteps = segment.steps.filter(
      (step) => !filteredLeadingSteps.includes(step) && !leadingSystemSteps.includes(step)
    ),
    trailingSteps = hasVisibleTools ? getTrailingSteps(nonLeadingSteps, tailSteps) : undefined;
  tailSteps = buildTailStepItems(trailingSteps);
  var steps = trailingSteps
      ? nonLeadingSteps.filter((item) => !trailingSteps.includes(item))
      : nonLeadingSteps,
    hasTrailingSteps = !!trailingSteps?.length,
    groups = groupToolAndTextSteps(steps, isStepRendered, debugMode),
    content = buildStepGroupListNode({
      groups: groups,
      debugMode: debugMode,
      isRunning: isRunning2,
      isLastTurn: isLastTurn,
      hasTrailingSteps: hasTrailingSteps,
      verboseAgentChat: verboseAgentChat,
    }),
    latestStepPlan = extractLatestStepPlan(planSteps ?? steps);
  nonLeadingSteps = latestStepPlan
    ? buildStepPlanNode(latestStepPlan, !effectiveShouldCollapse && isLastTurn)
    : undefined;
  var visibleSystemSteps = leadingSystemSteps.filter((item) => isStepRendered(item, debugMode));
  if (visibleSystemSteps.length > 0) {
    visibleSystemSteps = visibleSystemSteps.map((step) => ({
      type: "step",
      key: `step-${getSourceStepIndex(step.metadata)}`,
      step: step,
      debugMode: debugMode,
    }));
    content.groups.unshift(...visibleSystemSteps);
  }
  if (nonLeadingSteps && !effectiveShouldCollapse) {
    groups = groups.at(-1);
    visibleSystemSteps = 0;
    if (!(hasTrailingSteps || groups?.kind !== "tools")) {
      hasTrailingSteps = groups.steps.length;
      visibleSystemSteps = isCollapsibleToolGroup(groups) ? 1 : hasTrailingSteps;
    }
    content.groups.splice(
      Math.max(0, content.groups.length - visibleSystemSteps),
      0,
      nonLeadingSteps
    );
  }
  if (trailingSteps)
    for (var body of trailingSteps) {
      if (body.step.case === "plannerResponse") {
        hasTrailingSteps = body.step.value;
        if ((groups = hasTrailingSteps?.rawThinking || hasTrailingSteps?.thinking))
          content.groups.push({
            type: "thinkingIndicator",
            key: `thinking-${getSourceStepIndex(body.metadata)}`,
            thinking: groups,
            thinkingDuration: hasTrailingSteps?.thinkingDuration,
            metadata: body.metadata,
            status: body.status,
            stepHasNonThinkingContent: !!hasTrailingSteps?.response?.trim(),
          });
      }
    }
  var workedForSteps = segment.steps.filter(
    (step) => !filteredLeadingSteps.includes(step) && !trailingSteps?.includes(step)
  );
  body =
    latestStepPlan && planSteps && effectiveShouldCollapse
      ? planSteps.filter(
          (item) =>
            workedForSteps.includes(item) ||
            getSourceStepIndex(item.metadata) >= latestStepPlan.anchorStepIndex
        )
      : workedForSteps;
  body = hasVisibleTools
    ? {
        type: "collapsible",
        ...buildWorkedForBodyProps({
          steps: body,
          effectiveShouldCollapse: effectiveShouldCollapse,
          content: content,
          liveLabel:
            isRunning2 && hasWaitingUserMessage && steps.some(isActiveToolStep)
              ? formatToolStepsSummary({
                  steps: steps,
                  isRunning: true,
                  artifactsDir: artifactsDir,
                })
              : undefined,
        }),
      }
    : {
        type: "inline",
        content: content,
      };
  return {
    leadingSteps: leadingSteps,
    body: body,
    planCard: nonLeadingSteps && effectiveShouldCollapse ? nonLeadingSteps : undefined,
    tailSteps: tailSteps,
  };
}
function useSwipeToReply(elementRef, options) {
  var latestRef4 = useLatestRef4(options),
    isEnabled = options !== undefined;
  React.useEffect(() => {
    var element = elementRef.current;
    if (element && isEnabled) {
      var swipeX = 0,
        verticalDrift = 0,
        isArmed = false,
        swipeState = "idle",
        lastTimeStamp = -Infinity,
        endTimer,
        transitionTimer,
        updateStyles = () => {
          element.style.setProperty(
            "--swipe-x",
            `${isArmed ? swipeX : 32 * (1 - (1 - Math.min(swipeX / 64, 1)) ** 2)}px`
          );
          element.style.setProperty("--swipe-progress", String(Math.min(swipeX / 64, 1)));
        },
        setArmed = (nextArmed) => {
          if (nextArmed !== isArmed) {
            isArmed = nextArmed;
            element.toggleAttribute("data-armed", isArmed);
            element.removeAttribute("data-swiping");
            clearTimeout(transitionTimer);
            transitionTimer = setTimeout(() => {
              if (swipeState === "swiping") {
                element.setAttribute("data-swiping", "");
              }
            }, 150);
          }
        },
        resetSwipe = () => {
          swipeState = "idle";
          verticalDrift = swipeX = 0;
          isArmed = false;
          clearTimeout(transitionTimer);
          element.removeAttribute("data-armed");
          element.removeAttribute("data-swiping");
          updateStyles();
        },
        finishSwipe = () => {
          var wasArmed = isArmed;
          resetSwipe();
          if (wasArmed) latestRef4.current?.onReply();
        },
        handleWheel = (event) => {
          var isNewGesture = event.timeStamp - lastTimeStamp > 150;
          lastTimeStamp = event.timeStamp;
          if (isNewGesture) {
            if (swipeState === "swiping") {
              clearTimeout(endTimer);
              finishSwipe();
            }
            swipeState = "idle";
          }
          isNewGesture = Math.abs(event.deltaX) > Math.abs(event.deltaY);
          if (swipeState === "idle") {
            if ((isNewGesture = isNewGesture && event.deltaX < 0 && !event.ctrlKey)) {
              a: {
                isNewGesture = event.target;
                for (
                  isNewGesture = isNewGesture instanceof Element ? isNewGesture : null;
                  isNewGesture && isNewGesture !== element;
                  isNewGesture = isNewGesture.parentElement
                ) {
                  let { overflowX: overflowX } = getComputedStyle(isNewGesture);
                  if (
                    (overflowX === "auto" || overflowX === "scroll") &&
                    isNewGesture.scrollWidth > isNewGesture.clientWidth
                  ) {
                    isNewGesture = true;
                    break a;
                  }
                }
                isNewGesture = false;
              }
              isNewGesture = !isNewGesture;
            }
            swipeState = (isNewGesture = isNewGesture && latestRef4.current?.canReply() === true)
              ? "swiping"
              : "ignored";
            if (isNewGesture) {
              element.setAttribute("data-swiping", "");
            }
          } else if (
            swipeState === "swiping" &&
            (isNewGesture || (verticalDrift += Math.abs(event.deltaY)),
            event.ctrlKey || verticalDrift > 14)
          ) {
            clearTimeout(endTimer);
            resetSwipe();
            swipeState = "ignored";
          }
          if (swipeState !== "ignored") {
            clearTimeout(endTimer);
            endTimer = setTimeout(finishSwipe, 150);
            event.preventDefault();
            swipeX = Math.max(0, Math.min(96, swipeX + Math.max(-24, Math.min(24, -event.deltaX))));
            setArmed(isArmed ? swipeX >= 56 : swipeX >= 64);
            updateStyles();
          }
        };
      element.addEventListener("wheel", handleWheel, {
        passive: false,
      });
      return () => {
        element.removeEventListener("wheel", handleWheel);
        clearTimeout(endTimer);
        clearTimeout(transitionTimer);
      };
    }
  }, [elementRef, isEnabled, latestRef4]);
}
function isDisplayImageNode(node) {
  return (
    node.type === "image" &&
    !node.url.startsWith("icon://") &&
    !MEDIA_DATA_URL_REGEX.test(node.url) &&
    !AUDIO_VIDEO_FILE_EXTENSIONS.some((item) =>
      node.url.split(/[?#]/)[0].toLowerCase().endsWith(item)
    )
  );
}
function isImageOnlyMarkdownNode(node) {
  if (isDisplayImageNode(node)) return true;
  if (
    (!MDAST_BLOCK_CONTAINER_TYPES.has(node.type) && !MDAST_INLINE_WRAPPER_TYPES.has(node.type)) ||
    !("children" in node)
  )
    return false;
  node = node.children;
  return (
    node.some(isImageOnlyMarkdownNode) &&
    node.every(
      (item) =>
        item.type === "break" ||
        (item.type === "text" && item.value.trim() === "") ||
        isImageOnlyMarkdownNode(item)
    )
  );
}
function expandInlineRemovalRange(text, startOffset, endOffset, isAtParagraphStart) {
  var isInlineSpace = (index) => text[index] === " " || text[index] === "\t",
    lineStart = text.lastIndexOf("\n", startOffset - 1) + 1,
    isLeadingBlank = text.slice(lineStart, startOffset).trim() === "";
  if (isLeadingBlank || isAtParagraphStart) {
    for (; isInlineSpace(endOffset);) endOffset++;
    return isLeadingBlank && text[endOffset] === "\n"
      ? [lineStart, endOffset + 1]
      : [isLeadingBlank ? lineStart : startOffset, endOffset];
  }
  for (; startOffset > 0 && isInlineSpace(startOffset - 1);) startOffset--;
  return [startOffset, endOffset];
}
function hoistMarkdownImages(text) {
  if (!text.includes("![")) return text;
  var normalizedText = wrapMarkdownLinkSpaces(widenNestedCodeFences(text)),
    tree = remarkGfmParser.parse(normalizedText),
    hoistedImages = [],
    removalRanges = [],
    collectImages = (imageNode) => {
      if (isDisplayImageNode(imageNode)) {
        hoistedImages.push(
          normalizedText.slice(
            imageNode.position?.start.offset ?? 0,
            imageNode.position?.end.offset ?? 0
          )
        );
      } else {
        if ("children" in imageNode) {
          imageNode.children.forEach(collectImages);
        }
      }
    },
    visitNode = (node, parent) => {
      var startOffset = node.position?.start.offset,
        endOffset = node.position?.end.offset;
      if (node.type !== "root" && isImageOnlyMarkdownNode(node)) {
        if (startOffset !== undefined && endOffset !== undefined) {
          collectImages(node);
          var pushRange = removalRanges.push;
          if (MDAST_BLOCK_CONTAINER_TYPES.has(node.type)) {
            parent = normalizedText.lastIndexOf("\n", startOffset - 1) + 1;
            if (normalizedText.slice(parent, startOffset).trim() !== "") {
              startOffset = [startOffset, endOffset];
            } else {
              node = normalizedText.indexOf("\n", endOffset);
              if (node === -1) {
                startOffset = [parent, normalizedText.length];
              } else {
                if (normalizedText.slice(endOffset, node).trim() !== "") {
                  startOffset = [startOffset, endOffset];
                } else {
                  startOffset = parent === 0 || normalizedText.slice(0, parent).endsWith("\n\n");
                  endOffset = normalizedText.startsWith("\n", node + 1);
                  startOffset = [parent, node + (startOffset && endOffset ? 2 : 1)];
                }
              }
            }
          } else {
            startOffset = expandInlineRemovalRange(
              normalizedText,
              startOffset,
              endOffset,
              parent?.type === "paragraph" && parent.position?.start.offset === startOffset
            );
          }
          pushRange.call(removalRanges, startOffset);
        }
      } else if (node.type !== "link" && node.type !== "linkReference" && "children" in node)
        for (pushRange of node.children) visitNode(pushRange, node);
    };
  visitNode(tree);
  if (hoistedImages.length === 0) return text;
  text = "";
  tree = 0;
  for (let [rangeStart, rawRangeEnd] of removalRanges) {
    let rangeEnd = rawRangeEnd;
    text += normalizedText.slice(tree, Math.max(tree, rangeStart));
    tree = Math.max(tree, rangeEnd);
  }
  text += normalizedText.slice(tree);
  tree = Math.max(0, ...(hoistedImages.join("").match(/`+/g) ?? []).map((item) => item.length));
  tree = "`".repeat(Math.max(3, tree + 1));
  tree = `${tree}images\n${hoistedImages.join("\n\n")}\n${tree}`;
  return (text = text.trim()) ? `${tree}\n\n${text}` : tree;
}
function useArtifactCardsState({
  artifactUris: artifactUris,
  isLatest = false,
  modifiedFileUris = [],
}) {
  var {
      cascadeContext: cascadeContext,
      stepHandler: stepHandler,
      sendMessage: sendMessage,
    } = useCortexStepHandler(),
    linkOpenPolicy = useLinkOpenPolicy(),
    cascadeId = useAgentConversationId(),
    isAgentRunning = useIsAgentRunning(),
    openFileInStepHandler = useFeatureManager(),
    openArtifactInNewWindow = !!openFileInStepHandler.get("openArtifactInNewWindow"),
    artifactSnapshots = useArtifactSnapshots(),
    { openUrlInSystemBrowser: openUrlInSystemBrowser } = useOpenUrlHandlers(),
    handleOpenInNewWindow = React.useCallback(
      (uri) => {
        stepHandler?.openFile(uri, undefined, undefined, {
          useExternalBrowser: true,
        });
      },
      [stepHandler]
    ),
    handleOpen = React.useCallback(
      (uri, event) => {
        stepHandler?.openFile(uri, undefined, undefined, {
          event: event,
        });
      },
      [stepHandler]
    ),
    ref = React.useRef(new Set()),
    handleProceed = React.useCallback(
      async (approvedArtifactUri) => {
        if (!ref.current.has(approvedArtifactUri)) {
          ref.current.add(approvedArtifactUri);
          try {
            await sendMessage({
              type: 3,
              cascadeId: cascadeId,
              approvedArtifactUri: approvedArtifactUri,
            });
          } finally {
            undefined;
            ref.current.delete(approvedArtifactUri);
          }
        }
      },
      [sendMessage, cascadeId]
    ),
    getArtifactMetadata = cascadeContext?.events.getArtifactMetadata,
    visibleArtifactUris = React.useMemo(
      () => artifactUris.filter((item) => getArtifactMetadata?.(item)?.userFacing !== false),
      [artifactUris, getArtifactMetadata]
    ),
    feedbackRequestUris = React.useMemo(
      () =>
        visibleArtifactUris.filter((item) => getArtifactMetadata?.(item)?.requestFeedback === true),
      [visibleArtifactUris, getArtifactMetadata]
    ),
    singleFeedbackRequestUri =
      feedbackRequestUris.length === 1 ? feedbackRequestUris[0] : undefined;
  openFileInStepHandler = openFileInStepHandler.get("artifactAcceptCommand") ?? undefined;
  var canShowProceed = isLatest && !isAgentRunning && modifiedFileUris.length === 0;
  modifiedFileUris = singleFeedbackRequestUri && canShowProceed;
  isLatest = useKeybindingLabel(openFileInStepHandler);
  isAgentRunning = React.useCallback(() => {
    if (singleFeedbackRequestUri) {
      handleProceed(singleFeedbackRequestUri);
    }
  }, [singleFeedbackRequestUri, handleProceed]);
  useCommandHandler(modifiedFileUris ? openFileInStepHandler : undefined, isAgentRunning);
  openFileInStepHandler = React.useCallback(
    (uri, options) => {
      stepHandler?.openFile(uri, undefined, undefined, options);
    },
    [stepHandler]
  );
  modifiedFileUris = React.useCallback(
    (uri) => {
      var artifactMetadata = getArtifactMetadata?.(uri);
      return {
        showProceed: artifactMetadata?.requestFeedback === true && canShowProceed,
        subtitle: artifactMetadata?.summary,
        isSingleFeedbackRequest: uri === singleFeedbackRequestUri,
      };
    },
    [getArtifactMetadata, canShowProceed, singleFeedbackRequestUri]
  );
  return {
    artifactSnapshots: artifactSnapshots,
    visibleArtifactUris: visibleArtifactUris,
    getCardState: modifiedFileUris,
    proceedKeybindingLabel: isLatest,
    handleOpen: handleOpen,
    handleProceed: handleProceed,
    handleOpenInNewWindow: handleOpenInNewWindow,
    openFileInStepHandler: openFileInStepHandler,
    openArtifactInNewWindow: openArtifactInNewWindow,
    linkOpenPolicy: linkOpenPolicy,
    openUrlInSystemBrowser: openUrlInSystemBrowser,
  };
}
function resolveArtifactLabelAndIcon(artifactSnapshots, uri) {
  artifactSnapshots = findArtifactSnapshot(artifactSnapshots, uri);
  if (!artifactSnapshots) return {};
  uri = parseUri(uri);
  return {
    label:
      (artifactSnapshots.payload?.case === "urlArtifactPayload"
        ? artifactSnapshots.payload.value.title
        : undefined) ||
      formatArtifactDisplayName(uri) ||
      undefined,
    icon: getArtifactIconName(uri),
  };
}
function ArtifactCardUrlSplitButton({
  targetUrl: targetUrl,
  livePreviewFirst: livePreviewFirst,
  artifactTitle: artifactTitle,
  open: open,
  onOpenChange: onOpenChange,
  openUrlInBrowserPane: openUrlInBrowserPane,
  openUrlInSystemBrowser: openUrlInSystemBrowser,
  onInvalidatePendingOpen: onInvalidatePendingOpen,
}) {
  var mainContent = useBrowserPane(),
    { openInPreviewLabel: openInPreviewLabel, openInExternalLabel: openInExternalLabel } =
      useLinkOpenMenuLabels(mainContent),
    [frozenLivePreviewFirst, setFrozenLivePreviewFirst] = React.useState(null),
    canOpenExternally = canOpenUrlExternally(targetUrl, mainContent),
    shouldOpenInPreview = !canOpenExternally || (frozenLivePreviewFirst ?? livePreviewFirst);
  mainContent = shouldOpenInPreview ? openInPreviewLabel : "Open";
  return (
    <SplitActionButton
      mainContent={mainContent}
      mainAriaLabel={artifactTitle ? `${mainContent} ${artifactTitle}` : undefined}
      size="sm"
      variant="secondary"
      side="bottom"
      align="start"
      data-testid="artifact-card-url-split-button"
      open={open}
      onOpenChange={(nextOpen) => {
        setFrozenLivePreviewFirst(nextOpen ? livePreviewFirst : null);
        onOpenChange?.(nextOpen);
      }}
      onMainClick={(event) => {
        onInvalidatePendingOpen?.();
        if (!shouldOpenInPreview || (!isPlainLeftClick(event) && canOpenExternally)) {
          openUrlInSystemBrowser(targetUrl);
        } else {
          if (!(openUrlInBrowserPane && openUrlInBrowserPane(targetUrl) !== false)) {
            openUrlInSystemBrowser(targetUrl);
          }
        }
      }}
      onMainAuxClick={(event) => {
        if (event.button === 1) {
          event.preventDefault();
          event.stopPropagation();
          if (canOpenExternally) {
            onInvalidatePendingOpen?.();
            openUrlInSystemBrowser(targetUrl);
          }
        }
      }}
      actions={
        canOpenExternally
          ? [
              {
                key: shouldOpenInPreview ? "external" : "preview",
                label: shouldOpenInPreview ? openInExternalLabel : openInPreviewLabel,
                onSelect: () => {
                  onInvalidatePendingOpen?.();
                  if (shouldOpenInPreview) {
                    openUrlInSystemBrowser(targetUrl);
                  } else {
                    if (!(openUrlInBrowserPane && openUrlInBrowserPane(targetUrl) !== false)) {
                      openUrlInSystemBrowser(targetUrl);
                    }
                  }
                },
              },
            ]
          : []
      }
    />
  );
}
function ArtifactCardHoverWrapper({
  hoverCard: hoverCard,
  targetUrl: targetUrl,
  openUrlInBrowserPane: openUrlInBrowserPane,
  openUrlInSystemBrowser: openUrlInSystemBrowser,
  resolveLinkOpenTarget: resolveLinkOpenTarget,
  invalidatePendingBookmarkOpen: invalidatePendingBookmarkOpen,
  children: children,
}) {
  return hoverCard && targetUrl
    ? React.createElement(
        hoverCard,
        {
          href: targetUrl,
          side: "top",
          nativeButton: false,
          openUri: (uri, event, options) => {
            invalidatePendingBookmarkOpen?.();
            if (!(
              resolveLinkOpenTarget(uri, {
                event: event,
                target: options?.target,
                useExternalBrowser: options?.useExternalBrowser,
              }) === "preview" &&
              openUrlInBrowserPane &&
              openUrlInBrowserPane(uri) !== false
            )) {
              openUrlInSystemBrowser(uri);
            }
          },
        },
        React.cloneElement(children, {
          onKeyDown: (event) => {
            if (!(
              event.target !== event.currentTarget ||
              (event.key !== "Enter" && event.key !== " ")
            )) {
              event.preventDefault();
              event.preventBaseUIHandler?.();
              if (event.key === "Enter") {
                event.currentTarget.click();
              }
            }
          },
          onKeyUp: (event) => {
            if (event.target === event.currentTarget && event.key === " ") {
              event.preventDefault();
              event.preventBaseUIHandler?.();
              event.currentTarget.click();
            }
          },
        })
      )
    : children;
}
function useArtifactCardTarget({
  uri: uri,
  artifactSnapshots: artifactSnapshots,
  canOpenUrlInPreview: canOpenUrlInPreview,
  resolveLinkOpenTarget: resolveLinkOpenTarget,
}) {
  var isBookmarkCard = isBookmarkUrlUri(uri),
    invalidatePendingBookmarkOpen = isBookmarkCard
      ? () => {
          nextLinkOpenGeneration();
        }
      : undefined;
  artifactSnapshots = getSnapshotBookmarkUrl(artifactSnapshots, uri);
  var targetUrl = useBookmarkTargetUrl(isBookmarkCard ? uri : undefined, artifactSnapshots);
  uri = !(!targetUrl || classifyLinkTarget(targetUrl) !== "web");
  canOpenUrlInPreview = !!(targetUrl && uri && canOpenUrlInPreview(targetUrl));
  resolveLinkOpenTarget = !(
    !targetUrl ||
    !canOpenUrlInPreview ||
    resolveLinkOpenTarget(targetUrl) !== "preview"
  );
  uri = useBuildBindings();
  artifactSnapshots = uri?.critique;
  uri = (
    targetUrl
      ? classifyUrlBadge(
          targetUrl,
          artifactSnapshots?.isCritiqueUrl,
          uri?.corpHost?.classifyCorpUrlBadge
        )
      : undefined
  )?.LogoComponent;
  artifactSnapshots = useUrlArtifacts();
  artifactSnapshots =
    isBookmarkCard && targetUrl
      ? artifactSnapshots.find((item) => item.matches(targetUrl))
      : undefined;
  return {
    isBookmarkCard: isBookmarkCard,
    invalidatePendingBookmarkOpen: invalidatePendingBookmarkOpen,
    targetUrl: targetUrl,
    canPreview: canOpenUrlInPreview,
    livePreviewFirst: resolveLinkOpenTarget,
    UrlLogo: uri,
    matchedUrlArtifact: artifactSnapshots,
  };
}
function ArtifactCardLinkWrapper({
  uri: uri,
  target: {
    isBookmarkCard: isBookmarkCard,
    invalidatePendingBookmarkOpen: invalidatePendingBookmarkOpen,
    targetUrl: targetUrl,
    canPreview: canPreview,
  },
  openUrlInBrowserPane: openUrlInBrowserPane,
  openUrlInSystemBrowser: openUrlInSystemBrowser,
  openFileInStepHandler: openFileInStepHandler,
  asChild: asChild,
  children: children,
}) {
  return (
    <LinkWrapper
      asChild={asChild}
      href={targetUrl ?? (isBookmarkCard ? uri : undefined)}
      bookmarkUri={isBookmarkCard ? uri : undefined}
      onOpenInPreview={
        targetUrl && canPreview
          ? () => {
              invalidatePendingBookmarkOpen?.();
              if (!(openUrlInBrowserPane && openUrlInBrowserPane(targetUrl) !== false)) {
                openUrlInSystemBrowser(targetUrl);
              }
            }
          : isBookmarkCard && openUrlInBrowserPane
            ? () => {
                invalidatePendingBookmarkOpen?.();
                openFileInStepHandler?.(uri, {
                  target: "preview",
                });
              }
            : undefined
      }
      onOpenInExternal={
        targetUrl
          ? () => {
              invalidatePendingBookmarkOpen?.();
              openUrlInSystemBrowser(targetUrl);
            }
          : isBookmarkCard
            ? () => {
                invalidatePendingBookmarkOpen?.();
                openFileInStepHandler?.(uri, {
                  useExternalBrowser: true,
                  target: "external",
                });
              }
            : undefined
      }
    >
      {children}
    </LinkWrapper>
  );
}
function ArtifactCard({
  uri: uri,
  showProceed: showProceed,
  openArtifactInNewWindow: openArtifactInNewWindow,
  handleOpenInNewWindow: handleOpenInNewWindow,
  subtitle: subtitle,
  isSingleFeedbackRequest: isSingleFeedbackRequest,
  proceedKeybindingLabel: proceedKeybindingLabel,
  artifactSnapshots: artifactSnapshots,
  canOpenUrlInPreview: canOpenUrlInPreview,
  openUrlInBrowserPane: openUrlInBrowserPane,
  resolveLinkOpenTarget: resolveLinkOpenTarget,
  openUrlInSystemBrowser: openUrlInSystemBrowser,
  handleOpen: handleOpen,
  handleProceed: handleProceed,
  openFileInStepHandler: openFileInStepHandler,
}) {
  var [open, handleOpenChange] = React.useState(false);
  canOpenUrlInPreview = useArtifactCardTarget({
    uri: uri,
    artifactSnapshots: artifactSnapshots,
    canOpenUrlInPreview: canOpenUrlInPreview,
    resolveLinkOpenTarget: resolveLinkOpenTarget,
  });
  var isBookmarkCard = canOpenUrlInPreview.isBookmarkCard,
    invalidatePendingBookmarkOpen = canOpenUrlInPreview.invalidatePendingBookmarkOpen,
    targetUrl = canOpenUrlInPreview.targetUrl,
    canPreview = canOpenUrlInPreview.canPreview,
    livePreviewFirst = canOpenUrlInPreview.livePreviewFirst,
    UrlLogo = canOpenUrlInPreview.UrlLogo,
    MatchedUrlArtifact = canOpenUrlInPreview.matchedUrlArtifact,
    { ref: ref } = useDraggableFileScopeItem(uri, undefined, false, undefined, isBookmarkCard),
    { label: label, icon: icon } = resolveArtifactLabelAndIcon(artifactSnapshots, uri);
  artifactSnapshots =
    MatchedUrlArtifact && targetUrl ? (
      <MatchedUrlArtifact.statusIcon url={targetUrl} size={16} className="w-4 h-4 shrink-0" />
    ) : UrlLogo ? (
      <UrlLogo size={16} className="w-4 h-4 shrink-0" />
    ) : icon ? (
      <SymbolIcon name={icon} size={16} className="stroke-1" />
    ) : undefined;
  return (
    <ArtifactCardLinkWrapper
      uri={uri}
      target={canOpenUrlInPreview}
      openUrlInBrowserPane={openUrlInBrowserPane}
      openUrlInSystemBrowser={openUrlInSystemBrowser}
      openFileInStepHandler={openFileInStepHandler}
    >
      <div
        ref={isBookmarkCard ? ref : undefined}
        data-testid="artifact-card"
        className={joinClassNames(
          "border p-2 my-0.5 rounded-xl transition-colors flex flex-col gap-1 items-start select-none cursor-pointer",
          "artifact-card"
        )}
        onContextMenu={(event) => {
          if (isTargetInCurrentTarget(event)) {
            handleOpenChange(false);
          }
        }}
        onClick={(event) => {
          if (!(
            !isTargetInCurrentTarget(event) ||
            (event.target instanceof Element && event.target.closest("button") !== null)
          )) {
            handleOpen(uri, event);
          }
        }}
        onAuxClick={(event) => {
          if (event.button === 1 && isTargetInCurrentTarget(event)) {
            event.preventDefault();
            handleOpen(uri, event);
          }
        }}
      >
        <ArtifactCardHoverWrapper
          hoverCard={MatchedUrlArtifact?.hoverCard}
          targetUrl={targetUrl}
          openUrlInBrowserPane={openUrlInBrowserPane}
          openUrlInSystemBrowser={openUrlInSystemBrowser}
          resolveLinkOpenTarget={resolveLinkOpenTarget}
          invalidatePendingBookmarkOpen={invalidatePendingBookmarkOpen}
        >
          <div
            data-testid="artifact-card-header"
            className="flex flex-col gap-1 items-start w-full"
          >
            <FileLinkPill
              fileUri={uri}
              iconOverride={artifactSnapshots}
              interactive={!MatchedUrlArtifact?.hoverCard}
              className="-translate-x-px flex gap-1 select-none pointer-events-none text-left"
            >
              {label}
            </FileLinkPill>
            {subtitle && <span className="text-secondary-foreground line-clamp-3">{subtitle}</span>}
          </div>
        </ArtifactCardHoverWrapper>
        {(showProceed ||
          targetUrl ||
          (!targetUrl && !isBookmarkCard && openArtifactInNewWindow)) && (
          <div
            className="flex gap-2 mt-1 items-center"
            draggable={isBookmarkCard || undefined}
            onDragStartCapture={isBookmarkCard ? preventAndStopEvent : undefined}
            onContextMenu={(event) => {
              event.stopPropagation();
            }}
            onClick={(event) => {
              event.stopPropagation();
            }}
            onAuxClick={(event) => {
              event.stopPropagation();
            }}
          >
            {showProceed && (
              <Button
                variant="primary"
                size="sm"
                onClick={(event) => {
                  event.stopPropagation();
                  handleProceed(uri);
                }}
                className="proceed-button"
              >
                Proceed
                {isSingleFeedbackRequest && proceedKeybindingLabel && (
                  <span className="ml-0.5 text-sm opacity-50">{proceedKeybindingLabel}</span>
                )}
              </Button>
            )}
            {!targetUrl && !isBookmarkCard && openArtifactInNewWindow && handleOpenInNewWindow && (
              <SplitActionButton
                mainContent="Open"
                size="sm"
                variant="secondary"
                side="bottom"
                align="start"
                data-testid="artifact-card-split-button"
                open={open}
                onOpenChange={handleOpenChange}
                onMainClick={(event) => {
                  event.stopPropagation();
                  handleOpen(uri, event);
                }}
                onMainAuxClick={(event) => {
                  if (event.button === 1) {
                    event.preventDefault();
                    event.stopPropagation();
                    handleOpen(uri, event);
                  }
                }}
                actions={[
                  {
                    key: "new_window",
                    label: "Open in New Window",
                    testId: "open-in-new-window-action",
                    onSelect: () => {
                      handleOpenInNewWindow(uri);
                    },
                  },
                ]}
              />
            )}
            {targetUrl &&
              (canPreview ? (
                <ArtifactCardUrlSplitButton
                  targetUrl={targetUrl}
                  livePreviewFirst={livePreviewFirst}
                  open={open}
                  onOpenChange={handleOpenChange}
                  openUrlInBrowserPane={openUrlInBrowserPane}
                  openUrlInSystemBrowser={openUrlInSystemBrowser}
                  onInvalidatePendingOpen={invalidatePendingBookmarkOpen}
                />
              ) : (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={(event) => {
                    event.stopPropagation();
                    invalidatePendingBookmarkOpen?.();
                    openUrlInSystemBrowser(targetUrl);
                  }}
                  onAuxClick={(event) => {
                    if (event.button === 1) {
                      event.preventDefault();
                      event.stopPropagation();
                      invalidatePendingBookmarkOpen?.();
                      openUrlInSystemBrowser(targetUrl);
                    }
                  }}
                >
                  Open
                </Button>
              ))}
          </div>
        )}
      </div>
    </ArtifactCardLinkWrapper>
  );
}
function BubbleArtifactCard({
  uri: uri,
  state: {
    artifactSnapshots: artifactSnapshots,
    getCardState: getCardState,
    proceedKeybindingLabel: proceedKeybindingLabel,
    handleOpen: handleOpen,
    handleProceed: handleProceed,
    openFileInStepHandler: openFileInStepHandler,
    linkOpenPolicy: {
      resolveLinkOpenTarget: resolveLinkOpenTarget,
      canOpenUrlInPreview: canOpenUrlInPreview,
      openUrlInBrowserPane: openUrlInBrowserPane,
    },
    openUrlInSystemBrowser: openUrlInSystemBrowser,
  },
}) {
  var {
      showProceed: showProceed,
      subtitle: subtitle,
      isSingleFeedbackRequest: isSingleFeedbackRequest,
    } = getCardState(uri),
    [open, handleOpenChange] = React.useState(false);
  getCardState = useArtifactCardTarget({
    uri: uri,
    artifactSnapshots: artifactSnapshots,
    canOpenUrlInPreview: canOpenUrlInPreview,
    resolveLinkOpenTarget: resolveLinkOpenTarget,
  });
  var targetUrl = getCardState.targetUrl;
  resolveLinkOpenTarget = getCardState.canPreview;
  canOpenUrlInPreview = getCardState.livePreviewFirst;
  var UrlLogo = getCardState.UrlLogo,
    MatchedUrlArtifact = getCardState.matchedUrlArtifact,
    invalidatePendingBookmarkOpen = getCardState.invalidatePendingBookmarkOpen,
    artifactRef = createArtifactRef(uri);
  artifactSnapshots = findArtifactSnapshot(artifactSnapshots, uri);
  artifactSnapshots =
    (artifactSnapshots?.payload?.case === "urlArtifactPayload"
      ? artifactSnapshots.payload.value.title
      : undefined) ||
    artifactRef.displayName ||
    "Artifact";
  var displaySubtitle = subtitle || (targetUrl ? getUrlHostname(targetUrl) : undefined),
    handleClick = (event) => {
      event.stopPropagation();
      if (targetUrl) {
        invalidatePendingBookmarkOpen?.();
        openUrlInSystemBrowser(targetUrl);
      } else {
        handleOpen(uri, event);
      }
    },
    createMiddleClickHandler = (handler) => (event) => {
      if (event.button === 1) {
        event.preventDefault();
        handler(event);
      }
    };
  return (
    <ArtifactCardLinkWrapper
      uri={uri}
      target={getCardState}
      openUrlInBrowserPane={openUrlInBrowserPane}
      openUrlInSystemBrowser={openUrlInSystemBrowser}
      openFileInStepHandler={openFileInStepHandler}
      asChild
    >
      <div
        data-testid="bubble-artifact-card"
        className="w-full max-w-[90%] bg-muted rounded-[20px] px-3.5 py-2.5 flex items-center gap-3 select-none cursor-pointer transition-colors hover:bg-muted/80 self-start"
        onClick={(event) => handleOpen(uri, event)}
        onAuxClick={createMiddleClickHandler((event) => handleOpen(uri, event))}
        onContextMenu={() => {
          handleOpenChange(false);
        }}
      >
        <div className="shrink-0 flex items-center justify-center">
          {MatchedUrlArtifact && targetUrl ? (
            <MatchedUrlArtifact.statusIcon url={targetUrl} size={24} className="w-6 h-6 shrink-0" />
          ) : UrlLogo ? (
            React.createElement(UrlLogo, {
              size: 24,
              className: "w-6 h-6 shrink-0",
            })
          ) : (
            <SymbolIcon
              name={getArtifactIconName(parseUri(artifactRef.sourceUri))}
              size={24}
              className="w-6 h-6 shrink-0 text-foreground"
            />
          )}
        </div>
        <div className="flex flex-col min-w-0 flex-1 justify-center">
          <span className="text-foreground font-medium text-base truncate">
            {artifactSnapshots}
          </span>
          {displaySubtitle && (
            <span className="text-muted-foreground text-base line-clamp-1">{displaySubtitle}</span>
          )}
        </div>
        <div
          className="shrink-0 flex items-center gap-2"
          onClick={(event) => event.stopPropagation()}
          onAuxClick={(event) => event.stopPropagation()}
          onContextMenu={(event) => event.stopPropagation()}
        >
          {showProceed && (
            <Button
              variant="primary"
              size="sm"
              onClick={(event) => {
                event.stopPropagation();
                handleProceed(uri);
              }}
              className="proceed-button"
            >
              Proceed
              {isSingleFeedbackRequest && proceedKeybindingLabel && (
                <span className="ml-0.5 text-sm opacity-50">{proceedKeybindingLabel}</span>
              )}
            </Button>
          )}
          {targetUrl && resolveLinkOpenTarget ? (
            <ArtifactCardUrlSplitButton
              targetUrl={targetUrl}
              livePreviewFirst={canOpenUrlInPreview}
              artifactTitle={artifactSnapshots}
              open={open}
              onOpenChange={handleOpenChange}
              openUrlInBrowserPane={openUrlInBrowserPane}
              openUrlInSystemBrowser={openUrlInSystemBrowser}
              onInvalidatePendingOpen={invalidatePendingBookmarkOpen}
            />
          ) : (
            <Button
              variant="secondary"
              size="sm"
              aria-label={`Open ${artifactSnapshots}`}
              onClick={handleClick}
              onAuxClick={createMiddleClickHandler(handleClick)}
            >
              Open
            </Button>
          )}
        </div>
      </div>
    </ArtifactCardLinkWrapper>
  );
}
function prefixReservedOptionId(optionId) {
  return RESERVED_CARD_DECISION_IDS.has(optionId) ? `opt:${optionId}` : optionId;
}
function isPlainObject5(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function getEitherProperty(obj, primaryKey, fallbackKey) {
  return obj[primaryKey] !== undefined ? obj[primaryKey] : obj[fallbackKey];
}
function getNonEmptyStringField(obj, primaryKey, fallbackKey) {
  obj = getEitherProperty(obj, primaryKey, fallbackKey);
  if (typeof obj === "string") {
    obj = obj.trim();
    return obj.length > 0 ? obj : undefined;
  }
}
function getOptionalBoolean(obj, primaryKey, fallbackKey) {
  obj = getEitherProperty(obj, primaryKey, fallbackKey);
  return typeof obj === "boolean" ? obj : undefined;
}
function parseJsonIfString(value) {
  if (typeof value !== "string") return value;
  if ((value = value.trim()))
    try {
      return JSON.parse(value);
    } catch {}
}
function getSendMessageToUserArgs(step) {
  if (step.step.case === "generic" && step.metadata?.toolCall?.name === "send_message_to_user") {
    var parseArgsJson = (argumentsJson) => {
        if (argumentsJson)
          try {
            let parsed = JSON.parse(argumentsJson);
            return isPlainObject5(parsed) ? parsed : undefined;
          } catch {}
      },
      toolCallArgs = parseArgsJson(step.metadata?.toolCall?.argumentsJson),
      args = step.step.value.args,
      hasStepArgs = !!(args && Object.keys(args).length > 0);
    step = parseArgsJson(step.metadata?.modifiedToolCall?.argumentsJson);
    if (toolCallArgs || hasStepArgs || step)
      return {
        ...(toolCallArgs ?? {}),
        ...(hasStepArgs ? args : {}),
        ...(step ?? {}),
      };
  }
}
function parseInlineCardQuestions(rawQuestions) {
  if (Array.isArray(rawQuestions) && !(rawQuestions.length < 1 || rawQuestions.length > 5)) {
    var questions = [];
    for (let d = 0; d < rawQuestions.length; d++) {
      let rawQuestion = rawQuestions[d];
      if (!isPlainObject5(rawQuestion)) return;
      let question = getNonEmptyStringField(rawQuestion, "Question", "question");
      if (!question) return;
      var id = getEitherProperty(rawQuestion, "Options", "options");
      if (!Array.isArray(id) || id.length < 2 || id.length > 6) return;
      let options = [],
        set = new Set();
      for (let l = 0; l < id.length; l++) {
        let rawOption = id[l];
        if (!isPlainObject5(rawOption)) return;
        let label = getNonEmptyStringField(rawOption, "Label", "label");
        if (!label) return;
        let id2 = prefixReservedOptionId(
          getNonEmptyStringField(rawOption, "Id", "id") ?? String(l + 1)
        );
        if (set.has(id2)) return;
        set.add(id2);
        let description = getNonEmptyStringField(rawOption, "Description", "description");
        options.push({
          id: id2,
          label: label,
          ...(description
            ? {
                description: description,
              }
            : {}),
          ...(getOptionalBoolean(rawOption, "Recommended", "recommended")
            ? {
                recommended: true,
              }
            : {}),
        });
      }
      id = getNonEmptyStringField(rawQuestion, "Id", "id") ?? `q${d}`;
      questions.push({
        id: id,
        question: question,
        multiSelect: getOptionalBoolean(rawQuestion, "MultiSelect", "multiSelect") ?? false,
        options: options,
      });
    }
    return questions;
  }
}
function parseApprovalCardOptions(rawOptions) {
  if (rawOptions === undefined || rawOptions === null) return DEFAULT_APPROVAL_CARD_OPTIONS;
  if (Array.isArray(rawOptions) && !(rawOptions.length < 2 || rawOptions.length > 4)) {
    var options = [],
      set = new Set();
    for (let l = 0; l < rawOptions.length; l++) {
      var rawOption = rawOptions[l];
      if (!isPlainObject5(rawOption)) return;
      var rawId = getNonEmptyStringField(rawOption, "Id", "id");
      let label = getNonEmptyStringField(rawOption, "Label", "label");
      if (!rawId || !label) return;
      let id = prefixReservedOptionId(rawId);
      if (set.has(id)) return;
      set.add(id);
      let description = getNonEmptyStringField(rawOption, "Description", "description");
      var style = getNonEmptyStringField(rawOption, "Style", "style");
      let optionalBoolean = getOptionalBoolean(rawOption, "Recommended", "recommended");
      rawOption = options;
      var push = rawOption.push;
      a: {
        var optionId = rawId;
        rawId = l;
        if (style === "primary" || style === "secondary" || style === "danger") break a;
        style = optionId.toLowerCase();
        style =
          style === "deny" || style === "reject" || style === "cancel" || style === "discard"
            ? "danger"
            : rawId === 0 || style === "approve" || style === "allow"
              ? "primary"
              : "secondary";
      }
      push.call(rawOption, {
        id: id,
        label: label,
        ...(description
          ? {
              description: description,
            }
          : {}),
        style: style,
        ...(optionalBoolean
          ? {
              recommended: true,
            }
          : {}),
      });
    }
    return options;
  }
}
function parseInlineCardSpec(cardSpec) {
  cardSpec = parseJsonIfString(getEitherProperty(cardSpec, "Card", "card"));
  if (isPlainObject5(cardSpec)) {
    var questions = getNonEmptyStringField(cardSpec, "Kind", "kind")?.toLowerCase();
    if (questions === "question" || questions === "approval") {
      var id = getNonEmptyStringField(cardSpec, "Id", "id"),
        context = getNonEmptyStringField(cardSpec, "Context", "context"),
        workerId = getNonEmptyStringField(cardSpec, "WorkerId", "workerId"),
        supersedes = getNonEmptyStringField(cardSpec, "Supersedes", "supersedes"),
        freeformPlaceholder = getNonEmptyStringField(
          cardSpec,
          "FreeformPlaceholder",
          "freeformPlaceholder"
        ),
        allowFreeform = getOptionalBoolean(cardSpec, "AllowFreeform", "allowFreeform") ?? true,
        title = getEitherProperty(cardSpec, "ExpiresAfterSeconds", "expiresAfterSeconds"),
        expiresAfterSeconds = 0;
      if (typeof title === "number" && Number.isFinite(title)) {
        if (title < 0) return;
        expiresAfterSeconds = Math.floor(title);
      }
      if (questions === "question") {
        questions = parseInlineCardQuestions(getEitherProperty(cardSpec, "Questions", "questions"));
        if (!questions) return;
        title = getNonEmptyStringField(cardSpec, "Title", "title") ?? questions[0].question;
        return {
          ...(id
            ? {
                id: id,
              }
            : {}),
          kind: "question",
          title: title,
          ...(context
            ? {
                context: context,
              }
            : {}),
          ...(workerId
            ? {
                workerId: workerId,
              }
            : {}),
          allowSkip: getOptionalBoolean(cardSpec, "AllowSkip", "allowSkip") ?? true,
          allowFreeform: allowFreeform,
          ...(freeformPlaceholder
            ? {
                freeformPlaceholder: freeformPlaceholder,
              }
            : {}),
          ...(supersedes
            ? {
                supersedes: supersedes,
              }
            : {}),
          questions: questions,
          expiresAfterSeconds: expiresAfterSeconds,
        };
      }
      if ((questions = getNonEmptyStringField(cardSpec, "Title", "title")))
        if ((title = parseApprovalCardOptions(getEitherProperty(cardSpec, "Options", "options")))) {
          var label = getEitherProperty(cardSpec, "Details", "details");
          if (label !== undefined && label !== null && Array.isArray(label)) {
            var risk = [];
            for (details of label.slice(0, 6)) {
              if (!isPlainObject5(details)) continue;
              label = getNonEmptyStringField(details, "Label", "label");
              let value = getNonEmptyStringField(details, "Value", "value");
              if (label && value) {
                risk.push({
                  label: label,
                  value: value,
                });
              }
            }
            var details = risk.length > 0 ? risk : undefined;
          } else details = undefined;
          risk = getNonEmptyStringField(cardSpec, "Risk", "risk");
          return {
            ...(id
              ? {
                  id: id,
                }
              : {}),
            kind: "approval",
            title: questions,
            ...(context
              ? {
                  context: context,
                }
              : {}),
            ...(workerId
              ? {
                  workerId: workerId,
                }
              : {}),
            allowSkip: getOptionalBoolean(cardSpec, "AllowSkip", "allowSkip") ?? false,
            allowFreeform: allowFreeform,
            ...(freeformPlaceholder
              ? {
                  freeformPlaceholder: freeformPlaceholder,
                }
              : {}),
            ...(supersedes
              ? {
                  supersedes: supersedes,
                }
              : {}),
            ...(details
              ? {
                  details: details,
                }
              : {}),
            ...(risk
              ? {
                  risk: risk,
                }
              : {}),
            options: title,
            expiresAfterSeconds: expiresAfterSeconds,
          };
        }
    }
  }
}
function buildInlineCardKey(card, step, ordinal) {
  var toolCallId = step.metadata?.toolCall?.id?.trim();
  step = getSourceStepIndex(step.metadata);
  ordinal = `step-${step >= 0 ? step : ordinal}`;
  return card.id && toolCallId
    ? `${card.id}@${toolCallId}`
    : card.id
      ? `${card.id}@${ordinal}`
      : toolCallId
        ? toolCallId
        : ordinal;
}
function getStepInlineCardData(step) {
  var card = inlineCardStepCache.get(step);
  if (!card) {
    var args = getSendMessageToUserArgs(step);
    card = args ? parseInlineCardSpec(args) : undefined;
    if (args) {
      var rawResolveIds = parseJsonIfString(
        getEitherProperty(args, "ResolveCardIds", "resolveCardIds")
      );
      if (Array.isArray(rawResolveIds)) {
        args = [];
        for (resolveIds of rawResolveIds) {
          if (typeof resolveIds === "string" && (rawResolveIds = resolveIds.trim()))
            args.push(rawResolveIds);
        }
        var resolveIds = args;
      } else resolveIds = [];
    } else resolveIds = [];
    card = {
      card: card,
      resolveIds: resolveIds,
    };
    inlineCardStepCache.set(step, card);
  }
  return card;
}
function decodePendingUserInputStep(message) {
  if (!decodedUserInputCache.has(message)) {
    let userInput;
    if (message.payload.case === "stepPayload")
      try {
        let decodedStep = fromBinary(geminiCoderTrajectoryPb.StepSchema, message.payload.value);
        if (decodedStep.step.case === "userInput") {
          userInput = decodedStep.step.value;
        }
      } catch {
        userInput = undefined;
      }
    decodedUserInputCache.set(message, userInput);
  }
  return decodedUserInputCache.get(message);
}
function extractUserInputText(userInput) {
  var textParts = [];
  for (let item of userInput.items) {
    if (item.chunk.case === "text") textParts.push(item.chunk.value);
  }
  return textParts.join("").trim();
}
function formatInlineCardAnswerSummary(userText, decision, card) {
  if (decision === "skip") return "Skipped";
  if (card.kind === "approval") {
    let matchedOption = card.options?.find((option) => option.id === decision),
      label = matchedOption?.label ?? decision;
    var prefix = `${label}: ${card.title} \u2014 `;
    if (userText.startsWith(prefix) && (prefix = userText.slice(prefix.length).trim()))
      return `${label} \u00b7 ${prefix}`;
    if (userText === `${label}: ${card.title}` || matchedOption) return label;
  }
  card = `Re: ${card.title} \u2014 `;
  if (userText.startsWith(card) && (card = userText.slice(card.length).trim())) return card;
  card = userText.lastIndexOf(" \u2014 ");
  return card >= 0 && (card = userText.slice(card + 3).trim())
    ? card
    : userText
      ? userText.length > 80
        ? `${userText.slice(0, 77)}...`
        : userText
      : decision === "resolved"
        ? "Resolved in chat"
        : "Answered";
}
function parseInlineCardReplyTags(tags) {
  var cardKey, decision;
  for (let tag of tags)
    if (tag.startsWith("card_reply:")) {
      if ((tags = tag.slice(11).trim())) cardKey = tags;
    } else if (tag.startsWith("card_decision:")) {
      if ((tags = tag.slice(14).trim())) decision = tags;
    } else if (
      tag.startsWith("card_surface:") &&
      ((tags = tag.slice(13).trim()), tags === "chat" || tags === "dashboard")
    )
      var surface = tags;
  if (cardKey)
    return {
      cardKey: cardKey,
      decision: decision ?? "answer",
      surface: surface,
    };
}
function matchesInlineCardId(targetId, cardKey, rawId) {
  return targetId === cardKey || (rawId !== undefined && targetId === rawId);
}
function resolveInlineCardInstances(stepsInSlice, options) {
  var nowMs = options?.nowMs ?? Date.now(),
    isTerminal = options?.isTerminal ?? false,
    pendingAgentMessages = options?.pendingAgentMessages,
    sessionAnswers = options?.sessionAnswers,
    getSendMessageErrorInfo = options?.getSendMessageErrorInfo;
  options = [];
  var replies = [],
    resolutions = [],
    supersessions = [];
  for (var ordinal = 0; ordinal < stepsInSlice.length; ordinal++) {
    var step = stepsInSlice[ordinal],
      replyStepIndex = getSourceStepIndex(step.metadata);
    replyStepIndex = replyStepIndex >= 0 ? replyStepIndex : ordinal;
    if (step.step.case === "userInput") {
      var cardKey = parseInlineCardReplyTags(step.step.value.tags);
      if (cardKey && !getSendMessageErrorInfo?.(replyStepIndex)) {
        replies.push({
          ordinal: ordinal,
          cardKey: cardKey.cardKey,
          decision: cardKey.decision,
          userText: extractUserInputText(step.step.value),
          replyStepIndex: replyStepIndex,
          surface: cardKey.surface,
        });
      }
    } else if (
      step.step.case === "generic" &&
      step.metadata?.toolCall?.name === "send_message_to_user" &&
      (step.status === cortexPb.CortexStepStatus.DONE ||
        step.status === cortexPb.CortexStepStatus.CLEARED)
    ) {
      let { card: card, resolveIds: resolveIds } = getStepInlineCardData(step);
      if (resolveIds.length > 0) {
        resolutions.push({
          ordinal: ordinal,
          targetIds: resolveIds,
        });
      }
      if (card) {
        cardKey = buildInlineCardKey(card, step, ordinal);
        options.push({
          ordinal: ordinal,
          cardKey: cardKey,
          rawId: card.id,
          stepIndex: replyStepIndex,
          step: step,
          createdAtMs: step.metadata?.createdAt
            ? timestampDate(step.metadata.createdAt).getTime()
            : undefined,
          card: card,
        });
        if (card.supersedes) {
          supersessions.push({
            ordinal: ordinal,
            targetId: card.supersedes,
            byCardKey: cardKey,
          });
        }
      }
    }
  }
  if (options.length === 0) return [];
  if (pendingAgentMessages && pendingAgentMessages.length > 0)
    for (
      getSendMessageErrorInfo = 0;
      getSendMessageErrorInfo < pendingAgentMessages.length;
      getSendMessageErrorInfo++
    ) {
      ordinal = decodePendingUserInputStep(pendingAgentMessages[getSendMessageErrorInfo]);
      if (!ordinal) continue;
      if ((step = parseInlineCardReplyTags(ordinal.tags))) {
        replies.push({
          ordinal: stepsInSlice.length + getSendMessageErrorInfo,
          cardKey: step.cardKey,
          decision: step.decision,
          userText: extractUserInputText(ordinal),
          surface: step.surface,
        });
      }
    }
  return options.map((item) => {
    var answer = replies.find(
      (item2) => item2.ordinal > item.ordinal && item2.cardKey === item.cardKey
    );
    if (answer)
      return {
        cardKey: item.cardKey,
        ...(item.rawId
          ? {
              rawId: item.rawId,
            }
          : {}),
        stepIndex: item.stepIndex,
        step: item.step,
        ...(item.createdAtMs !== undefined
          ? {
              createdAtMs: item.createdAtMs,
            }
          : {}),
        card: item.card,
        state: answer.decision === "skip" ? "superseded" : "answered",
        answer: {
          cardKey: item.cardKey,
          decision: answer.decision,
          summary: formatInlineCardAnswerSummary(answer.userText, answer.decision, item.card),
          ...(answer.replyStepIndex !== undefined
            ? {
                replyStepIndex: answer.replyStepIndex,
              }
            : {}),
          ...(answer.surface
            ? {
                surface: answer.surface,
              }
            : {}),
        },
      };
    if ((answer = sessionAnswers?.[item.cardKey]))
      return {
        cardKey: item.cardKey,
        ...(item.rawId
          ? {
              rawId: item.rawId,
            }
          : {}),
        stepIndex: item.stepIndex,
        step: item.step,
        ...(item.createdAtMs !== undefined
          ? {
              createdAtMs: item.createdAtMs,
            }
          : {}),
        card: item.card,
        state: answer.decision === "skip" ? "superseded" : "answered",
        answer: answer,
      };
    if (
      (answer = supersessions.find(
        (item2) =>
          item2.ordinal > item.ordinal &&
          matchesInlineCardId(item2.targetId, item.cardKey, item.rawId)
      ))
    )
      return {
        cardKey: item.cardKey,
        ...(item.rawId
          ? {
              rawId: item.rawId,
            }
          : {}),
        stepIndex: item.stepIndex,
        step: item.step,
        ...(item.createdAtMs !== undefined
          ? {
              createdAtMs: item.createdAtMs,
            }
          : {}),
        card: item.card,
        state: "superseded",
        supersededByCardKey: answer.byCardKey,
      };
    if (
      resolutions.find(
        (item2) =>
          item2.ordinal > item.ordinal &&
          item2.targetIds.some((targetId) =>
            matchesInlineCardId(targetId, item.cardKey, item.rawId)
          )
      )
    )
      return {
        cardKey: item.cardKey,
        ...(item.rawId
          ? {
              rawId: item.rawId,
            }
          : {}),
        stepIndex: item.stepIndex,
        step: item.step,
        ...(item.createdAtMs !== undefined
          ? {
              createdAtMs: item.createdAtMs,
            }
          : {}),
        card: item.card,
        state: "answered",
        answer: {
          cardKey: item.cardKey,
          decision: "resolved",
          summary: "Resolved in chat",
        },
      };
    if (item.step.status === cortexPb.CortexStepStatus.CLEARED)
      return {
        cardKey: item.cardKey,
        ...(item.rawId
          ? {
              rawId: item.rawId,
            }
          : {}),
        stepIndex: item.stepIndex,
        step: item.step,
        ...(item.createdAtMs !== undefined
          ? {
              createdAtMs: item.createdAtMs,
            }
          : {}),
        card: item.card,
        state: "superseded",
      };
    if (item.card.expiresAfterSeconds > 0) {
      answer =
        item.createdAtMs !== undefined
          ? item.createdAtMs + item.card.expiresAfterSeconds * 1e3
          : undefined;
      if (isTerminal || (answer !== undefined && nowMs >= answer))
        return {
          cardKey: item.cardKey,
          ...(item.rawId
            ? {
                rawId: item.rawId,
              }
            : {}),
          stepIndex: item.stepIndex,
          step: item.step,
          ...(item.createdAtMs !== undefined
            ? {
                createdAtMs: item.createdAtMs,
              }
            : {}),
          card: item.card,
          state: "expired",
        };
    } else if (isTerminal)
      return {
        cardKey: item.cardKey,
        ...(item.rawId
          ? {
              rawId: item.rawId,
            }
          : {}),
        stepIndex: item.stepIndex,
        step: item.step,
        ...(item.createdAtMs !== undefined
          ? {
              createdAtMs: item.createdAtMs,
            }
          : {}),
        card: item.card,
        state: "expired",
      };
    return {
      cardKey: item.cardKey,
      ...(item.rawId
        ? {
            rawId: item.rawId,
          }
        : {}),
      stepIndex: item.stepIndex,
      step: item.step,
      ...(item.createdAtMs !== undefined
        ? {
            createdAtMs: item.createdAtMs,
          }
        : {}),
      card: item.card,
      state: "pending",
    };
  });
}
function getSendMessageToUserText(step) {
  if (step.step.case === "generic" && step.metadata?.toolCall?.name === "send_message_to_user") {
    var extractMessageFromJson = (argumentsJson) => {
        if (argumentsJson)
          try {
            let parsedArgs = JSON.parse(argumentsJson),
              Message = parsedArgs.Message ?? parsedArgs.message;
            return typeof Message === "string" ? Message : undefined;
          } catch {}
      },
      messageText = extractMessageFromJson(step.metadata?.modifiedToolCall?.argumentsJson);
    if (messageText !== undefined) return messageText;
    messageText = step.step.value.args;
    messageText = messageText?.Message ?? messageText?.message;
    return typeof messageText === "string"
      ? messageText
      : extractMessageFromJson(step.metadata?.toolCall?.argumentsJson);
  }
}
function extractVisibleChatItem(step, keepSubagentSteps) {
  if (step.step.case === "generic" && step.metadata?.toolCall?.name === "send_message_to_user") {
    if (
      step.status === cortexPb.CortexStepStatus.DONE ||
      step.status === cortexPb.CortexStepStatus.CLEARED
    )
      if (
        ((keepSubagentSteps = getSendMessageToUserText(step)) &&
          keepSubagentSteps.trim().length > 0) ||
        getStepInlineCardData(step).card !== undefined
      )
        return {
          kind: "text",
          step: step,
          text: keepSubagentSteps ?? "",
        };
  } else if (step.step.case === "errorMessage") {
    if (step.step.value?.shouldShowUser)
      return {
        kind: "error",
        step: step,
      };
  } else {
    if (isMediaStep(step))
      return {
        kind: "image",
        step: step,
      };
    if (keepSubagentSteps && isInvokeSubagentStep(step))
      return {
        kind: "subagent",
        step: step,
      };
  }
}
function extractVisibleChatItems(steps, options) {
  options = !!options?.keepSubagentSteps;
  var visibleItems = [];
  for (let step of steps) {
    if ((steps = extractVisibleChatItem(step, options))) visibleItems.push(steps);
  }
  return visibleItems;
}
export function hasVisibleChatMessages(roundsCompleted, options) {
  var keepSubagentSteps = !!options?.keepSubagentSteps;
  for (let step of roundsCompleted) {
    if (step.step.case === "userInput") {
      if (!options?.isHiddenUserStep?.(step)) return true;
      continue;
    }
    roundsCompleted = extractVisibleChatItem(step, keepSubagentSteps);
    if (
      roundsCompleted !== undefined &&
      (roundsCompleted.kind !== "subagent" ||
        !options?.isSubagentRendered ||
        options.isSubagentRendered(roundsCompleted.step))
    )
      return true;
  }
  return false;
}
function getStepCreatedAt(step) {
  if ((step = step?.metadata?.createdAt)) return timestampDate(step);
}
function shouldShowDateSeparator(date, prevDate) {
  return date
    ? prevDate && isSameDay(date, prevDate)
      ? Math.abs(differenceInMinutes(date, prevDate)) >= 15
      : true
    : false;
}
function getOptionLetterLabel(index) {
  return OPTION_LETTER_LABELS[index] ?? String(index + 1);
}
function useInlineCardAnswers(cascadeId) {
  var store = React.useContext(ReactReduxContext)?.store,
    subscribe = React.useCallback(
      (listener) => (store ? store.subscribe(listener) : () => {}),
      [store]
    ),
    getSnapshot = React.useCallback(
      () =>
        cascadeId && store
          ? (store.getState().inlineCards?.answersByCascade[cascadeId] ?? EMPTY_INLINE_CARD_ANSWERS)
          : EMPTY_INLINE_CARD_ANSWERS,
      [cascadeId, store]
    );
  return React.useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
function useInlineCardError(cascadeId, cardKey) {
  var store = React.useContext(ReactReduxContext)?.store,
    subscribe = React.useCallback(
      (listener) => (store ? store.subscribe(listener) : () => {}),
      [store]
    ),
    getSnapshot = React.useCallback(
      () =>
        cascadeId && store
          ? (store.getState().inlineCards?.errorsByCascade[cascadeId]?.[cardKey] ?? null)
          : null,
      [cascadeId, cardKey, store]
    );
  return React.useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
function useInlineCardActions() {
  var store = React.useContext(ReactReduxContext)?.store,
    recordAnswer = React.useCallback(
      (cascadeId, answer) => {
        store?.dispatch(
          recordInlineCardAnswer({
            cascadeId: cascadeId,
            answer: answer,
          })
        );
      },
      [store]
    ),
    clearAnswer = React.useCallback(
      (cascadeId, cardKey) => {
        store?.dispatch(
          clearInlineCardAnswer({
            cascadeId: cascadeId,
            cardKey: cardKey,
          })
        );
      },
      [store]
    ),
    setError = React.useCallback(
      (cascadeId, cardKey, error) => {
        store?.dispatch(
          setInlineCardError({
            cascadeId: cascadeId,
            cardKey: cardKey,
            error: error,
          })
        );
      },
      [store]
    ),
    clearError = React.useCallback(
      (cascadeId, cardKey) => {
        store?.dispatch(
          clearInlineCardError({
            cascadeId: cascadeId,
            cardKey: cardKey,
          })
        );
      },
      [store]
    );
  return React.useMemo(
    () => ({
      recordAnswer: recordAnswer,
      clearAnswer: clearAnswer,
      setError: setError,
      clearError: clearError,
    }),
    [recordAnswer, clearAnswer, setError, clearError]
  );
}
function formatQuestionCardReply(replyText, response) {
  var questions = replyText.questions ?? [],
    decision = [],
    summary = [];
  for (let question of questions) {
    var answer = response.answersByQuestionId[question.id];
    if (!answer) continue;
    var labels = [];
    for (let optionId of answer.selectedOptionIds) {
      let matchedOption = question.options.find((option) => option.id === optionId);
      if (matchedOption) {
        labels.push(matchedOption.label);
      }
    }
    if ((answer = answer.writeInText?.trim())) {
      labels.push(answer);
    }
    if (labels.length === 0) continue;
    labels = labels.join(", ");
    if (questions.length > 1) {
      decision.push(`${question.question}: ${labels}`);
    } else {
      decision.push(labels);
    }
    summary.push(labels);
  }
  summary = summary.join(" \u00b7 ") || "Answered";
  replyText =
    decision.length > 0
      ? `Re: ${replyText.title} \u2014 ${decision.join("; ")}`
      : `Re: ${replyText.title}`;
  decision = "answer";
  if (questions.length === 1) {
    response = response.answersByQuestionId[questions[0].id];
    if (response?.writeInText?.trim() && response.selectedOptionIds.length === 0) {
      decision = "freeform";
    } else {
      if (response?.selectedOptionIds.length === 1) {
        decision = response.selectedOptionIds[0];
      } else {
        if (response && response.selectedOptionIds.length > 1) {
          decision = "multi";
        }
      }
    }
  }
  return {
    replyText: replyText,
    summary: summary,
    decision: decision,
  };
}
function formatApprovalCardReply(card, response) {
  var label =
      card.options?.find((option) => option.id === response.optionId)?.label ?? response.optionId,
    note = response.note?.trim();
  return {
    replyText: note ? `${label}: ${card.title} \u2014 ${note}` : `${label}: ${card.title}`,
    summary: note ? `${label} \u00b7 ${note}` : label,
  };
}
function useInlineCardSubmitHandlers(cascadeId, sendMessage) {
  var inlineCardActions = useInlineCardActions(),
    submitReply = React.useCallback(
      async (payload) => {
        let instance = payload.instance,
          replyText = payload.replyText,
          summary = payload.summary,
          decision = payload.decision,
          note = payload.note,
          surface = payload.surface,
          includeCardReplyTag = payload.includeCardReplyTag;
        if (!cascadeId) return false;
        let tags = includeCardReplyTag
          ? [
              `card_reply:${instance.cardKey}`,
              `card_kind:${instance.card.kind}`,
              `card_decision:${decision}`,
              `card_surface:${surface}`,
            ]
          : [`card_surface:${surface}`];
        inlineCardActions.clearError(cascadeId, instance.cardKey);
        if (includeCardReplyTag) {
          inlineCardActions.recordAnswer(cascadeId, {
            cardKey: instance.cardKey,
            decision: decision,
            summary: summary,
            ...(note
              ? {
                  note: note,
                }
              : {}),
            surface: surface,
          });
        }
        let sendResult;
        try {
          sendResult = await sendMessage({
            type: 1,
            source: "inlineCard",
            cascadeId: cascadeId,
            items: [
              create(codeiumCommonPb.TextOrScopeItemSchema, {
                chunk: {
                  case: "text",
                  value: replyText,
                },
              }),
            ],
            media: [],
            tags: tags,
          });
        } catch (error) {
          undefined;
          sendResult = {
            status: "failed",
            error: error,
          };
        } finally {
          if (includeCardReplyTag) {
            inlineCardActions.clearAnswer(cascadeId, instance.cardKey);
          }
        }
        if (sendResult.status === "sent") {
          announceToScreenReader(
            decision === "skip" ? `Skipped ${instance.card.title}` : `Sent response: ${summary}`
          );
          return true;
        }
        if (sendResult.status === "failed") {
          inlineCardActions.setError(
            cascadeId,
            instance.cardKey,
            `Failed to send response: ${formatErrorMessage(sendResult.error)}`
          );
        }
        return false;
      },
      [cascadeId, sendMessage, inlineCardActions]
    ),
    answerQuestion = React.useCallback(
      async (instance, response, surface) => {
        var {
          replyText: replyText,
          summary: summary,
          decision: decision,
        } = formatQuestionCardReply(instance.card, response);
        return submitReply({
          instance: instance,
          replyText: replyText,
          summary: summary,
          decision: decision,
          surface: surface,
          includeCardReplyTag: true,
        });
      },
      [submitReply]
    ),
    answerApproval = React.useCallback(
      async (instance, response, surface) => {
        var { replyText: replyText, summary: summary } = formatApprovalCardReply(
          instance.card,
          response
        );
        return submitReply({
          instance: instance,
          replyText: replyText,
          summary: summary,
          decision: response.optionId,
          note: response.note?.trim() || undefined,
          surface: surface,
          includeCardReplyTag: true,
        });
      },
      [submitReply]
    ),
    skipCard = React.useCallback(
      async (instance, surface) =>
        submitReply({
          instance: instance,
          replyText: `Skipped: ${instance.card.title}`,
          summary: "Skipped",
          decision: "skip",
          surface: surface,
          includeCardReplyTag: true,
        }),
      [submitReply]
    ),
    retryExpiredCard = React.useCallback(
      async (instance, surface) =>
        submitReply({
          instance: instance,
          replyText: `Please retry: ${instance.card.title}`,
          summary: "Retry requested",
          decision: "retry",
          surface: surface,
          includeCardReplyTag: false,
        }),
      [submitReply]
    );
  return React.useMemo(
    () => ({
      answerQuestion: answerQuestion,
      answerApproval: answerApproval,
      skipCard: skipCard,
      retryExpiredCard: retryExpiredCard,
    }),
    [answerQuestion, answerApproval, skipCard, retryExpiredCard]
  );
}
function formatRemainingTime(createdAtMs) {
  createdAtMs = Math.max(0, Math.ceil(createdAtMs));
  return createdAtMs >= 60 ? `${Math.ceil(createdAtMs / 60)}m left` : `${createdAtMs}s left`;
}
function formatTurnMinHeight(reservedOffsetPx) {
  return `calc(75cqh - ${reservedOffsetPx}px)`;
}
function isNonExplicitOrQuotedInput(userInput, metadata) {
  metadata = metadata?.source;
  return metadata !== undefined &&
    metadata !== cortexPb.CortexStepSource.UNSPECIFIED &&
    metadata !== cortexPb.CortexStepSource.USER_EXPLICIT
    ? true
    : !!userInput?.items.some(
        (item) => item.chunk.case === "item" && isTextBlockScopeWithLabel(item.chunk.value, "Quote")
      );
}
function useNewTurnScrollAnimation(totalStepsLength, lastStepType, forceScrollToBottom, options) {
  var containsLastStep = options?.containsLastStep ?? true,
    pendingMessagesCount = options?.pendingMessagesCount ?? 0,
    nextInvocationUserInputs = options?.nextInvocationUserInputs,
    length = nextInvocationUserInputs?.length ?? 0,
    latestPendingInput = nextInvocationUserInputs?.[length - 1],
    lastStep = options?.lastStep,
    sliceContainerRef = options?.sliceContainerRef,
    viewportRef = options?.viewportRef,
    reservedOffsetPx = options?.reservedOffsetPx,
    ref = React.useRef({
      totalStepsLength: totalStepsLength,
      lastStepType: lastStepType,
      containsLastStep: containsLastStep,
      pendingMessagesCount: pendingMessagesCount,
      nextInvocationCount: length,
      seenPendingMsgIds: new Set(
        containsLastStep ? nextInvocationUserInputs?.map((item) => item.msgId) : undefined
      ),
      pendingDequeueBalance: 0,
    }),
    ref2 = React.useRef(null);
  React.useLayoutEffect(() => {
    var prevState = ref.current,
      hasNewSteps = totalStepsLength > prevState.totalStepsLength,
      isUserInputStep = lastStepType === cortexPb.CortexStepType.USER_INPUT,
      shouldAnimateStep = hasNewSteps && isUserInputStep,
      pendingDequeueBalance =
        pendingMessagesCount >
        Math.max(0, prevState.pendingMessagesCount + Math.min(0, prevState.pendingDequeueBalance)),
      shouldAnimatePending =
        containsLastStep &&
        prevState.containsLastStep &&
        pendingDequeueBalance &&
        length > prevState.nextInvocationCount &&
        latestPendingInput !== undefined &&
        !prevState.seenPendingMsgIds.has(latestPendingInput.msgId);
    pendingDequeueBalance =
      prevState.pendingDequeueBalance +
      (prevState.pendingMessagesCount > 0 && pendingMessagesCount < prevState.pendingMessagesCount
        ? prevState.pendingMessagesCount - pendingMessagesCount
        : 0);
    if (
      totalStepsLength < prevState.totalStepsLength ||
      (hasNewSteps && !isUserInputStep && pendingDequeueBalance > 0) ||
      pendingMessagesCount > prevState.pendingMessagesCount ||
      shouldAnimatePending
    )
      pendingDequeueBalance = 0;
    if (
      (hasNewSteps =
        shouldAnimateStep &&
        (pendingDequeueBalance > 0 ||
          (prevState.pendingMessagesCount > 0 &&
            pendingMessagesCount <= prevState.pendingMessagesCount)))
    ) {
      --pendingDequeueBalance;
    }
    if (pendingMessagesCount === 0 && pendingDequeueBalance < 0) {
      pendingDequeueBalance = 0;
    }
    shouldAnimateStep =
      shouldAnimateStep &&
      containsLastStep &&
      !hasNewSteps &&
      !(
        lastStep &&
        isNonExplicitOrQuotedInput(
          lastStep.step.case === "userInput" ? lastStep.step.value : undefined,
          lastStep.metadata
        )
      );
    shouldAnimatePending =
      shouldAnimatePending &&
      !isNonExplicitOrQuotedInput(latestPendingInput.step, latestPendingInput.metadata);
    if (shouldAnimateStep || shouldAnimatePending) {
      ref2.current?.cancel();
      a: {
        shouldAnimateStep = sliceContainerRef?.current;
        hasNewSteps = viewportRef?.current;
        if (
          shouldAnimateStep &&
          hasNewSteps &&
          reservedOffsetPx !== undefined &&
          !prefersReducedMotion() &&
          ((isUserInputStep = shouldAnimateStep.querySelector('[data-turn-content="latest"]')),
          (shouldAnimateStep = isUserInputStep?.parentElement),
          isUserInputStep &&
            shouldAnimateStep?.style.minHeight &&
            typeof shouldAnimateStep.animate === "function" &&
            !shouldAnimateStep.closest(".no-animations"))
        ) {
          var availableHeight = Math.max(0, hasNewSteps.clientHeight - reservedOffsetPx);
          shouldAnimatePending = Math.max(
            0,
            Math.round(hasNewSteps.clientHeight * 0.75) - reservedOffsetPx
          );
          hasNewSteps =
            shouldAnimateStep.getBoundingClientRect().top - hasNewSteps.getBoundingClientRect().top;
          hasNewSteps = Math.max(
            isUserInputStep.offsetHeight,
            Math.min(shouldAnimatePending, availableHeight - hasNewSteps)
          );
          if (!(shouldAnimatePending - hasNewSteps <= 2)) {
            shouldAnimateStep = shouldAnimateStep.animate(
              [
                {
                  minHeight: `${hasNewSteps}px`,
                },
                {
                  minHeight: formatTurnMinHeight(reservedOffsetPx),
                },
              ],
              {
                duration: 400,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              }
            );
            break a;
          }
        }
        shouldAnimateStep = undefined;
      }
      ref2.current = shouldAnimateStep ?? null;
      forceScrollToBottom?.();
    }
    if (containsLastStep)
      if (pendingMessagesCount === 0 && length === 0) prevState.seenPendingMsgIds.clear();
      else if (nextInvocationUserInputs)
        for (let pendingInput of nextInvocationUserInputs)
          prevState.seenPendingMsgIds.add(pendingInput.msgId);
    ref.current = {
      totalStepsLength: totalStepsLength,
      lastStepType: lastStepType,
      containsLastStep: containsLastStep,
      pendingMessagesCount: pendingMessagesCount,
      nextInvocationCount: containsLastStep ? length : prevState.nextInvocationCount,
      seenPendingMsgIds: prevState.seenPendingMsgIds,
      pendingDequeueBalance: pendingDequeueBalance,
    };
  }, [
    totalStepsLength,
    lastStepType,
    forceScrollToBottom,
    containsLastStep,
    pendingMessagesCount,
    length,
    nextInvocationUserInputs,
    latestPendingInput,
    lastStep,
    sliceContainerRef,
    viewportRef,
    reservedOffsetPx,
  ]);
}
export function useOptimisticRemoveQueuedMessage() {
  var applyOptimisticRemoveQueuedMessage = useApplyOptimisticRemoveQueuedMessage(),
    resolveAgentMsgId = useResolveAgentMsgId(),
    cancelUnsentQueuedMessage = useOptimisticTrajectory().cancelUnsentQueuedMessage;
  return React.useCallback(
    (recipient, queuedMsgId, onResolved) => {
      var optimisticHandle = applyOptimisticRemoveQueuedMessage(recipient, queuedMsgId);
      if (optimisticHandle)
        return cancelUnsentQueuedMessage(queuedMsgId)
          ? onResolved(undefined, optimisticHandle)
          : resolveAgentMsgId(queuedMsgId).then(
              (result) => onResolved(result, optimisticHandle),
              () => {
                optimisticHandle.dispose();
              }
            );
    },
    [applyOptimisticRemoveQueuedMessage, resolveAgentMsgId, cancelUnsentQueuedMessage]
  );
}
export function useDeleteQueuedMessage(recipient, current) {
  var { deleteAgentMessage: deleteAgentMessage } = useAgentServiceContext(),
    recordError = useRecordError(),
    optimisticRemoveQueuedMessage = useOptimisticRemoveQueuedMessage(),
    ref = React.useRef(current);
  ref.current = current;
  current = React.useCallback(
    async (queuedMsgId) => {
      if (deleteAgentMessage && recipient) {
        await optimisticRemoveQueuedMessage(
          recipient,
          queuedMsgId,
          async (messageId, optimisticHandle) => {
            try {
              if (messageId) {
                await deleteAgentMessage({
                  messageId: messageId,
                  recipient: recipient,
                });
              }
              ref.current?.();
            } catch (error) {
              undefined;
              optimisticHandle.dispose();
              recordError(uiErrorIds.QUEUED_MESSAGE_DELETE_FAILED, error);
            }
          }
        );
      }
    },
    [deleteAgentMessage, recipient, optimisticRemoveQueuedMessage, recordError]
  );
  return deleteAgentMessage && recipient ? current : undefined;
}
function resolveRenderableStep(step) {
  if (
    step &&
    !step.taskDetails &&
    ((step = resolveTypedTrajectoryStep(step)),
    step.step.case !== undefined &&
      !isPlannerResponseError(step) &&
      ((getGenericStepRenderInfo(step)?.showOnError ?? false) || !getStepError(step)))
  )
    return step;
}
function isStepRenderedInChat(step, getStepRendererConfig, debugMode, verboseAgentChat) {
  if (!step.step.case) return false;
  getStepRendererConfig = getStepRendererConfig(step.step.case);
  return step.step.case === "plannerResponse" || getStepRendererConfig.isTool
    ? getStepRendererConfig.isRendered(
        step.step.case === "generic" && step.status === cortexPb.CortexStepStatus.RUNNING
          ? {
              ...step,
              status: cortexPb.CortexStepStatus.GENERATING,
            }
          : step,
        debugMode,
        verboseAgentChat
      )
    : false;
}
function isActiveThinkingStep(renderableStep) {
  if (renderableStep.step.case !== "plannerResponse") return false;
  renderableStep = renderableStep.step.value;
  var rawThinking = renderableStep.rawThinking,
    response = renderableStep.response,
    thinkingDuration = renderableStep.thinkingDuration;
  return !(!renderableStep.thinking && !rawThinking) && !response && !thinkingDuration;
}
function resolveStepIndexOrFallback(step, fallbackIndex) {
  step = getSourceStepIndex(step.metadata);
  return step >= 0 ? step : fallbackIndex;
}
function hasLaterPlannerOrToolStep(steps, stepIndex, getStepRendererConfig) {
  return steps.slice(stepIndex + 1).some((item) => {
    item = resolveRenderableStep(item);
    return (
      item?.step.case !== undefined &&
      (item.step.case === "plannerResponse" || getStepRendererConfig(item.step.case).isTool)
    );
  });
}
function announceNewAgentResponses(steps, current, getStepRendererConfig, options) {
  var announcedAny = false,
    lastPlannerResponseIdx = -1;
  for (let index = 0; index < steps.length; index++) {
    var step = steps[index];
    if (
      options.requireStepCompletion &&
      step?.status !== cortexPb.CortexStepStatus.DONE &&
      !hasLaterPlannerOrToolStep(steps, index, getStepRendererConfig)
    )
      continue;
    var renderableStep = resolveRenderableStep(step);
    step = options.bubbleChat
      ? renderableStep && step?.status === cortexPb.CortexStepStatus.DONE
        ? getSendMessageToUserText(renderableStep)?.trim()
        : undefined
      : renderableStep?.step.case === "plannerResponse"
        ? renderableStep.step.value.response?.trim()
        : undefined;
    if (!renderableStep || !step) continue;
    lastPlannerResponseIdx = index;
    renderableStep = resolveStepIndexOrFallback(renderableStep, index);
    if (!current.has(renderableStep)) {
      current.add(renderableStep);
      if (options.shouldAnnounce) {
        announceToScreenReader(step);
        announcedAny = true;
      }
    }
  }
  return {
    announcedAny: announcedAny,
    lastPlannerResponseIdx: lastPlannerResponseIdx,
  };
}
function getRunningStepAnnouncement(step) {
  var toolCallLabel = getToolCallLabel({
    toolAction: step.metadata?.toolAction,
    toolSummary: step.metadata?.toolSummary,
    isRunning: true,
  });
  if (toolCallLabel && !isBlankOrGenericCommand(toolCallLabel)) return toolCallLabel;
  var announcement;
  if (!(announcement = formatStepRenderTitle(getGenericStepRenderInfo(step))))
    a: {
      announcement = step.completedInteractions ?? [];
      for (let index = announcement.length - 1; index >= 0; index--) {
        let { request: request, response: response } = announcement[index],
          interaction = request?.interaction,
          interaction2 = response?.interaction;
        if (
          interaction2?.case === "permission" &&
          interaction2.value.allow &&
          interaction?.case === "permission" &&
          interaction.value.actionDescription
        ) {
          announcement = interaction.value.actionDescription;
          break a;
        }
      }
      announcement = undefined;
    }
  return announcement
    ? announcement
    : step.status === cortexPb.CortexStepStatus.RUNNING
      ? toolCallLabel || "Working"
      : "";
}
function useStepScreenReaderAnnouncer(steps, isRunning, options) {
  var {
      getStepRendererConfig: getStepRendererConfig,
      verboseAgentChat: verboseAgentChat,
      loadingStateTextOverride: loadingStateTextOverride,
    } = useCortexStepHandler(),
    ref = React.useRef(new Set()),
    enabled = options?.enabled ?? true,
    bubbleChat = options?.bubbleChat ?? false,
    debugMode = options?.debugMode ?? false,
    current = enabled && isRunning,
    status =
      options?.status ??
      (isRunning ? cortexPb.CascadeRunStatus.RUNNING : cortexPb.CascadeRunStatus.IDLE),
    terminationReason = options?.terminationReason,
    cascadeId = options?.cascadeId ?? steps[0]?.metadata?.sourceTrajectoryStepInfo?.trajectoryId,
    ref2 = React.useRef(cascadeId),
    ref3 = React.useRef(status),
    ref4 = React.useRef(current);
  options = isRunning = false;
  if (current) {
    for (var index = steps.length - 1; index >= 0; index--) {
      let step = steps[index],
        renderableStep = resolveRenderableStep(step);
      if (step && renderableStep) {
        if (
          step.status === cortexPb.CortexStepStatus.WAITING ||
          (!bubbleChat &&
            renderableStep.step.case === "plannerResponse" &&
            renderableStep.step.value.response)
        )
          break;
        if (
          !(
            (step.status !== cortexPb.CortexStepStatus.RUNNING &&
              step.status !== cortexPb.CortexStepStatus.GENERATING) ||
            hasLaterPlannerOrToolStep(steps, index, getStepRendererConfig) ||
            (bubbleChat && renderableStep.metadata?.toolCall?.name === "send_message_to_user") ||
            (renderableStep.step.case === "plannerResponse" &&
              !isActiveThinkingStep(renderableStep))
          ) &&
          isStepRenderedInChat(renderableStep, getStepRendererConfig, debugMode, verboseAgentChat)
        ) {
          var activeStep = renderableStep;
          var stepIndexOrFallback = resolveStepIndexOrFallback(renderableStep, index);
          break;
        }
      }
    }
    if (stepIndexOrFallback === undefined)
      for (let step of steps) {
        if (step?.step.case === "userInput") isRunning = true;
        else {
          index = resolveRenderableStep(step);
          if (!(
            !index?.step.case ||
            (bubbleChat && index.step.case === "plannerResponse") ||
            !getStepRendererConfig(index.step.case).isRendered(index, debugMode, true)
          ))
            options = true;
        }
      }
  }
  var isThinking = activeStep?.step.case === "plannerResponse",
    runningAnnouncement = activeStep && !isThinking ? getRunningStepAnnouncement(activeStep) : "",
    shouldAnnounceWorking =
      current &&
      stepIndexOrFallback === undefined &&
      !options &&
      (isRunning || !!loadingStateTextOverride),
    workingText = loadingStateTextOverride || "Working";
  React.useEffect(() => {
    if (ref2.current !== cascadeId) {
      ref2.current = cascadeId;
      ref3.current = status;
      ref4.current = current;
      ref.current.clear();
    }
    if (enabled) {
      if (current) {
        ref4.current = true;
        announceNewAgentResponses(steps, ref.current, getStepRendererConfig, {
          requireStepCompletion: true,
          shouldAnnounce: true,
          bubbleChat: bubbleChat,
        });
      } else if (
        status === cortexPb.CascadeRunStatus.IDLE &&
        ref3.current !== cortexPb.CascadeRunStatus.IDLE &&
        ref4.current
      ) {
        ref4.current = false;
        let isCanceledOrError =
            terminationReason === cortexPb.ExecutorTerminationReason.USER_CANCELED ||
            terminationReason === cortexPb.ExecutorTerminationReason.ERROR,
          { announcedAny: announcedAny, lastPlannerResponseIdx: lastPlannerResponseIdx } =
            announceNewAgentResponses(steps, ref.current, getStepRendererConfig, {
              requireStepCompletion: false,
              shouldAnnounce: !isCanceledOrError,
              bubbleChat: bubbleChat,
            });
        if (isCanceledOrError) {
          announceToScreenReader(
            terminationReason === cortexPb.ExecutorTerminationReason.USER_CANCELED
              ? "User cancelled agent execution."
              : "Agent execution failed.",
            {
              clearQueue: true,
            }
          );
        } else {
          if (
            !announcedAny &&
            steps.slice(lastPlannerResponseIdx + 1).some((item) => {
              item = resolveRenderableStep(item);
              return (
                item !== undefined &&
                item.step.case !== "plannerResponse" &&
                (!bubbleChat || item.metadata?.toolCall?.name !== "send_message_to_user") &&
                isStepRenderedInChat(item, getStepRendererConfig, debugMode, verboseAgentChat)
              );
            })
          ) {
            announceToScreenReader("Done.");
          }
        }
      } else if (!ref4.current)
        announceNewAgentResponses(steps, ref.current, getStepRendererConfig, {
          requireStepCompletion: false,
          shouldAnnounce: false,
          bubbleChat: bubbleChat,
        });
    } else ref4.current = false;
    ref3.current = status;
  }, [
    steps,
    enabled,
    bubbleChat,
    current,
    status,
    terminationReason,
    cascadeId,
    getStepRendererConfig,
    debugMode,
    verboseAgentChat,
  ]);
  React.useEffect(() => {
    if (stepIndexOrFallback === undefined) {
      if (!shouldAnnounceWorking) return;
      let workingTimerId = setTimeout(() => {
        announceScreenReaderThrottled(workingText);
      }, 500);
      return () => {
        clearTimeout(workingTimerId);
        clearPendingAnnouncement();
      };
    }
    if (isThinking) {
      let startTime = Date.now(),
        intervalId,
        thinkingTimerId = setTimeout(() => {
          announceScreenReaderThrottled("Thinking");
          intervalId = setInterval(() => {
            var elapsedSeconds = Math.round((Date.now() - startTime) / 1e3);
            announceScreenReaderThrottled(`Still thinking, ${elapsedSeconds} seconds`);
          }, 15e3);
        }, 1200);
      return () => {
        clearTimeout(thinkingTimerId);
        if (intervalId !== undefined) {
          clearInterval(intervalId);
        }
        clearPendingAnnouncement();
      };
    }
    if (runningAnnouncement) {
      announceScreenReaderThrottled(runningAnnouncement);
      return () => {
        clearPendingAnnouncement();
      };
    }
  }, [stepIndexOrFallback, isThinking, runningAnnouncement, shouldAnnounceWorking, workingText]);
}
function useFetchTurnDiffSummary() {
  var { getTurnDiff: getTurnDiff } = useAgentServiceContext(),
    dispatch = useDispatch(),
    latestRef4 = useLatestRef4(getTurnDiff);
  return React.useCallback(
    async (conversationId, trajectoryId, lastStepIndex) => {
      return (
        await dispatch(
          api8.endpoints.getTurnDiffSummary.initiate(
            {
              conversationId: conversationId,
              trajectoryId: trajectoryId,
              lastStepIndex: lastStepIndex,
              fetch: latestRef4.current,
            },
            {
              subscribe: false,
            }
          )
        )
      ).data;
    },
    [dispatch, latestRef4]
  );
}
export function useBattleWinnerSurvey(convoId) {
  var dispatch = useDispatch(),
    { logEvent: logEvent } = useLogEvent(),
    logObservabilityData = useLogObservabilityData(),
    battleId = useSelector((state) => {
      state = convoId ? state.battleTrigger?.pendingWinnerSurveyBattleIds?.[convoId] : undefined;
      return state;
    }),
    dismissBattleWinnerSurvey = React.useCallback(() => {
      if (convoId) {
        dispatch(
          clearPendingBattleWinnerSurvey({
            cascadeId: convoId,
          })
        );
      }
    }, [convoId, dispatch]),
    submitBattleWinnerSurvey = React.useCallback(
      ({ reasons: reasons, writeIn: writeIn }) => {
        if (convoId && battleId) {
          logEvent(analyticsEvents.BATTLE_WINNER_SURVEY, {
            extra: {
              battleId: battleId,
              convoId: convoId,
              reasons: reasons.join(","),
              hasOtherReason: String(writeIn !== ""),
              action: "submit",
            },
          });
          if (writeIn !== "") {
            logObservabilityData({
              type: analyticsEvents.BATTLE_WINNER_SURVEY,
              nonSensitiveData: {
                battleId: battleId,
                convoId: convoId,
                reasons: reasons.join(","),
              },
              sensitiveData: {
                otherReason: writeIn,
              },
            });
          }
          dismissBattleWinnerSurvey();
        }
      },
      [convoId, battleId, logEvent, logObservabilityData, dismissBattleWinnerSurvey]
    );
  return {
    pendingSurveyBattleId: battleId,
    submitBattleWinnerSurvey: submitBattleWinnerSurvey,
    dismissBattleWinnerSurvey: dismissBattleWinnerSurvey,
  };
}
export function isHiddenCoordinatorWelcomeStep(step, options) {
  return !(
    !options.isCoordinator ||
    step?.step.case !== "userInput" ||
    !(
      step.step.value.userResponse ||
      (step.step.value.items[0]?.chunk.case === "text" ? step.step.value.items[0].chunk.value : "")
    ).startsWith(
      "Wait for the user's first request. Don't read files or run tools, and don't write a reply; the app already shows a welcome."
    ) ||
    options.getSendMessageErrorInfo?.(getSourceStepIndex(step.metadata))
  );
}
export function CommandPluginIcon({ name: name, logo: logo, size: size }) {
  var name2 = PLUGIN_ICON_BY_NAME.get(name);
  return name2 ? (
    typeof name2 === "string" ? (
      <SymbolIcon name={name2} size={size} className="shrink-0" />
    ) : (
      React.createElement(name2, {
        size: size,
        className: "shrink-0",
      })
    )
  ) : (
    <div
      aria-hidden="true"
      className="shrink-0 rounded-sm"
      style={{
        width: size,
        height: size,
      }}
    >
      <CustomizationLogo src={logo} name={name} bare className="w-full h-full rounded-sm" />
    </div>
  );
}
export function useResolveCommandPlugin(shellName) {
  var cascadeId = shellName.cascadeId,
    commandLine = shellName.commandLine;
  shellName = shellName.shellName;
  var { resolveCommandPlugin: resolveCommandPlugin } = useAgentServiceContext(),
    { currentData: currentData, isError: isError } = useResolveCommandPluginQuery(
      commandLine && resolveCommandPlugin
        ? {
            cascadeId: cascadeId,
            commandLine: commandLine,
            shellName: shellName,
            client: resolveCommandPlugin,
          }
        : skipToken
    );
  return commandLine && resolveCommandPlugin && !isError ? currentData : null;
}
function parseDownloadDetails(value) {
  var details = [];
  for (let line of (value ?? "").split("\n")) {
    value = line.indexOf(": ");
    let label = value > 0 ? line.slice(0, value) : "";
    value = value > 0 ? line.slice(value + 2).trim() : "";
    if (
      DOWNLOAD_DETAIL_LABELS.includes(label) &&
      value &&
      !details.some((item) => item.label === label)
    ) {
      details.push({
        label: label,
        value: value,
      });
    }
  }
  return details;
}
export function usePermissionPromptState({
  permissionSpec: permissionSpec,
  trajectoryId: trajectoryId,
  stepIndex: stepIndex,
  cascadeId: cascadeId,
  toolName: toolName,
  sendInteraction: sendInteraction,
  logEvent: logEvent,
  resolvedPlugin: resolvedPlugin,
}) {
  var resource = permissionSpec.resource,
    isEnabled = useFeatureManager().get("rawCommandDetails")?.isEnabled ?? true,
    isAskPermission = toolName === "ask_permission" || toolName === "ask_custom_permission",
    [editedTarget, setEditedTarget] = React.useState(resource?.target),
    [selectedOptionIds, setSelectedOptionIds] = React.useState(["1"]),
    [writeInResponse, setWriteInResponse] = React.useState(""),
    [writeInActive, setWriteInActive] = React.useState(false),
    [isSubmitting, setIsSubmitting] = React.useState(false),
    ref = React.useRef(false);
  React.useEffect(() => {
    if (resource) {
      var announcement =
        resource.action === "escalate_admin"
          ? "Requesting a one-time administrator (UAC) elevation"
          : `Requesting permission to ${(PERMISSION_ACTION_VERBS[resource.action] ?? "Access").toLowerCase()} ${resource.target}`;
      announceToScreenReader(announcement);
      setSelectedOptionIds(["1"]);
      setWriteInResponse("");
      setWriteInActive(false);
      setEditedTarget(resource.target);
    }
  }, [resource]);
  toolName = permissionSpec.persistSuggestionType;
  var suggestedPersistPattern = permissionSpec.suggestedPersistPattern,
    isPersistBlocked =
      toolName === cortexPb.PermissionInteractionSpec_PersistSuggestionType.BLOCKED,
    isPersistSuggested =
      toolName === cortexPb.PermissionInteractionSpec_PersistSuggestionType.SUGGESTED;
  toolName = resource?.action === "command" || resource?.action === "unsandboxed";
  var isUnsandboxed = resource?.action === "unsandboxed",
    isCustom = resource?.action === "custom",
    isEscalateAdmin = resource?.action === "escalate_admin",
    isExecuteUrl = resource?.action === "execute_url",
    isDownloadUrl = resource?.action === "download_url",
    isOnceOnlyDownload =
      isDownloadUrl &&
      (permissionSpec.approvalScopeFilter ?? []).length > 0 &&
      permissionSpec.approvalScopeFilter.every((item) => item === cortexPb.PermissionScope.ONCE),
    effectiveTarget =
      isExecuteUrl || isDownloadUrl ? (editedTarget ?? resource.target).trim() : editedTarget,
    question = React.useMemo(
      () => (resource ? `${resource.action}(${effectiveTarget})` : ""),
      [resource, effectiveTarget]
    ),
    persistRule = React.useMemo(
      () =>
        resource && isPersistSuggested && suggestedPersistPattern
          ? `${resource.action}(${suggestedPersistPattern})`
          : question,
      [resource, suggestedPersistPattern, isPersistSuggested, question]
    ),
    commandPlugin = editedTarget === resource?.target ? resolvedPlugin : undefined,
    commandPluginState;
  if (toolName) {
    commandPluginState = resolvedPlugin === undefined ? "pending" : "settled";
  }
  resolvedPlugin = React.useMemo(
    () =>
      resource
        ? formatPermissionPromptTitle(
            resource.action,
            isAskPermission,
            permissionSpec.actionDescription,
            {
              verbatim: !!commandPlugin,
            }
          )
        : "",
    [resource, isAskPermission, permissionSpec.actionDescription, commandPlugin]
  );
  var showRawTarget = isEnabled || !toolName || !permissionSpec.actionDescription?.trim(),
    downloadDetails = React.useMemo(
      () => (isDownloadUrl ? parseDownloadDetails(permissionSpec.reason) : []),
      [isDownloadUrl, permissionSpec.reason]
    ),
    { entry: entry, idToScopeMap: idToScopeMap } = React.useMemo(() => {
      var options = [],
        idToScopeMap = new Map();
      if (!resource)
        return {
          entry: create(cortexPb.AskQuestionEntrySchema, {
            question: "",
            options: [],
            isMultiSelect: false,
          }),
          idToScopeMap: idToScopeMap,
        };
      var nextOptionId = 1,
        approvalScopeFilter = permissionSpec.approvalScopeFilter,
        addOption = (text, ONCE) => {
          if (
            ONCE === cortexPb.PermissionScope.ONCE ||
            !approvalScopeFilter?.length ||
            approvalScopeFilter.includes(ONCE)
          ) {
            options.push(
              create(cortexPb.AskQuestionOptionSchema, {
                id: String(nextOptionId),
                text: text,
              })
            );
            idToScopeMap.set(String(nextOptionId), ONCE);
            nextOptionId++;
          }
        },
        urlTarget = isExecuteUrl || isDownloadUrl ? (effectiveTarget ?? "") : "",
        suggestedPattern = isPersistSuggested && isEnabled ? suggestedPersistPattern : "";
      if (!isAskPermission) {
        if (isEscalateAdmin) {
          addOption("Yes, allow", cortexPb.PermissionScope.ONCE);
        } else {
          if (isOnceOnlyDownload) {
            addOption("Yes, allow this download", cortexPb.PermissionScope.ONCE);
          } else {
            if (isDownloadUrl && urlTarget) {
              addOption(
                `Yes, allow downloads from ${urlTarget} for this run`,
                cortexPb.PermissionScope.ONCE
              );
            } else {
              addOption("Yes, allow this time", cortexPb.PermissionScope.ONCE);
            }
          }
        }
      }
      if (!(isPersistBlocked || isEscalateAdmin)) {
        if (!isCustom) {
          addOption(
            isAskPermission
              ? suggestedPattern
                ? `Yes, save rule for '${suggestedPattern}' in this conversation`
                : "Yes, save rule in this conversation"
              : isDownloadUrl && urlTarget
                ? `Yes, allow downloads from ${urlTarget} in this conversation`
                : isExecuteUrl && urlTarget
                  ? `Yes, allow ${urlTarget} in this conversation`
                  : suggestedPattern
                    ? `Yes, and always allow '${suggestedPattern}' in this conversation`
                    : "Yes, and always allow in this conversation",
            cortexPb.PermissionScope.CONVERSATION
          );
        }
        addOption(
          isCustom && permissionSpec.persistMatchesConversation
            ? "Yes, allow for this conversation"
            : isAskPermission
              ? suggestedPattern
                ? `Yes, save rule for '${suggestedPattern}' globally`
                : "Yes, save rule globally"
              : isDownloadUrl && urlTarget
                ? `Yes, always allow downloads from ${urlTarget}`
                : isExecuteUrl && urlTarget
                  ? `Yes, always allow ${urlTarget}`
                  : suggestedPattern
                    ? `Yes, and always allow '${suggestedPattern}'`
                    : "Yes, and always allow",
          cortexPb.PermissionScope.GLOBAL
        );
      }
      return {
        entry: create(cortexPb.AskQuestionEntrySchema, {
          question: question,
          options: options,
          isMultiSelect: false,
        }),
        idToScopeMap: idToScopeMap,
      };
    }, [
      question,
      resource,
      isExecuteUrl,
      isDownloadUrl,
      isOnceOnlyDownload,
      isEscalateAdmin,
      isCustom,
      effectiveTarget,
      isAskPermission,
      isPersistBlocked,
      isPersistSuggested,
      suggestedPersistPattern,
      isEnabled,
      permissionSpec.approvalScopeFilter,
      permissionSpec.persistMatchesConversation,
    ]),
    disabledOptionIds = React.useMemo(() => {
      var map = new Map(),
        triggerSource = permissionSpec.triggerSource,
        disabledReason;
      if (
        triggerSource?.type ===
          cortexPb.PermissionInteractionSpec_TriggerSource_Type.EFFECTIVE_GRANT &&
        triggerSource.detail
      ) {
        disabledReason = `Conflicts with your configured Ask permission: ${triggerSource.detail}`;
      } else {
        if (
          triggerSource?.type ===
          cortexPb.PermissionInteractionSpec_TriggerSource_Type.FORCE_ASK_HOOK
        ) {
          disabledReason = triggerSource.detail
            ? `Requires manual confirmation: ${triggerSource.detail}`
            : "Requires manual confirmation.";
        }
      }
      if (disabledReason)
        for (let [optionId, optionScope] of idToScopeMap.entries()) {
          triggerSource = optionId;
          if (optionScope !== cortexPb.PermissionScope.ONCE) map.set(triggerSource, disabledReason);
        }
      return map;
    }, [permissionSpec.triggerSource, idToScopeMap]),
    scopeOptions = React.useMemo(
      () =>
        entry.options.map((option) => ({
          id: option.id,
          label: option.text,
          scope: idToScopeMap.get(option.id) ?? cortexPb.PermissionScope.ONCE,
          disabledReason: disabledOptionIds.get(option.id),
        })),
      [entry.options, idToScopeMap, disabledOptionIds]
    ),
    validSelectedOptionIds = React.useMemo(
      () =>
        selectedOptionIds.filter((item) => idToScopeMap.has(item) && !disabledOptionIds.has(item)),
      [selectedOptionIds, idToScopeMap, disabledOptionIds]
    ),
    submitWithAllow = React.useCallback(
      async (allow, userDenyInstruction = "") => {
        if (resource && !ref.current) {
          var scope = cortexPb.PermissionScope.ONCE;
          if (allow) {
            var selectedScope = idToScopeMap.get(validSelectedOptionIds[0]);
            if (selectedScope === undefined) return;
            scope = selectedScope;
          }
          var editedTarget = effectiveTarget !== resource.target ? effectiveTarget : undefined;
          selectedScope = scope;
          var scope2 =
            scope === cortexPb.PermissionScope.GLOBAL ||
            scope === cortexPb.PermissionScope.PROJECT ||
            scope === cortexPb.PermissionScope.WORKSPACE ||
            scope === cortexPb.PermissionScope.CONVERSATION
              ? persistRule
              : question;
          var persistGrants =
            scope2 && selectedScope !== cortexPb.PermissionScope.ONCE
              ? create(codeiumCommonPb.PermissionGrantsConfigSchema, {
                  allow: allow ? [scope2] : [],
                  deny: allow ? [] : [scope2],
                })
              : undefined;
          scope2 = "ONCE";
          if (scope === cortexPb.PermissionScope.GLOBAL) {
            scope2 = "GLOBAL";
          } else {
            if (scope === cortexPb.PermissionScope.PROJECT) {
              scope2 = "PROJECT";
            } else {
              if (scope === cortexPb.PermissionScope.WORKSPACE) {
                scope2 = "WORKSPACE";
              } else {
                if (scope === cortexPb.PermissionScope.CONVERSATION) {
                  scope2 = "CONVERSATION";
                }
              }
            }
          }
          logEvent("permission_decision", {
            extra: {
              allow: allow.toString(),
              scope: scope2,
            },
          });
          ref.current = true;
          setIsSubmitting(true);
          try {
            await sendInteraction(cascadeId, trajectoryId, stepIndex, {
              case: "permission",
              value: create(cortexPb.PermissionInteractionSchema, {
                allow: allow,
                scope: scope,
                userDenyInstruction: userDenyInstruction,
                persistGrants: persistGrants,
                editedTarget: editedTarget,
              }),
            });
          } finally {
            undefined;
            ref.current = false;
            setIsSubmitting(false);
          }
        }
      },
      [
        resource,
        idToScopeMap,
        validSelectedOptionIds,
        question,
        persistRule,
        sendInteraction,
        cascadeId,
        trajectoryId,
        stepIndex,
        effectiveTarget,
        logEvent,
      ]
    ),
    handleSubmit = React.useCallback(() => {
      if (writeInActive) {
        submitWithAllow(false, writeInResponse);
      } else {
        submitWithAllow(true);
      }
    }, [submitWithAllow, writeInActive, writeInResponse]),
    handleSkip = React.useCallback(() => {
      submitWithAllow(false);
    }, [submitWithAllow]),
    handleSkipAll = React.useCallback(() => {
      submitWithAllow(false);
    }, [submitWithAllow]);
  return {
    titleText: resolvedPlugin,
    isCommand: toolName,
    isUnsandboxed: isUnsandboxed,
    isCustom: isCustom,
    isEscalateAdmin: isEscalateAdmin,
    isOnceOnlyDownload: isOnceOnlyDownload,
    showRawTarget: showRawTarget,
    downloadDetails: downloadDetails,
    commandPlugin: commandPlugin,
    commandPluginState: commandPluginState,
    editedTarget: editedTarget,
    setEditedTarget: setEditedTarget,
    mockEntry: entry,
    scopeOptions: scopeOptions,
    disabledOptionIds: disabledOptionIds,
    setSelectedOptionIds: setSelectedOptionIds,
    validSelectedOptionIds: validSelectedOptionIds,
    writeInResponse: writeInResponse,
    setWriteInResponse: setWriteInResponse,
    writeInActive: writeInActive,
    setWriteInActive: setWriteInActive,
    isSubmitting: isSubmitting,
    submitWithAllow: submitWithAllow,
    handleSubmit: handleSubmit,
    handleSkip: handleSkip,
    handleSkipAll: handleSkipAll,
  };
}
function getPermissionScopeLabel(scope) {
  switch (scope) {
    case cortexPb.PermissionScope.CONVERSATION:
      return "Allow for conversation";
    case cortexPb.PermissionScope.GLOBAL:
      return "Always allow";
    case cortexPb.PermissionScope.PROJECT:
      return "Allow in project";
    case cortexPb.PermissionScope.WORKSPACE:
      return "Allow in workspace";
    default:
      return "Allow once";
  }
}
export function useWaitingSteps(steps) {
  return React.useMemo(
    () => steps.filter((item) => item.status === cortexPb.CortexStepStatus.WAITING),
    [steps]
  );
}
export function useActivePermissionStep(steps) {
  var waitingSteps = useWaitingSteps(steps);
  return React.useMemo(() => {
    var permissionStep = waitingSteps.find(
      (item) => item.requestedInteraction?.interaction?.case === "permission"
    );
    return {
      hasActivePermission: !!permissionStep,
      permissionInteractionSpec:
        permissionStep?.requestedInteraction?.interaction?.case === "permission"
          ? permissionStep.requestedInteraction.interaction.value
          : undefined,
      activeStepIndex: permissionStep?.metadata?.sourceTrajectoryStepInfo?.stepIndex ?? -1,
      activePermissionToolName: permissionStep?.metadata?.toolCall?.name,
    };
  }, [waitingSteps]);
}
export function hasRenderableLatestSlice(a, trajectorySlice) {
  return (
    a &&
    !!trajectorySlice?.stepsSlice &&
    trajectorySlice.stepsInSlice.length > 0 &&
    sliceContainsLastStep(trajectorySlice)
  );
}
export function decodePendingUserInputMessages(messages, deliveryStrategy, options) {
  var decodedMessages = [];
  for (let message of messages)
    if (
      (message.deliveryStrategy === deliveryStrategy ||
        message.deliveryStrategy === cortexPb.MessageDeliveryStrategy.UNSPECIFIED ||
        message.deliveryStrategy === undefined) &&
      message.payload.case === "stepPayload"
    )
      try {
        let decodedStep = fromBinary(geminiCoderTrajectoryPb.StepSchema, message.payload.value);
        if (!(
          decodedStep.step.case !== "userInput" ||
          (options?.hideVoiceTurns && decodedStep.step.value.tags.includes("voice_turn"))
        )) {
          decodedMessages.push({
            msgId: message.id,
            step: decodedStep.step.value,
            metadata: decodedStep.metadata,
            deliveryStrategy: message.deliveryStrategy,
          });
        }
      } catch {}
  return decodedMessages;
}
function getPendingNextInvocationInputs(pendingAgentMessages, options) {
  pendingAgentMessages = decodePendingUserInputMessages(
    pendingAgentMessages,
    cortexPb.MessageDeliveryStrategy.NEXT_INVOCATION,
    options
  );
  return options?.latestUserStepCreatedAt
    ? pendingAgentMessages.filter((item) => {
        var shouldInclude;
        if (!(shouldInclude = item.msgId.startsWith("opt-"))) {
          item = item.metadata?.createdAt;
          shouldInclude = options.latestUserStepCreatedAt;
          shouldInclude = !(!item ||
          !shouldInclude ||
          (item.seconds === 0n && item.nanos === 0) ||
          (shouldInclude.seconds === 0n && shouldInclude.nanos === 0)
            ? 0
            : item.seconds !== shouldInclude.seconds
              ? item.seconds < shouldInclude.seconds
              : item.nanos <= shouldInclude.nanos);
        }
        return shouldInclude;
      })
    : pendingAgentMessages;
}
function useProactiveTurnDiffSync({
  fetchSummary: fetchSummary,
  trajSlice: trajSlice,
  status: status,
  onReviewChanges: onReviewChanges,
}) {
  var {
      conversationId: conversationId,
      trajectoryId: trajectoryId,
      stepsInSlice: stepsInSlice,
      totalStepsLength: totalStepsLength,
    } = trajSlice ?? {},
    containsLastStep = trajSlice ? sliceContainsLastStep(trajSlice) : true,
    ref = React.useRef(-1),
    undefinedRef = React.useRef(undefined),
    undefinedRef2 = React.useRef(undefined),
    ref2 = React.useRef(false);
  React.useEffect(() => {
    if (conversationId && trajectoryId && stepsInSlice) {
      var turns = groupStepsIntoTurns(stepsInSlice, {
          containsLastStep: containsLastStep,
        }),
        isRunning =
          status === cortexPb.CascadeRunStatus.RUNNING ||
          status === cortexPb.CascadeRunStatus.BUSY ||
          status === cortexPb.CascadeRunStatus.CANCELING,
        lastTurn = turns.at(-1),
        step = lastTurn?.steps.at(-1),
        current = (totalStepsLength ?? 0) - 1;
      if (containsLastStep) {
        current = step ? getSourceStepIndex(step.metadata) : -1;
      }
      if (undefinedRef.current !== conversationId) {
        undefinedRef.current = conversationId;
        undefinedRef2.current = trajectoryId;
        ref2.current = false;
        step = (step = lastTurn?.steps[0]) ? getSourceStepIndex(step.metadata) : -1;
        ref.current = isRunning && containsLastStep ? Math.max(-1, step - 1) : current;
      } else if (undefinedRef2.current !== trajectoryId || current < ref.current) {
        undefinedRef2.current = trajectoryId;
        ref.current = current;
        ref2.current = false;
      }
      if (isRunning) {
        ref2.current = true;
      }
      if (containsLastStep && lastTurn?.isLatest && !isRunning && ref2.current && !(current < 0)) {
        var lastSyncedStepIndex = ref.current;
        if (!(lastSyncedStepIndex >= current)) {
          ref.current = current;
          var turnEndStepIndices = turns
            .map((item) => ((item = item.steps.at(-1)) ? getSourceStepIndex(item.metadata) : -1))
            .filter((item) => item > lastSyncedStepIndex && item <= current);
          (async () => {
            for (let stepIndex of turnEndStepIndices) {
              let turnDiff = await fetchSummary(conversationId, trajectoryId, stepIndex);
              if (undefinedRef.current !== conversationId || undefinedRef2.current !== trajectoryId)
                break;
              if (turnDiff) {
                onReviewChanges({
                  turnDiff: turnDiff,
                  proactiveSync: true,
                });
              }
            }
          })();
        }
      }
    }
  }, [
    conversationId,
    trajectoryId,
    stepsInSlice,
    totalStepsLength,
    containsLastStep,
    status,
    fetchSummary,
    onReviewChanges,
  ]);
}
function getTurnLastVisibleTimestamp(item, options) {
  var userInputTimestamp = item.steps.find((step) => step.step.case === "userInput");
  userInputTimestamp = isHiddenCoordinatorWelcomeStep(userInputTimestamp, options)
    ? undefined
    : getStepCreatedAt(userInputTimestamp);
  item = item.steps.filter((step) => step.step.case !== "userInput");
  options = extractVisibleChatItems(item, {
    keepSubagentSteps: options.isCoordinator,
  }).findLast((item) => item.step.metadata?.createdAt)?.step;
  return getStepCreatedAt(options) ?? userInputTimestamp;
}
export function useMinActiveDuration(isActive) {
  var [keepActive, setKeepActive] = React.useState(false),
    ref = React.useRef(0);
  React.useEffect(() => {
    if (isActive) {
      ref.current = Date.now();
      setKeepActive(true);
    } else if (keepActive) {
      var remainingMs = 500 - (Date.now() - ref.current);
      if (remainingMs <= 0) setKeepActive(false);
      else {
        var timeoutId = setTimeout(() => {
          setKeepActive(false);
        }, remainingMs);
        return () => {
          clearTimeout(timeoutId);
        };
      }
    }
  }, [isActive, keepActive]);
  return isActive || keepActive;
}
export function InstallActionButton({
  processing: processing,
  name: name,
  onInstall: onInstall,
  variant = "icon",
  installed = false,
}) {
  processing = processing && !installed;
  var disabled = useMinActiveDuration(processing);
  disabled = (processing = processing || disabled) || installed;
  installed = processing ? "Adding..." : installed ? "Added" : "Add";
  return variant === "text" ? (
    <Button
      variant={disabled ? "secondary" : "primary"}
      size="sm"
      disabled={disabled}
      className={disabled ? "disabled:opacity-100" : undefined}
      onClick={onInstall}
      aria-label={`${installed} ${name}`}
    >
      {installed}
    </Button>
  ) : (
    <Button
      variant="ghost"
      size="icon"
      className="disabled:opacity-100"
      tooltip={processing ? "Adding..." : "Add"}
      disabled={processing}
      onClick={onInstall}
      aria-label={`Install ${name}`}
    >
      {processing ? <LoadingSpinner size={15} /> : <SymbolIcon name="add" size={22} />}
    </Button>
  );
}
export function ActionSkeleton({ variant = "icon", className: className }) {
  return (
    <div
      aria-hidden="true"
      className={joinClassNames(
        "rounded-md bg-muted animate-pulse",
        variant === "text" ? "h-7 w-16" : "h-6 w-6",
        className
      )}
    />
  );
}
export function TagPill({
  variant = "muted",
  children: children,
  className: className,
  title: title,
  "aria-label": ariaLabel,
  "data-testid": testId,
}) {
  return (
    <span
      title={title}
      aria-label={ariaLabel}
      data-testid={testId}
      className={joinClassNames(
        "inline-flex items-center text-[11px] leading-4 px-2 py-0.5 rounded-full shrink-0 font-normal",
        TAG_PILL_VARIANT_CLASSES[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
export function CustomizationNewBadge({ id: id, className: className }) {
  return (
    <span
      id={id}
      data-testid="customization-new-badge"
      className={joinClassNames(
        "inline-flex items-center shrink-0 px-1.5 rounded bg-primary/10 text-primary text-xs font-medium",
        className
      )}
    >
      New
    </span>
  );
}
export function UserCountBadge({
  count: count,
  variant = "compact",
  showTooltip = true,
  leadingSeparator = false,
  id: id,
  testId: testId,
  className: className,
}) {
  var id2 = React.useId();
  {
    let normalizedCount =
      typeof count === "bigint"
        ? count
        : typeof count === "number" && Number.isFinite(count)
          ? Math.trunc(count)
          : 0;
    if (normalizedCount < 1) {
      count = undefined;
    } else {
      count = normalizedCount === 1 || normalizedCount === 1n ? "user" : "users";
      count = {
        compact: numberFormat.format(normalizedCount),
        full: `${numberFormat2.format(normalizedCount)} ${count}`,
      };
    }
  }
  if (!count) return null;
  leadingSeparator = leadingSeparator ? (
    <span aria-hidden="true" className="text-sm text-muted-foreground shrink-0 first:hidden">
      {"\u00b7"}
    </span>
  ) : null;
  return variant === "full" ? (
    <>
      {leadingSeparator}
      <span
        id={id}
        data-testid={testId}
        className={joinClassNames(
          "inline-flex items-center gap-1 text-sm text-muted-foreground tabular-nums shrink-0",
          className
        )}
      >
        <span aria-hidden="true" className="inline-flex shrink-0">
          <SymbolIcon name="person" size={13} />
        </span>
        {count.full}
      </span>
    </>
  ) : (
    <>
      {leadingSeparator}
      <span
        id={id}
        data-tooltip-id={showTooltip ? id2 : undefined}
        className={joinClassNames(
          "inline-flex items-center gap-0.5 text-xs text-muted-foreground tabular-nums shrink-0",
          className
        )}
      >
        <span aria-hidden="true" className="inline-flex shrink-0">
          <SymbolIcon name="person" size={13} />
        </span>
        <span aria-hidden="true" data-testid={testId}>
          {count.compact}
        </span>
        <ScreenReaderOnly>{count.full}</ScreenReaderOnly>
      </span>
      {showTooltip && <CompactTooltipBaseUi id={id2}>{count.full}</CompactTooltipBaseUi>}
    </>
  );
}
export function HighlightedText({ text: text, query: query }) {
  query = query.trim();
  if (query.length < 3) return <>{text}</>;
  text = text.split(new RegExp(`(${escapeRegExp(query)})`, "ig"));
  return (
    <>
      {text.map((item, index) =>
        index % 2 === 1 ? (
          <span key={index} className="font-semibold text-foreground">
            {item}
          </span>
        ) : (
          item
        )
      )}
    </>
  );
}
export function CustomizationCard({
  name: name,
  description: description,
  logo: logo,
  to = "/customizations/plugins/$pluginId",
  params: params,
  search: search,
  badge: badge,
  action: action,
  searchQuery = "",
  onClick: onClick,
  onSelect: onSelect,
  ariaLabel: ariaLabel,
  compact = false,
  userCount: userCount,
  isNew = false,
}) {
  var id = React.useId(),
    id2 = React.useId(),
    describedBy = [];
  if (isNew) {
    describedBy.push(id2);
  }
  if (
    typeof userCount === "bigint"
      ? userCount >= 1n
      : typeof userCount === "number" && Number.isFinite(userCount) && userCount >= 1
  ) {
    describedBy.push(id);
  }
  describedBy = describedBy.length > 0 ? describedBy.join(" ") : undefined;
  return (
    <div
      className={joinClassNames(
        "agy-card relative isolate flex items-center gap-3 p-3 rounded-xl hover:bg-muted/70 transition-colors",
        compact ? "h-16" : "h-[72px]"
      )}
      data-testid="customization-card"
      data-card-name={name}
    >
      <CustomizationLogo
        src={logo}
        name={name}
        className={compact ? "w-10 h-10 rounded-lg" : "w-12 h-12 rounded-xl"}
        iconClassName={
          compact ? "w-5 h-5 text-muted-foreground/60" : "w-6 h-6 text-muted-foreground/60"
        }
      />
      <div className="flex-1 min-w-0 flex flex-col gap-0.5 pr-4">
        <div className="flex items-center gap-1.5 min-w-0">
          <div className="font-medium text-foreground truncate">
            {onSelect ? (
              <button
                type="button"
                onClick={onSelect}
                aria-label={ariaLabel}
                aria-describedby={describedBy}
                className={joinClassNames(
                  "rounded-sm after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary text-left",
                  "max-w-full truncate cursor-pointer"
                )}
              >
                <HighlightedText text={name} query={searchQuery} />
              </button>
            ) : (
              <Link
                to={to}
                params={params}
                search={search}
                onClick={onClick}
                aria-label={ariaLabel}
                aria-describedby={describedBy}
                className="rounded-sm after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary text-left"
              >
                <HighlightedText text={name} query={searchQuery} />
              </Link>
            )}
          </div>
          {isNew && <CustomizationNewBadge id={id2} />}
          {badge}
          <UserCountBadge
            id={id}
            count={userCount}
            showTooltip={false}
            testId="customization-card-user-count"
          />
        </div>
        <div className="text-sm text-muted-foreground truncate">
          <HighlightedText text={description || "No description available."} query={searchQuery} />
        </div>
      </div>
      <div className="relative z-10 flex-shrink-0 flex items-center">{action}</div>
    </div>
  );
}
export function useMarketplaceCatalogEntry(catalogId) {
  var customizationsStore = useCustomizationsStore(),
    { getMarketplaceCustomization: getMarketplaceCustomization } = useAgentServiceContext(),
    canFetch = !!catalogId && !!getMarketplaceCustomization,
    [state, setState] = React.useState(() => ({
      catalogId: catalogId,
      lookup: canFetch ? customizationsStore.getCachedCatalogEntry(catalogId) : undefined,
      failed: false,
    })),
    currentState = state;
  if (state.catalogId !== catalogId) {
    currentState = {
      catalogId: catalogId,
      lookup: canFetch ? customizationsStore.getCachedCatalogEntry(catalogId) : undefined,
      failed: false,
    };
    setState(currentState);
  }
  React.useEffect(() => {
    if (catalogId && getMarketplaceCustomization) {
      var lookup = customizationsStore.getCachedCatalogEntry(catalogId);
      if (lookup)
        setState((prev) =>
          prev.catalogId === catalogId && prev.lookup === lookup
            ? prev
            : {
                catalogId: catalogId,
                lookup: lookup,
                failed: false,
              }
        );
      else {
        var cancelled = false;
        customizationsStore.fetchCatalogEntry(catalogId).then(
          (lookup) => {
            if (!cancelled) {
              setState({
                catalogId: catalogId,
                lookup: lookup,
                failed: false,
              });
            }
          },
          () => {
            if (!cancelled) {
              setState({
                catalogId: catalogId,
                failed: true,
              });
            }
          }
        );
        return () => {
          cancelled = true;
        };
      }
    }
  }, [customizationsStore, catalogId, getMarketplaceCustomization]);
  return {
    catalogEntry: currentState.lookup?.entry,
    isLoading: canFetch && !currentState.lookup && !currentState.failed,
    failed: currentState.failed,
  };
}
function PluginConflictPreviewCard({
  label: label,
  name: name,
  version: version,
  logo: logo,
  description: description,
  source: source,
  testId: testId,
}) {
  return (
    <div data-testid={testId}>
      <div className="text-sm font-medium text-muted-foreground mb-1.5">{label}</div>
      <div className="flex items-start gap-3 p-3 rounded-lg border border-border/60 bg-muted/40">
        <CustomizationLogo
          src={logo}
          name={name}
          className="w-10 h-10 rounded-lg"
          iconClassName="w-5 h-5 text-muted-foreground/60"
        />
        <div className="flex-1 min-w-0 flex flex-col gap-0.5">
          <div className="flex items-baseline gap-2 min-w-0">
            <span className="font-medium text-foreground truncate">{name}</span>
            {version && (
              <span className="text-sm text-muted-foreground font-mono shrink-0">{version}</span>
            )}
          </div>
          {description && (
            <div className="text-sm text-muted-foreground truncate">{description}</div>
          )}
          {source}
        </div>
      </div>
    </div>
  );
}
function PluginInstallConflictModal({
  conflict: conflict,
  onReplace: onReplace,
  onCancel: onCancel,
}) {
  var installDir = conflict.installDir,
    plugin = conflict.plugin,
    replacing = conflict.replacing,
    error = conflict.error;
  ({ catalogEntry: conflict } = useMarketplaceCatalogEntry(conflict.catalogId));
  var MarketplaceDepotPathLink =
    useBuildBindings()?.internalModalsOnboarding?.MarketplaceDepotPathLink;
  return (
    <Modal
      isOpen
      onClose={onCancel}
      onSubmit={onReplace}
      title={`Install folder "${installDir}" is already in use`}
      className="bg-background rounded-lg max-w-md"
    >
      <div data-testid="plugin-install-conflict-modal">
        <div className="text-secondary-foreground mb-4">
          Replacing removes the currently installed plugin and installs the new one in its place.
        </div>
        <div className="flex flex-col gap-3 mb-4">
          <PluginConflictPreviewCard
            label="Currently installed"
            name={plugin?.displayName || plugin?.name || installDir}
            version={plugin?.version || plugin?.installedFrom?.version}
            logo={plugin?.logo}
            description={plugin ? plugin.description : "No plugin loads from this folder."}
            source={
              plugin && (
                <div className="text-sm text-muted-foreground font-mono truncate">
                  {formatGeminiDisplayPath(plugin.path)}
                </div>
              )
            }
            testId="conflict-current-plugin"
          />
          <PluginConflictPreviewCard
            label="Replace with"
            name={conflict?.displayName || installDir}
            version={conflict?.version}
            logo={conflict?.logo}
            description={conflict?.description}
            source={
              MarketplaceDepotPathLink
                ? React.createElement(MarketplaceDepotPathLink, {
                    entry: conflict,
                  })
                : undefined
            }
            testId="conflict-incoming-plugin"
          />
        </div>
        {error && (
          <div
            role="alert"
            className="p-3 mb-4 rounded-md bg-destructive/10 border border-destructive/20 text-destructive"
          >
            {error}
          </div>
        )}
        <div className="flex justify-end gap-3">
          <Button
            size="md"
            variant="secondary"
            onClick={onCancel}
            disabled={replacing}
            data-testid="cancel-plugin-install-conflict"
          >
            Cancel
          </Button>
          <Button
            size="md"
            variant="primary"
            onClick={onReplace}
            disabled={replacing}
            data-autofocus="true"
            data-testid="replace-conflicting-plugin"
          >
            {replacing ? "Replacing..." : "Replace"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
function PluginSourceCautionModal({
  caution: caution,
  onConfirm: onConfirm,
  onReviewContents: onReviewContents,
  onCancel: onCancel,
}) {
  var entry = caution.entry,
    cautions = caution.cautions,
    isSkill = isSkillCatalogEntry(entry),
    kind = isSkill ? "skill" : "plugin",
    displayName = entry.displayName || getCatalogEntryId(entry),
    marketplaceItemRoute = buildMarketplaceItemRoute(entry),
    MarketplaceDepotPathLink =
      useBuildBindings()?.internalModalsOnboarding?.MarketplaceDepotPathLink;
  return (
    <Modal
      isOpen
      onClose={onCancel}
      onSubmit={onConfirm}
      title={`Review ${kind} before installing`}
      className="bg-background rounded-lg max-w-md"
    >
      <div data-testid="plugin-source-caution-modal">
        <div className="text-secondary-foreground text-sm mb-4">
          {formatDepotCautionMessage(getGoogle3DepotPath(entry), kind)}
        </div>
        <div className="flex items-start gap-3 p-3 mb-4 rounded-lg border border-border/60 bg-muted/40">
          <CustomizationLogo
            src={entry.logo}
            name={displayName}
            className="w-10 h-10 rounded-lg"
            iconClassName="w-5 h-5 text-muted-foreground/60"
          />
          <div className="flex-1 min-w-0 flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-1.5 min-w-0">
              <span className="font-medium text-sm text-foreground truncate">{displayName}</span>
              {isSkill && <TagPill variant="muted">Skill</TagPill>}
              {cautions.map((item) => (
                <TagPill key={item} variant="warning">
                  {CAUTION_DISPLAY_LABELS[item]}
                </TagPill>
              ))}
            </div>
            {entry.description && (
              <div className="text-xs text-muted-foreground line-clamp-2">{entry.description}</div>
            )}
            {MarketplaceDepotPathLink
              ? React.createElement(MarketplaceDepotPathLink, {
                  entry: entry,
                })
              : undefined}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-3">
          {caution.onReviewContents ? (
            <Button
              size="md"
              variant="ghost"
              className="mr-auto"
              onClick={onReviewContents}
              data-testid="review-plugin-source-caution"
            >
              Review contents
            </Button>
          ) : (
            <Button
              asChild
              size="md"
              variant="ghost"
              className="mr-auto"
              data-testid="review-plugin-source-caution"
            >
              <Link
                to={marketplaceItemRoute.to}
                params={marketplaceItemRoute.params}
                search={marketplaceItemRoute.search}
                onClick={onReviewContents}
                className="no-underline"
              >
                Review contents
              </Link>
            </Button>
          )}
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
export function PluginReviewModals({ flow: flow }) {
  var pluginUnderReview = flow.pluginUnderReview,
    mcpUnderConfigReview = flow.mcpUnderConfigReview,
    sidecarUnderPermissionReview = flow.sidecarUnderPermissionReview,
    approveMcp = flow.approveMcp,
    approveSidecar = flow.approveSidecar,
    closeReview = flow.closeReview,
    installConflict = flow.installConflict,
    replaceConflictingPlugin = flow.replaceConflictingPlugin,
    dismissInstallConflict = flow.dismissInstallConflict,
    sourceCaution = flow.sourceCaution,
    confirmSourceCaution = flow.confirmSourceCaution,
    reviewSourceCautionContents = flow.reviewSourceCautionContents,
    dismissSourceCaution = flow.dismissSourceCaution;
  flow = flow.isLastReview ? "Enable" : "Save & Continue";
  return mcpUnderConfigReview ? (
    <McpConfigModal
      key={
        pluginUnderReview
          ? `${pluginUnderReview.path}/${mcpUnderConfigReview.serverName}`
          : mcpUnderConfigReview.serverName
      }
      isOpen
      title={`Configure ${mcpUnderConfigReview.serverName}`}
      description={`The ${mcpUnderConfigReview.serverName} MCP server requires configuration parameters before it can be started.`}
      variables={mcpUnderConfigReview.variables}
      initialValues={mcpUnderConfigReview.initialValues}
      confirmLabel={flow}
      onSave={approveMcp}
      onClose={closeReview}
    />
  ) : sidecarUnderPermissionReview ? (
    <DeclaredPermissionsModal
      key={sidecarUnderPermissionReview.sidecarId}
      isOpen
      sidecar={sidecarUnderPermissionReview}
      confirmLabel={flow}
      onConfirm={approveSidecar}
      onClose={closeReview}
    />
  ) : installConflict ? (
    <PluginInstallConflictModal
      conflict={installConflict}
      onReplace={() => {
        replaceConflictingPlugin();
      }}
      onCancel={dismissInstallConflict}
    />
  ) : sourceCaution ? (
    <PluginSourceCautionModal
      key={sourceCaution.catalogId}
      caution={sourceCaution}
      onConfirm={() => {
        confirmSourceCaution?.();
      }}
      onReviewContents={() => {
        reviewSourceCautionContents?.();
      }}
      onCancel={() => {
        dismissSourceCaution?.();
      }}
    />
  ) : (
    <></>
  );
}
export function useInstalledPluginById(pluginId) {
  var customizationsStore = useCustomizationsStore(),
    storeState = useStoreState(customizationsStore.provider);
  return {
    plugin: findPluginById(pluginId, storeState.installedPlugins),
    isLoading: storeState.isLoadingPlugins,
    error: storeState.error,
    refetch: customizationsStore.refresh,
  };
}
export function useInstalledPluginBySource(catalogEntry) {
  var customizationsStore = useCustomizationsStore(),
    storeState = useStoreState(customizationsStore.provider);
  return {
    plugin: findInstalledPluginBySource(catalogEntry, storeState.installedPlugins),
    isLoading: storeState.isLoadingPlugins,
    error: storeState.error,
    refetch: customizationsStore.refresh,
  };
}
function selectInstalledPluginName(storeState, pluginId) {
  return findPluginById(pluginId, storeState.installedPlugins)?.name;
}
export function useInstalledPluginName(pluginId) {
  var customizationsStore = useCustomizationsStore();
  return useObservableSelector(
    customizationsStore.provider,
    {
      selector: selectInstalledPluginName,
    },
    pluginId
  );
}
export function useInstalledSkills() {
  var customizationsStore = useCustomizationsStore(),
    storeState = useStoreState(customizationsStore.provider);
  return {
    installedSkills: storeState.installedSkills,
    isLoading: storeState.isLoadingSkills,
    refetch: customizationsStore.refresh,
  };
}
export function useCustomizationsActions() {
  var customizationsStore = useCustomizationsStore(),
    storeState = useStoreState(customizationsStore.provider);
  return {
    processingIds: storeState.processingIds,
    error: storeState.error,
    installPlugin: customizationsStore.installPlugin,
    uninstallPlugin: customizationsStore.uninstallPlugin,
    uninstallSkill: customizationsStore.uninstallSkill,
    togglePlugin: customizationsStore.togglePlugin,
  };
}
function createSidecarStatusInfo(item, pluginPath) {
  return create(cortexPb.SidecarStatusInfoSchema, {
    sidecarId: item.sidecarId,
    config: item.config,
    pluginPath: pluginPath,
  });
}
function resolvePluginSidecarStatuses(observableState, path, sidecars) {
  return path
    ? (observableState ?? []).filter((item) => item.pluginPath === path)
    : (sidecars ?? []).map((item) => createSidecarStatusInfo(item));
}
export function usePluginSidecarStatuses(path, sidecars) {
  var extensibility = useFeatureManager().get("extensibility"),
    observableState = useObservableState(extensibility?.provider);
  return React.useMemo(
    () => resolvePluginSidecarStatuses(observableState, path, sidecars),
    [observableState, path, sidecars]
  );
}
function buildCustomizationAnalyticsIds(customization_id, marketplace) {
  if (!customization_id) return {};
  customization_id = {
    customization_id: customization_id,
  };
  if (marketplace) {
    customization_id.marketplace = marketplace;
  }
  return customization_id;
}
function buildCustomizationEventExtra(customization) {
  var placement = customization.placement;
  if (placement) {
    var shelfId = placement.shelfId;
    placement = {
      origin: placement.origin,
      position: placement.position.toString(),
      ...(shelfId
        ? {
            shelf_id: shelfId,
          }
        : {}),
    };
  } else placement = {};
  return {
    ...buildCustomizationAnalyticsIds(customization.id, customization.marketplace),
    kind: customization.kind,
    surface: customization.surface,
    ...placement,
  };
}
function buildBundleClickSourceExtra(bundle_id) {
  return bundle_id
    ? {
        click_source: "bundle_batch",
        bundle_id: bundle_id,
      }
    : {
        click_source: "single",
      };
}
export function useCustomizationsAnalytics() {
  var logClickEvent = useLogClickEvent(),
    { logEvent: logEvent } = useLogEvent();
  return React.useMemo(
    () => ({
      logInstall: (customization) => {
        logClickEvent(analyticsEvents.CUSTOMIZATION_INSTALL_CLICK, "customization_install_button", {
          extra: {
            ...buildCustomizationEventExtra(customization),
            ...buildBundleClickSourceExtra(customization.bundleId),
          },
        });
      },
      logUninstall: (customization) => {
        logClickEvent(
          analyticsEvents.CUSTOMIZATION_UNINSTALL_CLICK,
          "customization_uninstall_button",
          {
            extra: {
              ...buildCustomizationEventExtra(customization),
              ...buildBundleClickSourceExtra(customization.bundleId),
            },
          }
        );
      },
      logDetailOpen: (customization, installed) => {
        logClickEvent(analyticsEvents.CUSTOMIZATION_DETAIL_OPEN, "customization_card", {
          extra: {
            ...buildCustomizationEventExtra(customization),
            installed: String(installed),
          },
        });
      },
      logShare: (id, marketplace) => {
        logClickEvent(analyticsEvents.CUSTOMIZATION_SHARE, "customization_share_button", {
          extra: buildCustomizationAnalyticsIds(id, marketplace),
        });
      },
      logShowMore: (origin, shelf_id) => {
        logClickEvent(analyticsEvents.CUSTOMIZATION_SHOW_MORE, "customization_show_more_button", {
          extra: {
            origin: origin,
            ...(shelf_id
              ? {
                  shelf_id: shelf_id,
                }
              : {}),
          },
        });
      },
      logTabToggle: (tab) => {
        logClickEvent(
          analyticsEvents.CUSTOMIZATIONS_TAB_TOGGLE,
          "customizations_tab_toggle_button",
          {
            extra: {
              tab: tab,
            },
          }
        );
      },
      logCategoryFilter: (category_id, selected) => {
        logClickEvent(
          analyticsEvents.MARKETPLACE_CATEGORY_FILTER,
          "marketplace_category_filter_menu_item",
          {
            extra: {
              category_id: category_id,
              selected: String(selected),
            },
          }
        );
      },
      logSearch: (tab, query) => {
        var extra = {
          ui_location: "customizations_search_input",
          tab: tab,
        };
        if (tab === "browse") {
          extra.query = query.slice(0, 100);
        }
        logEvent(analyticsEvents.CUSTOMIZATIONS_SEARCH, {
          extra: extra,
        });
      },
      logPermissionsReview: (action, remaining) => {
        logClickEvent(analyticsEvents.PLUGIN_PERMISSIONS_REVIEW, "plugin_permissions_modal", {
          extra: {
            action: action,
            remaining: remaining.toString(),
          },
        });
      },
      logCatalogLoadOutcome: (outcome) => {
        logEvent(analyticsEvents.MARKETPLACE_CATALOG_LOAD_OUTCOME, {
          extra: {
            status: outcome.status,
            entry_count: outcome.entryCount.toString(),
            shelf_count: outcome.shelfCount.toString(),
            duration_ms: Math.round(outcome.durationMs).toString(),
          },
        });
      },
      logDetailLoadOutcome: (outcome) => {
        logEvent(analyticsEvents.CUSTOMIZATION_DETAIL_LOAD_OUTCOME, {
          extra: {
            ...buildCustomizationAnalyticsIds(outcome.id, outcome.marketplace),
            status: outcome.status,
            has_preview: String(outcome.hasPreview),
            has_readme: String(outcome.hasReadme),
            duration_ms: Math.round(outcome.durationMs).toString(),
          },
        });
      },
      logBundleDetailLoadOutcome: (outcome) => {
        var extra = {
          bundle_id: outcome.bundleId,
          status: outcome.status,
          duration_ms: Math.round(outcome.durationMs).toString(),
        };
        if (outcome.marketplace) {
          extra.marketplace = outcome.marketplace;
        }
        logEvent(analyticsEvents.BUNDLE_DETAIL_LOAD_OUTCOME, {
          extra: extra,
        });
      },
      logAutoResume: (customization, outcome) => {
        logEvent(analyticsEvents.PLUGIN_CARD_AUTO_RESUME, {
          extra: {
            ...buildCustomizationEventExtra(customization),
            outcome: outcome,
          },
        });
      },
    }),
    [logClickEvent, logEvent]
  );
}
export function formatDiscoverySources(label) {
  var sources = [],
    set = new Set();
  for (let { category: category, source: source } of label) {
    label = DISCOVERY_CATEGORY_LABELS.get(category);
    if (!label) continue;
    let path = category === cortexPb.DiscoveryCategory.BUILTIN ? "" : source,
      key = `${label}\u0000${path}`;
    if (!set.has(key)) {
      set.add(key);
      sources.push({
        source: source,
        label: label,
        path: path,
      });
    }
  }
  return sources;
}
export function hasDiscoverySources(sources) {
  return formatDiscoverySources(sources).length > 0;
}
export function formatPluginCount(memberCount) {
  return `${memberCount} ${memberCount === 1 ? "plugin" : "plugins"}`;
}
export function formatBundleInstallSummary({
  memberCount: memberCount,
  remainingCount: remainingCount,
  allInstalled: allInstalled,
}) {
  var countLabel = formatPluginCount(memberCount);
  return allInstalled
    ? `${countLabel}, all already installed. Adding the bundle installs plugins it gains later.`
    : remainingCount === 0
      ? `${countLabel}. Adding the bundle installs plugins it gains later.`
      : remainingCount >= memberCount
        ? memberCount === 1
          ? `${countLabel}. Add bundle installs it.`
          : `${countLabel}. Add bundle installs all of them.`
        : `${countLabel}. Add bundle installs ${remainingCount}; the ones you already have stay as they are.`;
}
export function getCanonicalPluginId(plugin) {
  return plugin.installedFrom?.id || getPluginId(plugin);
}
export function getBundleMemberCautions(bundle, installedPlugins, installedSkills, processingIds) {
  return findInstalledBundle(bundle.id, installedPlugins)
    ? []
    : bundle.members.flatMap((member) => {
        var customizationInstallState = resolveCustomizationInstallState(
            member,
            installedPlugins,
            installedSkills,
            processingIds
          ),
          cautions = getDepotPathCautions(getGoogle3DepotPath(member));
        return customizationInstallState.id &&
          !customizationInstallState.installed &&
          !customizationInstallState.isSkill &&
          cautions.length > 0
          ? [
              {
                member: member,
                name: member.displayName || customizationInstallState.id,
                cautions: cautions,
              },
            ]
          : [];
      });
}
export function findInstalledBundle(bundleId, installedPlugins) {
  if (bundleId)
    return installedPlugins.find(
      (item) => isPluginBundle(item) && getCanonicalPluginId(item) === bundleId
    );
}
function getDisabledBundleMemberIds(bundlePlugin, installedPlugins) {
  var pluginId = getPluginId(bundlePlugin);
  if (!pluginId) return [];
  var excludedPlugins = bundlePlugin.userConfig?.bundle?.excludedPlugins ?? {};
  return installedPlugins
    .filter(
      (item) =>
        !isPluginBundle(item) &&
        item.disabled &&
        (item.installedFrom?.bundleIds ?? []).includes(pluginId) &&
        !excludedPlugins[item.installedFrom?.id ?? ""]
    )
    .map(getPluginId)
    .filter(Boolean);
}
export function buildBundleFromInstalledPlugin(plugin, installedPlugins) {
  var marketplace = plugin.installedFrom?.marketplace || "google3",
    bundleMembers = plugin.bundleMembers ?? [],
    members = bundleMembers
      .map((id) => {
        var memberPlugin = installedPlugins.find(
          (item) => !isPluginBundle(item) && item.installedFrom?.id === id
        );
        if (memberPlugin)
          return create(MarketplaceCustomizationSchema, {
            id: id,
            marketplace: memberPlugin.installedFrom?.marketplace || marketplace,
            displayName: memberPlugin.displayName || memberPlugin.name,
            description: memberPlugin.description,
            logo: memberPlugin.logo,
          });
      })
      .filter((item) => !!item);
  return {
    marketplace: marketplace,
    id: getCanonicalPluginId(plugin),
    displayName: plugin.displayName || plugin.name,
    description: plugin.description,
    logo: plugin.logo,
    repository: plugin.repository,
    memberIds: bundleMembers,
    memberCount: bundleMembers.length,
    members: members,
  };
}
export function resolveCustomizationInstallState(
  inclusionSources,
  installedPlugin,
  preinstalled,
  processing
) {
  var id = getCatalogEntryId(inclusionSources),
    isSkill = isSkillCatalogEntry(inclusionSources),
    installedSkill = isSkill ? findInstalledSkill(inclusionSources, preinstalled) : undefined;
  installedPlugin = isSkill
    ? undefined
    : findInstalledPluginBySource(inclusionSources, installedPlugin);
  inclusionSources = isSkill ? getSkillDiscoverySources(inclusionSources, preinstalled) : [];
  preinstalled = !installedSkill && hasDiscoverySources(inclusionSources);
  var isBuiltin = installedPlugin ? isBuiltinPluginPath(installedPlugin.path) : false,
    installed = isSkill ? !(!installedSkill && !preinstalled) : !!installedPlugin,
    canUninstall = !preinstalled && (installedPlugin ? !isBuiltin : !!installedSkill),
    installDir = "";
  if (installedSkill) {
    installDir = getInstalledSkillDir(installedSkill);
  } else {
    if (installedPlugin) {
      installDir = getPluginId(installedPlugin);
    }
  }
  processing = processing.has(id) || (!!installDir && processing.has(installDir));
  return {
    id: id,
    isSkill: isSkill,
    installedSkill: installedSkill,
    installedPlugin: installedPlugin,
    inclusionSources: inclusionSources,
    preinstalled: preinstalled,
    isBuiltin: isBuiltin,
    installed: installed,
    canUninstall: canUninstall,
    installDir: installDir,
    processing: processing,
  };
}
export function resolveBundleInstallState(
  bundle,
  installedPlugins,
  installedSkills,
  processingIds
) {
  var installedBundlePlugin = findInstalledBundle(bundle.id, installedPlugins),
    bundleInstallDir = installedBundlePlugin ? getPluginId(installedBundlePlugin) : "",
    memberStates = bundle.members.map((member) =>
      resolveCustomizationInstallState(member, installedPlugins, installedSkills, processingIds)
    );
  return {
    installedBundlePlugin: installedBundlePlugin,
    bundleInstallDir: bundleInstallDir,
    isSubscribed: !!installedBundlePlugin,
    bundleDisabled: !!installedBundlePlugin?.disabled,
    allInstalled: memberStates.length > 0 && memberStates.every((item) => item.installed),
    remainingCount: memberStates.filter((item) => item.id && !item.installed).length,
    isBusy:
      processingIds.has(bundle.id) ||
      (!!bundleInstallDir && processingIds.has(bundleInstallDir)) ||
      memberStates.some((item) => item.processing),
  };
}
export function onReviewContents() {}
function advancePluginReviewQueue(id, approved) {
  return (remainingMcps) => {
    var [current, ...rest] = remainingMcps;
    if (current?.id !== id) return remainingMcps;
    if (!approved) return rest;
    remainingMcps =
      current.remainingMcps.length > 0 ? current.remainingMcps.slice(1) : current.remainingMcps;
    var remainingSidecars =
      current.remainingMcps.length === 0
        ? current.remainingSidecars.slice(1)
        : current.remainingSidecars;
    return remainingMcps.length > 0 || remainingSidecars.length > 0
      ? [
          {
            ...current,
            remainingMcps: remainingMcps,
            remainingSidecars: remainingSidecars,
          },
          ...rest,
        ]
      : rest;
  };
}
function enqueuePluginReview(queue, entry) {
  return queue.some((item) => item.plugin.path === entry.plugin.path) ? queue : [...queue, entry];
}
export function usePluginInstallFlow({
  togglePlugin: togglePlugin,
  installPlugin: installPlugin,
  onInstallComplete: onInstallComplete,
}) {
  var latestRef4 = useLatestRef4(onInstallComplete);
  onInstallComplete = useFeatureManager().get("extensibility");
  var provider = onInstallComplete?.provider,
    observableState = useObservableState(provider),
    observableState2 = useObservableState(onInstallComplete?.showDeclaredPermissions) ?? false,
    { getPlugin: getPlugin, jetboxWriteState: jetboxWriteState } = useAgentServiceContext(),
    { logPermissionsReview: logPermissionsReview } = useCustomizationsAnalytics(),
    optionalCustomizationsStore = useOptionalCustomizationsStore(),
    [reviewQueue, setReviewQueue] = React.useState([]),
    currentReview = reviewQueue[0],
    [installConflict, setInstallConflict] = React.useState(undefined),
    [sourceCaution, setSourceCaution] = React.useState(undefined),
    undefinedRef = React.useRef(undefined),
    resolveSourceCaution = React.useCallback((action) => {
      var pendingCaution = undefinedRef.current;
      if (pendingCaution) {
        undefinedRef.current = undefined;
        if (action === "review")
          pendingCaution.caution.onReviewContents?.(pendingCaution.caution.entry);
        setSourceCaution(undefined);
        pendingCaution.resolve(action === "confirm");
      }
    }, []),
    idRef = React.useRef(undefined),
    ref = React.useRef(new Set()),
    ref2 = React.useRef(new Map()),
    ref3 = React.useRef(0),
    enqueueReview = React.useCallback((plugin, remainingMcps, remainingSidecars, awaitReview) => {
      var id = ref3.current++;
      setReviewQueue((prev) =>
        enqueuePluginReview(prev, {
          id: id,
          plugin: plugin,
          remainingMcps: remainingMcps,
          remainingSidecars: remainingSidecars,
        })
      );
      return awaitReview
        ? new Promise((resolve) => {
            var resolvers = ref2.current.get(plugin.path) ?? [];
            resolvers.push(resolve);
            ref2.current.set(plugin.path, resolvers);
          })
        : Promise.resolve(true);
    }, []),
    remainingReviewCount =
      (currentReview?.remainingMcps.length ?? 0) + (currentReview?.remainingSidecars.length ?? 0),
    isLastReview = remainingReviewCount === 1,
    togglePluginWithReview = React.useCallback(
      async (plugin, enable, options) => {
        if (!enable) return togglePlugin(plugin, enable);
        var pluginMcpVariableSpecs = getPluginMcpVariableSpecs(plugin),
          sidecarsToReview = [];
        if (observableState2) {
          if (observableState === undefined) return false;
          sidecarsToReview = resolvePluginSidecarStatuses(observableState, plugin.path).filter(
            (item) => hasDeclaredSidecarPermissions(item.config)
          );
        }
        return pluginMcpVariableSpecs.length === 0 && sidecarsToReview.length === 0
          ? togglePlugin(plugin, enable)
          : enqueueReview(plugin, pluginMcpVariableSpecs, sidecarsToReview, options?.awaitReview);
      },
      [observableState, observableState2, togglePlugin, enqueueReview]
    ),
    reviewInstalledPlugin = React.useCallback(
      async (pluginId, options) => {
        let notifyCatalogId = options?.notifyCatalogId,
          notifyComplete = () => {
            if (notifyCatalogId) {
              latestRef4.current?.(notifyCatalogId);
            }
            return true;
          },
          cachedPlugin = optionalCustomizationsStore
            ? findPluginById(
                pluginId,
                optionalCustomizationsStore.provider.getState().installedPlugins
              )
            : undefined,
          plugin =
            options?.expectedCatalogId &&
            cachedPlugin?.installedFrom?.id !== options.expectedCatalogId
              ? undefined
              : cachedPlugin;
        if (!plugin && getPlugin)
          try {
            plugin = (
              await getPlugin({
                pluginId: pluginId,
              })
            ).plugin;
          } catch {
            undefined;
            return notifyComplete();
          }
        if (!plugin) return notifyComplete();
        let pluginMcpVariableSpecs = getPluginMcpVariableSpecs(plugin);
        pluginId = [];
        if (observableState2) {
          let declaredSidecars = (plugin.sidecars ?? []).filter((item) =>
            hasDeclaredSidecarPermissions(item.config)
          );
          if (declaredSidecars.length > 0) {
            let path = plugin.path,
              map = new Map(
                resolvePluginSidecarStatuses(provider?.getState() ?? [], path).map((item) => [
                  item.sidecarId,
                  item,
                ])
              );
            pluginId = declaredSidecars.map(
              (item) => map.get(item.sidecarId) ?? createSidecarStatusInfo(item, path)
            );
          }
        }
        if (pluginMcpVariableSpecs.length === 0 && pluginId.length === 0) return notifyComplete();
        if (!notifyCatalogId || !latestRef4.current)
          return enqueueReview(plugin, pluginMcpVariableSpecs, pluginId, options?.awaitReview);
        let reviewPromise = enqueueReview(plugin, pluginMcpVariableSpecs, pluginId, true);
        reviewPromise.then((result) => {
          if (result) {
            latestRef4.current?.(notifyCatalogId);
          }
        });
        return options?.awaitReview ? reviewPromise : true;
      },
      [
        getPlugin,
        observableState2,
        provider,
        optionalCustomizationsStore,
        enqueueReview,
        latestRef4,
      ]
    ),
    reviewInstalledPlugins = React.useCallback(
      async (pluginIds) => {
        for (let pluginId of pluginIds) {
          if (pluginId) await reviewInstalledPlugin(pluginId);
        }
      },
      [reviewInstalledPlugin]
    );
  onInstallComplete = React.useCallback(
    async (plugin, enable, options) => {
      if (!enable || !isPluginBundle(plugin) || !optionalCustomizationsStore)
        return togglePluginWithReview(plugin, enable, options);
      if (!(await togglePlugin(plugin, true))) return false;
      await optionalCustomizationsStore.refresh();
      await reviewInstalledPlugins(
        getDisabledBundleMemberIds(
          plugin,
          optionalCustomizationsStore.provider.getState().installedPlugins
        )
      );
      return true;
    },
    [optionalCustomizationsStore, togglePluginWithReview, reviewInstalledPlugins, togglePlugin]
  );
  var requestInstallPlugin = React.useCallback(
      async (catalogId, optionsOrBundleId) => {
        if (!installPlugin) return false;
        let options = typeof optionsOrBundleId === "object" ? optionsOrBundleId : undefined,
          bundleId = typeof optionsOrBundleId === "string" ? optionsOrBundleId : options?.bundleId,
          awaitReview = options?.awaitReview,
          notifyOnComplete = options?.notifyOnComplete ?? true,
          catalogEntry = options?.catalogEntry;
        if (!(options?.skipCautionReview ?? false) && catalogEntry) {
          let cautions = getDepotPathCautions(getGoogle3DepotPath(catalogEntry));
          if (cautions.length > 0) {
            if (undefinedRef.current) return false;
            let caution = {
              catalogId: catalogId,
              entry: catalogEntry,
              cautions: cautions,
              onReviewContents: options?.onReviewContents,
            };
            if (
              !(await new Promise((resolve) => {
                undefinedRef.current = {
                  caution: caution,
                  resolve: resolve,
                };
                setSourceCaution(caution);
              }))
            )
              return false;
          }
        }
        options?.onInstallStart?.();
        let installedPluginId = await installPlugin(catalogId, bundleId, (conflict) => {
          setInstallConflict({
            ...conflict,
            catalogId: catalogId,
            bundleId: bundleId,
            notifyOnComplete: notifyOnComplete,
            replacing: false,
          });
        });
        return installedPluginId
          ? catalogEntry && isSkillCatalogEntry(catalogEntry)
            ? (notifyOnComplete && latestRef4.current?.(catalogId), true)
            : reviewInstalledPlugin(installedPluginId, {
                expectedCatalogId: catalogId,
                awaitReview: awaitReview,
                notifyCatalogId: notifyOnComplete ? catalogId : undefined,
              })
          : false;
      },
      [installPlugin, reviewInstalledPlugin, latestRef4]
    ),
    approveMcp = React.useCallback(
      async (vars) => {
        if (
          currentReview &&
          currentReview.remainingMcps.length !== 0 &&
          !ref.current.has(currentReview.id)
        ) {
          var mcpSpec = currentReview.remainingMcps[0],
            pluginId = getPluginId(currentReview.plugin);
          if (
            pluginId &&
            jetboxWriteState &&
            (await jetboxWriteState(createPluginMcpVarsRequest(pluginId, mcpSpec.serverName, vars)),
            ref.current.has(currentReview.id))
          )
            return;
          if (isLastReview && !(await togglePlugin(currentReview.plugin, true)))
            throw Error(`Failed to enable plugin ${currentReview.plugin.name}`);
          if (!ref.current.has(currentReview.id)) {
            logPermissionsReview("approved", remainingReviewCount - 1);
            idRef.current = currentReview.id;
          }
        }
      },
      [
        currentReview,
        isLastReview,
        remainingReviewCount,
        togglePlugin,
        jetboxWriteState,
        logPermissionsReview,
      ]
    ),
    approveSidecar = React.useCallback(async () => {
      if (currentReview && !ref.current.has(currentReview.id)) {
        if (isLastReview && !(await togglePlugin(currentReview.plugin, true)))
          throw Error(`Failed to enable plugin ${currentReview.plugin.name}`);
        if (!ref.current.has(currentReview.id)) {
          logPermissionsReview("approved", remainingReviewCount - 1);
          idRef.current = currentReview.id;
        }
      }
    }, [currentReview, isLastReview, remainingReviewCount, togglePlugin, logPermissionsReview]),
    closeReview = React.useCallback(() => {
      if (currentReview && !ref.current.has(currentReview.id)) {
        var wasApproved = idRef.current === currentReview.id;
        idRef.current = undefined;
        if (!wasApproved) {
          logPermissionsReview("cancelled", remainingReviewCount - 1);
        }
        if (!wasApproved || isLastReview) {
          ref.current.add(currentReview.id);
          let resolvers = ref2.current.get(currentReview.plugin.path);
          ref2.current.delete(currentReview.plugin.path);
          resolvers?.forEach((item) => {
            item(wasApproved);
          });
        }
        setReviewQueue(advancePluginReviewQueue(currentReview.id, wasApproved));
      }
    }, [currentReview, isLastReview, remainingReviewCount, logPermissionsReview]),
    replaceConflictingPlugin = React.useCallback(async () => {
      if (installConflict && !installConflict.replacing && optionalCustomizationsStore) {
        var installDir = installConflict.installDir,
          catalogId = installConflict.catalogId,
          bundleId = installConflict.bundleId,
          notifyOnComplete = installConflict.notifyOnComplete;
        setInstallConflict((prev) =>
          prev?.installDir === installDir
            ? {
                ...prev,
                replacing: true,
                error: undefined,
              }
            : prev
        );
        var replaced =
            (await optionalCustomizationsStore.uninstallPlugin(installDir)) &&
            (await requestInstallPlugin(catalogId, {
              bundleId: bundleId,
              notifyOnComplete: notifyOnComplete,
              skipCautionReview: true,
            })),
          error = optionalCustomizationsStore.provider.getState().error ?? undefined;
        setInstallConflict((prev) =>
          prev?.installDir !== installDir
            ? prev
            : replaced
              ? undefined
              : {
                  ...prev,
                  replacing: false,
                  error: error,
                }
        );
      }
    }, [installConflict, optionalCustomizationsStore, requestInstallPlugin]),
    dismissInstallConflict = React.useCallback(() => {
      setInstallConflict((prev) => (prev?.replacing ? prev : undefined));
    }, []),
    confirmSourceCaution = React.useCallback(() => {
      resolveSourceCaution("confirm");
    }, [resolveSourceCaution]),
    reviewSourceCautionContents = React.useCallback(() => {
      resolveSourceCaution("review");
    }, [resolveSourceCaution]),
    dismissSourceCaution = React.useCallback(() => {
      resolveSourceCaution("cancel");
    }, [resolveSourceCaution]);
  return {
    pluginUnderReview: currentReview?.plugin,
    sidecarUnderPermissionReview:
      (currentReview?.remainingMcps.length ?? 0) === 0
        ? currentReview?.remainingSidecars[0]
        : undefined,
    mcpUnderConfigReview: currentReview?.remainingMcps[0],
    isLastReview: isLastReview,
    requestTogglePlugin: onInstallComplete,
    requestInstallPlugin: requestInstallPlugin,
    reviewInstalledPlugins: reviewInstalledPlugins,
    approveSidecar: approveSidecar,
    approveMcp: approveMcp,
    closeReview: closeReview,
    installConflict: installConflict,
    replaceConflictingPlugin: replaceConflictingPlugin,
    dismissInstallConflict: dismissInstallConflict,
    sourceCaution: sourceCaution,
    confirmSourceCaution: confirmSourceCaution,
    reviewSourceCautionContents: reviewSourceCautionContents,
    dismissSourceCaution: dismissSourceCaution,
  };
}
export function PluginSuggestionCard({
  catalogId: catalogId2,
  isCloudChat = false,
  DetailModal: DetailModal,
  onInstalled: onInstalled,
}) {
  var [detailModalMode, setDetailModalMode] = React.useState(),
    { plugin: plugin, isLoading: isLoading } = useInstalledPluginById(catalogId2),
    {
      catalogEntry: catalogEntry,
      isLoading: isLoading2,
      failed: failed,
    } = useMarketplaceCatalogEntry(plugin?.installedFrom?.id || catalogId2),
    isSkill = isSkillCatalogEntry(catalogEntry),
    { plugin: plugin2, isLoading: isLoading3 } = useInstalledPluginBySource(
      isSkill ? undefined : catalogEntry
    ),
    installedPlugin = isSkill ? undefined : (plugin ?? plugin2),
    isInstallLoading = isLoading || isLoading3,
    { installedSkills: installedSkills, isLoading: isLoading4 } = useInstalledSkills(),
    { installPlugin: installPlugin, togglePlugin: togglePlugin } = useCustomizationsActions(),
    [isInstalling, setIsInstalling] = React.useState(false),
    [awaitingReady, setAwaitingReady] = React.useState(false),
    [startTimedOut, setStartTimedOut] = React.useState(false),
    [pendingInstalledInfo, setPendingInstalledInfo] = React.useState(),
    onInstallComplete = useMcpServerStates().states,
    M = useFeatureManager().get("customizations"),
    N = M?.pluginSources ?? "local";
  M = isRemoteCustomizations(M);
  N = N === "remote" || (!M && isCloudChat && N !== "local");
  var pluginDir = installedPlugin ? getPluginId(installedPlugin) : undefined;
  isCloudChat = React.useMemo(
    () =>
      [
        installedPlugin?.name,
        installedPlugin?.displayName,
        pluginDir,
        catalogEntry?.displayName,
        catalogEntry?.id,
        catalogEntry?.id.split("/").pop(),
        catalogId2,
      ].filter((item) => !!item),
    [installedPlugin, pluginDir, catalogEntry, catalogId2]
  );
  var pluginConnections = usePluginConnections({
      pluginDir: pluginDir,
      pluginIds: isCloudChat,
    }),
    forceDisabled = getCatalogEntryId(catalogEntry);
  isCloudChat = !catalogEntry && !installedPlugin && !!pluginConnections.cloud;
  var isCloudMode = N || (M && isCloudChat),
    catalogId =
      (isCloudChat ? pluginConnections.cloud?.pluginId : undefined) ||
      forceDisabled ||
      pluginDir ||
      catalogId2,
    name = isCloudChat
      ? pluginConnections.cloud?.displayName || catalogId2
      : catalogEntry?.displayName || installedPlugin?.name || forceDisabled || catalogId2;
  forceDisabled = isSkill ? findInstalledSkill(catalogEntry, installedSkills) : undefined;
  var isInstalled = isSkill ? !!forceDisabled : !!installedPlugin;
  forceDisabled = !isCloudMode && !!installedPlugin?.forceDisabled;
  var isDisabled = !isCloudMode && !!installedPlugin?.disabled && !forceDisabled;
  isInstallLoading = isSkill ? isLoading4 : isInstallLoading;
  var flow = !!pluginConnections.local?.provider && !pluginConnections.local?.connected,
    ca =
      isSkill || isCloudMode || M
        ? "ready"
        : flow
          ? "signInRequired"
          : pluginDir && !pluginConnections.local
            ? "starting"
            : getPluginReadyStatus(installedPlugin, onInstallComplete),
    needsSignIn = isInstalled && !forceDisabled && !isDisabled && ca === "signInRequired",
    isReady =
      !isCloudMode &&
      isInstalled &&
      !forceDisabled &&
      !isDisabled &&
      !isInstallLoading &&
      (ca === "ready" || (ca === "starting" && startTimedOut)),
    getInstalledInfo = () => ({
      catalogId: catalogId,
      marketplace: catalogEntry?.marketplace ?? "",
      name: name,
      kind: isSkill ? "skill" : "plugin",
    });
  onInstallComplete = onInstalled
    ? () => {
        var installedInfo = getInstalledInfo();
        if (isSkill) {
          onInstalled(installedInfo);
        } else {
          setPendingInstalledInfo(installedInfo);
          setAwaitingReady(true);
        }
      }
    : undefined;
  flow = usePluginInstallFlow({
    togglePlugin: togglePlugin,
    installPlugin: installPlugin,
    onInstallComplete: onInstallComplete,
  });
  var requestInstallPlugin = flow.requestInstallPlugin,
    { logInstall: logInstall, logDetailOpen: logDetailOpen } = useCustomizationsAnalytics();
  React.useEffect(() => {
    if (pendingInstalledInfo && isReady) {
      setPendingInstalledInfo(undefined);
      onInstalled?.(pendingInstalledInfo);
    }
  }, [pendingInstalledInfo, isReady, onInstalled]);
  var isInstalledAndReady = isInstalled && !isDisabled && ca === "ready";
  React.useLayoutEffect(() => {
    if (awaitingReady) {
      if (isInstalledAndReady) {
        setAwaitingReady(false);
      } else {
        if (needsSignIn) {
          setAwaitingReady(false);
          announceToScreenReader(`${name} needs you to sign in before it can be used.`);
          if (DetailModal && document.hasFocus()) {
            setDetailModalMode((prev) => prev ?? "signIn");
          }
        }
      }
    }
  }, [awaitingReady, isInstalledAndReady, needsSignIn, name, DetailModal]);
  ca = awaitingReady && !isInstalledAndReady && !needsSignIn && !forceDisabled;
  React.useEffect(() => {
    if (awaitingReady && !isInstalling) {
      var timeoutId = setTimeout(() => {
        setAwaitingReady(false);
        setStartTimedOut(true);
      }, 15e3);
      return () => {
        clearTimeout(timeoutId);
      };
    }
  }, [awaitingReady, isInstalling]);
  if (
    isLoading2 ||
    (!catalogEntry && isLoading) ||
    ((N || !catalogEntry) && !pluginConnections.loaded)
  )
    return <PluginSuggestionCardLoading />;
  if (!catalogEntry && !installedPlugin && !pluginConnections.cloud)
    return (
      <div
        data-testid="plugin-suggestion-card-unavailable"
        className="my-2 flex items-center gap-2 text-sm text-muted-foreground"
      >
        <SymbolIcon name="info" size={16} />
        {failed
          ? "Couldn't load the suggested plugin."
          : "The suggested plugin isn't in the marketplace."}
      </div>
    );
  var isDiscoveredSkill =
      isSkill &&
      !isInstalled &&
      hasDiscoverySources(getSkillDiscoverySources(catalogEntry, installedSkills)),
    description = forceDisabled
      ? installedPlugin?.disabledReason || catalogEntry?.description
      : isDisabled
        ? "Disabled. Open the plugin page to finish setup."
        : needsSignIn
          ? "Sign in to finish setting up this plugin."
          : isCloudChat
            ? pluginConnections.cloud?.description
            : catalogEntry?.description || installedPlugin?.description,
    logo = isCloudChat ? pluginConnections.cloud?.logoUri : catalogEntry?.logo,
    analyticsInfo = {
      id: catalogId,
      marketplace:
        catalogEntry?.marketplace ?? installedPlugin?.installedFrom?.marketplace ?? "google3",
      kind: isSkill ? "skill" : "plugin",
      surface: "chat",
    },
    {
      to: to,
      params: params,
      search: search,
    } = isCloudChat
      ? {
          to: "/customizations/plugins/$pluginId",
          params: {
            pluginId: catalogId,
          },
          search: {
            source: "remote",
          },
        }
      : catalogEntry
        ? buildMarketplaceItemRoute(catalogEntry, installedPlugin)
        : {
            to: "/customizations/plugins/$pluginId",
            params: {
              pluginId: pluginDir || catalogId2,
            },
            search: {},
          };
  M = N ? (
    pluginConnections.cloud ? null : (
      <TagPill variant="muted">Local only</TagPill>
    )
  ) : isCloudChat && !M ? (
    <TagPill variant="muted">Remote only</TagPill>
  ) : null;
  N = isCloudMode ? !!pluginConnections.cloud?.connected : isInstalled || isDiscoveredSkill;
  var onReviewContents =
    DetailModal && !isCloudChat
      ? () => {
          logDetailOpen(analyticsInfo, isInstalled);
          setDetailModalMode("details");
        }
      : undefined;
  return (
    <div
      data-testid="plugin-suggestion-card"
      className="my-2 max-w-md rounded-xl border border-border"
    >
      <CustomizationCard
        compact
        name={name}
        description={description}
        logo={logo}
        userCount={isSkill ? undefined : catalogEntry?.userCount}
        to={to}
        params={params}
        search={search}
        onSelect={onReviewContents}
        onClick={
          onReviewContents
            ? undefined
            : () => {
                logDetailOpen(analyticsInfo, isInstalled);
              }
        }
        ariaLabel={`Open ${name}`}
        badge={isSkill ? <TagPill variant="muted">Skill</TagPill> : undefined}
        action={
          isInstallLoading ? (
            <ActionSkeleton variant="text" />
          ) : (!forceDisabled && !isDisabled) || ca ? (
            M ? (
              M
            ) : needsSignIn ? (
              DetailModal ? (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    logDetailOpen(analyticsInfo, isInstalled);
                    setDetailModalMode("signIn");
                    if (onInstalled && !pendingInstalledInfo) {
                      setPendingInstalledInfo({
                        ...getInstalledInfo(),
                        signedIn: true,
                      });
                    }
                  }}
                  aria-label={`Sign in to ${name}`}
                >
                  Sign in
                </Button>
              ) : (
                <TagPill
                  variant="muted"
                  title="Sign in to finish setting up this plugin."
                  className="pointer-events-none"
                >
                  Sign in needed
                </TagPill>
              )
            ) : (
              <InstallActionButton
                variant="text"
                installed={N && !ca}
                processing={isInstalling || ca}
                name={name}
                onInstall={() => {
                  if (isCloudMode) {
                    pluginConnections.signInCloud();
                  } else {
                    requestInstallPlugin(catalogId, {
                      awaitReview: true,
                      ...(catalogEntry
                        ? {
                            catalogEntry: catalogEntry,
                          }
                        : {}),
                      ...(onReviewContents
                        ? {
                            onReviewContents: onReviewContents,
                          }
                        : {}),
                      onInstallStart: () => {
                        logInstall(analyticsInfo);
                        setIsInstalling(true);
                        if (!isSkill) {
                          setAwaitingReady(true);
                          setStartTimedOut(false);
                        }
                      },
                    })
                      .then((result) => {
                        if (!(result || isSkill)) {
                          setAwaitingReady(false);
                        }
                      })
                      .finally(() => {
                        setIsInstalling(false);
                      });
                  }
                }}
              />
            )
          ) : (
            <PluginDisabledBadge
              disabled={!!installedPlugin?.disabled}
              forceDisabled={forceDisabled}
              disabledReason={installedPlugin?.disabledReason}
            />
          )
        }
      />
      {pluginConnections.error && (
        <p role="alert" className="px-3 pb-2 text-sm text-destructive m-0">
          {pluginConnections.error}
        </p>
      )}
      <PluginReviewModals flow={flow} />
      {DetailModal &&
        !isCloudChat &&
        React.createElement(DetailModal, {
          catalogId: catalogId,
          isOpen: detailModalMode !== undefined,
          openOnSignIn: detailModalMode === "signIn",
          pageRoute: {
            to: to,
            params: params,
            search: search,
          },
          onClose: () => {
            setDetailModalMode(undefined);
          },
          onInstalled: onInstallComplete,
        })}
    </div>
  );
}
export function __initModule() {
  KNOWN_JSDOC_TAGS = new Set(
    "param arg argument returns return throws exception deprecated template typeParam default see since example".split(
      " "
    )
  );
  NAMED_JSDOC_TAGS = new Set(["param", "arg", "argument", "template", "typeParam"]);
  BLANK_LINE_REGEX2 = /^[ \t]*$/;
  HORIZONTAL_RULE_REGEX = /^[ \t]*-{3,}[ \t]*$/;
  LONG_DASH_DIVIDER_REGEX = /^[ \t]*-{20,}[ \t]*$/;
  SHORT_DASH_DIVIDER_REGEX = /^[ \t]*-{3,19}[ \t]*$/;
  CODE_FENCE_START_REGEX = /^[ ]{0,3}(?:`{3,}|~{3,})/;
  MARKDOWN_HEADING_LINE_REGEX = /^[ \t]*#{1,6}(?:[ \t]|$)/;
  JSDOC_TAG_TOKEN_REGEX = /^@([A-Za-z][A-Za-z0-9_-]*)(?=$|[ \t\n])/;
  MARKDOWN_LINK_OR_AUTOLINK_REGEX = /\[[^\[\]\n]+\]\([^()\s]+\)|<https?:\/\/[^>\s]+>/i;
  MARKDOWN_OR_GOLINK_REGEX =
    /\[[^\[\]\n]+\]\([^()\s]+\)|<https?:\/\/[^>\s]+>|(?:^|[^A-Za-z0-9_./-])go\/[A-Za-z0-9_.-]+/i;
  MARKDOWN_BLOCK_SYNTAX_REGEX =
    /^[ \t]*(?:#{1,6}(?:[ \t]|$)|>[ \t]|[-*+][ \t]|\d+\.[ \t])|^[ ]{0,3}(?:`{3,}|~{3,})/m;
  MARKDOWN_ESCAPE_CHARS_REGEX = /[\\`*_{}[\]()#+\-.!~<>|]/g;
  EMPTY_JSDOC_BODY = {
    bodyMarkdown: "",
    tags: [],
    trailingMarkdown: "",
  };
  MODIFIER_AND_TAB_KEYS = new Set(["Meta", "Control", "Alt", "Shift", "Tab"]);
  containsDomNode = (container, node) => node instanceof Node && !!container?.contains(node);
  noopStoreSubscribe4 = () => () => {};
  EMPTY_TOKENIZED_LINES = [];
  Feature = ({
    fileUri: fileUri,
    fileContents: fileContents,
    languageId: languageId,
    highlightRange: highlightRange,
    vcsLineChanges: vcsLineChanges,
    tabId: tabId,
    onOpenUri: onOpenUri,
    panelScope: panelScope,
    onNavigateToFileLocation: onNavigateToFileLocation,
    selectionAccessorRef: selectionAccessorRef,
  }) => {
    var tokenizationService = useTokenizationState(),
      recordError = useRecordError(),
      featureManager = useFeatureManager(),
      enabled2 = featureManager.get("fileViewerKeyboardNavigation")?.enabled ?? false,
      enabled = featureManager.get("enhancedFileViewer")?.enabled ?? false,
      [wordWrapEnabled, setWordWrapEnabled] = useFileViewerWordWrap(),
      wordWrap = enabled ? wordWrapEnabled : true,
      isMac = useIsMac(),
      lineStarts = React.useMemo(() => {
        for (var starts = [0], index = 0; (index = fileContents.indexOf("\n", index)) !== -1;) {
          index++;
          starts.push(index);
        }
        return starts;
      }, [fileContents]),
      [highlightRange2, setHighlightRange] = React.useState(highlightRange),
      parentRef = React.useRef(null),
      ref = React.useRef(null);
    useClaimScrollContainer(parentRef);
    var {
        selection: selection,
        clearSelection: clearSelection,
        checkSelection: checkSelection,
        showSelection: showSelection,
      } = useTextSelection(parentRef),
      ref2 = React.useRef(() => {}),
      {
        scope: scope,
        pendingComments: pendingComments,
        commentsByLine: commentsByLine,
        commentsByEndLine: commentsByEndLine,
        activeDraftSelection: activeDraftSelection,
        activeDraftLine: activeDraftLine,
        handleStartComment: handleStartComment,
        handleCancelComment: handleCancelComment,
        handleSubmitComment: handleSubmitComment,
        handleEditComment: handleEditComment,
        handleDeleteComment: handleDeleteComment,
        activeCommentTarget: activeCommentTarget,
        handleActiveCommentTargetFocused: handleActiveCommentTargetFocused,
      } = useFileReviewComments(fileUri, {
        onStartComment: () => {
          ref2.current();
        },
        onCancelComment: () => {
          if (document.hasFocus()) {
            parentRef.current?.focus();
            requestAnimationFrame(() => {
              if (document.hasFocus()) {
                parentRef.current?.focus();
              }
            });
          }
        },
      }),
      handleStartComment2 = React.useCallback(
        (startLine, textSelection) => {
          handleStartComment({
            element: parentRef.current ?? document.createElement("div"),
            globalRect: new DOMRect(),
            localRect: new DOMRect(),
            viewportRect: parentRef.current?.getBoundingClientRect() ?? new DOMRect(),
            overlayRects: [],
            context: {
              startLine: startLine,
              endLine: startLine,
              beforeText: "",
              afterText: "",
              textSelection: textSelection,
            },
          });
        },
        [handleStartComment]
      ),
      { data: tokenizedLines = EMPTY_TOKENIZED_LINES, error: error } = useTokenizedLines({
        contents: fileContents,
        language: languageId,
        fileUri: fileUri,
        tokenizationService: tokenizationService,
        priorityStartLine: highlightRange2 ? highlightRange2.startLine + 1 : undefined,
        priorityEndLine: highlightRange2 ? highlightRange2.endLineInclusive + 1 : undefined,
      });
    React.useEffect(() => {
      if (error) {
        recordError(uiErrorIds.FILE_TOKENIZATION_FAILED, error);
      }
    }, [error, recordError]);
    var lineNumberWidth = React.useMemo(
        () => `${Math.max(3, String(tokenizedLines.length).length)}ch`,
        [tokenizedLines]
      ),
      lines = React.useMemo(() => fileContents.split("\n"), [fileContents]),
      contentHash = React.useMemo(() => hashStringCached(fileContents), [fileContents]),
      getLineText = React.useCallback((lineNumber) => lines[lineNumber - 1] ?? "", [lines]),
      lspSymbolHover = useLspSymbolHover({
        enabled: enabled,
        fileUri: fileUri,
        languageId: languageId,
        contentHash: contentHash,
        parentRef: parentRef,
        getLineText: getLineText,
        onOpenUri: onOpenUri,
      }),
      dismissHover = lspSymbolHover.dismissHover,
      foldRanges = React.useMemo(() => computeCodeFoldRanges(tokenizedLines), [tokenizedLines]),
      [foldedLines, setFoldedLines] = React.useState(new Set()),
      handleToggleFold = React.useCallback((lineNumber) => {
        setFoldedLines((prev) => {
          prev = new Set(prev);
          if (prev.has(lineNumber)) {
            prev.delete(lineNumber);
          } else {
            prev.add(lineNumber);
          }
          return prev;
        });
      }, []);
    React.useEffect(() => {
      if (highlightRange2) {
        let midLine =
          Math.floor((highlightRange2.startLine + highlightRange2.endLineInclusive) / 2) + 1;
        for (let [key, value] of foldRanges.entries()) {
          let startLine = key,
            foldRange = value;
          if (midLine > startLine && midLine <= foldRange.endLine) {
            setFoldedLines((prev) => {
              if (!prev.has(startLine)) return prev;
              prev = new Set(prev);
              prev.delete(startLine);
              return prev;
            });
          }
        }
      }
    }, [highlightRange2, foldRanges]);
    var activeComment = React.useMemo(() => {
        if (activeCommentTarget?.id)
          return pendingComments.find((item) => item.id === activeCommentTarget.id);
      }, [pendingComments, activeCommentTarget]),
      [prevActiveCommentId, setPrevActiveCommentId] = React.useState(undefined);
    if (
      activeCommentTarget?.id !== prevActiveCommentId &&
      (setPrevActiveCommentId(activeCommentTarget?.id), activeComment)
    ) {
      let endLine = activeComment.initialPositioning.endLine,
        nextFoldedLines = null;
      for (let [key, value] of foldRanges.entries()) {
        let startLine = key,
          foldRange = value;
        if (endLine > startLine && endLine <= foldRange.endLine && foldedLines.has(startLine)) {
          nextFoldedLines ||= new Set(foldedLines);
          nextFoldedLines.delete(startLine);
        }
      }
      if (nextFoldedLines) {
        setFoldedLines(nextFoldedLines);
      }
    }
    var virtualRows = React.useMemo(() => {
        var rows = [],
          set = new Set(),
          skipUntilLine = 0;
        tokenizedLines.forEach((line) => {
          var lineNumber = line.lineNumber;
          if (!(lineNumber <= skipUntilLine)) {
            var foldRange = foldRanges.get(lineNumber),
              folded = foldedLines.has(lineNumber) && !!foldRange;
            rows.push({
              type: "code_line",
              lineNumber: lineNumber,
              line: line,
              key: `line:${lineNumber}`,
              foldRange: foldRange,
              folded: folded,
            });
            if (folded && foldRange) {
              skipUntilLine = foldRange.endLine;
            }
            if (activeDraftLine === lineNumber) {
              rows.push({
                type: "comment_box",
                lineNumber: lineNumber,
                key: `draft:${lineNumber}`,
              });
            }
            if ((line = commentsByEndLine[lineNumber]) && line.length > 0) {
              line = line.filter((item) => !set.has(item.id));
              if (line.length > 0) {
                line.forEach((item) => {
                  set.add(item.id);
                });
                rows.push({
                  type: "comment_thread",
                  lineNumber: lineNumber,
                  comments: line,
                  key: `comments:${lineNumber}`,
                });
              }
            }
          }
        });
        return rows;
      }, [tokenizedLines, activeDraftLine, commentsByEndLine, foldRanges, foldedLines]),
      virtualizer = useVirtualizer({
        count: virtualRows.length,
        getScrollElement: () => parentRef.current,
        estimateSize: React.useCallback(
          (index) =>
            (index = virtualRows[index]) && index.type !== "code_line"
              ? index.type === "comment_box"
                ? 120
                : index.type === "comment_thread"
                  ? 80 * index.comments.length
                  : 20
              : 20,
          [virtualRows]
        ),
        getItemKey: React.useCallback((index) => virtualRows[index]?.key ?? index, [virtualRows]),
        overscan: 10,
      }),
      visibleItemKeys = JSON.stringify(virtualizer.getVirtualItems().map((item) => item.key)),
      scrollLineIntoView = React.useCallback(
        (lineNumber, align = "auto") => {
          var index = virtualRows.findIndex(
            (item) => item.type === "code_line" && item.lineNumber === lineNumber
          );
          if (index !== -1) {
            virtualizer.scrollToIndex(index, {
              align: align,
            });
          }
        },
        [virtualRows, virtualizer]
      );
    useClaimCustomFind();
    var fileViewerFindHighlights = useFileViewerFindHighlights({
        fileContents: fileContents,
        lineStarts: lineStarts,
        parentRef: parentRef,
        scrollLineIntoView: scrollLineIntoView,
      }),
      onSelectAll = React.useCallback(() => {
        var parent = parentRef.current;
        if (parent && tokenizedLines.length !== 0) {
          var boundingClientRect = parent.querySelector(".code-caret")?.getBoundingClientRect();
          showSelection({
            element: document.createElement("div"),
            ...computeSelectionPopupAnchor(parent, boundingClientRect),
            overlayRects: [],
            context: {
              startLine: 1,
              endLine: tokenizedLines.length,
              beforeText: "",
              afterText: "",
              textSelection: fileContents,
              hasLineNumbers: true,
            },
          });
        }
      }, [parentRef, tokenizedLines.length, fileContents, showSelection]),
      {
        cursor: cursor,
        selectionRange: selectionRange,
        handleKeyDown: handleKeyDown,
        handleMouseDown: handleMouseDown,
        setSelection: setSelection,
        clearSelection: clearSelection2,
      } = useFileViewerSelection({
        enabled: enabled2,
        tokenizedLines: tokenizedLines,
        parentRef: parentRef,
        checkSelection: checkSelection,
        scrollLineIntoView: scrollLineIntoView,
        isMac: isMac,
        onSelectAll: onSelectAll,
      });
    ref2.current = clearSelection2;
    React.useLayoutEffect(() => {
      if (highlightRange2 && virtualRows.length > 0) {
        scrollLineIntoView(
          Math.floor((highlightRange2.startLine + highlightRange2.endLineInclusive) / 2) + 1,
          "center"
        );
      }
    }, [highlightRange2, virtualRows.length, scrollLineIntoView]);
    React.useLayoutEffect(() => {
      if (activeComment && virtualRows.length > 0) {
        let index = virtualRows.findIndex(
          (item) =>
            (item.type === "comment_thread" &&
              item.comments.some((comment) => comment.id === activeComment.id)) ||
            (item.type === "code_line" &&
              item.lineNumber === activeComment.initialPositioning.endLine)
        );
        if (index !== -1) {
          virtualizer.scrollToIndex(index, {
            align: "center",
          });
        }
      }
    }, [activeComment, virtualRows, virtualizer]);
    var ref3 = React.useRef(null);
    React.useEffect(() => {
      if (activeDraftLine == null) ref3.current = null;
      else if (ref3.current !== activeDraftLine) {
        var index = virtualRows.findIndex((item) => item.type === "comment_box");
        if (index !== -1) {
          virtualizer.scrollToIndex(index, {
            align: "auto",
          });
          ref3.current = activeDraftLine;
        }
      }
    }, [activeDraftLine, virtualRows, virtualizer]);
    var [clickedPosition, setClickedPosition] = React.useState(null);
    React.useEffect(() => {
      if (highlightRange2 && parentRef.current) {
        let line = highlightRange2.startLine + 1,
          line2 = highlightRange2.endLineInclusive + 1;
        var startEl = parentRef.current.querySelector(`[data-line-number="${line}"] .line-content`),
          endEl = parentRef.current.querySelector(`[data-line-number="${line2}"] .line-content`);
        if (startEl && endEl) {
          let hasStartCol =
              highlightRange2.startCol !== undefined && Number.isFinite(highlightRange2.startCol),
            col = hasStartCol
              ? Math.min(
                  Math.max(0, Math.trunc(highlightRange2.startCol)),
                  getLineText(line).length
                )
              : 0,
            col2 =
              highlightRange2.endCol !== undefined && Number.isFinite(highlightRange2.endCol)
                ? Math.min(
                    Math.max(line === line2 ? col : 0, Math.trunc(highlightRange2.endCol)),
                    getLineText(line2).length
                  )
                : hasStartCol && line === line2
                  ? col
                  : getLineText(line2).length;
          setClickedPosition((prev) =>
            prev?.uri !== fileUri || prev.line !== line || (hasStartCol && prev.col !== col)
              ? {
                  uri: fileUri,
                  line: line,
                  col: col,
                }
              : prev
          );
          if (enabled2)
            setSelection(
              {
                line: line,
                col: col,
              },
              {
                line: line2,
                col: col2,
              }
            );
          else {
            let range = document.createRange();
            if (hasStartCol) {
              startEl = startEl.querySelector("[data-line-tokens]") ?? startEl;
              endEl = endEl.querySelector("[data-line-tokens]") ?? endEl;
              startEl = resolveTextOffset(startEl, col);
              endEl = resolveTextOffset(endEl, col2);
              range.setStart(startEl.node, startEl.offset);
              range.setEnd(endEl.node, endEl.offset);
            } else {
              range.setStartBefore(startEl);
              range.setEndAfter(endEl);
            }
            if ((endEl = window.getSelection())) {
              endEl.removeAllRanges();
              if (!hasStartCol || line !== line2 || col2 > col) endEl.addRange(range);
            }
            if (!hasStartCol || line !== line2 || col2 > col) {
              checkSelection();
            }
          }
          setHighlightRange(undefined);
        }
      }
    }, [
      highlightRange2,
      parentRef,
      visibleItemKeys,
      checkSelection,
      enabled2,
      setSelection,
      getLineText,
      fileUri,
    ]);
    var db = React.useRef(wordWrap);
    React.useLayoutEffect(() => {
      if (db.current !== wordWrap) {
        db.current = wordWrap;
        virtualizer.measure();
      }
    }, [wordWrap, virtualizer]);
    var [scrollWidths, setScrollWidths] = React.useState({
        clientWidth: 0,
        contentWidth: 0,
      }),
      ref4 = React.useRef({
        fileUri: "",
        fileContents: "",
        tokenizedLines: [],
        foldedLines: new Set(),
        wordWrap: true,
        width: 0,
      }),
      measureContentWidth = React.useCallback(() => {
        var container = parentRef.current;
        if (container && !wordWrap) {
          var clientWidth = container.clientWidth,
            width = ref4.current;
          width =
            width.fileUri === fileUri &&
            width.fileContents === fileContents &&
            width.tokenizedLines === tokenizedLines &&
            width.foldedLines === foldedLines &&
            width.wordWrap === wordWrap
              ? width.width
              : 0;
          container = container.querySelectorAll('[data-testid="code-gutter"]');
          for (let hc = 0; hc < container.length; hc++) {
            var gutter = container[hc],
              row = gutter.parentElement;
            let tokensEl = row?.querySelector("[data-line-tokens]");
            if (tokensEl) {
              row = row?.querySelector('[data-testid^="folded-badge-"]');
              gutter =
                gutter.offsetWidth + tokensEl.scrollWidth + (row ? row.offsetWidth + 8 : 0) + 16;
              if (gutter > width) {
                width = gutter;
              }
            }
          }
          ref4.current = {
            fileUri: fileUri,
            fileContents: fileContents,
            tokenizedLines: tokenizedLines,
            foldedLines: foldedLines,
            wordWrap: wordWrap,
            width: width,
          };
          var contentWidth = Math.max(clientWidth, width);
          setScrollWidths((prev) =>
            prev.clientWidth === clientWidth && prev.contentWidth === contentWidth
              ? prev
              : {
                  clientWidth: clientWidth,
                  contentWidth: contentWidth,
                }
          );
        }
      }, [wordWrap, fileContents, fileUri, foldedLines, tokenizedLines]);
    React.useLayoutEffect(() => {
      if (wordWrap) {
        ref4.current.width = 0;
        setScrollWidths((prev) =>
          prev.clientWidth === 0 && prev.contentWidth === 0
            ? prev
            : {
                clientWidth: 0,
                contentWidth: 0,
              }
        );
      } else {
        measureContentWidth();
      }
    }, [wordWrap, visibleItemKeys, measureContentWidth, tokenizedLines]);
    React.useEffect(() => {
      var parent = parentRef.current;
      if (!wordWrap && parent && typeof ResizeObserver !== "undefined") {
        var resizeObserver = new ResizeObserver(() => {
          measureContentWidth();
        });
        resizeObserver.observe(parent);
        return () => {
          resizeObserver.disconnect();
        };
      }
    }, [wordWrap, measureContentWidth]);
    useCommandHandler(
      enabled ? "toggleFileWordWrap" : undefined,
      () => {
        dismissHover();
        setWordWrapEnabled((prev) => !prev);
      },
      undefined,
      {
        canExecute: (event) => {
          var parent = parentRef.current;
          return !(
            !parent ||
            parent.getBoundingClientRect().width <= 0 ||
            parent.closest('[data-side-panel-open="false"]') !== null ||
            (event &&
              (isInsideAriaModal(document.activeElement) ||
                (event.target instanceof Element && isInsideAriaModal(event.target))))
          );
        },
      }
    );
    var activePosition = enabled
        ? (selectionRange?.start ??
          cursor ??
          (clickedPosition?.uri === fileUri ? clickedPosition : null))
        : null,
      lspDefinitionNavigation = useLspDefinitionNavigation({
        enabled: enabled,
        fileUri: fileUri,
        contentHash: contentHash,
        panelScope: panelScope,
        isMac: isMac,
        isKeyboardNavEnabled: enabled2,
        parentRef: parentRef,
        getLineText: getLineText,
        activePosition: activePosition,
        scrollLineIntoView: scrollLineIntoView,
        setSelection: setSelection,
        setHighlightRange: setHighlightRange,
        onUpdateClickedPosition: (position) => {
          setClickedPosition({
            uri: fileUri,
            ...position,
          });
          if (enabled2) {
            setSelection(position, position);
          }
        },
        onNavigateToFileLocation: onNavigateToFileLocation,
        onBeforeNavigate: dismissHover,
      }),
      recordDefinitionPointerDown = lspDefinitionNavigation.recordDefinitionPointerDown,
      handleDefinitionClick = lspDefinitionNavigation.handleDefinitionClick,
      handleLspKeyDown = lspDefinitionNavigation.handleLspKeyDown,
      {
        canFindReferences: canFindReferences,
        openReferencesAt: openReferencesAt,
        handleReferencesKeyDown: handleReferencesKeyDown,
        referencesPanel: referencesPanel,
      } = usePeekReferencesPanel({
        enabled: enabled,
        fileUri: fileUri,
        contentHash: contentHash,
        parentRef: parentRef,
        getLineText: getLineText,
        activePosition: activePosition,
        navigateToHistoryEntry: lspDefinitionNavigation.navigateToHistoryEntry,
        onRecordJump: lspDefinitionNavigation.recordJump,
        onBeforeOpen: dismissHover,
      }),
      focus = React.useCallback(() => {
        parentRef.current?.focus({
          preventScroll: true,
        });
      }, []),
      activeIdentifier = React.useMemo(
        () =>
          enabled && selectionRange === null && activePosition
            ? getIdentifierAtColumn(getLineText(activePosition.line), activePosition.col)?.word
            : undefined,
        [activePosition, enabled, getLineText, selectionRange]
      ),
      getOccurrenceHighlights = React.useMemo(() => {
        if (!activeIdentifier) return () => {};
        var map = new Map();
        return (lineNumber) => {
          if (map.has(lineNumber)) return map.get(lineNumber);
          if (map.size >= 2048) {
            var matches = map.keys().next().value;
            if (matches !== undefined) {
              map.delete(matches);
            }
          }
          matches = findIdentifierMatchesInLine(getLineText(lineNumber), activeIdentifier);
          matches =
            matches.length > 0
              ? matches.map((item) => ({
                  ...item,
                  highlightClass:
                    "bg-primary/15 ring-1 ring-inset ring-primary/40 rounded-[2px] lsp-occurrence-highlight",
                  priority: 0,
                }))
              : undefined;
          map.set(lineNumber, matches);
          return matches;
        };
      }, [getLineText, activeIdentifier]),
      ref5 = React.useRef({
        hasPoint: false,
        pos: null,
      }),
      ref6 = React.useRef({
        selectionRange: selectionRange,
        selection: selection,
        canFindReferences: canFindReferences,
        openReferencesAt: openReferencesAt,
        activeViewerPosition: activePosition,
        getLineText: getLineText,
      });
    React.useLayoutEffect(() => {
      ref6.current = {
        selectionRange: selectionRange,
        selection: selection,
        canFindReferences: canFindReferences,
        openReferencesAt: openReferencesAt,
        activeViewerPosition: activePosition,
        getLineText: getLineText,
      };
    });
    React.useImperativeHandle(
      selectionAccessorRef,
      () => ({
        getSelectionRange() {
          var state = ref6.current;
          return state.selectionRange
            ? {
                startLine: state.selectionRange.start.line,
                endLineInclusive: state.selectionRange.end.line,
              }
            : state.selection?.context
              ? {
                  startLine: state.selection.context.startLine,
                  endLineInclusive: state.selection.context.endLine,
                }
              : null;
        },
        get findReferences() {
          var state = ref6.current;
          if (state.canFindReferences) {
            if (ref5.current.hasPoint) {
              let pos = ref5.current.pos;
              return pos
                ? () => {
                    state.openReferencesAt(pos);
                  }
                : undefined;
            }
            var activeViewerPosition = state.activeViewerPosition;
            if (activeViewerPosition) {
              var identifierAtColumn = getIdentifierAtColumn(
                state.getLineText(activeViewerPosition.line),
                activeViewerPosition.col
              );
              if (identifierAtColumn) {
                var targetPos = {
                  line: activeViewerPosition.line,
                  col: Math.min(
                    activeViewerPosition.col,
                    Math.max(identifierAtColumn.startCol, identifierAtColumn.endCol - 1)
                  ),
                };
                return () => {
                  state.openReferencesAt(targetPos);
                };
              }
            }
          }
        },
      }),
      []
    );
    var handleKeyDown2 = React.useCallback(
        (event) => {
          ref5.current = {
            hasPoint: false,
            pos: null,
          };
          if (!MODIFIER_AND_TAB_KEYS.has(event.key)) {
            dismissHover();
          }
          if (!(handleReferencesKeyDown(event) || handleLspKeyDown(event))) {
            if (enabled && enabled2) {
              setClickedPosition(null);
            }
            handleKeyDown(event);
          }
        },
        [dismissHover, enabled, handleKeyDown, handleLspKeyDown, handleReferencesKeyDown, enabled2]
      ),
      getLineNumberFromTarget = (target) => {
        target = target instanceof Element ? target : null;
        if (!target?.closest('button,[role="button"]')) {
          target = (target = target
            ?.closest(".code-line[data-line-number]")
            ?.getAttribute("data-line-number"))
            ? Number(target)
            : NaN;
          return Number.isFinite(target) && Math.floor(target) > 0 ? Math.floor(target) : undefined;
        }
      },
      updatePositionAtPoint = React.useCallback(
        (clientX, col, line) => {
          clientX = getCodePositionFromPoint(parentRef.current, clientX, col, getLineText);
          var pos = (col = clientX?.exactTextHit ? clientX : null)
            ? getIdentifierAtColumn(getLineText(col.line), col.col, {
                allowPreviousChar: col.allowPreviousChar,
              })
            : null;
          pos =
            col && pos
              ? {
                  line: col.line,
                  col: Math.min(col.col, Math.max(pos.startCol, pos.endCol - 1)),
                }
              : null;
          ref5.current = {
            hasPoint: true,
            pos: pos,
          };
          line = col?.line ?? getLineNumberFromTarget(line) ?? clientX?.line;
          if (
            line !== undefined &&
            ((col =
              pos?.col ?? col?.col ?? (clientX?.line === line ? clientX.col : undefined) ?? 0),
            (pos = enabled2
              ? selectionRange
              : getCodeDomSelectionRange(parentRef.current, getLineText)),
            (clientX = col),
            !pos ||
              line < pos.start.line ||
              line > pos.end.line ||
              (line === pos.start.line && clientX < pos.start.col) ||
              (line === pos.end.line && clientX > pos.end.col))
          ) {
            setClickedPosition({
              uri: fileUri,
              line: line,
              col: col,
            });
            clearSelection();
            if (enabled2) {
              setSelection(
                {
                  line: line,
                  col: col,
                },
                {
                  line: line,
                  col: col,
                }
              );
            } else {
              if (!(window.getSelection()?.isCollapsed ?? true)) {
                window.getSelection()?.removeAllRanges();
              }
            }
            ref6.current = {
              ...ref6.current,
              selectionRange: null,
              selection: null,
              activeViewerPosition: {
                line: line,
                col: col,
              },
            };
          }
        },
        [clearSelection, fileUri, getLineText, enabled2, selectionRange, setSelection]
      ),
      handleMouseDown2 = React.useCallback(
        (event) => {
          recordDefinitionPointerDown(event);
          dismissHover();
          if (event.button === 0) {
            ref5.current = {
              hasPoint: false,
              pos: null,
            };
            if (enabled) {
              let codePositionFromPoint = getCodePositionFromPoint(
                  parentRef.current,
                  event.clientX,
                  event.clientY,
                  getLineText
                ),
                exactHit = codePositionFromPoint?.exactTextHit ? codePositionFromPoint : null,
                line =
                  exactHit?.line ??
                  getLineNumberFromTarget(event.target) ??
                  codePositionFromPoint?.line;
              if (line !== undefined) {
                setClickedPosition({
                  uri: fileUri,
                  line: line,
                  col:
                    exactHit?.col ??
                    (codePositionFromPoint?.line === line
                      ? codePositionFromPoint.col
                      : undefined) ??
                    0,
                });
                if (!event.shiftKey) {
                  window.getSelection()?.removeAllRanges();
                }
              }
            }
            handleMouseDown(event);
          } else if (enabled && event.button === 2)
            updatePositionAtPoint(event.clientX, event.clientY, event.target);
        },
        [
          dismissHover,
          enabled,
          fileUri,
          getLineText,
          handleMouseDown,
          recordDefinitionPointerDown,
          updatePositionAtPoint,
        ]
      ),
      handleContextMenu = React.useCallback(
        (event) => {
          if (enabled) {
            if (event.button === 0 && event.clientX === 0 && event.clientY === 0) {
              ref5.current = {
                hasPoint: false,
                pos: null,
              };
            } else {
              updatePositionAtPoint(event.clientX, event.clientY, event.target);
            }
          }
        },
        [enabled, updatePositionAtPoint]
      ),
      handleMouseUp = React.useCallback(
        (event) => {
          var target = event.target instanceof Element ? event.target : null;
          if (!(
            event.button !== 0 ||
            !document.hasFocus() ||
            isEditableElement(event.target) ||
            target?.closest('button,a,[role="button"]') ||
            !(enabled2 || (window.getSelection()?.isCollapsed ?? true)) ||
            parentRef.current?.contains(document.activeElement)
          )) {
            parentRef.current?.focus({
              preventScroll: true,
            });
          }
        },
        [enabled2]
      ),
      handleClick = React.useCallback(
        (line) => {
          if (!handleDefinitionClick(line) && enabled && line.detail === 0) {
            line = getLineNumberFromTarget(line.target);
            if (line !== undefined) {
              setClickedPosition({
                uri: fileUri,
                line: line,
                col: 0,
              });
              if (enabled2) {
                setSelection(
                  {
                    line: line,
                    col: 0,
                  },
                  {
                    line: line,
                    col: 0,
                  }
                );
              } else {
                window.getSelection()?.removeAllRanges();
              }
            }
          }
        },
        [enabled, fileUri, handleDefinitionClick, enabled2, setSelection]
      ),
      style = wordWrap
        ? undefined
        : scrollWidths.clientWidth > 0
          ? {
              width: `${scrollWidths.clientWidth}px`,
              maxWidth: `${scrollWidths.clientWidth}px`,
            }
          : {
              maxWidth: "100%",
            },
      viewerContent = (
        <div className="relative flex-1 min-h-0 w-full">
          <div
            ref={parentRef}
            tabIndex={0}
            data-viewer-tab-id={tabId}
            data-active-file-uri={enabled ? fileUri : undefined}
            data-active-line={
              enabled
                ? (selectionRange?.start.line ??
                  cursor?.line ??
                  (clickedPosition?.uri === fileUri ? clickedPosition.line : undefined))
                : undefined
            }
            onKeyDown={handleKeyDown2}
            onMouseDown={handleMouseDown2}
            onMouseUp={handleMouseUp}
            onMouseMove={lspSymbolHover.handleHoverMouseMove}
            onMouseLeave={lspSymbolHover.handleHoverMouseLeave}
            onClick={handleClick}
            onContextMenu={handleContextMenu}
            onFocus={handleFocus}
            className={joinClassNames(
              "file-viewer-root w-full cursor-text overflow-y-auto h-full relative py-2 focus:outline-none focus:ring-1 focus:ring-ring",
              !wordWrap && "overflow-x-auto",
              enabled2 && "keyboard-nav"
            )}
          >
            {panelScope && (
              <SidePanelFocusHandler panelScope={panelScope} target="fileViewer" focus={focus} />
            )}
            <style>
              {
                '\n  .file-viewer-root .code-line:not(.code-line-active):hover {\n    background-color: rgba(128 128 128 / 0.15);\n  }\n  .file-viewer-root .code-line:not(.code-line-active):hover > [data-testid="code-gutter"].sticky {\n    background-image: linear-gradient(rgba(128 128 128 / 0.15), rgba(128 128 128 / 0.15));\n  }\n'
              }
            </style>
            {enabled2 && (
              <style>
                {
                  "\n  .file-viewer-root.keyboard-nav .file-viewer-selection {\n    background-color: var(--editor-selection-background, rgba(128 128 128 / 0.1)) !important;\n    box-shadow: 0 -0.17em 0 var(--editor-selection-background, rgba(128 128 128 / 0.1)), 0 0.17em 0 var(--editor-selection-background, rgba(128 128 128 / 0.1));\n    text-shadow: none;\n  }\n  .file-viewer-root.keyboard-nav .code-line::selection,\n  .file-viewer-root.keyboard-nav .code-line ::selection {\n    background-color: transparent;\n  }\n"
                }
              </style>
            )}
            {enabled2 && (
              <style>
                {
                  "\n  .file-viewer-root:not(:focus-within) .code-caret,\n  .file-viewer-root[data-nested-editor-focused] .code-caret {\n    visibility: hidden;\n  }\n"
                }
              </style>
            )}
            <div
              ref={ref}
              style={{
                height: `${virtualizer.getTotalSize()}px`,
                minWidth: "100%",
                width:
                  !wordWrap && scrollWidths.contentWidth > scrollWidths.clientWidth
                    ? `${scrollWidths.contentWidth}px`
                    : "100%",
                position: "relative",
              }}
            >
              {virtualizer.getVirtualItems().map((item) => {
                var row = virtualRows[item.index];
                if (!row) return null;
                var selInLine = false;
                if (
                  row.type === "code_line" &&
                  selectionRange &&
                  row.lineNumber >= selectionRange.start.line &&
                  row.lineNumber <= selectionRange.end.line
                ) {
                  selInLine = true;
                  var selStartCol =
                    row.lineNumber === selectionRange.start.line ? selectionRange.start.col : 0;
                  var selEndCol =
                    row.lineNumber === selectionRange.end.line ? selectionRange.end.col : undefined;
                }
                return (
                  <div
                    key={item.key}
                    data-index={item.index}
                    ref={virtualizer.measureElement}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      minWidth: "100%",
                      width: row.type !== "code_line" || wordWrap ? "100%" : "max-content",
                      transform: `translateY(${item.start}px)`,
                    }}
                  >
                    {row.type === "code_line" && (
                      <VirtualizedCodeLineRow
                        lineNumber={row.lineNumber}
                        line={row.line}
                        comments={commentsByLine[row.lineNumber]}
                        findHighlights={fileViewerFindHighlights[row.lineNumber]}
                        lineNumberWidth={lineNumberWidth}
                        fileUri={fileUri}
                        isSelected={false}
                        selInLine={selInLine}
                        selStartCol={selStartCol}
                        selEndCol={selEndCol}
                        cursorCol={enabled2 && cursor?.line === row.lineNumber ? cursor.col : null}
                        onStartComment={handleStartComment2}
                        foldRange={row.foldRange}
                        folded={row.folded}
                        onToggleFold={handleToggleFold}
                        wordWrap={wordWrap}
                        vcsChange={vcsLineChanges?.[row.lineNumber]}
                        occurrenceHighlights={getOccurrenceHighlights(row.lineNumber)}
                      />
                    )}
                    {row.type === "comment_box" && (
                      <div
                        data-testid="comment-box-row"
                        data-file-uri={fileUri}
                        data-line-number={row.lineNumber}
                        style={style}
                        className={joinClassNames(
                          "p-2 pl-0 bg-background flex w-full",
                          !wordWrap && "sticky left-0"
                        )}
                      >
                        <InlineCommentSpacer lineNumberWidth={lineNumberWidth} marginClass="mr-8">
                          <CommentBox
                            key={scope}
                            layout="inline"
                            onCancel={handleCancelComment}
                            onSubmit={handleSubmitComment}
                            fileUri={fileUri}
                            positioningMetadata={{
                              surface: "file",
                              selectionContext: activeDraftSelection?.context,
                            }}
                          />
                        </InlineCommentSpacer>
                      </div>
                    )}
                    {row.type === "comment_thread" && (
                      <div
                        data-testid="comment-thread-row"
                        data-file-uri={fileUri}
                        data-line-number={row.lineNumber}
                        style={style}
                        className={joinClassNames(
                          "p-2 pl-0 bg-muted/20 flex flex-col gap-2",
                          !wordWrap && "sticky left-0"
                        )}
                      >
                        <InlineCommentSpacer lineNumberWidth={lineNumberWidth} marginClass="mr-8">
                          {row.comments.map((comment) => (
                            <PendingCommentItem
                              key={comment.id}
                              commentId={comment.id}
                              layout="inline"
                              pendingComments={pendingComments}
                              editComment={handleEditComment}
                              removeComment={handleDeleteComment}
                              activeCommentTarget={activeCommentTarget}
                              onActiveCommentTargetFocused={handleActiveCommentTargetFocused}
                            />
                          ))}
                        </InlineCommentSpacer>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <div data-find-ignore="true">
              <SelectionPopup
                handleStartComment={handleStartComment}
                selectionAreaRef={parentRef}
                selection={selection}
                clearSelection={clearSelection}
                fileUri={fileUri}
              />
            </div>
          </div>
          <OverlayScrollbar viewportRef={parentRef} />
          {!wordWrap && (
            <OverlayScrollbar viewportRef={parentRef} contentRef={ref} orientation="horizontal" />
          )}
          {lspSymbolHover.hoverPopover}
        </div>
      );
    return (
      <div className="flex flex-col h-full w-full">
        {viewerContent}
        {referencesPanel}
      </div>
    );
  };
  FindInPaneProvider = ({ fileUri: fileUri, children: children }) => {
    fileUri = useFindInPane(fileUri);
    return <FindContext.Provider value={fileUri}>{children}</FindContext.Provider>;
  };
  CodeFileViewer = ({ fileUri: fileUri, fileContents: fileContents }) => {
    var parsedUri = React.useMemo(() => parseUri(fileUri), [fileUri]),
      viewer = useFileExtension(parsedUri);
    viewer = useCustomFileViewer(viewer);
    var { cascadeId: cascadeId } = React.useContext(ArtifactCascadeContext),
      { artifactViewType: artifactViewType } = useArtifactsViewContext(),
      supportsModelContext = artifactViewType !== "editor",
      tokenizationState = useTokenizationState(),
      languageId = React.useMemo(
        () => tokenizationState.resolveLanguageFromPath(parsedUri.path),
        [tokenizationState, parsedUri.path]
      ),
      fileViewerComponent = useFeatureManager().get("fileViewerComponent") ?? Feature;
    artifactViewType = React.useContext(FindContext) !== null;
    if (viewer)
      return (
        <div className="h-full w-full">
          <CustomFileViewer
            viewer={viewer}
            fileUri={fileUri}
            conversationId={cascadeId}
            supportsModelContext={supportsModelContext}
          />
        </div>
      );
    fileContents = (
      <div className="h-full w-full pl-2">
        {React.createElement(fileViewerComponent, {
          key: fileUri,
          fileUri: fileUri,
          fileContents: fileContents,
          languageId: languageId,
        })}
      </div>
    );
    if (!artifactViewType) {
      fileContents = <FindInPaneProvider fileUri={fileUri}>{fileContents}</FindInPaneProvider>;
    }
    return fileContents;
  };
  ArtifactUpdateNotice = ({ visible: visible, onDismiss: onDismiss }) => (
    <>
      <span role="status" className="sr-only">
        {visible ? "Artifact updated by agent" : ""}
      </span>
      <div
        aria-hidden={!visible}
        data-testid="artifact-update-notice"
        data-visible={visible}
        style={{
          transform: visible ? "translate(-50%, 0)" : "translate(-50%, -16px)",
          transition: "opacity 300ms var(--ease-expo-out), transform 300ms var(--ease-expo-out)",
        }}
        className={joinClassNames(
          "surface-opaque absolute top-3 left-1/2 z-10 flex items-center gap-1 pl-3 pr-1 py-1 rounded-full border border-border bg-background text-sm text-foreground",
          visible
            ? "opacity-100 pointer-events-auto shadow-md"
            : "opacity-0 pointer-events-none shadow-none"
        )}
      >
        <span className="whitespace-nowrap">Artifact updated by agent</span>
        <Button
          variant="ghost"
          size="icon-sm"
          tabIndex={visible ? 0 : -1}
          aria-label="Dismiss artifact update notice"
          onClick={onDismiss}
        >
          <SymbolIcon name="close" size={14} />
        </Button>
      </div>
    </>
  );
  useFileContents = (fileUri) => {
    var conversationId = useConversationId(),
      uri = React.useMemo(() => (fileUri ? stripUriFragment(fileUri) : fileUri), [fileUri]),
      context = React.useContext(FileSystemProvidersContext),
      fileSystemProvider = React.useMemo(() => {
        if (!uri) return null;
        var authority = parseUri(uri).authority;
        return context.get(authority) ?? null;
      }, [uri, context]);
    fileSystemProvider =
      uri && fileSystemProvider
        ? {
            uri: uri,
            fileSystemProvider: fileSystemProvider,
            conversationId: conversationId,
          }
        : skipToken;
    var { currentData: currentData, refetch: refetch } =
        useGetFileContentsQuery(fileSystemProvider),
      isRemote = useConversationLocation(conversationId) === "remote",
      isDeleted = currentData?.type === "deleted",
      current = fileSystemProvider === skipToken ? null : `${conversationId ?? ""}\0${uri}`,
      ref = React.useRef(null);
    React.useEffect(() => {
      if (current && isRemote) {
        if (isDeleted && ref.current === current) {
          ref.current = null;
          refetch();
        }
      } else {
        ref.current = current;
      }
    }, [current, isRemote, isDeleted, refetch]);
    return currentData ?? null;
  };
  useObservableProviderLookup = (getProvider) => {
    var [version, forceUpdate] = React.useReducer((prev) => prev + 1, 0),
      ref = React.useRef(new Map());
    React.useEffect(
      () => () => {
        for (let [, entry] of ref.current) entry.subscription.dispose();
        ref.current = new Map();
      },
      [getProvider]
    );
    return React.useCallback(
      (key) => {
        var provider = ref.current.get(key);
        if (provider) return provider.provider.getState();
        provider = getProvider(key);
        var state = provider.getState(),
          subscription = provider.onDidChange(() => {
            forceUpdate();
          });
        ref.current.set(key, {
          provider: provider,
          subscription: subscription,
        });
        return state;
      },
      [getProvider, version]
    );
  };
  useResolveArtifactUrl = () => {
    var { resolveArtifactUrl: resolveArtifactUrl } = useAgentServiceContext();
    return useObservableProviderLookup(resolveArtifactUrl);
  };
  activePrintCleanup = null;
  printRequestGeneration = 0;
  useArtifactHeaderActions = (uri, options) => {
    var disabledReason = options?.isStandalone ?? false,
      paneId = options?.paneId,
      dispatch = useDispatch(),
      selector = useSelector((state) =>
        paneId && state?.findInPane ? !!state.findInPane[paneId]?.isFindBarVisible : false
      ),
      onClick = React.useCallback(() => {
        if (paneId) {
          dispatch(
            setIsFindBarVisible({
              tabId: paneId,
              isFindBarVisible: !selector,
            })
          );
        }
      }, [dispatch, paneId, selector]),
      dialogService = useAgentManagerServicesContext().core.dialogService,
      resolveArtifactUrl = useResolveArtifactUrl(),
      { logEvent: logEvent } = useLogEvent(),
      featureManager = useFeatureManager(),
      copyFilePathFeature = featureManager.get("copyFilePath"),
      openInNewWindowFeature = featureManager.get("openArtifactInNewWindow"),
      windowNavigationFeature = featureManager.get("windowNavigationFeature"),
      uploadHtmlToDriveFeature = featureManager.get("uploadHtmlArtifactToDrive");
    options = featureManager.get("exportAsPdf");
    var hasPdfViewer = !!featureManager.get("pdfViewer"),
      downloadFeature = featureManager.get("download") ?? defaultDownloadFeature,
      context = React.useContext(AgentServiceContext);
    featureManager = useArtifactFileAccessMode();
    var conversationId = useConversationId(),
      { uploadToDrive: uploadToDrive } = useAgentServiceContext(),
      cssVariablesProvider = useCssVariablesProvider(),
      showNotification = useShowNotification(),
      recordError = useRecordError(),
      [isUploadingToDrive, setIsUploadingToDrive] = React.useState(false),
      ref = React.useRef(false),
      getSourceUri = React.useCallback(() => {
        if (uri) return resolveArtifactUrl(uri) ?? uri;
      }, [uri, resolveArtifactUrl]),
      getDefaultPath = React.useCallback(
        () => (uri ? UriUtils.basename(parseUri(uri)) || "Artifact" : "Artifact"),
        [uri]
      ),
      { exportSuccess: exportSuccess, handleExport: handleExport } = useExportFileDialog({
        dialogService: dialogService,
        getSourceUri: getSourceUri,
        getDefaultPath: getDefaultPath,
        dialogTitle: "Export Artifact",
      });
    dialogService = React.useCallback(async () => {
      if (uri && context)
        try {
          let { content: content } = await context.readFile({
            uri: uri,
            conversationId: conversationId,
            userInitiated: true,
          });
          await downloadFeature.downloadBlob(
            new Blob([content.slice()], {
              type: "application/octet-stream",
            }),
            getDefaultPath()
          );
        } catch (error) {
          undefined;
          recordError(uiErrorIds.ARTIFACT_EXPORT_FAILED, error);
          showNotification({
            tag: "artifact-export-error-toast",
            title: "Failed to export artifact",
            message: formatErrorMessage(error),
          });
        }
    }, [
      uri,
      context,
      conversationId,
      downloadFeature,
      getDefaultPath,
      recordError,
      showNotification,
    ]);
    var fileContents = useFileContents(uri),
      onClick2 = useRefreshFileContents(uri),
      isImage = !!uri && getFileKindFromExtension(UriUtils.extname(parseUri(uri))) === "image",
      isPdf =
        !!uri &&
        hasPdfViewer &&
        getFileKindFromExtension(UriUtils.extname(parseUri(uri))) === "pdf",
      isHtml = !!uri && getFileKindFromExtension(UriUtils.extname(parseUri(uri))) === "html",
      handleCopyText = React.useCallback(async () => {
        let textContent = extractTextFileContents(fileContents);
        if (textContent) {
          await copyTextToClipboard(textContent);
        }
      }, [fileContents]),
      handleCopyImage = React.useCallback(async () => {
        let textContent = extractTextFileContents(fileContents),
          svgDataUrl =
            textContent &&
            uri &&
            UriUtils.extname(parseUri(uri)).toLowerCase() === ".svg" &&
            textContent.trimStart().startsWith("<")
              ? svgToDataUrl(textContent)
              : undefined,
          binaryFileBlobUrl = getBinaryFileBlobUrl(fileContents) ?? svgDataUrl ?? getSourceUri();
        if (binaryFileBlobUrl) {
          await copyImageToClipboard(binaryFileBlobUrl);
        }
      }, [fileContents, getSourceUri, uri]),
      onClick3 = React.useCallback(() => {
        copyFilePathFeature?.copy?.(undefined, uri);
      }, [uri, copyFilePathFeature]),
      onClick4 = React.useCallback(() => {
        if (uri) {
          logEvent("open_artifact_in_new_window");
          (windowNavigationFeature?.openExternalUrl ?? openUrlInNewTab)(
            buildArtifactUrl(uri, conversationId)
          );
        }
      }, [logEvent, uri, conversationId, windowNavigationFeature]),
      onClick5 = React.useCallback(async () => {
        if (uri) {
          logEvent("copy_artifact_link");
          await copyTextToClipboard(buildArtifactUrl(uri, conversationId));
        }
      }, [logEvent, uri, conversationId]);
    hasPdfViewer = !!uri && UriUtils.extname(parseUri(uri)).toLowerCase() === ".md";
    var onClick6 = React.useCallback(async () => {
        let source = queryPrintRootElement(uri);
        if (source) {
          await printElementToPdf({
            source: source,
            title: getDefaultPath().replace(/\.md$/i, ""),
          });
        }
      }, [uri, getDefaultPath]),
      onClick7 = React.useCallback(async () => {
        if (!ref.current && uri && uploadToDrive) {
          ref.current = true;
          setIsUploadingToDrive(true);
          logEvent("upload_html_artifact_to_drive");
          showNotification({
            tag: "upload-to-drive-progress",
            title: "Uploading to Google Drive\u2026",
            autoDismissMs: 0,
          });
          try {
            let textContent = extractTextFileContents(fileContents),
              source =
                textContent === null
                  ? {
                      case: "fileUri",
                      value: uri,
                    }
                  : {
                      case: "inlineFile",
                      value: create(InlineFileSchema, {
                        name: UriUtils.basename(parseUri(uri)),
                        content: new TextEncoder().encode(
                          (isCosCanvasPath(uri)
                            ? buildCosCanvasHtmlDocument
                            : buildScrollableHtmlDocument)(
                            textContent,
                            cssVariablesProvider.getState()
                          )
                        ),
                      }),
                    },
              uploadResult = await uploadToDrive(
                create(UploadToDriveRequestSchema, {
                  source: source,
                })
              ).finally(() => {
                dispatch(removeNotification("upload-to-drive-progress"));
              });
            if (!uploadResult.webViewLink) throw Error("UploadToDrive returned an empty link.");
            logEvent("upload_html_artifact_to_drive_success");
            await copyTextToClipboard(uploadResult.webViewLink);
            showNotification({
              tag: "upload-to-drive-toast",
              title: "Uploaded to Google Drive",
              message: "Link copied to clipboard.",
              primaryAction: {
                label: "Open",
                url: uploadResult.webViewLink,
              },
            });
          } catch (error) {
            undefined;
            recordError(uiErrorIds.UPLOAD_HTML_ARTIFACT_TO_DRIVE_FAILED, error);
            logEvent("upload_html_artifact_to_drive_failure");
            showNotification({
              tag: "upload-to-drive-error-toast",
              title: "Failed to upload HTML artifact to Drive",
            });
          } finally {
            ref.current = false;
            setIsUploadingToDrive(false);
          }
        }
      }, [
        uri,
        uploadToDrive,
        fileContents,
        cssVariablesProvider,
        logEvent,
        showNotification,
        dispatch,
        recordError,
      ]),
      mainActions = [],
      overflowActions = [];
    if (uri) {
      mainActions.push({
        iconName: "refresh",
        tooltip: "Refresh",
        onClick: onClick2,
        ariaLabel: "Refresh",
        dataTestId: "artifact-refresh",
      });
      if (openInNewWindowFeature) {
        if (!disabledReason) {
          overflowActions.push({
            iconName: "open_in_new",
            tooltip: "Open in New Window",
            onClick: onClick4,
          });
        }
        overflowActions.push({
          iconName: "link",
          tooltip: "Copy Link",
          onClick: onClick5,
          dataTestId: "artifact-copy-link",
        });
      }
      if (!isPdf) {
        overflowActions.push({
          iconName: "content_copy",
          tooltip: isImage ? "Copy Image" : "Copy",
          onClick: isImage ? handleCopyImage : handleCopyText,
        });
      }
      overflowActions.push({
        iconName: "link_2",
        tooltip: "Copy Path",
        onClick: onClick3,
      });
      if (isHtml && uploadHtmlToDriveFeature && uploadToDrive) {
        overflowActions.push({
          iconName: "drive_folder_upload",
          tooltip: isUploadingToDrive ? "Uploading to Drive\u2026" : "Upload to Google Drive",
          onClick: onClick7,
          state: isUploadingToDrive ? "disabled" : undefined,
          dataTestId: "upload-html-artifact-to-drive",
        });
      }
      if (isPdf && !disabledReason && paneId) {
        overflowActions.push({
          iconName: "search",
          tooltip: "Search",
          ariaLabel: "Search",
          state: selector ? "selected" : "normal",
          onClick: onClick,
        });
      }
      disabledReason = getFileContentsError(fileContents);
      overflowActions.push({
        iconName: "download",
        tooltip: exportSuccess ? "Saved!" : "Export Artifact",
        onClick:
          featureManager !== "readFile" && resolveArtifactUrl(uri) ? handleExport : dialogService,
        state: disabledReason !== undefined ? "disabled" : undefined,
        disabledReason: disabledReason,
      });
      if (hasPdfViewer && options) {
        overflowActions.push({
          iconName: "drive_pdf",
          tooltip: "Export as PDF",
          onClick: onClick6,
        });
      }
    }
    return {
      mainActions: mainActions,
      overflowActions: overflowActions,
    };
  };
  LOGO_FALLBACK_COLORS = ["#5b7c99", "#6b8f71", "#b08968", "#8a7aa8", "#a86b6b"];
  useNormalizedBoxDrag = () => {
    var [startPoint, setStartPoint] = React.useState(null),
      [box, setBox] = React.useState(null);
    return {
      box: box,
      isDragging: startPoint !== null,
      onDragStart: (f, g) => {
        setStartPoint({
          x: f,
          y: g,
        });
        setBox({
          x: f,
          y: g,
          width: 0,
          height: 0,
        });
      },
      onDragMove: (f, g) => {
        if (startPoint !== null) {
          setBox({
            x: Math.max(0, Math.min(f, startPoint.x)),
            y: Math.max(0, Math.min(g, startPoint.y)),
            width: Math.min(1, Math.abs(f - startPoint.x)),
            height: Math.min(1, Math.abs(g - startPoint.y)),
          });
        }
      },
      onDragEnd: () => {
        setStartPoint(null);
        setBox(null);
        return box;
      },
    };
  };
  AnnotatableImage = ({
    onBoundingBoxSelection: onBoundingBoxSelection,
    className: className,
    wrapperClassName: wrapperClassName,
    children: children,
    ...imgProps
  }) => {
    var ref = React.useRef(null),
      ref2 = React.useRef(null),
      [isLoading, setIsLoading] = React.useState(true),
      [hasError, setHasError] = React.useState(false),
      recordError = useRecordError(),
      {
        box: box,
        onDragStart: onDragStart,
        onDragMove: onDragMove,
        onDragEnd: onDragEnd,
      } = useNormalizedBoxDrag(),
      handleMouseDown = React.useCallback(
        (event) => {
          if (event.button === 0 && !hasError) {
            var target = event.target;
            if (
              target === event.currentTarget ||
              ref2.current?.contains(target) ||
              target.closest("[data-annotation-passthrough]")
            ) {
              target = event.currentTarget.getBoundingClientRect();
              onDragStart(
                (event.clientX - target.left) / target.width,
                (event.clientY - target.top) / target.height
              );
            }
          }
        },
        [hasError, onDragStart]
      ),
      handleMouseMove = React.useCallback(
        (event) => {
          if (box) {
            var boundingClientRect = event.currentTarget.getBoundingClientRect();
            onDragMove(
              (event.clientX - boundingClientRect.left) / boundingClientRect.width,
              (event.clientY - boundingClientRect.top) / boundingClientRect.height
            );
          }
        },
        [box, onDragMove]
      ),
      handleMouseUp = React.useCallback(() => {
        var box = onDragEnd();
        if (box && box.width !== 0 && box.height !== 0 && ref2.current && ref.current) {
          var imageHeightPx = ref.current.getBoundingClientRect();
          if (!(box.width * imageHeightPx.width < 4 && box.height * imageHeightPx.height < 4)) {
            var { width: width } = ref2.current.getBoundingClientRect(),
              imageWidthPx = ref2.current.naturalWidth;
            imageHeightPx = ref2.current.naturalHeight;
            var isSvg =
                typeof imgProps.src === "string" &&
                (imgProps.src.startsWith("data:image/svg+xml") ||
                  /\.svg(?:$|[?#])/i.test(imgProps.src)),
              maxDimension = Math.max(imageWidthPx, imageHeightPx);
            width =
              imageWidthPx > 0 && imageHeightPx > 0
                ? isSvg
                  ? Math.min(Math.max(1, width / imageWidthPx), Math.max(1, 8192 / maxDimension))
                  : 1
                : 0;
            imageWidthPx = Math.round(imageWidthPx * width);
            imageHeightPx = Math.round(imageHeightPx * width);
            if (imageWidthPx === 0 || imageHeightPx === 0) {
              recordError(uiErrorIds.ARTIFACT_IMAGE_CROP_FAILED, Error("image has no usable size"));
            } else {
              onBoundingBoxSelection({
                box: box,
                imageMetadata: {
                  imageWidthPx: imageWidthPx,
                  imageHeightPx: imageHeightPx,
                },
              });
            }
          }
        }
      }, [onBoundingBoxSelection, onDragEnd, imgProps.src, recordError]);
    return (
      <div
        ref={ref}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        className={joinClassNames(
          "relative select-none inline-block cursor-crosshair",
          wrapperClassName
        )}
      >
        {isLoading && !hasError && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/75">
            <p className="text-lg text-foreground-secondary">Loading...</p>
          </div>
        )}
        {hasError && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/75">
            <p className="text-lg text-foreground-error">Failed to load image</p>
          </div>
        )}
        <img
          ref={ref2}
          {...imgProps}
          draggable={false}
          onLoad={() => {
            setIsLoading(false);
            setHasError(false);
          }}
          onError={() => {
            setIsLoading(false);
            setHasError(true);
          }}
          className={joinClassNames(
            className,
            "select-none",
            isLoading || hasError ? "opacity-0" : undefined
          )}
        />
        {box && (
          <div
            className="pointer-events-none border-solid absolute border-2 border-blue-500 bg-blue-500/20"
            style={{
              left: `${box.x * 100}%`,
              top: `${box.y * 100}%`,
              width: `${box.width * 100}%`,
              height: `${box.height * 100}%`,
            }}
          />
        )}
        {children}
      </div>
    );
  };
  SafeReact2 = {
    ...React,
  };
  useLayoutEffect5 = React.useLayoutEffect;
  useInsertionEffect2 = SafeReact2.useInsertionEffect || ((effect) => effect());
  useLayoutEffect7 = React.useLayoutEffect;
  FloatingListContext = React.createContext({
    register: () => {},
    unregister: () => {},
    map: new Map(),
    elementsRef: {
      current: [],
    },
  });
  CompositeContext = React.createContext({
    activeIndex: 0,
    onNavigate: () => {},
  });
  horizontal = ["ArrowLeft", "ArrowRight"];
  vertical = ["ArrowUp", "ArrowDown"];
  both = [...horizontal, ...vertical];
  React.forwardRef(function (value, ref) {
    function handleKeyDown(event) {
      if (both.includes(event.key)) {
        var startingIndex = activeIndex2,
          nonDisabledIndex2 = findNonDisabledIndex2(elementsRef, {
            disabledIndices: disabledIndices,
          }),
          nonDisabledIndex22 = findNonDisabledIndex2(elementsRef, {
            decrement: true,
            startingIndex: elementsRef.current.length,
            disabledIndices: disabledIndices,
          }),
          nextKey = rtl ? "ArrowLeft" : "ArrowRight",
          prevKey = rtl ? "ArrowRight" : "ArrowLeft";
        if (isGrid) {
          var sizes =
            itemSizes ||
            Array.from(
              {
                length: elementsRef.current.length,
              },
              () => ({
                width: 1,
                height: 1,
              })
            );
          let grid2 = createGrid2(sizes, cols, dense),
            minIndex = grid2.findIndex(
              (item) => item != null && !isIndexDisabled(elementsRef, item, disabledIndices)
            ),
            maxIndex = grid2.reduce(
              (acc, item, index) =>
                item == null || isIndexDisabled(elementsRef, item, disabledIndices) ? acc : index,
              -1
            );
          sizes =
            grid2[
              getGridNavigatedIndex2(
                {
                  current: grid2.map((item) => (item ? elementsRef.current[item] : null)),
                },
                {
                  event: event,
                  orientation: orientation,
                  loop: loop,
                  rtl: rtl,
                  cols: cols,
                  disabledIndices: getGridCellIndices2(
                    [
                      ...((typeof disabledIndices !== "function" ? disabledIndices : null) ||
                        elementsRef.current.map((item, index) =>
                          isIndexDisabled(elementsRef, index, disabledIndices) ? index : undefined
                        )),
                      undefined,
                    ],
                    grid2
                  ),
                  minIndex: minIndex,
                  maxIndex: maxIndex,
                  prevIndex: getGridCellIndexOfCorner2(
                    activeIndex2 > nonDisabledIndex22 ? nonDisabledIndex2 : activeIndex2,
                    sizes,
                    grid2,
                    cols,
                    event.key === "ArrowDown" ? "bl" : event.key === nextKey ? "tr" : "tl"
                  ),
                }
              )
            ];
          if (sizes != null) {
            startingIndex = sizes;
          }
        }
        nextKey = {
          horizontal: [nextKey],
          vertical: ["ArrowDown"],
          both: [nextKey, "ArrowDown"],
        }[orientation];
        prevKey = {
          horizontal: [prevKey],
          vertical: ["ArrowUp"],
          both: [prevKey, "ArrowUp"],
        }[orientation];
        sizes = isGrid
          ? both
          : {
              horizontal: horizontal,
              vertical: vertical,
              both: both,
            }[orientation];
        if (startingIndex === activeIndex2 && [...nextKey, ...prevKey].includes(event.key)) {
          startingIndex =
            loop && startingIndex === nonDisabledIndex22 && nextKey.includes(event.key)
              ? nonDisabledIndex2
              : loop && startingIndex === nonDisabledIndex2 && prevKey.includes(event.key)
                ? nonDisabledIndex22
                : findNonDisabledIndex2(elementsRef, {
                    startingIndex: startingIndex,
                    decrement: prevKey.includes(event.key),
                    disabledIndices: disabledIndices,
                  });
        }
        if (!(
          startingIndex === activeIndex2 ||
          startingIndex < 0 ||
          startingIndex >= elementsRef.current.length
        )) {
          event.stopPropagation();
          if (sizes.includes(event.key)) {
            event.preventDefault();
          }
          onNavigate2(startingIndex);
          elementsRef.current[startingIndex]?.focus();
        }
      }
    }
    var {
        render: render,
        orientation = "both",
        loop = true,
        rtl = false,
        cols = 1,
        disabledIndices: disabledIndices,
        activeIndex: activeIndex,
        onNavigate: onNavigate,
        itemSizes: itemSizes,
        dense = false,
        ...restProps
      } = value,
      [internalActiveIndex, setInternalActiveIndex] = React.useState(0),
      activeIndex2 = activeIndex ?? internalActiveIndex,
      onNavigate2 = useEffectEvent(onNavigate ?? setInternalActiveIndex),
      elementsRef = React.useRef([]),
      renderProps = render && typeof render !== "function" ? render.props : {};
    value = React.useMemo(
      () => ({
        activeIndex: activeIndex2,
        onNavigate: onNavigate2,
      }),
      [activeIndex2, onNavigate2]
    );
    var isGrid = cols > 1;
    return (
      <CompositeContext.Provider value={value}>
        <FloatingList elementsRef={elementsRef}>
          {renderJsx(render, {
            ...restProps,
            ...renderProps,
            ref: ref,
            "aria-orientation": orientation === "both" ? undefined : orientation,
            onKeyDown(event) {
              restProps.onKeyDown?.(event);
              renderProps.onKeyDown?.(event);
              handleKeyDown(event);
            },
          })}
        </FloatingList>
      </CompositeContext.Provider>
    );
  });
  React.forwardRef(function (ref2, forwardedRef) {
    var { render: render, ...restProps } = ref2,
      renderProps = render && typeof render !== "function" ? render.props : {},
      { activeIndex: activeIndex, onNavigate: onNavigate } = React.useContext(CompositeContext),
      { ref: ref, index: index } = useListItem();
    ref2 = useMergeRefs([ref, forwardedRef, renderProps.ref]);
    forwardedRef = activeIndex === index;
    return renderJsx(render, {
      ...restProps,
      ...renderProps,
      ref: ref2,
      tabIndex: forwardedRef ? 0 : -1,
      "data-active": forwardedRef ? "" : undefined,
      onFocus(event) {
        restProps.onFocus?.(event);
        renderProps.onFocus?.(event);
        onNavigate(index);
      },
    });
  });
  useLayoutEffect3 = React.useLayoutEffect;
  serverHandoffComplete = false;
  count = 0;
  genId = () => `floating-ui-${Math.random().toString(36).slice(2, 6)}${count++}`;
  useId2 = SafeReact2.useId || useFloatingId;
  useLayoutEffect4 = React.useLayoutEffect;
  React.forwardRef(function (id, ref) {
    var {
      context: {
        placement: placement,
        elements: { floating: floating },
        middlewareData: { arrow: arrow, shift: shift },
      },
      width = 14,
      height = 7,
      tipRadius = 0,
      strokeWidth = 0,
      staticOffset: staticOffset,
      stroke: stroke,
      d: svgPath,
      style: { transform: transform, ...restStyle } = {},
      ...restProps
    } = id;
    id = useId2();
    var [isRtl, setIsRtl] = React.useState(false);
    useLayoutEffect4(() => {
      if (floating && getElementComputedStyle(floating).direction === "rtl") {
        setIsRtl(true);
      }
    }, [floating]);
    if (!floating) return null;
    var [side, alignment] = placement.split("-"),
      isVerticalSide = side === "top" || side === "bottom",
      resolvedOffset = staticOffset;
    if ((isVerticalSide && shift?.x) || (!isVerticalSide && shift?.y)) resolvedOffset = null;
    var doubledStrokeWidth = strokeWidth * 2,
      halfStrokeWidth = doubledStrokeWidth / 2,
      arrowPath = (width / 2) * (tipRadius / -8 + 1),
      tipOffsetY = ((height / 2) * tipRadius) / 4,
      isCustomSvg = !!svgPath,
      horizontalSide = resolvedOffset && alignment === "end" ? "right" : "left";
    if (resolvedOffset && isRtl) {
      horizontalSide = alignment === "end" ? "left" : "right";
    }
    arrowPath =
      svgPath ||
      `M0,0 H${width} L${width - arrowPath},${height - tipOffsetY} Q${width / 2},${height} ${arrowPath},${height - tipOffsetY} Z`;
    return (
      <svg
        {...restProps}
        aria-hidden
        ref={ref}
        width={isCustomSvg ? width : width + doubledStrokeWidth}
        height={width}
        viewBox={`0 0 ${width} ${height > width ? height : width}`}
        style={{
          position: "absolute",
          pointerEvents: "none",
          [horizontalSide]: arrow?.x != null ? resolvedOffset || arrow.x : "",
          [resolvedOffset && alignment === "end" ? "bottom" : "top"]:
            arrow?.y != null ? resolvedOffset || arrow.y : "",
          [side]:
            isVerticalSide || isCustomSvg ? "100%" : `calc(100% - ${doubledStrokeWidth / 2}px)`,
          transform: [
            {
              top: isCustomSvg ? "rotate(180deg)" : "",
              left: isCustomSvg ? "rotate(90deg)" : "rotate(-90deg)",
              bottom: isCustomSvg ? "" : "rotate(180deg)",
              right: isCustomSvg ? "rotate(-90deg)" : "rotate(90deg)",
            }[side],
            transform,
          ]
            .filter((item) => !!item)
            .join(" "),
          ...restStyle,
        }}
      >
        {doubledStrokeWidth > 0 && (
          <path
            clipPath={`url(#${id})`}
            fill="none"
            stroke={stroke}
            strokeWidth={doubledStrokeWidth + (svgPath ? 0 : 1)}
            d={arrowPath}
          />
        )}
        <path stroke={doubledStrokeWidth && !svgPath ? restProps.fill : "none"} d={arrowPath} />
        <clipPath id={id}>
          <rect
            x={-halfStrokeWidth}
            y={halfStrokeWidth * (isCustomSvg ? -1 : 1)}
            width={width + doubledStrokeWidth}
            height={width}
          />
        </clipPath>
      </svg>
    );
  });
  FloatingNodeContext2 = React.createContext(null);
  FloatingTreeContext2 = React.createContext(null);
  safePolygonIdentifier = createAttribute2("safe-polygon");
  setCurrentId = () => {};
  React.createContext({
    delay: 0,
    initialDelay: 0,
    timeoutMs: 0,
    currentId: null,
    setCurrentId: setCurrentId,
    setState: setCurrentId,
    isInstantPhase: false,
  });
  style6 = {
    border: 0,
    clip: "rect(0 0 0 0)",
    height: "1px",
    margin: "-1px",
    overflow: "hidden",
    padding: 0,
    position: "fixed",
    whiteSpace: "nowrap",
    width: "1px",
    top: 0,
    left: 0,
  };
  React.forwardRef(function (props, ref) {
    var [role, setRole] = React.useState();
    useLayoutEffect5(() => {
      if (/apple/i.test(navigator.vendor)) {
        setRole("button");
      }
    }, []);
    return React.createElement("span", {
      ...props,
      ref: ref,
      tabIndex: 0,
      role: role,
      "aria-hidden": role ? undefined : true,
      [createAttribute2("focus-guard")]: "",
      style: style6,
    });
  });
  React.createContext(null);
  React.forwardRef(function (props, ref) {
    return <button {...props} type="button" ref={ref} tabIndex={-1} style={style6} />;
  });
  lockCount = 0;
  cleanup = () => {};
  React.forwardRef(function (props, ref) {
    var { lockScroll = false, ...restProps } = props;
    useLayoutEffect5(() => {
      if (lockScroll) {
        lockCount++;
        if (lockCount === 1) cleanup = enableScrollLock();
        return () => {
          lockCount--;
          if (lockCount === 0) {
            cleanup();
          }
        };
      }
    }, [lockScroll]);
    return (
      <div
        ref={ref}
        {...restProps}
        style={{
          position: "fixed",
          overflow: "auto",
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
          ...restProps.style,
        }}
      />
    );
  });
  React.createContext({
    hasProvider: false,
    timeoutMs: 0,
    delayRef: {
      current: 0,
    },
    initialDelayRef: {
      current: 0,
    },
    timeoutIdRef: {
      current: -1,
    },
    currentIdRef: {
      current: null,
    },
    currentContextRef: {
      current: null,
    },
  });
  bubbleHandlerKeys = {
    pointerdown: "onPointerDown",
    mousedown: "onMouseDown",
    click: "onClick",
  };
  captureHandlerKeys = {
    pointerdown: "onPointerDownCapture",
    mousedown: "onMouseDownCapture",
    click: "onClickCapture",
  };
  normalizeProp = (prop) => ({
    escapeKey: typeof prop === "boolean" ? prop : (prop?.escapeKey ?? false),
    outsidePress: typeof prop === "boolean" ? prop : (prop?.outsidePress ?? true),
  });
  useLayoutEffect6 = React.useLayoutEffect;
  ImageCommentMarker = ({
    comment: comment,
    fileUri: fileUri,
    editComment: editComment,
    deleteComment: deleteComment,
    activeCommentTarget: activeCommentTarget,
    onActiveCommentTargetFocused: onActiveCommentTargetFocused,
  }) => {
    var [isOpen, onOpenChange] = React.useState(false),
      [isEditing, setIsEditing] = React.useState(false),
      ref = React.useRef(null),
      ref2 = React.useRef(null),
      open = isOpen || isEditing,
      {
        refs: refs,
        floatingStyles: floatingStyles,
        isPositioned: isPositioned,
        context: context,
      } = useFloating2({
        open: open,
        onOpenChange: onOpenChange,
        placement: "bottom-start",
        middleware: [
          offset(8),
          flip({
            padding: 8,
          }),
          shift({
            padding: 8,
          }),
        ],
        whileElementsMounted: whileElementsMounted,
      }),
      initialIsEditing = useHover(context, {
        handleClose: safePolygon2(),
        enabled: !isEditing,
      }),
      dismiss2 = useDismiss2(context, {
        enabled: !isEditing,
      }),
      { getReferenceProps: getReferenceProps, getFloatingProps: getFloatingProps } =
        useInteractions([initialIsEditing, dismiss2]);
    React.useEffect(() => {
      if (activeCommentTarget?.id && activeCommentTarget.id === comment.id) {
        ref.current?.scrollIntoView({
          block: "center",
        });
        if (activeCommentTarget.mode === "edit") {
          setIsEditing(true);
        } else {
          onOpenChange(true);
        }
        var timeoutId = setTimeout(() => onActiveCommentTargetFocused?.());
        return () => void clearTimeout(timeoutId);
      }
    }, [activeCommentTarget, comment.id, onActiveCommentTargetFocused]);
    initialIsEditing = isEditing && isPositioned;
    return (
      <>
        <div
          ref={(current) => {
            ref.current = current;
            refs.setReference(current);
          }}
          data-testid="image-comment-marker"
          data-annotation-passthrough="true"
          role="button"
          tabIndex={0}
          aria-label={`Edit comment: ${comment.comment}`}
          className={joinClassNames(
            "absolute cursor-pointer border-2 border-solid border-blue-500",
            open ? "bg-blue-500/30" : "bg-blue-500/15"
          )}
          style={{
            left: `${comment.selection.x * 100}%`,
            top: `${comment.selection.y * 100}%`,
            width: `${comment.selection.width * 100}%`,
            height: `${comment.selection.height * 100}%`,
          }}
          {...getReferenceProps({
            onMouseDown: (event) => {
              ref2.current = {
                x: event.clientX,
                y: event.clientY,
              };
            },
            onClick: (event) => {
              var mouseDownPos = ref2.current;
              if (!(
                mouseDownPos &&
                (Math.abs(event.clientX - mouseDownPos.x) >= 4 ||
                  Math.abs(event.clientY - mouseDownPos.y) >= 4)
              )) {
                setIsEditing(true);
              }
            },
            onKeyDown: (event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setIsEditing(true);
              }
            },
          })}
        />
        <EnhancedViewerPortal open={open}>
          <div
            ref={refs.setFloating}
            data-find-ignore="true"
            className="absolute z-50 w-[min(480px,calc(100vw-24px))]"
            style={{
              ...floatingStyles,
              cursor: "default",
              visibility: isPositioned ? undefined : "hidden",
            }}
            {...getFloatingProps()}
          >
            <CommentCard
              commentId={comment.id}
              pendingComment={comment.comment}
              fileUri={fileUri}
              selectionContext={comment.initialPositioning}
              onSubmit={(commentText) => void editComment(comment.id, commentText)}
              deleteComment={() => void deleteComment(comment.id)}
              initialIsEditing={initialIsEditing}
              onEditStart={() => void setIsEditing(true)}
              onEditComplete={() => {
                setIsEditing(false);
                onOpenChange(false);
              }}
              layout="floating"
            />
          </div>
        </EnhancedViewerPortal>
      </>
    );
  };
  CommentableImageViewer = ({
    src: src,
    alt: alt,
    stretchToPane: stretchToPane,
    constrainToStage = false,
    fileUri: fileUri,
    onSubmitComment: onSubmitComment,
    comments: comments,
    editComment: editComment,
    deleteComment: deleteComment,
    activeCommentTarget: activeCommentTarget,
    onActiveCommentTargetFocused: onActiveCommentTargetFocused,
  }) => {
    var isTouchInput = useIsTouchInput(),
      recordError = useRecordError(),
      [selection, setSelection] = React.useState(null),
      ref = React.useRef(null),
      {
        refs: refs,
        floatingStyles: floatingStyles,
        isPositioned: isPositioned,
      } = useFloating2({
        placement: "bottom-start",
        middleware: [
          offset(8),
          flip({
            padding: 8,
          }),
          shift({
            padding: 8,
          }),
        ],
        whileElementsMounted: whileElementsMounted,
      }),
      handleSubmit = async (commentText) => {
        if (selection) {
          var cropPromise = ref.current;
          setSelection(null);
          try {
            var croppedMedia = (await cropPromise) ?? undefined;
          } catch {
            undefined;
            croppedMedia = undefined;
          }
          onSubmitComment(
            create(codeiumCommonPb.ArtifactImageSelectionSchema, {
              croppedMedia: croppedMedia,
              x: selection.x,
              y: selection.y,
              width: selection.width,
              height: selection.height,
            }),
            commentText
          );
        }
      };
    return (
      <div className="flex w-full flex-col items-center gap-2.5 py-3">
        {!isTouchInput && (
          <p data-testid="image-comment-hint" className="text-sm text-muted-foreground select-none">
            Drag to select a region to comment
          </p>
        )}
        <AnnotatableImage
          src={src}
          alt={alt}
          className={joinClassNames(
            "max-w-full h-auto object-contain block",
            stretchToPane ? "w-full" : "w-auto",
            constrainToStage && "max-h-[var(--media-stage-max-h,none)]"
          )}
          wrapperClassName={stretchToPane ? "w-full" : undefined}
          onBoundingBoxSelection={({ box: box, imageMetadata: imageMetadata }) => {
            imageMetadata = cropImageRegionToMedia(
              src,
              box,
              imageMetadata.imageWidthPx,
              imageMetadata.imageHeightPx
            );
            imageMetadata.catch((error) => {
              recordError(uiErrorIds.ARTIFACT_IMAGE_CROP_FAILED, error);
            });
            ref.current = imageMetadata;
            setSelection(
              create(codeiumCommonPb.ArtifactImageSelectionSchema, {
                x: box.x,
                y: box.y,
                width: box.width,
                height: box.height,
              })
            );
          }}
        >
          {comments.map((comment) => (
            <ImageCommentMarker
              key={comment.id}
              comment={comment}
              fileUri={fileUri}
              editComment={editComment}
              deleteComment={deleteComment}
              activeCommentTarget={activeCommentTarget}
              onActiveCommentTargetFocused={onActiveCommentTargetFocused}
            />
          ))}
          {selection && (
            <>
              <div
                ref={refs.setReference}
                data-testid="image-comment-selection"
                className="pointer-events-none absolute border-solid border-2 border-blue-500 bg-blue-500/40"
                style={{
                  left: `${selection.x * 100}%`,
                  top: `${selection.y * 100}%`,
                  width: `${selection.width * 100}%`,
                  height: `${selection.height * 100}%`,
                }}
              />
              <EnhancedViewerPortal open>
                <CommentBox
                  rootRef={refs.setFloating}
                  absolutePositioning={{
                    ...floatingStyles,
                    cursor: "default",
                    visibility: isPositioned ? undefined : "hidden",
                  }}
                  onCancel={() => {
                    setSelection(null);
                  }}
                  onSubmit={handleSubmit}
                  fileUri={fileUri}
                  layout="floating"
                />
              </EnhancedViewerPortal>
            </>
          )}
        </AnnotatableImage>
      </div>
    );
  };
  IMAGE_MIME_SUBTYPE_MAP = new Map([
    ["jpg", "jpeg"],
    ["svg", "svg+xml"],
    ["ico", "x-icon"],
  ]);
  ImageArtifactViewer = ({
    ari: ari,
    resolveArtifactUrl: resolveArtifactUrl,
    activeCommentTarget: activeCommentTarget,
    onActiveCommentTargetFocused: onActiveCommentTargetFocused,
  }) => {
    var artifactFileAccessMode = useArtifactFileAccessMode(),
      comments = useConversationId(),
      {
        submitArtifactComment: submitArtifactComment,
        contents: contents,
        fileExt: fileExt,
        reviewCommentsBatch: reviewCommentsBatch,
        editComment: editComment,
        removeBatchComment: removeBatchComment,
      } = useArtifactsViewContext(),
      isSvg = fileExt.toLowerCase() === ".svg",
      stretchToPane = React.useMemo(
        () => isSvg && shouldStretchSvgToPane(contents),
        [isSvg, contents]
      ),
      resolvedUrl = React.useMemo(
        () =>
          artifactFileAccessMode === "readFile" ? undefined : resolveArtifactUrl(ari.sourceUri),
        [ari.sourceUri, resolveArtifactUrl, artifactFileAccessMode]
      ),
      { blobUrl: blobUrl } = useFileBlobUrl(
        contents || resolvedUrl ? undefined : ari.sourceUri,
        undefined,
        undefined,
        comments
      );
    comments = React.useMemo(
      () =>
        reviewCommentsBatch.flatMap((item) =>
          item.artifactSelection.selection.case === "imageSelection"
            ? [
                {
                  ...item,
                  selection: item.artifactSelection.selection.value,
                },
              ]
            : []
        ),
      [reviewCommentsBatch]
    );
    var handleSubmitComment = (value, comment) => {
        submitArtifactComment({
          selection: create(codeiumCommonPb.ArtifactSelectionSchema, {
            selection: {
              case: "imageSelection",
              value: value,
            },
          }),
          comment: comment,
          initInfo: {
            beforeText: "",
            afterText: "",
            textSelection: "",
            startLine: 1,
            endLine: 1,
          },
        });
      },
      src = React.useMemo(() => {
        if (contents) {
          if (contents.startsWith("data:") || contents.startsWith("blob:")) return contents;
          var mimeType = fileExt.toLowerCase();
          if (mimeType === ".svg" && contents.trimStart().startsWith("<"))
            return svgToDataUrl(contents);
          if (contents.startsWith("/9j/")) {
            mimeType = "image/jpeg";
          } else {
            if (contents.startsWith("iVBORw0KGgo")) {
              mimeType = "image/png";
            } else {
              if (contents.startsWith("R0lGOD")) {
                mimeType = "image/gif";
              } else {
                mimeType = mimeType.replace(/^\./, "") || "png";
                mimeType = `image/${IMAGE_MIME_SUBTYPE_MAP.get(mimeType) ?? mimeType}`;
              }
            }
          }
          return `data:${mimeType};base64,${contents}`;
        }
        return resolvedUrl || blobUrl;
      }, [contents, fileExt, resolvedUrl, blobUrl]);
    return (
      <ImageContextMenu
        asChild={false}
        src={src}
        originalFilePath={ari.sourceUri}
        className={joinClassNames("w-full flex items-center justify-center", "min-h-full")}
      >
        {src ? (
          <CommentableImageViewer
            src={src}
            alt={`Artifact image ${ari.displayName}`}
            stretchToPane={stretchToPane}
            fileUri={ari.sourceUri}
            onSubmitComment={handleSubmitComment}
            comments={comments}
            editComment={editComment}
            deleteComment={removeBatchComment}
            activeCommentTarget={activeCommentTarget}
            onActiveCommentTargetFocused={onActiveCommentTargetFocused}
          />
        ) : (
          <div className="flex items-center justify-center">
            <p className="text-lg text-foreground-secondary">Loading...</p>
          </div>
        )}
      </ImageContextMenu>
    );
  };
  useLogArtifactRendered = (ari, type, nonSensitiveData, enabled = true) => {
    var logObservabilityData = useLogObservabilityData(),
      ref = React.useRef(false),
      sourceUriRef = React.useRef(ari.sourceUri);
    if (ari.sourceUri !== sourceUriRef.current) {
      sourceUriRef.current = ari.sourceUri;
      ref.current = false;
    }
    React.useEffect(() => {
      if (!(ref.current || ari.isEmpty() || !enabled)) {
        logObservabilityData({
          type: type,
          nonSensitiveData: {
            ...nonSensitiveData,
          },
          sensitiveData: {
            artifact_uri: ari.sourceUri,
          },
        });
        ref.current = true;
      }
    }, [logObservabilityData, ari, type, nonSensitiveData, enabled]);
  };
  toDOMRect = (rect) => new DOMRect(rect.left, rect.top, rect.width, rect.height);
  HtmlSelectionPopup = ({
    selection: selection,
    onAddToChat: onAddToChat,
    onComment: onComment,
    host: host,
  }) => {
    var keybindingLabel = useKeybindingLabel("insertMentionSelection"),
      commentKeybinding = useArtifactCommentKeybindings()[0];
    commentKeybinding = commentKeybinding && formatKeybinding(commentKeybinding.binding);
    selection = selection.rect;
    host = host?.getBoundingClientRect();
    var belowTop = selection.top + selection.height + 8,
      top = belowTop;
    if (host && host.height > 0 && belowTop + 28 + 8 > host.height) {
      top = selection.top >= 44 ? selection.top - 28 - 8 : Math.max(8, host.height - 28 - 8);
    }
    return (
      <div
        data-find-ignore="true"
        className="selection-popup absolute select-none z-50 max-w-[calc(100%-16px)]"
        style={{
          left:
            host && host.width > 0
              ? Math.max(8, Math.min(selection.left, host.width - (onComment ? 220 : 150) - 8))
              : Math.max(8, selection.left),
          top: top,
        }}
      >
        <div
          className="agy-selection-pill surface-glass flex rounded-md bg-muted text-foreground border border-border shadow-sm overflow-hidden"
          onMouseDownCapture={(event) => {
            event.preventDefault();
          }}
          onPointerDownCapture={(event) => {
            event.preventDefault();
          }}
        >
          {onComment && (
            <button
              data-testid="html-selection-comment"
              className={joinClassNames(
                "flex items-center gap-1 justify-center px-2 py-1 transition-colors cursor-pointer hover:bg-secondary text-sm",
                "flex-1 min-w-0"
              )}
              onClick={onComment}
            >
              <span className="text-sm whitespace-nowrap">Comment</span>
              {commentKeybinding && <span className="text-sm opacity-50">{commentKeybinding}</span>}
            </button>
          )}
          <button
            data-testid="html-selection-add-to-chat"
            className={joinClassNames(
              "flex items-center gap-1 justify-center px-2 py-1 transition-colors cursor-pointer hover:bg-secondary text-sm",
              "flex-1 min-w-0",
              onComment && "border-l border-border"
            )}
            onClick={onAddToChat}
          >
            <span className="text-sm whitespace-nowrap">Add to Chat</span>
            {keybindingLabel && <span className="text-sm opacity-50">{keybindingLabel}</span>}
          </button>
        </div>
      </div>
    );
  };
  isValidBoundingRect = (rect) =>
    rect && typeof rect === "object"
      ? ["left", "top", "width", "height"].every((item) => Number.isFinite(rect[item]))
      : false;
  clampRectToBounds = (rect, bounds) => {
    var left = Math.min(Math.max(rect.left, 0), bounds.width),
      top = Math.min(Math.max(rect.top, 0), bounds.height);
    return {
      left: left,
      top: top,
      width: Math.min(Math.max(rect.left + Math.max(rect.width, 0), left), bounds.width) - left,
      height: Math.min(Math.max(rect.top + Math.max(rect.height, 0), top), bounds.height) - top,
    };
  };
  clampRectsToBounds = (rects, bounds) => {
    if (!Array.isArray(rects)) return [];
    var clampedRects = [];
    for (let rect of rects) {
      if (clampedRects.length >= 128) break;
      if (isValidBoundingRect(rect)) {
        rects = clampRectToBounds(rect, bounds);
        if (rects.width > 0 && rects.height > 0) {
          clampedRects.push(rects);
        }
      }
    }
    return clampedRects;
  };
  DYNAMIC_UI_ARTIFACT_ORIGIN = {
    ui_origin: "artifact",
  };
  useScrollContainerHeight = (enabled) => {
    var container = React.useContext(ScrollContainerContext)?.container,
      [height, setHeight] = React.useState(() => window.innerHeight);
    React.useLayoutEffect(() => {
      if (enabled) {
        if (!container) {
          let handleResize = () => {
            setHeight(window.innerHeight);
          };
          setHeight(window.innerHeight);
          window.addEventListener("resize", handleResize);
          return () => {
            window.removeEventListener("resize", handleResize);
          };
        }
        var updateHeight = () => {
          setHeight(container.clientHeight || window.innerHeight);
        };
        updateHeight();
        var resizeObserver = new ResizeObserver(updateHeight);
        resizeObserver.observe(container);
        return () => {
          resizeObserver.disconnect();
        };
      }
    }, [container, enabled]);
    return height;
  };
  DynamicUiRenderer = ({
    html: html,
    cssVariables = {},
    maxHeight: maxHeight,
    activeCommentTarget: activeCommentTarget,
    onActiveCommentTargetFocused: onActiveCommentTargetFocused,
    reloadTrigger: reloadTrigger,
  }) => {
    var isFullHeight = maxHeight === undefined,
      scrollContainerHeight = useScrollContainerHeight(isFullHeight),
      { cascadeId: cascadeId } = React.useContext(ArtifactCascadeContext),
      { ari: ari } = useArtifactsViewContext(),
      logObservabilityData = useLogObservabilityData(),
      insertPromptIntoEditor = useInsertPromptIntoEditor({
        draftKey: cascadeId,
      }),
      logClickEvent = useLogClickEvent(),
      ref = React.useRef(null),
      [host, setHost] = React.useState(null);
    cascadeId = React.useCallback((current) => {
      ref.current = current;
      setHost(current);
    }, []);
    var [selection, setSelection] = React.useState(null),
      [anchorRects, setAnchorRects] = React.useState({}),
      [offscreenAnchorIds, setOffscreenAnchorIds] = React.useState(() => new Set()),
      ref2 = React.useRef(null),
      { addTextToChat: addTextToChat, isNoop: isNoop } = useAddTextToChat(),
      textSelectionShortcuts = useFeatureManager(),
      handleMessage = textSelectionShortcuts.get("paneSelectionActions"),
      downloadFeature = textSelectionShortcuts.get("download") ?? defaultDownloadFeature,
      analyticsService = useAgentManagerServices()?.core.analyticsService,
      enableTextSelection = !isNoop && (handleMessage?.addToChat ?? false);
    textSelectionShortcuts = useInsertMentionShortcuts();
    var textSelectionCommentShortcuts = useArtifactCommentShortcuts(),
      enableTextSelectionComments =
        isFullHeight && enableTextSelection && (handleMessage?.htmlArtifactComments ?? false),
      {
        pendingComments: pendingComments,
        anchorSpecs: anchorSpecs,
        submitComment: submitComment,
        editComment: editComment,
        removeComment: removeComment,
      } = useArtifactTextSelectionComments(),
      [draftAnchor, handleDraftAnchorChange] = React.useState(null),
      handleRef = React.useRef(null),
      ref3 = React.useRef(null),
      [prevRenderState, setPrevRenderState] = React.useState({
        html: html,
        sourceUri: ari.sourceUri,
        reloadTrigger: reloadTrigger,
      });
    if (
      prevRenderState.html !== html ||
      prevRenderState.sourceUri !== ari.sourceUri ||
      prevRenderState.reloadTrigger !== reloadTrigger
    ) {
      setPrevRenderState({
        html: html,
        sourceUri: ari.sourceUri,
        reloadTrigger: reloadTrigger,
      });
      setSelection(null);
      setAnchorRects({});
      setOffscreenAnchorIds(new Set());
    }
    var postToIframe = React.useCallback((message) => {
        ref.current?.querySelector("iframe")?.contentWindow?.postMessage(message, "*");
      }, []),
      clearSelection = React.useCallback(() => {
        setSelection(null);
        ref2.current = null;
        postToIframe({
          type: "TEXT_SELECTION_CLEAR",
        });
      }, [postToIframe]);
    React.useEffect(() => {
      if (enableTextSelectionComments) {
        var anchors = draftAnchor ? [draftAnchor, ...anchorSpecs] : anchorSpecs;
        ref3.current = anchors;
        postToIframe({
          type: "RESOLVE_ANCHORS",
          anchors: anchors,
        });
      } else ref3.current = null;
    }, [enableTextSelectionComments, anchorSpecs, draftAnchor, postToIframe]);
    var validAnchorIds = React.useMemo(() => {
      var set = new Set(anchorSpecs.map((item) => item.id));
      if (draftAnchor) {
        set.add(draftAnchor.id);
      }
      return set;
    }, [anchorSpecs, draftAnchor]);
    React.useEffect(() => {
      if (selection) {
        var handleMouseDown = (event) => {
          if (!ref.current?.contains(event.target)) {
            clearSelection();
          }
        };
        document.addEventListener("mousedown", handleMouseDown);
        return () => {
          document.removeEventListener("mousedown", handleMouseDown);
        };
      }
    }, [selection, clearSelection]);
    var handleAddToChat = React.useCallback(
      (selectedText) => {
        if (addTextToChat(selectedText)) {
          logClickEvent(analyticsEvents.SELECTION_MENTION_INSERT, "html_artifact_selection_popup");
          clearSelection();
        }
      },
      [addTextToChat, logClickEvent, clearSelection]
    );
    useLogArtifactRendered(ari, "DYNAMIC_UI_RENDERED", DYNAMIC_UI_ARTIFACT_ORIGIN);
    var embedInteractionHandler = useEmbedInteractionHandler(
        React.useCallback(
          (interaction_type) => {
            if (interaction_type === "click" && enableTextSelectionComments) {
              ref.current?.dispatchEvent(
                new MouseEvent("mousedown", {
                  bubbles: true,
                })
              );
            }
            logObservabilityData({
              type: "DYNAMIC_UI_INTERACTION",
              nonSensitiveData: {
                ui_origin: "artifact",
                interaction_type: interaction_type,
              },
              sensitiveData: {
                artifact_uri: ari.sourceUri,
              },
            });
          },
          [logObservabilityData, ari, enableTextSelectionComments]
        )
      ),
      embedDownloadHandler = useEmbedDownloadHandler({
        downloadBlob: downloadFeature.downloadBlob,
        onDownload: React.useCallback(() => {
          logObservabilityData({
            type: "DYNAMIC_UI_INTERACTION",
            nonSensitiveData: {
              ui_origin: "artifact",
              interaction_type: "download",
            },
            sensitiveData: {
              artifact_uri: ari.sourceUri,
            },
          });
        }, [logObservabilityData, ari]),
        onError: React.useCallback(
          (error) => {
            if (analyticsService) {
              recordUiClientError(analyticsService, uiErrorIds.ARTIFACT_DOWNLOAD_FAILED, error);
            }
          },
          [analyticsService]
        ),
      }),
      handleStartComment = React.useCallback(() => {
        var selectionData = ref2.current;
        selectionData =
          selectionData?.html === html &&
          selectionData.sourceUri === ari.sourceUri &&
          selectionData.reloadTrigger === reloadTrigger
            ? selectionData.selection
            : undefined;
        handleRef.current?.startComment(selectionData);
      }, [html, ari.sourceUri, reloadTrigger]);
    handleMessage = React.useCallback(
      (afterText) => {
        if (afterText && typeof afterText === "object")
          if (afterText.type === "SELECTION_SCRIPT_READY") {
            if (ref3.current)
              postToIframe({
                type: "RESOLVE_ANCHORS",
                anchors: ref3.current,
              });
          } else if (afterText.type === "TEXT_SELECTION") {
            if (enableTextSelection) {
              var text =
                  "text" in afterText && typeof afterText.text === "string" ? afterText.text : "",
                rect = "rect" in afterText ? afterText.rect : undefined;
              if (!text.trim() || text.length > 8192 || !isValidBoundingRect(rect)) {
                ref2.current = null;
                setSelection(null);
              } else {
                var rects2 = ref.current?.getBoundingClientRect();
                rect = rects2
                  ? clampRectToBounds(rect, rects2)
                  : {
                      ...rect,
                      width: Math.max(rect.width, 0),
                      height: Math.max(rect.height, 0),
                    };
                rects2 = rects2
                  ? clampRectsToBounds("rects" in afterText ? afterText.rects : undefined, rects2)
                  : [];
                var beforeText =
                  "beforeText" in afterText && typeof afterText.beforeText === "string"
                    ? afterText.beforeText.slice(-256)
                    : "";
                afterText =
                  "afterText" in afterText && typeof afterText.afterText === "string"
                    ? afterText.afterText.slice(0, 256)
                    : "";
                afterText = {
                  text: text,
                  rect: rect,
                  rects: rects2,
                  beforeText: beforeText,
                  afterText: afterText,
                };
                ref2.current = {
                  html: html,
                  sourceUri: ari.sourceUri,
                  reloadTrigger: reloadTrigger,
                  selection: afterText,
                };
                setSelection(afterText);
              }
            }
          } else if (afterText.type === "TEXT_SELECTION_ADD") {
            afterText =
              "text" in afterText && typeof afterText.text === "string" ? afterText.text : "";
            text = ref2.current;
            if (
              enableTextSelection &&
              afterText.trim() &&
              text?.html === html &&
              text.sourceUri === ari.sourceUri &&
              text.reloadTrigger === reloadTrigger &&
              afterText === text.selection.text
            )
              handleAddToChat(afterText);
          } else if (afterText.type === "TEXT_SELECTION_COMMENT") {
            afterText =
              "text" in afterText && typeof afterText.text === "string" ? afterText.text : "";
            text = ref2.current;
            if (
              enableTextSelectionComments &&
              afterText.trim() &&
              text?.html === html &&
              text.sourceUri === ari.sourceUri &&
              text.reloadTrigger === reloadTrigger &&
              afterText === text.selection.text
            )
              handleStartComment();
          } else if (afterText.type === "TEXT_SELECTION_ANCHORS") {
            beforeText =
              "anchors" in afterText && Array.isArray(afterText.anchors) ? afterText.anchors : [];
            if ((rects2 = ref.current?.getBoundingClientRect())) {
              afterText = {};
              rect = new Set();
              for (text of beforeText) {
                if (!text || typeof text !== "object" || typeof text.id !== "string") continue;
                beforeText = text.id;
                let rects = text.rects;
                if (validAnchorIds.has(beforeText)) {
                  afterText[beforeText] = clampRectsToBounds(rects, rects2);
                  if (
                    afterText[beforeText].length === 0 &&
                    Array.isArray(rects) &&
                    rects.some(isValidBoundingRect)
                  ) {
                    rect.add(beforeText);
                  }
                }
              }
              setAnchorRects(afterText);
              setOffscreenAnchorIds(rect);
            }
          } else if (!embedInteractionHandler(afterText) && !embedDownloadHandler(afterText))
            if (afterText.type !== "PROMPT") {
              logObservabilityData({
                type: "DYNAMIC_UI_INTERACTION",
                nonSensitiveData: {
                  ui_origin: "artifact",
                  interaction_type: "unknown",
                },
                sensitiveData: {
                  artifact_uri: ari.sourceUri,
                },
              });
              console.warn("Unknown message from iframe:", afterText);
            } else if (
              (afterText =
                "prompt" in afterText && typeof afterText.prompt === "string"
                  ? afterText.prompt
                  : "")
            ) {
              logObservabilityData({
                type: "DYNAMIC_UI_INTERACTION",
                nonSensitiveData: {
                  ui_origin: "artifact",
                  interaction_type: "prompt",
                },
                sensitiveData: {
                  artifact_uri: ari.sourceUri,
                },
              });
              insertPromptIntoEditor(afterText);
            }
      },
      [
        logObservabilityData,
        insertPromptIntoEditor,
        embedInteractionHandler,
        embedDownloadHandler,
        ari,
        html,
        reloadTrigger,
        handleAddToChat,
        enableTextSelection,
        validAnchorIds,
        postToIframe,
        enableTextSelectionComments,
        handleStartComment,
      ]
    );
    return (
      <div ref={cascadeId} className="relative">
        <HtmlSandboxFrame
          htmlContent={html}
          title="Antigravity Interactive HTML"
          className={isFullHeight ? "block" : undefined}
          cssVariables={cssVariables}
          onMessage={handleMessage}
          autoResize={!isFullHeight}
          height={isFullHeight ? `${scrollContainerHeight}px` : undefined}
          autoResizeMaxHeight={maxHeight}
          allowTailwind
          enableDownloadBridge
          dataTestId="artifact-dynamic-ui-iframe"
          enableTextSelection={enableTextSelection}
          enableTextSelectionComments={enableTextSelectionComments}
          textSelectionShortcuts={textSelectionShortcuts}
          textSelectionCommentShortcuts={textSelectionCommentShortcuts}
          reloadTrigger={reloadTrigger}
        />
        {selection && enableTextSelection && (
          <HtmlSelectionPopup
            selection={selection}
            host={host}
            onAddToChat={() => {
              handleAddToChat(selection.text);
            }}
            onComment={enableTextSelectionComments ? handleStartComment : undefined}
          />
        )}
        {enableTextSelectionComments && (
          <HtmlArtifactCommentsOverlay
            handleRef={handleRef}
            host={host}
            artifactUri={ari.sourceUri}
            selection={selection}
            clearSelection={clearSelection}
            submitComment={submitComment}
            pendingComments={pendingComments}
            anchorRects={anchorRects}
            offscreenAnchorIds={offscreenAnchorIds}
            editComment={editComment}
            removeComment={removeComment}
            onDraftAnchorChange={handleDraftAnchorChange}
            activeCommentTarget={activeCommentTarget}
            onActiveCommentTargetFocused={onActiveCommentTargetFocused}
          />
        )}
      </div>
    );
  };
  CosCanvasArtifactViewer = ({
    html: html,
    cssVariables = {},
    onCanvasAction: onCanvasAction,
    reloadTrigger: reloadTrigger,
  }) => {
    var height = useScrollContainerHeight(true),
      { ari: ari } = useArtifactsViewContext();
    return (
      <div
        className="flex flex-col overflow-hidden"
        style={{
          height: height,
        }}
      >
        <CosCanvasBanner sourceUri={ari.sourceUri.toString()} />
        <HtmlSandboxFrame
          htmlContent={html}
          title="Chief of Staff canvas"
          cssVariables={cssVariables}
          height={`${Math.max(height - 22, 0)}px`}
          scriptFree
          onCanvasAction={onCanvasAction}
          dataTestId="cos-canvas-iframe"
          reloadTrigger={reloadTrigger}
        />
      </div>
    );
  };
  MarkdownArtifactViewer = ({
    tokenizationService: tokenizationService,
    openUri: openUri,
    openUrlInPreview: openUrlInPreview,
    resolveArtifactUrl: resolveArtifactUrl,
    MermaidDiagram: MermaidDiagram,
    latexFeature: latexFeature,
    cssVariablesProvider: cssVariablesProvider,
    isDynamicUIEnabled = false,
    activeCommentTarget: activeCommentTarget,
    onActiveCommentTargetFocused: onActiveCommentTargetFocused,
    linkHandlers: linkHandlers,
  }) => {
    var {
        ari: ari,
        contents: contents,
        fileExt: fileExt,
        submitArtifactComment: submitArtifactComment,
        removeBatchComment: removeBatchComment,
        reviewCommentsBatch: reviewCommentsBatch,
        editComment: editComment,
      } = useArtifactsViewContext(),
      markdown = React.useMemo(
        () =>
          TEXT_FILE_EXTENSIONS.includes(fileExt)
            ? contents
            : "```" + fileExt.replace(".", "") + "\n" + contents + "\n```",
        [contents, fileExt]
      ),
      pendingComments = React.useMemo(
        () =>
          reviewCommentsBatch.map((item) => ({
            id: item.id,
            comment: item.comment,
            initialPositioning: item.initialPositioning,
          })),
        [reviewCommentsBatch]
      ),
      submitComment = React.useCallback(
        (selectionInfo, comment) => {
          submitArtifactComment({
            selection: create(codeiumCommonPb.ArtifactSelectionSchema, {
              selection: {
                case: "textSelection",
                value: create(codeiumCommonPb.TextSelectionSchema, {
                  startLine: Math.max(0, selectionInfo.context.startLine - 1),
                  endLine: selectionInfo.context.endLine,
                  content: selectionInfo.context.textSelection,
                }),
              },
            }),
            comment: comment,
            initInfo: selectionInfo.context,
          });
        },
        [submitArtifactComment]
      ),
      artifactsDir = React.useMemo(() => {
        var sourceUri = ari.sourceUri ? String(ari.sourceUri) : "";
        sourceUri = (sourceUri && tryToFileUri(sourceUri)) || sourceUri;
        var lastSlashIndex = sourceUri.lastIndexOf("/");
        return lastSlashIndex !== -1 ? sourceUri.substring(0, lastSlashIndex) : sourceUri;
      }, [ari.sourceUri]);
    return React.createElement(
      "div",
      {
        className: "pb-6",
        ["data-print-root"]: ari.sourceUri?.toString() ?? "",
      },
      <CommentableContent
        submitComment={submitComment}
        removeComment={removeBatchComment}
        pendingComments={pendingComments}
        editComment={editComment}
        fileUri={ari.sourceUri}
        fileContents={contents}
        isArtifact
        activeCommentTarget={activeCommentTarget}
        onActiveCommentTargetFocused={onActiveCommentTargetFocused}
      >
        <CustomMarkdown
          markdown={markdown}
          artifactsDir={artifactsDir}
          baseDirUri={artifactsDir || undefined}
          MermaidDiagram={MermaidDiagram}
          latexFeature={latexFeature}
          tokenizationService={tokenizationService}
          openUri={openUri}
          openUrlInPreview={openUrlInPreview}
          resolveArtifactUrl={resolveArtifactUrl}
          getHtmlAttributes={getHtmlAttributes}
          DynamicUIRenderer={isDynamicUIEnabled ? DynamicUiRenderer : undefined}
          cssVariablesProvider={cssVariablesProvider}
          parseFrontmatter
          virtualize
          {...linkHandlers}
        />
      </CommentableContent>
    );
  };
  URI_SCHEME_PREFIX_REGEX2 = /^[a-zA-Z][a-zA-Z0-9+.-]*:/;
  HTTP_URL_REGEX = /^https?:\/\//i;
  DATA_OR_BLOB_URI_REGEX = /^(?:data|blob):/i;
  __S.PPc = null;
  ArtifactPreviewFallback = ({
    message: message,
    url: url,
    onDownload: onDownload,
    fileUri: fileUri,
    testId: testId,
  }) => {
    fileUri = fileUri?.split("/").pop() ?? "file";
    return (
      <div
        data-testid={testId}
        className="flex h-full w-full flex-col items-center justify-center gap-2 opacity-80"
      >
        <span>{message}</span>
        {onDownload ? (
          <ArtifactDownloadButton onDownload={onDownload} fileName={fileUri} />
        ) : url ? (
          <a href={url} download={fileUri} className="underline" target="_blank" rel="noreferrer">
            {"Download "}
            {fileUri}
          </a>
        ) : (
          <span>{fileUri}</span>
        )}
      </div>
    );
  };
  ArtifactDownloadButton = ({ onDownload: onDownload, fileName: fileName }) => {
    var recordError = useRecordError();
    return (
      <button
        type="button"
        className="underline"
        onClick={() => {
          onDownload().catch((error) => {
            recordError(uiErrorIds.ARTIFACT_DOWNLOAD_FAILED, error);
          });
        }}
      >
        {"Download "}
        {fileName}
      </button>
    );
  };
  PdfArtifactViewer = ({
    data: data,
    url: url,
    fileUri: fileUri,
    surface = "artifact_pane",
    pendingAnnotations: pendingAnnotations,
    onComment: onComment,
    onUpdateComment: onUpdateComment,
    onDeleteComment: onDeleteComment,
  }) => {
    var { logEvent: logEvent } = useLogEvent(),
      ref = React.useRef(null),
      clearSelectionRef = React.useRef(null),
      [current, setCurrent] = React.useState(null),
      [commentTarget, setCommentTarget] = React.useState(null),
      [textSelectionState, setTextSelectionState] = React.useState(null),
      [activeAnnotationId, setActiveAnnotationId] = React.useState(null),
      [isEditingAnnotation, setIsEditingAnnotation] = React.useState(false),
      [isRectInViewport, setIsRectInViewport] = React.useState(true),
      ref3 = React.useRef(null),
      source_type = __S.PPc === null ? "fallback" : data ? "bytes" : "url",
      documentKey = React.useMemo(() => {
        a: {
          var ea = fileUri?.trim();
          if (ea && !DATA_OR_BLOB_URI_REGEX.test(ea)) {
            try {
              var candidateUri = stripUriFragment(ea);
            } catch {
              candidateUri = ea.split("#")[0];
            }
            if (candidateUri) {
              var resolvedKey = candidateUri;
              break a;
            }
          }
          if ((candidateUri = url?.trim())) {
            ea = URI_SCHEME_PREFIX_REGEX2.test(candidateUri);
            if (!ea || HTTP_URL_REGEX.test(candidateUri))
              try {
                let parsedUrl = ea
                  ? new URL(candidateUri)
                  : new URL(candidateUri, "https://document-key.invalid");
                parsedUrl.searchParams.delete("v");
                parsedUrl.hash = "";
                resolvedKey =
                  parsedUrl.origin === "https://document-key.invalid"
                    ? `${parsedUrl.pathname}${parsedUrl.search}`
                    : parsedUrl.toString();
                break a;
              } catch {}
          }
          resolvedKey = undefined;
        }
        return resolvedKey;
      }, [fileUri, url]),
      current2 = `${surface}:${source_type}:${documentKey ?? fileUri ?? url ?? (data ? "inline-bytes" : "empty")}`,
      ref4 = React.useRef(null);
    React.useEffect(() => {
      if (ref4.current !== current2) {
        ref4.current = current2;
        logEvent(analyticsEvents.PDF_VIEWER_OPEN, {
          extra: {
            surface: surface,
            source_type: source_type,
          },
        });
      }
    }, [logEvent, current2, source_type, surface]);
    var handleDocumentRenderSuccess = React.useCallback(
        ({ totalPages: totalPages, latencyMs: latencyMs }) => {
          if (!(totalPages <= 0)) {
            logEvent(analyticsEvents.PDF_VIEWER_RENDER_SUCCESS, {
              extra: {
                surface: surface,
                source_type: source_type,
                latency_ms: String(Math.max(0, Math.round(latencyMs))),
                page_count_bucket:
                  totalPages <= 1
                    ? "1"
                    : totalPages <= 5
                      ? "2_5"
                      : totalPages <= 20
                        ? "6_20"
                        : totalPages <= 100
                          ? "21_100"
                          : "100_plus",
              },
            });
          }
        },
        [logEvent, source_type, surface]
      ),
      handleDocumentLoadError = React.useCallback(
        (error, fa) => {
          var PDF_VIEWER_LOAD_ERROR = analyticsEvents.PDF_VIEWER_LOAD_ERROR,
            errorInstance = error instanceof Error ? error : null;
          var error_category = (errorInstance?.name ?? "").toLowerCase();
          error = (
            errorInstance?.message ?? (typeof error === "string" ? error : "")
          ).toLowerCase();
          fa = (fa ?? "").toLowerCase();
          error_category =
            error_category.includes("password") ||
            error.includes("password") ||
            error.includes("encrypted")
              ? "password_required"
              : error.includes("failed to fetch pdf:") ||
                  /\bhttp\s+\d{3}\b/.test(error) ||
                  /\bstatus(?:\s+code)?\s*:?\s*[45]\d{2}\b/.test(error)
                ? "fetch_http_error"
                : (error_category === "typeerror" &&
                      (error.includes("fetch") || error.includes("network"))) ||
                    error.includes("networkerror") ||
                    error.includes("network error") ||
                    error.includes("failed to fetch") ||
                    error.includes("net::err_")
                  ? "network_error"
                  : error_category.includes("invalidpdf") ||
                      error_category.includes("missingpdf") ||
                      error_category.includes("format") ||
                      error.includes("invalid pdf") ||
                      error.includes("missing pdf") ||
                      error.includes("corrupt") ||
                      error.includes("bad pdf") ||
                      error.includes("formaterror") ||
                      error.includes("not a pdf")
                    ? "invalid_or_corrupt_pdf"
                    : error_category.includes("worker") ||
                        error.includes("worker") ||
                        error.includes("wasm") ||
                        fa.includes("worker") ||
                        fa.includes("render")
                      ? "worker_or_runtime_error"
                      : "unknown";
          logEvent(PDF_VIEWER_LOAD_ERROR, {
            extra: {
              surface: surface,
              source_type: source_type,
              error_category: error_category,
            },
          });
        },
        [logEvent, source_type, surface]
      ),
      handleInteraction = React.useCallback(
        (action) => {
          logEvent(analyticsEvents.PDF_VIEWER_INTERACTION, {
            extra: {
              surface: surface,
              action: action,
            },
          });
        },
        [logEvent, surface]
      ),
      handleSearchInteraction = React.useCallback(() => {
        handleInteraction("search");
      }, [handleInteraction]),
      activeAnnotation = pendingAnnotations?.find((item) => item.id === activeAnnotationId),
      popoverTarget = commentTarget || activeAnnotation,
      canDismissAnnotation = !!activeAnnotation && !commentTarget && !isEditingAnnotation;
    React.useEffect(() => {
      if (canDismissAnnotation) {
        var handleMouseDown = (event) => {
            var targetNode = event.target instanceof Node ? event.target : null;
            if (!(
              !ref3.current ||
              !targetNode ||
              ref3.current.contains(targetNode) ||
              (event.target instanceof Element &&
                event.target.closest('[data-testid^="pending-annotation-"]'))
            )) {
              setActiveAnnotationId(null);
            }
          },
          handleKeyDown = (event) => {
            if (event.key === "Escape") {
              setActiveAnnotationId(null);
            }
          };
        document.addEventListener("mousedown", handleMouseDown);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
          document.removeEventListener("mousedown", handleMouseDown);
          document.removeEventListener("keydown", handleKeyDown);
        };
      }
    }, [canDismissAnnotation]);
    var {
        refs: refs,
        floatingStyles: floatingStyles,
        isPositioned: isPositioned,
        update: update,
      } = useFloating2({
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          offset(8),
          flip({
            padding: 8,
          }),
          shift({
            padding: 8,
          }),
        ],
        whileElementsMounted: whileElementsMounted,
      }),
      setFloating = refs.setFloating,
      ref2 = React.useCallback(
        (current) => {
          ref3.current = current;
          setFloating(current);
          if (!current) {
            setIsEditingAnnotation(false);
          }
        },
        [setFloating]
      );
    React.useEffect(() => {
      var container = ref.current;
      if (popoverTarget && container) {
        var pdfSourceRect = getPdfSourceRect(popoverTarget);
        refs.setPositionReference({
          contextElement:
            getPdfPageElement(container, popoverTarget.pageNumber) ??
            getPdfViewportElement(container) ??
            container,
          getBoundingClientRect: () => {
            var pageRect = getPdfPageElement(container, popoverTarget.pageNumber);
            if (pdfSourceRect) {
              if (!pageRect) return new DOMRect(0, -1e4, 0, 0);
              pageRect = pageRect.getBoundingClientRect();
              return new DOMRect(
                pageRect.left + pdfSourceRect.x * pageRect.width,
                pageRect.top + pdfSourceRect.y * pageRect.height,
                pdfSourceRect.width * pageRect.width,
                pdfSourceRect.height * pageRect.height
              );
            }
            return "clientRect" in popoverTarget && popoverTarget.clientRect
              ? new DOMRect(
                  popoverTarget.clientRect.left,
                  popoverTarget.clientRect.top,
                  popoverTarget.clientRect.width,
                  popoverTarget.clientRect.height
                )
              : new DOMRect(0, 0, 0, 0);
          },
        });
        var updatePosition = () => {
          setIsRectInViewport(
            isPdfRectInViewport(container, popoverTarget.pageNumber, pdfSourceRect)
          );
          update();
        };
        updatePosition();
        return observePdfLayoutChanges(container, popoverTarget.pageNumber, updatePosition);
      }
    }, [popoverTarget, refs, update]);
    var ref5 = React.useRef(null),
      ref6 = React.useRef(fileUri);
    React.useEffect(() => {
      ref5.current = current;
      ref6.current = fileUri;
    }, [current, fileUri]);
    var selectionPageNumber = !commentTarget && current ? current.pageNumber : null;
    React.useEffect(() => {
      var container = ref.current;
      if (selectionPageNumber !== null && container)
        return observePdfLayoutChanges(container, selectionPageNumber, () => {
          var source = ref5.current;
          if (source) {
            if (isPdfRectInViewport(container, source.pageNumber, getPdfSourceRect(source))) {
              setTextSelectionState({
                source: source,
                value: buildPdfTextSelection(source, container, ref6.current),
              });
            } else {
              setTextSelectionState(null);
            }
          }
        });
    }, [selectionPageNumber]);
    var selection =
        textSelectionState && textSelectionState.source === current
          ? textSelectionState.value
          : null,
      handleStartComment = React.useCallback(() => {
        if (current) {
          var viewportRect =
            textSelectionState && textSelectionState.source === current
              ? textSelectionState.value.viewportRect
              : null;
          setActiveAnnotationId(null);
          setIsEditingAnnotation(false);
          setCommentTarget(
            viewportRect
              ? {
                  ...current,
                  clientRect: {
                    left: viewportRect.left,
                    top: viewportRect.top,
                    width: viewportRect.width,
                    height: viewportRect.height,
                  },
                }
              : current
          );
          setCurrent(null);
        }
      }, [textSelectionState, current]),
      clearSelection = React.useCallback(() => {
        setCurrent(null);
      }, []),
      handleSubmit = React.useCallback(
        (comment) => {
          if (commentTarget) {
            handleInteraction("comment_submit");
            onComment?.({
              type: commentTarget.type,
              pageNumber: commentTarget.pageNumber,
              targetText: commentTarget.targetText,
              imageDataUrl: commentTarget.imageDataUrl,
              box: commentTarget.box,
              rects: commentTarget.rects,
              comment: comment,
            });
            clearSelectionRef.current?.();
            setCommentTarget(null);
            setCurrent(null);
          }
        },
        [commentTarget, handleInteraction, onComment]
      ),
      handleCancel = React.useCallback(() => {
        clearSelectionRef.current?.();
        setCommentTarget(null);
        setCurrent(null);
      }, []),
      handleSelectionChange = React.useCallback(
        (source) => {
          if (source) {
            setActiveAnnotationId(null);
            setIsEditingAnnotation(false);
            if (source.type === "image") {
              ref5.current = null;
              setCurrent(null);
              setCommentTarget(source);
            } else {
              ref5.current = source;
              setCommentTarget(null);
              setCurrent(source);
              let container = ref.current;
              if (
                container &&
                !isPdfRectInViewport(container, source.pageNumber, getPdfSourceRect(source))
              ) {
                setTextSelectionState(null);
              } else {
                setTextSelectionState({
                  source: source,
                  value: buildPdfTextSelection(source, container, fileUri),
                });
              }
            }
          } else {
            ref5.current = null;
            setCurrent(null);
          }
        },
        [fileUri]
      ),
      handleSelectAnnotation = React.useCallback((annotationId) => {
        setActiveAnnotationId((prevId) => {
          if (prevId !== annotationId) {
            setIsEditingAnnotation(false);
          }
          return annotationId;
        });
        if (annotationId) {
          setCommentTarget(null);
          setCurrent(null);
          clearSelectionRef.current?.();
        }
      }, []),
      theme = useSelector(selectColorThemeMode) ?? "dark",
      file = React.useMemo(() => data?.slice(0), [data]),
      downloadFeature = useFeatureManager().get("download") ?? defaultDownloadFeature,
      handleDownload =
        data && fileUri
          ? () =>
              downloadFeature.downloadBlob(
                new Blob([data], {
                  type: "application/octet-stream",
                }),
                UriUtils.basename(parseUri(fileUri))
              )
          : undefined,
      context = React.useContext(FindContext),
      [searchController, handleSearchControllerReady] = React.useState(null);
    useClaimCustomFind(!!searchController);
    usePdfFindControllerSync(searchController, context, ref, handleSearchInteraction);
    return (
      <div ref={ref} data-testid="artifact-pdf-view" className="relative h-full w-full">
        {__S.PPc ? (
          <__S.PPc
            file={file}
            fileUrl={url}
            documentKey={documentKey}
            theme={theme}
            pendingAnnotations={pendingAnnotations}
            activeAnnotationId={activeAnnotationId}
            isCommenting={!!commentTarget}
            onSelectionChange={handleSelectionChange}
            onSelectAnnotation={handleSelectAnnotation}
            clearSelectionRef={clearSelectionRef}
            onSearchControllerReady={handleSearchControllerReady}
            onDocumentRenderSuccess={handleDocumentRenderSuccess}
            onDocumentLoadError={handleDocumentLoadError}
            onInteraction={handleInteraction}
          />
        ) : (
          <ArtifactPreviewFallback
            message="Inline PDF preview is not available in this environment."
            url={url}
            onDownload={handleDownload}
            fileUri={fileUri}
            testId="artifact-pdf-fallback"
          />
        )}
        {!commentTarget && selection && (
          <div data-find-ignore="true">
            <SelectionPopup
              selectionAreaRef={ref}
              handleStartComment={handleStartComment}
              selection={selection}
              clearSelection={clearSelection}
              fileUri={fileUri}
              supportsLineNumbers={false}
              externalSelection
            />
          </div>
        )}
        {commentTarget && (
          <CommentBox
            rootRef={refs.setFloating}
            absolutePositioning={{
              ...floatingStyles,
              cursor: "default",
              visibility: isPositioned && isRectInViewport ? undefined : "hidden",
              pointerEvents: isPositioned && isRectInViewport ? undefined : "none",
            }}
            onCancel={handleCancel}
            onSubmit={handleSubmit}
            fileUri={fileUri}
            layout="floating"
            positioningMetadata={{
              surface: "file",
              lineNumber: commentTarget.pageNumber ?? 1,
            }}
          />
        )}
        {!commentTarget && activeAnnotation && (
          <div
            ref={ref2}
            data-testid="pdf-selected-annotation-popover"
            data-find-ignore="true"
            className="z-50 w-[min(480px,calc(100vw-24px))]"
            style={{
              ...floatingStyles,
              cursor: "default",
              visibility: isPositioned && isRectInViewport ? undefined : "hidden",
              pointerEvents: isPositioned && isRectInViewport ? undefined : "none",
            }}
          >
            <CommentCard
              key={activeAnnotation.id}
              commentId={activeAnnotation.id}
              pendingComment={activeAnnotation.comment ?? ""}
              fileUri={fileUri}
              selectionContext={{
                beforeText: "",
                afterText: "",
                textSelection: activeAnnotation.targetText ?? "",
                startLine: activeAnnotation.pageNumber,
                endLine: activeAnnotation.pageNumber,
                box: activeAnnotation.box,
                rects: activeAnnotation.rects,
              }}
              onSubmit={(updatedComment) => {
                onUpdateComment?.(activeAnnotation.id, updatedComment);
                setIsEditingAnnotation(false);
                setActiveAnnotationId(null);
              }}
              deleteComment={(commentId) => {
                onDeleteComment?.(commentId);
                setIsEditingAnnotation(false);
                setActiveAnnotationId(null);
              }}
              onEditStart={() => {
                setIsEditingAnnotation(true);
              }}
              onEditComplete={() => {
                setIsEditingAnnotation(false);
                setActiveAnnotationId(null);
              }}
              layout="floating"
            />
          </div>
        )}
      </div>
    );
  };
  AudioFilePlayer = ({ url: url, filename: filename }) => (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-base-200 rounded-lg">
      <SymbolIcon name="music_note" size={32} className="mb-2" />
      <div className="font-semibold mb-4 truncate max-w-xs">{filename}</div>
      <audio src={url} controls className="w-full max-w-md" />
    </div>
  );
  RecordingArtifactViewer = ({ ari: ari, resolveArtifactUrl: resolveArtifactUrl }) => {
    var artifactFileAccessMode = useArtifactFileAccessMode(),
      d = useConversationId(),
      f = React.useMemo(() => {
        if (artifactFileAccessMode === "readFile")
          return {
            kind: "readFile",
          };
        try {
          var url = resolveArtifactUrl(ari.sourceUri.toString());
          return url
            ? {
                kind: "url",
                url: url,
              }
            : {
                kind: "readFile",
              };
        } catch (error) {
          url = formatErrorMessage(error);
          return url?.includes("CSRF token not set")
            ? {
                kind: "waitingForCsrf",
              }
            : {
                kind: "error",
                message: url,
              };
        }
      }, [artifactFileAccessMode, resolveArtifactUrl, ari.sourceUri]),
      { blobUrl: blobUrl, error: error } = useFileBlobUrl(
        f.kind === "readFile" ? ari.sourceUri.toString() : undefined,
        undefined,
        undefined,
        d
      ),
      src = f.kind === "url" ? f.url : blobUrl;
    f = f.kind === "error" ? f.message : (error ?? undefined);
    d = !src && !f;
    src = useCacheBustedImageUrl(src);
    var l = React.useMemo(() => {
      var lowerUri = ari.sourceUri.toString().toLowerCase(),
        dotIndex = lowerUri.lastIndexOf(".");
      return dotIndex >= 0 ? lowerUri.slice(dotIndex) : "";
    }, [ari.sourceUri]);
    l = !IMAGE_FILE_EXTENSIONS.includes(l);
    return f ? (
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-center p-4">
          <p className="text-error mb-2">Error loading Browser recording</p>
          <p className="text-foreground-secondary">{f}</p>
        </div>
      </div>
    ) : d ? (
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-center p-4">
          <p className="text-foreground-secondary mb-2">Loading Browser recording...</p>
        </div>
      </div>
    ) : (
      <div className="w-full h-full flex items-center justify-center">
        <MediaContextMenu
          mediaType={l ? "video" : "image"}
          src={src}
          originalFilePath={ari.sourceUri.toString()}
        >
          {l ? (
            <video
              src={src}
              controls
              autoPlay
              muted
              loop
              className="w-full h-full object-contain"
            />
          ) : (
            <img src={src} alt={ari.displayName} className="w-full h-full object-contain" />
          )}
        </MediaContextMenu>
      </div>
    );
  };
  AudioArtifactViewer = ({ ari: ari, resolveArtifactUrl: resolveArtifactUrl }) => {
    var artifactFileAccessMode = useArtifactFileAccessMode(),
      url = useConversationId();
    resolveArtifactUrl =
      artifactFileAccessMode === "readFile"
        ? undefined
        : resolveArtifactUrl(ari.sourceUri.toString());
    var { blobUrl: blobUrl, error: error } = useFileBlobUrl(
      resolveArtifactUrl ? undefined : ari.sourceUri.toString(),
      undefined,
      undefined,
      url
    );
    url = resolveArtifactUrl || blobUrl;
    if (!url && !error)
      return (
        <div className="flex items-center justify-center p-4">
          <LoadingSpinner size={16} />
        </div>
      );
    if (!url) return <div className="p-4 text-error">Unable to resolve audio source URL</div>;
    ari = UriUtils.basename(parseUri(ari.sourceUri.toString()));
    return <AudioFilePlayer url={url} filename={ari || "Audio File"} />;
  };
  PdfArtifactContainer = ({ ari: url, resolveArtifactUrl: resolveArtifactUrl }) => {
    var { logEvent: logEvent } = useLogEvent(),
      handleComment = useArtifactFileAccessMode(),
      data = useConversationId(),
      {
        submitArtifactComment: submitArtifactComment,
        reviewCommentsBatch: reviewCommentsBatch,
        editComment: editComment,
        removeBatchComment: removeBatchComment,
      } = useArtifactsViewContext(),
      fileUri = url.sourceUri.toString();
    url = handleComment === "readFile" ? undefined : resolveArtifactUrl(fileUri);
    var { content: content, error: error } = useReadFile(
      url ? undefined : resolveArtifactFileUri(fileUri),
      data
    );
    data = React.useMemo(() => (content ? content.slice().buffer : undefined), [content]);
    var error_category = !url && error ? "file_read_error" : null,
      ref = React.useRef(null);
    React.useEffect(() => {
      if (error_category) {
        var current = `${fileUri}:${error_category}`;
        if (ref.current !== current) {
          ref.current = current;
          logEvent(analyticsEvents.PDF_VIEWER_LOAD_ERROR, {
            extra: {
              surface: "artifact_pane",
              source_type: "bytes",
              error_category: error_category,
            },
          });
        }
      } else ref.current = null;
    }, [logEvent, error_category, fileUri]);
    resolveArtifactUrl = React.useMemo(
      () =>
        reviewCommentsBatch
          .filter((item) => item.ari?.sourceUri?.toString() === fileUri)
          .map((item) => {
            var pageNumber = item.initialPositioning?.startLine || 1;
            if (item.artifactSelection?.selection?.case === "imageSelection") {
              let value = item.artifactSelection.selection.value;
              return {
                id: item.id,
                pageNumber: pageNumber,
                type: "image",
                box: {
                  x: value.x,
                  y: value.y,
                  width: value.width,
                  height: value.height,
                },
                comment: item.comment,
              };
            }
            return item.artifactSelection?.selection?.case === "textSelection"
              ? {
                  id: item.id,
                  pageNumber: pageNumber,
                  type: "text",
                  targetText: item.artifactSelection.selection.value.content,
                  box: item.initialPositioning?.box,
                  rects: item.initialPositioning?.rects,
                  comment: item.comment,
                }
              : null;
          })
          .filter((item) => item !== null),
      [reviewCommentsBatch, fileUri]
    );
    handleComment = React.useCallback(
      (commentInput) => {
        if (commentInput.type === "text" && commentInput.targetText)
          submitArtifactComment({
            selection: create(codeiumCommonPb.ArtifactSelectionSchema, {
              selection: {
                case: "textSelection",
                value: create(codeiumCommonPb.TextSelectionSchema, {
                  startLine: commentInput.pageNumber,
                  endLine: commentInput.pageNumber,
                  content: commentInput.targetText,
                }),
              },
            }),
            comment: commentInput.comment,
            initInfo: {
              beforeText: "",
              afterText: "",
              textSelection: commentInput.targetText,
              startLine: commentInput.pageNumber,
              endLine: commentInput.pageNumber,
              box: commentInput.box,
              rects: commentInput.rects,
            },
          });
        else if (commentInput.type === "image" && commentInput.box && commentInput.imageDataUrl) {
          let croppedMedia = create(codeiumCommonPb.MediaSchema, {
            mimeType: "image/png",
            payload: {
              case: "inlineData",
              value: dataUrlToUint8Array(commentInput.imageDataUrl),
            },
          });
          submitArtifactComment({
            selection: create(codeiumCommonPb.ArtifactSelectionSchema, {
              selection: {
                case: "imageSelection",
                value: create(codeiumCommonPb.ArtifactImageSelectionSchema, {
                  croppedMedia: croppedMedia,
                  x: commentInput.box.x,
                  y: commentInput.box.y,
                  width: commentInput.box.width,
                  height: commentInput.box.height,
                }),
              },
            }),
            comment: commentInput.comment,
            initInfo: {
              beforeText: "",
              afterText: "",
              textSelection: "",
              startLine: commentInput.pageNumber,
              endLine: commentInput.pageNumber,
            },
          });
        }
      },
      [submitArtifactComment]
    );
    return url ? (
      <PdfArtifactViewer
        url={url}
        fileUri={fileUri}
        surface="artifact_pane"
        pendingAnnotations={resolveArtifactUrl}
        onComment={handleComment}
        onUpdateComment={editComment}
        onDeleteComment={removeBatchComment}
      />
    ) : error ? (
      <div className="p-4 text-error">
        {"Unable to load PDF: "}
        {error}
      </div>
    ) : data ? (
      <PdfArtifactViewer
        data={data}
        fileUri={fileUri}
        surface="artifact_pane"
        pendingAnnotations={resolveArtifactUrl}
        onComment={handleComment}
        onUpdateComment={editComment}
        onDeleteComment={removeBatchComment}
      />
    ) : (
      <div className="flex items-center justify-center p-4">
        <LoadingSpinner size={16} />
      </div>
    );
  };
  observableState5 = new ObservableState({});
  ArtifactNoPreviewFallback = ({ resolveArtifactUrl: resolveArtifactUrl }) => {
    var { ari: ari } = useArtifactsViewContext(),
      downloadFeature = useFeatureManager().get("download") ?? defaultDownloadFeature,
      artifactFileAccessMode = useArtifactFileAccessMode(),
      conversationId = useConversationId(),
      context = React.useContext(AgentServiceContext),
      uri = ari.sourceUri.toString(),
      url = artifactFileAccessMode === "readFile" ? undefined : resolveArtifactUrl(uri);
    return (
      <ArtifactPreviewFallback
        message="Preview is not available for this file type."
        url={url}
        onDownload={
          context
            ? async () => {
                let filename = UriUtils.basename(parseUri(uri));
                if (url) {
                  let response = await fetch(url);
                  if (!response.ok)
                    throw Error(
                      `Failed to fetch artifact: ${response.status} ${response.statusText}`
                    );
                  let blob = await response.blob();
                  await downloadFeature.downloadBlob(blob, filename);
                } else {
                  var { content: content } = await context.readFile({
                    uri: uri,
                    conversationId: conversationId,
                    userInitiated: true,
                  });
                  await downloadFeature.downloadBlob(
                    new Blob([content.slice()], {
                      type: "application/octet-stream",
                    }),
                    filename
                  );
                }
              }
            : undefined
        }
        fileUri={uri}
        testId="artifact-no-preview"
      />
    );
  };
  ArtifactContentRenderer = (props) => {
    var { ari: ari, fileExt: fileExt, contents: contents } = useArtifactsViewContext(),
      conversationId = useConversationId(),
      sourceUri = ari.sourceUri.toString(),
      nonce = useFileChangeNonce(sourceUri, conversationId, false).nonce,
      resolveArtifactUrl2 = props.resolveArtifactUrl,
      resolveArtifactUrl = React.useCallback(
        (uri) => {
          var artifactUrl2 = resolveArtifactUrl2(uri);
          return !artifactUrl2 ||
            nonce === 0 ||
            !areUrisEqual(uri, sourceUri) ||
            artifactUrl2.startsWith("blob:") ||
            artifactUrl2.startsWith("data:")
            ? artifactUrl2
            : `${artifactUrl2}${artifactUrl2.includes("?") ? "&" : "?"}v=${nonce}`;
        },
        [resolveArtifactUrl2, nonce, sourceUri]
      ),
      fileKind = React.useMemo(() => getFileKindFromExtension(fileExt), [fileExt]),
      isPdfViewerEnabled = useFeatureManager().get("pdfViewer") ?? false,
      isMendelExperimentEnabled = useIsMendelExperimentEnabled("jetski-generative-ui"),
      CodeFileViewer = props.CodeFileViewer;
    switch (fileKind) {
      case "image":
        return (
          <ImageArtifactViewer
            ari={ari}
            resolveArtifactUrl={resolveArtifactUrl}
            activeCommentTarget={props.activeCommentTarget}
            onActiveCommentTargetFocused={props.onActiveCommentTargetFocused}
          />
        );
      case "recording":
        return (
          <RecordingArtifactViewer
            key={sourceUri}
            ari={ari}
            resolveArtifactUrl={resolveArtifactUrl}
          />
        );
      case "audio":
        return <AudioArtifactViewer ari={ari} resolveArtifactUrl={resolveArtifactUrl} />;
      case "pdf":
        return isPdfViewerEnabled ? (
          <PdfArtifactContainer key={sourceUri} ari={ari} resolveArtifactUrl={resolveArtifactUrl} />
        ) : (
          <ArtifactNoPreviewFallback {...props} resolveArtifactUrl={resolveArtifactUrl} />
        );
      case "html":
        return isCosCanvasPath(sourceUri) ? (
          <HtmlArtifactViewer
            sourceUri={sourceUri}
            conversationId={conversationId}
            contents={contents}
            cssVariablesProvider={props.cssVariablesProvider}
            onCanvasAction={props.onCanvasAction}
            cosCanvas
          />
        ) : isMendelExperimentEnabled ? (
          <HtmlArtifactViewer
            sourceUri={sourceUri}
            conversationId={conversationId}
            contents={contents}
            cssVariablesProvider={props.cssVariablesProvider}
            activeCommentTarget={props.activeCommentTarget}
            onActiveCommentTargetFocused={props.onActiveCommentTargetFocused}
          />
        ) : (
          <MarkdownArtifactViewer
            key={ari.sourceUri.toString()}
            {...props}
            resolveArtifactUrl={resolveArtifactUrl}
          />
        );
      default:
        return isOfficeDocumentUri(sourceUri) ? (
          <ArtifactNoPreviewFallback {...props} resolveArtifactUrl={resolveArtifactUrl} />
        ) : CodeFileViewer && shouldUseCodeFileViewer(ari.sourceUri.toString(), fileExt) ? (
          React.createElement(CodeFileViewer, {
            fileUri: sourceUri,
            fileContents: contents,
          })
        ) : (
          <MarkdownArtifactViewer
            key={ari.sourceUri.toString()}
            {...props}
            resolveArtifactUrl={resolveArtifactUrl}
          />
        );
    }
  };
  HtmlArtifactViewer = ({
    sourceUri: sourceUri,
    conversationId: conversationId,
    contents: contents,
    cssVariablesProvider: cssVariablesProvider,
    onCanvasAction: onCanvasAction,
    cosCanvas: cosCanvas,
    activeCommentTarget: activeCommentTarget,
    onActiveCommentTargetFocused: onActiveCommentTargetFocused,
  }) => {
    sourceUri = useFileChangeNonce(sourceUri, conversationId, true).nonce;
    cssVariablesProvider = useStoreState(cssVariablesProvider || observableState5);
    return cosCanvas ? (
      <CosCanvasArtifactViewer
        html={contents}
        cssVariables={cssVariablesProvider}
        onCanvasAction={onCanvasAction}
        reloadTrigger={sourceUri}
      />
    ) : (
      <DynamicUiRenderer
        html={contents}
        cssVariables={cssVariablesProvider}
        activeCommentTarget={activeCommentTarget}
        onActiveCommentTargetFocused={onActiveCommentTargetFocused}
        reloadTrigger={sourceUri}
      />
    );
  };
  ArtifactNuxOverlay = ({ location: nuxLocation }) => {
    var {
        pushNuxUpdate: pushNuxUpdate,
        nuxesState: nuxesState,
        logEvent: logEvent,
      } = React.useContext(ArtifactCascadeContext),
      hiddenNuxes = useHiddenNuxes(),
      activeNux = React.useMemo(
        () => getNextReadyNux(nuxesState, hiddenNuxes),
        [nuxesState, hiddenNuxes]
      );
    React.useEffect(() => {
      pushNuxUpdate?.({
        kind: "setTrigger",
        trigger: codeiumCommonPb.CascadeNUXTrigger.CASCADE_NUX_TRIGGER_MANAGER_ARTIFACT_OPENED,
        ran: true,
      });
    }, [pushNuxUpdate]);
    React.useEffect(() => {
      var nuxUpdate = {
        kind: "addMountedLocation",
        location: nuxLocation,
      };
      pushNuxUpdate?.(nuxUpdate);
    }, [pushNuxUpdate, nuxLocation]);
    var handleDismissNux = React.useCallback(
      (nuxId) => {
        pushNuxUpdate?.({
          kind: "dismiss",
          nuxId: nuxId,
        });
      },
      [pushNuxUpdate]
    );
    return (
      <NuxCardOverlay
        location={nuxLocation}
        cascadeRunStatus={undefined}
        logEvent={logEvent}
        handleDismissNux={handleDismissNux}
        activeNux={activeNux}
      />
    );
  };
  ArtifactOpenErrorView = ({ error: error }) => (
    <div className="flex flex-col items-center justify-center w-full h-full">
      <div
        className="codicon codicon-error"
        style={{
          fontSize: "48px",
          color: "var(--error)",
        }}
      />
      <h2 className="mt-[10px] mb-2">View could not be opened</h2>
      <p className="opacity-50 max-w-md text-center">{error}</p>
    </div>
  );
  ArtifactReviewCommentItem = ({ comment: comment }) => {
    var b =
        comment.artifactSelection.selection.case === "imageSelection"
          ? comment.artifactSelection.selection.value
          : null,
      createElement = React.createElement,
      createElement2 = React.createElement;
    if (b?.croppedMedia) {
      b = (
        <img
          src={getInlineMediaDataUrl(b.croppedMedia)}
          alt="Selected region"
          className="max-h-28 rounded w-max object-contain border border-border"
        />
      );
    } else {
      b = comment.artifactSelection;
      b = (
        <div className="border-l-2 border-border pl-2 text-foreground/70 text-base">
          {'"'}
          {b.selection.case === "textSelection" ? b.selection.value.content : ""}
          {'"'}
        </div>
      );
    }
    return createElement.call(
      React,
      "div",
      {
        className: "text-lg",
      },
      createElement2.call(
        React,
        "div",
        {
          className: "mb-1",
        },
        b
      ),
      <div className="text-foreground text-base">{comment.comment}</div>
    );
  };
  ArtifactReviewPopover = ({ open: open, onOpenChange: onOpenChange, trigger: trigger }) => {
    var {
        reviewCommentsBatch: reviewCommentsBatch,
        ari: ari,
        artifactViewType: artifactViewType,
        metadata: metadata,
      } = useArtifactsViewContext(),
      editorRef = React.useRef(null),
      {
        startStreaming: startStreaming,
        stopStreaming: stopStreaming,
        isStreaming: isStreaming,
        hasMicrophone: hasMicrophone,
        isAudioStreamingAvailable: isAudioStreamingAvailable,
      } = useVoiceDictation({
        editorRef: editorRef,
      }),
      ref = React.useRef(null);
    useCommandHandler(
      open && isAudioStreamingAvailable && hasMicrophone ? "toggleVoiceRecording" : undefined,
      () => {
        if (isStreaming) {
          stopStreaming();
        } else {
          startStreaming();
        }
      },
      undefined,
      {
        canExecute: (Y) => isTargetWithinContainer(ref, Y),
        ignorePaneScope: true,
      }
    );
    var [isCommentsExpanded, setIsCommentsExpanded] = React.useState(false),
      [isEditorEmpty, setIsEditorEmpty] = React.useState(true),
      [submitError, setSubmitError] = React.useState(null),
      disabled = React.useMemo(
        () => isEditorEmpty && (reviewCommentsBatch?.length ?? 0) === 0,
        [isEditorEmpty, reviewCommentsBatch]
      ),
      ref2 = React.useRef(null),
      {
        cascadeId: cascadeId,
        sendMessage: sendMessage,
        logEvent: logEvent,
      } = React.useContext(ArtifactCascadeContext),
      handleClick = React.useCallback(async () => {
        if (cascadeId && editorRef.current) {
          var editorState = editorRef.current.getEditorState(),
            chunks = editorStateJsonToChunks(editorState.toJSON());
          try {
            setSubmitError(null);
            await sendMessage(chunks, []);
            logEvent("artifact_review_submitted", {
              extra: {
                total_comments: String(reviewCommentsBatch.length),
                screen: artifactViewType,
              },
            });
            clearLexicalEditor(editorRef.current);
            ref2.current = null;
            onOpenChange(false);
          } catch (error) {
            undefined;
            setSubmitError("Failed to submit comment. Please try again.");
          }
        }
      }, [logEvent, cascadeId, reviewCommentsBatch, sendMessage, onOpenChange, artifactViewType]),
      handleEnter = React.useCallback(
        (event) => {
          if (!event.shiftKey) {
            event.preventDefault();
            event.stopPropagation();
            handleClick();
          }
        },
        [handleClick]
      ),
      handleEscape = React.useCallback(
        (event, editor) => {
          if (isEditorStateEmpty(editor.getEditorState())) {
            event.preventDefault();
            onOpenChange(false);
          } else {
            event.stopPropagation();
          }
        },
        [onOpenChange]
      ),
      editorConfig = React.useMemo(
        () => ({
          ...BASE_INPUT_EDITOR_CONFIG,
          editorState: (editor) => {
            if (ref2.current) {
              var editorState = parseEditorState(editor, ref2.current);
              editor.setEditorState(editorState);
            }
          },
        }),
        []
      );
    React.useEffect(() => {
      if (open && editorRef.current) {
        let editor = editorRef.current;
        setTimeout(() => {
          if (document.hasFocus()) {
            editor._rootElement?.focus();
          }
        }, 100);
      }
    }, [open]);
    var handleEditorChange = React.useCallback((editorState) => {
        var current = JSON.stringify(editorState.toJSON());
        ref2.current = current;
        setIsEditorEmpty(isEditorStateEmpty(editorState));
      }, []),
      [hasProceeded, setHasProceeded] = React.useState(false),
      [prevSourceUri, setPrevSourceUri] = React.useState(ari.sourceUri);
    if (prevSourceUri !== ari.sourceUri) {
      setPrevSourceUri(ari.sourceUri);
      setHasProceeded(false);
    }
    var handleClick2 = React.useCallback(() => {
        setHasProceeded(true);
        logEvent("quick_proceed_clicked", {
          extra: {
            total_comments: String(reviewCommentsBatch.length),
          },
        });
        sendMessage(
          [],
          [
            create(codeiumCommonPb.ArtifactCommentSchema, {
              artifactUri: toFileUri(ari.sourceUri),
              scope: {
                case: "fullFile",
                value: {},
              },
              approvalStatus: codeiumCommonPb.ArtifactApprovalStatus.APPROVED,
              comment: "",
            }),
          ]
        );
      }, [sendMessage, ari, reviewCommentsBatch, logEvent]),
      showProceedButton = metadata?.requestFeedback === true && !hasProceeded,
      id = React.useId(),
      content = React.useMemo(
        () =>
          reviewCommentsBatch.length === 0
            ? "Proceed with implementation plan"
            : `Proceed with implementation plan and ${reviewCommentsBatch.length} comment${reviewCommentsBatch.length === 1 ? "" : "s"}`,
        [reviewCommentsBatch.length]
      ),
      { popup: popup } = useContextMenuPopup();
    return (
      <div className="flex flex-wrap items-center gap-1">
        <Popover open={open} onOpenChange={onOpenChange} placement="bottom-end">
          <PopoverTrigger2 asChild>{trigger}</PopoverTrigger2>
          <PopoverContent
            className={joinClassNames(
              "w-[30rem] max-w-[calc(100vw-2rem)] p-3 flex flex-col gap-3 border rounded-xl shadow-xl"
            )}
          >
            <div ref={ref} className="flex flex-col gap-2">
              <h2 className="font-medium">
                Submit comment{reviewCommentsBatch.length <= 1 ? "" : "s"}
              </h2>
              {submitError && <div className="text-error text-sm px-1">{submitError}</div>}
              <div className="flex flex-row gap-2 items-start">
                <div className="flex-grow">
                  <LexicalMessageInput
                    lexicalRef={editorRef}
                    handleEnter={handleEnter}
                    handleEscape={handleEscape}
                    forcePlainTextPaste
                    placeholder={
                      disabled
                        ? "Add a message..."
                        : "Add an optional message, \u23ce to submit comments"
                    }
                    contentEditableClassName="!py-1 !min-h-0 bg-secondary"
                    placeholderClassName="!top-1"
                    editorConfig={editorConfig}
                    onEditorChange={handleEditorChange}
                    contextMenuPopupFn={popup}
                  />
                </div>
                {isAudioStreamingAvailable && hasMicrophone && (
                  <VoiceRecordButton
                    isRecording={isStreaming}
                    onStart={startStreaming}
                    onStop={stopStreaming}
                  />
                )}
                <Button onClick={handleClick} size="sm" variant="primary" disabled={disabled}>
                  Submit
                </Button>
              </div>
              <div className="mt-2 text-sm px-1.5 w-full py-1 rounded transition-[background-color] duration-50 ease-in-out items-center">
                {reviewCommentsBatch.length > 0 ? (
                  <div
                    className="flex flex-row items-center cursor-pointer hover:bg-muted"
                    onClick={() => {
                      setIsCommentsExpanded(!isCommentsExpanded);
                    }}
                  >
                    <SymbolIcon
                      name="keyboard_arrow_down"
                      size={14}
                      className={joinClassNames(
                        "transition-transform duration-200 mr-1",
                        isCommentsExpanded ? "" : "-rotate-90"
                      )}
                    />
                    <span>
                      {"Review "}
                      {reviewCommentsBatch.length}
                      {" comment"}
                      {reviewCommentsBatch.length === 1 ? "" : "s"}
                    </span>
                  </div>
                ) : (
                  <div className="text-secondary-foreground select-none">
                    Select text in the artifact to add a comment
                  </div>
                )}
              </div>
              {isCommentsExpanded && (
                <div className="flex flex-col gap-4 max-h-60 overflow-y-auto pl-4">
                  {reviewCommentsBatch.map((comment) => (
                    <ArtifactReviewCommentItem key={comment.id} comment={comment} />
                  ))}
                </div>
              )}
            </div>
          </PopoverContent>
        </Popover>
        {showProceedButton && (
          <>
            <Button
              onClick={handleClick2}
              variant="primary"
              size="xs"
              className="mr-2"
              data-tooltip-id={id}
            >
              <span className="flex items-center gap-1 whitespace-nowrap">
                Proceed
                {reviewCommentsBatch.length > 0 && (
                  <>
                    {" "}
                    {"\u2022 "}
                    {reviewCommentsBatch.length}
                    <SymbolIcon name="chat_bubble" size={12} className="translate-y-[0.5px]" />
                  </>
                )}
              </span>
            </Button>
            <CompactTooltipBaseUi id={id} content={content} place="bottom-start" />
          </>
        )}
      </div>
    );
  };
  HeaderActionButtons = ({ mainActions: mainActions, overflowActions: overflowActions }) => (
    <>
      {overflowActions.length > 0 && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <HeaderButtonIcon
              iconName="more_vert"
              dataTestId="more-actions-overflow"
              className="shrink-0"
            />
          </DropdownMenuTrigger>
          <HeaderOverflowMenuContent overflowActions={overflowActions} />
        </DropdownMenu>
      )}
      {mainActions.map((item, index) => (
        <HeaderButtonIcon
          key={index}
          iconName={item.iconName}
          onClick={item.onClick}
          dataTooltipId={`tooltip-header-action-${index}`}
          state={item.state}
          aria-label={item.ariaLabel}
          dataTestId={item.dataTestId}
          className="shrink-0"
        />
      ))}
      {mainActions.map((item, index) => (
        <CompactTooltipBaseUi key={index} id={`tooltip-header-action-${index}`} place="bottom-end">
          {item.tooltip}
        </CompactTooltipBaseUi>
      ))}
    </>
  );
  ActionIcon = ({ iconName: iconName }) =>
    typeof iconName === "string" ? (
      <SymbolIcon name={iconName} size={16} className="text-secondary-foreground shrink-0" />
    ) : (
      React.createElement(iconName, {
        size: 16,
        className: "text-secondary-foreground shrink-0",
      })
    );
  HeaderOverflowActionItem = ({ action: action }) => (
    <DropdownMenuItem
      onClick={action.onClick}
      disabled={action.state === "disabled"}
      icon={<ActionIcon iconName={action.iconName} />}
      description={
        action.state === "disabled" && action.disabledReason ? (
          <span className="block max-w-64 whitespace-normal break-words">
            {action.disabledReason}
          </span>
        ) : undefined
      }
      data-testid={action.dataTestId}
    >
      <span className="truncate">{action.tooltip}</span>
    </DropdownMenuItem>
  );
  HeaderOverflowMenuContent = ({ overflowActions: overflowActions }) => (
    <DropdownMenuContent className="min-w-[180px]">
      {overflowActions.map((action, index) =>
        "submenu" in action ? (
          <OverlayMenuSubmenu key={index} title={action.tooltip}>
            <OverlayMenuSubmenuTrigger data-testid={action.dataTestId}>
              <ActionIcon iconName={action.iconName} />
              <span className="truncate">{action.tooltip}</span>
            </OverlayMenuSubmenuTrigger>
            <DropdownMenuContent side="right" align="start" className="min-w-[180px]">
              {action.submenu.map((action, index) => (
                <HeaderOverflowActionItem key={index} action={action} />
              ))}
            </DropdownMenuContent>
          </OverlayMenuSubmenu>
        ) : (
          <HeaderOverflowActionItem key={index} action={action} />
        )
      )}
    </DropdownMenuContent>
  );
  ArtifactViewHeader = ({ mainActions = [], overflowActions = [] } = {}) => {
    var { ari: ari, artifactViewType: artifactViewType } = useArtifactsViewContext(),
      f = useFeatureManager(),
      hasAvatarSpacer = f.get("avatarSpacer") ?? false;
    f = f.get("mobileLayout")?.enabled === true;
    var isEditorView = artifactViewType === "editor";
    return (
      <>
        {artifactViewType === "manager-review" && <ArtifactHeaderReviewActions />}
        {isEditorView && (
          <div
            className={joinClassNames(
              "bg-inherit w-full border-0 border-solid border-border shrink-0 pl-4 p-2 border-b-[1px]"
            )}
            data-testid="artifact-editor-header"
            style={
              hasAvatarSpacer
                ? {
                    paddingRight: f ? 79 : 77,
                  }
                : undefined
            }
          >
            <div className="flex flex-row items-center justify-between flex-wrap gap-2 w-full min-w-0">
              <span className="flex items-center min-w-0 flex-wrap">
                <span className="font-semibold shrink-1 truncate">{ari.displayName}</span>
              </span>
              <div
                className={joinClassNames("flex items-center", hasAvatarSpacer ? "gap-1" : "gap-2")}
              >
                <ArtifactHeaderReviewActions reviewTrailingMargin={!hasAvatarSpacer} />
                <HeaderActionButtons mainActions={mainActions} overflowActions={overflowActions} />
              </div>
            </div>
          </div>
        )}
      </>
    );
  };
  EmptyArtifactPlaceholder = () => <div />;
  ArtifactView = ({
    fileStateProvider: fileStateProvider,
    cascadeIdProvider: cascadeIdProvider,
    tokenizationProvider: tokenizationProvider,
    MermaidDiagram: MermaidDiagram,
    latexFeature: latexFeature,
    logger: logger,
    openUri: openUri,
    openUrlInPreview: openUrlInPreview,
    logEvent: logEvent,
    getCascadeConfig: getCascadeConfig,
    getCustomAgentSpec: getCustomAgentSpec,
    onWillSend: onWillSend,
    resolveArtifactUrl: resolveArtifactUrl,
    artifactViewType: artifactViewType,
    nuxesProvider: nuxesProvider,
    onExport: onExport,
    cssVariablesProvider: cssVariablesProvider,
    isDynamicUIEnabled = false,
    mainActions: mainActions,
    overflowActions: overflowActions,
    activeCommentTarget: activeCommentTarget,
    onActiveCommentTargetFocused: onActiveCommentTargetFocused,
    CodeFileViewer: CodeFileViewer,
    linkHandlers: linkHandlers,
    onCanvasAction: onCanvasAction,
  }) => {
    var {
      ari: ari,
      contents: contents,
      error: error,
      loading: loading,
    } = useStoreState(fileStateProvider);
    fileStateProvider = useStoreState(cascadeIdProvider);
    tokenizationProvider = useStoreState(tokenizationProvider);
    cascadeIdProvider = artifactViewType === "editor" || artifactViewType === "manager-mainContent";
    var showHeader = artifactViewType === "editor" || artifactViewType === "manager-review",
      ref = React.useRef(null);
    useLogArtifactRendered(ari, "ARTIFACT_RENDERED", undefined, artifactViewType === "editor");
    return error && cascadeIdProvider ? (
      <ArtifactOpenErrorView error={error} />
    ) : ari.isEmpty() ? (
      <EmptyArtifactPlaceholder />
    ) : loading && cascadeIdProvider ? (
      <div className="flex items-center justify-center w-full h-full text-secondary-foreground">
        <LoadingSpinner size={40} data-testid="artifact-loading-spinner" />
      </div>
    ) : (
      <ArtifactServiceProvider
        cascadeId={fileStateProvider}
        ari={ari}
        getCascadeConfig={getCascadeConfig}
        getCustomAgentSpec={getCustomAgentSpec}
        onWillSend={onWillSend}
        nuxesProvider={nuxesProvider}
        logger={logger}
        logEvent={logEvent}
      >
        <ArtifactsViewProvider
          ari={ari}
          contents={contents}
          artifactViewType={artifactViewType}
          onExport={onExport}
        >
          <div
            ref={ref}
            data-testid="artifact-view"
            className="flex flex-col h-full relative justify-center"
          >
            {showHeader && (
              <ArtifactViewHeader mainActions={mainActions} overflowActions={overflowActions} />
            )}
            {cascadeIdProvider && (
              <OverlayScrollableContainer className="md-table-bleed md-table-bleed-inset">
                <ArtifactContentRenderer
                  openUri={openUri}
                  openUrlInPreview={openUrlInPreview}
                  resolveArtifactUrl={resolveArtifactUrl}
                  tokenizationService={tokenizationProvider}
                  MermaidDiagram={MermaidDiagram}
                  latexFeature={latexFeature}
                  cssVariablesProvider={cssVariablesProvider}
                  isDynamicUIEnabled={isDynamicUIEnabled}
                  activeCommentTarget={activeCommentTarget}
                  onActiveCommentTargetFocused={onActiveCommentTargetFocused}
                  CodeFileViewer={CodeFileViewer}
                  linkHandlers={linkHandlers}
                  onCanvasAction={onCanvasAction}
                />
                <ArtifactNuxOverlay
                  location={
                    codeiumCommonPb.CascadeNUXLocation
                      .CASCADE_NUX_LOCATION_ARTIFACT_VIEW_BOTTOM_LEFT
                  }
                />
              </OverlayScrollableContainer>
            )}
          </div>
        </ArtifactsViewProvider>
      </ArtifactServiceProvider>
    );
  };
  SidePanelArtifactView = ({
    sidePanelArtifactViewState: sidePanelArtifactViewState,
    artifactViewType: artifactViewType,
  }) => {
    var artifact = sidePanelArtifactViewState.artifact,
      cascadeId = sidePanelArtifactViewState.cascadeId,
      conversationWorkspaceUri = useConversationWorkspaceUri(cascadeId),
      cascadeIdProvider = useSyncedObservableState(cascadeId),
      selector = useSelector(
        (state) =>
          !!selectParentConversationId(
            state,
            state.ephemeralFork?.forks[cascadeId]?.parentConversationId ?? cascadeId
          )
      ),
      cascadeConfig = useCascadeConfig(cascadeId, {
        orchestratorModels: !selector,
      }),
      getCustomAgentSpec = (
        useBuildBindings()?.autonomousMode?.useToggle ?? useDisabledAutonomousModeToggle
      )(cascadeId),
      { customAgentSpec: customAgentSpec } = useAgentExecutionConfig({
        conversationId: cascadeId,
        autonomousMode: getCustomAgentSpec.showToggle && getCustomAgentSpec.isEnabled,
      });
    getCustomAgentSpec = React.useCallback(
      () => (selector ? undefined : customAgentSpec),
      [selector, customAgentSpec]
    );
    var store = useStore(),
      updateConversationAnnotations = useUpdateConversationAnnotations(),
      handleWillSend = React.useCallback(
        (config, pa) => {
          var trajectorySummary = getTrajectorySummary(store.getState(), cascadeId);
          if (
            pa !== undefined &&
            config.plannerConfig?.planExecuteConfig?.executionModel &&
            trajectorySummary !== undefined &&
            trajectorySummary.annotations?.planExecute !== true
          ) {
            updateConversationAnnotations({
              cascadeId: cascadeId,
              annotations: {
                planExecute: true,
              },
              onError: {
                silentErrorId: uiErrorIds.CONVERSATION_UPDATE_ANNOTATIONS_FAILED,
              },
            });
          }
        },
        [store, cascadeId, updateConversationAnnotations]
      ),
      { logEvent: logEvent } = useLogEvent(),
      isStandalone = artifactViewType === "editor",
      openLink = useOpenLink(cascadeId),
      openUri = React.useCallback(
        (uri, event, options) =>
          openLink(uri, {
            event: event,
            target: options?.target,
            useExternalBrowser: isStandalone || !!options?.useExternalBrowser,
            userInitiated: true,
          }),
        [openLink, isStandalone]
      ),
      handleCanvasAction = useCanvasActionHandler(artifact.sourceUri.toString(), openUri),
      { onSidecarLinkClick: onSidecarLinkClick, resolveSidecarLink: resolveSidecarLink } =
        useSidecarLinkHandlers(),
      openConversationLink = useOpenConversationLink(cascadeId),
      getCascadeConfig = React.useCallback(
        () =>
          cascadeConfig ||
          create(cortexPb.CascadeConfigSchema, {
            plannerConfig: create(cortexPb.CascadePlannerConfigSchema, {
              planModel: codeiumCommonPb.Model.PLACEHOLDER_M7,
              plannerTypeConfig: {
                case: "conversational",
                value: create(cortexPb.CascadeConversationalPlannerConfigSchema, {
                  plannerMode: codeiumCommonPb.ConversationalPlannerMode.DEFAULT,
                  agenticMode: true,
                }),
              },
            }),
          }),
        [cascadeConfig]
      ),
      resolveArtifactUrl2 = useResolveArtifactUrl(),
      resolveArtifactUrl = React.useCallback(
        (uri) => {
          try {
            return resolveArtifactUrl2(
              matchUriAuthority(
                uri,
                conversationWorkspaceUri ? conversationWorkspaceUri : undefined
              ).toString()
            );
          } catch (error) {
            console.error(error);
            return resolveArtifactUrl2(uri);
          }
        },
        [resolveArtifactUrl2, conversationWorkspaceUri]
      ),
      latexFeature = useFeatureManager().get("latexFeature") ?? undefined,
      fileStateProvider = useFileExtension(artifact.sourceUri),
      hasCustomFileViewer =
        useCustomFileViewer(fileStateProvider) != null &&
        shouldUseCodeFileViewer(artifact.sourceUri.toString(), fileStateProvider),
      fileContents = useFileContents(artifact.sourceUri),
      textContents = extractTextFileContents(fileContents);
    fileStateProvider = React.useMemo(() => {
      var error = fileContents?.type === "error" ? fileContents.error : undefined;
      if (!(fileContents?.type !== "deleted" || hasCustomFileViewer)) {
        error = "Artifact not found";
      }
      return {
        ari: createArtifactRef(artifact.sourceUri),
        contents: textContents ?? getBinaryFileBlobUrl(fileContents) ?? "",
        error: error,
        loading: fileContents === null && !hasCustomFileViewer,
      };
    }, [artifact.sourceUri, fileContents, textContents, hasCustomFileViewer]);
    fileStateProvider = useSyncedObservableState(fileStateProvider);
    var artifactUpdateNotice = useArtifactUpdateNotice(
        artifact.sourceUri,
        textContents,
        artifactViewType === "manager-mainContent"
      ),
      MermaidDiagram = useMermaidDiagramComponent(),
      tokenizationProvider = useTokenizationService(),
      nuxesProvider = useNuxesProvider(),
      cssVariablesProvider = useCssVariablesProvider(),
      chatPills = useChatPills(),
      linkHandlers = useBuildBindings(),
      isCritiqueUrl = linkHandlers?.critique?.isCritiqueUrl,
      classifyCorpUrlBadge = linkHandlers?.corpHost?.classifyCorpUrlBadge,
      getUrlIcon = React.useCallback(
        (url) => classifyUrlBadge(url, isCritiqueUrl, classifyCorpUrlBadge).LogoComponent,
        [isCritiqueUrl, classifyCorpUrlBadge]
      ),
      lsIsWindows = useIsLsWindows(cascadeId);
    linkHandlers = React.useMemo(
      () => ({
        lsIsWindows: lsIsWindows,
        onSidecarLinkClick: isStandalone ? undefined : onSidecarLinkClick,
        resolveSidecarLink: isStandalone ? undefined : resolveSidecarLink,
        onConversationLinkClick: isStandalone ? undefined : openConversationLink,
        ConversationPill: ConversationPill,
        chatPills: chatPills,
        getUrlIcon: getUrlIcon,
      }),
      [
        isStandalone,
        lsIsWindows,
        onSidecarLinkClick,
        resolveSidecarLink,
        openConversationLink,
        chatPills,
        getUrlIcon,
      ]
    );
    sidePanelArtifactViewState = useArtifactHeaderActions(
      sidePanelArtifactViewState.artifact.sourceUri,
      {
        isStandalone: isStandalone,
      }
    );
    var activeCommentTarget = useSelector((state) => state.comments.activeCommentTarget),
      dispatch = useDispatch(),
      handleActiveCommentTargetFocused = React.useCallback(() => {
        dispatch(setActiveCommentTarget(undefined));
      }, [dispatch]),
      {
        isBrowserPaneAvailable: isBrowserPaneAvailable,
        openUrlInBrowserPane: openUrlInBrowserPane,
        browserPane: browserPane,
      } = useBrowserPane2(cascadeId),
      isBrowserPaneAvailable2 = !isStandalone && isBrowserPaneAvailable,
      openUrlInPreview = isBrowserPaneAvailable2 ? openUrlInBrowserPane : undefined,
      value = React.useMemo(
        () => ({
          isBrowserPaneAvailable: isBrowserPaneAvailable2,
          openUrlInBrowserPane: openUrlInPreview,
          isOverridden: true,
          linkWrapper: LinkWrapper,
          browserPane: browserPane,
        }),
        [isBrowserPaneAvailable2, openUrlInPreview, browserPane]
      );
    return (
      <div className="relative h-full w-full overflow-hidden" tabIndex={0}>
        {artifactViewType === "manager-mainContent" && (
          <ArtifactUpdateNotice
            visible={artifactUpdateNotice.visible}
            onDismiss={artifactUpdateNotice.dismiss}
          />
        )}
        <BrowserPaneContext.Provider value={value}>
          <ArtifactView
            fileStateProvider={fileStateProvider}
            cascadeIdProvider={cascadeIdProvider}
            tokenizationProvider={tokenizationProvider}
            cssVariablesProvider={cssVariablesProvider}
            MermaidDiagram={MermaidDiagram}
            latexFeature={latexFeature}
            logger={console}
            openUri={openUri}
            openUrlInPreview={openUrlInPreview}
            getCascadeConfig={getCascadeConfig}
            getCustomAgentSpec={getCustomAgentSpec}
            onWillSend={handleWillSend}
            logEvent={logEvent}
            resolveArtifactUrl={resolveArtifactUrl}
            artifactViewType={artifactViewType}
            nuxesProvider={nuxesProvider}
            mainActions={sidePanelArtifactViewState.mainActions}
            overflowActions={sidePanelArtifactViewState.overflowActions}
            activeCommentTarget={activeCommentTarget}
            onActiveCommentTargetFocused={handleActiveCommentTargetFocused}
            CodeFileViewer={CodeFileViewer}
            linkHandlers={linkHandlers}
            onCanvasAction={handleCanvasAction}
          />
        </BrowserPaneContext.Provider>
      </div>
    );
  };
  ArtifactHeaderTitle = ({ ari: ari }) => {
    var artifactRef = React.useMemo(() => createArtifactRef(ari.sourceUri), [ari.sourceUri]),
      text = React.useMemo(() => artifactRef.displayName, [artifactRef]);
    return (
      <div className="flex flex-row items-center">
        <CustomViewHeaderTitle text={text} />
      </div>
    );
  };
  useArtifactViewHeader = (conversationId, paneId) => {
    var sidePanelArtifactViewState = useSelector(
        (state) =>
          selectSidePanelTabContent2(state, conversationId, "artifactView", paneId)?.artifactView
      ),
      actions = useArtifactHeaderActions(sidePanelArtifactViewState?.artifact.sourceUri ?? "", {
        paneId: paneId,
      });
    return {
      headerContent: sidePanelArtifactViewState ? (
        <div className="min-w-0 h-[95%]">
          <SidePanelArtifactView
            sidePanelArtifactViewState={sidePanelArtifactViewState}
            artifactViewType="manager-review"
          />
        </div>
      ) : null,
      actions: actions,
    };
  };
  EMPTY_DIFF_GROUPS = [];
  EMPTY_DIFF_GROUPS_RESULT = {
    groups: [],
  };
  TerminalPasswordWarning = ({ convoId: convoId }) => {
    if (!(useFeatureManager().get("terminalFeature")?.showCorpPasswordWarning ?? false))
      return null;
    convoId = `${convoId}-terminal-password-warning`;
    return (
      <>
        <span
          data-testid="terminal-password-warning"
          data-tooltip-id={convoId}
          role="note"
          aria-label="Typing your corp password here may trigger a Password Alert reset."
          className="flex items-center gap-1 min-w-0 text-sm text-amber-600 dark:text-amber-500 select-none"
        >
          <SymbolIcon name="warning" size={14} className="shrink-0" />
          <span className="truncate">{"Don't enter corp passwords"}</span>
        </span>
        <CompactTooltipBaseUi id={convoId} place="bottom">
          Typing your corp password here may trigger a Password Alert reset.
        </CompactTooltipBaseUi>
      </>
    );
  };
  TerminalsHeaderTitle = (value) => {
    var isAuxPaneRedesignEnabled = useActiveCascadeId() || "",
      conversationId = value?.inputs?.conversationId || isAuxPaneRedesignEnabled,
      terminalStore = useTerminalStore();
    value = useConversationTerminalScope(conversationId);
    var { logEvent: logEvent } = useLogEvent();
    isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled();
    var handleScopeChange = React.useCallback(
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
    return (
      <div className="flex items-center gap-2 min-w-0">
        <span className="shrink-0 font-medium">Terminals</span>
        {!isAuxPaneRedesignEnabled && (
          <Select
            value={value}
            onValueChange={(scope) => {
              handleScopeChange(scope);
            }}
            placement="bottom-start"
            nativeOnMobile
          >
            <SelectTrigger asChild>
              <button className="px-2 h-6 text-sm text-foreground rounded-md bg-secondary hover:bg-secondary/80 focus:outline-none flex items-center justify-between gap-1 select-none">
                <span>{value === "project" ? "Project" : "Conversation"}</span>
                <SymbolIcon
                  name="keyboard_arrow_down"
                  size={12}
                  className="text-secondary-foreground"
                />
              </button>
            </SelectTrigger>
            <SelectContent
              className="border border-border rounded-lg py-0.5 min-w-[140px] bg-card overflow-auto scrollbar-none shadow-md z-[100]"
              hideScrollbar
            >
              <SelectItem value="conversation">Conversation</SelectItem>
              <SelectItem value="project">Project</SelectItem>
            </SelectContent>
          </Select>
        )}
        <TerminalPasswordWarning convoId={conversationId} />
      </div>
    );
  };
  TerminalHeaderActions = (props) => {
    var handleClick = useActiveCascadeId() || "",
      conversationId = props?.inputs?.conversationId || handleClick,
      terminalStore = useTerminalStore();
    props = useKeybindingLabel("openNewTerminalTab");
    handleClick = React.useCallback(() => {
      terminalStore.createTerminalEvents.fire({
        conversationId: conversationId,
      });
    }, [terminalStore, conversationId]);
    var dataTooltipId = `${conversationId}-header-add-terminal`;
    return (
      <>
        <HeaderButtonIcon
          iconName="add"
          onClick={handleClick}
          dataTestId="terminal-add-button"
          dataTooltipId={dataTooltipId}
        />
        <CompactTooltipBaseUi id={dataTooltipId} place="bottom-end">
          Add Terminal{props && <span className="ml-1 text-muted-foreground">{props}</span>}
        </CompactTooltipBaseUi>
      </>
    );
  };
  SCROLL_INTERRUPT_EVENTS = ["wheel", "keydown", "touchstart"];
  useRestoreScrollPosition = ({
    container: container,
    storedScrollPosition: storedScrollPosition,
    saveScroll: saveScroll,
    persistOnScroll = false,
  }) => {
    var scrollTopRef = React.useRef(storedScrollPosition),
      ref = React.useRef({
        saveScroll: saveScroll,
        persistOnScroll: persistOnScroll,
      });
    ref.current = {
      saveScroll: saveScroll,
      persistOnScroll: persistOnScroll,
    };
    var ref2 = React.useRef(() => {});
    React.useLayoutEffect(() => {
      if (container) {
        var scrollTop = scrollTopRef.current,
          saveTimeoutId,
          updateScrollTop = () => {
            scrollTopRef.current = container.scrollTop;
            if (ref.current.persistOnScroll) {
              clearTimeout(saveTimeoutId);
              saveTimeoutId = setTimeout(() => {
                ref.current.saveScroll(scrollTopRef.current);
              }, 150);
            }
          };
        if (scrollTop <= 0) {
          container.addEventListener("scroll", updateScrollTop, {
            passive: true,
          });
          return () => {
            container.removeEventListener("scroll", updateScrollTop);
            clearTimeout(saveTimeoutId);
          };
        }
        var pollIntervalId,
          isRestored = false,
          lastScrollHeight = -1,
          isAtTargetScroll = () => Math.abs(container.scrollTop - scrollTop) <= 1,
          tryRestoreScroll = () => {
            if (container.scrollHeight - container.clientHeight < scrollTop) return false;
            lastScrollHeight = container.scrollHeight;
            container.scrollTop = scrollTop;
            clearInterval(pollIntervalId);
            pollIntervalId = undefined;
            return true;
          },
          startPolling = () => {
            if (!(pollIntervalId !== undefined || isRestored)) {
              pollIntervalId = setInterval(tryRestoreScroll, 100);
            }
          };
        if (!tryRestoreScroll()) {
          startPolling();
        }
        if (typeof ResizeObserver !== "undefined") {
          var resizeObserver = new ResizeObserver(() => {
            if (!isRestored) {
              if (isAtTargetScroll()) {
                lastScrollHeight = container.scrollHeight;
              } else {
                if (!tryRestoreScroll()) {
                  startPolling();
                }
              }
            }
          });
          resizeObserver.observe(container);
          if (container.firstElementChild) {
            resizeObserver.observe(container.firstElementChild);
          }
        }
        var fallbackTimeoutId = setTimeout(() => {
            if (!isAtTargetScroll()) {
              container.scrollTop = scrollTop;
            }
            if (container.scrollHeight - container.clientHeight >= scrollTop) {
              isRestored = true;
              clearInterval(pollIntervalId);
              pollIntervalId = undefined;
              resizeObserver?.disconnect();
            }
          }, 2e3),
          current = () => {
            isRestored = true;
            clearInterval(pollIntervalId);
            pollIntervalId = undefined;
            clearTimeout(fallbackTimeoutId);
            resizeObserver?.disconnect();
            if (container) {
              scrollTopRef.current = container.scrollTop;
            }
          };
        ref2.current = current;
        var handleScroll = () => {
            if (isRestored) {
              updateScrollTop();
            } else {
              if (!isAtTargetScroll()) {
                if (container.scrollHeight !== lastScrollHeight) {
                  if (!tryRestoreScroll()) {
                    startPolling();
                  }
                } else {
                  current();
                  updateScrollTop();
                }
              }
            }
          },
          handleScrollInterrupt = () => {
            current();
            updateScrollTop();
          };
        container.addEventListener("scroll", handleScroll, {
          passive: true,
        });
        for (let eventName of SCROLL_INTERRUPT_EVENTS)
          container.addEventListener(eventName, handleScrollInterrupt, {
            passive: true,
          });
        return () => {
          ref2.current = () => {};
          container.removeEventListener("scroll", handleScroll);
          for (let interruptEvent of SCROLL_INTERRUPT_EVENTS)
            container.removeEventListener(interruptEvent, handleScrollInterrupt);
          clearInterval(pollIntervalId);
          pollIntervalId = undefined;
          clearTimeout(fallbackTimeoutId);
          clearTimeout(saveTimeoutId);
          resizeObserver?.disconnect();
        };
      }
    }, [container]);
    React.useEffect(() => {
      if (container)
        return () => {
          ref.current.saveScroll(scrollTopRef.current);
        };
    }, [container]);
    return {
      handOver: React.useCallback(() => {
        ref2.current();
      }, []),
    };
  };
  FileTreeNode = React.memo(
    ({
      entry: entry,
      depth: depth,
      isExpanded: isExpanded,
      isLoading: isLoading,
      isSelected: isSelected,
      onToggleExpand: onToggleExpand,
      onSelect: onSelect,
      onDoubleClick: onDoubleClick,
      name: name,
      vcsStatus: vcsStatus,
    }) => {
      var isDirectory = entry.fileType === 2;
      name = name ?? getUriBasename3(entry.uri);
      return (
        <div
          role="treeitem"
          aria-expanded={isDirectory ? isExpanded : undefined}
          aria-selected={isSelected}
          className={joinClassNames(
            "flex items-stretch group cursor-pointer select-none min-w-0 w-full rounded-md transition-colors",
            isSelected
              ? "bg-secondary text-foreground opacity-100"
              : "text-muted-foreground hover:text-secondary-foreground hover:bg-secondary"
          )}
          onClick={(event) => {
            event.stopPropagation();
            if (isDirectory) {
              onToggleExpand(entry.uri);
            } else {
              onSelect?.(entry.uri);
            }
          }}
          onDoubleClick={(event) => {
            event.stopPropagation();
            if (!isDirectory) {
              onDoubleClick?.(entry.uri);
            }
          }}
        >
          {Array.from({
            length: depth,
          }).map((item, index) => (
            <div
              key={index}
              className="w-2.5 shrink-0 border-r border-border opacity-0 group-hover/tree:opacity-100 transition-opacity"
            />
          ))}
          <div className="flex items-center gap-1.5 py-1 pl-2 pr-2 flex-grow min-w-0">
            <div
              data-testid="file-tree-node-icon"
              className="shrink-0 h-4 w-4 flex items-center justify-center"
            >
              {isLoading ? (
                <LoadingSpinner size={12} />
              ) : (
                <FileOrFolderIcon uri={entry.uri} isDirectory={isDirectory} />
              )}
            </div>
            <div className="whitespace-nowrap truncate flex-grow min-w-0">{name}</div>
            {vcsStatus && (
              <span
                data-testid="file-tree-vcs-dot"
                data-vcs-status={vcsStatus.code}
                title={vcsStatus.title}
                aria-label={vcsStatus.title}
                className={joinClassNames(
                  "h-2 w-2 shrink-0 rounded-full",
                  vcsStatus.code === "M" && "bg-amber-500",
                  vcsStatus.code === "A" && "bg-emerald-500",
                  vcsStatus.code === "U" && "bg-teal-400",
                  vcsStatus.code === "D" && "bg-rose-500"
                )}
              />
            )}
          </div>
        </div>
      );
    }
  );
  FileTreeNode.displayName = "FileTreeNode";
  Component2 = ({
    rootUris: rootUris,
    readDir: readDir,
    selectedUri: selectedUri,
    onSelect: onSelect,
    onDoubleClick: onDoubleClick,
    className: className,
    shouldRenderRoots: shouldRenderRoots,
    expandedUris: expandedUris,
    onToggleExpand: onToggleExpand,
    directoryContents: directoryContents,
    onDirectoryContentsLoaded: onDirectoryContentsLoaded,
    onExpandUris: onExpandUris,
    refreshNonce: refreshNonce,
    watchDirectory: watchDirectory,
    initialScrollTop: initialScrollTop,
    onScrollTopChange: onScrollTopChange,
    selectedFromTreeUri: selectedFromTreeUri,
    onInTreeSelectConsumed: onInTreeSelectConsumed,
    hideEmptyState: hideEmptyState,
    getVcsStatus: getVcsStatus,
  }) => {
    var recordError = useRecordError(),
      jsonStableMemo = useJsonStableMemo(rootUris),
      ref = React.useRef(0),
      normalizedRootUris = React.useMemo(
        () => jsonStableMemo.map(normalizeUriForCompare),
        [jsonStableMemo]
      ),
      normalizedSelectedUri = React.useMemo(
        () => (selectedUri ? normalizeUriForCompare(selectedUri) : undefined),
        [selectedUri]
      ),
      renderRoots = shouldRenderRoots !== undefined ? shouldRenderRoots : jsonStableMemo.length > 1,
      [loadingUris, setLoadingUris] = React.useState(new Set()),
      ref2 = React.useRef(new Set()),
      ref3 = React.useRef(new Set()),
      ref4 = React.useRef(new Map()),
      undefinedRef2 = React.useRef(undefined),
      undefinedRef = React.useRef(undefined),
      [errorMessage, setErrorMessage] = React.useState(null),
      ref5 = React.useRef(true);
    React.useEffect(() => {
      ref5.current = true;
      return () => {
        ref5.current = false;
      };
    }, []);
    var loadDirectory = React.useCallback(
      async (dirUri, userInitiated = false) => {
        if (!ref2.current.has(dirUri)) {
          ref2.current.add(dirUri);
          var requestId = (ref4.current.get(dirUri) ?? 0) + 1;
          ref4.current.set(dirUri, requestId);
          var isLatestRequest = () => ref4.current.get(dirUri) === requestId;
          if (ref5.current) {
            setLoadingUris((prev) => {
              prev = new Set(prev);
              prev.add(dirUri);
              return prev;
            });
          }
          try {
            let entries = await (userInitiated
              ? readDir(dirUri, {
                  userInitiated: userInitiated,
                })
              : readDir(dirUri));
            if (isLatestRequest()) {
              var sortedEntries = [
                ...entries.map((item) => ({
                  ...item,
                  uri: normalizeUriForCompare(item.uri),
                })),
              ].sort((entryA, entryB) =>
                entryA.fileType === entryB.fileType
                  ? entryA.uri.localeCompare(entryB.uri)
                  : entryA.fileType === 2
                    ? -1
                    : 1
              );
              if (ref5.current) {
                onDirectoryContentsLoaded(dirUri, sortedEntries);
              }
            }
          } catch (error) {
            undefined;
            if (isLatestRequest()) {
              ref2.current.delete(dirUri);
              ref3.current.add(dirUri);
              recordError(uiErrorIds.DIRECTORY_READ_FAILED, error);
              throw error;
            }
          } finally {
            if (ref5.current && isLatestRequest()) {
              setLoadingUris((prev) => {
                prev = new Set(prev);
                prev.delete(dirUri);
                return prev;
              });
            }
          }
        }
      },
      [readDir, onDirectoryContentsLoaded, recordError]
    );
    React.useEffect(() => {
      ref.current += 1;
      var generation = ref.current;
      setErrorMessage(null);
      if (renderRoots) setLoadingUris(new Set());
      else {
        setLoadingUris(new Set(normalizedRootUris));
        for (let rootUri of normalizedRootUris)
          (async () => {
            try {
              await loadDirectory(rootUri);
            } catch (error) {
              undefined;
              if (ref.current === generation) {
                setErrorMessage(formatErrorMessage(error));
              }
            }
          })();
      }
    }, [normalizedRootUris, loadDirectory, renderRoots]);
    React.useEffect(() => {
      for (var dirUri of ref2.current) {
        if (directoryContents[dirUri]) ref2.current.delete(dirUri);
      }
      for (let expandedUri of expandedUris) {
        dirUri = normalizeUriForCompare(expandedUri);
        if (!(directoryContents[dirUri] || ref2.current.has(dirUri) || ref3.current.has(dirUri)))
          loadDirectory(dirUri).catch(() => {});
      }
    }, [expandedUris, directoryContents, loadDirectory]);
    var ref6 = React.useRef(true);
    React.useEffect(() => {
      if (refreshNonce !== undefined)
        if (ref6.current) ref6.current = false;
        else {
          var set = new Set();
          if (!renderRoots) for (let rootUri of normalizedRootUris) set.add(rootUri);
          for (let expandedUri of expandedUris) set.add(normalizeUriForCompare(expandedUri));
          for (let dirUri of set) {
            ref2.current.delete(dirUri);
            ref3.current.delete(dirUri);
            loadDirectory(dirUri).catch(() => {});
          }
        }
    }, [refreshNonce]);
    React.useEffect(() => {
      if (watchDirectory) {
        var set = new Set();
        if (!renderRoots) for (let rootUri of normalizedRootUris) set.add(rootUri);
        for (let expandedUri of expandedUris) set.add(normalizeUriForCompare(expandedUri));
        var unwatchCallbacks = [],
          map = new Map();
        for (let watchedUri of set)
          unwatchCallbacks.push(
            watchDirectory(watchedUri, () => {
              var existingTimeout = map.get(watchedUri);
              if (existingTimeout !== undefined) {
                clearTimeout(existingTimeout);
              }
              map.set(
                watchedUri,
                setTimeout(() => {
                  map.delete(watchedUri);
                  ref2.current.delete(watchedUri);
                  ref3.current.delete(watchedUri);
                  loadDirectory(watchedUri).catch(() => {});
                }, 1e3)
              );
            })
          );
        return () => {
          for (let timeoutId of map.values()) clearTimeout(timeoutId);
          map.clear();
          for (let unwatch of unwatchCallbacks) unwatch();
        };
      }
    }, [watchDirectory, expandedUris, normalizedRootUris, renderRoots, loadDirectory]);
    React.useEffect(() => {
      if (selectedUri) {
        var uri = normalizeUriForCompare(selectedUri),
          prevExpanded = undefinedRef.current,
          root = findLongestMatchingRootUri(uri, normalizedRootUris);
        if (root) {
          var shouldExpand;
          if (!(shouldExpand = prevExpanded?.uri !== uri)) {
            shouldExpand = findLongestMatchingRootUri(root, [prevExpanded.root]) === undefined;
          }
          if (shouldExpand) {
            undefinedRef.current = {
              uri: uri,
              root: root,
            };
            if (onExpandUris) {
              uri = getAncestorDirectoryUris(
                (prevExpanded?.uri === uri ? prevExpanded.root : undefined) ?? uri,
                normalizedRootUris
              );
              if (uri.length > 0) {
                onExpandUris(uri);
              }
            }
          }
        } else if (prevExpanded?.uri !== uri) undefinedRef.current = undefined;
      } else undefinedRef.current = undefined;
    }, [selectedUri, onExpandUris, normalizedRootUris]);
    var handleToggleExpand = React.useCallback(
        (uri) => {
          uri = normalizeUriForCompare(uri);
          ref3.current.delete(uri);
          onToggleExpand(uri);
          if (!(expandedUris.has(uri) || directoryContents[uri])) {
            loadDirectory(uri, true).catch(() => {});
          }
        },
        [onToggleExpand, expandedUris, directoryContents, loadDirectory]
      ),
      visibleNodes = React.useMemo(
        () =>
          flattenVisibleFileTree(normalizedRootUris, renderRoots, expandedUris, directoryContents),
        [normalizedRootUris, renderRoots, expandedUris, directoryContents]
      ),
      ref7 = React.useRef(null),
      [scrollContainer, setScrollContainer] = React.useState(null);
    rootUris = React.useCallback((current) => {
      ref7.current = current;
      setScrollContainer(current);
    }, []);
    useClaimScrollContainer(ref7);
    var virtualizer = useVirtualizer({
      count: visibleNodes.length,
      getScrollElement: () => ref7.current,
      estimateSize: () => 28,
      getItemKey: React.useCallback(
        (index) => visibleNodes[index]?.key ?? String(index),
        [visibleNodes]
      ),
      overscan: 15,
      initialOffset: (hideEmptyState ? undefined : initialScrollTop) ?? 0,
    });
    virtualizer.shouldAdjustScrollPositionOnItemSizeChange = () => false;
    var { handOver: handOver } = useRestoreScrollPosition({
      container: hideEmptyState ? null : scrollContainer,
      storedScrollPosition: initialScrollTop ?? 0,
      saveScroll: (scrollTop) => onScrollTopChange?.(scrollTop),
      persistOnScroll: true,
    });
    React.useLayoutEffect(() => {
      if (hideEmptyState && scrollContainer) {
        scrollContainer.scrollTop = 0;
        return () => {
          scrollContainer.scrollTop = 0;
        };
      }
    }, [hideEmptyState, scrollContainer]);
    React.useEffect(() => {
      if (scrollContainer)
        if (selectedUri) {
          var current = normalizeUriForCompare(selectedUri),
            selectedIndex = undefinedRef2.current
              ? normalizeUriForCompare(undefinedRef2.current)
              : undefined;
          if (
            current !== selectedIndex &&
            ((selectedIndex = visibleNodes.findIndex(
              (item) => normalizeUriForCompare(item.entry.uri) === current
            )),
            selectedIndex !== -1)
          ) {
            var isSelectedFromTree =
              !!selectedFromTreeUri && normalizeUriForCompare(selectedFromTreeUri) === current;
            if (!isSelectedFromTree) {
              var scrollTop = ref7.current;
              let isVisible = false;
              if (scrollTop) {
                let clientHeight = scrollTop.clientHeight;
                scrollTop = (hideEmptyState ? undefined : initialScrollTop) ?? scrollTop.scrollTop;
                let itemTop = selectedIndex * 28;
                if (clientHeight > 0) {
                  isVisible = itemTop >= scrollTop && itemTop + 28 <= scrollTop + clientHeight;
                }
              }
              if (!isVisible) {
                virtualizer.scrollToIndex(selectedIndex, {
                  align: "auto",
                });
                handOver();
              }
            }
            undefinedRef2.current = current;
            if (isSelectedFromTree) {
              onInTreeSelectConsumed?.();
            }
          }
        } else undefinedRef2.current = undefined;
    }, [
      scrollContainer,
      selectedUri,
      visibleNodes,
      virtualizer,
      selectedFromTreeUri,
      initialScrollTop,
      hideEmptyState,
      onInTreeSelectConsumed,
      onScrollTopChange,
      handOver,
    ]);
    var scrollOffset = virtualizer.scrollOffset,
      firstVisibleIndex = React.useMemo(() => {
        var offset = scrollOffset ?? 0,
          firstItem = virtualizer.getVirtualItems().find((item) => item.start + item.size > offset);
        return firstItem ? firstItem.index : 0;
      }, [scrollOffset, virtualizer]);
    shouldRenderRoots = React.useMemo(() => {
      var ancestors = getTreeNodeAncestors(visibleNodes, firstVisibleIndex);
      if (ancestors.length <= 3)
        return ancestors.map(({ node: node, index: index }) => ({
          key: `sticky-${node.entry.uri}`,
          type: "normal",
          depth: node.depth,
          scrollIndex: index,
          label: getUriBasename3(node.entry.uri),
          node: node,
        }));
      var stickyItems = [
          {
            key: `sticky-${ancestors[0].node.entry.uri}`,
            type: "normal",
            depth: 0,
            scrollIndex: ancestors[0].index,
            label: getUriBasename3(ancestors[0].node.entry.uri),
            node: ancestors[0].node,
          },
          {
            key: `sticky-${ancestors[1].node.entry.uri}`,
            type: "normal",
            depth: 1,
            scrollIndex: ancestors[1].index,
            label: getUriBasename3(ancestors[1].node.entry.uri),
            node: ancestors[1].node,
          },
        ],
        label = ancestors.slice(2);
      ancestors = label[label.length - 1];
      label = label.map(({ node: node }) => getUriBasename3(node.entry.uri)).join(" / ");
      stickyItems.push({
        key: `sticky-aggregated-${ancestors.node.entry.uri}`,
        type: "aggregated",
        depth: 2,
        scrollIndex: ancestors.index,
        label: label,
        node: ancestors.node,
      });
      return stickyItems;
    }, [visibleNodes, firstVisibleIndex]);
    return !renderRoots &&
      normalizedRootUris.some((item) => loadingUris.has(item) && !directoryContents[item]) ? (
      <div className="flex items-center justify-center p-4 h-full w-full">
        <LoadingSpinner size={24} />
      </div>
    ) : errorMessage ? (
      <div className="text-red-500 p-4">
        {"Error: "}
        {errorMessage}
      </div>
    ) : visibleNodes.length === 0 && hideEmptyState ? (
      <></>
    ) : visibleNodes.length === 0 ? (
      <div className="text-secondary-foreground text-sm p-4 text-center">Empty directory</div>
    ) : (
      <div className="relative h-full w-full flex flex-col min-h-0 overflow-hidden">
        {shouldRenderRoots.length > 0 && (
          <div className="w-full z-20 bg-background border-b border-border shrink-0 flex flex-col pb-px">
            {shouldRenderRoots.map((item) => (
              <div key={item.key}>
                <FileTreeNode
                  entry={item.node.entry}
                  name={item.label}
                  depth={item.depth}
                  isExpanded={item.node.isExpanded}
                  isLoading={loadingUris.has(item.node.entry.uri)}
                  isSelected={false}
                  vcsStatus={
                    item.type === "normal" ? getVcsStatus?.(item.node.entry.uri) : undefined
                  }
                  onToggleExpand={() => {
                    virtualizer.scrollToIndex(item.scrollIndex, {
                      align: "start",
                    });
                  }}
                  onSelect={() => {
                    virtualizer.scrollToIndex(item.scrollIndex, {
                      align: "start",
                    });
                  }}
                />
              </div>
            ))}
          </div>
        )}
        <div
          ref={rootUris}
          tabIndex={-1}
          role="tree"
          className={joinClassNames(
            "overflow-y-auto outline-none flex-1 w-full group/tree",
            className
          )}
        >
          <div
            style={{
              height: `${virtualizer.getTotalSize()}px`,
              width: "100%",
              position: "relative",
            }}
          >
            {virtualizer.getVirtualItems().map((item) => {
              var node = visibleNodes[item.index];
              if (!node) return null;
              var isSelected =
                normalizedSelectedUri !== undefined && normalizedSelectedUri === node.entry.uri;
              return (
                <div
                  key={item.key}
                  data-index={item.index}
                  ref={virtualizer.measureElement}
                  className="pb-px"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    transform: `translateY(${item.start}px)`,
                  }}
                >
                  <FileTreeNode
                    entry={node.entry}
                    depth={node.depth}
                    isExpanded={node.isExpanded}
                    isLoading={loadingUris.has(node.entry.uri)}
                    isSelected={isSelected}
                    vcsStatus={getVcsStatus?.(node.entry.uri)}
                    onToggleExpand={handleToggleExpand}
                    onSelect={onSelect}
                    onDoubleClick={onDoubleClick}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };
  useLocalFileTreeState = ({ panelScope: panelScope } = {}) => {
    var dispatch = useDispatch(),
      conversationId = useConversationId(),
      [expandedUris, setExpandedUris] = React.useState(new Set()),
      [localDirectoryContents, setLocalDirectoryContents] = React.useState({}),
      selector = useSelector((state) =>
        panelScope ? state.fileTreeCache?.directoryContents[conversationId ?? ""] : undefined
      ),
      onToggleExpand = React.useCallback((uri) => {
        var normalizedUri = normalizeUriForCompare(uri);
        setExpandedUris((prev) => {
          prev = new Set(prev);
          if (prev.has(normalizedUri)) {
            prev.delete(normalizedUri);
          } else {
            prev.add(normalizedUri);
          }
          return prev;
        });
      }, []),
      hasPanelScope = !!panelScope,
      directoryContents = React.useMemo(
        () => (hasPanelScope && selector ? selector : localDirectoryContents),
        [hasPanelScope, selector, localDirectoryContents]
      ),
      onDirectoryContentsLoaded = React.useCallback(
        (rawUri, entries) => {
          var uri = normalizeUriForCompare(rawUri);
          if (hasPanelScope) {
            dispatch(
              updateDirectoryContents({
                uri: uri,
                entries: entries,
                conversationId: conversationId,
              })
            );
          } else {
            setLocalDirectoryContents((prev) => ({
              ...prev,
              [uri]: entries,
            }));
          }
        },
        [dispatch, hasPanelScope, conversationId]
      ),
      onExpandUris = React.useCallback((uris) => {
        setExpandedUris((prev) => {
          var set = new Set(prev),
            changed = false;
          for (let uri of uris) {
            let normalizedUri = normalizeUriForCompare(uri);
            if (!set.has(normalizedUri)) {
              set.add(normalizedUri);
              changed = true;
            }
          }
          return changed ? set : prev;
        });
      }, []);
    return React.useMemo(
      () => ({
        expandedUris: expandedUris,
        onToggleExpand: onToggleExpand,
        directoryContents: directoryContents,
        onDirectoryContentsLoaded: onDirectoryContentsLoaded,
        onExpandUris: onExpandUris,
      }),
      [expandedUris, onToggleExpand, directoryContents, onDirectoryContentsLoaded, onExpandUris]
    );
  };
  EMPTY_DIRECTORY_CONTENTS = {};
  useSidePanelFileTreeState = ({ panelScope: panelScope2 }) => {
    var dispatch = useDispatch(),
      conversationId = useConversationId(),
      panelScope = useJsonStableMemo(panelScope2),
      selector = useSelector(
        (state) => getSidePanelPane(state.sidePanel, panelScope)?.fileTree ?? EMPTY_FILE_TREE_STATE
      ),
      directoryContents = useSelector(
        (state) =>
          state.fileTreeCache?.directoryContents[conversationId ?? ""] ?? EMPTY_DIRECTORY_CONTENTS
      ),
      expandedUris = React.useMemo(() => {
        var set = new Set();
        if (selector?.expandedUris)
          for (let [rawUri, isExpanded] of Object.entries(selector.expandedUris)) {
            let uri = rawUri;
            if (isExpanded) {
              set.add(normalizeUriForCompare(uri));
            }
          }
        return set;
      }, [selector?.expandedUris]),
      onToggleExpand = React.useCallback(
        (uri) => {
          dispatch(
            toggleFileTreeExpand({
              panelScope: panelScope,
              uri: normalizeUriForCompare(uri),
            })
          );
        },
        [dispatch, panelScope]
      ),
      onDirectoryContentsLoaded = React.useCallback(
        (uri, entries) => {
          dispatch(
            updateDirectoryContents({
              uri: normalizeUriForCompare(uri),
              entries: entries,
              conversationId: conversationId,
            })
          );
        },
        [dispatch, conversationId]
      ),
      onExpandUris = React.useCallback(
        (uris) => {
          dispatch(
            expandFileTreeUris({
              panelScope: panelScope,
              uris: uris.map(normalizeUriForCompare),
            })
          );
        },
        [dispatch, panelScope]
      ),
      onScrollTopChange = React.useCallback(
        (scrollTop) => {
          dispatch(
            setFileTreeScrollTop({
              panelScope: panelScope,
              scrollTop: scrollTop,
            })
          );
        },
        [dispatch, panelScope]
      ),
      onInTreeSelect = React.useCallback(
        (uri) => {
          dispatch(
            setFileTreeSelectedFromTree({
              panelScope: panelScope,
              uri: normalizeUriForCompare(uri),
            })
          );
        },
        [dispatch, panelScope]
      ),
      onInTreeSelectConsumed = React.useCallback(() => {
        dispatch(
          setFileTreeSelectedFromTree({
            panelScope: panelScope,
            uri: undefined,
          })
        );
      }, [dispatch, panelScope]),
      onFilterQueryChange = React.useCallback(
        (query) => {
          dispatch(
            setFileTreeFilterQuery({
              panelScope: panelScope,
              query: query,
            })
          );
        },
        [dispatch, panelScope]
      ),
      onFilterResolution = React.useCallback(
        (update) => {
          dispatch(
            setFileTreeFilterResolution({
              panelScope: panelScope,
              update: update,
            })
          );
        },
        [dispatch, panelScope]
      ),
      onFilterToggle = React.useCallback(
        ({ resolvedKey: resolvedKey, uri: uri }) => {
          dispatch(
            toggleFileTreeFilterExpand({
              panelScope: panelScope,
              resolvedKey: resolvedKey,
              uri: normalizeUriForCompare(uri),
            })
          );
        },
        [dispatch, panelScope]
      ),
      refreshNonce = selector?.refreshNonce ?? 0,
      scrollTop = selector?.scrollTop,
      selectedFromTreeUri = selector?.selectedFromTreeUri,
      filter = selector?.filter;
    return React.useMemo(
      () => ({
        expandedUris: expandedUris,
        onToggleExpand: onToggleExpand,
        directoryContents: directoryContents,
        onDirectoryContentsLoaded: onDirectoryContentsLoaded,
        onExpandUris: onExpandUris,
        refreshNonce: refreshNonce,
        initialScrollTop: scrollTop,
        onScrollTopChange: onScrollTopChange,
        selectedFromTreeUri: selectedFromTreeUri,
        onInTreeSelect: onInTreeSelect,
        onInTreeSelectConsumed: onInTreeSelectConsumed,
        filter: filter,
        onFilterQueryChange: onFilterQueryChange,
        onFilterResolution: onFilterResolution,
        onFilterToggle: onFilterToggle,
      }),
      [
        expandedUris,
        onToggleExpand,
        directoryContents,
        onDirectoryContentsLoaded,
        onExpandUris,
        refreshNonce,
        scrollTop,
        onScrollTopChange,
        selectedFromTreeUri,
        onInTreeSelect,
        onInTreeSelectConsumed,
        filter,
        onFilterQueryChange,
        onFilterResolution,
        onFilterToggle,
      ]
    );
  };
  FileBreadcrumbSegment = ({
    name: name,
    uri: uri,
    readDir: readDir,
    onNavigate: onNavigate,
    panelScope: panelScope,
    isActive = false,
    isDirectory = false,
  }) => {
    var [open, handleOpenChange] = React.useState(false),
      parentDirUri = React.useMemo(() => dirname(parseUri2(uri)).toString(), [uri]),
      rootUris = React.useMemo(() => [parentDirUri], [parentDirUri]);
    panelScope = useLocalFileTreeState({
      panelScope: panelScope,
      selectedUri: uri,
      rootUris: rootUris,
    });
    return (
      <Popover open={open} onOpenChange={handleOpenChange} openOnMouseDown>
        <PopoverTrigger2 asChild>
          <button
            type="button"
            className={joinClassNames(
              "flex items-center gap-1 transition-colors outline-none focus-visible:ring-1 focus-visible:ring-ring rounded px-0.5 whitespace-nowrap font-normal",
              isActive
                ? "text-foreground hover:text-foreground"
                : joinClassNames(
                    "hover:text-secondary-foreground",
                    open ? "text-secondary-foreground" : "text-muted-foreground"
                  )
            )}
          >
            {isActive && (
              <div className="shrink-0 h-4 w-4 flex items-center justify-center">
                <FileOrFolderIcon uri={uri} isDirectory={isDirectory} />
              </div>
            )}
            {name}
          </button>
        </PopoverTrigger2>
        <PopoverContent className="!p-0 min-w-[250px] overflow-hidden" alignOffset={-12}>
          <Component2
            className="p-1 max-h-96"
            rootUris={rootUris}
            readDir={readDir}
            selectedUri={uri}
            onSelect={(selectedUri) => {
              onNavigate(selectedUri, false, {
                userInitiated: true,
              });
              handleOpenChange(false);
            }}
            {...panelScope}
          />
        </PopoverContent>
      </Popover>
    );
  };
  FilePathBreadcrumbs = ({
    uri: uri,
    workspaceUri: workspaceUri,
    stat: stat,
    readDir: readDir,
    onNavigate: onNavigate,
    className: className,
    panelScope: panelScope,
  }) => {
    var recordError = useRecordError(),
      [fileStat, setFileStat] = React.useState(null),
      isDirectory = fileStat?.uri === uri ? fileStat.isDirectory : false,
      breadcrumbs = React.useMemo(
        () => buildFilePathBreadcrumbs(uri, workspaceUri, isDirectory),
        [uri, workspaceUri, isDirectory]
      );
    React.useEffect(() => {
      var isCurrent = true;
      stat(uri)
        .then((result) => {
          if (isCurrent) {
            setFileStat({
              uri: uri,
              isDirectory: result.type === 2,
            });
          }
        })
        .catch((error) => {
          recordError(uiErrorIds.BREADCRUMBS_FILE_STAT_FAILED, error);
        });
      return () => {
        isCurrent = false;
      };
    }, [uri, stat, recordError]);
    return breadcrumbs.length === 0 ? null : (
      <nav
        aria-label="File path breadcrumbs"
        className={joinClassNames("flex-1 min-w-0", className)}
      >
        <HorizontalScrollFade
          className="gap-0.5 py-0.5"
          scrollIntoViewQuery={`[data-uri="${uri}"]`}
        >
          {breadcrumbs.map((item, index) => {
            var isActive = index === breadcrumbs.length - 1;
            return (
              <React.Fragment key={item.uri}>
                {index > 0 && (
                  <span className="text-muted-foreground shrink-0 select-none text-sm">
                    <SymbolIcon name="chevron_right" size={14} />
                  </span>
                )}
                <div className="flex items-center gap-1 shrink-0" data-uri={item.uri}>
                  <FileBreadcrumbSegment
                    name={item.name}
                    uri={item.uri}
                    readDir={readDir}
                    onNavigate={onNavigate}
                    panelScope={panelScope}
                    isActive={isActive}
                    isDirectory={item.isDirectory}
                  />
                </div>
              </React.Fragment>
            );
          })}
        </HorizontalScrollFade>
      </nav>
    );
  };
  HeaderTitle = ({ panelScope: panelScope }) => {
    var fileViewState = useSelector((state) => selectFileViewState(state, panelScope)),
      uri = fileViewState?.fileUri,
      {
        title: title,
        readDir: readDir,
        stat: stat,
        handleNavigate: handleNavigate,
        workspaceUriStr: workspaceUriStr,
      } = useWorkspaceExplorer({
        uri: uri,
        cascadeId: fileViewState?.cascadeId,
      });
    if (!uri) return null;
    fileViewState = fileViewState?.showDiff ? fileViewState.diffSource : undefined;
    return (
      <div className="flex items-center gap-1 min-w-0 w-full">
        <FilePathBreadcrumbs
          uri={uri}
          workspaceUri={workspaceUriStr}
          stat={stat}
          readDir={readDir}
          onNavigate={handleNavigate}
          className="flex-1 min-w-0"
          panelScope={panelScope}
        />
        {fileViewState && (
          <span className="text-sm text-muted-foreground shrink-0" data-testid="diff-source-label">
            ({formatDiffSourceLabel(fileViewState)})
          </span>
        )}
        {title && (
          <span className="text-sm text-muted-foreground shrink-0">
            {"for "}
            {title}
          </span>
        )}
      </div>
    );
  };
  HeaderTitle3 = ({ panelScope: panelScope }) => {
    var uri = useSelector(
        (state) => selectSidePanelTabContent2(state, panelScope, "directoryView")?.directoryView
      )?.directoryUri,
      {
        title: title,
        readDir: readDir,
        stat: stat,
        handleNavigate: handleNavigate,
        workspaceUriStr: workspaceUriStr,
      } = useWorkspaceExplorer({
        uri: uri,
        cascadeId: panelScope.kind === "cascadeId" ? panelScope.cascadeId : undefined,
      });
    return uri ? (
      <div className="flex items-center gap-1 min-w-0 w-full">
        <FilePathBreadcrumbs
          uri={uri}
          workspaceUri={workspaceUriStr}
          stat={stat}
          readDir={readDir}
          onNavigate={handleNavigate}
          className="flex-1 min-w-0"
          panelScope={panelScope}
        />
        {title && (
          <span className="text-sm text-muted-foreground shrink-0">
            {"for "}
            {title}
          </span>
        )}
      </div>
    ) : null;
  };
  HeaderTitle4 = ({ panelScope: panelScope }) => {
    var selector = useSelector(
        (state) => selectSidePanelTabContent2(state, panelScope, "artifactView")?.artifactView
      ),
      currentWorkspaceUri = useCurrentWorkspaceUri(selector?.cascadeId),
      subConversationLabel = useSubConversationLabel(selector?.cascadeId);
    return selector &&
      shouldShowArtifactHeaderTitle(selector.artifact.sourceUri, currentWorkspaceUri) ? (
      <div className="flex items-center gap-1">
        <ArtifactHeaderTitle ari={selector.artifact} />
        {subConversationLabel && (
          <span className="text-sm text-muted-foreground">
            {"for "}
            {subConversationLabel}
          </span>
        )}
      </div>
    ) : (
      <CustomViewHeaderTitle text="Artifact" />
    );
  };
  HeaderTitle5 = ({ panelScope: panelScope }) => {
    var selector = useSelector(
      (state) =>
        selectSidePanelTabContent2(state, panelScope, "browserSubagentView")?.browserSubagentView
    );
    return selector ? <CustomViewHeaderTitle text={selector.taskName} /> : null;
  };
  CustomSidePanelHeader = ({ panelScope: panelScope, tabId: tabId }) => {
    var CustomPane = useFeatureManager().get("customSidePanels"),
      inputs = useSelector((state) => selectSidePanelCustomView(state, panelScope, tabId));
    if (!inputs) return null;
    CustomPane = CustomPane?.get(inputs.customPaneKey);
    if (!CustomPane) return null;
    inputs = CustomPane.fromString(inputs.serializedInputs);
    return <CustomPane.MainHeader paneId={tabId} inputs={inputs} />;
  };
  BackgroundTaskHeaderTitle = () => <CustomViewHeaderTitle text="Background Task Output" />;
  SidePanelHeaderTitle = ({ panelScope: panelScope, tabId: tabId }) => {
    switch (
      useSelector((state) => {
        if (panelScope) {
          var sidePanelPane = getSidePanelPane(state.sidePanel, panelScope);
          state = (state = findSidePanelTabContent(
            sidePanelPane,
            panelScope,
            sidePanelPane?.activeTabId,
            state
          ))
            ? getSidePanelViewMode(state)
            : "none";
        } else state = "none";
        return state;
      })
    ) {
      case "fileView":
        return <HeaderTitle panelScope={panelScope} />;
      case "directoryView":
        return <HeaderTitle3 panelScope={panelScope} />;
      case "virtualFileView":
        return <HeaderTitle panelScope={panelScope} />;
      case "artifactView":
        return <HeaderTitle4 panelScope={panelScope} />;
      case "reviewChangesView":
        return <ReviewChangesHeaderTitle paneId={tabId} />;
      case "browserSubagentView":
        return <HeaderTitle5 panelScope={panelScope} />;
      case "customView":
        return <CustomSidePanelHeader panelScope={panelScope} tabId={tabId} />;
      case "backgroundTaskView":
        return <BackgroundTaskHeaderTitle paneId={tabId} />;
      case "fileExplorerView":
        return <FileExplorerHeaderTitle />;
      case "terminalView":
        return <TerminalsHeaderTitle paneId={tabId} />;
    }
    return null;
  };
  McpAppViewInner = ({
    view: view,
    cascadeId: cascadeId,
    onLaunched: onLaunched,
    supportsModelContext = true,
    surface = "aux_pane",
  }) => {
    var serverName = view.serverName,
      toolName = view.toolName,
      argumentsJson = view.invocation !== undefined,
      modelContext = React.useMemo(
        () =>
          supportsModelContext
            ? {
                sourceKey: getMcpAppTabId(serverName, toolName),
                serverName: serverName,
                toolName: toolName,
              }
            : undefined,
        [serverName, toolName, supportsModelContext]
      ),
      callToolResultJson = useLaunchMcpApp({
        serverName: serverName,
        toolName: toolName,
        argumentsJson: "{}",
        cascadeId: cascadeId,
        surface: surface,
        skip: argumentsJson,
        onLaunched: (callToolResultJson) => {
          onLaunched?.({
            argumentsJson: "{}",
            callToolResultJson: callToolResultJson,
          });
        },
      });
    if (view.invocation) {
      argumentsJson = view.invocation.argumentsJson;
      callToolResultJson = view.invocation.callToolResultJson;
    } else if (callToolResultJson) {
      if (callToolResultJson.status !== "ready")
        return <McpAppPaneStatus state={callToolResultJson} title={view.title} />;
      argumentsJson = "{}";
      callToolResultJson = callToolResultJson.callToolResultJson;
    } else return null;
    return (
      <McpAppResourceView
        serverName={serverName}
        resourceUri={view.resourceUri}
        argumentsJson={argumentsJson}
        callToolResultJson={callToolResultJson}
        title={view.title}
        surface={surface}
        cascadeId={cascadeId}
        modelContext={modelContext}
      />
    );
  };
  McpAppView = ({
    view: view,
    cascadeId: cascadeId,
    onLaunched: onLaunched,
    supportsModelContext: supportsModelContext,
    surface: surface,
  }) => (
    <McpAppViewInner
      key={`${view.serverName}\u0000${view.toolName}`}
      view={view}
      cascadeId={cascadeId}
      onLaunched={onLaunched}
      supportsModelContext={supportsModelContext}
      surface={surface}
    />
  );
  FileTitle = React.forwardRef((props, ref) => {
    var {
        fileUri: fileUri,
        workspaceUri: workspaceUri,
        workspaceUris: workspaceUris,
        Icon: Icon,
        onClick: onClick,
        onNavigate: onNavigate,
        className: className,
        fileNameClassName: fileNameClassName,
        diffStats: diffStats,
        trailingActions: trailingActions,
        badge: badge,
        badgeVariant = "default",
        overrideLabel: overrideLabel,
        testId: testId,
      } = props,
      [path, filename] = React.useMemo(
        () => getRelativeDirAndFilename(fileUri, workspaceUris, workspaceUri),
        [fileUri, workspaceUris, workspaceUri]
      );
    props = (
      <>
        {Icon}
        <span
          data-testid="file-title-name"
          className={joinClassNames(
            "truncate min-w-0 text-secondary-foreground",
            onNavigate
              ? "hover:text-foreground hover:underline cursor-pointer"
              : "group-hover/file-title:text-foreground",
            fileNameClassName
          )}
          onClick={
            onNavigate
              ? (event) => {
                  event.stopPropagation();
                  onNavigate(event);
                }
              : undefined
          }
        >
          {overrideLabel || filename}
        </span>
        <TruncatedPath path={path} className="text-sm text-muted-foreground flex-1" />
        {badge && (
          <span
            data-testid="file-title-badge"
            className={joinClassNames(
              "text-sm rounded-full px-2 py-1 leading-none shrink-0 select-none font-medium",
              badgeVariant === "warning"
                ? "bg-amber-500/10 text-warning border border-amber-500/20"
                : "bg-border text-muted-foreground"
            )}
          >
            {badge}
          </span>
        )}
        {diffStats && (
          <div className="flex items-center gap-1 text-sm font-medium shrink-0">
            <span className="text-green-500">+{diffStats.additions}</span>
            <span className="text-red-500">-{diffStats.deletions}</span>
          </div>
        )}
        {trailingActions && (
          <div className="flex items-center gap-0.5 shrink-0 z-10">{trailingActions}</div>
        )}
      </>
    );
    var className2 = joinClassNames(
      "flex w-full items-center justify-between gap-1.5 px-2 py-1 min-w-0",
      onClick ? "cursor-pointer group/file-title" : "",
      className
    );
    return (
      <div
        ref={ref}
        data-testid={testId}
        data-file-uri={fileUri}
        className={className2}
        onClick={
          onClick
            ? (event) => {
                event.stopPropagation();
                onClick(event);
              }
            : undefined
        }
        role={onClick ? "button" : undefined}
        tabIndex={onClick ? 0 : undefined}
      >
        {props}
      </div>
    );
  });
  FileTitle.displayName = "FileTitle";
  DISABLED_BROWSER_PANE_CONTEXT = {
    isBrowserPaneAvailable: false,
    openUrlInBrowserPane: undefined,
    isOverridden: true,
    linkWrapper: LinkWrapper,
    browserPane: false,
  };
  MarkdownRenderer2 = ({
    cascadeId: cascadeId,
    markdown: markdown,
    animate: animate,
    className: className,
    context = "plannerResponse",
    disableBrowserPreview: disableBrowserPreview,
    disableMath: disableMath,
    lexicalEditor: lexicalEditor,
    lineNumberOffset: lineNumberOffset,
    parseFrontmatter: parseFrontmatter,
    virtualize: virtualize,
    baseDirUri: baseDirUri,
    stepIndex: stepIndex,
    PluginCardRenderer: PluginCardRenderer,
  }) => {
    var openLink = useOpenLink(cascadeId),
      openUri = React.useCallback(
        (uri, event, options) =>
          openLink(uri, {
            event: event,
            target: options?.target,
            useExternalBrowser: !!disableBrowserPreview || !!options?.useExternalBrowser,
            userInitiated: true,
          }),
        [openLink, disableBrowserPreview]
      ),
      artifactsDir = useArtifactsDir(cascadeId),
      baseDirUri2 = React.useMemo(() => {
        if (baseDirUri) return baseDirUri;
        if (context === "plannerResponse" && artifactsDir && cascadeId)
          return tryToFileUri(`${artifactsDir.replace(/\/$/, "")}/${cascadeId}`);
      }, [baseDirUri, context, artifactsDir, cascadeId]),
      resolveArtifactUrl = useResolveArtifactUrl(),
      tokenizationService = useStoreState(useTokenizationService()),
      MermaidDiagram = useMermaidDiagramComponent(),
      featureManager = useFeatureManager();
    disableMath = disableMath ? null : featureManager.get("latexFeature");
    var cssVariablesProvider = useCssVariablesProvider(),
      getHtmlAttributes = React.useMemo(() => {
        if (lineNumberOffset !== undefined)
          return (Z, { start: start, end: end }) => ({
            "data-line-start": String(start + lineNumberOffset),
            "data-line-end": String(end + lineNumberOffset),
          });
      }, [lineNumberOffset]),
      getUrlIcon = useBuildBindings(),
      isCritiqueUrl = getUrlIcon?.critique?.isCritiqueUrl,
      classifyCorpUrlBadge = getUrlIcon?.corpHost?.classifyCorpUrlBadge;
    getUrlIcon = React.useCallback(
      (url) => classifyUrlBadge(url, isCritiqueUrl, classifyCorpUrlBadge).LogoComponent,
      [isCritiqueUrl, classifyCorpUrlBadge]
    );
    var {
        onSidecarLinkClick: onSidecarLinkClick,
        resolveSidecarLink: resolveSidecarLink,
        autoOpenSidecarLink: autoOpenSidecarLink,
      } = useSidecarLinkHandlers(),
      browserPaneContextValue = featureManager.get("sidecarPillAutoOpen") ?? false,
      liveStepAutoOpen = useLiveStepAutoOpen({
        cascadeId: cascadeId,
        stepIndex: stepIndex,
      }),
      latestRef4 = useLatestRef4(autoOpenSidecarLink),
      handleSidecarLinkRendered = React.useCallback(
        (sidecarLink) => {
          liveStepAutoOpen(`sidecar:${sidecarLink}`, () => latestRef4.current(sidecarLink));
        },
        [liveStepAutoOpen, latestRef4]
      );
    handleSidecarLinkRendered =
      browserPaneContextValue && cascadeId !== undefined && stepIndex !== undefined
        ? handleSidecarLinkRendered
        : undefined;
    var handleConversationLinkClick = useOpenConversationLink(cascadeId),
      { onCustomizationLinkClick: onCustomizationLinkClick } = useCustomizationLinkHandler(),
      chatPills2 = useChatPills(),
      contextProviderPills = useContextProviderPills(),
      chatPills = React.useMemo(
        () =>
          contextProviderPills.length === 0 ? chatPills2 : [...chatPills2, ...contextProviderPills],
        [chatPills2, contextProviderPills]
      ),
      {
        isBrowserPaneAvailable: isBrowserPaneAvailable,
        openUrlInBrowserPane: openUrlInBrowserPane,
        getTargetTreeId: getTargetTreeId,
        browserPane: browserPane,
      } = useBrowserPane2(cascadeId),
      linkWrapper = React.useContext(BrowserPaneContext).linkWrapper;
    browserPaneContextValue = React.useMemo(
      () => ({
        isBrowserPaneAvailable: isBrowserPaneAvailable,
        openUrlInBrowserPane: isBrowserPaneAvailable ? openUrlInBrowserPane : undefined,
        getTargetTreeId: getTargetTreeId,
        linkWrapper: linkWrapper ?? LinkWrapper,
        browserPane: browserPane,
      }),
      [isBrowserPaneAvailable, openUrlInBrowserPane, getTargetTreeId, linkWrapper, browserPane]
    );
    var lsIsWindows = useIsLsWindows(cascadeId);
    markdown = (
      <CustomMarkdown
        markdown={markdown}
        tokenizationService={tokenizationService}
        cssVariablesProvider={cssVariablesProvider}
        openUri={openUri}
        artifactsDir={artifactsDir}
        resolveArtifactUrl={resolveArtifactUrl}
        animate={animate}
        className={joinClassNames(className, context === "plannerResponse" ? "gap-2" : "")}
        lexicalEditor={lexicalEditor}
        MermaidDiagram={MermaidDiagram}
        PluginCardRenderer={PluginCardRenderer}
        cascadeId={cascadeId}
        stepIndex={stepIndex}
        ConversationPill={ConversationPill}
        latexFeature={disableMath ?? undefined}
        getUrlIcon={getUrlIcon}
        chatPills={chatPills}
        onSidecarLinkClick={onSidecarLinkClick}
        resolveSidecarLink={resolveSidecarLink}
        onSidecarLinkRendered={handleSidecarLinkRendered}
        omitSidecarLinks={context === "plannerResponse" && !featureManager.get("extensibility")}
        onConversationLinkClick={handleConversationLinkClick}
        onCustomizationLinkClick={onCustomizationLinkClick}
        openUrlInPreview={
          !disableBrowserPreview && isBrowserPaneAvailable ? openUrlInBrowserPane : undefined
        }
        getHtmlAttributes={getHtmlAttributes}
        parseFrontmatter={parseFrontmatter}
        virtualize={virtualize}
        baseDirUri={baseDirUri2}
        lsIsWindows={lsIsWindows}
      />
    );
    return (
      <BrowserPaneContext.Provider
        value={disableBrowserPreview ? DISABLED_BROWSER_PANE_CONTEXT : browserPaneContextValue}
      >
        {markdown}
      </BrowserPaneContext.Provider>
    );
  };
  ResourceItem = React.forwardRef(
    (
      {
        icon: icon,
        label: label,
        description: description,
        onClick: onClick,
        dirty: dirty,
        title: title,
        labelTitle: labelTitle,
        descriptionTitle: descriptionTitle,
        action: Action,
      },
      ref
    ) => {
      var id = useStableUuid();
      return (
        <div
          ref={ref}
          title={title}
          className={joinClassNames(
            "agy-hover-row flex items-center justify-between px-2 py-1 gap-2 rounded-md group transition-opacity text-secondary-foreground hover:text-foreground"
          )}
        >
          <div
            onClick={onClick}
            onAuxClick={(event) => {
              if (event.button === 1 && onClick) {
                event.preventDefault();
                onClick(event);
              }
            }}
            className="flex align-baseline gap-1.5 min-w-0 flex-1 cursor-pointer"
          >
            <h4 title={labelTitle} className="flex items-center gap-1.5 min-w-0 select-none">
              <span className="shrink-0 flex items-center">{icon}</span>
              <span className="truncate">{label}</span>
            </h4>
            {description && (
              <span
                title={descriptionTitle}
                className="truncate min-w-0 opacity-50 shrink-1 select-none"
              >
                {description}
              </span>
            )}
          </div>
          <div className="flex items-center shrink-0 gap-1">
            {Action && (
              <>
                {Action.tooltip && (
                  <CompactTooltipBaseUi id={id} place={Action.tooltipPlace ?? "bottom"}>
                    <div className="max-w-[220px] whitespace-normal text-left">
                      {Action.tooltip}
                    </div>
                  </CompactTooltipBaseUi>
                )}
                <button
                  type="button"
                  data-tooltip-id={Action.tooltip ? id : undefined}
                  aria-label={Action.ariaLabel ?? Action.tooltip ?? Action.label}
                  onClick={(event) => Action.onClick(event)}
                  className={joinClassNames(
                    "flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer",
                    "can-hover:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-within:opacity-100 transition-opacity",
                    Action.label
                      ? "text-sm px-2 py-1 font-medium rounded-md bg-secondary text-secondary-foreground hover:bg-secondary/80"
                      : "rounded p-0.5 hover:bg-primary/20 hover:text-foreground",
                    Action.className
                  )}
                >
                  {Action.Icon && <Action.Icon />}
                  {Action.label && <span>{Action.label}</span>}
                </button>
              </>
            )}
            {dirty && (
              <div className="flex items-center shrink-0 pr-0.5">
                <span className="bg-primary rounded-full w-2 h-2" />
              </div>
            )}
          </div>
        </div>
      );
    }
  );
  ResourceItem.displayName = "ResourceItem";
  AccumulatedItemRow = ({ item: item, cascadeId: cascadeId }) => {
    var [isExpanded, setIsExpanded] = React.useState(false),
      icon = item.renderInfo,
      name = icon?.content,
      markdown = name?.case === "markdown" ? name.value : undefined;
    name = icon?.icon;
    item = icon?.label || item.id || "Accumulated Item";
    icon = name ? (
      <SymbolIcon
        name={name}
        className={`w-4 h-4 shrink-0 ${name === "progress_activity" ? "animate-spin opacity-50" : "opacity-50 stroke-[1.5]"}`}
      />
    ) : (
      <SymbolIcon name="article" className="w-4 h-4 opacity-50 stroke-[1.5] shrink-0" />
    );
    return (
      <div className="flex flex-col gap-1.5">
        <ResourceItem
          icon={icon}
          label={item}
          onClick={(event) => {
            event.stopPropagation();
            if (markdown) {
              setIsExpanded((prev) => !prev);
            }
          }}
        />
        {markdown && isExpanded && (
          <div className="px-2 py-1.5 rounded-md overflow-hidden bg-secondary/30 border border-border/50">
            <MarkdownRenderer2 cascadeId={cascadeId} markdown={markdown} />
          </div>
        )}
      </div>
    );
  };
  FadeScrollContainer = ({ children: children, maxHeight: maxHeight }) => {
    var { scrollRef: scrollRef, overflow: overflow, onScroll: onScroll } = useScrollOverflow();
    return (
      <div className="relative">
        <div
          ref={scrollRef}
          onScroll={onScroll}
          className="overflow-y-auto px-2"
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
          {children}
        </div>
      </div>
    );
  };
  SidebarSection = ({
    title: title,
    titleSuffix: titleSuffix,
    count: count,
    badgeCount: badgeCount,
    actions: actions,
    children: children,
    collapsible = false,
    showCountBadge = false,
    defaultOpen = true,
    defaultVisibleCount = 5,
    open: open,
    onToggle: onToggle,
    className: className,
    contentClassName: contentClassName,
    testId: testId,
  }) => {
    var current = badgeCount ?? count,
      [internalOpen, setInternalOpen] = React.useState(
        collapsible ? (current !== undefined ? current > 0 : defaultOpen) : defaultOpen
      ),
      isOpen = open !== undefined ? open : internalOpen,
      setOpen = React.useCallback(
        (nextOpen) => {
          nextOpen = typeof nextOpen === "function" ? nextOpen(isOpen) : nextOpen;
          if (open === undefined) {
            setInternalOpen(nextOpen);
          }
          if (onToggle) {
            onToggle(nextOpen);
          }
        },
        [isOpen, open, onToggle]
      ),
      [showAll, setShowAll] = React.useState(false),
      ref = React.useRef(current);
    React.useEffect(() => {
      if (collapsible && current !== undefined && ref.current !== undefined) {
        let prevCount = ref.current;
        if (prevCount === 0 && current > 0) {
          setOpen(true);
        }
        if (prevCount > 0 && current === 0) {
          setOpen(false);
          setShowAll(false);
        }
      }
      ref.current = current;
    }, [current, collapsible, setOpen]);
    defaultOpen = typeof children === "function";
    badgeCount = collapsible && defaultOpen && count !== undefined && count > defaultVisibleCount;
    children = defaultOpen ? children(showAll ? Infinity : defaultVisibleCount) : children;
    showCountBadge = (
      <>
        <span
          className={joinClassNames(
            "text-sm text-muted-foreground",
            collapsible ? "group-hover:text-secondary-foreground transition-opacity" : ""
          )}
        >
          {title}
        </span>
        {current !== undefined && showCountBadge && (
          <span className="text-[10px] bg-muted text-muted-foreground rounded-full px-1.5 py-0.5 leading-none">
            {current}
          </span>
        )}
        {collapsible && (
          <SymbolIcon
            name="chevron_right"
            size={16}
            className={joinClassNames(
              "text-muted-foreground group-hover:text-secondary-foreground transition-all duration-150",
              isOpen ? "rotate-90" : ""
            )}
          />
        )}
      </>
    );
    return (
      <div data-testid={testId} className={joinClassNames("w-full flex flex-col gap-2", className)}>
        <div className="flex w-full items-center justify-between gap-1.5 select-none pl-4 pr-3">
          <div className="flex items-center gap-1.5 min-w-0">
            {collapsible ? (
              <button
                type="button"
                className="flex items-center gap-1.5 border-none bg-transparent p-0 text-left outline-none cursor-pointer group"
                onClick={() => {
                  setOpen(!isOpen);
                  if (isOpen) {
                    setShowAll(false);
                  }
                }}
              >
                {showCountBadge}
              </button>
            ) : (
              <div className="flex items-center gap-1.5">{showCountBadge}</div>
            )}
            {titleSuffix}
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {actions && actions.length > 0 && (
              <div className="flex items-center gap-1">
                {actions.map((item, index) => (
                  <React.Fragment key={index}>
                    <button
                      type="button"
                      aria-label={item.tooltip}
                      onClick={() => {
                        item.onClick();
                      }}
                      data-tooltip-id={`sidebar-action-${title}-${index}`}
                      className="group outline-none p-0.5 rounded hover:bg-secondary text-muted-foreground hover:text-foreground disabled:pointer-events-none transition-colors"
                    >
                      <SymbolIcon name={item.icon} size={14} className="outline-none" />
                    </button>
                    <CompactTooltipBaseUi id={`sidebar-action-${title}-${index}`} place="bottom">
                      {item.tooltip}
                    </CompactTooltipBaseUi>
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>
        </div>
        {(!collapsible || isOpen) &&
          (showAll ? (
            <FadeScrollContainer maxHeight={500}>{children}</FadeScrollContainer>
          ) : (
            <div className={joinClassNames("px-2", contentClassName)}>{children}</div>
          ))}
        {collapsible && isOpen && badgeCount && (
          <button
            onClick={() => {
              setShowAll(!showAll);
            }}
            className="text-sm text-muted-foreground hover:text-secondary-foreground cursor-pointer select-none pl-4 text-left transition-colors"
          >
            {showAll ? "See less" : `See all (${count})`}
          </button>
        )}
      </div>
    );
  };
  EmptyListMessage = ({ children: children, className: className }) => (
    <div className={`text-muted-foreground text-sm px-2 ${className || ""}`}>{children}</div>
  );
  ArtifactSidebarItem = ({
    artifactSnapshot: artifactSnapshot,
    reviewState: reviewState,
    cascadeId: cascadeId,
    onOpened: onOpened,
  }) => {
    var artifactSidebarItem = useArtifactSidebarItem(artifactSnapshot, reviewState, cascadeId),
      onOpenInPreview = artifactSidebarItem.onOpenInPreview,
      onOpenInExternal = artifactSidebarItem.onOpenInExternal;
    return (
      <LinkWrapper
        href={artifactSidebarItem.targetUrl ?? artifactSidebarItem.bookmarkUri}
        bookmarkUri={artifactSidebarItem.bookmarkUri}
        onOpenInPreview={
          onOpenInPreview
            ? () => {
                var result = onOpenInPreview();
                if (result !== false) {
                  onOpened?.();
                }
                return result;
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
        <ResourceItem
          ref={artifactSidebarItem.ref}
          onClick={(event) => {
            artifactSidebarItem.onClick(event);
            onOpened?.();
          }}
          icon={artifactSidebarItem.iconNode}
          label={artifactSidebarItem.label}
          description={artifactSidebarItem.detail}
          labelTitle={artifactSidebarItem.labelTitle}
          descriptionTitle={artifactSidebarItem.descriptionTitle}
          title={artifactSidebarItem.title}
          action={
            artifactSidebarItem.hoverAction
              ? {
                  ...artifactSidebarItem.hoverAction,
                  onClick: (event) => {
                    artifactSidebarItem.hoverAction.onClick(event);
                    onOpened?.();
                  },
                }
              : undefined
          }
        />
      </LinkWrapper>
    );
  };
  ArtifactListSkeletonItem = () => (
    <li className="flex justify-between px-1.5 py-1 gap-2 h-6 bg-muted rounded-md animate-pulse" />
  );
  ArtifactListSkeleton = ({ count: count }) => {
    var [showSkeleton, setShowSkeleton] = React.useState(false);
    React.useEffect(() => {
      var timeoutId = setTimeout(() => {
        setShowSkeleton(true);
      }, 100);
      return () => clearTimeout(timeoutId);
    }, []);
    return showSkeleton ? (
      <ul className="mt-2 space-y-1.5">
        {Array.from({
          length: count,
        }).map((item, index) => (
          <ArtifactListSkeletonItem key={index} />
        ))}
      </ul>
    ) : null;
  };
  SidebarArtifactsSection = ({
    collapsible: collapsible,
    showCountBadge: showCountBadge,
    cascadeId: cascadeId,
  }) => {
    var agentStateProvider = useAgentStateProvider(cascadeId),
      observableSelector = useObservableSelector(agentStateProvider, artifactSnapshotsSelector),
      reviewState = useSelector(selectArtifactComments),
      artifacts = React.useMemo(() => {
        if (observableSelector)
          return [...observableSelector]
            .filter((item) => !isDocumentArtifact(item))
            .filter((item) => !isUserUploadedArtifactUri(item.artifactAbsoluteUri))
            .sort(
              (artifactA, artifactB) =>
                (artifactB.lastEdited ? timestampDate(artifactB.lastEdited).getTime() : 0) -
                (artifactA.lastEdited ? timestampDate(artifactA.lastEdited).getTime() : 0)
            );
      }, [observableSelector]);
    return cascadeId ? (
      <SidebarSection
        title="Artifacts"
        count={artifacts?.length ?? 0}
        collapsible={collapsible}
        showCountBadge={showCountBadge}
      >
        {(visibleCount) => (
          <ArtifactSidebarList
            artifacts={artifacts}
            reviewState={reviewState}
            visibleCount={visibleCount}
            cascadeId={cascadeId}
          />
        )}
      </SidebarSection>
    ) : null;
  };
  ArtifactSidebarList = ({
    artifacts: artifacts,
    reviewState: reviewState,
    visibleCount: visibleCount,
    emptyText = "No artifacts generated",
    cascadeId: cascadeId,
  }) => {
    var handleOpened = useCloseInTabSidebar();
    return artifacts ? (
      artifacts.length === 0 ? (
        <EmptyListMessage>{emptyText}</EmptyListMessage>
      ) : (
        <div className="flex flex-col gap-px">
          {artifacts.slice(0, visibleCount).map((artifactSnapshot) => (
            <ArtifactSidebarItem
              artifactSnapshot={artifactSnapshot}
              reviewState={reviewState}
              cascadeId={cascadeId}
              onOpened={handleOpened}
              key={artifactSnapshot.artifactAbsoluteUri}
            />
          ))}
        </div>
      )
    ) : (
      <ArtifactListSkeleton count={3} />
    );
  };
  useScopedOpenAuxTab = (a, source) => {
    var openAuxTab = useOpenAuxTab();
    return React.useCallback(
      (d, f) => {
        if (a) {
          openAuxTab(d, f, {
            source: source,
          });
        }
      },
      [openAuxTab, a, source]
    );
  };
  BackgroundTasksSection = ({
    collapsible: collapsible,
    showCountBadge: showCountBadge,
    cascadeId: cascadeId,
  }) => {
    var badgeCount = useAgentStateProvider(cascadeId),
      trajectoryId = useObservableSelector(badgeCount, {
        selector: selector2,
      }),
      { cancelCascadeSteps: cancelCascadeSteps } = useAgentServiceContext(),
      projectId = useCurrentProjectId(),
      activeTabId = useSelector(
        (state) => state.sidePanel.conversationPanes[cascadeId ?? ""]?.activeTabId
      ),
      handleSetSidePanel = useScopedOpenAuxTab(
        cascadeId && projectId
          ? createPanelScope({
              cascadeId: cascadeId,
              projectId: projectId,
            })
          : undefined
      ),
      observableSelector = useObservableSelector(badgeCount, backgroundTasksSelector),
      rows = React.useMemo(
        () =>
          observableSelector.map((item) => ({
            ...item,
            key: `task__${item.taskId}`,
            iconClass: item.isRunning
              ? "animate-spin opacity-50 group-hover:opacity-70"
              : "opacity-70",
          })),
        [observableSelector]
      );
    badgeCount = React.useMemo(() => rows.filter((item) => item.isRunning).length, [rows]);
    var runningStepIndices = React.useMemo(
      () =>
        rows
          .filter((item) => item.isRunning)
          .map((item) => item.stepIndex)
          .filter((item) => item !== undefined),
      [rows]
    );
    projectId = React.useMemo(
      () =>
        runningStepIndices.length !== 0 && cascadeId
          ? [
              {
                icon: "stop_circle",
                tooltip: "Cancel All Tasks",
                onClick: () => {
                  cancelCascadeSteps(cascadeId, runningStepIndices);
                },
              },
            ]
          : [],
      [cascadeId, cancelCascadeSteps, runningStepIndices]
    );
    return (
      <SidebarSection
        title="Background Tasks"
        count={rows.length}
        badgeCount={badgeCount}
        collapsible={collapsible}
        showCountBadge={showCountBadge}
        actions={projectId}
      >
        {(visibleCount) => (
          <SidebarBackgroundTasksList
            rows={rows}
            activeTabId={activeTabId}
            handleSetSidePanel={handleSetSidePanel}
            cascadeId={cascadeId}
            trajectoryId={trajectoryId}
            cancelCascadeSteps={cancelCascadeSteps}
            visibleCount={visibleCount}
          />
        )}
      </SidebarSection>
    );
  };
  SidebarBackgroundTasksList = ({
    rows: rows,
    activeTabId: activeTabId,
    handleSetSidePanel: handleSetSidePanel,
    cascadeId: cascadeId,
    trajectoryId: trajectoryId,
    cancelCascadeSteps: cancelCascadeSteps,
    visibleCount: visibleCount,
  }) => (
    <div className="flex flex-col gap-px">
      {rows.length === 0 ? (
        <EmptyListMessage>No background tasks</EmptyListMessage>
      ) : (
        rows.slice(0, visibleCount).map((item) => {
          var isActive = activeTabId === `bgtask__${item.taskId}`,
            title = isBlankOrGenericCommand(item.summary) ? undefined : item.summary;
          return (
            <div
              key={item.key}
              onClick={() => {
                if (handleSetSidePanel) {
                  handleSetSidePanel({
                    type: "backgroundTaskView",
                    backgroundTaskView: {
                      cascadeId: cascadeId ?? "",
                      taskId: item.taskId,
                      trajectoryId: trajectoryId ?? "",
                      stepIndex: item.stepIndex,
                      commandText: item.description,
                      ...(title
                        ? {
                            title: title,
                          }
                        : {}),
                      ...(item.logUri
                        ? {
                            logUri: item.logUri,
                          }
                        : {}),
                    },
                  });
                }
              }}
              className={`flex flex-col px-2 py-1.5 rounded-md overflow-hidden group agy-hover-row relative cursor-pointer ${isActive ? "bg-secondary" : ""}`}
            >
              <div className="flex items-center gap-1.5 h-5">
                <SymbolOrTerminalIcon
                  name={item.iconName}
                  size={16}
                  className={`shrink-0 ${item.iconClass} transition-opacity`}
                />
                <span
                  className={`agy-hover-label truncate flex-1 min-w-0 transition-colors ${isActive ? "" : "text-secondary-foreground group-hover:text-foreground"} font-mono`}
                  title={item.description}
                >
                  {item.description}
                </span>
              </div>
              {item.isRunning && item.stepIndex !== undefined && (
                <>
                  <div
                    className={joinClassNames(
                      "agy-hover-actions absolute top-0 bottom-0 right-0 pl-3 flex items-center justify-end gap-px",
                      "can-hover:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-has-[:focus-visible]:opacity-100 has-[:focus-visible]:opacity-100"
                    )}
                    style={{
                      background: `linear-gradient(to right, transparent 0%, var(${isActive ? "--secondary" : "--content"}) 25%)`,
                    }}
                  >
                    <button
                      onClick={(event) => {
                        event.stopPropagation();
                        if (cascadeId && item.stepIndex !== undefined) {
                          cancelCascadeSteps(cascadeId, [item.stepIndex]);
                        }
                      }}
                      aria-label="Cancel Task"
                      data-tooltip-id={`stop-task-${item.stepIndex}`}
                      className="w-6 h-6 flex items-center justify-center rounded-md transition-colors mr-2.5"
                    >
                      <SymbolIcon
                        name="stop_circle"
                        size={16}
                        className="text-secondary-foreground hover:text-foreground transition-colors"
                      />
                    </button>
                  </div>
                  <CompactTooltipBaseUi
                    id={`stop-task-${item.stepIndex}`}
                    content="Cancel Task"
                    place="left"
                  />
                </>
              )}
            </div>
          );
        })
      )}
    </div>
  );
  useOpenDiffFile = (cascadeId, source) => {
    var panelScope = usePanelScope(),
      openAgentEditDiff = useOpenAgentEditDiff(),
      scopedOpenAuxTab = useScopedOpenAuxTab(panelScope, source);
    return React.useCallback(
      (fileUri, originalContents, modifiedContents, diffGroupEntry) => {
        var openInAuxTab = () => {
          if (diffGroupEntry?.diffInfo.contentSpec && diffGroupEntry.groupKey !== "agentEdits") {
            scopedOpenAuxTab({
              type: "fileView",
              fileView: {
                fileUri: fileUri,
                cascadeId: cascadeId,
                showDiff: true,
                diff: diffGroupEntry.diffInfo,
                diffSource: getDiffSource({
                  key: diffGroupEntry.groupKey,
                  title: diffGroupEntry.groupTitle,
                  commitId: diffGroupEntry.commitId,
                }),
                diffGroupKey: diffGroupEntry.groupKey,
              },
            });
          } else {
            scopedOpenAuxTab({
              type: "fileView",
              fileView: {
                fileUri: fileUri,
                cascadeId: cascadeId,
                showDiff: true,
                diffSource: diffGroupEntry
                  ? getDiffSource({
                      key: diffGroupEntry.groupKey,
                      title: diffGroupEntry.groupTitle,
                      commitId: diffGroupEntry.commitId,
                    })
                  : {
                      kind: "agentEdits",
                    },
              },
            });
          }
        };
        if (
          !openAgentEditDiff(
            fileUri,
            originalContents,
            modifiedContents,
            diffGroupEntry,
            openInAuxTab
          )
        ) {
          openInAuxTab();
        }
      },
      [scopedOpenAuxTab, openAgentEditDiff, cascadeId]
    );
  };
  DraggableFileTitle = React.memo(
    ({
      fileUri: fileUri,
      originalContents: originalContents,
      modifiedContents: modifiedContents,
      diffStats: diffStats,
      hideDiffStats: hideDiffStats,
      ...restProps
    }) => {
      var { ref: ref } = useDraggableFileScopeItem(fileUri);
      originalContents = useResolvedDiffStats(
        hideDiffStats ? undefined : originalContents,
        hideDiffStats ? undefined : modifiedContents,
        hideDiffStats ? undefined : diffStats
      );
      return (
        <FileTitle
          ref={ref}
          fileUri={fileUri}
          diffStats={hideDiffStats ? undefined : originalContents}
          {...restProps}
        />
      );
    }
  );
  DraggableFileTitle.displayName = "DraggableFileTitle";
  ChangedFilesList = React.memo(
    ({
      diffInfoMap: diffInfoMap,
      onOpen: onOpen,
      workspaceUri: workspaceUri,
      workspaceUris: workspaceUris,
      visibleCount: visibleCount,
      renderTrailingActions: renderTrailingActions,
      hideDiffStats: hideDiffStats,
    }) =>
      diffInfoMap ? (
        Object.keys(diffInfoMap).length === 0 ? (
          <EmptyListMessage>No file changes</EmptyListMessage>
        ) : (
          <div className="flex flex-col gap-px">
            {Object.entries(diffInfoMap)
              .slice(0, visibleCount)
              .map(([fileUri, diffInfo]) => (
                <DraggableFileTitle
                  key={fileUri}
                  testId="changed-file-row"
                  fileUri={fileUri}
                  originalContents={diffInfo.originalContents}
                  modifiedContents={diffInfo.modifiedContents}
                  onClick={() => {
                    onOpen(fileUri, diffInfo.originalContents, diffInfo.modifiedContents);
                  }}
                  Icon={<FileOrFolderIcon uri={fileUri} isDirectory={false} />}
                  workspaceUri={workspaceUri}
                  diffStats={hideDiffStats ? undefined : diffInfo.diffStats}
                  hideDiffStats={hideDiffStats}
                  workspaceUris={workspaceUris}
                  trailingActions={renderTrailingActions?.(fileUri)}
                />
              ))}
          </div>
        )
      ) : null
  );
  ChangedFilesList.displayName = "ChangedFilesList";
  ChangedFilesSection = ({
    collapsible: collapsible,
    showCountBadge: showCountBadge,
    cascadeId: cascadeId,
  }) => {
    var dispatch = useDispatch(),
      workspaceUri = useCurrentWorkspaceUri(cascadeId),
      workspaceUris = useWorkspaceUris(cascadeId),
      panelScope = usePanelScope(),
      { currentDiffViewMode: currentDiffViewMode, diffViewModes: diffViewModes } =
        useDiffViewModes(cascadeId),
      { groups: groups, loading: loading } = useResolvedDiffGroups(cascadeId, {
        disableTurnDiffs: true,
      }),
      diffInfoMap = React.useMemo(() => {
        if (groups) {
          var mergedDiffInfoMap = {};
          for (let group of groups) Object.assign(mergedDiffInfoMap, group.diffInfoMap);
          return mergedDiffInfoMap;
        }
      }, [groups]),
      diffGroupByUri = React.useMemo(() => {
        var map = new Map();
        for (let group of groups ?? [])
          for (let [fileUri, diffInfo] of Object.entries(group.diffInfoMap))
            map.set(fileUri, {
              groupKey: group.key,
              groupTitle: group.title,
              commitId: group.commitId,
              diffInfo: diffInfo,
            });
        return map;
      }, [groups]),
      openDiffFile = useOpenDiffFile(cascadeId),
      handleOpen = React.useCallback(
        (fileUri, originalContents, modifiedContents) => {
          openDiffFile(fileUri, originalContents, modifiedContents, diffGroupByUri.get(fileUri));
        },
        [openDiffFile, diffGroupByUri]
      );
    cascadeId = React.useCallback(
      (selectedDiffViewModeId) => {
        if (panelScope) {
          dispatch(
            setSelectedDiffViewModeId({
              panelScope: panelScope,
              selectedDiffViewModeId: selectedDiffViewModeId,
            })
          );
        }
      },
      [dispatch, panelScope]
    );
    if (!diffInfoMap) return null;
    var length = Object.keys(diffInfoMap).length;
    return (
      <SidebarSection
        title="Files Changed"
        titleSuffix={
          currentDiffViewMode ? (
            <Select
              value={currentDiffViewMode.id}
              onValueChange={cascadeId}
              placement="bottom-start"
            >
              <SelectTrigger asChild>
                <button className="px-1.5 py-1 text-[11px] font-medium text-foreground rounded bg-secondary border border-transparent focus:outline-none flex items-center justify-between gap-0.5 select-none leading-none shadow-sm">
                  <span className="truncate max-w-[120px]">{currentDiffViewMode.label}</span>
                  {currentDiffViewMode.detail ? (
                    <span className="truncate max-w-[100px] text-secondary-foreground">
                      {currentDiffViewMode.detail}
                    </span>
                  ) : null}
                  <SymbolIcon
                    name="keyboard_arrow_down"
                    size={10}
                    className="text-secondary-foreground flex-shrink-0"
                  />
                </button>
              </SelectTrigger>
              <SelectContent
                className="border border-border rounded-md min-w-[140px] max-w-[240px] bg-card shadow-sm z-[100]"
                hideScrollbar
                scrollable
              >
                {diffViewModes.map((item) => (
                  <SelectItem
                    key={item.id}
                    value={item.id}
                    subtitle={
                      item.subtitle ? (
                        <span className="line-clamp-2">{item.subtitle}</span>
                      ) : undefined
                    }
                    className="px-1.5 py-0.5"
                  >
                    <span className="flex items-baseline gap-1.5 min-w-0">
                      <span>{item.label}</span>
                      {item.detail ? (
                        <span className="text-muted-foreground truncate">{item.detail}</span>
                      ) : null}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : undefined
        }
        count={length}
        collapsible={collapsible}
        showCountBadge={showCountBadge}
      >
        {(visibleCount) =>
          loading ? (
            <div className="flex justify-center items-center py-4 w-full">
              <LoadingSpinner size={24} />
            </div>
          ) : (
            <ChangedFilesList
              diffInfoMap={diffInfoMap}
              onOpen={handleOpen}
              workspaceUri={workspaceUri}
              workspaceUris={workspaceUris}
              visibleCount={visibleCount}
              hideDiffStats
            />
          )
        }
      </SidebarSection>
    );
  };
  DocumentsInfoTooltip = () => (
    <>
      <span
        data-tooltip-id="side-panel-sidebar-documents-info"
        aria-label="What counts as a document"
        className="inline-flex items-center text-muted-foreground hover:text-secondary-foreground cursor-help transition-colors"
      >
        <SymbolIcon name="info" className="w-3.5 h-3.5 stroke-[1.5]" />
      </span>
      <CompactTooltipBaseUi id="side-panel-sidebar-documents-info" place="top">
        <span className="block max-w-[220px]">
          Artifacts like Google Docs, PDFs, Office documents (Word, Excel, PowerPoint), etc.
          Everything else the agent creates is under Artifacts.
        </span>
      </CompactTooltipBaseUi>
    </>
  );
  DocumentsSection = ({
    collapsible: collapsible,
    showCountBadge: showCountBadge,
    cascadeId: cascadeId,
  }) => {
    var agentStateProvider = useAgentStateProvider(cascadeId),
      observableSelector = useObservableSelector(agentStateProvider, artifactSnapshotsSelector),
      reviewState = useSelector(selectArtifactComments),
      artifacts = React.useMemo(() => {
        if (observableSelector)
          return [...observableSelector]
            .filter((item) => !isUserUploadedArtifactUri(item.artifactAbsoluteUri))
            .filter((item) => isDocumentArtifact(item))
            .sort(
              (artifactA, artifactB) =>
                (artifactB.lastEdited ? timestampDate(artifactB.lastEdited).getTime() : 0) -
                (artifactA.lastEdited ? timestampDate(artifactA.lastEdited).getTime() : 0)
            );
      }, [observableSelector]);
    return cascadeId && artifacts?.length ? (
      <SidebarSection
        title="Documents"
        titleSuffix={<DocumentsInfoTooltip />}
        count={artifacts.length}
        collapsible={collapsible}
        showCountBadge={showCountBadge}
      >
        {(visibleCount) => (
          <ArtifactSidebarList
            artifacts={artifacts}
            reviewState={reviewState}
            visibleCount={visibleCount}
            emptyText="No documents"
          />
        )}
      </SidebarSection>
    ) : null;
  };
  OverviewScrollContainer = ({ children: children }) => {
    var ref = React.useRef(null);
    useClaimScrollContainer(ref);
    return (
      <div
        ref={ref}
        tabIndex={-1}
        className="py-3 flex h-full w-full flex-col gap-6 flex-grow min-h-0 overflow-y-auto outline-none"
      >
        {children}
      </div>
    );
  };
  SidebarSubagentNode = ({
    conversationId: conversationId,
    activeConversationId: activeConversationId,
    logClickEvent: logClickEvent,
    dispatch: dispatch,
    navigateToSubagent: navigateToSubagent,
    handleCascadeUserInteraction: handleCascadeUserInteraction,
    stopSubagent: stopSubagent,
    isSidePanelPopover: isSidePanelPopover,
  }) => {
    var subagentSummary = useSubagentSummary(conversationId),
      sortedChildTrajectoryIds = useSortedChildTrajectoryIds(conversationId),
      activeSubagentIds = useActiveSubagentIds(sortedChildTrajectoryIds),
      selector = useSelector(
        (state) => state.sidePanel.expandedSubagentIds?.[conversationId] ?? false
      ),
      [resolvingStepIndex, setResolvingStepIndex] = React.useState(null),
      [showAllChildren, setShowAllChildren] = React.useState(false),
      isResolvingStep =
        resolvingStepIndex !== null &&
        subagentSummary?.firstWaitingStepIndex === resolvingStepIndex;
    if (!(resolvingStepIndex === null || isResolvingStep)) {
      setResolvingStepIndex(null);
    }
    var resolvedSummary = React.useMemo(() => {
        var isRunning =
            isResolvingStep || subagentSummary?.status === cortexPb.CortexStepStatus.RUNNING,
          needsAttention = !isResolvingStep && !!subagentSummary?.needsAttention,
          killed = !!subagentSummary?.killed;
        return {
          subagentName: subagentSummary?.subagentName || "Subagent",
          toolSummary: subagentSummary?.toolSummary || "",
          status: isRunning ? cortexPb.CortexStepStatus.RUNNING : cortexPb.CortexStepStatus.DONE,
          killed: killed,
          needsAttention: needsAttention,
          firstWaitingStep: subagentSummary?.firstWaitingStep,
          firstWaitingStepIndex: subagentSummary?.firstWaitingStepIndex,
          subtitle: killed
            ? "Killed"
            : needsAttention
              ? undefined
              : isRunning
                ? "Working..."
                : subagentSummary?.createdAtMs && subagentSummary?.lastModifiedAtMs
                  ? `Worked for ${formatDuration(subagentSummary.lastModifiedAtMs - subagentSummary.createdAtMs)}`
                  : "",
        };
      }, [subagentSummary, isResolvingStep]),
      toolSummary = resolvedSummary.toolSummary || resolvedSummary.subagentName,
      isActive = activeConversationId === conversationId,
      isLoading = resolvedSummary.status === cortexPb.CortexStepStatus.RUNNING,
      hasChildren = sortedChildTrajectoryIds.length > 0,
      needsAttention =
        resolvedSummary.needsAttention &&
        resolvedSummary.firstWaitingStep &&
        buildPermissionInteraction(resolvedSummary.firstWaitingStep, true) !== undefined,
      handleApprove = (event) => {
        event.stopPropagation();
        if (
          resolvedSummary.firstWaitingStep &&
          (event = buildPermissionInteraction(resolvedSummary.firstWaitingStep, true))
        ) {
          if (resolvedSummary.firstWaitingStepIndex !== undefined) {
            setResolvingStepIndex(resolvedSummary.firstWaitingStepIndex);
          }
          handleCascadeUserInteraction(conversationId, event).catch((error) => {
            setResolvingStepIndex(null);
            console.error(error);
          });
        }
      },
      handleDeny = async (event) => {
        event.stopPropagation();
        if (resolvedSummary.firstWaitingStep) {
          var permissionInteraction = buildPermissionInteraction(
            resolvedSummary.firstWaitingStep,
            false
          );
          if (permissionInteraction) {
            if (resolvedSummary.firstWaitingStepIndex !== undefined) {
              setResolvingStepIndex(resolvedSummary.firstWaitingStepIndex);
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
      store = useStore(),
      isBrowserSubagentWebviewEnabled = useFeatureManager().get("browserSubagentWebview") === true,
      isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled(),
      handleClick = React.useCallback(() => {
        logClickEvent(analyticsEvents.VIEW_SUBAGENT, "sidebar_subagent_item");
        var browserOrAgentTabId =
          isBrowserSubagentWebviewEnabled &&
          activeConversationId &&
          resolvedSummary.subagentName === "browser"
            ? findBrowserOrAgentTabId(
                store.getState(),
                activeConversationId,
                conversationId,
                isAuxPaneRedesignEnabled
              )
            : undefined;
        if (isSidePanelPopover) {
          dispatch(
            setSidePanelOpen({
              panelScope: {
                kind: "cascadeId",
                cascadeId: conversationId,
              },
              isOpen: false,
            })
          );
        } else {
          if (resolvedSummary.subagentName === "browser" && browserOrAgentTabId) {
            openSidePanelAndActivateTab(
              dispatch,
              conversationId,
              browserOrAgentTabId,
              isAuxPaneRedesignEnabled
            );
          }
        }
        dispatch(
          slice.actions.viewSubagent({
            parentConversationId: activeConversationId,
            childConversationId: conversationId,
            subagentName: resolvedSummary.subagentName,
            toolSummary: resolvedSummary.toolSummary,
          })
        );
        navigateToSubagent(activeConversationId, conversationId, {
          tab:
            resolvedSummary.subagentName === "browser" && browserOrAgentTabId
              ? browserOrAgentTabId
              : "overview",
        });
        if (hasChildren) {
          dispatch(
            expandSubagent2({
              conversationId: conversationId,
            })
          );
        }
      }, [
        logClickEvent,
        dispatch,
        activeConversationId,
        conversationId,
        resolvedSummary.subagentName,
        resolvedSummary.toolSummary,
        navigateToSubagent,
        store,
        hasChildren,
        isSidePanelPopover,
        isAuxPaneRedesignEnabled,
        isBrowserSubagentWebviewEnabled,
      ]);
    return (
      <div className="flex flex-col w-full">
        <div
          data-testid="subagent-node"
          data-cascade-id={conversationId}
          className={`flex flex-col rounded-lg overflow-hidden cursor-pointer group relative px-2 py-1.5 transition-colors w-full ${isActive ? "bg-secondary" : "hover:bg-sidebar-muted"}`}
          onClick={handleClick}
        >
          <div className="flex items-center justify-between w-full h-5 pr-1">
            <div className="flex items-center gap-1 min-w-0">
              <span
                className={`truncate transition-colors ${isActive ? "" : "text-secondary-foreground group-hover:text-foreground"}`}
              >
                {toolSummary}
              </span>
              {hasChildren && (
                <>
                  <span className="text-sm text-muted-foreground shrink-0 ml-0.5">
                    ({sortedChildTrajectoryIds.length}
                    {" subagent"}
                    {sortedChildTrajectoryIds.length === 1 ? "" : "s"})
                  </span>
                  <button
                    onClick={(event) => {
                      event.stopPropagation();
                      dispatch(
                        toggleSubagentExpanded2({
                          conversationId: conversationId,
                        })
                      );
                    }}
                    data-testid="subagent-expand"
                    data-cascade-id={conversationId}
                    aria-label={selector ? "Collapse subagents" : "Expand subagents"}
                    className="w-5 h-5 flex items-center justify-center rounded hover:bg-sidebar-muted transition-colors shrink-0"
                  >
                    <SymbolIcon
                      name={selector ? "keyboard_arrow_down" : "chevron_right"}
                      size={14}
                      className="text-secondary-foreground hover:text-foreground"
                    />
                  </button>
                </>
              )}
            </div>
            <div className="flex items-center gap-1">
              <div
                className={joinClassNames(
                  "flex items-center gap-1",
                  "can-hover:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-within:opacity-100 transition-opacity"
                )}
              >
                {isLoading && (
                  <>
                    <button
                      onClick={(event) => {
                        event.stopPropagation();
                        logClickEvent(analyticsEvents.STEP_REJECT, "subagent_stop_button");
                        stopSubagent(conversationId);
                      }}
                      data-testid="subagent-stop"
                      data-cascade-id={conversationId}
                      aria-label="Stop subagent"
                      data-tooltip-id={`stop-subagent-${conversationId}`}
                      className="w-5 h-5 flex items-center justify-center rounded hover:bg-sidebar-muted transition-colors"
                    >
                      <SymbolIcon
                        name="stop_circle"
                        size={14}
                        className="text-secondary-foreground hover:text-foreground"
                      />
                    </button>
                    <CompactTooltipBaseUi
                      id={`stop-subagent-${conversationId}`}
                      content="Stop Subagent"
                      place="left"
                    />
                  </>
                )}
              </div>
              <AgentStatusIcon
                isPendingUserInteraction={resolvedSummary.needsAttention || false}
                toolName={resolvedSummary.firstWaitingStep?.metadata?.toolCall?.name}
                isLoading={isLoading}
                isUnread={false}
                idleFallback={
                  resolvedSummary.killed ? (
                    <SymbolIcon name="block" size={16} className="shrink-0 opacity-50" />
                  ) : (
                    <SymbolIcon name="check_circle" size={16} className="shrink-0 opacity-50" />
                  )
                }
              />
            </div>
          </div>
          {resolvedSummary.subtitle && (
            <div>
              <span className="text-sm text-muted-foreground truncate block">
                {resolvedSummary.subtitle}
              </span>
            </div>
          )}
        </div>
        {resolvedSummary.needsAttention && (
          <div className="flex flex-col gap-0.5 mt-0.5 mb-1 ml-6 bg-yellow-500/5 border border-yellow-500/10 p-2 rounded-lg">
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
        {hasChildren && selector && (
          <div className="flex flex-col gap-px mt-0.5 border-l border-solid border-sidebar-border ml-4 pl-2">
            {(showAllChildren || sortedChildTrajectoryIds.length <= 8
              ? sortedChildTrajectoryIds
              : selectVisibleSubagentIds(
                  sortedChildTrajectoryIds,
                  8,
                  activeSubagentIds,
                  activeConversationId
                )
            ).map((conversationId) => (
              <SidebarSubagentNode
                key={conversationId}
                conversationId={conversationId}
                activeConversationId={activeConversationId}
                logClickEvent={logClickEvent}
                dispatch={dispatch}
                navigateToSubagent={navigateToSubagent}
                handleCascadeUserInteraction={handleCascadeUserInteraction}
                stopSubagent={stopSubagent}
                isSidePanelPopover={isSidePanelPopover}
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
  SubagentsSection = ({
    collapsible: collapsible,
    showCountBadge: showCountBadge,
    cascadeId: cascadeId,
  }) => {
    var activeCascadeId = useActiveCascadeId(),
      logClickEvent = useLogClickEvent(),
      dispatch = useDispatch(),
      navigateToSubagent = useOpenConversationFromSource(),
      {
        handleCascadeUserInteraction: handleCascadeUserInteraction,
        forceStopCascadeTree: forceStopCascadeTree,
      } = useAgentServiceContext(),
      stopSubagent = useCancelCascade(),
      isSidePanelPopover = useIsSidePanelPopover(),
      sortedChildTrajectoryIds = useSortedChildTrajectoryIds(cascadeId),
      anyCascadeRunning = useAnyCascadeRunning(sortedChildTrajectoryIds),
      activeSubagentIds = useActiveSubagentIds(sortedChildTrajectoryIds),
      actions = React.useMemo(
        () =>
          cascadeId && anyCascadeRunning
            ? [
                {
                  icon: "stop_circle",
                  tooltip: "Stop All Subagents",
                  onClick: () => {
                    forceStopCascadeTree({
                      conversationId: cascadeId,
                    });
                  },
                },
              ]
            : [],
        [cascadeId, anyCascadeRunning, forceStopCascadeTree]
      );
    return cascadeId ? (
      <SidebarSection
        title="Subagents"
        count={sortedChildTrajectoryIds.length}
        collapsible={collapsible}
        showCountBadge={showCountBadge}
        actions={actions}
      >
        {(visibleCount) => (
          <div className="flex flex-col gap-px">
            {sortedChildTrajectoryIds.length === 0 && (
              <EmptyListMessage>No subagents</EmptyListMessage>
            )}
            {selectVisibleSubagentIds(
              sortedChildTrajectoryIds,
              visibleCount,
              activeSubagentIds,
              activeCascadeId
            ).map((conversationId) => (
              <SidebarSubagentNode
                key={conversationId}
                conversationId={conversationId}
                activeConversationId={activeCascadeId ?? ""}
                logClickEvent={logClickEvent}
                dispatch={dispatch}
                navigateToSubagent={navigateToSubagent}
                handleCascadeUserInteraction={handleCascadeUserInteraction}
                stopSubagent={stopSubagent}
                isSidePanelPopover={isSidePanelPopover}
              />
            ))}
          </div>
        )}
      </SidebarSection>
    ) : (
      <SidebarSection
        title="Subagents"
        count={0}
        collapsible={collapsible}
        showCountBadge={showCountBadge}
      >
        <EmptyListMessage>No subagents</EmptyListMessage>
      </SidebarSection>
    );
  };
  TerminalsSection = ({
    collapsible: collapsible,
    showCountBadge: showCountBadge,
    cascadeId: cascadeId,
  }) => {
    var projectId = useCurrentProjectId(),
      terminalFeatureConfig = useTerminalFeatureConfig(cascadeId),
      conversationTerminals = useConversationTerminals(cascadeId),
      terminals = React.useMemo(
        () =>
          conversationTerminals.map((item) => ({
            id: item.terminalId,
            title: item.title || "bash",
            pid: item.pid,
          })),
        [conversationTerminals]
      ),
      scopedOpenAuxTab = useScopedOpenAuxTab(
        cascadeId && projectId
          ? createPanelScope({
              cascadeId: cascadeId,
              projectId: projectId,
            })
          : undefined,
        "terminals_section"
      ),
      handleOpenTerminal = React.useCallback(
        (activeTerminalUuid) => {
          if (scopedOpenAuxTab && cascadeId) {
            scopedOpenAuxTab(
              {
                type: "terminal",
                terminal: {
                  conversationId: cascadeId,
                  activeTerminalUuid: activeTerminalUuid,
                },
              },
              "terminal"
            );
          }
        },
        [scopedOpenAuxTab, cascadeId]
      );
    return terminalFeatureConfig ? (
      <SidebarSection
        title="Terminals"
        count={terminals.length}
        collapsible={collapsible}
        showCountBadge={showCountBadge}
      >
        {() => (
          <div className="flex flex-col w-full py-1">
            {terminals.length === 0 ? (
              <EmptyListMessage>No active terminals</EmptyListMessage>
            ) : (
              terminals.map((item) => (
                <div
                  key={item.id}
                  data-testid={`overview-terminal-${item.id}`}
                  onClick={() => {
                    handleOpenTerminal(item.id);
                  }}
                  className="flex w-full items-center justify-between gap-1.5 px-2 py-1 min-w-0 cursor-pointer rounded-md group text-secondary-foreground hover:bg-muted hover:text-foreground"
                >
                  <div className="flex items-center gap-1.5 flex-1 min-w-0">
                    <TerminalSquareIcon
                      width={20}
                      height={20}
                      style={{
                        minWidth: 20,
                        minHeight: 20,
                      }}
                      className="shrink-0 opacity-70 group-hover:opacity-100 transition-opacity ml-[-2px]"
                    />
                    <span className="truncate flex-1 min-w-0 transition-colors" title={item.title}>
                      {item.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 shrink-0 z-10">
                    {item.pid && (
                      <span className="text-[10px] opacity-50 font-mono px-1">
                        {"PID "}
                        {item.pid}
                      </span>
                    )}
                    <button
                      onClick={(event) => {
                        event.stopPropagation();
                        handleOpenTerminal(item.id);
                      }}
                      aria-label="Open Terminal"
                      data-tooltip-id={`open-terminal-${item.id}`}
                      className="opacity-0 group-hover:opacity-50 group-focus-within:opacity-50 focus-within:opacity-50 hover:!opacity-100 focus:!opacity-100 transition-opacity p-0.5 rounded text-secondary-foreground"
                    >
                      <SymbolIcon name="open_in_new" size={14} />
                    </button>
                    <CompactTooltipBaseUi
                      id={`open-terminal-${item.id}`}
                      content="Open Terminal"
                      place="top"
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </SidebarSection>
    ) : null;
  };
  UploadsSection = ({
    collapsible: collapsible,
    showCountBadge: showCountBadge,
    cascadeId: cascadeId,
  }) => {
    var agentStateProvider = useAgentStateProvider(cascadeId),
      observableSelector = useObservableSelector(agentStateProvider, artifactSnapshotsSelector),
      reviewState = useSelector(selectArtifactComments),
      artifacts = React.useMemo(() => {
        if (observableSelector)
          return [...observableSelector]
            .filter((item) => isUserUploadedArtifactUri(item.artifactAbsoluteUri))
            .sort(
              (artifactA, artifactB) =>
                (artifactB.lastEdited ? timestampDate(artifactB.lastEdited).getTime() : 0) -
                (artifactA.lastEdited ? timestampDate(artifactA.lastEdited).getTime() : 0)
            );
      }, [observableSelector]);
    return cascadeId ? (
      <SidebarSection
        title="Uploads"
        count={artifacts?.length ?? 0}
        collapsible={collapsible}
        showCountBadge={showCountBadge}
      >
        {(visibleCount) => (
          <ArtifactSidebarList
            artifacts={artifacts}
            reviewState={reviewState}
            visibleCount={visibleCount}
            emptyText="No uploads"
          />
        )}
      </SidebarSection>
    ) : null;
  };
  OverviewPanelContent = ({ cascadeId: cascadeId }) => (
    <OverviewScrollContainer>
      <SubagentsSection collapsible showCountBadge cascadeId={cascadeId} />
      <ChangedFilesSection collapsible showCountBadge cascadeId={cascadeId} />
      <DocumentsSection collapsible showCountBadge cascadeId={cascadeId} />
      <SidebarArtifactsSection collapsible showCountBadge cascadeId={cascadeId} />
      <UploadsSection collapsible showCountBadge cascadeId={cascadeId} />
      <BackgroundTasksSection collapsible showCountBadge cascadeId={cascadeId} />
      <TerminalsSection collapsible showCountBadge cascadeId={cascadeId} />
      <SidebarAccumulatedSections collapsible showCountBadge cascadeId={cascadeId} />
    </OverviewScrollContainer>
  );
  BackgroundTaskCommandHeader = ({ command: command }) => {
    var tokenizationService = useTokenizationState(),
      [expandedCommand, setExpandedCommand] = React.useState(null),
      isExpanded = expandedCommand === command,
      {
        scrollRef: scrollRef,
        scrollElement: scrollElement,
        overflow: overflow,
        hasOverflow: hasOverflow,
        onScroll: onScroll,
      } = useScrollOverflow(),
      { copied: copied, copy: copy } = useCopyToClipboard(),
      id = React.useId(),
      id2 = React.useId(),
      id3 = React.useId(),
      copyLabel = copied ? "Copied!" : "Copy command",
      expandToggleLabel = isExpanded ? "Collapse command" : "Show full command",
      showExpandToggle = isExpanded || hasOverflow;
    return (
      <div className="flex shrink-0 items-start gap-1 border-b border-border py-2 pl-3 pr-2">
        <pre
          key={command}
          id={id}
          ref={scrollRef}
          onScroll={onScroll}
          data-testid="background-task-command"
          className="min-w-0 flex-1 whitespace-pre-wrap break-words font-mono"
          style={{
            maxHeight: isExpanded ? "40vh" : "3lh",
            overflowY: isExpanded ? "auto" : "hidden",
            maskImage: getScrollOverflowMaskImage(isExpanded, overflow),
          }}
        >
          <HighlightedCommandLine commandLine={command} tokenizationService={tokenizationService} />
        </pre>
        <div className="flex shrink-0 items-center">
          <button
            type="button"
            aria-label={copyLabel}
            data-tooltip-id={id2}
            data-testid="background-task-command-copy"
            className="flex cursor-pointer items-center justify-center rounded-md p-1 text-secondary-foreground hover:text-foreground hover:bg-secondary"
            onClick={() => {
              copy(command);
            }}
          >
            <SymbolIcon name={copied ? "check" : "content_copy"} className="h-4 w-4" />
          </button>
          <CompactTooltipBaseUi id={id2} place="top">
            {copyLabel}
          </CompactTooltipBaseUi>
          {showExpandToggle && (
            <>
              <button
                type="button"
                aria-label={expandToggleLabel}
                aria-expanded={isExpanded}
                aria-controls={id}
                data-tooltip-id={id3}
                data-testid="background-task-command-expand-toggle"
                className="flex cursor-pointer items-center justify-center rounded-md p-1 text-secondary-foreground hover:text-foreground hover:bg-secondary"
                onClick={() => {
                  if (isExpanded && scrollElement) {
                    scrollElement.scrollTop = 0;
                  }
                  setExpandedCommand(isExpanded ? null : command);
                }}
              >
                <SymbolIcon name={isExpanded ? "unfold_less" : "unfold_more"} className="h-4 w-4" />
              </button>
              <CompactTooltipBaseUi id={id3} place="top">
                {expandToggleLabel}
              </CompactTooltipBaseUi>
            </>
          )}
        </div>
      </div>
    );
  };
  VirtualizedLogViewer = ({
    fileUri: fileUri,
    scrollRef: scrollRef,
    onScroll: onScroll,
    maskImage: maskImage,
  }) => {
    var fileContents = useFileContents(fileUri),
      logText = React.useMemo(() => extractTextFileContents(fileContents), [fileContents]),
      lines = React.useMemo(() => (logText ? logText.split("\n") : []), [logText]),
      selectionAreaRef = React.useRef(null),
      [scrollElement, setScrollElement] = React.useState(null),
      ref = React.useCallback(
        (current) => {
          setScrollElement(current);
          if (selectionAreaRef) {
            selectionAreaRef.current = current;
          }
          if (typeof scrollRef === "function") {
            scrollRef(current);
          } else {
            if (scrollRef) {
              scrollRef.current = current;
            }
          }
        },
        [scrollRef]
      ),
      { selection: selection, clearSelection: clearSelection } = useTextSelection(selectionAreaRef),
      {
        scope: scope,
        pendingComments: pendingComments,
        commentsByLine: commentsByLine,
        commentsByEndLine: commentsByEndLine,
        activeDraftSelection: activeDraftSelection,
        activeDraftLine: activeDraftLine,
        handleStartComment: handleStartComment,
        handleCancelComment: handleCancelComment,
        handleSubmitComment: handleSubmitComment,
        handleEditComment: handleEditComment,
        handleDeleteComment: handleDeleteComment,
        activeCommentTarget: activeCommentTarget,
        handleActiveCommentTargetFocused: handleActiveCommentTargetFocused,
      } = useFileReviewComments(fileUri),
      rows = React.useMemo(() => {
        var entries = [];
        lines.forEach((text, lineNumber) => {
          lineNumber += 1;
          entries.push({
            type: "log_line",
            lineNumber: lineNumber,
            text: text,
            key: `line:${lineNumber}`,
          });
          if (activeDraftLine === lineNumber) {
            entries.push({
              type: "comment_box",
              lineNumber: lineNumber,
              key: `draft:${lineNumber}`,
            });
          }
          if ((text = commentsByEndLine[lineNumber]) && text.length > 0) {
            entries.push({
              type: "comment_thread",
              lineNumber: lineNumber,
              comments: text,
              key: `comments:${lineNumber}`,
            });
          }
        });
        return entries;
      }, [lines, activeDraftLine, commentsByEndLine]),
      ref2 = React.useRef(true),
      virtualizer = useVirtualizer({
        count: rows.length,
        getScrollElement: () => scrollElement,
        estimateSize: React.useCallback(
          (index) => {
            index = rows[index];
            return index?.type === "comment_box"
              ? 120
              : index?.type === "comment_thread"
                ? 80 * index.comments.length
                : 20;
          },
          [rows]
        ),
        getItemKey: React.useCallback((index) => rows[index]?.key ?? index, [rows]),
        overscan: 20,
        useFlushSync: false,
      }),
      hasSelectionOrDraft = !!selection || activeDraftLine !== null,
      lengthRef = React.useRef(0);
    React.useLayoutEffect(() => {
      if (scrollElement && rows.length !== 0) {
        var hasNewLines = lines.length > lengthRef.current;
        lengthRef.current = lines.length;
        if (hasNewLines) {
          if (hasSelectionOrDraft) {
            ref2.current = false;
          } else {
            if (ref2.current) {
              virtualizer.scrollToIndex(rows.length - 1, {
                align: "end",
              });
            }
          }
        }
      }
    }, [lines.length, rows.length, virtualizer, scrollElement, hasSelectionOrDraft]);
    var [visible, setVisible] = React.useState(false),
      handleScroll = React.useCallback(
        (event) => {
          var distanceFromBottom = event.currentTarget;
          distanceFromBottom =
            distanceFromBottom.scrollHeight -
            distanceFromBottom.clientHeight -
            distanceFromBottom.scrollTop;
          setVisible(distanceFromBottom > 100);
          ref2.current = distanceFromBottom <= 50;
          if (onScroll) {
            onScroll(event);
          }
        },
        [onScroll]
      ),
      handleClick = React.useCallback(() => {
        ref2.current = true;
        if (selectionAreaRef.current) {
          selectionAreaRef.current.scrollTo({
            top: selectionAreaRef.current.scrollHeight,
            behavior: "auto",
          });
        }
      }, []);
    if (!logText && fileContents?.type === "exists")
      return <div className="p-3 text-muted-foreground">Empty log</div>;
    var virtualItems = virtualizer.getVirtualItems();
    return (
      <div className="relative w-full h-full">
        <div
          ref={ref}
          onScroll={handleScroll}
          className="w-full h-full overflow-y-auto"
          style={{
            contain: "strict",
            maskImage: maskImage,
          }}
        >
          <div
            style={{
              height: `${virtualizer.getTotalSize()}px`,
              width: "100%",
              position: "relative",
            }}
          >
            {virtualItems.map((item) => {
              var row = rows[item.index];
              return row ? (
                <div
                  key={item.key}
                  ref={virtualizer.measureElement}
                  data-index={item.index}
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    transform: `translateY(${item.start}px)`,
                  }}
                  className="pr-2"
                >
                  {row.type === "log_line" && (
                    <div
                      data-file-uri={fileUri}
                      data-line-number={row.lineNumber}
                      data-line-start={row.lineNumber}
                      data-line-end={row.lineNumber}
                      className="flex font-mono text-sm leading-5 hover:bg-muted/30"
                    >
                      <span className="text-muted-foreground select-none pr-4 text-right w-12 shrink-0">
                        {row.lineNumber}
                      </span>
                      <span
                        className={joinClassNames(
                          "whitespace-pre-wrap break-all flex-grow",
                          commentsByLine[row.lineNumber] && "bg-comment-highlight text-foreground"
                        )}
                      >
                        {row.text || " "}
                      </span>
                    </div>
                  )}
                  {row.type === "comment_box" && (
                    <div
                      data-testid="comment-box-row"
                      data-file-uri={fileUri}
                      data-line-number={row.lineNumber}
                      className="p-2 pl-0 bg-background flex w-full"
                    >
                      <InlineCommentSpacer lineNumberWidth="3rem" marginClass="mr-4">
                        <CommentBox
                          key={scope}
                          layout="inline"
                          onCancel={handleCancelComment}
                          onSubmit={handleSubmitComment}
                          fileUri={fileUri}
                          positioningMetadata={{
                            surface: "file",
                            selectionContext: activeDraftSelection?.context,
                          }}
                        />
                      </InlineCommentSpacer>
                    </div>
                  )}
                  {row.type === "comment_thread" && (
                    <div
                      data-testid="comment-thread-row"
                      data-file-uri={fileUri}
                      data-line-number={row.lineNumber}
                      className="p-2 pl-0 bg-muted/20 flex flex-col gap-2"
                    >
                      <InlineCommentSpacer lineNumberWidth="3rem" marginClass="mr-4">
                        {row.comments.map((comment) => (
                          <PendingCommentItem
                            key={comment.id}
                            commentId={comment.id}
                            layout="inline"
                            pendingComments={pendingComments}
                            editComment={handleEditComment}
                            removeComment={handleDeleteComment}
                            activeCommentTarget={activeCommentTarget}
                            onActiveCommentTargetFocused={handleActiveCommentTargetFocused}
                            fileUri={fileUri}
                          />
                        ))}
                      </InlineCommentSpacer>
                    </div>
                  )}
                </div>
              ) : null;
            })}
          </div>
        </div>
        <div data-find-ignore="true">
          <SelectionPopup
            handleStartComment={handleStartComment}
            selectionAreaRef={selectionAreaRef}
            selection={selection}
            clearSelection={clearSelection}
            fileUri={fileUri}
          />
        </div>
        <ScrollToBottomButton visible={visible} onClick={handleClick} />
      </div>
    );
  };
  BackgroundTaskOutputView = ({
    cascadeId: cascadeId,
    taskId: taskId,
    overrideCommandText: overrideCommandText,
    overrideLogUri: overrideLogUri,
  }) => {
    cascadeId = useAgentStateProvider(cascadeId);
    var cascadeIdRef = React.useMemo(
      () => ({
        selector: (agentState) => findBackgroundTaskById(agentState, taskId),
        equalityFn: equalityFn,
      }),
      [taskId]
    );
    cascadeId = useObservableSelector(cascadeId, cascadeIdRef);
    cascadeIdRef = React.useRef(cascadeId);
    if (cascadeId) {
      cascadeIdRef.current = cascadeId;
    }
    cascadeId = cascadeId || cascadeIdRef.current;
    overrideLogUri = overrideLogUri || cascadeId?.taskSnapshot?.logUri;
    overrideCommandText = overrideCommandText || cascadeId?.taskSnapshot?.description;
    var { scrollRef: scrollRef, overflow: overflow, onScroll: onScroll } = useScrollOverflow();
    return overrideLogUri ? (
      <div className="flex flex-col h-full w-full">
        {overrideCommandText && <BackgroundTaskCommandHeader command={overrideCommandText} />}
        <div className="flex-grow relative">
          {overrideLogUri && (
            <VirtualizedLogViewer
              fileUri={overrideLogUri}
              scrollRef={scrollRef}
              onScroll={onScroll}
              maskImage={
                overflow.top && overflow.bottom
                  ? "linear-gradient(to bottom, transparent, black 5%, black 90%, transparent)"
                  : overflow.top
                    ? "linear-gradient(to bottom, transparent, black 5%)"
                    : overflow.bottom
                      ? "linear-gradient(to bottom, black 90%, transparent)"
                      : undefined
              }
            />
          )}
        </div>
      </div>
    ) : (
      <div className="flex items-center justify-center w-full h-full text-secondary-foreground">
        Task not found
      </div>
    );
  };
  ProgressUpdatesTimeline = ({ items: items }) => (
    <ProgressUpdatesContext.Provider value>
      <div data-testid="progress-updates-timeline" className="py-1 flex flex-col gap-2.5">
        {items.map((item) => (
          <div key={item.key} className="px-2">
            <MemoizedCascadeStepItem step={item.step} debugMode={item.debugMode} />
          </div>
        ))}
      </div>
    </ProgressUpdatesContext.Provider>
  );
  ProgressUpdatesCollapsible = ({ headerText: headerText, items: items }) => (
    <CollapsibleSection2
      trigger={<span className="text-muted-foreground">{headerText}</span>}
      aria-label={headerText}
      dataTestId="progress-updates-collapsible"
      defaultExpanded={false}
      maxHeight={320}
      onToggle={() => {}}
    >
      <ProgressUpdatesTimeline items={items} />
    </CollapsibleSection2>
  );
  STEP_PLAN_STATUS_LABELS = {
    pending: "Not started",
    in_progress: "In progress",
    done: "Done",
    skipped: "Skipped",
    failed: "Failed",
  };
  StepPlanStatusIcon = ({ status: status, isRunning: isRunning }) => {
    switch (status) {
      case "done":
        return (
          <span className="flex size-4 shrink-0 items-center justify-center" aria-hidden="true">
            <SymbolIcon name="check_circle" size={16} className="text-secondary-foreground" />
          </span>
        );
      case "failed":
        return (
          <span className="flex size-4 shrink-0 items-center justify-center" aria-hidden="true">
            <SymbolIcon name="error" size={16} className="text-error" />
          </span>
        );
      case "in_progress":
        return (
          <span className="flex size-4 shrink-0 items-center justify-center" aria-hidden="true">
            {isRunning ? (
              <AgentStatusSpinner size={16} className="shrink-0 opacity-70" />
            ) : (
              <SymbolIcon name="pause" size={14} className="text-muted-foreground" />
            )}
          </span>
        );
      default:
        return (
          <span className="flex size-4 shrink-0 items-center justify-center" aria-hidden="true">
            <SymbolIcon
              name="circle"
              size={16}
              className={
                status === "skipped" ? "text-muted-foreground opacity-60" : "text-muted-foreground"
              }
            />
          </span>
        );
    }
  };
  StepPlanItem = ({ item: item }) => (
    <li
      data-testid="step-plan-item"
      data-status={item.status}
      className="flex min-w-0 items-center gap-3"
    >
      <StepPlanStatusIcon status={item.status} isRunning={item.isRunning} />
      <span
        className={joinClassNames(
          "min-w-0 truncate text-base",
          item.status === "in_progress" && "text-foreground",
          item.status === "pending" && "text-foreground",
          item.status === "failed" && "text-foreground",
          item.status === "done" && "text-muted-foreground",
          item.status === "skipped" && "text-muted-foreground line-through"
        )}
        title={item.title}
      >
        {item.title}
      </span>
      <ScreenReaderOnly>{STEP_PLAN_STATUS_LABELS[item.status]}</ScreenReaderOnly>
    </li>
  );
  StepPlanCard = ({ node: node }) => {
    var { done: done, total: total } = countStepPlanItems(node);
    return (
      <div data-testid="step-plan" className="my-1.5 rounded-xl border border-border px-4 py-3">
        <ol
          aria-label={`Plan, ${done} of ${total} steps done`}
          className="m-0 flex list-none flex-col gap-2.5 p-0"
        >
          {node.items.map((item) => (
            <StepPlanItem key={item.key} item={item} />
          ))}
        </ol>
      </div>
    );
  };
  StepPlanProgressRing = ({ done: done, total: total }) => {
    var circumference = 2 * Math.PI * 4.5;
    done = total > 0 ? done / total : 0;
    return (
      <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden="true" className="shrink-0">
        <circle
          cx="7"
          cy="7"
          r={4.5}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.25"
          strokeWidth="2"
        />
        <circle
          cx="7"
          cy="7"
          r={4.5}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={`${done * circumference} ${circumference}`}
          transform="rotate(-90 7 7)"
        />
      </svg>
    );
  };
  StepPlanChip = ({ node: node, expanded: expanded, onToggle: onToggle }) => {
    var { done: done, total: total, skipped: skipped, failed: failed } = countStepPlanItems(node);
    node = [
      total > 0 ? `${done}/${total} steps` : "",
      failed > 0 ? `${failed} failed` : "",
      skipped > 0 ? `${skipped} skipped` : "",
    ]
      .filter(Boolean)
      .join(" \u00b7 ");
    return (
      <PillButton
        data-testid="step-plan-chip"
        aria-expanded={expanded}
        aria-label={`${node}. ${expanded ? "Hide" : "Show"} plan`}
        onClick={onToggle}
        className={joinClassNames(
          "-ml-1.5 min-h-8 shrink-0 gap-1.5! rounded-lg! pl-1! pr-1.5! text-base font-normal! tabular-nums",
          expanded
            ? "text-secondary-foreground"
            : "text-muted-foreground hover:text-secondary-foreground"
        )}
      >
        <StepPlanProgressRing done={done} total={total} />
        <span>{node}</span>
      </PillButton>
    );
  };
  ToolGroupElapsedTimer = ({ startedAtMs: startedAtMs }) => {
    var [now, setNow] = React.useState(() => Date.now());
    useInterval(() => setNow(Date.now()), 1e3);
    return (
      <span
        data-testid="tool-group-elapsed"
        data-screenshot-volatile
        className="shrink-0 pl-1.5 text-muted-foreground tabular-nums"
      >
        {formatElapsedDuration2(now - startedAtMs)}
      </span>
    );
  };
  StepStatusLabel = ({
    label: label,
    lastStepIndex: lastStepIndex,
    shimmer = false,
    animate = true,
  }) => (
    <ShimmerText active={shimmer} className="text-muted-foreground truncate min-w-0" title={label}>
      <StepTextTransitionProvider stepIndex={lastStepIndex} animate={animate}>
        <TransitionText className="text-muted-foreground" text={label} />
      </StepTextTransitionProvider>
    </ShimmerText>
  );
  ToolGroupCollapsible = ({
    steps: steps,
    debugMode: debugMode,
    isActive: isActive,
    isRunning: isRunning,
    focus: focus,
  }) => {
    var {
        artifactsDir: artifactsDir,
        getStepRendererConfig: getStepRendererConfig,
        loadingStateTextOverride: loadingStateTextOverride,
      } = useCortexStepHandler(),
      ref = React.useRef(isRunning),
      lastStepIndex = getSourceStepIndex(steps.at(-1)?.metadata),
      startedAtMs = React.useMemo(() => {
        if (isRunning)
          return timestampToMillis(
            steps.find((item) => item.metadata?.createdAt)?.metadata?.createdAt
          );
      }, [steps, isRunning]),
      label = React.useMemo(
        () =>
          formatToolStepsSummary({
            steps: steps,
            isRunning: isRunning,
            artifactsDir: artifactsDir,
            focus: focus,
          }),
        [steps, isRunning, artifactsDir, focus]
      );
    React.useEffect(() => {
      if (ref.current && !isRunning) {
        announceToScreenReader(label);
      }
      ref.current = isRunning;
    }, [isRunning, label]);
    if (steps.length === 0) return null;
    var hasWaitingStep = steps.some((item) => item.status === cortexPb.CortexStepStatus.WAITING);
    return (
      <CollapsibleSection2
        trigger={(isExpanded) => (
          <>
            <StepStatusLabel
              label={label}
              lastStepIndex={lastStepIndex}
              shimmer={isRunning && !hasWaitingStep && !isExpanded}
              animate={!isExpanded}
            />
            {isRunning && startedAtMs !== undefined && (
              <ToolGroupElapsedTimer startedAtMs={startedAtMs} />
            )}
          </>
        )}
        aria-label={label}
        dataTestId="tool-group-collapsible"
        isActive={isActive}
        onToggle={() => {}}
        maxHeight={500}
        autoScroll
        smoothScroll={false}
      >
        <div className="flex flex-col gap-0.5">
          {steps.map((step, index) => {
            var sourceStepIndex = getSourceStepIndex(step.metadata);
            return (
              <MemoizedCascadeStepItem
                key={sourceStepIndex >= 0 ? sourceStepIndex : `step-${index}`}
                step={step}
                debugMode={debugMode}
              />
            );
          })}
          {isRunning && !hasWaitingStep && (
            <AgentLoadingIndicator
              isRunning={isRunning}
              steps={steps}
              className="pl-2"
              getStepRendererConfig={getStepRendererConfig}
              loadingStateTextOverride={loadingStateTextOverride}
              focus={focus}
            />
          )}
        </div>
      </CollapsibleSection2>
    );
  };
  EphemeralToolStatus = ({ group: group }) => {
    var executionStatusText = useExecutionStatusText(),
      { artifactsDir: artifactsDir } = useCortexStepHandler(),
      lastStepIndex = useAgentConversationId(),
      isWaitingForApproval = !!useFirstWaitingPermissionSubagent(lastStepIndex);
    lastStepIndex = getSourceStepIndex(group.steps.at(-1)?.metadata);
    group = (isWaitingForApproval = isWaitingForApproval && !executionStatusText)
      ? "Waiting for your approval"
      : group.isSubagent
        ? group.focus || "Working"
        : formatToolStepsSummary({
            steps: group.steps,
            isRunning: true,
            artifactsDir: artifactsDir,
            focus: group.focus,
          });
    return (
      <div
        data-testid="ephemeral-tool-status"
        className="flex items-center gap-1 w-full text-left px-2 min-h-8 py-1 rounded-lg tabular-nums select-none"
      >
        <StepStatusLabel
          label={executionStatusText || group}
          lastStepIndex={lastStepIndex}
          shimmer={!isWaitingForApproval}
        />
      </div>
    );
  };
  StepGroupList = ({ node: node }) => {
    var ephemeralToolCalls =
      useFeatureManager().get("conversationView")?.ephemeralToolCalls ?? false;
    return node.groups.length === 0 ? null : (
      <div
        data-step-rows
        className={joinClassNames("flex flex-col", ephemeralToolCalls ? "gap-3" : "gap-0.5")}
      >
        {node.groups.map((group) => {
          switch (group.type) {
            case "thinkingIndicator":
              return (
                <ThinkingProcessSection
                  key={group.key}
                  thinking={group.thinking}
                  thinkingDuration={group.thinkingDuration}
                  metadata={group.metadata}
                  status={group.status}
                  stepHasNonThinkingContent={group.stepHasNonThinkingContent}
                />
              );
            case "step":
              return (
                <MemoizedCascadeStepItem
                  key={group.key}
                  step={group.step}
                  debugMode={group.debugMode}
                />
              );
            case "toolGroupCollapsible":
              return (
                <ToolGroupCollapsible
                  key={group.key}
                  steps={group.steps}
                  debugMode={group.debugMode}
                  isActive={group.isActive}
                  isRunning={group.isRunning}
                  focus={group.focus}
                />
              );
            case "ephemeralToolStatus":
              return <EphemeralToolStatus key={group.key} group={group} />;
            case "stepPlan":
              return <StepPlanCard key={group.key} node={group} />;
            case "progressUpdatesCollapsible":
              return (
                <ProgressUpdatesCollapsible
                  key={group.key}
                  headerText={group.headerText}
                  items={group.items}
                />
              );
            default:
              return null;
          }
        })}
      </div>
    );
  };
  WorkedForCollapsible = ({
    headerText: headerText,
    children: children,
    isActive: isActive,
    triggerVisible: triggerVisible,
    defaultExpanded: defaultExpanded,
    onCollapseComplete: onCollapseComplete,
    trailing: trailing,
    belowTrigger: belowTrigger,
  }) => (
    <CollapsibleSection2
      trigger={<span className="text-muted-foreground truncate min-w-0">{headerText}</span>}
      dataTestId="worked-for-collapsible"
      defaultExpanded={defaultExpanded}
      isActive={isActive}
      triggerVisible={triggerVisible}
      onToggle={() => {}}
      onCollapseComplete={onCollapseComplete}
      trailing={trailing}
      belowTrigger={belowTrigger}
    >
      {children}
    </CollapsibleSection2>
  );
  VALID_PLAN_STEP_STATUSES = new Set(["pending", "in_progress", "done", "skipped", "failed"]);
  CHECKBOX_TO_STEP_STATUS = {
    " ": "pending",
    ">": "in_progress",
    x: "done",
    X: "done",
    "-": "skipped",
    "!": "failed",
  };
  STEP_PLAN_CHECKBOX_REGEX = /^\s*[-*]\s+\[([ >xX\-!])\]\s+(.+?)\s*$/;
  MARKDOWN_ATX_HEADING_REGEX = /^#{1,6}\s+\S/m;
  MARKDOWN_CODE_FENCE_REGEX = /^```/m;
  MARKDOWN_TABLE_REGEX = /^\s*\|?[^\n|]+\|[^\n]+\n\s*\|?\s*:?-+:?\s*(?:\|\s*:?-+:?\s*)+\|?[ \t]*$/m;
  MARKDOWN_LIST_ITEM_REGEX = /^\s*(?:[-*+]|\d+\.)\s+\S/gm;
  PARAGRAPH_BREAK_REGEX = /\n[ \t]*\n/;
  ExecutionSegmentView = ({
    segment: segment,
    isRunning: isRunning,
    isLastContainer: isLastContainer,
    debugMode: debugMode,
    getStepRendererConfig: getStepRendererConfig,
    currentExecutionId: currentExecutionId,
    ephemeralProgressTextMode: ephemeralProgressTextMode,
    hasWaitingUserMessage: hasWaitingUserMessage,
    planSteps: planSteps,
  }) => {
    var { artifactsDir: artifactsDir, verboseAgentChat = false } = useCortexStepHandler(),
      trailing = useFeatureManager().get("conversationView"),
      ephemeralToolCalls = trailing?.ephemeralToolCalls ?? false,
      ephemeralProgressTextMode2 =
        ephemeralProgressTextMode ??
        (ephemeralToolCalls ? (trailing?.ephemeralProgressTextMode ?? "none") : "none"),
      showBrowserSubagents = useShowBrowserSubagents();
    ephemeralProgressTextMode = getSegmentExecutionId(segment);
    trailing =
      !segment.isLatest ||
      !isLastContainer ||
      !isRunning ||
      ephemeralProgressTextMode !== currentExecutionId;
    var ref = React.useRef(false),
      belowTrigger = React.useRef(ephemeralProgressTextMode);
    if (trailing) {
      ref.current = true;
    } else {
      if (ephemeralProgressTextMode !== belowTrigger.current) {
        ref.current = false;
        belowTrigger.current = ephemeralProgressTextMode;
      }
    }
    ephemeralProgressTextMode = React.useMemo(
      () =>
        buildTurnSegmentLayout({
          segment: segment,
          isRunning: isRunning,
          isLastTurn: isLastContainer,
          debugMode: debugMode,
          getStepRendererConfig: getStepRendererConfig,
          currentExecutionId: currentExecutionId,
          hasBeenCollapsed: ref.current,
          verboseAgentChat: verboseAgentChat,
          ephemeralToolCalls: ephemeralToolCalls,
          ephemeralProgressTextMode: ephemeralProgressTextMode2,
          showBrowserSubagents: showBrowserSubagents,
          hasWaitingUserMessage: hasWaitingUserMessage,
          artifactsDir: artifactsDir,
          planSteps: planSteps,
        }),
      [
        segment,
        isRunning,
        isLastContainer,
        debugMode,
        getStepRendererConfig,
        currentExecutionId,
        verboseAgentChat,
        ephemeralToolCalls,
        ephemeralProgressTextMode2,
        showBrowserSubagents,
        hasWaitingUserMessage,
        artifactsDir,
        planSteps,
      ]
    );
    var [expanded, setExpanded] = React.useState(false);
    trailing = ephemeralProgressTextMode.planCard ? (
      <StepPlanChip
        node={ephemeralProgressTextMode.planCard}
        expanded={expanded}
        onToggle={() => setExpanded((prev) => !prev)}
      />
    ) : undefined;
    belowTrigger =
      ephemeralProgressTextMode.planCard && expanded ? (
        <StepPlanCard node={ephemeralProgressTextMode.planCard} />
      ) : undefined;
    return (
      <>
        {ephemeralProgressTextMode.leadingSteps.map((leadingStep) => (
          <MemoizedCascadeStepItem
            key={leadingStep.key}
            step={leadingStep.step}
            debugMode={leadingStep.debugMode}
          />
        ))}
        {ephemeralProgressTextMode.body.type === "collapsible" ? (
          <WorkedForCollapsible
            headerText={ephemeralProgressTextMode.body.headerText}
            isActive={ephemeralProgressTextMode.body.isActive}
            triggerVisible={ephemeralProgressTextMode.body.triggerVisible}
            defaultExpanded={ephemeralProgressTextMode.body.defaultExpanded}
            trailing={trailing}
            belowTrigger={belowTrigger}
          >
            <StepGroupList node={ephemeralProgressTextMode.body.content} />
          </WorkedForCollapsible>
        ) : (
          <>
            {trailing && <div className="px-2 py-1">{trailing}</div>}
            {belowTrigger}
            <StepGroupList node={ephemeralProgressTextMode.body.content} />
          </>
        )}
        {ephemeralProgressTextMode.tailSteps.map((tailStep) =>
          tailStep.type === "lastTextResponse" ? (
            <LastTextResponseStep key={tailStep.key} step={tailStep.step} />
          ) : (
            <MemoizedCascadeStepItem
              key={tailStep.key}
              step={tailStep.step}
              debugMode={tailStep.debugMode}
            />
          )
        )}
      </>
    );
  };
  AgentMessageBubble = ({
    children: children,
    actions: actions,
    contextMenuItems: contextMenuItems,
    className: className,
    bubbleClassName: bubbleClassName,
    position = "single",
    getReplyEditor: getReplyEditor,
    stepIndex: stepIndex,
  }) => {
    var ref = React.useRef(null),
      onReply = React.useCallback(() => {
        var replyEditor = getReplyEditor?.(),
          bubbleEl = ref.current;
        if (replyEditor && bubbleEl) {
          var parentElement = bubbleEl.closest("[data-quotable]")?.parentElement;
          if (parentElement) {
            var range = document.createRange();
            range.selectNodeContents(bubbleEl);
            if ((bubbleEl = extractQuotableRange(range, parentElement).text)) {
              insertContextScopeMention(replyEditor, createQuoteScopeItem(bubbleEl));
              if (document.hasFocus()) focusEditorWithoutScroll(replyEditor);
            }
          }
        }
      }, [getReplyEditor]);
    useSwipeToReply(
      ref,
      getReplyEditor && {
        canReply: () => !!getReplyEditor(),
        onReply: onReply,
      }
    );
    var items = getReplyEditor
        ? (q) => [
            getReplyEditor() && {
              id: "reply-agent-message",
              label: "Reply",
              icon: <SymbolIcon name="reply" size={16} />,
              onClick: onReply,
            },
            ...(contextMenuItems ? normalizeContextMenuItems(contextMenuItems, q) : []),
          ]
        : contextMenuItems,
      radiusClassName = React.useMemo(() => {
        switch (position) {
          case "first":
            return "rounded-[20px] rounded-bl-none";
          case "middle":
            return "rounded-[20px] rounded-l-none";
          case "last":
            return "rounded-[20px] rounded-tl-none";
          default:
            return "rounded-[20px]";
        }
      }, [position]);
    children = (
      <div
        className={joinClassNames(
          "min-w-0 max-w-[90%] has-[.md-table-host]:w-full has-[.image-strip-host]:w-full px-3 py-2 text-foreground overflow-hidden",
          "bleed-contain",
          radiusClassName,
          "bg-muted",
          getReplyEditor &&
            "translate-x-[var(--swipe-x,0px)] duration-150 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-data-[swiping]/bubble:transition-none motion-safe:transition-[translate]",
          bubbleClassName
        )}
      >
        {children}
      </div>
    );
    return (
      <div
        ref={ref}
        data-bubble-side="agent"
        data-bubble-position={position}
        data-step-index={stepIndex !== undefined && stepIndex >= 0 ? stepIndex : undefined}
        className={joinClassNames(
          "group/bubble relative flex flex-row items-center gap-1.5 w-full",
          getReplyEditor && "overflow-x-clip",
          className
        )}
      >
        {getReplyEditor && (
          <span
            aria-hidden
            className="absolute left-0 grid size-8 place-items-center rounded-full text-muted-foreground pointer-events-none opacity-[var(--swipe-progress,0)] translate-x-[calc((var(--swipe-progress,0)-1)*10px)] scale-[calc(0.6+0.4*var(--swipe-progress,0))] motion-safe:transition-[scale,background-color,color] duration-150 group-data-[armed]/bubble:bg-primary/15 group-data-[armed]/bubble:text-primary motion-safe:group-data-[armed]/bubble:scale-110"
          >
            <SymbolIcon name="reply" size={16} />
          </span>
        )}
        {items ? (
          <ContextMenu items={items} asChild>
            {children}
          </ContextMenu>
        ) : (
          children
        )}
        {actions && (
          <div
            className={joinClassNames(
              "opacity-0 pointer-events-none group-hover/bubble:opacity-100 group-hover/bubble:pointer-events-auto focus-within:opacity-100 focus-within:pointer-events-auto transition-opacity select-none",
              getReplyEditor &&
                "translate-x-[var(--swipe-x,0px)] duration-150 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-data-[swiping]/bubble:transition-none motion-safe:transition-[opacity,translate]"
            )}
          >
            {actions}
          </div>
        )}
      </div>
    );
  };
  MDAST_BLOCK_CONTAINER_TYPES = new Set(["paragraph", "heading", "list", "listItem", "blockquote"]);
  MDAST_INLINE_WRAPPER_TYPES = new Set(["emphasis", "strong", "delete"]);
  remarkGfmParser = (0, unified.unified)().use(remarkParse.default).use(remarkGfm.default);
  MEDIA_DATA_URL_REGEX = /^data:(?:video|audio)\//i;
  AUDIO_VIDEO_FILE_EXTENSIONS = [...VIDEO_FILE_EXTENSIONS, ...AUDIO_FILE_EXTENSIONS];
  AgentTextMessageBubble = ({
    step: step,
    text: text,
    inlineCard: inlineCard,
    actions: actions,
    contextMenuItems: contextMenuItems,
    position: position,
    getReplyEditor: getReplyEditor,
  }) => {
    var { renderers: renderers } = useCortexStepHandler();
    renderers = renderers.markdown;
    var hoistedText = React.useMemo(() => hoistMarkdownImages(text), [text]),
      stepIndex = getSourceStepIndex(step.metadata),
      compactionNotice = <CompactionNotice stepIndex={stepIndex} />;
    return inlineCard ? (
      <AgentMessageBubble
        actions={actions}
        contextMenuItems={contextMenuItems}
        position={position}
        stepIndex={stepIndex}
        getReplyEditor={getReplyEditor}
        bubbleClassName="w-full max-w-[92%] sm:max-w-[85%]"
      >
        {text.trim().length > 0 && (
          <div className={"min-w-0 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0"}>
            {React.createElement(
              renderers,
              {
                stepIndex: step.metadata?.sourceTrajectoryStepInfo?.stepIndex,
                animate: false,
              },
              hoistedText
            )}
          </div>
        )}
        {inlineCard}
        {compactionNotice}
      </AgentMessageBubble>
    ) : (
      <AgentMessageBubble
        actions={actions}
        contextMenuItems={contextMenuItems}
        position={position}
        stepIndex={stepIndex}
        getReplyEditor={getReplyEditor}
      >
        <div className={"min-w-0 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0"}>
          {React.createElement(
            renderers,
            {
              stepIndex: step.metadata?.sourceTrajectoryStepInfo?.stepIndex,
              animate: false,
            },
            hoistedText
          )}
          {compactionNotice}
        </div>
      </AgentMessageBubble>
    );
  };
  artifactAcceptCommand = {
    id: "proceedPlanArtifact",
    label: "Proceed with Plan",
    keybindings: {
      binding: {
        mod: true,
        key: "Enter",
      },
      useCapture: false,
    },
  };
  preventAndStopEvent = (event) => {
    event.preventDefault();
    event.stopPropagation();
  };
  isTargetInCurrentTarget = (event) =>
    event.target instanceof Node && event.currentTarget.contains(event.target);
  TurnArtifactCardList = ({
    artifactUris: artifactUris,
    isLatest = false,
    modifiedFileUris = [],
  }) => {
    var {
      artifactSnapshots: artifactSnapshots,
      visibleArtifactUris: visibleArtifactUris,
      getCardState: getCardState,
      proceedKeybindingLabel: proceedKeybindingLabel,
      handleOpen: handleOpen,
      handleProceed: handleProceed,
      handleOpenInNewWindow: handleOpenInNewWindow,
      openFileInStepHandler: openFileInStepHandler,
      openArtifactInNewWindow: openArtifactInNewWindow,
      linkOpenPolicy: {
        resolveLinkOpenTarget: resolveLinkOpenTarget,
        canOpenUrlInPreview: canOpenUrlInPreview,
        openUrlInBrowserPane: openUrlInBrowserPane,
      },
      openUrlInSystemBrowser: openUrlInSystemBrowser,
    } = useArtifactCardsState({
      artifactUris: artifactUris,
      isLatest: isLatest,
      modifiedFileUris: modifiedFileUris,
    });
    return visibleArtifactUris.length === 0 ? null : (
      <>
        {visibleArtifactUris.map((uri) => {
          var {
            showProceed: showProceed,
            subtitle: subtitle,
            isSingleFeedbackRequest: isSingleFeedbackRequest,
          } = getCardState(uri);
          return (
            <ArtifactCard
              key={uri}
              uri={uri}
              showProceed={showProceed}
              subtitle={subtitle}
              isSingleFeedbackRequest={isSingleFeedbackRequest}
              proceedKeybindingLabel={proceedKeybindingLabel}
              artifactSnapshots={artifactSnapshots}
              canOpenUrlInPreview={canOpenUrlInPreview}
              openUrlInBrowserPane={openUrlInBrowserPane}
              resolveLinkOpenTarget={resolveLinkOpenTarget}
              openUrlInSystemBrowser={openUrlInSystemBrowser}
              handleOpen={handleOpen}
              handleProceed={handleProceed}
              openFileInStepHandler={openFileInStepHandler}
              openArtifactInNewWindow={openArtifactInNewWindow}
              handleOpenInNewWindow={handleOpenInNewWindow}
            />
          );
        })}
      </>
    );
  };
  BubbleArtifactCardList = ({
    artifactUris: artifactUris,
    isLatest = false,
    modifiedFileUris = [],
  }) => {
    var state = useArtifactCardsState({
      artifactUris: artifactUris,
      isLatest: isLatest,
      modifiedFileUris: modifiedFileUris,
    });
    return state.visibleArtifactUris.length === 0 ? null : (
      <div data-testid="bubble-artifact-cards" className="flex flex-col gap-1.5 w-full">
        {state.visibleArtifactUris.map((uri) => (
          <BubbleArtifactCard key={uri} uri={uri} state={state} />
        ))}
      </div>
    );
  };
  MessageTimestamp = ({ createdAt: createdAt }) => {
    var id = React.useId();
    return (createdAt = useRelativeTimestamp(createdAt)) ? (
      <div className="flex items-center select-none text-xs">
        <span
          className="text-xs text-muted-foreground cursor-default px-1 whitespace-nowrap"
          data-screenshot-volatile
          data-tooltip-id={id}
        >
          {createdAt.relativeText}
        </span>
        <CompactTooltipBaseUi id={id} place="top-start">
          {createdAt.tooltipText}
        </CompactTooltipBaseUi>
      </div>
    ) : null;
  };
  AgentErrorMessageBubble = ({
    step: step,
    actions: actions,
    contextMenuItems: contextMenuItems,
    position: position,
  }) => {
    var errorMessageStep = step.step.case === "errorMessage" ? step.step.value : undefined,
      stepError = getStepError(step);
    if (errorMessageStep?.error?.fullError === "output_classifier_triggered") {
      return (
        <AgentMessageBubble
          actions={actions}
          contextMenuItems={contextMenuItems}
          position={position}
          stepIndex={getSourceStepIndex(step.metadata)}
        >
          <div className="inline-flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-600 dark:text-amber-400 select-text">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            <span>
              {errorMessageStep?.error?.userErrorMessage || "Output classifier triggered"}
            </span>
          </div>
        </AgentMessageBubble>
      );
    }
    return (
      <AgentMessageBubble
        actions={actions}
        contextMenuItems={contextMenuItems}
        position={position}
        stepIndex={getSourceStepIndex(step.metadata)}
      >
        <div className="text-error text-base select-text">
          {errorMessageStep?.error?.userErrorMessage ||
            stepError?.userErrorMessage ||
            "Something went wrong."}
        </div>
      </AgentMessageBubble>
    );
  };
  AgentStepMessageBubble = ({
    step: step,
    actions: actions,
    contextMenuItems: contextMenuItems,
    position: position,
  }) => (
    <AgentMessageBubble
      actions={actions}
      contextMenuItems={contextMenuItems}
      position={position}
      stepIndex={getSourceStepIndex(step.metadata)}
    >
      <MemoizedCascadeStepItem step={step} debugMode={false} />
    </AgentMessageBubble>
  );
  RESERVED_CARD_DECISION_IDS = new Set(["answer", "freeform", "multi", "resolved", "skip"]);
  DEFAULT_APPROVAL_CARD_OPTIONS = [
    {
      id: "approve",
      label: "Approve",
      style: "primary",
      recommended: true,
    },
    {
      id: "deny",
      label: "Deny",
      style: "danger",
    },
  ];
  inlineCardStepCache = new WeakMap();
  decodedUserInputCache = new WeakMap();
  Object.freeze([]);
  EMPTY_INLINE_CARD_LOOKUP = {
    byStep: new Map(),
    byStepIndex: new Map(),
  };
  AgentLiveStatusRow = ({ steps: steps, isRunning: isRunning }) => {
    var { artifactsDir: artifactsDir } = useCortexStepHandler(),
      { text: text } = useRunningActivityStatus("direct");
    if (!isRunning && !text) return null;
    var statusText = "Working";
    if (isRunning) {
      if ((text = steps.find((item) => item.status === cortexPb.CortexStepStatus.WAITING))) {
        statusText =
          getEffectiveStepCase(text) === "askQuestion"
            ? "Waiting for your answer"
            : "Waiting for your approval";
      } else {
        if (
          (steps = [...steps]
            .reverse()
            .find(
              (item) =>
                item.step.case !== "userInput" &&
                item.step.case !== "plannerResponse" &&
                item.metadata?.toolCall?.name !== "send_message_to_user" &&
                !item.taskDetails &&
                (item.status === cortexPb.CortexStepStatus.RUNNING ||
                  item.status === cortexPb.CortexStepStatus.GENERATING)
            ))
        ) {
          statusText = formatActiveStepStatus(steps, artifactsDir);
        }
      }
    } else {
      statusText = text;
    }
    return (
      <div
        data-testid="live-status-row"
        className="group/typing flex items-center gap-2 select-none w-full"
      >
        <span className="sr-only">{statusText}</span>
        <div className="flex items-center text-base leading-6 bg-muted rounded-[20px] px-3 py-2 shrink-0">
          <span className="flex h-6 items-center gap-1">
            <span
              className="w-1.5 h-1.5 rounded-full bg-foreground/60 animate-pulse motion-reduce:animate-none"
              style={{
                animationDelay: "0ms",
                animationDuration: "1.2s",
              }}
            />
            <span
              className="w-1.5 h-1.5 rounded-full bg-foreground/60 animate-pulse motion-reduce:animate-none"
              style={{
                animationDelay: "200ms",
                animationDuration: "1.2s",
              }}
            />
            <span
              className="w-1.5 h-1.5 rounded-full bg-foreground/60 animate-pulse motion-reduce:animate-none"
              style={{
                animationDelay: "400ms",
                animationDuration: "1.2s",
              }}
            />
          </span>
        </div>
        {isRunning && (
          <div
            data-testid="live-status-hover"
            aria-hidden="true"
            className="opacity-0 pointer-events-none group-hover/typing:opacity-100 group-hover/typing:pointer-events-auto transition-opacity text-sm text-muted-foreground whitespace-nowrap"
          >
            {statusText}
          </div>
        )}
      </div>
    );
  };
  dateTimeFormat4 = new Intl.DateTimeFormat(undefined, {
    timeStyle: "short",
  });
  dateTimeFormat5 = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
  });
  dateTimeFormat6 = new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
  dateTimeFormat7 = new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  ChatDateSeparator = ({ date: date }) => {
    {
      var date2 = new Date();
      let timePart = dateTimeFormat4.format(date);
      if (isSameDay(date, date2))
        date = {
          dayPart: "Today",
          timePart: timePart,
        };
      else {
        var date3 = new Date(date2);
        date3.setDate(date2.getDate() - 1);
        date = isSameDay(date, date3)
          ? {
              dayPart: "Yesterday",
              timePart: timePart,
            }
          : Math.abs(differenceInCalendarDays(date2, date)) < 7
            ? {
                dayPart: dateTimeFormat5.format(date),
                timePart: timePart,
              }
            : {
                dayPart:
                  date.getFullYear() === date2.getFullYear()
                    ? dateTimeFormat6.format(date)
                    : dateTimeFormat7.format(date),
                timePart: `at ${timePart}`,
              };
      }
    }
    var { dayPart: dayPart, timePart: timePart } = date;
    return (
      <div
        role="separator"
        className="flex justify-center items-center py-2 select-none"
        data-screenshot-volatile
      >
        <span className="text-xs text-muted-foreground">
          <span className="font-medium mr-1">{dayPart}</span>
          <span>{timePart}</span>
        </span>
      </div>
    );
  };
  InlineApprovalCardBody = ({
    card: card,
    approvalNoteOpen: approvalNoteOpen,
    approvalNote: approvalNote,
    isSubmitting: isSubmitting,
    onOpenNote: onOpenNote,
    onChangeNote: onChangeNote,
    onChooseOption: onChooseOption,
    onSkip: onSkip,
    onJumpToChat: onJumpToChat,
  }) => {
    var ref = React.useRef(null);
    React.useEffect(() => {
      if (approvalNoteOpen && document.hasFocus()) {
        ref.current?.focus();
      }
    }, [approvalNoteOpen]);
    var options = card.options ?? [],
      defaultOption =
        options.find((item) => item.recommended) ??
        options.find((item) => item.style === "primary") ??
        options[0];
    return (
      <div className="flex flex-col gap-2">
        {card.details && card.details.length > 0 && (
          <dl
            data-testid="inline-card-details"
            className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 rounded-lg bg-muted/60 px-2.5 py-2 text-sm m-0"
          >
            {card.details.map((detail, index) => (
              <React.Fragment key={`${detail.label}:${detail.value}:${index}`}>
                <dt className="text-muted-foreground font-medium whitespace-nowrap">
                  {detail.label}
                </dt>
                <dd className="m-0 min-w-0 font-mono text-xs leading-4 text-foreground break-all">
                  {detail.value}
                </dd>
              </React.Fragment>
            ))}
          </dl>
        )}
        {card.risk && (
          <div
            data-testid="inline-card-risk"
            className="flex items-start gap-2 rounded-lg border border-warning/40 bg-warning/10 px-2.5 py-1.5 text-sm text-foreground"
          >
            <SymbolIcon name="warning" size={15} className="shrink-0 mt-0.5 text-warning" />
            <span className="leading-snug break-words">{card.risk}</span>
          </div>
        )}
        {card.allowFreeform && approvalNoteOpen && (
          <div className="flex items-center gap-1.5 rounded-lg border border-border bg-background px-2 py-1">
            <SymbolIcon name="edit_note" size={15} className="shrink-0 text-muted-foreground" />
            <input
              ref={ref}
              type="text"
              value={approvalNote}
              data-testid="inline-card-approval-note"
              placeholder={card.freeformPlaceholder ?? "Add a note or condition..."}
              onChange={(event) => {
                onChangeNote(event.target.value);
              }}
              onKeyDown={(event) => {
                if (
                  event.key === "Enter" &&
                  !event.nativeEvent.isComposing &&
                  defaultOption &&
                  card.options?.length === 1
                ) {
                  event.preventDefault();
                  event.stopPropagation();
                  onChooseOption(defaultOption.id);
                }
              }}
              className="flex-1 min-w-0 bg-transparent border-0 outline-none text-sm text-foreground placeholder:text-muted-foreground"
            />
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-1.5 pt-0.5">
          <div className="flex items-center gap-1">
            {card.allowFreeform && !approvalNoteOpen && (
              <Button
                variant="ghost"
                size="xs"
                data-testid="inline-card-add-note"
                className="text-muted-foreground hover:text-foreground"
                onClick={(event) => {
                  event.stopPropagation();
                  onOpenNote();
                }}
              >
                <SymbolIcon name="edit_note" size={14} />
                <span>Add note</span>
              </Button>
            )}
            {onJumpToChat && (
              <Button
                variant="link"
                size="xs"
                data-testid="inline-card-in-chat"
                onClick={(event) => {
                  event.stopPropagation();
                  onJumpToChat();
                }}
              >
                In chat
              </Button>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-1.5 ml-auto">
            {card.allowSkip && (
              <Button
                variant="ghost"
                size="xs"
                disabled={isSubmitting}
                data-testid="inline-card-skip"
                onClick={(event) => {
                  event.stopPropagation();
                  onSkip();
                }}
              >
                Skip
              </Button>
            )}
            {options.map((item) => (
              <Button
                key={item.id}
                variant={
                  item.style === "primary"
                    ? "primary"
                    : item.style === "danger"
                      ? "custom"
                      : "secondary"
                }
                size="xs"
                disabled={isSubmitting}
                data-testid={`inline-card-option-${item.id}`}
                className={
                  item.style === "danger"
                    ? "border border-error/40 bg-transparent text-error hover:bg-error/10 hover:text-error"
                    : undefined
                }
                onClick={(event) => {
                  event.stopPropagation();
                  onChooseOption(item.id);
                }}
              >
                {item.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    );
  };
  InlineCardStatusView = ({
    instance: instance,
    state: state,
    surface: surface,
    isSubmitting: isSubmitting,
    cardError: cardError,
    onRetry: onRetry,
  }) => {
    var card = instance.card;
    return state === "answered" ? (
      ((isSubmitting = instance.answer?.decision ?? "answer"),
      (state = isSubmitting === "deny" || isSubmitting === "reject" || isSubmitting === "cancel"),
      (isSubmitting =
        card.kind === "question" ? (isSubmitting === "resolved" ? "" : "Answered: ") : ""),
      (
        <div
          data-find-ignore
          data-testid="inline-card"
          data-inline-card-key={instance.cardKey}
          data-inline-card-kind={card.kind}
          data-inline-card-state="answered"
          data-inline-card-surface={surface}
          className="mt-2 first:mt-0 flex flex-wrap items-center gap-1.5 rounded-lg border border-border/70 bg-secondary/60 px-2.5 py-1.5 text-sm text-foreground"
        >
          <SymbolIcon
            name={state ? "cancel" : "check_circle"}
            size={14}
            className={joinClassNames("shrink-0", state ? "text-muted-foreground" : "text-success")}
          />
          {isSubmitting && <span className="text-muted-foreground">{isSubmitting}</span>}
          <span className="font-medium break-words">{instance.answer?.summary ?? "Answered"}</span>
        </div>
      ))
    ) : state === "pending" ? (
      <div
        data-find-ignore
        data-testid="inline-card"
        data-inline-card-key={instance.cardKey}
        data-inline-card-kind={card.kind}
        data-inline-card-state="pending"
        data-inline-card-surface={surface}
        className="mt-2 first:mt-0 inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-secondary/50 px-2.5 py-1 text-sm text-muted-foreground"
      >
        <SymbolIcon
          name={card.kind === "approval" ? "gavel" : "help"}
          size={14}
          className="shrink-0"
        />
        <span className="break-words">{card.title}</span>
      </div>
    ) : state === "superseded" ? (
      ((state = instance.answer?.decision === "skip"),
      (
        <div
          data-find-ignore
          data-testid="inline-card"
          data-inline-card-key={instance.cardKey}
          data-inline-card-kind={card.kind}
          data-inline-card-state="superseded"
          data-inline-card-surface={surface}
          className="mt-2 first:mt-0 inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-secondary/50 px-2.5 py-1 text-sm text-muted-foreground"
        >
          <SymbolIcon name="info" size={14} className="shrink-0" />
          <span>{state ? "Skipped" : "Replaced by newer request"}</span>
        </div>
      ))
    ) : (
      <div
        data-find-ignore
        data-testid="inline-card"
        data-inline-card-key={instance.cardKey}
        data-inline-card-kind={card.kind}
        data-inline-card-state="expired"
        data-inline-card-surface={surface}
        className="mt-2 first:mt-0 flex flex-col gap-1"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-warning/35 bg-warning/10 px-2.5 py-1.5 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <SymbolIcon name="timer" size={14} className="shrink-0 text-warning" />
            <span>{"Expired \u00b7 Action not taken"}</span>
          </span>
          {onRetry && (
            <Button
              variant="ghost"
              size="xs"
              disabled={isSubmitting}
              data-testid="inline-card-retry"
              onClick={onRetry}
            >
              <SymbolIcon name="refresh" size={13} className="shrink-0" />
              <span>Ask to retry</span>
            </Button>
          )}
        </div>
        {cardError && (
          <div role="alert" data-testid="inline-card-error" className="text-sm text-error">
            {cardError}
          </div>
        )}
      </div>
    );
  };
  OPTION_LETTER_LABELS = "ABCDEFG".split("");
  InlineCardQuestionBody = ({
    card: card,
    questions: questions,
    activeQuestion: activeQuestion,
    clampedStepIdx: clampedStepIdx,
    draft: draft,
    canSubmitQuestion: canSubmitQuestion,
    isSubmitting: isSubmitting,
    writeInInputRef: writeInInputRef,
    onSelectStep: onSelectStep,
    onSelectOption: onSelectOption,
    onActivateWriteIn: onActivateWriteIn,
    onFocusWriteIn: onFocusWriteIn,
    onChangeWriteIn: onChangeWriteIn,
    onJumpToChat: onJumpToChat,
    onSkip: onSkip,
    onSubmit: onSubmit,
  }) => {
    var optionLetterLabel = getOptionLetterLabel(activeQuestion.options.length),
      writeInActive =
        draft.writeInActive || (activeQuestion.multiSelect && draft.writeInText.length > 0);
    return (
      <div className="flex flex-col gap-1.5">
        {questions.length > 1 && (
          <div className="flex items-center justify-between gap-2 pb-1 border-b border-border/60">
            <span className="text-sm font-medium text-foreground min-w-0 truncate">
              {activeQuestion.question}
            </span>
            <div className="flex items-center gap-0.5 shrink-0">
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Previous question"
                disabled={clampedStepIdx === 0}
                onClick={(event) => {
                  event.stopPropagation();
                  onSelectStep((prev) => Math.max(0, prev - 1));
                }}
              >
                <SymbolIcon name="chevron_left" size={16} />
              </Button>
              <span className="text-xs font-medium text-muted-foreground tabular-nums px-1">
                {clampedStepIdx + 1}/{questions.length}
              </span>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Next question"
                disabled={clampedStepIdx >= questions.length - 1}
                onClick={(event) => {
                  event.stopPropagation();
                  onSelectStep((prev) => Math.min(questions.length - 1, prev + 1));
                }}
              >
                <SymbolIcon name="chevron_right" size={16} />
              </Button>
            </div>
          </div>
        )}
        {questions.length === 1 && activeQuestion.question !== card.title && (
          <div className="text-sm font-medium text-foreground leading-snug px-0.5">
            {activeQuestion.question}
          </div>
        )}
        {activeQuestion.multiSelect && (
          <div className="text-xs text-muted-foreground px-0.5">Select one or more options</div>
        )}
        <div
          role={activeQuestion.multiSelect ? "group" : "radiogroup"}
          aria-label={activeQuestion.question}
          className="flex flex-col gap-0.5"
        >
          {activeQuestion.options.map((option, index) => {
            var isSelected = draft.selectedOptionIds.includes(option.id);
            index = getOptionLetterLabel(index);
            return (
              <button
                key={option.id}
                type="button"
                role={activeQuestion.multiSelect ? "checkbox" : "radio"}
                aria-checked={isSelected}
                data-testid={`inline-card-option-${option.id}`}
                onClick={(event) => {
                  event.stopPropagation();
                  onSelectOption(activeQuestion, option.id);
                }}
                className={joinClassNames(
                  "flex items-start gap-2 w-full text-left rounded-lg px-2 py-1.5 border transition-colors cursor-pointer bg-transparent",
                  isSelected
                    ? "bg-secondary border-border text-foreground"
                    : "border-transparent hover:bg-secondary/70 text-secondary-foreground"
                )}
              >
                <span
                  className={joinClassNames(
                    "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded text-xs font-mono select-none transition-colors",
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "bg-border/80 text-secondary-foreground"
                  )}
                >
                  {activeQuestion.multiSelect && isSelected ? (
                    <SymbolIcon name="check" size={12} />
                  ) : (
                    index
                  )}
                </span>
                <span className="flex flex-col min-w-0 flex-1 gap-0.5">
                  <span className="flex flex-wrap items-center gap-1.5 text-compact leading-5">
                    <span
                      className={joinClassNames(
                        "break-words",
                        isSelected ? "font-medium text-foreground" : "text-foreground/90"
                      )}
                    >
                      {option.label}
                    </span>
                    {option.recommended && (
                      <span className="rounded-full bg-primary/10 px-1.5 py-0 text-xs font-medium text-primary shrink-0">
                        Recommended
                      </span>
                    )}
                  </span>
                  {option.description && (
                    <span className="text-sm leading-4 text-muted-foreground break-words">
                      {option.description}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
          {card.allowFreeform && (
            <div
              onClick={(event) => {
                event.stopPropagation();
                onActivateWriteIn(activeQuestion);
              }}
              className={joinClassNames(
                "flex items-start gap-2 w-full rounded-lg px-2 py-1.5 border transition-colors cursor-text",
                writeInActive
                  ? "bg-secondary border-border"
                  : "border-transparent hover:bg-secondary/70"
              )}
            >
              <span
                className={joinClassNames(
                  "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded text-xs font-mono select-none",
                  writeInActive
                    ? "bg-primary text-primary-foreground"
                    : "bg-border/80 text-secondary-foreground"
                )}
              >
                {optionLetterLabel}
              </span>
              <textarea
                ref={writeInInputRef}
                rows={1}
                value={draft.writeInText}
                data-testid="inline-card-write-in"
                aria-label={card.freeformPlaceholder ?? "Other answer"}
                placeholder={card.freeformPlaceholder ?? "Other (write your answer)"}
                onFocus={() => {
                  onFocusWriteIn(activeQuestion);
                }}
                onChange={(event) => {
                  onChangeWriteIn(activeQuestion, event.target.value);
                }}
                onKeyDown={(event) => {
                  if (!(event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing)) {
                    event.preventDefault();
                    event.stopPropagation();
                    if (clampedStepIdx < questions.length - 1) {
                      onSelectStep((prev) => Math.min(questions.length - 1, prev + 1));
                    } else {
                      if (canSubmitQuestion) {
                        onSubmit();
                      }
                    }
                  }
                }}
                className="flex-1 min-w-0 bg-transparent border-0 outline-none resize-none text-compact leading-5 text-foreground placeholder:text-muted-foreground p-0"
              />
            </div>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-1.5 pt-1">
          <div className="flex items-center gap-1">
            {onJumpToChat && (
              <Button
                variant="link"
                size="xs"
                data-testid="inline-card-in-chat"
                onClick={(event) => {
                  event.stopPropagation();
                  onJumpToChat();
                }}
              >
                In chat
              </Button>
            )}
          </div>
          <div className="flex items-center gap-1.5 ml-auto">
            {card.allowSkip && (
              <Button
                variant="ghost"
                size="xs"
                disabled={isSubmitting}
                data-testid="inline-card-skip"
                onClick={(event) => {
                  event.stopPropagation();
                  onSkip();
                }}
              >
                Skip
              </Button>
            )}
            {clampedStepIdx < questions.length - 1 ? (
              <Button
                variant="primary"
                size="xs"
                data-testid="inline-card-next"
                onClick={(event) => {
                  event.stopPropagation();
                  onSelectStep((prev) => Math.min(questions.length - 1, prev + 1));
                }}
              >
                Next
              </Button>
            ) : (
              <Button
                variant="primary"
                size="xs"
                disabled={!canSubmitQuestion || isSubmitting}
                data-testid="inline-card-submit"
                onClick={(event) => {
                  event.stopPropagation();
                  onSubmit();
                }}
              >
                Submit
              </Button>
            )}
          </div>
        </div>
      </div>
    );
  };
  EMPTY_INLINE_CARD_ANSWERS = Object.freeze({});
  useFocusComposerOnClick = (containerRef, disabled) => {
    var { getLexicalEditor: getLexicalEditor } = React.useContext(InputBoxContext);
    React.useEffect(() => {
      var container = containerRef.current;
      if (container && !disabled) {
        var pointerDownOnScrollbar = false,
          handlePointerDown = (event) => {
            pointerDownOnScrollbar =
              event.target instanceof Element &&
              event.target.closest("[data-overlay-scrollbar-track]") !== null;
          },
          handleClick = (event) => {
            var wasPointerDownOnScrollbar = pointerDownOnScrollbar;
            pointerDownOnScrollbar = false;
            if (!wasPointerDownOnScrollbar && !window.getSelection()?.toString()) {
              var target = event.target;
              if (!(
                target instanceof Element &&
                target.closest("[data-overlay-scrollbar-track]") !== null
              )) {
                event = Array.from(document.querySelectorAll(".no-focus-agent-input"));
                if (target instanceof Element && isInteractiveElement2(target, container)) {
                  setTimeout(() => {
                    var activeElement = document.activeElement;
                    if (!(
                      activeElement !== document.body &&
                      activeElement !== document.documentElement &&
                      activeElement !== null
                    )) {
                      getLexicalEditor()?.focus();
                    }
                  }, 0);
                } else {
                  if (!(target instanceof Node && event.some((item) => item.contains(target)))) {
                    getLexicalEditor()?.focus();
                  }
                }
              }
            }
          };
        document.addEventListener("pointerdown", handlePointerDown, true);
        container.addEventListener("click", handleClick);
        return () => {
          document.removeEventListener("pointerdown", handlePointerDown, true);
          container.removeEventListener("click", handleClick);
        };
      }
    }, [getLexicalEditor, containerRef, disabled]);
  };
  InlineCardExpiryBadge = ({
    createdAtMs: createdAtMs,
    expiresAfterSeconds: expiresAfterSeconds,
    onExpire: onExpire,
  }) => {
    var expiresAtMs = createdAtMs + expiresAfterSeconds * 1e3,
      [nowMs, setNowMs] = React.useState(() => Date.now()),
      ref = React.useRef(false);
    React.useEffect(() => {
      ref.current = false;
      var timeoutId,
        cancelled = false,
        tick = () => {
          if (!cancelled) {
            var now = Date.now();
            setNowMs(now);
            now = expiresAtMs - now;
            if (now <= 0) {
              if (!ref.current) {
                ref.current = true;
                onExpire?.();
              }
            } else {
              timeoutId = window.setTimeout(
                tick,
                Math.max(50, Math.min(now, now > 6e4 ? 1e4 : 1e3))
              );
            }
          }
        };
      tick();
      return () => {
        cancelled = true;
        if (timeoutId !== undefined) {
          window.clearTimeout(timeoutId);
        }
      };
    }, [expiresAtMs, onExpire]);
    createdAtMs = (expiresAtMs - nowMs) / 1e3;
    return createdAtMs <= 0 ? null : (
      <span
        data-testid="inline-card-expiry"
        className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-muted-foreground tabular-nums shrink-0"
      >
        <SymbolIcon name="schedule" size={12} className="shrink-0" />
        <span>{formatRemainingTime(createdAtMs)}</span>
      </span>
    );
  };
  MemoizedInlineCard = React.memo(({ readOnly = false, ...restProps }) => {
    var instance = restProps.instance,
      surface = restProps.surface;
    return readOnly || (instance.state !== "pending" && instance.state !== "expired") ? (
      <InlineCardStatusView
        instance={instance}
        state={readOnly && instance.state === "expired" ? "pending" : instance.state}
        surface={surface}
        isSubmitting={false}
        cardError={null}
      />
    ) : (
      <InlineCardInteractiveView {...restProps} />
    );
  });
  InlineCardInteractiveView = ({
    instance: instance,
    cascadeId: cascadeId,
    surface: surface,
    sendMessage: sendMessage,
    hideHeader = false,
    onJumpToChat: onJumpToChat,
  }) => {
    var card = instance.card,
      ref = React.useRef(null),
      {
        answerQuestion: answerQuestion,
        answerApproval: answerApproval,
        skipCard: skipCard,
        retryExpiredCard: retryExpiredCard,
      } = useInlineCardSubmitHandlers(cascadeId, sendMessage);
    cascadeId = useInlineCardError(cascadeId, instance.cardKey);
    var [expiredCardKey, setExpiredCardKey] = React.useState(null);
    sendMessage = React.useCallback(() => {
      setExpiredCardKey(instance.cardKey);
    }, [instance.cardKey]);
    var handleFocusWriteIn = expiredCardKey === instance.cardKey,
      state = instance.state === "pending" && handleFocusWriteIn ? "expired" : instance.state,
      [stepIdx, handleSelectStep] = React.useState(0),
      [draftsByQuestionId, setDraftsByQuestionId] = React.useState({}),
      [approvalNoteOpen, setApprovalNoteOpen] = React.useState(false),
      [approvalNote, handleChangeNote] = React.useState(""),
      [isSubmitting, setIsSubmitting] = React.useState(false),
      ref2 = React.useRef(false),
      writeInInputRef = React.useRef(null),
      questions = React.useMemo(
        () => (card.kind === "question" ? (card.questions ?? []) : []),
        [card]
      ),
      clampedStepIdx = questions.length > 0 ? Math.min(stepIdx, questions.length - 1) : 0,
      activeQuestion = questions[clampedStepIdx];
    React.useEffect(() => {
      var cardEl = ref.current;
      if (cardEl && cardEl !== document.activeElement && cardEl.contains(document.activeElement)) {
        cardEl.focus();
      }
    }, [clampedStepIdx]);
    var getDraft = React.useCallback(
        (questionId) =>
          draftsByQuestionId[questionId] ?? {
            selectedOptionIds: [],
            writeInText: "",
            writeInActive: false,
          },
        [draftsByQuestionId]
      ),
      updateDraft = React.useCallback((questionId, updater) => {
        setDraftsByQuestionId((prev) => ({
          ...prev,
          [questionId]: updater(
            prev[questionId] ?? {
              selectedOptionIds: [],
              writeInText: "",
              writeInActive: false,
            }
          ),
        }));
      }, []),
      handleSelectOption = React.useCallback(
        (question, optionId) => {
          updateDraft(question.id, (prevDraft) => {
            if (question.multiSelect) {
              let isSelected = prevDraft.selectedOptionIds.includes(optionId);
              return {
                ...prevDraft,
                selectedOptionIds: isSelected
                  ? prevDraft.selectedOptionIds.filter(
                      (selectedOptionId) => selectedOptionId !== optionId
                    )
                  : [...prevDraft.selectedOptionIds, optionId],
              };
            }
            return {
              selectedOptionIds: [optionId],
              writeInText: "",
              writeInActive: false,
            };
          });
        },
        [updateDraft]
      ),
      handleActivateWriteIn = React.useCallback(
        (question) => {
          updateDraft(question.id, (prevDraft) => ({
            selectedOptionIds: question.multiSelect ? prevDraft.selectedOptionIds : [],
            writeInText: prevDraft.writeInText,
            writeInActive: true,
          }));
          if (document.hasFocus()) {
            writeInInputRef.current?.focus();
          }
        },
        [updateDraft]
      );
    handleFocusWriteIn = React.useCallback(
      (question) => {
        updateDraft(question.id, (prevDraft) =>
          prevDraft.writeInActive
            ? prevDraft
            : {
                selectedOptionIds: question.multiSelect ? prevDraft.selectedOptionIds : [],
                writeInText: prevDraft.writeInText,
                writeInActive: true,
              }
        );
      },
      [updateDraft]
    );
    var handleChangeWriteIn = React.useCallback(
        (question, writeInText) => {
          updateDraft(question.id, (prevDraft) => ({
            selectedOptionIds: question.multiSelect ? prevDraft.selectedOptionIds : [],
            writeInText: writeInText,
            writeInActive: true,
          }));
        },
        [updateDraft]
      ),
      isQuestionAnswered = React.useCallback(
        (question) => {
          var draft = getDraft(question.id);
          question =
            (question.multiSelect || draft.writeInActive) && draft.writeInText.trim().length > 0;
          return draft.selectedOptionIds.length > 0 || question;
        },
        [getDraft]
      ),
      canSubmitQuestion = React.useMemo(
        () => (questions.length === 0 ? false : questions.some((item) => isQuestionAnswered(item))),
        [questions, isQuestionAnswered]
      ),
      handleSubmitQuestion = React.useCallback(async () => {
        if (!ref2.current && !isSubmitting && canSubmitQuestion) {
          ref2.current = true;
          setIsSubmitting(true);
          try {
            let answersByQuestionId = {};
            for (let question of questions) {
              let draft = getDraft(question.id),
                writeInText =
                  question.multiSelect || draft.writeInActive ? draft.writeInText.trim() : "";
              if (draft.selectedOptionIds.length > 0 || writeInText)
                answersByQuestionId[question.id] = {
                  selectedOptionIds: draft.selectedOptionIds,
                  ...(writeInText
                    ? {
                        writeInText: writeInText,
                      }
                    : {}),
                };
            }
            await answerQuestion(
              instance,
              {
                answersByQuestionId: answersByQuestionId,
              },
              surface
            );
          } finally {
            undefined;
            ref2.current = false;
            setIsSubmitting(false);
          }
        }
      }, [isSubmitting, canSubmitQuestion, questions, getDraft, answerQuestion, instance, surface]),
      handleChooseOption = React.useCallback(
        async (optionId) => {
          if (!ref2.current && !isSubmitting) {
            ref2.current = true;
            setIsSubmitting(true);
            try {
              await answerApproval(
                instance,
                {
                  optionId: optionId,
                  ...(approvalNote.trim()
                    ? {
                        note: approvalNote.trim(),
                      }
                    : {}),
                },
                surface
              );
            } finally {
              undefined;
              ref2.current = false;
              setIsSubmitting(false);
            }
          }
        },
        [isSubmitting, answerApproval, instance, approvalNote, surface]
      ),
      handleSkip = React.useCallback(async () => {
        if (!ref2.current && !isSubmitting) {
          ref2.current = true;
          setIsSubmitting(true);
          try {
            await skipCard(instance, surface);
          } finally {
            undefined;
            ref2.current = false;
            setIsSubmitting(false);
          }
        }
      }, [isSubmitting, skipCard, instance, surface]),
      handleRetry = React.useCallback(async () => {
        if (!ref2.current && !isSubmitting) {
          ref2.current = true;
          setIsSubmitting(true);
          try {
            await retryExpiredCard(instance, surface);
          } finally {
            undefined;
            ref2.current = false;
            setIsSubmitting(false);
          }
        }
      }, [isSubmitting, retryExpiredCard, instance, surface]),
      handleKeyDown = React.useCallback(
        (event) => {
          if (state === "pending" && card.kind === "question" && activeQuestion) {
            var target = event.target;
            if (
              target?.tagName !== "TEXTAREA" &&
              target?.tagName !== "INPUT" &&
              !(event.metaKey || event.ctrlKey || event.altKey)
            ) {
              var optionIndex = event.key.toUpperCase(),
                optionCount = activeQuestion.options.length;
              optionIndex = OPTION_LETTER_LABELS.indexOf(optionIndex);
              if (optionIndex >= 0 && optionIndex < optionCount) {
                event.preventDefault();
                event.stopPropagation();
                handleSelectOption(activeQuestion, activeQuestion.options[optionIndex].id);
              } else {
                if (card.allowFreeform && optionIndex === optionCount) {
                  event.preventDefault();
                  event.stopPropagation();
                  handleActivateWriteIn(activeQuestion);
                } else {
                  optionIndex = Number(event.key) - 1;
                  if (
                    Number.isInteger(optionIndex) &&
                    optionIndex >= 0 &&
                    optionIndex < optionCount &&
                    event.key >= "1" &&
                    event.key <= "9"
                  ) {
                    event.preventDefault();
                    event.stopPropagation();
                    handleSelectOption(activeQuestion, activeQuestion.options[optionIndex].id);
                  } else {
                    if (!(event.key !== "Enter" || event.nativeEvent.isComposing)) {
                      target = target?.closest("button, a");
                      optionCount = target?.getAttribute("role");
                      if (!(target && optionCount !== "radio" && optionCount !== "checkbox")) {
                        if (clampedStepIdx < questions.length - 1) {
                          event.preventDefault();
                          event.stopPropagation();
                          handleSelectStep((prev) => Math.min(questions.length - 1, prev + 1));
                        } else {
                          if (canSubmitQuestion) {
                            event.preventDefault();
                            event.stopPropagation();
                            handleSubmitQuestion();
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
        [
          state,
          card.kind,
          card.allowFreeform,
          activeQuestion,
          handleSelectOption,
          handleActivateWriteIn,
          clampedStepIdx,
          questions.length,
          canSubmitQuestion,
          handleSubmitQuestion,
        ]
      );
    if (state !== "pending")
      return (
        <InlineCardStatusView
          instance={instance}
          state={state}
          surface={surface}
          isSubmitting={isSubmitting}
          cardError={cascadeId}
          onRetry={() => {
            handleRetry();
          }}
        />
      );
    hideHeader =
      !hideHeader &&
      (card.kind === "approval" ||
        !!card.title ||
        !!card.context ||
        (card.expiresAfterSeconds > 0 && instance.createdAtMs !== undefined));
    return (
      <div
        ref={ref}
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        data-find-ignore
        data-testid="inline-card"
        data-inline-card-key={instance.cardKey}
        data-inline-card-kind={card.kind}
        data-inline-card-state="pending"
        data-inline-card-surface={surface}
        className={joinClassNames(
          "no-focus-agent-input",
          "w-full min-w-0 outline-none transition-shadow",
          surface === "chat"
            ? "mt-2.5 first:mt-0 rounded-xl border border-card-border bg-card p-2.5 shadow-sm"
            : "pt-1.5"
        )}
      >
        {hideHeader && (
          <div className="flex items-start justify-between gap-2 pb-2">
            <div className="flex items-start gap-2 min-w-0 flex-1">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
                <SymbolIcon name={card.kind === "approval" ? "gavel" : "help"} size={14} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-compact font-semibold text-foreground leading-snug break-words">
                  {card.title}
                </div>
                {card.context && (
                  <div className="text-sm text-muted-foreground leading-4 mt-0.5 break-words">
                    {card.context}
                  </div>
                )}
              </div>
            </div>
            {card.expiresAfterSeconds > 0 && instance.createdAtMs !== undefined && (
              <InlineCardExpiryBadge
                createdAtMs={instance.createdAtMs}
                expiresAfterSeconds={card.expiresAfterSeconds}
                onExpire={sendMessage}
              />
            )}
          </div>
        )}
        {card.kind === "question" ? (
          activeQuestion ? (
            <InlineCardQuestionBody
              card={card}
              questions={questions}
              activeQuestion={activeQuestion}
              clampedStepIdx={clampedStepIdx}
              draft={getDraft(activeQuestion.id)}
              canSubmitQuestion={canSubmitQuestion}
              isSubmitting={isSubmitting}
              writeInInputRef={writeInInputRef}
              onSelectStep={handleSelectStep}
              onSelectOption={handleSelectOption}
              onActivateWriteIn={handleActivateWriteIn}
              onFocusWriteIn={handleFocusWriteIn}
              onChangeWriteIn={handleChangeWriteIn}
              onJumpToChat={onJumpToChat}
              onSkip={() => {
                handleSkip();
              }}
              onSubmit={() => {
                handleSubmitQuestion();
              }}
            />
          ) : null
        ) : (
          <InlineApprovalCardBody
            card={card}
            approvalNoteOpen={approvalNoteOpen}
            approvalNote={approvalNote}
            isSubmitting={isSubmitting}
            onOpenNote={() => {
              setApprovalNoteOpen(true);
            }}
            onChangeNote={handleChangeNote}
            onJumpToChat={onJumpToChat}
            onChooseOption={(optionId) => {
              handleChooseOption(optionId);
            }}
            onSkip={() => {
              handleSkip();
            }}
          />
        )}
        {cascadeId && (
          <div role="alert" data-testid="inline-card-error" className="mt-1.5 text-sm text-error">
            {cascadeId}
          </div>
        )}
      </div>
    );
  };
  PendingUserMessages = ({
    pendingUserInputs: pendingUserInputs,
    status: status,
    cascadeId: cascadeId,
    footer: footer,
  }) => {
    var { sendMessage: sendMessage, scrollContainerLayout: scrollContainerLayout } =
        useCortexStepHandler(),
      deleteQueuedMessage = useDeleteQueuedMessage(cascadeId);
    if (pendingUserInputs.length === 0) return null;
    var isIdle = status === cortexPb.CascadeRunStatus.IDLE;
    return (
      <div className="mt-2.5 flex flex-col gap-y-[22px]" data-testid="pending-user-messages">
        {pendingUserInputs.map(({ msgId: msgId, step: step, metadata: metadata }, index) => {
          var isLast = index === pendingUserInputs.length - 1;
          return (
            <div
              key={msgId || index}
              className="flex items-start"
              style={{
                minHeight:
                  isLast && scrollContainerLayout
                    ? formatTurnMinHeight(scrollContainerLayout.reservedOffsetPx)
                    : undefined,
              }}
            >
              <div
                data-turn-content={isLast ? "latest" : undefined}
                className="flex flex-col gap-0.5 w-full scroll-mt-4"
              >
                <div data-testid="user-message" className="mb-1">
                  <h5 className="sr-only select-none m-0" data-find-ignore>
                    You said
                  </h5>
                  <UserInputStepView
                    cascadeId={cascadeId}
                    step={step}
                    metadata={metadata}
                    queuedMessageDecoratorsProps={{
                      onDelete:
                        deleteQueuedMessage && msgId
                          ? () => void deleteQueuedMessage(msgId)
                          : undefined,
                      deliversThisRun: status === cortexPb.CascadeRunStatus.RUNNING,
                    }}
                  />
                </div>
                {isLast && footer}
                {isIdle && isLast && (
                  <div className="flex w-full justify-end">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => {
                        sendMessage({
                          type: 5,
                          cascadeId: cascadeId,
                        });
                      }}
                      className="mt-4"
                    >{`Send all (${pendingUserInputs.length})`}</Button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };
  ClearedStepNotice = () => (
    <div
      data-testid="cleared-step-notice"
      className="flex items-center gap-2.5 p-4 my-2 bg-secondary/50 border border-border rounded-md"
    >
      <SymbolIcon name="info" size={16} className="flex-shrink-0 text-secondary-foreground" />
      <p>
        This conversation grew too large, so the history before this point may be missing or
        incomplete.
      </p>
    </div>
  );
  DEFAULT_EMPTY_PENDING_USER_INPUTS = [];
  NOOP_FORK_PROPS = {
    forkTargets: [],
    fork: () => {},
  };
  ForkableConversationTurn = (props) =>
    useFeatureManager().get("conversationView")?.conversationForkingEnabled ? (
      <ForkableConversationTurn2 {...props} />
    ) : (
      <ConversationTurn {...props} {...NOOP_FORK_PROPS} />
    );
  ForkableConversationTurn2 = (props) => {
    var { forkTargets: forkTargets, fork: fork } = useTurnForkActions(
      props.container.steps,
      !props.container.isLatest
    );
    return <ConversationTurn {...props} forkTargets={forkTargets} fork={fork} />;
  };
  ConversationTurn = ({
    container: container,
    isRunning: isRunning,
    isSubtrajectory: isSubtrajectory,
    debugMode: debugMode,
    artifactUris: artifactUris,
    modifiedFileUris: modifiedFileUris,
    pendingUserInputs = DEFAULT_EMPTY_PENDING_USER_INPUTS,
    status: status,
    cascadeId: cascadeId,
    getSendMessageErrorInfo: getSendMessageErrorInfo,
    showClearedNotice: showClearedNotice,
    prevTurnLastBubbleDate: prevTurnLastBubbleDate,
    containerRefCallback: containerRefCallback,
    forkTargets: forkTargets,
    fork: fork,
    keepSubagentSteps: keepSubagentSteps,
    hideUserStep: hideUserStep,
    inlineCardLookup: inlineCardLookup,
    inlineCardsReadOnly: inlineCardsReadOnly,
    latestTurnFooter: latestTurnFooter,
  }) => {
    containerRefCallback = containerRefCallback?.(container);
    var userStep = container.steps.find((step) => step.step.case === "userInput"),
      nonUserSteps = React.useMemo(
        () => container.steps.filter((step) => step.step.case !== "userInput"),
        [container.steps]
      ),
      {
        verboseAgentChat: verboseAgentChat,
        getStepRendererConfig: getStepRendererConfig,
        sendMessage: sendMessage,
      } = useCortexStepHandler(),
      getVisibleChatItems = React.useCallback(
        (steps) =>
          extractVisibleChatItems(steps, {
            keepSubagentSteps: keepSubagentSteps,
          }).filter(
            (item) =>
              item.kind !== "subagent" ||
              getStepRendererConfig(item.step).isRendered(item.step, debugMode, verboseAgentChat)
          ),
        [keepSubagentSteps, getStepRendererConfig, debugMode, verboseAgentChat]
      ),
      visibleChatItems = React.useMemo(
        () => getVisibleChatItems(nonUserSteps),
        [nonUserSteps, getVisibleChatItems]
      ),
      lastIndex = visibleChatItems.findLastIndex((item) => item.kind !== "subagent"),
      lastClearedStep =
        showClearedNotice && container.lastClearedStepIdx !== undefined
          ? container.steps[container.lastClearedStepIdx]
          : undefined,
      clearedNoticeIndex = React.useMemo(() => {
        if (lastClearedStep !== undefined && lastClearedStep !== userStep) {
          var clearedStepIndex = nonUserSteps.indexOf(lastClearedStep);
          if (!(clearedStepIndex < 0))
            return getVisibleChatItems(nonUserSteps.slice(0, clearedStepIndex + 1)).length;
        }
      }, [nonUserSteps, lastClearedStep, userStep, getVisibleChatItems]),
      showThumbsUpDown =
        (showClearedNotice = !container.isLatest || status === cortexPb.CascadeRunStatus.IDLE) &&
        !isSubtrajectory &&
        lastIndex >= 0,
      {
        feedbackKind: feedbackKind,
        onThumbsClick: onThumbsClick,
        feedbackModal: feedbackModal,
        confirmationToast: confirmationToast,
      } = useResponseFeedback({
        steps: container.steps,
        isLatest: container.isLatest,
        showThumbsUpDown: showThumbsUpDown,
      }),
      userStepIndex = useFeatureManager().get("conversationView");
    isSubtrajectory = userStepIndex?.conversationForkingEnabled ?? false;
    userStepIndex = userStepIndex?.conversationForkingHistoricalStep ?? false;
    var canFork =
        showThumbsUpDown &&
        isSubtrajectory &&
        (container.isLatest || userStepIndex) &&
        container.steps.length > 0,
      { getLexicalEditor: getLexicalEditor } = React.useContext(InputBoxContext),
      getContextMenuItems = React.useCallback(
        (chatItem, isLastItem) => () => {
          var menuItems = [];
          if (chatItem.kind === "text" && chatItem.text) {
            menuItems.push({
              id: "copy-agent-message",
              label: "Copy",
              icon: <SymbolIcon name="content_copy" size={16} />,
              onClick: () => {
                copyTextToClipboard(chatItem.text).then(() => {
                  announceToScreenReader("Copied to clipboard");
                });
              },
            });
          }
          if (isLastItem && canFork && forkTargets.length > 0) {
            forkTargets.forEach((item) => {
              menuItems.push({
                id: `fork-${item.target}`,
                label: item.label,
                icon: <SymbolIcon name="fork_left" size={16} />,
                onClick: () => fork(item.target),
              });
            });
          }
          if (isLastItem && showThumbsUpDown && onThumbsClick) {
            menuItems.push({
              id: "feedback-good",
              label: "Good Response",
              checked: feedbackKind === "positive",
              icon: <SymbolIcon name="thumb_up" size={16} />,
              onClick: () => onThumbsClick("positive"),
            });
            menuItems.push({
              id: "feedback-bad",
              label: "Bad Response",
              checked: feedbackKind === "negative",
              icon: <SymbolIcon name="thumb_down" size={16} />,
              onClick: () => onThumbsClick("negative"),
            });
          }
          return menuItems;
        },
        [canFork, forkTargets, fork, showThumbsUpDown, onThumbsClick, feedbackKind]
      );
    isSubtrajectory =
      isRunning && container.isLatest
        ? container.steps.filter((step) => {
            if (
              step.status !== cortexPb.CortexStepStatus.WAITING ||
              getEffectiveStepCase(step) === "askQuestion"
            )
              return false;
            step = step.requestedInteraction?.interaction;
            return !(step?.case === "permission" && step.value?.resource);
          })
        : [];
    userStepIndex = getSourceStepIndex(userStep?.metadata);
    var date = hideUserStep ? undefined : getStepCreatedAt(userStep),
      showUserDateSeparator = shouldShowDateSeparator(date, prevTurnLastBubbleDate),
      lastBubbleDate = date ?? prevTurnLastBubbleDate,
      itemDates = visibleChatItems.map((date) => {
        date = getStepCreatedAt(date.step);
        var prevDate = lastBubbleDate;
        lastBubbleDate = date ?? lastBubbleDate;
        return {
          date: date,
          prevDate: prevDate,
        };
      });
    return (
      <div ref={containerRefCallback} className="flex flex-col w-full py-2 gap-3">
        {showUserDateSeparator && date && <ChatDateSeparator date={date} />}
        {!hideUserStep && userStep && userStep.step.case === "userInput" && (
          <div data-testid="user-message" className="w-full">
            <h5 className="sr-only select-none m-0" data-find-ignore>
              You said
            </h5>
            <UserInputStep
              userStep={userStep}
              userStepIndex={userStepIndex}
              sendError={getSendMessageErrorInfo(userStepIndex)}
            />
          </div>
        )}
        {lastClearedStep !== undefined && lastClearedStep === userStep && <ClearedStepNotice />}
        <div
          data-testid="agent-response"
          data-quotable="true"
          data-step-rows
          className="flex flex-col gap-1 w-full"
        >
          {(visibleChatItems.length > 0 || (container.isLatest && isRunning)) && (
            <h6 className="sr-only select-none m-0" data-find-ignore>
              {container.isLatest && isRunning ? "Agent working" : "Agent said"}
            </h6>
          )}
          {clearedNoticeIndex === 0 && <ClearedStepNotice />}
          {visibleChatItems.map((item, index) => {
            var { date: date, prevDate: prevDate } = itemDates[index],
              showDateSeparator = shouldShowDateSeparator(date, prevDate),
              position = shouldShowDateSeparator(itemDates[index + 1]?.date, date ?? prevDate),
              showClearedNoticeAfter =
                clearedNoticeIndex !== undefined && index === clearedNoticeIndex - 1,
              contextMenuItems = clearedNoticeIndex !== undefined && index === clearedNoticeIndex;
            contextMenuItems =
              index === 0 ||
              showDateSeparator ||
              contextMenuItems ||
              visibleChatItems[index - 1]?.kind === "subagent";
            position =
              index === visibleChatItems.length - 1 ||
              position ||
              showClearedNoticeAfter ||
              visibleChatItems[index + 1]?.kind === "subagent";
            position =
              contextMenuItems && position
                ? "single"
                : contextMenuItems
                  ? "first"
                  : position
                    ? "last"
                    : "middle";
            contextMenuItems = getContextMenuItems(item, index === lastIndex);
            var actions = date ? (
                <MessageTimestamp createdAt={item.step.metadata?.createdAt} />
              ) : undefined,
              instance = getSourceStepIndex(item.step.metadata);
            index = instance >= 0 ? `step-${instance}` : `pos-${index}`;
            var itemNode = null;
            if (item.kind === "text") {
              instance =
                inlineCardLookup.byStep.get(item.step) ??
                (instance >= 0 ? inlineCardLookup.byStepIndex.get(instance) : undefined);
              itemNode = (
                <AgentTextMessageBubble
                  step={item.step}
                  text={item.text}
                  inlineCard={
                    instance ? (
                      <MemoizedInlineCard
                        key={instance.cardKey}
                        instance={instance}
                        cascadeId={cascadeId}
                        surface="chat"
                        sendMessage={sendMessage}
                        readOnly={inlineCardsReadOnly}
                      />
                    ) : undefined
                  }
                  actions={actions}
                  contextMenuItems={contextMenuItems}
                  position={position}
                  getReplyEditor={item.text.trim() ? getLexicalEditor : undefined}
                />
              );
            } else {
              if (item.kind === "error") {
                itemNode = (
                  <AgentErrorMessageBubble
                    step={item.step}
                    actions={actions}
                    contextMenuItems={contextMenuItems}
                    position={position}
                  />
                );
              } else {
                if (item.kind === "image") {
                  itemNode = (
                    <AgentStepMessageBubble
                      step={item.step}
                      actions={actions}
                      contextMenuItems={contextMenuItems}
                      position={position}
                    />
                  );
                } else {
                  if (item.kind === "subagent") {
                    itemNode = <MemoizedCascadeStepItem step={item.step} debugMode={debugMode} />;
                  }
                }
              }
            }
            return (
              <React.Fragment key={index}>
                {showDateSeparator && date && <ChatDateSeparator date={date} />}
                {itemNode}
                {showClearedNoticeAfter && <ClearedStepNotice />}
              </React.Fragment>
            );
          })}
          {container.isLatest && (
            <AgentLiveStatusRow steps={container.steps} isRunning={isRunning} />
          )}
          {isSubtrajectory.map((step, index) => (
            <div
              key={step.metadata?.toolCall?.id || index}
              className="flex flex-col py-1 self-start w-full max-w-[90%]"
            >
              <MemoizedCascadeStepItem step={step} debugMode={debugMode} />
            </div>
          ))}
          {feedbackModal}
          {confirmationToast}
          {showClearedNotice && (
            <div
              data-testid="turn-cards-container"
              className="flex flex-col py-1 gap-1.5 self-start w-full"
            >
              <BubbleArtifactCardList
                artifactUris={artifactUris}
                isLatest={container.isLatest}
                modifiedFileUris={modifiedFileUris}
              />
            </div>
          )}
        </div>
        {container.isLatest && (
          <>
            {latestTurnFooter}
            <PendingUserMessages
              pendingUserInputs={pendingUserInputs}
              status={status}
              cascadeId={cascadeId}
            />
          </>
        )}
      </div>
    );
  };
  hasNonEmptyEditableInput = (element) =>
    element instanceof HTMLElement && !element.closest(".no-focus-agent-input")
      ? (element instanceof HTMLInputElement &&
          element.type !== "radio" &&
          element.type !== "checkbox") ||
        element instanceof HTMLTextAreaElement
        ? element.value.trim().length > 0
        : element.isContentEditable
          ? (element.textContent ?? "").trim().length > 0
          : false
      : false;
  getOptionShortcutKey = (optionId) => (optionId.length === 1 ? optionId : undefined);
  getNextOptionShortcutKey = (options) => {
    options = options[options.length - 1]?.id ?? "";
    return getOptionShortcutKey(options)
      ? String.fromCharCode(options.toUpperCase().charCodeAt(0) + 1)
      : undefined;
  };
  getQuestionOptionRowClassName = (isSelected, alignClass = "items-center", disabled = false) =>
    `flex ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"} ${alignClass} gap-2 rounded-lg pr-2 pl-1.5 py-1 focus-within:outline-none border ${isSelected ? "bg-secondary border-border" : disabled ? "!border-transparent" : "hover:bg-secondary !border-transparent"}`;
  QuestionOptionsList = ({
    entry: entry,
    selectedIds: selectedIds,
    writeIn: writeIn,
    writeInActive: writeInActive,
    animationKey: animationKey,
    direction = "forward",
    onToggle: onToggle,
    onClearSelections: onClearSelections,
    onWriteInChange: onWriteInChange,
    onWriteInActiveChange: onWriteInActiveChange,
    onNextNoWrap: onNextNoWrap,
    onConfirmSelection: onConfirmSelection,
    writeInLabel: writeInLabel,
    writeInPlaceholder: writeInPlaceholder,
    disabledOptionIds: disabledOptionIds,
    enableKeyboardShortcuts = true,
    trailingActions: trailingActions,
    disableMarkdown = false,
    suppressAutoFocus = false,
  }) => {
    var { renderers: renderers } = useCortexStepHandler(),
      Markdown = renderers.markdown,
      groupId = React.useId(),
      ref2 = React.useRef(""),
      {
        startStreaming: startStreaming,
        stopStreaming: stopStreaming,
        cancelStreaming: cancelStreaming,
        isStreaming: isStreaming,
        hasMicrophone: hasMicrophone,
        isAudioStreamingAvailable: isAudioStreamingAvailable,
      } = useVoiceDictation({
        onTranscriptChange: (transcript) => {
          transcript = transcript.trimEnd();
          var baseWriteIn = ref2.current;
          onWriteInChange(
            `${baseWriteIn}${baseWriteIn.length > 0 && transcript.length > 0 && !/\s$/.test(baseWriteIn) ? " " : ""}${transcript}`
          );
        },
      }),
      handleClick = () => {
        if (!writeInActive) {
          onWriteInActiveChange(true);
          if (!entry.isMultiSelect) {
            onClearSelections();
          }
        }
      };
    renderers = () => {
      ref2.current = writeIn;
      handleClick();
      if (document.hasFocus()) {
        ref.current?.focus();
      }
      startStreaming();
    };
    var handleStop = () => {
        stopStreaming();
        if (document.hasFocus()) {
          ref.current?.focus();
        }
      },
      [hoveredOptionId, setHoveredOptionId] = React.useState(null),
      ref = React.useRef(null),
      ref3 = React.useRef(writeInActive),
      ref4 = React.useRef(new Map()),
      ref5 = React.useRef(new Map()),
      ref6 = React.useRef(null);
    React.useEffect(() => {
      var V = ref3.current;
      if ((ref3.current = writeInActive)) {
        V = document.activeElement;
        var isInNoFocusInput = !!V?.closest(".no-focus-agent-input");
        if (!(
          (suppressAutoFocus && !isInNoFocusInput) ||
          !document.hasFocus() ||
          hasNonEmptyEditableInput(V)
        )) {
          ref.current?.focus();
        }
      } else if (V) cancelStreaming();
    }, [writeInActive, cancelStreaming, suppressAutoFocus]);
    var clientWidthRef = React.useRef(0);
    React.useEffect(() => {
      var textarea = ref.current;
      if (textarea) {
        if (textarea.clientWidth === 0) {
          clientWidthRef.current = 0;
        } else {
          clientWidthRef.current = textarea.clientWidth;
          if (writeIn) {
            textarea.style.height = "auto";
            textarea.style.height = `${textarea.scrollHeight}px`;
          } else {
            textarea.style.height = "";
          }
        }
      }
    }, [writeIn, animationKey]);
    React.useEffect(() => {
      var textarea = ref.current;
      if (textarea && typeof ResizeObserver !== "undefined") {
        clientWidthRef.current = textarea.clientWidth;
        var resizeObserver = new ResizeObserver(() => {
          if (textarea.clientWidth === 0) {
            clientWidthRef.current = 0;
          } else {
            if (textarea.clientWidth !== clientWidthRef.current) {
              clientWidthRef.current = textarea.clientWidth;
              if (textarea.value) {
                textarea.style.height = "auto";
                textarea.style.height = `${textarea.scrollHeight}px`;
              } else {
                textarea.style.height = "";
              }
            }
          }
        });
        resizeObserver.observe(textarea);
        return () => {
          resizeObserver.disconnect();
        };
      }
    }, [animationKey]);
    React.useEffect(
      () => () => {
        if (ref6.current) {
          clearTimeout(ref6.current);
        }
      },
      []
    );
    var firstSelectedId = selectedIds[0];
    React.useEffect(() => {
      var activeElement = document.activeElement,
        isInNoFocusInput = !!activeElement?.closest(".no-focus-agent-input");
      if (!(
        (suppressAutoFocus && !isInNoFocusInput) ||
        writeInActive ||
        firstSelectedId === undefined ||
        entry.isMultiSelect ||
        !document.hasFocus() ||
        (hasNonEmptyEditableInput(activeElement) && activeElement !== ref.current)
      )) {
        ref4.current.get(firstSelectedId)?.focus();
      }
    }, [firstSelectedId, writeInActive, entry.isMultiSelect, suppressAutoFocus]);
    var nextOptionShortcutKey = getNextOptionShortcutKey(entry.options);
    direction = direction === "back" ? "ask-slide-in-back" : "ask-slide-in-forward";
    return (
      <>
        <style>
          {
            "\n        @keyframes ask-slide-in-forward {\n          from { opacity: 0; transform: translateX(10px); }\n          to   { opacity: 1; transform: translateX(0); }\n        }\n        @keyframes ask-slide-in-back {\n          from { opacity: 0; transform: translateX(-10px); }\n          to   { opacity: 1; transform: translateX(0); }\n        }\n      "
          }
        </style>
        <TooltipProvider2 delay={200}>
          <div
            key={animationKey}
            role={entry.isMultiSelect ? undefined : "radiogroup"}
            className="flex flex-col gap-0.5 outline-none"
            style={{
              animation: `${direction} 200ms ease-out both`,
            }}
          >
            {entry.options.map((option) => {
              var checked = selectedIds.includes(option.id),
                htmlFor = `ask-opt-${groupId}-${option.id}`,
                id = `ask-opt-tooltip-${groupId}-${option.id}`,
                disabledReason = disabledOptionIds?.get(option.id),
                disabled = !!disabledReason,
                optionShortcutKey = getOptionShortcutKey(option.id);
              return (
                <div key={option.id}>
                  <HoverOverlay
                    open={hoveredOptionId === option.id}
                    onOpenChange={(isOpen) => {
                      if (isOpen) {
                        if (
                          (isOpen = ref5.current.get(option.id)) &&
                          isOpen.scrollHeight > isOpen.clientHeight
                        ) {
                          setHoveredOptionId(option.id);
                        }
                      } else {
                        setHoveredOptionId((prev) => (prev === option.id ? null : prev));
                      }
                    }}
                  >
                    <HoverOverlayTrigger asChild>
                      <label
                        htmlFor={htmlFor}
                        data-testid="ask-question-option"
                        data-tooltip-id={disabled ? id : undefined}
                        onDoubleClick={() => {
                          if (!(disabled || entry.isMultiSelect)) {
                            if (ref6.current) {
                              clearTimeout(ref6.current);
                              ref6.current = null;
                            }
                            onConfirmSelection?.();
                          }
                        }}
                        className={`select-none ${getQuestionOptionRowClassName(checked, "items-center", disabled)}`}
                      >
                        <input
                          id={htmlFor}
                          ref={(inputEl) => {
                            if (inputEl) {
                              ref4.current.set(option.id, inputEl);
                            } else {
                              ref4.current.delete(option.id);
                            }
                          }}
                          type={entry.isMultiSelect ? "checkbox" : "radio"}
                          name={`ask-question-${groupId}`}
                          value={option.id}
                          checked={checked}
                          disabled={disabled}
                          onChange={() => {
                            if (!disabled) {
                              if (!entry.isMultiSelect && writeInActive) {
                                ref3.current = false;
                                cancelStreaming();
                                onWriteInActiveChange(false);
                              }
                              onToggle(option.id);
                              if (!entry.isMultiSelect) {
                                if (ref6.current) {
                                  clearTimeout(ref6.current);
                                }
                                ref6.current = setTimeout(() => onNextNoWrap?.(), 200);
                              }
                            }
                          }}
                          className="peer sr-only focus:outline-none"
                        />
                        {enableKeyboardShortcuts && optionShortcutKey && (
                          <div
                            data-testid="ask-question-shortcut-badge"
                            className="rounded bg-border shrink-0 select-none w-4 h-4 flex items-center justify-center"
                          >
                            <span className="font-mono text-sm text-secondary-foreground">
                              {optionShortcutKey}
                            </span>
                          </div>
                        )}
                        <div
                          ref={(optionTextEl) => {
                            if (optionTextEl) {
                              ref5.current.set(option.id, optionTextEl);
                            } else {
                              ref5.current.delete(option.id);
                            }
                          }}
                          data-testid="ask-question-option-text"
                          className={`min-w-0 break-words line-clamp-3 ${checked ? "" : "text-secondary-foreground"}`}
                        >
                          {disableMarkdown ? (
                            option.text
                          ) : (
                            <Markdown
                              className={
                                "!contents !leading-[inherit] [&_p]:!my-0 [&_ol]:!my-0 [&_ul]:!my-0 [&_li]:!my-0 [&_h1]:!my-0 [&_h2]:!my-0 [&_h3]:!my-0 [&_h4]:!my-0"
                              }
                              disableMath
                            >
                              {option.text}
                            </Markdown>
                          )}
                        </div>
                      </label>
                    </HoverOverlayTrigger>
                    <HoverOverlayPortal>
                      <HoverOverlayPositioner
                        side={disabled ? "bottom" : "top"}
                        align="start"
                        sideOffset={6}
                      >
                        <HoverOverlayPopup
                          size="sm"
                          className="w-auto max-w-[min(28rem,85vw)] break-words"
                        >
                          <div data-testid="ask-question-option-hover-card">
                            {disableMarkdown ? (
                              option.text
                            ) : (
                              <Markdown
                                className={
                                  "!leading-[inherit] [&_p]:!my-0 [&_ol]:!my-0 [&_ul]:!my-0 [&_li]:!my-0 [&_h1]:!my-0 [&_h2]:!my-0 [&_h3]:!my-0 [&_h4]:!my-0"
                                }
                                disableMath
                              >
                                {option.text}
                              </Markdown>
                            )}
                          </div>
                        </HoverOverlayPopup>
                      </HoverOverlayPositioner>
                    </HoverOverlayPortal>
                  </HoverOverlay>
                  {disabled && (
                    <CompactTooltipBaseUi id={id} place="top">
                      {disabledReason}
                    </CompactTooltipBaseUi>
                  )}
                </div>
              );
            })}
            <div className="flex flex-wrap items-end gap-1.5">
              <label
                htmlFor={`ask-opt-${groupId}-__write_in__`}
                className={`flex-1 basis-56 min-w-0 ${getQuestionOptionRowClassName(writeInActive, "items-baseline")}`}
              >
                <input
                  id={`ask-opt-${groupId}-__write_in__`}
                  ref={(inputEl) => {
                    if (inputEl) {
                      ref4.current.set("__write_in__", inputEl);
                    } else {
                      ref4.current.delete("__write_in__");
                    }
                  }}
                  type={entry.isMultiSelect ? "checkbox" : "radio"}
                  name={`ask-question-${groupId}`}
                  value="__write_in__"
                  checked={writeInActive}
                  onChange={() => {
                    var nextWriteInActive = !writeInActive;
                    if (!nextWriteInActive) {
                      ref3.current = false;
                      cancelStreaming();
                    }
                    onWriteInActiveChange(nextWriteInActive);
                    if (nextWriteInActive) {
                      if (!entry.isMultiSelect) {
                        onClearSelections();
                      }
                      if (document.hasFocus()) {
                        ref.current?.focus();
                      }
                    }
                  }}
                  className="peer sr-only focus:outline-none"
                />
                {enableKeyboardShortcuts && nextOptionShortcutKey && (
                  <div
                    data-testid="ask-question-writein-shortcut-badge"
                    className="rounded bg-border shrink-0 select-none w-4 h-4 flex items-center justify-center"
                  >
                    <span className="font-mono text-sm text-secondary-foreground">
                      {nextOptionShortcutKey}
                    </span>
                  </div>
                )}
                <div className="flex gap-1 flex-1 min-w-0 items-baseline">
                  {writeInLabel && (
                    <span className={writeInActive ? "" : "text-secondary-foreground"}>
                      {writeInLabel}
                    </span>
                  )}
                  <textarea
                    ref={ref}
                    data-testid="ask-question-writein"
                    value={writeIn}
                    onClick={handleClick}
                    onChange={(event) => {
                      handleClick();
                      onWriteInChange(event.target.value);
                    }}
                    onKeyDown={(event) => {
                      if (!(event.key !== "Enter" || event.shiftKey)) {
                        event.preventDefault();
                      }
                    }}
                    className="min-w-0 flex-1 text-foreground placeholder:text-placeholder shadow-none outline-none focus:outline-none !border-none resize-none overflow-y-auto max-h-32 bg-transparent no-focus-ring p-0"
                    placeholder={writeInPlaceholder ?? "Other (write your answer)"}
                    rows={1}
                  />
                </div>
                {isAudioStreamingAvailable && hasMicrophone && (
                  <div
                    className="shrink-0 self-center flex items-center -my-1"
                    onClick={(event) => {
                      event.stopPropagation();
                    }}
                  >
                    <VoiceRecordButton
                      data-testid="ask-question-writein-mic"
                      isRecording={isStreaming}
                      onStart={renderers}
                      onStop={handleStop}
                    />
                  </div>
                )}
              </label>
              {trailingActions && (
                <div className="flex items-center gap-1 shrink-0 ml-auto pb-0.5">
                  {trailingActions}
                </div>
              )}
            </div>
          </div>
        </TooltipProvider2>
      </>
    );
  };
  InteractiveQuestionCard = ({
    questions: questions,
    questionNodes: questionNodes,
    selections: selections,
    writeIns: writeIns,
    clampedIdx: clampedIdx,
    count: count,
    handlePrev: handlePrev,
    handleNext: handleNext,
    handlePeekNext: handlePeekNext,
    handleSubmit: handleSubmit,
    handleSkip: handleSkip,
    handleSkipAll: handleSkipAll,
    animationKey: animationKey,
    onToggle: onToggle,
    onClearSelections: onClearSelections,
    onWriteInChange: onWriteInChange,
    onWriteInActiveChange: onWriteInActiveChange,
    onNextNoWrap: onNextNoWrap,
    writeInActive: writeInActive,
    writeInLabel: writeInLabel,
    writeInPlaceholder: writeInPlaceholder,
    headerIcon: headerIcon,
    headerInputSlot: headerInputSlot,
    toolName: toolName,
    permissionAction: permissionAction,
    disabledOptionIds: disabledOptionIds,
    enableKeyboardShortcuts = true,
    collapsible = false,
    onDismiss: onDismiss,
    disableMarkdown: disableMarkdown,
    suppressAutoFocus = false,
  }) => {
    var { renderers: renderers, inputBoxRef: inputBoxRef } = useCortexStepHandler(),
      Markdown = renderers.markdown,
      ref = React.useRef(null),
      ref2 = React.useRef(null),
      [isCollapsed, setIsCollapsed] = React.useState(false),
      id = React.useId(),
      id2 = React.useId(),
      id3 = React.useId(),
      id4 = React.useId();
    handlePeekNext = handlePeekNext ?? handleNext;
    var latestRef4 = useLatestRef4(isCollapsed),
      latestRef42 = useLatestRef4(handlePrev),
      latestRef43 = useLatestRef4(handleNext),
      latestRef44 = useLatestRef4(handlePeekNext),
      latestRef45 = useLatestRef4(clampedIdx),
      latestRef46 = useLatestRef4(questions),
      latestRef47 = useLatestRef4(handleSubmit),
      latestRef48 = useLatestRef4(handleSkip),
      latestRef49 = useLatestRef4(handleSkipAll),
      selectionsRef = useLatestRef4(selections),
      writeInsRef = useLatestRef4(writeIns),
      onToggleRef = useLatestRef4(onToggle),
      onClearSelectionsRef = useLatestRef4(onClearSelections),
      onWriteInActiveChangeRef = useLatestRef4(onWriteInActiveChange),
      onNextNoWrapRef = useLatestRef4(onNextNoWrap),
      writeInActiveRef = useLatestRef4(writeInActive),
      onDismissRef = useLatestRef4(onDismiss),
      disabledOptionIdsRef = useLatestRef4(disabledOptionIds);
    handleSkipAll = useKeybindingMatcher("cancelInvocation");
    var cancelMatcherRef = useLatestRef4(handleSkipAll);
    handleSkipAll = useKeybindingLabel(
      onDismiss && enableKeyboardShortcuts ? "cancelInvocation" : undefined
    );
    var { getLexicalEditor: getLexicalEditor } = React.useContext(InputBoxContext),
      resolveLexicalEditor = React.useCallback(
        () => inputBoxRef.current?.lexicalRef.current ?? getLexicalEditor(),
        [inputBoxRef, getLexicalEditor]
      ),
      ref3 = React.useRef(animationKey),
      ref4 = React.useRef(clampedIdx),
      ref5 = React.useRef(false);
    if (!(
      (animationKey === ref3.current && clampedIdx === ref4.current) ||
      !ref.current?.contains(document.activeElement)
    )) {
      ref5.current = true;
    }
    React.useEffect(() => {
      ref3.current = animationKey;
      ref4.current = clampedIdx;
      var hadFocusBeforeChange = ref5.current;
      ref5.current = false;
      if (enableKeyboardShortcuts && !isCollapsed && document.hasFocus()) {
        var activeElement = document.activeElement,
          isFocusInside = !!ref.current?.contains(activeElement);
        if (
          (!suppressAutoFocus || isFocusInside || hadFocusBeforeChange) &&
          ((activeElement !== null && activeElement === ref2.current) ||
            (!isFocusInside && !hasNonEmptyEditableInput(activeElement)))
        ) {
          ref.current?.focus({
            preventScroll: true,
          });
        }
      }
    }, [animationKey, clampedIdx, enableKeyboardShortcuts, isCollapsed, suppressAutoFocus]);
    useCancelInvocationSuppressor(
      (target) =>
        !!latestRef46.current[latestRef45.current] &&
        target instanceof Node &&
        (!!ref.current?.contains(target) || target === document.body),
      enableKeyboardShortcuts && !!onDismiss
    );
    React.useEffect(() => {
      if (enableKeyboardShortcuts) {
        var handleKeyDown = (event) => {
          var currentQuestion = latestRef46.current[latestRef45.current];
          if (currentQuestion && !event.isComposing) {
            var db = event.target,
              gb = ref.current?.contains(db),
              isTargetBody = db === document.body;
            if (gb || isTargetBody) {
              gb = () => {
                if (
                  document.hasFocus() &&
                  (isTargetBody || ref.current?.contains(document.activeElement))
                ) {
                  ref.current?.focus({
                    preventScroll: true,
                  });
                }
              };
              var jb =
                  (event.key === "ArrowUp" || event.key === "ArrowDown") &&
                  !currentQuestion.isMultiSelect,
                ab = (db.tagName === "INPUT" && db.type === "text") || db.tagName === "TEXTAREA";
              if (onDismissRef.current && cancelMatcherRef.current(event)) {
                event.preventDefault();
                event.stopPropagation();
                onDismissRef.current();
              } else if (!latestRef4.current) {
                if (ab) {
                  if (event.key === "Escape") {
                    event.preventDefault();
                    if (event.metaKey || event.ctrlKey) {
                      latestRef49.current();
                    } else {
                      if (latestRef45.current < latestRef46.current.length - 1) {
                        gb();
                      }
                      latestRef48.current();
                    }
                    return;
                  }
                  if (event.key === "Enter") {
                    if (event.metaKey || event.ctrlKey) return;
                    if (!event.shiftKey) {
                      currentQuestion =
                        db instanceof HTMLInputElement || db instanceof HTMLTextAreaElement
                          ? db.value
                          : "";
                      if (latestRef45.current === latestRef46.current.length - 1) {
                        event.preventDefault();
                        if (
                          (selectionsRef.current?.[latestRef45.current]?.length ?? 0) > 0 ||
                          (currentQuestion ?? "") !== ""
                        )
                          latestRef47.current();
                      } else {
                        event.preventDefault();
                        if (
                          (selectionsRef.current?.[latestRef45.current]?.length ?? 0) > 0 ||
                          (currentQuestion ?? "") !== ""
                        ) {
                          gb();
                          onNextNoWrapRef.current();
                        }
                      }
                      return;
                    }
                    if (event.shiftKey && db.tagName === "TEXTAREA") return;
                  } else if (!(
                    (db.tagName === "INPUT" && jb) ||
                    (db.tagName === "TEXTAREA" &&
                      jb &&
                      (event.metaKey ||
                        event.ctrlKey ||
                        (event.key === "ArrowUp" &&
                          db.selectionStart === 0 &&
                          db.selectionEnd === 0) ||
                        (event.key === "ArrowDown" &&
                          db.selectionStart === db.value.length &&
                          db.selectionEnd === db.value.length)))
                  ))
                    return;
                }
                if (!db.isContentEditable)
                  if (event.key === "ArrowLeft") {
                    event.preventDefault();
                    gb();
                    latestRef42.current();
                  } else if (event.key === "ArrowRight") {
                    event.preventDefault();
                    gb();
                    latestRef44.current();
                  } else {
                    jb = currentQuestion.options.length + 1;
                    if (
                      (event.key !== "ArrowUp" && event.key !== "ArrowDown") ||
                      currentQuestion.isMultiSelect
                    ) {
                      var upperKey = event.key.toUpperCase();
                      jb = currentQuestion.options.find(
                        (option) => option.id.toUpperCase() === upperKey
                      );
                      if (!jb || event.metaKey || event.ctrlKey || event.altKey) {
                        gb = getNextOptionShortcutKey(currentQuestion.options);
                        if (
                          !gb ||
                          upperKey !== gb ||
                          event.metaKey ||
                          event.ctrlKey ||
                          event.altKey
                        ) {
                          currentQuestion =
                            typeof window !== "undefined" && window.getSelection()?.toString();
                          currentQuestion =
                            event.key.toLowerCase() === "c" && event.ctrlKey && !currentQuestion;
                          if (event.key === "Escape" || currentQuestion) {
                            event.preventDefault();
                            if (event.metaKey || event.ctrlKey) {
                              latestRef49.current();
                            } else {
                              latestRef48.current();
                            }
                          } else {
                            if (!(event.key !== "Enter" || db.closest("button"))) {
                              gb = event.metaKey || event.ctrlKey;
                              currentQuestion =
                                latestRef45.current === latestRef46.current.length - 1;
                              if (!(gb || gb)) {
                                event.preventDefault();
                                event = latestRef45.current;
                                if (
                                  (selectionsRef.current?.[event]?.length ?? 0) > 0 ||
                                  (writeInsRef.current?.[event] ?? "") !== ""
                                ) {
                                  if (currentQuestion) {
                                    latestRef47.current();
                                  } else {
                                    latestRef43.current();
                                  }
                                }
                              }
                            }
                          }
                        } else {
                          event.preventDefault();
                          onWriteInActiveChangeRef.current?.(true);
                          if (!currentQuestion.isMultiSelect) {
                            onClearSelectionsRef.current?.();
                          }
                          if (document.hasFocus()) {
                            ref.current
                              ?.querySelector('[data-testid="ask-question-writein"]')
                              ?.focus();
                          }
                        }
                      } else {
                        event.preventDefault();
                        if (!disabledOptionIdsRef.current?.has(jb.id)) {
                          gb();
                          event = selectionsRef.current?.[latestRef45.current]?.includes(jb.id);
                          onToggleRef.current?.(jb.id);
                          if (!currentQuestion.isMultiSelect) {
                            onWriteInActiveChangeRef.current?.(false);
                            if (event) {
                              latestRef47.current();
                            } else {
                              setTimeout(() => {
                                onNextNoWrapRef.current?.();
                              }, 200);
                            }
                          }
                        }
                      }
                    } else {
                      event.preventDefault();
                      let selectedOptionId = (selectionsRef.current?.[latestRef45.current] ??
                        [])[0];
                      db = writeInActiveRef.current(latestRef45.current);
                      ab = -1;
                      if (db) {
                        ab = currentQuestion.options.length;
                      } else {
                        if (selectedOptionId) {
                          ab = currentQuestion.options.findIndex(
                            (option) => option.id === selectedOptionId
                          );
                        }
                      }
                      let delta = event.key === "ArrowDown" ? 1 : -1,
                        nextIndex = ab;
                      for (
                        ab === -1
                          ? (nextIndex = event.key === "ArrowDown" ? 0 : jb - 1)
                          : (nextIndex = ab + delta);
                        nextIndex >= 0 &&
                        nextIndex < currentQuestion.options.length &&
                        disabledOptionIdsRef.current?.has(currentQuestion.options[nextIndex].id);
                      )
                        nextIndex += delta;
                      if (nextIndex < 0 || nextIndex > jb - 1) nextIndex = ab;
                      if (nextIndex !== ab) {
                        if (nextIndex === currentQuestion.options.length) {
                          onWriteInActiveChangeRef.current?.(true);
                          onClearSelectionsRef.current?.();
                          setTimeout(() => {
                            ref.current
                              ?.querySelector('[data-testid="ask-question-writein"]')
                              ?.focus();
                          }, 0);
                        } else {
                          gb();
                          event = currentQuestion.options[nextIndex].id;
                          onToggleRef.current?.(event);
                          if (db) {
                            onWriteInActiveChangeRef.current?.(false);
                            event = document.activeElement;
                            if (
                              ((event instanceof HTMLInputElement && event.type === "text") ||
                                event instanceof HTMLTextAreaElement) &&
                              ref.current?.contains(event)
                            ) {
                              event.blur();
                            }
                          }
                        }
                      }
                    }
                  }
              }
            }
          }
        };
        document.addEventListener("keydown", handleKeyDown);
        return () => {
          document.removeEventListener("keydown", handleKeyDown);
          if (document.hasFocus() && document.activeElement === document.body) {
            let lexicalEditor = resolveLexicalEditor();
            if (lexicalEditor) {
              focusEditorWithoutScroll(lexicalEditor);
            }
          }
        };
      }
    }, [
      ref,
      latestRef4,
      latestRef42,
      latestRef43,
      latestRef44,
      latestRef45,
      latestRef46,
      latestRef47,
      latestRef49,
      latestRef48,
      onClearSelectionsRef,
      onNextNoWrapRef,
      onToggleRef,
      onWriteInActiveChangeRef,
      selectionsRef,
      writeInsRef,
      writeInActiveRef,
      onDismissRef,
      disabledOptionIdsRef,
      cancelMatcherRef,
      resolveLexicalEditor,
      enableKeyboardShortcuts,
    ]);
    questions = questions[clampedIdx];
    if (!questions) return null;
    var hasAnswer =
        (selections[clampedIdx]?.length ?? 0) > 0 || (writeIns[clampedIdx] ?? "") !== "",
      isLastQuestion = clampedIdx === count - 1,
      handleClick = () => {
        if (isLastQuestion) {
          handleSubmit();
        } else {
          handleNext();
        }
      },
      size = questions.isMultiSelect ? "md" : "sm";
    handleSkip = (
      <>
        <Button
          variant="ghost"
          size={size}
          onClick={handleSkip}
          data-testid="interaction-skip-button"
          data-tooltip-id={id2}
        >
          Skip
        </Button>
        <Button
          variant="primary"
          size={size}
          onClick={handleClick}
          disabled={!hasAnswer}
          data-testid="interaction-continue-button"
          data-tooltip-id={id}
        >
          {isLastQuestion ? "Submit" : "Continue"}
          {enableKeyboardShortcuts && (
            <span className="text-sm opacity-50 font-normal tracking-tight">
              {formatKeybinding({
                key: "Enter",
              })}
            </span>
          )}
        </Button>
        <CompactTooltipBaseUi id={id} place="top">
          {isLastQuestion
            ? `Submit${
                enableKeyboardShortcuts
                  ? ` (${formatKeybinding({
                      key: "Enter",
                    })})`
                  : ""
              }`
            : `Continue${
                enableKeyboardShortcuts
                  ? ` (${formatKeybinding({
                      key: "Enter",
                    })})`
                  : ""
              }`}
        </CompactTooltipBaseUi>
        <CompactTooltipBaseUi id={id2} place="top">
          {enableKeyboardShortcuts
            ? `Skip (${formatKeybinding({
                key: "Escape",
              })}), Skip All (${formatKeybinding({
                mod: true,
                key: "Escape",
              })})`
            : "Skip"}
        </CompactTooltipBaseUi>
      </>
    );
    disableMarkdown = disableMarkdown ?? (toolName === "ask_permission" || !!permissionAction);
    return (
      <div
        ref={ref}
        className={joinClassNames(
          "outline-none flex flex-col no-focus-ring no-focus-agent-input",
          isCollapsed ? "gap-0" : "gap-2"
        )}
        tabIndex={-1}
      >
        <div className="flex flex-col gap-1 py-1">
          <div
            className={joinClassNames(
              "flex justify-between gap-1 px-1",
              isCollapsed ? "items-center" : "items-start"
            )}
          >
            <div
              className={joinClassNames(
                "flex-1 flex gap-1.5 min-w-0",
                isCollapsed ? "items-center" : "items-start"
              )}
            >
              {(headerIcon || toolName) && (
                <div
                  data-testid="ask-question-header-icon"
                  className="p-0.5 flex items-center justify-center min-h-[21px]"
                >
                  {headerIcon ?? (
                    <AgentStatusIcon
                      isPendingUserInteraction
                      toolName={toolName}
                      permissionAction={permissionAction}
                      isLoading={false}
                      isUnread={false}
                      showPingAnimation={false}
                    />
                  )}
                </div>
              )}
              <div
                className={joinClassNames(
                  "flex-1 flex items-baseline gap-x-1.5 min-w-0",
                  isCollapsed ? "flex-nowrap overflow-hidden" : "flex-wrap"
                )}
              >
                <div
                  data-testid="ask-question-header-text"
                  className={joinClassNames(
                    "min-w-0 break-words [&_p]:!my-0 [&_ol]:!my-0 [&_ul]:!my-0 [&_li]:!my-0 [&_h1]:!my-0 [&_h2]:!my-0 [&_h3]:!my-0 [&_h4]:!my-0",
                    isCollapsed ? "line-clamp-1" : "flex"
                  )}
                >
                  {questionNodes?.[clampedIdx] ?? (
                    <Markdown
                      className={joinClassNames("min-w-0 break-words", isCollapsed && "!contents")}
                    >
                      {questions.question ?? ""}
                    </Markdown>
                  )}
                </div>
                {questions.isMultiSelect && (
                  <span className="bg-secondary rounded-full px-1.5 h-5 text-sm font-medium text-secondary-foreground whitespace-nowrap shrink-0 flex items-center">
                    Multi-select
                  </span>
                )}
              </div>
            </div>
            {count > 1 && (
              <div className="flex items-center gap-1 shrink-0">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handlePrev}
                  disabled={clampedIdx === 0}
                  aria-label="Previous question"
                >
                  <SymbolIcon name="arrow_back" size={16} />
                </Button>
                <span
                  data-testid="ask-question-progress"
                  className="text-sm text-secondary-foreground whitespace-nowrap tabular-nums"
                >
                  {clampedIdx + 1}/{count}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handlePeekNext}
                  disabled={clampedIdx === count - 1}
                  aria-label="Next question"
                >
                  <SymbolIcon name="arrow_forward" size={16} />
                </Button>
              </div>
            )}
            {collapsible && (
              <>
                <Button
                  ref={ref2}
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsCollapsed((prev) => !prev)}
                  aria-label={isCollapsed ? "Expand questionnaire" : "Collapse questionnaire"}
                  aria-expanded={!isCollapsed}
                  data-testid="ask-question-collapse-button"
                  data-tooltip-id={id3}
                >
                  <SymbolIcon
                    name="keyboard_arrow_up"
                    size={16}
                    className={joinClassNames(
                      "transition-transform duration-150",
                      !isCollapsed && "rotate-180"
                    )}
                  />
                </Button>
                <CompactTooltipBaseUi id={id3} place="top">
                  {isCollapsed ? "Expand Questionnaire" : "Collapse Questionnaire"}
                </CompactTooltipBaseUi>
              </>
            )}
            {onDismiss && (
              <>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={onDismiss}
                  aria-label="Cancel questionnaire"
                  data-testid="ask-question-dismiss-button"
                  data-tooltip-id={id4}
                >
                  <SymbolIcon name="close" size={16} />
                </Button>
                <CompactTooltipBaseUi id={id4} place="top">
                  {enableKeyboardShortcuts && handleSkipAll
                    ? `Cancel Questionnaire and Stop the Agent (${handleSkipAll})`
                    : "Cancel Questionnaire and Stop the Agent"}
                </CompactTooltipBaseUi>
              </>
            )}
          </div>
          {!isCollapsed && headerInputSlot}
        </div>
        <AnimatedCollapse shouldShow={!isCollapsed} durationMs={200}>
          <div className="flex flex-col gap-2">
            <QuestionOptionsList
              key={clampedIdx}
              entry={questions}
              selectedIds={selections[clampedIdx] ?? []}
              writeIn={writeIns[clampedIdx] ?? ""}
              writeInActive={writeInActive(clampedIdx) ?? false}
              animationKey={animationKey}
              onToggle={onToggle}
              onClearSelections={onClearSelections}
              onWriteInChange={onWriteInChange}
              onWriteInActiveChange={onWriteInActiveChange}
              onNextNoWrap={onNextNoWrap}
              onConfirmSelection={handleClick}
              writeInLabel={writeInLabel}
              writeInPlaceholder={writeInPlaceholder}
              disabledOptionIds={disabledOptionIds}
              enableKeyboardShortcuts={enableKeyboardShortcuts}
              trailingActions={questions.isMultiSelect ? undefined : handleSkip}
              disableMarkdown={disableMarkdown}
              suppressAutoFocus={suppressAutoFocus}
            />
            {questions.isMultiSelect && (
              <div className="flex items-center justify-end gap-1 p-0.5">{handleSkip}</div>
            )}
          </div>
        </AnimatedCollapse>
      </div>
    );
  };
  BATTLE_WINNER_SURVEY_REASONS =
    "Better instruction following;Better solution & code;More thorough research;The other model hallucinated;Clearer writing & artifacts;Faster response".split(
      ";"
    );
  BattleWinnerSurveyCard = ({ onSubmit: onSubmit, onSkip: onSkip }) => {
    var [selectedIds, setSelectedIds] = React.useState([]),
      [writeInText, handleWriteInChange] = React.useState(""),
      [isWriteInActive, handleWriteInActiveChange] = React.useState(false),
      questionEntry = React.useMemo(
        () =>
          create(cortexPb.AskQuestionEntrySchema, {
            question: "Why did you choose this response?",
            options: BATTLE_WINNER_SURVEY_REASONS.map((text, index) =>
              create(cortexPb.AskQuestionOptionSchema, {
                id: String(index + 1),
                text: text,
              })
            ),
            isMultiSelect: true,
          }),
        []
      ),
      disabledOptionIds = React.useMemo(() => {
        var map = new Map();
        if (selectedIds.length >= 2)
          for (let option of questionEntry.options) {
            if (!selectedIds.includes(option.id)) map.set(option.id, "Pick at most 2 reasons");
          }
        return map;
      }, [questionEntry, selectedIds]);
    return (
      <div
        data-testid="battle-winner-survey"
        className="relative flex flex-col p-px rounded-2xl bg-card-border w-full animate-in fade-in duration-200 shadow-lg"
      >
        <div className="relative flex flex-col p-2 rounded-[calc(theme(borderRadius.2xl)-1px)] bg-card">
          <InteractiveQuestionCard
            questions={[questionEntry]}
            selections={[selectedIds]}
            writeIns={[writeInText]}
            enableKeyboardShortcuts={false}
            clampedIdx={0}
            count={1}
            handlePrev={() => {}}
            handleNext={() => {}}
            handleSubmit={() => {
              var reasons = selectedIds
                  .map((item) => BATTLE_WINNER_SURVEY_REASONS[Number(item) - 1])
                  .filter((item) => !!item),
                writeIn = writeInText.trim();
              if (!(reasons.length === 0 && writeIn === "")) {
                onSubmit({
                  reasons: reasons,
                  writeIn: writeIn,
                });
              }
            }}
            handleSkip={onSkip}
            handleSkipAll={onSkip}
            animationKey={0}
            disabledOptionIds={disabledOptionIds}
            writeInPlaceholder="Something else (optional)"
            onToggle={(optionId) => {
              setSelectedIds((prev) =>
                prev.includes(optionId)
                  ? prev.filter((item) => item !== optionId)
                  : prev.length >= 2
                    ? prev
                    : [...prev, optionId]
              );
            }}
            onClearSelections={() => {
              setSelectedIds([]);
            }}
            onWriteInChange={handleWriteInChange}
            onWriteInActiveChange={handleWriteInActiveChange}
            onNextNoWrap={() => {}}
            writeInActive={() => isWriteInActive}
          />
        </div>
      </div>
    );
  };
  BattleWinnerSurvey = ({ cascadeId: cascadeId }) => {
    var {
      pendingSurveyBattleId: pendingSurveyBattleId,
      submitBattleWinnerSurvey: submitBattleWinnerSurvey,
      dismissBattleWinnerSurvey: dismissBattleWinnerSurvey,
    } = useBattleWinnerSurvey(cascadeId);
    return pendingSurveyBattleId ? (
      <div className="pt-3">
        <BattleWinnerSurveyCard
          onSubmit={submitBattleWinnerSurvey}
          onSkip={dismissBattleWinnerSurvey}
        />
      </div>
    ) : null;
  };
  TurnChangedFilesCard = ({
    turnDiff: turnDiff,
    onReviewChanges: onReviewChanges,
    workspaceUri: workspaceUri,
    hideDiffViews = false,
  }) => {
    var [isExpanded, setIsExpanded] = React.useState(false),
      [isReviewHovered, setIsReviewHovered] = React.useState(false),
      { scrollRef: scrollRef, overflow: overflow, onScroll: onScroll } = useScrollOverflow(),
      { stepHandler: stepHandler } = useCortexStepHandler(),
      { logEvent: logEvent } = stepHandler ?? {},
      changedFiles = React.useMemo(
        () =>
          Object.entries(turnDiff.fileDiffs)
            .filter(([, diff]) => !diff.isArtifactFile)
            .map(([rawUri, diff]) => ({
              uri: normalizeUri2(rawUri),
              diff: diff,
            })),
        [turnDiff]
      ),
      length = changedFiles.length,
      { totalAdditions: totalAdditions, totalDeletions: totalDeletions } = React.useMemo(() => {
        var totalAdditions = 0,
          totalDeletions = 0;
        for (let [, diffEntry] of Object.entries(turnDiff.fileDiffs)) {
          let fileDiff = diffEntry;
          if (!fileDiff.isArtifactFile) {
            totalAdditions += fileDiff.additions ?? 0;
            totalDeletions += fileDiff.deletions ?? 0;
          }
        }
        return {
          totalAdditions: totalAdditions,
          totalDeletions: totalDeletions,
        };
      }, [turnDiff]);
    return length === 0 ? null : (
      <div data-testid="changed-files-card" className="flex flex-col w-full select-none">
        <div
          data-testid="changed-files-card-header"
          className={joinClassNames(
            "flex flex-wrap items-center justify-between pl-3 p-2 border files-changed-header gap-1 transition-colors duration-200",
            isExpanded ? "rounded-t-xl" : "rounded-xl",
            isReviewHovered ? "" : "cursor-pointer hover:bg-muted active:bg-secondary/80"
          )}
          onClick={() => {
            setIsExpanded(!isExpanded);
            logEvent?.("changed_files_card_toggle_expand", {
              extra: {
                expanded: String(!isExpanded),
              },
            });
          }}
        >
          <div className="flex items-center gap-1.5 overflow-hidden">
            <span className="text-secondary-foreground truncate">{`${length} ${length === 1 ? "file" : "files"} changed`}</span>
            <>
              {!hideDiffViews && (
                <div className="flex items-center gap-0.5">
                  <span className="text-green-500">+{totalAdditions}</span>
                  <span className="text-red-500">-{totalDeletions}</span>
                </div>
              )}
              <SymbolIcon
                name="chevron_right"
                size={14}
                className={joinClassNames(
                  "shrink-0 text-muted-foreground transition-transform",
                  isExpanded ? "text-secondary-foreground rotate-90" : "text-muted-foreground"
                )}
              />
            </>
          </div>
          {!hideDiffViews && (
            <button
              data-testid="changed-files-card-review"
              onMouseEnter={() => {
                setIsReviewHovered(true);
              }}
              onMouseLeave={() => {
                setIsReviewHovered(false);
              }}
              onClick={(event) => {
                event.stopPropagation();
                onReviewChanges({
                  turnDiff: turnDiff,
                });
                logEvent?.("changed_files_card_review_all_click", {
                  extra: {
                    file_count: String(length),
                  },
                });
              }}
              className={joinClassNames(
                "shrink-0 flex items-center gap-1 px-1.5 py-0.5 rounded-md cursor-pointer select-none border bg-muted hover:bg-secondary transition-colors text-secondary-foreground hover:text-foreground review-button"
              )}
            >
              <SymbolIcon name="difference" className="h-3.5 w-3.5 opacity-70" />
              <span>Review</span>
            </button>
          )}
        </div>
        {isExpanded && length > 0 && (
          <div className="relative w-full">
            <div
              ref={scrollRef}
              onScroll={onScroll}
              className="border border-card-border border-t-0 p-1 rounded-b-xl flex flex-col gap-1 overflow-y-auto max-h-[300px]"
              style={{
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
              <div className="flex flex-col gap-px">
                {changedFiles.map(({ uri: uri, diff: diff }) => (
                  <FileTitle
                    key={uri}
                    fileUri={uri}
                    testId="changed-files-card-file"
                    diffStats={
                      hideDiffViews
                        ? undefined
                        : {
                            additions: diff.additions,
                            deletions: diff.deletions,
                          }
                    }
                    Icon={<FileOrFolderIcon uri={uri} isDirectory={false} />}
                    workspaceUri={workspaceUri}
                    onClick={() => {
                      logEvent?.("changed_files_card_file_click");
                      if (hideDiffViews) {
                        stepHandler?.openFile(uri);
                      } else {
                        onReviewChanges({
                          turnDiff: turnDiff,
                          scrollToFileUri: uri,
                        });
                      }
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };
  EMPTY_TURN_PENDING_INPUTS = [];
  steps = [];
  TrajectoryTurnView = ({
    container: container,
    isRunning: isRunning,
    isSubtrajectory: isSubtrajectory,
    debugMode: debugMode,
    artifactUris: artifactUris,
    modifiedFileUris: modifiedFileUris,
    pendingUserInputs = EMPTY_TURN_PENDING_INPUTS,
    status: status,
    cascadeId: cascadeId,
    trajectorySteps: trajectorySteps,
    trajectoryLength: trajectoryLength,
    getSendMessageErrorInfo: getSendMessageErrorInfo,
    showClearedNotice: showClearedNotice,
    voiceChatMarkers: voiceChatMarkers,
    hideVoiceTurns: hideVoiceTurns,
    continuesIntoNextTurn: continuesIntoNextTurn,
    containerRefCallback: containerRefCallback,
    prevTurnLastBubbleDate: prevTurnLastBubbleDate,
    inlineCardLookup: inlineCardLookup,
    inlineCardsReadOnly: inlineCardsReadOnly,
    latestTurnFooter: latestTurnFooter,
  }) => {
    var {
        getStepRendererConfig: getStepRendererConfig,
        turnDiffsEnabled: turnDiffsEnabled,
        scrollContainerLayout: scrollContainerLayout,
        handleReviewChanges: handleReviewChanges,
        loadingStateTextOverride: loadingStateTextOverride,
        isSubagent: isSubagent,
        verboseAgentChat: verboseAgentChat,
      } = useCortexStepHandler(),
      bubbleChat = useFeatureManager().get("conversationView"),
      hideDiffViewsInConversation = bubbleChat?.hideDiffViewsInConversation ?? false,
      ephemeralToolCalls = bubbleChat?.ephemeralToolCalls ?? false,
      ephemeralProgressTextMode = ephemeralToolCalls
        ? (bubbleChat?.ephemeralProgressTextMode ?? "none")
        : "none",
      isCoordinator = useIsCoordinator(cascadeId);
    bubbleChat =
      isCoordinator || ((bubbleChat?.bubbleChat ?? false) && !isSubtrajectory && !isSubagent);
    var isTurnInactive = !container.isLatest || !isRunning,
      lastStepIndex = getStepsIndexRange(container.steps).endIndexExclusive - 1,
      executionId = trajectorySteps[trajectorySteps.length - 1]?.metadata?.executionId ?? "",
      segmentationOptions = React.useMemo(
        () => ({
          isStepVisible: (step) => getStepRendererConfig(step).isRendered(step, false),
          activeExecutionId: isRunning ? executionId : undefined,
        }),
        [getStepRendererConfig, isRunning, executionId]
      ),
      terminationReason = useTerminationReason(),
      isLatest =
        container.isLatest &&
        status === cortexPb.CascadeRunStatus.IDLE &&
        terminationReason === cortexPb.ExecutorTerminationReason.USER_CANCELED,
      userCancelledNotice = isLatest && (
        <div className="px-2 py-1 text-secondary-foreground">User cancelled agent execution.</div>
      );
    useStepScreenReaderAnnouncer(
      container.steps,
      isRunning && status === cortexPb.CascadeRunStatus.RUNNING,
      {
        enabled: container.isLatest && !isSubtrajectory,
        bubbleChat: bubbleChat,
        debugMode: debugMode,
        status: status,
        terminationReason: terminationReason,
        cascadeId: cascadeId,
      }
    );
    terminationReason = bubbleChat ? undefined : containerRefCallback?.(container);
    var userStep = container.steps.find((step) => step.step.case === "userInput"),
      hideVoiceUserStep =
        !!hideVoiceTurns &&
        userStep?.step.case === "userInput" &&
        userStep.step.value.tags.includes("voice_turn"),
      hideUserStep = isHiddenCoordinatorWelcomeStep(userStep, {
        isCoordinator: isCoordinator,
        getSendMessageErrorInfo: getSendMessageErrorInfo,
      }),
      nonUserSteps = React.useMemo(
        () => container.steps.filter((step) => step.step.case !== "userInput"),
        [container.steps]
      ),
      hasVisibleAgentSteps = nonUserSteps.some((item) =>
        getStepRendererConfig(item).isRendered(item, debugMode, verboseAgentChat)
      ),
      isLatest2 = container.isLatest && pendingUserInputs.length === 0,
      lastClearedStep =
        showClearedNotice && container.lastClearedStepIdx !== undefined
          ? container.steps[container.lastClearedStepIdx]
          : undefined,
      {
        beforeTurnMarkers: beforeTurnMarkers2,
        duringTurnMarkers: duringTurnMarkers,
        midTurnMarkers: midTurnMarkers,
        afterTurnMarkers: afterTurnMarkers,
      } = React.useMemo(() => {
        var Ea = container.isLatest;
        var Ra = !!hideVoiceTurns;
        if (voiceChatMarkers.length === 0)
          Ra = {
            beforeTurnMarkers: beforeTurnMarkers,
            duringTurnMarkers: beforeTurnMarkers,
            midTurnMarkers: beforeTurnMarkers,
            afterTurnMarkers: beforeTurnMarkers,
          };
        else {
          var Ta = Ra && Ea && isRunning;
          Ea = Ta ? Number.POSITIVE_INFINITY : getTurnEndTimeMs(userStep, Ra ? nonUserSteps : []);
          var beforeTurnMarkers2 = Ra ? findLastFinalPlannerStep(nonUserSteps) : undefined,
            finalPlannerTimeMs = beforeTurnMarkers2 ? getStepCreatedAtMs(beforeTurnMarkers2) : Ea;
          Ta = Ra
            ? findMidTurnStopTimeMs(voiceChatMarkers, nonUserSteps, Ta, beforeTurnMarkers2)
            : undefined;
          beforeTurnMarkers2 = [];
          var duringTurnMarkers = [],
            midTurnMarkers = [],
            afterTurnMarkers = [],
            db = false;
          for (let marker of voiceChatMarkers) {
            let isRetellMarker = Ra && !!marker.retells;
            if (
              !db &&
              afterTurnMarkers.length === 0 &&
              !marker.before &&
              marker.kind === "stopped" &&
              Ta !== undefined &&
              marker.timeMs !== undefined &&
              marker.timeMs >= Ta &&
              marker.timeMs <= Ea
            ) {
              db = true;
            }
            if (marker.before) {
              beforeTurnMarkers2.push(marker);
            } else {
              if (
                isRetellMarker ||
                (db &&
                  Ta !== undefined &&
                  marker.timeMs !== undefined &&
                  marker.timeMs >= Ta &&
                  marker.timeMs <= Ea)
              ) {
                midTurnMarkers.push(marker);
              } else {
                if (
                  Ra &&
                  marker.kind !== "stopped" &&
                  finalPlannerTimeMs > 0 &&
                  marker.timeMs !== undefined &&
                  marker.timeMs <= finalPlannerTimeMs
                ) {
                  duringTurnMarkers.push(marker);
                } else {
                  afterTurnMarkers.push(marker);
                }
              }
            }
          }
          Ra = {
            beforeTurnMarkers: beforeTurnMarkers2,
            duringTurnMarkers: duringTurnMarkers,
            midTurnMarkers: midTurnMarkers,
            afterTurnMarkers: afterTurnMarkers,
          };
        }
        return Ra;
      }, [nonUserSteps, container.isLatest, hideVoiceTurns, isRunning, userStep, voiceChatMarkers]),
      interleavedSections = React.useMemo(() => {
        var marker;
        return interleaveMidTurnMarkers(nonUserSteps, midTurnMarkers).map((item) =>
          item.kind === "marker"
            ? ((marker = item.marker), item)
            : {
                kind: "parts",
                key: marker ? `steps-after-${getVoiceChatMarkerKey(marker)}` : "steps",
                parts: splitTurnStepsIntoParts(item.steps, lastClearedStep),
              }
        );
      }, [nonUserSteps, lastClearedStep, midTurnMarkers]),
      lastSectionParts = React.useMemo(() => {
        var lastSection = interleavedSections[interleavedSections.length - 1];
        return lastSection?.kind === "parts" ? lastSection.parts : [];
      }, [interleavedSections]),
      lastPart = lastSectionParts[lastSectionParts.length - 1],
      getExecutionSegments = (steps, isLatest) =>
        ephemeralProgressTextMode !== "none"
          ? steps.length > 0
            ? [
                {
                  executionId: steps[0]?.metadata?.executionId ?? "",
                  steps: steps,
                  isLatest: isLatest,
                },
              ]
            : []
          : segmentStepsByExecution(steps, isLatest, segmentationOptions),
      map = new Map();
    for (var ua of interleavedSections)
      if (ua.kind === "parts")
        for (var wa of ua.parts)
          if (wa.kind === "agentSteps") {
            map.set(wa, getExecutionSegments(wa.steps, container.isLatest && wa === lastPart));
            var lastAgentStepsPart = wa;
          }
    var planSegmentIndex = -1;
    if ((ua = map.get(lastAgentStepsPart))) {
      planSegmentIndex = ua.length - 1;
      if (isTurnInactive)
        for (wa = ua.length - 1; wa >= 0; wa--)
          if (hasVisibleToolSteps(ua[wa].steps, segmentationOptions.isStepVisible)) {
            planSegmentIndex = wa;
            break;
          }
    }
    var showThumbsUpDown = React.useContext(SideQuestionActionsContext);
    ua = !container.isLatest || status === cortexPb.CascadeRunStatus.IDLE;
    var hasWaitingUserMessage =
        (wa =
          container.isLatest &&
          pendingUserInputs.length > 0 &&
          !ephemeralToolCalls &&
          !nonUserSteps.some((item) => item.status === cortexPb.CortexStepStatus.WAITING)) &&
        isRunning,
      showLoadingInFooter =
        hasWaitingUserMessage &&
        (!hasVisibleAgentSteps ||
          getLastVisibleToolSegment(
            lastSectionParts,
            getStepRendererConfig,
            segmentationOptions.activeExecutionId
          ) !== undefined),
      Da = nonUserSteps.some(
        (item) =>
          getStepRendererConfig(item).isRendered(item, debugMode, verboseAgentChat) &&
          (verboseAgentChat ||
            debugMode ||
            item.step.case !== "plannerResponse" ||
            !isStepInProgress(item.status) ||
            !!item.step.value.response.trim())
      );
    showThumbsUpDown =
      (continuesIntoNextTurn =
        (!isSubtrajectory || showThumbsUpDown !== null) &&
        !continuesIntoNextTurn &&
        (container.isLatest && ua
          ? nonUserSteps.length > 0
          : ua
            ? hasVisibleAgentSteps
            : wa && Da)) && showThumbsUpDown === null;
    Da = (markers) =>
      markers.map((info) => <VoiceChatMarker key={getVoiceChatMarkerKey(info)} info={info} />);
    var minHeight =
      isLatest2 && scrollContainerLayout && userStep && !hideVoiceUserStep
        ? formatTurnMinHeight(scrollContainerLayout.reservedOffsetPx)
        : undefined;
    return bubbleChat ? (
      <div
        className="flex items-start"
        style={{
          minHeight: minHeight,
        }}
      >
        <div data-turn-content={isLatest2 ? "latest" : undefined} className="w-full">
          <ForkableConversationTurn
            container={container}
            keepSubagentSteps={isCoordinator}
            isRunning={isRunning}
            isSubtrajectory={isSubtrajectory}
            debugMode={debugMode}
            artifactUris={artifactUris}
            modifiedFileUris={modifiedFileUris}
            pendingUserInputs={pendingUserInputs}
            status={status}
            cascadeId={cascadeId}
            getSendMessageErrorInfo={getSendMessageErrorInfo}
            showClearedNotice={showClearedNotice}
            containerRefCallback={containerRefCallback}
            hideUserStep={hideUserStep}
            prevTurnLastBubbleDate={prevTurnLastBubbleDate}
            inlineCardLookup={inlineCardLookup}
            inlineCardsReadOnly={inlineCardsReadOnly}
            latestTurnFooter={latestTurnFooter}
          />
          {userCancelledNotice}
        </div>
      </div>
    ) : (
      <div
        ref={terminationReason}
        className="flex items-start"
        style={{
          minHeight: minHeight,
        }}
      >
        <div
          data-turn-content={isLatest2 ? "latest" : undefined}
          className="flex flex-col gap-0.5 w-full scroll-mt-4"
        >
          {Da(beforeTurnMarkers2)}
          <BattleModeTurnMarkers container={container} cascadeId={cascadeId}>
            {!hideVoiceUserStep && userStep && userStep.step.case === "userInput" && (
              <div data-testid="user-message" className="mb-1">
                <h5 className="sr-only select-none m-0" data-find-ignore>
                  You said
                </h5>
                <UserInputStep
                  userStep={userStep}
                  userStepIndex={getSourceStepIndex(userStep.metadata)}
                  sendError={getSendMessageErrorInfo(getSourceStepIndex(userStep.metadata))}
                />
              </div>
            )}
            {Da(duringTurnMarkers)}
            {lastClearedStep !== undefined && lastClearedStep === userStep && <ClearedStepNotice />}
            <div data-testid="agent-response" data-quotable="true">
              {(hasVisibleAgentSteps || isLatest || (container.isLatest && isRunning)) && (
                <h6 className="sr-only select-none m-0" data-find-ignore>
                  {container.isLatest && isRunning ? "Agent working" : "Agent said"}
                </h6>
              )}
              <div
                data-step-list
                className={joinClassNames(ephemeralToolCalls && "flex flex-col gap-3")}
              >
                {interleavedSections.map((item) =>
                  item.kind === "marker" ? (
                    <VoiceChatMarker key={getVoiceChatMarkerKey(item.marker)} info={item.marker} />
                  ) : (
                    <React.Fragment key={item.key}>
                      {item.parts.map((part) => {
                        if (part.kind === "clearedNotice")
                          return <ClearedStepNotice key={part.key} />;
                        if (part.kind === "autoProceed")
                          return (
                            <div className="my-1" key={part.key}>
                              <MemoizedCascadeStepItem step={part.step} debugMode={debugMode} />
                            </div>
                          );
                        var Ta = part === lastPart,
                          isLatest = container.isLatest && Ta;
                        Ta = map.get(part) ?? getExecutionSegments(part.steps, isLatest);
                        var executionSegmentKeys = buildExecutionSegmentKeys(Ta),
                          targetPlanSegmentIdx =
                            part === lastAgentStepsPart ? planSegmentIndex : -1;
                        return Ta.map((segment, index) => (
                          <ExecutionSegmentView
                            key={executionSegmentKeys[index]}
                            segment={segment}
                            isRunning={isRunning}
                            isLastContainer={isLatest}
                            debugMode={debugMode}
                            getStepRendererConfig={getStepRendererConfig}
                            currentExecutionId={executionId}
                            ephemeralProgressTextMode={ephemeralProgressTextMode}
                            hasWaitingUserMessage={hasWaitingUserMessage}
                            planSteps={index === targetPlanSegmentIdx ? nonUserSteps : steps}
                          />
                        ));
                      })}
                    </React.Fragment>
                  )
                )}
              </div>
              {userCancelledNotice}
              {(ua || wa) && (
                <div
                  data-testid="turn-cards-container"
                  className={"flex flex-col py-1 gap-1.5 [&:not(:empty)]:pb-2"}
                >
                  <TurnArtifactCardList
                    artifactUris={artifactUris}
                    isLatest={container.isLatest}
                    modifiedFileUris={modifiedFileUris}
                  />
                  {ua && turnDiffsEnabled && handleReviewChanges && (
                    <TurnDiffSummaryCard
                      conversationId={cascadeId}
                      lastStepIndex={lastStepIndex}
                      onReviewChanges={handleReviewChanges}
                      hideDiffViews={hideDiffViewsInConversation}
                    />
                  )}
                </div>
              )}
            </div>
          </BattleModeTurnMarkers>
          {continuesIntoNextTurn && (
            <fieldset aria-label="Response actions" className="min-w-0" disabled={!ua}>
              <CascadeSystemMessageToolbar
                steps={container.steps}
                showThumbsUpDown={showThumbsUpDown}
                isLatest={container.isLatest && ua}
              />
            </fieldset>
          )}
          {Da(afterTurnMarkers)}
          {container.isLatest && (
            <>
              {(ephemeralToolCalls
                ? nonUserSteps.length === 0
                : !hasCollapsibleTailToolGroup(
                    lastSectionParts,
                    getStepRendererConfig,
                    isTurnInactive,
                    segmentationOptions.activeExecutionId
                  )) && (
                <AgentLoadingIndicator
                  isRunning={isRunning && !showLoadingInFooter}
                  steps={trajectorySteps}
                  trajectoryLength={trajectoryLength}
                  className={joinClassNames("pl-2", hasVisibleAgentSteps && "mt-0.5")}
                  getStepRendererConfig={getStepRendererConfig}
                  loadingStateTextOverride={loadingStateTextOverride}
                />
              )}
              {latestTurnFooter}
              <PendingUserMessages
                pendingUserInputs={pendingUserInputs}
                status={status}
                cascadeId={cascadeId}
                footer={
                  showLoadingInFooter && (
                    <AgentLoadingIndicator
                      isRunning={isRunning}
                      steps={steps}
                      className="pl-2 mt-0.5"
                      loadingStateTextOverride={loadingStateTextOverride}
                    />
                  )
                }
              />
              <BattleWinnerSurvey cascadeId={cascadeId} />
            </>
          )}
        </div>
      </div>
    );
  };
  TurnDiffSummaryCard = ({
    conversationId: conversationId,
    lastStepIndex: lastStepIndex,
    onReviewChanges: onReviewChanges,
    hideDiffViews: hideDiffViews,
  }) => {
    var trajectoryId = useTrajectoryId2(),
      { getTurnDiff: getTurnDiff } = useAgentServiceContext();
    ({ data: conversationId } = useGetTurnDiffSummaryQuery(
      conversationId && trajectoryId && lastStepIndex !== undefined && lastStepIndex >= 0
        ? {
            conversationId: conversationId,
            trajectoryId: trajectoryId,
            lastStepIndex: lastStepIndex,
            fetch: getTurnDiff,
          }
        : skipToken
    ));
    return conversationId ? (
      <TurnChangedFilesCard
        turnDiff={conversationId}
        onReviewChanges={onReviewChanges}
        hideDiffViews={hideDiffViews}
      />
    ) : null;
  };
  PLUGIN_ICON_BY_NAME = new Map([
    ["ade", LogoComponent8],
    ["adex", LogoComponent8],
    ["gdocs", LogoComponent],
    ["gsheets", LogoComponent2],
    ["gslides", LogoComponent3],
    ["gdrive", LogoComponent5],
    ["gcalendar", "schedule"],
    ["gmail", "inbox"],
    ["gchat", LogoComponent6],
    ["gkeep", "lightbulb"],
  ]);
  PERMISSION_ACTION_VERBS = {
    read_file: "Read",
    write_file: "Write",
    command: "Run",
    unsandboxed: "Run (unsandboxed)",
    mcp: "Use",
    read_url: "Read",
    download_url: "Download from",
    escalate_admin: "Grant administrator access for",
  };
  PERMISSION_ACTION_PHRASES = {
    read_file: "read access to this path",
    write_file: "write access to this path",
    read_url: "reading this URL",
    execute_url: "executing actions on this URL",
    download_url: "browser downloads from this site",
    command: "running this command",
    unsandboxed: "running this command outside the sandbox",
    mcp: "using this MCP tool",
    escalate_admin: "a one-time administrator (UAC) elevation",
  };
  formatPermissionPromptTitle = (action, isAlwaysAllow, customPrompt, options = {}) => {
    if (
      (customPrompt = customPrompt?.trim()) &&
      (action === "command" || action === "unsandboxed" || action === "custom")
    ) {
      if (options.verbatim && !isAlwaysAllow) return customPrompt;
      action = customPrompt.charAt(0).toLowerCase() + customPrompt.slice(1);
      if (action.endsWith(".")) {
        action = action.slice(0, -1);
      }
      return isAlwaysAllow ? `Save rule to always allow ${action}?` : `Allow ${action}?`;
    }
    if (action === "download_url" && !isAlwaysAllow)
      return "Allow the browser agent to download a file?";
    action = PERMISSION_ACTION_PHRASES[action] ?? "access to this resource";
    return isAlwaysAllow ? `Save rule to always allow ${action}?` : `Allow ${action}?`;
  };
  DOWNLOAD_DETAIL_LABELS = ["File", "From", "Redirected from", "Type", "Save to"];
  InlinePermissionCard = ({
    permissionSpec: permissionSpec,
    trajectoryId: trajectoryId,
    stepIndex: stepIndex,
    cascadeId: cascadeId,
    toolName: toolName,
    surface: surface,
    hideHeader = false,
    sourceLabel: sourceLabel,
    sourceIconName = "robot_2",
    onOpenSource: onOpenSource,
    onJumpToChat: onJumpToChat,
  }) => {
    var resource = permissionSpec.resource,
      idPrefix = React.useId(),
      inlineCardKey = `perm:${trajectoryId}:${stepIndex}`,
      inlineCardActions = useInlineCardActions(),
      errorMessage = useInlineCardError(cascadeId, inlineCardKey),
      tokenizationService = React.useCallback(
        (err) => {
          inlineCardActions.setError(cascadeId, inlineCardKey, err);
        },
        [inlineCardActions, cascadeId, inlineCardKey]
      ),
      { sendInteraction: sendInteraction, error: error } = useCascadeUserInteraction({
        onError: tokenizationService,
      }),
      sendInteraction2 = React.useCallback(
        async (targetCascadeId, aa, Z, ha, da) => {
          inlineCardActions.clearError(targetCascadeId, inlineCardKey);
          await sendInteraction(targetCascadeId, aa, Z, ha, da);
        },
        [sendInteraction, inlineCardActions, inlineCardKey]
      );
    errorMessage = errorMessage ?? error;
    tokenizationService = React.useContext(CortexStepHandlerContext)?.tokenizationService;
    var { logEvent: logEvent } = useLogEvent(),
      isCommandAction = resource?.action === "command" || resource?.action === "unsandboxed",
      resolvedPlugin = useResolveCommandPlugin({
        cascadeId: cascadeId,
        commandLine: isCommandAction ? resource?.target : undefined,
        shellName: permissionSpec.shellName,
      }),
      [isDenyNoteOpen, setIsDenyNoteOpen] = React.useState(false),
      ref = React.useRef(null);
    React.useEffect(() => {
      if (isDenyNoteOpen && document.hasFocus()) {
        ref.current?.focus();
      }
    }, [isDenyNoteOpen]);
    var handleKeyDown = usePermissionPromptState({
      permissionSpec: permissionSpec,
      trajectoryId: trajectoryId,
      stepIndex: stepIndex,
      cascadeId: cascadeId,
      toolName: toolName,
      sendInteraction: sendInteraction2,
      logEvent: logEvent,
      resolvedPlugin: resolvedPlugin,
    });
    trajectoryId = handleKeyDown.titleText;
    stepIndex = handleKeyDown.isUnsandboxed;
    toolName = handleKeyDown.isCustom;
    sendInteraction2 = handleKeyDown.isEscalateAdmin;
    logEvent = handleKeyDown.isOnceOnlyDownload;
    resolvedPlugin = handleKeyDown.showRawTarget;
    var downloadDetails = handleKeyDown.downloadDetails,
      commandPlugin = handleKeyDown.commandPlugin,
      commandPluginState = handleKeyDown.commandPluginState,
      editedTarget = handleKeyDown.editedTarget,
      setEditedTarget = handleKeyDown.setEditedTarget,
      scopeOptions = handleKeyDown.scopeOptions,
      validSelectedOptionIds = handleKeyDown.validSelectedOptionIds,
      setSelectedOptionIds = handleKeyDown.setSelectedOptionIds,
      writeInResponse = handleKeyDown.writeInResponse,
      setWriteInResponse = handleKeyDown.setWriteInResponse,
      isSubmitting = handleKeyDown.isSubmitting,
      submitWithAllow = handleKeyDown.submitWithAllow,
      selectedScopeOption = React.useMemo(
        () =>
          scopeOptions.find(
            (item) => item.id === validSelectedOptionIds[0] && !item.disabledReason
          ),
        [scopeOptions, validSelectedOptionIds]
      ),
      handleAllow = React.useCallback(() => {
        if (selectedScopeOption) {
          submitWithAllow(true);
        }
      }, [selectedScopeOption, submitWithAllow]),
      handleDeny = React.useCallback(() => {
        submitWithAllow(false, writeInResponse.trim());
      }, [submitWithAllow, writeInResponse]);
    handleKeyDown = React.useCallback(
      (event) => {
        var aa = event.target;
        if (
          aa?.tagName !== "TEXTAREA" &&
          aa?.tagName !== "INPUT" &&
          !(event.metaKey || event.ctrlKey || event.altKey)
        ) {
          var optionIndex = Number(event.key) - 1;
          if (
            Number.isInteger(optionIndex) &&
            optionIndex >= 0 &&
            optionIndex < scopeOptions.length &&
            event.key >= "1" &&
            event.key <= "9"
          ) {
            aa = scopeOptions[optionIndex];
            if (!aa.disabledReason) {
              event.preventDefault();
              event.stopPropagation();
              setSelectedOptionIds([aa.id]);
            }
          } else {
            if (event.key === "Enter" && !event.nativeEvent.isComposing && selectedScopeOption) {
              aa = aa?.closest("button, a");
              if (!(aa && aa.getAttribute("role") !== "radio")) {
                event.preventDefault();
                event.stopPropagation();
                handleAllow();
              }
            }
          }
        }
      },
      [scopeOptions, setSelectedOptionIds, selectedScopeOption, handleAllow]
    );
    if (!resource) return null;
    var allowButtonLabel = selectedScopeOption
      ? getPermissionScopeLabel(selectedScopeOption.scope)
      : "Allow";
    return (
      <div
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        data-testid="inline-permission-card"
        data-permission-action={resource.action}
        data-permission-surface={surface}
        data-command-plugin-state={commandPluginState}
        className={joinClassNames(
          "no-focus-agent-input",
          "w-full min-w-0 outline-none",
          surface === "chat"
            ? "mt-1.5 rounded-xl border border-warning/40 bg-card p-2.5 shadow-sm"
            : "pt-1.5"
        )}
      >
        <div className="flex flex-col gap-1 pb-2">
          {!hideHeader && (
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span
                data-testid="inline-permission-badge"
                className="inline-flex items-center gap-1 rounded-full border border-warning/40 bg-warning/10 px-2 py-0.5 text-xs font-medium text-warning"
              >
                <SymbolIcon name="shield_lock" size={12} className="shrink-0" />
                <span>Runtime permission</span>
              </span>
              {sourceLabel &&
                (onOpenSource ? (
                  <button
                    type="button"
                    data-testid="subagent-permission-source"
                    aria-label={`Open Subagent: ${sourceLabel}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      onOpenSource();
                    }}
                    className="inline-flex items-center gap-1 max-w-full min-w-0 rounded-md px-1.5 py-0.5 text-sm text-secondary-foreground hover:bg-secondary hover:text-foreground transition-colors cursor-pointer bg-transparent border-0"
                  >
                    <SymbolIcon
                      name={sourceIconName}
                      data-icon={sourceIconName}
                      size={13}
                      className="shrink-0"
                    />
                    <span className="truncate">{sourceLabel}</span>
                  </button>
                ) : (
                  <span
                    data-testid="subagent-permission-source"
                    className="inline-flex items-center gap-1 max-w-full min-w-0 text-sm text-muted-foreground"
                  >
                    <SymbolIcon name={sourceIconName} size={13} className="shrink-0" />
                    <span className="truncate">{sourceLabel}</span>
                  </span>
                ))}
            </div>
          )}
          <div className="flex items-start gap-2 min-w-0">
            {commandPlugin && (
              <span className="mt-0.5 shrink-0">
                <CommandPluginIcon name={commandPlugin.name} logo={commandPlugin.logo} size={18} />
              </span>
            )}
            <div className="flex flex-col min-w-0 flex-1">
              {commandPlugin && (
                <span
                  className="text-sm font-medium text-secondary-foreground"
                  data-testid="permission-app-header"
                >
                  {commandPlugin.displayName || commandPlugin.name}
                </span>
              )}
              <span className="text-compact font-semibold text-foreground leading-snug break-words">
                {trajectoryId}
              </span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          {downloadDetails.length > 0 ? (
            <dl
              data-testid="permission-download-details"
              className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 rounded-lg bg-muted/60 px-2.5 py-2 text-sm m-0"
            >
              {downloadDetails.map(({ label: label, value: value }) => (
                <React.Fragment key={label}>
                  <dt className="text-muted-foreground font-medium whitespace-nowrap">{label}</dt>
                  <dd className="m-0 min-w-0 font-mono text-xs leading-4 text-foreground break-all">
                    {value}
                  </dd>
                </React.Fragment>
              ))}
            </dl>
          ) : (
            permissionSpec.reason && (
              <p className="m-0 text-sm text-muted-foreground leading-relaxed break-words">
                {permissionSpec.reason}
              </p>
            )
          )}
          {stepIndex && (
            <div
              data-testid="inline-permission-unsandboxed-warning"
              className="flex items-start gap-2 rounded-lg border border-warning/40 bg-warning/10 px-2.5 py-1.5 text-sm text-foreground"
            >
              <SymbolIcon name="warning" size={15} className="shrink-0 mt-0.5 text-warning" />
              <span className="leading-snug break-words">
                Confirm the command is safe to run outside of the sandbox with full network and disk
                access.
              </span>
            </div>
          )}
          {!toolName && !sendInteraction2 && !logEvent && resolvedPlugin && (
            <div className="grid min-w-0 w-full rounded-lg border border-border/70 bg-muted max-h-28 overflow-y-auto">
              <pre
                aria-hidden="true"
                className="col-start-1 row-start-1 m-0 min-w-0 w-full px-2.5 py-1.5 font-mono text-sm text-foreground whitespace-pre-wrap break-all pointer-events-none"
              >
                {isCommandAction && tokenizationService ? (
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
                  if (!(event.key !== "Enter" || event.nativeEvent.isComposing)) {
                    event.preventDefault();
                  }
                }}
                rows={1}
                spellCheck={false}
                data-testid="permission-target-editor"
                aria-label="Edit permission target"
                className="col-start-1 row-start-1 min-w-0 w-full h-full px-2.5 py-1.5 font-mono text-sm bg-transparent border-none text-transparent caret-foreground focus:outline-none no-focus-ring resize-none overflow-hidden break-all"
              />
            </div>
          )}
          {scopeOptions.length > 0 && (
            <div
              role="radiogroup"
              aria-label="Permission approval scope"
              className="flex flex-col gap-0.5"
            >
              {scopeOptions.map((item, index) => {
                var id = validSelectedOptionIds.includes(item.id),
                  disabled = !!item.disabledReason;
                index = (
                  <button
                    type="button"
                    role="radio"
                    aria-checked={id && !disabled}
                    disabled={disabled}
                    data-testid={`inline-permission-scope-${item.scope}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      if (!disabled) {
                        setSelectedOptionIds([item.id]);
                      }
                    }}
                    className={joinClassNames(
                      "flex items-start gap-2 w-full text-left rounded-lg px-2 py-1.5 border transition-colors bg-transparent",
                      disabled
                        ? "opacity-50 cursor-not-allowed border-transparent text-muted-foreground"
                        : id
                          ? "bg-secondary border-border text-foreground cursor-pointer"
                          : "border-transparent hover:bg-secondary/70 text-secondary-foreground cursor-pointer"
                    )}
                  >
                    <span
                      className={joinClassNames(
                        "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded text-xs font-mono select-none",
                        id && !disabled
                          ? "bg-primary text-primary-foreground"
                          : "bg-border/80 text-secondary-foreground"
                      )}
                    >
                      {index + 1}
                    </span>
                    <span className="text-compact leading-5 break-words flex-1 min-w-0">
                      {item.label}
                    </span>
                  </button>
                );
                return item.disabledReason ? (
                  ((id = `${idPrefix}-scope-${item.id}`),
                  (
                    <React.Fragment key={item.id}>
                      <span data-tooltip-id={id} className="block w-full">
                        {index}
                      </span>
                      <CompactTooltipBaseUi id={id} content={item.disabledReason} />
                    </React.Fragment>
                  ))
                ) : (
                  <React.Fragment key={item.id}>{index}</React.Fragment>
                );
              })}
            </div>
          )}
          {isDenyNoteOpen && (
            <div className="flex items-center gap-1.5 rounded-lg border border-border bg-background px-2 py-1">
              <SymbolIcon name="edit_note" size={15} className="shrink-0 text-muted-foreground" />
              <input
                ref={ref}
                type="text"
                value={writeInResponse}
                data-testid="inline-permission-deny-note"
                placeholder="Tell the agent what to do instead..."
                onChange={(event) => {
                  setWriteInResponse(event.target.value);
                }}
                onKeyDown={(event) => {
                  if (!(event.key !== "Enter" || event.nativeEvent.isComposing)) {
                    event.preventDefault();
                    event.stopPropagation();
                    handleDeny();
                  }
                }}
                className="flex-1 min-w-0 bg-transparent border-0 outline-none text-sm text-foreground placeholder:text-muted-foreground"
              />
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-1.5 pt-0.5">
            <div className="flex items-center gap-1">
              {!isDenyNoteOpen && (
                <Button
                  variant="ghost"
                  size="xs"
                  data-testid="inline-permission-add-note"
                  className="text-muted-foreground hover:text-foreground"
                  onClick={(event) => {
                    event.stopPropagation();
                    setIsDenyNoteOpen(true);
                  }}
                >
                  <SymbolIcon name="edit_note" size={14} />
                  <span>Deny with note</span>
                </Button>
              )}
              {hideHeader && onOpenSource && sourceLabel && (
                <Button
                  variant="link"
                  size="xs"
                  data-testid="subagent-permission-source"
                  aria-label={`Open Subagent: ${sourceLabel}`}
                  onClick={(event) => {
                    event.stopPropagation();
                    onOpenSource();
                  }}
                >{`Open ${sourceLabel}`}</Button>
              )}
              {onJumpToChat && (
                <Button
                  variant="link"
                  size="xs"
                  data-testid="inline-permission-in-chat"
                  onClick={(event) => {
                    event.stopPropagation();
                    onJumpToChat();
                  }}
                >
                  In chat
                </Button>
              )}
            </div>
            <div className="flex items-center gap-1.5 ml-auto">
              <Button
                variant="custom"
                size="xs"
                disabled={isSubmitting}
                data-testid="inline-permission-deny"
                className="border border-error/40 bg-transparent text-error hover:bg-error/10 hover:text-error"
                onClick={(event) => {
                  event.stopPropagation();
                  handleDeny();
                }}
              >
                Deny
              </Button>
              <Button
                variant="primary"
                size="xs"
                disabled={!selectedScopeOption || isSubmitting}
                data-testid="inline-permission-allow"
                onClick={(event) => {
                  event.stopPropagation();
                  handleAllow();
                }}
              >
                {allowButtonLabel}
              </Button>
            </div>
          </div>
          {errorMessage && (
            <div role="alert" data-testid="inline-permission-error" className="text-sm text-error">
              {errorMessage}
            </div>
          )}
        </div>
      </div>
    );
  };
  SubagentPermissionCard = ({ subagent: subagent, surface: surface }) => {
    var { stepHandler: stepHandler } = useCortexStepHandler(),
      hideSubagents = useFeatureManager().get("conversationView")?.hideSubagents ?? false,
      conversationId = subagent.conversationId,
      subagentName = subagent.subagentName,
      toolSummary = subagent.toolSummary;
    subagent = subagent.firstWaitingStep;
    var interaction = subagent?.requestedInteraction?.interaction,
      sourceTrajectoryStepInfo = subagent?.metadata?.sourceTrajectoryStepInfo;
    if (
      interaction?.case !== "permission" ||
      !interaction.value?.resource ||
      !sourceTrajectoryStepInfo
    )
      return null;
    var subagentMeta = subagentName ? SUBAGENT_DISPLAY_META.get(subagentName) : undefined,
      sourceLabel = toolSummary.trim();
    sourceLabel =
      sourceLabel && sourceLabel !== subagentName
        ? sourceLabel
        : (subagentMeta?.label ?? subagentName);
    return (
      <InlinePermissionCard
        permissionSpec={interaction.value}
        trajectoryId={sourceTrajectoryStepInfo.trajectoryId}
        stepIndex={sourceTrajectoryStepInfo.stepIndex}
        cascadeId={conversationId}
        toolName={subagent?.metadata?.toolCall?.name}
        surface={surface}
        sourceLabel={hideSubagents ? undefined : sourceLabel}
        sourceIconName={hideSubagents ? undefined : (subagentMeta?.icon ?? "robot_2")}
        onOpenSource={
          hideSubagents
            ? undefined
            : () =>
                stepHandler?.onViewSubagent?.({
                  conversationId: conversationId,
                  subagentName: subagentName,
                  toolSummary: toolSummary,
                })
        }
      />
    );
  };
  InlinePermissionSlot = ({ cascadeId: cascadeId, trajectoryId: trajectoryId, steps: steps }) => {
    var {
      hasActivePermission: hasActivePermission,
      permissionInteractionSpec: permissionInteractionSpec,
      activeStepIndex: activeStepIndex,
      activePermissionToolName: activePermissionToolName,
    } = useActivePermissionStep(steps);
    steps = useFirstWaitingPermissionSubagent(cascadeId);
    var permissionCard = null;
    if (hasActivePermission && permissionInteractionSpec?.resource) {
      permissionCard = (
        <InlinePermissionCard
          key={`${cascadeId}:${activeStepIndex}`}
          permissionSpec={permissionInteractionSpec}
          trajectoryId={trajectoryId}
          stepIndex={activeStepIndex}
          cascadeId={cascadeId}
          toolName={activePermissionToolName}
          surface="chat"
        />
      );
    } else {
      if (steps) {
        permissionCard = (
          <SubagentPermissionCard
            key={`${steps.conversationId}:${steps.firstWaitingStepIndex}`}
            subagent={steps}
            surface="chat"
          />
        );
      }
    }
    return permissionCard ? (
      <div
        data-testid="inline-permission-slot"
        className="flex flex-col py-1 self-start w-full max-w-[92%] sm:max-w-[85%]"
      >
        {permissionCard}
      </div>
    ) : null;
  };
  EMPTY_PENDING_USER_INPUTS = [];
  TrajectorySliceView = ({
    trajectorySlice: trajectorySlice,
    status: status,
    pendingAgentMessages: pendingAgentMessages,
    debugMode = false,
    isSubtrajectory = false,
    getSendMessageErrorInfo: getSendMessageErrorInfo,
    forceScrollToBottom: forceScrollToBottom,
    viewportRef: viewportRef,
    containerRefCallback: containerRefCallback,
    hideLoadingRow = false,
  }) => {
    var {
        cascadeContext: cascadeContext,
        turnDiffsEnabled: turnDiffsEnabled,
        handleReviewChanges: handleReviewChanges,
        scrollContainerLayout: scrollContainerLayout,
      } = useCortexStepHandler(),
      sliceContainerRef = React.useRef(null),
      totalStepsLength = trajectorySlice.totalStepsLength,
      stepsInSlice = trajectorySlice.stepsInSlice,
      containsLastStep = sliceContainsLastStep(trajectorySlice),
      groupedStepTurns = useGroupedStepTurns(stepsInSlice, totalStepsLength, containsLastStep),
      status2 =
        status === cortexPb.CascadeRunStatus.IDLE &&
        containsLastStep &&
        groupedStepTurns
          .at(-1)
          ?.steps.some((step) => step.status === cortexPb.CortexStepStatus.WAITING)
          ? cortexPb.CascadeRunStatus.RUNNING
          : status,
      isRunning = status2 === cortexPb.CascadeRunStatus.RUNNING;
    status = containsLastStep ? stepsInSlice.at(-1) : undefined;
    var isVoiceRelayEnabled = useIsVoiceRelayEnabled(),
      voiceChats = useVoiceChats(trajectorySlice.conversationId, !isSubtrajectory),
      hasVoiceTurnSteps = React.useMemo(
        () =>
          isVoiceRelayEnabled &&
          !debugMode &&
          stepsInSlice.some(
            (item) => item.step.case === "userInput" && item.step.value.tags.includes("voice_turn")
          ),
        [debugMode, stepsInSlice, isVoiceRelayEnabled]
      ),
      hideVoiceTurns =
        isVoiceRelayEnabled && !debugMode && (voiceChats.length > 0 || hasVoiceTurnSteps),
      createdAt = groupedStepTurns.at(-1)?.steps.find((step) => step.step.case === "userInput")
        ?.metadata?.createdAt,
      nextInvocationUserInputs = React.useMemo(
        () =>
          containsLastStep
            ? getPendingNextInvocationInputs(pendingAgentMessages, {
                hideVoiceTurns: hideVoiceTurns,
                latestUserStepCreatedAt: createdAt,
              })
            : EMPTY_PENDING_USER_INPUTS,
        [containsLastStep, hideVoiceTurns, createdAt, pendingAgentMessages]
      );
    useNewTurnScrollAnimation(
      trajectorySlice.totalStepsLength,
      trajectorySlice.lastStepType,
      forceScrollToBottom,
      {
        lastStep: status,
        containsLastStep: containsLastStep,
        pendingMessagesCount: pendingAgentMessages.length,
        nextInvocationUserInputs: nextInvocationUserInputs,
        sliceContainerRef: sliceContainerRef,
        viewportRef: viewportRef,
        reservedOffsetPx: scrollContainerLayout?.reservedOffsetPx,
      }
    );
    var voiceMarkersByStep = React.useMemo(
        () => anchorVoiceChatsToSteps(stepsInSlice, voiceChats, containsLastStep),
        [stepsInSlice, voiceChats, containsLastStep]
      ),
      voiceMarkersByTurn = React.useMemo(() => {
        var map = new Map();
        if (voiceMarkersByStep.size === 0) return map;
        for (let turn of groupedStepTurns) {
          let turnMarkers = turn.steps.flatMap((step) => voiceMarkersByStep.get(step) ?? []);
          if (turnMarkers.length > 0) {
            map.set(turn.key, turnMarkers);
          }
        }
        return map;
      }, [groupedStepTurns, voiceMarkersByStep]),
      lastClearedTurnKey = React.useMemo(() => {
        for (let turn of groupedStepTurns)
          if (turn.lastClearedStepIdx !== undefined) var key = turn.key;
        return key;
      }, [groupedStepTurns]),
      isCoordinator = useIsCoordinator(trajectorySlice.conversationId);
    forceScrollToBottom = useFeatureManager().get("conversationView")?.bubbleChat ?? false;
    var isBubbleChat = isCoordinator || forceScrollToBottom,
      isTerminal = useIsCascadeKilled(trajectorySlice.conversationId),
      inlinePermissionSlot =
        !isTerminal && hasRenderableLatestSlice(isCoordinator, trajectorySlice) ? (
          <InlinePermissionSlot
            cascadeId={trajectorySlice.conversationId}
            trajectoryId={trajectorySlice.trajectoryId}
            steps={stepsInSlice}
          />
        ) : null,
      hasInlineCards = React.useMemo(() => {
        var aa;
        if ((aa = isCoordinator))
          a: {
            for (aa = 0; aa < stepsInSlice.length; aa++) {
              let step = stepsInSlice[aa];
              if (
                step.step.case === "generic" &&
                step.metadata?.toolCall?.name === "send_message_to_user" &&
                (step.status === cortexPb.CortexStepStatus.DONE ||
                  step.status === cortexPb.CortexStepStatus.CLEARED) &&
                getStepInlineCardData(step).card
              ) {
                aa = true;
                break a;
              }
            }
            aa = false;
          }
        return aa;
      }, [isCoordinator, stepsInSlice]),
      sessionAnswers = useInlineCardAnswers(
        hasInlineCards ? trajectorySlice.conversationId : undefined
      ),
      inlineCardLookup = React.useMemo(() => {
        if (hasInlineCards) {
          var aa = resolveInlineCardInstances(stepsInSlice, {
            isTerminal: isTerminal,
            pendingAgentMessages: pendingAgentMessages,
            sessionAnswers: sessionAnswers,
            getSendMessageErrorInfo: getSendMessageErrorInfo,
          });
          if (aa.length === 0) aa = EMPTY_INLINE_CARD_LOOKUP;
          else {
            var byStep = new Map(),
              byStepIndex = new Map();
            for (let cardInstance of aa) {
              byStep.set(cardInstance.step, cardInstance);
              if (cardInstance.stepIndex >= 0)
                byStepIndex.set(cardInstance.stepIndex, cardInstance);
            }
            aa = {
              byStep: byStep,
              byStepIndex: byStepIndex,
            };
          }
        } else aa = EMPTY_INLINE_CARD_LOOKUP;
        return aa;
      }, [
        hasInlineCards,
        stepsInSlice,
        isTerminal,
        pendingAgentMessages,
        sessionAnswers,
        getSendMessageErrorInfo,
      ]),
      prevTurnLastBubbleDates = React.useMemo(() => {
        if (!isBubbleChat) return [];
        var turnLastVisibleTimestamp;
        return groupedStepTurns.map((item) => {
          var prevTimestamp = turnLastVisibleTimestamp;
          turnLastVisibleTimestamp =
            getTurnLastVisibleTimestamp(item, {
              isCoordinator: isCoordinator,
              getSendMessageErrorInfo: getSendMessageErrorInfo,
            }) ?? turnLastVisibleTimestamp;
          return prevTimestamp;
        });
      }, [groupedStepTurns, isBubbleChat, isCoordinator, getSendMessageErrorInfo]),
      artifactSnapshots = useArtifactSnapshots(),
      artifactUriSet = React.useMemo(
        () =>
          new Set((artifactSnapshots ?? []).map((item) => normalizeUri2(item.artifactAbsoluteUri))),
        [artifactSnapshots]
      ),
      isMendelExperimentEnabled = useIsMendelExperimentEnabled("jetski-generative-ui"),
      getArtifactMetadata = cascadeContext?.events.getArtifactMetadata,
      artifactUrisByTurn = React.useMemo(() => {
        var map = new Map();
        for (let turn of groupedStepTurns) {
          var embeddedUriSet = undefined;
          let turnArtifactUris = [],
            set = new Set();
          for (let step of turn.steps) {
            if (
              !isEditTrajectoryStep(step) ||
              step.status !== cortexPb.CortexStepStatus.DONE ||
              step.metadata?.source === cortexPb.CortexStepSource.USER_EXPLICIT ||
              step.metadata?.source === cortexPb.CortexStepSource.USER_IMPLICIT
            )
              continue;
            var ha = getStepFileUris(step);
            for (let rawUri of ha) {
              if (!rawUri) continue;
              ha = normalizeUri2(rawUri);
              if (set.has(ha) || !artifactUriSet.has(ha)) continue;
              if (
                isCoordinator &&
                ha.includes("/outcomes/") &&
                ha.endsWith(".json") &&
                !isBookmarkUrlUri(ha)
              )
                continue;
              let artifactMetadata = getArtifactMetadata?.(rawUri);
              var da;
              if (
                (da =
                  (isCosCanvasPath(ha) || (isMendelExperimentEnabled && /\.html?$/i.test(ha))) &&
                  artifactMetadata?.requestFeedback !== true)
              ) {
                if ((da = embeddedUriSet) == null) {
                  da = turn.steps;
                  embeddedUriSet = new Set();
                  for (let responseStep of da) {
                    if (isPlannerResponseError(responseStep)) continue;
                    if (
                      (da =
                        responseStep.step.case === "plannerResponse"
                          ? responseStep.step.value.response
                          : getSendMessageToUserText(responseStep))
                    )
                      for (let embedSrc of extractAgentEmbedSrcs(da)) {
                        if ((da = normalizeLocalFileUri2(embedSrc))) embeddedUriSet.add(da);
                      }
                  }
                  da = embeddedUriSet;
                }
                da = da.has(ha);
              }
              if (!(da || artifactMetadata?.userFacing === false)) {
                set.add(ha);
                turnArtifactUris.push(ha);
              }
            }
          }
          map.set(turn.key, turnArtifactUris);
        }
        return map;
      }, [
        groupedStepTurns,
        artifactUriSet,
        getArtifactMetadata,
        isMendelExperimentEnabled,
        isCoordinator,
      ]),
      modifiedUrisByTurn = React.useMemo(() => {
        var map = new Map();
        for (let turn of groupedStepTurns) {
          let set = new Set(),
            turnModifiedUris = [];
          for (let step of turn.steps) {
            if (
              !isEditTrajectoryStep(step) ||
              step.status !== cortexPb.CortexStepStatus.DONE ||
              step.metadata?.source === cortexPb.CortexStepSource.USER_EXPLICIT ||
              step.metadata?.source === cortexPb.CortexStepSource.USER_IMPLICIT
            )
              continue;
            var Z = getStepFileUris(step);
            for (let rawUri of Z) {
              if (!rawUri) continue;
              Z = normalizeUri2(rawUri);
              if (!(set.has(Z) || artifactUriSet.has(Z))) {
                set.add(Z);
                turnModifiedUris.push(Z);
              }
            }
          }
          map.set(turn.key, turnModifiedUris);
        }
        return map;
      }, [groupedStepTurns, artifactUriSet]);
    return (
      <>
        {turnDiffsEnabled && handleReviewChanges && (
          <TurnDiffProactiveSync
            trajSlice={trajectorySlice}
            status={status2}
            onReviewChanges={handleReviewChanges}
          />
        )}
        {debugMode && (
          <TrajectoryDebugStats
            {...trajectorySlice}
            steps={trajectorySlice.stepsInSlice}
            generatorMetadata={trajectorySlice.generatorMetadatasInSlice}
          />
        )}
        <div ref={sliceContainerRef} className="relative flex flex-col gap-y-3">
          {!isSubtrajectory && <h1 className="sr-only">Conversation Log</h1>}
          {voiceMarkersByStep.get(undefined)?.map((info) => (
            <VoiceChatMarker key={getVoiceChatMarkerKey(info)} info={info} />
          ))}
          {groupedStepTurns.map((container, index) => (
            <React.Fragment key={container.key}>
              <TrajectoryTurnView
                container={container}
                isRunning={isRunning}
                isSubtrajectory={isSubtrajectory}
                debugMode={debugMode}
                artifactUris={artifactUrisByTurn.get(container.key) ?? []}
                modifiedFileUris={modifiedUrisByTurn.get(container.key) ?? []}
                pendingUserInputs={
                  container.isLatest ? nextInvocationUserInputs : EMPTY_PENDING_USER_INPUTS
                }
                status={containsLastStep ? status2 : cortexPb.CascadeRunStatus.IDLE}
                cascadeId={trajectorySlice.conversationId}
                trajectorySteps={trajectorySlice.stepsInSlice}
                trajectoryLength={totalStepsLength}
                getSendMessageErrorInfo={getSendMessageErrorInfo ?? (() => {})}
                showClearedNotice={container.key === lastClearedTurnKey}
                voiceChatMarkers={voiceMarkersByTurn.get(container.key) ?? beforeTurnMarkers}
                hideVoiceTurns={hideVoiceTurns}
                continuesIntoNextTurn={
                  hideVoiceTurns &&
                  continuesIntoNextVoiceTurn(container.steps, groupedStepTurns[index + 1]?.steps)
                }
                prevTurnLastBubbleDate={prevTurnLastBubbleDates[index]}
                containerRefCallback={containerRefCallback}
                inlineCardLookup={inlineCardLookup}
                inlineCardsReadOnly={!containsLastStep}
                latestTurnFooter={container.isLatest ? inlinePermissionSlot : undefined}
              />
            </React.Fragment>
          ))}
          {groupedStepTurns.length === 0 && inlinePermissionSlot}
          {groupedStepTurns.length === 0 && containsLastStep && (
            <>
              {!hideLoadingRow && <AgentLoadingIndicator isRunning={isRunning} steps={steps} />}
              <PendingUserMessages
                pendingUserInputs={nextInvocationUserInputs}
                status={status2}
                cascadeId={trajectorySlice.conversationId}
              />
            </>
          )}
        </div>
      </>
    );
  };
  TurnDiffProactiveSync = ({
    trajSlice: trajSlice,
    status: status,
    onReviewChanges: onReviewChanges,
  }) => {
    var fetchSummary = useFetchTurnDiffSummary();
    useProactiveTurnDiffSync({
      fetchSummary: fetchSummary,
      trajSlice: trajSlice,
      status: status,
      onReviewChanges: onReviewChanges,
    });
    return null;
  };
  useOpenReviewChangesTab = (cascadeId) => {
    var panelScope = usePanelScope(),
      dispatch = useDispatch(),
      scopedOpenAuxTab = useScopedOpenAuxTab(panelScope);
    return React.useCallback(
      (f) => {
        if (panelScope) {
          var { turnDiff: turnDiff, scrollToFileUri: scrollToFileUri } = f ?? {};
          f = {
            type: "reviewChanges",
            reviewChanges: {
              cascadeId: cascadeId ?? "",
              triggerScroll: Date.now(),
              turnDiff: turnDiff,
              scrollToFileUri: scrollToFileUri,
            },
          };
          scopedOpenAuxTab(f);
          dispatch(
            setSidePanelOpen({
              panelScope: panelScope,
              isOpen: true,
            })
          );
        }
      },
      [scopedOpenAuxTab, cascadeId, dispatch, panelScope]
    );
  };
  useCascadeContextValue = (cascadeId) => {
    var agentStateProvider = useAgentStateProvider(cascadeId),
      selector = useSelector(selectArtifactComments),
      [isModelSelectorOpen, setIsModelSelectorOpen] = React.useState(false),
      selectedModel = useSelectedModelConfig(cascadeId),
      getArtifactMetadata = React.useCallback(
        (uri) => {
          if (uri) {
            var normalizedUri = tryNormalizeUri(uri) ?? uri;
            return selector[normalizedUri]?.artifactMetadata ?? selector[uri]?.artifactMetadata;
          }
        },
        [selector]
      );
    return React.useMemo(
      () => ({
        state: {
          agentStateProvider: agentStateProvider,
          selectedModel: selectedModel,
        },
        events: {
          getArtifactMetadata: getArtifactMetadata,
          setCascadeId: setCascadeId2,
        },
        layout: {
          isModelSelectorOpen: isModelSelectorOpen,
          setIsModelSelectorOpen: setIsModelSelectorOpen,
        },
      }),
      [agentStateProvider, selectedModel, getArtifactMetadata, isModelSelectorOpen]
    );
  };
  setCascadeId2 = () => {};
  TAG_PILL_VARIANT_CLASSES = {
    muted: "bg-muted text-muted-foreground",
    border: "bg-border text-muted-foreground",
    google3: "bg-green-500/10 text-green-400",
    workspace: "bg-pink-500/10 text-pink-400",
    global: "bg-blue-500/10 text-blue-400",
    purple: "bg-purple-500/10 text-purple-400",
    warning: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
    destructive: "bg-error/10 text-error",
  };
  numberFormat = new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  });
  numberFormat2 = new Intl.NumberFormat("en-US");
  DISCOVERY_CATEGORY_LABELS = new Map([
    [cortexPb.DiscoveryCategory.BUILTIN, "Bundled With the App"],
    [cortexPb.DiscoveryCategory.GOOGLE3, "Included in:"],
    [cortexPb.DiscoveryCategory.CONFIG, "Listed in Your Config"],
    [cortexPb.DiscoveryCategory.WORKSPACE, "Found in This Workspace"],
  ]);
}
