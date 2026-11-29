// @ts-nocheck
/*
 * Antigravity v2.34.0 — Pre-build ES Module (07_icons_and_svg_primitives)
 * Description: Preact helpers and SVG icon components (ReactDOM un-bundled to npm)
 * Top-level functions: 339 | JSX elements: 543 | Exports: 168 | Imports from 5 modules
 */

import { React, ReactDOM } from "../runtime/vendors";
import { __S } from "../runtime/sharedState";
import { exportPath, codeiumCommonPb, create } from "./01_closure_runtime_and_contexts";
import { parseUri, tryParseUri, getUriBasename } from "./04_protobuf_xstate_diff";
import { joinClassNames } from "./05_connectrpc_services";
import {
  createStyleSheetInternal,
  createCommand,
  isHTMLElement,
  createState,
  makeNullishIsEqual,
  createUrlInternal,
  $setPointFromCaret,
  $extendCaretToRange,
  wrapSchemaAccepts,
  isUrl,
  $getRoot,
  safeHtml,
  getterTableOf,
  getTextSlices,
  unwrapUrl,
  setIframeSrc,
  COMPOSITION_SUFFIX,
  IframeIntent,
  $setCompositionKey,
  setterTableOf,
  booleanValue,
  cloneNodeStateForNode,
  setNodeIndentFromDOM,
  setIframeSrcWithIntent,
  aliasTableOf,
  $setFormatFromDOM,
  SanitizableUrlScheme,
  $getSelection,
  setInputFormaction,
  setterDefaultOf,
  $isChildCaret,
  createAliasedSchema,
  trySanitizeUrl,
  setObjectData,
  sanitizeUrl,
  invariant,
  getScriptNonce,
  createValueSchema,
  createRangeSelectionAtPoints,
  objectUrlFromSafeSource,
  lexicalNamespace,
  getDOMSelection,
  getNonceFor,
  stringFieldSchema,
  $rewindSiblingCaret,
  CAN_USE_DOM,
  TEXT_TYPE_TO_FORMAT,
  vm,
  errorOnReadOnly,
  numberValue,
  validateAndExportNodeJSON,
  $getSelectionSlotFrame,
  jsUrlSanitizationCallbacks,
  ELEMENT_TYPE_TO_FORMAT,
  $getSlotNames,
  isScript,
  enumValue,
  $caretRangeFromSelection,
  DETAIL_TYPE_TO_DETAIL,
  generated,
  setAnchorHref,
  getActiveEditorDocument,
  $getSlotNode,
  setNonceForScriptElement,
  $getNodeByKey,
  nodeSchema,
  $isTextPointCaret,
  $withCompactExport,
  SafeHtml,
  IS_FIREFOX,
  domSlotInsertChild,
  getPointNode,
  SafeAttributePrefix,
  withField,
  findTextSliceForNode,
  createHtmlInternal,
  unwrapAttributePrefix,
  $isNodeSelection,
  withAccessors,
  toggleTextFormatType,
  setterTable,
  generated2,
  isHtml,
  getActiveEditor,
  getDOMSelectionPoints,
  throwIfScriptOrStyle,
  getterTable,
  unwrapHtml,
  getChildrenSize,
  setElementAttribute,
  setIframeSrcdoc,
  IS_CHROME,
  getIndexWithinParent,
  $isTokenOrSegmented,
  getParentOrThrow,
  setLinkHrefAndRel,
  EPHEMERAL_NODE_SYMBOL,
  TypeCannotBeUsedWithIframeIntentError,
  setLinkWithResourceUrlHrefAndRel,
  getNextSiblings,
  setIframeSrcdocWithIntent,
  normalizeClassNames,
  SafeStyleSheet,
  collectSiblingNodes,
  $isExtendableTextPointCaret,
  windowOpen,
  addClassNamesToElement,
  $isElementNode,
  isDOMTextNode,
  isStyleSheet,
  $isSlotHost,
  getActiveEditorState,
  updateElementSelectionOnCreateDeleteNode,
  getNodeStructureConfig,
  SafeScript,
  registerEventListener,
  DEFAULT_EDITOR_DOM_CONFIG,
  DISALLOWED_SVG_ATTRIBUTES,
  createScript,
  mergeRegister,
  $isRangeSelection,
  getEditorDOMConfig,
  unwrapScript,
  getStyleObjectFromCSS,
  ElementNode,
  $createLineBreakNode,
  $isNodeStructureEnabled,
  setScriptSrc,
  shallowMergeConfig,
  $getSlotHost,
  $applyNodeReplacement,
  setElementPrefixedAttribute,
  LineBreakNode,
  $getCompositionKey,
  unwrapStyleSheet,
  ParagraphNode,
  $setState,
  setStyleTextContent,
  LexicalNode,
  getNodeConfigEntry,
  FetchContentTypeError,
  INSERT_PARAGRAPH_COMMAND,
  iterStaticNodeConfigChain,
  isDOMNode,
  setLocationHref,
  domParserParseFromString,
  getComposedParentElement,
  locationReplace,
  $copyNode,
  objectUrlFromSafeSource2,
  locationAssign,
  getOwnerDocument,
  registerEditableListener,
  rangeCreateContextualFragment,
  $getSlotNameWithinHost,
  isInlineDomNode,
  devInvariant,
  $isDecoratorNode,
  createWorker,
  isBlockDomNode,
  cloneNodePreservingKey,
  registerNodeTransform,
  setNodeDirectionFromDOM,
  $createNodesFromPlainText,
  getCachedClassNameArray,
  isDOMDocumentNode,
  DecoratorNode,
  removeClassNamesFromElement,
  isResourceUrl,
  setDOMStyleFromCSS,
  $insertNodeToNearestRootAtCaret,
  urlInternal,
  INNOCUOUS_URL,
  KEY_ARROW_UP_COMMAND,
  $normalizeCaret,
  KEY_ARROW_DOWN_COMMAND,
  $caretFromPoint,
  internalMarkSiblingsAsDirty,
  KEY_ENTER_COMMAND,
  getElementByKey,
  extractScheme,
  KEY_BACKSPACE_COMMAND,
  SAFE_URL_SCHEMES,
  isDOMShadowRoot,
  removeEmptyAttribute,
  isCurrentlyReadOnlyMode,
  secretToken,
  KEY_ESCAPE_COMMAND,
  shadowRoot,
  $getState,
  sanitizeJavaScriptUrl,
  setTextNodeRange,
  getTextSliceOffsets,
  TrustedResourceUrl,
  KEY_TAB_COMMAND,
  setAreaHref,
  $findMatchingParent,
  createResourceUrl,
  setBaseHref,
  $isBlockElementNode,
  $getChildCaretAtIndex,
  unwrapResourceUrl,
  setButtonFormaction,
  $getLastChildNode,
  setEmbedSrc,
  $getSiblingCaret,
  getDOMShadowRoots,
  SafeUrl,
  setFormAction,
  $isLineBreakNode,
  isSchemaValueEqual,
} from "./06_redux_settings_zod";
import { ALLOWED_SVG_ATTRIBUTES } from "./12_comments_find_editor";
export let ensureMinVideoDuration;
export let TabNode;
export let ListItemNode;
export let GhostTextNode;
export let SYMBOL_ICON_NAMES;
export let SymbolIcon;
export let defaultGerritUrlParser;
export let regExp;
export let match;
export let RootNode;
export let TextNode;
export let RoundedIconsContext;
export let hasSubSecondVideo;
export let LexicalComposerContext;
export let MenuOption;
export let IGNORE_TAGS;
export let ListNode;
export let mediaFileMap;
export let ArtificialNode__DO_NOT_USE;
export let useLayoutEffectImpl;
export let map6;
export let webpageMetadataListeners;
export let INSERT_UNORDERED_LIST_COMMAND;
export let map7;
export let INSERT_ORDERED_LIST_COMMAND;
export let map8;
export let SanitizerTable;
export let map9;
export let webpageUrlToTabIdMap;
export let match2;
export let HtmlSanitizerBuilder;
export let createTextScopeItem;
export let SUPPORTED_VIDEO_MIME_TYPES;
let AccountTreeIcon;
let CompareArrowsIcon;
let FolderRoundedIcon;
let MarkChatUnreadIcon;
let SettingsRoundedIcon;
let SYMBOL_ICON_COMPONENTS;
let GITHUB_PR_TAB_LABELS;
let SHA256_ROUND_CONSTANTS;
let blockIdImportRule;
let wordListParagraphImportRule;
let CachedIcon;
let DragIndicatorRoundedIcon;
let Inventory2Icon;
let PlaylistAddCheckIcon;
let ThumbUpIcon;
let URL_SCHEME_RE;
let SUPPORTED_AUDIO_MIME_TYPES;
let ALLOWED_GLOBAL_ATTRIBUTES;
let _target;
let CallSplitIcon;
let DriveIcon;
let IosShareIcon;
let PriorityHighIcon;
let TimerIcon;
let SCHEMELESS_CHAT_URL_RE;
let audioMimeTypesByExtension;
let BlockIdExtension;
let generated6;
let GLOBAL_ATTRIBUTE_POLICIES;
let CancelIcon;
let DriveFolderUploadIcon;
let IpyNotebookIcon;
let ProgressActivityIcon;
let TitleIcon;
let EXTERNAL_HTTPS_URL_RE;
let textMimeTypesByExtension;
let JSC$7842_sanitizerTable;
let ChatIcon;
let DrivePdfIcon;
let KeepIcon;
let QuizIcon;
let TocIcon;
let EXTERNAL_HTTP_URL_RE;
let generated7;
let sanitizerTable;
let ChatAddOnIcon;
let EditIcon;
let KeepOffIcon;
let RadarIcon;
let TuneIcon;
let TAG_TO_LIST_TYPE;
let sanitizerTable2;
let ChatBubbleIcon;
let EditDocumentIcon;
let KeepRoundedIcon;
let ReceiptLongIcon;
let TuneRoundedIcon;
let toStringTag;
let LEGACY_OFFICE_MIME_TYPES;
let OUTLINE_LIST_ITEM_RE;
let EMPTY_RULE_INDICES;
let ChatDashedIcon;
let EditLineIcon;
let KeyboardIcon;
let RefreshIcon;
let UnarchiveIcon;
let linkedMapIteratorSymbol;
let VIDEO_FILE_EXTENSION_RE;
let ChatErrorIcon;
let EditNoteIcon;
let KeyboardArrowDownIcon;
let RegularExpressionIcon;
let UndoIcon;
let BINARY_FILE_EXTENSION_RE;
let json2;
let toCaseInsensitivePattern;
let CheckIcon;
let EmojiPeopleIcon;
let KeyboardArrowDownRoundedIcon;
let RemoveIcon;
let UnfoldLessIcon;
let hashCacheTotalLength;
let optionalHttpSchemePattern;
let blockIdState;
let CheckAlertIcon;
let ErrorIcon;
let KeyboardArrowUpIcon;
let ReplayIcon;
let UnfoldMoreIcon;
let TEXT_ALIGN_FORMATS;
let defaultHtmlSanitizer;
let googleChatChannelTypePattern;
let CheckCircleIcon;
let ExitToAppIcon;
let KeyboardCommandKeyIcon;
let Replay10Icon;
let UpgradeIcon;
let DEFAULT_GERRIT_SHORTLINKS;
let brand;
let placed;
let ChecklistIcon;
let ExpandAllIcon2;
let KeyboardDoubleArrowLeftIcon;
let Replay5Icon;
let UploadIcon;
let DEFAULT_GERRIT_REDIRECTORS;
let ChevronLeftIcon;
let ExpandLessIcon;
let KeyboardDoubleArrowRightIcon;
let ReplyIcon;
let VerifiedIcon;
let DEFAULT_GERRIT_REVIEW_DOMAINS;
let batchIteration;
let schema;
let htmlSanitizerImpl;
let ChevronRightIcon;
let ExtensionIcon;
let KeyboardReturnIcon;
let RestartAltIcon;
let VideocamIcon;
let schema2;
let htmlSanitizerImpl2;
let stringHashCache;
let ChevronRightRoundedIcon;
let ExtensionRoundedIcon;
let LanguageIcon;
let Robot2Icon;
let ViewColumn2Icon;
let OFFICE_MIME_TYPES;
let globalVersion;
let EMPTY_IMPORT_CAPTURES;
let ChromeProductIcon;
let FeedbackIcon;
let LicenseIcon;
let RocketLaunchIcon;
let ViewObjectTrackIcon;
let GERRIT_CHANGE_PATH_RE;
let officeMimeTypesByExtension;
let json3;
let CircleIcon;
let FileCopyIcon;
let LightModeIcon;
let RouteIcon;
let VisibilityIcon;
let Signal;
let CleaningServicesIcon;
let FileDownloadIcon;
let LightbulbIcon;
let SavedSearchIcon;
let VisibilityOffIcon;
let ZIP_MIME_TYPES;
let activeEditorContextScope;
let json4;
let CloseIcon;
let FilterListIcon;
let Lightbulb2Icon;
let ScheduleIcon;
let VolumeDownIcon;
let HtmlSanitizerBuilderBase;
let CloseFullscreenIcon;
let FilterListRoundedIcon;
let LinkIcon;
let ScheduleRoundedIcon;
let VolumeOffIcon;
let GITHUB_PR_HOSTS_PATTERN;
let DOM_EXPORT_CONTEXT_SYMBOL;
let preformattedElementCache;
let CloudIcon;
let FindInPageIcon;
let Link2Icon;
let ScienceIcon;
let VolumeUpIcon;
let Effect;
let matchAllLexicalNodes;
let DOM_IMPORT_CONTEXT_SYMBOL;
let CodeIcon;
let FolderIcon;
let LiveHelpIcon;
let SearchIcon;
let WarningIcon;
let GITHUB_PR_PATH_REGEX;
let URL_BEFORE_FRAGMENT_REGEX;
let CodeBlocksIcon;
let FolderCodeIcon;
let LockIcon;
let SearchRoundedIcon;
let WorkIcon;
let MSO_LIST_PARAGRAPH_REGEX;
let nodeNameToTextFormat;
let CodeXmlIcon;
let FolderOffIcon;
let LockOpenIcon;
let SelectWindowIcon;
let ZoomInIcon;
let extractVideoFirstFramePng;
let ORDERED_LIST_MARKER_RE;
let json5;
let CollapseAllIcon2;
let FolderOpenIcon;
let ManageSearchIcon;
let SendIcon;
let ZoomOutIcon;
let GITHUB_PR_PREFIX_REGEX;
let overlayPlayIconOnPng;
let LEXICAL_BUILDER_SYMBOL;
let DOMImportExtension;
let DEFAULT_SAMPLING_RATES;
let AccessibilityNewIcon;
let CommitIcon;
let FolderOpenRoundedIcon;
let MarkChatReadIcon;
let SettingsIcon;
let ZoomOutMapIcon;
let GITHUB_PR_COMMIT_REGEX;
let captureVideoElementFramePng;
let BlockIdHTMLExtension;
let domImportContextKey;
let DEFAULT_HEARTBEAT_RATES;
let AddIcon;
let ComputerIcon;
let ForkLeftIcon;
let MatchCaseIcon;
let ShareIcon;
let GITHUB_PR_HASH_PATTERNS;
let blockIdOverlayRules;
let wordOpStripImportRule;
let AddBoxIcon;
let ComputerRoundedIcon;
let ForkRightIcon;
let MatchWordIcon;
let ShieldIcon;
let SYMBOL_ICON_NAME_SET;
let sha256ScheduleBuffer;
let sendBeaconOverride;
let AddCommentIcon;
let ContentCopyIcon;
let FormatIndentIncreaseIcon;
let MenuIcon;
let ShieldLockIcon;
let GOOGLE_DOCS_URL_REGEX;
let CONTEXT_SCOPE_ITEM_TYPES;
let sha256PaddingBuffer;
let isExportDomContextKey;
let AdsClickIcon;
let CreateNewFolderIcon;
let FormatListBulletedIcon;
let MenuBookIcon;
let SmartToyIcon;
let GOOGLE_SHEETS_URL_REGEX;
let byteConcatScratchBuffer;
let SCROLL_TYPEAHEAD_INTO_VIEW_COMMAND;
let scrollIntoViewIfNeeded2;
let AlternateEmailIcon;
let CreateNewFolderRoundedIcon;
let ForumIcon;
let MicIcon;
let SmartphoneIcon;
let GOOGLE_SLIDES_URL_REGEX;
let sha256StateBuffer;
let withDOMExportContext;
let ArchiveIcon;
let DarkModeIcon;
let Forward10Icon;
let MicOffIcon;
let SpaceBarIcon;
let GOOGLE_DRIVE_FOLDER_URL_REGEX;
let ArrowBackIcon;
let DashboardIcon;
let Forward5Icon;
let MonitorIcon;
let SparkIcon;
let GOOGLE_DRIVE_URL_RE;
let ArrowDownwardIcon;
let DashboardCustomizeIcon;
let FullscreenIcon;
let MoreHorizIcon;
let SpeedIcon;
let LOOPBACK_HOSTNAMES;
let ArrowForwardIcon;
let DashboardCustomizeRoundedIcon;
let FullscreenExitIcon;
let MoreHorizRoundedIcon;
let Speed2Icon;
let ArrowSelectorToolIcon;
let DataObjectIcon;
let GavelIcon;
let MoreVertIcon;
let SplitscreenIcon;
let AGY_FAVICON_URL_REGEX;
let ArrowUpwardIcon;
let DeleteIcon;
let GppMaybeIcon;
let MouseIcon;
let SplitscreenAddIcon;
let CHAT_GOOGLE_COM_PATTERN;
let ArticleIcon;
let DeployedCodeIcon;
let Graph2Icon;
let MusicNoteIcon;
let SplitscreenVerticalAddIcon;
let MAIL_GOOGLE_COM_PATTERN;
let SCOPE_ITEM_LINK_PATTERN;
let BLOCK_ID_REGEX;
let VALID_HTML_NAME_RE;
let ArticleSparkIcon;
let DeployedCodeUpdateIcon;
let Graph8Icon;
let NoEncryptionIcon;
let SquareIcon;
let CHAT_GOOGLE_SPACE_URL_PATTERN;
let regExp2;
let BlockIdIndex;
let DOMRenderRuntime;
let DISALLOWED_TAG_NAMES;
let AssignmentIcon;
let DescriptionIcon;
let HandymanIcon;
let NotesIcon;
let StacksIcon;
let CHAT_GOOGLE_APP_URL_PATTERN;
let DOMRenderExtension;
let UPDATE_LIST_START_COMMAND;
let VOID_TAG_NAMES;
let AtrIcon;
let DifferenceIcon;
let HelpIcon;
let NotificationsIcon;
let StopCircleIcon;
let CHAT_GOOGLE_HASH_URL_PATTERN;
let URL_ATTRIBUTES;
let AttachFileIcon;
let DockToBottomIcon;
let HistoryIcon;
let OpenInFullIcon;
let SubdirectoryArrowLeftIcon;
let MAIL_GOOGLE_CHAT_HASH_PATTERN;
let AudioSparkIcon;
let DockToLeftIcon;
let HistoryRoundedIcon;
let OpenInNewIcon;
let SubdirectoryArrowRightIcon;
let MAIL_GOOGLE_CHAT_PATH_PATTERN;
let domImportContextKey2;
let REMOVE_LIST_COMMAND;
let AutoAwesomeIcon;
let DockToLeftFillIcon;
let HomeIcon;
let OwlIcon;
let SwapVertIcon;
let HTTP_CHAT_SHORT_URL_PATTERN;
let URI_VALIDATED_SCOPE_CASES;
let DOMImportSession;
let HtmlFormatter;
let BallotIcon;
let DockToRightIcon;
let HomeRepairServiceIcon;
let PackageIcon;
let SwordsIcon;
let BARE_CHAT_PATH_PATTERN;
let HtmlSanitizerImpl;
let BarChart4BarsIcon;
let DockToRightFillIcon;
let HomeRepairServiceRoundedIcon;
let PaletteIcon;
let TabIcon;
let BlockIcon;
let DocsIcon;
let HourglassIcon;
let PauseIcon;
let TableChartIcon;
let BARE_CHAT_PATH_REGEX;
let IMAGE_DATA_URL_REGEX;
let withDOMImportContext;
let BoltIcon;
let DominoMaskIcon;
let HubIcon;
let PendingIcon;
let TaskAltIcon;
let CHAT_GOOGLE_SPACE_PATH_REGEX;
let SELECTOR_IMPL_SYMBOL;
let BookIcon;
let DoneAllIcon;
let ImageIcon;
let PersonIcon;
let TenancyIcon;
let CHAT_GOOGLE_APP_PATH_REGEX;
let BookmarkIcon;
let DownloadIcon;
let ImportContactsIcon;
let PhotoCameraIcon;
let TerminalIcon;
let MAIL_GOOGLE_CHAT_BASE_REGEX;
let FORBIDDEN_CUSTOM_ELEMENTS;
let BugReportIcon;
let DraftIcon;
let InboxIcon;
let PlayArrowIcon;
let Terminal2Icon;
let MAIL_GOOGLE_CHAT_PATH_REGEX;
let PDF_MIME_TYPES;
let ROMAN_NUMERAL_VALUES;
let ALLOWED_ELEMENTS;
let batchDepth;
let BuildIcon;
let DragIndicatorIcon;
let InfoIcon;
let PlayArrowFillIcon;
let ThumbDownIcon;
let GOOGLE_CHAT_HASH_RE;
let SUPPORTED_TEXT_MIME_TYPES;
let ROMAN_NUMERAL_SYMBOLS;
let FINITE_NUMBER_REGEX;
let ELEMENT_POLICIES;
let _nextBatchedEffect;
export function conversion4(element) {
  var node = $createParagraphNode();
  $setFormatFromDOM(node, element);
  setNodeIndentFromDOM(element, node);
  if (node.getFormatType() === "") {
    let attribute = element.getAttribute("align");
    if (attribute && attribute && attribute in ELEMENT_TYPE_TO_FORMAT) {
      node.setFormat(attribute);
    }
  }
  setNodeDirectionFromDOM(node, element);
  return {
    node: node,
  };
}
export function $createParagraphNode() {
  return $applyNodeReplacement(new ParagraphNode());
}
export function $isParagraphNode(node) {
  return node instanceof ParagraphNode;
}
function $getCachedText(node) {
  node = node.getLatest().__cachedText;
  return node === null || (!isCurrentlyReadOnlyMode() && getActiveEditor()._dirtyType !== 0)
    ? null
    : node;
}
export function root(node) {
  return node instanceof RootNode;
}
function getTextFormatOuterTag(format) {
  return format & 16
    ? "code"
    : format & 128
      ? "mark"
      : format & 32
        ? "sub"
        : format & 64
          ? "sup"
          : null;
}
function getTextFormatInnerTag(format) {
  return format & 1 ? "strong" : format & 2 ? "em" : "span";
}
function setTextThemeClasses(prevFormat, nextFormat, element, theme) {
  var classList = element.classList,
    cachedClassNameArray = getCachedClassNameArray(theme, "base");
  if (cachedClassNameArray !== undefined) {
    classList.add(...cachedClassNameArray);
  }
  cachedClassNameArray = getCachedClassNameArray(theme, "underlineStrikethrough");
  var usedCombinedClass = false,
    hadUnderlineStrikethrough = prevFormat & 8 && prevFormat & 4,
    hasUnderlineStrikethrough = nextFormat & 8 && nextFormat & 4;
  if (cachedClassNameArray !== undefined) {
    if (hasUnderlineStrikethrough) {
      usedCombinedClass = true;
      if (!hadUnderlineStrikethrough) {
        classList.add(...cachedClassNameArray);
      }
    } else {
      if (hadUnderlineStrikethrough) {
        classList.remove(...cachedClassNameArray);
      }
    }
  }
  for (let formatType in TEXT_TYPE_TO_FORMAT) {
    hasUnderlineStrikethrough = TEXT_TYPE_TO_FORMAT[formatType];
    cachedClassNameArray = getCachedClassNameArray(theme, formatType);
    if (cachedClassNameArray !== undefined) {
      if (nextFormat & hasUnderlineStrikethrough) {
        if (!usedCombinedClass || (formatType !== "underline" && formatType !== "strikethrough")) {
          if (
            (prevFormat & hasUnderlineStrikethrough) === 0 ||
            (hadUnderlineStrikethrough && formatType === "underline") ||
            formatType === "strikethrough"
          )
            classList.add(...cachedClassNameArray);
        } else if (prevFormat & hasUnderlineStrikethrough)
          classList.remove(...cachedClassNameArray);
      } else if (prevFormat & hasUnderlineStrikethrough) classList.remove(...cachedClassNameArray);
    }
  }
  removeEmptyAttribute(element, "class");
}
function setDOMTextContent(nodeValue, element, textNode) {
  var isComposing = textNode.isComposing();
  nodeValue += isComposing ? COMPOSITION_SUFFIX : "";
  var editor = getActiveEditor();
  textNode = getEditorDOMConfig(editor).$getDOMSlot(textNode, element, editor);
  element = textNode.getFirstChild();
  if (element === null || element.nodeType !== Node.TEXT_NODE)
    domSlotInsertChild(textNode, getActiveEditorDocument().createTextNode(nodeValue));
  else {
    textNode = element.nodeValue;
    if (textNode !== nodeValue)
      if (isComposing || IS_FIREFOX || IS_CHROME) {
        isComposing = textNode.length;
        editor = nodeValue.length;
        let prefixLength = 0,
          suffixLength = 0;
        for (
          ;
          prefixLength < isComposing &&
          prefixLength < editor &&
          textNode[prefixLength] === nodeValue[prefixLength];
        )
          prefixLength++;
        for (
          ;
          suffixLength + prefixLength < isComposing &&
          suffixLength + prefixLength < editor &&
          textNode[isComposing - suffixLength - 1] === nodeValue[editor - suffixLength - 1];
        )
          suffixLength++;
        nodeValue = [
          prefixLength,
          isComposing - prefixLength - suffixLength,
          nodeValue.slice(prefixLength, editor - suffixLength),
        ];
        let [replaceOffset, deleteCount, replacementText] = nodeValue;
        element.replaceData(replaceOffset, deleteCount, replacementText);
      } else element.nodeValue = nodeValue;
  }
}
function wrapElementWith(element, tagName) {
  tagName = getActiveEditorDocument().createElement(tagName);
  tagName.appendChild(element);
  return tagName;
}
export function isSimpleText(node) {
  node = node.getLatest();
  return node.__type === "text" && node.__mode === 0;
}
export function isUnmergeable(node) {
  return (node.getLatest().__detail & 2) !== 0;
}
export function isSegmented(node) {
  return node.getLatest().__mode === 2;
}
function conversion6(element) {
  return {
    forChild: applyTextFormatFromDOMStyle(element.style),
    node: null,
  };
}
function conversion7(element) {
  return {
    forChild: applyTextFormatFromDOMStyle(
      element.style,
      element.style.fontWeight === "normal" ? undefined : "bold"
    ),
    node: null,
  };
}
function isPreformattedElement(element) {
  if (!isHTMLElement(element)) return false;
  if (element.nodeName === "PRE") return true;
  element = element.style.whiteSpace;
  return typeof element === "string" && element.startsWith("pre");
}
function conversion8(domNode) {
  invariant(domNode.parentElement !== null, "Expected parentElement of Text not to be null");
  for (
    var textContent = domNode.textContent || "",
      preformattedParent,
      parent = domNode.parentNode,
      visitedNodes = [domNode];
    parent !== null &&
    (preformattedParent = preformattedElementCache.get(parent)) === undefined &&
    !isPreformattedElement(parent);
  ) {
    visitedNodes.push(parent);
    parent = parent.parentNode;
  }
  preformattedParent = preformattedParent === undefined ? parent : preformattedParent;
  for (parent = 0; parent < visitedNodes.length; parent++)
    preformattedElementCache.set(visitedNodes[parent], preformattedParent);
  if (preformattedParent !== null)
    return {
      node: $createNodesFromPlainText(textContent),
    };
  textContent = textContent.replace(/\r/g, "").replace(/[ \t\n]+/g, " ");
  if (textContent === "")
    return {
      node: null,
    };
  if (textContent[0] === " ") {
    visitedNodes = domNode;
    for (
      preformattedParent = true;
      visitedNodes !== null &&
      (visitedNodes = findAdjacentInlineTextNode(visitedNodes, false)) !== null;
    ) {
      parent = visitedNodes.textContent || "";
      if (parent.length > 0) {
        if (/[ \t\n]$/.test(parent)) {
          textContent = textContent.slice(1);
        }
        preformattedParent = false;
        break;
      }
    }
    if (preformattedParent) {
      textContent = textContent.slice(1);
    }
  }
  if (textContent[textContent.length - 1] === " ") {
    for (
      visitedNodes = true;
      domNode !== null && (domNode = findAdjacentInlineTextNode(domNode, true)) !== null;
    )
      if ((domNode.textContent || "").replace(/^( |\t|\r?\n)+/, "").length > 0) {
        visitedNodes = false;
        break;
      }
    if (visitedNodes) {
      textContent = textContent.slice(0, textContent.length - 1);
    }
  }
  return textContent === ""
    ? {
        node: null,
      }
    : {
        node: $createTextNode(textContent),
      };
}
function findAdjacentInlineTextNode(node, forward) {
  for (;;) {
    for (
      var nextNode = undefined;
      (nextNode = forward ? node.nextSibling : node.previousSibling) === null;
    ) {
      node = node.parentElement;
      if (node === null) return null;
    }
    node = nextNode;
    if (
      isHTMLElement(node) &&
      ((nextNode = node.style.display),
      (nextNode === "" && !isInlineDomNode(node)) ||
        (nextNode !== "" && !nextNode.startsWith("inline")))
    )
      return null;
    for (; (nextNode = forward ? node.firstChild : node.lastChild) !== null;) node = nextNode;
    if (isDOMTextNode(node)) return node;
    if (node.nodeName === "BR") return null;
  }
}
function conversion(element) {
  var textFormat = nodeNameToTextFormat[element.nodeName.toLowerCase()];
  return textFormat === undefined
    ? {
        node: null,
      }
    : {
        forChild: applyTextFormatFromDOMStyle(element.style, textFormat),
        node: null,
      };
}
export function $createTextNode(text = "") {
  return $applyNodeReplacement(new TextNode(text));
}
export function $isTextNode(node) {
  return node instanceof TextNode;
}
function applyTextFormatFromDOMStyle(style, baseFormat) {
  var fontWeight = style.fontWeight,
    textDecorations = style.textDecoration.split(" "),
    isBold = fontWeight === "700" || fontWeight === "bold",
    isStrikethrough = textDecorations.includes("line-through"),
    isItalic = style.fontStyle === "italic",
    isUnderline = textDecorations.includes("underline"),
    verticalAlign = style.verticalAlign,
    textTransform = style.textTransform;
  return (lexicalNode) => {
    if (
      !$isTextNode(lexicalNode) &&
      (lexicalNode == null || lexicalNode.__isInlineFormattable !== true)
    )
      return lexicalNode;
    if (isBold && !lexicalNode.hasFormat("bold")) {
      lexicalNode.toggleFormat("bold");
    }
    if (isStrikethrough && !lexicalNode.hasFormat("strikethrough")) {
      lexicalNode.toggleFormat("strikethrough");
    }
    if (isItalic && !lexicalNode.hasFormat("italic")) {
      lexicalNode.toggleFormat("italic");
    }
    if (isUnderline && !lexicalNode.hasFormat("underline")) {
      lexicalNode.toggleFormat("underline");
    }
    if (!(verticalAlign !== "sub" || lexicalNode.hasFormat("subscript"))) {
      lexicalNode.toggleFormat("subscript");
    }
    if (!(verticalAlign !== "super" || lexicalNode.hasFormat("superscript"))) {
      lexicalNode.toggleFormat("superscript");
    }
    if (!(
      (textTransform !== "lowercase" &&
        textTransform !== "uppercase" &&
        textTransform !== "capitalize") ||
      lexicalNode.hasFormat(textTransform)
    )) {
      lexicalNode.toggleFormat(textTransform);
    }
    if (baseFormat && !lexicalNode.hasFormat(baseFormat)) {
      lexicalNode.toggleFormat(baseFormat);
    }
    return lexicalNode;
  };
}
export function $isTabNode(node) {
  return node instanceof TabNode;
}
export function $isGhostTextNode(node) {
  return node instanceof GhostTextNode;
}
export function getGoogleProductIconUri(url) {
  if (url) {
    url = url.trim();
    if (GOOGLE_DOCS_URL_REGEX.test(url))
      return "https://www.gstatic.com/images/branding/productlogos/docs_2026/v2/web/24px.svg";
    if (GOOGLE_SHEETS_URL_REGEX.test(url))
      return "https://www.gstatic.com/images/branding/productlogos/sheets_2026/v2/web/24px.svg";
    if (GOOGLE_SLIDES_URL_REGEX.test(url))
      return "https://www.gstatic.com/images/branding/productlogos/slides_2026/v2/web/24px.svg";
    if (GOOGLE_DRIVE_FOLDER_URL_REGEX.test(url))
      return "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath fill='%235F6368' d='M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z'/%3E%3Cpath fill='%2380868B' d='M2 8h20v10c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V8z'/%3E%3Cpath fill='%2300AC47' d='M13.3 9.2 9.8 15.2l1.75 3 3.5-6z'/%3E%3Cpath fill='%23FFBA00' d='M16.7 9.2h-3.4l3.5 6h3.4z'/%3E%3Cpath fill='%230066DA' d='M11.55 18.2h6.9l1.75-3h-6.9z'/%3E%3Cpath fill='%23EA4335' d='m16.8 15.2 1.65 3 1.75-3z'/%3E%3C/svg%3E";
    if (GOOGLE_DRIVE_URL_RE.test(url))
      return "https://www.gstatic.com/images/branding/productlogos/drive_2026/v2/web/24px.svg";
  }
}
export function getDriveProviderLabel(url) {
  if (url && GOOGLE_DRIVE_URL_RE.test(url.trim())) return "drive";
}
export function getCachedDynamicContext(a) {
  if (a && __S.iNa) return __S.iNa(a);
}
export function renderIconFromUri({ iconUri: iconUri, size = 14, className: className }) {
  if (iconUri) {
    if (/^https?:\/\//i.test(iconUri) || /^data:image\//i.test(iconUri))
      return (
        <img
          data-testid="context-provider-img-icon"
          src={iconUri}
          alt=""
          draggable={false}
          width={size}
          height={size}
          className={className}
          style={{
            objectFit: "contain",
          }}
        />
      );
    var name = iconUri
      .replace(/^\$\((.+)\)$/, "$1")
      .replace(/^codicon-/, "")
      .trim();
    if (name) {
      if (SYMBOL_ICON_NAME_SET.has(name))
        return <SymbolIcon name={name} size={size} className={className} />;
      if (
        iconUri.startsWith("$(") ||
        iconUri.startsWith("codicon-") ||
        (/^[a-z0-9-]+$/i.test(name) && !iconUri.includes(":") && !iconUri.includes("/"))
      )
        return (
          <span
            aria-hidden="true"
            className={`codicon codicon-${name} shrink-0 text-muted-foreground ${className ?? ""}`.trim()}
            style={{
              fontSize: size,
              width: size,
              height: size,
            }}
          />
        );
    }
  }
}
function createParsedChatLink(spaceType, spaceId, threadId = "", messageId = "") {
  return {
    spaceId: spaceId,
    threadId: threadId,
    messageId: messageId,
    isDmHint: spaceType.toLowerCase() === "dm",
  };
}
export function parseGoogleChatUrl(spaceId) {
  if ((spaceId = spaceId.trim())) {
    var threadId = BARE_CHAT_PATH_REGEX.exec(spaceId);
    if (threadId)
      return /[A-Z0-9]/.test(threadId[2])
        ? createParsedChatLink(threadId[1], threadId[2], threadId[3], threadId[4])
        : undefined;
    if (
      (spaceId = URL_SCHEME_RE.test(spaceId)
        ? spaceId
        : SCHEMELESS_CHAT_URL_RE.test(spaceId)
          ? `https://${spaceId}`
          : undefined)
    ) {
      try {
        var isDmHint = new URL(spaceId);
      } catch {
        return;
      }
      if (isDmHint.protocol === "http:" || isDmHint.protocol === "https:") {
        spaceId = isDmHint.hostname.toLowerCase();
        if (spaceId === "chat")
          return (isDmHint =
            /^\/(room|dm|space)\/([A-Za-z0-9_-]+)(?:\/([A-Za-z0-9_-]+)(?:\/([A-Za-z0-9_-]+))?)?\/?$/i.exec(
              isDmHint.pathname
            ))
            ? createParsedChatLink(isDmHint[1], isDmHint[2], isDmHint[3], isDmHint[4])
            : undefined;
        if (spaceId === "chat.google.com") {
          if ((spaceId = CHAT_GOOGLE_SPACE_PATH_REGEX.exec(isDmHint.pathname)))
            return createParsedChatLink(spaceId[1], spaceId[2], spaceId[3], spaceId[4]);
          var messageId = CHAT_GOOGLE_APP_PATH_REGEX.exec(isDmHint.pathname);
          if (messageId) {
            isDmHint = messageId[1].toLowerCase() === "dm";
            spaceId = messageId[2];
            threadId = messageId[3] ?? "";
            messageId = messageId[4] ?? "";
            let dotIndex = messageId.indexOf(".");
            if (dotIndex !== -1) {
              threadId ||= messageId.slice(0, dotIndex);
              messageId = messageId.slice(dotIndex + 1);
            }
            return {
              spaceId: spaceId,
              threadId: threadId,
              messageId: messageId,
              isDmHint: isDmHint,
            };
          }
          if (
            /^\/(?:u\/\d+\/)?$/i.test(isDmHint.pathname) &&
            (isDmHint = GOOGLE_CHAT_HASH_RE.exec(isDmHint.hash))
          )
            return createParsedChatLink(isDmHint[1], isDmHint[2], isDmHint[3], isDmHint[4]);
        } else if (spaceId === "mail.google.com") {
          if (
            MAIL_GOOGLE_CHAT_BASE_REGEX.test(isDmHint.pathname) &&
            (spaceId = GOOGLE_CHAT_HASH_RE.exec(isDmHint.hash))
          )
            return createParsedChatLink(spaceId[1], spaceId[2], spaceId[3], spaceId[4]);
          if ((isDmHint = MAIL_GOOGLE_CHAT_PATH_REGEX.exec(isDmHint.pathname)))
            return createParsedChatLink(isDmHint[1], isDmHint[2], isDmHint[3], isDmHint[4]);
        }
      }
    }
  }
}
export function formatGoogleChatUrl(parsedLink) {
  if (!parsedLink.threadId && parsedLink.messageId)
    return `https://chat.google.com/app/${parsedLink.isDmHint ? "dm" : "chat"}/${parsedLink.spaceId}/message/${parsedLink.messageId}`;
  var baseUrl = `https://chat.google.com/${parsedLink.isDmHint ? "dm" : "room"}/${parsedLink.spaceId}`;
  return parsedLink.threadId
    ? parsedLink.messageId
      ? `${baseUrl}/${parsedLink.threadId}/${parsedLink.messageId}`
      : `${baseUrl}/${parsedLink.threadId}`
    : baseUrl;
}
export function normalizeChatOrExternalHref(href, parsed) {
  var trimmedHref = href.trim();
  return EXTERNAL_HTTPS_URL_RE.test(trimmedHref)
    ? trimmedHref
    : EXTERNAL_HTTP_URL_RE.test(trimmedHref)
      ? trimmedHref.replace(/^http:/i, "https:")
      : SCHEMELESS_CHAT_URL_RE.test(trimmedHref)
        ? `https://${trimmedHref}`
        : (href = parsed === undefined ? parseGoogleChatUrl(href) : parsed)
          ? formatGoogleChatUrl(href)
          : trimmedHref;
}
function addItemLast(list, next) {
  if (list._head || list._tail) {
    if (list._tail) {
      next.previous = list._tail;
      list._tail.next = next;
    } else throw Error("Invalid list");
  } else list._head = next;
  list._tail = next;
  list._state++;
}
export function hashStringCached(str) {
  var hash1 = stringHashCache.get(str, 2);
  if (hash1 === undefined) {
    hash1 = -559038737;
    let hash2 = 1103547991;
    for (let d = 0; d < str.length; d++) {
      let charCode = str.charCodeAt(d);
      hash1 = Math.imul(hash1 ^ charCode, 2654435761);
      hash2 = Math.imul(hash2 ^ charCode, 1597334677);
    }
    hash1 = Math.imul(hash1 ^ (hash1 >>> 16), 2246822507);
    hash1 ^= Math.imul(hash2 ^ (hash2 >>> 13), 3266489909);
    hash2 = Math.imul(hash2 ^ (hash2 >>> 16), 2246822507);
    hash2 ^= Math.imul(hash1 ^ (hash1 >>> 13), 3266489909);
    hash1 = (4294967296 * (2097151 & hash2) + (hash1 >>> 0)).toString(36);
    stringHashCache.set(str, hash1);
    for (
      hashCacheTotalLength += str.length;
      stringHashCache.size > 1 && (stringHashCache.size > 512 || hashCacheTotalLength > 33554432);
    ) {
      str = stringHashCache.firstKey;
      if (str === undefined) break;
      hashCacheTotalLength -= str.length;
      stringHashCache.delete(str);
    }
  }
  return hash1;
}
export function fnv1aHash(str) {
  var hash = 2166136261;
  for (let c = 0; c < str.length; c++) {
    hash ^= str.charCodeAt(c);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}
export function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function buildShortlinkPattern(items) {
  return items
    .map((item) => item.shortlink)
    .sort((left, right) =>
      left.startsWith(right) ? -1 : right.startsWith(left) ? 1 : left.localeCompare(right)
    )
    .map(escapeRegExp)
    .join("|");
}
function sortGerritRedirectors(redirectors) {
  return redirectors
    .map((item, index) => ({
      c: item,
      index: index,
    }))
    .sort((left, right) => {
      if (left.c.domain === right.c.domain) {
        let leftRank = left.c.pathPrefix !== undefined ? 0 : 1,
          rightRank = right.c.pathPrefix !== undefined ? 0 : 1;
        if (leftRank !== rightRank) return leftRank - rightRank;
      }
      return left.index - right.index;
    })
    .map(({ c: redirector }) => redirector);
}
function parsePositiveSafeInt(value) {
  if (value) {
    value = Number(value);
    return Number.isSafeInteger(value) && value > 0 ? value : undefined;
  }
}
export function formatGerritChangeLabel(a, b) {
  return defaultGerritUrlParser.formatGerritChangeLabel(a, b);
}
export function parseGerritChangeUrl(url) {
  return defaultGerritUrlParser.parseGerritChangeUrl(url);
}
function formatGitHubPrUrl(owner, repo, prNumber, hostname = "github.com") {
  return `https://${hostname}/${owner}/${repo}/pull/${prNumber}`;
}
export function parseGitHubPrUrl(hostname) {
  if (hostname) {
    hostname = hostname.trim();
    var repo = hostname.indexOf("://");
    if (
      repo !== -1 &&
      ((repo = hostname.slice(repo + 3).split(/[?#]/, 1)[0]), !/(?:\/)\.{1,2}(?:\/|$)/.test(repo))
    ) {
      try {
        var owner = new URL(hostname);
      } catch {
        return;
      }
      if (
        (owner.protocol === "https:" || owner.protocol === "http:") &&
        owner.username === "" &&
        owner.password === "" &&
        owner.port === "" &&
        ((hostname = owner.hostname.toLowerCase()), regExp.test(hostname))
      ) {
        var prNumber = GITHUB_PR_PATH_REGEX.exec(owner.pathname);
        if (
          prNumber &&
          ((owner = prNumber[1]),
          (repo = prNumber[2]),
          (prNumber = Number(prNumber[3])),
          Number.isSafeInteger(prNumber) && !(prNumber <= 0))
        )
          return {
            owner: owner,
            repo: repo,
            prNumber: prNumber,
            canonicalUrl: formatGitHubPrUrl(owner, repo, prNumber, hostname),
            hostname: hostname,
          };
      }
    }
  }
}
export function parseGitHubPrSection(kind) {
  if (parseGitHubPrUrl(kind)) {
    kind = new URL(kind.trim());
    var hash = kind.hash.slice(1);
    for (let [pattern, sectionKind] of GITHUB_PR_HASH_PATTERNS) {
      let kind = sectionKind,
        match = pattern.exec(hash);
      if (match)
        return match[1]
          ? {
              kind: kind,
              id: match[1],
            }
          : {
              kind: kind,
            };
    }
    kind = kind.pathname.replace(GITHUB_PR_PREFIX_REGEX, "").replace(/\/+$/, "").toLowerCase();
    return (hash = GITHUB_PR_COMMIT_REGEX.exec(kind))
      ? {
          kind: `Commit ${hash[1].slice(0, 7)}`,
        }
      : (kind = GITHUB_PR_TAB_LABELS[kind])
        ? {
            kind: kind,
          }
        : undefined;
  }
}
export function resolveHref(href) {
  return parseGitHubPrUrl(href) !== undefined
    ? href.trim().replace(/^http:\/\//i, "https://")
    : href;
}
export function sanitizeGitHubUrl(actionUrl) {
  if (actionUrl) {
    actionUrl = actionUrl.trim();
    var schemeIndex = actionUrl.indexOf("://");
    if (
      schemeIndex !== -1 &&
      ((schemeIndex = actionUrl.slice(schemeIndex + 3).split(/[?#]/, 1)[0]),
      !/(?:\/)\.{1,2}(?:\/|$)/.test(schemeIndex))
    ) {
      try {
        var parsedUrl = new URL(actionUrl);
      } catch {
        return;
      }
      if (
        parsedUrl.protocol === "https:" &&
        parsedUrl.hostname.toLowerCase() === "github.com" &&
        parsedUrl.username === "" &&
        parsedUrl.password === "" &&
        parsedUrl.port === ""
      )
        return parsedUrl.toString();
    }
  }
}
export function formatLineRangeFragment(startLine, endLine = startLine, startCol, endCol) {
  return startLine === undefined
    ? ""
    : `L${startLine}${startCol ? `:${startCol}` : ""}-${endLine}${endCol ? `:${endCol}` : ""}`;
}
export function parseLineRangeFragment(uriOrString) {
  if (
    (uriOrString = (
      (typeof uriOrString === "string" ? parseUri(uriOrString) : uriOrString).fragment || ""
    ).match(/^L(\d+)(?::(\d+))?(?:-L?(\d+)(?::(\d+))?)?$/))
  ) {
    var startLine = parseInt(uriOrString[1], 10);
    return {
      startLine: startLine,
      endLineInclusive: uriOrString[3] ? parseInt(uriOrString[3], 10) : startLine,
      startCol: uriOrString[2] ? parseInt(uriOrString[2], 10) : undefined,
      endCol: uriOrString[4] ? parseInt(uriOrString[4], 10) : undefined,
    };
  }
}
export function toOneBasedLine(zeroBasedLine) {
  return zeroBasedLine === undefined ? undefined : zeroBasedLine + 1;
}
export function toZeroBasedLine(oneBasedLine) {
  return oneBasedLine === undefined ? undefined : oneBasedLine - 1;
}
export function createTextBlockScopeItem(value, content) {
  return create(codeiumCommonPb.ContextScopeItemSchema, {
    scopeItem: {
      case: "textBlock",
      value: {
        content: content,
        identifier: {
          case: "label",
          value: value,
        },
      },
    },
  });
}
export function isTextBlockScopeWithLabel(item, label) {
  item = item?.scopeItem;
  return (
    item?.case === "textBlock" &&
    item.value.identifier.case === "label" &&
    item.value.identifier.value === label
  );
}
export function createQuoteScopeItem(content) {
  return createTextBlockScopeItem("Quote", content);
}
export function getMcpAppNameFromScopeItem(scopeItem) {
  scopeItem = scopeItem?.scopeItem;
  if (
    scopeItem?.case === "textBlock" &&
    scopeItem.value.identifier.case === "label" &&
    scopeItem.value.identifier.value.startsWith("MCP App: ")
  )
    return scopeItem.value.identifier.value.slice(9);
}
export function sanitizeScopeLabel(label, stripClosingParen) {
  return label
    .replace(stripClosingParen ? /[[\])\r\n]/g : /[[\]\r\n]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
export function parseSideQuestionScopeItem(scopeItem) {
  scopeItem = scopeItem?.scopeItem;
  if (scopeItem?.case === "textBlock" && scopeItem.value.identifier.case === "label")
    return parseSideQuestionLabel(scopeItem.value.identifier.value);
}
function parseSideQuestionLabel(label) {
  if (label.startsWith("Side question (conversation ")) {
    label = label.slice(28);
    var separatorIndex = label.indexOf("): ");
    if (!(separatorIndex <= 0))
      return {
        conversationId: label.slice(0, separatorIndex),
        title: label.slice(separatorIndex + 3),
      };
  }
}
function encodeMarkdownUriComponent(value) {
  return encodeURIComponent(value).replace(/\(/g, "%28").replace(/\)/g, "%29");
}
function tryDecodeURIComponent(encoded) {
  try {
    return decodeURIComponent(encoded);
  } catch {
    return encoded;
  }
}
function getScopeItemDisplayInfo(displayName) {
  if (!displayName)
    return {
      displayName: "context",
      uri: "",
    };
  switch (displayName.case) {
    case "file":
    case "directory":
      return {
        displayName: displayName.value.absoluteUri.split("/").pop() || "file",
        uri: displayName.value.absoluteUri,
      };
    case "fileLineRange":
      var displayName2 = displayName.value.absoluteUri,
        displayName3 = displayName2.split("/").pop() || "file";
      displayName = formatLineRangeFragment(displayName.value.startLine, displayName.value.endLine);
      return {
        displayName: `${displayName3}#${displayName}`,
        uri: `${displayName2}#${displayName}`,
      };
    case "codeContext":
      displayName2 = displayName.value;
      displayName = displayName2.absoluteUri;
      displayName2 =
        displayName2.startLine || displayName2.endLine
          ? `#${formatLineRangeFragment(displayName2.startLine, displayName2.endLine)}`
          : "";
      return {
        displayName: displayName.split("/").pop() || "file",
        uri: displayName ? `${displayName}${displayName2}` : "",
      };
    case "cciWithSubrange":
      displayName3 = displayName.value.cci;
      displayName = displayName3?.nodeName || "code";
      if (!displayName3)
        return {
          displayName: displayName,
          uri: "",
        };
      displayName2 = displayName3.absoluteUri;
      displayName3 =
        displayName3.startLine || displayName3.endLine
          ? `#${formatLineRangeFragment(displayName3.startLine, displayName3.endLine)}`
          : "";
      return {
        displayName: displayName,
        uri: displayName2 ? `${displayName2}${displayName3}` : "",
      };
    case "dynamicContext":
      return {
        displayName:
          displayName.value.itemLabel ||
          displayName.value.itemValue ||
          displayName.value.providerLabel,
        uri: displayName.value.uri || displayName.value.itemValue || "",
      };
    case "textBlock":
      if (displayName.value.identifier.case === "label") {
        displayName2 = displayName.value.identifier.value;
        displayName3 = parseSideQuestionLabel(displayName2);
        return displayName2 === "Quote" || displayName2 === "code_block" || displayName3
          ? ((displayName = displayName.value.content ?? ""),
            {
              displayName:
                displayName3?.title || (displayName2 === "code_block" ? "Code snippet" : "Quote"),
              uri: `label:${encodeMarkdownUriComponent(displayName2)}:${encodeMarkdownUriComponent(displayName)}`,
            })
          : {
              displayName: displayName2,
              uri: "",
            };
      }
      displayName3 = displayName.value.identifier.value;
      displayName = displayName3?.absoluteUri ?? "";
      displayName2 = displayName.split("/").pop() || "file";
      displayName3 = formatLineRangeFragment(displayName3?.startLine, displayName3?.endLine);
      return {
        displayName: `${displayName2}#${displayName3}`,
        uri: displayName ? `${displayName}#${displayName3}` : "",
      };
    case "conversation":
      return {
        displayName: displayName.value.title || "conversation",
        uri: displayName.value.id || "",
      };
    case "rule":
      return {
        displayName: displayName.value.ruleName || "rule",
        uri: displayName.value.rulePath || "",
      };
    case "plugin":
      return {
        displayName: displayName.value.displayName || displayName.value.name || "plugin",
        uri: displayName.value.path,
      };
    case "recipe":
      return {
        displayName:
          displayName.value.title || displayName.value.uri?.split("/").pop() || "workflow",
        uri: displayName.value.uri ?? "",
      };
    case "knowledge":
    case "slack":
    case "github":
    case "jira":
    case "googleDrive":
      displayName = displayName.value;
      return {
        displayName: displayName.displayName || "context",
        uri: displayName.url || displayName.documentId || "",
      };
    case "terminal":
      var terminalInfo = displayName.value;
      displayName2 = terminalInfo.processId;
      displayName3 = terminalInfo.lastCommand;
      terminalInfo = terminalInfo.selectionContent;
      let queryParams = [];
      if (displayName3) queryParams.push(`cmd=${encodeMarkdownUriComponent(displayName3)}`);
      if (terminalInfo) queryParams.push(`sel=${encodeMarkdownUriComponent(terminalInfo)}`);
      displayName3 = queryParams.length ? `?${queryParams.join("&")}` : "";
      return {
        displayName: displayName.value.name || "terminal",
        uri: displayName2 || displayName3 ? `${displayName2 || ""}${displayName3}` : "",
      };
    case "browserPage":
      return {
        displayName: displayName.value.title || displayName.value.url || "web-page",
        uri: displayName.value.url || "",
      };
    case "browserCodeBlock":
      return {
        displayName: "browser:code-block",
        uri: displayName.value.url || "",
      };
    case "browserText":
      return {
        displayName: "browser:text",
        uri: displayName.value.url || "",
      };
    case "userActivity":
      return {
        displayName: displayName.value.branch || "current",
        uri: displayName.value.id || "",
      };
    case "repository":
      displayName = displayName.value.repoInfo;
      return {
        displayName: displayName?.repoName.split("/").pop() || "repo",
        uri:
          displayName?.baseGitUrl && displayName?.repoName
            ? `${displayName.baseGitUrl.replace(/\/$/, "")}/${displayName.repoName}`
            : "",
      };
    case "repositoryPath":
      displayName2 = displayName.value.repoInfo;
      displayName = displayName.value.relativePath || "";
      displayName2 =
        displayName2?.baseGitUrl && displayName2?.repoName
          ? `${displayName2.baseGitUrl.replace(/\/$/, "")}/${displayName2.repoName}`
          : "";
      return {
        displayName: displayName || "path",
        uri: displayName2 && displayName ? `${displayName2}/${displayName}` : "",
      };
    case "mcpResource":
      return {
        displayName: `${displayName.value.serverName}/${displayName.value.name}`,
        uri: displayName.value.uri || "",
      };
    case "mcpPrompt":
      return {
        displayName: `${displayName.value.serverName}:${displayName.value.name}`,
        uri: "",
      };
    case "domElement":
      return {
        displayName: displayName.value.tagName || "dom-element",
        uri: "",
      };
    case "consoleLog":
      return {
        displayName: "console-logs",
        uri: "",
      };
    case "slashCommand":
      displayName3 = displayName.value.info;
      displayName2 = displayName3?.name || "command";
      displayName3 =
        displayName3?.type === codeiumCommonPb.SlashCommandType.SKILL
          ? displayName2
          : `/${displayName2}`;
      displayName = new URLSearchParams(displayName.value.argumentValues).toString();
      return {
        displayName: displayName3,
        uri: displayName ? `${displayName2}?${displayName}` : displayName2,
      };
    case "link":
      return {
        displayName:
          displayName.value.title || displayName.value.displayLabel || displayName.value.url,
        uri: displayName.value.url,
      };
    case undefined:
      return {
        displayName: "context",
        uri: "",
      };
    default:
      return {
        displayName: "context",
        uri: "",
      };
  }
}
export function formatScopeItemMarkdown(item) {
  var { displayName: displayName, uri: uri } = getScopeItemDisplayInfo(item.scopeItem);
  item = item.scopeItem?.case ?? "";
  return uri && item ? `[${displayName}](${item};${uri})` : displayName;
}
export function formatTextOrScopeItems(chunks) {
  var parts = [];
  for (let entry of chunks) {
    if (entry.chunk.case === "text") parts.push(entry.chunk.value);
    else if (entry.chunk.case === "item") parts.push(formatScopeItemMarkdown(entry.chunk.value));
  }
  return parts.join("");
}
export function hasScopeItemLink(text) {
  return text.includes("](") ? regExp2.test(text) : false;
}
export function formatScopeLinksAsMentions(text) {
  return hasScopeItemLink(text)
    ? text.replace(new RegExp(SCOPE_ITEM_LINK_PATTERN, "g"), (fullMatch, label) =>
        (label = label.trim())
          ? label.startsWith("/") || label.startsWith("@")
            ? label
            : `@${label}`
          : fullMatch
      )
    : text;
}
export function expandScopeItemLinksToText(text) {
  return hasScopeItemLink(text)
    ? tokenizeScopeItemLinks(text)
        .map((item) => {
          if (item.type === "scopeItem") {
            item = item.scopeItem;
            item =
              isTextBlockScopeWithLabel(item, "Quote") && item.scopeItem.case === "textBlock"
                ? item.scopeItem.value.content.replace(/\s+/g, " ").trim() || "Quote"
                : getScopeItemDisplayInfo(item.scopeItem).displayName;
          } else {
            item = item.content;
          }
          return item;
        })
        .join("")
    : text;
}
export function tokenizeScopeItemLinks(text, b) {
  for (
    var tokens = [], scopeItem = 0, regExp = new RegExp(SCOPE_ITEM_LINK_PATTERN, "g"), match;
    (match = regExp.exec(text)) !== null;
  ) {
    if (match.index > scopeItem) {
      tokens.push({
        type: "text",
        content: text.substring(scopeItem, match.index),
      });
    }
    a: {
      scopeItem = match[2];
      var label = match[1],
        k = b;
      try {
        let semicolonIndex = scopeItem.indexOf(";");
        if (semicolonIndex !== -1) {
          var itemType = scopeItem.substring(0, semicolonIndex);
          var parsedItem = CONTEXT_SCOPE_ITEM_TYPES.has(itemType)
            ? parseContextScopeItem(itemType, scopeItem.substring(semicolonIndex + 1), label, k)
            : undefined;
          break a;
        }
      } catch {}
      parsedItem = undefined;
    }
    if ((scopeItem = parsedItem)) {
      tokens.push({
        type: "scopeItem",
        scopeItem: scopeItem,
      });
    } else {
      tokens.push({
        type: "text",
        content: match[0],
      });
    }
    scopeItem = match.index + match[0].length;
  }
  if (scopeItem < text.length) {
    tokens.push({
      type: "text",
      content: text.substring(scopeItem),
    });
  }
  return tokens;
}
function parseContextScopeItem(processId, url, displayName, lastCommand) {
  if (!URI_VALIDATED_SCOPE_CASES.has(processId) || tryParseUri(url))
    switch (processId) {
      case "file":
        return create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "file",
            value: {
              absoluteUri: url,
            },
          },
        });
      case "directory":
        return create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "directory",
            value: {
              absoluteUri: url,
            },
          },
        });
      case "fileLineRange":
        displayName = url.lastIndexOf("#");
        var absoluteUri = displayName !== -1 ? url.substring(0, displayName) : url;
        let { startLine: startLine, endLine: endLine } = parseLineRangeHash(
          displayName !== -1 ? url.substring(displayName + 1) : ""
        );
        return create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "fileLineRange",
            value: {
              absoluteUri: absoluteUri,
              startLine: startLine,
              endLine: endLine,
            },
          },
        });
      case "codeContext":
        displayName = url.lastIndexOf("#");
        return create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "codeContext",
            value: {
              absoluteUri: displayName !== -1 ? url.substring(0, displayName) : url,
            },
          },
        });
      case "cciWithSubrange":
        displayName = url.lastIndexOf("#");
        return create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "cciWithSubrange",
            value: {
              cci: {
                absoluteUri: displayName !== -1 ? url.substring(0, displayName) : url,
              },
            },
          },
        });
      case "textBlock":
        if (url.startsWith("label:")) {
          url = url.split(":");
          displayName = tryDecodeURIComponent(url[1] || displayName || "Quote");
          url = tryDecodeURIComponent(url.slice(2).join(":"));
          return create(codeiumCommonPb.ContextScopeItemSchema, {
            scopeItem: {
              case: "textBlock",
              value: {
                identifier: {
                  case: "label",
                  value: displayName,
                },
                content: url,
              },
            },
          });
        }
        if (url) {
          displayName = url.lastIndexOf("#");
          absoluteUri = displayName !== -1 ? url.substring(0, displayName) : url;
          if (!tryParseUri(absoluteUri)) break;
          let { startLine: startLine, endLine: endLine } = parseLineRangeHash(
            displayName !== -1 ? url.substring(displayName + 1) : ""
          );
          return create(codeiumCommonPb.ContextScopeItemSchema, {
            scopeItem: {
              case: "textBlock",
              value: {
                identifier: {
                  case: "fileLineRange",
                  value: {
                    absoluteUri: absoluteUri,
                    startLine: startLine,
                    endLine: endLine,
                  },
                },
              },
            },
          });
        }
        return create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "textBlock",
            value: {
              identifier: {
                case: "label",
                value: displayName,
              },
            },
          },
        });
      case "recipe":
        return create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "recipe",
            value: {
              uri: url,
              title: displayName,
            },
          },
        });
      case "rule":
        return create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "rule",
            value: {
              rulePath: url,
              ruleName: displayName,
            },
          },
        });
      case "plugin":
        return create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "plugin",
            value: {
              path: url,
              name: url.replace(/\/+$/, "").split("/").pop() || "",
              displayName: displayName,
            },
          },
        });
      case "knowledge":
        return create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "knowledge",
            value: {
              url: url,
              displayName: displayName,
            },
          },
        });
      case "slack":
        return create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "slack",
            value: {
              url: url,
              displayName: displayName,
            },
          },
        });
      case "github":
        return create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "github",
            value: {
              url: url,
              displayName: displayName,
            },
          },
        });
      case "jira":
        return create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "jira",
            value: {
              url: url,
              displayName: displayName,
            },
          },
        });
      case "googleDrive":
        return create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "googleDrive",
            value: {
              url: url,
              displayName: displayName,
            },
          },
        });
      case "browserPage":
        return create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "browserPage",
            value: {
              url: url,
              title: displayName,
            },
          },
        });
      case "browserCodeBlock":
        return create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "browserCodeBlock",
            value: {
              url: url,
              title: displayName,
            },
          },
        });
      case "browserText":
        return create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "browserText",
            value: {
              url: url,
            },
          },
        });
      case "conversation":
        return create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "conversation",
            value: {
              id: url,
              title: displayName,
            },
          },
        });
      case "userActivity":
        return create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "userActivity",
            value: {
              id: url,
              branch: displayName,
            },
          },
        });
      case "terminal":
        var g = url.indexOf("?");
        processId = g === -1 ? url : url.substring(0, g);
        lastCommand = "";
        if (g !== -1)
          for (var providerLabel of url.substring(g + 1).split("&")) {
            g = providerLabel.indexOf("=");
            if (g === -1) continue;
            url = providerLabel.substring(0, g);
            g = providerLabel.substring(g + 1);
            var iconUri = undefined;
            try {
              iconUri = decodeURIComponent(g);
            } catch {
              iconUri = g;
            }
            if (url === "cmd") {
              lastCommand = iconUri;
            } else {
              if (url === "sel") {
                absoluteUri = iconUri;
              }
            }
          }
        return create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "terminal",
            value: {
              processId: processId,
              name: displayName,
              lastCommand: lastCommand,
              ...(absoluteUri !== undefined
                ? {
                    selectionContent: absoluteUri,
                  }
                : {}),
            },
          },
        });
      case "repository":
        return create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "repository",
            value: {
              repoInfo: {
                repoName: displayName,
              },
            },
          },
        });
      case "repositoryPath":
        return create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "repositoryPath",
            value: {
              relativePath: displayName,
            },
          },
        });
      case "mcpResource":
        return create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "mcpResource",
            value: {
              uri: url,
            },
          },
        });
      case "slashCommand":
        providerLabel = url.indexOf("?");
        absoluteUri = providerLabel !== -1 ? url.substring(0, providerLabel) : url;
        let argumentValues = {};
        new URLSearchParams(providerLabel !== -1 ? url.substring(providerLabel + 1) : "").forEach(
          (item, index) => {
            argumentValues[index] = item;
          }
        );
        url = displayName.startsWith("/")
          ? codeiumCommonPb.SlashCommandType.SYSTEM
          : codeiumCommonPb.SlashCommandType.SKILL;
        return create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "slashCommand",
            value: {
              info: {
                name: absoluteUri,
                type: url,
              },
              argumentValues: argumentValues,
            },
          },
        });
      case "link":
        if (!url) break;
        let { provider: provider, displayLabel: displayLabel } = parseLinkProvider(
          url,
          lastCommand
        );
        return create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "link",
            value: {
              url: url,
              displayLabel: displayLabel,
              provider: provider,
              title: displayName === displayLabel || displayName === url ? "" : displayName,
            },
          },
        });
      case "dynamicContext":
        if (url) {
          absoluteUri = getCachedDynamicContext(url);
          providerLabel = absoluteUri?.providerLabel ?? getDriveProviderLabel(url) ?? "";
          iconUri = absoluteUri?.iconUri ?? getGoogleProductIconUri(url) ?? "";
          return create(codeiumCommonPb.ContextScopeItemSchema, {
            scopeItem: {
              case: "dynamicContext",
              value: {
                providerLabel: providerLabel,
                itemLabel: displayName || absoluteUri?.label || url,
                uri: url,
                itemValue: url,
                iconUri: iconUri,
                description: absoluteUri?.description ?? "",
              },
            },
          });
        }
    }
}
function parseLinkProvider(url, lastCommand) {
  var c = lastCommand?.parseCritiqueClUrl?.(url);
  if (c !== undefined)
    return {
      provider: "critique",
      displayLabel: `cl/${c}`,
    };
  c = lastCommand?.gerritUrlMatcher?.formatGerritChangeLabel ?? formatGerritChangeLabel;
  lastCommand = (lastCommand?.gerritUrlMatcher?.parseGerritChangeUrl ?? parseGerritChangeUrl)(url);
  if (lastCommand !== undefined)
    return {
      provider: "gerrit",
      displayLabel: c(lastCommand.host, lastCommand.changeNumber),
    };
  if (parseGoogleChatUrl(url) !== undefined)
    return {
      provider: "gchat",
      displayLabel: "Google Chat",
    };
  url = parseGitHubPrUrl(url);
  return url !== undefined
    ? {
        provider: "github",
        displayLabel: `${url.repo}#${url.prNumber}`,
      }
    : {
        provider: "",
        displayLabel: "",
      };
}
function parseLineRangeHash(hash) {
  return (hash = /^L(\d+)(?:-(\d+))?$/.exec(hash))
    ? {
        startLine: parseInt(hash[1], 10),
        endLine: hash[2] !== undefined ? parseInt(hash[2], 10) : 0,
      }
    : {
        startLine: 0,
        endLine: 0,
      };
}
function parseImageDataUrl(dataUrl) {
  if (typeof dataUrl === "string") {
    var match = IMAGE_DATA_URL_REGEX.exec(dataUrl);
    if (match) {
      match = match[1].toLowerCase();
      return {
        mimeType: match === "image/jpg" ? "image/jpeg" : match,
        dataUrl: dataUrl,
      };
    }
  }
}
export function isImageDataUrl(dataUrl) {
  return parseImageDataUrl(dataUrl) !== undefined;
}
export function dataUrlToUint8Array(imageDataUrl) {
  var bytes = imageDataUrl.indexOf(",");
  imageDataUrl = bytes >= 0 ? imageDataUrl.slice(bytes + 1) : imageDataUrl;
  imageDataUrl = atob(imageDataUrl);
  bytes = new Uint8Array(imageDataUrl.length);
  for (let c = 0; c < imageDataUrl.length; c++) bytes[c] = imageDataUrl.charCodeAt(c);
  return bytes;
}
export function resolvePdfMimeType(name, type) {
  type = type.split(";")[0].trim().toLowerCase();
  return PDF_MIME_TYPES.includes(type)
    ? type
    : name.toLowerCase().endsWith(".pdf")
      ? "application/pdf"
      : undefined;
}
export function isPdfFileType(type, name = "") {
  return resolvePdfMimeType(name, type) !== undefined;
}
export function getUnsupportedFileMessage(name) {
  name = name.trim();
  if (name.toLowerCase().endsWith(".tar.gz"))
    return "TAR.GZ file uploads are not currently supported in remote mode";
  var dotIndex = name.lastIndexOf(".");
  name = dotIndex > 0 ? name.slice(dotIndex + 1) : "";
  return /^[a-z0-9]{1,8}$/i.test(name)
    ? `${name.toUpperCase()} file uploads are not currently supported in remote mode`
    : "This file type is not currently supported in remote mode";
}
export function isUnsupportedRemoteFile(file) {
  if (resolveTextMimeType(file.name, file.type) !== undefined || /\.(mts|cts)$/i.test(file.name))
    return false;
  var mimeType = file.type.toLowerCase();
  return resolvePdfMimeType(file.name, file.type) !== undefined ||
    mimeType.startsWith("video/") ||
    SUPPORTED_VIDEO_MIME_TYPES.includes(mimeType) ||
    VIDEO_FILE_EXTENSION_RE.test(file.name) ||
    mimeType.startsWith("audio/") ||
    resolveAudioMimeType(file.name, file.type) !== undefined
    ? true
    : ((mimeType = resolveOfficeMimeType(file.name, file.type)) &&
          LEGACY_OFFICE_MIME_TYPES.has(mimeType)) ||
        (/\.gz$/i.test(file.name) && !/\.tar\.gz$/i.test(file.name))
      ? true
      : BINARY_FILE_EXTENSION_RE.test(file.name);
}
export function resolveTextMimeType(name, type) {
  type = type.split(";")[0].trim().toLowerCase();
  if (type === "application/xml") return "text/xml";
  if (SUPPORTED_TEXT_MIME_TYPES.includes(type)) return type;
  type = name.lastIndexOf(".");
  if (!(type <= 0)) return textMimeTypesByExtension[name.slice(type + 1).toLowerCase()];
}
export function isTextFileType(mimeType, name = "") {
  return resolveTextMimeType(name, mimeType) !== undefined;
}
export function resolveAudioMimeType(name, type) {
  name = name.slice(name.lastIndexOf(".") + 1).toLowerCase();
  if (name !== "webm" && name !== "mp4") {
    type = type.split(";")[0].trim().toLowerCase();
    return SUPPORTED_AUDIO_MIME_TYPES.includes(type) ? type : audioMimeTypesByExtension[name];
  }
}
export function isAudioFileType(type, name = "") {
  return resolveAudioMimeType(name, type) !== undefined;
}
export function resolveOfficeMimeType(name, type) {
  type = type.split(";")[0].trim().toLowerCase();
  if (OFFICE_MIME_TYPES.includes(type)) return type;
  name = name.slice(name.lastIndexOf(".") + 1).toLowerCase();
  return officeMimeTypesByExtension[name];
}
function isOfficeFileType(mimeType, name = "") {
  return resolveOfficeMimeType(name, mimeType) !== undefined;
}
export function resolveZipMimeType(name, mimeType) {
  mimeType = mimeType.split(";")[0].trim().toLowerCase();
  name = name.toLowerCase().endsWith(".zip");
  return ZIP_MIME_TYPES.includes(mimeType) || name ? "application/zip" : undefined;
}
function isZipFileType(mimeType, name = "") {
  return resolveZipMimeType(name, mimeType) !== undefined;
}
export function sanitizeAttachmentFilename(name, mimeType = "") {
  name = name.replaceAll("\\", "/").split("/").pop() ?? "";
  name = Array.from(name.trim(), (ch) =>
    /\p{Cc}/u.test(ch) ? "" : /[\s%]/u.test(ch) ? "_" : ch
  ).join("");
  if (name === "" || name === "." || name === "..") {
    mimeType = inferFileExtension("", mimeType);
    return mimeType === "file" ? "file" : `file.${mimeType}`;
  }
  mimeType = Array.from(name);
  if (mimeType.length <= 255) return name;
  var dotIndex = name.lastIndexOf(".");
  name = dotIndex > 0 ? Array.from(name.slice(dotIndex)) : [];
  return name.length >= 255
    ? mimeType.slice(0, 255).join("")
    : [
        ...mimeType.slice(0, mimeType.length - name.length).slice(0, 255 - name.length),
        ...name,
      ].join("");
}
export function isBinaryOrArchiveMime(mimeType, name = "") {
  return (
    isOfficeFileType(mimeType, name) ||
    isZipFileType(mimeType, name) ||
    mimeType.split(";")[0].trim().toLowerCase() === "application/octet-stream"
  );
}
export function uint8ArrayToBase64(bytes) {
  var binary = "",
    byteLength = bytes.byteLength;
  for (let d = 0; d < byteLength; d++) binary += String.fromCharCode(bytes[d]);
  return window.btoa(binary);
}
export async function createVideoThumbnailDataUrl(videoBytes, mimeType) {
  let firstFramePng = await extractVideoFirstFramePng(videoBytes, mimeType),
    thumbnailPng = await overlayPlayIconOnPng(firstFramePng);
  return `data:image/png;base64,${uint8ArrayToBase64(thumbnailPng)}`;
}
function getMediaCategory(mimeType) {
  return mimeType.startsWith("image/")
    ? "image"
    : mimeType.startsWith("video/")
      ? "video"
      : mimeType.startsWith("audio/")
        ? "audio"
        : mimeType === "application/pdf"
          ? "pdf"
          : mimeType === "text/csv"
            ? "csv"
            : mimeType === "application/json"
              ? "json"
              : mimeType === "text/markdown"
                ? "md"
                : OFFICE_MIME_TYPES.includes(mimeType)
                  ? "document"
                  : mimeType === "application/zip"
                    ? "archive"
                    : isTextFileType(mimeType)
                      ? "text"
                      : "unknown";
}
export function getMediaBadgeColor(category, extension) {
  switch (category) {
    case "pdf":
      return "bg-red-500";
    case "csv":
      return "bg-emerald-600";
    case "json":
      return "bg-yellow-500";
    case "md":
      return "bg-blue-500";
    case "audio":
      return "bg-purple-500";
    case "document":
      switch (extension?.toLowerCase()) {
        case "xls":
        case "xlsx":
          return "bg-green-600";
        case "ppt":
        case "pptx":
          return "bg-orange-500";
        default:
          return "bg-blue-600";
      }
  }
}
export function getMediaThumbnailDataUrl(mediaItem) {
  var mediaCategory = getMediaCategory(mediaItem.mimeType);
  return mediaCategory === "video" && mediaItem.thumbnail.length > 0
    ? `data:image/png;base64,${uint8ArrayToBase64(mediaItem.thumbnail)}`
    : mediaCategory === "image"
      ? mediaItem.thumbnail.length > 0
        ? `data:image/png;base64,${uint8ArrayToBase64(mediaItem.thumbnail)}`
        : getInlineMediaDataUrl(mediaItem)
      : "";
}
function inferFileExtension(filename = "", mimeType = "") {
  var dotIndex = filename.lastIndexOf(".");
  return dotIndex > 0
    ? filename.slice(dotIndex + 1)
    : mimeType === "application/pdf"
      ? "pdf"
      : mimeType === "text/csv"
        ? "csv"
        : mimeType === "application/json"
          ? "json"
          : mimeType === "text/markdown"
            ? "md"
            : mimeType === "text/html"
              ? "html"
              : mimeType === "text/css"
                ? "css"
                : mimeType === "text/javascript"
                  ? "js"
                  : mimeType === "text/x-typescript"
                    ? "ts"
                    : mimeType === "text/x-python"
                      ? "py"
                      : mimeType === "text/xml" || mimeType === "application/xml"
                        ? "xml"
                        : mimeType.startsWith("text/")
                          ? "txt"
                          : mimeType === "audio/wav" ||
                              mimeType === "audio/wave" ||
                              mimeType === "audio/x-wav" ||
                              mimeType === "audio/vnd.wave"
                            ? "wav"
                            : mimeType === "audio/mp3" || mimeType === "audio/mpeg"
                              ? "mp3"
                              : mimeType === "audio/m4a" || mimeType === "audio/mp4"
                                ? "m4a"
                                : mimeType === "audio/aac"
                                  ? "aac"
                                  : mimeType === "audio/ogg"
                                    ? "ogg"
                                    : mimeType === "audio/flac"
                                      ? "flac"
                                      : mimeType === "audio/opus"
                                        ? "opus"
                                        : mimeType === "audio/webm" ||
                                            mimeType.startsWith("audio/webm;")
                                          ? "weba"
                                          : mimeType.startsWith("audio/")
                                            ? "audio"
                                            : (filename = Object.keys(
                                                  officeMimeTypesByExtension
                                                ).find(
                                                  (item) =>
                                                    officeMimeTypesByExtension[item] === mimeType
                                                ))
                                              ? filename
                                              : mimeType === "application/zip"
                                                ? "zip"
                                                : "file";
}
export function getMediaDisplayInfo(description = "", mimeType = "") {
  var category = getMediaCategory(mimeType);
  mimeType = inferFileExtension(description, mimeType);
  var displayName = description.lastIndexOf(".");
  displayName =
    displayName > 0 ? description.slice(0, displayName) : description || mimeType.toUpperCase();
  return {
    fileName: description || displayName,
    displayName: displayName,
    extension: mimeType,
    category: category,
  };
}
export function getInlineMediaDataUrl(mediaItem) {
  if (mediaItem.payload.case !== "inlineData" || !mediaItem.payload.value?.length) return "";
  var base64 = uint8ArrayToBase64(mediaItem.payload.value);
  return `data:${mediaItem.mimeType};base64,${base64}`;
}
export function resolveMediaSrc(mediaItem, resolveUrl, fallback = "") {
  return (
    getInlineMediaDataUrl(mediaItem) ||
    (mediaItem.uri ? resolveUrl?.(mediaItem.uri) : undefined) ||
    fallback
  );
}
export function modelSupportsAudio(currentModelConfig) {
  if (!currentModelConfig?.supportedMimeTypes) return false;
  for (let mimeType of SUPPORTED_AUDIO_MIME_TYPES)
    if (currentModelConfig.supportedMimeTypes.get(mimeType)) return true;
  return false;
}
export function groupMediaByCategory(media) {
  var images = [],
    videos = [],
    audio = [],
    pdfs = [],
    texts = [],
    csvs = [],
    jsons = [],
    mds = [],
    files = [];
  for (let item of media) {
    media = getMediaCategory(item.mimeType);
    if (media === "image") images.push(item);
    else if (media === "video") videos.push(item);
    else if (media === "audio") audio.push(item);
    else if (media === "pdf") pdfs.push(item);
    else if (media === "text") texts.push(item);
    else if (media === "csv") csvs.push(item);
    else if (media === "json") jsons.push(item);
    else if (media === "md") mds.push(item);
    else if (isBinaryOrArchiveMime(item.mimeType)) files.push(item);
  }
  return {
    images: images,
    videos: videos,
    audio: audio,
    pdfs: pdfs,
    texts: texts,
    csvs: csvs,
    jsons: jsons,
    mds: mds,
    files: files,
  };
}
export function validateMediaAttachments(attachments, hasShortVideo) {
  if (attachments.length !== 0) {
    if (
      attachments.reduce(
        (acc, item) =>
          acc +
          Math.max(
            item.payload?.case === "inlineData" ? item.payload.value?.length || 0 : 0,
            mediaFileMap.get(item)?.size ?? 0
          ),
        0
      ) > 20971520
    )
      return `Total media size exceeds ${(20).toFixed(0)}MB limit`;
    if (hasShortVideo) return "Videos must be at least 1 second long";
  }
}
export function isLocalOnlyUrl(url, includeLoopback = false) {
  if (!url || url.startsWith("data:") || url.startsWith("blob:")) return false;
  try {
    let parsedUrl = new URL(url, window.location.href);
    if (parsedUrl.protocol === "file:") return true;
    if (parsedUrl.pathname.includes("/static/artifacts")) return includeLoopback;
    let isUrlLoopback = LOOPBACK_HOSTNAMES.has(parsedUrl.hostname.toLowerCase()),
      isWindowLoopback = LOOPBACK_HOSTNAMES.has(window.location.hostname.toLowerCase());
    return includeLoopback && isUrlLoopback && !isWindowLoopback;
  } catch {
    return false;
  }
}
export function isRemoteArtifactUri(uri) {
  return !!uri?.startsWith("remote-artifact://");
}
export function getFilePath(file) {
  return window.electronNative?.getPathForFile?.(file) || file.path || undefined;
}
export function isAgyFaviconUrl(url) {
  return typeof url === "string" && AGY_FAVICON_URL_REGEX.test(url);
}
export function isValidFaviconSrc(src) {
  return (typeof src === "string" && src.startsWith("data:image/")) || isAgyFaviconUrl(src);
}
export function isHttpUrl(url) {
  return !(!url || !/^https?:\/\//i.test(url));
}
function isSpaRouteHash(hash) {
  return (
    hash.startsWith("#/") ||
    hash.startsWith("#!") ||
    /^#%2[fF]/.test(hash) ||
    hash.startsWith("#%21")
  );
}
export function stripNonRouteHash(url) {
  if (!url) return "";
  try {
    var b = new URL(url);
    if (b.hash && !isSpaRouteHash(b.hash)) {
      b.hash = "";
    }
    return b.toString();
  } catch {
    b = url.indexOf("#");
    if (b === -1) return url;
    let hash = url.slice(b);
    return isSpaRouteHash(hash) ? url : url.slice(0, b);
  }
}
export function getWebpageCacheKey(url) {
  if (url && isHttpUrl(url))
    try {
      let normalizedUrl = stripNonRouteHash(url),
        parsedUrl = new URL(normalizedUrl);
      return parsedUrl.host
        ? {
            key: parseUri(normalizedUrl).toString(),
            host: parsedUrl.host,
          }
        : undefined;
    } catch {}
}
export function subscribeWebpageMetadata(listener) {
  webpageMetadataListeners.add(listener);
  return () => {
    webpageMetadataListeners.delete(listener);
  };
}
export function cacheCommentTabId(commentId, artifactSourceUri, tabId) {
  if (tabId) {
    if (commentId) {
      if (!map9.has(commentId) && map9.size >= 200) {
        let value = map9.keys().next().value;
        if (value !== undefined) {
          map9.delete(value);
        }
      }
      map9.set(commentId, tabId);
    }
    if ((commentId = getWebpageCacheKey(artifactSourceUri))) {
      if (!webpageUrlToTabIdMap.has(commentId.key) && webpageUrlToTabIdMap.size >= 200) {
        artifactSourceUri = webpageUrlToTabIdMap.keys().next().value;
        if (artifactSourceUri !== undefined) webpageUrlToTabIdMap.delete(artifactSourceUri);
      }
      webpageUrlToTabIdMap.set(commentId.key, tabId);
    }
  }
}
export function formatElementSelectionText(locator, text) {
  locator = locator.trim();
  text = (text ?? "").trim();
  return locator ? (text ? `[Element: ${locator}] ${text}` : `[Element: ${locator}]`) : text;
}
export function parseElementSelectionContent(content) {
  if (!content || !content.startsWith("[Element: ")) return null;
  var b = 1,
    quoteChar = null;
  for (let d = 10; d < content.length; d += 1) {
    let ch = content[d];
    if (ch === "\\") d += 1;
    else if (quoteChar !== null) {
      if (ch === quoteChar) quoteChar = null;
    } else if (ch === '"' || ch === "'") quoteChar = ch;
    else if (ch === "[") b += 1;
    else if (ch === "]" && (--b, b === 0)) {
      b = content.slice(d + 1);
      if (b.length > 0 && !/^\s/.test(b)) break;
      content = content.slice(10, d).trim();
      if (!content) break;
      return {
        locator: content,
        text: b.trim(),
      };
    }
  }
  return null;
}
export function extractSelectionAnchorText(content) {
  var elementSelectionContent = parseElementSelectionContent(content);
  return elementSelectionContent
    ? elementSelectionContent.text || elementSelectionContent.locator || undefined
    : content?.trim() || undefined;
}
export function buildWebpageCommentSelections(artifactSelection, locator, croppedMedia) {
  if ((locator = locator?.trim()))
    if (artifactSelection.selection.case === "textSelection") {
      let value = artifactSelection.selection.value;
      artifactSelection =
        parseElementSelectionContent(value.content)?.locator === locator
          ? artifactSelection
          : create(codeiumCommonPb.ArtifactSelectionSchema, {
              selection: {
                case: "textSelection",
                value: create(codeiumCommonPb.TextSelectionSchema, {
                  startLine: value.startLine,
                  endLine: value.endLine,
                  content: formatElementSelectionText(locator, value.content),
                  beforeText: value.beforeText,
                  afterText: value.afterText,
                }),
              },
            });
    } else
      artifactSelection =
        artifactSelection.selection.case === undefined
          ? create(codeiumCommonPb.ArtifactSelectionSchema, {
              selection: {
                case: "textSelection",
                value: create(codeiumCommonPb.TextSelectionSchema, {
                  content: formatElementSelectionText(locator),
                }),
              },
            })
          : artifactSelection;
  if (artifactSelection.selection.case === "imageSelection") return [artifactSelection];
  croppedMedia = parseImageDataUrl(croppedMedia);
  if (!croppedMedia) return [artifactSelection];
  croppedMedia = create(codeiumCommonPb.MediaSchema, {
    mimeType: croppedMedia.mimeType,
    payload: {
      case: "inlineData",
      value: dataUrlToUint8Array(croppedMedia.dataUrl),
    },
  });
  return [
    artifactSelection,
    create(codeiumCommonPb.ArtifactSelectionSchema, {
      selection: {
        case: "imageSelection",
        value: create(codeiumCommonPb.ArtifactImageSelectionSchema, {
          croppedMedia: croppedMedia,
        }),
      },
    }),
  ];
}
export function extractCroppedImageDataUrl(croppedImageDataUrl) {
  if (croppedImageDataUrl && croppedImageDataUrl[0]?.selection.case === "textSelection")
    for (let c = 1; c < croppedImageDataUrl.length; c += 1) {
      var b = croppedImageDataUrl[c].selection;
      if (
        b.case === "imageSelection" &&
        b.value.croppedMedia &&
        ((b = getInlineMediaDataUrl(b.value.croppedMedia)), isImageDataUrl(b))
      )
        return b;
    }
}
export function getSelectionLineRange(selection) {
  var { startLine: startLine, endLine: endLine } = selection ?? {};
  return startLine === undefined || (startLine === 0 && endLine === 0)
    ? {
        endLine: endLine || undefined,
      }
    : {
        startLine: startLine + 1,
        endLine: endLine || undefined,
      };
}
export function groupUserComments(artifactComments, fileDiffComments, fileComments) {
  var groupedComments = [],
    map = new Map();
  artifactComments?.forEach((item) => {
    var artifactUri = item.artifactUri,
      isWebpage = isHttpUrl(artifactUri),
      group = map.get(artifactUri) ?? {
        comments: [],
      };
    if (isWebpage && !group.pageTitle && item.pageTitle) {
      group.pageTitle = item.pageTitle;
    }
    var croppedImageDataUrl =
        item.scope.case === "selections" ? item.scope.value.selections : undefined,
      textSelection = croppedImageDataUrl?.[0];
    textSelection =
      textSelection?.selection.case === "textSelection" ? textSelection.selection.value : undefined;
    var anchorText = isWebpage ? extractSelectionAnchorText(textSelection?.content) : undefined;
    croppedImageDataUrl = isWebpage ? extractCroppedImageDataUrl(croppedImageDataUrl) : undefined;
    group.comments.push(
      isWebpage
        ? {
            text: item.comment,
            anchorText: anchorText,
            ...(croppedImageDataUrl
              ? {
                  croppedImageDataUrl: croppedImageDataUrl,
                }
              : {}),
          }
        : {
            text: item.comment,
            ...getSelectionLineRange(textSelection),
          }
    );
    map.set(artifactUri, group);
  });
  map.forEach(({ comments: comments, pageTitle: pageTitle }, uri) => {
    var isWebpage = isHttpUrl(uri);
    comments = {
      uri: uri,
      comments: comments,
      kind: isWebpage ? "webpage" : "artifact",
    };
    if (isWebpage && pageTitle) {
      comments.pageTitle = pageTitle;
    }
    groupedComments.push(comments);
  });
  fileDiffComments?.forEach((item) => {
    var comments = item.diffCommentInfos.map((diffCommentInfo) => ({
      text: diffCommentInfo.comment,
      ...getSelectionLineRange(
        diffCommentInfo.modifiedSelection ?? diffCommentInfo.originalSelection
      ),
    }));
    groupedComments.push({
      uri: item.fileUri,
      comments: comments,
      kind: "file-diff",
    });
  });
  fileComments?.forEach((item) => {
    var comments = item.fileCommentInfos.map((fileCommentInfo) => ({
      text: fileCommentInfo.comment,
      ...getSelectionLineRange(fileCommentInfo.selection),
    }));
    groupedComments.push({
      uri: item.fileUri,
      comments: comments,
      kind: "file",
    });
  });
  return groupedComments;
}
function getUriBasename2(absoluteUri) {
  return absoluteUri ? getUriBasename(absoluteUri) : "";
}
function formatScopeItemPlainText(value) {
  value = value.scopeItem;
  if (!value) return "";
  switch (value.case) {
    case "file":
      return `@${getUriBasename2(value.value.absoluteUri) || "file"}`;
    case "directory":
      return `@${getUriBasename2(value.value.absoluteUri) || "directory"}`;
    case "fileLineRange":
      return `@${getUriBasename2(value.value.absoluteUri) || "file"}#${formatLineRangeFragment(value.value.startLine, value.value.endLine)}`;
    case "codeContext":
      value = value.value;
      var b = getUriBasename2(value.absoluteUri) || "file";
      return `@${value.nodeName || b}`;
    case "textBlock":
      return value.value.identifier.case === "label"
        ? `@${value.value.identifier.value}`
        : (value = value.value.identifier.value)
          ? `@${getUriBasename2(value.absoluteUri) || "file"}#${formatLineRangeFragment(value.startLine, value.endLine)}`
          : "";
    case "conversation":
      return `@${value.value.title || "conversation"}`;
    case "rule":
      return `@${value.value.ruleName || "rule"}`;
    case "recipe":
      return `@${value.value.title || getUriBasename2(value.value.uri) || "workflow"}`;
    case "knowledge":
    case "slack":
    case "github":
    case "jira":
      return `@${value.value.displayName || "context"}`;
    case "googleDrive":
      return `@${value.value.displayName || "Google Drive"}`;
    case "plugin":
      return `@${value.value.displayName || value.value.name || "plugin"}`;
    case "terminal":
      return `@terminal:${value.value.name || "terminal"}`;
    case "browserPage":
      value = value.value.title || value.value.url || "web-page";
      return `@web-page: ${value.length > 80 ? value.slice(0, 79) + "..." : value}`;
    case "browserCodeBlock":
      return "@web-context:code-block";
    case "browserText":
      return "@browser:text";
    case "userActivity":
      return `@${value.value.branch || "current"}`;
    case "repository":
      return `@${getUriBasename2(value.value.repoInfo?.repoName) || "repo"}`;
    case "repositoryPath":
      return `@${value.value.relativePath || "path"}`;
    case "mcpResource":
      return `@${value.value.serverName}/${value.value.name}`;
    case "mcpPrompt":
      return `mcp:${value.value.serverName}:${value.value.name}`;
    case "domElement":
      b = ["dom-element", value.value.tagName];
      if (value.value.id) b.push(value.value.id);
      if (value.value.reactComponentName) b.push(value.value.reactComponentName);
      return `@${b.join(":")}`;
    case "consoleLog":
      return "@web-context:console-logs";
    case "cciWithSubrange":
      return `@${value.value.cci?.nodeName || "code"}`;
    case "slashCommand":
      b = value.value.info?.name ?? "unknown";
      return value.value.info?.type === codeiumCommonPb.SlashCommandType.SKILL ? `@${b}` : `/${b}`;
    case "dynamicContext":
      let { uri = "", itemLabel = "" } = value.value;
      return `@[${itemLabel}](${uri})`;
    case "link":
      value = value.value;
      b = value.title;
      let url = value.url;
      return value.displayLabel || b || url || "link";
    case undefined:
      return "";
    default:
      return "";
  }
}
export function chunksToPlainText(items) {
  if (!items) return "";
  var parts = [];
  for (let chunk of items) {
    if (chunk.chunk.case === "text") parts.push(chunk.chunk.value);
    else if (chunk.chunk.case === "item" && (items = formatScopeItemPlainText(chunk.chunk.value)))
      parts.push(items);
  }
  return parts.join("");
}
function getRomanNumeralDigitValue(digit) {
  switch (digit) {
    case "i":
      return 1;
    case "v":
      return 5;
    case "x":
      return 10;
    case "l":
      return 50;
    case "c":
      return 100;
    case "d":
      return 500;
    case "m":
      return 1e3;
    default:
      return 0;
  }
}
export function formatLowerAlphaNumeral(value) {
  for (
    var result = value <= 0 ? String(value) : "";
    value > 0;
    value = Math.floor((value - 1) / 26)
  )
    result = String.fromCharCode(97 + ((value - 1) % 26)) + result;
  return result;
}
export function toLowerRomanNumeral(value) {
  if (value < 1 || value > 3999) return String(value);
  var result = "";
  for (let c = 0, remaining = value; c < ROMAN_NUMERAL_VALUES.length; c++)
    for (; remaining >= ROMAN_NUMERAL_VALUES[c]; remaining -= ROMAN_NUMERAL_VALUES[c])
      result += ROMAN_NUMERAL_SYMBOLS[c];
  return result;
}
function appendMergedScopeItem(chunks, chunk) {
  if (chunk.chunk.case === "text") {
    if (!chunk.chunk.value) return;
    let lastChunk = chunks.at(-1);
    if (lastChunk?.chunk.case === "text") {
      chunks[chunks.length - 1] = createTextScopeItem(lastChunk.chunk.value + chunk.chunk.value);
      return;
    }
  }
  chunks.push(chunk);
}
export function splitChunksIntoLines(chunks) {
  var lines = [[]];
  for (let chunk of chunks)
    if (chunk.chunk.case === "item") lines[lines.length - 1].push(chunk);
    else if (chunk.chunk.case === "text") {
      if (!chunk.chunk.value.includes("\n")) {
        appendMergedScopeItem(lines[lines.length - 1], chunk);
        continue;
      }
      chunks = chunk.chunk.value.split("\n");
      for (let d = 0; d < chunks.length; d++) {
        if (d > 0) lines.push([]);
        if (chunks[d])
          appendMergedScopeItem(lines[lines.length - 1], createTextScopeItem(chunks[d]));
      }
    } else throw Error(`Unknown chunk case: ${chunk.chunk.case}`);
  return lines;
}
function parseOutlineListItem(inlines) {
  var depth = inlines[0];
  if (depth?.chunk.case !== "text") return null;
  depth = OUTLINE_LIST_ITEM_RE.exec(depth.chunk.value);
  if (!depth) return null;
  var [, indent, marker, text] = depth;
  depth = inlines.length > 1;
  if ((text === undefined && depth) || indent.length % 3 !== 0) return null;
  depth = indent.length / 3;
  if (depth > 8) return null;
  var value = 1;
  if (marker === "-") var listType = "bullet";
  else {
    listType = marker.slice(0, -1);
    value = depth % 3;
    if (value === 0) {
      if (!/^[1-9]\d*$/.test(listType)) return null;
      value = Number(listType);
      if (!Number.isSafeInteger(value) || value < 1) return null;
    } else if (value === 1) {
      a: if (/^[a-z]+$/.test(listType)) {
        value = 0;
        for (var k = 0; k < listType.length; k++) {
          value = value * 26 + (listType.charCodeAt(k) - 96);
          if (value > 1e4) {
            listType = null;
            break a;
          }
        }
        listType = value;
      } else listType = null;
      if (listType === null) return null;
      value = listType;
    } else {
      if (/^[ivxlcdm]+$/.test(listType)) {
        value = 0;
        for (k = 0; k < listType.length; k++) {
          let romanNumeralDigitValue = getRomanNumeralDigitValue(listType[k]);
          value +=
            romanNumeralDigitValue <
            (k + 1 < listType.length ? getRomanNumeralDigitValue(listType[k + 1]) : 0)
              ? -romanNumeralDigitValue
              : romanNumeralDigitValue;
        }
        listType =
          value < 1 || value > 3999 ? null : toLowerRomanNumeral(value) === listType ? value : null;
      } else listType = null;
      if (listType === null) return null;
      value = listType;
    }
    listType = "number";
  }
  inlines =
    text && text.length > 0 ? [createTextScopeItem(text), ...inlines.slice(1)] : inlines.slice(1);
  return {
    depth: depth,
    listType: listType,
    value: value,
    contIndent: indent.length + marker.length + 1,
    inlines: inlines,
  };
}
export function parseChunksToBlocks(chunks) {
  var b = splitChunksIntoLines(chunks);
  chunks = [];
  var listStack = [];
  for (let items of b) {
    b = parseOutlineListItem(items);
    if (!b) {
      b = listStack.at(-1);
      if (b?.currentItem) {
        a: {
          var d = items;
          var depth = b.contIndent;
          if (depth <= 0) {
            d = null;
            break a;
          }
          var list = d[0];
          if (list?.chunk.case !== "text" || !list.chunk.value.startsWith(" ".repeat(depth))) {
            d = null;
            break a;
          }
          d = (depth = list.chunk.value.slice(depth))
            ? [createTextScopeItem(depth), ...d.slice(1)]
            : d.slice(1);
        }
        if (d !== null) {
          b.currentItem.lines.push(d);
          continue;
        }
      }
      listStack.length = 0;
      chunks.push({
        type: "paragraph",
        items: items,
      });
      continue;
    }
    for (; listStack.length > 0 && listStack[listStack.length - 1].depth > b.depth;)
      listStack.pop();
    if (
      (d = listStack.at(-1)) &&
      d.depth === b.depth &&
      (d.list.listType !== b.listType || (d.list.listType === "number" && b.value !== d.nextValue))
    ) {
      if (b.depth === 0 && d.list.listType === "number" && b.listType === "number") {
        listStack.length = 0;
        chunks.push({
          type: "paragraph",
          items: items,
        });
        continue;
      }
      listStack.pop();
    }
    d = listStack.at(-1);
    for (depth = d ? d.depth + 1 : 0; depth <= b.depth; depth++) {
      list = {
        type: "list",
        listType: b.listType,
        start: depth === b.depth && b.listType === "number" ? b.value : 1,
        entries: [],
      };
      if (d) d.list.entries.push(list);
      else chunks.push(list);
      d = {
        depth: depth,
        list: list,
        currentItem: null,
        contIndent: -1,
        nextValue: 1,
      };
      listStack.push(d);
    }
    depth = {
      type: "item",
      value: b.value,
      lines: [b.inlines],
    };
    d.list.entries.push(depth);
    d.currentItem = depth;
    d.contIndent = b.contIndent;
    d.nextValue = b.value + 1;
  }
  return chunks;
}
export function countMediaByType(media) {
  return media
    ? media.reduce(
        (acc, item) => {
          if (item.mimeType.startsWith("image")) {
            acc.numImages += 1;
          } else {
            if (item.mimeType.startsWith("audio")) {
              acc.numAudio += 1;
            } else {
              if (item.mimeType.startsWith("video")) {
                acc.numVideos += 1;
              }
            }
          }
          return acc;
        },
        {
          numImages: 0,
          numAudio: 0,
          numVideos: 0,
        }
      )
    : {
        numImages: 0,
        numAudio: 0,
        numVideos: 0,
      };
}
function formatFileCommentsSummary(commentGroups) {
  if (commentGroups.length === 0) return "";
  commentGroups = commentGroups.map((item) => {
    var uriBasename2 = getUriBasename2(item.uri) || "file";
    item = item.comments.length;
    return `${item} comment${item > 1 ? "s" : ""} in ${uriBasename2}`;
  });
  return commentGroups.length === 0
    ? ""
    : commentGroups.length === 1
      ? commentGroups[0]
      : commentGroups.length === 2
        ? `${commentGroups[0]} and ${commentGroups[1]}`
        : `${commentGroups.slice(0, -1).join(", ")}, and ${commentGroups[commentGroups.length - 1]}`;
}
export function formatUserInputPreview(userInput) {
  if (!userInput) return "";
  var text = "";
  if (userInput.items && userInput.items.length > 0) {
    text = chunksToPlainText(userInput.items).trim();
  } else {
    if (userInput.userResponse) {
      text = userInput.userResponse.trim();
    }
  }
  var c = countMediaByType(userInput.media),
    mediaParts = [];
  if (c.numImages > 0) {
    mediaParts.push(c.numImages === 1 ? "1 image attachment" : `${c.numImages} image attachments`);
  }
  if (c.numVideos > 0) {
    mediaParts.push(c.numVideos === 1 ? "1 video attachment" : `${c.numVideos} video attachments`);
  }
  if (c.numAudio > 0) {
    mediaParts.push(c.numAudio === 1 ? "1 audio attachment" : `${c.numAudio} audio attachments`);
  }
  c =
    mediaParts.length === 0
      ? ""
      : mediaParts.length === 1
        ? mediaParts[0]
        : mediaParts.length === 2
          ? `${mediaParts[0]} and ${mediaParts[1]}`
          : `${mediaParts[0]}, ${mediaParts[1]}, and ${mediaParts[2]}`;
  if (text) return c ? `${text} (${c})` : text;
  if (c) return c.charAt(0).toUpperCase() + c.slice(1);
  userInput = groupUserComments(
    userInput.artifactComments,
    userInput.fileDiffComments,
    userInput.fileComments
  );
  return (userInput = formatFileCommentsSummary(userInput)) ? userInput : "";
}
function endBatch() {
  if (batchDepth > 1) batchDepth--;
  else {
    for (var firstError, hasError = false; _nextBatchedEffect !== undefined;) {
      let batchedEffect = _nextBatchedEffect;
      _nextBatchedEffect = undefined;
      for (batchIteration++; batchedEffect !== undefined;) {
        let _nextBatchedEffect = batchedEffect._nextBatchedEffect;
        batchedEffect._nextBatchedEffect = undefined;
        batchedEffect._flags &= -3;
        var c;
        if ((c = !(batchedEffect._flags & 8)))
          a: {
            c = batchedEffect;
            for (c = c._sources; c !== undefined; c = c._nextSource)
              if (
                c._source._version !== c._version ||
                !c._source._refresh() ||
                c._source._version !== c._version
              ) {
                c = true;
                break a;
              }
            c = false;
          }
        if (c)
          try {
            batchedEffect._callback();
          } catch (error) {
            if (!hasError) {
              firstError = error;
              hasError = true;
            }
          }
        batchedEffect = _nextBatchedEffect;
      }
    }
    batchIteration = 0;
    batchDepth--;
    if (hasError) throw firstError;
  }
}
function untracked(fn) {
  var prevTarget = _target;
  _target = undefined;
  try {
    fn();
  } finally {
    _target = prevTarget;
  }
}
export function signal(value, options) {
  return new Signal(value, options);
}
function cleanupEffect(effect) {
  var _cleanup = effect._cleanup;
  effect._cleanup = undefined;
  if (typeof _cleanup === "function") {
    batchDepth++;
    let prevTarget = _target;
    _target = undefined;
    try {
      _cleanup();
    } catch (error) {
      effect._flags &= -2;
      effect._flags |= 8;
      disposeEffect(effect);
      throw error;
    } finally {
      _target = prevTarget;
      endBatch();
    }
  }
}
function disposeEffect(effect) {
  for (let node = effect._sources; node !== undefined; node = node._nextSource)
    node._source._unsubscribe(node);
  effect.JSC$7537__fn = undefined;
  effect._sources = undefined;
  cleanupEffect(effect);
}
function endEffect(prevTarget) {
  if (_target !== this) throw Error("Out-of-order effect");
  for (var node = this._sources, _sources = undefined; node !== undefined;) {
    let _prevSource = node._prevSource;
    if (node._version === -1) {
      node._source._unsubscribe(node);
      if (_prevSource !== undefined) {
        _prevSource._nextSource = node._nextSource;
      }
      if (node._nextSource !== undefined) {
        node._nextSource._prevSource = _prevSource;
      }
    } else {
      _sources = node;
    }
    node._source._node = node._rollbackNode;
    if (node._rollbackNode !== undefined) {
      node._rollbackNode = undefined;
    }
    node = _prevSource;
  }
  this._sources = _sources;
  _target = prevTarget;
  this._flags &= -2;
  if (this._flags & 8) {
    disposeEffect(this);
  }
  endBatch();
}
export function effect(fn, options) {
  fn = new Effect(fn, options);
  try {
    fn._callback();
  } catch (error) {
    fn._dispose();
    throw error;
  }
  fn = fn._dispose.bind(fn);
  return (fn[Symbol.dispose] = fn);
}
function namedSignals(defaults) {
  var overrides = {},
    signals = {};
  for (let key in defaults) {
    let override = overrides[key];
    signals[key] = signal(override === undefined ? defaults[key] : override);
  }
  return signals;
}
function resolveConfigNodes(config) {
  return (typeof config.nodes === "function" ? config.nodes() : config.nodes) || [];
}
function getExtensionDependency(record) {
  if (!record._dependency) {
    let state = record.state;
    invariant(
      state.id >= 5,
      "Extension %s used as a dependency before build",
      record.extension.name
    );
    record._dependency = {
      config: state.config,
      init: state.initResult,
      output: state.output,
    };
  }
  return record._dependency;
}
export function lexicalBuilderFromEditor(editor) {
  if ((editor = editor[LEXICAL_BUILDER_SYMBOL])) {
    invariant(
      editor.PACKAGE_VERSION === '"<unknown>+source"',
      "LexicalBuilder.fromEditor: The given editor was created with LexicalBuilder %s but this version is %s. A project should have exactly one copy of LexicalBuilder",
      editor.PACKAGE_VERSION,
      '"<unknown>+source"'
    );
    invariant(
      false,
      "LexicalBuilder.fromEditor: There are multiple copies of the same version of LexicalBuilder in your project, and this editor was created with another one. Your project, or one of its dependencies, has its package.json and/or bundler configured incorrectly."
    );
  }
  return editor;
}
function getExtensionDependencyFromEditor(extension) {
  var b = getActiveEditor();
  b = lexicalBuilderFromEditor(b);
  invariant(
    b !== undefined,
    "LexicalBuilder.fromEditor: The given editor was not created with LexicalBuilder"
  );
  if ((b = b.extensionNameMap.get(extension.name))) {
    invariant(
      b.extension === extension,
      "LexicalBuilder: A registered extension with name %s exists but does not match the given extension",
      extension.name
    );
  } else {
    b = undefined;
  }
  invariant(
    b !== undefined,
    "getExtensionDependencyFromEditor: Extension %s was not built when creating this editor",
    extension.name
  );
  return getExtensionDependency(b);
}
export function getExtensionDependencyByName(editor, extensionName) {
  if ((editor = lexicalBuilderFromEditor(editor)))
    return (extensionName = editor.extensionNameMap.get(extensionName))
      ? getExtensionDependency(extensionName)
      : undefined;
}
function rotateRight32(value, bits) {
  return (value >>> bits) | (value << (32 - bits));
}
function compressSha256Block(state, schedule, bytes, offset) {
  for (var f = 0; f < 16; f++) {
    var g = offset + f * 4;
    schedule[f] = (bytes[g] << 24) | (bytes[g + 1] << 16) | (bytes[g + 2] << 8) | bytes[g + 3];
  }
  for (bytes = 16; bytes < 64; bytes++) {
    offset = schedule[bytes - 15];
    f = schedule[bytes - 2];
    schedule[bytes] =
      (schedule[bytes - 16] +
        (rotateRight32(offset, 7) ^ rotateRight32(offset, 18) ^ (offset >>> 3)) +
        schedule[bytes - 7] +
        (rotateRight32(f, 17) ^ rotateRight32(f, 19) ^ (f >>> 10))) |
      0;
  }
  bytes = state[0];
  offset = state[1];
  f = state[2];
  g = state[3];
  var workE = state[4],
    workF = state[5],
    workG = state[6],
    workH = state[7];
  for (let n = 0; n < 64; n++) {
    let temp1 =
        (workH +
          (rotateRight32(workE, 6) ^ rotateRight32(workE, 11) ^ rotateRight32(workE, 25)) +
          ((workE & workF) ^ (~workE & workG)) +
          SHA256_ROUND_CONSTANTS[n] +
          schedule[n]) |
        0,
      temp2 =
        ((rotateRight32(bytes, 2) ^ rotateRight32(bytes, 13) ^ rotateRight32(bytes, 22)) +
          ((bytes & offset) ^ (bytes & f) ^ (offset & f))) |
        0;
    workH = workG;
    workG = workF;
    workF = workE;
    workE = (g + temp1) | 0;
    g = f;
    f = offset;
    offset = bytes;
    bytes = (temp1 + temp2) | 0;
  }
  state[0] = (state[0] + bytes) | 0;
  state[1] = (state[1] + offset) | 0;
  state[2] = (state[2] + f) | 0;
  state[3] = (state[3] + g) | 0;
  state[4] = (state[4] + workE) | 0;
  state[5] = (state[5] + workF) | 0;
  state[6] = (state[6] + workG) | 0;
  state[7] = (state[7] + workH) | 0;
}
function computeSha256Words(bytes) {
  var b = bytes.length,
    state = (sha256StateBuffer ||= new Int32Array(8));
  state[0] = 1779033703;
  state[1] = 3144134277;
  state[2] = 1013904242;
  state[3] = 2773480762;
  state[4] = 1359893119;
  state[5] = 2600822924;
  state[6] = 528734635;
  state[7] = 1541459225;
  var schedule = (sha256ScheduleBuffer ||= new Int32Array(64)),
    alignedLength = b - (b % 64);
  for (var g = 0; g < alignedLength; g += 64) compressSha256Block(state, schedule, bytes, g);
  g = sha256PaddingBuffer ||= new Uint8Array(128);
  var paddedLength = b - alignedLength < 56 ? 64 : 128;
  g.fill(0);
  g.set(bytes.subarray(alignedLength));
  g[b - alignedLength] = 128;
  bytes = Math.floor(b / 536870912);
  b = (b * 8) >>> 0;
  g[paddedLength - 8] = bytes >>> 24;
  g[paddedLength - 7] = bytes >>> 16;
  g[paddedLength - 6] = bytes >>> 8;
  g[paddedLength - 5] = bytes;
  g[paddedLength - 4] = b >>> 24;
  g[paddedLength - 3] = b >>> 16;
  g[paddedLength - 2] = b >>> 8;
  g[paddedLength - 1] = b;
  for (b = 0; b < paddedLength; b += 64) compressSha256Block(state, schedule, g, b);
  return state;
}
function computeDocumentContentHash() {
  var a = encodeUtf8(serializeEditorWithoutBlockIds());
  a = computeSha256Words(a);
  var uint8Array = new Uint8Array(32);
  for (let c = 0; c < 32; c++) uint8Array[c] = a[c >>> 2] >>> (24 - (c & 3) * 8);
  return uint8Array;
}
function encodeUtf8(text) {
  var uint8Array = new Uint8Array(text.length * 3),
    offset = 0;
  for (let d = 0; d < text.length; d++) {
    let codePoint = text.charCodeAt(d);
    if (codePoint < 128) uint8Array[offset++] = codePoint;
    else {
      if (codePoint >= 55296 && codePoint <= 57343) {
        let lowSurrogate = d + 1 < text.length ? text.charCodeAt(d + 1) : 0;
        if (codePoint <= 56319 && lowSurrogate >= 56320 && lowSurrogate <= 57343) {
          codePoint = 65536 + ((codePoint - 55296) << 10) + (lowSurrogate - 56320);
          d++;
        } else {
          codePoint = 65533;
        }
      }
      if (codePoint < 2048) {
        uint8Array[offset++] = 192 | (codePoint >> 6);
      } else {
        if (codePoint < 65536) {
          uint8Array[offset++] = 224 | (codePoint >> 12);
        } else {
          uint8Array[offset++] = 240 | (codePoint >> 18);
          uint8Array[offset++] = 128 | ((codePoint >> 12) & 63);
        }
        uint8Array[offset++] = 128 | ((codePoint >> 6) & 63);
      }
      uint8Array[offset++] = 128 | (codePoint & 63);
    }
  }
  return uint8Array.subarray(0, offset);
}
function canonicalizeJson(value) {
  if (value === null || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.map(canonicalizeJson);
  var result = {};
  for (let key of Object.keys(value).sort()) result[key] = canonicalizeJson(value[key]);
  return result;
}
function exportEditorJsonWithoutBlockIds(node) {
  var json = validateAndExportNodeJSON(node),
    $slots = json.$;
  if ($slots !== null && typeof $slots === "object" && "blockId" in $slots) {
    let { blockId: blockId, ...restState } = $slots;
    if (Object.keys(restState).length > 0) {
      json.$ = restState;
    } else {
      delete json.$;
    }
  }
  if ($isElementNode(node)) {
    json.children = node.getChildren().map(exportEditorJsonWithoutBlockIds);
  }
  var d = $getSlotNames(node);
  if (d.length > 0) {
    $slots = {};
    for (let slotName of d) {
      d = $getSlotNode(node, slotName);
      if (d !== null) $slots[slotName] = exportEditorJsonWithoutBlockIds(d);
    }
    json.$slots = $slots;
  }
  return json;
}
function serializeEditorWithoutBlockIds() {
  return $withCompactExport(true, () => {
    var rootJson = exportEditorJsonWithoutBlockIds($getRoot());
    return JSON.stringify(canonicalizeJson(rootJson));
  });
}
function hashToBlockId(bytes) {
  bytes = computeSha256Words(bytes);
  var blockId = "";
  for (let bitOffset = 0; blockId.length < 21; bitOffset += 6) {
    let wordIndex = bitOffset >>> 5,
      bitInWord = bitOffset & 31;
    blockId += "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"[
      (bitInWord <= 26
        ? bytes[wordIndex] >>> (26 - bitInWord)
        : (bytes[wordIndex] << (bitInWord - 26)) | (bytes[wordIndex + 1] >>> (58 - bitInWord))) & 63
    ];
  }
  return blockId;
}
function concatUint8Arrays(documentContentHash, suffix) {
  var result = documentContentHash.length + suffix.length;
  result =
    result <= 64
      ? (byteConcatScratchBuffer ||= new Uint8Array(64)).subarray(0, result)
      : new Uint8Array(result);
  result.set(documentContentHash);
  result.set(suffix, documentContentHash.length);
  return result;
}
function parse2(value) {
  return typeof value === "string" && BLOCK_ID_REGEX.test(value) ? value : undefined;
}
function getNodeBlockId(node) {
  return parse2($getState(node, blockIdState)) ?? null;
}
function traverseNonTextNodes(initialState, visit) {
  var stack = [],
    pushChildren = (node, state) => {
      if ($isElementNode(node))
        for (var h = $getLastChildNode(node); h !== null; h = h.getPreviousSibling()) {
          if (!$isTextNode(h)) stack.push([h, state]);
        }
      if ($isSlotHost(node)) {
        h = $getSlotNames(node);
        for (let k = h.length - 1; k >= 0; k--) {
          let slotNode = $getSlotNode(node, h[k]);
          if (slotNode !== null) {
            stack.push([slotNode, state]);
          }
        }
      }
    };
  for (pushChildren($getRoot(), initialState); stack.length > 0;) {
    let [node, state] = stack.pop();
    pushChildren(node, visit(node, state));
  }
}
function computeHierarchicalBlockIds(initResult, shouldAssign) {
  var $isIdentifiedBlock = initResult.config.$isIdentifiedBlock,
    set = new Set(),
    pendingNodes = [],
    formatPath = (entry) =>
      entry.parent === null || entry.parent.parent === null
        ? String(entry.index)
        : `${formatPath(entry.parent)}.${entry.index}`;
  traverseNonTextNodes(
    {
      index: 0,
      next: 0,
      parent: null,
    },
    (node, parent) => {
      if (!$isIdentifiedBlock(node)) return parent;
      parent = {
        index: parent.next++,
        next: 0,
        parent: parent,
      };
      var nodeBlockId = getNodeBlockId(node);
      if (nodeBlockId !== null) {
        set.add(nodeBlockId);
      } else {
        if (shouldAssign(node)) {
          pendingNodes.push([node.getKey(), parent]);
        }
      }
      return parent;
    }
  );
  initResult = new Map();
  if (pendingNodes.length === 0) return initResult;
  var documentContentHash = computeDocumentContentHash();
  for (let [nodeKey, pathEntry] of pendingNodes) {
    let key = nodeKey,
      path = formatPath(pathEntry),
      blockId = hashToBlockId(concatUint8Arrays(documentContentHash, encodeUtf8(path)));
    for (let attempt = 1; set.has(blockId); attempt++)
      blockId = hashToBlockId(
        concatUint8Arrays(documentContentHash, encodeUtf8(`${path}#${attempt}`))
      );
    set.add(blockId);
    initResult.set(key, blockId);
  }
  return initResult;
}
function resolveDuplicateBlockIds(initResult, blockId, holders, usedIds) {
  var map = new Map();
  holders.sort(compareNodesInTreeOrder);
  for (let g = 1; g < holders.length; g++) {
    let newBlockId = hashToBlockId(encodeUtf8(`dup\u0000${blockId}\u0000${String(g)}`));
    for (let attempt = 1; isBlockIdTaken(initResult, newBlockId, usedIds); attempt++)
      newBlockId = hashToBlockId(encodeUtf8(`dup\u0000${blockId}\u0000${`${g}#${attempt}`}`));
    usedIds.add(newBlockId);
    map.set(holders[g].getKey(), newBlockId);
  }
  return map;
}
function computePlacedBlockIds(initResult, nodeKeys) {
  var set = new Set(),
    d = new Set();
  for (var f of nodeKeys) {
    nodeKeys = $getNodeByKey(f);
    if (isAttachedIdentifiedBlock(initResult, nodeKeys)) {
      nodeKeys = getNodeBlockId(nodeKeys);
      if (nodeKeys === null) set.add(f);
      else d.add(nodeKeys);
    }
  }
  f =
    set.size > 0
      ? computeHierarchicalBlockIds(initResult, (node) => set.has(node.getKey()))
      : new Map();
  nodeKeys = new Set(f.values());
  for (let blockId of Array.from(d).sort()) {
    d = getBlockIdHolders(initResult, blockId);
    if (d.length > 1)
      for (let [nodeKey, newBlockId] of resolveDuplicateBlockIds(initResult, blockId, d, nodeKeys))
        f.set(nodeKey, newBlockId);
  }
  return f;
}
function getDirectNodeBlockId(node) {
  return node === undefined ? null : (parse2($getState(node, blockIdState, "direct")) ?? null);
}
function isAttachedIdentifiedBlock(initResult, node) {
  return node !== null && node.isAttached() && initResult.config.$isIdentifiedBlock(node);
}
function getBlockIdHolders(initResult, blockId, extraKeys = []) {
  var set = new Set(),
    holders = [],
    addHolder = (nodeKey) => {
      if (!set.has(nodeKey)) {
        set.add(nodeKey);
        nodeKey = $getNodeByKey(nodeKey);
        if (isAttachedIdentifiedBlock(initResult, nodeKey) && getNodeBlockId(nodeKey) === blockId) {
          holders.push(nodeKey);
        }
      }
    };
  for (let key of initResult.index.holders(blockId)) addHolder(key);
  for (let key of extraKeys) addHolder(key);
  return holders;
}
function isBlockIdTaken(initResult, blockId, set2, excludeNodeKey = null) {
  return (
    set2.has(blockId) ||
    getBlockIdHolders(initResult, blockId).some((item) => item.getKey() !== excludeNodeKey)
  );
}
function getNodeParentOrSlotOwner(node) {
  var parent = node.getParent();
  return parent !== null ? parent : $getSlotHost(node);
}
function compareNodesInTreeOrder(nodeA, nodeB) {
  if (nodeA.is(nodeB)) return 0;
  var c = new Map();
  for (
    let childA = nodeA, nodeParentOrSlotOwner = getNodeParentOrSlotOwner(nodeA);
    nodeParentOrSlotOwner !== null;
    childA = nodeParentOrSlotOwner,
      nodeParentOrSlotOwner = getNodeParentOrSlotOwner(nodeParentOrSlotOwner)
  )
    c.set(nodeParentOrSlotOwner.getKey(), childA);
  if (c.has(nodeB.getKey())) return 1;
  for (
    let childB = nodeB, nodeParentOrSlotOwner = getNodeParentOrSlotOwner(nodeB);
    nodeParentOrSlotOwner !== null;
    childB = nodeParentOrSlotOwner,
      nodeParentOrSlotOwner = getNodeParentOrSlotOwner(nodeParentOrSlotOwner)
  ) {
    if (nodeParentOrSlotOwner.is(nodeA)) return -1;
    var d = c.get(nodeParentOrSlotOwner.getKey());
    if (d === undefined) continue;
    nodeA = $getSlotNameWithinHost(d);
    nodeB = $getSlotNameWithinHost(childB);
    if (nodeA !== null || nodeB !== null) {
      if (nodeA === null || nodeB === null) return nodeA === null ? 1 : -1;
      d = $getSlotNames(nodeParentOrSlotOwner);
      return d.indexOf(nodeA) - d.indexOf(nodeB);
    }
    nodeA = d.getKey();
    nodeB = childB.getKey();
    for (c = childB; d !== null && c !== null; d = d.getNextSibling(), c = c.getNextSibling()) {
      if (d.getKey() === nodeB) return -1;
      if (c.getKey() === nodeA) return 1;
    }
    return d === null ? 1 : -1;
  }
  return compareNodeKeys(nodeA, nodeB);
}
function compareNodeKeys(nodeA, nodeB) {
  return Number(nodeA.getKey()) - Number(nodeB.getKey());
}
function generateUniqueBlockId(initResult, set2) {
  for (let c = 0; c < 32; c++) {
    let blockId = initResult.config.generateId();
    if (
      typeof blockId === "string" &&
      parse2(blockId) === blockId &&
      !isBlockIdTaken(initResult, blockId, set2)
    ) {
      set2.add(blockId);
      return blockId;
    }
  }
  invariant(
    false,
    "BlockIdExtension: generateId returned %s ids in a row that were invalid or already in use",
    "32"
  );
}
function isRootContentReplaced(editor, initResult) {
  editor = editor.getEditorState()._nodeMap.get("root");
  editor = $isElementNode(editor) ? editor.__first : null;
  return !initResult.hasContent || (editor !== null && $getNodeByKey(editor) === null);
}
function reconcileBlockIds(editor, initResult, dirtyKeys) {
  if (dirtyKeys.size !== 0) {
    var d = Array.from(dirtyKeys);
    dirtyKeys.clear();
    if (
      !getActiveEditor()._updateTags.has("collaboration") &&
      !getActiveEditor()._updateTags.has("historic")
    ) {
      dirtyKeys = [];
      for (var provisionalState of d) {
        d = $getNodeByKey(provisionalState);
        if (isAttachedIdentifiedBlock(initResult, d)) dirtyKeys.push(d);
      }
      if (dirtyKeys.length !== 0) {
        var set = new Set(dirtyKeys.map((item) => item.getKey()));
        provisionalState = editor._pendingEditorState;
        if (initResult.provisionalState !== provisionalState) {
          initResult.provisional.clear();
          initResult.provisionalSeen.clear();
          initResult.provisionalState = provisionalState;
        }
        var provisional = initResult.provisional;
        provisionalState = initResult.provisionalSeen;
        for (var k of set) provisionalState.add(k);
        var hasUnyieldedProvisionalId = (node) => {
          var provisionalEntry = provisional.get(node.getKey());
          return (
            provisionalEntry !== undefined &&
            provisionalEntry.yielded === null &&
            provisionalEntry.id === getNodeBlockId(node)
          );
        };
        for (var m of dirtyKeys) {
          k = provisional.get(m.getKey());
          if (
            k !== undefined &&
            k.yielded !== null &&
            k.id === getNodeBlockId(m) &&
            getBlockIdHolders(initResult, k.yielded, provisionalState).length === 0
          ) {
            provisional.delete(m.getKey());
            $setState(m, blockIdState, k.yielded);
          }
        }
        m = editor.getEditorState();
        var _nodeMap = m._nodeMap,
          index = initResult.index,
          set2 = new Set(),
          placedMap = initResult.placedState === m ? initResult.placed : placed,
          getPrevBlockId = (nodeKey) => {
            var placedId = placedMap.get(nodeKey);
            return placedId !== undefined ? placedId : getDirectNodeBlockId(_nodeMap.get(nodeKey));
          },
          hadBlockId = (nodeKey, blockId) =>
            placedMap.get(nodeKey) === blockId || index.idOfKey.get(nodeKey) === blockId,
          map = new Map(),
          isDetachedKey = (nodeKey) => {
            if (nodeKey === null) return false;
            nodeKey = $getNodeByKey(nodeKey);
            return nodeKey !== null && !nodeKey.isAttached();
          };
        editor = isRootContentReplaced(editor, initResult);
        var claimBlockId = (node, blockId, sourceKey) => {
          map.set(node.getKey(), sourceKey);
          provisional.delete(node.getKey());
          set2.add(blockId);
          if (getNodeBlockId(node) !== blockId) {
            $setState(node, blockIdState, blockId);
          }
        };
        if (placedMap.size > 0)
          for (var z of dirtyKeys) {
            m = z.getKey();
            k = placedMap.get(m);
            provisionalState = getNodeBlockId(z);
            if (!(
              k === undefined ||
              (provisionalState !== null &&
                provisionalState !== getDirectNodeBlockId(_nodeMap.get(m))) ||
              isBlockIdTaken(initResult, k, set2, m)
            ))
              claimBlockId(z, k, m);
          }
        m = (node, blockId) => {
          var provisionalEntry = provisional.get(node.getKey());
          return (
            (provisionalEntry !== undefined && provisionalEntry.id === blockId) ||
            getBlockIdHolders(initResult, blockId).some(
              (item) => !item.is(node) && hadBlockId(item.getKey(), blockId)
            )
          );
        };
        z = dirtyKeys.filter((item) => !_nodeMap.has(item.getKey()));
        for (var A of z) {
          if (!$isElementNode(A)) continue;
          k = A.getFirstChild();
          provisionalState = null;
          for (d = k; d !== null && provisionalState === null; d = d.getNextSibling()) {
            var C = _nodeMap.get(d.getKey());
            if (!(
              C === undefined ||
              C.__parent === null ||
              (d !== k && !isDetachedKey(C.__parent))
            )) {
              provisionalState = C.__parent;
            }
          }
          if (provisionalState === null) continue;
          C = getNodeBlockId(A);
          d = getPrevBlockId(provisionalState);
          if (d === null || (C !== null && C !== d && !m(A, C))) continue;
          if (isDetachedKey(provisionalState)) {
            if (!isBlockIdTaken(initResult, d, set2, provisionalState)) {
              claimBlockId(A, d, provisionalState);
            }
            continue;
          }
          C = $getNodeByKey(provisionalState);
          let prevParent = _nodeMap.get(provisionalState);
          if (
            k !== null &&
            $isElementNode(C) &&
            C.isAttached() &&
            getChildrenSize(C) === 0 &&
            $isElementNode(prevParent) &&
            prevParent.__first === k.getKey() &&
            getNodeBlockId(C) === d &&
            !set2.has(d)
          ) {
            $setState(C, blockIdState, generateUniqueBlockId(initResult, set2));
            claimBlockId(A, d, provisionalState);
          }
        }
        var set3 = new Set();
        A = (nodeStack) => {
          for (nodeStack = [nodeStack]; nodeStack.length > 0;) {
            let currentNode = nodeStack[nodeStack.length - 1];
            var L = currentNode.getKey();
            if (set3.has(L)) {
              nodeStack.pop();
              continue;
            }
            var M = currentNode.getPreviousSibling();
            if (
              M !== null &&
              !_nodeMap.has(M.getKey()) &&
              set.has(M.getKey()) &&
              !set3.has(M.getKey())
            ) {
              nodeStack.push(M);
              continue;
            }
            nodeStack.pop();
            set3.add(L);
            if (
              map.has(L) ||
              (getNodeBlockId(currentNode) !== null && !hasUnyieldedProvisionalId(currentNode))
            )
              continue;
            L = $getSlotHost(currentNode);
            if (L !== null) {
              M = _nodeMap.get(L.getKey());
              L = $getSlotNameWithinHost(currentNode);
              M =
                M !== undefined && $isSlotHost(M) && M.__slots !== null && L !== null
                  ? (M.__slots.get(L) ?? null)
                  : null;
            } else {
              if (M === null) {
                M = (M = currentNode.getParent()) && _nodeMap.get(M.getKey());
                M = $isElementNode(M) ? M.__first : null;
              } else {
                M = _nodeMap.has(M.getKey()) ? M.getKey() : map.get(M.getKey());
                M = M === undefined ? undefined : _nodeMap.get(M);
                M = M === undefined ? null : M.__next;
              }
            }
            if (isDetachedKey(M)) {
              L = getPrevBlockId(M);
              if (!(L === null || isBlockIdTaken(initResult, L, set2, M))) {
                claimBlockId(currentNode, L, M);
              }
            }
          }
        };
        for (var D of z) A(D);
        A = new Map();
        D = [];
        for (var G of dirtyKeys) {
          dirtyKeys = getNodeBlockId(G);
          if (dirtyKeys === null) D.push(G);
          else {
            z = A.get(dirtyKeys);
            if (z === undefined) A.set(dirtyKeys, [G.getKey()]);
            else z.push(G.getKey());
          }
        }
        dirtyKeys = new Map();
        G = new Map();
        for (let [blockId, nodeKeys] of A) {
          A = blockId;
          z = getBlockIdHolders(initResult, A, nodeKeys);
          if (z.length > 1) dirtyKeys.set(A, z);
        }
        for (let duplicateBlockId of Array.from(dirtyKeys.keys()).sort()) {
          A = dirtyKeys.get(duplicateBlockId);
          set2.add(duplicateBlockId);
          m = A.filter((item) => hadBlockId(item.getKey(), duplicateBlockId));
          z = m.length > 1 ? m : editor ? A : null;
          if (z !== null)
            for (let [holderKey, resolvedId] of resolveDuplicateBlockIds(
              initResult,
              duplicateBlockId,
              z,
              set2
            )) {
              m = resolvedId;
              $setState($getNodeByKey(holderKey), blockIdState, m);
            }
          else if (m.length === 1) z = m;
          else {
            z = A.filter((item) => {
              item = map.get(item.getKey());
              return (
                item !== undefined &&
                isDetachedKey(item) &&
                getPrevBlockId(item) === duplicateBlockId
              );
            });
            z = [
              (z.length > 0 ? z : A).reduce((acc, item) =>
                compareNodeKeys(item, acc) < 0 ? item : acc
              ),
            ];
          }
          for (var H of A) {
            if (!z.includes(H)) {
              D.push(H);
              G.set(H.getKey(), duplicateBlockId);
            }
          }
        }
        H = D;
        if (editor && D.length > 0) {
          let set = new Set(D.map((item) => item.getKey()));
          editor = computeHierarchicalBlockIds(initResult, (node) => set.has(node.getKey()));
          H = [];
          for (var id of D) {
            dirtyKeys = id.getKey();
            D = editor.get(dirtyKeys);
            if (D === undefined || isBlockIdTaken(initResult, D, set2, dirtyKeys)) H.push(id);
            else {
              set2.add(D);
              $setState(id, blockIdState, D);
            }
          }
        }
        for (let node of H.sort(compareNodeKeys)) {
          id = generateUniqueBlockId(initResult, set2);
          $setState(node, blockIdState, id);
          if (!_nodeMap.has(node.getKey()))
            provisional.set(node.getKey(), {
              id: id,
              yielded: G.get(node.getKey()) ?? null,
            });
        }
      }
    }
  }
}
function syncBlockIdIndex(initResult, placedState, dirtyInfo) {
  var index = initResult.index,
    config = initResult.config,
    repairKeys = [],
    set = new Set(),
    syncNode = (node) => {
      var key = node.getKey();
      if (node.isAttached() && config.$isIdentifiedBlock(node)) {
        node = getNodeBlockId(node);
        if (node === null) {
          index.remove(key);
          repairKeys.push(key);
        } else {
          index.set(key, node);
          set.add(node);
        }
      } else {
        index.remove(key);
      }
    };
  if (
    dirtyInfo === null ||
    (dirtyInfo.dirtyLeaves.size === 0 &&
      dirtyInfo.dirtyElements.size === 1 &&
      dirtyInfo.dirtyElements.has("root"))
  ) {
    index.clear();
    traverseNonTextNodes(null, (node) => {
      syncNode(node);
      return null;
    });
  } else {
    let _nodeMap = placedState._nodeMap,
      _nodeMap2 = dirtyInfo.prevEditorState._nodeMap;
    placedState = (startKey) => {
      var p = _nodeMap.get(startKey);
      if (p === undefined)
        for (startKey = [startKey]; startKey.length > 0;) {
          p = startKey.pop();
          if (_nodeMap.has(p)) continue;
          index.remove(p);
          p = _nodeMap2.get(p);
          if ($isElementNode(p))
            for (var childKey = p.__first; childKey !== null;) {
              startKey.push(childKey);
              childKey = _nodeMap2.get(childKey);
              childKey = childKey === undefined ? null : childKey.__next;
            }
          if (p !== undefined && $isSlotHost(p) && p.__slots !== null)
            for (let slotKey of p.__slots.values()) startKey.push(slotKey);
        }
      else if (!$isTextNode(p)) syncNode(p);
    };
    for (let [elementKey, isDirty] of dirtyInfo.dirtyElements) {
      let dirtyKey = elementKey;
      if (isDirty || _nodeMap.get(dirtyKey) !== _nodeMap2.get(dirtyKey)) {
        placedState(dirtyKey);
      }
    }
    for (let leafKey of dirtyInfo.dirtyLeaves) placedState(leafKey);
  }
  for (let blockId of set)
    if (
      index.isRepeated(blockId) &&
      ((dirtyInfo = getBlockIdHolders(initResult, blockId)), dirtyInfo.length > 1)
    )
      for (let holderNode of dirtyInfo) repairKeys.push(holderNode.getKey());
  return repairKeys;
}
function registerBlockIdListeners(editor, initResult) {
  var set = new Set(),
    $isIdentifiedBlock = initResult.config.$isIdentifiedBlock,
    trackDirtyBlock = (node) => {
      if ($isIdentifiedBlock(node)) {
        set.add(node.getKey());
      }
    },
    markNodesForRepair = (repairKeys) => {
      editor.update(
        () => {
          for (let nodeKey of repairKeys) {
            let node = $getNodeByKey(nodeKey);
            if (node !== null && node.isAttached()) {
              node.markDirty();
            }
          }
        },
        {
          discrete: true,
          tag: ["history-merge", "block-id-repair"],
        }
      );
    },
    updateBlockIdIndex = (placedState, dirtyInfo) => {
      dirtyInfo = syncBlockIdIndex(initResult, placedState, dirtyInfo);
      if (!(initResult.hasContent || $getRoot().isEmpty())) {
        initResult.hasContent = true;
      }
      initResult.placed =
        dirtyInfo.length > 0 ? computePlacedBlockIds(initResult, dirtyInfo) : placed;
      initResult.placedState = placedState;
      return dirtyInfo;
    };
  initResult.index.clear();
  initResult.active = true;
  initResult.hasContent = false;
  var editorState = editor.getEditorState(),
    initialRepairKeys = editorState.read(() => updateBlockIdIndex(editorState, null), {
      editor: editor,
    }),
    cleanups = [
      editor.registerUpdateListener(
        ({
          editorState: editorState,
          prevEditorState: prevEditorState,
          dirtyElements: dirtyElements,
          dirtyLeaves: dirtyLeaves,
          tags: tags,
        }) => {
          var repairKeys = editorState.read(
            () =>
              updateBlockIdIndex(editorState, {
                dirtyElements: dirtyElements,
                dirtyLeaves: dirtyLeaves,
                prevEditorState: prevEditorState,
              }),
            {
              editor: editor,
            }
          );
          if (repairKeys.length > 0) {
            if (!tags.has("block-id-repair")) {
              markNodesForRepair(repairKeys);
            }
          }
        }
      ),
    ];
  for (let { klass: klass } of editor._nodes.values()) {
    if (!(
      klass === RootNode ||
      klass === TextNode ||
      klass === LineBreakNode ||
      klass.prototype instanceof TextNode
    ))
      cleanups.push(registerNodeTransform(editor, klass, trackDirtyBlock));
  }
  cleanups.push(
    registerNodeTransform(editor, RootNode, () => {
      if (!(
        editor._dirtyElements.has("root") &&
        set.size > 0 &&
        isRootContentReplaced(editor, initResult)
      )) {
        reconcileBlockIds(editor, initResult, set);
      }
    })
  );
  if (initialRepairKeys.length > 0) {
    markNodesForRepair(initialRepairKeys);
  }
  return () => {
    for (let cleanup of cleanups.reverse()) cleanup();
    initResult.active = false;
    initResult.index.clear();
    initResult.placed = placed;
    initResult.placedState = null;
    initResult.provisional.clear();
    initResult.provisionalSeen.clear();
    initResult.provisionalState = null;
    set.clear();
  };
}
function createBlockIdState(config) {
  var state = {
    $getBlockById(blockId) {
      var earliestNode = null;
      if (!state.active) {
        traverseNonTextNodes(null, (node) => {
          if (
            earliestNode === null &&
            config.$isIdentifiedBlock(node) &&
            getNodeBlockId(node) === blockId
          ) {
            earliestNode = node;
          }
          return null;
        });
        return earliestNode;
      }
      for (let holderNode of getBlockIdHolders(state, blockId))
        if (earliestNode === null || compareNodesInTreeOrder(holderNode, earliestNode) < 0)
          earliestNode = holderNode;
      return earliestNode;
    },
    active: false,
    config: config,
    hasContent: false,
    index: new BlockIdIndex(),
    placed: placed,
    placedState: null,
    provisional: new Map(),
    provisionalSeen: new Set(),
    provisionalState: null,
  };
  return state;
}
export function watchedSignal(getValue, onWatch) {
  var unwatch;
  return signal(getValue(), {
    unwatched() {
      if (unwatch) {
        unwatch();
        unwatch = undefined;
      }
    },
    watched() {
      this.value = getValue();
      unwatch = onWatch(this);
    },
  });
}
function $getNodeComputedStyle(node) {
  node = getElementByKey(getActiveEditor(), node.getKey());
  if (node === null) return null;
  var defaultView = node.ownerDocument.defaultView;
  return defaultView === null ? null : defaultView.getComputedStyle(node);
}
function $getParentComputedStyle(node) {
  return (node = root(node) ? node : node.getParent()) && $getNodeComputedStyle(node);
}
export function $isParentElementRTL(node) {
  node = $getParentComputedStyle(node);
  return node !== null && node.direction === "rtl";
}
export function $sliceSelectedTextNodeContent(selection, textNode) {
  var startEndPoints = selection.getStartEndPoints();
  if (startEndPoints !== null && textNode.isSelected(selection) && !$isTokenOrSegmented(textNode)) {
    let [startPoint, endPoint] = selection.isBackward()
      ? [startEndPoints[1], startEndPoints[0]]
      : startEndPoints;
    selection =
      !$isRangeSelection(selection) ||
      (startPoint.type !== "element" && endPoint.type !== "element")
        ? undefined
        : findTextSliceForNode(getTextSlices($caretRangeFromSelection(selection)), textNode);
    let [startOffset, endOffset] = selection
      ? getTextSliceOffsets(selection)
      : [
          textNode.__key === startPoint.key ? startPoint.offset : 0,
          textNode.__key === endPoint.key ? endPoint.offset : undefined,
        ];
    selection = textNode.__text.slice(startOffset, endOffset);
    if (selection !== textNode.__text) {
      textNode = cloneNodePreservingKey(textNode);
      textNode[EPHEMERAL_NODE_SYMBOL] = true;
      textNode.__text = selection;
    }
  }
  return textNode;
}
export function $isAtEdgeOfElement(anchor, element, direction) {
  anchor = $caretFromPoint(anchor, direction);
  if ($isExtendableTextPointCaret(anchor)) return false;
  for (; anchor; anchor = anchor.getParentCaret()) {
    direction = anchor.getParentAtCaret();
    if (!direction || anchor.getNodeAtCaret()) break;
    if (element.is(direction)) return true;
  }
  return false;
}
function $isEditorVerticalOrientation(selection) {
  selection = $getComputedStyle(selection);
  return selection !== null && selection.writingMode === "vertical-rl";
}
function $getComputedStyle(selection) {
  selection = getPointNode(selection.anchor);
  return $isElementNode(selection)
    ? $getNodeComputedStyle(selection)
    : $getParentComputedStyle(selection);
}
export function $shouldOverrideDefaultCharacterSelection(selection, isBackward) {
  isBackward = $isEditorVerticalOrientation(selection) ? !isBackward : isBackward;
  if ($isSelectionRTL(selection)) {
    isBackward = !isBackward;
  }
  selection = $caretFromPoint(selection.focus, isBackward ? "previous" : "next");
  if ($isExtendableTextPointCaret(selection)) return false;
  if (
    $isTextPointCaret(selection) &&
    !$isTabNode(selection.origin) &&
    isUnmergeable(selection.origin) &&
    ((isBackward = selection.getNodeAtCaret()), $isTextNode(isBackward) && !$isTabNode(isBackward))
  )
    return true;
  for (let caret of $extendCaretToRange(selection)) {
    if ($isChildCaret(caret)) return !caret.origin.isInline();
    if (!$isElementNode(caret.origin)) {
      if ($isDecoratorNode(caret.origin)) return true;
      break;
    }
  }
  return false;
}
function $isSelectionRTL(selection) {
  selection = $getComputedStyle(selection);
  return selection !== null && selection.direction === "rtl";
}
export function $moveCharacter(selection, isExtend, isBackward) {
  var isRTL = $isSelectionRTL(selection);
  isBackward = $isEditorVerticalOrientation(selection)
    ? !isBackward
    : isRTL
      ? !isBackward
      : isBackward;
  selection.modify(isExtend ? "extend" : "move", isBackward, "character");
}
function getScrollParent(element) {
  var ownerDocument = element.ownerDocument,
    defaultView = ownerDocument.defaultView || window,
    computedStyle = defaultView.getComputedStyle(element),
    isAbsolute = computedStyle.position === "absolute",
    overflowRegex = /(auto|scroll)/;
  if (computedStyle.position === "fixed") return ownerDocument.body;
  for (; (element = getComposedParentElement(element));) {
    computedStyle = defaultView.getComputedStyle(element);
    if (
      (!isAbsolute || computedStyle.position !== "static") &&
      overflowRegex.test(computedStyle.overflow + computedStyle.overflowY + computedStyle.overflowX)
    )
      return element;
  }
  return ownerDocument.body;
}
export function $getNearestBlockElementAncestorOrThrow(node) {
  var blockElement = $findMatchingParent(
    node,
    (ancestor) => $isElementNode(ancestor) && !ancestor.isInline()
  );
  if (!$isElementNode(blockElement)) {
    invariant(false, "Expected node %s to have closest block element node.", node.__key);
  }
  return blockElement;
}
export function objectKlassEquals(obj, klass) {
  if (obj == null) return false;
  obj = Object.getPrototypeOf(obj);
  return obj == null || obj.constructor == null ? false : obj.constructor.name === klass.name;
}
export function eventFiles(event) {
  var dataTransfer = null;
  if (objectKlassEquals(event, DragEvent)) {
    dataTransfer = event.dataTransfer;
  } else {
    if (objectKlassEquals(event, ClipboardEvent)) {
      dataTransfer = event.clipboardData;
    }
  }
  if (dataTransfer === null) return [false, [], false];
  var types = dataTransfer.types;
  event = types.includes("Files");
  types = types.includes("text/html") || types.includes("text/plain");
  return [event, Array.from(dataTransfer.files), types];
}
export function $handleIndentAndOutdent(indentOrOutdent) {
  var selection = $getSelection();
  if (!$isRangeSelection(selection)) return false;
  var set = new Set();
  selection = selection.getNodes();
  for (let g = 0; g < selection.length; g++) {
    var node = selection[g],
      key = node.getKey();
    if (set.has(key)) continue;
    node = $findMatchingParent(
      node,
      (ancestor) => $isElementNode(ancestor) && !ancestor.isInline()
    );
    if (node === null) continue;
    key = node.getKey();
    if (node.canIndent() && !set.has(key)) {
      set.add(key);
      indentOrOutdent(node);
    }
  }
  return set.size > 0;
}
function readContextConfigValue(contextMap, configKey) {
  var key = configKey.key;
  return contextMap && key in contextMap ? contextMap[key] : configKey.defaultValue;
}
function getActiveEditorContextScope(editor) {
  return activeEditorContextScope && activeEditorContextScope.editor === editor
    ? activeEditorContextScope
    : undefined;
}
function getEditorContextMap(DOM_IMPORT_CONTEXT_SYMBOL, editor) {
  return (editor = getActiveEditorContextScope(editor)) && editor[DOM_IMPORT_CONTEXT_SYMBOL];
}
function applyContextPatches(patches, baseConfig) {
  var nextConfig = baseConfig;
  for (let patch of patches) {
    if ("cfg" in patch) {
      patches = patch.cfg;
      let updater = patch.updater;
      patches = [patches, updater(readContextConfigValue(nextConfig, patches))];
    } else patches = patch;
    let [configKey, value] = patches;
    patches = configKey.key;
    if (nextConfig === baseConfig && readContextConfigValue(nextConfig, configKey) === value)
      continue;
    nextConfig =
      nextConfig === baseConfig || nextConfig === undefined
        ? Object.create(baseConfig || null)
        : nextConfig;
    nextConfig[patches] = value;
  }
  return nextConfig;
}
function withEditorContextScope(scopeKey, scopeValue, callback, editor = getActiveEditor()) {
  var prevScope = activeEditorContextScope,
    activeEditorContextScope2 = getActiveEditorContextScope(editor);
  try {
    activeEditorContextScope = {
      ...activeEditorContextScope2,
      editor: editor,
      [scopeKey]: scopeValue,
    };
    return callback();
  } finally {
    activeEditorContextScope = prevScope;
  }
}
function createContextScopeRunner(scopeKey, getDefaults = () => {}) {
  return (patches, editor = getActiveEditor()) =>
    (callback) => {
      var currentConfig = getActiveEditorContextScope(editor);
      currentConfig = currentConfig && currentConfig[scopeKey];
      var nextConfig = applyContextPatches(patches, currentConfig || getDefaults(editor));
      return nextConfig && nextConfig !== currentConfig
        ? withEditorContextScope(scopeKey, nextConfig, callback, editor)
        : callback();
    };
}
function createInstanceOfPredicate(klass) {
  return (value) => value instanceof klass;
}
function compileNodeOverrideMatcher(subtypesByType, { nodes: nodes }) {
  if (nodes === "*") return matchAllLexicalNodes;
  var matchedTypes = {},
    predicates = [];
  for (let nodeOrPredicate of nodes)
    if ("getType" in nodeOrPredicate) {
      nodes = nodeOrPredicate.getType();
      if (matchedTypes) {
        let subtypes = subtypesByType.get(nodes);
        invariant(
          subtypes !== undefined,
          "Node class %s with type %s not registered in editor",
          nodeOrPredicate.name,
          nodes
        );
        for (let nodeType of subtypes) matchedTypes[nodeType] = true;
      }
      predicates.push(createInstanceOfPredicate(nodeOrPredicate));
    } else {
      matchedTypes = undefined;
      predicates.push(nodeOrPredicate);
    }
  return matchedTypes
    ? matchedTypes
    : predicates.length === 1
      ? predicates[0]
      : (node) => {
          for (let predicate of predicates) if (predicate(node)) return true;
          return false;
        };
}
function adaptTwoArgDomHook(hook) {
  return (node, prev, editor) => hook(node, editor);
}
function wrapDomOverride3(hook) {
  return (node, arg2, prev, editor) => hook(node, arg2, editor);
}
function adaptFourArgDomHook(hook) {
  return (node, arg2, arg3, prev, arg4) => hook(node, arg2, arg3, arg4);
}
function adaptFiveArgDomHook(hook) {
  return (node, arg2, arg3, arg4, prev, arg5) => hook(node, arg2, arg3, arg4, arg5);
}
function composeTwoArgDomHook(baseHook, getOverride) {
  return (node, editor) => {
    var prev = () => baseHook(node, editor),
      override = getOverride(node);
    return override ? override(node, prev, editor) : baseHook(node, editor);
  };
}
function composeDomOverride3(baseHook, getOverride) {
  return (node, arg2, editor) => {
    var prev = () => baseHook(node, arg2, editor),
      override = getOverride(node);
    return override ? override(node, arg2, prev, editor) : baseHook(node, arg2, editor);
  };
}
function composeFourArgDomHook(baseHook, getOverride) {
  return (node, arg2, arg3, arg4) => {
    var prev = () => baseHook(node, arg2, arg3, arg4),
      override = getOverride(node);
    return override ? override(node, arg2, arg3, prev, arg4) : prev();
  };
}
function composeFiveArgDomHook(baseHook, getOverride) {
  return (node, arg2, arg3, arg4, arg5) => {
    var prev = () => baseHook(node, arg2, arg3, arg4, arg5),
      override = getOverride(node);
    return override ? override(node, arg2, arg3, arg4, prev, arg5) : prev();
  };
}
function composeDecorateDomHook(baseHook, getOverride) {
  return (node, arg2, arg3, arg4) => {
    baseHook(node, arg2, arg3, arg4);
    var override = getOverride(node);
    if (override) {
      override(node, arg2, arg3, arg4);
    }
  };
}
function composeDomConfigOverrides(ownNodeType2, methodName, domConfig, composeHook, adaptHook) {
  var hook = domConfig[methodName];
  for (let entry of ownNodeType2[methodName])
    if (typeof entry[0] === "function") {
      let [matcher, overrideHook] = entry;
      hook = composeHook(hook, (node) => (matcher(node) && overrideHook) || undefined);
    } else {
      ownNodeType2 = entry[1];
      let typeHooks = {};
      for (let nodeType in ownNodeType2) {
        let hooks = ownNodeType2[nodeType];
        if (hooks) {
          typeHooks[nodeType] = hooks.reduce((acc, item) => composeHook(acc, () => item), hook);
        }
      }
      hook = composeHook(hook, (node) => (node = typeHooks[node.getType()]) && adaptHook(node));
    }
  domConfig[methodName] = hook;
}
function normalizeAndSortDomOverrides(overrides) {
  var wildcardOverrides = [],
    predicateOverrides = [],
    nodeClassOverrides = [];
  for (let override of overrides)
    if (override.nodes === "*") wildcardOverrides.push(override);
    else if (Array.isArray(override.nodes))
      for (let target of override.nodes) {
        if (target.prototype instanceof LexicalNode)
          nodeClassOverrides.push(
            override.nodes.length === 1
              ? override
              : {
                  ...override,
                  nodes: [target],
                }
          );
        else
          predicateOverrides.push(
            override.nodes.length === 1
              ? override
              : {
                  ...override,
                  nodes: [target],
                }
          );
      }
  var map = new Map(),
    getInheritanceDepth = (nodeClass) => {
      var depth = map.get(nodeClass);
      if (depth === undefined) {
        depth = -1;
        for (let configEntry of iterStaticNodeConfigChain(nodeClass)) depth++;
        map.set(nodeClass, depth);
      }
      return depth;
    };
  nodeClassOverrides.sort(
    (left, right) => getInheritanceDepth(left.nodes[0]) - getInheritanceDepth(right.nodes[0])
  );
  return [...nodeClassOverrides, ...predicateOverrides, ...wildcardOverrides];
}
function identityDomHook(hook) {
  return hook;
}
function buildDomConfigWithOverrides(editorConfig, { overrides: overrides }) {
  var c = new Set(),
    ownNodeType = new Set();
  for (var f of resolveConfigNodes(editorConfig)) {
    var g = typeof f === "function" ? f : f.replace;
    getNodeConfigEntry(g);
    c.add(g.getType());
    ownNodeType.add(g);
  }
  c = new Map();
  f = new Map();
  for (var h of ownNodeType) {
    ({ ownNodeType: ownNodeType } = getNodeConfigEntry(h).config);
    if (ownNodeType) {
      f.set(ownNodeType, h);
      c.set(ownNodeType, new Set());
    }
  }
  for (let [ownType, nodeClass] of f) {
    h = ownType;
    ownNodeType = nodeClass;
    for (var { ownNodeType: ownNodeType2 } of iterStaticNodeConfigChain(ownNodeType)) {
      if ((ownNodeType = ownNodeType2 && c.get(ownNodeType2))) ownNodeType.add(h);
    }
  }
  ownNodeType2 = {
    $createDOM: [],
    $decorateDOM: [],
    $exportDOM: [],
    $extractWithChild: [],
    $getDOMSlot: [],
    $getSlotTargetElement: [],
    $shouldExclude: [],
    $shouldInclude: [],
    $updateDOM: [],
  };
  for (let override of normalizeAndSortDomOverrides(overrides)) {
    overrides = compileNodeOverrideMatcher(c, override);
    for (let methodName in ownNodeType2) {
      ownNodeType = methodName;
      f = ownNodeType2;
      g = ownNodeType;
      h = overrides;
      if ((ownNodeType = override[ownNodeType])) {
        f = f[g];
        if (typeof h === "function") f.push([h, ownNodeType]);
        else {
          if ((g = f[f.length - 1]) && g[0] === "types") {
            g = g[1];
          } else {
            g = {};
            f.push(["types", g]);
          }
          for (let nodeType in h) {
            h = g[nodeType] || [];
            g[nodeType] = h;
            h.push(ownNodeType);
          }
        }
      }
    }
  }
  editorConfig = {
    ...DEFAULT_EDITOR_DOM_CONFIG,
    ...editorConfig.dom,
  };
  composeDomConfigOverrides(
    ownNodeType2,
    "$createDOM",
    editorConfig,
    composeTwoArgDomHook,
    adaptTwoArgDomHook
  );
  composeDomConfigOverrides(
    ownNodeType2,
    "$exportDOM",
    editorConfig,
    composeTwoArgDomHook,
    adaptTwoArgDomHook
  );
  composeDomConfigOverrides(
    ownNodeType2,
    "$extractWithChild",
    editorConfig,
    composeFiveArgDomHook,
    adaptFiveArgDomHook
  );
  composeDomConfigOverrides(
    ownNodeType2,
    "$getDOMSlot",
    editorConfig,
    composeDomOverride3,
    wrapDomOverride3
  );
  composeDomConfigOverrides(
    ownNodeType2,
    "$shouldExclude",
    editorConfig,
    composeDomOverride3,
    wrapDomOverride3
  );
  composeDomConfigOverrides(
    ownNodeType2,
    "$shouldInclude",
    editorConfig,
    composeDomOverride3,
    wrapDomOverride3
  );
  composeDomConfigOverrides(
    ownNodeType2,
    "$getSlotTargetElement",
    editorConfig,
    composeFourArgDomHook,
    adaptFourArgDomHook
  );
  composeDomConfigOverrides(
    ownNodeType2,
    "$updateDOM",
    editorConfig,
    composeFourArgDomHook,
    adaptFourArgDomHook
  );
  composeDomConfigOverrides(
    ownNodeType2,
    "$decorateDOM",
    editorConfig,
    composeDecorateDomHook,
    identityDomHook
  );
  return editorConfig;
}
function createContextConfigReader(contextMap) {
  return {
    get(configKey) {
      return readContextConfigValue(contextMap, configKey);
    },
  };
}
function createDefaultContextConfig(contextDefaults) {
  var baseConfig = Object.create(null);
  return applyContextPatches(contextDefaults, baseConfig) || baseConfig;
}
function filterEnabledDomOverrides(overrides, contextMap) {
  var contextConfigReader = createContextConfigReader(contextMap);
  return overrides.filter(
    (item) => !(item.disabledForEditor && item.disabledForEditor(contextConfigReader))
  );
}
function resolveSessionDomConfig(runtime) {
  var b = runtime.editor._config.dom || DEFAULT_EDITOR_DOM_CONFIG;
  if (!runtime.hasSessionGates) return b;
  var contextConfigReader = createContextConfigReader(
      getEditorContextMap(DOM_EXPORT_CONTEXT_SYMBOL, runtime.editor) || runtime.editorContext
    ),
    disabledIndices = [],
    overrides = [];
  runtime.installed.forEach((item, index) => {
    if (item.disabledForSession && item.disabledForSession(contextConfigReader)) {
      disabledIndices.push(String(index));
    } else {
      overrides.push(item);
    }
  });
  if (disabledIndices.length === 0) return b;
  b = disabledIndices.join(",");
  var cachedConfig = runtime.sessionCache.get(b);
  if (!cachedConfig) {
    cachedConfig = buildDomConfigWithOverrides(runtime.initialEditorConfig, {
      overrides: overrides,
    });
    runtime.sessionCache.set(b, cachedConfig);
  }
  return cachedConfig;
}
function createDomImportContextKey(description, parse) {
  return Object.assign(
    createState(Symbol(description), {
      isEqual: undefined,
      parse: parse,
    }),
    {
      [DOM_IMPORT_CONTEXT_SYMBOL]: true,
    }
  );
}
function preservesWhitespace(domNode) {
  if (!isHTMLElement(domNode)) return false;
  if (domNode.nodeName === "PRE") return true;
  domNode = domNode.style.whiteSpace;
  return typeof domNode === "string" && domNode.startsWith("pre");
}
function isInline(domNode) {
  if (isDOMTextNode(domNode)) return true;
  if (!isHTMLElement(domNode)) return false;
  var display = domNode.style.display;
  return display
    ? display.startsWith("inline")
    : isBlockDomNode(domNode)
      ? false
      : isInlineDomNode(domNode);
}
function getDomImportDefaults(editor) {
  return (editor = getExtensionDependencyByName(editor, "@lexical/html/DOMImport"))
    ? editor.output.defaults
    : undefined;
}
function getDomImportContextValue(configKey, editor = getActiveEditor()) {
  return readContextConfigValue(
    getEditorContextMap(DOM_IMPORT_CONTEXT_SYMBOL, editor) || getDomImportDefaults(editor),
    configKey
  );
}
function combineDomPredicates(predicates) {
  return predicates.length === 0
    ? isHTMLElement
    : predicates.length === 1
      ? predicates[0]
      : (domNode, captures) => {
          for (let predicate of predicates) if (!predicate(domNode, captures)) return false;
          return true;
        };
}
function createElementSelector(tags, predicates) {
  var withPredicate = (predicate) => createElementSelector(tags, [...predicates, predicate]);
  return {
    [SELECTOR_IMPL_SYMBOL]: {
      kind: "element",
      predicate: combineDomPredicates(predicates),
      tags: tags,
    },
    attr: (attrName, matcher, options) =>
      withPredicate(createAttrPredicate(attrName, matcher, options)),
    classAll: (...classNames) => withPredicate(createClassAllPredicate(classNames)),
    classAny: (...classNames) => withPredicate(createClassAnyPredicate(classNames)),
    styleAny: (styleProp, matcher, options) =>
      withPredicate(createStyleAnyPredicate(styleProp, matcher, options)),
  };
}
function filterTruthyStrings(values) {
  var result = [];
  for (let item of values) {
    if (item) result.push(item);
  }
  return result;
}
function createClassAllPredicate(classNames) {
  var classes = filterTruthyStrings(classNames);
  return classes.length === 0
    ? () => true
    : (domNode) => {
        if (!isHTMLElement(domNode)) return false;
        domNode = domNode.classList;
        for (let className of classes) if (!domNode.contains(className)) return false;
        return true;
      };
}
function createClassAnyPredicate(classNames) {
  var classes = filterTruthyStrings(classNames);
  return classes.length === 0
    ? () => false
    : (domNode) => {
        if (!isHTMLElement(domNode)) return false;
        domNode = domNode.classList;
        for (let className of classes) if (domNode.contains(className)) return true;
        return false;
      };
}
function createAttrPredicate(attrName, matcher, options) {
  if (matcher === true)
    return (domNode) => isHTMLElement(domNode) && domNode.hasAttribute(attrName);
  if (typeof matcher === "string")
    return (domNode) => isHTMLElement(domNode) && domNode.getAttribute(attrName) === matcher;
  if (matcher instanceof RegExp) {
    let captureKey = options && options.capture;
    return (domNode, captures) => {
      if (!isHTMLElement(domNode)) return false;
      domNode = domNode.getAttribute(attrName);
      if (domNode == null) return false;
      domNode = domNode.match(matcher);
      if (domNode === null) return false;
      if (captureKey !== undefined) {
        captures[captureKey] = domNode;
      }
      return true;
    };
  }
  invariant(
    false,
    "sel.attr(%s, ...) requires true, a string, or a RegExp",
    JSON.stringify(attrName)
  );
}
function createStyleAnyPredicate(styleProp, matcher, options) {
  if (typeof matcher === "string")
    return (domNode) =>
      isHTMLElement(domNode) && domNode.style.getPropertyValue(styleProp) === matcher;
  if (matcher instanceof RegExp) {
    let captureKey = options && options.capture;
    return (domNode, captures) => {
      if (!isHTMLElement(domNode)) return false;
      domNode = domNode.style.getPropertyValue(styleProp);
      if (!domNode) return false;
      domNode = domNode.match(matcher);
      if (domNode === null) return false;
      if (captureKey !== undefined) {
        captures[captureKey] = domNode;
      }
      return true;
    };
  }
  invariant(
    false,
    "sel.styleAny(%s, ...) requires a string or a RegExp",
    JSON.stringify(styleProp)
  );
}
export function selTag(...tagNames) {
  invariant(tagNames.length > 0, "sel.tag() requires at least one tag name");
  var set = new Set();
  for (let tagName of tagNames) set.add(tagName.toUpperCase());
  return createElementSelector(set, []);
}
function mergeSortedRuleIndices(tagIndices, wildcardIndices) {
  for (var merged = [], d = 0, f = 0; d < tagIndices.length && f < wildcardIndices.length;) {
    if (tagIndices[d] <= wildcardIndices[f]) merged.push(tagIndices[d++]);
    else merged.push(wildcardIndices[f++]);
  }
  for (; d < tagIndices.length;) merged.push(tagIndices[d++]);
  for (; f < wildcardIndices.length;) merged.push(wildcardIndices[f++]);
  return merged;
}
function compileDomImportRules(byTag) {
  var rules = [],
    map = new Map(),
    wildcardIndices = [],
    textIndices = [],
    commentIndices = [],
    set = new Set();
  byTag.forEach((item, index) => {
    var selectorImpl = item.match[SELECTOR_IMPL_SYMBOL];
    invariant(
      selectorImpl !== undefined,
      "match must be a CompiledSelector produced by sel.* or sel.css(); received a raw object."
    );
    var name;
    if (!(name = item.name)) {
      name =
        selectorImpl.kind === "text"
          ? `#text@${index}`
          : selectorImpl.kind === "comment"
            ? `#comment@${index}`
            : selectorImpl.tags.size === 0
              ? `*@${index}`
              : `${Array.from(selectorImpl.tags).join(",").toLowerCase()}@${index}`;
    }
    if (item.name) {
      set.add(item.name);
    }
    rules.push({
      $import: item.$import,
      name: name,
      predicate: selectorImpl.predicate,
    });
    if (selectorImpl.kind === "text") textIndices.push(index);
    else if (selectorImpl.kind === "comment") commentIndices.push(index);
    else if (selectorImpl.tags.size === 0) wildcardIndices.push(index);
    else
      for (let tagName of selectorImpl.tags) {
        item = map.get(tagName);
        if (!item) {
          item = [];
          map.set(tagName, item);
        }
        item.push(index);
      }
  });
  byTag = new Map();
  if (wildcardIndices.length === 0) for (let [tagName, indices] of map) byTag.set(tagName, indices);
  else
    for (let [tagName, indices] of map)
      byTag.set(tagName, mergeSortedRuleIndices(indices, wildcardIndices));
  return {
    byTag: byTag,
    commentIndices: commentIndices,
    rules: rules,
    textIndices: textIndices,
    wildcardIndices: wildcardIndices,
  };
}
function getMatchingRuleIndices(dispatch, indices) {
  return isDOMTextNode(indices)
    ? dispatch.textIndices
    : indices.nodeType === 8
      ? dispatch.commentIndices
      : isHTMLElement(indices)
        ? dispatch.byTag.get(indices.nodeName) || dispatch.wildcardIndices
        : EMPTY_RULE_INDICES;
}
function flattenDomImportRules(rules) {
  var flattened = [];
  for (let entry of rules)
    if (
      typeof entry === "object" &&
      entry !== null &&
      "__type" in entry &&
      entry.__type === "CompiledOverlayRules"
    )
      for (let rule of entry.rules) flattened.push(rule);
    else flattened.push(entry);
  return flattened;
}
function defineOverlayRules(rules) {
  rules = flattenDomImportRules(rules);
  return {
    __type: "CompiledOverlayRules",
    dispatch: compileDomImportRules(rules),
    rules: rules,
  };
}
export function $inlineStylesFromStyleSheets(domDocument) {
  if (isDOMDocumentNode(domDocument) && domDocument.querySelector("style") !== null) {
    var map = new Map();
    try {
      for (let styleSheet of Array.from(domDocument.styleSheets)) {
        let cssRules;
        try {
          cssRules = styleSheet.cssRules;
        } catch {
          continue;
        }
        for (let styleRule of Array.from(cssRules)) {
          if (!objectKlassEquals(styleRule, CSSStyleRule)) continue;
          let matchedElements;
          try {
            matchedElements = domDocument.querySelectorAll(styleRule.selectorText);
          } catch {
            continue;
          }
          for (let element of Array.from(matchedElements)) {
            if (!isHTMLElement(element)) continue;
            let inlineProps = map.get(element);
            if (inlineProps === undefined) {
              inlineProps = new Set();
              for (var c = 0; c < element.style.length; c++) inlineProps.add(element.style[c]);
              map.set(element, inlineProps);
            }
            c = inlineProps;
            for (let styleIndex = 0; styleIndex < styleRule.style.length; styleIndex++) {
              let propName = styleRule.style[styleIndex];
              if (!c.has(propName)) {
                element.style.setProperty(
                  propName,
                  styleRule.style.getPropertyValue(propName),
                  styleRule.style.getPropertyPriority(propName)
                );
              }
            }
          }
        }
      }
    } catch {}
  }
}
function $accepts(node) {
  return $isBlockElementNode(node) || ($isDecoratorNode(node) && !node.isInline());
}
function applyImportSchema(schema, nodes, parentDomNode) {
  var acceptedNodes = [],
    rejectedRun = null,
    flushRun = () => {
      if (rejectedRun !== null) {
        var run = rejectedRun;
        rejectedRun = null;
        if (schema.$packageRun) {
          let packagedNodes = schema.$packageRun(run, null, parentDomNode);
          if (packagedNodes.length > 0) {
            for (let packagedNode of packagedNodes) acceptedNodes.push(packagedNode);
            return;
          }
        }
        if (schema.onReject === "hoist")
          for (let hoistedNode of run) acceptedNodes.push(hoistedNode);
      }
    };
  for (let node of nodes) {
    if (schema.$accepts(node, null)) {
      flushRun();
      acceptedNodes.push(node);
    } else {
      if (rejectedRun === null) rejectedRun = [];
      rejectedRun.push(node);
    }
  }
  flushRun();
  return schema.$finalize ? schema.$finalize(acceptedNodes, null) : acceptedNodes;
}
function createDomImportContext(importState, captures) {
  return {
    $importChildren: (domNode, options) =>
      importDomChildrenWithRules(importState, domNode, options),
    $importOne: (domNode, options) => importDomNode(importState, domNode, options),
    captures: captures,
    get(configKey) {
      return getDomImportContextValue(configKey, importState.editor);
    },
    session: importState.session,
  };
}
function importDomChildrenWithRules(importState, domNode, options) {
  var overlayDispatch = options && options.rules ? options.rules.dispatch : undefined;
  if (overlayDispatch) {
    importState.overlays.push(overlayDispatch);
  }
  try {
    let runImport = () => importDomChildren(importState, domNode, options);
    return options && options.context
      ? withDOMImportContext(options.context, importState.editor)(runImport)
      : importDomChildren(importState, domNode, options);
  } finally {
    if (overlayDispatch) {
      importState.overlays.pop();
    }
  }
}
function importDomChildren(importState, domNode, options) {
  var onChild = options && options.$onChild,
    importedNodes = [];
  for (let childDomNode of Array.from(domNode.childNodes)) {
    var g = importDomNode(importState, childDomNode);
    for (let importedNode of g) {
      g = onChild ? onChild(importedNode) : importedNode;
      if (g != null) importedNodes.push(g);
    }
  }
  importState = options && options.$after ? options.$after(importedNodes) : importedNodes;
  return (options = options && options.schema)
    ? applyImportSchema(options, importState, domNode)
    : importState;
}
function importDomNode(importState, domNode, options) {
  var runImport = () => importDomNodeWithRules(importState, domNode);
  return options && options.context
    ? withDOMImportContext(options.context, importState.editor)(runImport)
    : importDomNodeWithRules(importState, domNode);
}
function collectMatchingImportRules(importState, indices) {
  var matchedGroups = [];
  for (let d = importState.overlays.length - 1; d >= 0; d--) {
    let dispatch = importState.overlays[d],
      indices2 = getMatchingRuleIndices(dispatch, indices);
    if (indices2.length > 0) {
      matchedGroups.push({
        dispatch: dispatch,
        indices: indices2,
      });
    }
  }
  indices = getMatchingRuleIndices(importState.dispatch, indices);
  if (indices.length > 0) {
    matchedGroups.push({
      dispatch: importState.dispatch,
      indices: indices,
    });
  }
  return matchedGroups;
}
function importDomNodeWithRules(importState, domNode) {
  var matchedGroups = collectMatchingImportRules(importState, domNode);
  if (matchedGroups.length === 0) return importDomChildNodes(importState, domNode);
  var groupIndex = 0,
    ruleIndex = 0,
    next = () => {
      for (; groupIndex < matchedGroups.length;) {
        let { dispatch: dispatch, indices: indices } = matchedGroups[groupIndex];
        for (; ruleIndex < indices.length;) {
          var rule = indices[ruleIndex++];
          rule = dispatch.rules[rule];
          var k = {};
          if (rule.predicate(domNode, k)) {
            k = createDomImportContext(
              importState,
              Object.keys(k).length === 0 ? EMPTY_IMPORT_CAPTURES : k
            );
            try {
              return rule.$import(k, domNode, next);
            } catch (error) {
              throw error;
            }
          }
        }
        groupIndex++;
        ruleIndex = 0;
      }
      return importDomChildNodes(importState, domNode);
    };
  return next();
}
function importDomChildNodes(importState, domNode) {
  if (domNode.childNodes.length === 0) return [];
  var importedNodes = [];
  for (let childDomNode of Array.from(domNode.childNodes)) {
    domNode = importDomNode(importState, childDomNode);
    for (let importedNode of domNode) importedNodes.push(importedNode);
  }
  return importedNodes;
}
function runDomImport(dispatch, editor, domRoot, session) {
  var overlayConfigs = session.get(domImportContextKey2);
  dispatch = {
    dispatch: dispatch,
    editor: editor,
    overlays: overlayConfigs.map((item) => item.dispatch),
    session: session,
  };
  return importDomChildren(dispatch, isDOMDocumentNode(domRoot) ? domRoot.body : domRoot, {
    schema: schema2,
  });
}
function runDomImportPreprocessors(preprocessors, domNode, session) {
  var index = preprocessors.length - 1,
    next = () => {
      for (; index >= 0;) {
        (0, preprocessors[index--])(domNode, session, next);
        break;
      }
    };
  next();
}
function createDomExportContextKey(description) {
  return Object.assign(
    createState(Symbol(description), {
      isEqual: undefined,
      parse: Boolean,
    }),
    {
      [DOM_EXPORT_CONTEXT_SYMBOL]: true,
    }
  );
}
function $getSessionDOMRenderConfig(editor = getActiveEditor()) {
  var runtime;
  return (runtime = (runtime = getExtensionDependencyByName(editor, "@lexical/html/DOM"))
    ? runtime.output.runtime
    : undefined)
    ? resolveSessionDomConfig(runtime)
    : getEditorDOMConfig(editor);
}
function $appendEditorNodesToElement(container, selection = null, editor = getActiveEditor()) {
  return withDOMExportContext(
    [[isExportDomContextKey, true]],
    editor
  )(() => {
    var rootNode = $getRoot(),
      domConfig = $getSessionDOMRenderConfig(editor),
      slotFrame = $getSelectionSlotFrame(selection),
      appendToContainer = container.append.bind(container);
    for (let childNode of ($isElementNode(slotFrame) ? slotFrame : rootNode).getChildren())
      $appendNodeToHTML(editor, childNode, appendToContainer, selection, domConfig);
    return container;
  });
}
export function $generateHtmlFromNodes(editor, selection = null) {
  if (!(typeof document !== "undefined" && typeof window !== "undefined")) {
    invariant(
      false,
      "To use $generateHtmlFromNodes in headless mode please initialize a headless browser implementation such as JSDom or use withDOM from @lexical/headless/dom before calling this function."
    );
  }
  if (getActiveEditorState() !== null && __S.Wr === null) {
    __S.Wr = editor;
  }
  devInvariant(
    __S.Wr === editor,
    "The given editor argument does not match $getEditor() in this context. Use editor.getEditorState().read(..., {editor}) if this cross-editor call is intentional."
  );
  return $appendEditorNodesToElement(
    getActiveEditorDocument().createElement("div"),
    selection,
    editor
  ).innerHTML;
}
function $appendNodeToHTML(
  editor,
  node,
  appendToParent,
  selection = null,
  domConfig = getEditorDOMConfig(editor)
) {
  var shouldInclude = domConfig.$shouldInclude(node, selection, editor),
    shouldExclude = domConfig.$shouldExclude(node, selection, editor),
    targetNode = node;
  if (selection !== null && $isTextNode(node)) {
    targetNode = $sliceSelectedTextNodeContent(selection, node);
  }
  var l = domConfig.$exportDOM(targetNode, editor),
    element = l.element,
    after = l.after,
    append = l.append,
    q = l.$getChildNodes;
  if (!element) return false;
  l = getActiveEditorDocument().createDocumentFragment();
  var t = q ? q() : $isElementNode(targetNode) ? targetNode.getChildren() : [],
    childSelection =
      shouldInclude && $isNodeSelection(selection) && $isElementNode(node) ? null : selection,
    appendToFragment = l.append.bind(l);
  q = null;
  for (let childNode of t) {
    if ((t = $appendNodeToHTML(editor, childNode, appendToFragment, childSelection, domConfig)))
      q = childNode;
    if (
      !shouldInclude &&
      t &&
      domConfig.$extractWithChild(node, childNode, selection, "html", editor)
    )
      shouldInclude = true;
  }
  if (shouldInclude && !shouldExclude) {
    if (isHTMLElement(element) || (isDOMNode(element) && element.nodeType === 11)) {
      if (append) append(l);
      else element.append(l);
      editor = element.lastChild;
      if (
        $isLineBreakNode(q) &&
        isHTMLElement(element) &&
        isBlockDomNode(element) &&
        editor !== null &&
        editor.nodeName === "BR"
      ) {
        editor = getActiveEditorDocument().createElement("br");
        editor.setAttribute("data-lexical-managed-linebreak", "true");
        element.append(editor);
      }
    }
    if (isDOMNode(element) && element.nodeType === 11) {
      if (after && (targetNode = after.call(targetNode, element))) {
        element.replaceChildren(targetNode);
      }
      appendToParent(element);
    } else {
      appendToParent(element);
      if (after && (appendToParent = after.call(targetNode, element))) {
        element.replaceWith(appendToParent);
      }
    }
  } else appendToParent(l);
  return shouldInclude;
}
function getConversionFunction(domNode, editor) {
  var c = editor._htmlConversions.get(domNode.nodeName.toLowerCase());
  editor = null;
  if (c !== undefined)
    for (let matcher of c) {
      c = matcher(domNode);
      if (c !== null && (editor === null || (editor.priority || 0) <= (c.priority || 0)))
        editor = c;
    }
  return editor !== null ? editor.conversion : null;
}
export function $createNodesFromDOM(
  domNode,
  editor,
  artificialNodes,
  hasBlockAncestor,
  forChildMap = new Map(),
  parentLexicalNode
) {
  var lexicalNodes = [];
  if (IGNORE_TAGS.has(domNode.nodeName)) return lexicalNodes;
  var lexicalNode = null,
    l = getConversionFunction(domNode, editor),
    m = l ? l(domNode) : null;
  l = null;
  if (m !== null) {
    l = m.after;
    let node = m.node;
    lexicalNode = Array.isArray(node) ? node[node.length - 1] : node;
    if (lexicalNode !== null) {
      for (var [, n] of forChildMap) {
        lexicalNode = n(lexicalNode, parentLexicalNode);
        if (!lexicalNode) break;
      }
      if (lexicalNode) {
        lexicalNodes.push(...(Array.isArray(node) ? node : [lexicalNode]));
      }
    }
    if (m.forChild != null) {
      forChildMap.set(domNode.nodeName, m.forChild);
    }
  }
  parentLexicalNode = domNode.childNodes;
  n = [];
  hasBlockAncestor =
    lexicalNode != null && shadowRoot(lexicalNode)
      ? false
      : (lexicalNode != null && $isBlockElementNode(lexicalNode)) || hasBlockAncestor;
  for (m = 0; m < parentLexicalNode.length; m++)
    n.push(
      ...$createNodesFromDOM(
        parentLexicalNode[m],
        editor,
        artificialNodes,
        hasBlockAncestor,
        new Map(forChildMap),
        lexicalNode
      )
    );
  if (l != null) {
    n = l(n);
  }
  if (isBlockDomNode(domNode)) {
    n = hasBlockAncestor
      ? wrapInlineNodesInBlocks(domNode, n, () => {
          var artificialNode__DO_NOT_USE = new ArtificialNode__DO_NOT_USE();
          artificialNodes.push(artificialNode__DO_NOT_USE);
          return artificialNode__DO_NOT_USE;
        })
      : wrapInlineNodesInBlocks(domNode, n, $createParagraphNode);
  }
  if (lexicalNode == null) {
    if (n.length > 0) for (let childNode of n) lexicalNodes.push(childNode);
    else if (isBlockDomNode(domNode) && isBetweenInlineDomNodes(domNode))
      lexicalNodes.push($createLineBreakNode());
  } else if ($isElementNode(lexicalNode)) lexicalNode.append(...n);
  return lexicalNodes;
}
function wrapInlineNodesInBlocks(domElement, nodes, createBlockNode) {
  domElement = domElement.style.textAlign;
  var wrappedNodes = [],
    inlineNodes = [];
  for (let h = 0; h < nodes.length; h++) {
    var node = nodes[h];
    if ($isBlockElementNode(node)) {
      if (domElement && !node.getFormat()) node.setFormat(domElement);
      wrappedNodes.push(node);
    } else {
      inlineNodes.push(node);
      if (h === nodes.length - 1 || (h < nodes.length - 1 && $isBlockElementNode(nodes[h + 1]))) {
        node = createBlockNode();
        node.setFormat(domElement);
        node.append(...inlineNodes);
        wrappedNodes.push(node);
        inlineNodes = [];
      }
    }
  }
  return wrappedNodes;
}
function isBetweenInlineDomNodes(domNode) {
  return domNode.nextSibling == null || domNode.previousSibling == null
    ? false
    : isInlineDomNode(domNode.nextSibling) && isInlineDomNode(domNode.previousSibling);
}
export function registerList(editor) {
  return mergeRegister(
    editor.registerCommand(
      INSERT_ORDERED_LIST_COMMAND,
      () => {
        $insertList("number");
        return true;
      },
      1
    ),
    editor.registerCommand(
      UPDATE_LIST_START_COMMAND,
      (payload) => {
        var newStart = payload.newStart;
        payload = $getNodeByKey(payload.listNodeKey);
        if (!$isListNode(payload)) return false;
        if (payload.getListType() === "number") {
          payload.setStart(newStart);
          updateChildrenListItemValue(payload);
        }
        return true;
      },
      1
    ),
    editor.registerCommand(
      INSERT_UNORDERED_LIST_COMMAND,
      () => {
        $insertList("bullet");
        return true;
      },
      1
    ),
    editor.registerCommand(
      REMOVE_LIST_COMMAND,
      () => {
        var selection = $getSelection();
        if ($isRangeSelection(selection)) {
          var c = new Set(),
            d = selection.getNodes(),
            f = getPointNode(selection.anchor);
          if (isSelectingEmptyListItem(f, d)) c.add($getTopListNode(f));
          else
            for (f = 0; f < d.length; f++) {
              var node = d[f];
              if ($isTextNode(node) || $isLineBreakNode(node) || $isDecoratorNode(node)) {
                var listItemNode;
                a: {
                  for (listItemNode = ListItemNode; node != null;) {
                    if (node instanceof listItemNode) {
                      listItemNode = node;
                      break a;
                    }
                    node = node.getParent();
                  }
                  listItemNode = null;
                }
                if (listItemNode != null) {
                  c.add($getTopListNode(listItemNode));
                }
              }
            }
          for (let listNode of c) {
            if ($getSlotHost(listNode) !== null) continue;
            c = listNode;
            d = $getAllListItems(listNode);
            for (let listItem of d) {
              d = $createParagraphNode()
                .setTextStyle(selection.style)
                .setTextFormat(selection.format);
              d.setFormat(listItem.getFormatType())
                .setIndent(listItem.getIndent())
                .setDirection(listItem.getDirection())
                .setStyle(listItem.getStyle());
              appendChildNodes(d, listItem.getChildren());
              c.insertAfter(d);
              c = d;
              if (listItem.__key === selection.anchor.key)
                $setPointFromCaret(
                  selection.anchor,
                  $normalizeCaret($getChildCaretAtIndex(d, selection.anchor.offset, "next"))
                );
              if (listItem.__key === selection.focus.key)
                $setPointFromCaret(
                  selection.focus,
                  $normalizeCaret($getChildCaretAtIndex(d, selection.focus.offset, "next"))
                );
              listItem.remove();
            }
            listNode.remove();
          }
        }
        return true;
      },
      1
    ),
    editor.registerCommand(INSERT_PARAGRAPH_COMMAND, () => $handleListInsertParagraph(), 1),
    editor.registerCommand(
      KEY_BACKSPACE_COMMAND,
      (event) => {
        var selection = $getSelection();
        if (!$isRangeSelection(selection) || !selection.isCollapsed()) return false;
        selection = selection.anchor;
        if (selection.offset !== 0) return false;
        for (selection = getPointNode(selection); !$isListItemNode(selection);) {
          if (selection.getPreviousSibling() !== null) return false;
          selection = selection.getParent();
          if (selection === null) return false;
        }
        return $isListItemNode(selection) && selection.collapseAtStart()
          ? (event.preventDefault(), true)
          : false;
      },
      -8
    ),
    registerNodeTransform(editor, ListItemNode, (listItemNode) => {
      var c = listItemNode.getFirstChild();
      if (c) {
        if ($isTextNode(c)) {
          var d = c.getStyle();
          c = c.getFormat();
          if (listItemNode.getTextStyle() !== d) {
            listItemNode.setTextStyle(d);
          }
          if (listItemNode.getTextFormat() !== c) {
            listItemNode.setTextFormat(c);
          }
        }
      } else {
        d = $getSelection();
        if (
          $isRangeSelection(d) &&
          (d.style !== listItemNode.getTextStyle() || d.format !== listItemNode.getTextFormat()) &&
          d.isCollapsed() &&
          listItemNode.is(getPointNode(d.anchor))
        )
          listItemNode.setTextStyle(d.style).setTextFormat(d.format);
      }
    }),
    registerNodeTransform(editor, TextNode, (textNode) => {
      var parent = textNode.getParent();
      if ($isListItemNode(parent) && textNode.is(parent.getFirstChild())) {
        let style = textNode.getStyle();
        textNode = textNode.getFormat();
        if (!(style === parent.getTextStyle() && textNode === parent.getTextFormat())) {
          parent.setTextStyle(style).setTextFormat(textNode);
        }
      }
    })
  );
}
function $getTopListNode(listItem) {
  var parent = listItem.getParent();
  if (!$isListNode(parent)) {
    invariant(false, "A ListItemNode must have a ListNode for a parent.");
  }
  for (listItem = parent; parent !== null;) {
    parent = parent.getParent();
    if ($isListNode(parent)) listItem = parent;
  }
  return listItem;
}
function $getAllListItems(listNode) {
  var listItems = [];
  listNode = listNode.getChildren().filter($isListItemNode);
  for (let c = 0; c < listNode.length; c++) {
    let listItem = listNode[c],
      firstChild = listItem.getFirstChild();
    if ($isListNode(firstChild)) {
      listItems = listItems.concat($getAllListItems(firstChild));
    } else {
      listItems.push(listItem);
    }
  }
  return listItems;
}
function $isNestedListNode(node) {
  return $isListItemNode(node) && $isListNode(node.getFirstChild());
}
function $removeHighestEmptyListParent(node) {
  for (; node.getNextSibling() == null && node.getPreviousSibling() == null;) {
    let parent = node.getParent();
    if (parent == null || (!$isListItemNode(parent) && !$isListNode(parent))) break;
    node = parent;
  }
  node.remove();
}
function parseFiniteNumber2(value, fallback) {
  if (typeof value === "number") return Number.isFinite(value) ? value : fallback;
  if (typeof value !== "string" || !FINITE_NUMBER_REGEX.test(value)) return fallback;
  value = Number(value);
  return Number.isFinite(value) ? value : fallback;
}
function afterCloneFrom2(clone, source) {
  clone.__listType = source.__listType;
  clone.__start = source.__start;
  clone.JSC$7757___tag = source.JSC$7757___tag;
}
function afterCloneFrom3(clone, source) {
  clone.__checked = source.__checked;
  clone.JSC$7767___value = source.JSC$7767___value;
}
function setListThemeClasses(dom, theme, listNode) {
  var classesToAdd = [],
    classesToRemove = [],
    listTheme = theme.list;
  if (listTheme !== undefined) {
    theme = listTheme[`${listNode.JSC$7757___tag}Depth`] || [];
    for (var depth = 1, parent = listNode.getParent(); parent != null;) {
      if ($isListItemNode(parent)) {
        parent = parent.getParent();
        if ($isListNode(parent)) {
          depth++;
          parent = parent.getParent();
          continue;
        }
        invariant(false, "A ListItemNode must have a ListNode for a parent.");
      }
      break;
    }
    --depth;
    parent = depth % theme.length;
    let depthClassName = theme[parent],
      tagClassName = listTheme[listNode.JSC$7757___tag];
    let nested = listTheme.nested;
    listTheme = listTheme.checklist;
    if (nested !== undefined && nested.list) var nestedListClasses = nested.list;
    if (tagClassName !== undefined) {
      classesToAdd.push(tagClassName);
    }
    if (listTheme !== undefined && listNode.__listType === "check") {
      classesToAdd.push(listTheme);
    }
    if (depthClassName !== undefined)
      for (
        classesToAdd.push(...normalizeClassNames(depthClassName)), listNode = 0;
        listNode < theme.length;
        listNode++
      ) {
        if (listNode !== parent) classesToRemove.push(...normalizeClassNames(theme[listNode]));
      }
    if (nestedListClasses !== undefined) {
      nestedListClasses = normalizeClassNames(nestedListClasses);
      if (depth > 1) {
        classesToAdd.push(...nestedListClasses);
      } else {
        classesToRemove.push(...nestedListClasses);
      }
    }
  }
  if (classesToRemove.length > 0) {
    removeClassNamesFromElement(dom, ...classesToRemove);
  }
  if (classesToAdd.length > 0) {
    addClassNamesToElement(dom, ...classesToAdd);
  }
}
function normalizeListChildren(children, node) {
  var createListItemNode = node.createListItemNode.bind(node),
    normalizedChildren = [];
  for (node = 0; node < children.length; node++) {
    var child = children[node];
    if ($isListItemNode(child)) {
      normalizedChildren.push(child);
      child = child.getChildren();
      if (child.length > 1) {
        child.forEach((item) => {
          if ($isListNode(item)) {
            normalizedChildren.push(createListItemNode().append(item));
          }
        });
      }
    } else {
      normalizedChildren.push(createListItemNode().append(child));
    }
  }
  return normalizedChildren;
}
function isDomChecklist(element) {
  if (
    element.getAttribute("__lexicallisttype") === "check" ||
    element.classList.contains("contains-task-list") ||
    element.getAttribute("data-is-checklist") === "1"
  )
    return true;
  for (let child of element.childNodes)
    if (isHTMLElement(child) && child.hasAttribute("aria-checked")) return true;
  return false;
}
function conversion3(domNode) {
  var node =
    isHTMLElement(domNode) && domNode.nodeName.toLowerCase() === "ol"
      ? $createListNode("number", domNode.start)
      : isDomChecklist(domNode)
        ? $createListNode("check")
        : $createListNode("bullet");
  setNodeDirectionFromDOM(node, domNode);
  return {
    after: (children) => normalizeListChildren(children, node),
    node: node,
  };
}
export function $createListNode(listType = "number", start = 1) {
  return $applyNodeReplacement(new ListNode(listType, start));
}
export function $isListNode(node) {
  return node instanceof ListNode;
}
function createListSelectionPreserver(parent, nodes) {
  var selection = $getSelection();
  if (!$isRangeSelection(selection)) return null;
  var key = parent.getKey(),
    indexWithinParent = getIndexWithinParent(nodes[0]),
    pointsToPreserve = [selection.anchor, selection.focus]
      .filter((item) => item.type === "element" && item.key === key)
      .map((point) => ({
        offset: point.offset,
        point: point,
      }));
  return pointsToPreserve.length === 0
    ? null
    : () => {
        for (let { point: point, offset: offset } of pointsToPreserve)
          if (offset <= indexWithinParent) point.set(key, offset, "element");
          else if (offset < indexWithinParent + nodes.length) {
            let node = nodes[offset - indexWithinParent - 1];
            point.set(node.getKey(), getChildrenSize(node), "element");
          } else point.set(key, offset - nodes.length + 1, "element");
      };
}
function updateListItemDom(node, prevNode, dom, config) {
  var parent = node.getParent();
  if (
    !$isListNode(parent) ||
    parent.getListType() !== "check" ||
    $isListNode(node.getFirstChild())
  ) {
    dom.removeAttribute("role");
    dom.removeAttribute("tabIndex");
    dom.removeAttribute("aria-checked");
  } else {
    dom.setAttribute("role", "checkbox");
    dom.setAttribute("tabIndex", "-1");
    dom.setAttribute("aria-checked", node.getChecked() ? "true" : "false");
  }
  dom.value = node.JSC$7767___value;
  setListItemThemeClasses(dom, config.theme, node);
  config = prevNode ? prevNode.__style : "";
  parent = node.__style;
  if (config !== parent) {
    setDOMStyleFromCSS(dom.style, parent, config);
  }
  config = node.__textStyle;
  node = prevNode ? prevNode.__textStyle : "";
  if (prevNode === null || node !== config) {
    prevNode = getStyleObjectFromCSS(config);
    for (let styleProp in prevNode)
      dom.style.setProperty(`--listitem-marker-${styleProp}`, prevNode[styleProp]);
    if (node !== "")
      for (let prevStyleProp in getStyleObjectFromCSS(node)) {
        if (!(prevStyleProp in prevNode))
          dom.style.removeProperty(`--listitem-marker-${prevStyleProp}`);
      }
  }
}
function setListItemThemeClasses(dom, theme, node) {
  var listTheme = theme.list;
  if (listTheme) {
    var listitem = listTheme.listitem;
    theme = listTheme.nested && listTheme.nested.listitem;
    var isChecklist = node.getParent();
    isChecklist = $isListNode(isChecklist) && isChecklist.getListType() === "check";
    var checked = node.getChecked();
    node = node.getChildren().some((item) => $isListNode(item));
    var classNames = [];
    if (listTheme.listitemChecked !== undefined) {
      classNames.push(listTheme.listitemChecked);
    }
    if (listTheme.listitemUnchecked !== undefined) {
      classNames.push(listTheme.listitemUnchecked);
    }
    if (theme !== undefined) {
      classNames.push(...normalizeClassNames(theme));
    }
    if (classNames.length > 0) {
      removeClassNamesFromElement(dom, ...classNames);
    }
    classNames = [];
    if (listitem !== undefined) {
      classNames.push(...normalizeClassNames(listitem));
    }
    if (isChecklist) {
      listTheme = checked ? listTheme.listitemChecked : listTheme.listitemUnchecked;
      if (listTheme !== undefined) {
        classNames.push(listTheme);
      }
    }
    if (theme !== undefined && node) {
      classNames.push(...normalizeClassNames(theme));
    }
    if (classNames.length > 0) {
      addClassNamesToElement(dom, ...classNames);
    }
  }
}
function conversion9(domNode) {
  if (domNode.classList.contains("task-list-item"))
    for (var node of domNode.children)
      if (node.tagName === "INPUT") return $convertCheckboxInputToListItem(node);
  if (domNode.classList.contains("joplin-checkbox"))
    for (let child of domNode.children)
      if (
        child.classList.contains("checkbox-wrapper") &&
        child.children.length > 0 &&
        child.children[0].tagName === "INPUT"
      )
        return $convertCheckboxInputToListItem(child.children[0]);
  node = domNode.getAttribute("aria-checked");
  node = $createListItemNode(node === "true" ? true : node === "false" ? false : undefined);
  $setFormatFromDOM(node, domNode);
  return {
    after: unwrapSingleParagraphInListItem.bind(null, node),
    node: setNodeDirectionFromDOM(node, domNode),
  };
}
function $convertCheckboxInputToListItem(node) {
  if (node.getAttribute("type") !== "checkbox")
    return {
      node: null,
    };
  node = node.hasAttribute("checked");
  node = $createListItemNode(node);
  return {
    after: unwrapSingleParagraphInListItem.bind(null, node),
    node: node,
  };
}
function unwrapSingleParagraphInListItem(listItemNode, children) {
  var firstChild = children[0];
  return children.length === 1 &&
    $isParagraphNode(firstChild) &&
    !listItemNode.getFormatType() &&
    firstChild.getFormatType()
    ? (listItemNode.setFormat(firstChild.getFormatType()), firstChild.getChildren())
    : children;
}
export function $createListItemNode(checked) {
  return $applyNodeReplacement(new ListItemNode(undefined, checked));
}
export function $isListItemNode(node) {
  return node instanceof ListItemNode;
}
function isSelectingEmptyListItem(anchorNode, nodes) {
  return (
    $isListItemNode(anchorNode) &&
    (nodes.length === 0 ||
      (nodes.length === 1 && anchorNode.is(nodes[0]) && getChildrenSize(anchorNode) === 0))
  );
}
function $createOrCopyListNode(node, listType) {
  return $isListNode(node) ? $copyNode(node).setListType(listType) : $createListNode(listType);
}
function $insertList(listType) {
  var selection = $getSelection();
  if (selection !== null) {
    var nodes = selection.getNodes();
    if ($isRangeSelection(selection)) {
      [selection] = selection.getStartEndPoints();
      selection = getPointNode(selection);
      var parent = selection.getParent();
      if (shadowRoot(selection)) {
        if ((nodes = selection.getFirstChild())) nodes = nodes.selectStart().getNodes();
        else {
          nodes = $createParagraphNode();
          selection.append(nodes);
          nodes = nodes.select().getNodes();
        }
      } else if (isSelectingEmptyListItem(selection, nodes)) {
        if (shadowRoot(parent)) {
          listType = $createListNode(listType);
          selection.replace(listType);
          nodes = $createListItemNode();
          if ($isElementNode(selection)) {
            nodes.setFormat(selection.getFormatType());
            nodes.setIndent(selection.getIndent());
          }
          listType.append(nodes);
        } else {
          if ($isListItemNode(selection)) {
            nodes = getParentOrThrow(selection);
            if ($getSlotHost(nodes) === null) {
              listType = $createOrCopyListNode(nodes, listType);
              appendChildNodes(listType, nodes.getChildren());
              nodes.replace(listType);
            }
          }
        }
        return;
      }
    }
    selection = new Set();
    for (parent = 0; parent < nodes.length; parent++) {
      var node = nodes[parent];
      if (
        $isElementNode(node) &&
        node.isEmpty() &&
        !$isListItemNode(node) &&
        $getSlotHost(node) === null &&
        !selection.has(node.getKey())
      ) {
        $wrapBlockInList(node, listType);
        continue;
      }
      for (
        node =
          $isTextNode(node) || $isLineBreakNode(node) || $isDecoratorNode(node)
            ? node.getParent()
            : $isListItemNode(node) && node.isEmpty()
              ? node
              : null;
        node != null;
      ) {
        let key = node.getKey();
        if ($isListNode(node)) {
          if (!selection.has(key) && $getSlotHost(node) === null) {
            var listNode = $createOrCopyListNode(node, listType);
            appendChildNodes(listNode, node.getChildren());
            node.replace(listNode);
            selection.add(key);
          }
          break;
        } else {
          listNode = node.getParent();
          if (shadowRoot(listNode) && !selection.has(key)) {
            selection.add(key);
            $wrapBlockInList(node, listType);
            break;
          }
          node = listNode;
        }
      }
    }
  }
}
function appendChildNodes(parent, children) {
  parent.splice(getChildrenSize(parent), 0, children);
}
function $wrapBlockInList(node, listType) {
  if (!$isListNode(node)) {
    var previousSibling = node.getPreviousSibling(),
      nextSibling = node.getNextSibling(),
      listItemNode = $createListItemNode();
    appendChildNodes(listItemNode, node.getChildren());
    if ($isListNode(previousSibling) && listType === previousSibling.getListType()) {
      previousSibling.append(listItemNode);
      if ($isListNode(nextSibling) && listType === nextSibling.getListType()) {
        appendChildNodes(previousSibling, nextSibling.getChildren());
        nextSibling.remove();
      }
      nextSibling = previousSibling;
    } else {
      if ($isListNode(nextSibling) && listType === nextSibling.getListType()) {
        listType = nextSibling.getFirstChild();
        if (listType === null) {
          invariant(false, "Expected node %s to have a first child.", nextSibling.__key);
        }
        listType.insertBefore(listItemNode);
      } else {
        nextSibling = $createListNode(listType);
        nextSibling.append(listItemNode);
        node.replace(nextSibling);
      }
    }
    listItemNode.setFormat(node.getFormatType());
    listItemNode.setIndent(node.getIndent());
    listType = $getSelection();
    if ($isRangeSelection(listType)) {
      if (nextSibling.getKey() === listType.anchor.key) {
        listType.anchor.set(listItemNode.getKey(), listType.anchor.offset, "element");
      }
      if (nextSibling.getKey() === listType.focus.key) {
        listType.focus.set(listItemNode.getKey(), listType.focus.offset, "element");
      }
    }
    node.remove();
  }
}
function mergeLists(targetList, sourceList, c) {
  mergeNestedLists($getLastChildNode(targetList), sourceList.getFirstChild(), c);
  c = sourceList.getChildren();
  if (c.length > 0) {
    targetList.append(...c);
  }
  sourceList.remove();
}
function mergeNestedLists(targetItem, sourceItem, c = false) {
  if (
    targetItem &&
    sourceItem &&
    $isNestedListNode(targetItem) &&
    $isNestedListNode(sourceItem) &&
    (!c || (getChildrenSize(targetItem) === 1 && getChildrenSize(sourceItem) === 1)) &&
    targetItem.getFirstChild().getListType() === sourceItem.getFirstChild().getListType()
  ) {
    mergeLists(targetItem.getFirstChild(), sourceItem.getFirstChild(), c);
    if (c) {
      ElementNode.prototype.remove.call(sourceItem);
    } else {
      sourceItem.remove();
    }
  }
}
function updateChildrenListItemValue(listNode) {
  var isNotChecklist = listNode.getListType() !== "check",
    value = listNode.JSC$7757_getStart();
  for (let child of listNode.getChildren()) {
    if ($isListItemNode(child)) {
      if (child.getValue() !== value) child.setValue(value);
      if (isNotChecklist && child.getLatest().__checked != null) child.setChecked(undefined);
      if (!$isListNode(child.getFirstChild())) value++;
    }
  }
}
function $handleOutdent(listItem) {
  if (!$isNestedListNode(listItem)) {
    var parentList = listItem.getParent(),
      parentListItem = parentList ? parentList.getParent() : undefined,
      grandparentList = parentListItem ? parentListItem.getParent() : undefined;
    if (
      $isListNode(grandparentList) &&
      $isListItemNode(parentListItem) &&
      $isListNode(parentList)
    ) {
      grandparentList = parentList ? parentList.getFirstChild() : undefined;
      var lastChild = parentList ? $getLastChildNode(parentList) : undefined;
      if (listItem.is(grandparentList)) {
        parentListItem.insertBefore(listItem);
        if (parentList.isEmpty()) parentListItem.remove();
      } else if (listItem.is(lastChild)) {
        parentListItem.insertAfter(listItem);
        if (parentList.isEmpty()) parentListItem.remove();
      } else {
        grandparentList = $copyNode(listItem);
        let previousList = $copyNode(parentList);
        grandparentList.append(previousList);
        collectSiblingNodes(listItem.getPreviousSibling(), "previous")
          .reverse()
          .forEach((item) => previousList.append(item));
        lastChild = $copyNode(listItem);
        parentList = $copyNode(parentList);
        lastChild.append(parentList);
        appendChildNodes(parentList, getNextSiblings(listItem));
        parentListItem.insertBefore(grandparentList);
        parentListItem.insertAfter(lastChild);
        parentListItem.replace(listItem);
      }
    }
  }
}
function $handleListInsertParagraph() {
  var selection = $getSelection();
  if (!$isRangeSelection(selection) || !selection.isCollapsed()) return false;
  var anchorNode = getPointNode(selection.anchor),
    emptyListItem = null;
  if ($isListItemNode(anchorNode) && getChildrenSize(anchorNode) === 0) {
    emptyListItem = anchorNode;
  } else {
    if ($isTextNode(anchorNode)) {
      anchorNode = anchorNode.getParent();
      if (
        $isListItemNode(anchorNode) &&
        anchorNode
          .getChildren()
          .every((item) => $isTextNode(item) && item.getTextContent().trim() === "")
      ) {
        emptyListItem = anchorNode;
      }
    }
  }
  if (emptyListItem === null) return false;
  var topListNode = $getTopListNode(emptyListItem),
    listNode = emptyListItem.getParent();
  invariant($isListNode(listNode), "A ListItemNode must have a ListNode for a parent.");
  var parent = listNode.getParent();
  if (shadowRoot(parent)) {
    anchorNode = $createParagraphNode();
    topListNode.insertAfter(anchorNode);
  } else if ($isListItemNode(parent)) {
    anchorNode = $copyNode(parent);
    parent.insertAfter(anchorNode);
  } else return false;
  anchorNode.setTextStyle(selection.style).setTextFormat(selection.format).select();
  selection = getNextSiblings(emptyListItem);
  if (selection.length > 0) {
    listNode = $copyNode(listNode).setStart(1);
    if ($isListItemNode(anchorNode)) {
      topListNode = $copyNode(anchorNode);
      topListNode.append(listNode);
      anchorNode.insertAfter(topListNode);
    } else {
      anchorNode.insertAfter(listNode);
    }
    listNode.append(...selection);
  }
  $removeHighestEmptyListParent(emptyListItem);
  return true;
}
function queryMsoListIgnoreSpan(element) {
  return element.querySelector('span[data-mso-list="Ignore"]');
}
export function createLexicalComposerContext(theme) {
  return {
    getTheme: function () {
      return theme != null ? theme : null;
    },
  };
}
export function useLexicalComposerContext() {
  var context = React.useContext(LexicalComposerContext);
  if (context == null) {
    invariant(
      false,
      "LexicalComposerContext.useLexicalComposerContext: cannot find a LexicalComposerContext"
    );
  }
  return context;
}
export function safeAttrPrefix(templateStrings) {
  templateStrings = templateStrings[0].toLowerCase();
  return new SafeAttributePrefix(secretToken, templateStrings);
}
export function htmlFragment(templateStrings) {
  return document
    .createRange()
    .createContextualFragment(unwrapHtml(createHtmlInternal(templateStrings[0])));
}
export function safeStyleRule(templateStrings, ...values) {
  var cssText = templateStrings[0];
  for (let index = 0; index < templateStrings.length - 1; index++) {
    cssText += String(values[index]);
    cssText += templateStrings[index + 1];
  }
  templateStrings = document.implementation.createHTMLDocument("");
  values = templateStrings.createElement("style");
  templateStrings.head.appendChild(values);
  templateStrings = values.sheet;
  templateStrings.insertRule(cssText, 0);
  if (
    templateStrings.cssRules.length === 1 &&
    ((cssText = templateStrings.cssRules[0]), cssText instanceof CSSStyleRule)
  )
    return createStyleSheetInternal(cssText.cssText.replace(/</g, "\\3C "));
}
export function concatStyleSheets(styleSheets) {
  return createStyleSheetInternal(styleSheets.map(unwrapStyleSheet).join(""));
}
function htmlEscape(text, options) {
  if (isHtml(text)) return text;
  text = htmlEscapeToString(String(text));
  if (options?.preserveSpaces) {
    text = text.replace(/(^|[\r\n\t ]) /g, "$1&#160;");
  }
  if (options?.preserveNewlines) {
    text = text.replace(/(\r\n|\n|\r)/g, "<br>");
  }
  if (options?.preserveTabs) {
    text = text.replace(/(\t+)/g, '<span style="white-space:pre">$1</span>');
  }
  return createHtmlInternal(text);
}
export function scriptToHtml(script, options) {
  script = unwrapScript(script).toString();
  var scriptTag = "<script";
  if (options?.id) {
    scriptTag += ` id="${htmlEscapeToString(options.id)}"`;
  }
  if (options?.nonce) {
    scriptTag += ` nonce="${htmlEscapeToString(options.nonce)}"`;
  }
  if (options?.type) {
    scriptTag += ` type="${htmlEscapeToString(options.type)}"`;
  }
  if (options?.defer) {
    scriptTag += " defer";
  }
  return createHtmlInternal(scriptTag + `>${script}\u003C/script>`);
}
function htmlEscapeToString(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
export function concatHtmls(htmls) {
  return joinHtmls("", htmls);
}
function joinHtmls(separator, values) {
  separator = htmlEscape(separator);
  return createHtmlInternal(
    values.map((item) => unwrapHtml(htmlEscape(item))).join(unwrapHtml(separator).toString())
  );
}
export function doctypeHtml() {
  return createHtmlInternal("<!DOCTYPE html>");
}
export function serializeFragmentToHtml(fragment, container) {
  container.appendChild(fragment);
  fragment = new XMLSerializer().serializeToString(container);
  fragment = fragment.slice(fragment.indexOf(">") + 1, fragment.lastIndexOf("</"));
  return createHtmlInternal(fragment);
}
function verifyTagName(tagName) {
  if (!VALID_HTML_NAME_RE.test(tagName)) throw Error("");
  if (DISALLOWED_TAG_NAMES.indexOf(tagName.toUpperCase()) !== -1) throw Error("");
}
function serializeSafeAttributes(attributes) {
  var result = "",
    attributeNames = Object.keys(attributes);
  for (let index = 0; index < attributeNames.length; index++) {
    var attributeName = attributeNames[index],
      value = attributes[attributeName];
    if (!VALID_HTML_NAME_RE.test(attributeName)) throw Error("");
    if (value !== undefined && value !== null) {
      if (/^on./i.test(attributeName)) throw Error("");
      if (URL_ATTRIBUTES.indexOf(attributeName.toLowerCase()) !== -1) {
        value = isUrl(value)
          ? value.toString()
          : sanitizeJavaScriptUrl(String(value)) || "about:invalid#zClosurez";
      }
      value = `${attributeName}="${htmlEscape(String(value))}"`;
      result += " " + value;
    }
  }
  return result;
}
function tryParseSafeUrl(value) {
  try {
    return new URL(value, window.document.baseURI);
  } catch (error) {
    return new URL("about:invalid");
  }
}
function parseHtmlToBodyFragment(html, doc) {
  var range = doc.createRange();
  range.selectNode(doc.body);
  html = createHtmlInternal(html);
  return rangeCreateContextualFragment(range, html);
}
function getSafeElementTagName(element) {
  element = element.nodeName;
  return typeof element === "string" ? element : "FORM";
}
function isElementOrClobberedNode(node) {
  node = node.nodeType;
  return node === 1 || typeof node !== "number";
}
function getAttributePolicy(JSC$7839_sanitizerTable, attributeName, elementName) {
  elementName = JSC$7839_sanitizerTable.elementPolicies.get(elementName);
  return elementName?.has(attributeName)
    ? elementName.get(attributeName)
    : JSC$7839_sanitizerTable.allowedGlobalAttributes.has(attributeName)
      ? {
          policyAction: 1,
        }
      : (elementName = JSC$7839_sanitizerTable.globalAttributePolicies.get(attributeName))
        ? elementName
        : JSC$7839_sanitizerTable.globallyAllowedAttributePrefixes &&
            [...JSC$7839_sanitizerTable.globallyAllowedAttributePrefixes].some(
              (item) => attributeName.indexOf(item) === 0
            )
          ? {
              policyAction: 1,
            }
          : {
              policyAction: 0,
            };
}
function sanitizeHtmlInternal(sanitizer, html, doc) {
  html = parseHtmlToBodyFragment(html, doc);
  html = document.createTreeWalker(html, 5, (node) => {
    if (node.nodeType === 3) node = 1;
    else if (isElementOrClobberedNode(node)) {
      node = getSafeElementTagName(node);
      if (node === null) node = 2;
      else {
        var JSC$7839_sanitizerTable = sanitizer.JSC$7839_sanitizerTable;
        node =
          node !== "FORM" &&
          (JSC$7839_sanitizerTable.allowedElements.has(node) ||
            JSC$7839_sanitizerTable.elementPolicies.has(node))
            ? 1
            : 2;
      }
    } else node = 2;
    return node;
  });
  for (
    var currentNode = html.nextNode(),
      documentFragment = doc.createDocumentFragment(),
      targetParent = documentFragment;
    currentNode !== null;
  ) {
    let sanitizedNode;
    if (currentNode.nodeType === 3) {
      if (sanitizer.styleElementSanitizer && targetParent.nodeName === "STYLE") {
        currentNode = sanitizer.styleElementSanitizer(currentNode.data);
        sanitizedNode = sanitizer.createTextNode(currentNode);
      } else sanitizedNode = sanitizer.createTextNode(currentNode.data);
    } else if (isElementOrClobberedNode(currentNode))
      sanitizedNode = sanitizeElement(sanitizer, currentNode, doc);
    else throw Error("");
    targetParent.appendChild(sanitizedNode);
    if ((currentNode = html.firstChild())) targetParent = sanitizedNode;
    else
      for (; !(currentNode = html.nextSibling()) && (currentNode = html.parentNode());)
        targetParent = targetParent.parentNode;
  }
  return documentFragment;
}
export function sanitizeToFragment(sanitizer, html) {
  var doc = document.implementation.createHTMLDocument("");
  if (sanitizer.styleElementSanitizer && sanitizer.styleAttributeSanitizer) {
    var wrapper = document.createElement("safevalues-with-css");
    let shadow = wrapper.attachShadow({
      mode: "closed",
    });
    sanitizer = sanitizeHtmlInternal(sanitizer, html, doc);
    html = document.createElement("style");
    html.textContent =
      ":host{display:inline-block;clip-path:inset(0);overflow:hidden;vertical-align:top;text-decoration:inherit}";
    html.id = "safevalues-internal-style";
    shadow.appendChild(html);
    shadow.appendChild(sanitizer);
    doc = doc.createDocumentFragment();
    doc.appendChild(wrapper);
    wrapper = doc;
  } else wrapper = sanitizeHtmlInternal(sanitizer, html, doc);
  return wrapper;
}
function sanitizeElement(sanitizer, dirtyElement, doc) {
  var elementName = getSafeElementTagName(dirtyElement);
  doc = doc.createElement(elementName);
  dirtyElement = dirtyElement.attributes;
  for (let { name: attributeName, value: value } of dirtyElement) {
    var policy = getAttributePolicy(sanitizer.JSC$7839_sanitizerTable, attributeName, elementName),
      conditionsMet;
    a: {
      if ((conditionsMet = policy.conditions))
        for (let [conditionAttrName, allowedValues] of conditionsMet) {
          conditionsMet = allowedValues;
          var attrValue = dirtyElement.getNamedItem(conditionAttrName)?.value;
          if (attrValue && !conditionsMet.has(attrValue)) {
            conditionsMet = false;
            break a;
          }
        }
      conditionsMet = true;
    }
    if (conditionsMet)
      switch (policy.policyAction) {
        case 1:
          setElementAttribute2(doc, attributeName, value);
          break;
        case 2:
          throw Error();
        case 3:
          setElementAttribute2(doc, attributeName, value.toLowerCase());
          break;
        case 4:
          if (sanitizer.styleAttributeSanitizer) {
            policy = sanitizer.styleAttributeSanitizer(value);
            setElementAttribute2(doc, attributeName, policy);
          } else setElementAttribute2(doc, attributeName, value);
          break;
        case 5:
          if (sanitizer.JSC$7839_resourceUrlPolicy) {
            policy = {
              type: 2,
              attributeName: attributeName,
              elementName: elementName,
            };
            conditionsMet = tryParseSafeUrl(value);
            if ((policy = sanitizer.JSC$7839_resourceUrlPolicy(conditionsMet, policy)))
              setElementAttribute2(doc, attributeName, policy.toString());
          } else setElementAttribute2(doc, attributeName, value);
          break;
        case 6:
          if (sanitizer.JSC$7839_resourceUrlPolicy) {
            policy = {
              type: 2,
              attributeName: attributeName,
              elementName: elementName,
            };
            attrValue = [];
            for (let rawPart of value.split(",")) {
              let [url, descriptor] = rawPart.trim().split(/\s+/, 2);
              attrValue.push({
                url: url,
                descriptor: descriptor,
              });
            }
            conditionsMet = {
              parts: [],
            };
            for (let part of attrValue) {
              attrValue = tryParseSafeUrl(part.url);
              if ((attrValue = sanitizer.JSC$7839_resourceUrlPolicy(attrValue, policy)))
                conditionsMet.parts.push({
                  url: attrValue.toString(),
                  descriptor: part.descriptor,
                });
            }
            setElementAttribute2(doc, attributeName, serializeSrcsetParts(conditionsMet));
          } else setElementAttribute2(doc, attributeName, value);
          break;
        case 7:
          policy = value;
          if (sanitizer.JSC$7839_navigationUrlPolicy) {
            policy = {
              type: 2,
              attributeName: attributeName,
              elementName: elementName,
            };
            conditionsMet = tryParseSafeUrl(value);
            policy = sanitizer.JSC$7839_navigationUrlPolicy(conditionsMet, policy);
            if (policy === null) break;
            policy = policy.toString();
          }
          conditionsMet = extractScheme(policy);
          policy =
            conditionsMet !== undefined &&
            SAFE_URL_SCHEMES.indexOf(conditionsMet.toLowerCase()) !== -1
              ? policy
              : "about:invalid#zClosurez";
          setElementAttribute2(doc, attributeName, policy);
      }
  }
  return doc;
}
function setElementAttribute2(element, attributeName, value) {
  element.setAttribute(attributeName, value);
}
function serializeSrcsetParts(srcset) {
  return srcset.parts
    .map((part) => {
      var descriptor = part.descriptor;
      return `${part.url}${descriptor ? ` ${descriptor}` : ""}`;
    })
    .join(" , ");
}
function sanitizeHtmlAssertUnchanged(html) {
  return defaultHtmlSanitizer.sanitize(html);
}
export function sanitizeHtmlToFragment(html) {
  return sanitizeToFragment(defaultHtmlSanitizer, html);
}
export function allowCustomSvgElement(builder, elementName) {
  var allowedAttributes = ALLOWED_SVG_ATTRIBUTES,
    set = new Set(builder.JSC$7842_sanitizerTable.allowedElements),
    map = new Map(builder.JSC$7842_sanitizerTable.elementPolicies),
    attrPolicies = (elementName = elementName.toUpperCase());
  if (
    FORBIDDEN_CUSTOM_ELEMENTS.has(attrPolicies.toUpperCase()) ||
    !/^[a-z][-_.a-z0-9]*-[-_.a-z0-9]*$/i.test(attrPolicies)
  )
    throw Error(`Element: ${elementName} is not a custom element`);
  if (allowedAttributes) {
    attrPolicies = new Map();
    for (let attrName of allowedAttributes)
      attrPolicies.set(attrName.toLowerCase(), {
        policyAction: 1,
      });
    map.set(elementName, attrPolicies);
  } else set.add(elementName);
  builder.JSC$7842_sanitizerTable = new SanitizerTable(
    set,
    map,
    builder.JSC$7842_sanitizerTable.allowedGlobalAttributes,
    builder.JSC$7842_sanitizerTable.globalAttributePolicies,
    builder.JSC$7842_sanitizerTable.globallyAllowedAttributePrefixes
  );
  return builder;
}
export function allowStyleAttributes(builder) {
  var map = new Map(builder.JSC$7842_sanitizerTable.globalAttributePolicies);
  map.set("style", {
    policyAction: 4,
  });
  builder.JSC$7842_sanitizerTable = new SanitizerTable(
    builder.JSC$7842_sanitizerTable.allowedElements,
    builder.JSC$7842_sanitizerTable.elementPolicies,
    builder.JSC$7842_sanitizerTable.allowedGlobalAttributes,
    map,
    builder.JSC$7842_sanitizerTable.globallyAllowedAttributePrefixes
  );
  return builder;
}
export function allowClassAttributes(builder) {
  var set = new Set(builder.JSC$7842_sanitizerTable.allowedGlobalAttributes);
  set.add("class");
  builder.JSC$7842_sanitizerTable = new SanitizerTable(
    builder.JSC$7842_sanitizerTable.allowedElements,
    builder.JSC$7842_sanitizerTable.elementPolicies,
    set,
    builder.JSC$7842_sanitizerTable.globalAttributePolicies,
    builder.JSC$7842_sanitizerTable.globallyAllowedAttributePrefixes
  );
  return builder;
}
function splitResourceUrl(url) {
  var parts = url.split(/[?#]/),
    params = /[?]/.test(url) ? "?" + parts[1] : "";
  return {
    urlPath: parts[0],
    params: params,
    fragment: /[#]/.test(url) ? "#" + (params ? parts[2] : parts[1]) : "",
  };
}
export function trustedResourceUrl(templateStrings, ...args) {
  if (args.length === 0) return createResourceUrl(templateStrings[0]);
  var url = templateStrings[0];
  for (let index = 0; index < args.length; index++)
    url += encodeURIComponent(args[index]) + templateStrings[index + 1];
  return createResourceUrl(url);
}
export function appendParams(url, params) {
  url = splitResourceUrl(unwrapResourceUrl(url).toString());
  return buildResourceUrlWithParams(url.urlPath, url.params, url.fragment, params);
}
function buildResourceUrlWithParams(urlPath, queryString, fragment, params) {
  function appendParam(value, key) {
    if (value != null) {
      if (Array.isArray(value)) {
        value.forEach((item) => appendParam(item, key));
      } else {
        queryString += separator + encodeURIComponent(key) + "=" + encodeURIComponent(value);
        separator = "&";
      }
    }
  }
  var separator = queryString.length ? "&" : "?";
  if (params.constructor === Object) {
    params = Object.entries(params);
  }
  if (Array.isArray(params)) {
    params.forEach((item) => appendParam(item[1], item[0]));
  } else {
    params.forEach(appendParam);
  }
  return createResourceUrl(urlPath + queryString + fragment);
}
export function appendPathSegment(url, segment) {
  url = splitResourceUrl(unwrapResourceUrl(url).toString());
  var separator = url.urlPath.slice(-1) === "/" ? "" : "/";
  segment = url.urlPath + separator + encodeURIComponent(segment);
  return createResourceUrl(segment + url.params + url.fragment);
}
function valueAsScript(item) {
  return createScript(JSON.stringify(item).replace(/</g, "\\u003C"));
}
export function safeScriptWithArgs(templateStrings) {
  return (...args) => {
    args = args.map((item) => valueAsScript(item).toString());
    return createScript(`(${templateStrings.join("")})(${args.join(",")})`);
  };
}
function reportOnlyHtmlPassthrough(html, reportingOptions) {
  if (!(
    reportingOptions &&
    Math.random() <
      (reportingOptions.samplingRate ??
        DEFAULT_SAMPLING_RATES[reportingOptions.reportingId[0]] ??
        0) &&
    window.SAFEVALUES_REPORTING !== false &&
    "DocumentFragment" in window
  ))
    return html;
  if (
    Math.random() <
    (reportingOptions.heartbeatRate ??
      DEFAULT_HEARTBEAT_RATES[reportingOptions.reportingId[0]] ??
      0)
  ) {
    sendLegacyConversionReport(reportingOptions, "HEARTBEAT");
  }
  if (!hasHtmlSanitizerDiff(html, reportingOptions)) {
    if (htmlEscape(html).toString() !== html) {
      sendLegacyConversionReport(reportingOptions, "H_ESCAPE");
    }
  }
  return html;
}
function hasHtmlSanitizerDiff(html, reportingOptions) {
  try {
    htmlSanitizerImpl2.sanitize(html);
  } catch (error) {
    sendLegacyConversionReport(reportingOptions, "H_SLSANITIZE");
    return true;
  }
  try {
    htmlSanitizerImpl.sanitize(html);
  } catch {
    sendLegacyConversionReport(reportingOptions, "H_RSANITIZE");
    return true;
  }
  try {
    sanitizeHtmlAssertUnchanged(html);
  } catch {
    sendLegacyConversionReport(reportingOptions, "H_SANITIZE");
    return true;
  }
  return false;
}
function sendLegacyConversionReport(reportingOptions, type) {
  (sendBeaconOverride ?? navigator.sendBeacon.bind(navigator))(
    "https://csp.withgoogle.com/csp/lcreport/" + reportingOptions.reportingId,
    JSON.stringify({
      host: window.location.hostname,
      type: type,
      additionalData: undefined,
    })
  );
}
function coerceNullishToString(value) {
  return value === null ? "null" : value === undefined ? "undefined" : value;
}
export function styleSheetSafeByReview(cssText) {
  return createStyleSheetInternal(cssText);
}
function $splitNodeContainingQuery(match) {
  var selection = $getSelection();
  if (!$isRangeSelection(selection) || !selection.isCollapsed()) return null;
  var anchor = selection.anchor;
  if (anchor.type !== "text") return null;
  selection = getPointNode(anchor);
  if (!isSimpleText(selection)) return null;
  anchor = anchor.offset;
  var textContent = selection.getTextContent().slice(0, anchor),
    matchingString = match.matchingString;
  match = match.replaceableString.length;
  for (let candidateLength = match; candidateLength <= matchingString.length; candidateLength++) {
    if (textContent.slice(-candidateLength) === matchingString.substring(0, candidateLength))
      match = candidateLength;
  }
  match = anchor - match;
  if (match < 0) return null;
  var splitNode;
  if (match === 0) {
    [splitNode] = selection.splitText(anchor);
  } else {
    [, splitNode] = selection.splitText(match, anchor);
  }
  return splitNode;
}
function isTriggerVisibleInNearestScrollContainer(current, scrollContainer) {
  current = current.getBoundingClientRect();
  scrollContainer = scrollContainer.getBoundingClientRect();
  return current.top >= scrollContainer.top - 6 && current.top <= scrollContainer.bottom + 6;
}
function useDynamicPositioning(resolution, current, onReposition, onVisibilityChange) {
  var [editor] = useLexicalComposerContext();
  React.useEffect(() => {
    if (current != null && resolution != null) {
      var rootElement = editor._rootElement;
      let scrollContainer = rootElement != null ? getScrollParent(rootElement) : document.body,
        ticking = false,
        wasTriggerVisible = isTriggerVisibleInNearestScrollContainer(current, scrollContainer),
        handleScroll = function () {
          if (!ticking) {
            window.requestAnimationFrame(function () {
              onReposition();
              ticking = false;
            });
            ticking = true;
          }
          var isTriggerVisible = isTriggerVisibleInNearestScrollContainer(current, scrollContainer);
          if (isTriggerVisible !== wasTriggerVisible) {
            wasTriggerVisible = isTriggerVisible;
            if (onVisibilityChange != null) {
              onVisibilityChange(isTriggerVisible);
            }
          }
        },
        resizeObserver = new ResizeObserver(onReposition);
      rootElement = getDOMShadowRoots(rootElement ?? current);
      resizeObserver.observe(current);
      return mergeRegister(
        registerEventListener(window, "resize", onReposition),
        registerEventListener(document, "scroll", handleScroll, {
          capture: true,
          passive: true,
        }),
        ...rootElement.map((item) =>
          registerEventListener(item, "scroll", handleScroll, {
            capture: true,
            passive: true,
          })
        ),
        () => resizeObserver.unobserve(current)
      );
    }
  }, [current, editor, onVisibilityChange, onReposition, resolution]);
}
function LexicalMenuItem({
  index: index,
  isSelected: isSelected,
  onClick: onClick,
  onMouseEnter: onMouseEnter,
  option: option,
}) {
  var className = "item";
  if (isSelected) {
    className += " selected";
  }
  return (
    <li
      key={option.key}
      tabIndex={-1}
      className={className}
      ref={option.setRefElement}
      role="option"
      aria-selected={isSelected}
      id={"typeahead-item-" + index}
      onMouseEnter={onMouseEnter}
      onClick={onClick}
    >
      {option.icon}
      <span className="text">{option.title}</span>
    </li>
  );
}
function LexicalMenu({
  close: close,
  editor: editor,
  anchorElementRef: anchorElementRef,
  resolution: resolution,
  options: options,
  menuRenderFn: menuRenderFn,
  onSelectOption: onSelectOption,
  shouldSplitNodeWithQuery = false,
  commandPriority = 1,
  preselectFirstItem = true,
}) {
  var [highlightedIndex, setHighlightedIndex] = React.useState(null),
    selectedIndex =
      highlightedIndex !== null ? Math.min(options.length - 1, highlightedIndex) : null;
  React.useEffect(() => {
    if (preselectFirstItem) {
      setHighlightedIndex(0);
    }
  }, [resolution.match && resolution.match.matchingString, preselectFirstItem]);
  var selectOptionAndCleanUp = React.useCallback(
      (selectedOption) => {
        editor.update(() => {
          var nodeToReplace =
            resolution.match != null && shouldSplitNodeWithQuery
              ? $splitNodeContainingQuery(resolution.match)
              : null;
          onSelectOption(
            selectedOption,
            nodeToReplace,
            close,
            resolution.match ? resolution.match.matchingString : ""
          );
        });
      },
      [editor, shouldSplitNodeWithQuery, resolution.match, onSelectOption, close]
    ),
    updateSelectedIndex = React.useCallback(
      (index) => {
        var _rootElement = editor._rootElement;
        if (_rootElement !== null) {
          _rootElement.setAttribute("aria-activedescendant", "typeahead-item-" + index);
          setHighlightedIndex(index);
        }
      },
      [editor]
    ),
    renderDefaultMenu = React.useCallback(
      () =>
        anchorElementRef.current && options.length
          ? ReactDOM.createPortal(
              <div className="typeahead-popover mentions-menu">
                <ul>
                  {options.map((option, index) => (
                    <LexicalMenuItem
                      index={index}
                      isSelected={selectedIndex === index}
                      onClick={() => {
                        setHighlightedIndex(index);
                        selectOptionAndCleanUp(option);
                      }}
                      onMouseEnter={() => {
                        setHighlightedIndex(index);
                      }}
                      key={option.key}
                      option={option}
                    />
                  ))}
                </ul>
              </div>,
              anchorElementRef.current
            )
          : null,
      [anchorElementRef, options, selectedIndex, selectOptionAndCleanUp, setHighlightedIndex]
    );
  React.useEffect(
    () => () => {
      var _rootElement = editor._rootElement;
      if (_rootElement !== null) {
        _rootElement.removeAttribute("aria-activedescendant");
      }
    },
    [editor]
  );
  useLayoutEffectImpl(() => {
    if (options === null) {
      setHighlightedIndex(null);
    } else {
      if (selectedIndex === null && preselectFirstItem) {
        updateSelectedIndex(0);
      }
    }
  }, [options, selectedIndex, updateSelectedIndex, preselectFirstItem]);
  var isEmptyDefaultMenu = menuRenderFn == null && (options === null || !options.length);
  React.useEffect(
    () =>
      mergeRegister(
        editor.registerCommand(
          SCROLL_TYPEAHEAD_INTO_VIEW_COMMAND,
          ({ option: option }) =>
            option.ref && option.ref.current != null
              ? (scrollIntoViewIfNeeded2(option.ref.current), true)
              : false,
          commandPriority
        )
      ),
    [editor, updateSelectedIndex, commandPriority]
  );
  React.useEffect(
    () =>
      mergeRegister(
        editor.registerCommand(
          KEY_ARROW_DOWN_COMMAND,
          (event) => {
            if (isEmptyDefaultMenu) return false;
            var index =
              selectedIndex === null
                ? 0
                : selectedIndex !== options.length - 1
                  ? selectedIndex + 1
                  : 0;
            updateSelectedIndex(index);
            var option = options[index];
            if (!option) {
              updateSelectedIndex(-1);
              event.preventDefault();
              event.stopImmediatePropagation();
              return true;
            }
            if (option.ref && option.ref.current) {
              editor.dispatchCommand(SCROLL_TYPEAHEAD_INTO_VIEW_COMMAND, {
                index: index,
                option: option,
              });
            }
            event.preventDefault();
            event.stopImmediatePropagation();
            return true;
          },
          commandPriority
        ),
        editor.registerCommand(
          KEY_ARROW_UP_COMMAND,
          (event) => {
            if (isEmptyDefaultMenu) return false;
            var newIndex =
              selectedIndex === null
                ? options.length - 1
                : selectedIndex !== 0
                  ? selectedIndex - 1
                  : options.length - 1;
            updateSelectedIndex(newIndex);
            newIndex = options[newIndex];
            if (!newIndex) {
              updateSelectedIndex(-1);
              event.preventDefault();
              event.stopImmediatePropagation();
              return true;
            }
            if (newIndex.ref && newIndex.ref.current) {
              scrollIntoViewIfNeeded2(newIndex.ref.current);
            }
            event.preventDefault();
            event.stopImmediatePropagation();
            return true;
          },
          commandPriority
        ),
        editor.registerCommand(
          KEY_ESCAPE_COMMAND,
          (event) => {
            if (isEmptyDefaultMenu) return false;
            event.preventDefault();
            event.stopImmediatePropagation();
            close();
            return true;
          },
          commandPriority
        ),
        editor.registerCommand(
          KEY_TAB_COMMAND,
          (event) => {
            if (options === null || selectedIndex === null || options[selectedIndex] == null)
              return false;
            event.preventDefault();
            event.stopImmediatePropagation();
            selectOptionAndCleanUp(options[selectedIndex]);
            return true;
          },
          commandPriority
        ),
        editor.registerCommand(
          KEY_ENTER_COMMAND,
          (event) => {
            if (
              options === null ||
              selectedIndex === null ||
              options[selectedIndex] == null ||
              (event && event.shiftKey)
            )
              return false;
            if (event !== null) {
              event.preventDefault();
              event.stopImmediatePropagation();
            }
            selectOptionAndCleanUp(options[selectedIndex]);
            return true;
          },
          commandPriority
        )
      ),
    [
      selectOptionAndCleanUp,
      close,
      editor,
      options,
      isEmptyDefaultMenu,
      selectedIndex,
      updateSelectedIndex,
      commandPriority,
    ]
  );
  var menuProps = React.useMemo(
    () => ({
      options: options,
      selectOptionAndCleanUp: selectOptionAndCleanUp,
      selectedIndex: selectedIndex,
      setHighlightedIndex: setHighlightedIndex,
    }),
    [selectOptionAndCleanUp, selectedIndex, options]
  );
  return menuRenderFn != null
    ? menuRenderFn(
        anchorElementRef,
        menuProps,
        resolution.match ? resolution.match.matchingString : ""
      )
    : renderDefaultMenu();
}
function configureTypeaheadAnchor(anchorElement, className) {
  if (className != null) {
    anchorElement.className = className;
  }
  anchorElement.setAttribute("aria-label", "Typeahead menu");
  anchorElement.setAttribute("role", "listbox");
  anchorElement.style.display = "block";
  anchorElement.style.position = "absolute";
}
function getContainingBlockOffset(element) {
  element = isDOMShadowRoot(element) ? element.host : element;
  for (
    element = isHTMLElement(element) ? element : null;
    element !== null;
    element = getComposedParentElement(element)
  ) {
    var computedStyle = element.ownerDocument.defaultView;
    if (computedStyle === null) break;
    a: {
      computedStyle = computedStyle.getComputedStyle(element);
      if (computedStyle.position !== "static") {
        computedStyle = true;
        break a;
      }
      let willChange = computedStyle.willChange;
      computedStyle =
        computedStyle.transform !== "none" ||
        computedStyle.perspective !== "none" ||
        computedStyle.filter !== "none" ||
        computedStyle.backdropFilter !== "none" ||
        computedStyle.contain.includes("paint") ||
        computedStyle.contain.includes("layout") ||
        computedStyle.contain.includes("strict") ||
        computedStyle.contain.includes("content") ||
        willChange.includes("transform") ||
        willChange.includes("perspective") ||
        willChange.includes("filter") ||
        willChange.includes("contain");
    }
    if (computedStyle) {
      computedStyle = element.getBoundingClientRect();
      return {
        left: computedStyle.left + element.clientLeft - element.scrollLeft,
        top: computedStyle.top + element.clientTop - element.scrollTop,
      };
    }
  }
  return null;
}
function getDefaultAnchorContainer(editor) {
  if (CAN_USE_DOM) {
    editor = editor._rootElement;
    if (editor !== null) {
      let rootNode = editor.getRootNode();
      return isDOMShadowRoot(rootNode) ? rootNode : editor.ownerDocument.body;
    }
    return document.body;
  }
}
function useMenuAnchorRef(resolution, setResolution, anchorClassName, parent) {
  var [editor] = useLexicalComposerContext(),
    container = parent ?? getDefaultAnchorContainer(editor);
  parent = CAN_USE_DOM ? getOwnerDocument(editor._rootElement).createElement("div") : null;
  var ref = React.useRef(parent),
    positionMenu = React.useCallback(() => {
      if (ref.current !== null && container !== undefined) {
        ref.current.style.top = ref.current.style.bottom;
        var _rootElement = editor._rootElement,
          anchorElement = ref.current,
          menuElement = anchorElement.firstChild;
        if (_rootElement !== null && resolution !== null) {
          let { left: left, top: top, width: width, height: height } = resolution.getRect();
          var offsetHeight = ref.current.offsetHeight;
          let containingBlockOffset = getContainingBlockOffset(container),
            toRelativeLeft = (viewportLeft) =>
              containingBlockOffset !== null
                ? viewportLeft - containingBlockOffset.left
                : viewportLeft + window.pageXOffset,
            toRelativeTop = (viewportTop) =>
              containingBlockOffset !== null
                ? viewportTop - containingBlockOffset.top
                : viewportTop + window.pageYOffset;
          anchorElement.style.top = `${toRelativeTop(top + offsetHeight + 3)}px`;
          anchorElement.style.left = `${toRelativeLeft(left)}px`;
          anchorElement.style.height = `${height}px`;
          anchorElement.style.width = `${width}px`;
          if (menuElement !== null) {
            menuElement.style.top = `${top}`;
            offsetHeight = menuElement.getBoundingClientRect();
            menuElement = offsetHeight.height;
            offsetHeight = offsetHeight.width;
            let boundingClientRect = _rootElement.getBoundingClientRect();
            if (left + offsetHeight > boundingClientRect.right) {
              anchorElement.style.left = `${toRelativeLeft(boundingClientRect.right - offsetHeight)}px`;
            }
            if (
              (top + menuElement > window.innerHeight ||
                top + menuElement > boundingClientRect.bottom) &&
              top - boundingClientRect.top > menuElement + height
            ) {
              anchorElement.style.top = `${toRelativeTop(top - menuElement - height)}px`;
            }
          }
          if (!anchorElement.isConnected) {
            configureTypeaheadAnchor(anchorElement, anchorClassName);
            container.append(anchorElement);
          }
          anchorElement.setAttribute("id", "typeahead-menu");
          _rootElement.setAttribute("aria-controls", "typeahead-menu");
        }
      }
    }, [editor, resolution, true, anchorClassName, container]);
  React.useEffect(() => {
    var _rootElement = editor._rootElement;
    if (resolution !== null) {
      positionMenu();
    }
    return () => {
      if (_rootElement !== null) {
        _rootElement.removeAttribute("aria-controls");
      }
      var anchorEl = ref.current;
      if (anchorEl !== null && anchorEl.isConnected) {
        anchorEl.remove();
        anchorEl.removeAttribute("id");
      }
    };
  }, [editor, positionMenu, resolution]);
  var onVisibilityChange = React.useCallback(
    (isTriggerVisible) => {
      if (resolution !== null) {
        if (!isTriggerVisible) {
          setResolution(null);
        }
      }
    },
    [resolution, setResolution]
  );
  useDynamicPositioning(resolution, ref.current, positionMenu, onVisibilityChange);
  if (parent != null && parent === ref.current) {
    configureTypeaheadAnchor(parent, anchorClassName);
    if (container != null) {
      container.append(parent);
    }
  }
  return ref;
}
function tryToPositionRange(leadOffset, range, _window, _rootElement) {
  _window = getDOMSelection(_window);
  if (_window === null || !_window.isCollapsed) return false;
  _window = getDOMSelectionPoints(_window, _rootElement);
  _rootElement = _window.anchorNode;
  _window = _window.anchorOffset;
  if (_rootElement == null || _window == null) return false;
  try {
    range.setStart(_rootElement, leadOffset);
    range.setEnd(_rootElement, _window);
  } catch (error) {
    return false;
  }
  return true;
}
function getTextUpToAnchor(editor) {
  var text = null;
  editor.read("latest", () => {
    var selection = $getSelection();
    if ($isRangeSelection(selection)) {
      var anchor = selection.anchor;
      if (anchor.type !== "text") {
        text = null;
      } else {
        selection = getPointNode(anchor);
        if (isSimpleText(selection)) {
          anchor = anchor.offset;
          text = selection.getTextContent().slice(0, anchor);
        } else {
          text = null;
        }
      }
    }
  });
  return text;
}
function isSelectionOnEntityBoundary(editor, leadOffset) {
  return leadOffset !== 0
    ? false
    : editor.read("latest", () => {
        var selection = $getSelection();
        return $isRangeSelection(selection)
          ? ((selection = getPointNode(selection.anchor).getPreviousSibling()),
            $isTextNode(selection) && false)
          : false;
      });
}
export function LexicalTypeaheadMenuPlugin({
  options: options,
  onQueryChange: onQueryChange,
  onSelectOption: onSelectOption,
  onOpen: onOpen,
  onClose: onClose,
  menuRenderFn: menuRenderFn,
  triggerFn: triggerFn,
  anchorClassName: anchorClassName,
  commandPriority = 1,
  parent: parent,
  preselectFirstItem = true,
  ignoreEntityBoundary = false,
  positionMenu = true,
}) {
  var [editor] = useLexicalComposerContext(),
    [resolution, setResolution] = React.useState(null),
    ref = React.useRef(0),
    ref2 = React.useRef(false),
    close = React.useCallback(() => {
      if (ref2.current) {
        ref2.current = false;
        var closeId = ref.current,
          clearResolution = () => {
            if (ref.current === closeId) {
              setResolution(null);
            }
          };
        try {
          var closeResult = onClose && onClose();
        } finally {
          if (closeResult) {
            closeResult.then(clearResolution, clearResolution);
          } else {
            clearResolution();
          }
        }
      }
    }, [onClose]),
    openTypeaheadMenu = React.useCallback(
      (newResolution) => {
        ref.current++;
        setResolution(newResolution);
        if (!ref2.current) {
          ref2.current = true;
          if (onOpen != null) {
            onOpen(newResolution);
          }
        }
      },
      [onOpen]
    ),
    updateResolution = React.useCallback(
      (nextResolution) => {
        if (nextResolution === null) {
          close();
        } else {
          setResolution(nextResolution);
        }
      },
      [close]
    );
  anchorClassName = useMenuAnchorRef(
    positionMenu ? resolution : null,
    updateResolution,
    anchorClassName,
    parent
  );
  React.useEffect(() => {
    var removeUpdateListener = editor.registerUpdateListener(() => {
      editor.read("latest", () => {
        if (editor._editable) {
          var _window = editor._window || window,
            range = _window.document.createRange(),
            selection = $getSelection(),
            textUpToAnchor = getTextUpToAnchor(editor);
          if (
            $isRangeSelection(selection) &&
            selection.isCollapsed() &&
            textUpToAnchor !== null &&
            range !== null
          ) {
            var match = triggerFn(textUpToAnchor, editor);
            onQueryChange(match ? match.matchingString : null);
            if (
              match === null ||
              (!ignoreEntityBoundary && isSelectionOnEntityBoundary(editor, match.leadOffset)) ||
              !tryToPositionRange(match.leadOffset, range, _window, editor._rootElement)
            ) {
              if (!editor.isComposing()) {
                close();
              }
            } else {
              React.startTransition(() =>
                openTypeaheadMenu({
                  getRect: () => range.getBoundingClientRect(),
                  match: match,
                })
              );
            }
          } else if (!editor.isComposing()) close();
        } else close();
      });
    });
    return () => {
      removeUpdateListener();
    };
  }, [
    editor,
    triggerFn,
    onQueryChange,
    resolution,
    close,
    openTypeaheadMenu,
    ignoreEntityBoundary,
  ]);
  React.useEffect(
    () =>
      registerEditableListener(editor, (isEditable) => {
        if (!isEditable) {
          close();
        }
      }),
    [editor, close]
  );
  return resolution === null || editor === null || anchorClassName.current === null ? null : (
    <LexicalMenu
      close={close}
      resolution={resolution}
      editor={editor}
      anchorElementRef={anchorClassName}
      options={options}
      menuRenderFn={menuRenderFn}
      shouldSplitNodeWithQuery
      onSelectOption={onSelectOption}
      commandPriority={commandPriority}
      preselectFirstItem={preselectFirstItem}
    />
  );
}
export function __initModule() {
  lexicalNamespace.SerializedRootNode;
  RootNode = class extends ElementNode {
    $config() {
      return this.config("root", {
        extends: ElementNode,
      });
    }
    constructor() {
      super("root");
      this.__cachedText = null;
    }
    getTopLevelElementOrThrow() {
      invariant(false, "getTopLevelElementOrThrow: root nodes are not top level elements");
    }
    getTextContent() {
      var cachedText = $getCachedText(this);
      return cachedText !== null ? cachedText : super.getTextContent();
    }
    getTextContentSize() {
      var cachedText = $getCachedText(this);
      return cachedText !== null ? cachedText.length : super.getTextContentSize();
    }
    remove() {
      invariant(false, "remove: cannot be called on root nodes");
    }
    replace() {
      invariant(false, "replace: cannot be called on root nodes");
    }
    insertBefore() {
      invariant(false, "insertBefore: cannot be called on root nodes");
    }
    insertAfter() {
      invariant(false, "insertAfter: cannot be called on root nodes");
    }
    updateDOM() {
      return false;
    }
    splice(start, deleteCount, nodesToInsert) {
      for (let node of nodesToInsert)
        invariant(
          $isElementNode(node) || $isDecoratorNode(node),
          "rootNode.splice: Only element or decorator nodes can be inserted to the root node"
        );
      return super.splice(start, deleteCount, nodesToInsert);
    }
    static importJSON(serializedNode) {
      return $getRoot().updateFromJSON(serializedNode);
    }
    collapseAtStart() {
      return true;
    }
  };
  TextNode = class extends LexicalNode {
    get __isInlineFormattable() {
      return true;
    }
    $config() {
      return this.config("text", {
        extends: LexicalNode,
        generated: generated,
        importDOM: {
          "#text": () => ({
            conversion: conversion8,
            priority: 0,
          }),
          b: () => ({
            conversion: conversion7,
            priority: 0,
          }),
          code: () => ({
            conversion: conversion,
            priority: 0,
          }),
          em: () => ({
            conversion: conversion,
            priority: 0,
          }),
          i: () => ({
            conversion: conversion,
            priority: 0,
          }),
          mark: () => ({
            conversion: conversion,
            priority: 0,
          }),
          s: () => ({
            conversion: conversion,
            priority: 0,
          }),
          span: () => ({
            conversion: conversion6,
            priority: 0,
          }),
          strong: () => ({
            conversion: conversion,
            priority: 0,
          }),
          sub: () => ({
            conversion: conversion,
            priority: 0,
          }),
          sup: () => ({
            conversion: conversion,
            priority: 0,
          }),
          u: () => ({
            conversion: conversion,
            priority: 0,
          }),
        },
        json: json4,
      });
    }
    constructor(text = "", key) {
      super(key);
      this.__text = text;
      this.__format = 0;
      this.__style = "";
      this.__detail = this.__mode = 0;
    }
    getFormat() {
      return this.getLatest().__format;
    }
    getDetail() {
      return this.getLatest().__detail;
    }
    getMode() {
      var latest = this.getLatest();
      return getterTable[latest.__mode];
    }
    getStyle() {
      return this.getLatest().__style;
    }
    isComposing() {
      return this.__key === $getCompositionKey();
    }
    hasFormat(format) {
      format = TEXT_TYPE_TO_FORMAT[format];
      return (this.getFormat() & format) !== 0;
    }
    getTextContent() {
      return this.getLatest().__text;
    }
    isInline() {
      return true;
    }
    createDOM(config) {
      var format = this.__format,
        textFormatOuterTag = getTextFormatOuterTag(format),
        textFormatInnerTag = getTextFormatInnerTag(format),
        element = getActiveEditorDocument().createElement(
          textFormatOuterTag === null ? textFormatInnerTag : textFormatOuterTag
        ),
        innerDOM = element;
      if (this.hasFormat("code")) {
        element.setAttribute("spellcheck", "false");
      }
      if (textFormatOuterTag !== null) {
        innerDOM = getActiveEditorDocument().createElement(textFormatInnerTag);
        element.appendChild(innerDOM);
      }
      textFormatOuterTag = innerDOM;
      setDOMTextContent(this.__text, textFormatOuterTag, this);
      config = config.theme.text;
      if (config !== undefined) {
        setTextThemeClasses(0, format, textFormatOuterTag, config);
      }
      format = this.__style;
      if (format !== "") {
        setDOMStyleFromCSS(element.style, format);
      }
      return element;
    }
    updateDOM(prevNode, dom, config) {
      var text = this.__text,
        prevFormat = prevNode.__format,
        nextFormat = this.__format,
        prevOuterTag = getTextFormatOuterTag(prevFormat),
        textFormatOuterTag = getTextFormatOuterTag(nextFormat),
        textFormatInnerTag = getTextFormatInnerTag(prevFormat),
        nextInnerTag = getTextFormatInnerTag(nextFormat);
      if (
        (prevOuterTag === null ? textFormatInnerTag : prevOuterTag) !==
        (textFormatOuterTag === null ? nextInnerTag : textFormatOuterTag)
      )
        return true;
      if (prevOuterTag === textFormatOuterTag && textFormatInnerTag !== nextInnerTag) {
        prevNode = dom.firstChild;
        if (prevNode == null) invariant(false, "updateDOM: prevInnerDOM is null or undefined");
        prevFormat = prevOuterTag = getActiveEditorDocument().createElement(nextInnerTag);
        setDOMTextContent(text, prevFormat, this);
        config = config.theme.text;
        if (config !== undefined) setTextThemeClasses(0, nextFormat, prevFormat, config);
        dom.replaceChild(prevOuterTag, prevNode);
        return false;
      }
      nextInnerTag = dom;
      if (textFormatOuterTag !== null && prevOuterTag !== null) {
        nextInnerTag = dom.firstChild;
        if (nextInnerTag == null) {
          invariant(false, "updateDOM: innerDOM is null or undefined");
        }
      }
      setDOMTextContent(text, nextInnerTag, this);
      config = config.theme.text;
      if (config !== undefined && prevFormat !== nextFormat) {
        setTextThemeClasses(prevFormat, nextFormat, nextInnerTag, config);
      }
      nextFormat = prevNode.__style;
      config = this.__style;
      if (nextFormat !== config) {
        setDOMStyleFromCSS(dom.style, config, nextFormat);
        removeEmptyAttribute(dom, "style");
      }
      return false;
    }
    exportDOM(element) {
      ({ element: element } = super.exportDOM(element));
      invariant(
        isHTMLElement(element),
        "Expected TextNode createDOM to always return a HTMLElement"
      );
      element.style.whiteSpace = "pre-wrap";
      if (this.hasFormat("lowercase")) {
        element.style.textTransform = "lowercase";
      } else {
        if (this.hasFormat("uppercase")) {
          element.style.textTransform = "uppercase";
        } else {
          if (this.hasFormat("capitalize")) {
            element.style.textTransform = "capitalize";
          }
        }
      }
      if (this.hasFormat("bold")) {
        element = wrapElementWith(element, "b");
      }
      if (this.hasFormat("italic")) {
        element = wrapElementWith(element, "i");
      }
      if (this.hasFormat("strikethrough")) {
        element = wrapElementWith(element, "s");
      }
      if (this.hasFormat("underline")) {
        element = wrapElementWith(element, "u");
      }
      return {
        element: element,
      };
    }
    setFormat(format) {
      var writable = this.getWritable();
      writable.__format = typeof format === "string" ? TEXT_TYPE_TO_FORMAT[format] : format;
      return writable;
    }
    setDetail(detail) {
      var writable = this.getWritable();
      writable.__detail = typeof detail === "string" ? DETAIL_TYPE_TO_DETAIL[detail] : detail;
      return writable;
    }
    setStyle(style) {
      var writable = this.getWritable();
      writable.__style = style;
      return writable;
    }
    toggleFormat(formatType) {
      var format = this.getFormat();
      this.setFormat(toggleTextFormatType(format, formatType, null));
    }
    setMode(mode) {
      mode = setterTable[mode];
      if (this.getLatest().__mode === mode) return this;
      var writable = this.getWritable();
      writable.__mode = mode;
      return writable;
    }
    setTextContent(text) {
      if (this.getLatest().__text === text) return this;
      var writable = this.getWritable();
      writable.__text = text;
      return writable;
    }
    select(_anchorOffset, _focusOffset) {
      errorOnReadOnly();
      var anchorOffset = _anchorOffset,
        focusOffset = _focusOffset,
        selection = $getSelection(),
        text = this.getTextContent(),
        key = this.__key;
      if (typeof text === "string") {
        text = text.length;
        if (anchorOffset === undefined) {
          anchorOffset = text;
        }
        if (focusOffset === undefined) {
          focusOffset = text;
        }
      } else {
        focusOffset = anchorOffset = 0;
      }
      if ($isRangeSelection(selection)) {
        text = $getCompositionKey();
        if (!(text !== selection.anchor.key && text !== selection.focus.key))
          $setCompositionKey(key);
        setTextNodeRange(selection, this, anchorOffset, this, focusOffset);
      } else
        return createRangeSelectionAtPoints(key, anchorOffset, key, focusOffset, "text", "text");
      return selection;
    }
    selectStart() {
      return this.select(0, 0);
    }
    selectEnd() {
      var textContentSize = this.getTextContentSize();
      return this.select(textContentSize, textContentSize);
    }
    spliceText(offset, delCount, newText, moveSelection) {
      var writable = this.getWritable(),
        prevText = writable.__text,
        length = newText.length,
        index = offset;
      if (index < 0) {
        index = length + index;
        if (index < 0) {
          index = 0;
        }
      }
      var selection = $getSelection();
      if (moveSelection && $isRangeSelection(selection)) {
        offset += length;
        setTextNodeRange(selection, writable, offset, writable, offset);
      }
      delCount = prevText.slice(0, index) + newText + prevText.slice(index + delCount);
      writable.__text = delCount;
    }
    canInsertTextBefore() {
      return true;
    }
    canInsertTextAfter() {
      return true;
    }
    splitText(...splitOffsets) {
      errorOnReadOnly();
      var latestNode = this.getLatest(),
        textContent = latestNode.getTextContent();
      if (textContent === "") return [];
      var key = latestNode.__key,
        compositionKey = $getCompositionKey(),
        textLength = textContent.length;
      splitOffsets.sort((offsetA, offsetB) => offsetA - offsetB);
      splitOffsets.push(textLength);
      var splits = [],
        offsetsLength = splitOffsets.length;
      for (let prevOffset = 0, w = 0; prevOffset < textLength && w <= offsetsLength; w++) {
        var splitOffset = splitOffsets[w];
        if (splitOffset > prevOffset) {
          splits.push(textContent.slice(prevOffset, splitOffset));
          prevOffset = splitOffset;
        }
      }
      splitOffsets = splits.length;
      if (splitOffsets === 1) return [latestNode];
      var firstSplit = splits[0];
      textContent = latestNode.getParent();
      var format = latestNode.getFormat(),
        style = latestNode.getStyle(),
        detail = latestNode.__detail;
      textLength = false;
      var endPoint = (splitOffset = null);
      offsetsLength = $getSelection();
      if ($isRangeSelection(offsetsLength)) {
        let [firstPoint, secondPoint] = offsetsLength.isBackward()
          ? [offsetsLength.focus, offsetsLength.anchor]
          : [offsetsLength.anchor, offsetsLength.focus];
        if (firstPoint.type === "text" && firstPoint.key === key) {
          splitOffset = firstPoint;
        }
        if (secondPoint.type === "text" && secondPoint.key === key) {
          endPoint = secondPoint;
        }
      }
      if (isSegmented(latestNode)) {
        firstSplit = $createTextNode(firstSplit);
        firstSplit.__format = format;
        firstSplit.__style = style;
        firstSplit.__detail = detail;
        firstSplit.__state = cloneNodeStateForNode(latestNode, firstSplit);
        textLength = true;
      } else {
        firstSplit = latestNode.setTextContent(firstSplit);
      }
      firstSplit = [firstSplit];
      for (let splitIndex = 1; splitIndex < splitOffsets; splitIndex++) {
        let textNode = $createTextNode(splits[splitIndex]);
        textNode.__format = format;
        textNode.__style = style;
        textNode.__detail = detail;
        textNode.__state = cloneNodeStateForNode(latestNode, textNode);
        let splitNodeKey = textNode.__key;
        if (compositionKey === key) {
          $setCompositionKey(splitNodeKey);
        }
        firstSplit.push(textNode);
      }
      latestNode = splitOffset ? splitOffset.offset : null;
      key = endPoint ? endPoint.offset : null;
      compositionKey = 0;
      for (var node of firstSplit) {
        if (!splitOffset && !endPoint) break;
        splits = compositionKey + node.getTextContentSize();
        if (
          splitOffset !== null &&
          latestNode !== null &&
          latestNode <= splits &&
          latestNode >= compositionKey
        ) {
          splitOffset.set(node.getKey(), latestNode - compositionKey, "text");
          if (latestNode < splits) {
            splitOffset = null;
          }
        }
        if (endPoint !== null && key !== null && key <= splits && key >= compositionKey) {
          endPoint.set(node.getKey(), key - compositionKey, "text");
          break;
        }
        compositionKey = splits;
      }
      if (textContent !== null) {
        internalMarkSiblingsAsDirty(this);
        node = textContent.getWritable();
        latestNode = getIndexWithinParent(this);
        if (textLength) {
          node.splice(latestNode, 0, firstSplit);
          this.remove();
        } else {
          node.splice(latestNode, 1, firstSplit);
        }
        if ($isRangeSelection(offsetsLength)) {
          updateElementSelectionOnCreateDeleteNode(
            offsetsLength,
            textContent,
            latestNode,
            splitOffsets - 1
          );
        }
      }
      return firstSplit;
    }
  };
  json4 = nodeSchema()({
    detail: withField(createAliasedSchema(numberValue(), DETAIL_TYPE_TO_DETAIL), {
      field: "__detail",
      getter: TextNode.prototype.getDetail,
      setter: TextNode.prototype.setDetail,
    }),
    format: withField(createAliasedSchema(numberValue(), TEXT_TYPE_TO_FORMAT), {
      field: "__format",
      getter: TextNode.prototype.getFormat,
      setter: TextNode.prototype.setFormat,
    }),
    mode: withField(enumValue(["normal", "token", "segmented"]), {
      field: "__mode",
      getter: TextNode.prototype.getMode,
      getterTable: getterTable,
      setter: TextNode.prototype.setMode,
      setterTable: setterTable,
    }),
    style: withField(stringFieldSchema(), {
      field: "__style",
      getter: TextNode.prototype.getStyle,
      setter: TextNode.prototype.setStyle,
    }),
    text: withField(stringFieldSchema(), {
      field: "__text",
      getter: TextNode.prototype.getTextContent,
      setter: TextNode.prototype.setTextContent,
    }),
  });
  preformattedElementCache = new WeakMap();
  nodeNameToTextFormat = {
    code: "code",
    em: "italic",
    i: "italic",
    mark: "highlight",
    s: "strikethrough",
    strong: "bold",
    sub: "subscript",
    sup: "superscript",
    u: "underline",
  };
  lexicalNamespace.SerializedTabNode;
  TabNode = class extends TextNode {
    $config() {
      return this.config("tab", {
        extends: TextNode,
        generated: generated2,
        json: json5,
      });
    }
    constructor(key) {
      super("\t", key);
      this.__detail = 2;
    }
    createDOM(config) {
      var dom = super.createDOM(config);
      config = getCachedClassNameArray(config.theme, "tab");
      if (config !== undefined) {
        dom.classList.add(...config);
      }
      return dom;
    }
    setTextContent() {
      return super.setTextContent("\t");
    }
    spliceText(offset, delCount, newText) {
      invariant(
        (newText === "" && delCount === 0) || (newText === "\t" && delCount === 1),
        "TabNode does not support spliceText"
      );
    }
    setDetail(detail) {
      invariant(detail === 2, "TabNode does not support setDetail");
      return this;
    }
    setMode(mode) {
      invariant(mode === "normal", "TabNode does not support setMode");
      return this;
    }
    canInsertTextBefore() {
      return false;
    }
    canInsertTextAfter() {
      return false;
    }
  };
  json5 = nodeSchema()({
    detail: withAccessors(numberValue(2), {
      getter: {
        field: "__detail",
        method: TabNode.prototype.getDetail,
      },
      setter: null,
    }),
    mode: withAccessors(enumValue(["normal", "token", "segmented"]), {
      getter: {
        field: "__mode",
        getterTable: {
          0: "normal",
        },
        method: TabNode.prototype.getMode,
      },
      setter: null,
    }),
    text: withAccessors(stringFieldSchema("\t"), {
      getter: {
        field: "__text",
        method: TabNode.prototype.getTextContent,
      },
      setter: null,
    }),
  });
  ArtificialNode__DO_NOT_USE = class extends ElementNode {
    $config() {
      return this.config("artificial", {
        extends: ElementNode,
      });
    }
    createDOM() {
      return getActiveEditorDocument().createElement("div");
    }
  };
  GhostTextNode = class extends DecoratorNode {
    static getType() {
      return "ghost-text";
    }
    static clone(node) {
      return new GhostTextNode(node.__text, node.__key);
    }
    static importJSON(serializedNode) {
      return new GhostTextNode(serializedNode.text ?? "");
    }
    constructor(text = "", key) {
      super(key);
      this.__text = text;
    }
    exportJSON() {
      return {
        text: this.__text,
        type: "ghost-text",
        version: 1,
      };
    }
    createDOM() {
      return document.createElement("span");
    }
    updateDOM() {
      return false;
    }
    getText() {
      return this.__text;
    }
    decorate() {
      return (
        <span
          style={{
            opacity: 0.5,
            color: "inherit",
            fontStyle: "normal",
            pointerEvents: "none",
            userSelect: "none",
          }}
        >
          {this.__text}
        </span>
      );
    }
    isInline() {
      return true;
    }
  };
  AccessibilityNewIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M427.73-745.42Q406.15-767 406.15-797.69t21.58-52.27T480-871.54t52.27,21.58t21.58,52.27t-21.58,52.27T480-723.85t-52.27-21.58ZM376.16-90V-611.54q-61.15-5-121.62-14.42T140-649.23l14.61-60q76.85,19.85 159.27,28.77T480-671.54t166.11-8.92t159.27-28.77l14.61,60q-54.08,13.85-114.54,23.27T583.84-611.54V-90h-60V-334.62H436.15V-90h-60Z" />
    </svg>
  );
  AccessibilityNewIcon.displayName = "AccessibilityNewIcon";
  AccountTreeIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M610-130V-250H450V-650H350v120H90V-830H350v120H610V-830H870v300H610V-650H510v340H610V-430H870v300H610ZM150-770v180V-770ZM670-370v180V-370Zm0-400v180V-770Zm0,180H810V-770H670v180Zm0,400H810V-370H670v180ZM150-590H290V-770H150v180Z" />
    </svg>
  );
  AccountTreeIcon.displayName = "AccountTreeIcon";
  AddIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M450-450H250q-12.75,0-21.37-8.63T220-480.01t8.62-21.37T250-510H450V-710q0-12.75 8.63-21.37T480.01-740t21.37,8.62T510-710v200H710q12.75,0 21.37,8.63T740-479.99t-8.62,21.37T710-450H510v200q0,12.75-8.63,21.37T479.99-220t-21.37-8.62T450-250V-450Z" />
    </svg>
  );
  AddIcon.displayName = "AddIcon";
  AddBoxIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M450-290h60V-450H670v-60H510V-670H450v160H290v60H450v160ZM212.31-140Q182-140 161-161t-21-51.31V-747.69Q140-778 161-799t51.31-21H747.69Q778-820 799-799t21,51.31v535.38Q820-182 799-161t-51.31,21H212.31Zm0-60H747.69q4.62,0 8.46-3.85t3.85-8.46V-747.69q0-4.62-3.85-8.46T747.69-760H212.31q-4.62,0-8.46,3.85T200-747.69v535.38q0,4.62 3.85,8.46t8.46,3.85ZM200-760q0,0 0,3.46t0,8.85v535.38q0,5.39 0,8.85t0,3.46t0-3.46t0-8.85V-747.69q0-5.39 0-8.85t0-3.46Z" />
    </svg>
  );
  AddBoxIcon.displayName = "AddBoxIcon";
  AddCommentIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M450-410h60V-530H630v-60H510V-710H450v120H330v60H450v120ZM100-118.46V-787.69Q100-818 121-839t51.31-21H787.69Q818-860 839-839t21,51.31v455.38Q860-302 839-281t-51.31,21H241.54L100-118.46ZM216-320H787.69q4.62,0 8.46-3.85t3.85-8.46V-787.69q0-4.62-3.85-8.46T787.69-800H172.31q-4.62,0-8.46,3.85T160-787.69v523.08L216-320Zm-56,0V-787.69q0-4.62 0-8.46t0-3.85t0,3.85t0,8.46v455.38q0,4.62 0,8.46t0,3.85Z" />
    </svg>
  );
  AddCommentIcon.displayName = "AddCommentIcon";
  AdsClickIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M462.23-260.77q-85.61-7.31-143.92-69.77T260-480q0-91.67 64.17-155.83T480-700q87,0 149.46,58.11t69.77,143.73L635.62-517q-12.97-54-55.86-88.5T480-640q-66,0-113,47T320-480q0,57 34.69,100T443-324l19.23,63.23Zm48,159.15Q502.67-100 495.12-100T480-100q-78.85,0-148.2-29.92T211.15-211.13T129.93-331.76T100-479.93t29.92-148.2t81.21-120.68t120.63-81.25T479.93-860t148.2,29.92t120.68,81.22T830.07-628.2T860-480q0,7.46 0,14.92t-1.62,14.92L800-468v-12q0-134-93-227T480-800T253-707T160-480t93,227t227,93q3,0 6,0t6,0l18.23,58.38Zm295.38,7.38L624.23-276L580.77-144.62L480-480L815.38-379.23L684-335.77L865.77-154.39L805.61-94.23Z" />
    </svg>
  );
  AdsClickIcon.displayName = "AdsClickIcon";
  AlternateEmailIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M480-100q-78.77,0-148.11-29.96T211.23-211.23T129.96-331.89T100-480t29.96-148.11t81.27-120.65t120.65-81.27T480-860t148.11,29.96t120.65,81.27t81.27,120.65T860-480v48.77q0,54.77-37.62,93T730-300q-35.38,0-65.62-17.31t-47.77-47.62Q590.69-334 555.35-317T480-300q-74.92,0-127.46-52.54T300-480t52.54-127.46T480-660t127.46,52.54T660-480v48.77q0,29.46 20.27,50.35T730-360t49.73-20.88T800-431.23V-480q0-134-93-227T480-800T253-707T160-480t93,227t227,93H680v60H480Zm85-295q35-35 35-85t-35-85t-85-35t-85,35t-35,85t35,85t85,35t85-35Z" />
    </svg>
  );
  AlternateEmailIcon.displayName = "AlternateEmailIcon";
  ArchiveIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M480-256.16L626.15-402.31L584-444.46l-74,74v-178H450v178l-74-74l-42.15,42.15L480-256.16ZM200-643.85v431.54q0,5.39 3.46,8.85t8.85,3.46H747.69q5.39,0 8.85-3.46t3.46-8.85V-643.85H200ZM215.39-140q-29.92,0-52.65-22.73T140-215.39V-679.77q0-12.85 4.12-24.5t12.35-21.5l56.15-67.92q9.85-12.85 24.62-19.58T268.46-820h422.3q16.46,0 31.42,6.73T747-793.69L803.54-725q8.23,9.85 12.35,21.69T820-678.61v463.23q0,29.92-22.73,52.65T744.61-140H215.39Zm0.23-563.84H744l-43.62-51.92q-1.92-1.92-4.42-3.08T690.77-760H268.85q-2.69,0-5.19,1.15t-4.42,3.08l-43.62,51.92ZM480-421.92Z" />
    </svg>
  );
  ArchiveIcon.displayName = "ArchiveIcon";
  ArrowBackIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M294.92-450L522.77-222.15L480-180L180-480L480-780l42.77,42.15L294.92-510H780v60H294.92Z" />
    </svg>
  );
  ArrowBackIcon.displayName = "ArrowBackIcon";
  ArrowDownwardIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M450-780v485.08L222.15-522.77L180-480L480-180L780-480l-42.15-42.77L510-294.92V-780H450Z" />
    </svg>
  );
  ArrowDownwardIcon.displayName = "ArrowDownwardIcon";
  ArrowForwardIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M665.08-450H180v-60H665.08L437.23-737.85L480-780L780-480L480-180l-42.77-42.15L665.08-450Z" />
    </svg>
  );
  ArrowForwardIcon.displayName = "ArrowForwardIcon";
  ArrowSelectorToolIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M314.61-393.08l87.08-121.54H584.39L314.61-726.77v333.69ZM544.85-116.93L405.62-416.62l-151,210.84V-850L757.69-454.62H497.92L635.77-159.46l-90.92,42.54ZM401.69-514.61Z" />
    </svg>
  );
  ArrowSelectorToolIcon.displayName = "ArrowSelectorToolIcon";
  ArrowUpwardIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M450-180V-665.08L222.15-437.23L180-480L480-780L780-480l-42.15,42.77L510-665.08V-180H450Z" />
    </svg>
  );
  ArrowUpwardIcon.displayName = "ArrowUpwardIcon";
  ArticleIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M290-290H550v-60H290v60Zm0-160H670v-60H290v60Zm0-160H670v-60H290v60ZM212.31-140Q182-140 161-161t-21-51.31V-747.69Q140-778 161-799t51.31-21H747.69Q778-820 799-799t21,51.31v535.38Q820-182 799-161t-51.31,21H212.31Zm0-60H747.69q4.62,0 8.46-3.85t3.85-8.46V-747.69q0-4.62-3.85-8.46T747.69-760H212.31q-4.62,0-8.46,3.85T200-747.69v535.38q0,4.62 3.85,8.46t8.46,3.85ZM200-760q0,0 0,3.46t0,8.85v535.38q0,5.39 0,8.85t0,3.46t0-3.46t0-8.85V-747.69q0-5.39 0-8.85t0-3.46Z" />
    </svg>
  );
  ArticleIcon.displayName = "ArticleIcon";
  ArticleSparkIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M290-450H670v-60H290v60Zm0-160H557.69q0-13.5 0-30t0-30H290v60ZM200-200q0,0 0-3.85t0-8.46V-747.69q0-4.62 0-8.46t0-3.85q0,7.31 0,15t0,15.39v517.31q0,4.62 0,8.46t0,3.85Zm90-90H550v-60H290v60ZM212.31-140Q182-140 161-161t-21-51.31V-747.69Q140-778 161-799t51.49-21H472.15q0,14.38 0,29.19t0,30.81H212.31q-4.62,0-8.46,3.85T200-747.69v535.38q0,4.62 3.85,8.46t8.46,3.85H747.69q4.62,0 8.46-3.85t3.85-8.46V-472.15q16,0 30.81,0t29.19,0v259.66Q820-182 799-161t-51.31,21H212.31ZM729.61-557.69q-6,0-8-6Q706.38-622 664.19-664.19t-100.5-57.42q-6-2-6-8q0-7 6-8q58.31-15.23 100.5-57.42t57.42-100.5q2-6 8-6q7,0 8,6q15.85,58.31 57.8,100.53t100.12,57.4q6,1 6,8q0,6-6,8q-58.31,15.23-100.5,57.42t-57.42,100.5q-1,6-8,6Z" />
    </svg>
  );
  ArticleSparkIcon.displayName = "ArticleSparkIcon";
  AssignmentIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M212.31-140q-29.92,0-51.11-21.19T140-212.31V-747.69q0-29.92 21.19-51.11T212.31-820h178q3.77-33.31 29.08-56.65T480-900q35.69,0 61,23.35T569.69-820h178q29.92,0 51.11,21.19T820-747.69v535.38q0,29.92-21.19,51.11T747.69-140H212.31Zm0-60H747.69q4.62,0 8.46-3.85t3.85-8.46V-747.69q0-4.62-3.85-8.46T747.69-760H212.31q-4.62,0-8.46,3.85T200-747.69v535.38q0,4.62 3.85,8.46t8.46,3.85ZM290-294.62H550v-60H290v60ZM290-450H670v-60H290v60Zm0-155.38H670v-60H290v60ZM501.5-794.65q8.5-8.5 8.5-21.5t-8.5-21.5t-21.5-8.5t-21.5,8.5t-8.5,21.5t8.5,21.5t21.5,8.5t21.5-8.5ZM200-200q0,0 0-3.85t0-8.46V-747.69q0-4.62 0-8.46t0-3.85t0,3.85t0,8.46v535.38q0,4.62 0,8.46t0,3.85Z" />
    </svg>
  );
  AssignmentIcon.displayName = "AssignmentIcon";
  AtrIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M258.46-186.93q-45.19,0-76.83-31.63T150-295.39t31.63-76.83t76.83-31.63t76.83,31.63t31.63,76.83t-31.63,76.83t-76.83,31.63Zm443.07,0q-45.19,0-76.83-31.63t-31.63-76.83t31.63-76.83t76.83-31.63t76.83,31.63T810-295.39t-31.63,76.83t-76.83,31.63ZM403.27-587.79q-31.73-31.63-31.73-76.83t31.73-76.83T480-773.07t76.73,31.63t31.73,76.83t-31.73,76.83T480-556.15t-76.73-31.63Z" />
    </svg>
  );
  AtrIcon.displayName = "AtrIcon";
  AttachFileIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M706.92-334.23q0,97.46-67.81,165.85T474.23-100q-97.46,0-165.46-68.38t-68-165.85V-693.85q0-69.23 48.08-117.69T406.15-860t117.31,48.46t48.08,117.69v340.38q0,40.61-28.35,69.35t-68.96,28.73t-69.35-28.54t-28.73-69.54V-704.61h60v351.15q0,16.08 10.81,27.08t26.89,11t26.89-11t10.81-27.08V-694.23q-0.62-44.31-30.85-75.04T406.15-800t-74.85,30.92t-30.54,75.23v359.61q-0.62,72.54 50.15,123.38T474.23-160q71.54,0 121.5-50.85t51.19-123.38V-704.61h60v370.38Z" />
    </svg>
  );
  AttachFileIcon.displayName = "AttachFileIcon";
  AudioSparkIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M370.77-100V-700.38h60V-100h-60ZM180-215.77V-584.61h60v368.84H180Zm381.54-77.31V-507.31h60v214.23h-60ZM729.61-557.69q-6,0-8-6Q706.38-622 664.19-664.19t-100.5-57.42q-6-2-6-8q0-7 6-8q58.31-15.23 100.5-57.42t57.42-100.5q2-6 8-6q7,0 8,6q15.85,58.31 57.8,100.53t100.12,57.4q6,1 6,8q0,6-6,8q-58.31,15.23-100.5,57.42t-57.42,100.5q-1,6-8,6Z" />
    </svg>
  );
  AudioSparkIcon.displayName = "AudioSparkIcon";
  AutoAwesomeIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M740-616.16L697.69-710l-93.84-42.31l93.84-42.31L740-888.46l42.31,93.84l93.84,42.31L782.31-710L740-616.16Zm0,544.61l-42.31-93.84l-93.84-42.31L697.69-250L740-343.84L782.31-250l93.84,42.31l-93.84,42.31L740-71.54ZM355.38-208.47L270.77-395.39L83.85-480l186.92-84.61l84.61-186.92L440-564.61L626.92-480L440-395.39L355.38-208.47Zm0-145.53l40-86l86-40l-86-40l-40-86l-40,86l-86,40l86,40l40,86Zm0-126Z" />
    </svg>
  );
  AutoAwesomeIcon.displayName = "AutoAwesomeIcon";
  BallotIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M480-560H672.31v-60H480v60Zm0,220H672.31v-60H480v60ZM405.73-544.27q18.88-18.88 18.88-45.73t-18.88-45.73T360-654.61t-45.73,18.88T295.39-590t18.88,45.73T360-525.39t45.73-18.88Zm0,220q18.88-18.88 18.88-45.73t-18.88-45.73T360-434.61t-45.73,18.88T295.39-370t18.88,45.73T360-305.39t45.73-18.88ZM212.31-140Q182-140 161-161t-21-51.31V-747.69Q140-778 161-799t51.31-21H747.69Q778-820 799-799t21,51.31v535.38Q820-182 799-161t-51.31,21H212.31Zm0-60H747.69q4.62,0 8.46-3.85t3.85-8.46V-747.69q0-4.62-3.85-8.46T747.69-760H212.31q-4.62,0-8.46,3.85T200-747.69v535.38q0,4.62 3.85,8.46t8.46,3.85ZM200-760q0,0 0,3.46t0,8.85v535.38q0,5.39 0,8.85t0,3.46t0-3.46t0-8.85V-747.69q0-5.39 0-8.85t0-3.46Z" />
    </svg>
  );
  BallotIcon.displayName = "BallotIcon";
  BarChart4BarsIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M100-140v-60H860v60H100Zm40-115.38V-500H240v244.61H140Zm193.08,0V-700h100v444.61h-100Zm193.46,0V-580h100v324.61h-100Zm193.46,0V-820H820v564.61H720Z" />
    </svg>
  );
  BarChart4BarsIcon.displayName = "BarChart4BarsIcon";
  BlockIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M331.86-129.92q-69.37-29.92-120.68-81.21T129.93-331.76T100-479.93t29.92-148.2t81.21-120.68t120.63-81.25T479.93-860t148.2,29.92t120.68,81.21t81.25,120.63T860-480.07t-29.92,148.2T748.87-211.18T628.24-129.93T480.07-100t-148.2-29.92ZM480-160q56.29,0 108.42-19.04t95.28-55.12L234.15-683.69q-35.69,43.15-54.92,95.28T160-480q0,134 93,227t227,93ZM725.85-276.31q36.08-43.15 55.12-95.28T800-480q0-134-93-227T480-800q-56.43,0-108.68,18.85t-95.02,55.31L725.85-276.31ZM480-480Z" />
    </svg>
  );
  BlockIcon.displayName = "BlockIcon";
  BoltIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M422-232L629-480H469l29-227L313-440H452L422-232ZM343.08-102.31l40-277.69h-185L527.69-855.77h49.23L537.31-540h220l-365,437.69H343.08ZM471-470Z" />
    </svg>
  );
  BoltIcon.displayName = "BoltIcon";
  BookIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M252.31-100Q222-100 201-121t-21-51.31V-787.69Q180-818 201-839t51.31-21H707.69Q738-860 759-839t21,51.31v615.38Q780-142 759-121t-51.31,21H252.31Zm0-60H707.69q4.62,0 8.46-3.85t3.85-8.46V-787.69q0-4.62-3.85-8.46T707.69-800H640v262.31l-90-53.85l-90,53.85V-800H252.31q-4.62,0-8.46,3.85T240-787.69v615.38q0,4.62 3.85,8.46t8.46,3.85ZM240-160q0,0 0-3.85t0-8.46V-787.69q0-4.62 0-8.46t0-3.85t0,3.85t0,8.46v615.38q0,4.62 0,8.46t0,3.85ZM460-537.69l90-53.85l90,53.85l-90-53.85l-90,53.85Z" />
    </svg>
  );
  BookIcon.displayName = "BookIcon";
  BookmarkIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M220-150V-747.69Q220-778 241-799t51.31-21H667.69Q698-820 719-799t21,51.31V-150L480-261.54L220-150Zm60-92l200-86l200,86V-747.69q0-4.62-3.85-8.46T667.69-760H292.31q-4.62,0-8.46,3.85T280-747.69V-242Zm0-518q0,0 3.85,0t8.46,0H667.69q4.62,0 8.46,0t3.85,0H480H280Z" />
    </svg>
  );
  BookmarkIcon.displayName = "BookmarkIcon";
  BugReportIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M480-200q66,0 113-47t47-113V-520q0-66-47-113T480-680T367-633T320-520v160q0,66 47,113t113,47ZM406.15-330H553.85v-60H406.15v60Zm0-160H553.85v-60H406.15v60ZM480-440Zm0,300q-59.61,0-110.11-29.31T289.69-250H180v-60h87.08q-6.08-24.62-6.58-49.81T260-410H180v-60h80q0-25.39 0.12-50.58T267.08-570H180v-60H289.69q14.38-24.54 34-44.73t44.92-34.04l-67.85-69.08l41.38-41.38L427.39-734q25.69-7.85 52-7.85t52,7.85l87.23-85.23L660-777.85l-69.08,69.08q25.31,13.85 45.15,33.73T670.31-630H780v60H692.92q6.85,24.23 6.96,49.42T700-470h80v60H700q0,25-0.5,50.19T692.92-310H780v60H670.31q-29.69,51.38-80.19,80.69T480-140Z" />
    </svg>
  );
  BugReportIcon.displayName = "BugReportIcon";
  BuildIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M699.08-135.85l-252-253.23q-21.15,9.15-43.01,14.12T357.69-370q-95.83,0-162.92-67.08T127.69-600q0-31 7.88-59.27T158-713.08L301.69-570.15L387.54-656L245.39-798.92q25.54-14.54 53.46-22.81T357.69-830q95.83,0 162.92,67.08T587.69-600q0,25.31-4.77,47.15t-14.31,42.23l253.23,252q10.46,10.6 10.46,25.61t-10.38,25.39L749.3-134.99q-10.38,10.38-25.07,9.99t-25.15-10.85Zm25.54-60l36.62-36.62L494.85-498.85q16.85-20.77 24.85-47.27t8-53.88q0-66.54-47.54-117.77T359.84-768l86.69,86.69q10.85,10.85 10.85,25.31t-10.85,25.31L327-511.15q-10.85,10.85-25.31,10.85t-25.31-10.85l-86.69-86.69q0.15,77 51.77,122.43T357.69-430q26.26,0 52.51-7.81t48.03-24.42L724.62-195.84ZM472-486.46Z" />
    </svg>
  );
  BuildIcon.displayName = "BuildIcon";
  CachedIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M482-170q-129.77,0-220.88-90.31T170-480v-31.23l-74,74L53.85-479.38L200-625.54L346.15-479.38L304-437.23l-74-74V-480q0,104.23 73.38,177.12T482-230q24.85,0 49.65-5.42t48.42-16.27l45,45q-33.77,18.15-69.73,27.42T482-170ZM760-334.46L613.85-480.62L656-522.77l74,74V-480q0-104.23-73.38-177.12T478-730q-24.85,0-49.65,5.42t-48.42,16.27l-45-45q33.77-18.15 69.73-27.42T478-790q129.77,0 220.88,90.31T790-480v31.23l74-74l42.15,42.15L760-334.46Z" />
    </svg>
  );
  CachedIcon.displayName = "CachedIcon";
  CallSplitIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M450-180V-467.85l-210-210V-560H180V-780H400v60H282.15L510-492.15V-180H450ZM580.15-536.77l-43.38-43.38L677.85-720H560v-60H780v220H720V-677.85L580.15-536.77Z" />
    </svg>
  );
  CallSplitIcon.displayName = "CallSplitIcon";
  CancelIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M336-293.85l144-144l144,144L666.15-336l-144-144l144-144L624-666.15l-144,144l-144-144L293.85-624l144,144l-144,144L336-293.85ZM480.07-100q-78.84,0-148.2-29.92T211.18-211.13T129.93-331.76T100-479.93t29.92-148.2t81.21-120.68t120.63-81.25T479.93-860t148.2,29.92t120.68,81.21t81.25,120.63T860-480.07t-29.92,148.2T748.87-211.18T628.24-129.93T480.07-100ZM480-160q134,0 227-93t93-227T707-707T480-800T253-707T160-480t93,227t227,93Zm0-320Z" />
    </svg>
  );
  CancelIcon.displayName = "CancelIcon";
  ChatIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M250-410H550v-60H250v60Zm0-120H710v-60H250v60Zm0-120H710v-60H250v60ZM100-118.46V-787.69Q100-818 121-839t51.31-21H787.69Q818-860 839-839t21,51.31v455.38Q860-302 839-281t-51.31,21H241.54L100-118.46ZM216-320H787.69q4.62,0 8.46-3.85t3.85-8.46V-787.69q0-4.62-3.85-8.46T787.69-800H172.31q-4.62,0-8.46,3.85T160-787.69v523.08L216-320Zm-56,0V-787.69q0-4.62 0-8.46t0-3.85t0,3.85t0,8.46v455.38q0,4.62 0,8.46t0,3.85Z" />
    </svg>
  );
  ChatIcon.displayName = "ChatIcon";
  ChatAddOnIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M130-184.23V-757.69q0-29.83 21.24-51.07T202.31-830H677.69q29.83,0 51.07,21.24T750-757.69v199.54q-7.5-1.23-15-1.54T720-560t-15,0.31t-15,1.54V-757.69q0-5.39-3.46-8.85T677.69-770H202.31q-5.39,0-8.85,3.46T190-757.69V-350H481.85q-1.23,7.5-1.54,15T480-320t0.31,15t1.54,15H235.77L130-184.23ZM282.31-610H597.69v-60H282.31v60Zm0,160H477.69v-60H282.31v60ZM690-170V-290H570v-60H690V-470h60v120H870v60H750v120H690ZM190-350V-757.69q0-5.39 0-8.85t0-3.46t0,3.46t0,8.85v199.54q0,30.77 0,86T190-350Z" />
    </svg>
  );
  ChatAddOnIcon.displayName = "ChatAddOnIcon";
  ChatBubbleIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M100-118.46V-787.69Q100-818 121-839t51.31-21H787.69Q818-860 839-839t21,51.31v455.38Q860-302 839-281t-51.31,21H241.54L100-118.46ZM216-320H787.69q4.62,0 8.46-3.85t3.85-8.46V-787.69q0-4.62-3.85-8.46T787.69-800H172.31q-4.62,0-8.46,3.85T160-787.69v523.08L216-320Zm-56,0V-787.69q0-4.62 0-8.46t0-3.85t0,3.85t0,8.46v455.38q0,4.62 0,8.46t0,3.85Z" />
    </svg>
  );
  ChatBubbleIcon.displayName = "ChatBubbleIcon";
  ChatDashedIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M100-483.85V-636.15h60v152.31H100Zm0,365.38V-396.15h60v131.54L216-320H316.15v60H241.54L100-118.46ZM403.85-260v-60H556.15v60H403.85Zm240,0v-60H787.69q4.62,0 8.46-3.85t3.85-8.46v-63.84h60v63.84Q860-302 839-281t-51.31,21H643.85ZM800-483.85V-636.15h60v152.31H800Zm0-239.38v-64.46q0-4.62-3.85-8.46T787.69-800H643.85v-60H787.69Q818-860 839-839t21,51.31v64.46H800ZM403.85-800v-60H556.15v60H403.85ZM100-723.23v-64.46Q100-818 121-839t51.31-21H316.15v60H172.31q-4.62,0-8.46,3.85T160-787.69v64.46H100Z" />
    </svg>
  );
  ChatDashedIcon.displayName = "ChatDashedIcon";
  ChatErrorIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M376-414.23L480-517.85L584-414.23L625.77-456L522.15-560L625.77-664L584-705.77L480-602.15L376-705.77L334.23-664L437.85-560L334.23-456L376-414.23ZM100-118.46V-787.69Q100-818 121-839t51.31-21H787.69Q818-860 839-839t21,51.31v455.38Q860-302 839-281t-51.31,21H241.54L100-118.46ZM216-320H787.69q4.62,0 8.46-3.85t3.85-8.46V-787.69q0-4.62-3.85-8.46T787.69-800H172.31q-4.62,0-8.46,3.85T160-787.69v523.08L216-320Zm-56,0V-787.69q0-4.62 0-8.46t0-3.85t0,3.85t0,8.46v455.38q0,4.62 0,8.46t0,3.85Z" />
    </svg>
  );
  ChatErrorIcon.displayName = "ChatErrorIcon";
  CheckIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M382-339.38L727.54-684.92q8.92-8.92 20.88-9.12t21.27,9.12T779-663.54t-9.31,21.38l-362.38,363Q396.46-268.31 382-268.31t-25.31-10.85l-167-167q-8.92-8.92-8.81-21.19t9.42-21.58t21.38-9.31t21.38,9.31L382-339.38Z" />
    </svg>
  );
  CheckIcon.displayName = "CheckIcon";
  CheckAlertIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M382-253.85L168.62-467.23L211.38-510L382-339.38L748.62-706l42.77,42.77L382-253.85ZM586-119.92q-52.54-52.23-52.54-127.77q0-74.92 52.54-127.46t127.46-52.54t127.46,52.54t52.54,127.46q0,75.54-52.54,127.77T713.46-67.69T586-119.92Zm127.46-19.31q8,0 13.62-5.62t5.62-13.62t-5.62-13.62t-13.62-5.62t-13.62,5.62t-5.62,13.62t5.62,13.62t13.62,5.62Zm-17.69-76.92h35.38v-140H695.77v140Z" />
    </svg>
  );
  CheckAlertIcon.displayName = "CheckAlertIcon";
  CheckCircleIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M423.23-309.85L692.15-578.77L650-620.92L423.23-394.15l-114-114L267.08-466L423.23-309.85ZM480.07-100q-78.84,0-148.2-29.92T211.18-211.13T129.93-331.76T100-479.93t29.92-148.2t81.21-120.68t120.63-81.25T479.93-860t148.2,29.92t120.68,81.21t81.25,120.63T860-480.07t-29.92,148.2T748.87-211.18T628.24-129.93T480.07-100ZM480-160q134,0 227-93t93-227T707-707T480-800T253-707T160-480t93,227t227,93Zm0-320Z" />
    </svg>
  );
  CheckCircleIcon.displayName = "CheckCircleIcon";
  ChecklistIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M227.77-221.92L100-349.69l41.77-41.77l85,85l170-170l41.77,42.77L227.77-221.92Zm0-304.61L100-654.31l41.77-41.77l85,85l170-170l41.77,42.77L227.77-526.54ZM520.38-297.69v-60h340v60h-340Zm0-304.61v-60h340v60h-340Z" />
    </svg>
  );
  ChecklistIcon.displayName = "ChecklistIcon";
  ChevronLeftIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M560-253.85L333.85-480L560-706.15L602.15-664l-184,184l184,184L560-253.85Z" />
    </svg>
  );
  ChevronLeftIcon.displayName = "ChevronLeftIcon";
  ChevronRightIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M517.85-480l-184-184L376-706.15L602.15-480L376-253.85L333.85-296l184-184Z" />
    </svg>
  );
  ChevronRightIcon.displayName = "ChevronRightIcon";
  ChevronRightRoundedIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M517.85-480L354.92-642.92q-8.31-8.31-8.5-20.88t8.5-21.27T376-693.77t21.08,8.69L576.85-505.31q5.62,5.62 7.92,11.85T587.08-480t-2.31,13.46t-7.92,11.85L397.08-274.92q-8.31,8.31-20.88,8.5t-21.27-8.5T346.23-296t8.69-21.08L517.85-480Z" />
    </svg>
  );
  ChevronRightRoundedIcon.displayName = "ChevronRightRoundedIcon";
  ChromeProductIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M375.46-372.46Q418.62-329.31 480-329.31t104.54-43.15T627.69-477T584.54-581.54T480-624.69T375.46-581.54T332.31-477t43.15,104.54ZM480-255.46q11.85,0 23.08-1.19t22.08-3.81L438.46-110.77Q299-126.62 204.89-230.08t-94.11-246.8q0-38.84 7.42-75.37t22.27-69.82l147.62,255.8q28.6,49.87 79.35,80.34T480-255.46Zm0.09-443.07q-73.82,0-131.04,42.92T269.69-546.23L183-695.92q50.77-68.61 127.78-109.46t169.23-40.85q91.3,0 167.76,40.23T775.38-698.54H480.09Zm337.83,73.85q15.46,33.92 23.38,71.04t7.92,76.78q0,142.99-93.61,246.31T524.15-110.77L671.97-366.3q13.86-23.98 21.71-52.12T701.54-477q0-43.33-15.15-80.66t-41.85-67.03H817.92Z" />
    </svg>
  );
  ChromeProductIcon.displayName = "ChromeProductIcon";
  CircleIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M480.07-100q-78.84,0-148.2-29.92T211.18-211.13T129.93-331.76T100-479.93t29.92-148.2t81.21-120.68t120.63-81.25T479.93-860t148.2,29.92t120.68,81.21t81.25,120.63T860-480.07t-29.92,148.2T748.87-211.18T628.24-129.93T480.07-100ZM480-160q134,0 227-93t93-227T707-707T480-800T253-707T160-480t93,227t227,93Zm0-320Z" />
    </svg>
  );
  CircleIcon.displayName = "CircleIcon";
  CleaningServicesIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M140-60V-317.31q0-78.21 55.12-133.34t133.34-55.12h45.77V-827.31q0-29.99 21-51.34T446.15-900h67.69q29.92,0 50.92,21.35t21,51.34v321.54h45.39q78.37,0 133.61,55.12T820-317.31V-60H140Zm60-60h95V-250.39q0-12.75 8.63-21.37t21.38-8.62t21.37,8.62T355-250.39V-120h95V-250.39q0-12.75 8.63-21.37t21.38-8.62t21.37,8.62T510-250.39V-120h95V-250.39q0-12.75 8.63-21.37t21.38-8.62t21.37,8.62T665-250.39V-120h95V-317.31q0-53.85-37.58-91.15t-91.27-37.31H328.46q-53.53,0-90.99,37.47T200-317.31V-120ZM525.77-505.77V-827.31q0-5.39-3.46-9.04T513.85-840H446.15q-5,0-8.46,3.65t-3.46,9.04v321.54h91.54Zm0,0H434.23q0,0 3.46,0t8.46,0h67.69q5,0 8.46,0t3.46,0Z" />
    </svg>
  );
  CleaningServicesIcon.displayName = "CleaningServicesIcon";
  CloseIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M480-437.85L277.08-234.92q-8.31,8.31-20.88,8.5t-21.27-8.5T226.23-256t8.69-21.08L437.85-480L234.92-682.92q-8.31-8.31-8.5-20.88t8.5-21.27T256-733.77t21.08,8.69L480-522.15L682.92-725.08q8.31-8.31 20.88-8.5t21.27,8.5T733.77-704t-8.69,21.08L522.15-480L725.08-277.08q8.31,8.31 8.5,20.88t-8.5,21.27T704-226.23t-21.08-8.69L480-437.85Z" />
    </svg>
  );
  CloseIcon.displayName = "CloseIcon";
  CloseFullscreenIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M141.77-100L100-141.77L378.23-420H180v-60H480v300H420V-378.23L141.77-100ZM480-480V-780h60v198.23L818.23-860L860-818.23L581.77-540H780v60H480Z" />
    </svg>
  );
  CloseFullscreenIcon.displayName = "CloseFullscreenIcon";
  CloudIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M260-180q-82.92,0-141.46-57.61T60-378.15q0-73.38 47-130.54t119.92-67.61Q246.15-666 317.12-723T480-780q108.54,0 184.27,75.73T740-520v20h12.31q63.23,4.92 105.46,50.85T900-340q0,66.92-46.54,113.46T740-180H260Zm0-60H740q42,0 71-29t29-71t-29-71t-71-29H680v-80q0-83-58.5-141.5T480-720T338.5-661.5T280-520H260q-58,0-99,41t-41,99t41,99t99,41ZM480-480Z" />
    </svg>
  );
  CloudIcon.displayName = "CloudIcon";
  CodeIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M320-253.85L93.85-480L320-706.15l42.77,42.77l-184,184L362.15-296L320-253.85Zm320,0l-42.77-42.77l184-184L597.85-664L640-706.15L866.15-480L640-253.85Z" />
    </svg>
  );
  CodeIcon.displayName = "CodeIcon";
  CodeBlocksIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M384-349.85l42.15-42.77L338.77-480l87-87l-42.15-42.77L253.85-480L384-349.85Zm192,0L706.15-480L576-610.15l-42.15,42.77L621.23-480l-87.38,87.38L576-349.85ZM212.31-140Q182-140 161-161t-21-51.31V-747.69Q140-778 161-799t51.31-21H747.69Q778-820 799-799t21,51.31v535.38Q820-182 799-161t-51.31,21H212.31Zm0-60H747.69q4.62,0 8.46-3.85t3.85-8.46V-747.69q0-4.62-3.85-8.46T747.69-760H212.31q-4.62,0-8.46,3.85T200-747.69v535.38q0,4.62 3.85,8.46t8.46,3.85ZM200-760q0,0 0,3.46t0,8.85v535.38q0,5.39 0,8.85t0,3.46t0-3.46t0-8.85V-747.69q0-5.39 0-8.85t0-3.46Z" />
    </svg>
  );
  CodeBlocksIcon.displayName = "CodeBlocksIcon";
  CodeXmlIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M240-294.23L54.23-480L240-665.77L282.15-624L138.77-480L282.15-336L240-294.23ZM411.46-160.69l-56.77-17.85L548.54-799.31l57.15,17.85L411.46-160.69ZM720-294.23L677.85-336L821.23-480L677.85-624L720-665.77L905.77-480L720-294.23Z" />
    </svg>
  );
  CodeXmlIcon.displayName = "CodeXmlIcon";
  CollapseAllIcon2 = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M296-93.85L253.85-136L480-362.15L706.15-136L664-93.85l-184-184l-184,184Zm184-504L253.85-824L296-866.15l184,184l184-184L706.15-824L480-597.85Z" />
    </svg>
  );
  CollapseAllIcon2.displayName = "CollapseAllIcon";
  CommitIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M356.54-335.5q-52-45.5-64.46-114.5H100v-60H292.08q12.46-69 64.46-114.5T480-670t123.65,45.5T667.92-510H860v60H667.92q-12.08,69-64.27,114.5T480-290T356.54-335.5ZM480-350q53.85,0 91.92-38.08T610-480t-38.08-91.92T480-610t-91.92,38.08T350-480t38.08,91.92T480-350Z" />
    </svg>
  );
  CommitIcon.displayName = "CommitIcon";
  CompareArrowsIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M320-180.39l-42.15-42.77L391.23-336.54H100v-60H391.23L277.85-509.92L320-552.69L506.15-366.54L320-180.39ZM640-407.69L453.85-593.85L640-780l42.15,42.77L568.77-623.84H860v60H568.77L682.15-450.46L640-407.69Z" />
    </svg>
  );
  CompareArrowsIcon.displayName = "CompareArrowsIcon";
  ComputerIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M55.39-150.77v-60H904.61v60H55.39Zm116.92-100q-30.31,0-51.31-21t-21-51.31V-738.46q0-30.31 21-51.31t51.31-21H787.69q30.31,0 51.31,21t21,51.31v415.38q0,30.31-21,51.31t-51.31,21H172.31Zm0-60H787.69q4.62,0 8.46-3.85t3.85-8.46V-738.46q0-4.62-3.85-8.46t-8.46-3.85H172.31q-4.62,0-8.46,3.85T160-738.46v415.38q0,4.62 3.85,8.46t8.46,3.85Zm-12.31,0q0,0 0-3.85t0-8.46V-738.46q0-4.62 0-8.46t0-3.85t0,3.85t0,8.46v415.38q0,4.62 0,8.46t0,3.85Z" />
    </svg>
  );
  ComputerIcon.displayName = "ComputerIcon";
  ComputerRoundedIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M85.39-150.77q-12.77,0-21.38-8.62t-8.62-21.38T64-202.15t21.38-8.62H874.61q12.77,0 21.38,8.62t8.62,21.38T896-159.39t-21.38,8.62H85.39Zm86.92-100q-30.31,0-51.31-21t-21-51.31V-738.46q0-30.31 21-51.31t51.31-21H787.69q30.31,0 51.31,21t21,51.31v415.38q0,30.31-21,51.31t-51.31,21H172.31Zm0-60H787.69q4.62,0 8.46-3.85t3.85-8.46V-738.46q0-4.62-3.85-8.46t-8.46-3.85H172.31q-4.62,0-8.46,3.85T160-738.46v415.38q0,4.62 3.85,8.46t8.46,3.85Zm-12.31,0q0,0 0-3.85t0-8.46V-738.46q0-4.62 0-8.46t0-3.85t0,3.85t0,8.46v415.38q0,4.62 0,8.46t0,3.85Z" />
    </svg>
  );
  ComputerRoundedIcon.displayName = "ComputerRoundedIcon";
  ContentCopyIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M362.31-260Q332-260 311-281t-21-51.31V-787.69Q290-818 311-839t51.31-21H697.69Q728-860 749-839t21,51.31v455.38Q770-302 749-281t-51.31,21H362.31Zm0-60H697.69q4.62,0 8.46-3.85t3.85-8.46V-787.69q0-4.62-3.85-8.46T697.69-800H362.31q-4.62,0-8.46,3.85T350-787.69v455.38q0,4.62 3.85,8.46t8.46,3.85Zm-140,200Q192-120 171-141t-21-51.31V-677.69q0-12.77 8.62-21.38T180-707.69t21.38,8.62T210-677.69v485.38q0,4.62 3.85,8.46t8.46,3.85H587.69q12.77,0 21.38,8.62T617.69-150t-8.62,21.38T587.69-120H222.31ZM350-320q0,0 0-3.85t0-8.46V-787.69q0-4.62 0-8.46t0-3.85t0,3.85t0,8.46v455.38q0,4.62 0,8.46t0,3.85Z" />
    </svg>
  );
  ContentCopyIcon.displayName = "ContentCopyIcon";
  CreateNewFolderIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M570-330h60v-80h80v-60H630v-80H570v80H490v60h80v80ZM172.31-180Q142-180 121-201t-21-51.31V-707.69Q100-738 121-759t51.31-21H391.92l80,80H787.69Q818-700 839-679t21,51.31v375.38Q860-222 839-201t-51.31,21H172.31Zm0-60H787.69q5.39,0 8.85-3.46t3.46-8.85V-627.69q0-5.39-3.46-8.85T787.69-640H447.38l-80-80H172.31q-5.39,0-8.85,3.46T160-707.69v455.38q0,5.39 3.46,8.85t8.85,3.46ZM160-240q0,0 0-3.46t0-8.85V-707.69q0-5.39 0-8.85t0-3.46v80q0,0 0,3.46t0,8.85v375.38q0,5.39 0,8.85t0,3.46Z" />
    </svg>
  );
  CreateNewFolderIcon.displayName = "CreateNewFolderIcon";
  CreateNewFolderRoundedIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M172.31-180Q142-180 121-201t-21-51.31V-707.69Q100-738 121-759t51.31-21H362q14.46,0 27.81,5.62T413-758.92L471.92-700H787.69Q818-700 839-679t21,51.31v375.38Q860-222 839-201t-51.31,21H172.31Zm0-60H787.69q5.39,0 8.85-3.46t3.46-8.85V-627.69q0-5.39-3.46-8.85T787.69-640H447.38l-76.54-76.54q-1.92-1.92-4.04-2.69T362.38-720H172.31q-5.39,0-8.85,3.46T160-707.69v455.38q0,5.39 3.46,8.85t8.85,3.46ZM160-240q0,0 0-3.46t0-8.85V-707.69q0-5.39 0-8.85t0-3.46t0,0.77t0,2.69V-640q0,0 0,3.46t0,8.85v375.38q0,5.39 0,8.85t0,3.46ZM570-410v50q0,12.77 8.62,21.38T600-330t21.38-8.62T630-360v-50h50q12.77,0 21.38-8.62T710-440t-8.62-21.38T680-470H630v-50q0-12.77-8.62-21.38T600-550t-21.38,8.62T570-520v50H520q-12.77,0-21.38,8.62T490-440t8.62,21.38T520-410h50Z" />
    </svg>
  );
  CreateNewFolderRoundedIcon.displayName = "CreateNewFolderRoundedIcon";
  DarkModeIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M481.15-140q-141.67,0-240.83-99.17T141.16-480q0-135.77 92.11-232.88T458.84-818.08q8.61,0 16.92,0.62t16.31,1.85Q461.46-787 443.31-746.46T425.15-660q0,98.33 68.83,167.17T661.15-424q46.54,0 86.77-18.15t68.46-48.77q1.23,8 1.85,16.31t0.62,16.92q-7.69,133.46-104.81,225.57T481.15-140Zm0-60q88,0 158-48.5t102-126.5q-20,5-40,8t-40,3q-123,0-209.5-86.5T365.15-660q0-20 3-40t8-40q-78,32-126.5,102t-48.5,158q0,116 82,198t198,82Zm-10-270Z" />
    </svg>
  );
  DarkModeIcon.displayName = "DarkModeIcon";
  DashboardIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M530-600V-820H820v220H530ZM140-460V-820H430v360H140ZM530-140V-500H820v360H530Zm-390,0V-360H430v220H140Zm60-380H370V-760H200v240ZM590-200H760V-440H590v240Zm0-460H760V-760H590v100ZM200-200H370V-300H200v100ZM370-520ZM590-660Zm0,220ZM370-300Z" />
    </svg>
  );
  DashboardIcon.displayName = "DashboardIcon";
  DashboardCustomizeIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M130-830H430v300H130V-830Zm60,60v180V-770Zm340-60H830v300H530V-830Zm60,60v180V-770ZM130-430H430v300H130V-430Zm60,60v180V-370Zm460-60h60v120H830v60H710v120H650V-250H530v-60H650V-430ZM590-770v180H770V-770H590Zm-400,0v180H370V-770H190Zm0,400v180H370V-370H190Z" />
    </svg>
  );
  DashboardCustomizeIcon.displayName = "DashboardCustomizeIcon";
  DashboardCustomizeRoundedIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M166.15-530q-15.37,0-25.76-10.39T130-566.15V-793.85q0-15.37 10.39-25.76T166.15-830H393.85q15.37,0 25.76,10.39T430-793.85v227.69q0,15.37-10.39,25.76T393.85-530H166.15ZM190-770v180V-770ZM566.15-530q-15.37,0-25.76-10.39T530-566.15V-793.85q0-15.37 10.39-25.76T566.15-830H793.85q15.37,0 25.76,10.39T830-793.85v227.69q0,15.37-10.39,25.76T793.85-530H566.15ZM590-770v180V-770ZM166.15-130q-15.37,0-25.76-10.39T130-166.15V-393.85q0-15.37 10.39-25.76T166.15-430H393.85q15.37,0 25.76,10.39T430-393.85v227.69q0,15.37-10.39,25.76T393.85-130H166.15ZM190-370v180V-370ZM679.99-130q-12.76,0-21.37-8.62T650-160v-90H559q-12.38,0-20.69-8.63T530-280.01t8.62-21.37T560-310h90v-91q0-12.38 8.63-20.69T680.01-430t21.37,8.62T710-400v90h91q12.38,0 20.69,8.63T830-279.99t-8.62,21.37T800-250H710v91q0,12.38-8.63,20.69T679.99-130ZM590-770v180H770V-770H590Zm-400,0v180H370V-770H190Zm0,400v180H370V-370H190Z" />
    </svg>
  );
  DashboardCustomizeRoundedIcon.displayName = "DashboardCustomizeRoundedIcon";
  DataObjectIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M570.77-180v-60h98.84q21.23,0 35.81-14.38T720-289.23v-82.31q0-35.69 21.23-64t55.31-39.38v-10.15q-34.08-11.08-55.31-39.38t-21.23-64v-82.31q0-20.46-14.58-34.85T669.61-720H570.77v-60h98.84q46.15,0 78.27,31.92T780-670.77v82.31q0,21.23 14.96,35.62t36.58,14.38H860v116.92H831.54q-21.62,0-36.58,14.38T780-371.54v82.31q0,45.38-32.12,77.31T669.61-180H570.77Zm-280.38,0q-45.77,0-78.08-31.92T180-289.23v-82.31q0-21.23-14.96-35.62t-36.58-14.38H100V-538.46h28.46q21.62,0 36.58-14.38T180-588.46v-82.31q0-45.38 32.31-77.31T290.39-780h99.23v60H290.39q-20.85,0-35.62,14.38T240-670.77v82.31q0,35.69-21.04,64t-55.5,39.38v10.15q34.46,11.08 55.5,39.38t21.04,64v82.31q0,20.46 14.77,34.85T290.39-240h99.23v60H290.39Z" />
    </svg>
  );
  DataObjectIcon.displayName = "DataObjectIcon";
  DeleteIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M292.31-140q-29.92,0-51.11-21.19T220-212.31V-720H180v-60H360v-35.38H600V-780H780v60H740v507.69Q740-182 719-161t-51.31,21H292.31ZM680-720H280v507.69q0,5.39 3.46,8.85t8.85,3.46H667.69q4.62,0 8.46-3.85t3.85-8.46V-720ZM376.16-280h60V-640h-60v360Zm147.69,0h60V-640h-60v360ZM280-720v507.69q0,5.39 0,8.85t0,3.46t0-3.46t0-8.85V-720Z" />
    </svg>
  );
  DeleteIcon.displayName = "DeleteIcon";
  DeployedCodeIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M450-177.23V-462.77L200-607.54v278.62q0,3.08 1.54,5.77t4.62,4.62L450-177.23Zm60,0L753.85-318.54q3.08-1.92 4.62-4.62t1.54-5.77V-607.54L510-462.77v285.54ZM480-514.46L727-657.23L486.15-796.54q-3.08-1.92-6.15-1.92t-6.15,1.92L233-657.23L480-514.46ZM176.16-265.85q-17.08-9.85-26.62-26.31T140-328.31V-631.69q0-19.69 9.54-36.15t26.62-26.31L443.85-848.23q17.08-9.85 36.15-9.85t36.15,9.85L783.84-694.15q17.08,9.85 26.62,26.31T820-631.69v303.38q0,19.69-9.54,36.15t-26.62,26.31L516.15-111.77q-17.08,9.85-36.15,9.85t-36.15-9.85L176.16-265.85ZM480-480Z" />
    </svg>
  );
  DeployedCodeIcon.displayName = "DeployedCodeIcon";
  DeployedCodeUpdateIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M720-93.08L830.77-203.85l-24.92-24.92l-68.15,68.15V-316.92H702.31v156.31l-68.15-68.15l-24.92,24.92L720-93.08ZM473.85-796.54L233-657.23L480-514.46L727-657.23L486.15-796.54q-3.08-1.92-6.15-1.92t-6.15,1.92ZM140-328.31V-631.69q0-19.69 9.49-36.07t26.66-26.39L443.85-848.23q9.23-5 17.75-7.42t18.38-2.42t18.9,2.42t17.27,7.42L783.84-694.15q17.17,10.01 26.66,26.39T820-631.69v148.61q-13.5,0-30,0t-30,0V-607.54l-281,162l-279-162v278.62q0,3.08 1.54,5.77t4.62,4.62L452.31-175.69q0,15.64 0,34.27t0,34.27L176.16-265.85q-17.17-10.01-26.66-26.39T140-328.31ZM592.54-77.54Q540-130.08 540-205t52.54-127.46T720-385t127.46,52.54T900-205T847.46-77.54T720-25T592.54-77.54ZM480-486.38Z" />
    </svg>
  );
  DeployedCodeUpdateIcon.displayName = "DeployedCodeUpdateIcon";
  DescriptionIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M330-250H630v-60H330v60Zm0-160H630v-60H330v60ZM252.31-100Q222-100 201-121t-21-51.31V-787.69Q180-818 201-839t51.31-21H570L780-650v477.69Q780-142 759-121t-51.31,21H252.31ZM540-620V-800H252.31q-4.62,0-8.46,3.85T240-787.69v615.38q0,4.62 3.85,8.46t8.46,3.85H707.69q4.62,0 8.46-3.85t3.85-8.46V-620H540ZM240-800v180V-800v180v447.69q0,4.62 0,8.46t0,3.85t0-3.85t0-8.46V-787.69q0-4.62 0-8.46t0-3.85Z" />
    </svg>
  );
  DescriptionIcon.displayName = "DescriptionIcon";
  DifferenceIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M510-530h60v-80h80v-60H570v-80H510v80H430v60h80v80ZM430-370H650v-60H430v60ZM332.31-220Q302-220 281-241t-21-51.31V-827.69Q260-858 281-879t51.31-21H610L820-690v397.69Q820-262 799-241t-51.31,21H332.31Zm0-60H747.69q4.62,0 8.46-3.85t3.85-8.46V-660L580-840H332.31q-4.62,0-8.46,3.85T320-827.69v535.38q0,4.62 3.85,8.46t8.46,3.85Zm-160,220Q142-60 121-81t-21-51.31V-660h60v527.69q0,4.62 3.85,8.46t8.46,3.85H580v60H172.31ZM320-280q0,0 0-3.85t0-8.46V-827.69q0-4.62 0-8.46t0-3.85v180v367.69q0,4.62 0,8.46t0,3.85Z" />
    </svg>
  );
  DifferenceIcon.displayName = "DifferenceIcon";
  DockToBottomIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M212.31-140q-29.92,0-51.11-21.19T140-212.31V-747.69q0-29.92 21.19-51.11T212.31-820H747.69q29.92,0 51.11,21.19T820-747.69v535.38q0,29.92-21.19,51.11T747.69-140H212.31ZM200-320v107.69q0,4.62 3.85,8.46t8.46,3.85H747.69q4.62,0 8.46-3.85t3.85-8.46V-320H200Zm0-60H760V-747.69q0-4.62-3.85-8.46T747.69-760H212.31q-4.62,0-8.46,3.85T200-747.69V-380Zm0,60v107.69q0,4.62 0,8.46t0,3.85t0-3.85t0-8.46V-320Z" />
    </svg>
  );
  DockToBottomIcon.displayName = "DockToBottomIcon";
  DockToLeftIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M212.31-140q-29.92,0-51.11-21.19T140-212.31V-747.69q0-29.92 21.19-51.11T212.31-820H747.69q29.92,0 51.11,21.19T820-747.69v535.38q0,29.92-21.19,51.11T747.69-140H212.31ZM640-200H747.69q4.62,0 8.46,0t3.85,0V-747.69q0-4.62-3.85-8.46T747.69-760H640v560Zm-60,0V-760H212.31q-4.62,0-8.46,3.85T200-747.69v535.38q0,4.62 3.85,8.46t8.46,3.85H580Zm60,0H747.69q4.62,0 8.46,0t3.85,0t-3.85,0t-8.46,0H640Z" />
    </svg>
  );
  DockToLeftIcon.displayName = "DockToLeftIcon";
  DockToLeftFillIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M212.31-140q-29.92,0-51.11-21.19T140-212.31V-747.69q0-29.92 21.19-51.11T212.31-820H747.69q29.92,0 51.11,21.19T820-747.69v535.38q0,29.92-21.19,51.11T747.69-140H212.31ZM580-200V-760H212.31q-4.62,0-8.46,3.85T200-747.69v535.38q0,4.62 3.85,8.46t8.46,3.85H580Z" />
    </svg>
  );
  DockToLeftFillIcon.displayName = "DockToLeftFillIcon";
  DockToRightIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M212.31-140q-29.92,0-51.11-21.19T140-212.31V-747.69q0-29.92 21.19-51.11T212.31-820H747.69q29.92,0 51.11,21.19T820-747.69v535.38q0,29.92-21.19,51.11T747.69-140H212.31ZM320-200V-760H212.31q-4.62,0-8.46,3.85T200-747.69v535.38q0,4.62 3.85,8.46t8.46,3.85H320Zm60,0H747.69q4.62,0 8.46-3.85t3.85-8.46V-747.69q0-4.62-3.85-8.46T747.69-760H380v560Zm-60,0H212.31q-4.62,0-8.46,0T200-200t3.85,0t8.46,0H320Z" />
    </svg>
  );
  DockToRightIcon.displayName = "DockToRightIcon";
  DockToRightFillIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M212.31-140q-29.92,0-51.11-21.19T140-212.31V-747.69q0-29.92 21.19-51.11T212.31-820H747.69q29.92,0 51.11,21.19T820-747.69v535.38q0,29.92-21.19,51.11T747.69-140H212.31ZM380-200H747.69q4.62,0 8.46-3.85t3.85-8.46V-747.69q0-4.62-3.85-8.46T747.69-760H380v560Z" />
    </svg>
  );
  DockToRightFillIcon.displayName = "DockToRightFillIcon";
  DocsIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M292.31-100Q262-100 241-121t-21-51.31V-787.69Q220-818 241-839t51.31-21H523.15q14.46,0 27.81,5.42t23.19,15.65L719.31-691.46q9.85,9.85 15.27,22.81T740-641.23v468.92Q740-142 719-121t-51.31,21H292.31ZM450-800H292.31q-5.39,0-8.85,3.65T280-787.69v615.38q0,5.39 3.46,8.85t8.85,3.46H667.69q5,0 8.65-3.46t3.65-8.85V-566.54H556.54q-44.23,0-75.38-31.54T450-674.61V-800Zm60,0v125.39q0,20.08 13.23,34.08t33.31,14H680v-19.31L528.54-800H510ZM403.08-216.54q-12.77,0-21.38-8.62t-8.62-21.38t8.62-21.38t21.38-8.62H480q12.77,0 21.38,8.62T510-246.54t-8.62,21.38T480-216.54H403.08Zm0-155.77q-12.77,0-21.38-8.62t-8.62-21.38t8.62-21.38t21.38-8.62H556.54q12.77,0 21.38,8.62t8.62,21.38t-8.62,21.38t-21.38,8.62H403.08Z" />
    </svg>
  );
  DocsIcon.displayName = "DocsIcon";
  DominoMaskIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M312-260q-46.77,0-90.19-16.65t-77.35-48.58q-44.15-41.92-64.31-99.96T60-545q0-68.77 33-111.88T189.38-700q11.69,0 22.65,2.12t22.04,6.35L480-599.46l245.92-92.08q11.08-4.23 22.04-6.35T770.62-700Q834-700 867-656.88T900-545q0,61.77-20.15,119.81t-64.31,99.96q-33.92,31.92-77.35,48.58T648-260q-60.61,0-105.65-30t-45.04-30H462.69q0,0-45.04,30T312-260Zm0-60q37,0 69-17.5T440-380h80q27,25 59,42.5T648-320q36,0 69.5-12.5T777-371q34-34 48.5-80T840-545q0-41-17-68.5T769-640q-3,0-22,4L480-536L213-636q-5-2-10.5-3T191-640q-37,0-54,27t-17,68q0,49 14.5,95T184-370q26,25 59,37.5T312-320Zm49-66.15q33.92,0 53.19-14.77T433.85-442q-0.77-46.69-63.15-89.27T239-573.85q-33.92,0-53.19,14.77T166.15-518q0.77,46.69 63.15,89.27T361-386.15Zm-3.69-47.69q-44.15,0-90.77-27.12t-52.69-55.81q3.46-4.31 10.92-7.15t17.92-2.85q44.15,0 90.77,27.42t52.69,56.12q-3.46,4.31-10.92,6.85t-17.92,2.54ZM599-385.15q69.31,0 131.69-43.08T793.85-518q-0.38-25.92-19.35-41.38T721-574.85q-68.92,0.77-131.5,43.65T526.15-442q0.38,25.92 19.65,41.38T599-385.15Zm3.69-48.31q-10.08-0.38-17.42-2.92t-10.81-6.85q6.08-28.31 52.69-55.42t90.77-27.88q10.08,0.38 17.42,2.92t10.81,6.85q-6.08,28.69-52.69,56t-90.77,27.31ZM480-480Z" />
    </svg>
  );
  DominoMaskIcon.displayName = "DominoMaskIcon";
  DoneAllIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M268-253.85L55.85-466l42.77-42.15l170,170L282.46-352l42.15,42.15l-56.62,56Zm226,0L281.85-466L324-508.77l170,170l368-368L904.15-664L494-253.85ZM480.15-466l-42.77-42.15l198-198L678.15-664l-198,198Z" />
    </svg>
  );
  DoneAllIcon.displayName = "DoneAllIcon";
  DownloadIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M466.54-345.85q-6.23-2.31-11.85-7.92L330.31-478.15q-8.92-8.92-8.81-20.88t8.81-21.27q9.31-9.31 21.38-9.62t21.38,9L450-444V-750q0-12.77 8.62-21.38T480-780t21.38,8.62T510-750v306l76.92-76.92q8.92-8.92 21.19-8.81t21.58,9.42q8.69,9.31 9,21.08t-9,21.08L505.31-353.77q-5.62,5.62-11.85,7.92T480-343.54t-13.46-2.31ZM252.31-180Q222-180 201-201t-21-51.31v-78.46q0-12.77 8.62-21.38T210-360.77t21.38,8.62T240-330.77v78.46q0,4.62 3.85,8.46t8.46,3.85H707.69q4.62,0 8.46-3.85t3.85-8.46v-78.46q0-12.77 8.62-21.38T750-360.77t21.38,8.62T780-330.77v78.46Q780-222 759-201t-51.31,21H252.31Z" />
    </svg>
  );
  DownloadIcon.displayName = "DownloadIcon";
  DraftIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M252.31-100Q222-100 201-121t-21-51.31V-787.69Q180-818 201-839t51.31-21H570L780-650v477.69Q780-142 759-121t-51.31,21H252.31ZM540-620V-800H252.31q-4.62,0-8.46,3.85T240-787.69v615.38q0,4.62 3.85,8.46t8.46,3.85H707.69q4.62,0 8.46-3.85t3.85-8.46V-620H540ZM240-800v180V-800v180v447.69q0,4.62 0,8.46t0,3.85t0-3.85t0-8.46V-787.69q0-4.62 0-8.46t0-3.85Z" />
    </svg>
  );
  DraftIcon.displayName = "DraftIcon";
  DragIndicatorIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M360-175.39q-26.65,0-45.63-18.98T295.39-240t18.98-45.63T360-304.61t45.63,18.98T424.61-240t-18.98,45.63T360-175.39Zm240,0q-26.65,0-45.63-18.98T535.39-240t18.98-45.63T600-304.61t45.63,18.98T664.61-240t-18.98,45.63T600-175.39Zm-240-240q-26.65,0-45.63-18.98T295.39-480t18.98-45.63T360-544.61t45.63,18.98T424.61-480t-18.98,45.63T360-415.39Zm240,0q-26.65,0-45.63-18.98T535.39-480t18.98-45.63T600-544.61t45.63,18.98T664.61-480t-18.98,45.63T600-415.39Zm-240-240q-26.65,0-45.63-18.98T295.39-720t18.98-45.63T360-784.61t45.63,18.98T424.61-720t-18.98,45.63T360-655.39Zm240,0q-26.65,0-45.63-18.98T535.39-720t18.98-45.63T600-784.61t45.63,18.98T664.61-720t-18.98,45.63T600-655.39Z" />
    </svg>
  );
  DragIndicatorIcon.displayName = "DragIndicatorIcon";
  DragIndicatorRoundedIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M360-175.39q-26.65,0-45.63-18.98T295.39-240t18.98-45.63T360-304.61t45.63,18.98T424.61-240t-18.98,45.63T360-175.39Zm240,0q-26.65,0-45.63-18.98T535.39-240t18.98-45.63T600-304.61t45.63,18.98T664.61-240t-18.98,45.63T600-175.39Zm-240-240q-26.65,0-45.63-18.98T295.39-480t18.98-45.63T360-544.61t45.63,18.98T424.61-480t-18.98,45.63T360-415.39Zm240,0q-26.65,0-45.63-18.98T535.39-480t18.98-45.63T600-544.61t45.63,18.98T664.61-480t-18.98,45.63T600-415.39Zm-240-240q-26.65,0-45.63-18.98T295.39-720t18.98-45.63T360-784.61t45.63,18.98T424.61-720t-18.98,45.63T360-655.39Zm240,0q-26.65,0-45.63-18.98T535.39-720t18.98-45.63T600-784.61t45.63,18.98T664.61-720t-18.98,45.63T600-655.39Z" />
    </svg>
  );
  DragIndicatorRoundedIcon.displayName = "DragIndicatorRoundedIcon";
  DriveIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M276.39-140q-45.54,0-84.27-22.08t-61.19-60.61t-22.46-82.69t22.46-82.69L335.54-736.92q22.46-38.54 61.19-60.81T480-820t83.08,22.27t61,60.81L828.69-388.08q22.46,38.54 22.46,82.69t-22.46,82.69T767.5-162.08T683.61-140H276.39Zm0-60H483.77L338.85-450H237.77l-54.15,92.54q-14.77,24.54-14.27,52.58t14.27,52.19q13.77,24.54 38.81,38.62T276.39-200ZM480-326.54L552.23-450H407.77L480-326.54ZM553.69-200H683.61q28.92,0 53.27-14.08T776-252.69q14.77-24.15 14.77-52.19T776-357.46L671-536.77L514.46-266.54L553.69-200ZM272.23-510H586.69l49.85-85.77L571.39-706.92Q557-731.08 532.77-745.54T480-760q-28.92,0-53.46,14.27t-39.31,38.81L272.23-510Z" />
    </svg>
  );
  DriveIcon.displayName = "DriveIcon";
  DriveFolderUploadIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M450-295.39h60v-178L584.38-399l42.15-42.15L480-587.69L334.23-441.92l42.15,42.15L450-473.39v178ZM172.31-180Q142-180 121-201t-21-51.31V-707.69Q100-738 121-759t51.31-21H391.92l80,80H787.69Q818-700 839-679t21,51.31v375.38Q860-222 839-201t-51.31,21H172.31Zm0-60H787.69q5.39,0 8.85-3.46t3.46-8.85V-627.69q0-5.39-3.46-8.85T787.69-640H447.38l-80-80H172.31q-5.39,0-8.85,3.46T160-707.69v455.38q0,5.39 3.46,8.85t8.85,3.46ZM160-240q0,0 0-3.46t0-8.85V-707.69q0-5.39 0-8.85t0-3.46v80q0,0 0,3.46t0,8.85v375.38q0,5.39 0,8.85t0,3.46Z" />
    </svg>
  );
  DriveFolderUploadIcon.displayName = "DriveFolderUploadIcon";
  DrivePdfIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M298.23-366.96q7.15-5.35 7.15-17.04v-39.62h21q29.15,0 45.58-19.73T388.38-492q0-28.54-16.42-45.96T327-555.38H284q-10.08,0-16.23,7.46T261.62-530v146q0,11.69 6.65,17.04T283-361.62t15.23-5.35Zm350.12-0.38Q655-372.69 655-384v-56.08h29q9.46,0 13.88-5.73t4.42-12.58t-4.42-12.58T684-476.69H655v-39.77h39q10.08,0 14.92-6.15t4.85-13.62t-4.85-13.31T694-555.38H636q-9.46,0-16.92,6.96T611.62-532v148q0,11.31 6.96,16.65T633.62-362t14.73-5.35ZM454-364.62h37q34.85,0 54.62-27.12T565.38-461q0-43.38-19.15-68.88T491-555.38H454q-10.46,0-17.42,6.46T429.62-532v143q0,10.46 6.96,17.42T454-364.62Zm19-40.31V-515.69h18q15.08,0 23.23,15.04T522.39-462q0,26.85-7.15,41.96T491-404.92H473Zm-168.62-112h17.69q11.62,0 16.46,7.77T343.39-490t-4.54,20.27t-16.77,8.88H304.38v-56.08ZM246.92-140q-45.23,0-76.27-31.04t-31.04-76.65V-712.31q0-44.61 31.04-76.15T246.92-820H718.31q43,0 72.35,32.04T820-712.31v464.61q0,45.61-31.35,76.65T712.69-140H246.92Zm0-60H712.69q20.08,0 33.69-13.81T760-247.69V-712.31Q760-732 746.38-746t-33.69-14H246.92q-20.08,0-33.69,14t-13.62,33.69v464.61q0,20.08 13.62,33.89T246.92-200Zm-47.31,0q0,0 0-13.81t0-33.89V-712.31q0-19.69 0-33.69t0-14t0,14t0,33.69v464.61q0,20.08 0,33.89t0,13.81Z" />
    </svg>
  );
  DrivePdfIcon.displayName = "DrivePdfIcon";
  EditIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M200-200h50.46L659.92-609.46l-50.46-50.46L200-250.46V-200Zm-60,60V-275.38L667.62-802.77q9.07-8.24 20.04-12.74T710.65-820t23.31,4.27t19.97,13.58l48.85,49.46q9.31,8.69 13.27,20T820-710.07q0,12.07-4.12,23.03T802.77-667L275.38-140H140ZM760.38-710.15l-50.23-50.23l50.23,50.23Zm-126.13,75.9l-24.79-25.67l50.46,50.46l-25.67-24.79Z" />
    </svg>
  );
  EditIcon.displayName = "EditIcon";
  EditDocumentIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M553.08-100V-205.69L770.23-421.85q7.46-7.08 16.11-10.31t17.3-3.23q9.44,0 18.25,3.54t16.03,10.62l37,37.38q6.46,7.46 10,16.15t3.54,17.38t-3.23,17.69t-10.31,16.46L658.77-100H553.08ZM840.77-350.31l-37-37.38l37,37.38Zm-240,202.62h38L768.61-278.16l-18-19.4l-19-18.37L600.77-185.69v38ZM252.31-100Q222-100 201-121t-21-51.31V-787.69Q180-818 201-839t51.31-21H570L780-650v111.92H720V-620H540V-800H252.31q-4.62,0-8.46,3.85T240-787.69v615.38q0,4.62 3.85,8.46t8.46,3.85H465.38v60H252.31ZM510-480ZM750.61-297.55l-19-18.37l37,37.77l-18-19.4Z" />
    </svg>
  );
  EditDocumentIcon.displayName = "EditDocumentIcon";
  EditLineIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M398.92-140l60-60H860v60H398.92ZM200-200h50.46L659.92-609.46l-50.46-50.46L200-250.46V-200Zm-60,60V-275.38L667.62-802.77q7.92-7.92 19.41-12.58T710.77-820q11.77,0 22.87,4.83t20.28,13.01l48.85,49.46q8.24,9.19 12.74,20.28T820-710.03q0,12.03-4.35,23.26T802.77-667L275.38-140H140ZM760.38-710.15l-50.23-50.23l50.23,50.23Zm-126.13,75.9l-24.79-25.67l50.46,50.46l-25.67-24.79Z" />
    </svg>
  );
  EditLineIcon.displayName = "EditLineIcon";
  EditNoteIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M180-400v-60H460v60H180Zm0-160v-60H620v60H180Zm0-160v-60H620v60H180ZM524.62-180V-285.69L741.77-501.85q7.46-7.46 16.11-10.5t17.3-3.04q9.44,0 18.25,3.54t16.03,10.62l37,37.38q6.46,7.46 10,16.15T860-430.31t-3.23,17.69t-10.31,16.46L630.31-180H524.62ZM812.31-430.31l-37-37.38l37,37.38Zm-240,202.62h38L740.15-358.16l-18.38-19l-18.62-18.77L572.31-265.69v38ZM721.77-377.16l-18.62-18.77l37,37.77l-18.38-19Z" />
    </svg>
  );
  EditNoteIcon.displayName = "EditNoteIcon";
  EmojiPeopleIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M376.16-90V-617.85q-82.92-19-134.73-86.08T186.16-856.15h60q3.85,77.61 56.19,131.11T430-671.54H530q26.54,0 47.54,8.88t39.69,27.58L792.46-459.85l-42.15,42.15L583.84-584.16V-90h-60V-327.69H436.15V-90h-60Zm51.58-656.19q-21.58-21.58-21.58-52.27t21.58-52.27T480-872.31t52.27,21.58t21.58,52.27t-21.58,52.27T480-724.62t-52.27-21.58Z" />
    </svg>
  );
  EmojiPeopleIcon.displayName = "EmojiPeopleIcon";
  ErrorIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M502.92-300.15q9.38-9.38 9.38-22.92T502.92-346T480-355.38T457.08-346t-9.38,22.92t9.38,22.92T480-290.77t22.92-9.38ZM450-436.92h60v-240H450v240ZM480.07-100q-78.84,0-148.2-29.92T211.18-211.13T129.93-331.76T100-479.93t29.92-148.2t81.21-120.68t120.63-81.25T479.93-860t148.2,29.92t120.68,81.21t81.25,120.63T860-480.07t-29.92,148.2T748.87-211.18T628.24-129.93T480.07-100ZM480-160q134,0 227-93t93-227T707-707T480-800T253-707T160-480t93,227t227,93Zm0-320Z" />
    </svg>
  );
  ErrorIcon.displayName = "ErrorIcon";
  ExitToAppIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M212.31-140Q182-140 161-161t-21-51.31V-354.61h60v142.31q0,4.62 3.85,8.46t8.46,3.85H747.69q4.62,0 8.46-3.85t3.85-8.46V-747.69q0-4.62-3.85-8.46T747.69-760H212.31q-4.62,0-8.46,3.85T200-747.69v142.31H140V-747.69Q140-778 161-799t51.31-21H747.69Q778-820 799-799t21,51.31v535.38Q820-182 799-161t-51.31,21H212.31ZM426.92-301.54l-42.15-43.38L489.85-450H140v-60H489.85L384.77-615.08l42.15-43.38L605.38-480L426.92-301.54Z" />
    </svg>
  );
  ExitToAppIcon.displayName = "ExitToAppIcon";
  ExpandAllIcon2 = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M480-93.85L253.85-320l42.77-42.77L480-180.15L663.38-362.77L706.15-320L480-93.85Zm-182.77-504L253.85-640L480-866.15L706.15-640l-43.38,42.15L480-779.85l-182.77,182Z" />
    </svg>
  );
  ExpandAllIcon2.displayName = "ExpandAllIcon";
  ExpandLessIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M296-358.46l-42.15-42.15L480-626.77L706.15-400.62L664-358.46l-184-184l-184,184Z" />
    </svg>
  );
  ExpandLessIcon.displayName = "ExpandLessIcon";
  ExtensionIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M208.85-197.69H713.46q3.85,0 6.35-2.69t2.5-6.54V-383.23l36.92-15.85q18.31-6.85 29.54-23.54T800-461.15q0-21.62-11.23-38.42t-29.54-24.04l-36.92-15.23V-715.38q0-4.23-2.5-6.73t-6.35-2.5H534.92l-7.31-51.08q-3.77-25.85-22.38-43.92t-44.08-18.08q-26.08,0-44.69,18.08t-22.38,43.92l-7.31,51.08H208.46q-3.46,0-5.96,2.5t-2.5,6.73V-624q51.77,17.15 84.15,62.04t32.38,100.81q0,57.31-32.19,102.19T200-297.69v90.77q0,3.85 2.5,6.54t6.35,2.69Zm0,60q-29,0-48.92-20.12T140-206.92V-347q48-1.54 82.27-33.58t34.27-80.58q0-45.62-34.46-78.12T140-575.69V-715.38q0-28.77 20.04-49t48.42-20.23H334.69q6.62-47.92 42.15-80.5t84.31-32.58q48.15,0 83.69,32.58t42.77,80.5H713.46q28.38,0 48.61,20.23t20.23,49v136.69q34.85,14.15 56.27,46.23T860-461.15q0,39.08-21.42,70.96t-56.27,46.58v136.69q0,29-20.23,49.11t-48.61,20.12H208.85ZM500-461.15Z" />
    </svg>
  );
  ExtensionIcon.displayName = "ExtensionIcon";
  ExtensionRoundedIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M208.85-197.69H713.46q3.85,0 6.35-2.69t2.5-6.54V-359q0-11 5.88-20.23t16.5-13.08l14.54-6.77q18.31-6.85 29.54-23.54T800-461.15q0-21.62-11.23-38.42t-29.54-24.04l-13.92-6.15q-10.62-3.85-16.81-12.77t-6.19-20.54V-715.38q0-4.23-2.5-6.73t-6.35-2.5H565.69q-13.46,0-23.23-8.35t-11.77-21.81l-3.08-20.92q-3.77-25.85-22.38-43.92t-44.08-18.08q-26.08,0-44.69,18.08t-22.38,43.92L391-754.77q-2,13.46-11.77,21.81T356-724.62H208.46q-3.46,0-5.96,2.5t-2.5,6.73V-624q51.77,17.15 84.15,62.04t32.38,100.81q0,57.31-32.19,102.19T200-297.69v90.77q0,3.85 2.5,6.54t6.35,2.69Zm0,60q-29,0-48.92-20.12T140-206.92V-323.85q0-9.85 6.65-17t16.5-9.15q39.77-8.38 66.58-38.62t26.81-72.54q0-39.77-26.81-70.08t-66.58-40.46q-9.85-2.62-16.5-9.96T140-598.85V-715.38q0-28.77 20.04-49t48.42-20.23H334.69q6.62-47.92 42.15-80.5t84.31-32.58q48.15,0 83.69,32.58t42.77,80.5H713.46q28.38,0 48.61,20.23t20.23,49v136.69q34.85,14.15 56.27,46.23T860-461.15q0,39.08-21.42,70.96t-56.27,46.58v136.69q0,29-20.23,49.11t-48.61,20.12H208.85ZM500-461.15Z" />
    </svg>
  );
  ExtensionRoundedIcon.displayName = "ExtensionRoundedIcon";
  FeedbackIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M480-371.54q13.92,0 23.11-9.19t9.19-23.11t-9.19-23.11T480-436.15t-23.11,9.19t-9.19,23.11t9.19,23.11T480-371.54ZM450-510.77h60V-752.31H450v241.54ZM100-118.46V-787.69Q100-818 121-839t51.31-21H787.69Q818-860 839-839t21,51.31v455.38Q860-302 839-281t-51.31,21H241.54L100-118.46ZM216-320H787.69q4.62,0 8.46-3.85t3.85-8.46V-787.69q0-4.62-3.85-8.46T787.69-800H172.31q-4.62,0-8.46,3.85T160-787.69v523.08L216-320Zm-56,0V-787.69q0-4.62 0-8.46t0-3.85t0,3.85t0,8.46v455.38q0,4.62 0,8.46t0,3.85Z" />
    </svg>
  );
  FeedbackIcon.displayName = "FeedbackIcon";
  FileCopyIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M747.69-220H332.31Q302-220 281-241t-21-51.31V-827.69Q260-858 281-879t51.31-21H610L820-690v397.69Q820-262 799-241t-51.31,21ZM580-660V-840H332.31q-4.62,0-8.46,3.85T320-827.69v535.38q0,4.62 3.85,8.46t8.46,3.85H747.69q4.62,0 8.46-3.85t3.85-8.46V-660H580ZM172.31-60Q142-60 121-81t-21-51.31V-660h60v527.69q0,4.62 3.85,8.46t8.46,3.85H580v60H172.31ZM320-840v180V-840v180v367.69q0,4.62 0,8.46t0,3.85t0-3.85t0-8.46V-827.69q0-4.62 0-8.46t0-3.85Z" />
    </svg>
  );
  FileCopyIcon.displayName = "FileCopyIcon";
  FileDownloadIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M480-328.46L309.23-499.23l42.15-43.38L450-444V-780h60v336l98.61-98.61l42.15,43.38L480-328.46ZM252.31-180Q222-180 201-201t-21-51.31V-360.77h60v108.46q0,4.62 3.85,8.46t8.46,3.85H707.69q4.62,0 8.46-3.85t3.85-8.46V-360.77h60v108.46Q780-222 759-201t-51.31,21H252.31Z" />
    </svg>
  );
  FileDownloadIcon.displayName = "FileDownloadIcon";
  FilterListIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M411.15-260v-60H548.46v60H411.15Zm-155-190v-60H703.46v60H256.16ZM140-640v-60H820v60H140Z" />
    </svg>
  );
  FilterListIcon.displayName = "FilterListIcon";
  FilterListRoundedIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M441.15-260q-12.75,0-21.37-8.63t-8.62-21.38t8.62-21.37T441.15-320h77.31q12.75,0 21.37,8.63t8.62,21.38t-8.62,21.37T518.46-260H441.15Zm-155-190q-12.75,0-21.37-8.63t-8.62-21.38t8.62-21.37T286.15-510H673.46q12.75,0 21.37,8.63t8.62,21.38t-8.62,21.37T673.46-450H286.15ZM170-640q-12.75,0-21.37-8.63T140-670.01t8.62-21.37T170-700H790q12.75,0 21.37,8.63T820-669.99t-8.62,21.37T790-640H170Z" />
    </svg>
  );
  FilterListRoundedIcon.displayName = "FilterListRoundedIcon";
  FindInPageIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M603.85-160l60,60H252.31Q222-100 201-121t-21-51.31V-787.69Q180-818 201-839t51.31-21H590.77L780-633.08v460.77q0,14.61-6.77,27.46t-18.31,21.92L554.61-322q-17,11.38-35.29,16.69T480-300q-57.75,0-98.87-41.12T340-440t41.04-98.87T480-580t98.96,41.12T620-440q0,21.85-5.5,40.12T598-365.39l122,124V-612L562-800H252.31q-4.62,0-8.46,3.85T240-787.69v615.38q0,4.62 3.85,8.46t8.46,3.85H603.85ZM536.5-383.5Q560-407 560-440t-23.5-56.5T480-520t-56.5,23.5T400-440t23.5,56.5T480-360t56.5-23.5ZM480-450Zm0,0Z" />
    </svg>
  );
  FindInPageIcon.displayName = "FindInPageIcon";
  FolderIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M172.31-180Q142-180 121-201t-21-51.31V-707.69Q100-738 121-759t51.31-21H391.92l80,80H787.69Q818-700 839-679t21,51.31v375.38Q860-222 839-201t-51.31,21H172.31Zm0-60H787.69q5.39,0 8.85-3.46t3.46-8.85V-627.69q0-5.39-3.46-8.85T787.69-640H447.38l-80-80H172.31q-5.39,0-8.85,3.46T160-707.69v455.38q0,5.39 3.46,8.85t8.85,3.46ZM160-240q0,0 0-3.46t0-8.85V-707.69q0-5.39 0-8.85t0-3.46v80q0,0 0,3.46t0,8.85v375.38q0,5.39 0,8.85t0,3.46Z" />
    </svg>
  );
  FolderIcon.displayName = "FolderIcon";
  FolderCodeIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M160-240q0,0 0-3.46t0-8.85V-707.69q0-5.39 0-8.85t0-3.46v80q0,0 0,3.46t0,8.85v190.38q0,0 0,66.35T160-210v-30Zm12.31,60Q142-180 121-201t-21-51.31V-707.69Q100-738 121-759t51.31-21H391.92l80,80H787.69Q818-700 839-679t21,51.31v190.38H800V-627.69q0-5.39-3.46-8.85T787.69-640H447.38l-80-80H172.31q-5.39,0-8.85,3.46T160-707.69v455.38q0,5.39 3.46,8.85t8.85,3.46H381.54v60H172.31ZM599-80.23L469.23-210L599-339.77L640.77-297l-87,87l87,87L599-80.23Zm171.23,0L728.46-123l87-87l-87-87l41.77-42.77L900-210L770.23-80.23Z" />
    </svg>
  );
  FolderCodeIcon.displayName = "FolderCodeIcon";
  FolderOffIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M852.92-220.08L800-273V-627.69q0-5.39-3.46-8.85T787.69-640H434l-80-80l-60-60h85.54l80,80H787.69Q818-700 839-679t21,51.31v375.38q0,9.08-1.62,17.23t-5.46,15ZM825.54-49.54L695.08-180H172.31Q142-180 121-201t-21-51.31V-707.69Q100-738 121-759t51.31-21H180l60,60H172.31q-5.39,0-8.85,3.46T160-707.69v455.38q0,5.39 3.46,8.85t8.85,3.46H635.08L64.93-810.77l42.15-42.15L868.31-91.69L825.54-49.54ZM395.69-480ZM577-497Z" />
    </svg>
  );
  FolderOffIcon.displayName = "FolderOffIcon";
  FolderOpenIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M170-180q-29.15,0-49.58-20.42T100-250V-707.69q0-29.15 21.58-50.73T172.31-780H391.92l80,80H787.69q26.85,0 46.31,17.35T856.54-640H447.38l-80-80H172.31q-5.39,0-8.85,3.46T160-707.69v455.38q0,4.23 2.12,6.92t5.58,4.62L261-552.31H927.31L830.46-229.69q-6.85,22.54-25.65,36.11T763.08-180H170Zm60.54-60H770.77l75.46-252.31H306L230.54-240Zm0,0L306-492.31L230.54-240ZM160-640v-67.69q0-5.39 0-8.85t0-3.46v80Z" />
    </svg>
  );
  FolderOpenIcon.displayName = "FolderOpenIcon";
  FolderOpenRoundedIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M170-180q-29.15,0-49.58-20.42T100-250V-707.69q0-29.15 21.58-50.73T172.31-780H362q14.46,0 27.81,5.62T413-758.92L471.92-700H826.54q12.77,0 21.38,8.62T856.54-670t-8.62,21.38T826.54-640H447.38l-80-80H172.31q-5.39,0-8.85,3.46T160-707.69V-240q0-5.39 2.12-4.04t5.58,3.27l77.85-259.92q7.23-23.31 26.62-37.46t43.08-14.15H829.69q36.77,0 58.35,29.23t11.35,63.77L830.46-229.69q-6.85,22.54-25.65,36.11T763.08-180H170Zm60.54-60h531q4.23,0 7.5-2.31t4.42-6.54l68.15-227.69q1.92-6.15-1.92-10.96t-10-4.81H315.23q-4.23,0-7.5,2.31t-4.42,6.54L230.54-240ZM160-500.08V-707.69q0-5.39 0-8.85t0-3.46v80q0,0 0,39.77t0,100.15ZM230.54-240l72.77-243.46q1.15-4.23 1.92-6.54t0.77-2.31t-1.35,4.81t-3.27,10.96L233.23-248.85q-1.15,4.23-1.92,6.54T230.54-240Z" />
    </svg>
  );
  FolderOpenRoundedIcon.displayName = "FolderOpenRoundedIcon";
  FolderRoundedIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M172.31-180Q142-180 121-201t-21-51.31V-707.69Q100-738 121-759t51.31-21H362q14.46,0 27.81,5.62T413-758.92L471.92-700H787.69Q818-700 839-679t21,51.31v375.38Q860-222 839-201t-51.31,21H172.31Zm0-60H787.69q5.39,0 8.85-3.46t3.46-8.85V-627.69q0-5.39-3.46-8.85T787.69-640H447.38l-76.54-76.54q-1.92-1.92-4.04-2.69T362.38-720H172.31q-5.39,0-8.85,3.46T160-707.69v455.38q0,5.39 3.46,8.85t8.85,3.46ZM160-240q0,0 0-3.46t0-8.85V-707.69q0-5.39 0-8.85t0-3.46t0,0.77t0,2.69V-640q0,0 0,3.46t0,8.85v375.38q0,5.39 0,8.85t0,3.46Z" />
    </svg>
  );
  FolderRoundedIcon.displayName = "FolderRoundedIcon";
  ForkLeftIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M530-140V-290.77q-18.77-68.62-66-101.81T360.85-425.77q-16.39,0-33.15,1.88t-32.77,4.65l73.39,74l-42.15,42.15L180-449.23L326.15-595.38l42.15,42.15l-73.39,74q14.77-2.77 30.54-4.15t32.92-1.38q49.39,0 93.96,18.69T530-407.54V-704.69l-74,74l-42.15-42.77L560-819.61L706.15-673.46L664-631.31l-74-73.39V-140H530Z" />
    </svg>
  );
  ForkLeftIcon.displayName = "ForkLeftIcon";
  ForkRightIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M370-140V-704.69l-74,73.39l-42.15-42.15L400-819.61L546.15-673.46L504-630.69l-74-74v297.16q33.08-39.85 77.65-58.54t93.96-18.69q17.15,0 32.92,1.38t30.54,4.15l-73.39-74l42.15-42.15L780-449.23L633.85-303.08l-42.15-42.15l73.39-74q-16-2.77-32.77-4.65t-33.15-1.88q-55.92,0-103.15,33.19T430-290.77V-140H370Z" />
    </svg>
  );
  ForkRightIcon.displayName = "ForkRightIcon";
  FormatIndentIncreaseIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M140-140v-60H820v60H140ZM460-295v-60H820v60H460Zm0-155v-60H820v60H460Zm0-155v-60H820v60H460ZM140-760v-60H820v60H140Zm0,416.15v-272.3L276.15-480L140-343.85Z" />
    </svg>
  );
  FormatIndentIncreaseIcon.displayName = "FormatIndentIncreaseIcon";
  FormatListBulletedIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M372.31-210v-60H820v60H372.31Zm0-240v-60H820v60H372.31Zm0-240v-60H820v60H372.31ZM206.54-173.46q-27.45,0-46.99-19.55T140-240t19.55-46.99t46.99-19.55t46.99,19.55T273.08-240t-19.55,46.99t-46.99,19.55Zm0-240q-27.45,0-46.99-19.46T140-480t19.55-47.08t46.99-19.46t46.99,19.46T273.08-480t-19.55,47.08t-46.99,19.46ZM159.46-672.92Q140-692.39 140-720t19.46-47.08t47.08-19.46t47.08,19.46T273.08-720t-19.46,47.08t-47.08,19.46t-47.08-19.46Z" />
    </svg>
  );
  FormatListBulletedIcon.displayName = "FormatListBulletedIcon";
  ForumIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M852.31-133.85L710.77-275.39H320q-29.19,0-49.98-20.79t-20.79-49.98v-24.61H684.62q29.83,0 51.07-21.24t21.24-51.07V-720h24.61q29.19,0 49.98,20.79t20.79,49.98v515.38ZM167.69-454.15l56.62-56.62H604.62q5.39,0 8.85-3.46t3.46-8.85V-787.69q0-5.39-3.46-8.85T604.62-800H180q-5.39,0-8.85,3.46t-3.46,8.85v333.54Zm-60,144.92V-787.69q0-29.83 21.24-51.07T180-860H604.62q29.83,0 51.07,21.24t21.24,51.07v264.61q0,29.83-21.24,51.07t-51.07,21.24H249.23L107.69-309.23Zm60-213.84V-787.69q0-5.39 0-8.85t0-3.46t0,3.46t0,8.85v264.61Z" />
    </svg>
  );
  ForumIcon.displayName = "ForumIcon";
  Forward10Icon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M347.39-126.77q-61.85-26.77-107.85-72.77T166.77-307.39T140-440t26.77-132.61t72.77-107.85t107.85-72.77T480-780h10.62l-43.23-43.23q-9.31-9.31-9-21.08t9-21.08q9.31-9.31 21.58-9.42T490.15-866l90.69,90.31q10.85,10.85 10.85,25.31t-10.85,25.31l-89.92,90.31q-9.31,9.31-21.38,9t-21.38-9.62q-8.69-9.31-8.81-21.27t8.81-20.88L490.62-720H480q-117,0-198.5,81.5T200-440t81.5,198.5T480-160t198.5-81.5T760-440q0-12.77 8.62-21.38T790-470t21.38,8.62T820-440q0,70.77-26.77,132.61T720.46-199.54T612.61-126.77T480-100T347.39-126.77Zm21.08-379.38H334.62q-10.31,0-17.08-6.77T310.77-530t6.77-17.08t17.08-6.77h57.69q10.31,0 17.08,6.77T416.15-530v180q0,10.31-6.77,17.08t-17.08,6.77t-17.08-6.77T368.46-350V-506.15Zm135.38,180q-17,0-28.5-11.5t-11.5-28.5V-513.85q0-17 11.5-28.5t28.5-11.5h75.38q17,0 28.5,11.5t11.5,28.5v147.69q0,17-11.5,28.5t-28.5,11.5H503.85Zm12.31-47.69h50.77q2.31,0 3.46-1.15t1.15-3.46V-501.54q0-2.31-1.15-3.46t-3.46-1.15H516.15q-2.31,0-3.46,1.15t-1.15,3.46v123.08q0,2.31 1.15,3.46t3.46,1.15Z" />
    </svg>
  );
  Forward10Icon.displayName = "Forward10Icon";
  Forward5Icon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M347.39-126.77q-61.85-26.77-107.85-72.77T166.77-307.36T140-439.98t26.77-132.64t72.77-107.85t107.83-72.77T480-780h10.62l-43.23-43.23q-9.31-9.31-9-21.08t8.92-21.08q9.39-9.31 21.66-9.42T490.15-866l90.69,90.31q10.85,10.85 10.85,25.31t-10.85,25.31l-89.92,90.31q-9.31,9.31-21.38,9t-21.47-9.62q-8.61-9.31-8.72-21.27t8.81-20.88L490.62-720H480q-117,0-198.5,81.5T200-440t81.5,198.5T480-160t198.5-81.5T760-440q0-12.77 8.63-21.38T790.01-470t21.37,8.62T820-440q0,70.8-26.77,132.63T720.46-199.54T612.64-126.77T480.02-100T347.39-126.77ZM520-326.15H410q-10.33,0-17.09-6.75t-6.76-17.08t6.76-17.09T410-373.85h96.15v-48.46H410q-10.33,0-17.09-6.76t-6.76-17.09V-530q0-10.33 6.76-17.09T410-553.85H530q10.33,0 17.09,6.75t6.76,17.08t-6.76,17.09T530-506.15H433.85v48.46H530q10.33,0 17.09,6.76t6.76,17.09V-360q0,14.38-9.73,24.12T520-326.15Z" />
    </svg>
  );
  Forward5Icon.displayName = "Forward5Icon";
  FullscreenIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M200-200h98.46q12.75,0 21.37,8.63t8.62,21.38t-8.62,21.37T298.46-140H176.16q-15.37,0-25.76-10.39T140-176.16V-298.46q0-12.75 8.63-21.37t21.38-8.62t21.37,8.62T200-298.46V-200Zm560.38,0v-98.46q0-12.75 8.63-21.37t21.38-8.62t21.37,8.62t8.62,21.37v122.31q0,15.37-10.39,25.76T784.23-140H661.92q-12.75,0-21.37-8.63t-8.62-21.38t8.62-21.37T661.92-200h98.46ZM200-760v98.46q0,12.75-8.63,21.37t-21.38,8.62t-21.37-8.62T140-661.54V-783.84q0-15.37 10.39-25.76T176.16-820H298.46q12.75,0 21.37,8.63t8.62,21.38t-8.62,21.37T298.46-760H200Zm560.38,0H661.92q-12.75,0-21.37-8.63t-8.62-21.38t8.62-21.37T661.92-820H784.23q15.37,0 25.76,10.39t10.39,25.76v122.31q0,12.75-8.63,21.37t-21.38,8.62T769-640.16t-8.62-21.37V-760Z" />
    </svg>
  );
  FullscreenIcon.displayName = "FullscreenIcon";
  FullscreenExitIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M268.46-268.46H170q-12.75,0-21.37-8.63T140-298.48t8.62-21.37T170-328.46H292.31q15.37,0 25.76,10.39t10.39,25.76V-170q0,12.75-8.63,21.37T298.45-140t-21.37-8.62T268.46-170v-98.46Zm423.46,0V-170q0,12.75-8.63,21.37T661.91-140t-21.37-8.62T631.92-170V-292.31q0-15.37 10.39-25.76t25.76-10.39H790.38q12.75,0 21.37,8.63t8.62,21.38t-8.62,21.37t-21.37,8.62H691.92ZM268.46-691.54V-790q0-12.75 8.63-21.37T298.48-820t21.37,8.62T328.46-790v122.31q0,15.37-10.39,25.76t-25.76,10.39H170q-12.75,0-21.37-8.63T140-661.55t8.62-21.37T170-691.54h98.46Zm423.46,0h98.46q12.75,0 21.37,8.63t8.62,21.38t-8.62,21.37t-21.37,8.62H668.08q-15.37,0-25.76-10.39t-10.39-25.76V-790q0-12.75 8.63-21.37T661.94-820t21.37,8.62T691.92-790v98.46Z" />
    </svg>
  );
  FullscreenExitIcon.displayName = "FullscreenExitIcon";
  GavelIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M162.31-130v-60h460v60h-460ZM394.46-336.31L182.31-548.46l70.15-72.15L466.61-408.46l-72.15,72.15ZM631.54-573.39L419.39-787.54l72.15-70.15L703.69-645.54l-72.15,72.15ZM824-173.85L315.85-682L358-724.15L866.15-216L824-173.85Z" />
    </svg>
  );
  GavelIcon.displayName = "GavelIcon";
  GppMaybeIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M502.92-344.77q9.38-9.38 9.38-22.92t-9.38-22.92T480-400t-22.92,9.38t-9.38,22.92t9.38,22.92T480-335.39t22.92-9.38ZM450-471.54h60V-664.61H450v193.08Zm30,370.77Q350.23-136.16 265.12-253.54T180-516V-746.15L480-858.46L780-746.15V-516q0,145.08-85.11,262.46T480-100.77ZM480-164q104-33 172-132t68-220V-705L480-794.62L240-705v189q0,121 68,220T480-164Zm0-315.62Z" />
    </svg>
  );
  GppMaybeIcon.displayName = "GppMaybeIcon";
  Graph2Icon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M206.97-100q-44.57,0-75.77-31.3T100-207.31q0-36.31 21.92-64.81t55.38-37.81v-92.39q0-44.61 31.54-76.15T285-510H450V-650.08q-33.46-9.31-55.38-37.81t-21.92-64.81q0-44.71 31.2-76.01T479.66-860t76.11,31.3t31.54,76.01q0,36.31-21.92,64.81T510-650.08V-510H675q44.61,0 76.15,31.54t31.54,76.15v92.39q33.46,9.31 55.38,37.81T860-207.31q0,44.71-31.54,76.01T752.35-100t-75.77-31.3t-31.2-76.01q0-36.31 21.92-64.81t55.38-37.81v-92.39q0-20.27-13.71-33.98T675-450H510v140.08q33.46,9.31 55.38,37.81t21.92,64.81q0,44.71-31.54,76.01T479.66-100t-75.77-31.3t-31.2-76.01q0-36.31 21.92-64.81T450-309.92V-450H285q-20.27,0-33.98,13.71t-13.71,33.98v92.39q33.46,9.31 55.38,37.81t21.92,64.81q0,44.71-31.54,76.01T206.97-100Zm0.15-60q19.88,0 33.69-13.6t13.81-33.69T240.9-241t-33.98-13.62q-19.69,0-33.31,13.81T160-207.31t13.62,33.5T207.12-160Zm272.69,0q19.88,0 33.69-13.6t13.81-33.69T513.6-241t-33.98-13.62q-19.69,0-33.31,13.81t-13.62,33.5t13.62,33.5T479.81-160Zm272.69,0q19.88,0 33.69-13.6T800-207.29T786.29-241t-33.98-13.62q-19.69,0-33.31,13.81t-13.62,33.5T719-173.81T752.5-160ZM479.81-705.38q19.88,0 33.69-13.6t13.81-33.69T513.6-786.38T479.62-800q-19.69,0-33.31,13.81t-13.62,33.5t13.62,33.5t33.5,13.81Z" />
    </svg>
  );
  Graph2Icon.displayName = "Graph2Icon";
  Graph8Icon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M286.99-100.39q-44.68,0-76.03-31.3t-31.35-76.01q0-36.31 21.92-64.81t55.38-37.81V-650.46q-33.46-9.31-55.38-37.81t-21.92-64.81q0-44.55 31.28-75.74T286.86-860t76.03,31.3t31.35,76.01q0,36.31-21.73,64.61t-55.58,37.61v192q23.85-24 55.69-37.96t68.92-13.96h76.92q51.76,0 88-36.73t36.23-88.65v-14.69q-33.46-9.31-55.19-37.61t-21.73-64.61q0-44.71 31.2-76.01T672.74-860t76.11,31.3t31.54,76.01q0,36.31-21.92,64.61t-55.77,37.61v14.69q0,76.93-53.89,131.16T518.46-450.39H441.54q-51.92,0-88.27,36.68t-36.35,89.09v14.31Q350.77-301 372.5-272.5t21.73,64.81q0,44.71-31.28,76.01t-75.96,31.3Zm0.12-605.38q19.88,0 33.5-13.6t13.62-33.69t-13.6-33.71t-33.71-13.62q-19.69,0-33.5,13.81t-13.81,33.5t13.81,33.5t33.69,13.81Zm385.77,0q19.88,0 33.5-13.6T720-753.06t-13.6-33.71t-33.71-13.62q-19.69,0-33.5,13.81t-13.81,33.5t13.81,33.5t33.69,13.81ZM287.12-160.38q19.88,0 33.5-13.6t13.62-33.69t-13.6-33.71T286.92-255q-19.69,0-33.5,13.81t-13.81,33.5t13.81,33.5t33.69,13.81Zm-0.19-592.69Zm385.77,0ZM286.92-207.69Z" />
    </svg>
  );
  Graph8Icon.displayName = "Graph8Icon";
  HandymanIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M732.85-103.31q-6.23-2.31-11.85-7.92L519.31-312.54q-5.62-5.62-7.92-11.85t-2.31-13.46t2.31-13.46t7.92-11.85l75.77-75.77q5.62-5.62 11.85-7.92t13.46-2.31t13.46,2.31t11.85,7.92L847.38-237.23q5.62,5.62 7.92,11.85t2.31,13.46t-2.31,13.46t-7.92,11.85l-75.77,75.38q-5.62,5.62-11.85,7.92T746.31-101t-13.46-2.31Zm13.46-66.15l42.46-42.46L621-379.69l-42.46,42.46L746.31-169.46ZM198.92-103q-6.54-2.62-12.15-8.23L111.62-186q-5.62-5.62-8.23-12.15t-2.62-13.77t2.62-13.65t8.23-12.04L320.54-446.54h84.23L437.23-479L269.92-646.31h-57l-111-111l99.15-99.15l111,111v57L479.38-521.15L597.69-639.46l-58.39-58.39l50.61-50.61H488.08l-22.23-21.85L593.61-898.08l21.85,21.85V-774l50.61-50.61L816.54-674.92q15.85,15.46 23.88,35.23t8.04,41.85q0,19.38-6.69,37.35t-19.46,32.65l-83.46-83.46l-56.38,56.38l-42.38-42.38L446.54-403.77v84.38L238-111.23q-5.62,5.62-11.85,8.23t-13.46,2.62T198.92-103Zm13.77-66.84L396.16-353.31v-42.46H353.69L170.23-212.31l42.46,42.46Zm0,0l-42.46-42.46l21.54,20.92l20.92,21.54Zm533.61,0.38l42.46-42.46l-42.46,42.46Z" />
    </svg>
  );
  HandymanIcon.displayName = "HandymanIcon";
  HelpIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M508.5-267.21q11.81-11.83 11.81-28.96t-11.83-28.94t-28.96-11.81t-28.94,11.83t-11.81,28.96t11.83,28.94t28.96,11.81t28.94-11.83Zm-57.27-131.4h56.31q0.77-29.54 8.65-47.19t38.27-46.81q26.38-26.38 40.42-48.73t14.04-52.78q0-51.64-37.11-80.68T484-703.84q-50.08,0-82.88,26.73t-46.81,62.96l51.38,20.61q7.31-19.92 25-38.81t52.54-18.88q35.46,0 52.42,19.42t16.96,42.73q0,20.38-11.62,37.31t-29.62,32.69Q472-483.54 461.62-462.38t-10.38,63.77ZM480.07-100q-78.84,0-148.2-29.92T211.18-211.13T129.93-331.76T100-479.93t29.92-148.2t81.21-120.68t120.63-81.25T479.93-860t148.2,29.92t120.68,81.21t81.25,120.63T860-480.07t-29.92,148.2T748.87-211.18T628.24-129.93T480.07-100ZM480-160q134,0 227-93t93-227T707-707T480-800T253-707T160-480t93,227t227,93Zm0-320Z" />
    </svg>
  );
  HelpIcon.displayName = "HelpIcon";
  HistoryIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M479.23-140q-129.92,0-226.46-85.54T141.62-440h61.23Q218-336.38 296.12-268.19T479.23-200q117,0 198.5-81.5T759.23-480t-81.5-198.5T479.23-760q-65.54,0-122.85,29.12t-98.69,80.11H362.31v60H159.23V-793.85h60v94.77q48.69-57.46 116.61-89.19T479.23-820q70.77,0 132.61,26.77t107.85,72.77t72.77,107.85T819.23-480T792.46-347.39T719.69-239.54T611.85-166.77T479.23-140ZM599.31-318.92L450.39-467.85V-680h60v187.85L641.46-361.08l-42.15,42.15Z" />
    </svg>
  );
  HistoryIcon.displayName = "HistoryIcon";
  HistoryRoundedIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M479.23-140q-120.61,0-212.61-73.62T148.69-402q-3.23-11.92 3.88-21.92t20.27-11.62q12.15-1.62 21.88,4.85t13.58,19Q231.15-319 306.73-259.5T479.23-200q117,0 198.5-81.5T759.23-480t-81.5-198.5T479.23-760q-65.54,0-122.85,29.12t-98.69,80.11h74.62q12.77,0 21.38,8.62t8.62,21.38t-8.62,21.38t-21.38,8.62H195.39q-15.46,0-25.81-10.35t-10.35-25.81V-763.85q0-12.77 8.62-21.38t21.38-8.62t21.38,8.62t8.62,21.38v64.77q48.69-57.46 116.61-89.19T479.23-820q70.77,0 132.61,26.77t107.85,72.77t72.77,107.85T819.23-480T792.46-347.39T719.69-239.54T611.85-166.77T479.23-140Zm31.15-352.15l110,110q8.31,8.31 8.5,20.88T620.38-340t-21.08,8.69T578.23-340l-117-117q-5.62-5.62-8.23-12.15t-2.62-13.77V-650q0-12.77 8.62-21.38T480.38-680t21.38,8.62T510.38-650v157.85Z" />
    </svg>
  );
  HistoryRoundedIcon.displayName = "HistoryRoundedIcon";
  HomeIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M240-200H373.85V-437.69H586.15V-200H720V-560L480-740.77L240-560v360Zm-60,60V-590L480-815.77L780-590v450H526.15V-377.69H433.85V-140H180ZM480-470.38Z" />
    </svg>
  );
  HomeIcon.displayName = "HomeIcon";
  HomeRepairServiceIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M480-405.39ZM100-180V-558.46q0-30.31 21-51.31t51.31-21H290v-76.92Q290-738 311-759t51.31-21H597.69Q628-780 649-759t21,51.31v76.92H787.69q30.31,0 51.31,21t21,51.31V-180H100ZM307.69-375.39v40h-60v-40H160V-240H800V-375.39H712.31v40h-60v-40H307.69ZM160-558.46v123.08h87.69v-40h60v40H652.31v-40h60v40H800V-558.46q0-4.62-3.85-8.46t-8.46-3.85H172.31q-4.62,0-8.46,3.85T160-558.46Zm190-72.31H610v-76.92q0-4.62-3.85-8.46T597.69-720H362.31q-4.62,0-8.46,3.85T350-707.69v76.92Z" />
    </svg>
  );
  HomeRepairServiceIcon.displayName = "HomeRepairServiceIcon";
  HomeRepairServiceRoundedIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M480-405.39ZM100-216.16V-558.46q0-30.31 21-51.31t51.31-21H290v-76.92Q290-738 311-759t51.31-21H597.69Q628-780 649-759t21,51.31v76.92H787.69q30.31,0 51.31,21t21,51.31v342.31q0,15.37-10.39,25.76T823.84-180H136.16q-15.37,0-25.76-10.39T100-216.16ZM307.69-375.39v10q0,12.75-8.63,21.37t-21.38,8.62t-21.37-8.62t-8.62-21.37v-10H160V-240H800V-375.39H712.31v10q0,12.75-8.63,21.37t-21.38,8.62t-21.37-8.62t-8.62-21.37v-10H307.69ZM160-558.46v123.08h87.69v-10q0-12.75 8.63-21.37t21.38-8.62t21.37,8.62t8.62,21.37v10H652.31v-10q0-12.75 8.63-21.37t21.38-8.62t21.37,8.62t8.62,21.37v10H800V-558.46q0-4.62-3.85-8.46t-8.46-3.85H172.31q-4.62,0-8.46,3.85T160-558.46Zm190-72.31H610v-76.92q0-4.62-3.85-8.46T597.69-720H362.31q-4.62,0-8.46,3.85T350-707.69v76.92Z" />
    </svg>
  );
  HomeRepairServiceRoundedIcon.displayName = "HomeRepairServiceRoundedIcon";
  HourglassIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M316.15-160H643.85V-280q0-68.31-47.77-116.85T480-445.39T363.92-396.85T316.15-280v120ZM596.08-563.15Q643.85-611.69 643.85-680V-800H316.15v120q0,68.31 47.77,116.85T480-514.61t116.08-48.54ZM180-100v-60h76.15V-280q0-67.54 36.96-122.96T391.08-480q-61-22-97.96-77.23T256.16-680V-800H180v-60H780v60H703.84v120q0,67.54-36.96,122.77T568.92-480q61,21.61 97.96,77.04T703.84-280v120H780v60H180Zm300-60Zm0-640Z" />
    </svg>
  );
  HourglassIcon.displayName = "HourglassIcon";
  HubIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M162.12-82.12Q130-114.23 130-160t32.12-77.88T240-270q12.85,0 25.23,3.19t23.38,8.58l79.31-98.69Q343-384.08 333.54-417.69t-3.85-67.61L214.46-523.46q-15.08,24.23-39.73,38.85T120-470q-45.77,0-77.88-32.12T10-580t32.12-77.88T120-690t77.88,32.12T230-580q0,3.54-0.19,5.92t-0.19,4.77l114.85,39.92Q361-560 389.89-581.92t66.27-28.15V-732.85q-38.62-9.08-62.38-39.04T370-840q0-45.77 32.12-77.88T480-950t77.88,32.12T590-840q0,38.15-24.08,68.11t-62.08,39.04v122.77q37.38,6.23 66.08,28.15t45.61,52.54l114.85-39.92q-0.38-2.77-0.38-4.96t0-5.73q0-45.77 32.12-77.88T840-690t77.88,32.12T950-580t-32.12,77.88T840-470q-30.08,0-55.04-14.62t-39.42-38.85L630.31-485.31q5.62,34-3.85,67.31t-34.38,60.69l79.31,98.08q11-5 23.38-7.88T720-270q45.77,0 77.88,32.12T830-160T797.88-82.12T720-50T642.12-82.12T610-160q0-18.85 6.12-36.38t18.27-32.15L555.08-328Q521-307.69 479.88-307.69T404.31-328l-78.69,99.46q11.77,14.62 18.08,32.15T350-160q0,45.77-32.12,77.88T240-50T162.12-82.12ZM120-530q20.85,0 35.42-14.58T170-580t-14.58-35.42T120-630T84.58-615.42T70-580t14.58,35.42T120-530ZM275.42-124.58Q290-139.15 290-160t-14.58-35.42T240-210t-35.42,14.58T190-160t14.58,35.42T240-110t35.42-14.58Zm240-680Q530-819.15 530-840t-14.58-35.42T480-890t-35.42,14.58T430-840t14.58,35.42T480-790t35.42-14.58ZM480-367.69q38.54,0 65.42-26.88T572.31-460t-26.88-65.42T480-552.31t-65.42,26.88T387.69-460t26.88,65.42T480-367.69ZM755.42-124.58Q770-139.15 770-160t-14.58-35.42T720-210t-35.42,14.58T670-160t14.58,35.42T720-110t35.42-14.58Zm120-420Q890-559.15 890-580t-14.58-35.42T840-630t-35.42,14.58T790-580t14.58,35.42T840-530t35.42-14.58ZM480-840ZM120-580ZM480-460ZM840-580ZM240-160Zm480,0Z" />
    </svg>
  );
  HubIcon.displayName = "HubIcon";
  ImageIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M212.31-140Q182-140 161-161t-21-51.31V-747.69Q140-778 161-799t51.31-21H747.69Q778-820 799-799t21,51.31v535.38Q820-182 799-161t-51.31,21H212.31Zm0-60H747.69q4.62,0 8.46-3.85t3.85-8.46V-747.69q0-4.62-3.85-8.46T747.69-760H212.31q-4.62,0-8.46,3.85T200-747.69v535.38q0,4.62 3.85,8.46t8.46,3.85ZM270-290H693.07L561.54-465.38L449.23-319.23l-80-102.31L270-290Zm-70,90q0,0 0-3.85t0-8.46V-747.69q0-4.62 0-8.46t0-3.85t0,3.85t0,8.46v535.38q0,4.62 0,8.46t0,3.85Z" />
    </svg>
  );
  ImageIcon.displayName = "ImageIcon";
  ImportContactsIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M260-319.23q49.69,0 96.69,11.27T450-272.61V-665.85q-42.15-27.46-91.23-41.19T260-720.77q-36,0-67.27,5.65t-64.27,18.5q-4.62,1.54-6.54,4.42T120-685.85v378.31q0,5.39 3.85,7.89t8.46,0.58q28.46-9.69 60.08-14.92T260-319.23Zm250,46.62q46.31-24.08 93.31-35.35T700-319.23q36,0 67.62,5.23t60.08,14.92q4.62,1.92 8.46-0.58t3.85-7.89V-685.85q0-3.46-1.92-6.15t-6.54-4.62q-33-12.85-64.27-18.5T700-720.77q-49.69,0-98.77,13.73T510-665.85v393.23Zm-30,88q-48.38-35.69-104.38-55.15T260-259.23q-36.61,0-71.92,8.12T120-227.23q-21.38,9.85-40.69-3.12T60-267.08v-434.3q0-12.92 6.65-24.27T85.85-742q40.61-19.77 84.65-29.27t89.5-9.5q58.38,0 114.08,15.96T480-717.69q50.23-31.15 105.92-47.12T700-780.77q45.46,0 89.5,9.5T874.15-742q12.54,5 19.19,16.35T900-701.38v434.3q0,23.77-20.08,36.35T837.69-228q-32.38-15.38-67.11-23.31T700-259.23q-59.62,0-115.62,19.46T480-184.62ZM285-496.69Z" />
    </svg>
  );
  ImportContactsIcon.displayName = "ImportContactsIcon";
  InboxIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M212.31-140Q182-140 161-161t-21-51.31V-747.69Q140-778 161-799t51.31-21H747.69Q778-820 799-799t21,51.31v535.38Q820-182 799-161t-51.31,21H212.31Zm0-60H747.69q5.39,0 8.85-3.46t3.46-8.85V-327.69H628.46q-26.15,38-64.96,59t-83.5,21t-83.5-21t-64.96-59H200v115.38q0,5.39 3.46,8.85t8.85,3.46ZM549-329.69q31-22 43-58H760v-360q0-5.39-3.46-8.85T747.69-760H212.31q-5.39,0-8.85,3.46T200-747.69v360H368q12,36 43,58t69,22t69-22ZM212.31-200q-5.39,0-8.85,0T200-200H331.54q26.15,0 64.96,0t83.5,0t83.5,0t64.96,0H760q0,0-3.46,0t-8.85,0H212.31Z" />
    </svg>
  );
  InboxIcon.displayName = "InboxIcon";
  InfoIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M450-290h60V-520H450v230Zm52.92-307.75q9.38-9.29 9.38-23.02t-9.29-23.02T480-653.07t-23.02,9.29t-9.29,23.02t9.38,23.02T480-588.46t22.92-9.29ZM480.07-100q-78.84,0-148.2-29.92T211.18-211.13T129.93-331.76T100-479.93t29.92-148.2t81.21-120.68t120.63-81.25T479.93-860t148.2,29.92t120.68,81.21t81.25,120.63T860-480.07t-29.92,148.2T748.87-211.18T628.24-129.93T480.07-100ZM480-160q134,0 227-93t93-227T707-707T480-800T253-707T160-480t93,227t227,93Zm0-320Z" />
    </svg>
  );
  InfoIcon.displayName = "InfoIcon";
  Inventory2Icon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M212.31-100q-29.92,0-51.11-21.19T140-172.31V-620.23q-17.62-9.08-28.81-25.81T100-684.62V-787.69q0-29.92 21.19-51.11T172.31-860H787.69q29.92,0 51.11,21.19T860-787.69v103.08q0,21.85-11.19,38.58T820-620.23v447.92q0,29.92-21.19,51.11T747.69-100H212.31ZM200-612.31v438.08q0,6.15 4.42,10.19T215.39-160H747.69q5.39,0 8.85-3.46t3.46-8.85v-440H200Zm-27.69-60H787.69q5.39,0 8.85-3.46t3.46-8.85V-787.69q0-5.39-3.46-8.85T787.69-800H172.31q-5.39,0-8.85,3.46T160-787.69v103.08q0,5.39 3.46,8.85t8.85,3.46ZM367.69-422.69H592.31V-480H367.69v57.31ZM480-386.15Z" />
    </svg>
  );
  Inventory2Icon.displayName = "Inventory2Icon";
  IosShareIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M252.31-100Q222-100 201-121t-21-51.31V-547.69Q180-578 201-599t51.31-21H354.61v60H252.31q-4.62,0-8.46,3.85T240-547.69v375.38q0,4.62 3.85,8.46t8.46,3.85H707.69q4.62,0 8.46-3.85t3.85-8.46V-547.69q0-4.62-3.85-8.46T707.69-560H605.39v-60H707.69Q738-620 759-599t21,51.31v375.38Q780-142 759-121t-51.31,21H252.31ZM450-330V-771.23l-74,74L333.85-740L480-886.15L626.15-740L584-697.23l-74-74V-330H450Z" />
    </svg>
  );
  IosShareIcon.displayName = "IosShareIcon";
  IpyNotebookIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M172.31-100Q142-100 121-121t-21-51.31V-787.69Q100-818 121-839t51.31-21H640q30.31,0 51.31,21t21,51.31v615.38q0,30.31-21,51.31T640-100H172.31Zm0-60H640q5,0 8.65-3.46t3.65-8.85V-787.69q0-5-3.65-8.65T640-800H172.31q-5.39,0-8.85,3.65T160-787.69v615.38q0,5.39 3.46,8.85t8.85,3.46Zm79.23-336.54H560.77q15.46,0 25.81-10.35t10.35-25.81V-676.15q0-15.46-10.35-25.81t-25.81-10.35H251.54q-15.46,0-25.81,10.35t-10.35,25.81v143.46q0,15.46 10.35,25.81t25.81,10.35Zm23.84-60v-95.77H536.92v95.77H275.38ZM800-638.08V-780h60v141.92H800Zm0,229.23V-550.38h60v141.54H800ZM800-180V-321.15h60V-180H800ZM160-160q0,0 0-3.46t0-8.85V-787.69q0-5 0-8.65t0-3.65t0,3.65t0,8.65v615.38q0,5.39 0,8.85t0,3.46Z" />
    </svg>
  );
  IpyNotebookIcon.displayName = "IpyNotebookIcon";
  KeepIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M620-471.54L691.54-400v60H510v220L480-90l-30-30V-340H268.46v-60L340-471.54V-760H300v-60H660v60H620v288.46ZM354-400H606l-46-46V-760H400v314l-46,46Zm126,0Z" />
    </svg>
  );
  KeepIcon.displayName = "KeepIcon";
  KeepOffIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M660-820v60H620v307l-60-60V-760H400v87l-64.31-64.31l-20.31-43H300V-820H660ZM480-90l-30-30V-340H268.46v-60L340-471.54v-62.92l-254.77-256l42.15-42.15L817.23-142.77l-43.38,42.15L534.46-340H510v220L480-90ZM354-400H475.23l-74-73.23L400-446l-46,46ZM480-593ZM401.23-473.23Z" />
    </svg>
  );
  KeepOffIcon.displayName = "KeepOffIcon";
  KeepRoundedIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M620-760v288.46l62.61,62.61q4.46,4.46 6.69,10.04t2.23,11.53v17.1q0,12.64-8.74,21.45T661.15-340H510v215.54q0,12.75-8.63,21.37t-21.38,8.62t-21.37-8.62T450-124.46V-340H298.85q-12.91,0-21.65-8.81t-8.74-21.45v-17.1q0-5.95 2.23-11.53t6.69-10.04L340-471.54V-760H330q-12.75,0-21.37-8.63T300-790.01t8.62-21.37T330-820H630q12.75,0 21.37,8.63T660-789.99t-8.62,21.37T630-760H620ZM354-400H606l-46-46V-760H400v314l-46,46Zm126,0Z" />
    </svg>
  );
  KeepRoundedIcon.displayName = "KeepRoundedIcon";
  KeyboardIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M172.31-220Q142-220 121-241t-21-51.31V-667.69Q100-698 121-719t51.31-21H787.69Q818-740 839-719t21,51.31v375.38Q860-262 839-241t-51.31,21H172.31Zm0-60H787.69q4.62,0 8.46-3.85t3.85-8.46V-667.69q0-4.62-3.85-8.46T787.69-680H172.31q-4.62,0-8.46,3.85T160-667.69v375.38q0,4.62 3.85,8.46t8.46,3.85Zm152.31-44.62H635.38v-70.77H324.62v70.77Zm-120-120h70.77v-70.77H204.62v70.77Zm120,0h70.77v-70.77H324.62v70.77Zm120,0h70.77v-70.77H444.62v70.77Zm120,0h70.77v-70.77H564.62v70.77Zm120,0h70.77v-70.77H684.62v70.77Zm-480-120h70.77v-70.77H204.62v70.77Zm120,0h70.77v-70.77H324.62v70.77Zm120,0h70.77v-70.77H444.62v70.77Zm120,0h70.77v-70.77H564.62v70.77Zm120,0h70.77v-70.77H684.62v70.77ZM160-280q0,0 0-3.85t0-8.46V-667.69q0-4.62 0-8.46t0-3.85t0,3.85t0,8.46v375.38q0,4.62 0,8.46t0,3.85Z" />
    </svg>
  );
  KeyboardIcon.displayName = "KeyboardIcon";
  KeyboardArrowDownIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M480-357.85L253.85-584L296-626.15l184,184l184-184L706.15-584L480-357.85Z" />
    </svg>
  );
  KeyboardArrowDownIcon.displayName = "KeyboardArrowDownIcon";
  KeyboardArrowDownRoundedIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M466.54-375.23q-6.23-2.31-11.85-7.92L274.92-562.92q-8.31-8.31-8.5-20.88t8.5-21.27T296-613.77t21.08,8.69L480-442.15L642.92-605.08q8.31-8.31 20.88-8.5t21.27,8.5T693.77-584t-8.69,21.08L505.31-383.15q-5.62,5.62-11.85,7.92T480-372.92t-13.46-2.31Z" />
    </svg>
  );
  KeyboardArrowDownRoundedIcon.displayName = "KeyboardArrowDownRoundedIcon";
  KeyboardArrowUpIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M480-541.85l-184,184L253.85-400L480-626.15L706.15-400L664-357.85l-184-184Z" />
    </svg>
  );
  KeyboardArrowUpIcon.displayName = "KeyboardArrowUpIcon";
  KeyboardCommandKeyIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M260-130q-54.15,0-92.08-37.92T130-260t37.92-92.08T260-390h70V-570H260q-54.15,0-92.08-37.92T130-700t37.92-92.08T260-830t92.08,37.92T390-700v70H570v-70q0-54.15 37.92-92.08T700-830t92.08,37.92T830-700t-37.92,92.08T700-570H630v180h70q54.15,0 92.08,37.92T830-260t-37.92,92.08T700-130t-92.08-37.92T570-260v-70H390v70q0,54.15-37.92,92.08T260-130Zm0-60q28.85,0 49.42-20.58T330-260v-70H260q-28.85,0-49.42,20.58T190-260t20.58,49.42T260-190Zm440,0q28.85,0 49.42-20.58T770-260t-20.58-49.42T700-330H630v70q0,28.85 20.58,49.42T700-190ZM390-390H570V-570H390v180ZM260-630h70v-70q0-28.85-20.58-49.42T260-770t-49.42,20.58T190-700t20.58,49.42T260-630Zm370,0h70q28.85,0 49.42-20.58T770-700t-20.58-49.42T700-770t-49.42,20.58T630-700v70Z" />
    </svg>
  );
  KeyboardCommandKeyIcon.displayName = "KeyboardCommandKeyIcon";
  KeyboardDoubleArrowLeftIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M445-253.85L218.85-480L445-706.15L487.15-664L303.77-480L487.15-296L445-253.85Zm254,0L472.85-480L699-706.15L741.15-664L557.77-480L741.15-296L699-253.85Z" />
    </svg>
  );
  KeyboardDoubleArrowLeftIcon.displayName = "KeyboardDoubleArrowLeftIcon";
  KeyboardDoubleArrowRightIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M402.23-480L218.85-664L261-706.15L487.15-480L261-253.85L218.85-296L402.23-480Zm254,0L472.85-664L515-706.15L741.15-480L515-253.85L472.85-296L656.23-480Z" />
    </svg>
  );
  KeyboardDoubleArrowRightIcon.displayName = "KeyboardDoubleArrowRightIcon";
  KeyboardReturnIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M366.15-253.85L140-480L366.15-706.15L408.31-664l-154,154H760V-670h60v220H254.31l154,154l-42.15,42.15Z" />
    </svg>
  );
  KeyboardReturnIcon.displayName = "KeyboardReturnIcon";
  LanguageIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M332.5-129.96q-69.35-29.96-120.96-81.58T129.96-332.5T100-480.31t29.96-147.5t81.58-120.65T332.5-830.04T480.31-860t147.5,29.96t120.65,81.58t81.58,120.65T860-480.31T830.04-332.5T748.46-211.54T627.81-129.96T480.31-100T332.5-129.96ZM480-160.85q30.62-40.62 51.54-81.92t34.08-90.31H394.38q13.92,50.54 34.46,91.85T480-160.85Zm-77.46-11q-23-33-41.31-75.04t-28.46-86.19H197.08q31.69,62.31 85,104.69t120.46,56.54Zm154.92,0Q624.61-186 677.92-228.38t85-104.69H627.23q-12.08,44.54-30.39,86.58t-39.39,74.65ZM171.92-393.08H320.62q-3.77-22.31-5.46-43.73T313.46-480t1.69-43.19t5.46-43.73H171.92q-5.77,20.38-8.85,42.38T160-480t3.08,44.54t8.85,42.38Zm208.69,0H579.39q3.77-22.31 5.46-43.35T586.54-480t-1.69-43.58t-5.46-43.35H380.61q-3.77,22.31-5.46,43.35T373.46-480t1.69,43.58t5.46,43.35Zm258.77,0H788.08q5.77-20.38 8.85-42.38T800-480t-3.08-44.54t-8.85-42.38H639.38q3.77,22.31 5.46,43.73T646.54-480t-1.69,43.19t-5.46,43.73ZM627.23-626.92H762.92Q730.85-690 678.5-731.62T557.46-788.54q23,34.92 40.92,76.39t28.85,85.23Zm-232.85,0H565.62q-13.92-50.15-35.04-92.42T480-799.15q-29.46,37.54-50.58,79.81t-35.04,92.42Zm-197.31,0H332.77q10.92-43.77 28.85-85.23t40.92-76.39q-69.08,15.31-121.23,57.12t-84.23,104.5Z" />
    </svg>
  );
  LanguageIcon.displayName = "LanguageIcon";
  LicenseIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M409.04-489.04Q380-518.08 380-560t29.04-70.96T480-660t70.96,29.04T580-560t-29.04,70.96T480-460t-70.96-29.04ZM260-70.77V-357.08q-38-39.69-59-91.77T180-560q0-125.54 87.23-212.77T480-860t212.77,87.23T780-560q0,59.08-21,111.15t-59,91.77V-70.77l-220-70l-220,70ZM650-390q70-70 70-170T650-730T480-800T310-730T240-560t70,170t170,70t170-70ZM320-158.62l160-42.92l160,42.92V-307.23q-34.23,22.31-74.92,34.77T480-260t-85.08-12.46T320-307.23v148.62Zm160-74.31Z" />
    </svg>
  );
  LicenseIcon.displayName = "LicenseIcon";
  LightModeIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M565-395q35-35 35-85t-35-85t-85-35t-85,35t-35,85t35,85t85,35t85-35ZM352.54-352.54Q300-405.08 300-480t52.54-127.46T480-660t127.46,52.54T660-480T607.46-352.54T480-300T352.54-352.54ZM200-450H50v-60H200v60Zm710,0H760v-60H910v60ZM450-760V-910h60v150H450Zm0,710V-200h60V-50H450ZM262.92-656.92l-93.69-90.46l42.38-44.38l90.23,92.69l-38.92,42.15ZM748.38-168.23l-90.85-93.31l39.54-41.54l93.69,90.46l-42.38,44.38ZM656.92-697.08l90.46-93.69l44.38,42.38l-92.69,90.23l-42.15-38.92ZM168.23-211.62l93.31-90.85l40.77,39.54l-90.08,94.08l-44-42.77ZM480-480Z" />
    </svg>
  );
  LightModeIcon.displayName = "LightModeIcon";
  LightbulbIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M427.73-117.92q-21.96-21-23.88-51.31H556.15q-1.92,30.31-23.88,51.31T480-96.92t-52.27-21ZM330-224.62v-60H630v60H330ZM336.15-340q-62.85-39.08-99.5-102.11T200-580q0-116.92 81.54-198.46T480-860t198.46,81.54T760-580q0,74.85-36.65,137.88T623.85-340H336.15ZM354-400H606q45-32 69.5-79T700-580q0-92-64-156T480-800T324-736T260-580q0,54 24.5,101T354-400Zm126,0Z" />
    </svg>
  );
  LightbulbIcon.displayName = "LightbulbIcon";
  Lightbulb2Icon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M407.31-247.69q-29.92,0-51.11-21.19T335-320v-63.85q-54.31-36.31-84.65-93.46T220-599.62q0-108.54 75.73-184.46T480-860t184.27,75.73T740-600q0,65.54-30.35,122.38T625-383.85V-320q0,29.92-21.19,51.11t-51.11,21.19H407.31Zm0-60H552.69q5.39,0 8.85-3.46T565-320v-95.46L594-436q40.62-28.38 63.31-71.69T680-600q0-83-58.5-141.5T480-800T338.5-741.5T280-600q0,49 22.69,92.31T366-436l29,20.54V-320q0,5.39 3.46,8.85t8.85,3.46ZM403.46-100q-12.77,0-21.38-8.62T373.46-130v-30H586.54v30q0,12.77-8.62,21.38T556.54-100H403.46ZM480-600Z" />
    </svg>
  );
  Lightbulb2Icon.displayName = "Lightbulb2Icon";
  LinkIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M432.31-298.46H281.54q-75.34,0-128.44-53.09T100-479.98t53.1-128.44t128.44-53.11H432.31v60H281.54q-50.38,0-85.96,35.58T160-480t35.58,85.96t85.96,35.58H432.31v60ZM330-450v-60H630v60H330ZM527.69-298.46v-60H678.46q50.38,0 85.96-35.58T800-480t-35.58-85.96t-85.96-35.58H527.69v-60H678.46q75.34,0 128.44,53.09T860-480.02T806.9-351.58T678.46-298.46H527.69Z" />
    </svg>
  );
  LinkIcon.displayName = "LinkIcon";
  Link2Icon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M323-140q-75.85,0-129.42-53.58T140-323q0-36.92 13.65-70.23t39.73-59.38L320.85-579.08L363-536.92L235.54-409.85q-17.77,17.77-26.85,40.23T199.62-323q0,51.31 36.04,87.15T323-200q24.15,0 46.92-9.08t40.54-26.85L537.31-363l42.77,42.77L452.61-193.77q-26.08,26.08-59.38,39.92T323-140Zm76.31-216.92l-42.38-42.77L560.69-603.46l42.77,42.77L399.31-356.92Zm239.85-23.38L597-422.69L724.46-549.54q17.38-17.38 26.15-39.35T759.38-635q0-51.92-35.73-88.46T636-760q-24.15,0-46.62,9.08t-39.85,26.46L422.69-597l-42.38-42.15L507.39-766.23q26.08-26.08 59.38-39.92T637-820q75.85,0 129.11,53.77T819.38-636q0,36.31-13.35,69.42t-39.42,59.19L639.15-380.31Z" />
    </svg>
  );
  Link2Icon.displayName = "Link2Icon";
  LiveHelpIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M477.92-295.77q17.15,0 28.96-11.81t11.81-28.96T506.88-365.5t-28.96-11.81T448.96-365.5t-11.81,28.96t11.81,28.96t28.96,11.81ZM449.62-439h56.31q0.38-15.08 2.08-25.92T514.69-486t12.69-19.73t20.54-22.35q31.92-31.92 45.65-54.27t13.73-50.81q0-49.92-34.08-80.5t-87.77-30.58q-48.85,0-83.5,24.88t-49.27,64.81l51.38,20.61q8.54-25.46 28.38-41.58t49.77-16.12q32.39,0 50.58,17.58T551-631.31q0,18.54-11,36.38t-33.92,38.54q-15.85,14-26.35,27.12t-17.5,26.96t-9.81,28.81T449.62-439ZM480-68.46L368.46-180H212.31Q182-180 161-201t-21-51.31V-787.69Q140-818 161-839t51.31-21H747.69Q778-860 799-839t21,51.31v535.38Q820-222 799-201t-51.31,21H591.54L480-68.46ZM212.31-240H392.77L480-152.77L567.23-240H747.69q5.39,0 8.85-3.46t3.46-8.85V-787.69q0-5.39-3.46-8.85T747.69-800H212.31q-5.39,0-8.85,3.46T200-787.69v535.38q0,5.39 3.46,8.85t8.85,3.46ZM480-520Z" />
    </svg>
  );
  LiveHelpIcon.displayName = "LiveHelpIcon";
  LockIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M252.31-100q-29.92,0-51.11-21.19T180-172.31V-547.69q0-29.92 21.19-51.11T252.31-620H300v-80q0-74.92 52.54-127.46T480-880t127.46,52.54T660-700v80h47.69q29.92,0 51.11,21.19T780-547.69v375.38q0,29.92-21.19,51.11T707.69-100H252.31Zm0-60H707.69q5.39,0 8.85-3.46t3.46-8.85V-547.69q0-5.39-3.46-8.85T707.69-560H252.31q-5.39,0-8.85,3.46T240-547.69v375.38q0,5.39 3.46,8.85t8.85,3.46ZM529.58-310.42Q550-330.85 550-360t-20.42-49.58T480-430t-49.58,20.42T410-360t20.42,49.58T480-290t49.58-20.42ZM360-620H600v-80q0-50-35-85t-85-35t-85,35t-35,85v80ZM240-160q0,0 0-3.46t0-8.85V-547.69q0-5.39 0-8.85t0-3.46t0,3.46t0,8.85v375.38q0,5.39 0,8.85t0,3.46Z" />
    </svg>
  );
  LockIcon.displayName = "LockIcon";
  LockOpenIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M252.31-620H600v-80q0-50-35-85t-85-35t-85,35t-35,85H300q0-74.92 52.54-127.46T480-880t127.46,52.54T660-700v80h47.69q29.92,0 51.11,21.19T780-547.69v375.38q0,29.92-21.19,51.11T707.69-100H252.31q-29.92,0-51.11-21.19T180-172.31V-547.69q0-29.92 21.19-51.11T252.31-620Zm0,460H707.69q5.39,0 8.85-3.46t3.46-8.85V-547.69q0-5.39-3.46-8.85T707.69-560H252.31q-5.39,0-8.85,3.46T240-547.69v375.38q0,5.39 3.46,8.85t8.85,3.46ZM529.58-310.42Q550-330.85 550-360t-20.42-49.58T480-430t-49.58,20.42T410-360t20.42,49.58T480-290t49.58-20.42ZM240-160q0,0 0-3.46t0-8.85V-547.69q0-5.39 0-8.85t0-3.46t0,3.46t0,8.85v375.38q0,5.39 0,8.85t0,3.46Z" />
    </svg>
  );
  LockOpenIcon.displayName = "LockOpenIcon";
  ManageSearchIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M100-220.77v-60H491.15v60H100Zm0-195.77v-60H289.23v60H100Zm0-195.77v-60H289.23v60H100ZM817.85-220L663.08-373.62Q640.23-357 613.27-348.31t-54.81,8.69q-75.18,0-128.17-52.54T377.31-519.81t53.01-127.65T558.55-700t128.14,52.54T739.61-520q0,27.85-8.69,54.81t-25.69,49.42L860-262.15L817.85-220ZM558.46-399.62q50.48,0 85.82-35t35.34-85.19T644.28-605t-85.82-35t-85.82,35t-35.34,85.19t35.34,85.19t85.82,35Z" />
    </svg>
  );
  ManageSearchIcon.displayName = "ManageSearchIcon";
  MarkChatReadIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M694-174.23L567.23-302L609-343.77l85,85l170-170L905.77-386L694-174.23ZM100-118.46V-787.69Q100-818 121-839t51.31-21H787.69Q818-860 839-839t21,51.31V-510H800V-787.69q0-4.62-3.85-8.46T787.69-800H172.31q-4.62,0-8.46,3.85T160-787.69v523.08L216-320H490v60H241.54L100-118.46ZM160-320v27.69V-800v480Z" />
    </svg>
  );
  MarkChatReadIcon.displayName = "MarkChatReadIcon";
  MarkChatUnreadIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M100-118.46V-787.69Q100-818 121-839t51.31-21H574q-3.23,15-3.42,29.81T572.46-800H172.31q-4.62,0-8.46,3.85T160-787.69v523.08L216-320H787.69q4.62,0 8.46-3.85t3.85-8.46V-635.15Q817.23-639 832.04-645T860-660.77v328.46Q860-302 839-281t-51.31,21H241.54L100-118.46Zm60-669.23v455.38q0,5.39 0,8.85t0,3.46v27.69V-787.69q0-5.39 0-8.85t0-3.46q0,9.23 0,10.77t0,1.54Zm522.12,44.81Q650-775 650-820.77t32.12-77.88T760-930.77t77.88,32.12T870-820.77t-32.12,77.88T760-710.77t-77.88-32.12Z" />
    </svg>
  );
  MarkChatUnreadIcon.displayName = "MarkChatUnreadIcon";
  MatchCaseIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M146.77-262.77L304.46-687.38h61.31L524.61-262.77H464.38L424.23-377.85H246.62L206.23-262.77H146.77ZM265-428H405.62l-69-195.46h-3.23L265-428ZM655.38-253.15q-48.69,0-77.73-26.54t-29.04-68.46q0-43.23 33.92-70.38t87.15-27.15q22.23,0 44.23,4.19t38.38,11.58v-17.77q0-34-20.12-53.15T676.15-520q-21.85,0-40.27,8.35t-34.35,24.81l-36.23-28.85q23.23-24.77 50.46-36.46t61-11.69q63.23,0 94.15,30.96T801.84-440v177.23H752.31v-38.92h-4q-14.77,24.15-38.58,36.35t-54.35,12.19Zm7.38-43.23q40.39,0 65.27-26.69t24.88-64.85q-14-8-34.46-12.5t-40.23-4.5q-35.85,0-56.54,15.15T601-348.15q0,22.31 17.35,37.04t44.42,14.73Z" />
    </svg>
  );
  MatchCaseIcon.displayName = "MatchCaseIcon";
  MatchWordIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M60-219V-389h60v110H840V-389h60v170H60ZM388.15-360.38v-37.08h-3.38q-13.38,22.31-35.19,34.19t-50.19,11.88q-45.92,0-72.58-24.35t-26.65-66.04q0-42 31.15-68.31t80.62-26.31q21.85,0 41.54,3.88t34.08,11.88v-17.85q0-32.77-18.69-50.69t-53-17.92q-21,0-39.31,8.04t-33.62,23.88l-33.77-27q20.15-23.54 46.46-35.23t60.46-11.69q58.92,0 89.04,29.12t30.12,85.5v174.08H388.15ZM320.62-497.46q-33.92,0-52.85,14.62t-18.92,40.69q0,22.69 15.58,36.35t40.73,13.65q35.08,0 58.73-25.58t23.65-63.35q-13.62-8-32-12.19t-34.92-4.19ZM507.54-360V-761h48.92v123.39l-3,40h2.62q7.62-11.92 29.19-28.96t60.04-17.04q58.23,0 92.54,42.54t34.31,104.85q0,61.54-33.81,103.38T644.92-351q-36.38,0-58.46-15.69T556.08-397h-2.62v37H507.54ZM639-598q-39.23,0-62.38,30.27t-23.15,70.89q0,41.23 23.15,71T639-396.08t61.35-29.19t22.12-71.58t-22.12-71.77T639-598Z" />
    </svg>
  );
  MatchWordIcon.displayName = "MatchWordIcon";
  MenuIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M140-254.62v-60H820v60H140ZM140-450v-60H820v60H140Zm0-195.38v-60H820v60H140Z" />
    </svg>
  );
  MenuIcon.displayName = "MenuIcon";
  MenuBookIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M557.69-570.15v-52.61q32.62-15.15 68.27-22.73T700-653.08q24.08,0 46.77,3.42t45.54,9.04v50.15q-22.46-7.85-44.65-11.38T700-605.39q-38.38,0-74.35,9.12t-67.96,26.12Zm0,219.23v-53.38q31.85-15.15 68.08-22.73T700-434.61q24.08,0 46.77,3.42t45.54,9.04V-372q-22.46-7.85-44.65-11.38T700-386.92q-38.38,0-74.35,9.19t-67.96,26.81Zm0-109.23v-53.38q32.62-15.15 68.27-22.73T700-543.85q24.08,0 46.77,3.42t45.54,9.04v50.15q-22.46-7.85-44.65-11.38T700-496.15q-38.38,0-74.35,9.5t-67.96,26.5ZM260-319.23q49.69,0 96.69,11.27T450-272.61V-665.85q-42.15-27.46-91.23-41.19T260-720.77q-36,0-67.27,5.65t-64.27,18.5q-4.62,1.54-6.54,4.42T120-685.85v378.31q0,5.39 3.85,7.89t8.46,0.58q28.46-9.69 60.08-14.92T260-319.23Zm250,46.62q46.31-24.08 93.31-35.35T700-319.23q36,0 67.62,5.23t60.08,14.92q4.62,1.92 8.46-0.58t3.85-7.89V-685.85q0-3.46-1.92-6.15t-6.54-4.62q-33-12.85-64.27-18.5T700-720.77q-49.69,0-98.77,13.73T510-665.85v393.23Zm-30,88q-48.38-35.69-104.38-55.15T260-259.23q-36.61,0-71.92,8.12T120-227.23q-21.38,9.85-40.69-3.12T60-267.08v-434.3q0-12.92 6.65-24.27T85.85-742q40.61-19.77 84.65-29.27t89.5-9.5q58.38,0 114.08,15.96T480-717.69q50.23-31.15 105.92-47.12T700-780.77q45.46,0 89.5,9.5T874.15-742q12.54,5 19.19,16.35T900-701.38v434.3q0,23.77-20.08,36.35T837.69-228q-32.38-15.38-67.11-23.31T700-259.23q-59.62,0-115.62,19.46T480-184.62ZM285-496.69Z" />
    </svg>
  );
  MenuBookIcon.displayName = "MenuBookIcon";
  MicIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M409.04-449.04Q380-478.08 380-520V-760q0-41.92 29.04-70.96T480-860t70.96,29.04T580-760v240q0,41.92-29.04,70.96T480-420t-70.96-29.04ZM480-640ZM450-130V-261.85q-99-11.31-164.5-84.92T220-520h60q0,83 58.5,141.5T480-320t141.5-58.5T680-520h60q0,99.61-65.5,173.23T510-261.85V-130H450Zm58.5-361.5Q520-503 520-520V-760q0-17-11.5-28.5T480-800t-28.5,11.5T440-760v240q0,17 11.5,28.5T480-480t28.5-11.5Z" />
    </svg>
  );
  MicIcon.displayName = "MicIcon";
  MicOffIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M689.61-392.77l-44.15-44.92q9.77-17.23 15.04-38.19T665.77-520h60q0,37.08-9.54,68.5t-26.61,58.73ZM465.77-618.23Zm95.08,95.46l-55.08-55.08V-760q0-17-11.5-28.5T465.77-800t-28.5,11.5T425.77-760v101.38l-60-60V-760q0-41.92 29.04-70.96T465.77-860t70.96,29.04T565.77-760v213.84q0,6.77-1.54,12.31t-3.38,11.08ZM435.77-130V-261.85q-99-11.31-164.5-84.92T205.77-520h60q0,83 57.88,141.5T465.77-320q38.62,0 72.58-13.77t60.12-38.15l42.77,42.77q-29,27.23-66,45.15t-79.46,22.15V-130h-60ZM794.69-91.39L67.15-818.93l42.15-42.15L836.85-133.54L794.69-91.39Z" />
    </svg>
  );
  MicOffIcon.displayName = "MicOffIcon";
  MonitorIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M263.85-140v-70.77l35.38-35.38H172.31q-30.31,0-51.31-21t-21-51.31V-747.69Q100-778 121-799t51.31-21H787.69Q818-820 839-799t21,51.31v429.23q0,30.31-21,51.31t-51.31,21H660.77l35.38,35.38V-140H263.85ZM172.31-306.15H787.69q4.62,0 8.46-3.85t3.85-8.46V-747.69q0-4.62-3.85-8.46T787.69-760H172.31q-4.62,0-8.46,3.85T160-747.69v429.23q0,4.62 3.85,8.46t8.46,3.85Zm-12.31,0q0,0 0-3.85t0-8.46V-747.69q0-4.62 0-8.46t0-3.85t0,3.85t0,8.46v429.23q0,4.62 0,8.46t0,3.85Z" />
    </svg>
  );
  MonitorIcon.displayName = "MonitorIcon";
  MoreHorizIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M249.23-420q-24.75,0-42.37-17.62T189.23-480t17.62-42.37T249.23-540t42.37,17.62T309.23-480t-17.62,42.37T249.23-420ZM480-420q-24.75,0-42.37-17.62T420-480t17.62-42.37T480-540t42.37,17.62T540-480t-17.62,42.37T480-420Zm230.77,0q-24.75,0-42.37-17.62T650.77-480t17.62-42.37T710.77-540t42.37,17.62T770.77-480t-17.62,42.37T710.77-420Z" />
    </svg>
  );
  MoreHorizIcon.displayName = "MoreHorizIcon";
  MoreHorizRoundedIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M249.23-420q-24.75,0-42.37-17.62T189.23-480t17.62-42.37T249.23-540t42.37,17.62T309.23-480t-17.62,42.37T249.23-420ZM480-420q-24.75,0-42.37-17.62T420-480t17.62-42.37T480-540t42.37,17.62T540-480t-17.62,42.37T480-420Zm230.77,0q-24.75,0-42.37-17.62T650.77-480t17.62-42.37T710.77-540t42.37,17.62T770.77-480t-17.62,42.37T710.77-420Z" />
    </svg>
  );
  MoreHorizRoundedIcon.displayName = "MoreHorizRoundedIcon";
  MoreVertIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M480-189.23q-24.75,0-42.37-17.62T420-249.23t17.62-42.37T480-309.23t42.37,17.62T540-249.23t-17.62,42.37T480-189.23ZM480-420q-24.75,0-42.37-17.62T420-480t17.62-42.37T480-540t42.37,17.62T540-480t-17.62,42.37T480-420Zm0-230.77q-24.75,0-42.37-17.62T420-710.77t17.62-42.37T480-770.77t42.37,17.62T540-710.77t-17.62,42.37T480-650.77Z" />
    </svg>
  );
  MoreVertIcon.displayName = "MoreVertIcon";
  MouseIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M480-100q-107.92,0-183.96-76.04T220-360V-598.46q0-107.92 76.04-183.96T480-858.46t183.96,76.04T740-598.46V-360q0,107.92-76.04,183.96T480-100Zm30-498.46H680q0-75.46-48.96-131.23T510-796v197.54Zm-230,0H450V-796q-72.08,10.54-121.04,66.31T280-598.46ZM480-160q83,0 141.5-58.5T680-360V-538.46H280V-360q0,83 58.5,141.5T480-160Zm0-378.46Zm30-60Zm-60,0Zm30,60Z" />
    </svg>
  );
  MouseIcon.displayName = "MouseIcon";
  MusicNoteIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M302.19-184.89q-41.04-41.04-41.04-98.96t41.04-98.96t98.96-41.04q23,0 43.08,6.85t36.92,20.54V-816.15H698.84v130.77H541.15v401.54q0,57.92-41.04,98.96t-98.96,41.04t-98.96-41.04Z" />
    </svg>
  );
  MusicNoteIcon.displayName = "MusicNoteIcon";
  NoEncryptionIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M780-266.31l-60-60V-547.69q0-5.39-3.46-8.85T707.69-560H486.31l-60-60H600v-80q0-50.38-35.27-85.19T479.08-820t-85.35,34.69T358.77-700v10.15l-54.92-54.92q15.46-59.46 64.42-97.35T479.08-880q75.31,0 128.11,52.54T660-700v80h47.69Q738-620 759-599t21,51.31v281.38ZM820-28l-79.69-79.69q-10.23,4.23-19.62,5.96T700-100H252.31Q222-100 201-121t-21-51.31V-547.69q0-23.85 14.31-42.92t36.92-26.15L28-820l42.15-42.15l792,792L820-28ZM686-160L532.08-315.92q-9.85,9.85-22.62,15.08T482-295.62q-29.15,0-49.58-20.42T412-365.62q0-14.69 5.23-27.46t15.08-22.62L286-560H252.31q-5.39,0-8.85,3.46T240-547.69v375.38q0,5.39 3.46,8.85t8.85,3.46H686ZM486-360Zm117.15-83.15Z" />
    </svg>
  );
  NoEncryptionIcon.displayName = "NoEncryptionIcon";
  NotesIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M140-254.62v-60H580v60H140ZM140-450v-60H820v60H140Zm0-195.38v-60H820v60H140Z" />
    </svg>
  );
  NotesIcon.displayName = "NotesIcon";
  NotificationsIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M180-204.62v-60h72.31V-563.08q0-80.69 49.81-142.69T430-785.08V-810q0-20.83 14.57-35.42T479.95-860t35.43,14.58T530-810v24.92q78.08,17.31 127.88,79.31t49.81,142.69v298.46H780v60H180ZM480-497.69ZM479.93-92.31q-29.85,0-51.05-21.24t-21.19-51.07H552.31q0,29.92-21.26,51.11T479.93-92.31ZM312.31-264.61H647.69V-563.08q0-69.46-49.12-118.58T480-730.77T361.42-681.65T312.31-563.08v298.46Z" />
    </svg>
  );
  NotificationsIcon.displayName = "NotificationsIcon";
  OpenInFullIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M140-140V-440h60v198.23L718.23-760H520v-60H820v300H760V-718.23L241.77-200H440v60H140Z" />
    </svg>
  );
  OpenInFullIcon.displayName = "OpenInFullIcon";
  OpenInNewIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M212.31-140Q182-140 161-161t-21-51.31V-747.69Q140-778 161-799t51.31-21H464.61v60H212.31q-4.62,0-8.46,3.85T200-747.69v535.38q0,4.62 3.85,8.46t8.46,3.85H747.69q4.62,0 8.46-3.85t3.85-8.46V-464.61h60v252.31Q820-182 799-161t-51.31,21H212.31ZM388.77-346.62l-42.15-42.15L717.85-760H560v-60H820v260H760V-717.85L388.77-346.62Z" />
    </svg>
  );
  OpenInNewIcon.displayName = "OpenInNewIcon";
  OwlIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M480-100q-125.54,0-212.77-88.19T180-402.31V-596.54q0-114.69 89.85-189.08T480-860q117.61,0 208.81,73.42T780-596.54V-100H480Zm0-60H583.46Q556-185 540.31-219.92t-15.69-75.46v-40.85q-11.15,1.38-22.12,2.08T480-333.46q-69.69,0-133.35-27.15T240-442.31v40q0,100.77 69.81,171.54T480-160ZM584.61-295.39q0,56.15 39.62,95.77T720-160V-441.93q-26,33.69-60.42,56.62t-74.96,35.69v54.23ZM450-557.69q0-67.54-47.12-113.88T289.08-720.92q-23.15,24.77-36.12,56.31T240-596.54q0,89.77 72.31,146.42T480-393.46t167.69-56.65T720-596.54q0-36.54-12.96-68.58t-36.5-56.81Q603.85-718.77 556.92-672T510-557.69H450ZM320.35-571.88q-9.96-9.96-9.96-24.65t9.96-24.65T345-631.15t24.65,9.96t9.96,24.65t-9.96,24.65T345-561.92t-24.65-9.96Zm270,0q-9.96-9.96-9.96-24.65t9.96-24.65T615-631.15t24.65,9.96t9.96,24.65t-9.96,24.65T615-561.92t-24.65-9.96ZM351.54-766.85q41.69,12.08 75.08,38.92T480-664.77q20-36.31 52.89-62.96t74.58-39.12q-27.69-16-60-24.58T480-800t-67.65,8.58t-60.81,24.58ZM780-160H720q-56.15,0-95.77,0t-39.62,0q-15,0-30,0t-30,0q0,0 57.15,0T720-160h60Zm-300,0q-100.38,0-170.19-70.77T240-402.31q0,100.77 69.81,171.54T480-160q77.69,0 90.58,0t12.88,0H480ZM584.61-295.39q0,56.15 39.62,95.77T720-160q-56.15,0-95.77-39.62t-39.62-95.77ZM480-664.77Z" />
    </svg>
  );
  OwlIcon.displayName = "OwlIcon";
  PackageIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M400-558.46l80-40l80,40V-760H400v201.54ZM280-290v-60H480v60H280ZM212.31-140Q182-140 161-161t-21-51.31V-747.69Q140-778 161-799t51.31-21H747.69Q778-820 799-799t21,51.31v535.38Q820-182 799-161t-51.31,21H212.31ZM200-760q0,0 0,3.85t0,8.46v535.38q0,4.62 0,8.46t0,3.85t0-3.85t0-8.46V-747.69q0-4.62 0-8.46t0-3.85Zm12.31,560H747.69q4.62,0 8.46-3.85t3.85-8.46V-747.69q0-4.62-3.85-8.46T747.69-760H620v299.23l-140-70l-140,70V-760H212.31q-4.62,0-8.46,3.85T200-747.69v535.38q0,4.62 3.85,8.46t8.46,3.85Z" />
    </svg>
  );
  PackageIcon.displayName = "PackageIcon";
  PaletteIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M479.23-100q-77.77,0-146.92-29.96T211.54-211.54T129.96-332.5T100-480q0-79.15 30.77-148.5t83.58-120.65t123.54-81.08T488.77-860q75,0 142.15,25.58t117.96,70.81t80.96,107.5T860-521.08q0,103.85-61.73,162.46T640-300H567.54q-17.08,0-27.31,11.15T530-262.46q0,18.54 15,38.54T560-178q0,39.61-21.92,58.81T479.23-100ZM480-480ZM295.69-464.31Q310-478.62 310-500t-14.31-35.69T260-550t-35.69,14.31T210-500t14.31,35.69T260-450t35.69-14.31Zm120-160Q430-638.62 430-660t-14.31-35.69T380-710t-35.69,14.31T330-660t14.31,35.69T380-610t35.69-14.31Zm200,0Q630-638.62 630-660t-14.31-35.69T580-710t-35.69,14.31T530-660t14.31,35.69T580-610t35.69-14.31Zm120,160Q750-478.62 750-500t-14.31-35.69T700-550t-35.69,14.31T650-500t14.31,35.69T700-450t35.69-14.31ZM479.23-160q9.77,0 15.27-4.81T500-178q0-14-15-31.46t-15-54.69q0-42.77 29-69.31T570-360h70q70.62,0 115.31-41.38T800-521.08q0-121.38-93.08-200.15T488.77-800q-137.15,0-232.96,93T160-480q0,133 93.5,226.5T479.23-160Z" />
    </svg>
  );
  PaletteIcon.displayName = "PaletteIcon";
  PauseIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M530-220V-740H740v520H530Zm-310,0V-740H430v520H220Zm370-60h90V-680H590v400Zm-310,0h90V-680H280v400Zm0-400v400V-680Zm310,0v400V-680Z" />
    </svg>
  );
  PauseIcon.displayName = "PauseIcon";
  PendingIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M315.38-444.57Q330-459.14 330-479.95t-14.57-35.43T280.05-530t-35.43,14.57T230-480.05t14.57,35.43T279.95-430t35.43-14.57Zm200,0Q530-459.14 530-479.95t-14.57-35.43T480.05-530t-35.43,14.57T430-480.05t14.57,35.43T479.95-430t35.43-14.57Zm200,0Q730-459.14 730-479.95t-14.57-35.43T680.05-530t-35.43,14.57T630-480.05t14.57,35.43T679.95-430t35.43-14.57ZM480.07-100q-78.84,0-148.2-29.92T211.18-211.13T129.93-331.76T100-479.93t29.92-148.2t81.21-120.68t120.63-81.25T479.93-860t148.2,29.92t120.68,81.21t81.25,120.63T860-480.07t-29.92,148.2T748.87-211.18T628.24-129.93T480.07-100ZM480-160q134,0 227-93t93-227T707-707T480-800T253-707T160-480t93,227t227,93Zm0-320Z" />
    </svg>
  );
  PendingIcon.displayName = "PendingIcon";
  PersonIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M381.04-533.35Q340-574.38 340-632.31t41.04-98.96T480-772.31t98.96,41.04T620-632.31t-41.04,98.96T480-492.31t-98.96-41.04ZM180-187.69v-88.92q0-29.38 15.96-54.42t42.65-38.5q59.31-29.08 119.65-43.62T480-427.69t121.73,14.54t119.65,43.62q26.69,13.46 42.65,38.5T780-276.62v88.92H180Zm60-60H720v-28.92q0-12.15-7.04-22.5T693.85-316q-51.69-25.46-105.42-38.58T480-367.69T371.57-354.58T266.15-316q-12.08,6.54-19.12,16.88T240-276.62v28.92ZM536.5-575.81q23.5-23.5 23.5-56.5t-23.5-56.5T480-712.31t-56.5,23.5T400-632.31t23.5,56.5t56.5,23.5t56.5-23.5ZM480-632.31Zm0,384.61Z" />
    </svg>
  );
  PersonIcon.displayName = "PersonIcon";
  PhotoCameraIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M480-275.39q68.85,0 116.73-47.88T644.61-440T596.73-556.73T480-604.61T363.27-556.73T315.39-440t47.88,116.73T480-275.39Zm0-60q-44.31,0-74.46-30.15T375.38-440t30.15-74.46T480-544.62t74.46,30.15T584.62-440t-30.15,74.46T480-335.38ZM172.31-140Q142-140 121-161t-21-51.31V-667.69Q100-698 121-719t51.31-21H294.46l74-80H591.54l74,80H787.69Q818-740 839-719t21,51.31v455.38Q860-182 839-161t-51.31,21H172.31Zm0-60H787.69q5.39,0 8.85-3.46t3.46-8.85V-667.69q0-5.39-3.46-8.85T787.69-680H638.77l-73.38-80H394.62l-73.38,80H172.31q-5.39,0-8.85,3.46T160-667.69v455.38q0,5.39 3.46,8.85t8.85,3.46ZM480-440Z" />
    </svg>
  );
  PhotoCameraIcon.displayName = "PhotoCameraIcon";
  PlayArrowIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M340-236.16V-723.84L723.07-480L340-236.16ZM400-480Zm0,134L610.77-480L400-614v268Z" />
    </svg>
  );
  PlayArrowIcon.displayName = "PlayArrowIcon";
  PlayArrowFillIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M340-236.16V-723.84L723.07-480L340-236.16Z" />
    </svg>
  );
  PlayArrowFillIcon.displayName = "PlayArrowFillIcon";
  PlaylistAddCheckIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M130-330v-60H430v60H130Zm0-160v-60H590v60H130Zm0-160v-60H590v60H130ZM654-213.85L525.85-342L568-384.15l86,84.77l170-170L866.15-426L654-213.85Z" />
    </svg>
  );
  PlaylistAddCheckIcon.displayName = "PlaylistAddCheckIcon";
  PriorityHighIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M480-163.08q-24.75,0-42.37-17.62T420-223.08t17.62-42.37T480-283.08t42.37,17.62T540-223.08T522.37-180.7T480-163.08ZM425.39-359.23V-816.92H534.61v457.69H425.39Z" />
    </svg>
  );
  PriorityHighIcon.displayName = "PriorityHighIcon";
  ProgressActivityIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M332.55-129.9q-69.29-29.9-121.02-81.63T129.9-332.55T100-480.35t29.96-147.5t81.58-120.61t121.04-81.58T480-860q12.75,0 21.37,8.63T510-829.99t-8.62,21.37T480-800q-133,0-226.5,93.5T160-480t93.5,226.5T480-160t226.5-93.5T800-480q0-12.77 8.63-21.38T830.01-510t21.37,8.62T860-480q0,77.99-29.96,147.42T748.46-211.54T627.85-129.96T480.35-100t-147.8-29.9Z" />
    </svg>
  );
  ProgressActivityIcon.displayName = "ProgressActivityIcon";
  QuizIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M575.65-380.19q10.96-10.96 10.96-25.65T575.65-431.5T550-442.46T524.35-431.5t-10.96,25.65t10.96,25.65T550-369.23t25.65-10.96Zm-49.5-109.35h47.69q0.77-27.08 6.96-40.19t29.35-35.5q27.69-26.54 37.69-44.85t10-42.54q0-42.69-30.15-70.42T550-750.77q-37.15,0-65.35,20.5t-40.96,55.04l43.23,18.15q10.15-24.23 26.04-36.35T550-705.54q26.31,0 43.23,15.23t16.92,40.15q0,15.15-8.58,28.42t-29.73,32.65q-29.15,25.54-37.42,43t-8.27,56.54ZM322.31-260Q292-260 271-281t-21-51.31V-787.69Q250-818 271-839t51.31-21H777.69Q808-860 829-839t21,51.31v455.38Q850-302 829-281t-51.31,21H322.31Zm0-60H777.69q4.62,0 8.46-3.85t3.85-8.46V-787.69q0-4.62-3.85-8.46T777.69-800H322.31q-4.62,0-8.46,3.85T310-787.69v455.38q0,4.62 3.85,8.46t8.46,3.85Zm-140,200Q152-120 131-141t-21-51.31V-707.69h60v515.38q0,4.62 3.85,8.46t8.46,3.85H697.69v60H182.31ZM310-800q0,0 0,3.46t0,8.85v455.38q0,5.39 0,8.85t0,3.46t0-3.46t0-8.85V-787.69q0-5.39 0-8.85t0-3.46Z" />
    </svg>
  );
  QuizIcon.displayName = "QuizIcon";
  RadarIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M331.86-129.92q-69.37-29.92-120.68-81.21T129.93-331.76T100-479.93t29.92-148.2t81.21-120.68t120.63-81.25T479.93-860t148.2,29.92t120.68,81.21t81.25,120.63T860-480.07t-29.92,148.2T748.87-211.18T628.24-129.93T480.07-100t-148.2-29.92ZM480-160q58.5,0 110.21-19.42t93.48-54.12l-70.85-70.85q-27.46,21-61.47,32.69T480-260q-91.67,0-155.83-64.14T260-479.91t64.14-155.86T479.91-700t155.86,64.17T700-480q0,37.46-12,71.68t-33,61.78l70.85,70.85q34.69-41.77 54.42-93.69T800-480q0-134-93-227T480-800T253-707T160-480t93,227t227,93Zm0-160q24.55,0 47.43-7.23t42.03-20.54L495-422.23q-3.73,1.49-7.46,1.86T480.08-420q-24.62,0-42.35-17.73T420-480t17.73-42.27T480-540t42.27,17.73T540-480.08q0,4.45-0.37,8.52t-1.86,7.78l73.85,73.85q13.31-19.15 20.85-41.87T640-480q0-66-47-113T480-640T367-593T320-480t47,113t113,47Z" />
    </svg>
  );
  RadarIcon.displayName = "RadarIcon";
  ReceiptLongIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M240-100q-41.92,0-70.96-29.04T140-200V-300H260V-852.31l55.38,47.69l56.15-47.69l56.15,47.69l56.15-47.69L540-804.61l56.15-47.69l56.15,47.69l56.15-47.69l56.15,47.69L820-852.31V-200q0,41.92-29.04,70.96T720-100H240Zm480-60q17,0 28.5-11.5T760-200V-760H320v460H680v100q0,17 11.5,28.5T720-160ZM367.69-610v-60H594.61v60H367.69Zm0,120v-60H594.61v60H367.69Zm310-114.61q-14.69,0-25.04-10.35T642.31-640t10.35-25.04t25.04-10.35t25.04,10.35T713.08-640t-10.35,25.04t-25.04,10.35Zm0,120q-14.69,0-25.04-10.35T642.31-520t10.35-25.04t25.04-10.35t25.04,10.35T713.08-520t-10.35,25.04t-25.04,10.35ZM240-160H620v-80H200v40q0,17 11.5,28.5T240-160Zm-40,0q0,0 0-11.5t0-28.5v-40v80Z" />
    </svg>
  );
  ReceiptLongIcon.displayName = "ReceiptLongIcon";
  RefreshIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M481.54-180q-125.62,0-212.81-87.17T181.54-479.94t87.19-212.83T481.54-780q70.15,0 132.77,31.19t104.15,88.04V-780h60v244.61H533.85v-60h158q-31.62-57.92-87.69-91.27T481.54-720q-100,0-170,70t-70,170t70,170t170,70q77,0 139-44t87-116h63.23Q743.54-302.08 663.5-241.04T481.54-180Z" />
    </svg>
  );
  RefreshIcon.displayName = "RefreshIcon";
  RegularExpressionIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M213.54-210.54q-54.08-54.69-84-124.42T99.62-481.62t29.23-147.04t84.69-124.42l43.15,42.77q-47.15,45-72.12,104.27T159.62-482t25.46,124.04t71.62,104.65l-43.15,42.77Zm131.08-54.08Q330-279.23 330-300t14.62-35.38T380-350t35.38,14.62T430-300t-14.62,35.38T380-250t-35.38-14.62ZM529-450v-78.69l-67.54,39.85l-30-52.31L499-580l-67.54-38.85l30-52.31L529-631.31V-710h60v78.69l67.54-39.85l30,52.31L619-580l67.54,38.85l-30,52.31L589-528.69V-450H529ZM746.08-210.54l-43.15-42.77q47.15-45 72.12-104.46T800-482T774.54-605.85T702.92-710.31l43.15-42.77q54.08,54.69 84,124.61T860-481.62T830.58-334.58t-84.5,124.04Z" />
    </svg>
  );
  RegularExpressionIcon.displayName = "RegularExpressionIcon";
  RemoveIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M250-450q-12.75,0-21.37-8.63T220-480.01t8.62-21.37T250-510H710q12.75,0 21.37,8.63T740-479.99t-8.62,21.37T710-450H250Z" />
    </svg>
  );
  RemoveIcon.displayName = "RemoveIcon";
  ReplayIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M347.39-126.77q-61.85-26.77-107.85-72.77T166.77-307.39T140-440h60q0,117 81.5,198.5T480-160t198.5-81.5T760-440T678.5-638.5T480-720H469.38l63.54,63.54l-42.15,43.38L353.85-750.38L491.54-887.69l42.15,43.38L469.38-780H480q70.77,0 132.61,26.77t107.85,72.77t72.77,107.85T820-440T793.23-307.39T720.46-199.54T612.61-126.77T480-100T347.39-126.77Z" />
    </svg>
  );
  ReplayIcon.displayName = "ReplayIcon";
  Replay10Icon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M368.46-506.15H334.62q-10.31,0-17.08-6.77T310.77-530t6.77-17.08t17.08-6.77h57.69q10.31,0 17.08,6.77T416.15-530v180q0,10.31-6.77,17.08t-17.08,6.77t-17.08-6.77T368.46-350V-506.15Zm135.38,180q-17,0-28.5-11.5t-11.5-28.5V-513.85q0-17 11.5-28.5t28.5-11.5h75.38q17,0 28.5,11.5t11.5,28.5v147.69q0,17-11.5,28.5t-28.5,11.5H503.85Zm12.31-47.69h50.77q2.31,0 3.46-1.15t1.15-3.46V-501.54q0-2.31-1.15-3.46t-3.46-1.15H516.15q-2.31,0-3.46,1.15t-1.15,3.46v123.08q0,2.31 1.15,3.46t3.46,1.15ZM347.39-126.77q-61.85-26.77-107.85-72.77T166.77-307.39T140-440q0-12.77 8.62-21.38T170-470t21.38,8.62T200-440q0,117 81.5,198.5T480-160t198.5-81.5T760-440T678.5-638.5T480-720H469.38l42.46,42.46q8.92,8.92 8.81,20.88t-8.81,21.27q-9.31,9.31-21.38,9.62t-21.38-9l-89.92-90.31q-10.85-10.85-10.85-25.31t10.85-25.31L469.85-866q8.92-8.92 21.19-8.81t21.58,9.42q8.69,9.31 9,21.08t-9,21.08L469.38-780H480q70.77,0 132.61,26.77t107.85,72.77t72.77,107.85T820-440T793.23-307.39T720.46-199.54T612.61-126.77T480-100T347.39-126.77Z" />
    </svg>
  );
  Replay10Icon.displayName = "Replay10Icon";
  Replay5Icon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M520-326.15H410q-10.33,0-17.09-6.75t-6.76-17.08t6.76-17.09T410-373.85h96.15v-48.46H410q-10.33,0-17.09-6.76t-6.76-17.09V-530q0-10.33 6.76-17.09T410-553.85H530q10.33,0 17.09,6.75t6.76,17.08t-6.76,17.09T530-506.15H433.85v48.46H530q10.33,0 17.09,6.76t6.76,17.09V-360q0,14.38-9.73,24.12T520-326.15ZM347.39-126.77q-61.85-26.77-107.85-72.77T166.77-307.37T140-440q0-12.75 8.63-21.37T170.01-470t21.37,8.62T200-440q0,117 81.5,198.5T480-160t198.5-81.5T760-440T678.5-638.5T480-720H469.38l42.46,42.46q8.92,8.92 8.81,20.88t-8.72,21.27q-9.39,9.31-21.47,9.62t-21.38-9l-89.92-90.31q-10.85-10.85-10.85-25.31t10.85-25.31L469.85-866q8.92-8.92 21.19-8.81t21.66,9.42q8.61,9.31 8.92,21.08t-9,21.08L469.38-780H480q70.8,0 132.63,26.77t107.83,72.77t72.77,107.82T820-440.02T793.23-307.39T720.46-199.54T612.64-126.77T480.02-100T347.39-126.77Z" />
    </svg>
  );
  Replay5Icon.displayName = "Replay5Icon";
  ReplyIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M760-220V-360q0-53.85-38.08-91.92T630-490H254.92l154,154l-42.77,42.15L140-520L366.15-746.15L408.92-704l-154,154H630q78.77,0 134.38,55.62T820-360v140H760Z" />
    </svg>
  );
  ReplyIcon.displayName = "ReplyIcon";
  RestartAltIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M440-142.77q-112.54-14.62-186.27-99.15T180-440q0-61 24.08-116.88t67.46-98.19l42.77,42.77q-36.85,33.62-55.58,78.04T240-440q0,88 56.19,155.12T440-202.77v60ZM520-142v-60q86.62-17.54 143.31-83.96T720-440q0-100-70-170T480-680H465.85l54,54l-42.15,42.15L351.54-710L477.69-836.15L519.85-794l-54,54H480q125.54,0 212.77,87.23T780-440q0,112.92-73.92,197.08T520-142Z" />
    </svg>
  );
  RestartAltIcon.displayName = "RestartAltIcon";
  Robot2Icon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M180-140V-320.85q0-29.84 21.24-51.03t51.07-21.19H707.69q29.83,0 51.07,21.24T780-320.77V-140H180ZM365.77-448.46q-77.09,0-131.43-54.34T180-634.23t54.34-131.43T365.77-820H594.23q77.09,0 131.43,54.34T780-634.23T725.66-502.8T594.23-448.46H365.77ZM240-200H720V-320.77q0-5.39-3.46-8.85t-8.85-3.46H252.31q-5.39,0-8.85,3.46T240-320.77V-200ZM365.77-508.46H594.23q52.69,0 89.23-36.54T720-634.23t-36.54-89.23T594.23-760H365.77q-52.69,0-89.23,36.54T240-634.23T276.54-545t89.23,36.54Zm24.65-101.1q9.96-9.95 9.96-24.65t-9.95-24.67t-24.65-9.96t-24.67,9.95t-9.96,24.65t9.95,24.67t24.65,9.96t24.67-9.95Zm228.46,0q9.96-9.95 9.96-24.65t-9.95-24.67t-24.65-9.96t-24.67,9.95t-9.96,24.65t9.95,24.67t24.65,9.96t24.67-9.95ZM480-200Zm0-434.23Z" />
    </svg>
  );
  Robot2Icon.displayName = "Robot2Icon";
  RocketLaunchIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M216.77-535.15l88,37.23q16.31-32.62 34.77-63.04t40.69-59.89l-58.69-11.38q-3.08-0.77-5.96,0.19t-5.19,3.27l-93.62,93.62Zm135.85,74.92l113.62,113q44.69-18.69 92.69-51.69t91.15-76.15q67.31-67.31 104.11-146.65T790.61-785q-83.92-0.38-163.39,36.42T480.46-644.46q-43.15,43.15-76.15,91.35t-51.69,92.88ZM524.92-589.61q0-29.08 20.31-49.38t49.88-20.31T645-639t20.31,49.38T645-540.23t-49.88,20.31t-49.88-20.31t-20.31-49.38Zm15.84,378.85l93.62-93.62q2.31-2.31 3.27-5.19t0.19-5.96l-11.38-58.69Q597-352 566.58-333.85t-63.04,34.46l37.23,88.62ZM845.31-839.92q12.85,115.61-27.35,219.15T685.69-425.15q-1.92,1.92-3.46,3.46t-3.46,3.46l18.08,90.54q3.62,18.08-1.62,35.15t-18.08,29.92L520.31-106.16L445.15-282.77L288.39-439.54L111.77-515.08L267.62-671.54q12.85-12.85 30.23-18.27t35.46-1.81l91.31,18.46q1.92-1.92 3.27-3.46t3.27-3.46q92.08-92.08 195.31-132.38t218.84-27.46ZM180.85-317.15q29.23-29.23 71.27-29.35t71.27,29.11t28.92,71.27t-29.54,71.27q-22.69,22.69-74.46,38.96T115.46-109.85q9.77-81.08 26.23-132.84t39.15-74.46Zm42.77,42.54q-10.77,10.77-20.77,37.08t-13.62,53.69q27.38-3.62 53.69-13.5T280-218q12-12 12.62-28.81t-11.38-28.81t-28.81-11.5t-28.81,12.5Z" />
    </svg>
  );
  RocketLaunchIcon.displayName = "RocketLaunchIcon";
  RouteIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M253.92-173.92Q210-217.85 210-280V-613.92q-35-13-57.5-41.58T130-719.87q0-45.89 32.07-78.01T239.95-830t77.93,32.12T350-719.87q0,35.79-22.5,64.37T270-613.92V-280q0,37.13 26.46,63.56T360.07-190t63.54-26.44T450-280V-680q0-62.15 43.92-106.08T600-830t106.08,43.92T750-680v333.92q35,13 57.5,41.58T830-240.13q0,45.89-32.07,78.01T720.05-130t-77.93-32.12T610-240.13q0-35.79 22.5-64.87T690-346.08V-680q0-37.13-26.46-63.56T599.93-770t-63.54,26.44T510-680v400q0,62.15-43.92,106.08T360-130T253.92-173.92ZM240-670q20.85,0 35.42-14.58T290-720t-14.58-35.42T240-770t-35.42,14.58T190-720t14.58,35.42T240-670ZM720-190q20.85,0 35.42-14.58T770-240t-14.58-35.42T720-290t-35.42,14.58T670-240t14.58,35.42T720-190ZM240-720ZM720-240Z" />
    </svg>
  );
  RouteIcon.displayName = "RouteIcon";
  SavedSearchIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M781.69-136.92L530.46-388.16q-30,24.77-69,38.77t-80.69,14q-102.46,0-173.54-71.08T136.16-580t71.08-173.54t173.54-71.08t173.54,71.08T625.38-580q0,42.85-14.38,81.85t-38.38,67.85L823.84-179.08l-42.15,42.15ZM380.77-395.38q77.31,0 130.96-53.65T565.39-580T511.73-710.96T380.77-764.62T249.81-710.96T196.15-580t53.65,130.96t130.96,53.65Zm-68.46-81.54l25.38-83.38l-69.23-55.54h84.92L380.77-700l27.38,84.15h84.92l-69.23,55.54l25.38,83.38l-68.46-52.77l-68.46,52.77Z" />
    </svg>
  );
  SavedSearchIcon.displayName = "SavedSearchIcon";
  ScheduleIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M618.92-298.92l42.15-42.15L510-492.16V-680H450v212.15L618.92-298.92ZM480.07-100q-78.84,0-148.2-29.92T211.18-211.13T129.93-331.76T100-479.93t29.92-148.2t81.21-120.68t120.63-81.25T479.93-860t148.2,29.92t120.68,81.21t81.25,120.63T860-480.07t-29.92,148.2T748.87-211.18T628.24-129.93T480.07-100ZM480-480Zm0,320q133,0 226.5-93.5T800-480T706.5-706.5T480-800T253.5-706.5T160-480t93.5,226.5T480-160Z" />
    </svg>
  );
  ScheduleIcon.displayName = "ScheduleIcon";
  ScheduleRoundedIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M510-492.15V-650q0-12.75-8.63-21.37T479.99-680t-21.37,8.62T450-650v167.08q0,7.06 2.62,13.69T460.85-457l137,137q8.31,8.31 20.88,8.5T640-320t8.69-21.08T640-362.15l-130-130ZM480.07-100q-78.84,0-148.2-29.92T211.18-211.13T129.93-331.76T100-479.93t29.92-148.2t81.21-120.68t120.63-81.25T479.93-860t148.2,29.92t120.68,81.21t81.25,120.63T860-480.07t-29.92,148.2T748.87-211.18T628.24-129.93T480.07-100ZM480-480Zm0,320q133,0 226.5-93.5T800-480T706.5-706.5T480-800T253.5-706.5T160-480t93.5,226.5T480-160Z" />
    </svg>
  );
  ScheduleRoundedIcon.displayName = "ScheduleRoundedIcon";
  ScienceIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M200-140q-38.27,0-54.4-34.15t7.79-63.54L380-513.08V-760H332.31q-12.75,0-21.37-8.63t-8.62-21.38t8.62-21.37T332.31-820H627.69q12.75,0 21.37,8.63t8.62,21.38t-8.62,21.37T627.69-760H580v246.92L806.61-237.69q23.92,29.38 7.79,63.54T760-140H200Zm0-60H760L520-492V-760H440v268L200-200ZM480-480Z" />
    </svg>
  );
  ScienceIcon.displayName = "ScienceIcon";
  SearchIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M781.69-136.92L530.46-388.16q-30,24.77-69,38.77t-80.69,14q-102.46,0-173.54-71.08T136.16-580t71.08-173.54t173.54-71.08t173.54,71.08T625.38-580q0,42.85-14.38,81.85t-38.38,67.85L823.84-179.08l-42.15,42.15ZM380.77-395.38q77.31,0 130.96-53.65T565.39-580T511.73-710.96T380.77-764.62T249.81-710.96T196.15-580t53.65,130.96t130.96,53.65Z" />
    </svg>
  );
  SearchIcon.displayName = "SearchIcon";
  SearchRoundedIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M380.77-335.39q-102.46,0-173.54-71.08T136.16-580t71.08-173.54t173.54-71.08t173.54,71.08T625.38-580q0,42.85-14.38,81.85t-38.38,67.85L802.77-200.15q8.31,8.31 8.5,20.88T802.77-158t-21.08,8.69T760.62-158L530.46-388.16q-30,24.77-69,38.77t-80.69,14Zm0-60q77.31,0 130.96-53.65T565.39-580T511.73-710.96T380.77-764.62T249.81-710.96T196.15-580t53.65,130.96t130.96,53.65Z" />
    </svg>
  );
  SearchRoundedIcon.displayName = "SearchRoundedIcon";
  SelectWindowIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M172.31-103.85q-30.31,0-51.31-21t-21-51.31V-511.54q0-30.31 21-51.31t51.31-21H260v-200q0-30.31 21-51.31t51.31-21H787.69q30.31,0 51.31,21t21,51.31v335.38q0,30.31-21,51.31t-51.31,21H700v200q0,30.31-21,51.31t-51.31,21H172.31Zm0-60H627.69q4.62,0 8.46-3.85t3.85-8.46V-443.85H160v267.69q0,4.62 3.85,8.46t8.46,3.85ZM700-436.15h87.69q4.62,0 8.46-3.85t3.85-8.46V-716.15H320v132.31H627.69q30.31,0 51.31,21t21,51.31v75.38Z" />
    </svg>
  );
  SelectWindowIcon.displayName = "SelectWindowIcon";
  SendIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M140-190V-770L828.46-480L140-190Zm60-90L674-480L200-680v147.69L416.92-480L200-427.69V-280Zm0,0V-480V-680v147.69v104.61V-280Z" />
    </svg>
  );
  SendIcon.displayName = "SendIcon";
  SettingsIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M387.69-100L372.46-221.85q-16.08-5.38-32.96-15.08t-30.19-20.77L196.46-210L104.16-370l97.61-73.77q-1.38-8.92-1.96-17.92t-0.58-17.92q0-8.54 0.58-17.35t1.96-19.27L104.16-590l92.31-159.23l112.46,47.31q14.46-11.46 30.89-20.96t32.27-15.27L387.69-860H572.31l15.23,122.23q18,6.54 32.58,15.27t29.42,20.58l114-47.31L855.84-590l-99.15,74.92q2.15,9.69 2.35,18.12T759.23-480q0,8.15-0.38,16.58t-2.77,19.27L854.46-370L762.15-210L649.54-258.08q-14.85,11.85-30.31,20.96t-31.69,14.88L572.31-100H387.69ZM440-160h78.62L533-267.15q30.62-8 55.96-22.73t48.88-37.88L737.23-286l39.38-68l-86.77-65.38q5-15.54 6.81-30.46T698.46-480q0-15.62-1.81-30.15t-6.81-29.69L777.38-606L738-674L637.46-631.62q-20.08-21.46-48.12-37.92t-56.73-23.31L520-800H440.62L427.38-693.23q-30.62,7.23-56.54,22.15t-49.46,38.46L222-674l-39.38,68L269-541.62q-5,14.23-7,29.62t-2,32.38Q260-464 262-449t6.62,29.62l-86,65.38L222-286l99-42q22.77,23.38 48.69,38.31T427-266.77L440-160Zm40.46-200q49.92,0 84.96-35.04T600.46-480t-35.04-84.96T480.46-600q-50.54,0-85.27,35.04T360.46-480t34.73,84.96T480.46-360ZM480-480Z" />
    </svg>
  );
  SettingsIcon.displayName = "SettingsIcon";
  SettingsRoundedIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M435.69-100q-20.46,0-35.35-13.58T382.23-147l-9.77-74.85q-16.08-5.38-32.96-15.08t-30.19-20.77L240-228.23q-18.85,8.31-37.88,1.62t-29.58-24.31l-45.08-78.15q-10.54-17.61-6.08-37.27t20.46-32.42l59.92-45q-1.38-8.92-1.96-17.92t-0.58-17.92q0-8.54 0.58-17.35t1.96-19.27l-59.92-45q-16-12.77-20.27-32.61t6.27-37.46l44.69-77q10.54-17.23 29.58-24.11T240-731l68.92,29.08q14.46-11.46 30.89-20.96t32.27-15.27L382.23-813q3.23-19.85 18.11-33.42T435.69-860h88.61q20.46,0 35.35,13.58T577.77-813l9.77,75.23q18,6.54 32.58,15.27t29.42,20.58L720.39-731q18.85-8.31 37.88-1.42t29.58,24.11l44.69,77.38q10.54,17.61 6.08,37.27t-20.46,32.42l-61.46,46.15q2.15,9.69 2.35,18.12T759.23-480q0,8.15-0.38,16.58t-2.77,19.27l60.31,45.39q16,12.77 20.65,32.42t-5.88,37.27l-45.31,77.77Q775.31-233.69 756.08-227T718-228.62l-68.46-29.46q-14.85,11.85-30.31,20.96t-31.69,14.88L577.77-147q-3.23,19.85-18.11,33.42T524.31-100H435.69ZM440-160h78.62L533-267.15q30.62-8 55.96-22.73t48.88-37.88L737.23-286l39.38-68l-86.77-65.38q5-15.54 6.81-30.46T698.46-480q0-15.62-1.81-30.15t-6.81-29.69L777.38-606L738-674L637.46-631.62q-20.08-21.46-48.12-37.92t-56.73-23.31L520-800H440.62L427.38-693.23q-30.62,7.23-56.54,22.15t-49.46,38.46L222-674l-39.38,68L269-541.62q-5,14.23-7,29.62t-2,32.38Q260-464 262-449t6.62,29.62l-86,65.38L222-286l99-42q22.77,23.38 48.69,38.31T427-266.77L440-160Zm40.46-200q49.92,0 84.96-35.04T600.46-480t-35.04-84.96T480.46-600q-50.54,0-85.27,35.04T360.46-480t34.73,84.96T480.46-360ZM480-480Z" />
    </svg>
  );
  SettingsRoundedIcon.displayName = "SettingsRoundedIcon";
  ShareIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M672.22-100q-44.91,0-76.26-31.41t-31.35-76.28q0-6 4.15-29.15L284.31-404.31q-14.46,15-34.36,23.5t-42.64,8.5q-44.71,0-76.01-31.54T100-480t31.3-76.15t76.01-31.54q22.74,0 42.64,8.5t34.36,23.5L568.77-722.77q-2.38-7.38-3.27-14.46t-0.88-15.08q0-44.87 31.44-76.28T672.4-860t76.26,31.44T780-752.22t-31.41,76.26t-76.28,31.35q-22.85,0-42.5-8.69T595.69-677L311.23-509.54q2.38,7.38 3.27,14.46T315.38-480t-0.88,15.08t-3.27,14.46L595.69-283q14.46-15 34.12-23.69t42.5-8.69q44.87,0 76.28,31.44T780-207.6t-31.44,76.26T672.22-100Zm0.09-60q20.27,0 33.98-13.71T720-207.69t-13.71-33.98t-33.98-13.71t-33.98,13.71t-13.71,33.98t13.71,33.98T672.31-160Zm-465-272.31q20.43,0 34.26-13.81T255.39-480t-13.82-33.89t-34.26-13.81q-20.11,0-33.71,13.81T160-480t13.6,33.89t33.71,13.81ZM706.19-718.33Q720-732.04 720-752.31t-13.71-33.98T672.31-800t-33.98,13.71t-13.71,33.98t13.81,33.98t33.89,13.71t33.89-13.71ZM672.31-207.69ZM207.69-480ZM672.31-752.31Z" />
    </svg>
  );
  ShareIcon.displayName = "ShareIcon";
  ShieldIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M480-100.77Q350.23-136.16 265.12-253.54T180-516V-746.15L480-858.46L780-746.15V-516q0,145.08-85.11,262.46T480-100.77ZM480-164q104-33 172-132t68-220V-705L480-794.62L240-705v189q0,121 68,220T480-164Zm0-315.62Z" />
    </svg>
  );
  ShieldIcon.displayName = "ShieldIcon";
  ShieldLockIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M480-100.77Q350.23-136.16 265.12-253.54T180-516V-746.15L480-858.46L780-746.15V-516q0,145.08-85.11,262.46T480-100.77ZM480-164q104-33 172-132t68-220V-705L480-794.62L240-705v189q0,121 68,220T480-164Zm0-315.62ZM400.77-326.92H559.23q15.37,0 25.76-10.39t10.39-25.76V-481.54q0-15.37-10.39-25.76t-25.76-10.39h-3.46v-40q0-31.46-21.96-53.42t-53.42-21.96t-53.42,21.96T405-557.69v40h-4.23q-15.37,0-25.76,10.39t-10.39,25.76v118.46q0,15.37 10.39,25.76t25.76,10.39Zm39.62-190.77v-40q0-17 11.5-28.5t28.5-11.5t28.5,11.5t11.5,28.5v40h-80Z" />
    </svg>
  );
  ShieldLockIcon.displayName = "ShieldLockIcon";
  SmartToyIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M180-380q-41.92,0-70.96-29.04T80-480t29.04-70.96T180-580v-87.69q0-29.83 21.24-51.07T252.31-740H380q0-41.92 29.04-70.96T480-840t70.96,29.04T580-740H707.69q29.83,0 51.07,21.24T780-667.69V-580q41.92,0 70.96,29.04T880-480t-29.04,70.96T780-380v167.69q0,29.83-21.24,51.07T707.69-140H252.31q-29.83,0-51.07-21.24T180-212.31V-380Zm215.38-84.57Q410-479.14 410-499.95t-14.57-35.43T360.05-550t-35.43,14.57T310-500.05t14.57,35.43T359.95-450t35.43-14.57Zm240,0Q650-479.14 650-499.95t-14.57-35.43T600.05-550t-35.43,14.57T550-500.05t14.57,35.43T599.95-450t35.43-14.57ZM330-290H630v-60H330v60Zm-77.69,90H707.69q5.39,0 8.85-3.46t3.46-8.85V-667.69q0-5.39-3.46-8.85T707.69-680H252.31q-5.39,0-8.85,3.46T240-667.69v455.38q0,5.39 3.46,8.85t8.85,3.46ZM480-440Z" />
    </svg>
  );
  SmartToyIcon.displayName = "SmartToyIcon";
  SmartphoneIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M292.31-60q-29.92,0-51.11-21.19T220-132.31V-827.69Q220-858 241-879t51.31-21H669.23q29.92,0 51.11,21.19t21.19,51.11v126.31Q758-697.08 769-684.19t11,29.96v75.38q0,17.08-11,29.96t-27.46,17.19v399.38q0,29.92-21.19,51.11T669.23-60H292.31Zm0-60H669.23q5.39,0 8.85-3.46t3.46-8.85V-827.69q0-5.39-3.46-8.85T669.23-840H292.31q-5.39,0-8.85,3.46T280-827.69v695.38q0,5.39 3.46,8.85t8.85,3.46ZM280-120q0,0 0-3.46t0-8.85V-827.69q0-5.39 0-8.85t0-3.46t0,3.46t0,8.85v695.38q0,5.39 0,8.85t0,3.46ZM506-724q10.15-10.15 10.15-25.23T506-774.46t-25.23-10.15t-25.23,10.15t-10.15,25.23T455.54-724t25.23,10.15T506-724Z" />
    </svg>
  );
  SmartphoneIcon.displayName = "SmartphoneIcon";
  SpaceBarIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M180-380V-600h60v160H720V-600h60v220H180Z" />
    </svg>
  );
  SpaceBarIcon.displayName = "SpaceBarIcon";
  SparkIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M480-100q-5.62,0-10.23-3.81t-6.62-9.81q-16.62-63.54-48.88-119.65T335.69-335.69T233.27-414.27T113.23-463.15q-5.62-2-9.42-6.62T100-480t3.81-10.23t9.42-6.62q63.92-16.62 120.04-48.88t102.42-78.58t78.58-102.42t48.88-120.04q2-5.62 6.42-9.42T480-860t10.12,3.81t6.12,9.42q17.23,63.92 49.5,120.04t78.58,102.42t102.42,78.58t120.04,48.88q5.62,2 9.42,6.62T860-480t-3.81,10.23t-9.42,6.62q-63.92,16.62-120.04,48.88T624.31-335.69T545.73-233.27T496.85-113.62q-2,6-6.62,9.81T480-100Z" />
    </svg>
  );
  SparkIcon.displayName = "SparkIcon";
  SpeedIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M479.04-325.92q33.58-1.08 49.27-24.23L689.64-583.84q8.59-12.93-1.95-23.47t-23.49-1.97L430.15-448.31q-23.54,15.69-25.42,48.27t19.42,53.88t54.88,20.23ZM480-780q39.46,0 75.42,7.15t70.12,22.08q12.15,4.85 24.19,17.31t6.15,23.61t-25.42,14.81t-32.31-1.19q-28.08-12.08-57.23-17.92T480-720q-133,0-226.5,93.5T160-400q0,42 11.5,83T204-240H756q23-38 33.5-79T800-404q0-28.31-5.65-58.12t-17.73-57.27q-4.85-12.77-2-24.92t13.46-20.13q9.85-7.25 21.51-4.02t16.5,14.15q17.31,37.69 25.31,74.19T860-405.23q0.62,54.31-12.23,102.65T809.08-208q-7.92,13-22.31,20.5T756-180H204q-16,0-30.19-7.69t-22.88-21.85Q128-249.54 114-296.77T100-400q0-78.38 29.74-147.37t81.19-120.85t120.99-81.82T480-780Zm4.31,295.69Z" />
    </svg>
  );
  SpeedIcon.displayName = "SpeedIcon";
  Speed2Icon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M532.15-348q22.54-22.54 20.73-52.88t-26.73-49.27q-75.92-57.77-156.31-110.96T212.08-667.77q52.85,78 106.42,158.08T428-352q18.08,25.54 49.65,26.23T532.15-348ZM204.62-180q-16.55,0-30.47-7t-22.61-21q-26.08-45.51-39.12-95.3T99.39-405.23q0.62-50.23 15.04-97.85t40.42-91.38l37.61,55.23q-16.62,32-24.85,66.12T159.38-404q0,44 11.12,85.5T204.64-240H756q21-36 32.5-76.5T800-400q0-133-93.5-226.5T480-720q-37,0-72.31,8.62T340-686.77l-56-36.85Q328.16-751 377.65-765.5T480-780q78.94,0 147.89,29.96t120.57,81.58t81.58,120.57T860-400q0,51.07-13.04,99.3t-37.88,91.16q-8.34,14.77-22.75,22.15T756-180H204.62ZM482.08-396.08Z" />
    </svg>
  );
  Speed2Icon.displayName = "Speed2Icon";
  SplitscreenIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M212.31-527.31q-30.31,0-51.31-21t-21-51.31V-747.69Q140-778 161-799t51.31-21H747.69Q778-820 799-799t21,51.31v148.08q0,30.31-21,51.31t-51.31,21H212.31Zm0-60H747.69q5.39,0 8.85-3.46t3.46-8.85V-747.69q0-5.39-3.46-8.85T747.69-760H212.31q-5.39,0-8.85,3.46T200-747.69v148.08q0,5.39 3.46,8.85t8.85,3.46Zm0,447.31Q182-140 161-161t-21-51.31V-360q0-30.31 21-51.31t51.31-21H747.69q30.31,0 51.31,21T820-360v147.69Q820-182 799-161t-51.31,21H212.31Zm0-60H747.69q5.39,0 8.85-3.46t3.46-8.85V-360q0-5.39-3.46-8.85t-8.85-3.46H212.31q-5.39,0-8.85,3.46T200-360v147.69q0,5.39 3.46,8.85t8.85,3.46ZM200-587.31q0,0 0-3.46t0-8.85V-747.69q0-5.39 0-8.85t0-3.46t0,3.46t0,8.85v148.08q0,5.39 0,8.85t0,3.46ZM200-200q0,0 0-3.46t0-8.85V-360q0-5.39 0-8.85t0-3.46t0,3.46t0,8.85v147.69q0,5.39 0,8.85t0,3.46Z" />
    </svg>
  );
  SplitscreenIcon.displayName = "SplitscreenIcon";
  SplitscreenAddIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M200-200q0,0 0-3.46t0-8.85V-360q0-5.39 0-8.85t0-3.46v2.85q0-0.62 0-0.92t0-1.92q0,0 0,49.54T200-200Zm12.31,60Q182-140 161-161t-21-51.31V-360q0-30.31 21-51.31t51.31-21H747.69q26.85,0 46.31,17.35t22.54,42.65H212.31q-5.39,0-8.85,3.46T200-360v147.69q0,5.39 3.46,8.85t8.85,3.46H587.69q0,6.92 0,13.85t0,13.85q0,8.69 0,16.77t0,15.54H212.31Zm0-387.31q-30.31,0-51.31-21t-21-51.31V-747.69Q140-778 161-799t51.31-21H747.69Q778-820 799-799t21,51.31v148.08q0,30.31-21,51.31t-51.31,21H212.31Zm0-60H747.69q5.39,0 8.85-3.46t3.46-8.85V-747.69q0-5.39-3.46-8.85T747.69-760H212.31q-5.39,0-8.85,3.46T200-747.69v148.08q0,5.39 3.46,8.85t8.85,3.46Zm-12.31,0q0,0 0-3.46t0-8.85V-747.69q0-5.39 0-8.85t0-3.46t0,3.46t0,8.85v148.08q0,5.39 0,8.85t0,3.46ZM760-55.39V-140H675.38v-60H760v-84.62h60V-200h84.62v60H820v84.62H760Z" />
    </svg>
  );
  SplitscreenAddIcon.displayName = "SplitscreenAddIcon";
  SplitscreenVerticalAddIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M760-760h-0.62q-73.62,0-122.96,0t-49.35,0t0.92,0t2.15,0h-2.46q0,0 3.46,0t8.85,0H747.69q5.39,0 8.85,0t3.46,0ZM527.69-747.69q0-30.31 21-51.31T600-820H747.69Q778-820 799-799t21,51.31v375.38q-8.08,0-16.15,0t-16.15,0q-7.54,0-14.46,0t-13.23,0V-747.69q0-5.39-3.46-8.85T747.69-760H600q-5.39,0-8.85,3.46t-3.46,8.85v604.61q-25.69-3.08-42.85-22.73t-17.15-46.5V-747.69ZM212.31-140Q182-140 161-161t-21-51.31V-747.69Q140-778 161-799t51.31-21H360.38q30.31,0 51.31,21t21,51.31v535.38q0,30.31-21,51.31t-51.31,21H212.31ZM372.69-747.69q0-5.39-3.46-8.85T360.38-760H212.31q-5.39,0-8.85,3.46T200-747.69v535.38q0,5.39 3.46,8.85t8.85,3.46H360.38q5.39,0 8.85-3.46t3.46-8.85V-747.69Zm0-12.31q0,0-3.46,0t-8.85,0H212.31q-5.39,0-8.85,0T200-760t3.46,0t8.85,0H360.38q5.39,0 8.85,0t3.46,0ZM760-55.39V-140H675.38v-60H760v-84.62h60V-200h84.62v60H820v84.62H760Z" />
    </svg>
  );
  SplitscreenVerticalAddIcon.displayName = "SplitscreenVerticalAddIcon";
  SquareIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M140-140V-820H820v680H140Zm60-60H760V-760H200v560Zm0,0V-760v560Z" />
    </svg>
  );
  SquareIcon.displayName = "SquareIcon";
  StacksIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M480-412.31L60.39-636.15L480-860L900-636.15L480-412.31Zm0,156.15L83.39-467.38l62.84-34.46L480-324.46L814.15-501.85L877-467.38L480-256.16ZM480-100L83.39-311.23l62.84-34.46L480-168.31L814.15-345.69L877-311.23L480-100Zm0-380.61L774.92-636.15L480-791.69L185.46-636.15L480-480.61Zm0.38-155.54Z" />
    </svg>
  );
  StacksIcon.displayName = "StacksIcon";
  StopCircleIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M330-330H630V-630H330v300ZM480.07-100q-78.84,0-148.2-29.92T211.18-211.13T129.93-331.76T100-479.93t29.92-148.2t81.21-120.68t120.63-81.25T479.93-860t148.2,29.92t120.68,81.21t81.25,120.63T860-480.07t-29.92,148.2T748.87-211.18T628.24-129.93T480.07-100ZM480-160q134,0 227-93t93-227T707-707T480-800T253-707T160-480t93,227t227,93Zm0-320Z" />
    </svg>
  );
  StopCircleIcon.displayName = "StopCircleIcon";
  SubdirectoryArrowLeftIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M400-140L180-360L400.62-580.61l42.15,42.77L294.92-390H680V-780h60v450H294.92L442.77-182.77L400-140Z" />
    </svg>
  );
  SubdirectoryArrowLeftIcon.displayName = "SubdirectoryArrowLeftIcon";
  SubdirectoryArrowRightIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M560-140l-42.77-42.77L665.08-330H220V-780h60v390H665.08L517.23-537.85l42.15-42.77L780-360L560-140Z" />
    </svg>
  );
  SubdirectoryArrowRightIcon.displayName = "SubdirectoryArrowRightIcon";
  SwapVertIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M336.16-453.85V-745.08L222.77-631.69L180-673.85L366.15-860L552.31-673.85l-42.77,42.15L396.15-745.08v291.23h-60ZM593.46-100L407.31-286.15l42.77-42.15L563.46-214.92V-506.15h60v291.23L736.85-328.31l42.77,42.15L593.46-100Z" />
    </svg>
  );
  SwapVertIcon.displayName = "SwapVertIcon";
  SwordsIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M757.77-114.08L638.08-233.16l-88,88l-19.54-19.54q-20.69-20.69-20.69-51.23t20.69-51.23L696.85-433.46q20.69-20.69 51.23-20.69t51.23,20.69l19.54,19.54l-88,88L849.92-206.23q10.85,10.85 10.85,25.31t-10.85,25.31l-41.54,41.54q-10.85,10.85-25.31,10.85t-25.31-10.85ZM860-732.46L412.15-284.23l17.31,16.69q20.69,20.69 20.69,51.23t-20.69,51.23l-19.54,19.54l-88-88L202.23-114.46q-10.85,10.85-25.31,10.85t-25.31-10.85L110.08-156q-10.85-10.85-10.85-25.31t10.85-25.31L229.16-326.31l-88-88l19.54-19.54q20.69-20.69 51.23-20.69t51.23,20.69l17.08,17.69L728.46-864H860v131.54ZM334-583l23.62-23.38l23-24l-23,24L334-583Zm-42.15,42.77L100-732.46V-864H231.54L423-672.15l-42.38,41.77L207-804H160v47L334-583l-42.15,42.77ZM370-327L800-757v-47H753L323-374l47,47Zm0,0l-23.62-23.38L323-374l23.38,23.62L370-327Z" />
    </svg>
  );
  SwordsIcon.displayName = "SwordsIcon";
  TabIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M172.31-240H787.69q4.62,0 8.46-3.85t3.85-8.46V-560H520V-720H172.31q-4.62,0-8.46,3.85T160-707.69v455.38q0,4.62 3.85,8.46t8.46,3.85Zm0,60Q142-180 121-201t-21-51.31V-707.69Q100-738 121-759t51.31-21H787.69Q818-780 839-759t21,51.31v455.38Q860-222 839-201t-51.31,21H172.31ZM160-240q0,0 0-3.85t0-8.46V-707.69q0-4.62 0-8.46t0-3.85t0,3.85t0,8.46v455.38q0,4.62 0,8.46t0,3.85Z" />
    </svg>
  );
  TabIcon.displayName = "TabIcon";
  TableChartIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M747.69-140H212.31Q182-140 161-161t-21-51.31V-747.69Q140-778 161-799t51.31-21H747.69Q778-820 799-799t21,51.31v535.38Q820-182 799-161t-51.31,21ZM200-630H760V-747.69q0-4.62-3.85-8.46T747.69-760H212.31q-4.62,0-8.46,3.85T200-747.69V-630Zm107.69,60H200v357.69q0,4.62 3.85,8.46t8.46,3.85h95.38V-570Zm344.61,0v370h95.38q4.62,0 8.46-3.85t3.85-8.46V-570H652.31Zm-60,0H367.69v370H592.31V-570Z" />
    </svg>
  );
  TableChartIcon.displayName = "TableChartIcon";
  TaskAltIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M480.07-100q-78.84,0-148.2-29.92T211.18-211.13T129.93-331.76T100-479.93t29.92-148.2t81.22-120.68T331.8-830.07T480-860q63.2,0 119.6,19t103.47,53l-43.38,44.38q-38.77-26.69-83.99-41.54T480-800q-133,0-226.5,93.5T160-480t93.5,226.5T480-160t226.5-93.5T800-480q0-21.08-2.77-41.69t-8.31-40.08l48.46-48.84q11,30.85 16.81,63.46T860-480q0,78.85-29.92,148.2T748.87-211.15T628.24-129.93T480.07-100ZM423.23-309.85L267.08-466l42.15-42.15l114,114L817.85-789.38L860-747.23L423.23-309.85Z" />
    </svg>
  );
  TaskAltIcon.displayName = "TaskAltIcon";
  TenancyIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M78.85-162.31q-32.31-32.31-32.31-78.46t32.31-78.46t78.46-32.31q9.77,0 18.85,1.69T194-345L365.23-580.31q-17-19.85-26.5-45.08t-9.5-53.46q0-62.54 44.12-106.65T480-829.61T586.65-785.5t44.12,106.65q0,28.23-10,53.46t-27,45.08L765.62-344.61q8.77-3.15 18.04-5.04t19.04-1.88q46.15,0 78.46,32.31t32.31,78.46t-32.31,78.46T802.69-130t-78.46-32.31t-32.31-78.46q0-19.77 6.65-37.46t18.19-31.69L546.31-544.46q-8.46,5.08-17.39,8T510-531.54v184.31q35,9.31 57.88,38.77t22.88,67.31q0,46.15-32.31,78.46T480-130.39t-78.46-32.31t-32.31-78.46q0-37.85 22.88-67T450-347.23V-531.54q-10-2-18.92-4.92t-17.39-8L242.84-309.92q11.54,14 18.38,31.69t6.85,37.46q0,46.15-32.31,78.46T157.31-130T78.85-162.31Zm114.46-42.46q14.77-14.77 14.77-36t-14.77-36t-36-14.77t-36,14.77t-14.77,36t14.77,36t36,14.77t36-14.77ZM480-678.85Zm36,473.69q14.77-14.77 14.77-36t-14.77-36t-36-14.77t-36,14.77t-14.77,36t14.77,36t36,14.77t36-14.77Zm322.69,0.38q14.77-14.77 14.77-36t-14.77-36t-36-14.77t-36,14.77t-14.77,36t14.77,36t36,14.77t36-14.77Zm-681.39-36ZM480-241.15Zm322.69,0.38ZM544.19-614.65q26.58-26.58 26.58-64.19t-26.58-64.19T480-769.62t-64.19,26.58t-26.58,64.19t26.58,64.19T480-588.08t64.19-26.58Z" />
    </svg>
  );
  TenancyIcon.displayName = "TenancyIcon";
  TerminalIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M172.31-180Q142-180 121-201t-21-51.31V-707.69Q100-738 121-759t51.31-21H787.69Q818-780 839-759t21,51.31v455.38Q860-222 839-201t-51.31,21H172.31Zm0-60H787.69q4.62,0 8.46-3.85t3.85-8.46V-640H160v387.69q0,4.62 3.85,8.46t8.46,3.85ZM300-294.23L258.23-336l103-104l-104-104L300-585.77L445.77-440L300-294.23ZM490-290v-60H710v60H490Z" />
    </svg>
  );
  TerminalIcon.displayName = "TerminalIcon";
  Terminal2Icon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M490-180v-60H790v60H490ZM224.62-340l-42.15-41.77L360.08-560L182.46-738.23L224.62-780l220,220l-220,220Z" />
    </svg>
  );
  Terminal2Icon.displayName = "Terminal2Icon";
  ThumbDownIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M250.77-803.84H671.54v480L406.15-60L372.31-93.85q-6.23-6.23-10.35-16.5t-4.12-19.35v-10.15l42.46-184h-268q-28.54,0-50.42-21.88T60-396.15v-64.61q0-6.23 1.62-13.46t3.62-13.46L179.85-758.15q8.62-19.23 28.85-32.46t42.08-13.23Zm360.77,60H250.77q-4.23,0-8.65,2.31t-6.73,7.69L120-463.84v67.69q0,5.39 3.46,8.85t8.85,3.46H476.15L426-164.61L611.54-349.38V-743.84Zm0,394.46v-34.46q0,0 0-3.46t0-8.85v-67.69v-270q0-5.39 0-7.69t0-2.31v394.46Zm60,25.54v-60H800v-360H671.54v-60H860v480H671.54Z" />
    </svg>
  );
  ThumbDownIcon.displayName = "ThumbDownIcon";
  ThumbUpIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M709.23-140H288.46V-620L553.85-883.84L587.69-850q6.23,6.23 10.35,16.5t4.12,19.35V-804L559.69-620h268q28.54,0 50.42,21.88T900-547.69v64.61q0,6.23-1.62,13.46t-3.62,13.46L780.15-185.69q-8.62,19.23-28.85,32.46T709.23-140ZM348.46-200H709.23q4.23,0 8.65-2.31t6.73-7.69L840-480v-67.69q0-5.39-3.46-8.85T827.69-560H483.85L534-779.23L348.46-594.46V-200Zm0-394.46V-560q0,0 0,3.46t0,8.85V-480v270q0,5.39 0,7.69t0,2.31V-594.46Zm-60-25.54v60H160v360H288.46v60H100V-620H288.46Z" />
    </svg>
  );
  ThumbUpIcon.displayName = "ThumbUpIcon";
  TimerIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M367.69-850v-60H592.31v60H367.69ZM450-407.69h60V-632.31H450v224.61ZM348-126.77q-61.85-26.77-108.15-73.08T166.77-308T140-440t26.77-132t73.08-108.15T348-753.23T480-780q60.08,0 115.73,20.38t103.35,58.38l49.85-49.85l42.15,42.15l-49.85,49.85q38,47.69 58.38,103.35T820-440q0,70.15-26.77,132T720.15-199.85T612-126.77T480-100T348-126.77ZM678-242q82-82 82-198T678-638T480-720T282-638T200-440t82,198t198,82t198-82ZM480-440Z" />
    </svg>
  );
  TimerIcon.displayName = "TimerIcon";
  TitleIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M437.69-180V-695H220.39v-85H740v85H522.69v515h-85Z" />
    </svg>
  );
  TitleIcon.displayName = "TitleIcon";
  TocIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M140-302.31v-60H666.92v60H140ZM140-450v-60H666.92v60H140Zm0-147.69v-60H666.92v60H140ZM787.69-300q-13.73,0-23.02-9.18t-9.29-22.74q0-13.89 9.29-23.29t23.02-9.4t23.02,9.4T820-331.92q0,13.57-9.29,22.74T787.69-300Zm0-147.31q-13.73,0-23.02-9.19T755.38-480q0-13.57 9.29-22.74t23.02-9.18t23.02,9.18T820-480q0,14.31-9.29,23.5t-23.02,9.19Zm0-148.08q-13.73,0-23.02-9.18t-9.29-22.74q0-13.89 9.29-23.29t23.02-9.4t23.02,9.4T820-627.31q0,13.57-9.29,22.74t-23.02,9.18Z" />
    </svg>
  );
  TocIcon.displayName = "TocIcon";
  TuneIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M450-130V-350h60v80H830v60H510v80H450ZM130-210v-60H350v60H130ZM290-370v-80H130v-60H290v-80h60v220H290Zm160-80v-60H830v60H450ZM610-610V-830h60v80H830v60H670v80H610ZM130-690v-60H510v60H130Z" />
    </svg>
  );
  TuneIcon.displayName = "TuneIcon";
  TuneRoundedIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M458.62-138.63Q450-147.25 450-160V-320q0-12.75 8.63-21.37T480.01-350t21.37,8.62T510-320v50H800q12.75,0 21.37,8.63T830-239.99t-8.62,21.37T800-210H510v50q0,12.75-8.63,21.37T479.99-130t-21.37-8.62ZM160-210q-12.75,0-21.37-8.63T130-240.01t8.62-21.37T160-270H320q12.75,0 21.37,8.63T350-239.99t-8.62,21.37T320-210H160ZM298.62-378.63Q290-387.25 290-400v-50H160q-12.75,0-21.37-8.63T130-480.01t8.62-21.37T160-510H290v-50q0-12.75 8.63-21.37T320.01-590t21.37,8.62T350-560v160q0,12.75-8.63,21.37T319.99-370t-21.37-8.62ZM480-450q-12.75,0-21.37-8.63T450-480.01t8.62-21.37T480-510H800q12.75,0 21.37,8.63T830-479.99t-8.62,21.37T800-450H480ZM618.62-618.63Q610-627.25 610-640V-800q0-12.75 8.63-21.37T640.01-830t21.37,8.62T670-800v50H800q12.75,0 21.37,8.63T830-719.99t-8.62,21.37T800-690H670v50q0,12.75-8.63,21.37T639.99-610t-21.37-8.62ZM160-690q-12.75,0-21.37-8.63T130-720.01t8.62-21.37T160-750H480q12.75,0 21.37,8.63T510-719.99t-8.62,21.37T480-690H160Z" />
    </svg>
  );
  TuneRoundedIcon.displayName = "TuneRoundedIcon";
  UnarchiveIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M480-548.46L333.85-402.31L376-360.16l74-74v178h60v-178l74,74l42.15-42.15L480-548.46ZM200-643.85v431.54q0,5.39 3.46,8.85t8.85,3.46H747.69q5.39,0 8.85-3.46t3.46-8.85V-643.85H200ZM215.39-140q-29.92,0-52.65-22.73T140-215.39V-679.77q0-12.85 4.12-24.5t12.35-21.5l56.15-67.92q9.85-12.85 24.62-19.58T268.46-820h422.3q16.46,0 31.42,6.73T747-793.69L803.54-725q8.23,9.85 12.35,21.69T820-678.61v463.23q0,29.92-22.73,52.65T744.61-140H215.39Zm0.23-563.84H744l-43.62-51.92q-1.92-1.92-4.42-3.08T690.77-760H268.85q-2.69,0-5.19,1.15t-4.42,3.08l-43.62,51.92ZM480-421.92Z" />
    </svg>
  );
  UnarchiveIcon.displayName = "UnarchiveIcon";
  UndoIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M288.08-220v-60H575.15q62.62,0 107.77-41.35t45.15-102.12T682.92-525.39T575.15-566.54H294.31L405.61-455.23l-42.15,42.15L180-596.54L363.46-780l42.15,42.15L294.31-626.54H575.15q87.77,0 150.34,58.58t62.58,144.5T725.5-278.77T575.15-220H288.08Z" />
    </svg>
  );
  UndoIcon.displayName = "UndoIcon";
  UnfoldLessIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M356-173.85L313.85-216L480-382.15L646.15-216L604-173.85l-124-124l-124,124Zm124-404L313.85-744L356-786.15l124,124l124-124L646.15-744L480-577.85Z" />
    </svg>
  );
  UnfoldLessIcon.displayName = "UnfoldLessIcon";
  UnfoldMoreIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M480-134.62L313.08-301.54l43.38-43.38L480-221.38L603.54-344.92l43.38,43.38L480-134.62Zm-123.54-478L313.08-656L480-822.92L646.92-656l-43.38,43.38L480-736.16L356.46-612.62Z" />
    </svg>
  );
  UnfoldMoreIcon.displayName = "UnfoldMoreIcon";
  UpgradeIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M290-180v-60H670v60H290ZM450-327.69V-665.85L335.62-552.08l-41.77-41.77L480-780L666.15-593.85l-41.77,41.77L510-665.85v338.15H450Z" />
    </svg>
  );
  UpgradeIcon.displayName = "UpgradeIcon";
  UploadIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M252.31-180Q222-180 201-201t-21-51.31v-78.46q0-12.77 8.62-21.38T210-360.77t21.38,8.62T240-330.77v78.46q0,4.62 3.85,8.46t8.46,3.85H707.69q4.62,0 8.46-3.85t3.85-8.46v-78.46q0-12.77 8.62-21.38T750-360.77t21.38,8.62T780-330.77v78.46Q780-222 759-201t-51.31,21H252.31ZM450-664.46l-76.92,76.92q-8.92,8.92-21.19,8.81t-21.58-9.42q-8.69-9.31-9-21.08t9-21.08L454.69-754.69q5.62-5.62 11.85-7.92T480-764.92t13.46,2.31t11.85,7.92L629.69-630.31q8.92,8.92 8.81,20.88t-8.81,21.27q-9.31,9.31-21.38,9.62t-21.38-9L510-664.46v306q0,12.77-8.62,21.38T480-328.46t-21.38-8.62T450-358.46v-306Z" />
    </svg>
  );
  UploadIcon.displayName = "UploadIcon";
  VerifiedIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M352.46-85.39L281.08-205.69L145.54-235.39l13.23-139.54L66.93-480l91.85-105.08L145.54-724.61l135.54-29.69l71.38-120.31L480-820.46l127.54-54.15l71.38,120.31l135.54,29.69L801.23-585.08L893.07-480L801.23-374.92l13.23,139.54L678.92-205.69L607.54-85.39L480-139.54L352.46-85.39ZM378-162l102-43.23L583.23-162L640-258l110-25.23L740-396l74-84l-74-85.23L750-678L640-702l-58-96L480-754.77L376.77-798L320-702L210-678l10,112.77L146-480l74,84L210-282l110,24l58,96ZM480-480ZM438-351.85L650.15-564L608-607.38l-170,170l-86-84.77L309.85-480L438-351.85Z" />
    </svg>
  );
  VerifiedIcon.displayName = "VerifiedIcon";
  VideocamIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M181.92-180q-30.31,0-51.31-21t-21-51.31V-707.69q0-30.31 21-51.31t51.31-21H637.31q30.31,0 51.31,21t21,51.31v183.08L850.38-665.38v370.76L709.61-435.39v183.08q0,30.31-21,51.31t-51.31,21H181.92Zm0-60H637.31q5.39,0 8.85-3.46t3.46-8.85V-707.69q0-5.39-3.46-8.85T637.31-720H181.92q-5.39,0-8.85,3.46t-3.46,8.85v455.38q0,5.39 3.46,8.85t8.85,3.46Zm-12.31,0q0,0 0-3.46t0-8.85V-707.69q0-5.39 0-8.85t0-3.46t0,3.46t0,8.85v455.38q0,5.39 0,8.85t0,3.46Z" />
    </svg>
  );
  VideocamIcon.displayName = "VideocamIcon";
  ViewColumn2Icon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M600-140q-30.31,0-51.31-21t-21-51.31V-747.69q0-30.31 21-51.31T600-820H735.38q30.31,0 51.31,21t21,51.31v535.38q0,30.31-21,51.31t-51.31,21H600ZM587.69-747.69v535.38q0,4.62 3.85,8.46T600-200H735.38q4.62,0 8.46-3.85t3.85-8.46V-747.69q0-4.62-3.85-8.46T735.38-760H600q-4.62,0-8.46,3.85t-3.85,8.46ZM224.62-140q-30.31,0-51.31-21t-21-51.31V-747.69q0-30.31 21-51.31t51.31-21H360q30.31,0 51.31,21t21,51.31v535.38q0,30.31-21,51.31T360-140H224.62ZM212.31-747.69v535.38q0,4.62 3.85,8.46t8.46,3.85H360q4.62,0 8.46-3.85t3.85-8.46V-747.69q0-4.62-3.85-8.46T360-760H224.62q-4.62,0-8.46,3.85t-3.85,8.46ZM747.69-760q0,0-3.46,0t-8.85,0H600q-5.39,0-8.85,0t-3.46,0t3.46,0t8.85,0H735.38q5.39,0 8.85,0t3.46,0Zm-375.38,0q0,0-3.46,0T360-760H224.62q-5.39,0-8.85,0t-3.46,0t3.46,0t8.85,0H360q5.39,0 8.85,0t3.46,0Z" />
    </svg>
  );
  ViewColumn2Icon.displayName = "ViewColumn2Icon";
  ViewObjectTrackIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M308.08-180q-53.06,0-90.57-37.5T180-308.03t37.51-90.58t90.57-37.54H731.92q53.06,0 90.57,37.5T860-308.12t-37.51,90.58T731.92-180H308.08Zm0-60H731.92q28.37,0 48.22-19.88T800-308.15t-19.86-48.2t-48.22-19.81H308.08q-28.37,0-48.22,19.88T240-308.01t19.86,48.2T308.08-240Zm-80-283.85q-53.06,0-90.57-37.5T100-651.88t37.51-90.58T228.08-780H651.92q53.06,0 90.57,37.5T780-651.97t-37.51,90.58t-90.57,37.54H228.08Zm-0.38-60H651.92q28.37,0 48.22-19.88T720-651.99t-19.86-48.2T651.92-720H227.69q-28.21,0-47.95,19.88T160-651.85t19.74,48.2t47.95,19.81ZM520-308.08ZM440-651.92Z" />
    </svg>
  );
  ViewObjectTrackIcon.displayName = "ViewObjectTrackIcon";
  VisibilityIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M595.58-384.51q47.5-47.59 47.5-115.58T595.49-615.58t-115.58-47.5T364.42-615.49t-47.5,115.58t47.59,115.49t115.58,47.5t115.49-47.59ZM403.5-423.5Q372-455 372-500t31.5-76.5T480-608t76.5,31.5T588-500t-31.5,76.5T480-392t-76.5-31.5ZM228.62-296.12Q115.16-372.23 61.54-500q53.62-127.77 167.02-203.88T479.95-780t251.44,76.11T898.46-500Q844.84-372.23 731.44-296.12T480.05-220T228.62-296.12ZM480-500ZM687.5-339.5Q782-399 832-500Q782-601 687.5-660.5T480-720T272.5-660.5T128-500q50,101 144.5,160.5T480-280t207.5-59.5Z" />
    </svg>
  );
  VisibilityIcon.displayName = "VisibilityIcon";
  VisibilityOffIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M630.92-441.08L586-486q9-49.69-28.35-89.35T466-606l-44.92-44.92q13.54-6.08 27.77-9.12T480-663.08q68.08,0 115.58,47.5T643.08-500q0,16.92-3.04,31.54t-9.12,27.38ZM758.15-316.62L714-358q38-29 67.5-63.5T832-500Q782-601 688.5-660.5T480-720q-29,0-57,4t-55,12l-46.61-46.61q37.92-15.08 77.46-22.23T480-780q140.61,0 253.61,77.54T898.46-500q-22.23,53.61-57.42,100.08t-82.88,83.31ZM790.46-85.23L628.62-245.85q-30.77,11.38-68.19,18.62T480-220q-141,0-253.61-77.54T61.54-500q22.15-53 57.23-98.88T196-678.46l-110.77-112l42.15-42.15L832.61-127.39L790.46-85.23ZM238.16-636.31q-31.69,25.23-61.65,60.65T128-500q50,101 143.5,160.5T480-280q27.31,0 54.39-4.62t45.92-9.54L529.69-346q-10.23,4.15-23.69,6.62t-26,2.46q-68.08,0-115.58-47.5T316.92-500q0-12.15 2.46-25.42T326-549.69l-87.85-86.62ZM541-531ZM409.23-465.23Z" />
    </svg>
  );
  VisibilityOffIcon.displayName = "VisibilityOffIcon";
  VolumeDownIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M368.46-380H256.16q-15.46,0-25.81-10.35T220-416.16V-543.84q0-15.46 10.35-25.81T256.16-580H368.46L488.15-699.69q14.38-14.38 33.11-6.58T540-678v396q0,20.46-18.73,28.27t-33.11-6.58L368.46-380ZM720-480q0,37.38-15.54,70.85t-41.92,56.31q-8.46,5.62-17.81,1.08t-9.35-15V-595.23q0-10.46 9.35-15t17.81,1.08q26.38,23.46 41.92,57.61T720-480ZM480-606l-86,86H280v80H394l86,86V-606ZM380-480Z" />
    </svg>
  );
  VolumeDownIcon.displayName = "VolumeDownIcon";
  VolumeOffIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M658.31-195.08q-9.85,6.23-20.08,11.85T617.15-173q-11.15,5.08-23.19,0t-16.5-16.85Q573-201 578.77-212.04t16.92-16.11q5.15-2.38 9.81-4.77t9.42-5.54L471.54-381.85V-282q0,20.46-18.73,28.27t-33.11-6.58L300-380H187.69q-15.46,0-25.81-10.35t-10.35-25.81V-543.84q0-15.46 10.35-25.81T187.69-580h85.69L100.92-752.46q-8.31-8.31-8.5-20.88t8.5-21.27T122-803.31t21.08,8.69L800-137.69q8.31,8.31 8.5,20.88T800-95.54t-21.08,8.69t-21.08-8.69l-99.54-99.54ZM759.23-481q0-82.23-44.19-150.54T596.46-733.46q-11.54-5.46-17-16.31t-1.23-22q4.85-12.15 17.08-16.85t24.77,0.77q90.46,41.08 144.81,123.31T819.23-481q0,38.39-8.88,74.73t-25.65,69.04q-6.85,16.23-19.11,20t-22.81-0.08t-16.35-13.77t0.27-22.31q16.39-29.46 24.46-60.96T759.23-481ZM594.46-609.15q28,21.38 42.54,58T651.54-480q0,8.85-0.96,17.5t-3.5,17.12q-2.77,11.46-13.81,14.5t-19.88-5.81l-35.61-35.61q-5.62-5.62-8.23-12.15t-2.62-13.77v-96.62q0-10.46 9.54-15.19t18,0.88ZM397.69-652.38q-5.62-5.62-5.42-12.85t5.81-12.85l21.62-21.62q14.38-14.38 33.11-6.58T471.54-678v55.69q0,12.46-11.04,17.27t-19.88-4.42l-42.92-42.92ZM411.54-354v-87.85L333.39-520H211.54v80h114l86,86ZM372.46-480.92Z" />
    </svg>
  );
  VolumeOffIcon.displayName = "VolumeOffIcon";
  VolumeUpIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M753.85-481q0-82.5-44.21-150.58T591.08-733.46q-11.54-5.46-17-16.31t-1.34-22.12q4.95-12.03 17.18-16.72t24.77,0.77q90.46,41.08 144.81,123.6t54.35,183.23T759.5-297.77T614.69-174.16q-12.54,5.46-24.77,0.77t-17.18-16.72q-4.13-11.28 1.34-22.12t17-16.31q74.35-33.79 118.56-101.88T753.85-481ZM294.62-380H182.31q-15.37,0-25.76-10.39t-10.39-25.76V-543.84q0-15.37 10.39-25.76T182.31-580H294.62L414.31-699.69q14.38-14.38 33.11-6.49T466.15-678v396q0,20.29-18.73,28.18t-33.11-6.49L294.62-380Zm351.54-99.95q0,37.43-15.54,70.85t-41.88,56.19q-8.5,5.69-17.85,1.15t-9.35-15V-595.23q0-10.46 9.35-15t17.85,1.09q26.35,23.45 41.88,57.6t15.54,71.58ZM406.15-606l-86,86h-114v80h114l86,86V-606Zm-100,126Z" />
    </svg>
  );
  VolumeUpIcon.displayName = "VolumeUpIcon";
  WarningIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M74.62-140L480-840L885.38-140H74.62ZM178-200H782L480-720L178-200Zm324.92-57.08q9.38-9.38 9.38-22.92t-9.38-22.92T480-312.31t-22.92,9.38T447.69-280t9.38,22.92T480-247.69t22.92-9.38ZM450-352.31h60v-200H450v200ZM480-460Z" />
    </svg>
  );
  WarningIcon.displayName = "WarningIcon";
  WorkIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M172.31-140Q142-140 121-161t-21-51.31V-627.69Q100-658 121-679t51.31-21H340v-67.69Q340-798 361-819t51.31-21H547.69Q578-840 599-819t21,51.31V-700H787.69Q818-700 839-679t21,51.31v415.38Q860-182 839-161t-51.31,21H172.31Zm0-60H787.69q4.62,0 8.46-3.85t3.85-8.46V-627.69q0-4.62-3.85-8.46T787.69-640H172.31q-4.62,0-8.46,3.85T160-627.69v415.38q0,4.62 3.85,8.46t8.46,3.85ZM400-700H560v-67.69q0-4.62-3.85-8.46T547.69-780H412.31q-4.62,0-8.46,3.85T400-767.69V-700ZM160-200q0,0 0-3.85t0-8.46V-627.69q0-4.62 0-8.46t0-3.85t0,3.85t0,8.46v415.38q0,4.62 0,8.46t0,3.85Z" />
    </svg>
  );
  WorkIcon.displayName = "WorkIcon";
  ZoomInIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M781.69-136.92L530.46-388.16q-30,24.77-69,38.77t-80.69,14q-102.55,0-173.58-71.01T136.16-579.94t71.01-173.6t173.54-71.08t173.6,71.03T625.38-580q0,42.85-14.38,81.85t-38.38,67.85L823.84-179.08l-42.15,42.15ZM380.77-395.38q77.31,0 130.96-53.65T565.39-580T511.73-710.96T380.77-764.62T249.81-710.96T196.15-580t53.65,130.96t130.96,53.65Zm-30-76.92V-550H273.08v-60h77.69v-77.69h60V-610h77.69v60H410.77v77.69h-60Z" />
    </svg>
  );
  ZoomInIcon.displayName = "ZoomInIcon";
  ZoomOutIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M781.69-136.92L530.46-388.16q-30,24.77-69,38.77t-80.69,14q-102.46,0-173.54-71.08T136.16-580t71.08-173.54t173.54-71.08t173.54,71.08T625.38-580q0,42.85-14.38,81.85t-38.38,67.85L823.84-179.08l-42.15,42.15ZM380.77-395.38q77.31,0 130.96-53.65T565.39-580T511.73-710.96T380.77-764.62T249.81-710.96T196.15-580t53.65,130.96t130.96,53.65ZM285.39-550v-60H476.15v60H285.39Z" />
    </svg>
  );
  ZoomOutIcon.displayName = "ZoomOutIcon";
  ZoomOutMapIcon = ({ ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 16}
      height={props.height || 16}
      viewBox="0 -960 960 960"
      fill="none"
      {...props}
    >
      <path d="M140-140V-360h60v117.85l134-134L376.15-334l-134,134H360v60H140Zm460,0v-60H717.85l-134-134L626-376.15l134,134V-360h60v220H600ZM334-583.85l-134-134V-600H140V-820H360v60H242.15l134,134L334-583.85Zm292,0L583.85-626l134-134H600v-60H820v220H760V-717.85l-134,134Z" />
    </svg>
  );
  ZoomOutMapIcon.displayName = "ZoomOutMapIcon";
  SYMBOL_ICON_COMPONENTS = {
    AccessibilityNewIcon: AccessibilityNewIcon,
    AccountTreeIcon: AccountTreeIcon,
    AddIcon: AddIcon,
    AddBoxIcon: AddBoxIcon,
    AddCommentIcon: AddCommentIcon,
    AdsClickIcon: AdsClickIcon,
    AlternateEmailIcon: AlternateEmailIcon,
    ArchiveIcon: ArchiveIcon,
    ArrowBackIcon: ArrowBackIcon,
    ArrowDownwardIcon: ArrowDownwardIcon,
    ArrowForwardIcon: ArrowForwardIcon,
    ArrowSelectorToolIcon: ArrowSelectorToolIcon,
    ArrowUpwardIcon: ArrowUpwardIcon,
    ArticleIcon: ArticleIcon,
    ArticleSparkIcon: ArticleSparkIcon,
    AssignmentIcon: AssignmentIcon,
    AtrIcon: AtrIcon,
    AttachFileIcon: AttachFileIcon,
    AudioSparkIcon: AudioSparkIcon,
    AutoAwesomeIcon: AutoAwesomeIcon,
    BallotIcon: BallotIcon,
    BarChart4BarsIcon: BarChart4BarsIcon,
    BlockIcon: BlockIcon,
    BoltIcon: BoltIcon,
    BookIcon: BookIcon,
    BookmarkIcon: BookmarkIcon,
    BugReportIcon: BugReportIcon,
    BuildIcon: BuildIcon,
    CachedIcon: CachedIcon,
    CallSplitIcon: CallSplitIcon,
    CancelIcon: CancelIcon,
    ChatIcon: ChatIcon,
    ChatAddOnIcon: ChatAddOnIcon,
    ChatBubbleIcon: ChatBubbleIcon,
    ChatDashedIcon: ChatDashedIcon,
    ChatErrorIcon: ChatErrorIcon,
    CheckIcon: CheckIcon,
    CheckAlertIcon: CheckAlertIcon,
    CheckCircleIcon: CheckCircleIcon,
    CleaningServicesIcon: CleaningServicesIcon,
    ChecklistIcon: ChecklistIcon,
    ChevronLeftIcon: ChevronLeftIcon,
    ChevronRightIcon: ChevronRightIcon,
    ChromeProductIcon: ChromeProductIcon,
    CircleIcon: CircleIcon,
    CloseIcon: CloseIcon,
    CloseFullscreenIcon: CloseFullscreenIcon,
    CloudIcon: CloudIcon,
    CodeIcon: CodeIcon,
    CodeBlocksIcon: CodeBlocksIcon,
    CodeXmlIcon: CodeXmlIcon,
    CollapseAllIcon: CollapseAllIcon2,
    CommitIcon: CommitIcon,
    CompareArrowsIcon: CompareArrowsIcon,
    ComputerIcon: ComputerIcon,
    ContentCopyIcon: ContentCopyIcon,
    CreateNewFolderIcon: CreateNewFolderIcon,
    DashboardIcon: DashboardIcon,
    DashboardCustomizeIcon: DashboardCustomizeIcon,
    DarkModeIcon: DarkModeIcon,
    DataObjectIcon: DataObjectIcon,
    DeleteIcon: DeleteIcon,
    DeployedCodeIcon: DeployedCodeIcon,
    DeployedCodeUpdateIcon: DeployedCodeUpdateIcon,
    DescriptionIcon: DescriptionIcon,
    DifferenceIcon: DifferenceIcon,
    DockToBottomIcon: DockToBottomIcon,
    DockToLeftIcon: DockToLeftIcon,
    DockToRightIcon: DockToRightIcon,
    DocsIcon: DocsIcon,
    DominoMaskIcon: DominoMaskIcon,
    DoneAllIcon: DoneAllIcon,
    DownloadIcon: DownloadIcon,
    DraftIcon: DraftIcon,
    DragIndicatorIcon: DragIndicatorIcon,
    DriveIcon: DriveIcon,
    DriveFolderUploadIcon: DriveFolderUploadIcon,
    DrivePdfIcon: DrivePdfIcon,
    EditIcon: EditIcon,
    EditDocumentIcon: EditDocumentIcon,
    EditLineIcon: EditLineIcon,
    EditNoteIcon: EditNoteIcon,
    EmojiPeopleIcon: EmojiPeopleIcon,
    ErrorIcon: ErrorIcon,
    ExitToAppIcon: ExitToAppIcon,
    ExpandLessIcon: ExpandLessIcon,
    ExpandAllIcon: ExpandAllIcon2,
    ExtensionIcon: ExtensionIcon,
    FeedbackIcon: FeedbackIcon,
    FileCopyIcon: FileCopyIcon,
    FileDownloadIcon: FileDownloadIcon,
    FilterListIcon: FilterListIcon,
    FindInPageIcon: FindInPageIcon,
    FolderIcon: FolderIcon,
    FolderCodeIcon: FolderCodeIcon,
    FolderOffIcon: FolderOffIcon,
    FolderOpenIcon: FolderOpenIcon,
    ForkLeftIcon: ForkLeftIcon,
    ForkRightIcon: ForkRightIcon,
    Forward10Icon: Forward10Icon,
    Forward5Icon: Forward5Icon,
    FullscreenIcon: FullscreenIcon,
    FullscreenExitIcon: FullscreenExitIcon,
    GavelIcon: GavelIcon,
    FormatIndentIncreaseIcon: FormatIndentIncreaseIcon,
    FormatListBulletedIcon: FormatListBulletedIcon,
    ForumIcon: ForumIcon,
    GppMaybeIcon: GppMaybeIcon,
    Graph2Icon: Graph2Icon,
    Graph8Icon: Graph8Icon,
    HandymanIcon: HandymanIcon,
    HelpIcon: HelpIcon,
    HistoryIcon: HistoryIcon,
    HomeIcon: HomeIcon,
    HomeRepairServiceIcon: HomeRepairServiceIcon,
    HourglassIcon: HourglassIcon,
    HubIcon: HubIcon,
    ImageIcon: ImageIcon,
    ImportContactsIcon: ImportContactsIcon,
    InboxIcon: InboxIcon,
    InfoIcon: InfoIcon,
    Inventory2Icon: Inventory2Icon,
    IosShareIcon: IosShareIcon,
    IpyNotebookIcon: IpyNotebookIcon,
    KeepIcon: KeepIcon,
    KeepOffIcon: KeepOffIcon,
    KeyboardIcon: KeyboardIcon,
    KeyboardArrowDownIcon: KeyboardArrowDownIcon,
    KeyboardArrowUpIcon: KeyboardArrowUpIcon,
    KeyboardCommandKeyIcon: KeyboardCommandKeyIcon,
    KeyboardDoubleArrowLeftIcon: KeyboardDoubleArrowLeftIcon,
    KeyboardDoubleArrowRightIcon: KeyboardDoubleArrowRightIcon,
    KeyboardReturnIcon: KeyboardReturnIcon,
    LanguageIcon: LanguageIcon,
    LicenseIcon: LicenseIcon,
    LightbulbIcon: LightbulbIcon,
    Lightbulb2Icon: Lightbulb2Icon,
    LightModeIcon: LightModeIcon,
    MonitorIcon: MonitorIcon,
    LinkIcon: LinkIcon,
    Link2Icon: Link2Icon,
    LiveHelpIcon: LiveHelpIcon,
    LockIcon: LockIcon,
    LockOpenIcon: LockOpenIcon,
    ManageSearchIcon: ManageSearchIcon,
    MatchCaseIcon: MatchCaseIcon,
    MatchWordIcon: MatchWordIcon,
    MarkChatReadIcon: MarkChatReadIcon,
    MarkChatUnreadIcon: MarkChatUnreadIcon,
    MenuIcon: MenuIcon,
    MenuBookIcon: MenuBookIcon,
    MicIcon: MicIcon,
    MicOffIcon: MicOffIcon,
    MoreHorizIcon: MoreHorizIcon,
    MoreVertIcon: MoreVertIcon,
    MouseIcon: MouseIcon,
    MusicNoteIcon: MusicNoteIcon,
    NoEncryptionIcon: NoEncryptionIcon,
    NotesIcon: NotesIcon,
    NotificationsIcon: NotificationsIcon,
    OpenInFullIcon: OpenInFullIcon,
    OpenInNewIcon: OpenInNewIcon,
    OwlIcon: OwlIcon,
    PackageIcon: PackageIcon,
    PaletteIcon: PaletteIcon,
    PauseIcon: PauseIcon,
    PendingIcon: PendingIcon,
    PersonIcon: PersonIcon,
    PhotoCameraIcon: PhotoCameraIcon,
    PlayArrowIcon: PlayArrowIcon,
    PlaylistAddCheckIcon: PlaylistAddCheckIcon,
    PriorityHighIcon: PriorityHighIcon,
    ProgressActivityIcon: ProgressActivityIcon,
    QuizIcon: QuizIcon,
    RadarIcon: RadarIcon,
    ReceiptLongIcon: ReceiptLongIcon,
    RefreshIcon: RefreshIcon,
    RegularExpressionIcon: RegularExpressionIcon,
    RemoveIcon: RemoveIcon,
    ReplayIcon: ReplayIcon,
    Replay10Icon: Replay10Icon,
    Replay5Icon: Replay5Icon,
    ReplyIcon: ReplyIcon,
    RestartAltIcon: RestartAltIcon,
    Robot2Icon: Robot2Icon,
    RocketLaunchIcon: RocketLaunchIcon,
    RouteIcon: RouteIcon,
    SavedSearchIcon: SavedSearchIcon,
    ScheduleIcon: ScheduleIcon,
    ScienceIcon: ScienceIcon,
    SearchIcon: SearchIcon,
    SelectWindowIcon: SelectWindowIcon,
    SendIcon: SendIcon,
    SettingsIcon: SettingsIcon,
    ShareIcon: ShareIcon,
    ShieldIcon: ShieldIcon,
    ShieldLockIcon: ShieldLockIcon,
    SmartToyIcon: SmartToyIcon,
    SmartphoneIcon: SmartphoneIcon,
    SpaceBarIcon: SpaceBarIcon,
    SparkIcon: SparkIcon,
    SpeedIcon: SpeedIcon,
    Speed2Icon: Speed2Icon,
    SplitscreenIcon: SplitscreenIcon,
    SplitscreenAddIcon: SplitscreenAddIcon,
    SplitscreenVerticalAddIcon: SplitscreenVerticalAddIcon,
    SquareIcon: SquareIcon,
    StacksIcon: StacksIcon,
    StopCircleIcon: StopCircleIcon,
    SubdirectoryArrowLeftIcon: SubdirectoryArrowLeftIcon,
    SubdirectoryArrowRightIcon: SubdirectoryArrowRightIcon,
    SwapVertIcon: SwapVertIcon,
    SwordsIcon: SwordsIcon,
    TabIcon: TabIcon,
    TableChartIcon: TableChartIcon,
    TaskAltIcon: TaskAltIcon,
    TenancyIcon: TenancyIcon,
    TerminalIcon: TerminalIcon,
    Terminal2Icon: Terminal2Icon,
    ThumbDownIcon: ThumbDownIcon,
    ThumbUpIcon: ThumbUpIcon,
    TimerIcon: TimerIcon,
    TitleIcon: TitleIcon,
    TocIcon: TocIcon,
    TuneIcon: TuneIcon,
    UnarchiveIcon: UnarchiveIcon,
    UndoIcon: UndoIcon,
    UnfoldLessIcon: UnfoldLessIcon,
    UnfoldMoreIcon: UnfoldMoreIcon,
    UpgradeIcon: UpgradeIcon,
    UploadIcon: UploadIcon,
    VerifiedIcon: VerifiedIcon,
    VideocamIcon: VideocamIcon,
    ViewColumn2Icon: ViewColumn2Icon,
    ViewObjectTrackIcon: ViewObjectTrackIcon,
    VisibilityIcon: VisibilityIcon,
    VisibilityOffIcon: VisibilityOffIcon,
    VolumeDownIcon: VolumeDownIcon,
    VolumeOffIcon: VolumeOffIcon,
    VolumeUpIcon: VolumeUpIcon,
    WarningIcon: WarningIcon,
    WorkIcon: WorkIcon,
    ZoomInIcon: ZoomInIcon,
    ZoomOutIcon: ZoomOutIcon,
    ZoomOutMapIcon: ZoomOutMapIcon,
    DockToLeftFillIcon: DockToLeftFillIcon,
    DockToRightFillIcon: DockToRightFillIcon,
    PlayArrowFillIcon: PlayArrowFillIcon,
    ChevronRightRoundedIcon: ChevronRightRoundedIcon,
    ComputerRoundedIcon: ComputerRoundedIcon,
    CreateNewFolderRoundedIcon: CreateNewFolderRoundedIcon,
    DashboardCustomizeRoundedIcon: DashboardCustomizeRoundedIcon,
    DragIndicatorRoundedIcon: DragIndicatorRoundedIcon,
    ExtensionRoundedIcon: ExtensionRoundedIcon,
    FilterListRoundedIcon: FilterListRoundedIcon,
    FolderRoundedIcon: FolderRoundedIcon,
    FolderOpenRoundedIcon: FolderOpenRoundedIcon,
    HistoryRoundedIcon: HistoryRoundedIcon,
    HomeRepairServiceRoundedIcon: HomeRepairServiceRoundedIcon,
    KeepRoundedIcon: KeepRoundedIcon,
    KeyboardArrowDownRoundedIcon: KeyboardArrowDownRoundedIcon,
    MoreHorizRoundedIcon: MoreHorizRoundedIcon,
    ScheduleRoundedIcon: ScheduleRoundedIcon,
    SearchRoundedIcon: SearchRoundedIcon,
    SettingsRoundedIcon: SettingsRoundedIcon,
    TuneRoundedIcon: TuneRoundedIcon,
  };
  SYMBOL_ICON_NAMES =
    "accessibility_new account_tree add add_box add_comment ads_click alternate_email archive arrow_back arrow_downward arrow_forward arrow_selector_tool arrow_upward article article_spark assignment atr attach_file audio_spark auto_awesome ballot bar_chart_4_bars block bolt book bookmark bug_report build cached call_split cancel chat chat_add_on chat_bubble chat_dashed chat_error check check_alert check_circle cleaning_services checklist chevron_left chevron_right chrome_product circle close close_fullscreen cloud code code_blocks code_xml collapse_all commit compare_arrows computer content_copy create_new_folder dashboard dashboard_customize dark_mode data_object delete deployed_code deployed_code_update description difference dock_to_bottom dock_to_left dock_to_right docs domino_mask done_all download draft drag_indicator drive drive_folder_upload drive_pdf edit edit_document edit_line edit_note emoji_people error exit_to_app expand_less expand_all extension feedback file_copy file_download filter_list find_in_page folder folder_code folder_off folder_open fork_left fork_right forward_10 forward_5 fullscreen fullscreen_exit gavel format_indent_increase format_list_bulleted forum gpp_maybe graph_2 graph_8 handyman help history home home_repair_service hourglass hub image import_contacts inbox info inventory_2 ios_share ipy_notebook keep keep_off keyboard keyboard_arrow_down keyboard_arrow_up keyboard_command_key keyboard_double_arrow_left keyboard_double_arrow_right keyboard_return language license lightbulb lightbulb_2 light_mode monitor link link_2 live_help lock lock_open manage_search match_case match_word mark_chat_read mark_chat_unread menu menu_book mic mic_off more_horiz more_vert mouse music_note no_encryption notes notifications open_in_full open_in_new owl package palette pause pending person photo_camera play_arrow playlist_add_check priority_high progress_activity quiz radar receipt_long refresh regular_expression remove replay replay_10 replay_5 reply restart_alt robot_2 rocket_launch route saved_search schedule science search select_window send settings share shield shield_lock smart_toy smartphone space_bar spark speed speed_2 splitscreen splitscreen_add splitscreen_vertical_add square stacks stop_circle subdirectory_arrow_left subdirectory_arrow_right swap_vert swords tab table_chart task_alt tenancy terminal terminal_2 thumb_down thumb_up timer title toc tune unarchive undo unfold_less unfold_more upgrade upload verified videocam view_column_2 view_object_track visibility visibility_off volume_down volume_off volume_up warning work zoom_in zoom_out zoom_out_map dock_to_left_fill dock_to_right_fill play_arrow_fill chevron_right_rounded computer_rounded create_new_folder_rounded dashboard_customize_rounded drag_indicator_rounded extension_rounded filter_list_rounded folder_rounded folder_open_rounded history_rounded home_repair_service_rounded keep_rounded keyboard_arrow_down_rounded more_horiz_rounded schedule_rounded search_rounded settings_rounded tune_rounded".split(
      " "
    );
  RoundedIconsContext = React.createContext(false);
  SymbolIcon = ({
    name: name,
    className: className,
    size = 16,
    onClick: onClick,
    fill: fill,
    style: style,
    "aria-hidden": ariaHidden,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    ...restProps
  }) => {
    var iconComponent = React.useContext(RoundedIconsContext);
    ariaHidden = ariaHidden ?? (onClick || ariaLabel || ariaLabelledBy ? undefined : "true");
    var role =
        onClick || ariaHidden === true || ariaHidden === "true" || (!ariaLabel && !ariaLabelledBy)
          ? undefined
          : "img",
      pascalName = name
        .split("_")
        .map((item) => item.charAt(0).toUpperCase() + item.slice(1))
        .join("");
    return (iconComponent =
      (iconComponent ? SYMBOL_ICON_COMPONENTS[pascalName + "RoundedIcon"] : undefined) ??
      SYMBOL_ICON_COMPONENTS[pascalName + "Icon"]) ? (
      React.createElement(iconComponent, {
        "aria-hidden": ariaHidden,
        "aria-label": ariaLabel,
        "aria-labelledby": ariaLabelledBy,
        role: role,
        className: className,
        width: size,
        height: size,
        fill: fill || "currentColor",
        style: style,
        onClick: onClick,
        ...restProps,
      })
    ) : (
      <span
        className={joinClassNames("google-symbols", className)}
        aria-hidden={ariaHidden}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        role={role}
        style={{
          color: fill || undefined,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: size,
          userSelect: "none",
          ...style,
        }}
        onClick={onClick}
        {...restProps}
      >
        {name}
      </span>
    );
  };
  SYMBOL_ICON_NAME_SET = new Set(SYMBOL_ICON_NAMES);
  GOOGLE_DOCS_URL_REGEX = /^https?:\/\/docs\.google\.com\/document(?:\/|$|\?|#)/i;
  GOOGLE_SHEETS_URL_REGEX = /^https?:\/\/docs\.google\.com\/spreadsheets(?:\/|$|\?|#)/i;
  GOOGLE_SLIDES_URL_REGEX = /^https?:\/\/docs\.google\.com\/presentation(?:\/|$|\?|#)/i;
  GOOGLE_DRIVE_FOLDER_URL_REGEX =
    /^https?:\/\/drive\.google\.com\/(?:drive\/(?:u\/\d+\/)?(?:folders(?:\/|$|\?|#)|my-drive(?:\/|$|\?|#)|shared-drives(?:\/|$|\?|#)|shared-with-me(?:\/|$|\?|#))|folders(?:\/|$|\?|#))/i;
  GOOGLE_DRIVE_URL_RE = /^https?:\/\/(?:drive|docs|colab\.research)\.google\.com(?:\/|$|\?|#)/i;
  toCaseInsensitivePattern = (pattern) =>
    pattern.replace(/[a-z]/gi, (char) => `[${char.toLowerCase()}${char.toUpperCase()}]`);
  optionalHttpSchemePattern = `(?:${toCaseInsensitivePattern("http")}[Ss]?:\\/\\/)?`;
  CHAT_GOOGLE_COM_PATTERN = `${toCaseInsensitivePattern("chat")}\\.${toCaseInsensitivePattern("google")}\\.${toCaseInsensitivePattern("com")}`;
  MAIL_GOOGLE_COM_PATTERN = `${toCaseInsensitivePattern("mail")}\\.${toCaseInsensitivePattern("google")}\\.${toCaseInsensitivePattern("com")}`;
  googleChatChannelTypePattern = `(?:${toCaseInsensitivePattern("room")}|${toCaseInsensitivePattern("dm")}|${toCaseInsensitivePattern("space")})`;
  CHAT_GOOGLE_SPACE_URL_PATTERN = `${"(?<=^|[\\s([{<\"'])(?<!\\]\\()"}${optionalHttpSchemePattern}${CHAT_GOOGLE_COM_PATTERN}\\/${"(?:[Uu]\\/\\d+\\/)?"}(?:${googleChatChannelTypePattern}|${toCaseInsensitivePattern("preview")}\\/${toCaseInsensitivePattern("room")})\\/[A-Za-z0-9_-]+${"(?:\\/[A-Za-z0-9_-]+){0,2}\\/?(?:[?#][^\\s)\\]}>\"'`]*[^\\s)\\]}>\"'`.,;:!?])?(?![/\\w%#@-]|\\.\\w)"}`;
  CHAT_GOOGLE_APP_URL_PATTERN = `${"(?<=^|[\\s([{<\"'])(?<!\\]\\()"}${optionalHttpSchemePattern}${CHAT_GOOGLE_COM_PATTERN}\\/${"(?:[Uu]\\/\\d+\\/)?"}${toCaseInsensitivePattern("app")}\\/(?:${toCaseInsensitivePattern("chat")}|${toCaseInsensitivePattern("dm")})\\/[A-Za-z0-9_-]+(?:\\/${toCaseInsensitivePattern("topic")}\\/[A-Za-z0-9_-]+)?(?:\\/${toCaseInsensitivePattern("message")}\\/[A-Za-z0-9_-]+(?:\\.[A-Za-z0-9_-]+)?)?\\/?${"(?:[?#][^\\s)\\]}>\"'`]*[^\\s)\\]}>\"'`.,;:!?])?"}${"(?![/\\w%#@-]|\\.\\w)"}`;
  CHAT_GOOGLE_HASH_URL_PATTERN = `${"(?<=^|[\\s([{<\"'])(?<!\\]\\()"}${optionalHttpSchemePattern}${CHAT_GOOGLE_COM_PATTERN}\\/${"(?:[Uu]\\/\\d+\\/)?"}${"(?:\\?[^\\s#()\\[\\]{}<>\"'`]*)?"}#${toCaseInsensitivePattern("chat")}\\/${googleChatChannelTypePattern}\\/[A-Za-z0-9_-]+${"(?:\\/[A-Za-z0-9_-]+){0,2}\\/?"}${"(?:\\?[^\\s)\\]}>\"'`]*[^\\s)\\]}>\"'`.,;:!?])?"}${"(?![/\\w%#@-]|\\.\\w)"}`;
  MAIL_GOOGLE_CHAT_HASH_PATTERN = `${"(?<=^|[\\s([{<\"'])(?<!\\]\\()"}${optionalHttpSchemePattern}${MAIL_GOOGLE_COM_PATTERN}\\/(?:${toCaseInsensitivePattern("mail")}|${toCaseInsensitivePattern("chat")})(?:\\/[Uu]\\/\\d+)?(?:\\/${toCaseInsensitivePattern("chat")})?\\/?${"(?:\\?[^\\s#()\\[\\]{}<>\"'`]*)?"}#${toCaseInsensitivePattern("chat")}\\/${googleChatChannelTypePattern}\\/[A-Za-z0-9_-]+${"(?:\\/[A-Za-z0-9_-]+){0,2}\\/?"}${"(?:\\?[^\\s)\\]}>\"'`]*[^\\s)\\]}>\"'`.,;:!?])?"}${"(?![/\\w%#@-]|\\.\\w)"}`;
  MAIL_GOOGLE_CHAT_PATH_PATTERN = `${"(?<=^|[\\s([{<\"'])(?<!\\]\\()"}${optionalHttpSchemePattern}${MAIL_GOOGLE_COM_PATTERN}\\/(?:${toCaseInsensitivePattern("mail")}|${toCaseInsensitivePattern("chat")})\\/${"(?:[Uu]\\/\\d+\\/)?"}${toCaseInsensitivePattern("chat")}\\/${googleChatChannelTypePattern}\\/[A-Za-z0-9_-]+${"(?:\\/[A-Za-z0-9_-]+){0,2}\\/?(?:[?#][^\\s)\\]}>\"'`]*[^\\s)\\]}>\"'`.,;:!?])?(?![/\\w%#@-]|\\.\\w)"}`;
  HTTP_CHAT_SHORT_URL_PATTERN = `${"(?<=^|[\\s([{<\"'])(?<!\\]\\()"}${toCaseInsensitivePattern("http")}[Ss]?:\\/\\/${toCaseInsensitivePattern("chat")}\\/${googleChatChannelTypePattern}\\/[A-Za-z0-9_-]+${"(?:\\/[A-Za-z0-9_-]+){0,2}\\/?(?:[?#][^\\s)\\]}>\"'`]*[^\\s)\\]}>\"'`.,;:!?])?(?![/\\w%#@-]|\\.\\w)"}`;
  BARE_CHAT_PATH_PATTERN = `${toCaseInsensitivePattern("chat")}\\/${googleChatChannelTypePattern}\\/${"(?=[A-Za-z0-9_-]{4,})[a-z_-]*[A-Z0-9][A-Za-z0-9_-]*"}${"(?:\\/[A-Za-z0-9_-]+){0,2}\\/?(?:[?#][^\\s)\\]}>\"'`]*[^\\s)\\]}>\"'`.,;:!?])?(?![/\\w%#@-]|\\.\\w)"}`;
  match2 = new RegExp(
    `${CHAT_GOOGLE_SPACE_URL_PATTERN}|${CHAT_GOOGLE_APP_URL_PATTERN}|${CHAT_GOOGLE_HASH_URL_PATTERN}|${MAIL_GOOGLE_CHAT_HASH_PATTERN}|${MAIL_GOOGLE_CHAT_PATH_PATTERN}|${HTTP_CHAT_SHORT_URL_PATTERN}|${`${"(?<=^|[\\s([{<\"'])(?<!\\]\\()"}${BARE_CHAT_PATH_PATTERN}`}`
  );
  BARE_CHAT_PATH_REGEX =
    /^chat\/(room|dm|space)\/([A-Za-z0-9_-]{4,})(?:\/([A-Za-z0-9_-]+)(?:\/([A-Za-z0-9_-]+))?)?\/?(?:[?#].*)?$/i;
  CHAT_GOOGLE_SPACE_PATH_REGEX =
    /^\/(?:u\/\d+\/)?(room|dm|space|preview\/room)\/([A-Za-z0-9_-]+)(?:\/([A-Za-z0-9_-]+)(?:\/([A-Za-z0-9_-]+))?)?\/?$/i;
  CHAT_GOOGLE_APP_PATH_REGEX =
    /^\/(?:u\/\d+\/)?app\/(chat|dm)\/([A-Za-z0-9_-]+)(?:\/topic\/([A-Za-z0-9_-]+))?(?:\/message\/([A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?))?\/?$/i;
  MAIL_GOOGLE_CHAT_BASE_REGEX = /^\/(?:mail|chat)(?:\/u\/\d+)?(?:\/chat)?\/?$/i;
  MAIL_GOOGLE_CHAT_PATH_REGEX =
    /^\/(?:mail|chat)\/(?:u\/\d+\/)?chat\/(space|dm|room)\/([A-Za-z0-9_-]+)(?:\/([A-Za-z0-9_-]+)(?:\/([A-Za-z0-9_-]+))?)?\/?$/i;
  GOOGLE_CHAT_HASH_RE =
    /^#chat\/(space|dm|room)\/([A-Za-z0-9_-]+)(?:\/([A-Za-z0-9_-]+)(?:\/([A-Za-z0-9_-]+))?)?\/?(?:\?.*)?$/i;
  URL_SCHEME_RE = /^[a-z][a-z0-9+.-]*:\/\//i;
  SCHEMELESS_CHAT_URL_RE = /^(?:chat|mail)\.google\.com\//i;
  EXTERNAL_HTTPS_URL_RE = /^https:\/\/(?!chat(?:\/|$))/i;
  EXTERNAL_HTTP_URL_RE = /^http:\/\/(?!chat(?:\/|$))/i;
  linkedMapIteratorSymbol = ((toStringTag = Symbol.toStringTag), Symbol.iterator);
  stringHashCache = new (class {
    constructor() {
      this[toStringTag] = "LinkedMap";
      this.JSC$7435__map = new Map();
      this._tail = this._head = undefined;
      this._state = this._size = 0;
    }
    clear() {
      this.JSC$7435__map.clear();
      this._tail = this._head = undefined;
      this._size = 0;
      this._state++;
    }
    isEmpty() {
      return !this._head && !this._tail;
    }
    get size() {
      return this._size;
    }
    get first() {
      return this._head?.value;
    }
    get firstKey() {
      return this._head?.key;
    }
    get last() {
      return this._tail?.value;
    }
    has(key) {
      return this.JSC$7435__map.has(key);
    }
    get(key, touch = 0) {
      if ((key = this.JSC$7435__map.get(key))) {
        if (touch !== 0) this.touch(key, touch);
        return key.value;
      }
    }
    set(key, value, touch = 0) {
      var item = this.JSC$7435__map.get(key);
      if (item) {
        item.value = value;
        if (touch !== 0) this.touch(item, touch);
      } else {
        item = {
          key: key,
          value: value,
          next: undefined,
          previous: undefined,
        };
        switch (touch) {
          case 0:
            addItemLast(this, item);
            break;
          case 1:
            value = item;
            if (this._head || this._tail) {
              if (this._head) {
                value.next = this._head;
                this._head.previous = value;
              } else throw Error("Invalid list");
            } else this._tail = value;
            this._head = value;
            this._state++;
            break;
          case 2:
            addItemLast(this, item);
            break;
          default:
            addItemLast(this, item);
        }
        this.JSC$7435__map.set(key, item);
        this._size++;
      }
      return this;
    }
    delete(key) {
      return !!this.remove(key);
    }
    remove(key) {
      var item = this.JSC$7435__map.get(key);
      if (item) {
        this.JSC$7435__map.delete(key);
        this.removeItem(item);
        this._size--;
        return item.value;
      }
    }
    shift() {
      if (this._head || this._tail) {
        if (!this._head || !this._tail) throw Error("Invalid list");
        var _head = this._head;
        this.JSC$7435__map.delete(_head.key);
        this.removeItem(_head);
        this._size--;
        return _head.value;
      }
    }
    forEach(callback, thisArg) {
      for (var _state = this._state, item = this._head; item;) {
        if (thisArg) {
          callback.bind(thisArg)(item.value, item.key, this);
        } else {
          callback(item.value, item.key, this);
        }
        if (this._state !== _state) throw Error("LinkedMap got modified during iteration.");
        item = item.next;
      }
    }
    keys() {
      var linkedMap = this,
        _state = this._state,
        current = this._head,
        iterator = {
          [Symbol.iterator]() {
            return iterator;
          },
          next() {
            if (linkedMap._state !== _state)
              throw Error("LinkedMap got modified during iteration.");
            if (current) {
              let result = {
                value: current.key,
                done: false,
              };
              current = current.next;
              return result;
            }
            return {
              value: undefined,
              done: true,
            };
          },
        };
      return iterator;
    }
    values() {
      var linkedMap = this,
        _state = this._state,
        current = this._head,
        iterator = {
          [Symbol.iterator]() {
            return iterator;
          },
          next() {
            if (linkedMap._state !== _state)
              throw Error("LinkedMap got modified during iteration.");
            if (current) {
              let result = {
                value: current.value,
                done: false,
              };
              current = current.next;
              return result;
            }
            return {
              value: undefined,
              done: true,
            };
          },
        };
      return iterator;
    }
    entries() {
      var linkedMap = this,
        _state = this._state,
        current = this._head,
        iterator = {
          [Symbol.iterator]() {
            return iterator;
          },
          next() {
            if (linkedMap._state !== _state)
              throw Error("LinkedMap got modified during iteration.");
            if (current) {
              let result = {
                value: [current.key, current.value],
                done: false,
              };
              current = current.next;
              return result;
            }
            return {
              value: undefined,
              done: true,
            };
          },
        };
      return iterator;
    }
    [linkedMapIteratorSymbol]() {
      return this.entries();
    }
    removeItem(item) {
      if (item === this._head && item === this._tail) this._tail = this._head = undefined;
      else if (item === this._head) {
        if (!item.next) throw Error("Invalid list");
        item.next.previous = undefined;
        this._head = item.next;
      } else if (item === this._tail) {
        if (!item.previous) throw Error("Invalid list");
        item.previous.next = undefined;
        this._tail = item.previous;
      } else {
        let next = item.next,
          previous = item.previous;
        if (!next || !previous) throw Error("Invalid list");
        next.previous = previous;
        previous.next = next;
      }
      item.next = undefined;
      item.previous = undefined;
      this._state++;
    }
    touch(previous2, next) {
      if (!this._head || !this._tail) throw Error("Invalid list");
      if (next === 1 || next === 2)
        if (next === 1) {
          if (previous2 !== this._head) {
            next = previous2.next;
            var previous = previous2.previous;
            if (previous2 === this._tail) {
              previous.next = undefined;
              this._tail = previous;
            } else {
              next.previous = previous;
              previous.next = next;
            }
            previous2.previous = undefined;
            previous2.next = this._head;
            this._head = this._head.previous = previous2;
            this._state++;
          }
        } else if (next === 2 && previous2 !== this._tail) {
          next = previous2.next;
          previous = previous2.previous;
          if (previous2 === this._head) {
            next.previous = undefined;
            this._head = next;
          } else {
            next.previous = previous;
            previous.next = next;
          }
          previous2.next = undefined;
          previous2.previous = this._tail;
          this._tail = this._tail.next = previous2;
          this._state++;
        }
    }
    toJSON() {
      var entries = [];
      this.forEach((item, index) => {
        entries.push([index, item]);
      });
      return entries;
    }
  })();
  hashCacheTotalLength = 0;
  DEFAULT_GERRIT_SHORTLINKS = [
    {
      host: "android",
      shortlink: "aosp",
    },
    {
      host: "chromium",
      shortlink: "crrev/c",
    },
    {
      host: "fuchsia",
      shortlink: "fxr",
    },
    {
      host: "privacysandbox",
      shortlink: "pscl",
    },
    {
      host: "r8",
      shortlink: "r8cl",
    },
    {
      host: "swiftshader",
      shortlink: "swiftshader-cl",
    },
  ];
  DEFAULT_GERRIT_REDIRECTORS = [
    {
      domain: "crrev.com",
      pathPrefix: "c",
      host: "chromium",
    },
    {
      domain: "fxrev.dev",
      host: "fuchsia",
    },
    {
      domain: "pwrev.dev",
      host: "pigweed",
    },
    {
      domain: "r.android.com",
      host: "android",
    },
  ];
  DEFAULT_GERRIT_REVIEW_DOMAINS = ["googlesource.com"];
  GERRIT_CHANGE_PATH_RE =
    /^(?:\/c\/(?:[\w./%-]+\/)?\+\/|\/\+\/|\/c\/|\/)([1-9]\d{0,14})(?:\/([1-9]\d*))?(?:\/|$)/;
  defaultGerritUrlParser = (function (config) {
    var shortlinks = [...DEFAULT_GERRIT_SHORTLINKS, ...(config?.shortlinks ?? [])],
      redirectors = sortGerritRedirectors([
        ...(config?.redirectors ?? []),
        ...DEFAULT_GERRIT_REDIRECTORS,
      ]),
      reviewDomains = [...(config?.reviewDomains ?? []), ...DEFAULT_GERRIT_REVIEW_DOMAINS],
      map = new Map(shortlinks.map((item) => [item.shortlink.toLowerCase(), item])),
      map2 = new Map(shortlinks.map((item) => [item.host.toLowerCase(), item]));
    config = buildShortlinkPattern(shortlinks);
    var shortlinkPattern = buildShortlinkPattern(shortlinks.filter((item) => !item.wordLike));
    shortlinks = buildShortlinkPattern(shortlinks.filter((item) => item.wordLike));
    var redirectorPattern = redirectors
      .map((item) =>
        item.pathPrefix
          ? `${escapeRegExp(item.domain)}\\/${escapeRegExp(item.pathPrefix)}`
          : escapeRegExp(item.domain)
      )
      .join("|");
    reviewDomains = reviewDomains.map(escapeRegExp).join("|");
    var regExp = new RegExp(
        `^(${config})\\/(?:c\\/)?([1-9]\\d{0,14})(?:\\/([1-9]\\d*))?(?:[/?#].*)?$`,
        "i"
      ),
      regExp2 = new RegExp(
        `^([a-z0-9](?:[a-z0-9-]*[a-z0-9])?)-review\\.(?:${reviewDomains})$`,
        "i"
      );
    return {
      shortlinkRe: new RegExp(
        `(?:${shortlinks ? `(?:${shortlinkPattern}|r\\.android\\.com)\\/[1-9]\\d{1,14}|(?:${shortlinks})\\/[1-9]\\d{2,14}` : `(?:${shortlinkPattern}|r\\.android\\.com)\\/[1-9]\\d{1,14}`})(?:\\/[1-9]\\d*)?`
      ),
      changeUrlRe: new RegExp(
        `${`${"(?<=^|[\\s([{<\"'\\`])"}https?:\\/\\/[a-z0-9](?:[a-z0-9-]*[a-z0-9])?-review\\.(?:${reviewDomains})\\/(?:c\\/(?:[\\w./%-]+\\/)?\\+\\/|\\+\\/|c\\/)?${"[1-9]\\d{0,14}(?:[/?#](?:[^\\s)\\]}>\"'\\`]*[^\\s)\\]}>\"'\\`.,;:!?])?|(?![\\w-]))"}`}|${`${"(?<=^|[\\s([{<\"'\\`])"}(?:https?:\\/\\/)?(?:${redirectorPattern})\\/(?:c\\/(?:[\\w./%-]+\\/)?\\+\\/|\\+\\/|c\\/)?${"[1-9]\\d{0,14}(?:[/?#](?:[^\\s)\\]}>\"'\\`]*[^\\s)\\]}>\"'\\`.,;:!?])?|(?![\\w-]))"}`}|${`${"(?<=^|[\\s([{<\"'\\`])"}https?:\\/\\/(?:${config})\\/(?:c\\/)?${"[1-9]\\d{0,14}(?:[/?#](?:[^\\s)\\]}>\"'\\`]*[^\\s)\\]}>\"'\\`.,;:!?])?|(?![\\w-]))"}`}|${`${"(?<=^|[\\s([{<\"'\\`])"}(?:${shortlinks ? `(?:${shortlinkPattern})\\/[1-9]\\d{0,14}|(?:${shortlinks})\\/[1-9]\\d{2,14}` : `(?:${shortlinkPattern})\\/[1-9]\\d{0,14}`})(?:\\/[1-9]\\d*)?(?![\\w-])`}`,
        "i"
      ),
      formatGerritChangeLabel: function (host, changeNumber) {
        var shortlinkEntry = map2.get(host.toLowerCase());
        return shortlinkEntry
          ? `${shortlinkEntry.shortlink}/${changeNumber}`
          : `${host.toLowerCase()} | ${changeNumber}`;
      },
      parseGerritChangeUrl: function (patchset) {
        if (patchset) {
          patchset = patchset.trim();
          var hasProtocol = /^https?:\/\//i.test(patchset),
            patchset2 = patchset.replace(/^https?:\/\//i, "").match(regExp);
          if (patchset2) {
            var shortlinkEntry = patchset2[1].toLowerCase();
            shortlinkEntry = map.get(shortlinkEntry);
            let changeNumberStr = patchset2[2],
              changeNumber = Number(changeNumberStr);
            patchset2 = parsePositiveSafeInt(patchset2[3]);
            if (
              shortlinkEntry &&
              (!shortlinkEntry.wordLike || hasProtocol || changeNumberStr.length >= 3) &&
              Number.isSafeInteger(changeNumber) &&
              changeNumber > 0
            )
              return {
                host: shortlinkEntry.host,
                changeNumber: changeNumber,
                ...(patchset2 !== undefined
                  ? {
                      patchset: patchset2,
                    }
                  : {}),
              };
          }
          try {
            var changeNumber = new URL(patchset.includes("://") ? patchset : `https://${patchset}`);
          } catch {
            return;
          }
          patchset = changeNumber.hostname.toLowerCase();
          for (var patchset3 of redirectors) {
            if (patchset !== patchset3.domain) continue;
            hasProtocol = changeNumber.pathname;
            if (patchset3.pathPrefix !== undefined) {
              patchset2 = `/${patchset3.pathPrefix.toLowerCase()}/`;
              if (!hasProtocol.toLowerCase().startsWith(patchset2)) continue;
              hasProtocol = hasProtocol.slice(patchset2.length - 1);
            }
            patchset = hasProtocol.match(GERRIT_CHANGE_PATH_RE);
            if (!patchset) return;
            changeNumber = Number(patchset[1]);
            if (!Number.isSafeInteger(changeNumber) || changeNumber <= 0) return;
            patchset = parsePositiveSafeInt(patchset[2]);
            return {
              host: patchset3.host,
              changeNumber: changeNumber,
              ...(patchset !== undefined
                ? {
                    patchset: patchset,
                  }
                : {}),
            };
          }
          if ((patchset = patchset.match(regExp2)))
            if ((patchset3 = changeNumber.pathname.match(GERRIT_CHANGE_PATH_RE))) {
              changeNumber = patchset[1].toLowerCase();
              patchset = Number(patchset3[1]);
              if (Number.isSafeInteger(patchset) && !(patchset <= 0)) {
                patchset3 = parsePositiveSafeInt(patchset3[2]);
                return {
                  host: changeNumber,
                  changeNumber: patchset,
                  ...(patchset3 !== undefined
                    ? {
                        patchset: patchset3,
                      }
                    : {}),
                };
              }
            }
        }
      },
    };
  })();
  GITHUB_PR_HOSTS_PATTERN = ["github.com", "depot.code.corp.goog"].map(escapeRegExp).join("|");
  regExp = new RegExp(`^(?:${GITHUB_PR_HOSTS_PATTERN})$`, "i");
  GITHUB_PR_PATH_REGEX = RegExp(
    "^\\/((?!\\.{1,2}(?:\\/|$))[A-Za-z0-9_.-]+)\\/((?!\\.{1,2}(?:\\/|$))[A-Za-z0-9_.-]+)\\/pull\\/([1-9]\\d{0,8})(?:\\/|$)",
    "i"
  );
  match = new RegExp(
    `${"(?<=^|[\\s([{<\"'\\`])"}https?:\\/\\/(?:${GITHUB_PR_HOSTS_PATTERN})\\/(${"(?!\\.{1,2}(?:\\/|$))[A-Za-z0-9_.-]+"})\\/(${"(?!\\.{1,2}(?:\\/|$))[A-Za-z0-9_.-]+"})\\/pull\\/${"([1-9]\\d{0,8})(?:[/?#](?:[^\\s)\\]}>\"'\\`]*[^\\s)\\]}>\"'\\`.,;:!?])?|(?![\\w-]))"}`,
    "i"
  );
  GITHUB_PR_PREFIX_REGEX = /^\/[^/]+\/[^/]+\/pull\/\d+/i;
  GITHUB_PR_COMMIT_REGEX = /^\/commits\/([0-9a-f]{7,64})$/i;
  GITHUB_PR_TAB_LABELS = {
    "/files": "Files",
    "/checks": "Checks",
    "/commits": "Commits",
  };
  GITHUB_PR_HASH_PATTERNS = [
    [/^(?:discussion_r|issuecomment-|r)(\d+)$/, "Comment"],
    [/^pullrequestreview-(\d+)$/, "Review"],
    [/^event-\d+$/, "Event"],
  ];
  CONTEXT_SCOPE_ITEM_TYPES = new Set(
    codeiumCommonPb.ContextScopeItemSchema.fields
      .filter((field) => field.oneof?.localName === "scopeItem")
      .map((item) => item.localName)
  );
  SCOPE_ITEM_LINK_PATTERN = `\\[(${"(?:\\[(?:\\[[^\\[\\]]*\\]|[^\\[\\]])*\\]|[^\\[\\]])*"})\\]\\(((?:${[...CONTEXT_SCOPE_ITEM_TYPES].join("|")});[^)]+)\\)`;
  regExp2 = new RegExp(SCOPE_ITEM_LINK_PATTERN);
  URI_VALIDATED_SCOPE_CASES = new Set(
    "file directory fileLineRange codeContext cciWithSubrange recipe knowledge slack github jira googleDrive browserPage browserCodeBlock browserText mcpResource link dynamicContext".split(
      " "
    )
  );
  IMAGE_DATA_URL_REGEX = /^data:(image\/(?:png|jpe?g|webp|gif));base64,[a-z0-9+/=]+$/i;
  SUPPORTED_VIDEO_MIME_TYPES = ["video/webm", "video/mp4"];
  PDF_MIME_TYPES = ["application/pdf"];
  SUPPORTED_TEXT_MIME_TYPES =
    "text/plain text/csv text/markdown text/html text/css text/javascript text/x-typescript text/x-python text/xml application/json".split(
      " "
    );
  SUPPORTED_AUDIO_MIME_TYPES =
    "audio/wav audio/wave audio/x-wav audio/vnd.wave audio/mp3 audio/mpeg audio/m4a audio/mp4 audio/aac audio/ogg audio/flac audio/opus audio/l16 audio/webm audio/webm;codecs=opus".split(
      " "
    );
  audioMimeTypesByExtension = {
    wav: "audio/wav",
    mp3: "audio/mp3",
    m4a: "audio/m4a",
    aac: "audio/aac",
    ogg: "audio/ogg",
    flac: "audio/flac",
    opus: "audio/opus",
    weba: "audio/webm",
  };
  textMimeTypesByExtension = {
    txt: "text/plain",
    csv: "text/csv",
    json: "application/json",
    jsonc: "application/json",
    jsonl: "application/json",
    md: "text/markdown",
    markdown: "text/markdown",
    html: "text/html",
    htm: "text/html",
    css: "text/css",
    scss: "text/plain",
    less: "text/plain",
    js: "text/javascript",
    mjs: "text/javascript",
    cjs: "text/javascript",
    jsx: "text/javascript",
    ts: "text/x-typescript",
    tsx: "text/x-typescript",
    mts: "text/x-typescript",
    cts: "text/x-typescript",
    py: "text/x-python",
    xml: "text/xml",
    go: "text/plain",
    rs: "text/plain",
    java: "text/plain",
    kt: "text/plain",
    kts: "text/plain",
    cs: "text/plain",
    c: "text/plain",
    cc: "text/plain",
    cpp: "text/plain",
    cxx: "text/plain",
    h: "text/plain",
    hh: "text/plain",
    hpp: "text/plain",
    swift: "text/plain",
    rb: "text/plain",
    php: "text/plain",
    sh: "text/plain",
    bash: "text/plain",
    zsh: "text/plain",
    ps1: "text/plain",
    sql: "text/plain",
    yaml: "text/plain",
    yml: "text/plain",
    toml: "text/plain",
    proto: "text/plain",
    graphql: "text/plain",
    gql: "text/plain",
    vue: "text/plain",
    svelte: "text/plain",
    astro: "text/plain",
    lua: "text/plain",
    r: "text/plain",
    dart: "text/plain",
    scala: "text/plain",
    gradle: "text/plain",
  };
  LEGACY_OFFICE_MIME_TYPES = new Set([
    "application/msword",
    "application/vnd.ms-excel",
    "application/vnd.ms-powerpoint",
  ]);
  VIDEO_FILE_EXTENSION_RE = /\.(mp4|mov|avi|mkv|webm|flv|wmv|m4v)$/i;
  BINARY_FILE_EXTENSION_RE = /\.(exe|dmg|dll|so|dylib|bin|iso)$/i;
  OFFICE_MIME_TYPES =
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document application/vnd.openxmlformats-officedocument.spreadsheetml.sheet application/vnd.openxmlformats-officedocument.presentationml.presentation application/msword application/vnd.ms-excel application/vnd.ms-powerpoint".split(
      " "
    );
  officeMimeTypesByExtension = {
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    doc: "application/msword",
    xls: "application/vnd.ms-excel",
    ppt: "application/vnd.ms-powerpoint",
  };
  ZIP_MIME_TYPES = ["application/zip", "application/x-zip-compressed", "application/x-zip"];
  captureVideoElementFramePng = (setupVideo, cleanup) =>
    new Promise((resolve, reject) => {
      var element = document.createElement("video");
      element.preload = "metadata";
      element.playsInline = true;
      element.muted = true;
      element.onloadeddata = () => {
        element.currentTime = 0;
      };
      element.onseeked = () => {
        try {
          let element2 = document.createElement("canvas");
          element2.width = element.videoWidth;
          element2.height = element.videoHeight;
          let context = element2.getContext("2d");
          if (context) {
            context.drawImage(element, 0, 0, element2.width, element2.height);
            element2.toBlob((blob) => {
              if (blob) {
                blob
                  .arrayBuffer()
                  .then((result) => {
                    resolve(new Uint8Array(result));
                    cleanup?.(element);
                    element.remove();
                  })
                  .catch((error) => {
                    reject(error instanceof Error ? error : Error(String(error)));
                    cleanup?.(element);
                    element.remove();
                  });
              } else {
                reject(Error("Could not create blob from canvas"));
                cleanup?.(element);
                element.remove();
              }
            }, "image/png");
          } else {
            reject(Error("Could not get canvas context"));
            cleanup?.(element);
            element.remove();
          }
        } catch (error) {
          reject(error instanceof Error ? error : Error(String(error)));
          cleanup?.(element);
          element.remove();
        }
      };
      element.onerror = () => {
        reject(Error("Failed to load video"));
        cleanup?.(element);
        element.remove();
      };
      setupVideo(element);
    });
  extractVideoFirstFramePng = (videoData, type) =>
    captureVideoElementFramePng(
      (video) => {
        video.src = objectUrlFromSafeSource2(
          new Blob([videoData], {
            type: type,
          })
        );
      },
      (video) => {
        URL.revokeObjectURL(video.src);
      }
    );
  overlayPlayIconOnPng = (pngData) =>
    new Promise((resolve, reject) => {
      var image = new Image(),
        blob = new Blob([new Uint8Array(pngData)], {
          type: "image/png",
        }),
        src = objectUrlFromSafeSource2(blob);
      image.onload = () => {
        var element = document.createElement("canvas");
        element.width = image.width;
        element.height = image.height;
        var context = element.getContext("2d");
        if (context) {
          context.drawImage(image, 0, 0);
          var centerX = element.width / 2,
            centerY = element.height / 2,
            radius = Math.min(element.width, element.height) * 0.2;
          context.beginPath();
          context.arc(centerX, centerY, radius, 0, 2 * Math.PI);
          context.fillStyle = "rgba(0, 0, 0, 0.5)";
          context.fill();
          radius *= 0.5;
          context.beginPath();
          context.moveTo(centerX - radius / 2, centerY - radius);
          context.lineTo(centerX + radius, centerY);
          context.lineTo(centerX - radius / 2, centerY + radius);
          context.closePath();
          context.fillStyle = "white";
          context.fill();
          element.toBlob((outputBlob) => {
            if (outputBlob) {
              outputBlob
                .arrayBuffer()
                .then((result) => {
                  URL.revokeObjectURL(src);
                  resolve(new Uint8Array(result));
                })
                .catch((error) => {
                  URL.revokeObjectURL(src);
                  reject(error instanceof Error ? error : Error(String(error)));
                });
            } else {
              URL.revokeObjectURL(src);
              reject(Error("Could not create blob from canvas"));
            }
          }, "image/png");
        } else {
          URL.revokeObjectURL(src);
          reject(Error("Could not get canvas context"));
        }
      };
      image.onerror = () => {
        URL.revokeObjectURL(src);
        reject(Error("Failed to load image frame"));
      };
      image.src = src;
    });
  ensureMinVideoDuration = async (blob) =>
    new Promise((resolve, reject) => {
      var element = document.createElement("video");
      element.preload = "metadata";
      element.playsInline = true;
      element.muted = true;
      var cleanup = () => {
        URL.revokeObjectURL(element.src);
        element.remove();
      };
      element.onloadedmetadata = async () => {
        try {
          let duration = element.duration;
          if (duration >= 1) {
            cleanup();
            resolve({
              blob: blob,
              durationSeconds: duration,
            });
          } else {
            var frameIntervalMs = 1e3 / 30,
              canvas = document.createElement("canvas");
            canvas.width = element.videoWidth;
            canvas.height = element.videoHeight;
            var context = canvas.getContext("2d");
            if (!context) throw Error("Could not get canvas context");
            var stream = canvas.captureStream(30),
              recorderOptions = MediaRecorder.isTypeSupported("video/webm; codecs=vp9")
                ? {
                    mimeType: "video/webm; codecs=vp9",
                  }
                : {
                    mimeType: "video/webm",
                  },
              mediaRecorder = new MediaRecorder(stream, recorderOptions),
              chunks = [];
            mediaRecorder.ondataavailable = (event) => {
              if (event.data.size > 0) {
                chunks.push(event.data);
              }
            };
            mediaRecorder.onstop = () => {
              var blob = new Blob(chunks, {
                type: recorderOptions.mimeType,
              });
              cleanup();
              resolve({
                blob: blob,
                durationSeconds: 1,
              });
            };
            mediaRecorder.start();
            for (canvas = 0; canvas < 30; canvas++) {
              element.currentTime = (canvas / 30) * duration;
              await new Promise((resolve) => {
                element.onseeked = () => {
                  resolve();
                };
              });
              context.drawImage(element, 0, 0);
              await new Promise((resolve) => {
                setTimeout(resolve, frameIntervalMs);
              });
            }
            mediaRecorder.stop();
          }
        } catch (error) {
          undefined;
          cleanup();
          reject(error instanceof Error ? error : Error(String(error)));
        }
      };
      element.onerror = () => {
        cleanup();
        reject(Error("Failed to load video"));
      };
      element.src = objectUrlFromSafeSource2(blob);
    });
  hasSubSecondVideo = (mediaItems) =>
    mediaItems
      .filter((item) => item.mimeType.startsWith("video/"))
      .some((item) => item.durationSeconds > 0 && item.durationSeconds < 1);
  mediaFileMap = new WeakMap();
  LOOPBACK_HOSTNAMES = new Set(["127.0.0.1", "localhost", "0.0.0.0", "::1", "[::1]"]);
  AGY_FAVICON_URL_REGEX = /^agy-favicon:\/\/[0-9a-f]{32}\/$/;
  map7 = new Map();
  map6 = new Map();
  map8 = new Map();
  webpageMetadataListeners = new Set();
  map9 = new Map();
  webpageUrlToTabIdMap = new Map();
  ROMAN_NUMERAL_VALUES = [1e3, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
  ROMAN_NUMERAL_SYMBOLS = "m cm d cd c xc l xl x ix v iv i".split(" ");
  createTextScopeItem = (value) =>
    create(codeiumCommonPb.TextOrScopeItemSchema, {
      chunk: {
        case: "text",
        value: value,
      },
    });
  OUTLINE_LIST_ITEM_RE = /^( *)((?:-)|(?:[1-9]\d*|[a-z]+)\.)(?: (.*)|$)$/;
  brand = Symbol.for("preact-signals");
  _target = undefined;
  _nextBatchedEffect = undefined;
  batchDepth = 0;
  batchIteration = 0;
  globalVersion = 0;
  Signal = class {
    constructor(_value, options) {
      this.brand = brand;
      this._value = _value;
      this._version = 0;
      this._targets = this._node = undefined;
      this._watched = options?.watched;
      this._unwatched = options?.unwatched;
      this.name = options?.name;
    }
    _refresh() {
      return true;
    }
    _subscribe(_prevTarget) {
      var _targets = this._targets;
      if (_targets !== _prevTarget && _prevTarget._prevTarget === undefined) {
        _prevTarget._nextTarget = _targets;
        this._targets = _prevTarget;
        if (_targets !== undefined) {
          _targets._prevTarget = _prevTarget;
        } else {
          untracked(() => {
            this._watched?.call(this);
          });
        }
      }
    }
    _unsubscribe(node) {
      if (this._targets !== undefined) {
        let _prevTarget = node._prevTarget,
          _nextTarget = node._nextTarget;
        if (_prevTarget !== undefined) {
          _prevTarget._nextTarget = _nextTarget;
          node._prevTarget = undefined;
        }
        if (_nextTarget !== undefined) {
          _nextTarget._prevTarget = _prevTarget;
          node._nextTarget = undefined;
        }
        if (node === this._targets) {
          this._targets = _nextTarget;
          if (_nextTarget === undefined) {
            untracked(() => {
              this._unwatched?.call(this);
            });
          }
        }
      }
    }
    subscribe(callback) {
      return effect(
        () => {
          var value = this.value,
            prevTarget = _target;
          _target = undefined;
          try {
            callback(value);
          } finally {
            _target = prevTarget;
          }
        },
        {
          name: "sub",
        }
      );
    }
    valueOf() {
      return this.value;
    }
    toString() {
      return this.value + "";
    }
    toJSON() {
      return this.value;
    }
    peek() {
      var prevTarget = _target;
      _target = undefined;
      try {
        return this.value;
      } finally {
        _target = prevTarget;
      }
    }
    get value() {
      a: {
        if (_target !== undefined) {
          var _rollbackNode = this._node;
          if (_rollbackNode === undefined || _rollbackNode._target !== _target) {
            _rollbackNode = {
              _version: 0,
              _source: this,
              _prevSource: _target._sources,
              _nextSource: undefined,
              _target: _target,
              _prevTarget: undefined,
              _nextTarget: undefined,
              _rollbackNode: _rollbackNode,
            };
            if (_target._sources !== undefined) {
              _target._sources._nextSource = _rollbackNode;
            }
            this._node = _target._sources = _rollbackNode;
            if (_target._flags & 32) {
              this._subscribe(_rollbackNode);
            }
            break a;
          }
          if (_rollbackNode._version === -1) {
            _rollbackNode._version = 0;
            if (_rollbackNode._nextSource !== undefined) {
              _rollbackNode._nextSource._prevSource = _rollbackNode._prevSource;
              if (_rollbackNode._prevSource !== undefined) {
                _rollbackNode._prevSource._nextSource = _rollbackNode._nextSource;
              }
              _rollbackNode._prevSource = _target._sources;
              _rollbackNode._nextSource = undefined;
              _target._sources._nextSource = _rollbackNode;
              _target._sources = _rollbackNode;
            }
            break a;
          }
        }
        _rollbackNode = undefined;
      }
      if (_rollbackNode !== undefined) {
        _rollbackNode._version = this._version;
      }
      return this._value;
    }
    set value(_value) {
      if (_value !== this._value) {
        if (batchIteration > 100) throw Error("Cycle detected");
        this._value = _value;
        this._version++;
        globalVersion++;
        batchDepth++;
        try {
          for (let node = this._targets; node !== undefined; node = node._nextTarget)
            node._target._notify();
        } finally {
          endBatch();
        }
      }
    }
  };
  Effect = class {
    constructor(JSC$7537__fn, options) {
      this.JSC$7537__fn = JSC$7537__fn;
      this._nextBatchedEffect = this._sources = this._cleanup = undefined;
      this._flags = 32;
      this.name = options?.name;
    }
    _callback() {
      var _sources;
      if (this._flags & 1) throw Error("Cycle detected");
      this._flags |= 1;
      this._flags &= -9;
      cleanupEffect(this);
      for (_sources = this._sources; _sources !== undefined; _sources = _sources._nextSource) {
        let _node = _sources._source._node;
        if (_node !== undefined) {
          _sources._rollbackNode = _node;
        }
        _sources._source._node = _sources;
        _sources._version = -1;
        if (_sources._nextSource === undefined) {
          this._sources = _sources;
          break;
        }
      }
      batchDepth++;
      _sources = _target;
      _target = this;
      _sources = endEffect.bind(this, _sources);
      try {
        if (!(this._flags & 8 || this.JSC$7537__fn === undefined)) {
          var _cleanup = this.JSC$7537__fn();
          if (typeof _cleanup === "function") {
            this._cleanup = _cleanup;
          }
        }
      } finally {
        _sources();
      }
    }
    _notify() {
      if (!(this._flags & 2)) {
        this._flags |= 2;
        this._nextBatchedEffect = _nextBatchedEffect;
        _nextBatchedEffect = this;
      }
    }
    _dispose() {
      this._flags |= 8;
      if (!(this._flags & 1)) {
        disposeEffect(this);
      }
    }
    dispose() {
      this._dispose();
    }
  };
  LEXICAL_BUILDER_SYMBOL = Symbol.for("@lexical/extension/LexicalBuilder");
  SHA256_ROUND_CONSTANTS = [
    1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221,
    3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580,
    3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986,
    2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895,
    666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037,
    2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344,
    430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779,
    1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298,
  ];
  sha256ScheduleBuffer = null;
  sha256PaddingBuffer = null;
  byteConcatScratchBuffer = null;
  sha256StateBuffer = null;
  BLOCK_ID_REGEX = /^[A-Za-z0-9_-]{1,64}$/;
  blockIdState = createState("blockId", {
    parse: parse2,
    resetOnCopyNode: true,
  });
  BlockIdIndex = class BlockIdIndex {
    constructor() {
      this.keysOfId = new Map();
      this.idOfKey = new Map();
    }
    clear() {
      this.keysOfId.clear();
      this.idOfKey.clear();
    }
    holders(blockId) {
      blockId = this.keysOfId.get(blockId);
      return blockId === undefined ? [] : typeof blockId === "string" ? [blockId] : blockId;
    }
    isRepeated(blockId) {
      return typeof this.keysOfId.get(blockId) === "object";
    }
    set(key, blockId) {
      if (this.idOfKey.get(key) !== blockId) {
        this.remove(key);
        this.idOfKey.set(key, blockId);
        let keys = this.keysOfId.get(blockId);
        if (keys === undefined) {
          this.keysOfId.set(blockId, key);
        } else {
          if (typeof keys === "string") {
            this.keysOfId.set(blockId, new Set([keys, key]));
          } else {
            keys.add(key);
          }
        }
      }
    }
    remove(key) {
      var blockId = this.idOfKey.get(key);
      if (blockId !== undefined) {
        this.idOfKey.delete(key);
        let keys = this.keysOfId.get(blockId);
        if (typeof keys === "string") {
          this.keysOfId.delete(blockId);
        } else {
          keys.delete(key);
          if (keys.size === 1) {
            this.keysOfId.set(blockId, keys.values().next().value);
          }
        }
      }
    }
  };
  placed = new Map();
  BlockIdExtension = {
    build(initResult, config, state) {
      initResult = state.getInitResult();
      state = namedSignals({
        disabled: config.disabled,
      });
      return {
        $getBlockById: initResult.$getBlockById,
        $isIdentifiedBlock: config.$isIdentifiedBlock,
        disabled: state.disabled,
      };
    },
    config: {
      $isIdentifiedBlock: function (children) {
        if (!$isElementNode(children) && !$isDecoratorNode(children)) return false;
        var parent = children.getParent();
        if (root(parent)) {
          children = true;
        } else {
          if ((parent === null && $getSlotHost(children) === null) || children.isInline()) {
            children = false;
          } else {
            if ($isElementNode(children)) {
              ({ children: children } = getNodeStructureConfig(children.constructor));
              children =
                children === "inline" || (Array.isArray(children) && children.includes("inline"));
            } else {
              children = true;
            }
          }
        }
        return children;
      },
      disabled: false,
      generateId: function () {
        var id = typeof crypto === "undefined" ? undefined : crypto;
        invariant(
          id !== undefined && typeof id.getRandomValues === "function",
          "generateBlockId: crypto.getRandomValues is not available; configure BlockIdExtension with a generateId of your own"
        );
        var uint8Array = new Uint8Array(21);
        id.getRandomValues(uint8Array);
        id = "";
        for (let c = 0; c < uint8Array.length; c++)
          id += "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"[
            uint8Array[c] & 63
          ];
        return id;
      },
    },
    init: (editorConfig, config) => createBlockIdState(config),
    name: "@lexical/extension/BlockId",
    peerDependencies: [["@lexical/NodeStructure"]],
    register(editor, config, state) {
      var output = state.getOutput(),
        initResult = state.getInitResult();
      return effect(() => {
        if (!output.disabled.value) return registerBlockIdListeners(editor, initResult);
      });
    },
  };
  createState("format", {
    parse: numberValue(),
  });
  DOM_EXPORT_CONTEXT_SYMBOL = Symbol.for("@lexical/html/DOMExportContext");
  DOM_IMPORT_CONTEXT_SYMBOL = Symbol.for("@lexical/html/DOMImportContext");
  matchAllLexicalNodes = () => true;
  DOMRenderRuntime = class {
    constructor(editor, initialEditorConfig, overrides, editorContext) {
      this.sessionCache = new Map();
      this.editor = editor;
      this.initialEditorConfig = initialEditorConfig;
      this.overrides = overrides;
      this.editorContext = editorContext;
      this.installed = filterEnabledDomOverrides(overrides, editorContext);
      this.hasSessionGates = overrides.some((item) => item.disabledForSession);
    }
  };
  DOMRenderExtension = {
    build(runtime, config, defaults) {
      var { initialEditorConfig: initialEditorConfig } = defaults.getInitResult();
      defaults = createDefaultContextConfig(config.contextDefaults);
      runtime = new DOMRenderRuntime(runtime, initialEditorConfig, config.overrides, defaults);
      return {
        defaults: defaults,
        runtime: runtime,
      };
    },
    config: {
      contextDefaults: [],
      overrides: [],
    },
    html: {
      export: new Map([
        [
          RootNode,
          () => {
            var element = getActiveEditorDocument().createElement("div");
            element.role = "textbox";
            return {
              element: element,
            };
          },
        ],
      ]),
    },
    init(editorConfig, overrides) {
      var initialEditorConfig = {
          dom: editorConfig.dom,
          nodes: editorConfig.nodes,
        },
        defaultContextConfig = createDefaultContextConfig(overrides.contextDefaults);
      overrides = filterEnabledDomOverrides(overrides.overrides, defaultContextConfig);
      editorConfig.dom = buildDomConfigWithOverrides(editorConfig, {
        overrides: overrides,
      });
      return {
        initialEditorConfig: initialEditorConfig,
      };
    },
    mergeConfig(baseConfig, overrides) {
      var mergedConfig = shallowMergeConfig(baseConfig, overrides);
      for (let key of ["overrides", "contextDefaults"]) {
        if (overrides[key]) mergedConfig[key] = [...baseConfig[key], ...overrides[key]];
      }
      return mergedConfig;
    },
    name: "@lexical/html/DOM",
  };
  createDomImportContextKey("importSource", () => "unknown");
  createDomImportContextKey("importSourceDataTransfer", () => null);
  createDomImportContextKey("textFormat", () => 0);
  createDomImportContextKey("textStyle", () => ({}));
  createDomImportContextKey("whitespaceConfig", () => ({
    isInline: isInline,
    preservesWhitespace: preservesWhitespace,
  }));
  domImportContextKey2 = createDomImportContextKey("importOverlays", () => []);
  DOMImportSession = class {
    constructor(record) {
      this.record = record;
    }
    get(contextKey) {
      return readContextConfigValue(this.record, contextKey);
    }
    set(contextKey, value) {
      this.record[contextKey.key] = value;
    }
    update(contextKey, updater) {
      this.record[contextKey.key] = updater(readContextConfigValue(this.record, contextKey));
    }
    has(contextKey) {
      return Object.prototype.hasOwnProperty.call(this.record, contextKey.key);
    }
  };
  withDOMImportContext = createContextScopeRunner(DOM_IMPORT_CONTEXT_SYMBOL, getDomImportDefaults);
  SELECTOR_IMPL_SYMBOL = Symbol.for("@lexical/html/SelectorImpl");
  EMPTY_RULE_INDICES = Object.freeze([]);
  TEXT_ALIGN_FORMATS = new Set("center end justify left right start".split(" "));
  selTag("b", "strong", "em", "i", "code", "mark", "s", "sub", "sup", "u", "span");
  selTag("script", "style");
  selTag("br");
  selTag("p");
  selTag("hr");
  schema = {
    $accepts: (node) => !$accepts(node),
    name: "InlineSchema",
  };
  schema2 = {
    $accepts: $accepts,
    $packageRun: function (nodes, b, element) {
      if (nodes.length === 1 && $isLineBreakNode(nodes[0])) {
        nodes = [];
      }
      var paragraph = $createParagraphNode();
      if (isHTMLElement(element)) {
        element = element.style.textAlign;
        if (TEXT_ALIGN_FORMATS.has(element)) {
          paragraph.setFormat(element);
        }
      }
      return [paragraph.splice(0, 0, nodes)];
    },
    name: "RootSchema",
  };
  EMPTY_IMPORT_CAPTURES = Object.freeze({});
  DOMImportExtension = {
    build(editor, config) {
      var compiledRules = compileDomImportRules(flattenDomImportRules(config.rules)),
        defaults = applyContextPatches(config.contextDefaults),
        preprocess = config.preprocess;
      return {
        $generateNodesFromDOM: (dom, options) => {
          var contextMap = getEditorContextMap(DOM_IMPORT_CONTEXT_SYMBOL, editor) || defaults,
            importContext =
              options && options.context
                ? applyContextPatches(options.context, contextMap)
                : contextMap;
          contextMap =
            importContext !== undefined && importContext !== contextMap
              ? importContext
              : Object.create(contextMap || null);
          var session = new DOMImportSession(contextMap);
          importContext = {
            session: session,
          };
          options =
            options && options.preprocess ? [...preprocess, ...options.preprocess] : preprocess;
          runDomImportPreprocessors(options, dom, importContext);
          return withEditorContextScope(
            DOM_IMPORT_CONTEXT_SYMBOL,
            contextMap,
            () => runDomImport(compiledRules, editor, dom, session),
            editor
          );
        },
        defaults: defaults,
      };
    },
    config: {
      contextDefaults: [],
      preprocess: [
        (dom, context, next) => {
          $inlineStylesFromStyleSheets(dom);
          next();
        },
      ],
      rules: [
        {
          $import: (context, element) => context.$importChildren(element),
          match: createElementSelector(new Set(), []),
          name: "@lexical/html/default-hoist",
        },
      ],
    },
    mergeConfig(baseConfig, overrides) {
      return shallowMergeConfig(baseConfig, {
        ...overrides,
        ...(overrides.contextDefaults && {
          contextDefaults: [...baseConfig.contextDefaults, ...overrides.contextDefaults],
        }),
        ...(overrides.preprocess && {
          preprocess: [...baseConfig.preprocess, ...overrides.preprocess],
        }),
        ...(overrides.rules && {
          rules: [...overrides.rules, ...baseConfig.rules],
        }),
      });
    },
    name: "@lexical/html/DOMImport",
  };
  blockIdImportRule = {
    $import: (nodes, element, next) => {
      nodes = next();
      var { init: init, output: output } = getExtensionDependencyFromEditor(BlockIdHTMLExtension);
      if (!output.import.peek()) return nodes;
      element = blockIdState.parse(element.getAttribute("data-block-id"));
      if (element !== undefined)
        for (let node of nodes)
          if (($isElementNode(node) || $isDecoratorNode(node)) && !node.isInline()) {
            if (getNodeBlockId(node) === null) {
              $setState(node, blockIdState, element);
              init.add(node.getKey());
            }
            break;
          }
      return nodes;
    },
    match: createElementSelector(new Set(), []).attr("data-block-id", true),
    name: "@lexical/html/block-id",
  };
  blockIdOverlayRules = defineOverlayRules([blockIdImportRule]);
  BlockIdHTMLExtension = {
    build: (editor, config) => namedSignals(config),
    config: {
      export: true,
      import: true,
    },
    dependencies: [
      BlockIdExtension,
      [
        DOMRenderExtension,
        {
          overrides: [
            {
              $exportDOM(node, next) {
                next = next();
                if (
                  isHTMLElement(next.element) &&
                  getExtensionDependencyFromEditor(BlockIdHTMLExtension).output.export.peek() &&
                  getExtensionDependencyFromEditor(BlockIdExtension).output.$isIdentifiedBlock(node)
                ) {
                  node = getNodeBlockId(node);
                  if (node !== null) {
                    next.element.setAttribute("data-block-id", node);
                  }
                }
                return next;
              },
              ...undefined,
              nodes: "*",
            },
          ],
        },
      ],
      [
        DOMImportExtension,
        {
          preprocess: [
            (dom, context, next) => {
              context.session.update(domImportContextKey2, (rules) => [
                ...rules,
                blockIdOverlayRules,
              ]);
              next();
            },
          ],
        },
      ],
    ],
    init: () => new Set(),
    name: "@lexical/html/BlockIdHTML",
    register(editor, config, state) {
      var initResult = state.getInitResult();
      return registerNodeTransform(editor, RootNode, () => {
        if (initResult.size !== 0) {
          var { $isIdentifiedBlock: $isIdentifiedBlock } =
            getExtensionDependencyFromEditor(BlockIdExtension).output;
          for (let nodeKey of initResult) {
            let node = $getNodeByKey(nodeKey);
            if (node !== null && node.isAttached() && !$isIdentifiedBlock(node)) {
              $setState(node, blockIdState);
            }
          }
          initResult.clear();
        }
      });
    },
  };
  createDomExportContextKey("root");
  isExportDomContextKey = createDomExportContextKey("isExport");
  withDOMExportContext = createContextScopeRunner(DOM_EXPORT_CONTEXT_SYMBOL, function (editor) {
    return (editor = getExtensionDependencyByName(editor, "@lexical/html/DOM"))
      ? editor.output.defaults
      : undefined;
  });
  IGNORE_TAGS = new Set(["STYLE", "SCRIPT"]);
  /*
  MIT License
  Copyright (c) Meta Platforms, Inc. and affiliates.
  Permission is hereby granted, free of charge, to any person obtaining a copy
  of this software and associated documentation files (the "Software"), to deal
  in the Software without restriction, including without limitation the rights
  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
  copies of the Software, and to permit persons to whom the Software is
  furnished to do so, subject to the following conditions:
  The above copyright notice and this permission notice shall be included in all
  copies or substantial portions of the Software.
  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
  SOFTWARE.
  @record
  MIT License
  Copyright (c) Meta Platforms, Inc. and affiliates.
  Permission is hereby granted, free of charge, to any person obtaining a copy
  of this software and associated documentation files (the "Software"), to deal
  in the Software without restriction, including without limitation the rights
  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
  copies of the Software, and to permit persons to whom the Software is
  furnished to do so, subject to the following conditions:
  The above copyright notice and this permission notice shall be included in all
  copies or substantial portions of the Software.
  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
  SOFTWARE.
  @type {!tsickle_lexical_1.LexicalCommand<{listNodeKey: string, newStart: number}>}
  MIT License
  Copyright (c) Meta Platforms, Inc. and affiliates.
  Permission is hereby granted, free of charge, to any person obtaining a copy
  of this software and associated documentation files (the "Software"), to deal
  in the Software without restriction, including without limitation the rights
  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
  copies of the Software, and to permit persons to whom the Software is
  furnished to do so, subject to the following conditions:
  The above copyright notice and this permission notice shall be included in all
  copies or substantial portions of the Software.
  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
  SOFTWARE.
  @type {!RegExp}
  MIT License
  Copyright (c) Meta Platforms, Inc. and affiliates.
  Permission is hereby granted, free of charge, to any person obtaining a copy
  of this software and associated documentation files (the "Software"), to deal
  in the Software without restriction, including without limitation the rights
  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
  copies of the Software, and to permit persons to whom the Software is
  furnished to do so, subject to the following conditions:
  The above copyright notice and this permission notice shall be included in all
  copies or substantial portions of the Software.
  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
  SOFTWARE.
  @param {!ListNode} list
  @return {boolean}
  MIT License
  Copyright (c) Meta Platforms, Inc. and affiliates.
  Permission is hereby granted, free of charge, to any person obtaining a copy
  of this software and associated documentation files (the "Software"), to deal
  in the Software without restriction, including without limitation the rights
  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
  copies of the Software, and to permit persons to whom the Software is
  furnished to do so, subject to the following conditions:
  The above copyright notice and this permission notice shall be included in all
  copies or substantial portions of the Software.
  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
  SOFTWARE.
  @type {!Set<string>}
  MIT License
  Copyright (c) Meta Platforms, Inc. and affiliates.
  Permission is hereby granted, free of charge, to any person obtaining a copy
  of this software and associated documentation files (the "Software"), to deal
  in the Software without restriction, including without limitation the rights
  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
  copies of the Software, and to permit persons to whom the Software is
  furnished to do so, subject to the following conditions:
  The above copyright notice and this permission notice shall be included in all
  copies or substantial portions of the Software.
  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
  SOFTWARE.
  @param {(!tsickle_lexical_1.LexicalNode|!ListItemNode)} anchorNode
  @param {!Array<!tsickle_lexical_1.LexicalNode>} nodes
  @return {boolean}
  MIT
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
  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
  THE SOFTWARE.
  MIT License
  Copyright (c) Meta Platforms, Inc. and affiliates.
  Permission is hereby granted, free of charge, to any person obtaining a copy
  of this software and associated documentation files (the "Software"), to deal
  in the Software without restriction, including without limitation the rights
  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
  copies of the Software, and to permit persons to whom the Software is
  furnished to do so, subject to the following conditions:
  The above copyright notice and this permission notice shall be included in all
  copies or substantial portions of the Software.
  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
  SOFTWARE.
  */
  selTag("ol", "ul");
  selTag("li");
  selTag("li").classAll("task-list-item");
  selTag("li").classAll("joplin-checkbox");
  UPDATE_LIST_START_COMMAND = createCommand("UPDATE_LIST_START_COMMAND");
  INSERT_UNORDERED_LIST_COMMAND = createCommand("INSERT_UNORDERED_LIST_COMMAND");
  INSERT_ORDERED_LIST_COMMAND = createCommand("INSERT_ORDERED_LIST_COMMAND");
  REMOVE_LIST_COMMAND = createCommand("REMOVE_LIST_COMMAND");
  Symbol.for("@lexical/NestedListNodeBrand");
  FINITE_NUMBER_REGEX = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/;
  generated6 = (composedSchema) => {
    var formatGetters = getterTableOf(composedSchema, "format"),
      formatSetters = setterTableOf(composedSchema, "format"),
      defaultFormat = setterDefaultOf(composedSchema, "format"),
      listTypeAliases = aliasTableOf(composedSchema, "listType");
    return {
      exportJSON: function (node) {
        var textFormat = node.__textFormat,
          textStyle = node.__textStyle,
          shouldSerialize =
            (textFormat !== 0 || textStyle !== "") && node.shouldSerializeTextStyles();
        return {
          children: [],
          listType: node.__listType,
          start: node.__start,
          tag: node.JSC$7757___tag,
          direction: node.__dir,
          format: formatGetters[node.__format],
          indent: node.__indent,
          textFormat: textFormat !== 0 && shouldSerialize ? textFormat : undefined,
          textStyle: textStyle !== "" && shouldSerialize ? textStyle : undefined,
          type: node.__type,
          version: 1,
        };
      },
      exportCompactJSON: function (indent) {
        var textFormat = indent.__textFormat,
          textStyle = indent.__textStyle,
          shouldSerialize =
            (textFormat !== 0 || textStyle !== "") && indent.shouldSerializeTextStyles(),
          json = {
            type: indent.__type,
            children: [],
          },
          listType = indent.__listType;
        if (listType !== undefined && listType !== "number") {
          json.listType = listType;
        }
        listType = indent.__start;
        if (listType !== undefined && listType !== 1) {
          json.start = listType;
        }
        listType = indent.__dir;
        if (listType != null) {
          json.direction = listType;
        }
        listType = formatGetters[indent.__format];
        if (listType !== undefined && listType !== "") {
          json.format = listType;
        }
        indent = indent.__indent;
        if (indent !== undefined && indent !== 0) {
          json.indent = indent;
        }
        if (textFormat !== undefined && textFormat !== 0 && shouldSerialize) {
          json.textFormat = textFormat;
        }
        if (textStyle !== undefined && textStyle !== "" && shouldSerialize) {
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
        value = parseFiniteNumber2(json.indent, 0);
        value = value >= 0 && value <= Infinity && Number.isInteger(value) ? value : 0;
        node.__indent = value;
        node.__textFormat = parseFiniteNumber2(json.textFormat, 0);
        value = json.textStyle;
        node.__textStyle = typeof value === "string" ? value : "";
        value = json.listType;
        node.setListType(
          typeof value === "string" && value in listTypeAliases
            ? listTypeAliases[value]
            : value === "number" || value === "bullet" || value === "check"
              ? value
              : "number"
        );
        node.__start = parseFiniteNumber2(json.start, 1);
        return node;
      },
      afterCloneFrom: afterCloneFrom2,
    };
  };
  generated7 = (composedSchema) => {
    var formatGetters = getterTableOf(composedSchema, "format"),
      formatSetters = setterTableOf(composedSchema, "format"),
      defaultFormat = setterDefaultOf(composedSchema, "format");
    return {
      exportJSON: function (node) {
        var textFormat = node.__textFormat,
          textStyle = node.__textStyle,
          shouldSerialize =
            (textFormat !== 0 || textStyle !== "") && node.shouldSerializeTextStyles();
        return {
          children: [],
          checked: node.__checked,
          indent: node.getSerializedIndent(),
          value: node.JSC$7767___value,
          direction: node.__dir,
          format: formatGetters[node.__format],
          textFormat: textFormat !== 0 && shouldSerialize ? textFormat : undefined,
          textStyle: textStyle !== "" && shouldSerialize ? textStyle : undefined,
          type: node.__type,
          version: 1,
        };
      },
      exportCompactJSON: function (format) {
        var textFormat = format.__textFormat,
          textStyle = format.__textStyle,
          shouldSerialize =
            (textFormat !== 0 || textStyle !== "") && format.shouldSerializeTextStyles(),
          json = {
            type: format.__type,
            children: [],
          },
          checked = format.__checked;
        if (checked !== undefined) {
          json.checked = checked;
        }
        checked = format.getSerializedIndent();
        if (checked !== undefined && checked !== 0) {
          json.indent = checked;
        }
        checked = format.JSC$7767___value;
        if (checked !== undefined && checked !== 1) {
          json.value = checked;
        }
        checked = format.__dir;
        if (checked != null) {
          json.direction = checked;
        }
        format = formatGetters[format.__format];
        if (format !== undefined && format !== "") {
          json.format = format;
        }
        if (textFormat !== undefined && textFormat !== 0 && shouldSerialize) {
          json.textFormat = textFormat;
        }
        if (textStyle !== undefined && textStyle !== "" && shouldSerialize) {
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
        value = node.setIndent;
        var indent = parseFiniteNumber2(json.indent, NaN);
        indent =
          Number.isFinite(indent) && Number.isInteger(indent)
            ? indent < 0
              ? 0
              : indent > 128
                ? 128
                : indent
            : 0;
        value.call(node, indent);
        node.__textFormat = parseFiniteNumber2(json.textFormat, 0);
        value = json.textStyle;
        node.__textStyle = typeof value === "string" ? value : "";
        value = json.checked;
        node.__checked =
          value === undefined ? undefined : typeof value === "boolean" ? value : false;
        node.JSC$7767___value = parseFiniteNumber2(json.value, 1);
        return node;
      },
      afterCloneFrom: afterCloneFrom3,
    };
  };
  TAG_TO_LIST_TYPE = {
    ol: "number",
    ul: "bullet",
  };
  ListNode = class extends ElementNode {
    $config() {
      return this.config("list", {
        $transform: (node) => {
          var nodeClass = node.constructor,
            nextSibling = node.getNextSibling();
          if (!(
            nextSibling !== null &&
            nextSibling.constructor === nodeClass &&
            $isNodeStructureEnabled() &&
            getNodeStructureConfig(nodeClass).declaredBy.mergeAdjacent === nodeClass
          )) {
            nodeClass = node.getNextSibling();
            if ($isListNode(nodeClass) && node.getListType() === nodeClass.getListType()) {
              mergeLists(node, nodeClass, false);
            }
          }
          updateChildrenListItemValue(node);
        },
        children: [ListItemNode],
        extends: ElementNode,
        generated: generated6,
        importDOM: {
          ol: () => ({
            conversion: conversion3,
            priority: 0,
          }),
          ul: () => ({
            conversion: conversion3,
            priority: 0,
          }),
        },
        json: json2,
        mergeAdjacent: {
          by: ["listType"],
        },
      });
    }
    constructor(listType = "number", start = 1, key) {
      super(key);
      var resolvedListType = TAG_TO_LIST_TYPE[listType] || listType;
      this.__listType = resolvedListType;
      this.JSC$7757___tag = resolvedListType === "number" ? "ol" : "ul";
      this.__start = start;
    }
    JSC$7757_getTag() {
      return this.getLatest().JSC$7757___tag;
    }
    setListType(listType) {
      var writable = this.getWritable();
      writable.__listType = listType;
      writable.JSC$7757___tag = listType === "number" ? "ol" : "ul";
      return writable;
    }
    getListType() {
      return this.getLatest().__listType;
    }
    JSC$7757_getStart() {
      return this.getLatest().__start;
    }
    setStart(start) {
      var writable = this.getWritable();
      writable.__start = start;
      return writable;
    }
    createDOM(config) {
      var element = getActiveEditorDocument().createElement(this.JSC$7757___tag);
      if (this.__start !== 1) {
        element.setAttribute("start", String(this.__start));
      }
      element.__lexicalListType = this.__listType;
      setListThemeClasses(element, config.theme, this);
      return element;
    }
    updateDOM(prevNode, dom, config) {
      if (
        prevNode.JSC$7757___tag !== this.JSC$7757___tag ||
        prevNode.__listType !== this.__listType
      )
        return true;
      setListThemeClasses(dom, config.theme, this);
      if (prevNode.__start !== this.__start) {
        dom.setAttribute("start", String(this.__start));
      }
      return false;
    }
    exportDOM(element) {
      element = this.createDOM(element._config);
      if (isHTMLElement(element)) {
        if (this.__start !== 1) {
          element.setAttribute("start", String(this.__start));
        }
        if (this.__listType === "check") {
          element.setAttribute("__lexicalListType", "check");
        }
        let direction = this.getDirection();
        if (direction) {
          element.dir = direction;
        }
      }
      return {
        element: element,
      };
    }
    canBeEmpty() {
      return false;
    }
    canIndent() {
      return false;
    }
    splice(start, deleteCount, nodesToInsert) {
      var nodes = nodesToInsert;
      for (let f = 0; f < nodesToInsert.length; f++) {
        let node = nodesToInsert[f];
        if (!$isListItemNode(node)) {
          if (nodes === nodesToInsert) {
            nodes = [...nodesToInsert];
          }
          let listItemNode = this.createListItemNode();
          if (!$isElementNode(node) || $isListNode(node) || node.isInline()) {
            listItemNode.append(node);
          } else {
            listItemNode.append(...node.getChildren());
          }
          nodes[f] = listItemNode;
        }
      }
      return super.splice(start, deleteCount, nodes);
    }
    extractWithChild(child) {
      return $isListItemNode(child);
    }
    createListItemNode() {
      return $createListItemNode();
    }
  };
  json2 = nodeSchema()({
    listType: withAccessors(
      createAliasedSchema(enumValue(["number", "bullet", "check"]), TAG_TO_LIST_TYPE),
      {
        getter: {
          field: "__listType",
          method: ListNode.prototype.getListType,
        },
        setter: ListNode.prototype.setListType,
      }
    ),
    start: withField(numberValue(1), {
      field: "__start",
      getter: ListNode.prototype.JSC$7757_getStart,
      setter: ListNode.prototype.setStart,
    }),
    tag: withAccessors(enumValue(["ul", "ol"]), {
      getter: {
        field: "__tag",
        method: ListNode.prototype.JSC$7757_getTag,
      },
      setter: null,
    }),
  });
  ListItemNode = class extends ElementNode {
    $config() {
      return this.config("listitem", {
        $transform: (node) => {
          var parent = node.getParent();
          if ($isListNode(parent)) {
            if (parent.getListType() !== "check" && node.getChecked() != null)
              node.setChecked(undefined);
          } else if (parent) {
            let parentElementNode = node.createParentElementNode();
            invariant(
              $isListNode(parentElementNode),
              "ListItemNode.createParentElementNode() must return a ListNode"
            );
            let listItems = [node];
            for (var direction of ["previous", "next"]) {
              listItems.reverse();
              for (var { origin: origin } of $getSiblingCaret(node, direction)) {
                if (!$isListItemNode(origin)) break;
                listItems.push(origin);
              }
            }
            origin = (direction = $isNodeStructureEnabled())
              ? createListSelectionPreserver(parent, listItems)
              : null;
            node.insertBefore(parentElementNode);
            parentElementNode.splice(0, 0, listItems);
            if (origin !== null) {
              origin(parentElementNode);
            }
            if (direction)
              for (node = parent; node !== null && !shadowRoot(node); node = node.getParent())
                node.markDirty();
            if (!(shadowRoot(parent) || direction)) {
              $insertNodeToNearestRootAtCaret(
                parentElementNode,
                $rewindSiblingCaret($getSiblingCaret(parentElementNode, "next")),
                {
                  $shouldSplit: () => false,
                  removeEmptyDestination: true,
                }
              );
              if (parent.isEmpty() && parent.isAttached()) {
                parent.remove();
              }
            }
          }
        },
        children: ["inline", ListNode],
        extends: ElementNode,
        generated: generated7,
        importDOM: {
          li: () => ({
            conversion: conversion9,
            priority: 0,
          }),
        },
        json: json3,
      });
    }
    constructor(value = 1, checked, key) {
      super(key);
      this.JSC$7767___value = value === undefined ? 1 : value;
      this.__checked = checked;
    }
    createDOM(config) {
      var element = getActiveEditorDocument().createElement("li");
      updateListItemDom(this, null, element, config);
      return element;
    }
    updateDOM(prevNode, dom, config) {
      updateListItemDom(this, prevNode, dom, config);
      return false;
    }
    exportDOM(element) {
      element = this.createDOM(element._config);
      var textAlign = this.getFormatType();
      if (textAlign) {
        element.style.textAlign = textAlign;
      }
      if ((textAlign = this.getDirection())) element.dir = textAlign;
      return $isNestedListNode(this)
        ? {
            after(domElement) {
              if (isHTMLElement(domElement)) {
                let previousElementSibling = domElement.previousElementSibling;
                if (
                  isHTMLElement(previousElementSibling) &&
                  previousElementSibling.nodeName === "LI"
                ) {
                  for (; domElement.firstChild;)
                    previousElementSibling.append(domElement.firstChild);
                  domElement.remove();
                }
              }
              return domElement;
            },
            element: element,
          }
        : {
            element: element,
          };
    }
    append(...nodesToAppend) {
      for (let b = 0; b < nodesToAppend.length; b++) {
        let node = nodesToAppend[b];
        if ($isElementNode(node) && this.canMergeWith(node)) {
          let children = node.getChildren();
          this.append(...children);
          node.remove();
        } else super.append(node);
      }
      return this;
    }
    replace(replaceWith, includeChildren) {
      if ($isListItemNode(replaceWith)) return super.replace(replaceWith);
      this.setIndent(0);
      var parentOrThrow = getParentOrThrow(this);
      if (!$isListNode(parentOrThrow)) return replaceWith;
      if (parentOrThrow.__first === this.getKey()) parentOrThrow.insertBefore(replaceWith);
      else if (parentOrThrow.__last === this.getKey()) parentOrThrow.insertAfter(replaceWith);
      else {
        for (
          var splitList = $copyNode(parentOrThrow), nextSibling = this.getNextSibling();
          nextSibling;
        ) {
          let sibling = nextSibling;
          nextSibling = nextSibling.getNextSibling();
          splitList.append(sibling);
        }
        parentOrThrow.insertAfter(replaceWith);
        replaceWith.insertAfter(splitList);
      }
      splitList = this.__key;
      nextSibling = 0;
      if (includeChildren) {
        invariant(
          $isElementNode(replaceWith),
          "includeChildren should only be true for ElementNodes"
        );
        nextSibling = getChildrenSize(replaceWith);
        replaceWith.splice(nextSibling, 0, this.getChildren());
      }
      if (
        includeChildren &&
        $isElementNode(replaceWith) &&
        ((includeChildren = $getSelection()), $isRangeSelection(includeChildren))
      )
        for (let point of includeChildren.getStartEndPoints()) {
          if (point.key === splitList && point.type === "element")
            point.set(replaceWith.getKey(), nextSibling + point.offset, "element");
        }
      this.remove();
      if (getChildrenSize(parentOrThrow) === 0) {
        parentOrThrow.remove();
      }
      return replaceWith;
    }
    insertAfter(nodeToInsert, restoreSelection = true) {
      var parent = getParentOrThrow(this);
      if (!$isListNode(parent)) {
        invariant(false, "insertAfter: list node is not parent of list item node");
      }
      if ($isListItemNode(nodeToInsert)) return super.insertAfter(nodeToInsert, restoreSelection);
      var nextSiblings = getNextSiblings(this);
      parent.insertAfter(nodeToInsert, restoreSelection);
      if (nextSiblings.length !== 0) {
        let newList = $copyNode(parent);
        parent = nextSiblings[0];
        if (newList.getListType() === "number" && $isListItemNode(parent)) {
          newList.setStart(parent.getValue());
        }
        nextSiblings.forEach((item) => newList.append(item));
        nodeToInsert.insertAfter(newList, restoreSelection);
      }
      return nodeToInsert;
    }
    remove(preserveEmptyParent) {
      var prevSibling = this.getPreviousSibling(),
        nextSibling = this.getNextSibling();
      super.remove(preserveEmptyParent);
      if (
        prevSibling &&
        nextSibling &&
        $isNestedListNode(prevSibling) &&
        $isNestedListNode(nextSibling) &&
        prevSibling.getFirstChild().getListType() === nextSibling.getFirstChild().getListType()
      ) {
        preserveEmptyParent = prevSibling.getFirstChild();
        prevSibling = nextSibling.getFirstChild();
        mergeLists(preserveEmptyParent, prevSibling, false);
        nextSibling.remove();
      }
    }
    resetOnCopyNodeFrom(fromNode) {
      super.resetOnCopyNodeFrom(fromNode);
      if (fromNode.getChecked()) {
        this.setChecked(false);
      }
    }
    insertNewAfter(selection, restoreSelection = true) {
      var newElement = $copyNode(this);
      this.insertAfter(newElement, restoreSelection);
      return newElement;
    }
    collapseAtStart() {
      if ($isNestedListNode(this)) return false;
      var parentOrThrow = getParentOrThrow(this),
        paragraph = getParentOrThrow(parentOrThrow);
      if ($isListItemNode(paragraph)) {
        $handleOutdent(this);
        return true;
      }
      paragraph = $createParagraphNode().append(...this.getChildren());
      var nextSiblings = getNextSiblings(this);
      if (nextSiblings.length > 0) {
        let newList = $copyNode(parentOrThrow);
        newList.append(...nextSiblings);
        parentOrThrow.insertAfter(newList);
      }
      parentOrThrow.insertAfter(paragraph);
      this.remove();
      if (getChildrenSize(parentOrThrow) === 0) {
        parentOrThrow.remove();
      }
      paragraph.selectStart();
      return true;
    }
    getValue() {
      return this.getLatest().JSC$7767___value;
    }
    setValue(JSC$7767___value) {
      var writable = this.getWritable();
      writable.JSC$7767___value = JSC$7767___value;
      return writable;
    }
    getChecked() {
      var latest = this.getLatest(),
        listType,
        parent = this.getParent();
      if ($isListNode(parent)) {
        listType = parent.getListType();
      }
      return listType === "check" ? !!latest.__checked : undefined;
    }
    setChecked(checked) {
      var writable = this.getWritable();
      writable.__checked = checked;
      return writable;
    }
    toggleChecked() {
      var writable = this.getWritable();
      return writable.setChecked(!writable.__checked);
    }
    getSerializedIndent() {
      if (this.__parent === null) return this.__indent;
      var indent = $getNodeByKey(this.__parent);
      if (!$isElementNode(indent)) return this.__indent;
      var currentNode = indent.__parent === null ? null : $getNodeByKey(indent.__parent);
      for (indent = 0; $isListItemNode(currentNode);) {
        var parentNode = currentNode.__parent;
        parentNode = parentNode === null ? null : $getNodeByKey(parentNode);
        if (!$isElementNode(parentNode)) break;
        currentNode = parentNode.__parent === null ? null : $getNodeByKey(parentNode.__parent);
        indent++;
      }
      for (; currentNode !== null && currentNode.__key !== "root";) {
        currentNode =
          currentNode.__parent !== null
            ? currentNode.__parent
            : $isElementNode(currentNode) || $isDecoratorNode(currentNode)
              ? currentNode.__slotHost
              : null;
        currentNode = currentNode === null ? null : $getNodeByKey(currentNode);
      }
      return currentNode !== null ? indent : this.__indent;
    }
    getIndent() {
      var parent = this.getParent();
      if (parent === null || !this.isAttached()) return this.getLatest().__indent;
      parent = getParentOrThrow(parent);
      for (var indent = 0; $isListItemNode(parent);) {
        parent = getParentOrThrow(getParentOrThrow(parent));
        indent++;
      }
      return indent;
    }
    setIndent(indent) {
      invariant(typeof indent === "number", "Invalid indent value.");
      indent = Math.floor(indent);
      invariant(indent >= 0, "Indent value must be non-negative.");
      for (var currentIndent = this.getIndent(); currentIndent !== indent;)
        if (currentIndent < indent) {
          var visited = new Set();
          if (!$isNestedListNode(this) && !visited.has(this.getKey())) {
            var parent = this.getParent(),
              nextSibling = this.getNextSibling(),
              prevSibling = this.getPreviousSibling();
            if ($isNestedListNode(nextSibling) && $isNestedListNode(prevSibling)) {
              parent = prevSibling.getFirstChild();
              if ($isListNode(parent)) {
                parent.append(this);
                prevSibling = nextSibling.getFirstChild();
                if (
                  $isListNode(prevSibling) &&
                  parent.getListType() === prevSibling.getListType()
                ) {
                  prevSibling = prevSibling.getChildren();
                  appendChildNodes(parent, prevSibling);
                  nextSibling.remove();
                  visited.add(nextSibling.getKey());
                }
              }
            } else if ($isNestedListNode(nextSibling)) {
              nextSibling = nextSibling.getFirstChild();
              if ($isListNode(nextSibling)) {
                nextSibling = nextSibling.getFirstChild();
                if (nextSibling !== null) nextSibling.insertBefore(this);
              }
            } else if ($isNestedListNode(prevSibling)) {
              nextSibling = prevSibling.getFirstChild();
              if ($isListNode(nextSibling)) nextSibling.append(this);
            } else if ($isListNode(parent)) {
              visited = $copyNode(this);
              let nestedList = $copyNode(parent);
              visited.append(nestedList);
              nestedList.append(this);
              if (prevSibling) {
                prevSibling.insertAfter(visited);
              } else {
                if (nextSibling) {
                  nextSibling.insertBefore(visited);
                } else {
                  parent.append(visited);
                }
              }
            }
          }
          currentIndent++;
        } else {
          $handleOutdent(this);
          currentIndent--;
        }
      return this;
    }
    canMergeWith(node) {
      return $isListItemNode(node) || $isParagraphNode(node);
    }
    extractWithChild(child, selection) {
      if (!$isRangeSelection(selection)) return false;
      child = getPointNode(selection.anchor);
      var pointNode = getPointNode(selection.focus);
      return (
        this.isParentOf(child) &&
        this.isParentOf(pointNode) &&
        this.getTextContent().length === selection.getTextContent().length
      );
    }
    isParentRequired() {
      return true;
    }
    createParentElementNode() {
      return $createListNode("bullet");
    }
    canMergeWhenEmpty() {
      return true;
    }
  };
  json3 = nodeSchema()({
    checked: withField(
      (function (inner, options = {}) {
        var omitDefault = options.omitDefault;
        return createValueSchema(
          (value) => {
            if (value !== undefined) {
              value = inner(value);
              return omitDefault && isSchemaValueEqual(inner, value, inner.defaultValue)
                ? undefined
                : value;
            }
          },
          {
            inner: inner,
            kind: "optional",
            omitDefault: omitDefault,
          },
          undefined,
          makeNullishIsEqual(inner),
          wrapSchemaAccepts(inner, (value) => value === undefined)
        );
      })(booleanValue()),
      {
        field: "__checked",
        getter: ListItemNode.prototype.getChecked,
        setter: ListItemNode.prototype.setChecked,
      }
    ),
    indent: withAccessors(
      numberValue(0, {
        clamp: true,
        integer: true,
        max: 128,
        min: 0,
      }),
      {
        derived: true,
        getter: ListItemNode.prototype.getSerializedIndent,
        setter: ListItemNode.prototype.setIndent,
      }
    ),
    value: withField(numberValue(1), {
      derived: true,
      field: "__value",
      getter: ListItemNode.prototype.getValue,
      setter: ListItemNode.prototype.setValue,
    }),
  });
  MSO_LIST_PARAGRAPH_REGEX = /^MsoListParagraph(CxSp(First|Middle|Last))?$/;
  ORDERED_LIST_MARKER_RE = /^[A-Za-z0-9]+[.)]/;
  domImportContextKey = createDomImportContextKey(
    "@lexical/list/word-consumed-list-items",
    () => null
  );
  wordListParagraphImportRule = {
    $import: (context, element) => {
      var list = context.session.get(domImportContextKey);
      if (list === null) {
        list = new WeakSet();
        context.session.set(domImportContextKey, list);
      }
      if (list.has(element)) return [];
      for (
        var list2 = [];
        element && isHTMLElement(element) && MSO_LIST_PARAGRAPH_REGEX.test(element.className);
      ) {
        list.add(element);
        var ignoreSpan = list2,
          push = ignoreSpan.push,
          el = element,
          level = (element.getAttribute("data-mso-list") || "").match(/level(\d+)/);
        level = level ? parseInt(level[1], 10) : 1;
        var marker = (marker = queryMsoListIgnoreSpan(element))
          ? (marker.textContent || "").trim()
          : "";
        push.call(ignoreSpan, {
          el: el,
          level: level,
          marker: marker,
        });
        if (
          element.classList.contains("MsoListParagraphCxSpLast") ||
          element.className === "MsoListParagraph"
        )
          break;
        element = element.nextElementSibling;
      }
      list = $createListNode(ORDERED_LIST_MARKER_RE.test(list2[0].marker) ? "number" : "bullet");
      element = [
        {
          level: list2[0].level,
          list: list,
        },
      ];
      for (let item of list2) {
        for (; element.length > 1 && element[element.length - 1].level > item.level;) element.pop();
        if (item.level > element[element.length - 1].level) {
          list2 = $createListNode(ORDERED_LIST_MARKER_RE.test(item.marker) ? "number" : "bullet");
          element[element.length - 1].list.append($createListItemNode().append(list2));
          element.push({
            level: item.level,
            list: list2,
          });
        }
        list2 = item.el;
        if ((ignoreSpan = queryMsoListIgnoreSpan(list2))) {
          for (
            ;
            ignoreSpan.parentElement &&
            ignoreSpan.parentElement !== list2 &&
            ignoreSpan.parentElement.nodeName === "SPAN";
          )
            ignoreSpan = ignoreSpan.parentElement;
          ignoreSpan.remove();
        }
        element[element.length - 1].list.append(
          $createListItemNode().splice(
            0,
            0,
            context.$importChildren(item.el, {
              schema: schema,
            })
          )
        );
      }
      return [list];
    },
    match: selTag("p").classAny(
      "MsoListParagraph",
      "MsoListParagraphCxSpFirst",
      "MsoListParagraphCxSpMiddle",
      "MsoListParagraphCxSpLast"
    ),
    name: "@lexical/list/word-list-paragraph",
  };
  wordOpStripImportRule = {
    $import: () => [],
    match: selTag("o:p"),
    name: "@lexical/list/word-o-p",
  };
  defineOverlayRules([wordOpStripImportRule, wordListParagraphImportRule]);
  LexicalComposerContext = React.createContext(null);
  SCROLL_TYPEAHEAD_INTO_VIEW_COMMAND = createCommand("SCROLL_TYPEAHEAD_OPTION_INTO_VIEW_COMMAND");
  MenuOption = class {
    constructor(key) {
      this.key = key;
      this.ref = {
        current: null,
      };
      this.setRefElement = this.setRefElement.bind(this);
    }
    setRefElement(current) {
      this.ref = {
        current: current,
      };
    }
  };
  useLayoutEffectImpl = CAN_USE_DOM ? React.useLayoutEffect : React.useEffect;
  VALID_HTML_NAME_RE = /^[a-z][a-z\d-]*$/i;
  DISALLOWED_TAG_NAMES =
    "APPLET BASE EMBED IFRAME LINK MATH META OBJECT SCRIPT STYLE SVG TEMPLATE".split(" ");
  VOID_TAG_NAMES = "AREA BR COL COMMAND HR IMG INPUT KEYGEN PARAM SOURCE TRACK WBR".split(" ");
  URL_ATTRIBUTES = ["action", "formaction", "href"];
  HtmlFormatter = class {
    constructor() {
      this.replacements = new Map();
    }
    format(template) {
      var escapedMarker = htmlEscape("_safevalues_format_marker_:").toString();
      template = htmlEscape(template)
        .toString()
        .replace(new RegExp(`\\{${escapedMarker}[\\w&#;]+\\}`, "g"), (match) => {
          var replacement;
          if ((replacement = this.replacements.get(match))) {
            match = "";
            switch (replacement.type) {
              case "html":
                match = replacement.html;
                break;
              case "startTag":
                match = `<${replacement.tagName}${replacement.attributes}>`;
                break;
              case "endTag":
                match = `</${replacement.tagName}>`;
            }
            replacement = match;
          } else replacement = match;
          return replacement;
        });
      return createHtmlInternal(template);
    }
    text(text) {
      text = {
        type: "html",
        html: htmlEscape(text).toString(),
      };
      var marker = `{_safevalues_format_marker_:${this.replacements.size}_${Math.random().toString(36).slice(2)}}`;
      this.replacements.set(htmlEscape(marker).toString(), text);
      return marker;
    }
  };
  SanitizerTable = class {
    constructor(
      allowedElements,
      elementPolicies,
      allowedGlobalAttributes,
      globalAttributePolicies,
      globallyAllowedAttributePrefixes
    ) {
      this.allowedElements = allowedElements;
      this.elementPolicies = elementPolicies;
      this.allowedGlobalAttributes = allowedGlobalAttributes;
      this.globalAttributePolicies = globalAttributePolicies;
      this.globallyAllowedAttributePrefixes = globallyAllowedAttributePrefixes;
    }
  };
  FORBIDDEN_CUSTOM_ELEMENTS = new Set(
    "ANNOTATION-XML COLOR-PROFILE FONT-FACE FONT-FACE-SRC FONT-FACE-URI FONT-FACE-FORMAT FONT-FACE-NAME MISSING-GLYPH".split(
      " "
    )
  );
  ALLOWED_ELEMENTS =
    "ARTICLE SECTION NAV ASIDE H1 H2 H3 H4 H5 H6 HEADER FOOTER ADDRESS P HR PRE BLOCKQUOTE OL UL LH LI DL DT DD FIGURE FIGCAPTION MAIN DIV EM STRONG SMALL S CITE Q DFN ABBR RUBY RB RT RTC RP DATA TIME CODE VAR SAMP KBD SUB SUP I B U MARK BDI BDO SPAN BR WBR NOBR INS DEL PICTURE PARAM TRACK MAP TABLE CAPTION COLGROUP COL TBODY THEAD TFOOT TR TD TH SELECT DATALIST OPTGROUP OPTION OUTPUT PROGRESS METER FIELDSET LEGEND DETAILS SUMMARY MENU DIALOG SLOT CANVAS FONT CENTER ACRONYM BASEFONT BIG DIR HGROUP STRIKE TT".split(
      " "
    );
  ELEMENT_POLICIES = [
    [
      "A",
      new Map([
        [
          "href",
          {
            policyAction: 7,
          },
        ],
      ]),
    ],
    [
      "AREA",
      new Map([
        [
          "href",
          {
            policyAction: 7,
          },
        ],
      ]),
    ],
    [
      "LINK",
      new Map([
        [
          "href",
          {
            policyAction: 5,
            conditions: new Map([
              [
                "rel",
                new Set(
                  "alternate author bookmark canonical cite help icon license next prefetch dns-prefetch prerender preconnect preload prev search subresource".split(
                    " "
                  )
                ),
              ],
            ]),
          },
        ],
      ]),
    ],
    [
      "SOURCE",
      new Map([
        [
          "src",
          {
            policyAction: 5,
          },
        ],
        [
          "srcset",
          {
            policyAction: 6,
          },
        ],
      ]),
    ],
    [
      "IMG",
      new Map([
        [
          "src",
          {
            policyAction: 5,
          },
        ],
        [
          "srcset",
          {
            policyAction: 6,
          },
        ],
      ]),
    ],
    [
      "VIDEO",
      new Map([
        [
          "src",
          {
            policyAction: 5,
          },
        ],
      ]),
    ],
    [
      "AUDIO",
      new Map([
        [
          "src",
          {
            policyAction: 5,
          },
        ],
      ]),
    ],
  ];
  ALLOWED_GLOBAL_ATTRIBUTES =
    "title aria-atomic aria-autocomplete aria-busy aria-checked aria-current aria-disabled aria-dropeffect aria-expanded aria-haspopup aria-hidden aria-invalid aria-label aria-level aria-live aria-multiline aria-multiselectable aria-orientation aria-posinset aria-pressed aria-readonly aria-relevant aria-required aria-selected aria-setsize aria-sort aria-valuemax aria-valuemin aria-valuenow aria-valuetext alt align autocapitalize autocomplete autocorrect autofocus autoplay bgcolor border cellpadding cellspacing checked cite color cols colspan controls controlslist coords crossorigin datetime disabled download draggable enctype face formenctype frameborder height hreflang hidden inert ismap label lang loop max maxlength media minlength min multiple muted nonce open playsinline placeholder preload rel required reversed role rows rowspan selected shape size sizes slot span spellcheck start step summary translate type usemap valign value width wrap itemscope itemtype itemid itemprop itemref".split(
      " "
    );
  GLOBAL_ATTRIBUTE_POLICIES = [
    [
      "dir",
      {
        policyAction: 3,
        conditions: new Map([["dir", new Set(["auto", "ltr", "rtl"])]]),
      },
    ],
    [
      "async",
      {
        policyAction: 3,
        conditions: new Map([["async", new Set(["async"])]]),
      },
    ],
    [
      "loading",
      {
        policyAction: 3,
        conditions: new Map([["loading", new Set(["eager", "lazy"])]]),
      },
    ],
    [
      "poster",
      {
        policyAction: 5,
      },
    ],
    [
      "target",
      {
        policyAction: 3,
        conditions: new Map([["target", new Set(["_self", "_blank"])]]),
      },
    ],
  ];
  JSC$7842_sanitizerTable = new SanitizerTable(
    new Set(ALLOWED_ELEMENTS),
    new Map(ELEMENT_POLICIES),
    new Set(ALLOWED_GLOBAL_ATTRIBUTES),
    new Map(GLOBAL_ATTRIBUTE_POLICIES)
  );
  sanitizerTable = new SanitizerTable(
    new Set(ALLOWED_ELEMENTS.concat(["BUTTON", "INPUT"])),
    new Map(ELEMENT_POLICIES),
    new Set(ALLOWED_GLOBAL_ATTRIBUTES.concat(["class", "id", "name"])),
    new Map(
      GLOBAL_ATTRIBUTE_POLICIES.concat([
        [
          "style",
          {
            policyAction: 1,
          },
        ],
      ])
    )
  );
  sanitizerTable2 = new SanitizerTable(
    new Set(ALLOWED_ELEMENTS.concat("STYLE TITLE INPUT TEXTAREA BUTTON LABEL".split(" "))),
    new Map(ELEMENT_POLICIES),
    new Set(
      ALLOWED_GLOBAL_ATTRIBUTES.concat(["class", "id", "tabindex", "contenteditable", "name"])
    ),
    new Map(
      GLOBAL_ATTRIBUTE_POLICIES.concat([
        [
          "style",
          {
            policyAction: 1,
          },
        ],
      ])
    ),
    new Set(["data-", "aria-"])
  );
  HtmlSanitizerImpl = class {
    constructor(
      JSC$7839_sanitizerTable,
      styleElementSanitizer,
      styleAttributeSanitizer,
      JSC$7839_resourceUrlPolicy,
      JSC$7839_navigationUrlPolicy
    ) {
      this.JSC$7839_sanitizerTable = JSC$7839_sanitizerTable;
      this.styleElementSanitizer = styleElementSanitizer;
      this.styleAttributeSanitizer = styleAttributeSanitizer;
      this.JSC$7839_resourceUrlPolicy = JSC$7839_resourceUrlPolicy;
      this.JSC$7839_navigationUrlPolicy = JSC$7839_navigationUrlPolicy;
      this.changes = [];
    }
    sanitize(html) {
      var hTMLDocument = document.implementation.createHTMLDocument("");
      return serializeFragmentToHtml(
        sanitizeHtmlInternal(this, html, hTMLDocument),
        hTMLDocument.body
      );
    }
    createTextNode(text) {
      return document.createTextNode(text);
    }
  };
  defaultHtmlSanitizer = new HtmlSanitizerImpl(JSC$7842_sanitizerTable);
  htmlSanitizerImpl = new HtmlSanitizerImpl(sanitizerTable);
  htmlSanitizerImpl2 = new HtmlSanitizerImpl(sanitizerTable2);
  HtmlSanitizerBuilderBase = class {
    constructor() {
      this.calledBuild = false;
      this.JSC$7842_sanitizerTable = JSC$7842_sanitizerTable;
    }
  };
  HtmlSanitizerBuilder = class extends HtmlSanitizerBuilderBase {
    build() {
      if (this.calledBuild) throw Error("this sanitizer has already called build");
      this.calledBuild = true;
      return new HtmlSanitizerImpl(
        this.JSC$7842_sanitizerTable,
        undefined,
        undefined,
        this.JSC$7842_resourceUrlPolicy,
        this.JSC$7842_navigationUrlPolicy
      );
    }
  };
  URL_BEFORE_FRAGMENT_REGEX = /[^#]*/;
  DEFAULT_SAMPLING_RATES = {
    0: 1,
    1: 1,
  };
  DEFAULT_HEARTBEAT_RATES = {
    0: 0.1,
    1: 0.1,
  };
  exportPath("safevalues_raw.safeAttrPrefix", safeAttrPrefix);
  exportPath("safevalues_raw.htmlFragment", htmlFragment);
  exportPath("safevalues_raw.svgFragment", function (templateStrings) {
    var elementNS = document.createElementNS("http://www.w3.org/2000/svg", "svg"),
      range = document.createRange();
    range.selectNodeContents(elementNS);
    return range.createContextualFragment(unwrapHtml(createHtmlInternal(templateStrings[0])));
  });
  exportPath("safevalues_raw.concatHtmls", concatHtmls);
  exportPath("safevalues_raw.doctypeHtml", doctypeHtml);
  exportPath("safevalues_raw.htmlEscape", htmlEscape);
  exportPath("safevalues_raw.joinHtmls", joinHtmls);
  exportPath("safevalues_raw.scriptToHtml", scriptToHtml);
  exportPath("safevalues_raw.scriptUrlToHtml", function (src, options) {
    src = unwrapResourceUrl(src).toString();
    src = `<script src="${htmlEscapeToString(src)}"`;
    if (options?.async) {
      src += " async";
    }
    if (options?.attributionSrc !== undefined) {
      src += ` attributionsrc="${htmlEscapeToString(options.attributionSrc)}"`;
    }
    if (options?.customElement) {
      src += ` custom-element="${htmlEscapeToString(options.customElement)}"`;
    }
    if (options?.defer) {
      src += " defer";
    }
    if (options?.id) {
      src += ` id="${htmlEscapeToString(options.id)}"`;
    }
    if (options?.nonce) {
      src += ` nonce="${htmlEscapeToString(options.nonce)}"`;
    }
    if (options?.type) {
      src += ` type="${htmlEscapeToString(options.type)}"`;
    }
    if (options?.crossorigin) {
      src += ` crossorigin="${htmlEscapeToString(options.crossorigin)}"`;
    }
    return createHtmlInternal(src + ">\x3c/script>");
  });
  exportPath("safevalues_raw.sanitizeHtml", function (html) {
    return defaultHtmlSanitizer.sanitize(html);
  });
  exportPath("safevalues_raw.sanitizeHtmlAssertUnchanged", sanitizeHtmlAssertUnchanged);
  exportPath("safevalues_raw.sanitizeHtmlToFragment", sanitizeHtmlToFragment);
  exportPath("safevalues_raw.HtmlSanitizerBuilder", HtmlSanitizerBuilder);
  exportPath("safevalues_raw.appendParams", appendParams);
  exportPath("safevalues_raw.replaceParams", function (url, params) {
    url = splitResourceUrl(unwrapResourceUrl(url).toString());
    return buildResourceUrlWithParams(url.urlPath, "", url.fragment, params);
  });
  exportPath("safevalues_raw.appendPathSegment", appendPathSegment);
  exportPath("safevalues_raw.objectUrlFromScript", function (script) {
    script = unwrapScript(script).toString();
    return createResourceUrl(
      URL.createObjectURL(
        new Blob([script], {
          type: "text/javascript",
        })
      )
    );
  });
  exportPath("safevalues_raw.replaceFragment", function (url, fragment) {
    url = unwrapResourceUrl(url).toString();
    return createResourceUrl(
      URL_BEFORE_FRAGMENT_REGEX.exec(url)[0] + (fragment.trim() ? "#" + fragment : "")
    );
  });
  exportPath("safevalues_raw.toAbsoluteResourceUrl", function (url) {
    url = unwrapResourceUrl(url).toString();
    url = new URL(url, window.document.baseURI);
    return createResourceUrl(url.toString());
  });
  exportPath("safevalues_raw.trustedResourceUrl", trustedResourceUrl);
  exportPath("safevalues_raw.concatScripts", function (scripts) {
    return createScript(scripts.map(unwrapScript).join(""));
  });
  exportPath("safevalues_raw.safeScript", function (templateStrings) {
    return createScript(templateStrings.join(""));
  });
  exportPath("safevalues_raw.safeScriptWithArgs", safeScriptWithArgs);
  exportPath("safevalues_raw.valueAsScript", valueAsScript);
  exportPath("safevalues_raw.concatStyleSheets", concatStyleSheets);
  exportPath("safevalues_raw.safeStyleSheet", function (templateStrings, ...values) {
    var styleSheet = "";
    for (let d = 0; d < templateStrings.length; d++) {
      styleSheet += templateStrings[d];
      if (d < values.length) styleSheet += unwrapStyleSheet(values[d]);
    }
    return createStyleSheetInternal(styleSheet);
  });
  exportPath("safevalues_raw.addJavaScriptUrlSanitizationCallback", function (callback) {
    if (jsUrlSanitizationCallbacks.indexOf(callback) === -1) {
      jsUrlSanitizationCallbacks.push(callback);
    }
    __S.qsa = (url) => {
      jsUrlSanitizationCallbacks.forEach((item) => {
        item(url);
      });
    };
  });
  exportPath("safevalues_raw.objectUrlFromSafeSource", objectUrlFromSafeSource);
  exportPath("safevalues_raw.removeJavaScriptUrlSanitizationCallback", function (callback) {
    callback = jsUrlSanitizationCallbacks.indexOf(callback);
    if (callback !== -1) {
      jsUrlSanitizationCallbacks.splice(callback, 1);
    }
  });
  exportPath("safevalues_raw.safeUrl", function (templateStrings, ...values) {
    var parts = [templateStrings[0]];
    for (let d = 0; d < values.length; d++) {
      parts.push(String(values[d]));
      parts.push(templateStrings[d + 1]);
    }
    return createUrlInternal(parts.join(""));
  });
  exportPath("safevalues_raw.SanitizableUrlScheme", SanitizableUrlScheme);
  exportPath("safevalues_raw.sanitizeUrl", sanitizeUrl);
  exportPath("safevalues_raw.trySanitizeUrl", trySanitizeUrl);
  exportPath("safevalues_raw.SafeAttributePrefix", SafeAttributePrefix);
  exportPath("safevalues_raw.unwrapAttributePrefix", unwrapAttributePrefix);
  exportPath("safevalues_raw.EMPTY_HTML", safeHtml);
  exportPath("safevalues_raw.isHtml", isHtml);
  exportPath("safevalues_raw.SafeHtml", SafeHtml);
  exportPath("safevalues_raw.unwrapHtml", unwrapHtml);
  exportPath("safevalues_raw.isResourceUrl", isResourceUrl);
  exportPath("safevalues_raw.TrustedResourceUrl", TrustedResourceUrl);
  exportPath("safevalues_raw.unwrapResourceUrl", unwrapResourceUrl);
  exportPath("safevalues_raw.EMPTY_SCRIPT", vm);
  exportPath("safevalues_raw.isScript", isScript);
  exportPath("safevalues_raw.SafeScript", SafeScript);
  exportPath("safevalues_raw.unwrapScript", unwrapScript);
  exportPath("safevalues_raw.isStyleSheet", isStyleSheet);
  exportPath("safevalues_raw.SafeStyleSheet", SafeStyleSheet);
  exportPath("safevalues_raw.unwrapStyleSheet", unwrapStyleSheet);
  exportPath("safevalues_raw.ABOUT_BLANK", urlInternal);
  exportPath("safevalues_raw.INNOCUOUS_URL", INNOCUOUS_URL);
  exportPath("safevalues_raw.isUrl", isUrl);
  exportPath("safevalues_raw.SafeUrl", SafeUrl);
  exportPath("safevalues_raw.unwrapUrl", unwrapUrl);
  exportPath("safevalues_raw.reportOnlyHtmlPassthrough", reportOnlyHtmlPassthrough);
  exportPath("safevalues_raw.HtmlFormatter", HtmlFormatter);
  exportPath("safevalues_raw.createHtml", function (tagName, attributes, content) {
    verifyTagName(tagName);
    var html = `<${tagName}`;
    if (attributes) {
      html += serializeSafeAttributes(attributes);
    }
    if (!Array.isArray(content)) {
      content = content === undefined ? [] : [content];
    }
    if (VOID_TAG_NAMES.indexOf(tagName.toUpperCase()) !== -1) {
      html += ">";
    } else {
      attributes = concatHtmls(
        content.map((item) => (isHtml(item) ? item : htmlEscape(String(item))))
      );
      html += ">" + attributes.toString() + "</" + tagName + ">";
    }
    return createHtmlInternal(html);
  });
  exportPath("safevalues_raw.styleSheetToHtml", function (styleSheet, attributes) {
    var attrsCopy = {};
    if (attributes) {
      let keys = Object.keys(attributes);
      for (let f = 0; f < keys.length; f++) {
        let key = keys[f];
        if (key.toLowerCase() === "type") throw Error("");
        attrsCopy[key] = attributes[key];
      }
    }
    attrsCopy.type = "text/css";
    attributes = serializeSafeAttributes(attrsCopy);
    if (Array.isArray(styleSheet)) {
      styleSheet = concatStyleSheets(styleSheet);
    }
    styleSheet = unwrapStyleSheet(styleSheet);
    return createHtmlInternal(`<style ${attributes}>${styleSheet}\x3c/style>`);
  });
  exportPath("safevalues_raw.safeStyleRule", safeStyleRule);
  exportPath("safevalues_raw.dom.setAnchorHref", setAnchorHref);
  exportPath("safevalues_raw.dom.setAnchorHref", setAnchorHref);
  exportPath("safevalues_raw.dom.setAreaHref", setAreaHref);
  exportPath("safevalues_raw.dom.setBaseHref", setBaseHref);
  exportPath("safevalues_raw.dom.setButtonFormaction", setButtonFormaction);
  exportPath(
    "safevalues_raw.dom.buildPrefixedAttributeSetter",
    function (prefix, ...otherPrefixes) {
      var prefixes = [prefix, ...otherPrefixes];
      return (element, attrName, value) => {
        setElementPrefixedAttribute(prefixes, element, attrName, value);
      };
    }
  );
  exportPath("safevalues_raw.dom.elementInsertAdjacentHtml", function (element, position, html) {
    var targetElement =
      position === "beforebegin" || position === "afterend" ? element.parentElement : element;
    if (targetElement !== null) {
      throwIfScriptOrStyle(targetElement);
    }
    element.insertAdjacentHTML(position, unwrapHtml(html));
  });
  exportPath("safevalues_raw.dom.setElementAttribute", setElementAttribute);
  exportPath("safevalues_raw.dom.setElementInnerHtml", function (element, html) {
    if (element.nodeType === 1) {
      throwIfScriptOrStyle(element);
    }
    element.innerHTML = unwrapHtml(html);
  });
  exportPath("safevalues_raw.dom.setElementOuterHtml", function (element, html) {
    var parentElement = element.parentElement;
    if (parentElement !== null) {
      throwIfScriptOrStyle(parentElement);
    }
    element.outerHTML = unwrapHtml(html);
  });
  exportPath("safevalues_raw.dom.setElementPrefixedAttribute", setElementPrefixedAttribute);
  exportPath("safevalues_raw.dom.setEmbedSrc", setEmbedSrc);
  exportPath("safevalues_raw.dom.setFormAction", setFormAction);
  exportPath("safevalues_raw.dom.IframeIntent", IframeIntent);
  exportPath(
    "safevalues_raw.dom.TypeCannotBeUsedWithIframeIntentError",
    TypeCannotBeUsedWithIframeIntentError
  );
  exportPath("safevalues_raw.dom.setIframeSrc", setIframeSrc);
  exportPath("safevalues_raw.dom.setIframeSrcWithIntent", setIframeSrcWithIntent);
  exportPath("safevalues_raw.dom.setIframeSrcdoc", setIframeSrcdoc);
  exportPath("safevalues_raw.dom.setIframeSrcdocWithIntent", setIframeSrcdocWithIntent);
  exportPath("safevalues_raw.dom.setInputFormaction", setInputFormaction);
  exportPath("safevalues_raw.dom.setLinkHrefAndRel", setLinkHrefAndRel);
  exportPath(
    "safevalues_raw.dom.setLinkWithResourceUrlHrefAndRel",
    setLinkWithResourceUrlHrefAndRel
  );
  exportPath("safevalues_raw.dom.setObjectData", setObjectData);
  exportPath("safevalues_raw.dom.setScriptSrc", setScriptSrc);
  exportPath("safevalues_raw.dom.setScriptTextContent", function (scriptElement, script, options) {
    scriptElement.textContent = unwrapScript(script);
    if (!options?.omitNonce) {
      setNonceForScriptElement(scriptElement);
    }
  });
  exportPath("safevalues_raw.dom.setStyleTextContent", setStyleTextContent);
  exportPath("safevalues_raw.dom.setSvgAttribute", function (element, attrName, value) {
    var lowerAttrName = attrName.toLowerCase();
    if (
      DISALLOWED_SVG_ATTRIBUTES.indexOf(lowerAttrName) !== -1 ||
      lowerAttrName.indexOf("on") === 0
    )
      throw Error("");
    element.setAttribute(attrName, value);
  });
  exportPath("safevalues_raw.dom.setSvgUseHref", function (element, url) {
    var scheme = extractScheme(url);
    if (scheme !== "javascript:" && scheme !== "data:") {
      element.setAttribute("href", url);
    }
  });
  exportPath("safevalues_raw.dom.documentExecCommand", function (doc, command, value) {
    command = String(command);
    var resolvedValue = value;
    if (command.toLowerCase() === "inserthtml") {
      resolvedValue = unwrapHtml(value);
    }
    return doc.execCommand(command, false, resolvedValue);
  });
  exportPath("safevalues_raw.dom.documentExecCommandInsertHtml", function (doc, html) {
    return doc.execCommand("insertHTML", false, unwrapHtml(html));
  });
  exportPath("safevalues_raw.dom.documentWrite", function (doc, html) {
    doc.write(unwrapHtml(html));
  });
  exportPath("safevalues_raw.dom.domParserParseFromString", domParserParseFromString);
  exportPath("safevalues_raw.dom.domParserParseHtml", function (parser, html) {
    return domParserParseFromString(parser, html, "text/html");
  });
  exportPath("safevalues_raw.dom.domParserParseXml", function (parser, xml) {
    parser = domParserParseFromString(parser, createHtmlInternal(xml), "text/xml");
    xml = document.createNodeIterator(parser, NodeFilter.SHOW_ELEMENT);
    for (var node; (node = xml.nextNode());) {
      node = node.namespaceURI;
      if (
        node === "http://www.w3.org/1999/xhtml" ||
        node === "http://www.w3.org/2000/svg" ||
        node === "http://www.w3.org/1998/Math/MathML"
      )
        throw Error("unsafe XML");
    }
    return parser;
  });
  exportPath("safevalues_raw.dom.fetchResourceUrl", async function (url, init) {
    let response = await fetch(unwrapResourceUrl(url).toString(), init),
      mimeType = response.headers.get("Content-Type")?.split(";", 2)?.[0]?.toLowerCase();
    return {
      async html() {
        if (mimeType !== "text/html")
          throw new FetchContentTypeError(response.url, "SafeHtml", "text/html");
        let text = await response.text();
        return createHtmlInternal(text);
      },
      async script() {
        if (mimeType !== "text/javascript" && mimeType !== "application/javascript")
          throw new FetchContentTypeError(response.url, "SafeScript", "text/javascript");
        let text = await response.text();
        return createScript(text);
      },
      async styleSheet() {
        if (mimeType !== "text/css")
          throw new FetchContentTypeError(response.url, "SafeStyleSheet", "text/css");
        let text = await response.text();
        return createStyleSheetInternal(text);
      },
    };
  });
  exportPath("safevalues_raw.dom.globalEval", function (win, script) {
    script = unwrapScript(script);
    var result = win.eval(script);
    if (result === script) {
      result = win.eval(script.toString());
    }
    return result;
  });
  exportPath("safevalues_raw.dom.locationAssign", locationAssign);
  exportPath("safevalues_raw.dom.locationReplace", locationReplace);
  exportPath("safevalues_raw.dom.setLocationHref", setLocationHref);
  exportPath("safevalues_raw.dom.rangeCreateContextualFragment", rangeCreateContextualFragment);
  exportPath(
    "safevalues_raw.dom.serviceWorkerContainerRegister",
    function (container, scriptUrl, options) {
      return container.register(unwrapResourceUrl(scriptUrl), options);
    }
  );
  exportPath("safevalues_raw.dom.objectUrlFromSafeSource", objectUrlFromSafeSource2);
  exportPath("safevalues_raw.dom.getScriptNonce", getScriptNonce);
  exportPath("safevalues_raw.dom.getStyleNonce", function (doc) {
    return getNonceFor("style", doc);
  });
  exportPath("safevalues_raw.dom.windowOpen", windowOpen);
  exportPath("safevalues_raw.dom.createWorker", createWorker);
  exportPath("safevalues_raw.dom.createSharedWorker", function (scriptUrl, options) {
    return new SharedWorker(unwrapResourceUrl(scriptUrl), options);
  });
  exportPath("safevalues_raw.dom.workerGlobalScopeImportScripts", function (workerScope, ...urls) {
    workerScope.importScripts(...urls.map((item) => unwrapResourceUrl(item)));
  });
  exportPath("safevalues_raw.restricted.legacy.legacyUnsafeHtml", function (value, options) {
    value = coerceNullishToString(value);
    return createHtmlInternal(reportOnlyHtmlPassthrough(value, options));
  });
  exportPath("safevalues_raw.restricted.legacy.legacyUnsafeScript", function (value) {
    value = coerceNullishToString(value);
    return createScript(value);
  });
  exportPath("safevalues_raw.restricted.legacy.legacyUnsafeResourceUrl", function (value) {
    value = coerceNullishToString(value);
    return createResourceUrl(value);
  });
  exportPath("safevalues_raw.restricted.legacy.legacyUnsafeStyleSheet", function (value) {
    value = coerceNullishToString(value);
    return createStyleSheetInternal(value);
  });
  exportPath("safevalues_raw.restricted.legacy.superLenientlySanitizeHtml", function (html) {
    return htmlSanitizerImpl2.sanitize(html);
  });
  exportPath("safevalues_raw.restricted.reviewed.htmlSafeByReview", function (html) {
    return createHtmlInternal(html);
  });
  exportPath("safevalues_raw.restricted.reviewed.scriptSafeByReview", function (script) {
    return createScript(script);
  });
  exportPath("safevalues_raw.restricted.reviewed.resourceUrlSafeByReview", function (url) {
    return createResourceUrl(url);
  });
  exportPath(
    "safevalues_raw.restricted.reviewed.styleSheetSafeByReview",
    styleSheetSafeByReview
  ); /*
                                                                        Copyright Meta Platforms, Inc. and affiliates.
                                                                        SPDX-License-Identifier: MIT
                                                                        React
                                                                        react-dom.development.js
                                                                        Copyright (c) Facebook, Inc. and its affiliates.
                                                                        This source code is licensed under the MIT license found in the
                                                                        LICENSE file in the root directory of this source tree.
                                                                        Modernizr 3.0.0pre (Custom Build) | MIT
                                                                        React
                                                                        react-dom.production.min.js
                                                                        Copyright (c) Facebook, Inc. and its affiliates.
                                                                        This source code is licensed under the MIT license found in the
                                                                        LICENSE file in the root directory of this source tree.
                                                                        */
  scrollIntoViewIfNeeded2 = (element) => {
    var menu = element.closest("#typeahead-menu");
    if (menu) {
      var boundingClientRect = menu.getBoundingClientRect();
      if (boundingClientRect.top + boundingClientRect.height > window.innerHeight) {
        menu.scrollIntoView({
          block: "center",
        });
      }
      if (boundingClientRect.top < 0) {
        menu.scrollIntoView({
          block: "center",
        });
      }
      element.scrollIntoView({
        block: "nearest",
      });
    }
  };
}
