// @ts-nocheck
/*
 * Antigravity v2.34.0 — Pre-build ES Module (08_ui_primitives_floating_date)
 * Description: MUI, Floating UI, date-fns, agent service & voice hooks
 * Top-level functions: 593 | JSX elements: 301 | Exports: 594 | Imports from 8 modules
 */

import { React } from "../runtime/vendors";
import { __S } from "../runtime/sharedState";
import {
  codeiumCommonPb,
  file_google_protobuf_timestamp,
  toBinary,
  enumDesc,
  identity,
  create,
  fromBinary,
  fileDesc,
  file_storage_datapol_annotations_proto_semantic_annotations,
  messageDesc,
  file_google_rpc_status,
  useAgentManagerServices,
  useToolkitServicesContext,
  equalityFn,
} from "./01_closure_runtime_and_contexts";
import { cortexPb } from "./03_protobuf_schemas_b";
import {
  createInitialAgentState,
  resolveTypedTrajectoryStep,
  analyticsEvents,
  uiErrorIds,
  markPerfEvent,
  parseUri,
  isWindowsPlatform,
  createFileUri,
  metaKey,
  timestampFromDate,
  timestampDate,
  timestampMs,
  UriUtils,
  tryParseUri,
  isNotFoundRpcError,
  equals,
  fromJsonString,
  fromJson,
  areUrisEqual,
  normalizeUriKey,
  toJson,
  tryToFileUri,
  toJsonString,
  jetskiCortexPb,
  stripUriFragment,
} from "./04_protobuf_xstate_diff";
import {
  isPlainObject4,
  isCustomViewCascadeId,
  isPlaceholderCascadeId,
  GetVersionControlFileContentRequestSchema,
  GetCommitDetailsRequestSchema,
  formatAbfsWorkspaceLabel,
  useFeatureManager,
  getAbfsInstance,
  file_third_party_jetski_project_pb_project,
  runtimeHosts,
  matchesRuntimeHost,
  consumeStreamWithRetry,
  joinClassNames,
  isRemoteControl,
  connectErrorFrom,
  file_third_party_jetski_language_server_pb_language_server,
  ConnectError,
  FileSystemError,
  extractAbfsWorkspaceName,
  isMicrophonePolicyAllowed,
  isAbfsFuchsiaPath,
  parseValidatedJson,
  isMicrophoneEnabledByQuery,
} from "./05_connectrpc_services";
import {
  createCommand,
  $getRoot,
  isAnyOf,
  keyOf,
  unwrapUrl,
  recordUiClientError,
  blur,
  extractBattleModeState,
  isCascadeRunning,
  sidePanelV2Slice,
  setCrossWindowBrowserOwner,
  setSidebarProjects,
  clearCrossWindowBrowserOwners,
  reducer,
  $getSelection,
  agentScript,
  getDictationRecordingStore,
  $setSelection,
  getSidePanelV2Scopes,
  cleanupDeletedConversation,
  pruneTabs,
  toTopLevelConversation,
  $createNodeSelection,
  createAgentScriptPersistenceMiddleware,
  objectUrlFromSafeSource,
  focus,
  isHiddenFromConversationList,
  selectTopLevelConversations,
  setAnchorHref,
  buildSidebarProjectGroups,
  $getNodeByKey,
  askQuestionDrafts,
  getPointNode,
  createSelector,
  isLocalTrajectorySource,
  selectSidebarProjectGroups,
  $isNodeSelection,
  createBattleSidePanelSyncMiddleware,
  createSlice,
  notifications,
  requestSidePanelFocus,
  createDefaultSidePanelPane,
  getIndexWithinParent,
  clearSidePanelFocusRequest,
  applyStreamBatch,
  authState,
  getNextSiblings,
  extractRpcUiMessage,
  initialTrajectorySummariesState,
  restorePersistedPanes,
  selectTrajectorySummaries,
  $isElementNode,
  selectTrajectorySummariesState,
  createListenerMiddleware,
  getTrajectorySummary,
  mergeRegister,
  $isRangeSelection,
  $insertNodes,
  createCommentsPersistenceMiddleware,
  getTrajectoryLoadStatus,
  setSidePanelOpen,
  comments,
  configureStore,
  $getPreviousSelection,
  $applyNodeReplacement,
  reducer2,
  fileTreeCache,
  ReactReduxContext,
  command8,
  hasAnyKey,
  useStore,
  useDispatch,
  useSelector,
  $copyNode,
  objectUrlFromSafeSource2,
  formatErrorMessage,
  getChildAtIndex,
  reducer3,
  parseTerminalTabId,
  tabId,
  selectRootConversationId,
  $isDecoratorNode,
  conversation,
  sidePanel,
  SIDE_QUESTION_DRAFT_PREFIX,
  selectPrevious,
  hasNodes,
  getFileViewTabId,
  DecoratorNode,
  battleDiffUI,
  layout,
  trajectorySummaries,
  skipToken,
  resetSummaries,
  snapshotStarted,
  fakeBaseQuery,
  SIDE_PANEL_TAB_DEFINITIONS,
  setSelectedEnvironment,
  snapshotSettled,
  battle,
  CLICK_COMMAND,
  createApi,
  setMagicWorkspaceSelected,
  battleWorktreeDiffApi,
  KEY_BACKSPACE_COMMAND,
  reducer4,
  restoreSelectedEnvironments,
  combineReducers,
  setLastSelectedProject,
  buildVisibleModelOptions,
  KEY_DELETE_COMMAND,
  findInPane,
  newConvoResourceSelector,
  getSidePanelV2Pane,
  buildSortedModelGroups,
  findModelConfigByValue,
  battleTrigger,
  reducer5,
  sideBar,
  KEY_ARROW_RIGHT_COMMAND,
  isMcpAppViewPersistable,
  restorePersistedPanes2,
  KEY_ARROW_LEFT_COMMAND,
  createAction,
  $isLineBreakNode,
} from "./06_redux_settings_zod";
import {
  ListItemNode,
  formatLowerAlphaNumeral,
  toLowerRomanNumeral,
  $createParagraphNode,
  $isGhostTextNode,
  splitChunksIntoLines,
  SymbolIcon,
  parseChunksToBlocks,
  $createTextNode,
  hashStringCached,
  $isTextNode,
  parseGitHubPrUrl,
  sanitizeGitHubUrl,
  formatScopeItemMarkdown,
  $isListItemNode,
  ListNode,
  useLexicalComposerContext,
  expandScopeItemLinksToText,
  $isParagraphNode,
  createTextScopeItem,
} from "./07_icons_and_svg_primitives";
import { useSyncedValueWithCleanup } from "./09_agent_state_and_modals";
import { resetSeenNuxs } from "./26_hub_app_and_theme_bootstrap";
export let useLazyGetConversationFileDiffsQuery;
export let isMac;
export let api;
export let LaptopShieldIcon;
export let applyCreditsUpdate;
export let vcsDropInSettled;
export let actionCreator3;
export let dirname;
export let useGetChapterTitleQuery;
export let useListRunningItemsQuery;
export let useRunningBrowserSubagentIds;
export let vcsDropInResolutionCleared;
export let api2;
export let selectIsModelListLoading;
export let replace;
export let formatProjectResourceLabel;
export let unregisterEphemeralFork;
export let useResolveProjectResourcesQuery;
export let selectModelSorts;
export let PauseFillIcon;
export let LoadingSpinner;
export let SquareSlashIcon;
export let MediaModalIconButton;
export let UpgradeIcon2;
export let LogoComponent;
export let Icon;
export let LogoComponent2;
export let LogoComponent3;
export let AntigravityIcon;
export let ContextMenuPopupProvider;
export let FolderPlusIcon;
export let LogoComponent4;
export let GoogleGLogo;
export let PlayArrowFillIcon2;
export let SparklesIcon;
export let TerminalSquareIcon;
export let SymbolOrTerminalIcon;
export let LogoComponent5;
export let LogoComponent6;
export let LogoComponent7;
export let toProjectResource;
export let useGetGoogleChatLinkInfoQuery;
export let EMPTY_PENDING_DRAFT_QUOTES;
export let EphemeralForkAbortedError;
export let api3;
export let api4;
export let setLayoutFromUrl;
export let useResolveFolderQuery;
export let selectCustomModels;
export let filterResourcesForMode;
export let startSideQuestion;
export let api5;
export let updateWeights;
export let selectDefaultModelConfig;
export let editorStateJsonToChunks;
export let getProjectResourceKey;
export let setSideQuestionIndex;
export let selectVcsActionInProgress;
export let api6;
export let equalizePaneSizes;
export let showQuickPickAction;
export let useGetStringDiffQuery;
export let serializeTextOrScopeItems;
export let minimizeSideQuestion;
export let selectIsVcsActionInProgress;
export let api7;
export let formatListNodesAsPlainText;
export let movePane;
export let hideQuickPickAction;
export let selectModelContextWindow;
export let useGetGerritChangeStatusQuery;
export let restoreSideQuestion;
export let selectVcsSubscriptions;
export let api8;
export let EMPTY;
export let actionCreator4;
export let registerEphemeralFork;
export let deleteSideQuestion;
export let BugIndicatingError;
export let vcsApi;
export let isEditorStateEmpty;
export let useGetFileContentsQuery;
export let setSideQuestionHeight;
export let Timeout;
export let actionCreator5;
export let useGetEphemeralForkStateQuery;
export let projectsApi;
export let clearSideQuestion;
export let PopoverClose;
export let FunctionDisposable;
export let AUDIO_VIDEO_EXT_REGEX;
export let enqueueDraftSideQuestionQuote;
export let useGetAllWorkflowsQuery;
export let disabledIndices;
export let setWorkspaceUrisForConvo;
export let actionCreator6;
export let chunksToEditorStateJson;
export let consumeDraftSideQuestionQuotes;
export let useGetAllRulesQuery;
export let selectVcsResolvedState;
export let activeTriggerProps;
export let min;
export let setProjectIdForConvo;
export let actionCreator7;
export let serializeChunksForEditor;
export let AgentServiceContext;
export let useListMcpPromptsQuery;
export let Delayer;
export let max;
export let markEnvCreating;
export let selectActiveAgentCount;
export let useGetSlashCommandsQuery;
export let ThrottledDelayer;
export let useRecordError;
export let round;
export let markEnvCreated;
export let micLevel;
export let selectHasActiveAgents;
export let floor;
export let selectIsCreatingBackgroundWorkspace;
export let selectActiveTrajectoryTitles;
export let openSshConnectDialog;
export let Limiter;
export let insertTextIntoEditor;
export let closeSshConnectDialog;
export let useGetOnboardingPersonasQuery;
export let RunOnceScheduler;
export let stateAttributesMapping9;
export let sshConnectStarted;
export let DeferredPromise;
export let DisposableNone2;
export let stateAttributesMapping2;
export let AntigravityColorLogo;
export let clearInputDraft;
export let sshConnectProgressed;
export let DisposableStore;
export let setActiveScreen;
export let stateAttributesMapping5;
export let DiffSplitIcon;
export let DurationLogger;
export let hasPendingUserInteraction;
export let sshConnectSettled;
export let majorVersion;
export let Disposable;
export let navigateToProjectScreen;
export let stateAttributesMapping;
export let DiffStackedIcon;
export let setColorTheme;
export let actionCreator8;
export let selectFirstWaitingStep;
export let showSshConnectFailure;
export let setSelectedCustomizationAuthority;
export let formatCompactRelativeTime;
export let selectActiveSettingsScreen;
export let CLEAR_DISMISSED_STICKY_MENTION_COMMAND;
export let FileExplorerIcon;
export let activeMicCapture;
export let navigateToWorkspaceScreen;
export let isWebKit;
export let isWindows3;
export let formatDateOrTime;
export let selectSettingsWorkspaceUri;
export let FinderIcon;
export let recordInlineCardAnswer;
export let selectColorTheme;
export let setContextProjectId;
export let isIOS;
export let isMacintosh2;
export let timestampToMillis;
export let selectSettingsProjectId;
export let FolderArchiveIcon;
export let clearInlineCardAnswer;
export let selectColorThemeLabel;
export let isLinux2;
export let selectActiveBattleModeStatuses;
export let setGeneralAdvancedExpanded;
export let isFirefox;
export let formatDuration;
export let selectSettingsContextProjectId;
export let SafeReact;
export let FolderOpenArchiveIcon;
export let setInlineCardError;
export let isNative;
export let selectTrajectoryTitle;
export let useGetTokenizedLinesQuery;
export let setAppearanceAdvancedExpanded;
export let isSafari;
export let useIsoLayoutEffect;
export let setInputDraft;
export let AntigravityLogoMark;
export let clearInlineCardError;
export let selectPinnedTrajectoryIds;
export let action7;
export let setStep;
export let syncCreditsFromUserStatus;
export let setFocusedPane;
export let action8;
export let EMPTY_MESSAGE_HISTORY;
export let selectColorThemeMode;
export let setSelectedFolders;
export let PromoteToChatIcon;
export let splitPane;
export let selectPinnedCountByProject;
export let action9;
export let selectCustomModelsState;
export let setIsOpen;
export let CollapseAllIcon;
export let selectCreditsState;
export let closePane;
export let VOICE_PLAYBACK_SPEEDS;
export let initialState6;
export let reset;
export let ExpandAllIcon;
export let resetPane;
export let selectCoordinatorTrajectoryIds;
export let addMessageHistoryEntry;
export let actionCreator9;
export let PopoverPositionerContext;
export let setAccessBlockedMessage;
export let setCreatingBackgroundWorkspace;
export let selectBackgroundTaskCountIndex;
export let startOsConversationNotifications;
export let conversationCleared;
export let githubApi;
export let PopoverRootContext;
export let selectDefaultModelSelection;
export let selectAccessBlockedMessage;
export let appendSelectedFolders;
export let ContextMenuPopupContext;
export let selectVisibleModelConfigs;
export let defaultDownloadFeature;
export let startInputDraftsPersistence;
export let customModelsUpdated;
export let useLazyGetAgentScriptsQuery;
export let startTrajectorySummariesStream;
export let closeWithProject;
export let selectModelCatalog;
export let pathDirname2;
export let LogoComponent8;
export let useGetMcpServerStatesQuery;
export let selectSortedTrajectoryGroups;
export let setBackend;
export let useContextMenuPopup;
export let voiceSessionSnapshot;
export let sep;
export let selectCustomModelsSupported;
export let sides;
export let basename;
export let setReturnProject;
export let selectOrchestratorModel;
export let Emitter;
export let runningItemsApi;
export let getUnparseableFolderUris;
export let setAttachedContext;
export let DEFAULT_SIDE_QUESTION_STATE;
export let removeAttachedContextBlock;
export let remoteCapacityErrorShown;
export let isTrajectoryActiveOrWaiting;
export let useGetTurnDiffSummaryQuery;
export let liveTranscriptOpenHandlers;
export let ThrottledRunner;
export let getResourceUriKey;
export let clearAttachedContext;
export let remoteCapacityErrorCleared;
export let selectHasRunningSubagents;
export let useLazyGetTurnFileDiffQuery;
export let setSideQuestionError;
export let extractLocalResourceUris;
export let restoreAttachedContext;
export let RemoteAuthorities;
export let selectIsProjectEnvironmentArchived;
export let extractResourceFolderUris;
export let getNextReadyNux;
export let CompositeRootContext;
export let selectSubagentSummaries;
export let renderProjectResourceIcon;
export let formatRelativeTimeAgo;
export let setUserStatus;
export let selectParentConversationId;
export let isWorktreeCapableResource;
export let dateTimeFormat;
export let selectUserStatus;
export let isLocalCheckoutResource;
export let modelPicked;
export let useResolveCommandPluginQuery;
export let getNormalizedFolderUri;
export let isEqual;
export let selectRecentWorkspaceUris;
export let vcsStateReceived;
export let voiceAudioPlayer;
export let selectChildTrajectoryIds;
export let getProjectResourceLocation;
export let trajectoryModelObserved;
export let relativePath;
export let vcsStateUnsupported;
export let selectDescendantTrajectoryIds;
export let conversationSeeded;
export let useAgentServiceContext;
export let getProjectFolderUris;
export let removeTrailingPathSeparator;
export let useGetRepoInfosQuery;
export let vcsSubscribe;
export let commandPluginApi;
export let getFolderUrisFromResources;
export let vcsUnsubscribe;
export let basename2;
export let startLayoutPersistence;
export let vcsActionStarted;
export let turnsApi;
export let useFirstWaitingPermissionSubagent;
export let stopLayoutPersistence;
export let getProjectResources;
export let orchestratorModelPicked;
export let vcsActionFinished;
export let pluginConnectionsApi;
export let isEqualOrParent2;
export let selectLatestProjectTimestamps;
export let conversationEvicted;
export let sanitizeEnvironmentName;
export let orchestratorPickStarted;
export let getNormalizedFolderUris;
export let selectLoadedProjectTimestamps;
export let vcsDropInRequested;
export let extname;
export let isAndroid;
export let useGetTurnQuery;
let pinnedTrajectoryIdsCache;
let warnedMessages;
let voiceChatsApi;
let nodeProcess;
let actions;
let restoreInputDrafts;
let inlineCards;
let isElectronRenderer2;
let multiConvoLayoutSlice;
let UniqueContainer;
let basicTimezonePattern;
let weakSet4;
let noopStoreSubscribe;
let NUX_SYNCING_STATE;
let willChangeContainingBlockRe;
let lastUserSpeechAt;
let EMPTY_CONTENT_NODE_TYPES;
let INITIAL_VOICE_TRANSCRIPT_STATE;
let selectCascadeModelConfigData;
let CAN_USE_DOM2;
let basicOptionalSecondsTimezonePattern;
let containContainingBlockRe;
let consecutiveSpeechFrames;
let timezoneExtended;
let vcsWorkspaceState;
let isWebKitCache;
let isAwaitingVoiceReply;
let isWindowDragging;
let EventDeliveryQueue;
let timezoneExtendedOptionalSeconds;
let VCS_LOADING_STATE;
let lastVoiceClearAudioAt;
let windowDragListeners;
let value3;
let onCancellationRequested;
let VCS_UNSUPPORTED_STATE;
let rootReducers;
let voiceRetryStartedAt;
let sshConnectDialogSlice;
let lexicalNodeToScopeItem;
let quickPickSlice;
let noopUnsubscribe;
let CancellationToken;
let gerritBatchLoadersByFetch;
let defaultRootReducer;
let isReconnectMidSpeech;
let CancellationTokenSource;
let ClosePartContext;
let voiceReconnectNoticeTimer;
let ephemeralForkSlice;
let AMPMMidnightParser;
let MicrotaskDelay;
let voiceReconnectTimerId;
let CancellationError;
let defaultOptions;
let ensureEditorSelectionAtEnd;
let multiConvoLayout;
let quickPick;
let AMPMParser;
let authRequiredPrKeys;
let noopSubscribe2;
let isStartingVoiceSession;
let EXCLUDED_SIDE_PANEL_KEYS;
let ephemeralFork;
let DAYS_IN_MONTH;
let voiceSessionGeneration;
let EPHEMERAL_SIDE_PANEL_TABS;
let EXCLUDED_PANEL_V2_KEYS;
let resolveModelOrAliasChoice;
let DAYS_IN_MONTH_LEAP_YEAR;
let Throttler;
let reportVoiceCallEndedEarly;
let getPendingDefaultOverride;
let chunksToLexicalNodes;
let CodePointIterator;
let DateParser;
let createTimeoutDeferred;
let globalId;
let voiceHealthSubscriberCount;
let vcsWorkspaceStateSlice;
let inlineCardsSlice;
let GraphemeIterator;
let DayOfYearParser;
let PERSONA_RETRY_DELAYS_MS;
let createMicrotaskDeferred;
let EMPTY_PROPS;
let isVoiceHealthCheckInFlight;
let voiceEngineAddrOverride;
let startOnboardingSync;
let errorHandler;
let roundingMethodMap;
let sideQuestion;
let useId;
let voiceHealthRetryTimerId;
let getScopeMentionValue;
let onboardingUpdated;
let CodeExpectedError;
let pendingMentionsByEditor;
let graphemeBreakRawData;
let DayParser;
let initialNavigatorData;
let voiceHealthRetryCount;
let voiceTransportListeners;
let onboardingSlice;
let GraphemeBreakTree;
let DayPeriodParser;
let voiceHealthCheckGeneration;
let Parser;
let personas;
let createSerializedListItemNode;
let EMPTY_AUX_PANE_SESSION;
let onboardingHydrated;
let CompareResult;
let voiceAudioAnalyser;
let formatDistanceLocale;
let ExtendedYearParser;
let navigatorData;
let voiceWakeLockSentinel;
let onboardingSessionByStore;
let createSerializedListNode;
let onboarding;
let voiceAnalyserBuffer;
let FractionOfSecondParser;
let unreachableCachePrimingFetch;
let initialPlatform;
let isRequestingWakeLock;
let onboardingPersonasApi;
let createSerializedParagraphNode;
let newConvoWorkspace;
let inputDraftsSlice;
let GRAPHEME_BREAK_OTHER;
let formatRelativeLocale;
let Hour0to11Parser;
let githubPrBatchLoadersByFetch;
let wakeLockRequestGeneration;
let actions2;
let Iterable;
let GRAPHEME_BREAK_EXTEND;
let Hour0To23Parser;
let settingsScreenSlice;
let Promises;
let platform;
let voiceWakeLockVisibilityHandler;
let colorThemeSlice;
let GRAPHEME_BREAK_SPACING_MARK;
let Hour1To24Parser;
let settingsScreen;
let GRAPHEME_BREAK_CONTROL;
let enUS;
let Hour1to12Parser;
let AsyncIterableObject;
let userAgent2;
let colorTheme;
let isPseudo;
let GRAPHEME_BREAK_PREPEND;
let serializeLspHoverKey;
let EMPTY_BATTLE_STATUSES;
let UNINITIALIZED;
let GRAPHEME_BREAK_EXTENDED_PICTOGRAPHIC;
let ISODayParser;
let serializeLspDefinitionKey;
let file_third_party_jetski_remote_agent_proxy_pb_voice;
let GRAPHEME_BREAK_REGIONAL_INDICATOR;
let ISOTimezoneParser;
let serializeLspReferencesKey;
let sshConnectDialog;
let userAgent;
let creditsSlice;
let VoiceClientMessageSchema;
let ISOTimezoneWithZParser;
let ProducerConsumer;
let skipAwareSerializeQueryArgs;
let globals2;
let actions3;
let SidebarProjectsSyncController;
let isWeb2;
let isVoiceConnected;
let isJSDOM;
let setTimeout0IsFaster2;
let _schemePattern2;
let ISOWeekParser;
let AsyncIterableProducer;
let EMPTY_PERSISTED_PANES;
let safeProcess3;
let inputDrafts;
let AUDIO_STREAMING_WORKLET_CODE;
let PERMISSION_DENIED_403_REGEX;
let isChrome2;
let _singleSlashStart2;
let ISOWeekYearParser;
let EMPTY_PINNED_COUNTS;
let cwd4;
let gerritApi;
let voiceAudioActivityListeners;
let credits;
let vscode3;
let _doubleSlashStart2;
let LocalDayParser;
let OVERLAY_ICON_BUTTON_CLASSES;
let COMPONENT_NAME_REGEX;
let stopVoiceReconnectTone;
let env2;
let _uriRegexp2;
let initiateGetHover;
let coordinatorTrajectoryIdsCache;
let messageHistorySlice;
let CARD_ICON_BUTTON_CLASSES;
let LOWERCASE_CHAR_REGEX;
let platformIsWin32;
let initialState7;
let userStatusSlice;
let ErrorInvalidArgType2;
let DEBUG_DESCRIPTION_SYMBOL;
let Setter;
let LocalWeekParser;
let initiateGetDefinition;
let REACT_LAZY_TYPE;
let actions4;
let newConvoWorkspaceSlice;
let ValueSetter;
let LocalWeekYearParser;
let initiateGetReferences;
let childTrajectoryIdsCache;
let initialState8;
let PortalContainerContext;
let liveLines;
let actions5;
let customModelsSlice;
let monthNumericPattern;
let MinuteParser;
let SAFE_MEDIA_MIME_REGEX;
let isVoiceConnectingGrace;
let actions6;
let userStatus;
let posixCwd2;
let URI2;
let dateNumericPattern;
let MonthParser;
let subagentSummaryCache;
let newProjectSlice;
let voiceConnectingGraceTimer;
let win323;
let customModelsHydrated;
let FloatingDelayGroupContext;
let pathNormalize2;
let _sep2;
let dayOfYearNumericPattern;
let QuarterParser;
let STARTING_STYLE_ATTRS;
let voiceSessionListeners;
let posix3;
let lspApi;
let pathResolve2;
let uriEncodeTable;
let weekNumericPattern;
let SecondParser;
let ENDING_STYLE_ATTRS;
let mcpServerStatesApi;
let modalStack;
let voiceSessionAbortController;
let customModels;
let pathRelative2;
let hour23hPattern;
let StandAloneLocalDayParser;
let POPUP_OPEN_ATTRS;
let repoInfoApi;
let activeModalInputEvent;
let isCssValueNotNone;
let hasCompletedSshMicCapture;
let hour24hPattern;
let StandAloneMonthParser;
let EMPTY_SUBAGENT_SUMMARIES;
let POPUP_OPEN_PRESSED_ATTRS;
let lastModalClosingEvent;
let alignments;
let JSC$8296__now;
let hour11hPattern;
let StandAloneQuarterParser;
let remoteCapacityErrorsSlice;
let subagentSummariesCache;
let newProject;
let OPEN_ATTRS;
let file_third_party_jetski_agent_manager_pb_agent_manager;
let MutableToken;
let dismissedModalStackDepth;
let audioTrackMuteCounts;
let mapCustomModelsToOptions;
let oppositeSideMap;
let StopWatch;
let percentEncodedRegex;
let hour12hPattern;
let TimestampMillisecondsParser;
let isNuxReady;
let CLOSED_ATTRS;
let sideQuestionSlice;
let modalDismissedStackDepth;
let VsCodeEvent;
let RemoteAuthoritiesImpl;
let minutePattern;
let TimestampSecondsParser;
let sortNuxesByPriority;
let modalStackListeners;
let ANCHOR_HIDDEN_ATTRS;
let voiceWebSocket;
let modalPointerPhase;
let secondPattern;
let YearParser;
let remoteCapacityErrors;
let partitionReadyNuxes;
let POINTER_RELEASE_EVENT_TYPES;
let backdropStateAttributesMapping;
let USER_STATUS_LOADED;
let _URI;
let isPointerOrTouchPress;
let attachedContext;
let eventProfilingIdPool;
let COI;
let singleDigitPattern;
let sortedLocalWorkspacesCache;
let ACCESS_BLOCKED_MESSAGE;
let modalInteractionResetTimer;
let EMPTY_ATTACHED_CONTEXT;
let allEventProfilers;
let isEqualAuthority;
let twoDigitsPattern;
let isFileUriCache;
let startNuxSync;
let cleanupModalWindowListeners;
let IS_IOS2;
let modelSelectionSlice;
let leftRightSides;
let EventProfiling;
let hasTrailingPathSeparator;
let threeDigitsPattern;
let EMPTY_SELECTOR_ARRAY;
let rightLeftSides;
let fourDigitsPattern;
let dateTimeFormat2;
let nuxSlice;
let loggedBaseUiErrors;
let agentScriptsApi;
let topBottomSides;
let LeakageMonitor;
let anyDigitsSignedPattern;
let GOOGLE_CHAT_LINK_KIND_MAP;
let actions7;
let noop2;
let attachedContextSlice;
let UriSchemas;
let useLayoutEffectImpl2;
let VoiceServerMessageSchema;
let bottomTopSides;
let leakageMonitorIdPool;
let singleDigitSignedPattern;
let GOOGLE_CHAT_SPACE_TYPE_MAP;
let EMPTY_PROJECT_TIMESTAMPS;
let nuxesFetched;
let useInsertionEffect;
let pendingAskQuestionProgress;
let Schemas;
let useIsFocused;
let defaultModelHydrated;
let ListenerLeakError;
let DataUri;
let twoDigitsSignedPattern;
let projectMaxTimestampCache;
let seenNuxesChanged;
let useSafeInsertionEffect;
let voiceConversationHandlers;
let TRAJECTORY_GROUP_ORDER;
let defaultOverrideApplied;
let Stacktrace;
let threeDigitsSignedPattern;
let latestProjectTimestampsCache;
let nuxDismissedUntilReload;
let pendingVoicePlanModel;
let extUri;
let osPlatform;
let fetchTurnBatched;
let ListenerRefusalError;
let MEDIA_MIME_TYPES;
let fourDigitsSignedPattern;
let gchatLinkLoadersWithoutContent;
let prevProjectTimestamps;
let nuxesUpdated;
let pendingVoiceInputDeviceId;
let isPointerInWindow;
let hasNavigator;
let isSerializedListNode;
let fetchChapterTitleBatched;
let uniqueContainerIdPool;
let BINARY_FILE_EXTENSIONS;
let timezoneBasicOptionalMinutes;
let gchatLinkLoadersWithContent;
let reducer6;
let hasPendingVoiceDevice;
let sideQuestionTitleCache;
let pointerInWindowListeners;
let modelSelection;
function isNodeSelected(editor, nodeKey) {
  return editor.read("latest", () => {
    var node = $getNodeByKey(nodeKey);
    return node === null ? false : node.isSelected();
  });
}
function useLexicalNodeSelection(nodeKey) {
  var [editor] = useLexicalComposerContext(),
    [isSelected, setSelected] = React.useState(() => isNodeSelected(editor, nodeKey));
  React.useEffect(() => {
    var isMounted = true,
      unregister = editor.registerUpdateListener(() => {
        if (isMounted) {
          setSelected(isNodeSelected(editor, nodeKey));
        }
      });
    return () => {
      isMounted = false;
      unregister();
    };
  }, [editor, nodeKey]);
  var setSelection = React.useCallback(
      (select) => {
        editor.update(() => {
          var selection = $getSelection();
          if (!$isNodeSelection(selection)) {
            selection = select ? null : $getNodeByKey(nodeKey);
            if (selection !== null && !selection.isSelected()) return;
            selection = $createNodeSelection();
            $setSelection(selection);
          }
          if ($isNodeSelection(selection)) {
            if (select) {
              selection.add(nodeKey);
            } else {
              selection.delete(nodeKey);
            }
          }
        });
      },
      [editor, nodeKey]
    ),
    clearSelection = React.useCallback(() => {
      editor.update(() => {
        var selection = $getSelection();
        if ($isNodeSelection(selection)) {
          selection.clear();
        }
      });
    }, [editor]);
  return [isSelected, setSelection, clearSelection];
}
function MentionComponent(props) {
  var value = props.value,
    trigger = props.trigger,
    data = props.data,
    className2 = props.className,
    classNameFocused = props.classNameFocused,
    classNames = props.classNames,
    nodeKey = props.nodeKey;
  props = props.component;
  var [editor] = useLexicalComposerContext(),
    isFocused = useIsFocused(),
    [isSelected, setSelected, clearSelection] = useLexicalNodeSelection(nodeKey),
    ref = React.useRef(null),
    mentionValue = trigger + value,
    className = React.useMemo(() => {
      if (className2) {
        let classes = [className2];
        if (isSelected && isFocused && classNameFocused) {
          classes.push(classNameFocused);
        }
        return classes.join(" ").trim() || undefined;
      }
      return "";
    }, [isSelected, className2, classNameFocused, isFocused]),
    onDelete = React.useCallback(
      (event) => {
        if (isSelected && $isNodeSelection($getSelection())) {
          event.preventDefault();
          event = $getNodeByKey(nodeKey);
          if (event !== null && event !== undefined && event.getType() === "beautifulMention") {
            event.remove();
          }
        }
        return false;
      },
      [isSelected, nodeKey]
    ),
    onArrowLeft = React.useCallback(
      (event) => {
        var node = $getNodeByKey(nodeKey);
        if (!node?.isSelected()) return false;
        var handled = false;
        var previousSibling = node.getPreviousSibling();
        if ($isElementNode(previousSibling)) {
          previousSibling.selectEnd();
          handled = true;
        }
        if ($isTextNode(previousSibling)) {
          previousSibling.select();
          handled = true;
        }
        if ($isDecoratorNode(previousSibling)) {
          previousSibling.selectNext();
          handled = true;
        }
        if (previousSibling === null) {
          selectPrevious(node);
          handled = true;
        }
        if (handled) {
          event.preventDefault();
        }
        return handled;
      },
      [nodeKey]
    ),
    onArrowRight = React.useCallback(
      (event) => {
        var node = $getNodeByKey(nodeKey);
        if (!node?.isSelected()) return false;
        var handled = false;
        var nextSibling = node.getNextSibling();
        if ($isElementNode(nextSibling)) {
          nextSibling.selectStart();
          handled = true;
        }
        if ($isTextNode(nextSibling)) {
          nextSibling.select(0, 0);
          handled = true;
        }
        if ($isDecoratorNode(nextSibling)) {
          selectPrevious(nextSibling);
          handled = true;
        }
        if (nextSibling === null) {
          node.selectNext();
          handled = true;
        }
        if (handled) {
          event.preventDefault();
        }
        return handled;
      },
      [nodeKey]
    ),
    onClick = React.useCallback(
      (event) =>
        event.target === ref.current || ref.current?.contains(event.target)
          ? (event.shiftKey || clearSelection(), setSelected(true), true)
          : false,
      [clearSelection, setSelected]
    ),
    onBlur = React.useCallback(() => {
      if (!$getNodeByKey(nodeKey)?.isSelected()) return false;
      var selection = $getSelection();
      if (!$isNodeSelection(selection)) return false;
      $setSelection(null);
      return false;
    }, [nodeKey]),
    onSelectionChange = React.useCallback(
      () => (IS_IOS2 && isSelected ? (setSelected(false), true) : false),
      [isSelected, setSelected]
    );
  React.useEffect(() => {
    var unregister = mergeRegister(
      editor.registerCommand(CLICK_COMMAND, onClick, 1),
      editor.registerCommand(KEY_DELETE_COMMAND, onDelete, 1),
      editor.registerCommand(KEY_BACKSPACE_COMMAND, onDelete, 1),
      editor.registerCommand(KEY_ARROW_LEFT_COMMAND, onArrowLeft, 1),
      editor.registerCommand(KEY_ARROW_RIGHT_COMMAND, onArrowRight, 1),
      editor.registerCommand(blur, onBlur, 1),
      editor.registerCommand(command8, onSelectionChange, 1)
    );
    return () => {
      unregister();
    };
  }, [editor, onArrowLeft, onArrowRight, onClick, onDelete, onBlur, onSelectionChange]);
  return props ? (
    React.createElement(
      props,
      {
        ref: ref,
        trigger: trigger,
        value: value,
        data: data,
        className: className,
        "data-beautiful-mention": mentionValue,
      },
      mentionValue
    )
  ) : classNames ? (
    <span
      ref={ref}
      className={
        isSelected && classNames.containerFocused
          ? classNames.containerFocused
          : classNames.container
      }
      data-beautiful-mention={mentionValue}
    >
      <span className={classNames.trigger}>{trigger}</span>
      <span className={classNames.value}>{value}</span>
    </span>
  ) : (
    <span ref={ref} className={className} data-beautiful-mention={mentionValue}>
      {mentionValue}
    </span>
  );
}
export function $createBeautifulMentionNode(trigger, value, data) {
  trigger = new replace(trigger, value, data);
  return $applyNodeReplacement(trigger);
}
function joinScopeItemLines(lines) {
  var items = [],
    pushItem = (item) => {
      var lastItem = items.at(-1);
      if (item.chunk.case === "text" && lastItem?.chunk.case === "text") {
        lastItem.chunk.value += item.chunk.value;
      } else {
        items.push(item);
      }
    };
  for (let d = 0; d < lines.length; d++) {
    if (d > 0) {
      pushItem(createTextScopeItem("\n"));
    }
    for (let entry of lines[d]) pushItem(entry);
  }
  return items;
}
function stripGhostTextNodes(children) {
  var filtered = null;
  for (let c = 0; c < children.length; c++) {
    let child = children[c];
    if (child.type === "ghost-text") filtered ??= children.slice(0, c);
    else {
      if (Array.isArray(child.children)) {
        let children2 = stripGhostTextNodes(child.children);
        if (children2 !== child.children) {
          filtered ??= children.slice(0, c);
          filtered.push({
            ...child,
            children: children2,
          });
          continue;
        }
      }
      filtered?.push(child);
    }
  }
  return filtered ?? children;
}
export function stripGhostTextFromEditorState(editorState) {
  var children = stripGhostTextNodes(editorState.root.children);
  return children === editorState.root.children
    ? editorState
    : {
        ...editorState,
        root: {
          ...editorState.root,
          children: children,
        },
      };
}
export function isEditorStateEmpty2(editorStateJson) {
  return editorStateJson.root.children.every(
    (item) =>
      item.type === "paragraph" &&
      Array.isArray(item.children) &&
      item.children.every((item) => {
        if (EMPTY_CONTENT_NODE_TYPES.has(item.type)) return true;
        if (item.type !== "text") return false;
        item = item.text;
        return typeof item === "string" ? !/\S/.test(item) : true;
      })
  );
}
function unwrapAutolinkNodes(nodes) {
  return nodes.flatMap((item) =>
    item.type === "autolink" && Array.isArray(item.children) ? item.children : [item]
  );
}
function flattenListNodeToScopeLines(listNode, depth, lines) {
  var nextValue = typeof listNode.start === "number" ? listNode.start : 1;
  for (let child of listNode.children) {
    if (child.type !== "listitem" || !Array.isArray(child.children)) continue;
    let nestedLists = child.children.filter(isSerializedListNode);
    var inlineChildren = child.children.filter((item) => !isSerializedListNode(item));
    if (inlineChildren.length > 0 || nestedLists.length === 0) {
      var marker = typeof child.value === "number" ? child.value : nextValue;
      nextValue = marker + 1;
      var indent = "   ".repeat(depth),
        isEmpty = [String, formatLowerAlphaNumeral, toLowerRomanNumeral][depth % 3];
      marker = listNode.listType === "number" ? `${isEmpty(marker)}. ` : "- ";
      let continuationIndent = "\n" + " ".repeat(indent.length + marker.length);
      inlineChildren = unwrapAutolinkNodes(inlineChildren)
        .map(lexicalNodeToScopeItem)
        .filter((item) => item !== null)
        .map((item) =>
          item.chunk.case === "text" && item.chunk.value.includes("\n")
            ? createTextScopeItem(item.chunk.value.replaceAll("\n", continuationIndent))
            : item
        );
      isEmpty = inlineChildren.every(
        (item) => item.chunk.case === "text" && !/\S/.test(item.chunk.value)
      );
      indent = createTextScopeItem(indent + (isEmpty ? marker.trim() : marker));
      lines.push({
        isEmpty: isEmpty,
        chunks: isEmpty ? [indent] : [indent, ...inlineChildren],
      });
    }
    for (let nestedList of nestedLists) flattenListNodeToScopeLines(nestedList, depth + 1, lines);
  }
}
export function lexicalNodesToScopeItems(children) {
  var scopeItemLines = [];
  for (let node of children) {
    if (isSerializedListNode(node)) {
      children = [];
      for (flattenListNodeToScopeLines(node, 0, children); children.at(-1)?.isEmpty;)
        children.pop();
      for (let scopeLine of children) scopeItemLines.push(scopeLine.chunks);
      continue;
    }
    children = Array.isArray(node.children) ? node.children : [node];
    children = unwrapAutolinkNodes(children)
      .map(lexicalNodeToScopeItem)
      .filter((item) => item !== null);
    if (Array.isArray(node.children) || children.length > 0) {
      scopeItemLines.push(children);
    }
  }
  return joinScopeItemLines(scopeItemLines);
}
export function insertSpaceAfterNode(node) {
  var spaceNode = $createTextNode(" ");
  node.insertAfter(spaceNode);
}
export function insertContextScopeMention(editor, scopeItem) {
  editor.update(
    () => {
      var selection = $getSelection();
      if (!selection) {
        ensureEditorSelectionAtEnd();
        selection = $getSelection();
      }
      if ($isRangeSelection(selection) && !selection.isCollapsed()) {
        selection = $getRoot().selectEnd();
      }
      var mentionNode = $createContextScopeMentionNode(scopeItem);
      selection?.insertNodes([mentionNode, $createTextNode(" ")]);
    },
    {
      discrete: true,
    }
  );
}
export function insertContextScopeMentions(editor, scopeItems, options) {
  if (scopeItems.length !== 0) {
    editor.update(
      () => {
        var rootOrSelection = $getRoot();
        if (!rootOrSelection.getFirstChild()) {
          rootOrSelection.append($createParagraphNode());
        }
        rootOrSelection = moveSelectionBeforeGhostText(rootOrSelection.selectEnd());
        var insertionPoint = $isRangeSelection(rootOrSelection)
            ? rootOrSelection.isBackward()
              ? rootOrSelection.focus
              : rootOrSelection.anchor
            : null,
          nodesToInsert = [];
        if (needsLeadingSpaceAtPoint(insertionPoint)) {
          nodesToInsert.push($createTextNode(" "));
        }
        for (let scopeItem of scopeItems)
          nodesToInsert.push($createContextScopeMentionNode(scopeItem), $createTextNode(" "));
        if ($isRangeSelection(rootOrSelection)) {
          rootOrSelection.insertNodes(nodesToInsert);
        } else {
          $insertNodes(nodesToInsert);
        }
      },
      {
        discrete: true,
        tag: options?.skipDomSelection
          ? ["skip-scroll-into-view", "skip-dom-selection"]
          : "skip-scroll-into-view",
      }
    );
  }
}
export function insertFileScopeMention(editor, absoluteUri) {
  insertContextScopeMention(
    editor,
    create(codeiumCommonPb.ContextScopeItemSchema, {
      scopeItem: {
        case: "file",
        value: {
          absoluteUri: absoluteUri,
        },
      },
    })
  );
}
export function $createContextScopeMentionNode(scopeItem, extraData) {
  return $createBeautifulMentionNode(
    scopeItem.scopeItem?.case === "slashCommand" ? "/" : "@",
    getScopeMentionValue(scopeItem),
    {
      data: toJsonString(codeiumCommonPb.ContextScopeItemSchema, scopeItem),
      ...extraData,
    }
  );
}
function isLexicalElementEmpty(node) {
  for (node = node.getFirstChild(); node !== null; node = node.getNextSibling())
    if (
      !$isGhostTextNode(node) &&
      !$isLineBreakNode(node) &&
      ($isDecoratorNode(node) ||
        ($isElementNode(node) ? !isLexicalElementEmpty(node) : /\S/.test(node.getTextContent())))
    )
      return false;
  return true;
}
export function splitBlockAtLineBreak(lineBreakNode) {
  var parent = lineBreakNode.getParent();
  if (!$isParagraphNode(parent) && !$isListItemNode(parent)) return null;
  var key = parent.getKey(),
    selection = $getSelection(),
    newBlock = (point) => (point.type === "element" && point.key === key ? point.offset : null),
    [anchorOffset, focusOffset] = $isRangeSelection(selection)
      ? [newBlock(selection.anchor), newBlock(selection.focus)]
      : [null, null],
    lineBreakIndex =
      anchorOffset !== null || focusOffset !== null ? getIndexWithinParent(lineBreakNode) : 0;
  newBlock = $copyNode(parent);
  var nextSiblings = getNextSiblings(lineBreakNode);
  if (nextSiblings.length > 0) {
    newBlock.splice(0, 0, nextSiblings);
  }
  parent.insertAfter(newBlock);
  lineBreakNode.remove();
  if ($isRangeSelection(selection)) {
    let key2 = newBlock.getKey();
    lineBreakNode = (targetPoint, offset) => {
      if (offset !== null) {
        targetPoint.set(
          offset > lineBreakIndex ? key2 : key,
          offset > lineBreakIndex ? offset - lineBreakIndex - 1 : offset,
          "element"
        );
      }
    };
    lineBreakNode(selection.anchor, anchorOffset);
    lineBreakNode(selection.focus, focusOffset);
  }
  return newBlock;
}
export function consumePendingMention(editor, key) {
  editor = pendingMentionsByEditor.get(editor);
  if (!editor?.has(key)) return false;
  editor.delete(key);
  return true;
}
export function collectPendingMentionNodes() {
  var pendingNodes = [],
    visit = (elementNode) => {
      for (let childNode of elementNode.getChildren()) {
        if (childNode instanceof replace && String(childNode.getData()?.resolving ?? "") === "true")
          pendingNodes.push(childNode);
        else if ($isElementNode(childNode)) visit(childNode);
      }
    };
  visit($getRoot());
  return pendingNodes;
}
export function clearLexicalEditor(editor, options) {
  editor.update(
    () => {
      var root = $getRoot();
      if (options?.recordPendingMentions) {
        let pendingNodes = collectPendingMentionNodes();
        if (pendingNodes.length > 0) {
          let pendingKeys = pendingMentionsByEditor.get(editor) ?? new Set();
          pendingMentionsByEditor.set(editor, pendingKeys);
          for (let pendingNode of pendingNodes) pendingKeys.add(pendingNode.getKey());
        }
      } else pendingMentionsByEditor.delete(editor);
      root.setDirection(null);
      root.clear();
    },
    options?.skipDomSelection
      ? {
          tag: "skip-dom-selection",
        }
      : undefined
  );
}
export function selectEditorEndWithoutScroll(editor) {
  editor.update(
    () => {
      $getRoot().selectEnd();
    },
    {
      discrete: true,
      tag: "skip-scroll-into-view",
    }
  );
}
export function focusEditorWithoutScroll(editor) {
  editor._rootElement?.focus({
    preventScroll: true,
  });
  editor.focus();
}
function needsLeadingSpaceAtPoint(point) {
  if (point?.type === "text") {
    var node = getPointNode(point);
    if (point.offset > 0) return /\S/.test(node.getTextContent()[point.offset - 1] ?? "");
    for (node = node.getPreviousSibling(); node !== null; node = node.getPreviousSibling())
      if (!$isGhostTextNode(node)) {
        if ($isLineBreakNode(node)) break;
        return $isDecoratorNode(node) ? true : /\S$/.test(node.getTextContent());
      }
    return false;
  }
  if (point?.type === "element") {
    node = getPointNode(point);
    if (!$isElementNode(node)) return false;
    for (point = point.offset - 1; point >= 0; point--) {
      let childAtIndex = getChildAtIndex(node, point);
      if (childAtIndex && !$isGhostTextNode(childAtIndex)) {
        if ($isLineBreakNode(childAtIndex)) break;
        return $isDecoratorNode(childAtIndex) ? true : /\S$/.test(childAtIndex.getTextContent());
      }
    }
  }
  return false;
}
function moveSelectionBeforeGhostText(selection) {
  for (
    ;
    $isRangeSelection(selection) &&
    selection.isCollapsed() &&
    selection.anchor.type === "element" &&
    selection.anchor.offset > 0;
  ) {
    var node = getPointNode(selection.anchor);
    if (!$isElementNode(node)) break;
    node = getChildAtIndex(node, selection.anchor.offset - 1);
    if (!$isGhostTextNode(node)) break;
    selection = selectPrevious(node);
  }
  return selection;
}
export function insertTriggerText(lexical, triggerText) {
  lexical.dispatchCommand(CLEAR_DISMISSED_STICKY_MENTION_COMMAND, undefined);
  lexical.update(
    () => {
      var selection = $getSelection() || $getPreviousSelection();
      if (selection === null) {
        selection = $getRoot().selectEnd();
      }
      selection = moveSelectionBeforeGhostText(selection);
      var textNode = $isRangeSelection(selection)
        ? selection.isBackward()
          ? selection.focus
          : selection.anchor
        : null;
      textNode = needsLeadingSpaceAtPoint(textNode);
      textNode = $createTextNode(textNode ? ` ${triggerText}` : triggerText);
      if ($isRangeSelection(selection)) {
        selection.insertNodes([textNode]);
      } else {
        $insertNodes([textNode]);
      }
    },
    {
      discrete: true,
    }
  );
}
export function isEditorFocusedWithSelection(editor) {
  if (!document) return false;
  var rootElement = editor._rootElement;
  if (!rootElement) return false;
  rootElement = rootElement.contains(document.activeElement);
  var selection = editor.getEditorState().read(() => editor.getEditorState()._selection);
  return rootElement && selection !== null;
}
export function insertBrowserSlashCommand(current, info) {
  current.update(
    () => {
      var selection = $getSelection();
      if (!selection) {
        ensureEditorSelectionAtEnd();
        selection = $getSelection();
      }
      var mentionNode = create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "slashCommand",
            value: {
              info: info ?? {
                name: "browser",
                type: codeiumCommonPb.SlashCommandType.SYSTEM,
              },
              argumentValues: {},
            },
          },
        }),
        mentionData = {
          mentionText: "browser",
        };
      mentionData.data = toJsonString(codeiumCommonPb.ContextScopeItemSchema, mentionNode);
      mentionNode = $createBeautifulMentionNode("/", "browser", mentionData);
      selection?.insertNodes([mentionNode, $createTextNode(" ")]);
    },
    {
      discrete: true,
    }
  );
}
export function clearInputDraftAndScope(dispatch, payload) {
  dispatch(clearInputDraft(payload));
  getDictationRecordingStore().then((result) => result?.deleteUnleasedInScope(payload.scope));
}
export function createInputDraftsMap(store, dispatch) {
  return {
    get: (scope) => store.getState().inputDrafts.drafts[scope],
    has: (scope) => store.getState().inputDrafts.drafts[scope] !== undefined,
    set: (scope, draft) => {
      dispatch(
        setInputDraft({
          scope: scope,
          draft: draft,
        })
      );
    },
    delete: (scope) => {
      dispatch(
        clearInputDraft({
          scope: scope,
        })
      );
      return true;
    },
  };
}
function serializeInputDraftEntry(entry) {
  entry = {
    editorStateJson: entry.editorStateJson,
    media: entry.media.map((item) => toJson(codeiumCommonPb.MediaSchema, item)),
  };
  for (var length = JSON.stringify(entry).length; length > 2e5 && entry.media.length > 0;) {
    entry.media.pop();
    length = JSON.stringify(entry).length;
  }
  return {
    entry: entry,
    size: length,
  };
}
function selectDraftScopesWithinBudget(entries) {
  var set = new Set(),
    totalSize = 0;
  for (let d = entries.length - 1; d >= 0; d--) {
    totalSize += entries[d].size;
    if (totalSize > 1e6) break;
    set.add(entries[d].scope);
  }
  return set;
}
function serializeInputDrafts(drafts) {
  var serializedEntries = Object.keys(drafts)
      .filter((item) => !item.startsWith(SIDE_QUESTION_DRAFT_PREFIX))
      .slice(-25)
      .map((scope) => ({
        scope: scope,
        ...serializeInputDraftEntry(drafts[scope]),
      })),
    scopesWithinBudget = selectDraftScopesWithinBudget(serializedEntries),
    serializedDrafts = {};
  for (let { scope: scope, entry: entry } of serializedEntries) {
    if (scopesWithinBudget.has(scope)) serializedDrafts[scope] = entry;
  }
  return JSON.stringify(serializedDrafts);
}
function isValidInputDraftEntry(entry) {
  return (
    isPlainObject4(entry) && isPlainObject4(entry.editorStateJson) && Array.isArray(entry.media)
  );
}
function isValidInputDraftsMap(draftsMap) {
  return isPlainObject4(draftsMap) && Object.values(draftsMap).every(isValidInputDraftEntry);
}
function parsePersistedInputDrafts(rawJson) {
  var parsed = parseValidatedJson(rawJson, isValidInputDraftsMap);
  if (!parsed.success) return {};
  rawJson = {};
  for (let [scopeKey, rawEntry] of Object.entries(parsed.data)) {
    parsed = scopeKey;
    let entry = rawEntry;
    if (!parsed.startsWith(SIDE_QUESTION_DRAFT_PREFIX)) {
      rawJson[parsed] = {
        editorStateJson: entry.editorStateJson,
        media: entry.media.flatMap((item) => {
          try {
            return [fromJson(codeiumCommonPb.MediaSchema, item)];
          } catch {
            return [];
          }
        }),
      };
    }
  }
  return rawJson;
}
function createInputDraftsPersistenceMiddleware() {
  var storage = null,
    analyticsService = null,
    listenerMiddleware = createListenerMiddleware(),
    startListening = listenerMiddleware.startListening.withTypes();
  startListening({
    actionCreator: startInputDraftsPersistence,
    effect: (action, { dispatch: dispatch }) => {
      var storageService = action.payload.storageService;
      storage = storageService;
      analyticsService = action.payload.analyticsService ?? null;
      dispatch(
        restoreInputDrafts(
          parsePersistedInputDrafts(storageService.get("conversation-input-drafts"))
        )
      );
    },
  });
  startListening({
    predicate: (action) =>
      storage === null
        ? false
        : setInputDraft.match(action) || clearInputDraft.match(action)
          ? !action.payload.scope.startsWith(SIDE_QUESTION_DRAFT_PREFIX)
          : cleanupDeletedConversation.match(action),
    effect: (action, { getState: getState }) => {
      try {
        storage?.store(
          "conversation-input-drafts",
          serializeInputDrafts(getState().inputDrafts.drafts)
        );
      } catch (error) {
        if (analyticsService) {
          recordUiClientError(analyticsService, uiErrorIds.INPUT_DRAFTS_PERSIST_FAILED, error);
        }
      }
    },
  });
  return listenerMiddleware.middleware;
}
function isValidCascadeId(cascadeId) {
  return !!cascadeId && !isPlaceholderCascadeId(cascadeId);
}
function getCascadeGroupKey(item) {
  return [...item].sort().join("+");
}
function findOverlappingCascadeGroups(layoutIndexFromStorage, activeLayoutCascadeIds) {
  var validCascadeIds = activeLayoutCascadeIds.filter(isValidCascadeId);
  if (validCascadeIds.length === 0) return [];
  var cascadeGroupKey = getCascadeGroupKey(validCascadeIds);
  return layoutIndexFromStorage.filter((item) =>
    getCascadeGroupKey(item) === cascadeGroupKey
      ? false
      : item.some((item) => validCascadeIds.includes(item))
  );
}
function removeCascadeFromLayoutGroups(layoutIndexFromStorage, cascadeId) {
  var staleGroups = layoutIndexFromStorage.filter((item) => item.includes(cascadeId));
  return {
    nextGroups: layoutIndexFromStorage
      .map((item) => item.filter((item) => item !== cascadeId))
      .filter((item) => item.filter(isValidCascadeId).length > 1),
    staleGroups: staleGroups,
  };
}
function upsertLayoutCascadeGroup(layoutIndexFromStorage, activeLayoutCascadeIds) {
  activeLayoutCascadeIds = activeLayoutCascadeIds.filter(isValidCascadeId);
  if (activeLayoutCascadeIds.length === 0) return layoutIndexFromStorage;
  var cascadeGroupKey = getCascadeGroupKey(activeLayoutCascadeIds),
    set = new Set(
      findOverlappingCascadeGroups(layoutIndexFromStorage, activeLayoutCascadeIds).map(
        getCascadeGroupKey
      )
    );
  layoutIndexFromStorage = layoutIndexFromStorage.filter(
    (item) => !set.has(getCascadeGroupKey(item))
  );
  var hasGroup = layoutIndexFromStorage.some(
    (item) => getCascadeGroupKey(item) === cascadeGroupKey
  );
  if (activeLayoutCascadeIds.length > 1 && !hasGroup) {
    layoutIndexFromStorage.push(activeLayoutCascadeIds);
  }
  return layoutIndexFromStorage.filter((item) => item.length > 1 && item.some(isValidCascadeId));
}
export function filterValidConversationGroups(groups) {
  return groups.filter((item) => item.length > 1 && item.some(isValidCascadeId));
}
export function serializeConversationGroups(groups) {
  return JSON.stringify(groups);
}
function loadLayoutIndexFromStorage(storageService) {
  if ((storageService = storageService.get("antigravity-multi-conversation-layout-v3-index")))
    try {
      var groups = filterValidConversationGroups(JSON.parse(storageService));
    } catch {
      groups = [];
    }
  else groups = [];
  return groups;
}
function saveLayoutIndexToStorage(storageService, groups) {
  storageService.store(
    "antigravity-multi-conversation-layout-v3-index",
    serializeConversationGroups(groups)
  );
}
function getLayoutStorageKey(cascadeIds) {
  return `antigravity-multi-conversation-layout-v3-${[...cascadeIds].sort().join("+")}`;
}
export function getLayoutCascadeIds(rootNode) {
  return rootNode
    ? rootNode.type === "pane"
      ? rootNode.cascadeId
        ? [rootNode.cascadeId]
        : []
      : rootNode.type === "split" && Array.isArray(rootNode.children)
        ? rootNode.children.flatMap(getLayoutCascadeIds)
        : []
    : [];
}
export function getActiveLayoutCascadeIds(rootNode) {
  return getLayoutCascadeIds(rootNode).filter((item) => !isPlaceholderCascadeId(item));
}
export function collectPaneIds(layoutNode) {
  return layoutNode
    ? layoutNode.type === "pane"
      ? layoutNode.id
        ? [layoutNode.id]
        : []
      : layoutNode.type === "split" && Array.isArray(layoutNode.children)
        ? layoutNode.children.flatMap(collectPaneIds)
        : []
    : [];
}
export function findLayoutPaneByCascadeId(layoutNode, cascadeId) {
  if (!layoutNode) return null;
  if (layoutNode.type === "pane") return layoutNode.cascadeId === cascadeId ? layoutNode : null;
  if (layoutNode.type === "split" && Array.isArray(layoutNode.children))
    for (let childNode of layoutNode.children)
      if ((layoutNode = findLayoutPaneByCascadeId(childNode, cascadeId))) return layoutNode;
  return null;
}
function isValidLayoutNode(rootNode) {
  return rootNode && typeof rootNode === "object"
    ? rootNode.type === "pane"
      ? typeof rootNode.id === "string" && typeof rootNode.cascadeId === "string"
      : rootNode.type === "split"
        ? typeof rootNode.id === "string" &&
          (rootNode.direction === "horizontal" || rootNode.direction === "vertical") &&
          Array.isArray(rootNode.children) &&
          rootNode.children.length > 0 &&
          rootNode.children.every(isValidLayoutNode)
        : false
    : false;
}
function deleteLayoutFromStorage(cascadeIds, storageService) {
  try {
    if (cascadeIds && cascadeIds.length !== 0) {
      var layoutStorageKey = getLayoutStorageKey(cascadeIds);
      if (storageService) {
        storageService.remove(layoutStorageKey);
      } else {
        if (typeof window !== "undefined" && window.localStorage) {
          window.localStorage.removeItem(layoutStorageKey);
        }
      }
    }
  } catch (error) {
    console.error("[layoutStorage] Failed to delete old layout key:", error);
  }
}
function saveLayoutToStorage(rootNode, focusedPaneId, cancelActiveListeners) {
  try {
    let layoutCascadeIds = getLayoutCascadeIds(rootNode);
    if (
      layoutCascadeIds.filter((item) => item !== "_new").length !== 0 &&
      !layoutCascadeIds.some(isCustomViewCascadeId)
    ) {
      var layoutStorageKey = getLayoutStorageKey(layoutCascadeIds),
        serializedLayout = JSON.stringify({
          rootNode: rootNode,
          focusedPaneId: focusedPaneId,
        });
      if (cancelActiveListeners) {
        cancelActiveListeners.store(layoutStorageKey, serializedLayout);
      } else {
        if (typeof window !== "undefined" && window.localStorage) {
          window.localStorage.setItem(layoutStorageKey, serializedLayout);
        }
      }
    }
  } catch (error) {
    console.error("[layoutStorage] Failed to save layout to storage:", error);
  }
}
export function loadLayoutFromStorage(cascadeIds, storageService) {
  try {
    if (!cascadeIds || cascadeIds.length === 0) return null;
    let layoutStorageKey = getLayoutStorageKey(cascadeIds),
      rawLayout = null;
    if (storageService) {
      rawLayout = storageService.get(layoutStorageKey);
    } else {
      if (typeof window !== "undefined" && window.localStorage) {
        rawLayout = window.localStorage.getItem(layoutStorageKey);
      }
    }
    if (!rawLayout) return null;
    let parsedLayout = JSON.parse(rawLayout);
    var isValid;
    if (
      (isValid = parsedLayout && parsedLayout.rootNode && isValidLayoutNode(parsedLayout.rootNode))
    ) {
      var rootNode = parsedLayout.rootNode;
      if (rootNode) {
        var paneIds = collectPaneIds(rootNode);
        isValid = new Set(paneIds).size === paneIds.length;
      } else isValid = true;
    }
    if (!isValid) return null;
    let layoutCascadeIds = getLayoutCascadeIds(parsedLayout.rootNode);
    if (
      layoutCascadeIds.length === cascadeIds.length &&
      [...layoutCascadeIds].sort().join("+") === [...cascadeIds].sort().join("+")
    ) {
      let validPaneIds = collectPaneIds(parsedLayout.rootNode),
        hasValidFocusedPane =
          typeof parsedLayout.focusedPaneId === "string" &&
          validPaneIds.includes(parsedLayout.focusedPaneId);
      return {
        rootNode: parsedLayout.rootNode,
        focusedPaneId: hasValidFocusedPane ? parsedLayout.focusedPaneId : validPaneIds[0],
      };
    }
  } catch (error) {
    console.error("[layoutStorage] Failed to load layout from storage:", error);
  }
  return null;
}
function createLayoutPersistenceMiddleware() {
  var storageService = null,
    lastGroupKey = null,
    listenerMiddleware = createListenerMiddleware(),
    startListening = listenerMiddleware.startListening.withTypes();
  startListening({
    actionCreator: startLayoutPersistence,
    effect: (action) => {
      storageService = action.payload.storageService;
    },
  });
  startListening({
    actionCreator: stopLayoutPersistence,
    effect: () => {
      storageService = null;
    },
  });
  startListening({
    predicate: (action) => storageService !== null && action.type.startsWith("multiConvoLayout/"),
    effect: async (
      f,
      { getState: getState, cancelActiveListeners: cancelActiveListeners, delay: delay }
    ) => {
      var l = (f = identity);
      try {
        cancelActiveListeners();
        l(await f(delay(500)));
        if ((cancelActiveListeners = storageService)) {
          var multiConvoLayout = getState().multiConvoLayout,
            rootNode = multiConvoLayout?.rootNode;
          if (rootNode) {
            saveLayoutToStorage(
              rootNode,
              multiConvoLayout.focusedPaneId || "pane-1",
              cancelActiveListeners
            );
            var activeLayoutCascadeIds = getActiveLayoutCascadeIds(rootNode),
              groupKey = [...activeLayoutCascadeIds].sort().join("+");
            if (activeLayoutCascadeIds.length > 0 && groupKey !== lastGroupKey) {
              let layoutIndexFromStorage = loadLayoutIndexFromStorage(cancelActiveListeners);
              for (let overlappingGroup of findOverlappingCascadeGroups(
                layoutIndexFromStorage,
                activeLayoutCascadeIds
              ))
                deleteLayoutFromStorage(overlappingGroup, cancelActiveListeners);
              saveLayoutIndexToStorage(
                cancelActiveListeners,
                upsertLayoutCascadeGroup(layoutIndexFromStorage, activeLayoutCascadeIds)
              );
            }
            lastGroupKey = groupKey;
          }
        }
      } finally {
        f();
      }
    },
  });
  startListening({
    actionCreator: conversationEvicted,
    effect: (action) => {
      var storage = storageService;
      if (storage) {
        var layoutIndexFromStorage = loadLayoutIndexFromStorage(storage),
          { nextGroups: nextGroups, staleGroups: staleGroups } = removeCascadeFromLayoutGroups(
            layoutIndexFromStorage,
            action.payload.cascadeId
          );
        if (staleGroups.length !== 0) {
          for (let staleGroup of staleGroups) deleteLayoutFromStorage(staleGroup, storage);
          saveLayoutIndexToStorage(storage, nextGroups);
        }
      }
    },
  });
  return listenerMiddleware.middleware;
}
export function selectIsConversationFocused(state, cascadeId, paneId2) {
  var multiConvoLayout = state.multiConvoLayout,
    focusedPaneId = multiConvoLayout?.focusedPaneId;
  if (paneId2) return focusedPaneId === paneId2 || (!!cascadeId && focusedPaneId === cascadeId);
  if (!cascadeId) return false;
  if (
    multiConvoLayout?.rootNode &&
    (multiConvoLayout.rootNode.type !== "pane" || multiConvoLayout.rootNode.cascadeId !== "_new")
  ) {
    state = findLayoutPaneByCascadeId(multiConvoLayout.rootNode, cascadeId);
    return (
      !!state &&
      (focusedPaneId === state.id ||
        focusedPaneId === state.cascadeId ||
        focusedPaneId === cascadeId)
    );
  }
  if (!state.conversation) return true;
  focusedPaneId = state.conversation.convoState;
  return (
    (focusedPaneId?.type === "active"
      ? focusedPaneId.cascadeId
      : focusedPaneId?.type === "subagent"
        ? focusedPaneId.childConversationId
        : undefined) === cascadeId
  );
}
function getMaxLayoutNodeId(rootNode) {
  if (!rootNode) return 1;
  var maxId = 0,
    visit = (rootNode) => {
      if (rootNode.type === "pane") {
        if ((rootNode = rootNode.id.match(/^pane-(\d+)$/)))
          maxId = Math.max(maxId, parseInt(rootNode[1], 10));
      } else {
        let match = rootNode.id.match(/^(?:split|split-pane|pane)-(\d+)$/);
        if (match) {
          maxId = Math.max(maxId, parseInt(match[1], 10));
        }
        rootNode.children.forEach(visit);
      }
    };
  visit(rootNode);
  return maxId;
}
function normalizePaneWeights(length, weights) {
  if (length <= 0) return [];
  if (
    !weights ||
    weights.length !== length ||
    weights.some((item) => typeof item !== "number" || isNaN(item))
  )
    return Array(length).fill(100 / length);
  var totalWeight = weights.reduce((acc, item) => acc + item, 0);
  return totalWeight <= 0
    ? Array(length).fill(100 / length)
    : weights.map((item) => (item / totalWeight) * 100);
}
function isValidSelectedEnvironment(value) {
  if (!isPlainObject4(value)) return false;
  switch (value.type) {
    case "sot":
    case "copy":
      return true;
    case "cloud":
      return value.environmentId === undefined || typeof value.environmentId === "string";
    case "environment":
      return typeof value.id === "string";
    case "jj_worktree":
      return typeof value.worktreeUri === "string";
    default:
      return false;
  }
}
function createResourceSelectorPersistMiddleware() {
  var storageService = null,
    analyticsService = null,
    listenerMiddleware = createListenerMiddleware(),
    startListening = listenerMiddleware.startListening.withTypes(),
    safeStore = (key, value) => {
      try {
        storageService?.store(key, value);
      } catch (error) {
        if (analyticsService) {
          recordUiClientError(analyticsService, uiErrorIds.RESOURCE_SELECTOR_PERSIST_FAILED, error);
        }
      }
    };
  startListening({
    actionCreator: actionCreator5,
    effect: (action, { dispatch: dispatch }) => {
      var storage = action.payload.storageService;
      storageService = storage;
      analyticsService = action.payload.analyticsService ?? null;
      action = storage.get("new-convo-selected-environments");
      var parsed = parseValidatedJson(action, isPlainObject4);
      if (parsed.success) {
        action = {};
        for (let [projectId, rawEnv] of Object.entries(parsed.data)) {
          parsed = projectId;
          let env = rawEnv;
          if (isValidSelectedEnvironment(env)) {
            action[parsed] = env;
          }
        }
      } else action = {};
      dispatch(restoreSelectedEnvironments(action));
      if (storage.get("new-convo-magic-workspace-selected") === "true") {
        dispatch(setMagicWorkspaceSelected(true));
      } else {
        if ((storage = storage.get("new-convo-last-selected-project"))) {
          dispatch(setLastSelectedProject(storage));
        }
      }
    },
  });
  startListening({
    predicate: (action) => storageService !== null && setSelectedEnvironment.match(action),
    effect: (action, { getState: getState }) => {
      getState = getState().newConvoResourceSelector.selectedEnvironmentByProject;
      var recentProjectIds = Object.keys(getState).slice(-50),
        trimmedEnvs = {};
      for (m of recentProjectIds) trimmedEnvs[m] = getState[m];
      var m = JSON.stringify(trimmedEnvs);
      safeStore("new-convo-selected-environments", m);
    },
  });
  startListening({
    predicate: (action, prevState, nextState) =>
      storageService !== null &&
      (setMagicWorkspaceSelected.match(action) || setLastSelectedProject.match(action)) &&
      prevState.newConvoResourceSelector !== nextState.newConvoResourceSelector,
    effect: (action, { getState: getState }) => {
      getState = getState().newConvoResourceSelector;
      safeStore(
        "new-convo-magic-workspace-selected",
        String(getState.isMagicWorkspaceSelected ?? false)
      );
      safeStore("new-convo-last-selected-project", getState.lastSelectedProjectId ?? "");
    },
  });
  return listenerMiddleware.middleware;
}
export function selectHasPendingCreationEnv(state, cascadeId) {
  return state.newConvoWorkspace.convosWithPendingCreationEnvs[cascadeId] !== undefined;
}
function useSvgIdPrefix() {
  return `${React.useId().replace(/:/g, "")}-`;
}
export function isUserFileResource(resource) {
  return resource.type === 4 && resource.providerType === "user/file";
}
function isUserFileProjectResource(resource) {
  return resource.type.case === "remoteResource" && resource.type.value.type === "user/file";
}
export function isDriveOrUserFileResource(resource) {
  return (
    isUserFileResource(resource) ||
    !(
      resource.type !== 4 ||
      typeof resource.providerType !== "string" ||
      (resource.providerType !== "drive" &&
        resource.providerType !== "gdrive" &&
        !resource.providerType.startsWith("drive/"))
    )
  );
}
export function isDriveOrUserFileResource2(resource) {
  return (
    isUserFileProjectResource(resource) ||
    (resource.type.case === "remoteResource" &&
      (resource.type.value.type === "drive" ||
        resource.type.value.type === "gdrive" ||
        resource.type.value.type.startsWith("drive/")))
  );
}
export function getWorkspaceDisplayName(workspaceUri) {
  if (workspaceUri === "file:///google/src/files/head/depot/") return "google3";
  var parsedUri = tryParseUri(workspaceUri);
  if (parsedUri) {
    if ((workspaceUri = extractAbfsWorkspaceName(parsedUri.path))) return workspaceUri;
    workspaceUri = UriUtils.basename(parsedUri);
    if (workspaceUri === "google3" && parsedUri.path.startsWith("/google/")) {
      workspaceUri = UriUtils.basename(UriUtils.dirname(parsedUri)) || "Google3";
    }
    return workspaceUri ? workspaceUri : parsedUri.path;
  }
  return workspaceUri || "";
}
export function getProjectResourceLabel(resource) {
  switch (resource.type) {
    case 1:
    case 0:
    case 3:
      return getWorkspaceDisplayName(resource.uri);
    case 4:
      return resource.displayName || resource.resourceId;
    case 2:
      return "Google3";
    default:
      return "Unknown";
  }
}
export function replaceProjectResource(resources, projectResourceKey, replacement) {
  return resources.map((item) =>
    getProjectResourceKey(item) === projectResourceKey ? replacement : item
  );
}
export function removeProjectResource(resources, keyOrId) {
  return resources.filter((item) => {
    if (getProjectResourceKey(item) === keyOrId) return false;
    if (item.type.case === "remoteResource") {
      if (
        (item = item.type.value) &&
        (`${item.type}:${item.resourceId}` === keyOrId ||
          item.resourceId === keyOrId ||
          (item.url && item.url === keyOrId))
      )
        return false;
    } else if (item.type.case === "gitFolder" && item.type.value?.folderUri === keyOrId)
      return false;
    return true;
  });
}
export function removeGoogle3ProjectResources(resources) {
  return resources.filter((item) => item.type.case !== "google3");
}
export function upsertProjectResource(resources2, resource) {
  var normalizedFolderUri = getNormalizedFolderUri(resource);
  if (
    normalizedFolderUri &&
    resources2.some((item) => getNormalizedFolderUri(item) === normalizedFolderUri)
  )
    return resources2;
  var projectResourceKey = getProjectResourceKey(resource);
  return projectResourceKey &&
    resources2.some((item) => getProjectResourceKey(item) === projectResourceKey)
    ? isUserFileProjectResource(resource)
      ? resources2.map((item) =>
          getProjectResourceKey(item) === projectResourceKey ? resource : item
        )
      : resources2
    : [...resources2, resource];
}
export function resolvePathToFileUri(inputPath, homeDirUri) {
  inputPath = inputPath.trim();
  if (!inputPath) return "";
  if (
    inputPath.startsWith("~") &&
    homeDirUri &&
    (homeDirUri = typeof homeDirUri === "string" ? homeDirUri : homeDirUri.toString())
  ) {
    homeDirUri = homeDirUri.endsWith("/") ? homeDirUri.slice(0, -1) : homeDirUri;
    inputPath = inputPath.slice(1).startsWith("/") ? inputPath.slice(1) : "/" + inputPath.slice(1);
    inputPath = homeDirUri + inputPath;
  }
  homeDirUri = tryParseUri(inputPath);
  if (homeDirUri?.scheme === "file") {
    inputPath = createFileUri(homeDirUri.fsPath).toString();
  } else {
    if (!(homeDirUri && homeDirUri.scheme)) {
      inputPath = createFileUri(inputPath).toString();
    }
  }
  return inputPath;
}
export function extractGoogleWorkspaceName(workspaceUri) {
  if ((workspaceUri = tryParseUri(workspaceUri)))
    return (workspaceUri = workspaceUri.path.match(/^\/google\/(src|cog)\/cloud\/[^/]+\/([^/]+)/))
      ? workspaceUri[2]
      : undefined;
}
export function getWorkspaceLabel(workspaceUri) {
  if (workspaceUri) {
    var parsedUri = tryParseUri(workspaceUri);
    if (parsedUri)
      return (workspaceUri = extractGoogleWorkspaceName(workspaceUri))
        ? workspaceUri
        : (workspaceUri = extractAbfsWorkspaceName(parsedUri.path))
          ? formatAbfsWorkspaceLabel(workspaceUri, getAbfsInstance(parsedUri.path))
          : UriUtils.basename(parsedUri) || undefined;
  }
}
export function hasDuplicateProjectName(projects, projectName, projectId) {
  var normalizedName = projectName.trim().toLowerCase();
  return projects.some(
    (item) =>
      item.project.id !== projectId && item.project.name.trim().toLowerCase() === normalizedName
  );
}
export function getUniqueProjectName(workspaceUri, projects) {
  var workspaceLabel = getWorkspaceLabel(workspaceUri) ?? "workspace";
  if (!hasDuplicateProjectName(projects, workspaceLabel)) return workspaceLabel;
  var parsedUri = tryParseUri(workspaceUri);
  if (parsedUri) {
    var currentUri = parsedUri;
    if (
      extractGoogleWorkspaceName(workspaceUri) &&
      UriUtils.basename(currentUri).toLowerCase() === "google3"
    ) {
      currentUri = UriUtils.dirname(currentUri);
    } else {
      if (
        isAbfsFuchsiaPath(parsedUri.path) &&
        UriUtils.basename(currentUri).toLowerCase() === "fuchsia"
      ) {
        currentUri = UriUtils.dirname(currentUri);
      }
    }
    workspaceUri = [];
    for (parsedUri = Infinity; currentUri.path.length < parsedUri;) {
      parsedUri = currentUri.path.length;
      let segment = UriUtils.basename(currentUri);
      if (segment) {
        workspaceUri.unshift(segment);
      }
      currentUri = UriUtils.dirname(currentUri);
    }
    currentUri = workspaceUri;
  } else currentUri = [];
  for (workspaceUri = currentUri.length - 2; workspaceUri >= 0; workspaceUri--) {
    parsedUri = currentUri.slice(workspaceUri).join("/");
    if (!hasDuplicateProjectName(projects, parsedUri)) return parsedUri;
  }
  currentUri = 2;
  for (
    workspaceUri = `${workspaceLabel} (${currentUri})`;
    hasDuplicateProjectName(projects, workspaceUri);
  ) {
    currentUri++;
    workspaceUri = `${workspaceLabel} (${currentUri})`;
  }
  return workspaceUri;
}
export function normalizeWorkspaceRootUri(workspaceUri) {
  var parsedUri = tryParseUri(workspaceUri);
  if (!parsedUri) return workspaceUri;
  var isGoogleWorkspace = !!extractGoogleWorkspaceName(workspaceUri),
    isAbfsFuchsia = isAbfsFuchsiaPath(parsedUri.path);
  if (!isGoogleWorkspace && !isAbfsFuchsia) return workspaceUri;
  workspaceUri = UriUtils.basename(parsedUri).toLowerCase();
  return (isGoogleWorkspace && workspaceUri === "google3") ||
    (isAbfsFuchsia && workspaceUri === "fuchsia")
    ? UriUtils.dirname(parsedUri).toString()
    : parsedUri.toString();
}
function filterPersistableSidePanelTabs(pane) {
  var tabs = pane.tabs.filter(
    (tab) =>
      !(
        EPHEMERAL_SIDE_PANEL_TABS.has(tab.content.type) ||
        (tab.content.type === "mcpAppView"
          ? !isMcpAppViewPersistable(tab.content.mcpAppView)
          : tab.content.type === "customView" &&
            tab.content.customView.serializedInputs.length > 16384)
      )
  );
  if (tabs.length === pane.tabs.length) return pane;
  var activeTabId = tabs.some((item) => item.id === pane.activeTabId)
    ? pane.activeTabId
    : "overview";
  return {
    ...pane,
    tabs: tabs,
    activeTabId: activeTabId,
  };
}
function capSidePanelTabs(pane) {
  if (pane.tabs.length <= 50) return pane;
  var set = new Set(pane.tabs.slice(-50).map((item) => item.id));
  if (pane.activeTabId && !set.has(pane.activeTabId)) {
    let evictedTab = pane.tabs.find((tab) => set.has(tab.id));
    if (evictedTab) {
      set.delete(evictedTab.id);
    }
    set.add(pane.activeTabId);
  }
  return {
    ...pane,
    tabs: pane.tabs.filter((tab) => set.has(tab.id)),
  };
}
function sanitizeSidePanelPanes(panes) {
  var defaultSidePanelPane = createDefaultSidePanelPane(),
    paneKeys = Object.keys(panes)
      .filter((item) => !equalityFn(panes[item], defaultSidePanelPane))
      .slice(-20),
    sanitizedPanes = {};
  for (let paneKey of paneKeys)
    sanitizedPanes[paneKey] = capSidePanelTabs(filterPersistableSidePanelTabs(panes[paneKey]));
  return sanitizedPanes;
}
function serializeSidePanelSession(sidePanel) {
  sidePanel = {
    conversationPanes: sanitizeSidePanelPanes(sidePanel.conversationPanes),
    newConversationPanes: sanitizeSidePanelPanes(sidePanel.newConversationPanes),
    homePane: sidePanel.homePane
      ? capSidePanelTabs(filterPersistableSidePanelTabs(sidePanel.homePane))
      : sidePanel.homePane,
  };
  return JSON.stringify(sidePanel, (key, value) =>
    EXCLUDED_SIDE_PANEL_KEYS.has(key) ? undefined : value
  );
}
function isValidSidePanelSession(value) {
  return (
    isPlainObject4(value) &&
    (value.conversationPanes === undefined || isPlainObject4(value.conversationPanes)) &&
    (value.newConversationPanes === undefined || isPlainObject4(value.newConversationPanes)) &&
    (value.homePane === undefined || isPlainObject4(value.homePane))
  );
}
function createSidePanelPersistenceMiddleware() {
  var storage = null,
    analyticsService = null,
    listenerMiddleware = createListenerMiddleware(),
    startListening = listenerMiddleware.startListening.withTypes();
  startListening({
    actionCreator: actionCreator6,
    effect: (action, { dispatch: dispatch }) => {
      var storageService = action.payload.storageService;
      storage = storageService;
      analyticsService = action.payload.analyticsService ?? null;
      action = storageService.get("aux-pane-session");
      action = parseValidatedJson(action, isValidSidePanelSession);
      dispatch(
        restorePersistedPanes2(
          action.success
            ? {
                conversationPanes: action.data.conversationPanes ?? {},
                newConversationPanes: action.data.newConversationPanes ?? {},
                homePane: action.data.homePane,
              }
            : EMPTY_AUX_PANE_SESSION
        )
      );
    },
  });
  startListening({
    predicate: (action) =>
      storage !== null &&
      action.type.startsWith("sidePanel/") &&
      !restorePersistedPanes2.match(action) &&
      !actionCreator6.match(action),
    effect: async (
      f,
      { getState: getState, cancelActiveListeners: cancelActiveListeners, delay: delay }
    ) => {
      var l = (f = identity);
      try {
        cancelActiveListeners();
        l(await f(delay(500)));
        try {
          storage?.store("aux-pane-session", serializeSidePanelSession(getState().sidePanel));
        } catch (error) {
          if (analyticsService) {
            recordUiClientError(analyticsService, uiErrorIds.AUX_PANE_PERSIST_FAILED, error);
          }
        }
      } finally {
        f();
      }
    },
  });
  return listenerMiddleware.middleware;
}
function createSidePanelRootScopeMiddleware() {
  return (store) => (next) => (action) => {
    if (!setSidePanelOpen.match(action)) return next(action);
    var payload = action.payload,
      panelScope = payload.panelScope;
    if (panelScope.kind !== "cascadeId") return next(action);
    panelScope = panelScope.cascadeId;
    var cascadeId = selectRootConversationId(store.getState(), panelScope);
    return cascadeId === panelScope
      ? next(action)
      : next(
          setSidePanelOpen({
            ...payload,
            panelScope: {
              kind: "cascadeId",
              cascadeId: cascadeId,
            },
          })
        );
  };
}
function touchInlineCardCascade(state, cascadeId) {
  var existingIndex = state.cascadeOrder.indexOf(cascadeId);
  if (existingIndex >= 0) {
    state.cascadeOrder.splice(existingIndex, 1);
  }
  for (state.cascadeOrder.push(cascadeId); state.cascadeOrder.length > 50;) {
    cascadeId = state.cascadeOrder.shift();
    if (cascadeId !== undefined) {
      delete state.answersByCascade[cascadeId];
      delete state.errorsByCascade[cascadeId];
    }
  }
}
function capInlineCardEntries(entries) {
  var keys = Object.keys(entries);
  if (!(keys.length <= 200)) for (let key of keys.slice(0, keys.length - 200)) delete entries[key];
}
function removeInlineCardError(state, cascadeId, cardKey) {
  var cascadeErrors = state.errorsByCascade[cascadeId];
  if (cascadeErrors && cardKey in cascadeErrors) {
    delete cascadeErrors[cardKey];
    if (Object.keys(cascadeErrors).length === 0) {
      delete state.errorsByCascade[cascadeId];
    }
  }
}
export function subscribeVoiceAudioActivity(listener) {
  voiceAudioActivityListeners.add(listener);
  return () => {
    voiceAudioActivityListeners.delete(listener);
  };
}
function emitVoiceAudioActivity(source) {
  voiceAudioActivityListeners.forEach((item) => {
    item(source);
  });
}
export function getVoiceSpeakerLevel() {
  if (!voiceAudioAnalyser || !voiceAnalyserBuffer) return 0;
  voiceAudioAnalyser.getFloatTimeDomainData(voiceAnalyserBuffer);
  var samples = voiceAnalyserBuffer;
  if (samples.length) {
    var sumSquares = 0;
    for (let c = 0; c < samples.length; c++) sumSquares += samples[c] * samples[c];
    samples = Math.min(1, Math.sqrt(sumSquares / samples.length) * 5);
  } else samples = 0;
  return samples;
}
export function createAudioContext(sampleRate) {
  if (sampleRate !== undefined && Number.isFinite(sampleRate) && sampleRate >= 8e3)
    try {
      return new AudioContext({
        sampleRate: sampleRate,
      });
    } catch {}
  return new AudioContext();
}
export function getDesktopMicBridge() {
  var bridge = typeof window !== "undefined" ? window.desktopMic : undefined;
  if (
    bridge &&
    typeof bridge.getAccessStatus === "function" &&
    typeof bridge.requestAccess === "function" &&
    typeof bridge.openSystemPreferences === "function"
  )
    return bridge;
}
async function queryMicPermissionState() {
  try {
    return (
      await navigator.permissions?.query({
        name: "microphone",
      })
    )?.state;
  } catch {}
}
function normalizeMicDeviceId(deviceId) {
  return deviceId && deviceId !== "default" ? deviceId : undefined;
}
function getErrorName(error) {
  return error instanceof DOMException || error instanceof Error ? error.name : undefined;
}
export async function acquireMicrophoneStream(audio2, audio, isAborted) {
  let exact = normalizeMicDeviceId(audio);
  if (!exact)
    return navigator.mediaDevices.getUserMedia({
      audio: audio2,
    });
  audio = {
    ...audio2,
    deviceId: {
      exact: exact,
    },
  };
  try {
    return await navigator.mediaDevices.getUserMedia({
      audio: audio,
    });
  } catch (error) {
    let errorName = getErrorName(error);
    if (isAborted?.() || errorName === "NotAllowedError" || errorName === "SecurityError")
      throw error;
    if (errorName !== "OverconstrainedError" && errorName !== "NotFoundError") {
      await new Promise((resolve) => {
        window.setTimeout(resolve, 150);
      });
      if (isAborted?.()) throw error;
      try {
        return await navigator.mediaDevices.getUserMedia({
          audio: audio,
        });
      } catch (error) {
        let errorName = getErrorName(error);
        if (isAborted?.() || errorName === "NotAllowedError" || errorName === "SecurityError")
          throw error;
      }
    }
    return navigator.mediaDevices.getUserMedia({
      audio: {
        ...audio2,
        deviceId: {
          ideal: exact,
        },
      },
    });
  }
}
function withTimeoutAndAbort(operation, timeoutMs, signal, onCancel) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      onCancel?.();
      reject(new DOMException("Aborted", "AbortError"));
    } else {
      var settled = false,
        cleanup = () => {
          window.clearTimeout(timeoutId);
          signal?.removeEventListener("abort", onAbort);
        },
        onAbort = () => {
          var abortError = new DOMException("Aborted", "AbortError");
          if (!settled) {
            settled = true;
            cleanup();
            onCancel?.();
            reject(abortError);
          }
        },
        timeoutId = window.setTimeout(() => {
          var timeoutError = new DOMException("Microphone open timed out", "TimeoutError");
          if (!settled) {
            settled = true;
            cleanup();
            onCancel?.();
            reject(timeoutError);
          }
        }, timeoutMs);
      signal?.addEventListener("abort", onAbort, {
        once: true,
      });
      try {
        operation().then(
          (result) => {
            if (settled) {
              onCancel?.(result);
            } else {
              cleanup();
              resolve(result);
            }
          },
          (err) => {
            cleanup();
            if (!settled) {
              reject(err instanceof Error ? err : Error(String(err)));
            }
          }
        );
      } catch (error) {
        cleanup();
        reject(error instanceof Error ? error : Error(String(error)));
      }
    }
  });
}
function acquireMicrophoneStreamWithTimeout(
  micAudioConstraints,
  deviceId,
  timeoutMs = 5e3,
  signal
) {
  var aborted = false;
  return withTimeoutAndAbort(
    () => acquireMicrophoneStream(micAudioConstraints, deviceId, () => aborted),
    timeoutMs,
    signal,
    (stream) => {
      aborted = true;
      if (stream) {
        stopMediaStreamTracks(stream);
      }
    }
  );
}
function buildMicAudioConstraints(autoGainControl) {
  var constraints = {
    channelCount: 1,
    echoCancellation: true,
    noiseSuppression: true,
    voiceIsolation: true,
  };
  if (autoGainControl !== undefined) {
    constraints.autoGainControl = autoGainControl;
  }
  return constraints;
}
function getPrimaryAudioTrack(stream) {
  return stream.getAudioTracks?.()[0] ?? stream.getTracks()[0];
}
export function getMicCaptureDiagnostics() {
  var capture = activeMicCapture,
    stream = capture.stream && getPrimaryAudioTrack(capture.stream),
    settings = stream?.getSettings?.() ?? {},
    muteCounts = (stream && audioTrackMuteCounts.get(stream)) ?? {
      mute: 0,
      unmute: 0,
    },
    deviceId = settings.deviceId;
  return {
    track_state: stream?.readyState ?? "none",
    track_muted: String(stream?.muted ?? false),
    track_mute_events: String(muteCounts.mute),
    track_unmute_events: String(muteCounts.unmute),
    device_kind: deviceId
      ? deviceId === "default" || deviceId === "communications"
        ? deviceId
        : "device"
      : "none",
    sample_rate: String(settings.sampleRate ?? -1),
    channel_count: String(settings.channelCount ?? -1),
    audio_context_state: capture.ctx.state,
  };
}
function safeDisconnectAudioNode(source) {
  try {
    source.disconnect();
  } catch {}
}
function stopMediaStreamTracks(stream) {
  stream.getTracks().forEach((item) => {
    item.stop();
  });
}
function safeCloseAudioContext(audioContext) {
  audioContext?.close?.().catch(() => {});
}
export async function startMicAudioCapture(onAudioData, deviceId) {
  let options =
      typeof deviceId === "string" || deviceId === undefined
        ? {
            deviceId: deviceId,
            autoGainControl: false,
          }
        : deviceId,
    micAudioConstraints = buildMicAudioConstraints(options.autoGainControl),
    normalizedDeviceId = normalizeMicDeviceId(options.deviceId),
    stream =
      options.timeoutMs === undefined
        ? await acquireMicrophoneStream(micAudioConstraints, normalizedDeviceId)
        : await acquireMicrophoneStreamWithTimeout(
            micAudioConstraints,
            normalizedDeviceId,
            options.timeoutMs,
            options.signal
          );
  if (options.signal?.aborted) {
    stopMediaStreamTracks(stream);
    throw new DOMException("Aborted", "AbortError");
  }
  let setupAudioPipeline = async (mediaStream) => {
      let sampleRate = getPrimaryAudioTrack(mediaStream)?.getSettings?.().sampleRate,
        ctx;
      try {
        if (options.createAudioContext) {
          ctx = await options.createAudioContext(sampleRate);
        } else {
          ctx = createAudioContext(sampleRate);
          if (ctx.state === "suspended") {
            await ctx.resume();
          }
          await ctx.audioWorklet.addModule(
            "data:application/javascript;base64," + btoa(AUDIO_STREAMING_WORKLET_CODE)
          );
        }
        if (options.signal?.aborted) throw new DOMException("Aborted", "AbortError");
        return {
          ctx: ctx,
          source: ctx.createMediaStreamSource(mediaStream),
          worklet: new AudioWorkletNode(ctx, "audio-streaming-processor"),
        };
      } catch (error) {
        undefined;
        stopMediaStreamTracks(mediaStream);
        safeCloseAudioContext(ctx);
        throw error;
      }
    },
    { ctx: ctx, source: source, worklet: worklet } = await setupAudioPipeline(stream),
    stopped = false,
    pipelineClosed = false,
    flushTimeoutId = null,
    resolveFlush = null,
    flushPromise = null,
    cleanupTrackListeners = null,
    reconnectQueue = Promise.resolve(),
    teardownPipeline = () => {
      if (flushTimeoutId !== null) {
        window.clearTimeout(flushTimeoutId);
        flushTimeoutId = null;
      }
      if (!pipelineClosed) {
        pipelineClosed = true;
        worklet.port.onmessage = null;
        safeDisconnectAudioNode(worklet);
        safeCloseAudioContext(ctx);
      }
      if (resolveFlush) {
        let resolvePendingFlush = resolveFlush;
        resolveFlush = null;
        resolvePendingFlush();
      }
    },
    switchDevice = (nextDeviceId, expectedStream) => {
      var switchPromise = reconnectQueue.then(async () => {
        if (!(stopped || (expectedStream && stream !== expectedStream))) {
          var nextNormalizedDeviceId = normalizeMicDeviceId(nextDeviceId);
          if (
            expectedStream ||
            nextNormalizedDeviceId !== normalizedDeviceId ||
            getPrimaryAudioTrack(stream)?.readyState === "ended"
          ) {
            var nextStream = await acquireMicrophoneStreamWithTimeout(
              micAudioConstraints,
              nextNormalizedDeviceId
            );
            if (stopped) stopMediaStreamTracks(nextStream);
            else {
              var nextPipeline = await setupAudioPipeline(nextStream);
              if (stopped) {
                stopMediaStreamTracks(nextStream);
                safeDisconnectAudioNode(nextPipeline.source);
                safeDisconnectAudioNode(nextPipeline.worklet);
                safeCloseAudioContext(nextPipeline.ctx);
              } else {
                cleanupTrackListeners?.();
                cleanupTrackListeners = null;
                safeDisconnectAudioNode(source);
                teardownPipeline();
                stopMediaStreamTracks(stream);
                stream = nextStream;
                ctx = nextPipeline.ctx;
                source = nextPipeline.source;
                worklet = nextPipeline.worklet;
                normalizedDeviceId = nextNormalizedDeviceId;
                micLevel = 0;
                attachPipeline();
              }
            }
          }
        }
      });
      reconnectQueue = switchPromise.catch(() => {});
      return switchPromise;
    },
    attachPipeline = () => {
      var trackEnded = (pipelineClosed = false);
      worklet.port.onmessage = (event) => {
        if (event.data === "done") teardownPipeline();
        else if (event.data instanceof ArrayBuffer) {
          if (!stopped && !trackEnded) {
            var int16Array = new Int16Array(event.data);
            if (int16Array.length) {
              var sumSquares = 0;
              for (let J = 0; J < int16Array.length; J++) {
                let sample = int16Array[J] / 32768;
                sumSquares += sample * sample;
              }
              micLevel = Math.min(1, Math.sqrt(sumSquares / int16Array.length) * 5);
            } else micLevel = 0;
            if (micLevel >= 0.04) {
              emitVoiceAudioActivity("mic");
            }
          }
          onAudioData(event.data);
        }
      };
      source.connect(worklet);
      if (ctx.destination) {
        worklet.connect(ctx.destination);
      }
      var primaryAudioTrack = getPrimaryAudioTrack(stream);
      if (primaryAudioTrack?.addEventListener) {
        let boundStream = stream,
          onTrackEnded = () => {
            if (!(stopped || stream !== boundStream)) {
              trackEnded = true;
              micLevel = 0;
              switchDevice(undefined, boundStream).catch(() => {});
            }
          };
        primaryAudioTrack.addEventListener("ended", onTrackEnded);
        let muteCounts = {
          mute: 0,
          unmute: 0,
        };
        audioTrackMuteCounts.set(primaryAudioTrack, muteCounts);
        let onTrackMute = () => {
            muteCounts.mute++;
          },
          onTrackUnmute = () => {
            muteCounts.unmute++;
          };
        primaryAudioTrack.addEventListener("mute", onTrackMute);
        primaryAudioTrack.addEventListener("unmute", onTrackUnmute);
        cleanupTrackListeners = () => {
          primaryAudioTrack.removeEventListener?.("ended", onTrackEnded);
          primaryAudioTrack.removeEventListener?.("mute", onTrackMute);
          primaryAudioTrack.removeEventListener?.("unmute", onTrackUnmute);
        };
      }
    };
  micLevel = 0;
  attachPipeline();
  return {
    get ctx() {
      return ctx;
    },
    get stream() {
      return stream;
    },
    sampleRate: 16e3,
    setDevice: (targetDeviceId) => switchDevice(targetDeviceId),
    reconnect: (targetDeviceId) => switchDevice(targetDeviceId, stream),
    stop: (stopOptions) => {
      cleanupTrackListeners?.();
      cleanupTrackListeners = null;
      if (
        !stopped &&
        ((stopped = true),
        (micLevel = 0),
        safeDisconnectAudioNode(source),
        stopMediaStreamTracks(stream),
        stopOptions?.flush)
      ) {
        flushPromise = new Promise((resolve) => {
          resolveFlush = resolve;
        });
        flushTimeoutId = window.setTimeout(teardownPipeline, 200);
        worklet.port.postMessage?.("stop");
        return flushPromise;
      }
      if (stopOptions?.flush && flushPromise) return flushPromise;
      teardownPipeline();
      return Promise.resolve();
    },
  };
}
function createVoiceAudioPlayer(initialVolume = 1) {
  var audioCtx = null,
    rampGain = null,
    volumeGain = null,
    value = initialVolume,
    endAt = 0,
    clearTimeoutId = null,
    set = new Set(),
    ensureAudioGraph = () => {
      if (!(audioCtx && rampGain)) {
        audioCtx = new AudioContext({
          latencyHint: "playback",
        });
        rampGain = audioCtx.createGain();
        rampGain.gain.setValueAtTime(1, audioCtx.currentTime);
        volumeGain = audioCtx.createGain();
        volumeGain.gain.value = value;
        rampGain.connect(volumeGain);
        volumeGain.connect(audioCtx.destination);
        voiceAudioAnalyser = audioCtx.createAnalyser();
        voiceAudioAnalyser.fftSize = 256;
        voiceAnalyserBuffer = new Float32Array(voiceAudioAnalyser.fftSize);
        rampGain.connect(voiceAudioAnalyser);
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
      return {
        c: audioCtx,
        g: rampGain,
      };
    };
  return {
    enqueuePcm24k: (pcmBuffer) => {
      if (!(pcmBuffer.byteLength < 2)) {
        var { c: ctx, g: gainNode } = ensureAudioGraph();
        if (clearTimeoutId !== null) {
          window.clearTimeout(clearTimeoutId);
          clearTimeoutId = null;
          set.forEach((item) => {
            try {
              item.stop();
            } catch {}
          });
          set.clear();
          gainNode.gain.cancelScheduledValues(ctx.currentTime);
          gainNode.gain.setValueAtTime(1, ctx.currentTime);
        }
        var startAt = new Int16Array(pcmBuffer, 0, Math.floor(pcmBuffer.byteLength / 2));
        pcmBuffer = new Float32Array(startAt.length);
        for (let u = 0; u < startAt.length; u++) pcmBuffer[u] = startAt[u] / 32768;
        startAt = ctx.createBuffer(1, pcmBuffer.length + 480, 24e3);
        startAt.copyToChannel(pcmBuffer, 0);
        var bufferSource = ctx.createBufferSource();
        bufferSource.buffer = startAt;
        bufferSource.playbackRate.value = 1;
        bufferSource.connect(gainNode);
        set.add(bufferSource);
        bufferSource.onended = () => {
          set.delete(bufferSource);
        };
        startAt = Math.max(ctx.currentTime, endAt);
        bufferSource.start(startAt);
        endAt = startAt + pcmBuffer.length / 24e3;
        emitVoiceAudioActivity("speaker");
        return {
          startAt: startAt,
          endAt: endAt,
        };
      }
    },
    clearWithRamp: () => {
      if (audioCtx && rampGain) {
        var gain = rampGain.gain,
          currentTime = audioCtx.currentTime;
        endAt = currentTime + 0.02;
        gain.cancelScheduledValues(currentTime);
        gain.setValueAtTime(gain.value, currentTime);
        gain.linearRampToValueAtTime(0, currentTime + 0.02);
        if (clearTimeoutId !== null) {
          window.clearTimeout(clearTimeoutId);
        }
        clearTimeoutId = window.setTimeout(() => {
          clearTimeoutId = null;
          set.forEach((item) => {
            try {
              item.stop();
            } catch {}
          });
          set.clear();
          endAt = 0;
          if (audioCtx && rampGain) {
            rampGain.gain.cancelScheduledValues(audioCtx.currentTime);
            rampGain.gain.setValueAtTime(1, audioCtx.currentTime);
          }
        }, 25);
      }
    },
    getTiming: () => ({
      currentTime: audioCtx?.currentTime ?? 0,
      scheduledEnd: endAt,
    }),
    setVolume: (value2) => {
      value = value2;
      if (volumeGain) {
        volumeGain.gain.value = value2;
      }
    },
    close: () => {
      if (clearTimeoutId !== null) {
        window.clearTimeout(clearTimeoutId);
        clearTimeoutId = null;
      }
      set.forEach((item) => {
        try {
          item.stop();
        } catch {}
      });
      set.clear();
      endAt = 0;
      voiceAnalyserBuffer = voiceAudioAnalyser = null;
      if (audioCtx) {
        audioCtx.close().catch(() => {});
        volumeGain = rampGain = audioCtx = null;
      }
    },
  };
}
function appendVoiceAudioSpan(spans, startAt, endAt, playbackRate) {
  var talkerDur = Math.max(0, endAt - startAt) * playbackRate;
  if (spans && spans.length > 0) {
    let lastSpan = spans[spans.length - 1],
      lastSpanDuration = lastSpan.endAt - lastSpan.startAt;
    if (
      Math.abs(startAt - lastSpan.endAt) < 0.02 &&
      lastSpanDuration > 0 &&
      Math.abs(lastSpan.talkerDur / lastSpanDuration - playbackRate) < 0.01
    )
      return [
        ...spans.slice(0, -1),
        {
          startAt: lastSpan.startAt,
          endAt: endAt,
          talkerDur: lastSpan.talkerDur + talkerDur,
        },
      ];
  }
  return [
    ...(spans ?? []),
    {
      startAt: startAt,
      endAt: endAt,
      talkerDur: talkerDur,
    },
  ];
}
function hasRemainingUtteranceAudio(utterance) {
  var playedDuration = (utterance.audioSpans ?? []).reduce((acc, item) => acc + item.talkerDur, 0);
  return (utterance.talkerDuration ?? 0) > playedDuration + 0.04;
}
export function getVoiceUtteranceProgress(currentTime, utterance) {
  if (utterance.audioSpans && utterance.audioSpans.length > 0) {
    var elapsedTalkerDur = 0;
    let totalSpanTalkerDur = 0;
    for (var span of utterance.audioSpans) {
      totalSpanTalkerDur += span.talkerDur;
      var spanDuration = span.endAt - span.startAt;
      if (!(spanDuration <= 0 || currentTime <= span.startAt)) {
        elapsedTalkerDur =
          currentTime >= span.endAt
            ? elapsedTalkerDur + span.talkerDur
            : elapsedTalkerDur + ((currentTime - span.startAt) / spanDuration) * span.talkerDur;
      }
    }
    span = utterance.talkerDuration ?? 0;
    spanDuration = Math.max(span, totalSpanTalkerDur);
    return spanDuration <= 0
      ? 0
      : utterance.utteranceEnd !== undefined &&
          currentTime >= utterance.utteranceEnd &&
          (span <= 0 || totalSpanTalkerDur >= span - 0.08)
        ? 1
        : Math.max(0, Math.min(1, elapsedTalkerDur / spanDuration));
  }
  elapsedTalkerDur = utterance.utteranceStart;
  utterance = utterance.utteranceEnd;
  return elapsedTalkerDur === undefined || utterance === undefined || utterance <= elapsedTalkerDur
    ? 0
    : currentTime >= utterance
      ? 1
      : currentTime <= elapsedTalkerDur
        ? 0
        : Math.min(1, (currentTime - elapsedTalkerDur) / (utterance - elapsedTalkerDur));
}
export function getVoiceLinkStatusText(link, now) {
  return link.phase === "reconnecting"
    ? "Reconnecting\u2026"
    : link.micPrompt
      ? "Allow microphone access to start Voice"
      : now - link.since >= 5e3
        ? "Still connecting\u2026"
        : "Connecting\u2026";
}
function formatVoiceFailureError(failureReason, message, open) {
  if (failureReason !== 0) {
    message = message || "Something went wrong";
    let retryable = failureReason !== 5 && failureReason !== 9;
    return open &&
      failureReason === 5 &&
      message === "Your sign-in needs an update. Sign in again to use Voice."
      ? {
          message: message,
          retryable: retryable,
          settingsLink: {
            before: "Your sign-in needs an update. ",
            label: "Sign in again",
            after: " to use Voice.",
            open: open,
          },
        }
      : {
          message: message,
          retryable: retryable,
        };
  }
  return {
    message: isVoiceConnected ? "Disconnected" : "Couldn't connect",
    retryable: true,
  };
}
function createMicSettingsLinkError(open) {
  var label = osPlatform === "windows" ? "Privacy Settings" : "System Settings";
  return {
    message: `Microphone blocked. Allow in ${label}.`,
    settingsLink: {
      before: "Microphone blocked. Allow in ",
      label: label,
      after: ".",
      open: open,
    },
  };
}
function formatMicrophoneError(errorName, permissionState, sshTarget) {
  switch (errorName) {
    case "NotAllowedError":
    case "SecurityError":
      errorName = sshTarget ? sshTarget.host || "this SSH host" : undefined;
      return permissionState === "denied" && errorName !== undefined
        ? {
            message: `Microphone access for ${errorName} was denied. Quit and reopen the app to be asked again.`,
            retryable: false,
          }
        : permissionState === "denied"
          ? createRetryableMicError("Microphone blocked in browser site settings.")
          : permissionState === "prompt"
            ? createRetryableMicError("Allow microphone access to start Voice")
            : errorName !== undefined
              ? createRetryableMicError(`Microphone access for ${errorName} wasn't allowed.`)
              : osPlatform === "mac"
                ? createRetryableMicError(
                    "Microphone off in System Settings > Privacy & Security > Microphone."
                  )
                : osPlatform === "windows"
                  ? createRetryableMicError(
                      "Microphone off in Settings > Privacy & security > Microphone."
                    )
                  : createRetryableMicError("Microphone blocked in system settings.");
    case "NotFoundError":
    case "OverconstrainedError":
      return createRetryableMicError("No microphone found. Connect one.");
    case "NotReadableError":
    case "AbortError":
      return createRetryableMicError("Microphone is in use or unavailable.");
    case "TimeoutError":
      return createRetryableMicError("Microphone didn't respond.");
    default:
      return createRetryableMicError("Couldn't connect");
  }
}
function createRetryableMicError(message) {
  return {
    message: message,
    retryable: true,
  };
}
function findOpenVoiceTranscriptSeq(lines, lastChunkMs, currentTime, state) {
  lines = lines[lines.length - 1];
  if (
    state.openSeq !== undefined &&
    lines?.kind === "voice" &&
    lines.seq === state.openSeq &&
    lines.spokenChars === undefined
  )
    return (
      lines.utteranceEnd !== undefined
        ? currentTime <= lines.utteranceEnd + 0.25
        : lastChunkMs - state.lastChunkMs <= 1500
    )
      ? state.openSeq
      : undefined;
}
function appendVoiceTranscriptChunk(lines, text, seq, lastChunkMs, talkerDuration2, state) {
  var targetSeq =
      seq ?? findOpenVoiceTranscriptSeq(lines, lastChunkMs, talkerDuration2.currentTime, state),
    fallbackSeq =
      targetSeq === undefined
        ? -1
        : lines.findIndex((item) => item.kind === "voice" && item.seq === targetSeq);
  if (fallbackSeq >= 0) {
    lines = [...lines];
    let talkerDuration = lines[fallbackSeq].talkerDuration;
    talkerDuration2 =
      talkerDuration2.talkerDuration !== undefined
        ? Math.max(talkerDuration ?? 0, talkerDuration2.talkerDuration)
        : talkerDuration;
    lines[fallbackSeq] = {
      ...lines[fallbackSeq],
      text: lines[fallbackSeq].text + text,
      ...(talkerDuration2 !== undefined
        ? {
            talkerDuration: talkerDuration2,
          }
        : {}),
    };
    return {
      lines: lines,
      state:
        seq === undefined
          ? {
              ...state,
              lastChunkMs: lastChunkMs,
            }
          : {
              ...state,
              openSeq: undefined,
            },
    };
  }
  text = text.trimStart();
  if (!text)
    return {
      lines: lines,
      state: state,
    };
  fallbackSeq = seq ?? state.fallbackSeq - 1;
  return {
    lines: [
      ...lines,
      {
        kind: "voice",
        seq: fallbackSeq,
        text: text,
        timeMs: lastChunkMs,
        utteranceStart: talkerDuration2.utteranceStart,
        utteranceEnd:
          talkerDuration2.utteranceStart !== undefined ? talkerDuration2.scheduledEnd : undefined,
        ...(talkerDuration2.talkerDuration !== undefined
          ? {
              talkerDuration: talkerDuration2.talkerDuration,
            }
          : {}),
        ...(talkerDuration2.utteranceStart !== undefined && talkerDuration2.audioSpans
          ? {
              audioSpans: talkerDuration2.audioSpans,
            }
          : {}),
      },
    ],
    state:
      seq === undefined
        ? {
            fallbackSeq: fallbackSeq,
            openSeq: fallbackSeq,
            lastChunkMs: lastChunkMs,
          }
        : {
            ...state,
            openSeq: undefined,
          },
  };
}
export function syncVoiceChimeVolume() {
  value3 = Math.max(0, Math.min(1, __S.aA));
}
function playVoiceChimeTone(
  audioCtx,
  startFreq,
  endFreq,
  delaySec,
  durationSec,
  peakGain,
  voiceChimeBus
) {
  var oscillator = audioCtx.createOscillator(),
    gain = audioCtx.createGain();
  audioCtx = audioCtx.currentTime + delaySec;
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(startFreq, audioCtx);
  oscillator.frequency.exponentialRampToValueAtTime(endFreq, audioCtx + durationSec * 0.75);
  gain.gain.setValueAtTime(1e-4, audioCtx);
  gain.gain.linearRampToValueAtTime(peakGain, audioCtx + 0.005);
  gain.gain.exponentialRampToValueAtTime(3e-4, audioCtx + durationSec);
  oscillator.connect(gain);
  gain.connect(voiceChimeBus);
  oscillator.start(audioCtx);
  oscillator.stop(audioCtx + durationSec + 0.02);
}
function playVoiceErrorTone(audioContext, voiceChimeBus, startDelay, duration) {
  startDelay = audioContext.currentTime + startDelay;
  var oscillator = audioContext.createOscillator();
  audioContext = audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(147, startDelay);
  oscillator.frequency.exponentialRampToValueAtTime(91, startDelay + duration);
  audioContext.gain.setValueAtTime(1e-4, startDelay);
  audioContext.gain.exponentialRampToValueAtTime(0.096, startDelay + 0.003);
  audioContext.gain.exponentialRampToValueAtTime(5e-4, startDelay + duration);
  oscillator.connect(audioContext);
  audioContext.connect(voiceChimeBus);
  oscillator.start(startDelay);
  oscillator.stop(startDelay + duration + 0.05);
}
function createVoiceChimeBus(audioContext, value, value2, value4) {
  var gain = audioContext.createGain(),
    gain2 = audioContext.createGain(),
    delay = audioContext.createDelay(1),
    gain3 = audioContext.createGain(),
    biquadFilter = audioContext.createBiquadFilter(),
    gain4 = audioContext.createGain();
  delay.delayTime.value = value2;
  gain3.gain.value = value4;
  biquadFilter.type = "lowpass";
  biquadFilter.frequency.value = 2200;
  gain4.gain.value = value;
  gain.connect(gain2);
  gain.connect(delay);
  delay.connect(biquadFilter);
  biquadFilter.connect(gain3);
  gain3.connect(delay);
  biquadFilter.connect(gain4);
  gain4.connect(gain2);
  gain2.gain.value = value3;
  gain2.connect(audioContext.destination);
  return gain;
}
function withChimeAudioContext(callback, closeDelayMs = 500) {
  if (!(value3 <= 0))
    try {
      let AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        var audioContext = new AudioContext();
        if (audioContext.state === "suspended") {
          audioContext.resume().catch(() => {});
        }
        callback(audioContext);
        window.setTimeout(() => {
          audioContext.close().catch(() => {});
        }, closeDelayMs);
      }
    } catch {}
}
function playVoiceConnectedChime() {
  withChimeAudioContext((audioContext) => {
    var voiceChimeBus = createVoiceChimeBus(audioContext, 0.14, 0.09, 0.18);
    playVoiceChimeTone(audioContext, 260, 310, 0, 0.065, 0.09, voiceChimeBus);
    playVoiceChimeTone(audioContext, 340, 420, 0.055, 0.085, 0.105, voiceChimeBus);
  });
}
function playVoiceDisconnectedChime() {
  withChimeAudioContext((audioContext) => {
    var voiceChimeBus = createVoiceChimeBus(audioContext, 0.14, 0.09, 0.18);
    playVoiceChimeTone(audioContext, 380, 320, 0, 0.065, 0.09, voiceChimeBus);
    playVoiceChimeTone(audioContext, 280, 220, 0.055, 0.085, 0.095, voiceChimeBus);
  });
}
function playVoiceErrorChime() {
  withChimeAudioContext((audioContext) => {
    var voiceChimeBus = createVoiceChimeBus(audioContext, 0.15, 0.1, 0.2);
    playVoiceErrorTone(audioContext, voiceChimeBus, 0, 0.14);
    playVoiceErrorTone(audioContext, voiceChimeBus, 0.16, 0.16);
  }, 1820);
}
function startVoiceReconnectTone(shouldSuppress, initialDelayMs = 1e3) {
  var volume = __S.aA;
  if (!(stopVoiceReconnectTone || volume <= 0)) {
    var audioContext,
      playTone = () => {
        if (!shouldSuppress?.())
          try {
            if (audioContext === undefined) {
              audioContext = new window.AudioContext();
            }
            playVoiceChimeTone(
              audioContext,
              300,
              340,
              0,
              0.12,
              0.035 * volume,
              audioContext.destination
            );
          } catch {}
      },
      timeoutId,
      intervalId,
      startLoop = () => {
        playTone();
        intervalId = window.setInterval(playTone, 2e3);
      };
    if (initialDelayMs <= 0) {
      startLoop();
    } else {
      timeoutId = window.setTimeout(startLoop, initialDelayMs);
    }
    stopVoiceReconnectTone = () => {
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }
      audioContext?.close().catch(() => {});
    };
  }
}
function buildVoiceEndpointUrl(path, params = new URLSearchParams()) {
  var engineAddr = voiceEngineAddrOverride?.trim();
  if (engineAddr) {
    params.set("engine_addr", engineAddr);
  }
  return (params = params.toString()) ? `${path}?${params}` : path;
}
export function subscribeVoiceTransport(listener) {
  voiceTransportListeners.add(listener);
  return () => {
    voiceTransportListeners.delete(listener);
  };
}
function getVoiceTransportVersion() {
  return 0;
}
function sendVoiceSettingsUpdate(webSocket, value) {
  webSocket.send(
    toBinary(
      VoiceClientMessageSchema,
      create(VoiceClientMessageSchema, {
        kind: {
          case: "settingsUpdate",
          value: value,
        },
      })
    )
  );
}
export async function requestVoiceRecordings(url, options) {
  let response = await fetch(url, {
    cache: "no-store",
    ...options,
  });
  if (!response.ok) throw Error(`${url}: HTTP ${response.status}`);
  let data = await response.json();
  return {
    bytes: data.recordings_bytes ?? 0,
    count: data.recordings_count ?? 0,
  };
}
function clearVoiceConnectingGrace() {
  if (voiceConnectingGraceTimer !== null) {
    window.clearTimeout(voiceConnectingGraceTimer);
    voiceConnectingGraceTimer = null;
  }
  isVoiceConnectingGrace = false;
}
function startVoiceConnectingGrace(micPrompt) {
  clearVoiceConnectingGrace();
  if (!micPrompt) {
    isVoiceConnectingGrace = true;
    voiceConnectingGraceTimer = window.setTimeout(() => {
      voiceConnectingGraceTimer = null;
      if (isVoiceConnectingGrace) {
        isVoiceConnectingGrace = false;
        voiceSessionListeners.forEach((item) => {
          item();
        });
      }
    }, 250);
  }
}
export function isVoiceLinkConnecting() {
  return voiceSessionSnapshot.link?.phase === "connecting";
}
function getIsVoiceConnectingGrace() {
  return isVoiceConnectingGrace && voiceSessionSnapshot.link?.phase === "connecting";
}
export function setVoiceState(patch) {
  patch = {
    ...voiceSessionSnapshot,
    ...patch,
  };
  if (
    patch.isAvailable !== voiceSessionSnapshot.isAvailable ||
    patch.voiceState !== voiceSessionSnapshot.voiceState ||
    patch.voiceConvId !== voiceSessionSnapshot.voiceConvId ||
    patch.muted !== voiceSessionSnapshot.muted ||
    patch.startedAt !== voiceSessionSnapshot.startedAt ||
    patch.liveLines !== voiceSessionSnapshot.liveLines ||
    patch.error !== voiceSessionSnapshot.error ||
    patch.link !== voiceSessionSnapshot.link ||
    patch.speed !== voiceSessionSnapshot.speed ||
    patch.agentMuted !== voiceSessionSnapshot.agentMuted ||
    patch.askQuestionProgress !== voiceSessionSnapshot.askQuestionProgress
  ) {
    voiceSessionSnapshot = patch;
    voiceSessionListeners.forEach((item) => {
      item();
    });
  }
}
export function subscribeVoiceSession(listener) {
  voiceSessionListeners.add(listener);
  return () => {
    voiceSessionListeners.delete(listener);
  };
}
function getVoiceSessionSnapshot() {
  return voiceSessionSnapshot;
}
function getIsVoiceAgentMuted() {
  return !!voiceSessionSnapshot.agentMuted;
}
export function useIsVoiceAgentMuted() {
  return React.useSyncExternalStore(
    subscribeVoiceSession,
    getIsVoiceAgentMuted,
    getIsVoiceAgentMuted
  );
}
export function subscribeLiveTranscriptOpen(handler) {
  liveTranscriptOpenHandlers.push(handler);
  var isSubscribed = true;
  return () => {
    if (isSubscribed) {
      isSubscribed = false;
      var index = liveTranscriptOpenHandlers.lastIndexOf(handler);
      if (index !== -1) {
        liveTranscriptOpenHandlers.splice(index, 1);
      }
    }
  };
}
export function setVoicePlaybackSpeed(speed) {
  if (VOICE_PLAYBACK_SPEEDS.includes(speed) && speed !== (voiceSessionSnapshot.speed ?? 1)) {
    setVoiceState({
      speed: speed,
    });
    if (voiceWebSocket?.readyState === WebSocket.OPEN) {
      sendVoiceSettingsUpdate(voiceWebSocket, {
        playbackSpeed: speed,
      });
    }
  }
}
export function isVoiceSessionActive() {
  return voiceSessionSnapshot.voiceState !== "off";
}
export function useVoiceSession() {
  return React.useSyncExternalStore(
    subscribeVoiceSession,
    getVoiceSessionSnapshot,
    getVoiceSessionSnapshot
  );
}
export function getVoiceSessionState() {
  return voiceSessionSnapshot.voiceState;
}
function getVoiceConvId() {
  return voiceSessionSnapshot.voiceConvId;
}
export function getVoicePlaybackSpeed() {
  return voiceSessionSnapshot.speed ?? 1;
}
export function getVoicePlaybackTiming() {
  return (
    voiceAudioPlayer?.getTiming?.() ?? {
      currentTime: 0,
      scheduledEnd: 0,
    }
  );
}
export function useIsVoiceConnectingGrace() {
  return React.useSyncExternalStore(
    subscribeVoiceSession,
    getIsVoiceConnectingGrace,
    getIsVoiceConnectingGrace
  );
}
export function useVoiceCallStartedAt(cascadeId) {
  var getSnapshot = () =>
    voiceSessionSnapshot.voiceState !== "listening" ||
    voiceSessionSnapshot.voiceConvId !== cascadeId ||
    getIsVoiceConnectingGrace()
      ? undefined
      : voiceSessionSnapshot.startedAt;
  return React.useSyncExternalStore(subscribeVoiceSession, getSnapshot, getSnapshot);
}
export function useVoiceLiveLines(cascadeId) {
  var getSnapshot = () =>
    voiceSessionSnapshot.voiceState === "listening" &&
    voiceSessionSnapshot.voiceConvId === cascadeId
      ? (voiceSessionSnapshot.liveLines ?? liveLines)
      : liveLines;
  return React.useSyncExternalStore(subscribeVoiceSession, getSnapshot, getSnapshot);
}
function areAskQuestionAnswersEqual(answers, answers2) {
  return answers === answers2
    ? true
    : answers && answers2 && answers.length === answers2.length
      ? answers.every((item, index) => {
          var otherAnswer = answers2[index];
          return (
            item.skipped === otherAnswer.skipped &&
            item.writeInResponse === otherAnswer.writeInResponse &&
            item.selectedOptionIds.length === otherAnswer.selectedOptionIds.length &&
            item.selectedOptionIds.every(
              (selectedOptionId, index) => selectedOptionId === otherAnswer.selectedOptionIds[index]
            )
          );
        })
      : false;
}
export function useIsVoiceListeningForCascade(cascadeId) {
  var getSnapshot = () =>
    voiceSessionSnapshot.voiceState === "listening" &&
    cascadeId !== "" &&
    voiceSessionSnapshot.voiceConvId === cascadeId;
  return React.useSyncExternalStore(subscribeVoiceSession, getSnapshot, getSnapshot);
}
export function useVoiceAskQuestionProgress(cascadeId, stepIndex) {
  var getSnapshot = () => {
    var askQuestionProgress = voiceSessionSnapshot.askQuestionProgress;
    return voiceSessionSnapshot.voiceState !== "off" &&
      askQuestionProgress &&
      cascadeId !== "" &&
      askQuestionProgress.convId === cascadeId &&
      askQuestionProgress.cascadeStepIndex === stepIndex
      ? askQuestionProgress.answers
      : undefined;
  };
  return React.useSyncExternalStore(subscribeVoiceSession, getSnapshot, getSnapshot);
}
function sendVoiceAskQuestionProgress(webSocket, cascadeStepIndex, answers) {
  webSocket.send(
    toBinary(
      VoiceClientMessageSchema,
      create(VoiceClientMessageSchema, {
        kind: {
          case: "askQuestionProgress",
          value: {
            cascadeStepIndex: cascadeStepIndex,
            answers: answers,
          },
        },
      })
    )
  );
}
export function syncVoiceAskQuestionProgress(convId, cascadeStepIndex, answers) {
  if (!(
    !convId ||
    cascadeStepIndex < 0 ||
    (voiceSessionSnapshot.voiceState !== "off" && voiceSessionSnapshot.voiceConvId !== convId)
  )) {
    answers = answers.map((item) => ({
      selectedOptionIds: [...item.selectedOptionIds],
      writeInResponse: item.writeInResponse.trim(),
      skipped: item.skipped,
    }));
    var webSocket = voiceWebSocket,
      isSocketReady = !(
        !webSocket ||
        webSocket.readyState !== WebSocket.OPEN ||
        voiceSessionSnapshot.voiceConvId !== convId
      ),
      askQuestionProgress =
        voiceSessionSnapshot.voiceState === "off"
          ? pendingAskQuestionProgress
          : voiceSessionSnapshot.askQuestionProgress;
    if (
      !askQuestionProgress ||
      askQuestionProgress.convId !== convId ||
      askQuestionProgress.cascadeStepIndex !== cascadeStepIndex ||
      !areAskQuestionAnswersEqual(askQuestionProgress.answers, answers) ||
      (isSocketReady && pendingAskQuestionProgress)
    ) {
      askQuestionProgress = {
        convId: convId,
        cascadeStepIndex: cascadeStepIndex,
        answers: answers,
      };
      if (isSocketReady) {
        if (pendingAskQuestionProgress?.convId === convId) pendingAskQuestionProgress = undefined;
        setVoiceState({
          askQuestionProgress: askQuestionProgress,
        });
        sendVoiceAskQuestionProgress(webSocket, cascadeStepIndex, answers);
      } else {
        cascadeStepIndex = answers.some(
          (item) => item.skipped || item.selectedOptionIds.length > 0 || item.writeInResponse !== ""
        );
        if (voiceSessionSnapshot.voiceState === "off") {
          if (cascadeStepIndex) pendingAskQuestionProgress = askQuestionProgress;
          else if (pendingAskQuestionProgress?.convId === convId)
            pendingAskQuestionProgress = undefined;
        } else {
          pendingAskQuestionProgress = askQuestionProgress;
          setVoiceState({
            askQuestionProgress: askQuestionProgress,
          });
        }
      }
    }
  }
}
export function clearVoiceAskQuestionProgress(cascadeId, stepIndex) {
  if (
    pendingAskQuestionProgress &&
    pendingAskQuestionProgress.convId === cascadeId &&
    pendingAskQuestionProgress.cascadeStepIndex === stepIndex
  ) {
    pendingAskQuestionProgress = undefined;
  }
  var askQuestionProgress = voiceSessionSnapshot.askQuestionProgress;
  if (
    askQuestionProgress &&
    askQuestionProgress.convId === cascadeId &&
    askQuestionProgress.cascadeStepIndex === stepIndex
  ) {
    setVoiceState({
      askQuestionProgress: undefined,
    });
  }
}
function resetVoiceReconnectState() {
  voiceRetryStartedAt = null;
  isReconnectMidSpeech = false;
  if (voiceReconnectNoticeTimer !== null) {
    window.clearTimeout(voiceReconnectNoticeTimer);
    voiceReconnectNoticeTimer = null;
  }
  if (voiceReconnectTimerId !== null) {
    window.clearTimeout(voiceReconnectTimerId);
    voiceReconnectTimerId = null;
  }
  stopVoiceReconnectTone?.();
  stopVoiceReconnectTone = null;
}
function isVoiceAudioPlaying(voiceAudioPlayer2) {
  voiceAudioPlayer2 = voiceAudioPlayer2?.getTiming?.();
  return !!(voiceAudioPlayer2 && voiceAudioPlayer2.scheduledEnd > voiceAudioPlayer2.currentTime);
}
function setVoiceLinkReconnecting(since = Date.now()) {
  if (voiceSessionSnapshot.link?.phase !== "reconnecting") {
    setVoiceState({
      link: {
        phase: "reconnecting",
        since: since,
      },
    });
  }
}
function scheduleVoiceReconnectTimers(voiceAudioPlayer2) {
  if (voiceRetryStartedAt !== null && isVoiceConnected) {
    if (voiceReconnectNoticeTimer !== null) {
      window.clearTimeout(voiceReconnectNoticeTimer);
      voiceReconnectNoticeTimer = null;
    }
    var retryStartedAt = voiceRetryStartedAt;
    if (voiceReconnectTimerId === null) {
      var delayMs = Math.max(0, retryStartedAt + 5e3 - Date.now());
      voiceReconnectTimerId = window.setTimeout(() => {
        voiceReconnectTimerId = null;
        if (voiceRetryStartedAt === retryStartedAt) {
          setVoiceLinkReconnecting(retryStartedAt);
        }
      }, delayMs);
    }
    if (isReconnectMidSpeech) {
      delayMs = Math.max(0, retryStartedAt + 150 - Date.now());
      voiceReconnectNoticeTimer = window.setTimeout(() => {
        voiceReconnectNoticeTimer = null;
        if (voiceRetryStartedAt === retryStartedAt) {
          setVoiceLinkReconnecting();
          startVoiceReconnectTone(() => isVoiceAudioPlaying(voiceAudioPlayer2), 0);
        }
      }, delayMs);
    } else {
      if (isAwaitingVoiceReply) {
        delayMs = Math.max(0, Math.max(retryStartedAt + 1e3, lastUserSpeechAt + 1e3) - Date.now());
        voiceReconnectNoticeTimer = window.setTimeout(() => {
          voiceReconnectNoticeTimer = null;
          if (voiceRetryStartedAt === retryStartedAt && isAwaitingVoiceReply) {
            setVoiceLinkReconnecting();
            startVoiceReconnectTone(() => isVoiceAudioPlaying(voiceAudioPlayer2), 0);
          }
        }, delayMs);
      }
    }
  }
}
function recordVoiceUserSpeech(audioPlayer) {
  lastUserSpeechAt = Date.now();
  isAwaitingVoiceReply = true;
  lastVoiceClearAudioAt = 0;
  isReconnectMidSpeech = false;
  if (voiceRetryStartedAt !== null && audioPlayer) {
    stopVoiceReconnectTone?.();
    stopVoiceReconnectTone = null;
    scheduleVoiceReconnectTimers(audioPlayer);
  }
}
function resetVoiceHealthCheck() {
  voiceHealthCheckGeneration++;
  isVoiceHealthCheckInFlight = false;
  voiceHealthRetryCount = 0;
  if (voiceHealthRetryTimerId !== null) {
    window.clearTimeout(voiceHealthRetryTimerId);
    voiceHealthRetryTimerId = null;
  }
}
async function checkVoiceHealth() {
  if (
    isMicrophoneEnabledByQuery() &&
    isMicrophonePolicyAllowed() &&
    !(
      voiceSessionSnapshot.isAvailable ||
      isVoiceHealthCheckInFlight ||
      voiceHealthRetryTimerId !== null ||
      voiceHealthSubscriberCount <= 0
    )
  ) {
    isVoiceHealthCheckInFlight = true;
    var generation = voiceHealthCheckGeneration;
    try {
      let response = await fetch(buildVoiceEndpointUrl("/voice/health"), {
        cache: "no-store",
      });
      if (!(generation !== voiceHealthCheckGeneration || voiceHealthSubscriberCount <= 0)) {
        isVoiceHealthCheckInFlight = false;
        if (response.status === 200) {
          if (!(response.headers?.get?.("content-type") ?? "").includes("text/html")) {
            voiceHealthRetryCount = 0;
            setVoiceState({
              isAvailable: true,
            });
          }
        } else {
          if (response.status === 503 && voiceHealthRetryCount < 60) {
            voiceHealthRetryCount++;
            voiceHealthRetryTimerId = window.setTimeout(() => {
              voiceHealthRetryTimerId = null;
              checkVoiceHealth();
            }, 1e3);
          }
        }
      }
    } catch {
      undefined;
      if (generation === voiceHealthCheckGeneration) {
        isVoiceHealthCheckInFlight = false;
      }
    }
  }
}
function releaseWakeLockSentinel(sentinel) {
  if (sentinel && !sentinel.released) {
    sentinel.release().catch(() => {});
  }
}
function releaseVoiceWakeLock() {
  wakeLockRequestGeneration++;
  isRequestingWakeLock = false;
  var sentinel = voiceWakeLockSentinel;
  voiceWakeLockSentinel = null;
  releaseWakeLockSentinel(sentinel);
}
function teardownVoiceWakeLock() {
  if (voiceWakeLockVisibilityHandler) {
    document.removeEventListener("visibilitychange", voiceWakeLockVisibilityHandler);
    voiceWakeLockVisibilityHandler = null;
  }
  releaseVoiceWakeLock();
}
async function acquireVoiceWakeLock(current) {
  let shouldKeepWakeLock = () =>
    current === voiceSessionGeneration &&
    isVoiceConnected &&
    voiceSessionSnapshot.voiceState !== "off" &&
    document.visibilityState === "visible";
  if (
    shouldKeepWakeLock() &&
    typeof navigator.wakeLock?.request === "function" &&
    (!voiceWakeLockSentinel || voiceWakeLockSentinel.released) &&
    !isRequestingWakeLock
  ) {
    isRequestingWakeLock = true;
    var requestGeneration = ++wakeLockRequestGeneration;
    try {
      let sentinel = await navigator.wakeLock.request("screen");
      if (requestGeneration === wakeLockRequestGeneration) {
        isRequestingWakeLock = false;
      }
      if (requestGeneration === wakeLockRequestGeneration && shouldKeepWakeLock()) {
        if (!sentinel.released) {
          voiceWakeLockSentinel = sentinel;
          sentinel.addEventListener?.("release", () => {
            if (voiceWakeLockSentinel === sentinel) {
              voiceWakeLockSentinel = null;
            }
          });
        }
      } else {
        releaseWakeLockSentinel(sentinel);
      }
    } catch {
      undefined;
      if (requestGeneration === wakeLockRequestGeneration) {
        isRequestingWakeLock = false;
      }
    }
  }
}
function setupVoiceWakeLock(current) {
  if (!voiceWakeLockVisibilityHandler) {
    voiceWakeLockVisibilityHandler = () => {
      if (
        current === voiceSessionGeneration &&
        isVoiceConnected &&
        voiceSessionSnapshot.voiceState !== "off"
      ) {
        if (document.visibilityState === "visible") {
          acquireVoiceWakeLock(current);
        } else {
          releaseVoiceWakeLock();
        }
      } else {
        teardownVoiceWakeLock();
      }
    };
    document.addEventListener("visibilitychange", voiceWakeLockVisibilityHandler);
  }
  acquireVoiceWakeLock(current);
}
function teardownVoiceSession(reason) {
  if (reason && !isVoiceConnected) {
    reportVoiceCallEndedEarly?.(reason);
  }
  reportVoiceCallEndedEarly = null;
  clearVoiceConnectingGrace();
  resetVoiceReconnectState();
  consecutiveSpeechFrames = lastUserSpeechAt = 0;
  isAwaitingVoiceReply = false;
  lastVoiceClearAudioAt = 0;
  voiceSessionGeneration++;
  isVoiceConnected = isStartingVoiceSession = false;
  teardownVoiceWakeLock();
  pendingVoiceInputDeviceId = pendingAskQuestionProgress = pendingVoicePlanModel = undefined;
  hasPendingVoiceDevice = false;
  if (voiceWebSocket) {
    voiceWebSocket.onopen = null;
    voiceWebSocket.onclose = null;
    voiceWebSocket.onerror = null;
    voiceWebSocket.onmessage = null;
    voiceWebSocket.close();
    voiceWebSocket = null;
  }
  voiceSessionAbortController?.abort();
  voiceSessionAbortController = null;
  if (activeMicCapture) {
    activeMicCapture.stop();
    activeMicCapture = null;
  }
  if (voiceAudioPlayer) {
    voiceAudioPlayer.close();
    voiceAudioPlayer = null;
  }
  setVoiceState({
    voiceState: "off",
    voiceConvId: null,
    muted: false,
    agentMuted: false,
    startedAt: undefined,
    liveLines: liveLines,
    askQuestionProgress: undefined,
    link: undefined,
  });
}
export function setVoiceInputDevice(deviceId) {
  if (isStartingVoiceSession && !activeMicCapture) {
    pendingVoiceInputDeviceId = deviceId;
    hasPendingVoiceDevice = true;
  } else {
    activeMicCapture?.setDevice(deviceId).catch(() => {});
  }
}
export function clearVoiceSessionError(error) {
  if (voiceSessionSnapshot.error === error) {
    setVoiceState({
      error: undefined,
    });
  }
}
function stopVoiceSession(reason) {
  var wasConnected = isVoiceConnected;
  teardownVoiceSession(reason);
  if (wasConnected) {
    playVoiceDisconnectedChime();
  }
}
function setVoiceSessionError(
  message,
  convId = voiceSessionSnapshot.voiceConvId,
  retryable,
  reload,
  settingsLink
) {
  teardownVoiceSession();
  message = reload
    ? {
        message: message,
        at: Date.now(),
        convId: convId,
        reload: reload,
      }
    : {
        message: message,
        at: Date.now(),
        convId: convId,
        retryable: retryable,
        settingsLink: settingsLink,
      };
  setVoiceState({
    error: message,
  });
  playVoiceErrorChime();
}
function handleVoicePageHide() {
  teardownVoiceSession("pagehide");
}
export function useVoiceRouteTeardown(current) {
  var ref = React.useRef(current);
  React.useEffect(() => {
    var prev = ref.current;
    ref.current = current;
    if (prev && !current) {
      teardownVoiceSession("route");
    }
  }, [current]);
  React.useEffect(() => {
    if (current) {
      window.addEventListener("pagehide", handleVoicePageHide);
      return () => {
        window.removeEventListener("pagehide", handleVoicePageHide);
      };
    }
  }, [current]);
}
export function handleClick() {
  stopVoiceSession("user");
}
function createVoiceTranscriptSync(voiceAudioPlayer2) {
  var pendingUtteranceStart = null,
    pendingAudioSpans = [],
    playbackSpeed = 1,
    nextUserSeq = 0,
    transcriptState = INITIAL_VOICE_TRANSCRIPT_STATE,
    normalizeSeq = (seq) => (seq > 0 ? seq : undefined),
    findOpenVoiceLineIndex = (liveLines2) => {
      for (let m = liveLines2.length - 1; m >= 0; m--)
        if (liveLines2[m].kind === "voice") return liveLines2[m].spokenChars === undefined ? m : -1;
      return -1;
    };
  return {
    onAudio(audioSpan) {
      if (audioSpan) {
        var liveLines2 = voiceSessionSnapshot.liveLines ?? liveLines,
          openLineIndex = findOpenVoiceLineIndex(liveLines2),
          openLine = openLineIndex >= 0 ? liveLines2[openLineIndex] : undefined;
        if (
          openLine &&
          (openLine.utteranceEnd === undefined ||
            audioSpan.startAt <= openLine.utteranceEnd + 0.25 ||
            hasRemainingUtteranceAudio(openLine))
        ) {
          liveLines2 = [...liveLines2];
          liveLines2[openLineIndex] = {
            ...openLine,
            utteranceStart: openLine.utteranceStart ?? audioSpan.startAt,
            utteranceEnd: audioSpan.endAt,
            audioSpans: appendVoiceAudioSpan(
              openLine.audioSpans,
              audioSpan.startAt,
              audioSpan.endAt,
              playbackSpeed
            ),
          };
          setVoiceState({
            liveLines: liveLines2,
          });
        } else {
          if (pendingUtteranceStart === null) {
            pendingUtteranceStart = audioSpan.startAt;
          }
          pendingAudioSpans = appendVoiceAudioSpan(
            pendingAudioSpans,
            audioSpan.startAt,
            audioSpan.endAt,
            playbackSpeed
          );
        }
      }
    },
    onAudioTiming(audioTiming) {
      if (audioTiming.playbackSpeed > 0) {
        playbackSpeed = audioTiming.playbackSpeed;
      }
      if (audioTiming.audioMs > 0) {
        var talkerDuration = audioTiming.audioMs / 1e3;
        let seq = normalizeSeq(audioTiming.seq);
        var liveLines2 = voiceSessionSnapshot.liveLines ?? liveLines;
        audioTiming =
          seq !== undefined
            ? liveLines2.findIndex((item) => item.kind === "voice" && item.seq === seq)
            : findOpenVoiceLineIndex(liveLines2);
        let targetLine = audioTiming >= 0 ? liveLines2[audioTiming] : undefined;
        if (targetLine?.kind === "voice" && targetLine.spokenChars === undefined) {
          talkerDuration = Math.max(targetLine.talkerDuration ?? 0, talkerDuration);
          if (talkerDuration !== targetLine.talkerDuration) {
            liveLines2 = [...liveLines2];
            liveLines2[audioTiming] = {
              ...targetLine,
              talkerDuration: talkerDuration,
            };
            setVoiceState({
              liveLines: liveLines2,
            });
          }
        }
      }
    },
    onClearAudio() {
      pendingUtteranceStart = null;
      pendingAudioSpans = [];
      transcriptState = {
        ...transcriptState,
        openSeq: undefined,
      };
      var liveLines2 = voiceSessionSnapshot.liveLines ?? liveLines,
        openLineIndex = findOpenVoiceLineIndex(liveLines2);
      if (!(openLineIndex < 0)) {
        var openLine = liveLines2[openLineIndex],
          progress = voiceAudioPlayer2.getTiming?.().currentTime ?? 0,
          utteranceStart = openLine.utteranceStart,
          utteranceEnd = openLine.utteranceEnd;
        if (
          utteranceStart === undefined ||
          utteranceEnd === undefined ||
          utteranceEnd <= utteranceStart
        ) {
          liveLines2 = [...liveLines2];
          liveLines2[openLineIndex] = {
            ...openLine,
            spokenChars: 0,
          };
          setVoiceState({
            liveLines: liveLines2,
          });
        } else {
          progress = getVoiceUtteranceProgress(progress, openLine);
          if (!(progress >= 1)) {
            liveLines2 = [...liveLines2];
            liveLines2[openLineIndex] = {
              ...openLine,
              spokenChars: Math.floor(progress * openLine.text.length),
            };
            setVoiceState({
              liveLines: liveLines2,
            });
          }
        }
      }
    },
    onUserSpeech(interim) {
      var text = interim.text.trim();
      if (text) {
        transcriptState = {
          ...transcriptState,
          openSeq: undefined,
        };
        var seq = normalizeSeq(interim.seq) ?? ++nextUserSeq;
        interim = interim.interim;
        var liveLines2 = voiceSessionSnapshot.liveLines ?? liveLines,
          index = liveLines2.findIndex((item) => item.kind === "user" && item.seq === seq);
        if (index >= 0) {
          liveLines2 = [...liveLines2];
          liveLines2[index] = {
            ...liveLines2[index],
            text: text,
            interim: interim,
          };
          setVoiceState({
            liveLines: liveLines2,
          });
        } else {
          setVoiceState({
            liveLines: [
              ...liveLines2,
              {
                kind: "user",
                seq: seq,
                text: text,
                timeMs: Date.now(),
                interim: interim,
              },
            ],
          });
        }
      }
    },
    onNarration(narration) {
      var text = narration.text;
      if (text) {
        var talkerDuration = narration.audioMs > 0 ? narration.audioMs / 1e3 : undefined,
          liveLines2 = voiceSessionSnapshot.liveLines ?? liveLines,
          timing = voiceAudioPlayer2.getTiming?.(),
          currentTime = timing?.currentTime ?? 0;
        pendingAudioSpans = pendingAudioSpans.filter((item) => item.endAt > currentTime);
        if (pendingAudioSpans.length === 0) {
          pendingUtteranceStart = null;
        } else {
          pendingUtteranceStart = pendingAudioSpans[0].startAt;
        }
        narration = appendVoiceTranscriptChunk(
          liveLines2,
          text,
          normalizeSeq(narration.seq),
          Date.now(),
          {
            currentTime: currentTime,
            utteranceStart: pendingUtteranceStart ?? undefined,
            scheduledEnd: timing?.scheduledEnd,
            talkerDuration: talkerDuration,
            audioSpans: pendingAudioSpans.length > 0 ? pendingAudioSpans : undefined,
          },
          transcriptState
        );
        transcriptState = narration.state;
        if (narration.lines.length > liveLines2.length) {
          pendingUtteranceStart = null;
          pendingAudioSpans = [];
        }
        if (narration.lines !== liveLines2) {
          setVoiceState({
            liveLines: narration.lines,
          });
        }
      }
    },
  };
}
export function useVoiceSessionManager({
  cascadeId: cascadeId,
  planModel: planModel,
  voiceName: voiceName,
  voiceVolume = 100,
  voiceInputDeviceId: voiceInputDeviceId,
  voiceSpeed: voiceSpeed,
  enabled = true,
  onStart: onStart,
}) {
  var { startCascade: startCascade } = useAgentServiceContext(),
    featureManager = useFeatureManager(),
    source =
      featureManager.get("trajectorySource") ?? cortexPb.CortexTrajectorySource.CASCADE_CLIENT,
    host = featureManager.runtimeEnvironment?.host,
    isGoogleWebUser =
      featureManager.runtimeEnvironment?.userCohort === "google" &&
      host !== undefined &&
      matchesRuntimeHost(runtimeHosts.Web, host),
    isAvailable = useAgentManagerServices()?.core,
    authService = isAvailable?.authService,
    storageService = isAvailable?.storageService,
    analyticsService = isAvailable?.analyticsService,
    isRemoteSession = isRemoteControl() || !!featureManager.get("isRemoteControl");
  isAvailable = featureManager.get("sshRemoteFeature");
  var sshRemoteFeature = isAvailable?.kind === "ssh" ? isAvailable : null;
  isAvailable = React.useCallback((onStoreChange) => {
    var unsubscribeSession = subscribeVoiceSession(onStoreChange),
      I = undefined,
      unsubscribeTransport = subscribeVoiceTransport(() => {
        I?.();
        I = undefined;
        onStoreChange();
      });
    return () => {
      unsubscribeSession();
      unsubscribeTransport();
      I?.();
    };
  }, []);
  var voiceState = React.useCallback(() => voiceSessionSnapshot.isAvailable && true, [cascadeId]);
  isAvailable = React.useSyncExternalStore(isAvailable, voiceState, voiceState);
  voiceState = React.useSyncExternalStore(
    subscribeVoiceSession,
    getVoiceSessionState,
    getVoiceSessionState
  );
  var voiceConvId = React.useSyncExternalStore(
    subscribeVoiceSession,
    getVoiceConvId,
    getVoiceConvId
  );
  featureManager =
    isMicrophoneEnabledByQuery() &&
    isMicrophonePolicyAllowed() &&
    (isRemoteControl() || (featureManager.get("inputComponent")?.enableMicrophone ?? true));
  var isVoiceEnabled = enabled && featureManager,
    isActiveCall = isVoiceEnabled && !!cascadeId && cascadeId === voiceConvId,
    ref = React.useRef(null);
  React.useEffect(
    () => () => {
      if (!(ref.current !== voiceSessionGeneration || voiceWebSocket)) {
        teardownVoiceSession("left_home");
      }
      ref.current = null;
    },
    []
  );
  React.useEffect(() => {
    if (isVoiceEnabled) {
      if (storageService) {
        voiceEngineAddrOverride = storageService.get("jetski.developer.voiceEngineAddr") ?? null;
      }
      voiceHealthSubscriberCount++;
      var unsubscribeStorage = storageService?.onDidChange((changes) => {
        if ("jetski.developer.voiceEngineAddr" in changes) {
          voiceEngineAddrOverride = changes["jetski.developer.voiceEngineAddr"];
          resetVoiceHealthCheck();
          setVoiceState({
            isAvailable: false,
          });
          checkVoiceHealth();
        }
      });
      checkVoiceHealth();
      return () => {
        unsubscribeStorage?.();
        voiceHealthSubscriberCount = Math.max(0, voiceHealthSubscriberCount - 1);
        if (voiceHealthSubscriberCount === 0) {
          resetVoiceHealthCheck();
        }
      };
    }
  }, [isVoiceEnabled, storageService]);
  React.useEffect(() => {
    var socket = voiceWebSocket;
    if (isActiveCall && socket && planModel !== undefined) {
      if (socket.readyState === WebSocket.OPEN) {
        pendingVoicePlanModel = undefined;
        sendVoiceSettingsUpdate(socket, {
          planModel: planModel,
        });
      } else {
        if (socket.readyState === WebSocket.CONNECTING) {
          pendingVoicePlanModel = planModel;
        }
      }
    }
  }, [isActiveCall, planModel]);
  React.useEffect(() => {
    if (isVoiceEnabled) {
      __S.aA = voiceVolume / 100;
      syncVoiceChimeVolume();
      voiceAudioPlayer?.setVolume(voiceSessionSnapshot.agentMuted ? 0 : __S.aA);
    }
  }, [isVoiceEnabled, voiceVolume]);
  React.useEffect(() => {
    if (isVoiceEnabled && voiceSpeed !== undefined) {
      var parsedSpeed =
        typeof voiceSpeed === "number"
          ? voiceSpeed
          : typeof voiceSpeed === "string" && voiceSpeed.trim() !== ""
            ? Number(voiceSpeed)
            : NaN;
      parsedSpeed = VOICE_PLAYBACK_SPEEDS.includes(parsedSpeed) ? parsedSpeed : 1;
      setVoicePlaybackSpeed(parsedSpeed);
    }
  }, [isVoiceEnabled, voiceSpeed]);
  React.useEffect(() => {
    if (isVoiceEnabled) {
      setVoiceInputDevice(voiceInputDeviceId);
    }
  }, [isVoiceEnabled, voiceInputDeviceId]);
  enabled = React.useCallback(
    async (voice) => {
      if (!isStartingVoiceSession && !voiceWebSocket) {
        isStartingVoiceSession = true;
        var current = ++voiceSessionGeneration;
        if (!cascadeId) {
          ref.current = current;
        }
        isVoiceConnected = false;
        setVoiceState({
          voiceConvId: cascadeId || null,
          error: undefined,
        });
        var conversationHandler =
            [...voiceConversationHandlers].reverse().find((item) => item.create !== undefined) ??
            voiceConversationHandlers[voiceConversationHandlers.length - 1],
          startedAt = Date.now(),
          micSetupMs,
          micPrompt = false,
          onMicCaptureReady = null,
          wsConnectMs,
          activeCascadeId = cascadeId,
          errorConvId = cascadeId || null,
          isMicError = false,
          abortController = new AbortController();
        voiceSessionAbortController = abortController;
        var reportVoiceCallFailed = (stage, error, mic_permission) => {
          if (current === voiceSessionGeneration) {
            reportVoiceCallEndedEarly = null;
            analyticsService?.fireEvent(analyticsEvents.VOICE_CALL_FAILED, {
              extra: {
                stage: stage,
                error: error,
                elapsed_ms: String(Date.now() - startedAt),
                ...(mic_permission
                  ? {
                      mic_permission: mic_permission,
                    }
                  : {}),
              },
            });
          }
        };
        reportVoiceCallEndedEarly = (reason) => {
          reportVoiceCallFailed("ended", reason);
        };
        var desktopMicBridge = getDesktopMicBridge(),
          openMicSettings = desktopMicBridge
            ? () => {
                desktopMicBridge.openSystemPreferences().catch(() => {});
              }
            : undefined,
          sshRemote = desktopMicBridge ? sshRemoteFeature : null,
          needsSshMicPrompt = !!sshRemote && !hasCompletedSshMicCapture,
          expectsMicPrompt = () => micPrompt || needsSshMicPrompt;
        try {
          onStart?.();
          if (desktopMicBridge) {
            var desktop_mic_status = "unknown";
            try {
              desktop_mic_status = await withTimeoutAndAbort(
                () => desktopMicBridge.getAccessStatus(),
                3e4,
                abortController.signal
              );
              if (
                current !== voiceSessionGeneration ||
                (desktop_mic_status === "not-determined" &&
                  ((desktop_mic_status = await withTimeoutAndAbort(
                    () => desktopMicBridge.requestAccess(),
                    9e4,
                    abortController.signal
                  )),
                  current !== voiceSessionGeneration))
              )
                return;
            } catch (error) {
              if (
                (error instanceof DOMException && error.name === "TimeoutError") ||
                abortController.signal.aborted
              ) {
                isMicError = true;
                throw error;
              }
              desktop_mic_status = "unknown";
            }
            if (desktop_mic_status === "denied" || desktop_mic_status === "restricted") {
              if (ref.current === current) {
                ref.current = null;
              }
              let micPermission = await queryMicPermissionState();
              if (current !== voiceSessionGeneration) return;
              reportVoiceCallFailed("mic", "NotAllowedError", micPermission);
              if (desktop_mic_status === "denied" && openMicSettings) {
                let micSettingsLinkError = createMicSettingsLinkError(openMicSettings);
                setVoiceSessionError(
                  micSettingsLinkError.message,
                  errorConvId,
                  true,
                  undefined,
                  micSettingsLinkError.settingsLink
                );
              } else {
                let micError = formatMicrophoneError("NotAllowedError");
                setVoiceSessionError(micError.message, errorConvId, micError.retryable);
              }
              return;
            }
          }
          let readyPromise = cascadeId ? conversationHandler?.ready?.(cascadeId) : undefined,
            micPermissionPromise = queryMicPermissionState(),
            micCapturePromise = micPermissionPromise
              .then((result) => {
                if (current !== voiceSessionGeneration) return null;
                if (result === "denied")
                  throw new DOMException("Microphone blocked", "NotAllowedError");
                if ((micPrompt = result === "prompt") && voiceSessionSnapshot.link) {
                  setVoiceState({
                    link: {
                      ...voiceSessionSnapshot.link,
                      micPrompt: true,
                    },
                  });
                }
                return startMicAudioCapture(
                  (value) => {
                    var fa;
                    if ((fa = !voiceSessionSnapshot.muted)) {
                      var pcmSamples = new Int16Array(value);
                      if (pcmSamples.length === 0) fa = 0;
                      else {
                        fa = 0;
                        for (let Aa = 0; Aa < pcmSamples.length; Aa++) {
                          let sample = pcmSamples[Aa];
                          fa += sample * sample;
                        }
                        fa = Math.sqrt(fa / pcmSamples.length);
                      }
                      fa = fa >= 900;
                    }
                    if (fa) {
                      consecutiveSpeechFrames++;
                      if (consecutiveSpeechFrames >= 3) {
                        recordVoiceUserSpeech(voiceAudioPlayer);
                      }
                    } else {
                      consecutiveSpeechFrames = 0;
                    }
                    if ((fa = voiceWebSocket) && fa.readyState === WebSocket.OPEN) {
                      pcmSamples = fa.send;
                      value = voiceSessionSnapshot.muted
                        ? new Uint8Array(value.byteLength)
                        : new Uint8Array(value);
                      value = toBinary(
                        VoiceClientMessageSchema,
                        create(VoiceClientMessageSchema, {
                          kind: {
                            case: "micAudio",
                            value: value,
                          },
                        })
                      );
                      pcmSamples.call(fa, value);
                    }
                  },
                  {
                    deviceId: voiceInputDeviceId,
                    autoGainControl: false,
                    signal: abortController.signal,
                    timeoutMs: expectsMicPrompt() ? 9e4 : 3e4,
                  }
                );
              })
              .then((result) => {
                if (!result) return null;
                micSetupMs = Date.now() - startedAt;
                micPrompt = false;
                if (current !== voiceSessionGeneration) {
                  result.stop();
                  return null;
                }
                activeMicCapture = result;
                if (sshRemoteFeature) {
                  hasCompletedSshMicCapture = true;
                }
                if (voiceSessionSnapshot.link?.micPrompt) {
                  setVoiceState({
                    link: {
                      ...voiceSessionSnapshot.link,
                      micPrompt: false,
                    },
                  });
                }
                onMicCaptureReady?.();
                onMicCaptureReady = null;
                if (hasPendingVoiceDevice) {
                  let deviceId = pendingVoiceInputDeviceId;
                  hasPendingVoiceDevice = false;
                  pendingVoiceInputDeviceId = undefined;
                  setVoiceInputDevice(deviceId);
                }
                return result;
              });
          micCapturePromise.catch(() => {
            isMicError = true;
            abortController.abort();
          });
          if ((await micPermissionPromise) === "denied") {
            await micCapturePromise;
          }
          if (current === voiceSessionGeneration) {
            if (cascadeId) {
              startVoiceConnectingGrace(micPrompt);
              setVoiceState({
                voiceState: "listening",
                voiceConvId: cascadeId,
                startedAt: startedAt,
                link: {
                  phase: "connecting",
                  since: startedAt,
                  micPrompt: micPrompt,
                },
              });
            }
            if (activeCascadeId) {
              let isReady = (await readyPromise) ?? true;
              if (current !== voiceSessionGeneration) return;
              if (!isReady) {
                reportVoiceCallFailed("conversation", "not_started");
                setVoiceSessionError("Couldn't connect", null, true);
                return;
              }
            } else {
              let createdCascadeId = await conversationHandler
                ?.create?.(abortController.signal)
                .catch(async (error) => {
                  if (isMicError) await micCapturePromise;
                  throw error;
                });
              if (current !== voiceSessionGeneration) return;
              if (createdCascadeId) activeCascadeId = createdCascadeId;
              else {
                let startedCascade = await startCascade({
                  source: source,
                });
                if (current !== voiceSessionGeneration) return;
                activeCascadeId = startedCascade.cascadeId;
              }
            }
            if (isMicError) {
              await micCapturePromise;
            }
            if (!cascadeId && activeCascadeId && conversationHandler) {
              conversationHandler.open(activeCascadeId);
              errorConvId = activeCascadeId;
            }
            if (ref.current === current) {
              ref.current = null;
            }
            var isConnecting = voiceSessionSnapshot.link?.phase === "connecting";
            if (!isConnecting) {
              startVoiceConnectingGrace(micPrompt);
            }
            setVoiceState({
              voiceState: "listening",
              voiceConvId: activeCascadeId || null,
              ...(isConnecting
                ? {
                    startedAt: voiceSessionSnapshot.startedAt,
                    link: voiceSessionSnapshot.link,
                  }
                : {
                    startedAt: Date.now(),
                    link: {
                      phase: "connecting",
                      since: Date.now(),
                      micPrompt: micPrompt,
                    },
                  }),
            });
            if (expectsMicPrompt() && (await micCapturePromise, current !== voiceSessionGeneration))
              return;
            __S.aA = voiceVolume / 100;
            syncVoiceChimeVolume();
            var voiceAudioPlayer2 = createVoiceAudioPlayer(
              voiceSessionSnapshot.agentMuted ? 0 : __S.aA
            );
            voiceAudioPlayer = voiceAudioPlayer2;
            voice = voice ?? voiceName;
            var connectConfig = storageService?.get("jetski.voice.record_audio") === "true";
            connectConfig = {
              conversationId: activeCascadeId || "",
              planModel: planModel ?? 0,
              sampleRate: 16e3,
              ...(voice
                ? {
                    voice: voice,
                  }
                : {}),
              ...(host
                ? {
                    host: host,
                  }
                : {}),
              ...(connectConfig
                ? {
                    record: true,
                  }
                : {}),
            };
            var ba = window.location.protocol === "https:" ? "wss:" : "ws:";
            let searchParams = new URLSearchParams({
              conversation_id: connectConfig.conversationId,
              plan_model: String(connectConfig.planModel),
              sample_rate: String(connectConfig.sampleRate),
            });
            if (connectConfig.voice) {
              searchParams.set("voice", connectConfig.voice);
            }
            if (connectConfig.host) {
              searchParams.set("host", connectConfig.host);
            }
            if (connectConfig.record) {
              searchParams.set("record", "1");
            }
            var webSocket = new WebSocket(
              `${ba}//${window.location.host}${buildVoiceEndpointUrl("/voice/ws", searchParams)}`,
              ["jetski-voice-proto"]
            );
            webSocket.binaryType = "arraybuffer";
            pendingVoicePlanModel = undefined;
            voiceWebSocket = webSocket;
            webSocket.onopen = () => {
              if (voiceWebSocket === webSocket && webSocket.readyState === WebSocket.OPEN) {
                wsConnectMs = Date.now() - startedAt;
                if (pendingVoicePlanModel !== undefined) {
                  var planModel = pendingVoicePlanModel;
                  pendingVoicePlanModel = undefined;
                  sendVoiceSettingsUpdate(webSocket, {
                    planModel: planModel,
                  });
                }
                planModel = voiceSessionSnapshot.speed ?? 1;
                if (planModel !== 1) {
                  sendVoiceSettingsUpdate(webSocket, {
                    playbackSpeed: planModel,
                  });
                }
                planModel = voiceSessionSnapshot.voiceConvId ?? activeCascadeId;
                if (pendingAskQuestionProgress && pendingAskQuestionProgress.convId === planModel) {
                  planModel = pendingAskQuestionProgress;
                  pendingAskQuestionProgress = undefined;
                  setVoiceState({
                    askQuestionProgress: planModel,
                  });
                  sendVoiceAskQuestionProgress(
                    webSocket,
                    planModel.cascadeStepIndex,
                    planModel.answers
                  );
                }
              }
            };
            var voiceTranscriptSync = createVoiceTranscriptSync(voiceAudioPlayer2);
            webSocket.onmessage = (event) => {
              if (event.data instanceof ArrayBuffer) {
                try {
                  var voiceConvId = fromBinary(
                    VoiceServerMessageSchema,
                    new Uint8Array(event.data)
                  );
                } catch {
                  return;
                }
                event = voiceConvId.kind;
                switch (event.case) {
                  case "voiceAudio":
                    lastUserSpeechAt = 0;
                    isAwaitingVoiceReply = false;
                    lastVoiceClearAudioAt = 0;
                    resetVoiceReconnectState();
                    if (voiceSessionSnapshot.link?.phase === "reconnecting")
                      setVoiceState({
                        link: undefined,
                      });
                    voiceTranscriptSync.onAudio(
                      voiceAudioPlayer2.enqueuePcm24k(event.value.slice().buffer)
                    );
                    break;
                  case "clearAudio":
                    event = isVoiceAudioPlaying(voiceAudioPlayer2);
                    voiceTranscriptSync.onClearAudio();
                    voiceAudioPlayer2.clearWithRamp();
                    voiceConvId = voiceSessionSnapshot.liveLines ?? liveLines;
                    voiceConvId = voiceConvId[voiceConvId.length - 1];
                    if (
                      (event ||
                        (voiceConvId?.kind === "voice" &&
                          (voiceConvId.spokenChars ?? 0) > 0 &&
                          (voiceConvId.spokenChars ?? 0) < voiceConvId.text.length)) &&
                      !isAwaitingVoiceReply
                    ) {
                      lastVoiceClearAudioAt = Date.now();
                      if (!(voiceRetryStartedAt === null || isReconnectMidSpeech)) {
                        isReconnectMidSpeech = true;
                        lastVoiceClearAudioAt = 0;
                        scheduleVoiceReconnectTimers(voiceAudioPlayer2);
                      }
                    }
                    break;
                  case "userSpeech":
                    if (event.value.text.trim() !== "") recordVoiceUserSpeech(voiceAudioPlayer2);
                    voiceTranscriptSync.onUserSpeech(event.value);
                    break;
                  case "voiceTranscript":
                    voiceTranscriptSync.onNarration(event.value);
                    break;
                  case "audioTiming":
                    voiceTranscriptSync.onAudioTiming(event.value);
                    break;
                  case "askQuestionProgress":
                    if ((voiceConvId = voiceSessionSnapshot.voiceConvId ?? activeCascadeId)) {
                      var answers = event.value.answers.map((answer) => ({
                          selectedOptionIds: [...answer.selectedOptionIds],
                          writeInResponse: answer.writeInResponse,
                          skipped: answer.skipped,
                        })),
                        Aa = voiceSessionSnapshot.askQuestionProgress;
                      if (!(
                        Aa &&
                        Aa.convId === voiceConvId &&
                        Aa.cascadeStepIndex === event.value.cascadeStepIndex &&
                        areAskQuestionAnswersEqual(Aa.answers, answers)
                      )) {
                        setVoiceState({
                          askQuestionProgress: {
                            convId: voiceConvId,
                            cascadeStepIndex: event.value.cascadeStepIndex,
                            answers: answers,
                          },
                        });
                      }
                    }
                    break;
                  case "status":
                    switch (
                      ((event = event.value),
                      (voiceConvId = event.cascadeId) &&
                        voiceConvId !== voiceSessionSnapshot.voiceConvId &&
                        (setVoiceState({
                          voiceConvId: voiceConvId,
                        }),
                        voiceConversationHandlers[voiceConversationHandlers.length - 1]?.open(
                          voiceConvId
                        )),
                      event.state !== 2 && (onMicCaptureReady = null),
                      event.state)
                    ) {
                      case 1:
                        setVoiceState({
                          voiceState: "listening",
                        });
                        break;
                      case 2:
                        resetVoiceReconnectState();
                        lastVoiceClearAudioAt = 0;
                        event = voiceSessionSnapshot.voiceConvId ?? activeCascadeId;
                        voiceConvId =
                          pendingAskQuestionProgress && pendingAskQuestionProgress.convId === event
                            ? pendingAskQuestionProgress
                            : voiceSessionSnapshot.askQuestionProgress;
                        if (
                          voiceWebSocket === webSocket &&
                          webSocket.readyState === WebSocket.OPEN &&
                          voiceConvId &&
                          voiceConvId.convId === event
                        ) {
                          pendingAskQuestionProgress = undefined;
                          setVoiceState({
                            askQuestionProgress: voiceConvId,
                          });
                          sendVoiceAskQuestionProgress(
                            webSocket,
                            voiceConvId.cascadeStepIndex,
                            voiceConvId.answers
                          );
                        }
                        event = () => {
                          clearVoiceConnectingGrace();
                          setVoiceState({
                            voiceState: "listening",
                            link: undefined,
                          });
                          if (!isVoiceConnected) {
                            analyticsService?.fireEvent(analyticsEvents.VOICE_CALL_READY, {
                              extra: {
                                mic_ms: String(micSetupMs ?? -1),
                                ws_ms: String(wsConnectMs ?? -1),
                                listening_ms: String(Date.now() - startedAt),
                                ...(activeMicCapture ? getMicCaptureDiagnostics() : undefined),
                                ...(desktop_mic_status
                                  ? {
                                      desktop_mic_status: desktop_mic_status,
                                    }
                                  : {}),
                              },
                            });
                            isVoiceConnected = true;
                            playVoiceConnectedChime();
                            setupVoiceWakeLock(current);
                          }
                        };
                        if (activeMicCapture) event();
                        else onMicCaptureReady = event;
                        break;
                      case 3:
                        if (!isVoiceConnected) {
                          startVoiceReconnectTone(() =>
                            isVoiceAudioPlaying(voiceAudioPlayer2)
                              ? true
                              : Date.now() - lastUserSpeechAt < 900
                          );
                          break;
                        }
                        event = isVoiceAudioPlaying(voiceAudioPlayer2);
                        voiceConvId = voiceSessionSnapshot.liveLines ?? liveLines;
                        voiceConvId = voiceConvId[voiceConvId.length - 1];
                        voiceConvId =
                          voiceConvId?.kind === "voice" && voiceConvId.spokenChars === undefined;
                        voiceTranscriptSync.onClearAudio();
                        if (event) voiceAudioPlayer2.clearWithRamp();
                        answers = voiceSessionSnapshot.liveLines ?? liveLines;
                        answers = answers[answers.length - 1];
                        Aa =
                          !isAwaitingVoiceReply &&
                          voiceConvId &&
                          answers?.kind === "voice" &&
                          answers.spokenChars !== undefined &&
                          answers.spokenChars > 0;
                        let hadRecentClearAudio =
                          !isAwaitingVoiceReply &&
                          lastVoiceClearAudioAt > 0 &&
                          Date.now() - lastVoiceClearAudioAt <= 1e3;
                        lastVoiceClearAudioAt = 0;
                        event = (!isAwaitingVoiceReply && event) || Aa || hadRecentClearAudio;
                        if (
                          !event &&
                          voiceConvId &&
                          answers?.kind === "voice" &&
                          answers.spokenChars === 0
                        )
                          isAwaitingVoiceReply = true;
                        if (voiceRetryStartedAt === null) {
                          voiceRetryStartedAt = Date.now();
                          isReconnectMidSpeech = event;
                          scheduleVoiceReconnectTimers(voiceAudioPlayer2);
                        } else if (event && !isReconnectMidSpeech) {
                          isReconnectMidSpeech = true;
                          scheduleVoiceReconnectTimers(voiceAudioPlayer2);
                        }
                        break;
                      case 4:
                        stopVoiceSession();
                        break;
                      case 5:
                        let {
                          message: message,
                          retryable: retryable,
                          settingsLink: settingsLink,
                        } = formatVoiceFailureError(
                          event.failureReason,
                          event.message,
                          authService && !isRemoteSession
                            ? () => {
                                setVoiceState({
                                  error: undefined,
                                });
                                (async () => {
                                  await authService.logout();
                                  await authService.showLoginFlow();
                                })();
                              }
                            : undefined
                        );
                        if (!isVoiceConnected)
                          reportVoiceCallFailed("server", String(event.failureReason));
                        setVoiceSessionError(
                          message,
                          undefined,
                          retryable,
                          undefined,
                          settingsLink
                        );
                    }
                }
              }
            };
            webSocket.onclose = (closeEvent) => {
              if (voiceWebSocket === webSocket) {
                if (!isVoiceConnected) {
                  reportVoiceCallFailed("socket", String(closeEvent?.code ?? 0));
                }
                if (isGoogleWebUser && closeEvent?.code === 1002) {
                  setVoiceSessionError(
                    "Jetski Updated. Reload to use Live",
                    undefined,
                    undefined,
                    true
                  );
                } else {
                  setVoiceSessionError(
                    isVoiceConnected ? "Disconnected" : "Couldn't connect",
                    undefined,
                    true
                  );
                }
              }
            };
            await micCapturePromise;
          }
        } catch (error) {
          undefined;
          if (current === voiceSessionGeneration) {
            var errorName = error instanceof DOMException ? error.name : "Error";
            if (isMicError) {
              ba = voiceWebSocket;
              voiceWebSocket = null;
              ba?.close();
            }
            var micPermissionState = isMicError ? await queryMicPermissionState() : undefined;
            if (current === voiceSessionGeneration) {
              reportVoiceCallFailed(isMicError ? "mic" : "start", errorName, micPermissionState);
              ba = false;
              if (
                desktopMicBridge &&
                isMicError &&
                (errorName === "NotAllowedError" || errorName === "SecurityError") &&
                micPermissionState !== "denied"
              ) {
                try {
                  ba = (await desktopMicBridge.getAccessStatus()) === "denied";
                } catch {
                  undefined;
                  ba = false;
                }
                if (current !== voiceSessionGeneration) return;
              }
              if (ba && openMicSettings) {
                let micSettingsLinkError = createMicSettingsLinkError(openMicSettings);
                setVoiceSessionError(
                  micSettingsLinkError.message,
                  errorConvId,
                  true,
                  undefined,
                  micSettingsLinkError.settingsLink
                );
              } else {
                let sshHostInfo =
                  !isMicError ||
                  !sshRemote ||
                  (errorName !== "NotAllowedError" && errorName !== "SecurityError") ||
                  (micPermissionState !== "denied" && !needsSshMicPrompt)
                    ? undefined
                    : {
                        host: await sshRemote.getState().then(
                          (result) => result.currentHost,
                          (fetchError) => {
                            if (analyticsService) {
                              recordUiClientError(
                                analyticsService,
                                uiErrorIds.SSH_REMOTE_STATE_FETCH_FAILED,
                                fetchError
                              );
                            }
                            return null;
                          }
                        ),
                      };
                if (current === voiceSessionGeneration) {
                  var formattedError = isMicError
                    ? formatMicrophoneError(errorName, micPermissionState, sshHostInfo)
                    : {
                        message: "Couldn't connect",
                        retryable: true,
                      };
                  setVoiceSessionError(
                    formattedError.message,
                    errorConvId,
                    formattedError.retryable
                  );
                }
              }
            }
          }
        } finally {
          if (ref.current === current) {
            ref.current = null;
          }
          if (current === voiceSessionGeneration) {
            isStartingVoiceSession = false;
          }
        }
      }
    },
    [
      analyticsService,
      authService,
      cascadeId,
      host,
      isGoogleWebUser,
      onStart,
      planModel,
      isRemoteSession,
      sshRemoteFeature,
      startCascade,
      storageService,
      source,
      voiceInputDeviceId,
      voiceName,
      voiceVolume,
    ]
  );
  return {
    isAvailable: isAvailable,
    voiceState: voiceState,
    voiceConvId: voiceConvId,
    startVoice: enabled,
    stopVoice: handleClick,
  };
}
export function useRegisterVoiceConversationHandler(current, enabled, current2, current3) {
  var ref = React.useRef(current),
    ref2 = React.useRef(current2),
    ref3 = React.useRef(current3);
  React.useEffect(() => {
    ref.current = current;
  }, [current]);
  React.useEffect(() => {
    ref2.current = current2;
  }, [current2]);
  React.useEffect(() => {
    ref3.current = current3;
  }, [current3]);
  React.useEffect(() => {
    if (enabled) {
      var handler = {
        open: (cascadeId) => {
          ref.current(cascadeId);
        },
        get create() {
          var createFn = ref2.current;
          return createFn ? (signal) => createFn(signal) : undefined;
        },
        ready: async (cascadeId) => {
          return (await ref3.current?.(cascadeId)) ?? true;
        },
      };
      voiceConversationHandlers.push(handler);
      return () => {
        var index = voiceConversationHandlers.indexOf(handler);
        if (index !== -1) {
          voiceConversationHandlers.splice(index, 1);
        }
      };
    }
  }, [enabled]);
}
export async function fetchWithStaleCheck(trigger, queryArg) {
  let queryPromise = trigger(queryArg, true),
    { fulfilledTimeStamp: fulfilledTimeStamp } = await queryPromise;
  return fulfilledTimeStamp !== undefined && Date.now() - fulfilledTimeStamp >= 3e5
    ? trigger(queryArg, false).unwrap()
    : queryPromise.unwrap();
}
export function useVoiceChatsQuery(cascadeId) {
  var store = React.useContext(ReactReduxContext)?.store,
    hasVoiceChatsApi = !!(store && voiceChatsApi.reducerPath in store.getState()),
    transportVersion = React.useSyncExternalStore(
      subscribeVoiceTransport,
      getVoiceTransportVersion
    ),
    queryArg = React.useMemo(
      () =>
        hasVoiceChatsApi && cascadeId !== skipToken
          ? {
              cascadeId: cascadeId,
              transportVersion: transportVersion,
            }
          : skipToken,
      [hasVoiceChatsApi, cascadeId, transportVersion]
    ),
    isQueryEnabled = queryArg !== skipToken,
    selectVoiceChats = React.useMemo(
      () => voiceChatsApi.endpoints.getVoiceChats.select(queryArg),
      [queryArg]
    ),
    queryState = React.useCallback(
      (listener) => (isQueryEnabled && store ? store.subscribe(listener) : noopUnsubscribe),
      [isQueryEnabled, store]
    );
  queryState = React.useSyncExternalStore(queryState, () =>
    isQueryEnabled && store ? selectVoiceChats(store.getState()) : undefined
  );
  var pollingInterval =
      queryArg !== skipToken &&
      queryState?.error === undefined &&
      queryState?.data?.some((item) => item.summaryPending)
        ? 1200
        : 0,
    ref = React.useRef(pollingInterval);
  ref.current = pollingInterval;
  var ref2 = React.useRef(null);
  React.useEffect(() => {
    if (queryArg !== skipToken && store && queryArg.transportVersion === 0) {
      var current = store.dispatch(
        voiceChatsApi.endpoints.getVoiceChats.initiate(queryArg, {
          subscriptionOptions: {
            pollingInterval: ref.current,
          },
        })
      );
      ref2.current = current;
      return () => {
        current.unsubscribe();
        if (ref2.current === current) {
          ref2.current = null;
        }
      };
    }
    ref2.current = null;
  }, [queryArg, store]);
  React.useEffect(() => {
    ref2.current?.updateSubscriptionOptions({
      pollingInterval: pollingInterval,
    });
  }, [pollingInterval]);
  var refetch = React.useCallback(() => Promise.resolve(ref2.current?.refetch()), []),
    isFetching = queryArg !== skipToken && !!queryState?.isUninitialized;
  isFetching = !!queryState?.isLoading || isFetching;
  return {
    data: queryState?.data,
    error: queryState?.error,
    isLoading: isFetching && queryState?.data === undefined,
    isFetching: isFetching,
    refetch: refetch,
  };
}
function isValidSidePanelV1Session(session) {
  return (
    isPlainObject4(session) &&
    (session.conversationPanes === undefined || isPlainObject4(session.conversationPanes)) &&
    (session.newConversationPanes === undefined || isPlainObject4(session.newConversationPanes)) &&
    (session.homePane === undefined || isPlainObject4(session.homePane))
  );
}
function migrateSidePanelV1Pane(activeTabId) {
  if (isPlainObject4(activeTabId) && Array.isArray(activeTabId.tabs)) {
    var tabs = [];
    for (let tab of activeTabId.tabs) {
      if (!isPlainObject4(tab)) continue;
      var fileUri = tab.content;
      if (!isPlainObject4(fileUri) || fileUri.type !== "fileView") continue;
      fileUri = fileUri.fileView;
      if (!isPlainObject4(fileUri)) continue;
      fileUri = fileUri.fileUri;
      if (typeof fileUri !== "string" || fileUri === "") continue;
      let id = getFileViewTabId(stripUriFragment(fileUri));
      if (!tabs.some((item) => item.id === id)) {
        tabs.push({
          id: id,
          content: {
            type: "fileView",
            fileView: {
              fileUri: fileUri,
            },
          },
        });
      }
    }
    if (tabs.length !== 0) {
      var rawActiveTabId =
        typeof activeTabId.activeTabId === "string" ? activeTabId.activeTabId : undefined;
      activeTabId =
        rawActiveTabId !== undefined && tabs.some((item) => item.id === rawActiveTabId)
          ? rawActiveTabId
          : "newTab__empty";
      return {
        tabs: tabs,
        activeTabId: activeTabId,
      };
    }
  }
}
function migrateSidePanelV1Panes(panes) {
  var migratedPanes = {};
  for (let [paneId, pane] of Object.entries(panes ?? {})) {
    panes = paneId;
    let migratedPane = migrateSidePanelV1Pane(pane);
    if (migratedPane) {
      migratedPanes[panes] = migratedPane;
    }
  }
  return migratedPanes;
}
function filterPersistableSidePanelV2Tabs(pane) {
  var tabs = pane.tabs.filter((tab) => {
      var g;
      if ((g = tab.id !== tabId)) {
        if ((g = SIDE_PANEL_TAB_DEFINITIONS[tab.content.type])) {
          g = g.persistable;
          tab = !(typeof g === "function" ? g(tab.content) : g);
        } else tab = false;
        g = !tab;
      }
      return g;
    }),
    tabOrder = pane.tabOrder?.includes(tabId) ?? false,
    activeTabId = pane.activeTabId === tabId;
  if (tabs.length === pane.tabs.length && !tabOrder && !activeTabId) return pane;
  activeTabId =
    pane.activeTabId === undefined ||
    (pane.activeTabId !== "newTab__empty" &&
      parseTerminalTabId(pane.activeTabId) === undefined &&
      !tabs.some((item) => item.id === pane.activeTabId))
      ? tabs.find((item) => !item.pendingActivation)?.id
      : pane.activeTabId;
  tabs = {
    ...pane,
    tabs: tabs,
    activeTabId: activeTabId,
  };
  if (tabOrder && pane.tabOrder) {
    tabOrder = pane.tabOrder.filter((item) => item !== tabId);
    if (tabOrder.length > 0) {
      tabs.tabOrder = tabOrder;
    } else {
      delete tabs.tabOrder;
    }
  }
  return tabs;
}
function stripTransientSidePanelV2State(pane) {
  if (!pane.tabUiState && !pane.closedTabs) return pane;
  pane = {
    ...pane,
  };
  delete pane.tabUiState;
  delete pane.closedTabs;
  return pane;
}
function capSidePanelV2Tabs(pane) {
  if (pane.tabs.length <= 50) return pane;
  var set = new Set(pane.tabs.slice(-50).map((item) => item.id));
  if (
    pane.activeTabId &&
    pane.activeTabId !== "newTab__empty" &&
    parseTerminalTabId(pane.activeTabId) === undefined &&
    !set.has(pane.activeTabId)
  ) {
    let evictedTab = pane.tabs.find((tab) => set.has(tab.id));
    if (evictedTab) {
      set.delete(evictedTab.id);
    }
    set.add(pane.activeTabId);
  }
  return {
    ...pane,
    tabs: pane.tabs.filter((tab) => set.has(tab.id)),
  };
}
function sanitizeSidePanelV2Panes(panes) {
  var paneKeys = Object.keys(panes).slice(-20),
    sanitizedPanes = {};
  for (let key of paneKeys)
    sanitizedPanes[key] = capSidePanelV2Tabs(
      filterPersistableSidePanelV2Tabs(stripTransientSidePanelV2State(panes[key]))
    );
  return sanitizedPanes;
}
function serializeSidePanelV2Session(session) {
  session = {
    version: 1,
    conversationPanes: sanitizeSidePanelV2Panes(session.conversationPanes),
    newConversationPanes: sanitizeSidePanelV2Panes(session.newConversationPanes),
    homePane: session.homePane
      ? capSidePanelV2Tabs(
          filterPersistableSidePanelV2Tabs(stripTransientSidePanelV2State(session.homePane))
        )
      : session.homePane,
    overviewPanelOpen: session.overviewPanelOpen
      ? Object.fromEntries(Object.entries(session.overviewPanelOpen).slice(-20))
      : undefined,
  };
  return JSON.stringify(session, (key, value) =>
    EXCLUDED_PANEL_V2_KEYS.has(key) ? undefined : value
  );
}
function isValidSidePanelV2Session(value) {
  return (
    isPlainObject4(value) &&
    (value.version === undefined || typeof value.version === "number") &&
    (value.conversationPanes === undefined || isPlainObject4(value.conversationPanes)) &&
    (value.newConversationPanes === undefined || isPlainObject4(value.newConversationPanes)) &&
    (value.homePane === undefined || isPlainObject4(value.homePane))
  );
}
function extractValidSidePanelV2Panes(panes) {
  var validPanes = {};
  for (let [key, entry] of Object.entries(panes)) {
    panes = key;
    let pane = entry;
    if (isPlainObject4(pane) && Array.isArray(pane.tabs)) {
      validPanes[panes] = pane;
    }
  }
  return validPanes;
}
function createSidePanelV2PersistenceMiddleware() {
  var storageService = null,
    analyticsService = null,
    listenerMiddleware = createListenerMiddleware(),
    startListening = listenerMiddleware.startListening.withTypes();
  startListening({
    actionCreator: actionCreator7,
    effect: (action, { dispatch: dispatch }) => {
      var storage = action.payload.storageService;
      storageService = storage;
      analyticsService = action.payload.analyticsService ?? null;
      try {
        let rawV2Session = storage.get("aux-pane-v2-session");
        if (rawV2Session === undefined) {
          a: {
            let rawV1Session = storage.get("aux-pane-session");
            if (rawV1Session !== undefined) {
              var validatedJson = parseValidatedJson(rawV1Session, isValidSidePanelV1Session);
              if (validatedJson.success) {
                var migratedPanes = {
                  conversationPanes: migrateSidePanelV1Panes(validatedJson.data.conversationPanes),
                  newConversationPanes: migrateSidePanelV1Panes(
                    validatedJson.data.newConversationPanes
                  ),
                  homePane: migrateSidePanelV1Pane(validatedJson.data.homePane),
                };
                if (
                  Object.keys(migratedPanes.conversationPanes).length !== 0 ||
                  Object.keys(migratedPanes.newConversationPanes).length !== 0 ||
                  migratedPanes.homePane !== undefined
                ) {
                  var migratedSession = migratedPanes;
                  break a;
                }
              }
            }
            migratedSession = undefined;
          }
          var persistedPanes = migratedSession ?? EMPTY_PERSISTED_PANES;
          storage.store("aux-pane-v2-session", serializeSidePanelV2Session(persistedPanes));
        } else {
          {
            let validatedJson = parseValidatedJson(rawV2Session, isValidSidePanelV2Session);
            if (validatedJson.success) {
              var data = validatedJson.data,
                version = data.version,
                homePane = data.homePane;
              if (version !== undefined && version > 1) persistedPanes = EMPTY_PERSISTED_PANES;
              else {
                var rawOverviewPanelOpen = validatedJson.data.overviewPanelOpen;
                if (isPlainObject4(rawOverviewPanelOpen)) {
                  action = {};
                  for (let [key, value] of Object.entries(rawOverviewPanelOpen)) {
                    rawOverviewPanelOpen = key;
                    storage = value;
                    if (typeof storage === "boolean") action[rawOverviewPanelOpen] = storage;
                  }
                  var overviewPanelOpen = action;
                } else overviewPanelOpen = undefined;
                persistedPanes = {
                  conversationPanes: extractValidSidePanelV2Panes(
                    validatedJson.data.conversationPanes ?? {}
                  ),
                  newConversationPanes: extractValidSidePanelV2Panes(
                    validatedJson.data.newConversationPanes ?? {}
                  ),
                  homePane:
                    isPlainObject4(homePane) && Array.isArray(homePane.tabs) ? homePane : undefined,
                  ...(overviewPanelOpen && {
                    overviewPanelOpen: overviewPanelOpen,
                  }),
                };
              }
            } else persistedPanes = EMPTY_PERSISTED_PANES;
          }
        }
      } catch (error) {
        persistedPanes = EMPTY_PERSISTED_PANES;
        if (analyticsService) {
          recordUiClientError(analyticsService, uiErrorIds.AUX_PANE_PERSIST_FAILED, error);
        }
      }
      dispatch(restorePersistedPanes(persistedPanes));
    },
  });
  startListening({
    predicate: (action) =>
      storageService !== null &&
      action.type.startsWith("sidePanelV2/") &&
      !action.type.startsWith("sidePanelV2/lspNavigation/") &&
      !restorePersistedPanes.match(action) &&
      !actionCreator7.match(action) &&
      !setCrossWindowBrowserOwner.match(action) &&
      !clearCrossWindowBrowserOwners.match(action) &&
      !requestSidePanelFocus.match(action) &&
      !clearSidePanelFocusRequest.match(action),
    effect: async (
      action,
      { getState: getState, cancelActiveListeners: cancelActiveListeners, delay: delay }
    ) => {
      var l = (action = identity);
      try {
        cancelActiveListeners();
        l(await action(delay(500)));
        try {
          storageService?.store(
            "aux-pane-v2-session",
            serializeSidePanelV2Session(getState().sidePanelV2)
          );
        } catch (error) {
          if (analyticsService) {
            recordUiClientError(analyticsService, uiErrorIds.AUX_PANE_PERSIST_FAILED, error);
          }
        }
      } finally {
        action();
      }
    },
  });
  return listenerMiddleware.middleware;
}
function createCustomModelsSyncMiddleware() {
  var customModelsProvider = null,
    subscription = null,
    listenerMiddleware = createListenerMiddleware();
  listenerMiddleware.startListening({
    actionCreator: actionCreator9,
    effect: (action, { dispatch: dispatch }) => {
      subscription?.dispose();
      customModelsProvider = action = action.payload;
      dispatch(customModelsHydrated(action.getState()));
      subscription = action.onDidChange((customModels) => {
        dispatch(customModelsHydrated(customModels));
      });
    },
  });
  listenerMiddleware.startListening({
    actionCreator: customModelsUpdated,
    effect: (action) => {
      customModelsProvider?.pushUpdate(action.payload);
    },
  });
  return listenerMiddleware.middleware;
}
function reconcilePickedTrajectoryModel(pick, payload) {
  if (!pick)
    return {
      apply: true,
      pick: undefined,
    };
  var withCheckedTurnKey = (nextPick) =>
    payload.turnKey === undefined
      ? nextPick
      : {
          ...nextPick,
          checkedTurnKey: payload.turnKey,
        };
  if (payload.turnKey !== undefined && pick.checkedTurnKey === payload.turnKey)
    return {
      apply: false,
      pick: pick,
    };
  if (pick.atStep === 0)
    return {
      apply: false,
      pick: withCheckedTurnKey({
        ...pick,
        atStep: (payload.executionStartStep ?? 0) + 1,
      }),
    };
  if (payload.executionStartStep !== undefined && payload.executionStartStep <= pick.atStep)
    return {
      apply: false,
      pick: withCheckedTurnKey(pick),
    };
  var queuedMessageIds = pick.queuedMessageIds.filter((queuedMessageId) =>
    payload.queuedMessageIds.includes(queuedMessageId)
  );
  return queuedMessageIds.length < pick.queuedMessageIds.length
    ? {
        apply: false,
        pick: withCheckedTurnKey({
          ...pick,
          queuedMessageIds: queuedMessageIds,
        }),
      }
    : {
        apply: true,
        pick: undefined,
      };
}
function resolveModelContextWindow(prevSelection, model, contextWindow) {
  return (
    contextWindow ?? (prevSelection?.model === model ? prevSelection?.contextWindow : undefined)
  );
}
function isSameModelSelection(prev, next) {
  return (
    prev?.model === next.model &&
    prev?.customLabel === next.customLabel &&
    prev?.contextWindow === next.contextWindow
  );
}
function applyDefaultModelSelection(state, model) {
  if (
    state.default.model === codeiumCommonPb.Model.UNSPECIFIED &&
    model !== codeiumCommonPb.Model.UNSPECIFIED
  )
    for (let [key, selection] of Object.entries(state.byConversation)) {
      let conversationId = key;
      if (selection.seededWhileUnhydrated) {
        state.byConversation[conversationId] = {
          model: model,
          customLabel: state.default.customLabel,
          contextWindow: resolveModelContextWindow(state.default, model),
        };
      }
    }
  if (state.default.model !== model) {
    state.default = {
      model: model,
      customLabel: state.default.customLabel,
    };
  }
}
function setModelSelection(state, payload, updateDefault) {
  var conversationId = payload.conversationId,
    model = payload.model,
    customLabel = payload.customLabel,
    contextWindow = payload.contextWindow;
  if (conversationId !== undefined) {
    let existing = state.byConversation[conversationId];
    payload =
      payload.fallbackConversationId !== undefined
        ? state.byConversation[payload.fallbackConversationId]
        : undefined;
    payload = {
      model: model,
      customLabel: customLabel,
      contextWindow: resolveModelContextWindow(
        existing ?? payload ?? state.default,
        model,
        contextWindow
      ),
    };
    if (!isSameModelSelection(existing, payload) || existing?.seededWhileUnhydrated)
      state.byConversation[conversationId] = payload;
  }
  if (updateDefault || conversationId === undefined) {
    updateDefault = {
      model: model,
      customLabel: customLabel,
      contextWindow: resolveModelContextWindow(state.default, model, contextWindow),
    };
    if (!isSameModelSelection(state.default, updateDefault)) state.default = updateDefault;
  }
}
export function resolveSelectedModelConfig(
  { visibleModelConfigs: visibleModelConfigs, customModels: customModels, modelSorts: modelSorts },
  selection
) {
  if (visibleModelConfigs.length !== 0 || customModels.length !== 0) {
    var model = selection?.model;
    if (model !== undefined && model !== codeiumCommonPb.Model.UNSPECIFIED) {
      let customModel = selection?.customLabel
        ? customModels.find((item) => item.value === model && item.label === selection.customLabel)
        : undefined;
      if (customModel) return customModel;
      if (
        (visibleModelConfigs = findModelConfigByValue(model, visibleModelConfigs)) ||
        (visibleModelConfigs = customModels.find((item) => item.value === model))
      )
        return visibleModelConfigs;
    }
    return modelSorts.at(0)?.groups.at(0)?.options.at(0) ?? customModels.at(0);
  }
}
export function getConversationSelectedModel(
  modelSelection,
  conversationId,
  fallbackConversationId
) {
  return (
    (conversationId !== undefined ? modelSelection.byConversation[conversationId] : undefined) ??
    (fallbackConversationId !== undefined
      ? modelSelection.byConversation[fallbackConversationId]
      : undefined)
  );
}
function createModelSelectionPersistMiddleware() {
  var modelPersistence = null,
    subscription = null,
    listenerMiddleware = createListenerMiddleware();
  listenerMiddleware.startListening({
    actionCreator: actionCreator4,
    effect: (action, { dispatch: dispatch }) => {
      subscription?.dispose();
      modelPersistence = action = action.payload;
      dispatch(
        defaultModelHydrated({
          model:
            action.lastSelectedAgentModelProvider.getState() ?? codeiumCommonPb.Model.UNSPECIFIED,
        })
      );
      subscription = action.lastSelectedAgentModelProvider.onDidChange((model) => {
        dispatch(
          defaultModelHydrated({
            model: model ?? codeiumCommonPb.Model.UNSPECIFIED,
          })
        );
      });
    },
  });
  listenerMiddleware.startListening({
    actionCreator: modelPicked,
    effect: (action) => {
      if (modelPersistence && action.payload.fallbackConversationId === undefined) {
        modelPersistence.setLastSelectedAgentModel(action.payload.model);
      }
    },
  });
  listenerMiddleware.startListening({
    actionCreator: trajectoryModelObserved,
    effect: (action, { getOriginalState: getOriginalState, getState: getState }) => {
      getOriginalState = selectDefaultModelSelection(getOriginalState());
      getState = selectDefaultModelSelection(getState());
      if (
        modelPersistence &&
        action.payload.conversationId === undefined &&
        getOriginalState !== getState
      ) {
        modelPersistence.setLastSelectedAgentModel(getState.model);
      }
    },
  });
  listenerMiddleware.startListening({
    actionCreator: defaultOverrideApplied,
    effect: (action) => {
      modelPersistence?.setLastSelectedAgentModel(action.payload.model);
    },
  });
  return listenerMiddleware.middleware;
}
function createDefaultModelOverrideMiddleware() {
  var listenerMiddleware = createListenerMiddleware();
  listenerMiddleware.startListening({
    predicate: (action, currentState, previousState) =>
      currentState.userStatus.cascadeModelConfigData !==
        previousState.userStatus.cascadeModelConfigData ||
      (currentState.modelSelection ?? initialState6).overrideVersionId !==
        (previousState.modelSelection ?? initialState6).overrideVersionId,
    effect: (action, { getState: getState, dispatch: dispatch }) => {
      getState = getState();
      getState = getPendingDefaultOverride(
        selectVisibleModelConfigs(getState),
        getState.userStatus.cascadeModelConfigData?.defaultOverrideModelConfig,
        (getState.modelSelection ?? initialState6).overrideVersionId
      );
      if (getState !== null) {
        dispatch(
          defaultOverrideApplied({
            model: getState.modelConfig.value,
            versionId: getState.versionId,
          })
        );
      }
    },
  });
  return listenerMiddleware.middleware;
}
function createOnboardingSyncMiddleware() {
  var onboardingProvider = null,
    subscription = null,
    listenerMiddleware = createListenerMiddleware();
  listenerMiddleware.startListening({
    actionCreator: startOnboardingSync,
    effect: (action, { dispatch: dispatch }) => {
      subscription?.dispose();
      onboardingProvider = action.payload;
      dispatch(onboardingHydrated(onboardingProvider.getState()));
      subscription = onboardingProvider.onDidChange((onboardingState) => {
        dispatch(onboardingHydrated(onboardingState));
      });
    },
  });
  listenerMiddleware.startListening({
    actionCreator: onboardingUpdated,
    effect: (action) => {
      onboardingProvider?.pushUpdate(action.payload);
    },
  });
  return listenerMiddleware.middleware;
}
export function finishDurationLogger(logger) {
  if (!logger.finished) {
    logger.finished = true;
    var durationMs = Math.round(performance.now() - logger.startTime);
    logger.analyticsService.fireEvent(logger.intent, {
      extra: {
        durationMs: durationMs.toString(),
      },
    });
  }
}
function syncSidebarProjects(controller) {
  var lastProjects = controller.config.projectManagementService,
    projects = [];
  for (let id of lastProjects?.projectListStateProvider.getState()?.projectIds ?? []) {
    let state = lastProjects?.getProjectStateProvider(id).getState();
    if (state) {
      var projectsList = projects,
        push = projectsList.push,
        name = state.project.name,
        hideWhenEmpty = controller.config.options?.shouldHideProject?.(state) ?? false;
      let folderUris = [];
      for (let resource of state.project.projectResources?.resources ?? []) {
        var normalizedFolderUri = getNormalizedFolderUri(resource);
        if (normalizedFolderUri) {
          folderUris.push(normalizedFolderUri);
        }
        if (resource.type?.case === "google3")
          for (let environment of state.project.environments?.environments ?? [])
            for (let envResource of environment.resources?.resources ?? []) {
              if (
                (normalizedFolderUri = getNormalizedFolderUri(envResource)) &&
                !folderUris.includes(normalizedFolderUri)
              )
                folderUris.push(normalizedFolderUri);
            }
      }
      push.call(projectsList, {
        id: id,
        name: name,
        hideWhenEmpty: hideWhenEmpty,
        folderUris: folderUris,
      });
    }
  }
  lastProjects = {
    enabled: true,
    enableStandaloneConversations: !!controller.config.enableStandaloneConversations,
    projects: projects,
  };
  if (!equalityFn(lastProjects, controller.lastProjects)) {
    controller.lastProjects = lastProjects;
    controller.dispatch(setSidebarProjects(lastProjects));
  }
  return controller.lastProjects ?? lastProjects;
}
function queueSidebarTelemetry(controller) {
  var changedSidebarProjectGroups = getChangedSidebarProjectGroups(controller);
  if (changedSidebarProjectGroups) {
    controller.throttledLogger.queue(() => controller.logTelemetry(changedSidebarProjectGroups));
  }
}
function updateSidebarConversations(controller, summariesState) {
  a: {
    var c = controller.config.options?.shouldHideProject;
    var topLevelConversations = controller.config.projectManagementService;
    if (c && topLevelConversations && controller.lastProjects)
      for (var f of controller.lastProjects.projects) {
        let state = topLevelConversations.getProjectStateProvider(f.id).getState();
        if (state && c(state) !== f.hideWhenEmpty) {
          c = true;
          break a;
        }
      }
    c = false;
  }
  if (c) {
    syncSidebarProjects(controller);
  }
  if (!usesSharedTrajectoryStore(controller)) {
    topLevelConversations = [];
    for (let [conversationId, summary] of Object.entries(summariesState.summaries)) {
      summariesState = conversationId;
      f = summary;
      if (!(f.trajectoryMetadata?.parentConversationId || f.trajectoryMetadata?.isBattleModeFork))
        topLevelConversations.push(toTopLevelConversation(summariesState, f));
    }
    if (
      !c &&
      controller.lastGroups !== undefined &&
      equalityFn(topLevelConversations, controller.topLevelConversations)
    )
      return;
    controller.topLevelConversations = topLevelConversations;
  }
  queueSidebarTelemetry(controller);
}
function usesSharedTrajectoryStore(controller) {
  return controller.config.trajectorySummariesStore.getState() === controller.getState();
}
function getChangedSidebarProjectGroups(controller) {
  var lastGroups = controller.lastProjects ?? syncSidebarProjects(controller);
  lastGroups = usesSharedTrajectoryStore(controller)
    ? selectSidebarProjectGroups(controller.getState())
    : buildSidebarProjectGroups(lastGroups, controller.topLevelConversations);
  if (lastGroups !== controller.lastGroups) return (controller.lastGroups = lastGroups);
}
function createSidebarProjectsSyncMiddleware() {
  var controller = null,
    listenerMiddleware = createListenerMiddleware();
  listenerMiddleware.startListening({
    actionCreator: actionCreator8,
    effect: (action, { dispatch: dispatch, getState: getState }) => {
      controller?.dispose();
      controller = new SidebarProjectsSyncController(action.payload, dispatch, () => getState());
    },
  });
  return listenerMiddleware.middleware;
}
export function extractRpcUiErrorMessage(message) {
  a: {
    let startIndex = message.indexOf("{");
    if (startIndex !== -1) {
      var depth = 0,
        inString = false,
        escaped = false;
      for (let g = startIndex; g < message.length; g++) {
        let ch = message[g];
        if (escaped) escaped = false;
        else if (ch === "\\" && inString) escaped = true;
        else if (ch === '"') inString = !inString;
        else if (!inString)
          if (ch === "{") depth++;
          else if (ch === "}" && (depth--, depth === 0)) {
            message = message.slice(startIndex, g + 1);
            break a;
          }
      }
    }
    message = undefined;
  }
  if (message)
    try {
      let parsed = JSON.parse(message);
      return extractRpcUiMessage(parsed);
    } catch {}
}
export function extractAccessBlockedMessage(userStatus) {
  if (
    !((userStatus.cascadeModelConfigData?.clientModelConfigs?.length ?? 0) > 0) &&
    (userStatus = userStatus.cascadeModelConfigData?.errorMessage?.trim())
  ) {
    var uiErrorMessage = extractRpcUiErrorMessage(userStatus);
    return uiErrorMessage
      ? uiErrorMessage
      : PERMISSION_DENIED_403_REGEX.exec(userStatus)?.[1]?.trim() || undefined;
  }
}
export function getAttachedContextCascadeId(cascadeId) {
  return cascadeId ?? "new-conversation";
}
function removeAttachedContextSource(attachedContext, cascadeId, sourceKey) {
  var sources = attachedContext[cascadeId];
  if (sources) {
    delete sources[sourceKey];
    if (Object.keys(sources).length === 0) {
      delete attachedContext[cascadeId];
    }
  }
}
export function selectAttachedContext(state, cascadeId) {
  return cascadeId
    ? (state.attachedContext[cascadeId] ?? EMPTY_ATTACHED_CONTEXT)
    : EMPTY_ATTACHED_CONTEXT;
}
function createBatchLoader(batchFn, { windowMs = 50, maxBatchSize: maxBatchSize } = {}) {
  var map = new Map(),
    timerId,
    flush = async () => {
      let pending = map;
      map = new Map();
      timerId = undefined;
      let keys = [...pending.keys()],
        chunks = [],
        chunkSize = maxBatchSize ?? keys.length;
      for (let q = 0; q < keys.length; q += chunkSize) chunks.push(keys.slice(q, q + chunkSize));
      await Promise.all(
        chunks.map(async (item) => {
          try {
            let results = await batchFn(item);
            for (let key of item) {
              let value = results.get(key);
              for (let [onResolve] of pending.get(key) ?? [])
                onResolve(value === undefined ? null : value);
            }
          } catch (error) {
            for (let failedKey of item)
              for (let [, onReject] of pending.get(failedKey) ?? []) onReject(error);
          }
        })
      );
    };
  return (requestKey) =>
    new Promise((resolve, reject) => {
      var waiters = map.get(requestKey);
      if (waiters) {
        waiters.push([resolve, reject]);
      } else {
        map.set(requestKey, [[resolve, reject]]);
      }
      timerId ??= setTimeout(flush, windowMs);
    });
}
export function buildGetTurnQueryArgs(conversationId, turns, turnIndex, fetchFn) {
  return {
    conversationId: conversationId,
    turnIndex: turnIndex,
    startStepIndex: turns[turnIndex]?.startStepIndex,
    version: String(turns[turnIndex]?.revision),
    fetch: fetchFn,
  };
}
export function serializeTurnQueryArgs({
  conversationId: conversationId,
  turnIndex: turnIndex,
  version: version,
}) {
  return `${conversationId}:${turnIndex}:${version}`;
}
export function serializeChapterTitleArgs({
  conversationId: conversationId,
  startStepIndex: startStepIndex,
  endStepIndexExclusive: endStepIndexExclusive,
}) {
  return `${conversationId}:${startStepIndex}:${endStepIndexExclusive}`;
}
function createConversationBatchLoader(createBatchFn) {
  var weakMap = new WeakMap();
  return (c, conversationId, key) => {
    var conversationLoaders = weakMap.get(c);
    if (!conversationLoaders) {
      conversationLoaders = new Map();
      weakMap.set(c, conversationLoaders);
    }
    var loader = conversationLoaders.get(conversationId);
    if (!loader) {
      loader = createBatchLoader(createBatchFn(c, conversationId), {
        windowMs: 0,
      });
      conversationLoaders.set(conversationId, loader);
    }
    return loader(key);
  };
}
async function fetchPluginAuthProviders(
  { listPluginAuthProviders: listPluginAuthProviders, plugin: plugin },
  options = {}
) {
  let { providers: providers } = await listPluginAuthProviders({
    plugin: plugin,
    ...options,
  });
  return plugin === undefined ? providers : providers.filter((item) => item.plugin === plugin);
}
async function syncPluginAuthProvidersCache(queryArgs, providers, dispatch) {
  let plugin = queryArgs.plugin;
  if (plugin !== undefined)
    dispatch(
      pluginConnectionsApi.util.updateQueryData(
        "listPluginAuthProviders",
        {
          ...queryArgs,
          plugin: undefined,
        },
        (draft) => {
          var index = draft.findIndex((item) => item.plugin === plugin);
          draft = draft.filter((item) => item.plugin !== plugin);
          draft.splice(index === -1 ? draft.length : index, 0, ...providers);
          return draft;
        }
      )
    );
  else {
    var map = new Map();
    for (let provider of providers) {
      let group = map.get(provider.plugin) ?? [];
      group.push(provider);
      map.set(provider.plugin, group);
    }
    var state = dispatch((_dispatch, getState) => getState());
    for (let { plugin: plugin } of pluginConnectionsApi.util.selectCachedArgsForQuery(
      state,
      "listPluginAuthProviders"
    )) {
      if (!(plugin === undefined || map.has(plugin))) map.set(plugin, []);
    }
    await Promise.all(
      [...map].map(([plugin, pluginProviders]) =>
        dispatch(
          pluginConnectionsApi.util.upsertQueryData(
            "listPluginAuthProviders",
            {
              ...queryArgs,
              plugin: plugin,
            },
            pluginProviders
          )
        )
      )
    );
  }
}
export async function refreshPluginAuthProviders(queryArgs, dispatch) {
  let pluginAuthProviders;
  try {
    pluginAuthProviders = await fetchPluginAuthProviders(queryArgs);
  } catch (error) {
    queryArgs.recordError(uiErrorIds.PLUGINS_FETCH_FAILED, error);
    return;
  }
  await Promise.all([
    dispatch(
      pluginConnectionsApi.util.upsertQueryData(
        "listPluginAuthProviders",
        queryArgs,
        pluginAuthProviders
      )
    ),
    syncPluginAuthProvidersCache(queryArgs, pluginAuthProviders, dispatch),
  ]);
}
function waitForOAuthReturn(signal) {
  return new Promise((resolve) => {
    function finish() {
      cleanup();
      resolve();
    }
    var onVisibilityChange = () => {
        if (document.visibilityState === "visible") {
          finish();
        }
      },
      onDeepLink = (url) => {
        try {
          var isOAuthSuccess = new URL(url).hostname === "oauth-success";
        } catch {
          isOAuthSuccess = false;
        }
        if (isOAuthSuccess) {
          finish();
        }
      },
      unsubscribeDeepLink = window.deepLink?.onDeepLink(onDeepLink),
      cleanup = () => {
        window.removeEventListener("focus", finish);
        document.removeEventListener("visibilitychange", onVisibilityChange);
        unsubscribeDeepLink?.();
        signal.removeEventListener("abort", cleanup);
      };
    window.addEventListener("focus", finish);
    document.addEventListener("visibilitychange", onVisibilityChange);
    signal.addEventListener("abort", cleanup);
  });
}
function createPluginAuthRefreshMiddleware() {
  var listenerMiddleware = createListenerMiddleware();
  listenerMiddleware.startListening({
    actionCreator: actionCreator3,
    effect: async (action, listenerApi) => {
      listenerApi.cancelActiveListeners();
      await listenerApi.pause(waitForOAuthReturn(listenerApi.signal));
      listenerApi.dispatch(
        pluginConnectionsApi.util.invalidateTags(["RemotePlugins", "PluginAuthProviders"])
      );
    },
  });
  return listenerMiddleware.middleware;
}
export function matchesConversationId(item, conversationId) {
  return item.conversationId === undefined || item.conversationId === conversationId;
}
export function errorHandlerOnUnexpectedError(error) {
  var handler = errorHandler;
  handler.JSC$8259_unexpectedErrorHandler(error);
  handler.emit(error);
}
export function onUnexpectedError(error) {
  if (!(
    error instanceof CancellationError ||
    (error instanceof Error && error.name === "Canceled" && error.message === "Canceled")
  )) {
    errorHandlerOnUnexpectedError(error);
  }
}
export function distinct(array, keyFn = (value) => value) {
  var set = new Set();
  return array.filter((item) => {
    item = keyFn(item);
    if (set.has(item)) return false;
    set.add(item);
    return true;
  });
}
export function ok(value, message) {
  if (!value) throw Error(message ? `Assertion failed (${message})` : "Assertion Failed");
}
export function assertFn(condition) {
  if (!condition()) {
    debugger;
    condition();
    onUnexpectedError(new BugIndicatingError("Assertion Failed"));
  }
}
export function isString(value) {
  return typeof value === "string";
}
function dispose(disposables) {
  if (Iterable.is(disposables)) {
    let errors = [];
    for (let disposable of disposables)
      if (disposable)
        try {
          disposable.dispose();
        } catch (error) {
          errors.push(error);
        }
    if (errors.length === 1) throw errors[0];
    if (errors.length > 1)
      throw new AggregateError(errors, "Encountered errors while disposing of store");
    return Array.isArray(disposables) ? [] : disposables;
  }
  if (disposables) {
    disposables.dispose();
    return disposables;
  }
}
function combinedDisposable(...disposables) {
  return new FunctionDisposable(() => dispose(disposables));
}
function _formatNls(message, args) {
  message =
    args.length === 0
      ? message
      : message.replace(/\{(\d+)\}/g, (match, group) => {
          group = args[parseInt(group)];
          if (typeof group === "string") match = group;
          else if (
            typeof group === "number" ||
            typeof group === "boolean" ||
            group === undefined ||
            group === null
          )
            match = String(group);
          return match;
        });
  if (isPseudo) {
    message = "\uff3b" + message.replace(/[aouei]/g, "$&$&") + "\uff3d";
  }
  return message;
}
export function localize(data, message, ...args) {
  if (typeof data === "number") {
    a: {
      let nlsMessage = globalThis._VSCODE_NLS_MESSAGES?.[data];
      if (typeof nlsMessage !== "string") {
        if (typeof message === "string") {
          data = message;
          break a;
        }
        throw Error(`!!! NLS MISSING: ${data} !!!`);
      }
      data = nlsMessage;
    }
    args = _formatNls(data, args);
  } else args = _formatNls(message, args);
  return args;
}
function validateStringArg(value, argName) {
  if (typeof value !== "string") throw new ErrorInvalidArgType2(argName, "string", value);
}
function isPathSeparatorCode(code) {
  return code === 47 || code === 92;
}
function isPosixPathSeparator2(code) {
  return code === 47;
}
function isWindowsDeviceRoot2(code) {
  return (code >= 65 && code <= 90) || (code >= 97 && code <= 122);
}
function normalizeString2(path, allowAboveRoot, separator, isPathSeparator) {
  var res = "",
    lastSegmentLength = 0,
    lastSlash = -1,
    dots = 0,
    code = 0;
  for (let m = 0; m <= path.length; ++m) {
    if (m < path.length) code = path.charCodeAt(m);
    else if (isPathSeparator(code)) break;
    else code = 47;
    if (isPathSeparator(code)) {
      if (lastSlash !== m - 1 && dots !== 1)
        if (dots === 2) {
          if (
            res.length < 2 ||
            lastSegmentLength !== 2 ||
            res.charCodeAt(res.length - 1) !== 46 ||
            res.charCodeAt(res.length - 2) !== 46
          )
            if (res.length > 2) {
              lastSegmentLength = res.lastIndexOf(separator);
              if (lastSegmentLength === -1) {
                res = "";
                lastSegmentLength = 0;
              } else {
                res = res.slice(0, lastSegmentLength);
                lastSegmentLength = res.length - 1 - res.lastIndexOf(separator);
              }
              lastSlash = m;
              dots = 0;
              continue;
            } else if (res.length !== 0) {
              res = "";
              lastSegmentLength = 0;
              lastSlash = m;
              dots = 0;
              continue;
            }
          if (allowAboveRoot) {
            res += res.length > 0 ? `${separator}..` : "..";
            lastSegmentLength = 2;
          }
        } else {
          res =
            res.length > 0
              ? res + `${separator}${path.slice(lastSlash + 1, m)}`
              : path.slice(lastSlash + 1, m);
          lastSegmentLength = m - lastSlash - 1;
        }
      lastSlash = m;
      dots = 0;
    } else if (code === 46 && dots !== -1) ++dots;
    else dots = -1;
  }
  return res;
}
function _format2(separator, pathObject) {
  if (pathObject === null || typeof pathObject !== "object")
    throw new ErrorInvalidArgType2("pathObject", "Object", pathObject);
  var dir = pathObject.dir || pathObject.root,
    base;
  if (!(base = pathObject.base)) {
    base = pathObject.ext;
    base = `${pathObject.name || ""}${base ? `${base[0] === "." ? "" : "."}${base}` : ""}`;
  }
  return dir ? (dir === pathObject.root ? `${dir}${base}` : `${dir}${separator}${base}`) : base;
}
function getMostFrequentStack(a) {
  if (a.JSC$8321__stacks) {
    var maxCount = 0;
    for (let [stack, rawCount] of a.JSC$8321__stacks) {
      a = stack;
      let count = rawCount;
      if (!mostFrequent || maxCount < count) {
        var mostFrequent = [a, count];
        maxCount = count;
      }
    }
    return mostFrequent;
  }
}
function _deliver(emitter, listener, value) {
  if (listener)
    if ((emitter = emitter.JSC$8336__options?.onListenerError || onUnexpectedError))
      try {
        listener.value(value);
      } catch (error) {
        emitter(error);
      }
    else listener.value(value);
}
function _deliverQueue(emitter, JSC$8336__deliveryQueue) {
  for (
    var _listeners = JSC$8336__deliveryQueue.current._listeners;
    JSC$8336__deliveryQueue.i < JSC$8336__deliveryQueue.end;
  )
    _deliver(emitter, _listeners[JSC$8336__deliveryQueue.i++], JSC$8336__deliveryQueue.value);
  JSC$8336__deliveryQueue.reset();
}
function addToDisposables(disposable, disposables) {
  if (disposables instanceof DisposableStore) {
    disposables.add(disposable);
  } else {
    if (Array.isArray(disposables)) {
      disposables.push(disposable);
    }
  }
}
function compareSubstring2(
  strA,
  strB,
  aStart = 0,
  length = strA.length,
  bStart = 0,
  bEnd = strB.length
) {
  for (; aStart < length && bStart < bEnd; aStart++, bStart++) {
    let codeA = strA.charCodeAt(aStart),
      codeB = strB.charCodeAt(bStart);
    if (codeA < codeB) return -1;
    if (codeA > codeB) return 1;
  }
  strA = length - aStart;
  bStart = bEnd - bStart;
  return strA < bStart ? -1 : strA > bStart ? 1 : 0;
}
export function compareSubstringIgnoreCase2(
  strA,
  strB,
  aStart = 0,
  length = strA.length,
  bStart = 0,
  bEnd = strB.length
) {
  for (; aStart < length && bStart < bEnd; aStart++, bStart++) {
    var codeA = strA.charCodeAt(aStart);
    let codeB = strB.charCodeAt(bStart);
    if (codeA === codeB) continue;
    if (codeA >= 128 || codeB >= 128)
      return compareSubstring2(
        strA.toLowerCase(),
        strB.toLowerCase(),
        aStart,
        length,
        bStart,
        bEnd
      );
    if (codeA >= 97 && codeA <= 122) {
      codeA -= 32;
    }
    if (codeB >= 97 && codeB <= 122) {
      codeB -= 32;
    }
    codeA -= codeB;
    if (codeA !== 0) return codeA;
  }
  strA = length - aStart;
  bStart = bEnd - bStart;
  return strA < bStart ? -1 : strA > bStart ? 1 : 0;
}
export function startsWithIgnoreCase2(str, prefix) {
  var length = prefix.length;
  return length <= str.length && compareSubstringIgnoreCase2(str, prefix, 0, length) === 0;
}
function nextCodePoint(iterator) {
  a: {
    var str = iterator._str,
      _len = iterator._len,
      _offset = iterator._offset;
    var codePoint = str.charCodeAt(_offset);
    if (
      55296 <= codePoint &&
      codePoint <= 56319 &&
      _offset + 1 < _len &&
      ((str = str.charCodeAt(_offset + 1)), 56320 <= str && str <= 57343)
    ) {
      codePoint = ((codePoint - 55296) << 10) + (str - 56320) + 65536;
      break a;
    }
  }
  iterator._offset += codePoint >= 65536 ? 2 : 1;
  return codePoint;
}
export function getFirstGraphemeLength(str) {
  var iterator = new GraphemeIterator(str);
  graphemeBreakRawData ||= new GraphemeBreakTree();
  str = graphemeBreakRawData;
  iterator = iterator.JSC$8360__iterator;
  for (
    var offset = iterator.offset,
      prevBreakProperty = getBreakProperty(str, nextCodePoint(iterator));
    !iterator.eol();
  ) {
    let offset = iterator.offset,
      breakProperty = getBreakProperty(str, nextCodePoint(iterator));
    if (breakBetweenGraphemeBreakType(prevBreakProperty, breakProperty)) {
      iterator._offset = offset;
      break;
    }
    prevBreakProperty = breakProperty;
  }
  return iterator.offset - offset;
}
function breakBetweenGraphemeBreakType(prevBreakProperty, breakProperty) {
  if (prevBreakProperty === GRAPHEME_BREAK_OTHER)
    return breakProperty !== GRAPHEME_BREAK_EXTEND && breakProperty !== GRAPHEME_BREAK_SPACING_MARK;
  if (prevBreakProperty === 2 && breakProperty === 3) return false;
  if (
    prevBreakProperty === GRAPHEME_BREAK_CONTROL ||
    prevBreakProperty === 2 ||
    prevBreakProperty === 3 ||
    breakProperty === GRAPHEME_BREAK_CONTROL ||
    breakProperty === 2 ||
    breakProperty === 3
  )
    return true;
  if (
    prevBreakProperty === 8 &&
    (breakProperty === 8 || breakProperty === 9 || breakProperty === 11 || breakProperty === 12)
  )
    return false;
  if (prevBreakProperty === 11 || prevBreakProperty === 9)
    if (breakProperty === 9 || breakProperty === 10) return false;
  return !(
    ((prevBreakProperty === 12 || prevBreakProperty === 10) && breakProperty === 10) ||
    breakProperty === GRAPHEME_BREAK_EXTEND ||
    breakProperty === 13 ||
    breakProperty === GRAPHEME_BREAK_SPACING_MARK ||
    prevBreakProperty === GRAPHEME_BREAK_PREPEND ||
    (prevBreakProperty === 13 && breakProperty === GRAPHEME_BREAK_EXTENDED_PICTOGRAPHIC) ||
    (prevBreakProperty === GRAPHEME_BREAK_REGIONAL_INDICATOR &&
      breakProperty === GRAPHEME_BREAK_REGIONAL_INDICATOR)
  );
}
function getBreakProperty(tree, codePoint) {
  if (codePoint < 32) return codePoint === 10 ? 3 : codePoint === 13 ? 2 : GRAPHEME_BREAK_CONTROL;
  if (codePoint < 127) return GRAPHEME_BREAK_OTHER;
  tree = tree._data;
  for (var nodeCount = tree.length / 3, index = 1; index <= nodeCount;)
    if (codePoint < tree[3 * index]) index *= 2;
    else if (codePoint > tree[3 * index + 1]) index = 2 * index + 1;
    else return tree[3 * index + 2];
  return GRAPHEME_BREAK_OTHER;
}
function isPathSeparator2(code) {
  return code === 47 || code === 92;
}
function getRoot2(path) {
  var separator = posix3.sep;
  if (!path) return "";
  var length = path.length,
    d = path.charCodeAt(0);
  if (isPathSeparator2(d)) {
    if (isPathSeparator2(path.charCodeAt(1)) && !isPathSeparator2(path.charCodeAt(2))) {
      let startIndex = (d = 3);
      for (; d < length && !isPathSeparator2(path.charCodeAt(d)); d++);
      if (startIndex !== d && !isPathSeparator2(path.charCodeAt(d + 1)))
        for (d += 1; d < length; d++)
          if (isPathSeparator2(path.charCodeAt(d)))
            return path.slice(0, d + 1).replace(/[\\/]/g, separator);
    }
    return separator;
  }
  if (((d >= 65 && d <= 90) || (d >= 97 && d <= 122)) && path.charCodeAt(1) === 58)
    return isPathSeparator2(path.charCodeAt(2)) ? path.slice(0, 2) + separator : path.slice(0, 2);
  separator = path.indexOf("://");
  if (separator !== -1)
    for (separator += 3; separator < length; separator++)
      if (isPathSeparator2(path.charCodeAt(separator))) return path.slice(0, separator + 1);
  return "";
}
function isEqualOrParent3(base, parentCandidate, ignoreCase, separator = sep) {
  if (base === parentCandidate) return true;
  if (!base || !parentCandidate || parentCandidate.length > base.length) return false;
  if (ignoreCase) {
    if (!startsWithIgnoreCase2(base, parentCandidate)) return false;
    if (parentCandidate.length === base.length) return true;
    ignoreCase = parentCandidate.length;
    if (parentCandidate.charAt(parentCandidate.length - 1) === separator) {
      ignoreCase--;
    }
    return base.charAt(ignoreCase) === separator;
  }
  if (parentCandidate.charAt(parentCandidate.length - 1) !== separator) {
    parentCandidate += separator;
  }
  return base.indexOf(parentCandidate) === 0;
}
export function parseUri2(uriString) {
  return (uriString = _uriRegexp2.exec(uriString))
    ? new _URI(
        uriString[2] || "",
        percentDecode2(uriString[4] || ""),
        percentDecode2(uriString[5] || ""),
        percentDecode2(uriString[7] || ""),
        percentDecode2(uriString[9] || ""),
        false
      )
    : new _URI("", "", "", "", "");
}
export function uriFromFilePath(path) {
  var authority = "";
  if (isWindows3) {
    path = path.replace(/\\/g, "/");
  }
  if (path[0] === "/" && path[1] === "/") {
    let slashIndex = path.indexOf("/", 2);
    if (slashIndex === -1) {
      authority = path.substring(2);
      path = "/";
    } else {
      authority = path.substring(2, slashIndex);
      path = path.substring(slashIndex) || "/";
    }
  }
  return new _URI("file", authority, path, "", "");
}
export function uriFrom(components) {
  return new _URI(
    components.scheme,
    components.authority,
    components.path,
    components.query,
    components.fragment,
    undefined
  );
}
export function joinPath(uri, ...path) {
  if (!uri.path) throw Error("[UriError]: cannot call joinPath on URI without path");
  path =
    isWindows3 && uri.scheme === "file"
      ? uriFromFilePath(win323.join(uriToFsPath3(uri, true), ...path)).path
      : posix3.join(uri.path, ...path);
  return uri.with({
    path: path,
  });
}
function encodeURIComponentFast2(fragment, isPath, isAuthority) {
  var res = undefined,
    nativeEncodePos = -1;
  for (let pos = 0; pos < fragment.length; pos++) {
    var code = fragment.charCodeAt(pos);
    if (
      (code >= 97 && code <= 122) ||
      (code >= 65 && code <= 90) ||
      (code >= 48 && code <= 57) ||
      code === 45 ||
      code === 46 ||
      code === 95 ||
      code === 126 ||
      (isPath && code === 47) ||
      (isAuthority && code === 91) ||
      (isAuthority && code === 93) ||
      (isAuthority && code === 58)
    ) {
      if (nativeEncodePos !== -1) {
        res += encodeURIComponent(fragment.substring(nativeEncodePos, pos));
        nativeEncodePos = -1;
      }
      if (res !== undefined) {
        res += fragment.charAt(pos);
      }
    } else {
      if (res === undefined) {
        res = fragment.substr(0, pos);
      }
      code = uriEncodeTable[code];
      if (code !== undefined) {
        if (nativeEncodePos !== -1) {
          res += encodeURIComponent(fragment.substring(nativeEncodePos, pos));
          nativeEncodePos = -1;
        }
        res += code;
      } else {
        if (nativeEncodePos === -1) {
          nativeEncodePos = pos;
        }
      }
    }
  }
  if (nativeEncodePos !== -1) {
    res += encodeURIComponent(fragment.substring(nativeEncodePos));
  }
  return res !== undefined ? res : fragment;
}
function encodeURIComponentMinimal2(path) {
  var res = undefined;
  for (let pos = 0; pos < path.length; pos++) {
    let code = path.charCodeAt(pos);
    if (code === 35 || code === 63) {
      if (res === undefined) {
        res = path.substr(0, pos);
      }
      res += uriEncodeTable[code];
    } else {
      if (res !== undefined) {
        res += path[pos];
      }
    }
  }
  return res !== undefined ? res : path;
}
function uriToFsPath3(uri, keepDriveLetterCasing) {
  uri =
    uri.authority && uri.path.length > 1 && uri.scheme === "file"
      ? `//${uri.authority}${uri.path}`
      : uri.path.charCodeAt(0) === 47 &&
          ((uri.path.charCodeAt(1) >= 65 && uri.path.charCodeAt(1) <= 90) ||
            (uri.path.charCodeAt(1) >= 97 && uri.path.charCodeAt(1) <= 122)) &&
          uri.path.charCodeAt(2) === 58
        ? keepDriveLetterCasing
          ? uri.path.substr(1)
          : uri.path[1].toLowerCase() + uri.path.substr(2)
        : uri.path;
  if (isWindows3) {
    uri = uri.replace(/\//g, "\\");
  }
  return uri;
}
function _asFormatted2(uri, skipEncoding) {
  var encoder = skipEncoding ? encodeURIComponentMinimal2 : encodeURIComponentFast2,
    res = "",
    { scheme: scheme, authority: authority, path: path, query: query, fragment: fragment } = uri;
  if (scheme) {
    res = res + scheme + ":";
  }
  if (authority || scheme === "file") res += "//";
  if (authority) {
    uri = authority.indexOf("@");
    if (uri !== -1) {
      let userinfo = authority.substr(0, uri);
      authority = authority.substr(uri + 1);
      uri = userinfo.lastIndexOf(":");
      if (uri === -1) {
        res += encoder(userinfo, false, false);
      } else {
        res += encoder(userinfo.substr(0, uri), false, false);
        res = res + ":" + encoder(userinfo.substr(uri + 1), false, true);
      }
      res += "@";
    }
    authority = authority.toLowerCase();
    uri = authority.lastIndexOf(":");
    if (uri === -1) {
      res += encoder(authority, false, true);
    } else {
      res += encoder(authority.substr(0, uri), false, true);
      res += authority.substr(uri);
    }
  }
  if (path) {
    if (path.length >= 3 && path.charCodeAt(0) === 47 && path.charCodeAt(2) === 58) {
      uri = path.charCodeAt(1);
      if (uri >= 65 && uri <= 90) {
        path = `/${String.fromCharCode(uri + 32)}:${path.substr(3)}`;
      }
    } else {
      if (path.length >= 2 && path.charCodeAt(1) === 58) {
        uri = path.charCodeAt(0);
        if (uri >= 65 && uri <= 90) {
          path = `${String.fromCharCode(uri + 32)}:${path.substr(2)}`;
        }
      }
    }
    res += encoder(path, true, false);
  }
  if (query) {
    res = res + "?" + encoder(query, false, false);
  }
  if (fragment) {
    res = res + "#" + (skipEncoding ? fragment : encodeURIComponentFast2(fragment, false, false));
  }
  return res;
}
function decodeURIComponentGraceful2(str) {
  try {
    return decodeURIComponent(str);
  } catch {
    return str.length > 3 ? str.substr(0, 3) + decodeURIComponentGraceful2(str.substr(3)) : str;
  }
}
function percentDecode2(str) {
  return str.match(percentEncodedRegex)
    ? str.replace(percentEncodedRegex, (match) => decodeURIComponentGraceful2(match))
    : str;
}
export function extractTextFileContents(fileContents) {
  return fileContents?.type === "exists" && fileContents.data.kind === "text"
    ? fileContents.data.contents
    : null;
}
export function getFileContentsError(fileContents) {
  if (fileContents?.type === "error")
    return fileContents.vmNotRunning ? "This chat's environment is paused" : fileContents.error;
}
function getLowercaseFileExtension(filePath) {
  var dotIndex = filePath.lastIndexOf(".");
  return dotIndex === -1 || filePath.lastIndexOf("/") > dotIndex
    ? ""
    : filePath.slice(dotIndex).toLowerCase();
}
function isBinaryFileExtension(filePath) {
  return (filePath = getLowercaseFileExtension(filePath))
    ? filePath in MEDIA_MIME_TYPES || BINARY_FILE_EXTENSIONS.has(filePath)
    : false;
}
function hasNullByte(content) {
  var limit = Math.min(content.length, 8e3);
  for (let c = 0; c < limit; c++) if (content[c] === 0) return true;
  return false;
}
function getMediaMimeType(filePath) {
  filePath = getLowercaseFileExtension(filePath);
  return MEDIA_MIME_TYPES[filePath] ?? "application/octet-stream";
}
function createBlobObjectUrl(content, type) {
  content = new Blob([content.slice()], {
    type: type,
  });
  return unwrapUrl(objectUrlFromSafeSource(content));
}
function formatFileReadError(error) {
  return error instanceof FileSystemError && error.code === "VmNotRunning"
    ? {
        type: "error",
        error: formatErrorMessage(error),
        vmNotRunning: true,
      }
    : {
        type: "error",
        error: formatErrorMessage(error),
      };
}
async function loadFileContents(uri, fileSystemProvider, options) {
  let statResult,
    isAudioVideo = AUDIO_VIDEO_EXT_REGEX.test(uri.path.split("#")[0].split("?")[0]),
    maxBytes = isAudioVideo ? 209715200 : 20971520;
  try {
    statResult = await fileSystemProvider.stat(uri.toString(), {
      ...options,
      maxContentBytes: isAudioVideo ? 0 : 20971520,
    });
  } catch (error) {
    if (error instanceof FileSystemError && error.code === "EntryNotFound")
      return {
        type: "deleted",
      };
    console.error(`Failed to stat file ${uri.toString()}:`, error);
    return formatFileReadError(error);
  }
  if (statResult && statResult.type === 2)
    return {
      type: "directory",
    };
  try {
    if (statResult && statResult.size > maxBytes)
      return {
        type: "error",
        error: `File exceeds the ${maxBytes / 1048576}MB display limit (${Math.ceil(statResult.size / 1048576)}MB), so it can't be opened or downloaded here.`,
      };
    let content =
        statResult?.content ?? (await fileSystemProvider.readFile(uri.toString(), options)),
      data;
    if (content) {
      if (isBinaryFileExtension(uri.path) || (content != null && hasNullByte(content))) {
        data = {
          kind: "binary",
          blobUrl: createBlobObjectUrl(content, getMediaMimeType(uri.path)),
        };
      } else {
        data = {
          kind: "text",
          contents: new TextDecoder("utf-8").decode(content),
        };
      }
    } else {
      data = {
        kind: "text",
        contents: "",
      };
    }
    return statResult?.mtime
      ? {
          type: "exists",
          data: data,
          version: {
            mtime: statResult.mtime,
            size: statResult.size,
          },
        }
      : {
          type: "exists",
          data: data,
        };
  } catch (error) {
    undefined;
    return formatFileReadError(error);
  }
}
export function getBinaryFileBlobUrl(fileContents) {
  return fileContents?.type === "exists" && fileContents.data.kind === "binary"
    ? fileContents.data.blobUrl
    : null;
}
async function isFileContentsCacheFresh(
  { uri: uri, fileSystemProvider: fileSystemProvider, conversationId: conversationId },
  data
) {
  if (data?.type === "directory") return true;
  if (data?.type !== "exists" || !data.version) return false;
  try {
    let statResult = await fileSystemProvider.stat(stripUriFragment(uri), {
      conversationId: conversationId,
    });
    return (
      statResult.type !== 2 &&
      statResult.mtime === data.version.mtime &&
      statResult.size === data.version.size
    );
  } catch {
    undefined;
    return false;
  }
}
function watchFileContentsChanges(
  { uri: uri, fileSystemProvider: fileSystemProvider, conversationId: conversationId },
  watchFile,
  onChange,
  onReady
) {
  var disposableStore = new DisposableStore(),
    targetUri = parseUri(uri).with({
      fragment: null,
    });
  uri = watchFile ? targetUri : dirname(targetUri);
  disposableStore.add(
    fileSystemProvider.watch(uri.toString(), {
      excludes: [],
      conversationId: conversationId,
      onReady: onReady,
    })
  );
  disposableStore.add(
    fileSystemProvider.onDidChangeFile((events) => {
      if (
        events.some(
          (item) =>
            matchesConversationId(item, conversationId) && areUrisEqual(item.resource, targetUri)
        )
      ) {
        onChange();
      }
    })
  );
  return disposableStore;
}
export function watchDirectoryChanges(uri, fileSystemProvider, onChange, conversationId) {
  var disposableStore = new DisposableStore(),
    dirUri = parseUri(uri)
      .with({
        fragment: null,
      })
      .toString();
  disposableStore.add(
    fileSystemProvider.watch(dirUri, {
      excludes: [],
      conversationId: conversationId,
    })
  );
  disposableStore.add(
    fileSystemProvider.onDidChangeFile((events) => {
      if (
        events.some((item) => {
          if (!matchesConversationId(item, conversationId)) return false;
          item = parseUri(item.resource).with({
            fragment: null,
          });
          return (
            areUrisEqual(item.toString(), dirUri) || areUrisEqual(dirname(item).toString(), dirUri)
          );
        })
      ) {
        onChange();
      }
    })
  );
  return disposableStore;
}
/*
MIT License
Copyright (c) 2021 Sasha Koss and Lesha Koss https://kossnocorp.mit-
license.org
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
@param {number} required
@param {!IArguments} args
@return {void}
*/
function requiredArgs(required, args) {
  if (args.length < required)
    throw new TypeError(
      required +
        " argument" +
        (required > 1 ? "s" : "") +
        " required, but only " +
        args.length +
        " present"
    );
}
/*
MIT License
Copyright (c) 2021 Sasha Koss and Lesha Koss https://kossnocorp.mit-
license.org
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
@template T
@param {T} dirtyNumber
@return {?}
*/
function toInteger(dirtyNumber) {
  if (dirtyNumber === null || dirtyNumber === true || dirtyNumber === false) return NaN;
  dirtyNumber = Number(dirtyNumber);
  return isNaN(dirtyNumber)
    ? dirtyNumber
    : dirtyNumber < 0
      ? Math.ceil(dirtyNumber)
      : Math.floor(dirtyNumber);
}
/*
MIT License
Copyright (c) 2021 Sasha Koss and Lesha Koss https://kossnocorp.mit-
license.org
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
function toDate(input) {
  requiredArgs(1, arguments);
  var typeTag = Object.prototype.toString.call(input);
  if (input instanceof Date || (typeof input === "object" && typeTag === "[object Date]"))
    return new Date(input.getTime());
  if (typeof input === "number" || typeTag === "[object Number]") return new Date(input);
  if (!(
    (typeof input !== "string" && typeTag !== "[object String]") ||
    typeof console === "undefined"
  )) {
    console.warn(
      "Starting with v2.0.0-beta.1 date-fns doesn't accept strings as date arguments. Please use `parseISO` to parse strings. See: https://github.com/date-fns/date-fns/blob/master/docs/upgradeGuide.md#string-arguments"
    );
    console.warn(Error().stack);
  }
  return new Date(NaN);
}
function getTimezoneOffsetInMilliseconds(targetDate) {
  var date = new Date(
    Date.UTC(
      targetDate.getFullYear(),
      targetDate.getMonth(),
      targetDate.getDate(),
      targetDate.getHours(),
      targetDate.getMinutes(),
      targetDate.getSeconds(),
      targetDate.getMilliseconds()
    )
  );
  date.setUTCFullYear(targetDate.getFullYear());
  return targetDate.getTime() - date.getTime();
}
function startOfDay(dirtyDate) {
  requiredArgs(1, arguments);
  var date = toDate(dirtyDate);
  date.setHours(0, 0, 0, 0);
  return date;
}
export function differenceInCalendarDays(date2, date) {
  requiredArgs(2, arguments);
  var startOfDayLeft = startOfDay(date2),
    startOfDayRight = startOfDay(date);
  startOfDayLeft = startOfDayLeft.getTime() - getTimezoneOffsetInMilliseconds(startOfDayLeft);
  startOfDayRight = startOfDayRight.getTime() - getTimezoneOffsetInMilliseconds(startOfDayRight);
  return Math.round((startOfDayLeft - startOfDayRight) / 864e5);
}
function compareAsc(dirtyDateLeft, dirtyDateRight) {
  requiredArgs(2, arguments);
  var dateLeft = toDate(dirtyDateLeft),
    dateRight = toDate(dirtyDateRight);
  dateLeft = dateLeft.getTime() - dateRight.getTime();
  return dateLeft < 0 ? -1 : dateLeft > 0 ? 1 : dateLeft;
}
export function isSameDay(date, dateRight) {
  requiredArgs(2, arguments);
  var startOfDayLeft = startOfDay(date),
    startOfDayRight = startOfDay(dateRight);
  return startOfDayLeft.getTime() === startOfDayRight.getTime();
}
function differenceInMilliseconds(date, dateRight) {
  requiredArgs(2, arguments);
  return toDate(date).getTime() - toDate(dateRight).getTime();
}
export function differenceInMinutes(date, dateRight, options) {
  requiredArgs(2, arguments);
  var diff = differenceInMilliseconds(date, dateRight) / 6e4,
    roundingMethod = options?.roundingMethod;
  return (roundingMethod ? roundingMethodMap[roundingMethod] : roundingMethodMap.trunc)(diff);
}
function buildFormatLongFn(args) {
  return (options = {}) =>
    args.formats[options.width ? String(options.width) : args.defaultWidth] ||
    args.formats[args.defaultWidth];
}
function buildLocalizeFn(args) {
  return (dirtyIndex, options) => {
    if (
      (options?.context ? String(options.context) : "standalone") === "formatting" &&
      args.formattingValues
    ) {
      var defaultWidth = args.defaultFormattingWidth || args.defaultWidth;
      options =
        args.formattingValues[options?.width ? String(options.width) : defaultWidth] ||
        args.formattingValues[defaultWidth];
    } else {
      defaultWidth = args.defaultWidth;
      options =
        args.values[options?.width ? String(options.width) : args.defaultWidth] ||
        args.values[defaultWidth];
    }
    return options[args.argumentCallback ? args.argumentCallback(dirtyIndex) : dirtyIndex];
  };
}
function buildMatchFn(args) {
  return (rest, options = {}) => {
    var value = options.width,
      matchResult = rest.match(
        (value && args.matchPatterns[value]) || args.matchPatterns[args.defaultMatchWidth]
      );
    if (!matchResult) return null;
    var matchedString = matchResult[0];
    value = (value && args.parsePatterns[value]) || args.parsePatterns[args.defaultParseWidth];
    value = Array.isArray(value)
      ? findIndex(value, (pattern) => pattern.test(matchedString))
      : findKey(value, (patternRegex) => patternRegex.test(matchedString));
    value = args.valueCallback ? args.valueCallback(value) : value;
    value = options.valueCallback ? options.valueCallback(value) : value;
    rest = rest.slice(matchedString.length);
    return {
      value: value,
      rest: rest,
    };
  };
}
function findKey(value, predicate) {
  for (let key in value) if (value.hasOwnProperty(key) && predicate(value[key])) return key;
}
function findIndex(value, predicate) {
  for (let c = 0; c < value.length; c++) if (predicate(value[c])) return c;
}
function startOfUTCISOWeek(dirtyDate) {
  requiredArgs(1, arguments);
  var date = toDate(dirtyDate),
    uTCDay = date.getUTCDay();
  date.setUTCDate(date.getUTCDate() - ((uTCDay < 1 ? 7 : 0) + uTCDay - 1));
  date.setUTCHours(0, 0, 0, 0);
  return date;
}
function getUTCISOWeekYear(dirtyDate) {
  requiredArgs(1, arguments);
  var date = toDate(dirtyDate),
    uTCFullYear = date.getUTCFullYear(),
    fourthOfJanuaryOfNextYear = new Date(0);
  fourthOfJanuaryOfNextYear.setUTCFullYear(uTCFullYear + 1, 0, 4);
  fourthOfJanuaryOfNextYear.setUTCHours(0, 0, 0, 0);
  fourthOfJanuaryOfNextYear = startOfUTCISOWeek(fourthOfJanuaryOfNextYear);
  var fourthOfJanuaryOfThisYear = new Date(0);
  fourthOfJanuaryOfThisYear.setUTCFullYear(uTCFullYear, 0, 4);
  fourthOfJanuaryOfThisYear.setUTCHours(0, 0, 0, 0);
  fourthOfJanuaryOfThisYear = startOfUTCISOWeek(fourthOfJanuaryOfThisYear);
  return date.getTime() >= fourthOfJanuaryOfNextYear.getTime()
    ? uTCFullYear + 1
    : date.getTime() >= fourthOfJanuaryOfThisYear.getTime()
      ? uTCFullYear
      : uTCFullYear - 1;
}
function startOfUTCISOWeekYear(dirtyDate) {
  requiredArgs(1, arguments);
  var uTCISOWeekYear = getUTCISOWeekYear(dirtyDate),
    date = new Date(0);
  date.setUTCFullYear(uTCISOWeekYear, 0, 4);
  date.setUTCHours(0, 0, 0, 0);
  return startOfUTCISOWeek(date);
}
function getUTCISOWeek(dirtyDate) {
  requiredArgs(1, arguments);
  var date = toDate(dirtyDate);
  date = startOfUTCISOWeek(date).getTime() - startOfUTCISOWeekYear(date).getTime();
  return Math.round(date / 6048e5) + 1;
}
function startOfUTCWeek(dirtyDate, options) {
  requiredArgs(1, arguments);
  var weekStartsOn = toInteger(
    options?.weekStartsOn ??
      options?.locale?.options?.weekStartsOn ??
      defaultOptions.weekStartsOn ??
      defaultOptions.locale?.options?.weekStartsOn ??
      0
  );
  if (!(weekStartsOn >= 0 && weekStartsOn <= 6))
    throw new RangeError("weekStartsOn must be between 0 and 6 inclusively");
  var date = toDate(dirtyDate),
    uTCDay = date.getUTCDay();
  date.setUTCDate(date.getUTCDate() - ((uTCDay < weekStartsOn ? 7 : 0) + uTCDay - weekStartsOn));
  date.setUTCHours(0, 0, 0, 0);
  return date;
}
function getUTCWeekYear(dirtyDate, options) {
  requiredArgs(1, arguments);
  var targetDate = toDate(dirtyDate),
    uTCFullYear = targetDate.getUTCFullYear(),
    firstWeekContainsDate = toInteger(
      options?.firstWeekContainsDate ??
        options?.locale?.options?.firstWeekContainsDate ??
        defaultOptions.firstWeekContainsDate ??
        defaultOptions.locale?.options?.firstWeekContainsDate ??
        1
    );
  if (!(firstWeekContainsDate >= 1 && firstWeekContainsDate <= 7))
    throw new RangeError("firstWeekContainsDate must be between 1 and 7 inclusively");
  var firstWeekOfNextYear = new Date(0);
  firstWeekOfNextYear.setUTCFullYear(uTCFullYear + 1, 0, firstWeekContainsDate);
  firstWeekOfNextYear.setUTCHours(0, 0, 0, 0);
  firstWeekOfNextYear = startOfUTCWeek(firstWeekOfNextYear, options);
  var date = new Date(0);
  date.setUTCFullYear(uTCFullYear, 0, firstWeekContainsDate);
  date.setUTCHours(0, 0, 0, 0);
  firstWeekContainsDate = startOfUTCWeek(date, options);
  return targetDate.getTime() >= firstWeekOfNextYear.getTime()
    ? uTCFullYear + 1
    : targetDate.getTime() >= firstWeekContainsDate.getTime()
      ? uTCFullYear
      : uTCFullYear - 1;
}
function startOfUTCWeekYear(dirtyDate, options) {
  requiredArgs(1, arguments);
  var firstWeekContainsDate = toInteger(
      options?.firstWeekContainsDate ??
        options?.locale?.options?.firstWeekContainsDate ??
        defaultOptions.firstWeekContainsDate ??
        defaultOptions.locale?.options?.firstWeekContainsDate ??
        1
    ),
    uTCWeekYear = getUTCWeekYear(dirtyDate, options),
    date = new Date(0);
  date.setUTCFullYear(uTCWeekYear, 0, firstWeekContainsDate);
  date.setUTCHours(0, 0, 0, 0);
  return startOfUTCWeek(date, options);
}
function getUTCWeek(dirtyDate, options) {
  requiredArgs(1, arguments);
  var date = toDate(dirtyDate);
  date = startOfUTCWeek(date, options).getTime() - startOfUTCWeekYear(date, options).getTime();
  return Math.round(date / 6048e5) + 1;
}
/*
MIT License
Copyright (c) 2021 Sasha Koss and Lesha Koss https://kossnocorp.mit-
license.org
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
@template T, U
@param {T} target
@param {U} object
@return {?}
*/
function assign(target, source) {
  if (target == null)
    throw new TypeError("assign requires that input parameter not be null or undefined");
  for (let key in source) {
    if (Object.prototype.hasOwnProperty.call(source, key)) target[key] = source[key];
  }
  return target;
}
function formatDistanceStrict(dateLeft, dateRight, options) {
  requiredArgs(2, arguments);
  var locale = options?.locale ?? defaultOptions.locale ?? enUS;
  if (!locale.formatDistance)
    throw new RangeError("locale must contain localize.formatDistance property");
  var comparison = compareAsc(dateLeft, dateRight);
  if (isNaN(comparison)) throw new RangeError("Invalid time value");
  var localizeOptions = assign(assign({}, options), {
    addSuffix: !!options?.addSuffix,
    comparison: comparison,
  });
  if (comparison > 0) {
    var earlierDate = toDate(dateRight);
    var laterDate = toDate(dateLeft);
  } else {
    earlierDate = toDate(dateLeft);
    laterDate = toDate(dateRight);
  }
  comparison = String(options?.roundingMethod ?? "round");
  if (comparison === "floor") comparison = Math.floor;
  else if (comparison === "ceil") comparison = Math.ceil;
  else if (comparison === "round") comparison = Math.round;
  else throw new RangeError("roundingMethod must be 'floor', 'ceil' or 'round'");
  var diffMs = laterDate.getTime() - earlierDate.getTime(),
    rawMinutes = diffMs / 6e4;
  earlierDate =
    getTimezoneOffsetInMilliseconds(laterDate) - getTimezoneOffsetInMilliseconds(earlierDate);
  laterDate = (diffMs - earlierDate) / 6e4;
  earlierDate = options?.unit;
  var unit = earlierDate
    ? String(earlierDate)
    : rawMinutes < 1
      ? "second"
      : rawMinutes < 60
        ? "minute"
        : rawMinutes < 1440
          ? "hour"
          : laterDate < 43200
            ? "day"
            : laterDate < 525600
              ? "month"
              : "year";
  if (unit === "second") {
    comparison = comparison(diffMs / 1e3);
    return locale.formatDistance("xSeconds", comparison, localizeOptions);
  }
  if (unit === "minute") {
    comparison = comparison(rawMinutes);
    return locale.formatDistance("xMinutes", comparison, localizeOptions);
  }
  if (unit === "hour") {
    comparison = comparison(rawMinutes / 60);
    return locale.formatDistance("xHours", comparison, localizeOptions);
  }
  if (unit === "day") {
    comparison = comparison(laterDate / 1440);
    return locale.formatDistance("xDays", comparison, localizeOptions);
  }
  if (unit === "month") {
    comparison = comparison(laterDate / 43200);
    return comparison === 12 && earlierDate !== "month"
      ? locale.formatDistance("xYears", 1, localizeOptions)
      : locale.formatDistance("xMonths", comparison, localizeOptions);
  }
  if (unit === "year") {
    comparison = comparison(laterDate / 525600);
    return locale.formatDistance("xYears", comparison, localizeOptions);
  }
  throw new RangeError("unit must be 'second', 'minute', 'hour', 'day', 'month' or 'year'");
}
function formatDistanceToNowStrict(date, options) {
  requiredArgs(1, arguments);
  return formatDistanceStrict(date, Date.now(), options);
}
function mapValue(parseResult, mapFn) {
  return parseResult
    ? {
        value: mapFn(parseResult.value),
        rest: parseResult.rest,
      }
    : parseResult;
}
function parseNumericPattern(pattern, dateString) {
  return (pattern = dateString.match(pattern))
    ? {
        value: parseInt(pattern[0], 10),
        rest: dateString.slice(pattern[0].length),
      }
    : null;
}
function parseTimezonePattern(pattern, dateString) {
  return (pattern = dateString.match(pattern))
    ? pattern[0] === "Z"
      ? {
          value: 0,
          rest: dateString.slice(1),
        }
      : {
          value:
            (pattern[1] === "+" ? 1 : -1) *
            ((pattern[2] ? parseInt(pattern[2], 10) : 0) * 36e5 +
              (pattern[3] ? parseInt(pattern[3], 10) : 0) * 6e4 +
              (pattern[5] ? parseInt(pattern[5], 10) : 0) * 1e3),
          rest: dateString.slice(pattern[0].length),
        }
    : null;
}
function parseNDigits(length, dateString) {
  switch (length) {
    case 1:
      return parseNumericPattern(singleDigitPattern, dateString);
    case 2:
      return parseNumericPattern(twoDigitsPattern, dateString);
    case 3:
      return parseNumericPattern(threeDigitsPattern, dateString);
    case 4:
      return parseNumericPattern(fourDigitsPattern, dateString);
    default:
      return parseNumericPattern(new RegExp("^\\d{1," + length + "}"), dateString);
  }
}
function parseNDigitsSigned(digitLength, dateString) {
  switch (digitLength) {
    case 1:
      return parseNumericPattern(singleDigitSignedPattern, dateString);
    case 2:
      return parseNumericPattern(twoDigitsSignedPattern, dateString);
    case 3:
      return parseNumericPattern(threeDigitsSignedPattern, dateString);
    case 4:
      return parseNumericPattern(fourDigitsSignedPattern, dateString);
    default:
      return parseNumericPattern(new RegExp("^-?\\d{1," + digitLength + "}"), dateString);
  }
}
function dayPeriodToHours(dayPeriod) {
  switch (dayPeriod) {
    case "morning":
      return 4;
    case "evening":
      return 17;
    case "pm":
    case "noon":
    case "afternoon":
      return 12;
    default:
      return 0;
  }
}
function normalizeTwoDigitYear(year, currentYear) {
  var isPositiveYear = currentYear > 0;
  currentYear = isPositiveYear ? currentYear : 1 - currentYear;
  if (currentYear <= 50) {
    year = year || 100;
  } else {
    currentYear += 50;
    year = year + Math.floor(currentYear / 100) * 100 - (year >= currentYear % 100 ? 100 : 0);
  }
  return isPositiveYear ? year : 1 - year;
}
function isLeapYearIndex(year) {
  return year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
}
function setUTCDay(dateInput, dayOfWeek, options) {
  requiredArgs(2, arguments);
  var weekStartsOn = toInteger(
    options?.weekStartsOn ??
      options?.locale?.options?.weekStartsOn ??
      defaultOptions.weekStartsOn ??
      defaultOptions.locale?.options?.weekStartsOn ??
      0
  );
  if (!(weekStartsOn >= 0 && weekStartsOn <= 6))
    throw new RangeError("weekStartsOn must be between 0 and 6 inclusively");
  var date = toDate(dateInput),
    day = toInteger(dayOfWeek);
  date.setUTCDate(
    date.getUTCDate() + ((((day % 7) + 7) % 7 < weekStartsOn ? 7 : 0) + day - date.getUTCDay())
  );
  return date;
}
function setUTCISODay(dateInput, isoDayInput) {
  requiredArgs(2, arguments);
  var isoDay = toInteger(isoDayInput);
  if (isoDay % 7 === 0) {
    isoDay -= 7;
  }
  var date = toDate(dateInput);
  date.setUTCDate(
    date.getUTCDate() + ((((isoDay % 7) + 7) % 7 < 1 ? 7 : 0) + isoDay - date.getUTCDay())
  );
  return date;
}
function setUTCISOWeek(dateInput, isoWeekInput) {
  requiredArgs(2, arguments);
  var date = toDate(dateInput),
    isoWeek = toInteger(isoWeekInput);
  isoWeek = getUTCISOWeek(date) - isoWeek;
  date.setUTCDate(date.getUTCDate() - isoWeek * 7);
  return date;
}
function setUTCWeek(dateInput, weekInput, options) {
  requiredArgs(2, arguments);
  var date = toDate(dateInput),
    week = toInteger(weekInput);
  week = getUTCWeek(date, options) - week;
  date.setUTCDate(date.getUTCDate() - week * 7);
  return date;
}
function isToday(date) {
  requiredArgs(1, arguments);
  return isSameDay(date, Date.now());
}
function patchRtkqSubscriptionActions(...apis) {
  for (let api of apis)
    if (api?.internalActions?.internal_getRTKQSubscriptions) {
      let internal_getRTKQSubscriptions = api.internalActions.internal_getRTKQSubscriptions;
      api.internalActions.internal_getRTKQSubscriptions = function (...args) {
        return (
          internal_getRTKQSubscriptions(...args) || {
            type: `${api.reducerPath}/subscriptions/internal_getRTKQSubscriptions`,
          }
        );
      };
      Object.assign(
        api.internalActions.internal_getRTKQSubscriptions,
        internal_getRTKQSubscriptions
      );
    }
}
export function getGoogleChatLinkKey(
  spaceId,
  threadId = "",
  messageId = "",
  includeContent = false
) {
  return `${spaceId}\x00${threadId}\x00${messageId}\x00${includeContent ? "1" : "0"}`;
}
function parseGoogleChatLinkKey(linkKey) {
  var [spaceId = "", threadId = "", messageId = ""] = linkKey.split("\x00");
  return {
    spaceId: spaceId,
    threadId: threadId,
    messageId: messageId,
  };
}
function getGoogleChatLinkBatchLoader(fetchGoogleChatLinks, includeContent) {
  var loadersByFetch = includeContent
      ? gchatLinkLoadersWithContent
      : gchatLinkLoadersWithoutContent,
    loader = loadersByFetch.get(fetchGoogleChatLinks);
  if (!loader) {
    let buildUnsupportedMap = (targetKeys) =>
      new Map(targetKeys.map((item) => [item, "unsupported"]));
    loader = createBatchLoader(
      async (batchKeys) => {
        if (weakSet4.has(fetchGoogleChatLinks)) return buildUnsupportedMap(batchKeys);
        try {
          let response = await fetchGoogleChatLinks({
            targets: batchKeys.map(parseGoogleChatLinkKey),
            includeContent: includeContent,
          });
          return new Map(
            response.infos.map((info) => [
              getGoogleChatLinkKey(info.spaceId, info.threadId, info.messageId, includeContent),
              {
                spaceId: info.spaceId,
                threadId: info.threadId,
                messageId: info.messageId,
                linkKind: GOOGLE_CHAT_LINK_KIND_MAP[info.linkKind] ?? "unknown",
                spaceType: GOOGLE_CHAT_SPACE_TYPE_MAP[info.spaceType] ?? "unknown",
                displayName: info.displayName,
                memberCount: info.memberCount,
                description: info.description,
                singleUserBotDm: info.singleUserBotDm,
                senderName: info.senderName,
                createTimeMs: timestampToMillis(info.createTime),
                messageText: info.messageText,
                attachmentNames: [...info.attachmentNames],
              },
            ])
          );
        } catch (error) {
          if (error instanceof ConnectError && error.code === 12) {
            weakSet4.add(fetchGoogleChatLinks);
            return buildUnsupportedMap(batchKeys);
          }
          throw error;
        }
      },
      {
        maxBatchSize: 25,
      }
    );
    loadersByFetch.set(fetchGoogleChatLinks, loader);
  }
  return loader;
}
export function loadGoogleChatLinkInfo(fetchGoogleChatLinks, linkTarget, includeContent = false) {
  return linkTarget.spaceId
    ? weakSet4.has(fetchGoogleChatLinks)
      ? Promise.resolve("unsupported")
      : getGoogleChatLinkBatchLoader(
          fetchGoogleChatLinks,
          includeContent
        )(
          getGoogleChatLinkKey(
            linkTarget.spaceId,
            linkTarget.threadId,
            linkTarget.messageId,
            includeContent
          )
        )
    : Promise.resolve(null);
}
function mapGerritReviewState(reviewState) {
  switch (reviewState) {
    case 4:
      return "merged";
    case 5:
      return "abandoned";
    case 3:
      return "approved";
    case 2:
      return "in_review";
    case 1:
      return "pending";
    default:
      return "unknown";
  }
}
export function getGerritChangeKey(host, changeNumber) {
  return `${host.toLowerCase()}:${changeNumber}`;
}
function getGerritChangeBatchLoader(fetchGerritStatuses) {
  var loader = gerritBatchLoadersByFetch.get(fetchGerritStatuses);
  if (!loader) {
    loader = createBatchLoader(
      async (batchKeys) => {
        let changes = batchKeys.map((item) => {
            var colonIndex = item.lastIndexOf(":");
            item = {
              host: item.slice(0, colonIndex),
              changeNumber: Number(item.slice(colonIndex + 1)),
            };
            var { host: host, changeNumber: changeNumber } = item;
            return {
              host: host,
              changeNumber: BigInt(changeNumber),
            };
          }),
          response = await fetchGerritStatuses({
            changes: changes,
            includeContent: true,
          });
        return new Map(
          response.statuses.map((statuse) => [
            getGerritChangeKey(statuse.host, Number(statuse.changeNumber)),
            {
              title: statuse.title,
              reviewState: mapGerritReviewState(statuse.reviewState),
              codeReviewScore: statuse.codeReviewScore,
              unresolvedCommentCount: statuse.unresolvedCommentCount,
              description: statuse.description,
              project: statuse.project,
              branch: statuse.branch,
              ownerName: statuse.ownerName,
            },
          ])
        );
      },
      {
        maxBatchSize: 25,
      }
    );
    gerritBatchLoadersByFetch.set(fetchGerritStatuses, loader);
  }
  return loader;
}
export function isGitHubAuthRequired(prStatus) {
  return (
    !!prStatus?.unavailableMessage &&
    prStatus.hostname === "github.com" &&
    (prStatus.remedy === "run_gh_auth_login" || prStatus.remedy === "connect_github_plugin")
  );
}
function trackGitHubPrAuthResolution(pullRequestKey, prevStatus, nextStatus) {
  if (isGitHubAuthRequired(nextStatus)) {
    authRequiredPrKeys.add(pullRequestKey);
  } else {
    pullRequestKey = authRequiredPrKeys.delete(pullRequestKey) || isGitHubAuthRequired(prevStatus);
    if (__S.dD && pullRequestKey && nextStatus && !nextStatus.unavailableMessage) {
      nextStatus = __S.dD.atMs;
      pullRequestKey = __S.dD.onSuccess;
      __S.dD = undefined;
      if (Date.now() - nextStatus <= 6e5) {
        pullRequestKey();
      }
    }
  }
}
function mapGitHubErrorRemedy(remedy) {
  switch (remedy) {
    case 1:
      return "run_gh_auth_login";
    case 2:
      return "fix_gh_token";
    case 3:
      return "connect_github_plugin";
    case 4:
      return "grant_app_repo_access";
  }
}
function formatGitHubErrorRemedy(remedy) {
  switch (remedy) {
    case "run_gh_auth_login":
      return "Connect GitHub: run `gh auth login` in a terminal";
    case "fix_gh_token":
      return "GitHub rejected `GH_TOKEN`. Update or unset it, then restart the app.";
    case "connect_github_plugin":
      return "Connect GitHub with the GitHub plugin";
    case "grant_app_repo_access":
      return "Repository not accessible: grant the GitHub app access to this repository";
  }
}
function mapGitHubPrReviewState(state) {
  switch (state) {
    case 1:
      return "open";
    case 2:
      return "draft";
    case 3:
      return "merged";
    case 4:
      return "closed";
    default:
      return "unknown";
  }
}
export function parseGitHubPrRef(ref) {
  if (ref && ref.host && ref.owner && ref.repo && !(ref.number <= 0))
    return parseGitHubPrUrl(`https://${ref.host}/${ref.owner}/${ref.repo}/pull/${ref.number}`);
}
function formatGitHubPrError(error) {
  var remedy = mapGitHubErrorRemedy(error.remedy);
  if (remedy !== undefined) return formatGitHubErrorRemedy(remedy);
  remedy = error.message.trim();
  switch (error.code) {
    case 1:
    case 2:
      return remedy || "Authentication required for this GitHub host.";
    case 3:
      return remedy || "No access to this PR";
    case 4:
      return "GitHub API rate limit exceeded. Try again shortly.";
    default:
      return remedy || "PR details unavailable";
  }
}
export function isGitHubAuthError(prError) {
  return prError.remedy !== undefined
    ? prError.remedy === "run_gh_auth_login" || prError.remedy === "connect_github_plugin"
    : prError.code === 1;
}
export function normalizeGitHubPrStatus(rawStatus) {
  var parsedPr = rawStatus.url.trim();
  parsedPr = parsedPr !== "" ? parseGitHubPrUrl(parsedPr) : parseGitHubPrRef(rawStatus.ref);
  if (!parsedPr) return null;
  var prError = rawStatus.error;
  return !prError || (prError.code === 0 && prError.remedy === 0 && prError.message.trim() === "")
    ? {
        prNumber: parsedPr.prNumber,
        owner: parsedPr.owner,
        repo: parsedPr.repo,
        hostname: parsedPr.hostname,
        title: rawStatus.title,
        reviewState: mapGitHubPrReviewState(rawStatus.state),
        url: parsedPr.canonicalUrl,
        author: rawStatus.authorLogin || undefined,
        headRefName: rawStatus.headRefName || undefined,
        baseRefName: rawStatus.baseRefName || undefined,
        body: rawStatus.body || undefined,
      }
    : ((prError = rawStatus.error.code === 4),
      {
        prNumber: parsedPr.prNumber,
        owner: parsedPr.owner,
        repo: parsedPr.repo,
        hostname: parsedPr.hostname,
        title: "",
        reviewState: "unknown",
        url: parsedPr.canonicalUrl,
        unavailableMessage: formatGitHubPrError(rawStatus.error),
        errorCode: rawStatus.error.code,
        rateLimited: prError || undefined,
        remedy: mapGitHubErrorRemedy(rawStatus.error.remedy),
        actionUrl: sanitizeGitHubUrl(rawStatus.error.actionUrl),
      });
}
export function getPullRequestKey(hostname, owner, repo, prNumber) {
  return `${hostname.toLowerCase()}:${owner.toLowerCase()}/${repo.toLowerCase()}#${prNumber}`;
}
function getGitHubPrBatchLoader(fetchPrStatuses) {
  var loader = githubPrBatchLoadersByFetch.get(fetchPrStatuses);
  if (!loader) {
    let isUnsupported = false;
    loader = createBatchLoader(
      async (batchKeys) => {
        let map = new Map();
        if (isUnsupported) return map;
        let pullRequests = batchKeys.flatMap((item) => {
          {
            let colonIndex = item.indexOf(":"),
              slashIndex = item.indexOf("/", colonIndex + 1),
              hashIndex = item.indexOf("#", slashIndex + 1);
            item =
              colonIndex <= 0 || slashIndex <= colonIndex + 1 || hashIndex <= slashIndex + 1
                ? null
                : (item = parseGitHubPrUrl(
                      `https://${item.slice(0, colonIndex)}/${item.slice(colonIndex + 1, slashIndex)}/${item.slice(slashIndex + 1, hashIndex)}/pull/${item.slice(hashIndex + 1)}`
                    ))
                  ? {
                      host: item.hostname,
                      owner: item.owner,
                      repo: item.repo,
                      prNumber: item.prNumber,
                    }
                  : null;
          }
          return item
            ? [
                {
                  host: item.host,
                  owner: item.owner,
                  repo: item.repo,
                  number: item.prNumber,
                },
              ]
            : [];
        });
        if (pullRequests.length === 0) return map;
        let response;
        try {
          response = await fetchPrStatuses({
            pullRequests: pullRequests,
          });
        } catch (error) {
          if (error instanceof ConnectError && error.code === 12) {
            isUnsupported = true;
            return map;
          }
          throw error;
        }
        for (let rawStatus of response.statuses) {
          let gitHubPrRef = parseGitHubPrRef(rawStatus.ref) ?? parseGitHubPrUrl(rawStatus.url);
          if (!gitHubPrRef) continue;
          let normalizedStatus = normalizeGitHubPrStatus(rawStatus);
          map.set(
            getPullRequestKey(
              gitHubPrRef.hostname,
              gitHubPrRef.owner,
              gitHubPrRef.repo,
              gitHubPrRef.prNumber
            ),
            normalizedStatus
          );
          if (normalizedStatus) {
            map.set(
              getPullRequestKey(
                normalizedStatus.hostname,
                normalizedStatus.owner,
                normalizedStatus.repo,
                normalizedStatus.prNumber
              ),
              normalizedStatus
            );
          }
        }
        return map;
      },
      {
        maxBatchSize: 25,
      }
    );
    githubPrBatchLoadersByFetch.set(fetchPrStatuses, loader);
  }
  return loader;
}
export function hasGithubApiState(state) {
  return typeof state === "object" && state !== null && githubApi.reducerPath in state;
}
export function selectGitHubPrStatusData(state, host, owner, repo, prNumber) {
  if (hasGithubApiState(state))
    return githubApi.endpoints.getGitHubPrStatus.select({
      host: host,
      owner: owner,
      repo: repo,
      prNumber: prNumber,
      fetch: unreachableCachePrimingFetch,
    })(state).data;
}
export function useGitHubPrStatus(queryArg) {
  var { data: data } = githubApi.endpoints.getGitHubPrStatus.useQueryState(queryArg);
  queryArg = githubApi.useGetGitHubPrStatusQuery(queryArg, {
    refetchOnFocus: data?.errorCode === 1 || data?.errorCode === 2,
  });
  return {
    data: queryArg.data,
    isError: queryArg.isError,
  };
}
function createLspCacheKeyFn(methodName) {
  return ({ fileUri: fileUri, contentHash: contentHash, line: line, column: column }) =>
    `${methodName}\0${fileUri}\0${contentHash}\0${line}\0${column}`;
}
async function queryFn(
  { fileUri: fileUri, line: line, column: column, fetch: fetchLsp },
  queryApi
) {
  try {
    return {
      data: await fetchLsp({
        fileUri: fileUri,
        line: line,
        column: column,
        signal: queryApi.signal,
      }),
    };
  } catch (error) {
    undefined;
    return {
      error: error,
    };
  }
}
function withAbortSignal(fileUri, signal) {
  return signal
    ? new Promise((resolve, reject) => {
        var onAbort = () => {
          reject(new DOMException("Aborted", "AbortError"));
        };
        if (signal.aborted) {
          onAbort();
        } else {
          signal.addEventListener("abort", onAbort, {
            once: true,
          });
          fileUri.then(
            (result) => {
              signal.removeEventListener("abort", onAbort);
              if (!signal.aborted) {
                resolve(result);
              }
            },
            (reason) => {
              signal.removeEventListener("abort", onAbort);
              if (!signal.aborted) {
                reject(reason);
              }
            }
          );
        }
      })
    : fileUri;
}
function useLspRequest(fetchLsp, serializeKey, isEmptyLspLocations, initiateQuery) {
  var store = React.useContext(ReactReduxContext)?.store;
  return React.useMemo(() => {
    if (fetchLsp && store)
      return ({
        fileUri: fileUri,
        contentHash: contentHash,
        line: line,
        column: column,
        signal: signal,
      }) => {
        if (signal?.aborted) return Promise.reject(new DOMException("Aborted", "AbortError"));
        var queryCacheKey = serializeKey({
          fileUri: fileUri,
          contentHash: contentHash,
          line: line,
          column: column,
        });
        fileUri = initiateQuery(store.dispatch, {
          fileUri: fileUri,
          contentHash: contentHash,
          line: line,
          column: column,
          fetch: fetchLsp,
        }).unwrap();
        fileUri.then(
          (result) => {
            if (isEmptyLspLocations(result)) {
              store.dispatch(
                lspApi.internalActions.removeQueryResult({
                  queryCacheKey: queryCacheKey,
                })
              );
            }
          },
          () => {}
        );
        return withAbortSignal(fileUri, signal);
      };
  }, [fetchLsp, store, serializeKey, isEmptyLspLocations, initiateQuery]);
}
function isEmptyLspHover(hoverResult) {
  return !hoverResult?.contents?.trim();
}
function isEmptyLspLocations(locationsResult) {
  return (locationsResult?.locations?.length ?? 0) === 0;
}
export function useLspHover() {
  var getHover = React.useContext(AgentServiceContext)?.getHover;
  return useLspRequest(getHover, serializeLspHoverKey, isEmptyLspHover, initiateGetHover);
}
export function useLspDefinition() {
  var getDefinition = React.useContext(AgentServiceContext)?.getDefinition;
  return useLspRequest(
    getDefinition,
    serializeLspDefinitionKey,
    isEmptyLspLocations,
    initiateGetDefinition
  );
}
export function useLspReferences() {
  var getReferences = React.useContext(AgentServiceContext)?.getReferences;
  return useLspRequest(
    getReferences,
    serializeLspReferencesKey,
    isEmptyLspLocations,
    initiateGetReferences
  );
}
async function fetchMcpServerStates({
  getMcpServerStates: getMcpServerStates,
  recordError: recordError,
}) {
  try {
    return (await getMcpServerStates()).states;
  } catch (error) {
    undefined;
    recordError(uiErrorIds.MCP_SERVERS_FETCH_FAILED, error);
  }
}
export async function refreshMcpServerStates(queryArg, dispatch) {
  let states = await fetchMcpServerStates(queryArg);
  if (states) {
    dispatch(
      mcpServerStatesApi.util.updateQueryData("getMcpServerStates", queryArg, (draft) => {
        draft.states = states;
      })
    );
  }
}
function noopReduxSubscribe() {
  return () => {};
}
export function useRemoteCapacityError(cascadeId) {
  var store = React.useContext(ReactReduxContext)?.store,
    error = React.useSyncExternalStore(
      store?.subscribe ?? noopReduxSubscribe,
      () => store?.getState()?.remoteCapacityErrors?.byConversation[cascadeId ?? "__home__"]
    ),
    clear = React.useCallback(() => {
      store?.dispatch(
        remoteCapacityErrorCleared({
          cascadeId: cascadeId,
        })
      );
    }, [store, cascadeId]);
  return {
    error: error,
    clear: clear,
  };
}
function normalizeRepoUriKey(repoUri) {
  return normalizeUriKey(repoUri);
}
function normalizeRepoInfo(repoInfo) {
  var worktreeEntries = repoInfo.branches
    .filter((branch) => branch.worktreePath)
    .map((item) => [item.name, item.worktreePath]);
  return {
    name: repoInfo.name,
    repoUri: repoInfo.repoUri,
    branches: repoInfo.branches.map((branch) => branch.name),
    currentBranch: repoInfo.branches.find((branch) => branch.isCurrentBranch)?.name,
    scmType: repoInfo.scmType,
    abfsWorkspace: repoInfo.abfsWorkspace ?? false,
    ...(repoInfo.githubRepo
      ? {
          githubRepo: repoInfo.githubRepo,
        }
      : {}),
    ...(repoInfo.headCommit
      ? {
          headCommit: repoInfo.headCommit,
        }
      : {}),
    ...(worktreeEntries.length
      ? {
          branchWorktrees: Object.fromEntries(worktreeEntries),
        }
      : {}),
  };
}
export function invalidateRepoInfoTags(repoUris) {
  return repoInfoApi.util.invalidateTags(
    repoUris.map((item) => ({
      type: "RepoInfo",
      id: normalizeUriKey(item),
    }))
  );
}
function toRunningTaskItem(taskEntry) {
  var taskId = taskEntry.task?.taskId ?? "";
  return {
    key: `task/${taskEntry.conversationId}/${taskId}`,
    kind: "task",
    id: taskId,
    conversationId: taskEntry.conversationId,
    stepIndex: taskEntry.task?.stepIndex ?? 0,
    title: taskEntry.task?.toolSummary || taskEntry.task?.toolName || taskId,
    startedAtMs: taskEntry.task?.startTime ? timestampMs(taskEntry.task.startTime) : undefined,
    isDaemon: !!taskEntry.task?.isDaemon,
  };
}
function toRunningTerminalItem(terminal) {
  return {
    key: `terminal/${terminal.terminalId}`,
    kind: "terminal",
    id: terminal.terminalId,
    conversationId: terminal.conversationId || undefined,
    title: terminal.title || "Terminal",
    startedAtMs: terminal.createdAt ? timestampMs(terminal.createdAt) : undefined,
    pid: terminal.pid || undefined,
    cwd: terminal.cwd || undefined,
  };
}
function sortRunningItems(items) {
  return [...items].sort(
    (left, right) =>
      (left.startedAtMs ?? 0) - (right.startedAtMs ?? 0) || left.id.localeCompare(right.id)
  );
}
function lookupConversationTitle(selector, conversationId) {
  return Object.prototype.hasOwnProperty.call(selector, conversationId)
    ? selector[conversationId] || undefined
    : undefined;
}
export function groupItemsByConversation(conversationId, selector) {
  var map = new Map();
  for (let item of conversationId) {
    let key = (conversationId = item.conversationId) ?? "__none__",
      group = map.get(key);
    if (!group) {
      group = {
        key: key,
        conversationId: conversationId,
        title: conversationId
          ? (lookupConversationTitle(selector, conversationId) ?? "Other conversation")
          : "No conversation",
        items: [],
      };
      map.set(key, group);
    }
    group.items.push(item);
  }
  return [...map.values()].sort(
    (leftGroup, rightGroup) =>
      (leftGroup.conversationId
        ? lookupConversationTitle(selector, leftGroup.conversationId)
          ? 0
          : 1
        : 2) -
        (rightGroup.conversationId
          ? lookupConversationTitle(selector, rightGroup.conversationId)
            ? 0
            : 1
          : 2) || leftGroup.title.localeCompare(rightGroup.title)
  );
}
export function hasNonEmptyQuoteContent(quote) {
  if (typeof quote === "string") return !!quote.trim();
  quote = quote.scopeItem;
  return quote.case === "terminal"
    ? !!quote.value.selectionContent?.trim()
    : quote.case === "textBlock"
      ? !!quote.value.content.trim()
      : quote.case !== undefined;
}
function expandBattleConversationIds(conversationId, summaries) {
  summaries = (summaries = summaries[conversationId])
    ? extractBattleModeState(summaries, conversationId)
    : undefined;
  return summaries?.status === "active"
    ? [conversationId, ...summaries.subConversationIds]
    : [conversationId];
}
function findFirstWaitingStep(summaries, conversationIds) {
  for (let conversationId of conversationIds)
    if ((conversationIds = summaries[conversationId]?.waitingSteps?.[0])) return conversationIds;
}
function findSubagentNeedingAttention(state, conversationIds) {
  var indexes = state.trajectorySummaries?.indexes;
  if (indexes && (!indexes.hasWaitingSteps || hasAnyKey(indexes.hasWaitingSteps)))
    for (let conversationId of conversationIds) {
      if (!indexes.byParent?.[conversationId]) continue;
      if (
        (conversationIds = selectSubagentSummaries(state, conversationId).find(
          (item) => item.needsAttention
        ))
      )
        return conversationIds;
    }
}
export function getTrajectoryRunStatus(summary) {
  return (summary.waitingSteps?.length ?? 0) > 0
    ? "blocked"
    : summary.notFullyIdle
      ? "in_progress"
      : "idle";
}
export function getTrajectoryTitle(summary) {
  var annotatedTitle = summary?.annotations?.title?.trim();
  return summary?.annotations?.coordinator
    ? annotatedTitle || "Coordinator"
    : annotatedTitle || summary?.summary?.trim() || undefined;
}
export function extractSubagentLabels(summary) {
  var subagentSpec = summary.trajectoryMetadata?.subagentSpec,
    payload = summary.trajectoryMetadata?.sourceMetadata?.payload;
  summary = subagentSpec || payload?.case !== "tool" ? "" : payload.value.title || summary.summary;
  return {
    subagentName: subagentSpec?.typeName || "Subagent",
    toolSummary: subagentSpec?.role || subagentSpec?.typeName || summary || "",
  };
}
export function buildSubagentSummary(conversationId, summary) {
  var killed = subagentSummaryCache.get(summary);
  if (killed) return killed;
  killed = !!summary.killed;
  if (!killed)
    for (let waitingStep of summary.waitingSteps)
      if (!firstWaitingStep || waitingStep.stepIndex < firstWaitingStep.stepIndex)
        var firstWaitingStep = waitingStep;
  conversationId = {
    conversationId: conversationId,
    ...extractSubagentLabels(summary),
    status: isCascadeRunning(summary)
      ? cortexPb.CortexStepStatus.RUNNING
      : cortexPb.CortexStepStatus.DONE,
    createdAtMs: summary.createdTime ? timestampDate(summary.createdTime).getTime() : undefined,
    lastModifiedAtMs: summary.lastModifiedTime
      ? timestampDate(summary.lastModifiedTime).getTime()
      : undefined,
    killed: killed,
    needsAttention: firstWaitingStep !== undefined,
    firstWaitingStep: firstWaitingStep?.step,
    firstWaitingStepIndex: firstWaitingStep?.stepIndex,
  };
  subagentSummaryCache.set(summary, conversationId);
  return conversationId;
}
function getTrajectoryGroup(subagentSummary) {
  return subagentSummary.killed
    ? "killed"
    : subagentSummary.needsAttention
      ? "needsAttention"
      : subagentSummary.status === cortexPb.CortexStepStatus.RUNNING
        ? "running"
        : "done";
}
function isFileUri(uri) {
  var isFile = isFileUriCache.get(uri);
  if (isFile === undefined) {
    try {
      let scheme = parseUri(uri).scheme;
      isFile = !scheme || scheme === "file";
    } catch {
      isFile = true;
    }
    isFileUriCache.set(uri, isFile);
  }
  return isFile;
}
export function useTrajectorySummariesObservable() {
  var store = React.useContext(ReactReduxContext)?.store;
  return React.useMemo(() => {
    if (store && store.getState()?.trajectorySummaries !== undefined)
      return {
        getState: () => store.getState().trajectorySummaries ?? initialTrajectorySummariesState,
        onDidChange: (listener) => {
          var prevState = selectTrajectorySummariesState(store.getState());
          return {
            dispose: store.subscribe(() => {
              var trajectorySummaries =
                store.getState().trajectorySummaries ?? initialTrajectorySummariesState;
              if (trajectorySummaries !== prevState) {
                prevState = trajectorySummaries;
                listener(trajectorySummaries);
              }
            }),
          };
        },
      };
  }, [store]);
}
function normalizeSideQuestionTitle(rawTitle) {
  var normalizedTitle = sideQuestionTitleCache.get(rawTitle);
  if (normalizedTitle !== undefined || sideQuestionTitleCache.has(rawTitle)) return normalizedTitle;
  normalizedTitle = expandScopeItemLinksToText(rawTitle).replace(/\s+/g, " ").trim() || undefined;
  if (sideQuestionTitleCache.size >= 2048) {
    sideQuestionTitleCache.clear();
  }
  sideQuestionTitleCache.set(rawTitle, normalizedTitle);
  return normalizedTitle;
}
export function getSideQuestionCascadeIds(state, cascadeId) {
  return getTrajectorySummary(state, cascadeId)?.annotations?.sideQuestionCascadeIds;
}
export function selectSideQuestionTitle(state, parentCascadeId, forkCascadeId) {
  if (forkCascadeId)
    return (parentCascadeId = (parentCascadeId = parentCascadeId
      ? getTrajectorySummary(state, parentCascadeId)?.annotations?.sideQuestionTitles?.[
          forkCascadeId
        ]
      : undefined)
      ? normalizeSideQuestionTitle(parentCascadeId)
      : undefined)
      ? parentCascadeId
      : (state = state.ephemeralFork?.forks?.[forkCascadeId]?.question)
        ? normalizeSideQuestionTitle(state)
        : undefined;
}
export function findSideQuestionParentCascadeId(state, rootCascadeId, cascadeId) {
  if (rootCascadeId && cascadeId) {
    if (getSideQuestionCascadeIds(state, rootCascadeId)?.includes(cascadeId)) return rootCascadeId;
    var descendantIds =
      selectChildTrajectoryIds(state, rootCascadeId).length > 0
        ? selectDescendantTrajectoryIds(state, rootCascadeId)
        : [];
    for (let descendantId of descendantIds)
      if (getSideQuestionCascadeIds(state, descendantId)?.includes(cascadeId)) return descendantId;
    if (
      (cascadeId = state.ephemeralFork?.forks?.[cascadeId]?.parentConversationId) &&
      getSideQuestionCascadeIds(state, cascadeId) === undefined &&
      (cascadeId === rootCascadeId || descendantIds.includes(cascadeId))
    )
      return cascadeId;
  }
}
function getSideQuestionTabCascadeId(tab) {
  if (tab.id !== tabId && tab.content.type === "sideQuestionView")
    return tab.content.sideQuestionView.cascadeId || undefined;
}
function hasSideQuestionTabs(tabIds) {
  return (
    tabIds.tabs.some((tab) => getSideQuestionTabCascadeId(tab) !== undefined) ||
    !!tabIds.closedTabs?.some(
      (closedTab) => getSideQuestionTabCascadeId(closedTab.tab) !== undefined
    )
  );
}
function collectValidSideQuestionIds(state, cascadeId, sideQuestionCascadeIds) {
  sideQuestionCascadeIds = new Set(sideQuestionCascadeIds);
  var descendantIds =
      selectChildTrajectoryIds(state, cascadeId).length > 0
        ? selectDescendantTrajectoryIds(state, cascadeId)
        : [],
    summaries = state.trajectorySummaries?.summaries ?? initialTrajectorySummariesState.summaries;
  cascadeId = new Set([cascadeId]);
  for (var descendantId of descendantIds) {
    cascadeId.add(descendantId);
    descendantIds = summaries[descendantId];
    if (
      descendantIds !== undefined &&
      isLocalTrajectorySource(descendantIds.source) &&
      !descendantIds.annotations
    )
      return;
    if ((descendantIds = descendantIds?.annotations?.sideQuestionCascadeIds))
      for (var sideQuestionId of descendantIds) sideQuestionCascadeIds.add(sideQuestionId);
  }
  if ((descendantId = state.ephemeralFork?.forks))
    for (let [forkId, forkInfo] of Object.entries(descendantId)) {
      descendantId = forkId;
      if (
        (sideQuestionId = forkInfo?.parentConversationId) &&
        cascadeId.has(sideQuestionId) &&
        getSideQuestionCascadeIds(state, sideQuestionId) === undefined
      )
        sideQuestionCascadeIds.add(descendantId);
    }
  return sideQuestionCascadeIds;
}
function createStaleSideQuestionTabFilter(state, panelScope) {
  if (panelScope.kind !== "cascadeId") return () => true;
  if (
    (state.trajectorySummaries?.hasLoadedInitialSummaries ?? false) &&
    (!state.trajectorySummaries?.snapshotInFlight ||
      (state.trajectorySummaries?.summaries ?? initialTrajectorySummariesState.summaries)[
        panelScope.cascadeId
      ])
  ) {
    var sideQuestionCascadeIds = getSideQuestionCascadeIds(state, panelScope.cascadeId);
    if (sideQuestionCascadeIds) {
      var validIds = collectValidSideQuestionIds(
        state,
        panelScope.cascadeId,
        sideQuestionCascadeIds
      );
      if (validIds)
        return (tab, tabCascadeId) =>
          !(
            validIds.has(tabCascadeId) ||
            (tab.content.type === "sideQuestionView" &&
              ((tab = tab.content.sideQuestionView.parentCascadeId),
              tab !== undefined && getTrajectoryLoadStatus(state, tab) === "pending"))
          );
    }
  }
}
function filterSideQuestionTabIds(tabIds, predicate) {
  var set = new Set(),
    collectTabId = (tab) => {
      var sideQuestionTabCascadeId = getSideQuestionTabCascadeId(tab);
      if (sideQuestionTabCascadeId !== undefined && predicate(tab, sideQuestionTabCascadeId)) {
        set.add(tab.id);
      }
    };
  tabIds.tabs.forEach(collectTabId);
  tabIds.closedTabs?.forEach((closedTab) => {
    collectTabId(closedTab.tab);
  });
  return [...set];
}
function pruneStaleSideQuestionTabs(state, panelScope, dispatch) {
  var tabIds = getSidePanelV2Pane(state.sidePanelV2, panelScope);
  if (tabIds && hasSideQuestionTabs(tabIds)) {
    state = createStaleSideQuestionTabFilter(state, panelScope);
    if (state !== undefined) {
      tabIds = filterSideQuestionTabIds(tabIds, state);
      if (tabIds.length > 0) {
        dispatch(
          pruneTabs({
            panelScope: panelScope,
            tabIds: tabIds,
          })
        );
      }
    }
  }
}
function createSidePanelQuestionSyncMiddleware() {
  var listenerMiddleware = createListenerMiddleware(),
    startListening = listenerMiddleware.startListening.withTypes();
  startListening({
    actionCreator: applyStreamBatch,
    effect: (
      action,
      { getOriginalState: getOriginalState, getState: getState, dispatch: dispatch }
    ) => {
      getOriginalState = getOriginalState();
      var updates = action.payload.updates,
        state = getState(),
        set = new Set();
      getState = (cascadeId, targetState) => {
        for (var set2 = new Set(); cascadeId && !set2.has(cascadeId);) {
          set2.add(cascadeId);
          if (state.sidePanelV2.conversationPanes[cascadeId] && !set.has(cascadeId)) {
            set.add(cascadeId);
            pruneStaleSideQuestionTabs(
              state,
              {
                kind: "cascadeId",
                cascadeId: cascadeId,
              },
              dispatch
            );
          }
          cascadeId = selectParentConversationId(targetState, cascadeId);
        }
      };
      var summaries =
          state.trajectorySummaries?.summaries ?? initialTrajectorySummariesState.summaries,
        snapshotInFlight = !!state.trajectorySummaries?.snapshotInFlight;
      for (let [updateCascadeId, rawSummary] of updates) {
        updates = updateCascadeId;
        let summary = rawSummary;
        if (
          summary.annotations &&
          (isLocalTrajectorySource(summary.source) || (!summaries[updates] && !snapshotInFlight))
        ) {
          getState(updates, state);
        }
      }
      for (let deletedCascadeId of action.payload.deletes)
        getState(deletedCascadeId, getOriginalState);
    },
  });
  startListening({
    matcher: isAnyOf(restorePersistedPanes, snapshotSettled),
    effect: (listenerAction, { getState: getState, dispatch: dispatch }) => {
      getState = getState();
      for (let panelScope of getSidePanelV2Scopes(getState.sidePanelV2))
        pruneStaleSideQuestionTabs(getState, panelScope, dispatch);
    },
  });
  return listenerMiddleware.middleware;
}
export function encodeBytesToBase64(bytes) {
  var binaryString = "";
  for (let index = 0; index < bytes.length; index++)
    binaryString += String.fromCharCode(bytes[index]);
  return btoa(binaryString);
}
export function useFetchAllRules() {
  var store = useStore();
  return React.useCallback(
    async (queryArg, options) => {
      let retryOnError = options?.retryOnError ?? true,
        dispatch = store.dispatch,
        cachedResult = api4.endpoints.getAllRules.select(queryArg)(store.getState());
      if (cachedResult.data !== undefined) {
        let isStale =
          cachedResult.fulfilledTimeStamp !== undefined &&
          Date.now() - cachedResult.fulfilledTimeStamp >= 3e5;
        if (
          cachedResult.status !== "pending" &&
          (retryOnError ? cachedResult.isError || isStale : !cachedResult.isError && isStale)
        ) {
          dispatch(
            api4.endpoints.getAllRules.initiate(queryArg, {
              subscribe: false,
              forceRefetch: true,
            })
          ).then((result) => {
            if (result.isError) options?.onError?.(result.error);
          });
        }
        return cachedResult.data;
      }
      if (cachedResult.isError && !retryOnError) return [];
      let queryResult = await dispatch(
        api4.endpoints.getAllRules.initiate(queryArg, {
          subscribe: false,
          forceRefetch: cachedResult.isError && retryOnError,
        })
      );
      return queryResult.isError
        ? (options?.onError?.(queryResult.error), [])
        : (queryResult.data ?? []);
    },
    [store]
  );
}
export function selectSshConnectDialog(state) {
  return state.sshConnectDialog;
}
export function selectSshConnectAttempt(state) {
  return state.sshConnectDialog.attempt;
}
function createConversationViewingMiddleware() {
  var payload,
    activeCascadeId,
    isWindowFocused = true,
    markViewed = (cascadeIds) => {
      if (payload) {
        var updateConversationAnnotations = payload.updateConversationAnnotations,
          recordError = payload.recordError,
          getStartingConversationIds = payload.getStartingConversationIds,
          startingConversationIds = getStartingConversationIds();
        cascadeIds = cascadeIds.filter(
          (item) => item !== undefined && !startingConversationIds.includes(item)
        );
        if (cascadeIds.length !== 0) {
          updateConversationAnnotations(
            cascadeIds,
            create(jetskiCortexPb.ConversationAnnotationsSchema, {
              lastUserViewTime: timestampFromDate(new Date()),
            }),
            true
          ).catch((error) => {
            if (isNotFoundRpcError(error)) {
              console.warn("Conversation trajectory not found, skipping annotation update:", error);
            } else {
              recordError(uiErrorIds.CONVERSATION_UPDATE_ANNOTATIONS_FAILED, error);
            }
          });
        }
      }
    };
  return () => (next) => (action) => {
    if (action7.match(action)) payload = action.payload;
    else if (action9.match(action)) {
      var wasWindowFocused = isWindowFocused;
      isWindowFocused = action.payload;
      if (!wasWindowFocused && isWindowFocused) {
        markViewed([activeCascadeId]);
      }
    } else if (action8.match(action)) {
      var actionPayload = action.payload;
      wasWindowFocused = actionPayload.cascadeId;
      actionPayload = actionPayload.battleId;
      let prevCascadeId = activeCascadeId;
      if (prevCascadeId !== wasWindowFocused) {
        activeCascadeId = wasWindowFocused;
        markViewed([
          actionPayload !== undefined && prevCascadeId === actionPayload
            ? undefined
            : prevCascadeId,
          isWindowFocused ? wasWindowFocused : undefined,
        ]);
      }
    }
    return next(action);
  };
}
function collectNewWaitingSteps(seenStepKeys, summaries, onNewWaitingStep) {
  for (let summary of summaries)
    if (
      summary.status === cortexPb.CascadeRunStatus.RUNNING ||
      summary.status === cortexPb.CascadeRunStatus.BUSY ||
      summary.hasActiveChildren
    )
      for (let step of summary.waitingSteps) {
        summaries = `${summary.trajectoryId}-${step.stepIndex}`;
        if (!seenStepKeys.has(summaries)) {
          seenStepKeys.add(summaries);
          onNewWaitingStep({
            step: step,
            summary: summary,
          });
        }
      }
}
function collectFinishedConversations(set2, entries, deletedIds) {
  var finished = [];
  for (let [entryCascadeId, entrySummary] of entries) {
    entries = entryCascadeId;
    let summary = entrySummary;
    if (summary.notFullyIdle) {
      set2.add(entries);
    } else {
      if (set2.delete(entries)) {
        if (!summary.trajectoryMetadata?.parentConversationId) {
          finished.push([entries, summary]);
        }
      }
    }
  }
  for (let deletedId of deletedIds) set2.delete(deletedId);
  return finished;
}
function formatNotificationAppName(appName) {
  var lowerAppName = appName.toLowerCase();
  return lowerAppName.startsWith("antigravity")
    ? "Antigravity"
    : lowerAppName.startsWith("jetski")
      ? "Jetski"
      : appName;
}
function createOsNotificationsMiddleware() {
  var set = new Set(),
    set2 = new Set(),
    sendNotification,
    title = "Jetski",
    currentSoundFiles = {},
    playNotificationSound,
    checkConversationInView,
    getSummaryById = () => {},
    isAnyConversationInView = (...candidateIds) => {
      if (checkConversationInView === undefined) return false;
      var set = new Set();
      candidateIds = candidateIds.filter((item) => !!item);
      for (
        var currentId = candidateIds.pop();
        currentId !== undefined;
        currentId = candidateIds.pop()
      ) {
        if (set.has(currentId) || set.size >= 16) continue;
        set.add(currentId);
        if (checkConversationInView(currentId)) return true;
        if ((currentId = (currentId = getSummaryById(currentId)) && keyOf(currentId))) {
          candidateIds.push(currentId);
        }
      }
      return false;
    },
    notifyWaitingSteps = (summaryEntries) => {
      var map = new Map(),
        summaries = [];
      for (let [entryId, entrySummary] of summaryEntries) {
        summaryEntries = entrySummary;
        map.set(summaryEntries, entryId);
        summaries.push(summaryEntries);
      }
      collectNewWaitingSteps(set, summaries, (waitingInfo) => {
        var workspaceUri = waitingInfo.summary.workspaces?.[0]?.workspaceFolderAbsoluteUri,
          cascadeId =
            waitingInfo.step.step?.metadata?.sourceTrajectoryStepInfo?.cascadeId ||
            map.get(waitingInfo.summary) ||
            waitingInfo.summary.trajectoryId;
        a: {
          var waitingStep = waitingInfo.step,
            body = waitingStep.step;
          if (body) {
            var title = resolveTypedTrajectoryStep(body).step;
            if (title.case) {
              switch (title.case) {
                case "runCommand":
                  body = title.value;
                  title = "Requesting your permission in Terminal:";
                  body = `Command: ${body.commandLine}`;
                  break;
                case "openBrowserUrl":
                  body = title.value;
                  title = "Requesting your permission to open URL:";
                  body = `URL: ${body.url}`;
                  break;
                case "askQuestion":
                  body = title.value;
                  let length = body.questions?.length ?? 0;
                  title =
                    length > 1
                      ? "The agent has questions for you:"
                      : "The agent has a question for you:";
                  body =
                    body.questions?.[0]?.question ||
                    (length > 1
                      ? "Click to respond to the questions."
                      : "Click to respond to the question.");
                  break;
                default:
                  title = body.requestedInteraction?.interaction;
                  if (
                    (body = title?.case === "permission" ? title.value.resource?.target : undefined)
                  )
                    title = "Requesting your permission:";
                  else {
                    title = "Action requires your attention";
                    body = "The agent is waiting for your input.";
                  }
              }
              workspaceUri = {
                id: waitingStep.stepIndex.toString() + cascadeId,
                title: title,
                body: body,
                payload: {
                  cascadeId: cascadeId,
                  workspaceUri: workspaceUri,
                  type: "request_action",
                },
              };
              break a;
            }
          }
          workspaceUri = undefined;
        }
        waitingStep = keyOf(waitingInfo.summary) ?? undefined;
        if (
          workspaceUri &&
          !isAnyConversationInView(cascadeId, map.get(waitingInfo.summary), waitingStep)
        ) {
          if (currentSoundFiles.actionRequired) {
            playNotificationSound?.({
              soundFile: currentSoundFiles.actionRequired,
            });
          }
          sendNotification?.(workspaceUri);
        }
      });
    },
    notifyFinishedConversations = (cascadeId) => {
      for (let [finishedId, finishedEntrySummary] of cascadeId) {
        cascadeId = finishedId;
        let finishedSummary = finishedEntrySummary;
        if (
          finishedSummary.latestExecutorTerminationReason ===
          cortexPb.ExecutorTerminationReason.USER_CANCELED
        )
          continue;
        if (isAnyConversationInView(cascadeId, keyOf(finishedSummary) ?? undefined)) continue;
        if (currentSoundFiles.cascadeDone) {
          playNotificationSound?.({
            soundFile: currentSoundFiles.cascadeDone,
          });
        }
        let finishedTitle = finishedSummary.annotations?.coordinator
          ? getTrajectoryTitle(finishedSummary)
          : finishedSummary.summary;
        sendNotification?.({
          id: `agent-finished-${cascadeId}-${finishedSummary.stepCount ?? 0}`,
          title: title,
          body: finishedTitle ? `Agent finished: ${finishedTitle}` : "Agent finished",
          payload: {
            cascadeId: cascadeId,
            type: "request_action",
            workspaceUri: undefined,
          },
        });
      }
    };
  return (storeApi) => {
    getSummaryById = (trajectoryId) => selectTrajectorySummaries(storeApi.getState())[trajectoryId];
    return (next) => (action) => {
      if (startOsConversationNotifications.match(action)) {
        var actionPayload = action.payload,
          appName = actionPayload.appName;
        let soundFiles = actionPayload.soundFiles,
          playSound = actionPayload.playSound,
          isConversationInView = actionPayload.isConversationInView;
        sendNotification = actionPayload.sendNotification;
        title = formatNotificationAppName(appName);
        currentSoundFiles = soundFiles;
        playNotificationSound = playSound;
        checkConversationInView = isConversationInView;
        actionPayload = Object.entries(selectTrajectorySummaries(storeApi.getState()));
        collectFinishedConversations(
          set2,
          actionPayload.filter(
            ([, initialVisibleSummary]) => !isHiddenFromConversationList(initialVisibleSummary)
          ),
          []
        );
        notifyWaitingSteps(
          actionPayload.filter(
            ([, initialWaitingSummary]) =>
              !isHiddenFromConversationList(initialWaitingSummary) ||
              keyOf(initialWaitingSummary) !== null
          )
        );
        return next(action);
      }
      return applyStreamBatch.match(action)
        ? ((actionPayload = next(action)),
          sendNotification &&
            ((appName = action.payload),
            (action = appName.deletes),
            (appName = appName.updates.filter(([, localSummary]) =>
              isLocalTrajectorySource(localSummary.source)
            )),
            notifyFinishedConversations(
              collectFinishedConversations(
                set2,
                appName.filter(
                  ([, visibleUpdateSummary]) => !isHiddenFromConversationList(visibleUpdateSummary)
                ),
                action
              )
            ),
            notifyWaitingSteps(
              appName.filter(
                ([, waitingUpdateSummary]) =>
                  !isHiddenFromConversationList(waitingUpdateSummary) ||
                  keyOf(waitingUpdateSummary) !== null
              )
            )),
          actionPayload)
        : next(action);
    };
  };
}
function createSummaryStreamBatcher(dispatch) {
  var map = new Map(),
    set = new Set(),
    pendingReset = false,
    awaitingSettle = true,
    isDisconnected = false,
    isDisposed = false,
    flushTimer = null,
    flush = () => {
      markPerfEvent("summaries_flush");
      if (pendingReset) {
        dispatch(resetSummaries());
        pendingReset = false;
      }
      dispatch(
        applyStreamBatch({
          updates: [...map],
          deletes: [...set],
        })
      );
      map = new Map();
      set = new Set();
    },
    onTimerTick = () => {
      if (map.size > 0 || set.size > 0 || pendingReset) {
        flush();
        flushTimer = setTimeout(onTimerTick, 100);
      } else {
        flushTimer = null;
        if (awaitingSettle && !isDisconnected) {
          awaitingSettle = false;
          dispatch(snapshotSettled());
        }
      }
    };
  return {
    add(batch, shouldReset) {
      if (!isDisposed) {
        isDisconnected = false;
        if (shouldReset) {
          map.clear();
          set.clear();
          awaitingSettle = pendingReset = true;
        }
        for (let [updateId, updateSummary] of Object.entries(batch.updates)) {
          shouldReset = updateId;
          map.set(shouldReset, updateSummary);
          set.delete(shouldReset);
        }
        for (let deleteId of batch.deletes) {
          set.add(deleteId);
          map.delete(deleteId);
        }
        if (flushTimer === null) {
          flush();
          flushTimer = setTimeout(onTimerTick, 100);
        }
      }
    },
    disconnect() {
      isDisconnected = true;
    },
    dispose() {
      isDisposed = true;
      if (flushTimer !== null) {
        clearTimeout(flushTimer);
        flushTimer = null;
      }
      map.clear();
      set.clear();
      pendingReset = false;
    },
  };
}
function createSummariesStreamMiddleware() {
  var abort = null,
    activeBatcher = null;
  return (storeApi) => (next) => (action) => {
    if (startTrajectorySummariesStream.match(action)) {
      var payload = action.payload;
      let subscribe = payload.subscribe;
      payload = payload.analyticsService;
      let isRestart = abort !== null;
      abort?.abort();
      activeBatcher?.dispose();
      abort = new AbortController();
      storeApi.dispatch(snapshotStarted());
      let summaryStreamBatcher = createSummaryStreamBatcher(storeApi.dispatch);
      activeBatcher = summaryStreamBatcher;
      let shouldReset = isRestart,
        durationLogger = new DurationLogger(payload, analyticsEvents.TRAJECTORY_SUMMARY_LOAD);
      consumeStreamWithRetry({
        abort: abort,
        createStream: (signal) =>
          subscribe({
            signal: signal,
          }),
        onMessage: (message) => {
          markPerfEvent("summaries_message");
          finishDurationLogger(durationLogger);
          summaryStreamBatcher.add(message, shouldReset);
          shouldReset = false;
        },
        onDisconnect: () => {
          shouldReset = true;
          summaryStreamBatcher.disconnect();
        },
      });
    }
    return next(action);
  };
}
export function serializeTurnFileDiffArgs(turnFileDiffArgs) {
  return [
    turnFileDiffArgs.conversationId,
    turnFileDiffArgs.turnStartIndex,
    turnFileDiffArgs.turnEndIndexExclusive,
    turnFileDiffArgs.uri,
  ].join("\x00");
}
export function getContentVersionKey(contentVersion) {
  return contentVersion.type === "staged"
    ? `staged:${contentVersion.contentHash}`
    : contentVersion.commitId;
}
export function parseDiffGroupSources(sources) {
  return {
    needsStaged: sources.some((item) => item.type === "preset" && item.key === "staged"),
    needsWorkingDir: sources.some(
      (item) => item.type === "preset" && item.key === "workingDirectory"
    ),
    needsBranch: sources.some((item) => item.type === "preset" && item.key === "branch"),
    commitIds: sources.filter((item) => item.type === "commit").map((item) => item.commitId),
  };
}
function toDiffStats(stats) {
  return stats
    ? {
        additions: stats.additions,
        deletions: stats.deletions,
      }
    : undefined;
}
export function getVcsWorkspaceKey(workspaceUri, conversationId) {
  return conversationId ? `${conversationId}\0${workspaceUri}` : workspaceUri;
}
function extractDiffStats(stats) {
  return stats
    ? {
        additions: stats.additions,
        deletions: stats.deletions,
      }
    : undefined;
}
function mapVcsFileChange(fileChange) {
  return {
    uri: fileChange.uri,
    operation: fileChange.operation,
    originalUri: fileChange.originalUri,
    contentHash: fileChange.contentHash,
    stats: extractDiffStats(fileChange.stats),
  };
}
export function useAnalyticsService() {
  return useToolkitServicesContext().core.analyticsService;
}
export function useUserEmail() {
  var store = React.useContext(ReactReduxContext)?.store;
  return React.useSyncExternalStore(
    store?.subscribe ?? noopSubscribe2,
    () => store?.getState()?.userStatus?.email ?? ""
  );
}
export function useUserName() {
  var store = React.useContext(ReactReduxContext)?.store;
  return React.useSyncExternalStore(
    store?.subscribe ?? noopSubscribe2,
    () => store?.getState()?.userStatus?.name ?? ""
  );
}
export function useIsUserStatusLoaded() {
  var store = React.useContext(ReactReduxContext)?.store;
  return React.useSyncExternalStore(store?.subscribe ?? noopSubscribe2, () => {
    if (!store) return true;
    var userStatus = store.getState()?.userStatus;
    return userStatus === undefined ? true : userStatus[USER_STATUS_LOADED] === true;
  });
}
function isSupportedPersonaSkin(skin) {
  return skin === 1 || skin === 2;
}
function mapPersonaSuggestions(suggestions, customPersona) {
  return suggestions.map((item) => {
    var pluginInfo = item.customizationId ? customPersona.get(item.customizationId) : undefined;
    return {
      label: item.label,
      prompt: item.prompt,
      pluginId: item.customizationId,
      pluginName: pluginInfo?.name,
      pluginLogo: pluginInfo?.logo,
    };
  });
}
function getOnboardingSessionKey(store, email, isSessionActive = true) {
  var sessionState = onboardingSessionByStore.get(store);
  if (!sessionState) {
    sessionState = {
      slot: 0,
      email: "",
      active: false,
    };
    onboardingSessionByStore.set(store, sessionState);
  }
  if (isSessionActive && email) {
    if (sessionState.email && sessionState.email !== email) {
      sessionState.slot += 1;
    }
    sessionState.email = email;
  }
  return sessionState.slot === 0 ? "" : `session-${sessionState.slot}`;
}
export function useOnboardingSessionKey(isSessionActive = true) {
  var store = useStore(),
    email = (useSelector(selectUserStatus)?.email ?? "").trim();
  return getOnboardingSessionKey(store, email, isSessionActive);
}
export function useOnboardingPersonas(enabled, isSessionActive = enabled) {
  var isActive = enabled && isSessionActive,
    { getOnboardingPersonas: client } = useAgentServiceContext(),
    recordError = useRecordError(),
    store = useStore(),
    dispatch = useDispatch(),
    sessionKey = useOnboardingSessionKey(isSessionActive),
    [timedOutSession, setTimedOutSession] = React.useState(null),
    ref = React.useRef(new Set());
  React.useEffect(
    () => () => {
      for (let timerId of ref.current) clearTimeout(timerId);
      ref.current.clear();
    },
    []
  );
  React.useEffect(() => {
    var sessionState = onboardingSessionByStore.get(store);
    if (!sessionState) {
      sessionState = {
        slot: 0,
        email: "",
        active: false,
      };
      onboardingSessionByStore.set(store, sessionState);
    }
    if (isActive) {
      sessionState.active = true;
    } else {
      if (!(isSessionActive || (!sessionState.active && !sessionState.email))) {
        sessionState.slot += 1;
        sessionState.email = "";
        sessionState.active = false;
        setTimedOutSession(null);
        store.dispatch(onboardingPersonasApi.util.resetApiState());
      }
    }
  }, [isActive, isSessionActive, store]);
  enabled = React.useMemo(
    () =>
      isActive && client
        ? {
            sessionKey: sessionKey,
            client: client,
            recordError: recordError,
          }
        : skipToken,
    [isActive, client, recordError, sessionKey]
  );
  var getOnboardingPersonasQuery = useGetOnboardingPersonasQuery(enabled);
  React.useEffect(() => {
    if (!(!timedOutSession || (isActive && getOnboardingPersonasQuery.isFetching))) {
      setTimedOutSession(null);
    }
  }, [isActive, getOnboardingPersonasQuery.isFetching, timedOutSession]);
  var ensureLoaded = React.useCallback(
    async (signal) => {
      if (signal?.aborted || !isActive || !client) return false;
      let queryArg = {
          sessionKey: sessionKey,
          client: client,
          recordError: recordError,
        },
        queryState = onboardingPersonasApi.endpoints.getOnboardingPersonas.select(queryArg)(
          store.getState()
        );
      if (queryState.status === "fulfilled") return true;
      let error = queryState.error,
        forceRefetch = queryState.status === "rejected" && error?.reason === "fetch_failed";
      if (
        (queryState.status === "rejected" && !forceRefetch) ||
        timedOutSession?.key === sessionKey
      )
        return false;
      let startTimeMs = Date.now(),
        fetchPromise = dispatch(
          onboardingPersonasApi.endpoints.getOnboardingPersonas.initiate(queryArg, {
            subscribe: false,
            forceRefetch: forceRefetch,
          })
        )
          .unwrap()
          .then(
            () => true,
            () => false
          ),
        timeoutId,
        onAbort;
      try {
        return await Promise.race([
          fetchPromise,
          new Promise((resolve) => {
            onAbort = () => resolve(false);
            signal?.addEventListener("abort", onAbort, {
              once: true,
            });
            timeoutId = setTimeout(() => {
              if (timeoutId !== undefined) {
                ref.current.delete(timeoutId);
              }
              setTimedOutSession({
                key: sessionKey,
                waitMs: Math.max(0, Math.round(Date.now() - startTimeMs)),
              });
              resolve(false);
            }, 1500);
            ref.current.add(timeoutId);
          }),
        ]);
      } finally {
        undefined;
        if (timeoutId !== undefined) {
          clearTimeout(timeoutId);
          ref.current.delete(timeoutId);
        }
        if (onAbort) {
          signal?.removeEventListener("abort", onAbort);
        }
      }
    },
    [isActive, dispatch, client, recordError, sessionKey, store, timedOutSession?.key]
  );
  return React.useMemo(() => {
    if (!isActive)
      return {
        status: "idle",
        reason: undefined,
        waitMs: 0,
        personas: personas,
        customPersona: undefined,
        ensureLoaded: ensureLoaded,
      };
    if (!client)
      return {
        status: "unavailable",
        reason: "fetch_failed",
        waitMs: 0,
        personas: personas,
        customPersona: undefined,
        ensureLoaded: ensureLoaded,
      };
    if (
      !getOnboardingPersonasQuery.isFetching &&
      !getOnboardingPersonasQuery.isError &&
      getOnboardingPersonasQuery.data
    )
      return {
        status: "ready",
        reason: undefined,
        waitMs: getOnboardingPersonasQuery.data.waitMs,
        personas: getOnboardingPersonasQuery.data.personas,
        customPersona: getOnboardingPersonasQuery.data.customPersona,
        ensureLoaded: ensureLoaded,
      };
    if (timedOutSession?.key === sessionKey)
      return {
        status: "unavailable",
        reason: "timeout",
        waitMs: timedOutSession.waitMs,
        personas: personas,
        customPersona: undefined,
        ensureLoaded: ensureLoaded,
      };
    if (!getOnboardingPersonasQuery.isFetching && getOnboardingPersonasQuery.isError) {
      let error = getOnboardingPersonasQuery.error;
      return {
        status: "unavailable",
        reason: error.reason === "aborted" ? undefined : error.reason,
        waitMs: error.waitMs,
        personas: personas,
        customPersona: undefined,
        ensureLoaded: ensureLoaded,
      };
    }
    return {
      status: "loading",
      reason: undefined,
      waitMs: 0,
      personas: personas,
      customPersona: undefined,
      ensureLoaded: ensureLoaded,
    };
  }, [
    isActive,
    ensureLoaded,
    client,
    getOnboardingPersonasQuery.data,
    getOnboardingPersonasQuery.error,
    getOnboardingPersonasQuery.isError,
    getOnboardingPersonasQuery.isFetching,
    sessionKey,
    timedOutSession,
  ]);
}
export function selectSettingsNavigationTimestamp(state) {
  return state.settingsScreen?.navigationTimestamp ?? 0;
}
export function selectGeneralAdvancedExpanded(state) {
  return state.settingsScreen?.generalAdvancedExpanded;
}
export function selectAppearanceAdvancedExpanded(state) {
  return state.settingsScreen?.appearanceAdvancedExpanded ?? false;
}
function appendMessageHistoryEntry(historyEntries, entry) {
  if (historyEntries.length === 0 || historyEntries[historyEntries.length - 1] !== entry) {
    historyEntries.push(entry);
    if (historyEntries.length > 10) historyEntries.shift();
  }
}
function closeNewProjectState(newProjectState) {
  newProjectState.isOpen = false;
  newProjectState.backend = undefined;
  newProjectState.returnProject = undefined;
}
function toSeenNuxesMap(seenNuxUids) {
  return Object.fromEntries(seenNuxUids.map((item) => [item, true]));
}
function mapCascadeNuxConfig(rawConfig) {
  return {
    uid: rawConfig.uid,
    location: rawConfig.location,
    trigger: rawConfig.trigger,
    title: rawConfig.title,
    body: rawConfig.body,
    analyticsEventName: rawConfig.analyticsEventName,
    learnMoreUrl: rawConfig.learnMoreUrl ?? "",
    priority: rawConfig.priority,
    icon: rawConfig.icon,
    requiresIdleCascade: rawConfig.requiresIdleCascade,
    imageUrl: rawConfig.imageUrl,
    videoUrl: rawConfig.videoUrl,
    availableInteractions: rawConfig.availableInteractions,
    learnMoreButtonText: rawConfig.learnMoreButtonText,
    primaryCtaText: rawConfig.primaryCtaText,
    fileUrl: rawConfig.fileUrl,
    fileContent: rawConfig.fileContent,
    session: rawConfig.session,
    g1RedirectUrl: rawConfig.g1RedirectUrl,
  };
}
function createNuxSyncMiddleware() {
  async function fetchNuxConfigs(nuxService, dispatch, getState) {
    if (!isFetching) {
      isFetching = true;
      try {
        let fetchedConfigs = (await nuxService.getCascadeNuxes()).map(mapCascadeNuxConfig);
        for (let config of fetchedConfigs)
          map.set(config.uid, config.g1RedirectUrl ? "untilReload" : "persistent");
        dispatch(
          nuxesFetched({
            fetchedConfigs: fetchedConfigs,
            seenNuxUids: nuxService.seenNuxUidsProvider.getState(),
          })
        );
      } catch (error) {
        undefined;
        console.error("Failed to fetch NUX configs:", error);
        if (getState().nux.kind === 0) {
          dispatch(
            nuxesFetched({
              fetchedConfigs: [],
              seenNuxUids: nuxService.seenNuxUidsProvider.getState(),
            })
          );
        }
      } finally {
        isFetching = false;
      }
      nuxService = queuedUpdates;
      queuedUpdates = [];
      for (let queuedUpdate of nuxService) dispatch(nuxesUpdated(queuedUpdate));
    }
  }
  var activeNuxService = null,
    seenUidsSubscription = null,
    isFetching = false,
    map = new Map(),
    queuedUpdates = [],
    listenerMiddleware = createListenerMiddleware();
  listenerMiddleware.startListening({
    actionCreator: startNuxSync,
    effect: (startAction, { dispatch: dispatch }) => {
      seenUidsSubscription?.dispose();
      activeNuxService = startAction.payload;
      seenUidsSubscription = activeNuxService.seenNuxUidsProvider.onDidChange((seenNuxUids) => {
        dispatch(seenNuxesChanged(seenNuxUids));
      });
    },
  });
  listenerMiddleware.startListening({
    actionCreator: nuxesUpdated,
    effect: async (updateAction, { dispatch: dispatch, getState: getState }) => {
      let payload = updateAction.payload;
      if (activeNuxService)
        if (payload.kind === "refetch") await fetchNuxConfigs(activeNuxService, dispatch, getState);
        else if (payload.kind === "dismiss" || payload.kind === "reset")
          if (getState().nux.kind === 0) queuedUpdates.push(payload);
          else if (payload.kind === "reset") resetSeenNuxs(activeNuxService);
          else
            switch (map.get(payload.nuxId) ?? "persistent") {
              case "persistent":
                activeNuxService.dismissNux(payload.nuxId);
                break;
              case "untilReload":
                dispatch(nuxDismissedUntilReload(payload.nuxId));
            }
    },
  });
  return listenerMiddleware.middleware;
}
export function createAppStore(extraArgument = {}, reducer) {
  reducer = reducer?.extraRtkqApis ?? [];
  var rtkqApis = [
    vcsApi,
    repoInfoApi,
    api5,
    projectsApi,
    gerritApi,
    api,
    githubApi,
    lspApi,
    api2,
    api3,
    api4,
    commandPluginApi,
    agentScriptsApi,
    onboardingPersonasApi,
    runningItemsApi,
    mcpServerStatesApi,
    pluginConnectionsApi,
    api6,
    api7,
    api8,
    turnsApi,
    voiceChatsApi,
    battleWorktreeDiffApi,
    ...reducer,
  ];
  patchRtkqSubscriptionActions(...rtkqApis);
  reducer =
    reducer.length > 0
      ? combineReducers({
          ...rootReducers,
          ...Object.fromEntries(reducer.map((item) => [item.reducerPath, item.reducer])),
        })
      : defaultRootReducer;
  return configureStore({
    reducer: reducer,
    preloadedState: undefined,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: false,
        thunk: {
          extraArgument: extraArgument,
        },
      }).concat(
        createSidePanelRootScopeMiddleware(),
        ...rtkqApis.map((item) => item.middleware),
        createPluginAuthRefreshMiddleware(),
        createSummariesStreamMiddleware(),
        createOsNotificationsMiddleware(),
        createConversationViewingMiddleware(),
        createSidePanelPersistenceMiddleware(),
        createSidePanelV2PersistenceMiddleware(),
        createSidePanelQuestionSyncMiddleware(),
        createBattleSidePanelSyncMiddleware(),
        createCommentsPersistenceMiddleware(),
        createLayoutPersistenceMiddleware(),
        createInputDraftsPersistenceMiddleware(),
        createResourceSelectorPersistMiddleware(),
        createAgentScriptPersistenceMiddleware(),
        createModelSelectionPersistMiddleware(),
        createSidebarProjectsSyncMiddleware(),
        createDefaultModelOverrideMiddleware(),
        createCustomModelsSyncMiddleware(),
        createNuxSyncMiddleware(),
        createOnboardingSyncMiddleware()
      ),
  });
}
function createCancelablePromise(callback) {
  var cancellationTokenSource = new CancellationTokenSource(),
    thenable = callback(cancellationTokenSource.token),
    isCanceled = false,
    promise = new Promise((resolve, reject) => {
      var cancellationListener = cancellationTokenSource.token.onCancellationRequested(() => {
        isCanceled = true;
        cancellationListener.dispose();
        reject(new CancellationError());
      });
      Promise.resolve(thenable).then(
        (result) => {
          cancellationListener.dispose();
          cancellationTokenSource.dispose();
          if (isCanceled) {
            if (
              typeof result === "object" &&
              result !== null &&
              typeof result.dispose === "function" &&
              result.dispose.length === 0
            ) {
              result.dispose();
            }
          } else {
            resolve(result);
          }
        },
        (error) => {
          cancellationListener.dispose();
          cancellationTokenSource.dispose();
          reject(error);
        }
      );
    });
  return new (class {
    cancel() {
      cancellationTokenSource.cancel();
      cancellationTokenSource.dispose();
    }
    then(onFulfilled, onRejected) {
      return promise.then(onFulfilled, onRejected);
    }
    catch(onRejected) {
      return this.then(undefined, onRejected);
    }
    finally(onFinally) {
      return promise.finally(onFinally);
    }
  })();
}
export function promiseWithResolvers() {
  var resolve, reject;
  return {
    promise: new Promise((resolve2, reject2) => {
      resolve = resolve2;
      reject = reject2;
    }),
    resolve: resolve,
    reject: reject,
  };
}
export function timeout(millis, token) {
  return token
    ? new Promise((resolve, reject) => {
        var timer = setTimeout(() => {
            disposable.dispose();
            resolve();
          }, millis),
          disposable = token.onCancellationRequested(() => {
            clearTimeout(timer);
            disposable.dispose();
            reject(new CancellationError());
          });
      })
    : createCancelablePromise((cancelToken) => timeout(millis, cancelToken));
}
function mapAsyncIterable2(iterable, mapFn) {
  return new AsyncIterableObject(async (emitter) => {
    for await (let item of iterable) {
      emitter.emitOne(mapFn(item));
    }
  });
}
function filterAsyncIterable2(iterable, predicate) {
  return new AsyncIterableObject(async (emitter) => {
    for await (let item of iterable) {
      if (predicate(item)) {
        emitter.emitOne(item);
      }
    }
  });
}
async function asyncIterableToArray(iterable) {
  let result = [];
  for await (let item of iterable) {
    result.push(item);
  }
  return result;
}
function setFinalValue(_producerConsumer, _finalValue) {
  _producerConsumer._ensureNoFinalValue();
  _producerConsumer._finalValue = _finalValue;
  for (let consumer of _producerConsumer._unsatisfiedConsumers)
    _producerConsumer._resolveOrRejectDeferred(consumer, _finalValue);
  _producerConsumer._unsatisfiedConsumers.length = 0;
}
function mapAsyncIterableProducer(iterable, mapFn) {
  return new AsyncIterableProducer(async (emitter) => {
    for await (let item of iterable) {
      emitter.emitOne(mapFn(item));
    }
  });
}
function filterAsyncIterableProducer(iterable, predicate) {
  return new AsyncIterableProducer(async (emitter) => {
    for await (let item of iterable) {
      if (predicate(item)) {
        emitter.emitOne(item);
      }
    }
  });
}
function getMediaIconButtonClasses(surface, size) {
  surface = surface === "card" ? CARD_ICON_BUTTON_CLASSES : OVERLAY_ICON_BUTTON_CLASSES;
  return `${surface.base} ${size === "sm" ? surface.sm : surface.md}`;
}
export function usePortalContainer() {
  var context = React.useContext(PortalContainerContext);
  return context
    ? "current" in context
      ? (context.current ?? document.body)
      : context
    : document.body;
}
export function PortalContainerProvider({
  container: container,
  containerRef: containerRef,
  children: children,
}) {
  return (
    <PortalContainerContext.Provider
      value={containerRef !== undefined ? containerRef : (container ?? null)}
    >
      {children}
    </PortalContainerContext.Provider>
  );
}
export function createDownloadFeature(downloadBlob) {
  return {
    downloadBlob: downloadBlob,
    downloadText: (text, filename) =>
      downloadBlob(
        new Blob([text], {
          type: "application/octet-stream",
        }),
        filename
      ),
  };
}
export function decodeModalStackPosition(sheetStackPosition) {
  return sheetStackPosition < 0
    ? null
    : {
        stackIndex: Math.floor(sheetStackPosition / 2),
        aboveModal: sheetStackPosition % 2 === 1,
      };
}
function emptySubscribe() {
  return () => {};
}
function getInactiveModalPosition() {
  return -1;
}
function scheduleModalInteractionReset(delayMs = 0) {
  if (modalInteractionResetTimer !== undefined) {
    clearTimeout(modalInteractionResetTimer);
    modalInteractionResetTimer = undefined;
  }
  modalInteractionResetTimer = setTimeout(() => {
    lastModalClosingEvent = activeModalInputEvent = undefined;
    dismissedModalStackDepth = 0;
    if (modalPointerPhase === "awaiting_click") {
      modalDismissedStackDepth = 0;
      modalPointerPhase = "idle";
      isPointerOrTouchPress = false;
    }
    modalInteractionResetTimer = undefined;
    if (modalStack.length === 0 && modalPointerPhase === "idle") {
      syncModalStackListeners();
    }
  }, delayMs);
}
function syncModalStackListeners() {
  if (typeof window !== "undefined")
    if (
      modalStack.length === 0 &&
      modalPointerPhase === "idle" &&
      modalInteractionResetTimer === undefined
    ) {
      cleanupModalWindowListeners?.();
      lastModalClosingEvent = activeModalInputEvent = cleanupModalWindowListeners = undefined;
      modalDismissedStackDepth = dismissedModalStackDepth = 0;
      modalPointerPhase = "idle";
      isPointerOrTouchPress = false;
    } else if (modalStack.length !== 0 && !cleanupModalWindowListeners) {
      var handleWindowEvent = (event) => {
          activeModalInputEvent = event;
          if (event.type === "pointerdown") {
            modalDismissedStackDepth = 0;
            modalPointerPhase = "pressing";
            isPointerOrTouchPress = true;
          } else {
            if (event.type === "touchstart") {
              if (modalPointerPhase !== "pressing") {
                modalDismissedStackDepth = 0;
                modalPointerPhase = "pressing";
              }
              isPointerOrTouchPress = true;
            } else {
              if (event.type === "mousedown") {
                if (
                  modalPointerPhase === "pressing" ||
                  (modalPointerPhase === "awaiting_click" && isPointerOrTouchPress)
                ) {
                  if (modalInteractionResetTimer !== undefined) {
                    clearTimeout(modalInteractionResetTimer);
                    modalInteractionResetTimer = undefined;
                  }
                } else {
                  modalDismissedStackDepth = 0;
                  modalPointerPhase = "pressing";
                  isPointerOrTouchPress = false;
                }
              } else {
                if (
                  event.type === "pointerup" ||
                  event.type === "touchend" ||
                  event.type === "mouseup"
                ) {
                  if (modalPointerPhase === "pressing") {
                    modalPointerPhase = "awaiting_click";
                  }
                  if (modalPointerPhase === "awaiting_click") {
                    scheduleModalInteractionReset(
                      event.type === "touchend" ||
                        (event instanceof PointerEvent && event.pointerType === "touch")
                        ? 450
                        : 0
                    );
                  }
                } else {
                  if (
                    event.type === "click" ||
                    event.type === "pointercancel" ||
                    event.type === "touchcancel"
                  ) {
                    if (event.type === "click" && modalDismissedStackDepth > 0) {
                      lastModalClosingEvent = event;
                      dismissedModalStackDepth = Math.max(
                        dismissedModalStackDepth,
                        modalDismissedStackDepth
                      );
                      scheduleModalInteractionReset(0);
                    }
                    modalDismissedStackDepth = 0;
                    modalPointerPhase = "idle";
                    isPointerOrTouchPress = false;
                    if (modalStack.length === 0 && modalInteractionResetTimer === undefined) {
                      syncModalStackListeners();
                    }
                  } else {
                    if (event.type === "keydown" && modalPointerPhase !== "pressing") {
                      modalDismissedStackDepth = 0;
                      modalPointerPhase = "idle";
                    }
                  }
                }
              }
            }
          }
        },
        eventTypes =
          "keydown pointerdown touchstart mousedown pointerup touchend mouseup pointercancel touchcancel click".split(
            " "
          );
      for (let eventType of eventTypes) window.addEventListener(eventType, handleWindowEvent, true);
      cleanupModalWindowListeners = () => {
        for (let eventType of eventTypes)
          window.removeEventListener(eventType, handleWindowEvent, true);
      };
    }
}
function notifyModalStackListeners() {
  modalStackListeners.forEach((item) => {
    item();
  });
}
export function subscribeModalStack(listener) {
  modalStackListeners.add(listener);
  return () => {
    modalStackListeners.delete(listener);
  };
}
function pushModalStackEntry(entry) {
  modalStack = [...modalStack, entry];
  syncModalStackListeners();
  notifyModalStackListeners();
  return () => {
    var length = modalStack.length;
    modalStack = modalStack.filter((item) => item !== entry);
    if (modalStack.length < length) {
      let activeEvent =
        activeModalInputEvent !== undefined && activeModalInputEvent.eventPhase !== Event.NONE
          ? activeModalInputEvent
          : undefined;
      if (activeEvent !== undefined) {
        if (lastModalClosingEvent === activeEvent) {
          dismissedModalStackDepth = Math.max(dismissedModalStackDepth, length);
        } else {
          lastModalClosingEvent = activeEvent;
          dismissedModalStackDepth = length;
        }
        scheduleModalInteractionReset(
          activeEvent.type === "touchend" ||
            (activeEvent instanceof PointerEvent && activeEvent.pointerType === "touch")
            ? 450
            : 0
        );
      }
      if (modalStack.length === 0) {
        modalDismissedStackDepth = 0;
        modalPointerPhase = "idle";
        isPointerOrTouchPress = false;
      } else {
        if (modalPointerPhase !== "idle" && activeEvent?.type !== "keydown") {
          modalDismissedStackDepth = Math.max(modalDismissedStackDepth, length);
        }
      }
    }
    syncModalStackListeners();
    notifyModalStackListeners();
  };
}
export function getTopActiveModal() {
  for (let index = modalStack.length - 1; index >= 0; index--) {
    let kind = modalStack[index].kind ?? "modal";
    if (kind === "modal" || (kind === "sheet" && modalStack[index].getOnClose() !== undefined))
      return modalStack[index];
  }
}
export function hasBlockingModalOpen() {
  return modalStack.some(
    (item) => (item.kind ?? "modal") === "modal" && item.getOnClose() === undefined
  );
}
export function isBehindHigherModal(stackIndex, event) {
  return stackIndex < modalStack.length - 1
    ? true
    : event !== undefined && event === lastModalClosingEvent
      ? stackIndex < dismissedModalStackDepth - 1
      : event !== undefined &&
          modalDismissedStackDepth > 0 &&
          POINTER_RELEASE_EVENT_TYPES.has(event.type)
        ? stackIndex < modalDismissedStackDepth - 1
        : false;
}
export function useHasActiveModal(enabled) {
  return React.useSyncExternalStore(
    enabled ? subscribeModalStack : emptySubscribe,
    () => enabled && getTopActiveModal() !== undefined
  );
}
export function useModalStackEntry(open, current, kind) {
  var ref = React.useRef(current),
    [entry] = React.useState(() => ({
      getOnClose: () => ref.current,
      kind: kind,
    }));
  React.useLayoutEffect(() => {
    ref.current = current;
    entry.kind = kind;
  });
  React.useLayoutEffect(() => {
    if (open && kind !== "overlay") return pushModalStackEntry(entry);
  }, [entry, open, kind]);
  React.useEffect(() => {
    if (open && kind === "overlay") return pushModalStackEntry(entry);
  }, [entry, open, kind]);
  return React.useCallback(
    (event) => {
      var stackIndex = modalStack.lastIndexOf(entry);
      return stackIndex !== -1 && !isBehindHigherModal(stackIndex, event);
    },
    [entry]
  );
}
export function useSheetStackPosition(open2, current) {
  var ref = React.useRef(current);
  React.useLayoutEffect(() => {
    ref.current = current;
  });
  var [entry] = React.useState(() => ({
    getOnClose: () => ref.current,
    kind: "sheet",
  }));
  React.useLayoutEffect(() => {
    if (open2) return pushModalStackEntry(entry);
  }, [entry, open2]);
  return React.useSyncExternalStore(
    open2 ? subscribeModalStack : emptySubscribe,
    open2
      ? () => {
          var sheetIndex = modalStack.indexOf(entry);
          sheetIndex = sheetIndex === -1 ? modalStack.length : sheetIndex;
          var hasModalBelow = false;
          if (!hasModalBelow)
            for (let index = 0; index < sheetIndex; index++)
              if ((modalStack[index].kind ?? "modal") === "modal") {
                hasModalBelow = true;
                break;
              }
          return sheetIndex * 2 + (hasModalBelow ? 1 : 0);
        }
      : getInactiveModalPosition,
    getInactiveModalPosition
  );
}
export function hasOpenChildOverlay(element, current2) {
  if (!element) return false;
  var childOverlays = element.querySelectorAll(
    '[data-popup-open][aria-haspopup], [data-child-overlay-open], [data-side][data-open], [role="menu"][data-open], [role="dialog"][data-open], [role="alertdialog"][data-open]'
  );
  for (let index = 0; index < childOverlays.length; index++) {
    let overlay = childOverlays[index];
    if (overlay !== element && overlay !== current2) return true;
  }
  return false;
}
export function interceptOverlayDismiss(eventDetails, modalStackEntry, current, current2) {
  if (
    (eventDetails?.reason !== "escape-key" && eventDetails?.reason !== "outside-press") ||
    (modalStackEntry(eventDetails.event) && !hasOpenChildOverlay(current, current2))
  )
    return false;
  eventDetails.cancel?.();
  eventDetails.allowPropagation?.();
  return true;
}
export function isFocusableTarget(target) {
  if (
    !target ||
    !target.isConnected ||
    target === document.body ||
    target === document.documentElement ||
    target.matches(":disabled") ||
    !(target.tabIndex >= 0 || (target.isContentEditable && !target.hasAttribute("tabindex"))) ||
    getComputedStyle(target).visibility === "hidden"
  )
    return false;
  for (; target; target = target.parentElement)
    if (
      target.hasAttribute("inert") ||
      target.hasAttribute("hidden") ||
      getComputedStyle(target).display === "none"
    )
      return false;
  return true;
}
export function resolveFinalFocusTarget(target, current) {
  return isFocusableTarget(target) ? target : current?.isConnected ? current : false;
}
function handlePointerEnterWindow() {
  if (!isPointerInWindow) {
    isPointerInWindow = true;
    for (let listener of pointerInWindowListeners) listener();
  }
}
function handlePointerLeaveWindow() {
  if (isPointerInWindow) {
    isPointerInWindow = false;
    for (let listener of pointerInWindowListeners) listener();
  }
}
function handleWindowMouseOut(event) {
  if (
    !event.relatedTarget &&
    (event.clientX <= 0 ||
      event.clientY <= 0 ||
      event.clientX >= window.innerWidth ||
      event.clientY >= window.innerHeight)
  ) {
    handlePointerLeaveWindow();
  }
}
function handleDocumentDragLeave(event) {
  if (
    !event.relatedTarget ||
    event.clientX <= 0 ||
    event.clientY <= 0 ||
    event.clientX >= window.innerWidth ||
    event.clientY >= window.innerHeight
  ) {
    handlePointerLeaveWindow();
  }
}
function subscribePointerInWindow(listener) {
  if (pointerInWindowListeners.size === 0) {
    isPointerInWindow = true;
    document.addEventListener("mouseenter", handlePointerEnterWindow);
    document.addEventListener("mouseleave", handlePointerLeaveWindow);
    window.addEventListener("mouseout", handleWindowMouseOut);
    document.addEventListener("dragleave", handleDocumentDragLeave);
    document.addEventListener("dragenter", handlePointerEnterWindow);
  }
  pointerInWindowListeners.add(listener);
  return () => {
    pointerInWindowListeners.delete(listener);
    if (pointerInWindowListeners.size === 0) {
      document.removeEventListener("mouseenter", handlePointerEnterWindow);
      document.removeEventListener("mouseleave", handlePointerLeaveWindow);
      window.removeEventListener("mouseout", handleWindowMouseOut);
      document.removeEventListener("dragleave", handleDocumentDragLeave);
      document.removeEventListener("dragenter", handlePointerEnterWindow);
      isPointerInWindow = true;
    }
  };
}
function getPointerInWindowSnapshot() {
  return isPointerInWindow;
}
function getPointerInWindowServerSnapshot() {
  return true;
}
function handleWindowDragStart() {
  if (!isWindowDragging) {
    isWindowDragging = true;
    for (let listener of windowDragListeners) listener();
  }
}
function handleWindowDragEnd() {
  if (isWindowDragging) {
    isWindowDragging = false;
    for (let listener of windowDragListeners) listener();
  }
}
function subscribeWindowDrag(listener) {
  if (windowDragListeners.size === 0) {
    window.addEventListener("dragstart", handleWindowDragStart);
    window.addEventListener("dragend", handleWindowDragEnd);
    window.addEventListener("drop", handleWindowDragEnd);
  }
  windowDragListeners.add(listener);
  return () => {
    windowDragListeners.delete(listener);
    if (windowDragListeners.size === 0) {
      window.removeEventListener("dragstart", handleWindowDragStart);
      window.removeEventListener("dragend", handleWindowDragEnd);
      window.removeEventListener("drop", handleWindowDragEnd);
      isWindowDragging = false;
    }
  };
}
function getWindowDragSnapshot() {
  return isWindowDragging;
}
function getWindowDragServerSnapshot() {
  return false;
}
export function subscribeWindowFocus(listener) {
  window.addEventListener("focus", listener);
  window.addEventListener("blur", listener);
  document.addEventListener("visibilitychange", listener);
  return () => {
    window.removeEventListener("focus", listener);
    window.removeEventListener("blur", listener);
    document.removeEventListener("visibilitychange", listener);
  };
}
function getWindowFocusSnapshot() {
  return (
    typeof document !== "undefined" && document.visibilityState !== "hidden" && document.hasFocus()
  );
}
export function useWindowFocused() {
  return React.useSyncExternalStore(subscribeWindowFocus, getWindowFocusSnapshot);
}
export function useWindowHoverEnabled() {
  var windowFocused = useWindowFocused(),
    pointerInWindow = React.useSyncExternalStore(
      subscribePointerInWindow,
      getPointerInWindowSnapshot,
      getPointerInWindowServerSnapshot
    ),
    windowDragging = React.useSyncExternalStore(
      subscribeWindowDrag,
      getWindowDragSnapshot,
      getWindowDragServerSnapshot
    );
  return windowFocused && pointerInWindow && !windowDragging;
}
/*
Copyright 2019 Material-UI SAS
SPDX-License-Identifier: MIT
SPDX-License-Identifier: MIT
*/
function mergeObjects(style, overrides) {
  if (style && !overrides) return style;
  if (!style && overrides) return overrides;
  if (style || overrides)
    return {
      ...style,
      ...overrides,
    };
}
export function mergeProps(props1, props2, props3, props4, props5) {
  if (!(props3 || props4 || props5 || props1)) return createInitialMergedProps(props2);
  props1 = createInitialMergedProps(props1);
  if (props2) {
    props1 = mergePropsInto(props1, props2);
  }
  if (props3) {
    props1 = mergePropsInto(props1, props3);
  }
  if (props4) {
    props1 = mergePropsInto(props1, props4);
  }
  if (props5) {
    props1 = mergePropsInto(props1, props5);
  }
  return props1;
}
function createInitialMergedProps(props) {
  if (isPropsGetter(props))
    var mergedProps = {
      ...resolvePropsGetter(props, EMPTY_PROPS),
    };
  else {
    props = {
      ...props,
    };
    for (mergedProps in props) {
      let propValue = props[mergedProps];
      if (isEventHandler(mergedProps, propValue)) {
        props[mergedProps] = wrapPreventableHandler(propValue);
      }
    }
    mergedProps = props;
  }
  return mergedProps;
}
function mergePropsInto(merged, props) {
  if (isPropsGetter(props)) merged = resolvePropsGetter(props, merged);
  else if (props)
    for (let key in props) {
      let value = props[key];
      switch (key) {
        case "style":
          merged[key] = mergeObjects(merged.style, value);
          break;
        case "className":
          merged[key] = mergeClassNames(merged.className, value);
          break;
        default:
          merged[key] = isEventHandler(key, value) ? mergeEventHandlers(merged[key], value) : value;
      }
    }
  return merged;
}
function isEventHandler(propName, propValue) {
  var secondCharCode = propName.charCodeAt(1),
    thirdCharCode = propName.charCodeAt(2);
  return (
    propName.charCodeAt(0) === 111 &&
    secondCharCode === 110 &&
    thirdCharCode >= 65 &&
    thirdCharCode <= 90 &&
    (typeof propValue === "function" || typeof propValue === "undefined")
  );
}
function isPropsGetter(propsOrGetter) {
  return typeof propsOrGetter === "function";
}
function resolvePropsGetter(propsOrGetter, previousProps) {
  return isPropsGetter(propsOrGetter)
    ? propsOrGetter(previousProps)
    : (propsOrGetter ?? EMPTY_PROPS);
}
function mergeEventHandlers(existingHandler, nextHandler) {
  return nextHandler
    ? existingHandler
      ? (...args) => {
          var firstArg = args[0];
          if (isSyntheticEvent(firstArg)) {
            makeEventPreventable(firstArg);
            let result = nextHandler(...args);
            if (!firstArg.baseUIHandlerPrevented) {
              existingHandler?.(...args);
            }
            return result;
          }
          firstArg = nextHandler(...args);
          existingHandler?.(...args);
          return firstArg;
        }
      : wrapPreventableHandler(nextHandler)
    : existingHandler;
}
function wrapPreventableHandler(handler) {
  return handler
    ? (...args) => {
        var maybeEvent = args[0];
        if (isSyntheticEvent(maybeEvent)) {
          makeEventPreventable(maybeEvent);
        }
        return handler(...args);
      }
    : handler;
}
function makeEventPreventable(event) {
  event.preventBaseUIHandler = () => {
    event.baseUIHandlerPrevented = true;
  };
}
function mergeClassNames(className, otherClassName) {
  return otherClassName
    ? className
      ? otherClassName + " " + className
      : otherClassName
    : className;
}
function isSyntheticEvent(value) {
  return value != null && typeof value === "object" && "nativeEvent" in value;
}
export function setOpen() {}
function getReactElementRef(element) {
  if (!React.isValidElement(element)) return null;
  var props = element.props;
  return (majorVersion >= 19 ? props?.ref : element.ref) ?? null;
}
export function useRefWithInit(init, next) {
  var ref = React.useRef(UNINITIALIZED);
  if (ref.current === UNINITIALIZED) {
    ref.current = init(next);
  }
  return ref;
}
export function useMergedRefs(ref1, ref2, ref3, ref4) {
  var state = useRefWithInit(createMergedRefsState).current;
  if (!(
    state.refs[0] === ref1 &&
    state.refs[1] === ref2 &&
    state.refs[2] === ref3 &&
    state.refs[3] === ref4
  )) {
    updateMergedRefs(state, [ref1, ref2, ref3, ref4]);
  }
  return state.callback;
}
function createMergedRefsState() {
  return {
    callback: null,
    cleanup: null,
    refs: [],
  };
}
function haveRefsChanged(state, nextRefs) {
  return (
    state.refs.length !== nextRefs.length ||
    state.refs.some((ref, index) => ref !== nextRefs[index])
  );
}
function updateMergedRefs(state, refs) {
  state.refs = refs;
  if (refs.every((item) => item == null)) {
    state.callback = null;
  } else {
    state.callback = (current) => {
      if (state.cleanup) {
        state.cleanup();
        state.cleanup = null;
      }
      if (current != null) {
        let cleanups = Array(refs.length).fill(null);
        for (let index = 0; index < refs.length; index += 1) {
          var currentRef = refs[index];
          if (currentRef != null)
            switch (typeof currentRef) {
              case "function":
                currentRef = currentRef(current);
                if (typeof currentRef === "function") cleanups[index] = currentRef;
                break;
              case "object":
                currentRef.current = current;
            }
        }
        state.cleanup = () => {
          for (let index = 0; index < refs.length; index += 1) {
            let ref = refs[index];
            if (ref != null)
              switch (typeof ref) {
                case "function":
                  let refCleanup = cleanups[index];
                  if (typeof refCleanup === "function") refCleanup();
                  else ref(null);
                  break;
                case "object":
                  ref.current = null;
              }
          }
        };
      }
    };
  }
}
export function warn(...messages) {
  if (typeof process !== "undefined" && process.env && process.env.NODE_ENV !== "production") {
    messages = messages.join(" ");
    if (!warnedMessages.has(messages)) {
      warnedMessages.add(messages);
      console.warn(`Base UI: ${messages}`);
    }
  }
}
export function useRenderElement(element, componentProps, params = {}) {
  var render = componentProps.render;
  componentProps = useRenderElementProps(componentProps, params);
  if (params.enabled === false) render = null;
  else {
    params = params.state ?? activeTriggerProps;
    if (render) {
      if (typeof render === "function") {
        if (process.env.NODE_ENV !== "production") {
          element = render.name;
          if (
            element.length !== 0 &&
            COMPONENT_NAME_REGEX.test(element) &&
            LOWERCASE_CHAR_REGEX.test(element)
          )
            warn(
              `The \`render\` prop received a function named \`${element}\` that starts with an uppercase letter.`,
              "This usually means a React component was passed directly as `render={Component}`.",
              "Base UI calls `render` as a plain function, which can break the Rules of Hooks during reconciliation.",
              "If this is an intentional render callback, rename it to start with a lowercase letter.",
              "Use `render={<Component />}` or `render={(props) => <Component {...props} />}` instead.",
              "https://base-ui.com/r/invalid-render-prop"
            );
        }
        render = render(componentProps, params);
      } else {
        element = mergeProps(componentProps, render.props);
        element.ref = componentProps.ref;
        componentProps = render;
        if (componentProps?.$$typeof === REACT_LAZY_TYPE) {
          componentProps = React.Children.toArray(render)[0];
        }
        if (process.env.NODE_ENV !== "production" && !React.isValidElement(componentProps))
          throw Error(
            "Base UI: The `render` prop was provided an invalid React element as `React.isValidElement(render)` is `false`.\nA valid React element must be provided to the `render` prop because it is cloned with props to replace the default element.\nhttps://base-ui.com/r/invalid-render-prop"
          );
        render = React.cloneElement(componentProps, element);
      }
    } else if (element && typeof element === "string")
      render =
        element === "button" ? (
          <button type="button" {...componentProps} key={componentProps.key} />
        ) : element === "img" ? (
          <img alt="" {...componentProps} key={componentProps.key} />
        ) : (
          React.createElement(element, componentProps)
        );
    else throw Error("Base UI: Render element or function are not defined.");
  }
  return render;
}
function useRenderElementProps(componentProps, params = {}) {
  var c = componentProps.className,
    styleProp = componentProps.style;
  componentProps = componentProps.render;
  var {
    state = activeTriggerProps,
    ref: ref,
    props: props,
    stateAttributesMapping: stateAttributesMapping,
    enabled = true,
  } = params;
  params = enabled ? (typeof c === "function" ? c(state) : c) : undefined;
  styleProp = enabled
    ? typeof styleProp === "function"
      ? styleProp(state)
      : styleProp
    : undefined;
  if (enabled) {
    c = {};
    for (elementProps in state) {
      var m = state[elementProps];
      if (stateAttributesMapping?.hasOwnProperty(elementProps)) {
        m = stateAttributesMapping[elementProps](m);
        if (m != null) {
          Object.assign(c, m);
        }
      } else {
        if (m === true) {
          c[`data-${elementProps.toLowerCase()}`] = "";
        } else {
          if (m) {
            c[`data-${elementProps.toLowerCase()}`] = m.toString();
          }
        }
      }
    }
    var elementProps = c;
  } else elementProps = activeTriggerProps;
  if (enabled && props) {
    if (Array.isArray(props)) {
      if (props.length === 0) c = EMPTY_PROPS;
      else if (props.length === 1) c = createInitialMergedProps(props[0]);
      else
        for (c = createInitialMergedProps(props[0]), m = 1; m < props.length; m += 1)
          c = mergePropsInto(c, props[m]);
    } else c = mergeProps(undefined, props);
  } else c = undefined;
  elementProps = enabled ? (mergeObjects(elementProps, c) ?? {}) : activeTriggerProps;
  if (typeof document !== "undefined") {
    if (enabled) {
      if (Array.isArray(ref)) {
        componentProps = [elementProps.ref, getReactElementRef(componentProps), ...ref];
        c = useRefWithInit(createMergedRefsState).current;
        if (haveRefsChanged(c, componentProps)) {
          updateMergedRefs(c, componentProps);
        }
        elementProps.ref = c.callback;
      } else {
        elementProps.ref = useMergedRefs(elementProps.ref, getReactElementRef(componentProps), ref);
      }
    } else {
      useMergedRefs(null, null);
    }
  }
  if (!enabled) return activeTriggerProps;
  if (params !== undefined) {
    elementProps.className = mergeClassNames(elementProps.className, params);
  }
  if (styleProp !== undefined) {
    elementProps.style = mergeObjects(elementProps.style, styleProp);
  }
  return elementProps;
}
export function usePopoverPositionerContext() {
  var context = React.useContext(PopoverPositionerContext);
  if (!context)
    throw Error(
      "Base UI: PopoverPositionerContext is missing. PopoverPositioner parts must be placed within <Popover.Positioner>."
    );
  return context;
}
export function usePopoverRootContext(optional) {
  var context = React.useContext(PopoverRootContext);
  if (context === undefined && !optional)
    throw Error(
      "Base UI: PopoverRootContext is missing. Popover parts must be placed within <Popover.Root>."
    );
  return context;
}
export function createChangeEventDetails(reason, event, trigger, customProperties) {
  var canceled = false,
    propagationAllowed = false;
  customProperties = customProperties ?? activeTriggerProps;
  return {
    reason: reason,
    event: event ?? new Event("base-ui"),
    cancel() {
      canceled = true;
    },
    allowPropagation() {
      propagationAllowed = true;
    },
    get isCanceled() {
      return canceled;
    },
    get isPropagationAllowed() {
      return propagationAllowed;
    },
    trigger: trigger,
    ...customProperties,
  };
}
export function createGenericEventDetails(reason, customProperties) {
  customProperties = customProperties ?? activeTriggerProps;
  return {
    reason: reason,
    event: new Event("base-ui"),
    ...customProperties,
  };
}
export function useCompositeRootContext(optional = false) {
  var context = React.useContext(CompositeRootContext);
  if (context === undefined && !optional)
    throw Error(
      "Base UI: CompositeRootContext is missing. Composite parts must be placed within <Composite.Root>."
    );
  return context;
}
function useFocusableWhenDisabled(params) {
  var {
      focusableWhenDisabled: focusableWhenDisabled,
      disabled: disabled,
      composite = false,
      tabIndex = 0,
      isNativeButton: isNativeButton,
    } = params,
    isFocusableComposite = composite && focusableWhenDisabled !== false,
    isNonFocusableComposite = composite && focusableWhenDisabled === false;
  return {
    props: React.useMemo(() => {
      var computedProps = {
        onKeyDown(event) {
          if (disabled && focusableWhenDisabled && event.key !== "Tab") {
            event.preventDefault();
          }
        },
      };
      if (!composite) {
        computedProps.tabIndex = tabIndex;
        if (!isNativeButton && disabled) {
          computedProps.tabIndex = focusableWhenDisabled ? tabIndex : -1;
        }
      }
      if (
        (isNativeButton && (focusableWhenDisabled || isFocusableComposite)) ||
        (!isNativeButton && disabled)
      )
        computedProps["aria-disabled"] = disabled;
      if (!(!isNativeButton || (focusableWhenDisabled && !isNonFocusableComposite))) {
        computedProps.disabled = disabled;
      }
      return computedProps;
    }, [
      composite,
      disabled,
      focusableWhenDisabled,
      isFocusableComposite,
      isNonFocusableComposite,
      isNativeButton,
      tabIndex,
    ]),
  };
}
export function baseUiError(...messages) {
  if (typeof process !== "undefined" && process.env && process.env.NODE_ENV !== "production") {
    messages = messages.join(" ");
    if (!loggedBaseUiErrors.has(messages)) {
      loggedBaseUiErrors.add(messages);
      console.error(`Base UI: ${messages}`);
    }
  }
}
export function useStableCallback(next) {
  var state = useRefWithInit(createStableCallbackState).current;
  state.next = next;
  useSafeInsertionEffect(state.effect);
  return state.trampoline;
}
function createStableCallbackState() {
  var state = {
    next: undefined,
    callback: callback,
    trampoline: (...args) => state.callback?.(...args),
    effect: () => {
      state.callback = state.next;
    },
  };
  return state;
}
function callback() {
  if (process.env.NODE_ENV !== "production")
    throw Error("Base UI: Cannot call an event handler while rendering.");
}
/*
Copyright 2021 Floating UI contributors
SPDX-License-Identifier: MIT
*/
function hasWindow() {
  return typeof window !== "undefined";
}
export function getNodeName(node) {
  return isNode(node) ? (node.nodeName || "").toLowerCase() : "#document";
}
export function getWindow(node) {
  return node?.ownerDocument?.defaultView || window;
}
export function getDocumentElement(nodeOrWindow) {
  return (
    (isNode(nodeOrWindow) ? nodeOrWindow.ownerDocument : nodeOrWindow.document) || window.document
  )?.documentElement;
}
export function isNode(value) {
  return hasWindow() ? value instanceof Node || value instanceof getWindow(value).Node : false;
}
export function isElement(value) {
  return hasWindow()
    ? value instanceof Element || value instanceof getWindow(value).Element
    : false;
}
export function isHTMLElement2(value) {
  return hasWindow()
    ? value instanceof HTMLElement || value instanceof getWindow(value).HTMLElement
    : false;
}
export function isShadowRoot(value) {
  return hasWindow() && typeof ShadowRoot !== "undefined"
    ? value instanceof ShadowRoot || value instanceof getWindow(value).ShadowRoot
    : false;
}
export function isOverflowElement(element) {
  var {
    overflow: overflow,
    overflowX: overflowX,
    overflowY: overflowY,
    display: display,
  } = getElementComputedStyle(element);
  return (
    /auto|scroll|overlay|hidden|clip/.test(overflow + overflowY + overflowX) &&
    display !== "inline" &&
    display !== "contents"
  );
}
export function isTopLayer(element) {
  try {
    if (element.matches(":popover-open")) return true;
  } catch (error) {}
  try {
    return element.matches(":modal");
  } catch (error) {
    return false;
  }
}
export function isContainingBlock(elementOrCss) {
  elementOrCss = isElement(elementOrCss) ? getElementComputedStyle(elementOrCss) : elementOrCss;
  return (
    isCssValueNotNone(elementOrCss.transform) ||
    isCssValueNotNone(elementOrCss.translate) ||
    isCssValueNotNone(elementOrCss.scale) ||
    isCssValueNotNone(elementOrCss.rotate) ||
    isCssValueNotNone(elementOrCss.perspective) ||
    (!isWebKit2() &&
      (isCssValueNotNone(elementOrCss.backdropFilter) || isCssValueNotNone(elementOrCss.filter))) ||
    willChangeContainingBlockRe.test(elementOrCss.willChange || "") ||
    containContainingBlockRe.test(elementOrCss.contain || "")
  );
}
export function isWebKit2() {
  if (isWebKitCache == null) {
    isWebKitCache =
      typeof CSS !== "undefined" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none");
  }
  return isWebKitCache;
}
export function isLastTraversableNode(node) {
  return /^(html|body|#document)$/.test(getNodeName(node));
}
export function getElementComputedStyle(element) {
  return getWindow(element).getComputedStyle(element);
}
export function getNodeScroll(nodeOrWindow) {
  return isElement(nodeOrWindow)
    ? {
        scrollLeft: nodeOrWindow.scrollLeft,
        scrollTop: nodeOrWindow.scrollTop,
      }
    : {
        scrollLeft: nodeOrWindow.scrollX,
        scrollTop: nodeOrWindow.scrollY,
      };
}
export function getParentNode(node) {
  if (getNodeName(node) === "html") return node;
  node =
    node.assignedSlot ||
    node.parentNode ||
    (isShadowRoot(node) && node.host) ||
    getDocumentElement(node);
  return isShadowRoot(node) ? node.host : node;
}
function getNearestOverflowAncestor(node) {
  var parentNode = getParentNode(node);
  return isLastTraversableNode(parentNode)
    ? (node.ownerDocument || node).body
    : isHTMLElement2(parentNode) && isOverflowElement(parentNode)
      ? parentNode
      : getNearestOverflowAncestor(parentNode);
}
export function getOverflowAncestors(node, list = [], traverseIframes = true) {
  var nearestOverflowAncestor = getNearestOverflowAncestor(node),
    win = getWindow(nearestOverflowAncestor);
  return nearestOverflowAncestor === node.ownerDocument?.body
    ? ((node = getFrameElement(win)),
      list.concat(
        win,
        win.visualViewport || [],
        isOverflowElement(nearestOverflowAncestor) ? nearestOverflowAncestor : [],
        node && traverseIframes ? getOverflowAncestors(node) : []
      ))
    : list.concat(
        nearestOverflowAncestor,
        getOverflowAncestors(nearestOverflowAncestor, [], traverseIframes)
      );
}
export function getFrameElement(win) {
  return win.parent && Object.getPrototypeOf(win.parent) ? win.frameElement : null;
}
export function useButton(getButtonProps = {}) {
  var {
      disabled = false,
      focusableWhenDisabled: focusableWhenDisabled,
      tabIndex = 0,
      native = true,
      composite: composite,
    } = getButtonProps,
    ref = React.useRef(null);
  getButtonProps = useCompositeRootContext(true);
  var composite2 = composite ?? getButtonProps !== undefined,
    { props: props } = useFocusableWhenDisabled({
      focusableWhenDisabled: focusableWhenDisabled,
      disabled: disabled,
      composite: composite2,
      tabIndex: tabIndex,
      isNativeButton: native,
    });
  if (process.env.NODE_ENV !== "production") {
    React.useEffect(() => {
      if (ref.current) {
        var isButton = isButtonElement(ref.current);
        if (native) {
          if (!isButton) {
            isButton = SafeReact.captureOwnerStack?.() || "";
            baseUiError(
              `${"A component that acts as a button expected a native <button> because the `nativeButton` prop is true. Rendering a non-<button> removes native button semantics, which can impact forms and accessibility. Use a real <button> in the `render` prop, or set `nativeButton` to `false`."}${isButton}`
            );
          }
        } else {
          if (isButton) {
            isButton = SafeReact.captureOwnerStack?.() || "";
            baseUiError(
              `${"A component that acts as a button expected a non-<button> because the `nativeButton` prop is false. Rendering a <button> keeps native behavior while Base UI applies non-native attributes and handlers, which can add unintended extra attributes (such as `role` or `aria-disabled`). Use a non-<button> in the `render` prop, or set `nativeButton` to `true`."}${isButton}`
            );
          }
        }
      }
    }, [native]);
  }
  var updateDisabled = React.useCallback(() => {
    var element = ref.current;
    if (
      isButtonElement(element) &&
      composite2 &&
      disabled &&
      props.disabled === undefined &&
      element.disabled
    ) {
      element.disabled = false;
    }
  }, [disabled, props.disabled, composite2]);
  useIsoLayoutEffect(updateDisabled, [updateDisabled]);
  getButtonProps = React.useCallback(
    (externalProps = {}) => {
      var {
        onClick: onClick,
        onMouseDown: onMouseDown,
        onKeyUp: onKeyUp,
        onKeyDown: onKeyDown,
        onPointerDown: onPointerDown,
        ...restProps
      } = externalProps;
      return mergeProps(
        {
          onClick(event) {
            if (disabled) {
              event.preventDefault();
            } else {
              onClick?.(event);
            }
          },
          onMouseDown(event) {
            if (!disabled) {
              onMouseDown?.(event);
            }
          },
          onKeyDown(event) {
            if (
              !disabled &&
              (makeEventPreventable(event), onKeyDown?.(event), !event.baseUIHandlerPrevented)
            ) {
              var isCurrentTarget = event.target === event.currentTarget,
                currentTarget = event.currentTarget,
                isButton = isButtonElement(currentTarget),
                isValidLink = !native && !(currentTarget?.tagName !== "A" || !currentTarget?.href),
                shouldHandleKeyActivation = isCurrentTarget && (native ? isButton : !isValidLink),
                isEnterKey = event.key === "Enter",
                isSpaceKey = event.key === " ",
                elementRole = currentTarget.getAttribute("role");
              elementRole =
                elementRole?.startsWith("menuitem") ||
                elementRole === "option" ||
                elementRole === "gridcell";
              if (isCurrentTarget && composite2 && isSpaceKey) {
                if (!(event.defaultPrevented && elementRole)) {
                  event.preventDefault();
                  if (isValidLink || (native && isButton)) {
                    currentTarget.click();
                    event.preventBaseUIHandler();
                  } else {
                    if (shouldHandleKeyActivation) {
                      onClick?.(event);
                      event.preventBaseUIHandler();
                    }
                  }
                }
              } else {
                if (shouldHandleKeyActivation) {
                  if (!(native || (!isSpaceKey && !isEnterKey))) {
                    event.preventDefault();
                  }
                  if (!native && isEnterKey) {
                    onClick?.(event);
                  }
                }
              }
            }
          },
          onKeyUp(event) {
            if (!disabled) {
              makeEventPreventable(event);
              onKeyUp?.(event);
              if (
                event.target === event.currentTarget &&
                native &&
                composite2 &&
                isButtonElement(event.currentTarget) &&
                event.key === " "
              ) {
                event.preventDefault();
              } else {
                if (!(
                  event.baseUIHandlerPrevented ||
                  event.target !== event.currentTarget ||
                  native ||
                  composite2 ||
                  event.key !== " "
                )) {
                  onClick?.(event);
                }
              }
            }
          },
          onPointerDown(event) {
            if (disabled) {
              event.preventDefault();
            } else {
              onPointerDown?.(event);
            }
          },
        },
        native
          ? {
              type: "button",
            }
          : {
              role: "button",
            },
        props,
        restProps
      );
    },
    [disabled, props, composite2, native]
  );
  var buttonRef = useStableCallback((current) => {
    ref.current = current;
    updateDisabled();
  });
  return {
    getButtonProps: getButtonProps,
    buttonRef: buttonRef,
  };
}
function isButtonElement(element) {
  return isHTMLElement2(element) && element.tagName === "BUTTON";
}
export function useClosePart() {
  var [count, setCount] = React.useState(0),
    register = useStableCallback(() => {
      setCount((prevCount) => prevCount + 1);
      return () => {
        setCount((prevCount) => Math.max(0, prevCount - 1));
      };
    });
  return {
    context: React.useMemo(
      () => ({
        register: register,
      }),
      [register]
    ),
    hasClosePart: count > 0,
  };
}
export function ClosePartProvider(props) {
  return (
    <ClosePartContext.Provider value={props.value}>{props.children}</ClosePartContext.Provider>
  );
}
function useRegisterClosePart() {
  var context = React.useContext(ClosePartContext);
  useIsoLayoutEffect(() => context?.register(), [context]);
}
function useLegacyId(idOverride, prefix = "mui") {
  var [defaultId, setDefaultId] = React.useState(idOverride);
  idOverride = idOverride || defaultId;
  React.useEffect(() => {
    if (defaultId == null) {
      globalId += 1;
      setDefaultId(`${prefix}-${globalId}`);
    }
  }, [defaultId, prefix]);
  return idOverride;
}
export function usePrefixedId(idOverride, prefix) {
  if (useId !== undefined) {
    let reactId = useId();
    return idOverride ?? (prefix ? `${prefix}-${reactId}` : reactId);
  }
  return useLegacyId(idOverride, prefix);
}
export function useBaseUiId(idOverride) {
  return usePrefixedId(idOverride, "base-ui");
}
export function activeElement(doc) {
  for (doc = doc.activeElement; doc?.shadowRoot?.activeElement != null;)
    doc = doc.shadowRoot.activeElement;
  return doc;
}
export function contains(parentNode, childNode) {
  if (!parentNode || !childNode) return false;
  var rootNode = childNode.getRootNode?.();
  if (parentNode.contains(childNode)) return true;
  if (rootNode && isShadowRoot(rootNode))
    for (; childNode;) {
      if (parentNode === childNode) return true;
      childNode = childNode.parentNode || childNode.host;
    }
  return false;
}
export function getTarget(event) {
  return "composedPath" in event ? event.composedPath()[0] : event.target;
}
function getUserAgent() {
  if (!hasNavigator) return "";
  var userAgentData = navigator.userAgentData;
  return userAgentData && Array.isArray(userAgentData.brands)
    ? userAgentData.brands
        .map(({ brand: brand, version: version }) => `${brand}/${version}`)
        .join(" ")
    : navigator.userAgent;
}
export function isRelatedTargetInsideEnabledTrigger(relatedTarget, triggerElements) {
  if (!isElement(relatedTarget)) return false;
  if (triggerElements.elementsSet.has(relatedTarget))
    return !relatedTarget.hasAttribute("data-trigger-disabled");
  for (let [, triggerElement] of triggerElements.entries()) {
    triggerElements = triggerElement;
    if (contains(triggerElements, relatedTarget))
      return !triggerElements.hasAttribute("data-trigger-disabled");
  }
  return false;
}
export function isEventTargetWithin(event, node) {
  return node == null
    ? false
    : "composedPath" in event
      ? event.composedPath().includes(node)
      : event.target != null && node.contains(event.target);
}
export function isTypeableElement(element) {
  return (
    isHTMLElement2(element) &&
    element.matches(
      "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])"
    )
  );
}
export function isInteractiveElement(element) {
  return (
    element?.closest(
      "button,a[href],[role=\"button\"],select,[tabindex]:not([tabindex=\"-1\"]),input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])"
    ) != null
  );
}
export function isTypeableCombobox(element) {
  return element
    ? element.getAttribute("role") === "combobox" && isTypeableElement(element)
    : false;
}
export function matchesFocusVisible(element) {
  if (!element || isJSDOM) return true;
  try {
    return element.matches(":focus-visible");
  } catch (error) {
    return true;
  }
}
export function getFloatingFocusElement(floatingElement) {
  return floatingElement
    ? floatingElement.hasAttribute("data-base-ui-focusable")
      ? floatingElement
      : floatingElement.querySelector("[data-base-ui-focusable]") || floatingElement
    : null;
}
export function stopEvent(event) {
  event.preventDefault();
  event.stopPropagation();
}
export function isVirtualClick(nativeEvent) {
  return nativeEvent.pointerType === "" && nativeEvent.isTrusted
    ? true
    : isAndroid && nativeEvent.pointerType
      ? nativeEvent.type === "click" && nativeEvent.buttons === 1
      : nativeEvent.detail === 0 && !nativeEvent.pointerType;
}
export function isVirtualPointerEvent(nativeEvent) {
  return isJSDOM
    ? false
    : (!isAndroid && nativeEvent.width === 0 && nativeEvent.height === 0) ||
        (isAndroid &&
          nativeEvent.width === 1 &&
          nativeEvent.height === 1 &&
          nativeEvent.pressure === 0 &&
          nativeEvent.detail === 0 &&
          nativeEvent.pointerType === "mouse") ||
        (nativeEvent.width < 1 &&
          nativeEvent.height < 1 &&
          nativeEvent.pressure === 0 &&
          nativeEvent.detail === 0 &&
          nativeEvent.pointerType === "touch");
}
export function isMouseLikePointerType(pointerType, strict) {
  var values = ["mouse", "pen"];
  if (!strict) {
    values.push("", undefined);
  }
  return values.includes(pointerType);
}
export function getDelay(current, prop, pointerType) {
  current =
    pointerType == null || isMouseLikePointerType(pointerType)
      ? typeof current === "function"
        ? current()
        : current
      : 0;
  return typeof current === "number" ? current : current?.[prop];
}
export function getRestMs(current) {
  return typeof current === "function" ? current() : current;
}
export function isClickLikeOpenEvent(type, interactedInside) {
  return interactedInside || type === "click" || type === "mousedown";
}
export function createTimeout() {
  return new Timeout();
}
export function useTimeout() {
  var timer = useRefWithInit(createTimeout).current;
  React.useEffect(timer.disposeEffect, EMPTY);
  return timer;
}
export function FloatingDelayGroup(props) {
  var { children: children, delay: delay, timeoutMs = 0 } = props,
    delayRef = React.useRef(delay),
    initialDelayRef = React.useRef(delay),
    currentIdRef = React.useRef(null),
    currentContextRef = React.useRef(null),
    timeout = useTimeout();
  return (
    <FloatingDelayGroupContext.Provider
      value={React.useMemo(
        () => ({
          hasProvider: true,
          delayRef: delayRef,
          initialDelayRef: initialDelayRef,
          currentIdRef: currentIdRef,
          timeoutMs: timeoutMs,
          currentContextRef: currentContextRef,
          timeout: timeout,
        }),
        [timeoutMs, timeout]
      )}
    >
      {children}
    </FloatingDelayGroupContext.Provider>
  );
}
export function useDelayGroup(
  context,
  options = {
    open: false,
  }
) {
  var open = options.open,
    store = "rootStore" in context ? context.rootStore : context,
    current = store.useState("floatingId");
  context = React.useContext(FloatingDelayGroupContext);
  var currentIdRef = context.currentIdRef,
    delayRef = context.delayRef,
    timeoutMs = context.timeoutMs,
    initialDelayRef = context.initialDelayRef,
    currentContextRef = context.currentContextRef,
    hasProvider = context.hasProvider,
    timeout = context.timeout,
    [isInstantPhase, setIsInstantPhase] = React.useState(false);
  useIsoLayoutEffect(() => {
    function reset() {
      setIsInstantPhase(false);
      currentContextRef.current?.setIsInstantPhase(false);
      currentIdRef.current = null;
      currentContextRef.current = null;
      delayRef.current = initialDelayRef.current;
    }
    if (currentIdRef.current && !open && currentIdRef.current === current) {
      setIsInstantPhase(false);
      if (timeoutMs) {
        timeout.start(timeoutMs, () => {
          if (!(
            store.select("open") ||
            (currentIdRef.current && currentIdRef.current !== current)
          )) {
            reset();
          }
        });
        return () => {
          timeout.clear();
        };
      }
      reset();
    }
  }, [
    open,
    current,
    currentIdRef,
    delayRef,
    timeoutMs,
    initialDelayRef,
    currentContextRef,
    timeout,
    store,
  ]);
  useIsoLayoutEffect(() => {
    if (open) {
      var currentContext = currentContextRef.current,
        currentId = currentIdRef.current;
      timeout.clear();
      currentContextRef.current = {
        onOpenChange: store.setOpen,
        setIsInstantPhase: setIsInstantPhase,
      };
      currentIdRef.current = current;
      delayRef.current = {
        open: 0,
        close: getDelay(initialDelayRef.current, "close"),
      };
      if (currentId !== null && currentId !== current) {
        setIsInstantPhase(true);
        currentContext?.setIsInstantPhase(true);
        currentContext?.onOpenChange(false, createChangeEventDetails("none"));
      } else {
        setIsInstantPhase(false);
        currentContext?.setIsInstantPhase(false);
      }
    }
  }, [open, current, store, currentIdRef, delayRef, initialDelayRef, currentContextRef, timeout]);
  useIsoLayoutEffect(
    () => () => {
      currentContextRef.current = null;
    },
    [currentContextRef]
  );
  return React.useMemo(
    () => ({
      hasProvider: hasProvider,
      delayRef: delayRef,
      isInstantPhase: isInstantPhase,
    }),
    [hasProvider, delayRef, isInstantPhase]
  );
}
export function createAttribute(attributeName) {
  return `data-base-ui-${attributeName}`;
}
export function evaluate(options, state) {
  return typeof options === "function" ? options(state) : options;
}
export function getSide(placement) {
  return placement.split("-")[0];
}
export function getAlignment(placement) {
  return placement.split("-")[1];
}
export function getOppositeAxis(axis) {
  return axis === "x" ? "y" : "x";
}
export function getAxisLength(oppositeAxis) {
  return oppositeAxis === "y" ? "height" : "width";
}
export function getSideAxis(placement) {
  placement = placement[0];
  return placement === "t" || placement === "b" ? "y" : "x";
}
export function getAlignmentSides(placement, rects, isRtl = false) {
  var alignment = getAlignment(placement),
    oppositeAxis = getOppositeAxis(getSideAxis(placement));
  placement = getAxisLength(oppositeAxis);
  isRtl =
    oppositeAxis === "x"
      ? alignment === (isRtl ? "end" : "start")
        ? "right"
        : "left"
      : alignment === "start"
        ? "bottom"
        : "top";
  if (rects.reference[placement] > rects.floating[placement]) {
    isRtl = getOppositePlacement(isRtl);
  }
  return [isRtl, getOppositePlacement(isRtl)];
}
export function getExpandedPlacements(initialPlacement) {
  var oppositePlacement = getOppositePlacement(initialPlacement);
  return [
    getOppositeAlignmentPlacement(initialPlacement),
    oppositePlacement,
    getOppositeAlignmentPlacement(oppositePlacement),
  ];
}
function getOppositeAlignmentPlacement(placement) {
  return placement.includes("start")
    ? placement.replace("start", "end")
    : placement.replace("end", "start");
}
function getOppositeAxisSides(side, isStart, isRtl) {
  switch (side) {
    case "top":
    case "bottom":
      return isRtl
        ? isStart
          ? rightLeftSides
          : leftRightSides
        : isStart
          ? leftRightSides
          : rightLeftSides;
    case "left":
    case "right":
      return isStart ? topBottomSides : bottomTopSides;
    default:
      return [];
  }
}
export function getOppositeAxisPlacements(
  initialPlacement,
  flipAlignment,
  fallbackAxisSideDirection,
  isRtl
) {
  var alignment = getAlignment(initialPlacement);
  initialPlacement = getOppositeAxisSides(
    getSide(initialPlacement),
    fallbackAxisSideDirection === "start",
    isRtl
  );
  if (alignment) {
    initialPlacement = initialPlacement.map((item) => `${item}-${alignment}`);
    if (flipAlignment) {
      initialPlacement = initialPlacement.concat(
        initialPlacement.map(getOppositeAlignmentPlacement)
      );
    }
  }
  return initialPlacement;
}
export function getOppositePlacement(placement) {
  var side = getSide(placement);
  return oppositeSideMap[side] + placement.slice(side.length);
}
export function getPaddingObject(top) {
  return typeof top !== "number"
    ? {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        ...top,
      }
    : {
        top: top,
        right: top,
        bottom: top,
        left: top,
      };
}
export function rectToClientRect(height) {
  var left = height.x,
    top = height.y,
    width = height.width;
  height = height.height;
  return {
    width: width,
    height: height,
    top: top,
    left: left,
    right: left + width,
    bottom: top + height,
    x: left,
    y: top,
  };
}
export function isIndexOutOfListBounds(list, index) {
  return index < 0 || index >= list.length;
}
export function getMaxListIndex(listRef, disabledIndices) {
  return findNonDisabledIndex(listRef.current, {
    decrement: true,
    startingIndex: listRef.current.length,
    disabledIndices: disabledIndices,
  });
}
export function findNonDisabledIndex(
  list,
  { startingIndex = -1, decrement = false, disabledIndices: disabledIndices, amount = 1 } = {}
) {
  do startingIndex += decrement ? -amount : amount;
  while (
    startingIndex >= 0 &&
    startingIndex <= list.length - 1 &&
    isListIndexDisabled(list, startingIndex, disabledIndices)
  );
  return startingIndex;
}
export function getGridNavigatedIndex(
  list,
  {
    event: event,
    orientation: orientation,
    loopFocus: loopFocus,
    onLoop: onLoop,
    rtl: rtl,
    cols: cols,
    disabledIndices: disabledIndices,
    minIndex: minIndex,
    maxIndex: maxIndex,
    prevIndex: startingIndex,
    stopEvent: stopEvent2 = false,
  }
) {
  var nextIndex = startingIndex,
    direction;
  if (event.key === "ArrowUp") {
    direction = "up";
  } else {
    if (event.key === "ArrowDown") {
      direction = "down";
    }
  }
  if (direction) {
    let rows = [],
      rowIndexByItem = [],
      hasRows = false,
      nonNullCount = 0,
      currentRowEl = null,
      currentRowIndex = -1;
    list.forEach((item, index) => {
      if (item != null) {
        nonNullCount += 1;
        if ((item = item.closest('[role="row"]'))) {
          hasRows = true;
        }
        if (item !== currentRowEl || currentRowIndex === -1) {
          currentRowEl = item;
          currentRowIndex += 1;
          rows[currentRowIndex] = [];
        }
        rows[currentRowIndex].push(index);
        rowIndexByItem[index] = currentRowIndex;
      }
    });
    let hasUnevenRows = false;
    nextIndex = 0;
    if (hasRows)
      for (var u of rows) {
        let length = u.length;
        if (length > nextIndex) {
          nextIndex = length;
        }
        if (length !== cols) {
          hasUnevenRows = true;
        }
      }
    let isSparseGrid = hasUnevenRows && nonNullCount < list.length,
      amount = nextIndex || cols;
    nextIndex = (dir) => {
      if (isSparseGrid && startingIndex !== -1) {
        var colIndex = startingIndex % amount;
        dir = dir === "up" ? -amount : amount;
        var lastRowStart = maxIndex - (maxIndex % amount),
          rowCount = floor(maxIndex / amount) + 1;
        for (
          let rowStart = startingIndex - colIndex + dir, rowStep = 0;
          rowStep < rowCount;
          rowStep += 1, rowStart += dir
        ) {
          if (rowStart < 0 || rowStart > maxIndex) {
            if (!loopFocus) break;
            rowStart = rowStart < 0 ? lastRowStart : 0;
          }
          var cellIndex = Math.min(rowStart + amount - 1, maxIndex);
          for (
            cellIndex = Math.min(rowStart + colIndex, cellIndex);
            cellIndex >= rowStart;
            --cellIndex
          )
            if (!isListIndexDisabled(list, cellIndex, disabledIndices)) return cellIndex;
        }
      }
    };
    if (stopEvent2) {
      stopEvent(event);
    }
    nextIndex =
      ((dir) => {
        if (hasUnevenRows && startingIndex !== -1) {
          var H = rowIndexByItem[startingIndex];
          if (H != null) {
            var colIndex = rows[H].indexOf(startingIndex);
            dir = dir === "up" ? -1 : 1;
            for (
              let targetRowIndex = H + dir, rowStep = 0;
              rowStep < rows.length;
              rowStep += 1, targetRowIndex += dir
            ) {
              if (targetRowIndex < 0 || targetRowIndex >= rows.length) {
                if (!loopFocus || isSparseGrid) break;
                targetRowIndex = targetRowIndex < 0 ? rows.length - 1 : 0;
                if (onLoop) {
                  H = onLoop(
                    event,
                    startingIndex,
                    rows[targetRowIndex][Math.min(colIndex, rows[targetRowIndex].length - 1)] ??
                      rows[targetRowIndex][0]
                  );
                  targetRowIndex = rowIndexByItem[H] ?? targetRowIndex;
                }
              }
              H = rows[targetRowIndex];
              for (let col = Math.min(colIndex, H.length - 1); col >= 0; --col) {
                let candidateIndex = H[col];
                if (!isListIndexDisabled(list, candidateIndex, disabledIndices))
                  return candidateIndex;
              }
            }
          }
        }
      })(direction) ?? nextIndex(direction);
    if (nextIndex === undefined) {
      if (startingIndex === -1) {
        nextIndex = direction === "up" ? maxIndex : minIndex;
      } else {
        nextIndex = findNonDisabledIndex(list, {
          startingIndex: startingIndex,
          amount: amount,
          decrement: direction === "up",
          disabledIndices: disabledIndices,
        });
        if (loopFocus) {
          if (direction === "up" && (startingIndex - amount < minIndex || nextIndex < 0)) {
            minIndex = startingIndex % amount;
            nextIndex = maxIndex % amount;
            u = maxIndex - (nextIndex - minIndex);
            nextIndex = nextIndex === minIndex ? maxIndex : nextIndex > minIndex ? u : u - amount;
            if (onLoop) {
              nextIndex = onLoop(event, startingIndex, nextIndex);
            }
          }
          if (direction === "down" && startingIndex + amount > maxIndex) {
            nextIndex = findNonDisabledIndex(list, {
              startingIndex: (startingIndex % amount) - amount,
              amount: amount,
              disabledIndices: disabledIndices,
            });
            if (onLoop) {
              nextIndex = onLoop(event, startingIndex, nextIndex);
            }
          }
        }
      }
    }
    if (isIndexOutOfListBounds(list, nextIndex)) {
      nextIndex = startingIndex;
    }
  }
  if (orientation === "both") {
    orientation = floor(startingIndex / cols);
    if (event.key === (rtl ? "ArrowLeft" : "ArrowRight")) {
      if (stopEvent2) {
        stopEvent(event);
      }
      if (startingIndex % cols !== cols - 1) {
        nextIndex = findNonDisabledIndex(list, {
          startingIndex: startingIndex,
          disabledIndices: disabledIndices,
        });
        if (loopFocus && Math.floor(nextIndex / cols) !== orientation) {
          nextIndex = findNonDisabledIndex(list, {
            startingIndex: startingIndex - (startingIndex % cols) - 1,
            disabledIndices: disabledIndices,
          });
          if (onLoop) {
            nextIndex = onLoop(event, startingIndex, nextIndex);
          }
        }
      } else {
        if (loopFocus) {
          nextIndex = findNonDisabledIndex(list, {
            startingIndex: startingIndex - (startingIndex % cols) - 1,
            disabledIndices: disabledIndices,
          });
          if (onLoop) {
            nextIndex = onLoop(event, startingIndex, nextIndex);
          }
        }
      }
      if (Math.floor(nextIndex / cols) !== orientation) {
        nextIndex = startingIndex;
      }
    }
    if (event.key === (rtl ? "ArrowRight" : "ArrowLeft")) {
      if (stopEvent2) {
        stopEvent(event);
      }
      if (startingIndex % cols !== 0) {
        nextIndex = findNonDisabledIndex(list, {
          startingIndex: startingIndex,
          decrement: true,
          disabledIndices: disabledIndices,
        });
        if (loopFocus && Math.floor(nextIndex / cols) !== orientation) {
          nextIndex = findNonDisabledIndex(list, {
            startingIndex: startingIndex + (cols - (startingIndex % cols)),
            decrement: true,
            disabledIndices: disabledIndices,
          });
          if (onLoop) {
            nextIndex = onLoop(event, startingIndex, nextIndex);
          }
        }
      } else {
        if (loopFocus) {
          nextIndex = findNonDisabledIndex(list, {
            startingIndex: startingIndex + (cols - (startingIndex % cols)),
            decrement: true,
            disabledIndices: disabledIndices,
          });
          if (onLoop) {
            nextIndex = onLoop(event, startingIndex, nextIndex);
          }
        }
      }
      if (Math.floor(nextIndex / cols) !== orientation) {
        nextIndex = startingIndex;
      }
    }
    stopEvent2 = floor(maxIndex / cols) === orientation;
    if (isIndexOutOfListBounds(list, nextIndex)) {
      if (loopFocus && stopEvent2) {
        nextIndex =
          event.key === (rtl ? "ArrowRight" : "ArrowLeft")
            ? maxIndex
            : findNonDisabledIndex(list, {
                startingIndex: startingIndex - (startingIndex % cols) - 1,
                disabledIndices: disabledIndices,
              });
        if (onLoop) {
          nextIndex = onLoop(event, startingIndex, nextIndex);
        }
      } else {
        nextIndex = startingIndex;
      }
    }
  }
  return nextIndex;
}
export function createGrid(items, cols, dense) {
  var grid = [],
    cellIndex = 0;
  items.forEach(({ width: width, height: height }, index) => {
    if (width > cols && process.env.NODE_ENV !== "production")
      throw Error(
        `[Floating UI]: Invalid grid - item width at index ${index} is greater than grid columns`
      );
    var foundSpot = false;
    for (dense && (cellIndex = 0); !foundSpot;) {
      let cellIndices = [];
      for (let colOffset = 0; colOffset < width; colOffset += 1)
        for (let rowOffset = 0; rowOffset < height; rowOffset += 1)
          cellIndices.push(cellIndex + colOffset + rowOffset * cols);
      if ((cellIndex % cols) + width <= cols && cellIndices.every((item) => grid[item] == null)) {
        cellIndices.forEach((item) => {
          grid[item] = index;
        });
        foundSpot = true;
      } else {
        cellIndex += 1;
      }
    }
  });
  return [...grid];
}
export function getGridCellIndexOfCorner(index, sizes, cellMap, cols, corner) {
  if (index === -1) return -1;
  var topLeftIndex = cellMap.indexOf(index);
  sizes = sizes[index];
  switch (corner) {
    case "tl":
      return topLeftIndex;
    case "tr":
      return sizes ? topLeftIndex + sizes.width - 1 : topLeftIndex;
    case "bl":
      return sizes ? topLeftIndex + (sizes.height - 1) * cols : topLeftIndex;
    case "br":
      return cellMap.lastIndexOf(index);
    default:
      return -1;
  }
}
export function getGridCellIndices(indices, cellMap) {
  return cellMap.flatMap((item, index) => (indices.includes(item) ? [index] : []));
}
export function isListIndexDisabled(current, index, disabledIndices) {
  return (
    typeof disabledIndices === "function"
      ? disabledIndices(index)
      : (disabledIndices?.includes(index) ?? false)
  )
    ? true
    : (current = current[index])
      ? isElementVisible(current)
        ? !disabledIndices &&
          (current.hasAttribute("disabled") || current.getAttribute("aria-disabled") === "true")
        : true
      : false;
}
export function isElementVisible(
  element,
  computedStyle = element ? getElementComputedStyle(element) : null
) {
  return element &&
    element.isConnected &&
    computedStyle &&
    computedStyle.visibility !== "hidden" &&
    computedStyle.visibility !== "collapse"
    ? typeof element.checkVisibility === "function"
      ? element.checkVisibility()
      : computedStyle.display !== "none" && computedStyle.display !== "contents"
    : false;
}
export function getDocument(node) {
  return node?.ownerDocument || document;
}
function getParentElementOrHost(node) {
  var assignedSlot = node.assignedSlot;
  if (assignedSlot) return assignedSlot;
  if (node.parentElement) return node.parentElement;
  node = node.getRootNode();
  return isShadowRoot(node) ? node.host : null;
}
function getDirectSummaryElement(element) {
  for (let child of Array.from(element.children))
    if (getNodeName(child) === "summary") return child;
  return null;
}
function isFocusableCandidate(element) {
  var nodeName = element ? getNodeName(element) : "";
  return (
    element != null &&
    element.matches(
      'a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'
    ) &&
    (nodeName !== "summary" ||
      (element.parentElement != null &&
        getNodeName(element.parentElement) === "details" &&
        getDirectSummaryElement(element.parentElement) === element)) &&
    (nodeName !== "details" || getDirectSummaryElement(element) == null) &&
    (nodeName !== "input" || element.type !== "hidden")
  );
}
function isFocusable(element) {
  if (!isFocusableCandidate(element) || !element.isConnected || element.matches(":disabled"))
    return false;
  for (
    let currentElement = element;
    currentElement;
    currentElement = getParentElementOrHost(currentElement)
  ) {
    let isAncestor = currentElement !== element;
    var b = getNodeName(currentElement) === "slot",
      c;
    if (!(c = currentElement.hasAttribute("inert"))) {
      if ((c = isAncestor && getNodeName(currentElement) === "details" && !currentElement.open)) {
        c = element;
        let directSummaryElement = getDirectSummaryElement(currentElement);
        c = !(
          directSummaryElement &&
          (c === directSummaryElement || contains(directSummaryElement, c))
        );
      }
      if (!(c = c || currentElement.hasAttribute("hidden"))) {
        if ((b = !b)) {
          b = currentElement;
          c = getElementComputedStyle(b);
          b = !(isAncestor ? c.display !== "none" : isElementVisible(b, c));
        }
        c = b;
      }
    }
    if (c) return false;
  }
  return true;
}
function getTabIndex(element) {
  var tabIndex = element.tabIndex;
  if (tabIndex < 0) {
    let nodeName = getNodeName(element);
    if (
      nodeName === "details" ||
      nodeName === "audio" ||
      nodeName === "video" ||
      (isHTMLElement2(element) && element.isContentEditable)
    )
      return 0;
  }
  return tabIndex;
}
function getNamedRadioInput(item) {
  return getNodeName(item) !== "input"
    ? null
    : item.type === "radio" && item.name !== ""
      ? item
      : null;
}
function isTabbableRadio(item, focusableElements) {
  var namedRadioInput = getNamedRadioInput(item);
  return namedRadioInput
    ? (item = focusableElements.find((item) => {
        item = getNamedRadioInput(item);
        return (
          item?.name === namedRadioInput.name && item.form === namedRadioInput.form && item.checked
        );
      }))
      ? item === namedRadioInput
      : focusableElements.find((item) => {
          item = getNamedRadioInput(item);
          return item?.name === namedRadioInput.name && item.form === namedRadioInput.form;
        }) === namedRadioInput
    : true;
}
function getChildElements(element) {
  if (isHTMLElement2(element) && getNodeName(element) === "slot") {
    let assignedElements = element.assignedElements({
      flatten: true,
    });
    if (assignedElements.length > 0) return assignedElements;
  }
  return isHTMLElement2(element) && element.shadowRoot
    ? Array.from(element.shadowRoot.children)
    : Array.from(element.children);
}
function collectFocusableCandidates(element, candidates) {
  getChildElements(element).forEach((item) => {
    if (isFocusableCandidate(item)) {
      candidates.push(item);
    }
    collectFocusableCandidates(item, candidates);
  });
}
function querySelectorAllDeep(element, selector, results) {
  getChildElements(element).forEach((item) => {
    if (isHTMLElement2(item) && item.matches(selector)) {
      results.push(item);
    }
    querySelectorAllDeep(item, selector, results);
  });
}
export function isTabbable(element) {
  return isFocusable(element) && getTabIndex(element) >= 0;
}
export function getFocusableElements(root) {
  var candidates = [];
  collectFocusableCandidates(root, candidates);
  return candidates.filter(isFocusable);
}
export function getTabbableElements(root) {
  var focusableElements = getFocusableElements(root);
  return focusableElements.filter(
    (item) => getTabIndex(item) >= 0 && isTabbableRadio(item, focusableElements)
  );
}
export function getTabbableIn(body, direction) {
  var tabbableElements = getTabbableElements(body),
    length = tabbableElements.length;
  if (length !== 0) {
    body = tabbableElements.indexOf(activeElement(getDocument(body)));
    return tabbableElements[body === -1 ? (direction === 1 ? 0 : length - 1) : body + direction];
  }
}
export function getNextTabbable(element) {
  return getTabbableIn(getDocument(element).body, 1) || element;
}
export function getAdjacentTabbable(element, direction) {
  if (!element) return null;
  var tabbableElements = getTabbableElements(getDocument(element).body),
    length = tabbableElements.length;
  if (length === 0) return null;
  element = tabbableElements.indexOf(element);
  return element === -1 ? null : tabbableElements[(element + direction + length) % length];
}
export function isOutsideEvent(event, portalNode) {
  portalNode = portalNode || event.currentTarget;
  event = event.relatedTarget;
  return !event || !contains(portalNode, event);
}
export function disableFocusInside(portalNode) {
  getTabbableElements(portalNode).forEach((item) => {
    item.dataset.tabindex = item.getAttribute("tabindex") || "";
    item.setAttribute("tabindex", "-1");
  });
}
export function enableFocusInside(portalNode) {
  var elements = [];
  querySelectorAllDeep(portalNode, "[data-tabindex]", elements);
  elements.forEach((item) => {
    var tabindex = item.dataset.tabindex;
    delete item.dataset.tabindex;
    if (tabindex) {
      item.setAttribute("tabindex", tabindex);
    } else {
      item.removeAttribute("tabindex");
    }
  });
}
export function __initModule() {
  CAN_USE_DOM2 =
    typeof window !== "undefined" && typeof window.document.createElement !== "undefined";
  IS_IOS2 = CAN_USE_DOM2 && /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  if (CAN_USE_DOM2) {
    window.matchMedia("(pointer: coarse)");
  }
  useLayoutEffectImpl2 = CAN_USE_DOM2 ? React.useLayoutEffect : React.useEffect;
  useIsFocused = () => {
    var [editor] = useLexicalComposerContext(),
      [isFocused, setIsFocused] = React.useState(() =>
        CAN_USE_DOM2 ? editor._rootElement === document.activeElement : false
      );
    useLayoutEffectImpl2(
      () =>
        mergeRegister(
          editor.registerCommand(
            focus,
            () => {
              setIsFocused(true);
              return false;
            },
            2
          ),
          editor.registerCommand(
            blur,
            () => {
              setIsFocused(false);
              return false;
            },
            2
          )
        ),
      [editor]
    );
    return isFocused;
  };
  replace = class extends DecoratorNode {
    static getType() {
      return "beautifulMention";
    }
    constructor(trigger, JSC$7881___value, data, key) {
      super(key);
      this.__trigger = trigger;
      this.JSC$7881___value = JSC$7881___value;
      this.__data = data;
    }
    createDOM() {
      return document.createElement("span");
    }
    updateDOM() {
      return false;
    }
    exportDOM() {
      var element = document.createElement("span");
      element.setAttribute("data-lexical-beautiful-mention", "true");
      element.setAttribute("data-lexical-beautiful-mention-trigger", this.__trigger);
      element.setAttribute("data-lexical-beautiful-mention-value", this.JSC$7881___value);
      if (this.__data) {
        element.setAttribute("data-lexical-beautiful-mention-data", JSON.stringify(this.__data));
      }
      element.textContent = this.getTextContent();
      return {
        element: element,
      };
    }
    exportJSON() {
      var data = this.__data;
      return {
        trigger: this.__trigger,
        value: this.JSC$7881___value,
        ...(data
          ? {
              data: data,
            }
          : {}),
        type: "beautifulMention",
        version: 1,
      };
    }
    getTextContent() {
      var latest = this.getLatest();
      return latest.__trigger + latest.JSC$7881___value;
    }
    getValue() {
      return this.getLatest().JSC$7881___value;
    }
    setValue(JSC$7881___value) {
      this.getWritable().JSC$7881___value = JSC$7881___value;
    }
    getData() {
      return this.getLatest().__data;
    }
    setData(data) {
      this.getWritable().__data = data;
    }
    component() {
      return null;
    }
    decorate(editor, config) {
      var {
        className: className,
        classNameFocused: classNameFocused,
        classNames: classNames,
      } = this.getCssClassesFromTheme(config);
      return (
        <MentionComponent
          nodeKey={this.getKey()}
          trigger={this.getLatest().__trigger}
          value={this.getValue()}
          data={this.getData()}
          className={className}
          classNameFocused={classNameFocused}
          classNames={classNames}
          component={this.component()}
        />
      );
    }
    getCssClassesFromTheme(config) {
      config = config.theme.beautifulMentions ?? {};
      var entry = Object.entries(config).find(([pattern]) =>
          new RegExp(pattern).test(this.__trigger)
        ),
        key = entry?.[0] ?? "",
        value = entry?.[1],
        className = typeof value === "string" ? value : undefined;
      return {
        className: className,
        classNameFocused:
          className && typeof config[key + "Focused"] === "string"
            ? config[key + "Focused"]
            : undefined,
        classNames: entry && typeof value !== "string" ? value : undefined,
      };
    }
  };
  isSerializedListNode = (node) => node.type === "list" && Array.isArray(node.children);
  EMPTY_CONTENT_NODE_TYPES = new Set(["ghost-text", "linebreak", "tab"]);
  editorStateJsonToChunks = (editorState) => lexicalNodesToScopeItems(editorState.root.children);
  formatListNodesAsPlainText = (nodes) =>
    nodes.some((item) => item.type === "list")
      ? serializeTextOrScopeItems(lexicalNodesToScopeItems(nodes)) || null
      : null;
  lexicalNodeToScopeItem = (node) => {
    if (node.type === "text")
      return create(codeiumCommonPb.TextOrScopeItemSchema, {
        chunk: {
          case: "text",
          value: node.text,
        },
      });
    if (node.type === "linebreak")
      return create(codeiumCommonPb.TextOrScopeItemSchema, {
        chunk: {
          case: "text",
          value: "\n",
        },
      });
    if (node.type === "tab")
      return create(codeiumCommonPb.TextOrScopeItemSchema, {
        chunk: {
          case: "text",
          value: "\t",
        },
      });
    if (node.type === "autolink") {
      node = Array.isArray(node.children) ? node.children : [];
      return createTextScopeItem(
        node
          .map((item) => item.text)
          .filter((item) => typeof item === "string")
          .join("")
      );
    }
    if (node.type === "contextScopeItemMention" || node.type === "beautifulMention") {
      let isResolving = String(node.data?.resolving ?? "") === "true";
      try {
        if (node.data?.data) {
          let value2 = fromJsonString(
            codeiumCommonPb.ContextScopeItemSchema,
            String(node.data.data)
          );
          if (isResolving) {
            let scopeItemCase = value2.scopeItem.case,
              value = node.value;
            if (scopeItemCase === "dynamicContext")
              value =
                value2.scopeItem.value.uri ||
                value2.scopeItem.value.itemValue ||
                value2.scopeItem.value.itemLabel ||
                node.value;
            else if (scopeItemCase === "link" || scopeItemCase === "googleDrive")
              value = value2.scopeItem.value.url || node.value;
            return create(codeiumCommonPb.TextOrScopeItemSchema, {
              chunk: {
                case: "text",
                value: value,
              },
            });
          }
          return create(codeiumCommonPb.TextOrScopeItemSchema, {
            chunk: {
              case: "item",
              value: value2,
            },
          });
        }
      } catch (error) {
        console.error("Failed to parse ContextScopeItem from mention node:", error);
      }
      return isResolving
        ? create(codeiumCommonPb.TextOrScopeItemSchema, {
            chunk: {
              case: "text",
              value: node.value,
            },
          })
        : create(codeiumCommonPb.TextOrScopeItemSchema, {
            chunk: {
              case: "text",
              value: "@[scope-item]",
            },
          });
    }
    if (node.type !== "ghost-text") {
      console.warn(`Unknown node type: ${node.type}`);
    }
    return null;
  };
  ensureEditorSelectionAtEnd = () => {
    var root = $getRoot(),
      firstChild = root.getFirstChild();
    if (!firstChild) {
      firstChild = $createParagraphNode();
      root.append(firstChild);
    }
    if ($isElementNode(firstChild)) {
      firstChild.selectEnd();
    } else {
      root.selectEnd();
    }
  };
  getScopeMentionValue = (contextScopeItem) =>
    contextScopeItem.scopeItem?.case === "slashCommand"
      ? contextScopeItem.scopeItem.value.info?.name || "command"
      : "contextScopeItemMention";
  isEditorStateEmpty = (editorState) => editorState.read(() => isLexicalElementEmpty($getRoot()));
  serializeTextOrScopeItems = (items) =>
    items
      .map((item) => {
        if (item.chunk.case === "text") return item.chunk.value;
        if (item.chunk.case === "item") return formatScopeItemMarkdown(item.chunk.value);
        throw Error(`Unknown chunk case: ${item.chunk.case}`);
      })
      .join("");
  chunksToLexicalNodes = (chunks) =>
    chunks.map((item) => {
      if (item.chunk.case === "text")
        return {
          detail: 0,
          format: 0,
          mode: "normal",
          text: item.chunk.value,
          type: "text",
          version: 1,
          style: "",
        };
      if (item.chunk.case === "item") {
        item = item.chunk.value;
        return {
          trigger: item.scopeItem?.case === "slashCommand" ? "/" : "@",
          value: getScopeMentionValue(item),
          data: {
            data: toJsonString(codeiumCommonPb.ContextScopeItemSchema, item),
          },
          type: "contextScopeItemMention",
          version: 1,
        };
      }
      throw Error(`Unknown chunk case: ${item.chunk.case}`);
    });
  createSerializedListItemNode = (children, value) => ({
    children: children,
    direction: "ltr",
    format: "",
    indent: 0,
    type: "listitem",
    version: 1,
    checked: undefined,
    value: value,
  });
  createSerializedListNode = (listBlock) => ({
    children: listBlock.entries.map((entry) => {
      if (entry.type === "list")
        return createSerializedListItemNode([createSerializedListNode(entry)], 1);
      var children = [];
      entry.lines.forEach((line, index) => {
        if (index > 0) {
          children.push({
            type: "linebreak",
            version: 1,
          });
        }
        children.push(...chunksToLexicalNodes(line));
      });
      return createSerializedListItemNode(children, entry.value);
    }),
    direction: "ltr",
    format: "",
    indent: 0,
    type: "list",
    version: 1,
    listType: listBlock.listType,
    start: listBlock.listType === "number" ? listBlock.start : 1,
    tag: listBlock.listType === "number" ? "ol" : "ul",
  });
  chunksToEditorStateJson = (root, options) => {
    options = options?.mode ?? "singleParagraph";
    root = {
      children:
        options === "lists"
          ? parseChunksToBlocks(root).map((item) =>
              item.type === "list"
                ? createSerializedListNode(item)
                : createSerializedParagraphNode(chunksToLexicalNodes(item.items))
            )
          : options === "paragraphs"
            ? splitChunksIntoLines(root).map((item) =>
                createSerializedParagraphNode(chunksToLexicalNodes(item))
              )
            : [createSerializedParagraphNode(chunksToLexicalNodes(root))],
      type: "root",
      direction: null,
      indent: 0,
      version: 1,
      format: "",
    };
    return JSON.stringify({
      root: root,
    });
  };
  serializeChunksForEditor = (editor, chunks) =>
    chunksToEditorStateJson(chunks, {
      mode: hasNodes(editor, [ListNode, ListItemNode]) ? "lists" : "paragraphs",
    });
  createSerializedParagraphNode = (children) => ({
    children: children,
    type: "paragraph",
    direction: null,
    indent: 0,
    version: 1,
    format: "",
    textFormat: 0,
    textStyle: "paragraph",
  });
  pendingMentionsByEditor = new WeakMap();
  CLEAR_DISMISSED_STICKY_MENTION_COMMAND = createCommand("CLEAR_DISMISSED_STICKY_MENTION_COMMAND");
  insertTextIntoEditor = (editor, text) => {
    editor.update(
      () => {
        var textNode = $createTextNode(text);
        $insertNodes([textNode]);
      },
      {
        discrete: true,
      }
    );
  };
  inputDraftsSlice = createSlice({
    name: "inputDrafts",
    initialState: {
      drafts: {},
    },
    reducers: {
      setInputDraft: (state, action) => {
        var draft = action.payload;
        action = draft.scope;
        draft = draft.draft;
        if (action && !state.deletedScopes?.[action]) {
          delete state.drafts[action];
          state.drafts[action] = draft;
        }
      },
      clearInputDraft: (state, action) => {
        var markDeleted = action.payload;
        action = markDeleted.scope;
        markDeleted = markDeleted.markDeleted;
        delete state.drafts[action];
        if (markDeleted && action) {
          (state.deletedScopes ?? (state.deletedScopes = {}))[action] = true;
        } else {
          if (markDeleted === false && state.deletedScopes) {
            delete state.deletedScopes[action];
          }
        }
      },
      restoreInputDrafts: (state, action) => {
        var c = action.payload ?? {};
        action = {};
        for (let [scope, draft] of Object.entries(c)) {
          c = scope;
          let draftValue = draft;
          if (!(
            state.deletedScopes?.[c] || Object.prototype.hasOwnProperty.call(state.drafts, c)
          )) {
            action[c] = draftValue;
          }
        }
        state.drafts = {
          ...action,
          ...state.drafts,
        };
      },
    },
    extraReducers: (builder) => {
      builder.addCase(cleanupDeletedConversation, (state, action) => {
        action = action.payload.cascadeId;
        delete state.drafts[action];
        (state.deletedScopes ?? (state.deletedScopes = {}))[action] = true;
      });
    },
  });
  setInputDraft = inputDraftsSlice.actions.setInputDraft;
  clearInputDraft = inputDraftsSlice.actions.clearInputDraft;
  restoreInputDrafts = inputDraftsSlice.actions.restoreInputDrafts;
  inputDrafts = inputDraftsSlice.reducer;
  startInputDraftsPersistence = createAction(
    "inputDrafts/startPersistence",
    (storageService, analyticsService) => ({
      payload: {
        storageService: storageService,
        analyticsService: analyticsService,
      },
    })
  );
  startLayoutPersistence = createAction("layoutPersistence/start", (storageService) => ({
    payload: {
      storageService: storageService,
    },
  }));
  stopLayoutPersistence = createAction("layoutPersistence/stop");
  conversationEvicted = createAction("layoutPersistence/conversationEvicted", (cascadeId) => ({
    payload: {
      cascadeId: cascadeId,
    },
  }));
  multiConvoLayoutSlice = createSlice({
    name: "multiConvoLayout",
    initialState: {
      rootNode: {
        type: "pane",
        id: "pane-1",
        cascadeId: "_new",
      },
      focusedPaneId: "pane-1",
    },
    reducers: {
      setFocusedPane: (state, action) => {
        state.focusedPaneId = action.payload;
      },
      setLayoutFromUrl: (state, focusedPaneId) => {
        function collectCascadeIds(rootNode) {
          return rootNode.type === "pane"
            ? [rootNode.cascadeId]
            : rootNode.children.flatMap(collectCascadeIds);
        }
        var d = focusedPaneId.payload,
          ids = d.ids,
          focusedId = d.focusedId;
        if (ids && ids.length !== 0) {
          var currentIds = collectCascadeIds(state.rootNode);
          if (
            currentIds.length !== ids.length ||
            [...currentIds].sort().join("+") !== [...ids].sort().join("+")
          ) {
            let set = new Set(ids),
              set2 = new Set(currentIds),
              removedIds = currentIds.filter((item) => !set.has(item));
            d = ids.filter((item) => !set2.has(item));
            if (currentIds.length === ids.length && removedIds.length === 1 && d.length === 1) {
              if ((focusedPaneId = findLayoutPaneByCascadeId(state.rootNode, removedIds[0]))) {
                focusedPaneId.cascadeId = d[0];
                if (!(focusedId && focusedId !== d[0])) state.focusedPaneId = focusedPaneId.id;
              }
            } else if (ids.length === 1) {
              state.rootNode = {
                type: "pane",
                id: "pane-1",
                cascadeId: ids[0],
              };
              state.focusedPaneId = "pane-1";
            } else if ((focusedPaneId = focusedPaneId.payload.savedLayout)) {
              state.rootNode = focusedPaneId.rootNode;
              if (focusedPaneId.focusedPaneId) state.focusedPaneId = focusedPaneId.focusedPaneId;
            } else {
              function buildSplitLayout(index) {
                var pane = {
                    type: "pane",
                    id: `pane-${index + 1}`,
                    cascadeId: ids[index],
                  },
                  t = ids.length - index;
                if (t === 1) return pane;
                t = 100 / t;
                return {
                  type: "split",
                  id: `split-${index + 1}`,
                  direction: "horizontal",
                  children: [pane, buildSplitLayout(index + 1)],
                  weights: [t, 100 - t],
                };
              }
              state.rootNode = buildSplitLayout(0);
              focusedPaneId = focusedId ? ids.indexOf(focusedId) : 0;
              state.focusedPaneId = `pane-${(focusedPaneId >= 0 ? focusedPaneId : 0) + 1}`;
            }
          } else if (focusedId) {
            function matchesFocusedPane(node, paneId) {
              return node.type === "pane"
                ? node.id === paneId && (node.cascadeId === focusedId || node.id === focusedId)
                : node.children.some((item) => matchesFocusedPane(item, paneId));
            }
            if (!state.focusedPaneId || !matchesFocusedPane(state.rootNode, state.focusedPaneId)) {
              function findFocusedPaneId(node) {
                if (node.type === "pane")
                  return node.cascadeId === focusedId || node.id === focusedId
                    ? node.id
                    : undefined;
                for (let child of node.children) if ((node = findFocusedPaneId(child))) return node;
              }
              if ((focusedPaneId = findFocusedPaneId(state.rootNode)))
                state.focusedPaneId = focusedPaneId;
            }
          }
        }
      },
      splitPane: (state, action) => {
        function insertSplitNode(rootNode) {
          return rootNode.type === "pane" && rootNode.id === targetPaneId
            ? {
                type: "split",
                id: `split-${nextId + 1}`,
                direction: direction,
                children: insertBefore ? [newPane, rootNode] : [rootNode, newPane],
                weights: [50, 50],
              }
            : rootNode.type === "split"
              ? {
                  ...rootNode,
                  children: rootNode.children.map(insertSplitNode),
                }
              : rootNode;
        }
        var targetPaneId = action.payload.targetPaneId || state.focusedPaneId,
          cascadeId = action.payload.cascadeId || "_new";
        if (cascadeId !== "_new") {
          var id = findLayoutPaneByCascadeId(state.rootNode, cascadeId);
          if (id) {
            state.focusedPaneId = id.id;
            return;
          }
        }
        var nextId = getMaxLayoutNodeId(state.rootNode) + 1;
        id = `pane-${nextId}`;
        var newPane = {
          type: "pane",
          id: id,
          cascadeId: cascadeId,
        };
        action = action.payload.direction;
        var direction =
            action === "top" || action === "bottom" || action === "vertical"
              ? "vertical"
              : "horizontal",
          insertBefore = action === "top" || action === "left";
        state.rootNode = insertSplitNode(state.rootNode);
        state.focusedPaneId = id;
      },
      closePane: (state, rootNode) => {
        function findTargetPane(node) {
          if (node.type === "pane")
            return node.id === payload || node.cascadeId === payload ? node : null;
          for (let child of node.children) if ((node = findTargetPane(child))) return node;
          return null;
        }
        function removePane(rootNode) {
          if (rootNode.type === "pane") return rootNode.id === id ? null : rootNode;
          var children = rootNode.children.map(removePane).filter((item) => item !== null);
          return children.length === 0
            ? null
            : children.length === 1
              ? children[0]
              : {
                  ...rootNode,
                  children: children,
                  weights: normalizePaneWeights(children.length, rootNode.weights),
                };
        }
        var payload = rootNode.payload;
        if ((rootNode = findTargetPane(state.rootNode))) {
          var id = rootNode.id;
          rootNode = removePane(state.rootNode);
          var remainingCascadeIds = (rootNode ? getLayoutCascadeIds(rootNode) : []).filter(
            (item) => item !== "_new"
          );
          if (rootNode && remainingCascadeIds.length > 0) {
            state.rootNode = rootNode;
            let hasFocusedPane = (rootNode) =>
              rootNode.type === "pane"
                ? rootNode.id === state.focusedPaneId || rootNode.cascadeId === state.focusedPaneId
                : rootNode.children.some(hasFocusedPane);
            if (!hasFocusedPane(rootNode)) {
              let findFirstPane = (node) => {
                if (node.type === "pane") return node;
                for (let child of node.children) if ((node = findFirstPane(child))) return node;
                return null;
              };
              if ((rootNode = findFirstPane(rootNode))) state.focusedPaneId = rootNode.id;
            }
          } else {
            state.rootNode = {
              type: "pane",
              id: "pane-1",
              cascadeId: "_new",
            };
            state.focusedPaneId = "pane-1";
          }
        }
      },
      resetPane: (state, action) => {
        function resetTargetPane(rootNode) {
          return rootNode.type === "pane" && rootNode.id === action.payload.paneId
            ? {
                ...rootNode,
                cascadeId: action.payload.cascadeId,
              }
            : rootNode.type === "split"
              ? {
                  ...rootNode,
                  children: rootNode.children.map(resetTargetPane),
                }
              : rootNode;
        }
        state.rootNode = resetTargetPane(state.rootNode);
      },
      updateWeights: (state, action) => {
        function updateSplitWeights(rootNode) {
          return rootNode.type === "split" && rootNode.id === action.payload.splitId
            ? {
                ...rootNode,
                weights: action.payload.weights,
              }
            : rootNode.type === "split"
              ? {
                  ...rootNode,
                  children: rootNode.children.map(updateSplitWeights),
                }
              : rootNode;
        }
        state.rootNode = updateSplitWeights(state.rootNode);
      },
      equalizePaneSizes: (state) => {
        function equalizeNode(rootNode) {
          if (rootNode.type === "split") {
            rootNode.weights = normalizePaneWeights(rootNode.children.length);
            rootNode.children.forEach(equalizeNode);
          }
        }
        equalizeNode(state.rootNode);
      },
      movePane: (state, action) => {
        function findPane(rootNode, paneId) {
          if (rootNode.type === "pane")
            return rootNode.id === paneId || rootNode.cascadeId === paneId ? rootNode : null;
          for (let child of rootNode.children)
            if ((rootNode = findPane(child, paneId))) return rootNode;
          return null;
        }
        function removeSourcePane(rootNode) {
          if (rootNode.type === "pane")
            return rootNode.id === sourcePaneId || rootNode.cascadeId === sourcePaneId
              ? null
              : rootNode;
          var children = rootNode.children.map(removeSourcePane).filter((item) => item !== null);
          return children.length === 0
            ? null
            : children.length === 1
              ? children[0]
              : {
                  ...rootNode,
                  children: children,
                  weights: normalizePaneWeights(children.length, rootNode.weights),
                };
        }
        function insertMovedPane(node) {
          return node.type !== "pane" ||
            (node.id !== targetPaneId && node.cascadeId !== targetPaneId)
            ? node.type === "split"
              ? {
                  ...node,
                  children: node.children.map(insertMovedPane),
                }
              : node
            : {
                type: "split",
                id: `split-${nextSplitId}`,
                direction:
                  direction === "top" || direction === "bottom" || direction === "vertical"
                    ? "vertical"
                    : "horizontal",
                children:
                  direction === "top" || direction === "left"
                    ? [movedPane, node]
                    : [node, movedPane],
                weights: [50, 50],
              };
        }
        action = action.payload;
        var sourcePaneId = action.sourcePaneId,
          targetPaneId = action.targetPaneId,
          direction = action.direction;
        if (sourcePaneId && targetPaneId && sourcePaneId !== targetPaneId) {
          action = findPane(state.rootNode, sourcePaneId);
          var cascadeId = findPane(state.rootNode, targetPaneId);
          if (action && cascadeId) {
            cascadeId = action.cascadeId;
            var wasFocused =
                state.focusedPaneId === action.id || state.focusedPaneId === action.cascadeId,
              updatedRoot = removeSourcePane(state.rootNode);
            if (updatedRoot) {
              var nextSplitId = getMaxLayoutNodeId(state.rootNode) + 1,
                movedPane = {
                  type: "pane",
                  id: action.id,
                  cascadeId: cascadeId,
                };
              state.rootNode = insertMovedPane(updatedRoot);
              if (wasFocused) {
                state.focusedPaneId = action.id;
              }
            }
          }
        }
      },
    },
  });
  setFocusedPane = multiConvoLayoutSlice.actions.setFocusedPane;
  setLayoutFromUrl = multiConvoLayoutSlice.actions.setLayoutFromUrl;
  splitPane = multiConvoLayoutSlice.actions.splitPane;
  closePane = multiConvoLayoutSlice.actions.closePane;
  resetPane = multiConvoLayoutSlice.actions.resetPane;
  updateWeights = multiConvoLayoutSlice.actions.updateWeights;
  equalizePaneSizes = multiConvoLayoutSlice.actions.equalizePaneSizes;
  movePane = multiConvoLayoutSlice.actions.movePane;
  multiConvoLayout = multiConvoLayoutSlice.reducer;
  actionCreator5 = createAction(
    "newConvoResourceSelector/startPersistence",
    (storageService, analyticsService) => ({
      payload: {
        storageService: storageService,
        analyticsService: analyticsService,
      },
    })
  );
  newConvoWorkspaceSlice = createSlice({
    name: "newConvoWorkspace",
    initialState: {
      workspaceUrisByCascadeId: {},
      projectIdsByCascadeId: {},
      convosWithPendingCreationEnvs: {},
      isCreatingBackgroundWorkspace: false,
    },
    reducers: {
      setWorkspaceUrisForConvo: (state, action) => {
        state.workspaceUrisByCascadeId[action.payload.cascadeId] = action.payload.workspaceUris;
      },
      setProjectIdForConvo: (state, action) => {
        state.projectIdsByCascadeId[action.payload.cascadeId] = action.payload.projectId;
      },
      markEnvCreating: (state, action) => {
        state.convosWithPendingCreationEnvs[action.payload.cascadeId] = action.payload.envType;
      },
      markEnvCreated: (state, action) => {
        delete state.convosWithPendingCreationEnvs[action.payload.cascadeId];
      },
      setCreatingBackgroundWorkspace: (state, action) => {
        state.isCreatingBackgroundWorkspace = action.payload;
      },
    },
  });
  setWorkspaceUrisForConvo = newConvoWorkspaceSlice.actions.setWorkspaceUrisForConvo;
  setProjectIdForConvo = newConvoWorkspaceSlice.actions.setProjectIdForConvo;
  markEnvCreating = newConvoWorkspaceSlice.actions.markEnvCreating;
  markEnvCreated = newConvoWorkspaceSlice.actions.markEnvCreated;
  setCreatingBackgroundWorkspace = newConvoWorkspaceSlice.actions.setCreatingBackgroundWorkspace;
  selectIsCreatingBackgroundWorkspace = (state) =>
    !!state.newConvoWorkspace.isCreatingBackgroundWorkspace;
  newConvoWorkspace = newConvoWorkspaceSlice.reducer;
  Icon = ({ size = 16, color: color, style: style, className: className, ...restProps }) => (
    <SymbolIcon
      name="chrome_product"
      size={size}
      fill={color}
      style={style}
      className={className}
      {...restProps}
    />
  );
  Icon.displayName = "AntigravityBrowserIcon";
  AntigravityColorLogo = ({ className = "" }) => {
    var svgIdPrefix = useSvgIdPrefix();
    return (
      <div className={`w-full h-full relative ${className}`}>
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 96 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clipPath={`url(#${svgIdPrefix}clip0_6153_71)`}>
            <path
              d="M85.9734 89.3438C91.2234 93.2812 99.0984 90.6562 91.8796 83.4375C70.2234 62.4375 74.8171 4.6875 47.9109 4.6875C21.0046 4.6875 25.5984 62.4375 3.94213 83.4375C-3.93287 91.3125 4.59838 93.2812 9.84838 89.3438C30.1921 75.5625 28.8796 51.2812 47.9109 51.2812C66.9421 51.2812 65.6296 75.5625 85.9734 89.3438Z"
              fill="#3186FF"
            />
            <mask
              id={`${svgIdPrefix}mask0_6153_71`}
              style={{
                maskType: "alpha",
              }}
              maskUnits="userSpaceOnUse"
              x="0"
              y="4"
              width="95"
              height="88"
            >
              <path
                d="M85.9734 89.3438C91.2234 93.2812 99.0984 90.6562 91.8796 83.4375C70.2234 62.4375 74.8171 4.6875 47.9109 4.6875C21.0046 4.6875 25.5984 62.4375 3.94213 83.4375C-3.93287 91.3125 4.59838 93.2812 9.84838 89.3438C30.1921 75.5625 28.8796 51.2812 47.9109 51.2812C66.9421 51.2812 65.6296 75.5625 85.9734 89.3438Z"
                fill="black"
              />
            </mask>
            <g mask={`url(#${svgIdPrefix}mask0_6153_71)`}>
              <g filter={`url(#${svgIdPrefix}filter0_f_6153_71)`}>
                <ellipse
                  cx="25.6357"
                  cy="30.161"
                  rx="25.6357"
                  ry="30.161"
                  transform="matrix(-0.112784 0.99362 -0.99362 -0.112781 59.5896 -33.5392)"
                  fill="#FFE432"
                />
              </g>
              <g filter={`url(#${svgIdPrefix}filter1_f_6153_71)`}>
                <ellipse
                  cx="93.6143"
                  cy="23.4505"
                  rx="33.1883"
                  ry="33.9179"
                  transform="rotate(76.9243 93.6143 23.4505)"
                  fill="#FC413D"
                />
              </g>
              <g filter={`url(#${svgIdPrefix}filter2_f_6153_71)`}>
                <ellipse
                  cx="-4.78051"
                  cy="30.8098"
                  rx="34.686"
                  ry="44.9344"
                  transform="rotate(74.1257 -4.78051 30.8098)"
                  fill="#00B95C"
                />
              </g>
              <g filter={`url(#${svgIdPrefix}filter3_f_6153_71)`}>
                <ellipse
                  cx="-4.78051"
                  cy="30.8098"
                  rx="34.686"
                  ry="44.9344"
                  transform="rotate(74.1257 -4.78051 30.8098)"
                  fill="#00B95C"
                />
              </g>
              <g filter={`url(#${svgIdPrefix}filter4_f_6153_71)`}>
                <ellipse
                  cx="-2.31406"
                  cy="32.1899"
                  rx="33.9975"
                  ry="37.4282"
                  transform="rotate(45.6065 -2.31406 32.1899)"
                  fill="#00B95C"
                />
              </g>
              <g filter={`url(#${svgIdPrefix}filter5_f_6153_71)`}>
                <ellipse
                  cx="70.2862"
                  cy="101.861"
                  rx="32.6449"
                  ry="31.4359"
                  transform="rotate(76.9243 70.2862 101.861)"
                  fill="#3186FF"
                />
              </g>
              <g filter={`url(#${svgIdPrefix}filter6_f_6153_71)`}>
                <ellipse
                  cx="37.7619"
                  cy="39.8298"
                  rx="37.7619"
                  ry="39.8298"
                  transform="matrix(-0.409539 0.912293 -0.912294 -0.409537 98.9683 -33.1266)"
                  fill="#FBBC04"
                />
              </g>
              <g filter={`url(#${svgIdPrefix}filter7_f_6153_71)`}>
                <path
                  d="M-12.0493 152.344C-32.7264 144.227 2.61016 77.4428 11.3972 55.0598C20.1841 32.6769 44.0695 21.1122 64.7466 29.2295C85.4236 37.3467 109.932 82.0552 101.145 104.438C92.3577 126.8 8.6 160.461 -12.0493 152.344Z"
                  fill="#3186FF"
                />
              </g>
              <g filter={`url(#${svgIdPrefix}filter8_f_6153_71)`}>
                <path
                  d="M113.238 69.2209C107.702 75.6818 93.256 72.3872 80.9716 61.8621C68.6872 51.337 63.2163 37.567 68.752 31.1061C74.2876 24.6451 88.7336 27.9398 101.018 38.4649C113.302 48.99 118.773 62.7599 113.238 69.2209Z"
                  fill="#749BFF"
                />
              </g>
              <g filter={`url(#${svgIdPrefix}filter9_f_6153_71)`}>
                <ellipse
                  cx="89.2491"
                  cy="10.7078"
                  rx="49.7713"
                  ry="30.9393"
                  transform="rotate(34.0763 89.2491 10.7078)"
                  fill="#FC413D"
                />
              </g>
              <g filter={`url(#${svgIdPrefix}filter10_f_6153_71)`}>
                <ellipse
                  cx="11.4944"
                  cy="17.2241"
                  rx="26.6705"
                  ry="15.5102"
                  transform="rotate(112.516 11.4944 17.2241)"
                  fill="#FFEE48"
                />
              </g>
            </g>
          </g>
          <defs>
            <filter
              id={`${svgIdPrefix}filter0_f_6153_71`}
              x="-12.1334"
              y="-45.9232"
              width="77.7263"
              height="68.9091"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
              <feGaussianBlur stdDeviation="4.37664" result="effect1_foregroundBlur_6153_71" />
            </filter>
            <filter
              id={`${svgIdPrefix}filter1_f_6153_71`}
              x="17.4083"
              y="-52.1006"
              width="152.412"
              height="151.102"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
              <feGaussianBlur stdDeviation="21.1588" result="effect1_foregroundBlur_6153_71" />
            </filter>
            <filter
              id={`${svgIdPrefix}filter2_f_6153_71`}
              x="-85.0138"
              y="-40.729"
              width="160.467"
              height="143.078"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
              <feGaussianBlur stdDeviation="17.987" result="effect1_foregroundBlur_6153_71" />
            </filter>
            <filter
              id={`${svgIdPrefix}filter3_f_6153_71`}
              x="-85.0138"
              y="-40.729"
              width="160.467"
              height="143.078"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
              <feGaussianBlur stdDeviation="17.987" result="effect1_foregroundBlur_6153_71" />
            </filter>
            <filter
              id={`${svgIdPrefix}filter4_f_6153_71`}
              x="-74.0787"
              y="-39.502"
              width="143.529"
              height="143.384"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
              <feGaussianBlur stdDeviation="17.987" result="effect1_foregroundBlur_6153_71" />
            </filter>
            <filter
              id={`${svgIdPrefix}filter5_f_6153_71`}
              x="4.5942"
              y="35.0845"
              width="131.384"
              height="133.554"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
              <feGaussianBlur stdDeviation="17.0929" result="effect1_foregroundBlur_6153_71" />
            </filter>
            <filter
              id={`${svgIdPrefix}filter6_f_6153_71`}
              x="-23.3161"
              y="-84.096"
              width="140.966"
              height="138.215"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
              <feGaussianBlur stdDeviation="15.4911" result="effect1_foregroundBlur_6153_71" />
            </filter>
            <filter
              id={`${svgIdPrefix}filter7_f_6153_71`}
              x="-46.1105"
              y="-1.03333"
              width="176.759"
              height="182.283"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
              <feGaussianBlur stdDeviation="13.8342" result="effect1_foregroundBlur_6153_71" />
            </filter>
            <filter
              id={`${svgIdPrefix}filter8_f_6153_71`}
              x="41.8338"
              y="3.04072"
              width="98.3219"
              height="94.2455"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
              <feGaussianBlur stdDeviation="12.379" result="effect1_foregroundBlur_6153_71" />
            </filter>
            <filter
              id={`${svgIdPrefix}filter9_f_6153_71`}
              x="23.6047"
              y="-48.077"
              width="131.289"
              height="117.57"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
              <feGaussianBlur stdDeviation="10.4556" result="effect1_foregroundBlur_6153_71" />
            </filter>
            <filter
              id={`${svgIdPrefix}filter10_f_6153_71`}
              x="-31.9837"
              y="-34.0061"
              width="86.9561"
              height="102.461"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
              <feGaussianBlur stdDeviation="12.9406" result="effect1_foregroundBlur_6153_71" />
            </filter>
            <clipPath id={`${svgIdPrefix}clip0_6153_71`}>
              <rect width="96" height="96" fill="white" />
            </clipPath>
          </defs>
        </svg>
      </div>
    );
  };
  AntigravityIcon = ({ size: size, ...restProps }) => (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      {...restProps}
    >
      <path
        d="M144.248 149.062C151.748 154.688 162.998 150.938 152.685 140.625C121.748 110.625 128.31 28.125 89.8727 28.125C51.4352 28.125 57.9977 110.625 27.0602 140.625C15.8102 151.875 27.9977 154.688 35.4977 149.062C64.5602 129.375 62.6852 94.6875 89.8727 94.6875C117.06 94.6875 115.185 129.375 144.248 149.062Z"
        fill="currentColor"
      />
    </svg>
  );
  AntigravityIcon.displayName = "AntigravityIcon";
  DiffSplitIcon = ({ className: className, size = 24 }) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M5.30775 20.5C4.80908 20.5 4.38308 20.3234 4.02975 19.9703C3.67658 19.6169 3.5 19.1909 3.5 18.6923V5.30775C3.5 4.80908 3.67658 4.38308 4.02975 4.02975C4.38308 3.67658 4.80908 3.5 5.30775 3.5H18.6923C19.1909 3.5 19.6169 3.67658 19.9703 4.02975C20.3234 4.38308 20.5 4.80908 20.5 5.30775V18.6923C20.5 19.1909 20.3234 19.6169 19.9703 19.9703C19.6169 20.3234 19.1909 20.5 18.6923 20.5H5.30775ZM11.25 19V5H5.30775C5.23075 5 5.16025 5.03208 5.09625 5.09625C5.03208 5.16025 5 5.23075 5 5.30775V18.6923C5 18.7693 5.03208 18.8398 5.09625 18.9038C5.16025 18.9679 5.23075 19 5.30775 19H11.25ZM12.75 19H18.6923C18.7693 19 18.8398 18.9679 18.9038 18.9038C18.9679 18.8398 19 18.7693 19 18.6923V5.30775C19 5.23075 18.9679 5.16025 18.9038 5.09625C18.8398 5.03208 18.7693 5 18.6923 5H12.75V19Z"
        fill="currentColor"
      />
      <path
        d="M15.1923 14V12.75H13.9423C13.7294 12.75 13.5513 12.6782 13.4078 12.5345C13.2641 12.391 13.1923 12.2128 13.1923 12C13.1923 11.7872 13.2641 11.609 13.4078 11.4655C13.5513 11.3218 13.7294 11.25 13.9423 11.25H15.1923V10C15.1923 9.78717 15.2641 9.609 15.4078 9.4655C15.5513 9.32183 15.7294 9.25 15.9423 9.25C16.1551 9.25 16.3333 9.32183 16.4768 9.4655C16.6204 9.609 16.6923 9.78717 16.6923 10V11.25H17.9423C18.1551 11.25 18.3333 11.3218 18.4768 11.4655C18.6204 11.609 18.6923 11.7872 18.6923 12C18.6923 12.2128 18.6204 12.391 18.4768 12.5345C18.3333 12.6782 18.1551 12.75 17.9423 12.75H16.6923V14C16.6923 14.2128 16.6204 14.391 16.4768 14.5345C16.3333 14.6782 16.1551 14.75 15.9423 14.75C15.7294 14.75 15.5513 14.6782 15.4078 14.5345C15.2641 14.391 15.1923 14.2128 15.1923 14Z"
        fill="currentColor"
      />
      <path
        d="M9.75263 12.75H6.30775C6.09492 12.75 5.91675 12.6782 5.77325 12.5345C5.62958 12.391 5.55775 12.2128 5.55775 12C5.55775 11.7872 5.62958 11.609 5.77325 11.4655C5.91675 11.3218 6.09492 11.25 6.30775 11.25H9.75263C9.96546 11.25 10.1436 11.3218 10.2871 11.4655C10.4308 11.609 10.5026 11.7872 10.5026 12C10.5026 12.2128 10.4308 12.391 10.2871 12.5345C10.1436 12.6782 9.96546 12.75 9.75263 12.75Z"
        fill="currentColor"
      />
    </svg>
  );
  DiffSplitIcon.displayName = "DiffSplitIcon";
  DiffStackedIcon = ({ className: className, size = 24 }) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M3.5 5.30775C3.5 4.80908 3.67658 4.38308 4.02975 4.02975C4.38308 3.67658 4.80908 3.5 5.30775 3.5H18.6923C19.1909 3.5 19.6169 3.67658 19.9702 4.02975C20.3234 4.38308 20.5 4.80908 20.5 5.30775V18.6923C20.5 19.1909 20.3234 19.6169 19.9702 19.9703C19.6169 20.3234 19.1909 20.5 18.6923 20.5H5.30775C4.80908 20.5 4.38308 20.3234 4.02975 19.9703C3.67658 19.6169 3.5 19.1909 3.5 18.6923V5.30775ZM5 11.25H19V5.30775C19 5.23075 18.9679 5.16025 18.9038 5.09625C18.8398 5.03208 18.7693 5 18.6923 5H5.30775C5.23075 5 5.16025 5.03208 5.09625 5.09625C5.03208 5.16025 5 5.23075 5 5.30775V11.25ZM5 12.75V18.6923C5 18.7693 5.03208 18.9038 5.09625 18.9038C5.16025 18.9679 5.23075 19 5.30775 19H18.6923C18.7693 19 18.8398 18.9679 18.9038 18.9038C18.9679 18.8398 19 18.7693 19 18.6923V12.75H5Z"
        fill="currentColor"
      />
      <path
        d="M10 15.1923H11.25V13.9423C11.25 13.7294 11.3218 13.5513 11.4655 13.4078C11.609 13.2641 11.7872 13.1923 12 13.1923C12.2128 13.1923 12.391 13.2641 12.5345 13.4078C12.6782 13.5513 12.75 13.7294 12.75 13.9423V15.1923H14C14.2128 15.1923 14.391 15.2641 14.5345 15.4078C14.6782 15.5513 14.75 15.7294 14.75 15.9423C14.75 16.1551 14.6782 16.3333 14.5345 16.4768C14.391 16.6204 14.2128 16.6923 14 16.6923H12.75V17.9423C12.75 18.1551 12.6782 18.3333 12.5345 18.4768C12.391 18.6204 12.2128 18.6923 12 18.6923C11.7872 18.6923 11.609 18.6204 11.4655 18.4768C11.3218 18.3333 11.25 18.1551 11.25 17.9423V16.6923H10C9.78717 16.6923 9.609 16.6204 9.4655 16.4768C9.32183 16.3333 9.25 16.1551 9.25 15.9423C9.25 15.7294 9.32183 15.5513 9.4655 15.4078C9.609 15.2641 9.78717 15.1923 10 15.1923Z"
        fill="currentColor"
      />
      <path
        d="M10.2776 7.28019L13.7224 7.28019C13.9353 7.28019 14.1134 7.35202 14.2569 7.49569C14.4006 7.63919 14.4724 7.81735 14.4724 8.03019C14.4724 8.24302 14.4006 8.42119 14.2569 8.56469C14.1134 8.70835 13.9353 8.78019 13.7224 8.78019H10.2776C10.0647 8.78019 9.88656 8.70835 9.74306 8.56469C9.5994 8.42119 9.52756 8.24302 9.52756 8.03019C9.52756 7.81735 9.5994 7.63919 9.74306 7.49569C9.88656 7.35202 10.0647 7.28019 10.2776 7.28019Z"
        fill="currentColor"
      />
    </svg>
  );
  FileExplorerIcon = ({ ...props }) => {
    var svgIdPrefix = useSvgIdPrefix();
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        aria-label="File Explorer"
        role="img"
        width={props.width || 16}
        height={props.height || 16}
        viewBox="0 0 252 252"
        {...props}
      >
        <defs>
          <linearGradient
            id={`${svgIdPrefix}explorer-linear0`}
            gradientUnits="userSpaceOnUse"
            x1="6"
            y1="2"
            x2="6"
            y2="8.5"
            gradientTransform="matrix(10.5,0,0,10.5,0,0)"
          >
            <stop offset="0" stopColor="rgb(0%,0%,0%)" stopOpacity="0" />
            <stop offset="1" stopColor="rgb(0%,0%,0%)" stopOpacity="0.101961" />
          </linearGradient>
          <linearGradient
            id={`${svgIdPrefix}explorer-linear1`}
            gradientUnits="userSpaceOnUse"
            x1="10"
            y1="14"
            x2="16.5"
            y2="20.5"
            gradientTransform="matrix(10.5,0,0,10.5,0,0)"
          >
            <stop offset="0" stopColor="rgb(0%,0%,0%)" stopOpacity="0.101961" />
            <stop offset="1" stopColor="rgb(0%,0%,0%)" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id={`${svgIdPrefix}explorer-linear2`}
            gradientUnits="userSpaceOnUse"
            x1="17.641174"
            y1="14.441162"
            x2="23.80711"
            y2="20.607098"
            gradientTransform="matrix(10.5,0,0,10.5,0,0)"
          >
            <stop offset="0" stopColor="rgb(0%,0%,0%)" stopOpacity="0.101961" />
            <stop offset="1" stopColor="rgb(0%,0%,0%)" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id={`${svgIdPrefix}explorer-linear3`}
            gradientUnits="userSpaceOnUse"
            x1="-1.580572"
            y1="6.16727"
            x2="24.814522"
            y2="18.475504"
            gradientTransform="matrix(10.5,0,0,10.5,0,0)"
          >
            <stop offset="0" stopColor="rgb(100%,100%,100%)" stopOpacity="0.2" />
            <stop offset="1" stopColor="rgb(100%,100%,100%)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g>
          <path
            stroke="none"
            fillRule="nonzero"
            fill="rgb(100%,89.803922%,36.862745%)"
            fillOpacity="1"
            d="M 126 89.25 L 0 89.25 L 0 31.5 C 0 25.699219 4.699219 21 10.5 21 L 99.75 21 L 126 42 Z M 126 89.25 "
          />
          <path
            stroke="none"
            fillRule="nonzero"
            fill={`url(#${svgIdPrefix}explorer-linear0)`}
            d="M 126 89.25 L 0 89.25 L 0 31.5 C 0 25.699219 4.699219 21 10.5 21 L 99.75 21 L 126 42 Z M 126 89.25 "
          />
          <path
            stroke="none"
            fillRule="nonzero"
            fill="rgb(100%,100%,100%)"
            fillOpacity="0.2"
            d="M 99.75 21 L 10.5 21 C 4.699219 21 0 25.699219 0 31.5 L 0 34.125 C 0 28.324219 4.699219 23.625 10.5 23.625 L 99.75 23.625 L 126 44.625 L 126 42 Z M 99.75 21 "
          />
          <path
            stroke="none"
            fillRule="nonzero"
            fill="rgb(100%,86.666667%,33.333333%)"
            fillOpacity="1"
            d="M 241.5 42 L 126 42 L 99.75 63 L 10.5 63 C 4.699219 63 0 67.699219 0 73.5 L 0 210 C 0 215.800781 4.699219 220.5 10.5 220.5 L 241.5 220.5 C 247.300781 220.5 252 215.800781 252 210 L 252 52.5 C 252 46.699219 247.300781 42 241.5 42 Z M 241.5 42 "
          />
          <path
            stroke="none"
            fillRule="nonzero"
            fill="rgb(0%,0%,0%)"
            fillOpacity="0.101961"
            d="M 241.5 217.875 L 10.5 217.875 C 4.699219 217.875 0 213.171875 0 207.375 L 0 210 C 0 215.796875 4.699219 220.5 10.5 220.5 L 241.5 220.5 C 247.300781 220.5 252 215.796875 252 210 L 252 207.375 C 252 213.171875 247.300781 217.875 241.5 217.875 Z M 241.5 217.875 "
          />
          <path
            stroke="none"
            fillRule="nonzero"
            fill="rgb(8.235294%,74.509804%,94.117647%)"
            fillOpacity="1"
            d="M 199.5 126 L 52.5 126 C 46.699219 126 42 130.699219 42 136.5 L 42 225.75 C 42 228.648438 44.351562 231 47.25 231 L 78.75 231 C 81.648438 231 84 228.648438 84 225.75 L 84 168 L 168 168 L 168 225.75 C 168 228.648438 170.351562 231 173.25 231 L 204.75 231 C 207.648438 231 210 228.648438 210 225.75 L 210 136.5 C 210 130.699219 205.300781 126 199.5 126 Z M 199.5 126 "
          />
          <path
            stroke="none"
            fillRule="nonzero"
            fill="rgb(100%,100%,100%)"
            fillOpacity="0.2"
            d="M 241.5 42 L 126 42 L 99.75 63 L 10.5 63 C 4.699219 63 0 67.699219 0 73.5 L 0 76.125 C 0 70.324219 4.699219 65.625 10.5 65.625 L 99.75 65.625 L 126 44.625 L 241.5 44.625 C 247.300781 44.625 252 49.324219 252 55.125 L 252 52.5 C 252 46.699219 247.300781 42 241.5 42 Z M 241.5 42 "
          />
          <path
            stroke="none"
            fillRule="nonzero"
            fill="rgb(100%,100%,100%)"
            fillOpacity="0.2"
            d="M 199.5 126 L 52.5 126 C 46.699219 126 42 130.699219 42 136.5 L 42 139.125 C 42 133.324219 46.699219 128.625 52.5 128.625 L 199.5 128.625 C 205.300781 128.625 210 133.324219 210 139.125 L 210 136.5 C 210 130.699219 205.300781 126 199.5 126 Z M 199.5 126 "
          />
          <path
            stroke="none"
            fillRule="nonzero"
            fill="rgb(0%,0%,0%)"
            fillOpacity="0.101961"
            d="M 204.75 228.375 L 173.25 228.375 C 170.351562 228.375 168 226.023438 168 223.125 L 168 225.75 C 168 228.648438 170.351562 231 173.25 231 L 204.75 231 C 207.648438 231 210 228.648438 210 225.75 L 210 223.125 C 210 226.023438 207.648438 228.375 204.75 228.375 Z M 204.75 228.375 "
          />
          <path
            stroke="none"
            fillRule="nonzero"
            fill="rgb(0%,0%,0%)"
            fillOpacity="0.101961"
            d="M 78.75 228.375 L 47.25 228.375 C 44.351562 228.375 42 226.023438 42 223.125 L 42 225.75 C 42 228.648438 44.351562 231 47.25 231 L 78.75 231 C 81.648438 231 84 228.648438 84 225.75 L 84 223.125 C 84 226.023438 81.648438 228.375 78.75 228.375 Z M 78.75 228.375 "
          />
          <path
            stroke="none"
            fillRule="nonzero"
            fill="rgb(0%,0%,0%)"
            fillOpacity="0.101961"
            d="M 84 165.375 L 168 165.375 L 168 168 L 84 168 Z M 84 165.375 "
          />
          <path
            stroke="none"
            fillRule="nonzero"
            fill="rgb(100%,100%,100%)"
            fillOpacity="1"
            d="M 21 36.75 L 94.5 36.75 L 94.5 47.25 L 21 47.25 Z M 21 36.75 "
          />
          <path
            stroke="none"
            fillRule="nonzero"
            fill="rgb(50.980392%,76.470588%,25.490196%)"
            fillOpacity="1"
            d="M 21 36.75 L 36.75 36.75 L 36.75 47.25 L 21 47.25 Z M 21 36.75 "
          />
          <path
            stroke="none"
            fillRule="nonzero"
            fill={`url(#${svgIdPrefix}explorer-linear1)`}
            d="M 84 168 L 136.5 220.5 L 168 220.5 L 168 168 "
          />
          <path
            stroke="none"
            fillRule="nonzero"
            fill={`url(#${svgIdPrefix}explorer-linear2)`}
            d="M 207.28125 129.582031 L 207.28125 129.601562 C 208.921875 131.453125 210 133.828125 210 136.5 L 210 220.5 L 241.5 220.5 C 247.300781 220.5 252 215.796875 252 210 L 252 174.300781 Z M 207.28125 129.582031 "
          />
          <path
            stroke="none"
            fillRule="nonzero"
            fill={`url(#${svgIdPrefix}explorer-linear3)`}
            d="M 241.5 42 L 126 42 L 99.75 21 L 10.5 21 C 4.699219 21 0 25.699219 0 31.5 L 0 210 C 0 215.796875 4.699219 220.5 10.5 220.5 L 42 220.5 L 42 225.75 C 42 228.648438 44.351562 231 47.25 231 L 78.75 231 C 81.648438 231 84 228.648438 84 225.75 L 84 220.5 L 168 220.5 L 168 225.75 C 168 228.648438 170.351562 231 173.25 231 L 204.75 231 C 207.648438 231 210 228.648438 210 225.75 L 210 220.5 L 241.5 220.5 C 247.300781 220.5 252 215.796875 252 210 L 252 52.5 C 252 46.699219 247.300781 42 241.5 42 Z M 241.5 42 "
          />
        </g>
      </svg>
    );
  };
  FileExplorerIcon.displayName = "FileExplorerIcon";
  FinderIcon = ({ ...props }) => {
    var svgIdPrefix = useSvgIdPrefix();
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Finder"
        role="img"
        width={props.width || 16}
        height={props.height || 16}
        viewBox="0 0 512 512"
        {...props}
      >
        <rect width="512" height="512" rx="15%" fill={`url(#${svgIdPrefix}finder-a)`} />
        <defs>
          <linearGradient id={`${svgIdPrefix}finder-a`} x2="0" y1="100%">
            <stop offset="0" stopColor="#1e73f2" />
            <stop offset="1" stopColor="#19d3fd" />
          </linearGradient>
          <linearGradient id={`${svgIdPrefix}finder-b`} x2="0" y1="100%">
            <stop offset="0" stopColor="#dbe9f4" />
            <stop offset="1" stopColor="#f7f6f6" />
          </linearGradient>
        </defs>
        <path
          fill={`url(#${svgIdPrefix}finder-b)`}
          d="M435.2 0H274.4c-21.2 49.2-59.2 129.6-60.8 283.4a9.9 9.9 0 0010 10.1h58.7a9.9 9.9 0 019.9 10.2A933.3 933.3 0 00311.3 512h123.9a76.8 76.8 0 0076.8-76.8V76.8A76.8 76.8 0 00435.2 0z"
        />
        <path
          fill="none"
          stroke="#000000"
          strokeLinecap="round"
          strokeWidth="20"
          d="M371 149v34m-229-34v34m263.4 147.2a215.2 215.2 0 01-298.8 0"
        />
      </svg>
    );
  };
  FinderIcon.displayName = "FinderIcon";
  FolderArchiveIcon = ({ size: size, ...restProps }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size || restProps.width || 16}
      height={size || restProps.height || 16}
      viewBox="0 0 24 24"
      fill="none"
      {...restProps}
    >
      <path
        d="M4 18V6V10.3672V10V18ZM4.30775 19.5C3.80258 19.5 3.375 19.325 3.025 18.975C2.675 18.625 2.5 18.1974 2.5 17.6922V6.30775C2.5 5.80258 2.675 5.375 3.025 5.025C3.375 4.675 3.80258 4.5 4.30775 4.5H9.05C9.291 4.5 9.52275 4.54683 9.74525 4.6405C9.96758 4.734 10.1608 4.86283 10.325 5.027L11.798 6.5H19.6923C20.1974 6.5 20.625 6.675 20.975 7.025C21.325 7.375 21.5 7.80258 21.5 8.30775V10.3172C21.5 10.5301 21.4282 10.7083 21.2845 10.852C21.141 10.9955 20.9628 11.0672 20.75 11.0672C20.5372 11.0672 20.359 10.9955 20.2155 10.852C20.0718 10.7083 20 10.5301 20 10.3172V8.30775C20 8.21792 19.9712 8.14417 19.9135 8.0865C19.8558 8.02883 19.7821 8 19.6923 8H11.1845L9.1845 6H4.30775C4.21792 6 4.14417 6.02883 4.0865 6.0865C4.02883 6.14417 4 6.21792 4 6.30775V17.6922C4 17.7821 4.02883 17.8558 4.0865 17.9135C4.14417 17.9712 4.21792 18 4.30775 18H11.3942C11.6071 18 11.7853 18.0718 11.9288 18.2155C12.0724 18.359 12.1442 18.5372 12.1442 18.75C12.1442 18.9628 12.0724 19.141 11.9288 19.2845C11.7853 19.4282 11.6071 19.5 11.3942 19.5H4.30775Z"
        fill="currentColor"
      />
      <path
        d="M18.1003 16.3015C18.0048 16.397 17.957 16.5136 17.957 16.6512V17.6254L17.7351 17.4035C17.643 17.3115 17.5301 17.2664 17.3964 17.2683C17.2626 17.2703 17.1477 17.3213 17.0517 17.4212C16.9596 17.5172 16.9145 17.6331 16.9165 17.7689C16.9184 17.9045 16.9654 18.0184 17.0575 18.1105L18.0584 19.1115C18.1693 19.2183 18.2989 19.2727 18.4473 19.2747C18.5957 19.2766 18.7253 19.2222 18.836 19.1115L19.8487 18.0987C19.9408 18.0067 19.9869 17.8928 19.9869 17.7571C19.9869 17.6213 19.9369 17.5035 19.837 17.4035C19.7488 17.3115 19.6378 17.2654 19.5041 17.2654C19.3703 17.2654 19.2574 17.3115 19.1653 17.4035L18.9434 17.6254V16.6512C18.9434 16.5136 18.8957 16.397 18.8001 16.3015C18.7045 16.2059 18.5879 16.1581 18.4502 16.1581C18.3125 16.1581 18.1959 16.2059 18.1003 16.3015ZM15.6042 15.5603V19.7962H21.2962V15.5603H15.6042ZM15.6042 20.9004C15.2965 20.9004 15.0356 20.7933 14.8214 20.5791C14.6071 20.3648 14.5 20.1039 14.5 19.7962V14.8809C14.5 14.7484 14.5225 14.6222 14.5675 14.5025C14.6125 14.3828 14.676 14.273 14.7581 14.173L15.4498 13.3669C15.5497 13.2461 15.6707 13.1548 15.8127 13.0928C15.9548 13.0309 16.1021 13 16.2546 13H20.6458C20.7983 13 20.9456 13.0309 21.0877 13.0928C21.2297 13.1548 21.3507 13.2461 21.4506 13.3669L22.1423 14.173C22.2244 14.273 22.2879 14.3828 22.3329 14.5025C22.3779 14.6222 22.4004 14.7484 22.4004 14.8809V19.7962C22.4004 20.1039 22.2933 20.3648 22.0791 20.5791C21.8648 20.7933 21.6039 20.9004 21.2962 20.9004H15.6042ZM15.9062 14.515H20.9942L20.64 14.0983H16.2604L15.9062 14.515Z"
        fill="currentColor"
      />
    </svg>
  );
  FolderArchiveIcon.displayName = "FolderArchiveIcon";
  FolderOpenArchiveIcon = ({ size: size, ...restProps }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size || restProps.width || 16}
      height={size || restProps.height || 16}
      viewBox="0 0 24 24"
      fill="none"
      {...restProps}
    >
      <path
        d="M4.30775 4.5H9.05C9.291 4.5 9.52275 4.54683 9.74525 4.6405C9.96758 4.734 10.1608 4.86283 10.325 5.027L11.798 6.5H19.6923C20.1974 6.5 20.625 6.675 20.975 7.025C21.325 7.375 21.5 7.80258 21.5 8.30775V8.5H11.1845L9.1845 6.5H4.30775C4.21792 6.5 4.14417 6.52883 4.0865 6.5865C4.02883 6.64417 4 6.71792 4 6.80775V17.6922C4 17.7821 4.02883 17.8558 4.0865 17.9135C4.14417 17.9712 4.21792 18 4.30775 18H11.3942C11.6071 18 11.7853 18.0718 11.9288 18.2155C12.0724 18.359 12.1442 18.5372 12.1442 18.75C12.1442 18.9628 12.0724 19.141 11.9288 19.2845C11.7853 19.4282 11.6071 19.5 11.3942 19.5H4.30775C3.80258 19.5 3.375 19.325 3.025 18.975C2.675 18.625 2.5 18.1974 2.5 17.6922V6.30775C2.5 5.80258 2.675 5.375 3.025 5.025C3.375 4.675 3.80258 4.5 4.30775 4.5Z"
        fill="currentColor"
      />
      <path
        d="M4.0 17.69L6.52 10.19H22.5C22.9142 10.19 23.25 10.5258 23.25 10.94C23.25 11.3542 22.9142 11.69 22.5 11.69H7.65L5.76 18H11.3942C11.6071 18 11.7853 18.0718 11.9288 18.2155C12.0724 18.359 12.1442 18.5372 12.1442 18.75C12.1442 18.9628 12.0724 19.141 11.9288 19.2845C11.7853 19.4282 11.6071 19.5 11.3942 19.5H4.25C4.08 19.5 3.96 19.38 3.93 19.22C3.9 19.06 3.95 18.88 4.0 18.7L4.0 17.69Z"
        fill="currentColor"
      />
      <path
        d="M18.1003 16.3015C18.0048 16.397 17.957 16.5136 17.957 16.6512V17.6254L17.7351 17.4035C17.643 17.3115 17.5301 17.2664 17.3964 17.2683C17.2626 17.2703 17.1477 17.3213 17.0517 17.4212C16.9596 17.5172 16.9145 17.6331 16.9165 17.7689C16.9184 17.9045 16.9654 18.0184 17.0575 18.1105L18.0584 19.1115C18.1693 19.2183 18.2989 19.2727 18.4473 19.2747C18.5957 19.2766 18.7253 19.2222 18.836 19.1115L19.8487 18.0987C19.9408 18.0067 19.9869 17.8928 19.9869 17.7571C19.9869 17.6213 19.9369 17.5035 19.837 17.4035C19.7488 17.3115 19.6378 17.2654 19.5041 17.2654C19.3703 17.2654 19.2574 17.3115 19.1653 17.4035L18.9434 17.6254V16.6512C18.9434 16.5136 18.8957 16.397 18.8001 16.3015C18.7045 16.2059 18.5879 16.1581 18.4502 16.1581C18.3125 16.1581 18.1959 16.2059 18.1003 16.3015ZM15.6042 15.5603V19.7962H21.2962V15.5603H15.6042ZM15.6042 20.9004C15.2965 20.9004 15.0356 20.7933 14.8214 20.5791C14.6071 20.3648 14.5 20.1039 14.5 19.7962V14.8809C14.5 14.7484 14.5225 14.6222 14.5675 14.5025C14.6125 14.3828 14.676 14.273 14.7581 14.173L15.4498 13.3669C15.5497 13.2461 15.6707 13.1548 15.8127 13.0928C15.9548 13.0309 16.1021 13 16.2546 13H20.6458C20.7983 13 20.9456 13.0309 21.0877 13.0928C21.2297 13.1548 21.3507 13.2461 21.4506 13.3669L22.1423 14.173C22.2244 14.273 22.2879 14.3828 22.3329 14.5025C22.3779 14.6222 22.4004 14.7484 22.4004 14.8809V19.7962C22.4004 20.1039 22.2933 20.3648 22.0791 20.5791C21.8648 20.7933 21.6039 20.9004 21.2962 20.9004H15.6042ZM15.9062 14.515H20.9942L20.64 14.0983H16.2604L15.9062 14.515Z"
        fill="currentColor"
      />
    </svg>
  );
  FolderOpenArchiveIcon.displayName = "FolderOpenArchiveIcon";
  FolderPlusIcon = ({ size: size, ...restProps }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size || restProps.width || 16}
      height={size || restProps.height || 16}
      viewBox="0 0 24 24"
      fill="none"
      {...restProps}
    >
      <path
        d="M4 18V6V10.3672V10V18ZM4.30775 19.5C3.80258 19.5 3.375 19.325 3.025 18.975C2.675 18.625 2.5 18.1974 2.5 17.6922V6.30775C2.5 5.80258 2.675 5.375 3.025 5.025C3.375 4.675 3.80258 4.5 4.30775 4.5H9.05C9.291 4.5 9.52275 4.54683 9.74525 4.6405C9.96758 4.734 10.1608 4.86283 10.325 5.027L11.798 6.5H19.6923C20.1974 6.5 20.625 6.675 20.975 7.025C21.325 7.375 21.5 7.80258 21.5 8.30775V10.3172C21.5 10.5301 21.4282 10.7083 21.2845 10.852C21.141 10.9955 20.9628 11.0672 20.75 11.0672C20.5372 11.0672 20.359 10.9955 20.2155 10.852C20.0718 10.7083 20 10.5301 20 10.3172V8.30775C20 8.21792 19.9712 8.14417 19.9135 8.0865C19.8558 8.02883 19.7821 8 19.6923 8H11.1845L9.1845 6H4.30775C4.21792 6 4.14417 6.02883 4.0865 6.0865C4.02883 6.14417 4 6.21792 4 6.30775V17.6922C4 17.7821 4.02883 17.8558 4.0865 17.9135C4.14417 17.9712 4.21792 18 4.30775 18H11.3942C11.6071 18 11.7853 18.0718 11.9288 18.2155C12.0724 18.359 12.1442 18.5372 12.1442 18.75C12.1442 18.9628 12.0724 19.141 11.9288 19.2845C11.7853 19.4282 11.6071 19.5 11.3942 19.5H4.30775Z"
        fill="currentColor"
      />
      <path
        d="M17.5 20V17.75H15.25C15.0372 17.75 14.859 17.6782 14.7155 17.5345C14.5718 17.391 14.5 17.2128 14.5 17C14.5 16.7872 14.5718 16.609 14.7155 16.4655C14.859 16.3218 15.0372 16.25 15.25 16.25H17.5V14C17.5 13.7872 17.5718 13.609 17.7155 13.4655C17.859 13.3218 18.0372 13.25 18.25 13.25C18.4628 13.25 18.641 13.3218 18.7845 13.4655C18.9282 13.609 19 13.7872 19 14V16.25H21.25C21.4628 16.25 21.641 16.3218 21.7845 16.4655C21.9282 16.609 22 16.7872 22 17C22 17.2128 21.9282 17.391 21.7845 17.5345C21.641 17.6782 21.4628 17.75 21.25 17.75H19V20C19 20.2128 18.9282 20.391 18.7845 20.5345C18.641 20.6782 18.4628 20.75 18.25 20.75C18.0372 20.75 17.859 20.6782 17.7155 20.5345C17.5718 20.391 17.5 20.2128 17.5 20Z"
        fill="currentColor"
      />
    </svg>
  );
  FolderPlusIcon.displayName = "FolderPlusIcon";
  AntigravityLogoMark = ({ className = "" }) => (
    <svg
      viewBox="14 15 178 178"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M175.277 181.636C185.19 189.071 200.06 184.115 186.429 170.484C145.536 130.83 154.211 21.7824 103.404 21.7824C52.598 21.7824 61.2723 130.83 20.3794 170.484C5.50927 185.354 21.6186 189.071 31.532 181.636C69.9465 155.614 67.4682 109.764 103.404 109.764C139.341 109.764 136.862 155.614 175.277 181.636Z"
        fill="currentColor"
      />
    </svg>
  );
  GoogleGLogo = ({ size = 16, ...restProps }) => (
    <svg
      width={size || restProps.width || 16}
      height={size || restProps.height || 16}
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...restProps}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M32.582 370.734C15.127 336.291 5.12 297.425 5.12 256c0-41.426 10.007-80.291 27.462-114.735C74.705 57.484 161.047 0 261.12 0c69.12 0 126.836 25.367 171.287 66.793l-73.31 73.309c-26.763-25.135-60.276-38.168-97.977-38.168-66.56 0-123.113 44.917-143.36 105.426-5.12 15.36-8.146 31.65-8.146 48.64 0 16.989 3.026 33.28 8.146 48.64l-.303.232h.303c20.247 60.51 76.8 105.426 143.36 105.426 34.443 0 63.534-9.31 86.341-24.67 27.23-18.152 45.382-45.148 51.433-77.032H261.12v-99.142h241.105c3.025 16.757 4.654 34.211 4.654 52.364 0 77.963-27.927 143.592-76.334 188.276-42.356 39.098-100.305 61.905-169.425 61.905-100.073 0-186.415-57.483-228.538-141.032v-.233z"
        fill="currentColor"
      />
    </svg>
  );
  GoogleGLogo.displayName = "GoogleGLogo";
  LaptopShieldIcon = ({ size: size, ...restProps }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size || restProps.width || 16}
      height={size || restProps.height || 16}
      viewBox="0 0 24 24"
      fill="none"
      {...restProps}
    >
      <path
        d="M4.5 11.1094V6.59619C4.5 6.21635 4.60925 5.87444 4.82775 5.57044C5.04608 5.26661 5.3285 5.04636 5.675 4.90969L11.3673 2.78469C11.5814 2.70769 11.7923 2.66919 12 2.66919C12.2077 2.66919 12.4186 2.70769 12.6328 2.78469L18.325 4.90969C18.6715 5.04636 18.9539 5.26661 19.1723 5.57044C19.3908 5.87444 19.5 6.21635 19.5 6.59619V12.75C19.5 13 19.4218 13.1875 19.2655 13.3125C19.1092 13.4375 18.9373 13.5 18.7498 13.5C18.5371 13.5 18.359 13.4312 18.2155 13.2937C18.0718 13.1562 18 12.975 18 12.75V6.58644C18 6.52244 17.9823 6.46477 17.947 6.41344C17.9118 6.36211 17.8622 6.32361 17.798 6.29794L12.1058 4.17294C12.0738 4.16011 12.0385 4.15369 12 4.15369C11.9615 4.15369 11.9263 4.16011 11.8943 4.17294L6.202 6.29794C6.13783 6.32361 6.08817 6.36211 6.053 6.41344C6.01767 6.46477 6 6.52244 6 6.58644V11.0999C6 13.1166 6.56667 14.9499 7.7 16.5999C8.83333 18.2499 10.2667 19.3499 12 19.8999C12.1588 19.8448 12.0498 19.8934 12.223 19.8176C12.0641 19.8866 12.3963 19.7419 12.223 19.8176C12.4088 19.7331 12.6009 19.728 12.7992 19.8023C12.9974 19.8766 13.1399 20.0067 13.2267 20.1926C13.3114 20.3784 13.3165 20.5705 13.242 20.7688C13.1676 20.9671 13.0376 21.1096 12.8517 21.1963C12.7069 21.2605 12.9674 21.1477 12.7992 21.2195C12.9362 21.1542 12.6312 21.2913 12.7992 21.2195C12.7057 21.2528 12.5052 21.3359 12.4 21.3577C12.2948 21.3794 12.1903 21.3902 12.0865 21.3902C11.9827 21.3902 11.8808 21.3794 11.7808 21.3577C11.6808 21.3359 11.5839 21.3083 11.4903 21.2749C9.38142 20.5249 7.701 19.1961 6.449 17.2884C5.19717 15.3808 4.5475 13.3211 4.5 11.1094Z"
        fill="currentColor"
      />
      <path
        d="M15.2167 21.125C15.1033 21.125 15.0083 21.0867 14.9317 21.01C14.855 20.9333 14.8167 20.7883 14.8167 20.675C14.8167 20.564 14.855 20.421 14.9317 20.3459C15.0083 20.2709 15.1033 20.2333 15.2167 20.2333H21.6C21.7133 20.2333 21.8083 20.2709 21.885 20.346C21.9617 20.4211 22 20.5642 22 20.6752C22 20.7862 21.9617 20.9306 21.885 21.0083C21.8083 21.0861 21.7133 21.125 21.6 21.125H15.2167ZM16.175 19.9C15.8806 19.9 15.6319 19.7986 15.4292 19.5958C15.2264 19.3931 15.125 19.1444 15.125 18.85V16.05C15.125 15.7556 15.2264 15.5069 15.4292 15.3042C15.6319 15.1014 15.8806 15 16.175 15H20.6417C20.9361 15 21.1847 15.1014 21.3875 15.3042C21.5903 15.5069 21.6917 15.7556 21.6917 16.05V18.85C21.6917 19.1444 21.5903 19.3931 21.3875 19.5958C21.1847 19.7986 20.9361 19.9 20.6417 19.9H16.175ZM16.175 18.85H20.6417V16.05H16.175V18.85Z"
        fill="currentColor"
      />
    </svg>
  );
  LaptopShieldIcon.displayName = "LaptopShieldIcon";
  PauseFillIcon = ({ size: size, ...restProps }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size || restProps.width || 16}
      height={size || restProps.height || 16}
      viewBox="0 -960 960 960"
      fill="currentColor"
      {...restProps}
    >
      <path d="M620-220q-24.54,0-42.27-17.73T560-280V-680q0-24.54 17.73-42.27T620-740h30q24.54,0 42.27,17.73T710-680v400q0,24.54-17.73,42.27T650-220H620Zm-310,0q-24.54,0-42.27-17.73T250-280V-680q0-24.54 17.73-42.27T310-740h30q24.54,0 42.27,17.73T400-680v400q0,24.54-17.73,42.27T340-220H310Z" />
    </svg>
  );
  PauseFillIcon.displayName = "PauseFillIcon";
  PlayArrowFillIcon2 = ({ size: size, ...restProps }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size || restProps.width || 16}
      height={size || restProps.height || 16}
      viewBox="0 -960 960 960"
      fill="currentColor"
      {...restProps}
    >
      <path d="M340-302.23V-657.77q0-15.85 10.85-26t25.31-10.15q4.62,0 9.54,1.31t9.54,3.92L675.07-510.54q8.23,5.62 12.35,13.46T691.54-480t-4.12,17.08t-12.35,13.46L395.23-271.31q-4.62,2.62-9.54,3.92t-9.54,1.31q-14.46,0-25.31-10.15t-10.85-26Z" />
    </svg>
  );
  PlayArrowFillIcon2.displayName = "PlayArrowFillIcon";
  PromoteToChatIcon = ({ size: size, ...restProps }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size || restProps.width || 16}
      height={size || restProps.height || 16}
      viewBox="0 -960 960 960"
      fill="currentColor"
      aria-hidden="true"
      {...restProps}
    >
      <path d="M100-118.46V-787.69Q100-818 121-839t51.31-21H787.69Q818-860 839-839t21,51.31v455.38Q860-302 839-281t-51.31,21H241.54L100-118.46ZM216-320H787.69q4.62,0 8.46-3.85t3.85-8.46V-787.69q0-4.62-3.85-8.46T787.69-800H172.31q-4.62,0-8.46,3.85T160-787.69v523.08L216-320Z" />
      <path d="M450-413.85V-590.62l-74,74L333.85-560L480-706.15L626.15-560L584-516.62l-74-74v176.77H450Z" />
    </svg>
  );
  PromoteToChatIcon.displayName = "PromoteToChatIcon";
  CollapseAllIcon = ({ className: className, size = 24 }) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M12.0005 16.5538L9.4275 19.127C9.289 19.2653 9.11492 19.3362 8.90525 19.3395C8.69575 19.3427 8.5185 19.2718 8.3735 19.127C8.22867 18.982 8.15625 18.8063 8.15625 18.6C8.15625 18.3937 8.22867 18.218 8.3735 18.073L11.3678 15.0788C11.4614 14.9853 11.5602 14.9193 11.664 14.8808C11.7678 14.8423 11.88 14.823 12.0005 14.823C12.121 14.823 12.2332 14.8423 12.337 14.8808C12.4408 14.9193 12.5396 14.9853 12.6332 15.0788L15.6275 18.073C15.7658 18.2115 15.8367 18.3856 15.84 18.5953C15.8432 18.8048 15.7723 18.982 15.6275 19.127C15.4825 19.2718 15.3068 19.3443 15.1005 19.3443C14.8942 19.3443 14.7185 19.2718 14.5735 19.127L12.0005 16.5538ZM12.0005 7.44626L14.5735 4.87301C14.712 4.73468 14.8861 4.66385 15.0957 4.66051C15.3052 4.65735 15.4825 4.72818 15.6275 4.87301C15.7723 5.01801 15.8448 5.19368 15.8448 5.40001C15.8448 5.60635 15.7723 5.78201 15.6275 5.92701L12.6332 8.92126C12.5396 9.01476 12.4408 9.08076 12.337 9.11926C12.2332 9.15776 12.121 9.17701 12.0005 9.17701C11.88 9.17701 11.7678 9.15776 11.664 9.11926C11.5602 9.08076 11.4614 9.01476 11.3678 8.92126L8.3735 5.92701C8.23517 5.78851 8.16433 5.61443 8.161 5.40476C8.15783 5.19526 8.22867 5.01801 8.3735 4.87301C8.5185 4.72818 8.69417 4.65576 8.9005 4.65576C9.10683 4.65576 9.2825 4.72818 9.4275 4.87301L12.0005 7.44626Z"
        fill="currentColor"
      />
      <path
        d="M18.25 12.75H5.75C5.53717 12.75 5.359 12.6782 5.2155 12.5345C5.07183 12.391 5 12.2128 5 12C5 11.7872 5.07183 11.609 5.2155 11.4655C5.359 11.3218 5.53717 11.25 5.75 11.25H18.25C18.4628 11.25 18.641 11.3218 18.7845 11.4655C18.9282 11.609 19 11.7872 19 12C19 12.2128 18.9282 12.391 18.7845 12.5345C18.641 12.6782 18.4628 12.75 18.25 12.75Z"
        fill="currentColor"
      />
    </svg>
  );
  ExpandAllIcon = ({ className: className, size = 24 }) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M12.0002 18.4655L14.5465 15.9192C14.6951 15.7705 14.8743 15.6945 15.084 15.6912C15.2935 15.688 15.4758 15.764 15.631 15.9192C15.7861 16.0744 15.8637 16.2551 15.8637 16.4615C15.8637 16.668 15.7861 16.8487 15.631 17.0037L12.633 20.002C12.5393 20.0955 12.4406 20.1615 12.3367 20.2C12.2329 20.2385 12.1207 20.2577 12.0002 20.2577C11.8797 20.2577 11.7676 20.2385 11.6637 20.2C11.5599 20.1615 11.4611 20.0955 11.3675 20.002L8.36947 17.0037C8.2208 16.855 8.1448 16.6759 8.14147 16.4662C8.1383 16.2567 8.2143 16.0744 8.36947 15.9192C8.52464 15.764 8.70539 15.6865 8.91172 15.6865C9.11822 15.6865 9.29897 15.764 9.45397 15.9192L12.0002 18.4655ZM12.0002 5.59596L9.45397 8.14221C9.3053 8.29088 9.12614 8.36688 8.91647 8.37021C8.70697 8.37338 8.52464 8.29738 8.36947 8.14221C8.2143 7.98704 8.13672 7.80629 8.13672 7.59996C8.13672 7.39363 8.2143 7.21288 8.36947 7.05771L11.3675 4.05971C11.4611 3.96604 11.5599 3.89996 11.6637 3.86146C11.7676 3.82296 11.8797 3.80371 12.0002 3.80371C12.1207 3.80371 12.2332 3.82296 12.3367 3.86146C12.4406 3.89996 12.5393 3.96604 12.633 4.05971L15.631 7.05771C15.7796 7.20638 15.8556 7.38554 15.859 7.59521C15.8621 7.80471 15.7861 7.98704 15.631 8.14221C15.4758 8.29738 15.2951 8.37496 15.0887 8.37496C14.8822 8.37496 14.7015 8.29738 14.5465 8.14221L12.0002 5.59596Z"
        fill="currentColor"
      />
      <path
        d="M18.25 12.75H5.75C5.53717 12.75 5.359 12.6782 5.2155 12.5345C5.07183 12.391 5 12.2128 5 12C5 11.7872 5.07183 11.609 5.2155 11.4655C5.359 11.3218 5.53717 11.25 5.75 11.25H18.25C18.4628 11.25 18.641 11.3218 18.7845 11.4655C18.9282 11.609 19 11.7872 19 12C19 12.2128 18.9282 12.391 18.7845 12.5345C18.641 12.6782 18.4628 12.75 18.25 12.75Z"
        fill="currentColor"
      />
    </svg>
  );
  SparklesIcon = ({ size: size, ...restProps }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size || restProps.width || 16}
      height={size || restProps.height || 16}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...restProps}
    >
      <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
      <path d="M20 2v4" />
      <path d="M22 4h-4" />
      <circle cx="4" cy="20" r="2" />
    </svg>
  );
  SparklesIcon.displayName = "SparklesIcon";
  SquareSlashIcon = (props) => (
    <svg
      width="96"
      height="96"
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M34.8076 65.435L65.4348 34.8076C66.0368 34.2056 66.3375 33.4985 66.3371 32.6863C66.3375 31.8741 66.0368 31.167 65.4348 30.565C64.8328 29.963 64.1257 29.6622 63.3135 29.6627C62.5012 29.6622 61.7941 29.963 61.1921 30.565L30.565 61.1924C29.963 61.7944 29.6622 62.5015 29.6627 63.3137C29.6622 64.1259 29.963 64.833 30.565 65.435C31.167 66.037 31.8741 66.3378 32.6863 66.3373C33.4985 66.3378 34.2056 66.037 34.8076 65.435ZM21.2308 82C19.2101 82 17.4998 81.3 16.0998 79.9C14.6998 78.5 13.9998 76.7897 13.9998 74.769V21.231C13.9998 19.2103 14.6998 17.5 16.0998 16.1C17.4998 14.7 19.2101 14 21.2308 14H74.7688C76.7894 14 78.4997 14.7 79.8997 16.1C81.2997 17.5 81.9997 19.2103 81.9997 21.231V74.769C81.9997 76.7897 81.2997 78.5 79.8997 79.9C78.4997 81.3 76.7894 82 74.7688 82H21.2308ZM21.2308 76H74.7688C75.0768 76 75.3588 75.8717 75.6148 75.615C75.8714 75.359 75.9998 75.077 75.9998 74.769V21.231C75.9998 20.923 75.8714 20.641 75.6148 20.385C75.3588 20.1283 75.0768 20 74.7688 20H21.2308C20.9228 20 20.6408 20.1283 20.3848 20.385C20.1281 20.641 19.9998 20.923 19.9998 21.231V74.769C19.9998 75.077 20.1281 75.359 20.3848 75.615C20.6408 75.8717 20.9228 76 21.2308 76Z"
        fill="currentColor"
      />
    </svg>
  );
  SquareSlashIcon.displayName = "SquareSlashIcon";
  TerminalSquareIcon = (props) => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M4.02975 19.9703C4.38308 20.3234 4.80908 20.5 5.30775 20.5H18.6923C19.1909 20.5 19.6169 20.3234 19.9703 19.9703C20.3234 19.6169 20.5 19.1909 20.5 18.6923V5.30775C20.5 4.80908 20.3234 4.38308 19.9703 4.02975C19.6169 3.67658 19.1909 3.5 18.6923 3.5H5.30775C4.80908 3.5 4.38308 3.67658 4.02975 4.02975C3.67658 4.38308 3.5 4.80908 3.5 5.30775V18.6923C3.5 19.1909 3.67658 19.6169 4.02975 19.9703ZM5.09625 5.09625C5.16025 5.03208 5.23075 5 5.30775 5H18.6923C18.7693 5 18.8398 5.03208 18.9038 5.09625C18.9679 5.16025 19 5.23075 19 5.30775V18.6923C19 18.7693 18.9679 18.8398 18.9038 18.9038C18.8398 18.9679 18.7693 19 18.6923 19H5.30775C5.23075 19 5.16025 18.9679 5.09625 18.9038C5.03208 18.8398 5 18.7693 5 18.6923V5.30775C5 5.23075 5.03208 5.16025 5.09625 5.09625Z"
        fill="currentColor"
      />
      <path
        d="M11.25 15.8122C11.0375 15.8122 10.8594 15.7403 10.7158 15.5965C10.5719 15.4526 10.5 15.2745 10.5 15.062C10.5 14.8493 10.5719 14.6712 10.7158 14.5277C10.8594 14.384 11.0375 14.3122 11.25 14.3122H15.25C15.4625 14.3122 15.6406 14.3841 15.7842 14.528C15.9281 14.6718 16 14.85 16 15.0625C16 15.2751 15.9281 15.4532 15.7842 15.5967C15.6406 15.7404 15.4625 15.8122 15.25 15.8122H11.25Z"
        fill="currentColor"
      />
      <path
        d="M7.223 8.49222L8.72689 9.99995L7.22795 11.4915C7.07928 11.6401 7.00495 11.8167 7.00495 12.0212C7.00495 12.2257 7.07928 12.4023 7.22795 12.551C7.37661 12.6996 7.5517 12.774 7.7532 12.774C7.95453 12.774 8.1307 12.6996 8.2817 12.551L10.2076 10.6327C10.3883 10.4519 10.4786 10.2409 10.4786 9.99995C10.4786 9.75895 10.3883 9.54803 10.2076 9.3672L8.27675 7.43272C8.12575 7.28405 7.94959 7.20972 7.74825 7.20972C7.54675 7.20972 7.37166 7.28405 7.223 7.43272C7.07433 7.58138 7 7.75797 7 7.96247C7 8.16697 7.07433 8.34355 7.223 8.49222Z"
        fill="currentColor"
      />
    </svg>
  );
  TerminalSquareIcon.displayName = "TerminalSquareIcon";
  SymbolOrTerminalIcon = ({ name: name, size = 16, className: className }) =>
    name === "terminal" ? (
      <TerminalSquareIcon width={size} height={size} className={className} />
    ) : (
      <SymbolIcon name={name} size={size} className={className} />
    );
  UpgradeIcon2 = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 24}
      height={props.height || 24}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path
        d="m720-80 120-120-28-28-72 72v-164h-40v164l-72-72-28 28L720-80ZM480-800 243-663l237 137 237-137-237-137ZM120-321v-318q0-22 10.5-40t29.5-29l280-161q10-5 19.5-8t20.5-3q11 0 21 3t19 8l280 161q19 11 29.5 29t10.5 40v159h-80v-116L479-434 200-596v274l240 139v92L160-252q-19-11-29.5-29T120-321ZM578.5-58.5Q520-117 520-200t58.5-141.5Q637-400 720-400t141.5 58.5Q920-283 920-200T861.5-58.5Q803 0 720 0T578.5-58.5ZM480-491Z"
        fill="currentColor"
      />
    </svg>
  );
  UpgradeIcon2.displayName = "UpgradeIcon";
  LogoComponent = ({ size = 16, className: className }) => {
    var svgIdPrefix = useSvgIdPrefix();
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 192 192"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <mask
          id={`${svgIdPrefix}a`}
          width="128"
          height="176"
          x="32"
          y="8"
          maskUnits="userSpaceOnUse"
          style={{
            maskType: "alpha",
          }}
        >
          <path
            fill="#3186ff"
            d="M130.33 184H61.6c-8.94 0-13.42 0-16.96-1.4a20 20 0 0 1-11.24-11.24c-1.4-3.55-1.4-8.02-1.4-16.96V37.6c0-8.94 0-13.42 1.4-16.96A20 20 0 0 1 44.64 9.4C48.18 8 52.66 8 61.6 8H100l54.8 54.8c1.65 1.65 2.48 2.48 3.12 3.42a12 12 0 0 1 1.87 4.5c.2 1.12.2 2.3.2 4.68-.03 48.92-.05 49.4-.05 78.97 0 8.96 0 13.45-1.4 17a20 20 0 0 1-11.24 11.23c-3.55 1.4-8.02 1.4-16.97 1.4"
          />
        </mask>
        <g mask={`url(#${svgIdPrefix}a)`}>
          <path fill="#3186ff" d="M159.94 184H32V8h68l60 60z" />
          <g filter={`url(#${svgIdPrefix}b)`}>
            <path fill={`url(#${svgIdPrefix}c)`} d="M43 192h106V20H43z" />
          </g>
        </g>
        <path fill="#76bbff" d="M155 63c-2.51-1.89-5.62-3-9-3h-33.2A12.8 12.8 0 0 1 100 47.2V8z" />
        <rect width="64" height="12" x="64" y="114" fill="#fff" rx="6" />
        <rect width="48" height="12" x="64" y="143" fill="#fff" rx="6" />
        <defs>
          <linearGradient
            id={`${svgIdPrefix}c`}
            x1="96"
            x2="54.61"
            y1="59.28"
            y2="171.34"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset=".33" stopColor="#3186ff" />
            <stop offset="1" stopColor="#a9a8ff" />
          </linearGradient>
          <filter
            id={`${svgIdPrefix}b`}
            width="130"
            height="196"
            x="31"
            y="8"
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur result="effect1_foregroundBlur_37242_8762" stdDeviation="6" />
          </filter>
        </defs>
      </svg>
    );
  };
  LogoComponent2 = ({ size = 16, className: className }) => {
    var svgIdPrefix = useSvgIdPrefix();
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 192 192"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          fill="#009954"
          d="M183.96 117.4c0 8.94 0 13.41-1.4 16.96a20 20 0 0 1-11.23 11.24c-3.55 1.4-8.02 1.4-16.97 1.4h-60.8c-8.94 0-13.41 0-16.96-1.4a20 20 0 0 1-11.23-11.24c-1.4-3.55-1.4-8.02-1.4-16.96V74.6c0-8.94 0-13.42 1.4-16.96A20 20 0 0 1 76.6 46.4C80.15 45 84.62 45 93.56 45h60.8c8.95 0 13.42 0 16.97 1.4a20 20 0 0 1 11.23 11.24c1.4 3.54 1.4 8.02 1.4 16.96z"
        />
        <mask
          id={`${svgIdPrefix}a`}
          width="161"
          height="128"
          x="7"
          y="32"
          maskUnits="userSpaceOnUse"
          style={{
            maskType: "alpha",
          }}
        >
          <path
            fill="#0ebc5f"
            d="M167.96 130.4c0 8.94 0 13.41-1.4 16.96a20 20 0 0 1-11.23 11.24c-3.55 1.4-8.02 1.4-16.97 1.4H37.56c-8.94 0-13.41 0-16.96-1.4a20 20 0 0 1-11.23-11.24c-1.4-3.55-1.4-8.02-1.4-16.96V61.6c0-8.94 0-13.42 1.4-16.96A20 20 0 0 1 20.6 33.4C24.15 32 28.62 32 37.56 32h100.8c8.95 0 13.42 0 16.97 1.4a20 20 0 0 1 11.23 11.24c1.4 3.54 1.4 8.02 1.4 16.96z"
          />
        </mask>
        <g mask={`url(#${svgIdPrefix}a)`}>
          <path fill="#0ebc5f" d="M167.96 160h-160V32h160z" />
          <g filter={`url(#${svgIdPrefix}b)`}>
            <path
              fill={`url(#${svgIdPrefix}c)`}
              d="M183.96 65a20 20 0 0 0-20-20h-104a20 20 0 0 0-20 20v62a20 20 0 0 0 20 20h104a20 20 0 0 0 20-20z"
            />
          </g>
        </g>
        <path
          fill="#fff"
          d="M47.96 122a6 6 0 0 1-6-6V77h-14a6 6 0 0 1 0-12h14V52a6 6 0 0 1 12 0v13h58a6 6 0 1 1 0 12h-58v39a6 6 0 0 1-6 6"
        />
        <defs>
          <linearGradient
            id={`${svgIdPrefix}c`}
            x1="61.73"
            x2="163.21"
            y1="88.31"
            y2="88.31"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#0ebc5f" />
            <stop offset=".95" stopColor="#78c9ff" />
          </linearGradient>
          <filter
            id={`${svgIdPrefix}b`}
            width="168"
            height="126"
            x="27.96"
            y="33"
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur result="effect1_foregroundBlur_2015_872" stdDeviation="6" />
          </filter>
        </defs>
      </svg>
    );
  };
  LogoComponent3 = ({ size = 16, className: className }) => {
    var svgIdPrefix = useSvgIdPrefix();
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 192 192"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          fill={`url(#${svgIdPrefix}a)`}
          d="M12.591 63.318c-2.493-15.262 7.858-29.655 23.12-32.148l96.724-15.8c15.262-2.492 29.655 7.859 32.148 23.12l14.732 90.189c2.493 15.262-7.858 29.655-23.12 32.148l-96.724 15.8c-15.262 2.493-29.655-7.858-32.148-23.12z"
        />
        <path
          fill={`url(#${svgIdPrefix}b)`}
          d="M12 61.6c0-8.943 0-13.415 1.405-16.962a20 20 0 0 1 11.233-11.233C28.185 32 32.656 32 41.6 32h108.8c8.943 0 13.415 0 16.962 1.404a20 20 0 0 1 11.234 11.234C180 48.185 180 52.657 180 61.6v68.8c0 8.943 0 13.415-1.404 16.962a20 20 0 0 1-11.234 11.234C163.815 160 159.343 160 150.4 160H41.6c-8.943 0-13.415 0-16.963-1.404a20 20 0 0 1-11.232-11.234C12 143.815 12 139.343 12 130.4z"
        />
        <mask
          id={`${svgIdPrefix}e`}
          width="168"
          height="128"
          x="12"
          y="32"
          maskUnits="userSpaceOnUse"
          style={{
            maskType: "alpha",
          }}
        >
          <path
            fill="#fec700"
            d="M12 61.6c0-8.943 0-13.415 1.405-16.962a20 20 0 0 1 11.233-11.233C28.185 32 32.656 32 41.6 32h108.8c8.943 0 13.415 0 16.962 1.404a20 20 0 0 1 11.234 11.234C180 48.185 180 52.657 180 61.6v68.8c0 8.943 0 13.415-1.404 16.962a20 20 0 0 1-11.234 11.234C163.815 160 159.343 160 150.4 160H41.6c-8.943 0-13.415 0-16.963-1.404a20 20 0 0 1-11.232-11.234C12 143.815 12 139.343 12 130.4z"
          />
        </mask>
        <g filter={`url(#${svgIdPrefix}c)`} mask={`url(#${svgIdPrefix}e)`}>
          <path fill="#ffbe00" d="m33.74 191.516 144.396-21.58L153.304 3.781 8.907 25.361z" />
          <path
            fill={`url(#${svgIdPrefix}f)`}
            d="m33.74 191.516 144.396-21.58L153.304 3.781 8.907 25.361z"
          />
        </g>
        <path
          fill="#fff"
          fillRule="evenodd"
          d="M148 58a6 6 0 0 1 6 6v64a6 6 0 0 1-6 6H44l-.309-.008A6 6 0 0 1 38 128V64a6 6 0 0 1 5.691-5.992L44 58zm-98 64h92V70H50z"
          clipRule="evenodd"
        />
        <defs>
          <linearGradient
            id={`${svgIdPrefix}a`}
            x1="84.07"
            x2="157.2"
            y1="23.27"
            y2="160.82"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset=".2" stopColor="#ffdb0f" />
            <stop offset=".67" stopColor="#ffbe00" />
            <stop offset=".91" stopColor="#ffa8e3" />
          </linearGradient>
          <linearGradient
            id={`${svgIdPrefix}b`}
            x1="96"
            x2="96"
            y1="32"
            y2="160"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#ffbe00" />
            <stop offset="1" stopColor="#fec700" />
          </linearGradient>
          <linearGradient
            id={`${svgIdPrefix}f`}
            x1="108.52"
            x2="83.96"
            y1="168.16"
            y2="25.27"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset=".07" stopColor="#fff549" />
            <stop offset=".78" stopColor="#ffbe00" stopOpacity="0" />
          </linearGradient>
          <filter
            id={`${svgIdPrefix}c`}
            width="193.23"
            height="211.73"
            x="-3.09"
            y="-8.22"
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur result="effect1_foregroundBlur_37552_9023" stdDeviation="6" />
          </filter>
        </defs>
      </svg>
    );
  };
  LogoComponent5 = ({ size = 16, className: className }) => {
    var svgIdPrefix = useSvgIdPrefix();
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        fill="none"
        viewBox="0 0 24 24"
        className={className}
        aria-hidden="true"
      >
        <mask
          id={`${svgIdPrefix}a`}
          width="22"
          height="20"
          x="1"
          y="1"
          maskUnits="userSpaceOnUse"
          style={{
            maskType: "alpha",
          }}
        >
          <path
            fill="#b43333"
            d="M7.89 4.13a4.75 4.75 0 0 1 8.22 0l5.63 9.74A4.75 4.75 0 0 1 17.63 21H6.37a4.75 4.75 0 0 1-4.11-7.13z"
          />
        </mask>
        <g mask={`url(#${svgIdPrefix}a)`}>
          <path fill={`url(#${svgIdPrefix}b)`} d="M25.86 21H14.38L12 16.88l5.74-9.94z" />
          <path fill={`url(#${svgIdPrefix}c)`} d="M-1.86 21 6.26 6.94l-2.38 4.12h4.75L14.37 21z" />
          <path fill={`url(#${svgIdPrefix}d)`} d="m12-3.01 5.74 9.94-2.37 4.12H3.88z" />
        </g>
        <defs>
          <linearGradient
            id={`${svgIdPrefix}b`}
            x1="24.2"
            x2="12.89"
            y1="20.2"
            y2="13.4"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset=".09" stopColor="#ffe921" />
            <stop offset="1" stopColor="#fec700" />
          </linearGradient>
          <linearGradient
            id={`${svgIdPrefix}c`}
            x1="14.3"
            x2="1.94"
            y1="22.2"
            y2="14.72"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset=".15" stopColor="#a9a8ff" />
            <stop offset=".33" stopColor="#6d97ff" />
            <stop offset=".48" stopColor="#3186ff" />
          </linearGradient>
          <linearGradient
            id={`${svgIdPrefix}d`}
            x1="16.11"
            x2="3.59"
            y1="4.23"
            y2="10.08"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset=".55" stopColor="#0ebc5f" />
            <stop offset=".85" stopColor="#78c9ff" />
          </linearGradient>
        </defs>
      </svg>
    );
  };
  LogoComponent6 = ({ size = 16, className: className }) => {
    var svgIdPrefix = useSvgIdPrefix();
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 192 192"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <rect width="160" height="96" x="16" y="28" fill="#00AF57" rx="48" />
        <path
          fill="#0EBC5F"
          d="M133 48c28.167 0 51 22.834 51 51 0 28.167-22.833 51-51 51H96.624l-34.857 23.064c-3.86 2.544-5.789 3.816-7.372 3.92a6 6 0 0 1-5.612-3.022C48 172.583 48 170.271 48 165.649V148.81C25.121 143.78 8 123.39 8 99c0-28.166 22.834-51 51-51h74z"
        />
        <mask
          id={`${svgIdPrefix}a`}
          width="176"
          height="129"
          x="8"
          y="48"
          maskUnits="userSpaceOnUse"
          style={{
            maskType: "alpha",
          }}
        >
          <path
            fill="#0EBC5F"
            d="M133 48c28.167 0 51 22.834 51 51 0 28.167-22.833 51-51 51H96.722l-39.428 25.896c-3.99 2.62-9.294-.242-9.294-5.015V148.81C25.121 143.78 8 123.39 8 99c0-28.166 22.834-51 51-51h74z"
          />
        </mask>
        <g mask={`url(#${svgIdPrefix}a)`}>
          <rect width="160" height="96" x="16" y="28" fill="#0EBC5F" rx="48" />
          <rect width="160" height="96" x="16" y="28" fill={`url(#${svgIdPrefix}b)`} rx="48" />
          <path
            stroke="#fff"
            strokeLinecap="round"
            strokeWidth="12"
            d="M62 94s8.84 18 34 18 34-17.182 34-17.182"
          />
        </g>
        <defs>
          <linearGradient
            id={`${svgIdPrefix}b`}
            x1="96"
            x2="96"
            y1="28"
            y2="124"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset=".09" stopColor="#94D4FF" />
            <stop offset=".28" stopColor="#78C9FF" />
            <stop offset=".88" stopColor="#01AE58" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    );
  };
  LogoComponent8 = ({ size = 16, className: className }) => {
    var svgIdPrefix = useSvgIdPrefix();
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${svgIdPrefix}a`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4285F4" />
            <stop offset="100%" stopColor="#7B61FF" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="48" fill={`url(#${svgIdPrefix}a) #5E73FA`} />
        <path d="M50 20 L53 44 L77 50 L53 56 L50 80 L47 56 L23 50 L47 44 Z" fill="#fff" />
      </svg>
    );
  };
  LogoComponent4 = ({
    size = 16,
    className: className,
    discFill = "#1e8e3e",
    discStroke: discStroke,
    checkFill = "#fff",
    "data-review-state": dataReviewState,
  }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 192 192"
      className={className}
      data-review-state={dataReviewState}
      aria-hidden="true"
    >
      <path d="M0 0h192v192H0z" fill="none" />
      <path
        d={
          discStroke
            ? "M176 96c0 44.2-35.8 80-80 80S16 140.2 16 96 51.8 16 96 16s80 35.8 80 80z"
            : "M184 96c0 48.8-39.2 88-88 88S8 144.8 8 96 47.2 8 96 8s88 39.2 88 88z"
        }
        fill={discFill}
        stroke={discStroke}
        strokeWidth={discStroke ? 16 : undefined}
      />
      {!discStroke && (
        <path
          d="M144.7 65.3c-4.4-4.4-11.4-4.4-15.8 0l-50.2 50.2-15.6-15.6c-4.4-4.4-11.4-4.4-15.8 0s-4.4 11.4 0 15.8l23.5 23.5c1.5 1.5 3.4 2.5 5.4 3 3.6.8 7.6-.2 10.4-3l58.1-58.1c4.4-4.4 4.4-11.5 0-15.8z"
          fill="#202124"
          opacity=".4"
        />
      )}
      <path
        d="M144.7 59.3c-4.4-4.4-11.4-4.4-15.8 0l-50.2 50.2-15.6-15.6c-4.4-4.4-11.4-4.4-15.8 0s-4.4 11.4 0 15.8l23.5 23.5c1.5 1.5 3.4 2.5 5.4 3 3.6.8 7.6-.2 10.4-3l58.1-58.1c4.4-4.4 4.4-11.5 0-15.8z"
        fill={checkFill}
      />
    </svg>
  );
  LogoComponent7 = ({ size = 16, className: className }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0.3364 0.2467 24 24"
      fill="none"
      className={className}
      data-testid="github-logo-icon"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.3364 2.2467C6.81143 2.2467 2.33643 6.7217 2.33643 12.2467C2.33643 16.6717 5.19893 20.4092 9.17393 21.7342C9.67393 21.8217 9.86143 21.5217 9.86143 21.2592C9.86143 21.0217 9.84893 20.2342 9.84893 19.3967C7.33643 19.8592 6.68643 18.7842 6.48643 18.2217C6.37393 17.9342 5.88643 17.0467 5.46143 16.8092C5.11143 16.6217 4.61143 16.1592 5.44893 16.1467C6.23643 16.1342 6.79893 16.8717 6.98643 17.1717C7.88643 18.6842 9.32393 18.2592 9.89893 17.9967C9.98643 17.3467 10.2489 16.9092 10.5364 16.6592C8.31143 16.4092 5.98643 15.5467 5.98643 11.7217C5.98643 10.6342 6.37393 9.7342 7.01143 9.0342C6.91143 8.7842 6.56143 7.7592 7.11143 6.3842C7.11143 6.3842 7.94893 6.1217 9.86143 7.4092C10.6614 7.1842 11.5114 7.0717 12.3614 7.0717C13.2114 7.0717 14.0614 7.1842 14.8614 7.4092C16.7739 6.1092 17.6114 6.3842 17.6114 6.3842C18.1614 7.7592 17.8114 8.7842 17.7114 9.0342C18.3489 9.7342 18.7364 10.6217 18.7364 11.7217C18.7364 15.5592 16.3989 16.4092 14.1739 16.6592C14.5364 16.9717 14.8489 17.5717 14.8489 18.5092C14.8489 19.8467 14.8364 20.9217 14.8364 21.2592C14.8364 21.5217 15.0239 21.8342 15.5239 21.7342C17.5091 21.064 19.2341 19.7882 20.4562 18.0862C21.6783 16.3843 22.3359 14.342 22.3364 12.2467C22.3364 6.7217 17.8614 2.2467 12.3364 2.2467Z"
        fill="currentColor"
      />
    </svg>
  );
  getNormalizedFolderUri = (resource) => {
    resource =
      resource.type.case === "folderUri"
        ? resource.type.value
        : resource.type.case === "gitFolder"
          ? resource.type.value?.folderUri
          : undefined;
    if (!resource) return null;
    resource = tryToFileUri(resource);
    return resource === undefined ? null : resource;
  };
  getUnparseableFolderUris = (resources) => {
    var unparseableUris = [];
    for (let resource of resources ?? []) {
      if (
        (resources =
          resource.type.case === "folderUri"
            ? resource.type.value
            : resource.type.case === "gitFolder"
              ? resource.type.value?.folderUri
              : undefined) &&
        tryToFileUri(resources) === undefined
      )
        unparseableUris.push(resources);
    }
    return unparseableUris;
  };
  getProjectFolderUris = (project) => {
    var folderUris = [];
    project?.projectResources?.resources
      ?.filter((resource) => !isDriveOrUserFileResource2(resource))
      .forEach((item) => {
        if ((item = getNormalizedFolderUri(item))) {
          folderUris.push(item);
        }
      });
    return folderUris;
  };
  getFolderUrisFromResources = (resources) =>
    (resources ?? [])
      .filter((item) => !isDriveOrUserFileResource2(item))
      .map((item) => getNormalizedFolderUri(item))
      .filter((item) => item !== null);
  getNormalizedFolderUris = (resources) =>
    resources
      .filter((item) => !isDriveOrUserFileResource2(item))
      .map((item) => getNormalizedFolderUri(item))
      .filter((item) => item !== null);
  getResourceUriKey = (resource) =>
    resource.type === 2
      ? "file:///google/src/files/head/depot/"
      : resource.type === 4
        ? `${resource.providerType}:${resource.resourceId}`
        : resource.uri;
  extractLocalResourceUris = (resources) => {
    var localUris = [];
    for (let resource of resources) {
      if (!(
        isDriveOrUserFileResource(resource) ||
        (resource.type !== 0 && resource.type !== 1 && resource.type !== 3)
      ))
        localUris.push(resource.uri);
    }
    return localUris;
  };
  extractResourceFolderUris = (resources, recordError) => {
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
            let fileUri = tryToFileUri(resources);
            if (fileUri === undefined) {
              recordError?.(
                uiErrorIds.PROJECT_URI_PARSE_FAILED,
                Error(`Failed to parse resource URI: ${resources}`)
              );
              break;
            }
            folderUris.push(fileUri);
            break;
          case "google3":
            folderUris.push("file:///google/src/files/head/depot/");
        }
    return folderUris;
  };
  renderProjectResourceIcon = (resource) => {
    switch (resource.type) {
      case 0:
        return <SymbolIcon name="folder" size={14} />;
      case 1:
        return <SymbolIcon name="folder" size={14} />;
      case 2:
        return <SymbolIcon name="call_split" size={14} />;
      case 3:
        return <SymbolIcon name="folder" size={14} />;
      case 4:
        return resource.iconUrl ? (
          <img src={resource.iconUrl} alt="" className="w-3.5 h-3.5 object-contain shrink-0" />
        ) : isUserFileResource(resource) ? (
          <SymbolIcon name="description" size={14} />
        ) : (
          <SymbolIcon name="folder_code" size={14} />
        );
      default:
        return <SymbolIcon name="folder" size={14} />;
    }
  };
  isWorktreeCapableResource = (resource) => {
    if (isDriveOrUserFileResource(resource)) return false;
    switch (resource.type) {
      case 2:
      case 1:
        return true;
      default:
        return false;
    }
  };
  isLocalCheckoutResource = (resource) => {
    if (isDriveOrUserFileResource(resource)) return false;
    switch (resource.type) {
      case 0:
      case 3:
      case 1:
        return true;
      default:
        return false;
    }
  };
  formatProjectResourceLabel = (resource) => {
    switch (resource.type) {
      case 1:
      case 0:
        return getProjectResourceLabel(resource) + "/";
      case 4:
        return getProjectResourceLabel(resource);
      case 3:
      case 2:
        return getProjectResourceLabel(resource);
      default:
        return "Unknown";
    }
  };
  getProjectResourceLocation = (resource) => {
    switch (resource.type) {
      case 0:
      case 1:
      case 3:
        let parsedUri = tryParseUri(resource.uri);
        return parsedUri
          ? parsedUri.scheme === "file"
            ? parsedUri.fsPath
            : resource.uri
          : resource.uri;
      case 4:
        return resource.url || resource.resourceId;
      case 2:
        return "";
      default:
        return "";
    }
  };
  toProjectResource = (rawResource) => {
    switch (rawResource.type?.case) {
      case "google3":
        return {
          type: 2,
        };
      case "folderUri":
        return {
          type: 0,
          uri: rawResource.type.value,
        };
      case "gitFolder":
        return {
          type: 1,
          uri: rawResource.type.value.folderUri,
        };
      case "remoteResource":
        return {
          type: 4,
          providerType: rawResource.type.value.type,
          resourceId: rawResource.type.value.resourceId,
          displayName: rawResource.type.value.displayName || rawResource.type.value.resourceId,
          url: rawResource.type.value.url || undefined,
          iconUrl: rawResource.type.value.iconUrl || undefined,
          defaultBranch: rawResource.type.value.defaultBranch || undefined,
        };
      default:
        return {
          type: 0,
          uri: "unknown",
        };
    }
  };
  filterResourcesForMode = (resources, mode) =>
    resources?.filter((item) => {
      switch (item.type) {
        case 2:
          return mode === "copy";
        default:
          return true;
      }
    }) ?? [];
  getProjectResourceKey = (resource) =>
    resource.type.case === "remoteResource"
      ? (resource = resource.type.value)
        ? `${resource.type}:${resource.resourceId}`
        : null
      : getNormalizedFolderUri(resource);
  getProjectResources = (projectInfo) =>
    projectInfo
      ? (projectInfo.project.projectResources?.resources ?? []).map((item) =>
          toProjectResource(item)
        )
      : [];
  sanitizeEnvironmentName = (envName) =>
    envName
      .replace(/[^a-zA-Z0-9-_]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^[-_]+|[-_]+$/g, "");
  projectsApi = createApi({
    reducerPath: "projectsApi",
    baseQuery: fakeBaseQuery(),
    endpoints: (builder) => ({
      resolveProjectResources: builder.query({
        serializeQueryArgs: ({ queryArgs: queryArgs }) => queryArgs.projectId,
        queryFn: async ({ rawResources: rawResources }, api) => {
          let { projectManagementService: projectManagementService } = api.extra;
          if (!projectManagementService)
            return {
              error: {
                message: "projectManagementService is not available",
              },
            };
          try {
            return {
              data: await Promise.all(
                rawResources.map(async (item) =>
                  item.type.case === "folderUri"
                    ? await projectManagementService.resolveFolder(item.type.value)
                    : item.type.case === "gitFolder"
                      ? await projectManagementService.resolveFolder(item.type.value.folderUri)
                      : toProjectResource(item)
                )
              ),
            };
          } catch (error) {
            undefined;
            return {
              error: {
                message: formatErrorMessage(error),
              },
            };
          }
        },
      }),
      resolveFolder: builder.query({
        queryFn: async (folderUri, api) => {
          let { projectManagementService: projectManagementService } = api.extra;
          if (!projectManagementService)
            return {
              error: {
                message: "projectManagementService is not available",
              },
            };
          try {
            return {
              data: await projectManagementService.resolveFolderOrThrow(folderUri),
            };
          } catch (error) {
            undefined;
            return {
              error: {
                message: formatErrorMessage(error),
              },
            };
          }
        },
      }),
    }),
  });
  useResolveProjectResourcesQuery = projectsApi.useResolveProjectResourcesQuery;
  useResolveFolderQuery = projectsApi.useResolveFolderQuery;
  quickPickSlice = createSlice({
    name: "quickPick",
    initialState: {
      isOpen: false,
      items: [],
    },
    reducers: {
      showQuickPickAction: (state, action) => {
        state.isOpen = true;
        state.items = action.payload.items;
        state.options = action.payload.options;
        state.activeId = action.payload.id;
      },
      hideQuickPickAction: (state) => {
        state.isOpen = false;
        state.items = [];
        state.options = undefined;
        state.activeId = undefined;
      },
    },
  });
  showQuickPickAction = quickPickSlice.actions.showQuickPickAction;
  hideQuickPickAction = quickPickSlice.actions.hideQuickPickAction;
  quickPick = quickPickSlice.reducer;
  __S.Kz = undefined;
  EXCLUDED_SIDE_PANEL_KEYS = new Set(["turnDiff", "diff", "fileTree", "scrollPositions"]);
  EPHEMERAL_SIDE_PANEL_TABS = new Set(["virtualFileView", "browserSubagentView"]);
  actionCreator6 = createAction(
    "sidePanel/startPersistence",
    (storageService, analyticsService) => ({
      payload: {
        storageService: storageService,
        analyticsService: analyticsService,
      },
    })
  );
  EMPTY_AUX_PANE_SESSION = {
    conversationPanes: {},
    newConversationPanes: {},
    homePane: undefined,
  };
  inlineCardsSlice = createSlice({
    name: "inlineCards",
    initialState: {
      answersByCascade: {},
      errorsByCascade: {},
      cascadeOrder: [],
    },
    reducers: {
      recordInlineCardAnswer: (state, action) => {
        var payload = action.payload;
        action = payload.cascadeId;
        payload = payload.answer;
        if (action) {
          var cascadeAnswers =
            state.answersByCascade[action] ?? (state.answersByCascade[action] = {});
          cascadeAnswers[payload.cardKey] = payload;
          capInlineCardEntries(cascadeAnswers);
          removeInlineCardError(state, action, payload.cardKey);
          touchInlineCardCascade(state, action);
        }
      },
      clearInlineCardAnswer: (state, action) => {
        var payload = action.payload;
        action = payload.cascadeId;
        payload = payload.cardKey;
        var cascadeAnswers = state.answersByCascade[action];
        if (cascadeAnswers && payload in cascadeAnswers) {
          delete cascadeAnswers[payload];
          if (Object.keys(cascadeAnswers).length === 0) {
            delete state.answersByCascade[action];
          }
        }
      },
      setInlineCardError: (state, action) => {
        var payload = action.payload;
        action = payload.cascadeId;
        var cardKey = payload.cardKey;
        payload = payload.error;
        if (action) {
          var cascadeErrors = state.errorsByCascade[action] ?? (state.errorsByCascade[action] = {});
          cascadeErrors[cardKey] = payload;
          capInlineCardEntries(cascadeErrors);
          touchInlineCardCascade(state, action);
        }
      },
      clearInlineCardError: (state, action) => {
        action = action.payload;
        removeInlineCardError(state, action.cascadeId, action.cardKey);
      },
    },
  });
  recordInlineCardAnswer = inlineCardsSlice.actions.recordInlineCardAnswer;
  clearInlineCardAnswer = inlineCardsSlice.actions.clearInlineCardAnswer;
  setInlineCardError = inlineCardsSlice.actions.setInlineCardError;
  clearInlineCardError = inlineCardsSlice.actions.clearInlineCardError;
  inlineCards = inlineCardsSlice.reducer;
  AgentServiceContext = React.createContext(null);
  useAgentServiceContext = () => {
    var context = React.useContext(AgentServiceContext);
    if (!context)
      throw Error("useAgentServiceContext must be used within an AgentServiceContext provider");
    return context;
  };
  AUDIO_STREAMING_WORKLET_CODE = `const createKernel = (${function (inputSampleRate, onBuffer) {
    var sourceSampleRate = inputSampleRate > 0 ? inputSampleRate : 16e3,
      int16Array = new Int16Array(640),
      writeIndex = 0,
      sampleSum = 0,
      sampleCount = 0,
      resamplePhase = 0,
      prevSample = 0,
      hasPrevSample = false,
      stopped = false,
      pushSample = (sample) => {
        sample = Math.max(-1, Math.min(1, sample));
        int16Array[writeIndex++] = Math.round(sample < 0 ? sample * 32768 : sample * 32767);
        if (writeIndex >= 640) {
          sample = int16Array.buffer;
          int16Array = new Int16Array(640);
          writeIndex = 0;
          onBuffer(sample);
        }
      };
    return [
      (samples) => {
        if (stopped) return false;
        if (!samples || samples.length === 0) return true;
        if (sourceSampleRate === 16e3)
          for (var t = 0; t < samples.length; t++) pushSample(samples[t]);
        else if (sourceSampleRate > 16e3)
          for (t = 0; t < samples.length; t++) {
            sampleSum += samples[t];
            sampleCount++;
            resamplePhase += 16e3;
            if (resamplePhase >= sourceSampleRate) {
              resamplePhase -= sourceSampleRate;
              pushSample(sampleSum / sampleCount);
              sampleCount = sampleSum = 0;
            }
          }
        else
          for (t = 0; t < samples.length; t++) {
            let currentSample = samples[t];
            if (!hasPrevSample) {
              prevSample = currentSample;
              hasPrevSample = true;
            }
            for (; resamplePhase < 16e3;) {
              pushSample(prevSample + (resamplePhase / 16e3) * (currentSample - prevSample));
              resamplePhase += sourceSampleRate;
            }
            resamplePhase -= 16e3;
            prevSample = currentSample;
          }
        return true;
      },
      () => {
        if (!stopped && ((stopped = true), writeIndex > 0)) {
          let remaining = int16Array.slice(0, writeIndex);
          writeIndex = 0;
          onBuffer(remaining.buffer);
        }
      },
    ];
  }.toString()});
class AudioStreamingProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    const sr = typeof sampleRate === 'number' && sampleRate > 0 ? sampleRate : 16000;
    const pair = createKernel(sr, (buf) => this.port.postMessage(buf, [buf]));
    this.feed = pair[0];
    this.port.onmessage = (event) => {
      if (event.data === 'stop') {
        pair[1]();
        this.port.postMessage('done');
      }
    };
  }
  process(inputs) {
    return this.feed(inputs && inputs[0] && inputs[0][0]);
  }
}
registerProcessor('audio-streaming-processor', AudioStreamingProcessor);
`;
  micLevel = 0;
  voiceAudioAnalyser = null;
  voiceAnalyserBuffer = null;
  voiceAudioActivityListeners = new Set();
  audioTrackMuteCounts = new WeakMap();
  file_third_party_jetski_remote_agent_proxy_pb_voice = fileDesc(
    "CjR0aGlyZF9wYXJ0eS9qZXRza2kvcmVtb3RlX2FnZW50X3Byb3h5X3BiL3ZvaWNlLnByb3RvEhlleGEucmVtb3RlX2FnZW50X3Byb3h5X3BiIoUMChJWb2ljZUNsaWVudE1lc3NhZ2USRAoFc2V0dXAYASABKAsyMy5leGEucmVtb3RlX2FnZW50X3Byb3h5X3BiLlZvaWNlQ2xpZW50TWVzc2FnZS5TZXR1cEgAEhwKCW1pY19hdWRpbxgCIAEoDEIHoKDwmAHsDkgAElcKD3NldHRpbmdzX3VwZGF0ZRgDIAEoCzI8LmV4YS5yZW1vdGVfYWdlbnRfcHJveHlfcGIuVm9pY2VDbGllbnRNZXNzYWdlLlNldHRpbmdzVXBkYXRlSAASTwoVbGFuZ3VhZ2Vfc2VydmVyX3JlcGx5GAQgASgLMi4uZXhhLnJlbW90ZV9hZ2VudF9wcm94eV9wYi5MYW5ndWFnZVNlcnZlclJlcGx5SAASVwoPdXNlcl90cmFuc2NyaXB0GAUgASgLMjwuZXhhLnJlbW90ZV9hZ2VudF9wcm94eV9wYi5Wb2ljZUNsaWVudE1lc3NhZ2UuVXNlclRyYW5zY3JpcHRIABJPChVhc2tfcXVlc3Rpb25fcHJvZ3Jlc3MYBiABKAsyLi5leGEucmVtb3RlX2FnZW50X3Byb3h5X3BiLkFza1F1ZXN0aW9uUHJvZ3Jlc3NIABrxBQoFU2V0dXASGwoKY2FzY2FkZV9pZBgBIAEoCUIHoKDwmAH8ERIWCgV2b2ljZRgCIAEoCUIHoKDwmAHnBxIiChFzYW1wbGVfcmF0ZV9oZXJ0ehgDIAEoBUIHoKDwmAHnBxI5CgpwbGFuX21vZGVsGAQgASgOMhwuZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1vZGVsQgegoPCYAecHEh8KDnBsYXliYWNrX3NwZWVkGAUgASgBQgegoPCYAecHEiYKFXNlbmRzX3VzZXJfdHJhbnNjcmlwdBgGIAEoCEIHoKDwmAHnBxJGChNydW50aW1lX2Vudmlyb25tZW50GAcgASgLMikuZXhhLmNvZGVpdW1fY29tbW9uX3BiLlJ1bnRpbWVFbnZpcm9ubWVudBIfCg5jbGllbnRfdmVyc2lvbhgIIAEoCUIHoKDwmAHcCxIoChdsYW5ndWFnZV9zZXJ2ZXJfdmVyc2lvbhgJIAEoCUIHoKDwmAHcCxI1CgdiYWNrZW5kGAogASgOMhsuZXhhLnByb2plY3RfcGIuQmFja2VuZFR5cGVCB6Cg8JgB5wcSGAoHdmFyaWFudBgLIAEoCUIHoKDwmAHnBxIkCg5zcGVha19wcm9ncmVzcxgMIAEoCEIHoKDwmAHnB0gAiAEBEkgKCWFzcl9oaW50cxgNIAMoCzI1LmV4YS5yZW1vdGVfYWdlbnRfcHJveHlfcGIuVm9pY2VDbGllbnRNZXNzYWdlLkFzckhpbnQSRgoEZHJvcBgOIAEoCzI4LmV4YS5yZW1vdGVfYWdlbnRfcHJveHlfcGIuVm9pY2VDbGllbnRNZXNzYWdlLlNldHVwLkRyb3AaXAoERHJvcBIXCgZnYXBfbXMYASABKAVCB6Cg8JgB5wcSOwoFbGluZXMYAiADKAsyIy5leGEuamV0c2tpX2NvcnRleF9wYi5Wb2ljZUNoYXRMaW5lQgegoPCYAewOQhEKD19zcGVha19wcm9ncmVzcxqIAQoHQXNySGludBIXCgZ0YXJnZXQYASABKAVCB6Cg8JgB5wcSFQoEbW9kZRgCIAEoBUIHoKDwmAHnBxIeCg1jdXN0b21fdGFyZ2V0GAMgASgJQgegoPCYAecHEhUKBHJvbGUYBCABKAlCB6Cg8JgB5wcSFgoFdGV4dHMYBSADKAlCB6Cg8JgB7A4abAoOU2V0dGluZ3NVcGRhdGUSOQoKcGxhbl9tb2RlbBgBIAEoDjIcLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Nb2RlbEIHoKDwmAHnBxIfCg5wbGF5YmFja19zcGVlZBgCIAEoAUIHoKDwmAHnBxpCCg5Vc2VyVHJhbnNjcmlwdBIVCgR0ZXh0GAEgASgJQgegoPCYAewOEhkKCGlzX2ZpbmFsGAIgASgIQgegoPCYAecHQgYKBGtpbmQi0Q0KElZvaWNlU2VydmVyTWVzc2FnZRIeCgt2b2ljZV9hdWRpbxgBIAEoDEIHoKDwmAHsDkgAEk0KBnN0YXR1cxgCIAEoCzI7LmV4YS5yZW1vdGVfYWdlbnRfcHJveHlfcGIuVm9pY2VTZXJ2ZXJNZXNzYWdlLlNlc3Npb25TdGF0dXNIABJNChRsYW5ndWFnZV9zZXJ2ZXJfY2FsbBgDIAEoCzItLmV4YS5yZW1vdGVfYWdlbnRfcHJveHlfcGIuTGFuZ3VhZ2VTZXJ2ZXJDYWxsSAASNgoFZXZlbnQYBCABKAsyJS5leGEucmVtb3RlX2FnZW50X3Byb3h5X3BiLlZvaWNlRXZlbnRIABI1Cgp2b2ljZV9jaGF0GAUgASgLMh8uZXhhLmpldHNraV9jb3J0ZXhfcGIuVm9pY2VDaGF0SAASQAoIc25hcHNob3QYBiABKAsyLC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlZvaWNlQ29udGV4dFNuYXBzaG90SAASWQoQdm9pY2VfdHJhbnNjcmlwdBgHIAEoCzI9LmV4YS5yZW1vdGVfYWdlbnRfcHJveHlfcGIuVm9pY2VTZXJ2ZXJNZXNzYWdlLlZvaWNlVHJhbnNjcmlwdEgAEk8KC3VzZXJfc3BlZWNoGAggASgLMjguZXhhLnJlbW90ZV9hZ2VudF9wcm94eV9wYi5Wb2ljZVNlcnZlck1lc3NhZ2UuVXNlclNwZWVjaEgAEk8KC2NsZWFyX2F1ZGlvGAkgASgLMjguZXhhLnJlbW90ZV9hZ2VudF9wcm94eV9wYi5Wb2ljZVNlcnZlck1lc3NhZ2UuQ2xlYXJBdWRpb0gAElEKDGF1ZGlvX3RpbWluZxgKIAEoCzI5LmV4YS5yZW1vdGVfYWdlbnRfcHJveHlfcGIuVm9pY2VTZXJ2ZXJNZXNzYWdlLkF1ZGlvVGltaW5nSAASTwoVYXNrX3F1ZXN0aW9uX3Byb2dyZXNzGAsgASgLMi4uZXhhLnJlbW90ZV9hZ2VudF9wcm94eV9wYi5Bc2tRdWVzdGlvblByb2dyZXNzSAAagwUKDVNlc3Npb25TdGF0dXMSWQoFc3RhdGUYASABKA4yQS5leGEucmVtb3RlX2FnZW50X3Byb3h5X3BiLlZvaWNlU2VydmVyTWVzc2FnZS5TZXNzaW9uU3RhdHVzLlN0YXRlQgegoPCYAecHEmoKDmZhaWx1cmVfcmVhc29uGAIgASgOMkkuZXhhLnJlbW90ZV9hZ2VudF9wcm94eV9wYi5Wb2ljZVNlcnZlck1lc3NhZ2UuU2Vzc2lvblN0YXR1cy5GYWlsdXJlUmVhc29uQgegoPCYAecHEhgKB21lc3NhZ2UYAyABKAlCB6Cg8JgB5wcSGAoHYXR0ZW1wdBgEIAEoBUIHoKDwmAHnBxIdCgxtYXhfYXR0ZW1wdHMYBSABKAVCB6Cg8JgB5wcSGwoKY2FzY2FkZV9pZBgGIAEoCUIHoKDwmAH8ESJjCgVTdGF0ZRIVChFTVEFURV9VTlNQRUNJRklFRBAAEgwKCFNUQVJUSU5HEAESDQoJTElTVEVOSU5HEAISDAoIUkVUUllJTkcQAxIMCghTVE9QUElORxAEEgoKBkZBSUxFRBAFItUBCg1GYWlsdXJlUmVhc29uEh4KGkZBSUxVUkVfUkVBU09OX1VOU1BFQ0lGSUVEEAASFgoSU0VSVkVSX1VOQVZBSUxBQkxFEAESDQoJVEhST1RUTEVEEAISEQoNU0VUVVBfU1RBTExFRBADEhUKEUNPTk5FQ1RJT05fRkFJTEVEEAQSEQoNQUNDRVNTX0RFTklFRBAFEgsKB1RJTUVPVVQQBhIJCgVPVEhFUhAHEhEKDVZPSUNFX1NUQUxMRUQQCBIVChFDT05WRVJTQVRJT05fR09ORRAJGlkKD1ZvaWNlVHJhbnNjcmlwdBIVCgR0ZXh0GAEgASgJQgegoPCYAewOEhQKA3NlcRgCIAEoBUIHoKDwmAHnBxIZCghhdWRpb19tcxgDIAEoBUIHoKDwmAHnBxpfCgtBdWRpb1RpbWluZxIUCgNzZXEYASABKAVCB6Cg8JgB5wcSGQoIYXVkaW9fbXMYAiABKAVCB6Cg8JgB5wcSHwoOcGxheWJhY2tfc3BlZWQYAyABKAFCB6Cg8JgB5wcaUwoKVXNlclNwZWVjaBIVCgR0ZXh0GAEgASgJQgegoPCYAewOEhQKA3NlcRgCIAEoBUIHoKDwmAHnBxIYCgdpbnRlcmltGAMgASgIQgegoPCYAecHGgwKCkNsZWFyQXVkaW9CBgoEa2luZCJ3ChFBc2tRdWVzdGlvbkFuc3dlchIkChNzZWxlY3RlZF9vcHRpb25faWRzGAEgAygJQgegoPCYAecHEiIKEXdyaXRlX2luX3Jlc3BvbnNlGAIgASgJQgegoPCYAewOEhgKB3NraXBwZWQYAyABKAhCB6Cg8JgB5wcieQoTQXNrUXVlc3Rpb25Qcm9ncmVzcxIjChJjYXNjYWRlX3N0ZXBfaW5kZXgYASABKAVCB6Cg8JgB5wcSPQoHYW5zd2VycxgCIAMoCzIsLmV4YS5yZW1vdGVfYWdlbnRfcHJveHlfcGIuQXNrUXVlc3Rpb25BbnN3ZXIiiwQKEkxhbmd1YWdlU2VydmVyQ2FsbBIYCgdjYWxsX2lkGAEgASgDQgegoPCYAecHEkQKBXN0YXJ0GAIgASgLMjMuZXhhLnJlbW90ZV9hZ2VudF9wcm94eV9wYi5MYW5ndWFnZVNlcnZlckNhbGwuU3RhcnRIABJGCgZjYW5jZWwYAyABKAsyNC5leGEucmVtb3RlX2FnZW50X3Byb3h5X3BiLkxhbmd1YWdlU2VydmVyQ2FsbC5DYW5jZWxIABpwCgVTdGFydBJNCgZtZXRob2QYASABKA4yNC5leGEucmVtb3RlX2FnZW50X3Byb3h5X3BiLkxhbmd1YWdlU2VydmVyQ2FsbC5NZXRob2RCB6Cg8JgB5wcSGAoHcmVxdWVzdBgCIAEoDEIHoKDwmAHsDhoICgZDYW5jZWwixgEKBk1ldGhvZBIWChJNRVRIT0RfVU5TUEVDSUZJRUQQABIeChpTVFJFQU1fQUdFTlRfU1RBVEVfVVBEQVRFUxABEh0KGVNFTkRfVVNFUl9DQVNDQURFX01FU1NBR0UQAhIdChlDQU5DRUxfQ0FTQ0FERV9JTlZPQ0FUSU9OEAMSIwofSEFORExFX0NBU0NBREVfVVNFUl9JTlRFUkFDVElPThAEEiEKHUdFVF9DQVNDQURFX01PREVMX0NPTkZJR19EQVRBEAVCCAoGYWN0aW9uIngKE0xhbmd1YWdlU2VydmVyUmVwbHkSGAoHY2FsbF9pZBgBIAEoA0IHoKDwmAHnBxIbCghyZXNwb25zZRgCIAEoDEIHoKDwmAHsDkgAEiEKA2VuZBgDIAEoCzISLmdvb2dsZS5ycGMuU3RhdHVzSABCBwoFcmVwbHkisAEKClZvaWNlRXZlbnQSGwoKZXZlbnRfbmFtZRgBIAEoCUIHoKDwmAHnBxJSCgphdHRyaWJ1dGVzGAIgAygLMjUuZXhhLnJlbW90ZV9hZ2VudF9wcm94eV9wYi5Wb2ljZUV2ZW50LkF0dHJpYnV0ZXNFbnRyeUIHoKDwmAHsDhoxCg9BdHRyaWJ1dGVzRW50cnkSCwoDa2V5GAEgASgJEg0KBXZhbHVlGAIgASgJOgI4AUJgCihjb20uZXhhZnVuY3Rpb24uY29kZWl1bS5yZW1vdGVhZ2VudHByb3h5QhpSZW1vdGVBZ2VudFByb3h5Vm9pY2VQcm90b1AB8gIVT1BFTl9UT19PUEFRVUVfSFlCUklEYgZwcm90bzM",
    [
      file_google_rpc_status,
      file_storage_datapol_annotations_proto_semantic_annotations,
      codeiumCommonPb.file_third_party_jetski_codeium_common_pb_codeium_common,
      jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
      file_third_party_jetski_language_server_pb_language_server,
      file_third_party_jetski_project_pb_project,
    ]
  );
  VoiceClientMessageSchema = messageDesc(file_third_party_jetski_remote_agent_proxy_pb_voice, 0);
  messageDesc(file_third_party_jetski_remote_agent_proxy_pb_voice, 0, 0);
  messageDesc(file_third_party_jetski_remote_agent_proxy_pb_voice, 0, 0, 0);
  messageDesc(file_third_party_jetski_remote_agent_proxy_pb_voice, 0, 1);
  messageDesc(file_third_party_jetski_remote_agent_proxy_pb_voice, 0, 2);
  messageDesc(file_third_party_jetski_remote_agent_proxy_pb_voice, 0, 3);
  VoiceServerMessageSchema = messageDesc(file_third_party_jetski_remote_agent_proxy_pb_voice, 1);
  messageDesc(file_third_party_jetski_remote_agent_proxy_pb_voice, 1, 0);
  enumDesc(file_third_party_jetski_remote_agent_proxy_pb_voice, 1, 0, 0);
  enumDesc(file_third_party_jetski_remote_agent_proxy_pb_voice, 1, 0, 1);
  messageDesc(file_third_party_jetski_remote_agent_proxy_pb_voice, 1, 1);
  messageDesc(file_third_party_jetski_remote_agent_proxy_pb_voice, 1, 2);
  messageDesc(file_third_party_jetski_remote_agent_proxy_pb_voice, 1, 3);
  messageDesc(file_third_party_jetski_remote_agent_proxy_pb_voice, 1, 4);
  messageDesc(file_third_party_jetski_remote_agent_proxy_pb_voice, 2);
  messageDesc(file_third_party_jetski_remote_agent_proxy_pb_voice, 3);
  messageDesc(file_third_party_jetski_remote_agent_proxy_pb_voice, 4);
  messageDesc(file_third_party_jetski_remote_agent_proxy_pb_voice, 4, 0);
  messageDesc(file_third_party_jetski_remote_agent_proxy_pb_voice, 4, 1);
  enumDesc(file_third_party_jetski_remote_agent_proxy_pb_voice, 4, 0);
  messageDesc(file_third_party_jetski_remote_agent_proxy_pb_voice, 5);
  messageDesc(file_third_party_jetski_remote_agent_proxy_pb_voice, 6);
  osPlatform = metaKey ? "mac" : isWindowsPlatform ? "windows" : "other";
  INITIAL_VOICE_TRANSCRIPT_STATE = {
    fallbackSeq: 0,
    lastChunkMs: 0,
  };
  value3 = 1;
  stopVoiceReconnectTone = null;
  VOICE_PLAYBACK_SPEEDS = [0.75, 1, 1.25, 1.5, 1.75, 2];
  voiceEngineAddrOverride = null;
  voiceTransportListeners = new Set();
  liveLines = [];
  isVoiceConnectingGrace = false;
  voiceConnectingGraceTimer = null;
  voiceSessionListeners = new Set();
  voiceSessionSnapshot = {
    isAvailable: false,
    voiceState: "off",
    voiceConvId: null,
    muted: false,
    liveLines: liveLines,
    speed: 1,
  };
  liveTranscriptOpenHandlers = [];
  voiceConversationHandlers = [];
  voiceWebSocket = null;
  hasPendingVoiceDevice = false;
  activeMicCapture = null;
  voiceSessionAbortController = null;
  voiceAudioPlayer = null;
  __S.aA = 1;
  lastUserSpeechAt = 0;
  consecutiveSpeechFrames = 0;
  isAwaitingVoiceReply = false;
  lastVoiceClearAudioAt = 0;
  voiceRetryStartedAt = null;
  isReconnectMidSpeech = false;
  voiceReconnectNoticeTimer = null;
  voiceReconnectTimerId = null;
  isStartingVoiceSession = false;
  voiceSessionGeneration = 0;
  isVoiceConnected = false;
  hasCompletedSshMicCapture = false;
  reportVoiceCallEndedEarly = null;
  voiceHealthSubscriberCount = 0;
  isVoiceHealthCheckInFlight = false;
  voiceHealthRetryTimerId = null;
  voiceHealthRetryCount = 0;
  voiceHealthCheckGeneration = 0;
  voiceWakeLockSentinel = null;
  isRequestingWakeLock = false;
  wakeLockRequestGeneration = 0;
  voiceWakeLockVisibilityHandler = null;
  skipAwareSerializeQueryArgs =
    (serializeArgs) =>
    ({ queryArgs: queryArgs }) =>
      typeof queryArgs === "symbol" ? "skip" : serializeArgs(queryArgs);
  noopUnsubscribe = () => {};
  voiceChatsApi = createApi({
    reducerPath: "voiceChatsApi",
    baseQuery: fakeBaseQuery(),
    keepUnusedDataFor: 600,
    endpoints: (builder) => ({
      getVoiceChats: builder.query({
        serializeQueryArgs: skipAwareSerializeQueryArgs((queryArg) =>
          typeof queryArg === "string"
            ? `0:${queryArg}`
            : `${queryArg.transportVersion ?? 0}:${queryArg.cascadeId}`
        ),
        queryFn: async (queryArg) => {
          let cascadeId = typeof queryArg === "string" ? queryArg : queryArg.cascadeId;
          try {
            let response = await fetch(
              `/voice/chats?conversation_id=${encodeURIComponent(cascadeId)}`,
              {
                cache: "no-store",
              }
            );
            return response.status === 404
              ? {
                  data: [],
                }
              : response.ok
                ? {
                    data: fromJson(jetskiCortexPb.VoiceChatsSchema, await response.json(), {
                      ignoreUnknownFields: true,
                    }).chats,
                  }
                : {
                    error: `/voice/chats: HTTP ${response.status}`,
                  };
          } catch (error) {
            undefined;
            return {
              error: formatErrorMessage(error),
            };
          }
        },
      }),
    }),
  });
  EXCLUDED_PANEL_V2_KEYS = new Set(["turnDiff", "diff", "fileTree"]);
  actionCreator7 = createAction(
    "sidePanelV2/startPersistence",
    (storageService, analyticsService) => ({
      payload: {
        storageService: storageService,
        analyticsService: analyticsService,
      },
    })
  );
  EMPTY_PERSISTED_PANES = {
    conversationPanes: {},
    newConversationPanes: {},
    homePane: undefined,
  };
  colorThemeSlice = createSlice({
    name: "colorTheme",
    initialState: null,
    reducers: {
      setColorTheme: (state, action) => action.payload,
    },
  });
  setColorTheme = colorThemeSlice.actions.setColorTheme;
  colorTheme = colorThemeSlice.reducer;
  selectColorTheme = (state) => state.colorTheme;
  selectColorThemeLabel = (state) => state.colorTheme?.label;
  selectColorThemeMode = (state) => {
    state = state.colorTheme?.type;
    if (state !== undefined) return state === "light" || state === "hcLight" ? "light" : "dark";
  };
  creditsSlice = createSlice({
    name: "credits",
    initialState: {
      useAICredits: false,
      availableCredits: undefined,
      minimumCreditAmountForUsage: 0,
    },
    reducers: {
      applyCreditsUpdate: (state, action) => {
        switch (action.payload.type) {
          case "setUseAICredits":
            state.useAICredits = action.payload.useAICredits;
        }
      },
      syncCreditsFromUserStatus: (state, action) => {
        var payload = action.payload;
        action = payload.useAICredits;
        var creditEntry = payload.userStatus.userTier?.availableCredits?.find(
          (availableCredit) => availableCredit.creditType === 1
        );
        payload = creditEntry?.creditAmount;
        creditEntry = creditEntry?.minimumCreditAmountForUsage;
        state.useAICredits = payload !== undefined ? action : false;
        state.availableCredits = payload !== undefined ? Number(payload) : undefined;
        state.minimumCreditAmountForUsage = creditEntry !== undefined ? Number(creditEntry) : 0;
      },
    },
  });
  actions3 = creditsSlice.actions;
  applyCreditsUpdate = actions3.applyCreditsUpdate;
  syncCreditsFromUserStatus = actions3.syncCreditsFromUserStatus;
  credits = creditsSlice.reducer;
  selectCreditsState = (state) => state.credits;
  initialState7 = {
    supported: false,
    customModels: {},
  };
  actionCreator9 = createAction("customModels/startSync");
  customModelsSlice = createSlice({
    name: "customModels",
    initialState: initialState7,
    reducers: {
      customModelsHydrated: (state, action) => {
        state.customModels = action.payload?.customModels ?? {};
      },
      customModelsUpdated: (state, action) => {
        if (state.supported) {
          action = action.payload;
          let customModels = {
            ...state.customModels,
          };
          switch (action.type) {
            case "addCustomModel":
              customModels[action.label] = action.modelInfo;
              break;
            case "editCustomModel":
              delete customModels[action.oldLabel];
              customModels[action.label] = action.modelInfo;
              break;
            case "removeCustomModel":
              delete customModels[action.label];
          }
          state.customModels = customModels;
        }
      },
    },
    extraReducers: (builder) => {
      builder.addCase(actionCreator9, (state) => {
        state.supported = true;
      });
    },
  });
  actions6 = customModelsSlice.actions;
  customModelsHydrated = actions6.customModelsHydrated;
  customModelsUpdated = actions6.customModelsUpdated;
  customModels = customModelsSlice.reducer;
  selectCustomModelsState = (state) => state.customModels ?? initialState7;
  selectCustomModelsSupported = (state) => (state.customModels ?? initialState7).supported;
  mapCustomModelsToOptions = (customModelsState) =>
    customModelsState?.customModels
      ? Object.entries(customModelsState.customModels).map(([label, modelInfo]) => ({
          label: label,
          value: modelInfo.modelId,
          isCustom: true,
          customModelUrl: modelInfo.modelName,
        }))
      : [];
  initialState6 = {
    default: {
      model: codeiumCommonPb.Model.UNSPECIFIED,
    },
    overrideVersionId: {
      kind: "NEVER_APPLIED",
    },
    byConversation: {},
    trajectorySync: {},
    orchestratorByConversation: {},
  };
  modelSelectionSlice = createSlice({
    name: "modelSelection",
    initialState: initialState6,
    reducers: {
      modelPicked: (state, action) => {
        var { pick: pick, ...selection } = action.payload;
        setModelSelection(state, selection, selection.fallbackConversationId === undefined);
        if (pick) {
          action = selection.conversationId ?? "";
          state.trajectorySync[action] = {
            ...state.trajectorySync[action],
            pick: {
              atStep: pick.atStep,
              queuedMessageIds: [...pick.queuedMessageIds],
            },
          };
        }
      },
      trajectoryModelObserved: (state, action) => {
        var syncedKey = action.payload,
          conversationId = syncedKey.conversationId,
          model = syncedKey.model,
          contextWindow = syncedKey.contextWindow,
          conversationKey = conversationId ?? "";
        syncedKey = `${syncedKey.turnKey}:${syncedKey.label}:${contextWindow ?? ""}`;
        var currentSync = state.trajectorySync[conversationKey] ?? {};
        if (currentSync.syncedKey !== syncedKey) {
          var { apply: apply, pick: pick } = reconcilePickedTrajectoryModel(
            currentSync.pick,
            action.payload
          );
          state.trajectorySync[conversationKey] = {
            syncedKey: syncedKey,
            pick: pick && {
              atStep: pick.atStep,
              queuedMessageIds: [...pick.queuedMessageIds],
              ...(pick.checkedTurnKey !== undefined && {
                checkedTurnKey: pick.checkedTurnKey,
              }),
            },
          };
          if (apply) {
            setModelSelection(
              state,
              {
                conversationId: conversationId,
                model: model,
                contextWindow: contextWindow,
              },
              false
            );
          }
        }
      },
      conversationSeeded: (state, action) => {
        var payload = action.payload;
        action = payload.conversationId;
        var model = payload.model,
          sourceConversationId = payload.sourceConversationId,
          pick = payload.pick;
        if (!(
          action in state.byConversation ||
          ((state.byConversation[action] = {
            model: model,
            customLabel: payload.customLabel,
            contextWindow: resolveModelContextWindow(state.default, model, payload.contextWindow),
            ...(state.default.model === codeiumCommonPb.Model.UNSPECIFIED &&
              sourceConversationId === undefined && {
                seededWhileUnhydrated: true,
              }),
          }),
          sourceConversationId !== undefined &&
            sourceConversationId in state.orchestratorByConversation &&
            !(action in state.orchestratorByConversation) &&
            (state.orchestratorByConversation[action] =
              state.orchestratorByConversation[sourceConversationId]),
          (payload =
            sourceConversationId !== undefined
              ? state.trajectorySync[sourceConversationId]
              : undefined),
          (pick = pick ?? payload?.pick),
          payload?.syncedKey === undefined && pick === undefined)
        )) {
          model = {
            ...state.trajectorySync[action],
          };
          if (payload?.syncedKey !== undefined) {
            model.syncedKey = payload.syncedKey;
          }
          if (pick !== undefined) {
            model.pick = {
              atStep: pick.atStep,
              queuedMessageIds: [...pick.queuedMessageIds],
            };
            if (pick.checkedTurnKey !== undefined) {
              model.pick.checkedTurnKey = pick.checkedTurnKey;
            }
          }
          state.trajectorySync[action] = model;
        }
      },
      defaultModelHydrated: (state, action) => {
        var overrideVersionId = action.payload;
        action = overrideVersionId.model;
        overrideVersionId = overrideVersionId.overrideVersionId;
        if (action !== undefined) {
          applyDefaultModelSelection(state, action);
        }
        if (overrideVersionId !== undefined) {
          state.overrideVersionId = overrideVersionId;
        }
      },
      defaultOverrideApplied: (state, action) => {
        applyDefaultModelSelection(state, action.payload.model);
        state.overrideVersionId = {
          kind: "LAST_APPLIED",
          value: action.payload.versionId,
        };
      },
      conversationCleared: (state, action) => {
        action = action.payload.conversationId;
        delete state.byConversation[action];
        delete state.trajectorySync[action];
        delete state.orchestratorByConversation[action];
      },
      orchestratorModelPicked: (state, action) => {
        var {
          conversationId = "",
          model: model,
          fallbackConversationId: fallbackConversationId,
        } = action.payload;
        if (model === codeiumCommonPb.Model.UNSPECIFIED && fallbackConversationId === undefined) {
          delete state.orchestratorByConversation[conversationId];
        } else {
          state.orchestratorByConversation[conversationId] = model;
        }
      },
      orchestratorPickStarted: (state, action) => {
        state = state.orchestratorByConversation;
        var pendingModel = state[""];
        if (pendingModel !== undefined) {
          delete state[""];
          var conversationId;
          state[(conversationId = action.payload.conversationId)] ??
            (state[conversationId] = pendingModel);
        }
      },
    },
  });
  actions5 = modelSelectionSlice.actions;
  modelPicked = actions5.modelPicked;
  trajectoryModelObserved = actions5.trajectoryModelObserved;
  conversationSeeded = actions5.conversationSeeded;
  defaultModelHydrated = actions5.defaultModelHydrated;
  defaultOverrideApplied = actions5.defaultOverrideApplied;
  conversationCleared = actions5.conversationCleared;
  orchestratorModelPicked = actions5.orchestratorModelPicked;
  orchestratorPickStarted = actions5.orchestratorPickStarted;
  modelSelection = modelSelectionSlice.reducer;
  selectDefaultModelSelection = (state) => (state.modelSelection ?? initialState6).default;
  selectCascadeModelConfigData = (state) => state.userStatus?.cascadeModelConfigData;
  selectIsModelListLoading = (state) => state.userStatus?.cascadeModelConfigData === undefined;
  selectVisibleModelConfigs = createSelector([selectCascadeModelConfigData], (modelConfigData) =>
    buildVisibleModelOptions(modelConfigData?.clientModelConfigs ?? [])
  );
  selectModelSorts = createSelector(
    [selectCascadeModelConfigData, selectVisibleModelConfigs],
    (modelConfigData, options) => {
      modelConfigData = buildSortedModelGroups(
        modelConfigData?.clientModelConfigs ?? [],
        modelConfigData?.clientModelSorts ?? []
      );
      return modelConfigData.length > 0
        ? modelConfigData
        : [
            {
              name: "All",
              groups: [
                {
                  groupName: "",
                  options: options,
                },
              ],
            },
          ];
    }
  );
  selectCustomModels = createSelector(
    [selectCustomModelsState],
    ({ supported: supported, customModels: customModels }) => {
      customModels = mapCustomModelsToOptions({
        customModels: customModels,
      });
      for (let option of customModels) option.disabled = !supported;
      return customModels;
    }
  );
  selectModelCatalog = createSelector(
    [selectVisibleModelConfigs, selectCustomModels, selectModelSorts],
    (visibleModelConfigs, customModels, modelSorts) => ({
      visibleModelConfigs: visibleModelConfigs,
      customModels: customModels,
      modelSorts: modelSorts,
    })
  );
  selectDefaultModelConfig = createSelector(
    [selectModelCatalog, selectDefaultModelSelection],
    resolveSelectedModelConfig
  );
  selectModelContextWindow = (state, conversationId, fallbackConversationId) => {
    var modelSelection = state.modelSelection ?? initialState6;
    state = selectModelCatalog(state);
    return (conversationId = getConversationSelectedModel(
      modelSelection,
      conversationId,
      fallbackConversationId
    ))
      ? conversationId.contextWindow
      : resolveModelContextWindow(
          modelSelection.default,
          resolveSelectedModelConfig(state, modelSelection.default)?.value
        );
  };
  selectOrchestratorModel = (state, conversationId, fallbackConversationId) => {
    state = (state.modelSelection ?? initialState6).orchestratorByConversation;
    conversationId = conversationId ?? "";
    return conversationId in state
      ? state[conversationId]
      : ((fallbackConversationId !== undefined ? state[fallbackConversationId] : undefined) ??
          codeiumCommonPb.Model.UNSPECIFIED);
  };
  actionCreator4 = createAction("modelSelection/startPersistence");
  resolveModelOrAliasChoice = (modelOrAlias) => {
    switch (modelOrAlias.choice.case) {
      case "alias":
        return codeiumCommonPb.Model.UNSPECIFIED;
      case "model":
        return modelOrAlias.choice.value;
    }
    return null;
  };
  getPendingDefaultOverride = (modelConfig, defaultOverride, overrideVersionId) => {
    if (
      defaultOverride === undefined ||
      defaultOverride.versionId.length === 0 ||
      defaultOverride.modelOrAlias === undefined ||
      overrideVersionId.kind === "NOT_READY" ||
      (overrideVersionId.kind === "LAST_APPLIED" &&
        defaultOverride.versionId === overrideVersionId.value)
    )
      return null;
    var modelOrAliasChoice = resolveModelOrAliasChoice(defaultOverride.modelOrAlias);
    if (modelOrAliasChoice === null) return null;
    modelConfig = modelConfig.find((item) => item.value === modelOrAliasChoice);
    return modelConfig === undefined
      ? null
      : {
          modelConfig: modelConfig,
          versionId: defaultOverride.versionId,
        };
  };
  file_third_party_jetski_agent_manager_pb_agent_manager = fileDesc(
    "Cjd0aGlyZF9wYXJ0eS9qZXRza2kvYWdlbnRfbWFuYWdlcl9wYi9hZ2VudF9tYW5hZ2VyLnByb3RvEhRleGEuYWdlbnRfbWFuYWdlcl9wYiKxAQoOV2luZG93UG9zaXRpb24SEgoFd2lkdGgYASABKAVIAIgBARITCgZoZWlnaHQYAiABKAVIAYgBARIOCgF4GAMgASgFSAKIAQESDgoBeRgEIAEoBUgDiAEBEjUKC3dpbmRvd19tb2RlGAUgASgOMiAuZXhhLmFnZW50X21hbmFnZXJfcGIuV2luZG93TW9kZUIICgZfd2lkdGhCCQoHX2hlaWdodEIECgJfeEIECgJfeSItCg5Qb3N0T25ib2FyZGluZxIXCg9jb21wbGV0ZWRfc3RlcHMYASADKAk6AhgBIjMKCVpvb21TdGF0ZRIXCgp6b29tX2xldmVsGAEgASgFSACIAQFCDQoLX3pvb21fbGV2ZWwikgEKEU1hbmFnZXJJbmJveFN0YXRlEj8KCnNvcnRfZmllbGQYASABKA4yKy5leGEuYWdlbnRfbWFuYWdlcl9wYi5Db252ZXJzYXRpb25Tb3J0RmllbGQSPAoIZ3JvdXBpbmcYAiABKA4yKi5leGEuYWdlbnRfbWFuYWdlcl9wYi5Db252ZXJzYXRpb25Hcm91cGluZyKOAQocV29ya3NwYWNlU2VjdGlvbkRpc3BsYXlTdGF0ZRIYCgxpc19jb2xsYXBzZWQYASABKAhCAhgBEiYKGm9ubHlfc2hvd19maXJzdF9mZXdfY29udm9zGAIgASgIQgIYARIaCg1zaWRlYmFyX29yZGVyGAMgASgFSACIAQFCEAoOX3NpZGViYXJfb3JkZXIipQEKEFNpZGViYXJXb3Jrc3BhY2USCwoDdXJpGAQgASgJEk4KDWRpc3BsYXlfc3RhdGUYBSABKAsyMi5leGEuYWdlbnRfbWFuYWdlcl9wYi5Xb3Jrc3BhY2VTZWN0aW9uRGlzcGxheVN0YXRlSACIAQFCEAoOX2Rpc3BsYXlfc3RhdGVKBAgBEAJKBAgCEANKBAgDEARKBAgGEAdKBAgHEAhKBAgIEAkiMwoTU2VjdGlvbkRpc3BsYXlTdGF0ZRIYCgxpc19jb2xsYXBzZWQYASABKAhCAhgBOgIYASKgAwoOU2lkZWJhclNlY3Rpb24SCwoDdXJpGAEgASgJEkQKDWRpc3BsYXlfc3RhdGUYAiABKAsyKS5leGEuYWdlbnRfbWFuYWdlcl9wYi5TZWN0aW9uRGlzcGxheVN0YXRlQgIYARINCgVsYWJlbBgDIAEoCRIOCgZkZXRhaWwYBCABKAkSOQoNY29udmVyc2F0aW9ucxgFIAMoCzIiLmV4YS5hZ2VudF9tYW5hZ2VyX3BiLkNvbnZlcnNhdGlvbhJDChF3b3Jrc3BhY2Vfc2VjdGlvbhgHIAEoCzImLmV4YS5hZ2VudF9tYW5hZ2VyX3BiLldvcmtzcGFjZVNlY3Rpb25IABJFChJzdGFuZGFsb25lX3NlY3Rpb24YCCABKAsyJy5leGEuYWdlbnRfbWFuYWdlcl9wYi5TdGFuZGFsb25lU2VjdGlvbkgAEj8KD3Byb2plY3Rfc2VjdGlvbhgJIAEoCzIkLmV4YS5hZ2VudF9tYW5hZ2VyX3BiLlByb2plY3RTZWN0aW9uSABCDgoMc2VjdGlvbl9raW5kSgQIBhAHIj4KEFdvcmtzcGFjZVNlY3Rpb24SFQoNd29ya3NwYWNlX3VyaRgBIAEoCRITCgtmb2xkZXJfdXJpcxgCIAMoCSITChFTdGFuZGFsb25lU2VjdGlvbiIQCg5Qcm9qZWN0U2VjdGlvbiKhDAoVQWdlbnRNYW5hZ2VySW5pdFN0YXRlEjYKC3VzZXJfc3RhdHVzGBMgASgLMiEuZXhhLmNvZGVpdW1fY29tbW9uX3BiLlVzZXJTdGF0dXMSTgoUdHJhamVjdG9yeV9zdW1tYXJpZXMYASABKAsyMC5leGEuamV0c2tpX2NvcnRleF9wYi5DYXNjYWRlVHJhamVjdG9yeVN1bW1hcmllcxJLCh1hZ2VudF9tYW5hZ2VyX3dpbmRvd19wb3NpdGlvbhgFIAEoCzIkLmV4YS5hZ2VudF9tYW5hZ2VyX3BiLldpbmRvd1Bvc2l0aW9uEkAKEG9hdXRoX3Rva2VuX2luZm8YBiABKAsyJi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLk9BdXRoVG9rZW5JbmZvEj0KD3Bvc3Rfb25ib2FyZGluZxgHIAEoCzIkLmV4YS5hZ2VudF9tYW5hZ2VyX3BiLlBvc3RPbmJvYXJkaW5nEk4KGG1hbmFnZXJfb25ib2FyZGluZ19zdGF0ZRgIIAEoDjIsLmV4YS5hZ2VudF9tYW5hZ2VyX3BiLk1hbmFnZXJPbmJvYXJkaW5nU3RhdGUSMwoKem9vbV9zdGF0ZRgJIAEoCzIfLmV4YS5hZ2VudF9tYW5hZ2VyX3BiLlpvb21TdGF0ZRJ0Ch5jb252ZXJzYXRpb25fbGFzdF92aWV3ZWRfdGltZXMYCiADKAsyTC5leGEuYWdlbnRfbWFuYWdlcl9wYi5BZ2VudE1hbmFnZXJJbml0U3RhdGUuQ29udmVyc2F0aW9uTGFzdFZpZXdlZFRpbWVzRW50cnkSPAoLaW5ib3hfc3RhdGUYCyABKAsyJy5leGEuYWdlbnRfbWFuYWdlcl9wYi5NYW5hZ2VySW5ib3hTdGF0ZRIzCiZjdXJyZW50X3Jlc2VydmVkX3NjcmF0Y2hfd29ya3NwYWNlX3VyaRgMIAEoCUgAiAEBEiIKFnNpZGViYXJfd29ya3NwYWNlX3VyaXMYDSADKAlCAhgBEkIKEnNpZGViYXJfd29ya3NwYWNlcxgOIAMoCzImLmV4YS5hZ2VudF9tYW5hZ2VyX3BiLlNpZGViYXJXb3Jrc3BhY2USUQoVc2NyYXRjaF9kaXNwbGF5X3N0YXRlGA8gASgLMjIuZXhhLmFnZW50X21hbmFnZXJfcGIuV29ya3NwYWNlU2VjdGlvbkRpc3BsYXlTdGF0ZRJjChVhcnRpZmFjdF9tZXRhZGF0YV9tYXAYECADKAsyRC5leGEuYWdlbnRfbWFuYWdlcl9wYi5BZ2VudE1hbmFnZXJJbml0U3RhdGUuQXJ0aWZhY3RNZXRhZGF0YU1hcEVudHJ5EmEKFHJlY2VudGx5X3VwZGF0ZWRfbWFwGBEgAygLMkMuZXhhLmFnZW50X21hbmFnZXJfcGIuQWdlbnRNYW5hZ2VySW5pdFN0YXRlLlJlY2VudGx5VXBkYXRlZE1hcEVudHJ5ElEKDHNlZW5fbnV4X2lkcxgSIAMoCzI7LmV4YS5hZ2VudF9tYW5hZ2VyX3BiLkFnZW50TWFuYWdlckluaXRTdGF0ZS5TZWVuTnV4SWRzRW50cnkaXgogQ29udmVyc2F0aW9uTGFzdFZpZXdlZFRpbWVzRW50cnkSCwoDa2V5GAEgASgJEikKBXZhbHVlGAIgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcDoCOAEaYwoYQXJ0aWZhY3RNZXRhZGF0YU1hcEVudHJ5EgsKA2tleRgBIAEoCRI2CgV2YWx1ZRgCIAEoCzInLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5BcnRpZmFjdE1ldGFkYXRhOgI4ARo5ChdSZWNlbnRseVVwZGF0ZWRNYXBFbnRyeRILCgNrZXkYASABKAkSDQoFdmFsdWUYAiABKAg6AjgBGjEKD1NlZW5OdXhJZHNFbnRyeRILCgNrZXkYASABKA0SDQoFdmFsdWUYAiABKAg6AjgBQikKJ19jdXJyZW50X3Jlc2VydmVkX3NjcmF0Y2hfd29ya3NwYWNlX3VyaUoECAIQA0oECAMQBEoECAQQBSLiAQoRVXNlclNldHRpbmdzU3RhdGUSaAoadXNlcl9zZXR0aW5nc19ieV9hdXRob3JpdHkYASADKAsyRC5leGEuYWdlbnRfbWFuYWdlcl9wYi5Vc2VyU2V0dGluZ3NTdGF0ZS5Vc2VyU2V0dGluZ3NCeUF1dGhvcml0eUVudHJ5GmMKHFVzZXJTZXR0aW5nc0J5QXV0aG9yaXR5RW50cnkSCwoDa2V5GAEgASgJEjIKBXZhbHVlGAIgASgLMiMuZXhhLmNvZGVpdW1fY29tbW9uX3BiLlVzZXJTZXR0aW5nczoCOAEibAoMU2lkZWJhclN0YXRlEj4KEHNpZGViYXJfc2VjdGlvbnMYAyADKAsyJC5leGEuYWdlbnRfbWFuYWdlcl9wYi5TaWRlYmFyU2VjdGlvbkoECAEQAkoECAIQA0oECAQQBVIKcGxheWdyb3VuZCI4CgxDb252ZXJzYXRpb24SFwoPY29udmVyc2F0aW9uX2lkGAEgASgJEg8KB3N1bW1hcnkYAiABKAkqdwoQV2luZG93VmlzaWJpbGl0eRIhCh1XSU5ET1dfVklTSUJJTElUWV9VTlNQRUNJRklFRBAAEhwKGFdJTkRPV19WSVNJQklMSVRZX1NIQURPVxABEiIKHldJTkRPV19WSVNJQklMSVRZX01BVEVSSUFMSVpFRBACKqABChdBZ2VudE1hbmFnZXJXaW5kb3dTdGF0ZRIqCiZBR0VOVF9NQU5BR0VSX1dJTkRPV19TVEFURV9VTlNQRUNJRklFRBAAEiwKKEFHRU5UX01BTkFHRVJfV0lORE9XX1NUQVRFX1VOSU5JVElBTElaRUQQARIrCidBR0VOVF9NQU5BR0VSX1dJTkRPV19TVEFURV9NQVRFUklBTElaRUQQAip4CgpXaW5kb3dNb2RlEhsKF1dJTkRPV19NT0RFX1VOU1BFQ0lGSUVEEAASGgoWV0lORE9XX01PREVfRlVMTFNDUkVFThABEhkKFVdJTkRPV19NT0RFX01BWElNSVpFRBACEhYKEldJTkRPV19NT0RFX05PUk1BTBADKpcBChZNYW5hZ2VyT25ib2FyZGluZ1N0YXRlEigKJE1BTkFHRVJfT05CT0FSRElOR19TVEFURV9VTlNQRUNJRklFRBAAEicKI01BTkFHRVJfT05CT0FSRElOR19TVEFURV9JTkNPTVBMRVRFEAESJgoiTUFOQUdFUl9PTkJPQVJESU5HX1NUQVRFX0NPTVBMRVRFRBACGgIYASqVAQoVQ29udmVyc2F0aW9uU29ydEZpZWxkEicKI0NPTlZFUlNBVElPTl9TT1JUX0ZJRUxEX1VOU1BFQ0lGSUVEEAASJgoiQ09OVkVSU0FUSU9OX1NPUlRfRklFTERfQ1JFQVRFRF9BVBABEisKJ0NPTlZFUlNBVElPTl9TT1JUX0ZJRUxEX0xBU1RfVVBEQVRFRF9BVBACKn8KFENvbnZlcnNhdGlvbkdyb3VwaW5nEiUKIUNPTlZFUlNBVElPTl9HUk9VUElOR19VTlNQRUNJRklFRBAAEh4KGkNPTlZFUlNBVElPTl9HUk9VUElOR19OT05FEAESIAocQ09OVkVSU0FUSU9OX0dST1VQSU5HX1VOUkVBRBACKl8KC1NlY3Rpb25UeXBlEhwKGFNFQ1RJT05fVFlQRV9VTlNQRUNJRklFRBAAEhoKFlNFQ1RJT05fVFlQRV9XT1JLU1BBQ0UQARIWChJTRUNUSU9OX1RZUEVfTkVYVVMQAmIGcHJvdG8z",
    [
      file_google_protobuf_timestamp,
      codeiumCommonPb.file_third_party_jetski_codeium_common_pb_codeium_common,
      jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
      file_third_party_jetski_language_server_pb_language_server,
    ]
  );
  messageDesc(file_third_party_jetski_agent_manager_pb_agent_manager, 0);
  messageDesc(file_third_party_jetski_agent_manager_pb_agent_manager, 1);
  messageDesc(file_third_party_jetski_agent_manager_pb_agent_manager, 2);
  messageDesc(file_third_party_jetski_agent_manager_pb_agent_manager, 3);
  messageDesc(file_third_party_jetski_agent_manager_pb_agent_manager, 4);
  messageDesc(file_third_party_jetski_agent_manager_pb_agent_manager, 5);
  messageDesc(file_third_party_jetski_agent_manager_pb_agent_manager, 6);
  messageDesc(file_third_party_jetski_agent_manager_pb_agent_manager, 7);
  messageDesc(file_third_party_jetski_agent_manager_pb_agent_manager, 8);
  messageDesc(file_third_party_jetski_agent_manager_pb_agent_manager, 9);
  messageDesc(file_third_party_jetski_agent_manager_pb_agent_manager, 10);
  messageDesc(file_third_party_jetski_agent_manager_pb_agent_manager, 11);
  messageDesc(file_third_party_jetski_agent_manager_pb_agent_manager, 12);
  messageDesc(file_third_party_jetski_agent_manager_pb_agent_manager, 13);
  messageDesc(file_third_party_jetski_agent_manager_pb_agent_manager, 14);
  enumDesc(file_third_party_jetski_agent_manager_pb_agent_manager, 0);
  enumDesc(file_third_party_jetski_agent_manager_pb_agent_manager, 1);
  enumDesc(file_third_party_jetski_agent_manager_pb_agent_manager, 2);
  enumDesc(file_third_party_jetski_agent_manager_pb_agent_manager, 3);
  enumDesc(file_third_party_jetski_agent_manager_pb_agent_manager, 4);
  enumDesc(file_third_party_jetski_agent_manager_pb_agent_manager, 5);
  enumDesc(file_third_party_jetski_agent_manager_pb_agent_manager, 6);
  startOnboardingSync = createAction("onboarding/startSync");
  onboardingUpdated = createAction("onboarding/updated");
  onboardingSlice = createSlice({
    name: "onboarding",
    initialState: {
      agentOnboardingState: 2,
      initialized: true,
    },
    reducers: {
      onboardingHydrated: (state, action) => {
        state.agentOnboardingState = action.payload.agentOnboardingState;
        state.initialized = action.payload.initialized;
      },
    },
  });
  onboardingHydrated = onboardingSlice.actions.onboardingHydrated;
  onboarding = onboardingSlice.reducer;
  ThrottledRunner = class {
    constructor(delay) {
      this.delay = delay;
    }
    queue(_queuedCallback) {
      if (this._cooldown) {
        this._queuedCallback = _queuedCallback;
      } else {
        _queuedCallback();
        this._setCooldown();
      }
    }
    cancel() {
      if (this._timeoutId) {
        clearTimeout(this._timeoutId);
        this._timeoutId = undefined;
      }
      this._queuedCallback = this._cooldown = undefined;
    }
    _setCooldown() {
      return (this._cooldown = new Promise((resolve) => {
        this._timeoutId = setTimeout(resolve, this.delay);
      }).then(() => {
        this._timeoutId = undefined;
        if (this._queuedCallback) {
          let _queuedCallback = this._queuedCallback;
          this._queuedCallback = undefined;
          _queuedCallback();
          return this._setCooldown();
        }
        this._cooldown = undefined;
      }));
    }
  };
  DurationLogger = class {
    constructor(analyticsService, intent) {
      this.analyticsService = analyticsService;
      this.intent = intent;
      this.startTime = performance.now();
      this.finished = false;
    }
  };
  actionCreator8 = createAction("sidebarProjects/startSync");
  SidebarProjectsSyncController = class SidebarProjectsSyncControllerImpl {
    constructor(config, dispose, getState) {
      this.config = config;
      this.dispatch = dispose;
      this.getState = getState;
      this.topLevelConversations = [];
      this.throttledLogger = new ThrottledRunner(6e4);
      this.disposables = [];
      this.JSC$8205_durationLogger = new DurationLogger(
        config.analyticsService,
        analyticsEvents.SIDEBAR_LOAD
      );
      if (config.projectManagementService) {
        this.disposables.push(
          config.projectManagementService.projectListStateProvider.onDidChange(() => {
            syncSidebarProjects(this);
            queueSidebarTelemetry(this);
          }),
          config.projectManagementService.onDidAnyProjectChange(() => {
            syncSidebarProjects(this);
            queueSidebarTelemetry(this);
          })
        );
      }
      var trajectorySummariesStore = config.trajectorySummariesStore,
        prevTrajectorySummaries = (config = selectTrajectorySummariesState(
          trajectorySummariesStore.getState()
        ));
      dispose = trajectorySummariesStore.subscribe(() => {
        var trajectorySummaries =
          trajectorySummariesStore.getState().trajectorySummaries ??
          initialTrajectorySummariesState;
        if (trajectorySummaries !== prevTrajectorySummaries) {
          prevTrajectorySummaries = trajectorySummaries;
          finishDurationLogger(this.JSC$8205_durationLogger);
          updateSidebarConversations(this, trajectorySummaries);
        }
      });
      this.disposables.push({
        dispose: dispose,
      });
      syncSidebarProjects(this);
      updateSidebarConversations(this, config);
    }
    logTelemetry(projects) {
      var conversationCount = 0;
      for (var project of projects) conversationCount += project.conversationIds.length;
      this.config.analyticsService.fireEvent(analyticsEvents.SIDEBAR_CONVERSATIONS, {
        extra: {
          conversationCount: String(conversationCount),
        },
      });
      if (this.config.projectManagementService) {
        project = usesSharedTrajectoryStore(this)
          ? selectTopLevelConversations(this.getState())
          : this.topLevelConversations;
        let length = project.length;
        projects = 0;
        for (let conversation of project) {
          if (!conversation.projectId) projects++;
        }
        conversationCount = Math.max(0, length - conversationCount);
        if (conversationCount > 0 || projects > 0) {
          this.config.analyticsService.fireEvent(analyticsEvents.ORPHANED_PROJECT_CONVERSATIONS, {
            extra: {
              orphanedConversationCount: String(conversationCount),
              projectlessConversationCount: String(projects),
            },
          });
        }
      }
    }
    dispose() {
      for (let disposable of this.disposables) disposable.dispose();
      this.disposables.length = 0;
    }
  };
  USER_STATUS_LOADED = Symbol("USER_STATUS_LOADED");
  ACCESS_BLOCKED_MESSAGE = Symbol("ACCESS_BLOCKED_MESSAGE");
  PERMISSION_DENIED_403_REGEX = /^PERMISSION_DENIED \(code 403\):\s*(.+)$/s;
  userStatusSlice = createSlice({
    name: "userStatus",
    initialState: () => create(codeiumCommonPb.UserStatusSchema),
    reducers: {
      setUserStatus: (state, action) => {
        var accessBlockedMessage = extractAccessBlockedMessage(action.payload),
          shouldPreserveBlockedMessage =
            !(
              action.payload.email ||
              (action.payload.cascadeModelConfigData?.clientModelConfigs?.length ?? 0) > 0
            ) && !!action.payload.cascadeModelConfigData?.errorMessage?.trim();
        accessBlockedMessage =
          accessBlockedMessage ??
          (shouldPreserveBlockedMessage ? state[ACCESS_BLOCKED_MESSAGE] : undefined);
        return state[USER_STATUS_LOADED] &&
          state[ACCESS_BLOCKED_MESSAGE] === accessBlockedMessage &&
          equals(codeiumCommonPb.UserStatusSchema, state, action.payload)
          ? state
          : Object.assign(create(codeiumCommonPb.UserStatusSchema, action.payload), {
              [USER_STATUS_LOADED]: true,
              [ACCESS_BLOCKED_MESSAGE]: accessBlockedMessage,
            });
      },
      setAccessBlockedMessage: (state, action) =>
        state[ACCESS_BLOCKED_MESSAGE] === action.payload
          ? state
          : Object.assign(create(codeiumCommonPb.UserStatusSchema, state), {
              [USER_STATUS_LOADED]: state[USER_STATUS_LOADED],
              [ACCESS_BLOCKED_MESSAGE]: action.payload,
            }),
    },
  });
  actions4 = userStatusSlice.actions;
  setUserStatus = actions4.setUserStatus;
  setAccessBlockedMessage = actions4.setAccessBlockedMessage;
  userStatus = userStatusSlice.reducer;
  selectUserStatus = (state) => state.userStatus;
  selectAccessBlockedMessage = (state) => state.userStatus[ACCESS_BLOCKED_MESSAGE];
  agentScriptsApi = createApi({
    reducerPath: "agentScriptsApi",
    baseQuery: fakeBaseQuery(),
    keepUnusedDataFor: 300,
    endpoints: (builder) => ({
      getAgentScripts: builder.query({
        serializeQueryArgs: skipAwareSerializeQueryArgs(({ workspaceUris: workspaceUris }) =>
          JSON.stringify({
            workspaceUris: workspaceUris,
          })
        ),
        queryFn: async ({ client: client, workspaceUris: workspaceUris }) => {
          try {
            return {
              data: await client(workspaceUris),
            };
          } catch (error) {
            undefined;
            return {
              error: {
                message: formatErrorMessage(error),
              },
            };
          }
        },
      }),
    }),
  });
  useLazyGetAgentScriptsQuery = agentScriptsApi.useLazyGetAgentScriptsQuery;
  attachedContextSlice = createSlice({
    name: "attachedContext",
    initialState: {},
    reducers: {
      setAttachedContext: (state, action) => {
        var blocks = action.payload;
        action = blocks.cascadeId;
        var sourceKey = blocks.sourceKey,
          label = blocks.label;
        blocks = blocks.blocks;
        if (blocks.length === 0) {
          removeAttachedContextSource(state, action, sourceKey);
        } else {
          state[action] ?? (state[action] = {});
          state[action][sourceKey] = {
            label: label,
            blocks: blocks,
          };
        }
      },
      removeAttachedContextBlock: (state, action) => {
        var payload = action.payload;
        action = payload.cascadeId;
        var sourceKey = payload.sourceKey;
        payload = payload.index;
        var sourceEntry = state[action]?.[sourceKey];
        if (!(!sourceEntry || payload < 0 || payload >= sourceEntry.blocks.length)) {
          sourceEntry.blocks.splice(payload, 1);
          if (sourceEntry.blocks.length === 0) {
            removeAttachedContextSource(state, action, sourceKey);
          }
        }
      },
      clearAttachedContext: (state, action) => {
        delete state[action.payload.cascadeId];
      },
      restoreAttachedContext: (state, action) => {
        var payload = action.payload;
        action = payload.cascadeId;
        payload = payload.entries;
        for (let [sourceKey, rawEntry] of Object.entries(payload)) {
          payload = sourceKey;
          let entry = rawEntry;
          if (entry.blocks.length === 0) continue;
          state[action] ?? (state[action] = {});
          let cascadeContext;
          (cascadeContext = state[action])[payload] ?? (cascadeContext[payload] = entry);
        }
      },
    },
  });
  setAttachedContext = attachedContextSlice.actions.setAttachedContext;
  removeAttachedContextBlock = attachedContextSlice.actions.removeAttachedContextBlock;
  clearAttachedContext = attachedContextSlice.actions.clearAttachedContext;
  restoreAttachedContext = attachedContextSlice.actions.restoreAttachedContext;
  attachedContext = attachedContextSlice.reducer;
  EMPTY_ATTACHED_CONTEXT = {};
  commandPluginApi = createApi({
    reducerPath: "commandPluginApi",
    baseQuery: fakeBaseQuery(),
    tagTypes: ["CommandPlugin"],
    keepUnusedDataFor: 300,
    endpoints: (builder) => ({
      resolveCommandPlugin: builder.query({
        providesTags: ["CommandPlugin"],
        serializeQueryArgs: skipAwareSerializeQueryArgs(
          ({ cascadeId: cascadeId, commandLine: commandLine, shellName: shellName }) =>
            JSON.stringify({
              cascadeId: cascadeId,
              commandLine: commandLine,
              shellName: shellName,
            })
        ),
        queryFn: async ({ client: client, ...request }) => {
          try {
            return {
              data: (await client(request)).plugin ?? null,
            };
          } catch (error) {
            undefined;
            return {
              error: {
                message: formatErrorMessage(error),
              },
            };
          }
        },
      }),
    }),
  });
  useResolveCommandPluginQuery = commandPluginApi.useResolveCommandPluginQuery;
  fetchTurnBatched = createConversationBatchLoader(
    (fetchTurns, conversationId) => async (stepIndices) => {
      let { turns: turns } = await fetchTurns({
        conversationId: conversationId,
        stepIndices: stepIndices,
      });
      return new Map(turns.map((item) => [item.startStepIndex, item]));
    }
  );
  fetchChapterTitleBatched = createConversationBatchLoader(
    (fetchChapters, conversationId) => async (rangeKeys) => {
      let { chapters: chapters } = await fetchChapters({
        conversationId: conversationId,
        ranges: rangeKeys.map((item) => {
          var [start, end] = item.split(":");
          return {
            startStepIndex: Number(start),
            endStepIndexExclusive: Number(end),
          };
        }),
      });
      return new Map(
        chapters.map((item) => [`${item.startStepIndex}:${item.endStepIndexExclusive}`, item.title])
      );
    }
  );
  turnsApi = createApi({
    reducerPath: "turnsApi",
    baseQuery: fakeBaseQuery(),
    keepUnusedDataFor: 600,
    endpoints: (builder) => ({
      getTurn: builder.query({
        serializeQueryArgs: skipAwareSerializeQueryArgs(serializeTurnQueryArgs),
        queryFn: async ({
          conversationId: conversationId,
          startStepIndex: startStepIndex,
          fetch: fetchTurns,
        }) => {
          if (startStepIndex === undefined)
            return {
              data: null,
            };
          try {
            return {
              data: await fetchTurnBatched(fetchTurns, conversationId, startStepIndex),
            };
          } catch (error) {
            undefined;
            return {
              error: formatErrorMessage(error),
            };
          }
        },
      }),
      getChapterTitle: builder.query({
        serializeQueryArgs: skipAwareSerializeQueryArgs(serializeChapterTitleArgs),
        forceRefetch: ({ endpointState: endpointState }) => endpointState?.data === "",
        queryFn: async ({
          fetch: fetchChapters,
          conversationId: conversationId,
          startStepIndex: startStepIndex,
          endStepIndexExclusive: endStepIndexExclusive,
        }) => {
          try {
            return {
              data:
                (await fetchChapterTitleBatched(
                  fetchChapters,
                  conversationId,
                  `${startStepIndex}:${endStepIndexExclusive}`
                )) ?? "",
            };
          } catch (error) {
            undefined;
            return {
              error: formatErrorMessage(error),
            };
          }
        },
      }),
    }),
  });
  useGetTurnQuery = turnsApi.useGetTurnQuery;
  useGetChapterTitleQuery = turnsApi.useGetChapterTitleQuery;
  pluginConnectionsApi = createApi({
    reducerPath: "pluginConnectionsApi",
    baseQuery: fakeBaseQuery(),
    tagTypes: ["RemotePlugins", "PluginAuthProviders"],
    endpoints: (builder) => ({
      listRemotePlugins: builder.query({
        serializeQueryArgs: skipAwareSerializeQueryArgs(() => "all"),
        providesTags: ["RemotePlugins"],
        queryFn: async ({ listRemotePlugins: listRemotePlugins, recordError: recordError }) => {
          try {
            let { plugins: plugins } = await listRemotePlugins({
              backend: 2,
            });
            return {
              data: plugins,
            };
          } catch (error) {
            undefined;
            recordError(uiErrorIds.PLUGINS_FETCH_FAILED, error);
            return {
              error: formatErrorMessage(error),
            };
          }
        },
      }),
      listPluginAuthProviders: builder.query({
        serializeQueryArgs: skipAwareSerializeQueryArgs(({ plugin: plugin }) => plugin ?? ""),
        providesTags: ["PluginAuthProviders"],
        queryFn: async (queryArg, { dispatch: dispatch }) => {
          let data;
          try {
            data = await fetchPluginAuthProviders(queryArg, {
              syncRemoteSignIns: true,
            });
          } catch (error) {
            undefined;
            queryArg.recordError(uiErrorIds.PLUGINS_FETCH_FAILED, error);
            return {
              error: formatErrorMessage(error),
            };
          }
          await syncPluginAuthProvidersCache(queryArg, data, dispatch);
          return {
            data: data,
          };
        },
      }),
      disconnectRemotePlugin: builder.mutation({
        invalidatesTags: (result, error) => (error ? [] : ["RemotePlugins"]),
        queryFn: async ({
          disconnectRemotePlugin: disconnectRemotePlugin,
          recordError: recordError,
          ...request
        }) => {
          try {
            await disconnectRemotePlugin(request);
            return {
              data: undefined,
            };
          } catch (error) {
            undefined;
            recordError(uiErrorIds.MCP_SERVER_DISCONNECT_FAILED, error);
            return {
              error: formatErrorMessage(error),
            };
          }
        },
      }),
    }),
  });
  actionCreator3 = createAction("pluginConnections/signInStarted");
  api2 = createApi({
    reducerPath: "diffComputationApi",
    baseQuery: fakeBaseQuery(),
    refetchOnMountOrArgChange: false,
    endpoints: (builder) => ({
      getStringDiff: builder.query({
        serializeQueryArgs: ({ endpointName: endpointName, queryArgs: queryArgs }) =>
          typeof queryArgs === "symbol"
            ? `${endpointName}:skip`
            : `${endpointName}:${hashStringCached(queryArgs.originalContents || "")}:${hashStringCached(queryArgs.modifiedContents || "")}:${queryArgs.ignoreWhitespace ? "w1" : "w0"}`,
        queryFn: async ({
          originalContents: originalContents,
          modifiedContents: modifiedContents,
          diffComputationFeature: diffComputationFeature,
          ignoreWhitespace: ignoreWhitespace,
        }) => {
          try {
            return {
              data: await diffComputationFeature.diffArrays(
                originalContents.split("\n"),
                modifiedContents.split("\n"),
                {
                  ignoreWhitespace: ignoreWhitespace,
                }
              ),
            };
          } catch (error) {
            undefined;
            return {
              error: formatErrorMessage(error),
            };
          }
        },
      }),
      getDiffStats: builder.query({
        serializeQueryArgs: ({ endpointName: endpointName, queryArgs: queryArgs }) =>
          typeof queryArgs === "symbol"
            ? `${endpointName}:skip`
            : `${endpointName}:${hashStringCached(queryArgs.originalContents || "")}:${hashStringCached(queryArgs.modifiedContents || "")}`,
        queryFn: async ({
          originalContents: originalContents,
          modifiedContents: modifiedContents,
          diffComputationFeature: diffComputationFeature,
        }) => {
          try {
            return {
              data: await diffComputationFeature.computeDiffStats(
                originalContents,
                modifiedContents
              ),
            };
          } catch (error) {
            undefined;
            return {
              error: formatErrorMessage(error),
            };
          }
        },
      }),
    }),
  });
  useGetStringDiffQuery = api2.useGetStringDiffQuery;
  ephemeralForkSlice = createSlice({
    name: "ephemeralFork",
    initialState: {
      forks: {},
    },
    reducers: {
      registerEphemeralFork: (state, action) => {
        var payload = action.payload;
        action = payload.cascadeId;
        var parentConversationId = payload.parentConversationId,
          question = payload.question,
          startTimestamp = payload.startTimestamp;
        payload = {
          parentTrajectoryLength: payload.parentTrajectoryLength,
        };
        if (parentConversationId !== undefined) {
          payload.parentConversationId = parentConversationId;
        }
        if (question !== undefined) {
          payload.question = question;
        }
        if (startTimestamp !== undefined) {
          payload.startTimestamp = startTimestamp;
        }
        state.forks[action] = payload;
      },
      unregisterEphemeralFork: (state, action) => {
        delete state.forks[action.payload];
      },
    },
  });
  registerEphemeralFork = ephemeralForkSlice.actions.registerEphemeralFork;
  unregisterEphemeralFork = ephemeralForkSlice.actions.unregisterEphemeralFork;
  EphemeralForkAbortedError = class extends Error {
    constructor(cascadeId, deleteTrajectory = false) {
      super(`Ephemeral fork ${cascadeId} was aborted before startup completed.`);
      this.cascadeId = cascadeId;
      this.deleteTrajectory = deleteTrajectory;
      this.name = "EphemeralForkAbortedError";
    }
  };
  ephemeralFork = ephemeralForkSlice.reducer;
  api5 = createApi({
    reducerPath: "ephemeralForkTrajectoriesApi",
    baseQuery: fakeBaseQuery(),
    endpoints: (builder) => ({
      getEphemeralForkState: builder.query({
        serializeQueryArgs: ({ queryArgs: queryArgs }) =>
          queryArgs && queryArgs.cascadeId ? queryArgs.cascadeId : "skip",
        queryFn: ({ cascadeId: cascadeId }) => ({
          data: createInitialAgentState(cascadeId),
        }),
        async onCacheEntryAdded(
          { cascadeId: cascadeId, agentService: agentService, streamOptions: streamOptions },
          {
            updateCachedData: updateCachedData,
            cacheDataLoaded: cacheDataLoaded,
            cacheEntryRemoved: cacheEntryRemoved,
          }
        ) {
          await cacheDataLoaded;
          let agentStateProviderForConvo = agentService.createAgentStateProviderForConvo(
              cascadeId,
              streamOptions
            ),
            subscription = agentStateProviderForConvo.onDidChange((agentState) => {
              updateCachedData(() => agentState);
            });
          await cacheEntryRemoved;
          subscription.dispose();
          agentStateProviderForConvo.dispose();
        },
      }),
    }),
  });
  useGetEphemeralForkStateQuery = api5.useGetEphemeralForkStateQuery;
  AUDIO_VIDEO_EXT_REGEX = /\.(mp3|wav|ogg|m4a|mp4|webm)$/i;
  errorHandler = new (class {
    constructor() {
      this.listeners = [];
      this.JSC$8259_unexpectedErrorHandler = function (error) {
        setTimeout(() => {
          if (error.stack) {
            if (error.name === "CodeExpectedError")
              throw new CodeExpectedError(error.message + "\n\n" + error.stack);
            throw Error(error.message + "\n\n" + error.stack);
          }
          throw error;
        }, 0);
      };
    }
    addListener(listener) {
      this.listeners.push(listener);
      return () => {
        this.listeners.splice(this.listeners.indexOf(listener), 1);
      };
    }
    emit(error) {
      this.listeners.forEach((listener) => {
        listener(error);
      });
    }
  })();
  CancellationError = class extends Error {
    constructor() {
      super("Canceled");
      this.name = this.message;
    }
  };
  CodeExpectedError = class extends Error {
    constructor(message) {
      super(message);
      this.name = "CodeExpectedError";
    }
  };
  BugIndicatingError = class extends Error {
    constructor(message) {
      super(message || "An unexpected bug occurred.");
      Object.setPrototypeOf(this, BugIndicatingError.prototype);
    }
  };
  (function (compareResult) {
    compareResult.isLessThan = function (value) {
      return value < 0;
    };
    compareResult.isLessThanOrEqual = function (value) {
      return value <= 0;
    };
    compareResult.isGreaterThan = function (value) {
      return value > 0;
    };
    compareResult.isNeitherLessOrGreaterThan = function (value) {
      return value === 0;
    };
    compareResult.greaterThan = 1;
    compareResult.lessThan = -1;
    compareResult.neitherLessOrGreaterThan = 0;
  })((CompareResult ||= {}));
  Iterable = (() => {
    function is(value) {
      return !!value && typeof value === "object" && typeof value[Symbol.iterator] === "function";
    }
    function single(element) {
      return (function* () {
        yield element;
      })();
    }
    var emptyArray = Object.freeze([]);
    return {
      is: is,
      empty: function () {
        return emptyArray;
      },
      single: single,
      wrap: function (iterableOrElement) {
        return is(iterableOrElement) ? iterableOrElement : single(iterableOrElement);
      },
      from: function (iterable) {
        return iterable ?? emptyArray;
      },
      reverse: function (array) {
        return (function* () {
          for (let h = array.length - 1; h >= 0; h--) yield array[h];
        })();
      },
      isEmpty: function (iterable) {
        return !iterable || iterable[Symbol.iterator]().next().done === true;
      },
      first: function (iterable) {
        return iterable[Symbol.iterator]().next().value;
      },
      some: function (iterable, predicate) {
        var g = 0;
        for (let item of iterable) if (predicate(item, g++)) return true;
        return false;
      },
      every: function (iterable, predicate) {
        var g = 0;
        for (let item of iterable) if (!predicate(item, g++)) return false;
        return true;
      },
      find: function (iterable, predicate) {
        for (let item of iterable) if (predicate(item)) return item;
      },
      filter: function (iterable, predicate) {
        return (function* () {
          for (let item of iterable) {
            if (predicate(item)) yield item;
          }
        })();
      },
      map: function (iterable, fn) {
        return (function* () {
          let k = 0;
          for (let item of iterable) yield fn(item, k++);
        })();
      },
      flatMap: function (iterable, fn) {
        return (function* () {
          let k = 0;
          for (let item of iterable) yield* fn(item, k++);
        })();
      },
      concat: function (...iterables) {
        return (function* () {
          for (let item of iterables) {
            if (item && typeof item[Symbol.iterator] === "function") yield* item;
            else yield item;
          }
        })();
      },
      reduce: function (iterable, reducer, acc) {
        for (let item of iterable) acc = reducer(acc, item);
        return acc;
      },
      length: function (iterable) {
        var count = 0;
        for (let item of iterable) count++;
        return count;
      },
      slice: function (array, from, to = array.length) {
        return (function* () {
          for (
            from < -array.length && (from = 0),
              from < 0 && (from += array.length),
              to < 0 ? (to += array.length) : to > array.length && (to = array.length);
            from < to;
            from++
          )
            yield array[from];
        })();
      },
      consume: function (iterable, atMost = Number.POSITIVE_INFINITY) {
        var consumed = [];
        if (atMost === 0) return [consumed, iterable];
        var iterator = iterable[Symbol.iterator]();
        for (iterable = 0; iterable < atMost; iterable++) {
          let next = iterator.next();
          if (next.done) return [consumed, emptyArray];
          consumed.push(next.value);
        }
        return [
          consumed,
          {
            [Symbol.iterator]() {
              return iterator;
            },
          },
        ];
      },
      asyncToArray: async function (iterable) {
        let result = [];
        for await (let item of iterable) {
          result.push(item);
        }
        return result;
      },
      asyncToArrayFlat: async function (iterable) {
        let result = [];
        for await (let item of iterable) {
          result = result.concat(item);
        }
        return result;
      },
    };
  })();
  FunctionDisposable = class FunctionDisposableImpl {
    constructor(JSC$8277__fn) {
      this._isDisposed = false;
      this.JSC$8277__fn = JSC$8277__fn;
    }
    dispose() {
      if (!this._isDisposed) {
        if (!this.JSC$8277__fn)
          throw Error(
            "Unbound disposable context: Need to use an arrow function to preserve the value of this"
          );
        this._isDisposed = true;
        this.JSC$8277__fn();
      }
    }
  };
  DisposableStore = class {
    constructor() {
      this._toDispose = new Set();
      this._isDisposed = false;
    }
    dispose() {
      if (!this._isDisposed) {
        this._isDisposed = true;
        this.clear();
      }
    }
    get isDisposed() {
      return this._isDisposed;
    }
    clear() {
      if (this._toDispose.size !== 0)
        try {
          dispose(this._toDispose);
        } finally {
          this._toDispose.clear();
        }
    }
    add(disposable) {
      if (!disposable || disposable === DisposableNone2) return disposable;
      if (disposable === this) throw Error("Cannot register a disposable on itself!");
      if (this._isDisposed) {
        console.warn(
          Error(
            "Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!"
          ).stack
        );
      } else {
        this._toDispose.add(disposable);
      }
      return disposable;
    }
    delete(disposable) {
      if (disposable) {
        if (disposable === this) throw Error("Cannot dispose a disposable on itself!");
        this._toDispose.delete(disposable);
        disposable.dispose();
      }
    }
  };
  Disposable = class {
    constructor() {
      this._store = new DisposableStore();
    }
    dispose() {
      this._store.dispose();
    }
    _register(disposable) {
      if (disposable === this) throw Error("Cannot register a disposable on itself!");
      return this._store.add(disposable);
    }
  };
  DisposableNone2 = Object.freeze({
    dispose() {},
  });
  isPseudo =
    globalThis._VSCODE_NLS_LANGUAGE === "pseudo" ||
    (typeof document !== "undefined" &&
      document.location &&
      typeof document.location.hash === "string" &&
      document.location.hash.indexOf("pseudo=true") >= 0);
  isWindows3 = false;
  isMacintosh2 = false;
  isLinux2 = false;
  isNative = false;
  isWeb2 = false;
  userAgent = undefined;
  globals2 = globalThis;
  nodeProcess = undefined;
  if (typeof globals2.vscode !== "undefined" && typeof globals2.vscode.process !== "undefined") {
    nodeProcess = globals2.vscode.process;
  } else {
    if (typeof process !== "undefined" && typeof process?.versions?.node === "string") {
      nodeProcess = process;
    }
  }
  isElectronRenderer2 =
    typeof nodeProcess?.versions?.electron === "string" && nodeProcess?.type === "renderer";
  if (typeof nodeProcess === "object") {
    isWindows3 = nodeProcess.platform === "win32";
    isMacintosh2 = nodeProcess.platform === "darwin";
    isLinux2 = nodeProcess.platform === "linux";
    let VSCODE_NLS_CONFIG = nodeProcess.env.VSCODE_NLS_CONFIG;
    if (VSCODE_NLS_CONFIG)
      try {
        JSON.parse(VSCODE_NLS_CONFIG);
      } catch (error) {}
    isNative = true;
  } else if (typeof navigator !== "object" || isElectronRenderer2)
    console.error("Unable to resolve platform.");
  else {
    userAgent = navigator.userAgent;
    isWindows3 = userAgent.indexOf("Windows") >= 0;
    isMacintosh2 = userAgent.indexOf("Macintosh") >= 0;
    if (!(userAgent.indexOf("Macintosh") >= 0 || userAgent.indexOf("iPad") >= 0))
      userAgent.indexOf("iPhone");
    isLinux2 = userAgent.indexOf("Linux") >= 0;
    userAgent?.indexOf("Mobi");
    isWeb2 = true;
    navigator.language.toLowerCase();
  }
  setTimeout0IsFaster2 = typeof globals2.postMessage === "function" && !globals2.importScripts;
  (() => {
    if (setTimeout0IsFaster2) {
      let pendingCallbacks = [];
      globals2.addEventListener("message", (event) => {
        if (event.data && event.data.vscodeScheduleAsyncWork)
          for (let d = 0, length = pendingCallbacks.length; d < length; d++) {
            let entry = pendingCallbacks[d];
            if (entry.id === event.data.vscodeScheduleAsyncWork) {
              pendingCallbacks.splice(d, 1);
              entry.callback();
              break;
            }
          }
      });
      let lastId = 0;
      return (callback) => {
        var id = ++lastId;
        pendingCallbacks.push({
          id: id,
          callback: callback,
        });
        globals2.postMessage(
          {
            vscodeScheduleAsyncWork: id,
          },
          "*"
        );
      };
    }
    return (callback) => setTimeout(callback);
  })();
  isChrome2 = !!(userAgent && userAgent.indexOf("Chrome") >= 0);
  if (userAgent) {
    userAgent.indexOf("Firefox");
  }
  if (!isChrome2 && userAgent) {
    userAgent.indexOf("Safari");
  }
  if (userAgent) {
    userAgent.indexOf("Edg/");
  }
  if (userAgent) {
    userAgent.indexOf("Android");
  }
  vscode3 = globalThis.vscode;
  if (typeof vscode3 !== "undefined" && typeof vscode3.process !== "undefined") {
    let vscodeProcess = vscode3.process;
    safeProcess3 = {
      get platform() {
        return vscodeProcess.platform;
      },
      get arch() {
        return vscodeProcess.arch;
      },
      get env() {
        return vscodeProcess.env;
      },
      cwd() {
        return vscodeProcess.cwd();
      },
    };
  } else
    safeProcess3 =
      typeof process !== "undefined" && typeof process?.versions?.node === "string"
        ? {
            get platform() {
              return process.platform;
            },
            get arch() {
              return process.arch;
            },
            get env() {
              return process.env;
            },
            cwd() {
              return process.env.VSCODE_CWD || process.cwd();
            },
          }
        : {
            get platform() {
              return isWindows3 ? "win32" : isMacintosh2 ? "darwin" : "linux";
            },
            get arch() {},
            get env() {
              return {};
            },
            cwd() {
              return "/";
            },
          };
  cwd4 = safeProcess3.cwd;
  env2 = safeProcess3.env;
  ErrorInvalidArgType2 = class ErrorInvalidArgTypeImpl extends Error {
    constructor(argName, expected, actual) {
      if (typeof expected === "string" && expected.indexOf("not ") === 0) {
        var determiner = "must not be";
        expected = expected.replace(/^not /, "");
      } else determiner = "must be";
      var argKind = argName.indexOf(".") !== -1 ? "property" : "argument";
      super(
        `The "${argName}" ${argKind} ${determiner} of type ${expected}. Received type ${typeof actual}`
      );
      this.code = "ERR_INVALID_ARG_TYPE";
    }
  };
  platformIsWin32 = safeProcess3.platform === "win32";
  win323 = {
    resolve(...paths) {
      var resolvedDevice = "",
        resolvedTail = "",
        resolvedAbsolute = false;
      for (let g = paths.length - 1; g >= -1; g--) {
        let path;
        if (g >= 0) {
          path = paths[g];
          validateStringArg(path, `paths[${g}]`);
          if (path.length === 0) continue;
        } else if (resolvedDevice.length === 0) path = cwd4();
        else {
          path = env2[`=${resolvedDevice}`] || cwd4();
          if (
            path === undefined ||
            (path.slice(0, 2).toLowerCase() !== resolvedDevice.toLowerCase() &&
              path.charCodeAt(2) === 92)
          )
            path = `${resolvedDevice}\\`;
        }
        let length = path.length,
          rootEnd = 0,
          device = "",
          isAbsolute = false;
        var code = path.charCodeAt(0);
        if (length === 1) {
          if (isPathSeparatorCode(code)) {
            rootEnd = 1;
            isAbsolute = true;
          }
        } else if (isPathSeparatorCode(code)) {
          isAbsolute = true;
          if (isPathSeparatorCode(path.charCodeAt(1))) {
            let last = (code = 2);
            for (; code < length && !isPathSeparatorCode(path.charCodeAt(code));) code++;
            if (code < length && code !== last) {
              let firstPart = path.slice(last, code);
              for (last = code; code < length && isPathSeparatorCode(path.charCodeAt(code));)
                code++;
              if (code < length && code !== last) {
                for (last = code; code < length && !isPathSeparatorCode(path.charCodeAt(code));)
                  code++;
                if (code === length || code !== last) {
                  device = `\\\\${firstPart}\\${path.slice(last, code)}`;
                  rootEnd = code;
                }
              }
            }
          } else rootEnd = 1;
        } else if (isWindowsDeviceRoot2(code) && path.charCodeAt(1) === 58) {
          device = path.slice(0, 2);
          rootEnd = 2;
          if (length > 2 && isPathSeparatorCode(path.charCodeAt(2))) {
            isAbsolute = true;
            rootEnd = 3;
          }
        }
        if (device.length > 0)
          if (resolvedDevice.length > 0) {
            if (device.toLowerCase() !== resolvedDevice.toLowerCase()) continue;
          } else resolvedDevice = device;
        if (resolvedAbsolute) {
          if (resolvedDevice.length > 0) break;
        } else {
          resolvedTail = `${path.slice(rootEnd)}\\${resolvedTail}`;
          if ((resolvedAbsolute = isAbsolute) && resolvedDevice.length > 0) break;
        }
      }
      resolvedTail = normalizeString2(resolvedTail, !resolvedAbsolute, "\\", isPathSeparatorCode);
      return resolvedAbsolute
        ? `${resolvedDevice}\\${resolvedTail}`
        : `${resolvedDevice}${resolvedTail}` || ".";
    },
    normalize(path) {
      validateStringArg(path, "path");
      var length = path.length;
      if (length === 0) return ".";
      var tail = 0,
        isAbsolute = false,
        code = path.charCodeAt(0);
      if (length === 1) return code === 47 ? "\\" : path;
      if (isPathSeparatorCode(code)) {
        isAbsolute = true;
        if (isPathSeparatorCode(path.charCodeAt(1))) {
          let last = (code = 2);
          for (; code < length && !isPathSeparatorCode(path.charCodeAt(code));) code++;
          if (code < length && code !== last) {
            let firstPart = path.slice(last, code);
            for (last = code; code < length && isPathSeparatorCode(path.charCodeAt(code));) code++;
            if (code < length && code !== last) {
              for (last = code; code < length && !isPathSeparatorCode(path.charCodeAt(code));)
                code++;
              if (code === length) return `\\\\${firstPart}\\${path.slice(last)}\\`;
              if (code !== last) {
                var device = `\\\\${firstPart}\\${path.slice(last, code)}`;
                tail = code;
              }
            }
          }
        } else tail = 1;
      } else if (isWindowsDeviceRoot2(code) && path.charCodeAt(1) === 58) {
        device = path.slice(0, 2);
        tail = 2;
        if (length > 2 && isPathSeparatorCode(path.charCodeAt(2))) {
          isAbsolute = true;
          tail = 3;
        }
      }
      tail =
        tail < length
          ? normalizeString2(path.slice(tail), !isAbsolute, "\\", isPathSeparatorCode)
          : "";
      if (!(tail.length !== 0 || isAbsolute)) {
        tail = ".";
      }
      if (tail.length > 0 && isPathSeparatorCode(path.charCodeAt(length - 1))) {
        tail += "\\";
      }
      if (!isAbsolute && device === undefined && path.includes(":")) {
        if (
          tail.length >= 2 &&
          isWindowsDeviceRoot2(tail.charCodeAt(0)) &&
          tail.charCodeAt(1) === 58
        )
          return `.\\${tail}`;
        code = path.indexOf(":");
        do
          if (code === length - 1 || isPathSeparatorCode(path.charCodeAt(code + 1)))
            return `.\\${tail}`;
        while ((code = path.indexOf(":", code + 1)) !== -1);
      }
      return device === undefined
        ? isAbsolute
          ? `\\${tail}`
          : tail
        : isAbsolute
          ? `${device}\\${tail}`
          : `${device}${tail}`;
    },
    isAbsolute(path) {
      validateStringArg(path, "path");
      var length = path.length;
      if (length === 0) return false;
      var code = path.charCodeAt(0);
      return (
        isPathSeparatorCode(code) ||
        (length > 2 &&
          isWindowsDeviceRoot2(code) &&
          path.charCodeAt(1) === 58 &&
          isPathSeparatorCode(path.charCodeAt(2)))
      );
    },
    join(...paths) {
      if (paths.length === 0) return ".";
      var joined, firstPart;
      for (var d = 0; d < paths.length; ++d) {
        var arg = paths[d];
        validateStringArg(arg, "path");
        if (arg.length > 0) {
          joined = joined === undefined ? (firstPart = arg) : joined + `\\${arg}`;
        }
      }
      if (joined === undefined) return ".";
      paths = true;
      d = 0;
      if (typeof firstPart === "string" && isPathSeparatorCode(firstPart.charCodeAt(0))) {
        ++d;
        arg = firstPart.length;
        if (arg > 1 && isPathSeparatorCode(firstPart.charCodeAt(1))) {
          ++d;
          if (arg > 2) {
            if (isPathSeparatorCode(firstPart.charCodeAt(2))) {
              ++d;
            } else {
              paths = false;
            }
          }
        }
      }
      if (paths) {
        for (; d < joined.length && isPathSeparatorCode(joined.charCodeAt(d));) d++;
        if (d >= 2) {
          joined = `\\${joined.slice(d)}`;
        }
      }
      return win323.normalize(joined);
    },
    relative(from, to) {
      validateStringArg(from, "from");
      validateStringArg(to, "to");
      if (from === to) return "";
      var fromOrig = win323.resolve(from),
        toOrig = win323.resolve(to);
      if (fromOrig === toOrig) return "";
      from = fromOrig.toLowerCase();
      to = toOrig.toLowerCase();
      if (from === to) return "";
      if (fromOrig.length !== from.length || toOrig.length !== to.length) {
        from = fromOrig.split("\\");
        to = toOrig.split("\\");
        if (from[from.length - 1] === "") {
          from.pop();
        }
        if (to[to.length - 1] === "") {
          to.pop();
        }
        fromOrig = from.length;
        var fromEnd = to.length,
          toStart = fromOrig < fromEnd ? fromOrig : fromEnd,
          toEnd;
        for (
          toEnd = 0;
          toEnd < toStart && from[toEnd].toLowerCase() === to[toEnd].toLowerCase();
          toEnd++
        );
        return toEnd === 0
          ? toOrig
          : toEnd === toStart
            ? fromEnd > toStart
              ? to.slice(toEnd).join("\\")
              : fromOrig > toStart
                ? "..\\".repeat(fromOrig - 1 - toEnd) + ".."
                : ""
            : "..\\".repeat(fromOrig - toEnd) + to.slice(toEnd).join("\\");
      }
      for (fromOrig = 0; fromOrig < from.length && from.charCodeAt(fromOrig) === 92;) fromOrig++;
      for (fromEnd = from.length; fromEnd - 1 > fromOrig && from.charCodeAt(fromEnd - 1) === 92;)
        fromEnd--;
      var fromLen = fromEnd - fromOrig;
      for (toStart = 0; toStart < to.length && to.charCodeAt(toStart) === 92;) toStart++;
      for (toEnd = to.length; toEnd - 1 > toStart && to.charCodeAt(toEnd - 1) === 92;) toEnd--;
      for (
        var toLen = toEnd - toStart,
          minLen = fromLen < toLen ? fromLen : toLen,
          lastCommonSep = -1,
          p = 0;
        p < minLen;
        p++
      ) {
        let fromCode = from.charCodeAt(fromOrig + p);
        if (fromCode !== to.charCodeAt(toStart + p)) break;
        else if (fromCode === 92) lastCommonSep = p;
      }
      if (p !== minLen) {
        if (lastCommonSep === -1) return toOrig;
      } else {
        if (toLen > minLen) {
          if (to.charCodeAt(toStart + p) === 92) return toOrig.slice(toStart + p + 1);
          if (p === 2) return toOrig.slice(toStart + p);
        }
        if (fromLen > minLen) {
          if (from.charCodeAt(fromOrig + p) === 92) {
            lastCommonSep = p;
          } else {
            if (p === 2) {
              lastCommonSep = 3;
            }
          }
        }
        if (lastCommonSep === -1) {
          lastCommonSep = 0;
        }
      }
      to = "";
      for (p = fromOrig + lastCommonSep + 1; p <= fromEnd; ++p)
        if (p === fromEnd || from.charCodeAt(p) === 92) to += to.length === 0 ? ".." : "\\..";
      toStart += lastCommonSep;
      if (to.length > 0) return `${to}${toOrig.slice(toStart, toEnd)}`;
      if (toOrig.charCodeAt(toStart) === 92) {
        ++toStart;
      }
      return toOrig.slice(toStart, toEnd);
    },
    toNamespacedPath(path) {
      if (typeof path !== "string" || path.length === 0) return path;
      var resolvedPath = win323.resolve(path);
      if (resolvedPath.length <= 2) return path;
      if (resolvedPath.charCodeAt(0) === 92) {
        if (
          resolvedPath.charCodeAt(1) === 92 &&
          ((path = resolvedPath.charCodeAt(2)), path !== 63 && path !== 46)
        )
          return `\\\\?\\UNC\\${resolvedPath.slice(2)}`;
      } else if (
        isWindowsDeviceRoot2(resolvedPath.charCodeAt(0)) &&
        resolvedPath.charCodeAt(1) === 58 &&
        resolvedPath.charCodeAt(2) === 92
      )
        return `\\\\?\\${resolvedPath}`;
      return resolvedPath;
    },
    dirname(path) {
      validateStringArg(path, "path");
      var len = path.length;
      if (len === 0) return ".";
      var rootEnd = -1,
        offset = 0,
        code = path.charCodeAt(0);
      if (len === 1) return isPathSeparatorCode(code) ? path : ".";
      if (isPathSeparatorCode(code)) {
        rootEnd = offset = 1;
        if (isPathSeparatorCode(path.charCodeAt(1))) {
          for (
            var matchedSlash = (code = 2);
            code < len && !isPathSeparatorCode(path.charCodeAt(code));
          )
            code++;
          if (code < len && code !== matchedSlash) {
            for (matchedSlash = code; code < len && isPathSeparatorCode(path.charCodeAt(code));)
              code++;
            if (code < len && code !== matchedSlash) {
              for (matchedSlash = code; code < len && !isPathSeparatorCode(path.charCodeAt(code));)
                code++;
              if (code === len) return path;
              if (code !== matchedSlash) {
                rootEnd = offset = code + 1;
              }
            }
          }
        }
      } else if (isWindowsDeviceRoot2(code) && path.charCodeAt(1) === 58)
        offset = rootEnd = len > 2 && isPathSeparatorCode(path.charCodeAt(2)) ? 3 : 2;
      code = -1;
      matchedSlash = true;
      for (--len; len >= offset; --len)
        if (isPathSeparatorCode(path.charCodeAt(len))) {
          if (!matchedSlash) {
            code = len;
            break;
          }
        } else matchedSlash = false;
      if (code === -1) {
        if (rootEnd === -1) return ".";
        code = rootEnd;
      }
      return path.slice(0, code);
    },
    basename(path, suffix) {
      if (suffix !== undefined) {
        validateStringArg(suffix, "suffix");
      }
      validateStringArg(path, "path");
      var start = 0,
        end = -1,
        matchedSlash = true,
        g;
      if (
        path.length >= 2 &&
        isWindowsDeviceRoot2(path.charCodeAt(0)) &&
        path.charCodeAt(1) === 58
      ) {
        start = 2;
      }
      if (suffix !== undefined && suffix.length > 0 && suffix.length <= path.length) {
        if (suffix === path) return "";
        let extIdx = suffix.length - 1,
          firstNonSlashEnd = -1;
        for (g = path.length - 1; g >= start; --g) {
          let code = path.charCodeAt(g);
          if (isPathSeparatorCode(code)) {
            if (!matchedSlash) {
              start = g + 1;
              break;
            }
          } else {
            if (firstNonSlashEnd === -1) {
              matchedSlash = false;
              firstNonSlashEnd = g + 1;
            }
            if (extIdx >= 0) {
              if (code === suffix.charCodeAt(extIdx)) {
                if (--extIdx === -1) end = g;
              } else {
                extIdx = -1;
                end = firstNonSlashEnd;
              }
            }
          }
        }
        if (start === end) {
          end = firstNonSlashEnd;
        } else {
          if (end === -1) {
            end = path.length;
          }
        }
        return path.slice(start, end);
      }
      for (g = path.length - 1; g >= start; --g)
        if (isPathSeparatorCode(path.charCodeAt(g))) {
          if (!matchedSlash) {
            start = g + 1;
            break;
          }
        } else if (end === -1) {
          matchedSlash = false;
          end = g + 1;
        }
      return end === -1 ? "" : path.slice(start, end);
    },
    extname(path) {
      validateStringArg(path, "path");
      var start = 0,
        startDot = -1,
        startPart = 0,
        end = -1,
        matchedSlash = true,
        preDotState = 0;
      if (
        path.length >= 2 &&
        path.charCodeAt(1) === 58 &&
        isWindowsDeviceRoot2(path.charCodeAt(0))
      ) {
        start = startPart = 2;
      }
      for (let k = path.length - 1; k >= start; --k) {
        let code = path.charCodeAt(k);
        if (isPathSeparatorCode(code)) {
          if (!matchedSlash) {
            startPart = k + 1;
            break;
          }
        } else {
          if (end === -1) {
            matchedSlash = false;
            end = k + 1;
          }
          if (code === 46) {
            if (startDot === -1) startDot = k;
            else if (preDotState !== 1) preDotState = 1;
          } else if (startDot !== -1) preDotState = -1;
        }
      }
      return startDot === -1 ||
        end === -1 ||
        preDotState === 0 ||
        (preDotState === 1 && startDot === end - 1 && startDot === startPart + 1)
        ? ""
        : path.slice(startDot, end);
    },
    format: _format2.bind(null, "\\"),
    parse(dir) {
      validateStringArg(dir, "path");
      var ret = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: "",
      };
      if (dir.length === 0) return ret;
      var len = dir.length,
        rootEnd = 0,
        code = dir.charCodeAt(0);
      if (len === 1) {
        if (isPathSeparatorCode(code)) {
          ret.root = ret.dir = dir;
          return ret;
        }
        ret.base = ret.name = dir;
        return ret;
      }
      if (isPathSeparatorCode(code)) {
        rootEnd = 1;
        if (isPathSeparatorCode(dir.charCodeAt(1))) {
          for (
            var startPart = (code = 2);
            code < len && !isPathSeparatorCode(dir.charCodeAt(code));
          )
            code++;
          if (code < len && code !== startPart) {
            for (startPart = code; code < len && isPathSeparatorCode(dir.charCodeAt(code));) code++;
            if (code < len && code !== startPart) {
              for (startPart = code; code < len && !isPathSeparatorCode(dir.charCodeAt(code));)
                code++;
              if (code === len) {
                rootEnd = code;
              } else {
                if (code !== startPart) {
                  rootEnd = code + 1;
                }
              }
            }
          }
        }
      } else if (isWindowsDeviceRoot2(code) && dir.charCodeAt(1) === 58) {
        if (len <= 2) {
          ret.root = ret.dir = dir;
          return ret;
        }
        rootEnd = 2;
        if (isPathSeparatorCode(dir.charCodeAt(2))) {
          if (len === 3) {
            ret.root = ret.dir = dir;
            return ret;
          }
          rootEnd = 3;
        }
      }
      if (rootEnd > 0) {
        ret.root = dir.slice(0, rootEnd);
      }
      len = -1;
      startPart = rootEnd;
      for (
        var end = -1, matchedSlash = true, l = dir.length - 1, preDotState = 0;
        l >= rootEnd;
        --l
      ) {
        code = dir.charCodeAt(l);
        if (isPathSeparatorCode(code)) {
          if (!matchedSlash) {
            startPart = l + 1;
            break;
          }
        } else {
          if (end === -1) {
            matchedSlash = false;
            end = l + 1;
          }
          if (code === 46) {
            if (len === -1) len = l;
            else if (preDotState !== 1) preDotState = 1;
          } else if (len !== -1) preDotState = -1;
        }
      }
      if (end !== -1) {
        if (
          len === -1 ||
          preDotState === 0 ||
          (preDotState === 1 && len === end - 1 && len === startPart + 1)
        ) {
          ret.base = ret.name = dir.slice(startPart, end);
        } else {
          ret.name = dir.slice(startPart, len);
          ret.base = dir.slice(startPart, end);
          ret.ext = dir.slice(len, end);
        }
      }
      ret.dir = startPart > 0 && startPart !== rootEnd ? dir.slice(0, startPart - 1) : ret.root;
      return ret;
    },
    sep: "\\",
    delimiter: ";",
    win32: null,
    posix: null,
  };
  posixCwd2 = (() => {
    if (platformIsWin32) {
      let backslashRegex = /\\/g;
      return () => {
        var path = cwd4().replace(backslashRegex, "/");
        return path.slice(path.indexOf("/"));
      };
    }
    return () => cwd4();
  })();
  posix3 = {
    resolve(...paths) {
      var resolvedPath = "",
        resolvedAbsolute = false;
      for (let d = paths.length - 1; d >= 0 && !resolvedAbsolute; d--) {
        let path = paths[d];
        validateStringArg(path, `paths[${d}]`);
        if (path.length !== 0) {
          resolvedPath = `${path}/${resolvedPath}`;
          resolvedAbsolute = path.charCodeAt(0) === 47;
        }
      }
      if (!resolvedAbsolute) {
        paths = posixCwd2();
        resolvedPath = `${paths}/${resolvedPath}`;
        resolvedAbsolute = paths.charCodeAt(0) === 47;
      }
      resolvedPath = normalizeString2(resolvedPath, !resolvedAbsolute, "/", isPosixPathSeparator2);
      return resolvedAbsolute ? `/${resolvedPath}` : resolvedPath.length > 0 ? resolvedPath : ".";
    },
    normalize(path) {
      validateStringArg(path, "path");
      if (path.length === 0) return ".";
      var isAbsolute = path.charCodeAt(0) === 47,
        trailingSeparator = path.charCodeAt(path.length - 1) === 47;
      path = normalizeString2(path, !isAbsolute, "/", isPosixPathSeparator2);
      if (path.length === 0) return isAbsolute ? "/" : trailingSeparator ? "./" : ".";
      if (trailingSeparator) {
        path += "/";
      }
      return isAbsolute ? `/${path}` : path;
    },
    isAbsolute(path) {
      validateStringArg(path, "path");
      return path.length > 0 && path.charCodeAt(0) === 47;
    },
    join(...paths) {
      if (paths.length === 0) return ".";
      var parts = [];
      for (let c = 0; c < paths.length; ++c) {
        let arg = paths[c];
        validateStringArg(arg, "path");
        if (arg.length > 0) {
          parts.push(arg);
        }
      }
      return parts.length === 0 ? "." : posix3.normalize(parts.join("/"));
    },
    relative(from, to) {
      validateStringArg(from, "from");
      validateStringArg(to, "to");
      if (from === to) return "";
      from = posix3.resolve(from);
      to = posix3.resolve(to);
      if (from === to) return "";
      for (
        var length = from.length,
          fromLen = length - 1,
          toLen = to.length - 1,
          minLen = fromLen < toLen ? fromLen : toLen,
          lastCommonSep = -1,
          k = 0;
        k < minLen;
        k++
      ) {
        let fromCode = from.charCodeAt(1 + k);
        if (fromCode !== to.charCodeAt(1 + k)) break;
        else if (fromCode === 47) lastCommonSep = k;
      }
      if (k === minLen)
        if (toLen > minLen) {
          if (to.charCodeAt(1 + k) === 47) return to.slice(1 + k + 1);
          if (k === 0) return to.slice(1 + k);
        } else if (fromLen > minLen) {
          if (from.charCodeAt(1 + k) === 47) lastCommonSep = k;
          else if (k === 0) lastCommonSep = 0;
        }
      fromLen = "";
      for (k = 1 + lastCommonSep + 1; k <= length; ++k)
        if (k === length || from.charCodeAt(k) === 47)
          fromLen += fromLen.length === 0 ? ".." : "/..";
      return `${fromLen}${to.slice(1 + lastCommonSep)}`;
    },
    toNamespacedPath(path) {
      return path;
    },
    dirname(path) {
      validateStringArg(path, "path");
      if (path.length === 0) return ".";
      var hasRoot = path.charCodeAt(0) === 47,
        end = -1,
        matchedSlash = true;
      for (let f = path.length - 1; f >= 1; --f)
        if (path.charCodeAt(f) === 47) {
          if (!matchedSlash) {
            end = f;
            break;
          }
        } else matchedSlash = false;
      return end === -1 ? (hasRoot ? "/" : ".") : hasRoot && end === 1 ? "//" : path.slice(0, end);
    },
    basename(path, suffix) {
      if (suffix !== undefined) {
        validateStringArg(suffix, "suffix");
      }
      validateStringArg(path, "path");
      var start = 0,
        end = -1,
        matchedSlash = true,
        g;
      if (suffix !== undefined && suffix.length > 0 && suffix.length <= path.length) {
        if (suffix === path) return "";
        let extIdx = suffix.length - 1,
          firstNonSlashEnd = -1;
        for (g = path.length - 1; g >= 0; --g) {
          let code = path.charCodeAt(g);
          if (code === 47) {
            if (!matchedSlash) {
              start = g + 1;
              break;
            }
          } else {
            if (firstNonSlashEnd === -1) {
              matchedSlash = false;
              firstNonSlashEnd = g + 1;
            }
            if (extIdx >= 0) {
              if (code === suffix.charCodeAt(extIdx)) {
                if (--extIdx === -1) end = g;
              } else {
                extIdx = -1;
                end = firstNonSlashEnd;
              }
            }
          }
        }
        if (start === end) {
          end = firstNonSlashEnd;
        } else {
          if (end === -1) {
            end = path.length;
          }
        }
        return path.slice(start, end);
      }
      for (g = path.length - 1; g >= 0; --g)
        if (path.charCodeAt(g) === 47) {
          if (!matchedSlash) {
            start = g + 1;
            break;
          }
        } else if (end === -1) {
          matchedSlash = false;
          end = g + 1;
        }
      return end === -1 ? "" : path.slice(start, end);
    },
    extname(path) {
      validateStringArg(path, "path");
      var startDot = -1,
        startPart = 0,
        end = -1,
        matchedSlash = true,
        preDotState = 0;
      for (let h = path.length - 1; h >= 0; --h) {
        let ch = path[h];
        if (ch === "/") {
          if (!matchedSlash) {
            startPart = h + 1;
            break;
          }
        } else {
          if (end === -1) {
            matchedSlash = false;
            end = h + 1;
          }
          if (ch === ".") {
            if (startDot === -1) startDot = h;
            else if (preDotState !== 1) preDotState = 1;
          } else if (startDot !== -1) preDotState = -1;
        }
      }
      return startDot === -1 ||
        end === -1 ||
        preDotState === 0 ||
        (preDotState === 1 && startDot === end - 1 && startDot === startPart + 1)
        ? ""
        : path.slice(startDot, end);
    },
    format: _format2.bind(null, "/"),
    parse(path) {
      validateStringArg(path, "path");
      var ret = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: "",
      };
      if (path.length === 0) return ret;
      var isAbsolute = path.charCodeAt(0) === 47;
      if (isAbsolute) {
        ret.root = "/";
        var start = 1;
      } else start = 0;
      for (
        var startDot = -1,
          startPart = 0,
          end = -1,
          matchedSlash = true,
          l = path.length - 1,
          preDotState = 0;
        l >= start;
        --l
      ) {
        let code = path.charCodeAt(l);
        if (code === 47) {
          if (!matchedSlash) {
            startPart = l + 1;
            break;
          }
        } else {
          if (end === -1) {
            matchedSlash = false;
            end = l + 1;
          }
          if (code === 46) {
            if (startDot === -1) startDot = l;
            else if (preDotState !== 1) preDotState = 1;
          } else if (startDot !== -1) preDotState = -1;
        }
      }
      if (end !== -1) {
        start = startPart === 0 && isAbsolute ? 1 : startPart;
        if (
          startDot === -1 ||
          preDotState === 0 ||
          (preDotState === 1 && startDot === end - 1 && startDot === startPart + 1)
        ) {
          ret.base = ret.name = path.slice(start, end);
        } else {
          ret.name = path.slice(start, startDot);
          ret.base = path.slice(start, end);
          ret.ext = path.slice(startDot, end);
        }
      }
      if (startPart > 0) {
        ret.dir = path.slice(0, startPart - 1);
      } else {
        if (isAbsolute) {
          ret.dir = "/";
        }
      }
      return ret;
    },
    sep: "/",
    delimiter: ":",
    win32: null,
    posix: null,
  };
  posix3.win32 = win323.win32 = win323;
  posix3.posix = win323.posix = posix3;
  pathNormalize2 = platformIsWin32 ? win323.normalize : posix3.normalize;
  pathResolve2 = platformIsWin32 ? win323.resolve : posix3.resolve;
  pathRelative2 = platformIsWin32 ? win323.relative : posix3.relative;
  pathDirname2 = platformIsWin32 ? win323.dirname : posix3.dirname;
  basename = platformIsWin32 ? win323.basename : posix3.basename;
  sep = platformIsWin32 ? win323.sep : posix3.sep;
  JSC$8296__now = globalThis.performance.now.bind(globalThis.performance);
  StopWatch = class {
    constructor() {
      this.JSC$8296__now = JSC$8296__now;
      this.JSC$8296__startTime = this.JSC$8296__now();
      this.JSC$8296__stopTime = -1;
    }
    stop() {
      this.JSC$8296__stopTime = this.JSC$8296__now();
    }
    reset() {
      this.JSC$8296__startTime = this.JSC$8296__now();
      this.JSC$8296__stopTime = -1;
    }
  };
  (function (vsCodeEvent) {
    function addLeakageTrace() {}
    function once(event) {
      return (listener, thisArgs = null, disposables) => {
        var didFire = false,
          result = undefined;
        result = event(
          (value) => {
            if (!didFire) {
              if (result) result.dispose();
              else didFire = true;
              return listener.call(thisArgs, value);
            }
          },
          null,
          disposables
        );
        if (didFire) {
          result.dispose();
        }
        return result;
      };
    }
    function map(event, mapFn, disposables) {
      return createEvent(
        (listener, thisArgs = null, subDisposables) =>
          event((value) => listener.call(thisArgs, mapFn(value)), null, subDisposables),
        disposables
      );
    }
    function filter(event, predicate, disposables) {
      return createEvent(
        (listener, thisArgs = null, subDisposables) =>
          event(
            (value) => predicate(value) && listener.call(thisArgs, value),
            null,
            subDisposables
          ),
        disposables
      );
    }
    function createEvent(subscribe, disposables) {
      var subscription,
        options = {
          onWillAddFirstListener() {
            subscription = subscribe(emitter.fire, emitter);
          },
          onDidRemoveLastListener() {
            subscription?.dispose();
          },
        };
      if (!disposables) {
        addLeakageTrace(options);
      }
      var emitter = new Emitter(options);
      disposables?.add(emitter);
      return emitter.event;
    }
    function addDisposable(disposable, disposables) {
      if (disposables instanceof Array) {
        disposables.push(disposable);
      } else {
        if (disposables) {
          disposables.add(disposable);
        }
      }
      return disposable;
    }
    function debounce(
      event,
      merge,
      delay = 100,
      leading = false,
      flushOnListenerRemove = false,
      leakWarningThreshold,
      disposables
    ) {
      var subscription,
        output = undefined,
        handle = undefined,
        counter = 0,
        flush;
      leakWarningThreshold = {
        leakWarningThreshold: leakWarningThreshold,
        onWillAddFirstListener() {
          subscription = event((input) => {
            counter++;
            output = merge(output, input);
            if (leading && !handle) {
              emitter.fire(output);
              output = undefined;
            }
            flush = () => {
              var pending = output;
              handle = output = undefined;
              if (!leading || counter > 1) {
                emitter.fire(pending);
              }
              counter = 0;
            };
            if (typeof delay === "number") {
              if (handle) {
                clearTimeout(handle);
              }
              handle = setTimeout(flush, delay);
            } else {
              if (handle === undefined) {
                handle = null;
                queueMicrotask(flush);
              }
            }
          });
        },
        onWillRemoveListener() {
          if (flushOnListenerRemove && counter > 0) {
            flush?.();
          }
        },
        onDidRemoveLastListener() {
          flush = undefined;
          subscription.dispose();
        },
      };
      if (!disposables) {
        addLeakageTrace(leakWarningThreshold);
      }
      var emitter = new Emitter(leakWarningThreshold);
      disposables?.add(emitter);
      return emitter.event;
    }
    vsCodeEvent.None = () => DisposableNone2;
    vsCodeEvent.defer = function (event, disposables) {
      return debounce(event, () => {}, 0, undefined, true, undefined, disposables);
    };
    vsCodeEvent.once = once;
    vsCodeEvent.onceIf = function (event, predicate) {
      return vsCodeEvent.once(vsCodeEvent.filter(event, predicate));
    };
    vsCodeEvent.map = map;
    vsCodeEvent.forEach = function (event, each, disposables) {
      return createEvent(
        (listener, thisArgs = null, subDisposables) =>
          event(
            (value) => {
              each(value);
              listener.call(thisArgs, value);
            },
            null,
            subDisposables
          ),
        disposables
      );
    };
    vsCodeEvent.filter = filter;
    vsCodeEvent.signal = function (event) {
      return event;
    };
    vsCodeEvent.any = function (...events) {
      return (listener, thisArgs = null, disposables) => {
        var disposable = combinedDisposable(
          ...events.map((item) => item((value) => listener.call(thisArgs, value)))
        );
        return addDisposable(disposable, disposables);
      };
    };
    vsCodeEvent.reduce = function (event, reducer, initial, disposables) {
      var acc = initial;
      return map(event, (item) => (acc = reducer(acc, item)), disposables);
    };
    vsCodeEvent.debounce = debounce;
    vsCodeEvent.accumulate = function (event, delay = 0, disposables) {
      return vsCodeEvent.debounce(
        event,
        (acc, item) => {
          if (!acc) return [item];
          acc.push(item);
          return acc;
        },
        delay,
        undefined,
        true,
        undefined,
        disposables
      );
    };
    vsCodeEvent.latch = function (
      event,
      equals = (first, second) => first === second,
      disposables
    ) {
      var isFirst = true,
        lastValue;
      return filter(
        event,
        (value) => {
          var changed = isFirst || !equals(value, lastValue);
          isFirst = false;
          lastValue = value;
          return changed;
        },
        disposables
      );
    };
    vsCodeEvent.split = function (event, predicate, disposables) {
      return [
        vsCodeEvent.filter(event, predicate, disposables),
        vsCodeEvent.filter(event, (value) => !predicate(value), disposables),
      ];
    };
    vsCodeEvent.buffer = function (
      event,
      flushAfterTimeout = false,
      initialBuffer = [],
      disposables
    ) {
      var buffer = initialBuffer.slice(),
        subscription = event((value) => {
          if (buffer) {
            buffer.push(value);
          } else {
            emitter.fire(value);
          }
        });
      if (disposables) {
        disposables.add(subscription);
      }
      var flush = () => {
          buffer?.forEach((item) => emitter.fire(item));
          buffer = null;
        },
        emitter = new Emitter({
          onWillAddFirstListener() {
            if (!subscription) {
              subscription = event((value) => emitter.fire(value));
              if (disposables) {
                disposables.add(subscription);
              }
            }
          },
          onDidAddFirstListener() {
            if (buffer) {
              if (flushAfterTimeout) {
                setTimeout(flush);
              } else {
                flush();
              }
            }
          },
          onDidRemoveLastListener() {
            if (subscription) {
              subscription.dispose();
            }
            subscription = null;
          },
        });
      if (disposables) {
        disposables.add(emitter);
      }
      return emitter.event;
    };
    vsCodeEvent.chain = function (event, buildChain) {
      return (listener, thisArgs, disposables) => {
        var chain = buildChain(new ChainableEvent());
        return event(
          function (value) {
            value = chain.evaluate(value);
            if (value !== haltChainable) {
              listener.call(thisArgs, value);
            }
          },
          undefined,
          disposables
        );
      };
    };
    var haltChainable = Symbol("HaltChainable");
    class ChainableEvent {
      constructor() {
        this.steps = [];
      }
      map(fn) {
        this.steps.push(fn);
        return this;
      }
      forEach(fn) {
        this.steps.push((value) => {
          fn(value);
          return value;
        });
        return this;
      }
      filter(fn) {
        this.steps.push((value) => (fn(value) ? value : haltChainable));
        return this;
      }
      reduce(reducer, initial) {
        var acc = initial;
        this.steps.push((value) => (acc = reducer(acc, value)));
        return this;
      }
      latch(equals = (first, second) => first === second) {
        var isFirst = true,
          lastValue;
        this.steps.push((value) => {
          var changed = isFirst || !equals(value, lastValue);
          isFirst = false;
          lastValue = value;
          return changed ? value : haltChainable;
        });
        return this;
      }
      evaluate(value) {
        for (let step of this.steps) {
          value = step(value);
          if (value === haltChainable) break;
        }
        return value;
      }
    }
    vsCodeEvent.IChainableSythensis = function () {};
    vsCodeEvent.NodeEventEmitter = function () {};
    vsCodeEvent.fromNodeEventEmitter = function (eventEmitter, eventName, mapArgs = (arg) => arg) {
      var handler = (...args) => emitter.fire(mapArgs(...args)),
        emitter = new Emitter({
          onWillAddFirstListener: () => eventEmitter.on(eventName, handler),
          onDidRemoveLastListener: () => eventEmitter.removeListener(eventName, handler),
        });
      return emitter.event;
    };
    vsCodeEvent.DOMEventEmitter = function () {};
    vsCodeEvent.fromDOMEventEmitter = function (target, eventName, mapArgs = (arg) => arg) {
      var handler = (...args) => emitter.fire(mapArgs(...args)),
        emitter = new Emitter({
          onWillAddFirstListener: () => target.addEventListener(eventName, handler),
          onDidRemoveLastListener: () => target.removeEventListener(eventName, handler),
        });
      return emitter.event;
    };
    vsCodeEvent.toPromise = function (event) {
      var cancel,
        disposable,
        promise = new Promise((resolve) => {
          disposable = once(event)(resolve);
          addToDisposables(disposable);
          cancel = () => {
            disposable.dispose();
          };
        });
      promise.cancel = cancel;
      return promise;
    };
    vsCodeEvent.forward = function (from, to) {
      return from((value) => to.fire(value));
    };
    vsCodeEvent.runAndSubscribe = function (event, handler) {
      handler(undefined);
      return event((value) => handler(value));
    };
    class ObservableEmitter {
      constructor(_observable, disposables) {
        this._observable = _observable;
        this._counter = 0;
        this._hasChanged = false;
        var options = {
          onWillAddFirstListener: () => {
            _observable.addObserver(this);
            this._observable.reportChanges();
          },
          onDidRemoveLastListener: () => {
            _observable.removeObserver(this);
          },
        };
        if (!disposables) {
          addLeakageTrace(options);
        }
        this.emitter = new Emitter(options);
        if (disposables) {
          disposables.add(this.emitter);
        }
      }
      beginUpdate() {
        this._counter++;
      }
      handlePossibleChange() {}
      handleChange() {
        this._hasChanged = true;
      }
      endUpdate() {
        this._counter--;
        if (this._counter === 0) {
          this._observable.reportChanges();
          if (this._hasChanged) {
            this._hasChanged = false;
            this.emitter.fire(this._observable.get());
          }
        }
      }
    }
    vsCodeEvent.fromObservable = function (observable, disposables) {
      return new ObservableEmitter(observable, disposables).emitter.event;
    };
    vsCodeEvent.fromObservableLight = function (observable) {
      return (listener, thisArgs, disposables) => {
        var counter = 0,
          hasChanged = false,
          observer = {
            beginUpdate() {
              counter++;
            },
            endUpdate() {
              counter--;
              if (counter === 0) {
                observable.reportChanges();
                if (hasChanged) {
                  hasChanged = false;
                  listener.call(thisArgs);
                }
              }
            },
            handlePossibleChange() {},
            handleChange() {
              hasChanged = true;
            },
          };
        observable.addObserver(observer);
        observable.reportChanges();
        var disposable = {
          dispose() {
            observable.removeObserver(observer);
          },
        };
        addToDisposables(disposable, disposables);
        return disposable;
      };
    };
  })((VsCodeEvent ||= {}));
  EventProfiling = class {
    constructor(name) {
      this.JSC$8317_durations = [];
      this.name = `${name}_${eventProfilingIdPool++}`;
      allEventProfilers.add(this);
    }
    start() {
      this.JSC$8317__stopWatch = new StopWatch();
    }
    stop() {
      if (this.JSC$8317__stopWatch) {
        var stopWatch = this.JSC$8317__stopWatch;
        stopWatch =
          stopWatch.JSC$8296__stopTime !== -1
            ? stopWatch.JSC$8296__stopTime - stopWatch.JSC$8296__startTime
            : stopWatch.JSC$8296__now() - stopWatch.JSC$8296__startTime;
        this.JSC$8317_durations.push(stopWatch);
        this.JSC$8317__stopWatch = undefined;
      }
    }
  };
  allEventProfilers = new Set();
  eventProfilingIdPool = 0;
  LeakageMonitor = class LeakageMonitor {
    constructor(JSC$8321__errorHandler, threshold) {
      var name = (leakageMonitorIdPool++).toString(16).padStart(3, "0");
      this.JSC$8321__errorHandler = JSC$8321__errorHandler;
      this.threshold = threshold;
      this.name = name;
      this.JSC$8321__warnCountdown = 0;
    }
    dispose() {
      this.JSC$8321__stacks?.clear();
    }
    check(stacktrace, listenerCount) {
      var threshold = this.threshold;
      if (!(threshold <= 0 || listenerCount < threshold)) {
        if (!this.JSC$8321__stacks) {
          this.JSC$8321__stacks = new Map();
        }
        var count = this.JSC$8321__stacks.get(stacktrace.value) || 0;
        this.JSC$8321__stacks.set(stacktrace.value, count + 1);
        --this.JSC$8321__warnCountdown;
        if (this.JSC$8321__warnCountdown <= 0) {
          this.JSC$8321__warnCountdown = threshold * 0.5;
          let [stack, frequency] = getMostFrequentStack(this);
          listenerCount = `[${this.name}] potential listener LEAK detected, having ${listenerCount} listeners already. MOST frequent listener (${frequency}):`;
          console.warn(listenerCount);
          console.warn(stack);
          this.JSC$8321__errorHandler(new ListenerLeakError(listenerCount, stack));
        }
        return () => {
          var currentCount = this.JSC$8321__stacks.get(stacktrace.value) || 0;
          this.JSC$8321__stacks.set(stacktrace.value, currentCount - 1);
        };
      }
    }
  };
  leakageMonitorIdPool = 1;
  Stacktrace = class Stacktrace {
    constructor() {
      this.value = Error().stack ?? "";
    }
    print() {
      console.warn(this.value.split("\n").slice(2).join("\n"));
    }
  };
  ListenerLeakError = class extends Error {
    constructor(message, stack) {
      super(message);
      this.name = "ListenerLeakError";
      this.stack = stack;
    }
  };
  ListenerRefusalError = class extends Error {
    constructor(message, stack) {
      super(message);
      this.name = "ListenerRefusalError";
      this.stack = stack;
    }
  };
  uniqueContainerIdPool = 0;
  UniqueContainer = class UniqueContainer {
    constructor(value) {
      this.value = value;
      this.id = uniqueContainerIdPool++;
    }
  };
  Emitter = class {
    constructor(JSC$8336__options) {
      this._size = 0;
      this.JSC$8336__options = JSC$8336__options;
      this.JSC$8336__leakageMon = this.JSC$8336__options?.leakWarningThreshold
        ? new LeakageMonitor(
            JSC$8336__options?.onListenerError ?? onUnexpectedError,
            this.JSC$8336__options?.leakWarningThreshold ?? -1
          )
        : undefined;
      this.JSC$8336__perfMon = this.JSC$8336__options?._profName
        ? new EventProfiling(this.JSC$8336__options._profName)
        : undefined;
      this.JSC$8336__deliveryQueue = this.JSC$8336__options?.deliveryQueue;
    }
    dispose() {
      if (!this.JSC$8336__disposed) {
        this.JSC$8336__disposed = true;
        if (this.JSC$8336__deliveryQueue?.current === this) {
          this.JSC$8336__deliveryQueue.reset();
        }
        if (this._listeners) {
          this._listeners = undefined;
          this._size = 0;
        }
        this.JSC$8336__options?.onDidRemoveLastListener?.();
        this.JSC$8336__leakageMon?.dispose();
      }
    }
    get event() {
      this.JSC$8336__event ??
        (this.JSC$8336__event = (listener, thisArgs, disposables) => {
          if (this.JSC$8336__leakageMon && this._size > this.JSC$8336__leakageMon.threshold ** 2) {
            disposables = `[${this.JSC$8336__leakageMon.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${this.JSC$8336__leakageMon.threshold})`;
            console.warn(disposables);
            listener = getMostFrequentStack(this.JSC$8336__leakageMon) ?? ["UNKNOWN stack", -1];
            (this.JSC$8336__options?.onListenerError || onUnexpectedError)(
              new ListenerRefusalError(
                `${disposables}. HINT: Stack shows most frequent listener (${listener[1]}-times)`,
                listener[0]
              )
            );
            return DisposableNone2;
          }
          if (this.JSC$8336__disposed) return DisposableNone2;
          if (thisArgs) {
            listener = listener.bind(thisArgs);
          }
          var _listeners2 = new UniqueContainer(listener);
          if (
            this.JSC$8336__leakageMon &&
            this._size >= Math.ceil(this.JSC$8336__leakageMon.threshold * 0.2)
          ) {
            _listeners2.stack = new Stacktrace();
            var removeMonitor = this.JSC$8336__leakageMon.check(_listeners2.stack, this._size + 1);
          }
          if (this._listeners) {
            if (this._listeners instanceof UniqueContainer) {
              this.JSC$8336__deliveryQueue ??
                (this.JSC$8336__deliveryQueue = new EventDeliveryQueue());
              this._listeners = [this._listeners, _listeners2];
            } else {
              this._listeners.push(_listeners2);
            }
          } else {
            this.JSC$8336__options?.onWillAddFirstListener?.(this);
            this._listeners = _listeners2;
            this.JSC$8336__options?.onDidAddFirstListener?.(this);
          }
          this.JSC$8336__options?.onDidAddListener?.(this);
          this._size++;
          listener = new FunctionDisposable(() => {
            removeMonitor?.();
            this.JSC$8336__options?.onWillRemoveListener?.(this);
            if (this._listeners)
              if (this._size === 1) {
                this._listeners = undefined;
                this.JSC$8336__options?.onDidRemoveLastListener?.(this);
                this._size = 0;
              } else {
                var _listeners = this._listeners,
                  index = _listeners.indexOf(_listeners2);
                if (index === -1) {
                  console.log("disposed?", this.JSC$8336__disposed);
                  console.log("size?", this._size);
                  console.log("arr?", JSON.stringify(this._listeners));
                  throw Error("Attempted to dispose unknown listener");
                }
                this._size--;
                _listeners[index] = undefined;
                index = this.JSC$8336__deliveryQueue.current === this;
                if (this._size * 2 <= _listeners.length) {
                  let length = 0;
                  for (let l = 0; l < _listeners.length; l++) {
                    if (_listeners[l]) _listeners[length++] = _listeners[l];
                    else if (index && length < this.JSC$8336__deliveryQueue.end) {
                      this.JSC$8336__deliveryQueue.end--;
                      if (length < this.JSC$8336__deliveryQueue.i) this.JSC$8336__deliveryQueue.i--;
                    }
                  }
                  _listeners.length = length;
                }
              }
          });
          addToDisposables(listener, disposables);
          return listener;
        });
      return this.JSC$8336__event;
    }
    fire(event) {
      if (this.JSC$8336__deliveryQueue?.current) {
        _deliverQueue(this, this.JSC$8336__deliveryQueue);
        this.JSC$8336__perfMon?.stop();
      }
      this.JSC$8336__perfMon?.start(this._size);
      if (this._listeners)
        if (this._listeners instanceof UniqueContainer) _deliver(this, this._listeners, event);
        else {
          let JSC$8336__deliveryQueue = this.JSC$8336__deliveryQueue;
          JSC$8336__deliveryQueue.enqueue(this, event, this._listeners.length);
          _deliverQueue(this, JSC$8336__deliveryQueue);
        }
      this.JSC$8336__perfMon?.stop();
    }
  };
  EventDeliveryQueue = class EventDeliveryQueue {
    constructor() {
      this.i = -1;
      this.end = 0;
    }
    enqueue(current, value, end) {
      this.i = 0;
      this.end = end;
      this.current = current;
      this.value = value;
    }
    reset() {
      this.i = this.end;
      this.value = this.current = undefined;
    }
  };
  onCancellationRequested = Object.freeze(function (listener, thisArgs) {
    var timer = setTimeout(listener.bind(thisArgs), 0);
    return {
      dispose() {
        clearTimeout(timer);
      },
    };
  });
  (function (cancellationToken) {
    cancellationToken.isCancellationToken = function (value) {
      return value === cancellationToken.None ||
        value === cancellationToken.Cancelled ||
        value instanceof MutableToken
        ? true
        : value && typeof value === "object"
          ? typeof value.isCancellationRequested === "boolean" &&
            typeof value.onCancellationRequested === "function"
          : false;
    };
    cancellationToken.None = Object.freeze({
      isCancellationRequested: false,
      onCancellationRequested: VsCodeEvent.None,
    });
    cancellationToken.Cancelled = Object.freeze({
      isCancellationRequested: true,
      onCancellationRequested: onCancellationRequested,
    });
  })((CancellationToken ||= {}));
  MutableToken = class MutableToken {
    constructor() {
      this._isCancelled = false;
      this._emitter = null;
    }
    cancel() {
      if (!this._isCancelled) {
        this._isCancelled = true;
        if (this._emitter) {
          this._emitter.fire(undefined);
          this.dispose();
        }
      }
    }
    get isCancellationRequested() {
      return this._isCancelled;
    }
    get onCancellationRequested() {
      if (this._isCancelled) return onCancellationRequested;
      if (!this._emitter) {
        this._emitter = new Emitter();
      }
      return this._emitter.event;
    }
    dispose() {
      if (this._emitter) {
        this._emitter.dispose();
        this._emitter = null;
      }
    }
  };
  CancellationTokenSource = class {
    constructor() {
      this._parentListener = this.JSC$8346__token = undefined;
    }
    get token() {
      if (!this.JSC$8346__token) {
        this.JSC$8346__token = new MutableToken();
      }
      return this.JSC$8346__token;
    }
    cancel() {
      if (this.JSC$8346__token) {
        if (this.JSC$8346__token instanceof MutableToken) {
          this.JSC$8346__token.cancel();
        }
      } else {
        this.JSC$8346__token = CancellationToken.Cancelled;
      }
    }
    dispose(cancel = false) {
      if (cancel) {
        this.cancel();
      }
      if (this.JSC$8346__token) {
        if (this.JSC$8346__token instanceof MutableToken) {
          this.JSC$8346__token.dispose();
        }
      } else {
        this.JSC$8346__token = CancellationToken.None;
      }
    }
  };
  CodePointIterator = class {
    get offset() {
      return this._offset;
    }
    constructor(_str) {
      this._str = _str;
      this._len = _str.length;
      this._offset = 0;
    }
    eol() {
      return this._offset >= this._len;
    }
  };
  GraphemeIterator = class {
    get offset() {
      return this.JSC$8360__iterator.offset;
    }
    constructor(text) {
      this.JSC$8360__iterator = new CodePointIterator(text);
    }
    eol() {
      return this.JSC$8360__iterator.eol();
    }
  };
  [
    /(?:\x1b\[|\x9b)[=?>!]?[\d;:]*["$#'* ]?[a-zA-Z@^`{}|~]/.source,
    /(?:\x1b\]|\x9d).*?(?:\x1b\\|\x07|\x9c)/.source,
    /\x1b(?:[ #%\(\)\*\+\-\.\/]?[a-zA-Z0-9\|}~@])/.source,
  ].join("|");
  GRAPHEME_BREAK_OTHER = 0;
  GRAPHEME_BREAK_PREPEND = 1;
  GRAPHEME_BREAK_CONTROL = 4;
  GRAPHEME_BREAK_EXTEND = 5;
  GRAPHEME_BREAK_REGIONAL_INDICATOR = 6;
  GRAPHEME_BREAK_SPACING_MARK = 7;
  GRAPHEME_BREAK_EXTENDED_PICTOGRAPHIC = 14;
  GraphemeBreakTree = class GraphemeBreakTreeImpl {
    constructor() {
      this._data = JSON.parse(
        "[0,0,0,51229,51255,12,44061,44087,12,127462,127487,6,7083,7085,5,47645,47671,12,54813,54839,12,128678,128678,14,3270,3270,5,9919,9923,14,45853,45879,12,49437,49463,12,53021,53047,12,71216,71218,7,128398,128399,14,129360,129374,14,2519,2519,5,4448,4519,9,9742,9742,14,12336,12336,14,44957,44983,12,46749,46775,12,48541,48567,12,50333,50359,12,52125,52151,12,53917,53943,12,69888,69890,5,73018,73018,5,127990,127990,14,128558,128559,14,128759,128760,14,129653,129655,14,2027,2035,5,2891,2892,7,3761,3761,5,6683,6683,5,8293,8293,4,9825,9826,14,9999,9999,14,43452,43453,5,44509,44535,12,45405,45431,12,46301,46327,12,47197,47223,12,48093,48119,12,48989,49015,12,49885,49911,12,50781,50807,12,51677,51703,12,52573,52599,12,53469,53495,12,54365,54391,12,65279,65279,4,70471,70472,7,72145,72147,7,119173,119179,5,127799,127818,14,128240,128244,14,128512,128512,14,128652,128652,14,128721,128722,14,129292,129292,14,129445,129450,14,129734,129743,14,1476,1477,5,2366,2368,7,2750,2752,7,3076,3076,5,3415,3415,5,4141,4144,5,6109,6109,5,6964,6964,5,7394,7400,5,9197,9198,14,9770,9770,14,9877,9877,14,9968,9969,14,10084,10084,14,43052,43052,5,43713,43713,5,44285,44311,12,44733,44759,12,45181,45207,12,45629,45655,12,46077,46103,12,46525,46551,12,46973,46999,12,47421,47447,12,47869,47895,12,48317,48343,12,48765,48791,12,49213,49239,12,49661,49687,12,50109,50135,12,50557,50583,12,51005,51031,12,51453,51479,12,51901,51927,12,52349,52375,12,52797,52823,12,53245,53271,12,53693,53719,12,54141,54167,12,54589,54615,12,55037,55063,12,69506,69509,5,70191,70193,5,70841,70841,7,71463,71467,5,72330,72342,5,94031,94031,5,123628,123631,5,127763,127765,14,127941,127941,14,128043,128062,14,128302,128317,14,128465,128467,14,128539,128539,14,128640,128640,14,128662,128662,14,128703,128703,14,128745,128745,14,129004,129007,14,129329,129330,14,129402,129402,14,129483,129483,14,129686,129704,14,130048,131069,14,173,173,4,1757,1757,1,2200,2207,5,2434,2435,7,2631,2632,5,2817,2817,5,3008,3008,5,3201,3201,5,3387,3388,5,3542,3542,5,3902,3903,7,4190,4192,5,6002,6003,5,6439,6440,5,6765,6770,7,7019,7027,5,7154,7155,7,8205,8205,13,8505,8505,14,9654,9654,14,9757,9757,14,9792,9792,14,9852,9853,14,9890,9894,14,9937,9937,14,9981,9981,14,10035,10036,14,11035,11036,14,42654,42655,5,43346,43347,7,43587,43587,5,44006,44007,7,44173,44199,12,44397,44423,12,44621,44647,12,44845,44871,12,45069,45095,12,45293,45319,12,45517,45543,12,45741,45767,12,45965,45991,12,46189,46215,12,46413,46439,12,46637,46663,12,46861,46887,12,47085,47111,12,47309,47335,12,47533,47559,12,47757,47783,12,47981,48007,12,48205,48231,12,48429,48455,12,48653,48679,12,48877,48903,12,49101,49127,12,49325,49351,12,49549,49575,12,49773,49799,12,49997,50023,12,50221,50247,12,50445,50471,12,50669,50695,12,50893,50919,12,51117,51143,12,51341,51367,12,51565,51591,12,51789,51815,12,52013,52039,12,52237,52263,12,52461,52487,12,52685,52711,12,52909,52935,12,53133,53159,12,53357,53383,12,53581,53607,12,53805,53831,12,54029,54055,12,54253,54279,12,54477,54503,12,54701,54727,12,54925,54951,12,55149,55175,12,68101,68102,5,69762,69762,7,70067,70069,7,70371,70378,5,70720,70721,7,71087,71087,5,71341,71341,5,71995,71996,5,72249,72249,7,72850,72871,5,73109,73109,5,118576,118598,5,121505,121519,5,127245,127247,14,127568,127569,14,127777,127777,14,127872,127891,14,127956,127967,14,128015,128016,14,128110,128172,14,128259,128259,14,128367,128368,14,128424,128424,14,128488,128488,14,128530,128532,14,128550,128551,14,128566,128566,14,128647,128647,14,128656,128656,14,128667,128673,14,128691,128693,14,128715,128715,14,128728,128732,14,128752,128752,14,128765,128767,14,129096,129103,14,129311,129311,14,129344,129349,14,129394,129394,14,129413,129425,14,129466,129471,14,129511,129535,14,129664,129666,14,129719,129722,14,129760,129767,14,917536,917631,5,13,13,2,1160,1161,5,1564,1564,4,1807,1807,1,2085,2087,5,2307,2307,7,2382,2383,7,2497,2500,5,2563,2563,7,2677,2677,5,2763,2764,7,2879,2879,5,2914,2915,5,3021,3021,5,3142,3144,5,3263,3263,5,3285,3286,5,3398,3400,7,3530,3530,5,3633,3633,5,3864,3865,5,3974,3975,5,4155,4156,7,4229,4230,5,5909,5909,7,6078,6085,7,6277,6278,5,6451,6456,7,6744,6750,5,6846,6846,5,6972,6972,5,7074,7077,5,7146,7148,7,7222,7223,5,7416,7417,5,8234,8238,4,8417,8417,5,9000,9000,14,9203,9203,14,9730,9731,14,9748,9749,14,9762,9763,14,9776,9783,14,9800,9811,14,9831,9831,14,9872,9873,14,9882,9882,14,9900,9903,14,9929,9933,14,9941,9960,14,9974,9974,14,9989,9989,14,10006,10006,14,10062,10062,14,10160,10160,14,11647,11647,5,12953,12953,14,43019,43019,5,43232,43249,5,43443,43443,5,43567,43568,7,43696,43696,5,43765,43765,7,44013,44013,5,44117,44143,12,44229,44255,12,44341,44367,12,44453,44479,12,44565,44591,12,44677,44703,12,44789,44815,12,44901,44927,12,45013,45039,12,45125,45151,12,45237,45263,12,45349,45375,12,45461,45487,12,45573,45599,12,45685,45711,12,45797,45823,12,45909,45935,12,46021,46047,12,46133,46159,12,46245,46271,12,46357,46383,12,46469,46495,12,46581,46607,12,46693,46719,12,46805,46831,12,46917,46943,12,47029,47055,12,47141,47167,12,47253,47279,12,47365,47391,12,47477,47503,12,47589,47615,12,47701,47727,12,47813,47839,12,47925,47951,12,48037,48063,12,48149,48175,12,48261,48287,12,48373,48399,12,48485,48511,12,48597,48623,12,48709,48735,12,48821,48847,12,48933,48959,12,49045,49071,12,49157,49183,12,49269,49295,12,49381,49407,12,49493,49519,12,49605,49631,12,49717,49743,12,49829,49855,12,49941,49967,12,50053,50079,12,50165,50191,12,50277,50303,12,50389,50415,12,50501,50527,12,50613,50639,12,50725,50751,12,50837,50863,12,50949,50975,12,51061,51087,12,51173,51199,12,51285,51311,12,51397,51423,12,51509,51535,12,51621,51647,12,51733,51759,12,51845,51871,12,51957,51983,12,52069,52095,12,52181,52207,12,52293,52319,12,52405,52431,12,52517,52543,12,52629,52655,12,52741,52767,12,52853,52879,12,52965,52991,12,53077,53103,12,53189,53215,12,53301,53327,12,53413,53439,12,53525,53551,12,53637,53663,12,53749,53775,12,53861,53887,12,53973,53999,12,54085,54111,12,54197,54223,12,54309,54335,12,54421,54447,12,54533,54559,12,54645,54671,12,54757,54783,12,54869,54895,12,54981,55007,12,55093,55119,12,55243,55291,10,66045,66045,5,68325,68326,5,69688,69702,5,69817,69818,5,69957,69958,7,70089,70092,5,70198,70199,5,70462,70462,5,70502,70508,5,70750,70750,5,70846,70846,7,71100,71101,5,71230,71230,7,71351,71351,5,71737,71738,5,72000,72000,7,72160,72160,5,72273,72278,5,72752,72758,5,72882,72883,5,73031,73031,5,73461,73462,7,94192,94193,7,119149,119149,7,121403,121452,5,122915,122916,5,126980,126980,14,127358,127359,14,127535,127535,14,127759,127759,14,127771,127771,14,127792,127793,14,127825,127867,14,127897,127899,14,127945,127945,14,127985,127986,14,128000,128007,14,128021,128021,14,128066,128100,14,128184,128235,14,128249,128252,14,128266,128276,14,128335,128335,14,128379,128390,14,128407,128419,14,128444,128444,14,128481,128481,14,128499,128499,14,128526,128526,14,128536,128536,14,128543,128543,14,128556,128556,14,128564,128564,14,128577,128580,14,128643,128645,14,128649,128649,14,128654,128654,14,128660,128660,14,128664,128664,14,128675,128675,14,128686,128689,14,128695,128696,14,128705,128709,14,128717,128719,14,128725,128725,14,128736,128741,14,128747,128748,14,128755,128755,14,128762,128762,14,128981,128991,14,129009,129023,14,129160,129167,14,129296,129304,14,129320,129327,14,129340,129342,14,129356,129356,14,129388,129392,14,129399,129400,14,129404,129407,14,129432,129442,14,129454,129455,14,129473,129474,14,129485,129487,14,129648,129651,14,129659,129660,14,129671,129679,14,129709,129711,14,129728,129730,14,129751,129753,14,129776,129782,14,917505,917505,4,917760,917999,5,10,10,3,127,159,4,768,879,5,1471,1471,5,1536,1541,1,1648,1648,5,1767,1768,5,1840,1866,5,2070,2073,5,2137,2139,5,2274,2274,1,2363,2363,7,2377,2380,7,2402,2403,5,2494,2494,5,2507,2508,7,2558,2558,5,2622,2624,7,2641,2641,5,2691,2691,7,2759,2760,5,2786,2787,5,2876,2876,5,2881,2884,5,2901,2902,5,3006,3006,5,3014,3016,7,3072,3072,5,3134,3136,5,3157,3158,5,3260,3260,5,3266,3266,5,3274,3275,7,3328,3329,5,3391,3392,7,3405,3405,5,3457,3457,5,3536,3537,7,3551,3551,5,3636,3642,5,3764,3772,5,3895,3895,5,3967,3967,7,3993,4028,5,4146,4151,5,4182,4183,7,4226,4226,5,4253,4253,5,4957,4959,5,5940,5940,7,6070,6070,7,6087,6088,7,6158,6158,4,6432,6434,5,6448,6449,7,6679,6680,5,6742,6742,5,6754,6754,5,6783,6783,5,6912,6915,5,6966,6970,5,6978,6978,5,7042,7042,7,7080,7081,5,7143,7143,7,7150,7150,7,7212,7219,5,7380,7392,5,7412,7412,5,8203,8203,4,8232,8232,4,8265,8265,14,8400,8412,5,8421,8432,5,8617,8618,14,9167,9167,14,9200,9200,14,9410,9410,14,9723,9726,14,9733,9733,14,9745,9745,14,9752,9752,14,9760,9760,14,9766,9766,14,9774,9774,14,9786,9786,14,9794,9794,14,9823,9823,14,9828,9828,14,9833,9850,14,9855,9855,14,9875,9875,14,9880,9880,14,9885,9887,14,9896,9897,14,9906,9916,14,9926,9927,14,9935,9935,14,9939,9939,14,9962,9962,14,9972,9972,14,9978,9978,14,9986,9986,14,9997,9997,14,10002,10002,14,10017,10017,14,10055,10055,14,10071,10071,14,10133,10135,14,10548,10549,14,11093,11093,14,12330,12333,5,12441,12442,5,42608,42610,5,43010,43010,5,43045,43046,5,43188,43203,7,43302,43309,5,43392,43394,5,43446,43449,5,43493,43493,5,43571,43572,7,43597,43597,7,43703,43704,5,43756,43757,5,44003,44004,7,44009,44010,7,44033,44059,12,44089,44115,12,44145,44171,12,44201,44227,12,44257,44283,12,44313,44339,12,44369,44395,12,44425,44451,12,44481,44507,12,44537,44563,12,44593,44619,12,44649,44675,12,44705,44731,12,44761,44787,12,44817,44843,12,44873,44899,12,44929,44955,12,44985,45011,12,45041,45067,12,45097,45123,12,45153,45179,12,45209,45235,12,45265,45291,12,45321,45347,12,45377,45403,12,45433,45459,12,45489,45515,12,45545,45571,12,45601,45627,12,45657,45683,12,45713,45739,12,45769,45795,12,45825,45851,12,45881,45907,12,45937,45963,12,45993,46019,12,46049,46075,12,46105,46131,12,46161,46187,12,46217,46243,12,46273,46299,12,46329,46355,12,46385,46411,12,46441,46467,12,46497,46523,12,46553,46579,12,46609,46635,12,46665,46691,12,46721,46747,12,46777,46803,12,46833,46859,12,46889,46915,12,46945,46971,12,47001,47027,12,47057,47083,12,47113,47139,12,47169,47195,12,47225,47251,12,47281,47307,12,47337,47363,12,47393,47419,12,47449,47475,12,47505,47531,12,47561,47587,12,47617,47643,12,47673,47699,12,47729,47755,12,47785,47811,12,47841,47867,12,47897,47923,12,47953,47979,12,48009,48035,12,48065,48091,12,48121,48147,12,48177,48203,12,48233,48259,12,48289,48315,12,48345,48371,12,48401,48427,12,48457,48483,12,48513,48539,12,48569,48595,12,48625,48651,12,48681,48707,12,48737,48763,12,48793,48819,12,48849,48875,12,48905,48931,12,48961,48987,12,49017,49043,12,49073,49099,12,49129,49155,12,49185,49211,12,49241,49267,12,49297,49323,12,49353,49379,12,49409,49435,12,49465,49491,12,49521,49547,12,49577,49603,12,49633,49659,12,49689,49715,12,49745,49771,12,49801,49827,12,49857,49883,12,49913,49939,12,49969,49995,12,50025,50051,12,50081,50107,12,50137,50163,12,50193,50219,12,50249,50275,12,50305,50331,12,50361,50387,12,50417,50443,12,50473,50499,12,50529,50555,12,50585,50611,12,50641,50667,12,50697,50723,12,50753,50779,12,50809,50835,12,50865,50891,12,50921,50947,12,50977,51003,12,51033,51059,12,51089,51115,12,51145,51171,12,51201,51227,12,51257,51283,12,51313,51339,12,51369,51395,12,51425,51451,12,51481,51507,12,51537,51563,12,51593,51619,12,51649,51675,12,51705,51731,12,51761,51787,12,51817,51843,12,51873,51899,12,51929,51955,12,51985,52011,12,52041,52067,12,52097,52123,12,52153,52179,12,52209,52235,12,52265,52291,12,52321,52347,12,52377,52403,12,52433,52459,12,52489,52515,12,52545,52571,12,52601,52627,12,52657,52683,12,52713,52739,12,52769,52795,12,52825,52851,12,52881,52907,12,52937,52963,12,52993,53019,12,53049,53075,12,53105,53131,12,53161,53187,12,53217,53243,12,53273,53299,12,53329,53355,12,53385,53411,12,53441,53467,12,53497,53523,12,53553,53579,12,53609,53635,12,53665,53691,12,53721,53747,12,53777,53803,12,53833,53859,12,53889,53915,12,53945,53971,12,54001,54027,12,54057,54083,12,54113,54139,12,54169,54195,12,54225,54251,12,54281,54307,12,54337,54363,12,54393,54419,12,54449,54475,12,54505,54531,12,54561,54587,12,54617,54643,12,54673,54699,12,54729,54755,12,54785,54811,12,54841,54867,12,54897,54923,12,54953,54979,12,55009,55035,12,55065,55091,12,55121,55147,12,55177,55203,12,65024,65039,5,65520,65528,4,66422,66426,5,68152,68154,5,69291,69292,5,69633,69633,5,69747,69748,5,69811,69814,5,69826,69826,5,69932,69932,7,70016,70017,5,70079,70080,7,70095,70095,5,70196,70196,5,70367,70367,5,70402,70403,7,70464,70464,5,70487,70487,5,70709,70711,7,70725,70725,7,70833,70834,7,70843,70844,7,70849,70849,7,71090,71093,5,71103,71104,5,71227,71228,7,71339,71339,5,71344,71349,5,71458,71461,5,71727,71735,5,71985,71989,7,71998,71998,5,72002,72002,7,72154,72155,5,72193,72202,5,72251,72254,5,72281,72283,5,72344,72345,5,72766,72766,7,72874,72880,5,72885,72886,5,73023,73029,5,73104,73105,5,73111,73111,5,92912,92916,5,94095,94098,5,113824,113827,4,119142,119142,7,119155,119162,4,119362,119364,5,121476,121476,5,122888,122904,5,123184,123190,5,125252,125258,5,127183,127183,14,127340,127343,14,127377,127386,14,127491,127503,14,127548,127551,14,127744,127756,14,127761,127761,14,127769,127769,14,127773,127774,14,127780,127788,14,127796,127797,14,127820,127823,14,127869,127869,14,127894,127895,14,127902,127903,14,127943,127943,14,127947,127950,14,127972,127972,14,127988,127988,14,127992,127994,14,128009,128011,14,128019,128019,14,128023,128041,14,128064,128064,14,128102,128107,14,128174,128181,14,128238,128238,14,128246,128247,14,128254,128254,14,128264,128264,14,128278,128299,14,128329,128330,14,128348,128359,14,128371,128377,14,128392,128393,14,128401,128404,14,128421,128421,14,128433,128434,14,128450,128452,14,128476,128478,14,128483,128483,14,128495,128495,14,128506,128506,14,128519,128520,14,128528,128528,14,128534,128534,14,128538,128538,14,128540,128542,14,128544,128549,14,128552,128555,14,128557,128557,14,128560,128563,14,128565,128565,14,128567,128576,14,128581,128591,14,128641,128642,14,128646,128646,14,128648,128648,14,128650,128651,14,128653,128653,14,128655,128655,14,128657,128659,14,128661,128661,14,128663,128663,14,128665,128666,14,128674,128674,14,128676,128677,14,128679,128685,14,128690,128690,14,128694,128694,14,128697,128702,14,128704,128704,14,128710,128714,14,128716,128716,14,128720,128720,14,128723,128724,14,128726,128727,14,128733,128735,14,128742,128744,14,128746,128746,14,128749,128751,14,128753,128754,14,128756,128758,14,128761,128761,14,128763,128764,14,128884,128895,14,128992,129003,14,129008,129008,14,129036,129039,14,129114,129119,14,129198,129279,14,129293,129295,14,129305,129310,14,129312,129319,14,129328,129328,14,129331,129338,14,129343,129343,14,129351,129355,14,129357,129359,14,129375,129387,14,129393,129393,14,129395,129398,14,129401,129401,14,129403,129403,14,129408,129412,14,129426,129431,14,129443,129444,14,129451,129453,14,129456,129465,14,129472,129472,14,129475,129482,14,129484,129484,14,129488,129510,14,129536,129647,14,129652,129652,14,129656,129658,14,129661,129663,14,129667,129670,14,129680,129685,14,129705,129708,14,129712,129718,14,129723,129727,14,129731,129733,14,129744,129750,14,129754,129759,14,129768,129775,14,129783,129791,14,917504,917504,4,917506,917535,4,917632,917759,4,918000,921599,4,0,9,4,11,12,4,14,31,4,169,169,14,174,174,14,1155,1159,5,1425,1469,5,1473,1474,5,1479,1479,5,1552,1562,5,1611,1631,5,1750,1756,5,1759,1764,5,1770,1773,5,1809,1809,5,1958,1968,5,2045,2045,5,2075,2083,5,2089,2093,5,2192,2193,1,2250,2273,5,2275,2306,5,2362,2362,5,2364,2364,5,2369,2376,5,2381,2381,5,2385,2391,5,2433,2433,5,2492,2492,5,2495,2496,7,2503,2504,7,2509,2509,5,2530,2531,5,2561,2562,5,2620,2620,5,2625,2626,5,2635,2637,5,2672,2673,5,2689,2690,5,2748,2748,5,2753,2757,5,2761,2761,7,2765,2765,5,2810,2815,5,2818,2819,7,2878,2878,5,2880,2880,7,2887,2888,7,2893,2893,5,2903,2903,5,2946,2946,5,3007,3007,7,3009,3010,7,3018,3020,7,3031,3031,5,3073,3075,7,3132,3132,5,3137,3140,7,3146,3149,5,3170,3171,5,3202,3203,7,3262,3262,7,3264,3265,7,3267,3268,7,3271,3272,7,3276,3277,5,3298,3299,5,3330,3331,7,3390,3390,5,3393,3396,5,3402,3404,7,3406,3406,1,3426,3427,5,3458,3459,7,3535,3535,5,3538,3540,5,3544,3550,7,3570,3571,7,3635,3635,7,3655,3662,5,3763,3763,7,3784,3789,5,3893,3893,5,3897,3897,5,3953,3966,5,3968,3972,5,3981,3991,5,4038,4038,5,4145,4145,7,4153,4154,5,4157,4158,5,4184,4185,5,4209,4212,5,4228,4228,7,4237,4237,5,4352,4447,8,4520,4607,10,5906,5908,5,5938,5939,5,5970,5971,5,6068,6069,5,6071,6077,5,6086,6086,5,6089,6099,5,6155,6157,5,6159,6159,5,6313,6313,5,6435,6438,7,6441,6443,7,6450,6450,5,6457,6459,5,6681,6682,7,6741,6741,7,6743,6743,7,6752,6752,5,6757,6764,5,6771,6780,5,6832,6845,5,6847,6862,5,6916,6916,7,6965,6965,5,6971,6971,7,6973,6977,7,6979,6980,7,7040,7041,5,7073,7073,7,7078,7079,7,7082,7082,7,7142,7142,5,7144,7145,5,7149,7149,5,7151,7153,5,7204,7211,7,7220,7221,7,7376,7378,5,7393,7393,7,7405,7405,5,7415,7415,7,7616,7679,5,8204,8204,5,8206,8207,4,8233,8233,4,8252,8252,14,8288,8292,4,8294,8303,4,8413,8416,5,8418,8420,5,8482,8482,14,8596,8601,14,8986,8987,14,9096,9096,14,9193,9196,14,9199,9199,14,9201,9202,14,9208,9210,14,9642,9643,14,9664,9664,14,9728,9729,14,9732,9732,14,9735,9741,14,9743,9744,14,9746,9746,14,9750,9751,14,9753,9756,14,9758,9759,14,9761,9761,14,9764,9765,14,9767,9769,14,9771,9773,14,9775,9775,14,9784,9785,14,9787,9791,14,9793,9793,14,9795,9799,14,9812,9822,14,9824,9824,14,9827,9827,14,9829,9830,14,9832,9832,14,9851,9851,14,9854,9854,14,9856,9861,14,9874,9874,14,9876,9876,14,9878,9879,14,9881,9881,14,9883,9884,14,9888,9889,14,9895,9895,14,9898,9899,14,9904,9905,14,9917,9918,14,9924,9925,14,9928,9928,14,9934,9934,14,9936,9936,14,9938,9938,14,9940,9940,14,9961,9961,14,9963,9967,14,9970,9971,14,9973,9973,14,9975,9977,14,9979,9980,14,9982,9985,14,9987,9988,14,9992,9996,14,9998,9998,14,10000,10001,14,10004,10004,14,10013,10013,14,10024,10024,14,10052,10052,14,10060,10060,14,10067,10069,14,10083,10083,14,10085,10087,14,10145,10145,14,10175,10175,14,11013,11015,14,11088,11088,14,11503,11505,5,11744,11775,5,12334,12335,5,12349,12349,14,12951,12951,14,42607,42607,5,42612,42621,5,42736,42737,5,43014,43014,5,43043,43044,7,43047,43047,7,43136,43137,7,43204,43205,5,43263,43263,5,43335,43345,5,43360,43388,8,43395,43395,7,43444,43445,7,43450,43451,7,43454,43456,7,43561,43566,5,43569,43570,5,43573,43574,5,43596,43596,5,43644,43644,5,43698,43700,5,43710,43711,5,43755,43755,7,43758,43759,7,43766,43766,5,44005,44005,5,44008,44008,5,44012,44012,7,44032,44032,11,44060,44060,11,44088,44088,11,44116,44116,11,44144,44144,11,44172,44172,11,44200,44200,11,44228,44228,11,44256,44256,11,44284,44284,11,44312,44312,11,44340,44340,11,44368,44368,11,44396,44396,11,44424,44424,11,44452,44452,11,44480,44480,11,44508,44508,11,44536,44536,11,44564,44564,11,44592,44592,11,44620,44620,11,44648,44648,11,44676,44676,11,44704,44704,11,44732,44732,11,44760,44760,11,44788,44788,11,44816,44816,11,44844,44844,11,44872,44872,11,44900,44900,11,44928,44928,11,44956,44956,11,44984,44984,11,45012,45012,11,45040,45040,11,45068,45068,11,45096,45096,11,45124,45124,11,45152,45152,11,45180,45180,11,45208,45208,11,45236,45236,11,45264,45264,11,45292,45292,11,45320,45320,11,45348,45348,11,45376,45376,11,45404,45404,11,45432,45432,11,45460,45460,11,45488,45488,11,45516,45516,11,45544,45544,11,45572,45572,11,45600,45600,11,45628,45628,11,45656,45656,11,45684,45684,11,45712,45712,11,45740,45740,11,45768,45768,11,45796,45796,11,45824,45824,11,45852,45852,11,45880,45880,11,45908,45908,11,45936,45936,11,45964,45964,11,45992,45992,11,46020,46020,11,46048,46048,11,46076,46076,11,46104,46104,11,46132,46132,11,46160,46160,11,46188,46188,11,46216,46216,11,46244,46244,11,46272,46272,11,46300,46300,11,46328,46328,11,46356,46356,11,46384,46384,11,46412,46412,11,46440,46440,11,46468,46468,11,46496,46496,11,46524,46524,11,46552,46552,11,46580,46580,11,46608,46608,11,46636,46636,11,46664,46664,11,46692,46692,11,46720,46720,11,46748,46748,11,46776,46776,11,46804,46804,11,46832,46832,11,46860,46860,11,46888,46888,11,46916,46916,11,46944,46944,11,46972,46972,11,47000,47000,11,47028,47028,11,47056,47056,11,47084,47084,11,47112,47112,11,47140,47140,11,47168,47168,11,47196,47196,11,47224,47224,11,47252,47252,11,47280,47280,11,47308,47308,11,47336,47336,11,47364,47364,11,47392,47392,11,47420,47420,11,47448,47448,11,47476,47476,11,47504,47504,11,47532,47532,11,47560,47560,11,47588,47588,11,47616,47616,11,47644,47644,11,47672,47672,11,47700,47700,11,47728,47728,11,47756,47756,11,47784,47784,11,47812,47812,11,47840,47840,11,47868,47868,11,47896,47896,11,47924,47924,11,47952,47952,11,47980,47980,11,48008,48008,11,48036,48036,11,48064,48064,11,48092,48092,11,48120,48120,11,48148,48148,11,48176,48176,11,48204,48204,11,48232,48232,11,48260,48260,11,48288,48288,11,48316,48316,11,48344,48344,11,48372,48372,11,48400,48400,11,48428,48428,11,48456,48456,11,48484,48484,11,48512,48512,11,48540,48540,11,48568,48568,11,48596,48596,11,48624,48624,11,48652,48652,11,48680,48680,11,48708,48708,11,48736,48736,11,48764,48764,11,48792,48792,11,48820,48820,11,48848,48848,11,48876,48876,11,48904,48904,11,48932,48932,11,48960,48960,11,48988,48988,11,49016,49016,11,49044,49044,11,49072,49072,11,49100,49100,11,49128,49128,11,49156,49156,11,49184,49184,11,49212,49212,11,49240,49240,11,49268,49268,11,49296,49296,11,49324,49324,11,49352,49352,11,49380,49380,11,49408,49408,11,49436,49436,11,49464,49464,11,49492,49492,11,49520,49520,11,49548,49548,11,49576,49576,11,49604,49604,11,49632,49632,11,49660,49660,11,49688,49688,11,49716,49716,11,49744,49744,11,49772,49772,11,49800,49800,11,49828,49828,11,49856,49856,11,49884,49884,11,49912,49912,11,49940,49940,11,49968,49968,11,49996,49996,11,50024,50024,11,50052,50052,11,50080,50080,11,50108,50108,11,50136,50136,11,50164,50164,11,50192,50192,11,50220,50220,11,50248,50248,11,50276,50276,11,50304,50304,11,50332,50332,11,50360,50360,11,50388,50388,11,50416,50416,11,50444,50444,11,50472,50472,11,50500,50500,11,50528,50528,11,50556,50556,11,50584,50584,11,50612,50612,11,50640,50640,11,50668,50668,11,50696,50696,11,50724,50724,11,50752,50752,11,50780,50780,11,50808,50808,11,50836,50836,11,50864,50864,11,50892,50892,11,50920,50920,11,50948,50948,11,50976,50976,11,51004,51004,11,51032,51032,11,51060,51060,11,51088,51088,11,51116,51116,11,51144,51144,11,51172,51172,11,51200,51200,11,51228,51228,11,51256,51256,11,51284,51284,11,51312,51312,11,51340,51340,11,51368,51368,11,51396,51396,11,51424,51424,11,51452,51452,11,51480,51480,11,51508,51508,11,51536,51536,11,51564,51564,11,51592,51592,11,51620,51620,11,51648,51648,11,51676,51676,11,51704,51704,11,51732,51732,11,51760,51760,11,51788,51788,11,51816,51816,11,51844,51844,11,51872,51872,11,51900,51900,11,51928,51928,11,51956,51956,11,51984,51984,11,52012,52012,11,52040,52040,11,52068,52068,11,52096,52096,11,52124,52124,11,52152,52152,11,52180,52180,11,52208,52208,11,52236,52236,11,52264,52264,11,52292,52292,11,52320,52320,11,52348,52348,11,52376,52376,11,52404,52404,11,52432,52432,11,52460,52460,11,52488,52488,11,52516,52516,11,52544,52544,11,52572,52572,11,52600,52600,11,52628,52628,11,52656,52656,11,52684,52684,11,52712,52712,11,52740,52740,11,52768,52768,11,52796,52796,11,52824,52824,11,52852,52852,11,52880,52880,11,52908,52908,11,52936,52936,11,52964,52964,11,52992,52992,11,53020,53020,11,53048,53048,11,53076,53076,11,53104,53104,11,53132,53132,11,53160,53160,11,53188,53188,11,53216,53216,11,53244,53244,11,53272,53272,11,53300,53300,11,53328,53328,11,53356,53356,11,53384,53384,11,53412,53412,11,53440,53440,11,53468,53468,11,53496,53496,11,53524,53524,11,53552,53552,11,53580,53580,11,53608,53608,11,53636,53636,11,53664,53664,11,53692,53692,11,53720,53720,11,53748,53748,11,53776,53776,11,53804,53804,11,53832,53832,11,53860,53860,11,53888,53888,11,53916,53916,11,53944,53944,11,53972,53972,11,54000,54000,11,54028,54028,11,54056,54056,11,54084,54084,11,54112,54112,11,54140,54140,11,54168,54168,11,54196,54196,11,54224,54224,11,54252,54252,11,54280,54280,11,54308,54308,11,54336,54336,11,54364,54364,11,54392,54392,11,54420,54420,11,54448,54448,11,54476,54476,11,54504,54504,11,54532,54532,11,54560,54560,11,54588,54588,11,54616,54616,11,54644,54644,11,54672,54672,11,54700,54700,11,54728,54728,11,54756,54756,11,54784,54784,11,54812,54812,11,54840,54840,11,54868,54868,11,54896,54896,11,54924,54924,11,54952,54952,11,54980,54980,11,55008,55008,11,55036,55036,11,55064,55064,11,55092,55092,11,55120,55120,11,55148,55148,11,55176,55176,11,55216,55238,9,64286,64286,5,65056,65071,5,65438,65439,5,65529,65531,4,66272,66272,5,68097,68099,5,68108,68111,5,68159,68159,5,68900,68903,5,69446,69456,5,69632,69632,7,69634,69634,7,69744,69744,5,69759,69761,5,69808,69810,7,69815,69816,7,69821,69821,1,69837,69837,1,69927,69931,5,69933,69940,5,70003,70003,5,70018,70018,7,70070,70078,5,70082,70083,1,70094,70094,7,70188,70190,7,70194,70195,7,70197,70197,7,70206,70206,5,70368,70370,7,70400,70401,5,70459,70460,5,70463,70463,7,70465,70468,7,70475,70477,7,70498,70499,7,70512,70516,5,70712,70719,5,70722,70724,5,70726,70726,5,70832,70832,5,70835,70840,5,70842,70842,5,70845,70845,5,70847,70848,5,70850,70851,5,71088,71089,7,71096,71099,7,71102,71102,7,71132,71133,5,71219,71226,5,71229,71229,5,71231,71232,5,71340,71340,7,71342,71343,7,71350,71350,7,71453,71455,5,71462,71462,7,71724,71726,7,71736,71736,7,71984,71984,5,71991,71992,7,71997,71997,7,71999,71999,1,72001,72001,1,72003,72003,5,72148,72151,5,72156,72159,7,72164,72164,7,72243,72248,5,72250,72250,1,72263,72263,5,72279,72280,7,72324,72329,1,72343,72343,7,72751,72751,7,72760,72765,5,72767,72767,5,72873,72873,7,72881,72881,7,72884,72884,7,73009,73014,5,73020,73021,5,73030,73030,1,73098,73102,7,73107,73108,7,73110,73110,7,73459,73460,5,78896,78904,4,92976,92982,5,94033,94087,7,94180,94180,5,113821,113822,5,118528,118573,5,119141,119141,5,119143,119145,5,119150,119154,5,119163,119170,5,119210,119213,5,121344,121398,5,121461,121461,5,121499,121503,5,122880,122886,5,122907,122913,5,122918,122922,5,123566,123566,5,125136,125142,5,126976,126979,14,126981,127182,14,127184,127231,14,127279,127279,14,127344,127345,14,127374,127374,14,127405,127461,14,127489,127490,14,127514,127514,14,127538,127546,14,127561,127567,14,127570,127743,14,127757,127758,14,127760,127760,14,127762,127762,14,127766,127768,14,127770,127770,14,127772,127772,14,127775,127776,14,127778,127779,14,127789,127791,14,127794,127795,14,127798,127798,14,127819,127819,14,127824,127824,14,127868,127868,14,127870,127871,14,127892,127893,14,127896,127896,14,127900,127901,14,127904,127940,14,127942,127942,14,127944,127944,14,127946,127946,14,127951,127955,14,127968,127971,14,127973,127984,14,127987,127987,14,127989,127989,14,127991,127991,14,127995,127999,5,128008,128008,14,128012,128014,14,128017,128018,14,128020,128020,14,128022,128022,14,128042,128042,14,128063,128063,14,128065,128065,14,128101,128101,14,128108,128109,14,128173,128173,14,128182,128183,14,128236,128237,14,128239,128239,14,128245,128245,14,128248,128248,14,128253,128253,14,128255,128258,14,128260,128263,14,128265,128265,14,128277,128277,14,128300,128301,14,128326,128328,14,128331,128334,14,128336,128347,14,128360,128366,14,128369,128370,14,128378,128378,14,128391,128391,14,128394,128397,14,128400,128400,14,128405,128406,14,128420,128420,14,128422,128423,14,128425,128432,14,128435,128443,14,128445,128449,14,128453,128464,14,128468,128475,14,128479,128480,14,128482,128482,14,128484,128487,14,128489,128494,14,128496,128498,14,128500,128505,14,128507,128511,14,128513,128518,14,128521,128525,14,128527,128527,14,128529,128529,14,128533,128533,14,128535,128535,14,128537,128537,14]"
      );
    }
  };
  graphemeBreakRawData = null;
  _schemePattern2 = /^\w[\w\d+.-]*$/;
  _singleSlashStart2 = /^\//;
  _doubleSlashStart2 = /^\/\//;
  _uriRegexp2 = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/;
  DEBUG_DESCRIPTION_SYMBOL = Symbol.for("debug.description");
  URI2 = class {
    constructor(path, authority, uriPath, query, fragment, strict = false) {
      if (typeof path === "object") {
        this.scheme = path.scheme || "";
        this.authority = path.authority || "";
        this.path = path.path || "";
        this.query = path.query || "";
        this.fragment = path.fragment || "";
      } else {
        this.scheme = path || strict ? path : "file";
        this.authority = authority || "";
        path = uriPath || "";
        switch (this.scheme) {
          case "https":
          case "http":
          case "file":
            if (path) {
              if (path[0] !== "/") path = "/" + path;
            } else path = "/";
        }
        this.path = path;
        this.query = query || "";
        this.fragment = fragment || "";
        if (!this.scheme && strict)
          throw Error(
            `[UriError]: Scheme is missing: {scheme: "", authority: "${this.authority}", path: "${this.path}", query: "${this.query}", fragment: "${this.fragment}"}`
          );
        if (this.scheme && !_schemePattern2.test(this.scheme))
          throw Error("[UriError]: Scheme contains illegal characters.");
        if (this.path)
          if (this.authority) {
            if (!_singleSlashStart2.test(this.path))
              throw Error(
                '[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash ("/") character'
              );
          } else if (_doubleSlashStart2.test(this.path))
            throw Error(
              '[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters ("//")'
            );
      }
    }
    get fsPath() {
      return uriToFsPath3(this, false);
    }
    with(change) {
      if (!change) return this;
      var {
        scheme: scheme,
        authority: authority,
        path: path,
        query: query,
        fragment: fragment,
      } = change;
      if (scheme === undefined) {
        scheme = this.scheme;
      } else {
        if (scheme === null) {
          scheme = "";
        }
      }
      if (authority === undefined) {
        authority = this.authority;
      } else {
        if (authority === null) {
          authority = "";
        }
      }
      if (path === undefined) {
        path = this.path;
      } else {
        if (path === null) {
          path = "";
        }
      }
      if (query === undefined) {
        query = this.query;
      } else {
        if (query === null) {
          query = "";
        }
      }
      if (fragment === undefined) {
        fragment = this.fragment;
      } else {
        if (fragment === null) {
          fragment = "";
        }
      }
      return scheme === this.scheme &&
        authority === this.authority &&
        path === this.path &&
        query === this.query &&
        fragment === this.fragment
        ? this
        : new _URI(scheme, authority, path, query, fragment);
    }
    toString(skipEncoding = false) {
      return _asFormatted2(this, skipEncoding);
    }
    toJSON() {
      return this;
    }
    [DEBUG_DESCRIPTION_SYMBOL]() {
      return `URI(${this.toString()})`;
    }
  };
  _sep2 = isWindows3 ? 1 : undefined;
  _URI = class UriImpl extends URI2 {
    constructor() {
      super(...arguments);
      this.JSC$8372__fsPath = this.JSC$8372__formatted = null;
    }
    get fsPath() {
      if (!this.JSC$8372__fsPath) {
        this.JSC$8372__fsPath = uriToFsPath3(this, false);
      }
      return this.JSC$8372__fsPath;
    }
    toString(skipEncoding = false) {
      if (skipEncoding) return _asFormatted2(this, true);
      if (!this.JSC$8372__formatted) {
        this.JSC$8372__formatted = _asFormatted2(this, false);
      }
      return this.JSC$8372__formatted;
    }
    toJSON() {
      var serialized = {
        $mid: 1,
      };
      if (this.JSC$8372__fsPath) {
        serialized.fsPath = this.JSC$8372__fsPath;
        serialized._sep = _sep2;
      }
      if (this.JSC$8372__formatted) {
        serialized.external = this.JSC$8372__formatted;
      }
      if (this.path) {
        serialized.path = this.path;
      }
      if (this.scheme) {
        serialized.scheme = this.scheme;
      }
      if (this.authority) {
        serialized.authority = this.authority;
      }
      if (this.query) {
        serialized.query = this.query;
      }
      if (this.fragment) {
        serialized.fragment = this.fragment;
      }
      return serialized;
    }
  };
  uriEncodeTable = {
    [58]: "%3A",
    [47]: "%2F",
    [63]: "%3F",
    [35]: "%23",
    [91]: "%5B",
    [93]: "%5D",
    [64]: "%40",
    [33]: "%21",
    [36]: "%24",
    [38]: "%26",
    [39]: "%27",
    [40]: "%28",
    [41]: "%29",
    [42]: "%2A",
    [43]: "%2B",
    [44]: "%2C",
    [59]: "%3B",
    [61]: "%3D",
    [32]: "%20",
  };
  percentEncodedRegex = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
  Schemas = UriSchemas ||= {};
  Schemas.inMemory = "inmemory";
  Schemas.vscode = "vscode";
  Schemas.internal = "private";
  Schemas.walkThrough = "walkThrough";
  Schemas.walkThroughSnippet = "walkThroughSnippet";
  Schemas.http = "http";
  Schemas.https = "https";
  Schemas.file = "file";
  Schemas.mailto = "mailto";
  Schemas.untitled = "untitled";
  Schemas.data = "data";
  Schemas.command = "command";
  Schemas.vscodeRemote = "vscode-remote";
  Schemas.vscodeRemoteResource = "vscode-remote-resource";
  Schemas.vscodeManagedRemoteResource = "vscode-managed-remote-resource";
  Schemas.vscodeUserData = "vscode-userdata";
  Schemas.vscodeCustomEditor = "vscode-custom-editor";
  Schemas.vscodeNotebookCell = "vscode-notebook-cell";
  Schemas.vscodeNotebookCellMetadata = "vscode-notebook-cell-metadata";
  Schemas.vscodeNotebookCellMetadataDiff = "vscode-notebook-cell-metadata-diff";
  Schemas.vscodeNotebookCellOutput = "vscode-notebook-cell-output";
  Schemas.vscodeNotebookCellOutputDiff = "vscode-notebook-cell-output-diff";
  Schemas.vscodeNotebookMetadata = "vscode-notebook-metadata";
  Schemas.vscodeInteractiveInput = "vscode-interactive-input";
  Schemas.vscodeSettings = "vscode-settings";
  Schemas.vscodeWorkspaceTrust = "vscode-workspace-trust";
  Schemas.vscodeTerminal = "vscode-terminal";
  Schemas.vscodeChatCodeBlock = "vscode-chat-code-block";
  Schemas.vscodeChatCodeCompareBlock = "vscode-chat-code-compare-block";
  Schemas.vscodeChatEditor = "vscode-chat-editor";
  Schemas.vscodeChatInput = "chatSessionInput";
  Schemas.vscodeLocalChatSession = "vscode-chat-session";
  Schemas.webviewPanel = "webview-panel";
  Schemas.vscodeWebview = "vscode-webview";
  Schemas.extension = "extension";
  Schemas.vscodeFileResource = "vscode-file";
  Schemas.tmp = "tmp";
  Schemas.vsls = "vsls";
  Schemas.vscodeSourceControl = "vscode-scm";
  Schemas.commentsInput = "comment";
  Schemas.codeSetting = "code-setting";
  Schemas.outputChannel = "output";
  Schemas.accessibleView = "accessible-view";
  Schemas.chatEditingSnapshotScheme = "chat-editing-snapshot-text-model";
  Schemas.chatEditingModel = "chat-editing-text-model";
  Schemas.copilotPr = "copilot-pr";
  RemoteAuthoritiesImpl = class RemoteAuthorities {
    constructor() {
      this._hosts = Object.create(null);
      this._ports = Object.create(null);
      this._connectionTokens = Object.create(null);
      this._preferredWebSchema = "http";
      this._delegate = null;
      this._serverRootPath = "/";
    }
    get _remoteResourcesPath() {
      return posix3.join("/", UriSchemas.vscodeRemoteResource);
    }
    set(authority, host, port) {
      this._hosts[authority] = host;
      this._ports[authority] = port;
    }
    rewrite(query) {
      var authority = query.authority,
        host = this._hosts[authority];
      if (host && host.indexOf(":") !== -1 && host.indexOf("[") === -1) {
        host = `[${host}]`;
      }
      var port = this._ports[authority];
      authority = this._connectionTokens[authority];
      query = `path=${encodeURIComponent(query.path)}`;
      if (typeof authority === "string") {
        query += `&tkn=${encodeURIComponent(authority)}`;
      }
      return uriFrom({
        scheme: isWeb2 ? this._preferredWebSchema : UriSchemas.vscodeRemoteResource,
        authority: `${host}:${port}`,
        path: this._remoteResourcesPath,
        query: query,
      });
    }
  };
  RemoteAuthorities = new RemoteAuthoritiesImpl();
  Object.freeze({
    "Cache-Control": "no-cache, no-store",
  });
  Object.freeze({
    "Document-Policy": "include-js-call-stacks-in-crash-reports",
  });
  (function (coiNamespace) {
    var map = new Map([
      [
        "1",
        {
          "Cross-Origin-Opener-Policy": "same-origin",
        },
      ],
      [
        "2",
        {
          "Cross-Origin-Embedder-Policy": "require-corp",
        },
      ],
      [
        "3",
        {
          "Cross-Origin-Opener-Policy": "same-origin",
          "Cross-Origin-Embedder-Policy": "require-corp",
        },
      ],
    ]);
    coiNamespace.CoopAndCoep = Object.freeze(map.get("3"));
    coiNamespace.getHeadersFromQuery = function (url) {
      if (typeof url === "string") var searchParams = new URL(url).searchParams;
      else if (url instanceof URL) searchParams = url.searchParams;
      else if (
        url instanceof URI2 ||
        (url &&
          typeof url === "object" &&
          typeof url.authority === "string" &&
          typeof url.fragment === "string" &&
          typeof url.path === "string" &&
          typeof url.query === "string" &&
          typeof url.scheme === "string" &&
          typeof url.fsPath === "string" &&
          typeof url.with === "function" &&
          typeof url.toString === "function")
      )
        searchParams = new URL(url.toString(true)).searchParams;
      if ((url = searchParams?.get("vscode-coi"))) return map.get(url);
    };
    coiNamespace.addSearchParam = function (searchParams, coop, coep) {
      if (globalThis.crossOriginIsolated) {
        coop = coop && coep ? "3" : coep ? "2" : "1";
        if (searchParams instanceof URLSearchParams) {
          searchParams.set("vscode-coi", coop);
        } else {
          searchParams["vscode-coi"] = coop;
        }
      }
    };
  })((COI ||= {}));
  extUri = new (class {
    constructor(JSC$8382__ignorePathCasing) {
      this.JSC$8382__ignorePathCasing = JSC$8382__ignorePathCasing;
    }
    compare(uri1, uri2, ignoreFragment = false) {
      if (uri1 === uri2) {
        uri2 = 0;
      } else {
        uri1 = this.getComparisonKey(uri1, ignoreFragment);
        uri2 = this.getComparisonKey(uri2, ignoreFragment);
        uri2 = uri1 < uri2 ? -1 : uri1 > uri2 ? 1 : 0;
      }
      return uri2;
    }
    isEqual(uri1, uri2, ignoreFragment = false) {
      return uri1 === uri2
        ? true
        : uri1 && uri2
          ? this.getComparisonKey(uri1, ignoreFragment) ===
            this.getComparisonKey(uri2, ignoreFragment)
          : false;
    }
    getComparisonKey(uri, ignoreFragment = false) {
      return uri
        .with({
          path: this.JSC$8382__ignorePathCasing(uri) ? uri.path.toLowerCase() : undefined,
          fragment: ignoreFragment ? null : undefined,
        })
        .toString();
    }
    isEqualOrParent(base, parentCandidate, ignoreFragment = false) {
      if (base.scheme === parentCandidate.scheme) {
        if (base.scheme === UriSchemas.file)
          return (
            isEqualOrParent3(
              uriToFsPath3(base, true),
              uriToFsPath3(parentCandidate, true),
              this.JSC$8382__ignorePathCasing(base)
            ) &&
            base.query === parentCandidate.query &&
            (ignoreFragment || base.fragment === parentCandidate.fragment)
          );
        if (isEqualAuthority(base.authority, parentCandidate.authority))
          return (
            isEqualOrParent3(
              base.path,
              parentCandidate.path,
              this.JSC$8382__ignorePathCasing(base),
              "/"
            ) &&
            base.query === parentCandidate.query &&
            (ignoreFragment || base.fragment === parentCandidate.fragment)
          );
      }
      return false;
    }
    joinPath(uri, ...pathFragments) {
      return joinPath(uri, ...pathFragments);
    }
    basenameOrAuthority(uri) {
      return basename2(uri) || uri.authority;
    }
    basename(uri) {
      return posix3.basename(uri.path);
    }
    extname(uri) {
      return posix3.extname(uri.path);
    }
    dirname(uri) {
      if (uri.path.length === 0) return uri;
      if (uri.scheme === UriSchemas.file)
        var path = uriFromFilePath(pathDirname2(uriToFsPath3(uri, true))).path;
      else {
        path = posix3.dirname(uri.path);
        if (uri.authority && path.length && path.charCodeAt(0) !== 47) {
          console.error(`dirname("${uri.toString})) resulted in a relative path`);
          path = "/";
        }
      }
      return uri.with({
        path: path,
      });
    }
    normalizePath(uri) {
      if (!uri.path.length) return uri;
      var path =
        uri.scheme === UriSchemas.file
          ? uriFromFilePath(pathNormalize2(uriToFsPath3(uri, true))).path
          : posix3.normalize(uri.path);
      return uri.with({
        path: path,
      });
    }
    relativePath(fromUri, toUri) {
      if (fromUri.scheme === toUri.scheme && isEqualAuthority(fromUri.authority, toUri.authority)) {
        if (fromUri.scheme === UriSchemas.file) {
          var fromPath = pathRelative2(uriToFsPath3(fromUri, true), uriToFsPath3(toUri, true));
          return isWindows3 ? fromPath.replace(/[\\/]/g, posix3.sep) : fromPath;
        }
        fromPath = fromUri.path || "/";
        toUri = toUri.path || "/";
        if (this.JSC$8382__ignorePathCasing(fromUri)) {
          fromUri = 0;
          for (
            let minLength = Math.min(fromPath.length, toUri.length);
            fromUri < minLength &&
            (fromPath.charCodeAt(fromUri) === toUri.charCodeAt(fromUri) ||
              fromPath.charAt(fromUri).toLowerCase() === toUri.charAt(fromUri).toLowerCase());
            fromUri++
          );
          fromPath = toUri.substr(0, fromUri) + fromPath.substr(fromUri);
        }
        return posix3.relative(fromPath, toUri);
      }
    }
    resolvePath(uri, path) {
      if (uri.scheme === UriSchemas.file) {
        path = uriFromFilePath(pathResolve2(uriToFsPath3(uri, true), path));
        return uri.with({
          authority: path.authority,
          path: path.path,
        });
      }
      if (path.indexOf("/") === -1) {
        path = path.replace(/[\\/]/g, posix3.sep);
      }
      if (/^[a-zA-Z]:(\/|$)/.test(path)) {
        path = "/" + path;
      }
      return uri.with({
        path: posix3.resolve(uri.path, path),
      });
    }
    isAbsolutePath(uri) {
      return !!uri.path && uri.path[0] === "/";
    }
    isEqualAuthority(authority1, authority2) {
      return (
        authority1 === authority2 ||
        (authority1 !== undefined &&
          authority2 !== undefined &&
          authority1.length === authority2.length &&
          compareSubstringIgnoreCase2(authority1, authority2) === 0)
      );
    }
    hasTrailingPathSeparator(uri, separator = sep) {
      if (uri.scheme === UriSchemas.file) {
        uri = uriToFsPath3(uri, true);
        return uri.length > getRoot2(uri).length && uri[uri.length - 1] === separator;
      }
      separator = uri.path;
      return (
        separator.length > 1 &&
        separator.charCodeAt(separator.length - 1) === 47 &&
        !/^[a-zA-Z]:(\/$|\\$)/.test(uri.fsPath)
      );
    }
    removeTrailingPathSeparator(uri, separator = sep) {
      return hasTrailingPathSeparator(uri, separator)
        ? uri.with({
            path: uri.path.substr(0, uri.path.length - 1),
          })
        : uri;
    }
    addTrailingPathSeparator(uri, separator = sep) {
      if (uri.scheme === UriSchemas.file) {
        var isRoot = uriToFsPath3(uri, true);
        isRoot =
          isRoot !== undefined &&
          isRoot.length === getRoot2(isRoot).length &&
          isRoot[isRoot.length - 1] === separator;
      } else {
        separator = "/";
        isRoot = uri.path;
        isRoot = isRoot.length === 1 && isRoot.charCodeAt(isRoot.length - 1) === 47;
      }
      return isRoot || hasTrailingPathSeparator(uri, separator)
        ? uri
        : uri.with({
            path: uri.path + "/",
          });
    }
  })(() => false);
  isEqual = extUri.isEqual.bind(extUri);
  isEqualOrParent2 = extUri.isEqualOrParent.bind(extUri);
  extUri.getComparisonKey.bind(extUri);
  extUri.basenameOrAuthority.bind(extUri);
  basename2 = extUri.basename.bind(extUri);
  extname = extUri.extname.bind(extUri);
  dirname = extUri.dirname.bind(extUri);
  extUri.joinPath.bind(extUri);
  extUri.normalizePath.bind(extUri);
  relativePath = extUri.relativePath.bind(extUri);
  extUri.resolvePath.bind(extUri);
  extUri.isAbsolutePath.bind(extUri);
  isEqualAuthority = extUri.isEqualAuthority.bind(extUri);
  hasTrailingPathSeparator = extUri.hasTrailingPathSeparator.bind(extUri);
  removeTrailingPathSeparator = extUri.removeTrailingPathSeparator.bind(extUri);
  extUri.addTrailingPathSeparator.bind(extUri);
  (function (dataUriNamespace) {
    dataUriNamespace.META_DATA_LABEL = "label";
    dataUriNamespace.META_DATA_DESCRIPTION = "description";
    dataUriNamespace.META_DATA_SIZE = "size";
    dataUriNamespace.META_DATA_MIME = "mime";
    dataUriNamespace.parseMetaData = function (dataUri) {
      var map = new Map();
      dataUri.path
        .substring(dataUri.path.indexOf(";") + 1, dataUri.path.lastIndexOf(";"))
        .split(";")
        .forEach((item) => {
          var [key, value] = item.split(":");
          if (key && value) {
            map.set(key, value);
          }
        });
      if ((dataUri = dataUri.path.substring(0, dataUri.path.indexOf(";")))) {
        map.set(dataUriNamespace.META_DATA_MIME, dataUri);
      }
      return map;
    };
  })((DataUri ||= {}));
  MEDIA_MIME_TYPES = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".webp": "image/webp",
    ".ico": "image/x-icon",
    ".webm": "video/webm",
    ".mp4": "video/mp4",
    ".mp3": "audio/mpeg",
    ".wav": "audio/wav",
    ".ogg": "audio/ogg",
    ".m4a": "audio/mp4",
  };
  BINARY_FILE_EXTENSIONS = new Set(
    ".gz .tgz .zip .tar .bz2 .tbz .tbz2 .xz .txz .zst .7z .rar .br .bin .exe .dll .so .dylib .o .a .class .pyc .pyo .wasm .pb .binpb .pftrace .parquet .feather .h5 .hdf5 .npy .npz .db .sqlite .sqlite3 .pdf".split(
      " "
    )
  );
  api3 = createApi({
    reducerPath: "fileWatchApi",
    baseQuery: fakeBaseQuery(),
    refetchOnMountOrArgChange: false,
    endpoints: (builder) => ({
      getFileContents: builder.query({
        serializeQueryArgs: ({ queryArgs: queryArgs }) => {
          if (typeof queryArgs === "symbol") return "skip";
          var strippedUri = stripUriFragment(queryArgs.uri);
          return queryArgs.conversationId
            ? `${queryArgs.conversationId}\0${strippedUri}`
            : strippedUri;
        },
        queryFn: async ({
          uri: uri,
          fileSystemProvider: fileSystemProvider,
          conversationId: conversationId,
          userInitiated: userInitiated,
        }) => {
          try {
            let parsedUri = parseUri(uri).with({
              fragment: null,
            });
            uri = {
              conversationId: conversationId,
            };
            if (userInitiated) {
              uri.userInitiated = true;
            }
            return {
              data: await loadFileContents(parsedUri, fileSystemProvider, uri),
            };
          } catch (error) {
            undefined;
            return {
              error: formatErrorMessage(error),
            };
          }
        },
        onQueryStarted: async (
          queryArg,
          { getCacheEntry: getCacheEntry, queryFulfilled: queryFulfilled }
        ) => {
          let binaryFileBlobUrl = getBinaryFileBlobUrl(getCacheEntry().data),
            queryResult = await queryFulfilled,
            binaryFileBlobUrl2 = getBinaryFileBlobUrl(queryResult.data);
          if (binaryFileBlobUrl && binaryFileBlobUrl !== binaryFileBlobUrl2) {
            URL.revokeObjectURL(binaryFileBlobUrl);
          }
        },
        onCacheEntryAdded: async (
          queryArg,
          {
            dispatch: dispatch,
            cacheDataLoaded: cacheDataLoaded,
            cacheEntryRemoved: cacheEntryRemoved,
            getCacheEntry: getCacheEntry,
          }
        ) => {
          let { data: data } = await cacheDataLoaded,
            isRemoved = false,
            refetch = () => {
              if (!isRemoved) {
                dispatch(
                  api3.endpoints.getFileContents.initiate(
                    {
                      uri: queryArg.uri,
                      fileSystemProvider: queryArg.fileSystemProvider,
                      conversationId: queryArg.conversationId,
                    },
                    {
                      subscribe: false,
                      forceRefetch: true,
                    }
                  )
                );
              }
            },
            watcher = watchFileContentsChanges(
              queryArg,
              data?.type === "directory",
              refetch,
              () => {
                isFileContentsCacheFresh(queryArg, getCacheEntry().data).then((result) => {
                  if (!result) {
                    refetch();
                  }
                });
              }
            );
          await cacheEntryRemoved;
          isRemoved = true;
          watcher.dispose();
          let binaryFileBlobUrl = getBinaryFileBlobUrl(getCacheEntry().data);
          if (binaryFileBlobUrl) {
            URL.revokeObjectURL(binaryFileBlobUrl);
          }
        },
      }),
    }),
  });
  useGetFileContentsQuery = api3.useGetFileContentsQuery;
  defaultOptions = {};
  roundingMethodMap = {
    ceil: Math.ceil,
    round: Math.round,
    floor: Math.floor,
    trunc: (value) => (value < 0 ? Math.ceil(value) : Math.floor(value)),
  };
  formatDistanceLocale = {
    lessThanXSeconds: {
      one: "less than a second",
      other: "less than {{count}} seconds",
    },
    xSeconds: {
      one: "1 second",
      other: "{{count}} seconds",
    },
    halfAMinute: "half a minute",
    lessThanXMinutes: {
      one: "less than a minute",
      other: "less than {{count}} minutes",
    },
    xMinutes: {
      one: "1 minute",
      other: "{{count}} minutes",
    },
    aboutXHours: {
      one: "about 1 hour",
      other: "about {{count}} hours",
    },
    xHours: {
      one: "1 hour",
      other: "{{count}} hours",
    },
    xDays: {
      one: "1 day",
      other: "{{count}} days",
    },
    aboutXWeeks: {
      one: "about 1 week",
      other: "about {{count}} weeks",
    },
    xWeeks: {
      one: "1 week",
      other: "{{count}} weeks",
    },
    aboutXMonths: {
      one: "about 1 month",
      other: "about {{count}} months",
    },
    xMonths: {
      one: "1 month",
      other: "{{count}} months",
    },
    aboutXYears: {
      one: "about 1 year",
      other: "about {{count}} years",
    },
    xYears: {
      one: "1 year",
      other: "{{count}} years",
    },
    overXYears: {
      one: "over 1 year",
      other: "over {{count}} years",
    },
    almostXYears: {
      one: "almost 1 year",
      other: "almost {{count}} years",
    },
  };
  formatRelativeLocale = {
    lastWeek: "'last' eeee 'at' p",
    yesterday: "'yesterday at' p",
    today: "'today at' p",
    tomorrow: "'tomorrow at' p",
    nextWeek: "eeee 'at' p",
    other: "P",
  };
  enUS = {
    code: "en-US",
    formatDistance: (token, count, options) => {
      token = formatDistanceLocale[token];
      count =
        typeof token === "string"
          ? token
          : count === 1
            ? token.one
            : token.other.replace("{{count}}", count.toString());
      return options?.addSuffix
        ? options.comparison && options.comparison > 0
          ? "in " + count
          : count + " ago"
        : count;
    },
    formatLong: {
      date: buildFormatLongFn({
        formats: {
          full: "EEEE, MMMM do, y",
          long: "MMMM do, y",
          medium: "MMM d, y",
          short: "MM/dd/yyyy",
        },
        defaultWidth: "full",
      }),
      time: buildFormatLongFn({
        formats: {
          full: "h:mm:ss a zzzz",
          long: "h:mm:ss a z",
          medium: "h:mm:ss a",
          short: "h:mm a",
        },
        defaultWidth: "full",
      }),
      dateTime: buildFormatLongFn({
        formats: {
          full: "{{date}} 'at' {{time}}",
          long: "{{date}} 'at' {{time}}",
          medium: "{{date}}, {{time}}",
          short: "{{date}}, {{time}}",
        },
        defaultWidth: "full",
      }),
    },
    formatRelative: (token) => formatRelativeLocale[token],
    localize: {
      ordinalNumber: (dirtyNumber) => {
        dirtyNumber = Number(dirtyNumber);
        var rem100 = dirtyNumber % 100;
        if (rem100 > 20 || rem100 < 10)
          switch (rem100 % 10) {
            case 1:
              return dirtyNumber + "st";
            case 2:
              return dirtyNumber + "nd";
            case 3:
              return dirtyNumber + "rd";
          }
        return dirtyNumber + "th";
      },
      era: buildLocalizeFn({
        values: {
          narrow: ["B", "A"],
          abbreviated: ["BC", "AD"],
          wide: ["Before Christ", "Anno Domini"],
        },
        defaultWidth: "wide",
      }),
      quarter: buildLocalizeFn({
        values: {
          narrow: ["1", "2", "3", "4"],
          abbreviated: ["Q1", "Q2", "Q3", "Q4"],
          wide: ["1st quarter", "2nd quarter", "3rd quarter", "4th quarter"],
        },
        defaultWidth: "wide",
        argumentCallback: (quarter) => quarter - 1,
      }),
      month: buildLocalizeFn({
        values: {
          narrow: "JFMAMJJASOND".split(""),
          abbreviated: "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" "),
          wide: "January February March April May June July August September October November December".split(
            " "
          ),
        },
        defaultWidth: "wide",
      }),
      day: buildLocalizeFn({
        values: {
          narrow: "SMTWTFS".split(""),
          short: "Su Mo Tu We Th Fr Sa".split(" "),
          abbreviated: "Sun Mon Tue Wed Thu Fri Sat".split(" "),
          wide: "Sunday Monday Tuesday Wednesday Thursday Friday Saturday".split(" "),
        },
        defaultWidth: "wide",
      }),
      dayPeriod: buildLocalizeFn({
        values: {
          narrow: {
            am: "a",
            pm: "p",
            midnight: "mi",
            noon: "n",
            morning: "morning",
            afternoon: "afternoon",
            evening: "evening",
            night: "night",
          },
          abbreviated: {
            am: "AM",
            pm: "PM",
            midnight: "midnight",
            noon: "noon",
            morning: "morning",
            afternoon: "afternoon",
            evening: "evening",
            night: "night",
          },
          wide: {
            am: "a.m.",
            pm: "p.m.",
            midnight: "midnight",
            noon: "noon",
            morning: "morning",
            afternoon: "afternoon",
            evening: "evening",
            night: "night",
          },
        },
        defaultWidth: "wide",
        formattingValues: {
          narrow: {
            am: "a",
            pm: "p",
            midnight: "mi",
            noon: "n",
            morning: "in the morning",
            afternoon: "in the afternoon",
            evening: "in the evening",
            night: "at night",
          },
          abbreviated: {
            am: "AM",
            pm: "PM",
            midnight: "midnight",
            noon: "noon",
            morning: "in the morning",
            afternoon: "in the afternoon",
            evening: "in the evening",
            night: "at night",
          },
          wide: {
            am: "a.m.",
            pm: "p.m.",
            midnight: "midnight",
            noon: "noon",
            morning: "in the morning",
            afternoon: "in the afternoon",
            evening: "in the evening",
            night: "at night",
          },
        },
        defaultFormattingWidth: "wide",
      }),
    },
    match: {
      ordinalNumber: (function (args) {
        return (rest, options = {}) => {
          var matchResult = rest.match(args.matchPattern);
          if (!matchResult) return null;
          matchResult = matchResult[0];
          var value = rest.match(args.parsePattern);
          if (!value) return null;
          value = args.valueCallback ? args.valueCallback(value[0]) : value[0];
          value = options.valueCallback ? options.valueCallback(value) : value;
          rest = rest.slice(matchResult.length);
          return {
            value: value,
            rest: rest,
          };
        };
      })({
        matchPattern: /^(\d+)(th|st|nd|rd)?/i,
        parsePattern: /\d+/i,
        valueCallback: (matchedString) => parseInt(matchedString, 10),
      }),
      era: buildMatchFn({
        matchPatterns: {
          narrow: /^(b|a)/i,
          abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
          wide: /^(before christ|before common era|anno domini|common era)/i,
        },
        defaultMatchWidth: "wide",
        parsePatterns: {
          any: [/^b/i, /^(a|c)/i],
        },
        defaultParseWidth: "any",
      }),
      quarter: buildMatchFn({
        matchPatterns: {
          narrow: /^[1234]/i,
          abbreviated: /^q[1234]/i,
          wide: /^[1234](th|st|nd|rd)? quarter/i,
        },
        defaultMatchWidth: "wide",
        parsePatterns: {
          any: [/1/i, /2/i, /3/i, /4/i],
        },
        defaultParseWidth: "any",
        valueCallback: (index) => index + 1,
      }),
      month: buildMatchFn({
        matchPatterns: {
          narrow: /^[jfmasond]/i,
          abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
          wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i,
        },
        defaultMatchWidth: "wide",
        parsePatterns: {
          narrow: [
            /^j/i,
            /^f/i,
            /^m/i,
            /^a/i,
            /^m/i,
            /^j/i,
            /^j/i,
            /^a/i,
            /^s/i,
            /^o/i,
            /^n/i,
            /^d/i,
          ],
          any: [
            /^ja/i,
            /^f/i,
            /^mar/i,
            /^ap/i,
            /^may/i,
            /^jun/i,
            /^jul/i,
            /^au/i,
            /^s/i,
            /^o/i,
            /^n/i,
            /^d/i,
          ],
        },
        defaultParseWidth: "any",
      }),
      day: buildMatchFn({
        matchPatterns: {
          narrow: /^[smtwf]/i,
          short: /^(su|mo|tu|we|th|fr|sa)/i,
          abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
          wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i,
        },
        defaultMatchWidth: "wide",
        parsePatterns: {
          narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
          any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i],
        },
        defaultParseWidth: "any",
      }),
      dayPeriod: buildMatchFn({
        matchPatterns: {
          narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
          any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i,
        },
        defaultMatchWidth: "any",
        parsePatterns: {
          any: {
            am: /^a/i,
            pm: /^p/i,
            midnight: /^mi/i,
            noon: /^no/i,
            morning: /morning/i,
            afternoon: /afternoon/i,
            evening: /evening/i,
            night: /night/i,
          },
        },
        defaultParseWidth: "any",
      }),
    },
    options: {
      weekStartsOn: 0,
      firstWeekContainsDate: 1,
    },
  };
  Setter = class {
    validate() {
      return true;
    }
  };
  ValueSetter = class extends Setter {
    constructor(value, validateValue, setValue, priority) {
      super();
      this.value = value;
      this.validateValue = validateValue;
      this.setValue = setValue;
      this.priority = priority;
    }
    validate(utcDate, options) {
      return this.validateValue(utcDate, this.value, options);
    }
    set(utcDate, flags, options) {
      return this.setValue(utcDate, flags, this.value, options);
    }
  };
  Parser = class {
    run(dateString, token, match, options) {
      return (dateString = this.parse(dateString, token, match, options))
        ? {
            setter: new ValueSetter(dateString.value, this.validate, this.set, this.priority),
            rest: dateString.rest,
          }
        : null;
    }
    validate() {
      return true;
    }
  };
  monthNumericPattern = /^(1[0-2]|0?\d)/;
  dateNumericPattern = /^(3[0-1]|[0-2]?\d)/;
  dayOfYearNumericPattern = /^(36[0-6]|3[0-5]\d|[0-2]?\d?\d)/;
  weekNumericPattern = /^(5[0-3]|[0-4]?\d)/;
  hour23hPattern = /^(2[0-3]|[0-1]?\d)/;
  hour24hPattern = /^(2[0-4]|[0-1]?\d)/;
  hour11hPattern = /^(1[0-1]|0?\d)/;
  hour12hPattern = /^(1[0-2]|0?\d)/;
  minutePattern = /^[0-5]?\d/;
  secondPattern = /^[0-5]?\d/;
  singleDigitPattern = /^\d/;
  twoDigitsPattern = /^\d{1,2}/;
  threeDigitsPattern = /^\d{1,3}/;
  fourDigitsPattern = /^\d{1,4}/;
  anyDigitsSignedPattern = /^-?\d+/;
  singleDigitSignedPattern = /^-?\d/;
  twoDigitsSignedPattern = /^-?\d{1,2}/;
  threeDigitsSignedPattern = /^-?\d{1,3}/;
  fourDigitsSignedPattern = /^-?\d{1,4}/;
  timezoneBasicOptionalMinutes = /^([+-])(\d{2})(\d{2})?|Z/;
  basicTimezonePattern = /^([+-])(\d{2})(\d{2})|Z/;
  basicOptionalSecondsTimezonePattern = /^([+-])(\d{2})(\d{2})((\d{2}))?|Z/;
  timezoneExtended = /^([+-])(\d{2}):(\d{2})|Z/;
  timezoneExtendedOptionalSeconds = /^([+-])(\d{2}):(\d{2})(:(\d{2}))?|Z/;
  AMPMMidnightParser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 80;
    }
    parse(dateString, token, match) {
      switch (token) {
        case "b":
        case "bb":
        case "bbb":
          return (
            match.dayPeriod(dateString, {
              width: "abbreviated",
              context: "formatting",
            }) ||
            match.dayPeriod(dateString, {
              width: "narrow",
              context: "formatting",
            })
          );
        case "bbbbb":
          return match.dayPeriod(dateString, {
            width: "narrow",
            context: "formatting",
          });
        default:
          return (
            match.dayPeriod(dateString, {
              width: "wide",
              context: "formatting",
            }) ||
            match.dayPeriod(dateString, {
              width: "abbreviated",
              context: "formatting",
            }) ||
            match.dayPeriod(dateString, {
              width: "narrow",
              context: "formatting",
            })
          );
      }
    }
    set(date, flags, value) {
      date.setUTCHours(dayPeriodToHours(value), 0, 0, 0);
      return date;
    }
  };
  AMPMParser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 80;
    }
    parse(dateString, token, match) {
      switch (token) {
        case "a":
        case "aa":
        case "aaa":
          return (
            match.dayPeriod(dateString, {
              width: "abbreviated",
              context: "formatting",
            }) ||
            match.dayPeriod(dateString, {
              width: "narrow",
              context: "formatting",
            })
          );
        case "aaaaa":
          return match.dayPeriod(dateString, {
            width: "narrow",
            context: "formatting",
          });
        default:
          return (
            match.dayPeriod(dateString, {
              width: "wide",
              context: "formatting",
            }) ||
            match.dayPeriod(dateString, {
              width: "abbreviated",
              context: "formatting",
            }) ||
            match.dayPeriod(dateString, {
              width: "narrow",
              context: "formatting",
            })
          );
      }
    }
    set(date, flags, value) {
      date.setUTCHours(dayPeriodToHours(value), 0, 0, 0);
      return date;
    }
  };
  DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  DAYS_IN_MONTH_LEAP_YEAR = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  DateParser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 90;
    }
    parse(dateString, token, match) {
      switch (token) {
        case "d":
          return parseNumericPattern(dateNumericPattern, dateString);
        case "do":
          return match.ordinalNumber(dateString, {
            unit: "date",
          });
        default:
          return parseNDigits(token.length, dateString);
      }
    }
    validate(date, value) {
      var uTCMonth = date.getUTCMonth();
      return isLeapYearIndex(date.getUTCFullYear())
        ? value >= 1 && value <= DAYS_IN_MONTH_LEAP_YEAR[uTCMonth]
        : value >= 1 && value <= DAYS_IN_MONTH[uTCMonth];
    }
    set(date, flags, value) {
      date.setUTCDate(value);
      date.setUTCHours(0, 0, 0, 0);
      return date;
    }
  };
  DayOfYearParser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 90;
    }
    parse(dateString, token, match) {
      switch (token) {
        case "D":
        case "DD":
          return parseNumericPattern(dayOfYearNumericPattern, dateString);
        case "Do":
          return match.ordinalNumber(dateString, {
            unit: "date",
          });
        default:
          return parseNDigits(token.length, dateString);
      }
    }
    validate(date, value) {
      return isLeapYearIndex(date.getUTCFullYear())
        ? value >= 1 && value <= 366
        : value >= 1 && value <= 365;
    }
    set(date, flags, value) {
      date.setUTCMonth(0, value);
      date.setUTCHours(0, 0, 0, 0);
      return date;
    }
  };
  DayParser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 90;
    }
    parse(dateString, token, match) {
      switch (token) {
        case "E":
        case "EE":
        case "EEE":
          return (
            match.day(dateString, {
              width: "abbreviated",
              context: "formatting",
            }) ||
            match.day(dateString, {
              width: "short",
              context: "formatting",
            }) ||
            match.day(dateString, {
              width: "narrow",
              context: "formatting",
            })
          );
        case "EEEEE":
          return match.day(dateString, {
            width: "narrow",
            context: "formatting",
          });
        case "EEEEEE":
          return (
            match.day(dateString, {
              width: "short",
              context: "formatting",
            }) ||
            match.day(dateString, {
              width: "narrow",
              context: "formatting",
            })
          );
        default:
          return (
            match.day(dateString, {
              width: "wide",
              context: "formatting",
            }) ||
            match.day(dateString, {
              width: "abbreviated",
              context: "formatting",
            }) ||
            match.day(dateString, {
              width: "short",
              context: "formatting",
            }) ||
            match.day(dateString, {
              width: "narrow",
              context: "formatting",
            })
          );
      }
    }
    validate(date, day) {
      return day >= 0 && day <= 6;
    }
    set(date, flags, day, options) {
      date = setUTCDay(date, day, options);
      date.setUTCHours(0, 0, 0, 0);
      return date;
    }
  };
  DayPeriodParser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 80;
    }
    parse(dateString, token, match) {
      switch (token) {
        case "B":
        case "BB":
        case "BBB":
          return (
            match.dayPeriod(dateString, {
              width: "abbreviated",
              context: "formatting",
            }) ||
            match.dayPeriod(dateString, {
              width: "narrow",
              context: "formatting",
            })
          );
        case "BBBBB":
          return match.dayPeriod(dateString, {
            width: "narrow",
            context: "formatting",
          });
        default:
          return (
            match.dayPeriod(dateString, {
              width: "wide",
              context: "formatting",
            }) ||
            match.dayPeriod(dateString, {
              width: "abbreviated",
              context: "formatting",
            }) ||
            match.dayPeriod(dateString, {
              width: "narrow",
              context: "formatting",
            })
          );
      }
    }
    set(date, flags, dayPeriod) {
      date.setUTCHours(dayPeriodToHours(dayPeriod), 0, 0, 0);
      return date;
    }
  };
  ExtendedYearParser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 130;
    }
    parse(dateString, token) {
      return token === "u"
        ? parseNDigitsSigned(4, dateString)
        : parseNDigitsSigned(token.length, dateString);
    }
    set(date, flags, year) {
      date.setUTCFullYear(year, 0, 1);
      date.setUTCHours(0, 0, 0, 0);
      return date;
    }
  };
  FractionOfSecondParser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 30;
    }
    parse(dateString, token) {
      return mapValue(parseNDigits(token.length, dateString), (fraction) =>
        Math.floor(fraction * Math.pow(10, -token.length + 3))
      );
    }
    set(date, flags, milliseconds) {
      date.setUTCMilliseconds(milliseconds);
      return date;
    }
  };
  Hour0to11Parser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 70;
    }
    parse(dateString, token, match) {
      switch (token) {
        case "K":
          return parseNumericPattern(hour11hPattern, dateString);
        case "Ko":
          return match.ordinalNumber(dateString, {
            unit: "hour",
          });
        default:
          return parseNDigits(token.length, dateString);
      }
    }
    validate(date, hours) {
      return hours >= 0 && hours <= 11;
    }
    set(date, flags, hours) {
      if (date.getUTCHours() >= 12 && hours < 12) {
        date.setUTCHours(hours + 12, 0, 0, 0);
      } else {
        date.setUTCHours(hours, 0, 0, 0);
      }
      return date;
    }
  };
  Hour0To23Parser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 70;
    }
    parse(dateString, token, match) {
      switch (token) {
        case "H":
          return parseNumericPattern(hour23hPattern, dateString);
        case "Ho":
          return match.ordinalNumber(dateString, {
            unit: "hour",
          });
        default:
          return parseNDigits(token.length, dateString);
      }
    }
    validate(date, hours) {
      return hours >= 0 && hours <= 23;
    }
    set(date, flags, hours) {
      date.setUTCHours(hours, 0, 0, 0);
      return date;
    }
  };
  Hour1To24Parser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 70;
    }
    parse(dateString, token, match) {
      switch (token) {
        case "k":
          return parseNumericPattern(hour24hPattern, dateString);
        case "ko":
          return match.ordinalNumber(dateString, {
            unit: "hour",
          });
        default:
          return parseNDigits(token.length, dateString);
      }
    }
    validate(date, hours) {
      return hours >= 1 && hours <= 24;
    }
    set(date, flags, hours) {
      date.setUTCHours(hours <= 24 ? hours % 24 : hours, 0, 0, 0);
      return date;
    }
  };
  Hour1to12Parser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 70;
    }
    parse(dateString, token, match) {
      switch (token) {
        case "h":
          return parseNumericPattern(hour12hPattern, dateString);
        case "ho":
          return match.ordinalNumber(dateString, {
            unit: "hour",
          });
        default:
          return parseNDigits(token.length, dateString);
      }
    }
    validate(date, hours) {
      return hours >= 1 && hours <= 12;
    }
    set(date, flags, hours) {
      var isPM = date.getUTCHours() >= 12;
      if (isPM && hours < 12) {
        date.setUTCHours(hours + 12, 0, 0, 0);
      } else {
        if (isPM || hours !== 12) {
          date.setUTCHours(hours, 0, 0, 0);
        } else {
          date.setUTCHours(0, 0, 0, 0);
        }
      }
      return date;
    }
  };
  ISODayParser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 90;
    }
    parse(dateString, token, match) {
      var toIsoDay = (day) => (day === 0 ? 7 : day);
      switch (token) {
        case "i":
        case "ii":
          return parseNDigits(token.length, dateString);
        case "io":
          return match.ordinalNumber(dateString, {
            unit: "day",
          });
        case "iii":
          return mapValue(
            match.day(dateString, {
              width: "abbreviated",
              context: "formatting",
            }) ||
              match.day(dateString, {
                width: "short",
                context: "formatting",
              }) ||
              match.day(dateString, {
                width: "narrow",
                context: "formatting",
              }),
            toIsoDay
          );
        case "iiiii":
          return mapValue(
            match.day(dateString, {
              width: "narrow",
              context: "formatting",
            }),
            toIsoDay
          );
        case "iiiiii":
          return mapValue(
            match.day(dateString, {
              width: "short",
              context: "formatting",
            }) ||
              match.day(dateString, {
                width: "narrow",
                context: "formatting",
              }),
            toIsoDay
          );
        default:
          return mapValue(
            match.day(dateString, {
              width: "wide",
              context: "formatting",
            }) ||
              match.day(dateString, {
                width: "abbreviated",
                context: "formatting",
              }) ||
              match.day(dateString, {
                width: "short",
                context: "formatting",
              }) ||
              match.day(dateString, {
                width: "narrow",
                context: "formatting",
              }),
            toIsoDay
          );
      }
    }
    validate(date, isoDay) {
      return isoDay >= 1 && isoDay <= 7;
    }
    set(date, flags, isoDay) {
      date = setUTCISODay(date, isoDay);
      date.setUTCHours(0, 0, 0, 0);
      return date;
    }
  };
  ISOTimezoneParser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 10;
    }
    parse(dateString, token) {
      switch (token) {
        case "x":
          return parseTimezonePattern(timezoneBasicOptionalMinutes, dateString);
        case "xx":
          return parseTimezonePattern(basicTimezonePattern, dateString);
        case "xxxx":
          return parseTimezonePattern(basicOptionalSecondsTimezonePattern, dateString);
        case "xxxxx":
          return parseTimezonePattern(timezoneExtendedOptionalSeconds, dateString);
        default:
          return parseTimezonePattern(timezoneExtended, dateString);
      }
    }
    set(date, flags, offsetMs) {
      return flags.timestampIsSet ? date : new Date(date.getTime() - offsetMs);
    }
  };
  ISOTimezoneWithZParser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 10;
    }
    parse(dateString, token) {
      switch (token) {
        case "X":
          return parseTimezonePattern(timezoneBasicOptionalMinutes, dateString);
        case "XX":
          return parseTimezonePattern(basicTimezonePattern, dateString);
        case "XXXX":
          return parseTimezonePattern(basicOptionalSecondsTimezonePattern, dateString);
        case "XXXXX":
          return parseTimezonePattern(timezoneExtendedOptionalSeconds, dateString);
        default:
          return parseTimezonePattern(timezoneExtended, dateString);
      }
    }
    set(date, flags, offsetMs) {
      return flags.timestampIsSet ? date : new Date(date.getTime() - offsetMs);
    }
  };
  ISOWeekParser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 100;
    }
    parse(dateString, token, match) {
      switch (token) {
        case "I":
          return parseNumericPattern(weekNumericPattern, dateString);
        case "Io":
          return match.ordinalNumber(dateString, {
            unit: "week",
          });
        default:
          return parseNDigits(token.length, dateString);
      }
    }
    validate(date, week) {
      return week >= 1 && week <= 53;
    }
    set(date, flags, week) {
      return startOfUTCISOWeek(setUTCISOWeek(date, week));
    }
  };
  ISOWeekYearParser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 130;
    }
    parse(dateString, token) {
      return token === "R"
        ? parseNDigitsSigned(4, dateString)
        : parseNDigitsSigned(token.length, dateString);
    }
    set(inputDate, flags, isoWeekYear) {
      var date = new Date(0);
      date.setUTCFullYear(isoWeekYear, 0, 4);
      date.setUTCHours(0, 0, 0, 0);
      return startOfUTCISOWeek(date);
    }
  };
  LocalDayParser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 90;
    }
    parse(dateString, token, match, options) {
      var normalizeDay = (day) =>
        ((day + options.weekStartsOn + 6) % 7) + Math.floor((day - 1) / 7) * 7;
      switch (token) {
        case "e":
        case "ee":
          return mapValue(parseNDigits(token.length, dateString), normalizeDay);
        case "eo":
          return mapValue(
            match.ordinalNumber(dateString, {
              unit: "day",
            }),
            normalizeDay
          );
        case "eee":
          return (
            match.day(dateString, {
              width: "abbreviated",
              context: "formatting",
            }) ||
            match.day(dateString, {
              width: "short",
              context: "formatting",
            }) ||
            match.day(dateString, {
              width: "narrow",
              context: "formatting",
            })
          );
        case "eeeee":
          return match.day(dateString, {
            width: "narrow",
            context: "formatting",
          });
        case "eeeeee":
          return (
            match.day(dateString, {
              width: "short",
              context: "formatting",
            }) ||
            match.day(dateString, {
              width: "narrow",
              context: "formatting",
            })
          );
        default:
          return (
            match.day(dateString, {
              width: "wide",
              context: "formatting",
            }) ||
            match.day(dateString, {
              width: "abbreviated",
              context: "formatting",
            }) ||
            match.day(dateString, {
              width: "short",
              context: "formatting",
            }) ||
            match.day(dateString, {
              width: "narrow",
              context: "formatting",
            })
          );
      }
    }
    validate(date, day) {
      return day >= 0 && day <= 6;
    }
    set(date, flags, day, options) {
      date = setUTCDay(date, day, options);
      date.setUTCHours(0, 0, 0, 0);
      return date;
    }
  };
  LocalWeekParser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 100;
    }
    parse(dateString, token, match) {
      switch (token) {
        case "w":
          return parseNumericPattern(weekNumericPattern, dateString);
        case "wo":
          return match.ordinalNumber(dateString, {
            unit: "week",
          });
        default:
          return parseNDigits(token.length, dateString);
      }
    }
    validate(date, week) {
      return week >= 1 && week <= 53;
    }
    set(date, flags, week, options) {
      return startOfUTCWeek(setUTCWeek(date, week, options), options);
    }
  };
  LocalWeekYearParser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 130;
    }
    parse(dateString, token, match) {
      var toYearValue = (year) => ({
        year: year,
        isTwoDigitYear: token === "YY",
      });
      switch (token) {
        case "Y":
          return mapValue(parseNDigits(4, dateString), toYearValue);
        case "Yo":
          return mapValue(
            match.ordinalNumber(dateString, {
              unit: "year",
            }),
            toYearValue
          );
        default:
          return mapValue(parseNDigits(token.length, dateString), toYearValue);
      }
    }
    validate(date, parsedYear) {
      return parsedYear.isTwoDigitYear || parsedYear.year > 0;
    }
    set(date, flags, parsedYear, options) {
      var uTCWeekYear = getUTCWeekYear(date, options);
      if (parsedYear.isTwoDigitYear) {
        date.setUTCFullYear(
          normalizeTwoDigitYear(parsedYear.year, uTCWeekYear),
          0,
          options.firstWeekContainsDate
        );
        date.setUTCHours(0, 0, 0, 0);
        return startOfUTCWeek(date, options);
      }
      date.setUTCFullYear(
        "era" in flags && flags.era !== 1 ? 1 - parsedYear.year : parsedYear.year,
        0,
        options.firstWeekContainsDate
      );
      date.setUTCHours(0, 0, 0, 0);
      return startOfUTCWeek(date, options);
    }
  };
  MinuteParser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 60;
    }
    parse(dateString, token, match) {
      switch (token) {
        case "m":
          return parseNumericPattern(minutePattern, dateString);
        case "mo":
          return match.ordinalNumber(dateString, {
            unit: "minute",
          });
        default:
          return parseNDigits(token.length, dateString);
      }
    }
    validate(date, minutes) {
      return minutes >= 0 && minutes <= 59;
    }
    set(date, flags, minutes) {
      date.setUTCMinutes(minutes, 0, 0);
      return date;
    }
  };
  MonthParser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 110;
    }
    parse(dateString, token, match) {
      var toZeroBasedMonth = (month) => month - 1;
      switch (token) {
        case "M":
          return mapValue(parseNumericPattern(monthNumericPattern, dateString), toZeroBasedMonth);
        case "MM":
          return mapValue(parseNDigits(2, dateString), toZeroBasedMonth);
        case "Mo":
          return mapValue(
            match.ordinalNumber(dateString, {
              unit: "month",
            }),
            toZeroBasedMonth
          );
        case "MMM":
          return (
            match.month(dateString, {
              width: "abbreviated",
              context: "formatting",
            }) ||
            match.month(dateString, {
              width: "narrow",
              context: "formatting",
            })
          );
        case "MMMMM":
          return match.month(dateString, {
            width: "narrow",
            context: "formatting",
          });
        default:
          return (
            match.month(dateString, {
              width: "wide",
              context: "formatting",
            }) ||
            match.month(dateString, {
              width: "abbreviated",
              context: "formatting",
            }) ||
            match.month(dateString, {
              width: "narrow",
              context: "formatting",
            })
          );
      }
    }
    validate(date, month) {
      return month >= 0 && month <= 11;
    }
    set(date, flags, month) {
      date.setUTCMonth(month, 1);
      date.setUTCHours(0, 0, 0, 0);
      return date;
    }
  };
  QuarterParser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 120;
    }
    parse(dateString, token, match) {
      switch (token) {
        case "Q":
        case "QQ":
          return parseNDigits(token.length, dateString);
        case "Qo":
          return match.ordinalNumber(dateString, {
            unit: "quarter",
          });
        case "QQQ":
          return (
            match.quarter(dateString, {
              width: "abbreviated",
              context: "formatting",
            }) ||
            match.quarter(dateString, {
              width: "narrow",
              context: "formatting",
            })
          );
        case "QQQQQ":
          return match.quarter(dateString, {
            width: "narrow",
            context: "formatting",
          });
        default:
          return (
            match.quarter(dateString, {
              width: "wide",
              context: "formatting",
            }) ||
            match.quarter(dateString, {
              width: "abbreviated",
              context: "formatting",
            }) ||
            match.quarter(dateString, {
              width: "narrow",
              context: "formatting",
            })
          );
      }
    }
    validate(date, quarter) {
      return quarter >= 1 && quarter <= 4;
    }
    set(date, flags, quarter) {
      date.setUTCMonth((quarter - 1) * 3, 1);
      date.setUTCHours(0, 0, 0, 0);
      return date;
    }
  };
  SecondParser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 50;
    }
    parse(dateString, token, match) {
      switch (token) {
        case "s":
          return parseNumericPattern(secondPattern, dateString);
        case "so":
          return match.ordinalNumber(dateString, {
            unit: "second",
          });
        default:
          return parseNDigits(token.length, dateString);
      }
    }
    validate(date, seconds) {
      return seconds >= 0 && seconds <= 59;
    }
    set(date, flags, seconds) {
      date.setUTCSeconds(seconds, 0);
      return date;
    }
  };
  StandAloneLocalDayParser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 90;
    }
    parse(dateString, token, match, options) {
      var normalizeDay = (day) =>
        ((day + options.weekStartsOn + 6) % 7) + Math.floor((day - 1) / 7) * 7;
      switch (token) {
        case "c":
        case "cc":
          return mapValue(parseNDigits(token.length, dateString), normalizeDay);
        case "co":
          return mapValue(
            match.ordinalNumber(dateString, {
              unit: "day",
            }),
            normalizeDay
          );
        case "ccc":
          return (
            match.day(dateString, {
              width: "abbreviated",
              context: "standalone",
            }) ||
            match.day(dateString, {
              width: "short",
              context: "standalone",
            }) ||
            match.day(dateString, {
              width: "narrow",
              context: "standalone",
            })
          );
        case "ccccc":
          return match.day(dateString, {
            width: "narrow",
            context: "standalone",
          });
        case "cccccc":
          return (
            match.day(dateString, {
              width: "short",
              context: "standalone",
            }) ||
            match.day(dateString, {
              width: "narrow",
              context: "standalone",
            })
          );
        default:
          return (
            match.day(dateString, {
              width: "wide",
              context: "standalone",
            }) ||
            match.day(dateString, {
              width: "abbreviated",
              context: "standalone",
            }) ||
            match.day(dateString, {
              width: "short",
              context: "standalone",
            }) ||
            match.day(dateString, {
              width: "narrow",
              context: "standalone",
            })
          );
      }
    }
    validate(date, day) {
      return day >= 0 && day <= 6;
    }
    set(date, flags, day, options) {
      date = setUTCDay(date, day, options);
      date.setUTCHours(0, 0, 0, 0);
      return date;
    }
  };
  StandAloneMonthParser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 110;
    }
    parse(dateString, token, match) {
      var toZeroBasedMonth = (month) => month - 1;
      switch (token) {
        case "L":
          return mapValue(parseNumericPattern(monthNumericPattern, dateString), toZeroBasedMonth);
        case "LL":
          return mapValue(parseNDigits(2, dateString), toZeroBasedMonth);
        case "Lo":
          return mapValue(
            match.ordinalNumber(dateString, {
              unit: "month",
            }),
            toZeroBasedMonth
          );
        case "LLL":
          return (
            match.month(dateString, {
              width: "abbreviated",
              context: "standalone",
            }) ||
            match.month(dateString, {
              width: "narrow",
              context: "standalone",
            })
          );
        case "LLLLL":
          return match.month(dateString, {
            width: "narrow",
            context: "standalone",
          });
        default:
          return (
            match.month(dateString, {
              width: "wide",
              context: "standalone",
            }) ||
            match.month(dateString, {
              width: "abbreviated",
              context: "standalone",
            }) ||
            match.month(dateString, {
              width: "narrow",
              context: "standalone",
            })
          );
      }
    }
    validate(date, month) {
      return month >= 0 && month <= 11;
    }
    set(date, flags, month) {
      date.setUTCMonth(month, 1);
      date.setUTCHours(0, 0, 0, 0);
      return date;
    }
  };
  StandAloneQuarterParser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 120;
    }
    parse(dateString, token, match) {
      switch (token) {
        case "q":
        case "qq":
          return parseNDigits(token.length, dateString);
        case "qo":
          return match.ordinalNumber(dateString, {
            unit: "quarter",
          });
        case "qqq":
          return (
            match.quarter(dateString, {
              width: "abbreviated",
              context: "standalone",
            }) ||
            match.quarter(dateString, {
              width: "narrow",
              context: "standalone",
            })
          );
        case "qqqqq":
          return match.quarter(dateString, {
            width: "narrow",
            context: "standalone",
          });
        default:
          return (
            match.quarter(dateString, {
              width: "wide",
              context: "standalone",
            }) ||
            match.quarter(dateString, {
              width: "abbreviated",
              context: "standalone",
            }) ||
            match.quarter(dateString, {
              width: "narrow",
              context: "standalone",
            })
          );
      }
    }
    validate(date, quarter) {
      return quarter >= 1 && quarter <= 4;
    }
    set(date, flags, quarter) {
      date.setUTCMonth((quarter - 1) * 3, 1);
      date.setUTCHours(0, 0, 0, 0);
      return date;
    }
  };
  TimestampMillisecondsParser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 20;
    }
    parse(dateString) {
      return parseNumericPattern(anyDigitsSignedPattern, dateString);
    }
    set(date, flags, timestampMs) {
      return [
        new Date(timestampMs),
        {
          timestampIsSet: true,
        },
      ];
    }
  };
  TimestampSecondsParser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 40;
    }
    parse(dateString) {
      return parseNumericPattern(anyDigitsSignedPattern, dateString);
    }
    set(date, flags, timestampSeconds) {
      return [
        new Date(timestampSeconds * 1e3),
        {
          timestampIsSet: true,
        },
      ];
    }
  };
  YearParser = class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 130;
    }
    parse(dateString, token, match) {
      var toYearValue = (year) => ({
        year: year,
        isTwoDigitYear: token === "yy",
      });
      switch (token) {
        case "y":
          return mapValue(parseNDigits(4, dateString), toYearValue);
        case "yo":
          return mapValue(
            match.ordinalNumber(dateString, {
              unit: "year",
            }),
            toYearValue
          );
        default:
          return mapValue(parseNDigits(token.length, dateString), toYearValue);
      }
    }
    validate(date, parsedYear) {
      return parsedYear.isTwoDigitYear || parsedYear.year > 0;
    }
    set(date, flags, parsedYear) {
      var uTCFullYear = date.getUTCFullYear();
      if (parsedYear.isTwoDigitYear) {
        date.setUTCFullYear(normalizeTwoDigitYear(parsedYear.year, uTCFullYear), 0, 1);
        date.setUTCHours(0, 0, 0, 0);
        return date;
      }
      date.setUTCFullYear(
        "era" in flags && flags.era !== 1 ? 1 - parsedYear.year : parsedYear.year,
        0,
        1
      );
      date.setUTCHours(0, 0, 0, 0);
      return date;
    }
  };
  new (class extends Parser {
    constructor() {
      super(...arguments);
      this.priority = 140;
    }
    parse(dateString, token, match) {
      switch (token) {
        case "G":
        case "GG":
        case "GGG":
          return (
            match.era(dateString, {
              width: "abbreviated",
            }) ||
            match.era(dateString, {
              width: "narrow",
            })
          );
        case "GGGGG":
          return match.era(dateString, {
            width: "narrow",
          });
        default:
          return (
            match.era(dateString, {
              width: "wide",
            }) ||
            match.era(dateString, {
              width: "abbreviated",
            }) ||
            match.era(dateString, {
              width: "narrow",
            })
          );
      }
    }
    set(date, flags, era) {
      flags.era = era;
      date.setUTCFullYear(era, 0, 1);
      date.setUTCHours(0, 0, 0, 0);
      return date;
    }
  })();
  new YearParser();
  new LocalWeekYearParser();
  new ISOWeekYearParser();
  new ExtendedYearParser();
  new QuarterParser();
  new StandAloneQuarterParser();
  new MonthParser();
  new StandAloneMonthParser();
  new LocalWeekParser();
  new ISOWeekParser();
  new DateParser();
  new DayOfYearParser();
  new DayParser();
  new LocalDayParser();
  new StandAloneLocalDayParser();
  new ISODayParser();
  new AMPMParser();
  new AMPMMidnightParser();
  new DayPeriodParser();
  new Hour1to12Parser();
  new Hour0To23Parser();
  new Hour0to11Parser();
  new Hour1To24Parser();
  new MinuteParser();
  new SecondParser();
  new FractionOfSecondParser();
  new ISOTimezoneWithZParser();
  new ISOTimezoneParser();
  new TimestampSecondsParser();
  new TimestampMillisecondsParser();
  formatCompactRelativeTime = (date) => {
    date = formatDistanceToNowStrict(date);
    if (date.endsWith("second") || date.endsWith("seconds")) return "now";
    var unitMap = {
      hour: "h",
      day: "d",
      week: "w",
      month: "mo",
      year: "y",
      minute: "m",
    };
    for (let [unit, suffix] of Object.entries(unitMap)) {
      unitMap = unit;
      let shortSuffix = suffix;
      if (date.endsWith(` ${unitMap}s`) || date.endsWith(` ${unitMap}`))
        return date.replace(new RegExp(`\\s*${unitMap}s?$`), shortSuffix);
    }
    return date;
  };
  formatRelativeTimeAgo = (date) => {
    date = formatCompactRelativeTime(date);
    return date === "now" ? "just now" : `${date} ago`;
  };
  dateTimeFormat = new Intl.DateTimeFormat(undefined, {
    dateStyle: "long",
    timeStyle: "short",
  });
  dateTimeFormat2 = new Intl.DateTimeFormat(undefined, {
    timeStyle: "short",
  });
  formatDateOrTime = (date) =>
    isToday(date) ? dateTimeFormat2.format(date) : dateTimeFormat.format(date);
  timestampToMillis = (timestamp) => {
    if (timestamp)
      return Number(timestamp.seconds ?? 0) * 1e3 + Math.floor((timestamp.nanos ?? 0) / 1e6);
  };
  formatDuration = (durationMs) => {
    durationMs = Math.max(1, Math.floor(durationMs / 1e3));
    if (durationMs < 60) return `${durationMs}s`;
    var minutes = Math.floor(durationMs / 60);
    if (minutes < 60) return `${minutes}m`;
    durationMs = Math.floor(minutes / 60);
    var days = Math.floor(durationMs / 24);
    minutes %= 60;
    return days > 0
      ? `${days}d ${durationMs % 24}h ${minutes}m`
      : minutes > 0
        ? `${durationMs}h ${minutes}m`
        : `${durationMs}h`;
  };
  GOOGLE_CHAT_LINK_KIND_MAP = {
    [1]: "space",
    [2]: "thread",
    [3]: "message",
  };
  GOOGLE_CHAT_SPACE_TYPE_MAP = {
    [1]: "space",
    [2]: "group_chat",
    [3]: "dm",
  };
  gchatLinkLoadersWithoutContent = new WeakMap();
  gchatLinkLoadersWithContent = new WeakMap();
  weakSet4 = new WeakSet();
  api = createApi({
    reducerPath: "gchatApi",
    baseQuery: fakeBaseQuery(),
    keepUnusedDataFor: 60,
    refetchOnMountOrArgChange: 60,
    endpoints: (builder) => ({
      getGoogleChatLinkInfo: builder.query({
        serializeQueryArgs: skipAwareSerializeQueryArgs(
          ({
            spaceId: spaceId,
            threadId: threadId,
            messageId: messageId,
            includeContent: includeContent,
          }) => getGoogleChatLinkKey(spaceId, threadId, messageId, includeContent)
        ),
        queryFn: async ({
          spaceId: spaceId,
          threadId = "",
          messageId = "",
          includeContent = false,
          fetch: fetchFn,
        }) => {
          if (!spaceId)
            return {
              data: null,
            };
          try {
            return {
              data: await loadGoogleChatLinkInfo(
                fetchFn,
                {
                  spaceId: spaceId,
                  threadId: threadId,
                  messageId: messageId,
                },
                includeContent
              ),
            };
          } catch (error) {
            undefined;
            return {
              error: formatErrorMessage(error),
            };
          }
        },
      }),
    }),
  });
  patchRtkqSubscriptionActions(api);
  useGetGoogleChatLinkInfoQuery = api.useGetGoogleChatLinkInfoQuery;
  gerritBatchLoadersByFetch = new WeakMap();
  gerritApi = createApi({
    reducerPath: "gerritApi",
    baseQuery: fakeBaseQuery(),
    keepUnusedDataFor: 60,
    refetchOnMountOrArgChange: 60,
    endpoints: (builder) => ({
      getGerritChangeStatus: builder.query({
        serializeQueryArgs: skipAwareSerializeQueryArgs(
          ({ host: host, changeNumber: changeNumber }) => getGerritChangeKey(host, changeNumber)
        ),
        queryFn: async ({ host: host, changeNumber: changeNumber, fetch: fetchFn }) => {
          if (!host || !Number.isSafeInteger(changeNumber) || changeNumber <= 0)
            return {
              data: null,
            };
          try {
            return {
              data: await getGerritChangeBatchLoader(fetchFn)(
                getGerritChangeKey(host, changeNumber)
              ),
            };
          } catch (error) {
            undefined;
            return {
              error: formatErrorMessage(error),
            };
          }
        },
      }),
    }),
  });
  useGetGerritChangeStatusQuery = gerritApi.useGetGerritChangeStatusQuery;
  authRequiredPrKeys = new Set();
  unreachableCachePrimingFetch = () =>
    Promise.reject(Error("cache-priming fetch should never be called"));
  githubPrBatchLoadersByFetch = new WeakMap();
  githubApi = createApi({
    reducerPath: "githubApi",
    baseQuery: fakeBaseQuery(),
    tagTypes: ["GitHubPr"],
    keepUnusedDataFor: 60,
    refetchOnMountOrArgChange: 60,
    endpoints: (builder) => ({
      getGitHubPrStatus: builder.query({
        providesTags: ["GitHubPr"],
        serializeQueryArgs: skipAwareSerializeQueryArgs(
          ({ host: host, owner: owner, repo: repo, prNumber: prNumber }) =>
            getPullRequestKey(host, owner, repo, prNumber)
        ),
        queryFn: async (
          { host: host, owner: owner, repo: repo, prNumber: prNumber, fetch: fetchFn },
          { getState: getState }
        ) => {
          let gitHubPrUrl = parseGitHubPrUrl(`https://${host}/${owner}/${repo}/pull/${prNumber}`);
          if (!gitHubPrUrl)
            return {
              data: null,
            };
          let pullRequestKey = getPullRequestKey(
              gitHubPrUrl.hostname,
              gitHubPrUrl.owner,
              gitHubPrUrl.repo,
              gitHubPrUrl.prNumber
            ),
            data = selectGitHubPrStatusData(
              getState(),
              gitHubPrUrl.hostname,
              gitHubPrUrl.owner,
              gitHubPrUrl.repo,
              gitHubPrUrl.prNumber
            );
          try {
            let data2 = (await getGitHubPrBatchLoader(fetchFn)(pullRequestKey)) ?? null;
            if (data2?.rateLimited && data && !data.unavailableMessage)
              return {
                data: data,
              };
            trackGitHubPrAuthResolution(pullRequestKey, data, data2);
            return {
              data: data2,
            };
          } catch (error) {
            undefined;
            return {
              error: formatErrorMessage(error),
            };
          }
        },
      }),
      getGitHubPrStatuses: builder.query({
        providesTags: ["GitHubPr"],
        serializeQueryArgs: skipAwareSerializeQueryArgs(
          ({ refs: refs }) =>
            `batch:${refs
              .map((item) => getPullRequestKey(item.host, item.owner, item.repo, item.prNumber))
              .sort()
              .join(",")}`
        ),
        queryFn: async (
          { refs: refs, fetch: fetchFn },
          { dispatch: dispatch, getState: getState }
        ) => {
          try {
            let gitHubPrBatchLoader = getGitHubPrBatchLoader(fetchFn),
              data = githubApi.endpoints.getGitHubPrStatuses.select({
                refs: refs,
                fetch: unreachableCachePrimingFetch,
              })(getState()).data,
              entries = await Promise.all(
                refs.map(async ({ host: host, owner: owner, repo: repo, prNumber: prNumber }) => {
                  let pullRequestKey = getPullRequestKey(host, owner, repo, prNumber),
                    cachedData =
                      selectGitHubPrStatusData(getState(), host, owner, repo, prNumber) ??
                      data?.[pullRequestKey],
                    fetchedData = (await gitHubPrBatchLoader(pullRequestKey)) ?? null;
                  if (fetchedData?.rateLimited && cachedData && !cachedData.unavailableMessage) {
                    fetchedData = cachedData;
                  }
                  trackGitHubPrAuthResolution(pullRequestKey, cachedData, fetchedData);
                  host = [
                    {
                      host: host,
                      owner: owner,
                      repo: repo,
                      prNumber: prNumber,
                    },
                  ];
                  if (
                    fetchedData &&
                    getPullRequestKey(
                      fetchedData.hostname,
                      fetchedData.owner,
                      fetchedData.repo,
                      fetchedData.prNumber
                    ) !== pullRequestKey
                  ) {
                    host.push({
                      host: fetchedData.hostname,
                      owner: fetchedData.owner,
                      repo: fetchedData.repo,
                      prNumber: fetchedData.prNumber,
                    });
                  }
                  await Promise.all(
                    host.map((item) =>
                      dispatch(
                        githubApi.util.upsertQueryData(
                          "getGitHubPrStatus",
                          {
                            ...item,
                            fetch: fetchFn,
                          },
                          fetchedData
                        )
                      )
                    )
                  );
                  return [pullRequestKey, fetchedData];
                })
              );
            return {
              data: Object.fromEntries(entries),
            };
          } catch (error) {
            undefined;
            return {
              error: formatErrorMessage(error),
            };
          }
        },
      }),
    }),
  });
  serializeLspHoverKey = createLspCacheKeyFn("hover");
  serializeLspDefinitionKey = createLspCacheKeyFn("definition");
  serializeLspReferencesKey = createLspCacheKeyFn("references");
  lspApi = createApi({
    reducerPath: "lspApi",
    baseQuery: fakeBaseQuery(),
    endpoints: (builder) => ({
      getHover: builder.query({
        keepUnusedDataFor: 90,
        serializeQueryArgs: skipAwareSerializeQueryArgs(serializeLspHoverKey),
        queryFn: queryFn,
      }),
      getDefinition: builder.query({
        keepUnusedDataFor: 35,
        serializeQueryArgs: skipAwareSerializeQueryArgs(serializeLspDefinitionKey),
        queryFn: queryFn,
      }),
      getReferences: builder.query({
        keepUnusedDataFor: 35,
        serializeQueryArgs: skipAwareSerializeQueryArgs(serializeLspReferencesKey),
        queryFn: queryFn,
      }),
    }),
  });
  patchRtkqSubscriptionActions(lspApi);
  initiateGetHover = (dispatch, params) =>
    dispatch(
      lspApi.endpoints.getHover.initiate(params, {
        subscribe: false,
        forceRefetch: 60,
      })
    );
  initiateGetDefinition = (dispatch, params) =>
    dispatch(
      lspApi.endpoints.getDefinition.initiate(params, {
        subscribe: false,
        forceRefetch: 5,
      })
    );
  initiateGetReferences = (dispatch, params) =>
    dispatch(
      lspApi.endpoints.getReferences.initiate(params, {
        subscribe: false,
        forceRefetch: 5,
      })
    );
  mcpServerStatesApi = createApi({
    reducerPath: "mcpServerStatesApi",
    baseQuery: fakeBaseQuery(),
    endpoints: (builder) => ({
      getMcpServerStates: builder.query({
        serializeQueryArgs: skipAwareSerializeQueryArgs(() => "all"),
        queryFn: async (params) => {
          return params.subscribeToMcpServerStates
            ? {
                data: {
                  states: [],
                  isInitialized: false,
                  isStreamed: true,
                },
              }
            : {
                data: {
                  states: (await fetchMcpServerStates(params)) ?? [],
                  isInitialized: true,
                  isStreamed: false,
                },
              };
        },
        onCacheEntryAdded: async (
          params,
          {
            updateCachedData: updateCachedData,
            cacheDataLoaded: cacheDataLoaded,
            cacheEntryRemoved: cacheEntryRemoved,
          }
        ) => {
          let subscribeToMcpServerStates = params.subscribeToMcpServerStates;
          if (subscribeToMcpServerStates) {
            await cacheDataLoaded;
            var hasRecordedError = false,
              hasReceivedMessage = false,
              abort = new AbortController();
            consumeStreamWithRetry({
              abort: abort,
              createStream: (signal) => {
                hasReceivedMessage = false;
                return subscribeToMcpServerStates({
                  signal: signal,
                });
              },
              onMessage: (message) => {
                hasReceivedMessage = true;
                hasRecordedError = false;
                updateCachedData((draft) => {
                  draft.states = message.states;
                  draft.isInitialized = true;
                });
              },
              onError: (error) => {
                if (connectErrorFrom(error).code === 12) {
                  updateCachedData((draft) => {
                    draft.isStreamed = false;
                  });
                  fetchMcpServerStates(params).then((states) => {
                    updateCachedData((draft) => {
                      if (states) {
                        draft.states = states;
                      }
                      draft.isInitialized = true;
                    });
                  });
                  return false;
                }
                if (!(hasReceivedMessage || hasRecordedError)) {
                  hasRecordedError = true;
                  params.recordError(uiErrorIds.MCP_SERVERS_FETCH_FAILED, error);
                }
                updateCachedData((draft) => {
                  draft.isInitialized = true;
                });
              },
            });
            await cacheEntryRemoved;
            abort.abort();
          }
        },
      }),
    }),
  });
  useGetMcpServerStatesQuery = mcpServerStatesApi.useGetMcpServerStatesQuery;
  remoteCapacityErrorsSlice = createSlice({
    name: "remoteCapacityErrors",
    initialState: {
      nextId: 0,
      byConversation: {},
    },
    reducers: {
      remoteCapacityErrorShown: (state, action) => {
        action = action.payload;
        state.byConversation[action.cascadeId ?? "__home__"] = {
          ...action.error,
          id: state.nextId,
        };
        state.nextId += 1;
      },
      remoteCapacityErrorCleared: (state, action) => {
        delete state.byConversation[action.payload.cascadeId ?? "__home__"];
      },
    },
  });
  remoteCapacityErrorShown = remoteCapacityErrorsSlice.actions.remoteCapacityErrorShown;
  remoteCapacityErrorCleared = remoteCapacityErrorsSlice.actions.remoteCapacityErrorCleared;
  remoteCapacityErrors = remoteCapacityErrorsSlice.reducer;
  repoInfoApi = createApi({
    reducerPath: "repoInfoApi",
    baseQuery: fakeBaseQuery(),
    tagTypes: ["RepoInfo"],
    refetchOnMountOrArgChange: false,
    endpoints: (builder) => ({
      getRepoInfos: builder.query({
        serializeQueryArgs: skipAwareSerializeQueryArgs((queryArg) =>
          [...new Set(queryArg.repoUris.map(normalizeRepoUriKey))].sort().join("\x00")
        ),
        providesTags: (result, error, queryArg) =>
          queryArg.repoUris.map((repoUri) => ({
            type: "RepoInfo",
            id: normalizeUriKey(repoUri),
          })),
        queryFn: async ({ repoUris: repoUris, client: client }) => {
          try {
            let response = await client({
              repoUris: [...repoUris],
            });
            repoUris = {};
            for (let repo of response.repos ?? [])
              repoUris[normalizeUriKey(repo.repoUri)] = normalizeRepoInfo(repo);
            return {
              data: repoUris,
            };
          } catch (error) {
            undefined;
            return {
              error: {
                message: formatErrorMessage(error),
              },
            };
          }
        },
      }),
    }),
  });
  useGetRepoInfosQuery = repoInfoApi.useGetRepoInfosQuery;
  runningItemsApi = createApi({
    reducerPath: "runningItemsApi",
    baseQuery: fakeBaseQuery(),
    tagTypes: ["RunningItems"],
    refetchOnMountOrArgChange: true,
    endpoints: (builder) => ({
      listRunningItems: builder.query({
        serializeQueryArgs: skipAwareSerializeQueryArgs(() => "all"),
        queryFn: async ({
          listBackgroundTasks: listBackgroundTasks,
          listTerminals: listTerminals,
          recordError: recordError,
        }) => {
          try {
            let requestOptions = {
                timeoutMs: 1e4,
              },
              [tasksResponse, terminalsResponse] = await Promise.all([
                listBackgroundTasks({}, requestOptions),
                listTerminals({}, requestOptions),
              ]);
            return {
              data: [
                ...tasksResponse.tasks.map(toRunningTaskItem),
                ...sortRunningItems(terminalsResponse.terminals.map(toRunningTerminalItem)),
              ],
            };
          } catch (error) {
            undefined;
            recordError(uiErrorIds.RUNNING_ITEMS_LIST_FAILED, error);
            return {
              error: {
                message: formatErrorMessage(error),
              },
            };
          }
        },
        providesTags: ["RunningItems"],
      }),
    }),
  });
  useListRunningItemsQuery = runningItemsApi.useListRunningItemsQuery;
  EMPTY_PENDING_DRAFT_QUOTES = [];
  DEFAULT_SIDE_QUESTION_STATE = {
    question: "",
    expanded: false,
    error: "",
    history: [],
    currentIndex: 0,
    minimized: false,
  };
  sideQuestionSlice = createSlice({
    name: "sideQuestion",
    initialState: {
      states: {},
      pendingDraftQuotes: {},
    },
    reducers: {
      startSideQuestion: (state, action) => {
        var mode = action.payload;
        action = mode.conversationId;
        var question = mode.question,
          cascadeId = mode.cascadeId,
          startTimestamp = mode.startTimestamp;
        mode = mode.mode;
        var existingState = state.states[action],
          history = {
            question: question,
            cascadeId: cascadeId,
            startTimestamp: startTimestamp,
            error: "",
            ...(mode
              ? {
                  mode: mode,
                }
              : {}),
          };
        history = existingState?.history ? [...existingState.history, history] : [history];
        state.states[action] = {
          question: question,
          expanded: true,
          error: "",
          cascadeId: cascadeId,
          startTimestamp: startTimestamp,
          heightPx: existingState?.heightPx,
          history: history,
          currentIndex: history.length - 1,
          minimized: false,
          ...(mode
            ? {
                mode: mode,
              }
            : {}),
        };
      },
      setSideQuestionIndex: (state, currentIndex) => {
        currentIndex = currentIndex.payload;
        if (
          (state = state.states[currentIndex.conversationId]) &&
          state.history.length !== 0 &&
          ((currentIndex = Math.max(0, Math.min(state.history.length - 1, currentIndex.index))),
          currentIndex !== state.currentIndex &&
            ((state.currentIndex = currentIndex), (currentIndex = state.history[currentIndex])))
        ) {
          state.question = currentIndex.question;
          state.cascadeId = currentIndex.cascadeId;
          state.startTimestamp = currentIndex.startTimestamp;
          state.error = currentIndex.error ?? "";
          state.mode = currentIndex.mode;
        }
      },
      setSideQuestionError: (state, error) => {
        var payload = error.payload;
        error = payload.error;
        if ((state = state.states[payload.conversationId])) {
          state.error = error;
          if (state.history[state.currentIndex]) state.history[state.currentIndex].error = error;
        }
      },
      toggleExpanded: (state, action) => {
        if ((state = state.states[action.payload])) state.expanded = !state.expanded;
      },
      minimizeSideQuestion: (state, action) => {
        if ((state = state.states[action.payload])) state.minimized = true;
      },
      restoreSideQuestion: (state, action) => {
        if ((state = state.states[action.payload])) state.minimized = false;
      },
      deleteSideQuestion: (currentIndex, action) => {
        var payload = action.payload,
          conversationId = payload.conversationId;
        if (
          (action = currentIndex.states[conversationId]) &&
          action.history.length !== 0 &&
          ((payload = payload.index ?? action.currentIndex),
          !(payload < 0 || payload >= action.history.length))
        )
          if (action.history.length === 1) delete currentIndex.states[conversationId];
          else {
            action.history.splice(payload, 1);
            currentIndex = action.currentIndex;
            if (action.currentIndex > payload) currentIndex = action.currentIndex - 1;
            else if (action.currentIndex === payload)
              currentIndex = Math.min(payload, action.history.length - 1);
            action.currentIndex = currentIndex;
            if ((currentIndex = action.history[currentIndex])) {
              action.question = currentIndex.question;
              action.cascadeId = currentIndex.cascadeId;
              action.startTimestamp = currentIndex.startTimestamp;
              action.error = currentIndex.error ?? "";
              action.mode = currentIndex.mode;
            }
          }
      },
      setSideQuestionHeight: (state, heightPx) => {
        var payload = heightPx.payload;
        heightPx = payload.heightPx;
        if ((state = state.states[payload.conversationId])) state.heightPx = heightPx;
      },
      clearSideQuestion: (state, action) => {
        delete state.states[action.payload];
        delete state.pendingDraftQuotes?.[action.payload];
      },
      enqueueDraftSideQuestionQuote: (state, action) => {
        var payload = action.payload;
        action = payload.parentCascadeId;
        var quoteText = payload.text;
        if (action) {
          payload = payload.scopeItem ?? quoteText;
          if (payload !== undefined && hasNonEmptyQuoteContent(payload)) {
            state.pendingDraftQuotes ?? (state.pendingDraftQuotes = {});
            if ((quoteText = state.pendingDraftQuotes[action])) {
              quoteText.push(payload);
            } else {
              state.pendingDraftQuotes[action] = [payload];
            }
          }
        }
      },
      consumeDraftSideQuestionQuotes: (state, action) => {
        var payload = action.payload;
        action = payload.parentCascadeId;
        payload = payload.count;
        if (!(payload <= 0)) {
          var quotes = state.pendingDraftQuotes?.[action];
          if (quotes) {
            if (payload >= quotes.length) {
              delete state.pendingDraftQuotes?.[action];
            } else {
              quotes.splice(0, payload);
            }
          }
        }
      },
    },
    extraReducers: (builder) => {
      builder.addCase(clearInputDraft, (state, action) => {
        action = action.payload.scope;
        action = action.startsWith(SIDE_QUESTION_DRAFT_PREFIX)
          ? action.substring(SIDE_QUESTION_DRAFT_PREFIX.length) || undefined
          : undefined;
        if (action) {
          delete state.pendingDraftQuotes?.[action];
        }
      });
      builder.addCase(cleanupDeletedConversation, (state, action) => {
        delete state.pendingDraftQuotes?.[action.payload.cascadeId];
      });
    },
  });
  startSideQuestion = sideQuestionSlice.actions.startSideQuestion;
  setSideQuestionIndex = sideQuestionSlice.actions.setSideQuestionIndex;
  setSideQuestionError = sideQuestionSlice.actions.setSideQuestionError;
  minimizeSideQuestion = sideQuestionSlice.actions.minimizeSideQuestion;
  restoreSideQuestion = sideQuestionSlice.actions.restoreSideQuestion;
  deleteSideQuestion = sideQuestionSlice.actions.deleteSideQuestion;
  setSideQuestionHeight = sideQuestionSlice.actions.setSideQuestionHeight;
  clearSideQuestion = sideQuestionSlice.actions.clearSideQuestion;
  enqueueDraftSideQuestionQuote = sideQuestionSlice.actions.enqueueDraftSideQuestionQuote;
  consumeDraftSideQuestionQuotes = sideQuestionSlice.actions.consumeDraftSideQuestionQuotes;
  sideQuestion = sideQuestionSlice.reducer;
  selectActiveAgentCount = (state) =>
    (state = state.trajectorySummaries) ? Object.keys(state.indexes.active).length : 0;
  selectHasActiveAgents = (state) =>
    Object.keys(state.trajectorySummaries?.indexes?.active ?? {}).length > 0;
  selectActiveTrajectoryTitles = createSelector(
    [(state) => state.trajectorySummaries?.indexes?.active, selectTrajectorySummaries],
    (title, summaries) => {
      var results = [];
      for (let cascadeId of Object.keys(title ?? {})) {
        title = summaries[cascadeId];
        if (!title) continue;
        var trimmedSummary = (
          title.annotations?.coordinator ? getTrajectoryTitle(title) : title.summary
        )?.trim();
        trimmedSummary = trimmedSummary
          ? trimmedSummary.length > 60
            ? `${trimmedSummary.slice(0, 60)}\u2026`
            : trimmedSummary
          : undefined;
        title =
          title.annotations?.title || trimmedSummary || `Conversation ${cascadeId.slice(0, 8)}`;
        results.push({
          cascadeId: cascadeId,
          title: title,
        });
      }
      results.sort((left, right) => left.cascadeId.localeCompare(right.cascadeId));
      return results;
    },
    {
      memoizeOptions: {
        resultEqualityCheck: equalityFn,
      },
    }
  );
  hasPendingUserInteraction = (state, conversationId) => {
    if (!conversationId) return false;
    var summaries =
      state.trajectorySummaries?.summaries ?? initialTrajectorySummariesState.summaries;
    conversationId = expandBattleConversationIds(conversationId, summaries);
    return (
      findFirstWaitingStep(summaries, conversationId) !== undefined ||
      findSubagentNeedingAttention(state, conversationId) !== undefined
    );
  };
  selectFirstWaitingStep = (state, conversationId) => {
    if (conversationId) {
      var summaries =
        state.trajectorySummaries?.summaries ?? initialTrajectorySummariesState.summaries;
      conversationId = expandBattleConversationIds(conversationId, summaries);
      return (
        findFirstWaitingStep(summaries, conversationId)?.step ??
        findSubagentNeedingAttention(state, conversationId)?.firstWaitingStep
      );
    }
  };
  EMPTY_BATTLE_STATUSES = Object.freeze({});
  selectActiveBattleModeStatuses = createSelector(
    [selectTrajectorySummaries],
    (summaries) => {
      var statuses;
      for (let [key, value] of Object.entries(summaries)) {
        let cascadeId = key;
        var summary = value;
        if (!summary?.battleModeInfo) continue;
        var battleState = extractBattleModeState(summary, cascadeId);
        if (battleState?.status !== "active") continue;
        summary = getTrajectoryRunStatus(summary);
        for (let subConversationId of battleState.subConversationIds) {
          if (summary === "blocked") break;
          battleState = summaries[subConversationId];
          if (!battleState) continue;
          battleState = getTrajectoryRunStatus(battleState);
          if (battleState === "blocked") {
            summary = "blocked";
          } else {
            if (battleState === "in_progress") {
              summary = "in_progress";
            }
          }
        }
        statuses ??= {};
        statuses[cascadeId] = summary;
      }
      return statuses ?? EMPTY_BATTLE_STATUSES;
    },
    {
      memoizeOptions: {
        resultEqualityCheck: equalityFn,
      },
    }
  );
  selectParentConversationId = (state, conversationId) => {
    if (conversationId)
      return (state = (state.trajectorySummaries?.summaries ??
        initialTrajectorySummariesState.summaries)[conversationId])
        ? (keyOf(state) ?? undefined)
        : undefined;
  };
  selectTrajectoryTitle = (state, conversationId) => {
    if (conversationId)
      return getTrajectoryTitle(
        (state.trajectorySummaries?.summaries ?? initialTrajectorySummariesState.summaries)[
          conversationId
        ]
      );
  };
  EMPTY_SELECTOR_ARRAY = [];
  pinnedTrajectoryIdsCache = new WeakMap();
  selectPinnedTrajectoryIds = (state) => {
    state = state.trajectorySummaries?.indexes?.pinned;
    if (!state) return EMPTY_SELECTOR_ARRAY;
    var cachedIds = pinnedTrajectoryIdsCache.get(state);
    if (cachedIds === undefined) {
      cachedIds = Object.keys(state);
      pinnedTrajectoryIdsCache.set(state, cachedIds);
    }
    return cachedIds;
  };
  EMPTY_PINNED_COUNTS = Object.freeze({});
  selectPinnedCountByProject = createSelector(
    [selectPinnedTrajectoryIds, selectTrajectorySummaries],
    (pinnedIds, summaries) => {
      var counts;
      for (let trajectoryId of pinnedIds)
        if ((pinnedIds = summaries[trajectoryId]?.trajectoryMetadata?.projectId)) {
          counts ??= {};
          counts[pinnedIds] = (counts[pinnedIds] ?? 0) + 1;
        }
      return counts ?? EMPTY_PINNED_COUNTS;
    },
    {
      memoizeOptions: {
        resultEqualityCheck: equalityFn,
      },
    }
  );
  coordinatorTrajectoryIdsCache = new WeakMap();
  selectCoordinatorTrajectoryIds = (state) => {
    state = state.trajectorySummaries?.indexes?.coordinator;
    if (!state) return EMPTY_SELECTOR_ARRAY;
    var cachedIds = coordinatorTrajectoryIdsCache.get(state);
    if (cachedIds === undefined) {
      cachedIds = Object.keys(state);
      coordinatorTrajectoryIdsCache.set(state, cachedIds);
    }
    return cachedIds;
  };
  childTrajectoryIdsCache = new WeakMap();
  selectChildTrajectoryIds = (state, parentId) => {
    if (!parentId) return EMPTY_SELECTOR_ARRAY;
    state = state.trajectorySummaries?.indexes?.byParent?.[parentId];
    if (!state) return EMPTY_SELECTOR_ARRAY;
    parentId = childTrajectoryIdsCache.get(state);
    if (parentId === undefined) {
      parentId = Object.keys(state);
      childTrajectoryIdsCache.set(state, parentId);
    }
    return parentId;
  };
  selectBackgroundTaskCountIndex = (state) =>
    state.trajectorySummaries?.indexes?.byBackgroundTaskCount;
  selectDescendantTrajectoryIds = (state, rootId) => {
    if (!rootId) return EMPTY_SELECTOR_ARRAY;
    var set = new Set([rootId]),
      descendantIds = [];
    rootId = [rootId];
    for (let index = 0; index < rootId.length; index++)
      for (let childId of selectChildTrajectoryIds(state, rootId[index])) {
        if (!set.has(childId)) {
          set.add(childId);
          descendantIds.push(childId);
          rootId.push(childId);
        }
      }
    return descendantIds;
  };
  subagentSummaryCache = new WeakMap();
  TRAJECTORY_GROUP_ORDER = ["needsAttention", "running", "done", "killed"];
  selectSortedTrajectoryGroups = (state, trajectoryIds) => {
    var summaries =
      state.trajectorySummaries?.summaries ?? initialTrajectorySummariesState.summaries;
    return trajectoryIds
      .map((id) => {
        var summary = summaries[id];
        return {
          id: id,
          group: summary ? getTrajectoryGroup(buildSubagentSummary(id, summary)) : "done",
        };
      })
      .sort(
        (left, right) =>
          TRAJECTORY_GROUP_ORDER.indexOf(left.group) - TRAJECTORY_GROUP_ORDER.indexOf(right.group)
      );
  };
  EMPTY_SUBAGENT_SUMMARIES = [];
  subagentSummariesCache = new WeakMap();
  selectSubagentSummaries = (state, parentId) => {
    if (!parentId || !state.trajectorySummaries?.indexes?.byParent?.[parentId])
      return EMPTY_SUBAGENT_SUMMARIES;
    var summaries =
        state.trajectorySummaries?.summaries ?? initialTrajectorySummariesState.summaries,
      byParentCache = subagentSummariesCache.get(summaries);
    if (!byParentCache) {
      byParentCache = new Map();
      subagentSummariesCache.set(summaries, byParentCache);
    }
    var subagentSummaries = byParentCache.get(parentId);
    if (!subagentSummaries) {
      subagentSummaries = selectDescendantTrajectoryIds(state, parentId)
        .map((item) => buildSubagentSummary(item, summaries[item]))
        .sort(
          (left, right) =>
            TRAJECTORY_GROUP_ORDER.indexOf(getTrajectoryGroup(left)) -
              TRAJECTORY_GROUP_ORDER.indexOf(getTrajectoryGroup(right)) ||
            (right.createdAtMs ?? 0) - (left.createdAtMs ?? 0)
        );
      byParentCache.set(parentId, subagentSummaries);
    }
    return subagentSummaries;
  };
  isTrajectoryActiveOrWaiting = (summary) =>
    !!summary &&
    !summary.killed &&
    (isCascadeRunning(summary) || (summary.waitingSteps?.length ?? 0) > 0);
  selectHasRunningSubagents = (state, parentId) =>
    parentId
      ? (state.trajectorySummaries?.summaries ?? initialTrajectorySummariesState.summaries)[
          parentId
        ]?.hasRunningSubagents
        ? true
        : !!state.trajectorySummaries?.indexes?.activeSubagentsByParent?.[parentId]
      : false;
  selectIsProjectEnvironmentArchived = (state, projectId, environment) => {
    state = state.trajectorySummaries?.indexes;
    if (!projectId || !environment || !state) return false;
    projectId = `${projectId}\u0000${environment}`;
    return (
      !!state.byProjectEnvironment?.[projectId] &&
      !state.unarchivedByProjectEnvironment?.[projectId]
    );
  };
  sortedLocalWorkspacesCache = new WeakMap();
  isFileUriCache = new Map();
  selectRecentWorkspaceUris = (state) => {
    state = state.trajectorySummaries?.indexes?.byWorkspaceUri;
    if (!state) return EMPTY_SELECTOR_ARRAY;
    var workspaces = sortedLocalWorkspacesCache.get(state);
    if (workspaces !== undefined) return workspaces;
    workspaces = [];
    for (let uri in state) {
      if (!isFileUri(uri)) continue;
      let timestamps = state[uri],
        time = 0;
      for (let key in timestamps) {
        if (timestamps[key] > time) time = timestamps[key];
      }
      workspaces.push({
        uri: uri,
        time: time,
      });
    }
    workspaces.sort((left, right) => right.time - left.time);
    workspaces = workspaces.map((item) => item.uri);
    sortedLocalWorkspacesCache.set(state, workspaces);
    return workspaces;
  };
  useFirstWaitingPermissionSubagent = (parentId) =>
    useSelector((state) => {
      var earliestSubagent;
      for (let subagent of selectSubagentSummaries(state, parentId)) {
        state = subagent.firstWaitingStep;
        let interaction = state?.requestedInteraction?.interaction;
        if (
          interaction?.case === "permission" &&
          interaction.value.resource &&
          state?.metadata?.sourceTrajectoryStepInfo &&
          (!earliestSubagent || (subagent.createdAtMs ?? 0) < (earliestSubagent.createdAtMs ?? 0))
        ) {
          earliestSubagent = subagent;
        }
      }
      return earliestSubagent;
    }, equalityFn);
  EMPTY_PROJECT_TIMESTAMPS = Object.freeze({});
  projectMaxTimestampCache = new WeakMap();
  latestProjectTimestampsCache = new WeakMap();
  prevProjectTimestamps = EMPTY_PROJECT_TIMESTAMPS;
  selectLatestProjectTimestamps = (state) => {
    state = state.trajectorySummaries?.indexes?.byProject;
    if (!state) return EMPTY_PROJECT_TIMESTAMPS;
    var b = latestProjectTimestampsCache.get(state);
    if (b !== undefined) return b;
    for (var c in state) {
      projectTimestamps ??= {};
      b = projectTimestamps;
      var d = state[c],
        f = projectMaxTimestampCache.get(d);
      if (f === undefined) {
        f = 0;
        for (var g in d) {
          if (d[g] > f) f = d[g];
        }
        projectMaxTimestampCache.set(d, f);
      }
      b[c] = f;
    }
    if (projectTimestamps) {
      a: {
        c = projectTimestamps;
        g = prevProjectTimestamps;
        b = Object.keys(g);
        d = Object.keys(c);
        if (b.length !== d.length) c = false;
        else {
          for (d = 0; d < b.length; d++) {
            f = b[d];
            if (!Object.prototype.hasOwnProperty.call(c, f) || g[f] !== c[f]) {
              c = false;
              break a;
            }
          }
          c = true;
        }
      }
      var projectTimestamps = c ? prevProjectTimestamps : Object.freeze(projectTimestamps);
    } else projectTimestamps = EMPTY_PROJECT_TIMESTAMPS;
    prevProjectTimestamps = projectTimestamps;
    latestProjectTimestampsCache.set(state, projectTimestamps);
    return projectTimestamps;
  };
  selectLoadedProjectTimestamps = (state) =>
    (state.trajectorySummaries?.hasLoadedInitialSummaries ?? false)
      ? selectLatestProjectTimestamps(state)
      : undefined;
  noopStoreSubscribe = () => () => {};
  useRunningBrowserSubagentIds = (conversationId, enabled = true) => {
    var store = React.useContext(ReactReduxContext)?.store,
      shouldSubscribe = !!(enabled && conversationId && store);
    enabled = React.useCallback(
      (listener) => (shouldSubscribe && store ? store.subscribe(listener) : () => {}),
      [shouldSubscribe, store]
    );
    var getSnapshot = React.useCallback(() => {
      if (shouldSubscribe && store) {
        var g = store.getState();
        let conversationIds = [];
        for (let subagent of selectSubagentSummaries(g, conversationId)) {
          if (!(
            subagent.needsAttention ||
            subagent.status !== cortexPb.CortexStepStatus.RUNNING ||
            subagent.subagentName !== "browser"
          ))
            conversationIds.push(subagent.conversationId);
        }
        g = conversationIds.join("\n");
      } else g = "";
      return g;
    }, [shouldSubscribe, store, conversationId]);
    return React.useSyncExternalStore(shouldSubscribe ? enabled : noopStoreSubscribe, getSnapshot);
  };
  sideQuestionTitleCache = new Map();
  api4 = createApi({
    reducerPath: "slashCommandsApi",
    baseQuery: fakeBaseQuery(),
    tagTypes: ["SlashCommandSources"],
    keepUnusedDataFor: 300,
    endpoints: (builder) => ({
      getAllWorkflows: builder.query({
        providesTags: ["SlashCommandSources"],
        serializeQueryArgs: skipAwareSerializeQueryArgs(({ workspaceUris: workspaceUris }) =>
          JSON.stringify({
            workspaceUris: workspaceUris,
          })
        ),
        queryFn: async ({ client: client, workspaceUris: workspaceUris }) => {
          try {
            return {
              data: await client(workspaceUris),
            };
          } catch (error) {
            undefined;
            return {
              error: {
                message: formatErrorMessage(error),
              },
            };
          }
        },
      }),
      getAllRules: builder.query({
        providesTags: ["SlashCommandSources"],
        serializeQueryArgs: skipAwareSerializeQueryArgs(
          ({ workspaceUris: workspaceUris }) =>
            `rules:${JSON.stringify({
              workspaceUris: workspaceUris,
            })}`
        ),
        queryFn: async ({ client: client, workspaceUris: workspaceUris }) => {
          try {
            return {
              data: await client(workspaceUris),
            };
          } catch (error) {
            undefined;
            return {
              error: {
                message: formatErrorMessage(error),
              },
            };
          }
        },
      }),
      listMcpPrompts: builder.query({
        providesTags: ["SlashCommandSources"],
        serializeQueryArgs: skipAwareSerializeQueryArgs(
          ({ serversKey: serversKey }) => serversKey ?? "all"
        ),
        queryFn: async ({ client: client }) => {
          try {
            return {
              data: await client(),
            };
          } catch (error) {
            undefined;
            return {
              error: {
                message: formatErrorMessage(error),
              },
            };
          }
        },
      }),
      getSlashCommands: builder.query({
        providesTags: ["SlashCommandSources"],
        serializeQueryArgs: skipAwareSerializeQueryArgs(
          ({
            cascadeConfig: cascadeConfig,
            cascadeId: cascadeId,
            workspaceUris: workspaceUris,
            customAgentSpec: customAgentSpec,
            selectedAgentScript: selectedAgentScript,
            projectId: projectId,
          }) =>
            JSON.stringify({
              cascadeId: cascadeId,
              projectId: projectId,
              workspaceUris: workspaceUris,
              cascadeConfig: cascadeConfig
                ? encodeBytesToBase64(toBinary(cortexPb.CascadeConfigSchema, cascadeConfig))
                : undefined,
              customAgentSpec: customAgentSpec
                ? encodeBytesToBase64(toBinary(cortexPb.CustomAgentSpecSchema, customAgentSpec))
                : undefined,
              selectedAgentScript: selectedAgentScript
                ? encodeBytesToBase64(toBinary(cortexPb.AgentScriptItemSchema, selectedAgentScript))
                : undefined,
            })
        ),
        queryFn: async ({ client: client, ...params }) => {
          try {
            return {
              data: await client(params),
            };
          } catch (error) {
            undefined;
            return {
              error: {
                message: formatErrorMessage(error),
              },
            };
          }
        },
      }),
    }),
  });
  useGetAllWorkflowsQuery = api4.useGetAllWorkflowsQuery;
  useGetAllRulesQuery = api4.useGetAllRulesQuery;
  useListMcpPromptsQuery = api4.useListMcpPromptsQuery;
  useGetSlashCommandsQuery = api4.useGetSlashCommandsQuery;
  sshConnectDialogSlice = createSlice({
    name: "sshConnectDialog",
    initialState: {
      isOpen: false,
      intent: null,
      attempt: null,
      requestId: 0,
    },
    reducers: {
      openSshConnectDialog: (state, action) => {
        state.isOpen = true;
        state.intent = action.payload;
        state.requestId++;
        if (state.attempt?.phase === "failed") {
          state.attempt = null;
        }
      },
      closeSshConnectDialog: (state) => {
        state.isOpen = false;
        if (state.attempt?.phase === "failed") {
          state.attempt = null;
        }
      },
      sshConnectStarted: (state, action) => {
        state.attempt = {
          phase: "connecting",
          ...action.payload,
          progress: null,
        };
      },
      sshConnectProgressed: (state, action) => {
        if (state.attempt?.phase === "connecting") {
          state.attempt.progress = action.payload;
        }
      },
      sshConnectSettled: (state) => {
        state.attempt = null;
      },
      showSshConnectFailure: (state, attempt) => {
        attempt = state.attempt?.phase === "connecting" ? state.attempt : attempt.payload;
        state.attempt = attempt;
        state.intent = attempt.intent;
        state.isOpen = true;
        state.requestId++;
      },
    },
  });
  openSshConnectDialog = sshConnectDialogSlice.actions.openSshConnectDialog;
  closeSshConnectDialog = sshConnectDialogSlice.actions.closeSshConnectDialog;
  sshConnectStarted = sshConnectDialogSlice.actions.sshConnectStarted;
  sshConnectProgressed = sshConnectDialogSlice.actions.sshConnectProgressed;
  sshConnectSettled = sshConnectDialogSlice.actions.sshConnectSettled;
  showSshConnectFailure = sshConnectDialogSlice.actions.showSshConnectFailure;
  sshConnectDialog = sshConnectDialogSlice.reducer;
  api6 = createApi({
    reducerPath: "tokenizationApi",
    baseQuery: fakeBaseQuery(),
    refetchOnMountOrArgChange: false,
    endpoints: (builder) => ({
      getTokenizedLines: builder.query({
        serializeQueryArgs: ({ endpointName: endpointName, queryArgs: queryArgs }) =>
          typeof queryArgs === "symbol"
            ? `${endpointName}:skip`
            : `${endpointName}:${hashStringCached(queryArgs.contents || "")}:${queryArgs.language || ""}`,
        queryFn: async ({
          contents = "",
          language: language,
          tokenizationService: tokenizationService,
        }) => {
          try {
            return contents === ""
              ? {
                  data: [],
                }
              : contents.length > 1e5
                ? {
                    data: contents.split("\n").map((text, index) => ({
                      lineNumber: index + 1,
                      tokens: [
                        {
                          text: text,
                          type: "",
                        },
                      ],
                    })),
                  }
                : {
                    data: await tokenizationService.getTokensForContent({
                      content: contents,
                      language: language,
                    }),
                  };
          } catch (error) {
            undefined;
            return {
              error: formatErrorMessage(error),
            };
          }
        },
      }),
    }),
  });
  useGetTokenizedLinesQuery = api6.useGetTokenizedLinesQuery;
  api7 = createApi({
    reducerPath: "trajectoryFileDiffsApi",
    baseQuery: fakeBaseQuery(),
    endpoints: (builder) => ({
      getConversationFileDiffs: builder.query({
        serializeQueryArgs: skipAwareSerializeQueryArgs((queryArgs) => queryArgs.conversationId),
        forceRefetch: ({ currentArg: currentArg, previousArg: previousArg }) =>
          currentArg?.fetchVersion !== previousArg?.fetchVersion,
        queryFn: async ({ conversationId: conversationId, fetch: fetchFileDiffs }) => {
          try {
            return {
              data: await fetchFileDiffs({
                conversationId: conversationId,
              }),
            };
          } catch (error) {
            undefined;
            return {
              error: formatErrorMessage(error),
            };
          }
        },
      }),
    }),
  });
  useLazyGetConversationFileDiffsQuery = api7.useLazyGetConversationFileDiffsQuery;
  action7 = createAction("conversationViewing/start");
  action8 = createAction("conversationViewing/viewChanged");
  action9 = createAction("conversationViewing/windowFocusChanged");
  startOsConversationNotifications = createAction(
    "trajectorySummaries/startOsConversationNotifications",
    (sendNotification, appName, soundFiles = {}, playSound, isConversationInView) => ({
      payload: {
        sendNotification: sendNotification,
        appName: appName,
        soundFiles: soundFiles,
        playSound: playSound,
        isConversationInView: isConversationInView,
      },
    })
  );
  startTrajectorySummariesStream = createAction(
    "trajectorySummaries/startStream",
    (subscribe, analyticsService) => ({
      payload: {
        subscribe: subscribe,
        analyticsService: analyticsService,
      },
    })
  );
  api8 = createApi({
    reducerPath: "turnDiffsApi",
    baseQuery: fakeBaseQuery(),
    endpoints: (builder) => ({
      getTurnDiffSummary: builder.query({
        serializeQueryArgs: skipAwareSerializeQueryArgs(
          ({ trajectoryId: trajectoryId, lastStepIndex: lastStepIndex }) =>
            `${trajectoryId}\0${lastStepIndex}`
        ),
        keepUnusedDataFor: 1800,
        queryFn: async ({
          conversationId: conversationId,
          lastStepIndex: lastStepIndex,
          fetch: fetchTurnDiffs,
        }) => {
          try {
            return {
              data: await fetchTurnDiffs({
                conversationId: conversationId,
                stepIndex: lastStepIndex,
                statsOnly: true,
              }),
            };
          } catch (error) {
            undefined;
            return {
              error: formatErrorMessage(error),
            };
          }
        },
      }),
      getTurnFileDiff: builder.query({
        serializeQueryArgs: skipAwareSerializeQueryArgs(serializeTurnFileDiffArgs),
        keepUnusedDataFor: 10,
        queryFn: async ({
          conversationId: conversationId,
          turnStartIndex: turnStartIndex,
          uri: uri,
          fetch: fetchTurnDiffs,
        }) => {
          try {
            return {
              data:
                (
                  await fetchTurnDiffs({
                    conversationId: conversationId,
                    stepIndex: turnStartIndex,
                    fileUris: [uri],
                  })
                ).fileDiffs[uri] ?? null,
            };
          } catch (error) {
            undefined;
            return {
              error: formatErrorMessage(error),
            };
          }
        },
      }),
    }),
  });
  useGetTurnDiffSummaryQuery = api8.useGetTurnDiffSummaryQuery;
  useLazyGetTurnFileDiffQuery = api8.useLazyGetTurnFileDiffQuery;
  vcsApi = createApi({
    reducerPath: "vcsApi",
    baseQuery: fakeBaseQuery(),
    refetchOnMountOrArgChange: false,
    endpoints: (builder) => ({
      getVcsFileContent: builder.query({
        serializeQueryArgs: ({ queryArgs: queryArgs }) => {
          var baseKey = `${queryArgs.uri}\0${getContentVersionKey(queryArgs.version)}`;
          return queryArgs.conversationId ? `${queryArgs.conversationId}\0${baseKey}` : baseKey;
        },
        queryFn: async ({
          uri: uri,
          version: version,
          client: client,
          conversationId: conversationId,
        }) => {
          try {
            let request = create(GetVersionControlFileContentRequestSchema, {
                uri: uri,
                conversationId: conversationId,
                source:
                  version.type === "staged"
                    ? {
                        case: "staged",
                        value: true,
                      }
                    : {
                        case: "commitId",
                        value: version.commitId,
                      },
              }),
              versionControlFileContent = await client.getVersionControlFileContent(request);
            var mediaUrl,
              content = versionControlFileContent.content;
            return (mediaUrl =
              isBinaryFileExtension(uri) || (content != null && hasNullByte(content))
                ? createBlobObjectUrl(content, getMediaMimeType(uri))
                : null)
              ? {
                  data: {
                    text: "",
                    mediaUrl: mediaUrl,
                  },
                }
              : {
                  data: {
                    text: new TextDecoder("utf-8").decode(versionControlFileContent.content),
                  },
                };
          } catch (error) {
            undefined;
            return connectErrorFrom(error).code === 5
              ? {
                  data: {
                    text: "",
                  },
                }
              : {
                  error: formatErrorMessage(error),
                };
          }
        },
        onCacheEntryAdded: async (
          queryArg,
          { cacheDataLoaded: cacheDataLoaded, cacheEntryRemoved: cacheEntryRemoved }
        ) => {
          let mediaUrl;
          try {
            mediaUrl = (await cacheDataLoaded).data.mediaUrl;
          } catch {
            return;
          }
          await cacheEntryRemoved;
          if (mediaUrl) {
            URL.revokeObjectURL(mediaUrl);
          }
        },
      }),
      getCommitDetails: builder.query({
        serializeQueryArgs: ({ queryArgs: queryArgs }) =>
          `${queryArgs.workspaceUri}\0${queryArgs.commitId}`,
        queryFn: async ({ workspaceUri: workspaceUri, commitId: commitId, client: client }) => {
          try {
            let request = create(GetCommitDetailsRequestSchema, {
                workspaceUri: workspaceUri,
                commitId: commitId,
              }),
              commitDetails = await client.getCommitDetails(request);
            return {
              data: {
                changedFiles: (commitDetails.changedFiles ?? []).map((item) => ({
                  uri: item.uri,
                  operation: item.operation,
                  originalUri: item.originalUri,
                  contentHash: item.contentHash,
                  stats: toDiffStats(item.stats),
                })),
                parentCommitIds: [...(commitDetails.parentCommitIds ?? [])],
                stats: toDiffStats(commitDetails.stats),
              },
            };
          } catch (error) {
            undefined;
            return connectErrorFrom(error).code === 5
              ? {
                  data: {
                    changedFiles: [],
                    parentCommitIds: [],
                  },
                }
              : {
                  error: formatErrorMessage(error),
                };
          }
        },
      }),
    }),
  });
  vcsWorkspaceStateSlice = createSlice({
    name: "vcsWorkspaceState",
    initialState: {
      byWorkspaceUri: {},
      subscriptions: {},
      nextSubscriptionId: 0,
      actionsInProgress: {},
      activeDropInRequests: {},
      resolvedDropIns: {},
    },
    reducers: {
      vcsStateReceived: (state, action) => {
        action = action.payload;
        var workspaceUri = action.workspaceUri,
          vcsWorkspaceKey = getVcsWorkspaceKey(workspaceUri, action.conversationId);
        if (state.subscriptions[vcsWorkspaceKey]) {
          var mapVcsState = (vcsState, workspaceUri) => {
            var workingDirectoryChanges = (vcsState.workingDirectoryChanges || []).map(
                mapVcsFileChange
              ),
              stagedChanges = (vcsState.stagedChanges || []).map(mapVcsFileChange),
              branchChanges = (vcsState.branchChanges || []).map(mapVcsFileChange),
              activeCommitModifiable = vcsState.commits?.find(
                (commit) => commit.id === vcsState.activeCommitId
              ),
              isSubmitted = activeCommitModifiable?.status?.isSubmitted ?? false;
            activeCommitModifiable =
              !!activeCommitModifiable &&
              !isSubmitted &&
              !(activeCommitModifiable.evolution?.isObsolete ?? false) &&
              !(activeCommitModifiable.evolution?.isOrphaned ?? false);
            var inConflict = vcsState.conflictState?.inConflict ?? false,
              set = new Set((vcsState.conflictState?.conflicts ?? []).map((item) => item.uri)),
              conflicts = workingDirectoryChanges
                .filter((item) => set.has(item.uri))
                .map((item) => item.uri),
              commits = (vcsState.commits ?? []).map((item) => ({
                id: item.id,
                changeId: item.changeId,
                parentIds: [...(item.parentIds ?? [])],
                subject: item.message?.subject ?? "",
                description: item.message?.description || item.message?.subject || "",
                isActive: item.status?.isActive ?? false,
                isSubmitted: item.status?.isSubmitted ?? false,
                isTrunk: item.lineage?.isTrunk,
                trunkOrder: Number(item.lineage?.trunkOrder) || undefined,
                isEmpty: item.status?.isEmpty,
                hasConflict: item.status?.hasConflict,
                timestampMs: Number(item.timestampMs) || undefined,
                bookmarks: [...(item.refs?.bookmarks ?? [])],
                workingCopies: [...(item.refs?.workingCopies ?? [])],
                isObsolete: item.evolution?.isObsolete ?? false,
              })),
              subRepos = (vcsState.subRepos || []).map((item) => {
                var subRepoUri = item.repoPath
                  ? UriUtils.joinPath(parseUri(workspaceUri), item.repoPath).toString()
                  : workspaceUri;
                return mapVcsState(item, subRepoUri);
              });
            return {
              vcsType: vcsState.vcsType,
              activeCommitId: vcsState.activeCommitId,
              currentRef: vcsState.currentRef,
              activeCommitSubmitted: isSubmitted,
              activeCommitModifiable: activeCommitModifiable,
              inConflict: inConflict,
              workingDirectoryChanges: workingDirectoryChanges,
              stagedChanges: stagedChanges,
              branchChanges: branchChanges,
              workingDirectoryStats: extractDiffStats(vcsState.workingDirectoryStats),
              stagedStats: extractDiffStats(vcsState.stagedStats),
              branchStats: extractDiffStats(vcsState.branchStats),
              mergeBaseCommitId: vcsState.mergeBaseCommitId,
              targetBranch: vcsState.targetBranch,
              upstreamBranch: vcsState.upstreamBranch,
              commitsAhead: vcsState.commitsAhead,
              commitsBehind: vcsState.commitsBehind,
              hasPushRemote: vcsState.hasPushRemote,
              conflicts: conflicts,
              commits: commits,
              repoPath: vcsState.repoPath,
              subRepos: subRepos.length > 0 ? subRepos : undefined,
              workspaceUri: workspaceUri,
            };
          };
          state.byWorkspaceUri[vcsWorkspaceKey] = mapVcsState(action.vcsState, workspaceUri);
        }
      },
      vcsStateUnsupported: (state, workspaceUri) => {
        var vcsWorkspaceKey = workspaceUri.payload;
        workspaceUri = vcsWorkspaceKey.workspaceUri;
        vcsWorkspaceKey = getVcsWorkspaceKey(workspaceUri, vcsWorkspaceKey.conversationId);
        if (state.subscriptions[vcsWorkspaceKey]) {
          state.byWorkspaceUri[vcsWorkspaceKey] = {
            vcsType: 0,
            activeCommitId: undefined,
            workingDirectoryChanges: [],
            stagedChanges: [],
            workspaceUri: workspaceUri,
          };
        }
      },
      vcsSubscribe: (state, workspaceUri) => {
        var conversationId = workspaceUri.payload;
        workspaceUri = conversationId.workspaceUri;
        conversationId = conversationId.conversationId;
        if (workspaceUri) {
          var vcsWorkspaceKey = getVcsWorkspaceKey(workspaceUri, conversationId),
            subscription = state.subscriptions[vcsWorkspaceKey];
          if (subscription) {
            subscription.count++;
          } else {
            state.subscriptions[vcsWorkspaceKey] = {
              count: 1,
              subscriptionId: state.nextSubscriptionId,
              workspaceUri: workspaceUri,
              conversationId: conversationId,
            };
            state.nextSubscriptionId++;
            state.byWorkspaceUri[vcsWorkspaceKey] = undefined;
          }
        }
      },
      vcsUnsubscribe: (state, action) => {
        action = action.payload;
        var c = action.workspaceUri;
        if (
          c &&
          ((action = getVcsWorkspaceKey(c, action.conversationId)),
          (c = state.subscriptions[action]))
        )
          if (c.count <= 1) {
            delete state.subscriptions[action];
            delete state.byWorkspaceUri[action];
            delete state.actionsInProgress[action];
            if ((c = state.activeDropInRequests[action])) {
              state.resolvedDropIns[c.requestId] = {
                value: undefined,
              };
              delete state.activeDropInRequests[action];
            }
          } else c.count--;
      },
      vcsActionStarted: (state, action) => {
        var vcsWorkspaceKey = action.payload;
        action = vcsWorkspaceKey.actionId;
        var message = vcsWorkspaceKey.message;
        vcsWorkspaceKey = getVcsWorkspaceKey(
          vcsWorkspaceKey.workspaceUri,
          vcsWorkspaceKey.conversationId
        );
        if (!state.actionsInProgress[vcsWorkspaceKey]) {
          state.actionsInProgress[vcsWorkspaceKey] = {};
        }
        state.actionsInProgress[vcsWorkspaceKey][action] = message || "Loading...";
      },
      vcsActionFinished: (state, action) => {
        var vcsWorkspaceKey = action.payload;
        action = vcsWorkspaceKey.actionId;
        vcsWorkspaceKey = getVcsWorkspaceKey(
          vcsWorkspaceKey.workspaceUri,
          vcsWorkspaceKey.conversationId
        );
        var actions = state.actionsInProgress[vcsWorkspaceKey];
        if (actions) {
          delete actions[action];
          if (Object.keys(actions).length === 0) {
            delete state.actionsInProgress[vcsWorkspaceKey];
          }
        }
      },
      vcsDropInRequested: (state, action) => {
        var vcsWorkspaceKey = action.payload;
        vcsWorkspaceKey = getVcsWorkspaceKey(
          vcsWorkspaceKey.workspaceUri,
          vcsWorkspaceKey.conversationId
        );
        var existingRequest = state.activeDropInRequests[vcsWorkspaceKey];
        if (existingRequest) {
          state.resolvedDropIns[existingRequest.requestId] = {
            value: undefined,
          };
        }
        state.activeDropInRequests[vcsWorkspaceKey] = action.payload;
      },
      vcsDropInSettled: (state, action) => {
        for (let [workspaceKey, request] of Object.entries(state.activeDropInRequests)) {
          let key = workspaceKey;
          if (request.requestId === action.payload.requestId) {
            delete state.activeDropInRequests[key];
          }
        }
        state.resolvedDropIns[action.payload.requestId] = {
          value: action.payload.value,
        };
      },
      vcsDropInResolutionCleared: (state, action) => {
        delete state.resolvedDropIns[action.payload.requestId];
      },
    },
  });
  vcsStateReceived = vcsWorkspaceStateSlice.actions.vcsStateReceived;
  vcsStateUnsupported = vcsWorkspaceStateSlice.actions.vcsStateUnsupported;
  vcsSubscribe = vcsWorkspaceStateSlice.actions.vcsSubscribe;
  vcsUnsubscribe = vcsWorkspaceStateSlice.actions.vcsUnsubscribe;
  vcsActionStarted = vcsWorkspaceStateSlice.actions.vcsActionStarted;
  vcsActionFinished = vcsWorkspaceStateSlice.actions.vcsActionFinished;
  vcsDropInRequested = vcsWorkspaceStateSlice.actions.vcsDropInRequested;
  vcsDropInSettled = vcsWorkspaceStateSlice.actions.vcsDropInSettled;
  vcsDropInResolutionCleared = vcsWorkspaceStateSlice.actions.vcsDropInResolutionCleared;
  vcsWorkspaceState = vcsWorkspaceStateSlice.reducer;
  VCS_LOADING_STATE = {
    status: "loading",
  };
  VCS_UNSUPPORTED_STATE = {
    status: "unsupported",
  };
  selectVcsResolvedState = createSelector(
    [
      (state, workspaceUri, conversationId) =>
        workspaceUri
          ? state.vcsWorkspaceState.byWorkspaceUri[getVcsWorkspaceKey(workspaceUri, conversationId)]
          : undefined,
      (state, workspaceUri) => workspaceUri,
    ],
    (state, workspaceUri) =>
      workspaceUri
        ? state === undefined
          ? VCS_LOADING_STATE
          : state.vcsType === 0
            ? VCS_UNSUPPORTED_STATE
            : {
                status: "active",
                state: state,
              }
        : VCS_UNSUPPORTED_STATE
  );
  selectVcsActionInProgress = createSelector(
    [
      (state) => state.vcsWorkspaceState.actionsInProgress,
      (state, workspaceUri, conversationId) =>
        workspaceUri && getVcsWorkspaceKey(workspaceUri, conversationId),
    ],
    (actionsInProgress, vcsWorkspaceKey) => {
      if (vcsWorkspaceKey && (actionsInProgress = actionsInProgress[vcsWorkspaceKey])) {
        actionsInProgress = Object.values(actionsInProgress);
        return actionsInProgress[actionsInProgress.length - 1];
      }
    }
  );
  selectIsVcsActionInProgress = createSelector(
    [
      (state) => state.vcsWorkspaceState.actionsInProgress,
      (state, workspaceUri, conversationId) =>
        workspaceUri && getVcsWorkspaceKey(workspaceUri, conversationId),
    ],
    (actionsInProgress, vcsWorkspaceKey) => {
      if (!vcsWorkspaceKey) return false;
      actionsInProgress = actionsInProgress[vcsWorkspaceKey];
      return !!actionsInProgress && Object.keys(actionsInProgress).length > 0;
    }
  );
  selectVcsSubscriptions = createSelector(
    [(state) => state.vcsWorkspaceState.subscriptions],
    (subscriptions) =>
      Object.values(subscriptions).map(
        ({
          workspaceUri: workspaceUri,
          subscriptionId: subscriptionId,
          conversationId: conversationId,
        }) => ({
          workspaceUri: workspaceUri,
          subscriptionId: subscriptionId,
          conversationId: conversationId,
        })
      ),
    {
      memoizeOptions: {
        resultEqualityCheck: equalityFn,
      },
    }
  );
  useRecordError = () => {
    var analyticsService = useAnalyticsService();
    return React.useCallback(
      (errorId, error, options) => {
        recordUiClientError(analyticsService, errorId, error, options);
      },
      [analyticsService]
    );
  };
  noopSubscribe2 = () => () => {};
  PERSONA_RETRY_DELAYS_MS = [250, 500, 1e3, 2e3, 3e3, 3e3];
  personas = [];
  onboardingSessionByStore = new WeakMap();
  onboardingPersonasApi = createApi({
    reducerPath: "onboardingPersonasApi",
    baseQuery: fakeBaseQuery(),
    keepUnusedDataFor: 3600,
    endpoints: (builder) => ({
      getOnboardingPersonas: builder.query({
        serializeQueryArgs: skipAwareSerializeQueryArgs((queryArgs) => queryArgs.sessionKey),
        queryFn: ({ client: client, recordError: recordError }, queryApi) =>
          new Promise((resolve) => {
            var startTimeMs = Date.now(),
              getWaitMs = () => Math.max(0, Math.round(Date.now() - startTimeMs)),
              retryTimeoutId,
              onAbort = () => {
                if (retryTimeoutId !== undefined) {
                  clearTimeout(retryTimeoutId);
                }
                resolve({
                  error: {
                    reason: "aborted",
                    waitMs: getWaitMs(),
                  },
                });
              };
            queryApi.signal.addEventListener("abort", onAbort, {
              once: true,
            });
            var settle = (outcome) => {
                queryApi.signal.removeEventListener("abort", onAbort);
                resolve(outcome);
              },
              fetchWithRetry = (attempt) => {
                if (!queryApi.signal.aborted) {
                  client().then(
                    (result) => {
                      if (!queryApi.signal.aborted) {
                        var customPersona = new Map();
                        for (var personas of result.customizations) {
                          if (!personas.id) continue;
                          var name =
                            (
                              personas.displayName ||
                              personas.id.split("/").pop() ||
                              personas.id
                            ).trim() || personas.id;
                          customPersona.set(personas.id, {
                            name: name,
                            logo: personas.logo || undefined,
                          });
                        }
                        personas = [];
                        for (let persona of result.personas) {
                          name = persona?.id.trim();
                          name =
                            persona &&
                            name &&
                            name !== "custom" &&
                            isSupportedPersonaSkin(persona.skin)
                              ? {
                                  id: name,
                                  name: persona.displayName,
                                  description: persona.description || undefined,
                                  skin: persona.skin,
                                  suggestions: mapPersonaSuggestions(
                                    persona.suggestions,
                                    customPersona
                                  ),
                                }
                              : undefined;
                          if (name) personas.push(name);
                        }
                        customPersona =
                          (result = result.customPersona) && isSupportedPersonaSkin(result.skin)
                            ? {
                                description: result.description || undefined,
                                skin: result.skin,
                                suggestions: mapPersonaSuggestions(
                                  result.suggestions,
                                  customPersona
                                ),
                              }
                            : undefined;
                        customPersona = {
                          personas: personas,
                          customPersona: customPersona,
                        };
                        settle(
                          customPersona.personas.length > 0
                            ? {
                                data: {
                                  ...customPersona,
                                  waitMs: getWaitMs(),
                                },
                              }
                            : {
                                error: {
                                  reason: "empty_response",
                                  waitMs: getWaitMs(),
                                },
                              }
                        );
                      }
                    },
                    (error) => {
                      if (!queryApi.signal.aborted) {
                        if (error instanceof ConnectError && error.code === 14) {
                          error = PERSONA_RETRY_DELAYS_MS[attempt];
                          if (error === undefined) {
                            settle({
                              error: {
                                reason: "mendel_not_ready",
                                waitMs: getWaitMs(),
                              },
                            });
                          } else {
                            retryTimeoutId = setTimeout(() => {
                              retryTimeoutId = undefined;
                              fetchWithRetry(attempt + 1);
                            }, error);
                          }
                        } else {
                          recordError?.(uiErrorIds.ONBOARDING_PERSONAS_FETCH_FAILED, error);
                          settle({
                            error: {
                              reason: "fetch_failed",
                              waitMs: getWaitMs(),
                            },
                          });
                        }
                      }
                    }
                  );
                }
              };
            fetchWithRetry(0);
          }),
      }),
    }),
  });
  useGetOnboardingPersonasQuery = onboardingPersonasApi.useGetOnboardingPersonasQuery;
  settingsScreenSlice = createSlice({
    name: "settingsScreen",
    initialState: {
      activeScreen: "General",
      navigationTimestamp: 0,
      selectedAuthority: "",
      selectedWorkspaceUri: undefined,
      selectedProjectId: undefined,
      contextProjectId: undefined,
      appearanceAdvancedExpanded: false,
    },
    reducers: {
      setActiveScreen: (state, action) => {
        state.activeScreen = action.payload;
        state.navigationTimestamp = Date.now();
        state.selectedWorkspaceUri = undefined;
        if (
          !["Project General", "Project Folders", "Project Agent", "Permissions"].includes(
            action.payload
          )
        ) {
          state.selectedProjectId = undefined;
          state.contextProjectId = undefined;
        }
      },
      setSelectedCustomizationAuthority: (state, action) => {
        state.selectedAuthority = action.payload;
      },
      navigateToWorkspaceScreen: (state, action) => {
        state.selectedWorkspaceUri = action.payload.workspaceUri;
        state.selectedProjectId = undefined;
      },
      navigateToProjectScreen: (state, action) => {
        state.selectedProjectId = action.payload.projectId;
        state.contextProjectId = action.payload.projectId;
        state.selectedWorkspaceUri = undefined;
        state.activeScreen = "Project General";
        state.navigationTimestamp = Date.now();
      },
      setContextProjectId: (state, action) => {
        state.contextProjectId = action.payload;
      },
      setGeneralAdvancedExpanded: (state, action) => {
        state.generalAdvancedExpanded = action.payload;
      },
      setAppearanceAdvancedExpanded: (state, action) => {
        state.appearanceAdvancedExpanded = action.payload;
      },
    },
  });
  settingsScreen = settingsScreenSlice.reducer;
  actions2 = settingsScreenSlice.actions;
  setActiveScreen = actions2.setActiveScreen;
  setSelectedCustomizationAuthority = actions2.setSelectedCustomizationAuthority;
  navigateToWorkspaceScreen = actions2.navigateToWorkspaceScreen;
  navigateToProjectScreen = actions2.navigateToProjectScreen;
  setContextProjectId = actions2.setContextProjectId;
  setGeneralAdvancedExpanded = actions2.setGeneralAdvancedExpanded;
  setAppearanceAdvancedExpanded = actions2.setAppearanceAdvancedExpanded;
  selectActiveSettingsScreen = (state) => state.settingsScreen.activeScreen;
  selectSettingsWorkspaceUri = (state) => state.settingsScreen.selectedWorkspaceUri;
  selectSettingsProjectId = (state) => state.settingsScreen.selectedProjectId;
  selectSettingsContextProjectId = (state) => state.settingsScreen.contextProjectId;
  EMPTY_MESSAGE_HISTORY = [];
  messageHistorySlice = createSlice({
    name: "messageHistory",
    initialState: {
      entries: [],
      byConversationId: {},
    },
    reducers: {
      addMessageHistoryEntry(state, action) {
        var conversationId = action.payload;
        action = conversationId.serialized;
        conversationId = conversationId.conversationId;
        appendMessageHistoryEntry(state.entries, action);
        if (conversationId) {
          let conversationEntries = state.byConversationId[conversationId];
          if (!conversationEntries) {
            conversationEntries = [];
            state.byConversationId[conversationId] = conversationEntries;
          }
          appendMessageHistoryEntry(conversationEntries, action);
        }
      },
    },
  });
  addMessageHistoryEntry = messageHistorySlice.actions.addMessageHistoryEntry;
  initialState8 = {
    currentStep: "folderSelection",
    selectedFolders: [],
    isOpen: false,
  };
  newProjectSlice = createSlice({
    name: "newProject",
    initialState: initialState8,
    reducers: {
      setStep(state, action) {
        state.currentStep = action.payload;
      },
      setSelectedFolders(state, action) {
        state.selectedFolders = action.payload;
      },
      appendSelectedFolders(state, action) {
        for (let folder of action.payload) {
          action = state.selectedFolders.findIndex((selectedFolder) => {
            selectedFolder = selectedFolder.resource;
            var resource = folder.resource;
            return selectedFolder.type === 4 && resource.type === 4
              ? selectedFolder.providerType === resource.providerType &&
                  selectedFolder.resourceId === resource.resourceId
              : "uri" in selectedFolder && "uri" in resource && selectedFolder.uri === resource.uri;
          });
          if (action !== -1) state.selectedFolders[action] = folder;
          else state.selectedFolders.push(folder);
        }
      },
      setIsOpen(state, action) {
        if (action.payload) {
          state.isOpen = true;
        } else {
          closeNewProjectState(state);
        }
      },
      closeWithProject(state, action) {
        if (state.returnProject) {
          state.returnedProjectId = action.payload;
        }
        closeNewProjectState(state);
      },
      setBackend(state, action) {
        state.backend = action.payload;
      },
      setReturnProject(state, action) {
        state.returnProject = action.payload;
      },
      reset() {
        return initialState8;
      },
    },
  });
  actions = newProjectSlice.actions;
  setStep = actions.setStep;
  setSelectedFolders = actions.setSelectedFolders;
  appendSelectedFolders = actions.appendSelectedFolders;
  setIsOpen = actions.setIsOpen;
  closeWithProject = actions.closeWithProject;
  setBackend = actions.setBackend;
  setReturnProject = actions.setReturnProject;
  reset = actions.reset;
  newProject = newProjectSlice.reducer;
  isNuxReady = ({ nux: nux, mountedLocations: mountedLocations, ranTriggers: ranTriggers }) =>
    mountedLocations[nux.location] ||
    nux.location === codeiumCommonPb.CascadeNUXLocation.CASCADE_NUX_LOCATION_ALWAYS_MOUNTED
      ? nux.trigger === codeiumCommonPb.CascadeNUXTrigger.CASCADE_NUX_TRIGGER_UNSPECIFIED
        ? true
        : (ranTriggers[nux.trigger] ?? false)
      : false;
  sortNuxesByPriority = (nuxes) =>
    [...nuxes].sort((nuxA, nuxB) =>
      nuxA.priority === nuxB.priority ? nuxB.uid - nuxA.uid : nuxB.priority - nuxA.priority
    );
  partitionReadyNuxes = ({
    notReadyNuxes: notReadyNuxes,
    readyNuxes: readyNuxes,
    mountedLocations: mountedLocations,
    ranTriggers: ranTriggers,
  }) => {
    notReadyNuxes = [...notReadyNuxes, ...readyNuxes];
    readyNuxes = [];
    var nextReadyNuxes = [];
    for (let nux of notReadyNuxes) {
      if (
        isNuxReady({
          nux: nux,
          mountedLocations: mountedLocations,
          ranTriggers: ranTriggers,
        })
      )
        nextReadyNuxes.push(nux);
      else readyNuxes.push(nux);
    }
    return {
      readyNuxes: sortNuxesByPriority(nextReadyNuxes),
      notReadyNuxes: readyNuxes,
    };
  };
  getNextReadyNux = (nuxesState, hiddenNuxes = []) => {
    if (hiddenNuxes !== "all" && nuxesState && nuxesState.kind !== 0 && nuxesState.fetchedConfigs) {
      var readyNuxes = nuxesState.fetchedConfigs.filter(
          (fetchedConfig) =>
            !nuxesState.seenNuxes[fetchedConfig.uid] &&
            !nuxesState.untilReloadDismissedNuxes?.[fetchedConfig.uid] &&
            !hiddenNuxes.includes(fetchedConfig.uid)
        ),
        firstRunNuxes = readyNuxes.filter(
          (item) => item.session === codeiumCommonPb.CascadeNUXSession.CASCADE_NUX_SESSION_FIRST_RUN
        );
      ({ readyNuxes: readyNuxes } = partitionReadyNuxes({
        notReadyNuxes: firstRunNuxes.length > 0 ? firstRunNuxes : readyNuxes,
        readyNuxes: [],
        mountedLocations: nuxesState.mountedLocations,
        ranTriggers: nuxesState.ranTriggers,
      }));
      return readyNuxes[0];
    }
  };
  startNuxSync = createAction("nux/startSync");
  nuxSlice = createSlice({
    name: "nux",
    initialState: {
      kind: 1,
      seenNuxes: {},
      untilReloadDismissedNuxes: {},
      impressionReportedNuxes: {},
      fetchedConfigs: [],
      mountedLocations: {},
      ranTriggers: {},
    },
    reducers: {
      nuxesUpdated: (state, action) => {
        action = action.payload;
        switch (action.kind) {
          case "addMountedLocation":
            state.mountedLocations[action.location] = true;
            break;
          case "setTrigger":
            if (!!state.ranTriggers[action.trigger] !== action.ran)
              state.ranTriggers[action.trigger] = action.ran;
            break;
          case "markImpressionReported":
            state.impressionReportedNuxes[action.nuxId] = true;
            break;
          case "reset":
            if (state.kind === 1) {
              state.untilReloadDismissedNuxes = {};
              state.impressionReportedNuxes = {};
            }
        }
      },
      nuxesFetched: (state, action) => {
        state.kind = 1;
        state.fetchedConfigs = action.payload.fetchedConfigs;
        state.seenNuxes = toSeenNuxesMap(action.payload.seenNuxUids);
      },
      seenNuxesChanged: (state, action) => {
        if (state.kind === 1) {
          state.seenNuxes = toSeenNuxesMap(action.payload);
        }
      },
      nuxDismissedUntilReload: (state, action) => {
        state.untilReloadDismissedNuxes[action.payload] = true;
      },
    },
    extraReducers: (builder) => {
      builder.addCase(startNuxSync, (state) => {
        state.kind = 0;
      });
    },
  });
  actions7 = nuxSlice.actions;
  nuxesFetched = actions7.nuxesFetched;
  seenNuxesChanged = actions7.seenNuxesChanged;
  nuxDismissedUntilReload = actions7.nuxDismissedUntilReload;
  nuxesUpdated = nuxSlice.actions.nuxesUpdated;
  reducer6 = nuxSlice.reducer;
  NUX_SYNCING_STATE = {
    kind: 0,
  };
  createSelector([(state) => state.nux], (nuxState) =>
    nuxState.kind === 0
      ? NUX_SYNCING_STATE
      : {
          ...nuxState,
          kind: 1,
        }
  );
  rootReducers = {
    conversation: conversation,
    sideBar: sideBar,
    layout: layout,
    multiConvoLayout: multiConvoLayout,
    sidePanel: sidePanel,
    sidePanelV2: (state, lspNavigation) => {
      state = sidePanelV2Slice.reducer(state, lspNavigation);
      var reviewTab = reducer4(state.reviewTab, lspNavigation),
        subagentTab = reducer5(state.subagentTab, lspNavigation);
      {
        var nextFileTreeTab = reducer2(state.fileTreeTab, lspNavigation);
        let fileTreeKeys = Object.keys(nextFileTreeTab.fileTreeStates);
        if (fileTreeKeys.length === 0) var fileTreeTab = nextFileTreeTab;
        else {
          var set = new Set();
          for (let [cascadeId, paneEntry] of Object.entries(state.conversationPanes)) {
            var k = cascadeId;
            let pane = paneEntry;
            for (var l of pane.tabs) set.add(`cascadeId:${k}::${l.id}`);
          }
          for (let [newConvoId, newConvoPane] of Object.entries(state.newConversationPanes)) {
            l = newConvoId;
            k = newConvoPane;
            for (var fileTreeStates of k.tabs)
              set.add(`newConversation:${l}::${fileTreeStates.id}`);
          }
          if (state.homePane) for (var n of state.homePane.tabs) set.add(`home::${n.id}`);
          for (let [customViewId, customViewPane] of Object.entries(state.customViewPanes)) {
            fileTreeStates = customViewId;
            n = customViewPane;
            for (var p of n.tabs) set.add(`customView:${fileTreeStates}::${p.id}`);
          }
          p = false;
          fileTreeStates = {};
          for (fileTreeTab of fileTreeKeys) {
            if (set.has(fileTreeTab))
              fileTreeStates[fileTreeTab] = nextFileTreeTab.fileTreeStates[fileTreeTab];
            else p = true;
          }
          fileTreeTab = p
            ? {
                ...nextFileTreeTab,
                fileTreeStates: fileTreeStates,
              }
            : nextFileTreeTab;
        }
      }
      lspNavigation = reducer3(state.lspNavigation, lspNavigation);
      return reviewTab === state.reviewTab &&
        subagentTab === state.subagentTab &&
        fileTreeTab === state.fileTreeTab &&
        lspNavigation === state.lspNavigation
        ? state
        : {
            ...state,
            reviewTab: reviewTab,
            subagentTab: subagentTab,
            fileTreeTab: fileTreeTab,
            lspNavigation: lspNavigation,
          };
    },
    fileTreeCache: fileTreeCache,
    comments: comments,
    attachedContext: attachedContext,
    findInPane: findInPane,
    sideQuestion: sideQuestion,
    agentScript: agentScript,
    messageHistory: messageHistorySlice.reducer,
    battle: battle,
    battleTrigger: battleTrigger,
    battleDiffUI: battleDiffUI,
    newConvoResourceSelector: newConvoResourceSelector,
    newProject: newProject,
    sshConnectDialog: sshConnectDialog,
    newConvoWorkspace: newConvoWorkspace,
    vcsWorkspaceState: vcsWorkspaceState,
    [vcsApi.reducerPath]: vcsApi.reducer,
    [repoInfoApi.reducerPath]: repoInfoApi.reducer,
    [projectsApi.reducerPath]: projectsApi.reducer,
    [gerritApi.reducerPath]: gerritApi.reducer,
    [api.reducerPath]: api.reducer,
    [githubApi.reducerPath]: githubApi.reducer,
    [lspApi.reducerPath]: lspApi.reducer,
    [battleWorktreeDiffApi.reducerPath]: battleWorktreeDiffApi.reducer,
    [api2.reducerPath]: api2.reducer,
    [api3.reducerPath]: api3.reducer,
    [api4.reducerPath]: api4.reducer,
    [commandPluginApi.reducerPath]: commandPluginApi.reducer,
    [agentScriptsApi.reducerPath]: agentScriptsApi.reducer,
    [onboardingPersonasApi.reducerPath]: onboardingPersonasApi.reducer,
    [runningItemsApi.reducerPath]: runningItemsApi.reducer,
    [mcpServerStatesApi.reducerPath]: mcpServerStatesApi.reducer,
    [pluginConnectionsApi.reducerPath]: pluginConnectionsApi.reducer,
    [api6.reducerPath]: api6.reducer,
    [api7.reducerPath]: api7.reducer,
    [api8.reducerPath]: api8.reducer,
    [turnsApi.reducerPath]: turnsApi.reducer,
    [voiceChatsApi.reducerPath]: voiceChatsApi.reducer,
    [api5.reducerPath]: api5.reducer,
    ephemeralFork: ephemeralFork,
    trajectorySummaries: trajectorySummaries,
    quickPick: quickPick,
    inputDrafts: inputDrafts,
    askQuestionDrafts: askQuestionDrafts,
    inlineCards: inlineCards,
    notifications: notifications,
    settingsScreen: settingsScreen,
    userStatus: userStatus,
    credits: credits,
    colorTheme: colorTheme,
    modelSelection: modelSelection,
    customModels: customModels,
    authState: authState,
    sidebarProjects: reducer,
    remoteCapacityErrors: remoteCapacityErrors,
    nux: reducer6,
    onboarding: onboarding,
  };
  defaultRootReducer = combineReducers(rootReducers);
  (function () {
    if (typeof crypto === "object" && typeof crypto.randomUUID === "function")
      return crypto.randomUUID.bind(crypto);
    var getRandomValues =
      typeof crypto === "object" && typeof crypto.getRandomValues === "function"
        ? crypto.getRandomValues.bind(crypto)
        : function (bytes) {
            for (let index = 0; index < bytes.length; index++)
              bytes[index] = Math.floor(Math.random() * 256);
            return bytes;
          };
    var uint8Array = new Uint8Array(16),
      byteToHex = [];
    for (let byteIndex = 0; byteIndex < 256; byteIndex++)
      byteToHex.push(byteIndex.toString(16).padStart(2, "0"));
    return function () {
      getRandomValues(uint8Array);
      uint8Array[6] = (uint8Array[6] & 15) | 64;
      uint8Array[8] = (uint8Array[8] & 63) | 128;
      var offset = 0;
      var uuid = byteToHex[uint8Array[offset++]];
      uuid += byteToHex[uint8Array[offset++]];
      uuid += byteToHex[uint8Array[offset++]];
      uuid += byteToHex[uint8Array[offset++]];
      uuid = uuid + "-" + byteToHex[uint8Array[offset++]];
      uuid += byteToHex[uint8Array[offset++]];
      uuid = uuid + "-" + byteToHex[uint8Array[offset++]];
      uuid += byteToHex[uint8Array[offset++]];
      uuid = uuid + "-" + byteToHex[uint8Array[offset++]];
      uuid += byteToHex[uint8Array[offset++]];
      uuid = uuid + "-" + byteToHex[uint8Array[offset++]];
      uuid += byteToHex[uint8Array[offset++]];
      uuid += byteToHex[uint8Array[offset++]];
      uuid += byteToHex[uint8Array[offset++]];
      uuid += byteToHex[uint8Array[offset++]];
      return (uuid += byteToHex[uint8Array[offset++]]);
    };
  })();
  MicrotaskDelay = Symbol("MicrotaskDelay");
  Throttler = class {
    constructor() {
      this.queuedPromiseFactory = this.queuedPromise = this.activePromise = null;
      this.cancellationTokenSource = new CancellationTokenSource();
    }
    queue(queuedPromiseFactory) {
      if (this.cancellationTokenSource.token.isCancellationRequested)
        return Promise.reject(Error("Throttler is disposed"));
      if (this.activePromise) {
        this.queuedPromiseFactory = queuedPromiseFactory;
        if (!this.queuedPromise) {
          let doneHandler = () => {
            this.queuedPromise = null;
            if (!this.cancellationTokenSource.token.isCancellationRequested) {
              var nextPromise = this.queue(this.queuedPromiseFactory);
              this.queuedPromiseFactory = null;
              return nextPromise;
            }
          };
          this.queuedPromise = new Promise((resolve) => {
            this.activePromise.then(doneHandler, doneHandler).then(resolve);
          });
        }
        return new Promise((resolve, reject) => {
          this.queuedPromise.then(resolve, reject);
        });
      }
      this.activePromise = queuedPromiseFactory(this.cancellationTokenSource.token);
      return new Promise((resolve, reject) => {
        this.activePromise.then(
          (result) => {
            this.activePromise = null;
            resolve(result);
          },
          (error) => {
            this.activePromise = null;
            reject(error);
          }
        );
      });
    }
    dispose() {
      this.cancellationTokenSource.cancel();
    }
  };
  createTimeoutDeferred = (delay, callback) => {
    var isPending = true,
      timeoutId = setTimeout(() => {
        isPending = false;
        callback();
      }, delay);
    return {
      isTriggered: () => isPending,
      dispose: () => {
        clearTimeout(timeoutId);
        isPending = false;
      },
    };
  };
  createMicrotaskDeferred = (callback) => {
    var isPending = true;
    queueMicrotask(() => {
      if (isPending) {
        isPending = false;
        callback();
      }
    });
    return {
      isTriggered: () => isPending,
      dispose: () => {
        isPending = false;
      },
    };
  };
  Delayer = class {
    constructor(defaultDelay) {
      this.defaultDelay = defaultDelay;
      this.task = this.doReject = this.doResolve = this.completionPromise = this.deferred = null;
    }
    trigger(task, delay = this.defaultDelay) {
      this.task = task;
      this.deferred?.dispose();
      this.deferred = null;
      if (!this.completionPromise) {
        this.completionPromise = new Promise((resolve, reject) => {
          this.doResolve = resolve;
          this.doReject = reject;
        }).then(() => {
          this.doResolve = this.completionPromise = null;
          if (this.task) {
            let task = this.task;
            this.task = null;
            return task();
          }
        });
      }
      task = () => {
        this.deferred = null;
        this.doResolve?.(null);
      };
      this.deferred =
        delay === MicrotaskDelay
          ? createMicrotaskDeferred(task)
          : createTimeoutDeferred(delay, task);
      return this.completionPromise;
    }
    isTriggered() {
      return !!this.deferred?.isTriggered();
    }
    cancel() {
      this.deferred?.dispose();
      this.deferred = null;
      if (this.completionPromise) {
        this.doReject?.(new CancellationError());
        this.completionPromise = null;
      }
    }
    dispose() {
      this.cancel();
    }
  };
  ThrottledDelayer = class {
    constructor() {
      this.delayer = new Delayer(100);
      this.throttler = new Throttler();
    }
    trigger(promiseFactory, delay) {
      return this.delayer.trigger(() => this.throttler.queue(promiseFactory), delay);
    }
    isTriggered() {
      return this.delayer.isTriggered();
    }
    cancel() {
      this.delayer.cancel();
    }
    dispose() {
      this.delayer.dispose();
      this.throttler.dispose();
    }
  };
  Limiter = class {
    constructor() {
      this._size = 0;
      this._isDisposed = false;
      this.outstandingPromises = [];
      this.runningPromises = 0;
      this._onDrained = new Emitter();
    }
    get size() {
      return this._size;
    }
    queue(factory) {
      if (this._isDisposed) throw Error("Object has been disposed");
      this._size++;
      return new Promise((resolve, reject) => {
        this.outstandingPromises.push({
          factory: factory,
          c: resolve,
          e: reject,
        });
        this.consume();
      });
    }
    consume() {
      for (; this.outstandingPromises.length && this.runningPromises < 4;) {
        let queuedTask = this.outstandingPromises.shift();
        this.runningPromises++;
        let promise = queuedTask.factory();
        promise.then(queuedTask.c, queuedTask.e);
        promise.then(
          () => this.consumed(),
          () => this.consumed()
        );
      }
    }
    consumed() {
      if (!this._isDisposed) {
        this.runningPromises--;
        if (--this._size === 0) {
          this._onDrained.fire();
        }
        if (this.outstandingPromises.length > 0) {
          this.consume();
        }
      }
    }
    clear() {
      if (this._isDisposed) throw Error("Object has been disposed");
      this.outstandingPromises.length = 0;
      this._size = this.runningPromises;
    }
    dispose() {
      this._isDisposed = true;
      this._size = this.outstandingPromises.length = 0;
      this._onDrained.dispose();
    }
  };
  RunOnceScheduler = class {
    constructor(runner) {
      this.timeoutToken = undefined;
      this.runner = runner;
      this.timeout = 200;
      this.timeoutHandler = this.onTimeout.bind(this);
    }
    dispose() {
      this.cancel();
      this.runner = null;
    }
    cancel() {
      if (this.isScheduled()) {
        clearTimeout(this.timeoutToken);
        this.timeoutToken = undefined;
      }
    }
    schedule(delay = this.timeout) {
      this.cancel();
      this.timeoutToken = setTimeout(this.timeoutHandler, delay);
    }
    get delay() {
      return this.timeout;
    }
    set delay(timeout) {
      this.timeout = timeout;
    }
    isScheduled() {
      return this.timeoutToken !== undefined;
    }
    flush() {
      if (this.isScheduled()) {
        this.cancel();
        this.runner?.();
      }
    }
    onTimeout() {
      this.timeoutToken = undefined;
      if (this.runner) {
        this.runner?.();
      }
    }
  };
  DeferredPromise = class {
    get isSettled() {
      return !!this.outcome;
    }
    get value() {
      return this.outcome?.outcome === 0 ? this.outcome?.value : undefined;
    }
    constructor() {
      this.p = new Promise((resolve, reject) => {
        this.completeCallback = resolve;
        this.errorCallback = reject;
      });
    }
    complete(value) {
      return this.isSettled
        ? Promise.resolve()
        : new Promise((resolve) => {
            this.completeCallback(value);
            this.outcome = {
              outcome: 0,
              value: value,
            };
            resolve();
          });
    }
    error(value) {
      return this.isSettled
        ? Promise.resolve()
        : new Promise((resolve) => {
            this.errorCallback(value);
            this.outcome = {
              outcome: 1,
              value: value,
            };
            resolve();
          });
    }
    cancel() {
      return this.error(new CancellationError());
    }
  };
  (function (promisesNs) {
    promisesNs.settled = async function (promises) {
      let firstError = undefined,
        results = await Promise.all(
          promises.map((item) =>
            item.then(
              (result) => result,
              (error) => {
                firstError ||= error;
              }
            )
          )
        );
      if (typeof firstError !== "undefined") throw firstError;
      return results;
    };
    promisesNs.withAsyncBody = function (bodyFn) {
      return new Promise(async (resolve, reject) => {
        try {
          await bodyFn(resolve, reject);
        } catch (error) {
          undefined;
          reject(error);
        }
      });
    };
  })((Promises ||= {}));
  AsyncIterableObject = class {
    constructor(executor) {
      this._state = 0;
      this.JSC$8781__results = [];
      this._error = null;
      this.JSC$8781__onStateChanged = new Emitter();
      queueMicrotask(async () => {
        let emitter = {
          emitOne: (item) => this.emitOne(item),
          emitMany: (items) => this.emitMany(items),
          reject: (error) => this.reject(error),
        };
        try {
          await Promise.resolve(executor(emitter));
          this.resolve();
        } catch (error) {
          undefined;
          this.reject(error);
        } finally {
          emitter.emitOne = undefined;
          emitter.emitMany = undefined;
          emitter.reject = undefined;
        }
      });
    }
    [Symbol.asyncIterator]() {
      var index = 0;
      return {
        next: async () => {
          do {
            if (this._state === 2)
              throw this._error instanceof Error ? this._error : Error(String(this._error));
            if (index < this.JSC$8781__results.length)
              return {
                done: false,
                value: this.JSC$8781__results[index++],
              };
            if (this._state === 1)
              return {
                done: true,
                value: undefined,
              };
            await VsCodeEvent.toPromise(this.JSC$8781__onStateChanged.event);
          } while (1);
        },
        return: async () => ({
          done: true,
          value: undefined,
        }),
      };
    }
    map(mapFn) {
      return mapAsyncIterable2(this, mapFn);
    }
    filter(filterFn) {
      return filterAsyncIterable2(this, filterFn);
    }
    toPromise() {
      return asyncIterableToArray(this);
    }
    emitOne(item) {
      if (this._state === 0) {
        this.JSC$8781__results.push(item);
        this.JSC$8781__onStateChanged.fire();
      }
    }
    emitMany(items) {
      if (this._state === 0) {
        this.JSC$8781__results = this.JSC$8781__results.concat(items);
        this.JSC$8781__onStateChanged.fire();
      }
    }
    resolve() {
      if (this._state === 0) {
        this._state = 1;
        this.JSC$8781__onStateChanged.fire();
      }
    }
    reject(_error) {
      if (this._state === 0) {
        this._state = 2;
        this._error = _error;
        this.JSC$8781__onStateChanged.fire();
      }
    }
  };
  (function (items) {
    return new AsyncIterableObject((emitter) => {
      emitter.emitMany(items);
    });
  })([]);
  ProducerConsumer = class ProducerConsumer {
    constructor() {
      this._unsatisfiedConsumers = [];
      this._unconsumedValues = [];
    }
    get hasFinalValue() {
      return !!this._finalValue;
    }
    produce(result) {
      this._ensureNoFinalValue();
      if (this._unsatisfiedConsumers.length > 0) {
        let consumer = this._unsatisfiedConsumers.shift();
        this._resolveOrRejectDeferred(consumer, result);
      } else this._unconsumedValues.push(result);
    }
    _ensureNoFinalValue() {
      if (this._finalValue)
        throw new BugIndicatingError(
          "ProducerConsumer: cannot produce after final value has been set"
        );
    }
    _resolveOrRejectDeferred(deferred, result) {
      if (result.ok) {
        deferred.complete(result.value);
      } else {
        deferred.error(result.error);
      }
    }
    consume() {
      if (this._unconsumedValues.length > 0 || this._finalValue) {
        var a =
          this._unconsumedValues.length > 0 ? this._unconsumedValues.shift() : this._finalValue;
        return a.ok ? Promise.resolve(a.value) : Promise.reject(a.error);
      }
      a = new DeferredPromise();
      this._unsatisfiedConsumers.push(a);
      return a.p;
    }
  };
  AsyncIterableProducer = class {
    constructor(executor) {
      this._producerConsumer = new ProducerConsumer();
      this.JSC$8792__iterator = {
        next: () => this._producerConsumer.consume(),
        return: () =>
          Promise.resolve({
            done: true,
            value: undefined,
          }),
        throw: async (error) => {
          this._finishError(error);
          return {
            done: true,
            value: undefined,
          };
        },
      };
      queueMicrotask(async () => {
        let promise = executor({
          emitOne: (value) =>
            this._producerConsumer.produce({
              ok: true,
              value: {
                done: false,
                value: value,
              },
            }),
          emitMany: (values) => {
            for (let value of values)
              this._producerConsumer.produce({
                ok: true,
                value: {
                  done: false,
                  value: value,
                },
              });
          },
          reject: (error) => this._finishError(error),
        });
        if (!this._producerConsumer.hasFinalValue)
          try {
            await promise;
            this._finishOk();
          } catch (error) {
            undefined;
            this._finishError(error);
          }
      });
    }
    map(mapFn) {
      return mapAsyncIterableProducer(this, mapFn);
    }
    filter(filterFn) {
      return filterAsyncIterableProducer(this, filterFn);
    }
    _finishOk() {
      if (!this._producerConsumer.hasFinalValue) {
        setFinalValue(this._producerConsumer, {
          ok: true,
          value: {
            done: true,
            value: undefined,
          },
        });
      }
    }
    _finishError(error) {
      if (!this._producerConsumer.hasFinalValue) {
        setFinalValue(this._producerConsumer, {
          ok: false,
          error: error,
        });
      }
    }
    [Symbol.asyncIterator]() {
      return this.JSC$8792__iterator;
    }
  };
  (function (items) {
    return new AsyncIterableProducer((emitter) => {
      emitter.emitMany(items);
    });
  })([]);
  LoadingSpinner = ({ size = 32, className: className, ...restProps }) => (
    <SymbolIcon
      name="progress_activity"
      size={typeof size === "number" ? size : undefined}
      style={
        typeof size === "string"
          ? {
              width: size,
              height: size,
            }
          : undefined
      }
      className={joinClassNames("animate-spin", className)}
      {...restProps}
    />
  );
  OVERLAY_ICON_BUTTON_CLASSES = {
    base: "text-white/90 hover:text-white focus-visible:outline-white/70",
    sm: "hover:bg-white/15 active:bg-white/25",
    md: "bg-black/50 hover:bg-black/70 active:bg-black/80",
  };
  CARD_ICON_BUTTON_CLASSES = {
    base: "text-foreground focus-visible:outline-primary",
    sm: "hover:bg-secondary",
    md: "border border-border bg-card hover:bg-secondary",
  };
  MediaModalIconButton = ({
    icon: icon,
    label: label,
    onClick: onClick,
    disabled: disabled,
    size = "md",
    surface = "overlay",
    className: className,
    "data-testid": testId,
  }) => (
    <button
      type="button"
      aria-label={label}
      title={label}
      data-testid={testId}
      disabled={disabled}
      onMouseDown={(event) => {
        event.preventDefault();
      }}
      onClick={(event) => {
        event.stopPropagation();
        onClick();
      }}
      className={joinClassNames(
        "flex shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors",
        size === "sm" ? "h-8 w-8" : "h-10 w-10",
        getMediaIconButtonClasses(surface, size),
        "focus-visible:outline focus-visible:outline-2",
        "disabled:pointer-events-none disabled:opacity-40",
        className
      )}
    >
      {typeof icon === "string" ? <SymbolIcon name={icon} size={size === "sm" ? 20 : 22} /> : icon}
    </button>
  );
  PortalContainerContext = React.createContext(null);
  SAFE_MEDIA_MIME_REGEX =
    /^(?:image\/(?:bmp|gif|jpeg|jpg|png|tiff|webp|x-icon|heic|heif|avif|x-ms-bmp)|video\/(?:3gpp|avi|mpeg|mpg|mp4|ogg|webm|x-flv|matroska|x-matroska|quicktime|x-ms-wmv))$/i;
  defaultDownloadFeature = createDownloadFeature(async function (blob, download) {
    var type = blob.type.split(";")[0].trim().toLowerCase();
    type = SAFE_MEDIA_MIME_REGEX.test(type) ? type : "application/octet-stream";
    var objectUrl = objectUrlFromSafeSource2(
      new Blob([blob], {
        type: type,
      })
    );
    try {
      let element = document.createElement("a");
      setAnchorHref(element, objectUrl);
      element.download = download;
      element.click();
    } finally {
      setTimeout(() => {
        URL.revokeObjectURL(objectUrl);
      }, 6e4);
    }
  });
  ContextMenuPopupContext = React.createContext(null);
  ContextMenuPopupProvider = ({ children: children, popup: popup }) => {
    var value = React.useMemo(
      () => ({
        popup: popup,
      }),
      [popup]
    );
    return (
      <ContextMenuPopupContext.Provider value={value}>{children}</ContextMenuPopupContext.Provider>
    );
  };
  useContextMenuPopup = () =>
    React.useContext(ContextMenuPopupContext) ?? {
      popup: undefined,
    };
  modalStack = [];
  modalStackListeners = new Set();
  dismissedModalStackDepth = 0;
  modalDismissedStackDepth = 0;
  modalPointerPhase = "idle";
  isPointerOrTouchPress = false;
  POINTER_RELEASE_EVENT_TYPES = new Set(["pointerup", "touchend", "mousedown", "mouseup", "click"]);
  isPointerInWindow = true;
  pointerInWindowListeners = new Set();
  isWindowDragging = false;
  windowDragListeners = new Set();
  EMPTY_PROPS = {};
  disabledIndices = Object.freeze([]);
  activeTriggerProps = Object.freeze({});
  majorVersion = parseInt(React.version, 10);
  ("use client");
  UNINITIALIZED = {};
  if (typeof process !== "undefined" && process.env && process.env.NODE_ENV !== "production") {
    warnedMessages = new Set();
  }
  REACT_LAZY_TYPE = Symbol.for("react.lazy");
  COMPONENT_NAME_REGEX = /^[A-Z][A-Za-z0-9$]*$/;
  LOWERCASE_CHAR_REGEX = /[a-z]/;
  ("use client");
  PopoverPositionerContext = React.createContext(undefined);
  ("use client");
  PopoverRootContext = React.createContext(undefined);
  STARTING_STYLE_ATTRS = {
    ["data-starting-style"]: "",
  };
  ENDING_STYLE_ATTRS = {
    ["data-ending-style"]: "",
  };
  stateAttributesMapping9 = {
    transitionStatus(status) {
      return status === "starting"
        ? STARTING_STYLE_ATTRS
        : status === "ending"
          ? ENDING_STYLE_ATTRS
          : null;
    },
  };
  POPUP_OPEN_ATTRS = {
    ["data-popup-open"]: "",
  };
  POPUP_OPEN_PRESSED_ATTRS = {
    ["data-popup-open"]: "",
    ["data-pressed"]: "",
  };
  OPEN_ATTRS = {
    ["data-open"]: "",
  };
  CLOSED_ATTRS = {
    ["data-closed"]: "",
  };
  ANCHOR_HIDDEN_ATTRS = {
    ["data-anchor-hidden"]: "",
  };
  stateAttributesMapping2 = {
    open(isOpen) {
      return isOpen ? POPUP_OPEN_ATTRS : null;
    },
  };
  stateAttributesMapping5 = {
    open(isOpen) {
      return isOpen ? POPUP_OPEN_PRESSED_ATTRS : null;
    },
  };
  stateAttributesMapping = {
    open(isOpen) {
      return isOpen ? OPEN_ATTRS : CLOSED_ATTRS;
    },
    anchorHidden(isAnchorHidden) {
      return isAnchorHidden ? ANCHOR_HIDDEN_ATTRS : null;
    },
  };
  ("use client");
  React.forwardRef(function (props, forwardedRef) {
    var { render: render, className: className, style: style, ...elementProps } = props,
      { store: store } = usePopoverRootContext();
    store = store.useState("open");
    var {
      arrowRef: arrowRef,
      side: side,
      align: align,
      arrowUncentered: arrowUncentered,
      arrowStyles: arrowStyles,
    } = usePopoverPositionerContext();
    return useRenderElement("div", props, {
      state: {
        open: store,
        side: side,
        align: align,
        uncentered: arrowUncentered,
      },
      ref: [forwardedRef, arrowRef],
      props: [
        {
          style: arrowStyles,
          "aria-hidden": true,
        },
        elementProps,
      ],
      stateAttributesMapping: stateAttributesMapping,
    });
  });
  ("use client");
  backdropStateAttributesMapping = {
    ...stateAttributesMapping,
    ...stateAttributesMapping9,
  };
  React.forwardRef(function (props, forwardedRef) {
    var { render: render, className: className, style: style, ...elementProps } = props,
      { store: store } = usePopoverRootContext(),
      open = store.useState("open"),
      mounted = store.useState("mounted"),
      transitionStatus = store.useState("transitionStatus"),
      openChangeReason = store.useState("openChangeReason");
    return useRenderElement("div", props, {
      state: {
        open: open,
        transitionStatus: transitionStatus,
      },
      ref: [store.context.backdropRef, forwardedRef],
      props: [
        {
          role: "presentation",
          hidden: !mounted,
          style: {
            pointerEvents: openChangeReason === "trigger-hover" ? "none" : undefined,
            userSelect: "none",
            WebkitUserSelect: "none",
          },
        },
        elementProps,
      ],
      stateAttributesMapping: backdropStateAttributesMapping,
    });
  });
  ("use client");
  CompositeRootContext = React.createContext(undefined);
  ("use client");
  if (typeof process !== "undefined" && process.env && process.env.NODE_ENV !== "production") {
    loggedBaseUiErrors = new Set();
  }
  SafeReact = {
    ...React,
  };
  ("use client");
  noop2 = () => {};
  useIsoLayoutEffect = typeof document !== "undefined" ? React.useLayoutEffect : noop2;
  ("use client");
  useInsertionEffect = SafeReact.useInsertionEffect;
  useSafeInsertionEffect =
    useInsertionEffect && useInsertionEffect !== SafeReact.useLayoutEffect
      ? useInsertionEffect
      : (effect) => effect();
  willChangeContainingBlockRe = /transform|translate|scale|rotate|perspective|filter/;
  containContainingBlockRe = /paint|layout|strict|content/;
  isCssValueNotNone = (value) => !!value && value !== "none";
  ("use client");
  ("use client");
  ClosePartContext = React.createContext(undefined);
  ("use client");
  PopoverClose = React.forwardRef(function (props, forwardedRef) {
    var {
        render: render,
        className: className,
        style: style,
        disabled = false,
        nativeButton = true,
        ...elementProps
      } = props,
      { buttonRef: buttonRef, getButtonProps: getButtonProps } = useButton({
        disabled: disabled,
        focusableWhenDisabled: false,
        native: nativeButton,
      }),
      { store: store } = usePopoverRootContext();
    useRegisterClosePart();
    return useRenderElement("button", props, {
      ref: [forwardedRef, buttonRef],
      props: [
        {
          onClick(event) {
            store.setOpen(false, createChangeEventDetails("close-press", event.nativeEvent));
          },
        },
        elementProps,
        getButtonProps,
      ],
    });
  });
  ("use client");
  globalId = 0;
  useId = SafeReact.useId;
  ("use client");
  ("use client");
  React.forwardRef(function (props, ref) {
    var { render: render, className: className, style: style, ...elementProps } = props,
      { store: store } = usePopoverRootContext(),
      id = useBaseUiId(elementProps.id);
    useSyncedValueWithCleanup(store, "descriptionElementId", id);
    return useRenderElement("p", props, {
      ref: ref,
      props: [
        {
          id: id,
        },
        elementProps,
      ],
    });
  });
  hasNavigator = typeof navigator !== "undefined";
  if (hasNavigator) {
    var userAgentData = navigator.userAgentData;
    initialNavigatorData = userAgentData?.platform
      ? {
          platform: userAgentData.platform,
          maxTouchPoints: navigator.maxTouchPoints,
        }
      : {
          platform: navigator.platform ?? "",
          maxTouchPoints: navigator.maxTouchPoints ?? -1,
        };
  } else
    initialNavigatorData = {
      platform: "",
      maxTouchPoints: -1,
    };
  navigatorData = initialNavigatorData;
  if (hasNavigator) {
    var userAgentData2 = navigator.userAgentData;
    initialPlatform = userAgentData2?.platform
      ? userAgentData2.platform
      : (navigator.platform ?? "");
  } else initialPlatform = "";
  platform = initialPlatform;
  userAgent2 = getUserAgent();
  isWebKit =
    typeof CSS !== "undefined" && CSS.supports
      ? CSS.supports("-webkit-backdrop-filter:none")
      : false;
  isIOS =
    navigatorData.platform === "MacIntel" && navigatorData.maxTouchPoints > 1
      ? true
      : /iP(hone|ad|od)|iOS/.test(navigatorData.platform);
  isFirefox = hasNavigator && /firefox/i.test(userAgent2);
  isSafari = hasNavigator && /apple/i.test(navigator.vendor);
  isAndroid = (hasNavigator && /android/i.test(platform)) || /android/i.test(userAgent2);
  isMac = hasNavigator && platform.toLowerCase().startsWith("mac") && !navigator.maxTouchPoints;
  isJSDOM = userAgent2.includes("jsdom/");
  ("use client");
  EMPTY = [];
  ("use client");
  Timeout = class {
    constructor() {
      this.currentId = 0;
      this.clear = () => {
        if (this.currentId !== 0) {
          clearTimeout(this.currentId);
          this.currentId = 0;
        }
      };
      this.disposeEffect = () => this.clear;
    }
    start(delay, callback) {
      this.clear();
      this.currentId = setTimeout(() => {
        this.currentId = 0;
        callback();
      }, delay);
    }
  };
  ("use client");
  FloatingDelayGroupContext = React.createContext({
    hasProvider: false,
    timeoutMs: 0,
    delayRef: {
      current: 0,
    },
    initialDelayRef: {
      current: 0,
    },
    timeout: new Timeout(),
    currentIdRef: {
      current: null,
    },
    currentContextRef: {
      current: null,
    },
  });
  sides = ["top", "right", "bottom", "left"];
  alignments = ["start", "end"];
  sides.reduce(
    (acc, item) => acc.concat(item, `${item}-${alignments[0]}`, `${item}-${alignments[1]}`),
    []
  );
  min = Math.min;
  max = Math.max;
  round = Math.round;
  floor = Math.floor;
  oppositeSideMap = {
    left: "right",
    right: "left",
    bottom: "top",
    top: "bottom",
  };
  leftRightSides = ["left", "right"];
  rightLeftSides = ["right", "left"];
  topBottomSides = ["top", "bottom"];
  bottomTopSides = ["bottom", "top"];
}
