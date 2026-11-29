// @ts-nocheck
/*
 * Antigravity v2.34.0 — Pre-build ES Module (12_comments_find_editor)
 * Description: Comment scopes, find context, code & annotation views
 * Top-level functions: 459 | JSX elements: 355 | Exports: 232 | Imports from 10 modules
 */

import { React, ReactDOM } from "../runtime/vendors";
import { __S } from "../runtime/sharedState";
import {
  isMessage,
  codeiumCommonPb,
  create,
  useAgentManagerServices,
} from "./01_closure_runtime_and_contexts";
import { cortexPb } from "./03_protobuf_schemas_b";
import {
  analyticsEvents,
  isPlannerResponseError,
  uiErrorIds,
  generateUuid,
  parseUri,
  makeDiffBoxKey,
  createFileUri,
  metaKey,
  win322,
  timestampMs,
  UriUtils,
  equals,
  fromJsonString,
  toJsonString,
  jetskiCortexPb,
} from "./04_protobuf_xstate_diff";
import {
  isPlainObject4,
  parseJsonObject,
  ResolveWorkspaceUrlPreviewRequestSchema,
  encodeCustomViewId,
  parseViewCascadeId,
  isCustomViewCascadeId,
  isPlaceholderCascadeId,
  parseCustomViewRoute,
  prefixParentBaseUrl,
  useFeatureManager,
  useLatestRef4,
  ProjectSchema,
  ListContextProvidersRequestSchema,
  ResolveContextUriRequestSchema,
  SlashCommandDefinitionSchema,
  joinClassNames,
  StartAudioTranscriptionRequestSchema,
  GetInputCompletionRequestSchema,
  connectErrorFrom,
  SendInputCompletionFeedbackRequestSchema,
  SendAudioChunkRequestSchema,
  EndAudioSessionRequestSchema,
} from "./05_connectrpc_services";
import {
  selectSidebarProjectSections,
  createCommand,
  isHTMLElement,
  createState,
  command,
  isMacOS,
  command2,
  $extendCaretToRange,
  command3,
  $splitAtPointCaret,
  isMember,
  command4,
  $getRoot,
  getterTableOf,
  getTextSlices,
  drop,
  keyOf,
  recordUiClientError,
  blur,
  needsBlockCursor,
  command5,
  setEditable,
  isCascadeRunning,
  $setCompositionKey,
  setterTableOf,
  dragstart,
  booleanValue,
  setNodeIndentFromDOM,
  applyDOMRange,
  dragover,
  $onUpdate,
  nullableStringValue,
  $setFormatFromDOM,
  getChildrenKeys,
  $getSelection,
  setterDefaultOf,
  $isChildCaret,
  trySanitizeUrl,
  leaveConversation,
  setContent,
  $setSelection,
  hasNext,
  command6,
  isTrajectoryUnread,
  invariant,
  $addUpdateTag,
  $createNodeSelection,
  command7,
  getCascadeWorkingStatus,
  setActiveTab,
  getDOMSelection,
  stringFieldSchema,
  $rewindSiblingCaret,
  CAN_USE_DOM,
  $getCaretRangeInDirection,
  validateAndExportNodeJSON,
  $getSelectionSlotFrame,
  $getSlotNames,
  enumValue,
  $caretRangeFromSelection,
  setAnchorHref,
  altKey,
  getActiveEditorDocument,
  $getSlotNode,
  $getNodeByKey,
  nodeSchema,
  $isTextPointCaret,
  getPointNode,
  withField,
  CAN_USE_BEFORE_INPUT,
  $isNodeSelection,
  IS_IOS,
  getActiveEditor,
  getDOMSelectionPoints,
  $isSelectionCapturedInDecoratorInput,
  IS_SAFARI,
  getChildrenSize,
  isBrowserSubagent,
  getIndexWithinParent,
  isDescendantNode,
  resolveRootConversationId,
  getSidePanelPane,
  getParentOrThrow,
  visitPlainTextTokens,
  IS_APPLE_WEBKIT,
  getNearestEditorFromDOMNode,
  getNextSiblings,
  initialTrajectorySummariesState,
  setIframeSrcdocWithIntent,
  windowOpen,
  addClassNamesToElement,
  sortDescendingBy,
  $isElementNode,
  setDraftComment,
  isSelectionWithinEditor,
  getActiveElement,
  clearDraftComment,
  $deleteSelectedNodes,
  getTrajectorySummary,
  mergeRegister,
  $isRangeSelection,
  $insertNodes,
  setSidePanelOpen,
  ElementNode,
  $createLineBreakNode,
  selectBattleModeInfo,
  setContent2,
  shallowMergeConfig,
  $getPreviousSelection,
  $applyNodeReplacement,
  setActiveTab2,
  resolveDOMSlotSelectionPoint,
  insertParagraph,
  iterLexicalEditorElements,
  ParagraphNode,
  resultEqualityCheck,
  command9,
  hasAnyKey,
  getActiveElementDeep,
  deleteSelectionCharacter,
  useStore,
  INSERT_LINE_BREAK_COMMAND,
  $normalizeSelectionInRoot,
  useDispatch,
  INSERT_PARAGRAPH_COMMAND,
  isDOMNode,
  $isShadowRootNode,
  $getAdjacentNode,
  useSelector,
  domParserParseFromString,
  CONTROLLED_TEXT_INSERTION_COMMAND,
  getComposedParentElement,
  $normalizeSelection__EXPERIMENTAL,
  $copyNode,
  formatErrorMessage,
  paste,
  addEditorListener,
  getChildAtIndex,
  getOwnerDocument,
  REMOVE_TEXT_COMMAND,
  registerEditableListener,
  $getNearestNodeFromDOMNode,
  createEditor,
  useObservableState,
  tabId,
  DELETE_WORD_COMMAND,
  $isDecoratorNode,
  INTERNAL_$expandSelectionToWholeDocument,
  SettingsContext,
  selectIsConversationPaneOpen,
  useSyncExternalStoreWithSelectorModule,
  DELETE_LINE_COMMAND,
  registerNodeTransform,
  selectPrevious,
  setNodeDirectionFromDOM,
  setCascadeId,
  openUrlInNewTab,
  selectIsSidePanelOpen,
  FORMAT_TEXT_COMMAND,
  hasNodes,
  $createRangeSelection,
  UNDO_COMMAND,
  isDOMDocumentNode,
  REDO_COMMAND,
  markEditorStateFlushSync,
  usePrefValue,
  KEY_DOWN_COMMAND,
  getEditorPropertyFromDOMNode,
  resolveBattleModeInfo,
  MOVE_TO_END,
  isLexicalEditor,
  MOVE_TO_START,
  $getSlotFrame,
  KEY_ARROW_UP_COMMAND,
  $normalizeCaret,
  getAdjacentCaret,
  SELECTION_INSERT_CLIPBOARD_NODES_COMMAND,
  getDOMTextNode,
  KEY_ARROW_DOWN_COMMAND,
  $caretFromPoint,
  CLICK_COMMAND,
  KEY_ENTER_COMMAND,
  getElementByKey,
  $comparePointCaretNext,
  BEFORE_INPUT_COMMAND,
  useProjectManagementService,
  KEY_BACKSPACE_COMMAND,
  parseEditorState,
  isDOMShadowRoot,
  registerMutationListener,
  KEY_ESCAPE_COMMAND,
  getLastDescendant,
  shadowRoot,
  $getTextPointCaret,
  isModifierMatch,
  KEY_DELETE_COMMAND,
  $getFirstDescendant,
  setTextNodeRange,
  deleteSelectionByUnit,
  matchesKeyAndModifiers,
  getSidePanelV2Pane,
  KEY_TAB_COMMAND,
  $findMatchingParent,
  $getDOMSlot,
  $setSelectionFromCaretRange,
  SET_TEXT_FORMAT_COMMAND,
  setRootElement,
  OUTDENT_CONTENT_COMMAND,
  $parseSerializedNodeImpl,
  $getCaretRange,
  $getChildCaretAtIndex,
  KEY_ARROW_RIGHT_COMMAND,
  setSelectionTextFormat,
  getLastUserInputTimeMs,
  copy,
  $getChildCaret,
  $getLastChildNode,
  getAllTextNodes,
  KEY_ARROW_LEFT_COMMAND,
  formatSelectionText,
  CUT_COMMAND,
  $getSiblingCaret,
  KEY_SPACE_COMMAND,
  getDOMShadowRoots,
  CLEAR_HISTORY_COMMAND,
  $isLineBreakNode,
} from "./06_redux_settings_zod";
import {
  TabNode,
  ListItemNode,
  $isTabNode,
  GhostTextNode,
  signal,
  watchedSignal,
  LexicalTypeaheadMenuPlugin,
  $createParagraphNode,
  $isGhostTextNode,
  getExtensionDependencyByName,
  SymbolIcon,
  $sliceSelectedTextNodeContent,
  getGoogleProductIconUri,
  $isAtEdgeOfElement,
  sanitizeToFragment,
  $inlineStylesFromStyleSheets,
  $shouldOverrideDefaultCharacterSelection,
  $moveCharacter,
  sanitizeHtmlToFragment,
  $createTextNode,
  $getNearestBlockElementAncestorOrThrow,
  $handleIndentAndOutdent,
  allowCustomSvgElement,
  $isParentElementRTL,
  effect,
  $isTextNode,
  escapeRegExp,
  objectKlassEquals,
  allowStyleAttributes,
  eventFiles,
  allowClassAttributes,
  TextNode,
  selTag,
  lexicalBuilderFromEditor,
  root,
  $isListNode,
  formatScopeItemMarkdown,
  LexicalComposerContext,
  tokenizeScopeItemLinks,
  $isListItemNode,
  createLexicalComposerContext,
  isSimpleText,
  isImageDataUrl,
  MenuOption,
  $createListItemNode,
  IGNORE_TAGS,
  ListNode,
  $createListNode,
  getDriveProviderLabel,
  useLexicalComposerContext,
  $generateHtmlFromNodes,
  ArtificialNode__DO_NOT_USE,
  getCachedDynamicContext,
  $createNodesFromDOM,
  useLayoutEffectImpl,
  hasScopeItemLink,
  stripNonRouteHash,
  INSERT_UNORDERED_LIST_COMMAND,
  INSERT_ORDERED_LIST_COMMAND,
  SanitizerTable,
  registerList,
  $isParagraphNode,
  HtmlSanitizerBuilder,
  formatUserInputPreview,
} from "./07_icons_and_svg_primitives";
import {
  replace,
  LoadingSpinner,
  $createBeautifulMentionNode,
  setLayoutFromUrl,
  stripGhostTextFromEditorState,
  editorStateJsonToChunks,
  useWindowFocused,
  serializeTextOrScopeItems,
  formatListNodesAsPlainText,
  insertContextScopeMention,
  $createContextScopeMentionNode,
  compareSubstringIgnoreCase2,
  insertSpaceAfterNode,
  isEditorStateEmpty,
  startsWithIgnoreCase2,
  splitBlockAtLineBreak,
  AgentServiceContext,
  Delayer,
  useRecordError,
  distinct,
  clearLexicalEditor,
  consumePendingMention,
  collectPendingMentionNodes,
  hasPendingUserInteraction,
  selectFirstWaitingStep,
  CLEAR_DISMISSED_STICKY_MENTION_COMMAND,
  isWindows3,
  getLayoutCascadeIds,
  isLinux2,
  selectTrajectoryTitle,
  findLayoutPaneByCascadeId,
  setFocusedPane,
  usePortalContainer,
  extractSubagentLabels,
  selectSortedTrajectoryGroups,
  useContextMenuPopup,
  sep,
  isTrajectoryActiveOrWaiting,
  selectHasRunningSubagents,
  parseUri2,
  startMicAudioCapture,
  selectSubagentSummaries,
  selectParentConversationId,
  selectChildTrajectoryIds,
  useAgentServiceContext,
  buildSubagentSummary,
} from "./08_ui_primitives_floating_date";
import {
  Button,
  useBuildBindings,
  KeybindingTooltip,
  ContextMenu,
  TooltipProvider2,
  HoverOverlay,
  HoverOverlayTrigger,
  HoverOverlayPortal,
  HoverOverlayPositioner,
  useLinkOpenPolicy,
  HoverOverlayPopup,
  VoiceRecordButton,
  isEditableElement,
  FuzzyMatchHighlight,
  useScrollOverflow,
  FileOrFolderIcon,
  URL_MATCH_REGEX,
  normalizeWwwUrl,
  readClipboardAsDataTransfer,
  createTooltipHandle,
} from "./09_agent_state_and_modals";
import {
  buildSelectionWatcherScript,
  useLogEvent,
  useLogObservabilityData,
  useLogClickEvent,
  ScopeItemMetadataContext,
  getWindowZoomLevel,
  isWcvProxyWebview,
  resolveWebviewViewportSize,
  getElementVisibleBounds,
  LogoOrSymbolIcon,
  createCopyMenuItem,
  isFindIgnoredNode,
  findPooledWebviewById,
  getWebviewPool,
  isMarketplaceBundleRoute,
  buildUriWithGroupKey,
  isMarketplaceItemRoute,
  useWebviewOverlayScale,
  unwrapAuthRedirectUrl,
  findTextAnchorOffsets,
  parseBrowserSelectionMessage,
} from "./10_window_render_artifacts";
import {
  PopoverClose2,
  isTargetWithinContainer,
  useCommandHandler,
  BrowserUrlBar,
  CatchBoundary,
  findSingleMatch,
  errorComponent,
  ClientOnly,
  useHydrated,
  trimPathLeft,
  isSameUrlOriginKey,
  RouterContext,
  joinPaths,
  trimPathRight,
  removeTrailingSlash,
  getLocationChangeInfo,
  SearchParamError,
  Popover,
  handleHashScroll,
  PopoverTrigger2,
  PopoverContent,
  useIsSplitViewEnabled,
  getRootSearchParams,
  useRouter,
  redirect,
  isRedirect,
  tinyInvariant,
  functionalUpdate,
  replaceEqualDeep,
  RouterCore,
  deepEqual2,
  createControlledPromise,
  isDangerousProtocol,
  normalizeNetErrorCode,
  WORKSPACE_SEARCH_PARAM_KEYS,
  getCertificateErrorMessage,
  useCommandMetadata,
  useKeybindingLabel,
  buildPageSecurityView,
} from "./11_tanstack_dnd_browser_history";
export let useIsSidecarsOpen;
export let useTrajectorySummary;
export let useAnyCascadeRunning;
export let useParentCascadeId;
export let useSubagentSummary;
export let Link;
export let HtmlSandboxFrame;
export let InputRegistryProvider;
export let Provider2;
export let BuiltinBrowserCaaBanner;
export let LexicalMessageInput;
export let CommentCard;
export let CommentBubble;
export let BuiltinBrowserToolbar;
export let useGroupedSubagentIds;
export let useIsConversationPinned;
export let useTrajectoryTitle;
export let SlashCommandMetadataProvider;
export let useBattleModeInfo;
export let useCascadeRunStatus;
export let useIsPendingUserInteraction;
export let useViewSubpath;
export let useGetEffectiveProjectId;
export let usePendingWaitingStep;
export let useGetViewId;
export let useActiveDraftSelection;
export let BrowserCommentOverlay;
export let useLeaveConversation;
export let contextCacheEpoch;
export let useTrajectoryId;
export let useResolvedDraftSelection;
export let useOpenConversation;
export let contextSearchResetSeq;
export let useTrajectoryProjectId;
export let useRestoredDiffDrafts;
export let contextSearchCache;
export let useIsCascadeKilled;
export let useNavigateToCustomView;
export let prefetchedProviderIds;
export let BASE_INPUT_EDITOR_CONFIG;
export let isCascadeUserCanceled;
export let useGetTabSearchParam;
export let useBattleId;
export let inFlightContextPrewarms;
export let CommentBox;
export let useIsCascadeUserCanceled;
export let useSetCascadeSearchParam;
export let useGetBattleId;
export let PendingCommentItem;
export let useSubagentSummary2;
export let useNavigateBack;
export let useIsHomeOpen;
export let inFlightUriResolutions;
export let SelectionPopupContainer;
export let useCascadeActivityState;
export let useNavigateForward;
export let useViewId;
export let SelectionPopup;
export let useSubagentSummaries;
export let useCanGoForward;
export let ALLOWED_SVG_ATTRIBUTES;
export let useWaitingSubagentCount;
export let useOpenConversationFromSource;
export let useRunningSubagentCount;
export let useSetProjectSearchParam;
export let RootRoute;
export let useSoleRunningSubagent;
export let useTabSearchParam;
export let useTrajectoryLastModified;
export let useSetTabSearchParam;
export let useMarkedAsUnread;
export let useIsAutomationTrajectory;
export let FindContext;
export let Router;
export let useIsCascadeArchived;
export let Component;
export let usePanelScope;
export let FindOwnershipContext;
export let useGetPanelScope;
export let HTML_TITLE_TAG_REGEX;
export let useIsCascadeUnread;
export let InputRegistryContext;
export let CommentsContext;
export let useIsAuxPaneResponsive;
export let useRegisterInputSurface;
export let useResolveProjectId;
export let isEditorContentEmpty;
export let useUrlProjectId;
export let useOpenOrReplaceConversation;
export let useNavigateToConversation;
export let useNavigateToSidecars;
export let useHasMicrophone;
export let compressImageToInlineData;
export let useTopLevelTrajectorySummaries;
export let compressImageFile;
export let useIsSidePanelPopover;
export let areTrajectorySummariesEqual;
export let useGetProjectSearchParam;
export let useNavigateToSidecar;
export let useSidecarsSearchQuery;
export let useNavigateToTrigger;
export let _equalityComparator;
export let useOnCommentScopeChange;
export let useCommentScope;
export let useCoordinatorSummaries;
export let useNavigateToForkedView;
export let useForkedRouteParams;
export let ContextScopeMenuOption;
export let useNavigateToBattle;
export let useSortedChildTrajectoryIds;
export let useVoiceDictation;
export let useServerUnreadSummaries;
export let useIsBattleActive;
export let useActiveSubagentIds;
export let useIsTouchInput;
export let ContextScopeOption;
export let useSidebarTrajectorySummaries;
export let useGetIsHomeOpen;
export let useGetConversationEnvironmentId;
let SVG_ID_REGEX;
let ScriptFreeHtmlSandboxFrame;
let CJK_SCRIPT_REGEX;
let matchers;
let normalizeListIndex;
let CONTEXT_SOURCE_LABEL_ACCESSOR;
let DEFAULT_TEXT_TRANSFORM_CONFIG;
let webviewPromptRegistryMap;
let linkPreloadTimeouts;
let contextProviderStoreCache;
let canIndentListItem;
let ClipboardImportExtension;
let LinkNode;
let NO_ITEM_SCORE;
let defaultClipboardImportOutput;
let AutoLinkNode;
let filterActiveTrajectoryIds;
let HTML_ATTRIBUTE_REGEX2;
let EMPTY_DRAFTS_MAP;
let generated8;
let EMPTY_ANCHOR_RECTS;
let HISTORY_MERGE_OPTIONS;
let InteractiveHtmlSandboxFrame;
let InlineCompletionPlugin;
let AutoLinkPlugin;
let SplitBeforeInlineDecoratorPlugin;
let EditorRefPlugin;
let DriveLinkPlugin;
let ContentEditableElement;
let EditableStatePlugin;
let UrlSecurityMenuRow;
let UrlSecuritySummaryRow;
let UrlSecurityCertificateDetails;
let UrlSecurityIndicator;
let ClipboardPastePlugin;
let ContentEditable;
let StripFormattingPlugin;
let ErrorBoundaryImpl;
let MessageInputContentEditable;
let MentionHoverCardContent;
let MentionDropdownOption;
let MentionsDropdownMenu;
let EditorKeybindingsPlugin;
let AndroidChromeImePlugin;
let MatchInner;
let Match;
let COS_DATA_ATTR_REGEX;
let useCommentDraft;
let ContextMentionsPlugin;
let DRAGON_FORMAT_MAP;
let noopCallback;
let dragonWindowStateSymbol;
let NUMERIC_ID_REGEX;
let useDraftCommentState;
let generated9;
let useIsCustomViewOpen;
let UUID_REGEX2;
let useDraftSelectionContext;
let SlashCommandsPlugin;
let createEmptyDraftSelection;
let PHONE_NUMBER_REGEX;
let ContextScopeMentionNode;
let PendingMentionGuardPlugin;
let matchesPrefix;
let json6;
let MARKDOWN_SKIP_PATTERNS;
let findFirstLeafListItem;
let WORD_SEPARATORS;
let attributeFilter2;
let cosBaseSanitizerBuilder;
let LISTBOX_NAV_KEYS;
let ACTIVE_LINK_PROPS;
let json7;
let FuzzyScore;
let NUMERIC_STRING_REGEX;
let EMPTY_LINK_PROPS;
let CODE_FENCE_BLOCK_REGEX;
let CLIPBOARD_MIME_SERIALIZERS;
let LINK_OBSERVER_OPTIONS;
let TOGGLE_LINK_COMMAND;
let GetClipboardDataExtension;
let contextUriItemCache;
let DISABLED_LINK_PROPS;
let canvasSanitizerBuilder;
let $exportMimeType;
let headingNodeGenerated;
let ACTIVE_LINK_ATTRS;
let sanitizeCosHtml;
let AUTO_LINK_SEPARATOR_REGEX;
let DecoratorPastePlugin;
let isTopLevelListNode;
let DRAG_DROP_PASTE;
let revertedMentionCounts;
let TRANSITIONING_LINK_ATTRS;
let priority;
let deviceChooserStateMap;
let SHARED_EMPTY_ARRAY;
let importPlainTextToSelection;
let NO_SCORE;
let Route;
let BCP47_LANGUAGE_TAG_REGEX;
let $importMimeType;
let json8;
let HeadingNode;
let buildTextSelectionScript;
let FileRoute;
let SVG_ATTRIBUTE_CASE_MAP;
let useIframeMessageBridge;
let LazyRoute;
let SVG_LOCAL_REF_ATTRIBUTES;
let EMPTY_SELECTION_SHORTCUTS;
let AudioTailBuffer;
let DEFAULT_TRAJECTORY_META;
let SVG_URL_CHECKED_ATTRIBUTES;
let EMPTY_COMMENT_SHORTCUTS;
let MENTION_NODE_TYPES;
let MatchContext;
let HTML_VOID_ELEMENTS;
let EMPTY_IFRAME_CSS_VARS;
let URL_SCHEME_MATCH_REGEX;
let SVG_LOCAL_REF_REGEX;
let TRAILING_URL_PUNCT_REGEX;
let providers;
let latestViewedCascadeCache;
let SVG_LOCAL_URL_REF_REGEX;
let expandNodeBuilders;
let CONTEXT_ITEM_FUZZY_ACCESSOR;
let useIsomorphicLayoutEffect3;
let authProviders;
let EMPTY_UNREAD_IDS;
let HTML_TAG_OR_COMMENT_REGEX;
let separatorRegex;
let DRIVE_LINK_RESOLVE_TIMEOUT_ERROR;
let hasMentionNodeSupport;
let composeHandlers;
let ALLOWED_SVG_TAG_MAP;
let LEADING_PUNCTUATION_REGEX;
let title;
let WORKSPACE_RESOURCE_TYPES;
let BASIC_HTML_ENTITIES;
let sanitizeAsrTranscript;
let inFlightUriResolutionMeta;
let createCutMenuItem;
let resolveCurrentProjectId;
let HTTP_OR_MAILTO_REGEX;
let WINDOWS_RESERVED_NAME_REGEX;
let defaultMentionComponent;
let HTML_ANCHOR_TAG_REGEX;
let editorUrlNodeBuilders;
let BIDI_CONTROL_CHARS_REGEX;
let HTML_HREF_ATTR_REGEX;
let ALLOWED_DOWNLOAD_MIME_EXTENSIONS;
let CLOSING_BLOCK_TAG_REGEX;
let EXTENSION_MIME_TYPES;
let OPENING_LIST_TAG_REGEX;
let startsWithNestedList;
let isContentListItemNode;
let BASE64_EXPANSION_RATIO;
let getCollapsedAnchor;
let HTML_BR_TAG_REGEX;
let fileDataUrlCache;
let isListItemEffectivelyEmpty;
let svgHtmlSanitizer;
let readFileAsDataUrl;
let isEditorMultiline;
let HTML_COMMENT_REGEX;
let resizeAndCompressImage;
let useLegacyVoiceDictation;
let URL_CONTINUATION_CHAR_REGEX;
let isSelectionAtEditorStart;
let HTML_TAG_REGEX;
let DEFAULT_LIST_THEME;
let strokeDasharray;
let EMPTY_COMMENT_ANCHORS;
let topLevelSummariesCache;
let compressImageDataUrl;
let isSelectionAtEditorEnd;
let TEXT_FORMAT_SHORTCUT_KEYS;
let EMPTY_SLASH_COMMANDS;
let webviewDownloadStores;
let weakSet7;
let hasNonGhostContent;
let createMentionsEditorConfig;
let weakSet8;
let sidebarSummariesCache;
let webviewSelectionTokens;
let markListsDirty;
let sidebarIndexCache;
let webviewHighlightNames;
let BaseRoute;
let useReworkedVoiceDictation;
let contextSearchSeqCounter;
let isFiniteNumber;
let BaseRootRoute;
let getSidebarTrajectoryEntries;
let clampFrameMaxHeight;
let cancelTranscriptionCatchUp;
let contextSearchSeqMap;
let MentionsDropdownContext;
let toPositiveFiniteOrZero;
let clipboardSanitizerBuilder;
let EMPTY_COORDINATOR_SUMMARIES;
let CSS_VAR_NAME_REGEX;
let ANDROID_COMPOSITION_INPUT_TYPES;
let NAMED_HTML_ENTITIES;
let coordinatorSummariesCache;
let UNSAFE_CSS_VALUE_REGEX;
let graphemeSegmenter;
let IME_COMPOSITION_INPUT_TYPES;
let clipboardGlobalAttrsWithId;
let clipboardEventTimeout;
let dummyMatchContext;
let getCoordinatorTrajectoryEntries;
let NON_COMPOSING_INPUT_TYPES;
let clipboardAriaGlobalAttrs;
let menuRenderFn;
let lastCopiedLexicalList;
let clipboardHtmlSanitizer;
let createMentionsMenuRenderer;
let toRectStyle;
let sortIndexedSummaries;
let archivedSummariesCache;
let buildHostThemeStyleTag;
let BULLET_LIST_TRIGGER_REGEX;
let areTrajectoryEntriesEqual;
let serverUnreadSummariesCache;
let ORDERED_LIST_TRIGGER_REGEX;
let LEXICAL_NUMBER_REGEX;
let hasRangeOrNodeSelection;
let ReactExtension;
let HTML_DOCUMENT_PREAMBLE_REGEX;
let areAnyCascadesRunning;
export function runValidateSearch(validateSearch, search) {
  if (validateSearch == null) return {};
  if ("~standard" in validateSearch) {
    validateSearch = validateSearch["~standard"].validate(search);
    if (validateSearch instanceof Promise)
      throw new SearchParamError("Async validation not supported");
    if (validateSearch.issues)
      throw new SearchParamError(JSON.stringify(validateSearch.issues, undefined, 2), {
        cause: validateSearch,
      });
    return validateSearch.value;
  }
  return "parse" in validateSearch
    ? validateSearch.parse(search)
    : typeof validateSearch === "function"
      ? validateSearch(search)
      : {};
}
export function getMatchedRoutes({
  pathname: pathname,
  routesById: routesById,
  processedTree: processedTree,
}) {
  var routeParams = {},
    foundRoute = undefined,
    parsedParams = undefined;
  var trimmedPathname = trimPathRight(pathname);
  pathname = trimmedPathname;
  var cachedMatch = processedTree.matchCache.get(pathname);
  if (cachedMatch !== undefined) processedTree = cachedMatch;
  else {
    trimmedPathname ||= "/";
    try {
      var singleMatch = findSingleMatch(trimmedPathname, processedTree.segmentTree, true);
    } catch (error) {
      if (error instanceof URIError) singleMatch = null;
      else throw error;
    }
    if (singleMatch) {
      trimmedPathname = singleMatch;
      cachedMatch = singleMatch.route;
      let branch = [cachedMatch];
      for (; cachedMatch.parentRoute;) {
        cachedMatch = cachedMatch.parentRoute;
        branch.push(cachedMatch);
      }
      branch.reverse();
      trimmedPathname.branch = branch;
    }
    processedTree.matchCache.set(pathname, singleMatch);
    processedTree = singleMatch;
  }
  if (processedTree) {
    foundRoute = processedTree.route;
    Object.assign(routeParams, processedTree.rawParams);
    parsedParams = Object.assign({}, processedTree.parsedParams);
  }
  return {
    matchedRoutes: processedTree?.branch || [routesById.__root__],
    routeParams: routeParams,
    foundRoute: foundRoute,
    parsedParams: parsedParams,
  };
}
export function resolveRouteSearch({
  search: search,
  dest: dest,
  destRoutes: destRoutes,
  _includeValidateSearch: _includeValidateSearch,
}) {
  return composeSearchMiddlewares(destRoutes)(search, dest, _includeValidateSearch ?? false);
}
function composeSearchMiddlewares(destRoutes) {
  var currentDest = null,
    includeValidateSearch = false,
    middlewares = [];
  for (let route of destRoutes) {
    if ("search" in route.options) {
      if (route.options.search?.middlewares) middlewares.push(...route.options.search.middlewares);
    } else if (route.options.preSearchFilters || route.options.postSearchFilters)
      middlewares.push(({ search: search, next: next }) => {
        var filteredSearch = search;
        if ("preSearchFilters" in route.options && route.options.preSearchFilters) {
          filteredSearch = route.options.preSearchFilters.reduce(
            (acc, preSearchFilter) => preSearchFilter(acc),
            search
          );
        }
        search = next(filteredSearch);
        return "postSearchFilters" in route.options && route.options.postSearchFilters
          ? route.options.postSearchFilters.reduce(
              (acc, postSearchFilter) => postSearchFilter(acc),
              search
            )
          : search;
      });
    if (route.options.validateSearch)
      middlewares.push(({ search: search, next: next }) => {
        search = next(search);
        if (!includeValidateSearch) return search;
        try {
          return {
            ...search,
            ...(runValidateSearch(route.options.validateSearch, search) ?? undefined),
          };
        } catch {
          return search;
        }
      });
  }
  middlewares.push(({ search: search }) => {
    var dest = currentDest;
    return dest.search
      ? dest.search === true
        ? search
        : functionalUpdate(dest.search, search)
      : {};
  });
  var runMiddleware = (index, search, middlewareList) =>
    index >= middlewareList.length
      ? search
      : (0, middlewareList[index])({
          search: search,
          next: (nextSearch) => runMiddleware(index + 1, nextSearch, middlewareList),
        });
  return function (initialSearch, targetDest, shouldValidate) {
    currentDest = targetDest;
    includeValidateSearch = shouldValidate;
    return runMiddleware(0, initialSearch, middlewares);
  };
}
export function resolveNotFoundRouteId(notFoundMode, matchedRoutes) {
  if (notFoundMode !== "root")
    for (notFoundMode = matchedRoutes.length - 1; notFoundMode >= 0; notFoundMode--) {
      let route = matchedRoutes[notFoundMode];
      if (route.children) return route.id;
    }
  return "__root__";
}
export function parseRouteMatchParams(route, b, c, params) {
  var parse = route.options.params?.parse ?? route.options.parseParams;
  if (parse)
    if (route.options.skipRouteOnParseError)
      for (let key in b) {
        if (key in c) params[key] = c[key];
      }
    else {
      route = parse(params);
      Object.assign(params, route);
    }
}
function defaultEqual(prev, next) {
  return prev === next;
}
function useTanStackStore(store, selector) {
  var subscribe = React.useCallback(
      (unsubscribe) => {
        if (!store) return () => {};
        ({ unsubscribe: unsubscribe } = store.subscribe(unsubscribe));
        return unsubscribe;
      },
      [store]
    ),
    getSnapshot = React.useCallback(() => store?.get(), [store]);
  return (0, useSyncExternalStoreWithSelectorModule.useSyncExternalStoreWithSelector)(
    subscribe,
    getSnapshot,
    getSnapshot,
    selector,
    defaultEqual
  );
}
export function useRouterState(opts) {
  var router2 = useRouter(),
    router = opts?.router || router2,
    undefinedRef = React.useRef(undefined);
  return useTanStackStore(router.__store, (current) =>
    opts?.select
      ? (opts.structuralSharing ?? router.options.defaultStructuralSharing)
        ? ((current = replaceEqualDeep(undefinedRef.current, opts.select(current))),
          (undefinedRef.current = current))
        : opts.select(current)
      : current
  );
}
function SafeFragment(props) {
  return <>{props.children}</>;
}
function CatchNotFound(props) {
  var routerState = useRouterState({
    select: (state) => `not-found-${state.location.pathname}-${state.status}`,
  });
  return (
    <CatchBoundary
      getResetKey={() => routerState}
      onCatch={(error, errorInfo) => {
        if (error?.isNotFound) props.onCatch?.(error, errorInfo);
        else throw error;
      }}
      errorComponent={({ error: error }) => {
        if (error?.isNotFound) return props.fallback?.(error);
        throw error;
      }}
    >
      {props.children}
    </CatchBoundary>
  );
}
function DefaultGlobalNotFound() {
  return <p>Not Found</p>;
}
function renderNotFoundComponent(Router, Route, error) {
  return Route.options.notFoundComponent ? (
    <Route.options.notFoundComponent {...error} />
  ) : Router.options.defaultNotFoundComponent ? (
    <Router.options.defaultNotFoundComponent {...error} />
  ) : (
    <DefaultGlobalNotFound />
  );
}
function routerInvariant(condition, message) {
  if (!condition) {
    condition = typeof message === "function" ? message() : message;
    throw Error(condition ? `Invariant failed: ${condition}` : "Invariant failed");
  }
}
function OnRenderedScript() {
  var router = useRouter(),
    undefinedRef = React.useRef(undefined);
  return (
    <script
      key={router.latestLocation.state.__TSR_key}
      suppressHydrationWarning
      ref={(scriptEl) => {
        if (!(
          !scriptEl ||
          (undefinedRef.current !== undefined &&
            undefinedRef.current.href === router.latestLocation.href)
        )) {
          router.emit({
            type: "onRendered",
            ...getLocationChangeInfo(router.state),
          });
          undefinedRef.current = router.latestLocation;
        }
      }}
    />
  );
}
function usePrevious(value) {
  var ref = React.useRef({
      value: value,
      prev: null,
    }),
    prev = ref.current.value;
  if (value !== prev) {
    ref.current = {
      value: value,
      prev: prev,
    };
  }
  return ref.current.prev;
}
function useIntersectionObserver(ref, callback, LINK_OBSERVER_OPTIONS = {}, options = {}) {
  React.useEffect(() => {
    if (ref.current && !options.disabled && typeof IntersectionObserver === "function") {
      var intersectionObserver = new IntersectionObserver(([entry]) => {
        callback(entry);
      }, LINK_OBSERVER_OPTIONS);
      intersectionObserver.observe(ref.current);
      return () => {
        intersectionObserver.disconnect();
      };
    }
  }, [callback, LINK_OBSERVER_OPTIONS, options.disabled, ref]);
}
function useForwardedRef(forwardedRef) {
  var ref = React.useRef(null);
  React.useImperativeHandle(forwardedRef, () => ref.current, []);
  return ref;
}
function Transitioner() {
  var router = useRouter(),
    ref = React.useRef({
      router: router,
      mounted: false,
    }),
    [isTransitioning, setIsTransitioning] = React.useState(false),
    { hasPendingMatches: hasPendingMatches, isLoading: isLoading } = useRouterState({
      select: (state) => ({
        isLoading: state.isLoading,
        hasPendingMatches: state.matches.some((match) => match.status === "pending"),
      }),
      structuralSharing: true,
    }),
    previous = usePrevious(isLoading),
    isAnyPending = isLoading || isTransitioning || hasPendingMatches,
    previous2 = usePrevious(isAnyPending),
    isRoutePending = isLoading || hasPendingMatches,
    previous3 = usePrevious(isRoutePending);
  router.startTransition = (callback) => {
    setIsTransitioning(true);
    React.startTransition(() => {
      callback();
      setIsTransitioning(false);
    });
  };
  React.useEffect(() => {
    var unsubscribe = router.history.subscribe(router.load),
      builtLocation = router.buildLocation({
        to: router.latestLocation.pathname,
        search: true,
        params: true,
        hash: true,
        state: true,
        _includeValidateSearch: true,
      });
    if (
      trimPathRight(router.latestLocation.publicHref) !== trimPathRight(builtLocation.publicHref)
    ) {
      router.commitLocation({
        ...builtLocation,
        replace: true,
      });
    }
    return () => {
      unsubscribe();
    };
  }, [router, router.history]);
  useIsomorphicLayoutEffect3(() => {
    if (!(
      (typeof window !== "undefined" && router.ssr) ||
      (ref.current.router === router && ref.current.mounted)
    )) {
      ref.current = {
        router: router,
        mounted: true,
      };
      (async () => {
        try {
          await router.load();
        } catch (error) {
          undefined;
          console.error(error);
        }
      })();
    }
  }, [router]);
  useIsomorphicLayoutEffect3(() => {
    if (previous && !isLoading) {
      router.emit({
        type: "onLoad",
        ...getLocationChangeInfo(router.state),
      });
    }
  }, [previous, router, isLoading]);
  useIsomorphicLayoutEffect3(() => {
    if (previous3 && !isRoutePending) {
      router.emit({
        type: "onBeforeRouteMount",
        ...getLocationChangeInfo(router.state),
      });
    }
  }, [isRoutePending, previous3, router]);
  useIsomorphicLayoutEffect3(() => {
    if (previous2 && !isAnyPending) {
      let locationChangeInfo = getLocationChangeInfo(router.state);
      router.emit({
        type: "onResolved",
        ...locationChangeInfo,
      });
      router.__store.setState((prevState) => ({
        ...prevState,
        status: "idle",
        resolvedLocation: prevState.location,
      }));
      if (locationChangeInfo.hrefChanged) {
        handleHashScroll(router);
      }
    }
  }, [isAnyPending, previous2, router]);
  return null;
}
function Matches() {
  var Router = useRouter(),
    fallback =
      Router.routesById.__root__.options.pendingComponent ?? Router.options.defaultPendingComponent;
  fallback = fallback ? React.createElement(fallback, null) : null;
  fallback = React.createElement(
    typeof document !== "undefined" && Router.ssr ? SafeFragment : React.Suspense,
    {
      fallback: fallback,
    },
    <Transitioner />,
    <MatchesInner />
  );
  return Router.options.InnerWrap ? (
    <Router.options.InnerWrap>{fallback}</Router.options.InnerWrap>
  ) : (
    fallback
  );
}
function MatchesInner() {
  var router = useRouter(),
    matchId = useRouterState({
      select: (state) => state.matches[0]?.id,
    }),
    routerState = useRouterState({
      select: (state) => state.loadedAt,
    }),
    matchElement = matchId ? <Match matchId={matchId} /> : null;
  return (
    <MatchContext.Provider value={matchId}>
      {router.options.disableGlobalCatchBoundary ? (
        matchElement
      ) : (
        <CatchBoundary
          getResetKey={() => routerState}
          errorComponent={errorComponent}
          onCatch={undefined}
        >
          {matchElement}
        </CatchBoundary>
      )}
    </MatchContext.Provider>
  );
}
function RouterContextProvider({ router: Router, children: children, ...rest }) {
  if (Object.keys(rest).length > 0) {
    Router.update({
      ...Router.options,
      ...rest,
      context: {
        ...Router.options.context,
        ...rest.context,
      },
    });
  }
  children = <RouterContext.Provider value={Router}>{children}</RouterContext.Provider>;
  return Router.options.Wrap ? <Router.options.Wrap>{children}</Router.options.Wrap> : children;
}
export function RouterProvider({ router: router, ...rest }) {
  return (
    <RouterContextProvider router={router} {...rest}>
      <Matches />
    </RouterContextProvider>
  );
}
export function useLinkProps(props, ref) {
  var router = useRouter();
  ref = useForwardedRef(ref);
  var {
      activeProps: activeProps,
      inactiveProps: inactiveProps,
      activeOptions: activeOptions,
      to: to,
      preload: preload,
      preloadDelay: preloadDelay,
      hashScrollIntoView: hashScrollIntoView,
      replace: replace,
      startTransition: startTransition,
      resetScroll: resetScroll,
      viewTransition: viewTransition,
      children: children,
      target: target,
      disabled: disabled,
      style: style,
      className: className,
      onClick: onClick,
      onBlur: onBlur,
      onFocus: onFocus,
      onMouseEnter: onMouseEnter,
      onMouseLeave: onMouseLeave,
      onTouchStart: onTouchStart,
      ignoreBlocker: ignoreBlocker,
      params: params,
      search: search,
      hash: hash,
      state: state,
      mask: mask,
      reloadDocument: reloadDocument,
      unsafeRelative: unsafeRelative,
      from: from2,
      _fromLocation: _fromLocation,
      ...rest
    } = props,
    hydrated = useHydrated(),
    routerState = useRouterState({
      select: (storeState) => {
        var lastMatch = storeState.matches[storeState.matches.length - 1];
        return {
          search: lastMatch?.search,
          hash: storeState.location.hash,
          path: lastMatch?.pathname,
        };
      },
      structuralSharing: true,
    }),
    from = props.from,
    navOptions = React.useMemo(
      () => ({
        ...props,
        from: from,
      }),
      [
        router,
        routerState,
        from,
        props._fromLocation,
        props.hash,
        props.to,
        props.search,
        props.params,
        props.state,
        props.mask,
        props.unsafeRelative,
      ]
    ),
    _builtLocation = React.useMemo(
      () =>
        router.buildLocation({
          ...navOptions,
        }),
      [router, navOptions]
    ),
    href = _builtLocation.maskedLocation
      ? _builtLocation.maskedLocation.publicHref
      : _builtLocation.publicHref,
    isExternal = _builtLocation.maskedLocation
      ? _builtLocation.maskedLocation.external
      : _builtLocation.external,
    hrefInfo = React.useMemo(() => {
      var hrefResult = disabled
        ? undefined
        : isExternal
          ? {
              href: href,
              external: true,
            }
          : {
              href: router.history.createHref(href) || "/",
              external: false,
            };
      return hrefResult;
    }, [disabled, isExternal, href, router.history]),
    href2 = React.useMemo(() => {
      if (hrefInfo?.external)
        return isDangerousProtocol(hrefInfo.href, router.protocolAllowlist)
          ? undefined
          : hrefInfo.href;
      if (typeof to !== "string") var isRelativePath = false;
      else {
        isRelativePath = to.charCodeAt(0);
        isRelativePath = isRelativePath === 47 ? to.charCodeAt(1) !== 47 : isRelativePath === 46;
      }
      if (!isRelativePath && typeof to === "string" && to.indexOf(":") !== -1)
        try {
          new URL(to);
          return isDangerousProtocol(to, router.protocolAllowlist) ? undefined : to;
        } catch {}
    }, [to, hrefInfo, router.protocolAllowlist]),
    resolvedActiveProps = (routerState = useRouterState({
      select: (storeState) => {
        if (href2) return false;
        if (activeOptions?.exact) {
          var pathname = _builtLocation.pathname,
            fa = router.basepath;
          if (
            removeTrailingSlash(storeState.location.pathname, fa) !==
            removeTrailingSlash(pathname, fa)
          )
            return false;
        } else {
          pathname = removeTrailingSlash(storeState.location.pathname, router.basepath);
          fa = removeTrailingSlash(_builtLocation.pathname, router.basepath);
          if (
            !pathname.startsWith(fa) ||
            (pathname.length !== fa.length && pathname[fa.length] !== "/")
          )
            return false;
        }
        return (activeOptions?.includeSearch ?? true) &&
          !deepEqual2(storeState.location.search, _builtLocation.search, {
            partial: !activeOptions?.exact,
            ignoreUndefined: !activeOptions?.explicitUndefined,
          })
          ? false
          : activeOptions?.includeHash
            ? hydrated && storeState.location.hash === _builtLocation.hash
            : true;
      },
    }))
      ? (functionalUpdate(activeProps, {}) ?? ACTIVE_LINK_PROPS)
      : EMPTY_LINK_PROPS,
    resolvedInactiveProps = routerState
      ? EMPTY_LINK_PROPS
      : (functionalUpdate(inactiveProps, {}) ?? EMPTY_LINK_PROPS),
    className2 = [className, resolvedActiveProps.className, resolvedInactiveProps.className]
      .filter(Boolean)
      .join(" "),
    style2 = (style || resolvedActiveProps.style || resolvedInactiveProps.style) && {
      ...style,
      ...resolvedActiveProps.style,
      ...resolvedInactiveProps.style,
    },
    [isTransitioning, setIsTransitioning] = React.useState(false),
    ref2 = React.useRef(false),
    preloadMode =
      props.reloadDocument || href2 ? false : (preload ?? router.options.defaultPreload),
    effectivePreloadDelay = preloadDelay ?? router.options.defaultPreloadDelay ?? 0,
    preloadRoute = React.useCallback(() => {
      router
        .preloadRoute({
          ...navOptions,
          _builtLocation: _builtLocation,
        })
        .catch((error) => {
          console.warn(error);
          console.warn("Error preloading route! \u261d\ufe0f");
        });
    }, [router, navOptions, _builtLocation]),
    triggerPreload = React.useCallback(
      (entry) => {
        if (entry?.isIntersecting) {
          preloadRoute();
        }
      },
      [preloadRoute]
    );
  useIntersectionObserver(ref, triggerPreload, LINK_OBSERVER_OPTIONS, {
    disabled: !!disabled || preloadMode !== "viewport",
  });
  React.useEffect(() => {
    if (!(ref2.current || disabled || preloadMode !== "render")) {
      preloadRoute();
      ref2.current = true;
    }
  }, [disabled, preloadRoute, preloadMode]);
  if (href2)
    return {
      ...rest,
      ref: ref,
      href: href2,
      ...(children && {
        children: children,
      }),
      ...(target && {
        target: target,
      }),
      ...(disabled && {
        disabled: disabled,
      }),
      ...(style && {
        style: style,
      }),
      ...(className && {
        className: className,
      }),
      ...(onClick && {
        onClick: onClick,
      }),
      ...(onBlur && {
        onBlur: onBlur,
      }),
      ...(onFocus && {
        onFocus: onFocus,
      }),
      ...(onMouseEnter && {
        onMouseEnter: onMouseEnter,
      }),
      ...(onMouseLeave && {
        onMouseLeave: onMouseLeave,
      }),
      ...(onTouchStart && {
        onTouchStart: onTouchStart,
      }),
    };
  triggerPreload = (event) => {
    if (!disabled && preloadMode === "intent")
      if (effectivePreloadDelay) {
        var currentTarget = event.currentTarget;
        if (!linkPreloadTimeouts.has(currentTarget)) {
          event = setTimeout(() => {
            linkPreloadTimeouts.delete(currentTarget);
            preloadRoute();
          }, effectivePreloadDelay);
          linkPreloadTimeouts.set(currentTarget, event);
        }
      } else preloadRoute();
  };
  var cancelPreload = (event) => {
    if (!disabled && preloadMode && effectivePreloadDelay) {
      event = event.currentTarget;
      var timeoutId = linkPreloadTimeouts.get(event);
      if (timeoutId) {
        clearTimeout(timeoutId);
        linkPreloadTimeouts.delete(event);
      }
    }
  };
  return {
    ...rest,
    ...resolvedActiveProps,
    ...resolvedInactiveProps,
    href: hrefInfo?.href,
    ref: ref,
    onClick: composeHandlers([
      onClick,
      (event) => {
        var targetAttr = event.currentTarget.getAttribute("target");
        targetAttr = target !== undefined ? target : targetAttr;
        if (
          !(
            disabled ||
            event.metaKey ||
            event.altKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.defaultPrevented ||
            (targetAttr && targetAttr !== "_self")
          ) &&
          event.button === 0
        ) {
          event.preventDefault();
          ReactDOM.flushSync(() => {
            setIsTransitioning(true);
          });
          let unsubscribe = router.subscribe("onResolved", () => {
            unsubscribe();
            setIsTransitioning(false);
          });
          router.navigate({
            ...navOptions,
            replace: replace,
            resetScroll: resetScroll,
            hashScrollIntoView: hashScrollIntoView,
            startTransition: startTransition,
            viewTransition: viewTransition,
            ignoreBlocker: ignoreBlocker,
          });
        }
      },
    ]),
    onBlur: composeHandlers([onBlur, cancelPreload]),
    onFocus: composeHandlers([onFocus, triggerPreload]),
    onMouseEnter: composeHandlers([onMouseEnter, triggerPreload]),
    onMouseLeave: composeHandlers([onMouseLeave, cancelPreload]),
    onTouchStart: composeHandlers([
      onTouchStart,
      () => {
        if (!(disabled || preloadMode !== "intent")) {
          preloadRoute();
        }
      },
    ]),
    disabled: !!disabled,
    target: target,
    ...(style2 && {
      style: style2,
    }),
    ...(className2 && {
      className: className2,
    }),
    ...(disabled && DISABLED_LINK_PROPS),
    ...(routerState && ACTIVE_LINK_ATTRS),
    ...(hydrated && isTransitioning && TRANSITIONING_LINK_ATTRS),
  };
}
function useMatch(options) {
  var context = React.useContext(options.from ? dummyMatchContext : MatchContext);
  return useRouterState({
    select: (state) => {
      state = state.matches.find((match) =>
        options.from ? options.from === match.routeId : match.id === context
      );
      routerInvariant(
        !((options.shouldThrow ?? true) && !state),
        `Could not find ${options.from ? `an active match from "${options.from}"` : "a nearest match!"}`
      );
      if (state !== undefined) return options.select ? options.select(state) : state;
    },
    structuralSharing: options.structuralSharing,
  });
}
export function useNavigate() {
  var router = useRouter();
  return React.useCallback(
    (options) =>
      router.navigate({
        ...options,
        from: options.from ?? undefined,
      }),
    [undefined, router]
  );
}
export function Navigate(props) {
  var router = useRouter(),
    navigate = useNavigate(),
    ref = React.useRef(null);
  useIsomorphicLayoutEffect3(() => {
    if (ref.current !== props) {
      navigate(props);
      ref.current = props;
    }
  }, [router, props, navigate]);
  return null;
}
export function useParams(options) {
  return useMatch({
    from: options.from,
    shouldThrow: options.shouldThrow,
    structuralSharing: options.structuralSharing,
    strict: options.strict,
    select: (match) => {
      match = options.strict === false ? match.params : match._strictParams;
      return options.select ? options.select(match) : match;
    },
  });
}
export function useSearch(options) {
  return useMatch({
    from: options.from,
    strict: options.strict,
    shouldThrow: options.shouldThrow,
    structuralSharing: options.structuralSharing,
    select: (match) => (options.select ? options.select(match.search) : match.search),
  });
}
export function createRoute(options) {
  return new Route(options);
}
function createFileRoute(pathOrOptions) {
  return typeof pathOrOptions === "object"
    ? new FileRoute(pathOrOptions).createRoute(pathOrOptions)
    : new FileRoute(pathOrOptions).createRoute;
}
function createLazyFileRoute(id) {
  return typeof id === "object"
    ? new LazyRoute(id)
    : (options) =>
        new LazyRoute({
          id: id,
          ...options,
        });
}
export function useCanGoBack() {
  return useRouterState({
    select: (state) => state.location.state.__TSR_index !== 0,
  });
}
export function useUpdateSearchParams() {
  var navigate = useNavigate();
  return React.useCallback(
    (search, options) =>
      navigate({
        search: search,
        replace: options?.replace,
        unsafeRelative: "path",
      }),
    [navigate]
  );
}
export function parseConversationUrl(pathname, searchParams, isSplitViewEnabled = true) {
  var ids = [],
    focused = searchParams?.focused;
  if ((pathname = typeof pathname === "string" ? pathname.match(/^\/c\/([^\/]+)/) : null)) {
    try {
      var g = decodeURIComponent(pathname[1]);
    } catch (error) {
      console.error("[conversationUrl] Failed to decode cascadeId from URL:", error);
      g = pathname[1];
    }
    ids = g.split("+").filter(Boolean);
  }
  if (ids.length === 0 && typeof searchParams?.cascadeId === "string") {
    ids = searchParams.cascadeId.split("+").filter(Boolean);
  }
  searchParams = [];
  g = new Set();
  for (let id of ids) {
    if (id === "_new") searchParams.push(id);
    else if (!g.has(id)) {
      g.add(id);
      searchParams.push(id);
    }
  }
  ids = searchParams;
  if (ids.length === 0) {
    focused = undefined;
  } else {
    if (!(focused && ids.includes(focused))) {
      focused = ids[0];
    }
  }
  if (!(isSplitViewEnabled || focused === undefined)) {
    ids = [focused];
  }
  return {
    ids: ids,
    focused: focused,
  };
}
function isEphemeralTabId(id) {
  return id === "newTab__empty" || id === tabId;
}
function resolveBattleRouteTarget(state, battleId, cascadeId) {
  var subConversationIds = resolveBattleModeInfo(state, battleId)?.subConversationIds ?? [];
  a: {
    if (battleId) {
      var lastFocusedArmId = state.battle?.lastFocusedArmIdByBattleId?.[battleId];
      if (lastFocusedArmId) {
        battleId = resolveBattleModeInfo(state, battleId)?.subConversationIds.includes(
          lastFocusedArmId
        )
          ? lastFocusedArmId
          : undefined;
        break a;
      }
    }
    battleId = undefined;
  }
  state = (cascadeId =
    (cascadeId && subConversationIds.includes(cascadeId) && cascadeId) ||
    (battleId && subConversationIds.includes(battleId) && battleId) ||
    subConversationIds[0])
    ? state.sidePanel.conversationPanes[cascadeId]?.activeTabId
    : undefined;
  return {
    cascadeId: cascadeId,
    tab: state && state !== "overview" && !isEphemeralTabId(state) ? state : undefined,
  };
}
function buildBattleSearchUpdater(target) {
  return (search) => {
    search = {
      ...search,
    };
    delete search.q;
    if (target.project) {
      search.project = target.project;
    }
    if (target.cascadeId) {
      search.cascadeId = target.cascadeId;
    } else {
      delete search.cascadeId;
    }
    if (target.tab && !isEphemeralTabId(target.tab)) {
      search.tab = target.tab;
    } else {
      delete search.tab;
    }
    return search;
  };
}
export function useFocusedCascadeId() {
  var isSplitViewEnabled = useIsSplitViewEnabled(),
    routerState = useRouterState({
      select: (state) => state.location.pathname,
    }),
    focused = useRouterState({
      select: (state) => state.location.search.focused,
    }),
    cascadeId = useRouterState({
      select: (state) => state.location.search.cascadeId,
    });
  return React.useMemo(
    () =>
      parseConversationUrl(
        routerState,
        {
          focused: focused,
          cascadeId: cascadeId,
        },
        isSplitViewEnabled
      ).focused,
    [routerState, focused, cascadeId, isSplitViewEnabled]
  );
}
export function useGetFocusedCascadeId() {
  var router = useRouter(),
    isSplitViewEnabled = useIsSplitViewEnabled();
  return React.useCallback(
    () =>
      parseConversationUrl(
        router.state.location.pathname,
        router.state.location.search,
        isSplitViewEnabled
      ).focused,
    [router, isSplitViewEnabled]
  );
}
export function useRouteCascadeIds() {
  var isSplitViewEnabled = useIsSplitViewEnabled(),
    routerState = useRouterState({
      select: (state) => state.location.pathname,
    }),
    focused = useRouterState({
      select: (state) => state.location.search.focused,
    }),
    cascadeId = useRouterState({
      select: (state) => state.location.search.cascadeId,
    });
  return React.useMemo(
    () =>
      parseConversationUrl(
        routerState,
        {
          focused: focused,
          cascadeId: cascadeId,
        },
        isSplitViewEnabled
      ).ids,
    [routerState, focused, cascadeId, isSplitViewEnabled]
  );
}
export function useGetRouteCascadeIds() {
  var router = useRouter(),
    isSplitViewEnabled = useIsSplitViewEnabled();
  return React.useCallback(
    () =>
      parseConversationUrl(
        router.state.location.pathname,
        router.state.location.search,
        isSplitViewEnabled
      ).ids,
    [router, isSplitViewEnabled]
  );
}
export function useActiveCascadeId() {
  var focusedCascadeId = useFocusedCascadeId();
  return isPlaceholderCascadeId(focusedCascadeId) ? undefined : focusedCascadeId;
}
export function useGetActiveCascadeId() {
  var getFocusedCascadeId = useGetFocusedCascadeId();
  return React.useCallback(() => {
    var focusedCascadeId = getFocusedCascadeId();
    return isPlaceholderCascadeId(focusedCascadeId) ? undefined : focusedCascadeId;
  }, [getFocusedCascadeId]);
}
export function useGetActiveConversationIds() {
  var getRouteCascadeIds = useGetRouteCascadeIds();
  return React.useCallback(
    () => getRouteCascadeIds().filter((item) => !isPlaceholderCascadeId(item)),
    [getRouteCascadeIds]
  );
}
export function useActiveConversationIds() {
  var routeCascadeIds = useRouteCascadeIds();
  return React.useMemo(
    () => routeCascadeIds.filter((item) => !isPlaceholderCascadeId(item)),
    [routeCascadeIds]
  );
}
export function getViewportBreakpoint() {
  if (typeof window === "undefined") return 4;
  var innerWidth = window.innerWidth;
  return innerWidth < 640
    ? 0
    : innerWidth < 768
      ? 1
      : innerWidth < 1024
        ? 2
        : innerWidth < 1280
          ? 3
          : 4;
}
export function useViewportBreakpoint() {
  var [breakpoint, setBreakpoint] = React.useState(getViewportBreakpoint());
  React.useEffect(() => {
    function handleResize() {
      var viewportBreakpoint = getViewportBreakpoint();
      if (viewportBreakpoint !== breakpoint) {
        setBreakpoint(viewportBreakpoint);
      }
    }
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [breakpoint]);
  return breakpoint;
}
export function useCloseSidePanelPopover() {
  var store = useStore(),
    closeOnNavigation =
      useFeatureManager().get("auxPaneComponent")?.closeSidePanelPopoverOnNavigation === true,
    isAuxPaneResponsive = useIsAuxPaneResponsive();
  return React.useCallback(
    (panelScope) => {
      if (
        closeOnNavigation &&
        isAuxPaneResponsive &&
        getViewportBreakpoint() < 1 &&
        (panelScope = panelScope()) &&
        selectIsSidePanelOpen(store.getState(), panelScope)
      ) {
        store.dispatch(
          setSidePanelOpen({
            panelScope: panelScope,
            isOpen: false,
          })
        );
      }
    },
    [store, closeOnNavigation, isAuxPaneResponsive]
  );
}
function useClosePopoverOnRouteChange() {
  var router = useRouter(),
    closeSidePanelPopover = useCloseSidePanelPopover();
  return React.useCallback(
    (getPanelScope, getPathname) => {
      closeSidePanelPopover(() =>
        getPathname() === router.state.location.pathname ? undefined : getPanelScope()
      );
    },
    [router, closeSidePanelPopover]
  );
}
function findActiveBattleForIntercept(state, battleOrCascadeId) {
  return (state = resolveBattleModeInfo(state, battleOrCascadeId)) &&
    state.status !== "resolved" &&
    (state.battleId === battleOrCascadeId || state.subConversationIds.includes(battleOrCascadeId))
    ? state
    : undefined;
}
export function classifySidecarTrajectory(isAutomation) {
  var payload = isAutomation?.trajectoryMetadata?.sourceMetadata?.payload;
  if (payload?.case !== "sidecar")
    return {
      isAutomation: false,
      isPlugin: false,
    };
  isAutomation = payload.value.config;
  payload = payload.value.sidecarId?.includes("/") ?? false;
  isAutomation = !isAutomation?.hasWebUi && !payload;
  return {
    isAutomation: isAutomation,
    isPlugin: !isAutomation,
  };
}
export function useIsCascadeFullyIdle(cascadeId) {
  return useSelector((state) =>
    cascadeId
      ? !(state.trajectorySummaries?.summaries ?? initialTrajectorySummariesState.summaries)[
          cascadeId
        ]?.notFullyIdle
      : true
  );
}
export function useHasRunningSubagents(cascadeId) {
  return useSelector((state) => selectHasRunningSubagents(state, cascadeId));
}
export function isDeepEqual(left, right) {
  if (left === right) return true;
  if (Array.isArray(left) && Array.isArray(right)) {
    if (left.length !== right.length) return false;
    for (var c = 0; c < left.length; c++) if (!isDeepEqual(left[c], right[c])) return false;
    return true;
  }
  if (
    left &&
    typeof left === "object" &&
    right &&
    typeof right === "object" &&
    Object.getPrototypeOf(left) === Object.prototype &&
    Object.getPrototypeOf(right) === Object.prototype
  ) {
    c = Object.keys(left);
    let rightKeys = Object.keys(right),
      set = new Set(rightKeys);
    if (c.length !== rightKeys.length) return false;
    for (let key of c) if (!set.has(key) || !isDeepEqual(left[key], right[key])) return false;
    return true;
  }
  return false;
}
export function useTrajectorySummaryMeta(cascadeId) {
  return useSelector(
    (state) =>
      (state = cascadeId
        ? (state.trajectorySummaries ?? initialTrajectorySummariesState).summaries[cascadeId]
        : undefined)
        ? {
            isArchived: state.annotations?.archived === true,
            isScheduled: state ? classifySidecarTrajectory(state).isAutomation : false,
            projectId: state.trajectoryMetadata?.projectId || undefined,
            isCloud: !!state.cloud,
          }
        : DEFAULT_TRAJECTORY_META,
    resultEqualityCheck
  );
}
function getLatestViewedCascadeId(trajectorySummaries) {
  if (trajectorySummaries && trajectorySummaries.summaries) {
    if (latestViewedCascadeCache.has(trajectorySummaries))
      return latestViewedCascadeCache.get(trajectorySummaries);
    var latestCascadeId,
      latestTimestamp = -1;
    for (let cascadeId in trajectorySummaries.summaries) {
      if (latestCascadeId === undefined) {
        latestCascadeId = cascadeId;
      }
      var lastViewTime = trajectorySummaries.summaries[cascadeId]?.annotations?.lastUserViewTime;
      if (!lastViewTime) continue;
      lastViewTime = timestampMs(lastViewTime);
      if (lastViewTime > latestTimestamp) {
        latestTimestamp = lastViewTime;
        latestCascadeId = cascadeId;
      }
    }
    latestViewedCascadeCache.set(trajectorySummaries, latestCascadeId);
    return latestCascadeId;
  }
}
export function isTrajectoryUnread2(summary, localLastViewedTime) {
  return summary && isTrajectoryUnread(summary)
    ? summary.annotations?.markedAsUnread
      ? true
      : (summary.lastModifiedTime?.seconds ?? 0) > (localLastViewedTime ?? 0)
    : false;
}
export function selectUnreadConversationIds(state) {
  var trajectorySummaries = state.trajectorySummaries ?? initialTrajectorySummariesState,
    serverUnread = trajectorySummaries.indexes?.serverUnread;
  if (!serverUnread || Object.keys(serverUnread).length === 0) return EMPTY_UNREAD_IDS;
  var localLastViewedTimes = state.conversation.localLastViewedTimes;
  state = state.conversation?.convoState;
  state = state?.type === "active" ? state.cascadeId : undefined;
  var unreadIds = {};
  for (let cascadeId in serverUnread) {
    serverUnread = trajectorySummaries.summaries[cascadeId];
    if (
      (cascadeId !== state || serverUnread?.annotations?.markedAsUnread) &&
      isTrajectoryUnread2(serverUnread, localLastViewedTimes[cascadeId])
    )
      unreadIds[cascadeId] = true;
  }
  return unreadIds;
}
export function shouldShowCascadeUnread(
  trajectorySummaries,
  cascadeId,
  isActive,
  localLastViewedTime,
  windowFocused
) {
  if (!cascadeId) return false;
  trajectorySummaries = trajectorySummaries.summaries[cascadeId];
  return !trajectorySummaries ||
    trajectorySummaries.annotations?.archived ||
    !isMember(trajectorySummaries) ||
    trajectorySummaries.notFullyIdle
    ? false
    : trajectorySummaries.annotations?.markedAsUnread
      ? true
      : isActive && windowFocused
        ? false
        : isTrajectoryUnread2(trajectorySummaries, localLastViewedTime);
}
function useWorkspaceRoutingFlags() {
  var featureManager = useFeatureManager(),
    enableStandaloneConversations = featureManager.get("enableStandaloneConversations") ?? false;
  featureManager = featureManager.get("currentWorkspace");
  return {
    enableStandaloneConversations: enableStandaloneConversations,
    strictWorkspaceRouting: featureManager?.strictWorkspaceRouting ?? false,
    isWorkspaceEmpty: !featureManager?.workspaceUri,
  };
}
export function useCurrentProjectId() {
  var urlProjectId = useUrlProjectId(),
    {
      enableStandaloneConversations: enableStandaloneConversations,
      strictWorkspaceRouting: strictWorkspaceRouting,
      isWorkspaceEmpty: isWorkspaceEmpty,
    } = useWorkspaceRoutingFlags();
  return useSelector(
    React.useCallback(
      (state) =>
        resolveCurrentProjectId(
          selectSidebarProjectSections(state),
          getLatestViewedCascadeId(state.trajectorySummaries ?? initialTrajectorySummariesState),
          urlProjectId,
          enableStandaloneConversations,
          strictWorkspaceRouting,
          isWorkspaceEmpty
        ),
      [urlProjectId, enableStandaloneConversations, strictWorkspaceRouting, isWorkspaceEmpty]
    )
  );
}
function resolveCascadeProjectId(state, cascadeId) {
  var projectId = getTrajectorySummary(state, cascadeId)?.trajectoryMetadata?.projectId;
  return projectId !== undefined
    ? projectId
      ? projectId
      : undefined
    : (state = cascadeId ? state.newConvoWorkspace.projectIdsByCascadeId[cascadeId] : undefined)
      ? state
      : undefined;
}
function useGetSearchQueryParam() {
  var router = useRouter();
  return React.useCallback(() => {
    var { q: query } = router.state?.location?.search ?? {};
    return query
      ? {
          q: query,
        }
      : undefined;
  }, [router]);
}
function useSafeRouterState(select) {
  try {
    return useRouterState({
      select: select,
    });
  } catch {}
}
export function useIsArtifactRoute() {
  return (
    useSafeRouterState((state) => state.location.pathname.replace(/\/+$/, "") === "/artifact") ??
    false
  );
}
export function useArtifactRouteUri() {
  return useSafeRouterState((state) => {
    if (state.location.pathname.replace(/\/+$/, "") === "/artifact") {
      state = state.location.search?.uri;
      return typeof state === "string" && state.length > 0 ? state : undefined;
    }
  });
}
export function useNavigateToCustomizations() {
  var navigate = useNavigate(),
    to =
      useSafeRouterState((state) =>
        state.location.pathname === "/customizations/bundles" ||
        isMarketplaceBundleRoute(state.location.pathname) ||
        isMarketplaceItemRoute(state.location.pathname)
          ? "/customizations"
          : state.location.search.id
            ? "/customizations"
            : "/customizations/installed"
      ) ?? "/customizations";
  return React.useCallback(() => {
    navigate({
      to: to,
    });
  }, [navigate, to]);
}
export function useNavigateToBundles() {
  var navigate = useNavigate();
  return React.useCallback(() => {
    navigate({
      to: "/customizations/bundles",
    });
  }, [navigate]);
}
function useGetMarketplaceSearchParams() {
  var router = useRouter();
  return React.useCallback(() => {
    var marketplace = router.state.location.search,
      id = marketplace.id;
    marketplace = marketplace.marketplace;
    return id
      ? {
          id: id,
          ...(marketplace
            ? {
                marketplace: marketplace,
              }
            : {}),
        }
      : undefined;
  }, [router]);
}
export function useNavigateToPlugin() {
  var navigate = useNavigate(),
    getMarketplaceSearchParams = useGetMarketplaceSearchParams();
  return React.useCallback(
    (pluginId, id, options) => {
      id = id
        ? {
            id: id,
            ...(options?.pluginTab
              ? {
                  pluginTab: options.pluginTab,
                }
              : {}),
          }
        : options?.pluginTab
          ? {
              pluginTab: options.pluginTab,
            }
          : getMarketplaceSearchParams();
      navigate({
        to: "/customizations/plugins/$pluginId",
        params: {
          pluginId: pluginId,
        },
        ...(id
          ? {
              search: id,
            }
          : {}),
      });
    },
    [navigate, getMarketplaceSearchParams]
  );
}
export function useNavigateToCustomizationSidecar() {
  var navigate = useNavigate(),
    getMarketplaceSearchParams = useGetMarketplaceSearchParams();
  return React.useCallback(
    (sidecarId) => {
      var search = getMarketplaceSearchParams();
      navigate({
        to: "/customizations/sidecars/$sidecarId",
        params: {
          sidecarId: sidecarId,
        },
        ...(search
          ? {
              search: search,
            }
          : {}),
      });
    },
    [navigate, getMarketplaceSearchParams]
  );
}
export function useIsCustomizationsOpen() {
  return useRouterState({
    select: (state) =>
      state.location.pathname === "/customizations" ||
      state.location.pathname.startsWith("/customizations/"),
  });
}
export function useIsFeedbackOpen() {
  return useRouterState({
    select: (state) => getRootSearchParams(state).feedbackOpen === true,
  });
}
export function useOpenFeedback() {
  var updateSearchParams = useUpdateSearchParams();
  return React.useCallback(() => {
    updateSearchParams((search) => ({
      ...search,
      feedbackOpen: true,
    }));
  }, [updateSearchParams]);
}
export function useCloseFeedback() {
  var updateSearchParams = useUpdateSearchParams();
  return React.useCallback(() => {
    updateSearchParams(
      (search) => {
        var { feedbackOpen: feedbackOpen, ...rest } = search;
        return rest;
      },
      {
        replace: true,
      }
    );
  }, [updateSearchParams]);
}
export function useActiveCustomViews() {
  var isSplitViewEnabled = useIsSplitViewEnabled(),
    safeRouterState = useSafeRouterState((state) => {
      var customViewRoute = parseCustomViewRoute(state);
      if (customViewRoute)
        return encodeCustomViewId(customViewRoute.viewId, customViewRoute.subpath);
      ({ ids: state } = parseConversationUrl(
        state.location.pathname,
        state.location.search ?? {},
        isSplitViewEnabled
      ));
      state = state.filter(isCustomViewCascadeId);
      return state.length > 0 ? state.join("+") : undefined;
    });
  return React.useMemo(() => {
    if (!safeRouterState) return [];
    var customViews = [];
    for (let encodedId of safeRouterState.split("+")) {
      let viewCascadeId = parseViewCascadeId(encodedId);
      if (viewCascadeId) {
        customViews.push(viewCascadeId);
      }
    }
    return customViews;
  }, [safeRouterState]);
}
export function useActiveCustomViewIds() {
  var activeCustomViews = useActiveCustomViews();
  return React.useMemo(
    () => Array.from(new Set(activeCustomViews.map((item) => item.viewId))),
    [activeCustomViews]
  );
}
export function useIsSplitLayoutRoute() {
  var router = useRouter();
  return React.useCallback(() => {
    var pathname = router?.state?.location?.pathname;
    return pathname
      ? pathname.startsWith("/battle/")
        ? false
        : parseConversationUrl(pathname, router.state.location.search ?? {}, true).ids.length > 0 ||
          parseCustomViewRoute(router.state) !== null
      : true;
  }, [router]);
}
export function useFocusMatchingSplitPane() {
  var isSplitViewEnabled = useIsSplitViewEnabled(),
    isSplitLayoutRoute = useIsSplitLayoutRoute(),
    store = useStore(),
    dispatch = useDispatch();
  return React.useCallback(
    (predicate) => {
      if (!isSplitViewEnabled || !isSplitLayoutRoute()) return false;
      var layoutNode = store.getState().multiConvoLayout?.rootNode,
        layoutCascadeIds = getLayoutCascadeIds(layoutNode);
      if (layoutCascadeIds.length < 2) return false;
      predicate = layoutCascadeIds.find(predicate);
      layoutNode =
        predicate === undefined ? undefined : findLayoutPaneByCascadeId(layoutNode, predicate);
      if (!layoutNode) return false;
      dispatch(setFocusedPane(layoutNode.id));
      return true;
    },
    [isSplitViewEnabled, isSplitLayoutRoute, store, dispatch]
  );
}
export function useBuildHrefCallback() {
  var router = useRouter(),
    routerState = useRouterState({
      select: (state) => {
        var search = state.location.search;
        return WORKSPACE_SEARCH_PARAM_KEYS.map((item) => String(search[item] ?? "")).join("\n");
      },
    });
  return React.useCallback(
    (href) => {
      ({ href: href } = router.buildLocation(href));
      var prefixedHref = prefixParentBaseUrl(href);
      return prefixedHref
        ? prefixedHref
        : router.history?.createHref
          ? router.history.createHref(href)
          : href;
    },
    [router, routerState]
  );
}
export function useBuildHref(options) {
  var buildHrefCallback = useBuildHrefCallback(),
    to = options.to,
    serializedParams = JSON.stringify(options.params),
    serializedSearch = JSON.stringify(options.search);
  return React.useMemo(
    () => buildHrefCallback(options),
    [buildHrefCallback, to, serializedParams, serializedSearch]
  );
}
export function dispatchAuxPaneContent(
  dispatch,
  isAuxPaneRedesignEnabled,
  {
    panelScope: panelScope,
    content: content,
    tabId: tabId,
    keepOpen: keepOpen,
    background: background,
  }
) {
  if (isAuxPaneRedesignEnabled) {
    dispatch(
      setContent({
        panelScope: panelScope,
        content: content,
        tabId: tabId,
        keepOpen: keepOpen,
        background: background,
      })
    );
  } else {
    dispatch(
      setContent2({
        panelScope: panelScope,
        content: content,
        tabId: tabId,
        keepOpen: keepOpen,
        background: background,
      })
    );
  }
}
export function useIsAuxPaneRedesignEnabled() {
  return useFeatureManager().get("auxPaneComponent")?.redesignEnabled === true;
}
function resolveActivePanelScope({
  cascadeId: cascadeId,
  battleId: battleId,
  projectId: projectId,
  isHomeOpen: isHomeOpen,
  isCustomViewOpen: isCustomViewOpen,
}) {
  if (!isCustomViewOpen && !isPlaceholderCascadeId(cascadeId)) {
    if (cascadeId)
      return {
        kind: "cascadeId",
        cascadeId: cascadeId,
      };
    if (battleId)
      return {
        kind: "cascadeId",
        cascadeId: battleId,
      };
    if (projectId && isHomeOpen)
      return {
        kind: "newConversation",
        projectId: projectId,
      };
    if (isHomeOpen)
      return {
        kind: "home",
      };
  }
}
export function toHttpOrigin(rawUrl) {
  if (rawUrl && rawUrl !== "about:blank")
    try {
      let parsedUrl = new URL(unwrapAuthRedirectUrl(rawUrl));
      if (parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:")
        return parsedUrl.origin;
    } catch {}
}
function mergeBrowserPaneInputs(inputs, update) {
  var currentUrl = update.currentUrl,
    entryUrl = update.entryUrl,
    faviconDataUrl = update.faviconDataUrl;
  if (currentUrl) {
    entryUrl =
      entryUrl !== undefined
        ? entryUrl
        : currentUrl === "about:blank"
          ? undefined
          : inputs.entryUrl;
    var openerOrigin2 = update.clearOpenerOrigin ? undefined : inputs.openerOrigin;
    update = update.pageTitle ?? "";
    var currentOrigin = toHttpOrigin(currentUrl);
    faviconDataUrl =
      faviconDataUrl !== undefined
        ? faviconDataUrl || undefined
        : (currentUrl === inputs.initialUrl && currentUrl !== "about:blank") ||
            (currentOrigin !== undefined && currentOrigin === toHttpOrigin(inputs.initialUrl))
          ? inputs.faviconDataUrl
          : undefined;
    if (
      currentUrl !== inputs.initialUrl ||
      entryUrl !== inputs.entryUrl ||
      openerOrigin2 !== inputs.openerOrigin ||
      update !== (inputs.pageTitle ?? "") ||
      faviconDataUrl !== inputs.faviconDataUrl
    ) {
      var {
        faviconDataUrl: faviconDataUrl2,
        entryUrl: entryUrl2,
        openerOrigin: openerOrigin,
        ...restInputs
      } = inputs;
      inputs = {
        ...restInputs,
        initialUrl: currentUrl,
        pageTitle: update || undefined,
      };
      if (entryUrl !== undefined) {
        inputs.entryUrl = entryUrl;
      }
      if (openerOrigin2 !== undefined) {
        inputs.openerOrigin = openerOrigin2;
      }
      if (faviconDataUrl !== undefined) {
        inputs.faviconDataUrl = faviconDataUrl;
      }
      return inputs;
    }
  }
}
export function useSyncBrowserPaneInputs(tabId2, inputs, navState) {
  var dispatch = useDispatch(),
    store = useStore(),
    panelScope2 = usePanelScope(),
    isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled(),
    scopeCascadeId =
      inputs?.scopeId && inputs.scopeId !== "global" && inputs.scopeId !== "home"
        ? inputs.scopeId
        : panelScope2?.kind === "cascadeId"
          ? panelScope2.cascadeId
          : undefined,
    cascadeId = useSelector((state) =>
      scopeCascadeId ? resolveRootConversationId(state, scopeCascadeId) : undefined
    ),
    syncInputs = React.useCallback(
      (update) => {
        var tabId = store.getState();
        if (inputs?.scopeId && inputs.scopeId !== "global" && inputs.scopeId !== "home")
          var panelScope = {
            kind: "cascadeId",
            cascadeId: inputs.scopeId,
          };
        else if (
          panelScope2?.kind === "cascadeId" &&
          isBrowserSubagent(tabId, panelScope2.cascadeId)
        ) {
          panelScope = {
            kind: "cascadeId",
            cascadeId: resolveRootConversationId(tabId, panelScope2.cascadeId),
          };
          var subagentPane = isAuxPaneRedesignEnabled
              ? getSidePanelV2Pane(tabId.sidePanelV2, panelScope2)
              : getSidePanelPane(tabId.sidePanel, panelScope2),
            rootPane = isAuxPaneRedesignEnabled
              ? getSidePanelV2Pane(tabId.sidePanelV2, panelScope)
              : getSidePanelPane(tabId.sidePanel, panelScope);
          subagentPane = !(!tabId2 || !subagentPane?.tabs.some((tab) => tab.id === tabId2));
          rootPane = !(!tabId2 || !rootPane?.tabs.some((tab) => tab.id === tabId2));
          panelScope = inputs?.agentTabId || (!subagentPane && rootPane) ? panelScope : panelScope2;
        } else panelScope = panelScope2;
        if (panelScope && tabId2 && (update = mergeBrowserPaneInputs(inputs, update))) {
          tabId =
            panelScope2?.kind === "cascadeId" &&
            panelScope.kind === "cascadeId" &&
            panelScope2.cascadeId !== panelScope.cascadeId
              ? (isAuxPaneRedesignEnabled
                  ? getSidePanelV2Pane(tabId.sidePanelV2, panelScope)
                  : getSidePanelPane(tabId.sidePanel, panelScope)
                )?.activeTabId
              : undefined;
          dispatchAuxPaneContent(dispatch, isAuxPaneRedesignEnabled, {
            panelScope: panelScope,
            tabId: tabId2,
            content: {
              type: "customView",
              customView: {
                customPaneKey: "browser",
                serializedInputs: JSON.stringify(update),
              },
            },
          });
          if (tabId && tabId !== tabId2) {
            if (isAuxPaneRedesignEnabled) {
              dispatch(
                setActiveTab({
                  panelScope: panelScope,
                  tabId: tabId,
                })
              );
            } else {
              dispatch(
                setActiveTab2({
                  panelScope: panelScope,
                  tabId: tabId,
                })
              );
            }
          }
        }
      },
      [dispatch, store, panelScope2, tabId2, inputs, isAuxPaneRedesignEnabled]
    ),
    hasNavState = navState !== undefined,
    currentUrl = navState?.currentUrl ?? "",
    entryUrl = navState?.entryUrl,
    pageTitle = navState?.pageTitle,
    faviconDataUrl = navState?.faviconDataUrl;
  React.useEffect(() => {
    if (hasNavState) {
      syncInputs({
        currentUrl: currentUrl,
        entryUrl: entryUrl,
        pageTitle: pageTitle,
        faviconDataUrl: faviconDataUrl,
      });
    }
  }, [syncInputs, hasNavState, currentUrl, entryUrl, pageTitle, faviconDataUrl]);
  return React.useMemo(
    () =>
      Object.assign((update) => syncInputs(update), {
        cascadeId: cascadeId,
      }),
    [syncInputs, cascadeId]
  );
}
function encodeSvgTagsToPlaceholders(html) {
  var svgDepth = 0;
  return html.replace(HTML_TAG_OR_COMMENT_REGEX, (match, d, closingSlash, tagName, attrs) => {
    if (d || !tagName) return match;
    d = tagName.toLowerCase();
    closingSlash = closingSlash === "/";
    var isSelfClosing = !closingSlash && /\/\s*$/.test(attrs ?? "");
    attrs = isSelfClosing ? (attrs ?? "").replace(/\/\s*$/, "") : (attrs ?? "");
    if (d === "svg") {
      if (closingSlash) {
        if (svgDepth > 0) --svgDepth;
        return "</x-svg-svg>";
      }
      if (isSelfClosing) return `<x-svg-svg${attrs}></x-svg-svg>`;
      svgDepth += 1;
      return `<x-svg-svg${attrs}>`;
    }
    return svgDepth <= 0
      ? match
      : ALLOWED_SVG_TAG_MAP.has(d)
        ? ((match = `x-svg-${d}`),
          closingSlash
            ? `</${match}>`
            : isSelfClosing
              ? `<${match}${attrs}></${match}>`
              : `<${match}${attrs}>`)
        : isSelfClosing && !HTML_VOID_ELEMENTS.has(d)
          ? `<${tagName}${attrs}></${tagName}>`
          : match;
  });
}
function sanitizeSvgPlaceholderDom(node, insideSvg) {
  for (let child of Array.from(node.childNodes)) {
    if (child.nodeType === 3) continue;
    if (child.nodeType !== 1) {
      child.parentNode?.removeChild(child);
      continue;
    }
    node = child;
    var c = node.tagName.toUpperCase();
    if (c.startsWith("X-SVG-")) {
      let svgTag = c.slice(6).toLowerCase();
      if (!ALLOWED_SVG_TAG_MAP.has(svgTag) || (svgTag !== "svg" && !insideSvg)) node.remove();
      else {
        for (let attr of Array.from(node.attributes)) {
          c = attr.name.toLowerCase();
          var value = attr.value;
          if (
            !(!ALLOWED_SVG_ATTRIBUTES.has(c) ||
            value.includes("\\") ||
            (SVG_URL_CHECKED_ATTRIBUTES.has(c) &&
              value
                .replace(SVG_LOCAL_URL_REF_REGEX, "")
                .replace(/[\u0000-\u0020]+/g, "")
                .toLowerCase()
                .includes("url("))
              ? 0
              : SVG_LOCAL_REF_ATTRIBUTES.has(c)
                ? SVG_LOCAL_REF_REGEX.test(value)
                : c === "xmlns"
                  ? value.trim() === "http://www.w3.org/2000/svg"
                  : c === "id"
                    ? SVG_ID_REGEX.test(value)
                    : 1)
          ) {
            node.removeAttribute(attr.name);
          }
        }
        if (svgTag === "title" || svgTag === "desc")
          for (let childNode of Array.from(node.childNodes)) {
            if (childNode.nodeType !== 3) childNode.parentNode?.removeChild(childNode);
          }
        else sanitizeSvgPlaceholderDom(node, true);
      }
    } else if (insideSvg) node.remove();
    else sanitizeSvgPlaceholderDom(node, false);
  }
}
function restoreSvgTagsFromPlaceholders(html) {
  return html
    .replace(
      /<x-svg-([a-z]+)((?:\s+[^\s=>]+="[^"]*")*)\s*(\/?)>/g,
      (match, tagName, attrs, selfClosingSlash) => {
        tagName = ALLOWED_SVG_TAG_MAP.get(tagName);
        if (!tagName) return match;
        match = attrs.replace(
          /\s+([^\s=>]+)="([^"]*)"/g,
          (attrMatch, attrName, attrValue) =>
            ` ${SVG_ATTRIBUTE_CASE_MAP.get(attrName.toLowerCase()) ?? attrName}="${attrValue}"`
        );
        return `<${tagName}${match}${selfClosingSlash ? " /" : ""}>`;
      }
    )
    .replace(/<\/x-svg-([a-z]+)>/g, (match, tagName) =>
      (tagName = ALLOWED_SVG_TAG_MAP.get(tagName)) ? `</${tagName}>` : match
    );
}
function buildSvgHtmlSanitizer(builder) {
  for (let tagName of ALLOWED_SVG_TAG_MAP.keys())
    builder = allowCustomSvgElement(builder, `x-svg-${tagName}`);
  var sanitizer = builder.build();
  return (html) => {
    if (!/<svg/i.test(html)) return sanitizer.sanitize(html).toString();
    html = sanitizeToFragment(sanitizer, encodeSvgTagsToPlaceholders(html));
    sanitizeSvgPlaceholderDom(html, false);
    if (!html.firstChild) return "";
    var element = document.createElement("span");
    element.appendChild(html);
    html = new XMLSerializer().serializeToString(element);
    html = html.slice(html.indexOf(">") + 1, html.lastIndexOf("</"));
    return restoreSvgTagsFromPlaceholders(html);
  };
}
function inferMimeTypeFromFileName(fileName) {
  if (!fileName) return null;
  fileName = (fileName.split(/[\\/]/).pop() ?? "")
    .replace(BIDI_CONTROL_CHARS_REGEX, "")
    .trim()
    .toLowerCase();
  for (let [ext, mime] of EXTENSION_MIME_TYPES) {
    let extension = ext,
      mimeType = mime;
    if (fileName.endsWith(extension) && fileName.length > extension.length) return mimeType;
  }
  return null;
}
function sanitizeStandaloneSvg(svg) {
  svg = svg.replace(/^\s*<\?xml\b[^?]*\?>\s*/i, "");
  svgHtmlSanitizer ||= buildSvgHtmlSanitizer(new HtmlSanitizerBuilder());
  svg = svgHtmlSanitizer(svg).trim();
  if (!/^<svg(?=[\s/>])/i.test(svg)) return null;
  for (
    var svgTagRegex = /<(\/?)svg(?=[\s/>])((?:[^<>"']|"[^"]*"|'[^']*')*)>/gi,
      depth = 0,
      openTagEnd = -1,
      rootEnd = -1,
      match;
    (match = svgTagRegex.exec(svg)) !== null;
  ) {
    let isClosing = match[1] === "/";
    var isSelfClosing = match[2] ?? "";
    isSelfClosing = !isClosing && /\/\s*$/.test(isSelfClosing);
    if (openTagEnd === -1) {
      if (match.index !== 0 || isClosing) return null;
      openTagEnd = match.index + match[0].length;
      if (isSelfClosing) {
        rootEnd = openTagEnd;
        break;
      }
      depth = 1;
    } else if (isClosing) {
      --depth;
      if (depth === 0) {
        rootEnd = match.index + match[0].length;
        break;
      }
    } else if (!isSelfClosing) depth += 1;
  }
  if (rootEnd !== svg.length) return null;
  svgTagRegex = svg.slice(0, openTagEnd);
  return /\bxmlns\s*=/i.test(svgTagRegex)
    ? svg
    : `<svg xmlns="http://www.w3.org/2000/svg"${svg.slice(4)}`;
}
function sanitizeDownloadFileName(fileName, type) {
  type = ALLOWED_DOWNLOAD_MIME_EXTENSIONS[type] ?? [".txt"];
  fileName = ((fileName ?? "").split(/[\\/]/).pop() ?? "")
    .replace(BIDI_CONTROL_CHARS_REGEX, "")
    .replace(/[\u0000-\u001f\u007f<>:"|?*]+/g, "_")
    .trim()
    .replace(/\.+$/g, "");
  var lowerName = fileName.toLowerCase(),
    matchedExt;
  for (var f of type) {
    if (lowerName.endsWith(f) && (!matchedExt || f.length > matchedExt.length)) matchedExt = f;
  }
  f = matchedExt ? fileName.slice(0, fileName.length - matchedExt.length) : fileName;
  matchedExt = matchedExt ?? type[0];
  type = f
    .trim()
    .replace(/^\.+|\.+$/g, "")
    .slice(0, 120)
    .replace(/\.+$/g, "")
    .trim();
  if (!type || WINDOWS_RESERVED_NAME_REGEX.test(type)) type = "export";
  return `${type}${matchedExt}`;
}
function decodeBase64ToBytes(base64) {
  base64 = base64.replace(/[\t\n\f\r ]+/g, "");
  try {
    var binaryStr = atob(base64);
  } catch {
    return null;
  }
  base64 = new Uint8Array(binaryStr.length);
  for (let c = 0; c < binaryStr.length; c++) base64[c] = binaryStr.charCodeAt(c);
  return base64;
}
function parseHexNibble(charCode) {
  return charCode >= 48 && charCode <= 57
    ? charCode - 48
    : charCode >= 65 && charCode <= 70
      ? charCode - 65 + 10
      : charCode >= 97 && charCode <= 102
        ? charCode - 97 + 10
        : -1;
}
function decodePercentEncodedBytes(encoded) {
  encoded = new TextEncoder().encode(encoded);
  var uint8Array = new Uint8Array(encoded.length),
    writeIndex = 0;
  for (let d = 0; d < encoded.length; d++) {
    if (encoded[d] === 37 && d + 2 < encoded.length) {
      let hexNibble = parseHexNibble(encoded[d + 1]),
        hexNibble2 = parseHexNibble(encoded[d + 2]);
      if (hexNibble !== -1 && hexNibble2 !== -1) {
        uint8Array[writeIndex++] = (hexNibble << 4) | hexNibble2;
        d += 2;
        continue;
      }
    }
    uint8Array[writeIndex++] = encoded[d];
  }
  return uint8Array.slice(0, writeIndex);
}
export function parseEmbedDownloadMessage(fileName) {
  if (
    !fileName ||
    typeof fileName !== "object" ||
    fileName.type !== "DOWNLOAD" ||
    typeof fileName.dataUrl !== "string" ||
    fileName.dataUrl.length === 0 ||
    fileName.dataUrl.length > 33554432
  )
    return null;
  var data = fileName.dataUrl;
  if (data.slice(0, 5).toLowerCase() !== "data:") return null;
  var c = data.indexOf(",");
  if (c === -1) return null;
  fileName = typeof fileName.fileName === "string" ? fileName.fileName : undefined;
  var mediaType = data.slice(5, c);
  data = data.slice(c + 1);
  c = mediaType.split(";");
  mediaType = c[0].trim().toLowerCase();
  var type;
  if (mediaType === "") {
    type = inferMimeTypeFromFileName(fileName) ?? "text/plain";
  } else {
    if (mediaType === "application/octet-stream") {
      type = inferMimeTypeFromFileName(fileName);
    } else {
      type = mediaType;
    }
  }
  if (!type || !Object.prototype.hasOwnProperty.call(ALLOWED_DOWNLOAD_MIME_EXTENSIONS, type))
    return null;
  data = c.slice(1).some((item) => item.trim().toLowerCase() === "base64")
    ? decodeBase64ToBytes(data)
    : decodePercentEncodedBytes(data);
  if (!data) return null;
  if (type === "image/svg+xml") {
    data = new TextDecoder("utf-8", {
      fatal: false,
    }).decode(data);
    data = sanitizeStandaloneSvg(data);
    if (!data) return null;
    data = new TextEncoder().encode(data);
  }
  fileName = sanitizeDownloadFileName(fileName, type);
  return {
    blob: new Blob([data], {
      type: type,
    }),
    fileName: fileName,
    mimeType: type,
  };
}
function formatCssVariablesRootRule(cssVariables) {
  return (cssVariables = Object.entries(cssVariables ?? {})
    .filter(
      ([varName, value]) => CSS_VAR_NAME_REGEX.test(varName) && !UNSAFE_CSS_VALUE_REGEX.test(value)
    )
    .map(([varName, value]) => `${varName}: ${value};`)
    .join(" "))
    ? `:root { ${cssVariables} }`
    : "";
}
function validateHexScriptNonce(scriptNonce) {
  if (!/^[0-9a-f]+$/.test(scriptNonce)) throw Error("scriptNonce must be hex");
  return scriptNonce;
}
function buildThemeSyncScript(options) {
  var isRawDocument = !!options?.rawDocument;
  options =
    options?.scriptNonce !== undefined
      ? ` nonce="${validateHexScriptNonce(options.scriptNonce)}"`
      : "";
  var applyThemeCode = isRawDocument
    ? "if(s)s.textContent=rootBlock;window.dispatchEvent(new CustomEvent('themechange',{detail:{cssVariables:vars}}));"
    : `var mode=vars['--theme-type']==='light'?'light':'dark';var other=mode==='light'?'dark':'light';if(s)s.textContent=(rootBlock?rootBlock+' ':'')+${JSON.stringify("html, body { margin: 0; padding: 0; overflow: hidden; color-scheme: ")}+mode+${JSON.stringify("; background-color: transparent; color: var(--foreground, inherit); font-family: var(--font-family, sans-serif); } html { font-size: 16px; } body { font-size: var(--font-size, 14px); } body :is(code, pre, kbd, samp), body .font-mono { font-family: var(--editor-font-family, ui-monospace, monospace); }")};var cl=document.documentElement.classList;` +
      "if(!cl.contains(mode)||cl.contains(other)){cl.remove(other);cl.add(mode);}window.dispatchEvent(new CustomEvent('themechange',{detail:{themeMode:mode,cssVariables:vars}}));";
  return (
    `<script${options}>(function(){var head=document.head;var s=head&&head.querySelector('style[data-host-theme]');` +
    "window.addEventListener('message',function(event){if(event.source!==window.parent||!event.data||event.data.type!=='THEME_SYNC'||typeof event.data.cssVariables!=='object'||!event.data.cssVariables)return;var vars=event.data.cssVariables;" +
    `var entries=Object.entries(vars).filter(function(e){return typeof e[0]==='string'&&/${CSS_VAR_NAME_REGEX.source}/.test(e[0])&&typeof e[1]==='string'&&!/${UNSAFE_CSS_VALUE_REGEX.source}/i.test(e[1]);});` +
    "var rootBlock=entries.length?':root { '+entries.map(function(e){return e[0]+': '+e[1]+';';}).join(' ')+' }':'';" +
    `if(!s&&(${isRawDocument ? "rootBlock" : "true"})&&head){var csp=head.querySelector('meta[http-equiv="Content-Security-Policy"]');s=document.createElement('style');s.setAttribute('data-host-theme','');head.insertBefore(s,csp?csp.nextSibling:head.firstChild);}` +
    applyThemeCode +
    "});})();\x3c/script>"
  );
}
function buildThemedHtmlDocument({
  htmlContent: htmlContent,
  cssVariables: cssVariables,
  headPrefix = "",
  extraStyles = "",
  bodyScripts = "",
  scriptNonce: scriptNonce,
}) {
  var validatedNonce = scriptNonce === undefined ? undefined : validateHexScriptNonce(scriptNonce);
  scriptNonce = (scriptTag) =>
    validatedNonce === undefined
      ? scriptTag
      : scriptTag.replace("<script>", `<script nonce="${validatedNonce}">`);
  return `${/^\s*<!doctype\s/i.test(htmlContent) ? "<!DOCTYPE html>" : ""}<html class="${cssVariables?.["--theme-type"] === "light" ? "light" : "dark"}"><head>${headPrefix}${buildHostThemeStyleTag(cssVariables)}${extraStyles}${scriptNonce("<script>(function(){var t=window.tailwind=window.tailwind||{};if(!t.config){t.config={darkMode:'class'};}else if(t.config.darkMode!=='class'){t.config.darkMode='class';}})();document.addEventListener('DOMContentLoaded',function(){(function(){var t=window.tailwind=window.tailwind||{};if(!t.config){t.config={darkMode:'class'};}else if(t.config.darkMode!=='class'){t.config.darkMode='class';}})();});window.addEventListener('load',function(){(function(){var t=window.tailwind=window.tailwind||{};if(!t.config){t.config={darkMode:'class'};}else if(t.config.darkMode!=='class'){t.config.darkMode='class';}})();});\x3c/script>")}</head><body>${htmlContent}${scriptNonce("<script>(function(){var t=window.tailwind=window.tailwind||{};if(!t.config){t.config={darkMode:'class'};}else if(t.config.darkMode!=='class'){t.config.darkMode='class';}})();\x3c/script>")}${bodyScripts}</body></html>`;
}
function injectHostThemeIntoRawHtml({
  htmlContent: htmlContent,
  cssVariables: cssVariables,
  headPrefix = "",
  extraStyles = "",
  bodyScripts = "",
}) {
  cssVariables = formatCssVariablesRootRule(cssVariables);
  headPrefix = `${headPrefix}${cssVariables ? `<style data-host-theme>${cssVariables}\x3c/style>` : ""}${extraStyles}`;
  var preambleMatch = HTML_DOCUMENT_PREAMBLE_REGEX.exec(htmlContent);
  extraStyles = preambleMatch?.[1] ? "<!DOCTYPE html>" : "";
  var h = preambleMatch?.[2] ?? "";
  cssVariables = preambleMatch?.[3] ?? "";
  var k = preambleMatch?.[4] ?? "",
    headOpenTag = preambleMatch?.[5];
  htmlContent = htmlContent.slice(preambleMatch?.[0].length ?? 0);
  h = `${h}${k}`;
  return headOpenTag !== undefined
    ? `${extraStyles}${cssVariables}${headOpenTag}${headPrefix}${h}${htmlContent}${bodyScripts}`
    : `${extraStyles}${cssVariables}<head>${headPrefix}${h}</head>${htmlContent}${bodyScripts}`;
}
export function buildScrollableHtmlDocument(htmlContent, cssVariables, extraStyles = "") {
  return buildThemedHtmlDocument({
    htmlContent: htmlContent,
    cssVariables: cssVariables,
    extraStyles:
      "<style>html, body { overflow: auto; } html { background-color: var(--background, Canvas); }\x3c/style>" +
      extraStyles,
  });
}
function parseCosDataAttributeValue(attrName, attrValue) {
  attrValue = attrValue.trim();
  switch (attrName.toLowerCase()) {
    case "data-cos-cl":
      return (attrName = /^(?:(?:https:\/\/critique\.corp\.google\.com\/)?cl\/)?(\d+)\/?$/i.exec(
        attrValue
      ))
        ? attrName[1]
        : null;
    case "data-cos-bug":
      return (attrName = /^(?:https:\/\/b\.corp\.google\.com\/issues\/|b\/)?(\d+)\/?$/i.exec(
        attrValue
      ))
        ? attrName[1]
        : null;
    case "data-cos-worker":
      return (attrName =
        /^(?:conversation:\/\/)?([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i.exec(
          attrValue
        ))
        ? attrName[1]
        : null;
    case "data-cos-artifact":
      return attrValue || null;
    default:
      return null;
  }
}
function rewriteCosLinksToDataAttributes(html) {
  return html.replace(HTML_TAG_OR_COMMENT_REGEX, (match, comment, slash, tagName, attrs) => {
    if (comment || slash === "/" || !tagName || !attrs) return match;
    match = attrs.replace(
      HTML_ATTRIBUTE_REGEX2,
      (attrMatch, leadingSpace, attrName, doubleQuotedValue, singleQuotedValue, unquotedValue) => {
        if (attrName.toLowerCase() !== "href") return attrMatch;
        attrName = (doubleQuotedValue ?? singleQuotedValue ?? unquotedValue ?? "").trim();
        return (doubleQuotedValue =
          /^(?:https:\/\/critique\.corp\.google\.com\/)?cl\/(\d+)\/?$/i.exec(attrName))
          ? `${leadingSpace}data-cos-cl="${doubleQuotedValue[1]}"`
          : (doubleQuotedValue = /^(?:https:\/\/b\.corp\.google\.com\/issues\/|b\/)(\d+)\/?$/i.exec(
                attrName
              ))
            ? `${leadingSpace}data-cos-bug="${doubleQuotedValue[1]}"`
            : (attrName =
                  /^conversation:\/\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i.exec(
                    attrName
                  ))
              ? `${leadingSpace}data-cos-worker="${attrName[1]}"`
              : attrMatch;
      }
    );
    return `<${tagName}${match}>`;
  });
}
function sanitizeCosDataAttributes(html) {
  return html.replace(HTML_TAG_OR_COMMENT_REGEX, (match, comment, slash, tagName, attrs) => {
    if (comment || slash === "/" || !tagName || !attrs) return match;
    match = attrs.replace(
      HTML_ATTRIBUTE_REGEX2,
      (attrMatch, leadingSpace, attrName, doubleQuotedValue, singleQuotedValue, unquotedValue) =>
        COS_DATA_ATTR_REGEX.test(attrName)
          ? (attrMatch = parseCosDataAttributeValue(
              attrName,
              doubleQuotedValue ?? singleQuotedValue ?? unquotedValue ?? ""
            ))
            ? `${leadingSpace || " "}${attrName.toLowerCase()}="${attrMatch}"`
            : ""
          : attrMatch
    );
    return `<${tagName}${match}>`;
  });
}
export function buildCosCanvasHtmlDocument(htmlContent, cssVariables) {
  return buildScrollableHtmlDocument(
    `<!DOCTYPE html>${sanitizeCosDataAttributes(sanitizeCosHtml(rewriteCosLinksToDataAttributes(htmlContent)))}`,
    cssVariables,
    '<script src="https://www.gstatic.com/antigravity/web/dev/tailwindcss.min.js">\x3c/script>'
  );
}
function generateRandomHexToken() {
  var randomValues = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(randomValues, (byte) => byte.toString(16).padStart(2, "0")).join("");
}
function isValidCosCanvasAction(type, target) {
  if (typeof target !== "string") return false;
  switch (type) {
    case "cl":
    case "bug":
      return NUMERIC_ID_REGEX.test(target);
    case "worker":
      return UUID_REGEX2.test(target);
    case "artifact":
      return target.trim() !== "";
    default:
      return false;
  }
}
function buildIframeCommentScript(commentChords) {
  var findTextAnchorOffsetsSource = findTextAnchorOffsets.toString();
  return `
            var MAX_ANCHORS = 128;
            var COMMENT_CHORDS = ${JSON.stringify(
              commentChords
                .map((item) => ({
                  key: /^[a-z0-9]$/.test(item.key) ? item.key : "",
                  code: /^[A-Za-z0-9]+$/.test(item.code) ? item.code : "",
                  ctrl: !!item.ctrl,
                  meta: !!item.meta,
                }))
                .filter((item) => item.key || item.code)
            )};
            var findTextAnchorOffsets = (${findTextAnchorOffsetsSource});
            var anchors = [];
            var lastAnchorsJson = '';
            var anchorTimer;
            var mutationTimer;
            var lastAnchorReport = 0;
            var observingAnchors = false;
            // Visits non-empty visible text nodes in order. sep marks where
            // Selection.toString() puts a line break before the node: a block
            // boundary, or a <br>/<hr> (void, so seen as elements).
            function eachVisibleText(visit) {
              var walker = document.createTreeWalker(document.body,
                  NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
              var prevBlock = null;
              var seen = false;
              for (var node = walker.nextNode(); node; node = walker.nextNode()) {
                if (node.nodeType === 1) {
                  if (node.tagName === 'BR' || node.tagName === 'HR') prevBlock = node;
                  continue;
                }
                var val = isIgnored(node) ? '' : (node.nodeValue || '');
                if (!val) continue;
                var block = blockOf(node);
                var sep = seen && block !== prevBlock;
                prevBlock = block;
                seen = true;
                visit(node, val, sep);
              }
            }
            function resolveAnchors() {
              var i;
              for (i = 0; i < anchors.length; i++) anchors[i].range = null;
              if (!document.body || anchors.length === 0) return;
              // Concatenated visible text with per-node offsets, so an anchor
              // spanning element boundaries still matches. Separators map to
              // no node.
              var nodes = [];
              var fullText = '';
              eachVisibleText(function(node, val, sep) {
                if (sep) fullText += '\\n';
                nodes.push({ node: node, start: fullText.length, end: fullText.length + val.length });
                fullText += val;
              });
              if (nodes.length === 0) return;
              // Node position of character charIdx; one landing on a separator
              // snaps forward (a start) or back (a last character).
              function findPos(charIdx, isLast) {
                var lo = 0;
                var hi = nodes.length - 1;
                while (lo <= hi) {
                  var mid = (lo + hi) >> 1;
                  var entry = nodes[mid];
                  if (charIdx < entry.start) hi = mid - 1;
                  else if (charIdx >= entry.end) lo = mid + 1;
                  else return { node: entry.node, offset: charIdx - entry.start };
                }
                var snapped = nodes[isLast ? lo - 1 : lo];
                if (!snapped) return null;
                return { node: snapped.node,
                    offset: isLast ? snapped.end - snapped.start - 1 : 0 };
              }
              var found = findTextAnchorOffsets(fullText, anchors, CONTEXT);
              for (i = 0; i < anchors.length; i++) {
                if (!found[i]) continue;
                var startPos = findPos(found[i].start, false);
                var lastPos = findPos(found[i].end - 1, true);
                if (!startPos || !lastPos) continue;
                try {
                  var r = document.createRange();
                  r.setStart(startPos.node, startPos.offset);
                  r.setEnd(lastPos.node, lastPos.offset + 1);
                  anchors[i].range = r;
                } catch (e) {
                  // Invalid range boundaries: leave the anchor unresolved.
                }
              }
            }
            function reportAnchors() {
              var list = [];
              for (var i = 0; i < anchors.length; i++) {
                var a = anchors[i];
                var rects = [];
                if (a.range && a.range.startContainer.isConnected) {
                  var clientRects = a.range.getClientRects();
                  for (var j = 0; j < clientRects.length && rects.length < MAX_RECTS; j++) {
                    var cr = clientRects[j];
                    if (cr.width > 0 && cr.height > 0) rects.push(toRect(cr));
                  }
                }
                list.push({ id: a.id, rects: rects });
              }
              lastAnchorReport = Date.now();
              var json = JSON.stringify(list);
              if (json === lastAnchorsJson) return;
              lastAnchorsJson = json;
              window.parent.postMessage({ type: 'TEXT_SELECTION_ANCHORS', anchors: list }, '*');
            }
            function scheduleAnchors(delay) {
              clearTimeout(anchorTimer);
              // Trailing debounce with a 100ms max wait, so highlights keep
              // tracking during a continuous scroll instead of jumping after.
              var remaining = 100 - (Date.now() - lastAnchorReport);
              anchorTimer = setTimeout(reportAnchors, Math.max(0, Math.min(delay, remaining)));
            }
            // Whether every quote still sits, unchanged, in the live DOM, so a
            // mutation elsewhere (a ticking clock, a live chart) needs no full
            // corpus rebuild. Whitespace-insensitive and conservative.
            function anchorsIntact() {
              for (var i = 0; i < anchors.length; i++) {
                var a = anchors[i];
                if (!a.range || !a.range.startContainer.isConnected ||
                    !a.range.endContainer.isConnected ||
                    a.range.toString().replace(/\\s+/g, '') !== a.text.replace(/\\s+/g, '')) {
                  return false;
                }
              }
              return true;
            }
            function reanchorSoon() {
              if (anchors.length === 0) return;
              clearTimeout(mutationTimer);
              mutationTimer = setTimeout(function() {
                if (!anchorsIntact()) resolveAnchors();
                reportAnchors();
              }, 150);
            }
            // Reported rects are frame-viewport relative, so scrolling any
            // scroller (capture) and resizing shift them.
            document.addEventListener('scroll', function() {
              if (anchors.length > 0) scheduleAnchors(50);
            }, true);
            window.addEventListener('resize', function() {
              if (anchors.length === 0) return;
              // Same rects can mean different clamping once the pane resizes
              // (top-aligned content), so the parent needs them again.
              lastAnchorsJson = '';
              scheduleAnchors(50);
            });
            // Widget scripts rewrite the DOM at will, including replacing
            // body or injecting styles into head; re-locate anchor text after
            // mutations settle, only while anchors exist.
            var mutationObserver = typeof MutationObserver === 'function'
              ? new MutationObserver(function(records) {
                  for (var i = 0; i < records.length; i++) {
                    if (records[i].type !== 'attributes') {
                      reanchorSoon();
                      return;
                    }
                  }
                  // Class/style changes move text without changing it: re-report
                  // rects, no need to re-locate.
                  if (anchors.length > 0) scheduleAnchors(50);
                })
              : null;
            // Layout can move text without a mutation: images and webfonts
            // loading, class-driven reflow that resizes the page.
            document.addEventListener('load', function() {
              if (anchors.length > 0) scheduleAnchors(50);
            }, true);
            var resizeObserver = typeof ResizeObserver === 'function'
              ? new ResizeObserver(function() {
                  if (anchors.length > 0) scheduleAnchors(50);
                })
              : null;
            function syncAnchorObservers() {
              if (anchors.length > 0 && document.documentElement) {
                if (!observingAnchors) {
                  observingAnchors = true;
                  if (mutationObserver) {
                    mutationObserver.observe(document.documentElement,
                        { childList: true, subtree: true, characterData: true, attributes: true });
                  }
                  if (resizeObserver) resizeObserver.observe(document.documentElement);
                }
              } else if (observingAnchors) {
                observingAnchors = false;
                if (mutationObserver) mutationObserver.disconnect();
                if (resizeObserver) resizeObserver.disconnect();
              }
            }
            if (document.fonts && document.fonts.ready) {
              document.fonts.ready.then(function() {
                if (anchors.length > 0) scheduleAnchors(50);
              });
            }
            window.addEventListener('message', function(e) {
              var data = e.data;
              if (!data || data.type !== 'RESOLVE_ANCHORS' || !Array.isArray(data.anchors)) return;
              clearTimeout(anchorTimer);
              clearTimeout(mutationTimer);
              anchors = [];
              for (var i = 0; i < data.anchors.length && anchors.length < MAX_ANCHORS; i++) {
                var s = data.anchors[i];
                if (s && typeof s.id === 'string' && typeof s.text === 'string') {
                  anchors.push({
                    id: s.id,
                    text: s.text.slice(0, MAX_TEXT),
                    beforeText: typeof s.beforeText === 'string' ? s.beforeText.slice(-CONTEXT) : '',
                    afterText: typeof s.afterText === 'string' ? s.afterText.slice(0, CONTEXT) : '',
                    range: null
                  });
                }
              }
              syncAnchorObservers();
              lastAnchorsJson = '';
              resolveAnchors();
              reportAnchors();
            });
            document.addEventListener('keydown', function(e) {
              if (!e.altKey || e.shiftKey) return;
              var key = e.key.toLowerCase();
              var matched = false;
              for (var i = 0; i < COMMENT_CHORDS.length && !matched; i++) {
                var c = COMMENT_CHORDS[i];
                matched = c.ctrl === e.ctrlKey && c.meta === e.metaKey &&
                    ((c.key && c.key === key) || (c.code && c.code === e.code));
              }
              if (!matched) return;
              var sel = window.getSelection();
              if (!hasSelection(sel)) return;
              var text = sel.toString();
              // Oversized selections cannot be reported, so acting on them
              // would only swallow the key.
              if (!text || !text.trim() || text.length > MAX_TEXT) return;
              e.preventDefault();
              clearTimeout(timer);
              // Report first: the parent matches the request to it. The
              // selection stays; the parent clears it once the box opens.
              report();
              window.parent.postMessage({ type: 'TEXT_SELECTION_COMMENT', text: text }, '*');
            });
            window.parent.postMessage({ type: 'SELECTION_SCRIPT_READY' }, '*');`;
}
function useIframeThemeSync(iframeRef, captureInitialVars) {
  var current = captureInitialVars ?? EMPTY_IFRAME_CSS_VARS,
    ref = React.useRef(current),
    ref2 = React.useRef(current),
    currentRef = React.useRef(current);
  React.useLayoutEffect(() => {
    ref.current = current;
  }, [current]);
  var syncThemeVariables = React.useCallback(
    (cssVariables) => {
      if (cssVariables !== currentRef.current) {
        currentRef.current = cssVariables;
        cssVariables = {
          type: "THEME_SYNC",
          cssVariables: cssVariables,
        };
        iframeRef.current?.contentWindow?.postMessage(cssVariables, "*");
      }
    },
    [iframeRef]
  );
  captureInitialVars = React.useCallback(() => {
    var current = ref.current;
    ref2.current = current;
    return (currentRef.current = current);
  }, []);
  var handleFrameLoad = React.useCallback(() => {
    currentRef.current = ref2.current;
    syncThemeVariables(ref.current);
  }, [syncThemeVariables]);
  React.useEffect(() => {
    syncThemeVariables(current);
  }, [current, syncThemeVariables]);
  return {
    captureInitialVars: captureInitialVars,
    handleFrameLoad: handleFrameLoad,
  };
}
function stripSandboxAllowPopups(sandbox) {
  return sandbox
    .split(/\s+/)
    .filter(
      (item) => item !== "" && item !== "allow-popups" && item !== "allow-popups-to-escape-sandbox"
    )
    .join(" ");
}
export function decodeBasicHtmlEntities(text) {
  return text.replace(
    /&(amp|lt|gt|quot|apos|nbsp);/gi,
    (match, entityName) => BASIC_HTML_ENTITIES.get(entityName.toLowerCase()) ?? match
  );
}
export function BuiltinBrowserLoadingBar({ loading: loading }) {
  var [prevLoading, setPrevLoading] = React.useState(loading),
    [phase, setPhase] = React.useState(loading ? "loading" : "idle"),
    [progress, setProgress] = React.useState(loading ? 18 : 0);
  if (loading !== prevLoading) {
    setPrevLoading(loading);
    if (loading) {
      setPhase("loading");
      setProgress(18);
    } else {
      if (phase === "loading") {
        setPhase("completing");
        setProgress(100);
      }
    }
  }
  React.useEffect(() => {
    if (phase === "loading") {
      let currentProgress = 18,
        intervalId = window.setInterval(() => {
          var nextProgress = Math.min(
            90,
            Math.round((currentProgress + Math.max(1.5, (90 - currentProgress) * 0.14)) * 10) / 10
          );
          currentProgress = nextProgress;
          if (nextProgress >= 90) {
            window.clearInterval(intervalId);
          }
          setProgress(nextProgress);
        }, 120);
      return () => {
        window.clearInterval(intervalId);
      };
    }
    if (phase === "completing") {
      let timeoutId = window.setTimeout(() => {
        setPhase("idle");
        setProgress(0);
      }, 220);
      return () => {
        window.clearTimeout(timeoutId);
      };
    }
  }, [phase]);
  return phase === "idle" ? null : (
    <div
      data-testid="builtin-browser-loading-bar"
      data-phase={phase}
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden pointer-events-none"
    >
      <div
        data-testid="builtin-browser-loading-bar-fill"
        className={`h-full w-full origin-left bg-primary transition-all duration-200 ease-out ${phase === "completing" ? "opacity-0" : "opacity-100"}`}
        style={{
          transform: `scaleX(${progress / 100})`,
        }}
      />
    </div>
  );
}
export function BrowserCertInterstitial({
  url: url,
  errorCode: errorCode,
  onBackToSafety: onBackToSafety,
  onProceedUnsafe: onProceedUnsafe,
}) {
  var [showAdvanced, setShowAdvanced] = React.useState(false),
    [disabled, setDisabled] = React.useState(false),
    [prevResetKey, setPrevResetKey] = React.useState(`${url ?? ""}|${errorCode ?? ""}`),
    n = `${url ?? ""}|${errorCode ?? ""}`;
  if (prevResetKey !== n) {
    setPrevResetKey(n);
    if (showAdvanced) {
      setShowAdvanced(false);
    }
    if (disabled) {
      setDisabled(false);
    }
  }
  if (url)
    try {
      var host = new URL(url).host || "this site";
    } catch {
      host = "this site";
    }
  else host = "this site";
  url = host;
  n = normalizeNetErrorCode(errorCode);
  errorCode = getCertificateErrorMessage(errorCode ?? "ERR_CERT_INVALID");
  return (
    <div
      data-testid="browser-cert-interstitial"
      onPointerDown={(event) => {
        event.stopPropagation();
      }}
      onKeyDown={(event) => {
        event.stopPropagation();
      }}
      className="absolute inset-0 flex flex-col items-center justify-center px-8 py-12 bg-background text-foreground select-text overflow-y-auto"
    >
      <div className="max-w-lg w-full text-left flex flex-col items-start">
        <SymbolIcon name="warning" size={40} className="text-error mb-4 shrink-0" />
        <h1 className="text-2xl font-medium tracking-tight text-foreground mb-2">
          Your connection is not private
        </h1>
        <p className="text-secondary-foreground leading-relaxed mb-3">
          {"Attackers might be trying to steal your information from"}{" "}
          <strong className="font-medium text-foreground">{url}</strong>
          {" (for example, passwords, messages, or credit cards)."}
        </p>
        <div
          className="text-sm font-mono text-muted-foreground tracking-wider uppercase mb-6"
          data-testid="browser-cert-error-code"
        >
          {n}
        </div>
        <div className="flex items-center justify-between w-full gap-3 pt-1">
          <button
            type="button"
            data-testid="browser-cert-advanced-button"
            aria-expanded={showAdvanced}
            onClick={() => {
              setShowAdvanced((prev) => !prev);
            }}
            className="px-4 py-1.5 rounded-full text-sm font-medium border border-border text-foreground hover:bg-muted transition-colors"
          >
            {showAdvanced ? "Hide advanced" : "Advanced"}
          </button>
          <button
            type="button"
            data-testid="browser-cert-back-button"
            onClick={onBackToSafety}
            className="px-4 py-1.5 rounded-full text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Back to safety
          </button>
        </div>
        {showAdvanced && (
          <div
            data-testid="browser-cert-advanced-panel"
            className="mt-5 pt-4 border-t border-border w-full flex flex-col items-start gap-2.5 text-sm text-secondary-foreground leading-relaxed"
          >
            <p>
              {url}
              {
                " normally uses encryption to protect your information. When the browser tried to connect to "
              }
              {url}
              {" this time, the website sent back unusual and incorrect credentials. "}
              {errorCode}
            </p>
            {onProceedUnsafe && (
              <button
                type="button"
                disabled={disabled}
                data-testid="browser-cert-proceed-button"
                onClick={() => {
                  setDisabled(true);
                  Promise.resolve(onProceedUnsafe()).finally(() => {
                    setDisabled(false);
                  });
                }}
                className="text-sm text-link underline hover:opacity-80 transition-opacity disabled:opacity-50"
              >
                {"Proceed to "}
                {url}
                {" (unsafe)"}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
export function findTextAnchorOffset(searchText, fullText, context) {
  if (searchText.length === 0) return null;
  for (var d = [], offset = 0; ;) {
    offset = fullText.indexOf(searchText, offset);
    if (offset === -1) break;
    d.push(offset);
    offset += 1;
  }
  if (d.length === 0) return null;
  offset = d[0];
  if (d.length > 1) {
    let bestScore = -1;
    for (let candidateOffset of d) {
      d = candidateOffset;
      var g = fullText,
        h = context,
        k = d + searchText.length,
        l = Math.min(g.length, k + 50);
      d = g.slice(Math.max(0, d - 50), d);
      k = g.slice(k, l);
      a: {
        g = h.afterText;
        var m = Math.min(g.length, k.length);
        for (l = 0; l < m; l++)
          if (g.charCodeAt(l) !== k.charCodeAt(l)) {
            g = l;
            break a;
          }
        g = m;
      }
      a: {
        h = h.beforeText;
        l = Math.min(h.length, d.length);
        m = h.length - 1;
        let beforeSliceLastIdx = d.length - 1;
        for (k = 0; k < l; k++)
          if (h.charCodeAt(m - k) !== d.charCodeAt(beforeSliceLastIdx - k)) {
            d = k;
            break a;
          }
        d = l;
      }
      d += g;
      if (d > bestScore) {
        bestScore = d;
        offset = candidateOffset;
      }
    }
  }
  return offset;
}
export function useJsonStableMemo(value) {
  var serialized = JSON.stringify(value ?? null);
  return React.useMemo(() => value, [serialized]);
}
function execWebviewIsolatedJs(webview, code) {
  var executeJavaScriptInIsolatedWorld = webview.executeJavaScriptInIsolatedWorld,
    hasIsolatedWorld = typeof executeJavaScriptInIsolatedWorld === "function";
  try {
    var resultPromise =
      typeof executeJavaScriptInIsolatedWorld === "function"
        ? executeJavaScriptInIsolatedWorld.call(webview, 999, [
            {
              code: code,
            },
          ])
        : webview.executeJavaScript(code);
  } catch {
    return Promise.resolve({
      ok: false,
    });
  }
  return Promise.resolve(resultPromise).then(
    (value) =>
      hasIsolatedWorld && Array.isArray(value) && value.length === 1
        ? ((value = value[0]),
          (typeof value === "object" || typeof value === "function") &&
          value !== null &&
          "then" in value &&
          typeof Reflect.get(value, "then") === "function"
            ? Promise.resolve(value).then(
                (value) => ({
                  ok: true,
                  value: value,
                }),
                () => ({
                  ok: false,
                })
              )
            : {
                ok: true,
                value: value,
              })
        : {
            ok: true,
            value: value,
          },
    () => ({
      ok: false,
    })
  );
}
function tryExecWebviewIsolatedJs(webview, code) {
  return execWebviewIsolatedJs(webview, code).then((result) => result.ok);
}
function isWebviewOnAnchorsPage(webview, anchorsPageUrl) {
  if (anchorsPageUrl === undefined || typeof webview.getURL !== "function") return true;
  try {
    let currentUrl = webview.getURL();
    return (
      !currentUrl ||
      currentUrl === "about:blank" ||
      stripNonRouteHash(currentUrl) === stripNonRouteHash(anchorsPageUrl)
    );
  } catch {
    return true;
  }
}
function areAnchorRectsEqual(rectsA, rectsB) {
  var c = Object.keys(rectsA),
    d = Object.keys(rectsB);
  if (c.length !== d.length) return false;
  for (let anchorId of c) {
    if (!Object.prototype.hasOwnProperty.call(rectsB, anchorId)) return false;
    c = rectsA[anchorId];
    d = rectsB[anchorId];
    if (c.length !== d.length) return false;
    for (let g = 0; g < c.length; g++) {
      let rectA = c[g],
        rectB = d[g];
      if (
        rectA.x !== rectB.x ||
        rectA.y !== rectB.y ||
        rectA.width !== rectB.width ||
        rectA.height !== rectB.height
      )
        return false;
    }
  }
  return true;
}
function resolveWebviewCssViewport(webview, viewportResult) {
  viewportResult = viewportResult.ok ? viewportResult.value : undefined;
  viewportResult =
    typeof viewportResult === "object" && viewportResult !== null ? viewportResult : undefined;
  var cssWidth = toPositiveFiniteOrZero(viewportResult?.viewportWidth),
    cssHeight = toPositiveFiniteOrZero(viewportResult?.viewportHeight);
  if (!cssWidth || !cssHeight)
    if (isWcvProxyWebview(webview)) {
      webview = resolveWebviewViewportSize(webview);
      cssWidth = toPositiveFiniteOrZero(webview.width);
      cssHeight = toPositiveFiniteOrZero(webview.height);
    } else {
      let [clientWidth, clientHeight] = [
        toPositiveFiniteOrZero(webview.clientWidth),
        toPositiveFiniteOrZero(webview.clientHeight),
      ];
      webview = clientWidth && clientHeight ? undefined : webview.getBoundingClientRect?.();
      let [rectWidth, rectHeight] = [
        toPositiveFiniteOrZero(webview?.width),
        toPositiveFiniteOrZero(webview?.height),
      ];
      [cssWidth, cssHeight] =
        clientWidth && clientHeight
          ? [clientWidth, clientHeight]
          : rectWidth && rectHeight
            ? [rectWidth, rectHeight]
            : [0, 0];
    }
  return {
    cssWidth: cssWidth,
    cssHeight: cssHeight,
    offsetX: isFiniteNumber(viewportResult?.offsetX) ? viewportResult.offsetX : 0,
    offsetY: isFiniteNumber(viewportResult?.offsetY) ? viewportResult.offsetY : 0,
  };
}
async function captureCroppedElementScreenshot(webview, elementRect) {
  if (
    isFiniteNumber(elementRect.x) &&
    isFiniteNumber(elementRect.y) &&
    toPositiveFiniteOrZero(elementRect.width) > 0 &&
    toPositiveFiniteOrZero(elementRect.height) > 0 &&
    typeof webview.capturePage === "function"
  ) {
    var capturePage = webview.capturePage.bind(webview),
      timeoutId,
      capturePromise = (async () => {
        try {
          let {
              cssWidth: cssWidth,
              cssHeight: cssHeight,
              offsetX: offsetX,
              offsetY: offsetY,
            } = resolveWebviewCssViewport(
              webview,
              await execWebviewIsolatedJs(
                webview,
                'new Promise((resolve)=>{let done=false;const finish=()=>{if(done)return;done=true;const vv=window.visualViewport,s=vv&&typeof vv.scale==="number"&&vv.scale>0?vv.scale:1,de=document&&document.documentElement,rw=window.innerWidth||(de&&de.clientWidth)||0,rh=window.innerHeight||(de&&de.clientHeight)||0;resolve({viewportWidth:rw>0?rw/s:0,viewportHeight:rh>0?rh/s:0,offsetX:vv&&typeof vv.offsetLeft==="number"?vv.offsetLeft:0,offsetY:vv&&typeof vv.offsetTop==="number"?vv.offsetTop:0});};if(document&&document.visibilityState==="visible"&&typeof window.requestAnimationFrame==="function"){const t=window.setTimeout(finish,100);window.requestAnimationFrame(()=>window.requestAnimationFrame(()=>{window.clearTimeout(t);finish();}));}else finish();})'
              )
            ),
            [rawLeft, rawTop] = [elementRect.x - offsetX, elementRect.y - offsetY],
            [clampedLeft, clampedTop] = [Math.max(0, rawLeft), Math.max(0, rawTop)],
            clampedRight = Math.min(cssWidth || Infinity, rawLeft + elementRect.width),
            clampedBottom = Math.min(cssHeight || Infinity, rawTop + elementRect.height),
            [cropWidth, cropHeight] = [clampedRight - clampedLeft, clampedBottom - clampedTop];
          if (!(
            !isFiniteNumber(cropWidth) ||
            cropWidth <= 0 ||
            !isFiniteNumber(cropHeight) ||
            cropHeight <= 0
          )) {
            var capturedImage = await capturePage();
            if (capturedImage && capturedImage.isEmpty?.() !== true) {
              var src =
                typeof capturedImage.toDataURL === "function" ? capturedImage.toDataURL() : "";
              if (!src && typeof capturedImage.toPNG === "function") {
                let pngBytes = capturedImage.toPNG();
                if (pngBytes.length > 0) {
                  capturedImage = "";
                  for (let V = 0; V < pngBytes.length; V += 1)
                    capturedImage += String.fromCharCode(pngBytes[V]);
                  src = `data:image/png;base64,${btoa(capturedImage)}`;
                }
              }
              if (isImageDataUrl(src)) {
                var promise = await new Promise((resolve) => {
                    var image = new Image();
                    image.onload = () => {
                      resolve(image);
                    };
                    image.onerror = () => {
                      resolve(null);
                    };
                    image.src = src;
                  }),
                  imageWidth = promise ? promise.naturalWidth || promise.width : 0,
                  imageHeight = promise ? promise.naturalHeight || promise.height : 0;
                if (!(!promise || imageWidth <= 0 || imageHeight <= 0)) {
                  var dpr =
                      (typeof window !== "undefined" &&
                        toPositiveFiniteOrZero(window.devicePixelRatio)) ||
                      1,
                    effectiveScale = isWcvProxyWebview(webview)
                      ? dpr / getWindowZoomLevel(webview.ownerDocument?.defaultView)
                      : dpr,
                    [viewportWidth, viewportHeight] = [
                      cssWidth || imageWidth / effectiveScale,
                      cssHeight || imageHeight / effectiveScale,
                    ];
                  if (!(viewportWidth <= 0 || viewportHeight <= 0)) {
                    var [scaleX, scaleY] = [
                      imageWidth / viewportWidth,
                      imageHeight / viewportHeight,
                    ];
                    if (!(
                      clampedRight * scaleX <= 0 ||
                      clampedBottom * scaleY <= 0 ||
                      clampedLeft * scaleX >= imageWidth ||
                      clampedTop * scaleY >= imageHeight
                    )) {
                      var srcX = Math.max(
                          0,
                          Math.min(imageWidth - 1, Math.round(clampedLeft * scaleX))
                        ),
                        srcY = Math.max(
                          0,
                          Math.min(imageHeight - 1, Math.round(clampedTop * scaleY))
                        ),
                        srcWidth =
                          Math.max(
                            srcX + 1,
                            Math.min(imageWidth, Math.round(clampedRight * scaleX))
                          ) - srcX,
                        srcHeight =
                          Math.max(
                            srcY + 1,
                            Math.min(imageHeight, Math.round(clampedBottom * scaleY))
                          ) - srcY,
                        downscaleRatio = Math.min(1, 384 / Math.max(srcWidth, srcHeight)),
                        element = document.createElement("canvas");
                      element.width = Math.max(1, Math.round(srcWidth * downscaleRatio));
                      element.height = Math.max(1, Math.round(srcHeight * downscaleRatio));
                      var context = element.getContext("2d");
                      if (context) {
                        context.drawImage(
                          promise,
                          srcX,
                          srcY,
                          srcWidth,
                          srcHeight,
                          0,
                          0,
                          element.width,
                          element.height
                        );
                        var { dataUrl: dataUrl } = await compressImageDataUrl(
                          element.toDataURL("image/png"),
                          "image/png",
                          65536,
                          384
                        );
                        return isImageDataUrl(dataUrl) ? dataUrl : undefined;
                      }
                    }
                  }
                }
              }
            }
          }
        } catch {}
      })();
    try {
      return await Promise.race([
        capturePromise,
        new Promise((resolve) => {
          timeoutId = setTimeout(() => {
            resolve(undefined);
          }, 1500);
        }),
      ]);
    } finally {
      undefined;
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
      }
    }
  }
}
export function useWebviewSelectionAndInspect({
  webview: webview,
  onChord: onChord,
  onOpenNewTab: onOpenNewTab,
  commentAnchors: commentAnchors,
  anchorsPageUrl: anchorsPageUrl,
  onForceContextMenu: onForceContextMenu,
  canInspect: canInspect,
  enableElementScreenshot: enableElementScreenshot,
  onElementPicked: onElementPicked,
  onActivateDraft: onActivateDraft,
  enableFindChord = false,
}) {
  var [selection, setSelection] = React.useState(null),
    ref = React.useRef(null),
    getLatestSelection = React.useCallback(() => ref.current, []),
    ref2 = React.useRef(false),
    isUnreachableFrameFocused = React.useCallback(() => ref2.current, []),
    [pendingChord, setPendingChord] = React.useState(null),
    ref3 = React.useRef(false),
    [anchorRects, setAnchorRects] = React.useState({}),
    [isInspectMode, setIsInspectMode] = React.useState(false),
    [anchorSyncVersion, setAnchorSyncVersion] = React.useState(0),
    ref4 = React.useRef(0),
    ref5 = React.useRef(0),
    ref6 = React.useRef(null),
    rectsRef = React.useRef(null),
    jsonStableMemo = useJsonStableMemo(commentAnchors ?? EMPTY_COMMENT_ANCHORS),
    latestRef4 = useLatestRef4(webview),
    latestRef42 = useLatestRef4(onChord),
    latestRef43 = useLatestRef4(onOpenNewTab),
    latestRef44 = useLatestRef4(onForceContextMenu),
    latestRef45 = useLatestRef4(onElementPicked),
    latestRef46 = useLatestRef4(onActivateDraft),
    latestRef47 = useLatestRef4(jsonStableMemo),
    latestRef48 = useLatestRef4(anchorsPageUrl),
    currentRef = useLatestRef4(isInspectMode),
    latestRef49 = useLatestRef4(canInspect !== false),
    enableElementScreenshotRef = useLatestRef4(!!enableElementScreenshot),
    ref7 = React.useRef(false),
    cancelPendingScreenshot = React.useCallback(() => {
      var wasPending = ref6.current !== null;
      ref5.current += 1;
      ref6.current = null;
      rectsRef.current = null;
      return wasPending;
    }, []),
    syncInspectModeToWebview = React.useCallback(
      (targetWebview, enabled, requestId) => {
        execWebviewIsolatedJs(
          targetWebview,
          `window.agyBrowserSetInspectMode ? Boolean(window.agyBrowserSetInspectMode(${enabled ? "true" : "false"})) : false`
        ).then((result) => {
          if (!(
            !enabled ||
            (result.ok && result.value === true) ||
            ref4.current !== requestId ||
            !currentRef.current
          )) {
            cancelPendingScreenshot();
            currentRef.current = false;
            setIsInspectMode(false);
          }
        });
      },
      [currentRef, cancelPendingScreenshot]
    ),
    abortPendingCapture = React.useCallback(
      (exitIfPending = false) => {
        var wasPending = cancelPendingScreenshot();
        if (exitIfPending && wasPending) {
          exitIfPending = ++ref4.current;
          currentRef.current = false;
          setIsInspectMode(false);
          if (webview) {
            syncInspectModeToWebview(webview, false, exitIfPending);
          }
        }
      },
      [syncInspectModeToWebview, currentRef, cancelPendingScreenshot, webview]
    ),
    selectionToken = React.useMemo(() => {
      if (webview) {
        var token = webviewSelectionTokens.get(webview);
        if (!token) {
          token = `__AGY_BROWSER_SELECTION__${typeof crypto !== "undefined" && typeof crypto.randomUUID === "function" ? crypto.randomUUID() : `${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`}:`;
          webviewSelectionTokens.set(webview, token);
        }
      } else token = "__AGY_BROWSER_SELECTION__";
      return token;
    }, [webview]),
    highlightName = React.useMemo(() => {
      if (webview) {
        var cachedName = webviewHighlightNames.get(webview);
        if (!cachedName) {
          if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
            cachedName = new Uint8Array(8);
            crypto.getRandomValues(cachedName);
            let hex = "";
            for (ra of cachedName) hex += ra.toString(16).padStart(2, "0");
            cachedName = `c-${hex}`;
          } else
            cachedName =
              `c-${Math.random().toString(16).slice(2, 10)}${Math.random().toString(16).slice(2, 10)}`
                .padEnd(18, "0")
                .slice(0, 18);
          webviewHighlightNames.set(webview, cachedName);
        }
        var ra = cachedName;
      } else ra = "c-comment";
      return ra;
    }, [webview]),
    isProxyWebview = isWcvProxyWebview(webview),
    watcherScript = React.useMemo(
      () =>
        buildSelectionWatcherScript(selectionToken, isProxyWebview, highlightName, enableFindChord),
      [selectionToken, isProxyWebview, highlightName, enableFindChord]
    ),
    syncCommentAnchors = React.useCallback((targetWebview, anchors) => {
      if (anchors.length !== 0 || weakSet8.has(targetWebview)) {
        if (anchors.length > 0) weakSet8.add(targetWebview);
        else weakSet8.delete(targetWebview);
        ref7.current = true;
        tryExecWebviewIsolatedJs(
          targetWebview,
          `window.agyBrowserSetCommentAnchors && window.agyBrowserSetCommentAnchors(${JSON.stringify(anchors)});`
        );
      }
    }, []),
    exitInspectMode = React.useCallback(() => {
      abortPendingCapture();
      if (currentRef.current) {
        var requestId = ++ref4.current;
        currentRef.current = false;
        setIsInspectMode(false);
        if (webview) {
          syncInspectModeToWebview(webview, false, requestId);
        }
      }
    }, [syncInspectModeToWebview, abortPendingCapture, currentRef, webview]),
    handleElementPicked = React.useCallback(
      (targetWebview, selectionMsg, current) => {
        var elementPayload = {
            isElementSelection: true,
            text: selectionMsg.text,
            beforeText: selectionMsg.beforeText,
            afterText: selectionMsg.afterText,
            rects: selectionMsg.rects,
            ...(selectionMsg.locator !== undefined
              ? {
                  locator: selectionMsg.locator,
                }
              : {}),
          },
          finishElementPick = (pickedElement) => {
            ref4.current += 1;
            currentRef.current = false;
            setIsInspectMode(false);
            latestRef45.current?.(pickedElement);
            var normalizedLocator = pickedElement.locator?.trim() || undefined;
            if (
              latestRef47.current.some(
                (item) =>
                  item.id === "__agy_draft_comment__" &&
                  (!!item.isElementSelection || !!item.locator) &&
                  item.locator === normalizedLocator &&
                  item.text === pickedElement.text &&
                  (item.beforeText ?? "") === pickedElement.beforeText &&
                  (item.afterText ?? "") === pickedElement.afterText
              )
            ) {
              setAnchorSyncVersion((prev) => prev + 1);
            }
          };
        ref.current = null;
        ref3.current = false;
        setPendingChord(null);
        setSelection(null);
        if (
          enableElementScreenshotRef.current &&
          !selectionMsg.sensitive &&
          selectionMsg.rects.length > 0 &&
          typeof targetWebview.capturePage === "function"
        ) {
          ref6.current = current;
          rectsRef.current = selectionMsg.rects;
          captureCroppedElementScreenshot(targetWebview, selectionMsg.rects[0]).then(
            (croppedImageDataUrl) => {
              if (current === ref5.current) {
                var rects = rectsRef.current ?? elementPayload.rects;
                ref6.current = null;
                rectsRef.current = null;
                if (latestRef4.current === targetWebview && latestRef49.current) {
                  finishElementPick({
                    ...elementPayload,
                    rects: rects,
                    ...(croppedImageDataUrl !== undefined
                      ? {
                          croppedImageDataUrl: croppedImageDataUrl,
                        }
                      : {}),
                  });
                }
              }
            }
          );
        } else {
          finishElementPick(elementPayload);
        }
      },
      [latestRef49, latestRef47, enableElementScreenshotRef, currentRef, latestRef45, latestRef4]
    );
  React.useEffect(() => {
    if (webview) {
      var disposed = false,
        injectSeq = 0,
        resetSeq = 0,
        isInjecting = false,
        installSelectionWatcher = () => {
          isInjecting = true;
          var currentInjectSeq = ++injectSeq,
            inspectRequestId = currentRef.current && latestRef49.current ? ++ref4.current : 0;
          tryExecWebviewIsolatedJs(webview, watcherScript).then((result) => {
            if (!(disposed || currentInjectSeq !== injectSeq)) {
              if (result) {
                weakSet7.add(webview);
                result = isWebviewOnAnchorsPage(webview, latestRef48.current)
                  ? latestRef47.current
                  : EMPTY_COMMENT_ANCHORS;
                syncCommentAnchors(webview, result);
                if (currentRef.current && latestRef49.current) {
                  result =
                    inspectRequestId !== 0 && ref4.current === inspectRequestId
                      ? inspectRequestId
                      : ++ref4.current;
                  syncInspectModeToWebview(webview, true, result);
                }
              } else {
                isInjecting = false;
                if (
                  inspectRequestId !== 0 &&
                  ref4.current === inspectRequestId &&
                  currentRef.current
                ) {
                  abortPendingCapture();
                  currentRef.current = false;
                  setIsInspectMode(false);
                }
              }
            }
          });
        },
        handleConsoleMessage = (event) => {
          event = event.message;
          if (typeof event === "string") {
            var browserSelectionMessage = parseBrowserSelectionMessage(event, selectionToken);
            if (browserSelectionMessage)
              switch (browserSelectionMessage.kind) {
                case "selection":
                  ref2.current = false;
                  abortPendingCapture(!browserSelectionMessage.isElementSelection);
                  if (browserSelectionMessage.isElementSelection) {
                    if (!currentRef.current) break;
                    handleElementPicked(webview, browserSelectionMessage, ++ref5.current);
                    break;
                  }
                  var current = {
                    text: browserSelectionMessage.text,
                    beforeText: browserSelectionMessage.beforeText,
                    afterText: browserSelectionMessage.afterText,
                    rects: browserSelectionMessage.rects,
                  };
                  if (browserSelectionMessage.rawSelectionText !== undefined)
                    current.rawSelectionText = browserSelectionMessage.rawSelectionText;
                  ref.current = current;
                  ref3.current = true;
                  setSelection(current);
                  break;
                case "rects":
                  if (ref6.current !== null) rectsRef.current = browserSelectionMessage.rects;
                  ref.current = ref.current
                    ? {
                        ...ref.current,
                        rects: browserSelectionMessage.rects,
                      }
                    : null;
                  setSelection((prevSelection) =>
                    prevSelection
                      ? {
                          ...prevSelection,
                          rects: browserSelectionMessage.rects,
                        }
                      : prevSelection
                  );
                  break;
                case "clear":
                  ref2.current = !!browserSelectionMessage.unreachableFrame;
                  abortPendingCapture(true);
                  ref.current = null;
                  ref3.current = false;
                  setPendingChord(null);
                  setSelection(null);
                  break;
                case "chord":
                  if (browserSelectionMessage.chord !== "find" && ref3.current)
                    setPendingChord(browserSelectionMessage.chord);
                  else latestRef42.current?.(browserSelectionMessage.chord);
                  break;
                case "open-tab":
                  latestRef43.current?.(browserSelectionMessage.url);
                  break;
                case "force-context-menu":
                  if (typeof webview.executeJavaScriptInIsolatedWorld !== "function") break;
                  if ((current = ref.current))
                    latestRef44.current?.({
                      x: browserSelectionMessage.x,
                      y: browserSelectionMessage.y,
                      selectionText: current.text,
                    });
                  break;
                case "anchors":
                  event = new Set(latestRef47.current.map((item) => item.id));
                  let nextRects = {};
                  for (current of browserSelectionMessage.anchors) {
                    if (current.id !== "__proto__" && event.has(current.id))
                      nextRects[current.id] = current.rects;
                  }
                  if (ref7.current) {
                    ref7.current = false;
                    setAnchorRects(nextRects);
                  } else
                    setAnchorRects((prevRects) =>
                      areAnchorRectsEqual(prevRects, nextRects) ? prevRects : nextRects
                    );
                  break;
                case "inspect-exit":
                  ref4.current += 1;
                  abortPendingCapture();
                  currentRef.current = false;
                  setIsInspectMode(false);
                  break;
                case "activate-draft":
                  if (!currentRef.current) latestRef46.current?.();
                  break;
                default:
                  return browserSelectionMessage;
              }
          }
        },
        resetWebviewState = (shouldClearAnchors) => {
          injectSeq++;
          resetSeq += 1;
          isInjecting = false;
          weakSet7.delete(webview);
          if (shouldClearAnchors) {
            syncCommentAnchors(webview, EMPTY_COMMENT_ANCHORS);
            exitInspectMode();
          } else {
            weakSet8.delete(webview);
            ref4.current += 1;
            abortPendingCapture();
            currentRef.current = false;
            setIsInspectMode(false);
          }
          ref2.current = false;
          ref.current = null;
          ref3.current = false;
          setPendingChord(null);
          setSelection(null);
          setAnchorRects((prevRects) => (Object.keys(prevRects).length === 0 ? prevRects : {}));
        },
        handleDidNavigate = (event) => {
          if (event.isMainFrame !== false) {
            resetWebviewState(true);
            if (!(typeof webview.isLoading !== "function" || webview.isLoading())) {
              installSelectionWatcher();
            }
          }
        },
        handleDidFailLoad = (event) => {
          if (event.isMainFrame !== false) {
            var Ra = Reflect.get(event, "errorCode");
            exitInspectMode();
            if (Ra !== -3 && Ra !== -379) {
              if (!isWcvProxyWebview(webview)) {
                event = Reflect.get(event, "validatedURL");
                if (typeof event !== "string" || !event) {
                  resetWebviewState(true);
                  return;
                }
                Ra = "";
                try {
                  Ra = webview.getURL?.() || "";
                } catch {
                  resetWebviewState(true);
                  return;
                }
                if (!Ra || Ra === "about:blank" || Ra.startsWith("chrome-error://")) {
                  resetWebviewState(true);
                  return;
                }
                if (stripNonRouteHash(Ra) !== stripNonRouteHash(event)) return;
              }
              var expectedResetSeq = resetSeq;
              execWebviewIsolatedJs(
                webview,
                'Boolean(window.agyBrowserSelectionWatcherInstalled) && Boolean(window.location && !String(window.location.href || "").startsWith("chrome-error://"))'
              ).then((result) => {
                if (!(
                  disposed ||
                  expectedResetSeq !== resetSeq ||
                  (result.ok && result.value === true)
                )) {
                  resetWebviewState(false);
                }
              });
            }
          }
        },
        handleRenderProcessGone = () => {
          resetWebviewState(false);
        },
        handleDidStopLoading = () => {
          if (!(isInjecting || weakSet7.has(webview))) {
            installSelectionWatcher();
          }
        },
        handleDidNavigateInPage = (event) => {
          if (event.isMainFrame !== false) {
            ref.current = null;
            exitInspectMode();
            ref3.current = false;
            setPendingChord(null);
            setSelection(null);
          }
        };
      webview.addEventListener("dom-ready", installSelectionWatcher);
      webview.addEventListener("did-stop-loading", handleDidStopLoading);
      webview.addEventListener("console-message", handleConsoleMessage);
      webview.addEventListener("did-navigate", handleDidNavigate);
      webview.addEventListener("did-navigate-in-page", handleDidNavigateInPage);
      webview.addEventListener("did-fail-load", handleDidFailLoad);
      webview.addEventListener("render-process-gone", handleRenderProcessGone);
      installSelectionWatcher();
      return () => {
        disposed = true;
        weakSet7.delete(webview);
        webview.removeEventListener("dom-ready", installSelectionWatcher);
        webview.removeEventListener("did-stop-loading", handleDidStopLoading);
        webview.removeEventListener("console-message", handleConsoleMessage);
        webview.removeEventListener("did-navigate", handleDidNavigate);
        webview.removeEventListener("did-navigate-in-page", handleDidNavigateInPage);
        webview.removeEventListener("did-fail-load", handleDidFailLoad);
        webview.removeEventListener("render-process-gone", handleRenderProcessGone);
        syncCommentAnchors(webview, EMPTY_COMMENT_ANCHORS);
        ref2.current = false;
        ref.current = null;
        exitInspectMode();
        ref3.current = false;
        setPendingChord(null);
        setSelection(null);
        setAnchorRects((prevRects) => (Object.keys(prevRects).length === 0 ? prevRects : {}));
      };
    }
    ref2.current = false;
    ref.current = null;
    ref3.current = false;
  }, [
    webview,
    watcherScript,
    selectionToken,
    syncInspectModeToWebview,
    abortPendingCapture,
    handleElementPicked,
    syncCommentAnchors,
    exitInspectMode,
    latestRef48,
    latestRef49,
    latestRef47,
    currentRef,
    latestRef42,
    latestRef46,
    latestRef43,
    latestRef44,
  ]);
  React.useEffect(() => {
    if (canInspect === false) {
      exitInspectMode();
    }
  }, [canInspect, isInspectMode, exitInspectMode]);
  onChord = React.useCallback(() => {
    if (currentRef.current || (webview && latestRef49.current)) {
      abortPendingCapture();
      var current = !currentRef.current;
      if (current) {
        ref.current = null;
        ref3.current = false;
        setPendingChord(null);
        setSelection(null);
      }
      var requestId = ++ref4.current;
      currentRef.current = current;
      setIsInspectMode(current);
      if (webview) {
        syncInspectModeToWebview(webview, current, requestId);
      }
    }
  }, [syncInspectModeToWebview, abortPendingCapture, latestRef49, currentRef, webview]);
  React.useEffect(() => {
    if (isInspectMode) {
      var handleKeyDown = (event) => {
        if (
          event.key === "Escape" &&
          !event.defaultPrevented &&
          !event.isComposing &&
          event.key !== "Process" &&
          Reflect.get(event, "keyCode") !== 229
        ) {
          var targetElement = event.target instanceof Element ? event.target : null;
          if (!(
            (targetElement &&
              (targetElement.tagName === "INPUT" ||
                targetElement.tagName === "TEXTAREA" ||
                targetElement.tagName === "SELECT" ||
                (targetElement instanceof HTMLElement && targetElement.isContentEditable) ||
                targetElement.closest(
                  '[contenteditable="true"], [contenteditable=""], [contenteditable="plaintext-only"], [role="textbox"], [role="searchbox"], [role="combobox"][aria-expanded="true"], [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]'
                ) !== null)) ||
            Array.from(document.querySelectorAll('[data-browser-occluder="true"]')).some(
              (item) =>
                item.closest(
                  '[hidden], [data-state="closed"], [data-closed], [data-ending-style]'
                ) === null && item.parentElement?.closest('[aria-hidden="true"]') === null
            )
          )) {
            event.preventDefault();
            exitInspectMode();
          }
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        window.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [isInspectMode, exitInspectMode]);
  React.useEffect(() => {
    ref3.current = false;
    if (pendingChord) {
      setPendingChord(null);
      latestRef42.current?.(pendingChord);
    }
  }, [selection, pendingChord, latestRef42]);
  React.useEffect(() => {
    if (webview && weakSet7.has(webview)) {
      if (isWebviewOnAnchorsPage(webview, anchorsPageUrl)) {
        syncCommentAnchors(webview, jsonStableMemo);
      } else {
        syncCommentAnchors(webview, EMPTY_COMMENT_ANCHORS);
        setAnchorRects((prevRects) => (Object.keys(prevRects).length === 0 ? prevRects : {}));
      }
    }
  }, [webview, jsonStableMemo, anchorsPageUrl, syncCommentAnchors, anchorSyncVersion]);
  onOpenNewTab = React.useCallback(() => {
    abortPendingCapture(true);
    ref.current = null;
    ref3.current = false;
    setPendingChord(null);
    setSelection(null);
    if (webview) {
      tryExecWebviewIsolatedJs(
        webview,
        "window.agyBrowserClearSelection ? window.agyBrowserClearSelection() : (window.getSelection() && window.getSelection().removeAllRanges());"
      );
    }
  }, [abortPendingCapture, webview]);
  commentAnchors = React.useCallback(
    (anchorId) => {
      if (webview) {
        tryExecWebviewIsolatedJs(
          webview,
          `window.agyBrowserScrollToCommentAnchor && window.agyBrowserScrollToCommentAnchor(${JSON.stringify(anchorId)});`
        );
      }
    },
    [webview]
  );
  return {
    selection: selection,
    getLatestSelection: getLatestSelection,
    isUnreachableFrameFocused: isUnreachableFrameFocused,
    clearSelection: onOpenNewTab,
    anchorRects: anchorRects,
    scrollToCommentAnchor: commentAnchors,
    isInspectMode: isInspectMode,
    toggleInspectMode: onChord,
    exitInspectMode: exitInspectMode,
  };
}
export function useAdjustedCommentPositions(commentPositions, cardHeights) {
  return React.useMemo(() => {
    var map = new Map(),
      d = [...commentPositions].sort((posA, posB) => posA.cardTop - posB.cardTop),
      prevBottom = 0;
    for (let entry of d) {
      d = Math.max(entry.cardTop, prevBottom + 8);
      map.set(entry.commentId, d);
      prevBottom = cardHeights.get(entry.commentId) ?? 80;
      prevBottom = d + prevBottom;
    }
    return map;
  }, [commentPositions, cardHeights]);
}
export function collectElementTextNodes(containerRef) {
  var container = containerRef.current;
  if (!container)
    return {
      fullText: "",
      textNodes: [],
      nodeOffsets: [],
    };
  containerRef = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
    acceptNode: (node) =>
      isFindIgnoredNode(node, container) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
  });
  for (
    var textNode, fullText = "", textNodes = [], nodeOffsets = [];
    (textNode = containerRef.nextNode());
  ) {
    let textContent = textNode.textContent || "";
    nodeOffsets.push(fullText.length);
    textNodes.push(textNode);
    fullText += textContent;
  }
  return {
    fullText: fullText,
    textNodes: textNodes,
    nodeOffsets: nodeOffsets,
  };
}
export function createRangeFromTextOffsets(textNodes, startOffset, endOffset) {
  var range = document.createRange(),
    hasStarted = false,
    currentOffset = 0;
  for (let textNode of textNodes) {
    textNodes = textNode.textContent?.length || 0;
    let nodeEndOffset = currentOffset + textNodes;
    if (!hasStarted && startOffset >= currentOffset && startOffset < nodeEndOffset) {
      range.setStart(textNode, startOffset - currentOffset);
      hasStarted = true;
    }
    if (hasStarted && endOffset <= nodeEndOffset) {
      range.setEnd(textNode, endOffset - currentOffset);
      break;
    }
    currentOffset += textNodes;
  }
  return range;
}
export function createRangeFromNodeOffsets(textNodes, nodeOffsets, startIdx, endIdx) {
  var range = document.createRange(),
    nodeOffsetIndex = findNodeOffsetIndex(nodeOffsets, startIdx),
    startNode = textNodes[nodeOffsetIndex];
  range.setStart(startNode, Math.min(startIdx - nodeOffsets[nodeOffsetIndex], startNode.length));
  startIdx = findNodeOffsetIndex(nodeOffsets, endIdx - 1);
  textNodes = textNodes[startIdx];
  range.setEnd(textNodes, Math.min(endIdx - nodeOffsets[startIdx], textNodes.length));
  return range;
}
function findNodeOffsetIndex(nodeOffsets, targetOffset) {
  for (var low = 0, high = nodeOffsets.length - 1; low < high;) {
    let mid = (low + high + 1) >>> 1;
    if (nodeOffsets[mid] <= targetOffset) {
      low = mid;
    } else {
      high = mid - 1;
    }
  }
  return low;
}
export function getRangeOverlayRects(range, container) {
  range = range.getClientRects();
  var overlayRects = [],
    ignoredRects = [];
  container.querySelectorAll(".select-none").forEach((item) => {
    item = item.getBoundingClientRect();
    ignoredRects.push(item);
  });
  var boundingClientRect = container.getBoundingClientRect();
  for (let g = 0; g < range.length; g++) {
    let clientRect = range[g],
      isIgnored = false;
    for (let ignoredRect of ignoredRects)
      if (
        clientRect.left >= ignoredRect.left - 1 &&
        clientRect.right <= ignoredRect.right + 1 &&
        clientRect.top >= ignoredRect.top - 1 &&
        clientRect.bottom <= ignoredRect.bottom + 1
      ) {
        isIgnored = true;
        break;
      }
    if (!isIgnored) {
      overlayRects.push(
        new DOMRect(
          clientRect.left - boundingClientRect.left + container.scrollLeft,
          clientRect.top - boundingClientRect.top + container.scrollTop,
          clientRect.width,
          clientRect.height
        )
      );
    }
  }
  return dedupeAndPruneNestedRects(overlayRects);
}
function dedupeAndPruneNestedRects(rects) {
  var uniqueRects = [],
    set = new Set();
  for (let rect of rects) {
    rects = `${rect.left},${rect.top},${rect.width},${rect.height}`;
    if (!set.has(rects)) {
      set.add(rects);
      uniqueRects.push(rect);
    }
  }
  return uniqueRects.filter(
    (item, index) =>
      !uniqueRects.some(
        (item2, index2) =>
          index !== index2 &&
          item.left >= item2.left &&
          item.top >= item2.top &&
          item.left + item.width <= item2.left + item2.width &&
          item.top + item.height <= item2.top + item2.height
      )
  );
}
export function getRelativeScrollTop(element, container) {
  element = element.getBoundingClientRect();
  var boundingClientRect = container.getBoundingClientRect();
  return element.top - boundingClientRect.top + container.scrollTop;
}
function useWaitForTrue(condition) {
  var ref = React.useRef([]),
    flush = React.useCallback(() => {
      var waiters = ref.current;
      ref.current = [];
      for (let resolver of waiters) resolver();
    }, []);
  React.useEffect(() => {
    if (condition) {
      flush();
    }
  }, [condition, flush]);
  return {
    waitForNextTrue: React.useCallback(
      () =>
        condition
          ? Promise.resolve()
          : new Promise((resolve) => {
              ref.current.push(resolve);
            }),
      [condition]
    ),
    flush: flush,
  };
}
function buildAsrContextItems(context) {
  var asrDialogueHistoryItems = buildAsrDialogueHistoryItems(context.steps ?? []),
    text = takeLastCodePoints(context.preCursorText, 2e3),
    text2 = takeFirstCodePoints(context.postCursorText, 1e3);
  if (text.trim()) {
    asrDialogueHistoryItems.push({
      target: "current_text_box",
      text: text,
    });
  }
  if (text2.trim()) {
    asrDialogueHistoryItems.push({
      target: "cursor_content",
      text: text2,
    });
  }
  context = (context.openFileNames ?? []).filter((item) => item.trim());
  if (context.length > 0) {
    asrDialogueHistoryItems.push({
      target: "open_file_names",
      text: context.join("\n"),
    });
  }
  return asrDialogueHistoryItems;
}
function buildAsrDialogueHistoryItems(steps) {
  var items = [],
    userQueryCount = 0,
    totalCodePoints = 0;
  for (let h = steps.length - 1; h >= 0; h--) {
    a: {
      var text = undefined;
      var target = steps[h];
      text = target.step;
      switch (text.case) {
        case "userInput":
          target = "dialogue_history/user_query";
          text = takeFirstCodePoints(formatUserInputPreview(text.value).trim(), 500);
          break;
        case "plannerResponse":
          if (isPlannerResponseError(target)) {
            target = null;
            break a;
          }
          target = "dialogue_history/agent_response";
          text = formatAgentResponseForAsr(text.value.response);
          break;
        case "notifyUser":
          target = "dialogue_history/agent_response";
          text = formatAgentResponseForAsr(text.value.notificationContent);
          break;
        default:
          target = null;
          break a;
      }
      target = text
        ? {
            target: target,
            text: text,
          }
        : null;
    }
    if (!target) continue;
    text = Array.from(target.text).length;
    if (totalCodePoints + text > 6e3) break;
    totalCodePoints += text;
    items.push(target);
    if (target.target === "dialogue_history/user_query" && ++userQueryCount === 6) break;
  }
  return items.reverse();
}
function formatAgentResponseForAsr(response) {
  response = response
    .replace(CODE_FENCE_BLOCK_REGEX, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return takeLastCodePoints(response, 1500).trim();
}
function takeFirstCodePoints(text, maxCodePoints) {
  var codePoints = Array.from(text);
  return codePoints.length <= maxCodePoints ? text : codePoints.slice(0, maxCodePoints).join("");
}
function takeLastCodePoints(text, maxCodePoints) {
  var codePoints = Array.from(text);
  return codePoints.length <= maxCodePoints
    ? text
    : codePoints.slice(codePoints.length - maxCodePoints).join("");
}
function getPreferredLanguageCodes() {
  var a = navigator.languages,
    preferredCodes = [],
    set = new Set();
  for (let rawTag of a ?? []) {
    a = rawTag.trim();
    let normalizedTag = a.toLowerCase();
    if (BCP47_LANGUAGE_TAG_REGEX.test(a) && !set.has(normalizedTag)) {
      set.add(normalizedTag);
      preferredCodes.push(a);
    }
  }
  return preferredCodes;
}
function dropOldestPcmFrames(buffer, count) {
  for (let frame of buffer.kept.splice(0, count)) buffer.bytes -= frame.pcm.byteLength;
}
function hasSpeechInFrameRange(current2, current, lastFrameSeq) {
  return current2.kept.some(
    (item) => item.seq > current && item.seq <= lastFrameSeq && computePcmRms(item.pcm) >= 0.008
  );
}
function computePcmRms(pcm) {
  pcm = new Int16Array(pcm.buffer, pcm.byteOffset, pcm.byteLength >> 1);
  if (pcm.length === 0) return 0;
  var sumSquares = 0;
  for (let sample of pcm) sumSquares += (sample / 32768) ** 2;
  return Math.sqrt(sumSquares / pcm.length);
}
function computeReconnectBackoffMs(attempt) {
  var random = Math.random;
  return Math.round((attempt < 5 ? 500 * 2 ** attempt : 3e4) * (0.8 + 0.4 * random()));
}
function isTransientConnectCode(code) {
  return code === 14 || code === 2;
}
function coalescePcmFrames(frames) {
  var chunks = [],
    pendingPcm = [],
    pendingBytes = 0,
    lastFrameSeq = -1,
    flush = () => {
      if (pendingPcm.length !== 0) {
        var data = new Uint8Array(pendingBytes),
          offset = 0;
        for (let pcmBuffer of pendingPcm) {
          data.set(pcmBuffer, offset);
          offset += pcmBuffer.byteLength;
        }
        chunks.push({
          data: data,
          lastFrameSeq: lastFrameSeq,
        });
        pendingPcm = [];
        pendingBytes = 0;
      }
    };
  for (let { seq: seq, pcm: pcm } of frames) {
    if (pendingBytes + pcm.byteLength > 32e3) flush();
    pendingPcm.push(pcm);
    pendingBytes += pcm.byteLength;
    lastFrameSeq = seq;
  }
  flush();
  return chunks;
}
async function forEachWithConcurrency(items, callback) {
  let index = 0;
  await Promise.all(
    Array.from(
      {
        length: Math.min(4, items.length),
      },
      async () => {
        for (; index < items.length;) await callback(items[index++]);
      }
    )
  );
}
function isNoSpaceCjkChar(character) {
  if (CJK_SCRIPT_REGEX.test(character)) return true;
  character = character.codePointAt(0) ?? 0;
  return (
    (character >= 12289 && character <= 12351) ||
    !(
      character < 65281 ||
      character > 65376 ||
      (character >= 65296 && character <= 65305) ||
      (character >= 65313 && character <= 65338) ||
      (character >= 65345 && character <= 65370)
    ) ||
    (character >= 65377 && character <= 65439)
  );
}
function spaceBetweenText(beforeText, afterText) {
  beforeText = Array.from(beforeText).pop();
  afterText = Array.from(afterText)[0];
  return !beforeText || !afterText || /\s/u.test(beforeText) || /\s/u.test(afterText)
    ? ""
    : isNoSpaceCjkChar(beforeText) && isNoSpaceCjkChar(afterText)
      ? ""
      : " ";
}
function clearTimeoutRef(timeoutRef) {
  if (timeoutRef.current !== null) {
    window.clearTimeout(timeoutRef.current);
    timeoutRef.current = null;
  }
}
export function useAudioTranscriptionTransport() {
  var {
    streamAudioTranscription: streamAudioTranscription,
    sendAudioChunk: sendAudioChunk,
    endAudioSession: endAudioSession,
  } = useAgentServiceContext();
  return React.useMemo(
    () =>
      streamAudioTranscription && sendAudioChunk && endAudioSession
        ? {
            streamAudioTranscription: streamAudioTranscription,
            sendAudioChunk: sendAudioChunk,
            endAudioSession: endAudioSession,
          }
        : undefined,
    [streamAudioTranscription, sendAudioChunk, endAudioSession]
  );
}
export function useAudioTranscriptionSession({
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
  reworkEnabled = false,
  getAsrDialogueSteps: getAsrDialogueSteps,
  onReworkStreamEnded: onReworkStreamEnded,
}) {
  var [isStreaming, setIsStreaming] = React.useState(false),
    [sessionActive, setSessionActive2] = React.useState(false),
    sessionActiveRef = React.useRef(false),
    setSessionActive = React.useCallback((current) => {
      current = typeof current === "function" ? current(sessionActiveRef.current) : current;
      sessionActiveRef.current = current;
      setSessionActive2(current);
    }, []),
    [transcription, setTranscription2] = React.useState({
      text: "",
      isFinal: false,
    }),
    latestTranscriptRef = React.useRef({
      text: "",
      isFinal: false,
    }),
    setTranscription = React.useCallback((current) => {
      current = typeof current === "function" ? current(latestTranscriptRef.current) : current;
      latestTranscriptRef.current = current;
      setTranscription2(current);
    }, []),
    [error, setError] = React.useState(null),
    enabled2 = enabled ?? !!transport,
    accumulatedFinalTextRef = React.useRef(""),
    preCursorTextRef = React.useRef(""),
    liveBeforeTextRef = React.useRef(""),
    nodeKeyRef = React.useRef(null),
    isFinalizedRef = React.useRef(false),
    committedLengthRef = React.useRef(0),
    ref = React.useRef(null),
    ref2 = React.useRef(0),
    ref3 = React.useRef(null),
    ref4 = React.useRef(null),
    ref5 = React.useRef(null),
    ref6 = React.useRef(null),
    ref7 = React.useRef(null),
    ref8 = React.useRef(null),
    queuedEventsRef = React.useRef([]),
    ref9 = React.useRef(null),
    currentRef = React.useRef(null),
    tailRef = React.useRef(null),
    lastFinalSeqRef = React.useRef(-1),
    transportFailedRef = React.useRef(false),
    sessionIdRef = React.useRef(null),
    markStartedOnOpenRef = React.useRef(null),
    nextSeqRef = React.useRef(0),
    pendingChunksRef = React.useRef([]),
    inFlightSendsRef = React.useRef(new Set()),
    { waitForNextTrue: waitForNextTrue, flush: flush } = useWaitForTrue(!sessionActive),
    [isSubmittingAudio, setIsSubmittingAudio] = React.useState(false),
    isSubmittingAudioRef = React.useRef(false),
    [catchUpAttempt, setCatchUpAttempt] = React.useState(null),
    catchUpActiveRef = React.useRef(false),
    startCatchUpRef = React.useRef(() => {}),
    commitTranscriptSyncRef = React.useRef(() => {}),
    onFinalTranscriptRef = React.useRef(onFinalTranscript);
  React.useEffect(() => {
    onFinalTranscriptRef.current = onFinalTranscript;
  }, [onFinalTranscript]);
  var onTranscriptChangeCallbackRef = React.useRef(onTranscriptChange);
  React.useEffect(() => {
    onTranscriptChangeCallbackRef.current = onTranscriptChange;
  }, [onTranscriptChange]);
  var onStreamingStoppedRef = React.useRef(onStreamingStopped);
  React.useEffect(() => {
    onStreamingStoppedRef.current = onStreamingStopped;
  }, [onStreamingStopped]);
  var onErrorRef = React.useRef(onError);
  React.useEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);
  var getAsrDialogueStepsRef = React.useRef(getAsrDialogueSteps);
  React.useEffect(() => {
    getAsrDialogueStepsRef.current = getAsrDialogueSteps;
  }, [getAsrDialogueSteps]);
  var onReworkStreamEndedRef = React.useRef(onReworkStreamEnded);
  React.useEffect(() => {
    onReworkStreamEndedRef.current = onReworkStreamEnded;
  }, [onReworkStreamEnded]);
  var isStreamingRef = React.useRef(false),
    markStreamingStarted = React.useCallback(() => {
      isStreamingRef.current = true;
      setIsStreaming(true);
    }, []),
    markStreamingStopped = React.useCallback(() => {
      setIsStreaming(false);
      if (isStreamingRef.current) {
        isStreamingRef.current = false;
        onStreamingStoppedRef.current?.();
      }
    }, []),
    flushQueuedEvents = React.useCallback(() => {
      for (let event of queuedEventsRef.current.splice(0)) logEvent?.(event);
    }, [logEvent]),
    reportError = React.useCallback((errorMessage) => {
      setError(errorMessage);
      onErrorRef.current?.(errorMessage);
    }, []),
    clearFinalizeFallback = React.useCallback(() => {
      if (ref.current !== null) {
        window.clearTimeout(ref.current);
        ref.current = null;
      }
    }, []),
    db = React.useCallback(() => {
      setTranscription((prev) =>
        prev.text && !prev.isFinal
          ? {
              text: prev.text,
              isFinal: true,
            }
          : prev
      );
    }, [setTranscription]),
    releaseTransportStream = React.useCallback(() => {
      ref2.current++;
      ref3.current = null;
      ref4.current = null;
      ref5.current = null;
      clearTimeoutRef(ref6);
      clearTimeoutRef(ref7);
      clearTimeoutRef(ref8);
      if (currentRef.current) {
        currentRef.current.abort();
        currentRef.current = null;
      }
      sessionIdRef.current = null;
      markStartedOnOpenRef.current = null;
      pendingChunksRef.current = [];
      inFlightSendsRef.current.clear();
    }, []),
    abortTransport = React.useCallback(() => {
      releaseTransportStream();
      nextSeqRef.current = 0;
    }, [releaseTransportStream]),
    resetSession = React.useCallback(() => {
      abortTransport();
      ref9.current = null;
      queuedEventsRef.current = [];
      tailRef.current = null;
      lastFinalSeqRef.current = -1;
      transportFailedRef.current = false;
      catchUpActiveRef.current = false;
      startCatchUpRef.current = () => {};
      setCatchUpAttempt(null);
      clearFinalizeFallback();
      flush();
      accumulatedFinalTextRef.current = "";
      preCursorTextRef.current = "";
      liveBeforeTextRef.current = "";
      if (!reworkEnabled) {
        nodeKeyRef.current = null;
      }
      isFinalizedRef.current = false;
      committedLengthRef.current = 0;
      setSessionActive(false);
      markStreamingStopped();
      setTranscription({
        text: "",
        isFinal: false,
      });
    }, [
      abortTransport,
      clearFinalizeFallback,
      flush,
      markStreamingStopped,
      reworkEnabled,
      setSessionActive,
      setTranscription,
    ]),
    applyTranscriptionUpdate = React.useCallback(
      (current, lastFrameSeq, text) => {
        var transcript = reworkEnabled ? sanitizeAsrTranscript(current.text) : current.text;
        if (current.isFinal) {
          if (!reworkEnabled) {
            clearFinalizeFallback();
          }
          if (transcript && onFinalTranscriptRef.current) {
            onFinalTranscriptRef.current(transcript);
          }
          if (reworkEnabled && !text?.deferTailTrim) {
            current = lastFrameSeq ?? nextSeqRef.current - 1;
            if (isStreamingRef.current && !text?.forcedByEnd) {
              tailRef.current?.trimAfterPauseFinal(current);
            } else {
              tailRef.current?.trimThroughSeq(current);
            }
            lastFinalSeqRef.current = current;
          }
          if (continuous) {
            accumulatedFinalTextRef.current = "";
            setTranscription({
              text: "",
              isFinal: false,
            });
          } else {
            if (reworkEnabled) {
              accumulatedFinalTextRef.current +=
                spaceBetweenText(
                  accumulatedFinalTextRef.current || preCursorTextRef.current,
                  transcript
                ) + transcript;
            } else {
              text = transcript;
              if (!text.endsWith(" ")) {
                text += " ";
              }
              accumulatedFinalTextRef.current += text;
            }
            setTranscription({
              text: accumulatedFinalTextRef.current,
              isFinal: true,
            });
            onTranscriptChangeCallbackRef.current?.(accumulatedFinalTextRef.current, true);
          }
        } else {
          text =
            accumulatedFinalTextRef.current +
            (reworkEnabled
              ? spaceBetweenText(
                  accumulatedFinalTextRef.current || preCursorTextRef.current,
                  transcript
                ) + transcript
              : transcript);
          setTranscription({
            text: text,
            isFinal: false,
          });
          onTranscriptChangeCallbackRef.current?.(text, false);
        }
      },
      [continuous, reworkEnabled, clearFinalizeFallback, setTranscription]
    ),
    accumulatedTextLength = React.useCallback(() => accumulatedFinalTextRef.current.length, []),
    armFinalizeFallback = React.useCallback(
      (onTimeout) => {
        var gen = ref2.current;
        clearFinalizeFallback();
        ref.current = window.setTimeout(() => {
          ref.current = null;
          if (ref2.current === gen) {
            onTimeout();
            setSessionActive(false);
            db();
          }
        }, 3e3);
      },
      [clearFinalizeFallback, db, setSessionActive]
    );
  enabled = React.useCallback(
    (options) => {
      setError(null);
      setTranscription({
        text: "",
        isFinal: false,
      });
      committedLengthRef.current = 0;
      preCursorTextRef.current = "";
      liveBeforeTextRef.current = "";
      ref2.current++;
      var current = new AbortController();
      currentRef.current = current;
      tailRef.current = reworkEnabled && options?.keepTail ? new AudioTailBuffer() : null;
      ref3.current = null;
      ref4.current = null;
      ref5.current = null;
      ref9.current = null;
      lastFinalSeqRef.current = -1;
      transportFailedRef.current = false;
      sessionIdRef.current = null;
      markStartedOnOpenRef.current = null;
      nextSeqRef.current = 0;
      pendingChunksRef.current = [];
      inFlightSendsRef.current.clear();
      return current;
    },
    [reworkEnabled, setTranscription]
  );
  var dispatchAudioChunk = React.useCallback(
      (sessionId, data, sequenceNumber, gen) => {
        if (transport && ref2.current === gen) {
          var sendPromise = transport
            .sendAudioChunk(
              create(SendAudioChunkRequestSchema, {
                sessionId: sessionId,
                data: data,
                sequenceNumber: sequenceNumber,
              })
            )
            .catch((error) => {
              if (ref2.current === gen) {
                console.error(`[AudioStreaming] Error sending chunk #${sequenceNumber}:`, error);
              }
            })
            .finally(() => {
              inFlightSendsRef.current.delete(sendPromise);
            });
          inFlightSendsRef.current.add(sendPromise);
        }
      },
      [transport]
    ),
    sendPcmChunk = React.useCallback(
      (data) => {
        if (ref9.current) ref9.current(data);
        else {
          var seq = nextSeqRef.current++,
            sessionId = sessionIdRef.current;
          tailRef.current?.append(seq, data);
          if (sessionId && transport) {
            dispatchAudioChunk(sessionId, data, seq, ref2.current);
          } else {
            if (!transportFailedRef.current) {
              pendingChunksRef.current.push({
                data: data,
                seq: seq,
              });
            }
          }
        }
      },
      [transport, dispatchAudioChunk]
    ),
    openTransportStream = React.useCallback(
      ({
        abortController: abortController,
        onStreamError: onStreamError,
        markStartedOnOpen = true,
      }) => {
        if (!transport) return Promise.reject(Error("Audio streaming transcription not available"));
        var gen = ++ref2.current;
        if (markStartedOnOpen) {
          setSessionActive(true);
          markStreamingStarted();
          logEvent?.({
            type: "audio_transcription_started",
            continuous: continuous,
          });
        }
        var startTime = Date.now(),
          { preCursorText: preCursorText, postCursorText: postCursorText } =
            getEditorTextAroundCursor(editorRef?.current, reworkEnabled);
        preCursorTextRef.current = preCursorText;
        var stream = transport.streamAudioTranscription(
            create(StartAudioTranscriptionRequestSchema, {
              mimeType: "audio/pcm;rate=16000",
              cascadeId: cascadeId ?? "",
              continuous: reworkEnabled ? true : continuous,
              ...(reworkEnabled
                ? {
                    languageCodes: getPreferredLanguageCodes(),
                    context: buildAsrContextItems({
                      steps: getAsrDialogueStepsRef.current?.(),
                      preCursorText: preCursorText,
                      postCursorText: postCursorText,
                    }),
                  }
                : {
                    preCursorText: preCursorText,
                    postCursorText: postCursorText,
                  }),
            }),
            {
              signal: abortController.signal,
            }
          ),
          tryActivateTailFallback = () => {
            if (!(
              tailRef.current &&
              isStreamingRef.current &&
              sessionIdRef.current &&
              ref2.current === gen
            ))
              return false;
            ref2.current++;
            transportFailedRef.current = true;
            sessionIdRef.current = null;
            markStartedOnOpenRef.current = null;
            currentRef.current = null;
            abortController.abort();
            return true;
          };
        markStartedOnOpen = new Promise((resolve, reject) => {
          (async () => {
            try {
              for await (let response of stream) {
                if (ref2.current !== gen) break;
                let message = response.message;
                if (message.case === "ready") {
                  resolve(message.value.sessionId);
                } else {
                  if (message.case === "transcription") {
                    applyTranscriptionUpdate(message.value);
                  } else {
                    if (message.case === "complete") {
                      logEvent?.({
                        type: "audio_transcription_complete",
                        continuous: continuous,
                        durationMs: Date.now() - startTime,
                        textLength: accumulatedTextLength(),
                      });
                    } else {
                      console.warn("[AudioStreaming] Unknown response case:", message.case);
                    }
                  }
                }
              }
              reject(Error("Stream closed before session was ready"));
              if (ref2.current === gen) {
                clearFinalizeFallback();
                if (!tryActivateTailFallback()) {
                  if (reworkEnabled && onReworkStreamEndedRef.current) {
                    if (sessionIdRef.current) {
                      onReworkStreamEndedRef.current();
                    }
                  } else {
                    onStreamError();
                    sessionIdRef.current = null;
                    markStartedOnOpenRef.current = null;
                    markStreamingStopped();
                    setSessionActive(false);
                    db();
                  }
                }
              }
            } catch (error) {
              let normalizedError =
                error instanceof Error ? error : Error(formatErrorMessage(error));
              if (!(
                ref2.current !== gen ||
                abortController.signal.aborted ||
                (error instanceof Error && error.name === "AbortError")
              )) {
                clearFinalizeFallback();
                console.error("[AudioStreaming] Stream error:", error);
                reportError(formatErrorMessage(error));
                logEvent?.({
                  type: "audio_transcription_error",
                  continuous: continuous,
                  durationMs: Date.now() - startTime,
                });
                if (!tryActivateTailFallback()) {
                  if (
                    reworkEnabled &&
                    onReworkStreamEndedRef.current &&
                    !continuous &&
                    sessionIdRef.current
                  ) {
                    onReworkStreamEndedRef.current();
                  } else {
                    setSessionActive(false);
                    setTranscription((prev) => ({
                      text: prev.text,
                      isFinal: true,
                    }));
                    onStreamError();
                    sessionIdRef.current = null;
                    markStartedOnOpenRef.current = null;
                    markStreamingStopped();
                  }
                }
              }
              reject(normalizedError);
            }
          })();
        });
        markStartedOnOpen.catch(() => {});
        return (markStartedOnOpenRef.current = markStartedOnOpen);
      },
      [
        transport,
        markStreamingStarted,
        markStreamingStopped,
        logEvent,
        continuous,
        reworkEnabled,
        editorRef,
        cascadeId,
        applyTranscriptionUpdate,
        accumulatedTextLength,
        clearFinalizeFallback,
        db,
        reportError,
        setSessionActive,
        setTranscription,
      ]
    ),
    completeTransportHandshake = React.useCallback(
      async (abortController, sessionIdPromise) => {
        let gen = ref2.current,
          current = await sessionIdPromise;
        if (ref2.current === gen && !abortController.signal.aborted) {
          sessionIdRef.current = current;
          logEvent?.({
            type: "audio_transcription_setup_complete",
            continuous: continuous,
          });
          var pendingChunks = pendingChunksRef.current.splice(0);
          for (let chunk of pendingChunks) dispatchAudioChunk(current, chunk.data, chunk.seq, gen);
        }
      },
      [logEvent, continuous, dispatchAudioChunk]
    ),
    startTransport = React.useCallback(
      async ({ abortController: abortController, onStreamError: onStreamError }) => {
        let sessionIdPromise = openTransportStream({
          abortController: abortController,
          onStreamError: onStreamError,
          markStartedOnOpen: true,
        });
        await completeTransportHandshake(abortController, sessionIdPromise);
      },
      [openTransportStream, completeTransportHandshake]
    ),
    hasActiveTransportSession = React.useCallback(
      (options) =>
        !!(
          (options?.readyOnly
            ? sessionIdRef.current || ref4.current
            : sessionIdRef.current || markStartedOnOpenRef.current) && transport
        ),
      [transport]
    ),
    finishTransportAfterFlush = React.useCallback(
      (flushPromise, onFallback, options) => {
        var current = currentRef.current,
          markStartedOnOpen = markStartedOnOpenRef.current,
          streamState = ref3.current,
          sessionId2 = sessionIdRef.current,
          rolloverStream = sessionId2 ? null : ref4.current;
        if (
          (sessionId2 || markStartedOnOpen || rolloverStream) &&
          (current || rolloverStream) &&
          transport
        ) {
          var gen = rolloverStream ? rolloverStream.gen : ref2.current;
          if (options?.settleOwnedByCaller) {
            clearFinalizeFallback();
            ref.current = window.setTimeout(() => {
              ref.current = null;
              if (ref2.current === gen) {
                onFallback?.();
              }
            }, 3e3);
          } else {
            armFinalizeFallback(() => {
              if (ref2.current === gen) {
                onFallback?.();
                abortTransport();
              }
            });
          }
          markStreamingStopped();
          (async () => {
            if (flushPromise)
              try {
                await flushPromise;
              } catch {}
            if (streamState?.readyFlush) {
              await streamState.readyFlush;
            }
            if (current && (sessionId2 || markStartedOnOpen) && ref2.current === gen) {
              var sessionId = sessionIdRef.current;
              if (!sessionId && markStartedOnOpen)
                try {
                  sessionId = await markStartedOnOpen;
                  await Promise.resolve();
                } catch {
                  return;
                }
              if (
                sessionId &&
                ref2.current === gen &&
                currentRef.current === current &&
                !current.signal.aborted &&
                (inFlightSendsRef.current.size > 0 &&
                  (await Promise.allSettled(Array.from(inFlightSendsRef.current))),
                ref2.current === gen && currentRef.current === current && !current.signal.aborted)
              ) {
                var nextSeq = streamState ? streamState.nextSeq : nextSeqRef.current;
                try {
                  await transport.endAudioSession(
                    create(EndAudioSessionRequestSchema, {
                      sessionId: sessionId,
                      lastSequenceNumber: nextSeq > 0 ? nextSeq - 1 : undefined,
                    })
                  );
                } catch (error) {
                  undefined;
                  if (ref2.current === gen) {
                    console.error("[AudioStreaming] Error ending session:", error);
                    reportError(formatErrorMessage(error));
                  }
                }
              }
            }
          })();
        }
      },
      [
        transport,
        clearFinalizeFallback,
        armFinalizeFallback,
        abortTransport,
        markStreamingStopped,
        reportError,
      ]
    ),
    startReworkedTransport = React.useCallback(
      ({ dictationSignal: dictationSignal, onAbortCapture: onAbortCapture }) => {
        function openStream() {
          var gen = ++ref2.current,
            streamState = {
              gen: gen,
              sessionId: "",
              nextSeq: 0,
              lastFrameSeq: -1,
              resentBytes: 0,
              readyFlush: null,
              unansweredSpeechFrames: 0,
            },
            current = new AbortController();
          currentRef.current = current;
          var { preCursorText: preCursorText, postCursorText: postCursorText } =
              getEditorTextAroundCursor(editorRef?.current, true),
            stream = activeTransport.streamAudioTranscription(
              create(StartAudioTranscriptionRequestSchema, {
                mimeType: "audio/pcm;rate=16000",
                cascadeId: cascadeId ?? "",
                continuous: true,
                languageCodes: getPreferredLanguageCodes(),
                context: buildAsrContextItems({
                  steps: getAsrDialogueStepsRef.current?.(),
                  preCursorText: preCursorText,
                  postCursorText: postCursorText,
                }),
              }),
              {
                signal: current.signal,
              }
            );
          ref6.current = window.setTimeout(() => {
            ref6.current = null;
            if (!(ref2.current !== gen || ref3.current || scheduleReconnect(gen, false))) {
              if (continuous) {
                reportError("Audio transcription session timed out waiting for ready");
                onAbortCapture();
                resetSession();
              } else {
                transportFailedRef.current = true;
                onReworkStreamEndedRef.current?.("timeout");
              }
            }
          }, 5e3);
          (async () => {
            try {
              for await (let response of stream) {
                if (ref2.current !== gen) break;
                let message = response.message;
                if (message.case === "ready") {
                  let readyFlush = handleStreamReady(streamState, message.value.sessionId);
                  streamState.readyFlush = readyFlush;
                } else if (message.case === "transcription") {
                  streamState.unansweredSpeechFrames = 0;
                  if (!(deferTailTrim || ref3.current !== streamState)) clearWatchdogTimeout();
                  if (!deferTailTrim) transportFailedRef.current = false;
                  if (attempt > 0) {
                    logEvent?.({
                      type: "audio_transcription_reconnect",
                      attempt: attempt,
                      outcome: "recovered",
                      resentSeconds: streamState.resentBytes / 32e3,
                    });
                    attempt = 0;
                  }
                  if (deferTailTrim && message.value.isFinal) receivedCatchUpFinal = true;
                  applyTranscriptionUpdate(message.value, streamState.lastFrameSeq, {
                    forcedByEnd: rolloverGen === gen,
                    deferTailTrim: deferTailTrim,
                  });
                } else if (message.case === "complete") {
                  if (rolloverGen === gen) {
                    rolloverGen = null;
                    ref4.current = null;
                    clearWatchdogTimeout();
                    if (!isStreamingRef.current) break;
                    if (
                      hasSpeechInFrameRange(
                        current2,
                        lastFinalSeqRef.current,
                        streamState.lastFrameSeq
                      )
                    ) {
                      if (!scheduleReconnect(gen, false)) {
                        onReworkStreamEndedRef.current?.("stream-ended");
                      }
                      return;
                    }
                    ref2.current++;
                    current.abort();
                    current2.trimThroughSeq(streamState.lastFrameSeq);
                    lastFinalSeqRef.current = Math.max(
                      lastFinalSeqRef.current,
                      streamState.lastFrameSeq
                    );
                    openStream();
                    return;
                  }
                  if (deferTailTrim) {
                    clearWatchdogTimeout();
                    if (
                      !receivedCatchUpFinal &&
                      hasSpeechInFrameRange(
                        current2,
                        lastFinalSeqRef.current,
                        streamState.lastFrameSeq
                      )
                    ) {
                      if (!scheduleReconnect(gen, false)) {
                        transportFailedRef.current = true;
                        onReworkStreamEndedRef.current?.("stream-ended");
                      }
                      return;
                    }
                    current2.trimThroughSeq(streamState.lastFrameSeq);
                    lastFinalSeqRef.current = Math.max(
                      lastFinalSeqRef.current,
                      streamState.lastFrameSeq
                    );
                    transportFailedRef.current = false;
                    logEvent?.({
                      type: "audio_transcription_complete",
                      continuous: continuous,
                      durationMs: Date.now() - startTime,
                      textLength: accumulatedTextLength(),
                    });
                    onReworkStreamEndedRef.current?.("stream-ended");
                    return;
                  }
                  logEvent?.({
                    type: "audio_transcription_complete",
                    continuous: continuous,
                    durationMs: Date.now() - startTime,
                    textLength: accumulatedTextLength(),
                  });
                } else console.warn("[AudioStreaming] Unknown response case:", message.case);
              }
              if (ref2.current === gen && !scheduleReconnect(gen, false)) {
                onReworkStreamEndedRef.current?.();
              }
            } catch (error) {
              undefined;
              if (!(
                ref2.current !== gen ||
                current.signal.aborted ||
                (error instanceof Error && error.name === "AbortError")
              )) {
                clearFinalizeFallback();
                console.error("[AudioStreaming] Stream error:", error);
                queuedEventsRef.current.push({
                  type: "audio_transcription_error",
                  continuous: continuous,
                  durationMs: Date.now() - startTime,
                });
                if (scheduleReconnect(gen, isTransientConnectCode(connectErrorFrom(error).code))) {
                  if (!hasReportedError) {
                    hasReportedError = true;
                    reportError(formatErrorMessage(error));
                  }
                } else {
                  flushQueuedEvents();
                  if (continuous) {
                    reportError(formatErrorMessage(error));
                    setSessionActive(false);
                    setTranscription((prev) => ({
                      text: prev.text,
                      isFinal: true,
                    }));
                    onAbortCapture();
                    ref3.current = null;
                    ref5.current = null;
                    sessionIdRef.current = null;
                    clearWatchdogTimeout();
                    markStreamingStopped();
                  } else {
                    transportFailedRef.current = true;
                    if (!hasReportedError) {
                      hasReportedError = true;
                      reportError(formatErrorMessage(error));
                    }
                    onReworkStreamEndedRef.current?.();
                  }
                }
              }
            }
          })();
        }
        if (transport) {
          var activeTransport = transport,
            current2 = tailRef.current ?? new AudioTailBuffer();
          tailRef.current = current2;
          pendingChunksRef.current = [];
          var attempt = 0,
            deferTailTrim = false,
            catchUpAttemptCount = 0,
            receivedCatchUpFinal = false,
            hasReportedError = false,
            rolloverGen = null,
            clearWatchdogTimeout = () => {
              clearTimeoutRef(ref6);
            },
            scheduleReconnect = (gen, isTransient) => {
              if (
                continuous ||
                (!isStreamingRef.current && !deferTailTrim) ||
                dictationSignal.aborted ||
                (deferTailTrim &&
                  (receivedCatchUpFinal ||
                    catchUpAttemptCount >= 5 ||
                    !current2.hasSpeech(lastFinalSeqRef.current)))
              )
                return false;
              if (ref2.current !== gen) return true;
              gen = ++ref2.current;
              rolloverGen = null;
              ref4.current = null;
              currentRef.current?.abort();
              currentRef.current = null;
              sessionIdRef.current = null;
              ref3.current = null;
              ref5.current = null;
              transportFailedRef.current = true;
              clearWatchdogTimeout();
              attempt++;
              queuedEventsRef.current.push({
                type: "audio_transcription_reconnect",
                attempt: attempt,
                outcome: "retrying",
              });
              var triggerReconnect = () => {
                  clearTimeoutRef(ref7);
                  clearTimeoutRef(ref8);
                  if (!(dictationSignal.aborted || (!isStreamingRef.current && !deferTailTrim))) {
                    openStream();
                  }
                },
                backoffAttempt = attempt - 1;
              if (deferTailTrim) {
                catchUpAttemptCount++;
                setCatchUpAttempt(catchUpAttemptCount);
                backoffAttempt = catchUpAttemptCount - 1;
              }
              ref7.current = window.setTimeout(
                triggerReconnect,
                computeReconnectBackoffMs(backoffAttempt)
              );
              clearTimeoutRef(ref8);
              if (!deferTailTrim && isTransient && attempt > 5) {
                probeConnectivity(gen, triggerReconnect);
              }
              return true;
            },
            probeConnectivity = (gen, onRecovered, shouldReconnect = false) => {
              ref8.current = window.setTimeout(() => {
                ref8.current = null;
                activeTransport.endAudioSession(create(EndAudioSessionRequestSchema, {})).then(
                  () => {
                    if (!dictationSignal.aborted && ref2.current === gen && shouldReconnect) {
                      onRecovered();
                    }
                  },
                  (probeError) => {
                    if (!(dictationSignal.aborted || ref2.current !== gen)) {
                      if (isTransientConnectCode(connectErrorFrom(probeError).code)) {
                        probeConnectivity(gen, onRecovered, true);
                      } else {
                        if (shouldReconnect) {
                          onRecovered();
                        }
                      }
                    }
                  }
                );
              }, 2e3);
            },
            handleRpcError = (gen, error, isRollover = false) => {
              if (ref2.current === gen && !dictationSignal.aborted) {
                var code = connectErrorFrom(error).code;
                if (code !== 1) {
                  if (isRollover) {
                    rolloverGen = null;
                    ref4.current = null;
                  }
                  if (!(scheduleReconnect(gen, isTransientConnectCode(code)) || continuous)) {
                    transportFailedRef.current = true;
                    if (!hasReportedError) {
                      hasReportedError = true;
                      reportError(formatErrorMessage(error));
                    }
                    onReworkStreamEndedRef.current?.("stream-ended");
                  }
                }
              }
            },
            sendStreamChunk = (current, data, lastFrameSeq) => {
              if (ref2.current !== current.gen) return Promise.resolve();
              current.lastFrameSeq = Math.max(current.lastFrameSeq, lastFrameSeq);
              var sequenceNumber = current.nextSeq++;
              return activeTransport
                .sendAudioChunk(
                  create(SendAudioChunkRequestSchema, {
                    sessionId: current.sessionId,
                    data: data,
                    sequenceNumber: sequenceNumber,
                  })
                )
                .catch((error) => {
                  if (ref2.current === current.gen) {
                    console.error(
                      `[AudioStreaming] Error sending chunk #${sequenceNumber}:`,
                      error
                    );
                    handleRpcError(current.gen, error);
                  }
                });
            },
            armSpeechWatchdog = (streamState) => {
              if (!continuous && ref6.current === null && streamState.unansweredSpeechFrames >= 3) {
                ref6.current = window.setTimeout(() => {
                  ref6.current = null;
                  scheduleReconnect(streamState.gen, false);
                }, 1e4);
              }
            },
            startRollover = (current) => {
              rolloverGen = current.gen;
              ref4.current = current;
              ref3.current = null;
              ref5.current = null;
              sessionIdRef.current = null;
              clearWatchdogTimeout();
              logEvent?.({
                type: "audio_transcription_reconnect",
                attempt: 0,
                outcome: "rollover",
              });
              activeTransport
                .endAudioSession(
                  create(EndAudioSessionRequestSchema, {
                    sessionId: current.sessionId,
                    lastSequenceNumber: current.nextSeq > 0 ? current.nextSeq - 1 : undefined,
                  })
                )
                .catch((error) => {
                  if (ref2.current === current.gen) {
                    console.error("[AudioStreaming] Error ending session:", error);
                    handleRpcError(current.gen, error, true);
                  }
                });
              ref6.current = window.setTimeout(() => {
                rolloverGen = ref6.current = null;
                ref4.current = null;
                if (!scheduleReconnect(current.gen, false)) {
                  onReworkStreamEndedRef.current?.("timeout");
                }
              }, 12e3);
            };
          ref9.current = (pcmData) => {
            var seq = nextSeqRef.current++,
              activeStream = ref5.current;
            if (!(continuous && activeStream)) {
              tailRef.current?.append(seq, pcmData);
            }
            if (activeStream) {
              sendStreamChunk(activeStream, pcmData, seq);
              if (!continuous && isStreamingRef.current && current2.byteLength >= 576e4) {
                startRollover(activeStream);
              } else {
                if (!continuous && computePcmRms(pcmData) >= 0.008) {
                  activeStream.unansweredSpeechFrames++;
                  armSpeechWatchdog(activeStream);
                }
              }
            }
          };
          setSessionActive(true);
          markStreamingStarted();
          var startTime = Date.now();
          logEvent?.({
            type: "audio_transcription_started",
            continuous: continuous,
          });
          var editorTextAroundCursor = getEditorTextAroundCursor(editorRef?.current, true);
          preCursorTextRef.current = editorTextAroundCursor.preCursorText;
          var handleStreamReady = async (current, sessionId) => {
            let gen = current.gen;
            clearWatchdogTimeout();
            current.sessionId = sessionId;
            sessionIdRef.current = sessionId;
            ref3.current = current;
            let tailFrames = current2.frames.slice(),
              snapshotSeq = nextSeqRef.current - 1,
              coalescedChunks = coalescePcmFrames(tailFrames);
            current.resentBytes = coalescedChunks.reduce(
              (acc, item) => acc + item.data.byteLength,
              0
            );
            current.unansweredSpeechFrames = tailFrames.filter(
              (item) => item.seq > lastFinalSeqRef.current && computePcmRms(item.pcm) >= 0.008
            ).length;
            flushQueuedEvents();
            await forEachWithConcurrency(
              coalescedChunks,
              ({ data: data, lastFrameSeq: lastFrameSeq }) =>
                sendStreamChunk(current, data, lastFrameSeq)
            );
            if (ref2.current === gen) {
              var newFrames = current2.frames.filter((frame) => frame.seq > snapshotSeq);
              current.unansweredSpeechFrames += newFrames.filter(
                (item) => computePcmRms(item.pcm) >= 0.008
              ).length;
              for (let { data: data, lastFrameSeq: lastFrameSeq } of coalescePcmFrames(newFrames))
                sendStreamChunk(current, data, lastFrameSeq);
              if (continuous) {
                current2.trimThroughSeq(Infinity);
              }
              ref5.current = current;
              logEvent?.({
                type: "audio_transcription_setup_complete",
                continuous: continuous,
              });
              if (deferTailTrim) {
                activeTransport
                  .endAudioSession(
                    create(EndAudioSessionRequestSchema, {
                      sessionId: current.sessionId,
                      lastSequenceNumber: current.nextSeq > 0 ? current.nextSeq - 1 : undefined,
                    })
                  )
                  .catch((error) => {
                    handleRpcError(gen, error);
                  });
                ref6.current = window.setTimeout(() => {
                  ref6.current = null;
                  if (!scheduleReconnect(gen, false)) {
                    transportFailedRef.current = true;
                    onReworkStreamEndedRef.current?.("timeout");
                  }
                }, 12e3);
              } else {
                if (isStreamingRef.current) {
                  armSpeechWatchdog(current);
                }
              }
            }
          };
          startCatchUpRef.current = () => {
            if (!(dictationSignal.aborted || deferTailTrim)) {
              deferTailTrim = true;
              catchUpAttemptCount = 1;
              receivedCatchUpFinal = false;
              setCatchUpAttempt(1);
              ref7.current = window.setTimeout(() => {
                clearTimeoutRef(ref7);
                if (!dictationSignal.aborted && deferTailTrim) {
                  openStream();
                }
              }, computeReconnectBackoffMs(0));
            }
          };
          openStream();
        }
      },
      [
        transport,
        continuous,
        markStreamingStarted,
        markStreamingStopped,
        logEvent,
        editorRef,
        flushQueuedEvents,
        cascadeId,
        reportError,
        resetSession,
        applyTranscriptionUpdate,
        accumulatedTextLength,
        clearFinalizeFallback,
        setSessionActive,
        setTranscription,
      ]
    ),
    commitTranscriptSync = React.useCallback(() => {
      var editor = editorRef?.current;
      if (enabled2 && editor) {
        var text = latestTranscriptRef.current.text;
        editor.update(
          () => {
            var remainingNode = commitFinalTranscriptChunk(
              text,
              text.length,
              nodeKeyRef,
              committedLengthRef,
              liveBeforeTextRef
            );
            if (remainingNode) {
              remainingNode.remove();
              nodeKeyRef.current = null;
            }
            committedLengthRef.current = text.length;
          },
          {
            discrete: true,
            tag: "audio-streaming-sync",
          }
        );
      }
    }, [enabled2, editorRef]);
  React.useEffect(() => {
    commitTranscriptSyncRef.current = commitTranscriptSync;
  }, [commitTranscriptSync]);
  var stopAndFinalizeWith = React.useCallback(
    async (stopCapture) => {
      if (isSubmittingAudioRef.current) await waitForNextTrue();
      else {
        if (isStreaming) {
          stopCapture();
        }
        isSubmittingAudioRef.current = true;
        setIsSubmittingAudio(true);
        try {
          await waitForNextTrue();
        } finally {
          undefined;
          isSubmittingAudioRef.current = false;
          setIsSubmittingAudio(false);
        }
      }
    },
    [isStreaming, waitForNextTrue]
  );
  useSyncTranscriptionToEditor({
    editorRef: editorRef,
    enabled: enabled2,
    reworkEnabled: reworkEnabled,
    transcription: transcription,
    sessionActive: sessionActive,
    nodeKeyRef: nodeKeyRef,
    isFinalizedRef: isFinalizedRef,
    accumulatedFinalTextRef: accumulatedFinalTextRef,
    committedLengthRef: committedLengthRef,
    liveBeforeTextRef: liveBeforeTextRef,
  });
  var isFinalizing = !isStreaming && sessionActive && (reworkEnabled || !transcription.isFinal);
  return {
    isStreaming: isStreaming,
    isStreamingRef: isStreamingRef,
    isFinalizing: isFinalizing,
    isSubmittingAudio: isSubmittingAudio,
    isSubmittingAudioRef: isSubmittingAudioRef,
    audioPhase: isSubmittingAudio
      ? "submitting"
      : isFinalizing
        ? "finalizing"
        : isStreaming
          ? "recording"
          : "idle",
    sessionActive: sessionActive,
    sessionActiveRef: sessionActiveRef,
    transcription: transcription,
    latestTranscriptRef: latestTranscriptRef,
    committedLengthRef: committedLengthRef,
    onTranscriptChangeCallbackRef: onTranscriptChangeCallbackRef,
    catchUpAttempt: catchUpAttempt,
    setCatchUpAttempt: setCatchUpAttempt,
    catchUpActiveRef: catchUpActiveRef,
    startCatchUpRef: startCatchUpRef,
    commitTranscriptSyncRef: commitTranscriptSyncRef,
    error: error,
    setError: setError,
    setSessionActive: setSessionActive,
    setTranscription: setTranscription,
    markStreamingStarted: markStreamingStarted,
    markStreamingStopped: markStreamingStopped,
    reportError: reportError,
    resetSession: resetSession,
    applyTranscriptionUpdate: applyTranscriptionUpdate,
    accumulatedTextLength: accumulatedTextLength,
    accumulatedFinalTextRef: accumulatedFinalTextRef,
    promotePartialToFinal: db,
    clearFinalizeFallback: clearFinalizeFallback,
    flushSessionWaiters: flush,
    armFinalizeFallback: armFinalizeFallback,
    stopAndFinalizeWith: stopAndFinalizeWith,
    abortTransport: abortTransport,
    releaseTransportStream: releaseTransportStream,
    beginTransportAttempt: enabled,
    startReworkedTransport: startReworkedTransport,
    queuedEventsRef: queuedEventsRef,
    flushQueuedEvents: flushQueuedEvents,
    tailRef: tailRef,
    lastFinalSeqRef: lastFinalSeqRef,
    transportFailedRef: transportFailedRef,
    sendPcmChunk: sendPcmChunk,
    openTransportStream: openTransportStream,
    completeTransportHandshake: completeTransportHandshake,
    startTransport: startTransport,
    hasActiveTransportSession: hasActiveTransportSession,
    finishTransportAfterFlush: finishTransportAfterFlush,
    commitTranscriptSync: commitTranscriptSync,
  };
}
export function useDictationTimeout(cascadeId, continuous, current, d = false) {
  var ref = React.useRef(current);
  React.useEffect(() => {
    ref.current = current;
  }, [current]);
  React.useEffect(() => {
    var timeoutId = null;
    if (cascadeId) {
      timeoutId = window.setTimeout(
        () => {
          ref.current();
        },
        d || continuous ? 18e5 : 21e4
      );
    }
    return () => {
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [cascadeId, continuous, d]);
}
function getEditorTextAroundCursor(current, reworkEnabled = false) {
  var preCursorText = "",
    postCursorText = "";
  if (reworkEnabled) {
    current?.getEditorState().read(() => {
      var selection = $getSelection();
      if ($isRangeSelection(selection) && selection.isCollapsed()) {
        selection = selection.anchor;
        var key = selection.key,
          offset = selection.offset,
          root = $getRoot(),
          afterCursor = false,
          appendText = (text) => {
            if (afterCursor) {
              postCursorText += text;
            } else {
              preCursorText += text;
            }
          },
          visitNode = (node) => {
            if ($isElementNode(node)) {
              var children = node.getChildren();
              let isRoot = node === root;
              node = node.getKey() === key;
              for (let u = 0; u < children.length; u++) {
                if (isRoot && u > 0) appendText("\n");
                if (node && u === offset) afterCursor = true;
                visitNode(children[u]);
              }
              if (node && offset >= children.length) {
                afterCursor = true;
              }
            } else {
              children = node.getTextContent();
              if (node.getKey() === key) {
                if ($isTextNode(node)) {
                  preCursorText += children.slice(0, offset);
                  postCursorText += children.slice(offset);
                } else if (offset > 0) preCursorText += children;
                else postCursorText += children;
                afterCursor = true;
              } else appendText(children);
            }
          };
        visitNode(root);
      } else preCursorText = $getRoot().getTextContent();
    });
    return {
      preCursorText: preCursorText,
      postCursorText: postCursorText,
    };
  }
  current?.getEditorState().read(() => {
    var selection = $getSelection();
    if ($isRangeSelection(selection) && selection.isCollapsed()) {
      selection = selection.anchor;
      let pointNode = getPointNode(selection),
        offset = selection.offset;
      selection = $getRoot();
      let afterCursor = false,
        visitNode = (node) => {
          if (node.getKey() === pointNode.getKey()) {
            node = node.getTextContent();
            preCursorText += node.slice(0, offset);
            postCursorText += node.slice(offset);
            afterCursor = true;
          } else if ($isElementNode(node)) for (let child of node.getChildren()) visitNode(child);
          else {
            node = node.getTextContent();
            if (afterCursor) postCursorText += node;
            else preCursorText += node;
          }
        };
      visitNode(selection);
    } else preCursorText = $getRoot().getTextContent();
  });
  return {
    preCursorText: preCursorText,
    postCursorText: postCursorText,
  };
}
function getTextBeforeSelectionAnchor() {
  var selection = $getSelection() ?? $getPreviousSelection();
  if (!$isRangeSelection(selection)) return $getRoot().getTextContent();
  selection = selection.anchor;
  var pointNode = getPointNode(selection);
  return $isTextNode(pointNode)
    ? selection.offset > 0
      ? pointNode.getTextContent().slice(0, selection.offset)
      : (pointNode.getPreviousSibling()?.getTextContent() ?? "")
    : $isElementNode(pointNode) && selection.offset > 0
      ? (getChildAtIndex(pointNode, selection.offset - 1)?.getTextContent() ?? "")
      : "";
}
function commitFinalTranscriptChunk(
  text,
  current,
  nodeKeyRef,
  committedLengthRef,
  liveBeforeTextRef
) {
  var existingNode = nodeKeyRef.current ? $getNodeByKey(nodeKeyRef.current) : null;
  if ((text = text.slice(committedLengthRef.current, current).replace(/^[ \t]+/, ""))) {
    liveBeforeTextRef = existingNode ? liveBeforeTextRef.current : getTextBeforeSelectionAnchor();
    liveBeforeTextRef = spaceBetweenText(liveBeforeTextRef, text) + text;
    text = $createTextNode(liveBeforeTextRef);
    if (existingNode) existingNode.replace(text);
    else $insertNodes([text]);
    text.select(liveBeforeTextRef.length, liveBeforeTextRef.length);
    existingNode = null;
    nodeKeyRef.current = null;
    committedLengthRef.current = current;
  }
  return existingNode;
}
function useSyncTranscriptionToEditor({
  editorRef: editorRef,
  enabled: enabled,
  reworkEnabled = false,
  transcription: transcription,
  sessionActive: sessionActive,
  nodeKeyRef: nodeKeyRef,
  isFinalizedRef: isFinalizedRef,
  accumulatedFinalTextRef: accumulatedFinalTextRef,
  committedLengthRef: committedLengthRef,
  liveBeforeTextRef: liveBeforeTextRef,
}) {
  React.useEffect(() => {
    if (enabled && editorRef?.current) {
      if (reworkEnabled) {
        editorRef.current.update(() => {
          var existingNode = nodeKeyRef.current ? $getNodeByKey(nodeKeyRef.current) : null;
          if (sessionActive || transcription.isFinal)
            existingNode = commitFinalTranscriptChunk(
              transcription.text,
              transcription.isFinal
                ? transcription.text.length
                : accumulatedFinalTextRef.current.length,
              nodeKeyRef,
              committedLengthRef,
              liveBeforeTextRef
            );
          var liveText = transcription.text
            .slice(committedLengthRef.current)
            .replace(/^[ \t]+/, "");
          if (liveText) {
            if (sessionActive) {
              if (!existingNode) {
                liveBeforeTextRef.current = getTextBeforeSelectionAnchor();
              }
              liveText = spaceBetweenText(liveBeforeTextRef.current, liveText) + liveText;
              if (existingNode && $isGhostTextNode(existingNode)) {
                existingNode.getWritable().__text = liveText;
              } else {
                liveText = new GhostTextNode(liveText);
                if (existingNode) {
                  existingNode.replace(liveText);
                } else {
                  $insertNodes([liveText]);
                }
                nodeKeyRef.current = liveText.getKey();
              }
            }
          } else {
            if (existingNode) {
              existingNode.remove();
              nodeKeyRef.current = null;
            }
          }
        });
      } else {
        if (!isFinalizedRef.current) {
          editorRef.current.update(() => {
            var existingNode = null;
            if (nodeKeyRef.current) {
              existingNode = $getNodeByKey(nodeKeyRef.current);
            }
            if (!transcription.text) {
              if (existingNode) {
                existingNode.remove();
                nodeKeyRef.current = null;
              }
            } else if (sessionActive || transcription.isFinal) {
              if (transcription.isFinal) {
                if (existingNode && $isTextNode(existingNode))
                  existingNode.setTextContent(transcription.text);
                else {
                  var newNode = $createTextNode(transcription.text);
                  newNode.setMode("normal");
                  if (existingNode) {
                    existingNode.replace(newNode);
                  } else {
                    $insertNodes([newNode]);
                  }
                  nodeKeyRef.current = newNode.getKey();
                }
                isFinalizedRef.current = true;
              } else if (existingNode && $isGhostTextNode(existingNode)) {
                newNode = transcription.text;
                existingNode.getWritable().__text = newNode;
              } else {
                newNode = new GhostTextNode(transcription.text);
                if (existingNode) existingNode.replace(newNode);
                else $insertNodes([newNode]);
                nodeKeyRef.current = newNode.getKey();
              }
              if (transcription.isFinal) {
                newNode = transcription.text.length;
                if (
                  (existingNode = existingNode || $getNodeByKey(nodeKeyRef.current)) &&
                  $isTextNode(existingNode)
                ) {
                  existingNode.select(newNode, newNode);
                }
              }
            }
          });
        }
      }
    }
  }, [
    transcription,
    enabled,
    reworkEnabled,
    editorRef,
    sessionActive,
    nodeKeyRef,
    isFinalizedRef,
    accumulatedFinalTextRef,
    committedLengthRef,
    liveBeforeTextRef,
  ]);
  React.useEffect(() => {
    var editor = editorRef?.current;
    if (editor && !transcription.isFinal && sessionActive) {
      var targetsLiveNode = (selection, isBackward) => {
          if (!selection) return false;
          if ($isNodeSelection(selection))
            return selection.getNodes().some((item) => item.getKey() === nodeKeyRef.current);
          if ($isRangeSelection(selection)) {
            if (selection.getNodes().some((item) => item.getKey() === nodeKeyRef.current))
              return true;
            if (selection.isCollapsed()) {
              var offset = selection.anchor;
              selection = getPointNode(offset);
              offset = offset.offset;
              if (selection.getKey() === nodeKeyRef.current) return true;
              if (isBackward && offset === 0)
                return selection.getPreviousSibling()?.getKey() === nodeKeyRef.current;
              if (!isBackward && offset === selection.getTextContentSize())
                return selection.getNextSibling()?.getKey() === nodeKeyRef.current;
            }
          }
          return false;
        },
        unregisterBackspace = editor.registerCommand(
          KEY_BACKSPACE_COMMAND,
          (event) => {
            var selection = $getSelection();
            return targetsLiveNode(selection, true) ? (event.preventDefault(), true) : false;
          },
          4
        ),
        unregisterDelete = editor.registerCommand(
          KEY_DELETE_COMMAND,
          (event) => {
            var selection = $getSelection();
            return targetsLiveNode(selection, false) ? (event.preventDefault(), true) : false;
          },
          4
        );
      return () => {
        unregisterBackspace();
        unregisterDelete();
      };
    }
  }, [editorRef, transcription.isFinal, sessionActive, nodeKeyRef]);
  var ref = React.useRef(false);
  React.useEffect(() => {
    var wasSessionActive = ref.current;
    ref.current = sessionActive;
    if (
      enabled &&
      wasSessionActive &&
      !sessionActive &&
      editorRef?.current &&
      ((wasSessionActive = editorRef.current),
      wasSessionActive.dispatchCommand(CLEAR_HISTORY_COMMAND, undefined),
      nodeKeyRef.current)
    ) {
      let nodeKey = nodeKeyRef.current;
      wasSessionActive.update(() => {
        var node = $getNodeByKey(nodeKey);
        if (node && $isTextNode(node)) {
          node.setMode("normal");
          node.setStyle("");
        }
      });
    }
  }, [enabled, sessionActive, editorRef, nodeKeyRef]);
}
function startOpusMediaRecorder(stream, signal, callbacks) {
  if (
    typeof MediaRecorder === "undefined" ||
    !MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
  )
    return null;
  try {
    var mediaRecorder = new MediaRecorder(stream, {
      mimeType: "audio/webm;codecs=opus",
      audioBitsPerSecond: 24e3,
    });
    mediaRecorder.start(1e3);
  } catch {
    return null;
  }
  var chunks = [],
    chunkIndex = 0,
    isUsable = true,
    isFinishing = false,
    reportedUnusable = false;
  mediaRecorder.ondataavailable = (event) => {
    if (isUsable && event.data.size > 0) {
      chunks.push(event.data);
      callbacks?.onChunk?.(
        event.data,
        chunkIndex++,
        mediaRecorder.mimeType || "audio/webm;codecs=opus"
      );
    }
  };
  mediaRecorder.onerror = () => {
    isUsable = false;
    if (!reportedUnusable) {
      reportedUnusable = true;
      callbacks?.onUnusable?.();
    }
  };
  var promise = new Promise((resolve) => {
    mediaRecorder.onstop = () => {
      if (!isFinishing) {
        isUsable = false;
        if (!(signal.aborted || reportedUnusable)) {
          reportedUnusable = true;
          callbacks?.onUnusable?.();
        }
      }
      resolve();
    };
  });
  signal.addEventListener(
    "abort",
    () => {
      isUsable = false;
      if (mediaRecorder.state !== "inactive") {
        mediaRecorder.stop();
      }
    },
    {
      once: true,
    }
  );
  return {
    finish: async () => {
      isFinishing = true;
      if (mediaRecorder.state !== "inactive") {
        mediaRecorder.stop();
      }
      await promise;
      return isUsable && chunks.length !== 0
        ? new Blob(chunks, {
            type: mediaRecorder.mimeType || "audio/webm;codecs=opus",
          })
        : null;
    },
  };
}
function writeAsciiToDataView(dataView, offset, text) {
  for (let d = 0; d < text.length; d++) dataView.setUint8(offset + d, text.charCodeAt(d));
}
function encodePcmChunksToWav(pcmChunks) {
  var dataByteLength = 0;
  for (var wavBytes of pcmChunks) dataByteLength += wavBytes.byteLength;
  wavBytes = new Uint8Array(44 + dataByteLength);
  var dataView = new DataView(wavBytes.buffer);
  writeAsciiToDataView(dataView, 0, "RIFF");
  dataView.setUint32(4, 36 + dataByteLength, true);
  writeAsciiToDataView(dataView, 8, "WAVEfmt ");
  dataView.setUint32(16, 16, true);
  dataView.setUint16(20, 1, true);
  dataView.setUint16(22, 1, true);
  dataView.setUint32(24, 16e3, true);
  dataView.setUint32(28, 32e3, true);
  dataView.setUint16(32, 2, true);
  dataView.setUint16(34, 16, true);
  writeAsciiToDataView(dataView, 36, "data");
  dataView.setUint32(40, dataByteLength, true);
  dataByteLength = 44;
  for (let chunk of pcmChunks) {
    wavBytes.set(chunk, dataByteLength);
    dataByteLength += chunk.byteLength;
  }
  return wavBytes;
}
async function buildAudioFallbackMedia(blobPromise, tail, current, durationMs, current2) {
  let audioBlob = await blobPromise;
  return tail.hasSpeech(current)
    ? audioBlob
      ? create(codeiumCommonPb.MediaSchema, {
          mediaId: current2 ?? undefined,
          mimeType: audioBlob.type,
          payload: {
            case: "inlineData",
            value: new Uint8Array(await audioBlob.arrayBuffer()),
          },
          durationSeconds: durationMs / 1e3,
        })
      : create(codeiumCommonPb.MediaSchema, {
          mediaId: current2 ?? undefined,
          mimeType: "audio/wav",
          payload: {
            case: "inlineData",
            value: encodePcmChunksToWav(tail.frames.map((frame) => frame.pcm)),
          },
          durationSeconds: tail.byteLength / 32e3,
        })
    : null;
}
function hasAtMostOneGrapheme(text) {
  if (graphemeSegmenter === null) return Array.from(text).length <= 1;
  text = graphemeSegmenter.segment(text)[Symbol.iterator]();
  return text.next().done === true || text.next().done === true;
}
function stripZeroWidthSpaces(text) {
  return text.split("\u200b").join("");
}
function cleanupZeroWidthSpaceNodes(nodeKeys, onlyEmpty) {
  var selection = $getSelection(),
    changed = false;
  for (let nodeKey of Array.from(nodeKeys)) {
    let node = $getNodeByKey(nodeKey);
    if (!$isTextNode(node) || !isSimpleText(node)) {
      nodeKeys.delete(nodeKey);
      continue;
    }
    var textContent = node.getTextContent();
    if (!textContent.includes("\u200b")) {
      nodeKeys.delete(nodeKey);
      continue;
    }
    let cleanedText = stripZeroWidthSpaces(textContent);
    if (onlyEmpty && cleanedText !== "") continue;
    nodeKeys.delete(nodeKey);
    changed = true;
    if (cleanedText === "") {
      node.remove();
      continue;
    }
    let anchorOffset =
      $isRangeSelection(selection) && selection.anchor.key === nodeKey
        ? stripZeroWidthSpaces(textContent.slice(0, Math.max(selection.anchor.offset, 0))).length
        : null;
    textContent =
      $isRangeSelection(selection) && selection.focus.key === nodeKey
        ? stripZeroWidthSpaces(textContent.slice(0, Math.max(selection.focus.offset, 0))).length
        : null;
    node.setTextContent(cleanedText);
    if ($isRangeSelection(selection)) {
      if (anchorOffset !== null) {
        selection.anchor.set(nodeKey, anchorOffset, "text");
      }
      if (textContent !== null) {
        selection.focus.set(nodeKey, textContent, "text");
      }
    }
  }
  return changed;
}
function handleAndroidImeBackspace(event, editor, zeroWidthSpaceNodeKeys) {
  if (event.inputType !== "deleteContentBackward") return false;
  var selection = $getSelection();
  if (!$isRangeSelection(selection) || selection.anchor.key !== selection.focus.key) return false;
  var pointNode = getPointNode(selection.anchor);
  if (
    !pointNode.canInsertTextAfter() ||
    (selection.anchor.offset === 0 && selection.focus.offset === pointNode.getTextContentSize()) ||
    (selection.isCollapsed() && $isDecoratorNode($getAdjacentNode(selection.anchor, true)))
  )
    return false;
  $setCompositionKey(null);
  var isSimpleTextNode = $isTextNode(pointNode) && isSimpleText(pointNode),
    domTextNode = isSimpleTextNode
      ? getDOMTextNode(getElementByKey(editor, pointNode.getKey()))
      : null,
    textContent = isSimpleTextNode ? pointNode.getTextContent() : "",
    visibleText = zeroWidthSpaceNodeKeys.has(pointNode.getKey())
      ? stripZeroWidthSpaces(textContent)
      : textContent,
    startOffset = Math.min(selection.anchor.offset, selection.focus.offset),
    endOffset = Math.max(selection.anchor.offset, selection.focus.offset),
    targetRange = event.getTargetRanges?.()[0] ?? null,
    hasValidTargetRange =
      domTextNode !== null &&
      targetRange !== null &&
      targetRange.startContainer === domTextNode &&
      targetRange.endContainer === domTextNode &&
      targetRange.startOffset < targetRange.endOffset &&
      targetRange.startOffset < textContent.length;
  if (!(
    domTextNode === null ||
    (startOffset === 0 && endOffset === textContent.length) ||
    (startOffset === endOffset && startOffset === 0) ||
    (targetRange !== null
      ? !hasValidTargetRange ||
        (targetRange.startOffset === 0 && targetRange.endOffset >= textContent.length)
      : startOffset === endOffset &&
        startOffset === textContent.length &&
        hasAtMostOneGrapheme(visibleText))
  ))
    return true;
  event.preventDefault();
  if (selection.isCollapsed() && hasValidTargetRange && targetRange !== null) {
    applyDOMRange(selection, targetRange);
  } else {
    if (
      selection.isCollapsed() &&
      isSimpleTextNode &&
      textContent.length > 0 &&
      selection.anchor.offset === textContent.length &&
      hasAtMostOneGrapheme(visibleText)
    ) {
      setTextNodeRange(selection, pointNode, 0, pointNode, textContent.length);
    }
  }
  editor.dispatchCommand(command9, true);
  cleanupZeroWidthSpaceNodes(zeroWidthSpaceNodeKeys, false);
  return true;
}
function parseFiniteNumberOrZero2(textFormat) {
  if (typeof textFormat === "number") return Number.isFinite(textFormat) ? textFormat : 0;
  if (typeof textFormat !== "string" || !LEXICAL_NUMBER_REGEX.test(textFormat)) return 0;
  textFormat = Number(textFormat);
  return Number.isFinite(textFormat) ? textFormat : 0;
}
function parseNonNegativeIndent(indent) {
  indent = parseFiniteNumberOrZero2(indent);
  return indent >= 0 && indent <= Infinity && Number.isInteger(indent) ? indent : 0;
}
function afterCloneFrom4(targetNode, sourceNode) {
  targetNode.__rel = sourceNode.__rel;
  targetNode.__target = sourceNode.__target;
  targetNode.__title = sourceNode.__title;
  targetNode.__url = sourceNode.__url;
}
function afterCloneFrom5(targetNode, sourceNode) {
  targetNode.__isUnlinked = sourceNode.__isUnlinked;
}
function updateLinkAnchorDOM(node, prevNode, element) {
  if (isHTMLElement(element) && element.tagName === "A") {
    if (!prevNode || prevNode.__url !== node.__url) {
      var url = node.__url;
      url =
        url.match(/^[a-z][a-z0-9+.-]*:/i) || url.match(/^[/#.]/)
          ? url
          : url.includes("@")
            ? `mailto:${url}`
            : PHONE_NUMBER_REGEX.test(url)
              ? `tel:${url}`
              : `https://${url}`;
      setAnchorHref(element, trySanitizeUrl(url));
    }
    if (!(prevNode && prevNode.__title === node.__title)) {
      if (node.__title) {
        element.title = node.__title;
      } else {
        element.removeAttribute("title");
      }
    }
    if (!(prevNode && prevNode.__target === node.__target)) {
      if (node.__target) {
        element.target = node.__target;
      } else {
        element.removeAttribute("target");
      }
    }
    if (!(prevNode && prevNode.__rel === node.__rel)) {
      if (node.__rel) {
        element.rel = node.__rel;
      } else {
        element.removeAttribute("rel");
      }
    }
  }
}
function $convertAnchorElement(element) {
  var node = null;
  if (isHTMLElement(element) && element.tagName === "A") {
    let textContent = element.textContent;
    if ((textContent !== null && textContent !== "") || element.children.length > 0)
      node = $createLinkNode(element.getAttribute("href") || "", {
        rel: element.getAttribute("rel"),
        target: element.getAttribute("target"),
        title: element.getAttribute("title"),
      });
  }
  return {
    node: node,
  };
}
function $createLinkNode(url = "", attributes) {
  return $applyNodeReplacement(new LinkNode(url, attributes));
}
function $createAutoLinkNode(url = "", attributes) {
  return $applyNodeReplacement(new AutoLinkNode(url, attributes));
}
function $isAutoLinkNode(node) {
  return node instanceof AutoLinkNode;
}
function findFirstAutoLinkMatch(text, matchers2) {
  for (let c = 0; c < matchers2.length; c++) {
    let match = matchers2[c](text);
    if (match) return match;
  }
  return null;
}
function startsWithSeparator(text, separatorRegex2) {
  return separatorRegex2.test(text[0]);
}
function isPreviousNodeValid(node, separatorRegex2) {
  node = node.getPreviousSibling();
  if ($isElementNode(node)) {
    node = getLastDescendant(node);
  }
  var isValid;
  if (!(isValid = node === null || $isLineBreakNode(node)) && (isValid = $isTextNode(node))) {
    node = node.getTextContent();
    isValid = separatorRegex2.test(node[node.length - 1]);
  }
  return isValid;
}
function isNextNodeValid(node, separatorRegex2) {
  node = node.getNextSibling();
  if ($isElementNode(node)) {
    node = $getFirstDescendant(node);
  }
  return (
    node === null ||
    $isLineBreakNode(node) ||
    ($isTextNode(node) && startsWithSeparator(node.getTextContent(), separatorRegex2))
  );
}
function isContentAroundIsValid(matchStart, matchEnd, separatorRegex2, text, nodes) {
  return (
    matchStart > 0
      ? separatorRegex2.test(text[matchStart - 1])
      : isPreviousNodeValid(nodes[0], separatorRegex2)
  )
    ? matchEnd < text.length
      ? separatorRegex2.test(text[matchEnd])
      : isNextNodeValid(nodes[nodes.length - 1], separatorRegex2)
    : false;
}
function extractMatchingNodes(nodes, startIndex, endIndex) {
  var leadingNodes = [],
    matchingNodes = [],
    trailingNodes = [],
    leadingLength = 0,
    offset = 0;
  for (nodes = [...nodes]; nodes.length > 0;) {
    let node = nodes[0],
      length = node.getTextContent().length,
      startOffset = offset;
    if (offset + length <= startIndex) {
      leadingNodes.push(node);
      leadingLength += length;
    } else {
      if (startOffset >= endIndex) {
        trailingNodes.push(node);
      } else {
        matchingNodes.push(node);
      }
    }
    offset += length;
    nodes.shift();
  }
  return [leadingLength, leadingNodes, matchingNodes, trailingNodes];
}
function createAutoLinkNode_(nodes, startIndex, endIndex, firstAutoLinkMatch) {
  var linkNode = $createAutoLinkNode(firstAutoLinkMatch.url, firstAutoLinkMatch.attributes);
  if (nodes.length === 1) {
    var node = nodes[0];
    if (startIndex === 0) {
      [linkTextNode, node] = node.splitText(endIndex);
    } else {
      [, linkTextNode, node] = node.splitText(startIndex, endIndex);
    }
    var textNode = $createTextNode(firstAutoLinkMatch.text);
    textNode.setFormat(linkTextNode.getFormat());
    textNode.setDetail(linkTextNode.getDetail());
    textNode.setStyle(linkTextNode.getStyle());
    linkNode.append(textNode);
    linkTextNode.replace(linkNode);
    return node;
  }
  if (nodes.length > 1) {
    firstAutoLinkMatch = nodes[0];
    var linkTextNode = firstAutoLinkMatch.getTextContent().length;
    if (startIndex === 0) {
      node = firstAutoLinkMatch;
    } else {
      [, node] = firstAutoLinkMatch.splitText(startIndex);
    }
    startIndex = [];
    for (firstAutoLinkMatch = 1; firstAutoLinkMatch < nodes.length; firstAutoLinkMatch++) {
      let currentNode = nodes[firstAutoLinkMatch],
        length = currentNode.getTextContent().length,
        nodeStart = linkTextNode,
        nodeEnd = linkTextNode + length;
      if (nodeStart < endIndex)
        if (nodeEnd <= endIndex) startIndex.push(currentNode);
        else {
          let [matchedNode, unmatchedNode] = currentNode.splitText(endIndex - nodeStart);
          startIndex.push(matchedNode);
          textNode = unmatchedNode;
        }
      linkTextNode += length;
    }
    nodes = (endIndex = $getSelection()) ? endIndex.getNodes().find($isTextNode) : undefined;
    linkTextNode = $createTextNode(node.getTextContent());
    linkTextNode.setFormat(node.getFormat());
    linkTextNode.setDetail(node.getDetail());
    linkTextNode.setStyle(node.getStyle());
    linkNode.append(linkTextNode, ...startIndex);
    if (nodes && nodes === node) {
      if ($isRangeSelection(endIndex)) {
        linkTextNode.select(endIndex.anchor.offset, endIndex.focus.offset);
      } else {
        if ($isNodeSelection(endIndex)) {
          linkTextNode.select(0, linkTextNode.getTextContent().length);
        }
      }
    }
    node.replace(linkNode);
    return textNode;
  }
}
function handleLinkCreation(nodes, matchers2, onChange, separatorRegex2) {
  for (var node of nodes) {
    var parentNode = node.getParent();
    if ($isAutoLinkNode(parentNode) && !parentNode.getIsUnlinked()) return;
  }
  var remainingNodes = [...nodes];
  node = nodes = remainingNodes.map((item) => item.getTextContent()).join("");
  for (
    var firstAutoLinkMatch, textOffset = 0;
    (firstAutoLinkMatch = findFirstAutoLinkMatch(node, matchers2)) && firstAutoLinkMatch !== null;
  ) {
    let index = firstAutoLinkMatch.index;
    parentNode = index + firstAutoLinkMatch.length;
    if (
      isContentAroundIsValid(
        textOffset + index,
        textOffset + parentNode,
        separatorRegex2,
        nodes,
        remainingNodes
      )
    ) {
      let [leadingLength, , matchingNodes, trailingNodes] = extractMatchingNodes(
          remainingNodes,
          textOffset + index,
          textOffset + parentNode
        ),
        hasAutoLinkParent = false;
      for (let matchedNode of matchingNodes) {
        let parent = matchedNode.getParent();
        if ($isAutoLinkNode(parent) && !parent.getIsUnlinked()) {
          hasAutoLinkParent = true;
          break;
        }
      }
      if (hasAutoLinkParent) {
        textOffset += parentNode;
        node = node.substring(parentNode);
        continue;
      }
      remainingNodes = (remainingNodes = createAutoLinkNode_(
        matchingNodes,
        textOffset + index - leadingLength,
        textOffset + parentNode - leadingLength,
        firstAutoLinkMatch
      ))
        ? [remainingNodes, ...trailingNodes]
        : trailingNodes;
      onChange(firstAutoLinkMatch.url, null);
      textOffset = 0;
    } else textOffset += parentNode;
    node = node.substring(parentNode);
  }
}
function handleLinkEdit(linkNode, matchers2, onChange, separatorRegex2) {
  var children = linkNode.getChildren(),
    length = children.length;
  for (let h = 0; h < length; h++) {
    let child = children[h];
    if (!$isTextNode(child) || !isSimpleText(child)) {
      replaceWithChildren(linkNode);
      onChange(null, linkNode.getURL());
      return;
    }
  }
  children = linkNode.getTextContent();
  matchers2 = findFirstAutoLinkMatch(children, matchers2);
  if (matchers2 === null || matchers2.text !== children) {
    replaceWithChildren(linkNode);
    onChange(null, linkNode.getURL());
  } else {
    if (
      isPreviousNodeValid(linkNode, separatorRegex2) &&
      isNextNodeValid(linkNode, separatorRegex2)
    ) {
      separatorRegex2 = linkNode.getURL();
      if (separatorRegex2 !== matchers2.url) {
        linkNode.setURL(matchers2.url);
        onChange(matchers2.url, separatorRegex2);
      }
      if (matchers2.attributes) {
        if (linkNode.getRel() !== matchers2.attributes.rel) {
          linkNode.setRel(matchers2.attributes.rel || null);
        }
        if (linkNode.getTarget() !== matchers2.attributes.target) {
          linkNode.setTarget(matchers2.attributes.target || null);
        }
        if (linkNode.getTitle() !== matchers2.attributes.title) {
          linkNode.setTitle(matchers2.attributes.title || null);
        }
      }
    } else {
      replaceWithChildren(linkNode);
      onChange(null, linkNode.getURL());
    }
  }
}
function handleNeighbors(textNode, matchers2, onChange, separatorRegex2) {
  var parent = textNode.getParent(),
    previousSibling = textNode.getPreviousSibling(),
    nextSibling = textNode.getNextSibling(),
    textContent = textNode.getTextContent();
  if (!$isAutoLinkNode(parent) || parent.getIsUnlinked()) {
    if (
      $isAutoLinkNode(previousSibling) &&
      !previousSibling.getIsUnlinked() &&
      previousSibling.is(textNode.getPreviousSibling()) &&
      textNode.getParent() === previousSibling.getParent()
    ) {
      if (!startsWithSeparator(textContent, separatorRegex2)) {
        replaceWithChildren(previousSibling);
        onChange(null, previousSibling.getURL());
        return;
      }
      if (
        previousSibling.getURL().startsWith("mailto:")
          ? /^\.[a-zA-Z]{2,}/.test(textContent)
          : /^\.[a-zA-Z0-9]{1,}/.test(textContent)
      ) {
        parent = previousSibling.getTextContent() + textContent;
        let firstAutoLinkMatch = findFirstAutoLinkMatch(parent, matchers2);
        if (firstAutoLinkMatch !== null && firstAutoLinkMatch.text === parent) {
          previousSibling.append(textNode);
          handleLinkEdit(previousSibling, matchers2, onChange, separatorRegex2);
          onChange(null, previousSibling.getURL());
        }
      }
    }
    if (
      $isAutoLinkNode(nextSibling) &&
      !nextSibling.getIsUnlinked() &&
      !separatorRegex2.test(textContent[textContent.length - 1]) &&
      nextSibling.is(textNode.getNextSibling()) &&
      textNode.getParent() === nextSibling.getParent()
    ) {
      replaceWithChildren(nextSibling);
      onChange(null, nextSibling.getURL());
    }
  }
}
function replaceWithChildren(node) {
  var children = node.getChildren(),
    c = children.length;
  for (--c; c >= 0; c--) node.insertAfter(children[c]);
  node.remove();
  children.map((item) => item.getLatest());
}
function getTextNodesToMatch(textNode) {
  var nodes = [textNode];
  for (
    textNode = textNode.getNextSibling();
    textNode !== null && $isTextNode(textNode) && isSimpleText(textNode);
  ) {
    nodes.push(textNode);
    if (/[\s]/.test(textNode.getTextContent())) break;
    textNode = textNode.getNextSibling();
  }
  return nodes;
}
function registerAutoLink(editor) {
  var {
      matchers: matchers2,
      changeHandlers: changeHandlers,
      excludeParents: excludeParents,
      separatorRegex: separatorRegex2 = AUTO_LINK_SEPARATOR_REGEX,
    } = {
      matchers: matchers,
      changeHandlers: [],
      excludeParents: [],
      separatorRegex: separatorRegex,
    },
    onChange = (url, prevUrl) => {
      for (let changeHandler of changeHandlers) changeHandler(url, prevUrl);
    };
  return mergeRegister(
    registerNodeTransform(editor, TextNode, (textNode) => {
      var parentOrThrow = getParentOrThrow(textNode),
        previousSibling = textNode.getPreviousSibling();
      if ($isAutoLinkNode(parentOrThrow)) {
        handleLinkEdit(parentOrThrow, matchers2, onChange, separatorRegex2);
      } else {
        if (!(
          parentOrThrow instanceof LinkNode || excludeParents.some((item) => item(parentOrThrow))
        )) {
          if (!(
            !isSimpleText(textNode) ||
            (!startsWithSeparator(textNode.getTextContent(), separatorRegex2) &&
              $isAutoLinkNode(previousSibling))
          )) {
            previousSibling = getTextNodesToMatch(textNode);
            handleLinkCreation(previousSibling, matchers2, onChange, separatorRegex2);
          }
          handleNeighbors(textNode, matchers2, onChange, separatorRegex2);
        }
      }
    }),
    editor.registerCommand(
      TOGGLE_LINK_COMMAND,
      (payload) => {
        var selection = $getSelection();
        if (payload !== null || !$isRangeSelection(selection)) return false;
        selection.extract().forEach((item) => {
          item = item.getParent();
          if ($isAutoLinkNode(item)) {
            item.setIsUnlinked(!item.getIsUnlinked());
            item.markDirty();
          }
        });
        return false;
      },
      1
    )
  );
}
export function withSlowTimeoutCallback(promise, onTimeout) {
  var timeoutId = setTimeout(() => {
    onTimeout();
  }, 7e3);
  return promise.finally(() => {
    clearTimeout(timeoutId);
  });
}
export function withPromiseTimeout(targetPromise, timeoutMs, timeoutMessage = "Request timed out") {
  var timeoutId,
    promise = new Promise((resolve, reject) => {
      timeoutId = setTimeout(() => {
        reject(Error(timeoutMessage));
      }, timeoutMs);
    });
  return Promise.race([targetPromise, promise]).finally(() => {
    clearTimeout(timeoutId);
  });
}
export function toAbortError(signal) {
  return signal?.reason instanceof Error
    ? signal.reason
    : new DOMException("Aborted", "AbortError");
}
export function raceWithAbortSignal(promise, signal) {
  return signal.aborted
    ? Promise.reject(toAbortError(signal))
    : new Promise((resolve, reject) => {
        var onAbort = () => {
          reject(toAbortError(signal));
        };
        signal.addEventListener("abort", onAbort, {
          once: true,
        });
        promise.then(
          (result) => {
            signal.removeEventListener("abort", onAbort);
            resolve(result);
          },
          (error) => {
            signal.removeEventListener("abort", onAbort);
            reject(error instanceof Error ? error : Error(String(error)));
          }
        );
      });
}
function getClipboardTextUnderLimit(event) {
  var text = event.clipboardData?.getData("text/plain");
  if (!text) {
    if ((event = event.clipboardData?.getData("text/html"))) {
      text = sanitizeHtmlToFragment(event).textContent ?? "";
    }
  }
  if (text && !(text.length > 2e3)) return text;
}
function getContextScopeItemUri(contextScopeItem) {
  if (
    (contextScopeItem.scopeItem.case === "link" ||
      contextScopeItem.scopeItem.case === "googleDrive") &&
    contextScopeItem.scopeItem.value.url
  )
    return contextScopeItem.scopeItem.value.url;
  if (contextScopeItem.scopeItem.case === "dynamicContext")
    return (
      contextScopeItem.scopeItem.value.uri ||
      contextScopeItem.scopeItem.value.itemValue ||
      contextScopeItem.scopeItem.value.itemLabel ||
      undefined
    );
}
function extractMentionScopeInfo(mentionNode) {
  var data = mentionNode.getData();
  if (data?.data)
    try {
      let scopeItem = fromJsonString(codeiumCommonPb.ContextScopeItemSchema, String(data.data)),
        rawUri = getContextScopeItemUri(scopeItem);
      if (scopeItem.scopeItem.case === "googleDrive" && rawUri)
        return {
          rawUri: rawUri,
          scopeCase: "googleDrive",
          hasScopeUri: true,
        };
      if (scopeItem.scopeItem.case === "link" && rawUri)
        return {
          rawUri: rawUri,
          scopeCase: "other",
          hasScopeUri: true,
        };
      if (scopeItem.scopeItem.case === "dynamicContext")
        return {
          rawUri: rawUri || mentionNode.getTextContent(),
          scopeCase: "dynamicContext",
          providerLabel: scopeItem.scopeItem.value.providerLabel || undefined,
          hasScopeUri: !!rawUri,
        };
    } catch (error) {}
  return {
    rawUri: mentionNode.getTextContent(),
    scopeCase: "other",
    hasScopeUri: false,
  };
}
function resolveEditableRangeSelection(options) {
  var selection = $getSelection(),
    hadNodeSelection = false;
  if ($isNodeSelection(selection)) {
    hadNodeSelection = true;
    let nodes = selection.getNodes();
    var firstNode = nodes[0];
    selection = firstNode?.getParent();
    firstNode = firstNode && $isElementNode(selection) ? getIndexWithinParent(firstNode) : -1;
    for (var node of nodes) node.remove();
    if ($isElementNode(selection) && selection.isAttached() && firstNode >= 0) {
      node = Math.min(firstNode, getChildrenSize(selection));
      selection = selection.select(node, node);
    } else {
      selection = $getSelection();
    }
  }
  return $isRangeSelection(selection)
    ? selection
    : hadNodeSelection || options?.selectRootEndIfMissing
      ? ((options = $getRoot()),
        options.isEmpty() && options.append($createParagraphNode()),
        options.selectEnd())
      : null;
}
function revertResolvingPillsToText(editor, resolvingPills) {
  var revertedPills = [];
  editor.update(
    () => {
      for (let pill of resolvingPills) {
        {
          var url = pill.url;
          var spaceKey = pill.spaceKey;
          let pillNode = $getNodeByKey(pill.key);
          if (
            pillNode instanceof replace &&
            pillNode.isAttached() &&
            pillNode.getData()?.resolving?.toString() === "true"
          ) {
            var occurrenceIndex = pillNode;
            var shouldSelectEnd = url,
              occurrenceCount = 0;
            for (let textNode of getAllTextNodes($getRoot())) {
              if (!textNode.isAttached() || !textNode.isBefore(occurrenceIndex)) continue;
              for (
                var textContent = textNode.getTextContent(), matchIndex = 0;
                (matchIndex = textContent.indexOf(shouldSelectEnd, matchIndex)) !== -1;
              ) {
                occurrenceCount++;
                matchIndex += shouldSelectEnd.length;
              }
            }
            occurrenceIndex = occurrenceCount;
            occurrenceCount = $getSelection();
            textContent = pillNode.getParent();
            shouldSelectEnd =
              $isRangeSelection(occurrenceCount) &&
              occurrenceCount.isCollapsed() &&
              occurrenceCount.anchor.type === "element" &&
              textContent !== null &&
              occurrenceCount.anchor.key === textContent.getKey() &&
              occurrenceCount.anchor.offset === getIndexWithinParent(pillNode) + 1;
            if (spaceKey) {
              matchIndex = $getNodeByKey(spaceKey);
              if ($isTextNode(matchIndex) && matchIndex.getTextContent() === " ") {
                if (
                  $isRangeSelection(occurrenceCount) &&
                  occurrenceCount.isCollapsed() &&
                  (occurrenceCount.anchor.key === spaceKey ||
                    (occurrenceCount.anchor.type === "element" &&
                      textContent !== null &&
                      occurrenceCount.anchor.key === textContent.getKey() &&
                      occurrenceCount.anchor.offset === getIndexWithinParent(matchIndex) + 1))
                ) {
                  shouldSelectEnd = true;
                }
                matchIndex.remove();
              }
            }
            spaceKey = $createTextNode(url);
            pillNode.replace(spaceKey);
            if (shouldSelectEnd) {
              spaceKey.selectEnd();
            }
            url = {
              url: url,
              occurrenceIndex: occurrenceIndex,
            };
          } else url = undefined;
        }
        if (url) {
          revertedPills.push(url);
        }
      }
    },
    {
      tag: "history-merge",
      discrete: true,
    }
  );
  return revertedPills;
}
function unwrapBlockAutoLinks(node) {
  node = $findMatchingParent(node, (parent) => $isElementNode(parent) && !parent.isInline());
  for (let child of node?.getChildren() ?? []) {
    if ($isAutoLinkNode(child)) unwrapElementNode(child);
  }
}
function unwrapElementNode(node) {
  for (let child of node.getChildren()) node.insertBefore(child);
  node.remove();
}
function replacePastedUrlsWithNodes(entries, clipboardTextUnderLimit, appendTrailingSpace = false) {
  var results = Array(entries.length);
  if (entries.length === 0 || !clipboardTextUnderLimit) return results;
  var node = $getSelection();
  if (!$isRangeSelection(node) || !node.isCollapsed()) return results;
  var pastedLength = clipboardTextUnderLimit.replace(/\r\n/g, "\n").length;
  if (pastedLength <= 0) return results;
  unwrapBlockAutoLinks(getPointNode(node.anchor));
  var endInNode = node.anchor,
    nodeStartOffset = getPointNode(endInNode);
  node = [];
  clipboardTextUnderLimit = 0;
  var urlIndex = null;
  if ($isTabNode(nodeStartOffset)) {
    if (endInNode.offset > 0) {
      clipboardTextUnderLimit += 1;
    }
    urlIndex = nodeStartOffset.getPreviousSibling();
  } else {
    if ($isTextNode(nodeStartOffset)) {
      if (endInNode.offset > 0) {
        urlIndex = Math.min(endInNode.offset, pastedLength);
        node.push({
          node: nodeStartOffset,
          startInNode: endInNode.offset - urlIndex,
          endInNode: endInNode.offset,
          start: pastedLength - clipboardTextUnderLimit - urlIndex,
          end: pastedLength - clipboardTextUnderLimit,
        });
        clipboardTextUnderLimit += urlIndex;
      }
      urlIndex = nodeStartOffset.getPreviousSibling();
    } else {
      if ($isElementNode(nodeStartOffset) && endInNode.offset > 0) {
        urlIndex = getChildAtIndex(nodeStartOffset, endInNode.offset - 1);
      }
    }
  }
  for (; urlIndex && clipboardTextUnderLimit < pastedLength;) {
    if ($isTabNode(urlIndex)) clipboardTextUnderLimit += 1;
    else if ($isTextNode(urlIndex)) {
      endInNode = urlIndex.getTextContentSize();
      nodeStartOffset = Math.min(endInNode, pastedLength - clipboardTextUnderLimit);
      node.push({
        node: urlIndex,
        startInNode: endInNode - nodeStartOffset,
        endInNode: endInNode,
        start: pastedLength - clipboardTextUnderLimit - nodeStartOffset,
        end: pastedLength - clipboardTextUnderLimit,
      });
      clipboardTextUnderLimit += nodeStartOffset;
    } else if ($isLineBreakNode(urlIndex)) clipboardTextUnderLimit += 1;
    else break;
    urlIndex = urlIndex.getPreviousSibling();
  }
  if (node.length === 0) return results;
  node = node.reverse();
  clipboardTextUnderLimit = [];
  for (urlIndex = entries.length - 1; urlIndex >= 0; urlIndex--) {
    let { url: url, createNode: createNode, startOffset: startOffset } = entries[urlIndex];
    if (url)
      if (startOffset !== undefined) {
        nodeStartOffset = startOffset + url.length;
        if (!(startOffset < 0 || nodeStartOffset > pastedLength))
          for (var m = node.length - 1; m >= 0; m--) {
            endInNode = node[m];
            if (endInNode.start <= startOffset && nodeStartOffset <= endInNode.end) {
              nodeStartOffset = endInNode.startInNode + (startOffset - endInNode.start);
              if (
                endInNode.node
                  .getTextContent()
                  .slice(nodeStartOffset, nodeStartOffset + url.length) === url
              ) {
                clipboardTextUnderLimit.push({
                  urlIndex: urlIndex,
                  node: endInNode.node,
                  nodeStartOffset: nodeStartOffset,
                  nodeEndOffset: nodeStartOffset + url.length,
                  createNode: createNode,
                });
                pastedLength = startOffset;
              }
              break;
            }
          }
      } else
        for (endInNode = node.length - 1; endInNode >= 0; endInNode--) {
          nodeStartOffset = node[endInNode];
          if (nodeStartOffset.start >= pastedLength) continue;
          m = nodeStartOffset.node.getTextContent();
          let startInNode = nodeStartOffset.startInNode,
            maxEndInNode = Math.min(
              nodeStartOffset.endInNode,
              startInNode + (pastedLength - nodeStartOffset.start)
            ),
            nodeStartOffset2 = m.slice(0, maxEndInNode).lastIndexOf(url);
          for (; nodeStartOffset2 !== -1 && nodeStartOffset2 >= startInNode;) {
            let matchEndOffset = nodeStartOffset2 + url.length;
            if (
              matchEndOffset < maxEndInNode &&
              URL_CONTINUATION_CHAR_REGEX.test(m[matchEndOffset])
            )
              nodeStartOffset2 = m.slice(0, nodeStartOffset2).lastIndexOf(url);
            else break;
          }
          if (nodeStartOffset2 !== -1 && nodeStartOffset2 >= startInNode) {
            clipboardTextUnderLimit.push({
              urlIndex: urlIndex,
              node: nodeStartOffset.node,
              nodeStartOffset: nodeStartOffset2,
              nodeEndOffset: nodeStartOffset2 + url.length,
              createNode: createNode,
            });
            pastedLength = nodeStartOffset.start + (nodeStartOffset2 - startInNode);
            break;
          }
        }
  }
  for (let match of clipboardTextUnderLimit) {
    entries = match.node;
    if (!entries.isAttached()) continue;
    node = entries.getTextContent();
    clipboardTextUnderLimit = match.nodeStartOffset;
    pastedLength = match.nodeEndOffset;
    let targetTextNode;
    if (clipboardTextUnderLimit === 0 && pastedLength === node.length) {
      targetTextNode = entries;
    } else {
      if (clipboardTextUnderLimit === 0) {
        [targetTextNode] = entries.splitText(pastedLength);
      } else {
        targetTextNode =
          pastedLength === node.length
            ? entries.splitText(clipboardTextUnderLimit)[1]
            : entries.splitText(clipboardTextUnderLimit, pastedLength)[1];
      }
    }
    entries = $getSelection();
    entries =
      $isRangeSelection(entries) &&
      entries.isCollapsed() &&
      entries.anchor.key === targetTextNode.getKey() &&
      entries.anchor.offset === targetTextNode.getTextContentSize();
    node = match.createNode();
    targetTextNode.replace(node);
    let spaceNode, spaceKey;
    if (
      appendTrailingSpace &&
      (clipboardTextUnderLimit = node.getParent()) &&
      $getLastChildNode(clipboardTextUnderLimit) === node
    ) {
      spaceNode = $createTextNode(" ");
      node.insertAfter(spaceNode);
      spaceKey = spaceNode.getKey();
    }
    if (entries) {
      if (spaceNode) {
        spaceNode.select();
      } else {
        node.selectNext(0, 0);
      }
    }
    results[match.urlIndex] = {
      node: node,
      spaceKey: spaceKey,
    };
  }
  return results;
}
function replaceUrlOccurrenceWithNode(url, occurrenceIndex, createNode) {
  if (url && !(occurrenceIndex < 0)) {
    var currentOccurrence = 0;
    for (let textNode of getAllTextNodes($getRoot())) {
      if (!textNode.isAttached()) continue;
      let textContent = textNode.getTextContent(),
        matchIndex = 0;
      for (; (matchIndex = textContent.indexOf(url, matchIndex)) !== -1;) {
        if (currentOccurrence === occurrenceIndex) {
          occurrenceIndex = textNode.getParent();
          if ($isAutoLinkNode(occurrenceIndex)) {
            unwrapElementNode(occurrenceIndex);
          }
          let targetTextNode;
          if (matchIndex === 0 && textContent.length === url.length) {
            targetTextNode = textNode;
          } else {
            if (matchIndex === 0) {
              [targetTextNode] = textNode.splitText(url.length);
            } else {
              if (matchIndex + url.length === textContent.length) {
                [, targetTextNode] = textNode.splitText(matchIndex);
              } else {
                [, targetTextNode] = textNode.splitText(matchIndex, matchIndex + url.length);
              }
            }
          }
          url = $getSelection();
          url =
            $isRangeSelection(url) &&
            url.isCollapsed() &&
            url.anchor.key === targetTextNode.getKey() &&
            url.anchor.offset === targetTextNode.getTextContentSize();
          createNode = createNode();
          targetTextNode.replace(createNode);
          if (url) {
            createNode.selectNext(0, 0);
          }
          return;
        }
        currentOccurrence++;
        matchIndex += url.length;
      }
    }
  }
}
function setLruMapEntry(contextUriItemCache, key, value, maxSize) {
  contextUriItemCache.delete(key);
  for (contextUriItemCache.set(key, value); contextUriItemCache.size > maxSize;) {
    key = contextUriItemCache.keys().next().value;
    if (key === undefined) break;
    contextUriItemCache.delete(key);
  }
}
function stripUriHash(uri) {
  uri = uri.trim();
  var hashIndex = uri.indexOf("#");
  return hashIndex >= 0 ? uri.slice(0, hashIndex) : uri;
}
export function formatProviderUriKey(providerId, uri) {
  return `${providerId}:uri:${stripUriHash(uri)}`;
}
export function formatProviderQueryKey(providerId, query) {
  return `${query.length}:${query}:${providerId}`;
}
function storeContextSearchCacheEntry(providerId, cacheKey, entry) {
  contextSearchCache.delete(cacheKey);
  for (contextSearchCache.set(cacheKey, entry); contextSearchCache.size > 200;) {
    var evictKey = undefined;
    for (let key of contextSearchCache.keys())
      if (!key.startsWith("0:")) {
        evictKey = key;
        break;
      }
    evictKey ??= contextSearchCache.keys().next().value;
    if (evictKey === undefined) break;
    contextSearchCache.delete(evictKey);
  }
  cacheKey = Date.now();
  evictKey = entry.expiresAt - cacheKey;
  if (evictKey > 0)
    for (let item of entry.items) {
      if (!item.disabled && item.uri)
        cacheResolvedContextItem(providerId, item, evictKey, undefined, cacheKey);
    }
}
export function getNextContextSearchSeq() {
  return (contextSearchSeqCounter += 1);
}
export function getContextSearchSeq(providerId, query) {
  return contextSearchSeqMap.get(formatProviderQueryKey(providerId, query)) ?? 0;
}
export function getCachedSearchEntry(id, entry) {
  var now = Date.now();
  id = formatProviderQueryKey(id, entry);
  if ((entry = contextSearchCache.get(id)))
    return entry.expiresAt > now
      ? (contextSearchCache.delete(id),
        contextSearchCache.set(id, entry),
        {
          entry: entry,
          isFresh: true,
        })
      : {
          entry: entry,
          isFresh: false,
        };
}
export function cacheContextSearchResult(id, query, entry, seq) {
  var cacheKey = formatProviderQueryKey(id, query);
  if (seq !== undefined) {
    if (!(seq > contextSearchResetSeq && seq > getContextSearchSeq(id, query))) return false;
    setLruMapEntry(contextSearchSeqMap, cacheKey, seq, 800);
  }
  storeContextSearchCacheEntry(id, cacheKey, entry);
  return true;
}
export function appendCachedContextSearchPage(
  id,
  query,
  pageToken,
  expectedSeq,
  items,
  items2,
  nextPageToken
) {
  if (items <= contextSearchResetSeq || getContextSearchSeq(id, query) !== expectedSeq)
    return false;
  expectedSeq = getCachedSearchEntry(id, query);
  if (!expectedSeq?.isFresh || expectedSeq.entry.nextPageToken !== pageToken) return false;
  pageToken = new Set(expectedSeq.entry.items.map((item) => item.uri || item.value));
  items = [...expectedSeq.entry.items];
  for (let newItem of items2) {
    items2 = newItem.uri || newItem.value;
    if (!pageToken.has(items2)) {
      pageToken.add(items2);
      items.push(newItem);
    }
  }
  storeContextSearchCacheEntry(id, formatProviderQueryKey(id, query), {
    expiresAt: expectedSeq.entry.expiresAt,
    items: items,
    nextPageToken: nextPageToken,
  });
  return true;
}
export function prewarmContextProviderCache(id, fetcher, onSuccess) {
  var existing = inFlightContextPrewarms.get(id);
  if (existing) return existing.promise;
  prefetchedProviderIds.add(id);
  var epoch = contextCacheEpoch,
    nextContextSearchSeq = getNextContextSearchSeq(),
    abortController = new AbortController(),
    inFlightEntry = {
      abortController: abortController,
      promise: Promise.resolve(undefined),
    };
  inFlightContextPrewarms.set(id, inFlightEntry);
  inFlightEntry.promise = new Promise((resolve, reject) => {
    var cleanup = () => {
        clearTimeout(timeoutId);
        if (inFlightContextPrewarms.get(id) === inFlightEntry) {
          inFlightContextPrewarms.delete(id);
        }
      },
      timeoutId = setTimeout(() => {
        abortController.abort();
      }, 15e3);
    abortController.signal.addEventListener(
      "abort",
      () => {
        cleanup();
        resolve(undefined);
      },
      {
        once: true,
      }
    );
    fetcher(abortController.signal, nextContextSearchSeq)
      .then(
        (result) => {
          var isCurrent =
            !abortController.signal.aborted &&
            contextCacheEpoch === epoch &&
            inFlightContextPrewarms.get(id) === inFlightEntry;
          cleanup();
          if (isCurrent) {
            onSuccess?.(result, nextContextSearchSeq);
            resolve(result);
          } else {
            resolve(undefined);
          }
        },
        (reason) => {
          var aborted = abortController.signal.aborted;
          cleanup();
          if (aborted) {
            resolve(undefined);
          } else {
            reject(reason instanceof Error ? reason : Error(String(reason)));
          }
        }
      )
      .catch((error) => {
        reject(error instanceof Error ? error : Error(String(error)));
      });
  });
  inFlightEntry.promise.catch(() => {});
  return inFlightEntry.promise;
}
export function abortInFlightContextQuery(id) {
  var inFlightEntry = inFlightContextPrewarms.get(id);
  if (inFlightEntry) {
    inFlightContextPrewarms.delete(id);
    inFlightEntry.abortController.abort();
  }
}
function filterContextItemsByTokens(items, nonOperatorTokens) {
  items = items.filter((item) => !item.disabled);
  return nonOperatorTokens.length === 0
    ? items
    : items.filter((item) => {
        var label = (item.label || (item.uri ? "" : item.value)).toLowerCase(),
          description = (item.description ?? "").toLowerCase(),
          uri = (item.uri ?? "").toLowerCase();
        return nonOperatorTokens.every(
          (item) => label.includes(item) || description.includes(item) || uri.includes(item)
        );
      });
}
export function filterCachedContextPrefix(id, query) {
  var now = Date.now(),
    nonOperatorTokens2 = contextSearchCache.get(formatProviderQueryKey(id, query));
  if (nonOperatorTokens2)
    return nonOperatorTokens2.expiresAt > now ? undefined : nonOperatorTokens2.items;
  if (query.length !== 0) {
    nonOperatorTokens2 = [];
    let hasOperator2 = false;
    for (var match of query.matchAll(/"([^"]*)"?|(\S+)/g)) {
      if (match[1] !== undefined) {
        var token = match[1].trim().toLowerCase();
        if (token) {
          nonOperatorTokens2.push(token);
        }
        continue;
      }
      if ((token = (match[2] ?? "").trim())) {
        if (token.includes("://") || (!/^-?[a-zA-Z_][\w-]*:/.test(token) && !/^-\S/.test(token))) {
          nonOperatorTokens2.push(token.toLowerCase());
        } else {
          hasOperator2 = true;
        }
      }
    }
    var { hasOperator: hasOperator, nonOperatorTokens: nonOperatorTokens } = {
      hasOperator: hasOperator2,
      nonOperatorTokens: nonOperatorTokens2,
    };
    if (!hasOperator || nonOperatorTokens.length !== 0) {
      var staleEntry;
      for (match = query.length - 1; match >= 0; match--) {
        nonOperatorTokens2 = formatProviderQueryKey(id, query.slice(0, match));
        if ((nonOperatorTokens2 = contextSearchCache.get(nonOperatorTokens2))) {
          if (nonOperatorTokens2.expiresAt > now) {
            var freshEntry = nonOperatorTokens2;
            break;
          }
          staleEntry ||= nonOperatorTokens2;
        }
      }
      if ((id = freshEntry ?? staleEntry))
        return filterContextItemsByTokens(id.items, nonOperatorTokens);
    }
  }
}
export function getCachedContextItemByUri(id, uri, now = Date.now()) {
  if ((uri = stripUriHash(uri))) {
    a: {
      id = `${id}:uri:${uri}`;
      if ((uri = contextUriItemCache.get(id)))
        if (uri.expiresAt <= now) contextUriItemCache.delete(id);
        else {
          contextUriItemCache.delete(id);
          contextUriItemCache.set(id, uri);
          now = uri.item;
          break a;
        }
      now = undefined;
    }
    return now;
  }
}
function findCachedContextAcrossProviders(rawUri, now = Date.now()) {
  if ((rawUri = stripUriHash(rawUri))) {
    var uriSuffix = `:uri:${rawUri}`,
      entries = Array.from(contextUriItemCache.entries());
    for (let f = entries.length - 1; f >= 0; f--) {
      let [cacheKey, entry] = entries[f];
      if (entry.expiresAt <= now) contextUriItemCache.delete(cacheKey);
      else if (
        cacheKey.endsWith(uriSuffix) &&
        (rawUri = cacheKey.slice(0, cacheKey.length - uriSuffix.length))
      ) {
        contextUriItemCache.delete(cacheKey);
        contextUriItemCache.set(cacheKey, entry);
        now = rawUri.lastIndexOf("/");
        return {
          providerLabel: now >= 0 ? rawUri.slice(now + 1) : rawUri,
          label: entry.item.label,
          description: entry.item.description,
          iconUri: entry.item.iconUri,
          uri: entry.item.uri,
        };
      }
    }
  }
}
export function cacheResolvedContextItem(
  providerId,
  item,
  ttlMs = 3e5,
  aliasUri,
  now = Date.now()
) {
  if (!(ttlMs <= 0)) {
    ttlMs = {
      expiresAt: now + ttlMs,
      item: item,
    };
    if ((item = item.uri ? stripUriHash(item.uri) : "")) {
      setLruMapEntry(contextUriItemCache, `${providerId}:uri:${item}`, ttlMs, 500);
    }
    if ((aliasUri = aliasUri ? stripUriHash(aliasUri) : "") && aliasUri !== item) {
      setLruMapEntry(contextUriItemCache, `${providerId}:uri:${aliasUri}`, ttlMs, 500);
    }
  }
}
function findInFlightUriResolution(rawUri) {
  if ((rawUri = stripUriHash(rawUri))) {
    rawUri = `:uri:${rawUri}`;
    for (let [cacheKey, resolution] of inFlightUriResolutions.entries()) {
      let matchedResolution = resolution;
      if (cacheKey.endsWith(rawUri)) return matchedResolution;
    }
  }
}
export function setInFlightUriResolution(providerId, uri2, resolutionPromise) {
  revertedMentionCounts.delete(stripUriHash(uri2));
  inFlightUriResolutions.set(formatProviderUriKey(providerId, uri2), resolutionPromise);
}
export function clearInFlightContextResolve(providerId, uri2, resolutionPromise) {
  providerId = formatProviderUriKey(providerId, uri2);
  if (inFlightUriResolutions.get(providerId) === resolutionPromise) {
    inFlightUriResolutions.delete(providerId);
  }
}
function consumeRevertedMentionCount(uri) {
  uri = stripUriHash(uri);
  return (revertedMentionCounts.get(uri) ?? 0) > 0
    ? (revertedMentionCounts.delete(uri), true)
    : false;
}
export function resetContextProviderCaches() {
  contextCacheEpoch += 1;
  contextSearchResetSeq = contextSearchSeqCounter;
  contextSearchSeqMap.clear();
  prefetchedProviderIds.clear();
  var abortControllers = [...inFlightContextPrewarms.values()].map((item) => item.abortController);
  inFlightContextPrewarms.clear();
  for (let abortController of abortControllers) abortController.abort();
  contextSearchCache.clear();
  contextUriItemCache.clear();
  inFlightUriResolutions.clear();
  revertedMentionCounts.clear();
}
function buildResolvedContextScopeItem(uri, url, providerLabel, resolvedItem) {
  if (uri === "googleDrive")
    return create(codeiumCommonPb.ContextScopeItemSchema, {
      scopeItem: {
        case: "googleDrive",
        value: create(codeiumCommonPb.KnowledgeBaseScopeItemSchema, {
          displayName: resolvedItem.label || url,
          url: url,
          displaySource: url,
          documentType: codeiumCommonPb.DocumentType.GOOGLE_DRIVE_FILE,
        }),
      },
    });
  uri = resolvedItem.uri || url;
  return create(codeiumCommonPb.ContextScopeItemSchema, {
    scopeItem: {
      case: "dynamicContext",
      value: create(codeiumCommonPb.DynamicContextScopeItemSchema, {
        providerLabel:
          providerLabel || resolvedItem.providerLabel || getDriveProviderLabel(uri) || "",
        itemValue: uri,
        itemLabel: resolvedItem.label || url,
        uri: uri,
        iconUri: resolvedItem.iconUri || getGoogleProductIconUri(uri) || "",
        description: resolvedItem.description || undefined,
      }),
    },
  });
}
function splitSegmentByRegex(item, regex, createMatchSegment) {
  if (item.handler || item.skip) return [item];
  var segments = [],
    lastIndex = 0;
  for (let match of item.text.matchAll(regex)) {
    regex = match.index ?? 0;
    if (regex > lastIndex)
      segments.push({
        text: item.text.slice(lastIndex, regex),
      });
    segments.push(createMatchSegment(match[0]));
    lastIndex = regex + match[0].length;
  }
  if (lastIndex < item.text.length) {
    segments.push({
      text: item.text.slice(lastIndex),
    });
  }
  return segments.length > 0 ? segments : [item];
}
function tokenizeDecoratorPasteText(text, handlers) {
  var segments = [
    {
      text: text,
    },
  ];
  for (let skipPattern of MARKDOWN_SKIP_PATTERNS)
    segments = segments.flatMap((item) =>
      splitSegmentByRegex(item, skipPattern, (text) => ({
        text: text,
        skip: true,
      }))
    );
  for (let handler of handlers) {
    handlers = handler.pill.match;
    let regExp = new RegExp(handlers.source, `${handlers.flags.replace("g", "")}g`);
    segments = segments.flatMap((item) =>
      splitSegmentByRegex(item, regExp, (text) => ({
        text: text,
        handler: handler,
      }))
    );
  }
  handlers = [];
  for (let segment of segments) {
    if (segment.handler)
      handlers.push({
        text: segment.text,
        handler: segment.handler,
      });
    else if (handlers.length > 0 && !handlers[handlers.length - 1].handler)
      handlers[handlers.length - 1] = {
        text: handlers[handlers.length - 1].text + segment.text,
      };
    else if (segment.text.length > 0 || text.length === 0)
      handlers.push({
        text: segment.text,
      });
  }
  return handlers;
}
function buildLinkContextScopeItem(provider, linkInfo) {
  return create(codeiumCommonPb.ContextScopeItemSchema, {
    scopeItem: {
      case: "link",
      value: create(codeiumCommonPb.LinkScopeItemSchema, {
        ...linkInfo,
        provider: provider,
      }),
    },
  });
}
function resolvePastedDecoratorPills(
  editor,
  handler,
  pendingPillsPromise,
  resolvePromise,
  isMounted
) {
  resolvePromise
    .then(async (result) => {
      let resolvingPills = await pendingPillsPromise;
      if (isMounted()) {
        var revertedPills = revertResolvingPillsToText(editor, resolvingPills);
        if (revertedPills.length !== 0) {
          var sortedPills = [...revertedPills].sort(
            (left, right) => right.occurrenceIndex - left.occurrenceIndex
          );
          editor.update(
            () => {
              for (let pill of sortedPills) {
                let resolvedLink = result.get(pill.url);
                if (!resolvedLink) continue;
                let linkContextScopeItem = buildLinkContextScopeItem(handler.pill.id, {
                  url: resolvedLink.url,
                  title: resolvedLink.title,
                  description: resolvedLink.description,
                  displayLabel: resolvedLink.label,
                });
                replaceUrlOccurrenceWithNode(pill.url, pill.occurrenceIndex, () =>
                  $createContextScopeMentionNode(linkContextScopeItem)
                );
              }
            },
            {
              tag: "history-push",
            }
          );
        }
      }
    })
    .catch(async (error) => {
      let pendingPills = await pendingPillsPromise;
      if (isMounted()) {
        console.warn(
          "DecoratorPastePlugin: failed to resolve",
          handler.pill.id,
          error instanceof Error ? error.message : String(error)
        );
        revertResolvingPillsToText(editor, pendingPills);
      }
    });
}
function PillLinkResolverRegistrar({ pill: pill, handlersRef: handlersRef }) {
  var resolve = pill.linkResolver.useResolver();
  React.useEffect(() => {
    if (resolve) {
      handlersRef.current.set(pill.id, {
        pill: pill,
        resolve: resolve,
      });
    } else {
      handlersRef.current.delete(pill.id);
    }
  }, [pill, resolve, handlersRef]);
  React.useEffect(
    () => () => {
      handlersRef.current.delete(pill.id);
    },
    [pill.id, handlersRef]
  );
  return null;
}
function splitTextByGoogleDriveUrls(text2) {
  for (
    var driveUrlRegex = /https?:\/\/(?:docs|drive)\.google\.com\/[^\s]*[a-zA-Z0-9/]/g,
      lastIndex = 0,
      segments = [],
      text;
    (text = driveUrlRegex.exec(text2)) !== null;
  ) {
    let index = text.index;
    text = text[0];
    if (index > lastIndex) {
      segments.push({
        text: text2.slice(lastIndex, index),
        isUrl: false,
      });
    }
    segments.push({
      text: text,
      isUrl: true,
    });
    lastIndex = index + text.length;
  }
  if (lastIndex < text2.length) {
    segments.push({
      text: text2.slice(lastIndex),
      isUrl: false,
    });
  }
  return segments;
}
export function orSharedEmptyArray(items) {
  return items && items.length > 0 ? items : SHARED_EMPTY_ARRAY;
}
function hasPluginAuthSubscriber(store) {
  for (let subscriber of store.subscribers) if (subscriber.wantsPluginAuth) return true;
  return false;
}
function hasPluginStreamSubscriber(store) {
  for (let subscriber of store.subscribers) if (subscriber.subscribeToPluginStream) return true;
  return false;
}
function notifyPluginProviderSubscribers(store) {
  for (let subscriber of store.subscribers)
    subscriber.onUpdate(
      store.providers,
      store.authProviders,
      store.pluginEpoch,
      store.hasSettledInitialFetch
    );
}
function getLatestAuthFetchResult(store, fetchSeq) {
  var inFlightAuthFetch = store.inFlightAuthFetch;
  return inFlightAuthFetch && inFlightAuthFetch.seq > fetchSeq
    ? inFlightAuthFetch.promise
    : store.authProviders;
}
function fetchPluginAuthProviders2(store) {
  var listPluginAuthProviders = store.listPluginAuthProviders;
  if (!listPluginAuthProviders || !hasPluginAuthSubscriber(store))
    return Promise.resolve(store.authProviders);
  if (store.inFlightAuthFetch !== null && store.inFlightAuthFetch.seq === store.authFetchSeq)
    return store.inFlightAuthFetch.promise;
  var fetchSeq = ++store.authFetchSeq,
    promise = (async () => {
      try {
        let response = await listPluginAuthProviders();
        if (store.subscribers.size === 0) return store.authProviders;
        if (fetchSeq !== store.authFetchSeq) return getLatestAuthFetchResult(store, fetchSeq);
        store.authProviders = orSharedEmptyArray(response.providers);
        store.hasFetchedAuthForCurrentEpoch = true;
        return store.authProviders;
      } catch {
        undefined;
        return store.subscribers.size > 0 && fetchSeq !== store.authFetchSeq
          ? getLatestAuthFetchResult(store, fetchSeq)
          : store.authProviders;
      } finally {
        if (store.inFlightAuthFetch?.seq === fetchSeq) {
          store.inFlightAuthFetch = null;
        }
      }
    })();
  store.inFlightAuthFetch = {
    seq: fetchSeq,
    promise: promise,
  };
  return promise;
}
function shouldRefreshPluginAuth(store, providers, providers2) {
  if (!store.listPluginAuthProviders || !hasPluginAuthSubscriber(store)) return false;
  providers2 = providers2.filter((item) => !!item.pluginAuthProvider);
  if (providers2.length === 0) return false;
  if (!store.hasFetchedAuthForCurrentEpoch) return true;
  store = new Map(providers.map((item) => [item.id, item]));
  for (let provider of providers2) {
    providers = store.get(provider.id);
    if (
      !providers ||
      providers.disabled !== provider.disabled ||
      providers.status !== provider.status
    )
      return true;
  }
  return false;
}
function markContextProviderDisabled(store, providerId, description) {
  var index = store.providers.findIndex((provider) => provider.id === providerId);
  if (!(index < 0)) {
    store.fetchSeq += 1;
    store.lastProbeAt = Date.now();
    store.hasDisabledProvider = true;
    var existingProvider = store.providers[index];
    description = description !== undefined ? description : existingProvider.description;
    if (
      !existingProvider.disabled ||
      existingProvider.status !== 2 ||
      existingProvider.description !== description
    ) {
      let providers = [...store.providers];
      providers[index] = {
        ...existingProvider,
        disabled: true,
        status: 2,
        description: description,
      };
      store.providers = providers;
      notifyPluginProviderSubscribers(store);
    }
    if (
      existingProvider.pluginAuthProvider &&
      hasPluginAuthSubscriber(store) &&
      store.listPluginAuthProviders
    ) {
      store.authFetchSeq += 1;
      store.inFlightAuthFetch = null;
      fetchPluginAuthProviders2(store).then(() => {
        if (store.subscribers.size > 0) {
          notifyPluginProviderSubscribers(store);
        }
      });
    }
  }
}
function fetchContextProviders(store) {
  store.lastProbeAt = Date.now();
  var fetchSeq = ++store.fetchSeq;
  (async () => {
    try {
      let response = await store.listContextProviders(
        create(ListContextProvidersRequestSchema, {})
      );
      if (store.subscribers.size !== 0 && fetchSeq === store.fetchSeq) {
        var providers2 = orSharedEmptyArray(response.providers);
        if (
          shouldRefreshPluginAuth(store, store.providers, providers2) &&
          (await fetchPluginAuthProviders2(store),
          store.subscribers.size === 0 || fetchSeq !== store.fetchSeq)
        )
          return;
        store.providers = providers2;
        store.hasSettledInitialFetch = true;
        store.hasDisabledProvider = providers2.some((item) => item.disabled);
        notifyPluginProviderSubscribers(store);
      }
    } catch (error) {
      undefined;
      if (store.subscribers.size !== 0 && fetchSeq === store.fetchSeq) {
        store.providers = providers;
        store.hasSettledInitialFetch = false;
        store.hasDisabledProvider = true;
        notifyPluginProviderSubscribers(store);
        store.subscribers
          .values()
          .next()
          .value?.recordError(
            uiErrorIds.FETCH_ASYNC_DATA_FAILED,
            error instanceof Error ? error : Error(String(error))
          );
      }
    }
  })();
}
function reprobeDisabledProvidersIfStale(store) {
  if (
    store.subscribers.size > 0 &&
    store.hasDisabledProvider &&
    Date.now() - store.lastProbeAt >= 15e3
  ) {
    fetchContextProviders(store);
  }
}
function startPluginChangesSubscription(store) {
  var subscribeToPlugins = store.subscribeToPlugins;
  if (subscribeToPlugins && store.abortController === null) {
    var abortController = new AbortController();
    store.abortController = abortController;
    var isInitialEvent = true;
    (async () => {
      try {
        for await (let event of subscribeToPlugins({
          signal: abortController.signal,
        })) {
          if (store.subscribers.size === 0 || abortController.signal.aborted) break;
          if (isInitialEvent) isInitialEvent = false;
          else {
            resetContextProviderCaches();
            store.pluginEpoch += 1;
            store.hasFetchedAuthForCurrentEpoch = false;
            store.authFetchSeq += 1;
            store.inFlightAuthFetch = null;
            for (let subscriber of store.subscribers) subscriber.onPluginsChanged();
            notifyPluginProviderSubscribers(store);
            fetchContextProviders(store);
          }
        }
      } catch {
      } finally {
        if (store.abortController === abortController) {
          store.abortController = null;
        }
      }
    })();
  }
}
export function useContextProviders(markProviderDisabled) {
  var reprobeIfStale = useFeatureManager(),
    refreshAuth = reprobeIfStale.get("pluginContextProviders")?.enabled ?? true,
    enabled = (markProviderDisabled?.enabled ?? true) && refreshAuth,
    subscribeToPluginStream = markProviderDisabled?.subscribeToPluginStream ?? true,
    onPluginsChanged = markProviderDisabled?.onPluginsChanged;
  markProviderDisabled = React.useContext(AgentServiceContext);
  var current = useRecordError(),
    listContextProviders = markProviderDisabled?.listContextProviders,
    listPluginAuthProviders = markProviderDisabled?.listPluginAuthProviders,
    subscribeToPlugins = markProviderDisabled?.subscribeToPlugins,
    wantsPluginAuth =
      enabled &&
      subscribeToPluginStream &&
      !!reprobeIfStale.get("pluginAuth") &&
      !!listPluginAuthProviders,
    [providers2, setProviders2] = React.useState(() => {
      var cachedStore = listContextProviders
        ? contextProviderStoreCache.get(listContextProviders)
        : undefined;
      return !enabled ||
        cachedStore === undefined ||
        (subscribeToPluginStream && !hasPluginStreamSubscriber(cachedStore))
        ? providers
        : cachedStore.providers;
    }),
    [authProvidersState, setAuthProvidersState] = React.useState(() => {
      var cachedStore = listContextProviders
        ? contextProviderStoreCache.get(listContextProviders)
        : undefined;
      return !wantsPluginAuth ||
        cachedStore === undefined ||
        (subscribeToPluginStream && !hasPluginStreamSubscriber(cachedStore))
        ? authProviders
        : cachedStore.authProviders;
    }),
    [hasSettledInitialFetch, setHasSettledInitialFetch] = React.useState(() => {
      var cachedStore = listContextProviders
        ? contextProviderStoreCache.get(listContextProviders)
        : undefined;
      return !enabled ||
        cachedStore === undefined ||
        (subscribeToPluginStream && !hasPluginStreamSubscriber(cachedStore))
        ? false
        : cachedStore.hasSettledInitialFetch;
    }),
    [pluginEpoch, setPluginEpoch] = React.useState(0),
    ref = React.useRef(onPluginsChanged),
    ref2 = React.useRef(current);
  React.useEffect(() => {
    ref.current = onPluginsChanged;
    ref2.current = current;
  }, [onPluginsChanged, current]);
  React.useEffect(() => {
    if (enabled && listContextProviders) {
      var store = contextProviderStoreCache.get(listContextProviders);
      if (store) {
        if (!store.subscribeToPlugins && subscribeToPlugins) {
          store.subscribeToPlugins = subscribeToPlugins;
        }
        if (store.listPluginAuthProviders !== listPluginAuthProviders && listPluginAuthProviders) {
          store.listPluginAuthProviders = listPluginAuthProviders;
        }
      } else {
        store = {
          listContextProviders: listContextProviders,
          listPluginAuthProviders: listPluginAuthProviders,
          subscribeToPlugins: subscribeToPlugins,
          subscribers: new Set(),
          providers: providers,
          authProviders: authProviders,
          hasSettledInitialFetch: false,
          hasFetchedAuthForCurrentEpoch: false,
          pluginEpoch: 0,
          fetchSeq: 0,
          authFetchSeq: 0,
          inFlightAuthFetch: null,
          lastProbeAt: 0,
          hasDisabledProvider: false,
          abortController: null,
          windowFocusHandler: null,
        };
        contextProviderStoreCache.set(listContextProviders, store);
      }
      var windowFocusHandler = hasPluginStreamSubscriber(store),
        isFirstSubscriber = store.subscribers.size === 0;
      if (!(isFirstSubscriber || windowFocusHandler || !subscribeToPluginStream)) {
        store.fetchSeq += 1;
        store.hasSettledInitialFetch = false;
        store.providers = providers;
        store.authProviders = authProviders;
        store.hasFetchedAuthForCurrentEpoch = false;
        store.authFetchSeq += 1;
        store.inFlightAuthFetch = null;
      }
      var subscriber = {
        onUpdate: (nextProviders, nextAuthProviders, nextPluginEpoch, nextHasSettled) => {
          setProviders2(nextProviders);
          setAuthProvidersState(wantsPluginAuth ? nextAuthProviders : authProviders);
          setPluginEpoch(nextPluginEpoch);
          setHasSettledInitialFetch(nextHasSettled);
        },
        onPluginsChanged: () => {
          ref.current?.();
        },
        recordError: (J, L, M) => {
          ref2.current(J, L, M);
        },
        subscribeToPluginStream: subscribeToPluginStream,
        wantsPluginAuth: wantsPluginAuth,
      };
      store.subscribers.add(subscriber);
      setHasSettledInitialFetch(store.hasSettledInitialFetch);
      setAuthProvidersState(wantsPluginAuth ? store.authProviders : authProviders);
      setProviders2(store.hasSettledInitialFetch ? store.providers : providers);
      if (store.hasSettledInitialFetch) {
        setPluginEpoch(store.pluginEpoch);
      }
      if (isFirstSubscriber) {
        fetchContextProviders(store);
        if (subscribeToPluginStream) {
          startPluginChangesSubscription(store);
        }
        let storeForFocus = store;
        windowFocusHandler = () => {
          reprobeDisabledProvidersIfStale(storeForFocus);
        };
        store.windowFocusHandler = windowFocusHandler;
        window.addEventListener("focus", windowFocusHandler);
      } else if (!windowFocusHandler && subscribeToPluginStream) {
        if (store.abortController === null && store.subscribeToPlugins)
          startPluginChangesSubscription(store);
        fetchContextProviders(store);
      } else if (
        wantsPluginAuth &&
        store.hasSettledInitialFetch &&
        !store.hasFetchedAuthForCurrentEpoch &&
        store.providers.some((provider) => !!provider.pluginAuthProvider)
      )
        fetchPluginAuthProviders2(store).then(() => {
          if (store && store.subscribers.size > 0) {
            notifyPluginProviderSubscribers(store);
          }
        });
      var cleanupStore = store;
      return () => {
        var hadStreamSubscriber = hasPluginStreamSubscriber(cleanupStore);
        cleanupStore.subscribers.delete(subscriber);
        if (cleanupStore.subscribers.size === 0) {
          cleanupStore.fetchSeq += 1;
          cleanupStore.authFetchSeq += 1;
          cleanupStore.inFlightAuthFetch = null;
          cleanupStore.abortController?.abort();
          cleanupStore.abortController = null;
          if (cleanupStore.windowFocusHandler) {
            window.removeEventListener("focus", cleanupStore.windowFocusHandler);
            cleanupStore.windowFocusHandler = null;
          }
          contextProviderStoreCache.delete(listContextProviders);
        } else {
          if (hadStreamSubscriber && !hasPluginStreamSubscriber(cleanupStore)) {
            cleanupStore.abortController?.abort();
            cleanupStore.abortController = null;
            cleanupStore.authProviders = authProviders;
            cleanupStore.hasFetchedAuthForCurrentEpoch = false;
            cleanupStore.authFetchSeq += 1;
            cleanupStore.inFlightAuthFetch = null;
          }
        }
      };
    }
    setProviders2(providers);
    setAuthProvidersState(authProviders);
    setHasSettledInitialFetch(false);
  }, [
    enabled,
    listContextProviders,
    listPluginAuthProviders,
    subscribeToPlugins,
    subscribeToPluginStream,
    wantsPluginAuth,
  ]);
  reprobeIfStale = React.useCallback(() => {
    if (enabled && listContextProviders) {
      var store = contextProviderStoreCache.get(listContextProviders);
      if (store) {
        reprobeDisabledProvidersIfStale(store);
      }
    }
  }, [enabled, listContextProviders]);
  markProviderDisabled = React.useCallback(
    (B, D) => {
      if (enabled && listContextProviders) {
        var store = contextProviderStoreCache.get(listContextProviders);
        if (store) {
          markContextProviderDisabled(store, B, D);
        }
      }
    },
    [enabled, listContextProviders]
  );
  refreshAuth = React.useCallback(() => {
    if (!wantsPluginAuth || !listContextProviders) return Promise.resolve(authProviders);
    var store = contextProviderStoreCache.get(listContextProviders);
    return store
      ? fetchPluginAuthProviders2(store).then((result) => {
          if (store.subscribers.size > 0) {
            notifyPluginProviderSubscribers(store);
          }
          return result;
        })
      : Promise.resolve(authProviders);
  }, [listContextProviders, wantsPluginAuth]);
  var refresh = React.useCallback(() => {
    if (enabled && listContextProviders) {
      var store = contextProviderStoreCache.get(listContextProviders);
      if (store) {
        fetchContextProviders(store);
      }
    }
  }, [enabled, listContextProviders]);
  return {
    providers: providers2,
    authProviders: wantsPluginAuth ? authProvidersState : authProviders,
    hasSettledInitialFetch: enabled && listContextProviders ? hasSettledInitialFetch : true,
    pluginEpoch: pluginEpoch,
    reprobeIfStale: reprobeIfStale,
    markProviderDisabled: markProviderDisabled,
    refreshAuth: refreshAuth,
    refresh: refresh,
  };
}
function compileProviderUriPatterns(regexes) {
  var compiledProviders = [];
  for (let provider of regexes) {
    if (provider.disabled) continue;
    regexes = [];
    for (let pattern of provider.uriPatterns ?? [])
      try {
        regexes.push(new RegExp(pattern));
      } catch (error) {
        console.warn(
          `Invalid uriPattern "${pattern}" in context provider "${provider.id}":`,
          error
        );
      }
    if (regexes.length > 0) {
      compiledProviders.push({
        provider: provider,
        regexes: regexes,
      });
    }
  }
  return compiledProviders;
}
function splitTextByProviderUrls(text, providers) {
  providers = compileProviderUriPatterns(providers);
  if (providers.length === 0)
    return [
      {
        text: text,
        isUrl: false,
      },
    ];
  for (
    var segments = [], regExp = new RegExp(URL_SCHEME_MATCH_REGEX.source, "g"), cursor = 0, match;
    (match = regExp.exec(text)) !== null;
  ) {
    let text2 = match[0].replace(TRAILING_URL_PUNCT_REGEX, ""),
      provider = providers.find(({ regexes: regexes }) =>
        regexes.some((item) => item.test(text2))
      )?.provider;
    if (!provider) continue;
    match = match.index;
    let lastIndex = match + text2.length;
    if (match > cursor) {
      segments.push({
        text: text.slice(cursor, match),
        isUrl: false,
      });
    }
    segments.push({
      text: text2,
      isUrl: true,
      provider: provider,
    });
    cursor = lastIndex;
    regExp.lastIndex = lastIndex;
  }
  if (cursor < text.length) {
    segments.push({
      text: text.slice(cursor),
      isUrl: false,
    });
  }
  return segments.length > 0
    ? segments
    : [
        {
          text: text,
          isUrl: false,
        },
      ];
}
function buildEditorUrlNodes(editor, text, c) {
  return (editor = editorUrlNodeBuilders.get(editor))
    ? editor(text, c)
    : {
        nodes: text ? [$createTextNode(text)] : [],
        hasPendingUrlNodes: false,
        startResolutions: () => {},
      };
}
function findResolvingDrivePills(url, activePendingPillKeys) {
  var targetUriKey = formatProviderUriKey("drive", url);
  return collectPendingMentionNodes().filter((item) => {
    if (activePendingPillKeys?.has(item.getKey())) return false;
    if (String(item.getData()?.resolving ?? "") !== "true") {
      item = null;
    } else {
      item = extractMentionScopeInfo(item);
      item = item.hasScopeUri ? item.rawUri : null;
    }
    return item !== null && formatProviderUriKey("drive", item) === targetUriKey;
  });
}
async function resolvePendingUrlPills({
  editor: editor,
  getPills: getPills,
  urlToResolve: url,
  inFlightControllers: reason,
  activePendingPillKeys: activePendingPillKeys,
  timeoutPromise: timeoutPromise,
  clearResolveTimeout: clearResolveTimeout,
  resolveScopeItem: resolveScopeItem,
  recordError: recordError,
  logObservabilityData: logObservabilityData,
  onResolveError: onResolveError,
  isActive: isActive,
}) {
  let abortController = new AbortController();
  reason.add(abortController);
  let didClearActiveKeys = false,
    clearActiveKeys = (targetPills) => {
      didClearActiveKeys = true;
      for (let pill of targetPills) activePendingPillKeys.delete(pill.key);
    };
  try {
    let scopeItem = await Promise.race([resolveScopeItem(abortController.signal), timeoutPromise]);
    reason.delete(abortController);
    if (!abortController.signal.aborted && isActive()) {
      var pills = await getPills();
      clearActiveKeys(pills);
      if (isActive()) {
        for (let pill of pills) consumePendingMention(editor, pill.key);
        editor.update(
          () => {
            $addUpdateTag("history-merge");
            var replacedAny = false;
            for (let pill of pills) {
              let node = $getNodeByKey(pill.key);
              if (
                node instanceof replace &&
                node.isAttached() &&
                String(node.getData()?.resolving ?? "") === "true"
              ) {
                node.replace($createContextScopeMentionNode(scopeItem));
                replacedAny = true;
              }
            }
            if (!replacedAny)
              for (let pillNode of findResolvingDrivePills(url, activePendingPillKeys)) {
                if (pillNode.isAttached())
                  pillNode.replace($createContextScopeMentionNode(scopeItem));
              }
          },
          {
            tag: "history-merge",
            discrete: true,
          }
        );
      }
    }
  } catch (error) {
    undefined;
    reason.delete(abortController);
    if (!abortController.signal.aborted && isActive()) {
      var pills2 = await getPills();
      clearActiveKeys(pills2);
      if (isActive()) {
        reason = "other";
        if (error === DRIVE_LINK_RESOLVE_TIMEOUT_ERROR) {
          abortController.abort();
          reason = "timeout";
        } else if (
          connectErrorFrom(error).code === 7 ||
          (error instanceof Error && /permission|access|auth/i.test(error.message))
        )
          reason = "permission-denied";
        recordError(uiErrorIds.DRIVE_URL_RESOLVE_FAILED, error);
        logObservabilityData({
          type: "drive_url_resolve_failed",
          nonSensitiveData: {
            reason: reason,
          },
          sensitiveData: {
            url: url,
          },
        });
        var revertedPills = revertResolvingPillsToText(editor, pills2),
          hadRevertedCount = consumeRevertedMentionCount(url);
        recordError = false;
        for (let pill of pills2) {
          if (consumePendingMention(editor, pill.key)) recordError = true;
        }
        var didRevertAny = revertedPills.length > 0 || hadRevertedCount || recordError;
        if (
          editor
            .getEditorState()
            .read(() => findResolvingDrivePills(url, activePendingPillKeys).length > 0)
        ) {
          editor.update(
            () => {
              $addUpdateTag("history-merge");
              var resolvingDrivePills = findResolvingDrivePills(url, activePendingPillKeys);
              for (let pillNode of resolvingDrivePills) {
                if (pillNode.isAttached()) {
                  didRevertAny = true;
                  pillNode.replace($createTextNode(url));
                }
              }
            },
            {
              tag: "history-merge",
              discrete: true,
            }
          );
        }
        if (didRevertAny) {
          onResolveError?.({
            url: url,
            reason: reason,
          });
        }
      }
    }
  } finally {
    clearResolveTimeout();
    if (!didClearActiveKeys) {
      getPills().then(clearActiveKeys);
    }
  }
}
function FileDropSelectionPlugin() {
  var [editor] = useLexicalComposerContext();
  React.useEffect(
    () =>
      editor.registerCommand(
        drop,
        (event) => {
          if ((event.dataTransfer?.files?.length ?? 0) === 0) return false;
          a: {
            var caretTarget = getOwnerDocument(editor._rootElement);
            if (typeof caretTarget.caretPositionFromPoint === "function") {
              var caretPos = caretTarget.caretPositionFromPoint(event.clientX, event.clientY);
              if (caretPos != null) {
                caretTarget = {
                  offsetNode: caretPos.offsetNode,
                  offset: caretPos.offset,
                };
                break a;
              }
            }
            if (
              typeof caretTarget.caretRangeFromPoint === "function" &&
              ((caretTarget = caretTarget.caretRangeFromPoint(event.clientX, event.clientY)),
              caretTarget != null)
            ) {
              caretTarget = {
                offsetNode: caretTarget.startContainer,
                offset: caretTarget.startOffset,
              };
              break a;
            }
            caretTarget = null;
          }
          caretPos = caretTarget;
          if (
            caretPos != null &&
            ((caretTarget = $getNearestNodeFromDOMNode(caretPos.offsetNode)), caretTarget != null)
          )
            if ($isTextNode(caretTarget)) {
              var selection = $createRangeSelection();
              selection.anchor.set(caretTarget.getKey(), caretPos.offset, "text");
              selection.focus.set(caretTarget.getKey(), caretPos.offset, "text");
              $setSelection($normalizeSelection__EXPERIMENTAL(selection));
            } else {
              caretPos = caretTarget.getParent();
              if (caretPos != null) {
                caretTarget = getIndexWithinParent(caretTarget) + 1;
                selection = $createRangeSelection();
                selection.anchor.set(caretPos.getKey(), caretTarget, "element");
                selection.focus.set(caretPos.getKey(), caretTarget, "element");
                $setSelection($normalizeSelection__EXPERIMENTAL(selection));
              }
            }
          event.preventDefault();
          return true;
        },
        1
      ),
    [editor]
  );
  return null;
}
function MessageHistoryPlugin({ config: config }) {
  var entries = config.entries,
    [editor] = useLexicalComposerContext(),
    ref = React.useRef(-1),
    ref2 = React.useRef(null),
    ref3 = React.useRef({}),
    restoreEditorState = React.useCallback(
      (serializedState, cursorPosition = "end") => {
        serializedState = parseEditorState(editor, serializedState);
        if (serializedState.read(() => getChildrenSize($getRoot()) === 0)) {
          editor.update(
            () => {
              $getRoot().clear();
              $getRoot().setDirection(null);
              $getRoot().selectStart();
            },
            {
              tag: "history-restore",
            }
          );
        } else {
          editor.setEditorState(serializedState, {
            tag: "history-restore",
          });
          queueMicrotask(() => {
            editor.update(
              () => {
                if (cursorPosition === "start") {
                  $getRoot().selectStart();
                } else {
                  $getRoot().selectEnd();
                }
              },
              {
                tag: "history-restore",
              }
            );
          });
        }
      },
      [editor]
    );
  React.useEffect(() => {
    ref.current = -1;
    ref2.current = null;
    ref3.current = {};
    var unregisterUpdateListener = editor.registerUpdateListener(
        ({ editorState: editorState, prevEditorState: prevEditorState, tags: tags }) => {
          if (
            ref.current >= 0 &&
            !tags.has("history-restore") &&
            editorState.read(isEditorContentEmpty) &&
            !prevEditorState.read(isEditorContentEmpty)
          ) {
            ref.current = -1;
            ref2.current = null;
            ref3.current = {};
          }
        }
      ),
      unregisterArrowUp = editor.registerCommand(
        KEY_ARROW_UP_COMMAND,
        (current) => {
          if (entries.length === 0)
            return editor.getEditorState().read(() => getChildrenSize($getRoot()) === 0);
          var isBrowsingHistory = ref.current >= 0;
          if (!isBrowsingHistory) {
            if (!editor.getEditorState().read(isEditorContentEmpty)) return false;
          } else if (
            !editor
              .getEditorState()
              .read(
                () =>
                  isSelectionAtEditorStart() ||
                  (isSelectionAtEditorEnd() && !isEditorMultiline(editor))
              )
          )
            return false;
          current.preventDefault();
          current = JSON.stringify(stripGhostTextFromEditorState(editor.getEditorState().toJSON()));
          if (isBrowsingHistory) {
            ref3.current[ref.current] = current;
          } else {
            ref2.current = current;
          }
          if (isBrowsingHistory) {
            if (ref.current > 0) ref.current--;
            else return true;
          } else ref.current = entries.length - 1;
          isBrowsingHistory = ref3.current[ref.current] ?? entries.at(ref.current);
          if (isBrowsingHistory === undefined) return false;
          restoreEditorState(isBrowsingHistory, "start");
          return true;
        },
        1
      ),
      unregisterArrowDown = editor.registerCommand(
        KEY_ARROW_DOWN_COMMAND,
        (event) => {
          if (ref.current < 0)
            return editor.getEditorState().read(() => getChildrenSize($getRoot()) === 0);
          if (
            !editor
              .getEditorState()
              .read(
                () =>
                  isSelectionAtEditorEnd() ||
                  (isSelectionAtEditorStart() && !isEditorMultiline(editor))
              )
          )
            return false;
          event.preventDefault();
          ref3.current[ref.current] = JSON.stringify(
            stripGhostTextFromEditorState(editor.getEditorState().toJSON())
          );
          if (ref.current < entries.length - 1) {
            ref.current++;
            event = ref3.current[ref.current] ?? entries.at(ref.current);
            if (event === undefined) return false;
            restoreEditorState(event, "end");
          } else {
            ref.current = -1;
            if (ref2.current) {
              restoreEditorState(ref2.current, "end");
              ref2.current = null;
            } else clearLexicalEditor(editor);
          }
          return true;
        },
        1
      );
    return () => {
      unregisterUpdateListener();
      unregisterArrowUp();
      unregisterArrowDown();
    };
  }, [editor, restoreEditorState, entries]);
  return null;
}
function collapseNodeSelectionToRange(isBackward) {
  var selection = $getSelection();
  if (!$isNodeSelection(selection)) return null;
  selection = selection.getNodes();
  var targetNode = isBackward ? selection[0] : selection[selection.length - 1];
  if (targetNode === undefined) return null;
  selection = targetNode.getParent();
  if (!$isElementNode(selection)) return null;
  targetNode = getIndexWithinParent(targetNode);
  isBackward = isBackward ? targetNode : targetNode + 1;
  return selection.select(isBackward, isBackward);
}
function handleCtrlWordArrowKey(event, isBackward) {
  if (!event?.ctrlKey || event.metaKey || event.altKey) return false;
  var selection = $getSelection();
  selection = $isNodeSelection(selection) ? collapseNodeSelectionToRange(isBackward) : selection;
  if (!$isRangeSelection(selection)) return false;
  event.preventDefault();
  event.stopPropagation();
  selection.modify(event.shiftKey ? "extend" : "move", isBackward, "word");
  if (!event.shiftKey) {
    collapseNodeSelectionToRange(isBackward);
  }
  return true;
}
function handleLineBoundaryKey(event, isBackward) {
  var selection = $getSelection();
  selection = $isNodeSelection(selection) ? collapseNodeSelectionToRange(isBackward) : selection;
  if (!$isRangeSelection(selection)) return false;
  event.preventDefault();
  event.stopPropagation();
  selection.modify(event.shiftKey ? "extend" : "move", isBackward, "lineboundary");
  return true;
}
function handleMoveToStart(event) {
  return !event.metaKey || event.ctrlKey || event.altKey
    ? handleCtrlWordArrowKey(event, true)
    : handleLineBoundaryKey(event, true);
}
function handleMoveToEnd(event) {
  return !event.metaKey || event.ctrlKey || event.altKey
    ? handleCtrlWordArrowKey(event, false)
    : handleLineBoundaryKey(event, false);
}
function isImeComposing(event, editor, current) {
  return (
    current || editor.isComposing() || !(!event || (!event.isComposing && event.keyCode !== 229))
  );
}
function getAnchorListItem(selection) {
  selection = selection.anchor;
  var pointNode = getPointNode(selection);
  selection =
    selection.type === "element" && $isListNode(pointNode)
      ? (getChildAtIndex(pointNode, selection.offset) ?? $getLastChildNode(pointNode))
      : $findMatchingParent(pointNode, $isListItemNode);
  return isContentListItemNode(selection) ? selection : null;
}
function $getSelectedListOrParagraphs() {
  var selection = $getSelection();
  if ($isRangeSelection(selection) && selection.isCollapsed()) {
    var blocks = getAnchorListItem(selection);
    if (blocks) return [blocks];
  }
  if (!$isRangeSelection(selection) && !$isNodeSelection(selection)) return [];
  blocks = new Set();
  for (let node of selection.getNodes()) {
    selection = $findMatchingParent(node, $isListItemNode);
    if (
      (selection = isContentListItemNode(selection)
        ? selection
        : $findMatchingParent(node, $isParagraphNode))
    )
      blocks.add(selection);
  }
  return [...blocks];
}
function selectionHasListNode(selection) {
  return (
    $isRangeSelection(selection) || $isNodeSelection(selection) ? selection.getNodes() : []
  ).some((item) => $findMatchingParent(item, $isListNode) !== null);
}
function shouldTabIndentListItem() {
  var selection = $getSelection();
  if (!$isRangeSelection(selection)) return false;
  if (!selection.isCollapsed()) return $getSelectedListOrParagraphs().some(canIndentListItem);
  var anchor = selection.anchor,
    node = getPointNode(anchor);
  if (anchor.type === "element" && $isListNode(node)) {
    node = (selection = getChildAtIndex(node, anchor.offset)) ?? $getLastChildNode(node);
    return (
      isContentListItemNode(node) &&
      node.getIndent() < 8 &&
      (selection !== null || isListItemEffectivelyEmpty(node))
    );
  }
  selection = getAnchorListItem(selection);
  if (
    !(isContentListItemNode(selection) && selection.getIndent() < 8) ||
    (!$isElementNode(node) && !$isGhostTextNode(node) && anchor.offset > 0)
  )
    return false;
  for (
    anchor =
      $isElementNode(node) && anchor.offset > 0 ? getChildAtIndex(node, anchor.offset - 1) : null;
    anchor !== null;
    anchor = anchor.getPreviousSibling()
  )
    if (hasNonGhostContent(anchor)) return false;
  for (; node && !node.is(selection);) {
    for (anchor = node.getPreviousSibling(); anchor !== null; anchor = anchor.getPreviousSibling())
      if (hasNonGhostContent(anchor)) return false;
    node = node.getParent();
  }
  return true;
}
function isPointAtNodeBoundary(point, boundaryNode, atStart) {
  var node = getPointNode(point);
  if ($isElementNode(node)) {
    if (
      !(
        atStart ? node.getChildren().slice(0, point.offset) : node.getChildren().slice(point.offset)
      ).every($isGhostTextNode)
    )
      return false;
  } else if (!$isGhostTextNode(node) && point.offset !== (atStart ? 0 : node.getTextContentSize()))
    return false;
  for (point = node; point;) {
    if (point.is(boundaryNode)) return true;
    for (
      node = atStart ? point.getPreviousSibling() : point.getNextSibling();
      node !== null;
      node = atStart ? node.getPreviousSibling() : node.getNextSibling()
    )
      if (!$isGhostTextNode(node)) return false;
    point = point.getParent();
  }
  return false;
}
function clearFullSelectionWithList(event) {
  var selection = $getSelection(),
    rootNode = $getRoot();
  if (!$isRangeSelection(selection) || selection.isCollapsed()) return false;
  var [startPoint, endPoint] = selection.isBackward()
    ? [selection.focus, selection.anchor]
    : [selection.anchor, selection.focus];
  if (
    !isPointAtNodeBoundary(startPoint, rootNode, true) ||
    !isPointAtNodeBoundary(endPoint, rootNode, false) ||
    !rootNode.getChildren().some($isListNode)
  )
    return false;
  event?.preventDefault();
  event = $createParagraphNode();
  rootNode.clear().append(event);
  rootNode.setDirection(null);
  event.selectStart();
  return true;
}
function normalizeTopLevelList(listNode) {
  if (listNode.JSC$7757_getStart() !== 1) {
    listNode.setStart(1);
  }
  var firstChild = listNode.getFirstChild();
  if ($isListItemNode(firstChild) && $isListNode(firstChild.getFirstChild())) {
    promoteNestedListItems(listNode, firstChild, true);
  } else {
    if (getChildrenSize(listNode) === 0) {
      listNode.remove();
    }
  }
}
function convertListItemToParagraph(listItem) {
  listItem.setIndent(0);
  var parentNextSibling = listItem.getParent()?.getNextSibling() ?? null,
    paragraph = $createParagraphNode(),
    selectionPoints = $getSelection(),
    key = listItem.getKey();
  selectionPoints = (
    $isRangeSelection(selectionPoints) ? [selectionPoints.anchor, selectionPoints.focus] : []
  )
    .filter((item) => item.type === "element" && item.key === key)
    .map((point) => ({
      point: point,
      offset: point.offset,
    }));
  listItem.replace(paragraph, true);
  listItem = paragraph.getNextSibling();
  if ($isListNode(listItem) && !listItem.is(parentNextSibling)) {
    normalizeTopLevelList(listItem);
  }
  parentNextSibling = paragraph.getKey();
  for (let { point: point, offset: offset } of selectionPoints)
    point.set(parentNextSibling, offset, "element");
  return paragraph;
}
function splitParagraphsAtLineBreaks() {
  for (let block of $getSelectedListOrParagraphs())
    if ($isParagraphNode(block))
      for (let child = $getLastChildNode(block); child;) {
        let previousSibling = child.getPreviousSibling();
        if ($isLineBreakNode(child)) {
          splitBlockAtLineBreak(child);
        }
        child = previousSibling;
      }
}
function indentSelectedListItems(delta) {
  var listItems = $getSelectedListOrParagraphs().filter($isListItemNode);
  for (let listItem of listItems) {
    var nextIndent = listItem.getIndent() + delta;
    if (nextIndent >= 0 && nextIndent <= 8) {
      listItem.setIndent(nextIndent);
      nextIndent = listItem.getParent();
      if (
        delta > 0 &&
        $isListNode(nextIndent) &&
        getChildrenSize(nextIndent) === 1 &&
        nextIndent.JSC$7757_getStart() !== 1
      ) {
        nextIndent.setStart(1);
      }
    }
  }
  delta = $getSelection();
  if ($isRangeSelection(delta) && delta.isCollapsed() && $isListNode(getPointNode(delta.anchor))) {
    listItems[0]?.select(0, 0);
  }
  return listItems.length > 0;
}
function removeListItemPreservingNesting(listItem, preserveEmptyParent = false) {
  var nestedList = listItem.getPreviousSibling(),
    nextSibling = listItem.getNextSibling();
  nestedList =
    $isListItemNode(nestedList) &&
    $isListNode(nestedList.getFirstChild()) &&
    $isListItemNode(nextSibling) &&
    $isListNode(nextSibling.getFirstChild())
      ? nextSibling.getFirstChild()
      : null;
  if ($isListNode(nestedList) && $isListItemNode(nextSibling)) {
    nestedList.remove(true);
    listItem.remove(preserveEmptyParent);
    nextSibling.append(nestedList);
  } else {
    listItem.remove(preserveEmptyParent);
  }
}
function mergeLists2(targetList, sourceList) {
  var lastChild = $getLastChildNode(targetList),
    firstChild = sourceList.getFirstChild();
  if (
    $isListItemNode(lastChild) &&
    $isListNode(lastChild.getFirstChild()) &&
    $isListItemNode(firstChild) &&
    $isListNode(firstChild.getFirstChild())
  ) {
    lastChild = lastChild.getFirstChild();
    let firstChild2 = firstChild.getFirstChild();
    if (
      $isListNode(lastChild) &&
      $isListNode(firstChild2) &&
      lastChild.getListType() === firstChild2.getListType()
    ) {
      mergeLists2(lastChild, firstChild2);
      firstChild.remove(true);
    }
  }
  targetList.append(...sourceList.getChildren());
  sourceList.remove(true);
  markListsDirty(targetList);
}
function removeListItemAndMergeSiblings(listItem, preserveEmptyParent = false) {
  var previousSibling = listItem.getPreviousSibling(),
    nextSibling = listItem.getNextSibling();
  removeListItemPreservingNesting(listItem, preserveEmptyParent);
  listItem =
    $isListItemNode(previousSibling) && $isListNode(previousSibling.getFirstChild())
      ? previousSibling.getFirstChild()
      : null;
  previousSibling =
    $isListItemNode(nextSibling) && $isListNode(nextSibling.getFirstChild())
      ? nextSibling.getFirstChild()
      : null;
  if (
    $isListNode(listItem) &&
    $isListNode(previousSibling) &&
    $isListItemNode(nextSibling) &&
    listItem.getListType() === previousSibling.getListType()
  ) {
    mergeLists2(listItem, previousSibling);
    removeListItemPreservingNesting(nextSibling, preserveEmptyParent);
  }
}
function insertOrMergeListBefore(targetNode, listNode, startNumber = 1) {
  var previousSibling = targetNode.getPreviousSibling();
  if ($isListNode(targetNode)) {
    if ($isListNode(previousSibling) && previousSibling.getListType() === listNode.getListType()) {
      if (listNode.JSC$7757_getStart() !== 1) {
        listNode.setStart(1);
      }
      mergeLists2(previousSibling, listNode);
    } else {
      if (listNode.JSC$7757_getStart() !== startNumber) {
        listNode.setStart(startNumber);
      }
      targetNode.insertBefore(listNode);
      markListsDirty(listNode);
    }
  } else {
    startNumber =
      $isListItemNode(previousSibling) && $isListNode(previousSibling.getFirstChild())
        ? previousSibling.getFirstChild()
        : null;
    if ($isListNode(startNumber) && startNumber.getListType() === listNode.getListType()) {
      mergeLists2(startNumber, listNode);
    } else {
      targetNode.insertBefore($createListItemNode().append(listNode));
      markListsDirty(listNode);
    }
  }
}
function promoteNestedListItems(listNode, startItem, resetStart = false) {
  var parentNode = listNode.getParent();
  if (root(parentNode) || $isListItemNode(parentNode)) {
    var startNumber =
      resetStart ||
      startItem.getPreviousSibling() ||
      !root(parentNode) ||
      listNode.getListType() !== "number"
        ? 1
        : listNode.JSC$7757_getStart();
    resetStart = listNode;
    var containerNode = root(parentNode) ? listNode : parentNode;
    if (startItem.getPreviousSibling()) {
      resetStart = $createListNode(listNode.getListType(), 1);
      for (containerNode = []; startItem !== null; startItem = startItem.getNextSibling())
        containerNode.push(startItem);
      resetStart.append(...containerNode);
      if (root(parentNode)) {
        listNode.insertAfter(resetStart);
        containerNode = resetStart;
      } else {
        listNode = $createListItemNode().append(resetStart);
        parentNode.insertAfter(listNode);
        containerNode = listNode;
      }
    } else if (resetStart.JSC$7757_getStart() !== 1) resetStart.setStart(1);
    for (var childItem of resetStart.getChildren()) {
      if (!$isListItemNode(childItem) || !$isListNode(childItem.getFirstChild())) break;
      for (let nestedList of childItem.getChildren()) {
        if (!$isListNode(nestedList)) continue;
        parentNode = $isListNode(containerNode) && nestedList.getListType() === "number";
        insertOrMergeListBefore(containerNode, nestedList, parentNode ? startNumber : 1);
        if (parentNode) {
          startNumber = 1;
        }
      }
      removeListItemPreservingNesting(childItem);
    }
    if (getChildrenSize(resetStart) === 0) {
      if ($isListNode(containerNode)) {
        containerNode.remove();
      } else {
        removeListItemAndMergeSiblings(containerNode);
      }
    } else {
      childItem = containerNode.getPreviousSibling();
      if ($isListNode(containerNode)) {
        if ($isListNode(childItem) && childItem.getListType() === containerNode.getListType()) {
          mergeLists2(childItem, containerNode);
        } else {
          if (containerNode.JSC$7757_getStart() !== startNumber) {
            containerNode.setStart(startNumber);
          }
          markListsDirty(containerNode);
        }
      } else {
        startNumber =
          $isListItemNode(childItem) && $isListNode(childItem.getFirstChild())
            ? childItem.getFirstChild()
            : null;
        if ($isListNode(startNumber) && startNumber.getListType() === resetStart.getListType()) {
          mergeLists2(startNumber, resetStart);
          removeListItemPreservingNesting(containerNode);
        } else {
          markListsDirty(resetStart);
        }
      }
    }
  }
}
function handleListForwardDelete(selection, event) {
  var pointNode = getPointNode(selection.anchor),
    anchorListItem = getAnchorListItem(selection),
    currentBlock = anchorListItem?.getNextSibling();
  if (
    anchorListItem &&
    isListItemEffectivelyEmpty(anchorListItem) &&
    $isListItemNode(currentBlock) &&
    $isListNode(currentBlock.getFirstChild())
  ) {
    var targetLeaf = findFirstLeafListItem(currentBlock);
    event?.preventDefault();
    event = anchorListItem.getParent();
    removeListItemPreservingNesting(anchorListItem);
    if ($isListNode(event)) {
      promoteNestedListItems(event, currentBlock);
    }
    targetLeaf?.selectStart();
    return true;
  }
  currentBlock =
    anchorListItem ??
    ($isParagraphNode(pointNode) ? pointNode : $findMatchingParent(pointNode, $isParagraphNode));
  if (
    !currentBlock ||
    (!anchorListItem && !hasNonGhostContent(currentBlock)) ||
    !isPointAtNodeBoundary(selection.anchor, currentBlock, false)
  )
    return false;
  for (anchorListItem = currentBlock; anchorListItem && !anchorListItem.getNextSibling();)
    anchorListItem = anchorListItem.getParent();
  anchorListItem = (anchorListItem = anchorListItem?.getNextSibling() ?? null)
    ? findFirstLeafListItem(anchorListItem)
    : null;
  if (!anchorListItem) return false;
  event?.preventDefault();
  if (hasNonGhostContent(currentBlock))
    for (targetLeaf of currentBlock.getChildren()) {
      if ($isGhostTextNode(targetLeaf)) targetLeaf.remove();
    }
  else currentBlock.clear();
  for (var child of anchorListItem.getChildren()) {
    if ($isGhostTextNode(child)) child.remove();
  }
  currentBlock.selectEnd();
  currentBlock.append(...anchorListItem.getChildren());
  targetLeaf = !anchorListItem.getPreviousSibling();
  event = anchorListItem.getParent();
  for (
    removeListItemAndMergeSiblings(anchorListItem, true);
    $isListNode(event) && getChildrenSize(event) === 0;
  ) {
    child = event.getParent();
    event.remove(true);
    if ($isListItemNode(child) && getChildrenSize(child) === 0) {
      targetLeaf = !child.getPreviousSibling();
      event = child.getParent();
      removeListItemAndMergeSiblings(child, true);
    } else event = null;
  }
  targetLeaf = targetLeaf && $isListNode(event) ? event.getFirstChild() : null;
  if (
    $isListNode(event) &&
    $isListItemNode(targetLeaf) &&
    $isListNode(targetLeaf.getFirstChild())
  ) {
    promoteNestedListItems(event, targetLeaf);
  }
  return true;
}
function handleListDeleteCharacter(isBackward, event) {
  if (clearFullSelectionWithList(event)) return true;
  var selection = $getSelection();
  if (!$isRangeSelection(selection) || !selection.isCollapsed()) return false;
  if (!isBackward) return handleListForwardDelete(selection, event);
  isBackward = getAnchorListItem(selection);
  if (!isBackward) return false;
  var isEmpty = isListItemEffectivelyEmpty(isBackward);
  if (!isEmpty && !isPointAtNodeBoundary(selection.anchor, isBackward, true)) return false;
  event?.preventDefault();
  if (isEmpty) {
    isBackward.clear();
  }
  if (isBackward.getIndent() > 0) {
    isBackward.setIndent(isBackward.getIndent() - 1);
  } else {
    convertListItemToParagraph(isBackward).selectStart();
  }
  return true;
}
function findAdjacentLineBreakNode(selection, anchorListItem) {
  selection = selection.anchor;
  var pointNode = getPointNode(selection);
  if (selection.type === "text") {
    anchorListItem =
      selection.offset === pointNode.getTextContentSize()
        ? pointNode.getNextSibling()
        : selection.offset === 0
          ? pointNode.getPreviousSibling()
          : null;
    return $isLineBreakNode(anchorListItem) ? anchorListItem : null;
  }
  if (pointNode.is(anchorListItem)) {
    pointNode = getChildAtIndex(anchorListItem, selection.offset);
    if ($isLineBreakNode(pointNode)) return pointNode;
    anchorListItem =
      selection.offset > 0 ? getChildAtIndex(anchorListItem, selection.offset - 1) : null;
    return $isLineBreakNode(anchorListItem) ? anchorListItem : null;
  }
  return null;
}
function handleListToggleShortcut(editor, event) {
  var isOrdered = event.code === "Digit7" || event.key === "7",
    isBullet = event.code === "Digit8" || event.key === "8",
    expectedModifiers = {
      shiftKey: true,
      ctrlKey: !metaKey,
      metaKey: metaKey,
    };
  if (
    (!isOrdered && !isBullet) ||
    !isModifierMatch(event, expectedModifiers) ||
    !hasRangeOrNodeSelection()
  )
    return false;
  event.preventDefault();
  var listType = isOrdered ? "number" : "bullet";
  splitParagraphsAtLineBreaks();
  event = $getSelectedListOrParagraphs();
  expectedModifiers =
    event.length > 0 &&
    event.every((item) => {
      item = $isListItemNode(item) ? item.getParent() : null;
      return $isListNode(item) && item.getListType() === listType;
    });
  isBullet = isOrdered ? INSERT_ORDERED_LIST_COMMAND : INSERT_UNORDERED_LIST_COMMAND;
  if (!expectedModifiers) {
    isOrdered = isOrdered && event[0] ? $findMatchingParent(event[0], isTopLevelListNode) : null;
    isOrdered = isOrdered?.getListType() === "number" ? isOrdered.JSC$7757_getStart() : 1;
    editor = editor.dispatchCommand(isBullet, undefined);
    if (isOrdered > 1) {
      event = $getSelectedListOrParagraphs()[0] ?? event[0];
      event = event?.isAttached() ? $findMatchingParent(event, isTopLevelListNode) : null;
      if (event?.getListType() === "number") event.setStart(isOrdered);
    }
    return editor;
  }
  [editor] = event.map(convertListItemToParagraph);
  isOrdered = $getSelection();
  if (!(
    !$isRangeSelection(isOrdered) ||
    (getPointNode(isOrdered.anchor).isAttached() && getPointNode(isOrdered.focus).isAttached())
  )) {
    editor.selectStart();
  }
  return true;
}
function convertMarkdownListPrefix(
  editor,
  {
    editorState: editorState,
    prevEditorState: prevEditorState,
    dirtyLeaves: dirtyLeaves,
    tags: tags,
  }
) {
  if (
    dirtyLeaves.size &&
    !tags.has("historic") &&
    !tags.has("paste") &&
    editor._editable &&
    !editor.isComposing()
  ) {
    var matchInfo = editorState.read(() => {
      var selection = $getSelection();
      if (!$isRangeSelection(selection) || !selection.isCollapsed()) return null;
      selection = selection.anchor;
      if (selection.type !== "text" || selection.offset < 2 || selection.offset > 5) return null;
      var textNode = dirtyLeaves.has(selection.key) ? getPointNode(selection) : null,
        prevText = textNode?.getParent(),
        prefix = textNode?.getPreviousSibling();
      if (
        !(
          $isTextNode(textNode) &&
          isSimpleText(textNode) &&
          $isParagraphNode(prevText) &&
          root(prevText.getParent())
        ) ||
        (prefix !== null && !$isLineBreakNode(prefix))
      )
        return null;
      prevText = textNode.getTextContent();
      prefix = prevText.slice(0, selection.offset);
      textNode = ORDERED_LIST_TRIGGER_REGEX.exec(prefix);
      if (!textNode && !BULLET_LIST_TRIGGER_REGEX.test(prefix)) return null;
      prevText = prevText.slice(0, selection.offset - 1) + prevText.slice(selection.offset);
      return {
        nodeKey: selection.key,
        offset: selection.offset,
        prevText: prevText,
        start: textNode ? Number(textNode[1]) : undefined,
      };
    });
    if (
      matchInfo &&
      prevEditorState.read(() => $getNodeByKey(matchInfo.nodeKey)?.getTextContent()) ===
        matchInfo.prevText
    ) {
      editor.update(
        () => {
          var textNode = $getNodeByKey(matchInfo.nodeKey),
            paragraph = textNode?.getParent();
          if ($isTextNode(textNode) && $isParagraphNode(paragraph)) {
            var lineBreak = getNextSiblings(textNode).find($isLineBreakNode);
            if (lineBreak) {
              splitBlockAtLineBreak(lineBreak);
            }
            lineBreak = textNode.getPreviousSibling();
            paragraph = $isLineBreakNode(lineBreak) ? splitBlockAtLineBreak(lineBreak) : paragraph;
            if ($isParagraphNode(paragraph)) {
              if ((lineBreak = textNode.getTextContent().slice(matchInfo.offset))) {
                textNode.setTextContent(lineBreak);
              } else {
                textNode.remove();
              }
              textNode = $createListItemNode().append(...paragraph.getChildren());
              lineBreak = matchInfo.start !== undefined ? "number" : "bullet";
              var prevList = paragraph.getPreviousSibling(),
                expectedNextStart =
                  (prevList =
                    $isListNode(prevList) && prevList.getListType() === lineBreak
                      ? prevList
                      : null) &&
                  prevList.JSC$7757_getStart() +
                    prevList.getChildren().filter(isContentListItemNode).length;
              if (!prevList || (matchInfo.start && matchInfo.start !== expectedNextStart)) {
                lineBreak = $createListNode(lineBreak, matchInfo.start).append(textNode);
                if (prevList) {
                  paragraph.clear().insertAfter(lineBreak);
                } else {
                  paragraph.replace(lineBreak);
                }
              } else {
                prevList.append(textNode);
                paragraph.remove();
              }
              textNode.selectStart();
            }
          }
        },
        {
          discrete: true,
          tag: "history-push",
        }
      );
    }
  }
}
function normalizeListNode(listNode) {
  if (getChildrenSize(listNode) === 0) {
    var parentNode = listNode.getParent();
    ($isListItemNode(parentNode) && getChildrenSize(parentNode) === 1
      ? parentNode
      : listNode
    ).remove();
  } else {
    if (listNode.getFormat() !== 0) {
      listNode.setFormat("");
    }
    if (listNode.getListType() === "check") {
      listNode.setListType("bullet");
    }
    parentNode = listNode.JSC$7757_getStart();
    var normalizedStart = Number.isFinite(parentNode) ? Math.max(1, Math.trunc(parentNode)) : 1;
    if (parentNode !== normalizedStart) {
      listNode.setStart(normalizedStart);
    }
  }
}
function normalizeListItemNode(listItem) {
  if (listItem.getFormat() !== 0) {
    listItem.setFormat("");
  }
  if (listItem.getChecked() !== undefined) {
    listItem.setChecked(undefined);
  }
  var parentNode = listItem.getParent();
  if ($isListNode(parentNode)) {
    if (getChildrenSize(listItem) > 1) {
      parentNode = listItem;
      for (var childList of listItem.getChildren()) {
        if (!$isListNode(childList)) continue;
        var wrapperItem = $createListItemNode();
        if (childList.getPreviousSibling()) {
          parentNode = parentNode.insertAfter(wrapperItem);
        } else {
          listItem.insertBefore(wrapperItem);
        }
        wrapperItem.append(childList);
      }
      if (getChildrenSize(listItem) === 0) {
        listItem.remove();
        return;
      }
    }
    if (isContentListItemNode(listItem) && listItem.getIndent() > 8) {
      listItem.setIndent(8);
    }
  } else if (parentNode)
    if (root(parentNode)) {
      childList = $createListNode("bullet");
      listItem.insertBefore(childList);
      childList.append(listItem);
    } else {
      for (wrapperItem of listItem.getChildren()) listItem.insertBefore(wrapperItem);
      listItem.remove();
    }
}
function updateOrderedListDigitClasses(editor) {
  editor.getEditorState().read(() => {
    for (let child of $getRoot().getChildren()) {
      if (!$isListNode(child) || child.getListType() !== "number") continue;
      let elementByKey = getElementByKey(editor, child.getKey());
      if (!elementByKey) continue;
      var maxNumber = child.getChildren().filter(isContentListItemNode).length;
      maxNumber = maxNumber > 0 ? child.JSC$7757_getStart() + maxNumber - 1 : 0;
      elementByKey.classList.toggle("ol-3d", maxNumber >= 100 && maxNumber < 1e3);
      elementByKey.classList.toggle("ol-4d", maxNumber >= 1e3);
    }
  });
}
function EditorListPlugin(props) {
  var [editor] = useLexicalComposerContext(),
    latestRef4 = useLatestRef4(props);
  React.useEffect(() => {
    if (hasNodes(editor, [ListNode, ListItemNode])) {
      var registerCommand = (command, handler, priority = 1) =>
          editor.registerCommand(command, handler, priority),
        handleInsertLineBreak = () => {
          a: {
            var selection = $getSelection();
            if (selectionHasListNode(selection)) {
              if ($isRangeSelection(selection) && selection.isCollapsed()) {
                let anchorListItem = getAnchorListItem(selection);
                if (isListItemEffectivelyEmpty(anchorListItem, true)) {
                  anchorListItem.clear();
                  if (anchorListItem.getIndent() === 0) {
                    convertListItemToParagraph(anchorListItem).selectStart();
                    selection = true;
                    break a;
                  }
                } else if (anchorListItem)
                  findAdjacentLineBreakNode(selection, anchorListItem)?.remove();
              } else if ($isNodeSelection(selection)) selection.getNodes().at(-1)?.selectNext();
              selection = editor.dispatchCommand(INSERT_PARAGRAPH_COMMAND, undefined);
            } else selection = false;
          }
          return selection;
        };
      updateOrderedListDigitClasses(editor);
      return mergeRegister(
        registerList(editor),
        registerNodeTransform(editor, ListNode, normalizeListNode),
        registerNodeTransform(editor, ListItemNode, normalizeListItemNode),
        registerCommand(command3, () => indentSelectedListItems(1)),
        registerCommand(OUTDENT_CONTENT_COMMAND, () => indentSelectedListItems(-1)),
        registerCommand(KEY_BACKSPACE_COMMAND, (event) => handleListDeleteCharacter(true, event)),
        registerCommand(command9, (isBackward) => handleListDeleteCharacter(isBackward)),
        registerCommand(REMOVE_TEXT_COMMAND, () => clearFullSelectionWithList()),
        registerCommand(INSERT_LINE_BREAK_COMMAND, handleInsertLineBreak),
        registerCommand(KEY_DOWN_COMMAND, (event) => handleListToggleShortcut(editor, event)),
        registerCommand(
          KEY_TAB_COMMAND,
          (event) => {
            var hasSelectedListItem = $getSelectedListOrParagraphs().some($isListItemNode);
            if (latestRef4.current.menuOpen || !hasSelectedListItem) return false;
            event.preventDefault();
            return editor.dispatchCommand(
              event.shiftKey ? OUTDENT_CONTENT_COMMAND : command3,
              undefined
            );
          },
          0
        ),
        registerCommand(
          KEY_ENTER_COMMAND,
          (event) => {
            var currentProps = latestRef4.current,
              enterToSendOnTouch = currentProps.enterToSendOnTouch,
              menuOpen = currentProps.menuOpen,
              hasNoModifiers = !event || isModifierMatch(event, {});
            if (
              !currentProps.isTouchInput ||
              !enterToSendOnTouch ||
              menuOpen ||
              !hasNoModifiers ||
              !handleInsertLineBreak()
            )
              return false;
            event?.preventDefault();
            return true;
          },
          2
        ),
        editor.registerUpdateListener((updatePayload) => {
          if (updatePayload.dirtyElements.size > 0) {
            updateOrderedListDigitClasses(editor);
          }
          convertMarkdownListPrefix(editor, updatePayload);
        })
      );
    }
  }, [editor, latestRef4]);
  return null;
}
function getCursorTextOffset() {
  var selection = $getSelection();
  if (!$isRangeSelection(selection) || !selection.isCollapsed()) return 0;
  var anchor = selection.anchor;
  selection = getPointNode(anchor);
  if ($isElementNode(selection))
    return collectTextAroundNode($getRoot(), selection.getKey(), anchor.offset).before.length;
  anchor = $isGhostTextNode(selection)
    ? 0
    : Math.min(anchor.offset, selection.getTextContentSize());
  return collectTextAroundNode($getRoot(), selection.getKey(), 0).before.length + anchor;
}
function collectTextAroundNode(rootNode, targetKey, targetOffset) {
  var beforeParts = [],
    afterParts = [],
    found = false,
    visit = (node) => {
      var isTarget = node.getKey() === targetKey,
        childLimit = isTarget ? (targetOffset ?? 0) : Infinity;
      if (isTarget && (!$isElementNode(node) || childLimit <= 0)) found = true;
      else if (!$isGhostTextNode(node))
        if ($isElementNode(node)) {
          for (
            let child = node.getFirstChild(), index = 0;
            child !== null && index < childLimit;
            child = child.getNextSibling(), index++
          ) {
            visit(child);
            if (found && targetOffset !== undefined) return;
            if ($isElementNode(child) && child.getNextSibling() !== null && !child.isInline()) {
              (found ? afterParts : beforeParts).push("\n\n");
            }
          }
          if (isTarget) {
            found = true;
          }
        } else if ((node = node.getTextContent())) (found ? afterParts : beforeParts).push(node);
    };
  visit(rootNode);
  return {
    before: beforeParts.join(""),
    after: afterParts.join(""),
    found: found,
  };
}
function commitGhostTextCompletion(editor, current, text) {
  editor.update(() => {
    var textNode = $createTextNode(text);
    textNode.setMode("normal");
    var ghostNode = current ? $getNodeByKey(current) : null;
    if (ghostNode) {
      ghostNode.replace(textNode);
    } else {
      $insertNodes([textNode]);
    }
    textNode.select();
  });
}
function upsertGhostTextCompletion(editor, current, text) {
  var nodeKey = current ? current : "";
  editor.update(() => {
    var ghostNode = current ? $getNodeByKey(current) : null;
    if (ghostNode && $isGhostTextNode(ghostNode)) ghostNode.getWritable().__text = text;
    else {
      var newGhostNode = new GhostTextNode(text);
      if (ghostNode) {
        ghostNode.replace(newGhostNode);
      } else {
        $insertNodes([newGhostNode]);
      }
      nodeKey = newGhostNode.getKey();
      ghostNode = newGhostNode;
    }
    if ((newGhostNode = ghostNode.getPreviousSibling()) && $isTextNode(newGhostNode)) {
      ghostNode = newGhostNode.getTextContent().length;
      newGhostNode.select(ghostNode, ghostNode);
    } else {
      selectPrevious(ghostNode);
    }
  });
  return nodeKey;
}
function removeGhostTextCompletion(editor, current) {
  editor.update(() => {
    var ghostNode = current ? $getNodeByKey(current) : null;
    if (ghostNode) {
      ghostNode.remove();
    }
  });
}
function consumeTypedCompletionPrefix(prevText, prevCursorOffset, current2, current22, current) {
  var prevPrefix = prevText.slice(0, prevCursorOffset);
  prevText = prevText.slice(prevCursorOffset);
  prevCursorOffset = current2.slice(0, current22);
  current2 = current2.slice(current22);
  if (prevText !== current2 || !prevCursorOffset.startsWith(prevPrefix)) return "";
  prevPrefix = prevCursorOffset.slice(prevPrefix.length);
  return current.startsWith(prevPrefix) ? current.slice(prevPrefix.length) : "";
}
function splitLineBreakBeforeDecorator(node) {
  for (node = $getLastChildNode(node); node !== null;) {
    let previousSibling = node.getPreviousSibling(),
      nextSibling = node.getNextSibling();
    if (
      $isLineBreakNode(node) &&
      $isDecoratorNode(nextSibling) &&
      nextSibling.isInline() &&
      !$isGhostTextNode(nextSibling)
    ) {
      splitBlockAtLineBreak(node);
    }
    node = previousSibling;
  }
}
function hasDistinctAnchorLabel(label, href) {
  var normalizedLabel = label.replace(/\/+$/, "");
  href = href.replace(/\/+$/, "");
  return (
    label !== "" &&
    normalizedLabel !== href &&
    normalizedLabel !== href.replace(/ /g, "%20").replace(/[()]/g, "\\$&") &&
    normalizeWwwUrl(normalizedLabel) !== href
  );
}
function hasHtmlLinkWithDistinctLabel(html) {
  if (!html) return false;
  for (let [, attrs, innerHtml] of html.matchAll(HTML_ANCHOR_TAG_REGEX)) {
    var label = innerHtml;
    html = extractAnchorHrefAttr(attrs);
    label = label
      .replace(HTML_COMMENT_REGEX, "")
      .replace(HTML_TAG_REGEX, "")
      .replace(/\s+/g, " ")
      .trim();
    if (html && HTTP_OR_MAILTO_REGEX.test(html) && hasDistinctAnchorLabel(label, html)) return true;
  }
  return false;
}
function htmlToPlainTextWithLinks(html) {
  if (!html) return "";
  html = html.replace(HTML_COMMENT_REGEX, "");
  html = html.replace(/\s+/g, " ");
  html = html.replace(HTML_ANCHOR_TAG_REGEX, (match, attrs, label) => {
    label = label
      .replace(HTML_COMMENT_REGEX, "")
      .replace(HTML_TAG_REGEX, "")
      .replace(/\s+/g, " ")
      .trim();
    return (attrs = extractAnchorHrefAttr(attrs)) &&
      HTTP_OR_MAILTO_REGEX.test(attrs) &&
      hasDistinctAnchorLabel(label, attrs)
      ? `[${label.replace(/[\\[\]]/g, "\\$&")}](${attrs.replace(/ /g, "%20").replace(/[()]/g, "\\$&")})`
      : label;
  });
  html = html.replace(OPENING_LIST_TAG_REGEX, "\n");
  html = html.replace(CLOSING_BLOCK_TAG_REGEX, "\n");
  html = html.replace(HTML_BR_TAG_REGEX, "\n");
  html = html.replace(HTML_TAG_REGEX, "");
  html = decodeHtmlEntities2(html);
  return normalizePlainTextLines(html);
}
function extractAnchorHrefAttr(attrs) {
  return (attrs = HTML_HREF_ATTR_REGEX.exec(attrs))
    ? (attrs[1] ?? attrs[2] ?? attrs[3] ?? "").trim()
    : "";
}
function decodeHtmlEntities2(text) {
  return text.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, entity) => {
    entity = entity.toLowerCase();
    if (entity[0] === "#") {
      entity = entity[1] === "x" ? parseInt(entity.slice(2), 16) : parseInt(entity.slice(1), 10);
      if (Number.isFinite(entity) && entity > 0)
        try {
          return String.fromCodePoint(entity);
        } catch {}
      return match;
    }
    return NAMED_HTML_ENTITIES.get(entity) ?? match;
  });
}
function normalizePlainTextLines(text) {
  return text
    .split("\n")
    .map((item) => item.replace(/\s+/g, " ").trim())
    .filter((item) => item !== "")
    .join("\n");
}
function getCaretPositionFromPoint(clientX, clientY, _rootElement = null) {
  var ownerDocument = getOwnerDocument(_rootElement),
    shadowRoots = _rootElement ? getDOMShadowRoots(_rootElement) : [],
    node = _rootElement !== null && shadowRoots.length > 0;
  if (node && typeof ownerDocument.caretPositionFromPoint === "function") {
    shadowRoots = ownerDocument.caretPositionFromPoint(clientX, clientY, {
      shadowRoots: shadowRoots,
    });
    var bestDy;
    if ((bestDy = shadowRoots !== null))
      a: {
        for (bestDy = shadowRoots.offsetNode; bestDy !== null;) {
          if (bestDy === _rootElement) {
            bestDy = true;
            break a;
          }
          bestDy = getComposedParentElement(bestDy);
        }
        bestDy = false;
      }
    if (bestDy)
      return {
        node: shadowRoots.offsetNode,
        offset: shadowRoots.offset,
      };
  }
  if (
    node &&
    ((node = _rootElement.getRootNode()),
    isDOMShadowRoot(node) &&
      ((node = node.elementFromPoint(clientX, clientY)),
      node !== null && _rootElement.contains(node)))
  ) {
    _rootElement = ownerDocument.createRange();
    shadowRoots = ownerDocument.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    node = null;
    var bestDx = (bestDy = Infinity);
    for (var textNode = shadowRoots.nextNode(); textNode; textNode = shadowRoots.nextNode()) {
      _rootElement.selectNodeContents(textNode);
      for (var offset of _rootElement.getClientRects()) {
        var dy =
          clientY < offset.top
            ? offset.top - clientY
            : clientY > offset.bottom
              ? clientY - offset.bottom
              : 0;
        let dx =
          clientX < offset.left
            ? offset.left - clientX
            : clientX > offset.right
              ? clientX - offset.right
              : 0;
        if (dy < bestDy || (dy === bestDy && dx < bestDx)) {
          bestDy = dy;
          bestDx = dx;
          node = textNode;
        }
      }
    }
    if (node === null) _rootElement = null;
    else {
      offset = 0;
      bestDy = shadowRoots = Infinity;
      for (bestDx = 0; bestDx <= node.length; bestDx++) {
        _rootElement.setStart(node, bestDx);
        _rootElement.collapse(true);
        dy = _rootElement.getBoundingClientRect();
        textNode =
          clientY < dy.top ? dy.top - clientY : clientY > dy.bottom ? clientY - dy.bottom : 0;
        dy = Math.abs(clientX - dy.left);
        if (textNode < shadowRoots || (textNode === shadowRoots && dy < bestDy)) {
          shadowRoots = textNode;
          bestDy = dy;
          offset = bestDx;
        }
      }
      _rootElement = {
        node: node,
        offset: offset,
      };
    }
    if (_rootElement !== null) return _rootElement;
  }
  return typeof ownerDocument.caretRangeFromPoint === "function"
    ? ((clientX = ownerDocument.caretRangeFromPoint(clientX, clientY)),
      clientX === null
        ? null
        : {
            node: clientX.startContainer,
            offset: clientX.startOffset,
          })
    : typeof ownerDocument.caretPositionFromPoint === "function"
      ? ((clientX = ownerDocument.caretPositionFromPoint(clientX, clientY)),
        clientX === null
          ? null
          : {
              node: clientX.offsetNode,
              offset: clientX.offset,
            })
      : null;
}
function $getHtmlContent(editor, selection = $getSelection()) {
  if (selection == null) {
    invariant(false, "Expected valid LexicalSelection");
  }
  return ($isRangeSelection(selection) && selection.isCollapsed()) ||
    selection.getNodes().length === 0
    ? ""
    : $generateHtmlFromNodes(editor, selection);
}
function $getLexicalContent(editor, selection = $getSelection()) {
  if (selection == null) {
    invariant(false, "Expected valid LexicalSelection");
  }
  return ($isRangeSelection(selection) && selection.isCollapsed()) ||
    selection.getNodes().length === 0
    ? null
    : JSON.stringify($generateJSONFromSelectedNodes(editor, selection));
}
function $insertDataTransferForRichText(dataTransfer, selection) {
  var clipboardExtension = ClipboardImportExtension.name;
  clipboardExtension = getExtensionDependencyByName(getActiveEditor(), clipboardExtension);
  (clipboardExtension
    ? clipboardExtension.output
    : defaultClipboardImportOutput
  ).$insertDataTransfer(dataTransfer, selection);
}
function $getDropCaret(event, editor) {
  event = getCaretPositionFromPoint(event.clientX, event.clientY, editor._rootElement);
  if (event === null) return null;
  var nearestNode = $getNearestNodeFromDOMNode(event.node);
  if (nearestNode === null) return null;
  if ($isTextNode(nearestNode)) return $getTextPointCaret(nearestNode, "next", event.offset);
  var parent = nearestNode.getParent();
  if ($isElementNode(nearestNode)) {
    let elementByKey = getElementByKey(editor, nearestNode.getKey());
    if (elementByKey === null) return null;
    editor = $getDOMSlot(nearestNode, elementByKey, editor);
    return event.node === editor.element || parent
      ? $getChildCaretAtIndex(
          ...resolveDOMSlotSelectionPoint(
            editor,
            nearestNode,
            elementByKey,
            event.node,
            event.offset
          ),
          "next"
        )
      : null;
  }
  return parent && $getChildCaretAtIndex(parent, getIndexWithinParent(nearestNode) + 1, "next");
}
function $normalizeDropCaret(caret) {
  if ($isTextPointCaret(caret))
    if (caret.offset === 0) caret = $rewindSiblingCaret(caret.getSiblingCaret());
    else if (caret.offset === caret.origin.getTextContentSize()) caret = caret.getSiblingCaret();
    else return caret;
  for (;;) {
    let parentAtCaret = caret.getParentAtCaret();
    if (parentAtCaret === null || !parentAtCaret.isInline()) return caret;
    if ($isChildCaret(caret)) caret = $rewindSiblingCaret($getSiblingCaret(parentAtCaret, "next"));
    else if (caret.getNodeAtCaret() === null) caret = $getSiblingCaret(parentAtCaret, "next");
    else return caret;
  }
}
function $doDrop(event, editor) {
  var dataTransfer = event.dataTransfer;
  if (dataTransfer === null) return false;
  a: {
    var isSameEditor = dataTransfer.getData("application/x-lexical-drag");
    if (isSameEditor) {
      try {
        var dragData = JSON.parse(isSameEditor);
      } catch {
        dragData = null;
        break a;
      }
      dragData =
        dragData !== null &&
        typeof dragData === "object" &&
        "editorKey" in dragData &&
        typeof dragData.editorKey === "string"
          ? dragData
          : null;
    } else dragData = null;
  }
  if (dragData === null) return false;
  var dropCaret = $getDropCaret(event, editor);
  if (dropCaret === null) return false;
  isSameEditor = dragData.editorKey === editor.getKey();
  var selection = $getSelection();
  if (isSameEditor) {
    if (!$isRangeSelection(selection) || selection.isCollapsed()) return false;
    let { anchor: anchor, focus: focus } = $getCaretRangeInDirection(
      $caretRangeFromSelection(selection),
      "next"
    );
    var normalizedCaret = $normalizeDropCaret(dropCaret);
    if (
      $comparePointCaretNext($normalizeDropCaret(anchor), normalizedCaret) <= 0 &&
      $comparePointCaretNext(normalizedCaret, $normalizeDropCaret(focus)) <= 0
    ) {
      event.preventDefault();
      return true;
    }
  }
  dropCaret = $normalizeCaret(dropCaret);
  dropCaret = $isTextPointCaret(dropCaret) ? $splitAtPointCaret(dropCaret) : dropCaret;
  if (dropCaret === null) return false;
  normalizedCaret = dropCaret.getFlipped();
  if (isSameEditor && $isRangeSelection(selection)) {
    selection.removeText();
  }
  selection = dropCaret.origin.isAttached() ? dropCaret : normalizedCaret;
  invariant(selection.origin.isAttached(), "$doDrop: drop position was removed by source deletion");
  selection = $setSelectionFromCaretRange($getCaretRange(selection, selection));
  $insertDataTransferForRichText(dataTransfer, selection);
  if (!isSameEditor) {
    dataTransfer = (editor = editor._rootElement) ? editor.ownerDocument : null;
    if (dataTransfer)
      a: {
        editor = dragData.editorKey;
        for (sourceEditorElement of iterLexicalEditorElements(dataTransfer)) {
          dataTransfer = getEditorPropertyFromDOMNode(sourceEditorElement);
          if (
            isLexicalEditor(dataTransfer) &&
            dataTransfer.getKey() === editor &&
            isHTMLElement(sourceEditorElement)
          )
            break a;
        }
        var sourceEditorElement = null;
      }
    else sourceEditorElement = null;
    if (sourceEditorElement !== null) {
      sourceEditorElement.dispatchEvent(
        new InputEvent("beforeinput", {
          bubbles: true,
          cancelable: true,
          inputType: "deleteByDrag",
        })
      );
    }
  }
  event.preventDefault();
  return true;
}
function $insertGeneratedNodes(style, nodes, selection) {
  if (
    !style.dispatchCommand(SELECTION_INSERT_CLIPBOARD_NODES_COMMAND, {
      nodes: nodes,
      selection: selection,
    }) &&
    (selection.insertNodes(nodes), $isRangeSelection(selection) && selection.isCollapsed())
  ) {
    style = null;
    if ((nodes = $caretFromPoint(selection.anchor, "previous")))
      if ($isTextPointCaret(nodes)) style = nodes.origin;
      else {
        nodes = $getCaretRange(nodes, $getChildCaret($getRoot(), "next").getFlipped());
        for (var format of nodes)
          if ($isTextNode(format.origin)) {
            style = format.origin;
            break;
          } else if ($isElementNode(format.origin) && !format.origin.isInline()) break;
      }
    if (
      style &&
      $isTextNode(style) &&
      ((format = style.getFormat()),
      (style = style.getStyle()),
      selection.format !== format || selection.style !== style)
    ) {
      selection.format = format;
      selection.style = style;
      selection.dirty = true;
    }
  }
}
function appendNodesToJSON(editor, $slots, node, targetNodes = []) {
  var isSelected = $slots !== null ? node.isSelected($slots) : true,
    isExcluded = $isElementNode(node) && false,
    exportingNode = node;
  if ($slots !== null && $isTextNode(exportingNode)) {
    exportingNode = $sliceSelectedTextNodeContent($slots, exportingNode);
  }
  var nodeJson = validateAndExportNodeJSON(exportingNode),
    childNodes = $isElementNode(exportingNode) ? exportingNode.getChildren() : [],
    children = nodeJson.children || [];
  if ($isTextNode(exportingNode) && exportingNode.getTextContentSize() === 0) {
    isSelected = false;
  }
  var childSelection =
    isSelected && $isNodeSelection($slots) && $isElementNode(node) ? null : $slots;
  for (let index = 0; index < childNodes.length; index++) {
    let childNode = childNodes[index],
      isChildSelected = appendNodesToJSON(editor, childSelection, childNode, children);
    if (
      !isSelected &&
      $isElementNode(node) &&
      isChildSelected &&
      node.extractWithChild(childNode, $slots)
    ) {
      isSelected = true;
    }
  }
  if (isSelected && !isExcluded && ((node = $getSlotNames(exportingNode)), node.length > 0)) {
    $slots = {};
    for (let slotName of node) {
      node = $getSlotNode(exportingNode, slotName);
      invariant(
        node !== null,
        'LexicalNode: Node %s has slot "%s" but it resolved to no node during export.',
        exportingNode.constructor.name,
        slotName
      );
      childNodes = [];
      appendNodesToJSON(editor, null, node, childNodes);
      invariant(
        childNodes.length === 1 && true,
        'LexicalNode: slot "%s" on %s did not serialize to exactly the slot value node (got %s nodes); a slot value must not be excluded from copy.',
        slotName,
        exportingNode.constructor.name,
        String(childNodes.length)
      );
      $slots[slotName] = childNodes[0];
    }
    nodeJson.$slots = $slots;
  }
  if (isSelected && !isExcluded) targetNodes.push(nodeJson);
  else for (editor = 0; editor < children.length; editor++) targetNodes.push(children[editor]);
  return isSelected;
}
function $generateJSONFromSelectedNodes(editor, selection) {
  var nodes = [],
    root = $getRoot(),
    slotFrame = $getSelectionSlotFrame(selection);
  root = ($isElementNode(slotFrame) ? slotFrame : root).getChildren();
  for (slotFrame = 0; slotFrame < root.length; slotFrame++)
    appendNodesToJSON(editor, selection, root[slotFrame], nodes);
  return {
    namespace: editor._config.namespace,
    nodes: nodes,
  };
}
async function copyToClipboard(editor, event, listClipboardPayload) {
  if (clipboardEventTimeout !== null) return false;
  if (event !== null)
    return new Promise((resolve) => {
      editor.update(() => {
        resolve(writeSelectionToClipboard(editor, event, listClipboardPayload));
      });
    });
  var rootElement = editor._rootElement,
    _window = editor._window || window,
    doc = _window.document,
    dOMSelection = getDOMSelection(_window);
  if (rootElement === null || dOMSelection === null) return false;
  var element = doc.createElement("span");
  element.style.position = "fixed";
  element.style.top = "-1000px";
  element.append(doc.createTextNode("#"));
  rootElement.append(element);
  rootElement = doc.createRange();
  rootElement.setStart(element, 0);
  rootElement.setEnd(element, 1);
  dOMSelection.removeAllRanges();
  dOMSelection.addRange(rootElement);
  return new Promise((resolve) => {
    var unregisterCommand = editor.registerCommand(
      copy,
      (copyEvent) => {
        if (objectKlassEquals(copyEvent, ClipboardEvent)) {
          unregisterCommand();
          if (clipboardEventTimeout !== null) {
            _window.clearTimeout(clipboardEventTimeout);
            clipboardEventTimeout = null;
          }
          resolve(writeSelectionToClipboard(editor, copyEvent, listClipboardPayload));
        }
        return true;
      },
      4
    );
    clipboardEventTimeout = _window.setTimeout(() => {
      unregisterCommand();
      clipboardEventTimeout = null;
      resolve(false);
    }, 50);
    doc.execCommand("copy");
    element.remove();
  });
}
function writeSelectionToClipboard(editor, event, listClipboardPayload) {
  if (listClipboardPayload === undefined) {
    var domSelection = getDOMSelection(editor._window);
    listClipboardPayload = $getSelection();
    if (!listClipboardPayload || listClipboardPayload.isCollapsed() || !domSelection) return false;
    var selectionPoints = getDOMSelectionPoints(domSelection, editor._rootElement);
    domSelection = selectionPoints.anchorNode;
    selectionPoints = selectionPoints.focusNode;
    if (
      domSelection !== null &&
      selectionPoints !== null &&
      !isSelectionWithinEditor(editor, domSelection, selectionPoints)
    )
      return false;
    listClipboardPayload = getClipboardExportData(listClipboardPayload);
  }
  event.preventDefault();
  editor = event.clipboardData;
  if (editor === null) return false;
  setLexicalClipboardDataTransfer(editor, listClipboardPayload);
  return true;
}
function getClipboardExportData(selection = $getSelection()) {
  var exportData = getActiveEditor();
  var mimeMap = (exportData = getExtensionDependencyByName(
    exportData,
    GetClipboardDataExtension.name
  ))
    ? exportData.output
    : $exportMimeType;
  exportData = {
    "text/plain": "",
  };
  for (let [mimeType, mimeHandlers] of Object.entries(mimeMap)) {
    mimeMap = mimeType;
    var exportedValue = mimeHandlers;
    if (exportedValue) {
      exportedValue = invokeExportMimeHandlers(exportedValue, selection);
      if (exportedValue !== null) {
        exportData[mimeMap] = exportedValue;
      }
    }
  }
  return exportData;
}
function setLexicalClipboardDataTransfer(dataTransfer, listClipboardPayload) {
  for (var [entry] of CLIPBOARD_MIME_SERIALIZERS) {
    let mimeType = entry;
    if (listClipboardPayload[mimeType] === undefined) {
      dataTransfer.setData(mimeType, "");
    }
  }
  for (let mime in listClipboardPayload) {
    entry = listClipboardPayload[mime];
    if (entry !== undefined) dataTransfer.setData(mime, entry);
  }
}
function invokeExportMimeHandlers(handlers, selection) {
  var invokeNext = (index) =>
    handlers[index] ? handlers[index](selection, invokeNext.bind(null, index - 1)) : null;
  return invokeNext(handlers.length - 1);
}
function invokeImportMimeHandlers(handlers, data2, selection, dataTransfer) {
  if (!handlers) return false;
  var invokeHandler = (index, currentData, currentSelection) =>
    handlers[index]
      ? handlers[index](
          currentData,
          currentSelection,
          (nextData = currentData, nextSelection = currentSelection) =>
            invokeHandler(index - 1, nextData, nextSelection),
          dataTransfer
        )
      : false;
  return invokeHandler(handlers.length - 1, data2, selection);
}
function getSortedImportMimeTypes(importConfig) {
  return Object.keys(importConfig.$importMimeType)
    .filter((item) => importConfig.$importMimeType[item] !== undefined)
    .sort((mimeA, mimeB) => {
      var priorityA = importConfig.priority[mimeA],
        priorityB = importConfig.priority[mimeB];
      return priorityA === undefined && priorityB === undefined
        ? mimeA < mimeB
          ? -1
          : mimeA > mimeB
            ? 1
            : 0
        : priorityA === undefined
          ? 1
          : priorityB === undefined
            ? -1
            : priorityA - priorityB;
    });
}
function insertDataTransferByMime(importConfig, dataTransfer, selection) {
  var data = dataTransfer.getData("text/plain");
  for (let mimeType of getSortedImportMimeTypes(importConfig)) {
    let data2 = dataTransfer.getData(mimeType);
    if (
      data2 &&
      (mimeType !== "text/html" || data2 !== data) &&
      invokeImportMimeHandlers(
        importConfig.$importMimeType[mimeType],
        data2,
        selection,
        dataTransfer
      )
    )
      return true;
  }
  return false;
}
function resolveLexicalClipboardPayload(lexicalPayload, data) {
  return lexicalPayload
    ? lexicalPayload
    : lastCopiedLexicalList &&
        data &&
        data.replaceAll("\r\n", "\n") === lastCopiedLexicalList.plain.replaceAll("\r\n", "\n")
      ? lastCopiedLexicalList.lexical
      : "";
}
function parseSerializedMentionNode(serializedNode) {
  var isResolving = serializedNode.type;
  serializedNode =
    typeof isResolving === "string" && MENTION_NODE_TYPES.has(isResolving)
      ? serializedNode.data
      : null;
  if (
    !isPlainObject4(serializedNode) ||
    typeof serializedNode.data !== "string" ||
    !serializedNode.data
  )
    return null;
  isResolving = String(serializedNode.resolving ?? "") === "true";
  try {
    let item = fromJsonString(codeiumCommonPb.ContextScopeItemSchema, serializedNode.data);
    return item.scopeItem.case
      ? isResolving
        ? {
            kind: "resolving",
            rawUri: getContextScopeItemUri(item)?.trim() ?? "",
          }
        : {
            kind: "resolved",
            item: item,
          }
      : isResolving
        ? {
            kind: "resolving",
            rawUri: "",
          }
        : null;
  } catch {
    return isResolving
      ? {
          kind: "resolving",
          rawUri: "",
        }
      : null;
  }
}
function collectMentionItemsFromJson(editorJson) {
  editorJson = editorJson?.nodes;
  if (!Array.isArray(editorJson))
    return {
      items: [],
      resolvingUris: [],
      hasResolvingNodes: false,
    };
  var items = [],
    resolvingUris = [],
    hasResolvingNodes = false,
    visitNodes = (nodes) => {
      for (let node of nodes) {
        if (!isPlainObject4(node)) continue;
        nodes = parseSerializedMentionNode(node);
        if (nodes?.kind === "resolving") {
          hasResolvingNodes = true;
          if (nodes.rawUri) {
            resolvingUris.push(nodes.rawUri);
          }
        } else {
          if (nodes?.kind === "resolved") {
            items.push(nodes.item);
          }
        }
        if (Array.isArray(node.children)) {
          visitNodes(node.children);
        }
      }
    };
  visitNodes(editorJson);
  return {
    items: items,
    resolvingUris: resolvingUris,
    hasResolvingNodes: hasResolvingNodes,
  };
}
function hasUnsupportedLexicalNodes(editorJson, editor) {
  editorJson = editorJson?.nodes;
  if (!Array.isArray(editorJson)) return true;
  var hasUnsupported = (nodes, depth) => {
    if (depth > 32) return true;
    for (let node of nodes) {
      if (!isPlainObject4(node) || typeof node.type !== "string" || !editor._nodes.has(node.type))
        return true;
      nodes = node.children;
      if (nodes !== undefined && (!Array.isArray(nodes) || hasUnsupported(nodes, depth + 1)))
        return true;
    }
    return false;
  };
  return hasUnsupported(editorJson, 0);
}
function buildListPasteNodeBuilders(editorJson, editor) {
  if (!editorJson || !hasNodes(editor, [ListNode, ListItemNode])) return null;
  editorJson = editorJson.nodes;
  var nodeBuilders = (candidateNode) =>
    isPlainObject4(candidateNode) && candidateNode.type === "list";
  if (!Array.isArray(editorJson) || !editorJson.some(nodeBuilders)) return null;
  var supportsMentions = hasMentionNodeSupport(editor),
    getListStartIndex = (listNode) => {
      var firstDirectItem = (Array.isArray(listNode.children) ? listNode.children : []).find(
        (item) => {
          var isDirectItem;
          if ((isDirectItem = isPlainObject4(item))) {
            a: {
              isDirectItem = item.children;
              if (Array.isArray(isDirectItem)) {
                item = false;
                for (nestedListChild of isDirectItem)
                  if (isPlainObject4(nestedListChild) && nestedListChild.type !== "ghost-text") {
                    if (nestedListChild.type !== "list") {
                      var nestedListChild = false;
                      break a;
                    }
                    item = true;
                  }
                nestedListChild = item;
              } else nestedListChild = false;
            }
            isDirectItem = !nestedListChild;
          }
          return isDirectItem;
        }
      );
      if (!firstDirectItem) return 1;
      firstDirectItem = firstDirectItem.value;
      return typeof firstDirectItem === "number" &&
        Number.isFinite(firstDirectItem) &&
        firstDirectItem >= 1
        ? Math.trunc(firstDirectItem)
        : normalizeListIndex(listNode.start);
    },
    createListBuilder = (listJson, itemBuilders, useStart) => {
      var listType = listJson.listType === "number" ? "number" : "bullet",
        startIndex = listType === "number" && useStart ? getListStartIndex(listJson) : 1;
      return (buildTextNodes) =>
        $createListNode(listType, startIndex).append(
          ...itemBuilders.map((item) => item(buildTextNodes))
        );
    },
    createInlineBuilder = (inlineNode) => {
      var type = inlineNode.type;
      if (type === "autolink" && Array.isArray(inlineNode.children)) {
        let autolinkText = inlineNode.children
          .map((item) => (isPlainObject4(item) && typeof item.text === "string" ? item.text : ""))
          .join("");
        return (buildAutolinkText) => buildAutolinkText(autolinkText);
      }
      if (inlineNode.children !== undefined || typeof type !== "string") return null;
      if (type === "text") {
        let plainText = typeof inlineNode.text === "string" ? inlineNode.text : "";
        return (buildPlainText) => buildPlainText(plainText);
      }
      if (type === "linebreak") return () => [$createLineBreakNode()];
      if (type === "tab") return () => [$applyNodeReplacement(new TabNode())];
      if (!supportsMentions) return null;
      var serializedMentionNode = parseSerializedMentionNode(inlineNode);
      return serializedMentionNode
        ? serializedMentionNode.kind === "resolved"
          ? () => [$createContextScopeMentionNode(serializedMentionNode.item)]
          : serializedMentionNode.rawUri
            ? (buildMentionText) => buildMentionText(serializedMentionNode.rawUri)
            : null
        : null;
    };
  editor = (inlineNodes) => {
    if (inlineNodes !== undefined && !Array.isArray(inlineNodes)) return null;
    var inlineBuilders = [];
    for (let inlineChild of inlineNodes ?? []) {
      if (!isPlainObject4(inlineChild)) return null;
      if (inlineChild.type === "ghost-text") continue;
      inlineNodes = createInlineBuilder(inlineChild);
      if (!inlineNodes) return null;
      inlineBuilders.push(inlineNodes);
    }
    return inlineBuilders;
  };
  var buildListItemBuilders = (children, depth) => {
    if (!Array.isArray(children) || depth >= 32) return null;
    var listItemBuilders = [];
    for (let listItemJson of children) {
      if (!isPlainObject4(listItemJson) || listItemJson.type !== "listitem") return null;
      var itemChildren = listItemJson.children;
      if (itemChildren !== undefined && !Array.isArray(itemChildren)) return null;
      let itemValue = normalizeListIndex(listItemJson.value),
        pendingInlineBuilders = [],
        hasAddedListItem = false;
      children = () => {
        if (pendingInlineBuilders.length) {
          var flushedBuilders = pendingInlineBuilders;
          pendingInlineBuilders = [];
          hasAddedListItem = true;
          listItemBuilders.push((buildItemText) => {
            var listItemNode = $createListItemNode();
            listItemNode.setValue(itemValue);
            return listItemNode.append(...expandNodeBuilders(flushedBuilders, buildItemText));
          });
        }
      };
      for (let childJson of itemChildren ?? []) {
        if (!isPlainObject4(childJson)) return null;
        if (childJson.type === "ghost-text") continue;
        if (childJson.type === "list") {
          children();
          itemChildren = buildListItemBuilders(childJson.children, depth + 1);
          if (!itemChildren?.length) return null;
          hasAddedListItem = true;
          if (depth + 1 > 8) listItemBuilders.push(...itemChildren);
          else {
            let nestedListBuilder = createListBuilder(childJson, itemChildren, false);
            listItemBuilders.push((buildNestedText) =>
              $createListItemNode().append(nestedListBuilder(buildNestedText))
            );
          }
          continue;
        }
        itemChildren = createInlineBuilder(childJson);
        if (!itemChildren) return null;
        pendingInlineBuilders.push(itemChildren);
      }
      children();
      if (!hasAddedListItem) {
        listItemBuilders.push(() => {
          var emptyListItemNode = $createListItemNode();
          emptyListItemNode.setValue(itemValue);
          return emptyListItemNode;
        });
      }
    }
    return listItemBuilders;
  };
  nodeBuilders = [];
  for (let topLevelNode of editorJson) {
    if (!isPlainObject4(topLevelNode)) return null;
    if (topLevelNode.type === "paragraph") {
      let paragraphBuilders = editor(topLevelNode.children);
      if (!paragraphBuilders) return null;
      nodeBuilders.push((buildParagraphText) =>
        $createParagraphNode().append(...expandNodeBuilders(paragraphBuilders, buildParagraphText))
      );
    } else if (topLevelNode.type === "list") {
      editorJson = buildListItemBuilders(topLevelNode.children, 0);
      if (!editorJson?.length) return null;
      nodeBuilders.push(createListBuilder(topLevelNode, editorJson, true));
    } else return null;
  }
  return nodeBuilders.length > 0 ? nodeBuilders : null;
}
function shouldCopyListSelection() {
  var selection = $getSelection();
  if (!$isRangeSelection(selection) || selection.isCollapsed() || !selectionHasListNode(selection))
    return false;
  var anchorListItem = $findMatchingParent(getPointNode(selection.anchor), $isListItemNode);
  return !(
    anchorListItem?.is($findMatchingParent(getPointNode(selection.focus), $isListItemNode)) &&
    selection.getTextContent().length < anchorListItem.getTextContent().length
  );
}
function buildListClipboardPayload(editor) {
  var selection = $getSelection();
  if (!$isRangeSelection(selection)) return null;
  var generatedJson = $generateJSONFromSelectedNodes(editor, selection);
  if (formatListNodesAsPlainText(generatedJson.nodes) === null) {
    {
      var nodes = generatedJson.nodes;
      var plainText = selection.getNodes()[0];
      let ancestorNode = plainText ? $findMatchingParent(plainText, $isListItemNode) : null;
      if (ancestorNode && nodes.length) {
        plainText = {
          ...ancestorNode.exportJSON(),
          children: nodes,
        };
        for (
          let parent = ancestorNode.getParent();
          $isListNode(parent) || $isListItemNode(parent);
          parent = parent.getParent()
        ) {
          plainText = {
            ...parent.exportJSON(),
            children: [plainText],
          };
          ancestorNode = parent;
        }
        nodes = $isListNode(ancestorNode) ? [plainText] : nodes;
      }
    }
  } else nodes = generatedJson.nodes;
  plainText = formatListNodesAsPlainText(nodes);
  return plainText === null
    ? null
    : {
        "text/plain": plainText,
        "text/html": $getHtmlContent(editor, selection) || "",
        ["application/x-lexical-editor"]: JSON.stringify({
          ...generatedJson,
          nodes: nodes,
        }),
      };
}
function removeSelectedTextOnCut(editor) {
  $addUpdateTag("history-push");
  var selection = $getSelection();
  if ($isRangeSelection(selection)) {
    if (!editor.dispatchCommand(REMOVE_TEXT_COMMAND, null)) {
      selection.removeText();
    }
  }
}
function restoreSelectionIfUnchanged(selection, textContent) {
  if (
    !$isRangeSelection(selection) ||
    ![$getNodeByKey(selection.anchor.key), $getNodeByKey(selection.focus.key)].every((item) =>
      item?.isAttached()
    )
  )
    return false;
  selection = selection.clone();
  if (selection.getTextContent() !== textContent) return false;
  selection.dirty = true;
  $setSelection(selection);
  return true;
}
function registerListCopyCutHandlers(editor, onError) {
  if (!hasNodes(editor, [ListNode, ListItemNode])) {
    let clearLastCopied = () => {
      lastCopiedLexicalList = null;
      return false;
    };
    return mergeRegister(
      editor.registerCommand(copy, clearLastCopied, 2),
      editor.registerCommand(CUT_COMMAND, clearLastCopied, 2)
    );
  }
  var isActive = true,
    handleCopyOrCut = (event, isCut) => {
      if (!shouldCopyListSelection()) {
        lastCopiedLexicalList = null;
        return false;
      }
      var listClipboardPayload = buildListClipboardPayload(editor);
      if (!listClipboardPayload) {
        lastCopiedLexicalList = null;
        if (!isCut) return false;
        removeSelectedTextOnCut(editor);
        event?.preventDefault();
        return true;
      }
      var cachedPayload = {
        plain: listClipboardPayload["text/plain"],
        lexical: listClipboardPayload["application/x-lexical-editor"],
      };
      if (event instanceof ClipboardEvent && event.clipboardData !== null) {
        event.preventDefault();
        lastCopiedLexicalList = cachedPayload;
        setLexicalClipboardDataTransfer(event.clipboardData, listClipboardPayload);
        if (isCut) removeSelectedTextOnCut(editor);
        return true;
      }
      if (event !== null) return false;
      lastCopiedLexicalList = cachedPayload;
      var savedSelection = $getSelection()?.clone() ?? null,
        textContent = savedSelection?.getTextContent() ?? "",
        onCopyComplete = (didCopy) => {
          if (!didCopy) {
            lastCopiedLexicalList = null;
          }
          if (isActive && savedSelection && editor._rootElement) {
            editor.update(
              () => {
                var didRestore = restoreSelectionIfUnchanged(savedSelection, textContent);
                if (didCopy && didRestore && isCut) {
                  $addUpdateTag("cut");
                  removeSelectedTextOnCut(editor);
                }
              },
              document.hasFocus()
                ? undefined
                : {
                    tag: "skip-dom-selection",
                  }
            );
          }
        };
      copyToClipboard(editor, null, listClipboardPayload)
        .then(onCopyComplete)
        .catch((error) => {
          lastCopiedLexicalList = null;
          onError(error);
          onCopyComplete(false);
        });
      return true;
    },
    unregister = mergeRegister(
      editor.registerCommand(copy, (copyEvent) => handleCopyOrCut(copyEvent, false), 2),
      editor.registerCommand(CUT_COMMAND, (cutEvent) => handleCopyOrCut(cutEvent, true), 2)
    );
  return () => {
    isActive = false;
    unregister();
  };
}
function getOrCreatePasteSelection() {
  return resolveEditableRangeSelection({
    selectRootEndIfMissing: true,
  });
}
function hasDataTransferFiles(dataTransfer) {
  return (
    (dataTransfer.files?.length ?? 0) > 0 ||
    Array.from(dataTransfer.items ?? []).some((item) => item.kind === "file")
  );
}
function getPasteOrDropDataTransfer(event) {
  return event instanceof ClipboardEvent
    ? event.clipboardData
    : typeof InputEvent !== "undefined" &&
        event instanceof InputEvent &&
        event.inputType === "insertFromDrop"
      ? (event = event.dataTransfer) && !hasDataTransferFiles(event)
        ? event
        : null
      : null;
}
export function getMentionOptionKey(option) {
  if (!option.isCategoryOption) {
    var scopeItem = option.item.scopeItem;
    if (scopeItem.case === "file" || scopeItem.case === "directory")
      if ((scopeItem = option.JSC$11344_getUri())) return scopeItem;
    return option.key.length > 0 ? option.key : undefined;
  }
}
function truncateTextAroundMatch(text, matches) {
  if (!matches?.length)
    return {
      text: text,
      matches: matches,
    };
  var firstMatch = matches.reduce((acc, item) => (item.start < acc.start ? item : acc));
  if (firstMatch.start <= 24)
    return {
      text: text,
      matches: matches,
    };
  if (text.length - firstMatch.end < 80)
    return {
      text: text,
      matches: matches,
      anchorEnd: true,
    };
  firstMatch = firstMatch.start - 24;
  var offset = firstMatch - 1;
  return {
    text: "\u2026" + text.slice(firstMatch),
    matches: matches.map((item) => ({
      start: item.start - offset,
      end: item.end - offset,
    })),
  };
}
function isElementScrolledOutOfView(element, scrollElement) {
  if (!element || !scrollElement) return false;
  scrollElement = scrollElement.getBoundingClientRect();
  if (scrollElement.height <= 0) return false;
  element = (element.querySelector("[data-hover-option-key]") ?? element).getBoundingClientRect();
  return element.bottom <= scrollElement.top || element.top >= scrollElement.bottom;
}
function matchMentionTriggerQuery(
  matchingString2,
  triggers,
  punctuation,
  allowSpaces,
  replaceableString = 75
) {
  var matchingString = RegExp;
  punctuation =
    (punctuation ? `(^|\\s|${punctuation})(` : "(^|\\s)(") + ("(?:" + triggers.join("|") + ")((?:");
  triggers =
    (triggers.length === 0 ? "" : "(?!" + triggers.join("|") + ")") +
    "[^\\s,\\*\\?\\$\\|#{}\\(\\)\\^\\[\\]\\!%'\"~=<>;]";
  var extraCharsPattern;
  if (allowSpaces) {
    extraCharsPattern = "(?:\\.[ |$]|\\s|[,\\*\\?\\$\\|#{}\\(\\)\\^\\[\\]\\!%'\"~=<>;]|)";
  } else {
    extraCharsPattern = "";
  }
  matchingString2 = new matchingString(
    punctuation + triggers + extraCharsPattern + `){0,${replaceableString}})` + ")$"
  ).exec(matchingString2);
  return matchingString2 !== null &&
    ((allowSpaces = matchingString2[1]),
    (replaceableString = matchingString2[2]),
    (matchingString = matchingString2[3]),
    replaceableString.length >= 1)
    ? {
        leadOffset: matchingString2.index + allowSpaces.length,
        matchingString: matchingString,
        replaceableString: replaceableString,
      }
    : null;
}
function getNonWhitespaceAfterCursor() {
  var selection = $getSelection();
  if (!$isRangeSelection(selection) || !selection.isCollapsed()) return "";
  selection = selection.anchor;
  if (selection.type !== "text") return "";
  var pointNode = getPointNode(selection);
  if (!$isTextNode(pointNode) || !isSimpleText(pointNode)) return "";
  selection = pointNode.getTextContent().slice(selection.offset);
  return /^\S*/.exec(selection)?.[0] ?? "";
}
function buildMultiWordMentionRegex(triggers) {
  triggers = triggers
    .map((item) => item.trim())
    .filter((item) => item.length > 0)
    .map(escapeRegExp);
  return triggers.length === 0
    ? null
    : new RegExp(
        `(^|\\s|\\(|\\{|\\[|,|\\.|\\/)(@(?:${triggers.join("|")}):(?:(?!\\s@)[^\\n]){0,1000})$`
      );
}
function matchContextMentionTrigger(
  matchingString,
  enabled,
  dismissedToken = null,
  queryMatch = [],
  stickyToken,
  textAfterCursor = ""
) {
  if (
    (queryMatch =
      (stickyToken !== undefined ? stickyToken : buildMultiWordMentionRegex(queryMatch))?.exec(
        matchingString
      ) ?? null)
  ) {
    matchingString = queryMatch[2];
    textAfterCursor = matchingString + textAfterCursor;
    return dismissedToken !== null &&
      (textAfterCursor.startsWith(dismissedToken) || dismissedToken.startsWith(textAfterCursor))
      ? {
          queryMatch: null,
          stickyToken: null,
          dismissedToken: dismissedToken,
        }
      : {
          queryMatch: {
            leadOffset: queryMatch.index + queryMatch[1].length,
            matchingString: matchingString,
            replaceableString: matchingString,
          },
          stickyToken: matchingString,
          dismissedToken: null,
        };
  }
  queryMatch = matchMentionTriggerQuery(matchingString, ["@"], "[\\(\\{\\[\\,\\./]", false, 1e3);
  stickyToken = null;
  if (
    enabled &&
    ((matchingString = matchMentionTriggerQuery(
      matchingString,
      ["@"],
      "[\\(\\{\\[\\,\\./]",
      true,
      1e3
    )),
    matchingString?.matchingString.startsWith("conversation:"))
  ) {
    enabled = matchingString.replaceableString;
    textAfterCursor = enabled + textAfterCursor;
    if (
      dismissedToken !== null &&
      (textAfterCursor.startsWith(dismissedToken) || dismissedToken.startsWith(textAfterCursor))
    )
      return {
        queryMatch: null,
        stickyToken: null,
        dismissedToken: dismissedToken,
      };
    stickyToken = enabled;
    queryMatch = matchingString;
  }
  if (queryMatch) {
    queryMatch.matchingString = queryMatch.replaceableString;
  }
  return {
    queryMatch: queryMatch,
    stickyToken: stickyToken,
    dismissedToken: null,
  };
}
function deduplicateMentionOptions(options) {
  var set = new Set();
  return options.filter((item) => {
    item = getMentionOptionKey(item);
    if (item === undefined) return true;
    if (set.has(item)) return false;
    set.add(item);
    return true;
  });
}
function isSelfDebouncedMentionQuery(current2, enabled, selfDebouncedTriggers) {
  if (enabled && current2.startsWith("conversation:")) return true;
  enabled = current2.indexOf(":");
  return enabled <= 0 ? false : selfDebouncedTriggers.has(current2.slice(0, enabled));
}
function useMentionOptionsQuery(current, enabled = false) {
  var recordError = useRecordError(),
    [options, setOptions] = React.useState([]),
    [isLoading, setIsLoading] = React.useState(false),
    [hasMore, setHasMore] = React.useState(false),
    ref = React.useRef(false),
    undefinedRef = React.useRef(undefined),
    ref2 = React.useRef(0),
    ref3 = React.useRef([]),
    ref4 = React.useRef(false),
    undefinedRef2 = React.useRef(),
    undefinedRef3 = React.useRef(),
    undefinedRef4 = React.useRef(),
    ref5 = React.useRef(false),
    ref6 = React.useRef(null),
    hasOptionsRef = React.useRef(false),
    ref7 = React.useRef([]),
    triggeredCategoryRef = React.useRef(null),
    selfDebouncedTriggers = React.useMemo(() => {
      var set = new Set(),
        visibleCategories = current.getInstantState?.("")?.visibleCategories ?? [];
      for (let category of visibleCategories) {
        if (
          category.isCategoryOption &&
          typeof category.trigger === "string" &&
          (category.supportsMultiWord || category.isSelfDebounced) &&
          typeof category.trigger === "string"
        )
          set.add(category.trigger);
      }
      return set;
    }, [current]),
    updateOptions = React.useCallback((current) => {
      hasOptionsRef.current = current.length > 0;
      ref7.current = current;
      setOptions(current);
    }, []),
    clearQueryTimeout = React.useCallback(() => {
      if (undefinedRef3.current) {
        clearTimeout(undefinedRef3.current);
        undefinedRef3.current = undefined;
      }
    }, []),
    clearLoadingDelay = React.useCallback(() => {
      if (undefinedRef4.current) {
        clearTimeout(undefinedRef4.current);
        undefinedRef4.current = undefined;
      }
    }, []),
    appendResults = React.useCallback((reqId, newOptions) => {
      if (reqId === ref2.current) {
        ref3.current = deduplicateMentionOptions([...ref3.current, ...newOptions]);
      }
    }, []),
    flushResults = React.useCallback(
      (targetRequestId, isSettled) => {
        if (targetRequestId === ref2.current) {
          if (isSettled) {
            ref4.current = true;
          }
          targetRequestId = ref4.current;
          isSettled = ref3.current;
          if (!hasOptionsRef.current || targetRequestId) {
            updateOptions(isSettled);
            if (targetRequestId || isSettled.length > 0) {
              clearQueryTimeout();
              clearLoadingDelay();
              setIsLoading(false);
            }
          }
          if (targetRequestId) {
            ref5.current = true;
          }
        }
      },
      [clearQueryTimeout, clearLoadingDelay, updateOptions]
    ),
    executeQuery = React.useCallback(
      (query) => {
        var requestId = ref2.current + 1;
        ref2.current = requestId;
        ref3.current = [];
        ref4.current = false;
        ref.current = false;
        undefinedRef.current = undefined;
        setHasMore(false);
        clearQueryTimeout();
        clearLoadingDelay();
        if (query !== "") {
          if (
            enabled &&
            query.startsWith("conversation:") &&
            !hasOptionsRef.current &&
            ref5.current
          ) {
            undefinedRef4.current = setTimeout(() => {
              undefinedRef4.current = undefined;
              setIsLoading(true);
            }, 150);
          } else {
            setIsLoading(true);
          }
          undefinedRef3.current = setTimeout(() => {
            undefinedRef3.current = undefined;
            flushResults(requestId, true);
          }, 1e4);
        } else {
          setIsLoading(false);
        }
        current
          .getOptions({
            requestId: requestId,
            query: query,
          })
          .then((result) => {
            if (requestId === ref2.current) {
              ref3.current = deduplicateMentionOptions([...result, ...ref3.current]);
              flushResults(requestId, query === "");
            }
          })
          .catch((error) => {
            if (requestId === ref2.current) {
              clearQueryTimeout();
              clearLoadingDelay();
              setIsLoading(false);
            }
            recordError(uiErrorIds.MENTION_QUERY_FAILED, error);
          });
      },
      [current, enabled, clearQueryTimeout, clearLoadingDelay, flushResults, recordError]
    ),
    refreshOptions = React.useCallback(
      (current2) => {
        if (current2 !== ref6.current) {
          ref6.current = current2;
          var instantState = current.getInstantState?.(current2);
          if (instantState) {
            var didCategoryChange = instantState.triggeredCategory !== triggeredCategoryRef.current;
            triggeredCategoryRef.current = instantState.triggeredCategory;
            if (didCategoryChange) {
              ref2.current += 1;
              ref3.current = [];
              ref4.current = false;
              ref5.current = false;
              ref.current = false;
              undefinedRef.current = undefined;
              setHasMore(false);
            }
            let inlineItems = instantState.inlineItems;
            didCategoryChange =
              didCategoryChange || current2 === ""
                ? []
                : ref7.current.filter(
                    (item) =>
                      !item.isCategoryOption && (inlineItems === undefined || !item.isInlineOption)
                  );
            updateOptions([
              ...instantState.visibleCategories,
              ...(inlineItems ?? []),
              ...didCategoryChange,
            ]);
          }
          if (undefinedRef2.current) {
            clearTimeout(undefinedRef2.current);
            undefinedRef2.current = undefined;
          }
          if (
            current2 === "" ||
            isSelfDebouncedMentionQuery(current2, enabled, selfDebouncedTriggers)
          ) {
            executeQuery(current2);
          } else {
            ref2.current += 1;
            ref.current = false;
            undefinedRef.current = undefined;
            setHasMore(false);
            setIsLoading(true);
            undefinedRef2.current = setTimeout(() => {
              undefinedRef2.current = undefined;
              executeQuery(current2);
            }, 300);
          }
        }
      },
      [executeQuery, enabled, current, selfDebouncedTriggers, updateOptions]
    ),
    ref8 = React.useRef(current);
  React.useEffect(() => {
    if (ref8.current !== current) {
      ref8.current = current;
      var pendingQuery = ref6.current;
      if (pendingQuery !== null) {
        ref6.current = null;
        refreshOptions(pendingQuery);
      }
    }
  }, [current, refreshOptions]);
  var reset = React.useCallback(() => {
      updateOptions([]);
      setIsLoading(false);
      setHasMore(false);
      ref.current = false;
      undefinedRef.current = undefined;
      ref6.current = null;
      triggeredCategoryRef.current = null;
      ref2.current += 1;
      ref3.current = [];
      ref4.current = false;
      ref5.current = false;
      if (undefinedRef2.current) {
        clearTimeout(undefinedRef2.current);
        undefinedRef2.current = undefined;
      }
      clearQueryTimeout();
      clearLoadingDelay();
    }, [clearQueryTimeout, clearLoadingDelay, updateOptions]),
    loadMore = React.useCallback(() => {
      var loadMoreFn = undefinedRef.current;
      if (hasMore && !isLoading && !ref.current && loadMoreFn) {
        var loadMoreRequestId = ref2.current;
        ref.current = true;
        setIsLoading(true);
        loadMoreFn()
          .then((result) => {
            if (loadMoreRequestId === ref2.current) {
              undefinedRef.current = result.loadMore;
              setHasMore(!!result.loadMore);
              appendResults(loadMoreRequestId, result.options);
              flushResults(loadMoreRequestId, true);
            }
          })
          .catch((error) => {
            recordError(uiErrorIds.MENTION_QUERY_FAILED, error);
          })
          .finally(() => {
            if (loadMoreRequestId === ref2.current) {
              ref.current = false;
              setIsLoading(false);
            }
          });
      }
    }, [appendResults, flushResults, hasMore, isLoading, recordError]);
  React.useEffect(
    () => () => {
      if (undefinedRef2.current) {
        clearTimeout(undefinedRef2.current);
      }
      if (undefinedRef3.current) {
        clearTimeout(undefinedRef3.current);
      }
      if (undefinedRef4.current) {
        clearTimeout(undefinedRef4.current);
      }
    },
    []
  );
  React.useEffect(() => {
    var subscription = current.onDidQueryResultsUpdate((queryUpdate) => {
      if (queryUpdate.requestId === ref2.current) {
        if (queryUpdate.replace) {
          ref3.current = deduplicateMentionOptions(queryUpdate.additionalResults);
        } else {
          appendResults(queryUpdate.requestId, queryUpdate.additionalResults);
        }
        if (queryUpdate.settled === false) {
          updateOptions(ref3.current);
          clearLoadingDelay();
          setIsLoading(true);
        } else {
          undefinedRef.current = queryUpdate.loadMore;
          setHasMore(!!queryUpdate.loadMore);
          flushResults(queryUpdate.requestId, true);
        }
      }
    });
    return () => {
      subscription.dispose();
    };
  }, [current, appendResults, flushResults, clearLoadingDelay, updateOptions]);
  return {
    options: options,
    isLoading: isLoading,
    hasMore: hasMore,
    loadMore: loadMore,
    refreshOptions: refreshOptions,
    reset: reset,
    hasOptionsRef: hasOptionsRef,
  };
}
function _matchesPrefix2(ignoreCase, prefix, target) {
  return !target || target.length < prefix.length
    ? null
    : (ignoreCase ? startsWithIgnoreCase2(target, prefix) : target.indexOf(prefix) === 0)
      ? prefix.length > 0
        ? [
            {
              start: 0,
              end: prefix.length,
            },
          ]
        : []
      : null;
}
function initTable() {
  var table = [],
    row = [];
  for (var c = 0; c <= 128; c++) row[c] = 0;
  for (c = 0; c <= 128; c++) table.push(row.slice(0));
}
function hash(value) {
  return doHash(value, 0);
}
function doHash(value, hashVal) {
  switch (typeof value) {
    case "object":
      return value === null
        ? hashCombine(349, hashVal)
        : Array.isArray(value)
          ? arrayHash(value, hashVal)
          : objectHash(value, hashVal);
    case "string":
      return stringHash(value, hashVal);
    case "boolean":
      return hashCombine(value ? 433 : 863, hashVal);
    case "number":
      return hashCombine(value, hashVal);
    case "undefined":
      return hashCombine(937, hashVal);
    default:
      return hashCombine(617, hashVal);
  }
}
function hashCombine(value, hashVal) {
  return ((hashVal << 5) - hashVal + value) | 0;
}
function stringHash(str, hashVal) {
  hashVal = hashCombine(149417, hashVal);
  for (let c = 0, length = str.length; c < length; c++)
    hashVal = hashCombine(str.charCodeAt(c), hashVal);
  return hashVal;
}
function arrayHash(value, hashVal) {
  hashVal = hashCombine(104579, hashVal);
  return value.reduce((acc, item) => doHash(item, acc), hashVal);
}
function objectHash(obj, hashVal) {
  hashVal = hashCombine(181387, hashVal);
  return Object.keys(obj)
    .sort()
    .reduce((acc, item) => {
      acc = stringHash(item, acc);
      return doHash(obj[item], acc);
    }, hashVal);
}
function scoreFuzzy2(target, normalized, normalizedLowercase, allowNonContiguousMatches) {
  if (!target || !normalized) return NO_SCORE;
  var length = target.length,
    length2 = normalized.length;
  if (length < length2) return NO_SCORE;
  var targetLower = target.toLowerCase(),
    scores = [],
    matches = [];
  for (let row = 0; row < length2; row++) {
    let rowOffset = row * length,
      prevRowOffset = rowOffset - length,
      hasPreviousRow = row > 0,
      queryChar = normalized[row],
      queryCharLower = normalizedLowercase[row];
    for (let col = 0; col < length; col++) {
      var prevMatches = col > 0;
      let cellIndex = rowOffset + col;
      var leftScore = cellIndex - 1,
        charScore = prevRowOffset + col - 1;
      leftScore = prevMatches ? scores[leftScore] : 0;
      let diagScore = hasPreviousRow && prevMatches ? scores[charScore] : 0;
      prevMatches = hasPreviousRow && prevMatches ? matches[charScore] : 0;
      if (!diagScore && hasPreviousRow) charScore = 0;
      else {
        charScore = 0;
        var targetCharLower = targetLower[col];
        if (
          queryCharLower === targetCharLower ||
          !(
            (queryCharLower !== "/" && queryCharLower !== "\\") ||
            (targetCharLower !== "/" && targetCharLower !== "\\")
          )
        ) {
          charScore += 1;
          if (prevMatches > 0)
            charScore += Math.min(prevMatches, 3) * 6 + Math.max(0, prevMatches - 3) * 3;
          if (queryChar === target[col]) charScore += 1;
          if (col === 0) charScore += 8;
          else {
            b: switch (target.charCodeAt(col - 1)) {
              case 47:
              case 92:
                targetCharLower = 5;
                break b;
              case 95:
              case 45:
              case 46:
              case 32:
              case 39:
              case 34:
              case 58:
                targetCharLower = 4;
                break b;
              default:
                targetCharLower = 0;
            }
            if (targetCharLower) {
              charScore += targetCharLower;
            } else {
              targetCharLower = target.charCodeAt(col);
              if (
                (targetCharLower = 65 <= targetCharLower && targetCharLower <= 90) &&
                prevMatches === 0
              ) {
                charScore += 2;
              }
            }
          }
        }
      }
      if (
        charScore &&
        diagScore + charScore >= leftScore &&
        (allowNonContiguousMatches ||
          hasPreviousRow ||
          targetLower.startsWith(normalizedLowercase, col))
      ) {
        matches[cellIndex] = prevMatches + 1;
        scores[cellIndex] = diagScore + charScore;
      } else {
        matches[cellIndex] = 0;
        scores[cellIndex] = leftScore;
      }
    }
  }
  target = [];
  normalized = length2 - 1;
  for (normalizedLowercase = length - 1; normalized >= 0 && normalizedLowercase >= 0;) {
    if (matches[normalized * length + normalizedLowercase] !== 0) {
      target.push(normalizedLowercase);
      normalized--;
    }
    normalizedLowercase--;
  }
  return [scores[length2 * length - 1], target.reverse()];
}
function computeFuzzyScoreCacheKey(label, description, allowNonContiguousMatches, query) {
  return hash({
    [query.normalized]: {
      values: (query.values ? query.values : [query]).map((item) => ({
        value: item.normalized,
        expectContiguousMatch: item.expectContiguousMatch,
      })),
      label: label,
      description: description,
      allowNonContiguousMatches: allowNonContiguousMatches,
    },
  });
}
export function scoreItemFuzzy(item, query, allowNonContiguousMatches, accessor, cache) {
  if (!item || !query.normalized) return NO_ITEM_SCORE;
  var itemLabel = accessor.getItemLabel(item);
  if (!itemLabel) return NO_ITEM_SCORE;
  var itemDescription = accessor.getItemDescription(item),
    fuzzyScoreCacheKey = computeFuzzyScoreCacheKey(
      itemLabel,
      itemDescription,
      allowNonContiguousMatches,
      query
    ),
    score2 = cache[fuzzyScoreCacheKey];
  if (score2) return score2;
  item = accessor.getItemPath(item);
  accessor = !item || !query.containsPathSeparator;
  if ((score2 = item)) {
    if (isLinux2) score2 = query.pathNormalized === item;
    else {
      score2 = query.pathNormalized;
      score2 = score2.length === item.length && compareSubstringIgnoreCase2(score2, item) === 0;
    }
  }
  if (score2)
    allowNonContiguousMatches = {
      score: 262144,
      labelMatch: [
        {
          start: 0,
          end: itemLabel.length,
        },
      ],
      descriptionMatch: itemDescription
        ? [
            {
              start: 0,
              end: itemDescription.length,
            },
          ]
        : undefined,
    };
  else if (query.values && query.values.length > 1)
    a: {
      query = query.values;
      score2 = 0;
      let labelMatches = [],
        descriptionMatches = [];
      for (let queryPart of query) {
        let {
          score: score,
          labelMatch: labelMatch,
          descriptionMatch: descriptionMatch,
        } = doScoreItem(
          itemLabel,
          itemDescription,
          item,
          queryPart,
          accessor,
          allowNonContiguousMatches
        );
        if (score === 0) {
          allowNonContiguousMatches = NO_ITEM_SCORE;
          break a;
        }
        score2 += score;
        if (labelMatch) {
          labelMatches.push(...labelMatch);
        }
        if (descriptionMatch) {
          descriptionMatches.push(...descriptionMatch);
        }
      }
      allowNonContiguousMatches = {
        score: score2,
        labelMatch: normalizeMatches(labelMatches),
        descriptionMatch: normalizeMatches(descriptionMatches),
      };
    }
  else
    allowNonContiguousMatches = doScoreItem(
      itemLabel,
      itemDescription,
      item,
      query,
      accessor,
      allowNonContiguousMatches
    );
  return (cache[fuzzyScoreCacheKey] = allowNonContiguousMatches);
}
function doScoreItem(
  itemLabel,
  itemDescription,
  item,
  query,
  preferLabelOnly,
  allowNonContiguousMatches
) {
  if (preferLabelOnly || !itemDescription) {
    let [labelScore, labelPositions] = scoreFuzzy2(
      itemLabel,
      query.normalized,
      query.normalizedLowercase,
      allowNonContiguousMatches && !query.expectContiguousMatch
    );
    if (labelScore) {
      itemDescription = matchesPrefix(query.normalized, itemLabel);
      return {
        score:
          (itemDescription
            ? 131072 + Math.round((query.normalized.length / itemLabel.length) * 100)
            : 65536) + labelScore,
        labelMatch: itemDescription || createMatches(labelPositions),
      };
    }
  }
  if (itemDescription) {
    preferLabelOnly = itemDescription;
    if (item) {
      preferLabelOnly = `${itemDescription}${sep}`;
    }
    let length = preferLabelOnly.length,
      [score, combinedPositions] = scoreFuzzy2(
        `${preferLabelOnly}${itemLabel}`,
        query.normalized,
        query.normalizedLowercase,
        allowNonContiguousMatches && !query.expectContiguousMatch
      );
    if (score) {
      let labelMatch = [],
        descriptionMatch = [];
      createMatches(combinedPositions).forEach((item) => {
        if (item.start < length && item.end > length) {
          labelMatch.push({
            start: 0,
            end: item.end - length,
          });
          descriptionMatch.push({
            start: item.start,
            end: length,
          });
        } else {
          if (item.start >= length) {
            labelMatch.push({
              start: item.start - length,
              end: item.end - length,
            });
          } else {
            descriptionMatch.push(item);
          }
        }
      });
      return {
        score: score,
        labelMatch: labelMatch,
        descriptionMatch: descriptionMatch,
      };
    }
  }
  return NO_ITEM_SCORE;
}
function createMatches(offsets) {
  var matches = [];
  if (!offsets) return matches;
  for (let start of offsets)
    if (currentMatch && currentMatch.end === start) currentMatch.end += 1;
    else {
      var currentMatch = {
        start: start,
        end: start + 1,
      };
      matches.push(currentMatch);
    }
  return matches;
}
function normalizeMatches(matches) {
  matches = matches.sort((matchA, matchB) => matchA.start - matchB.start);
  var mergedMatches = [],
    currentMatch = undefined;
  for (let match of matches) {
    if (!currentMatch || currentMatch.end < match.start || match.end < currentMatch.start) {
      currentMatch = match;
      mergedMatches.push(match);
    } else {
      currentMatch.start = Math.min(currentMatch.start, match.start);
      currentMatch.end = Math.max(currentMatch.end, match.end);
    }
  }
  return mergedMatches;
}
export function prepareQuery(original) {
  if (typeof original !== "string") {
    original = "";
  }
  var originalLowercase = original.toLowerCase(),
    {
      pathNormalized: pathNormalized,
      normalized: normalized,
      normalizedLowercase: normalizedLowercase,
    } = normalizeQuery(original),
    containsPathSeparator = pathNormalized.indexOf(sep) >= 0;
  var expectContiguousMatch = original;
  expectContiguousMatch =
    expectContiguousMatch.startsWith('"') && expectContiguousMatch.endsWith('"');
  var values = undefined,
    expectContiguousMatch2 = original.split(" ");
  if (expectContiguousMatch2.length > 1)
    for (let original of expectContiguousMatch2) {
      expectContiguousMatch2 = original.startsWith('"') && original.endsWith('"');
      let {
        pathNormalized: pathNormalized,
        normalized: normalized,
        normalizedLowercase: normalizedLowercase,
      } = normalizeQuery(original);
      if (normalized) {
        values ||= [];
        values.push({
          original: original,
          originalLowercase: original.toLowerCase(),
          pathNormalized: pathNormalized,
          normalized: normalized,
          normalizedLowercase: normalizedLowercase,
          expectContiguousMatch: expectContiguousMatch2,
        });
      }
    }
  return {
    original: original,
    originalLowercase: originalLowercase,
    pathNormalized: pathNormalized,
    normalized: normalized,
    normalizedLowercase: normalizedLowercase,
    values: values,
    containsPathSeparator: containsPathSeparator,
    expectContiguousMatch: expectContiguousMatch,
  };
}
function normalizeQuery(pathNormalized) {
  pathNormalized = isWindows3
    ? pathNormalized.replace(/\//g, sep)
    : pathNormalized.replace(/\\/g, sep);
  var normalized = pathNormalized.replace(/[\*\u2026\s"]/g, "");
  return {
    pathNormalized: pathNormalized,
    normalized: normalized,
    normalizedLowercase: normalized.toLowerCase(),
  };
}
export function filterAndSortContextItems(items, query, cache, allowNonContiguousMatches) {
  var preparedQuery = prepareQuery(query);
  items = distinct(items, (entry) => {
    var uri = entry.JSC$11344_getUri();
    return uri ? uri : toJsonString(codeiumCommonPb.ContextScopeItemSchema, entry.item);
  }).map((item) => {
    item.groupLabel = undefined;
    item.hasSeparatorBefore = undefined;
    item.sectionHeader = undefined;
    var itemScore = scoreItemFuzzy(
        item,
        preparedQuery,
        allowNonContiguousMatches,
        CONTEXT_ITEM_FUZZY_ACCESSOR,
        cache
      ),
      sourceLabelScore = scoreItemFuzzy(
        item,
        preparedQuery,
        allowNonContiguousMatches,
        CONTEXT_SOURCE_LABEL_ACCESSOR,
        cache
      );
    item.queryMatches = {
      label: itemScore.labelMatch,
      description: itemScore.descriptionMatch,
    };
    return {
      item: item,
      score: Math.max(itemScore.score, sourceLabelScore.score >> 2),
    };
  });
  return (query.length > 0 ? items.filter((item) => item.score > 0) : items)
    .sort((scoredA, scoredB) => scoredB.score - scoredA.score)
    .map((item) => item.item);
}
function buildSlashCommandOptions(items) {
  return items.map((item) => {
    if (isMessage(item, cortexPb.McpPromptSpecSchema))
      return new ContextScopeOption(
        create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "mcpPrompt",
            value: {
              serverName: item.serverName,
              name: item.name,
              description: item.description,
              arguments: item.arguments,
              messages: [],
            },
          },
        })
      );
    if (isMessage(item, SlashCommandDefinitionSchema)) {
      var subtitle = item.info?.plugin?.displayName || item.info?.plugin?.name;
      return new ContextScopeOption(
        create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "slashCommand",
            value: {
              info: item.info,
              argumentValues: {},
            },
          },
        }),
        [],
        item.description,
        item.title,
        item.info?.icon || item.info?.logo ? (
          <LogoOrSymbolIcon icon={item.info?.icon} logo={item.info?.logo} size={14} />
        ) : undefined,
        subtitle,
        subtitle
          ? {
              subtitle: subtitle,
              description: item.description || item.info?.modelFacingText,
            }
          : undefined
      );
    }
    if (isMessage(item, cortexPb.WorkflowSpecSchema)) {
      subtitle =
        item.name === "btw" ? (
          <SymbolIcon name="chat_add_on" size={14} />
        ) : item.icon || item.logo ? (
          <LogoOrSymbolIcon icon={item.icon} logo={item.logo} size={14} />
        ) : undefined;
      return new ContextScopeOption(
        create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "recipe",
            value: create(codeiumCommonPb.RecipeScopeItemSchema, {
              recipeId: item.path,
              title: item.name,
              description: item.description,
              systemPrompt: item.content,
              uri: createFileUri(item.path).toString(),
            }),
          },
        }),
        [],
        item.description,
        item.name,
        subtitle
      );
    }
    throw Error(`Unknown SlashCommandItem type: ${item}`);
  });
}
function useSlashCommandOptions({ items: items, refetchIfStale: refetchIfStale }) {
  var [query, setQuery] = React.useState(null),
    commandState = React.useMemo(
      () => ({
        options: buildSlashCommandOptions(items),
        fuzzyCache: {},
      }),
      [items]
    ),
    options = React.useMemo(
      () =>
        query === null
          ? []
          : filterAndSortContextItems(commandState.options, query, commandState.fuzzyCache, false),
      [commandState, query]
    ),
    ref = React.useRef(false);
  React.useEffect(() => {
    var current = query !== null;
    if (current && !ref.current) {
      refetchIfStale?.();
    }
    ref.current = current;
  }, [query, refetchIfStale]);
  var queryItems = React.useCallback((queryText) => {
    setQuery(
      queryText === null ? null : queryText.startsWith("/") ? queryText.substring(1) : queryText
    );
  }, []);
  return {
    options: options,
    queryItems: queryItems,
  };
}
function LexicalComposer({ initialConfig: initialConfig, children: children }) {
  var value = React.useMemo(() => {
    var theme = initialConfig.theme,
      onError = initialConfig.onError,
      onWarn = initialConfig.onWarn,
      editorState = initialConfig.editorState,
      lexicalComposerContext = createLexicalComposerContext(theme),
      editor = createEditor({
        editable: initialConfig.editable,
        html: initialConfig.html,
        namespace: initialConfig.namespace,
        nodes: initialConfig.nodes,
        onError: (error) => onError(error, editor),
        ...(onWarn
          ? {
              onWarn: (warning) => onWarn(warning, editor),
            }
          : {}),
        theme: theme,
      });
    initializeEditor(editor, editorState);
    return [editor, lexicalComposerContext];
  }, []);
  useLayoutEffectImpl(() => {
    var editable = initialConfig.editable,
      [composerEditor] = value;
    setEditable(composerEditor, editable !== undefined ? editable : true);
  }, []);
  return (
    <LexicalComposerContext.Provider value={value}>{children}</LexicalComposerContext.Provider>
  );
}
function initializeEditor(editor, editorState) {
  if (editorState !== null)
    if (editorState === undefined)
      editor.update(() => {
        var root = $getRoot();
        if (root.isEmpty()) {
          let paragraph = $createParagraphNode();
          root.append(paragraph);
          root = editor._rootElement;
          let activeElement = CAN_USE_DOM && root !== null ? getActiveElement(root) : null;
          if ($getSelection() !== null || (activeElement !== null && activeElement === root)) {
            paragraph.select();
          }
        }
      }, HISTORY_MERGE_OPTIONS);
    else if (editorState !== null)
      switch (typeof editorState) {
        case "string":
          let editorState2 = parseEditorState(editor, editorState);
          editor.setEditorState(editorState2, HISTORY_MERGE_OPTIONS);
          break;
        case "object":
          editor.setEditorState(editorState, HISTORY_MERGE_OPTIONS);
          break;
        case "function":
          editor.update(() => {
            if ($getRoot().isEmpty()) {
              editorState(editor);
            }
          }, HISTORY_MERGE_OPTIONS);
      }
}
function mergeRefs(...refs) {
  return (current) => {
    for (let currentRef of refs) {
      if (typeof currentRef === "function") currentRef(current);
      else if (currentRef != null) currentRef.current = current;
    }
  };
}
function $canShowPlaceholder(isComposing) {
  isComposing = isComposing ? false : $getRoot().getTextContent() === "";
  if (!isComposing) return false;
  isComposing = $getRoot().getChildren();
  var length = isComposing.length;
  if (length > 1) return false;
  for (let d = 0; d < length; d++) {
    var node = isComposing[d];
    if ($isDecoratorNode(node)) return false;
    if ($isElementNode(node)) {
      if (!$isParagraphNode(node) || node.__indent !== 0) return false;
      node = node.getChildren();
      let length = node.length;
      for (let g = 0; g < length; g++) if (!$isTextNode(node[g])) return false;
    }
  }
  return true;
}
function $canShowPlaceholderCurry(isComposing) {
  return () => $canShowPlaceholder(isComposing);
}
function useCanShowPlaceholder(editor) {
  var [canShowPlaceholder, setCanShowPlaceholder] = React.useState(() =>
    editor.read("latest", $canShowPlaceholderCurry(editor.isComposing()))
  );
  useLayoutEffectImpl(() => {
    function updatePlaceholder() {
      var nextCanShow = editor.read("latest", $canShowPlaceholderCurry(editor.isComposing()));
      setCanShowPlaceholder(nextCanShow);
    }
    updatePlaceholder();
    return mergeRegister(
      editor.registerUpdateListener(() => {
        updatePlaceholder();
      }),
      registerEditableListener(editor, () => {
        updatePlaceholder();
      })
    );
  }, [editor]);
  return canShowPlaceholder;
}
function ContentEditableImpl(editor, ref) {
  var { placeholder: placeholder, ...restProps } = editor;
  [editor] = useLexicalComposerContext();
  return (
    <>
      <ContentEditableElement editor={editor} {...restProps} ref={ref} />
      {placeholder != null && <Placeholder editor={editor} content={placeholder} />}
    </>
  );
}
function Placeholder({ content: content, editor: editor }) {
  var canShowPlaceholder = useCanShowPlaceholder(editor),
    [isEditable, setIsEditable] = React.useState(editor._editable);
  useLayoutEffectImpl(() => {
    setIsEditable(editor._editable);
    return registerEditableListener(editor, (nextEditable) => {
      setIsEditable(nextEditable);
    });
  }, [editor]);
  if (!canShowPlaceholder) return null;
  canShowPlaceholder = null;
  if (typeof content === "function") {
    canShowPlaceholder = content(isEditable);
  } else {
    if (content !== null) {
      canShowPlaceholder = content;
    }
  }
  return canShowPlaceholder === null ? null : <div aria-hidden>{canShowPlaceholder}</div>;
}
function ErrorBoundary({ children: children, fallback: fallback, onError: onError }) {
  return (
    <ErrorBoundaryImpl
      fallback={
        fallback === undefined ? (
          <div
            style={{
              border: "1px solid #f00",
              color: "#f00",
              padding: "8px",
            }}
          >
            An error was thrown.
          </div>
        ) : (
          fallback
        )
      }
      onError={onError}
    >
      {children}
    </ErrorBoundaryImpl>
  );
}
function getChangeType(prevEditorState, nextEditorState, dirtyLeaves, dirtyElements, isComposing) {
  if (
    prevEditorState === null ||
    (dirtyLeaves.size === 0 && dirtyElements.size === 0 && !isComposing)
  )
    return 0;
  var nextSelection = nextEditorState._selection,
    prevSelection = prevEditorState._selection;
  if (isComposing) return 1;
  if (!(
    $isRangeSelection(nextSelection) &&
    $isRangeSelection(prevSelection) &&
    prevSelection.isCollapsed() &&
    nextSelection.isCollapsed()
  ))
    return 0;
  isComposing = nextEditorState._nodeMap;
  var dirtyNodes = [];
  for (let leafKey of dirtyLeaves) {
    dirtyLeaves = isComposing.get(leafKey);
    if (dirtyLeaves !== undefined) dirtyNodes.push(dirtyLeaves);
  }
  for (let [elementKey, isDirty] of dirtyElements) {
    if (!isDirty) continue;
    dirtyElements = isComposing.get(elementKey);
    if (!(dirtyElements === undefined || root(dirtyElements))) {
      dirtyNodes.push(dirtyElements);
    }
  }
  if (dirtyNodes.length === 0) return 0;
  if (dirtyNodes.length > 1) {
    dirtyElements = nextEditorState._nodeMap;
    nextEditorState = dirtyElements.get(nextSelection.anchor.key);
    prevSelection = dirtyElements.get(prevSelection.anchor.key);
    return nextEditorState &&
      prevSelection &&
      !prevEditorState._nodeMap.has(nextEditorState.__key) &&
      $isTextNode(nextEditorState) &&
      nextEditorState.__text.length === 1 &&
      nextSelection.anchor.offset === 1
      ? 2
      : 0;
  }
  nextEditorState = dirtyNodes[0];
  prevEditorState = prevEditorState._nodeMap.get(nextEditorState.__key);
  if (
    !$isTextNode(prevEditorState) ||
    !$isTextNode(nextEditorState) ||
    prevEditorState.__mode !== nextEditorState.__mode
  )
    return 0;
  prevEditorState = prevEditorState.__text;
  nextEditorState = nextEditorState.__text;
  if (prevEditorState === nextEditorState) return 0;
  nextSelection = nextSelection.anchor;
  prevSelection = prevSelection.anchor;
  if (nextSelection.key !== prevSelection.key || nextSelection.type !== "text") return 0;
  nextSelection = nextSelection.offset;
  prevSelection = prevSelection.offset;
  prevEditorState = nextEditorState.length - prevEditorState.length;
  return prevEditorState === 1 && prevSelection === nextSelection - 1
    ? 2
    : prevEditorState === -1 && prevSelection === nextSelection + 1
      ? 3
      : prevEditorState === -1 && prevSelection === nextSelection
        ? 4
        : 0;
}
function isTextNodeUnchanged(nodeKey, prevEditorState, nextEditorState) {
  var prevNode = prevEditorState._nodeMap.get(nodeKey),
    nextNode = nextEditorState._nodeMap.get(nodeKey);
  nodeKey = prevEditorState._selection;
  var _selection = nextEditorState._selection;
  return ($isRangeSelection(nodeKey) &&
    $isRangeSelection(_selection) &&
    nodeKey.anchor.type === "element" &&
    nodeKey.focus.type === "element" &&
    _selection.anchor.type === "text" &&
    _selection.focus.type === "text") ||
    !$isTextNode(prevNode) ||
    !$isTextNode(nextNode) ||
    prevNode.__parent !== nextNode.__parent
    ? false
    : JSON.stringify(prevEditorState.read(() => prevNode.exportJSON())) ===
        JSON.stringify(nextEditorState.read(() => nextNode.exportJSON()));
}
function areHistoryNodesEqual(nodeKeys, prevEditorState, nextEditorState) {
  for (let nodeKey of nodeKeys) {
    let prevNode = prevEditorState._nodeMap.get(nodeKey),
      nextNode = nextEditorState._nodeMap.get(nodeKey);
    if (!(
      prevNode === nextNode ||
      (prevNode &&
        nextNode &&
        prevEditorState.read(() =>
          JSON.stringify([
            prevNode.exportJSON(),
            $isElementNode(prevNode) ? getChildrenKeys(prevNode) : null,
          ])
        ) ===
          nextEditorState.read(() =>
            JSON.stringify([
              nextNode.exportJSON(),
              $isElementNode(nextNode) ? getChildrenKeys(nextNode) : null,
            ])
          ))
    ))
      return false;
  }
  return true;
}
function createMergeActionGetter(editor, delay) {
  var now = Date.now,
    lastTimestamp = now(),
    prevChangeType = 0,
    compositionTimestamp = lastTimestamp,
    savedChangeType = 0,
    compositionPrevState = null,
    set = new Set();
  return (prevEditorState, editorState, currentHistoryEntry, dirtyLeaves, dirtyElements, tags) => {
    var currentTimestamp = now();
    if (tags.has("composition-start")) {
      compositionTimestamp = lastTimestamp;
      savedChangeType = prevChangeType;
      compositionPrevState = prevEditorState;
      set.clear();
    }
    if (compositionPrevState !== null) {
      for (var mergeAction of dirtyLeaves) set.add(mergeAction);
      for (let elementKey of dirtyElements.keys()) set.add(elementKey);
    }
    if (tags.has("historic")) {
      prevChangeType = 0;
      lastTimestamp = currentTimestamp;
      compositionPrevState = null;
      set.clear();
      return 2;
    }
    var isCompositionEnd = tags.has("composition-end");
    if (isCompositionEnd && compositionPrevState) {
      lastTimestamp = compositionTimestamp;
      prevChangeType = savedChangeType;
      prevEditorState = compositionPrevState;
    }
    var changeType =
        tags.has("paste") || tags.has("cut")
          ? 0
          : getChangeType(
              prevEditorState,
              editorState,
              dirtyLeaves,
              dirtyElements,
              editor.isComposing()
            ),
      skipTimeUpdate = false;
    mergeAction = (() => {
      var isSameEditor = currentHistoryEntry === null || currentHistoryEntry.editor === editor,
        hasPushTag = tags.has("history-push"),
        shouldMerge = !hasPushTag && isSameEditor && tags.has("history-merge");
      if (
        isCompositionEnd &&
        compositionPrevState !== null &&
        isSameEditor &&
        !hasPushTag &&
        areHistoryNodesEqual(set, compositionPrevState, editorState)
      ) {
        skipTimeUpdate = true;
        return 0;
      }
      if (shouldMerge) return 0;
      if (changeType === 1) return 2;
      if (prevEditorState === null) return 1;
      shouldMerge = editorState._selection;
      if (!(dirtyLeaves.size > 0 || dirtyElements.size > 0)) return shouldMerge !== null ? 0 : 2;
      shouldMerge = typeof delay === "number" ? delay : delay.peek();
      return (hasPushTag === false &&
        changeType !== 0 &&
        changeType === prevChangeType &&
        currentTimestamp < lastTimestamp + shouldMerge &&
        isSameEditor) ||
        (!hasPushTag &&
          dirtyLeaves.size === 1 &&
          ((isSameEditor = Array.from(dirtyLeaves)[0]),
          isTextNodeUnchanged(isSameEditor, prevEditorState, editorState)))
        ? 0
        : 1;
    })();
    if (isCompositionEnd) {
      compositionPrevState = null;
      set.clear();
    }
    if (!skipTimeUpdate) {
      lastTimestamp = currentTimestamp;
      prevChangeType = changeType;
    }
    return mergeAction;
  };
}
function resolveHistoryStateEntry(editor, editorState) {
  if (editorState !== null && editorState.editor === editor.editor) return editorState;
  editor = editor.editor;
  editorState = editor.getEditorState();
  return editorState.isEmpty()
    ? null
    : {
        editor: editor,
        editorState: editorState,
      };
}
function registerHistory(editor, historyState, delay) {
  var mergeActionGetter = createMergeActionGetter(editor, delay);
  return mergeRegister(
    editor.registerCommand(
      UNDO_COMMAND,
      () => {
        var redoStack = historyState.redoStack,
          undoStack = historyState.undoStack;
        if (undoStack.length !== 0) {
          var currentEntry = historyState.current;
          let undoEntry = undoStack.pop();
          if (undoEntry) {
            currentEntry = resolveHistoryStateEntry(undoEntry, currentEntry);
            if (currentEntry !== null) {
              redoStack.push(currentEntry);
              editor.dispatchCommand(command2, true);
            }
          }
          if (undoStack.length === 0) {
            editor.dispatchCommand(command4, false);
          }
          historyState.current = undoEntry || null;
          if (undoEntry) {
            undoEntry.editor.setEditorState(undoEntry.editorState, {
              tag: "historic",
            });
          }
        }
        return true;
      },
      0
    ),
    editor.registerCommand(
      REDO_COMMAND,
      () => {
        var redoStack = historyState.redoStack,
          undoStack = historyState.undoStack;
        if (redoStack.length !== 0) {
          var currentEntry = historyState.current;
          let redoEntry = redoStack.pop();
          if (redoEntry) {
            currentEntry = resolveHistoryStateEntry(redoEntry, currentEntry);
            if (currentEntry !== null) {
              undoStack.push(currentEntry);
              editor.dispatchCommand(command4, true);
            }
          }
          if (redoStack.length === 0) {
            editor.dispatchCommand(command2, false);
          }
          historyState.current = redoEntry || null;
          if (redoEntry) {
            redoEntry.editor.setEditorState(redoEntry.editorState, {
              tag: "historic",
            });
          }
        }
        return true;
      },
      0
    ),
    editor.registerCommand(
      command7,
      () => {
        historyState.undoStack = [];
        historyState.redoStack = [];
        historyState.current = null;
        return false;
      },
      0
    ),
    editor.registerCommand(
      CLEAR_HISTORY_COMMAND,
      () => {
        historyState.undoStack = [];
        historyState.redoStack = [];
        historyState.current = null;
        editor.dispatchCommand(command2, false);
        editor.dispatchCommand(command4, false);
        return true;
      },
      0
    ),
    editor.registerUpdateListener(
      ({
        editorState: editorState,
        prevEditorState: prevEditorState,
        dirtyLeaves: dirtyLeaves,
        dirtyElements: dirtyElements,
        tags: tags,
      }) => {
        var currentEntry = historyState.current,
          redoStack = historyState.redoStack,
          undoStack = historyState.undoStack,
          currentEditorState = currentEntry === null ? null : currentEntry.editorState;
        if (currentEntry === null || editorState !== currentEditorState) {
          dirtyLeaves = mergeActionGetter(
            prevEditorState,
            editorState,
            currentEntry,
            dirtyLeaves,
            dirtyElements,
            tags
          );
          if (dirtyLeaves === 1) {
            if (redoStack.length !== 0) {
              historyState.redoStack = [];
              editor.dispatchCommand(command2, false);
            }
            prevEditorState =
              currentEntry === null
                ? null
                : currentEntry.editor === editor
                  ? {
                      ...currentEntry,
                    }
                  : prevEditorState.isEmpty()
                    ? null
                    : {
                        editor: editor,
                        editorState: prevEditorState,
                      };
            if (prevEditorState !== null) {
              undoStack.push(prevEditorState);
              editor.dispatchCommand(command4, true);
            }
          } else if (dirtyLeaves === 2) return;
          historyState.current = {
            editor: editor,
            editorState: editorState,
          };
        }
      }
    )
  );
}
function useHistory(editor, externalHistoryState, delay = 1e3) {
  var historyState = React.useMemo(
    () =>
      externalHistoryState || {
        current: null,
        redoStack: [],
        undoStack: [],
      },
    [externalHistoryState]
  );
  React.useEffect(
    () => registerHistory(editor, historyState, delay),
    [delay, editor, historyState]
  );
}
function HistoryPlugin({ delay: delay, externalHistoryState: externalHistoryState }) {
  var [editor] = useLexicalComposerContext();
  useHistory(editor, externalHistoryState, delay);
  return null;
}
function OnChangePlugin({
  ignoreHistoryMergeTagChange = true,
  ignoreSelectionChange = false,
  onChange: onChange,
}) {
  var [editor] = useLexicalComposerContext();
  useLayoutEffectImpl(() => {
    if (onChange)
      return editor.registerUpdateListener(
        ({
          editorState: editorState,
          dirtyElements: dirtyElements,
          dirtyLeaves: dirtyLeaves,
          prevEditorState: prevEditorState,
          tags: tags,
        }) => {
          if (!(
            (ignoreSelectionChange && dirtyElements.size === 0 && dirtyLeaves.size === 0) ||
            (ignoreHistoryMergeTagChange && tags.has("history-merge")) ||
            prevEditorState.isEmpty()
          )) {
            onChange(editorState, editor, tags);
          }
        }
      );
  }, [editor, ignoreHistoryMergeTagChange, ignoreSelectionChange, onChange]);
  return null;
}
function useEditorRootElement(editor) {
  var [subscribe, getSnapshot] = React.useMemo(
    () => [editor.registerRootListener.bind(editor), editor.getRootElement.bind(editor)],
    [editor]
  );
  return React.useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
function useReactDecorators(editor, ErrorBoundary) {
  var [subscribe, getSnapshot] = React.useMemo(
      () => [
        (listener) => addEditorListener(editor._listeners.decorator, listener),
        () => editor._decorators,
      ],
      [editor]
    ),
    decorators = React.useSyncExternalStore(subscribe, getSnapshot, getSnapshot),
    editorRootElement = useEditorRootElement(editor);
  return React.useMemo(() => {
    var onError = (error) => editor._onError(error),
      portals = [];
    for (let nodeKey in decorators) {
      let elementByKey = getElementByKey(editor, nodeKey);
      if (elementByKey !== null) {
        let element = React.createElement(
          ErrorBoundary,
          {
            onError: onError,
          },
          <React.Suspense fallback={null}>{decorators[nodeKey]}</React.Suspense>
        );
        portals.push(ReactDOM.createPortal(element, elementByKey, nodeKey));
      }
    }
    return portals;
  }, [ErrorBoundary, decorators, editor, editorRootElement]);
}
function LegacyDecoratorsContent({ editor: editor, ErrorBoundary: ErrorBoundary }) {
  return useReactDecorators(editor, ErrorBoundary);
}
function LegacyDecorators({ editor: editor, ErrorBoundary: ErrorBoundary }) {
  var lexicalBuilder;
  if (
    (lexicalBuilder = lexicalBuilderFromEditor(editor)) &&
    lexicalBuilder.extensionNameMap.has(ReactExtension.name)
  ) {
    for (let extensionName of ["@lexical/plain-text", "@lexical/rich-text"])
      invariant(
        !lexicalBuilder.extensionNameMap.has(extensionName),
        "LexicalBuilder: @lexical/react legacy text plugins conflict with the %s extension. Remove the legacy <RichTextPlugin/> or <PlainTextPlugin/> component.",
        extensionName
      );
    lexicalBuilder = true;
  } else lexicalBuilder = false;
  return lexicalBuilder ? null : (
    <LegacyDecoratorsContent editor={editor} ErrorBoundary={ErrorBoundary} />
  );
}
function getDragonWindowState(value) {
  var windowState = value[dragonWindowStateSymbol];
  if (windowState === undefined) {
    windowState = {
      dispose: () => {},
      editors: new Map(),
      installs: new Set(),
    };
    value[dragonWindowStateSymbol] = windowState;
  }
  return windowState;
}
function installDragonSupport(value, editor) {
  var installToken = Symbol("@lexical/dragon/editorInstall"),
    dragonWindowState = getDragonWindowState(value);
  if (dragonWindowState.installs.size === 0) {
    let messageHandler = handleDragonMessage.bind(value);
    value.addEventListener("message", messageHandler, true);
    dragonWindowState.dispose = () => {
      value.removeEventListener("message", messageHandler, true);
    };
  }
  dragonWindowState.installs.add(installToken);
  if (editor) {
    let editorInstalls = dragonWindowState.editors.get(editor) || new Set();
    editorInstalls.add(installToken);
    dragonWindowState.editors.set(editor, editorInstalls);
  }
  return uninstallDragonSupport.bind(null, value, dragonWindowState, installToken, editor);
}
function uninstallDragonSupport(targetWindow, dragonWindowState, installToken, editor) {
  if (editor) {
    let editorInstalls = dragonWindowState.editors.get(editor);
    if (editorInstalls && editorInstalls.delete(installToken) && editorInstalls.size === 0) {
      dragonWindowState.editors.delete(editor);
    }
  }
  if (dragonWindowState.installs.delete(installToken) && dragonWindowState.installs.size === 0) {
    dragonWindowState.dispose();
    delete targetWindow[dragonWindowStateSymbol];
  }
}
function registerDragonSupport(editor) {
  var windowSignal = watchedSignal(
    () => {
      var _rootElement = editor._rootElement;
      return _rootElement && _rootElement.ownerDocument.defaultView;
    },
    (activeWindowSignal) =>
      editor.registerRootListener((rootElement) => {
        activeWindowSignal.value = rootElement && rootElement.ownerDocument.defaultView;
      })
  );
  return effect(() => {
    var value = windowSignal.value;
    if (value) return installDragonSupport(value, editor);
  });
}
function getActiveDragonEditor(targetWindow) {
  var windowState = targetWindow[dragonWindowStateSymbol];
  if (windowState === undefined) return null;
  targetWindow = getEditorPropertyFromDOMNode(getActiveElementDeep(targetWindow.document));
  return isLexicalEditor(targetWindow) && windowState.editors.has(targetWindow)
    ? targetWindow
    : null;
}
function handleDragonMessage(event) {
  if (event.origin === this.location.origin) {
    var activeDragonEditor = getActiveDragonEditor(this);
    if (activeDragonEditor !== null) {
      var messageData = event.data;
      if (typeof messageData === "string") {
        let parsedMessage;
        try {
          parsedMessage = JSON.parse(messageData);
        } catch (error) {
          return;
        }
        if (
          parsedMessage &&
          parsedMessage.protocol === "nuanria_messaging" &&
          parsedMessage.type === "request" &&
          (messageData = parsedMessage.payload) &&
          messageData.functionId === "makeChanges" &&
          ((messageData = messageData.args), Array.isArray(messageData))
        ) {
          let [replaceStart, replaceLength, insertText, selStart, selLength, textFormat] =
            messageData;
          if (!(
            ![replaceStart, replaceLength, selStart, selLength].every(Number.isFinite) ||
            (typeof insertText !== "string" && insertText !== -1)
          )) {
            activeDragonEditor.update(() => {
              var selection = $getSelection();
              if ($isRangeSelection(selection)) {
                var anchor = selection.anchor,
                  anchorNode = getPointNode(anchor);
                let startOffset = 0,
                  endOffset = 0;
                if ($isTextNode(anchorNode) && replaceStart >= 0 && replaceLength >= 0) {
                  startOffset = replaceStart;
                  endOffset = replaceStart + replaceLength;
                  setTextNodeRange(selection, anchorNode, startOffset, anchorNode, endOffset);
                }
                if (!(
                  typeof insertText !== "string" ||
                  (startOffset === endOffset && insertText === "")
                )) {
                  selection.insertRawText(insertText);
                  anchorNode = getPointNode(anchor);
                }
                if ($isTextNode(anchorNode)) {
                  anchor = anchorNode.getTextContentSize();
                  startOffset = Math.min(Math.max(selStart, 0), anchor);
                  endOffset =
                    selStart < 0 || selLength < 0
                      ? startOffset
                      : Math.min(selStart + selLength, anchor);
                  setTextNodeRange(selection, anchorNode, startOffset, anchorNode, endOffset);
                }
                if (typeof textFormat === "string" && selLength > 0 && !selection.isCollapsed()) {
                  anchorNode = DRAGON_FORMAT_MAP[textFormat];
                  if (anchorNode !== undefined) {
                    formatSelectionText(selection, anchorNode, null);
                  }
                }
                event.stopImmediatePropagation();
              }
            });
          }
        }
      }
    }
  }
}
function parseFiniteNumber(value) {
  if (typeof value === "number") return Number.isFinite(value) ? value : 0;
  if (typeof value !== "string" || !NUMERIC_STRING_REGEX.test(value)) return 0;
  value = Number(value);
  return Number.isFinite(value) ? value : 0;
}
function afterCloneFrom6(targetNode, sourceNode) {
  targetNode.JSC$11457___tag = sourceNode.JSC$11457___tag;
}
function isGoogleDocsTitle(domNode) {
  return domNode.nodeName.toLowerCase() === "span" ? domNode.style.fontSize === "26pt" : false;
}
function conversion2(domNode) {
  var tagName = domNode.nodeName.toLowerCase(),
    node = null;
  if (
    tagName === "h1" ||
    tagName === "h2" ||
    tagName === "h3" ||
    tagName === "h4" ||
    tagName === "h5" ||
    tagName === "h6"
  ) {
    node = $createHeadingNode(tagName);
    setNodeIndentFromDOM(domNode, node);
    $setFormatFromDOM(node, domNode);
    setNodeDirectionFromDOM(node, domNode);
  }
  return {
    node: node,
  };
}
function $createHeadingNode(headingTag = "h1") {
  return $applyNodeReplacement(new HeadingNode(headingTag));
}
function onPasteForRichText(event, editor) {
  event.preventDefault();
  editor.update(
    () => {
      var selection = $getSelection(),
        clipboardData =
          objectKlassEquals(event, InputEvent) || objectKlassEquals(event, KeyboardEvent)
            ? null
            : event.clipboardData;
      if (clipboardData != null && selection !== null) {
        $insertDataTransferForRichText(clipboardData, selection);
      }
    },
    {
      tag: "paste",
    }
  );
}
async function onCutForRichText(event, editor) {
  editor.update(
    () => {
      var selection = $getSelection();
      if ($isRangeSelection(selection) && !selection.isCollapsed()) {
        INTERNAL_$expandSelectionToWholeDocument(selection);
      }
    },
    {
      discrete: true,
      tag: "cut",
    }
  );
  await copyToClipboard(editor, objectKlassEquals(event, ClipboardEvent) ? event : null);
  editor.update(
    () => {
      var selection = $getSelection();
      if ($isRangeSelection(selection)) {
        selection.removeText();
      } else {
        if ($isNodeSelection(selection)) {
          selection.getNodes().forEach((item) => item.remove());
        }
      }
    },
    {
      tag: "cut",
    }
  );
}
function isTargetWithinDecorator(target) {
  return (
    $isDecoratorNode($getNearestNodeFromDOMNode(target)) &&
    !(isHTMLElement(target) && target.hasAttribute("data-lexical-slot"))
  );
}
function isSelectionAtEndOfRoot(selection) {
  selection = selection.focus;
  return selection.key === "root" && selection.offset === getChildrenSize($getRoot());
}
function isSelectionAtStartOfRoot(selection) {
  selection = selection.focus;
  return selection.key === "root" && selection.offset === 0;
}
function isSelectionAtRootBlockBoundary(selection, direction) {
  if (
    !selection.isCollapsed() ||
    ((direction = direction === "next")
      ? !isSelectionAtEndOfRoot(selection)
      : !isSelectionAtStartOfRoot(selection))
  )
    return false;
  selection = selection.focus.offset;
  return needsBlockCursor(getChildAtIndex($getRoot(), direction ? selection - 1 : selection));
}
function shouldOutdentOnBackspace(selection) {
  if (!selection.isCollapsed()) return false;
  selection = selection.anchor;
  if (selection.offset !== 0) return false;
  selection = getPointNode(selection);
  if (root(selection)) return false;
  var blockElement = $getNearestBlockElementAncestorOrThrow(selection);
  return (
    blockElement.getIndent() > 0 &&
    (blockElement.is(selection) || selection.is($getFirstDescendant(blockElement)))
  );
}
function clearSelectionTextFormats(selection, trigger, boundary, transformConfig) {
  var isAtBoundary = false,
    anchorTextNode = null;
  if (selection.isCollapsed() && selection.anchor.type === "text") {
    var anchorNode = getPointNode(selection.anchor);
    if ($isTextNode(anchorNode)) {
      anchorTextNode = anchorNode;
      let offset = selection.anchor.offset;
      isAtBoundary =
        offset === anchorNode.getTextContentSize() && anchorNode.getNextSibling() === null;
      anchorNode = offset === 0 && anchorNode.getPreviousSibling() === null;
      isAtBoundary =
        (boundary === "end" && isAtBoundary) ||
        (boundary === "start" && anchorNode) ||
        (boundary === "both" && (isAtBoundary || anchorNode));
    }
  }
  boundary = false;
  for (let [formatType, formatConfig] of Object.entries(transformConfig)) {
    transformConfig = formatConfig;
    if (transformConfig == null || !transformConfig[trigger]) continue;
    anchorNode = formatType;
    if (transformConfig.onlyAtBoundary) {
      if (!(
        isAtBoundary &&
        anchorTextNode &&
        $isTextNode(anchorTextNode) &&
        anchorTextNode.hasFormat(anchorNode)
      ))
        continue;
      boundary = true;
    }
    if (selection.hasFormat(anchorNode)) {
      selection.toggleFormat(anchorNode);
    }
  }
  if (boundary) {
    selection.setStyle("");
  }
}
function $navigateBlockBoundary(selection, direction) {
  var handled;
  if (!(handled = navigateShadowRootBoundary(selection, direction))) {
    if (selection.isCollapsed() && selection.anchor.type === "element") {
      selection = $caretFromPoint(selection.anchor, direction).getNodeAtCaret();
      if ($isShadowRootNode(selection) && !selection.isInline()) {
        direction = $normalizeCaret($getChildCaret(selection, direction));
        direction = $getCaretRange(direction, direction);
        $setSelectionFromCaretRange(direction);
        handled = true;
      } else {
        handled = false;
      }
    } else {
      handled = false;
    }
  }
  return handled;
}
function navigateShadowRootBoundary(selection, direction) {
  if (!selection.isCollapsed()) return false;
  var caret = $caretFromPoint(selection.focus, direction),
    shadowRootNode = $findMatchingParent(caret.origin, $isShadowRootNode);
  if (!shadowRootNode) return false;
  selection = getPointNode(selection.focus);
  if (!shadowRootNode.is(selection) && !isDescendantNode(selection, shadowRootNode)) return false;
  caret = $getCaretRange(caret, $getSiblingCaret(shadowRootNode, direction));
  if (getTextSlices(caret).some((item) => item && item.getTextContentSize() > 0)) return false;
  caret = $getCaretRange(caret.anchor.getSiblingCaret(), caret.focus);
  selection = caret.anchor.origin;
  for (var rangeCaret of caret) {
    if (!hasNext(rangeCaret) || !rangeCaret.origin.is(selection.getParent())) return false;
    selection = rangeCaret.origin;
  }
  rangeCaret = shadowRootNode;
  for (let nextCaret of $extendCaretToRange($getSiblingCaret(shadowRootNode, direction)))
    if (nextCaret.origin.is(rangeCaret.getParent())) {
      if (!$isShadowRootNode(nextCaret.origin)) break;
      rangeCaret = nextCaret.origin;
    } else {
      if (needsBlockCursor(nextCaret.origin)) {
        direction = $getSiblingCaret(rangeCaret, direction);
        $setSelectionFromCaretRange($getCaretRange(direction, direction));
        return true;
      }
      break;
    }
  return false;
}
function $selectNodeByKey(nodeKey) {
  var nodeSelection = $createNodeSelection();
  nodeSelection.add(nodeKey);
  $setSelection(nodeSelection);
}
function trySelectAdjacentDecoratorNode(selection, isBackward) {
  if (!selection.isCollapsed()) return false;
  selection = selection.focus;
  var pointNode = getPointNode(selection),
    direction = isBackward ? "previous" : "next",
    caret = $caretFromPoint(selection, direction);
  if (selection.type === "element" && $isElementNode(pointNode) && shadowRoot(pointNode)) {
    isBackward = caret.getNodeAtCaret();
    return isBackward !== null && $isDecoratorNode(isBackward) && !isBackward.isInline()
      ? ($selectNodeByKey(isBackward.__key), true)
      : false;
  }
  selection = $findMatchingParent(
    $isElementNode(pointNode) ? pointNode : getParentOrThrow(pointNode),
    (node) => $isElementNode(node) && !node.isInline() && shadowRoot(node.getParent())
  );
  if (selection === null) return false;
  direction = $getSiblingCaret(selection, direction).getNodeAtCaret();
  if (direction === null || !$isDecoratorNode(direction) || direction.isInline()) return false;
  if (selection.getTextContentSize() === 0) {
    $selectNodeByKey(direction.__key);
    return true;
  }
  pointNode = getActiveEditor()._rootElement;
  if (pointNode === null) return false;
  pointNode = getDOMSelection(pointNode.ownerDocument.defaultView);
  if (pointNode === null || pointNode.rangeCount === 0) return false;
  caret = pointNode.anchorNode;
  var anchorOffset = pointNode.anchorOffset,
    focusNode = pointNode.focusNode,
    focusOffset = pointNode.focusOffset;
  pointNode.modify("move", isBackward ? "backward" : "forward", "line");
  isBackward = pointNode.anchorNode;
  var anchorOffset2 = pointNode.anchorOffset;
  if (isBackward === null) {
    if (caret !== null && focusNode !== null)
      pointNode.setBaseAndExtent(caret, anchorOffset, focusNode, focusOffset);
    return false;
  }
  var nearestNode = $getNearestNodeFromDOMNode(isBackward);
  if (caret !== null && focusNode !== null) {
    pointNode.setBaseAndExtent(caret, anchorOffset, focusNode, focusOffset);
  }
  if (nearestNode === null) return false;
  if (isBackward === caret && anchorOffset2 === anchorOffset) {
    $selectNodeByKey(direction.__key);
    return true;
  }
  if (nearestNode.is(selection) || isDescendantNode(nearestNode, selection)) return false;
  $selectNodeByKey(direction.__key);
  return true;
}
function navigateAcrossInlineFlexBlock(selection, isBackward) {
  if (!selection.isCollapsed()) return false;
  var pointNode = getPointNode(selection.focus),
    blockElement = $findMatchingParent(
      $isElementNode(pointNode) ? pointNode : getParentOrThrow(pointNode),
      (node) => $isElementNode(node) && !node.isInline()
    );
  if (blockElement === null) return false;
  var activeEditor = getActiveEditor();
  pointNode = activeEditor._rootElement;
  if (pointNode === null) return false;
  var domWindow = pointNode.ownerDocument.defaultView;
  if (domWindow === null) return false;
  var hasInlineFlexOrGrid = false;
  for (var childNode of blockElement.getChildren())
    if ($isElementNode(childNode) && childNode.isInline()) {
      var childElement = getElementByKey(activeEditor, childNode.getKey());
      if (
        childElement !== null &&
        ((childElement = domWindow.getComputedStyle(childElement).display),
        childElement === "inline-grid" || childElement === "inline-flex")
      ) {
        hasInlineFlexOrGrid = true;
        break;
      }
    }
  if (!hasInlineFlexOrGrid) return false;
  childNode = $getSiblingCaret(blockElement, isBackward ? "previous" : "next").getNodeAtCaret();
  if (childNode === null || !$isElementNode(childNode)) {
    if (isBackward) {
      isBackward = $getFirstDescendant(blockElement);
      if ($isTextNode(isBackward)) isBackward.select(0, 0);
      else blockElement.select(0, 0);
    } else {
      isBackward = getLastDescendant(blockElement);
      if ($isTextNode(isBackward)) {
        selection = isBackward.getTextContentSize();
        isBackward.select(selection, selection);
      } else {
        isBackward = getChildrenSize(blockElement);
        blockElement.select(isBackward, isBackward);
      }
    }
    return true;
  }
  blockElement = getElementByKey(activeEditor, childNode.getKey());
  if (blockElement === null) return false;
  domWindow = getDOMSelection(domWindow);
  if (domWindow === null || domWindow.rangeCount === 0) return false;
  domWindow = domWindow.getRangeAt(0).cloneRange();
  domWindow.collapse(true);
  domWindow = domWindow.getBoundingClientRect();
  activeEditor = blockElement.getBoundingClientRect();
  activeEditor = activeEditor.top + activeEditor.height / 2;
  if (
    domWindow.height > 0 &&
    ((domWindow = getCaretPositionFromPoint(domWindow.left, activeEditor, pointNode)),
    domWindow !== null && blockElement.contains(domWindow.node))
  ) {
    isBackward = pointNode.ownerDocument.createRange();
    isBackward.setStart(domWindow.node, domWindow.offset);
    isBackward.collapse(true);
    applyDOMRange(selection, isBackward);
    return (selection.dirty = true);
  }
  selection = isBackward ? getLastDescendant(childNode) : $getFirstDescendant(childNode);
  if ($isTextNode(selection)) {
    isBackward = isBackward ? selection.getTextContentSize() : 0;
    selection.select(isBackward, isBackward);
  } else {
    selection = getChildrenSize(childNode);
    childNode.select(isBackward ? selection : 0, isBackward ? selection : 0);
  }
  return true;
}
function $moveSelectionFromNode(node, direction) {
  var caret = $getSiblingCaret(node, direction);
  caret = getAdjacentCaret(caret);
  if (caret !== null && $isElementNode(caret.origin)) {
    caret.origin.isInline();
  }
  if (direction === "next") {
    node.selectNext(0, 0);
  } else {
    selectPrevious(node);
  }
}
function $convertNodeSelectionToRange(nodeSelection, direction) {
  nodeSelection = nodeSelection
    .getNodes()
    .map((item) => $getSiblingCaret(item, "next"))
    .sort($comparePointCaretNext);
  var firstCaret = nodeSelection[0],
    lastCaret = nodeSelection[nodeSelection.length - 1];
  if (!firstCaret || !lastCaret) return false;
  for (let f = 0; f < nodeSelection.length - 1; f++)
    if (!nodeSelection[f + 1].origin.is(nodeSelection[f].getNodeAtCaret())) return false;
  $setSelectionFromCaretRange(
    $getCaretRangeInDirection($getCaretRange($rewindSiblingCaret(firstCaret), lastCaret), direction)
  );
  markEditorStateFlushSync();
  return true;
}
function moveNodeSelectionToEdge(nodeSelection, isStart, event) {
  event.preventDefault();
  event.stopPropagation();
  nodeSelection = nodeSelection.getNodes();
  if (nodeSelection.length === 0) return true;
  nodeSelection = nodeSelection
    .map((item) => $getSiblingCaret(item, "next"))
    .sort($comparePointCaretNext);
  var origin = (isStart ? nodeSelection[0] : nodeSelection[nodeSelection.length - 1]).origin;
  nodeSelection =
    $findMatchingParent(
      origin,
      (parentNode) => parentNode !== origin && $isElementNode(parentNode) && !parentNode.isInline()
    ) ?? $getRoot();
  isStart = isStart ? 0 : getChildrenSize(nodeSelection);
  nodeSelection.select(isStart, isStart);
  return true;
}
function shouldHandlePasteFiles(files, b) {
  return files.length > 0 && !b;
}
function registerRichText(editor) {
  var textTransformConfigSignal = signal(DEFAULT_TEXT_TRANSFORM_CONFIG),
    shouldHandlePasteFilesSignal = signal(shouldHandlePasteFiles);
  return mergeRegister(
    editor.registerCommand(
      CLICK_COMMAND,
      (event) => {
        var selection = $getSelection();
        if ($isNodeSelection(selection)) {
          event = event.target;
          if (isHTMLElement(event))
            for (let node of selection.getNodes()) {
              let elementByKey = getElementByKey(editor, node.getKey());
              if (elementByKey !== null && elementByKey.contains(event)) return false;
            }
          selection.clear();
          return true;
        }
        if ($isRangeSelection(selection)) {
          clearSelectionTextFormats(selection, "click", "both", textTransformConfigSignal.peek());
        }
        return false;
      },
      0
    ),
    editor.registerCommand(
      command9,
      (isBackward) => {
        var selection = $getSelection();
        return $isRangeSelection(selection)
          ? (deleteSelectionCharacter(selection, isBackward), true)
          : $isNodeSelection(selection)
            ? ($deleteSelectedNodes(selection), true)
            : false;
      },
      0
    ),
    editor.registerCommand(
      DELETE_WORD_COMMAND,
      (isBackward) => {
        var selection = $getSelection();
        if (!$isRangeSelection(selection)) return false;
        deleteSelectionByUnit(selection, isBackward, "word");
        return true;
      },
      0
    ),
    editor.registerCommand(
      DELETE_LINE_COMMAND,
      (isBackward) => {
        var selection = $getSelection();
        if (!$isRangeSelection(selection)) return false;
        deleteSelectionByUnit(selection, isBackward, "lineboundary");
        return true;
      },
      0
    ),
    editor.registerCommand(
      CONTROLLED_TEXT_INSERTION_COMMAND,
      (eventOrText) => {
        var selection = $getSelection();
        if (typeof eventOrText === "string") {
          if (selection !== null) selection.insertText(eventOrText);
        } else {
          if (selection === null) return false;
          let dataTransfer = eventOrText.dataTransfer;
          if (dataTransfer != null) {
            $insertDataTransferForRichText(dataTransfer, selection);
          } else {
            if ($isRangeSelection(selection) && (eventOrText = eventOrText.data)) {
              selection.insertText(eventOrText);
            }
          }
        }
        return true;
      },
      0
    ),
    editor.registerCommand(
      REMOVE_TEXT_COMMAND,
      () => {
        var selection = $getSelection();
        if (!$isRangeSelection(selection)) return false;
        selection.removeText();
        return true;
      },
      0
    ),
    editor.registerCommand(
      FORMAT_TEXT_COMMAND,
      (format) => {
        var selection = $getSelection();
        if (!$isRangeSelection(selection) && !$isNodeSelection(selection)) return false;
        formatSelectionText(selection, format);
        return true;
      },
      0
    ),
    editor.registerCommand(
      SET_TEXT_FORMAT_COMMAND,
      (format) => {
        var selection = $getSelection();
        if (!$isRangeSelection(selection) && !$isNodeSelection(selection)) return false;
        setSelectionTextFormat(selection, format);
        return true;
      },
      0
    ),
    editor.registerCommand(
      command5,
      (format) => {
        var selection = $getSelection();
        if (!$isRangeSelection(selection) && !$isNodeSelection(selection)) return false;
        selection = selection.getNodes();
        for (let node of selection) {
          selection = $findMatchingParent(
            node,
            (parentNode) => $isElementNode(parentNode) && !parentNode.isInline()
          );
          if (selection !== null) selection.setFormat(format);
        }
        return true;
      },
      0
    ),
    editor.registerCommand(
      INSERT_LINE_BREAK_COMMAND,
      (selectStart) => {
        var selection = $getSelection();
        if (!$isRangeSelection(selection)) return false;
        var lineBreakNode = $createLineBreakNode();
        selection.insertNodes([lineBreakNode]);
        if (selectStart) {
          selectStart = getParentOrThrow(lineBreakNode);
          lineBreakNode = getIndexWithinParent(lineBreakNode);
          selectStart.select(lineBreakNode, lineBreakNode);
        }
        return true;
      },
      0
    ),
    editor.registerCommand(
      INSERT_PARAGRAPH_COMMAND,
      () => {
        var selection = $getSelection();
        if (!$isRangeSelection(selection)) return false;
        insertParagraph(selection);
        return true;
      },
      0
    ),
    editor.registerCommand(
      command,
      () => {
        var tabNode = $applyNodeReplacement(new TabNode()),
          selection = $getSelection();
        if ($isRangeSelection(selection)) {
          tabNode.setFormat(selection.format);
          tabNode.setStyle(selection.style);
        }
        $insertNodes([tabNode]);
        return true;
      },
      0
    ),
    editor.registerCommand(
      command3,
      () =>
        $handleIndentAndOutdent((element) => {
          var indent = element.getIndent();
          element.setIndent(indent + 1);
        }),
      0
    ),
    editor.registerCommand(
      OUTDENT_CONTENT_COMMAND,
      () =>
        $handleIndentAndOutdent((element) => {
          var indent = element.getIndent();
          if (indent > 0) {
            element.setIndent(Math.max(0, indent - 1));
          }
        }),
      0
    ),
    editor.registerCommand(
      KEY_ARROW_UP_COMMAND,
      (event) => {
        var selection = $getSelection();
        if ($isNodeSelection(selection)) {
          let nodes = selection.getNodes();
          if (nodes.length > 0)
            if (event.shiftKey && $convertNodeSelectionToRange(selection, "previous"))
              selection = $getSelection();
            else {
              event.preventDefault();
              $moveSelectionFromNode(nodes[0], "previous");
              return true;
            }
        }
        return $isRangeSelection(selection) &&
          (isSelectionAtStartOfRoot(selection) ||
            (!event.shiftKey && $navigateBlockBoundary(selection, "previous")) ||
            (!event.shiftKey && trySelectAdjacentDecoratorNode(selection, true)) ||
            (!event.shiftKey && navigateAcrossInlineFlexBlock(selection, true)))
          ? (event.preventDefault(), true)
          : false;
      },
      0
    ),
    editor.registerCommand(
      KEY_ARROW_DOWN_COMMAND,
      (event) => {
        var selection = $getSelection();
        if ($isNodeSelection(selection)) {
          let nodes = selection.getNodes();
          if (nodes.length > 0)
            if (event.shiftKey && $convertNodeSelectionToRange(selection, "next"))
              selection = $getSelection();
            else {
              event.preventDefault();
              $moveSelectionFromNode(nodes[0], "next");
              return true;
            }
        }
        return $isRangeSelection(selection) &&
          (isSelectionAtEndOfRoot(selection) ||
            (!event.shiftKey && $navigateBlockBoundary(selection, "next")) ||
            (!event.shiftKey && trySelectAdjacentDecoratorNode(selection, false)) ||
            (!event.shiftKey && navigateAcrossInlineFlexBlock(selection, false)))
          ? (event.preventDefault(), true)
          : false;
      },
      0
    ),
    editor.registerCommand(
      KEY_ARROW_LEFT_COMMAND,
      (event) => {
        var selection = $getSelection();
        if ($isNodeSelection(selection)) {
          var nodes = selection.getNodes();
          if (nodes.length > 0) {
            let direction = $isParentElementRTL(nodes[0]) ? "next" : "previous";
            if (event.shiftKey && $convertNodeSelectionToRange(selection, direction))
              selection = $getSelection();
            else {
              event.preventDefault();
              $moveSelectionFromNode(nodes[0], direction);
              return true;
            }
          }
        }
        if (!$isRangeSelection(selection)) return false;
        nodes = $isParentElementRTL(getPointNode(selection.anchor)) ? "next" : "previous";
        if (
          isSelectionAtRootBlockBoundary(selection, nodes) ||
          (!event.shiftKey && $navigateBlockBoundary(selection, nodes))
        ) {
          event.preventDefault();
          return true;
        }
        if (!event.shiftKey) {
          clearSelectionTextFormats(selection, "arrow", "start", textTransformConfigSignal.peek());
        }
        return $shouldOverrideDefaultCharacterSelection(selection, true)
          ? ((nodes = event.shiftKey),
            event.preventDefault(),
            $moveCharacter(selection, nodes, true),
            true)
          : false;
      },
      0
    ),
    editor.registerCommand(
      KEY_ARROW_RIGHT_COMMAND,
      (event) => {
        var selection = $getSelection();
        if ($isNodeSelection(selection)) {
          var nodes = selection.getNodes();
          if (nodes.length > 0) {
            let direction = $isParentElementRTL(nodes[0]) ? "previous" : "next";
            if (event.shiftKey && $convertNodeSelectionToRange(selection, direction))
              selection = $getSelection();
            else {
              event.preventDefault();
              $moveSelectionFromNode(nodes[0], direction);
              return true;
            }
          }
        }
        if (!$isRangeSelection(selection)) return false;
        nodes = $isParentElementRTL(getPointNode(selection.anchor)) ? "previous" : "next";
        if (
          isSelectionAtRootBlockBoundary(selection, nodes) ||
          (!event.shiftKey && $navigateBlockBoundary(selection, nodes))
        ) {
          event.preventDefault();
          return true;
        }
        if (!event.shiftKey) {
          clearSelectionTextFormats(selection, "arrow", "end", textTransformConfigSignal.peek());
        }
        return $shouldOverrideDefaultCharacterSelection(selection, false)
          ? ((nodes = event.shiftKey),
            event.preventDefault(),
            $moveCharacter(selection, nodes, false),
            true)
          : false;
      },
      0
    ),
    editor.registerCommand(
      KEY_BACKSPACE_COMMAND,
      (event) => {
        var selection = $getSelection();
        if (!$isNodeSelection(selection) && isTargetWithinDecorator(event.target)) return false;
        if ($isRangeSelection(selection)) {
          if (shouldOutdentOnBackspace(selection)) {
            event.preventDefault();
            return editor.dispatchCommand(OUTDENT_CONTENT_COMMAND);
          }
          if (IS_IOS && CAN_USE_BEFORE_INPUT) return false;
        } else if (!$isNodeSelection(selection)) return false;
        event.preventDefault();
        return editor.dispatchCommand(command9, true);
      },
      0
    ),
    editor.registerCommand(
      KEY_DELETE_COMMAND,
      (event) => {
        var selection = $getSelection();
        if (
          (!$isNodeSelection(selection) && isTargetWithinDecorator(event.target)) ||
          (!$isRangeSelection(selection) && !$isNodeSelection(selection))
        )
          return false;
        event.preventDefault();
        return editor.dispatchCommand(command9, false);
      },
      0
    ),
    editor.registerCommand(
      KEY_ENTER_COMMAND,
      (event) => {
        var selection = $getSelection();
        if ($isNodeSelection(selection)) {
          let nodes = selection.getNodes();
          if (nodes.length === 1 && $isDecoratorNode(nodes[0]) && !nodes[0].isInline()) {
            selection = nodes[0].selectNext();
          }
        }
        if (!$isRangeSelection(selection)) return false;
        clearSelectionTextFormats(selection, "enter", "both", textTransformConfigSignal.peek());
        if (event !== null) {
          if ((IS_IOS || IS_SAFARI || IS_APPLE_WEBKIT) && CAN_USE_BEFORE_INPUT) return false;
          event.preventDefault();
          if (event.shiftKey) return editor.dispatchCommand(INSERT_LINE_BREAK_COMMAND, false);
        }
        return editor.dispatchCommand(INSERT_PARAGRAPH_COMMAND);
      },
      0
    ),
    editor.registerCommand(
      KEY_ESCAPE_COMMAND,
      () => {
        var selection = $getSelection();
        if (!$isRangeSelection(selection)) return false;
        editor.blur();
        return true;
      },
      0
    ),
    editor.registerCommand(
      drop,
      (event) => {
        var [, files] = eventFiles(event);
        if (files.length > 0) {
          var caretPosition = getCaretPositionFromPoint(
            event.clientX,
            event.clientY,
            editor._rootElement
          );
          if (caretPosition !== null) {
            var offset = caretPosition.offset,
              targetNode = $getNearestNodeFromDOMNode(caretPosition.node);
            if (targetNode !== null) {
              caretPosition = $createRangeSelection();
              if ($isTextNode(targetNode)) {
                caretPosition.anchor.set(targetNode.getKey(), offset, "text");
                caretPosition.focus.set(targetNode.getKey(), offset, "text");
              } else {
                offset = getParentOrThrow(targetNode).getKey();
                targetNode = getIndexWithinParent(targetNode) + 1;
                caretPosition.anchor.set(offset, targetNode, "element");
                caretPosition.focus.set(offset, targetNode, "element");
              }
              caretPosition = $normalizeSelection__EXPERIMENTAL(caretPosition);
              $setSelection(caretPosition);
            }
          }
          if (
            !editor.dispatchCommand(DRAG_DROP_PASTE, files) &&
            IS_IOS &&
            files.every((item) => item.type === "text/plain")
          )
            return false;
          event.preventDefault();
          return true;
        }
        return $doDrop(event, editor);
      },
      0
    ),
    editor.registerCommand(
      dragstart,
      (event) => {
        var [f] = eventFiles(event),
          selection = $getSelection();
        if (f && !$isRangeSelection(selection)) return false;
        if (
          $isRangeSelection(selection) &&
          !selection.isCollapsed() &&
          event.dataTransfer !== null
        ) {
          setLexicalClipboardDataTransfer(event.dataTransfer, getClipboardExportData(selection));
          event = event.dataTransfer;
          f = {
            editorKey: editor.getKey(),
          };
          event.setData("application/x-lexical-drag", JSON.stringify(f));
        }
        return true;
      },
      0
    ),
    editor.registerCommand(
      dragover,
      (event) => {
        var [f] = eventFiles(event),
          selection = $getSelection();
        if (f && !$isRangeSelection(selection)) return false;
        f = getCaretPositionFromPoint(event.clientX, event.clientY, editor._rootElement);
        if (f !== null) {
          f = $getNearestNodeFromDOMNode(f.node);
          if ($isDecoratorNode(f)) {
            event.preventDefault();
          }
        }
        return true;
      },
      0
    ),
    editor.registerCommand(
      command6,
      () => {
        var selection = $getSelection();
        selection =
          $isRangeSelection(selection) && $getSlotFrame(getPointNode(selection.anchor)) !== null
            ? selection
            : null;
        var rootNode = $getRoot();
        if ($isRangeSelection(selection)) {
          rootNode = selection.anchor;
          let focus = selection.focus;
          var anchorNode = getPointNode(rootNode);
          if (root(anchorNode)) {
            rootNode.set(anchorNode.getKey(), 0, "element");
            focus.set(anchorNode.getKey(), getChildrenSize(anchorNode), "element");
            $normalizeSelectionInRoot(selection, anchorNode);
          } else {
            anchorNode = anchorNode.getTopLevelElementOrThrow();
            var parent = anchorNode.getParent();
            if (parent === null) {
              if ($isElementNode(anchorNode)) {
                rootNode.set(anchorNode.getKey(), 0, "element");
                focus.set(anchorNode.getKey(), getChildrenSize(anchorNode), "element");
                $normalizeSelectionInRoot(selection, anchorNode);
              }
            } else {
              rootNode.set(parent.getKey(), 0, "element");
              focus.set(parent.getKey(), getChildrenSize(parent), "element");
              $normalizeSelectionInRoot(selection, parent);
            }
          }
        } else {
          selection = rootNode.select(0, getChildrenSize(rootNode));
          $setSelection($normalizeSelectionInRoot(selection, rootNode));
        }
        return true;
      },
      0
    ),
    editor.registerCommand(
      copy,
      (event) => {
        copyToClipboard(editor, objectKlassEquals(event, ClipboardEvent) ? event : null);
        return true;
      },
      0
    ),
    editor.registerCommand(
      CUT_COMMAND,
      (event) => {
        onCutForRichText(event, editor);
        return true;
      },
      0
    ),
    editor.registerCommand(
      paste,
      (event) => {
        var [, files, g] = eventFiles(event);
        return shouldHandlePasteFilesSignal.peek()(files, g) &&
          editor.dispatchCommand(DRAG_DROP_PASTE, files)
          ? true
          : isDOMNode(event.target) && $isSelectionCapturedInDecoratorInput(event.target)
            ? false
            : $getSelection() !== null
              ? (onPasteForRichText(event, editor), true)
              : false;
      },
      0
    ),
    editor.registerCommand(
      KEY_SPACE_COMMAND,
      () => {
        var selection = $getSelection();
        if ($isRangeSelection(selection)) {
          clearSelectionTextFormats(selection, "space", "both", textTransformConfigSignal.peek());
        }
        return false;
      },
      0
    ),
    editor.registerCommand(
      KEY_TAB_COMMAND,
      () => {
        var selection = $getSelection();
        if ($isRangeSelection(selection)) {
          clearSelectionTextFormats(selection, "tab", "both", textTransformConfigSignal.peek());
        }
        return false;
      },
      0
    ),
    editor.registerCommand(
      MOVE_TO_END,
      (event) => {
        var selection = $getSelection();
        if ($isNodeSelection(selection)) return moveNodeSelectionToEdge(selection, false, event);
        if (!$isRangeSelection(selection)) return false;
        selection = selection.anchor;
        if (selection.type !== "element" || selection.offset !== 0) return false;
        selection = getPointNode(selection);
        if (!$isElementNode(selection)) return false;
        var firstChild = selection.getFirstChild();
        if (!$isDecoratorNode(firstChild) || !firstChild.isInline()) return false;
        firstChild = selection.getKey();
        selection = selection.selectEnd();
        if (event.shiftKey) {
          selection.anchor.set(firstChild, 0, "element");
        }
        event.preventDefault();
        event.stopPropagation();
        return true;
      },
      0
    ),
    editor.registerCommand(
      MOVE_TO_START,
      (event) => {
        var selection = $getSelection();
        if ($isNodeSelection(selection)) return moveNodeSelectionToEdge(selection, true, event);
        if (!$isRangeSelection(selection)) return false;
        var anchor = selection.anchor,
          focus = selection.focus,
          blockElement = $findMatchingParent(
            getPointNode(focus),
            (node) => $isElementNode(node) && !node.isInline()
          );
        if (blockElement === null) return false;
        var firstChild = blockElement.getFirstChild();
        if (
          !$isDecoratorNode(firstChild) ||
          !firstChild.isInline() ||
          $findMatchingParent(
            getPointNode(anchor),
            (node) => $isElementNode(node) && !node.isInline()
          ) !== blockElement
        )
          return false;
        anchor = blockElement.getKey();
        if (focus.type === "element" && focus.key === anchor && focus.offset === 0) return false;
        selection.focus.set(anchor, 0, "element");
        if (!event.shiftKey) {
          selection.anchor.set(anchor, 0, "element");
        }
        event.preventDefault();
        event.stopPropagation();
        return true;
      },
      0
    )
  );
}
function useRichTextSetup(editor) {
  useLayoutEffectImpl(
    () => mergeRegister(registerRichText(editor), registerDragonSupport(editor)),
    [editor]
  );
}
function useLexicalEditable() {
  var createSubscription = createEditableSubscription,
    [editor] = useLexicalComposerContext(),
    subscription = React.useMemo(() => createSubscription(editor), [editor, createSubscription]),
    [isEditable, setIsEditable] = React.useState(() => subscription.initialValueFn()),
    ref = React.useRef(isEditable);
  useLayoutEffectImpl(() => {
    var current = subscription.initialValueFn,
      subscribe = subscription.subscribe;
    current = current();
    if (ref.current !== current) {
      ref.current = current;
      setIsEditable(current);
    }
    return subscribe((current) => {
      ref.current = current;
      setIsEditable(current);
    });
  }, [subscription, createSubscription]);
  return isEditable;
}
function createEditableSubscription(editor) {
  return {
    initialValueFn: () => editor._editable,
    subscribe: (callback) => registerEditableListener(editor, callback),
  };
}
function RichTextPlugin({
  contentEditable: contentEditable,
  placeholder = null,
  ErrorBoundary: ErrorBoundary,
}) {
  var [editor] = useLexicalComposerContext();
  useRichTextSetup(editor);
  return (
    <>
      {contentEditable}
      <Placeholder2 content={placeholder} />
      <LegacyDecorators editor={editor} ErrorBoundary={ErrorBoundary} />
    </>
  );
}
function Placeholder2({ content: content }) {
  var [editor] = useLexicalComposerContext();
  editor = useCanShowPlaceholder(editor);
  var lexicalEditable = useLexicalEditable();
  return editor ? (typeof content === "function" ? content(lexicalEditable) : content) : null;
}
export function createOverlayCommentSelection(overlayRects, selectionContext) {
  overlayRects = [...overlayRects];
  var globalRect = new DOMRect();
  if (overlayRects.length > 0) {
    globalRect = Math.min(...overlayRects.map((item) => item.left));
    let minTop = Math.min(...overlayRects.map((item) => item.top)),
      maxRight = Math.max(...overlayRects.map((item) => item.right)),
      maxBottom = Math.max(...overlayRects.map((item) => item.bottom));
    globalRect = new DOMRect(globalRect, minTop, maxRight - globalRect, maxBottom - minTop);
  }
  return {
    element: document.createElement("div"),
    globalRect: globalRect,
    localRect: globalRect,
    viewportRect: globalRect,
    overlayRects: overlayRects,
    context: {
      startLine: 1,
      endLine: 1,
      beforeText: selectionContext.beforeText,
      afterText: selectionContext.afterText,
      textSelection: selectionContext.text,
    },
  };
}
export function useDraftCommentSelection({
  fileUri: fileUri,
  surface: surface,
  draftAnchorId: draftAnchorId,
  anchorRects: anchorRects,
  onDraftAnchorChange: onDraftAnchorChange,
  onReset: onReset,
}) {
  var { activeDraftSelection: activeDraftSelection } = useActiveDraftSelection(fileUri, surface),
    getInitialDraft = () =>
      activeDraftSelection
        ? {
            selection: activeDraftSelection,
            autoFocus: false,
          }
        : null,
    [draftState, setDraftState] = React.useState(getInitialDraft),
    [prevFileUri, setPrevFileUri] = React.useState(fileUri);
  if (prevFileUri !== fileUri) {
    setPrevFileUri(fileUri);
    onReset?.();
    setDraftState(getInitialDraft());
  }
  useOnCommentScopeChange(() => {
    onReset?.();
    setDraftState(getInitialDraft());
  });
  var selection = draftState?.selection ?? null;
  React.useEffect(() => {
    if (onDraftAnchorChange) {
      if (selection?.context.textSelection) {
        onDraftAnchorChange({
          id: draftAnchorId,
          text: selection.context.textSelection,
          beforeText: selection.context.beforeText ?? "",
          afterText: selection.context.afterText ?? "",
        });
      } else {
        onDraftAnchorChange(null);
      }
    }
  }, [selection, draftAnchorId, onDraftAnchorChange]);
  var hasResolvedDraftAnchor = Object.prototype.hasOwnProperty.call(anchorRects, draftAnchorId);
  fileUri = React.useMemo(
    () =>
      selection
        ? hasResolvedDraftAnchor
          ? [...(anchorRects[draftAnchorId] ?? [])]
          : selection.overlayRects
        : [],
    [selection, hasResolvedDraftAnchor, anchorRects, draftAnchorId]
  );
  surface = React.useCallback((selection) => {
    setDraftState({
      selection: selection,
      autoFocus: true,
    });
  }, []);
  var clearDraft = React.useCallback(() => {
    setDraftState(null);
  }, []);
  return {
    commentSelection: selection,
    autoFocus: draftState?.autoFocus ?? false,
    draftOverlayRects: fileUri,
    hasResolvedDraftAnchor: hasResolvedDraftAnchor,
    startComment: surface,
    clearDraft: clearDraft,
  };
}
export function useCommentBubbleLayout(comments, layout) {
  var positionInfos = React.useMemo(
      () =>
        comments.map((item, index) => {
          var overlayRects = [...(layout[item.id] ?? [])];
          return {
            commentId: item.id,
            cardTop: overlayRects.length > 0 ? Math.max(8, overlayRects[0].top) : 12 + index * 34,
            overlayRects: overlayRects,
          };
        }),
      [comments, layout]
    ),
    adjustedPositions = React.useMemo(() => {
      var map = new Map();
      for (let comment of comments) map.set(comment.id, 28);
      return map;
    }, [comments]);
  adjustedPositions = useAdjustedCommentPositions(positionInfos, adjustedPositions);
  return {
    positionInfos: positionInfos,
    adjustedPositions: adjustedPositions,
  };
}
export function DraftCommentHighlights({ rects: rects, testId: testId }) {
  return (
    <>
      {rects.map((item, index) => (
        <div
          key={`${item.left}:${item.top}:${index}`}
          data-testid={testId}
          className="absolute bg-primary opacity-20 pointer-events-none"
          style={toRectStyle(item)}
        />
      ))}
    </>
  );
}
export function AnchoredCommentHighlights({
  layout: layout,
  hoveredCommentId: hoveredCommentId,
  activeCommentId: activeCommentId,
  onCommentHover: onCommentHover,
  onActivate: onActivate,
  testId: testId,
}) {
  return (
    <>
      {layout.positionInfos.map((positionInfo) => {
        var opacityClass =
          hoveredCommentId === positionInfo.commentId || activeCommentId === positionInfo.commentId
            ? "opacity-35"
            : "opacity-20";
        return positionInfo.overlayRects.map((overlayRect, index) =>
          onActivate ? (
            <Button
              key={`${positionInfo.commentId}-hit-${index}`}
              variant="custom"
              size="custom"
              data-testid={testId}
              aria-label="View or edit comment"
              title="Click to view or edit comment"
              className={`absolute cursor-pointer pointer-events-auto transition-opacity duration-150 bg-primary border-none p-0 ${opacityClass}`}
              style={toRectStyle(overlayRect)}
              onMouseEnter={() => {
                onCommentHover(positionInfo.commentId);
              }}
              onMouseLeave={() => {
                onCommentHover((prevHoveredId) =>
                  prevHoveredId === positionInfo.commentId ? null : prevHoveredId
                );
              }}
              onClick={() => {
                onActivate(positionInfo.commentId);
              }}
            />
          ) : (
            <div
              key={`${positionInfo.commentId}-hit-${index}`}
              data-testid={testId}
              className={`absolute pointer-events-none transition-opacity duration-150 bg-primary ${opacityClass}`}
              style={toRectStyle(overlayRect)}
            />
          )
        );
      })}
    </>
  );
}
export function FloatingCommentBox({
  selection: selection,
  top: top,
  fileUri: fileUri,
  surface: surface,
  autoFocus: autoFocus,
  onCancel: onCancel,
  onSubmit: onSubmit,
}) {
  return (
    <CommentBox
      absolutePositioning={{
        left: 12,
        right: 12,
        top: top,
      }}
      onCancel={onCancel}
      onSubmit={onSubmit}
      fileUri={fileUri}
      positioningMetadata={{
        surface: surface,
        selectionContext: selection.context,
      }}
      disableAutoFocus={!autoFocus}
      layout="floating"
    />
  );
}
export function CommentBubbleGutter({
  layout: layout,
  hoveredCommentId: hoveredCommentId,
  onCommentHover: onCommentHover,
  pendingComments: pendingComments,
  editComment: editComment,
  removeComment: removeComment,
  hostWidth: hostWidth,
  fileUri: fileUri,
  activeCommentTarget: activeCommentTarget,
  onActiveCommentTargetFocused: onActiveCommentTargetFocused,
  onActiveCommentTargetDismissed: onActiveCommentTargetDismissed,
  disableScrollIntoView: disableScrollIntoView,
}) {
  return layout.positionInfos.length === 0 ? null : (
    <div
      className="absolute right-3 top-0 bottom-0 w-7 pointer-events-none flex flex-col items-center z-10"
      data-find-ignore="true"
    >
      {layout.positionInfos.map((positionInfo) => (
        <CommentBubble
          key={positionInfo.commentId}
          commentId={positionInfo.commentId}
          top={layout.adjustedPositions.get(positionInfo.commentId) ?? positionInfo.cardTop}
          isHovered={hoveredCommentId === positionInfo.commentId}
          onCommentHover={onCommentHover}
          pendingComments={pendingComments}
          editComment={editComment}
          removeComment={removeComment}
          popoverWidth={Math.min(480, hostWidth - 24)}
          activeCommentTarget={activeCommentTarget}
          onActiveCommentTargetFocused={onActiveCommentTargetFocused}
          onActiveCommentTargetDismissed={onActiveCommentTargetDismissed}
          disableScrollIntoView={disableScrollIntoView}
          fileUri={fileUri}
        />
      ))}
    </div>
  );
}
export function computeSelectionPopupAnchor(container, selectionRect) {
  var boundingClientRect = container.getBoundingClientRect(),
    visibleTop = Math.max(boundingClientRect.top, 0),
    visibleBottom = Math.min(boundingClientRect.bottom, window.innerHeight),
    anchorX = selectionRect
      ? selectionRect.left + 10
      : boundingClientRect.left + container.clientWidth / 2;
  selectionRect = Math.min(
    Math.max(
      selectionRect
        ? selectionRect.top + selectionRect.height / 2 + 8
        : (visibleTop + visibleBottom) / 2,
      visibleTop + 8
    ),
    visibleBottom - 8
  );
  return {
    globalRect: new DOMRect(anchorX + window.scrollX, selectionRect + window.scrollY, 0, 0),
    localRect: new DOMRect(
      container.scrollLeft + anchorX - boundingClientRect.left,
      container.scrollTop + selectionRect - boundingClientRect.top,
      0,
      0
    ),
    viewportRect: new DOMRect(anchorX, selectionRect, 0, 0),
  };
}
function quoteSelectionToEditor({
  fileUri: value,
  selection: selection,
  editor: editor,
  clearSelection: clearSelection,
  supportsLineNumbers = true,
  focusEditor = true,
}) {
  if (!value || !selection || !editor) return false;
  var startLine = supportsLineNumbers ? Math.max(0, selection.context.startLine - 1) : 0,
    endLine = supportsLineNumbers ? Math.max(0, selection.context.endLine - 1) : 0;
  value = {
    absoluteUri: parseUri(value)
      .with({
        fragment: null,
      })
      .toString(),
    startLine: startLine,
    endLine: endLine,
  };
  selection = supportsLineNumbers
    ? create(codeiumCommonPb.ContextScopeItemSchema, {
        scopeItem: {
          case: "fileLineRange",
          value: value,
        },
      })
    : create(codeiumCommonPb.ContextScopeItemSchema, {
        scopeItem: {
          case: "textBlock",
          value: {
            identifier: {
              case: "fileLineRange",
              value: value,
            },
            content: selection.context.textSelection,
          },
        },
      });
  insertContextScopeMention(editor, selection);
  if (focusEditor) {
    editor.focus();
  }
  clearSelection();
  return true;
}
function scheduleFocusWithHostBridge({
  doc: doc,
  cancelPendingRef: cancelPendingRef,
  hasHostFocusBridge: hasHostFocusBridge,
  trySynchronously: trySynchronously,
  tryFocus: tryFocus,
  isInsideTarget: isInsideTarget,
}) {
  cancelPendingRef.current?.();
  var hasDocFocus = doc.hasFocus();
  if (trySynchronously && hasDocFocus && tryFocus()) return noopCallback;
  var defaultView = doc.defaultView;
  if (!defaultView || (!hasDocFocus && !hasHostFocusBridge)) return noopCallback;
  var isCancelled = false,
    rafId = null,
    timeoutId = null,
    hasRetried = false,
    current = () => {
      if (!isCancelled) {
        isCancelled = true;
        if (rafId !== null) {
          defaultView.cancelAnimationFrame(rafId);
          rafId = null;
        }
        if (timeoutId !== null) {
          defaultView.clearTimeout(timeoutId);
          timeoutId = null;
        }
        if (hasHostFocusBridge) {
          defaultView.removeEventListener("focus", handleWindowFocus);
          doc.removeEventListener("pointerdown", handlePointerDown, true);
          doc.removeEventListener("mousedown", handlePointerDown, true);
        }
        if (cancelPendingRef.current === current) {
          cancelPendingRef.current = null;
        }
      }
    },
    scheduleFocusFrame = () => {
      if (!(isCancelled || rafId !== null)) {
        rafId = defaultView.requestAnimationFrame(() => {
          rafId = null;
          if (!isCancelled) {
            if (doc.hasFocus()) {
              if (tryFocus()) {
                current();
                return;
              }
              if (hasHostFocusBridge && !hasRetried) {
                hasRetried = true;
                scheduleFocusFrame();
                return;
              }
            }
            current();
          }
        });
      }
    },
    handlePointerDown = (event) => {
      if (!(event.target instanceof Node && isInsideTarget(event.target))) {
        current();
      }
    },
    handleWindowFocus = () => {
      if (!isCancelled) {
        if (doc.hasFocus() && tryFocus()) {
          current();
        } else {
          hasRetried = true;
          scheduleFocusFrame();
        }
      }
    };
  cancelPendingRef.current = current;
  if (hasHostFocusBridge) {
    doc.addEventListener("pointerdown", handlePointerDown, true);
    doc.addEventListener("mousedown", handlePointerDown, true);
    timeoutId = defaultView.setTimeout(current, 1500);
  }
  if (hasDocFocus) {
    scheduleFocusFrame();
  } else {
    defaultView.addEventListener("focus", handleWindowFocus, {
      once: true,
    });
  }
  return current;
}
function toScaledDomRects(rects, scale = 1) {
  return rects.map((item) =>
    scale === 1
      ? new DOMRect(item.x, item.y, item.width, item.height)
      : new DOMRect(item.x * scale, item.y * scale, item.width * scale, item.height * scale)
  );
}
function toWebviewCommentSelection(selection, scale = 1) {
  scale = createOverlayCommentSelection(toScaledDomRects(selection.rects, scale), {
    text: selection.text,
    beforeText: selection.beforeText,
    afterText: selection.afterText,
  });
  if (
    !selection.isElementSelection &&
    selection.locator === undefined &&
    selection.croppedImageDataUrl === undefined
  )
    return scale;
  var context = {
    ...scale.context,
  };
  if (selection.locator !== undefined) {
    context.locator = selection.locator;
  }
  if (selection.isElementSelection !== undefined) {
    context.isElementSelection = selection.isElementSelection;
  }
  if (selection.croppedImageDataUrl !== undefined) {
    context.croppedImageDataUrl = selection.croppedImageDataUrl;
  }
  return {
    ...scale,
    context: context,
  };
}
function getWebviewWebContentsId3(webview) {
  try {
    let webContentsId = webview?.getWebContentsId?.();
    return typeof webContentsId === "number" && webContentsId > 0 ? webContentsId : 0;
  } catch {
    return 0;
  }
}
function getDeviceChooserWebviewUrl(webview) {
  try {
    let url = webview?.getURL?.();
    return typeof url === "string" && url && url !== "about:blank" ? url : undefined;
  } catch {}
}
function normalizeHttpOrigin(rawUrl) {
  rawUrl = rawUrl?.trim() ?? "";
  var lowerUrl = rawUrl.toLowerCase();
  if (!rawUrl || lowerUrl === "null" || lowerUrl === "unknown") return null;
  if (lowerUrl.startsWith("blob:")) return normalizeHttpOrigin(rawUrl.slice(5));
  try {
    let parsedUrl = new URL(rawUrl);
    return parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:"
      ? parsedUrl.origin
      : null;
  } catch {
    return null;
  }
}
function formatDeviceChooserTitle(origin, kind, topOrigin) {
  kind = kind === "hid" ? "a HID device" : kind === "usb" ? "a USB device" : "a serial port";
  origin = normalizeHttpOrigin(origin);
  topOrigin = normalizeHttpOrigin(topOrigin);
  return origin
    ? topOrigin && origin !== topOrigin
      ? `An embedded page at ${origin} wants to connect to ${kind}`
      : `${origin} wants to connect to ${kind}`
    : topOrigin
      ? `An embedded page on this page wants to connect to ${kind}`
      : `This page wants to connect to ${kind}`;
}
function getDeviceChooserAnchorBox(current) {
  if (
    !current?.isConnected ||
    (typeof current.closest === "function" &&
      current.closest('[data-side-panel-open="false"], [data-aux-pane-open="false"]') !== null)
  )
    return null;
  var { boundsCss: boundsCss, visible: visible } = getElementVisibleBounds(
    current,
    current.ownerDocument?.defaultView
  );
  if (!visible) return null;
  current = boundsCss.width >= 200 ? 12 : Math.max(0, Math.floor((boundsCss.width - 160) / 2));
  var verticalInset = boundsCss.height >= 160 ? 8 : Math.max(0, Math.floor(boundsCss.height / 16));
  return {
    top: boundsCss.y + verticalInset,
    left: boundsCss.x + current,
    width: Math.min(340, Math.max(0, boundsCss.width - current * 2)),
    maxHeight: Math.max(0, boundsCss.height - verticalInset * 2),
  };
}
function sendDeviceChooserResponse(current, requestId, response) {
  Promise.resolve(current?.(requestId, response)).catch(() => {});
}
function reconcileDeviceChooserTeardown(chooserState) {
  var webviewPool = getWebviewPool(),
    poolKeys = webviewPool.keys();
  if (chooserState.mountedTabs.size > 0 || chooserState.guardCount > 0 || poolKeys.length === 0) {
    chooserState.poolCleanupObserver?.disconnect();
    chooserState.poolCleanupObserver = null;
    if (chooserState.mountedTabs.size === 0 && chooserState.guardCount === 0) {
      var poolCleanupObserver = chooserState.unsubscribe;
      chooserState.unsubscribe = null;
      poolCleanupObserver?.();
    }
  } else if (!chooserState.poolCleanupObserver && typeof MutationObserver !== "undefined") {
    poolCleanupObserver = new MutationObserver(() => {
      reconcileDeviceChooserTeardown(chooserState);
    });
    webviewPool = webviewPool.get(poolKeys[0]);
    poolKeys = webviewPool?.ownerDocument?.body ?? document.body;
    for (let observeTarget of new Set([webviewPool?.parentElement?.parentElement, poolKeys])) {
      if (observeTarget)
        poolCleanupObserver.observe(observeTarget, {
          childList: true,
        });
    }
    chooserState.poolCleanupObserver = poolCleanupObserver;
  }
}
function scheduleDeviceChooserTeardown(orCreateDeviceChooserRegistry) {
  if (!(
    orCreateDeviceChooserRegistry.mountedTabs.size ||
    orCreateDeviceChooserRegistry.guardCount ||
    orCreateDeviceChooserRegistry.teardownScheduled
  )) {
    orCreateDeviceChooserRegistry.teardownScheduled = true;
    queueMicrotask(() => {
      orCreateDeviceChooserRegistry.teardownScheduled = false;
      reconcileDeviceChooserTeardown(orCreateDeviceChooserRegistry);
    });
  }
}
function getOrCreateDeviceChooserRegistry(onWebviewDeviceChooserEvent, latestRespond) {
  var registryState = deviceChooserStateMap.get(onWebviewDeviceChooserEvent);
  if (!registryState) {
    registryState = {
      mountedTabs: new Map(),
      guardCount: 0,
      unsubscribe: null,
      teardownScheduled: false,
      poolCleanupObserver: null,
      latestRespond: latestRespond,
    };
    deviceChooserStateMap.set(onWebviewDeviceChooserEvent, registryState);
  }
  var registry = registryState;
  registry.poolCleanupObserver?.disconnect();
  registry.poolCleanupObserver = null;
  registry.latestRespond = latestRespond;
  if (!registry.unsubscribe) {
    registry.unsubscribe = onWebviewDeviceChooserEvent((chooserEvent) => {
      if (chooserEvent.type !== "open")
        for (var action of registry.mountedTabs.values()) {
          if (action.getActiveRequestId() === chooserEvent.requestId) {
            action.onChooserEvent(chooserEvent);
            break;
          }
        }
      else {
        action = getWebviewPool();
        var webContentsId = chooserEvent.webContentsId,
          pooledWebview =
            webContentsId > 0 ? findPooledWebviewById(action, webContentsId) : undefined,
          targetTab = chooserEvent.tabKey
            ? registry.mountedTabs.get(chooserEvent.tabKey)
            : ([...registry.mountedTabs.values()].find(
                (item) => webContentsId > 0 && item.getWebContentsId() === webContentsId
              ) ?? (pooledWebview ? registry.mountedTabs.get(pooledWebview.key) : undefined));
        if (targetTab) targetTab.onChooserEvent(chooserEvent);
        else {
          action =
            (chooserEvent.tabKey && action.has(chooserEvent.tabKey)) || pooledWebview
              ? "cancel"
              : "unclaimed";
          sendDeviceChooserResponse(registry.latestRespond, chooserEvent.requestId, {
            action: action,
          });
        }
      }
    });
  }
  return registry;
}
export function retainDeviceChooserListener(
  onWebviewDeviceChooserEvent,
  respondWebviewDeviceChooser
) {
  var orCreateDeviceChooserRegistry = getOrCreateDeviceChooserRegistry(
    onWebviewDeviceChooserEvent,
    respondWebviewDeviceChooser
  );
  orCreateDeviceChooserRegistry.guardCount += 1;
  var released = false;
  return () => {
    if (!released) {
      released = true;
      orCreateDeviceChooserRegistry.guardCount = Math.max(
        0,
        orCreateDeviceChooserRegistry.guardCount - 1
      );
      scheduleDeviceChooserTeardown(orCreateDeviceChooserRegistry);
    }
  };
}
export function WebviewDeviceChooser(props) {
  var tabKey = props.tabKey,
    webview = props.webview,
    anchorRef = props.anchorRef,
    pageUrl = props.pageUrl,
    isAgentControlled = props.isAgentControlled ?? false;
  props = useFeatureManager().get("electronNativeFeature");
  var onWebviewDeviceChooserEvent = props?.onWebviewDeviceChooserEvent,
    respondWebviewDeviceChooser = props?.respondWebviewDeviceChooser;
  props = usePortalContainer();
  var id = React.useId(),
    [chooserState, setChooserState] = React.useState(null),
    [anchorBox, setAnchorBox] = React.useState(null),
    ref = React.useRef(null),
    ref2 = React.useRef(null),
    idRef = React.useRef(null),
    ref3 = React.useRef(webview),
    ref4 = React.useRef(respondWebviewDeviceChooser),
    ref5 = React.useRef(isAgentControlled),
    requestIdRef = React.useRef(null),
    hasResponder = !!respondWebviewDeviceChooser;
  React.useLayoutEffect(() => {
    ref3.current = webview;
    ref4.current = respondWebviewDeviceChooser;
    ref5.current = isAgentControlled;
    var registry = onWebviewDeviceChooserEvent
      ? deviceChooserStateMap.get(onWebviewDeviceChooserEvent)
      : undefined;
    if (registry && respondWebviewDeviceChooser) {
      registry.latestRespond = respondWebviewDeviceChooser;
    }
  }, [isAgentControlled, respondWebviewDeviceChooser, onWebviewDeviceChooserEvent, webview]);
  var cancelChooser = React.useCallback(() => {
    var requestId = requestIdRef.current;
    requestIdRef.current = null;
    if (requestId) {
      sendDeviceChooserResponse(ref4.current, requestId, {
        action: "cancel",
      });
    }
    setChooserState((prev) => (prev ? null : prev));
    setAnchorBox((prev) => (prev ? null : prev));
  }, []);
  React.useEffect(() => {
    if (isAgentControlled) {
      cancelChooser();
    }
  }, [cancelChooser, isAgentControlled]);
  React.useEffect(() => {
    var respond = ref4.current;
    if (onWebviewDeviceChooserEvent && hasResponder && respond) {
      var webviewPool = getWebviewPool(),
        tabEntry = {
          tabKey: tabKey,
          getWebContentsId: () =>
            getWebviewWebContentsId3(ref3.current) ||
            getWebviewWebContentsId3(webviewPool.get(tabKey) ?? null),
          getActiveRequestId: () => requestIdRef.current,
          onChooserEvent: (chooserEvent) => {
            if (chooserEvent.type === "close") {
              requestIdRef.current = null;
              setChooserState(null);
              setAnchorBox(null);
            } else if (chooserEvent.type === "update")
              setChooserState((prev) => {
                if (!prev || prev.requestId !== chooserEvent.requestId) return prev;
                var hasSelectedDevice =
                  prev.selectedDeviceId !== null &&
                  chooserEvent.devices.some((device) => device.id === prev.selectedDeviceId);
                return {
                  ...prev,
                  devices: chooserEvent.devices,
                  selectedDeviceId: hasSelectedDevice ? prev.selectedDeviceId : null,
                };
              });
            else {
              var requestId = requestIdRef.current,
                deviceChooserAnchorBox = getDeviceChooserAnchorBox(anchorRef.current);
              if (ref5.current || !deviceChooserAnchorBox) {
                cancelChooser();
                if (requestId !== chooserEvent.requestId) {
                  sendDeviceChooserResponse(ref4.current, chooserEvent.requestId, {
                    action: "cancel",
                  });
                }
              } else {
                if (requestId && requestId !== chooserEvent.requestId) {
                  sendDeviceChooserResponse(ref4.current, requestId, {
                    action: "cancel",
                  });
                }
                requestIdRef.current = chooserEvent.requestId;
                sendDeviceChooserResponse(ref4.current, chooserEvent.requestId, {
                  action: "claim",
                });
                setAnchorBox(deviceChooserAnchorBox);
                setChooserState({
                  ...chooserEvent,
                  selectedDeviceId: null,
                });
              }
            }
          },
        },
        orCreateDeviceChooserRegistry = getOrCreateDeviceChooserRegistry(
          onWebviewDeviceChooserEvent,
          respond
        );
      orCreateDeviceChooserRegistry.mountedTabs.set(tabKey, tabEntry);
      return () => {
        if (orCreateDeviceChooserRegistry.mountedTabs.get(tabKey) === tabEntry) {
          orCreateDeviceChooserRegistry.mountedTabs.delete(tabKey);
        }
        scheduleDeviceChooserTeardown(orCreateDeviceChooserRegistry);
        cancelChooser();
      };
    }
  }, [anchorRef, cancelChooser, hasResponder, onWebviewDeviceChooserEvent, tabKey]);
  var requestId = chooserState?.requestId ?? null,
    devices = chooserState?.devices;
  React.useEffect(() => {
    if (requestId) {
      idRef.current = null;
      if ((ref.current?.ownerDocument ?? document).hasFocus()) {
        ref.current?.focus();
      }
    }
  }, [requestId]);
  React.useLayoutEffect(() => {
    if (devices && idRef.current !== null && !devices.some((item) => item.id === idRef.current)) {
      idRef.current = null;
      let ownerDocument = ref.current?.ownerDocument ?? document;
      if (ownerDocument.hasFocus() && !ref.current?.contains(ownerDocument.activeElement)) {
        ref.current?.focus();
      }
    }
  }, [devices]);
  var isOpen = chooserState !== null;
  React.useLayoutEffect(() => {
    if (isOpen) {
      var updateAnchorBox = () => {
        var deviceChooserAnchorBox = getDeviceChooserAnchorBox(anchorRef.current);
        if (deviceChooserAnchorBox) {
          setAnchorBox((prev) =>
            prev?.top === deviceChooserAnchorBox.top &&
            prev.left === deviceChooserAnchorBox.left &&
            prev.width === deviceChooserAnchorBox.width &&
            prev.maxHeight === deviceChooserAnchorBox.maxHeight
              ? prev
              : deviceChooserAnchorBox
          );
        } else {
          cancelChooser();
        }
      };
      updateAnchorBox();
      for (
        var currentElement = anchorRef.current,
          ownerDocument = currentElement?.ownerDocument ?? document,
          defaultView = ownerDocument.defaultView ?? window,
          resizeObserver =
            currentElement && globalThis.ResizeObserver
              ? new ResizeObserver(updateAnchorBox)
              : null,
          mutationObserver =
            currentElement && globalThis.MutationObserver
              ? new MutationObserver(updateAnchorBox)
              : null;
        currentElement && currentElement !== ownerDocument.documentElement;
        currentElement = currentElement.parentElement
      ) {
        resizeObserver?.observe(currentElement);
        mutationObserver?.observe(currentElement, {
          attributes: true,
          attributeFilter: attributeFilter2,
        });
      }
      defaultView.addEventListener("resize", updateAnchorBox);
      return () => {
        resizeObserver?.disconnect();
        mutationObserver?.disconnect();
        defaultView.removeEventListener("resize", updateAnchorBox);
      };
    }
  }, [anchorRef, cancelChooser, isOpen]);
  if (!chooserState || !anchorBox) return <></>;
  var sendResponse = (response) => {
      if (requestIdRef.current === chooserState.requestId) {
        requestIdRef.current = null;
        setChooserState(null);
        setAnchorBox(null);
        sendDeviceChooserResponse(ref4.current, chooserState.requestId, response);
      }
    },
    selectedDeviceId = chooserState.selectedDeviceId,
    hasValidSelection =
      selectedDeviceId !== null &&
      chooserState.devices.some((device) => device.id === selectedDeviceId),
    focusableDeviceId = hasValidSelection
      ? selectedDeviceId
      : (chooserState.devices[0]?.id ?? null);
  pageUrl = ReactDOM.createPortal(
    <div
      key={chooserState.requestId}
      ref={ref}
      role="dialog"
      aria-modal="false"
      aria-labelledby={id}
      tabIndex={-1}
      data-browser-occluder="true"
      data-testid="webview-device-chooser-bubble"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          sendResponse({
            action: "cancel",
          });
        } else {
          var length = chooserState.devices.length,
            target = event.target;
          if (
            length !== 0 &&
            LISTBOX_NAV_KEYS.has(event.key) &&
            (target === ref.current || (target instanceof Node && ref2.current?.contains(target)))
          ) {
            event.preventDefault();
            target =
              selectedDeviceId !== null
                ? chooserState.devices.findIndex((device) => device.id === selectedDeviceId)
                : -1;
            event =
              event.key === "Home" || (event.key === "ArrowDown" && target < 0)
                ? 0
                : event.key === "End" || (event.key === "ArrowUp" && target < 0)
                  ? length - 1
                  : (target + (event.key === "ArrowDown" ? 1 : length - 1)) % length;
            var id = chooserState.devices[event].id;
            setChooserState((prev) =>
              prev
                ? {
                    ...prev,
                    selectedDeviceId: id,
                  }
                : prev
            );
            if ((ref.current?.ownerDocument ?? document).hasFocus()) {
              ref2.current?.querySelectorAll('[role="option"]')[event]?.focus();
            }
          }
        }
      }}
      style={{
        top: `${anchorBox.top}px`,
        left: `${anchorBox.left}px`,
        width: `${anchorBox.width}px`,
        maxWidth: `${anchorBox.width}px`,
        maxHeight: `${anchorBox.maxHeight}px`,
      }}
      className={joinClassNames(
        "fixed flex flex-col gap-3 overflow-hidden rounded-xl border border-border bg-card text-foreground shadow-lg p-3 pointer-events-auto select-none focus:outline-none",
        "z-[6000]"
      )}
    >
      <div
        id={id}
        data-testid="webview-device-chooser-heading"
        className="shrink-0 font-medium text-foreground break-words"
      >
        {formatDeviceChooserTitle(
          chooserState.origin,
          chooserState.kind,
          getDeviceChooserWebviewUrl(webview) ?? pageUrl
        )}
      </div>
      <div
        ref={ref2}
        role="listbox"
        aria-labelledby={id}
        data-testid="webview-device-chooser-list"
        className={joinClassNames(
          "flex h-44 min-h-12 shrink overflow-y-auto rounded-lg border border-border bg-background",
          chooserState.devices.length === 0
            ? "items-center justify-center p-2"
            : "flex-col gap-0.5 p-1"
        )}
      >
        {chooserState.devices.length === 0 ? (
          <div
            data-testid="webview-device-chooser-empty"
            className="text-center text-sm text-muted-foreground"
          >
            No compatible devices found.
          </div>
        ) : (
          chooserState.devices.map((device) => {
            var isSelected = device.id === selectedDeviceId;
            return React.createElement(
              "button",
              {
                key: device.id,
                type: "button",
                role: "option",
                "aria-selected": isSelected,
                tabIndex: device.id === focusableDeviceId ? 0 : -1,
                "data-testid": "webview-device-chooser-option",
                ["data-device-id"]: device.id,
                onClick: () => {
                  setChooserState((prev) =>
                    prev
                      ? {
                          ...prev,
                          selectedDeviceId: device.id,
                        }
                      : prev
                  );
                },
                onFocus: () => {
                  idRef.current = device.id;
                },
                onBlur: (blurEvent) => {
                  if (blurEvent.currentTarget.isConnected) {
                    idRef.current = null;
                  }
                },
                className: joinClassNames(
                  "flex w-full shrink-0 items-center rounded-md px-2 py-1.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isSelected
                    ? "bg-secondary text-foreground font-medium"
                    : "text-foreground font-normal hover:bg-muted"
                ),
              },
              <span className="truncate">{device.label}</span>
            );
          })
        )}
      </div>
      <div className="flex shrink-0 items-center justify-end gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => {
            sendResponse({
              action: "cancel",
            });
          }}
          data-testid="webview-device-chooser-cancel"
        >
          Cancel
        </Button>
        <Button
          type="button"
          variant="primary"
          size="sm"
          disabled={!hasValidSelection}
          onClick={() => {
            if (selectedDeviceId !== null) {
              sendResponse({
                action: "select",
                deviceId: selectedDeviceId,
              });
            }
          }}
          data-testid="webview-device-chooser-connect"
        >
          Connect
        </Button>
      </div>
    </div>,
    props
  );
  return <>{pageUrl}</>;
}
function safeGetWebContentsId(webview) {
  if (!webview || typeof webview.getWebContentsId !== "function") return 0;
  try {
    let webContentsId = webview.getWebContentsId();
    return typeof webContentsId === "number" && webContentsId > 0 ? webContentsId : 0;
  } catch {
    return 0;
  }
}
function tryGetWebviewUrl(webview) {
  if (webview && typeof webview.getURL === "function")
    try {
      let url = webview.getURL();
      return typeof url === "string" && url && url !== "about:blank" ? url : undefined;
    } catch {}
}
function parseHttpOrigin(rawUrl) {
  if (!rawUrl) return null;
  rawUrl = rawUrl.trim();
  var lowerUrl = rawUrl.toLowerCase();
  if (!rawUrl || lowerUrl === "null" || lowerUrl === "unknown") return null;
  if (lowerUrl.startsWith("blob:")) return parseHttpOrigin(rawUrl.slice(5));
  try {
    let parsedUrl = new URL(rawUrl);
    if (parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:") return parsedUrl.origin;
  } catch {}
  return null;
}
function formatWebviewPromptOrigin(origin, url = "", topPageUrl) {
  origin = origin.trim();
  url = parseHttpOrigin(origin) ?? (origin === "" ? parseHttpOrigin(url) : null);
  topPageUrl = parseHttpOrigin(topPageUrl);
  return url
    ? topPageUrl && url !== topPageUrl
      ? `An embedded page at ${url} says`
      : `${url} says`
    : topPageUrl
      ? "An embedded page on this page says"
      : "This page says";
}
function getWebviewPromptAnchorBox(current) {
  if (
    !current ||
    (current &&
      typeof current.closest === "function" &&
      current.closest('[data-side-panel-open="false"]') !== null)
  )
    return null;
  current = current.getBoundingClientRect();
  return current.width < 2 || current.height < 2
    ? null
    : {
        top: Math.round(current.top + 12),
        left: Math.round(current.left + current.width / 2),
        maxWidth: Math.max(240, Math.min(420, Math.round(current.width - 24))),
      };
}
function WebviewPromptCard({
  prompt: a,
  anchorBox: anchorBox,
  topPageUrl: topPageUrl,
  onSubmit: onSubmit,
  onCancel: onCancel,
}) {
  var [value, setValue] = React.useState(a.defaultValue),
    ref = React.useRef(null),
    id = React.useId();
  topPageUrl = formatWebviewPromptOrigin(a.origin, a.url, topPageUrl);
  React.useEffect(() => {
    if (document.hasFocus()) {
      ref.current?.focus();
      ref.current?.select();
    }
  }, []);
  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby={id}
      data-browser-occluder="true"
      data-testid="webview-prompt-card"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          onCancel(a.promptId);
        }
      }}
      style={{
        top: `${anchorBox.top}px`,
        left: `${anchorBox.left}px`,
        maxWidth: `${anchorBox.maxWidth}px`,
      }}
      className={joinClassNames(
        "fixed -translate-x-1/2 w-[420px] rounded-xl border border-border",
        "bg-card text-foreground shadow-lg p-4 pointer-events-auto select-text",
        "z-[6000]"
      )}
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit(a.promptId, value);
        }}
        className="flex flex-col gap-3"
      >
        <div className="flex flex-col gap-1 min-w-0">
          <div
            id={id}
            data-testid="webview-prompt-origin"
            className="text-sm font-medium text-secondary-foreground break-all"
          >
            {topPageUrl}
          </div>
          {a.message && (
            <div
              data-testid="webview-prompt-message"
              className="text-foreground leading-snug break-words whitespace-pre-wrap max-h-32 overflow-y-auto"
            >
              {a.message}
            </div>
          )}
        </div>
        <input
          ref={ref}
          type="text"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
          }}
          aria-label={a.message || topPageUrl}
          data-testid="webview-prompt-input"
          className={joinClassNames(
            "w-full h-8 px-2.5 rounded-md border border-border",
            "bg-background text-foreground",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          )}
        />
        <div className="flex items-center justify-end gap-2 pt-0.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              onCancel(a.promptId);
            }}
            data-testid="webview-prompt-cancel"
          >
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm" data-testid="webview-prompt-ok">
            OK
          </Button>
        </div>
      </form>
    </div>
  );
}
function disconnectPoolCleanupObserver(registry) {
  if (registry.poolCleanupObserver) {
    registry.poolCleanupObserver.disconnect();
    registry.poolCleanupObserver = null;
  }
}
function reconcileWebviewPromptTeardown(registry) {
  if (registry.mountedTabs.size > 0) disconnectPoolCleanupObserver(registry);
  else {
    var webviewPool = getWebviewPool(),
      poolKeys = webviewPool.keys();
    if (poolKeys.length === 0) {
      disconnectPoolCleanupObserver(registry);
      if (registry.unsubscribe) {
        var poolCleanupObserver = registry.unsubscribe;
        registry.unsubscribe = null;
        poolCleanupObserver();
      }
    } else if (!(registry.poolCleanupObserver || typeof MutationObserver === "undefined")) {
      poolCleanupObserver = new MutationObserver(() => {
        reconcileWebviewPromptTeardown(registry);
      });
      poolKeys = webviewPool.get(poolKeys[0]);
      webviewPool = poolKeys?.parentElement?.parentElement ?? null;
      poolKeys =
        poolKeys?.ownerDocument?.body ?? (typeof document !== "undefined" ? document.body : null);
      if (webviewPool)
        poolCleanupObserver.observe(webviewPool, {
          childList: true,
        });
      if (poolKeys && poolKeys !== webviewPool)
        poolCleanupObserver.observe(poolKeys, {
          childList: true,
        });
      registry.poolCleanupObserver = poolCleanupObserver;
    }
  }
}
function findPromptTargetTab(registry, promptEvent) {
  if (promptEvent.tabKey) return registry.mountedTabs.get(promptEvent.tabKey);
  if (!(promptEvent.webContentsId <= 0)) {
    for (var tabEntry of registry.mountedTabs.values()) {
      let webContentsId = tabEntry.getWebContentsId();
      if (webContentsId > 0) {
        if (tabEntry.provisionalWebContentsId !== undefined)
          tabEntry.provisionalWebContentsId = undefined;
        if (webContentsId === promptEvent.webContentsId) return tabEntry;
      } else if (tabEntry.provisionalWebContentsId === promptEvent.webContentsId) return tabEntry;
    }
    var webviewPool = getWebviewPool();
    if ((tabEntry = findPooledWebviewById(webviewPool, promptEvent.webContentsId)))
      return registry.mountedTabs.get(tabEntry.key);
    if (
      !webviewPool.keys().some((item) => {
        if (registry.mountedTabs.has(item)) return false;
        item = webviewPool.get(item) ?? null;
        return !(
          !item ||
          item.tagName?.toLowerCase() !== "webview" ||
          safeGetWebContentsId(item) !== 0
        );
      }) &&
      ((tabEntry = [...registry.mountedTabs.values()].filter(
        (item) => !item.useWcvBrowser && item.getWebContentsId() === 0
      )),
      tabEntry.length === 1 && tabEntry[0].canAcceptPrompt())
    ) {
      tabEntry = tabEntry[0];
      tabEntry.provisionalWebContentsId = promptEvent.webContentsId;
      return tabEntry;
    }
  }
}
function registerWebviewPromptListener(onWebviewPromptRequest, tabEntry) {
  var registryState = webviewPromptRegistryMap.get(onWebviewPromptRequest);
  if (!registryState) {
    registryState = {
      mountedTabs: new Map(),
      unsubscribe: null,
      teardownScheduled: false,
      poolCleanupObserver: null,
      latestRespond: tabEntry.getRespond(),
    };
    webviewPromptRegistryMap.set(onWebviewPromptRequest, registryState);
  }
  var registry = registryState;
  disconnectPoolCleanupObserver(registry);
  registry.mountedTabs.set(tabEntry.tabKey, tabEntry);
  registry.latestRespond = tabEntry.getRespond() ?? registry.latestRespond;
  if (!registry.unsubscribe) {
    registry.unsubscribe = onWebviewPromptRequest((promptEvent) => {
      var promptTargetTab = findPromptTargetTab(registry, promptEvent);
      if (promptTargetTab) promptTargetTab.onPromptEvent(promptEvent);
      else if (!promptEvent.dismissed) {
        let respond;
        for (let mountedTab of registry.mountedTabs.values())
          if ((respond = mountedTab.getRespond())) break;
        (respond ?? registry.latestRespond)?.(promptEvent.promptId, null);
      }
    });
  }
  return () => {
    if (registry.mountedTabs.get(tabEntry.tabKey) === tabEntry) {
      registry.mountedTabs.delete(tabEntry.tabKey);
    }
    if (!(registry.mountedTabs.size !== 0 || registry.teardownScheduled)) {
      registry.teardownScheduled = true;
      queueMicrotask(() => {
        registry.teardownScheduled = false;
        reconcileWebviewPromptTeardown(registry);
      });
    }
  };
}
export function WebviewPromptOverlay({
  tabKey: tabKey,
  webview: webview,
  anchorRef: anchorRef,
  pageUrl: pageUrl,
  useWcvBrowser = false,
  isAgentControlled = false,
}) {
  var electronFeature = useFeatureManager().get("electronNativeFeature"),
    onWebviewPromptRequest = electronFeature?.onWebviewPromptRequest,
    handleSubmit = electronFeature?.respondWebviewPrompt;
  electronFeature = usePortalContainer();
  var [activePrompt, setActivePrompt] = React.useState(null),
    [anchorBox, setAnchorBox] = React.useState(null),
    ref = React.useRef(webview);
  ref.current = webview;
  var ref2 = React.useRef(handleSubmit);
  ref2.current = handleSubmit;
  var ref3 = React.useRef(isAgentControlled);
  ref3.current = isAgentControlled;
  var promptIdRef = React.useRef(null);
  React.useEffect(() => {
    if (isAgentControlled) {
      var promptId = promptIdRef.current;
      promptIdRef.current = null;
      if (promptId) {
        ref2.current?.(promptId, null);
      }
      setActivePrompt(null);
      setAnchorBox(null);
    }
  }, [isAgentControlled, setActivePrompt, setAnchorBox]);
  React.useEffect(() => {
    var tabEntry = {
        tabKey: tabKey,
        useWcvBrowser: useWcvBrowser,
        getWebContentsId: () => {
          var webContentsId = safeGetWebContentsId(ref.current);
          return webContentsId > 0
            ? webContentsId
            : safeGetWebContentsId(getWebviewPool().get(tabKey) ?? null);
        },
        canAcceptPrompt: () =>
          !ref3.current && getWebviewPromptAnchorBox(anchorRef.current) !== null,
        getRespond: () => ref2.current,
        onPromptEvent: (promptEvent) => {
          if (promptEvent.dismissed) {
            if (promptIdRef.current === promptEvent.promptId) promptIdRef.current = null;
            tabEntry.provisionalWebContentsId = undefined;
            setActivePrompt((prev) => (prev?.promptId === promptEvent.promptId ? null : prev));
          } else {
            var webviewPromptAnchorBox = getWebviewPromptAnchorBox(anchorRef.current);
            if (ref3.current || !webviewPromptAnchorBox) {
              tabEntry.provisionalWebContentsId = undefined;
              ref2.current?.(promptEvent.promptId, null);
            } else {
              var promptId = promptIdRef.current;
              if (promptId && promptId !== promptEvent.promptId) {
                ref2.current?.(promptId, null);
              }
              promptIdRef.current = promptEvent.promptId;
              setAnchorBox(webviewPromptAnchorBox);
              setActivePrompt(promptEvent);
            }
          }
        },
      },
      unsubscribe = onWebviewPromptRequest
        ? registerWebviewPromptListener(onWebviewPromptRequest, tabEntry)
        : undefined;
    return () => {
      unsubscribe?.();
      var promptId = promptIdRef.current;
      promptIdRef.current = null;
      if (promptId) {
        ref2.current?.(promptId, null);
      }
      setActivePrompt(null);
      setAnchorBox(null);
    };
  }, [anchorRef, onWebviewPromptRequest, setActivePrompt, setAnchorBox, tabKey, useWcvBrowser]);
  var isOpen = activePrompt !== null;
  React.useLayoutEffect(() => {
    if (isOpen) {
      var updateAnchorBox = () => {
        var nextAnchorBox = getWebviewPromptAnchorBox(anchorRef.current);
        if (nextAnchorBox) {
          setAnchorBox(nextAnchorBox);
        } else {
          nextAnchorBox = promptIdRef.current;
          promptIdRef.current = null;
          if (nextAnchorBox) {
            ref2.current?.(nextAnchorBox, null);
          }
          setActivePrompt(null);
          setAnchorBox(null);
        }
      };
      updateAnchorBox();
      var anchorElement = anchorRef.current,
        ownerDocument = anchorElement?.ownerDocument ?? document,
        defaultView = ownerDocument.defaultView ?? window;
      if (anchorElement && typeof ResizeObserver !== "undefined") {
        var resizeObserver = new ResizeObserver(updateAnchorBox);
        for (
          let currentElement = anchorElement;
          currentElement &&
          (resizeObserver.observe(currentElement), currentElement !== ownerDocument.body);
          currentElement = currentElement.parentElement
        );
      }
      if (
        (anchorElement =
          anchorElement && typeof anchorElement.closest === "function"
            ? anchorElement.closest("[data-side-panel-open]")
            : null) &&
        typeof MutationObserver !== "undefined"
      ) {
        var mutationObserver = new MutationObserver(updateAnchorBox);
        mutationObserver.observe(anchorElement, {
          attributes: true,
          attributeFilter: ["data-side-panel-open"],
        });
      }
      defaultView.addEventListener("resize", updateAnchorBox);
      return () => {
        resizeObserver?.disconnect();
        mutationObserver?.disconnect();
        defaultView.removeEventListener("resize", updateAnchorBox);
      };
    }
  }, [anchorRef, isOpen, setActivePrompt, setAnchorBox]);
  handleSubmit = React.useCallback(
    (promptId, value) => {
      if (promptIdRef.current === promptId) {
        promptIdRef.current = null;
      }
      setActivePrompt((prev) => (prev?.promptId === promptId ? null : prev));
      ref2.current?.(promptId, value);
    },
    [setActivePrompt]
  );
  var handleCancel = React.useCallback(
    (promptId) => {
      if (promptIdRef.current === promptId) {
        promptIdRef.current = null;
      }
      setActivePrompt((prev) => (prev?.promptId === promptId ? null : prev));
      ref2.current?.(promptId, null);
    },
    [setActivePrompt]
  );
  if (!activePrompt || !anchorBox) return null;
  webview = tryGetWebviewUrl(webview) ?? pageUrl;
  return ReactDOM.createPortal(
    <WebviewPromptCard
      key={activePrompt.promptId}
      prompt={activePrompt}
      anchorBox={anchorBox}
      topPageUrl={webview}
      onSubmit={handleSubmit}
      onCancel={handleCancel}
    />,
    electronFeature
  );
}
function UrlSecurityCloseButton() {
  return (
    <PopoverClose2 asChild>
      <button
        type="button"
        className="flex items-center justify-center rounded p-1 pointer-coarse:p-2 text-secondary-foreground hover:bg-muted transition-colors shrink-0 disabled:opacity-40 disabled:pointer-events-none"
        aria-label="Close"
        data-testid="url-security-close"
      >
        <SymbolIcon name="close" size={16} />
      </button>
    </PopoverClose2>
  );
}
function UrlSecuritySubpageHeader({
  title: title,
  subtitle: subtitle,
  subtitleTestId: subtitleTestId,
  onBack: onBack,
}) {
  return (
    <div className="flex items-start justify-between gap-2 px-1 pt-2 pb-2 border-b border-border">
      <div className="flex items-center gap-2 min-w-0">
        <button
          type="button"
          className="flex items-center justify-center rounded p-1 pointer-coarse:p-2 text-secondary-foreground hover:bg-muted transition-colors shrink-0 disabled:opacity-40 disabled:pointer-events-none"
          aria-label="Back"
          onClick={onBack}
          data-testid="url-security-back"
        >
          <SymbolIcon name="arrow_back" size={16} />
        </button>
        <div className="flex flex-col min-w-0">
          <span className="text-base font-medium text-foreground">{title}</span>
          {subtitle && (
            <span className="text-secondary-foreground break-all" data-testid={subtitleTestId}>
              {subtitle}
            </span>
          )}
        </div>
      </div>
      <UrlSecurityCloseButton />
    </div>
  );
}
function isDownloadActive(state) {
  return state === "started" || state === "progressing";
}
function computeAggregateDownloadProgress(entries) {
  var hasActiveDownload = false,
    receivedBytes = 0,
    totalBytes = 0;
  for (let entry of entries) {
    if (!isDownloadActive(entry.state)) continue;
    hasActiveDownload = true;
    if (!Number.isFinite(entry.totalBytes) || entry.totalBytes <= 0) return;
    entries = Number.isFinite(entry.receivedBytes)
      ? Math.min(entry.totalBytes, Math.max(0, entry.receivedBytes))
      : 0;
    receivedBytes += entries;
    totalBytes += entry.totalBytes;
  }
  if (hasActiveDownload && Number.isFinite(totalBytes) && !(totalBytes <= 0))
    return Math.min(1, Math.max(0, receivedBytes / totalBytes));
}
function WebviewDownloadsActiveBadge({ progress: progress }) {
  var hasProgress = progress !== undefined;
  progress = strokeDasharray * (1 - (hasProgress ? progress : 0.25));
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      data-testid="webview-downloads-active-badge"
      className={joinClassNames(
        "pointer-events-none absolute inset-0 h-full w-full text-primary",
        !hasProgress && "animate-spin motion-reduce:animate-none"
      )}
    >
      <circle cx="12" cy="12" r={10} stroke="currentColor" strokeOpacity="0.2" strokeWidth="2" />
      <circle
        cx="12"
        cy="12"
        r={10}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray={strokeDasharray}
        strokeDashoffset={progress}
        transform="rotate(-90 12 12)"
        className={
          hasProgress
            ? "transition-[stroke-dashoffset] duration-200 ease-linear motion-reduce:transition-none"
            : undefined
        }
      />
    </svg>
  );
}
function getDownloadDisplayName(item) {
  return (item.savePath ? win322.basename(item.savePath) : "") || item.filename || "download";
}
function formatBytes(bytes) {
  return !Number.isFinite(bytes) || bytes <= 0
    ? "0 B"
    : bytes < 1024
      ? `${Math.round(bytes)} B`
      : bytes < 1048576
        ? `${(bytes / 1024).toFixed(1)} KB`
        : bytes < 1073741824
          ? `${(bytes / 1048576).toFixed(1)} MB`
          : `${(bytes / 1073741824).toFixed(2)} GB`;
}
function formatDownloadStatusText(item) {
  if (isDownloadActive(item.state))
    return item.totalBytes > 0
      ? `${formatBytes(item.receivedBytes)} / ${formatBytes(item.totalBytes)}`
      : formatBytes(item.receivedBytes);
  if (item.state === "cancelled")
    return item.blockedReason === "blocked_format" ? "Blocked: file type not allowed" : "Canceled";
  if (item.state === "interrupted") return "Interrupted";
  item = item.totalBytes > 0 ? item.totalBytes : item.receivedBytes;
  return item > 0 ? formatBytes(item) : "Completed";
}
function getWebviewDownloadStore(subscribeFn) {
  var store = webviewDownloadStores.get(subscribeFn);
  if (!store) {
    store = {
      entries: [],
      seenIds: new Set(),
      dismissedIds: new Set(),
      hasUnread: false,
      startSeq: 0,
      subscribers: new Set(),
      unsubscribe: null,
      teardownScheduled: false,
    };
    webviewDownloadStores.set(subscribeFn, store);
  }
  return store;
}
function notifyDownloadSubscribers(webviewDownloadStore) {
  for (let subscriber of webviewDownloadStore.subscribers) subscriber.onStoreChange();
}
function hasActiveWebviewDownloads(webviewDownloadStore) {
  return webviewDownloadStore.entries.some((entry) => isDownloadActive(entry.state));
}
function scheduleDownloadUnsubscribe(webviewDownloadStore) {
  if (!(
    webviewDownloadStore.subscribers.size > 0 ||
    hasActiveWebviewDownloads(webviewDownloadStore) ||
    webviewDownloadStore.teardownScheduled
  )) {
    webviewDownloadStore.teardownScheduled = true;
    queueMicrotask(() => {
      webviewDownloadStore.teardownScheduled = false;
      if (
        webviewDownloadStore.subscribers.size === 0 &&
        !hasActiveWebviewDownloads(webviewDownloadStore) &&
        webviewDownloadStore.unsubscribe
      ) {
        let unsubscribe = webviewDownloadStore.unsubscribe;
        webviewDownloadStore.unsubscribe = null;
        unsubscribe();
      }
    });
  }
}
function subscribeWebviewDownloads(subscribeFn, subscriber) {
  var webviewDownloadStore = getWebviewDownloadStore(subscribeFn);
  webviewDownloadStore.subscribers.add(subscriber);
  if (!webviewDownloadStore.unsubscribe) {
    webviewDownloadStore.unsubscribe = subscribeFn((download) => {
      if (download?.id && !webviewDownloadStore.dismissedIds.has(download.id)) {
        var isNew = !webviewDownloadStore.seenIds.has(download.id);
        webviewDownloadStore.seenIds.add(download.id);
        var existingIndex = webviewDownloadStore.entries.findIndex(
          (entry) => entry.id === download.id
        );
        if (existingIndex >= 0) {
          let entries = webviewDownloadStore.entries.slice();
          entries[existingIndex] = download;
          webviewDownloadStore.entries = entries;
        } else
          webviewDownloadStore.entries = [download, ...webviewDownloadStore.entries].slice(0, 50);
        if (isNew && download.state !== "cancelled") {
          webviewDownloadStore.startSeq += 1;
        }
        existingIndex = Array.from(webviewDownloadStore.subscribers).some((item) => item.isOpen());
        if (isNew && !download.isAgentDownload && download.state !== "cancelled") {
          isNew = Array.from(webviewDownloadStore.subscribers).pop();
          webviewDownloadStore.hasUnread = !existingIndex && !isNew;
          if (!existingIndex) isNew?.onAutoOpen();
        } else if (!(
          existingIndex ||
          (!isNew && download.state !== "completed" && download.state !== "interrupted")
        ))
          webviewDownloadStore.hasUnread = true;
        notifyDownloadSubscribers(webviewDownloadStore);
        scheduleDownloadUnsubscribe(webviewDownloadStore);
      }
    });
  }
  return () => {
    webviewDownloadStore.subscribers.delete(subscriber);
    scheduleDownloadUnsubscribe(webviewDownloadStore);
  };
}
function WebviewDownloadsPopover() {
  var electronFeature = useFeatureManager().get("electronNativeFeature"),
    subscribeFn = electronFeature?.onWebviewDownloadProgress,
    [current, setCurrent] = React.useState(false),
    [, setTick] = React.useState(0),
    [baselineSeq, setBaselineSeq] = React.useState(() => ({
      subscribeFn: subscribeFn,
      startSeq:
        typeof subscribeFn === "function" ? getWebviewDownloadStore(subscribeFn).startSeq : 0,
    }));
  if (baselineSeq.subscribeFn !== subscribeFn) {
    setBaselineSeq({
      subscribeFn: subscribeFn,
      startSeq:
        typeof subscribeFn === "function" ? getWebviewDownloadStore(subscribeFn).startSeq : 0,
    });
  }
  var ref = React.useRef(false);
  React.useEffect(() => {
    ref.current = current;
  }, [current]);
  React.useEffect(() => {
    if (typeof subscribeFn === "function")
      return subscribeWebviewDownloads(subscribeFn, {
        isOpen: () => ref.current,
        onStoreChange: () => setTick((prev) => prev + 1),
        onAutoOpen: () => {
          ref.current = true;
          setCurrent(true);
        },
      });
  }, [subscribeFn, setCurrent, setTick]);
  var handleOpenChange = React.useCallback(
    (current) => {
      ref.current = current;
      setCurrent(current);
      if (current && typeof subscribeFn === "function") {
        current = getWebviewDownloadStore(subscribeFn);
        if (current.hasUnread) {
          current.hasUnread = false;
          notifyDownloadSubscribers(current);
        }
      }
    },
    [subscribeFn]
  );
  if (typeof subscribeFn !== "function") return null;
  var webviewDownloadStore = getWebviewDownloadStore(subscribeFn),
    entries = webviewDownloadStore.entries,
    hasActiveDownloads = entries.some((item) => isDownloadActive(item.state)),
    hasInactiveDownloads = entries.some((item) => !isDownloadActive(item.state)),
    showUnreadBadge = !current && !hasActiveDownloads && webviewDownloadStore.hasUnread,
    progress = hasActiveDownloads ? computeAggregateDownloadProgress(entries) : undefined,
    hasNewDownload =
      webviewDownloadStore.startSeq >
      (baselineSeq.subscribeFn === subscribeFn
        ? baselineSeq.startSeq
        : webviewDownloadStore.startSeq),
    handleCancelDownload = (id) => {
      Promise.resolve(electronFeature?.cancelWebviewDownload?.(id))
        .catch(() => false)
        .then((result) => {
          if (!result) {
            webviewDownloadStore.entries = webviewDownloadStore.entries.map((entry) =>
              entry.id === id && isDownloadActive(entry.state)
                ? {
                    ...entry,
                    state: "cancelled",
                  }
                : entry
            );
            notifyDownloadSubscribers(webviewDownloadStore);
            scheduleDownloadUnsubscribe(webviewDownloadStore);
          }
        });
    },
    handleRemoveDownload = (id) => {
      webviewDownloadStore.dismissedIds.add(id);
      webviewDownloadStore.entries = webviewDownloadStore.entries.filter(
        (entry) => entry.id !== id
      );
      notifyDownloadSubscribers(webviewDownloadStore);
      scheduleDownloadUnsubscribe(webviewDownloadStore);
    },
    handleClick = () => {
      for (let download of webviewDownloadStore.entries) {
        if (!isDownloadActive(download.state)) webviewDownloadStore.dismissedIds.add(download.id);
      }
      webviewDownloadStore.entries = webviewDownloadStore.entries.filter((entry) =>
        isDownloadActive(entry.state)
      );
      webviewDownloadStore.hasUnread = false;
      notifyDownloadSubscribers(webviewDownloadStore);
    };
  return (
    <Popover open={current} onOpenChange={handleOpenChange} placement="bottom-end">
      <PopoverTrigger2 asChild>
        <button
          type="button"
          className={joinClassNames(
            "flex items-center justify-center rounded p-1 pointer-coarse:p-2 text-secondary-foreground hover:bg-muted transition-colors shrink-0 disabled:opacity-40 disabled:pointer-events-none",
            "relative"
          )}
          aria-label={
            hasActiveDownloads
              ? progress === undefined
                ? "Downloads, in progress"
                : `Downloads, ${Math.round(progress * 100)}% complete`
              : "Downloads"
          }
          title="Downloads"
          data-testid="webview-url-bar-downloads"
        >
          {hasNewDownload && (
            <span
              key={`halo-${webviewDownloadStore.startSeq}`}
              aria-hidden="true"
              data-testid="webview-downloads-start-halo"
              className="pointer-events-none absolute inset-0 rounded-full bg-primary/25 opacity-0 animate-download-halo motion-reduce:animate-none"
            />
          )}
          <span
            key={`icon-${webviewDownloadStore.startSeq}`}
            className={joinClassNames(
              "flex h-4 w-4 items-center justify-center",
              hasNewDownload && "animate-download-drop motion-reduce:animate-none"
            )}
          >
            <SymbolIcon
              name="download"
              size={hasActiveDownloads ? 12 : 16}
              className={hasActiveDownloads ? "text-primary" : undefined}
            />
          </span>
          {hasActiveDownloads && <WebviewDownloadsActiveBadge progress={progress} />}
          {showUnreadBadge && (
            <span
              aria-hidden="true"
              data-testid="webview-downloads-unread-badge"
              className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-primary"
            />
          )}
        </button>
      </PopoverTrigger2>
      <PopoverContent className="w-80 p-0">
        <div
          data-browser-occluder="true"
          data-testid="webview-download-drawer"
          className="flex flex-col text-sm"
        >
          <div className="flex items-center justify-between gap-2 pl-3 pr-1.5 py-2 border-b border-border">
            <span className="text-base font-medium text-foreground">Downloads</span>
            <div className="flex items-center gap-1">
              {hasInactiveDownloads && (
                <button
                  type="button"
                  onClick={handleClick}
                  data-testid="webview-downloads-clear-all"
                  className="px-2 py-1 rounded text-sm text-secondary-foreground hover:text-foreground hover:bg-secondary transition-colors"
                >
                  Clear
                </button>
              )}
              <PopoverClose2 asChild>
                <button
                  type="button"
                  className="flex items-center justify-center rounded p-1 pointer-coarse:p-2 text-secondary-foreground hover:bg-muted transition-colors shrink-0 disabled:opacity-40 disabled:pointer-events-none"
                  aria-label="Close downloads"
                  data-testid="webview-downloads-close"
                >
                  <SymbolIcon name="close" size={16} />
                </button>
              </PopoverClose2>
            </div>
          </div>
          {entries.length === 0 ? (
            <div
              data-testid="webview-downloads-empty"
              className="px-3 py-6 text-center text-secondary-foreground"
            >
              No recent downloads
            </div>
          ) : (
            <div className="max-h-72 overflow-y-auto divide-y divide-border/60">
              {entries.map((item) => {
                var title = getDownloadDisplayName(item),
                  isActive = isDownloadActive(item.state),
                  canOpen =
                    !item.isAgentDownload &&
                    item.state === "completed" &&
                    !!item.savePath &&
                    typeof electronFeature?.openWebviewDownload === "function",
                  canShowInFolder =
                    !!item.savePath &&
                    item.state !== "cancelled" &&
                    typeof electronFeature?.showWebviewDownloadInFolder === "function",
                  canCancel =
                    isActive && typeof electronFeature?.cancelWebviewDownload === "function",
                  progressPercent =
                    isActive && item.totalBytes > 0
                      ? Math.min(
                          100,
                          Math.max(0, Math.round((item.receivedBytes / item.totalBytes) * 100))
                        )
                      : undefined;
                return (
                  <div
                    key={item.id}
                    data-testid="webview-download-item"
                    data-download-id={item.id}
                    data-download-state={item.state}
                    className="flex items-start gap-2.5 px-3 py-2.5 hover:bg-secondary/40 transition-colors"
                  >
                    <SymbolIcon
                      name={
                        item.state === "interrupted" || item.state === "cancelled"
                          ? "error"
                          : "draft"
                      }
                      size={16}
                      className={joinClassNames(
                        "shrink-0 mt-0.5",
                        item.state === "interrupted" ? "text-error" : "text-secondary-foreground"
                      )}
                    />
                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      <div className="flex items-center gap-1.5 min-w-0">
                        {canOpen ? (
                          <button
                            type="button"
                            onClick={() => {
                              electronFeature?.openWebviewDownload?.(item.id);
                            }}
                            aria-label={`Open ${title}`}
                            title={title}
                            data-testid="webview-download-open"
                            className="text-left text-sm font-medium text-foreground hover:underline truncate focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring rounded-sm"
                          >
                            <span data-testid="webview-download-filename">{title}</span>
                          </button>
                        ) : (
                          <span
                            title={title}
                            data-testid="webview-download-filename"
                            className={joinClassNames(
                              "text-sm font-medium truncate",
                              item.state === "cancelled"
                                ? "text-secondary-foreground line-through"
                                : "text-foreground"
                            )}
                          >
                            {title}
                          </span>
                        )}
                        {item.isAgentDownload && (
                          <span
                            data-testid="webview-download-agent-badge"
                            className="shrink-0 px-1.5 py-0.5 rounded-full text-[10px] font-medium leading-none bg-secondary text-secondary-foreground border border-border"
                          >
                            Agent
                          </span>
                        )}
                      </div>
                      <span
                        data-testid="webview-download-status"
                        className="text-[11px] text-secondary-foreground truncate"
                      >
                        {formatDownloadStatusText(item)}
                      </span>
                      {isActive && (
                        <div
                          role="progressbar"
                          aria-label={`${title} download progress`}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-valuenow={progressPercent}
                          className="w-full h-1 rounded-full bg-secondary overflow-hidden"
                        >
                          <div
                            className="h-full bg-primary transition-all"
                            style={{
                              width: progressPercent !== undefined ? `${progressPercent}%` : "35%",
                            }}
                          />
                        </div>
                      )}
                    </div>
                    <div className="shrink-0 flex items-center gap-0.5">
                      {canShowInFolder && (
                        <button
                          type="button"
                          onClick={() => {
                            electronFeature?.showWebviewDownloadInFolder?.(item.id);
                          }}
                          className="flex items-center justify-center rounded-md p-1 shrink-0 cursor-pointer text-secondary-foreground hover:bg-foreground/10 hover:text-foreground active:bg-foreground/15 transition-colors"
                          aria-label={`Show ${title} in folder`}
                          title="Show in folder"
                          data-testid="webview-download-show-in-folder"
                        >
                          <SymbolIcon name="folder" size={15} />
                        </button>
                      )}
                      {canCancel ? (
                        <button
                          type="button"
                          onClick={() => {
                            handleCancelDownload(item.id);
                          }}
                          className="flex items-center justify-center rounded-md p-1 shrink-0 cursor-pointer text-secondary-foreground hover:bg-foreground/10 hover:text-foreground active:bg-foreground/15 transition-colors"
                          aria-label={`Cancel ${title}`}
                          title="Cancel download"
                          data-testid="webview-download-cancel"
                        >
                          <SymbolIcon name="close" size={15} />
                        </button>
                      ) : isActive ? null : (
                        <button
                          type="button"
                          onClick={() => {
                            handleRemoveDownload(item.id);
                          }}
                          className="flex items-center justify-center rounded-md p-1 shrink-0 cursor-pointer text-secondary-foreground hover:bg-foreground/10 hover:text-foreground active:bg-foreground/15 transition-colors"
                          aria-label={`Remove ${title} from list`}
                          title="Remove from list"
                          data-testid="webview-download-remove"
                        >
                          <SymbolIcon name="close" size={15} />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
export function createWebviewFindAdapter(webview) {
  var findInPage = webview?.findInPage;
  return webview && typeof findInPage === "function"
    ? {
        find(query, options) {
          try {
            return findInPage.call(webview, query, {
              forward: options.forward,
              findNext: options.findNext,
              matchCase: options.matchCase,
            });
          } catch {
            return -1;
          }
        },
        stop(action) {
          try {
            webview.stopFindInPage?.(action);
          } catch {}
        },
        onResult(callback) {
          var handleFoundInPage = (requestId) => {
            if ("result" in requestId) {
              var finalUpdate = requestId.result;
              if (
                typeof finalUpdate === "object" &&
                finalUpdate !== null &&
                "requestId" in finalUpdate &&
                "activeMatchOrdinal" in finalUpdate &&
                "matches" in finalUpdate &&
                "finalUpdate" in finalUpdate
              ) {
                requestId = finalUpdate.requestId;
                var activeMatchOrdinal = finalUpdate.activeMatchOrdinal,
                  matches = finalUpdate.matches;
                finalUpdate = finalUpdate.finalUpdate;
                requestId =
                  typeof requestId !== "number" ||
                  typeof activeMatchOrdinal !== "number" ||
                  typeof matches !== "number" ||
                  typeof finalUpdate !== "boolean"
                    ? null
                    : {
                        requestId: requestId,
                        activeMatchOrdinal: activeMatchOrdinal,
                        matches: matches,
                        finalUpdate: finalUpdate,
                      };
              } else requestId = null;
            } else requestId = null;
            if (requestId !== null) {
              callback(requestId);
            }
          };
          webview.addEventListener("found-in-page", handleFoundInPage);
          return () => {
            webview.removeEventListener("found-in-page", handleFoundInPage);
          };
        },
      }
    : null;
}
export function useFindContext() {
  var context = React.useContext(FindContext);
  if (!context) throw Error("useFindContext must be used within a FindProvider");
  return context;
}
export function usePaneFindOverrideState() {
  var ref = React.useRef(0),
    hasCustomFindRef = React.useRef(false),
    [hasCustomFind, setHasCustomFind] = React.useState(false),
    paneOverrideRef = React.useRef(null),
    [paneOverrideHiddenOptions, setPaneOverrideHiddenOptions] = React.useState(null);
  return {
    api: React.useMemo(() => {
      var claimCustomFind = () => {
        ref.current++;
        hasCustomFindRef.current = ref.current > 0;
        setHasCustomFind(hasCustomFindRef.current);
        var released = false;
        return () => {
          if (!released) {
            released = true;
            ref.current--;
            hasCustomFindRef.current = ref.current > 0;
            setHasCustomFind(hasCustomFindRef.current);
          }
        };
      };
      return {
        claimCustomFind: claimCustomFind,
        claimPaneFindOverride: (current) => {
          if (
            paneOverrideRef.current !== null &&
            globalThis.process?.env?.NODE_ENV !== "production"
          ) {
            console.warn(
              "usePaneFindOverride: concurrent pane find override registered while another is active."
            );
          }
          var releaseCustomFind = claimCustomFind();
          paneOverrideRef.current = current;
          setPaneOverrideHiddenOptions(current.hiddenOptions);
          var released = false;
          return () => {
            if (!released) {
              released = true;
              if (paneOverrideRef.current === current) {
                paneOverrideRef.current = null;
                setPaneOverrideHiddenOptions(null);
              }
              releaseCustomFind();
            }
          };
        },
      };
    }, []),
    hasCustomFind: hasCustomFind,
    hasCustomFindRef: hasCustomFindRef,
    hasPaneOverride: paneOverrideHiddenOptions !== null,
    paneOverrideRef: paneOverrideRef,
    paneOverrideHiddenOptions: paneOverrideHiddenOptions,
  };
}
export function __initModule() {
  Symbol.for("TSR_DEFERRED_PROMISE");
  BaseRoute = class {
    get to() {
      return this._to;
    }
    get id() {
      return this._id;
    }
    get path() {
      return this.JSC$10974__path;
    }
    get fullPath() {
      return this._fullPath;
    }
    constructor(options) {
      this.init = (JSC$10974__path) => {
        this.originalIndex = JSC$10974__path.originalIndex;
        var _fullPath = this.options,
          isRoot = !_fullPath?.path && !_fullPath?.id;
        this.parentRoute = this.options.getParentRoute?.();
        if (isRoot) {
          this.JSC$10974__path = "__root__";
        } else {
          if (!this.parentRoute) {
            tinyInvariant(
              false,
              "Child Route instances must pass a 'getParentRoute: () => ParentRoute' option that returns a Route instance."
            );
          }
        }
        if ((JSC$10974__path = isRoot ? "__root__" : _fullPath?.path) && JSC$10974__path !== "/") {
          JSC$10974__path = trimPathLeft(JSC$10974__path);
        }
        _fullPath = _fullPath?.id || JSC$10974__path;
        isRoot = isRoot
          ? "__root__"
          : joinPaths([this.parentRoute.id === "__root__" ? "" : this.parentRoute.id, _fullPath]);
        if (JSC$10974__path === "__root__") {
          JSC$10974__path = "/";
        }
        if (isRoot !== "__root__") {
          isRoot = joinPaths(["/", isRoot]);
        }
        _fullPath =
          isRoot === "__root__" ? "/" : joinPaths([this.parentRoute.fullPath, JSC$10974__path]);
        this.JSC$10974__path = JSC$10974__path;
        this._id = isRoot;
        this._fullPath = _fullPath;
        this._to = trimPathRight(_fullPath);
      };
      this.addChildren = (children) => this._addFileChildren(children);
      this._addFileChildren = (children) => {
        if (Array.isArray(children)) {
          this.children = children;
        }
        if (typeof children === "object" && children !== null) {
          this.children = Object.values(children);
        }
        return this;
      };
      this._addFileTypes = () => this;
      this.update = (newOptions) => {
        Object.assign(this.options, newOptions);
        return this;
      };
      this.lazy = (lazyFn) => {
        this.lazyFn = lazyFn;
        return this;
      };
      this.redirect = (redirectOptions) =>
        redirect({
          from: this.fullPath,
          ...redirectOptions,
        });
      this.options = options || {};
      this.isRoot = !options?.getParentRoute;
      if (options?.id && options?.path)
        throw Error("Route cannot have both an 'id' and a 'path' option.");
    }
  };
  BaseRootRoute = class extends BaseRoute {};
  MatchContext = React.createContext(undefined);
  dummyMatchContext = React.createContext(undefined);
  Match = React.memo(function ({ matchId: matchId }) {
    var router = useRouter(),
      routerState = useRouterState({
        select: (state) => {
          var index = state.matches.findIndex((match) => match.id === matchId),
            currentMatch = state.matches[index];
          routerInvariant(
            currentMatch,
            `Could not find match for matchId "${matchId}". Please file an issue!`
          );
          return {
            routeId: currentMatch.routeId,
            ssr: currentMatch.ssr,
            _displayPending: currentMatch._displayPending,
            resetKey: state.loadedAt,
            parentRouteId: state.matches[index - 1]?.routeId,
          };
        },
        structuralSharing: true,
      }),
      route = router.routesById[routerState.routeId],
      pendingComponent = route.options.pendingComponent ?? router.options.defaultPendingComponent,
      fallback = pendingComponent ? React.createElement(pendingComponent, null) : null,
      errorComponent2 = route.options.errorComponent ?? router.options.defaultErrorComponent,
      onCatch = route.options.onCatch ?? router.options.defaultOnCatch,
      notFoundComponent = route.isRoot
        ? (route.options.notFoundComponent ?? router.options.notFoundRoute?.options.component)
        : route.options.notFoundComponent,
      noSsr = routerState.ssr === false || routerState.ssr === "data-only";
    return React.createElement(
      route.isRoot ? (route.options.shellComponent ?? SafeFragment) : SafeFragment,
      null,
      <MatchContext.Provider value={matchId}>
        {React.createElement(
          (!route.isRoot || route.options.wrapInSuspense || noSsr) &&
            (route.options.wrapInSuspense ??
              pendingComponent ??
              (route.options.errorComponent?.preload || noSsr))
            ? React.Suspense
            : SafeFragment,
          {
            fallback: fallback,
          },
          React.createElement(
            errorComponent2 ? CatchBoundary : SafeFragment,
            {
              getResetKey: () => routerState.resetKey,
              errorComponent: errorComponent2 || errorComponent,
              onCatch: (error, errorInfo) => {
                if (error?.isNotFound) throw error;
                onCatch?.(error, errorInfo);
              },
            },
            React.createElement(
              notFoundComponent ? CatchNotFound : SafeFragment,
              {
                fallback: (notFoundError) => {
                  if (
                    !notFoundComponent ||
                    (notFoundError.routeId && notFoundError.routeId !== routerState.routeId) ||
                    (!notFoundError.routeId && !route.isRoot)
                  )
                    throw notFoundError;
                  return React.createElement(notFoundComponent, notFoundError);
                },
              },
              noSsr || routerState._displayPending ? (
                <ClientOnly fallback={fallback}>
                  <MatchInner matchId={matchId} />
                </ClientOnly>
              ) : (
                <MatchInner matchId={matchId} />
              )
            )
          )
        )}
      </MatchContext.Provider>,
      routerState.parentRouteId === "__root__" && router.options.scrollRestoration ? (
        <>
          <OnRenderedScript />
        </>
      ) : null
    );
  });
  MatchInner = React.memo(function ({ matchId: matchId }) {
    var router = useRouter(),
      {
        match: match,
        key: key,
        routeId: routeId,
      } = useRouterState({
        select: (state) => {
          state = state.matches.find((match) => match.id === matchId);
          var routeId = state.routeId,
            remountDeps = (
              router.routesById[routeId].options.remountDeps ?? router.options.defaultRemountDeps
            )?.({
              routeId: routeId,
              loaderDeps: state.loaderDeps,
              params: state._strictParams,
              search: state._strictSearch,
            });
          return {
            key: remountDeps ? JSON.stringify(remountDeps) : undefined,
            routeId: routeId,
            match: {
              id: state.id,
              status: state.status,
              error: state.error,
              invalid: state.invalid,
              _forcePending: state._forcePending,
              _displayPending: state._displayPending,
            },
          };
        },
        structuralSharing: true,
      }),
      route = router.routesById[routeId],
      element = React.useMemo(() => {
        var component = route.options.component ?? router.options.defaultComponent;
        return component ? (
          React.createElement(component, {
            key: key,
          })
        ) : (
          <Component />
        );
      }, [key, route.options.component, router.options.defaultComponent]);
    if (match._displayPending) throw router.getMatch(match.id)?._nonReactive.displayPendingPromise;
    if (match._forcePending) throw router.getMatch(match.id)?._nonReactive.minPendingPromise;
    if (match.status === "pending") {
      if ((element = route.options.pendingMinMs ?? router.options.defaultPendingMinMs)) {
        let match2 = router.getMatch(match.id);
        if (match2 && !match2._nonReactive.minPendingPromise) {
          let minPendingPromise = createControlledPromise();
          match2._nonReactive.minPendingPromise = minPendingPromise;
          setTimeout(() => {
            minPendingPromise.resolve();
            match2._nonReactive.minPendingPromise = undefined;
          }, element);
        }
      }
      throw router.getMatch(match.id)?._nonReactive.loadPromise;
    }
    if (match.status === "notFound") {
      routerInvariant(!!match.error?.isNotFound, "Expected a notFound error");
      return renderNotFoundComponent(router, route, match.error);
    }
    if (match.status === "redirected") {
      routerInvariant(isRedirect(match.error), "Expected a redirect error");
      throw router.getMatch(match.id)?._nonReactive.loadPromise;
    }
    if (match.status === "error") throw match.error;
    return element;
  });
  Component = React.memo(function () {
    var Router = useRouter(),
      context = React.useContext(MatchContext),
      routerState = useRouterState({
        select: (state) => state.matches.find((match) => match.id === context)?.routeId,
      }),
      route = Router.routesById[routerState],
      routerState2 = useRouterState({
        select: (state) => {
          state = state.matches.find((match) => match.id === context);
          routerInvariant(state, `Could not find parent match for matchId "${context}"`);
          return state.globalNotFound;
        },
      }),
      matchId = useRouterState({
        select: (state) => {
          state = state.matches;
          var index = state.findIndex((item) => item.id === context);
          return state[index + 1]?.id;
        },
      }),
      fallback = Router.options.defaultPendingComponent ? (
        <Router.options.defaultPendingComponent />
      ) : null;
    if (routerState2) return renderNotFoundComponent(Router, route);
    if (!matchId) return null;
    Router = <Match matchId={matchId} />;
    return routerState === "__root__" ? (
      <React.Suspense fallback={fallback}>{Router}</React.Suspense>
    ) : (
      Router
    );
  });
  useIsomorphicLayoutEffect3 =
    typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;
  EMPTY_LINK_PROPS = {};
  ACTIVE_LINK_PROPS = {
    className: "active",
  };
  DISABLED_LINK_PROPS = {
    role: "link",
    "aria-disabled": true,
  };
  ACTIVE_LINK_ATTRS = {
    "data-status": "active",
    "aria-current": "page",
  };
  TRANSITIONING_LINK_ATTRS = {
    "data-transitioning": "transitioning",
  };
  linkPreloadTimeouts = new WeakMap();
  LINK_OBSERVER_OPTIONS = {
    rootMargin: "100px",
  };
  composeHandlers = (handlers) => (event) => {
    for (let handler of handlers)
      if (handler) {
        if (event.defaultPrevented) break;
        handler(event);
      }
  };
  Link = React.forwardRef((props, ref) => {
    var { _asChild: _asChild, ...restProps } = props,
      { type: type, ...linkProps } = useLinkProps(restProps, ref);
    props =
      typeof restProps.children === "function"
        ? restProps.children({
            isActive: linkProps["data-status"] === "active",
          })
        : restProps.children;
    if (!_asChild) {
      let { disabled: disabled, ...anchorProps } = linkProps;
      return <a {...anchorProps}>{props}</a>;
    }
    return React.createElement(_asChild, linkProps, props);
  });
  Route = class extends BaseRoute {
    constructor(options) {
      super(options);
      this.Link = React.forwardRef((props, ref) => (
        <Link ref={ref} from={this.fullPath} {...props} />
      ));
      this.$$typeof = Symbol.for("react.memo");
    }
  };
  RootRoute = class extends BaseRootRoute {
    constructor(options) {
      super(options);
      this.Link = React.forwardRef((props, ref) => (
        <Link ref={ref} from={this.fullPath} {...props} />
      ));
      this.$$typeof = Symbol.for("react.memo");
    }
  };
  FileRoute = class {
    constructor(path) {
      this.path = path;
      this.createRoute = (options) => {
        options = createRoute(options);
        options.isRoot = false;
        return options;
      };
      this.silent = true;
    }
  };
  LazyRoute = class {
    constructor(options) {
      this.options = options;
      this.$$typeof = Symbol.for("react.memo");
    }
  };
  Router = class extends RouterCore {};
  if (typeof globalThis !== "undefined") {
    globalThis.createFileRoute = createFileRoute;
    globalThis.createLazyFileRoute = createLazyFileRoute;
  } else {
    if (typeof window !== "undefined") {
      window.createFileRoute = createFileRoute;
      window.createLazyFileRoute = createLazyFileRoute;
    }
  }
  useIsAuxPaneResponsive = () =>
    useFeatureManager().get("auxPaneComponent")?.location === "responsive";
  useIsSidePanelPopover = () => {
    var isAuxPaneResponsive = useIsAuxPaneResponsive(),
      viewportBreakpoint = useViewportBreakpoint();
    return isAuxPaneResponsive && viewportBreakpoint < 1;
  };
  useUrlProjectId = () => {
    try {
      return useRouterState({
        select: (state) => ((state = state.location.search?.project) ? state : undefined),
      });
    } catch {}
  };
  useGetProjectSearchParam = () => {
    var router = useRouter();
    return React.useCallback(() => {
      var project = router.state.location.search?.project;
      return project ? project : undefined;
    }, [router]);
  };
  useNavigateToConversation = () => {
    var navigate = useNavigate(),
      store = useStore(),
      featureManager = useFeatureManager(),
      auxPaneRedesignEnabled = featureManager.get("auxPaneComponent")?.redesignEnabled === true,
      mobileLayoutEnabled = featureManager.get("mobileLayout")?.enabled === true,
      router = useRouter(),
      closePopoverOnRouteChange = useClosePopoverOnRouteChange();
    return React.useCallback(
      (cascadeIdOrIds, options) => {
        var primaryCascadeId = Array.isArray(cascadeIdOrIds) ? cascadeIdOrIds[0] : cascadeIdOrIds,
          cascadeId = Array.isArray(cascadeIdOrIds) ? cascadeIdOrIds.join("+") : cascadeIdOrIds,
          state = store.getState();
        if (
          (cascadeIdOrIds = options?.bypassBattleIntercept
            ? undefined
            : findActiveBattleForIntercept(state, primaryCascadeId))
        ) {
          primaryCascadeId = resolveBattleRouteTarget(
            state,
            cascadeIdOrIds.battleId,
            cascadeIdOrIds.battleId !== primaryCascadeId ? primaryCascadeId : undefined
          );
          navigate({
            to: "/battle/$battleId",
            params: {
              battleId: cascadeIdOrIds.battleId,
            },
            replace: options?.replace,
            search: buildBattleSearchUpdater({
              ...primaryCascadeId,
              tab: options?.tab ?? primaryCascadeId.tab,
              project: options?.project,
            }),
          });
        } else {
          var focusedId = options?.focusedId ?? primaryCascadeId,
            activeTabId =
              !mobileLayoutEnabled ||
              (state.sidePanel && selectIsConversationPaneOpen(state, focusedId))
                ? auxPaneRedesignEnabled
                  ? state.sidePanelV2.conversationPanes[focusedId]?.activeTabId
                  : state.sidePanel.conversationPanes[focusedId]?.activeTabId
                : undefined;
          if (!options?.tab) {
            closePopoverOnRouteChange(
              () => ({
                kind: "cascadeId",
                cascadeId: focusedId,
              }),
              () =>
                router.buildLocation({
                  to: "/c/$cascadeId",
                  params: {
                    cascadeId: cascadeId,
                  },
                }).pathname
            );
          }
          navigate({
            to: "/c/$cascadeId",
            params: {
              cascadeId: cascadeId,
            },
            replace: options?.replace,
            search: (prevSearch) => {
              var nextSearch = {
                ...prevSearch,
              };
              delete nextSearch.q;
              if (options?.focusedId) {
                nextSearch.focused = options.focusedId;
              } else {
                delete nextSearch.focused;
              }
              if (options?.bypassBattleIntercept) {
                nextSearch.skipBattleRedirect = true;
              } else {
                delete nextSearch.skipBattleRedirect;
              }
              var tab = options?.tab ?? (activeTabId !== "overview" ? activeTabId : undefined);
              if (tab && !isEphemeralTabId(tab)) {
                nextSearch.tab = tab;
              } else {
                delete nextSearch.tab;
              }
              nextSearch.project = options?.project ? options.project : prevSearch.project;
              return nextSearch;
            },
          });
        }
      },
      [
        navigate,
        store,
        auxPaneRedesignEnabled,
        mobileLayoutEnabled,
        router,
        closePopoverOnRouteChange,
      ]
    );
  };
  _equalityComparator = (prev, next) => prev === next;
  sortIndexedSummaries = (indexMap, summaries) => {
    var entries = [];
    for (let cascadeId in indexMap)
      entries.push({
        cascadeId: cascadeId,
        summary: summaries[cascadeId],
      });
    entries.sort(
      (entryA, entryB) =>
        Number(entryB.summary.lastModifiedTime?.seconds || 0) -
        Number(entryA.summary.lastModifiedTime?.seconds || 0)
    );
    return entries;
  };
  areTrajectoryEntriesEqual = (prevEntries, nextEntries) => {
    if (prevEntries === nextEntries) return true;
    if (prevEntries.length !== nextEntries.length) return false;
    for (let c = 0; c < prevEntries.length; c++)
      if (
        prevEntries[c].summary !== nextEntries[c].summary ||
        prevEntries[c].cascadeId !== nextEntries[c].cascadeId
      )
        return false;
    return true;
  };
  topLevelSummariesCache = new WeakMap();
  useTopLevelTrajectorySummaries = () =>
    useSelector((state) => {
      state = state.trajectorySummaries ?? initialTrajectorySummariesState;
      var cachedEntries = topLevelSummariesCache.get(state.summaries);
      if (cachedEntries !== undefined) {
        state = cachedEntries;
      } else {
        cachedEntries = sortIndexedSummaries(state.indexes.topLevel, state.summaries);
        topLevelSummariesCache.set(state.summaries, cachedEntries);
        state = cachedEntries;
      }
      return state;
    }, areTrajectoryEntriesEqual);
  sidebarSummariesCache = new WeakMap();
  sidebarIndexCache = new WeakMap();
  getSidebarTrajectoryEntries = (summariesState) => {
    var cachedEntries = sidebarSummariesCache.get(summariesState.summaries);
    if (cachedEntries !== undefined) return cachedEntries;
    cachedEntries = summariesState.indexes.sidebar;
    var cachedIndex = sidebarIndexCache.get(cachedEntries);
    if (
      cachedIndex?.entries.every(({ cascadeId: cascadeId }) =>
        areTrajectorySummariesEqual(
          cachedIndex.validated[cascadeId],
          summariesState.summaries[cascadeId]
        )
      )
    ) {
      cachedIndex.validated = summariesState.summaries;
      sidebarSummariesCache.set(summariesState.summaries, cachedIndex.entries);
      return cachedIndex.entries;
    }
    var entries = sortIndexedSummaries(cachedEntries, summariesState.summaries);
    sidebarSummariesCache.set(summariesState.summaries, entries);
    sidebarIndexCache.set(cachedEntries, {
      entries: entries,
      validated: summariesState.summaries,
    });
    return entries;
  };
  EMPTY_COORDINATOR_SUMMARIES = [];
  coordinatorSummariesCache = new WeakMap();
  getCoordinatorTrajectoryEntries = (summariesState) => {
    var entries = coordinatorSummariesCache.get(summariesState.summaries);
    if (entries === undefined) {
      entries = sortIndexedSummaries(
        summariesState.indexes.coordinator,
        summariesState.summaries
      ).filter(({ summary: summary }) => !summary.annotations?.pinned);
      coordinatorSummariesCache.set(summariesState.summaries, entries);
    }
    return entries;
  };
  useCoordinatorSummaries = (enabled) =>
    useSelector(
      (state) =>
        enabled
          ? getCoordinatorTrajectoryEntries(
              state.trajectorySummaries ?? initialTrajectorySummariesState
            )
          : EMPTY_COORDINATOR_SUMMARIES,
      areTrajectoryEntriesEqual
    );
  archivedSummariesCache = new WeakMap();
  areTrajectorySummariesEqual = (prevSummary, nextSummary) =>
    prevSummary === nextSummary
      ? true
      : prevSummary &&
          nextSummary &&
          isTrajectoryUnread(prevSummary) === isTrajectoryUnread(nextSummary)
        ? equals(
            jetskiCortexPb.CascadeTrajectorySummarySchema,
            prevSummary,
            nextSummary.annotations
              ? {
                  ...nextSummary,
                  annotations: {
                    ...nextSummary.annotations,
                    lastUserViewTime: prevSummary.annotations?.lastUserViewTime,
                  },
                }
              : nextSummary
          )
        : false;
  serverUnreadSummariesCache = new WeakMap();
  useServerUnreadSummaries = () =>
    useSelector((state) => {
      state = state.trajectorySummaries ?? initialTrajectorySummariesState;
      var entries = serverUnreadSummariesCache.get(state.summaries);
      if (entries !== undefined) {
        state = entries;
      } else {
        entries = sortIndexedSummaries(state.indexes.serverUnread, state.summaries);
        serverUnreadSummariesCache.set(state.summaries, entries);
        state = entries;
      }
      return state;
    }, areTrajectoryEntriesEqual);
  useSidebarTrajectorySummaries = (showArchived = false) =>
    useSelector((state) => {
      state = state.trajectorySummaries ?? initialTrajectorySummariesState;
      if (showArchived) {
        var archivedEntries = archivedSummariesCache.get(state.summaries);
        if (archivedEntries !== undefined) {
          state = archivedEntries;
        } else {
          archivedEntries = sortIndexedSummaries(state.indexes.archived, state.summaries);
          archivedSummariesCache.set(state.summaries, archivedEntries);
          state = archivedEntries;
        }
      } else state = getSidebarTrajectoryEntries(state);
      return state;
    }, areTrajectoryEntriesEqual);
  useSortedChildTrajectoryIds = (parentCascadeId) =>
    useSelector((state) => {
      var childIds = selectChildTrajectoryIds(state, parentCascadeId),
        { summaries: summaries } = state.trajectorySummaries ?? initialTrajectorySummariesState;
      return sortDescendingBy(
        childIds.filter((item) => item !== parentCascadeId),
        (childId) => getLastUserInputTimeMs(summaries[childId])
      );
    }, isDeepEqual);
  areAnyCascadesRunning = (summariesState, cascadeIds) =>
    cascadeIds.some((item) =>
      (item = summariesState.summaries[item]) ? isCascadeRunning(item) : false
    );
  useAnyCascadeRunning = (cascadeIds) =>
    useSelector((state) =>
      areAnyCascadesRunning(
        state.trajectorySummaries ?? initialTrajectorySummariesState,
        cascadeIds
      )
    );
  filterActiveTrajectoryIds = (summariesState, trajectoryIds) =>
    trajectoryIds.filter((item) => isTrajectoryActiveOrWaiting(summariesState.summaries[item]));
  useActiveSubagentIds = (subagentIds) =>
    useSelector(
      (state) =>
        filterActiveTrajectoryIds(
          state.trajectorySummaries ?? initialTrajectorySummariesState,
          subagentIds
        ),
      isDeepEqual
    );
  useGroupedSubagentIds = (cascadeId) =>
    useSelector((state) => selectSortedTrajectoryGroups(state, cascadeId), isDeepEqual);
  useGetConversationEnvironmentId = () => {
    var store = useStore();
    return React.useCallback(
      (cascadeId) => {
        if (cascadeId)
          return (store.getState().trajectorySummaries ?? initialTrajectorySummariesState)
            .summaries[cascadeId]?.trajectoryMetadata?.environmentId;
      },
      [store]
    );
  };
  useTrajectoryTitle = (cascadeId) =>
    useSelector((state) => selectTrajectoryTitle(state, cascadeId));
  useCascadeRunStatus = (cascadeId) =>
    useSelector((state) => {
      state = cascadeId
        ? ((state.trajectorySummaries?.summaries ?? initialTrajectorySummariesState.summaries)[
            cascadeId
          ]?.status ?? cortexPb.CascadeRunStatus.UNSPECIFIED)
        : undefined;
      return state;
    });
  useIsPendingUserInteraction = (cascadeId) =>
    useSelector((state) => hasPendingUserInteraction(state, cascadeId));
  usePendingWaitingStep = (cascadeId) =>
    useSelector((state) => selectFirstWaitingStep(state, cascadeId), isDeepEqual);
  useTrajectorySummary = (cascadeId) =>
    useSelector(
      (state) =>
        cascadeId
          ? (state.trajectorySummaries ?? initialTrajectorySummariesState).summaries[cascadeId]
          : undefined,
      isDeepEqual
    );
  useTrajectoryId = (cascadeId) =>
    useSelector((state) =>
      cascadeId
        ? (state.trajectorySummaries ?? initialTrajectorySummariesState).summaries[cascadeId]
            ?.trajectoryId || undefined
        : undefined
    );
  useTrajectoryProjectId = (cascadeId) =>
    useSelector((state) =>
      cascadeId
        ? (state.trajectorySummaries ?? initialTrajectorySummariesState).summaries[cascadeId]
            ?.trajectoryMetadata?.projectId
        : undefined
    );
  useParentCascadeId = (cascadeId) =>
    useSelector((state) => selectParentConversationId(state, cascadeId));
  useIsCascadeKilled = (cascadeId) =>
    useSelector((state) => (cascadeId ? !!getTrajectorySummary(state, cascadeId)?.killed : false));
  isCascadeUserCanceled = (summariesState, cascadeId) => {
    summariesState = cascadeId
      ? (summariesState.summaries?.[cascadeId] ?? summariesState.externalSummaries?.[cascadeId])
      : undefined;
    return (
      !!summariesState &&
      !summariesState.notFullyIdle &&
      summariesState.status !== cortexPb.CascadeRunStatus.RUNNING &&
      summariesState.latestExecutorTerminationReason ===
        cortexPb.ExecutorTerminationReason.USER_CANCELED
    );
  };
  useIsCascadeUserCanceled = (cascadeId) =>
    useSelector((state) =>
      isCascadeUserCanceled(state.trajectorySummaries ?? initialTrajectorySummariesState, cascadeId)
    );
  useSubagentSummary2 = (cascadeId) =>
    useSelector((state) => {
      a: {
        if (
          cascadeId &&
          (state = (state.trajectorySummaries?.summaries ??
            initialTrajectorySummariesState.summaries)[cascadeId])
        ) {
          state = {
            parentId: keyOf(state) ?? undefined,
            ...extractSubagentLabels(state),
          };
          break a;
        }
        state = undefined;
      }
      return state;
    }, isDeepEqual);
  useCascadeActivityState = (cascadeId) =>
    useSelector((state) => {
      a: {
        if (cascadeId) {
          var isPendingUserInteraction = getTrajectorySummary(state, cascadeId);
          if (isPendingUserInteraction) {
            var isExternalNotIdle =
                !(state.trajectorySummaries?.summaries ??
                  initialTrajectorySummariesState.summaries)[cascadeId] &&
                !!isPendingUserInteraction.notFullyIdle,
              { isWorking: isWorking, isBackgroundWorking: isBackgroundWorking } =
                getCascadeWorkingStatus(
                  isPendingUserInteraction,
                  (isExternalNotIdle && !!isPendingUserInteraction.hasRunningSubagents) ||
                    selectHasRunningSubagents(state, cascadeId)
                );
            isExternalNotIdle = isExternalNotIdle
              ? isPendingUserInteraction.waitingSteps?.[0]?.step
              : undefined;
            isPendingUserInteraction =
              !isPendingUserInteraction.killed &&
              (!!isExternalNotIdle || hasPendingUserInteraction(state, cascadeId));
            state = {
              isLoading: isWorking,
              isBackgroundWorking: isBackgroundWorking,
              isPendingUserInteraction: isPendingUserInteraction,
              toolName: isPendingUserInteraction
                ? (isExternalNotIdle ?? selectFirstWaitingStep(state, cascadeId))?.metadata
                    ?.toolCall?.name
                : undefined,
            };
            break a;
          }
        }
        state = undefined;
      }
      return state;
    }, isDeepEqual);
  useSubagentSummary = (cascadeId) =>
    useSelector((state) => {
      state = cascadeId
        ? (state.trajectorySummaries?.summaries ?? initialTrajectorySummariesState.summaries)[
            cascadeId
          ]
        : undefined;
      return cascadeId && state ? buildSubagentSummary(cascadeId, state) : undefined;
    }, isDeepEqual);
  useSubagentSummaries = (cascadeId) =>
    useSelector((state) => selectSubagentSummaries(state, cascadeId), isDeepEqual);
  useWaitingSubagentCount = (cascadeId) =>
    useSelector((state) => {
      var count = state.trajectorySummaries?.indexes?.hasWaitingSteps;
      if (count && !hasAnyKey(count)) state = 0;
      else {
        count = 0;
        for (let subagent of selectSubagentSummaries(state, cascadeId)) {
          if (subagent.needsAttention) count++;
        }
        state = count;
      }
      return state;
    });
  useRunningSubagentCount = (cascadeId, mode) =>
    useSelector((state) => {
      var count = 0;
      if (mode === "tree")
        for (var subagent of selectSubagentSummaries(state, cascadeId)) {
          if (!(subagent.needsAttention || subagent.status !== cortexPb.CortexStepStatus.RUNNING))
            count++;
        }
      else {
        subagent =
          state.trajectorySummaries?.summaries ?? initialTrajectorySummariesState.summaries;
        for (let childId of selectChildTrajectoryIds(state, cascadeId)) {
          state = subagent[childId];
          if (
            isTrajectoryActiveOrWaiting(state) &&
            !buildSubagentSummary(childId, state).needsAttention
          )
            count++;
        }
      }
      return count;
    });
  useSoleRunningSubagent = (cascadeId) =>
    useSelector((state) => {
      a: {
        var summaries =
          state.trajectorySummaries?.summaries ?? initialTrajectorySummariesState.summaries;
        let soleSubagent;
        for (let childId of selectChildTrajectoryIds(state, cascadeId)) {
          state = summaries[childId];
          if (!isTrajectoryActiveOrWaiting(state)) continue;
          state = buildSubagentSummary(childId, state);
          if (!state.needsAttention) {
            if (soleSubagent) {
              summaries = undefined;
              break a;
            }
            soleSubagent = state;
          }
        }
        summaries = soleSubagent && {
          conversationId: soleSubagent.conversationId,
          title: soleSubagent.toolSummary || soleSubagent.subagentName,
        };
      }
      return summaries;
    }, isDeepEqual);
  useTrajectoryLastModified = (cascadeId) =>
    useSelector((state) => {
      if (cascadeId)
        return (state.trajectorySummaries ?? initialTrajectorySummariesState).summaries[cascadeId]
          ?.lastModifiedTime?.seconds;
    });
  useMarkedAsUnread = (cascadeId) =>
    useSelector((state) => {
      if (cascadeId)
        return (state.trajectorySummaries ?? initialTrajectorySummariesState).summaries[cascadeId]
          ?.annotations?.markedAsUnread;
    });
  useIsConversationPinned = (cascadeId) =>
    useSelector((state) =>
      cascadeId
        ? (state.trajectorySummaries ?? initialTrajectorySummariesState).summaries[cascadeId]
            ?.annotations?.pinned === true
        : false
    );
  useIsAutomationTrajectory = (cascadeId) =>
    useSelector((state) => {
      if (cascadeId) {
        state = (state = (state.trajectorySummaries ?? initialTrajectorySummariesState).summaries[
          cascadeId
        ])
          ? classifySidecarTrajectory(state).isAutomation
          : false;
      } else {
        state = false;
      }
      return state;
    });
  DEFAULT_TRAJECTORY_META = Object.freeze({
    isArchived: false,
    isScheduled: false,
    projectId: undefined,
    isCloud: false,
  });
  useIsCascadeArchived = (cascadeId) =>
    useSelector((state) =>
      cascadeId
        ? ((state.trajectorySummaries ?? initialTrajectorySummariesState).summaries[cascadeId]
            ?.annotations?.archived ?? false)
        : false
    );
  latestViewedCascadeCache = new WeakMap();
  useBattleModeInfo = (a) =>
    useSelector((state) => (a ? selectBattleModeInfo(state, a) : undefined));
  EMPTY_UNREAD_IDS = Object.freeze({});
  useIsCascadeUnread = (cascadeId, b, c) => {
    var windowFocused = useWindowFocused();
    return useSelector((state) =>
      shouldShowCascadeUnread(
        state.trajectorySummaries ?? initialTrajectorySummariesState,
        cascadeId,
        b,
        c,
        windowFocused
      )
    );
  };
  resolveCurrentProjectId = (
    projectSections,
    latestViewedCascadeId,
    projectId,
    enableStandaloneConversations,
    strictWorkspaceRouting,
    isWorkspaceEmpty
  ) =>
    projectId
      ? projectId
      : strictWorkspaceRouting && isWorkspaceEmpty
        ? "outside-of-project"
        : latestViewedCascadeId &&
            (projectSections = projectSections.find(
              (item) =>
                item.kind !== "standalone" && item.conversationIds.includes(latestViewedCascadeId)
            ))
          ? projectSections.id
          : enableStandaloneConversations
            ? "outside-of-project"
            : undefined;
  useResolveProjectId = () => {
    var store = useStore(),
      {
        enableStandaloneConversations: enableStandaloneConversations,
        strictWorkspaceRouting: strictWorkspaceRouting,
        isWorkspaceEmpty: isWorkspaceEmpty,
      } = useWorkspaceRoutingFlags();
    return React.useCallback(
      (projectId) => {
        var state = store.getState();
        return resolveCurrentProjectId(
          selectSidebarProjectSections(state),
          getLatestViewedCascadeId(state.trajectorySummaries ?? initialTrajectorySummariesState),
          projectId,
          enableStandaloneConversations,
          strictWorkspaceRouting,
          isWorkspaceEmpty
        );
      },
      [store, enableStandaloneConversations, strictWorkspaceRouting, isWorkspaceEmpty]
    );
  };
  useGetEffectiveProjectId = () => {
    var getProjectSearchParam = useGetProjectSearchParam(),
      resolveProjectId = useResolveProjectId();
    return React.useCallback(
      () => resolveProjectId(getProjectSearchParam()),
      [getProjectSearchParam, resolveProjectId]
    );
  };
  useLeaveConversation = () => {
    var dispatch = useDispatch(),
      navigate = useNavigate(),
      getProjectSearchParam = useGetProjectSearchParam(),
      resolveProjectId = useResolveProjectId(),
      closePopoverOnRouteChange = useClosePopoverOnRouteChange();
    return React.useCallback(
      (options) => {
        dispatch(leaveConversation());
        if (!options?.tab) {
          closePopoverOnRouteChange(
            () => {
              var projectId = options?.clearProject
                ? undefined
                : (options?.project ?? getProjectSearchParam());
              return (projectId = resolveProjectId(projectId))
                ? {
                    kind: "newConversation",
                    projectId: projectId,
                  }
                : {
                    kind: "home",
                  };
            },
            () => "/"
          );
        }
        navigate({
          to: "/",
          search: (search) => {
            search = {
              ...search,
            };
            delete search.cascadeId;
            delete search.focused;
            if (options?.tab) {
              search.tab = options.tab;
            } else {
              delete search.tab;
            }
            delete search.q;
            delete search.ws;
            if (options?.clearProject) {
              delete search.project;
            } else {
              if (options?.project) {
                search.project = options.project;
              }
            }
            return search;
          },
        });
      },
      [dispatch, navigate, getProjectSearchParam, resolveProjectId, closePopoverOnRouteChange]
    );
  };
  useOpenConversation = () => {
    var dispatch = useDispatch(),
      store = useStore(),
      projectManagementService = useProjectManagementService(),
      navigateToConversation = useNavigateToConversation();
    return React.useCallback(
      (focusedId, options) => {
        var state = store.getState(),
          primaryCascadeId = Array.isArray(focusedId) ? focusedId[0] : focusedId,
          activeBattle = options?.bypassBattleIntercept
            ? undefined
            : findActiveBattleForIntercept(state, primaryCascadeId),
          project =
            options?.project ??
            resolveCascadeProjectId(
              state,
              activeBattle?.battleId ?? options?.focusedId ?? primaryCascadeId
            );
        primaryCascadeId = project
          ? projectManagementService.projectsStateProvider
              .getState()
              ?.find((item) => item.project.id === project)
          : undefined;
        if (primaryCascadeId?.project.archived) {
          projectManagementService.updateProject(
            create(ProjectSchema, {
              ...primaryCascadeId.project,
              archived: false,
            })
          );
        }
        if (!(
          activeBattle ||
          Array.isArray(focusedId) ||
          isPlaceholderCascadeId(focusedId) ||
          getTrajectorySummary(state, focusedId)?.trajectoryMetadata?.parentConversationId
        )) {
          dispatch(
            setLayoutFromUrl({
              ids: [focusedId],
              focusedId: focusedId,
              savedLayout: null,
            })
          );
          dispatch(
            setCascadeId({
              cascadeId: focusedId,
            })
          );
        }
        navigateToConversation(focusedId, {
          ...options,
          project: project,
        });
      },
      [dispatch, store, projectManagementService, navigateToConversation]
    );
  };
  useOpenOrReplaceConversation = () => {
    var openConversation = useOpenConversation(),
      getRouteCascadeIds = useGetRouteCascadeIds(),
      getFocusedCascadeId = useGetFocusedCascadeId(),
      isSplitViewEnabled = useIsSplitViewEnabled();
    return React.useCallback(
      (focusedId, options) => {
        var routeCascadeIds = getRouteCascadeIds(),
          targetCascadeId =
            options?.sourceId && routeCascadeIds.includes(options.sourceId)
              ? options.sourceId
              : getFocusedCascadeId();
        if (
          isSplitViewEnabled &&
          routeCascadeIds.length > 1 &&
          targetCascadeId &&
          routeCascadeIds.includes(targetCascadeId)
        ) {
          routeCascadeIds = routeCascadeIds.map((item) =>
            item === targetCascadeId ? focusedId : item
          );
          openConversation(routeCascadeIds, {
            focusedId: focusedId,
            tab: options?.tab,
          });
        } else {
          openConversation(focusedId, {
            tab: options?.tab,
          });
        }
      },
      [openConversation, getRouteCascadeIds, getFocusedCascadeId, isSplitViewEnabled]
    );
  };
  useNavigateToSidecars = () => {
    var navigate = useNavigate(),
      router = useRouter(),
      getSearchQueryParam = useGetSearchQueryParam();
    return React.useCallback(() => {
      var search = router.state?.location?.pathname?.startsWith("/sidecars/")
        ? getSearchQueryParam()
        : undefined;
      navigate({
        to: "/sidecars",
        ...(search
          ? {
              search: search,
            }
          : {}),
      });
    }, [navigate, router, getSearchQueryParam]);
  };
  useNavigateToSidecar = () => {
    var navigate = useNavigate(),
      getSearchQueryParam = useGetSearchQueryParam();
    return React.useCallback(
      (sidecarId) => {
        var search = getSearchQueryParam();
        navigate({
          to: "/sidecars/$sidecarId",
          params: {
            sidecarId: sidecarId,
          },
          ...(search
            ? {
                search: search,
              }
            : {}),
        });
      },
      [navigate, getSearchQueryParam]
    );
  };
  useSidecarsSearchQuery = () => {
    var navigate = useNavigate(),
      routerState = useRouterState({
        select: (state) => state.location.search.q,
      }),
      setQuery = React.useCallback(
        (query) => {
          navigate({
            to: "/sidecars",
            search: (prevSearch) => ({
              ...prevSearch,
              q: query || undefined,
            }),
            replace: true,
          });
        },
        [navigate]
      );
    return [routerState ?? "", setQuery];
  };
  useNavigateToTrigger = () => {
    var navigate = useNavigate(),
      getSearchQueryParam = useGetSearchQueryParam();
    return React.useCallback(
      (triggerId) => {
        var search = getSearchQueryParam();
        navigate({
          to: "/sidecars/triggers/$triggerId",
          params: {
            triggerId: triggerId,
          },
          ...(search
            ? {
                search: search,
              }
            : {}),
        });
      },
      [navigate, getSearchQueryParam]
    );
  };
  useNavigateToCustomView = () => {
    var navigate = useNavigate();
    return React.useCallback(
      (viewId, _splat, options) => {
        if ((_splat = _splat?.replace(/^\/+|\/+$/g, ""))) {
          navigate({
            to: "/view/$viewId/$",
            params: {
              viewId: viewId,
              _splat: _splat,
            },
            replace: options?.replace,
          });
        } else {
          navigate({
            to: "/view/$viewId",
            params: {
              viewId: viewId,
            },
            replace: options?.replace,
          });
        }
      },
      [navigate]
    );
  };
  useNavigateToForkedView = () => {
    var navigate = useNavigate();
    return React.useCallback(
      (sourceCascadeId, newCascadeId) => {
        navigate({
          to: "/forked/$sourceCascadeId/$newCascadeId",
          params: {
            sourceCascadeId: sourceCascadeId,
            newCascadeId: newCascadeId,
          },
        });
      },
      [navigate]
    );
  };
  useForkedRouteParams = () => {
    var sourceCascadeId = useRouterState({
        select: (state) =>
          state.matches.find((match) => match.params.sourceCascadeId)?.params.sourceCascadeId,
      }),
      newCascadeId = useRouterState({
        select: (state) =>
          state.matches.find((match) => match.params.newCascadeId)?.params.newCascadeId,
      });
    return React.useMemo(
      () =>
        sourceCascadeId !== undefined && newCascadeId !== undefined
          ? {
              sourceCascadeId: sourceCascadeId,
              newCascadeId: newCascadeId,
            }
          : undefined,
      [sourceCascadeId, newCascadeId]
    );
  };
  useNavigateToBattle = () => {
    var navigate = useNavigate(),
      store = useStore();
    return React.useCallback(
      (battleId, options) => {
        var routeTarget = store.getState();
        routeTarget = resolveBattleRouteTarget(routeTarget, battleId);
        navigate({
          to: "/battle/$battleId",
          params: {
            battleId: battleId,
          },
          replace: options?.replace,
          search: buildBattleSearchUpdater(routeTarget),
        });
      },
      [navigate, store]
    );
  };
  useIsBattleActive = (a) => {
    var selector = useSelector((state) => (a ? resolveBattleModeInfo(state, a) : undefined));
    return !!selector && selector.status === "active";
  };
  useBattleId = () =>
    useRouterState({
      select: (state) => state.matches.find((match) => match.params.battleId)?.params.battleId,
    });
  useGetBattleId = () => {
    var router = useRouter();
    return React.useCallback(
      () => router.state.matches.find((match) => match.params.battleId)?.params.battleId,
      [router]
    );
  };
  useIsHomeOpen = () =>
    useRouterState({
      select: (state) => state.location.pathname === "/",
    });
  useGetIsHomeOpen = () => {
    var router = useRouter();
    return React.useCallback(() => router.state.location.pathname === "/", [router]);
  };
  useIsSidecarsOpen = () =>
    useRouterState({
      select: (state) => state.location.pathname === "/sidecars",
    });
  useIsCustomViewOpen = () =>
    useRouterState({
      select: (state) => state.matches.some((match) => match.params.viewId),
    });
  useViewId = () =>
    useRouterState({
      select: (state) => state.matches.find((match) => match.params.viewId)?.params.viewId,
    });
  useViewSubpath = () =>
    useRouterState({
      select: (state) =>
        state.matches
          .find((match) => "_splat" in match.params)
          ?.params?._splat?.replace(/^\/+|\/+$/g, "") || undefined,
    });
  useGetViewId = () => {
    var router = useRouter();
    return React.useCallback(
      () => router.state.matches.find((match) => match.params.viewId)?.params.viewId,
      [router]
    );
  };
  useOpenConversationFromSource = () => {
    var openOrReplaceConversation = useOpenOrReplaceConversation();
    return React.useCallback(
      (sourceId, cascadeId, options) => {
        openOrReplaceConversation(cascadeId, {
          sourceId: sourceId,
          tab: options?.tab,
        });
      },
      [openOrReplaceConversation]
    );
  };
  useSetProjectSearchParam = () => {
    var updateSearchParams = useUpdateSearchParams();
    return React.useCallback(
      (project) => {
        updateSearchParams(
          (search) => {
            search = {
              ...search,
            };
            if (project) {
              search.project = project;
            } else {
              delete search.project;
            }
            return search;
          },
          {
            replace: true,
          }
        );
      },
      [updateSearchParams]
    );
  };
  useTabSearchParam = () =>
    useRouterState({
      select: (state) => state.location.search?.tab,
    });
  useGetTabSearchParam = () => {
    var router = useRouter();
    return React.useCallback(() => router.state.location.search?.tab, [router]);
  };
  useSetTabSearchParam = () => {
    var updateSearchParams = useUpdateSearchParams();
    return React.useCallback(
      (tab) => {
        updateSearchParams(
          (search) => {
            search = {
              ...search,
            };
            if (tab && !isEphemeralTabId(tab)) {
              search.tab = tab;
            } else {
              delete search.tab;
            }
            return search;
          },
          {
            replace: true,
          }
        );
      },
      [updateSearchParams]
    );
  };
  useSetCascadeSearchParam = () => {
    var updateSearchParams = useUpdateSearchParams();
    return React.useCallback(
      (cascadeId) => {
        updateSearchParams(
          (prevSearch) => {
            var nextSearch = {
              ...prevSearch,
            };
            if (cascadeId) {
              nextSearch.cascadeId = cascadeId;
            } else {
              delete nextSearch.cascadeId;
            }
            if (prevSearch.cascadeId !== cascadeId) {
              delete nextSearch.tab;
            }
            return nextSearch;
          },
          {
            replace: true,
          }
        );
      },
      [updateSearchParams]
    );
  };
  useNavigateBack = () => {
    var router = useRouter();
    return React.useCallback(() => {
      if (router?.history?.canGoBack()) {
        router.history.back();
      }
    }, [router]);
  };
  useNavigateForward = () => {
    var router = useRouter();
    return React.useCallback(() => {
      router?.history?.forward();
    }, [router]);
  };
  useCanGoForward = () =>
    useRouterState({
      select: () => window.navigation?.canGoForward ?? false,
    });
  usePanelScope = () => {
    var cascadeId = useActiveCascadeId(),
      battleId = useBattleId(),
      projectId = useCurrentProjectId(),
      isHomeOpen = useIsHomeOpen(),
      isCustomViewOpen = useIsCustomViewOpen();
    return React.useMemo(
      () =>
        resolveActivePanelScope({
          cascadeId: cascadeId,
          battleId: battleId,
          projectId: projectId,
          isHomeOpen: isHomeOpen,
          isCustomViewOpen: isCustomViewOpen,
        }),
      [cascadeId, battleId, projectId, isHomeOpen, isCustomViewOpen]
    );
  };
  useGetPanelScope = () => {
    var getCascadeId = useGetActiveCascadeId(),
      getBattleId = useGetBattleId(),
      getProjectId = useGetEffectiveProjectId(),
      getIsHomeOpen = useGetIsHomeOpen(),
      getViewId = useGetViewId(),
      latestRef4 = useLatestRef4({
        getCascadeId: getCascadeId,
        getBattleId: getBattleId,
        getProjectId: getProjectId,
        getIsHomeOpen: getIsHomeOpen,
        getViewId: getViewId,
      });
    return React.useCallback(() => {
      var isCustomViewOpen = latestRef4.current,
        cascadeId = isCustomViewOpen.getCascadeId,
        battleId = isCustomViewOpen.getBattleId,
        projectId = isCustomViewOpen.getProjectId,
        isHomeOpen = isCustomViewOpen.getIsHomeOpen;
      isCustomViewOpen = isCustomViewOpen.getViewId;
      isCustomViewOpen = !!isCustomViewOpen();
      cascadeId = cascadeId();
      battleId = battleId();
      isHomeOpen = isHomeOpen();
      projectId =
        !isHomeOpen || isCustomViewOpen || cascadeId || battleId ? undefined : projectId();
      return resolveActivePanelScope({
        cascadeId: cascadeId,
        battleId: battleId,
        projectId: projectId,
        isHomeOpen: isHomeOpen,
        isCustomViewOpen: isCustomViewOpen,
      });
    }, [latestRef4]);
  };
  ALLOWED_SVG_TAG_MAP = new Map([
    ["svg", "svg"],
    ["g", "g"],
    ["path", "path"],
    ["rect", "rect"],
    ["circle", "circle"],
    ["ellipse", "ellipse"],
    ["line", "line"],
    ["polyline", "polyline"],
    ["polygon", "polygon"],
    ["text", "text"],
    ["tspan", "tspan"],
    ["defs", "defs"],
    ["lineargradient", "linearGradient"],
    ["radialgradient", "radialGradient"],
    ["stop", "stop"],
    ["marker", "marker"],
    ["clippath", "clipPath"],
    ["pattern", "pattern"],
    ["title", "title"],
    ["desc", "desc"],
  ]);
  SVG_ATTRIBUTE_CASE_MAP = new Map([
    ["id", "id"],
    ["class", "class"],
    ["style", "style"],
    ["title", "title"],
    ["lang", "lang"],
    ["dir", "dir"],
    ["role", "role"],
    ["aria-label", "aria-label"],
    ["aria-hidden", "aria-hidden"],
    ["tabindex", "tabindex"],
    ["width", "width"],
    ["height", "height"],
    ["viewbox", "viewBox"],
    ["preserveaspectratio", "preserveAspectRatio"],
    ["xmlns", "xmlns"],
    ["d", "d"],
    ["points", "points"],
    ["cx", "cx"],
    ["cy", "cy"],
    ["r", "r"],
    ["rx", "rx"],
    ["ry", "ry"],
    ["x", "x"],
    ["y", "y"],
    ["x1", "x1"],
    ["y1", "y1"],
    ["x2", "x2"],
    ["y2", "y2"],
    ["dx", "dx"],
    ["dy", "dy"],
    ["fill", "fill"],
    ["fill-opacity", "fill-opacity"],
    ["fill-rule", "fill-rule"],
    ["stroke", "stroke"],
    ["stroke-width", "stroke-width"],
    ["stroke-dasharray", "stroke-dasharray"],
    ["stroke-dashoffset", "stroke-dashoffset"],
    ["stroke-linecap", "stroke-linecap"],
    ["stroke-linejoin", "stroke-linejoin"],
    ["stroke-opacity", "stroke-opacity"],
    ["opacity", "opacity"],
    ["transform", "transform"],
    ["text-anchor", "text-anchor"],
    ["dominant-baseline", "dominant-baseline"],
    ["alignment-baseline", "alignment-baseline"],
    ["font-size", "font-size"],
    ["font-family", "font-family"],
    ["font-weight", "font-weight"],
    ["letter-spacing", "letter-spacing"],
    ["offset", "offset"],
    ["stop-color", "stop-color"],
    ["stop-opacity", "stop-opacity"],
    ["gradientunits", "gradientUnits"],
    ["gradienttransform", "gradientTransform"],
    ["spreadmethod", "spreadMethod"],
    ["fx", "fx"],
    ["fy", "fy"],
    ["fr", "fr"],
    ["markerwidth", "markerWidth"],
    ["markerheight", "markerHeight"],
    ["markerunits", "markerUnits"],
    ["refx", "refX"],
    ["refy", "refY"],
    ["orient", "orient"],
    ["clip-path", "clip-path"],
    ["clip-rule", "clip-rule"],
    ["clippathunits", "clipPathUnits"],
    ["marker-start", "marker-start"],
    ["marker-mid", "marker-mid"],
    ["marker-end", "marker-end"],
    ["patternunits", "patternUnits"],
    ["patterncontentunits", "patternContentUnits"],
    ["patterntransform", "patternTransform"],
    ["vector-effect", "vector-effect"],
  ]);
  ALLOWED_SVG_ATTRIBUTES = new Set(SVG_ATTRIBUTE_CASE_MAP.keys());
  SVG_LOCAL_REF_ATTRIBUTES = new Set(["clip-path", "marker-start", "marker-mid", "marker-end"]);
  SVG_URL_CHECKED_ATTRIBUTES = new Set([
    ...SVG_LOCAL_REF_ATTRIBUTES,
    "style",
    "fill",
    "stroke",
    "stop-color",
  ]);
  HTML_VOID_ELEMENTS = new Set(
    "area base br col embed hr img input link meta param source track wbr".split(" ")
  );
  SVG_LOCAL_REF_REGEX = /^\s*(?:none|url\(\s*(['"]?)#[A-Za-z_][A-Za-z0-9_.-]*\1\s*\))\s*$/i;
  SVG_LOCAL_URL_REF_REGEX = /url\(\s*(['"]?)#[A-Za-z_][A-Za-z0-9_.-]*\1\s*\)/gi;
  SVG_ID_REGEX = /^[A-Za-z_][A-Za-z0-9_.-]*$/;
  HTML_TAG_OR_COMMENT_REGEX =
    /\x3c!--[\s\S]*?--\x3e|<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>|<(\/?)([a-zA-Z][a-zA-Z0-9:-]*)((?:[^<>"']|"[^"]*"|'[^']*')*)>/gi;
  WINDOWS_RESERVED_NAME_REGEX = /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])$/i;
  BIDI_CONTROL_CHARS_REGEX = /[\u200e\u200f\u202a-\u202e\u2066-\u2069]+/g;
  ALLOWED_DOWNLOAD_MIME_EXTENSIONS = {
    "image/png": [".png"],
    "image/jpeg": [".jpg", ".jpeg"],
    "image/webp": [".webp"],
    "image/gif": [".gif"],
    "image/svg+xml": [".svg"],
    "text/csv": [".csv"],
    "text/tab-separated-values": [".tsv"],
    "application/json": [".json"],
    "text/plain": [".txt"],
    "text/markdown": [".md"],
  };
  EXTENSION_MIME_TYPES = [
    [".csv", "text/csv"],
    [".tsv", "text/tab-separated-values"],
    [".json", "application/json"],
    [".txt", "text/plain"],
    [".md", "text/markdown"],
    [".svg", "image/svg+xml"],
  ];
  svgHtmlSanitizer = null;
  clampFrameMaxHeight = (maxHeight) =>
    typeof maxHeight !== "number" || !Number.isFinite(maxHeight) || maxHeight <= 0
      ? 2e4
      : Math.min(Math.max(Math.floor(maxHeight), 24), 2e4);
  CSS_VAR_NAME_REGEX = /^--[a-zA-Z0-9-]+$/;
  UNSAFE_CSS_VALUE_REGEX = /[;{}\r\n]|<\/style/i;
  buildHostThemeStyleTag = (themeVariables) => {
    var rootRule = formatCssVariablesRootRule(themeVariables);
    return `<style data-host-theme>${rootRule ? `${rootRule} ` : ""}${"html, body { margin: 0; padding: 0; overflow: hidden; color-scheme: "}${themeVariables?.["--theme-type"] === "light" ? "light" : "dark"}${"; background-color: transparent; color: var(--foreground, inherit); font-family: var(--font-family, sans-serif); } html { font-size: 16px; } body { font-size: var(--font-size, 14px); } body :is(code, pre, kbd, samp), body .font-mono { font-family: var(--editor-font-family, ui-monospace, monospace); }"}\x3c/style>`;
  };
  HTML_DOCUMENT_PREAMBLE_REGEX = RegExp(
    "^(?:\x3c!--[^>]*--\x3e|\\s)*(?:(<!doctype(?=[>\\s])[^>]*>)(?:\x3c!--[^>]*--\x3e|\\s)*)?((?:<script(?:\\s+[a-zA-Z_:][-a-zA-Z0-9_:.]*(?:\\s*=\\s*(?:\"[^\"]*\"|'[^']*'|[^\\s>\"'=<>`]+))?)*\\s*\\/?>[\\s\\S]*?<\\/script>(?:\x3c!--[^>]*--\x3e|\\s)*)*)(?:(<html(?:\\s+[a-zA-Z_:][-a-zA-Z0-9_:.]*(?:\\s*=\\s*(?:\"[^\"]*\"|'[^']*'|[^\\s>\"'=<>`]+))?)*\\s*\\/?>)(?:\x3c!--[^>]*--\x3e|\\s)*((?:<script(?:\\s+[a-zA-Z_:][-a-zA-Z0-9_:.]*(?:\\s*=\\s*(?:\"[^\"]*\"|'[^']*'|[^\\s>\"'=<>`]+))?)*\\s*\\/?>[\\s\\S]*?<\\/script>(?:\x3c!--[^>]*--\x3e|\\s)*)*))?(<head(?:\\s+[a-zA-Z_:][-a-zA-Z0-9_:.]*(?:\\s*=\\s*(?:\"[^\"]*\"|'[^']*'|[^\\s>\"'=<>`]+))?)*\\s*\\/?>)?",
    "i"
  );
  HTML_ATTRIBUTE_REGEX2 = /(\s*)([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  COS_DATA_ATTR_REGEX = /^data-cos-(?:cl|bug|worker|artifact)$/i;
  NUMERIC_ID_REGEX = /^\d+$/;
  UUID_REGEX2 = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  {
    var htmlSanitizerBuilder = new HtmlSanitizerBuilder(),
      set = new Set(
        "alt title lang dir role aria-label aria-hidden colspan rowspan span headers scope width height align valign start reversed open hidden label summary".split(
          " "
        )
      );
    let set2 = new Set(),
      map = new Map(),
      map2 = new Map();
    for (let attr of set) {
      if (htmlSanitizerBuilder.JSC$7842_sanitizerTable.allowedGlobalAttributes.has(attr))
        set2.add(attr);
      if (htmlSanitizerBuilder.JSC$7842_sanitizerTable.globalAttributePolicies.has(attr))
        map.set(
          attr,
          htmlSanitizerBuilder.JSC$7842_sanitizerTable.globalAttributePolicies.get(attr)
        );
    }
    for (let [
      elementKey,
      policyMap,
    ] of htmlSanitizerBuilder.JSC$7842_sanitizerTable.elementPolicies.entries()) {
      let elementName = elementKey,
        elementPolicies = policyMap,
        map = new Map();
      for (let [attrKey, attrPolicyValue] of elementPolicies.entries()) {
        let attrName = attrKey,
          attrPolicy = attrPolicyValue;
        if (set.has(attrName)) {
          map.set(attrName, attrPolicy);
        }
      }
      map2.set(elementName, map);
    }
    htmlSanitizerBuilder.JSC$7842_sanitizerTable = new SanitizerTable(
      htmlSanitizerBuilder.JSC$7842_sanitizerTable.allowedElements,
      map2,
      set2,
      map,
      htmlSanitizerBuilder.JSC$7842_sanitizerTable.globallyAllowedAttributePrefixes
    );
    var allowedDataAttributes = [
      "data-cos-cl",
      "data-cos-bug",
      "data-cos-worker",
      "data-cos-artifact",
    ];
    if (allowedDataAttributes === undefined) {
      let set = new Set(
        htmlSanitizerBuilder.JSC$7842_sanitizerTable.globallyAllowedAttributePrefixes
      );
      set.add("data-");
      htmlSanitizerBuilder.JSC$7842_sanitizerTable = new SanitizerTable(
        htmlSanitizerBuilder.JSC$7842_sanitizerTable.allowedElements,
        htmlSanitizerBuilder.JSC$7842_sanitizerTable.elementPolicies,
        htmlSanitizerBuilder.JSC$7842_sanitizerTable.allowedGlobalAttributes,
        htmlSanitizerBuilder.JSC$7842_sanitizerTable.globalAttributePolicies,
        set
      );
    } else {
      var set3 = new Set(htmlSanitizerBuilder.JSC$7842_sanitizerTable.allowedGlobalAttributes);
      for (let dataAttr of allowedDataAttributes) {
        if (dataAttr.indexOf("data-") !== 0)
          throw Error(`data attribute: ${dataAttr} does not begin with the prefix "data-"`);
        set3.add(dataAttr);
      }
      htmlSanitizerBuilder.JSC$7842_sanitizerTable = new SanitizerTable(
        htmlSanitizerBuilder.JSC$7842_sanitizerTable.allowedElements,
        htmlSanitizerBuilder.JSC$7842_sanitizerTable.elementPolicies,
        set3,
        htmlSanitizerBuilder.JSC$7842_sanitizerTable.globalAttributePolicies,
        htmlSanitizerBuilder.JSC$7842_sanitizerTable.globallyAllowedAttributePrefixes
      );
    }
    cosBaseSanitizerBuilder = htmlSanitizerBuilder;
  }
  canvasSanitizerBuilder = allowStyleAttributes(allowClassAttributes(cosBaseSanitizerBuilder));
  canvasSanitizerBuilder.JSC$7842_resourceUrlPolicy = () => null;
  sanitizeCosHtml = buildSvgHtmlSanitizer(canvasSanitizerBuilder);
  buildTextSelectionScript = (shortcuts, options = {}) => `
        <script>
          (function() {
            var CHORDS = ${JSON.stringify(
              shortcuts
                .filter((item) => /^[a-z0-9]$/.test(item.key))
                .map((item) => ({
                  key: item.key,
                  ctrl: !!item.ctrl,
                  meta: !!item.meta,
                }))
            )};
            var MAX_TEXT = 8192;
            var MAX_RECTS = 128;
            var CONTEXT = 256;
            var timer;
            var hasReportedSelection = false;
            function toRect(r) {
              return { left: r.left, top: r.top, width: r.width, height: r.height };
            }
            function hasSelection(sel) {
              return Boolean(sel && sel.rangeCount > 0 && !sel.isCollapsed);
            }
            function isIgnored(node) {
              var p = node.parentElement;
              while (p && p !== document.body) {
                var tag = p.tagName;
                if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') return true;
                p = p.parentElement;
              }
              return false;
            }
            var BLOCK_TAGS = /^(ADDRESS|ARTICLE|ASIDE|BLOCKQUOTE|DD|DETAILS|DIV|DL|DT|FIELDSET|FIGCAPTION|FIGURE|FOOTER|FORM|H[1-6]|HEADER|LI|MAIN|NAV|OL|P|PRE|SECTION|SUMMARY|TABLE|TBODY|TD|TFOOT|TH|THEAD|TR|UL)$/;
            function blockOf(node) {
              var p = node.parentElement;
              while (p && p !== document.body && !BLOCK_TAGS.test(p.tagName)) {
                p = p.parentElement;
              }
              return p;
            }
            function visibleText(node) {
              return node.nodeType === 3 && !isIgnored(node) ? (node.nodeValue || '') : '';
            }
            function seekBefore(w, container, offset) {
              if (container.nodeType === 1) {
                if (offset <= 0) {
                  if (container === document.body) return null;
                  w.currentNode = container;
                  return w.previousNode();
                }
                if (offset < container.childNodes.length) {
                  w.currentNode = container.childNodes[offset];
                  return w.previousNode();
                }
                var last = container;
                while (last.lastChild) last = last.lastChild;
                w.currentNode = last;
                return last;
              }
              w.currentNode = container;
              return w.previousNode();
            }
            function seekAtOrAfter(w, container, offset) {
              if (container.nodeType === 1) {
                if (offset < container.childNodes.length) {
                  var child = container.childNodes[offset];
                  w.currentNode = child;
                  return child;
                }
                var last = container;
                while (last.lastChild) last = last.lastChild;
                w.currentNode = last;
                return w.nextNode();
              }
              w.currentNode = container;
              return w.nextNode();
            }
            // Visible text only, like the anchor corpus: Range.toString() would
            // pull in <style>/<script> source, including the scripts injected
            // at the end of body. Bounded to CONTEXT chars on each side.
            function selectionContext(range) {
              var sc = range.startContainer;
              var ec = range.endContainer;
              if (!document.body || typeof document.body.contains !== 'function' ||
                  !sc || !ec || !document.body.contains(sc) || !document.body.contains(ec)) {
                return { before: '', after: '' };
              }
              var before = '';
              var after = '';
              var startText = visibleText(sc);
              if (startText) {
                var sEnd = Math.min(range.startOffset, startText.length);
                before = startText.slice(Math.max(0, sEnd - CONTEXT), sEnd);
              }
              var endText = visibleText(ec);
              if (endText) {
                after = endText.slice(range.endOffset, range.endOffset + CONTEXT);
              }
              if (before.length >= CONTEXT && after.length >= CONTEXT) {
                return { before: before, after: after };
              }
              var w = document.createTreeWalker(document.body,
                  NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
              if (before.length < CONTEXT) {
                var nextBlock = startText ? blockOf(sc) : null;
                var hasNext = Boolean(startText);
                var resolvedNext = hasNext;
                var sawBreak = false;
                for (var prev = seekBefore(w, sc, range.startOffset);
                    prev && prev !== document.body && before.length < CONTEXT;
                    prev = w.previousNode()) {
                  if (prev.nodeType === 1) {
                    if (prev.tagName === 'BR' || prev.tagName === 'HR') sawBreak = true;
                    continue;
                  }
                  var pVal = visibleText(prev);
                  if (!pVal) continue;
                  if (!resolvedNext) {
                    resolvedNext = true;
                    for (var cur = seekAtOrAfter(w, sc, range.startOffset); cur; cur = w.nextNode()) {
                      if (cur.nodeType === 1 && (cur.tagName === 'BR' || cur.tagName === 'HR')) {
                        sawBreak = true;
                        continue;
                      }
                      if (visibleText(cur)) {
                        nextBlock = blockOf(cur);
                        hasNext = true;
                        break;
                      }
                    }
                    w.currentNode = prev;
                  }
                  var pBlock = blockOf(prev);
                  if (hasNext && (sawBreak || pBlock !== nextBlock)) before = '\\n' + before;
                  if (before.length < CONTEXT) before = pVal.slice(-(CONTEXT - before.length)) + before;
                  nextBlock = pBlock;
                  hasNext = true;
                  sawBreak = false;
                }
              }
              if (after.length < CONTEXT) {
                var prevBlock = endText ? blockOf(ec) : null;
                var hasPrev = Boolean(endText);
                var resolvedPrev = hasPrev;
                for (var next = seekAtOrAfter(w, ec, range.endOffset);
                    next && after.length < CONTEXT;
                    next = w.nextNode()) {
                  if (next.nodeType === 1) {
                    if (next.tagName === 'BR' || next.tagName === 'HR') prevBlock = next;
                    continue;
                  }
                  var nVal = visibleText(next);
                  if (!nVal) continue;
                  if (!resolvedPrev) {
                    resolvedPrev = true;
                    for (var back = seekBefore(w, ec, range.endOffset);
                        back && back !== document.body;
                        back = w.previousNode()) {
                      if (back.nodeType === 1 && (back.tagName === 'BR' || back.tagName === 'HR')) {
                        if (!prevBlock) prevBlock = back;
                        continue;
                      }
                      if (visibleText(back)) {
                        if (!prevBlock) prevBlock = blockOf(back);
                        hasPrev = true;
                        break;
                      }
                    }
                    w.currentNode = next;
                  }
                  var nBlock = blockOf(next);
                  if (hasPrev && nBlock !== prevBlock) after += '\\n';
                  prevBlock = nBlock;
                  hasPrev = true;
                  if (after.length < CONTEXT) after += nVal.slice(0, CONTEXT - after.length);
                }
              }
              return { before: before, after: after };
            }
            function report() {
              var sel = window.getSelection();
              if (!hasSelection(sel)) {
                if (hasReportedSelection) {
                  hasReportedSelection = false;
                  window.parent.postMessage({ type: 'TEXT_SELECTION', text: '' }, '*');
                }
                return;
              }
              var text = sel.toString();
              if (text && text.trim() && text.length <= MAX_TEXT) {
                var range = sel.getRangeAt(0);
                var lineRects = [];
                var clientRects = range.getClientRects();
                for (var i = 0; i < clientRects.length && i < MAX_RECTS; i++) {
                  lineRects.push(toRect(clientRects[i]));
                }
                var context = { before: '', after: '' };
                try {
                  context = selectionContext(range);
                } catch (e) {
                  // A range endpoint outside body (e.g. in <head>) is not a
                  // selection we can anchor; report it without context.
                }
                hasReportedSelection = true;
                window.parent.postMessage({ type: 'TEXT_SELECTION', text: text,
                  rect: toRect(range.getBoundingClientRect()),
                  rects: lineRects, beforeText: context.before,
                  afterText: context.after }, '*');
              } else if (hasReportedSelection) {
                hasReportedSelection = false;
                window.parent.postMessage({ type: 'TEXT_SELECTION', text: '' }, '*');
              }
            }
            function scheduleReport(delay) {
              clearTimeout(timer);
              // The selection is not final until the event has been processed.
              timer = setTimeout(report, delay);
            }
            document.addEventListener('mouseup', function() { scheduleReport(20); });
            // Reported rects are frame-viewport relative: re-report a live
            // selection when any scroller (capture) moves it. rangeCount and
            // isCollapsed are O(1); toString() would serialize per event.
            document.addEventListener('scroll', function() {
              if (hasSelection(window.getSelection())) scheduleReport(50);
            }, true);
            // Keyboard selections (Shift+arrows, Ctrl+A) never see a mouseup.
            document.addEventListener('selectionchange', function() { scheduleReport(100); });
            function matchesChord(e) {
              // Exact modifiers: Shift/Alt chords and the other of Ctrl/Cmd are
              // other commands and must keep their selection and default.
              if (e.shiftKey || e.altKey) return false;
              var key = e.key.toLowerCase();
              for (var i = 0; i < CHORDS.length; i++) {
                var c = CHORDS[i];
                if (c.key === key && c.ctrl === e.ctrlKey && c.meta === e.metaKey) {
                  return true;
                }
              }
              return false;
            }
            document.addEventListener('keydown', function(e) {
              if (matchesChord(e)) {
                var sel = window.getSelection();
                if (!hasSelection(sel)) return;
                var text = sel.toString();
                if (text && text.trim() && text.length <= MAX_TEXT) {
                  e.preventDefault();
                  clearTimeout(timer);
                  // Post the selection first: messages arrive in order, so the
                  // parent sees the report before the add and can match them.
                  report();
                  window.parent.postMessage({ type: 'TEXT_SELECTION_ADD', text: text }, '*');
                  sel.removeAllRanges();
                }
              }
            });
            window.addEventListener('message', function(e) {
              if (e.data && e.data.type === 'TEXT_SELECTION_CLEAR') {
                var sel = window.getSelection();
                if (sel) sel.removeAllRanges();
              }
            });${options.enableComments ? buildIframeCommentScript(options.commentShortcuts ?? []) : ""}
          })();
        \x3c/script>
      `;
  useIframeMessageBridge = ({
    iframeRef: iframeRef,
    autoResize: autoResize,
    maxHeight: maxHeight,
    onMessage: onMessage,
  }) => {
    var [height, setHeight] = React.useState(undefined);
    React.useEffect(() => {
      var handleMessage = (event) => {
        if (iframeRef.current && event.source === iframeRef.current.contentWindow) {
          let message = null;
          if (isPlainObject4(event.data)) {
            message = event.data;
          } else {
            if (typeof event.data === "string") {
              message = parseJsonObject(event.data);
            }
          }
          if (message) {
            if (
              autoResize &&
              message.type === "RESIZE" &&
              typeof message.height === "number" &&
              Number.isFinite(message.height)
            ) {
              setHeight(message.height);
            } else {
              if (onMessage && typeof message.type === "string") {
                onMessage(message);
              }
            }
          }
        }
      };
      window.addEventListener("message", handleMessage);
      return () => {
        window.removeEventListener("message", handleMessage);
      };
    }, [onMessage, autoResize, iframeRef, setHeight]);
    if (height !== undefined) return Math.max(24, Math.min(height, clampFrameMaxHeight(maxHeight)));
  };
  EMPTY_SELECTION_SHORTCUTS = [];
  EMPTY_COMMENT_SHORTCUTS = [];
  EMPTY_IFRAME_CSS_VARS = {};
  HtmlSandboxFrame = (props) =>
    props.scriptFree ? (
      <ScriptFreeHtmlSandboxFrame {...props} />
    ) : (
      <InteractiveHtmlSandboxFrame {...props} />
    );
  InteractiveHtmlSandboxFrame = ({
    htmlContent: htmlContent,
    title: title,
    className: className,
    sandbox = "allow-scripts allow-forms allow-popups",
    onMessage: onMessage,
    allowedIframeSources: allowedIframeSources,
    cssVariables: cssVariables,
    autoResize = false,
    height: height2,
    autoResizeMaxHeight: height,
    allowTailwind = false,
    dataTestId: dataTestId,
    rawDocument = false,
    offlineSandbox = false,
    enableTextSelection = false,
    enableTextSelectionComments = false,
    textSelectionCommentShortcuts = EMPTY_COMMENT_SHORTCUTS,
    textSelectionShortcuts = EMPTY_SELECTION_SHORTCUTS,
    enableDownloadBridge = false,
    reloadTrigger: reloadTrigger,
  }) => {
    var iframeRef = React.useRef(null),
      ref = React.useRef(null),
      htmlFrameMounter = useFeatureManager().get("htmlFrameMounter"),
      analyticsService = useAgentManagerServices()?.core.analyticsService,
      [mountFailed, setMountFailed] = React.useState(false),
      shouldUseHtmlFrameMounter = !!htmlFrameMounter && !mountFailed,
      autoResize2 = autoResize && !height2,
      { captureInitialVars: captureInitialVars, handleFrameLoad: handleFrameLoad } =
        useIframeThemeSync(iframeRef, cssVariables),
      buildHtmlDocument = React.useCallback(
        (cssVariables) => {
          var headPrefix = [];
          if (offlineSandbox) {
            headPrefix.push(
              "script-src 'unsafe-inline' https://www.gstatic.com/antigravity/web/dev/tailwindcss.min.js"
            );
            headPrefix.push("connect-src 'none'");
            headPrefix.push("form-action 'none'");
            headPrefix.push("base-uri 'none'");
            headPrefix.push("frame-src 'none'");
          } else {
            if (!rawDocument) {
              var P = ["'unsafe-inline'"];
              if (allowTailwind) {
                P.push("https://www.gstatic.com/antigravity/web/dev/tailwindcss.min.js");
              }
              headPrefix.push(`script-src ${P.join(" ")}`);
            }
            headPrefix.push(`frame-src ${allowedIframeSources || "'none'"}`);
          }
          headPrefix.push("object-src 'none'");
          P =
            !enableDownloadBridge || offlineSandbox || rawDocument
              ? ""
              : '<script>(function(){var MAX_BLOBS=16,blobOrder=[],blobMap=typeof Map==="function"?new Map():null;var EXT_MIMES=[[".csv","text/csv"],[".tsv","text/tab-separated-values"],[".json","application/json"],[".txt","text/plain"],[".md","text/markdown"],[".svg","image/svg+xml"]];var winUrl=window.URL;var sched=typeof window.setTimeout==="function"?window.setTimeout.bind(window):setTimeout;if(blobMap&&winUrl&&typeof winUrl.createObjectURL==="function"){var origCreate=winUrl.createObjectURL;winUrl.createObjectURL=function(obj){var u=origCreate.apply(this,arguments);try{if(typeof u==="string"&&obj instanceof Blob){if(!blobMap.has(u)){blobOrder.push(u);while(blobOrder.length>MAX_BLOBS){var old=blobOrder.shift();if(old)blobMap.delete(old);}}blobMap.set(u,obj);}}catch(e){}return u;};if(typeof winUrl.revokeObjectURL==="function"){var origRevoke=winUrl.revokeObjectURL;winUrl.revokeObjectURL=function(u){if(typeof u==="string"){sched(function(){try{blobMap.delete(u);var idx=blobOrder.indexOf(u);if(idx!==-1)blobOrder.splice(idx,1);}catch(e){}},0);}return origRevoke.apply(this,arguments);};}}function hasUserActivation(){var ua=window.navigator&&window.navigator.userActivation;return Boolean(ua&&ua.isActive);}function inferMime(fileName){var low=String(fileName||"").trim().toLowerCase();for(var i=0;i<EXT_MIMES.length;i++){var e=EXT_MIMES[i][0];if(low.length>e.length&&low.slice(-e.length)===e)return EXT_MIMES[i][1];}return "";}function postDataUrl(dataUrl,fileName){if(typeof dataUrl!=="string"||dataUrl.slice(0,5).toLowerCase()!=="data:")return;window.parent.postMessage({type:"DOWNLOAD",dataUrl:dataUrl,fileName:fileName||""},"*");}function sendBlob(blob,fileName){if(!(blob instanceof Blob)||typeof FileReader!=="function")return;var bt=String(blob.type||"").trim().toLowerCase();if(!bt||bt==="application/octet-stream"){var inf=inferMime(fileName);if(inf){try{blob=new Blob([blob],{type:inf});}catch(e){}}}var reader=new FileReader();reader.onload=function(){if(typeof reader.result==="string")postDataUrl(reader.result,fileName);};try{reader.readAsDataURL(blob);}catch(e){}}function isDownloadAnchor(el){if(!el||el.nodeType!==1||typeof el.hasAttribute!=="function")return false;var tag=String(el.localName||el.tagName||"").toLowerCase();return (tag==="a"||tag==="area")&&el.hasAttribute("download");}function forwardAnchor(el){if(!isDownloadAnchor(el)||!hasUserActivation())return false;var rawHref=(el.getAttribute("href")||"").trim();if(!rawHref)return false;var scheme=rawHref.slice(0,5).toLowerCase();var fileName=el.getAttribute("download")||"";if(scheme==="data:"){postDataUrl(rawHref,fileName);return true;}if(scheme==="blob:"){var tracked=blobMap?blobMap.get(rawHref):null;if(tracked){sendBlob(tracked,fileName);return true;}if(typeof fetch==="function"){fetch(rawHref).then(function(r){return r.blob();}).then(function(b){sendBlob(b,fileName);}).catch(function(){});return true;}}return false;}function wrapClick(proto){if(!proto||typeof proto.click!=="function")return;var origClick=proto.click;proto.click=function(){if(forwardAnchor(this))return;return origClick.apply(this,arguments);};}var htmlProto=window.HTMLElement&&window.HTMLElement.prototype;var anchorProto=window.HTMLAnchorElement&&window.HTMLAnchorElement.prototype;wrapClick(htmlProto);if(anchorProto&&Object.prototype.hasOwnProperty.call(anchorProto,"click")){wrapClick(anchorProto);}document.addEventListener("click",function(e){if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;var path=typeof e.composedPath==="function"?e.composedPath():null;var link=null;if(path&&path.length){for(var i=0;i<path.length;i++){if(isDownloadAnchor(path[i])){link=path[i];break;}}}else{var n=e.target;while(n){if(isDownloadAnchor(n)){link=n;break;}n=n.parentElement||n.parentNode||null;}}if(link&&forwardAnchor(link)){e.preventDefault();}},true);})();\x3c/script>';
          headPrefix = `<meta http-equiv="Content-Security-Policy" content="${headPrefix.join("; ")}">${offlineSandbox ? '<script>(function(){try{Object.defineProperty(window,\'open\',{value:function(){return null;},writable:false,configurable:false});}catch(e){}function hrefOf(t){return(t.getAttribute("href")||t.getAttribute("xlink:href")||"").trim();}function blk(t){if(!t||typeof t.getAttribute!=="function")return false;var g=(t.getAttribute("target")||"").trim().toLowerCase();var h=hrefOf(t);return g==="_blank"||g==="_top"||g==="_parent"||(h!==""&&h.charAt(0)!=="#");}function wrapClick(proto){if(!proto)return;var oc=proto.click;if(typeof oc!=="function")return;try{Object.defineProperty(proto,"click",{value:function(){if(this&&this.tagName){var tn=String(this.tagName).toLowerCase();if((tn==="a"||tn==="area")&&blk(this))return;}return oc.apply(this,arguments);},writable:false,configurable:false});}catch(e){}}wrapClick(window.HTMLElement&&HTMLElement.prototype);wrapClick(window.HTMLAnchorElement&&HTMLAnchorElement.prototype);wrapClick(window.HTMLAreaElement&&HTMLAreaElement.prototype);window.addEventListener(\'click\',function(e){var n=e.target;if(n&&n.nodeType===3)n=n.parentElement;var t=n&&n.closest?n.closest("a,area"):null;if(blk(t)){e.preventDefault();e.stopImmediatePropagation();}},true);window.addEventListener(\'auxclick\',function(e){var n=e.target;if(n&&n.nodeType===3)n=n.parentElement;var t=n&&n.closest?n.closest("a,area"):null;if(t&&(blk(t)||hrefOf(t)!=="")){e.preventDefault();e.stopImmediatePropagation();}},true);})();\x3c/script>' : ""}${P}`;
          P = autoResize2
            ? "\n        <script>\n          (function() {\n            var MAX_HEIGHT = 20000;\n            var MIN_HEIGHT = 24;\n            var SLACK = 4;\n            // Coalescing bounds churn to the refresh rate, so this pair means\n            // \"kept changing on a third of the frames for two seconds\".\n            var WINDOW_MS = 2000;\n            var MAX_UPDATES_PER_WINDOW = 40;\n            // A runaway loop repeats a few heights; an animation sweeps many.\n            var MAX_DISTINCT_HEIGHTS = 8;\n            var COOLDOWN_MS = 2000;\n            var lastHeight = -1;\n            var updates = [];\n            var frozen = false;\n            var rafId = null;\n\n            function send(rawHeight) {\n              if (frozen) return;\n              var height = Math.ceil(rawHeight);\n              if (!(height > 0)) height = 0;\n              if (height > MAX_HEIGHT) height = MAX_HEIGHT;\n              if (height < MIN_HEIGHT) height = MIN_HEIGHT;\n              // Deadband, not equality: the report carries SLACK, so a widget\n              // tracking the viewport would otherwise creep to the cap.\n              if (Math.abs(height - lastHeight) <= SLACK) return;\n\n              var now = Date.now();\n              updates.push({t: now, h: height});\n              while (updates.length && now - updates[0].t > WINDOW_MS) {\n                updates.shift();\n              }\n              if (updates.length > MAX_UPDATES_PER_WINDOW) {\n                var seen = {};\n                var distinct = 0;\n                for (var j = 0; j < updates.length; j++) {\n                  if (!seen[updates[j].h]) {\n                    seen[updates[j].h] = true;\n                    distinct++;\n                  }\n                }\n                if (distinct <= MAX_DISTINCT_HEIGHTS) {\n                  frozen = true;\n                  updates = [];\n                  // Re-measure on release: the body box may have stopped\n                  // changing only because the frame did, so nothing would fire.\n                  setTimeout(function() {\n                    frozen = false;\n                    measure();\n                  }, COOLDOWN_MS);\n                  return;\n                }\n              }\n\n              lastHeight = height;\n              window.parent.postMessage({ type: 'RESIZE', height: height }, '*');\n            }\n\n            function measure() {\n              var body = document.body;\n              var style = getComputedStyle(body);\n              var margins = (parseFloat(style.marginTop) || 0) +\n                            (parseFloat(style.marginBottom) || 0);\n              // Neither box counts body's own margins. A border is dropped when\n              // children also overflow it, which the slack covers.\n              var content = Math.max(body.scrollHeight, body.offsetHeight) +\n                            margins;\n              send(content + SLACK);\n            }\n\n            var observer = new ResizeObserver(function() {\n              if (rafId) cancelAnimationFrame(rafId);\n              rafId = requestAnimationFrame(function() {\n                rafId = null;\n                measure();\n              });\n            });\n            observer.observe(document.body);\n\n            // The observer misses a late stylesheet that only repaints; these\n            // are no-ops when the height is unchanged.\n            window.addEventListener('load', measure);\n            if (document.fonts && document.fonts.ready) {\n              document.fonts.ready.then(measure);\n            }\n          })();\n        \x3c/script>\n      "
            : "";
          var textSelectionScript = enableTextSelection
              ? buildTextSelectionScript(textSelectionShortcuts, {
                  enableComments: enableTextSelectionComments,
                  commentShortcuts: textSelectionCommentShortcuts,
                })
              : "",
            themeSyncScript = buildThemeSyncScript({
              rawDocument: rawDocument,
            }),
            extraStyles = autoResize2
              ? "<style>html, body { height: auto !important; min-height: 0 !important; overflow: auto !important; } body { display: flow-root; position: relative !important; }\x3c/style>"
              : "<style>html, body { overflow: auto; }\x3c/style>";
          return rawDocument
            ? injectHostThemeIntoRawHtml({
                htmlContent: htmlContent,
                cssVariables: cssVariables,
                headPrefix: headPrefix,
                extraStyles: extraStyles,
                bodyScripts: `${P}${"\n        <script>\n          (function() {\n            function sendInteraction(eventType) {\n              window.parent.postMessage({ type: 'USER_INTERACTION', eventType: eventType }, '*');\n            }\n            document.addEventListener('click', function() { sendInteraction('click'); }, true);\n          })();\n        \x3c/script>\n      "}${"\n        <script>\n          (function() {\n            var SVG_NS = 'http://www.w3.org/2000/svg';\n            var XLINK_NS = 'http://www.w3.org/1999/xlink';\n\n            function rawHrefOf(el) {\n              if (el.hasAttribute('href')) {\n                return el.getAttribute('href');\n              }\n              if (el.namespaceURI === SVG_NS) {\n                if (el.hasAttribute('xlink:href')) {\n                  return el.getAttribute('xlink:href');\n                }\n                if (typeof el.hasAttributeNS === 'function' && el.hasAttributeNS(XLINK_NS, 'href')) {\n                  return el.getAttributeNS(XLINK_NS, 'href');\n                }\n              }\n              return null;\n            }\n\n            function isTargetLink(node) {\n              if (!node || node.nodeType !== 1 || typeof node.hasAttribute !== 'function') {\n                return false;\n              }\n              var tag = String(node.localName || node.tagName || '').toLowerCase();\n              var isLink = node.namespaceURI === SVG_NS\n                ? tag === 'a'\n                : tag === 'a' || tag === 'area';\n              return isLink && rawHrefOf(node) !== null;\n            }\n\n            function findLink(e) {\n              var path = typeof e.composedPath === 'function' ? e.composedPath() : null;\n              if (path && path.length) {\n                for (var i = 0; i < path.length; i++) {\n                  if (isTargetLink(path[i])) {\n                    return path[i];\n                  }\n                }\n                return null;\n              }\n              var n = e.target;\n              while (n) {\n                if (isTargetLink(n)) {\n                  return n;\n                }\n                n = n.parentElement || n.parentNode || null;\n              }\n              return null;\n            }\n\n            function scrollTopZero() {\n              window.scrollTo(0, 0);\n              if (document.documentElement) {\n                document.documentElement.scrollTop = 0;\n                document.documentElement.scrollLeft = 0;\n              }\n              if (document.body) {\n                document.body.scrollTop = 0;\n                document.body.scrollLeft = 0;\n              }\n            }\n\n            document.addEventListener('click', function(e) {\n              if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {\n                return;\n              }\n              var link = findLink(e);\n              if (!link) {\n                return;\n              }\n              var tgt = (link.getAttribute('target') || '').trim().toLowerCase();\n              if (tgt !== '' && tgt !== '_self') {\n                return;\n              }\n              var rawHref = rawHrefOf(link);\n              var href = (rawHref || '').trim();\n              if (href.charAt(0) !== '#') {\n                return;\n              }\n              // Opaque-origin srcdoc frames resolve relative #fragment links against the\n              // inherited parent URL (hitting X-Frame-Options: SAMEORIGIN), so handle them\n              // in-frame and never let Chromium navigate even when no target exists.\n              e.preventDefault();\n              var frag = href.slice(1);\n              if (frag === '') {\n                scrollTopZero();\n                return;\n              }\n              var decoded = frag;\n              try {\n                decoded = decodeURIComponent(frag);\n              } catch (err) {\n                decoded = frag;\n              }\n              var keys = decoded === frag ? [frag] : [frag, decoded];\n              var root = typeof link.getRootNode === 'function' ? link.getRootNode() : null;\n              var hasScopedRoot = Boolean(root && root !== document && typeof root.getElementById === 'function');\n              var targetEl = null;\n              for (var i = 0; i < keys.length && !targetEl; i++) {\n                var k = keys[i];\n                if (!k) {\n                  continue;\n                }\n                targetEl = (hasScopedRoot && root.getElementById(k)) || document.getElementById(k);\n              }\n              if (!targetEl) {\n                for (var j = 0; j < keys.length && !targetEl; j++) {\n                  var nameKey = keys[j];\n                  if (!nameKey) {\n                    continue;\n                  }\n                  var named = document.getElementsByName(nameKey);\n                  for (var m = 0; m < named.length; m++) {\n                    var cand = named[m];\n                    if (cand.namespaceURI !== SVG_NS && String(cand.localName || cand.tagName || '').toLowerCase() === 'a') {\n                      targetEl = cand;\n                      break;\n                    }\n                  }\n                }\n              }\n              if (targetEl) {\n                targetEl.scrollIntoView();\n                return;\n              }\n              if (decoded.toLowerCase() === 'top') {\n                scrollTopZero();\n              }\n            });\n          })();\n        \x3c/script>\n      "}${themeSyncScript}`,
              })
            : buildThemedHtmlDocument({
                htmlContent: htmlContent,
                cssVariables: cssVariables,
                headPrefix: headPrefix,
                extraStyles: extraStyles,
                bodyScripts: `${P}${"\n        <script>\n          (function() {\n            function sendInteraction(eventType) {\n              window.parent.postMessage({ type: 'USER_INTERACTION', eventType: eventType }, '*');\n            }\n            document.addEventListener('click', function() { sendInteraction('click'); }, true);\n          })();\n        \x3c/script>\n      "}${"\n        <script>\n          (function() {\n            var SVG_NS = 'http://www.w3.org/2000/svg';\n            var XLINK_NS = 'http://www.w3.org/1999/xlink';\n\n            function rawHrefOf(el) {\n              if (el.hasAttribute('href')) {\n                return el.getAttribute('href');\n              }\n              if (el.namespaceURI === SVG_NS) {\n                if (el.hasAttribute('xlink:href')) {\n                  return el.getAttribute('xlink:href');\n                }\n                if (typeof el.hasAttributeNS === 'function' && el.hasAttributeNS(XLINK_NS, 'href')) {\n                  return el.getAttributeNS(XLINK_NS, 'href');\n                }\n              }\n              return null;\n            }\n\n            function isTargetLink(node) {\n              if (!node || node.nodeType !== 1 || typeof node.hasAttribute !== 'function') {\n                return false;\n              }\n              var tag = String(node.localName || node.tagName || '').toLowerCase();\n              var isLink = node.namespaceURI === SVG_NS\n                ? tag === 'a'\n                : tag === 'a' || tag === 'area';\n              return isLink && rawHrefOf(node) !== null;\n            }\n\n            function findLink(e) {\n              var path = typeof e.composedPath === 'function' ? e.composedPath() : null;\n              if (path && path.length) {\n                for (var i = 0; i < path.length; i++) {\n                  if (isTargetLink(path[i])) {\n                    return path[i];\n                  }\n                }\n                return null;\n              }\n              var n = e.target;\n              while (n) {\n                if (isTargetLink(n)) {\n                  return n;\n                }\n                n = n.parentElement || n.parentNode || null;\n              }\n              return null;\n            }\n\n            function scrollTopZero() {\n              window.scrollTo(0, 0);\n              if (document.documentElement) {\n                document.documentElement.scrollTop = 0;\n                document.documentElement.scrollLeft = 0;\n              }\n              if (document.body) {\n                document.body.scrollTop = 0;\n                document.body.scrollLeft = 0;\n              }\n            }\n\n            document.addEventListener('click', function(e) {\n              if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {\n                return;\n              }\n              var link = findLink(e);\n              if (!link) {\n                return;\n              }\n              var tgt = (link.getAttribute('target') || '').trim().toLowerCase();\n              if (tgt !== '' && tgt !== '_self') {\n                return;\n              }\n              var rawHref = rawHrefOf(link);\n              var href = (rawHref || '').trim();\n              if (href.charAt(0) !== '#') {\n                return;\n              }\n              // Opaque-origin srcdoc frames resolve relative #fragment links against the\n              // inherited parent URL (hitting X-Frame-Options: SAMEORIGIN), so handle them\n              // in-frame and never let Chromium navigate even when no target exists.\n              e.preventDefault();\n              var frag = href.slice(1);\n              if (frag === '') {\n                scrollTopZero();\n                return;\n              }\n              var decoded = frag;\n              try {\n                decoded = decodeURIComponent(frag);\n              } catch (err) {\n                decoded = frag;\n              }\n              var keys = decoded === frag ? [frag] : [frag, decoded];\n              var root = typeof link.getRootNode === 'function' ? link.getRootNode() : null;\n              var hasScopedRoot = Boolean(root && root !== document && typeof root.getElementById === 'function');\n              var targetEl = null;\n              for (var i = 0; i < keys.length && !targetEl; i++) {\n                var k = keys[i];\n                if (!k) {\n                  continue;\n                }\n                targetEl = (hasScopedRoot && root.getElementById(k)) || document.getElementById(k);\n              }\n              if (!targetEl) {\n                for (var j = 0; j < keys.length && !targetEl; j++) {\n                  var nameKey = keys[j];\n                  if (!nameKey) {\n                    continue;\n                  }\n                  var named = document.getElementsByName(nameKey);\n                  for (var m = 0; m < named.length; m++) {\n                    var cand = named[m];\n                    if (cand.namespaceURI !== SVG_NS && String(cand.localName || cand.tagName || '').toLowerCase() === 'a') {\n                      targetEl = cand;\n                      break;\n                    }\n                  }\n                }\n              }\n              if (targetEl) {\n                targetEl.scrollIntoView();\n                return;\n              }\n              if (decoded.toLowerCase() === 'top') {\n                scrollTopZero();\n              }\n            });\n          })();\n        \x3c/script>\n      "}${textSelectionScript}${themeSyncScript}`,
              });
        },
        [
          htmlContent,
          allowedIframeSources,
          autoResize2,
          allowTailwind,
          rawDocument,
          offlineSandbox,
          enableDownloadBridge,
          enableTextSelection,
          enableTextSelectionComments,
          textSelectionCommentShortcuts,
          textSelectionShortcuts,
        ]
      );
    React.useEffect(() => {
      if (!shouldUseHtmlFrameMounter && iframeRef.current && htmlContent) {
        setIframeSrcdocWithIntent(iframeRef.current, 2, buildHtmlDocument(captureInitialVars()));
      }
    }, [
      shouldUseHtmlFrameMounter,
      htmlContent,
      buildHtmlDocument,
      captureInitialVars,
      reloadTrigger,
    ]);
    React.useEffect(() => {
      var container = ref.current;
      if (shouldUseHtmlFrameMounter && htmlFrameMounter && container && htmlContent) {
        var isDisposed = false,
          onError = (error) => {
            if (!isDisposed) {
              if (analyticsService) {
                recordUiClientError(analyticsService, uiErrorIds.HTML_FRAME_MOUNT_FAILED, error);
              }
              setMountFailed(true);
            }
          };
        try {
          var mountedFrame = htmlFrameMounter.mount({
            document: buildHtmlDocument(captureInitialVars()),
            container: container,
            onError: onError,
          });
        } catch (error) {
          onError(error);
          return;
        }
        var iframe = mountedFrame.iframe;
        iframeRef.current = iframe;
        iframe.addEventListener("load", handleFrameLoad);
        iframe.title = title;
        if (dataTestId) {
          iframe.setAttribute("data-testid", dataTestId);
        }
        iframe.style.border = "none";
        iframe.style.background = "transparent";
        iframe.style.display = "block";
        iframe.style.width = "100%";
        iframe.style.height = "100%";
        return () => {
          isDisposed = true;
          iframe.removeEventListener("load", handleFrameLoad);
          if (iframeRef.current === iframe) {
            iframeRef.current = null;
          }
          mountedFrame.dispose();
        };
      }
    }, [
      shouldUseHtmlFrameMounter,
      htmlFrameMounter,
      htmlContent,
      buildHtmlDocument,
      captureInitialVars,
      handleFrameLoad,
      title,
      dataTestId,
      analyticsService,
      reloadTrigger,
    ]);
    cssVariables = useIframeMessageBridge({
      iframeRef: iframeRef,
      onMessage: onMessage,
      autoResize: autoResize2,
      maxHeight: height,
    });
    onMessage = autoResize2 && height != null ? `${clampFrameMaxHeight(height)}px` : undefined;
    height = autoResize2 ? `${Math.min(200, clampFrameMaxHeight(height))}px` : undefined;
    height =
      (height2 =
        height2 ?? (cssVariables !== undefined ? `${cssVariables}px` : undefined) ?? height) ??
      "100%";
    if (shouldUseHtmlFrameMounter)
      return (
        <div
          ref={ref}
          className={className}
          style={{
            width: "100%",
            height: height,
            maxHeight: onMessage,
            minHeight: height2 ? undefined : "150px",
            transition: "height 0.2s ease-out",
          }}
        />
      );
    sandbox = offlineSandbox ? stripSandboxAllowPopups(sandbox) : sandbox;
    return (
      <iframe
        ref={iframeRef}
        title={title}
        sandbox={sandbox}
        className={className}
        data-testid={dataTestId}
        onLoad={handleFrameLoad}
        style={{
          border: "none",
          background: "transparent",
          width: "100%",
          height: height,
          maxHeight: onMessage,
          minHeight: height2 ? undefined : "150px",
          transition: "height 0.2s ease-out",
        }}
      />
    );
  };
  ScriptFreeHtmlSandboxFrame = ({
    htmlContent: htmlContent,
    title: title,
    className: className,
    cssVariables: cssVariables,
    height: height,
    dataTestId: dataTestId,
    onCanvasAction: onCanvasAction,
    reloadTrigger: reloadTrigger,
  }) => {
    var ref = React.useRef(null),
      [remountKey, setRemountKey] = React.useState(0),
      ref2 = React.useRef(null),
      { captureInitialVars: captureInitialVars, handleFrameLoad: handleFrameLoad } =
        useIframeThemeSync(ref, cssVariables),
      hasCanvasAction = !!onCanvasAction,
      ref3 = React.useRef(""),
      buildHtmlDocument = React.useCallback(
        (cssVariables) => {
          var scriptNonce = generateRandomHexToken(),
            current = generateRandomHexToken();
          ref3.current = current;
          var htmlContent2 = `<!DOCTYPE html>${sanitizeCosDataAttributes(sanitizeCosHtml(rewriteCosLinksToDataAttributes(htmlContent)))}`,
            headPrefix = `<meta http-equiv="Content-Security-Policy" content="${["default-src 'none'", `script-src 'nonce-${scriptNonce}' https://www.gstatic.com/antigravity/web/dev/tailwindcss.min.js`, "style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'"].join("; ")}">`;
          if (hasCanvasAction) {
            current =
              "(function(){" +
              `var FRAME_ID=${JSON.stringify(current)};` +
              "var SEL='[data-cos-cl],[data-cos-bug],[data-cos-worker],[data-cos-artifact]';var SKIP='script,style,pre,svg,textarea,'+SEL;var EXACT_RE=/^(cl|b)\\/(\\d+)$/i;var TOKEN_RE=/(?<=^|[\\s([{<\"'])(cl|b)\\/(\\d+)(?![\\w/-])/gi;function markInteractive(el){if(el.tagName!=='BUTTON'){if(!el.hasAttribute('tabindex'))el.setAttribute('tabindex','0');if(!el.hasAttribute('role'))el.setAttribute('role','link');}}function upgrade(){if(!document.body)return;var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var nodes=[];var n;while((n=walker.nextNode()))nodes.push(n);for(var i=0;i<nodes.length;i++){var textNode=nodes[i];var parent=textNode.parentElement;if(!parent||parent.closest(SKIP))continue;var text=textNode.nodeValue||'';var trimmed=text.trim();var exact=EXACT_RE.exec(trimmed);if(exact&&parent.childNodes.length===1&&(parent.tagName==='SPAN'||parent.tagName==='A'||parent.tagName==='CODE')){parent.setAttribute(exact[1].toLowerCase()==='cl'?'data-cos-cl':'data-cos-bug',exact[2]);continue;}TOKEN_RE.lastIndex=0;if(!TOKEN_RE.test(text))continue;TOKEN_RE.lastIndex=0;var frag=document.createDocumentFragment();var last=0;var m;while((m=TOKEN_RE.exec(text))!==null){if(m.index>last)frag.appendChild(document.createTextNode(text.slice(last,m.index)));var span=document.createElement('span');span.setAttribute(m[1].toLowerCase()==='cl'?'data-cos-cl':'data-cos-bug',m[2]);span.textContent=m[0];frag.appendChild(span);last=m.index+m[0].length;}if(last<text.length)frag.appendChild(document.createTextNode(text.slice(last)));parent.replaceChild(frag,textNode);}var all=document.querySelectorAll(SEL);for(var j=0;j<all.length;j++)markInteractive(all[j]);}function getAction(el){var cl=el.getAttribute('data-cos-cl');if(cl)return{type:'cl',target:cl};var bug=el.getAttribute('data-cos-bug');if(bug)return{type:'bug',target:bug};var worker=el.getAttribute('data-cos-worker');if(worker)return{type:'worker',target:worker};var artifact=el.getAttribute('data-cos-artifact');if(artifact)return{type:'artifact',target:artifact};return null;}function trigger(e){var t=e.target;var el=t&&t.closest?t.closest(SEL):null;if(!el)return;var act=getAction(el);if(!act)return;e.preventDefault();e.stopPropagation();window.parent.postMessage({__cosCanvasAction:true,frameId:FRAME_ID,type:act.type,target:act.target},'*');}document.addEventListener('click',trigger);document.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.repeat)trigger(e);});upgrade();document.addEventListener('DOMContentLoaded',upgrade);})();";
            current = `<script nonce="${scriptNonce}">${current}\x3c/script>`;
          } else {
            current = "";
          }
          return buildThemedHtmlDocument({
            htmlContent: htmlContent2,
            cssVariables: cssVariables,
            headPrefix: headPrefix,
            extraStyles:
              "<style>html, body { overflow: auto; }\x3c/style>" +
              (hasCanvasAction
                ? "<style>[data-cos-cl], [data-cos-bug], [data-cos-worker], [data-cos-artifact] { cursor: pointer; text-decoration: underline; text-decoration-color: currentColor; text-underline-offset: 2px; border-radius: 3px; transition: opacity 120ms ease, background-color 120ms ease;}[data-cos-cl]:hover, [data-cos-bug]:hover, [data-cos-worker]:hover, [data-cos-artifact]:hover { opacity: 0.85; background-color: rgba(59, 130, 246, 0.12);}[data-cos-cl]:focus-visible, [data-cos-bug]:focus-visible, [data-cos-worker]:focus-visible, [data-cos-artifact]:focus-visible { outline: 2px solid #3b82f6; outline-offset: 2px;}\x3c/style>"
                : "") +
              `<script nonce="${scriptNonce}" src="https://www.gstatic.com/antigravity/web/dev/tailwindcss.min.js">\x3c/script>`,
            bodyScripts:
              current +
              buildThemeSyncScript({
                scriptNonce: scriptNonce,
              }),
            scriptNonce: scriptNonce,
          });
        },
        [htmlContent, hasCanvasAction]
      );
    React.useEffect(() => {
      if (ref.current && htmlContent) {
        ref2.current = 0;
        setIframeSrcdocWithIntent(ref.current, 2, buildHtmlDocument(captureInitialVars()));
      }
    }, [htmlContent, remountKey, buildHtmlDocument, captureInitialVars, reloadTrigger]);
    React.useEffect(() => {
      if (onCanvasAction) {
        var handleMessage = (event) => {
          if (ref.current && event.source === ref.current.contentWindow) {
            if (ref3.current) {
              event = event.data;
              var frameId = ref3.current;
              event =
                event &&
                typeof event === "object" &&
                frameId &&
                event.__cosCanvasAction === true &&
                event.frameId === frameId &&
                isValidCosCanvasAction(event.type, event.target)
                  ? {
                      type: event.type,
                      target: event.target.trim(),
                    }
                  : null;
            } else event = null;
            if (event) {
              onCanvasAction(event);
            }
          }
        };
        window.addEventListener("message", handleMessage);
        return () => {
          window.removeEventListener("message", handleMessage);
        };
      }
    }, [onCanvasAction]);
    return (
      <iframe
        key={remountKey}
        ref={ref}
        title={title}
        sandbox="allow-scripts"
        className={className}
        data-testid={dataTestId}
        onLoad={() => {
          if (ref2.current !== null) {
            ref2.current += 1;
            if (ref2.current > 1) {
              ref2.current = null;
              setRemountKey((prev) => prev + 1);
            } else {
              handleFrameLoad();
            }
          }
        }}
        style={{
          border: "none",
          background: "transparent",
          display: "block",
          width: "100%",
          height: height ?? "100%",
        }}
      />
    );
  };
  HTML_TITLE_TAG_REGEX = /<title\b[^>]*>([\s\S]*?)<\/title>/i;
  BASIC_HTML_ENTITIES = new Map([
    ["amp", "&"],
    ["lt", "<"],
    ["gt", ">"],
    ["quot", '"'],
    ["apos", "'"],
    ["nbsp", "\u00a0"],
  ]);
  InputRegistryContext = React.createContext({
    register: () => {},
    unregister: () => {},
    getActiveInputBox: () => null,
    getActiveEditor: () => null,
    isNoop: true,
  });
  InputRegistryProvider = ({ children: children }) => {
    var store = useStore(),
      ref = React.useRef(new Map()),
      value = React.useMemo(() => {
        var getActiveInputBox = () => {
          var entries = [...ref.current.entries()],
            liveEntries = entries.filter(([, entry]) => entry.ref.current != null);
          if (liveEntries.length === 0) {
            console.debug("[InputRegistry] no live input surface", {
              registered: entries.map(([surfaceId]) => surfaceId),
            });
            return null;
          }
          var focusedPaneId = store.getState().multiConvoLayout?.focusedPaneId;
          if ((entries = liveEntries.find(([, entry]) => entry.matchesFocus?.(focusedPaneId))))
            return entries[1].ref.current;
          if (liveEntries.length === 1) return liveEntries[0][1].ref.current;
          console.debug("[InputRegistry] ambiguous input surfaces", {
            live: liveEntries.map(([surfaceId]) => surfaceId),
            focusedPaneId: focusedPaneId,
          });
          return null;
        };
        return {
          register: (surfaceId, entry) => {
            ref.current.set(surfaceId, entry);
          },
          unregister: (surfaceId) => {
            ref.current.delete(surfaceId);
          },
          getActiveInputBox: getActiveInputBox,
          getActiveEditor: () => getActiveInputBox()?.lexicalRef.current ?? null,
          isNoop: false,
        };
      }, [store]);
    return <InputRegistryContext.Provider value={value}>{children}</InputRegistryContext.Provider>;
  };
  useRegisterInputSurface = (surfaceId, ref, matchesFocus) => {
    var context = React.useContext(InputRegistryContext);
    React.useEffect(() => {
      context.register(surfaceId, {
        ref: ref,
        matchesFocus: matchesFocus,
      });
      return () => {
        context.unregister(surfaceId);
      };
    }, [context, surfaceId, ref, matchesFocus]);
  };
  BuiltinBrowserCaaBanner = ({ onOpenExternal: onOpenExternal }) => (
    <div
      role="status"
      data-testid="builtin-browser-caa-banner"
      className="flex items-center gap-2 px-3 py-1.5 border-b border-border bg-amber-500/10 text-foreground text-sm shrink-0"
    >
      <SymbolIcon name="warning" size={14} className="text-amber-500 shrink-0" />
      <span className="flex-1 min-w-0">
        {
          "This page is blocked in the built-in browser by your organization's Context-Aware Access policy."
        }{" "}
        <Button
          type="button"
          variant="link"
          size="custom"
          data-testid="builtin-browser-caa-open-external"
          onClick={onOpenExternal}
        >
          Open the page in system browser
        </Button>
      </span>
    </div>
  );
  CommentsContext = React.createContext(undefined);
  Provider2 = CommentsContext.Provider;
  useCommentScope = () => {
    var context = React.useContext(CommentsContext);
    if (context === undefined)
      throw Error("useCommentScope must be used within a CommentsProvider");
    return context;
  };
  BASE64_EXPANSION_RATIO = 4 / 3;
  fileDataUrlCache = new WeakMap();
  readFileAsDataUrl = (file) => {
    var cachedPromise = fileDataUrlCache.get(file);
    if (cachedPromise) return cachedPromise;
    var hasFailed = false,
      promise = new Promise((resolve, reject) => {
        var fileReader = new FileReader(),
          onerror = () => {
            if (!hasFailed) {
              hasFailed = true;
              if (fileDataUrlCache.has(file) && fileDataUrlCache.get(file) === promise) {
                fileDataUrlCache.delete(file);
              }
              reject(fileReader.error ?? Error("Failed to read file data URL"));
            }
          };
        fileReader.onloadend = () => {
          if (typeof fileReader.result === "string") {
            resolve(fileReader.result);
          } else {
            onerror();
          }
        };
        fileReader.onerror = onerror;
        fileReader.onabort = onerror;
        fileReader.readAsDataURL(file);
      });
    if (!hasFailed) {
      fileDataUrlCache.set(file, promise);
    }
    return promise;
  };
  resizeAndCompressImage = (src, mimeType, maxBytes, maxDimension) =>
    new Promise((resolve, reject) => {
      var image = new Image(),
        element = document.createElement("canvas"),
        context = element.getContext("2d");
      image.onload = () => {
        var width = image.width,
          height = image.height;
        if (width > height && width > maxDimension) {
          height = (height * maxDimension) / width;
          width = maxDimension;
        } else {
          if (height > maxDimension) {
            width = (width * maxDimension) / height;
            height = maxDimension;
          }
        }
        element.width = width;
        element.height = height;
        context?.drawImage(image, 0, 0, width, height);
        if (mimeType === "image/svg+xml")
          resolve({
            dataUrl: element.toDataURL("image/png"),
            mimeType: "image/png",
          });
        else {
          width = (canvas, byteLimit) => {
            for (
              var minQuality = 0.01, maxQuality = 1, quality, bestDataUrl = "";
              maxQuality - minQuality > 0.02;
            ) {
              quality = (minQuality + maxQuality) / 2;
              dataUrl = canvas.toDataURL("image/jpeg", quality);
              if (dataUrl.length <= byteLimit * BASE64_EXPANSION_RATIO) {
                bestDataUrl = dataUrl;
                minQuality = quality;
              } else maxQuality = quality;
            }
            return bestDataUrl || canvas.toDataURL("image/jpeg", minQuality);
          };
          var dataUrl = element.toDataURL(mimeType);
          height = /^data:([^;,]+)/.exec(dataUrl)?.[1] ?? mimeType;
          if (dataUrl.length > maxBytes * BASE64_EXPANSION_RATIO) {
            dataUrl = width(element, maxBytes);
            height = "image/jpeg";
          }
          resolve({
            dataUrl: dataUrl,
            mimeType: height,
          });
        }
      };
      image.onerror = reject;
      image.src = src;
    });
  compressImageDataUrl = async (src, mimeType, maxBytes, maxDimension) => {
    let compressed = await resizeAndCompressImage(src, mimeType, maxBytes, maxDimension);
    if (compressed.dataUrl.length > maxBytes * BASE64_EXPANSION_RATIO)
      throw Error(`Failed to compress image to fit within ${(maxBytes / 1e6).toFixed(1)}MB`);
    return compressed;
  };
  compressImageToInlineData = async (src, inputMimeType, maxBytes, maxDimension) => {
    let { dataUrl: dataUrl, mimeType: mimeType } = await compressImageDataUrl(
      src,
      inputMimeType,
      maxBytes,
      maxDimension
    );
    return {
      inlineData: Uint8Array.from(atob(dataUrl.split(",")[1]), (char) => char.charCodeAt(0)),
      mimeType: mimeType,
    };
  };
  compressImageFile = async (file, maxBytes, maxDimension) => {
    let fileAsDataUrl = await readFileAsDataUrl(file);
    return compressImageToInlineData(fileAsDataUrl, file.type, maxBytes, maxDimension);
  };
  EMPTY_COMMENT_ANCHORS = [];
  webviewSelectionTokens = new WeakMap();
  webviewHighlightNames = new WeakMap();
  weakSet7 = new WeakSet();
  weakSet8 = new WeakSet();
  isFiniteNumber = (value) => typeof value === "number" && Number.isFinite(value);
  toPositiveFiniteOrZero = (value) => (isFiniteNumber(value) && value > 0 ? value : 0);
  EMPTY_DRAFTS_MAP = {};
  useOnCommentScopeChange = (callback) => {
    var current = React.useContext(CommentsContext),
      ref = React.useRef(current),
      latestRef4 = useLatestRef4(callback);
    React.useLayoutEffect(() => {
      if (ref.current !== current) {
        ref.current = current;
        latestRef4.current();
      }
    }, [current, latestRef4]);
  };
  useCommentDraft = (draft, setDraft) => {
    var scope = useCommentScope(),
      key = buildUriWithGroupKey(draft, setDraft);
    draft = useSelector((state) => state.comments.drafts[scope]?.[key]);
    var dispatch = useDispatch();
    setDraft = React.useCallback(
      (draft) => {
        if (key) {
          dispatch(
            draft
              ? setDraftComment({
                  scope: scope,
                  key: key,
                  draft: draft,
                })
              : clearDraftComment({
                  scope: scope,
                  key: key,
                })
          );
        }
      },
      [dispatch, scope, key]
    );
    return {
      draft: draft,
      setDraft: setDraft,
    };
  };
  useDraftCommentState = (options) => {
    var surface = options.surface,
      fileUri = options.fileUri,
      groupKey = options.groupKey,
      lineNumber = options.lineNumber,
      side = options.side,
      selectionContext = options.selectionContext;
    options = options.initialComment;
    var { draft: draft, setDraft: setDraft } = useCommentDraft(fileUri, groupKey),
      buildDraft = React.useCallback(
        (text) => {
          var side2 = surface ?? draft?.surface ?? "file",
            groupKey2 = lineNumber ?? selectionContext?.endLine ?? draft?.lineNumber;
          if (groupKey2 === undefined && !selectionContext && !draft?.selectionContext)
            throw Error(
              `DraftCommentEditor: A line number or selection context is required to save a draft (file: ${fileUri}).`
            );
          text = {
            lineNumber: groupKey2 ?? 1,
            selectionContext: selectionContext ?? draft?.selectionContext,
            text: text,
          };
          switch (side2) {
            case "review_diff":
              side2 = side ?? draft?.side;
              groupKey2 = groupKey ?? draft?.groupKey;
              if (!side2 || !groupKey2)
                throw Error(
                  `DraftCommentEditor: 'side' and 'groupKey' are required for REVIEW_CHANGES_DIFF (file: ${fileUri}).`
                );
              return {
                ...text,
                surface: "review_diff",
                side: side2,
                groupKey: groupKey2,
              };
            case "single_diff":
              return {
                ...text,
                surface: "single_diff",
                side: side ?? draft?.side,
              };
            default:
              return {
                ...text,
                surface: side2,
              };
          }
        },
        [surface, lineNumber, side, groupKey, selectionContext, draft, fileUri]
      ),
      saveDraftComment = React.useCallback(
        (text) => {
          if (buildUriWithGroupKey(fileUri, groupKey)) {
            if (text.trim()) {
              setDraft(buildDraft(text));
            } else {
              setDraft(undefined);
            }
          }
        },
        [fileUri, groupKey, setDraft, buildDraft]
      ),
      clearDraftComment = React.useCallback(() => {
        setDraft(undefined);
      }, [setDraft]);
    return {
      initialText: draft?.text ?? options,
      saveDraftComment: saveDraftComment,
      clearDraftComment: clearDraftComment,
    };
  };
  useDraftSelectionContext = (selectionContext, surface) => {
    var { draft: draft } = useCommentDraft(selectionContext);
    selectionContext = React.useMemo(
      () =>
        !draft ||
        (surface && draft.surface !== surface) ||
        (!draft.selectionContext && typeof draft.lineNumber !== "number")
          ? null
          : (draft.selectionContext ?? {
              startLine: draft.lineNumber,
              endLine: draft.lineNumber,
              beforeText: "",
              afterText: "",
              textSelection: "",
            }),
      [draft, surface]
    );
    return {
      draftState: draft,
      selectionContext: selectionContext,
    };
  };
  useActiveDraftSelection = (fileUri, surface = "file") => {
    var { selectionContext: selectionContext } = useDraftSelectionContext(fileUri, surface);
    return {
      activeDraftSelection: React.useMemo(
        () => (selectionContext ? createEmptyDraftSelection(selectionContext) : null),
        [selectionContext]
      ),
    };
  };
  useResolvedDraftSelection = (fileUri, containerRef, surface = "file") => {
    var { selectionContext: selectionContext } = useDraftSelectionContext(fileUri, surface),
      [layoutVersion, setLayoutVersion] = React.useState(0),
      [isLayoutUpdating, setIsLayoutUpdating] = React.useState(false);
    React.useEffect(() => {
      var container = containerRef.current;
      if (container) {
        var timeoutId,
          scheduleLayoutUpdate = () => {
            setIsLayoutUpdating(true);
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => {
              setIsLayoutUpdating(false);
              setLayoutVersion((prev) => prev + 1);
            }, 50);
          },
          resizeObserver = new ResizeObserver(scheduleLayoutUpdate);
        resizeObserver.observe(container);
        var mutationObserver = new MutationObserver(scheduleLayoutUpdate);
        mutationObserver.observe(container, {
          childList: true,
          subtree: true,
          characterData: true,
        });
        return () => {
          clearTimeout(timeoutId);
          resizeObserver.disconnect();
          mutationObserver.disconnect();
        };
      }
    }, [containerRef]);
    return {
      activeDraftSelection: React.useMemo(() => {
        var current = containerRef.current;
        if (!selectionContext || isLayoutUpdating || !current) return null;
        var m = collectElementTextNodes({
            current: current,
          }),
          n = m.fullText;
        m = m.textNodes;
        var p = selectionContext.textSelection;
        n = p ? findTextAnchorOffset(p, n, selectionContext) : null;
        if (n !== null) {
          var overlayRects = createRangeFromTextOffsets(m, n, n + p.length);
          overlayRects = getRangeOverlayRects(overlayRects, current);
        } else {
          m = selectionContext.startLine;
          p = selectionContext.endLine;
          n = [];
          for (var localRect of Array.from(current.querySelectorAll("[data-line-start]"))) {
            let lineStart = parseInt(localRect.getAttribute("data-line-start") || "0", 10),
              lineEnd = parseInt(localRect.getAttribute("data-line-end") || "0", 10);
            if (lineStart <= p && lineEnd >= m) {
              n.push(localRect);
            }
          }
          if (n.length === 0) overlayRects = [];
          else {
            localRect = [];
            m = current.getBoundingClientRect();
            for (overlayRects of n) {
              n = overlayRects.getBoundingClientRect();
              localRect.push(
                new DOMRect(
                  n.left - m.left + current.scrollLeft,
                  n.top - m.top + current.scrollTop,
                  n.width,
                  n.height
                )
              );
            }
            overlayRects = localRect;
          }
        }
        return (localRect = overlayRects[overlayRects.length - 1])
          ? {
              element: current,
              globalRect: new DOMRect(),
              localRect: localRect,
              viewportRect: new DOMRect(),
              overlayRects: overlayRects,
              context: selectionContext,
            }
          : null;
      }, [selectionContext, containerRef, isLayoutUpdating, layoutVersion]),
      draftAnchor: selectionContext,
    };
  };
  createEmptyDraftSelection = (context) => ({
    element: document.createElement("div"),
    globalRect: new DOMRect(),
    localRect: new DOMRect(),
    viewportRect: new DOMRect(),
    overlayRects: [],
    context: context,
  });
  useRestoredDiffDrafts = (fileEntries) => {
    var commentScope = useCommentScope(),
      selector = useSelector((state) => state.comments.drafts[commentScope] ?? EMPTY_DRAFTS_MAP);
    return React.useMemo(() => {
      var restoredDiffBoxes = {},
        restoredSelection = null;
      for (let { fileUri: fileUri, groupKey = "" } of fileEntries) {
        let draft = selector[buildUriWithGroupKey(fileUri, groupKey)];
        if (draft && typeof draft.lineNumber === "number" && draft.side) {
          restoredDiffBoxes[makeDiffBoxKey(groupKey, fileUri)] = [
            {
              lineNumber: draft.lineNumber,
              side: draft.side,
            },
          ];
          if (draft.selectionContext) {
            restoredSelection = createEmptyDraftSelection(draft.selectionContext);
          }
          break;
        }
      }
      return {
        restoredDiffBoxes: restoredDiffBoxes,
        restoredSelection: restoredSelection,
      };
    }, [fileEntries, selector]);
  };
  CODE_FENCE_BLOCK_REGEX = /```[\s\S]*?(?:```|$)/g;
  BCP47_LANGUAGE_TAG_REGEX = /^[A-Za-z]{2,3}(?:-[A-Za-z0-9]{1,8})*$/;
  AudioTailBuffer = class {
    constructor() {
      this.kept = [];
      this.bytes = 0;
    }
    get frames() {
      return this.kept;
    }
    get byteLength() {
      return this.bytes;
    }
    append(seq, pcm) {
      this.kept.push({
        seq: seq,
        pcm: pcm,
      });
      for (this.bytes += pcm.byteLength; this.bytes > 15728640 && this.kept.length > 1;)
        dropOldestPcmFrames(this, 1);
    }
    trimAfterPauseFinal(maxSeq = Infinity) {
      var endIndex = this.kept.findIndex((item) => item.seq > maxSeq);
      if (endIndex < 0) {
        endIndex = this.kept.length;
      }
      var c = 0;
      for (var d = 0; d < endIndex; d++) c += this.kept[d].pcm.byteLength;
      for (var frameIndex = 0; c > 48e3 && frameIndex < endIndex;) {
        c -= this.kept[frameIndex].pcm.byteLength;
        frameIndex++;
      }
      c = frameIndex;
      for (d = Infinity; frameIndex < endIndex; frameIndex++) {
        let pcmRms = computePcmRms(this.kept[frameIndex].pcm);
        if (pcmRms < d) {
          d = pcmRms;
          c = frameIndex;
        }
      }
      dropOldestPcmFrames(this, c);
    }
    trimThroughSeq(seq) {
      for (var dropCount = 0; dropCount < this.kept.length && this.kept[dropCount].seq <= seq;)
        dropCount++;
      dropOldestPcmFrames(this, dropCount);
    }
    hasSpeech(afterSeq = -1) {
      return this.kept.some((item) => item.seq > afterSeq && computePcmRms(item.pcm) >= 0.008);
    }
  };
  CJK_SCRIPT_REGEX = RegExp(
    "[\\p{Script=Han}\\p{Script=Hiragana}\\p{Script=Katakana}\\p{Script=Bopomofo}]",
    "u"
  );
  LEADING_PUNCTUATION_REGEX = /^[.,!?;:)\]\u3001\u3002\uff01\uff09\uff0c\uff1a\uff1b\uff1f]/u;
  sanitizeAsrTranscript = (function (pattern) {
    pattern = `(?<!${"(?![\\p{Script=Han}\\p{Script=Hiragana}\\p{Script=Katakana}\\p{Script=Bopomofo}])[\\p{L}\\p{N}_]"})(?:${pattern})(?!${"(?![\\p{Script=Han}\\p{Script=Hiragana}\\p{Script=Katakana}\\p{Script=Bopomofo}])[\\p{L}\\p{N}_]"})`;
    var regExp = new RegExp(`[ \\t]*${pattern}(?:[ \\t]*${pattern})*[ \\t]*`, "giu");
    return (transcript) =>
      transcript.replace(regExp, (match, offset) => {
        var before = transcript.slice(0, offset);
        match = transcript.slice(offset + match.length);
        return LEADING_PUNCTUATION_REGEX.test(match) ? "" : spaceBetweenText(before, match);
      });
  })("nigg(?:a|as|az|er|ers|ah|ahs|uh|uhs)");
  useHasMicrophone = () => {
    var [hasMicrophone, setHasMicrophone] = React.useState(true),
      enableMicrophone = useFeatureManager().get("inputComponent")?.enableMicrophone ?? true;
    React.useEffect(() => {
      if (enableMicrophone) {
        var checkMicrophone = async () => {
          try {
            if (navigator.mediaDevices?.enumerateDevices) {
              var hasAudioInput = (await navigator.mediaDevices.enumerateDevices()).some(
                (item) => item.kind === "audioinput"
              );
              setHasMicrophone(hasAudioInput);
            } else setHasMicrophone(false);
          } catch (error) {
            undefined;
            console.error("Error checking microphone availability:", error);
          }
        };
        checkMicrophone();
        navigator.mediaDevices?.addEventListener?.("devicechange", checkMicrophone);
        return () => {
          navigator.mediaDevices?.removeEventListener?.("devicechange", checkMicrophone);
        };
      }
      setHasMicrophone(false);
    }, [enableMicrophone]);
    return hasMicrophone;
  };
  useLegacyVoiceDictation = (
    {
      editorRef: editorRef,
      cascadeId: cascadeId,
      logEvent: logEvent,
      continuous = false,
      onFinalTranscript: onFinalTranscript,
      onTranscriptChange: onTranscriptChange,
      onStreamingStopped: onStreamingStopped,
      onError: onError,
    },
    enabled
  ) => {
    var {
        streamAudioTranscription: streamAudioTranscription,
        sendAudioChunk: sendAudioChunk,
        endAudioSession: endAudioSession,
      } = useAgentServiceContext(),
      audioService = React.useMemo(
        () =>
          streamAudioTranscription && sendAudioChunk && endAudioSession
            ? {
                streamAudioTranscription: streamAudioTranscription,
                sendAudioChunk: sendAudioChunk,
                endAudioSession: endAudioSession,
              }
            : undefined,
        [streamAudioTranscription, sendAudioChunk, endAudioSession]
      ),
      [isStreaming, setIsStreaming] = React.useState(false),
      [current, setCurrent] = React.useState(false),
      [transcription, setTranscription] = React.useState({
        text: "",
        isFinal: false,
      }),
      [error, setError] = React.useState(null),
      hasMicrophone = useHasMicrophone(),
      streamingAudioFeature = useFeatureManager().get("streamingAudioFeature"),
      observableState = useObservableState(streamingAudioFeature?.enabled) ?? false,
      context = React.useContext(SettingsContext),
      prefValue = usePrefValue("voiceInputDeviceId"),
      ref = React.useRef(""),
      ref2 = React.useRef(null),
      ref3 = React.useRef(null),
      ref4 = React.useRef(null),
      ref5 = React.useRef(null),
      ref6 = React.useRef(0),
      ref7 = React.useRef(false),
      ref8 = React.useRef(null),
      { waitForNextTrue: waitForNextTrue, flush: flush } = useWaitForTrue(!current),
      ref9 = React.useRef(false),
      [isSubmittingAudio, setIsSubmittingAudio] = React.useState(false),
      isSubmittingAudioRef = React.useRef(false),
      onFinalTranscriptRef = React.useRef(onFinalTranscript);
    React.useEffect(() => {
      onFinalTranscriptRef.current = onFinalTranscript;
    }, [onFinalTranscript]);
    var onTranscriptChangeRef = React.useRef(onTranscriptChange);
    React.useEffect(() => {
      onTranscriptChangeRef.current = onTranscriptChange;
    }, [onTranscriptChange]);
    var onStreamingStoppedRef = React.useRef(onStreamingStopped);
    React.useEffect(() => {
      onStreamingStoppedRef.current = onStreamingStopped;
    }, [onStreamingStopped]);
    var onErrorRef = React.useRef(onError);
    React.useEffect(() => {
      onErrorRef.current = onError;
    }, [onError]);
    var wasStreamingRef = React.useRef(false),
      markStreamingStarted = React.useCallback(() => {
        wasStreamingRef.current = true;
        setIsStreaming(true);
      }, []),
      markStreamingStopped = React.useCallback(() => {
        setIsStreaming(false);
        if (wasStreamingRef.current) {
          wasStreamingRef.current = false;
          onStreamingStoppedRef.current?.();
        }
      }, []),
      reportError = React.useCallback((errorMessage) => {
        setError(errorMessage);
        onErrorRef.current?.(errorMessage);
      }, []);
    React.useEffect(() => {
      ref3.current?.setDevice(prefValue).catch(() => {});
    }, [prefValue]);
    var resetSession = React.useCallback(() => {
        if (ref3.current) {
          let micCapture = ref3.current;
          ref3.current = null;
          micCapture.stop();
        }
        if (ref4.current) {
          ref4.current.abort();
          ref4.current = null;
        }
        if (ref8.current !== null) {
          window.clearTimeout(ref8.current);
          ref8.current = null;
        }
        flush();
        ref5.current = null;
        ref6.current = 0;
        ref.current = "";
        ref2.current = null;
        ref7.current = false;
        setCurrent(false);
        markStreamingStopped();
        setTranscription({
          text: "",
          isFinal: false,
        });
      }, [flush, markStreamingStopped]),
      startStreaming = React.useCallback(async () => {
        if (!audioService) reportError("Audio streaming transcription not available");
        else if (!ref9.current && !isSubmittingAudioRef.current) {
          ref9.current = true;
          var current = new AbortController();
          try {
            resetSession();
            setError(null);
            setTranscription({
              text: "",
              isFinal: false,
            });
            ref7.current = false;
            ref4.current = current;
            if (!streamingAudioFeature?.createAudioContext)
              throw Error("Streaming audio feature is not available");
            let deviceId = context?.getState().getPrefValue("voiceInputDeviceId");
            ref6.current = 0;
            let bufferedChunks = [];
            ref3.current = await startMicAudioCapture(
              (data) => {
                data = new Uint8Array(data);
                var sequenceNumber = ref6.current++,
                  sessionId = ref5.current;
                if (sessionId && audioService) {
                  audioService
                    .sendAudioChunk(
                      create(SendAudioChunkRequestSchema, {
                        sessionId: sessionId,
                        data: data,
                        sequenceNumber: sequenceNumber,
                      })
                    )
                    .catch((error) => {
                      console.error(
                        `[AudioStreaming] Error sending chunk #${sequenceNumber}:`,
                        error
                      );
                    });
                } else {
                  bufferedChunks.push({
                    data: data,
                    seq: sequenceNumber,
                  });
                }
              },
              {
                deviceId: deviceId,
                createAudioContext: streamingAudioFeature.createAudioContext,
                signal: current.signal,
              }
            );
            let prefValue = context?.getState().getPrefValue("voiceInputDeviceId");
            if (!(current.signal.aborted || prefValue === deviceId)) {
              ref3.current.setDevice(prefValue).catch(() => {});
            }
            setCurrent(true);
            markStreamingStarted();
            let startTime = Date.now();
            logEvent?.({
              type: "audio_transcription_started",
              continuous: continuous,
            });
            let preCursorText = "",
              postCursorText = "";
            editorRef?.current?.getEditorState().read(() => {
              var selection = $getSelection();
              if ($isRangeSelection(selection) && selection.isCollapsed()) {
                selection = selection.anchor;
                let pointNode = getPointNode(selection),
                  offset = selection.offset;
                selection = $getRoot();
                let passedCursor = false,
                  collectText = (db) => {
                    if (db.getKey() === pointNode.getKey()) {
                      db = db.getTextContent();
                      preCursorText += db.slice(0, offset);
                      postCursorText += db.slice(offset);
                      passedCursor = true;
                    } else if ($isElementNode(db))
                      for (let child of db.getChildren()) collectText(child);
                    else {
                      db = db.getTextContent();
                      if (passedCursor) postCursorText += db;
                      else preCursorText += db;
                    }
                  };
                collectText(selection);
              } else preCursorText = $getRoot().getTextContent();
            });
            let responseStream = audioService.streamAudioTranscription(
                create(StartAudioTranscriptionRequestSchema, {
                  mimeType: "audio/pcm;rate=16000",
                  preCursorText: preCursorText,
                  postCursorText: postCursorText,
                  cascadeId: cascadeId ?? "",
                  continuous: continuous,
                }),
                {
                  signal: current.signal,
                }
              ),
              promise = new Promise((resolve, reject) => {
                (async () => {
                  try {
                    for await (let streamResponse of responseStream) {
                      let db = streamResponse.message;
                      if (db.case === "ready") resolve(db.value.sessionId);
                      else if (db.case === "transcription") {
                        if (db.value.isFinal) {
                          if (ref8.current !== null) {
                            window.clearTimeout(ref8.current);
                            ref8.current = null;
                          }
                          let text = db.value.text;
                          if (text && onFinalTranscriptRef.current) {
                            onFinalTranscriptRef.current(text);
                          }
                          if (continuous) {
                            ref.current = "";
                            setTranscription({
                              text: "",
                              isFinal: false,
                            });
                          } else {
                            let current = db.value.text;
                            if (!current.endsWith(" ")) {
                              current += " ";
                            }
                            ref.current += current;
                            setTranscription({
                              text: ref.current,
                              isFinal: true,
                            });
                            onTranscriptChangeRef.current?.(ref.current, true);
                          }
                        } else {
                          let text = ref.current + db.value.text;
                          setTranscription({
                            text: text,
                            isFinal: false,
                          });
                          onTranscriptChangeRef.current?.(text, false);
                        }
                      } else if (db.case === "complete")
                        logEvent?.({
                          type: "audio_transcription_complete",
                          continuous: continuous,
                          durationMs: Date.now() - startTime,
                          textLength: ref.current.length,
                        });
                      else console.warn("[AudioStreaming] Unknown response case:", db.case);
                    }
                    reject(Error("Stream closed before session was ready"));
                    setCurrent(false);
                    setTranscription((prev) =>
                      !prev.isFinal && prev.text
                        ? {
                            text: prev.text,
                            isFinal: true,
                          }
                        : prev
                    );
                  } catch (error) {
                    let db = error instanceof Error ? error : Error(formatErrorMessage(error));
                    if (
                      !(
                        current.signal.aborted ||
                        (error instanceof Error && error.name === "AbortError")
                      ) &&
                      (console.error("[AudioStreaming] Stream error:", error),
                      reportError(formatErrorMessage(error)),
                      setCurrent(false),
                      setTranscription((prev) => ({
                        text: prev.text,
                        isFinal: true,
                      })),
                      logEvent?.({
                        type: "audio_transcription_error",
                        continuous: continuous,
                        durationMs: Date.now() - startTime,
                      }),
                      ref4.current === current)
                    ) {
                      if (ref3.current) {
                        let micCapture = ref3.current;
                        ref3.current = null;
                        micCapture.stop();
                      }
                      ref5.current = null;
                      markStreamingStopped();
                    }
                    reject(db);
                  }
                })();
              }),
              sessionId = await promise;
            if (current.signal.aborted) setCurrent(false);
            else {
              ref5.current = sessionId;
              logEvent?.({
                type: "audio_transcription_setup_complete",
                continuous: continuous,
              });
              if (audioService) {
                for (let chunk of bufferedChunks)
                  audioService
                    .sendAudioChunk(
                      create(SendAudioChunkRequestSchema, {
                        sessionId: sessionId,
                        data: chunk.data,
                        sequenceNumber: chunk.seq,
                      })
                    )
                    .catch((error) => {
                      console.error(
                        `[AudioStreaming] Error sending buffered chunk #${chunk.seq}:`,
                        error
                      );
                    });
                bufferedChunks.length = 0;
              }
            }
          } catch (error) {
            undefined;
            if (!current.signal.aborted) {
              console.error("[AudioStreaming] Failed to start:", error);
              reportError(formatErrorMessage(error));
            }
            setCurrent(false);
            resetSession();
          } finally {
            ref9.current = false;
          }
        }
      }, [
        audioService,
        resetSession,
        streamingAudioFeature,
        cascadeId,
        editorRef,
        logEvent,
        continuous,
        markStreamingStarted,
        markStreamingStopped,
        reportError,
        context,
      ]),
      stopStreaming = React.useCallback(() => {
        var sessionId = ref5.current;
        if (sessionId && audioService) {
          Promise.resolve(
            ref3.current?.stop({
              flush: true,
            })
          ).finally(() => {
            if (ref5.current === sessionId) {
              var chunkCount = ref6.current;
              audioService
                .endAudioSession(
                  create(EndAudioSessionRequestSchema, {
                    sessionId: sessionId,
                    lastSequenceNumber: chunkCount > 0 ? chunkCount - 1 : undefined,
                  })
                )
                .then(() => {})
                .catch((error) => {
                  console.error("[AudioStreaming] Error ending session:", error);
                  reportError(formatErrorMessage(error));
                });
            }
          });
          if (ref8.current !== null) {
            window.clearTimeout(ref8.current);
          }
          ref8.current = window.setTimeout(() => {
            ref8.current = null;
            if (ref3.current) {
              let micCapture = ref3.current;
              ref3.current = null;
              micCapture.stop();
            }
            if (ref4.current) {
              ref4.current.abort();
              ref4.current = null;
            }
            ref5.current = null;
            setCurrent(false);
            setTranscription((prev) =>
              prev.text && !prev.isFinal
                ? {
                    text: prev.text,
                    isFinal: true,
                  }
                : prev
            );
          }, 3e3);
          markStreamingStopped();
        } else {
          resetSession();
        }
      }, [audioService, resetSession, markStreamingStopped, reportError]),
      stopAndFinalize = React.useCallback(async () => {
        if (isSubmittingAudioRef.current) await waitForNextTrue();
        else {
          if (isStreaming) {
            stopStreaming();
          }
          isSubmittingAudioRef.current = true;
          setIsSubmittingAudio(true);
          try {
            await waitForNextTrue();
          } finally {
            undefined;
            isSubmittingAudioRef.current = false;
            setIsSubmittingAudio(false);
          }
        }
      }, [isStreaming, stopStreaming, waitForNextTrue]),
      cancelStreaming = React.useCallback(() => {
        resetSession();
        setTranscription({
          text: "",
          isFinal: false,
        });
      }, [resetSession]);
    React.useEffect(
      () => () => {
        resetSession();
      },
      [resetSession]
    );
    var stopStreamingRef = React.useRef(stopStreaming);
    React.useEffect(() => {
      stopStreamingRef.current = stopStreaming;
    }, [stopStreaming]);
    React.useEffect(() => {
      var timeoutId = null;
      if (isStreaming) {
        timeoutId = window.setTimeout(
          () => {
            stopStreamingRef.current();
          },
          continuous ? 18e5 : 21e4
        );
      }
      return () => {
        if (timeoutId) {
          window.clearTimeout(timeoutId);
        }
      };
    }, [isStreaming, continuous]);
    React.useEffect(() => {
      if (enabled && audioService && editorRef?.current) {
        if (!ref7.current) {
          editorRef.current.update(() => {
            var existingNode = null;
            if (ref2.current) {
              existingNode = $getNodeByKey(ref2.current);
            }
            if (!transcription.text) {
              if (existingNode) {
                existingNode.remove();
                ref2.current = null;
              }
            } else if (current || transcription.isFinal) {
              if (transcription.isFinal) {
                if (existingNode && $isTextNode(existingNode))
                  existingNode.setTextContent(transcription.text);
                else {
                  var newNode = $createTextNode(transcription.text);
                  newNode.setMode("normal");
                  if (existingNode) {
                    existingNode.replace(newNode);
                  } else {
                    $insertNodes([newNode]);
                  }
                  ref2.current = newNode.getKey();
                }
                ref7.current = true;
              } else if (existingNode && $isGhostTextNode(existingNode)) {
                newNode = transcription.text;
                existingNode.getWritable().__text = newNode;
              } else {
                newNode = new GhostTextNode(transcription.text);
                if (existingNode) existingNode.replace(newNode);
                else $insertNodes([newNode]);
                ref2.current = newNode.getKey();
              }
              if (transcription.isFinal) {
                newNode = transcription.text.length;
                if (
                  (existingNode = existingNode || $getNodeByKey(ref2.current)) &&
                  $isTextNode(existingNode)
                ) {
                  existingNode.select(newNode, newNode);
                }
              }
            }
          });
        }
      }
    }, [enabled, transcription, audioService, editorRef, current]);
    React.useEffect(() => {
      var editor = editorRef?.current;
      if (editor && !transcription.isFinal && current) {
        var touchesGhostNode = (selection, isBackward) => {
            if (!selection) return false;
            if ($isNodeSelection(selection))
              return selection.getNodes().some((item) => item.getKey() === ref2.current);
            if ($isRangeSelection(selection)) {
              if (selection.getNodes().some((item) => item.getKey() === ref2.current)) return true;
              if (selection.isCollapsed()) {
                var anchor = selection.anchor;
                selection = getPointNode(anchor);
                anchor = anchor.offset;
                if (selection.getKey() === ref2.current) return true;
                if (isBackward && anchor === 0)
                  return selection.getPreviousSibling()?.getKey() === ref2.current;
                if (!isBackward && anchor === selection.getTextContentSize())
                  return selection.getNextSibling()?.getKey() === ref2.current;
              }
            }
            return false;
          },
          unregisterBackspace = editor.registerCommand(
            KEY_BACKSPACE_COMMAND,
            (event) => {
              var selection = $getSelection();
              return touchesGhostNode(selection, true) ? (event.preventDefault(), true) : false;
            },
            4
          ),
          unregisterDelete = editor.registerCommand(
            KEY_DELETE_COMMAND,
            (event) => {
              var selection = $getSelection();
              return touchesGhostNode(selection, false) ? (event.preventDefault(), true) : false;
            },
            4
          );
        return () => {
          unregisterBackspace();
          unregisterDelete();
        };
      }
    }, [editorRef, transcription.isFinal, current]);
    var currentRef = React.useRef(false);
    React.useEffect(() => {
      var prevCurrent = currentRef.current;
      currentRef.current = current;
      if (
        enabled &&
        prevCurrent &&
        !current &&
        editorRef?.current &&
        ((prevCurrent = editorRef.current),
        prevCurrent.dispatchCommand(CLEAR_HISTORY_COMMAND, undefined),
        ref2.current)
      ) {
        let nodeKey = ref2.current;
        prevCurrent.update(() => {
          var node = $getNodeByKey(nodeKey);
          if (node && $isTextNode(node)) {
            node.setMode("normal");
            node.setStyle("");
          }
        });
      }
    }, [enabled, current, editorRef]);
    var isFinalizing = !isStreaming && current && !transcription.isFinal;
    return {
      startStreaming: startStreaming,
      stopStreaming: stopStreaming,
      stopAndFinalize: stopAndFinalize,
      cancelStreaming: cancelStreaming,
      isStreaming: isStreaming,
      audioPhase: isSubmittingAudio
        ? "submitting"
        : isFinalizing
          ? "finalizing"
          : isStreaming
            ? "recording"
            : "idle",
      error: error,
      hasMicrophone: hasMicrophone,
      isAudioStreamingAvailable: !!audioService && observableState,
      transcription: transcription,
    };
  };
  useReworkedVoiceDictation = (
    {
      editorRef: editorRef,
      cascadeId: cascadeId,
      logEvent: logEvent,
      continuous = false,
      onFinalTranscript: onFinalTranscript,
      onTranscriptChange: onTranscriptChange,
      onStreamingStopped: onStreamingStopped,
      onError: onError,
      getAsrDialogueSteps: getAsrDialogueSteps,
      onAudioFallbackAttachment: onAudioFallbackAttachment,
      onClipChunk: onClipChunk,
      onClipDiscarded: onClipDiscarded,
      onDictationLease: onDictationLease,
      supportsAudioFallback: supportsAudioFallback,
      onAudioFallbackUnsupported: onAudioFallbackUnsupported,
    },
    enabled
  ) => {
    var transport = useAudioTranscriptionTransport(),
      hasMicrophone = useHasMicrophone(),
      streamingAudioFeature = useFeatureManager().get("streamingAudioFeature"),
      observableState = useObservableState(streamingAudioFeature?.enabled) ?? false,
      context = React.useContext(SettingsContext),
      prefValue = usePrefValue("voiceInputDeviceId"),
      ref = React.useRef(() => {}),
      onReworkStreamEnded = React.useCallback((reason = "stream-ended") => {
        ref.current(reason);
      }, []);
    editorRef = useAudioTranscriptionSession({
      editorRef: editorRef,
      cascadeId: cascadeId,
      logEvent: logEvent,
      continuous: continuous,
      enabled: enabled && !!transport,
      reworkEnabled: true,
      transport: transport,
      onFinalTranscript: onFinalTranscript,
      onTranscriptChange: onTranscriptChange,
      onStreamingStopped: onStreamingStopped,
      onError: onError,
      getAsrDialogueSteps: getAsrDialogueSteps,
      onReworkStreamEnded: onReworkStreamEnded,
    });
    cascadeId = editorRef.isStreaming;
    var isStreamingRef = editorRef.isStreamingRef,
      isSubmittingAudioRef = editorRef.isSubmittingAudioRef,
      sessionActiveRef = editorRef.sessionActiveRef,
      latestTranscriptRef = editorRef.latestTranscriptRef,
      committedLengthRef = editorRef.committedLengthRef,
      onTranscriptChangeCallbackRef = editorRef.onTranscriptChangeCallbackRef;
    logEvent = editorRef.catchUpAttempt;
    var setCatchUpAttempt = editorRef.setCatchUpAttempt,
      catchUpActiveRef = editorRef.catchUpActiveRef,
      startCatchUpRef = editorRef.startCatchUpRef,
      commitTranscriptSyncRef = editorRef.commitTranscriptSyncRef,
      setSessionActive = editorRef.setSessionActive,
      setTranscription = editorRef.setTranscription,
      markStreamingStopped = editorRef.markStreamingStopped,
      reportError = editorRef.reportError,
      resetSession = editorRef.resetSession,
      accumulatedFinalTextRef = editorRef.accumulatedFinalTextRef,
      clearFinalizeFallback = editorRef.clearFinalizeFallback,
      flushSessionWaiters = editorRef.flushSessionWaiters,
      stopAndFinalizeWith = editorRef.stopAndFinalizeWith,
      releaseTransportStream = editorRef.releaseTransportStream,
      beginTransportAttempt = editorRef.beginTransportAttempt,
      startReworkedTransport = editorRef.startReworkedTransport,
      queuedEventsRef = editorRef.queuedEventsRef,
      flushQueuedEvents = editorRef.flushQueuedEvents,
      tailRef = editorRef.tailRef,
      lastFinalSeqRef = editorRef.lastFinalSeqRef,
      transportFailedRef = editorRef.transportFailedRef,
      sendPcmChunk = editorRef.sendPcmChunk,
      hasActiveTransportSession = editorRef.hasActiveTransportSession,
      finishTransportAfterFlush = editorRef.finishTransportAfterFlush,
      commitTranscriptSync = editorRef.commitTranscriptSync,
      ref2 = React.useRef(null),
      ref3 = React.useRef(null),
      ref4 = React.useRef(null),
      ref5 = React.useRef(0),
      ref6 = React.useRef(null),
      ref7 = React.useRef(null),
      ref8 = React.useRef(null),
      ref9 = React.useRef(false),
      onAudioFallbackAttachmentRef = React.useRef(onAudioFallbackAttachment),
      onClipChunkRef = React.useRef(onClipChunk),
      onClipDiscardedRef = React.useRef(onClipDiscarded),
      onDictationLeaseRef = React.useRef(onDictationLease),
      supportsAudioFallbackRef = React.useRef(supportsAudioFallback),
      onAudioFallbackUnsupportedRef = React.useRef(onAudioFallbackUnsupported),
      recordingIdRef = React.useRef(null),
      dictationLeaseRef = React.useRef(null),
      finalizeOutcomeRef = React.useRef("cancelled");
    React.useEffect(() => {
      onAudioFallbackAttachmentRef.current = onAudioFallbackAttachment;
      onClipChunkRef.current = onClipChunk;
      onClipDiscardedRef.current = onClipDiscarded;
      onDictationLeaseRef.current = onDictationLease;
      supportsAudioFallbackRef.current = supportsAudioFallback;
      onAudioFallbackUnsupportedRef.current = onAudioFallbackUnsupported;
    }, [
      onAudioFallbackAttachment,
      onClipChunk,
      onClipDiscarded,
      onDictationLease,
      supportsAudioFallback,
      onAudioFallbackUnsupported,
    ]);
    React.useEffect(() => {
      ref2.current?.setDevice(prefValue).catch(() => {});
    }, [prefValue]);
    var cleanupCapture = React.useCallback((options) => {
        if (ref2.current) {
          var micCapture = ref2.current;
          ref2.current = null;
          micCapture.stop();
        }
        ref3.current?.abort();
        ref3.current = null;
        dictationLeaseRef.current?.();
        dictationLeaseRef.current = null;
        micCapture = recordingIdRef.current;
        recordingIdRef.current = null;
        if (options?.discard && micCapture) {
          onClipDiscardedRef.current?.(micCapture);
        }
        ref4.current = null;
        ref7.current = null;
        ref6.current = null;
        ref8.current = null;
      }, []),
      db = React.useCallback(
        (options) => {
          cleanupCapture(options);
          finalizeOutcomeRef.current = "cancelled";
          resetSession();
        },
        [cleanupCapture, resetSession]
      );
    onFinalTranscript = React.useCallback(async () => {
      if (!transport) reportError("Audio streaming transcription not available");
      else if (!ref9.current && !isSubmittingAudioRef.current) {
        ref9.current = true;
        var catchUpActive = catchUpActiveRef.current;
        if (catchUpActive) {
          if (latestTranscriptRef.current.text && !latestTranscriptRef.current.isFinal) {
            latestTranscriptRef.current = {
              text: latestTranscriptRef.current.text,
              isFinal: true,
            };
          }
          commitTranscriptSyncRef.current();
          flushQueuedEvents();
        }
        db({
          discard:
            catchUpActive ||
            !(!recordingIdRef.current || tailRef.current?.hasSpeech(lastFinalSeqRef.current)),
        });
        finalizeOutcomeRef.current = "cancelled";
        beginTransportAttempt({
          keepTail: true,
        });
        var current = new AbortController();
        ref3.current = current;
        var recordingId = continuous
          ? null
          : typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
            ? crypto.randomUUID()
            : `rec-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
        recordingIdRef.current = recordingId;
        dictationLeaseRef.current = recordingId
          ? (onDictationLeaseRef.current?.(recordingId) ?? null)
          : null;
        ref5.current = Date.now();
        ref6.current = null;
        try {
          if (!streamingAudioFeature?.createAudioContext)
            throw Error("Streaming audio feature is not available");
          let deviceId = context?.getState().getPrefValue("voiceInputDeviceId"),
            current2 = await startMicAudioCapture(
              (audioData) => {
                sendPcmChunk(new Uint8Array(audioData));
              },
              {
                deviceId: deviceId,
                createAudioContext: streamingAudioFeature.createAudioContext,
                signal: current.signal,
              }
            );
          if (current.signal.aborted || ref3.current !== current || ref8.current === current)
            current2.stop();
          else {
            ref2.current = current2;
            var stream = current2.stream;
            if (
              !continuous &&
              recordingId &&
              (onAudioFallbackAttachmentRef.current || onClipChunkRef.current) &&
              stream
            ) {
              ref4.current = startOpusMediaRecorder(stream, current.signal, {
                onChunk: (blob, seq, mimeType) => {
                  onClipChunkRef.current?.({
                    recordingId: recordingId,
                    seq: seq,
                    mimeType: mimeType,
                    blob: blob,
                  });
                },
                onUnusable: () => {
                  onClipDiscardedRef.current?.(recordingId);
                },
              });
            }
            var prefValue = context?.getState().getPrefValue("voiceInputDeviceId");
            if (!(current.signal.aborted || prefValue === deviceId)) {
              ref2.current.setDevice(prefValue).catch(() => {});
            }
            startReworkedTransport({
              dictationSignal: current.signal,
              onAbortCapture: () => cleanupCapture(),
            });
          }
        } catch (error) {
          undefined;
          if (!current.signal.aborted) {
            console.error("[AudioStreaming] Failed to start:", error);
            reportError(formatErrorMessage(error));
            setSessionActive(false);
            db({
              discard: true,
            });
          }
        } finally {
          ref9.current = false;
        }
      }
    }, [
      transport,
      reportError,
      isSubmittingAudioRef,
      catchUpActiveRef,
      latestTranscriptRef,
      commitTranscriptSyncRef,
      flushQueuedEvents,
      db,
      tailRef,
      lastFinalSeqRef,
      beginTransportAttempt,
      context,
      streamingAudioFeature,
      continuous,
      sendPcmChunk,
      startReworkedTransport,
      cleanupCapture,
      setSessionActive,
    ]);
    var finalizeSession = React.useCallback(
        async (shouldFlush) => {
          let current = ref3.current;
          if (current && ref8.current !== current) {
            ref8.current = current;
            var transportFailed = transportFailedRef.current;
            clearFinalizeFallback();
            var tail = tailRef.current,
              fallbackMedia = ref2.current;
            ref2.current = null;
            markStreamingStopped();
            var clipPromise = ref7.current ?? ref4.current?.finish() ?? null;
            if (!(fallbackMedia || clipPromise)) {
              current.abort();
            }
            var resolvedClipPromise = clipPromise ?? Promise.resolve(null);
            releaseTransportStream();
            await fallbackMedia?.stop(
              shouldFlush
                ? {
                    flush: true,
                  }
                : undefined
            );
            var supportsFallback = supportsAudioFallbackRef.current?.() ?? true;
            shouldFlush = false;
            fallbackMedia = null;
            if (tail && onAudioFallbackAttachmentRef.current) {
              if (supportsFallback) {
                fallbackMedia = await buildAudioFallbackMedia(
                  resolvedClipPromise,
                  tail,
                  lastFinalSeqRef.current,
                  ref6.current ?? Date.now() - ref5.current,
                  recordingIdRef.current
                );
                shouldFlush = fallbackMedia !== null;
              } else {
                await resolvedClipPromise;
                shouldFlush = tail.hasSpeech(lastFinalSeqRef.current);
              }
            }
            if (ref3.current === current) {
              var recordingId = recordingIdRef.current;
              recordingIdRef.current = null;
              dictationLeaseRef.current?.();
              dictationLeaseRef.current = null;
              current.abort();
              ref3.current = null;
              tailRef.current = null;
              ref4.current = null;
              ref7.current = null;
              ref6.current = null;
              transportFailedRef.current = false;
              catchUpActiveRef.current = false;
              startCatchUpRef.current = () => {};
              setCatchUpAttempt(null);
              if (fallbackMedia) {
                setTranscription({
                  text: accumulatedFinalTextRef.current,
                  isFinal: true,
                });
                finalizeOutcomeRef.current = "clip_attached";
                onAudioFallbackAttachmentRef.current?.(fallbackMedia);
                queuedEventsRef.current.push({
                  type: "audio_transcription_clip",
                  reason: transportFailed ? "transport_lost" : "no_final",
                  durationSeconds: fallbackMedia.durationSeconds,
                });
              } else {
                if (shouldFlush) {
                  setTranscription((prev) =>
                    prev.text && !prev.isFinal
                      ? {
                          text: prev.text,
                          isFinal: true,
                        }
                      : prev
                  );
                  finalizeOutcomeRef.current = "failed_no_audio_fallback";
                  onAudioFallbackUnsupportedRef.current?.();
                } else {
                  if (recordingId) {
                    onClipDiscardedRef.current?.(recordingId);
                  }
                  setTranscription((prev) =>
                    prev.text && !prev.isFinal
                      ? {
                          text: prev.text,
                          isFinal: true,
                        }
                      : prev
                  );
                  finalizeOutcomeRef.current = "transcribed";
                }
              }
              commitTranscriptSync();
              flushQueuedEvents();
              setSessionActive(false);
              flushSessionWaiters();
            }
          }
        },
        [
          clearFinalizeFallback,
          tailRef,
          markStreamingStopped,
          releaseTransportStream,
          lastFinalSeqRef,
          transportFailedRef,
          catchUpActiveRef,
          startCatchUpRef,
          setCatchUpAttempt,
          setTranscription,
          accumulatedFinalTextRef,
          queuedEventsRef,
          commitTranscriptSync,
          flushQueuedEvents,
          setSessionActive,
          flushSessionWaiters,
        ]
      ),
      current = React.useCallback(
        (reason) => {
          if (reason !== "stop" || !catchUpActiveRef.current)
            if (reason === "stop" && transportFailedRef.current && !continuous && transport) {
              let abortController = ref3.current;
              if (abortController && ref8.current !== abortController) {
                catchUpActiveRef.current = true;
                ref6.current ?? (ref6.current = Date.now() - ref5.current);
                ref7.current = ref7.current ?? ref4.current?.finish() ?? null;
                reason = ref2.current;
                ref2.current = null;
                releaseTransportStream();
                markStreamingStopped();
                Promise.resolve(
                  reason?.stop({
                    flush: true,
                  })
                ).then(() => {
                  if (ref3.current === abortController && ref8.current !== abortController) {
                    if (tailRef.current?.hasSpeech(lastFinalSeqRef.current)) {
                      startCatchUpRef.current();
                    } else {
                      catchUpActiveRef.current = false;
                      finalizeSession(false);
                    }
                  }
                });
              }
            } else if (
              reason !== "stop" ||
              transportFailedRef.current ||
              !hasActiveTransportSession({
                readyOnly: true,
              })
            )
              finalizeSession(reason !== "timeout");
            else {
              ref6.current ?? (ref6.current = Date.now() - ref5.current);
              ref7.current = ref4.current?.finish() ?? null;
              reason = Promise.resolve(
                ref2.current?.stop({
                  flush: true,
                })
              );
              finishTransportAfterFlush(
                reason,
                () => {
                  ref.current("timeout");
                },
                {
                  settleOwnedByCaller: true,
                }
              );
            }
        },
        [
          catchUpActiveRef,
          transportFailedRef,
          continuous,
          transport,
          releaseTransportStream,
          markStreamingStopped,
          tailRef,
          lastFinalSeqRef,
          startCatchUpRef,
          finalizeSession,
          hasActiveTransportSession,
          finishTransportAfterFlush,
        ]
      );
    React.useEffect(() => {
      ref.current = current;
    }, [current]);
    var stopStreaming = React.useCallback(() => {
      current("stop");
    }, [current]);
    onTranscriptChange = React.useCallback(async () => {
      await stopAndFinalizeWith(stopStreaming);
      return finalizeOutcomeRef.current;
    }, [stopAndFinalizeWith, stopStreaming]);
    onStreamingStopped = React.useCallback(() => {
      db({
        discard: true,
      });
      setTranscription({
        text: "",
        isFinal: false,
      });
    }, [db, setTranscription]);
    onError = React.useCallback(() => {
      if (sessionActiveRef.current && !isStreamingRef.current) {
        var current = latestTranscriptRef.current,
          current2 =
            current.text && !current.isFinal
              ? {
                  text: current.text,
                  isFinal: true,
                }
              : current;
        if (current2 !== current) {
          latestTranscriptRef.current = current2;
          onTranscriptChangeCallbackRef.current?.(current2.text, true);
        }
        commitTranscriptSync();
        current = committedLengthRef.current;
        flushQueuedEvents();
        db({
          discard: true,
        });
        if (current2.text) {
          committedLengthRef.current = current;
          setTranscription(current2);
        }
      }
    }, [
      sessionActiveRef,
      isStreamingRef,
      latestTranscriptRef,
      onTranscriptChangeCallbackRef,
      commitTranscriptSync,
      committedLengthRef,
      flushQueuedEvents,
      db,
      setTranscription,
    ]);
    React.useEffect(
      () => () => {
        db();
      },
      [db]
    );
    useDictationTimeout(cascadeId, continuous, stopStreaming, true);
    return {
      startStreaming: onFinalTranscript,
      stopStreaming: stopStreaming,
      stopAndFinalize: onTranscriptChange,
      cancelStreaming: onStreamingStopped,
      catchUpAttempt: logEvent,
      cancelTranscriptionCatchUp: onError,
      isStreaming: cascadeId,
      audioPhase: editorRef.audioPhase,
      error: editorRef.error,
      hasMicrophone: hasMicrophone,
      isAudioStreamingAvailable: !!transport && observableState,
      transcription: editorRef.transcription,
    };
  };
  cancelTranscriptionCatchUp = () => {};
  useVoiceDictation = (options) => {
    var editorRef = options.editorRef;
    React.useEffect(() => {
      editorRef?.current?.dispatchCommand(CLEAR_HISTORY_COMMAND, undefined);
    }, [editorRef]);
    var targetMode = useFeatureManager().get("dictationRework")?.enabled ? "reworked" : "legacy",
      [activeMode, setActiveMode] = React.useState(targetMode),
      startStreaming3 = useLegacyVoiceDictation(options, activeMode === "legacy"),
      stopAndFinalize = startStreaming3.stopAndFinalize,
      stopAndFinalize2 = React.useCallback(async () => {
        await stopAndFinalize();
        return "transcribed";
      }, [stopAndFinalize]);
    startStreaming3 = {
      ...startStreaming3,
      stopAndFinalize: stopAndFinalize2,
      catchUpAttempt: null,
      cancelTranscriptionCatchUp: cancelTranscriptionCatchUp,
    };
    stopAndFinalize2 = useReworkedVoiceDictation(options, activeMode === "reworked");
    options = activeMode === "reworked" ? stopAndFinalize2 : startStreaming3;
    var { startStreaming: startStreaming } =
        targetMode === "reworked" ? stopAndFinalize2 : startStreaming3,
      startStreaming2 = options.startStreaming,
      cancelStreaming = options.cancelStreaming,
      isIdle = options.audioPhase === "idle" && !options.isStreaming;
    startStreaming3 = React.useCallback(async () => {
      if (!isIdle) return startStreaming2();
      cancelStreaming();
      setActiveMode(targetMode);
      return startStreaming();
    }, [isIdle, startStreaming2, cancelStreaming, startStreaming, targetMode]);
    return targetMode === activeMode
      ? options
      : {
          ...options,
          startStreaming: startStreaming3,
        };
  };
  useIsTouchInput = () => useFeatureManager().get("touchInput")?.enabled === true;
  ANDROID_COMPOSITION_INPUT_TYPES = new Set(["insertCompositionText", "deleteCompositionText"]);
  graphemeSegmenter =
    typeof Intl !== "undefined" && typeof Intl.Segmenter === "function"
      ? new Intl.Segmenter(undefined, {
          granularity: "grapheme",
        })
      : null;
  AndroidChromeImePlugin = () => {
    var [editor] = useLexicalComposerContext();
    React.useEffect(() => {
      if (
        typeof navigator !== "undefined" &&
        /Android/.test(navigator.userAgent) &&
        /Chrome/i.test(navigator.userAgent)
      ) {
        var set = new Set(),
          cleanupZeroWidthSpaces = (isComposing, discrete = false, skipDomSelection = false) => {
            if (set.size !== 0) {
              var prevTextContent = editor.getEditorState().read(() => $getRoot().getTextContent());
              editor.update(
                () => {
                  var shouldMergeHistory =
                    $getRoot().getTextContent() === prevTextContent &&
                    !Array.from(set).some((item) => !!$getNodeByKey(item)?.isDirty());
                  if (cleanupZeroWidthSpaceNodes(set, isComposing)) {
                    if (shouldMergeHistory) {
                      $addUpdateTag("history-merge");
                    }
                    if (skipDomSelection) {
                      $addUpdateTag("skip-dom-selection");
                    }
                  }
                },
                discrete
                  ? {
                      discrete: true,
                    }
                  : undefined
              );
            }
          },
          listeners = [
            [
              "input",
              (event) => {
                event =
                  event instanceof InputEvent &&
                  (event.isComposing || ANDROID_COMPOSITION_INPUT_TYPES.has(event.inputType));
                cleanupZeroWidthSpaces(event || editor.isComposing());
              },
            ],
            [
              "compositionend",
              () => {
                cleanupZeroWidthSpaces(false, true);
              },
            ],
            [
              "blur",
              () => {
                cleanupZeroWidthSpaces(false, true, true);
              },
            ],
          ];
        return mergeRegister(
          editor.registerCommand(
            BEFORE_INPUT_COMMAND,
            (event) => handleAndroidImeBackspace(event, editor, set),
            1
          ),
          editor.registerUpdateListener(
            ({ editorState: editorState, prevEditorState: prevEditorState, tags: tags }) => {
              if (tags.has("composition-start")) {
                var nodeKey = editorState.read(() => {
                  var anchorNode = $getSelection();
                  anchorNode = $isRangeSelection(anchorNode)
                    ? getPointNode(anchorNode.anchor)
                    : null;
                  return $isTextNode(anchorNode) &&
                    isSimpleText(anchorNode) &&
                    anchorNode.getTextContent().includes("\u200b")
                    ? anchorNode.getKey()
                    : null;
                });
                if (!(
                  nodeKey === null ||
                  prevEditorState.read(
                    () => !!$getNodeByKey(nodeKey)?.getTextContent().includes("\u200b")
                  )
                )) {
                  set.add(nodeKey);
                }
              }
            }
          ),
          editor.registerRootListener((rootElement, prevRootElement) => {
            if (prevRootElement)
              for (let [eventType, listener] of listeners)
                prevRootElement.removeEventListener(eventType, listener);
            set.clear();
            if (rootElement)
              for (let [eventType, listener] of listeners)
                rootElement.addEventListener(eventType, listener);
          })
        );
      }
    }, [editor]);
    return null;
  };
  LEXICAL_NUMBER_REGEX = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/;
  generated8 = (config) => {
    var formatGetterTable = getterTableOf(config, "format"),
      formatSetterTable = setterTableOf(config, "format"),
      defaultFormat = setterDefaultOf(config, "format");
    return {
      exportJSON: function (node) {
        var textFormat = node.__textFormat,
          textStyle = node.__textStyle,
          shouldSerializeTextStyles =
            (textFormat !== 0 || textStyle !== "") && node.shouldSerializeTextStyles();
        return {
          children: [],
          rel: node.__rel,
          target: node.__target,
          title: node.__title,
          url: node.__url,
          direction: node.__dir,
          format: formatGetterTable[node.__format],
          indent: node.__indent,
          textFormat: textFormat !== 0 && shouldSerializeTextStyles ? textFormat : undefined,
          textStyle: textStyle !== "" && shouldSerializeTextStyles ? textStyle : undefined,
          type: node.__type,
          version: 1,
        };
      },
      exportCompactJSON: function (indent) {
        var textFormat = indent.__textFormat,
          textStyle = indent.__textStyle,
          shouldSerializeTextStyles =
            (textFormat !== 0 || textStyle !== "") && indent.shouldSerializeTextStyles(),
          compactJson = {
            type: indent.__type,
            children: [],
          },
          target = indent.__rel;
        if (target != null) {
          compactJson.rel = target;
        }
        target = indent.__target;
        if (target != null) {
          compactJson.target = target;
        }
        target = indent.__title;
        if (target != null) {
          compactJson.title = target;
        }
        target = indent.__url;
        if (target !== undefined && target !== "") {
          compactJson.url = target;
        }
        target = indent.__dir;
        if (target != null) {
          compactJson.direction = target;
        }
        target = formatGetterTable[indent.__format];
        if (target !== undefined && target !== "") {
          compactJson.format = target;
        }
        indent = indent.__indent;
        if (indent !== undefined && indent !== 0) {
          compactJson.indent = indent;
        }
        if (textFormat !== undefined && textFormat !== 0 && shouldSerializeTextStyles) {
          compactJson.textFormat = textFormat;
        }
        if (textStyle !== undefined && textStyle !== "" && shouldSerializeTextStyles) {
          compactJson.textStyle = textStyle;
        }
        return compactJson;
      },
      updateFromJSON: function (node, serializedNode) {
        var value = serializedNode.direction;
        node.__dir = value === null || value === "ltr" || value === "rtl" ? value : null;
        value = serializedNode.format;
        node.__format =
          typeof value === "string" && value in formatSetterTable
            ? formatSetterTable[value]
            : defaultFormat;
        node.__indent = parseNonNegativeIndent(serializedNode.indent);
        node.__textFormat = parseFiniteNumberOrZero2(serializedNode.textFormat);
        value = serializedNode.textStyle;
        node.__textStyle = typeof value === "string" ? value : "";
        value = serializedNode.rel;
        node.__rel = typeof value === "string" && value !== "" ? value : null;
        value = serializedNode.target;
        node.__target = typeof value === "string" && value !== "" ? value : null;
        value = serializedNode.title;
        node.__title = typeof value === "string" && value !== "" ? value : null;
        serializedNode = serializedNode.url;
        node.__url = typeof serializedNode === "string" ? serializedNode : "";
        return node;
      },
      afterCloneFrom: afterCloneFrom4,
    };
  };
  generated9 = (config) => {
    var formatGetterTable = getterTableOf(config, "format"),
      formatSetterTable = setterTableOf(config, "format"),
      defaultFormat = setterDefaultOf(config, "format");
    return {
      exportJSON: function (node) {
        var textFormat = node.__textFormat,
          textStyle = node.__textStyle,
          shouldSerializeTextStyles =
            (textFormat !== 0 || textStyle !== "") && node.shouldSerializeTextStyles();
        return {
          children: [],
          isUnlinked: node.__isUnlinked,
          rel: node.__rel,
          target: node.__target,
          title: node.__title,
          url: node.__url,
          direction: node.__dir,
          format: formatGetterTable[node.__format],
          indent: node.__indent,
          textFormat: textFormat !== 0 && shouldSerializeTextStyles ? textFormat : undefined,
          textStyle: textStyle !== "" && shouldSerializeTextStyles ? textStyle : undefined,
          type: node.__type,
          version: 1,
        };
      },
      exportCompactJSON: function (indent) {
        var textFormat = indent.__textFormat,
          textStyle = indent.__textStyle,
          shouldSerializeTextStyles =
            (textFormat !== 0 || textStyle !== "") && indent.shouldSerializeTextStyles(),
          compactJson = {
            type: indent.__type,
            children: [],
          },
          isUnlinked = indent.__isUnlinked;
        if (isUnlinked !== undefined && isUnlinked !== false) {
          compactJson.isUnlinked = isUnlinked;
        }
        isUnlinked = indent.__rel;
        if (isUnlinked != null) {
          compactJson.rel = isUnlinked;
        }
        isUnlinked = indent.__target;
        if (isUnlinked != null) {
          compactJson.target = isUnlinked;
        }
        isUnlinked = indent.__title;
        if (isUnlinked != null) {
          compactJson.title = isUnlinked;
        }
        isUnlinked = indent.__url;
        if (isUnlinked !== undefined && isUnlinked !== "") {
          compactJson.url = isUnlinked;
        }
        isUnlinked = indent.__dir;
        if (isUnlinked != null) {
          compactJson.direction = isUnlinked;
        }
        isUnlinked = formatGetterTable[indent.__format];
        if (isUnlinked !== undefined && isUnlinked !== "") {
          compactJson.format = isUnlinked;
        }
        indent = indent.__indent;
        if (indent !== undefined && indent !== 0) {
          compactJson.indent = indent;
        }
        if (textFormat !== undefined && textFormat !== 0 && shouldSerializeTextStyles) {
          compactJson.textFormat = textFormat;
        }
        if (textStyle !== undefined && textStyle !== "" && shouldSerializeTextStyles) {
          compactJson.textStyle = textStyle;
        }
        return compactJson;
      },
      updateFromJSON: function (node, serializedNode) {
        var value = serializedNode.direction;
        node.__dir = value === null || value === "ltr" || value === "rtl" ? value : null;
        value = serializedNode.format;
        node.__format =
          typeof value === "string" && value in formatSetterTable
            ? formatSetterTable[value]
            : defaultFormat;
        node.__indent = parseNonNegativeIndent(serializedNode.indent);
        node.__textFormat = parseFiniteNumberOrZero2(serializedNode.textFormat);
        value = serializedNode.textStyle;
        node.__textStyle = typeof value === "string" ? value : "";
        value = serializedNode.rel;
        node.__rel = typeof value === "string" && value !== "" ? value : null;
        value = serializedNode.target;
        node.__target = typeof value === "string" && value !== "" ? value : null;
        value = serializedNode.title;
        node.__title = typeof value === "string" && value !== "" ? value : null;
        value = serializedNode.url;
        node.__url = typeof value === "string" ? value : "";
        serializedNode = serializedNode.isUnlinked;
        node.__isUnlinked = typeof serializedNode === "boolean" ? serializedNode : false;
        return node;
      },
      afterCloneFrom: afterCloneFrom5,
    };
  };
  LinkNode = class extends ElementNode {
    $config() {
      return this.config("link", {
        children: "inline",
        extends: ElementNode,
        generated: generated8,
        importDOM: {
          a: () => ({
            conversion: $convertAnchorElement,
            priority: 1,
          }),
        },
        inline: true,
        json: json6,
        mergeAdjacent: {
          by: ["url", "target", "rel", "title"],
        },
      });
    }
    constructor(url = "", attributes = {}, key) {
      super(key);
      var { target = null, rel = null, title = null } = attributes;
      this.__url = url;
      this.__target = target;
      this.__rel = rel;
      this.__title = title;
    }
    createDOM(config) {
      var element = getActiveEditorDocument().createElement("a");
      updateLinkAnchorDOM(this, null, element);
      addClassNamesToElement(element, config.theme.link);
      return element;
    }
    updateDOM(prevNode, dom) {
      updateLinkAnchorDOM(this, prevNode, dom);
      return false;
    }
    getURL() {
      return this.getLatest().__url;
    }
    setURL(url) {
      var writable = this.getWritable();
      writable.__url = url;
      return writable;
    }
    getTarget() {
      return this.getLatest().__target;
    }
    setTarget(target) {
      var writable = this.getWritable();
      writable.__target = target;
      return writable;
    }
    getRel() {
      return this.getLatest().__rel;
    }
    setRel(rel) {
      var writable = this.getWritable();
      writable.__rel = rel;
      return writable;
    }
    getTitle() {
      return this.getLatest().__title;
    }
    setTitle(title) {
      var writable = this.getWritable();
      writable.__title = title;
      return writable;
    }
    insertNewAfter(selection, restoreSelection = true) {
      var newNode = $copyNode(this);
      this.insertAfter(newNode, restoreSelection);
      return newNode;
    }
    canInsertTextBefore() {
      return false;
    }
    canInsertTextAfter() {
      return false;
    }
    canBeEmpty() {
      return false;
    }
    isInline() {
      return true;
    }
    extractWithChild(child, selection) {
      if (!$isRangeSelection(selection)) return false;
      child = getPointNode(selection.anchor);
      var pointNode = getPointNode(selection.focus);
      return (
        (this.is(child) || this.isParentOf(child)) &&
        (this.is(pointNode) || this.isParentOf(pointNode)) &&
        selection.getTextContent().length > 0
      );
    }
  };
  json6 = nodeSchema()({
    rel: withField(nullableStringValue(), {
      field: "__rel",
      getter: LinkNode.prototype.getRel,
      setter: LinkNode.prototype.setRel,
    }),
    target: withField(nullableStringValue(), {
      field: "__target",
      getter: LinkNode.prototype.getTarget,
      setter: LinkNode.prototype.setTarget,
    }),
    title: withField(nullableStringValue(), {
      field: "__title",
      getter: LinkNode.prototype.getTitle,
      setter: LinkNode.prototype.setTitle,
    }),
    url: withField(stringFieldSchema(), {
      field: "__url",
      getter: LinkNode.prototype.getURL,
      setter: LinkNode.prototype.setURL,
    }),
  });
  AutoLinkNode = class extends LinkNode {
    constructor(url = "", attributes = {}, key) {
      super(url, attributes, key);
      this.__isUnlinked =
        attributes.isUnlinked !== undefined && attributes.isUnlinked !== null
          ? attributes.isUnlinked
          : false;
    }
    $config() {
      return this.config("autolink", {
        extends: LinkNode,
        generated: generated9,
        json: json7,
        mergeAdjacent: false,
      });
    }
    getIsUnlinked() {
      return this.getLatest().__isUnlinked;
    }
    setIsUnlinked(isUnlinked) {
      var writable = this.getWritable();
      writable.__isUnlinked = isUnlinked;
      return writable;
    }
    createDOM(config) {
      return this.__isUnlinked
        ? getActiveEditorDocument().createElement("span")
        : super.createDOM(config);
    }
    updateDOM(prevNode, dom, config) {
      return super.updateDOM(prevNode, dom, config) || prevNode.__isUnlinked !== this.__isUnlinked;
    }
  };
  json7 = nodeSchema()({
    isUnlinked: withField(booleanValue(), {
      field: "__isUnlinked",
      getter: AutoLinkNode.prototype.getIsUnlinked,
      setter: AutoLinkNode.prototype.setIsUnlinked,
    }),
  });
  TOGGLE_LINK_COMMAND = createCommand("TOGGLE_LINK_COMMAND");
  PHONE_NUMBER_REGEX = /^\+?[0-9\s()-]{5,}$/;
  selTag("a");
  AUTO_LINK_SEPARATOR_REGEX = /[.,;\s]/;
  matchers = [
    (function (regExp, urlTransformer = (text) => text) {
      return (text) => {
        text = regExp.exec(text);
        return text === null
          ? null
          : {
              index: text.index,
              length: text[0].length,
              text: text[0],
              url: urlTransformer(text[0]),
            };
      };
    })(URL_MATCH_REGEX, normalizeWwwUrl),
  ];
  separatorRegex = /[\s.,;:!?'"`<>()[\]{}]/;
  title = altKey ? "Cmd+click to open" : "Ctrl+click to open";
  AutoLinkPlugin = () => {
    var [editor] = useLexicalComposerContext(),
      latestRef4 = useLatestRef4(useLinkOpenPolicy());
    React.useEffect(() => {
      var openUrl = (url) => {
          var linkOpenPolicy = latestRef4.current,
            resolveLinkOpenTarget = linkOpenPolicy.resolveLinkOpenTarget,
            openUrlInBrowserPane = linkOpenPolicy.openUrlInBrowserPane;
          linkOpenPolicy = linkOpenPolicy.openWebUrlExternally;
          if (!(
            resolveLinkOpenTarget(url) === "preview" && openUrlInBrowserPane?.(url) !== false
          )) {
            linkOpenPolicy(url);
          }
        },
        handleClick = (event) => {
          var isMiddleClick = event.type === "auxclick" && event.button === 1;
          if (event.type !== "auxclick" || isMiddleClick) {
            var target = event.target;
            if (isDOMNode(target)) {
              var url = editor.read(() => {
                var node = $getNearestNodeFromDOMNode(target);
                return (node = node && $findMatchingParent(node, $isAutoLinkNode)) &&
                  !node.getIsUnlinked()
                  ? node.getURL()
                  : null;
              });
              if (url) {
                var hasModifierKey = altKey ? event.metaKey : event.ctrlKey;
                if (isMiddleClick || hasModifierKey || !editor._editable) {
                  event.preventDefault();
                  openUrl(url);
                }
              }
            }
          }
        };
      return mergeRegister(
        registerAutoLink(editor),
        editor.registerRootListener((rootElement, prevRootElement) => {
          prevRootElement?.removeEventListener("click", handleClick);
          prevRootElement?.removeEventListener("auxclick", handleClick);
          rootElement?.addEventListener("click", handleClick);
          rootElement?.addEventListener("auxclick", handleClick);
        }),
        registerMutationListener(editor, AutoLinkNode, (mutations) => {
          for (let [nodeKey, mutation] of mutations) {
            if (mutation === "destroyed") continue;
            if ((mutations = getElementByKey(editor, nodeKey))) mutations.title = title;
          }
        })
      );
    }, [editor, latestRef4]);
    return null;
  };
  ContextScopeMentionNode = class extends replace {
    constructor(data, key, component) {
      super("@", "contextScopeItemMention", data, key);
      this._component = null;
      this._component = component ?? null;
    }
    static getType() {
      return "contextScopeItemMention";
    }
    component() {
      return this._component ?? defaultMentionComponent;
    }
    static clone(node) {
      return new ContextScopeMentionNode(node.__data, node.__key, node._component);
    }
    static importJSON(serializedNode) {
      return new ContextScopeMentionNode(serializedNode.data);
    }
    exportJSON() {
      return {
        trigger: this.__trigger,
        value: this.JSC$7881___value,
        data: this.__data,
        type: "contextScopeItemMention",
        version: 1,
      };
    }
    getTextContent() {
      var latest = this.getLatest();
      try {
        let data = latest.__data?.data;
        if (data) {
          let contextScopeItem = fromJsonString(
            codeiumCommonPb.ContextScopeItemSchema,
            String(data)
          );
          return String(latest.__data?.resolving ?? "") === "true"
            ? (contextScopeItem.scopeItem.case !== "link" &&
                contextScopeItem.scopeItem.case !== "googleDrive") ||
              !contextScopeItem.scopeItem.value.url
              ? contextScopeItem.scopeItem.case === "dynamicContext"
                ? contextScopeItem.scopeItem.value.uri ||
                  contextScopeItem.scopeItem.value.itemValue ||
                  contextScopeItem.scopeItem.value.itemLabel ||
                  super.getTextContent()
                : super.getTextContent()
              : contextScopeItem.scopeItem.value.url
            : formatScopeItemMarkdown(contextScopeItem);
        }
      } catch (error) {
        console.error("Failed to serialize ContextScopeItem for text content:", error);
      }
      return super.getTextContent();
    }
    getCssClassesFromTheme(theme) {
      theme = super.getCssClassesFromTheme(theme);
      return {
        className: theme.className || "cursor-pointer",
        classNameFocused: theme.classNameFocused || "bg-secondary",
        classNames: theme.classNames,
      };
    }
    decorate(editor, config) {
      return super.decorate(editor, config);
    }
  };
  defaultMentionComponent = null;
  URL_CONTINUATION_CHAR_REGEX = /^[a-zA-Z0-9_\-/?#%&=]/;
  contextCacheEpoch = 0;
  contextSearchSeqCounter = 0;
  contextSearchResetSeq = 0;
  contextSearchCache = new Map();
  contextSearchSeqMap = new Map();
  prefetchedProviderIds = new Set();
  inFlightContextPrewarms = new Map();
  contextUriItemCache = new Map();
  inFlightUriResolutions = new Map();
  revertedMentionCounts = new Map();
  __S.iNa = findCachedContextAcrossProviders;
  PendingMentionGuardPlugin = React.memo(function () {
    var [editor] = useLexicalComposerContext();
    React.useEffect(() => {
      var mentionNodeClass = hasNodes(editor, [ContextScopeMentionNode])
        ? ContextScopeMentionNode
        : hasNodes(editor, [replace])
          ? replace
          : null;
      if (mentionNodeClass) {
        var isMounted = true,
          unregisterMutationListener = registerMutationListener(
            editor,
            mentionNodeClass,
            (mutatedNodes, { updateTags: updateTags }) => {
              if (!updateTags.has("pending-pill-insert")) {
                var pendingNodeKeys = [];
                editor.getEditorState().read(() => {
                  for (let [entryKey, mutation] of mutatedNodes) {
                    let nodeKey = entryKey;
                    if (mutation !== "created") continue;
                    let node = $getNodeByKey(nodeKey);
                    if (
                      node instanceof replace &&
                      node.getData()?.resolving?.toString() === "true"
                    ) {
                      pendingNodeKeys.push(nodeKey);
                    }
                  }
                });
                if (pendingNodeKeys.length !== 0) {
                  editor.update(() => {
                    $addUpdateTag("history-merge");
                    for (let pendingKey of pendingNodeKeys) {
                      consumePendingMention(editor, pendingKey);
                      let node = $getNodeByKey(pendingKey);
                      if (node instanceof replace && node.isAttached()) {
                        let {
                          rawUri: rawUri,
                          scopeCase: scopeCase,
                          providerLabel: providerLabel,
                        } = extractMentionScopeInfo(node);
                        var isResolvableScope =
                            scopeCase === "dynamicContext" || scopeCase === "googleDrive",
                          cachedOrInFlight = isResolvableScope
                            ? (getCachedDynamicContext(rawUri) ??
                              findCachedContextAcrossProviders(rawUri))
                            : undefined;
                        if (cachedOrInFlight && isResolvableScope) {
                          isResolvableScope = buildResolvedContextScopeItem(
                            scopeCase,
                            rawUri,
                            providerLabel,
                            cachedOrInFlight
                          );
                          node.replace($createContextScopeMentionNode(isResolvableScope));
                          continue;
                        }
                        if (
                          (cachedOrInFlight = isResolvableScope
                            ? findInFlightUriResolution(rawUri)
                            : undefined) &&
                          isResolvableScope
                        ) {
                          cachedOrInFlight.then(
                            (result) => {
                              if (isMounted) {
                                editor.update(() => {
                                  $addUpdateTag("history-merge");
                                  var pendingNode = $getNodeByKey(pendingKey);
                                  if (
                                    pendingNode instanceof replace &&
                                    pendingNode.isAttached() &&
                                    pendingNode.getData()?.resolving?.toString() === "true"
                                  ) {
                                    var resolvedContextScopeItem = buildResolvedContextScopeItem(
                                      scopeCase,
                                      rawUri,
                                      providerLabel,
                                      result
                                    );
                                    pendingNode.replace(
                                      $createContextScopeMentionNode(resolvedContextScopeItem)
                                    );
                                  }
                                });
                              }
                            },
                            () => {
                              if (isMounted) {
                                editor.update(() => {
                                  $addUpdateTag("history-merge");
                                  var pendingNode = $getNodeByKey(pendingKey);
                                  if (
                                    pendingNode instanceof replace &&
                                    pendingNode.isAttached() &&
                                    pendingNode.getData()?.resolving?.toString() === "true"
                                  ) {
                                    pendingNode.replace($createTextNode(rawUri));
                                    pendingNode = stripUriHash(rawUri);
                                    revertedMentionCounts.set(
                                      pendingNode,
                                      (revertedMentionCounts.get(pendingNode) ?? 0) + 1
                                    );
                                  }
                                });
                              }
                            }
                          );
                        } else {
                          node.replace($createTextNode(rawUri));
                        }
                      }
                    }
                  });
                }
              }
            }
          );
        return () => {
          isMounted = false;
          unregisterMutationListener();
        };
      }
    }, [editor]);
    return null;
  });
  PendingMentionGuardPlugin.displayName = "PendingMentionGuardPlugin";
  MARKDOWN_SKIP_PATTERNS = [
    /(?:^|\n)[ \t]{0,3}(?:(?<backtickFence>`{3,})[^`\n]*(?=\n)[\s\S]*?(?:\n[ \t]{0,3}\k<backtickFence>`*(?=[ \t]*\r?(?:\n|$))|$)|(?<tildeFence>~{3,})(?!~)[^\n]*(?=\n)[\s\S]*?(?:\n[ \t]{0,3}\k<tildeFence>~*(?=[ \t]*\r?(?:\n|$))|$))/g,
    new RegExp(
      `${/(?<!`)(?<codeTicks>`+)(?!`)[^\n]+?(?<!`)\k<codeTicks>(?!`)/.source}|${/\[(?:(?<!`)(?<labelTicks>`+)(?!`)(?:(?!(?<!`)\k<labelTicks>(?!`))[^\n])+(?<!`)\k<labelTicks>(?!`)|[^\]`\n])*\]\([^)\s]+\)/.source}|${/<https?:\/\/[^>\s]+>/i.source}`,
      "gi"
    ),
  ];
  DecoratorPastePlugin = React.memo(function ({ pills: pills }) {
    var [editor] = useLexicalComposerContext(),
      handlersRef = React.useRef(new Map());
    React.useEffect(() => {
      var isMounted = true,
        isActive = () => isMounted,
        unregisterCommand = editor.registerCommand(
          paste,
          (event) => {
            if (!(event instanceof ClipboardEvent)) return false;
            var handlers = Array.from(handlersRef.current.values());
            if (handlers.length === 0) return false;
            var clipboardTextUnderLimit = getClipboardTextUnderLimit(event);
            if (!clipboardTextUnderLimit) return false;
            var tokens = tokenizeDecoratorPasteText(clipboardTextUnderLimit, handlers);
            if (!tokens.some((item) => item.handler !== undefined)) return false;
            event.preventDefault();
            var map = new Map();
            for (var pasteToken of tokens) {
              if (pasteToken.handler) {
                event = map.get(pasteToken.handler) ?? [];
                event.push(pasteToken.text);
                map.set(pasteToken.handler, event);
              }
            }
            var map2 = new Map();
            pasteToken = new Map();
            for (var pasteHandler of map.keys()) {
              let resolvePills = () => {};
              event = new Promise((resolve) => {
                resolvePills = resolve;
              });
              map2.set(pasteHandler, resolvePills);
              pasteToken.set(pasteHandler, event);
            }
            editor.update(() => {
              $addUpdateTag("paste");
              var selection = $getSelection();
              if ($isRangeSelection(selection)) {
                selection.insertRawText(clipboardTextUnderLimit);
              }
              $onUpdate(() => {
                editor.update(
                  () => {
                    var pendingReplacements = [],
                      startOffset = 0;
                    for (var segment of tokens) {
                      var segmentLength = segment.text.replace(/\r\n/g, "\n").length,
                        handler = segment.handler;
                      if (handler) {
                        var url = segment.text;
                        let linkContextScopeItem = buildLinkContextScopeItem(handler.pill.id, {
                          url: url,
                          displayLabel: handler.pill.linkResolver.label(url),
                        });
                        pendingReplacements.push({
                          handler: handler,
                          url: url,
                          startOffset: startOffset,
                          createNode: () =>
                            $createContextScopeMentionNode(linkContextScopeItem, {
                              resolving: "true",
                            }),
                        });
                      }
                      startOffset += segmentLength;
                    }
                    startOffset = replacePastedUrlsWithNodes(
                      pendingReplacements,
                      clipboardTextUnderLimit,
                      false
                    );
                    segment = new Map();
                    for (
                      segmentLength = 0;
                      segmentLength < pendingReplacements.length;
                      segmentLength++
                    ) {
                      handler = startOffset[segmentLength];
                      if (!handler) continue;
                      url = pendingReplacements[segmentLength];
                      let handlerPills = segment.get(url.handler) ?? [];
                      handlerPills.push({
                        key: handler.node.getKey(),
                        url: url.url,
                        spaceKey: handler.spaceKey,
                      });
                      segment.set(url.handler, handlerPills);
                    }
                    for (let handlerKey of map.keys())
                      map2.get(handlerKey)?.(segment.get(handlerKey) ?? []);
                  },
                  {
                    tag: ["historic", "pending-pill-insert", "paste"],
                  }
                );
              });
            });
            for (let [handlerEntry, urls] of map) {
              pasteHandler = handlerEntry;
              event = Array.from(new Set(urls));
              event = withPromiseTimeout(
                pasteHandler.resolve(event),
                1e4,
                "DecoratorPastePlugin: resolve timeout"
              );
              resolvePastedDecoratorPills(
                editor,
                pasteHandler,
                pasteToken.get(pasteHandler),
                event,
                isActive
              );
            }
            return true;
          },
          3
        );
      return () => {
        isMounted = false;
        unregisterCommand();
      };
    }, [editor]);
    return (
      <>
        {pills
          .filter((item) => item.linkResolver !== undefined)
          .map((pill) => (
            <PillLinkResolverRegistrar key={pill.id} pill={pill} handlersRef={handlersRef} />
          ))}
      </>
    );
  });
  SHARED_EMPTY_ARRAY = Object.freeze([]);
  providers = orSharedEmptyArray();
  authProviders = orSharedEmptyArray();
  contextProviderStoreCache = new WeakMap();
  URL_SCHEME_MATCH_REGEX = /[a-zA-Z][a-zA-Z0-9+.-]*:\/\/[^\s<>'"`)\]]+/g;
  TRAILING_URL_PUNCT_REGEX = /[.,;:!?'"`)\]>}]+$/;
  DRIVE_LINK_RESOLVE_TIMEOUT_ERROR = Error("DriveLinkPlugin: resolve timeout");
  WORKSPACE_RESOURCE_TYPES = {
    [0]: "unspecified",
    [1]: "docs",
    [2]: "sheets",
    [3]: "slides",
    [4]: "drive",
  };
  inFlightUriResolutionMeta = new WeakMap();
  editorUrlNodeBuilders = new WeakMap();
  DriveLinkPlugin = React.memo(
    ({
      resolveWorkspaceUrlPreview: resolveWorkspaceUrlPreview,
      resolveContextUri: resolveContextUri,
      contextProviders: contextProviders,
      onResolveError: onResolveError,
    }) => {
      var [editor] = useLexicalComposerContext(),
        context = React.useContext(AgentServiceContext),
        contextUriResolver = resolveContextUri ?? context?.resolveContextUri,
        recordError = useRecordError(),
        logObservabilityData = useLogObservabilityData(),
        { logEvent: logEvent } = useLogEvent(),
        ref = React.useRef(new Set()),
        ref2 = React.useRef(new Set());
      ({ providers: resolveContextUri } = useContextProviders({
        enabled: contextProviders === undefined && !!contextUriResolver,
      }));
      React.useEffect(() => {
        var controllers = ref.current,
          pendingKeys = ref2.current;
        return () => {
          for (let controller of controllers) controller.abort();
          controllers.clear();
          pendingKeys.clear();
        };
      }, []);
      var providers = contextProviders ?? resolveContextUri;
      React.useEffect(() => {
        var isMounted = true,
          isActive = () => isMounted;
        if ((resolveWorkspaceUrlPreview || contextUriResolver) && hasNodes(editor, [replace])) {
          var resolveDynamicContextItem = async (provider, uri2, signal) => {
              let id = provider.id,
                trigger = provider.trigger || provider.id,
                inFlightPromise = inFlightUriResolutions.get(formatProviderUriKey(id, uri2)),
                inFlightMeta = inFlightPromise
                  ? inFlightUriResolutionMeta.get(inFlightPromise)
                  : undefined;
              if (
                !inFlightPromise ||
                !inFlightMeta ||
                inFlightMeta.settled ||
                inFlightMeta.controller.signal.aborted
              ) {
                let controller = new AbortController(),
                  resolutionMeta = {
                    controller: controller,
                    subscribers: new Set(),
                    settled: false,
                  },
                  promise = (async () => {
                    let onAbort,
                      promise = new Promise((resolve, reject) => {
                        onAbort = () => {
                          reject(
                            controller.signal.reason instanceof Error
                              ? controller.signal.reason
                              : new DOMException("Aborted", "AbortError")
                          );
                        };
                        if (controller.signal.aborted) {
                          onAbort();
                        } else {
                          controller.signal.addEventListener("abort", onAbort, {
                            once: true,
                          });
                        }
                      });
                    try {
                      let response = await Promise.race([
                        contextUriResolver(
                          create(ResolveContextUriRequestSchema, {
                            providerId: id,
                            uri: uri2,
                          }),
                          {
                            signal: controller.signal,
                          }
                        ),
                        promise,
                      ]);
                      if (!response.ok || !response.item)
                        throw Error(response.reason || "Failed to resolve context URI");
                      let item = response.item,
                        uri = item.uri || uri2,
                        resolvedItem = {
                          value: uri,
                          label: item.label || uri2,
                          description: item.description || undefined,
                          iconUri: item.iconUri || provider.iconUri || undefined,
                          uri: uri,
                        };
                      cacheResolvedContextItem(id, resolvedItem, 3e5, uri2);
                      return resolvedItem;
                    } finally {
                      undefined;
                      if (onAbort) {
                        controller.signal.removeEventListener("abort", onAbort);
                      }
                      resolutionMeta.settled = true;
                      if (resolutionMeta.promise) {
                        clearInFlightContextResolve(id, uri2, resolutionMeta.promise);
                      }
                    }
                  })();
                resolutionMeta.promise = promise;
                promise.catch(() => {});
                inFlightUriResolutionMeta.set(promise, resolutionMeta);
                setInFlightUriResolution(id, uri2, promise);
                inFlightPromise = promise;
                inFlightMeta = resolutionMeta;
              }
              let sharedPromise = inFlightPromise,
                sharedMeta = inFlightMeta;
              sharedMeta.subscribers.add(signal);
              let onCallerAbort,
                promise = new Promise((resolve, reject) => {
                  onCallerAbort = () => {
                    sharedMeta.subscribers.delete(signal);
                    if (!(sharedMeta.settled || sharedMeta.subscribers.size !== 0)) {
                      sharedMeta.settled = true;
                      clearInFlightContextResolve(id, uri2, sharedPromise);
                      sharedMeta.controller.abort();
                    }
                    reject(
                      signal.reason instanceof Error
                        ? signal.reason
                        : new DOMException("Aborted", "AbortError")
                    );
                  };
                  if (signal.aborted) {
                    onCallerAbort();
                  } else {
                    signal.addEventListener("abort", onCallerAbort, {
                      once: true,
                    });
                  }
                }),
                resolvedContext;
              try {
                resolvedContext = await Promise.race([sharedPromise, promise]);
              } finally {
                undefined;
                if (onCallerAbort) {
                  signal.removeEventListener("abort", onCallerAbort);
                }
                sharedMeta.subscribers.delete(signal);
              }
              let uri = resolvedContext.uri || uri2;
              return create(codeiumCommonPb.ContextScopeItemSchema, {
                scopeItem: {
                  case: "dynamicContext",
                  value: create(codeiumCommonPb.DynamicContextScopeItemSchema, {
                    providerLabel: trigger,
                    itemValue: uri,
                    itemLabel: resolvedContext.label || uri2,
                    uri: uri,
                    iconUri: resolvedContext.iconUri || provider.iconUri || undefined,
                    description: resolvedContext.description || undefined,
                  }),
                },
              });
            },
            resolveGoogleDriveItem = async (value, signal) => {
              let onAbort,
                promise = new Promise((resolve, reject) => {
                  onAbort = () => {
                    reject(
                      signal.reason instanceof Error
                        ? signal.reason
                        : new DOMException("Aborted", "AbortError")
                    );
                  };
                  if (signal.aborted) {
                    onAbort();
                  } else {
                    signal.addEventListener("abort", onAbort, {
                      once: true,
                    });
                  }
                }),
                resolvePromise = (async () => {
                  try {
                    let preview = await Promise.race([
                      resolveWorkspaceUrlPreview(
                        create(ResolveWorkspaceUrlPreviewRequestSchema, {
                          identifier: {
                            case: "url",
                            value: value,
                          },
                        })
                      ),
                      promise,
                    ]);
                    if (!signal.aborted) {
                      logEvent(analyticsEvents.WORKSPACE_URL_RESOLVED, {
                        extra: {
                          resourceType:
                            WORKSPACE_RESOURCE_TYPES[preview.resourceType] ?? "unspecified",
                        },
                      });
                    }
                    let cachedItem = {
                      value: value,
                      label: preview.title,
                      uri: value,
                    };
                    cacheResolvedContextItem("drive", cachedItem, 3e5, value);
                    return cachedItem;
                  } finally {
                    undefined;
                    if (onAbort) {
                      signal.removeEventListener("abort", onAbort);
                    }
                  }
                })();
              resolvePromise.catch(() => {});
              setInFlightUriResolution("drive", value, resolvePromise);
              let resolvedItem;
              try {
                resolvedItem = await resolvePromise;
              } finally {
                undefined;
                clearInFlightContextResolve("drive", value, resolvePromise);
              }
              return create(codeiumCommonPb.ContextScopeItemSchema, {
                scopeItem: {
                  case: "googleDrive",
                  value: create(codeiumCommonPb.KnowledgeBaseScopeItemSchema, {
                    displayName: resolvedItem.label ?? "",
                    url: value,
                    displaySource: value,
                    documentType: codeiumCommonPb.DocumentType.GOOGLE_DRIVE_FILE,
                  }),
                },
              });
            },
            startUrlResolution = (urlToResolve, provider, getPills) => {
              var timeoutId,
                timeoutPromise = new Promise((resolve, reject) => {
                  timeoutId = setTimeout(() => {
                    reject(DRIVE_LINK_RESOLVE_TIMEOUT_ERROR);
                  }, 1e4);
                }),
                clearResolveTimeout = () => {
                  clearTimeout(timeoutId);
                };
              if (provider && contextUriResolver) {
                resolvePendingUrlPills({
                  editor: editor,
                  getPills: getPills,
                  urlToResolve: urlToResolve,
                  inFlightControllers: ref.current,
                  activePendingPillKeys: ref2.current,
                  timeoutPromise: timeoutPromise,
                  clearResolveTimeout: clearResolveTimeout,
                  resolveScopeItem: (signal) =>
                    resolveDynamicContextItem(provider, urlToResolve, signal),
                  recordError: recordError,
                  logObservabilityData: logObservabilityData,
                  onResolveError: onResolveError,
                  isActive: isActive,
                });
              } else {
                if (resolveWorkspaceUrlPreview) {
                  resolvePendingUrlPills({
                    editor: editor,
                    getPills: getPills,
                    urlToResolve: urlToResolve,
                    inFlightControllers: ref.current,
                    activePendingPillKeys: ref2.current,
                    timeoutPromise: timeoutPromise,
                    clearResolveTimeout: clearResolveTimeout,
                    resolveScopeItem: (signal) => resolveGoogleDriveItem(urlToResolve, signal),
                    recordError: recordError,
                    logObservabilityData: logObservabilityData,
                    onResolveError: onResolveError,
                    isActive: isActive,
                  });
                } else {
                  clearTimeout(timeoutId);
                  getPills().then((result) => {
                    for (let pill of result) ref2.current.delete(pill.key);
                  });
                }
              }
            },
            buildNodesFromSegments = (spaceNode, appendTrailingSpace) => {
              var nodes = [],
                pendingUrls = [];
              for (let segment of spaceNode)
                if (segment.isUrl) {
                  var provider = segment.provider;
                  if (provider && contextUriResolver) {
                    var providerLabel = provider.trigger || provider.id;
                    let cachedContextItemByUri = getCachedContextItemByUri(
                      provider.id,
                      segment.text
                    );
                    if (cachedContextItemByUri) {
                      let uri = cachedContextItemByUri.uri || segment.text;
                      provider = create(codeiumCommonPb.ContextScopeItemSchema, {
                        scopeItem: {
                          case: "dynamicContext",
                          value: create(codeiumCommonPb.DynamicContextScopeItemSchema, {
                            providerLabel: providerLabel,
                            itemValue: uri,
                            itemLabel: cachedContextItemByUri.label || segment.text,
                            uri: uri,
                            iconUri:
                              cachedContextItemByUri.iconUri || provider.iconUri || undefined,
                            description: cachedContextItemByUri.description || undefined,
                          }),
                        },
                      });
                      nodes.push($createContextScopeMentionNode(provider));
                      continue;
                    }
                    providerLabel = create(codeiumCommonPb.ContextScopeItemSchema, {
                      scopeItem: {
                        case: "dynamicContext",
                        value: create(codeiumCommonPb.DynamicContextScopeItemSchema, {
                          providerLabel: providerLabel,
                          itemValue: segment.text,
                          itemLabel: segment.text,
                          uri: segment.text,
                        }),
                      },
                    });
                    providerLabel = $createContextScopeMentionNode(providerLabel, {
                      resolving: "true",
                    });
                    nodes.push(providerLabel);
                    pendingUrls.push({
                      node: providerLabel,
                      url: segment.text,
                      provider: provider,
                    });
                  } else {
                    provider = create(codeiumCommonPb.ContextScopeItemSchema, {
                      scopeItem: {
                        case: "googleDrive",
                        value: create(codeiumCommonPb.KnowledgeBaseScopeItemSchema, {
                          displayName: segment.text,
                          url: segment.text,
                          displaySource: segment.text,
                          documentType: codeiumCommonPb.DocumentType.GOOGLE_DRIVE_FILE,
                        }),
                      },
                    });
                    provider = $createContextScopeMentionNode(provider, {
                      resolving: "true",
                    });
                    nodes.push(provider);
                    pendingUrls.push({
                      node: provider,
                      url: segment.text,
                    });
                  }
                } else nodes.push($createTextNode(segment.text));
              if (appendTrailingSpace && spaceNode[spaceNode.length - 1]?.isUrl) {
                spaceNode = $createTextNode(" ");
                appendTrailingSpace = pendingUrls[pendingUrls.length - 1];
                if (appendTrailingSpace?.node === nodes[nodes.length - 1]) {
                  appendTrailingSpace.spaceNode = spaceNode;
                }
                nodes.push(spaceNode);
              }
              return {
                nodes: nodes,
                hasPendingUrlNodes: pendingUrls.length > 0,
                startResolutions: () => {
                  for (let pendingUrl of pendingUrls) {
                    let key = pendingUrl.node.getKey(),
                      spaceKey = pendingUrl.spaceNode?.getKey();
                    ref2.current.add(key);
                    startUrlResolution(pendingUrl.url, pendingUrl.provider, async () => [
                      {
                        key: key,
                        url: pendingUrl.url,
                        spaceKey: spaceKey,
                      },
                    ]);
                  }
                },
              };
            },
            hasContextUriResolver = !!contextUriResolver,
            canResolveUrls =
              (hasContextUriResolver && providers.length > 0) || !!resolveWorkspaceUrlPreview,
            splitTextIntoUrlSegments = (text) => {
              var segments = hasContextUriResolver ? splitTextByProviderUrls(text, providers) : [];
              if (resolveWorkspaceUrlPreview) {
                segments = (
                  segments.length > 0
                    ? segments
                    : [
                        {
                          text: text,
                          isUrl: false,
                        },
                      ]
                ).flatMap((item) =>
                  item.isUrl
                    ? [item]
                    : splitTextByGoogleDriveUrls(item.text).map((item) => ({
                        text: item.text,
                        isUrl: item.isUrl,
                      }))
                );
              }
              return segments;
            },
            buildUrlNodesForText = (text, options) => {
              if (!text)
                return {
                  nodes: [],
                  hasPendingUrlNodes: false,
                  startResolutions: () => {},
                };
              if (!canResolveUrls || text.length > 2e3 || !hasNodes(editor, [replace]))
                return {
                  nodes: [$createTextNode(text)],
                  hasPendingUrlNodes: false,
                  startResolutions: () => {},
                };
              var segments = splitTextIntoUrlSegments(text);
              return segments.some((item) => item.isUrl)
                ? buildNodesFromSegments(segments, !!options?.appendTrailingSpaceIfEndsWithUrl)
                : {
                    nodes: [$createTextNode(text)],
                    hasPendingUrlNodes: false,
                    startResolutions: () => {},
                  };
            };
          editorUrlNodeBuilders.set(editor, buildUrlNodesForText);
          var unregisterPasteCommand = editor.registerCommand(
            paste,
            (event) => {
              if (!(
                event instanceof ClipboardEvent &&
                hasNodes(editor, [replace]) &&
                canResolveUrls
              ))
                return false;
              var clipboardTextUnderLimit = getClipboardTextUnderLimit(event);
              if (!clipboardTextUnderLimit) return false;
              var segments = splitTextIntoUrlSegments(clipboardTextUnderLimit);
              if (!segments.some((item) => item.isUrl)) return false;
              event.preventDefault();
              var urlsToResolve = [];
              event = new Set();
              for (var segment of segments) {
                if (!(
                  !segment.isUrl ||
                  (segment.provider &&
                    contextUriResolver &&
                    getCachedContextItemByUri(segment.provider.id, segment.text)) ||
                  event.has(segment.text)
                )) {
                  event.add(segment.text);
                  urlsToResolve.push(segment);
                }
              }
              var map = new Map(),
                map2 = new Map();
              for (let urlEntry of urlsToResolve) {
                let resolveNodes = () => {};
                segment = new Promise((resolve) => {
                  resolveNodes = resolve;
                });
                map.set(urlEntry.text, resolveNodes);
                map2.set(urlEntry.text, segment);
              }
              editor.update(() => {
                $addUpdateTag("paste");
                var editableRangeSelection = resolveEditableRangeSelection();
                if (editableRangeSelection) {
                  editableRangeSelection.insertRawText(clipboardTextUnderLimit);
                }
                $onUpdate(() => {
                  editor.update(
                    () => {
                      var urlEntries = [];
                      for (var urlSegment of segments) {
                        if (!urlSegment.isUrl) continue;
                        var provider = urlSegment.provider,
                          providerLabel = provider?.trigger || provider?.id || "",
                          cachedItem =
                            provider && contextUriResolver
                              ? getCachedContextItemByUri(provider.id, urlSegment.text)
                              : undefined;
                        if (cachedItem && provider) {
                          var uri = cachedItem.uri || urlSegment.text;
                          let resolvedScopeItem = create(codeiumCommonPb.ContextScopeItemSchema, {
                            scopeItem: {
                              case: "dynamicContext",
                              value: create(codeiumCommonPb.DynamicContextScopeItemSchema, {
                                providerLabel: providerLabel,
                                itemValue: uri,
                                itemLabel: cachedItem.label || urlSegment.text,
                                uri: uri,
                                iconUri: cachedItem.iconUri || provider.iconUri || undefined,
                                description: cachedItem.description || undefined,
                              }),
                            },
                          });
                          urlEntries.push({
                            url: urlSegment.text,
                            resolved: true,
                            createNode: () => $createContextScopeMentionNode(resolvedScopeItem),
                          });
                          continue;
                        }
                        let pendingScopeItem =
                          provider && contextUriResolver
                            ? create(codeiumCommonPb.ContextScopeItemSchema, {
                                scopeItem: {
                                  case: "dynamicContext",
                                  value: create(codeiumCommonPb.DynamicContextScopeItemSchema, {
                                    providerLabel: providerLabel,
                                    itemValue: urlSegment.text,
                                    itemLabel: urlSegment.text,
                                    uri: urlSegment.text,
                                  }),
                                },
                              })
                            : create(codeiumCommonPb.ContextScopeItemSchema, {
                                scopeItem: {
                                  case: "googleDrive",
                                  value: create(codeiumCommonPb.KnowledgeBaseScopeItemSchema, {
                                    displayName: urlSegment.text,
                                    url: urlSegment.text,
                                    displaySource: urlSegment.text,
                                    documentType: codeiumCommonPb.DocumentType.GOOGLE_DRIVE_FILE,
                                  }),
                                },
                              });
                        urlEntries.push({
                          url: urlSegment.text,
                          resolved: false,
                          createNode: () =>
                            $createContextScopeMentionNode(pendingScopeItem, {
                              resolving: "true",
                            }),
                        });
                      }
                      provider = replacePastedUrlsWithNodes(
                        urlEntries,
                        clipboardTextUnderLimit,
                        true
                      );
                      urlSegment = new Map();
                      for (providerLabel = 0; providerLabel < urlEntries.length; providerLabel++) {
                        if (urlEntries[providerLabel].resolved) continue;
                        cachedItem = provider[providerLabel];
                        if (!cachedItem) continue;
                        uri = urlEntries[providerLabel].url;
                        let pillsForUrl = urlSegment.get(uri) ?? [];
                        pillsForUrl.push({
                          key: cachedItem.node.getKey(),
                          url: uri,
                          spaceKey: cachedItem.spaceKey,
                        });
                        urlSegment.set(uri, pillsForUrl);
                      }
                      for (let unresolvedSegment of urlsToResolve) {
                        urlEntries = urlSegment.get(unresolvedSegment.text) ?? [];
                        for (let pillInfo of urlEntries) ref2.current.add(pillInfo.key);
                        map.get(unresolvedSegment.text)?.(urlEntries);
                      }
                    },
                    {
                      tag: ["history-push", "pending-pill-insert", "paste"],
                    }
                  );
                });
              });
              for (let unresolvedEntry of urlsToResolve)
                startUrlResolution(unresolvedEntry.text, unresolvedEntry.provider, () =>
                  map2.get(unresolvedEntry.text)
                );
              return true;
            },
            3
          );
          return () => {
            isMounted = false;
            if (editorUrlNodeBuilders.get(editor) === buildUrlNodesForText) {
              editorUrlNodeBuilders.delete(editor);
            }
            unregisterPasteCommand();
          };
        }
        editorUrlNodeBuilders.delete(editor);
      }, [
        editor,
        resolveWorkspaceUrlPreview,
        contextUriResolver,
        providers,
        onResolveError,
        recordError,
        logObservabilityData,
        logEvent,
      ]);
      return null;
    }
  );
  DriveLinkPlugin.displayName = "DriveLinkPlugin";
  EditableStatePlugin = ({ disabled: disabled }) => {
    var [editor] = useLexicalComposerContext();
    React.useEffect(() => {
      setEditable(editor, !disabled);
    }, [editor, disabled]);
    return null;
  };
  getCollapsedAnchor = () => {
    var selection = $getSelection();
    return $isRangeSelection(selection) && selection.isCollapsed() ? selection.anchor : null;
  };
  isEditorMultiline = (editor) => {
    if ($getRoot().getTextContent().includes("\n")) return true;
    var rootElement = editor._rootElement;
    if (!rootElement) return false;
    var firstDescendant = $getFirstDescendant($getRoot());
    editor = (firstDescendant = $isElementNode(firstDescendant)
      ? firstDescendant
      : firstDescendant?.getParent())
      ? getElementByKey(editor, firstDescendant.getKey())
      : null;
    firstDescendant = document.createRange();
    firstDescendant.selectNodeContents(editor ?? rootElement.firstElementChild ?? rootElement);
    rootElement = Array.from(firstDescendant.getClientRects()).filter((item) => item.height > 0);
    return (
      rootElement.length > 1 && rootElement[rootElement.length - 1].top >= rootElement[0].bottom - 1
    );
  };
  isEditorContentEmpty = () => {
    var firstChild = $getRoot().getFirstChild();
    return firstChild === null
      ? true
      : $isParagraphNode(firstChild) && firstChild.getNextSibling() === null
        ? firstChild
            .getChildren()
            .every(
              (item) =>
                !$isLineBreakNode(item) &&
                (!$isDecoratorNode(item) || $isGhostTextNode(item)) &&
                !/[\n\S]/.test(item.getTextContent())
            )
        : false;
  };
  isSelectionAtEditorStart = () => {
    var collapsedAnchor = getCollapsedAnchor();
    if (!collapsedAnchor || collapsedAnchor.offset !== 0) return false;
    var firstDescendant = $getFirstDescendant($getRoot());
    if (firstDescendant === null || collapsedAnchor.key === firstDescendant.getKey()) return true;
    var parent = firstDescendant.getParent();
    return (
      collapsedAnchor.type === "element" &&
      parent !== null &&
      collapsedAnchor.key === parent.getKey() &&
      collapsedAnchor.offset === getIndexWithinParent(firstDescendant)
    );
  };
  isSelectionAtEditorEnd = () => {
    var collapsedAnchor = getCollapsedAnchor();
    if (!collapsedAnchor) return false;
    var lastDescendant = getLastDescendant($getRoot());
    if (
      lastDescendant === null ||
      (collapsedAnchor.key === lastDescendant.getKey() &&
        collapsedAnchor.offset === lastDescendant.getTextContentSize())
    )
      return true;
    var parent = lastDescendant.getParent();
    return (
      collapsedAnchor.type === "element" &&
      parent !== null &&
      collapsedAnchor.key === parent.getKey() &&
      collapsedAnchor.offset === getIndexWithinParent(lastDescendant) + 1
    );
  };
  IME_COMPOSITION_INPUT_TYPES = new Set(["insertCompositionText", "deleteCompositionText"]);
  NON_COMPOSING_INPUT_TYPES = new Set(["insertText", "insertReplacementText", "insertFromPaste"]);
  EditorKeybindingsPlugin = ({ onEnter: onEnter, onEscape: onEscape, onKeyDown: onKeyDown }) => {
    var [editor] = useLexicalComposerContext(),
      ref = React.useRef(false);
    React.useEffect(() => {
      var unregisterEnter = editor.registerCommand(
          KEY_ENTER_COMMAND,
          (event) => {
            if (!event) return false;
            if (isImeComposing(event, editor, ref.current)) return true;
            var shiftKey = event.shiftKey && (event.metaKey || event.ctrlKey);
            if (event.shiftKey && !shiftKey) return false;
            event.preventDefault();
            onEnter(event, editor);
            return true;
          },
          1
        ),
        unregisterEscape = editor.registerCommand(
          KEY_ESCAPE_COMMAND,
          (event) =>
            isImeComposing(event, editor, ref.current)
              ? true
              : onEscape
                ? (onEscape(event, editor) ?? true)
                : false,
          1
        ),
        unregisterKeyDown = editor.registerCommand(
          KEY_DOWN_COMMAND,
          (event) =>
            isImeComposing(event, editor, ref.current)
              ? false
              : (onKeyDown?.(event, editor) ?? false),
          1
        );
      return () => {
        unregisterEnter();
        unregisterEscape();
        unregisterKeyDown();
      };
    }, [editor, onEnter, onEscape, onKeyDown]);
    React.useEffect(() => {
      var onCompositionStart = () => {
          ref.current = true;
        },
        onCompositionEnd = () => {
          ref.current = false;
        },
        onBeforeInput = (event) => {
          var _rootElement = editor._rootElement;
          if (!(
            event.defaultPrevented ||
            (event.target !== _rootElement &&
              event.target instanceof Element &&
              event.target.closest("input, textarea, select") !== null)
          )) {
            if (IME_COMPOSITION_INPUT_TYPES.has(event.inputType)) {
              ref.current = true;
            } else {
              if (!event.isComposing && NON_COMPOSING_INPUT_TYPES.has(event.inputType)) {
                ref.current = false;
              }
            }
          }
        },
        onRootKeyDown = (event) => {
          if (isImeComposing(event, editor, ref.current)) {
            event.stopPropagation();
          }
        },
        unregisterRootListener = editor.registerRootListener((rootElement, prevRootElement) => {
          if (prevRootElement) {
            prevRootElement.removeEventListener("compositionstart", onCompositionStart);
            prevRootElement.removeEventListener("compositionupdate", onCompositionStart);
            prevRootElement.removeEventListener("compositionend", onCompositionEnd);
            prevRootElement.removeEventListener("blur", onCompositionEnd);
            prevRootElement.removeEventListener("beforeinput", onBeforeInput, true);
            prevRootElement.removeEventListener("keydown", onRootKeyDown);
          }
          ref.current = false;
          if (rootElement) {
            rootElement.addEventListener("compositionstart", onCompositionStart);
            rootElement.addEventListener("compositionupdate", onCompositionStart);
            rootElement.addEventListener("compositionend", onCompositionEnd);
            rootElement.addEventListener("blur", onCompositionEnd);
            rootElement.addEventListener("beforeinput", onBeforeInput, true);
            rootElement.addEventListener("keydown", onRootKeyDown);
          }
        }),
        unregisterImeKeyDown = editor.registerCommand(
          KEY_DOWN_COMMAND,
          (event) => {
            if (!event.defaultPrevented && !event.isComposing && !ref.current) return false;
            event.stopPropagation();
            return true;
          },
          -4
        ),
        unregisterMoveToStart = editor.registerCommand(MOVE_TO_START, handleMoveToStart, 1),
        unregisterMoveToEnd = editor.registerCommand(MOVE_TO_END, handleMoveToEnd, 1),
        unregisterNavigationKeyDown = editor.registerCommand(
          KEY_DOWN_COMMAND,
          (event) => {
            if (isImeComposing(event, editor, ref.current)) event = false;
            else {
              var handled;
              if (
                !(handled =
                  isMacOS() ||
                  event.ctrlKey ||
                  event.metaKey ||
                  event.altKey ||
                  (event.key !== "Home" && event.key !== "End") ||
                  isEditorContentEmpty()
                    ? false
                    : handleLineBoundaryKey(event, event.key === "Home"))
              ) {
                handled =
                  isMacOS() || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")
                    ? false
                    : handleCtrlWordArrowKey(event, event.key === "ArrowLeft");
              }
              event = handled;
            }
            return event;
          },
          1
        );
      return () => {
        unregisterRootListener();
        unregisterImeKeyDown();
        unregisterMoveToStart();
        unregisterMoveToEnd();
        unregisterNavigationKeyDown();
      };
    }, [editor]);
    return null;
  };
  BULLET_LIST_TRIGGER_REGEX = /^[-*+\u2022][ \u00A0]$/;
  ORDERED_LIST_TRIGGER_REGEX = /^([1-9]\d{0,2})\.[ \u00A0]$/;
  isContentListItemNode = (node) => $isListItemNode(node) && !$isListNode(node.getFirstChild());
  hasRangeOrNodeSelection = () => {
    var selection = $getSelection();
    return $isRangeSelection(selection) || $isNodeSelection(selection);
  };
  isListItemEffectivelyEmpty = (node, ignoreWhitespace = false) =>
    isContentListItemNode(node) &&
    node.getChildren().every((item) => {
      if ($isGhostTextNode(item) || (ignoreWhitespace && $isLineBreakNode(item))) return true;
      item = $isTextNode(item) ? item.getTextContent() : null;
      return item !== null && (ignoreWhitespace ? !/\S/.test(item) : !item);
    });
  canIndentListItem = (node) => isContentListItemNode(node) && node.getIndent() < 8;
  hasNonGhostContent = (node) =>
    !$isGhostTextNode(node) &&
    ($isElementNode(node)
      ? node.getChildren().some(hasNonGhostContent)
      : !$isTextNode(node) || node.getTextContentSize() > 0);
  markListsDirty = (node) => {
    if ($isElementNode(node)) {
      if ($isListNode(node)) {
        node.markDirty();
      }
      for (let child of node.getChildren()) markListsDirty(child);
    }
  };
  findFirstLeafListItem = (node) => {
    if (isContentListItemNode(node)) return node;
    if (!$isElementNode(node)) return null;
    for (let child of node.getChildren()) if ((node = findFirstLeafListItem(child))) return node;
    return null;
  };
  isTopLevelListNode = (node) => $isListNode(node) && root(node.getParent());
  InlineCompletionPlugin = ({ disabled: disabled, cascadeId: cascadeId }) => {
    var [editor] = useLexicalComposerContext(),
      {
        getAgentInputCompletion: getAgentInputCompletion,
        sendAgentInputCompletionFeedback: sendAgentInputCompletionFeedback,
      } = useAgentServiceContext(),
      ref = React.useRef(""),
      current = React.useCallback((current) => {
        ref.current = current;
      }, []),
      ref2 = React.useRef(null),
      delayer = React.useMemo(() => new Delayer(50), []),
      ref3 = React.useRef(null),
      ref4 = React.useRef(null),
      ref5 = React.useRef(null),
      ref6 = React.useRef(null),
      ref7 = React.useRef(null),
      getCursorOffset = React.useCallback(
        () => editor.getEditorState().read(getCursorTextOffset),
        [editor]
      ),
      getContentText = React.useCallback(() => {
        var content = "";
        editor.getEditorState().read(() => {
          var rootNode = $getRoot(),
            ghostNodeKey = ref2.current;
          if (ghostNodeKey) {
            rootNode = collectTextAroundNode(rootNode, ghostNodeKey);
            content = rootNode.before + rootNode.after;
          } else {
            content = rootNode.getTextContent();
          }
        });
        return content;
      }, [editor]),
      current2 = React.useCallback(
        (feedback) => {
          var completionMeta = ref4.current;
          if (completionMeta && sendAgentInputCompletionFeedback) {
            var durationMs = Date.now() - completionMeta.startTime;
            sendAgentInputCompletionFeedback(
              create(SendInputCompletionFeedbackRequestSchema, {
                completionId: completionMeta.id,
                feedback: feedback,
                durationMs: BigInt(durationMs),
                outputTextId: completionMeta.outputTextId,
              })
            ).catch((error) => {
              console.error("[Agent Input Completion]: sendFeedback error:", error);
            });
            ref4.current = null;
          }
        },
        [sendAgentInputCompletionFeedback]
      ),
      current3 = React.useCallback(() => {
        if (ref.current) {
          current("");
          removeGhostTextCompletion(editor, ref2.current);
          ref2.current = null;
        }
      }, [editor, current]),
      ref8 = React.useRef(current2);
    ref8.current = current2;
    var ref9 = React.useRef(current3);
    ref9.current = current3;
    var currentRef = React.useRef(current);
    currentRef.current = current;
    var dismissCompletion = React.useCallback(() => {
        delayer.cancel();
        if (ref3.current) {
          ref3.current.abort();
          ref3.current = null;
        }
        current3();
      }, [delayer, current3]),
      acceptCompletion = React.useCallback(() => {
        delayer.cancel();
        if (ref3.current) {
          ref3.current.abort();
          ref3.current = null;
        }
        if (ref.current) {
          current2(1);
          var completionText = ref.current;
          current("");
          commitGhostTextCompletion(editor, ref2.current, completionText);
          ref2.current = null;
        }
      }, [delayer, editor, current2, current]);
    React.useEffect(() => {
      var unregisterTabCommand = editor.registerCommand(
          KEY_TAB_COMMAND,
          (event) => {
            if (
              !ref.current ||
              event.shiftKey ||
              editor.getEditorState().read(shouldTabIndentListItem)
            )
              return false;
            event.preventDefault();
            event.stopPropagation();
            acceptCompletion();
            return true;
          },
          4
        ),
        unregisterEscapeCommand = editor.registerCommand(
          KEY_ESCAPE_COMMAND,
          (event) => {
            if (!ref.current) return false;
            event.preventDefault();
            event.stopPropagation();
            dismissCompletion();
            current2(2);
            return true;
          },
          4
        );
      return () => {
        unregisterTabCommand();
        unregisterEscapeCommand();
      };
    }, [editor, acceptCompletion, dismissCompletion, current2]);
    React.useEffect(() => {
      if (!disabled) {
        var rootElement = null,
          cleanupTouchListeners = null,
          resetTouchTracking = () => {
            cleanupTouchListeners?.();
            cleanupTouchListeners = null;
          },
          onTouchStart = (event) => {
            resetTouchTracking();
            var targetElement = rootElement;
            if (targetElement && ref.current && editor._editable && event.touches.length === 1) {
              var startTouch = event.touches[0];
              event = startTouch.target ?? event.target;
              if (event instanceof Node && targetElement.contains(event)) {
                var defaultView = targetElement.ownerDocument.defaultView ?? window;
                targetElement =
                  (ref2.current ? getElementByKey(editor, ref2.current) : null) ??
                  (event instanceof Element ? event : (event.parentElement ?? targetElement));
                var rtlMultiplier =
                    defaultView.getComputedStyle(targetElement).direction === "rtl" ? -1 : 1,
                  startTime = Date.now(),
                  clientX = startTouch.clientX,
                  clientY = startTouch.clientY,
                  lastDeltaX = 0,
                  maxDeltaX = 0,
                  isSwiping = false,
                  findTouch = (touches) => {
                    for (let Z = 0; Z < touches.length; Z++) {
                      let touch = touches[Z];
                      if (
                        touch.identifier === startTouch.identifier &&
                        touch.target === startTouch.target
                      )
                        return touch;
                    }
                  },
                  onTouchMove = (moveEvent) => {
                    if (ref.current && moveEvent.touches.length === 1) {
                      var activeTouch = findTouch(moveEvent.touches);
                      if (activeTouch) {
                        var deltaX = (activeTouch.clientX - clientX) * rtlMultiplier;
                        activeTouch = activeTouch.clientY - clientY;
                        if (!isSwiping) {
                          if (Math.hypot(deltaX, activeTouch) < 11) {
                            if (Date.now() - startTime > 450) {
                              resetTouchTracking();
                            }
                            return;
                          }
                          if (
                            Date.now() - startTime > 450 ||
                            deltaX <= 2 * Math.abs(activeTouch) ||
                            moveEvent.defaultPrevented
                          ) {
                            resetTouchTracking();
                            return;
                          }
                          isSwiping = true;
                        }
                        if (moveEvent.cancelable) {
                          moveEvent.preventDefault();
                        }
                        lastDeltaX = deltaX;
                        maxDeltaX = Math.max(maxDeltaX, deltaX);
                      } else resetTouchTracking();
                    } else resetTouchTracking();
                  },
                  onTouchEnd = (endEvent) => {
                    if (!findTouch(endEvent.touches)) {
                      var wasSwiping = isSwiping,
                        changedTouch = findTouch(endEvent.changedTouches);
                      resetTouchTracking();
                      if (
                        ref.current &&
                        editor._editable &&
                        (changedTouch || !(endEvent.changedTouches.length > 0))
                      ) {
                        var finalDeltaX = lastDeltaX;
                        if (wasSwiping) {
                          if (changedTouch) {
                            finalDeltaX = (changedTouch.clientX - clientX) * rtlMultiplier;
                            maxDeltaX = Math.max(maxDeltaX, finalDeltaX);
                          }
                        } else {
                          if (!changedTouch || endEvent.defaultPrevented) return;
                          wasSwiping = (changedTouch.clientX - clientX) * rtlMultiplier;
                          changedTouch = changedTouch.clientY - clientY;
                          if (
                            Date.now() - startTime > 450 ||
                            wasSwiping <= 2 * Math.abs(changedTouch)
                          )
                            return;
                          maxDeltaX = finalDeltaX = wasSwiping;
                        }
                        if (maxDeltaX >= 32 && maxDeltaX - finalDeltaX <= 16) {
                          if (endEvent.cancelable) {
                            endEvent.preventDefault();
                          }
                          acceptCompletion();
                        }
                      }
                    }
                  },
                  onTouchCancel = (cancelEvent) => {
                    if (!findTouch(cancelEvent.touches)) {
                      resetTouchTracking();
                    }
                  },
                  onContextMenu = () => {
                    resetTouchTracking();
                  };
                defaultView.addEventListener("touchmove", onTouchMove, {
                  passive: false,
                });
                defaultView.addEventListener("touchend", onTouchEnd, {
                  passive: false,
                });
                defaultView.addEventListener("touchcancel", onTouchCancel);
                defaultView.addEventListener("contextmenu", onContextMenu, true);
                cleanupTouchListeners = () => {
                  defaultView.removeEventListener("touchmove", onTouchMove);
                  defaultView.removeEventListener("touchend", onTouchEnd);
                  defaultView.removeEventListener("touchcancel", onTouchCancel);
                  defaultView.removeEventListener("contextmenu", onContextMenu, true);
                };
              }
            }
          },
          unregisterRootListener = editor.registerRootListener((nextRoot, prevRoot) => {
            resetTouchTracking();
            if (prevRoot) {
              prevRoot.removeEventListener("touchstart", onTouchStart);
            }
            if ((rootElement = nextRoot)) {
              nextRoot.addEventListener("touchstart", onTouchStart);
            }
          });
        return () => {
          resetTouchTracking();
          if (rootElement) {
            rootElement.removeEventListener("touchstart", onTouchStart);
            rootElement = null;
          }
          unregisterRootListener();
        };
      }
    }, [editor, disabled, acceptCompletion]);
    React.useEffect(() => {
      async function requestCompletion(completionId, content, cursor, abortController, startTime) {
        try {
          let agentInputCompletion = await getAgentInputCompletion(
            create(GetInputCompletionRequestSchema, {
              completionId: completionId,
              cascadeId: cascadeId,
              content: content,
              cursor: cursor,
            }),
            {
              signal: abortController.signal,
            }
          );
          if (
            !abortController.signal.aborted &&
            agentInputCompletion &&
            agentInputCompletion.replacement &&
            agentInputCompletion.startOffset == agentInputCompletion.endOffset &&
            agentInputCompletion.startOffset == cursor &&
            getContentText() == content &&
            getCursorOffset() == cursor
          ) {
            ref8.current(3);
            currentRef.current(agentInputCompletion.replacement);
            var text =
                content.slice(0, cursor) + agentInputCompletion.replacement + content.slice(cursor),
              id = ref7.current && ref7.current.text === text ? ref7.current.id : generateUuid();
            ref7.current = {
              text: text,
              id: id,
            };
            ref4.current = {
              id: completionId,
              startTime: startTime,
              outputTextId: id,
            };
            ref2.current = upsertGhostTextCompletion(
              editor,
              ref2.current,
              agentInputCompletion.replacement
            );
          }
        } catch (error) {
          undefined;
          if (!abortController.signal.aborted) {
            console.error("[Agent Input Completion]: getAgentInputCompletion error:", error);
            ref8.current(3);
            ref9.current();
          }
        }
      }
      if (!disabled && getAgentInputCompletion) {
        var unregisterUpdateListener = editor.registerUpdateListener(() => {
          var current = getContentText(),
            current2 = getCursorOffset(),
            prevContent = ref5.current,
            prevCursor = ref6.current;
          ref5.current = current;
          ref6.current = current2;
          var ghostKey = ref2.current;
          if (
            ref.current &&
            ghostKey &&
            !editor.getEditorState().read(() => $getNodeByKey(ghostKey)?.isAttached() ?? false)
          ) {
            ref8.current(3);
            currentRef.current("");
            ref2.current = null;
          }
          if (prevContent != null && prevContent === current) {
            if (ref.current && prevCursor !== null && prevCursor !== current2) {
              ref8.current(3);
              ref9.current();
            }
          } else {
            if (ref.current && prevContent != null && prevCursor != null) {
              if (
                (prevContent = consumeTypedCompletionPrefix(
                  prevContent,
                  prevCursor,
                  current,
                  current2,
                  ref.current
                ))
              ) {
                currentRef.current(prevContent);
                ref2.current = upsertGhostTextCompletion(editor, ref2.current, prevContent);
              } else {
                ref8.current(3);
                ref9.current();
              }
            }
            if (prevCursor == null || current2 > prevCursor) {
              if (ref3.current) {
                ref3.current.abort();
                ref3.current = null;
              }
              delayer.trigger(() => {
                var abortController = new AbortController();
                ref3.current = abortController;
                var completionId = generateUuid();
                requestCompletion(completionId, current, current2, abortController, Date.now());
              });
            }
          }
        });
        return () => {
          unregisterUpdateListener();
          delayer.cancel();
          if (ref3.current) {
            ref3.current.abort();
            ref3.current = null;
          }
        };
      }
    }, [
      editor,
      disabled,
      cascadeId,
      getContentText,
      getCursorOffset,
      delayer,
      getAgentInputCompletion,
    ]);
    return null;
  };
  SplitBeforeInlineDecoratorPlugin = () => {
    var [editor] = useLexicalComposerContext();
    React.useEffect(() => {
      var unregisterParagraphTransform = registerNodeTransform(
        editor,
        ParagraphNode,
        splitLineBreakBeforeDecorator
      );
      return hasNodes(editor, [ListItemNode])
        ? mergeRegister(
            unregisterParagraphTransform,
            registerNodeTransform(editor, ListItemNode, splitLineBreakBeforeDecorator)
          )
        : unregisterParagraphTransform;
    }, [editor]);
    return null;
  };
  EditorRefPlugin = ({ onMount: onMount, editorRef: editorRef }) => {
    var lexicalComposerContext = useLexicalComposerContext(),
      [hasMounted, setHasMounted] = React.useState(false);
    React.useEffect(() => {
      if (editorRef) {
        editorRef.current = lexicalComposerContext[0];
      }
    }, [lexicalComposerContext, editorRef]);
    React.useEffect(() => {
      if (!hasMounted) {
        onMount?.(lexicalComposerContext[0]);
        setHasMounted(true);
      }
    }, [lexicalComposerContext, onMount, hasMounted]);
    return null;
  };
  HTTP_OR_MAILTO_REGEX = /^(https?:|mailto:)/i;
  HTML_ANCHOR_TAG_REGEX = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
  HTML_HREF_ATTR_REGEX = /(?:^|\s)href\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s">]+))/i;
  CLOSING_BLOCK_TAG_REGEX =
    /<\/(?:p|div|section|article|header|footer|main|aside|figure|figcaption|li|ul|ol|dl|dt|dd|h[1-6]|blockquote|pre|tr|td|th|table|caption|address)\s*>/gi;
  OPENING_LIST_TAG_REGEX = /<(?:ul|ol|li)\b[^>]*>/gi;
  HTML_BR_TAG_REGEX = /<br\s*\/?>/gi;
  HTML_COMMENT_REGEX = /\x3c!--[\s\S]*?--\x3e/g;
  HTML_TAG_REGEX = /<[^>]+>/g;
  NAMED_HTML_ENTITIES = new Map([
    ["amp", "&"],
    ["lt", "<"],
    ["gt", ">"],
    ["quot", '"'],
    ["apos", "'"],
    ["nbsp", "\u00a0"],
    ["copy", "\u00a9"],
    ["reg", "\u00ae"],
    ["trade", "\u2122"],
    ["mdash", "\u2014"],
    ["ndash", "\u2013"],
    ["hellip", "\u2026"],
    ["lsquo", "\u2018"],
    ["rsquo", "\u2019"],
    ["ldquo", "\u201c"],
    ["rdquo", "\u201d"],
  ]);
  clipboardSanitizerBuilder = allowStyleAttributes(new HtmlSanitizerBuilder());
  clipboardGlobalAttrsWithId = new Set(
    clipboardSanitizerBuilder.JSC$7842_sanitizerTable.allowedGlobalAttributes
  );
  clipboardGlobalAttrsWithId.add("id");
  clipboardSanitizerBuilder.JSC$7842_sanitizerTable = new SanitizerTable(
    clipboardSanitizerBuilder.JSC$7842_sanitizerTable.allowedElements,
    clipboardSanitizerBuilder.JSC$7842_sanitizerTable.elementPolicies,
    clipboardGlobalAttrsWithId,
    clipboardSanitizerBuilder.JSC$7842_sanitizerTable.globalAttributePolicies,
    clipboardSanitizerBuilder.JSC$7842_sanitizerTable.globallyAllowedAttributePrefixes
  );
  clipboardAriaGlobalAttrs = new Set(
    clipboardSanitizerBuilder.JSC$7842_sanitizerTable.allowedGlobalAttributes
  );
  clipboardAriaGlobalAttrs
    .add("aria-activedescendant")
    .add("aria-controls")
    .add("aria-labelledby")
    .add("aria-owns")
    .add("for")
    .add("list");
  clipboardSanitizerBuilder.JSC$7842_sanitizerTable = new SanitizerTable(
    clipboardSanitizerBuilder.JSC$7842_sanitizerTable.allowedElements,
    clipboardSanitizerBuilder.JSC$7842_sanitizerTable.elementPolicies,
    clipboardAriaGlobalAttrs,
    clipboardSanitizerBuilder.JSC$7842_sanitizerTable.globalAttributePolicies,
    clipboardSanitizerBuilder.JSC$7842_sanitizerTable.globallyAllowedAttributePrefixes
  );
  clipboardHtmlSanitizer = allowClassAttributes(clipboardSanitizerBuilder).build();
  clipboardEventTimeout = null;
  CLIPBOARD_MIME_SERIALIZERS = [
    ["text/html", $getHtmlContent],
    ["application/x-lexical-editor", $getLexicalContent],
  ];
  $exportMimeType = {
    "application/x-lexical-editor": [
      (selection, fallback) =>
        selection ? $getLexicalContent(getActiveEditor(), selection) : fallback(),
    ],
    "text/html": [
      (selection, fallback) =>
        selection ? $getHtmlContent(getActiveEditor(), selection) : fallback(),
    ],
    "text/plain": [(selection, fallback) => (selection ? selection.getTextContent() : fallback())],
  };
  GetClipboardDataExtension = {
    build(a, config) {
      return config.$exportMimeType;
    },
    config: {
      $exportMimeType: $exportMimeType,
    },
    mergeConfig($exportMimeType, overrideConfig) {
      var mergedConfig = shallowMergeConfig($exportMimeType, overrideConfig);
      if (overrideConfig.$exportMimeType) {
        $exportMimeType = {
          ...$exportMimeType.$exportMimeType,
        };
        for (let [mimeType, handlers] of Object.entries(overrideConfig.$exportMimeType)) {
          overrideConfig = mimeType;
          let mimeHandlers = handlers;
          if (mimeHandlers) {
            let existingHandlers = $exportMimeType[overrideConfig];
            $exportMimeType[overrideConfig] = existingHandlers
              ? [...existingHandlers, ...mimeHandlers]
              : mimeHandlers;
          }
        }
        mergedConfig.$exportMimeType = $exportMimeType;
      }
      return mergedConfig;
    },
    name: "@lexical/clipboard/GetClipboardData",
  };
  priority = {
    "application/x-lexical-editor": 0,
    "text/html": 10,
    "text/plain": 20,
    "text/uri-list": 30,
  };
  importPlainTextToSelection = (text, selection) => {
    if (!$isRangeSelection(selection)) {
      selection.insertRawText(text);
      return true;
    }
    if (selection !== $getSelection()) {
      $setSelection(selection);
    }
    var withRangeSelection = (callback) => {
      var currentSelection = $getSelection();
      if ($isRangeSelection(currentSelection)) {
        callback(currentSelection);
      }
    };
    visitPlainTextTokens(text, {
      linebreak: () => withRangeSelection((rangeSelection) => insertParagraph(rangeSelection)),
      tab: () =>
        withRangeSelection((rangeSelection) =>
          rangeSelection.insertNodes([$applyNodeReplacement(new TabNode())])
        ),
      text: (tokenText) =>
        withRangeSelection((rangeSelection) => rangeSelection.insertText(tokenText)),
    });
    return true;
  };
  $importMimeType = {
    "application/x-lexical-editor": [
      (data, selection, fallback) => {
        try {
          let activeEditor = getActiveEditor(),
            parsed = JSON.parse(data);
          if (
            parsed &&
            parsed.namespace === activeEditor._config.namespace &&
            Array.isArray(parsed.nodes)
          ) {
            var nodes = parsed.nodes;
            data = [];
            for (let serializedNode of nodes)
              data.push($parseSerializedNodeImpl(serializedNode, getActiveEditor()._nodes));
            $insertGeneratedNodes(activeEditor, data, selection);
            return true;
          }
        } catch (error) {
          console.error(error);
        }
        return fallback();
      },
    ],
    "text/html": [
      (data, selection, fallback) => {
        try {
          let activeEditor = getActiveEditor();
          var d = new DOMParser();
          let doc = domParserParseFromString(d, clipboardHtmlSanitizer.sanitize(data), "text/html");
          $inlineStylesFromStyleSheets(doc);
          let childNodes = isDOMDocumentNode(doc) ? doc.body.childNodes : doc.childNodes;
          data = [];
          d = [];
          for (let domNode of childNodes)
            if (!IGNORE_TAGS.has(domNode.nodeName)) {
              let lexicalNodes = $createNodesFromDOM(domNode, activeEditor, d, false);
              if (lexicalNodes !== null)
                for (let lexicalNode of lexicalNodes) data.push(lexicalNode);
            }
          for (let artificialNode of d) {
            if (
              artificialNode.getParent() &&
              artificialNode.getNextSibling() instanceof ArtificialNode__DO_NOT_USE
            )
              artificialNode.insertAfter($createLineBreakNode());
          }
          for (let artificialNode of d) {
            let parent = artificialNode.getParent();
            if (parent) {
              parent.splice(getIndexWithinParent(artificialNode), 1, artificialNode.getChildren());
            }
          }
          $insertGeneratedNodes(activeEditor, data, selection);
          return true;
        } catch (error) {
          console.error(error);
          return fallback();
        }
      },
    ],
    "text/plain": [importPlainTextToSelection],
    "text/uri-list": [importPlainTextToSelection],
  };
  defaultClipboardImportOutput = {
    $importMimeType: $importMimeType,
    $insertDataTransfer: (dataTransfer, selection) =>
      insertDataTransferByMime(
        {
          $importMimeType: $importMimeType,
          priority: priority,
        },
        dataTransfer,
        selection
      ),
    priority: priority,
  };
  ClipboardImportExtension = {
    build: (a, config) => ({
      $importMimeType: config.$importMimeType,
      $insertDataTransfer: (dataTransfer, selection) =>
        insertDataTransferByMime(config, dataTransfer, selection),
      priority: config.priority,
    }),
    config: {
      $importMimeType: $importMimeType,
      priority: priority,
    },
    mergeConfig(baseConfig, overrideConfig) {
      var mergedConfig = shallowMergeConfig(baseConfig, overrideConfig);
      if (overrideConfig.$importMimeType) {
        let $importMimeType = {
          ...baseConfig.$importMimeType,
        };
        for (let [key, value] of Object.entries(overrideConfig.$importMimeType)) {
          let mimeType = key,
            handlers = value;
          if (handlers) {
            let existingHandlers = $importMimeType[mimeType];
            $importMimeType[mimeType] = existingHandlers
              ? [...existingHandlers, ...handlers]
              : handlers;
          }
        }
        mergedConfig.$importMimeType = $importMimeType;
      }
      if (overrideConfig.priority) {
        mergedConfig.priority = {
          ...baseConfig.priority,
          ...overrideConfig.priority,
        };
      }
      return mergedConfig;
    },
    name: "@lexical/clipboard/Import",
  };
  lastCopiedLexicalList = null;
  MENTION_NODE_TYPES = new Set([
    "contextScopeItemMention",
    replace.getType(),
    "context-scope-item-mention",
    "beautiful-mention",
  ]);
  expandNodeBuilders = (builders, b) => builders.flatMap((item) => item(b));
  normalizeListIndex = (index) =>
    typeof index === "number" && Number.isFinite(index) ? Math.max(1, Math.trunc(index)) : 1;
  hasMentionNodeSupport = (editor) =>
    editor.hasNode(replace) || editor.hasNode(ContextScopeMentionNode);
  startsWithNestedList = (node) => {
    node = node.getFirstChild();
    return $isListItemNode(node) && $isListNode(node.getFirstChild());
  };
  ClipboardPastePlugin = ({ onMediaPaste: onMediaPaste, forcePlainText: forcePlainText }) => {
    var [editor] = useLexicalComposerContext(),
      buildBindings = useBuildBindings(),
      latestRef4 = useLatestRef4(buildBindings?.critique?.parseClUrl),
      latestRef42 = useLatestRef4(buildBindings?.corpHost?.gerritUrlMatcher),
      latestRef43 = useLatestRef4(onMediaPaste),
      latestRef44 = useLatestRef4(useRecordError());
    React.useEffect(() => {
      var isPlainTextPaste = false,
        timeoutId,
        weakMap = new WeakMap(),
        parseClipboardPayload = (event, payload) => {
          if (!payload) return null;
          if (weakMap.has(event)) return weakMap.get(event) ?? null;
          payload = parseJsonObject(payload);
          weakMap.set(event, payload);
          return payload;
        },
        resetPlainTextPaste = () => {
          isPlainTextPaste = false;
          if (timeoutId !== undefined) {
            clearTimeout(timeoutId);
            timeoutId = undefined;
          }
        },
        unregisterKeyDown = editor.registerCommand(
          KEY_DOWN_COMMAND,
          (event) => {
            resetPlainTextPaste();
            if (
              matchesKeyAndModifiers(event, "v", {
                shiftKey: true,
                ctrlKey: !metaKey,
                metaKey: metaKey,
              })
            ) {
              isPlainTextPaste = true;
              timeoutId = setTimeout(() => {
                isPlainTextPaste = false;
                timeoutId = undefined;
              }, 0);
            }
            return false;
          },
          4
        ),
        unregisterBlur = editor.registerCommand(
          blur,
          () => {
            resetPlainTextPaste();
            return false;
          },
          4
        ),
        unregisterListCopyCut = registerListCopyCutHandlers(editor, (error) => {
          latestRef44.current(uiErrorIds.LIST_CLIPBOARD_COPY_FAILED, error);
        }),
        unregisterPaste = editor.registerCommand(
          paste,
          (event) => {
            var dataTransfer = getPasteOrDropDataTransfer(event);
            if (!dataTransfer) return false;
            var C = isPlainTextPaste;
            resetPlainTextPaste();
            var data = dataTransfer.getData("text/plain");
            if (C) {
              if (!data) return false;
              event.preventDefault();
              editor.update(
                () => {
                  var orCreatePasteSelection = getOrCreatePasteSelection();
                  if (orCreatePasteSelection) {
                    orCreatePasteSelection.insertRawText(data);
                  }
                },
                {
                  tag: "paste",
                }
              );
              return true;
            }
            var fileItem = Array.from(dataTransfer.items || []);
            C = dataTransfer.getData("text/html");
            if (
              (fileItem = fileItem.find(
                (item) => item.kind === "file" && !item.webkitGetAsEntry?.()?.isDirectory
              )) &&
              latestRef43.current &&
              (event.preventDefault(), latestRef43.current(fileItem), !data && !C)
            )
              return true;
            dataTransfer = resolveLexicalClipboardPayload(
              dataTransfer.getData("application/x-lexical-editor"),
              data
            );
            dataTransfer = parseClipboardPayload(event, dataTransfer);
            var listPasteNodeBuilders = buildListPasteNodeBuilders(dataTransfer, editor),
              hasMentionSupport = hasMentionNodeSupport(editor),
              collectedMentions = collectMentionItemsFromJson(
                listPasteNodeBuilders ? null : dataTransfer
              );
            if (collectedMentions.hasResolvingNodes && collectedMentions.items.length === 0)
              return false;
            dataTransfer = Array.isArray(dataTransfer?.nodes);
            var hasScopeItemLinks = !!(
              hasMentionSupport &&
              (!dataTransfer || collectedMentions.items.length > 0) &&
              data &&
              hasScopeItemLink(data)
            );
            dataTransfer = hasMentionSupport && collectedMentions.items.length > 0;
            if (listPasteNodeBuilders || hasScopeItemLinks || dataTransfer) {
              event.preventDefault();
              editor.update(() => {
                $addUpdateTag("paste");
                var orCreatePasteSelection = getOrCreatePasteSelection();
                if (orCreatePasteSelection)
                  try {
                    let remainingMentions = [...collectedMentions.items],
                      nodesToInsert = [],
                      resolutionCallbacks = [],
                      hasPendingUrls = false,
                      remainingUrlBudget = 2e3,
                      buildTextOrUrlNodes = (segment, appendTrailingSpaceIfEndsWithUrl) =>
                        segment.includes("://") && (remainingUrlBudget -= segment.length) >= 0
                          ? ((segment = buildEditorUrlNodes(editor, segment, {
                              appendTrailingSpaceIfEndsWithUrl: appendTrailingSpaceIfEndsWithUrl,
                            })),
                            segment.hasPendingUrlNodes && (hasPendingUrls = true),
                            resolutionCallbacks.push(segment.startResolutions),
                            segment.nodes)
                          : segment
                            ? [$createTextNode(segment)]
                            : [],
                      splitLinesToNodes = (text, appendTrailingSpace) => {
                        if (!text.includes("\n"))
                          return buildTextOrUrlNodes(text, appendTrailingSpace);
                        var lines = text.split("\n");
                        return lines.flatMap((item, index) => [
                          ...(index > 0 ? [$createLineBreakNode()] : []),
                          ...buildTextOrUrlNodes(
                            item,
                            appendTrailingSpace && index === lines.length - 1
                          ),
                        ]);
                      },
                      appendTextNodes = (text, appendTrailingSpace) => {
                        nodesToInsert.push(...splitLinesToNodes(text, appendTrailingSpace));
                      };
                    var M = (data, appendTrailingSpace) => {
                      if (!data) return [];
                      if (!hasMentionSupport) return splitLinesToNodes(data, appendTrailingSpace);
                      var tokens = tokenizeScopeItemLinks(data, {
                        parseCritiqueClUrl: latestRef4.current,
                        gerritUrlMatcher: latestRef42.current,
                      });
                      return tokens.flatMap((item, index) => {
                        if (item.type === "text")
                          return splitLinesToNodes(
                            item.content,
                            appendTrailingSpace && index === tokens.length - 1
                          );
                        var markdown = formatScopeItemMarkdown(item.scopeItem);
                        index = remainingMentions.findIndex(
                          (item) => formatScopeItemMarkdown(item) === markdown
                        );
                        item = index >= 0 ? remainingMentions.splice(index, 1)[0] : item.scopeItem;
                        return [$createContextScopeMentionNode(item)];
                      });
                    };
                    if (listPasteNodeBuilders) {
                      let buildTextNodes = (text) => buildTextOrUrlNodes(text, false);
                      nodesToInsert.push(
                        ...listPasteNodeBuilders.map((item) => item(buildTextNodes))
                      );
                    } else if (data && hasScopeItemLinks) nodesToInsert.push(...M(data, true));
                    else if (data && remainingMentions.length > 0) {
                      M = 0;
                      for (var scopeItem of remainingMentions) {
                        let markdown = formatScopeItemMarkdown(scopeItem),
                          matchIndex = markdown ? data.indexOf(markdown, M) : -1;
                        if (matchIndex >= M) {
                          if (matchIndex > M) {
                            appendTextNodes(data.slice(M, matchIndex), false);
                          }
                          nodesToInsert.push($createContextScopeMentionNode(scopeItem));
                          M = matchIndex + markdown.length;
                        } else {
                          nodesToInsert.push($createContextScopeMentionNode(scopeItem));
                        }
                      }
                      if (M < data.length) {
                        appendTextNodes(data.slice(M), true);
                      }
                    } else
                      for (let mentionItem of remainingMentions)
                        nodesToInsert.push($createContextScopeMentionNode(mentionItem));
                    let unresolvedUris = collectedMentions.resolvingUris.filter(
                      (resolvingUri) => !data || !data.includes(resolvingUri)
                    );
                    unresolvedUris.forEach((item, index) => {
                      if (nodesToInsert.length > 0) {
                        appendTextNodes(" ", false);
                      }
                      appendTextNodes(item, index === unresolvedUris.length - 1);
                    });
                    if (hasPendingUrls) {
                      $addUpdateTag("pending-pill-insert");
                    }
                    if (listPasteNodeBuilders) {
                      let existingLists = $getRoot().getChildren().filter($isListNode),
                        insertedLists = nodesToInsert.filter($isListNode),
                        set = new Set(existingLists.map((item) => item.getKey())),
                        set2 = new Set(insertedLists.map((item) => item.getKey())),
                        set3 = new Set(
                          [...existingLists, ...insertedLists]
                            .filter(startsWithNestedList)
                            .map((item) => item.getKey())
                        );
                      $insertGeneratedNodes(editor, nodesToInsert, orCreatePasteSelection);
                      for (let rootChild of $getRoot().getChildren()) {
                        if (!$isListNode(rootChild) || !rootChild.isAttached()) continue;
                        if (getChildrenSize(rootChild) === 0) {
                          rootChild.remove();
                          continue;
                        }
                        let key = rootChild.getKey(),
                          previousSibling = rootChild.getPreviousSibling();
                        if (
                          $isListNode(previousSibling) &&
                          previousSibling.getListType() === rootChild.getListType()
                        ) {
                          mergeLists2(previousSibling, rootChild);
                        } else {
                          if (!(
                            set3.has(key) ||
                            (!startsWithNestedList(rootChild) && (set.has(key) || set2.has(key)))
                          )) {
                            normalizeTopLevelList(rootChild);
                          }
                        }
                      }
                    } else orCreatePasteSelection.insertNodes(nodesToInsert);
                    for (let startResolution of resolutionCallbacks) startResolution();
                  } catch (error) {
                    scopeItem = uiErrorIds.LIST_CLIPBOARD_PASTE_FAILED;
                    if (listPasteNodeBuilders) {
                      latestRef44.current(scopeItem, error);
                    }
                    if (data) {
                      orCreatePasteSelection.insertRawText(data);
                    }
                  }
              });
              return true;
            }
            if (C && hasHtmlLinkWithDistinctLabel(C)) {
              let plainText = htmlToPlainTextWithLinks(C);
              if (plainText) {
                event.preventDefault();
                editor.update(() => {
                  $addUpdateTag("paste");
                  var orCreatePasteSelection = getOrCreatePasteSelection();
                  if (orCreatePasteSelection) {
                    orCreatePasteSelection.insertRawText(plainText);
                  }
                });
                return true;
              }
            }
            return !(!fileItem || !latestRef43.current || data);
          },
          4
        ),
        unregisterTextInsertion = editor.registerCommand(
          CONTROLLED_TEXT_INSERTION_COMMAND,
          (event) =>
            typeof event !== "string" &&
            event.inputType === "insertFromDrop" &&
            event.dataTransfer !== null
              ? editor.dispatchCommand(paste, event)
              : false,
          4
        ),
        unregisterFallbackPaste = editor.registerCommand(
          paste,
          (event) => {
            var dataTransfer = getPasteOrDropDataTransfer(event);
            if (!dataTransfer) return false;
            var data = dataTransfer.getData("text/plain"),
              data2 = dataTransfer.getData("text/html") ?? "";
            dataTransfer = resolveLexicalClipboardPayload(
              dataTransfer.getData("application/x-lexical-editor"),
              data
            );
            var parsedPayload = parseClipboardPayload(event, dataTransfer);
            dataTransfer =
              (!hasNodes(editor, [ListNode, ListItemNode]) && /<(?:ul|ol)\b/i.test(data2)) ||
              (!!dataTransfer &&
                (!!forcePlainText ||
                  hasUnsupportedLexicalNodes(parsedPayload, editor) ||
                  collectMentionItemsFromJson(parsedPayload).hasResolvingNodes));
            if (!forcePlainText && !dataTransfer) return false;
            var plainText = data || (dataTransfer ? htmlToPlainTextWithLinks(data2) : "");
            if (!plainText) {
              if (dataTransfer) event.preventDefault();
              return dataTransfer;
            }
            event.preventDefault();
            editor.update(() => {
              $addUpdateTag("paste");
              getOrCreatePasteSelection()?.insertRawText(plainText);
            });
            return true;
          },
          2
        );
      return () => {
        resetPlainTextPaste();
        unregisterKeyDown();
        unregisterBlur();
        unregisterTextInsertion();
        unregisterListCopyCut();
        unregisterPaste();
        unregisterFallbackPaste();
      };
    }, [editor, forcePlainText, latestRef42, latestRef43, latestRef4, latestRef44]);
    return null;
  };
  TEXT_FORMAT_SHORTCUT_KEYS = ["b", "i"];
  StripFormattingPlugin = () => {
    var [editor] = useLexicalComposerContext(),
      proxyEventsToIDE = useFeatureManager().get("proxyEventsToIDE") ?? false;
    React.useEffect(() => {
      var cleanups = [
        editor.registerCommand(FORMAT_TEXT_COMMAND, () => true, 1),
        registerNodeTransform(editor, TextNode, (textNode) => {
          if (textNode.getFormat() !== 0) {
            textNode.setFormat(0);
          }
          if (textNode.getStyle() !== "") {
            textNode.setStyle("");
          }
        }),
        registerNodeTransform(editor, ParagraphNode, (paragraphNode) => {
          if (paragraphNode.getFormat() !== 0) {
            paragraphNode.setFormat("");
          }
          if (paragraphNode.getIndent() !== 0) {
            paragraphNode.setIndent(0);
          }
        }),
      ];
      if (proxyEventsToIDE) {
        cleanups.push(
          editor.registerCommand(
            KEY_DOWN_COMMAND,
            (event) => {
              var modifiers = {
                ctrlKey: !altKey,
                metaKey: altKey,
              };
              return TEXT_FORMAT_SHORTCUT_KEYS.some((item) =>
                matchesKeyAndModifiers(event, item, modifiers)
              );
            },
            1
          )
        );
      }
      return mergeRegister(...cleanups);
    }, [editor, proxyEventsToIDE]);
    return null;
  };
  ContextScopeMenuOption = class extends MenuOption {
    get isInert() {
      return this.disabled && !this.action;
    }
    constructor(item) {
      super(toJsonString(codeiumCommonPb.ContextScopeItemSchema, item));
      this.item = item;
      this.disabled = this.isInlineOption = this.isCategoryOption = false;
    }
    onSelect(nodeToReplace, closeMenu, c, editor) {
      if (!this.isInert) {
        if (this.action) {
          this.action();
        } else {
          editor.update(() => {
            if (nodeToReplace) {
              let mentionNode = $createContextScopeMentionNode(this.item);
              nodeToReplace.replace(mentionNode);
              insertSpaceAfterNode(mentionNode);
            }
          });
          closeMenu();
        }
      }
    }
  };
  MentionHoverCardContent = ({
    hoverCard: hoverCard,
    fallbackIcon: fallbackIcon,
    fallbackTitle: fallbackTitle,
  }) => {
    var windowNavigationFeature = useFeatureManager().get("windowNavigationFeature");
    return (
      <div data-mention-menu="" className="flex flex-col gap-1.5 min-w-0 p-3">
        <div
          className="flex items-center gap-1.5 font-semibold text-sm text-foreground min-w-0"
          data-testid="hover-card-title"
        >
          {hoverCard.icon ?? fallbackIcon}
          <span className="truncate">{hoverCard.title ?? fallbackTitle}</span>
        </div>
        {hoverCard.subtitle && (
          <div
            className="flex items-center gap-1.5 text-[11px] text-muted-foreground min-w-0"
            data-testid="hover-card-subtitle"
          >
            {hoverCard.subtitle}
          </div>
        )}
        {hoverCard.description && (
          <div
            className="text-sm text-secondary-foreground leading-relaxed break-words line-clamp-6 whitespace-pre-wrap"
            data-testid="hover-card-description"
          >
            {hoverCard.description}
          </div>
        )}
        {hoverCard.uri && (
          <a
            href={hoverCard.uri}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="hover-card-link"
            onPointerDown={(event) => {
              event.stopPropagation();
            }}
            onMouseDown={(event) => {
              event.preventDefault();
              event.stopPropagation();
            }}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              if (windowNavigationFeature) {
                windowNavigationFeature.openExternalUrl(hoverCard.uri);
              } else {
                openUrlInNewTab(hoverCard.uri);
              }
            }}
            className="flex items-center gap-1 text-[11px] text-primary hover:underline min-w-0 cursor-pointer"
          >
            <span className="truncate">{hoverCard.uri}</span>
          </a>
        )}
      </div>
    );
  };
  MentionDropdownOption = ({
    item: item,
    isSelected: isSelected,
    setSelected: setSelected,
    selectAndClose: selectAndClose,
    cardHandle: cardHandle,
    triggerId: triggerId,
  }) => {
    var renderInfo = item.getRenderInfo(),
      queryMatches = item.queryMatches;
    if (!renderInfo) return null;
    var label = renderInfo.label,
      icon = renderInfo.icon,
      description = renderInfo.description,
      sourceLabel = renderInfo.sourceLabel,
      hoverCard = renderInfo.hoverCard,
      trailingLabel = sourceLabel ?? item.groupLabel;
    renderInfo = item.hasSeparatorBefore;
    var sectionHeader = item.sectionHeader,
      truncatedDescription = description
        ? truncateTextAroundMatch(description.text, queryMatches?.description)
        : undefined;
    hoverCard = !(!hoverCard || item.disabled);
    var isInert = item.isInert;
    item = (
      <div
        aria-disabled={isInert || undefined}
        data-hover-option-key={hoverCard ? item.key : undefined}
        className={joinClassNames(
          "flex w-full px-2 py-1 items-center gap-2",
          isInert ? "cursor-default" : "cursor-pointer",
          isSelected && !isInert ? "bg-secondary" : ""
        )}
        data-testid={item.isCategoryOption ? "menu-category-row" : undefined}
        onMouseEnter={() => {
          if (!isInert) {
            setSelected();
          }
        }}
        onClickCapture={(event) => {
          event.preventDefault();
          if (!isInert) {
            selectAndClose();
          }
        }}
      >
        <span className="text-secondary-foreground flex items-center shrink-0">{icon}</span>
        <span className="text-sm shrink-0" data-testid="menu-option-label">
          <FuzzyMatchHighlight text={label} matches={queryMatches?.label} />
        </span>
        {description && truncatedDescription && (
          <span
            className="text-sm opacity-50 min-w-0 shrink-[8] truncate"
            data-testid="menu-option-description"
            dir={description.rtl || truncatedDescription.anchorEnd ? "rtl" : "auto"}
          >
            {truncatedDescription.anchorEnd ? (
              <span dir="ltr">
                <FuzzyMatchHighlight
                  text={truncatedDescription.text}
                  matches={truncatedDescription.matches}
                />
              </span>
            ) : (
              <FuzzyMatchHighlight
                text={truncatedDescription.text}
                matches={truncatedDescription.matches}
              />
            )}
          </span>
        )}
        {trailingLabel && (
          <span
            className={joinClassNames(
              "ml-auto opacity-40 tracking-wider shrink-0 max-w-[30%] truncate select-none",
              sourceLabel ? "text-[12px]" : "text-[10px] uppercase"
            )}
            data-testid="menu-option-trailing-label"
          >
            {trailingLabel}
          </span>
        )}
      </div>
    );
    return (
      <>
        {renderInfo && <div className="border-t border-border my-1 mx-2" />}
        {sectionHeader && (
          <div
            aria-hidden
            className="px-2 pt-1.5 pb-0.5 text-sm font-medium text-muted-foreground select-none"
            data-testid="menu-section-header"
          >
            {sectionHeader}
          </div>
        )}
        {hoverCard ? (
          <HoverOverlayTrigger handle={cardHandle} id={triggerId} asChild>
            {item}
          </HoverOverlayTrigger>
        ) : (
          item
        )}
      </>
    );
  };
  MentionsDropdownContext = React.createContext(null);
  MentionsDropdownMenu = ({
    menuProps: menuProps,
    isLoading: isLoading,
    stickyHint: stickyHint,
    onLoadMore: onLoadMore,
  }) => {
    var options = menuProps.options,
      selectedIndex = menuProps.selectedIndex,
      selectOptionAndCleanUp = menuProps.selectOptionAndCleanUp,
      dropdownPlacement = React.useContext(MentionsDropdownContext),
      portalAnchorRef = dropdownPlacement?.portalAnchorRef;
    dropdownPlacement = dropdownPlacement?.dropdownPlacement;
    var {
        scrollRef: scrollRef,
        scrollElement: scrollElement,
        overflow: overflow,
        onScroll: onScroll,
      } = useScrollOverflow(),
      ref = React.useRef(null),
      [maxListHeight, setMaxListHeight] = React.useState(null),
      [cardHandle] = React.useState(createTooltipHandle),
      triggerIdPrefix = `${React.useId()}opt-`,
      [hoveredOptionKey, setHoveredOptionKey] = React.useState(null),
      ref2 = React.useRef(null),
      ref3 = React.useRef(selectedIndex),
      handleScroll = options.some(
        (item) => !item.isCategoryOption && item.item?.scopeItem?.case === "dynamicContext"
      ),
      isSearching = isLoading && (options.length === 0 || handleScroll);
    React.useLayoutEffect(() => {
      if (!isSearching || options.length <= 1 || !scrollElement) setMaxListHeight(null);
      else {
        var scrollHeight = scrollElement.scrollHeight;
        if (scrollHeight <= 0) {
          setMaxListHeight(null);
        } else {
          setMaxListHeight(
            Math.max(0, Math.min(200, scrollHeight) - (ref.current?.offsetHeight || 25))
          );
        }
      }
    }, [isSearching, options, scrollElement]);
    React.useLayoutEffect(() => {
      var selectionChanged =
        ref3.current !== selectedIndex && selectedIndex !== ref2.current?.index;
      ref3.current = selectedIndex;
      var hoveredItem = ref2.current;
      if (hoveredItem) {
        var keyChanged = options[hoveredItem.index]?.key !== hoveredItem.key;
        hoveredItem = isElementScrolledOutOfView(
          scrollElement?.children[hoveredItem.index],
          scrollElement
        );
        if (selectionChanged || keyChanged || hoveredItem) {
          ref2.current = null;
          cardHandle.close();
        }
      }
    }, [options, selectedIndex, scrollElement, maxListHeight, cardHandle]);
    handleScroll = React.useCallback(() => {
      var hoveredItem = ref2.current;
      if (
        hoveredItem &&
        isElementScrolledOutOfView(scrollElement?.children[hoveredItem.index], scrollElement)
      ) {
        ref2.current = null;
        cardHandle.close();
      }
      onScroll();
      if (
        onLoadMore &&
        !isLoading &&
        scrollElement &&
        scrollElement.scrollHeight > scrollElement.clientHeight &&
        scrollElement.scrollTop + scrollElement.clientHeight >= scrollElement.scrollHeight - 24
      ) {
        onLoadMore();
      }
    }, [cardHandle, scrollElement, onScroll, onLoadMore, isLoading]);
    React.useLayoutEffect(() => {
      if (selectedIndex != null && scrollElement) {
        scrollElement.children[selectedIndex]?.scrollIntoView({
          block: "nearest",
        });
      }
    }, [selectedIndex, scrollElement, maxListHeight]);
    var renderInfo = (
      hoveredOptionKey !== null ? options.find((item) => item.key === hoveredOptionKey) : undefined
    )?.getRenderInfo();
    dropdownPlacement = dropdownPlacement?.startsWith("bottom-")
      ? "top-full mt-2"
      : "bottom-full mb-2";
    stickyHint = (
      <div
        role="listbox"
        aria-label="Mentions"
        data-mention-menu=""
        className={`absolute left-0 w-full ${dropdownPlacement} bg-card rounded-2xl border z-30 overflow-hidden shadow-md`}
      >
        <TooltipProvider2 delay={300} closeDelay={150}>
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className={`max-h-[200px] overflow-y-auto w-full rounded-t-2xl ${options.length > 0 || !isSearching ? "py-1" : ""}`}
            style={{
              maxHeight:
                isSearching && options.length > 1 && maxListHeight !== null
                  ? `${maxListHeight}px`
                  : undefined,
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
            {options.map((item, index) => (
              <div
                key={item.key}
                ref={item.setRefElement}
                id={`typeahead-item-${index}`}
                role="option"
                aria-selected={index === selectedIndex}
              >
                <MentionDropdownOption
                  item={item}
                  isSelected={index === selectedIndex}
                  cardHandle={cardHandle}
                  triggerId={`${triggerIdPrefix}${index}`}
                  setSelected={() => {
                    ref2.current = {
                      index: index,
                      key: item.key,
                    };
                    menuProps.setHighlightedIndex(index);
                  }}
                  selectAndClose={() => {
                    selectOptionAndCleanUp(item);
                  }}
                />
              </div>
            ))}
            {options.length === 0 && !isSearching && (
              <div className="flex gap-1 text-sm py-1 px-2">
                <span>No matching results</span>
              </div>
            )}
          </div>
          {isSearching && (
            <div
              ref={ref}
              role="status"
              aria-label="Searching"
              data-testid="mention-menu-searching-row"
              className={`flex items-center gap-2 text-sm py-1 px-2 shrink-0 ${options.length > 0 ? "border-t text-muted-foreground" : "my-1"}`}
            >
              <LoadingSpinner size={12} />
              <span>{"Searching\u2026"}</span>
            </div>
          )}
          {stickyHint && (
            <div
              data-testid="mention-menu-footer"
              className="flex items-center gap-1 text-sm text-muted-foreground border-t py-1 px-2"
            >
              <kbd className="border rounded px-1">esc</kbd>
              <span>to exit</span>
            </div>
          )}
          <HoverOverlay
            handle={cardHandle}
            onOpenChange={(isOpen, { trigger: trigger }) => {
              setHoveredOptionKey(
                isOpen ? (trigger?.getAttribute("data-hover-option-key") ?? null) : null
              );
            }}
          >
            <HoverOverlayPortal>
              <HoverOverlayPositioner
                align="end"
                sideOffset={8}
                collisionAvoidance={{
                  fallbackAxisSide: "start",
                }}
              >
                <HoverOverlayPopup size="sm" className="w-80 max-w-[min(24rem,90vw)] !p-0">
                  {renderInfo?.hoverCard && (
                    <MentionHoverCardContent
                      hoverCard={renderInfo.hoverCard}
                      fallbackIcon={renderInfo.icon}
                      fallbackTitle={renderInfo.label}
                    />
                  )}
                </HoverOverlayPopup>
              </HoverOverlayPositioner>
            </HoverOverlayPortal>
          </HoverOverlay>
        </TooltipProvider2>
      </div>
    );
    return portalAnchorRef?.current
      ? ReactDOM.createPortal(stickyHint, portalAnchorRef.current)
      : stickyHint;
  };
  menuRenderFn = (a, menuProps) => (
    <MentionsDropdownMenu menuProps={menuProps} isLoading={false} stickyHint={false} />
  );
  createMentionsMenuRenderer =
    (isLoading, stickyHint = false, handleLoadMore) =>
    (d, menuProps) => (
      <MentionsDropdownMenu
        menuProps={menuProps}
        isLoading={isLoading}
        stickyHint={stickyHint}
        onLoadMore={handleLoadMore}
      />
    );
  ContextMentionsPlugin = ({ setIsOpen: setIsOpen, provider: provider }) => {
    var [editor] = useLexicalComposerContext(),
      enabled = useFeatureManager().get("conversationSearchV2")?.enabled ?? false,
      {
        options: options,
        isLoading: isLoading,
        hasMore: hasMore,
        loadMore: loadMore,
        refreshOptions: refreshOptions,
        reset: reset,
        hasOptionsRef: hasOptionsRef,
      } = useMentionOptionsQuery(provider, enabled),
      ref = React.useRef(false),
      ref2 = React.useRef(null),
      currentRef = React.useRef(null),
      [stickyHint, setStickyHint] = React.useState(false),
      { multiWordTriggers: multiWordTriggers, multiWordStickyRegex: multiWordStickyRegex } =
        React.useMemo(() => {
          var multiWordTriggers = provider.getInstantState?.("")?.visibleCategories ?? [],
            set = new Set();
          for (let category of multiWordTriggers) {
            if (!(
              typeof category.trigger !== "string" ||
              category.disabled ||
              category.supportsMultiWord !== true
            ))
              set.add(category.trigger);
          }
          multiWordTriggers = Array.from(set);
          return {
            multiWordTriggers: multiWordTriggers,
            multiWordStickyRegex: buildMultiWordMentionRegex(multiWordTriggers),
          };
        }, [provider]),
      handleSelectOption = React.useCallback(
        (option, nodeToReplace, closeMenu, J) => {
          if (!option.isInert) {
            if (!option.action) {
              if (nodeToReplace) {
                editor.update(() => {
                  var nextSibling = nodeToReplace.getNextSibling();
                  if ($isTextNode(nextSibling) && isSimpleText(nextSibling)) {
                    var textContent = nextSibling.getTextContent(),
                      leadingNonWhitespace = /^\S*/.exec(textContent)?.[0] ?? "";
                    if (leadingNonWhitespace.length !== 0) {
                      textContent = textContent.slice(leadingNonWhitespace.length);
                      if (textContent.length === 0) {
                        nextSibling.remove();
                      } else {
                        nextSibling.setTextContent(textContent);
                      }
                    }
                  }
                });
              }
            }
            option.onSelect(nodeToReplace, closeMenu, J, editor);
          }
        },
        [editor]
      ),
      triggerFn = React.useCallback(
        (text) => {
          var textAfterCursor = editor.getEditorState().read(() => getNonWhitespaceAfterCursor()),
            {
              queryMatch: queryMatch,
              stickyToken: stickyToken,
              dismissedToken: dismissedToken,
            } = matchContextMentionTrigger(
              text,
              enabled,
              currentRef.current,
              multiWordTriggers,
              multiWordStickyRegex,
              textAfterCursor
            );
          currentRef.current = dismissedToken;
          ref2.current = stickyToken !== null ? stickyToken + textAfterCursor : null;
          setStickyHint(stickyToken !== null);
          return queryMatch;
        },
        [enabled, editor, multiWordTriggers, multiWordStickyRegex]
      ),
      handleQueryChange = React.useCallback(
        (query) => {
          if (query && query.charAt(0)) {
            query = query.substring(1) + editor.read(() => getNonWhitespaceAfterCursor());
            refreshOptions(query);
          }
        },
        [refreshOptions, editor]
      ),
      handleOpen = React.useCallback(() => {
        ref.current = true;
        setIsOpen?.(true);
      }, [setIsOpen]),
      handleClose = React.useCallback(() => {
        ref.current = false;
        setIsOpen?.(false);
        reset();
      }, [setIsOpen, reset]);
    React.useEffect(
      () =>
        editor.registerCommand(
          CLEAR_DISMISSED_STICKY_MENTION_COMMAND,
          () => {
            currentRef.current = null;
            return true;
          },
          3
        ),
      [editor]
    );
    React.useEffect(
      () =>
        editor.registerCommand(
          KEY_ESCAPE_COMMAND,
          () => {
            if (ref.current && ref2.current) {
              currentRef.current = ref2.current;
            }
            return false;
          },
          3
        ),
      [editor]
    );
    React.useEffect(
      () =>
        editor.registerCommand(
          KEY_TAB_COMMAND,
          (event) =>
            ref.current && !hasOptionsRef.current ? (event.preventDefault(), true) : false,
          3
        ),
      [editor, hasOptionsRef]
    );
    React.useEffect(() => {
      var handlePointerDown = (event) => {
        if (ref.current) {
          event = event.target;
          var _rootElement = editor._rootElement;
          if (!(
            (_rootElement && event && _rootElement.contains(event)) ||
            event?.closest?.("[data-mention-menu]")
          )) {
            if (ref2.current) {
              currentRef.current = ref2.current;
            }
            editor.update(() => {
              $setSelection(null);
            });
          }
        }
      };
      document.addEventListener("pointerdown", handlePointerDown, true);
      return () => {
        document.removeEventListener("pointerdown", handlePointerDown, true);
      };
    }, [editor]);
    var menuRenderFn = React.useMemo(
      () => createMentionsMenuRenderer(isLoading, stickyHint, hasMore ? loadMore : undefined),
      [isLoading, stickyHint, hasMore, loadMore]
    );
    return (
      <LexicalTypeaheadMenuPlugin
        onQueryChange={handleQueryChange}
        menuRenderFn={menuRenderFn}
        onSelectOption={handleSelectOption}
        triggerFn={triggerFn}
        onOpen={handleOpen}
        onClose={handleClose}
        options={options}
      />
    );
  };
  SlashCommandMetadataProvider = ({ items: items, children: children }) => {
    var context = React.useContext(ScopeItemMetadataContext),
      metadataMap = React.useMemo(() => {
        if (items) {
          var metadata = {};
          for (let item of items)
            if (isMessage(item, SlashCommandDefinitionSchema)) {
              var h = item.info?.name ?? "";
              let entry = {
                description: item.description ?? "",
                definitionPath: item.info?.definitionPath,
              };
              if (item.info?.displayName) {
                entry.displayName = item.info.displayName;
              }
              if (item.info?.icon) {
                entry.icon = item.info.icon;
              }
              if (item.info?.logo) {
                entry.logo = item.info.logo;
              }
              metadata[h] = entry;
              metadata[`slashCommand:${h}`] = entry;
            } else if (isMessage(item, cortexPb.WorkflowSpecSchema)) {
              h = {
                description: item.description ?? "",
                definitionPath: item.path,
              };
              if (item.displayName) h.displayName = item.displayName;
              if (item.icon) h.icon = item.icon;
              if (item.logo) h.logo = item.logo;
              metadata[item.name] = h;
              metadata[item.path] = h;
              metadata[`recipe:${item.path}`] = h;
            } else if (isMessage(item, cortexPb.McpPromptSpecSchema)) {
              h = {
                description: item.description ?? "",
              };
              metadata[item.name] = h;
              metadata[`mcpPrompt:${item.serverName}:${item.name}`] = h;
            }
        } else metadata = {};
        return metadata;
      }, [items]),
      value = React.useMemo(
        () => ({
          ...context,
          ...metadataMap,
        }),
        [context, metadataMap]
      );
    return (
      <ScopeItemMetadataContext.Provider value={value}>
        {children}
      </ScopeItemMetadataContext.Provider>
    );
  };
  SlashCommandsPlugin = ({
    options: options,
    queryItems: queryItems,
    getMcpPrompt: getMcpPrompt,
    setIsOpen: setIsOpen,
    onFetchingChange: onFetchingChange,
    onError: onError,
  }) => {
    var [editor] = useLexicalComposerContext(),
      ref = React.useRef(0),
      triggerFn = React.useCallback((text) => {
        if ((text = matchMentionTriggerQuery(text, ["/"], "[\\(\\{\\[\\,\\.]", false)))
          text.matchingString = text.replaceableString;
        return text;
      }, []),
      handleSelectOption = React.useCallback(
        (option, nodeToReplace, closeMenu) => {
          editor.update(() => {
            var mentionText = "unknown";
            if (option.item.scopeItem.case === "recipe")
              mentionText = option.item.scopeItem.value.title;
            else if (option.item.scopeItem.case === "mcpPrompt") {
              var mentionNode = option.item.scopeItem.value;
              mentionText = `mcp:${mentionNode.serverName}:${mentionNode.name}`;
            } else if (option.item.scopeItem.case === "slashCommand")
              mentionText = option.item.scopeItem.value.info?.name ?? "unknown";
            mentionNode = $createBeautifulMentionNode("/", mentionText, {
              mentionText: mentionText,
              data: toJsonString(codeiumCommonPb.ContextScopeItemSchema, option.item),
            });
            if (nodeToReplace) {
              nodeToReplace.replace(mentionNode);
              insertSpaceAfterNode(mentionNode);
            }
            if (option.item.scopeItem.case === "mcpPrompt") {
              let value = option.item.scopeItem.value,
                key = mentionNode.getKey();
              ref.current += 1;
              onFetchingChange?.(true);
              getMcpPrompt(value.serverName, value.name)
                .then((result) => {
                  editor.update(() => {
                    if (option.item.scopeItem.case === "mcpPrompt") {
                      option.item.scopeItem.value.description = result.description;
                      option.item.scopeItem.value.messages = result.messages;
                      let node = $getNodeByKey(key);
                      if (node && node instanceof replace) {
                        node.replace(
                          $createBeautifulMentionNode("/", mentionText, {
                            mentionText: mentionText,
                            data: toJsonString(codeiumCommonPb.ContextScopeItemSchema, option.item),
                          })
                        );
                      }
                    }
                  });
                })
                .catch((error) => {
                  console.error("Failed to fetch MCP prompt:", error);
                  editor.update(() => {
                    var node = $getNodeByKey(key);
                    if (node) {
                      node.remove();
                    }
                  });
                  onError?.(formatErrorMessage(error));
                })
                .finally(() => {
                  --ref.current;
                  if (ref.current === 0) {
                    onFetchingChange?.(false);
                  }
                });
            }
          });
          closeMenu();
        },
        [editor, getMcpPrompt, onFetchingChange, onError]
      ),
      handleQueryChange = React.useCallback(
        (query) => {
          queryItems(query);
        },
        [queryItems]
      );
    return (
      <LexicalTypeaheadMenuPlugin
        onQueryChange={handleQueryChange}
        onSelectOption={handleSelectOption}
        options={options}
        menuRenderFn={menuRenderFn}
        triggerFn={triggerFn}
        onOpen={() => {
          setIsOpen?.(true);
        }}
        onClose={() => {
          setIsOpen?.(false);
        }}
      />
    );
  };
  ContextScopeOption = class extends ContextScopeMenuOption {
    constructor(
      item,
      folderUris = [],
      customDescription,
      customLabel,
      customIcon,
      customSourceLabel,
      customHoverCard
    ) {
      super(item);
      this.folderUris = folderUris;
      this.customDescription = customDescription;
      this.customLabel = customLabel;
      this.customIcon = customIcon;
      this.customSourceLabel = customSourceLabel;
      this.customHoverCard = customHoverCard;
    }
    JSC$11344_getUri() {
      if (
        this.item.scopeItem.case === "file" ||
        this.item.scopeItem.case === "directory" ||
        this.item.scopeItem.case === "codeContext"
      )
        return this.item.scopeItem.value.absoluteUri;
      if (this.item.scopeItem.case === "recipe") return this.item.scopeItem.value.uri;
      if (this.item.scopeItem.case === "dynamicContext")
        return this.item.scopeItem.value.uri || undefined;
    }
    getRenderInfo() {
      var icon = this.item.scopeItem,
        uri = this.JSC$11344_getUri(),
        parsedUri = uri ? parseUri(uri) : undefined,
        label = "Unknown";
      if (this.customLabel) {
        label = this.customLabel;
      } else {
        if (icon.case === "codeContext") {
          label = icon.value.nodeName;
        } else {
          if (icon.case === "recipe") {
            label = icon.value.title;
          } else {
            if (icon.case === "rule") {
              label = icon.value.ruleName;
            } else {
              if (icon.case === "terminal") {
                label = icon.value.name;
              } else {
                if (icon.case === "conversation") {
                  label = icon.value.title;
                } else {
                  if (icon.case === "mcpResource") {
                    label = `${icon.value.serverName}:${icon.value.name}`;
                  } else {
                    if (icon.case === "mcpPrompt") {
                      label = `mcp:${icon.value.serverName}:${icon.value.name}`;
                    } else {
                      if (icon.case === "slashCommand") {
                        label = icon.value.info?.name ?? "unknown";
                      } else {
                        if (parsedUri) {
                          label = UriUtils.basename(parsedUri);
                        } else {
                          if (icon.case) {
                            label = icon.case;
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
      }
      if (parsedUri) {
        a: {
          parsedUri = UriUtils.dirname(parsedUri);
          if (this.folderUris.length > 0 && this.folderUris[0])
            try {
              var isDirectory = parseUri(this.folderUris[0]).toString();
              let dirUriString = parsedUri.toString();
              if (dirUriString.startsWith(isDirectory)) {
                let relativePath = dirUriString.slice(isDirectory.length);
                if (relativePath.startsWith("/")) {
                  relativePath = relativePath.slice(1);
                }
                var text = decodeURIComponent(relativePath) || ".";
                break a;
              }
            } catch (error) {
              console.error(error);
            }
          text = parsedUri.fsPath;
        }
        text = {
          text: text,
          rtl: true,
        };
      } else text = undefined;
      if (this.customDescription) {
        text = {
          text: this.customDescription,
          rtl: false,
        };
      } else {
        if (icon.case === "recipe") {
          text = {
            text: icon.value.description,
            rtl: false,
          };
        } else {
          if (icon.case === "rule") {
            text = {
              text: icon.value.description,
              rtl: false,
            };
          } else {
            if (icon.case === "terminal") {
              text = {
                text: icon.value.lastCommand,
                rtl: false,
              };
            } else {
              if (icon.case === "mcpPrompt") {
                text = {
                  text: icon.value.description,
                  rtl: false,
                };
              } else {
                if (icon.case === "slashCommand") {
                  text = {
                    text: icon.value.info?.modelFacingText ?? "",
                    rtl: false,
                  };
                }
              }
            }
          }
        }
      }
      isDirectory = icon.case === "directory" ? true : icon.case === "file" ? false : null;
      icon =
        this.customIcon ??
        (icon.case === "rule" ? (
          <SymbolIcon name="book" size={14} />
        ) : icon.case === "terminal" ? (
          <SymbolIcon name="terminal" size={14} />
        ) : icon.case === "conversation" ? (
          <SymbolIcon name="chat_bubble" size={12} />
        ) : icon.case === "mcpResource" ? (
          <SymbolIcon name="gavel" size={14} />
        ) : icon.case === "mcpPrompt" ? (
          <SymbolIcon name="chat_bubble" size={14} />
        ) : icon.case === "slashCommand" ? (
          icon.value.info?.icon ? (
            <SymbolIcon name={icon.value.info.icon} size={14} />
          ) : icon.value.info?.type === codeiumCommonPb.SlashCommandType.SKILL ? (
            <SymbolIcon name="code_blocks" size={14} />
          ) : (
            <SymbolIcon name="code" size={14} />
          )
        ) : uri ? (
          <FileOrFolderIcon uri={uri} isDirectory={isDirectory} />
        ) : (
          <SymbolIcon name="description" size={14} />
        ));
      return {
        label: label,
        icon: icon,
        description: text,
        sourceLabel: this.customSourceLabel,
        hoverCard: this.customHoverCard,
      };
    }
  };
  new Uint32Array(10);
  new Uint8Array([
    114, 82, 115, 101, 69, 102, 97, 113, 81, 116, 84, 100, 119, 87, 99, 122, 120, 118, 103,
  ]);
  new Uint16Array([
    107, 111, 105, 79, 106, 112, 117, 80, 104, 27496, 28520, 27752, 121, 110, 27246, 28782, 27758,
    98, 109, 27757, 108,
  ]);
  new Uint16Array([
    114, 82, 29810, 115, 30579, 26483, 101, 102, 29286, 24934, 29030, 29798, 30822, 30310, 26470,
    97, 113, 29809, 116, 84, 100, 119, 99, 122, 120, 118, 103,
  ]);
  new Uint16Array([
    114, 82, 29810, 115, 30579, 26483, 101, 69, 102, 29286, 24934, 29030, 29798, 30822, 30310,
    26470, 97, 113, 81, 29809, 116, 84, 100, 119, 87, 99, 122, 120, 118, 103, 107, 111, 105, 79,
    106, 112, 117, 80, 104, 27496, 28520, 27752, 121, 110, 27246, 28782, 27758, 98, 109, 27757, 108,
  ]);
  _matchesPrefix2.bind(undefined, false);
  matchesPrefix = _matchesPrefix2.bind(undefined, true);
  WORD_SEPARATORS = new Set();
  "()[]{}<>`'\"-/;:,.?!".split("").forEach((item) => WORD_SEPARATORS.add(item.charCodeAt(0)));
  initTable();
  initTable();
  initTable();
  (function (fuzzyScore) {
    fuzzyScore.Default = [-100, 0];
    fuzzyScore.isDefault = function (score) {
      return !score || (score.length === 2 && score[0] === -100 && score[1] === 0);
    };
  })((FuzzyScore ||= {}));
  new DataView(new ArrayBuffer(320));
  NO_SCORE = [0, []];
  NO_ITEM_SCORE = Object.freeze({
    score: 0,
  });
  CONTEXT_ITEM_FUZZY_ACCESSOR = {
    getItemLabel: (item) => item.getRenderInfo().label,
    getItemDescription: (item) => item.getRenderInfo()?.description?.text,
    getItemPath: (item) => ((item = item.JSC$11344_getUri()) ? parseUri2(item).path : undefined),
  };
  CONTEXT_SOURCE_LABEL_ACCESSOR = {
    getItemLabel: (item) => item.getRenderInfo().sourceLabel,
    getItemDescription: () => {},
    getItemPath: () => {},
  };
  createCutMenuItem = (click, enabled) => ({
    id: "cut",
    label: "Cut",
    enabled: enabled,
    click: click,
  });
  HISTORY_MERGE_OPTIONS = {
    tag: "history-merge",
  };
  ContentEditableElement = React.forwardRef(function (
    {
      editor: editor,
      ariaActiveDescendant: ariaActiveDescendant,
      ariaAutoComplete: ariaAutoComplete,
      ariaControls: ariaControls,
      ariaDescribedBy: ariaDescribedBy,
      ariaErrorMessage: ariaErrorMessage,
      ariaExpanded: ariaExpanded,
      ariaInvalid: ariaInvalid,
      ariaLabel: ariaLabel,
      ariaLabelledBy: ariaLabelledBy,
      ariaMultiline: ariaMultiline,
      ariaOwns: ariaOwns,
      ariaRequired: ariaRequired,
      autoCapitalize: autoCapitalize,
      className: className,
      id: id,
      role: role,
      spellCheck = true,
      style: style,
      tabIndex: tabIndex,
      "data-testid": testId,
      ...restProps
    },
    forwardedRef
  ) {
    var [contentEditable, setContentEditable] = React.useState(editor._editable),
      rootElementRef = React.useCallback(
        (element) => {
          if (element && element.ownerDocument && element.ownerDocument.defaultView) {
            setRootElement(editor, element);
          } else {
            setRootElement(editor, null);
          }
        },
        [editor]
      ),
      ref = React.useMemo(
        () => mergeRefs(forwardedRef, rootElementRef),
        [rootElementRef, forwardedRef]
      );
    useLayoutEffectImpl(() => {
      setContentEditable(editor._editable);
      return registerEditableListener(editor, (isEditable) => {
        setContentEditable(isEditable);
      });
    }, [editor]);
    ariaActiveDescendant = {
      "aria-activedescendant": contentEditable ? ariaActiveDescendant : undefined,
      "aria-autocomplete": contentEditable ? ariaAutoComplete : "none",
      "aria-controls": contentEditable ? ariaControls : undefined,
      "aria-describedby": ariaDescribedBy,
      ...(ariaErrorMessage != null
        ? {
            "aria-errormessage": ariaErrorMessage,
          }
        : {}),
      "aria-expanded": role === "combobox" ? (ariaExpanded ?? false) : undefined,
      ...(ariaInvalid != null
        ? {
            "aria-invalid": ariaInvalid,
          }
        : {}),
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledBy,
      "aria-multiline": ariaMultiline,
      "aria-owns": contentEditable ? ariaOwns : undefined,
      "aria-readonly": contentEditable ? undefined : true,
      "aria-required": ariaRequired,
      ...restProps,
    };
    ariaAutoComplete = [
      ariaActiveDescendant["aria-label"],
      ariaActiveDescendant["aria-labelledby"],
      ariaActiveDescendant.title,
    ].some((item) => typeof item === "string" && item.trim() !== "");
    role =
      role === undefined ? (contentEditable || ariaAutoComplete ? "textbox" : undefined) : role;
    if (role == null) {
      ariaActiveDescendant["aria-activedescendant"] = undefined;
      ariaActiveDescendant["aria-autocomplete"] = undefined;
      ariaActiveDescendant["aria-expanded"] = undefined;
      ariaActiveDescendant["aria-multiline"] = undefined;
      ariaActiveDescendant["aria-placeholder"] = undefined;
      ariaActiveDescendant["aria-readonly"] = undefined;
      ariaActiveDescendant["aria-required"] = undefined;
    }
    return (
      <div
        autoCapitalize={autoCapitalize}
        className={className}
        contentEditable={contentEditable}
        data-testid={testId}
        id={id}
        ref={ref}
        role={role}
        spellCheck={spellCheck}
        style={style}
        tabIndex={tabIndex ?? (contentEditable ? undefined : -1)}
        {...ariaActiveDescendant}
      />
    );
  });
  ContentEditable = React.forwardRef(ContentEditableImpl);
  ErrorBoundaryImpl = class ErrorBoundaryInner extends React.Component {
    constructor() {
      super(...arguments);
      this.state = {
        hasError: false,
      };
    }
    componentDidCatch(cause, errorInfo) {
      this.props.onError(
        cause instanceof Error
          ? cause
          : Error(String(cause), {
              cause: cause,
            }),
        errorInfo
      );
    }
    render() {
      return this.state.hasError ? this.props.fallback : this.props.children;
    }
  };
  ReactExtension = {
    name: "@lexical/react/ReactProvider",
  };
  DRAGON_FORMAT_MAP = {
    bold: "bold",
    italic: "italic",
    strikeThrough: "strikethrough",
    subscript: "subscript",
    superscript: "superscript",
    underline: "underline",
  };
  dragonWindowStateSymbol = Symbol.for("@lexical/dragon/WindowState");
  NUMERIC_STRING_REGEX = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/;
  headingNodeGenerated = (a) => {
    var formatGetters = getterTableOf(a, "format"),
      formatSetters = setterTableOf(a, "format"),
      defaultFormat = setterDefaultOf(a, "format");
    return {
      exportJSON: function (node) {
        var textFormat = node.__textFormat,
          textStyle = node.__textStyle,
          shouldSerializeTextStyles =
            (textFormat !== 0 || textStyle !== "") && node.shouldSerializeTextStyles();
        return {
          children: [],
          tag: node.JSC$11457___tag,
          direction: node.__dir,
          format: formatGetters[node.__format],
          indent: node.__indent,
          textFormat: textFormat !== 0 && shouldSerializeTextStyles ? textFormat : undefined,
          textStyle: textStyle !== "" && shouldSerializeTextStyles ? textStyle : undefined,
          type: node.__type,
          version: 1,
        };
      },
      exportCompactJSON: function (indent) {
        var textFormat = indent.__textFormat,
          textStyle = indent.__textStyle,
          shouldSerializeTextStyles =
            (textFormat !== 0 || textStyle !== "") && indent.shouldSerializeTextStyles(),
          json = {
            type: indent.__type,
            children: [],
          },
          tag = indent.JSC$11457___tag;
        if (tag !== undefined && tag !== "h1") {
          json.tag = tag;
        }
        tag = indent.__dir;
        if (tag != null) {
          json.direction = tag;
        }
        tag = formatGetters[indent.__format];
        if (tag !== undefined && tag !== "") {
          json.format = tag;
        }
        indent = indent.__indent;
        if (indent !== undefined && indent !== 0) {
          json.indent = indent;
        }
        if (textFormat !== undefined && textFormat !== 0 && shouldSerializeTextStyles) {
          json.textFormat = textFormat;
        }
        if (textStyle !== undefined && textStyle !== "" && shouldSerializeTextStyles) {
          json.textStyle = textStyle;
        }
        return json;
      },
      updateFromJSON: function (node, json) {
        var value = json.direction;
        node.__dir = value === null || value === "ltr" || value === "rtl" ? value : null;
        value = json.format;
        node.__format =
          typeof value === "string" && value in formatSetters
            ? formatSetters[value]
            : defaultFormat;
        value = parseFiniteNumber(json.indent);
        value = value >= 0 && value <= Infinity && Number.isInteger(value) ? value : 0;
        node.__indent = value;
        node.__textFormat = parseFiniteNumber(json.textFormat);
        value = json.textStyle;
        node.__textStyle = typeof value === "string" ? value : "";
        json = json.tag;
        node.JSC$11457___tag =
          json === "h1" ||
          json === "h2" ||
          json === "h3" ||
          json === "h4" ||
          json === "h5" ||
          json === "h6"
            ? json
            : "h1";
        return node;
      },
      afterCloneFrom: afterCloneFrom6,
    };
  };
  DRAG_DROP_PASTE = createCommand("DRAG_DROP_PASTE_FILE");
  createState("shadowRoot", {
    parse: booleanValue(),
  });
  HeadingNode = class extends ElementNode {
    $config() {
      return this.config("heading", {
        children: "inline",
        extends: ElementNode,
        generated: headingNodeGenerated,
        importDOM: {
          h1: () => ({
            conversion: conversion2,
            priority: 0,
          }),
          h2: () => ({
            conversion: conversion2,
            priority: 0,
          }),
          h3: () => ({
            conversion: conversion2,
            priority: 0,
          }),
          h4: () => ({
            conversion: conversion2,
            priority: 0,
          }),
          h5: () => ({
            conversion: conversion2,
            priority: 0,
          }),
          h6: () => ({
            conversion: conversion2,
            priority: 0,
          }),
          p: (domNode) => {
            domNode = domNode.firstChild;
            return domNode !== null && isGoogleDocsTitle(domNode)
              ? {
                  conversion: () => ({
                    node: null,
                  }),
                  priority: 3,
                }
              : null;
          },
          span: (domNode) =>
            isGoogleDocsTitle(domNode)
              ? {
                  conversion: () => ({
                    node: $createHeadingNode("h1"),
                  }),
                  priority: 3,
                }
              : null,
        },
        json: json8,
      });
    }
    constructor(JSC$11457___tag = "h1") {
      super(undefined);
      this.JSC$11457___tag = JSC$11457___tag;
    }
    JSC$11457_getTag() {
      return this.getLatest().JSC$11457___tag;
    }
    setTag(JSC$11457___tag) {
      var writable = this.getWritable();
      writable.JSC$11457___tag = JSC$11457___tag;
      return writable;
    }
    createDOM(config) {
      var JSC$11457___tag = this.JSC$11457___tag,
        element = getActiveEditorDocument().createElement(JSC$11457___tag);
      config = config.theme.heading;
      if (config !== undefined) {
        addClassNamesToElement(element, config[JSC$11457___tag]);
      }
      return element;
    }
    updateDOM(prevNode) {
      return prevNode.JSC$11457___tag !== this.JSC$11457___tag;
    }
    exportDOM(element) {
      ({ element: element } = super.exportDOM(element));
      if (isHTMLElement(element)) {
        if (this.isEmpty()) {
          element.append(getActiveEditorDocument().createElement("br"));
        }
        var textAlign = this.getFormatType();
        if (textAlign) {
          element.style.textAlign = textAlign;
        }
        if ((textAlign = this.getDirection())) element.dir = textAlign;
      }
      return {
        element: element,
      };
    }
    insertNewAfter(selection, restoreSelection = true) {
      var anchorAtEnd =
          !getLastDescendant(this) ||
          (selection && $isAtEdgeOfElement(selection.anchor, this, "next")),
        anchorAtStart = selection && $isAtEdgeOfElement(selection.anchor, this, "previous");
      selection =
        anchorAtEnd || !selection
          ? $createParagraphNode()
          : $createHeadingNode(this.JSC$11457_getTag())
              .setFormat(this.getFormatType())
              .setStyle(this.getStyle());
      anchorAtEnd = this.getDirection();
      selection.setDirection(anchorAtEnd);
      this.insertAfter(selection, restoreSelection);
      if (anchorAtStart && !this.isEmpty()) {
        restoreSelection = $createParagraphNode();
        restoreSelection.select();
        this.replace(restoreSelection, true);
      }
      return selection;
    }
    collapseAtStart() {
      if (this.isEmpty()) {
        let paragraph = $createParagraphNode();
        this.getChildren().forEach((item) => paragraph.append(item));
        this.replace(paragraph);
      }
      return true;
    }
    extractWithChild() {
      return true;
    }
  };
  json8 = nodeSchema()({
    tag: withField(enumValue("h1 h2 h3 h4 h5 h6".split(" ")), {
      field: "__tag",
      getter: HeadingNode.prototype.JSC$11457_getTag,
      setter: HeadingNode.prototype.setTag,
    }),
  });
  DEFAULT_TEXT_TRANSFORM_CONFIG = {
    capitalize: {
      enter: true,
      space: true,
      tab: true,
    },
    lowercase: {
      enter: true,
      space: true,
      tab: true,
    },
    uppercase: {
      enter: true,
      space: true,
      tab: true,
    },
  };
  selTag("h1", "h2", "h3", "h4", "h5", "h6");
  selTag("blockquote");
  selTag("blockquote");
  selTag("p");
  selTag("span");
  BASE_INPUT_EDITOR_CONFIG = {
    namespace: "Input",
    onError: (error) => {
      console.error(error);
    },
    nodes: [GhostTextNode],
  };
  DEFAULT_LIST_THEME = {
    ol: "ps-6 m-0",
    ul: "ps-6 m-0",
    listitem: "m-0",
    nested: {
      listitem: "list-none",
    },
    olDepth: ["ol0", "ol1", "ol2"],
    ulDepth: ["ul0", "ul1", "ul2"],
  };
  EMPTY_SLASH_COMMANDS = [];
  createMentionsEditorConfig = (mentionsConfig) => {
    if (!mentionsConfig?.mentionComponent) return BASE_INPUT_EDITOR_CONFIG;
    defaultMentionComponent = mentionsConfig.mentionComponent;
    var mentionNodeClass = ContextScopeMentionNode;
    return {
      ...BASE_INPUT_EDITOR_CONFIG,
      nodes: [
        ...(BASE_INPUT_EDITOR_CONFIG.nodes || []),
        mentionNodeClass,
        {
          replace: replace,
          with: (node) =>
            node.getType() !== replace.getType()
              ? node
              : new ContextScopeMentionNode(
                  node.getData(),
                  undefined,
                  mentionsConfig.mentionComponent
                ),
        },
      ],
    };
  };
  LexicalMessageInput = ({
    lexicalRef: lexicalRef,
    handleEnter: handleEnter,
    resolveWorkspaceUrlPreview: resolveWorkspaceUrlPreview,
    onDriveLinkResolveError: onDriveLinkResolveError,
    chatPills: chatPills,
    handleEscape: handleEscape,
    handleMediaPaste: handleMediaPaste,
    handleKeyDown: handleKeyDown,
    onEditorChange: onEditorChange,
    placeholder: placeholder,
    contentEditableClassName: contentEditableClassName,
    placeholderClassName: placeholderClassName,
    editorConfig: editorConfig,
    mentionsConfig: mentionsConfig,
    initialContent: initialContent,
    slashCommandItems: slashCommandItems,
    refetchSlashCommandsIfStale: refetchSlashCommandsIfStale,
    getMcpPrompt: getMcpPrompt,
    onMcpPromptFetchingChange: onMcpPromptFetchingChange,
    onMcpPromptError: onMcpPromptError,
    contextMenuPopupFn: contextMenuPopupFn,
    messageHistoryConfig: messageHistoryConfig,
    disabled: disabled,
    disableAutoFocus: disableAutoFocus,
    forcePlainTextPaste: forcePlainTextPaste,
    portalAnchorRef: portalAnchorRef,
    dropdownPlacement: dropdownPlacement,
    spellCheck: spellCheck,
    autoCorrect: autoCorrect,
    cascadeId: cascadeId,
    enterToSendOnTouch = false,
    sendWithModEnter = false,
    enableLists = false,
  }) => {
    var [menuOpen, setIsOpen] = React.useState(false),
      resolveContextUri = React.useContext(AgentServiceContext)?.resolveContextUri,
      inputComponentConfig = useFeatureManager().get("inputComponent"),
      enableGoogleWorkspaceMentions = inputComponentConfig?.enableGoogleWorkspaceMentions ?? false,
      items = slashCommandItems ?? EMPTY_SLASH_COMMANDS,
      { options: options, queryItems: queryItems } = useSlashCommandOptions({
        items: items,
        refetchIfStale: refetchSlashCommandsIfStale,
      });
    refetchSlashCommandsIfStale = React.useMemo(
      () => !!mentionsConfig || !(!slashCommandItems || !getMcpPrompt),
      [mentionsConfig, slashCommandItems, getMcpPrompt]
    );
    var isTouchInput = useIsTouchInput(),
      insertLineBreakOnEnter =
        (isTouchInput && !enterToSendOnTouch) || (!isTouchInput && sendWithModEnter);
    sendWithModEnter = React.useCallback(
      (event, editor) => {
        if (menuOpen) {
          editor.dispatchCommand(KEY_TAB_COMMAND, event);
          event.preventDefault();
        } else {
          var metaKey = event.metaKey || event.ctrlKey || event.altKey;
          if (insertLineBreakOnEnter && !metaKey) {
            editor.dispatchCommand(INSERT_LINE_BREAK_COMMAND, false);
          } else {
            handleEnter(event, editor);
          }
        }
      },
      [insertLineBreakOnEnter, handleEnter, menuOpen]
    );
    var handleEscape2 = React.useCallback(
        (event, editor) => {
          if (menuOpen || !handleEscape) return false;
          handleEscape(event, editor);
          return true;
        },
        [handleEscape, menuOpen]
      ),
      initialConfig = React.useMemo(
        () => createMentionsEditorConfig(mentionsConfig),
        [mentionsConfig]
      ),
      baseEditorConfig = editorConfig || initialConfig;
    editorConfig = !(!mentionsConfig?.mentionComponent && !editorConfig);
    initialConfig = React.useMemo(() => {
      var list = {
          ...DEFAULT_LIST_THEME,
          ...baseEditorConfig.theme?.list,
        },
        config = new Set([
          ...(baseEditorConfig.nodes ?? []),
          AutoLinkNode,
          ...(enableLists ? [ListNode, ListItemNode] : []),
        ]);
      list = {
        ...baseEditorConfig.theme,
        link: baseEditorConfig.theme?.link ?? "text-link",
        ...(enableLists && {
          list: list,
        }),
      };
      config = {
        ...baseEditorConfig,
        nodes: [...config],
        theme: list,
      };
      return initialContent
        ? {
            ...config,
            editorState: () => {
              var root = $getRoot(),
                paragraph = $createParagraphNode();
              paragraph.append($createTextNode(initialContent));
              root.append(paragraph);
            },
          }
        : config;
    }, [baseEditorConfig, enableLists, initialContent]);
    var value = React.useRef(null),
      editorRef = lexicalRef ?? value;
    React.useEffect(() => {
      if (
        !disableAutoFocus &&
        document.hasFocus() &&
        !document.activeElement?.closest(".no-focus-agent-input")
      ) {
        var editor = editorRef.current;
        editor?.focus(() => {
          var _rootElement = editor._rootElement;
          if (_rootElement && !_rootElement.contains(document.activeElement)) {
            _rootElement.focus({
              preventScroll: true,
            });
          }
        });
      }
    }, [disableAutoFocus, editorRef]);
    var recordError = useRecordError(),
      dispatchEditorCommand = React.useCallback(
        (command, payload) => {
          var editor = editorRef.current;
          if (editor) {
            editor._rootElement?.focus({
              preventScroll: true,
            });
            editor.dispatchCommand(command, payload);
          }
        },
        [editorRef]
      ),
      click = React.useCallback(async () => {
        try {
          let clipboardData = await readClipboardAsDataTransfer(),
            editor = editorRef.current;
          if (clipboardData && editor && editor._rootElement?.isConnected) {
            editor.focus();
            editor.dispatchCommand(
              paste,
              new ClipboardEvent("paste", {
                clipboardData: clipboardData,
              })
            );
          }
        } catch (error) {
          undefined;
          recordError(uiErrorIds.CONTEXT_MENU_PASTE_FAILED, error);
        }
      }, [editorRef, recordError]);
    lexicalRef = React.useCallback(() => {
      var editor = editorRef.current,
        hasSelection = false;
      if (editor) {
        editor.getEditorState().read(() => {
          var selection = $getSelection();
          hasSelection = $isRangeSelection(selection)
            ? !selection.isCollapsed()
            : $isNodeSelection(selection) && selection.getNodes().length > 0;
        });
      }
      return [
        createCutMenuItem(() => dispatchEditorCommand(CUT_COMMAND, null), hasSelection),
        createCopyMenuItem(() => dispatchEditorCommand(copy, null), hasSelection),
        navigator.clipboard
          ? {
              id: "paste",
              label: "Paste",
              enabled: true,
              click: click,
            }
          : undefined,
        {
          id: "select-all",
          label: "Select All",
          enabled: true,
          click: () =>
            dispatchEditorCommand(
              command6,
              new KeyboardEvent("keydown", {
                key: "a",
                ctrlKey: true,
              })
            ),
        },
      ];
    }, [editorRef, dispatchEditorCommand, click]);
    value = React.useMemo(
      () => ({
        portalAnchorRef: portalAnchorRef ?? null,
        dropdownPlacement: dropdownPlacement,
      }),
      [portalAnchorRef, dropdownPlacement]
    );
    return (
      <ContextMenu
        items={lexicalRef}
        legacyPopupFn={contextMenuPopupFn}
        className="relative w-full"
      >
        <div className="relative w-full">
          <MentionsDropdownContext.Provider value={value}>
            <SlashCommandMetadataProvider items={items}>
              <LexicalComposer initialConfig={initialConfig}>
                <RichTextPlugin
                  ErrorBoundary={ErrorBoundary}
                  placeholder={
                    <p
                      className={joinClassNames(
                        "pointer-events-none absolute left-2 right-2 top-2 z-0",
                        "select-none overflow-hidden text-ellipsis",
                        "whitespace-nowrap leading-6 text-foreground opacity-60",
                        placeholderClassName
                      )}
                    >
                      {placeholder}
                    </p>
                  }
                  contentEditable={
                    <MessageInputContentEditable
                      className={joinClassNames(
                        enableLists &&
                          "[&>ol.ol-3d]:ps-9 [&>ol.ol-4d]:ps-12 [&_ol.ol0]:list-decimal [&_ol.ol1]:list-[lower-alpha] [&_ol.ol2]:list-[lower-roman] [&_ul.ul0]:list-disc [&_ul.ul1]:list-[circle] [&_ul.ul2]:list-[square]",
                        contentEditableClassName
                      )}
                      menuOpen={menuOpen}
                      hasAutocomplete={refetchSlashCommandsIfStale}
                      spellCheck={spellCheck}
                      autoCorrect={autoCorrect}
                      enterKeyHint={isTouchInput && enterToSendOnTouch ? "send" : undefined}
                    />
                  }
                />
                {enableLists && (
                  <EditorListPlugin
                    isTouchInput={isTouchInput}
                    enterToSendOnTouch={enterToSendOnTouch}
                    menuOpen={menuOpen}
                  />
                )}
                <EditorKeybindingsPlugin
                  onEnter={sendWithModEnter}
                  onEscape={handleEscape2}
                  onKeyDown={handleKeyDown}
                />
                <AndroidChromeImePlugin />
                <SplitBeforeInlineDecoratorPlugin />
                <AutoLinkPlugin />
                {mentionsConfig && (
                  <ContextMentionsPlugin provider={mentionsConfig.provider} setIsOpen={setIsOpen} />
                )}
                {slashCommandItems && getMcpPrompt && (
                  <SlashCommandsPlugin
                    options={options}
                    queryItems={queryItems}
                    getMcpPrompt={getMcpPrompt}
                    setIsOpen={setIsOpen}
                    onFetchingChange={onMcpPromptFetchingChange}
                    onError={onMcpPromptError}
                  />
                )}
                <ClipboardPastePlugin
                  onMediaPaste={handleMediaPaste}
                  forcePlainText={forcePlainTextPaste}
                />
                <FileDropSelectionPlugin />
                {editorConfig && (enableGoogleWorkspaceMentions || !!resolveContextUri) && (
                  <DriveLinkPlugin
                    resolveWorkspaceUrlPreview={
                      enableGoogleWorkspaceMentions ? resolveWorkspaceUrlPreview : undefined
                    }
                    resolveContextUri={resolveContextUri}
                    onResolveError={onDriveLinkResolveError}
                  />
                )}
                {chatPills && chatPills.length > 0 && <DecoratorPastePlugin pills={chatPills} />}
                <PendingMentionGuardPlugin />
                <HistoryPlugin />
                {messageHistoryConfig && <MessageHistoryPlugin config={messageHistoryConfig} />}
                <StripFormattingPlugin />
                {onEditorChange && <OnChangePlugin onChange={onEditorChange} />}
                <EditableStatePlugin disabled={disabled} />
                <InlineCompletionPlugin
                  disabled={disabled || inputComponentConfig?.disableInlineCompletion}
                  cascadeId={cascadeId}
                />
                <EditorRefPlugin editorRef={editorRef} />
              </LexicalComposer>
            </SlashCommandMetadataProvider>
          </MentionsDropdownContext.Provider>
        </div>
      </ContextMenu>
    );
  };
  MessageInputContentEditable = ({
    className: className,
    menuOpen: menuOpen,
    hasAutocomplete: hasAutocomplete,
    spellCheck = false,
    autoCorrect = false,
    autoCapitalize = autoCorrect ? "sentences" : "off",
    autoComplete = autoCorrect ? "on" : "off",
    enterKeyHint: enterKeyHint,
  }) => (
    <ContentEditable
      aria-label="Message input"
      role={hasAutocomplete ? "combobox" : "textbox"}
      aria-autocomplete={hasAutocomplete ? "list" : undefined}
      aria-expanded={hasAutocomplete ? menuOpen : undefined}
      className={joinClassNames(
        "max-h-[300px] rounded-md cursor-text overflow-x-hidden overflow-y-auto leading-6 p-2 outline-none transition-all duration-100 [&_p]:[unicode-bidi:plaintext] [&_li]:[unicode-bidi:plaintext]",
        className
      )}
      spellCheck={spellCheck}
      autoCorrect={autoCorrect ? "on" : "off"}
      autoCapitalize={autoCapitalize}
      autoComplete={autoComplete}
      enterKeyHint={enterKeyHint}
    />
  );
  CommentBox = ({
    absolutePositioning: absolutePositioning,
    onCancel: onCancel,
    onSubmit: onSubmit,
    onDelete: onDelete,
    fileUri: fileUri,
    initialComment: initialComment,
    placeholder = "Leave a comment",
    submitLabel = "Add Comment",
    cancelOnClickOutsideWhileEmpty: cancelOnClickOutsideWhileEmpty,
    disableAutoFocus: disableAutoFocus,
    layout: layout,
    positioningMetadata: positioningMetadata,
    rootRef: rootRef,
  }) => {
    var editorRef = React.useRef(null),
      ref = React.useRef(null),
      {
        initialText: initialText,
        saveDraftComment: saveDraftComment,
        clearDraftComment: clearDraftComment,
      } = useDraftCommentState({
        fileUri: fileUri,
        initialComment: initialComment,
        ...positioningMetadata,
      }),
      [disabled, setDisabled] = React.useState(!initialText),
      shouldCancelOnClickOutside = cancelOnClickOutsideWhileEmpty ?? layout !== "inline",
      {
        startStreaming: startStreaming,
        stopStreaming: stopStreaming,
        isStreaming: isStreaming,
        hasMicrophone: hasMicrophone,
        isAudioStreamingAvailable: isAudioStreamingAvailable,
      } = useVoiceDictation({
        editorRef: editorRef,
      });
    useCommandHandler(
      isAudioStreamingAvailable && hasMicrophone ? "toggleVoiceRecording" : undefined,
      () => {
        if (isStreaming) {
          stopStreaming();
        } else {
          startStreaming();
        }
      },
      undefined,
      {
        canExecute: (Q) => isTargetWithinContainer(ref, Q),
        ignorePaneScope: true,
      }
    );
    var handleClick2 = React.useCallback(() => {
      if (editorRef.current) {
        var editorState = editorRef.current.getEditorState();
        editorState = serializeTextOrScopeItems(editorStateJsonToChunks(editorState.toJSON()));
        onSubmit(editorState);
        clearDraftComment();
      }
    }, [onSubmit, clearDraftComment]);
    initialComment = React.useCallback(() => {
      clearDraftComment();
      onDelete?.();
    }, [onDelete, clearDraftComment]);
    var handleClick = React.useCallback(() => {
        clearDraftComment();
        onCancel();
      }, [clearDraftComment, onCancel]),
      latestRef4 = useLatestRef4(clearDraftComment),
      latestRef42 = useLatestRef4(onCancel);
    React.useEffect(() => {
      var handleMouseDown = (event) => {
        event = ref.current && !ref.current.contains(event.target);
        if (shouldCancelOnClickOutside && event && disabled) {
          latestRef4.current();
          latestRef42.current();
        }
      };
      document.addEventListener("mousedown", handleMouseDown);
      return () => {
        document.removeEventListener("mousedown", handleMouseDown);
      };
    }, [disabled, shouldCancelOnClickOutside, layout, latestRef42, latestRef4]);
    cancelOnClickOutsideWhileEmpty = React.useCallback(
      (event, editor) => {
        if (!event.shiftKey) {
          event.preventDefault();
          event.stopPropagation();
          clearLexicalEditor(editor);
          handleClick2();
        }
      },
      [handleClick2]
    );
    positioningMetadata = React.useCallback(
      (event, editor) => {
        event.preventDefault();
        if (isEditorStateEmpty(editor.getEditorState())) {
          handleClick();
        }
      },
      [handleClick]
    );
    var isAbsolutePositioned = !!absolutePositioning,
      handleEditorChange = React.useCallback(() => {
        if (editorRef.current) {
          var editorState = editorRef.current.getEditorState();
          setDisabled(isEditorStateEmpty(editorState));
          editorState = serializeTextOrScopeItems(editorStateJsonToChunks(editorState.toJSON()));
          saveDraftComment(editorState);
          if (isAbsolutePositioned) {
            ref.current?.scrollIntoView({
              block: "nearest",
              inline: "nearest",
            });
          }
        }
      }, [saveDraftComment, isAbsolutePositioned]),
      ref2 = React.useRef(fileUri);
    React.useEffect(() => {
      if (fileUri !== undefined && ref2.current !== fileUri) {
        onCancel();
      }
      ref2.current = fileUri;
    }, [fileUri, onCancel]);
    React.useEffect(() => {
      if (isAbsolutePositioned) {
        ref.current?.scrollIntoView({
          block: "nearest",
          inline: "nearest",
        });
      }
    }, [isAbsolutePositioned]);
    var { popup: popup } = useContextMenuPopup();
    layout = layout === "inline";
    return (
      <div
        data-testid="comment-box"
        data-find-ignore="true"
        className={joinClassNames(
          layout
            ? "w-full p-2 bg-card rounded-xl border shadow-sm"
            : joinClassNames(
                "surface-glass rounded-xl border bg-muted p-2 shadow-sm",
                absolutePositioning ? "max-w-[480px]" : "max-w-full",
                absolutePositioning?.right === undefined && "w-[min(480px,calc(100vw-24px))]"
              ),
          absolutePositioning && "absolute z-50"
        )}
        ref={(current) => {
          ref.current = current;
          rootRef?.(current);
        }}
        style={absolutePositioning}
      >
        <div className="flex flex-col gap-2 w-full">
          <div className="w-full">
            <LexicalMessageInput
              lexicalRef={editorRef}
              handleEnter={cancelOnClickOutsideWhileEmpty}
              onEditorChange={handleEditorChange}
              handleEscape={positioningMetadata}
              placeholder={placeholder}
              initialContent={initialText}
              disableAutoFocus={disableAutoFocus}
              contentEditableClassName={joinClassNames(
                "!py-1",
                layout ? "bg-transparent" : "bg-secondary"
              )}
              placeholderClassName="!top-1"
              contextMenuPopupFn={popup}
            />
          </div>
          <div className="flex justify-end gap-1 items-center">
            {onDelete ? (
              <button
                data-testid="comment-box-delete"
                onClick={initialComment}
                type="button"
                className="cursor-pointer rounded-md px-2 py-1 transition-opacity text-muted-foreground hover:text-red-500 mr-auto"
              >
                Delete
              </button>
            ) : (
              <button
                data-testid="comment-box-cancel"
                onClick={handleClick}
                type="button"
                className="cursor-pointer rounded-md px-2 py-1 transition-opacity text-muted-foreground hover:text-secondary-foreground mr-auto"
              >
                Cancel
              </button>
            )}
            {onDelete && (
              <button
                data-testid="comment-box-cancel"
                onClick={handleClick}
                type="button"
                className="cursor-pointer rounded-md px-2 py-1 transition-opacity text-muted-foreground hover:text-secondary-foreground"
              >
                Cancel
              </button>
            )}
            {isAudioStreamingAvailable && hasMicrophone && (
              <VoiceRecordButton
                isRecording={isStreaming}
                onStart={startStreaming}
                onStop={stopStreaming}
              />
            )}
            <Button
              data-testid="comment-box-submit"
              onClick={handleClick2}
              disabled={disabled}
              size="sm"
              variant="primary"
              className="whitespace-nowrap"
            >
              {submitLabel}
            </Button>
          </div>
        </div>
      </div>
    );
  };
  CommentCard = ({ layout: layout, ...props }) => {
    var [isEditing, setIsEditing] = React.useState(props.initialIsEditing ?? false);
    React.useEffect(() => {
      if (props.initialIsEditing !== undefined) {
        setIsEditing(props.initialIsEditing);
      }
    }, [props.initialIsEditing]);
    if (isEditing) {
      var src = !!props.pendingComment;
      return (
        <CommentBox
          fileUri={props.fileUri}
          positioningMetadata={
            props.fileUri
              ? {
                  groupKey: `edit:${props.commentId}`,
                  selectionContext: props.selectionContext,
                }
              : undefined
          }
          initialComment={props.pendingComment}
          onSubmit={(comment) => {
            props.onSubmit(comment);
            setIsEditing(false);
            props.onEditComplete?.();
          }}
          onCancel={() => {
            setIsEditing(false);
            props.onEditComplete?.();
          }}
          onDelete={() => {
            props.deleteComment(props.commentId);
          }}
          placeholder={src ? "Edit comment" : "Leave a comment"}
          submitLabel={src ? "Save Comment" : "Submit"}
          cancelOnClickOutsideWhileEmpty={false}
          layout={layout}
        />
      );
    }
    src = props.selectionContext?.croppedImageDataUrl;
    return (
      <div
        data-testid="comment-card"
        data-comment-id={props.commentId}
        className={joinClassNames(
          layout === "inline"
            ? "w-full p-2 bg-card rounded-xl border shadow-sm transition-colors"
            : "surface-opaque border bg-muted w-full max-w-[480px] rounded-xl p-2 shadow-sm transition-colors"
        )}
      >
        {isImageDataUrl(src) && (
          <div className="px-2 pt-1 pb-0.5">
            <img
              data-testid="comment-cropped-screenshot"
              src={src}
              alt="Selected element preview"
              className="max-h-32 max-w-full rounded-md border border-border object-contain"
            />
          </div>
        )}
        <div
          data-testid="comment-card-text"
          className="whitespace-pre-wrap select-text break-words px-2 py-1"
        >
          {props.pendingComment}
        </div>
        <div className="flex justify-end gap-1 items-center mt-2 w-full">
          <button
            data-testid="comment-card-delete"
            onClick={() => {
              props.deleteComment(props.commentId);
            }}
            type="button"
            className="cursor-pointer rounded-md px-2 py-1 transition-opacity text-muted-foreground hover:text-red-500 mr-auto"
          >
            Delete
          </button>
          <Button
            data-testid="comment-card-edit"
            onClick={() => {
              setIsEditing(true);
              props.onEditStart?.();
            }}
            variant="secondary"
            size="sm"
          >
            Edit Comment
          </Button>
        </div>
      </div>
    );
  };
  PendingCommentItem = ({
    commentId: commentId,
    pendingComments: pendingComments,
    removeComment: removeComment,
    editComment: editComment,
    isHovered = false,
    initialIsEditing = false,
    onEditStart: onEditStart,
    onEditComplete: onEditComplete,
    layout: layout,
    activeCommentTarget: activeCommentTarget,
    onActiveCommentTargetFocused: onActiveCommentTargetFocused,
    fileUri: fileUri,
  }) => {
    var [initialIsEditing2, setInitialIsEditing2] = React.useState(initialIsEditing),
      ref = React.useRef(null);
    React.useEffect(() => {
      if (activeCommentTarget?.id && activeCommentTarget.id === commentId) {
        if (activeCommentTarget.mode === "edit") {
          setInitialIsEditing2(true);
          onEditStart?.();
        } else {
          if (document.hasFocus()) {
            ref.current?.focus();
          }
        }
        var timeoutId = setTimeout(() => onActiveCommentTargetFocused?.());
        return () => clearTimeout(timeoutId);
      }
    }, [activeCommentTarget, commentId, onActiveCommentTargetFocused, onEditStart]);
    return (initialIsEditing = React.useMemo(
      () => pendingComments.find((item) => item.id === commentId),
      [pendingComments, commentId]
    )) ? (
      <div
        ref={ref}
        tabIndex={-1}
        data-find-ignore="true"
        style={
          isHovered
            ? {
                "--is-hovered": "true",
              }
            : undefined
        }
      >
        <CommentCard
          commentId={commentId}
          pendingComment={initialIsEditing.comment}
          fileUri={fileUri}
          selectionContext={initialIsEditing.initialPositioning}
          onSubmit={(comment) => {
            editComment(commentId, comment);
          }}
          deleteComment={() => removeComment(commentId)}
          initialIsEditing={initialIsEditing2}
          onEditStart={() => {
            setInitialIsEditing2(true);
            onEditStart?.();
          }}
          onEditComplete={() => {
            setInitialIsEditing2(false);
            onEditComplete?.();
          }}
          layout={layout}
        />
      </div>
    ) : null;
  };
  CommentBubble = ({
    commentId: commentId,
    top: top,
    isHovered: isHovered,
    onCommentHover: onCommentHover,
    pendingComments: pendingComments,
    editComment: editComment,
    removeComment: removeComment,
    popoverWidth: popoverWidth,
    activeCommentTarget: activeCommentTarget,
    onActiveCommentTargetFocused: onActiveCommentTargetFocused,
    onActiveCommentTargetDismissed: onActiveCommentTargetDismissed,
    disableScrollIntoView = false,
    fileUri: fileUri,
  }) => {
    var [isOpen, setIsOpen] = React.useState(false),
      [isBubbleHovered, setIsBubbleHovered] = React.useState(false),
      [isFocused, setIsFocused] = React.useState(false),
      [initialIsEditing, setInitialIsEditing] = React.useState(false),
      ref = React.useRef(null),
      ref2 = React.useRef(null),
      latestRef4 = useLatestRef4(activeCommentTarget),
      latestRef42 = useLatestRef4(onActiveCommentTargetFocused),
      latestRef43 = useLatestRef4(onActiveCommentTargetDismissed),
      undefinedRef = React.useRef(undefined);
    onActiveCommentTargetFocused = React.useCallback(() => {
      setIsOpen(true);
      setInitialIsEditing(true);
    }, []);
    var handleEditComplete = React.useCallback(() => {
      setIsOpen(false);
      setInitialIsEditing(false);
      if (latestRef4.current?.id === commentId) {
        latestRef43.current?.();
      }
    }, [latestRef4, commentId, latestRef43]);
    React.useEffect(() => {
      if (activeCommentTarget?.id && activeCommentTarget.id === commentId) {
        var current = `${activeCommentTarget.id}:${activeCommentTarget.timestamp ?? 0}`;
        if (undefinedRef.current !== current) {
          undefinedRef.current = current;
          if (activeCommentTarget.mode === "edit") {
            setIsOpen(true);
            setInitialIsEditing(true);
          } else {
            setIsOpen(true);
            setInitialIsEditing(false);
            if (document.hasFocus()) {
              ref2.current?.focus();
            }
          }
          latestRef42.current?.();
        }
      } else undefinedRef.current = undefined;
    }, [activeCommentTarget, commentId, latestRef42]);
    var showPopover = isOpen || isBubbleHovered || isFocused;
    React.useEffect(() => {
      if (!(disableScrollIntoView || (!isFocused && !isOpen))) {
        if (typeof ref2.current?.scrollIntoView === "function") {
          ref2.current.scrollIntoView({
            behavior: "auto",
            block: "center",
          });
        }
      }
    }, [disableScrollIntoView, top, isFocused, isOpen]);
    React.useEffect(() => {
      if (isOpen && !initialIsEditing) {
        var handleMouseDown = (event) => {
            if (ref.current && !ref.current.contains(event.target)) {
              setIsOpen(false);
              if (latestRef4.current?.id === commentId) {
                latestRef43.current?.();
              }
            }
          },
          handleKeyDown = (event) => {
            if (event.key === "Escape") {
              setIsOpen(false);
              if (latestRef4.current?.id === commentId) {
                latestRef43.current?.();
              }
            }
          };
        document.addEventListener("mousedown", handleMouseDown);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
          document.removeEventListener("mousedown", handleMouseDown);
          document.removeEventListener("keydown", handleKeyDown);
        };
      }
    }, [latestRef4, commentId, isOpen, initialIsEditing, latestRef43]);
    return (
      <div
        ref={ref}
        className="absolute pointer-events-auto w-full flex items-center justify-center"
        style={{
          top: top - 8,
          height: 28,
        }}
        onMouseEnter={() => {
          setIsBubbleHovered(true);
          onCommentHover(commentId);
        }}
        onMouseLeave={() => {
          setIsBubbleHovered(false);
          onCommentHover(null);
        }}
      >
        <Button
          ref={ref2}
          data-testid="comment-bubble-button"
          variant={isOpen ? "primary" : "secondary"}
          size="icon-sm"
          className={joinClassNames(
            "rounded-full cursor-pointer p-0",
            !isOpen &&
              (isBubbleHovered || isFocused || isHovered
                ? "text-foreground"
                : "text-secondary-foreground")
          )}
          onClick={() => {
            var shouldOpen = !(isOpen && initialIsEditing);
            setIsOpen(shouldOpen);
            setInitialIsEditing(shouldOpen);
            if (!(shouldOpen || activeCommentTarget?.id !== commentId)) {
              onActiveCommentTargetDismissed?.();
            }
          }}
          onFocus={() => {
            setIsFocused(true);
            onCommentHover(commentId);
          }}
          onBlur={() => {
            setIsFocused(false);
            onCommentHover(null);
          }}
        >
          <SymbolIcon name="chat_bubble" className="h-4 w-4" />
        </Button>
        {showPopover &&
          React.createElement(
            "div",
            {
              ["data-comment-bubble-popover"]: "true",
              className: "absolute right-full pr-2 top-0 z-50",
              style: {
                width: popoverWidth,
              },
            },
            <PendingCommentItem
              key={initialIsEditing ? "edit" : "view"}
              commentId={commentId}
              pendingComments={pendingComments}
              editComment={editComment}
              removeComment={removeComment}
              fileUri={fileUri}
              layout="floating"
              isHovered
              initialIsEditing={initialIsEditing}
              onEditStart={onActiveCommentTargetFocused}
              onEditComplete={handleEditComplete}
            />
          )}
      </div>
    );
  };
  toRectStyle = (rect) => ({
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
  });
  SelectionPopupContainer = ({
    className: className,
    containerRef: containerRef,
    positionOptions: positionOptions,
    children: children,
    selection: selection,
    isActive: isActive,
    dismiss: dismiss,
    width: width,
  }) => {
    if (!isActive) return null;
    children =
      typeof children === "function"
        ? children({
            selection: selection,
            dismiss: dismiss,
          })
        : children;
    isActive = containerRef?.current;
    var containerRect = isActive?.getBoundingClientRect();
    containerRef = isActive?.scrollTop ?? 0;
    dismiss = isActive?.scrollLeft ?? 0;
    isActive = containerRect || new DOMRect(0, 0, window.innerWidth, window.innerHeight);
    selection = selection.popupAnchor ?? selection;
    selection = containerRect ? selection.localRect : selection.viewportRect;
    containerRect = positionOptions?.position?.y || "top";
    var paddingX = positionOptions?.containerPadding?.x || 0,
      paddingY = positionOptions?.containerPadding?.y || 0,
      popupWidth = width || 0;
    width = {};
    switch (positionOptions?.position?.x || "left") {
      case "left":
        width.left = Math.min(
          Math.max(selection.left, dismiss + paddingX),
          dismiss + isActive.width - paddingX
        );
        break;
      case "right":
        width.left = Math.min(
          Math.max(selection.right, dismiss + paddingX),
          dismiss + isActive.width - paddingX - popupWidth
        );
    }
    positionOptions = {};
    switch (containerRect) {
      case "top":
        positionOptions.bottom = Math.min(
          Math.max(selection.top, containerRef + paddingY),
          containerRef + isActive.height - paddingY
        );
        break;
      case "bottom":
        positionOptions.top = Math.min(
          Math.max(selection.bottom, containerRef + paddingY),
          containerRef + isActive.height - paddingY
        );
    }
    positionOptions = {
      ...width,
      ...positionOptions,
      position: "absolute",
      maxWidth: `calc(${isActive.width}px - ${paddingX * 2}px)`,
      maxHeight: `calc(${isActive.height}px - ${paddingY * 2}px)`,
      overflow: "visible",
    };
    return (
      <div
        className={joinClassNames("absolute select-none z-50", className)}
        style={positionOptions}
      >
        {children}
      </div>
    );
  };
  SelectionPopup = ({
    selectionAreaRef: selectionAreaRef,
    handleStartComment: handleStartComment,
    fileUri: fileUri2,
    selection: selection,
    clearSelection: clearSelection,
    supportsLineNumbers = true,
    externalSelection = false,
  }) => {
    var { getActiveInputBox: getActiveInputBox, isNoop: isNoop } =
        React.useContext(InputRegistryContext),
      isCodeSearchEnabled = useFeatureManager().get("codeSearchFeature"),
      getCodeSearchUrl = useBuildBindings()?.codeSearch?.getCodeSearchUrl;
    isCodeSearchEnabled = !!isCodeSearchEnabled && !!getCodeSearchUrl;
    var keybindingLabel = useKeybindingLabel("insertMentionSelection"),
      logClickEvent = useLogClickEvent();
    useCommandHandler(
      selection ? "artifactStartComment" : undefined,
      () => {
        if (selection) {
          handleStartComment(selection);
          clearSelection();
        }
      },
      undefined,
      {
        canExecute: () => {
          if (isEditableElement(document.activeElement)) return false;
          if (externalSelection) return !!selection;
          var selectionArea = selectionAreaRef.current,
            selection2 = window.getSelection();
          return (
            !!selectionArea &&
            !!selection2 &&
            selection2.rangeCount > 0 &&
            !selection2.isCollapsed &&
            selectionArea.contains(selection2.anchorNode)
          );
        },
      }
    );
    var keybindingLabel2 = useKeybindingLabel("artifactStartComment"),
      fileUri =
        fileUri2 ??
        (selection?.element instanceof HTMLElement
          ? selection.element.getAttribute("data-file-uri")
          : null) ??
        undefined,
      canOpenCodeSearch =
        isCodeSearchEnabled &&
        !!fileUri &&
        !!getCodeSearchUrl({
          fileUri: fileUri,
        }),
      canQuoteSelection = !!fileUri && !isNoop,
      handleOpenCodeSearch = React.useCallback(() => {
        if (fileUri && selection && getCodeSearchUrl) {
          var fileUri2 = parseUri(fileUri)
            .with({
              fragment: `L${selection.context.startLine}-${selection.context.endLine}`,
            })
            .toString();
          if (
            (fileUri2 = getCodeSearchUrl({
              fileUri: fileUri2,
            }))
          ) {
            windowOpen(window, fileUri2, "_blank", "noopener,noreferrer");
            clearSelection();
          }
        }
      }, [fileUri, selection, clearSelection, getCodeSearchUrl]),
      handleQuoteSelection = React.useCallback(() => {
        quoteSelectionToEditor({
          fileUri: fileUri,
          selection: selection,
          editor: getActiveInputBox()?.lexicalRef.current,
          clearSelection: clearSelection,
          supportsLineNumbers: supportsLineNumbers,
        });
      }, [fileUri, selection, clearSelection, getActiveInputBox, supportsLineNumbers]),
      commandMetadata = useCommandMetadata("insertCodeSearchSelection");
    useCommandHandler(
      canQuoteSelection && selection ? "insertMentionSelection" : undefined,
      handleQuoteSelection
    );
    useCommandHandler(
      canOpenCodeSearch && selection ? "insertCodeSearchSelection" : undefined,
      handleOpenCodeSearch
    );
    return selection ? (
      <SelectionPopupContainer
        containerRef={selectionAreaRef}
        selection={selection}
        isActive={!!selection}
        dismiss={clearSelection}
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
          ((keybindingLabel2?.length ?? 0) > 2 ? 140 : 100) +
          (canQuoteSelection ? 90 : 0) +
          (canOpenCodeSearch ? 30 : 0)
        }
        className="selection-popup overflow-visible z-50"
      >
        {() => (
          <div
            className="agy-selection-pill surface-glass flex rounded-md bg-muted text-foreground border border-border shadow-sm overflow-hidden"
            onMouseDownCapture={(event) => {
              event.preventDefault();
            }}
            onPointerDownCapture={(event) => {
              event.preventDefault();
            }}
          >
            <button
              data-testid="selection-comment-button"
              className={joinClassNames(
                "flex items-center gap-1 justify-center px-2 py-1 transition-colors cursor-pointer hover:bg-secondary text-sm",
                "flex-1"
              )}
              onClick={() => {
                handleStartComment(selection);
                clearSelection();
              }}
            >
              <span className="text-sm">Comment</span>
              {keybindingLabel2 && <span className="text-sm opacity-50">{keybindingLabel2}</span>}
            </button>
            {canQuoteSelection && (
              <button
                data-testid="selection-popup-quote-button"
                className={joinClassNames(
                  "flex items-center gap-1 justify-center px-2 py-1 transition-colors cursor-pointer hover:bg-secondary text-sm",
                  "border-l border-border"
                )}
                onClick={() => {
                  logClickEvent(analyticsEvents.SELECTION_MENTION_INSERT, "selection_popup");
                  handleQuoteSelection();
                }}
              >
                <span className="text-sm">Quote</span>
                {keybindingLabel && <span className="text-sm opacity-50">{keybindingLabel}</span>}
              </button>
            )}
            {canOpenCodeSearch && (
              <>
                <button
                  data-testid="selection-code-search-button"
                  data-tooltip-id="selection-code-search-tooltip"
                  aria-label="Open in Code Search"
                  className={joinClassNames(
                    "flex items-center gap-1 justify-center px-2 py-1 transition-colors cursor-pointer hover:bg-secondary text-sm",
                    "border-l border-border",
                    "px-1.5"
                  )}
                  onClick={() => {
                    logClickEvent(analyticsEvents.CODE_SEARCH_OPEN, "selection_popup");
                    handleOpenCodeSearch();
                  }}
                >
                  <SymbolIcon name="open_in_new" className="h-3.5 w-3.5" />
                </button>
                <KeybindingTooltip
                  id="selection-code-search-tooltip"
                  text="Open in Code Search"
                  keybinding={commandMetadata?.keybindings}
                />
              </>
            )}
          </div>
        )}
      </SelectionPopupContainer>
    ) : null;
  };
  EMPTY_ANCHOR_RECTS = {};
  noopCallback = () => {};
  BrowserCommentOverlay = React.forwardRef(function (
    {
      overlayHost: overlayHost,
      selection: selection,
      clearSelection: clearSelection,
      pageUrl: pageUrl,
      submitComment: submitComment,
      pendingComments = [],
      anchorRects = EMPTY_ANCHOR_RECTS,
      editComment: editComment,
      removeComment: removeComment,
      activeCommentTarget: activeCommentTarget,
      onActiveCommentTargetFocused: onActiveCommentTargetFocused,
      onActiveCommentTargetDismissed: onActiveCommentTargetDismissed,
      onActivateComment: onActivateComment,
      onDraftAnchorChange: onDraftAnchorChange,
      hideSelectionPopup = false,
      guestPaintsCommentHighlights = false,
      isInspectMode = false,
      onParkedDraftChange: onParkedDraftChange,
      onRequestHostFocus: onRequestHostFocus,
    },
    handleSubmit
  ) {
    var { logEvent: logEvent } = useLogEvent(),
      scale = useWebviewOverlayScale(overlayHost),
      { getActiveInputBox: getActiveInputBox, isNoop: isNoop } =
        React.useContext(InputRegistryContext),
      latestRef4 = useLatestRef4(onRequestHostFocus),
      cancelPendingRef = React.useRef(null);
    React.useEffect(
      () => () => {
        cancelPendingRef.current?.();
      },
      []
    );
    var fileUri = React.useMemo(() => stripNonRouteHash(pageUrl), [pageUrl]),
      canComment = !(!fileUri || fileUri === "about:blank"),
      scope = useCommentScope(),
      key = buildUriWithGroupKey(fileUri),
      store = useStore(),
      dispatch = useDispatch(),
      hasSavedDraft = useSelector((state) => {
        state = state.comments.drafts[scope]?.[key];
        return canComment && state?.surface === "browser_page" && state.text.trim().length > 0;
      }),
      clearSavedDraft = React.useCallback(() => {
        if (key) {
          dispatch(
            clearDraftComment({
              scope: scope,
              key: key,
            })
          );
        }
      }, [dispatch, scope, key]),
      [hoveredCommentId, handleCommentHover] = React.useState(null),
      [optimisticAnchorRects, setOptimisticAnchorRects] = React.useState(() => new Map()),
      [staleDraftAnchor, setStaleDraftAnchor] = React.useState(undefined);
    if (staleDraftAnchor !== undefined && anchorRects.__agy_draft_comment__ !== staleDraftAnchor) {
      setStaleDraftAnchor(undefined);
    }
    var scaledAnchorRects = React.useMemo(() => {
      var scaledRects = {};
      for (let [entryKey, entryRects] of Object.entries(anchorRects)) {
        let commentId = entryKey,
          rects = entryRects;
        if (commentId !== "__agy_draft_comment__") {
          scaledRects[commentId] = toScaledDomRects(rects, scale);
        }
      }
      return scaledRects;
    }, [anchorRects, scale]);
    onRequestHostFocus = anchorRects.__agy_draft_comment__;
    var freshDraftAnchor = onRequestHostFocus !== staleDraftAnchor ? onRequestHostFocus : undefined;
    onRequestHostFocus = React.useMemo(
      () =>
        freshDraftAnchor === undefined
          ? scaledAnchorRects
          : {
              ...scaledAnchorRects,
              __agy_draft_comment__: toScaledDomRects(freshDraftAnchor, scale),
            },
      [scaledAnchorRects, freshDraftAnchor, scale]
    );
    var {
      commentSelection: commentSelection,
      autoFocus: autoFocus,
      draftOverlayRects: draftOverlayRects,
      hasResolvedDraftAnchor: hasResolvedDraftAnchor,
      startComment: startComment,
      clearDraft: clearDraft,
    } = useDraftCommentSelection({
      fileUri: fileUri,
      surface: "browser_page",
      draftAnchorId: "__agy_draft_comment__",
      anchorRects: onRequestHostFocus,
      onReset: () => {
        setOptimisticAnchorRects((prev) => (prev.size > 0 ? new Map() : prev));
      },
    });
    React.useEffect(() => {
      if (onDraftAnchorChange) {
        var context = commentSelection?.context,
          locator = context?.locator?.trim();
        if (context && (context.textSelection || locator)) {
          var draftAnchor = {
            id: "__agy_draft_comment__",
            text: context.textSelection,
            beforeText: context.beforeText ?? "",
            afterText: context.afterText ?? "",
          };
          if (locator) {
            draftAnchor.locator = locator;
          }
          if (context.isElementSelection) {
            draftAnchor.isElementSelection = true;
          }
          onDraftAnchorChange(draftAnchor);
        } else onDraftAnchorChange(null);
      }
    }, [commentSelection, onDraftAnchorChange]);
    var scaledSelection = React.useMemo(
        () => (selection ? toWebviewCommentSelection(selection, scale) : null),
        [selection, scale]
      ),
      hasSelection = scaledSelection !== null,
      selectionOverlayMode =
        (hideSelectionPopup = canComment && !hideSelectionPopup) && !isInspectMode && hasSelection,
      ref = React.useRef(null),
      ref2 = React.useRef(null),
      [gutterContainer, setGutterContainer] = React.useState(null),
      [bubbleMode, setBubbleMode] = React.useState(null),
      [isBubbleActive, setIsBubbleActive] = React.useState(false);
    onRequestHostFocus = React.useCallback((current) => {
      ref2.current = current;
      setGutterContainer(current);
      if (!current) {
        setBubbleMode(null);
        setIsBubbleActive(false);
        handleCommentHover(null);
      }
    }, []);
    var layout = commentSelection !== null && autoFocus,
      [prevCommentSelection, setPrevCommentSelection] = React.useState(commentSelection),
      [isDraftBoxOpen, setIsDraftBoxOpen] = React.useState(layout),
      [draftBoxKey, setDraftBoxKey] = React.useState(0),
      [focusTrigger, setFocusTrigger] = React.useState(0);
    if (prevCommentSelection !== commentSelection) {
      setPrevCommentSelection(commentSelection);
      setStaleDraftAnchor(
        commentSelection !== null ? anchorRects.__agy_draft_comment__ : undefined
      );
      setIsDraftBoxOpen(layout);
    }
    if (!(
      !guestPaintsCommentHighlights ||
      commentSelection === null ||
      isDraftBoxOpen ||
      hasSavedDraft
    )) {
      clearDraft();
    }
    var handleStartComment = React.useCallback(
        (nextSelection) => {
          setIsDraftBoxOpen(true);
          setFocusTrigger((prev) => prev + 1);
          startComment(nextSelection);
          if (fileUri) {
            setDraftBoxKey((prev) => prev + 1);
            clearSavedDraft();
          }
        },
        [startComment, fileUri, clearSavedDraft]
      ),
      [prevActiveCommentTarget, setPrevActiveCommentTarget] = React.useState(activeCommentTarget);
    if (prevActiveCommentTarget !== activeCommentTarget) {
      setPrevActiveCommentTarget(activeCommentTarget);
      if (activeCommentTarget?.id) {
        setIsBubbleActive(true);
      }
    }
    React.useEffect(() => {
      if (gutterContainer) {
        var lastMode = undefined,
          syncBubbleMode = () => {
            var nextMode =
              gutterContainer.querySelector('[data-testid="comment-box"]') !== null
                ? "edit"
                : gutterContainer.querySelector('[data-comment-bubble-popover="true"]') !== null
                  ? "view"
                  : null;
            if (nextMode !== lastMode) {
              lastMode = nextMode;
              setBubbleMode(nextMode);
              setIsBubbleActive(nextMode !== null);
            }
          };
        syncBubbleMode();
        if (typeof MutationObserver !== "undefined") {
          var mutationObserver = new MutationObserver(syncBubbleMode);
          mutationObserver.observe(gutterContainer, {
            childList: true,
            subtree: true,
          });
          return () => {
            mutationObserver.disconnect();
          };
        }
      }
    }, [gutterContainer]);
    var shouldShowDraftBox =
      !isInspectMode &&
      commentSelection !== null &&
      (!guestPaintsCommentHighlights || isDraftBoxOpen);
    selectionOverlayMode = isInspectMode
      ? undefined
      : shouldShowDraftBox
        ? "draft"
        : selectionOverlayMode
          ? "pill"
          : undefined;
    var hasParkedDraft = !(
      !guestPaintsCommentHighlights ||
      !canComment ||
      isInspectMode ||
      commentSelection === null ||
      isDraftBoxOpen ||
      !hasSavedDraft
    );
    React.useLayoutEffect(() => {
      onParkedDraftChange?.(hasParkedDraft);
    }, [hasParkedDraft, onParkedDraftChange]);
    React.useLayoutEffect(
      () => () => {
        onParkedDraftChange?.(false);
      },
      [onParkedDraftChange]
    );
    var db = gutterContainer ? bubbleMode : null;
    hasSavedDraft =
      isInspectMode || !isBubbleActive || db === null
        ? undefined
        : db === "edit"
          ? "draft"
          : "pill";
    var hasTabOverlay = selectionOverlayMode !== undefined || hasSavedDraft !== undefined;
    React.useEffect(() => {
      if (overlayHost && hasTabOverlay) {
        var handleOverlayDismiss = () => {
          ref.current?.removeAttribute("data-wcv-tab-overlay");
          ref2.current?.removeAttribute("data-wcv-tab-overlay");
          var activeEl = overlayHost.ownerDocument?.activeElement;
          if (activeEl instanceof HTMLElement && overlayHost.contains(activeEl)) {
            activeEl.blur();
          }
          if (hasSelection) {
            clearSelection();
          }
          activeEl = fileUri ? store.getState().comments.drafts[scope]?.[key] : undefined;
          activeEl = activeEl?.surface === "browser_page" && activeEl.text.trim().length > 0;
          if (!(commentSelection === null || activeEl)) {
            clearDraft();
          }
          setIsDraftBoxOpen(false);
          setIsBubbleActive(false);
        };
        overlayHost.addEventListener("wcv-tab-overlay-dismiss", handleOverlayDismiss);
        return () => {
          overlayHost.removeEventListener("wcv-tab-overlay-dismiss", handleOverlayDismiss);
        };
      }
    }, [
      overlayHost,
      hasTabOverlay,
      hasSelection,
      clearSelection,
      fileUri,
      store,
      scope,
      key,
      commentSelection,
      clearDraft,
    ]);
    React.useEffect(() => {
      setOptimisticAnchorRects((prev) => {
        if (prev.size === 0) return prev;
        var changed = false,
          map = new Map(prev);
        for (let commentId of prev.keys()) {
          if (Object.prototype.hasOwnProperty.call(anchorRects, commentId)) {
            map.delete(commentId);
            changed = true;
          }
        }
        return changed ? map : prev;
      });
    }, [anchorRects]);
    React.useEffect(() => {
      if (commentSelection && autoFocus && shouldShowDraftBox && overlayHost) {
        var ownerDocument = overlayHost.ownerDocument,
          requestHostFocus = latestRef4.current;
        requestHostFocus?.();
        return scheduleFocusWithHostBridge({
          doc: ownerDocument,
          cancelPendingRef: cancelPendingRef,
          hasHostFocusBridge: requestHostFocus !== undefined,
          trySynchronously: false,
          tryFocus: () => {
            var editableEl = ref.current?.querySelector('[contenteditable="true"]');
            if (!editableEl || !ownerDocument.hasFocus()) return false;
            getNearestEditorFromDOMNode(editableEl)?.focus();
            if (!editableEl.contains(ownerDocument.activeElement)) {
              editableEl.focus({
                preventScroll: true,
              });
            }
            return editableEl.contains(ownerDocument.activeElement);
          },
          isInsideTarget: (target) => !!ref.current?.contains(target),
        });
      }
    }, [commentSelection, autoFocus, shouldShowDraftBox, overlayHost, focusTrigger, latestRef4]);
    React.useEffect(() => {
      if (overlayHost) {
        var parentElement = overlayHost.parentElement;
        if (parentElement) {
          var handleOutsideInteraction = (event) => {
            if (!((event = event.target) && overlayHost.contains(event))) {
              overlayHost.dispatchEvent(
                new MouseEvent("mousedown", {
                  bubbles: true,
                })
              );
            }
          };
          parentElement.addEventListener("mousedown", handleOutsideInteraction);
          parentElement.addEventListener("focusin", handleOutsideInteraction);
          return () => {
            parentElement.removeEventListener("mousedown", handleOutsideInteraction);
            parentElement.removeEventListener("focusin", handleOutsideInteraction);
          };
        }
      }
    }, [overlayHost]);
    var ref3 = React.useRef(selection);
    React.useEffect(() => {
      var prevSelection = ref3.current;
      ref3.current = selection;
      if (overlayHost && !prevSelection && selection) {
        overlayHost.dispatchEvent(
          new MouseEvent("mousedown", {
            bubbles: true,
          })
        );
      }
    }, [selection, overlayHost]);
    layout = React.useMemo(() => {
      var rectsById = {};
      for (let comment of pendingComments) {
        if (Object.prototype.hasOwnProperty.call(scaledAnchorRects, comment.id)) {
          rectsById[comment.id] = scaledAnchorRects[comment.id];
          continue;
        }
        let optimisticEntry = optimisticAnchorRects.get(comment.id);
        rectsById[comment.id] = optimisticEntry
          ? optimisticEntry.scale === scale || optimisticEntry.scale <= 0
            ? optimisticEntry.rects
            : optimisticEntry.rects.map((rect) => {
                var scaleRatio = scale / optimisticEntry.scale;
                return new DOMRect(
                  rect.x * scaleRatio,
                  rect.y * scaleRatio,
                  rect.width * scaleRatio,
                  rect.height * scaleRatio
                );
              })
          : [];
      }
      return rectsById;
    }, [pendingComments, scaledAnchorRects, optimisticAnchorRects, scale]);
    layout = useCommentBubbleLayout(pendingComments, layout);
    var selectionAreaRef = React.useMemo(
        () => ({
          current: overlayHost,
        }),
        [overlayHost]
      ),
      dismissTransientOverlays = React.useCallback(() => {
        onActiveCommentTargetDismissed?.();
        overlayHost?.dispatchEvent(
          new MouseEvent("mousedown", {
            bubbles: true,
          })
        );
      }, [onActiveCommentTargetDismissed, overlayHost]);
    React.useImperativeHandle(
      handleSubmit,
      () => ({
        startComment(nextSelection) {
          if (
            canComment &&
            (nextSelection = nextSelection
              ? toWebviewCommentSelection(nextSelection, scale)
              : scaledSelection)
          ) {
            dismissTransientOverlays();
            handleStartComment(nextSelection);
            clearSelection();
          }
        },
        dismissTransientOverlays: dismissTransientOverlays,
        quoteSelection(selection) {
          if (!isNoop && canComment) {
            selection = selection ? toWebviewCommentSelection(selection, scale) : scaledSelection;
            var editor = getActiveInputBox()?.lexicalRef.current;
            if (
              quoteSelectionToEditor({
                fileUri: fileUri,
                selection: selection,
                editor: editor,
                clearSelection: clearSelection,
                supportsLineNumbers: false,
                focusEditor: false,
              })
            ) {
              var ownerDocument =
                editor?.getRootElement?.()?.ownerDocument ?? overlayHost?.ownerDocument ?? document;
              selection = latestRef4.current;
              selection?.();
              scheduleFocusWithHostBridge({
                doc: ownerDocument,
                cancelPendingRef: cancelPendingRef,
                hasHostFocusBridge: selection !== undefined,
                trySynchronously: true,
                tryFocus: () => {
                  var activeEditor = getActiveInputBox()?.lexicalRef.current ?? editor;
                  if (!activeEditor || !ownerDocument.hasFocus()) return false;
                  activeEditor.focus();
                  activeEditor = activeEditor.getRootElement?.();
                  if (!activeEditor) return true;
                  if (!activeEditor.contains(ownerDocument.activeElement)) {
                    activeEditor.focus({
                      preventScroll: true,
                    });
                  }
                  return activeEditor.contains(ownerDocument.activeElement);
                },
                isInsideTarget: (target) =>
                  !!(getActiveInputBox()?.lexicalRef.current ?? editor)
                    ?.getRootElement?.()
                    ?.contains(target),
              });
            }
          }
        },
        reopenDraft() {
          if (canComment && commentSelection !== null) {
            dismissTransientOverlays();
            setIsDraftBoxOpen(true);
            setFocusTrigger((prev) => prev + 1);
            startComment(commentSelection);
          }
        },
        discardDraft() {
          if (fileUri) {
            clearSavedDraft();
          }
          setIsDraftBoxOpen(false);
          clearDraft();
        },
      }),
      [
        canComment,
        scale,
        scaledSelection,
        dismissTransientOverlays,
        handleStartComment,
        clearSelection,
        isNoop,
        fileUri,
        getActiveInputBox,
        overlayHost,
        latestRef4,
        commentSelection,
        startComment,
        clearSavedDraft,
        clearDraft,
      ]
    );
    handleSubmit = React.useCallback(
      (text) => {
        if (commentSelection) {
          var commentId = generateUuid();
          if (draftOverlayRects.length > 0) {
            setOptimisticAnchorRects((prev) => {
              prev = new Map(prev);
              prev.set(commentId, {
                rects: draftOverlayRects,
                scale: scale,
              });
              return prev;
            });
          }
          logEvent(analyticsEvents.BROWSER_COMMENT_SUBMIT, {
            extra: {
              has_anchor: String(draftOverlayRects.length > 0),
            },
          });
          submitComment(commentSelection.context, text, commentId);
          clearDraft();
        }
      },
      [commentSelection, scale, draftOverlayRects, logEvent, submitComment, clearDraft]
    );
    if (!overlayHost) return null;
    var top =
      draftOverlayRects.length > 0
        ? Math.max(...draftOverlayRects.map((item) => item.bottom))
        : hasResolvedDraftAnchor
          ? 0
          : (commentSelection?.localRect.bottom ?? 0);
    top = commentSelection
      ? Math.min(Math.max(8, top + 8), Math.max(8, overlayHost.clientHeight - 220))
      : 0;
    return ReactDOM.createPortal(
      <>
        {!guestPaintsCommentHighlights && (
          <>
            <AnchoredCommentHighlights
              layout={layout}
              hoveredCommentId={hoveredCommentId}
              activeCommentId={activeCommentTarget?.id}
              onCommentHover={handleCommentHover}
              onActivate={isInspectMode ? undefined : (onActivateComment ?? noopCallback)}
              testId="webview-anchored-comment-highlight"
            />
            {!isInspectMode && commentSelection !== null && (
              <DraftCommentHighlights
                rects={draftOverlayRects}
                testId="webview-comment-highlight"
              />
            )}
          </>
        )}
        <div
          ref={ref}
          className={isInspectMode ? "pointer-events-none" : "pointer-events-auto"}
          data-find-ignore="true"
          data-wcv-tab-overlay={selectionOverlayMode}
        >
          {hideSelectionPopup && (
            <SelectionPopup
              handleStartComment={handleStartComment}
              selectionAreaRef={selectionAreaRef}
              selection={isInspectMode ? null : scaledSelection}
              clearSelection={clearSelection}
              fileUri={fileUri}
              supportsLineNumbers={false}
              externalSelection
            />
          )}
          {shouldShowDraftBox && commentSelection !== null && (
            <FloatingCommentBox
              key={`${scope}:${fileUri}:${draftBoxKey}`}
              selection={commentSelection}
              top={top}
              fileUri={fileUri}
              surface="browser_page"
              autoFocus={autoFocus}
              onCancel={clearDraft}
              onSubmit={handleSubmit}
            />
          )}
        </div>
        {!isInspectMode && editComment && removeComment && (
          <div
            ref={onRequestHostFocus}
            data-wcv-tab-overlay={hasSavedDraft}
            onPointerDownCapture={() => {
              setIsBubbleActive(true);
            }}
            onFocusCapture={() => {
              setIsBubbleActive(true);
            }}
            onMouseEnter={() => {
              if (db !== null) {
                setIsBubbleActive(true);
              }
            }}
          >
            <CommentBubbleGutter
              layout={layout}
              hoveredCommentId={hoveredCommentId}
              onCommentHover={handleCommentHover}
              pendingComments={pendingComments}
              editComment={editComment}
              removeComment={removeComment}
              hostWidth={overlayHost.clientWidth}
              fileUri={fileUri}
              activeCommentTarget={activeCommentTarget}
              onActiveCommentTargetFocused={onActiveCommentTargetFocused}
              onActiveCommentTargetDismissed={onActiveCommentTargetDismissed}
              disableScrollIntoView
            />
          </div>
        )}
      </>,
      overlayHost
    );
  });
  attributeFilter2 = ["data-side-panel-open", "data-aux-pane-open", "hidden", "style", "class"];
  LISTBOX_NAV_KEYS = new Set(["ArrowDown", "ArrowUp", "Home", "End"]);
  deviceChooserStateMap = new WeakMap();
  webviewPromptRegistryMap = new WeakMap();
  UrlSecurityMenuRow = ({ icon: icon, onClick: onClick, testId: testId, children: children }) => (
    <button
      type="button"
      className="flex items-center gap-3 w-full h-10 px-3 rounded-lg text-sm text-foreground text-left hover:bg-secondary transition-colors"
      onClick={onClick}
      data-testid={testId}
    >
      <SymbolIcon name={icon} size={16} className="shrink-0 text-secondary-foreground" />
      <span className="flex-1 min-w-0 truncate">{children}</span>
      <SymbolIcon name="chevron_right" size={16} className="shrink-0 text-secondary-foreground" />
    </button>
  );
  UrlSecuritySummaryRow = ({ view: view }) => (
    <div className="flex items-start gap-3 px-3 py-2.5 text-sm">
      <SymbolIcon
        name={view.statusIcon}
        size={16}
        className={joinClassNames(
          "shrink-0 mt-px",
          view.statusTone === "danger" ? "text-error" : "text-secondary-foreground"
        )}
      />
      <div className="flex flex-col gap-0.5 min-w-0">
        <span className="font-medium text-foreground" data-testid="url-security-summary">
          {view.summary}
        </span>
        {view.description && (
          <span className="text-secondary-foreground leading-relaxed">{view.description}</span>
        )}
      </div>
    </div>
  );
  UrlSecurityCertificateDetails = ({
    view: view,
    certificate: certificate,
    hasCertificateError: hasCertificateError,
  }) => {
    var createElement = React.createElement,
      statusIcon = (
        <SymbolIcon
          name={hasCertificateError ? "gpp_maybe" : "verified"}
          size={16}
          className={joinClassNames(
            "shrink-0 mt-px",
            hasCertificateError ? "text-error" : "text-secondary-foreground"
          )}
        />
      ),
      createElement2 = React.createElement,
      headingElement = (
        <span className="font-medium text-foreground">
          {view.certificateLabel ?? "Certificate details"}
        </span>
      );
    hasCertificateError = view.certificateLabel !== "Certificate details" &&
      hasCertificateError &&
      !!certificate && <span className="text-secondary-foreground">Certificate details</span>;
    view = view.certificateErrorText && (
      <span className="text-error">{view.certificateErrorText}</span>
    );
    var detailsList;
    if ((detailsList = certificate)) {
      detailsList = React.createElement;
      var issuedToLabel = <dt>Issued to</dt>,
        issuedToValue = <dd className="break-all text-foreground">{certificate.subjectName}</dd>,
        issuedByLabel = <dt>Issued by</dt>,
        issuedByValue = <dd className="break-all text-foreground">{certificate.issuer}</dd>,
        validUntilLabel = <dt>Valid until</dt>,
        createElement3 = React.createElement;
      var validUntil = certificate.validToMs;
      validUntil =
        !Number.isFinite(validUntil) || validUntil <= 0
          ? "Unknown"
          : new Intl.DateTimeFormat(undefined, {
              dateStyle: "medium",
            }).format(new Date(validUntil));
      detailsList = detailsList.call(
        React,
        "dl",
        {
          className: "grid grid-cols-[auto_1fr] gap-x-2 gap-y-0.5 text-secondary-foreground",
          "data-testid": "url-security-certificate",
        },
        issuedToLabel,
        issuedToValue,
        issuedByLabel,
        issuedByValue,
        validUntilLabel,
        createElement3.call(
          React,
          "dd",
          {
            className: "text-foreground",
          },
          validUntil
        ),
        certificate.protocol && (
          <>
            <dt>Protocol</dt>
            <dd className="text-foreground">{certificate.protocol}</dd>
          </>
        )
      );
    }
    return createElement.call(
      React,
      "div",
      {
        className: "flex items-start gap-3 px-3 py-2.5 text-sm",
      },
      statusIcon,
      createElement2.call(
        React,
        "div",
        {
          className: "flex flex-col gap-1 min-w-0",
        },
        headingElement,
        hasCertificateError,
        view,
        detailsList
      )
    );
  };
  UrlSecurityIndicator = ({
    securityState: securityState,
    currentUrl: currentUrl,
    reserveLeadingSlot: reserveLeadingSlot,
    onClearSiteData: onClearSiteData,
  }) => {
    var [subpage, setSubpage] = React.useState("root"),
      [disabled, setDisabled] = React.useState(false),
      [clearStatus, setClearStatus] = React.useState("idle"),
      view = buildPageSecurityView(securityState, currentUrl),
      [prevOrigin, setPrevOrigin] = React.useState(view?.origin);
    if (prevOrigin !== view?.origin) {
      setPrevOrigin(view?.origin);
      if (subpage !== "root") {
        setSubpage("root");
      }
      if (disabled) {
        setDisabled(false);
      }
      if (clearStatus !== "idle") {
        setClearStatus("idle");
      }
    }
    var ref = React.useRef(0),
      originRef = React.useRef(view?.origin);
    React.useEffect(() => {
      if (originRef.current !== view?.origin) {
        originRef.current = view?.origin;
        ref.current += 1;
      }
    }, [view?.origin]);
    if (!view || !securityState)
      return reserveLeadingSlot && currentUrl.trim().length > 0 ? (
        <span
          aria-hidden="true"
          data-testid="url-security-pending"
          className="flex items-center justify-center shrink-0 w-6 h-6 rounded-full text-secondary-foreground pointer-events-none"
        >
          <SymbolIcon name="info" size={14} />
        </span>
      ) : null;
    currentUrl = securityState.certificate;
    securityState = !!securityState.certificateError;
    reserveLeadingSlot = !(!currentUrl && !securityState);
    var canClearSiteData = !(!view.showCookiesRow || !onClearSiteData),
      handleClick = () => {
        if (onClearSiteData && !disabled) {
          var requestId = ++ref.current,
            origin = view.origin;
          setDisabled(true);
          setClearStatus("idle");
          onClearSiteData(origin).then(
            (result) => {
              if (ref.current === requestId && originRef.current === origin) {
                setDisabled(false);
                setClearStatus(result ? "cleared" : "failed");
              }
            },
            () => {
              if (ref.current === requestId && originRef.current === origin) {
                setDisabled(false);
                setClearStatus("failed");
              }
            }
          );
        }
      };
    return (
      <Popover
        placement="bottom-start"
        onOpenChange={(isOpen) => {
          if (!isOpen) {
            setSubpage("root");
            setClearStatus("idle");
          }
        }}
      >
        <PopoverTrigger2 asChild>
          <button
            type="button"
            className={
              view.chipLabel
                ? joinClassNames(
                    "h-5 px-2 rounded-full text-sm font-medium flex items-center gap-1 shrink-0 no-focus-ring focus-visible:ring-1 focus-visible:ring-focusBorder transition-colors",
                    view.level === "dangerous"
                      ? "bg-error/15 text-error hover:bg-error/25"
                      : "bg-background/85 text-secondary-foreground hover:bg-background"
                  )
                : "flex items-center justify-center shrink-0 w-6 h-6 rounded-full bg-transparent text-secondary-foreground hover:bg-foreground/10 data-[popup-open]:bg-foreground/10 no-focus-ring focus-visible:ring-1 focus-visible:ring-focusBorder transition-colors"
            }
            aria-label={`${view.chipLabel || view.summary}. View site information`}
            title="View site information"
            data-testid="url-security-indicator"
            data-security-level={view.level}
          >
            <SymbolIcon name={view.chipIcon} size={14} />
            {view.chipLabel && <span className="whitespace-nowrap">{view.chipLabel}</span>}
          </button>
        </PopoverTrigger2>
        <PopoverContent offset={6} alignOffset={-4} className="w-80 rounded-2xl shadow-lg p-1">
          <div className="flex flex-col gap-0.5 pb-1 text-sm" data-testid="url-security-popover">
            {subpage === "security" && reserveLeadingSlot ? (
              <>
                <UrlSecuritySubpageHeader
                  title="Security"
                  subtitle={view.origin}
                  subtitleTestId="url-security-origin"
                  onBack={() => {
                    setSubpage("root");
                  }}
                />
                <UrlSecuritySummaryRow view={view} />
                <UrlSecurityCertificateDetails
                  view={view}
                  certificate={currentUrl}
                  hasCertificateError={securityState}
                />
              </>
            ) : subpage === "cookies" && canClearSiteData ? (
              <>
                <UrlSecuritySubpageHeader
                  title="Cookies and site data"
                  subtitle={view.host}
                  onBack={() => {
                    setSubpage("root");
                  }}
                />
                <div className="flex flex-col gap-2.5 px-3 py-2.5">
                  <span className="text-secondary-foreground leading-relaxed">
                    {"Clearing cookies and site data for "}
                    {view.host}
                    {" may sign you out of this site."}
                  </span>
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={handleClick}
                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full border border-border text-sm font-medium text-foreground hover:bg-secondary transition-colors disabled:opacity-50"
                    data-testid="url-security-clear-site-data"
                  >
                    <SymbolIcon name="delete" size={14} />
                    <span>Clear cookies and site data</span>
                  </button>
                  {clearStatus === "cleared" && (
                    <span
                      className="text-secondary-foreground"
                      data-testid="url-security-site-data-cleared"
                    >
                      {"Site data cleared for "}
                      {view.host}.
                    </span>
                  )}
                  {clearStatus === "failed" && (
                    <span className="text-error">
                      {"Could not clear site data for "}
                      {view.host}.
                    </span>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="flex items-start justify-between gap-2 pl-3 pr-1 pt-2.5 pb-1">
                  <span
                    className="text-base font-medium text-foreground break-all"
                    data-testid="url-security-host"
                  >
                    {view.host}
                  </span>
                  <UrlSecurityCloseButton />
                </div>
                {view.level === "secure" && reserveLeadingSlot ? (
                  <UrlSecurityMenuRow
                    icon="lock"
                    onClick={() => {
                      setSubpage("security");
                    }}
                    testId="url-security-connection-row"
                  >
                    <span data-testid="url-security-summary">{view.summary}</span>
                  </UrlSecurityMenuRow>
                ) : (
                  <UrlSecuritySummaryRow view={view} />
                )}
                {view.level !== "secure" && reserveLeadingSlot && (
                  <UrlSecurityMenuRow
                    icon={securityState ? "gpp_maybe" : "verified"}
                    onClick={() => {
                      setSubpage("security");
                    }}
                    testId="url-security-certificate-row"
                  >
                    {view.certificateLabel ?? "Certificate details"}
                  </UrlSecurityMenuRow>
                )}
                {canClearSiteData && (
                  <>
                    <div className="border-t border-border mx-2 my-1" />
                    <UrlSecurityMenuRow
                      icon="cleaning_services"
                      onClick={() => {
                        setClearStatus("idle");
                        setSubpage("cookies");
                      }}
                      testId="url-security-cookies-row"
                    >
                      Cookies and site data
                    </UrlSecurityMenuRow>
                  </>
                )}
              </>
            )}
          </div>
        </PopoverContent>
      </Popover>
    );
  };
  strokeDasharray = 2 * Math.PI * 10;
  webviewDownloadStores = new WeakMap();
  BuiltinBrowserToolbar = ({
    currentUrl: currentUrl,
    securityState: securityState,
    reserveLeadingSlot: reserveLeadingSlot,
    loading: loading,
    canGoBack: canGoBack,
    canGoForward: canGoForward,
    onNavigate: onNavigate,
    onBack: onBack,
    onForward: onForward,
    onReload: onReload,
    onOpenExternal: onOpenExternal,
    onClearSiteData: onClearSiteData,
    onCaptureScreenshot: onCaptureScreenshot,
    canCaptureScreenshot: canCaptureScreenshot,
    onToggleInspectMode: onToggleInspectMode,
    isInspectMode: isInspectMode,
    canInspectElement: canInspectElement,
    historyEntries: historyEntries,
    isKnownShortlinkHost: isKnownShortlinkHost,
    isTypedHost: isTypedHost,
    onDeleteHistoryEntry: onDeleteHistoryEntry,
    parkedDraft: parkedDraft,
  }) => {
    var hasUrl = !!currentUrl,
      [draftUrl, handleDraftChange] = React.useState(),
      [prevUrl, setPrevUrl] = React.useState(currentUrl);
    if (prevUrl !== currentUrl) {
      setPrevUrl(currentUrl);
      if (draftUrl !== undefined) {
        handleDraftChange(undefined);
      }
    }
    var displayedUrl = draftUrl ?? currentUrl;
    securityState =
      securityState &&
      isSameUrlOriginKey(securityState.url, currentUrl) &&
      isSameUrlOriginKey(displayedUrl, currentUrl)
        ? securityState
        : undefined;
    return (
      <div className="flex items-center gap-1 w-full min-w-0">
        <button
          type="button"
          className="flex items-center justify-center rounded p-1 pointer-coarse:p-2 text-secondary-foreground hover:bg-muted transition-colors shrink-0 disabled:opacity-40 disabled:pointer-events-none"
          onClick={onBack}
          disabled={!canGoBack}
          aria-label="Back"
          title="Back"
          data-testid="builtin-browser-back"
        >
          <SymbolIcon name="arrow_back" size={16} />
        </button>
        <button
          type="button"
          className="flex items-center justify-center rounded p-1 pointer-coarse:p-2 text-secondary-foreground hover:bg-muted transition-colors shrink-0 disabled:opacity-40 disabled:pointer-events-none"
          onClick={onForward}
          disabled={!canGoForward}
          aria-label="Forward"
          title="Forward"
          data-testid="builtin-browser-forward"
        >
          <SymbolIcon name="arrow_forward" size={16} />
        </button>
        <button
          type="button"
          className="flex items-center justify-center rounded p-1 pointer-coarse:p-2 text-secondary-foreground hover:bg-muted transition-colors shrink-0 disabled:opacity-40 disabled:pointer-events-none"
          onClick={onReload}
          aria-label="Reload"
          title="Reload"
          data-testid="builtin-browser-reload"
        >
          <SymbolIcon name="refresh" size={16} />
        </button>
        <BrowserUrlBar
          currentUrl={currentUrl}
          loading={loading}
          leading={
            <UrlSecurityIndicator
              securityState={securityState}
              currentUrl={currentUrl}
              reserveLeadingSlot={reserveLeadingSlot}
              onClearSiteData={onClearSiteData}
            />
          }
          securityLevel={securityState?.level}
          onNavigate={(url) => {
            handleDraftChange(undefined);
            onNavigate(url);
          }}
          onDraftChange={handleDraftChange}
          historyEntries={historyEntries}
          isKnownShortlinkHost={isKnownShortlinkHost}
          isTypedHost={isTypedHost}
          onDeleteHistoryEntry={onDeleteHistoryEntry}
        >
          {hasUrl && parkedDraft !== undefined && (
            <div
              className="flex items-center h-6 rounded bg-primary/15 text-primary shrink-0"
              data-testid="webview-url-bar-draft-capsule"
            >
              <button
                type="button"
                className="flex items-center gap-1 h-full pl-1.5 pr-1 rounded-l text-xs font-medium hover:bg-primary/20 transition-colors cursor-pointer"
                onClick={parkedDraft.onReopen}
                aria-label="Resume 1 comment draft"
                title="Resume comment draft"
                data-testid="webview-url-bar-draft-reopen"
              >
                <SymbolIcon name="chat_bubble" size={13} />
                <span>1 Draft</span>
              </button>
              <button
                type="button"
                className="flex items-center justify-center h-full px-1 rounded-r hover:bg-primary/20 transition-colors cursor-pointer"
                onClick={parkedDraft.onDiscard}
                aria-label="Discard comment draft"
                title="Discard comment draft"
                data-testid="webview-url-bar-draft-discard"
              >
                <SymbolIcon name="close" size={13} />
              </button>
            </div>
          )}
          <WebviewDownloadsPopover />
          {onToggleInspectMode && (
            <button
              type="button"
              className={
                isInspectMode
                  ? "flex items-center justify-center rounded p-1 transition-colors shrink-0 disabled:opacity-40 disabled:pointer-events-none bg-primary/15 text-primary hover:bg-primary/20"
                  : "flex items-center justify-center rounded p-1 pointer-coarse:p-2 text-secondary-foreground hover:bg-muted transition-colors shrink-0 disabled:opacity-40 disabled:pointer-events-none"
              }
              onClick={onToggleInspectMode}
              disabled={!hasUrl || canInspectElement === false}
              aria-label="Inspect element to comment"
              aria-pressed={!!isInspectMode}
              title={
                isInspectMode ? "Exit inspect element mode (Esc)" : "Inspect element to comment"
              }
              data-testid="webview-url-bar-inspect-button"
            >
              <SymbolIcon name="ads_click" size={16} />
            </button>
          )}
          {onCaptureScreenshot && (
            <button
              type="button"
              className="flex items-center justify-center rounded p-1 pointer-coarse:p-2 text-secondary-foreground hover:bg-muted transition-colors shrink-0 disabled:opacity-40 disabled:pointer-events-none"
              onClick={onCaptureScreenshot}
              disabled={!hasUrl || canCaptureScreenshot === false}
              aria-label="Add screenshot to conversation"
              title="Add screenshot to conversation"
              data-testid="webview-url-bar-screenshot"
            >
              <SymbolIcon name="photo_camera" size={16} />
            </button>
          )}
          <button
            type="button"
            className="flex items-center justify-center rounded p-1 pointer-coarse:p-2 text-secondary-foreground hover:bg-muted transition-colors shrink-0 disabled:opacity-40 disabled:pointer-events-none"
            onClick={onOpenExternal}
            disabled={!hasUrl}
            aria-label="Open in external browser"
            title="Open in external browser"
            data-testid="webview-url-bar-open-external"
          >
            <SymbolIcon name="open_in_new" size={16} />
          </button>
        </BrowserUrlBar>
      </div>
    );
  };
  FindContext = React.createContext(null);
  FindOwnershipContext = React.createContext(null);
}
