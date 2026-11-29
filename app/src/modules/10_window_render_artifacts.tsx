// @ts-nocheck
/*
 * Antigravity v2.34.0 — Pre-build ES Module (10_window_render_artifacts)
 * Description: Window config, render config, scroll container, artifacts context
 * Top-level functions: 437 | JSX elements: 172 | Exports: 225 | Imports from 8 modules
 */

import { React } from "../runtime/vendors";
import { __S } from "../runtime/sharedState";
import {
  normalizeSliceRange,
  codeiumCommonPb,
  clone,
  toBinary,
  create,
  TimestampSchema,
  fromBinary,
  equalityFn,
} from "./01_closure_runtime_and_contexts";
import { cortexPb } from "./03_protobuf_schemas_b";
import {
  createInitialAgentState,
  isAgentStateRunning,
  machine,
  createDeferred,
  analyticsEvents,
  getDiffGroupLabel,
  uiErrorIds,
  context,
  generateUuid,
  Emitter3,
  createActor,
  createEmptyTrajectorySlice,
  parseUri,
  geminiCoderTrajectoryPb,
  createFileUri,
  UriUtils,
  tryParseUri,
  getUriBasename,
  createAgentStateSession,
  fromJsonString,
  tryNormalizeUri,
  areUrisEqual,
  toFileUri,
  pathToFileUriString,
  sliceContainsLastStep,
  jetskiCortexPb,
} from "./04_protobuf_xstate_diff";
import {
  GetCascadeTrajectoryRequestSchema,
  DeleteAgentMessageRequestSchema,
  FulfillAgentBrowserRequestRequestSchema,
  CompleteMcpOAuthRequestSchema,
  SignOutPluginAuthProviderRequestSchema,
  createStaticObservable,
  DisconnectMcpOAuthRequestSchema,
  SetDefaultPluginAuthAccountRequestSchema,
  StartMcpOAuthSignInRequestSchema,
  SetPluginAuthAccountLabelRequestSchema,
  ResolveWorkspaceUrlPreviewRequestSchema,
  GetAllWorkflowsRequestSchema,
  StartPluginAuthSignInRequestSchema,
  SearchDriveFilesRequestSchema,
  GetAllRulesRequestSchema,
  DeleteSkillRequestSchema,
  GetChangelistStatusRequestSchema,
  RetrieveUserQuotaSummaryRequestSchema,
  GetCustomizationStatesRequestSchema,
  GetGerritChangeStatusRequestSchema,
  GetRemoteControlInfoRequestSchema,
  GetAllSkillsRequestSchema,
  GetGoogleChatLinkInfoRequestSchema,
  GetUserStatusRequestSchema,
  ListMcpResourcesRequestSchema,
  GetGitHubPullRequestsRequestSchema,
  GetRepoInfosRequestSchema,
  ListMcpPromptsRequestSchema,
  GetMarketplaceBundlesRequestSchema,
  GetMcpPromptRequestSchema,
  SearchMarketplaceRequestSchema,
  GetJJWorktreesRequestSchema,
  GetMcpAppResourceRequestSchema,
  GetMarketplaceFeaturedRequestSchema,
  CreateWorktreeRequestSchema,
  LaunchMcpAppRequestSchema,
  GetOnboardingPersonasRequestSchema,
  DARK_SEMANTIC_COLORS,
  GetBattleWorktreeDiffRequestSchema,
  CallMcpAppToolRequestSchema,
  GetMarketplaceCustomizationRequestSchema,
  DARK_CHART_COLORS,
  CreateCitcWorkspaceRequestSchema,
  SendActionToChatPanelRequestSchema,
  useFeatureManager,
  InstallCustomizationRequestSchema,
  LIGHT_SEMANTIC_COLORS,
  GetMendelFlagsRequestSchema,
  IncludeBundleMemberRequestSchema,
  LIGHT_CHART_COLORS,
  ConvertTrajectoryToMarkdownRequestSchema,
  GetTokenBaseRequestSchema,
  ImportProjectFromUrlRequestSchema,
  ValidateTerminalSetupScriptRequestSchema,
  WarmUpEnvironmentRequestSchema,
  CreateTrajectoryShareRequestSchema,
  GetTurnDiffRequestSchema,
  GetAvailableCascadePluginsRequestSchema,
  FetchAdminControlsRequestSchema,
  ProjectSettingsSchema,
  GetTrajectoryFileDiffsRequestSchema,
  ReadFileRequestSchema,
  JetboxWriteSummaryRequestSchema,
  GetHoverRequestSchema,
  shouldRetry,
  ProjectSchema,
  GetCodeActionDiffRequestSchema,
  ReadFileResponseSchema,
  JetboxDeleteSummaryRequestSchema,
  GetDefinitionRequestSchema,
  CheckDevToolsActivePortRequestSchema,
  JetboxSubscribeToSummariesResponseSchema,
  GetReferencesRequestSchema,
  isStateProvider,
  LoadSharedTrajectoryRequestSchema,
  WriteFileRequestSchema,
  SearchFilesRequestSchema,
  ListContextProvidersRequestSchema,
  StartCascadeRequestSchema,
  SearchConversationsRequestSchema,
  ResolveContextUriRequestSchema,
  isByoaEnabled,
  joinClassNames,
  ForkConversationRequestSchema,
  AgentBrowserWireResponseSchema,
  subscribeIsByoaChange,
  observeStateProvider,
  GetSlashCommandsRequestSchema,
  SendAgentMessageRequestSchema,
  SubscribeToAgentBrowserRequestsRequestSchema,
  UpdateAgentBrowserSubscriptionRequestSchema,
  GetTrajectoryTurnsRequestSchema,
  SetBrowserOpenConversationRequestSchema,
  GetVoiceCallDebugRequestSchema,
  GetChapterTitlesRequestSchema,
  RegisterInteractionRequestSchema,
  LanguageServerService,
  fetchFullCascadeTrajectory,
  CancelCascadeInvocationRequestSchema,
  getMendelExperimentProvider,
  ForceStopCascadeTreeRequestSchema,
  CancelCascadeStepsRequestSchema,
  ListPagesRequestSchema,
  SkipBrowserSubagentRequestSchema,
  getExperimentEnabledProvider,
  OpenUrlRequestSchema,
  FocusUserPageRequestSchema,
  DetectBattleModeAutoTriggerRequestSchema,
  isRemoteCustomizations,
  CaptureConsoleLogsRequestSchema,
  ListEnvironmentsRequestSchema,
  StartBattleModeRequestSchema,
  CaptureScreenshotRequestSchema,
  GetContribVariantsRequestSchema,
  Code,
  EndBattleModeRequestSchema,
  getIsExtensionView,
  GetAgentScriptsRequestSchema,
  EliminateBattleModeArmRequestSchema,
  SaveMediaAsArtifactRequestSchema,
  ListCustomizationPathsByFileRequestSchema,
  ConnectError,
  DeleteMediaArtifactRequestSchema,
  getRemoteControlBasePath,
  UpdateCustomizationPathsFileRequestSchema,
  SendUserCascadeMessageRequestSchema,
  RevertToCascadeStepRequestSchema,
  GetAllPluginsRequestSchema,
  CreateMagicProjectRequestSchema,
  StatUriRequestSchema,
  GetRevertPreviewRequestSchema,
  GetPermissionSettingsRequestSchema,
  HandleCascadeUserInteractionRequestSchema,
  GetPluginRequestSchema,
  UpdatePermissionSettingsRequestSchema,
  DeleteCascadeTrajectoryRequestSchema,
  ResolveCommandPluginRequestSchema,
  ListResourceProvidersRequestSchema,
  GetBuildWithGooglePluginsRequestSchema,
  ListAvailableResourcesRequestSchema,
  FileSystemError,
  UpdateConversationAnnotationsRequestSchema,
  DownloadBuildWithGooglePluginRequestSchema,
  ListRemotePluginsRequestSchema,
  isVmNotRunningError,
  RefreshMcpServersRequestSchema,
  DeletePluginRequestSchema,
  DisconnectRemotePluginRequestSchema,
  ObservableState,
  SearchContextRequestSchema,
  ToggleMcpServerRequestSchema,
  ListPluginAuthProvidersRequestSchema,
  GenerateEnvironmentNameRequestSchema,
  GetMcpServerStatesRequestSchema,
  SignInPluginAuthProviderRequestSchema,
} from "./05_connectrpc_services";
import {
  isSandboxSupported,
  sanitizeUrl,
  createAskQuestionDraftsMap,
  setIframeSrcdoc,
  ClickableDiv,
  selectCurrentAuthState,
  setScriptSrc,
  ReactReduxContext,
  useStore,
  useDispatch,
  useSelector,
  useObservableSelector,
  objectUrlFromSafeSource2,
  formatErrorMessage,
  SettingsContext,
  openUrlInNewTab,
  announceToScreenReader,
  skipToken,
  useObservableStateAndPush,
  FileSystemProvidersContext,
  AgentWindowConfigurationContext,
  updateArtifactComments,
  isDev,
  selectArtifactComments,
} from "./06_redux_settings_zod";
import {
  SymbolIcon,
  getGoogleProductIconUri,
  renderIconFromUri,
  fnv1aHash,
  parseGoogleChatUrl,
  normalizeChatOrExternalHref,
  formatGerritChangeLabel,
  parseGitHubPrUrl,
  parseGerritChangeUrl,
  resolveHref,
  formatLineRangeFragment,
  safeScriptWithArgs,
  toZeroBasedLine,
  isTextBlockScopeWithLabel,
  isImageDataUrl,
  getMcpAppNameFromScopeItem,
  htmlFragment,
  parseSideQuestionScopeItem,
  scriptToHtml,
  concatHtmls,
  doctypeHtml,
  serializeFragmentToHtml,
  isRemoteArtifactUri,
  isHttpUrl,
  buildWebpageCommentSelections,
  trustedResourceUrl,
  appendParams,
} from "./07_icons_and_svg_primitives";
import {
  actionCreator3,
  dirname,
  LoadingSpinner,
  LogoComponent,
  LogoComponent2,
  LogoComponent3,
  TerminalSquareIcon,
  LogoComponent5,
  LogoComponent6,
  useGetGoogleChatLinkInfoQuery,
  matchesConversationId,
  useGetGerritChangeStatusQuery,
  useUserEmail,
  AUDIO_VIDEO_EXT_REGEX,
  AgentServiceContext,
  useAnalyticsService,
  useRecordError,
  Limiter,
  DeferredPromise,
  selectColorThemeMode,
  createInputDraftsMap,
  isGitHubAuthRequired,
  useGitHubPrStatus,
  useAgentServiceContext,
  pluginConnectionsApi,
} from "./08_ui_primitives_floating_date";
import {
  VerticalScrollFade,
  DelegatedTooltipHost,
  getUrlHostname2,
  Button,
  useBuildBindings,
  GitHubPrHoverContent,
  HoverPreviewPopover,
  ContextMenu,
  IconPill,
  LinkWrapper,
  ReviewStateIcon,
  GoogleChatHoverPreview,
  GerritReviewStateIcon,
  CodeReviewHoverPreview,
  CompactTooltipBaseUi,
  GitHubPrHoverPreview,
  CortexStepHandlerContext,
  AsyncGoogleChatHoverPreview,
  useCortexStepHandler,
  isBrowserToolsEnabled,
  useContextMenuSystem,
  ConversationViewDragTint,
  hasHttpProtocol,
  InputCardDragHighlight,
  isPlainLeftClick,
  ShiftKeyBadge,
  updateCodeFenceState,
  BrowserPaneContext,
  useLinkOpenPolicy,
  TooltipWrapper,
  WrapInlineContext,
  CompactTooltipRegistryContext,
  useDisposableEmitter,
  copyTextToClipboard,
  formatGoogleChatLinkSummary,
  splitInlineCodeSpans,
  parseStrictInt,
  nextLinkOpenGeneration,
} from "./09_agent_state_and_modals";
export let AgentWindowConfigProvider;
export let useClaimScrollContainer;
export let ScrollContainerProvider;
export let ArtifactCascadeContext;
export let RenderConfigProvider;
export let ContextScopeItemPill;
export let FileLinkPill;
export let ClearScrollClaimProvider;
export let PreWrapCode;
export let ArtifactServiceProvider;
export let ArtifactsViewProvider;
export let InputBoxProvider;
export let GoogleDriveFileIcon;
export let AdminSettingsPolicyProvider;
export let CommentCountPill;
export let useLogEvent;
export let useLogObservabilityData;
export let ImageUploadDragOverlay;
export let useLogClickEvent;
export let ScopeItemMetadataContext;
export let RecitationCitationPill;
export let useOptimisticTrajectory;
export let useOptimisticTrajectorySelector;
export let URI_SCHEME_REGEX2;
export let useApplyOptimisticRemoveQueuedMessage;
export let useResolveAgentMsgId;
export let UrlPolicyCurrentUrlError;
export let defaultMarkdownUrlTransform;
export let createCopyMenuItem;
export let RootCopyContextMenu;
export let selectionOverrideRegistry;
export let networkRequestFallbackSeqMap;
export let CssVariablesProvider;
export let DEFAULT_PERMISSION_PRESETS;
export let AGENT_BROWSER_FATAL_ERROR_REGEX;
export let BLOCKING_SURFACE_ERROR_REGEX;
export let generateUuid2;
export let BOT_CHECK_REGEX;
export let useStableUuid;
export let DEFAULT_TAB_CURSOR_STATE;
export let COMPLIANCE_SURFACE_REGEX;
export let LOCATOR_QUERY_METHODS;
export let AgentBrowserError;
export let permissionPresets;
export let ReactMarkdown;
export let useSandboxSupport;
export let usePermissionPresets;
export let BROWSING_WAYPOINT_COORDS;
export let useOpenUrlHandlers;
export let EMPTY_STEP_INTENTS;
export let AgentWindowConfigContext;
export let WebviewTabAdapter;
export let InputBoxContext;
export let PageAgentClient;
export let useArtifactsViewContext;
export let useRenderConfig;
export let useScrollContainer;
export let LsAuthService;
export let PASSIVE_BROWSER_ACTIONS;
export let snapshot2;
export let useLogShortcutEvent;
export let ScrollContainerContext;
export let useLogPaletteEvent;
export let BROWSING_CURSOR_ACTIONS;
export let ScrollContainerClaimContext;
export let useLogDragEvent;
export let NAVIGATION_CURSOR_ACTIONS;
let scrollToQuoteCallbacks;
let SVG_VIEWBOX_ATTR_REGEX;
let RenderConfigContext;
let ELECTRON_KEY_CODE_MAP;
let SAFE_CONVERSATION_ID_REGEX;
let CommentTooltipItem;
let DEFAULT_INPUT_BOX_CONTEXT;
let FUNCTION_COVERAGE_ARRAY_REGEX;
let CommentsTooltipContent;
let OptimisticUserMessageEffect;
let ContextScopeItemPillInner;
let attributeFilter;
let URL_BINDING_SNAPSHOT_METHODS;
let EMPTY_OPTIMISTIC_TRAJECTORY_STATE;
let DEFAULT_DRAG_TINT_STYLE;
let EMPTY_OPTIMISTIC_ENTRY;
let nextSandboxWorkerId;
let decodedPendingMessageCache;
let useOpenUri;
let OptimisticTrajectoryContext;
let createEmptyAgentStateObservable;
let fileContentCache;
let STRIPPED_CLIPBOARD_STYLE_PROPS;
let SubframePageAgentRouter;
let inFlightResourceLoads;
let useOptimisticTrajectoryEntry;
let BrowserDriverError;
let weakSet6;
let BUILTIN_PRODUCT_URI_SCHEMES;
let SkillScopeTooltipContent;
let FOCUS_ON_SHADOW_HOST_SCRIPT;
let nextBrowserAnchorId;
let vmNotRunningRetryCallbacks;
let INTERNAL_FILE_URI_SCHEMES;
let WorkflowScopePill;
let FOCUS_IN_CROSS_ORIGIN_FRAME_SCRIPT;
let BLOCKED_URI_SCHEMES;
let resourceLoadLimiter;
let PROTECTED_IDP_HOST_PATTERNS;
let RESOURCE_LOAD_RETRY_DELAYS_MS;
let AsyncPushQueue;
let PUBLIC_IDP_DOCS_HOSTS;
let pendingReadRetryWaitCancels;
let PAYMENT_PROVIDER_HOSTS;
let handleDocumentCopyEvent;
let THEME_CSS_VAR_NAMES;
let WEBVIEW_GUEST_EVENTS;
let PROTECTED_INTERNAL_HOSTS;
let webviewFullscreenHandlers;
let browserHoleAncestorsByDoc;
let KEY_DESCRIPTOR_MAP;
let FRAME_ARIA_REF_REGEX;
let SENSITIVE_QUERY_PARAM_REGEX;
let DARK_THEME_CSS_VARS;
let YAML_FRAME_SLOT_REGEX;
let SENSITIVE_HTTP_HEADER_REGEX;
let documentDispatchStateMap;
let LIGHT_THEME_CSS_VARS;
let LEGACY_FRAME_SLOT_REGEX;
let SENSITIVE_KEY_TOKEN_REGEX;
let INLINE_CODE_PLACEHOLDER_REGEX;
let DARK_THEME_VAR_SIGNATURES;
let MULTI_LABEL_PUBLIC_SUFFIXES;
let AUTH_SCHEME_TOKEN_REGEX;
let pageFacadeLoadPromise;
let CCTLD_SECOND_LEVEL_LABELS;
let GOOGLE_OAUTH_TOKEN_REGEX;
let ISOLATED_HOSTING_SUFFIXES;
let documentKeyInputStateMap;
let JWT_TOKEN_REGEX;
let workerSandboxIframe;
let CssVariablesStore;
let workerSandboxWindowPromise;
let UNTRUSTED_DELIMITER_TAG_REGEX;
let INITIAL_FILE_CHANGE_NONCE;
let CssVariablesContext;
let NON_TEXT_INPUT_TYPES;
let WebviewPool;
let pageAgentBundlePromise;
let SVG_FIXED_SIZE_ATTR_REGEX;
let ELECTRON_MOUSE_EVENT_MAP;
let webviewPoolInstance;
let SVG_ROOT_OPEN_TAG_REGEX;
let ALL_PERMISSION_PRESET_ORDER;
let UNPREFIXED_ARIA_REF_REGEX;
let textEncoder;
let VALID_CSS_CURSORS;
let SCHEMA_HINT_IGNORED_KEYS;
let AuthBroadcastSync;
let DebugLoggerContext;
let SubframeLocatorRouter;
let copyListenerRefCounts;
let CONTROL_AND_FORMAT_CHAR_REGEX;
let ANY_CONTROL_OR_FORMAT_CHAR_REGEX;
let CONSOLE_UNTRUSTED_TAG_REGEX;
let LoginSessionTracker;
let ArtifactsViewContext;
let CONSOLE_LOG_URL_REGEX;
let LOGIN_WAIT_METRIC_MINUTES;
let OptimisticTrajectoryEntry;
let OptimisticTrajectoryRegistry;
let StartupAuthTracker;
let RemoveQueuedMessageEffect;
let HighStakesApprovalTracker;
let AuthLoginFlowTracker;
let MCP_SERVER_CONTAINER_KEYS;
let NETWORK_ERROR_SUBSTRINGS;
let RevertTrajectoryEffect;
let ADMIN_SETTING_POLICY_RULES;
let ALLOWED_WORKER_GLOBALS;
let AdminSettingsPolicyContext;
let OptimisticStepRunningEffect;
let REGEX_PREFIX_KEYWORDS;
let FrameRegistry;
let hasAgentState;
let BLOCK_PREFIX_KEYWORDS;
let ARIA_FRAME_SLOT_REGEX;
let CONTROL_HEADER_KEYWORDS;
let LEGACY_FRAME_SLOT_REGEX2;
let cachedHubWindowId;
let VAR_DECL_KEYWORDS;
let FOCUS_SENSITIVE_AGENT_METHODS;
let UID_ROUTED_PAGE_AGENT_METHODS;
export function classifyLinkTarget(target, options = {}) {
  if (target.startsWith("#")) return "anchor";
  var schemeMatch = URI_SCHEME_REGEX2.exec(target);
  if (!schemeMatch) return hasUriScheme(target) ? "blocked" : "file";
  var scheme = schemeMatch[0].slice(0, -1).toLowerCase();
  return scheme === "file" ||
    scheme === "vscode-remote" ||
    scheme === "cci" ||
    INTERNAL_FILE_URI_SCHEMES.has(scheme)
    ? "file"
    : BUILTIN_PRODUCT_URI_SCHEMES.has(scheme) ||
        options.productSchemes?.some((productScheme) => productScheme.toLowerCase() === scheme)
      ? "product"
      : scheme.length === 1
        ? options.lsIsWindows === false
          ? "blocked"
          : "file"
        : scheme === "http" || scheme === "https"
          ? "web"
          : BLOCKED_URI_SCHEMES.has(scheme)
            ? "blocked"
            : "external";
}
export function extractSidecarLinkTarget(href, uri) {
  href = href.split("#")[0].split("?").slice(1).join("?");
  return uri.authority + (uri.path || "") + (href ? `?${href}` : "");
}
function hasUriScheme(url) {
  var colonIndex = url.indexOf(":");
  if (colonIndex === -1) return false;
  url = url.search(/[/?#]/);
  return url === -1 || colonIndex < url;
}
export function createMarkdownUrlTransform(productSchemes = [], baseDirUri, lsIsWindows) {
  return (url, key, node) => {
    var trimmedUrl = url.trim();
    if (key === "src" && node?.tagName === "img" && /^data:/i.test(trimmedUrl)) return trimmedUrl;
    if ((key = baseDirUri))
      key =
        !url || url.startsWith("/") || url.startsWith("#") || url.startsWith("?")
          ? false
          : !hasUriScheme(url);
    if (key) {
      if ((node = tryParseUri(baseDirUri))) {
        trimmedUrl = url.search(/[?#]/);
        key = (trimmedUrl === -1 ? url : url.slice(0, trimmedUrl)).replace(/\\/g, "/");
        trimmedUrl = trimmedUrl === -1 ? "" : url.slice(trimmedUrl);
        key = UriUtils.joinPath(node, key).toString() + trimmedUrl;
      } else {
        key = url;
      }
    } else {
      key = url;
    }
    switch (
      classifyLinkTarget(key, {
        productSchemes: productSchemes,
        lsIsWindows: lsIsWindows,
      })
    ) {
      case "anchor":
        return url;
      case "file":
        url = tryParseUri(key);
        if (!url) return (0, ReactMarkdown.defaultUrlTransform)(key);
        if (isLocalOrInternalFileUri(url))
          return url
            .with({
              scheme: url.scheme.toLowerCase(),
            })
            .toString();
        if (key.toLowerCase().startsWith("cci:")) {
          if (key) {
            if ((url = key.match(/cci:(\d+):\/\/(.+):(\d+):(\d+)-(\d+):(\d+)/))) {
              let [, contextType, absoluteUri, startLine, startCol, endLine, endCol] = url;
              url =
                contextType === undefined ||
                absoluteUri === undefined ||
                startLine === undefined ||
                startCol === undefined ||
                endLine === undefined ||
                endCol === undefined
                  ? null
                  : {
                      contextType: parseStrictInt(contextType),
                      absoluteUri: absoluteUri,
                      startLine: parseStrictInt(startLine),
                      startCol: parseStrictInt(startCol),
                      endLine: parseStrictInt(endLine),
                      endCol: parseStrictInt(endCol),
                    };
            } else url = null;
          } else url = null;
          return url !== null
            ? ((key = formatLineRangeFragment(
                url.startLine,
                url.endLine,
                url.startCol,
                url.endCol
              )),
              `${tryParseUri(url.absoluteUri)?.toString() ?? url.absoluteUri}#${key}`)
            : (0, ReactMarkdown.defaultUrlTransform)(key);
        }
        return pathToFileUriString(key);
      case "product":
        return key;
      case "web":
        return (0, ReactMarkdown.defaultUrlTransform)(key);
      case "external":
        return key;
      case "blocked":
        return "";
    }
  };
}
export function isInternalFileUri(src) {
  src = typeof src === "string" ? tryParseUri(src) : src;
  return !(!src || !INTERNAL_FILE_URI_SCHEMES.has(src.scheme.toLowerCase()));
}
export function isLocalOrInternalFileUri(uri) {
  uri = typeof uri === "string" ? tryParseUri(uri) : uri;
  if (!uri) return false;
  uri = uri.scheme.toLowerCase();
  return uri === "file" || uri === "vscode-remote" || INTERNAL_FILE_URI_SCHEMES.has(uri);
}
function wrapMarkdownLinkTargetSpaces(text) {
  return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (match, label, target) =>
    target.includes(" ") && !target.trim().startsWith("<") ? `[${label}](<${target}>)` : match
  );
}
export function wrapMarkdownLinkSpaces(markdown) {
  if (!markdown.includes("](") || !markdown.includes(" ")) return markdown;
  var lines = markdown.split("\n");
  markdown = null;
  var outputLines = [];
  for (let line of lines) {
    lines = updateCodeFenceState(line, markdown);
    markdown = lines.openFence;
    if (lines.inFence) {
      outputLines.push(line);
      continue;
    }
    lines = splitInlineCodeSpans(line);
    if (lines.length === 1) {
      outputLines.push(wrapMarkdownLinkTargetSpaces(line));
      continue;
    }
    let codeSpans = [];
    lines = lines
      .map((item, index) => {
        if (index % 2 === 0) return item;
        index = codeSpans.length;
        codeSpans.push(item);
        return `\ue0c0${index}\ue0c1`;
      })
      .join("");
    let wrapped = wrapMarkdownLinkTargetSpaces(lines);
    outputLines.push(
      wrapped === lines
        ? line
        : wrapped.replace(
            INLINE_CODE_PLACEHOLDER_REGEX,
            (match, spanIndex) => codeSpans[Number(spanIndex)]
          )
    );
  }
  return outputLines.join("\n");
}
export function splitHeadAndTail(head) {
  var chars = Array.from(head);
  return chars.length <= 16
    ? {
        head: head,
        tail: "",
      }
    : {
        head: chars.slice(0, -16).join(""),
        tail: chars.slice(-16).join(""),
      };
}
export function isMarketplaceBundleRoute(route) {
  if (!route.startsWith("/customizations/marketplaces/")) return false;
  var [, segment, bundleId] = route.slice(29).split("/");
  return segment === "bundles" && !!bundleId;
}
export function isMarketplaceItemRoute(route) {
  return route.startsWith("/customizations/marketplaces/") && !isMarketplaceBundleRoute(route);
}
export function stripMarketplaceItemPrefix(itemId, marketplace = "google3") {
  var pluginPrefix = `${marketplace}/plugin/`;
  if (itemId.startsWith(pluginPrefix)) return itemId.slice(pluginPrefix.length);
  marketplace = `${marketplace}/skill/`;
  return itemId.startsWith(marketplace) ? itemId.slice(marketplace.length) : itemId;
}
export function formatCatalogItemId(item) {
  var marketplace = item.marketplace || "google3",
    isSkill = !!item.skillId && !item.pluginId;
  return (item = item.pluginId ?? item.skillId ?? "")
    ? marketplace === "google3" || item.startsWith(`${marketplace}/`)
      ? item
      : `${marketplace}/${isSkill ? "skill" : "plugin"}/${item}`
    : "";
}
export function isStandaloneRoute(route) {
  return (
    route === "/settings-standalone" || route === "/artifact" || route === "/terminal-standalone"
  );
}
export function useAgentWindowConfig() {
  var context = React.useContext(AgentWindowConfigContext);
  if (!context)
    throw Error("useAgentWindowConfig must be used within an AgentWindowConfigProvider");
  return context;
}
export function wrapWithAccountChooserUrl(url, userEmail) {
  return userEmail
    ? `https://accounts.google.com/AccountChooser?${new URLSearchParams([
        ["Email", userEmail],
        ["continue", url],
      ]).toString()}`
    : url;
}
function buildRemotePluginChooserUrl(companionOrigin, pluginId, userEmail) {
  pluginId = "/customizations/plugins/$pluginId".replace("$pluginId", encodeURIComponent(pluginId));
  return wrapWithAccountChooserUrl(`${companionOrigin}/remote${pluginId}`, userEmail);
}
export function useOpenPluginPage() {
  var isExternal = React.useContext(AgentWindowConfigContext)?.product.isGoogleInternal === false,
    isRemote = isRemoteCustomizations(useFeatureManager().get("customizations")),
    shouldUseCompanion = isExternal && !isRemote;
  isExternal = React.useContext(AgentServiceContext)?.getCompanionOrigin;
  var getCompanionOrigin = shouldUseCompanion ? isExternal : undefined,
    userEmail = useUserEmail(),
    { openUrlInSystemBrowser: openUrlInSystemBrowser } = useOpenUrlHandlers(),
    recordError = useRecordError(),
    dispatch = React.useContext(ReactReduxContext)?.store.dispatch,
    [companionOrigin, setCompanionOrigin] = React.useState();
  React.useEffect(() => {
    if (getCompanionOrigin) {
      var cancelled = false;
      getCompanionOrigin().then(
        (result) => {
          if (!cancelled) {
            setCompanionOrigin(result);
          }
        },
        () => {}
      );
      return () => {
        cancelled = true;
      };
    }
  }, [getCompanionOrigin]);
  return React.useCallback(
    (pluginId, fallbackUrl, webUrl) => {
      dispatch?.(actionCreator3());
      if (shouldUseCompanion && webUrl && classifyLinkTarget(webUrl) === "web") {
        openUrlInSystemBrowser(wrapWithAccountChooserUrl(webUrl, userEmail));
      } else {
        if (getCompanionOrigin) {
          if (companionOrigin !== undefined) {
            openUrlInSystemBrowser(
              companionOrigin
                ? buildRemotePluginChooserUrl(companionOrigin, pluginId, userEmail)
                : fallbackUrl
            );
          } else {
            getCompanionOrigin().then(
              (result) => {
                setCompanionOrigin(result);
                openUrlInSystemBrowser(
                  result ? buildRemotePluginChooserUrl(result, pluginId, userEmail) : fallbackUrl
                );
              },
              (error) => {
                recordError(uiErrorIds.PLUGIN_OPEN_PAGE_FAILED, error);
                openUrlInSystemBrowser(fallbackUrl);
              }
            );
          }
        } else {
          openUrlInSystemBrowser(fallbackUrl);
        }
      }
    },
    [
      dispatch,
      shouldUseCompanion,
      getCompanionOrigin,
      companionOrigin,
      userEmail,
      openUrlInSystemBrowser,
      recordError,
    ]
  );
}
function postAuthBroadcastMessage(broadcaster, message) {
  try {
    broadcaster.channel?.postMessage(message);
  } catch (error) {
    broadcaster.recordError(uiErrorIds.AUTH_BROADCAST_FAILED, error);
  }
}
function invokeOnSuperseded(sessionTracker) {
  var onSuperseded = sessionTracker.onSuperseded;
  sessionTracker.onSuperseded = undefined;
  onSuperseded?.();
}
function clearLoginRpcId(sessionTracker, loginRpcId) {
  if (sessionTracker.loginRpcId === loginRpcId) {
    sessionTracker.loginRpcId = null;
  }
}
function resetAuthSessionTracker(sessionTracker) {
  invokeOnSuperseded(sessionTracker);
  sessionTracker.currentId++;
  sessionTracker.loginRpcId = null;
  sessionTracker.setSnapshot(snapshot2);
  return sessionTracker.currentId;
}
function getLoginModeName(mode) {
  return mode === 1 ? "loopback" : mode === 2 ? "authCode" : "none";
}
async function switchSessionToAuthCode(sessionTracker, openBrowser) {
  if (
    !sessionTracker.isLoginRpcInFlight ||
    typeof sessionTracker.lsClient.switchLoginToAuthCode !== "function"
  )
    return {
      snapshot: sessionTracker.snapshot,
    };
  let currentId = sessionTracker.currentId;
  sessionTracker.mutationEpoch++;
  try {
    let loginSession = await sessionTracker.lsClient.switchLoginToAuthCode({
      openBrowser: openBrowser,
    });
    if (!sessionTracker.isLoginRpcInFlight || sessionTracker.currentId !== currentId)
      return {
        snapshot: sessionTracker.snapshot,
      };
    sessionTracker.mutationEpoch++;
    let snapshot = {
      active: !!loginSession.active,
      authUrl: loginSession.authUrl ?? "",
      mode: getLoginModeName(loginSession.mode),
    };
    sessionTracker.setSnapshot(snapshot);
    return {
      snapshot: snapshot,
    };
  } catch (error) {
    undefined;
    return error instanceof ConnectError && error.code === 12
      ? {
          snapshot: sessionTracker.snapshot,
        }
      : {
          snapshot: sessionTracker.snapshot,
          error: error,
        };
  }
}
function isLoginSessionPollActive(sessionTracker, pollingId) {
  return (
    sessionTracker.currentId === pollingId &&
    sessionTracker.loginRpcId === pollingId &&
    sessionTracker.emitter._listeners.size > 0
  );
}
async function pollLoginSessionOnce(sessionTracker, pollingId) {
  try {
    let mutationEpoch = sessionTracker.mutationEpoch,
      loginSession = await sessionTracker.lsClient.getLoginSession({});
    if (!isLoginSessionPollActive(sessionTracker, pollingId)) return false;
    if (sessionTracker.mutationEpoch !== mutationEpoch)
      return !(
        sessionTracker.snapshot.mode === "authCode" && sessionTracker.snapshot.authUrl !== ""
      );
    let mode = getLoginModeName(loginSession.mode),
      authUrl = loginSession.authUrl ?? "";
    sessionTracker.setSnapshot({
      active: !!loginSession.active,
      authUrl: authUrl,
      mode: mode,
    });
    return !(mode === "authCode" && authUrl !== "");
  } catch (error) {
    undefined;
    return error instanceof ConnectError && error.code === 12
      ? false
      : isLoginSessionPollActive(sessionTracker, pollingId);
  }
}
function getConnectErrorCodeName(error) {
  return error instanceof ConnectError ? Code[error.code] : "non_connect_error";
}
function formatLoginSettledExtra(result) {
  switch (result.kind) {
    case "success":
    case "superseded":
      return {
        outcome: result.kind,
        failure_kind: "none",
        rpc_code: "none",
      };
    case "auth_error":
      return {
        outcome: result.kind,
        failure_kind: result.failureCase ?? "none",
        rpc_code: "none",
      };
    case "rpc_error":
      return {
        outcome: result.kind,
        failure_kind: "none",
        rpc_code: getConnectErrorCodeName(result.error),
      };
    default:
      return result;
  }
}
function logAuthLoginEvent(analyticsService, eventName, extra, durationMs) {
  try {
    let parts = Object.entries(extra).map(([key, value]) => `${key}=${value}`);
    if (durationMs !== undefined) {
      parts.push(`durationMs=${durationMs}`);
    }
    console.info(["[auth-login-ui]", eventName, ...parts].join(" "));
    analyticsService?.fireEvent(eventName, {
      extra: extra,
      durationMs: durationMs,
    });
  } catch {}
}
function getStartupAuthOutcome(startupAuth, authState) {
  switch (authState) {
    case "signedIn":
      return "signed_in";
    case "signedOut":
      return startupAuth.fallback
        ? startupAuth.fallback
        : startupAuth.hasToken === "unknown"
          ? "other"
          : startupAuth.hasToken === "no"
            ? "no_token"
            : "invalid";
    case "projectPicker":
    case "licensePicker":
      return "picker";
    case "validatingLogin":
    case "loginError":
      return "other";
    default:
      return authState;
  }
}
function hasNetworkErrorSubstring(message) {
  var lowerMessage = message.toLowerCase();
  return NETWORK_ERROR_SUBSTRINGS.some((item) => lowerMessage.includes(item));
}
function isTransientNetworkError(error) {
  if (error instanceof ConnectError && (error.code === 14 || error.code === 2 || error.code === 4))
    return true;
  error = error instanceof Error ? error.message : String(error);
  return (
    error.includes("Rpc failed due to xhr error") ||
    error.includes("Failed to fetch") ||
    error.includes("NetworkError") ||
    error.includes("Precondition check failed") ||
    error.includes("InstanceUnreachableError") ||
    error.includes("Remote instance is unreachable") ||
    hasNetworkErrorSubstring(error)
  );
}
function performAuthSignOut(authService, reason, shouldBroadcast) {
  resetAuthSessionTracker(authService.sessionTracker);
  sendAuthTransition(
    authService,
    {
      type: "SIGN_OUT",
    },
    reason
  );
  if (shouldBroadcast) {
    authService.broadcastChannel?.broadcastSignOut();
  }
}
function sendAuthTransition(to_state, event, reason) {
  var state = to_state._authState.state;
  to_state._authActor.send(event);
  event = to_state.analyticsService;
  to_state = to_state._authState.state;
  if (state === "signedIn" && to_state !== "signedIn" && reason.trigger !== "user") {
    logAuthLoginEvent(event, analyticsEvents.AUTH_BOUNCED, {
      from_state: state,
      to_state: to_state,
      trigger: reason.trigger,
      failure_kind: reason.trigger === "validate_invalid" ? (reason.failureCase ?? "none") : "none",
    });
  }
}
async function validateAuthStatus(authService, retriesLeft = 0) {
  if (!authService.isLoggingOut) {
    var id = authService.sessionTracker.id,
      rpcOptions = authService._authState.state === "uninitialized";
    if (rpcOptions) {
      authService.startupAuth.attempts++;
    }
    rpcOptions = rpcOptions
      ? {
          timeoutMs: 1e4,
        }
      : undefined;
    var gotAuthStatus = false;
    try {
      var tokenResponse = await authService._lsClient.hasAuthToken({}, rpcOptions);
      if (!authService.isLoggingOut && authService.sessionTracker.id === id) {
        var state = authService._authState.state;
        if (state === "uninitialized") {
          authService.startupAuth.hasToken = tokenResponse.hasToken ? "yes" : "no";
        }
        if (tokenResponse.hasToken) {
          var authStatus = await authService._lsClient.getAuthStatus({}, rpcOptions);
          gotAuthStatus = true;
          if (!authService.isLoggingOut && authService.sessionTracker.id === id) {
            var authResult = authStatus.authResult;
            if (authResult?.hasValidAuth) {
              let authInfo = {
                  isGcpTos: authResult.isGcpTos ?? false,
                  project: authResult.projectId ?? "",
                  location: authResult.location ?? "",
                  grantedScopes: authResult.grantedScopes ?? [],
                  authMode: authResult.authMode,
                },
                context = authService._authState.context,
                grantedScopes = context.grantedScopes ?? [],
                scopesChanged =
                  grantedScopes.length !== authInfo.grantedScopes.length ||
                  grantedScopes.some((item, index) => item !== authInfo.grantedScopes[index]),
                authChanged =
                  context.isGcpTos !== authInfo.isGcpTos ||
                  context.project !== authInfo.project ||
                  context.location !== authInfo.location ||
                  context.authMode !== authInfo.authMode ||
                  scopesChanged;
              if (state !== "signedIn" || authChanged) {
                authService._authActor.send({
                  type: "AUTH_SUCCESS",
                  tokenInfo: {
                    accessToken: "",
                  },
                  scopes: authInfo.grantedScopes,
                  isGcpTos: authInfo.isGcpTos,
                  project: authInfo.project,
                  location: authInfo.location,
                  authMode: authInfo.authMode,
                });
                authService.broadcastChannel?.broadcastSignIn(authInfo);
              }
            } else if (
              authResult &&
              !authResult.hasValidAuth &&
              authResult.failureDetails?.case === "generalError" &&
              authResult.uiMessage &&
              hasNetworkErrorSubstring(authResult.uiMessage) &&
              (state === "signedIn" ||
                (state === "uninitialized" &&
                  tokenResponse.hasToken &&
                  (!tokenResponse.isGcpTos || tokenResponse.projectId)))
            ) {
              if (state === "uninitialized") sendFallbackAuthSuccess(authService, tokenResponse);
              authService.recordError(
                uiErrorIds.AUTH_STATUS_VALIDATION_FAILED,
                authResult?.uiMessage
              );
            } else
              await handleInvalidAuthStatus(authService, authResult, tokenResponse, rpcOptions);
          }
        } else if (state !== "signedOut" && state !== "validatingLogin" && state !== "loginError")
          performAuthSignOut(
            authService,
            {
              trigger: "validate_no_token",
            },
            false
          );
      }
    } catch (error) {
      undefined;
      if (authService.sessionTracker.id === id) {
        if (authService._authState.state === "uninitialized") {
          authService.startupAuth.lastErrorCode = getConnectErrorCodeName(error);
          let isTransient = isTransientNetworkError(error),
            fallbackTokenInfo =
              gotAuthStatus ||
              !tokenResponse ||
              !tokenResponse.hasToken ||
              (tokenResponse.isGcpTos && !tokenResponse.projectId)
                ? undefined
                : tokenResponse,
            isTimeoutWithFallback =
              !!fallbackTokenInfo && error instanceof ConnectError && error.code === 4;
          if (retriesLeft > 0 && isTransient && !isTimeoutWithFallback) {
            let attempt = 4 - retriesLeft;
            await new Promise((resolve) => {
              setTimeout(resolve, 1e3 * 2 ** attempt);
            });
            return authService.isLoggingOut || authService.sessionTracker.id !== id
              ? undefined
              : validateAuthStatus(authService, retriesLeft - 1);
          }
          if (isTransient && fallbackTokenInfo) {
            sendFallbackAuthSuccess(authService, fallbackTokenInfo);
          } else {
            authService.startupAuth.fallback = isTransient
              ? "transient_fallback"
              : "error_fallback";
            authService._authActor.send({
              type: "SIGN_OUT",
            });
          }
        }
        authService.recordError(uiErrorIds.AUTH_STATUS_VALIDATION_FAILED, error);
      }
    }
  }
}
function sendFallbackAuthSuccess(authService, tokenResponse) {
  authService._authActor.send({
    type: "AUTH_SUCCESS",
    tokenInfo: {
      accessToken: "",
    },
    scopes: [],
    isGcpTos: tokenResponse.isGcpTos ?? false,
    project: tokenResponse.projectId ?? "",
    location: tokenResponse.location ?? "",
  });
}
async function handleInvalidAuthStatus(authService, authResult, tokenResponse, rpcOptions) {
  let state = authService._authState.state;
  if (state !== "validatingLogin" && state !== "signedOut") {
    var failureCase = authResult?.failureDetails?.case;
    if (
      state === "uninitialized" &&
      failureCase !== "licenseRequired" &&
      failureCase !== "projectRequired"
    ) {
      authService._authActor.send({
        type: "SIGN_OUT",
      });
    } else {
      await handleAuthFailureResult(
        authService,
        {
          trigger: "validate_invalid",
          failureCase: failureCase,
        },
        authResult,
        state === "uninitialized" ? tokenResponse : undefined,
        rpcOptions
      );
    }
  }
}
async function handleAuthFailureResult(authService, reason, licenses, tokenResponse, rpcOptions) {
  let failureDetails = licenses?.failureDetails,
    message = licenses?.uiMessage || "Authentication failed";
  if (failureDetails?.case === "projectRequired") {
    if (tokenResponse) initializeAuthActorFromToken(authService, tokenResponse);
    sendAuthTransition(
      authService,
      {
        type: "SHOW_PROJECT_PICKER",
      },
      reason
    );
  } else if (failureDetails?.case === "licenseRequired") {
    let id = authService.sessionTracker.id;
    licenses = [];
    try {
      let licenseResponse = await authService._lsClient.listLicenses({}, rpcOptions);
      if (authService.sessionTracker.id !== id) return;
      licenses = (licenseResponse.licenses || []).map((item) => ({
        userTier: item.userTier,
        tierDisplayName: item.tierDisplayName,
        projectId: item.projectId,
        location: item.location,
      }));
    } catch (error) {
      if (authService.sessionTracker.id !== id) return;
      if (tokenResponse && isTransientNetworkError(error)) throw error;
      authService.recordError(uiErrorIds.AUTH_STATUS_VALIDATION_FAILED, error);
      console.warn(
        "[LsAuthService] Failed to list licenses, falling back to an empty license picker:",
        error
      );
    }
    if (authService._authState.state !== "signedOut") {
      if (tokenResponse) {
        initializeAuthActorFromToken(authService, tokenResponse);
      }
      sendAuthTransition(
        authService,
        {
          type: "SHOW_LICENSE_PICKER",
          licenses: licenses,
        },
        reason
      );
    }
  } else if (failureDetails?.case === "ineligible")
    sendAuthTransition(
      authService,
      {
        type: "SET_INELIGIBLE",
        message: message,
        verificationUrl: failureDetails.value.verificationUrl || undefined,
      },
      reason
    );
  else if (failureDetails?.case === "verificationRequired")
    sendAuthTransition(
      authService,
      {
        type: "SET_INELIGIBLE",
        message: message,
        verificationUrl: failureDetails.value.verificationUrl || undefined,
      },
      reason
    );
  else if (failureDetails?.case === "tosViolation")
    sendAuthTransition(
      authService,
      {
        type: "SET_INELIGIBLE",
        appealUrl: failureDetails.value.appealUrl || undefined,
        appealLinkText: failureDetails.value.appealLinkText || "Submit Appeal",
        message: message,
      },
      reason
    );
  else if (failureDetails?.case === "generalError")
    sendAuthTransition(
      authService,
      {
        type: "SET_ERROR",
        message: message,
      },
      reason
    );
  else performAuthSignOut(authService, reason, false);
}
function initializeAuthActorFromToken(authService, tokenResponse) {
  if (authService._authState.state === "uninitialized") {
    authService.isBootstrappingFromUninitialized = true;
    try {
      authService._authActor.send({
        type: "INITIALIZE",
        hasToken: true,
        isGcpTos: tokenResponse.isGcpTos,
        project: tokenResponse.projectId,
        location: tokenResponse.location,
      });
    } finally {
      authService.isBootstrappingFromUninitialized = false;
    }
  }
}
export function useLogSettingChanged() {
  var { logEvent: logEvent } = useLogEvent();
  return React.useCallback(
    (setting, value, d, extra) => {
      logEvent("SETTING_CHANGED", {
        extra: {
          setting: setting,
          value: value,
          ...extra,
        },
      });
    },
    [logEvent]
  );
}
function useTrackGitHubConnect(ui_location) {
  var logClickEvent = useLogClickEvent(),
    { logEvent: logEvent } = useLogEvent();
  return React.useCallback(() => {
    logClickEvent(analyticsEvents.GITHUB_CONNECT_CLICKED, ui_location);
    __S.dD = {
      atMs: Date.now(),
      onSuccess: () => {
        logEvent(analyticsEvents.GITHUB_CONNECT_SUCCEEDED, {
          extra: {
            ui_location: ui_location,
          },
        });
      },
    };
  }, [logClickEvent, logEvent, ui_location]);
}
function extractGitHubPluginUrls(data) {
  data = data.find((item) => item.pluginId === "github");
  var authorizeUri = data?.authorizeUri;
  return authorizeUri && sanitizeUrl(authorizeUri).toString() === authorizeUri
    ? {
        authorizeUri: authorizeUri,
        connectUri: data.connectUri || undefined,
      }
    : null;
}
export function useGitHubPluginConnection(enabled) {
  var pluginSources = useFeatureManager().get("customizations")?.pluginSources ?? "local",
    listRemotePlugins = React.useContext(AgentServiceContext)?.listRemotePlugins,
    recordError = useRecordError(),
    queryArg = React.useMemo(
      () =>
        enabled && pluginSources !== "local" && listRemotePlugins
          ? {
              listRemotePlugins: listRemotePlugins,
              recordError: recordError,
            }
          : undefined,
      [enabled, pluginSources, listRemotePlugins, recordError]
    ),
    {
      data: data,
      isError: isError,
      isFetching: isFetching,
      refetch: refetch,
    } = pluginConnectionsApi.useListRemotePluginsQuery(queryArg ?? skipToken, {
      refetchOnMountOrArgChange: false,
    }),
    data2 = React.useMemo(
      () => (isError ? null : data && extractGitHubPluginUrls(data)),
      [isError, data]
    );
  return {
    canConnect: queryArg !== undefined,
    data: data2,
    isFetching: isFetching,
    refetch: refetch,
  };
}
export function useGitHubConnectAction(enabled, b) {
  var {
      canConnect: canConnect,
      data: data,
      isFetching: isFetching,
      refetch: refetch,
    } = useGitHubPluginConnection(enabled),
    openPluginPage = useOpenPluginPage(),
    trackGitHubConnect = useTrackGitHubConnect(b);
  return React.useMemo(() => {
    if (canConnect && data !== null)
      return data === undefined || isFetching
        ? "loading"
        : () => {
            trackGitHubConnect();
            openPluginPage("github", data.authorizeUri, data.connectUri);
            refetch();
          };
  }, [canConnect, isFetching, data, openPluginPage, refetch, trackGitHubConnect]);
}
export function GitHubConnectActionProvider({ uiLocation: uiLocation, children: children }) {
  return <>{children(useGitHubConnectAction(true, uiLocation))}</>;
}
export function LinkPreviewContent({ url: url, label: label, title: title }) {
  return (
    <>
      <div className="text-compact text-link break-all">{label || url}</div>
      {title && <div className="text-compact font-medium break-words text-foreground">{title}</div>}
    </>
  );
}
function GerritLinkScopePill({
  gerritChange: gerritChange,
  formatLabel: formatLabel,
  item: item,
  scopeItem: scopeItem,
  pillClassName: pillClassName,
  pillText: pillText,
  isNativeButton: isNativeButton,
  effectiveOpenUri: effectiveOpenUri,
}) {
  var status = React.useContext(AgentServiceContext)?.getGerritChangeStatus,
    { data: data, isError: isError } = useGetGerritChangeStatusQuery(
      status
        ? {
            host: gerritChange.host,
            changeNumber: gerritChange.changeNumber,
            fetch: status,
          }
        : skipToken
    );
  status = !status || isError ? null : data;
  gerritChange = item.displayLabel || formatLabel(gerritChange.host, gerritChange.changeNumber);
  return (
    <CodeReviewHoverPreview
      label={gerritChange}
      href={item.url}
      showDescription={false}
      nativeButton={isNativeButton}
      openUri={effectiveOpenUri}
      status={status}
    >
      <IconPill
        className={pillClassName}
        fileUri={item.url}
        openUri={effectiveOpenUri}
        scopeItem={scopeItem}
        contentOverride={pillText}
        iconOverride={
          status ? (
            <GerritReviewStateIcon
              reviewState={status.reviewState}
              size={14}
              className="shrink-0"
            />
          ) : status === null ? (
            <GerritReviewStateIcon reviewState="unknown" size={14} className="shrink-0" />
          ) : (
            <LoadingSpinner size={14} className="shrink-0" />
          )
        }
      />
    </CodeReviewHoverPreview>
  );
}
function GoogleChatLinkScopePill({
  parsed: parsed,
  item: item,
  scopeItem: scopeItem,
  pillClassName: pillClassName,
  isNativeButton: isNativeButton,
  effectiveOpenUri: effectiveOpenUri,
}) {
  var getGoogleChatLinkInfo = React.useContext(AgentServiceContext)?.getGoogleChatLinkInfo,
    { data: data, isError: isError } = useGetGoogleChatLinkInfoQuery(
      getGoogleChatLinkInfo
        ? {
            spaceId: parsed.spaceId,
            threadId: parsed.threadId,
            messageId: parsed.messageId,
            includeContent: false,
            fetch: getGoogleChatLinkInfo,
          }
        : skipToken
    ),
    summaryStatus = !getGoogleChatLinkInfo || isError ? null : data,
    linkInfo = summaryStatus === "unsupported" ? null : summaryStatus,
    href = normalizeChatOrExternalHref(item.url, parsed),
    { label: label, subtitle: subtitle } = formatGoogleChatLinkSummary(
      parsed,
      linkInfo,
      item.title || undefined,
      item.displayLabel || "Google Chat"
    );
  scopeItem = (
    <IconPill
      className={pillClassName}
      fileUri={href}
      openUri={effectiveOpenUri}
      scopeItem={scopeItem}
      contentOverride={label}
      subtitle={subtitle}
      iconOverride={
        linkInfo === undefined ? (
          <LoadingSpinner size={14} className="shrink-0" />
        ) : (
          <LogoComponent6 size={14} className="shrink-0" />
        )
      }
    />
  );
  return getGoogleChatLinkInfo && summaryStatus !== "unsupported" ? (
    <AsyncGoogleChatHoverPreview
      href={href}
      parsed={parsed}
      fallbackTitle={item.title || undefined}
      nativeButton={isNativeButton}
      openUri={effectiveOpenUri}
      fetch={getGoogleChatLinkInfo}
      summaryStatus={summaryStatus}
    >
      {scopeItem}
    </AsyncGoogleChatHoverPreview>
  ) : (
    <GoogleChatHoverPreview
      href={href}
      parsed={parsed}
      fallbackTitle={item.title || undefined}
      nativeButton={isNativeButton}
      openUri={effectiveOpenUri}
      status={null}
    >
      {scopeItem}
    </GoogleChatHoverPreview>
  );
}
function GitHubPrLinkScopePill({
  githubPr: githubPr,
  item: item,
  scopeItem: scopeItem,
  pillClassName: pillClassName,
  isNativeButton: isNativeButton,
  effectiveOpenUri: effectiveOpenUri,
}) {
  var context = React.useContext(AgentServiceContext),
    getGitHubPullRequests = context?.getGitHubPullRequests,
    { data: data, isError: isError } = useGitHubPrStatus(
      getGitHubPullRequests
        ? {
            host: githubPr.hostname,
            owner: githubPr.owner,
            repo: githubPr.repo,
            prNumber: githubPr.prNumber,
            fetch: getGitHubPullRequests,
          }
        : skipToken
    ),
    status = !getGitHubPullRequests || isError ? null : data;
  useGitHubPluginConnection(isGitHubAuthRequired(status));
  var href = resolveHref(item.url);
  item = item.displayLabel || `${githubPr.repo}#${githubPr.prNumber}`;
  var owner = status?.owner ?? githubPr.owner,
    repo = status?.repo ?? githubPr.repo;
  return (
    <GitHubPrHoverPreview
      prNumber={githubPr.prNumber}
      owner={owner}
      repo={repo}
      href={href}
      showDescription={false}
      nativeButton={isNativeButton}
      openUri={effectiveOpenUri}
      openGitHubConnect={context?.openGitHubConnect}
      status={status}
      content={
        isGitHubAuthRequired(status) ? (
          <GitHubConnectActionProvider uiLocation="scope_pill">
            {(connectGitHubPlugin) => (
              <GitHubPrHoverContent
                prNumber={githubPr.prNumber}
                owner={owner}
                repo={repo}
                href={href}
                showDescription={false}
                openUri={effectiveOpenUri}
                openGitHubConnect={context?.openGitHubConnect}
                connectGitHubPlugin={connectGitHubPlugin}
                status={status}
              />
            )}
          </GitHubConnectActionProvider>
        ) : undefined
      }
    >
      <IconPill
        className={pillClassName}
        fileUri={href}
        openUri={effectiveOpenUri}
        scopeItem={scopeItem}
        contentOverride={item}
        iconOverride={
          status ? (
            <ReviewStateIcon reviewState={status.reviewState} size={14} className="shrink-0" />
          ) : status === null ? (
            <ReviewStateIcon reviewState="unknown" size={14} className="shrink-0" />
          ) : (
            <LoadingSpinner size={14} className="shrink-0" />
          )
        }
      />
    </GitHubPrHoverPreview>
  );
}
function LinkScopeItemPill({
  item: item,
  scopeItem: scopeItem,
  className: className,
  openUri: openUri,
}) {
  var buildBindings = useBuildBindings(),
    Critique = buildBindings?.critique;
  buildBindings = buildBindings?.corpHost?.gerritUrlMatcher;
  var githubPr = !!useFeatureManager().get("decorators")?.github,
    clNumber = item.provider === "critique" ? Critique?.parseClUrl(item.url) : undefined,
    gerritChange =
      item.provider !== "gerrit" && item.provider
        ? undefined
        : (buildBindings?.parseGerritChangeUrl ?? parseGerritChangeUrl)(item.url),
    parsed = item.provider !== "gchat" && item.provider ? undefined : parseGoogleChatUrl(item.url);
  githubPr =
    !githubPr || (item.provider !== "github" && item.provider)
      ? undefined
      : parseGitHubPrUrl(item.url);
  var isNativeButton = React.useContext(WrapInlineContext),
    { resolveLinkOpenTarget: resolveLinkOpenTarget, openUrlInBrowserPane: openUrlInBrowserPane } =
      useLinkOpenPolicy(),
    displayLabel = item.displayLabel || item.title || item.url;
  className = joinClassNames(!isNativeButton && "min-w-0 max-w-full", className);
  isNativeButton = !!openUri && !isNativeButton;
  var effectiveOpenUri = React.useMemo(
      () =>
        openUri
          ? (uri, event, options) => {
              if (!(
                resolveLinkOpenTarget(uri, {
                  event: event,
                  target: options?.target,
                  useExternalBrowser: options?.useExternalBrowser,
                }) === "preview" &&
                openUrlInBrowserPane &&
                openUrlInBrowserPane(uri) !== false
              )) {
                if (options?.target === "preview") {
                  openUri(uri, event, {
                    ...options,
                    useExternalBrowser: true,
                    target: "external",
                  });
                } else {
                  openUri(uri, event, options);
                }
              }
            }
          : undefined,
      [openUri, openUrlInBrowserPane, resolveLinkOpenTarget]
    ),
    sharedProps = {
      item: item,
      scopeItem: scopeItem,
      pillClassName: className,
      pillText: displayLabel,
      isNativeButton: isNativeButton,
      effectiveOpenUri: effectiveOpenUri,
    };
  return clNumber && Critique ? (
    <Critique.linkScopeItemPill
      clNumber={clNumber}
      item={item}
      scopeItem={scopeItem}
      pillClassName={className}
      isNativeButton={isNativeButton}
      openUri={effectiveOpenUri}
    />
  ) : gerritChange ? (
    <GerritLinkScopePill
      {...sharedProps}
      gerritChange={gerritChange}
      formatLabel={buildBindings?.formatGerritChangeLabel ?? formatGerritChangeLabel}
    />
  ) : parsed ? (
    <GoogleChatLinkScopePill {...sharedProps} parsed={parsed} />
  ) : githubPr ? (
    <GitHubPrLinkScopePill {...sharedProps} githubPr={githubPr} />
  ) : (
    <HoverPreviewPopover
      mode={openUri ? "popover" : "tooltip"}
      nativeButton={isNativeButton}
      content={<LinkPreviewContent url={item.url} label={item.displayLabel} title={item.title} />}
    >
      <IconPill
        className={className}
        fileUri={item.url}
        openUri={effectiveOpenUri}
        scopeItem={scopeItem}
        contentOverride={displayLabel}
        iconOverride={
          <SymbolIcon name="link" size={16} className="stroke-1 text-muted-foreground" />
        }
      />
    </HoverPreviewPopover>
  );
}
function areUint8ArraysEqual(left, right) {
  if (left === right) return true;
  if (left.byteLength !== right.byteLength) return false;
  for (let index = 0; index < left.byteLength; index++)
    if (left[index] !== right[index]) return false;
  return true;
}
function getFileContentCacheBytes() {
  var totalBytes = 0;
  for (let entry of fileContentCache.values()) totalBytes += entry.content.byteLength;
  return totalBytes;
}
export function getCachedFileBytes(uri) {
  uri = uri.split("#")[0];
  var entry = fileContentCache.get(uri);
  if (entry) {
    fileContentCache.delete(uri);
    fileContentCache.set(uri, entry);
    return entry.content;
  }
}
function setCachedFileBytes(uri, content) {
  uri = uri.split("#")[0];
  var existingEntry = fileContentCache.get(uri);
  if (existingEntry && areUint8ArraysEqual(existingEntry.content, content)) {
    fileContentCache.delete(uri);
    fileContentCache.set(uri, existingEntry);
  } else
    for (
      existingEntry?.blobUrl && URL.revokeObjectURL(existingEntry.blobUrl),
        content = {
          content: content,
        },
        fileContentCache.delete(uri),
        fileContentCache.set(uri, content);
      fileContentCache.size > 64 ||
      (fileContentCache.size > 1 && getFileContentCacheBytes() > 268435456);
    ) {
      content = fileContentCache.keys().next().value;
      if (content === undefined) break;
      uri = fileContentCache.get(content);
      if (uri?.blobUrl) {
        URL.revokeObjectURL(uri.blobUrl);
      }
      fileContentCache.delete(content);
    }
}
function waitForRetryDelay(resourceLoad, delayMs) {
  return delayMs <= 0
    ? Promise.resolve()
    : new Promise((resolve) => {
        var cancelWait = () => {
            clearTimeout(timeoutId);
            pendingReadRetryWaitCancels.delete(cancelWait);
            if (resourceLoad.cancelWait === cancelWait) {
              resourceLoad.cancelWait = undefined;
            }
            resolve();
          },
          timeoutId = setTimeout(cancelWait, delayMs);
        resourceLoad.cancelWait = cancelWait;
        pendingReadRetryWaitCancels.add(cancelWait);
      });
}
function createResourceLoadReleaser(cacheKey, resourceLoad) {
  var released = false;
  return () => {
    if (!released) {
      released = true;
      resourceLoad.subscribers = Math.max(0, resourceLoad.subscribers - 1);
      if (resourceLoad.subscribers === 0) {
        queueMicrotask(() => {
          if (!(
            resourceLoad.subscribers !== 0 ||
            (resourceLoad.started && !resourceLoad.cancelWait)
          )) {
            resourceLoad.aborted = true;
            if (inFlightResourceLoads.get(cacheKey) === resourceLoad) {
              inFlightResourceLoads.delete(cacheKey);
            }
            resourceLoad.cancelWait?.();
          }
        });
      }
    }
  };
}
async function executeResourceLoadWithRetry(cacheKey, resourceLoad) {
  try {
    for (let attempt = 0; ; attempt++) {
      resourceLoad.retryImmediate = false;
      try {
        return await resourceLoad.options.execute();
      } catch (error) {
        let delayMs = RESOURCE_LOAD_RETRY_DELAYS_MS[attempt];
        if (
          delayMs === undefined ||
          resourceLoad.invalidated ||
          resourceLoad.aborted ||
          resourceLoad.subscribers === 0 ||
          !resourceLoad.options.shouldRetry(error)
        )
          throw error;
        if (!resourceLoad.retryImmediate) {
          await waitForRetryDelay(resourceLoad, delayMs);
        }
        if (resourceLoad.invalidated || resourceLoad.aborted || resourceLoad.subscribers === 0)
          throw error;
      }
    }
  } finally {
    if (inFlightResourceLoads.get(cacheKey) === resourceLoad) {
      inFlightResourceLoads.delete(cacheKey);
    }
  }
}
function acquireResourceLoad(uri, options) {
  var cacheKey = uri.split("#")[0];
  if ((uri = inFlightResourceLoads.get(cacheKey)) && !uri.aborted && !uri.invalidated) {
    uri.subscribers++;
    if (options.userInitiated || !uri.options.userInitiated) uri.options = options;
    if (options.userInitiated) {
      uri.retryImmediate = true;
      if (uri.started) {
        uri.cancelWait?.();
      } else {
        uri.promote?.();
      }
    }
    return {
      promise: uri.promise,
      release: createResourceLoadReleaser(cacheKey, uri),
    };
  }
  if (options.userInitiated) {
    var resourceLoad = {
      promise: Promise.resolve(null),
      options: options,
      started: true,
      subscribers: 1,
      invalidated: false,
      aborted: false,
      retryImmediate: false,
    };
    resourceLoad.promise = executeResourceLoadWithRetry(cacheKey, resourceLoad);
  } else {
    let resolveLoad, rejectLoad;
    resourceLoad = {
      promise: new Promise((resolve, reject) => {
        resolveLoad = resolve;
        rejectLoad = reject;
      }),
      options: options,
      started: false,
      subscribers: 1,
      invalidated: false,
      aborted: false,
      retryImmediate: false,
      promote: () => {
        if (!(resourceLoad.started || resourceLoad.aborted || resourceLoad.invalidated)) {
          resourceLoad.started = true;
          resourceLoad.promote = undefined;
          executeResourceLoadWithRetry(cacheKey, resourceLoad).then(resolveLoad, rejectLoad);
        }
      },
    };
    resourceLoadLimiter.queue(() => {
      if (resourceLoad.started) return Promise.resolve(null);
      if (resourceLoad.invalidated || resourceLoad.aborted || resourceLoad.subscribers === 0) {
        if (inFlightResourceLoads.get(cacheKey) === resourceLoad)
          inFlightResourceLoads.delete(cacheKey);
        resolveLoad(null);
        return Promise.resolve(null);
      }
      resourceLoad.started = true;
      resourceLoad.promote = undefined;
      var loadPromise = executeResourceLoadWithRetry(cacheKey, resourceLoad);
      loadPromise.then(resolveLoad, rejectLoad);
      return loadPromise.then(
        () => null,
        () => null
      );
    });
  }
  inFlightResourceLoads.set(cacheKey, resourceLoad);
  return {
    promise: resourceLoad.promise,
    release: createResourceLoadReleaser(cacheKey, resourceLoad),
  };
}
function invalidateResourceLoad(uri) {
  uri = uri.split("#")[0];
  var resourceLoad = inFlightResourceLoads.get(uri);
  if (resourceLoad) {
    resourceLoad.invalidated = true;
    resourceLoad.cancelWait?.();
    weakSet6.add(resourceLoad.promise);
    inFlightResourceLoads.delete(uri);
  }
}
export function useReadFile(retrigger, conversationId) {
  var context = React.useContext(AgentServiceContext),
    context2 = React.useContext(FileSystemProvidersContext),
    recordError = useRecordError(),
    uri = retrigger ? retrigger.split("#")[0] : undefined,
    cacheKey = uri ? (conversationId ? `${conversationId}\0${uri}` : uri) : undefined,
    [reloadCount, setReloadCount] = React.useState(0),
    [prevCacheKey, setPrevCacheKey] = React.useState(cacheKey),
    [content, setContent] = React.useState(() =>
      cacheKey ? (getCachedFileBytes(cacheKey) ?? null) : null
    ),
    [loading, setLoading] = React.useState(() =>
      cacheKey ? getCachedFileBytes(cacheKey) === undefined : false
    ),
    [readError, setReadError] = React.useState(null);
  if (prevCacheKey !== cacheKey) {
    setPrevCacheKey(cacheKey);
    retrigger = cacheKey ? getCachedFileBytes(cacheKey) : undefined;
    setContent(retrigger ?? null);
    setLoading(!(!cacheKey || retrigger !== undefined));
    setReadError(null);
  }
  var ref = React.useRef(false);
  retrigger = React.useCallback(() => {
    ref.current = true;
    setReadError(null);
    setReloadCount((prev) => prev + 1);
  }, []);
  var isVmNotRunning = readError?.code === "VmNotRunning";
  React.useEffect(() => {
    if (isVmNotRunning && conversationId) {
      var retryCallback = () => {
          setReadError(null);
          setReloadCount((prev) => prev + 1);
        },
        retryCallbacks = vmNotRunningRetryCallbacks.get(conversationId) ?? new Set();
      retryCallbacks.add(retryCallback);
      vmNotRunningRetryCallbacks.set(conversationId, retryCallbacks);
      return () => {
        retryCallbacks.delete(retryCallback);
        if (!retryCallbacks.size) {
          vmNotRunningRetryCallbacks.delete(conversationId);
        }
      };
    }
  }, [isVmNotRunning, conversationId]);
  React.useEffect(() => {
    if (uri && cacheKey) {
      var parsedUri = tryParseUri(uri);
      if (parsedUri) {
        var provider = context2.get(parsedUri.authority);
        if (provider && typeof provider.onDidChangeFile === "function") {
          var watcher =
              typeof provider.watch === "function"
                ? provider.watch(dirname(parsedUri).toString(), {
                    excludes: [],
                    conversationId: conversationId,
                  })
                : undefined,
            subscription = provider.onDidChangeFile((changes) => {
              if (
                (changes = changes.find(
                  (item) =>
                    matchesConversationId(item, conversationId) &&
                    areUrisEqual(uri, item.resource.split("#")[0])
                ))
              ) {
                if (changes.userInitiated) ref.current = true;
                invalidateResourceLoad(cacheKey);
                setReloadCount((prev) => prev + 1);
              }
            });
          return () => {
            subscription.dispose();
            watcher?.dispose();
          };
        }
      }
    }
  }, [context2, uri, cacheKey, conversationId]);
  React.useEffect(() => {
    var userInitiated = ref.current;
    ref.current = false;
    if (context && uri && cacheKey) {
      var isActive = true,
        cachedFileBytes = getCachedFileBytes(cacheKey);
      if (cachedFileBytes) {
        setContent(cachedFileBytes);
        setLoading(false);
      } else {
        setContent(null);
        setLoading(true);
      }
      setReadError(null);
      var resourceLoad = acquireResourceLoad(cacheKey, {
          userInitiated: userInitiated,
          shouldRetry: shouldRetry,
          execute: () => {
            var request = conversationId
              ? {
                  uri: uri,
                  conversationId: conversationId,
                }
              : {
                  uri: uri,
                };
            if (userInitiated) {
              request.userInitiated = true;
            }
            return context
              .readFile(request)
              .then((result) => (result.content?.byteLength ? result.content : null));
          },
        }),
        promise = resourceLoad.promise;
      promise
        .then((result) => {
          if (isActive && !weakSet6.has(promise))
            if (result?.byteLength) {
              setCachedFileBytes(cacheKey, result);
              let cachedFileBytes = getCachedFileBytes(cacheKey) ?? null;
              setContent((prevContent) =>
                prevContent && cachedFileBytes && areUint8ArraysEqual(prevContent, cachedFileBytes)
                  ? prevContent
                  : cachedFileBytes
              );
              if (conversationId) {
                vmNotRunningRetryCallbacks.get(conversationId)?.forEach((item) => {
                  item();
                });
              }
            } else if (!getCachedFileBytes(cacheKey))
              setReadError({
                message: "Failed to read file",
              });
        })
        .catch((error) => {
          if (isActive && !weakSet6.has(promise)) {
            if (getCachedFileBytes(cacheKey)) {
              recordError(uiErrorIds.READ_FILE_REVALIDATION_FAILED, error);
            } else {
              setReadError({
                message: error.message || "Failed to read file",
                code:
                  error instanceof FileSystemError
                    ? error.code
                    : isVmNotRunningError(error, conversationId)
                      ? "VmNotRunning"
                      : undefined,
              });
            }
          }
        })
        .finally(() => {
          if (isActive && !weakSet6.has(promise)) {
            setLoading(false);
          }
        });
      return () => {
        isActive = false;
        resourceLoad.release();
      };
    }
    setContent(null);
    setLoading(false);
    setReadError(null);
  }, [context, uri, conversationId, cacheKey, recordError, reloadCount]);
  return {
    content: content,
    loading: loading,
    error: readError?.message ?? null,
    errorCode: readError?.code,
    retrigger: retrigger,
  };
}
export function useFileChangeNonce(fileUri, conversationId, userInitiatedOnly) {
  var context = React.useContext(FileSystemProvidersContext),
    baseUri = fileUri ? fileUri.split("#")[0] : undefined,
    key = (fileUri = baseUri ? (tryNormalizeUri(baseUri) ?? baseUri) : undefined)
      ? conversationId
        ? `${conversationId}\0${fileUri}`
        : fileUri
      : null,
    [nonceState, setNonceState] = React.useState({
      key: null,
      ...INITIAL_FILE_CHANGE_NONCE,
    });
  React.useEffect(() => {
    if (baseUri && key) {
      var provider = tryParseUri(baseUri);
      if (
        provider &&
        (provider = context.get(provider.authority)) &&
        typeof provider.onDidChangeFile === "function"
      ) {
        var subscription = provider.onDidChangeFile((changes) => {
          var hasMatch = false,
            userInitiated = false;
          for (let change of changes) {
            if (
              matchesConversationId(change, conversationId) &&
              areUrisEqual(baseUri, change.resource.split("#")[0])
            ) {
              hasMatch = true;
              if (change.userInitiated) userInitiated = true;
            }
          }
          if (!(!hasMatch || (userInitiatedOnly && !userInitiated))) {
            setNonceState((prev) => ({
              key: key,
              nonce: prev.key === key ? prev.nonce + 1 : 1,
              userInitiated: userInitiated,
            }));
          }
        });
        return () => {
          subscription.dispose();
        };
      }
    }
  }, [context, baseUri, key, conversationId, userInitiatedOnly]);
  return key === null || nonceState.key !== key
    ? INITIAL_FILE_CHANGE_NONCE
    : {
        nonce: nonceState.nonce,
        userInitiated: nonceState.userInitiated,
      };
}
export function svgToDataUrl(svgContent) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgContent)}`;
}
export function shouldStretchSvgToPane(svgContent) {
  return (svgContent = SVG_ROOT_OPEN_TAG_REGEX.exec(svgContent)?.[1])
    ? SVG_VIEWBOX_ATTR_REGEX.test(svgContent) && !SVG_FIXED_SIZE_ATTR_REGEX.test(svgContent)
    : true;
}
export function resolveArtifactFileUri(uri, artifactsDir) {
  if (uri && !isRemoteArtifactUri(uri)) {
    var match = uri.match(/\/static\/artifacts\/([^/]+)\/(.+)$/);
    if (match) {
      if (!artifactsDir) return;
      uri = match[1];
      match = match[2].split("?")[0];
      artifactsDir = artifactsDir.replace(/\/$/, "");
      artifactsDir = artifactsDir.startsWith("file://") ? artifactsDir : `file://${artifactsDir}`;
      var d = `/${uri}`;
      d = artifactsDir.endsWith(d)
        ? artifactsDir.length - d.length
        : artifactsDir.lastIndexOf(`${d}/`);
      return d !== -1
        ? `${artifactsDir.slice(0, d)}/${uri}/${match}`
        : (d = artifactsDir.match(/^(.*\/brain(?:\/v1\/[^/]+\/[^/]+)?)(?:\/|$)/))
          ? `${d[1]}/${uri}/${match}`
          : `${artifactsDir}/${uri}/${match}`;
    }
    uri = uri.split("?")[0];
    return uri.startsWith("file://")
      ? (tryNormalizeUri(uri) ?? uri)
      : uri.startsWith("/") || /^[a-zA-Z]:[\\/]/.test(uri)
        ? pathToFileUriString(uri)
        : artifactsDir
          ? ((match = artifactsDir.replace(/\/$/, "")),
            `${match.startsWith("file://") ? match : `file://${match}`}/${uri.replace(/^\.\//, "")}`)
          : uri;
  }
}
export function useFileBlobUrl(fileUri, artifactsDir, mimeType, conversationId) {
  var resolvedUri = React.useMemo(
      () => resolveArtifactFileUri(fileUri, artifactsDir),
      [fileUri, artifactsDir]
    ),
    {
      content: content,
      loading: loading,
      error: error,
      errorCode: errorCode,
      retrigger: retrigger,
    } = useReadFile(resolvedUri, conversationId);
  return {
    blobUrl: React.useMemo(() => {
      if (content?.byteLength && resolvedUri) {
        if (resolvedUri.toLowerCase().endsWith(".svg") || mimeType === "image/svg+xml")
          var blobUrl = svgToDataUrl(new TextDecoder("utf-8").decode(content));
        else {
          var cacheKey = conversationId ? `${conversationId}\0${resolvedUri}` : resolvedUri,
            type;
          if (!(type = mimeType)) {
            type = resolvedUri.toLowerCase();
            type = type.endsWith(".png")
              ? "image/png"
              : type.endsWith(".jpg") || type.endsWith(".jpeg")
                ? "image/jpeg"
                : type.endsWith(".gif")
                  ? "image/gif"
                  : type.endsWith(".webp")
                    ? "image/webp"
                    : type.endsWith(".svg")
                      ? "image/svg+xml"
                      : type.endsWith(".ico")
                        ? "image/x-icon"
                        : type.endsWith(".webm")
                          ? "video/webm"
                          : type.endsWith(".mp4")
                            ? "video/mp4"
                            : type.endsWith(".mp3")
                              ? "audio/mpeg"
                              : type.endsWith(".wav")
                                ? "audio/wav"
                                : type.endsWith(".ogg")
                                  ? "audio/ogg"
                                  : "application/octet-stream";
          }
          a: {
            cacheKey = cacheKey.split("#")[0];
            let cacheEntry = fileContentCache.get(cacheKey);
            if (cacheEntry && cacheEntry.content.byteLength !== 0) {
              if (!cacheEntry.blobUrl || cacheEntry.mimeType !== type) {
                if (cacheEntry.blobUrl) {
                  URL.revokeObjectURL(cacheEntry.blobUrl);
                  cacheEntry.blobUrl = undefined;
                }
                try {
                  blobUrl = String(
                    objectUrlFromSafeSource2(
                      new Blob([cacheEntry.content], {
                        type: type,
                      })
                    )
                  );
                } catch {
                  blobUrl = undefined;
                  break a;
                }
                cacheEntry.blobUrl = blobUrl;
                cacheEntry.mimeType = type;
              }
              fileContentCache.delete(cacheKey);
              fileContentCache.set(cacheKey, cacheEntry);
              blobUrl = cacheEntry.blobUrl;
            } else blobUrl = undefined;
          }
        }
        return blobUrl;
      }
    }, [content, resolvedUri, mimeType, conversationId]),
    content: content,
    loading: loading,
    error: error,
    errorCode: errorCode,
    retrigger: retrigger,
  };
}
export function LogoOrSymbolIcon(props) {
  return props.logo?.startsWith("file:") ? (
    <FileLogoOrSymbolIcon {...props} logo={props.logo} />
  ) : (
    <LogoOrSymbolIconInner {...props} />
  );
}
function FileLogoOrSymbolIcon(props) {
  var { blobUrl: blobUrl, loading: loading } = useFileBlobUrl(props.logo);
  if (!blobUrl && loading) {
    let size = props.size ?? 16;
    return (
      <span
        className={joinClassNames("inline-block shrink-0", props.className ?? "")}
        style={{
          width: size,
          height: size,
          minWidth: size,
          minHeight: size,
        }}
        aria-hidden="true"
      />
    );
  }
  return <LogoOrSymbolIconInner {...props} logo={blobUrl} />;
}
function LogoOrSymbolIconInner({
  icon: icon,
  logo: logo,
  className = "",
  size = 16,
  fallbackSymbol = "code_blocks",
  alt = "",
}) {
  var [failedLogo, setFailedLogo] = React.useState(null);
  return logo && failedLogo !== logo ? (
    <img
      src={logo}
      alt={alt}
      className={joinClassNames("shrink-0 rounded object-contain inline-block", className)}
      style={{
        width: size,
        height: size,
        minWidth: size,
        minHeight: size,
      }}
      onError={() => {
        setFailedLogo(logo);
      }}
    />
  ) : icon ? (
    icon && /[\p{Extended_Pictographic}\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(icon) ? (
      <span
        className={joinClassNames(
          "inline-flex items-center justify-center shrink-0 leading-none select-none",
          className
        )}
        style={{
          fontSize: `${size}px`,
          width: `${size}px`,
          height: `${size}px`,
        }}
        aria-hidden="true"
      >
        {icon}
      </span>
    ) : (
      <SymbolIcon
        name={icon}
        size={size}
        className={joinClassNames("shrink-0", className)}
        data-symbol-name={icon}
      />
    )
  ) : (
    <SymbolIcon
      name={fallbackSymbol}
      size={size}
      className={joinClassNames("shrink-0", className)}
      data-symbol-name={fallbackSymbol}
    />
  );
}
export function extractSelectableText(rangeOrElement, trim = true) {
  return rangeOrElement instanceof Range
    ? getRangeVisibleText(rangeOrElement, trim)
    : getElementVisibleText(rangeOrElement, trim);
}
export function isFindIgnoredNode(node, rootElement) {
  var parentElement = node.parentElement;
  if (!parentElement) return false;
  if (parentElement.tagName === "STYLE" || parentElement.tagName === "SCRIPT") return true;
  for (
    var hasSelectText = (node = false);
    parentElement && parentElement !== rootElement;
    parentElement = parentElement.parentElement
  ) {
    if (parentElement.hasAttribute("data-find-ignore")) return true;
    if (
      !node &&
      (parentElement.classList.contains("select-text") && (hasSelectText = true),
      parentElement.classList.contains("select-none"))
    ) {
      if (!hasSelectText) return true;
      node = true;
    }
  }
  return false;
}
export function getRangeVisibleText(range, trim) {
  var c = range.commonAncestorContainer;
  if (c.nodeType === Node.TEXT_NODE) {
    if (isFindIgnoredNode(c)) return "";
    c = (c.textContent ?? "").slice(range.startOffset, range.endOffset);
    return trim ? c.trim() : c;
  }
  c = document.createTreeWalker(c, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return isFindIgnoredNode(node) || !range.intersectsNode(node)
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT;
    },
  });
  for (var chunks = [], textNode; (textNode = c.nextNode());) {
    let textContent = textNode.textContent ?? "";
    if (textNode === range.startContainer && textNode === range.endContainer) {
      chunks.push(textContent.slice(range.startOffset, range.endOffset));
    } else {
      if (textNode === range.startContainer) {
        chunks.push(textContent.slice(range.startOffset));
      } else {
        if (textNode === range.endContainer) {
          chunks.push(textContent.slice(0, range.endOffset));
        } else {
          chunks.push(textContent);
        }
      }
    }
  }
  c = chunks.join("");
  return trim ? c.trim() : c;
}
export function getElementVisibleText(element, trim) {
  element = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return isFindIgnoredNode(node) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    },
  });
  for (var chunks = [], textNode; (textNode = element.nextNode());)
    chunks.push(textNode.textContent ?? "");
  element = chunks.join("");
  return trim ? element.trim() : element;
}
export function toLineSpanRanges(lineSpans) {
  return lineSpans.map(
    ({ startLine: startLine, endLine: endLine, textSelection: textSelection }) => ({
      start: startLine,
      end: endLine,
      text: textSelection,
    })
  );
}
export function registerCustomSelectionProvider(element, provider) {
  selectionOverrideRegistry.set(element, provider);
  return () => {
    if (selectionOverrideRegistry.get(element) === provider) {
      selectionOverrideRegistry.delete(element);
    }
  };
}
export function getCustomSelectionProviders(container) {
  return selectionOverrideRegistry.size === 0
    ? []
    : Array.from(selectionOverrideRegistry).filter(([element]) => container.contains(element));
}
export function getCustomSelectionLineSpans(container) {
  return getCustomSelectionProviders(container).flatMap(([, { lineSpan: lineSpan }]) =>
    lineSpan ? [lineSpan] : []
  );
}
function clampRangeToElement(rangeAt, element) {
  var range = document.createRange();
  range.selectNodeContents(element);
  if (element.contains(rangeAt.startContainer)) {
    range.setStart(rangeAt.startContainer, rangeAt.startOffset);
  }
  if (element.contains(rangeAt.endContainer)) {
    range.setEnd(rangeAt.endContainer, rangeAt.endOffset);
  }
  return range;
}
export function getVirtualizedRangeText(rangeAt, b = false) {
  if (selectionOverrideRegistry.size === 0) return null;
  var c = rangeAt.commonAncestorContainer;
  c = c instanceof Element ? c : c.parentElement;
  if (!c) return null;
  for (let [registeredEl, { getText: getText }] of selectionOverrideRegistry)
    if (registeredEl.contains(c)) return getText(rangeAt, b);
  var providers = getCustomSelectionProviders(c)
    .filter(([candidateEl]) => rangeAt.intersectsNode(candidateEl))
    .sort(([elA], [elB]) =>
      elA.compareDocumentPosition(elB) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
    );
  c = [];
  var remainingRange = rangeAt.cloneRange(),
    hasOverride = false;
  for (let [providerEl, { getText: getText }] of providers) {
    if (h?.contains(providerEl)) continue;
    var h = remainingRange.cloneRange();
    h.setEndBefore(providerEl);
    c.push(getRangeVisibleText(h, false));
    h = getText(rangeAt, b);
    hasOverride ||= h !== null;
    c.push(h ?? getRangeVisibleText(clampRangeToElement(rangeAt, providerEl), false));
    remainingRange.setStartAfter(providerEl);
    h = providerEl;
  }
  if (!hasOverride) return null;
  c.push(getRangeVisibleText(remainingRange, false));
  return c.join("");
}
export function buildUriWithGroupKey(fileUri, groupKey) {
  return fileUri ? (groupKey ? `${fileUri}?key=${groupKey}` : fileUri) : "";
}
export function parseUriWithGroupKey(fileUri) {
  if (!fileUri)
    return {
      fileUri: "",
    };
  var groupKey = typeof fileUri === "string" ? parseUri(fileUri) : fileUri;
  fileUri = groupKey
    .with({
      query: null,
      fragment: null,
    })
    .toString();
  groupKey = groupKey.query
    ? (new URLSearchParams(groupKey.query).get("key") ?? undefined)
    : undefined;
  return {
    fileUri: fileUri,
    groupKey: groupKey,
  };
}
export function getQuotableSelection(container) {
  if (!container) return null;
  var selection = window.getSelection();
  return selection && selection.rangeCount !== 0
    ? extractQuotableRange(selection.getRangeAt(0), container)
    : null;
}
export function extractQuotableRange(range, container) {
  var parts = [],
    minLeft = Infinity,
    minTop = Infinity,
    maxRight = -Infinity,
    maxBottom = -Infinity,
    hasRect = false;
  for (let { el: el, clamped: clamped } of iterQuotableElements(range, container)) {
    range = el.ownerDocument ?? document;
    container = "";
    let prevBlock = null,
      pendingWhitespace = "";
    for (let { node: node, start: start, end: end } of iterQuotableTextNodes(clamped, el)) {
      var l = (node.textContent ?? "").slice(start, end);
      if (!l.trim()) {
        pendingWhitespace += l;
        continue;
      }
      let quotableBlockAncestor = findQuotableBlockAncestor(node, el);
      if (container && prevBlock && quotableBlockAncestor !== prevBlock) {
        container += "\n";
      } else {
        if (pendingWhitespace) {
          container += pendingWhitespace;
        }
      }
      pendingWhitespace = "";
      container += l;
      prevBlock = quotableBlockAncestor;
      l = range.createRange();
      l.setStart(node, start);
      l.setEnd(node, end);
      for (let rect of Array.from(l.getClientRects())) {
        if (!(rect.width <= 0 || rect.height <= 0)) {
          hasRect = true;
          minLeft = Math.min(minLeft, rect.left);
          minTop = Math.min(minTop, rect.top);
          maxRight = Math.max(maxRight, rect.right);
          maxBottom = Math.max(maxBottom, rect.bottom);
        }
      }
    }
    if ((range = container.trim())) {
      parts.push(range);
    }
  }
  return {
    text: parts.join("\n\n"),
    rect: hasRect ? new DOMRect(minLeft, minTop, maxRight - minLeft, maxBottom - minTop) : null,
  };
}
function iterQuotableElements(selectionRange, container) {
  return (function* () {
    let elements = Array.from(container.querySelectorAll("[data-quotable]")).filter(
      (item) => !hasQuotableAncestor(item, container)
    );
    for (let el of elements) {
      if (!selectionRange.intersectsNode(el)) continue;
      let clamped = selectionRange.cloneRange(),
        range = (el.ownerDocument ?? document).createRange();
      range.selectNodeContents(el);
      if (clamped.compareBoundaryPoints(Range.START_TO_START, range) < 0) {
        clamped.setStart(range.startContainer, range.startOffset);
      }
      if (clamped.compareBoundaryPoints(Range.END_TO_END, range) > 0) {
        clamped.setEnd(range.endContainer, range.endOffset);
      }
      yield {
        el: el,
        clamped: clamped,
      };
    }
  })();
}
function isQuoteSearchIgnoredNode(node, container, includeMathml = false) {
  if (isFindIgnoredNode(node)) return true;
  if (!includeMathml)
    for (node = node.parentElement; node && node !== container; node = node.parentElement)
      if (node.classList.contains("katex-mathml")) return true;
  return false;
}
function iterQuotableTextNodes(clamped, element) {
  return (function* () {
    let treeWalker = (element.ownerDocument ?? document).createTreeWalker(
        element,
        NodeFilter.SHOW_TEXT,
        {
          acceptNode(textNode) {
            return !clamped.intersectsNode(textNode) || isQuoteSearchIgnoredNode(textNode, element)
              ? NodeFilter.FILTER_REJECT
              : NodeFilter.FILTER_ACCEPT;
          },
        }
      ),
      node;
    for (; (node = treeWalker.nextNode());) {
      let length = node.textContent?.length ?? 0,
        start = node === clamped.startContainer ? clamped.startOffset : 0,
        end = node === clamped.endContainer ? clamped.endOffset : length;
      if (start < end) {
        yield {
          node: node,
          start: start,
          end: end,
        };
      }
    }
  })();
}
function hasQuotableAncestor(item, container) {
  for (item = item.parentElement; item && item !== container; item = item.parentElement)
    if (item.hasAttribute("data-quotable")) return true;
  return false;
}
function findQuotableBlockAncestor(node, container) {
  var inlineAncestor = node.parentElement?.closest("[data-quotable-inline], .katex-html"),
    el = null;
  if (inlineAncestor && inlineAncestor !== container && container.contains(inlineAncestor))
    for (
      el = inlineAncestor, inlineAncestor = inlineAncestor.parentElement;
      inlineAncestor && inlineAncestor !== container;
      inlineAncestor = inlineAncestor.parentElement
    ) {
      if (inlineAncestor.matches("[data-quotable-inline], .katex-html")) el = inlineAncestor;
    }
  node = node.parentElement;
  if (el && el.parentElement) {
    node = el.parentElement;
  }
  for (el = node; el && el !== container; el = el.parentElement) {
    node = getComputedStyle(el).display;
    if (!node.startsWith("inline") && node !== "contents") return el;
  }
  return container;
}
function findBlockElementForQuote(container, search, includeMathml = false) {
  for (
    var treeWalker = (container.ownerDocument ?? document).createTreeWalker(
        container,
        NodeFilter.SHOW_TEXT,
        {
          acceptNode(node) {
            return isQuoteSearchIgnoredNode(node, container, includeMathml)
              ? NodeFilter.FILTER_REJECT
              : NodeFilter.FILTER_ACCEPT;
          },
        }
      ),
      normalizedText = "",
      prevBlock = null,
      pendingWhitespace = "",
      hadTrailingSpace = false,
      blockOffsets = [],
      textNode;
    (textNode = treeWalker.nextNode());
  ) {
    let textContent = textNode.textContent ?? "";
    if (!textContent) continue;
    if (!textContent.trim()) {
      pendingWhitespace += textContent;
      continue;
    }
    textNode = findQuotableBlockAncestor(textNode, container);
    let hasLeadingSpace = /^\s/.test(textContent);
    if (
      normalizedText &&
      ((prevBlock && textNode !== prevBlock) ||
        pendingWhitespace.length > 0 ||
        hadTrailingSpace ||
        hasLeadingSpace)
    ) {
      normalizedText += " ";
    }
    pendingWhitespace = "";
    prevBlock = textContent.trim().replace(/\s+/g, " ");
    normalizedText += prevBlock;
    prevBlock = textNode;
    hadTrailingSpace = /\s$/.test(textContent);
    blockOffsets.push({
      block: textNode instanceof HTMLElement ? textNode : container,
      end: normalizedText.length,
    });
  }
  search = normalizedText.indexOf(search);
  if (search === -1) return null;
  for (let entry of blockOffsets) if (entry.end > search) return entry.block;
  return container;
}
export function registerScrollToQuoteCallback(container, scrollToQuote) {
  scrollToQuoteCallbacks.set(container, scrollToQuote);
  return () => {
    if (scrollToQuoteCallbacks.get(container) === scrollToQuote) {
      scrollToQuoteCallbacks.delete(container);
    }
  };
}
function scrollToAndHighlightElement(element, behavior = "smooth") {
  for (var ancestor = element; ancestor;) {
    if (ancestor.tagName.toLowerCase() === "details") ancestor.open = true;
    ancestor = ancestor.parentElement;
  }
  element.scrollIntoView?.({
    behavior: behavior,
    block: "center",
  });
  if (!element.hasAttribute("data-quote-highlighted")) {
    let transition = element.style.transition,
      backgroundColor = element.style.backgroundColor;
    element.setAttribute("data-quote-highlighted", "true");
    element.style.transition = "background-color 0.3s ease";
    element.style.backgroundColor = "color-mix(in srgb, var(--primary) 18%, transparent)";
    setTimeout(() => {
      element.style.backgroundColor = backgroundColor;
      setTimeout(() => {
        element.style.transition = transition;
        element.removeAttribute("data-quote-highlighted");
      }, 300);
    }, 1500);
  }
}
export function scrollToQuotedMatch(
  search,
  originElement,
  container,
  searchForward = true,
  onMatchFound,
  behavior = "smooth"
) {
  var quotableElements = Array.from(container.querySelectorAll("[data-quotable]")).filter(
      (item) => !hasQuotableAncestor(item, container)
    ),
    originIndex = -1;
  if (originElement) {
    originIndex = quotableElements.findIndex((item) => item.contains(originElement));
  }
  var candidateIndices = [];
  if (originIndex !== -1) {
    for (let m = originIndex - 1; m >= 0; m--) candidateIndices.push(m);
    if (searchForward)
      for (
        searchForward = originIndex + 1;
        searchForward < quotableElements.length;
        searchForward++
      )
        candidateIndices.push(searchForward);
  } else
    for (searchForward = quotableElements.length - 1; searchForward >= 0; searchForward--)
      candidateIndices.push(searchForward);
  for (let index of candidateIndices)
    if ((searchForward = findBlockElementForQuote(quotableElements[index], search, false))) {
      onMatchFound?.();
      scrollToAndHighlightElement(searchForward, behavior);
      return true;
    }
  for (let candidateIndex of candidateIndices) {
    candidateIndices = quotableElements[candidateIndex];
    if (!candidateIndices.querySelector(".katex-mathml")) continue;
    if ((candidateIndices = findBlockElementForQuote(candidateIndices, search, true))) {
      onMatchFound?.();
      scrollToAndHighlightElement(candidateIndices, behavior);
      return true;
    }
  }
  return false;
}
function getDriveIconKindFromMime(mimeType) {
  switch (mimeType) {
    case "application/vnd.google-apps.document":
      return "document";
    case "application/vnd.google-apps.spreadsheet":
      return "spreadsheet";
    case "application/vnd.google-apps.presentation":
      return "presentation";
    case "application/vnd.google-apps.folder":
      return "folder";
    default:
      return "drive";
  }
}
function truncatePreviewText(text) {
  text = text.replace(/\s+/g, " ").trim();
  return text.length <= 25 ? text : `${text.substr(0, 25)}\u2026`;
}
function tryGetFileFsPath(uriString) {
  try {
    let uri = parseUri(uriString);
    if (uri.scheme === "file") return uri.fsPath;
  } catch (error) {
    console.warn(`[ContextScopeItemPill] Failed to parse URI: "${uriString}"`, error);
  }
}
function CommentTooltipGroupHeader({
  group: group,
  getUrlTabIcon: getUrlTabIcon,
  artifactsDir: artifactsDir,
  onGroupClick: onGroupClick,
  onCommentClick: onCommentClick,
}) {
  var enabled = group.kind === "webpage",
    firstComment = group.comments[0],
    isClickable = enabled && !(!onGroupClick && !onCommentClick) && !!firstComment,
    { openWebUrlExternally: openWebUrlExternally } = useLinkOpenPolicy({
      enabled: enabled,
    });
  enabled = React.useCallback(
    (url, event, options) => {
      if (
        options?.useExternalBrowser ||
        options?.target === "external" ||
        (event && !isPlainLeftClick(event))
      ) {
        openWebUrlExternally(url);
      } else {
        if (firstComment) {
          if (onGroupClick) {
            onGroupClick(firstComment.diffGroup);
          } else {
            onCommentClick?.(firstComment.comment, firstComment.diffGroup);
          }
        }
      }
    },
    [firstComment, onCommentClick, onGroupClick, openWebUrlExternally]
  );
  return (
    <div className="flex items-center justify-between gap-4 pb-0.5">
      <div className="min-w-0">
        <IconPill
          fileUri={group.uri}
          getUrlTabIcon={getUrlTabIcon}
          pageTitle={group.pageTitle}
          artifactsDir={artifactsDir}
          openUri={isClickable ? enabled : undefined}
          preferCustomOpenUriOnPrimaryClick
          draggable={false}
          className={isClickable ? "select-none cursor-pointer" : "select-none cursor-default"}
        />
      </div>
      <span
        className="inline-flex items-center justify-center min-w-4 h-4 px-1 text-[10px] font-semibold leading-none rounded-full bg-secondary text-secondary-foreground select-none shrink-0"
        data-testid="comment-group-count"
        data-count={group.comments.length}
        aria-label={`${group.comments.length} ${group.comments.length === 1 ? "comment" : "comments"}`}
      >
        {group.comments.length}
      </span>
    </div>
  );
}
function sortCommentsByLocation(comments) {
  return [...comments].sort((commentA, commentB) => {
    var keyA = commentA.diffGroup.uri,
      keyB = commentB.diffGroup.uri;
    if (keyA !== keyB) return keyA.localeCompare(keyB);
    keyA = commentA.comment.startLine ?? Number.MAX_SAFE_INTEGER;
    keyB = commentB.comment.startLine ?? Number.MAX_SAFE_INTEGER;
    return keyA !== keyB
      ? keyA - keyB
      : (commentA.comment.endLine ?? Number.MAX_SAFE_INTEGER) -
          (commentB.comment.endLine ?? Number.MAX_SAFE_INTEGER);
  });
}
function formatLineRangeLabel(item) {
  var startLine = item.startLine;
  item = item.endLine;
  return startLine === undefined && item === undefined
    ? null
    : startLine !== undefined && item !== undefined
      ? startLine === item
        ? `L${startLine}`
        : `L${startLine}-${item}`
      : `L${startLine ?? item}`;
}
function isEditableTargetElement(element) {
  return !!(
    element?.closest(
      'input, textarea, [contenteditable]:not([contenteditable="false"]), .monaco-editor, .xterm'
    ) ||
    (element instanceof HTMLElement && element.isContentEditable)
  );
}
function wrapFragmentWithAncestors(fragment, rangeAt, doc) {
  for (
    rangeAt =
      rangeAt.commonAncestorContainer instanceof Element
        ? rangeAt.commonAncestorContainer
        : rangeAt.commonAncestorContainer.parentElement;
    rangeAt && rangeAt !== doc.body;
  ) {
    if (
      rangeAt.matches(
        "h1, h2, h3, h4, h5, h6, pre, code, .code-block, a, strong, b, em, i, blockquote, table, thead, tbody, tfoot, tr"
      )
    ) {
      let wrapper = rangeAt.cloneNode(false);
      if (wrapper instanceof Element) {
        wrapper.removeAttribute("style");
        wrapper.removeAttribute("id");
        if (rangeAt.classList.contains("code-block")) {
          wrapper.className = "code-block";
        } else {
          wrapper.removeAttribute("class");
        }
      }
      wrapper.appendChild(fragment);
      fragment = wrapper;
    }
    if (
      rangeAt.matches(
        "h1, h2, h3, h4, h5, h6, pre, .code-block, blockquote, p, li, td, th, table, div:not(.code-line):not(.line-content), section, article"
      )
    )
      break;
    rangeAt = rangeAt.parentElement;
  }
  return fragment;
}
function convertCodeBlockToPre(codeBlock, doc) {
  var element = doc.createElement("pre"),
    codeEl = element.appendChild(doc.createElement("code"));
  doc = Array.from(codeBlock.querySelectorAll(".line-content, .code-line")).filter(
    (item) => !item.querySelector(".line-content")
  );
  if (doc.length > 0) {
    doc.forEach((item, index) => {
      if (index > 0) {
        codeEl.append("\n");
      }
      codeEl.append(...Array.from(item.childNodes));
    });
  } else {
    codeEl.append(...Array.from(codeBlock.childNodes));
  }
  return element;
}
function extractRenderedPlainText(element, doc, whiteSpace) {
  if (!doc.body) return (element.textContent ?? "").replace(/^\n+|\n+$/g, "");
  element.style.cssText = `position:fixed;left:-99999px;top:-99999px;opacity:0;pointer-events:none;white-space:${whiteSpace || "normal"};`;
  doc.body.appendChild(element);
  try {
    return (element.innerText || element.textContent || "").replace(/^\n+|\n+$/g, "");
  } finally {
    element.remove();
    element.removeAttribute("style");
  }
}
function getNormalizedSelectionContent(doc = document, targetElement) {
  targetElement = targetElement ?? doc.activeElement;
  if (targetElement instanceof HTMLInputElement || targetElement instanceof HTMLTextAreaElement)
    return null;
  targetElement = doc.getSelection();
  if (!targetElement || targetElement.isCollapsed || targetElement.rangeCount === 0) return null;
  var rangeAt = targetElement.getRangeAt(0),
    startElement =
      rangeAt.startContainer instanceof Element
        ? rangeAt.startContainer
        : rangeAt.startContainer.parentElement,
    endElement =
      rangeAt.endContainer instanceof Element
        ? rangeAt.endContainer
        : rangeAt.endContainer.parentElement;
  if (isEditableTargetElement(startElement) || isEditableTargetElement(endElement)) return null;
  try {
    var virtualizedText = getVirtualizedRangeText(rangeAt, true);
    if (virtualizedText !== null) {
      let plainText = virtualizedText.trim();
      return plainText
        ? {
            html: "",
            plainText: plainText,
          }
        : null;
    }
    let whiteSpace = startElement
        ? (doc.defaultView ?? window).getComputedStyle(startElement).whiteSpace
        : "normal",
      element = doc.createElement("div");
    for (virtualizedText = 0; virtualizedText < targetElement.rangeCount; virtualizedText++) {
      let rangeAt = targetElement.getRangeAt(virtualizedText);
      element.appendChild(wrapFragmentWithAncestors(rangeAt.cloneContents(), rangeAt, doc));
    }
    for (let ignoredEl of Array.from(
      element.querySelectorAll(
        ".select-none, .line-number, button, svg, script, iframe, object, embed, noscript, style"
      )
    )) {
      if (!element.contains(ignoredEl)) continue;
      let selectTextEls = Array.from(ignoredEl.querySelectorAll(".select-text"));
      if (selectTextEls.length > 0)
        ignoredEl.replaceWith(...selectTextEls.flatMap((item) => Array.from(item.childNodes)));
      else if (ignoredEl.matches('[data-quotable-inline="true"]')) {
        for (let iconEl of Array.from(ignoredEl.querySelectorAll(".google-symbols, svg, img")))
          iconEl.remove();
        ignoredEl.replaceWith(...Array.from(ignoredEl.childNodes));
      } else ignoredEl.remove();
    }
    for (let cellWrapper of Array.from(
      element.querySelectorAll("th > div.inline-block, td > div.inline-block")
    )) {
      if (cellWrapper.className.trim() === "inline-block")
        cellWrapper.replaceWith(...Array.from(cellWrapper.childNodes));
    }
    for (let codeBlock of Array.from(element.querySelectorAll(".code-block"))) {
      if (!codeBlock.closest("pre")) codeBlock.replaceWith(convertCodeBlockToPre(codeBlock, doc));
    }
    let plainText = extractRenderedPlainText(element, doc, whiteSpace);
    if (!plainText.trim()) return null;
    for (let styledEl of Array.from(element.querySelectorAll("[style]"))) {
      for (let styleProp of STRIPPED_CLIPBOARD_STYLE_PROPS)
        styledEl.style.removeProperty(styleProp);
      if (styledEl.style.length === 0) {
        styledEl.removeAttribute("style");
      }
    }
    for (let headingEl of Array.from(element.querySelectorAll("h1, h2, h3, h4, h5, h6")))
      if (!headingEl.querySelector("b, strong")) {
        let element = doc.createElement("b");
        element.append(...Array.from(headingEl.childNodes));
        headingEl.appendChild(element);
      }
    return {
      html: element.innerHTML.trim(),
      plainText: plainText,
    };
  } catch (error) {
    console.warn("Failed to normalize copied clipboard content: ", error);
    return null;
  }
}
async function writeNormalizedClipboardContent(normalizedSelectionContent) {
  let clipboard = navigator.clipboard;
  if (normalizedSelectionContent.html && clipboard?.write && typeof ClipboardItem !== "undefined")
    try {
      await clipboard.write([
        new ClipboardItem({
          "text/html": new Blob([normalizedSelectionContent.html], {
            type: "text/html",
          }),
          "text/plain": new Blob([normalizedSelectionContent.plainText], {
            type: "text/plain",
          }),
        }),
      ]);
      return;
    } catch {}
  await copyTextToClipboard(normalizedSelectionContent.plainText);
}
function normalizeClipboardCopyEvent(event, doc = document) {
  if (
    !event.defaultPrevented &&
    event.clipboardData &&
    (doc = getNormalizedSelectionContent(
      doc,
      event.target instanceof Element ? event.target : doc.activeElement
    ))
  ) {
    if (doc.html) {
      event.clipboardData.setData("text/html", doc.html);
    }
    event.clipboardData.setData("text/plain", doc.plainText);
    event.preventDefault();
  }
}
export function acquireDocumentCopyListener() {
  var doc = document,
    refCount = copyListenerRefCounts.get(doc) ?? 0;
  if (refCount === 0) {
    doc.addEventListener("copy", handleDocumentCopyEvent);
  }
  copyListenerRefCounts.set(doc, refCount + 1);
  var released = false;
  return () => {
    if (!released) {
      released = true;
      var nextRefCount = (copyListenerRefCounts.get(doc) ?? 1) - 1;
      if (nextRefCount <= 0) {
        copyListenerRefCounts.delete(doc);
        doc.removeEventListener("copy", handleDocumentCopyEvent);
      } else {
        copyListenerRefCounts.set(doc, nextRefCount);
      }
    }
  };
}
function items() {
  return [createCopyMenuItem()];
}
export function items2(event) {
  event = event?.target;
  var normalizedSelectionContent = getNormalizedSelectionContent(
    document,
    event instanceof Element ? event : null
  );
  return normalizedSelectionContent
    ? [
        {
          id: "copy",
          label: "Copy",
          onClick: () => {
            writeNormalizedClipboardContent(normalizedSelectionContent).then(() => {
              announceToScreenReader("Copied to clipboard");
            });
          },
        },
      ]
    : [];
}
function resolvePermissionsV2InEffect(adminControlsState, permissionV2Flag) {
  return adminControlsState.fetchStatus !== "loaded" || adminControlsState.stale
    ? adminControlsState.personalConsumer
      ? permissionV2Flag
      : undefined
    : permissionV2Flag &&
        (!adminControlsState.adminControlsApplicable || adminControlsState.permissionPresetLocked);
}
function isPermissionsV2Unavailable(adminControlsState) {
  return adminControlsState.adminControlsApplicable
    ? adminControlsState.permissionsV2InEffect !== true
    : adminControlsState.permissionsV2InEffect === undefined;
}
function getPermissionV2FlagProvider() {
  try {
    return getExperimentEnabledProvider(getMendelExperimentProvider(), "permission-v2");
  } catch {}
}
function useAdminControlsState(context2, initialAdminControls) {
  var [adminControls, setAdminControls] = React.useState(initialAdminControls),
    personalConsumer = useSelector(selectCurrentAuthState),
    current = JSON.stringify([
      personalConsumer?.state,
      personalConsumer?.context.authMode,
      personalConsumer?.context.project,
      personalConsumer?.context.selectedLicense?.projectId,
      personalConsumer?.context.selectedLicense?.userTier,
      personalConsumer?.context.authSuccessCount,
    ]),
    [fetchStatus, setFetchStatus] = React.useState(() =>
      initialAdminControls || !context2?.fetchAdminControls ? "loaded" : "loading"
    ),
    ref = React.useRef(0),
    [requestedEpoch, setRequestedEpoch] = React.useState(0),
    [loadedEpoch, setLoadedEpoch] = React.useState(0),
    ref2 = React.useRef(current);
  ref2.current = current;
  var [loadedAccountKey, setLoadedAccountKey] = React.useState(
      initialAdminControls ? current : undefined
    ),
    refresh = React.useCallback(async () => {
      if (context2?.fetchAdminControls) {
        var fetchEpoch = ref.current,
          fetchAccountKey = ref2.current;
        try {
          let adminControls = await context2.fetchAdminControls();
          setFetchStatus("loaded");
          setAdminControls(adminControls);
          setLoadedEpoch(fetchEpoch);
          setLoadedAccountKey(fetchAccountKey);
        } catch (error) {
          undefined;
          setFetchStatus((prevStatus) => (prevStatus === "loaded" ? prevStatus : "failed"));
          console.error("[AdminControlsContext] Failed to fetch admin controls", error);
        }
      } else {
        setLoadedEpoch(ref.current);
        setLoadedAccountKey(ref2.current);
        setFetchStatus("loaded");
      }
    }, [context2]);
  React.useEffect(() => {
    refresh();
  }, [refresh]);
  var invalidateAndRefresh = React.useCallback(() => {
      ref.current += 1;
      setRequestedEpoch(ref.current);
      refresh();
    }, [refresh]),
    [permissionV2Flag, setPermissionV2Flag] = React.useState(
      () => getPermissionV2FlagProvider()?.getState() ?? false
    );
  React.useEffect(() => {
    var permissionV2FlagProvider = getPermissionV2FlagProvider();
    if (permissionV2FlagProvider) {
      var currentFlag = permissionV2FlagProvider.getState();
      setPermissionV2Flag(currentFlag);
      var subscription = permissionV2FlagProvider.onDidChange((nextFlag) => {
        if (nextFlag !== currentFlag) {
          currentFlag = nextFlag;
          setPermissionV2Flag(nextFlag);
          invalidateAndRefresh();
        }
      });
      return () => {
        subscription.dispose();
      };
    }
  }, [invalidateAndRefresh]);
  var ref3 = React.useRef(current);
  React.useEffect(() => {
    if (ref3.current !== current) {
      ref3.current = current;
      invalidateAndRefresh();
    }
  }, [current, invalidateAndRefresh]);
  React.useEffect(() => {
    var handleFocus = () => {
      refresh();
    };
    window.addEventListener("focus", handleFocus);
    return () => {
      window.removeEventListener("focus", handleFocus);
    };
  }, [refresh]);
  React.useEffect(() => {
    if (fetchStatus === "loading") {
      var timeoutId = setTimeout(() => {
        setFetchStatus((prev) => (prev === "loading" ? "failed" : prev));
      }, 1e4);
      return () => {
        clearTimeout(timeoutId);
      };
    }
  }, [fetchStatus]);
  var stale = personalConsumer !== undefined && personalConsumer.state !== "signedIn",
    isOutdated = loadedEpoch !== requestedEpoch || loadedAccountKey !== current;
  stale = isOutdated || stale;
  personalConsumer =
    personalConsumer?.state === "signedIn" && personalConsumer.context.isGcpTos === false;
  var shouldRetry = fetchStatus === "failed" || isOutdated;
  React.useEffect(() => {
    if (shouldRetry) {
      var intervalId = setInterval(() => {
        refresh();
      }, 3e4);
      return () => {
        clearInterval(intervalId);
      };
    }
  }, [shouldRetry, refresh]);
  return {
    adminControls: adminControls,
    fetchStatus: fetchStatus,
    stale: stale,
    accountKey: current,
    personalConsumer: personalConsumer,
    permissionV2Flag: permissionV2Flag,
    refresh: refresh,
  };
}
function isPresetBlockedByPolicies(
  presetKey,
  adminControls,
  isAutoExecAllowed,
  isFileAccessAllowed
) {
  if (!adminControls.adminControlsApplicable) return false;
  var f = permissionPresets[presetKey];
  if (!f) return false;
  f = f.prefValues.nonWorkspaceFileAccessPolicy;
  return (
    !isAutoExecAllowed(
      getPresetAutoExecutionPolicy(presetKey),
      adminControls.terminalCommandAutoExecutionPolicy
    ) ||
    (f === codeiumCommonPb.AgentSettingPolicy.ALLOW &&
      !isFileAccessAllowed(f, adminControls.outsideWorkspaceFileAccessPolicy))
  );
}
function getEnabledPermissionPresets(presetOverrides = {}) {
  return ALL_PERMISSION_PRESET_ORDER.filter(
    (item) => presetOverrides[item] ?? DEFAULT_PERMISSION_PRESETS.includes(item)
  );
}
export function isSandboxPermissionPreset(presetKey) {
  return !!permissionPresets[presetKey]?.prefValues.enableTerminalSandbox;
}
function partitionPermissionPresets(presetOverrides, sandboxSupported) {
  presetOverrides = getEnabledPermissionPresets(presetOverrides ?? {});
  return {
    options: presetOverrides.filter(
      (item) => !(!sandboxSupported && isSandboxPermissionPreset(item))
    ),
    sandboxHidden: presetOverrides.filter(
      (item) => !sandboxSupported && isSandboxPermissionPreset(item)
    ),
  };
}
function formatSandboxHiddenNotice(sandboxHidden) {
  if (sandboxHidden.length !== 0)
    return `${sandboxHidden.map((item) => permissionPresets[item].label).join(" and ")} ${sandboxHidden.length > 1 ? "need" : "needs"} the terminal sandbox, which isn't available on this host.`;
}
function resolveEffectivePermissionPreset(
  permissionPreset,
  autoExecutionPolicy,
  isCloudProject = {}
) {
  var remote =
      (isCloudProject.remote ||
        (isCloudProject.default === true ? !isByoaEnabled() : isSandboxSupported())) &&
      isCloudProject.default !== false,
    defaultPreset = remote ? "default" : "request_review";
  switch (permissionPreset) {
    case codeiumCommonPb.AgentPermissionPreset.REQUEST_REVIEW:
      return "request_review";
    case codeiumCommonPb.AgentPermissionPreset.DEFAULT:
      return defaultPreset;
    case codeiumCommonPb.AgentPermissionPreset.VETTED:
    case codeiumCommonPb.AgentPermissionPreset.AUTO:
      return remote && isCloudProject.auto ? "auto" : defaultPreset;
    case codeiumCommonPb.AgentPermissionPreset.TURBO:
      return "turbo";
  }
  return autoExecutionPolicy === codeiumCommonPb.CascadeCommandsAutoExecution.EAGER
    ? "turbo"
    : autoExecutionPolicy === codeiumCommonPb.CascadeCommandsAutoExecution.AUTO
      ? remote && isCloudProject.auto
        ? "auto"
        : defaultPreset
      : defaultPreset;
}
function computeSandboxFallbackPrefs(getPrefValue, sandboxSupported = isSandboxSupported()) {
  if (!sandboxSupported) {
    var fallbackPrefs = getPrefValue("enableTerminalSandbox");
    sandboxSupported = getPrefValue("cascadeAutoExecutionPolicy");
    getPrefValue = getPrefValue("permissionPreset");
    var cascadeAutoExecutionPolicy = fallbackPrefs === true;
    fallbackPrefs =
      sandboxSupported === codeiumCommonPb.CascadeCommandsAutoExecution.PROCEED_IN_SANDBOX ||
      sandboxSupported === codeiumCommonPb.CascadeCommandsAutoExecution.AUTO;
    var permissionPreset =
      getPrefValue === codeiumCommonPb.AgentPermissionPreset.DEFAULT ||
      getPrefValue === codeiumCommonPb.AgentPermissionPreset.AUTO ||
      getPrefValue === codeiumCommonPb.AgentPermissionPreset.VETTED;
    if (cascadeAutoExecutionPolicy || fallbackPrefs || permissionPreset) {
      fallbackPrefs = {};
      if (cascadeAutoExecutionPolicy) fallbackPrefs.enableTerminalSandbox = false;
      cascadeAutoExecutionPolicy =
        getPrefValue == null || getPrefValue === codeiumCommonPb.AgentPermissionPreset.UNSPECIFIED;
      cascadeAutoExecutionPolicy = (permissionPreset =
        getPrefValue === codeiumCommonPb.AgentPermissionPreset.TURBO ||
        (cascadeAutoExecutionPolicy &&
          sandboxSupported === codeiumCommonPb.CascadeCommandsAutoExecution.EAGER))
        ? codeiumCommonPb.CascadeCommandsAutoExecution.EAGER
        : codeiumCommonPb.CascadeCommandsAutoExecution.OFF;
      permissionPreset = permissionPreset
        ? codeiumCommonPb.AgentPermissionPreset.TURBO
        : codeiumCommonPb.AgentPermissionPreset.REQUEST_REVIEW;
      if (sandboxSupported !== cascadeAutoExecutionPolicy)
        fallbackPrefs.cascadeAutoExecutionPolicy = cascadeAutoExecutionPolicy;
      if (getPrefValue !== permissionPreset) fallbackPrefs.permissionPreset = permissionPreset;
      return Object.keys(fallbackPrefs).length > 0 ? fallbackPrefs : undefined;
    }
  }
}
async function applySandboxFallbackPrefs(
  settingsProvider,
  sandboxSupported = isSandboxSupported()
) {
  if (typeof settingsProvider.setPrefValues !== "function") return false;
  let sandboxFallbackPrefs = computeSandboxFallbackPrefs(
    (prefKey) => settingsProvider.getPrefValue(prefKey),
    sandboxSupported
  );
  if (!sandboxFallbackPrefs) return false;
  await settingsProvider.setPrefValues(sandboxFallbackPrefs);
  return true;
}
export function toAgentPermissionPresetEnum(presetKey) {
  switch (presetKey) {
    case "request_review":
      return codeiumCommonPb.AgentPermissionPreset.REQUEST_REVIEW;
    case "default":
      return codeiumCommonPb.AgentPermissionPreset.DEFAULT;
    case "auto":
      return codeiumCommonPb.AgentPermissionPreset.AUTO;
    case "turbo":
      return codeiumCommonPb.AgentPermissionPreset.TURBO;
  }
}
export function fromAgentPermissionPresetEnum(preset) {
  switch (preset) {
    case codeiumCommonPb.AgentPermissionPreset.REQUEST_REVIEW:
      return "request_review";
    case codeiumCommonPb.AgentPermissionPreset.DEFAULT:
      return "default";
    case codeiumCommonPb.AgentPermissionPreset.AUTO:
      return "auto";
    case codeiumCommonPb.AgentPermissionPreset.TURBO:
      return "turbo";
  }
}
export function getPermissionPresetKey(preset) {
  switch (preset) {
    case codeiumCommonPb.AgentPermissionPreset.REQUEST_REVIEW:
      return "request_review";
    case codeiumCommonPb.AgentPermissionPreset.AUTO:
    case codeiumCommonPb.AgentPermissionPreset.VETTED:
      return "auto";
    case codeiumCommonPb.AgentPermissionPreset.TURBO:
      return "turbo";
    default:
      return "default";
  }
}
export function formatAutoExecutionPolicyLabel(policy) {
  switch (policy) {
    case codeiumCommonPb.CascadeCommandsAutoExecution.EAGER:
      return "Always Proceed";
    case codeiumCommonPb.CascadeCommandsAutoExecution.AUTO:
      return "Auto";
    case codeiumCommonPb.CascadeCommandsAutoExecution.OFF:
      return "Require Review";
    default:
      return "Proceed in Sandbox";
  }
}
function resolveProjectPermissionPreset(projectSettings, isCloudProject = {}) {
  return projectSettings &&
    ((projectSettings.sandboxMode !== undefined && projectSettings.sandboxMode !== null) ||
      projectSettings.permissionPreset ||
      projectSettings.autoExecutionPolicy ||
      projectSettings.fileAccessPolicy)
    ? resolveEffectivePermissionPreset(
        projectSettings.permissionPreset,
        projectSettings.autoExecutionPolicy,
        isCloudProject
      )
    : "use_global";
}
export function permissionPresetV2(projectSettings) {
  return resolveProjectPermissionPreset(projectSettings) !== "use_global";
}
export function permissionPresetToSettings(presetKey, sandboxSupported = isSandboxSupported()) {
  switch (
    presetKey !== "use_global" && !sandboxSupported && isSandboxPermissionPreset(presetKey)
      ? "request_review"
      : presetKey
  ) {
    case "use_global":
      return {
        sandboxMode: undefined,
        autoExecutionPolicy: codeiumCommonPb.CascadeCommandsAutoExecution.UNSPECIFIED,
        fileAccessPolicy: codeiumCommonPb.AgentSettingPolicy.UNSPECIFIED,
        permissionPreset: codeiumCommonPb.AgentPermissionPreset.UNSPECIFIED,
      };
    case "request_review":
      return {
        sandboxMode: false,
        autoExecutionPolicy: codeiumCommonPb.CascadeCommandsAutoExecution.OFF,
        fileAccessPolicy: codeiumCommonPb.AgentSettingPolicy.ASK,
        permissionPreset: codeiumCommonPb.AgentPermissionPreset.REQUEST_REVIEW,
      };
    case "auto":
      return {
        sandboxMode: true,
        autoExecutionPolicy: codeiumCommonPb.CascadeCommandsAutoExecution.AUTO,
        fileAccessPolicy: codeiumCommonPb.AgentSettingPolicy.ASK,
        permissionPreset: codeiumCommonPb.AgentPermissionPreset.AUTO,
      };
    case "turbo":
      return {
        sandboxMode: false,
        autoExecutionPolicy: codeiumCommonPb.CascadeCommandsAutoExecution.EAGER,
        fileAccessPolicy: codeiumCommonPb.AgentSettingPolicy.ALLOW,
        permissionPreset: codeiumCommonPb.AgentPermissionPreset.TURBO,
      };
    default:
      return {
        sandboxMode: true,
        autoExecutionPolicy: codeiumCommonPb.CascadeCommandsAutoExecution.PROCEED_IN_SANDBOX,
        fileAccessPolicy: codeiumCommonPb.AgentSettingPolicy.DENY,
        permissionPreset: codeiumCommonPb.AgentPermissionPreset.DEFAULT,
      };
  }
}
export function mapAutoExecutionToPreset(
  autoExecutionPolicy,
  sandboxSupported = isSandboxSupported()
) {
  switch (autoExecutionPolicy) {
    case codeiumCommonPb.CascadeCommandsAutoExecution.OFF:
      return codeiumCommonPb.AgentPermissionPreset.REQUEST_REVIEW;
    case codeiumCommonPb.CascadeCommandsAutoExecution.EAGER:
      return codeiumCommonPb.AgentPermissionPreset.TURBO;
    case codeiumCommonPb.CascadeCommandsAutoExecution.AUTO:
      return sandboxSupported
        ? codeiumCommonPb.AgentPermissionPreset.AUTO
        : codeiumCommonPb.AgentPermissionPreset.REQUEST_REVIEW;
    case codeiumCommonPb.CascadeCommandsAutoExecution.PROCEED_IN_SANDBOX:
      return sandboxSupported
        ? codeiumCommonPb.AgentPermissionPreset.DEFAULT
        : codeiumCommonPb.AgentPermissionPreset.REQUEST_REVIEW;
    default:
      return codeiumCommonPb.AgentPermissionPreset.UNSPECIFIED;
  }
}
export function getPresetAutoExecutionPolicy(presetKey) {
  return permissionPresets[presetKey].prefValues.cascadeAutoExecutionPolicy;
}
export function applyPermissionPresetToProject(
  project,
  presetKey,
  sandboxSupported = isSandboxSupported()
) {
  project = clone(ProjectSchema, project);
  var settings = project.settings
    ? clone(ProjectSettingsSchema, project.settings)
    : create(ProjectSettingsSchema);
  Object.assign(settings, permissionPresetToSettings(presetKey, sandboxSupported));
  project.settings = settings;
  return project;
}
export function extractMcpAllowlistIds(config) {
  if (config) {
    config =
      config.mcpServers && typeof config.mcpServers === "object" ? config.mcpServers : config;
    var set = new Set(),
      localServers = config.local_servers,
      remoteServers = config.remote_servers;
    for (let servers of [localServers, remoteServers])
      if (Array.isArray(servers))
        for (let server of servers)
          if (server && typeof server === "object") {
            localServers = server;
            remoteServers =
              typeof localServers.server_id === "string" ? localServers.server_id : undefined;
            let serverName = typeof localServers.name === "string" ? localServers.name : undefined;
            if (
              (localServers =
                (typeof localServers.id === "string" ? localServers.id : undefined) ??
                remoteServers ??
                serverName)
            ) {
              set.add(localServers);
            }
          }
    if (set.size > 0) return Array.from(set);
    for (let key of Object.keys(config)) {
      if (
        key &&
        !MCP_SERVER_CONTAINER_KEYS.has(key) &&
        config[key] &&
        typeof config[key] === "object"
      )
        set.add(key);
    }
    return set.size > 0 ? Array.from(set) : undefined;
  }
}
function resolveAdminControlsState(
  adminControls,
  sandboxSupported,
  permissionsV2InEffect,
  ignoreLocalSandbox = false
) {
  if (adminControls?.adminControlsApplicable !== true)
    return {
      adminControlsApplicable: false,
      sandboxSupported: sandboxSupported,
      ignoreLocalSandbox: ignoreLocalSandbox,
      sandboxModeRequired: false,
      permissionPresetLocked: false,
      mcpDisabled: false,
      browserDisabled: false,
      browserJavascriptDisabled: false,
      browserJavascriptExecutionPolicy: 3,
      terminalCommandAutoExecutionPolicy: 3,
      outsideWorkspaceFileAccessPolicy: 3,
      adminControls: adminControls,
      permissionsV2InEffect: permissionsV2InEffect,
    };
  var agentControls = adminControls?.agentControls,
    browserDisabled = adminControls?.browserControls,
    javascriptExecutionPolicy = browserDisabled?.javascriptExecutionPolicy;
  browserDisabled = browserDisabled?.browserEnabled === false;
  return {
    adminControlsApplicable: true,
    sandboxSupported: sandboxSupported,
    ignoreLocalSandbox: ignoreLocalSandbox,
    sandboxModeRequired: sandboxSupported && agentControls?.sandboxModeEnabled === true,
    permissionPresetLocked: agentControls?.permissionPresetLocked === true,
    mcpDisabled: adminControls?.mcpControls?.mcpEnabled === false,
    browserDisabled: browserDisabled,
    browserJavascriptDisabled: browserDisabled || javascriptExecutionPolicy === 1,
    browserJavascriptExecutionPolicy: javascriptExecutionPolicy ?? 3,
    terminalCommandAutoExecutionPolicy: agentControls?.terminalCommandAutoExecutionPolicy ?? 0,
    outsideWorkspaceFileAccessPolicy: agentControls?.outsideWorkspaceFileAccessPolicy ?? 0,
    adminControls: adminControls,
    permissionsV2InEffect: permissionsV2InEffect,
  };
}
function isPresetBlockedByAdminPolicy(presetKey, adminControls, sandboxSupported) {
  return isPresetBlockedByPolicies(
    presetKey,
    adminControls,
    (option, adminPolicy) =>
      isAutoExecOptionAllowed(option, adminPolicy, "global", sandboxSupported),
    adminControls.permissionsV2InEffect !== false || adminControls.ignoreLocalSandbox === true
      ? isFileAccessPolicyAllowed
      : () => true
  );
}
function createSettingPolicyEvaluator(adminControlsState) {
  var sandboxSupported = adminControlsState.sandboxSupported ?? true,
    isUnrestricted =
      !adminControlsState.adminControlsApplicable &&
      sandboxSupported &&
      adminControlsState.permissionsV2InEffect !== undefined,
    isSettingDisabled = (settingKey) => {
      if (isUnrestricted) return false;
      settingKey = ADMIN_SETTING_POLICY_RULES[settingKey];
      return settingKey?.isDisabled !== undefined
        ? settingKey.isDisabled(adminControlsState)
        : false;
    },
    isSettingOptionAllowed = (settingKey, option) => {
      if (isUnrestricted) return true;
      settingKey = ADMIN_SETTING_POLICY_RULES[settingKey];
      return settingKey?.isOptionAllowed !== undefined
        ? settingKey.isOptionAllowed(adminControlsState, option)
        : true;
    };
  return {
    isSettingDisabled: isSettingDisabled,
    getEffectiveSettingValue: (settingKey, value) => {
      if (isUnrestricted) return value;
      settingKey = ADMIN_SETTING_POLICY_RULES[settingKey];
      return settingKey?.getEffectiveValue !== undefined
        ? settingKey.getEffectiveValue(adminControlsState, value)
        : value;
    },
    isSettingOptionAllowed: isSettingOptionAllowed,
    getSettingDisabledReason: (settingKey, option) => {
      if (!isUnrestricted) {
        var rule = ADMIN_SETTING_POLICY_RULES[settingKey];
        if (
          rule?.getDisabledReason !== undefined &&
          (rule = rule.getDisabledReason(adminControlsState, option))
        )
          return rule;
        if (
          (option !== undefined && !isSettingOptionAllowed(settingKey, option)) ||
          isSettingDisabled(settingKey)
        )
          return "Disabled by organization policy";
      }
    },
  };
}
function isPermissionPresetAllowed(presetKey, adminControls, sandboxSupported) {
  return (
    !(presetKey === "auto" && isPermissionsV2Unavailable(adminControls)) &&
    (sandboxSupported || !isSandboxPermissionPreset(presetKey)) &&
    !isPresetBlockedByAdminPolicy(presetKey, adminControls, sandboxSupported)
  );
}
async function enforceAdminSettingsPolicy(
  settingsProvider,
  adminControls,
  getEffectiveSettingValue
) {
  if (
    !adminControls.adminControlsApplicable ||
    adminControls.permissionsV2InEffect === undefined ||
    typeof settingsProvider.setPrefValues !== "function"
  )
    return false;
  var enableTerminalSandbox = settingsProvider.getPrefValue("enableTerminalSandbox"),
    currentPreset = settingsProvider.getPrefValue("permissionPreset");
  let prefValue = settingsProvider.getPrefValue("cascadeAutoExecutionPolicy"),
    prefValue2 = settingsProvider.getPrefValue("nonWorkspaceFileAccessPolicy"),
    hasPreset =
      currentPreset != null && currentPreset !== codeiumCommonPb.AgentPermissionPreset.UNSPECIFIED,
    hasAutoExec =
      prefValue != null && prefValue !== codeiumCommonPb.CascadeCommandsAutoExecution.UNSPECIFIED,
    hasFileAccess =
      prefValue2 != null && prefValue2 !== codeiumCommonPb.AgentSettingPolicy.UNSPECIFIED,
    sandboxSupported = adminControls.sandboxSupported ?? true,
    enforceFileAccessPolicy = async () => {
      if (hasFileAccess) {
        let nonWorkspaceFileAccessPolicy = clampFileAccessPolicy(
          prefValue2,
          adminControls.outsideWorkspaceFileAccessPolicy
        );
        if (nonWorkspaceFileAccessPolicy !== prefValue2) {
          await settingsProvider.setPrefValues({
            nonWorkspaceFileAccessPolicy: nonWorkspaceFileAccessPolicy,
          });
          return true;
        }
      }
      return false;
    };
  if (adminControls.permissionsV2InEffect) {
    if (!hasPreset && !hasAutoExec) return enforceFileAccessPolicy();
    let resolvedPreset = hasPreset ? currentPreset : mapAutoExecutionToPreset(prefValue, true),
      permissionPresetKey = getPermissionPresetKey(resolvedPreset),
      effectiveSettingValue = getEffectiveSettingValue("permissionPreset", permissionPresetKey);
    if (effectiveSettingValue === permissionPresetKey) return enforceFileAccessPolicy();
    let prefValues = permissionPresets[effectiveSettingValue].prefValues;
    var updates = {
      enableTerminalSandbox: getEffectiveSettingValue(
        "enableTerminalSandbox",
        prefValues.enableTerminalSandbox
      ),
      cascadeAutoExecutionPolicy: getEffectiveSettingValue(
        "cascadeAutoExecutionPolicy",
        prefValues.cascadeAutoExecutionPolicy
      ),
      nonWorkspaceFileAccessPolicy: clampFileAccessPolicy(
        prefValues.nonWorkspaceFileAccessPolicy,
        adminControls.outsideWorkspaceFileAccessPolicy
      ),
      permissionPreset: prefValues.permissionPreset,
    };
    getEffectiveSettingValue = {};
    for (let [key, value] of Object.entries(updates)) {
      enableTerminalSandbox = value;
      currentPreset = key;
      if (settingsProvider.getPrefValue(currentPreset) !== enableTerminalSandbox)
        getEffectiveSettingValue[currentPreset] = enableTerminalSandbox;
    }
    if (Object.keys(getEffectiveSettingValue).length === 0) return false;
    await settingsProvider.setPrefValues(getEffectiveSettingValue);
    return true;
  }
  updates = {};
  if (hasAutoExec || hasPreset) {
    let currentAutoExec = hasAutoExec
        ? prefValue
        : getPresetAutoExecutionPolicy(getPermissionPresetKey(currentPreset)),
      cascadeAutoExecutionPolicy = getEffectiveSettingValue(
        "cascadeAutoExecutionPolicy",
        currentAutoExec
      ),
      permissionPreset = mapAutoExecutionToPreset(cascadeAutoExecutionPolicy, sandboxSupported);
    if (cascadeAutoExecutionPolicy !== currentAutoExec) {
      if (prefValue !== cascadeAutoExecutionPolicy) {
        updates.cascadeAutoExecutionPolicy = cascadeAutoExecutionPolicy;
      }
      if (currentPreset !== permissionPreset) {
        updates.permissionPreset = permissionPreset;
      }
      if (
        cascadeAutoExecutionPolicy ===
          codeiumCommonPb.CascadeCommandsAutoExecution.PROCEED_IN_SANDBOX &&
        sandboxSupported &&
        enableTerminalSandbox !== true
      ) {
        updates.enableTerminalSandbox = true;
      }
    } else {
      if (
        hasPreset &&
        currentPreset !== permissionPreset &&
        !isPermissionPresetAllowed(
          getPermissionPresetKey(currentPreset),
          adminControls,
          sandboxSupported
        )
      ) {
        updates.permissionPreset = permissionPreset;
      }
    }
  }
  if (sandboxSupported || enableTerminalSandbox !== true) {
    if (sandboxSupported && adminControls.sandboxModeRequired && enableTerminalSandbox === false) {
      updates.enableTerminalSandbox = true;
    }
  } else {
    updates.enableTerminalSandbox = false;
  }
  if (hasFileAccess) {
    let nonWorkspaceFileAccessPolicy = clampFileAccessPolicy(
      prefValue2,
      adminControls.outsideWorkspaceFileAccessPolicy
    );
    if (nonWorkspaceFileAccessPolicy !== prefValue2) {
      updates.nonWorkspaceFileAccessPolicy = nonWorkspaceFileAccessPolicy;
    }
  }
  if (Object.keys(updates).length === 0) return false;
  await settingsProvider.setPrefValues(updates);
  return true;
}
export function useAdminSettingsPolicy(options = {}) {
  var context = React.useContext(AdminSettingsPolicyContext),
    { sandboxSupported: sandboxSupported } = useSandboxSupport(),
    ignoreLocalSandbox = options.ignoreLocalSandbox ?? false;
  return React.useMemo(() => {
    if (context && !ignoreLocalSandbox) return context;
    var adminControlsState = resolveAdminControlsState(
      context?.adminControls,
      ignoreLocalSandbox || sandboxSupported,
      context ? context.permissionsV2InEffect : false,
      ignoreLocalSandbox
    );
    return {
      ...adminControlsState,
      fetchStatus: context?.fetchStatus ?? "loaded",
      refresh: context?.refresh ?? (async () => {}),
      ...createSettingPolicyEvaluator(adminControlsState),
    };
  }, [context, sandboxSupported, ignoreLocalSandbox]);
}
export function useSandboxHiddenPresetNotice(sandboxHiddenPresets) {
  var adminSettingsPolicy = useAdminSettingsPolicy({
    ignoreLocalSandbox: true,
  });
  if (adminSettingsPolicy.permissionsV2InEffect !== undefined)
    return formatSandboxHiddenNotice(
      sandboxHiddenPresets.filter((item) =>
        adminSettingsPolicy.isSettingOptionAllowed("permissionPreset", item)
      )
    );
}
export function isAutoExecOptionAllowed(
  autoExecOption,
  terminalCommandAutoExecutionPolicy,
  scope,
  sandboxSupported = isSandboxSupported()
) {
  return scope === "project" &&
    autoExecOption === codeiumCommonPb.CascadeCommandsAutoExecution.UNSPECIFIED
    ? true
    : sandboxSupported ||
        (autoExecOption !== codeiumCommonPb.CascadeCommandsAutoExecution.PROCEED_IN_SANDBOX &&
          autoExecOption !== codeiumCommonPb.CascadeCommandsAutoExecution.AUTO)
      ? terminalCommandAutoExecutionPolicy === 1
        ? autoExecOption === codeiumCommonPb.CascadeCommandsAutoExecution.OFF
        : terminalCommandAutoExecutionPolicy === 2
          ? autoExecOption !== codeiumCommonPb.CascadeCommandsAutoExecution.EAGER
          : true
      : false;
}
export function clampAutoExecutionPolicy(
  policy,
  terminalCommandAutoExecutionPolicy,
  sandboxSupported = isSandboxSupported()
) {
  return terminalCommandAutoExecutionPolicy !== 1 ||
    (policy !== codeiumCommonPb.CascadeCommandsAutoExecution.EAGER &&
      policy !== codeiumCommonPb.CascadeCommandsAutoExecution.PROCEED_IN_SANDBOX &&
      policy !== codeiumCommonPb.CascadeCommandsAutoExecution.AUTO)
    ? terminalCommandAutoExecutionPolicy === 2 &&
      policy === codeiumCommonPb.CascadeCommandsAutoExecution.EAGER
      ? sandboxSupported
        ? codeiumCommonPb.CascadeCommandsAutoExecution.PROCEED_IN_SANDBOX
        : codeiumCommonPb.CascadeCommandsAutoExecution.OFF
      : sandboxSupported ||
          (policy !== codeiumCommonPb.CascadeCommandsAutoExecution.PROCEED_IN_SANDBOX &&
            policy !== codeiumCommonPb.CascadeCommandsAutoExecution.AUTO)
        ? policy
        : codeiumCommonPb.CascadeCommandsAutoExecution.OFF
    : codeiumCommonPb.CascadeCommandsAutoExecution.OFF;
}
export function isFileAccessPolicyAllowed(policy, outsideWorkspaceFileAccessPolicy, scope) {
  return scope === "project" && policy === codeiumCommonPb.AgentSettingPolicy.UNSPECIFIED
    ? true
    : outsideWorkspaceFileAccessPolicy === 1
      ? policy === codeiumCommonPb.AgentSettingPolicy.DENY
      : outsideWorkspaceFileAccessPolicy === 2
        ? policy !== codeiumCommonPb.AgentSettingPolicy.ALLOW
        : true;
}
export function clampFileAccessPolicy(policy, outsideWorkspaceFileAccessPolicy) {
  return outsideWorkspaceFileAccessPolicy !== 1 ||
    (policy !== codeiumCommonPb.AgentSettingPolicy.ALLOW &&
      policy !== codeiumCommonPb.AgentSettingPolicy.ASK)
    ? outsideWorkspaceFileAccessPolicy === 2 && policy === codeiumCommonPb.AgentSettingPolicy.ALLOW
      ? codeiumCommonPb.AgentSettingPolicy.ASK
      : policy
    : codeiumCommonPb.AgentSettingPolicy.DENY;
}
async function readChunkedFileBytes(readChunk) {
  let chunks = [],
    totalBytes = 0;
  for (;;) {
    let { content: content, truncated: truncated } = await readChunk(BigInt(totalBytes));
    if (totalBytes + content.byteLength > 209715200)
      throw Error(
        "File exceeds the 200MB display limit, so it can't be opened or downloaded here."
      );
    if (!truncated || content.byteLength === 0) {
      if (chunks.length === 0) return content;
      if (content.byteLength > 0) {
        chunks.push(content);
        totalBytes += content.byteLength;
      }
      break;
    }
    chunks.push(content);
    totalBytes += content.byteLength;
  }
  let uint8Array = new Uint8Array(totalBytes);
  readChunk = 0;
  for (let chunk of chunks) {
    uint8Array.set(chunk, readChunk);
    readChunk += chunk.byteLength;
  }
  return uint8Array;
}
export async function readFileWithMediaStreaming(lsClient, request) {
  if (!AUDIO_VIDEO_EXT_REGEX.test(request.uri.split("#")[0].split("?")[0]))
    return lsClient.readFile(create(ReadFileRequestSchema, request));
  let content = await readChunkedFileBytes((offset) =>
    lsClient.readFile(
      create(ReadFileRequestSchema, {
        ...request,
        offset: offset,
      })
    )
  );
  return create(ReadFileResponseSchema, {
    content: content,
  });
}
function serializeCascadeOperations(operations) {
  var map = new Map(),
    startCascade = operations.startCascade,
    streamAgentStateUpdates = operations.streamAgentStateUpdates;
  return {
    ...operations,
    startCascade: async (request, options) => {
      let cascadeId = request.cascadeId;
      if (!cascadeId) return startCascade.call(operations, request, options);
      let prevPromise = map.get(cascadeId),
        deferred = createDeferred();
      map.set(cascadeId, deferred.promise);
      if (prevPromise)
        try {
          await prevPromise;
        } catch {}
      try {
        let result = await startCascade.call(operations, request, options);
        deferred.resolve();
        return result;
      } catch (error) {
        undefined;
        deferred.resolve();
        throw error;
      } finally {
        if (map.get(cascadeId) === deferred.promise) {
          map.delete(cascadeId);
        }
      }
    },
    streamAgentStateUpdates: (request, options) => {
      var conversationId = request.conversationId;
      if (!conversationId) return streamAgentStateUpdates.call(operations, request, options);
      var prevPromise = map.get(conversationId),
        deferred = createDeferred();
      map.set(conversationId, deferred.promise);
      return (function () {
        return (async function* () {
          if (prevPromise)
            try {
              await prevPromise;
            } catch {}
          try {
            let isFirstUpdate = true;
            for await (let update of streamAgentStateUpdates.call(operations, request, options)) {
              if (isFirstUpdate) {
                isFirstUpdate = false;
                deferred.resolve();
              }
              yield update;
            }
            deferred.resolve();
          } catch (error) {
            undefined;
            deferred.resolve();
            throw error;
          } finally {
            if (map.get(conversationId) === deferred.promise) {
              map.delete(conversationId);
            }
          }
        })();
      })();
    },
  };
}
function createDeferredLsClientProxy(lsClientPromise) {
  var proxy = {};
  for (let methodName of Object.keys(LanguageServerService.method))
    proxy[methodName] =
      LanguageServerService.method[methodName].methodKind === "server_streaming"
        ? (request, options) => ({
            [Symbol.asyncIterator]() {
              var iteratorPromise = lsClientPromise.then((result) =>
                result[methodName].call(result, request, options)[Symbol.asyncIterator]()
              );
              return {
                async next() {
                  return (await iteratorPromise).next();
                },
                async return(value) {
                  return (
                    (await iteratorPromise).return?.(value) ?? {
                      done: true,
                      value: value,
                    }
                  );
                },
                async throw(error) {
                  let iterator = await iteratorPromise;
                  if (iterator.throw) return iterator.throw(error);
                  throw error;
                },
              };
            },
          })
        : async (request, options) => {
            let lsClient = await lsClientPromise;
            return lsClient[methodName].call(lsClient, request, options);
          };
  return proxy;
}
function createLsClientInvoker(lsClient) {
  var deferredLsClientProxy = createDeferredLsClientProxy(
    lsClient !== undefined ? Promise.resolve(lsClient) : new Promise(() => {})
  );
  return function (callback) {
    return callback(deferredLsClientProxy);
  };
}
export function getOrCreateHubWindowId() {
  cachedHubWindowId ??=
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `hub-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  return cachedHubWindowId;
}
function getElectronHubWindowId() {
  if (typeof window !== "undefined") {
    if (cachedHubWindowId) return cachedHubWindowId;
    var electronWindow = window;
    if (electronWindow.electronAPI || electronWindow.electronNative)
      return getOrCreateHubWindowId();
  }
}
export function createHubDefaultAgentSpec(
  isGoogle,
  autonomousMode = false,
  forceContribVariant = ""
) {
  return create(cortexPb.CustomAgentSpecSchema, {
    config: {
      case: "builtinAgent",
      value: create(cortexPb.BuiltinAgentConfigSchema, {
        agentType: {
          case: "defaultAgent",
          value: create(cortexPb.DefaultAgentConfigSchema, {
            isGoogle: isGoogle,
            isInteractive: !autonomousMode,
            forceContribVariant: forceContribVariant || undefined,
            surface: cortexPb.AgentSurface.HUB,
          }),
        },
      }),
    },
  });
}
function enablePlanExecuteInAgentSpec(customAgentSpec, cascadeConfig) {
  if (
    !cascadeConfig?.plannerConfig?.planExecuteConfig?.executionModel ||
    customAgentSpec?.config.case !== "builtinAgent" ||
    customAgentSpec.config.value.agentType.case !== "defaultAgent" ||
    customAgentSpec.config.value.agentType.value.planExecute
  )
    return customAgentSpec;
  customAgentSpec = clone(cortexPb.CustomAgentSpecSchema, customAgentSpec);
  if (
    customAgentSpec.config.case === "builtinAgent" &&
    customAgentSpec.config.value.agentType.case === "defaultAgent"
  ) {
    customAgentSpec.config.value.agentType.value.planExecute = true;
  }
  return customAgentSpec;
}
export function createOpenGitHubConnectHandler() {
  return async (action) => {
    if (action === "run_gh_auth_login") {
      await copyTextToClipboard("gh auth login");
    }
  };
}
export function createAgentService(lsClient, serviceOptions) {
  var observableState = new ObservableState(false),
    observableState2 = new ObservableState(false),
    lsClientInvoker = createLsClientInvoker(lsClient),
    serializedCascadeOps = serializeCascadeOperations({
      startCascade: (request, options) =>
        lsClientInvoker((client) => client.startCascade(request, options)),
      streamAgentStateUpdates: (request, options) =>
        lsClientInvoker((client) => client.streamAgentStateUpdates(request, options)),
    }),
    cancelCascadeInvocationImpl = async (request) =>
      lsClientInvoker((client) =>
        client.cancelCascadeInvocation(create(CancelCascadeInvocationRequestSchema, request))
      ),
    forceStopCascadeTreeImpl = async (request) =>
      lsClientInvoker((client) =>
        client.forceStopCascadeTree(create(ForceStopCascadeTreeRequestSchema, request))
      ),
    sendUserCascadeMessageImpl = async (senderWindowId) => {
      var { signal: signal, ...requestParams } = senderWindowId;
      senderWindowId = requestParams.senderWindowId ?? getElectronHubWindowId();
      var request = create(SendUserCascadeMessageRequestSchema, {
        ...requestParams,
        customAgentSpec: enablePlanExecuteInAgentSpec(
          requestParams.customAgentSpec,
          requestParams.cascadeConfig
        ),
        ...(senderWindowId
          ? {
              senderWindowId: senderWindowId,
            }
          : {}),
      });
      return lsClientInvoker((client) =>
        signal
          ? client.sendUserCascadeMessage(request, {
              signal: signal,
            })
          : client.sendUserCascadeMessage(request)
      );
    },
    map = new Map(),
    warmUpEnvironment = async (cascadeId) => {
      let now = Date.now(),
        lastWarmUpTime = map.get(cascadeId);
      if (!(lastWarmUpTime !== undefined && now - lastWarmUpTime < (cascadeId ? 3e5 : 6e4))) {
        map.set(cascadeId, now);
        try {
          await lsClientInvoker((client) =>
            client.warmUpEnvironment(
              create(WarmUpEnvironmentRequestSchema, {
                cascadeId: cascadeId,
              })
            )
          );
        } catch {}
      }
    },
    revertToCascadeStepImpl = async (cascadeId, stepIndex, overrideConfig, conversationOnly) =>
      lsClientInvoker((client) =>
        client.revertToCascadeStep(
          create(RevertToCascadeStepRequestSchema, {
            cascadeId: cascadeId,
            stepIndex: stepIndex,
            overrideConfig: overrideConfig,
            conversationOnly: conversationOnly,
          })
        )
      ),
    getRemoteControlInfo = async () =>
      lsClientInvoker(async (client) => {
        let remoteControlInfo = await client.getRemoteControlInfo(
          create(GetRemoteControlInfoRequestSchema, {})
        );
        return {
          enabled: remoteControlInfo.enabled,
          instanceId: remoteControlInfo.instanceId,
          companionOrigin: remoteControlInfo.companionOrigin,
        };
      }),
    companionOriginPromise;
  return {
    handleCascadeUserInteraction: async (cascadeId, interaction) =>
      lsClientInvoker(async (client) => {
        await client.handleCascadeUserInteraction(
          create(HandleCascadeUserInteractionRequestSchema, {
            cascadeId: cascadeId,
            interaction: interaction,
          })
        );
      }),
    registerInteraction: async (interaction) =>
      lsClientInvoker(async (client) => {
        return await client.registerInteraction(
          create(RegisterInteractionRequestSchema, {
            interaction: interaction,
          })
        );
      }),
    cancelCascadeInvocation: async (...args) => {
      await cancelCascadeInvocationImpl(...args);
    },
    forceStopCascadeTree: async (...args) => {
      await forceStopCascadeTreeImpl(...args);
    },
    cancelCascadeSteps: async (cascadeId, stepIndices) =>
      lsClientInvoker(async (client) => {
        await client.cancelCascadeSteps(
          create(CancelCascadeStepsRequestSchema, {
            cascadeId: cascadeId,
            stepIndices: stepIndices,
          })
        );
      }),
    skipBrowserSubagent: async (cascadeId, stepIndex) =>
      lsClientInvoker(async (client) => {
        await client.skipBrowserSubagent(
          create(SkipBrowserSubagentRequestSchema, {
            cascadeId: cascadeId,
            stepIndex: stepIndex,
          })
        );
      }),
    startCascade: async (request) => {
      var { signal: signal, ...requestParams } = request;
      request = serviceOptions?.citcWorkspaceDetailsProvider?.getState();
      return serializedCascadeOps.startCascade(
        create(StartCascadeRequestSchema, {
          ...requestParams,
          citcWorkspaceDetails: request ? Object.fromEntries(request.entries()) : undefined,
        }),
        signal
          ? {
              signal: signal,
            }
          : undefined
      );
    },
    generateEnvironmentName: async (request) => {
      var { signal: signal, ...requestParams } = request;
      return lsClientInvoker((client) =>
        client.generateEnvironmentName(
          create(GenerateEnvironmentNameRequestSchema, requestParams),
          signal
            ? {
                signal: signal,
              }
            : undefined
        )
      );
    },
    sendUserCascadeMessage: async (...args) => {
      await sendUserCascadeMessageImpl(...args);
    },
    startBattleMode: async (params) =>
      lsClientInvoker((client) =>
        client.startBattleMode(
          create(StartBattleModeRequestSchema, {
            request: create(SendUserCascadeMessageRequestSchema, {
              ...params,
              customAgentSpec: enablePlanExecuteInAgentSpec(
                params.customAgentSpec,
                params.cascadeConfig
              ),
            }),
            requests: params.requests?.map((request) =>
              create(SendUserCascadeMessageRequestSchema, {
                ...request,
                customAgentSpec: enablePlanExecuteInAgentSpec(
                  request.customAgentSpec,
                  request.cascadeConfig
                ),
              })
            ),
            numForks: params.numForks,
            models: params.models,
            forkAtStepIndex: params.forkAtStepIndex,
            autoTriggered: params.autoTriggered,
            childrenConversationIds: params.childrenConversationIds,
            triggerTag: params.triggerTag,
            cloneStrategy: params.cloneStrategy,
            contribVariants: params.contribVariants,
          })
        )
      ),
    forkConversation: async (request) =>
      lsClientInvoker((client) =>
        client.forkConversation(create(ForkConversationRequestSchema, request))
      ),
    endBattleMode: async (request) =>
      lsClientInvoker((client) =>
        client.endBattleMode(
          create(EndBattleModeRequestSchema, {
            sourceConversationId: request.sourceConversationId,
            winnerConversationId: request.winnerConversationId,
            endType: request.endType,
            mergeStrategy: request.mergeStrategy,
            forceStopRunning: request.forceStopRunning,
          })
        )
      ),
    eliminateBattleModeArm: async (request) =>
      lsClientInvoker(async (client) => {
        let response = await client.eliminateBattleModeArm(
          create(EliminateBattleModeArmRequestSchema, {
            sourceConversationId: request.sourceConversationId,
            eliminatedConversationId: request.eliminatedConversationId,
          })
        );
        if (!response.battleModeInfo) throw Error("Missing battleModeInfo in response");
        return response.battleModeInfo;
      }),
    getContribVariants: async () =>
      lsClientInvoker(async (client) => {
        return (await client.getContribVariants(create(GetContribVariantsRequestSchema, {})))
          .variants;
      }),
    detectBattleModeAutoTrigger: async (request) =>
      lsClientInvoker((client) =>
        client.detectBattleModeAutoTrigger(
          create(DetectBattleModeAutoTriggerRequestSchema, {
            cascadeId: request.cascadeId,
            model: request.model,
            userMessage: request.userMessage
              ? create(SendUserCascadeMessageRequestSchema, request.userMessage)
              : undefined,
          })
        )
      ),
    warmUpEnvironment: warmUpEnvironment,
    prepareSpareEnvironment: () => warmUpEnvironment(""),
    validateTerminalSetupScript: async (setupCommand, cwd) =>
      lsClientInvoker(async (client) =>
        client.validateTerminalSetupScript(
          create(ValidateTerminalSetupScriptRequestSchema, {
            setupCommand: setupCommand,
            cwd: cwd,
          })
        )
      ),
    getRevertPreview: async (cascadeId, stepIndex, overrideConfig) =>
      lsClientInvoker(async (client) => {
        return (
          (
            await client.getRevertPreview(
              create(GetRevertPreviewRequestSchema, {
                cascadeId: cascadeId,
                stepIndex: stepIndex,
                overrideConfig: overrideConfig,
              })
            )
          )?.codeEditPreviews || []
        );
      }),
    revertToCascadeStep: async (...args) => {
      await revertToCascadeStepImpl(...args);
    },
    listBrowserPages: async () =>
      lsClientInvoker(async (client) => {
        return (await client.listPages(create(ListPagesRequestSchema, {}))).pages;
      }),
    focusUserPage: async (pageId) =>
      lsClientInvoker(async (client) => {
        await client.focusUserPage(
          create(FocusUserPageRequestSchema, {
            pageId: pageId,
          })
        );
      }),
    captureScreenshot: async (pageId) =>
      lsClientInvoker(async (client) => {
        return (
          await client.captureScreenshot(
            create(CaptureScreenshotRequestSchema, {
              pageId: pageId,
            })
          )
        ).mediaScreenshot;
      }),
    captureConsoleLogs: async (pageId) =>
      lsClientInvoker(async (client) => {
        return (
          await client.captureConsoleLogs(
            create(CaptureConsoleLogsRequestSchema, {
              pageId: pageId,
            })
          )
        ).consoleLogs;
      }),
    setBrowserOpenConversation: async (cascadeId, expiresAt) =>
      lsClientInvoker(async (client) => {
        await client.setBrowserOpenConversation(
          create(SetBrowserOpenConversationRequestSchema, {
            cascadeId: cascadeId,
            expiresAt: expiresAt,
          })
        );
      }),
    sendActionToChatPanel: async (request) =>
      lsClientInvoker(async (client) => {
        if (request === undefined) var requestInit = {};
        else {
          var { $typeName: $typeName, ...rest } = request;
          requestInit = rest;
        }
        await client.sendActionToChatPanel(create(SendActionToChatPanelRequestSchema, requestInit));
      }),
    openUrl: async (url) =>
      lsClientInvoker(async (client) => {
        await client.openUrl(
          create(OpenUrlRequestSchema, {
            url: url,
          })
        );
      }),
    handleScreenRecording: async (request) =>
      lsClientInvoker((client) => client.handleScreenRecording(request)),
    getAllWorkflows: async (workspaceUris) =>
      lsClientInvoker(async (client) => {
        return (
          (
            await client.getAllWorkflows(
              create(GetAllWorkflowsRequestSchema, {
                workspaceUris: workspaceUris,
              }),
              {
                timeoutMs: 15e3,
              }
            )
          )?.workflows ?? []
        );
      }),
    getSlashCommands: async (request) =>
      lsClientInvoker(async (client) => {
        return (
          (await client.getSlashCommands(create(GetSlashCommandsRequestSchema, request)))
            ?.commands || []
        );
      }),
    getAllRules: async (workspaceUris) =>
      lsClientInvoker(async (client) => {
        return (
          (
            await client.getAllRules(
              create(GetAllRulesRequestSchema, {
                workspaceUris: workspaceUris,
              }),
              {
                timeoutMs: 15e3,
              }
            )
          )?.memories ?? []
        );
      }),
    getAllSkills: async (workspaceUris, includeShadowed) =>
      lsClientInvoker(async (client) => {
        return (
          (
            await client.getAllSkills(
              create(GetAllSkillsRequestSchema, {
                workspaceUris: workspaceUris,
                includeShadowed: includeShadowed,
              }),
              {
                timeoutMs: 15e3,
              }
            )
          )?.skills ?? []
        );
      }),
    getCustomizationStates: async (workspaceUris) =>
      lsClientInvoker(async (client) => {
        return (
          (
            await client.getCustomizationStates(
              create(GetCustomizationStatesRequestSchema, {
                workspaceUris: workspaceUris,
              }),
              {
                timeoutMs: 15e3,
              }
            )
          )?.states ?? []
        );
      }),
    refreshMcpServers: async (request) =>
      lsClientInvoker(async (client) => {
        await client.refreshMcpServers(create(RefreshMcpServersRequestSchema, request ?? {}));
      }),
    toggleMcpServer: async (request) =>
      lsClientInvoker(async (client) => {
        await client.toggleMcpServer(create(ToggleMcpServerRequestSchema, request));
      }),
    getMcpServerStates: async () =>
      lsClientInvoker((client) =>
        client.getMcpServerStates(create(GetMcpServerStatesRequestSchema, {}))
      ),
    completeMcpOAuth: async (serverName, authorizationCode) =>
      lsClientInvoker(async (client) => {
        await client.completeMcpOAuth(
          create(CompleteMcpOAuthRequestSchema, {
            serverName: serverName,
            authorizationCode: authorizationCode,
          })
        );
      }),
    disconnectMcpOAuth: async (serverName, account) =>
      lsClientInvoker(async (client) => {
        await client.disconnectMcpOAuth(
          create(DisconnectMcpOAuthRequestSchema, {
            serverName: serverName,
            account: account,
          })
        );
      }),
    startMcpOAuthSignIn: async (request) =>
      lsClientInvoker((client) =>
        client.startMcpOAuthSignIn(create(StartMcpOAuthSignInRequestSchema, request))
      ),
    listMcpPrompts: async () =>
      lsClientInvoker(async (client) => {
        return (
          (await client.listMcpPrompts(create(ListMcpPromptsRequestSchema, {})))?.prompts ?? []
        );
      }),
    getMcpPrompt: async (serverName, name, promptArgs) =>
      lsClientInvoker(async (client) => {
        let mcpPrompt = await client.getMcpPrompt(
          create(GetMcpPromptRequestSchema, {
            serverName: serverName,
            name: name,
            arguments: promptArgs || {},
          })
        );
        return {
          description: mcpPrompt?.description ?? "",
          messages: mcpPrompt?.messages ?? [],
        };
      }),
    getMcpAppResource: async (serverName, uri) =>
      lsClientInvoker(async (client) => {
        let mcpAppResource = await client.getMcpAppResource(
          create(GetMcpAppResourceRequestSchema, {
            serverName: serverName,
            uri: uri,
          })
        );
        return {
          html: mcpAppResource?.html ?? "",
          mimeType: mcpAppResource?.mimeType ?? "",
          metaJson: mcpAppResource?.metaJson ?? "",
        };
      }),
    launchMcpApp: async (serverName, toolName, argumentsJson, cascadeId) =>
      lsClientInvoker(async (client) => {
        return {
          callToolResultJson:
            (
              await client.launchMcpApp(
                create(LaunchMcpAppRequestSchema, {
                  serverName: serverName,
                  toolName: toolName,
                  argumentsJson: argumentsJson,
                  cascadeId: cascadeId ?? "",
                })
              )
            )?.callToolResultJson ?? "",
        };
      }),
    callMcpAppTool: async (request, signal) =>
      lsClientInvoker(async (client) => {
        return {
          callToolResultJson:
            (
              await client.callMcpAppTool(
                create(CallMcpAppToolRequestSchema, {
                  ...request,
                  cascadeId: request.cascadeId ?? "",
                }),
                signal
                  ? {
                      signal: signal,
                    }
                  : undefined
              )
            )?.callToolResultJson ?? "",
        };
      }),
    getTurnDiff: async (request) =>
      lsClientInvoker((client) =>
        client.getTurnDiff(
          create(GetTurnDiffRequestSchema, {
            conversationId: request.conversationId,
            stepIndex: request.stepIndex,
            statsOnly: request.statsOnly,
            fileUris: request.fileUris,
          })
        )
      ),
    getTrajectoryFileDiffs: async (request) =>
      lsClientInvoker((client) =>
        client.getTrajectoryFileDiffs(
          create(GetTrajectoryFileDiffsRequestSchema, {
            conversationId: request.conversationId,
          })
        )
      ),
    getTrajectoryTurns: async (request) =>
      lsClientInvoker((client) =>
        client.getTrajectoryTurns(
          create(GetTrajectoryTurnsRequestSchema, {
            cascadeId: request.conversationId,
            stepIndices: request.stepIndices,
            trajectoryVerbosity: jetskiCortexPb.ClientTrajectoryVerbosity.PROD_UI,
          })
        )
      ),
    getChapterTitles: async (request) =>
      lsClientInvoker((client) =>
        client.getChapterTitles(
          create(GetChapterTitlesRequestSchema, {
            cascadeId: request.conversationId,
            ranges: request.ranges,
          })
        )
      ),
    getCodeActionDiff: async (request) =>
      lsClientInvoker((client) =>
        client.getCodeActionDiff(
          create(GetCodeActionDiffRequestSchema, {
            cascadeId: request.cascadeId,
            stepIndex: request.stepIndex,
          })
        )
      ),
    deleteCascadeTrajectory: async (cascadeId) =>
      lsClientInvoker(async (client) => {
        await client.deleteCascadeTrajectory(
          create(DeleteCascadeTrajectoryRequestSchema, {
            cascadeId: cascadeId,
          })
        );
      }),
    deleteAgentMessage: async (request) =>
      lsClientInvoker(async (client) => {
        await client.deleteAgentMessage(create(DeleteAgentMessageRequestSchema, request));
      }),
    sendAgentMessage: async (request) =>
      lsClientInvoker(async (client) => {
        await client.sendAgentMessage(create(SendAgentMessageRequestSchema, request));
      }),
    importProjectFromUrl: async (request) =>
      lsClientInvoker((client) =>
        client.importProjectFromUrl(create(ImportProjectFromUrlRequestSchema, request))
      ),
    fetchAdminControls: async () =>
      lsClientInvoker((client) =>
        client.fetchAdminControls(create(FetchAdminControlsRequestSchema, {}))
      ),
    createAgentStateProviderForConvo: (conversationId, options) => {
      if (!conversationId) {
        let initialAgentState = createInitialAgentState("");
        return {
          getState: () => initialAgentState,
          onDidChange: () => ({
            dispose: () => {},
          }),
          dispose: () => {},
          requestPageUpdate: async () =>
            create(jetskiCortexPb.AgentStatePageUpdateResponseSchema, {}),
        };
      }
      return createAgentStateSession(
        (...args) => serializedCascadeOps.streamAgentStateUpdates(...args),
        async (request) =>
          lsClientInvoker((client) =>
            client.requestAgentStatePageUpdate(
              create(jetskiCortexPb.AgentStatePageUpdateRequestSchema, request)
            )
          ),
        conversationId,
        {
          disableRehydration: serviceOptions?.disableRehydration,
          onAuthError: serviceOptions?.onAuthError,
          ...options,
        }
      );
    },
    getUserStatus: async () =>
      lsClientInvoker((client) => client.getUserStatus(create(GetUserStatusRequestSchema, {}))),
    retrieveUserQuotaSummary: async (request) =>
      lsClientInvoker((client) =>
        client.retrieveUserQuotaSummary(create(RetrieveUserQuotaSummaryRequestSchema, request))
      ),
    getVoiceCallDebug: async (cascadeId) =>
      lsClientInvoker((client) =>
        client.getVoiceCallDebug(
          create(GetVoiceCallDebugRequestSchema, {
            cascadeId: cascadeId,
          })
        )
      ),
    convertTrajectoryToMarkdown: async (request) =>
      lsClientInvoker((client) =>
        client.convertTrajectoryToMarkdown(
          create(ConvertTrajectoryToMarkdownRequestSchema, request)
        )
      ),
    updateConversationAnnotations: async (cascadeIdOrIds, annotations, mergeAnnotations) =>
      lsClientInvoker(async (client) => {
        let cascadeIds = Array.isArray(cascadeIdOrIds) ? cascadeIdOrIds : [cascadeIdOrIds];
        await client.updateConversationAnnotations(
          create(UpdateConversationAnnotationsRequestSchema, {
            cascadeIds: cascadeIds,
            annotations: annotations,
            mergeAnnotations: mergeAnnotations,
          })
        );
      }),
    createTrajectoryShare: async (cascadeId) =>
      lsClientInvoker((client) =>
        client.createTrajectoryShare(
          create(CreateTrajectoryShareRequestSchema, {
            cascadeId: cascadeId,
          })
        )
      ),
    loadSharedTrajectory: async (path) =>
      lsClientInvoker((client) =>
        client.loadSharedTrajectory(
          create(LoadSharedTrajectoryRequestSchema, {
            path: path,
          })
        )
      ),
    getAgentScripts: async (workspaceUris) =>
      lsClientInvoker(async (client) =>
        client.getAgentScripts(
          create(GetAgentScriptsRequestSchema, {
            workspaceUris: workspaceUris,
          }),
          {
            timeoutMs: 15e3,
          }
        )
      ),
    updateCustomization: async (request) =>
      lsClientInvoker(async (client) => client.updateCustomization(request)),
    jetboxWriteState: async (request) =>
      lsClientInvoker(async (client) => client.jetboxWriteState(request)),
    jetboxReadAppState: async (request) =>
      lsClientInvoker(async (client) => client.jetboxReadAppState(request)),
    jetboxReadUserConfig: async (request) =>
      lsClientInvoker(async (client) => client.jetboxReadUserConfig(request)),
    getCascadeTrajectory: async (request) =>
      lsClientInvoker((client) =>
        fetchFullCascadeTrajectory(
          client,
          create(GetCascadeTrajectoryRequestSchema, {
            cascadeId: request.cascadeId,
            trajectoryVerbosity:
              request.verbosity ?? jetskiCortexPb.ClientTrajectoryVerbosity.PROD_UI,
          })
        )
      ),
    getAllPlugins: async (request) =>
      lsClientInvoker((client) =>
        client.getAllPlugins(
          create(GetAllPluginsRequestSchema, {
            workspaceUris: request?.workspaceUris ?? [],
          })
        )
      ),
    getPermissionSettings: async () =>
      lsClientInvoker((client) =>
        client.getPermissionSettings(create(GetPermissionSettingsRequestSchema, {}))
      ),
    updatePermissionSettings: async (request) =>
      lsClientInvoker((client) =>
        client.updatePermissionSettings(create(UpdatePermissionSettingsRequestSchema, request))
      ),
    getPlugin: async (request) =>
      lsClientInvoker((client) =>
        client.getPlugin(
          create(GetPluginRequestSchema, {
            pluginId: request.pluginId,
          })
        )
      ),
    resolveCommandPlugin: async (request) =>
      lsClientInvoker((client) =>
        client.resolveCommandPlugin(create(ResolveCommandPluginRequestSchema, request))
      ),
    getAvailableCascadePlugins: async (request) =>
      lsClientInvoker((client) =>
        client.getAvailableCascadePlugins(create(GetAvailableCascadePluginsRequestSchema, request))
      ),
    getBuildWithGooglePlugins: async () =>
      lsClientInvoker((client) =>
        client.getBuildWithGooglePlugins(create(GetBuildWithGooglePluginsRequestSchema, {}))
      ),
    downloadBuildWithGooglePlugin: async (params) =>
      lsClientInvoker(async (client) => {
        var request = create(DownloadBuildWithGooglePluginRequestSchema);
        request.pluginId = params.uid;
        return client.downloadBuildWithGooglePlugin(request);
      }),
    deletePlugin: async (params) =>
      lsClientInvoker(async (client) => {
        var request = create(DeletePluginRequestSchema);
        request.pluginId = params.pluginId;
        return client.deletePlugin(request);
      }),
    listPluginAuthProviders: async (request) =>
      lsClientInvoker((client) =>
        client.listPluginAuthProviders(create(ListPluginAuthProvidersRequestSchema, request ?? {}))
      ),
    listEnvironments: async (request) =>
      lsClientInvoker((client) =>
        client.listEnvironments(create(ListEnvironmentsRequestSchema, request))
      ),
    listResourceProviders: async (request) =>
      lsClientInvoker((client) =>
        client.listResourceProviders(create(ListResourceProvidersRequestSchema, request))
      ),
    listAvailableResources: async (request) =>
      lsClientInvoker((client) =>
        client.listAvailableResources(create(ListAvailableResourcesRequestSchema, request))
      ),
    listRemotePlugins: async (request) =>
      lsClientInvoker((client) =>
        client.listRemotePlugins(create(ListRemotePluginsRequestSchema, request))
      ),
    signInPluginAuthProvider: async (request) =>
      lsClientInvoker((client) =>
        client.signInPluginAuthProvider(create(SignInPluginAuthProviderRequestSchema, request))
      ),
    signOutPluginAuthProvider: async (request) =>
      lsClientInvoker((client) =>
        client.signOutPluginAuthProvider(create(SignOutPluginAuthProviderRequestSchema, request))
      ),
    startPluginAuthSignIn: async (request) =>
      lsClientInvoker((client) =>
        client.startPluginAuthSignIn(create(StartPluginAuthSignInRequestSchema, request))
      ),
    disconnectRemotePlugin: async (request) =>
      lsClientInvoker(async (client) => {
        await client.disconnectRemotePlugin(
          create(DisconnectRemotePluginRequestSchema, {
            backend: 2,
            ...request,
          })
        );
      }),
    setDefaultPluginAuthAccount: async (request) =>
      lsClientInvoker((client) =>
        client.setDefaultPluginAuthAccount(
          create(SetDefaultPluginAuthAccountRequestSchema, request)
        )
      ),
    setPluginAuthAccountLabel: async (request) =>
      lsClientInvoker((client) =>
        client.setPluginAuthAccountLabel(create(SetPluginAuthAccountLabelRequestSchema, request))
      ),
    deleteSkill: async (params) =>
      lsClientInvoker(async (client) => {
        var request = create(DeleteSkillRequestSchema);
        request.skillId = params.skillId;
        return client.deleteSkill(request);
      }),
    searchMarketplace: async (request) =>
      lsClientInvoker((client) =>
        client.searchMarketplace(
          create(SearchMarketplaceRequestSchema, {
            query: request.query ?? "",
            groupId: request.groupId ?? "",
            pageToken: request.pageToken ?? "",
          })
        )
      ),
    getMarketplaceCustomization: async (request) =>
      lsClientInvoker((client) =>
        client.getMarketplaceCustomization(
          create(GetMarketplaceCustomizationRequestSchema, {
            id: request.id,
            includePreview: request.includePreview ?? false,
          })
        )
      ),
    getMarketplaceBundles: async (request) =>
      lsClientInvoker((client) =>
        client.getMarketplaceBundles(
          create(GetMarketplaceBundlesRequestSchema, {
            ids: request.ids ?? [],
          })
        )
      ),
    getMarketplaceFeatured: async () =>
      lsClientInvoker((client) =>
        client.getMarketplaceFeatured(create(GetMarketplaceFeaturedRequestSchema, {}))
      ),
    getOnboardingPersonas: async () =>
      lsClientInvoker((client) =>
        client.getOnboardingPersonas(create(GetOnboardingPersonasRequestSchema, {}))
      ),
    installCustomization: async (request) =>
      lsClientInvoker((client) =>
        client.installCustomization(
          create(InstallCustomizationRequestSchema, {
            id: request.id,
            bundleId: request.bundleId,
          })
        )
      ),
    includeBundleMember: async (request) =>
      lsClientInvoker((client) =>
        client.includeBundleMember(create(IncludeBundleMemberRequestSchema, request))
      ),
    getMendelFlags: async () =>
      lsClientInvoker(async (client) => {
        let mendelFlags = await client.getMendelFlags(create(GetMendelFlagsRequestSchema, {}));
        return {
          experimentConfig: mendelFlags.experimentConfig
            ? {
                experiments: mendelFlags.experimentConfig.experiments,
              }
            : undefined,
        };
      }),
    listMcpResources: async (request) =>
      lsClientInvoker((client) =>
        client.listMcpResources(create(ListMcpResourcesRequestSchema, request))
      ),
    saveMediaAsArtifact: async (request) =>
      lsClientInvoker((client) =>
        client.saveMediaAsArtifact(create(SaveMediaAsArtifactRequestSchema, request))
      ),
    deleteMediaArtifact: async (request) =>
      lsClientInvoker((client) =>
        client.deleteMediaArtifact(create(DeleteMediaArtifactRequestSchema, request))
      ),
    getTokenBase: async (request, options) =>
      lsClientInvoker(async (client) =>
        client.getTokenBase(create(GetTokenBaseRequestSchema, request), options)
      ),
    createWorktree: async (request) =>
      lsClientInvoker(async (client) =>
        client.createWorktree(create(CreateWorktreeRequestSchema, request))
      ),
    createCitcWorkspace: async (request) =>
      lsClientInvoker(async (client) =>
        client.createCitcWorkspace(create(CreateCitcWorkspaceRequestSchema, request))
      ),
    getJJWorktrees: async (request) =>
      lsClientInvoker(async (client) =>
        client.getJJWorktrees(create(GetJJWorktreesRequestSchema, request))
      ),
    createMagicProject: async (request) => {
      var { signal: signal, ...requestParams } = request;
      return lsClientInvoker(async (client) =>
        client.createMagicProject(
          create(CreateMagicProjectRequestSchema, requestParams),
          signal
            ? {
                signal: signal,
              }
            : undefined
        )
      );
    },
    getBattleWorktreeDiff: async (request) =>
      lsClientInvoker(
        async (client) =>
          await client.getBattleWorktreeDiff(
            create(GetBattleWorktreeDiffRequestSchema, {
              armWorkspaceUri: request.armWorkspaceUri,
              parentWorkspaceUri: request.parentWorkspaceUri,
            })
          )
      ),
    getRepoInfos: async (request) =>
      lsClientInvoker(async (client) =>
        client.getRepoInfos(create(GetRepoInfosRequestSchema, request))
      ),
    statUri: async (request) =>
      lsClientInvoker(async (client) => client.statUri(create(StatUriRequestSchema, request))),
    runCommand: async (request) => lsClientInvoker((client) => client.runCommand(request)),
    createDebugBundle: async (request) =>
      lsClientInvoker((client) => client.createDebugBundle(request)),
    uploadToDrive: async (request) => lsClientInvoker((client) => client.uploadToDrive(request)),
    readFile: async (request) =>
      lsClientInvoker((client) => readFileWithMediaStreaming(client, request)),
    checkDevToolsActivePort: async (cascadeId) =>
      lsClientInvoker((client) =>
        client.checkDevToolsActivePort(
          create(CheckDevToolsActivePortRequestSchema, {
            cascadeId: cascadeId,
          })
        )
      ),
    writeFile: async (request) =>
      lsClientInvoker((client) =>
        client.writeFile(
          create(WriteFileRequestSchema, {
            uri: request.uri,
            content: request.content,
            overwrite: request.overwrite,
          })
        )
      ),
    searchFiles: async (request) => {
      var { signal: signal, ...requestParams } = request;
      return lsClientInvoker(async (client) =>
        client.searchFiles(
          create(SearchFilesRequestSchema, requestParams),
          signal
            ? {
                signal: signal,
              }
            : undefined
        )
      );
    },
    searchDriveFiles: async (request) =>
      lsClientInvoker(async (client) =>
        client.searchDriveFiles(create(SearchDriveFilesRequestSchema, request))
      ),
    resolveWorkspaceUrlPreview: async (request) =>
      lsClientInvoker(async (client) =>
        client.resolveWorkspaceUrlPreview(create(ResolveWorkspaceUrlPreviewRequestSchema, request))
      ),
    listContextProviders: async (request) =>
      lsClientInvoker(async (client) =>
        client.listContextProviders(create(ListContextProvidersRequestSchema, request ?? {}))
      ),
    searchContext: async (request, options) => {
      var callOptions = options?.signal
        ? {
            signal: options.signal,
          }
        : undefined;
      return lsClientInvoker(async (client) =>
        client.searchContext(create(SearchContextRequestSchema, request), callOptions)
      );
    },
    resolveContextUri: async (request, options) => {
      var callOptions = options?.signal
        ? {
            signal: options.signal,
          }
        : undefined;
      return lsClientInvoker(async (client) =>
        client.resolveContextUri(create(ResolveContextUriRequestSchema, request), callOptions)
      );
    },
    getChangelistStatus: async (request) =>
      lsClientInvoker(async (client) =>
        client.getChangelistStatus(create(GetChangelistStatusRequestSchema, request))
      ),
    getGerritChangeStatus: async (request) =>
      lsClientInvoker(async (client) =>
        client.getGerritChangeStatus(create(GetGerritChangeStatusRequestSchema, request))
      ),
    getGoogleChatLinkInfo: async (request) =>
      lsClientInvoker(async (client) =>
        client.getGoogleChatLinkInfo(create(GetGoogleChatLinkInfoRequestSchema, request))
      ),
    getGitHubPullRequests: async (request) =>
      lsClientInvoker(async (client) =>
        client.getGitHubPullRequests(create(GetGitHubPullRequestsRequestSchema, request))
      ),
    ...(serviceOptions?.openGitHubConnect
      ? {
          openGitHubConnect: serviceOptions.openGitHubConnect,
        }
      : {}),
    searchConversations: async (request) => {
      var { signal: signal, ...requestParams } = request;
      return lsClientInvoker((client) =>
        client.searchConversations(
          create(SearchConversationsRequestSchema, requestParams),
          signal
            ? {
                signal: signal,
              }
            : undefined
        )
      );
    },
    listCustomizationPathsByFile: async (request) =>
      lsClientInvoker((client) =>
        client.listCustomizationPathsByFile(
          create(ListCustomizationPathsByFileRequestSchema, request)
        )
      ),
    updateCustomizationPathsFile: async (request) =>
      lsClientInvoker(async (client) => {
        await client.updateCustomizationPathsFile(
          create(UpdateCustomizationPathsFileRequestSchema, request)
        );
      }),
    getRemoteControlInfo: getRemoteControlInfo,
    getCompanionOrigin: () => {
      companionOriginPromise ??= getRemoteControlInfo().then(
        (result) => result.companionOrigin,
        (error) => {
          companionOriginPromise = undefined;
          throw error;
        }
      );
      return companionOriginPromise;
    },
    setupJetskiChat: (...args) => lsClientInvoker((client) => client.setupJetskiChat(...args)),
    watchVersionControlState: (...args) =>
      lsClientInvoker((client) => client.watchVersionControlState(...args)),
    setCloudSummariesEnabled: (enabled) => {
      if (enabled !== observableState.getState()) {
        observableState.setState(enabled);
      }
    },
    setEnterpriseSummariesEnabled: (enabled) => {
      if (enabled !== observableState2.getState()) {
        observableState2.setState(enabled);
      }
    },
    subscribeToSummaries: (options) =>
      lsClientInvoker(function (client) {
        return (async function* () {
          let localStream = client.jetboxSubscribeToSummaries({}, options),
            cloudMergedStream = mergeRemoteSummariesStream(
              localStream,
              observableState,
              (signal) =>
                client.jetboxSubscribeToSummaries(
                  {
                    backend: 2,
                  },
                  {
                    signal: signal,
                  }
                ),
              {
                signal: options?.signal,
              }
            );
          yield* mergeRemoteSummariesStream(
            cloudMergedStream,
            observableState2,
            (signal) =>
              client.jetboxSubscribeToSummaries(
                {
                  backend: 3,
                },
                {
                  signal: signal,
                }
              ),
            {
              signal: options?.signal,
              remoteLabel: "Enterprise",
            }
          );
        })();
      }),
    subscribeToMcpServerStates: (options) =>
      lsClientInvoker((client) => client.subscribeToMcpServerStates({}, options)),
    subscribeToPlugins: (options) =>
      lsClientInvoker((client) => client.subscribeToPlugins({}, options)),
    subscribeToAgentBrowserRequests: (params) => {
      var request = create(SubscribeToAgentBrowserRequestsRequestSchema, {
        windowId: params?.windowId ?? "",
        surface: params?.surface ?? "",
        openConversationIds: params?.openConversationIds ?? [],
        displayedRootConversationId: params?.displayedRootConversationId ?? "",
        supportsIsolatedWorld: params?.supportsIsolatedWorld ?? false,
        supportsScripts: params?.supportsScripts ?? false,
        backendInstructions: params?.backendInstructions ?? "",
      });
      return lsClientInvoker((client) =>
        client.subscribeToAgentBrowserRequests(
          request,
          params?.signal
            ? {
                signal: params.signal,
              }
            : undefined
        )
      );
    },
    updateAgentBrowserSubscription: async (params) => {
      let request = create(UpdateAgentBrowserSubscriptionRequestSchema, {
        windowId: params.windowId,
        displayedRootConversationId: params.displayedRootConversationId ?? "",
        supportsIsolatedWorld: params.supportsIsolatedWorld ?? false,
        supportsScripts: params.supportsScripts ?? false,
      });
      await lsClientInvoker((client) => client.updateAgentBrowserSubscription(request));
    },
    fulfillAgentBrowserRequest: async (params) => {
      let response = create(AgentBrowserWireResponseSchema, {
        requestId: params.requestId,
        ok: params.ok,
        resultJson: params.resultJson,
        error: params.error,
        errorCode: params.errorCode,
        windowId: params.windowId ?? "",
        screenshotPng: params.screenshotPng ?? new Uint8Array(0),
      });
      await lsClientInvoker((client) =>
        client.fulfillAgentBrowserRequest(
          create(FulfillAgentBrowserRequestRequestSchema, {
            response: response,
          })
        )
      );
    },
    writeSummary: async (request) =>
      lsClientInvoker(async (client) => {
        await client.jetboxWriteSummary(create(JetboxWriteSummaryRequestSchema, request));
      }),
    deleteSummary: async (request) =>
      lsClientInvoker(async (client) => {
        await client.jetboxDeleteSummary(create(JetboxDeleteSummaryRequestSchema, request));
      }),
    getVersionControlFileContent: async (request) =>
      lsClientInvoker(async (client) => client.getVersionControlFileContent(request)),
    getCommitDetails: async (request) =>
      lsClientInvoker(async (client) => client.getCommitDetails(request)),
    checkoutCommit: async (request) =>
      lsClientInvoker(async (client) => client.checkoutCommit(request)),
    cogSync: async (request) => lsClientInvoker(async (client) => client.cogSync(request)),
    cogCommit: async (request) => lsClientInvoker(async (client) => client.cogCommit(request)),
    cogUpload: async (request) => lsClientInvoker(async (client) => client.cogUpload(request)),
    cogSquash: async (request) => lsClientInvoker(async (client) => client.cogSquash(request)),
    repoSync: async (request) => lsClientInvoker(async (client) => client.repoSync(request)),
    repoCommit: async (request) => lsClientInvoker(async (client) => client.repoCommit(request)),
    repoAmend: async (request) => lsClientInvoker(async (client) => client.repoAmend(request)),
    repoUpload: async (request) => lsClientInvoker(async (client) => client.repoUpload(request)),
    figSync: async (request) => lsClientInvoker(async (client) => client.figSync(request)),
    figCommit: async (request) => lsClientInvoker(async (client) => client.figCommit(request)),
    figAmend: async (request) => lsClientInvoker(async (client) => client.figAmend(request)),
    figUpload: async (request) => lsClientInvoker(async (client) => client.figUpload(request)),
    jjSync: async (request) => lsClientInvoker(async (client) => client.jjSync(request)),
    jjCommit: async (request) => lsClientInvoker(async (client) => client.jjCommit(request)),
    jjSquash: async (request) => lsClientInvoker(async (client) => client.jjSquash(request)),
    jjUpload: async (request) => lsClientInvoker(async (client) => client.jjUpload(request)),
    jjAbandon: async (request) => lsClientInvoker(async (client) => client.jjAbandon(request)),
    gitStage: async (request) => lsClientInvoker(async (client) => client.gitStage(request)),
    gitUnstage: async (request) => lsClientInvoker(async (client) => client.gitUnstage(request)),
    gitCommit: async (request) => lsClientInvoker(async (client) => client.gitCommit(request)),
    gitDiscard: async (request) => lsClientInvoker(async (client) => client.gitDiscard(request)),
    gitPush: async (request) => lsClientInvoker(async (client) => client.gitPush(request)),
    discardFileChanges: async (request) =>
      lsClientInvoker(async (client) => client.discardFileChanges(request)),
    createTerminal: (...args) => lsClientInvoker(async (client) => client.createTerminal(...args)),
    listTerminals: (...args) => lsClientInvoker(async (client) => client.listTerminals(...args)),
    closeTerminal: (...args) => lsClientInvoker(async (client) => client.closeTerminal(...args)),
    sendTerminalInput: (...args) =>
      lsClientInvoker(async (client) => client.sendTerminalInput(...args)),
    streamTerminalOutput: (...args) =>
      lsClientInvoker((client) => client.streamTerminalOutput(...args)),
    fetchSandboxPort: (...args) =>
      lsClientInvoker(async (client) => client.fetchSandboxPort(...args)),
    listBackgroundTasks: (...args) =>
      lsClientInvoker(async (client) => client.listBackgroundTasks(...args)),
    streamAudioTranscription: (...args) =>
      lsClientInvoker((client) => client.streamAudioTranscription(...args)),
    sendAudioChunk: async (request) =>
      lsClientInvoker(async (client) => client.sendAudioChunk(request)),
    endAudioSession: async (request) =>
      lsClientInvoker(async (client) => client.endAudioSession(request)),
    startNarration: (...args) => lsClientInvoker((client) => client.startNarration(...args)),
    sendNarrationTurn: async (request) =>
      lsClientInvoker(async (client) => client.sendNarrationTurn(request)),
    endNarration: async (request) =>
      lsClientInvoker(async (client) => client.endNarration(request)),
    getAgentInputCompletion: async (request, options) =>
      lsClientInvoker(
        async (client) =>
          await client.getInputCompletion(request, {
            signal: options?.signal,
          })
      ),
    sendAgentInputCompletionFeedback: async (request) =>
      lsClientInvoker(async (client) => {
        await client.sendInputCompletionFeedback(request);
      }),
    resolveArtifactUrl: (artifactPath) => {
      console.log(
        "[createLsClientCallbacks] resolveArtifactUrl called (no-op fallback) for:",
        artifactPath
      );
      return createStaticObservable();
    },
    getHover: async (request) =>
      lsClientInvoker(async (client) => {
        let hover = await client.getHover(
          create(GetHoverRequestSchema, {
            fileUri: request.fileUri,
            line: request.line,
            column: request.column,
          }),
          request.signal
            ? {
                signal: request.signal,
              }
            : undefined
        );
        return {
          contents: hover?.contents ?? "",
          range: toPlainTextRange(hover?.range),
        };
      }),
    getDefinition: async (request) =>
      lsClientInvoker(async (client) => {
        return {
          locations: (
            (
              await client.getDefinition(
                create(GetDefinitionRequestSchema, {
                  fileUri: request.fileUri,
                  line: request.line,
                  column: request.column,
                }),
                request.signal
                  ? {
                      signal: request.signal,
                    }
                  : undefined
              )
            )?.locations ?? []
          ).map((item) => ({
            uri: item.uri,
            range: toPlainTextRange(item.range),
            linePreview: item.linePreview ?? "",
          })),
        };
      }),
    getReferences: async (request) =>
      lsClientInvoker(async (client) => {
        let references = await client.getReferences(
          create(GetReferencesRequestSchema, {
            fileUri: request.fileUri,
            line: request.line,
            column: request.column,
            includeDeclaration: request.includeDeclaration,
          }),
          request.signal
            ? {
                signal: request.signal,
              }
            : undefined
        );
        return {
          locations: (references?.locations ?? []).map((item) => ({
            uri: item.uri,
            range: toPlainTextRange(item.range),
            linePreview: item.linePreview ?? "",
          })),
          truncated: !!references?.truncated,
        };
      }),
  };
}
function toPlainTextRange(range) {
  if (range)
    return {
      startPosition: range.startPosition
        ? {
            row: range.startPosition.row,
            col: range.startPosition.col,
          }
        : undefined,
      endPosition: range.endPosition
        ? {
            row: range.endPosition.row,
            col: range.endPosition.col,
          }
        : undefined,
    };
}
function mergeRemoteSummariesStream(
  baseStream,
  enabledObservable,
  subscribeRemote,
  { signal: signal, remoteLabel = "Cloud", initialRetryMs = 1e3, maxRetryMs = 3e4 } = {}
) {
  return (async function* () {
    let asyncPushQueue = new AsyncPushQueue(),
      baseIterator = baseStream[Symbol.asyncIterator](),
      set = new Set(),
      remoteAbortController,
      runRemoteSubscription = async (signal) => {
        let retryMs = initialRetryMs;
        for (; !signal.aborted;) {
          try {
            for await (let response of subscribeRemote(signal)) {
              if (signal.aborted) return;
              retryMs = initialRetryMs;
              for (let updatedId of Object.keys(response.updates)) set.add(updatedId);
              for (let deletedId of response.deletes) set.delete(deletedId);
              asyncPushQueue.push(response);
            }
            if (signal.aborted) break;
            console.warn(`[Summaries] ${remoteLabel} stream ended; resubscribing`);
          } catch (error) {
            if (signal.aborted) break;
            console.warn(`[Summaries] ${remoteLabel} stream error:`, error);
          }
          await sleepWithAbortSignal(retryMs, signal);
          retryMs = Math.min(retryMs * 2, maxRetryMs);
        }
      },
      onEnabledChange = (deletes) => {
        if (deletes && !remoteAbortController) {
          remoteAbortController = new AbortController();
          runRemoteSubscription(remoteAbortController.signal);
        } else {
          if (!deletes && remoteAbortController) {
            remoteAbortController.abort();
            remoteAbortController = undefined;
            if (set.size > 0) {
              deletes = [...set];
              set.clear();
              asyncPushQueue.push(
                create(JetboxSubscribeToSummariesResponseSchema, {
                  deletes: deletes,
                })
              );
            }
          }
        }
      },
      onAbort = () => {
        remoteAbortController?.abort();
      };
    (async () => {
      try {
        let nextResult = await baseIterator.next();
        for (; !nextResult.done;) {
          asyncPushQueue.push(nextResult.value);
          nextResult = await baseIterator.next();
        }
        asyncPushQueue.close();
      } catch (error) {
        undefined;
        asyncPushQueue.close(error);
      }
    })();
    onEnabledChange(enabledObservable.getState());
    let subscription = enabledObservable.onDidChange(onEnabledChange);
    signal?.addEventListener("abort", onAbort, {
      once: true,
    });
    try {
      yield* asyncPushQueue;
    } finally {
      undefined;
      subscription.dispose();
      signal?.removeEventListener("abort", onAbort);
      remoteAbortController?.abort();
      asyncPushQueue.close();
      baseIterator.return?.();
    }
  })();
}
function sleepWithAbortSignal(delayMs, signal) {
  return new Promise((resolve) => {
    var onAbort = () => {
        clearTimeout(timerId);
        resolve();
      },
      timerId = setTimeout(() => {
        signal.removeEventListener("abort", onAbort);
        resolve();
      }, delayMs);
    signal.addEventListener("abort", onAbort, {
      once: true,
    });
  });
}
function buildThemeCssVariables(themeColors, chartColors) {
  var cssVars = {
    "--error": themeColors.error,
    "--warning": themeColors.warning,
    "--link": themeColors.link,
    "--success": themeColors.success,
    "--code-foreground": themeColors.code,
  };
  chartColors.forEach((item, index) => {
    cssVars[`--chart-${index + 1}`] = item;
  });
  return cssVars;
}
function unwrapCssVarFallback(cssValue) {
  var match = /^var\(--vscode-[^,]+,\s*(.+)\)$/.exec(cssValue.trim());
  return match ? match[1].trim() : cssValue.trim();
}
function observeCssVariablesSources(source) {
  var prevState = source.getState(),
    prevThemeMode = selectColorThemeMode(source.themeStore.getState()),
    emitIfChanged = () => {
      var state = source.getState();
      if (state !== prevState) {
        prevState = state;
        source.emitter.fire(state);
      }
    },
    mutationObserver = new MutationObserver(emitIfChanged);
  mutationObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["style", "class"],
  });
  var unsubscribeThemeStore = source.themeStore.subscribe(() => {
    var nextThemeMode = selectColorThemeMode(source.themeStore.getState());
    if (nextThemeMode !== prevThemeMode) {
      prevThemeMode = nextThemeMode;
      emitIfChanged();
    }
  });
  source.stopObserving = () => {
    mutationObserver.disconnect();
    unsubscribeThemeStore();
  };
}
export function useCssVariablesProvider() {
  var context = React.useContext(CssVariablesContext),
    store = useStore();
  return React.useMemo(() => context ?? new CssVariablesStore(store), [context, store]);
}
export function DebugLoggerProvider({ logger: logger, children: children }) {
  var ref = React.useRef(new Map()),
    logDebugInfo = React.useCallback((scope, category, entry, maxEntries = 50) => {
      var logsMap = ref.current;
      if (!logsMap.has(scope)) {
        logsMap.set(scope, new Map());
      }
      scope = logsMap.get(scope);
      if (!scope.has(category)) {
        scope.set(category, []);
      }
      category = scope.get(category);
      category.push(entry);
      if (category.length > maxEntries) {
        category.splice(0, category.length - maxEntries);
      }
    }, []),
    logError = React.useCallback(
      (scope, error) => {
        var scopeLogs = ref.current.get(scope);
        if (scopeLogs)
          for (let [category, categoryEntries] of scopeLogs) {
            scopeLogs = category;
            let entries = categoryEntries;
            for (let entry of entries) logger.log(`[${scope}][${scopeLogs}]`, entry);
            entries.length = 0;
          }
        logger.log(`[${scope}][ERROR]`, error);
      },
      [logger]
    ),
    value = React.useMemo(
      () => ({
        logDebugInfo: logDebugInfo,
        logError: logError,
      }),
      [logDebugInfo, logError]
    );
  return <DebugLoggerContext.Provider value={value}>{children}</DebugLoggerContext.Provider>;
}
export function CompactTooltipProvider({ children: children }) {
  var ref = React.useRef({}),
    disposableEmitter = useDisposableEmitter(),
    isTouchInputEnabled = useFeatureManager().get("touchInput")?.enabled === true,
    register = React.useCallback(
      (tooltipId, entry) => {
        ref.current[tooltipId] = entry;
        disposableEmitter.fire(tooltipId);
        return () => {
          queueMicrotask(() => {
            if (ref.current[tooltipId] === entry) {
              delete ref.current[tooltipId];
              disposableEmitter.fire(tooltipId);
            }
          });
        };
      },
      [disposableEmitter]
    ),
    value = React.useMemo(
      () => ({
        register: register,
      }),
      [register]
    ),
    resolve = React.useCallback(
      (element) =>
        (element = element.getAttribute("data-tooltip-id")) ? (ref.current[element] ?? null) : null,
      []
    );
  return (
    <CompactTooltipRegistryContext.Provider value={value}>
      {children}
      {!isTouchInputEnabled && (
        <DelegatedTooltipHost
          anchorSelector="[data-tooltip-id]"
          resolve={resolve}
          onRegistryChange={disposableEmitter.event}
        />
      )}
    </CompactTooltipRegistryContext.Provider>
  );
}
function createDynamicTrueStateResolver(getTrueState) {
  return (cascadeId) => {
    var currentTrueState = getTrueState.getState()(cascadeId),
      observableState = new ObservableState(currentTrueState.getState()),
      trueStateSubscription = currentTrueState.onDidChange((state) => {
        observableState.setState(state);
      }),
      resolverSubscription = getTrueState.onDidChange((nextResolver) => {
        nextResolver = nextResolver(cascadeId);
        trueStateSubscription.dispose();
        currentTrueState.dispose();
        currentTrueState = nextResolver;
        observableState.setState(nextResolver.getState());
        trueStateSubscription = nextResolver.onDidChange((nextState) => {
          observableState.setState(nextState);
        });
      });
    return {
      getState: () => observableState.getState(),
      onDidChange: observableState.onDidChange,
      dispose: () => {
        trueStateSubscription.dispose();
        resolverSubscription.dispose();
        currentTrueState.dispose();
        observableState.dispose();
      },
    };
  };
}
function readEffectiveState(state) {
  var state2 = state?.optimisticState.getState();
  state = state?.trueState.getState();
  return state2 ?? state;
}
function addOptimisticEffect(registry, cascadeId, effect) {
  var stateEntry = registry.JSC$10059__states.get(cascadeId),
    effectId = readEffectiveState(stateEntry?.state);
  effect = effect.init(effectId);
  if (effectId === undefined || !effect.shouldDispel(effectId)) {
    effectId = `effect-${registry._nextEffectId++}`;
    var effects = registry._effects.get(cascadeId) ?? [],
      reapplySubscription = effect.onDidRequestReapply(() => {
        var entry = registry.JSC$10059__states.get(cascadeId);
        if (entry) {
          let state = entry.state.trueState.getState();
          registry._reapplyEffects(cascadeId, entry.state, state);
        }
      });
    effects.push({
      effectId: effectId,
      effect: effect,
      dispose: () => {
        reapplySubscription.dispose();
      },
    });
    registry._effects.set(cascadeId, effects);
    if (stateEntry !== undefined) {
      effects = stateEntry.state;
      stateEntry = readEffectiveState(stateEntry.state);
      effects.optimisticState.setState(stateEntry ? effect.apply(stateEntry) : undefined);
    }
    return effectId;
  }
}
function removeOptimisticEffect(registry, cascadeId, effectId) {
  var effects = registry._effects.get(cascadeId) ?? [],
    index = effects.findIndex((item) => item.effectId === effectId);
  if (
    index !== -1 &&
    (([index] = effects.splice(index, 1)),
    registry._effects.set(cascadeId, effects),
    index.dispose(),
    (effects = registry.JSC$10059__states.get(cascadeId)))
  ) {
    index = effects.state.trueState.getState();
    registry._reapplyEffects(cascadeId, effects.state, index);
  }
}
function getStepCreatedAtKey(agentState, totalStepsLength2) {
  if ((agentState = agentState?.trajectorySlice))
    return (totalStepsLength2 =
      agentState.stepsInSlice[
        totalStepsLength2 -
          normalizeSliceRange(agentState.stepsSlice, agentState.totalStepsLength).startIndex
      ]?.metadata?.createdAt)
      ? `${totalStepsLength2.seconds}.${totalStepsLength2.nanos}`
      : undefined;
}
function findStepInTrajectorySlice(stepRef, trajectorySlice) {
  if (stepRef.trajId === trajectorySlice.trajectoryId) {
    let sliceIndex = stepRef.stepIndex - trajectorySlice.stepsSlice.startIndex;
    if (sliceIndex >= 0 && sliceIndex < trajectorySlice.stepsInSlice.length)
      return trajectorySlice.stepsInSlice[sliceIndex];
  } else {
    trajectorySlice = trajectorySlice.stepsInSlice.find(
      (item) => item.subtrajectory?.trajectoryId === stepRef.trajId
    );
    if (
      trajectorySlice?.subtrajectory &&
      stepRef.stepIndex >= 0 &&
      stepRef.stepIndex < trajectorySlice.subtrajectory.steps.length
    )
      return trajectorySlice.subtrajectory.steps[stepRef.stepIndex];
  }
}
function markSubtrajectoryStepRunning(stepRef, state, trajectorySlice) {
  var stepsInSlice = trajectorySlice.stepsInSlice,
    index = stepsInSlice.findIndex((item) => item.subtrajectory?.trajectoryId === stepRef.trajId);
  if (index === -1) return state;
  var step = stepsInSlice[index],
    subtrajectory = step.subtrajectory,
    steps = subtrajectory.steps;
  if (stepRef.stepIndex < 0 || stepRef.stepIndex >= steps.length) return state;
  steps = [...steps];
  steps[stepRef.stepIndex] = {
    ...steps[stepRef.stepIndex],
    status: cortexPb.CortexStepStatus.RUNNING,
  };
  step = {
    ...step,
    subtrajectory: {
      ...subtrajectory,
      steps: steps,
    },
  };
  stepsInSlice = [...stepsInSlice];
  stepsInSlice[index] = step;
  return {
    ...state,
    agentState: {
      ...state.agentState,
      trajectorySlice: {
        ...trajectorySlice,
        stepsInSlice: stepsInSlice,
      },
    },
  };
}
function getForkResumeStepIndex(agentState) {
  if ((agentState = agentState?.trajectorySlice?.parentReferences))
    for (let b = agentState.length - 1; b >= 0; b--)
      if (agentState[b].referenceType === cortexPb.CortexTrajectoryReferenceType.FORK)
        return agentState[b].stepIndex + 1;
  return 0;
}
function decodePendingUserInput(pendingMessage) {
  if (!decodedPendingMessageCache.has(pendingMessage)) {
    var set = decodedPendingMessageCache.set;
    a: {
      if (pendingMessage.payload.case === "stepPayload")
        try {
          let decodedStep = fromBinary(
            geminiCoderTrajectoryPb.StepSchema,
            pendingMessage.payload.value
          );
          var userInput =
            decodedStep.step.case === "userInput" ? decodedStep.step.value : undefined;
          break a;
        } catch (error) {
          console.error("Failed to decode pending agent message:", pendingMessage.id, error);
        }
      userInput = undefined;
    }
    set.call(decodedPendingMessageCache, pendingMessage, userInput);
  }
  return decodedPendingMessageCache.get(pendingMessage);
}
function countMatchingUserInputSteps(agentState, startStepIndex, predicate) {
  agentState = agentState?.trajectorySlice;
  if (!agentState) return 0;
  var { startIndex: startIndex } = normalizeSliceRange(
      agentState.stepsSlice,
      agentState.totalStepsLength
    ),
    count = 0;
  for (
    startStepIndex = Math.max(0, startStepIndex - startIndex);
    startStepIndex < agentState.stepsInSlice.length;
    startStepIndex++
  ) {
    startIndex = agentState.stepsInSlice[startStepIndex].step;
    if (startIndex.case === "userInput" && predicate(startIndex.value)) count++;
  }
  return count;
}
function isAgentBusyForDelivery(agentState, deliveryStrategy) {
  return agentState === undefined
    ? false
    : deliveryStrategy === cortexPb.MessageDeliveryStrategy.WHEN_IDLE
      ? agentState
        ? isAgentStateRunning(agentState) || !agentState.fullyIdle
        : false
      : (agentState?.executorLoopStatus === cortexPb.CascadeRunStatus.UNSPECIFIED
          ? agentState.status
          : agentState?.executorLoopStatus) === cortexPb.CascadeRunStatus.RUNNING;
}
function isOtherClientUserInput(a, value) {
  return !!value && value?.clientMessageId !== a.clientMessageId && value.clientMessageId !== "";
}
function matchesOptimisticMessageContent(effect, userInput) {
  return (
    !!userInput &&
    equalityFn(userInput.items, effect.JSC$10083__params.items) &&
    equalityFn(userInput.media, effect.JSC$10083__params.media ?? [])
  );
}
function countMatchingUserMessages(effect, agentState, decodedUserInputs, startStepIndex) {
  return (
    (agentState?.pendingAgentMessages ?? []).filter((item, index) => {
      index = decodedUserInputs[index];
      return item.id.startsWith("opt-")
        ? matchesOptimisticMessageContent(effect, index)
        : effect.matches(index);
    }).length +
    countMatchingUserInputSteps(agentState, startStepIndex, (userInput) =>
      effect.matches(userInput)
    )
  );
}
function settleOptimisticMessage(effect, id) {
  if (!effect._settled) {
    effect._settled = true;
    if (id !== undefined) {
      effect._sink?.resolve(effect.clientMsgId, id);
    } else {
      effect._sink?.cancel(effect.clientMsgId);
    }
  }
}
export function useSyncedObservableState(value) {
  var ref = React.useRef(null);
  if (ref.current === null) {
    ref.current = new ObservableState(value);
  }
  React.useEffect(() => {
    if (ref.current && ref.current.getState() !== value) {
      ref.current.setState(value);
    }
  }, [value]);
  return ref.current;
}
export function OptimisticTrajectoryProvider({ children: children, getTrueState: getTrueState }) {
  var ref = React.useRef();
  getTrueState = useSyncedObservableState(getTrueState ?? createEmptyAgentStateObservable);
  if (!ref.current) {
    ref.current = new OptimisticTrajectoryRegistry(createDynamicTrueStateResolver(getTrueState));
  }
  var registry = ref.current;
  React.useEffect(() => () => ref.current?.dispose(), []);
  var ref2 = React.useRef(new Map()),
    clearFailedEffect = React.useCallback(
      (cascadeId) => {
        var failedEffectId = ref2.current.get(cascadeId);
        if (failedEffectId) {
          removeOptimisticEffect(registry, cascadeId, failedEffectId);
          ref2.current.delete(cascadeId);
        }
      },
      [registry]
    ),
    ref3 = React.useRef(new Map()),
    ref4 = React.useRef(new Map()),
    resolutionSink = React.useMemo(
      () => ({
        register: (clientMsgId, onCancel) => {
          if (onCancel) {
            ref4.current.set(clientMsgId, onCancel);
          }
          if (!ref3.current.has(clientMsgId)) {
            onCancel = new DeferredPromise();
            onCancel.p.catch(() => {});
            ref3.current.set(clientMsgId, onCancel);
          }
        },
        resolve: (clientMsgId, realMsgId) => {
          ref3.current.get(clientMsgId)?.complete(realMsgId);
          ref3.current.delete(clientMsgId);
          ref4.current.delete(clientMsgId);
        },
        cancel: (clientMsgId) => {
          ref3.current.get(clientMsgId)?.cancel();
          ref3.current.delete(clientMsgId);
          ref4.current.delete(clientMsgId);
        },
      }),
      []
    ),
    resolveAgentMsgId = React.useCallback((msgId) => {
      if (!msgId.startsWith("opt-")) return Promise.resolve(msgId);
      var deferred = ref3.current.get(msgId);
      return deferred
        ? deferred.p
        : Promise.reject(Error(`No pending resolution for optimistic msgId ${msgId}`));
    }, []),
    cancelUnsentQueuedMessage = React.useCallback(
      (msgId) => ref4.current.get(msgId)?.() ?? false,
      []
    ),
    appendOptimisticUserMessage = React.useCallback(
      (params, x) => {
        var optimisticUserMessageEffect = new OptimisticUserMessageEffect(
            params,
            undefined,
            resolutionSink,
            x
          ),
          cascadeId = params.cascadeId;
        clearFailedEffect(cascadeId);
        var effectId = addOptimisticEffect(registry, cascadeId, optimisticUserMessageEffect);
        return {
          dispose: () => {
            optimisticUserMessageEffect.dispose();
            if (effectId !== undefined) {
              removeOptimisticEffect(registry, cascadeId, effectId);
            }
          },
          markAsFailed: (C) => {
            clearFailedEffect(cascadeId);
            if (effectId !== undefined) {
              ref2.current.set(cascadeId, effectId);
            }
            optimisticUserMessageEffect.markAsFailed(C);
          },
          hold: () => optimisticUserMessageEffect.hold(),
        };
      },
      [registry, clearFailedEffect, resolutionSink]
    ),
    applyOptimisticRevert = React.useCallback(
      (cascadeId, x) => {
        x = new RevertTrajectoryEffect(x);
        addOptimisticEffect(registry, cascadeId, x);
        return x;
      },
      [registry]
    ),
    applyOptimisticInteraction = React.useCallback(
      (cascadeId, x, y) => {
        var effectId = addOptimisticEffect(
          registry,
          cascadeId,
          new OptimisticStepRunningEffect(x, y)
        );
        return {
          dispose: () => {
            if (effectId !== undefined) {
              removeOptimisticEffect(registry, cascadeId, effectId);
            }
          },
        };
      },
      [registry]
    ),
    ref5 = React.useRef(new Set()),
    applyOptimisticRemoveQueuedMessage = React.useCallback(
      (cascadeId, msgId) => {
        if (!ref5.current.has(msgId)) {
          ref5.current.add(msgId);
          var removeQueuedMessageEffect = new RemoveQueuedMessageEffect(msgId),
            effectId = addOptimisticEffect(registry, cascadeId, removeQueuedMessageEffect),
            dispose = () => {
              ref5.current.delete(msgId);
              if (effectId !== undefined) {
                removeOptimisticEffect(registry, cascadeId, effectId);
              }
            };
          resolveAgentMsgId(msgId).then(
            (realMsgId) => {
              ref5.current.delete(msgId);
              removeQueuedMessageEffect.realMsgId = realMsgId;
              removeQueuedMessageEffect.targetMsgIds.add(realMsgId);
              removeQueuedMessageEffect.JSC$10064_reapplyEmitter.fire();
            },
            () => dispose()
          );
          return {
            dispose: dispose,
          };
        }
      },
      [registry, resolveAgentMsgId]
    );
  getTrueState = React.useMemo(
    () => ({
      registry: ref.current,
      appendOptimisticUserMessage: appendOptimisticUserMessage,
      applyOptimisticRevert: applyOptimisticRevert,
      applyOptimisticInteraction: applyOptimisticInteraction,
      applyOptimisticRemoveQueuedMessage: applyOptimisticRemoveQueuedMessage,
      resolveAgentMsgId: resolveAgentMsgId,
      cancelUnsentQueuedMessage: cancelUnsentQueuedMessage,
    }),
    [
      appendOptimisticUserMessage,
      applyOptimisticRevert,
      applyOptimisticInteraction,
      applyOptimisticRemoveQueuedMessage,
      resolveAgentMsgId,
      cancelUnsentQueuedMessage,
    ]
  );
  return (
    <OptimisticTrajectoryContext.Provider value={getTrueState}>
      {children}
    </OptimisticTrajectoryContext.Provider>
  );
}
export function parseCustomViewInputs(serializedInputs) {
  if (!serializedInputs) return {};
  try {
    let parsed = JSON.parse(serializedInputs);
    if (typeof parsed !== "object" || parsed === null) return {};
    serializedInputs = {};
    if (typeof parsed.tabId === "string") {
      serializedInputs.tabId = parsed.tabId;
    }
    if (typeof parsed.agentTabId === "string") {
      serializedInputs.agentTabId = parsed.agentTabId;
    }
    if (typeof parsed.scopeId === "string") {
      serializedInputs.scopeId = parsed.scopeId;
    }
    if (typeof parsed.initialUrl === "string") {
      serializedInputs.initialUrl = parsed.initialUrl;
    }
    if (typeof parsed.entryUrl === "string") {
      serializedInputs.entryUrl = parsed.entryUrl;
    }
    if (typeof parsed.openerOrigin === "string" && parsed.openerOrigin) {
      serializedInputs.openerOrigin = parsed.openerOrigin;
    }
    if (typeof parsed.pageTitle === "string") {
      serializedInputs.pageTitle = parsed.pageTitle;
    }
    if (typeof parsed.faviconDataUrl === "string") {
      serializedInputs.faviconDataUrl = parsed.faviconDataUrl;
    }
    return serializedInputs;
  } catch {
    return {};
  }
}
export function getWindowZoomLevel(defaultView) {
  defaultView = (
    defaultView ?? (typeof window !== "undefined" ? window : null)
  )?.electronNative?.getZoomLevel?.();
  return typeof defaultView === "number" && Number.isFinite(defaultView) && defaultView > 0
    ? defaultView
    : 1;
}
export function isWcvProxyWebview(webview) {
  return (
    webview?.getAttribute?.("data-wcv-proxy") === "true" || webview?.dataset?.wcvProxy === "true"
  );
}
function sanitizeViewportSize(size) {
  return !size ||
    !Number.isFinite(size.width) ||
    size.width <= 0 ||
    !Number.isFinite(size.height) ||
    size.height <= 0
    ? null
    : {
        width: Math.min(8192, Math.max(1, Math.round(size.width))),
        height: Math.min(8192, Math.max(1, Math.round(size.height))),
      };
}
export function resolveWebviewViewportSize(webview, size) {
  size = sanitizeViewportSize(size);
  if (size !== null) return size;
  size = getWindowZoomLevel(webview?.ownerDocument?.defaultView);
  var width = webview?.clientWidth || webview?.parentElement?.clientWidth || 0,
    height = webview?.clientHeight || webview?.parentElement?.clientHeight || 0;
  if (width > 0 && height > 0)
    return {
      width: Math.max(1, Math.round(width * size)),
      height: Math.max(1, Math.round(height * size)),
    };
  width = Number.parseInt(webview?.dataset?.wcvLastGuestWidth ?? "", 10);
  height = Number.parseInt(webview?.dataset?.wcvLastGuestHeight ?? "", 10);
  if (width > 0 && height > 0)
    return {
      width: width,
      height: height,
    };
  width = Number.parseInt(webview?.parentElement?.dataset?.lastAnchoredWidth ?? "", 10);
  height = Number.parseInt(webview?.parentElement?.dataset?.lastAnchoredHeight ?? "", 10);
  return width > 0 && height > 0
    ? ((webview = Number.parseFloat(webview?.parentElement?.dataset?.lastAnchoredZoom ?? "")),
      (webview = Number.isFinite(webview) && webview > 0 ? webview : size),
      {
        width: Math.max(1, Math.round(width * webview)),
        height: Math.max(1, Math.round(height * webview)),
      })
    : {
        width: 0,
        height: 0,
      };
}
function subscribeViewportDprResize(defaultView, onResize) {
  function onDprChange() {
    if (!disposed) {
      observeDpr();
      onResize();
    }
  }
  var targetWindow = defaultView ?? (typeof window !== "undefined" ? window : null);
  if (!targetWindow || typeof targetWindow.addEventListener !== "function") return () => {};
  var disposed = false,
    mediaQuery = null,
    lastDpr = NaN,
    cleanupDpr = () => {
      if (mediaQuery) {
        mediaQuery.removeEventListener?.("change", onDprChange);
        mediaQuery = null;
      }
      lastDpr = NaN;
    },
    observeDpr = () => {
      cleanupDpr();
      if (!disposed && typeof targetWindow.matchMedia === "function") {
        var devicePixelRatio = targetWindow.devicePixelRatio;
        if (
          typeof devicePixelRatio === "number" &&
          Number.isFinite(devicePixelRatio) &&
          !(devicePixelRatio <= 0)
        )
          try {
            mediaQuery = targetWindow.matchMedia(`(resolution: ${devicePixelRatio}dppx)`);
            mediaQuery?.addEventListener?.("change", onDprChange);
            lastDpr = devicePixelRatio;
          } catch {
            mediaQuery = null;
          }
      }
    },
    handleResize = () => {
      if (!disposed) {
        if (targetWindow.devicePixelRatio !== lastDpr) {
          observeDpr();
        }
        onResize();
      }
    };
  targetWindow.addEventListener("resize", handleResize);
  var visualViewport = targetWindow.visualViewport;
  visualViewport?.addEventListener?.("resize", handleResize);
  observeDpr();
  return () => {
    disposed = true;
    targetWindow.removeEventListener("resize", handleResize);
    visualViewport?.removeEventListener?.("resize", handleResize);
    cleanupDpr();
  };
}
export function getElementVisibleBounds(element, defaultView = element.ownerDocument?.defaultView) {
  var ownerDocument = element.ownerDocument,
    height = element.getBoundingClientRect(),
    clipLeft = height.left,
    clipTop = height.top,
    width = height.right;
  height = height.bottom;
  var isClosingTransition = element.closest('[data-split-root="true"]');
  isClosingTransition = isClosingTransition
    ? isClosingTransition.getAttribute("data-split-transition") === "closing"
    : element.closest('[data-split-transition="closing"]') !== null;
  for (
    let current = element;
    current && current !== ownerDocument?.documentElement;
    current = current.parentElement
  ) {
    if (
      current.hidden ||
      (!isClosingTransition &&
        (current.getAttribute("data-side-panel-open") === "false" ||
          current.getAttribute("data-aux-pane-open") === "false"))
    )
      return {
        boundsCss: {
          x: 0,
          y: 0,
          width: 0,
          height: 0,
        },
        visible: false,
      };
    var computedStyle = defaultView?.getComputedStyle?.(current);
    if (computedStyle?.display === "none" || computedStyle?.visibility === "hidden")
      return {
        boundsCss: {
          x: 0,
          y: 0,
          width: 0,
          height: 0,
        },
        visible: false,
      };
    if (current !== element && computedStyle) {
      var overflow = computedStyle.overflow,
        overflowX = computedStyle.overflowX || overflow;
      computedStyle = computedStyle.overflowY || overflow;
      overflowX = !(!overflowX || overflowX === "visible");
      computedStyle = !(!computedStyle || computedStyle === "visible");
      if (overflowX || computedStyle) {
        overflow = current.getBoundingClientRect();
        if (overflowX) {
          clipLeft = Math.max(clipLeft, overflow.left);
          width = Math.min(width, overflow.right);
        }
        if (computedStyle) {
          clipTop = Math.max(clipTop, overflow.top);
          height = Math.min(height, overflow.bottom);
        }
      }
    }
  }
  element = typeof defaultView?.innerWidth === "number" ? defaultView.innerWidth : 0;
  defaultView = typeof defaultView?.innerHeight === "number" ? defaultView.innerHeight : 0;
  if (element > 0 && defaultView > 0) {
    clipLeft = Math.max(clipLeft, 0);
    clipTop = Math.max(clipTop, 0);
    width = Math.min(width, element);
    height = Math.min(height, defaultView);
  }
  width = Math.max(0, Math.round(width - clipLeft));
  height = Math.max(0, Math.round(height - clipTop));
  return {
    boundsCss: {
      x: Math.round(clipLeft),
      y: Math.round(clipTop),
      width: width,
      height: height,
    },
    visible: width >= 2 && height >= 2,
  };
}
function measureSplitPaneContentSize(element) {
  var contentHeight = element.getBoundingClientRect(),
    contentWidth = Math.max(element.clientWidth, contentHeight.width);
  contentHeight = Math.max(element.clientHeight, contentHeight.height);
  var splitRoot = element.closest('[data-split-root="true"][data-split-three-layer-slide="true"]'),
    attribute = splitRoot?.getAttribute("data-split-transition") ?? null;
  for (element = splitRoot ? element : null; element && element.parentElement !== splitRoot;)
    element = element.parentElement;
  if (
    splitRoot &&
    attribute === "maximizing" &&
    element &&
    !element.hasAttribute("data-split-fill-edge")
  ) {
    let isHorizontal = !splitRoot.classList.contains("flex-col"),
      getAxisSize = (paneElement) =>
        isHorizontal
          ? paneElement.clientWidth || paneElement.getBoundingClientRect().width
          : paneElement.clientHeight || paneElement.getBoundingClientRect().height;
    splitRoot = Math.max(0, Math.round(getAxisSize(splitRoot) - getAxisSize(element)));
    if (isHorizontal) {
      contentWidth += splitRoot;
    } else {
      contentHeight += splitRoot;
    }
  }
  return {
    contentWidth: Math.round(contentWidth),
    contentHeight: Math.round(contentHeight),
    isTransitioning: attribute !== null,
  };
}
function containsBrowserHoleOrTarget(parentElement, targets) {
  return (
    targets.some((item) => parentElement.contains(item)) ||
    parentElement.matches('[data-browser-hole]:not([data-browser-hole="false"])') ||
    parentElement.querySelector('[data-browser-hole]:not([data-browser-hole="false"])') !== null
  );
}
function dispatchWebviewEvent(webview, eventName, props) {
  eventName = new Event(eventName);
  if (props)
    for (let [key, value] of Object.entries(props)) {
      props = key;
      if (props !== "type" && props !== "target" && props !== "currentTarget")
        Object.defineProperty(eventName, props, {
          value: value,
          configurable: true,
          enumerable: true,
          writable: true,
        });
    }
  webview.dispatchEvent(eventName);
}
function resolveKeyEventDescriptor(key, type) {
  if (key === "\r")
    return type === "char"
      ? {
          key: "\r",
          code: "Enter",
          vk: 13,
        }
      : {
          key: "Enter",
          code: "Enter",
          vk: 13,
        };
  type = KEY_DESCRIPTOR_MAP.get(key);
  return type !== undefined
    ? type
    : /^[a-zA-Z]$/.test(key)
      ? ((type = key.toUpperCase()),
        {
          key: key,
          code: `Key${type}`,
          vk: type.charCodeAt(0),
        })
      : /^Key[A-Z]$/.test(key)
        ? ((type = key.slice(3)),
          {
            key: type.toLowerCase(),
            code: key,
            vk: type.charCodeAt(0),
          })
        : /^[0-9]$/.test(key)
          ? {
              key: key,
              code: `Digit${key}`,
              vk: key.charCodeAt(0),
            }
          : /^Digit[0-9]$/.test(key)
            ? ((type = key.slice(5)),
              {
                key: type,
                code: key,
                vk: type.charCodeAt(0),
              })
            : (type = /^(?:num|Numpad)([0-9])$/.exec(key))
              ? ((key = type[1]),
                {
                  key: key,
                  code: `Numpad${key}`,
                  vk: 96 + Number(key),
                })
              : (type = /^F([1-9]|1[0-9]|2[0-4])$/.exec(key))
                ? {
                    key: key,
                    code: key,
                    vk: 111 + Number(type[1]),
                  }
                : {
                    key: key,
                    code: key,
                  };
}
function decodeBase64ToUint8Array(base64) {
  try {
    let binary = typeof atob === "function" ? atob(base64) : "";
    return Uint8Array.from(binary, (char) => char.charCodeAt(0));
  } catch {
    return new Uint8Array(0);
  }
}
function parsePngDimensionsFromBase64(base64, width, height) {
  try {
    let bytes = decodeBase64ToUint8Array(base64.slice(0, 48));
    if (bytes.length >= 24 && bytes[0] === 137 && bytes[1] === 80) {
      let dataView = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength),
        width = dataView.getUint32(16),
        height = dataView.getUint32(20);
      if (width > 0 && height > 0)
        return {
          width: width,
          height: height,
        };
    }
  } catch {}
  return {
    width: width,
    height: height,
  };
}
export function getWcvBrowserBridge(
  globalObj = typeof window !== "undefined" ? window : globalThis
) {
  return (globalObj = globalObj?.electronNative?.wcvBrowser) &&
    typeof globalObj.acquire === "function"
    ? globalObj
    : undefined;
}
function isThreeLayerOverlayHost(overlayHost) {
  return !(!overlayHost || Reflect.get(overlayHost, "isThreeLayerStack") !== true);
}
export function invokeOptionalMethod(overlayHost, methodName, ...args) {
  methodName = overlayHost ? Reflect.get(overlayHost, methodName) : undefined;
  return typeof methodName === "function" ? methodName.apply(overlayHost, args) : undefined;
}
function isViewOccludedByOverlay(doc, viewElement, boundsElement, elementVisibleBounds) {
  var defaultView = doc.defaultView,
    visibleBounds = null;
  if (boundsElement != null) {
    visibleBounds = elementVisibleBounds ?? getElementVisibleBounds(boundsElement, defaultView);
    if (!visibleBounds.visible) return false;
    visibleBounds = visibleBounds.boundsCss;
  }
  viewElement = boundsElement != null ? [viewElement, boundsElement] : [viewElement];
  for (let occluder of iterVisibleOverlayOccluders(doc, viewElement)) {
    doc = occluder.getBoundingClientRect();
    if (visibleBounds === null) {
      if (doc.width >= 2 && doc.height >= 2) return true;
      continue;
    }
    viewElement = visibleBounds.x;
    boundsElement = visibleBounds.y;
    elementVisibleBounds = boundsElement + visibleBounds.height;
    if (
      Math.min(doc.right, viewElement + visibleBounds.width) - Math.max(doc.left, viewElement) >=
        2 &&
      Math.min(doc.bottom, elementVisibleBounds) - Math.max(doc.top, boundsElement) >= 2
    )
      return true;
  }
  return false;
}
function iterVisibleOverlayOccluders(doc, targets) {
  return (function* () {
    let defaultView = doc.defaultView,
      candidates = doc.querySelectorAll(
        '[data-overlay-container] > *, [data-base-ui-portal], [data-base-ui-portal] > *, [data-hover-card-popup], [data-select-popup], [data-browser-occluder], [data-slot$="-content"], [data-slot$="-backdrop"], [data-slot$="-overlay"], [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [data-radix-popper-content-wrapper], [data-testid="sash-drag-shield"], .sash-drag-shield'
      );
    for (let l = 0; l < candidates.length; l++) {
      let candidate = candidates[l];
      if (!(candidate instanceof HTMLElement)) continue;
      let isExplicitOccluder = candidate.getAttribute("data-browser-occluder") === "true",
        hiddenAncestor = isExplicitOccluder
          ? (candidate.closest(
              '[hidden], [data-state="closed"], [data-closed], [data-ending-style]'
            ) ??
            candidate.parentElement?.closest(
              '[aria-hidden="true"]:not([data-base-ui-inert]):not([data-base-ui-inert] [data-base-ui-portal])'
            ) ??
            null)
          : candidate.closest(
              '[hidden], [data-state="closed"], [data-closed], [data-ending-style], [aria-hidden="true"]:not([data-base-ui-inert]):not([data-base-ui-inert] [data-base-ui-portal])'
            );
      if (
        targets.some((item) => item.contains(candidate)) ||
        candidate.closest('[data-browser-hole]:not([data-browser-hole="false"])') !== null ||
        targets.some((item) => candidate.contains(item)) ||
        candidate.querySelector('[data-browser-hole]:not([data-browser-hole="false"])') !== null ||
        (candidate.classList.contains("aux-drawer-backdrop") &&
          candidate.parentElement?.querySelector(
            '[data-browser-hole]:not([data-browser-hole="false"])'
          ) !== null) ||
        (candidate.parentElement !== null &&
          candidate.parentElement.matches("[data-base-ui-portal], [data-overlay-container]") &&
          containsBrowserHoleOrTarget(candidate.parentElement, targets) &&
          !candidate.matches(
            '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [data-select-popup], [data-hover-card-popup], [data-radix-popper-content-wrapper], [data-slot$="-content"], [data-browser-occluder], [data-base-ui-portal], [data-testid="sash-drag-shield"], .sash-drag-shield'
          ) &&
          candidate.querySelector(
            '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [data-select-popup], [data-hover-card-popup], [data-radix-popper-content-wrapper], [data-slot$="-content"], [data-browser-occluder], [data-base-ui-portal], [data-testid="sash-drag-shield"], .sash-drag-shield'
          ) === null) ||
        hiddenAncestor !== null
      )
        continue;
      if (
        candidate.getAttribute("role") === "presentation" &&
        candidate.hasAttribute("data-base-ui-inert") &&
        candidate.classList.length === 0 &&
        candidate.firstElementChild === null &&
        !candidate.hasAttribute("data-open") &&
        !candidate.hasAttribute("data-starting-style") &&
        candidate.getAttribute("data-state") !== "open" &&
        candidate.parentElement?.querySelector(":scope > [data-side]") !== null
      )
        continue;
      if (
        !candidate.matches(
          '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [data-select-popup], [data-hover-card-popup], [data-radix-popper-content-wrapper], [data-slot$="-content"], [data-browser-occluder], [data-testid="sash-drag-shield"], .sash-drag-shield'
        )
      ) {
        let nestedOverlays = candidate.querySelectorAll(
          '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [data-select-popup], [data-hover-card-popup], [data-radix-popper-content-wrapper], [data-slot$="-content"], [data-browser-occluder], [data-testid="sash-drag-shield"], .sash-drag-shield'
        );
        if (nestedOverlays.length > 0) {
          var f = false;
          for (var g = 0; g < nestedOverlays.length; g++)
            if (
              nestedOverlays[g].closest(
                '[hidden], [data-state="closed"], [data-closed], [data-ending-style], [aria-hidden="true"]:not([data-base-ui-inert]):not([data-base-ui-inert] [data-base-ui-portal])'
              ) === null
            ) {
              f = true;
              break;
            }
          if (!f) continue;
        } else if (
          candidate.querySelector('[data-closed], [data-state="closed"], [data-ending-style]') !==
            null &&
          candidate.querySelector('[data-open], [data-state="open"], [data-starting-style]') ===
            null
        )
          continue;
      }
      f = false;
      for (g = candidate; g && g !== doc.body; g = g.parentElement) {
        let computedStyle = defaultView?.getComputedStyle?.(g);
        if (
          computedStyle?.display === "none" ||
          computedStyle?.visibility === "hidden" ||
          (isExplicitOccluder && g === candidate && computedStyle?.pointerEvents === "none")
        ) {
          f = true;
          break;
        }
        let isOpeningInteractive =
            (g.hasAttribute("data-starting-style") ||
              g.hasAttribute("data-open") ||
              g.getAttribute("data-state") === "open") &&
            computedStyle?.pointerEvents !== "none",
          isAnimatingOpen =
            !(!computedStyle?.animationName || computedStyle.animationName === "none") &&
            computedStyle?.pointerEvents !== "none" &&
            !g.hasAttribute("data-closed") &&
            !g.hasAttribute("data-ending-style") &&
            g.getAttribute("data-state") !== "closed";
        if (computedStyle?.opacity === "0" && !isOpeningInteractive && !isAnimatingOpen) {
          f = true;
          break;
        }
      }
      if (f) continue;
      let tooltipElement =
        candidate.getAttribute("role") === "tooltip"
          ? candidate
          : candidate.querySelector('[role="tooltip"]');
      if (
        tooltipElement === null ||
        candidate.matches(
          '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [data-select-popup], [data-hover-card-popup], [data-radix-popper-content-wrapper], [data-slot$="-content"], [data-browser-occluder], [data-testid="sash-drag-shield"], .sash-drag-shield'
        ) ||
        candidate.querySelector(
          '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [data-select-popup], [data-hover-card-popup], [data-radix-popper-content-wrapper], [data-slot$="-content"], [data-browser-occluder], [data-testid="sash-drag-shield"], .sash-drag-shield'
        ) !== null ||
        (defaultView?.getComputedStyle?.(tooltipElement)?.pointerEvents !== "none" &&
          !tooltipElement.classList.contains("pointer-events-none")) ||
        doc.querySelector("[data-tooltip-id]:hover") !== null
      ) {
        yield candidate;
      }
    }
  })();
}
async function forwardWebviewInputEvent(overlayHost, tabKey, inputEvent) {
  var rawModifiers = inputEvent.modifiers,
    isMac =
      typeof navigator !== "undefined" &&
      /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || "");
  let modifierMask = 0;
  for (let modifier of rawModifiers ?? []) {
    let normalizedModifier = modifier.toLowerCase();
    if (normalizedModifier === "alt" || normalizedModifier === "option") {
      modifierMask |= 1;
    } else {
      if (normalizedModifier === "control" || normalizedModifier === "ctrl") {
        modifierMask |= 2;
      } else {
        if (
          normalizedModifier === "controlormeta" ||
          normalizedModifier === "commandorcontrol" ||
          normalizedModifier === "cmdorctrl"
        ) {
          modifierMask |= isMac ? 4 : 2;
        } else {
          if (
            normalizedModifier === "meta" ||
            normalizedModifier === "cmd" ||
            normalizedModifier === "command"
          ) {
            modifierMask |= 4;
          } else {
            if (normalizedModifier === "shift") {
              modifierMask |= 8;
            }
          }
        }
      }
    }
  }
  var modifiers = modifierMask;
  let type = ELECTRON_MOUSE_EVENT_MAP[inputEvent.type];
  if (type) {
    rawModifiers = type === "mouseMoved" || type === "mouseWheel";
    let mouseEvent = {
      type: type,
      x: Math.round(inputEvent.x ?? 0),
      y: Math.round(inputEvent.y ?? 0),
      button:
        inputEvent.type === "contextMenu"
          ? "right"
          : (inputEvent.button ?? (rawModifiers ? "none" : "left")),
      clickCount: inputEvent.clickCount ?? (rawModifiers ? 0 : 1),
    };
    if (type === "mouseWheel") {
      mouseEvent.deltaX = -(inputEvent.deltaX ?? 0) || 0;
      mouseEvent.deltaY = -(inputEvent.deltaY ?? 0) || 0;
    }
    if (modifiers) {
      mouseEvent.modifiers = modifiers;
    }
    await invokeOptionalMethod(overlayHost, "sendMouse", tabKey, mouseEvent);
  } else if (
    inputEvent.type === "keyDown" ||
    inputEvent.type === "keyUp" ||
    inputEvent.type === "char"
  ) {
    let keyEventDescriptor = resolveKeyEventDescriptor(inputEvent.keyCode ?? "", inputEvent.type),
      keyEvent = {
        type: inputEvent.type,
        key: keyEventDescriptor.key,
        code: keyEventDescriptor.code,
      };
    if (inputEvent.type === "char" && [...keyEventDescriptor.key].length === 1) {
      keyEvent.text = keyEventDescriptor.key;
      keyEvent.unmodifiedText = keyEventDescriptor.key;
    }
    if (keyEventDescriptor.vk !== undefined) {
      keyEvent.windowsVirtualKeyCode = keyEventDescriptor.vk;
    }
    if (modifiers) {
      keyEvent.modifiers = modifiers;
    }
    await invokeOptionalMethod(overlayHost, "sendKey", tabKey, keyEvent);
  }
}
function createCapturedImageFromBase64(base64Data, fallbackWidth, fallbackHeight) {
  var trimmed = (base64Data ?? "").trim();
  base64Data = trimmed.indexOf(",");
  var base64 =
      trimmed.startsWith("data:") && base64Data >= 0 ? trimmed.slice(base64Data + 1) : trimmed,
    dimensions = base64
      ? parsePngDimensionsFromBase64(base64, fallbackWidth, fallbackHeight)
      : {
          width: 0,
          height: 0,
        };
  return {
    toDataURL: () =>
      base64 ? (trimmed.startsWith("data:") ? trimmed : `data:image/png;base64,${base64}`) : "",
    toPNG: () => (base64 ? decodeBase64ToUint8Array(base64) : new Uint8Array(0)),
    getSize: () => ({
      width: dimensions.width,
      height: dimensions.height,
    }),
    isEmpty: () => !base64,
  };
}
function mapElectronCursorToCss(cursor) {
  switch (cursor) {
    case undefined:
    case null:
    case "":
    case "null":
    case "default":
    case "pointer":
    case "custom":
      return "";
    case "hand":
      return "pointer";
    case "ibeam":
      return "text";
    case "cross":
      return "crosshair";
    case "nodrop":
    case "drag-drop-none":
      return "no-drop";
    case "drag-drop-copy":
      return "copy";
    case "drag-drop-move":
      return "move";
    case "drag-drop-link":
      return "alias";
    default:
      return VALID_CSS_CURSORS.has(cursor) ? cursor : "";
  }
}
export function useWebviewOverlayScale(overlayHost) {
  var electronNativeFeature = useFeatureManager().get("electronNativeFeature"),
    subscribe = React.useCallback(
      (onStoreChange) => {
        if (!overlayHost) return () => {};
        var unsubscribeResize = subscribeViewportDprResize(
            overlayHost.ownerDocument?.defaultView,
            onStoreChange
          ),
          observer = null,
          parentElement = overlayHost.parentElement;
        if (parentElement && typeof MutationObserver !== "undefined") {
          observer = new MutationObserver((mutations) => {
            if (
              mutations.some(
                (item) => item.target !== overlayHost && !overlayHost.contains(item.target)
              )
            ) {
              onStoreChange();
            }
          });
          observer.observe(parentElement, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["data-wcv-proxy"],
          });
        }
        return () => {
          unsubscribeResize();
          observer?.disconnect();
        };
      },
      [overlayHost]
    ),
    getSnapshot = React.useCallback(() => {
      if (!overlayHost || !overlayHost?.parentElement?.querySelector?.('[data-wcv-proxy="true"]'))
        return 1;
      var zoomLevel = electronNativeFeature?.getZoomLevel?.();
      return (
        1 /
        (typeof zoomLevel === "number" && Number.isFinite(zoomLevel) && zoomLevel > 0
          ? zoomLevel
          : getWindowZoomLevel(overlayHost.ownerDocument?.defaultView))
      );
    }, [overlayHost, electronNativeFeature]);
  return React.useSyncExternalStore(subscribe, getSnapshot, () => 1);
}
async function exitPageHtmlFullscreen(executeJavaScript) {
  let abortController = new AbortController();
  try {
    return (
      (await executeJavaScript(
        "(() => {\n  const proto = Document.prototype;\n  const getFullscreenElement =\n    Object.getOwnPropertyDescriptor(proto, 'fullscreenElement')?.get;\n  const exitFullscreen =\n    Object.getOwnPropertyDescriptor(proto, 'exitFullscreen')?.value;\n  if (\n    typeof getFullscreenElement !== 'function' ||\n    typeof exitFullscreen !== 'function'\n  ) {\n    return false;\n  }\n  const doc = document;\n  const isFullscreen = () => {\n    try {\n      return !!getFullscreenElement.call(doc);\n    } catch (e) {\n      return false;\n    }\n  };\n  if (!isFullscreen()) {\n    return false;\n  }\n  const settle = (p, ms) => Promise.race([\n    Promise.resolve(p).catch(() => undefined),\n    new Promise((r) => setTimeout(r, ms)),\n  ]);\n  const deadline = Date.now() + 300;\n  const exitLevel = (i) => {\n    if (!isFullscreen() || i >= 8 || Date.now() > deadline) {\n      return Promise.resolve();\n    }\n    let exiting;\n    try {\n      exiting = exitFullscreen.call(doc);\n    } catch (e) {\n      exiting = undefined;\n    }\n    return settle(exiting, 100).then(() => exitLevel(i + 1));\n  };\n  return exitLevel(0)\n    .then(() => settle(new Promise((r) => requestAnimationFrame(() => r())), 100))\n    .then(() => true);\n})()",
        {
          timeoutMs: 750,
          signal: abortController.signal,
        }
      )) === true
    );
  } catch {
    undefined;
    return false;
  } finally {
    abortController.abort();
  }
}
function isElementInHtmlFullscreen(webview) {
  var fullscreenElement = webview.ownerDocument?.fullscreenElement;
  if (!fullscreenElement || typeof fullscreenElement !== "object") return false;
  if (fullscreenElement === webview) return true;
  var contains = fullscreenElement.contains;
  return typeof contains === "function" && contains.call(fullscreenElement, webview) === true;
}
export function syncHtmlFullscreenGuard(key, webview, exit) {
  var existingHandler = webviewFullscreenHandlers.get(key),
    canArm = !!exit && !!webview && typeof webview.addEventListener === "function";
  if (existingHandler && (!canArm || existingHandler.webview !== webview)) {
    webviewFullscreenHandlers.delete(key);
    existingHandler.disarm();
  } else if (existingHandler) return;
  if (canArm && webview && exit) {
    var onEnterFullscreen = () => {
      try {
        Promise.resolve(exit()).catch(() => {});
      } catch {}
    };
    webview.addEventListener("enter-html-full-screen", onEnterFullscreen);
    webviewFullscreenHandlers.set(key, {
      webview: webview,
      exit: exit,
      disarm: () => {
        webview.removeEventListener("enter-html-full-screen", onEnterFullscreen);
      },
    });
    if (isElementInHtmlFullscreen(webview)) {
      onEnterFullscreen();
    }
  }
}
export function rebindHtmlFullscreenGuard(key, webview) {
  var existingHandler = webviewFullscreenHandlers.get(key);
  if (existingHandler && existingHandler.webview !== webview) {
    webviewFullscreenHandlers.delete(key);
    existingHandler.disarm();
    if (webview) {
      syncHtmlFullscreenGuard(key, webview, existingHandler.exit);
    }
  }
}
function normalizeHighStakesLabel(label) {
  return String(label ?? "")
    .normalize("NFKC")
    .replace(/\p{Cf}/gu, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}
function extractUrlPathname(url) {
  try {
    return new URL(String(url ?? "")).pathname;
  } catch {
    return "";
  }
}
function extractUrlOrigin(url) {
  try {
    let origin = new URL(String(url ?? "")).origin;
    return origin === "null" ? "" : origin;
  } catch {
    return "";
  }
}
export function isEnterOrSpaceKey(key) {
  key = String(key ?? "");
  if (key === "\r" || key === "\n" || key === " ") return true;
  key = key.trim().replace(/^.*\+(?=.)/, "");
  return /^(?:enter|return|numpadenter|space|spacebar)$/i.test(key);
}
export function classifySubmitKey(key) {
  if (!isEnterOrSpaceKey(key)) return "";
  key = String(key ?? "");
  var baseKey = key.trim().replace(/^.*\+(?=.)/, "");
  return key === " " || /^space/i.test(baseKey) ? "space" : "enter";
}
export function buildHighStakesTarget(frameUrl, metadata) {
  if (metadata?.highStakes)
    return {
      origin: extractUrlOrigin(frameUrl),
      path: extractUrlPathname(frameUrl),
      label: normalizeHighStakesLabel(String(metadata.label ?? "").slice(0, 60)),
    };
}
export function extractHighStakesCandidateActions(method, args) {
  var candidates = [],
    collectAction = (callMethod, callArgs) => {
      var uid = typeof callArgs[0] === "string" ? callArgs[0] : "";
      if (uid)
        if (callMethod === "click")
          candidates.push({
            uid: uid,
          });
        else {
          var eventType = String(callArgs[1] ?? "")
            .trim()
            .toLowerCase();
          if ((callMethod = callMethod === "dispatchEvent")) {
            callMethod = callArgs[2];
            var normalizedEventType = String(eventType ?? "")
              .trim()
              .toLowerCase();
            if (
              /^(?:click|dblclick|auxclick|submit|pointerdown|pointerup|mousedown|mouseup|touchstart|touchend)$/.test(
                normalizedEventType
              )
            ) {
              callMethod = true;
            } else {
              if (
                normalizedEventType === "keydown" ||
                normalizedEventType === "keypress" ||
                normalizedEventType === "keyup"
              ) {
                normalizedEventType =
                  callMethod && typeof callMethod === "object" ? callMethod : {};
                callMethod =
                  typeof normalizedEventType.key === "string" ? normalizedEventType.key : "";
                normalizedEventType =
                  typeof normalizedEventType.code === "string" ? normalizedEventType.code : "";
                callMethod =
                  (callMethod === "" && normalizedEventType === "") ||
                  isEnterOrSpaceKey(callMethod) ||
                  isEnterOrSpaceKey(normalizedEventType);
              } else {
                callMethod = false;
              }
            }
          }
          if (callMethod) {
            if (eventType.startsWith("key")) {
              eventType = callArgs[2] && typeof callArgs[2] === "object" ? callArgs[2] : {};
              callArgs = typeof eventType.key === "string" ? eventType.key : "";
              eventType = typeof eventType.code === "string" ? eventType.code : "";
              candidates.push({
                uid: uid,
                key: isEnterOrSpaceKey(callArgs)
                  ? callArgs
                  : isEnterOrSpaceKey(eventType)
                    ? eventType
                    : "Enter",
              });
            } else {
              candidates.push({
                uid: uid,
              });
            }
          }
        }
    };
  if (method === "batch" && Array.isArray(args[0]))
    for (let item of args[0]) {
      if ((method = item) && typeof method.method === "string")
        collectAction(method.method, Array.isArray(method.args) ? method.args : []);
    }
  else collectAction(method, args);
  return candidates;
}
export function createHighStakesApprovalTracker(config) {
  if (config.highStakesConsent === true)
    return new HighStakesApprovalTracker(
      Array.isArray(config.approvedHighStakes) ? config.approvedHighStakes : []
    );
}
function encodeUint8ArrayToBase64(bytes) {
  var binary = "";
  for (let offset = 0; offset < bytes.length; offset += 32768)
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 32768));
  return typeof btoa === "function" ? btoa(binary) : "";
}
function getExpectedBundleVersion(bundleName) {
  bundleName =
    globalThis[
      bundleName === "page_agent_bundle.js"
        ? "__agyExpectedPageAgentBundleVersion"
        : "__agyExpectedPageFacadeBundleVersion"
    ];
  return typeof bundleName === "string" && bundleName.length > 0 ? bundleName : "2.0.0";
}
function buildPageBundleResourceUrl(
  bundleName,
  expectedBundleVersion = getExpectedBundleVersion(bundleName)
) {
  var basePath = getRemoteControlBasePath();
  if (basePath?.startsWith("/jetski-devs/web/")) {
    basePath = basePath.slice(17);
    bundleName =
      bundleName === "page_agent_bundle.js"
        ? trustedResourceUrl`/jetski-devs/web/${basePath}/page_agent_bundle.js`
        : trustedResourceUrl`/jetski-devs/web/${basePath}/page_facade_bundle.js`;
  } else {
    if (basePath?.startsWith("/web/")) {
      basePath = basePath.slice(5);
      bundleName =
        bundleName === "page_agent_bundle.js"
          ? trustedResourceUrl`/web/${basePath}/page_agent_bundle.js`
          : trustedResourceUrl`/web/${basePath}/page_facade_bundle.js`;
    } else {
      bundleName =
        bundleName === "page_agent_bundle.js"
          ? trustedResourceUrl`/page_agent_bundle.js`
          : trustedResourceUrl`/page_facade_bundle.js`;
    }
  }
  return appendParams(bundleName, {
    v: expectedBundleVersion,
  });
}
function lockdownWorkerEnvironment(workerGlobal, allowedGlobals) {
  var set = new Set(allowedGlobals);
  allowedGlobals =
    "setTimeout clearTimeout setInterval clearInterval queueMicrotask structuredClone atob btoa".split(
      " "
    );
  for (var globalName of allowedGlobals) {
    if (!set.has(globalName)) continue;
    allowedGlobals = Reflect.get(workerGlobal, globalName);
    if (typeof allowedGlobals === "function") {
      let boundFn = allowedGlobals.bind(workerGlobal);
      Reflect.defineProperty(workerGlobal, globalName, {
        value:
          globalName === "setTimeout" || globalName === "setInterval"
            ? (callback, ...args) => {
                if (typeof callback !== "function")
                  throw new TypeError(
                    "Dynamic code evaluation is disabled in isolated script worker"
                  );
                return boundFn(callback, ...args);
              }
            : boundFn,
        writable: false,
        configurable: false,
        enumerable: false,
      });
    }
  }
  var neutralizeProperty = (target, prop) => {
    Reflect.deleteProperty(target, prop);
    if (Object.prototype.hasOwnProperty.call(target, prop)) {
      Reflect.defineProperty(target, prop, {
        value: undefined,
        writable: false,
        configurable: false,
      });
    }
  };
  globalName = (target, keepAllowed) => {
    for (let propName of Object.getOwnPropertyNames(target)) {
      if (!(keepAllowed && set.has(propName))) neutralizeProperty(target, propName);
    }
    for (let propSymbol of Object.getOwnPropertySymbols(target))
      neutralizeProperty(target, propSymbol);
  };
  for (
    allowedGlobals = Object.getPrototypeOf(workerGlobal);
    allowedGlobals && allowedGlobals !== Object.prototype;
  ) {
    globalName(allowedGlobals, false);
    allowedGlobals = Object.getPrototypeOf(allowedGlobals);
  }
  Reflect.setPrototypeOf(workerGlobal, Object.prototype);
  globalName(workerGlobal, true);
  var isNeutralizedDescriptor = (descriptor) =>
    descriptor
      ? typeof descriptor.get === "function" || typeof descriptor.set === "function"
        ? false
        : descriptor.value === undefined
          ? true
          : typeof descriptor.value === "number" &&
            descriptor.configurable === false &&
            descriptor.writable === false
      : true;
  globalName = set.has("URL") ? Reflect.get(workerGlobal, "URL") : undefined;
  if (typeof globalName === "function" || (typeof globalName === "object" && globalName !== null))
    for (var urlMethod of ["createObjectURL", "revokeObjectURL"]) {
      neutralizeProperty(globalName, urlMethod);
      if (Reflect.get(globalName, urlMethod) !== undefined)
        Reflect.defineProperty(globalName, urlMethod, {
          value: undefined,
          writable: false,
          configurable: false,
        });
      if (
        !isNeutralizedDescriptor(Object.getOwnPropertyDescriptor(globalName, urlMethod)) ||
        Reflect.get(globalName, urlMethod) !== undefined
      )
        throw Error(
          `Worker environment lockdown failed: URL.${urlMethod} could not be neutralized`
        );
    }
  urlMethod = (target, allowListed, propLabel, symbolLabel) => {
    for (let propName of Object.getOwnPropertyNames(target))
      if (!(
        (allowListed && set.has(propName)) ||
        isNeutralizedDescriptor(Object.getOwnPropertyDescriptor(target, propName))
      ))
        throw Error(
          `Worker environment lockdown failed: ${propLabel} "${propName}" could not be neutralized`
        );
    for (let propSymbol of Object.getOwnPropertySymbols(target))
      if (!isNeutralizedDescriptor(Object.getOwnPropertyDescriptor(target, propSymbol)))
        throw Error(
          `Worker environment lockdown failed: ${symbolLabel} "${String(propSymbol)}" could not be neutralized`
        );
  };
  for (
    globalName = Object.getPrototypeOf(workerGlobal);
    globalName && globalName !== Object.prototype;
  ) {
    urlMethod(globalName, false, "prototype property", "prototype symbol");
    globalName = Object.getPrototypeOf(globalName);
  }
  urlMethod(workerGlobal, true, "unexpected global", "unexpected symbol global");
}
function hasDynamicImportSyntax(source) {
  for (
    var length = source.length,
      pos = 0,
      isAsyncMethodParams = false,
      canStartRegex = true,
      atStatementStart = true,
      isDeclPrefix = false,
      afterArrow = false,
      afterAsyncArrow = false,
      afterCloseParen = false,
      afterAsyncParen = false,
      afterAsyncMethodParen = false,
      afterAsyncKeyword = false,
      kind = false,
      afterAsyncIdent = false,
      afterVarDecl = false,
      sawNewline = false,
      isControl = false,
      afterForKeyword = false,
      parenDepth = 0,
      bracketDepth = 0,
      braceDepth = 0,
      templateBraceStack = [],
      parenStack = [],
      braceStack = [],
      blockHeaderStack = [],
      asyncPrefixStack = [],
      ternaryStack = [],
      isLineTerminator = (ch) => ch === "\n" || ch === "\r" || ch === "\u2028" || ch === "\u2029",
      isWhitespace = (ch) =>
        ch === " " ||
        ch === "\t" ||
        ch === "\v" ||
        ch === "\f" ||
        ch === "\u00a0" ||
        ch === "\ufeff" ||
        isLineTerminator(ch),
      isDigit = (ch) => ch >= "0" && ch <= "9",
      isIdentStart = (ch) =>
        (ch >= "a" && ch <= "z") || (ch >= "A" && ch <= "Z") || ch === "_" || ch === "$",
      isIdentPart = (ch) => isIdentStart(ch) || (ch >= "0" && ch <= "9"),
      pruneStack = (stack, includeEqualDepth) => {
        for (; stack.length > 0;) {
          let entry = stack[stack.length - 1];
          if (
            entry.parenDepth > parenDepth ||
            entry.bracketDepth > bracketDepth ||
            entry.braceDepth > braceDepth ||
            (includeEqualDepth &&
              entry.parenDepth === parenDepth &&
              entry.bracketDepth === bracketDepth &&
              entry.braceDepth === braceDepth)
          )
            stack.pop();
          else break;
        }
      },
      prunePendingStacks = (includeEqualDepth) => {
        pruneStack(blockHeaderStack, includeEqualDepth);
        pruneStack(asyncPrefixStack, includeEqualDepth);
        pruneStack(ternaryStack, includeEqualDepth);
      },
      scanTemplatePart = () => {
        for (; pos < length;) {
          let ch = source[pos];
          if (ch === "\\") pos += 2;
          else {
            if (ch === "`") {
              pos++;
              sawNewline = afterArrow = isDeclPrefix = atStatementStart = canStartRegex = false;
              return;
            }
            if (ch === "$" && pos + 1 < length && source[pos + 1] === "{") {
              templateBraceStack.push(braceDepth);
              pos += 2;
              canStartRegex = true;
              sawNewline = afterArrow = isDeclPrefix = atStatementStart = false;
              return;
            }
            pos++;
          }
        }
        sawNewline = afterArrow = isDeclPrefix = atStatementStart = canStartRegex = false;
      },
      scanRegexLiteral = () => {
        for (var cursor = pos + 1, inCharClass = false; cursor < length;) {
          let ch = source[cursor];
          if (isLineTerminator(ch)) break;
          if (ch === "\\") {
            cursor++;
            if (cursor >= length || isLineTerminator(source[cursor])) break;
          } else if (ch === "[") inCharClass = true;
          else if (ch === "]") inCharClass = false;
          else if (ch === "/" && !inCharClass) {
            for (cursor++; cursor < length && isIdentPart(source[cursor]);) cursor++;
            pos = cursor;
            return true;
          }
          cursor++;
        }
        return false;
      },
      peekNextChar = (cursor) => {
        for (; cursor < length;) {
          let ch = source[cursor];
          if (isWhitespace(ch)) cursor++;
          else if (ch === "/" && cursor + 1 < length && source[cursor + 1] === "/")
            for (cursor += 2; cursor < length && !isLineTerminator(source[cursor]);) cursor++;
          else if (ch === "/" && cursor + 1 < length && source[cursor + 1] === "*") {
            for (
              cursor += 2;
              cursor + 1 < length && (source[cursor] !== "*" || source[cursor + 1] !== "/");
            )
              cursor++;
            cursor += 2;
          } else return ch;
        }
        return "";
      };
    pos < length;
  ) {
    let ch = source[pos];
    if (isWhitespace(ch)) {
      if (isLineTerminator(ch)) {
        sawNewline = true;
      }
      pos++;
      continue;
    }
    if (ch === "/" && pos + 1 < length && source[pos + 1] === "/") {
      for (pos += 2; pos < length && !isLineTerminator(source[pos]);) pos++;
      continue;
    }
    if (ch === "/" && pos + 1 < length && source[pos + 1] === "*") {
      for (pos += 2; pos + 1 < length && (source[pos] !== "*" || source[pos + 1] !== "/");) {
        if (isLineTerminator(source[pos])) sawNewline = true;
        pos++;
      }
      pos += 2;
      continue;
    }
    var canStartRegexAfterClose = sawNewline && !canStartRegex && blockHeaderStack.length === 0;
    sawNewline = false;
    if (canStartRegexAfterClose) {
      atStatementStart = true;
    }
    var inAsyncScope = afterCloseParen;
    let prevAfterAsyncParen = afterAsyncParen;
    var ca = afterAsyncMethodParen;
    canStartRegexAfterClose = afterAsyncKeyword;
    let prevWasIdent = kind,
      prevAfterAsyncIdent = afterAsyncIdent;
    var V = afterVarDecl,
      isForHeader = afterForKeyword;
    let prevAfterAsyncArrow = afterAsyncArrow;
    afterAsyncArrow =
      afterForKeyword =
      afterVarDecl =
      afterAsyncIdent =
      kind =
      afterAsyncKeyword =
      afterAsyncMethodParen =
      afterAsyncParen =
      afterCloseParen =
        false;
    if (ch === "'" || ch === '"') {
      for (pos++; pos < length;)
        if (source[pos] === "\\") pos += 2;
        else {
          if (source[pos] === ch) {
            pos++;
            break;
          }
          pos++;
        }
      isControl =
        afterArrow =
        isDeclPrefix =
        atStatementStart =
        canStartRegex =
        isAsyncMethodParams =
          false;
    } else if (ch === "`") {
      pos++;
      isControl = isAsyncMethodParams = false;
      scanTemplatePart();
    } else if (ch === "/") {
      afterArrow = isDeclPrefix = atStatementStart = isAsyncMethodParams = isControl = false;
      if (canStartRegex && scanRegexLiteral()) canStartRegex = false;
      else {
        if (pos + 1 < length && source[pos + 1] === "=") pos += 2;
        else pos++;
        canStartRegex = true;
      }
    } else if (
      (ch >= "0" && ch <= "9") ||
      (ch === "." && pos + 1 < length && isDigit(source[pos + 1]))
    ) {
      if (
        ch === "0" &&
        pos + 1 < length &&
        (source[pos + 1] === "x" ||
          source[pos + 1] === "X" ||
          source[pos + 1] === "b" ||
          source[pos + 1] === "B" ||
          source[pos + 1] === "o" ||
          source[pos + 1] === "O")
      )
        pos += 2;
      else {
        isAsyncMethodParams = ch === ".";
        for (pos++; pos < length && (isDigit(source[pos]) || source[pos] === "_");) pos++;
        if (
          !isAsyncMethodParams &&
          pos < length &&
          source[pos] === "." &&
          !(pos + 2 < length && source[pos + 1] === "." && source[pos + 2] === ".")
        )
          for (
            isAsyncMethodParams = true, pos++;
            pos < length && (isDigit(source[pos]) || source[pos] === "_");
          )
            pos++;
        if (pos < length && (source[pos] === "e" || source[pos] === "E"))
          for (
            pos++, pos < length && (source[pos] === "+" || source[pos] === "-") && pos++;
            pos < length && (isDigit(source[pos]) || source[pos] === "_");
          )
            pos++;
      }
      for (; pos < length && isIdentPart(source[pos]);) pos++;
      isControl =
        afterArrow =
        isDeclPrefix =
        atStatementStart =
        canStartRegex =
        isAsyncMethodParams =
          false;
    } else if (ch === "(") {
      isAsyncMethodParams = false;
      if (asyncPrefixStack.length > 0) {
        ca = asyncPrefixStack[asyncPrefixStack.length - 1];
        if (
          ca.parenDepth === parenDepth &&
          ca.bracketDepth === bracketDepth &&
          ca.braceDepth === braceDepth
        ) {
          asyncPrefixStack.pop();
          isAsyncMethodParams = true;
        }
      }
      parenStack.push({
        isControl: isControl,
        isForHeader: isForHeader,
        sawSemicolon: false,
        sawAssign: false,
        innerBracketDepth: bracketDepth,
        innerBraceDepth: braceDepth,
        precededByAsync: canStartRegexAfterClose,
        isAsyncMethodParams: isAsyncMethodParams,
      });
      parenDepth++;
      isAsyncMethodParams = isControl = false;
      canStartRegex = true;
      afterArrow = isDeclPrefix = atStatementStart = false;
      pos++;
    } else if (ch === ")") {
      afterAsyncMethodParen = parenStack.pop();
      afterCloseParen = afterAsyncMethodParen?.isControl ?? false;
      if (parenDepth > 0) parenDepth--;
      prunePendingStacks(false);
      isAsyncMethodParams = isControl = false;
      atStatementStart = canStartRegex = afterCloseParen;
      afterArrow = isDeclPrefix = false;
      afterCloseParen = true;
      afterAsyncParen = afterAsyncMethodParen?.precededByAsync ?? false;
      afterAsyncMethodParen = afterAsyncMethodParen?.isAsyncMethodParams ?? false;
      pos++;
    } else if (ch === "[") {
      bracketDepth++;
      isAsyncMethodParams = isControl = false;
      canStartRegex = true;
      afterArrow = isDeclPrefix = atStatementStart = false;
      pos++;
    } else if (ch === "]") {
      if (bracketDepth > 0) bracketDepth--;
      prunePendingStacks(false);
      afterArrow =
        isDeclPrefix =
        atStatementStart =
        canStartRegex =
        isAsyncMethodParams =
        isControl =
          false;
      pos++;
    } else if (ch === "{") {
      isAsyncMethodParams = afterArrow;
      canStartRegexAfterClose = atStatementStart || isAsyncMethodParams;
      let kind;
      isForHeader = false;
      if (blockHeaderStack.length > 0) {
        isControl = blockHeaderStack[blockHeaderStack.length - 1];
        if (
          isControl.parenDepth === parenDepth &&
          isControl.bracketDepth === bracketDepth &&
          isControl.braceDepth === braceDepth
        ) {
          blockHeaderStack.pop();
          canStartRegexAfterClose = isControl.canStartRegexAfterClose;
          kind = isControl.kind;
          isForHeader = isControl.isAsync;
        }
      }
      V = !canStartRegexAfterClose && kind === undefined && inAsyncScope;
      isControl = canStartRegexAfterClose || kind === "function" || V;
      inAsyncScope = braceStack.length > 0 ? braceStack[braceStack.length - 1].inAsyncScope : true;
      if (kind === "function") {
        inAsyncScope = isForHeader;
      } else {
        if (isAsyncMethodParams) {
          inAsyncScope = prevAfterAsyncArrow;
        } else {
          if (V) {
            inAsyncScope = ca;
          }
        }
      }
      braceStack.push({
        canStartRegexAfterClose: canStartRegexAfterClose,
        isStatementBody: isControl,
        innerParenDepth: parenDepth,
        innerBracketDepth: bracketDepth,
        inAsyncScope: inAsyncScope,
      });
      braceDepth++;
      pos++;
      isAsyncMethodParams = false;
      canStartRegex = true;
      atStatementStart = isControl || kind === "class";
      isControl = afterArrow = isDeclPrefix = false;
    } else if (ch === "}") {
      afterArrow = isDeclPrefix = isControl = false;
      if (
        templateBraceStack.length > 0 &&
        braceDepth === templateBraceStack[templateBraceStack.length - 1]
      ) {
        templateBraceStack.pop();
        prunePendingStacks(false);
        pos++;
        isAsyncMethodParams = false;
        scanTemplatePart();
        continue;
      }
      if (braceDepth > 0) {
        braceDepth--;
      }
      prunePendingStacks(false);
      canStartRegexAfterClose = braceStack.pop()?.canStartRegexAfterClose ?? true;
      pos++;
      isAsyncMethodParams = false;
      atStatementStart = canStartRegex = canStartRegexAfterClose;
    } else if (ch === ";") {
      if (parenStack.length > 0) {
        isAsyncMethodParams = parenStack[parenStack.length - 1];
        if (
          isAsyncMethodParams.isForHeader &&
          bracketDepth === isAsyncMethodParams.innerBracketDepth &&
          braceDepth === isAsyncMethodParams.innerBraceDepth
        )
          isAsyncMethodParams.sawSemicolon = true;
      }
      prunePendingStacks(true);
      pos++;
      isAsyncMethodParams = false;
      atStatementStart = canStartRegex = true;
      isControl = afterArrow = isDeclPrefix = false;
    } else if (ch === "?") {
      if (pos + 1 < length && source[pos + 1] === "?") {
        pos += pos + 2 < length && source[pos + 2] === "=" ? 3 : 2;
        isAsyncMethodParams = false;
        canStartRegex = true;
      } else if (
        pos + 1 < length &&
        source[pos + 1] === "." &&
        !(pos + 2 < length && isDigit(source[pos + 2]))
      ) {
        pos += 2;
        isAsyncMethodParams = true;
        canStartRegex = false;
      } else {
        pruneStack(asyncPrefixStack, true);
        ternaryStack.push({
          parenDepth: parenDepth,
          bracketDepth: bracketDepth,
          braceDepth: braceDepth,
        });
        pos++;
        isAsyncMethodParams = false;
        canStartRegex = true;
      }
      isControl = afterArrow = isDeclPrefix = atStatementStart = false;
    } else if (ch === ":") {
      pruneStack(blockHeaderStack, true);
      pruneStack(asyncPrefixStack, true);
      isAsyncMethodParams = (isAsyncMethodParams =
        braceStack.length > 0 ? braceStack[braceStack.length - 1] : undefined)
        ? isAsyncMethodParams.isStatementBody &&
          parenDepth === isAsyncMethodParams.innerParenDepth &&
          bracketDepth === isAsyncMethodParams.innerBracketDepth
        : parenDepth === 0 && bracketDepth === 0;
      if (
        (canStartRegexAfterClose =
          ternaryStack.length > 0 ? ternaryStack[ternaryStack.length - 1] : undefined) &&
        canStartRegexAfterClose.parenDepth === parenDepth &&
        canStartRegexAfterClose.bracketDepth === bracketDepth &&
        canStartRegexAfterClose.braceDepth === braceDepth
      ) {
        ternaryStack.pop();
        atStatementStart = false;
      } else atStatementStart = isAsyncMethodParams;
      pos++;
      isAsyncMethodParams = false;
      canStartRegex = true;
      isControl = afterArrow = isDeclPrefix = false;
    } else if (ch === "=") {
      if (pos + 1 < length && source[pos + 1] === ">") {
        pos += 2;
        isAsyncMethodParams = false;
        canStartRegex = true;
        isDeclPrefix = atStatementStart = false;
        afterArrow = true;
        afterAsyncArrow =
          (inAsyncScope && prevAfterAsyncParen) || (prevWasIdent && prevAfterAsyncIdent);
      } else {
        if (!(pos + 1 < length && source[pos + 1] === "=") && parenStack.length > 0) {
          isAsyncMethodParams = parenStack[parenStack.length - 1];
          if (
            isAsyncMethodParams.isForHeader &&
            bracketDepth === isAsyncMethodParams.innerBracketDepth &&
            braceDepth === isAsyncMethodParams.innerBraceDepth
          )
            isAsyncMethodParams.sawAssign = true;
        }
        pruneStack(blockHeaderStack, true);
        pruneStack(asyncPrefixStack, true);
        pos++;
        isAsyncMethodParams = false;
        canStartRegex = true;
        afterArrow = isDeclPrefix = atStatementStart = false;
      }
      isControl = false;
    } else if (ch === ".") {
      afterArrow = isDeclPrefix = atStatementStart = isControl = false;
      if (pos + 2 < length && source[pos + 1] === "." && source[pos + 2] === ".") {
        pos += 3;
        isAsyncMethodParams = false;
        canStartRegex = true;
      } else {
        pos++;
        isAsyncMethodParams = true;
        canStartRegex = false;
      }
    } else if ((ch === "+" || ch === "-") && pos + 1 < length && source[pos + 1] === ch) {
      pos += 2;
      isControl = afterArrow = isDeclPrefix = atStatementStart = isAsyncMethodParams = false;
    } else if (isIdentStart(ch)) {
      afterForKeyword = pos;
      for (pos++; pos < length && isIdentPart(source[pos]);) pos++;
      kind = source.slice(afterForKeyword, pos);
      if (
        kind === "import" &&
        !isAsyncMethodParams &&
        ((afterForKeyword = peekNextChar(pos)), afterForKeyword === "(" || afterForKeyword === ".")
      )
        return true;
      afterAsyncIdent = atStatementStart;
      afterVarDecl = isDeclPrefix;
      if (!(isAsyncMethodParams || (kind !== "function" && kind !== "class"))) {
        pruneStack(asyncPrefixStack, true);
        blockHeaderStack.push({
          parenDepth: parenDepth,
          bracketDepth: bracketDepth,
          braceDepth: braceDepth,
          canStartRegexAfterClose: afterAsyncIdent || afterVarDecl,
          kind: kind,
          isAsync: kind === "function" && canStartRegexAfterClose,
        });
      }
      if (!(isAsyncMethodParams || kind !== "async")) {
        afterAsyncKeyword = true;
        afterForKeyword = peekNextChar(pos);
        if (
          afterForKeyword !== "" &&
          afterForKeyword !== "(" &&
          afterForKeyword !== "=" &&
          afterForKeyword !== ":" &&
          afterForKeyword !== "," &&
          afterForKeyword !== ";" &&
          afterForKeyword !== "}" &&
          afterForKeyword !== ")" &&
          afterForKeyword !== "/"
        ) {
          asyncPrefixStack.push({
            parenDepth: parenDepth,
            bracketDepth: bracketDepth,
            braceDepth: braceDepth,
          });
        }
      }
      afterForKeyword = parenStack.length > 0 ? parenStack[parenStack.length - 1] : undefined;
      afterForKeyword =
        !isAsyncMethodParams &&
        kind === "of" &&
        !canStartRegex &&
        !V &&
        afterForKeyword !== undefined &&
        afterForKeyword.isForHeader &&
        !afterForKeyword.sawSemicolon &&
        !afterForKeyword.sawAssign &&
        bracketDepth === afterForKeyword.innerBracketDepth &&
        braceDepth === afterForKeyword.innerBraceDepth;
      isControl =
        !isAsyncMethodParams &&
        kind === "await" &&
        (braceStack.length > 0 ? braceStack[braceStack.length - 1].inAsyncScope : true);
      ca =
        (!isAsyncMethodParams && REGEX_PREFIX_KEYWORDS.has(kind)) || afterForKeyword || isControl;
      isForHeader = !isAsyncMethodParams && kind === "await" && isForHeader;
      afterForKeyword = (!isAsyncMethodParams && kind === "for") || isForHeader;
      isControl = (!isAsyncMethodParams && CONTROL_HEADER_KEYWORDS.has(kind)) || isForHeader;
      atStatementStart = !isAsyncMethodParams && BLOCK_PREFIX_KEYWORDS.has(kind);
      isDeclPrefix =
        !isAsyncMethodParams &&
        ((afterAsyncIdent && (kind === "async" || kind === "export")) ||
          (afterVarDecl && kind === "default"));
      afterVarDecl = !isAsyncMethodParams && VAR_DECL_KEYWORDS.has(kind);
      kind = true;
      afterAsyncIdent = !isAsyncMethodParams && canStartRegexAfterClose;
      afterArrow = isAsyncMethodParams = false;
      canStartRegex = ca;
    } else {
      if (ch === ",") pruneStack(asyncPrefixStack, true);
      pos++;
      isAsyncMethodParams = false;
      canStartRegex = true;
      if (!(ch === "*" && blockHeaderStack.length > 0)) isDeclPrefix = atStatementStart = false;
      isControl = afterArrow = false;
    }
  }
  return false;
}
function bootstrapIsolatedScriptWorker(allowedGlobals, value, buildPageFacade) {
  var d = String(Reflect.get(globalThis, "origin") || ""),
    f = Reflect.get(globalThis, "navigator"),
    isMacPlatform =
      f !== undefined &&
      f !== null &&
      /Mac|iPhone|iPad|iPod/i.test(String(f.platform || f.userAgent || "")),
    postWorkerMessage = Reflect.get(globalThis, "postMessage").bind(globalThis);
  f = Reflect.get(globalThis, "addEventListener").bind(globalThis);
  var enqueueMicrotask = Reflect.get(globalThis, "queueMicrotask").bind(globalThis),
    functionCtor = Reflect.get(globalThis, "Function"),
    asyncFunctionCtor = Object.getPrototypeOf(async () => {}).constructor,
    generatorFunctionCtor = Object.getPrototypeOf(function* () {}).constructor,
    asyncGeneratorFunctionCtor = Object.getPrototypeOf(async function* () {}).constructor,
    nativeEval = Reflect.get(globalThis, "eval"),
    trustedTypesPolicy = null;
  try {
    let trustedTypesApi = Reflect.get(globalThis, "trustedTypes");
    if (trustedTypesApi && typeof trustedTypesApi.createPolicy === "function") {
      trustedTypesPolicy = trustedTypesApi.createPolicy("agy-script-worker", {
        createScript: (scriptText) => scriptText,
      });
    }
  } catch {}
  var getErrorMessage = (error, fallback) =>
      error && typeof error === "object" && "message" in error && (error = error.message)
        ? String(error)
        : fallback,
    errorMessage = null;
  try {
    if (d !== "null")
      throw Error(
        `Worker environment lockdown failed: expected opaque origin "null", got ${JSON.stringify(d)}`
      );
    value(globalThis, allowedGlobals);
    value = function () {
      throw new TypeError("Dynamic code evaluation is disabled in isolated script worker");
    };
    if (functionCtor && functionCtor.prototype) {
      value.prototype = functionCtor.prototype;
    }
    var lockdownTargets = [
      functionCtor && functionCtor.prototype,
      asyncFunctionCtor && asyncFunctionCtor.prototype,
      generatorFunctionCtor && generatorFunctionCtor.prototype,
      asyncGeneratorFunctionCtor && asyncGeneratorFunctionCtor.prototype,
    ];
    for (d = 0; d < lockdownTargets.length; d++) {
      if (lockdownTargets[d])
        Object.defineProperty(lockdownTargets[d], "constructor", {
          value: value,
          writable: false,
          configurable: false,
        });
    }
    Object.defineProperty(globalThis, "Function", {
      value: value,
      writable: false,
      configurable: false,
    });
    lockdownTargets =
      "fetch WebSocket XMLHttpRequest EventSource BroadcastChannel importScripts navigator caches indexedDB Worker SharedWorker WebTransport".split(
        " "
      );
    for (let globalName of lockdownTargets)
      if (Reflect.get(globalThis, globalName) !== undefined)
        throw Error(
          `Worker environment lockdown self-test failed: egress global "${globalName}" remained reachable`
        );
    var x = new Set(allowedGlobals);
    for (let propName of Object.getOwnPropertyNames(globalThis))
      if (!x.has(propName) && Reflect.get(globalThis, propName) !== undefined)
        throw Error(
          `Worker environment lockdown self-test failed: unallowlisted global "${propName}" remained reachable`
        );
    var y = Reflect.get(globalThis, "URL");
    if (
      (typeof y === "function" || (typeof y === "object" && y !== null)) &&
      Reflect.get(y, "createObjectURL") !== undefined
    )
      throw Error(
        "Worker environment lockdown self-test failed: URL.createObjectURL remained reachable"
      );
    for (let [ctorName, ctor] of [
      ["Function", Reflect.get(globalThis, "Function")],
      [
        "AsyncFunction",
        asyncFunctionCtor?.prototype
          ? Reflect.get(asyncFunctionCtor.prototype, "constructor")
          : undefined,
      ],
      [
        "GeneratorFunction",
        generatorFunctionCtor?.prototype
          ? Reflect.get(generatorFunctionCtor.prototype, "constructor")
          : undefined,
      ],
      [
        "AsyncGeneratorFunction",
        asyncGeneratorFunctionCtor?.prototype
          ? Reflect.get(asyncGeneratorFunctionCtor.prototype, "constructor")
          : undefined,
      ],
    ]) {
      allowedGlobals = ctorName;
      x = ctor;
      y = false;
      if (typeof x === "function")
        try {
          x("return 1");
        } catch (error) {
          y = error instanceof TypeError;
        }
      if (!y)
        throw Error(
          `Worker environment lockdown self-test failed: ${allowedGlobals} constructor did not throw TypeError`
        );
    }
  } catch (error) {
    errorMessage = getErrorMessage(error, "Worker environment lockdown failed");
  }
  var isHalted = false,
    haltCode = "SCRIPT_ERROR",
    haltMessage = "",
    nextRpcId = 1,
    map = new Map(),
    createHaltError = (value, message) => {
      message = Error(message);
      message.name = "ScriptHaltError";
      Object.defineProperty(message, "code", {
        value: value,
        enumerable: false,
        configurable: true,
      });
      return message;
    },
    pendingRpcCalls = [],
    isFlushScheduled = false,
    sendScriptError = (code, message) => {
      postWorkerMessage({
        type: "script_error",
        code: code,
        message: message,
      });
    },
    sendDone = (ok, details) => {
      postWorkerMessage({
        type: "done",
        ok: ok,
        ...details,
      });
    },
    flushRpcBatch = () => {
      isFlushScheduled = false;
      if (pendingRpcCalls.length !== 0) {
        var calls = pendingRpcCalls;
        pendingRpcCalls = [];
        if (!isHalted) {
          postWorkerMessage({
            type: "rpc_batch",
            calls: calls,
          });
        }
      }
    },
    callRpc = (method, params) => {
      if (isHalted) return Promise.reject(createHaltError(haltCode, haltMessage));
      var id = nextRpcId++,
        promise = new Promise((resolve, reject) => {
          map.set(id, {
            resolve: resolve,
            reject: reject,
          });
          pendingRpcCalls.push(
            params !== undefined
              ? {
                  id: id,
                  method: method,
                  params: params,
                }
              : {
                  id: id,
                  method: method,
                }
          );
          if (!isFlushScheduled) {
            isFlushScheduled = true;
            enqueueMicrotask(flushRpcBatch);
          }
        });
      promise.catch(() => {});
      return promise;
    },
    handleRpcResult = (url) => {
      var T = url.id;
      if (typeof T === "number") {
        var pending = map.get(T);
        if (pending) {
          map.delete(T);
          if (url.ok) {
            T = url.value;
            url = url.url;
            if (typeof url === "string" && url)
              if (Array.isArray(T))
                for (let index = 0; index < T.length; index++) {
                  let entry = T[index];
                  if (
                    entry &&
                    typeof entry === "object" &&
                    !Array.isArray(entry) &&
                    entry.url === undefined
                  ) {
                    entry.url = url;
                  }
                }
              else if (T && typeof T === "object" && T.url === undefined && T.closed !== true)
                T.url = url;
            pending.resolve(T);
          } else {
            T =
              typeof url.errorCode === "string" && url.errorCode ? url.errorCode : "ACTION_FAILED";
            url = typeof url.message === "string" && url.message ? url.message : T;
            if (!(
              isHalted ||
              (T !== "SCRIPT_ERROR" &&
                T !== "NAVIGATION_NEEDS_PERMISSION" &&
                T !== "UPLOAD_NEEDS_PERMISSION" &&
                T !== "HIGH_STAKES_CONFIRMATION_REQUIRED")
            )) {
              isHalted = true;
              haltCode = T;
              haltMessage = url;
              sendScriptError(haltCode, haltMessage);
            }
            pending.reject(createHaltError(T, url));
          }
        }
      }
    },
    noopConsole = Object.freeze({
      log: () => {},
      info: () => {},
      warn: () => {},
      error: () => {},
      debug: () => {},
    }),
    shadowedGlobals =
      "window self document location navigator localStorage sessionStorage indexedDB caches cookieStore fetch XMLHttpRequest WebSocket EventSource Worker SharedWorker ServiceWorker importScripts electronAPI electronNative process require".split(
        " "
      );
  f("message", (event) => {
    if ((event = event.data) && typeof event === "object") {
      var T = event.type;
      if (T === "rpc_batch_result" && Array.isArray(event.results)) {
        var X = event.results;
        for (event = 0; event < X.length; event++) {
          if ((T = X[event]) && typeof T === "object") handleRpcResult(T);
        }
      } else if (T === "rpc_result" && typeof event.id === "number") handleRpcResult(event);
      else if (T === "run")
        if (errorMessage)
          sendDone(false, {
            errorMessage: errorMessage,
          });
        else {
          T = {
            callRpc: callRpc,
            initialPageId:
              typeof event.initialPageId === "string" && event.initialPageId
                ? event.initialPageId
                : "__active__",
            initialUrl: typeof event.initialUrl === "string" ? event.initialUrl : "about:blank",
            isMacPlatform: isMacPlatform,
            onHalt: (code, message) => {
              if (!(isHalted || code === "ACTION_FAILED")) {
                isHalted = true;
                haltCode = code || "SCRIPT_ERROR";
                haltMessage = message || haltCode;
                sendScriptError(haltCode, haltMessage);
              }
            },
          };
          if (event.initialViewportSize !== undefined) {
            T.initialViewportSize = event.initialViewportSize;
          }
          if (Array.isArray(event.initialPages)) {
            T.initialPages = event.initialPages;
          }
          var pageFacade = buildPageFacade(T),
            scriptParamNames = ["page", "console", ...shadowedGlobals],
            userSource = String(event.source || "");
          event = `'use strict';\n${userSource}\n`;
          var paramList = scriptParamNames.join(", ");
          T = (scriptBody) => {
            var syntaxCheckCode = `if (false) { (class { async __agy_m(${paramList}) {\n${scriptBody}\n} }); }`,
              asyncWrapperCode = `async (${paramList}) => {\n${scriptBody}\n}`;
            scriptBody = trustedTypesPolicy
              ? (nativeEval(trustedTypesPolicy.createScript(syntaxCheckCode)),
                nativeEval(trustedTypesPolicy.createScript(asyncWrapperCode)))
              : asyncFunctionCtor(...scriptParamNames, scriptBody);
            if (typeof scriptBody !== "function") throw new SyntaxError("Invalid script body");
            return scriptBody;
          };
          var skipTrivia = (text, startIndex) => {
              var pos = startIndex;
              for (startIndex = text.length; pos < startIndex;) {
                var charCode = text.charCodeAt(pos);
                if (
                  charCode === 32 ||
                  charCode === 9 ||
                  charCode === 10 ||
                  charCode === 13 ||
                  charCode === 11 ||
                  charCode === 12 ||
                  charCode === 160 ||
                  charCode === 65279
                )
                  pos++;
                else {
                  if (charCode === 47 && pos + 1 < startIndex) {
                    charCode = text.charCodeAt(pos + 1);
                    if (charCode === 47) {
                      for (
                        pos += 2;
                        pos < startIndex &&
                        text.charCodeAt(pos) !== 10 &&
                        text.charCodeAt(pos) !== 13;
                      )
                        pos++;
                      continue;
                    }
                    if (charCode === 42) {
                      pos = text.indexOf("*/", pos + 2);
                      if (pos === -1) return startIndex;
                      pos += 2;
                      continue;
                    }
                  }
                  break;
                }
              }
              return pos;
            },
            skipStringLiteral = (text, pos) => {
              var quoteCode = text.charCodeAt(pos),
                length = text.length;
              for (pos += 1; pos < length;) {
                let charCode = text.charCodeAt(pos);
                if (charCode === 92) pos += 2;
                else {
                  if (charCode === quoteCode) return pos + 1;
                  pos++;
                }
              }
              return length;
            },
            trimSourceTrivia = (text, stripSemicolons) => {
              for (var startPos = -1, endPos = 0, pos = 0, length = text.length; pos < length;) {
                pos = skipTrivia(text, pos);
                if (pos >= length) break;
                let charCode = text.charCodeAt(pos);
                if (startPos === -1) {
                  startPos = pos;
                }
                if (charCode === 39 || charCode === 34 || charCode === 96) {
                  endPos = pos = skipStringLiteral(text, pos);
                } else {
                  pos++;
                  if (!(stripSemicolons && charCode === 59)) {
                    endPos = pos;
                  }
                }
              }
              return startPos >= 0 && endPos > startPos ? text.slice(startPos, endPos) : "";
            },
            findMatchingDelimiter = (text, pos, openCode, closeCode) => {
              for (var length = text.length, depth = 0; pos < length;) {
                pos = skipTrivia(text, pos);
                if (pos >= length) break;
                let charCode = text.charCodeAt(pos);
                if (charCode === 39 || charCode === 34 || charCode === 96)
                  pos = skipStringLiteral(text, pos);
                else {
                  if (charCode === openCode) depth++;
                  else if (charCode === closeCode && (depth--, depth === 0)) return pos;
                  pos++;
                }
              }
              return -1;
            },
            isFunctionExpression = (text) => {
              for (
                text = trimSourceTrivia(text, false);
                text.length >= 2 &&
                text.charCodeAt(0) === 40 &&
                findMatchingDelimiter(text, 0, 40, 41) === text.length - 1;
              )
                text = trimSourceTrivia(text.slice(1, -1), false);
              if (!text) return false;
              var pos = 0;
              if (/^async\b/.test(text)) {
                pos = skipTrivia(text, 5);
              }
              if (/^function\b/.test(text.slice(pos))) {
                pos = skipTrivia(text, pos + 8);
                if (pos < text.length && text.charCodeAt(pos) === 42) {
                  pos = skipTrivia(text, pos + 1);
                }
                var identMatch = /^[A-Za-z_$][\w$]*/.exec(text.slice(pos));
                if (identMatch) {
                  pos = skipTrivia(text, pos + identMatch[0].length);
                }
                if (pos >= text.length || text.charCodeAt(pos) !== 40) return false;
                pos = findMatchingDelimiter(text, pos, 40, 41);
                if (pos === -1) return false;
                pos = skipTrivia(text, pos + 1);
                return pos >= text.length || text.charCodeAt(pos) !== 123
                  ? false
                  : findMatchingDelimiter(text, pos, 123, 125) === text.length - 1;
              }
              if (text.charCodeAt(pos) === 40) {
                pos = findMatchingDelimiter(text, pos, 40, 41);
                if (pos === -1) return false;
                pos = skipTrivia(text, pos + 1);
              } else {
                identMatch = /^[A-Za-z_$][\w$]*/.exec(text.slice(pos));
                if (!identMatch) return false;
                pos = skipTrivia(text, pos + identMatch[0].length);
              }
              if (
                pos + 1 >= text.length ||
                text.charCodeAt(pos) !== 61 ||
                text.charCodeAt(pos + 1) !== 62
              )
                return false;
              pos = skipTrivia(text, pos + 2);
              return pos >= text.length
                ? false
                : text.charCodeAt(pos) === 123
                  ? findMatchingDelimiter(text, pos, 123, 125) === text.length - 1
                  : true;
            };
          userSource = trimSourceTrivia(userSource, true);
          var sourcePrefix = userSource.slice(0, 96),
            fnExprStartRegex =
              /^\(*[ \t\r\n]*(?:async\b|function\b|(?:[A-Za-z_$][\w$]*|\([ \t\r\n]*(?:[A-Za-z_$][\w$]*(?:[ \t\r\n]*,[ \t\r\n]*[A-Za-z_$][\w$]*)*)?[ \t\r\n]*\))[ \t\r\n]*=>)/,
            isSingleFnExpr = false;
          if (userSource && fnExprStartRegex.test(sourcePrefix))
            try {
              X = T(`'use strict';\nreturn (\n${userSource}\n);\n`);
              isSingleFnExpr = isFunctionExpression(userSource);
            } catch {
              X = undefined;
              isSingleFnExpr = false;
            }
          if (!X)
            try {
              X = T(event);
            } catch (error) {
              sendDone(false, {
                errorMessage: getErrorMessage(error, String(error)),
              });
              return;
            }
          var compiledFn = X,
            shouldInvokeResult = isSingleFnExpr,
            scriptArgs = [pageFacade, noopConsole];
          for (X = 0; X < shadowedGlobals.length; X++) scriptArgs.push(undefined);
          Promise.resolve()
            .then(() => compiledFn(...scriptArgs))
            .then((result) =>
              shouldInvokeResult && typeof result === "function"
                ? result(pageFacade, noopConsole)
                : result
            )
            .then((result) => {
              if (isHalted) sendDone(false);
              else if (result !== undefined)
                try {
                  let serializedJson = JSON.stringify(result);
                  if (serializedJson === undefined) {
                    sendDone(false, {
                      errorMessage: "script return value is not JSON-serializable",
                    });
                  } else {
                    sendDone(true, {
                      hasValue: true,
                      value: JSON.parse(serializedJson),
                    });
                  }
                } catch (error) {
                  result = getErrorMessage(error, String(error));
                  sendDone(false, {
                    errorMessage: `script return value is not JSON-serializable: ${result}`,
                  });
                }
              else
                sendDone(true, {
                  hasValue: false,
                });
            })
            .catch((error) => {
              if (isHalted) sendDone(false);
              else {
                var ka = error && typeof error === "object" ? error : undefined,
                  code = ka?.code;
                if (
                  ka?.name === "ScriptHaltError" ||
                  (typeof code === "string" && code.length > 0)
                ) {
                  ka = typeof code === "string" && code ? code : "ACTION_FAILED";
                  error = getErrorMessage(error, ka);
                  isHalted = true;
                  haltCode = ka;
                  haltMessage = error;
                  sendScriptError(ka, error);
                  sendDone(false);
                } else {
                  error = getErrorMessage(error, String(error));
                  sendDone(false, {
                    errorMessage: error || "SCRIPT_ERROR",
                  });
                }
              }
            });
        }
    }
  });
}
function loadPageFacadeBuilder() {
  var cachedBuilder = globalThis.__agyBuildPageFacade;
  if (typeof cachedBuilder === "function") return Promise.resolve(cachedBuilder);
  pageFacadeLoadPromise ||= new Promise((resolve, reject) => {
    if (typeof document !== "undefined" && document.head) {
      var expectedBundleVersion = getExpectedBundleVersion("page_facade_bundle.js"),
        element = document.createElement("script");
      setScriptSrc(
        element,
        buildPageBundleResourceUrl("page_facade_bundle.js", expectedBundleVersion)
      );
      element.async = true;
      element.onload = () => {
        var loadedBuilder = globalThis.__agyBuildPageFacade;
        if (typeof loadedBuilder === "function") {
          resolve(loadedBuilder);
        } else {
          pageFacadeLoadPromise = null;
          reject(Error("page_facade_bundle.js did not register buildPageFacade"));
        }
      };
      element.onerror = () => {
        pageFacadeLoadPromise = null;
        reject(Error("Failed to load /page_facade_bundle.js"));
      };
      document.head.appendChild(element);
    } else {
      pageFacadeLoadPromise = null;
      reject(Error("Worker sandbox host document is unavailable to load page_facade_bundle.js"));
    }
  });
  return pageFacadeLoadPromise;
}
function compileWorkerBootstrapSource(result) {
  var bootstrapSource = bootstrapIsolatedScriptWorker.toString(),
    lockdownSource = lockdownWorkerEnvironment.toString(),
    facadeSource = result.toString();
  result = `(${bootstrapSource})(${JSON.stringify(ALLOWED_WORKER_GLOBALS)},(${lockdownSource}),(${facadeSource}));`;
  var set = new Set();
  for (let fnSource of [bootstrapSource, lockdownSource, facadeSource]) {
    if ((bootstrapSource = FUNCTION_COVERAGE_ARRAY_REGEX.exec(fnSource)))
      set.add(bootstrapSource[1]);
  }
  return set.size === 0
    ? result
    : `(function(){${Array.from(set, (covVarName) => `var ${covVarName}=[];`).join("")}${result}})();`;
}
function asPlainObject(value) {
  return typeof value !== "object" || value === null || Array.isArray(value) ? null : value;
}
function validateWorkerRpcCall(method, params) {
  if (typeof method !== "string" || !method)
    return {
      ok: false,
      errorMessage: "Malformed Worker RPC call: method must be a non-empty string",
    };
  if (params === undefined)
    return {
      ok: true,
      payload: {
        method: method,
      },
    };
  params = asPlainObject(params);
  return params === null
    ? {
        ok: false,
        errorMessage: `Malformed Worker RPC params for ${method}: expected plain object`,
      }
    : {
        ok: true,
        payload: {
          method: method,
          params: params,
        },
      };
}
function buildWorkerSandboxSrcdoc(workerBootstrapSource) {
  var metaHtml = htmlFragment`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; worker-src blob:; connect-src 'none'">`,
    sandboxScript = safeScriptWithArgs`
function(workerBootstrapSource) {
  'use strict';
  var hostTtPolicy = null;
  try {
    if (window.trustedTypes && typeof window.trustedTypes.createPolicy === 'function') {
      hostTtPolicy = window.trustedTypes.createPolicy('agy-script-worker-sandbox', {
        createScriptURL: function(u) { return u; }
      });
    }
  } catch (e) {}
  var cachedBlobUrl = null;
  var workers = new Map();

  window.addEventListener('message', function(ev) {
    if (ev.source !== parent) {
      return;
    }
    var msg = ev.data;
    if (!msg || typeof msg !== 'object') {
      return;
    }
    if (msg['type'] === 'terminate' && typeof msg['workerId'] === 'number') {
      var existing = workers.get(msg['workerId']);
      if (existing) {
        workers.delete(msg['workerId']);
        try { existing.worker.terminate(); } catch (e) {}
        try { existing.port.close(); } catch (e) {}
        parent.postMessage(
          {'type': 'agy_worker_sandbox_terminated', 'workerId': msg['workerId']},
          '*'
        );
      }
      return;
    }
    if (msg['type'] === 'spawn' && typeof msg['workerId'] === 'number' && ev.ports && ev.ports[0]) {
      var port = ev.ports[0];
      var workerId = msg['workerId'];
      try {
        if (!cachedBlobUrl) {
          var blob = new Blob([workerBootstrapSource], {type: 'text/javascript'});
          var rawUrl = URL.createObjectURL(blob);
          cachedBlobUrl = hostTtPolicy ? hostTtPolicy.createScriptURL(rawUrl) : rawUrl;
        }
        var worker = new Worker(cachedBlobUrl);
        workers.set(workerId, {worker: worker, port: port});
        worker.addEventListener('message', function(wEv) {
          port.postMessage(wEv.data);
        });
        worker.addEventListener('error', function(eEv) {
          port.postMessage({
            'type': 'worker_error',
            'message': (eEv && eEv.message) ? String(eEv.message) : 'Worker execution error'
          });
        });
        port.addEventListener('message', function(pEv) {
          worker.postMessage(pEv.data);
        });
        port.start();
        port.postMessage({'type': 'spawn_ready'});
      } catch (err) {
        var errMsg = (err && err.message) ? String(err.message) : String(err);
        port.postMessage({'type': 'worker_error', 'message': errMsg});
      }
    }
  });

  parent.postMessage({'type': 'agy_worker_sandbox_ready'}, '*');
}
`,
    doctype = doctypeHtml(),
    element = document.createElement("span");
  metaHtml = serializeFragmentToHtml(metaHtml, element);
  return concatHtmls([doctype, metaHtml, scriptToHtml(sandboxScript(workerBootstrapSource))]);
}
function spawnSandboxedWorkerHandle(sandboxWindow, workerId) {
  var messageChannel = new MessageChannel();
  try {
    sandboxWindow.postMessage(
      {
        type: "spawn",
        workerId: workerId,
      },
      "*",
      [messageChannel.port2]
    );
  } catch (error) {
    messageChannel.port1.close();
    messageChannel.port2.close();
    throw error;
  }
  return {
    port: messageChannel.port1,
    terminate: () => {
      sandboxWindow.postMessage(
        {
          type: "terminate",
          workerId: workerId,
        },
        "*"
      );
    },
  };
}
function ensureWorkerSandboxWindow() {
  if (
    workerSandboxIframe &&
    workerSandboxIframe.isConnected &&
    workerSandboxIframe.contentWindow &&
    workerSandboxWindowPromise
  )
    return workerSandboxWindowPromise;
  if (typeof document === "undefined")
    return Promise.reject(Error("Worker sandbox host document is unavailable"));
  var body = document.body || document.documentElement;
  if (!body) return Promise.reject(Error("Worker sandbox host root element is unavailable"));
  if (workerSandboxIframe)
    try {
      workerSandboxIframe.remove();
    } catch {}
  return (workerSandboxWindowPromise = loadPageFacadeBuilder()
    .then(
      (result) =>
        new Promise((resolve, reject) => {
          var firstElementChild =
            htmlFragment`<iframe sandbox="allow-scripts" data-agy-ignore="true" aria-hidden="true" style="display:none;width:0;height:0;border:0"></iframe>`
              .firstElementChild;
          workerSandboxIframe = firstElementChild;
          var srcdocHtml = compileWorkerBootstrapSource(result);
          srcdocHtml = buildWorkerSandboxSrcdoc(srcdocHtml);
          var onMessage = (event) => {
            if (
              event.source === firstElementChild.contentWindow &&
              asPlainObject(event.data)?.type === "agy_worker_sandbox_ready" &&
              firstElementChild.contentWindow
            ) {
              window.removeEventListener("message", onMessage);
              resolve(firstElementChild.contentWindow);
            }
          };
          window.addEventListener("message", onMessage);
          body.appendChild(firstElementChild);
          try {
            setIframeSrcdoc(firstElementChild, srcdocHtml);
          } catch (error) {
            window.removeEventListener("message", onMessage);
            workerSandboxWindowPromise = workerSandboxIframe = null;
            reject(error instanceof Error ? error : Error(String(error)));
          }
        })
    )
    .catch((error) => {
      workerSandboxWindowPromise = workerSandboxIframe = null;
      throw error;
    }));
}
function cloneViewportSize(viewportSize) {
  return viewportSize == null
    ? viewportSize
    : {
        width: viewportSize.width,
        height: viewportSize.height,
      };
}
function serializeWorkerRpcResult(rpcResult) {
  var serialized = {
    id: rpcResult.id,
    ok: rpcResult.ok,
  };
  if (rpcResult.value !== undefined) {
    serialized.value = rpcResult.value;
  }
  if (rpcResult.errorCode !== undefined) {
    serialized.errorCode = rpcResult.errorCode;
  }
  if (rpcResult.message !== undefined) {
    serialized.message = rpcResult.message;
  }
  if (rpcResult.url !== undefined) {
    serialized.url = rpcResult.url;
  }
  return serialized;
}
async function acquireSandboxedWorker(workerId) {
  let sandboxWindow = await ensureWorkerSandboxWindow();
  return spawnSandboxedWorkerHandle(sandboxWindow, workerId);
}
function terminateWorkerHandle(workerHandle) {
  try {
    workerHandle.terminate();
  } catch {}
  try {
    workerHandle.port.close();
  } catch {}
}
export async function runIsolatedScriptInWorker(source, initialUrl, timeoutMs, callbacks, options) {
  let signal = options?.signal;
  if (signal?.aborted)
    throw signal.reason instanceof Error
      ? signal.reason
      : Error(String(signal.reason ?? "Aborted"));
  if (hasDynamicImportSyntax(source))
    return {
      hasValue: false,
      errorCode: "SCRIPT_ERROR",
      errorMessage: "dynamic import() is disabled in isolated script worker",
    };
  let settled = false,
    hasStarted = false,
    timeoutId,
    workerId = nextSandboxWorkerId++,
    sandboxHostFactory = options?.sandboxHostFactory,
    workerHandle,
    onAbort;
  try {
    return await new Promise((resolve, reject) => {
      var finish = (outcome) => {
          if (!settled) {
            settled = true;
            resolve(outcome);
          }
        },
        fail = (err) => {
          if (!settled) {
            settled = true;
            reject(err instanceof Error ? err : Error(String(err)));
          }
        };
      timeoutId = setTimeout(
        () => {
          fail(Error(`SCRIPT_BUDGET_TIMEOUT:${timeoutMs}`));
        },
        Math.max(1, timeoutMs)
      );
      onAbort = () => {
        fail(signal?.reason ?? Error("USER_TAKEOVER"));
      };
      if (signal) {
        if (signal.aborted) {
          onAbort();
          return;
        }
        signal.addEventListener("abort", onAbort, {
          once: true,
        });
      }
      var sendRunMessage = (port) => {
          if (!hasStarted && !settled) {
            hasStarted = true;
            var initialViewportSize = cloneViewportSize(options?.initialViewportSize),
              initialPages = options?.initialPages?.map((initialPage) => {
                var serializedPage = {
                  pageId: initialPage.pageId,
                  url: initialPage.url,
                };
                if (initialPage.openerPageId !== undefined) {
                  serializedPage.openerPageId = initialPage.openerPageId;
                }
                if (initialPage.viewportSize !== undefined) {
                  serializedPage.viewportSize = cloneViewportSize(initialPage.viewportSize);
                }
                return serializedPage;
              }),
              runMessage = {
                type: "run",
                source: source,
                initialUrl: initialUrl,
              };
            if (options?.initialPageId !== undefined) {
              runMessage.initialPageId = options.initialPageId;
            }
            if (initialViewportSize !== undefined) {
              runMessage.initialViewportSize = initialViewportSize;
            }
            if (initialPages !== undefined) {
              runMessage.initialPages = initialPages;
            }
            port.postMessage(runMessage);
          }
        },
        handleRpcError = (err) => {
          if (!settled) {
            if (callbacks.isFatalError(err)) {
              fail(err);
            } else {
              finish({
                hasValue: false,
                errorMessage: err instanceof Error ? err.message : String(err),
              });
            }
          }
        },
        onPortMessage = (id) => {
          var port = workerHandle?.port;
          id = asPlainObject(id.data);
          var msgType = id?.type;
          if (port && id && typeof msgType === "string" && !settled)
            if (msgType === "spawn_ready") sendRunMessage(port);
            else if (msgType === "worker_error") {
              var errorCode = id.message;
              finish({
                hasValue: false,
                errorCode: "SCRIPT_ERROR",
                errorMessage:
                  typeof errorCode === "string" && errorCode ? errorCode : "Worker execution error",
              });
            } else if (msgType === "script_error") {
              errorCode = typeof id.code === "string" && id.code ? id.code : "SCRIPT_ERROR";
              id = typeof id.message === "string" && id.message ? id.message : errorCode;
              callbacks.onScriptError(id, errorCode);
              finish({
                hasValue: false,
                errorCode: errorCode,
                errorMessage: id,
              });
            } else if (msgType === "rpc_batch" && Array.isArray(id.calls)) {
              let validCalls = [],
                batchResults = [],
                validIndices = [];
              for (errorCode of id.calls) {
                msgType = asPlainObject(errorCode);
                id = msgType?.id;
                if (typeof id !== "number" || !Number.isFinite(id)) {
                  callbacks.onScriptError(
                    "Malformed Worker RPC batch entry: id must be a finite number",
                    "SCRIPT_ERROR"
                  );
                  finish({
                    hasValue: false,
                    errorCode: "SCRIPT_ERROR",
                    errorMessage: "Malformed Worker RPC batch entry: id must be a finite number",
                  });
                  return;
                }
                msgType = validateWorkerRpcCall(msgType?.method, msgType?.params);
                if (msgType.ok) {
                  validIndices.push(batchResults.length);
                  batchResults.push(null);
                  validCalls.push(
                    msgType.payload.params
                      ? {
                          id: id,
                          method: msgType.payload.method,
                          params: msgType.payload.params,
                        }
                      : {
                          id: id,
                          method: msgType.payload.method,
                        }
                  );
                } else {
                  batchResults.push({
                    id: id,
                    ok: false,
                    errorCode: "SCRIPT_ERROR",
                    message: msgType.errorMessage,
                  });
                }
              }
              (validCalls.length === 0
                ? Promise.resolve([])
                : typeof callbacks.onRpcBatch === "function"
                  ? callbacks.onRpcBatch(validCalls)
                  : Promise.all(
                      validCalls.map(async (item) => {
                        return {
                          id: item.id,
                          ok: true,
                          value: await callbacks.onRpc({
                            method: item.method,
                            params: item.params,
                          }),
                          url: callbacks.getCurrentUrl(),
                        };
                      })
                    )
              )
                .then((result) => {
                  if (!settled) {
                    for (let index = 0; index < validIndices.length; index++) {
                      let rpcCall = validCalls[index],
                        matchedResult =
                          result[index]?.id === rpcCall.id
                            ? result[index]
                            : result.find((item) => item.id === rpcCall.id);
                      batchResults[validIndices[index]] = matchedResult ?? {
                        id: rpcCall.id,
                        ok: false,
                        errorCode: "SCRIPT_ERROR",
                        message: `Missing Worker RPC batch result for ${rpcCall.method} (id=${rpcCall.id})`,
                      };
                    }
                    result = batchResults.filter((item) => item !== null);
                    port.postMessage({
                      type: "rpc_batch_result",
                      results: result.map(serializeWorkerRpcResult),
                      url: callbacks.getCurrentUrl(),
                    });
                  }
                })
                .catch(handleRpcError);
            } else {
              var id2 = id.id;
              if (msgType === "rpc" && typeof id2 === "number" && Number.isFinite(id2)) {
                errorCode = asPlainObject(id.payload);
                errorCode = validateWorkerRpcCall(errorCode?.method, errorCode?.params);
                if (errorCode.ok) {
                  callbacks
                    .onRpc(errorCode.payload)
                    .then((value) => {
                      if (!settled) {
                        port.postMessage({
                          type: "rpc_result",
                          id: id2,
                          ok: true,
                          value: value,
                          url: callbacks.getCurrentUrl(),
                        });
                      }
                    })
                    .catch(handleRpcError);
                } else {
                  port.postMessage({
                    type: "rpc_result",
                    id: id2,
                    ok: false,
                    errorCode: "SCRIPT_ERROR",
                    message: errorCode.errorMessage,
                    url: callbacks.getCurrentUrl(),
                  });
                }
              } else {
                if (msgType === "done") {
                  errorCode = id.errorMessage;
                  finish({
                    hasValue: !!id.hasValue,
                    value: id.value,
                    errorMessage: typeof errorCode === "string" ? errorCode : undefined,
                  });
                }
              }
            }
        };
      (sandboxHostFactory ? sandboxHostFactory(workerId, signal) : acquireSandboxedWorker(workerId))
        .then((result) => {
          if (settled) {
            terminateWorkerHandle(result);
          } else {
            workerHandle = result;
            result.port.addEventListener("message", onPortMessage);
            result.port.start();
            if (sandboxHostFactory) {
              sendRunMessage(result.port);
            }
          }
        })
        .catch((error) => {
          finish({
            hasValue: false,
            errorMessage: `Worker sandbox initialization failed: ${error instanceof Error ? error.message : String(error)}`,
          });
        });
    });
  } finally {
    undefined;
    settled = true;
    if (onAbort && signal) {
      signal.removeEventListener("abort", onAbort);
    }
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId);
    }
    if (workerHandle) {
      terminateWorkerHandle(workerHandle);
    }
  }
}
function loadPageAgentScriptBuilder() {
  var expectedBundleVersion = getExpectedBundleVersion("page_agent_bundle.js"),
    globalScope = globalThis,
    existingBuilder = globalScope.__agyBuildPageAgentScript;
  if (typeof existingBuilder === "function") {
    if (
      (existingBuilder?.version ?? globalScope.__agyPageAgentBundleVersion) ===
      expectedBundleVersion
    )
      return Promise.resolve(existingBuilder);
    delete globalScope.__agyBuildPageAgentScript;
    delete globalScope.__agyPageAgentBundleVersion;
    pageAgentBundlePromise = null;
  }
  pageAgentBundlePromise ||= new Promise((resolve, reject) => {
    if (typeof document !== "undefined" && document.head) {
      var element = document.createElement("script");
      setScriptSrc(
        element,
        buildPageBundleResourceUrl("page_agent_bundle.js", expectedBundleVersion)
      );
      element.async = true;
      element.onload = () => {
        var loadedBuilder = globalScope.__agyBuildPageAgentScript;
        if (typeof loadedBuilder !== "function") {
          pageAgentBundlePromise = null;
          reject(Error("page_agent_bundle.js did not register buildPageAgentScript"));
        } else {
          var version = loadedBuilder?.version ?? globalScope.__agyPageAgentBundleVersion;
          if (version !== expectedBundleVersion) {
            delete globalScope.__agyBuildPageAgentScript;
            delete globalScope.__agyPageAgentBundleVersion;
            pageAgentBundlePromise = null;
            reject(
              Error(
                `page_agent_bundle.js version mismatch: expected ${expectedBundleVersion}, got ${String(version)}`
              )
            );
          } else {
            resolve(loadedBuilder);
          }
        }
      };
      element.onerror = () => {
        pageAgentBundlePromise = null;
        reject(Error("Failed to load /page_agent_bundle.js"));
      };
      document.head.appendChild(element);
    } else {
      pageAgentBundlePromise = null;
      reject(Error("Host document is unavailable to load page_agent_bundle.js"));
    }
  });
  return pageAgentBundlePromise;
}
async function invokePageAgentScript(evaluateScript, hooks, expression) {
  let expectedBundleVersion = getExpectedBundleVersion("page_agent_bundle.js"),
    wrappedScript = `(function(){ var __ag = globalThis.__agyPageAgent; var __readHref = function(){ return __ag && typeof __ag.getLocationHref === "function" ? __ag.getLocationHref() : ""; }; var __res = (${expression}); if (__res && typeof __res.then === "function") { return __res.then(function(__val){ return {__agyPageAgentEnvelope: true, value: __val, locationHref: __readHref()}; }); } return {__agyPageAgentEnvelope: true, value: __res, locationHref: __readHref()}; })()`,
    unwrapEnvelope = (rawResult) =>
      rawResult &&
      typeof rawResult === "object" &&
      rawResult.__agyPageAgentEnvelope === true &&
      "value" in rawResult
        ? (hooks.recordLocationHref?.(rawResult.locationHref), rawResult.value)
        : rawResult;
  expression = async () => {
    let installScript = `${(await loadPageAgentScriptBuilder())(expectedBundleVersion)}; ${hooks.installPrelude?.() ?? ""}${wrappedScript};`,
      installResult = await evaluateScript(installScript);
    hooks.onInstalled?.();
    return unwrapEnvelope(installResult);
  };
  if (hooks.installStale?.()) return expression();
  let probeResult = await evaluateScript(
    `(function(){ var ag = globalThis.__agyPageAgent; if (!ag || ag.version !== ${JSON.stringify(expectedBundleVersion)}) { return {__agyNeedsInstall: true}; } return ${wrappedScript}; })()`
  );
  return probeResult && typeof probeResult === "object" && probeResult.__agyNeedsInstall === true
    ? expression()
    : unwrapEnvelope(probeResult);
}
function buildGetLocationHrefScript() {
  return "globalThis.__agyPageAgent.getLocationHref()";
}
async function awaitDomSettleSafely(settlePromise) {
  try {
    return await settlePromise;
  } catch {
    undefined;
    return {
      settled: false,
      elapsedMs: 0,
    };
  }
}
function invokePageAgentMethod(evaluateScript, methodName, args = []) {
  if (!/^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(methodName))
    return Promise.reject(Error(`Invalid PageAgent method: ${JSON.stringify(methodName)}`));
  args = (args ?? []).map((item) => JSON.stringify(item ?? null)).join(", ");
  return evaluateScript(`globalThis.__agyPageAgent.${methodName}(${args})`);
}
function buildPageAgentCall(method, ...args) {
  args = args.map((item) => JSON.stringify(item ?? null)).join(", ");
  return `globalThis.__agyPageAgent.${method}(${args})`;
}
export function parseAriaRef(rawRef) {
  rawRef = (rawRef || "").trim().replace(/^(?:aria-)?ref=/, "");
  return (rawRef = FRAME_ARIA_REF_REGEX.exec(rawRef))
    ? {
        alias: rawRef[1],
        localUid: rawRef[2],
      }
    : null;
}
function hasEnterFrameStep(steps) {
  if (!Array.isArray(steps)) return false;
  for (let step of steps)
    if (
      step &&
      typeof step === "object" &&
      (step.kind === "enterFrame" ||
        (step.kind === "filter" &&
          (hasEnterFrameStep(step.has) || hasEnterFrameStep(step.hasNot))) ||
        ((step.kind === "and" || step.kind === "or") && hasEnterFrameStep(step.steps)))
    )
      return true;
  return false;
}
function extractFrameRefFromSpec(spec) {
  if (!spec || typeof spec !== "object") return null;
  if (Array.isArray(spec.steps) && spec.steps.length > 0) {
    var firstStep = spec.steps[0];
    if (firstStep?.kind === "selector" && typeof firstStep.value === "string") {
      var refMatch = /^(?:aria-)?ref=(\S+)$/.exec(firstStep.value.trim());
      if ((refMatch = refMatch ? parseAriaRef(refMatch[1]) : null))
        return {
          alias: refMatch.alias,
          rewrittenSpec: {
            ...spec,
            steps: [
              {
                ...firstStep,
                value: `ref=${refMatch.localUid}`,
              },
              ...spec.steps.slice(1),
            ],
          },
        };
    }
    return null;
  }
  return spec.kind === "selector" &&
    typeof spec.value === "string" &&
    (firstStep = (firstStep = /^(?:aria-)?ref=(\S+)$/.exec(spec.value.trim()))
      ? parseAriaRef(firstStep[1])
      : null)
    ? {
        alias: firstStep.alias,
        rewrittenSpec: {
          ...spec,
          value: `ref=${firstStep.localUid}`,
        },
      }
    : null;
}
function getRegistrableSiteOrigin(url, isolatedSiteSuffixes = []) {
  try {
    var parsedUrl = new URL((url || "").trim());
  } catch {
    return "";
  }
  url = parsedUrl.protocol.toLowerCase();
  if (url !== "http:" && url !== "https:") return "";
  var hostname = parsedUrl.hostname.toLowerCase().replace(/\.+$/, "");
  if (!hostname) return "";
  if (
    hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    hostname === "[::1]" ||
    /^127\.\d+\.\d+\.\d+$/.test(hostname)
  )
    return `${url}//localhost`;
  var isIpAddress = hostname.startsWith("[") || /^\d+(?:\.\d+){3}$/.test(hostname);
  parsedUrl = hostname.split(".");
  if (
    isIpAddress ||
    parsedUrl.length <= 2 ||
    [...ISOLATED_HOSTING_SUFFIXES, ...isolatedSiteSuffixes].some(
      (item) => hostname === item || hostname.endsWith(`.${item}`)
    )
  )
    return `${url}//${hostname}`;
  isolatedSiteSuffixes = parsedUrl.slice(-2).join(".");
  isolatedSiteSuffixes =
    MULTI_LABEL_PUBLIC_SUFFIXES.has(isolatedSiteSuffixes) ||
    (parsedUrl[parsedUrl.length - 1].length === 2 &&
      CCTLD_SECOND_LEVEL_LABELS.has(parsedUrl[parsedUrl.length - 2]))
      ? parsedUrl.slice(-3).join(".")
      : isolatedSiteSuffixes;
  return `${url}//${isolatedSiteSuffixes}`;
}
export function isCrossSiteUrl(urlA, urlB, isolatedSiteSuffixes = []) {
  urlA = getRegistrableSiteOrigin(urlA, isolatedSiteSuffixes);
  return !urlA || urlA !== getRegistrableSiteOrigin(urlB, isolatedSiteSuffixes);
}
function interpolateYamlFrameSlots(text, nestedFrameSlots) {
  var currentText = text;
  for (text = 0; text < 6 && currentText && currentText.includes("__agy_frame_slot__:"); text++) {
    let lines = [],
      replaced = false;
    for (let line of currentText.split("\n")) {
      var match = YAML_FRAME_SLOT_REGEX.exec(line);
      if (!match) {
        lines.push(line);
        continue;
      }
      replaced = true;
      currentText = match[1];
      if ((match = (nestedFrameSlots.get(match[2]) ?? "").trimEnd()))
        for (let slotLine of match.split("\n"))
          lines.push(slotLine ? `${currentText}${slotLine}` : "");
      else if (lines.length > 0) {
        currentText = currentText.length >= 2 ? currentText.slice(2) : "";
        match = lines[lines.length - 1];
        if (match.startsWith(`${currentText}- `) && match.endsWith(":"))
          lines[lines.length - 1] = match.slice(0, -1);
      }
    }
    currentText = lines.join("\n");
    if (!replaced) break;
  }
  return currentText;
}
function interpolateLegacyFrameSlots(text, nestedFrameSlots) {
  var currentText = text;
  for (
    text = 0;
    text < 6 && currentText && currentText.includes("__agy_legacy_frame_slot__:");
    text++
  ) {
    let lines = [],
      replaced = false;
    for (let line of currentText.split("\n")) {
      var match = LEGACY_FRAME_SLOT_REGEX.exec(line);
      if (!match) {
        lines.push(line);
        continue;
      }
      replaced = true;
      currentText = match[1];
      if ((match = (nestedFrameSlots.get(match[2]) ?? "").trimEnd()))
        for (let slotLine of match.split("\n"))
          lines.push(slotLine ? `${currentText}${slotLine}` : "");
    }
    currentText = lines.join("\n");
    if (!replaced) break;
  }
  return currentText;
}
function splitTrailingNthSteps(baseSteps) {
  for (
    var splitIndex = baseSteps.length;
    splitIndex > 0 && baseSteps[splitIndex - 1].kind === "nth";
  )
    splitIndex--;
  return splitIndex === baseSteps.length
    ? {
        baseSteps: baseSteps,
        trailingNthSteps: [],
      }
    : {
        baseSteps: baseSteps.slice(0, splitIndex),
        trailingNthSteps: baseSteps.slice(splitIndex),
      };
}
function extractTrailingNthSteps(querySpec) {
  var steps = querySpec?.steps;
  if (!Array.isArray(steps) || !hasEnterFrameStep(steps))
    return {
      querySpec: querySpec,
      trailingNthSteps: [],
    };
  var { baseSteps: baseSteps, trailingNthSteps: trailingNthSteps } = splitTrailingNthSteps(steps);
  return trailingNthSteps.length === 0
    ? {
        querySpec: querySpec,
        trailingNthSteps: [],
      }
    : {
        querySpec: {
          ...querySpec,
          steps: baseSteps,
        },
        trailingNthSteps: trailingNthSteps,
      };
}
function applyTrailingNthSteps(items, trailingNthSteps) {
  for (let step of trailingNthSteps) {
    trailingNthSteps = Math.trunc(step.index);
    trailingNthSteps = trailingNthSteps < 0 ? items.length + trailingNthSteps : trailingNthSteps;
    items =
      trailingNthSteps >= 0 && trailingNthSteps < items.length ? [items[trailingNthSteps]] : [];
  }
  return items;
}
function callMainPageAgentMethod(subframes, method, ...args) {
  return subframes.reg.host.callMainPageAgent(buildPageAgentCall(method, ...args));
}
function callSubframePageAgent(subframes, frameId, method, ...args) {
  return evalInSubframeWithAgent(subframes.reg, frameId, buildPageAgentCall(method, ...args));
}
async function queryLocatorInCrossOriginFrames(subframes, crossOriginFrames, steps, depth) {
  if (depth > 6)
    return {
      uids: [],
    };
  let { baseSteps: baseSteps, trailingNthSteps: trailingNthSteps } = splitTrailingNthSteps(steps);
  steps = [];
  let spec =
      baseSteps.length > 0
        ? {
            steps: baseSteps,
          }
        : {
            kind: "selector",
            value: ":root",
          },
    frameRef = extractFrameRefFromSpec(spec);
  for (let alias of crossOriginFrames) {
    if (frameRef && frameRef.alias !== alias) continue;
    let piercedSubframe = await resolvePiercedSubframe(subframes.reg, alias);
    if (!piercedSubframe) continue;
    let result = await callSubframePageAgent(
      subframes,
      piercedSubframe.info.frameId,
      "queryLocator",
      frameRef ? frameRef.rewrittenSpec : spec
    );
    if (result.error)
      return {
        uids: [],
        error: result.error,
      };
    steps.push(...result.uids.map((uid) => `${alias}.${uid}`));
    if (result.crossOriginFrames?.length) {
      let remainingSteps =
          trailingNthSteps.length > 0
            ? splitTrailingNthSteps(result.remainingSteps ?? []).baseSteps
            : (result.remainingSteps ?? []),
        nestedResult = await queryLocatorInCrossOriginFrames(
          subframes,
          result.crossOriginFrames,
          remainingSteps,
          depth + 1
        );
      if (nestedResult.error)
        return {
          uids: [],
          error: nestedResult.error,
        };
      steps.push(...nestedResult.uids);
    }
  }
  return {
    uids: applyTrailingNthSteps(steps, trailingNthSteps),
  };
}
async function stitchAriaSnapshotValues(subframes, result, readMode) {
  if (
    readMode !== "ariaSnapshot" ||
    !result.values?.some((value) => !!value?.includes("__agy_frame_slot__:"))
  )
    return result;
  let values = await Promise.all(
    result.values.map(async (value) => (value ? subframes.JSC$10187_stitchYamlText(value) : value))
  );
  return {
    ...result,
    values: values,
  };
}
async function evalInSubframeWithAgent(registry, frameId, expression) {
  let navEpoch = registry.navEpoch,
    expectedVersion = registry.host.getExpectedVersion();
  if (!registry.installedSubframes.has(frameId)) {
    let bundleBuilder = await registry.host.ensureBundleBuilder(),
      installResult = await execInSubframeIsolatedWorld(
        registry,
        frameId,
        `${bundleBuilder(expectedVersion)}; (${expression});`
      );
    if (registry.navEpoch === navEpoch) {
      registry.installedSubframes.add(frameId);
    }
    return installResult;
  }
  let guardedScript = `(function(){var ag=globalThis.__agyPageAgent;if(!ag||ag.version!==${JSON.stringify(expectedVersion)}){return {__agyNeedsInstall:true};}return (${expression});})()`,
    result = await execInSubframeIsolatedWorld(registry, frameId, guardedScript);
  if (result && typeof result === "object" && result.__agyNeedsInstall === true) {
    let builder = await registry.host.ensureBundleBuilder(),
      retryResult = await execInSubframeIsolatedWorld(
        registry,
        frameId,
        `${builder(expectedVersion)}; (${expression});`
      );
    if (registry.navEpoch === navEpoch) {
      registry.installedSubframes.add(frameId);
    }
    return retryResult;
  }
  return result;
}
async function resolvePiercedSubframe(registry, alias, options = {}) {
  let entry = refreshSubframeDecision(registry, alias);
  if (!entry || !(await verifySubframeEntryMatchesLive(registry, entry))) {
    let lastMainFrameId = registry.lastMainFrameId;
    if (
      !(await syncFrameRegistry(registry)) ||
      (entry && registry.lastMainFrameId !== lastMainFrameId)
    )
      return null;
    entry = refreshSubframeDecision(registry, alias);
  }
  if (!entry) return null;
  var lifted;
  if ((lifted = options.lift !== false && entry.decision.status === "redacted"))
    a: {
      let subframeAncestryChain = getSubframeAncestryChain(registry, alias);
      if (
        subframeAncestryChain.length === 0 ||
        subframeAncestryChain[subframeAncestryChain.length - 1].alias !== alias
      )
        lifted = false;
      else {
        options = [];
        for (let ancestor of subframeAncestryChain) {
          let decision = evaluateSingleFramePolicy(
            registry,
            ancestor.info,
            registry.lastMainOrigin
          );
          if (decision.status === "redacted" && decision.pierceOnExplicitTarget === true)
            options.push(ancestor.info);
          else if (decision.status !== "pierce") {
            lifted = false;
            break a;
          }
        }
        for (let frameInfo of options)
          registry.explicitTargets.set(frameInfo.frameId, getFrameExplicitTargetKey(frameInfo));
        lifted = options.length > 0;
      }
    }
  if (lifted) {
    let lastMainFrameId = registry.lastMainFrameId;
    if (!(await syncFrameRegistry(registry)) || registry.lastMainFrameId !== lastMainFrameId)
      return null;
    entry = refreshSubframeDecision(registry, alias);
    if (!entry) return null;
  }
  if (entry.decision.status !== "pierce") {
    entry.decision.onBlockedAccess?.();
    throw Error(
      entry.decision.errorMessage ||
        `NAVIGATION_BLOCKED: Cross-origin subframe (${entry.info.origin || entry.info.url}) requires permission`
    );
  }
  return entry;
}
async function syncFrameRegistry(registry) {
  if (!registry.host.getExecFrameIpc()) return false;
  var webviewFrames = await fetchWebviewFrames(registry);
  if (!webviewFrames) return false;
  if (webviewFrames.mainFrameId && webviewFrames.mainFrameId !== registry.lastMainFrameId) {
    resetSubframeRegistry(registry);
    registry.lastMainFrameId = webviewFrames.mainFrameId;
  }
  registry.lastMainOrigin = webviewFrames.mainOrigin || "";
  if (!Array.isArray(webviewFrames.frames) || webviewFrames.frames.length === 0) {
    registry.subframesWithOwners.clear();
    if (registry.aliasToRecord.size > 0) {
      registry.aliasToRecord.clear();
      await registry.host
        .callMainPageAgent(buildPageAgentCall("setFrameOwners", []))
        .catch(() => 0);
    }
    return false;
  }
  var trackedFrames = webviewFrames.frames.slice(0, 64);
  let map = new Map();
  var aliasByFrameId = new Map();
  for (let frame of trackedFrames) {
    let frameAlias = registry.frameIdToAlias.get(frame.frameId);
    if (!frameAlias) {
      frameAlias = `f${++registry.nextOrdinal}`;
      registry.frameIdToAlias.set(frame.frameId, frameAlias);
    }
    map.set(frame.frameId, frame);
    aliasByFrameId.set(frame.frameId, frameAlias);
  }
  let map2 = new Map(),
    map3 = new Map(),
    map4 = new Map();
  for (let info of trackedFrames) {
    let alias = aliasByFrameId.get(info.frameId),
      decision = evaluateSubframePolicy(registry, info, map, registry.lastMainOrigin);
    map3.set(info.frameId, decision);
    map2.set(alias, {
      alias: alias,
      info: info,
      decision: decision,
    });
    if (info.ownerDomPath && info.ownerDomPath.length > 0) {
      let owners = map4.get(info.ownerContextFrameId) ?? [];
      owners.push({
        frameToken: alias,
        domPath: info.ownerDomPath,
        origin: info.origin || "null",
        status: decision.status,
      });
      map4.set(info.ownerContextFrameId, owners);
    }
  }
  registry.aliasToRecord.clear();
  for (let [entryAlias, record] of map2.entries()) registry.aliasToRecord.set(entryAlias, record);
  await registry.host
    .callMainPageAgent(buildPageAgentCall("setFrameOwners", map4.get("") ?? []))
    .catch(() => 0);
  webviewFrames = [];
  let navEpoch = registry.navEpoch;
  for (let [ownerContextFrameId, ownerEntries] of map4.entries()) {
    trackedFrames = ownerContextFrameId;
    aliasByFrameId = ownerEntries;
    if (trackedFrames && map3.get(trackedFrames)?.status === "pierce") {
      registry.subframesWithOwners.add(trackedFrames);
      webviewFrames.push(
        evalInSubframeWithAgent(
          registry,
          trackedFrames,
          buildPageAgentCall("setFrameOwners", aliasByFrameId)
        ).catch(() => 0)
      );
    }
  }
  for (let subframeId of Array.from(registry.subframesWithOwners)) {
    if (map.has(subframeId)) {
      if (!(map4.has(subframeId) || map3.get(subframeId)?.status !== "pierce"))
        webviewFrames.push(
          evalInSubframeWithAgent(
            registry,
            subframeId,
            buildPageAgentCall("setFrameOwners", [])
          ).then(
            () => {
              if (!(registry.navEpoch !== navEpoch || map4.has(subframeId))) {
                registry.subframesWithOwners.delete(subframeId);
              }
            },
            () => 0
          )
        );
    } else registry.subframesWithOwners.delete(subframeId);
  }
  if (webviewFrames.length > 0) {
    let timeoutId;
    try {
      await Promise.race([
        Promise.all(webviewFrames),
        new Promise((resolve) => {
          timeoutId = setTimeout(resolve, 3e3);
        }),
      ]);
    } finally {
      undefined;
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
      }
    }
  }
  return true;
}
async function getSubframeViewportRect(registry, alias) {
  let record = refreshSubframeDecision(registry, alias);
  if (record) {
    if (registry.host.getListFramesIpc())
      try {
        let webviewFrames = await fetchWebviewFrames(registry);
        if (!webviewFrames) return record.info.viewportRect;
        let matchedFrame;
        for (let frame of webviewFrames.frames) {
          let frameAlias = registry.frameIdToAlias.get(frame.frameId),
            cachedRecord = frameAlias ? registry.aliasToRecord.get(frameAlias) : undefined;
          if (
            cachedRecord &&
            frame.origin === cachedRecord.info.origin &&
            frame.url === cachedRecord.info.url
          ) {
            let info = {
              ...cachedRecord.info,
              viewportRect: frame.viewportRect,
            };
            registry.aliasToRecord.set(cachedRecord.alias, {
              ...cachedRecord,
              info: info,
              decision: evaluateSubframePolicy(registry, info, undefined, registry.lastMainOrigin),
            });
          }
          if (frame.frameId === record.info.frameId) {
            matchedFrame = frame;
          }
        }
        return matchedFrame?.viewportRect;
      } catch {}
    return record.info.viewportRect;
  }
}
function resetSubframeRegistry(registry) {
  registry.navEpoch++;
  registry.installedSubframes.clear();
  registry.subframesWithOwners.clear();
  registry.explicitTargets.clear();
  registry.frameIdToAlias.clear();
  registry.aliasToRecord.clear();
  registry.nextOrdinal = 0;
  registry.lastMainFrameId = "";
  registry.lastMainOrigin = "";
  registry.lastFocusedAlias = null;
}
function hasSubframesOrFocusedFrame(registry) {
  return registry.aliasToRecord.size > 0 || registry.lastFocusedAlias !== null;
}
function canInspectSubframes(registry) {
  return !!(
    registry.host.getListFramesIpc() &&
    registry.host.getExecFrameIpc() &&
    (registry.host.getWebContentsId() > 0 || registry.host.canAwaitWebContents?.())
  );
}
function evaluateSubframePolicy(
  registry,
  info,
  framesById,
  lastMainOrigin = registry.lastMainOrigin
) {
  if (info.isProtectedIdp) return resolveSingleFrameDecision(registry, info, lastMainOrigin);
  for (var chain = [], visited = new Set(); info && !visited.has(info.frameId);) {
    visited.add(info.frameId);
    chain.push(info);
    info = info.ownerContextFrameId;
    if (!info) break;
    var parentInfo = undefined;
    parentInfo = framesById
      ? framesById.get(info)
      : (parentInfo = registry.frameIdToAlias.get(info))
        ? registry.aliasToRecord.get(parentInfo)?.info
        : undefined;
    if (!parentInfo)
      return {
        status: "blocked",
        errorMessage: `NAVIGATION_BLOCKED: Parent subframe (${info}) is not pierceable`,
      };
    info = parentInfo;
  }
  var permissionDecision, redactedDecision;
  framesById = {
    status: "pierce",
  };
  for (visited = chain.length - 1; visited >= 0; visited--) {
    info = resolveSingleFrameDecision(registry, chain[visited], lastMainOrigin);
    if (info.status === "blocked") return info;
    if (info.status === "permission-required") {
      permissionDecision ??= info;
    } else {
      if (info.status === "redacted") {
        redactedDecision ??= info;
      } else {
        if (info.status === "pierce") {
          framesById = info;
        }
      }
    }
  }
  return permissionDecision ?? redactedDecision ?? framesById;
}
function refreshSubframeDecision(registry, alias) {
  var record = registry.aliasToRecord.get(alias);
  if (record) {
    record = {
      ...record,
      decision: evaluateSubframePolicy(registry, record.info),
    };
    registry.aliasToRecord.set(alias, record);
    return record;
  }
}
function getPiercedSubframes(registry) {
  var pierced = [];
  for (let alias of registry.aliasToRecord.keys()) {
    let record = refreshSubframeDecision(registry, alias);
    if (record && record.decision.status === "pierce") {
      pierced.push(record);
    }
  }
  return pierced;
}
async function execInSubframeIsolatedWorld(registry, frameId, code) {
  await registry.host.ensureDomReady();
  let execFrameIpc = registry.host.getExecFrameIpc(),
    webContentsId = registry.host.getWebContentsId();
  if (!execFrameIpc || webContentsId <= 0)
    throw Error("ISOLATED_WORLD_UNAVAILABLE: Subframe isolated world execution is unavailable");
  let alias = registry.frameIdToAlias.get(frameId),
    frameOrigin = alias ? registry.aliasToRecord.get(alias)?.info.origin : undefined,
    timeoutId;
  try {
    let result = await Promise.race([
      execFrameIpc(webContentsId, frameId, code, frameOrigin),
      new Promise((resolve, reject) => {
        timeoutId = setTimeout(() => {
          reject(Error("EVAL_ISOLATED_TIMEOUT"));
        }, 1e4);
      }),
    ]);
    return Array.isArray(result) && result.length === 1 ? result[0] : result;
  } finally {
    undefined;
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId);
    }
  }
}
async function callOwnerFramePageAgent(registry, ownerContextFrameId, script, fallback) {
  if (!ownerContextFrameId) return registry.host.callMainPageAgent(script).catch(() => fallback);
  var record = registry.frameIdToAlias.get(ownerContextFrameId);
  return (record = record ? refreshSubframeDecision(registry, record) : undefined) &&
    record.decision.status === "pierce"
    ? evalInSubframeWithAgent(registry, ownerContextFrameId, script).catch(() => fallback)
    : fallback;
}
function evaluateSingleFramePolicy(registry, info, lastMainOrigin) {
  registry = registry.policyEvaluator
    ? registry.policyEvaluator(info, lastMainOrigin)
    : {
        status: "blocked",
        errorMessage: `NAVIGATION_BLOCKED: No subframe policy is configured for ${info.origin || info.url || "this subframe"}`,
      };
  return info.isProtectedIdp && registry.status !== "blocked"
    ? {
        status: "blocked",
        errorMessage: `NAVIGATION_BLOCKED: Protected Identity Provider subframe (${info.origin || info.url || "IdP"}) cannot be inspected or actuated`,
      }
    : registry;
}
function resolveSingleFrameDecision(registry, info, lastMainOrigin) {
  lastMainOrigin = evaluateSingleFramePolicy(registry, info, lastMainOrigin);
  return lastMainOrigin.status === "redacted" &&
    lastMainOrigin.pierceOnExplicitTarget === true &&
    registry.explicitTargets.get(info.frameId) === getFrameExplicitTargetKey(info)
    ? {
        status: "pierce",
      }
    : lastMainOrigin;
}
function getSubframeAncestryChain(registry, alias) {
  var chain = [],
    set = new Set();
  for (alias = refreshSubframeDecision(registry, alias); alias && !set.has(alias.alias);) {
    set.add(alias.alias);
    chain.push(alias);
    alias = (alias = alias.info.ownerContextFrameId
      ? registry.frameIdToAlias.get(alias.info.ownerContextFrameId)
      : undefined)
      ? refreshSubframeDecision(registry, alias)
      : undefined;
  }
  return chain.reverse();
}
async function fetchWebviewFrames(registry) {
  let listFramesIpc = registry.host.getListFramesIpc();
  if (!listFramesIpc) return null;
  try {
    await registry.host.ensureDomReady();
    let webContentsId = registry.host.getWebContentsId();
    return webContentsId > 0 ? await listFramesIpc(webContentsId) : null;
  } catch {
    undefined;
    return null;
  }
}
async function getNonPierceableSubframes(registry) {
  let listFramesIpc = registry.host.getListFramesIpc();
  if (!registry.policyEvaluator || !listFramesIpc) return [];
  let webContentsId = registry.host.getWebContentsId(),
    timeoutId,
    webviewFrames =
      webContentsId > 0
        ? await Promise.race([
            listFramesIpc(webContentsId),
            new Promise((resolve) => {
              timeoutId = setTimeout(resolve, 500);
            }),
          ]).finally(() => {
            clearTimeout(timeoutId);
          })
        : undefined;
  if (!webviewFrames || !Array.isArray(webviewFrames.frames))
    throw Error("SUBFRAME_TREE_UNAVAILABLE: cannot locate subframes");
  let map = new Map(webviewFrames.frames.slice(0, 64).map((item) => [item.frameId, item])),
    mainOrigin = webviewFrames.mainOrigin || "";
  return webviewFrames.frames.flatMap((frame, decision) => {
    decision =
      decision < 64
        ? evaluateSubframePolicy(registry, frame, map, mainOrigin)
        : {
            status: "blocked",
            errorMessage: `NAVIGATION_BLOCKED: Subframe (${frame.origin || "unknown origin"}) is past the tracked-subframe limit and cannot be inspected or actuated`,
          };
    if (decision.status === "pierce") return [];
    var viewportRect = frame.viewportRect;
    if (
      !viewportRect ||
      ![viewportRect.x, viewportRect.y, viewportRect.width, viewportRect.height].every(
        Number.isFinite
      )
    )
      throw Error("SUBFRAME_TREE_UNAVAILABLE: cannot locate subframes");
    return [
      {
        frame: frame,
        decision: decision,
        rect: viewportRect.width > 0 && viewportRect.height > 0 ? viewportRect : null,
      },
    ];
  });
}
async function getNonPierceableSubframeRects(registry) {
  return (await getNonPierceableSubframes(registry)).flatMap(({ rect: rect }) =>
    rect ? [rect] : []
  );
}
async function hasNonPierceableSubframes(registry) {
  return (await getNonPierceableSubframes(registry)).length > 0;
}
async function findNonPierceableSubframeAt(registry, b, c) {
  let smallestMatch = null;
  for (let { frame: frame, decision: decision, rect: rect } of await getNonPierceableSubframes(
    registry
  )) {
    if (
      rect &&
      b >= rect.x &&
      c >= rect.y &&
      b < rect.x + rect.width &&
      c < rect.y + rect.height &&
      (!smallestMatch ||
        rect.width * rect.height < smallestMatch.rect.width * smallestMatch.rect.height)
    )
      smallestMatch = {
        frame: frame,
        decision: decision,
        rect: rect,
      };
  }
  return smallestMatch;
}
function throwBlockedSubframeError(nonPierceableSubframeAt) {
  nonPierceableSubframeAt.decision.onBlockedAccess?.();
  throw Error(
    nonPierceableSubframeAt.decision.errorMessage ||
      `NAVIGATION_BLOCKED: Cross-origin subframe (${nonPierceableSubframeAt.frame.origin || nonPierceableSubframeAt.frame.url}) cannot be actuated`
  );
}
async function verifySubframeEntryMatchesLive(registry, entry) {
  try {
    let webviewFrames = await fetchWebviewFrames(registry);
    if (
      !webviewFrames ||
      (webviewFrames.mainFrameId && webviewFrames.mainFrameId !== registry.lastMainFrameId) ||
      (webviewFrames.mainOrigin || "") !== registry.lastMainOrigin
    )
      return false;
    let map = new Map();
    for (let frame of webviewFrames.frames.slice(0, 64)) map.set(frame.frameId, frame);
    let set = new Set();
    for (; entry && !set.has(entry.info.frameId);) {
      set.add(entry.info.frameId);
      let liveFrame = map.get(entry.info.frameId);
      if (
        !liveFrame ||
        liveFrame.origin !== entry.info.origin ||
        liveFrame.url !== entry.info.url ||
        liveFrame.isProtectedIdp !== entry.info.isProtectedIdp ||
        liveFrame.ownerContextFrameId !== entry.info.ownerContextFrameId
      )
        break;
      let ownerContextFrameId = liveFrame.ownerContextFrameId;
      if (!ownerContextFrameId) return true;
      let ownerAlias = registry.frameIdToAlias.get(ownerContextFrameId);
      entry = ownerAlias ? registry.aliasToRecord.get(ownerAlias) : undefined;
    }
    return false;
  } catch {
    undefined;
    return false;
  }
}
function getFrameExplicitTargetKey(frameInfo) {
  var url = frameInfo.url || "";
  return `${frameInfo.origin}\n${(/^[a-z][a-z0-9+.-]*:\/\/[^/?#]*/i.exec(url)?.[0] ?? url).toLowerCase()}`;
}
function attachFrameUrl(result, url) {
  return result && typeof result === "object" && url
    ? {
        ...result,
        frameUrl: url,
      }
    : result;
}
async function stitchAriaSnapshotFrames(subframes, yamlText, options) {
  if (!yamlText.includes("__agy_frame_slot__:")) return yamlText;
  let nestedFrameSlots = await resolveNestedFrameSlots(
    subframes,
    yamlText,
    ARIA_FRAME_SLOT_REGEX,
    (subframe) =>
      callSubframePageAgent2(subframes, subframe.info.frameId, "ariaSnapshot", {
        ...options,
        format: "yaml",
        refPrefix: `${subframe.alias}.`,
      })
  );
  return interpolateYamlFrameSlots(yamlText, nestedFrameSlots);
}
async function dispatchSubframePageAgentCall(subframes, method, args = []) {
  if (!/^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(method))
    throw Error(`Invalid PageAgent method: ${JSON.stringify(method)}`);
  args = args ?? [];
  if (method === "snapshot") return await subframes.snapshot(args[0]);
  if (method === "ariaSnapshot") return await subframes.ariaSnapshot(args[0]);
  if (method === "resolve") return await subframes.resolve(String(args[0] ?? ""), args[1], args[2]);
  if (method === "setValue")
    return await subframes.setValue(String(args[0] ?? ""), args[1], args[2]);
  if (method === "focus") return await subframes.focus(String(args[0] ?? ""));
  if (method === "pressKey") return await subframes.pressKey(String(args[0] ?? ""), args[1]);
  if (method === "waitFor")
    return await subframes.waitFor(String(args[0] ?? ""), Number(args[1]) || 0);
  if (method === "readValue") return await subframes.readValue(String(args[0] ?? ""), args[1]);
  if (method === "queryLocator") return await subframes.queryLocator(args[0]);
  if (method === "readLocator") return await subframes.readLocator(args[0], args[1], args[2]);
  if (method === "queryAndReadLocator")
    return await subframes.queryAndReadLocator(args[0], args[1], args[2], args[3], args[4]);
  if (method === "queryAndReadAllLocator")
    return await subframes.queryAndReadAllLocator(args[0], args[1]);
  if (method === "classifyHighStakesFocused")
    return await subframes.classifyHighStakesFocused(String(args[0] ?? ""));
  if (method === "classifyHighStakesAtPoint")
    return await subframes.classifyHighStakesAtPoint(Number(args[0]), Number(args[1]));
  if (UID_ROUTED_PAGE_AGENT_METHODS.has(method)) {
    let ariaRef = parseAriaRef(String(args[0] ?? ""));
    if (ariaRef) {
      let piercedSubframe = await resolvePiercedSubframe(subframes.reg, ariaRef.alias);
      if (!piercedSubframe)
        return {
          ok: false,
          error: "stale",
        };
      if (method === "click" || method === "selectText")
        subframes.reg.lastFocusedAlias = ariaRef.alias;
      if (!(method !== "scrollIntoView" && method !== "selectText")) {
        await scrollSubframeAncestorsIntoView(subframes, ariaRef.alias);
      }
      return method === "classifyHighStakes"
        ? attachFrameUrl(
            await callSubframePageAgent2(
              subframes,
              piercedSubframe.info.frameId,
              method,
              ariaRef.localUid,
              ...args.slice(1)
            ),
            piercedSubframe.info.url
          )
        : callSubframePageAgent2(
            subframes,
            piercedSubframe.info.frameId,
            method,
            ariaRef.localUid,
            ...args.slice(1)
          );
    }
    if (method === "click" || method === "selectText") subframes.reg.lastFocusedAlias = null;
  }
  if (method === "dragAndDrop") {
    let ariaRef = parseAriaRef(String(args[0] ?? "")),
      ariaRef2 = parseAriaRef(String(args[1] ?? ""));
    if (ariaRef && ariaRef2 && ariaRef.alias === ariaRef2.alias) {
      let piercedSubframe = await resolvePiercedSubframe(subframes.reg, ariaRef.alias);
      if (!piercedSubframe)
        return {
          ok: false,
          error: "stale",
        };
      let subframeViewportRect = await getSubframeViewportRect(subframes.reg, ariaRef.alias),
        offsetX = subframeViewportRect?.x ?? 0,
        offsetY = subframeViewportRect?.y ?? 0,
        result = await callSubframePageAgent2(
          subframes,
          piercedSubframe.info.frameId,
          "dragAndDrop",
          ariaRef.localUid,
          ariaRef2.localUid,
          Number(args[2] ?? 0) - offsetX,
          Number(args[3] ?? 0) - offsetY,
          Number(args[4] ?? 0) - offsetX,
          Number(args[5] ?? 0) - offsetY
        );
      return typeof result?.x === "number" && typeof result?.y === "number"
        ? {
            ...result,
            x: result.x + offsetX,
            y: result.y + offsetY,
          }
        : result;
    }
    if (ariaRef || ariaRef2)
      return (ariaRef && !(await resolvePiercedSubframe(subframes.reg, ariaRef.alias))) ||
        (ariaRef2 &&
          ariaRef2.alias !== ariaRef?.alias &&
          !(await resolvePiercedSubframe(subframes.reg, ariaRef2.alias)))
        ? {
            ok: false,
            error: "stale",
          }
        : {
            ok: true,
            handledHtml5: false,
          };
  }
  if (method === "batch") return await dispatchSubframeBatch(subframes, args[0]);
  if (method === "setValueAtPoint")
    return await subframes.setValueAtPoint(Number(args[0]), Number(args[1]), args[2]);
  if (method === "dragAndDrop") {
    subframes.reg.lastFocusedAlias = null;
  }
  return callMainPageAgent(subframes, method, ...args);
}
export function createSubframeAwarePageAgent(subframes, pageAgentClient) {
  return {
    snapshot: (c) => (canInspectSubframes(subframes.reg) ? subframes : pageAgentClient).snapshot(c),
    resolve: (c, d, f) =>
      (canInspectSubframes(subframes.reg) ? subframes : pageAgentClient).resolve(c, d, f),
    setValue: (c, value, f) =>
      (canInspectSubframes(subframes.reg) ? subframes : pageAgentClient).setValue(c, value, f),
    setValueAtPoint: (c, d, value) =>
      (canInspectSubframes(subframes.reg) ? subframes : pageAgentClient).setValueAtPoint(
        c,
        d,
        value
      ),
    focus: (c) => (canInspectSubframes(subframes.reg) ? subframes : pageAgentClient).focus(c),
    pressKey: (key, d) =>
      (canInspectSubframes(subframes.reg) ? subframes : pageAgentClient).pressKey(key, d),
    waitFor: (c, timeoutMs) =>
      (canInspectSubframes(subframes.reg) ? subframes : pageAgentClient).waitFor(c, timeoutMs),
    waitForDomSettle: (c) => pageAgentClient.waitForDomSettle(c),
    readValue: (c, d) =>
      (canInspectSubframes(subframes.reg) ? subframes : pageAgentClient).readValue(c, d),
    queryLocator: (spec) =>
      (canInspectSubframes(subframes.reg) ? subframes : pageAgentClient).queryLocator(spec),
    readLocator: (uids, readMode, f) =>
      (canInspectSubframes(subframes.reg) ? subframes : pageAgentClient).readLocator(
        uids,
        readMode,
        f
      ),
    callPageAgentMethod: (method, args) =>
      (canInspectSubframes(subframes.reg) ? subframes : pageAgentClient) === subframes
        ? dispatchSubframePageAgentCall(subframes, method, args)
        : pageAgentClient.callPageAgentMethod(method, args),
    getLocationHref: () => pageAgentClient.getLocationHref(),
    waitForNavigationOrSettle: (c, d) => pageAgentClient.waitForNavigationOrSettle(c, d),
  };
}
function callMainPageAgent(subframes, method, ...args) {
  return subframes.host.callMainPageAgent(buildPageAgentCall(method, ...args));
}
function callSubframePageAgent2(subframes, frameId, method, ...args) {
  return evalInSubframeWithAgent(subframes.reg, frameId, buildPageAgentCall(method, ...args));
}
async function scrollSubframeAncestorsIntoView(subframes, alias) {
  for (let ancestor of getSubframeAncestryChain(subframes.reg, alias))
    await callOwnerFramePageAgent(
      subframes.reg,
      ancestor.info.ownerContextFrameId,
      buildPageAgentCall("scrollFrameOwnerIntoView", ancestor.alias)
    );
}
async function resolveNestedFrameSlots(subframes, text, slotRegex, resolveSlot) {
  let map = new Map(getPiercedSubframes(subframes.reg).map((item) => [item.alias, item])),
    map2 = new Map();
  subframes = [text];
  for (text = 0; text < 6; text++) {
    let map3 = new Map();
    for (let content of subframes) {
      let regExp = new RegExp(slotRegex.source, "g");
      for (let match = regExp.exec(content); match; match = regExp.exec(content)) {
        let subframe = map.get(match[1]);
        if (subframe && !map2.has(match[1])) {
          map3.set(match[1], subframe);
        }
      }
    }
    if (map3.size === 0) break;
    let entries = await Promise.all(
      [...map3].map(async ([alias, record]) => {
        return [alias, await resolveSlot(record).catch(() => "")];
      })
    );
    for (let [resolvedAlias, slotText] of entries) map2.set(resolvedAlias, slotText);
    subframes = entries.map(([, resolvedText]) => resolvedText);
  }
  return map2;
}
function isFocusInPiercedSubframe(subframes) {
  var lastFocusedAlias = subframes.reg.lastFocusedAlias;
  return (
    lastFocusedAlias !== null &&
    refreshSubframeDecision(subframes.reg, lastFocusedAlias)?.decision.status === "pierce"
  );
}
function findSmallestSubframeAtPoint(area, b, c) {
  for (let subframe of getPiercedSubframes(area.reg)) {
    area = subframe.info.viewportRect;
    if (!area || b < area.x || c < area.y || b >= area.x + area.width || c >= area.y + area.height)
      continue;
    area = area.width * area.height;
    if (!smallest || area < smallest.area)
      var smallest = {
        alias: subframe.alias,
        area: area,
      };
  }
  return smallest?.alias;
}
function shouldRouteBatchToSubframes(subframes, calls) {
  return canInspectSubframes(subframes.reg)
    ? calls.some((item) => {
        if (!item || typeof item.method !== "string") return false;
        if (
          (subframes.reg.lastFocusedAlias !== null &&
            FOCUS_SENSITIVE_AGENT_METHODS.has(item.method)) ||
          item.method === "snapshot" ||
          item.method === "ariaSnapshot" ||
          item.method === "waitFor"
        )
          return true;
        if (item.method === "pressKey") return hasSubframesOrFocusedFrame(subframes.reg);
        var args = Array.isArray(item.args) ? item.args : [];
        if (
          (item.method === "queryLocator" ||
            item.method === "queryAndReadLocator" ||
            item.method === "queryAndReadAllLocator") &&
          args[0] &&
          typeof args[0] === "object"
        ) {
          let spec = args[0];
          return (
            (item.method === "queryAndReadLocator" && args[1] === "ariaSnapshot") ||
            hasEnterFrameStep(spec.steps) ||
            extractFrameRefFromSpec(spec) !== null
          );
        }
        return item.method === "readLocator" && Array.isArray(args[0])
          ? args[1] === "ariaSnapshot" ||
              args[0].some((item) => typeof item === "string" && parseAriaRef(item) !== null)
          : (typeof args[0] === "string" && parseAriaRef(args[0]) !== null) ||
              (item.method === "dragAndDrop" &&
                typeof args[1] === "string" &&
                parseAriaRef(args[1]) !== null);
      })
    : false;
}
async function dispatchSubframeBatch(subframes, calls) {
  if (!Array.isArray(calls)) return [];
  if (!shouldRouteBatchToSubframes(subframes, calls))
    return callMainPageAgent(subframes, "batch", calls);
  let results = [];
  for (let call of calls)
    if (call && typeof call.method === "string" && call.method !== "batch")
      try {
        results.push({
          ok: true,
          value: await dispatchSubframePageAgentCall(subframes, call.method, call.args ?? []),
        });
      } catch (error) {
        let errorMessage = error instanceof Error ? error.message : String(error ?? "");
        if (
          errorMessage.startsWith("NAVIGATION_BLOCKED") ||
          errorMessage.startsWith("IDP_BLOCKED") ||
          errorMessage.startsWith("ISOLATED_WORLD_UNAVAILABLE") ||
          errorMessage.startsWith("ERR_DISALLOWED_URL")
        )
          throw error;
        results.push({
          ok: false,
          error: error instanceof Error ? error.message : String(error),
        });
      }
    else
      results.push({
        ok: false,
        error: "invalid PageAgent batch call",
      });
  return results;
}
function mayPointHitHostClosedShadow(doc, b, c) {
  for (let depth = 0; depth < 8; depth++) {
    let element = doc.elementFromPoint(b, c);
    for (var shadowDepth = 0; element && element.shadowRoot && shadowDepth < 32; shadowDepth++) {
      var shadowElement = element.shadowRoot.elementFromPoint(b, c);
      if (!shadowElement || shadowElement === element) break;
      element = shadowElement;
    }
    if (!element) break;
    shadowDepth = element.tagName;
    if (shadowDepth === "IFRAME" || shadowDepth === "FRAME") {
      shadowDepth = null;
      try {
        shadowDepth = element.contentDocument;
      } catch {
        return false;
      }
      if (!shadowDepth) return false;
      shadowElement = element.getBoundingClientRect();
      doc = doc.defaultView?.getComputedStyle(element);
      b -= shadowElement.left + element.clientLeft + (parseFloat(doc?.paddingLeft ?? "") || 0);
      c -= shadowElement.top + element.clientTop + (parseFloat(doc?.paddingTop ?? "") || 0);
      doc = shadowDepth;
      continue;
    }
    if (element.shadowRoot) return false;
    doc = element;
    for (b = 0; doc && b < 10; b++) {
      c = doc.tagName;
      if (
        /^(?:BUTTON|INPUT|SELECT|TEXTAREA|LABEL|SUMMARY|OPTION)$/.test(c) ||
        (c === "A" && doc.hasAttribute("href"))
      )
        return false;
      doc = doc.parentElement ?? (doc.parentNode?.host || null);
    }
    return (
      shadowDepth.includes("-") ||
      /^(?:ARTICLE|ASIDE|BLOCKQUOTE|BODY|DIV|FOOTER|H[1-6]|HEADER|HTML|MAIN|NAV|P|SECTION|SPAN)$/.test(
        shadowDepth
      )
    );
  }
  return true;
}
function doesPointHitCrossOriginFrame(doc, b, c) {
  for (let depth = 0; depth < 8; depth++) {
    let element = doc.elementFromPoint(b, c);
    for (var shadowDepth = 0; element && element.shadowRoot && shadowDepth < 32; shadowDepth++) {
      let shadowElement = element.shadowRoot.elementFromPoint(b, c);
      if (!shadowElement || shadowElement === element) break;
      element = shadowElement;
    }
    shadowDepth = element?.tagName;
    if (
      !element ||
      (shadowDepth !== "IFRAME" &&
        shadowDepth !== "FRAME" &&
        shadowDepth !== "OBJECT" &&
        shadowDepth !== "EMBED" &&
        shadowDepth !== "FENCEDFRAME")
    )
      return false;
    if (shadowDepth === "EMBED" || shadowDepth === "FENCEDFRAME") break;
    let contentDocument;
    try {
      contentDocument = element.contentDocument;
    } catch {
      break;
    }
    if (!contentDocument) break;
    shadowDepth = element.getBoundingClientRect();
    doc = doc.defaultView?.getComputedStyle(element);
    b -= shadowDepth.left + element.clientLeft + (parseFloat(doc?.paddingLeft ?? "") || 0);
    c -= shadowDepth.top + element.clientTop + (parseFloat(doc?.paddingTop ?? "") || 0);
    doc = contentDocument;
  }
  return true;
}
function getAbortError(signal) {
  return signal.reason instanceof Error ? signal.reason : Error(String(signal.reason ?? "Aborted"));
}
function createActionFailure(error, errorCode = "ACTION_FAILED") {
  return {
    ok: false,
    errorCode: errorCode,
    error: error,
  };
}
export function serializeUrlPolicy(policy) {
  return {
    enforce: policy.enforce,
    allowedDomains: [...policy.allowedDomains],
    blockedDomains: [...policy.blockedDomains],
    blockPrivateNetwork: policy.blockPrivateNetwork,
    allowedSchemes: [...policy.allowedSchemes],
    epoch: policy.epoch.toString(),
  };
}
export function getAgentBrowserNavBridge() {
  var agentBrowserNav = getWindowOrGlobal()?.agentBrowserNav;
  if (
    typeof agentBrowserNav?.setPolicy === "function" &&
    typeof agentBrowserNav.clearPolicy === "function" &&
    typeof agentBrowserNav.onNavigationBlocked === "function"
  )
    return agentBrowserNav;
}
function waitForWebContentsId(webview, timeoutMs = 5e3, skipReadyWait = false) {
  var deadline = Date.now() + Math.max(0, timeoutMs),
    needsReadyWait =
      typeof webview.whenWebContentsReady === "function" && webview.isWebContentsReady?.() !== true;
  if (!skipReadyWait && timeoutMs > 0 && needsReadyWait)
    return waitForWebContentsReady(webview, timeoutMs).then((result) =>
      result > 0 ? result : waitForWebContentsId(webview, deadline - Date.now(), true)
    );
  skipReadyWait = getWebviewWebContentsId(webview);
  return skipReadyWait > 0 || timeoutMs <= 0 || typeof webview.addEventListener !== "function"
    ? Promise.resolve(skipReadyWait)
    : new Promise((resolve) => {
        var settled = false,
          finish = (webContentsId) => {
            if (!settled) {
              settled = true;
              clearTimeout(timeoutId);
              webview.removeEventListener("did-attach", onReady);
              webview.removeEventListener("dom-ready", onReady);
              resolve(webContentsId);
            }
          },
          onReady = () => {
            var webviewWebContentsId = getWebviewWebContentsId(webview);
            if (!(webviewWebContentsId === 0 && Date.now() < deadline)) {
              finish(webviewWebContentsId);
            }
          };
        webview.addEventListener("did-attach", onReady);
        webview.addEventListener("dom-ready", onReady);
        var timeoutId = setTimeout(() => {
          finish(getWebviewWebContentsId(webview));
        }, timeoutMs);
      });
}
function getWebviewWebContentsId(webview) {
  try {
    let webContentsId = webview.getWebContentsId?.();
    return typeof webContentsId === "number" && Number.isInteger(webContentsId) && webContentsId > 0
      ? webContentsId
      : 0;
  } catch {
    return 0;
  }
}
export function waitForWebContentsReady(webview, timeoutMs = 5e3, signal) {
  if (signal?.aborted) return Promise.reject(getAbortError(signal));
  var whenWebContentsReady = webview.whenWebContentsReady;
  return !whenWebContentsReady || webview.isWebContentsReady?.() === true || timeoutMs <= 0
    ? Promise.resolve(getWebviewWebContentsId(webview))
    : new Promise((resolve, reject) => {
        var settled = false,
          finish = (aborted, webContentsId = 0) => {
            if (!settled) {
              settled = true;
              clearTimeout(timeoutId);
              signal?.removeEventListener("abort", onAbort);
              if (signal && (aborted || signal.aborted)) {
                reject(getAbortError(signal));
              } else {
                resolve(webContentsId > 0 ? webContentsId : getWebviewWebContentsId(webview));
              }
            }
          },
          onAbort = () => finish(true);
        signal?.addEventListener("abort", onAbort, {
          once: true,
        });
        var timeoutId = setTimeout(() => finish(false), timeoutMs);
        Promise.resolve(whenWebContentsReady.call(webview)).then(
          (result) => finish(false, Number(result) || 0),
          () => finish(false)
        );
      });
}
function stripDataUrlPrefix(dataUrl) {
  var commaIndex = dataUrl.indexOf(",");
  return commaIndex >= 0 ? dataUrl.slice(commaIndex + 1) : dataUrl;
}
async function maskSubframeRectsInPng(pngBase64, bounds, subframeRects) {
  var overlappingRects = subframeRects.filter(
    (item) =>
      Math.min(item.x + item.width, bounds.x + bounds.width) > Math.max(item.x, bounds.x) &&
      Math.min(item.y + item.height, bounds.y + bounds.height) > Math.max(item.y, bounds.y)
  );
  return overlappingRects.length === 0
    ? pngBase64
    : typeof document === "undefined" || typeof Image !== "function"
      ? null
      : new Promise((resolve) => {
          var image = new Image();
          image.onload = () => {
            try {
              let element = document.createElement("canvas");
              element.width = image.naturalWidth;
              element.height = image.naturalHeight;
              let context = element.getContext("2d");
              if (context) {
                context.drawImage(image, 0, 0);
                var scaleX = element.width / bounds.width,
                  scaleY = element.height / bounds.height,
                  projectRange = (offset, size, scale, maxPx) =>
                    [Math.floor(offset * scale), Math.ceil((offset + size) * scale)].map((item) =>
                      Math.max(0, Math.min(maxPx, item))
                    );
                context.fillStyle = "#111827";
                for (let rect of overlappingRects) {
                  let [startX, endX] = projectRange(
                      rect.x - bounds.x,
                      rect.width,
                      scaleX,
                      element.width
                    ),
                    [startY, endY] = projectRange(
                      rect.y - bounds.y,
                      rect.height,
                      scaleY,
                      element.height
                    );
                  context.fillRect(startX, startY, endX - startX, endY - startY);
                }
                var dataUrl = element.toDataURL("image/png");
                resolve(dataUrl ? stripDataUrlPrefix(dataUrl) : null);
              } else resolve(null);
            } catch {
              resolve(null);
            }
          };
          image.onerror = () => {
            resolve(null);
          };
          image.src = `data:image/png;base64,${pngBase64}`;
        });
}
function getWindowOrGlobal() {
  return typeof window !== "undefined" ? window : globalThis;
}
export function setNativeWebviewWebMcpEnabled(current7) {
  var setWebviewWebMcpEnabled = getWindowOrGlobal()?.electronNative?.setWebviewWebMcpEnabled;
  if (typeof setWebviewWebMcpEnabled === "function") {
    Promise.resolve(setWebviewWebMcpEnabled(current7)).catch(() => {});
  }
}
function getIsolatedWorldHostBridge(win) {
  var electronNative = win?.electronNative;
  if (typeof electronNative?.executeJavaScriptInIsolatedWorld === "function") return electronNative;
  win = win?.electronAPI;
  if (typeof win?.executeJavaScriptInIsolatedWorld === "function") return win;
}
export function hasIsolatedWorldSupport(win = getWindowOrGlobal()) {
  return getIsolatedWorldHostBridge(win) !== undefined;
}
export function getExecIsolatedWorldIpc() {
  var isolatedWorldHostBridge = getIsolatedWorldHostBridge(getWindowOrGlobal());
  return isolatedWorldHostBridge?.executeJavaScriptInIsolatedWorld.bind(isolatedWorldHostBridge);
}
function getDocumentKeyTracker(ownerDocument) {
  var existing = documentKeyInputStateMap.get(ownerDocument);
  if (existing) return existing;
  var tracker = {
    lastKeyAt: 0,
    composing: false,
  };
  ownerDocument.addEventListener(
    "keydown",
    () => {
      tracker.lastKeyAt = Date.now();
    },
    true
  );
  ownerDocument.addEventListener(
    "compositionstart",
    () => {
      tracker.composing = true;
    },
    true
  );
  ownerDocument.addEventListener(
    "compositionend",
    () => {
      tracker.composing = false;
      tracker.lastKeyAt = Date.now();
    },
    true
  );
  documentKeyInputStateMap.set(ownerDocument, tracker);
  return tracker;
}
function isEditableTextTarget(target) {
  return target instanceof HTMLTextAreaElement
    ? !target.disabled && !target.readOnly
    : target instanceof HTMLInputElement
      ? !target.disabled && !target.readOnly && !NON_TEXT_INPUT_TYPES.has(target.type)
      : target instanceof HTMLElement && target.isContentEditable;
}
function isParentContainerHidden(element) {
  element = element.parentElement;
  if (!element) return false;
  element = element.style;
  return !!(
    element.display === "none" ||
    element.pointerEvents === "none" ||
    element.zIndex === "-1" ||
    (element.opacity !== "" &&
      ((element = Number(element.opacity)), Number.isFinite(element) && element < 0.05))
  );
}
function captureElementSelectionRange(ownerDocument, element) {
  ownerDocument = ownerDocument.getSelection();
  if (!ownerDocument || ownerDocument.rangeCount === 0) return null;
  ownerDocument = ownerDocument.getRangeAt(0);
  return element.contains(ownerDocument.startContainer) ? ownerDocument.cloneRange() : null;
}
function generateRandomNonce() {
  var cryptoApi = globalThis.crypto;
  return cryptoApi && typeof cryptoApi.randomUUID === "function"
    ? cryptoApi.randomUUID()
    : `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`;
}
function parseHttpUrl(rawUrl) {
  if ((rawUrl = rawUrl.trim()) && rawUrl.toLowerCase() !== "about:blank")
    try {
      let parsed = new URL(rawUrl);
      return parsed.protocol === "http:" || parsed.protocol === "https:" ? parsed : undefined;
    } catch {}
}
export function stripUrlHash(url) {
  var hashIndex = url.indexOf("#");
  return hashIndex >= 0 ? url.slice(0, hashIndex) : url;
}
export function isSameDocumentHashUrl(targetUrl, currentUrl) {
  targetUrl = targetUrl.trim();
  currentUrl = currentUrl.trim();
  return (
    !!currentUrl &&
    currentUrl !== "about:blank" &&
    targetUrl.includes("#") &&
    stripUrlHash(targetUrl) === stripUrlHash(currentUrl)
  );
}
function createAbortBrowserError(signal) {
  return new BrowserDriverError("ABORTED", String(signal.reason ?? "Aborted"));
}
function raceWithTimeoutAndSignal(promise, label, options) {
  var timeoutMs = options.timeoutMs,
    signal = options.signal,
    hasTimeout = timeoutMs !== undefined && timeoutMs > 0;
  return signal || hasTimeout
    ? new Promise((resolve, reject) => {
        var timeoutId,
          cleanup = () => {
            clearTimeout(timeoutId);
            signal?.removeEventListener("abort", onAbort);
          },
          onAbort = () => {
            cleanup();
            reject(createAbortBrowserError(signal));
          };
        if (signal?.aborted) {
          promise.catch(() => {});
          onAbort();
        } else {
          signal?.addEventListener("abort", onAbort, {
            once: true,
          });
          if (hasTimeout) {
            timeoutId = setTimeout(() => {
              cleanup();
              reject(new BrowserDriverError("TIMEOUT", `${label} timed out after ${timeoutMs}ms`));
            }, timeoutMs);
          }
          promise.then(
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
      })
    : promise;
}
function getDriverWebContentsId(driver) {
  return getWebviewWebContentsId(driver.webview);
}
function evalInMainPageWithAgent(driver, script) {
  return invokePageAgentScript((code) => driver.evalIsolated(code), driver.pageAgentHost, script);
}
function resolveListWebviewFramesIpc(driver) {
  if (typeof driver.explicitListFramesIpc === "function") return driver.explicitListFramesIpc;
  driver = getWindowOrGlobal();
  if (typeof driver?.electronNative?.listWebviewFrames === "function")
    return driver.electronNative.listWebviewFrames.bind(driver.electronNative);
  if (typeof driver?.electronAPI?.listWebviewFrames === "function")
    return driver.electronAPI.listWebviewFrames.bind(driver.electronAPI);
}
function resolveExecFrameIsolatedIpc(driver) {
  if (typeof driver.explicitExecFrameIpc === "function") return driver.explicitExecFrameIpc;
  driver = getWindowOrGlobal();
  if (typeof driver?.electronNative?.executeJavaScriptInFrameIsolatedWorld === "function")
    return driver.electronNative.executeJavaScriptInFrameIsolatedWorld.bind(driver.electronNative);
  if (typeof driver?.electronAPI?.executeJavaScriptInFrameIsolatedWorld === "function")
    return driver.electronAPI.executeJavaScriptInFrameIsolatedWorld.bind(driver.electronAPI);
}
function clearSameOriginGuestState(driver) {
  driver.sameOriginGuestUrl = undefined;
  driver.sameOriginGuestBaseHostUrl = undefined;
  driver.pendingSupersededGuestUrls.length = 0;
}
async function armGuestKeyRedirect(driver) {
  driver.guestKeyRedirectArmed = true;
  await invokeKeyRedirectMethod(
    driver,
    `armKeyRedirect(${JSON.stringify(driver.keyRedirectNonce)})`
  );
}
function getNavAnnouncementBridge(driver) {
  driver = driver.explicitNavIpc ?? getAgentBrowserNavBridge();
  return driver?.announceNavigation ? driver : undefined;
}
function wrapWithNavAnnouncement(driver, b, signal, callback) {
  var navAnnouncementBridge = getNavAnnouncementBridge(driver);
  return navAnnouncementBridge
    ? async () => {
        await driver.announceNavigation(navAnnouncementBridge, b);
        if (!signal?.aborted) {
          callback();
        }
      }
    : callback;
}
async function evalInWebviewIsolatedWorld(driver, code, options) {
  if (options) {
    try {
      await driver.ensureDomReady(undefined, options.signal);
    } catch (error) {
      undefined;
      throw options.signal?.aborted ? createAbortBrowserError(options.signal) : error;
    }
    if (options.signal?.aborted) throw createAbortBrowserError(options.signal);
  } else await driver.ensureDomReady();
  let runEval = async () => {
      let executeJavaScriptInIsolatedWorldIpc = driver.executeJavaScriptInIsolatedWorldIpc;
      if (
        executeJavaScriptInIsolatedWorldIpc &&
        typeof driver.webview.getWebContentsId === "function"
      ) {
        let webContentsId = 0;
        try {
          webContentsId = driver.webview.getWebContentsId();
        } catch {
          webContentsId = 0;
        }
        if (typeof webContentsId === "number" && webContentsId > 0) {
          let ipcResult = await executeJavaScriptInIsolatedWorldIpc(webContentsId, 9002, code);
          return Array.isArray(ipcResult) && ipcResult.length === 1 ? ipcResult[0] : ipcResult;
        }
      }
      if (typeof driver.webview.executeJavaScriptInIsolatedWorld === "function") {
        let result = await driver.webview.executeJavaScriptInIsolatedWorld(
          9002,
          [
            {
              code: code,
            },
          ],
          true
        );
        return Array.isArray(result) && result.length === 1 ? result[0] : result;
      }
      throw Error(
        "ISOLATED_WORLD_UNAVAILABLE: Electron isolated world execution is required for agentBrowser"
      );
    },
    timeoutMs =
      options?.timeoutMs !== undefined && options.timeoutMs > 0 ? options.timeoutMs : undefined,
    timeoutId;
  try {
    return await Promise.race([
      runEval(),
      new Promise((resolve, reject) => {
        timeoutId = setTimeout(() => {
          reject(
            timeoutMs === undefined
              ? Error("EVAL_ISOLATED_TIMEOUT")
              : new BrowserDriverError("TIMEOUT", `evalIsolated timed out after ${timeoutMs}ms`)
          );
        }, timeoutMs ?? 1e4);
      }),
    ]);
  } finally {
    undefined;
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId);
    }
  }
}
async function checkPointMayHostClosedShadow(driver, b, c) {
  try {
    return (
      (await driver.evalIsolated(
        `/*agy:point-top-hit-may-host-closed-shadow:${b},${c}*/(${mayPointHitHostClosedShadow.toString()})(document,${b},${c})`
      )) === true
    );
  } catch {
    undefined;
    return true;
  }
}
async function assertPointNotCrossOriginFrame(driver, point) {
  let f = Math.round(Number(point.x)) || 0,
    g = Math.round(Number(point.y)) || 0,
    nonPierceableSubframeAt = await findNonPierceableSubframeAt(driver.subframes.reg, f, g),
    hitsCrossOriginFrame = false;
  try {
    hitsCrossOriginFrame = !!(await driver.evalIsolated(
      `/*agy:point-hits-cross-origin-frame:${f},${g}*/(${doesPointHitCrossOriginFrame.toString()})(document,${f},${g})`
    ));
  } catch {
    undefined;
    if (nonPierceableSubframeAt) {
      throwBlockedSubframeError(nonPierceableSubframeAt);
    }
    hitsCrossOriginFrame = false;
  }
  if (
    nonPierceableSubframeAt &&
    (hitsCrossOriginFrame || (await checkPointMayHostClosedShadow(driver, f, g)))
  ) {
    throwBlockedSubframeError(nonPierceableSubframeAt);
  }
  if (hitsCrossOriginFrame) {
    let smallestSubframeAtPoint = findSmallestSubframeAtPoint(driver.subframes, f, g) ?? "f1";
    throw Error(
      `UNSUPPORTED_IN_CROSS_ORIGIN_FRAME: Raw ${point.type} at (${f}, ${g}) lands in a cross-origin frame and cannot be delivered there. Act on its elements through refs instead, for example page.locator('ref=${smallestSubframeAtPoint}.e1').click() or .fill(...).`
    );
  }
}
async function isFocusOnCrossOriginShadowHost(driver) {
  let hasNonPierceable;
  try {
    hasNonPierceable = await hasNonPierceableSubframes(driver.subframes.reg);
  } catch {
    undefined;
    return true;
  }
  if (!hasNonPierceable) return false;
  try {
    return (await driver.evalIsolated(FOCUS_ON_SHADOW_HOST_SCRIPT)) === true;
  } catch {
    undefined;
    return true;
  }
}
async function assertFocusNotInCrossOriginFrame(driver, action) {
  let inCrossOriginFrame = isFocusInPiercedSubframe(driver.subframes);
  if (!inCrossOriginFrame)
    try {
      inCrossOriginFrame = !!(await driver.evalIsolated(FOCUS_IN_CROSS_ORIGIN_FRAME_SCRIPT));
    } catch {
      undefined;
      inCrossOriginFrame = await hasNonPierceableSubframes(driver.subframes.reg).catch(() => true);
    }
  inCrossOriginFrame ||= await isFocusOnCrossOriginShadowHost(driver);
  if (inCrossOriginFrame)
    throw Error(
      `UNSUPPORTED_IN_CROSS_ORIGIN_FRAME: ${action} cannot be delivered while focus is inside a cross-origin frame. Use its refs instead: page.locator('ref=f1.e1').fill('...') to enter text, or .click() to press a button.`
    );
}
function getWebviewUrl(driver) {
  try {
    if (
      driver.isWcvProxy &&
      typeof driver.webview.getWebContentsId === "function" &&
      driver.webview.getWebContentsId() <= 0
    )
      return;
    if (typeof driver.webview.getURL === "function") return driver.webview.getURL() || "";
  } catch {
    return;
  }
  return driver.webview.src || "";
}
function isWebviewBlank(driver) {
  driver = (getWebviewUrl(driver) ?? driver.webview.src ?? "").trim();
  return !driver || driver.toLowerCase() === "about:blank";
}
function isWebContentsNotReady(driver) {
  return (
    driver.isWcvProxy &&
    typeof driver.webview.whenWebContentsReady === "function" &&
    driver.webview.isWebContentsReady?.() !== true
  );
}
async function invokeHostWebMcpBridge(driver, invokeBridge, timeoutMs, signal, callId) {
  if (signal?.aborted) throw getAbortError(signal);
  if (!invokeBridge) return createActionFailure("Host WebMCP bridge is unavailable");
  let deadline = timeoutMs && timeoutMs > 0 ? Date.now() + timeoutMs : 0;
  await driver.ensureDomReady(
    deadline > 0 ? Math.max(1, deadline - Date.now()) : undefined,
    signal
  );
  if (signal?.aborted) throw getAbortError(signal);
  if (deadline > 0 && Date.now() >= deadline)
    return createActionFailure(`Timed out (${timeoutMs}ms)`);
  let driverWebContentsId = getDriverWebContentsId(driver);
  if (driverWebContentsId <= 0) return createActionFailure("Guest WebContents is not attached");
  let cancelCall = () => {
      if (callId) {
        driver.dialogNative
          ?.cancelWebviewWebMcpToolCall?.(driverWebContentsId, callId)
          ?.catch(() => false);
      }
    },
    timeoutId,
    onAbort;
  try {
    return await Promise.race([
      Promise.resolve()
        .then(() => invokeBridge(driverWebContentsId))
        .catch((error) =>
          createActionFailure(error instanceof Error ? error.message : String(error))
        ),
      new Promise((resolve, reject) => {
        if (signal) {
          onAbort = () => {
            cancelCall();
            reject(getAbortError(signal));
          };
          if (signal.aborted) {
            onAbort();
            return;
          }
          signal.addEventListener("abort", onAbort, {
            once: true,
          });
        }
        if (deadline > 0) {
          timeoutId = setTimeout(
            () => {
              cancelCall();
              resolve(
                callId
                  ? createActionFailure(
                      `OUTCOME_UNKNOWN: Timed out (${timeoutMs}ms); tool invocation may still have side-effected`,
                      "OUTCOME_UNKNOWN"
                    )
                  : createActionFailure(`Timed out (${timeoutMs}ms)`)
              );
            },
            Math.max(1, deadline - Date.now())
          );
        }
      }),
    ]);
  } finally {
    undefined;
    clearTimeout(timeoutId);
    if (onAbort) {
      signal?.removeEventListener("abort", onAbort);
    }
  }
}
function isWebviewLoading(driver) {
  try {
    return typeof driver.webview.isLoading === "function" && driver.webview.isLoading();
  } catch {
    return false;
  }
}
async function prepareHostKeyRedirect(adapter) {
  if (!adapter.isWcvProxy) {
    var ownerDocument = adapter.webview.ownerDocument;
    if (ownerDocument) {
      var activeElement = ownerDocument.activeElement,
        isOtherWebviewFocused =
          activeElement instanceof HTMLElement &&
          activeElement !== adapter.webview &&
          !adapter.webview.contains(activeElement) &&
          activeElement.tagName.toLowerCase() === "webview",
        isContainerHidden = isParentContainerHidden(adapter.webview);
      if (
        activeElement instanceof HTMLElement &&
        activeElement !== adapter.webview &&
        !adapter.webview.contains(activeElement) &&
        (isEditableTextTarget(activeElement) ||
          isOtherWebviewFocused ||
          (isContainerHidden &&
            activeElement !== ownerDocument.body &&
            activeElement !== ownerDocument.documentElement))
      ) {
        adapter.keyRedirect = {
          element: activeElement,
          range: isEditableTextTarget(activeElement)
            ? captureElementSelectionRange(ownerDocument, activeElement)
            : null,
        };
      } else {
        if (!(
          isFocusInsideWebview(adapter, activeElement) &&
          adapter.keyRedirect !== undefined &&
          ((adapter.guestKeyRedirectArmed && isEditableTextTarget(adapter.keyRedirect.element)) ||
            adapter.pendingImmediateRestoreTarget !== undefined ||
            adapter.pendingMouseUpRestoreTimer !== undefined)
        )) {
          adapter.keyRedirect = undefined;
        }
      }
      if (adapter.keyRedirect) {
        var isHiddenOrWebviewTarget =
            isContainerHidden || adapter.keyRedirect.element.tagName.toLowerCase() === "webview",
          documentKeyTracker = getDocumentKeyTracker(ownerDocument),
          now = Date.now(),
          msSinceLastKey = now - documentKeyTracker.lastKeyAt,
          shouldRestoreOnSteal =
            isHiddenOrWebviewTarget ||
            documentKeyTracker.composing ||
            (msSinceLastKey >= 0 && msSinceLastKey < 1e3);
        adapter.restoreFocusOnStealUntil = shouldRestoreOnSteal ? now + 1e3 : 0;
        if (isHiddenOrWebviewTarget) {
          if (adapter.guestKeyRedirectArmed) {
            disarmGuestKeyRedirect(adapter);
          }
        } else {
          if (isEditableTextTarget(adapter.keyRedirect.element)) {
            await armGuestKeyRedirect(adapter);
          }
        }
        return isHiddenOrWebviewTarget ||
          (shouldRestoreOnSteal && isFocusInsideWebview(adapter, activeElement))
          ? adapter.keyRedirect.element
          : undefined;
      }
    }
  }
}
function clearPendingFocusRestore(adapter) {
  if (adapter.pendingMouseUpRestoreTimer !== undefined) {
    clearTimeout(adapter.pendingMouseUpRestoreTimer);
    adapter.pendingMouseUpRestoreTimer = undefined;
  }
  adapter.pendingImmediateRestoreTarget = undefined;
}
function flushPendingFocusRestore(adapter, force = false) {
  var pendingImmediateRestoreTarget = adapter.pendingImmediateRestoreTarget,
    restoreFocusOnStealUntil = adapter.restoreFocusOnStealUntil,
    redirectedKeys =
      adapter.pendingRedirectedKeys.length > 0
        ? adapter.pendingRedirectedKeys.splice(0)
        : undefined;
  clearPendingFocusRestore(adapter);
  if (pendingImmediateRestoreTarget) {
    if (pendingImmediateRestoreTarget.isConnected && adapter.webview.isConnected) {
      let ownerDocument = pendingImmediateRestoreTarget.ownerDocument;
      if (ownerDocument && ownerDocument.activeElement !== pendingImmediateRestoreTarget) {
        if (isFocusInsideWebview(adapter, ownerDocument.activeElement)) {
          restoreFocusAndReplayKeys(adapter, redirectedKeys);
          if (!adapter.guestKeyRedirectArmed) {
            adapter.keyRedirect = undefined;
          }
          return;
        }
      } else {
        if (redirectedKeys) {
          force = !force && Date.now() <= restoreFocusOnStealUntil;
          restoreFocusAndReplayKeys(adapter, redirectedKeys, force);
          if (force) {
            adapter.restoreFocusOnStealUntil = restoreFocusOnStealUntil;
          }
          return;
        }
        if (!force && Date.now() <= restoreFocusOnStealUntil) return;
      }
    }
    adapter.restoreFocusOnStealUntil = 0;
    if (!adapter.guestKeyRedirectArmed) {
      adapter.keyRedirect = undefined;
    }
  } else if (redirectedKeys) restoreFocusAndReplayKeys(adapter, redirectedKeys);
  else if (force) {
    adapter.restoreFocusOnStealUntil = 0;
    if (!adapter.guestKeyRedirectArmed) adapter.keyRedirect = undefined;
  }
}
async function disarmGuestKeyRedirect(adapter) {
  if (adapter.guestKeyRedirectArmed) {
    adapter.guestKeyRedirectArmed = false;
    await invokeKeyRedirectMethod(adapter, "disarmKeyRedirect()");
  }
}
function isFocusInsideWebview(adapter, activeElement) {
  return (
    activeElement === adapter.webview ||
    (activeElement instanceof Node && adapter.webview.contains(activeElement))
  );
}
function restoreFocusAndReplayKeys(adapter, keys, keepArmed = false) {
  var keyRedirect = adapter.keyRedirect;
  if (keyRedirect) {
    var element = keyRedirect.element,
      range = keyRedirect.range;
    if (element.isConnected) {
      adapter.restoreFocusOnStealUntil = 0;
      var ownerDocument = element.ownerDocument;
      if (
        ownerDocument.activeElement !== element &&
        (element.focus({
          preventScroll: true,
        }),
        range)
      ) {
        let selection = ownerDocument.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      if (!keepArmed) {
        disarmGuestKeyRedirect(adapter);
      }
      if (!(adapter.guestKeyRedirectArmed || isEditableTextTarget(element))) {
        adapter.keyRedirect = undefined;
      }
      if (ownerDocument.activeElement === element && keys && keys.length !== 0) {
        var initialTextLength = element.isContentEditable ? (element.textContent ?? "").length : 0,
          initialAnchorNode =
            (keepArmed = element.isContentEditable ? ownerDocument.getSelection() : null) &&
            keepArmed.isCollapsed
              ? keepArmed.anchorNode
              : null,
          initialAnchorOffset =
            keepArmed && keepArmed.isCollapsed ? keepArmed.anchorOffset : undefined;
        for (let key of keys) {
          if (key.length === 1) ownerDocument.execCommand("insertText", false, key);
          else if (key === "Backspace") ownerDocument.execCommand("delete", false);
          else if (key === "Delete") ownerDocument.execCommand("forwardDelete", false);
        }
        keyRedirect.range =
          captureElementSelectionRange(ownerDocument, element) ?? keyRedirect.range;
        queueMicrotask(() => {
          if (ownerDocument.activeElement === element) {
            if (
              element.isContentEditable &&
              initialAnchorNode !== null &&
              initialAnchorOffset !== undefined
            ) {
              var insertedLength = (element.textContent ?? "").length - initialTextLength;
              let selection = ownerDocument.getSelection();
              if (
                insertedLength > 0 &&
                selection &&
                selection.isCollapsed &&
                selection.anchorNode !== null &&
                element.contains(selection.anchorNode)
              )
                if (initialAnchorNode.nodeType === Node.TEXT_NODE) {
                  if (
                    selection.anchorNode === initialAnchorNode &&
                    selection.anchorOffset < initialAnchorOffset + insertedLength
                  )
                    selection.collapse(
                      selection.anchorNode,
                      Math.min(
                        (selection.anchorNode.textContent ?? "").length,
                        initialAnchorOffset + insertedLength
                      )
                    );
                } else if (
                  (selection.anchorNode === initialAnchorNode &&
                    selection.anchorOffset === initialAnchorOffset) ||
                  (selection.anchorNode.nodeType === Node.TEXT_NODE &&
                    initialAnchorNode.contains(selection.anchorNode))
                ) {
                  insertedLength =
                    selection.anchorNode.nodeType === Node.TEXT_NODE ? selection.anchorNode : null;
                  if (!insertedLength) {
                    var walker = ownerDocument.createTreeWalker(
                      initialAnchorNode,
                      NodeFilter.SHOW_TEXT
                    );
                    for (
                      let textNode = walker.nextNode();
                      textNode !== null;
                      textNode = walker.nextNode()
                    )
                      insertedLength = textNode;
                  }
                  if (insertedLength) {
                    walker = (insertedLength.textContent ?? "").length;
                    if (
                      selection.anchorNode !== insertedLength ||
                      selection.anchorOffset < walker
                    ) {
                      selection.collapse(insertedLength, walker);
                    }
                  }
                }
            }
            if (adapter.keyRedirect === keyRedirect) {
              keyRedirect.range =
                captureElementSelectionRange(ownerDocument, element) ?? keyRedirect.range;
            }
          }
        });
      }
    } else {
      adapter.keyRedirect = undefined;
      disarmGuestKeyRedirect(adapter);
    }
  }
}
async function announceAgentKeyToGuest(adapter) {
  if (!adapter.isWcvProxy) {
    if (adapter.guestKeyRedirectArmed) {
      await invokeKeyRedirectMethod(adapter, "announceAgentKey()");
    } else {
      await adapter.lastKeyRedirectCall;
    }
  }
}
async function invokeKeyRedirectMethod(adapter, methodCall) {
  let lastKeyRedirectCall = (async () => {
    try {
      await evalInMainPageWithAgent(adapter, `globalThis.__agyPageAgent.${methodCall}`);
    } catch {}
  })();
  adapter.lastKeyRedirectCall = lastKeyRedirectCall;
  await lastKeyRedirectCall;
}
async function performWebviewNavigation(adapter, request) {
  let urlBeforeHistory = (
    adapter.getUrl() ||
    getWebviewUrl(adapter) ||
    adapter.webview.src ||
    ""
  ).trim();
  adapter.pageAgentInstalled = false;
  resetSubframeRegistry(adapter.subframes.reg);
  clearSameOriginGuestState(adapter);
  adapter.lastNavigationResponse = null;
  if (request.signal?.aborted) throw getAbortError(request.signal);
  let timeoutMs = request.timeoutMs && request.timeoutMs > 0 ? request.timeoutMs : 15e3,
    hasWebviewUrl = getWebviewUrl(adapter) !== undefined,
    src = adapter.webview.src || "",
    isInitialUrlLoad = request.type === "url" && !hasWebviewUrl;
  if (
    !isInitialUrlLoad &&
    (await adapter.ensureDomReady(undefined, request.signal), request.signal?.aborted)
  )
    throw getAbortError(request.signal);
  let waitOptions = {
    signal: request.signal,
    waitUntil: request.waitUntil,
    rejectOnTimeout: request.rejectOnTimeout,
  };
  if (request.type === "url") {
    let url = request.url || "about:blank",
      sameDocumentTarget = hasWebviewUrl && isSameDocumentHashUrl(url, urlBeforeHistory);
    await awaitWebviewNavigation(
      adapter,
      async (hasStartedLoading, isSettled, markLoadStarted) => {
        if (isInitialUrlLoad && getWebviewUrl(adapter) === undefined) {
          if (adapter.webview.src !== url) {
            adapter.webview.src = url;
          }
          if (url === "about:blank") return;
          await adapter.ensureDomReady(Math.min(timeoutMs, 5e3), request.signal);
          if (
            request.signal?.aborted ||
            isSettled() ||
            hasStartedLoading() ||
            isWebviewLoading(adapter)
          )
            return;
        }
        let webviewUrl = getWebviewUrl(adapter);
        if (hasWebviewUrl || webviewUrl !== url)
          if (
            hasWebviewUrl &&
            webviewUrl === "" &&
            src === url &&
            /^https?:\/\//i.test(url) &&
            isWebviewLoading(adapter)
          )
            markLoadStarted();
          else {
            var navAnnouncementBridge = getNavAnnouncementBridge(adapter);
            if (
              navAnnouncementBridge &&
              url &&
              !sameDocumentTarget &&
              (await adapter.announceNavigation(navAnnouncementBridge, {
                url: url,
              }),
              request.signal?.aborted)
            )
              return;
            if (typeof adapter.webview.loadURL === "function")
              try {
                await adapter.webview.loadURL(url);
              } catch {
                undefined;
                if (!(request.signal?.aborted || getWebviewUrl(adapter) !== undefined)) {
                  adapter.webview.src = url;
                }
              }
            else if (!request.signal?.aborted) adapter.webview.src = url;
          }
      },
      timeoutMs,
      {
        targetUrl: url,
        sameDocumentTarget: sameDocumentTarget,
        ...waitOptions,
      }
    );
  } else if (request.type === "back") {
    if (typeof adapter.webview.canGoBack !== "function" || adapter.webview.canGoBack())
      await awaitWebviewNavigation(
        adapter,
        wrapWithNavAnnouncement(
          adapter,
          {
            direction: "back",
          },
          request.signal,
          () => {
            adapter.webview.goBack();
          }
        ),
        timeoutMs,
        {
          urlBeforeHistory: urlBeforeHistory,
          ...waitOptions,
        }
      );
  } else if (request.type === "forward") {
    if (typeof adapter.webview.canGoForward !== "function" || adapter.webview.canGoForward())
      await awaitWebviewNavigation(
        adapter,
        wrapWithNavAnnouncement(
          adapter,
          {
            direction: "forward",
          },
          request.signal,
          () => {
            adapter.webview.goForward();
          }
        ),
        timeoutMs,
        {
          urlBeforeHistory: urlBeforeHistory,
          ...waitOptions,
        }
      );
  } else if (request.type === "reload")
    await awaitWebviewNavigation(
      adapter,
      wrapWithNavAnnouncement(
        adapter,
        {
          direction: "reload",
        },
        request.signal,
        () => {
          adapter.webview.reload();
        }
      ),
      timeoutMs,
      {
        targetUrl: urlBeforeHistory || undefined,
        sameDocumentTarget: false,
        ...waitOptions,
      }
    );
}
function awaitWebviewNavigation(adapter, triggerNavigation, timeoutMs, options) {
  var targetUrl = options?.targetUrl,
    isSameDocumentTarget = options?.sameDocumentTarget === true,
    urlBeforeHistory = options?.urlBeforeHistory,
    signal = options?.signal,
    waitUntil = options?.waitUntil,
    rejectOnTimeout = options?.rejectOnTimeout === true;
  if (signal?.aborted) return Promise.reject(getAbortError(signal));
  adapter.settledWithPendingSubresources = false;
  adapter.lastNavigationResponse = null;
  return new Promise((resolve, reject) => {
    var settled = false,
      didStartLoading = false,
      didNavigateInPage = false,
      didFailLoad = false,
      startGraceTimer,
      applyPendingPolicies = () => {
        var policy = adapter.pendingDialogPolicy;
        if (policy?.enabled && !isWebviewBlank(adapter)) {
          adapter.pendingDialogPolicy = undefined;
          adapter.setDialogPolicy(policy);
        }
        policy = adapter.pendingFileChooserPolicy;
        if (policy?.enabled && !isWebviewBlank(adapter)) {
          adapter.pendingFileChooserPolicy = undefined;
          adapter.setFileChooserPolicy(policy);
        }
      },
      cleanup = () => {
        clearTimeout(timeoutId);
        if (startGraceTimer !== undefined) {
          clearTimeout(startGraceTimer);
        }
        adapter.webview.removeEventListener("did-start-loading", onDidStartLoading);
        adapter.webview.removeEventListener("did-stop-loading", onDidStopLoading);
        adapter.webview.removeEventListener("did-fail-load", onDidFailLoad);
        adapter.webview.removeEventListener("did-navigate", onDidNavigate);
        adapter.webview.removeEventListener("dom-ready", onDomReady);
        adapter.webview.removeEventListener("did-navigate-in-page", onDidNavigateInPage);
        signal?.removeEventListener("abort", onAbort);
      },
      onAbort = () => {
        if (!settled) {
          settled = true;
          adapter.settledWithPendingSubresources = false;
          cleanup();
          reject(getAbortError(signal));
        }
      },
      settleNavigation = (url = false) => {
        if (!settled) {
          settled = true;
          adapter.settledWithPendingSubresources =
            !url &&
            (waitUntil === "domcontentloaded" || waitUntil === "commit") &&
            isWebviewLoading(adapter);
          cleanup();
          if (signal?.aborted) {
            adapter.settledWithPendingSubresources = false;
            reject(getAbortError(signal));
          } else {
            if (
              adapter.lastNavigationResponse === null &&
              !didFailLoad &&
              !didNavigateInPage &&
              !isSameDocumentTarget
            ) {
              url = (getWebviewUrl(adapter) || adapter.webview.src || "").trim();
              let didUrlChange =
                urlBeforeHistory !== undefined &&
                !!url &&
                stripUrlHash(url) !== stripUrlHash(urlBeforeHistory);
              if (
                (url =
                  targetUrl !== undefined ? url || targetUrl.trim() : didUrlChange ? url : "") &&
                url !== "about:blank" &&
                !url.toLowerCase().startsWith("chrome-error://") &&
                /^https?:\/\//i.test(url)
              ) {
                adapter.lastNavigationResponse = {
                  url: url,
                  status: 200,
                  statusText: "",
                };
              }
            }
            applyPendingPolicies();
            resolve();
          }
        }
      },
      onDidStopLoading = () => {
        var webviewUrl = getWebviewUrl(adapter);
        if (
          !targetUrl ||
          targetUrl === "about:blank" ||
          didStartLoading ||
          (webviewUrl !== undefined && webviewUrl !== "" && webviewUrl !== "about:blank")
        ) {
          settleNavigation(true);
        }
      },
      onDidFailLoad = (event) => {
        if (event.isMainFrame !== false) {
          didFailLoad = true;
          if (event.errorCode !== -3) {
            adapter.lastNavigationResponse = null;
          }
          settleNavigation(true);
        }
      },
      onDidStartLoading = () => {
        didStartLoading = true;
        adapter.settledWithPendingSubresources = false;
        if (startGraceTimer !== undefined) {
          clearTimeout(startGraceTimer);
          startGraceTimer = undefined;
        }
        applyPendingPolicies();
      },
      onDidNavigate = (event) => {
        if (event.isMainFrame !== false) {
          var url = getWebviewUrl(adapter),
            status = typeof event.url === "string" ? event.url.trim() : "";
          if (
            !targetUrl ||
            targetUrl === "about:blank" ||
            didStartLoading ||
            (status && status !== "about:blank") ||
            (url !== undefined && url !== "" && url !== "about:blank")
          ) {
            if (!(event.isSameDocument || event.isInPlace || isSameDocumentTarget)) {
              if (
                (url = status || url || targetUrl || "") &&
                url !== "about:blank" &&
                !url.toLowerCase().startsWith("chrome-error://")
              ) {
                status = event.httpResponseCode;
                status =
                  typeof status === "number" && Number.isFinite(status) && status > 0
                    ? Math.floor(status)
                    : /^https?:\/\//i.test(url)
                      ? 200
                      : 0;
                adapter.lastNavigationResponse = {
                  url: url,
                  status: status,
                  statusText: typeof event.httpStatusText === "string" ? event.httpStatusText : "",
                };
              }
            }
            applyPendingPolicies();
            if (waitUntil === "commit") settleNavigation();
          }
        }
      },
      onDomReady = () => {
        var webviewUrl = getWebviewUrl(adapter);
        if (
          !targetUrl ||
          targetUrl === "about:blank" ||
          didStartLoading ||
          (webviewUrl !== undefined && webviewUrl !== "" && webviewUrl !== "about:blank")
        ) {
          applyPendingPolicies();
          if (!(
            waitUntil !== "domcontentloaded" &&
            waitUntil !== "commit" &&
            isWebviewLoading(adapter)
          ))
            settleNavigation();
        }
      },
      onDidNavigateInPage = (event) => {
        if (event.isMainFrame !== false) {
          didNavigateInPage = true;
          if (!(
            waitUntil !== "commit" &&
            waitUntil !== "domcontentloaded" &&
            (isWebviewLoading(adapter) || didStartLoading)
          )) {
            settleNavigation();
          }
        }
      };
    adapter.webview.addEventListener("did-start-loading", onDidStartLoading);
    adapter.webview.addEventListener("did-stop-loading", onDidStopLoading);
    adapter.webview.addEventListener("did-fail-load", onDidFailLoad);
    adapter.webview.addEventListener("did-navigate", onDidNavigate);
    adapter.webview.addEventListener("dom-ready", onDomReady);
    adapter.webview.addEventListener("did-navigate-in-page", onDidNavigateInPage);
    signal?.addEventListener("abort", onAbort, {
      once: true,
    });
    var timeoutId = setTimeout(() => {
      if (!settled) {
        if (rejectOnTimeout) {
          settled = true;
          adapter.settledWithPendingSubresources = false;
          cleanup();
          reject(Error(`Navigation timeout of ${timeoutMs}ms exceeded`));
        } else {
          settleNavigation();
        }
      }
    }, timeoutMs);
    Promise.resolve()
      .then(() => {
        if (!settled && !signal?.aborted)
          return triggerNavigation(
            () => didStartLoading,
            () => settled,
            () => {
              didStartLoading = true;
            }
          );
      })
      .then(
        () => {
          if (!(settled || signal?.aborted || isWebviewLoading(adapter) || didStartLoading)) {
            startGraceTimer = setTimeout(() => {
              if (!(isWebviewLoading(adapter) || didStartLoading)) {
                settleNavigation();
              }
            }, adapter.navigationStartGraceMs);
          }
        },
        () => {
          if (!(settled || signal?.aborted)) {
            settleNavigation();
          }
        }
      );
  });
}
export function getBrowserPartition(email) {
  return (email = email?.trim().toLowerCase())
    ? `persist:hub-browser-${fnv1aHash(email).toString(16).padStart(8, "0")}`
    : "persist:hub-browser-anonymous";
}
export function findTextAnchorOffsets(fullText, anchors, contextLength) {
  function isWhitespaceCode(charCode) {
    return charCode === 32 || (charCode >= 9 && charCode <= 13) || charCode === 160;
  }
  function collapseWhitespace(input) {
    var result = "",
      inWhitespace = false;
    for (let u = 0; u < input.length; u++) {
      if (isWhitespaceCode(input.charCodeAt(u))) {
        if (!inWhitespace) result += " ";
        inWhitespace = true;
      } else {
        result += input[u];
        inWhitespace = false;
      }
    }
    return result;
  }
  function findBestMatch(text, targetText, beforeText, afterText) {
    if (!targetText) return -1;
    for (
      var maxScore =
          Math.min(beforeText.length, contextLength) + Math.min(afterText.length, contextLength),
        bestOffset = -1,
        bestScore = -1,
        index = 0;
      index <= text.length - targetText.length;
    ) {
      index = text.indexOf(targetText, index);
      if (index === -1) break;
      let score = 0;
      for (
        var beforeLimit = Math.min(beforeText.length, index, contextLength);
        score < beforeLimit &&
        text.charCodeAt(index - 1 - score) === beforeText.charCodeAt(beforeText.length - 1 - score);
      )
        score++;
      beforeLimit = index + targetText.length;
      let afterLimit = Math.min(afterText.length, text.length - beforeLimit, contextLength),
        afterScore = 0;
      for (
        ;
        afterScore < afterLimit &&
        text.charCodeAt(beforeLimit + afterScore) === afterText.charCodeAt(afterScore);
      )
        afterScore++;
      score += afterScore;
      if (score > bestScore && ((bestScore = score), (bestOffset = index), score === maxScore))
        break;
      index += 1;
    }
    return bestOffset;
  }
  function getCollapsedText() {
    if (collapsedCache) return collapsedCache;
    var text = "",
      start = [],
      end = [];
    for (let charIndex = 0; charIndex < fullText.length; charIndex++) {
      if (isWhitespaceCode(fullText.charCodeAt(charIndex))) {
        if (text.length > 0 && text.charCodeAt(text.length - 1) === 32) {
          end[end.length - 1] = charIndex;
          continue;
        }
        text += " ";
      } else text += fullText[charIndex];
      start.push(charIndex);
      end.push(charIndex);
    }
    return (collapsedCache = {
      text: text,
      start: start,
      end: end,
    });
  }
  var collapsedCache = null,
    results = [];
  for (let anchorIndex = 0; anchorIndex < anchors.length; anchorIndex++) {
    var anchor = anchors[anchorIndex],
      start = findBestMatch(fullText, anchor.text, anchor.beforeText, anchor.afterText);
    if (start !== -1) {
      results.push({
        start: start,
        end: start + anchor.text.length,
      });
      continue;
    }
    start = getCollapsedText();
    let collapsedTarget = collapseWhitespace(anchor.text),
      collapsedBefore = collapseWhitespace(anchor.beforeText);
    anchor = collapseWhitespace(anchor.afterText);
    let collapsedOffset = findBestMatch(start.text, collapsedTarget, collapsedBefore, anchor);
    if (
      collapsedOffset === -1 &&
      collapsedTarget.trim() &&
      collapsedTarget.trim() !== collapsedTarget
    ) {
      collapsedTarget = collapsedTarget.trim();
      collapsedOffset = findBestMatch(start.text, collapsedTarget, collapsedBefore, anchor);
    }
    results.push(
      collapsedOffset === -1
        ? null
        : {
            start: start.start[collapsedOffset],
            end: start.end[collapsedOffset + collapsedTarget.length - 1] + 1,
          }
    );
  }
  return results;
}
function isValidFiniteRect(rect) {
  return typeof rect !== "object" || rect === null
    ? false
    : Number.isFinite(rect.x) &&
        Number.isFinite(rect.y) &&
        Number.isFinite(rect.width) &&
        Number.isFinite(rect.height);
}
function isValidSelectionLocator(locator) {
  return typeof locator === "string" && locator.length > 0 && locator.length <= 512;
}
export function parseBrowserSelectionMessage(message, prefix = "__AGY_BROWSER_SELECTION__") {
  if (!message.startsWith(prefix)) return null;
  try {
    var parsed = JSON.parse(message.slice(prefix.length));
  } catch {
    return null;
  }
  if (typeof parsed !== "object" || parsed === null) return null;
  message = parsed;
  if (message.v !== 1) return null;
  switch (message.kind) {
    case "selection":
      return typeof message.text !== "string" ||
        message.text.length > 8192 ||
        typeof message.beforeText !== "string" ||
        message.beforeText.length > 8192 ||
        typeof message.afterText !== "string" ||
        message.afterText.length > 8192 ||
        (message.rawSelectionText !== undefined &&
          (typeof message.rawSelectionText !== "string" ||
            message.rawSelectionText.length > 8192)) ||
        !Array.isArray(message.rects) ||
        message.rects.length > 128 ||
        !message.rects.every(isValidFiniteRect) ||
        (message.locator !== undefined && !isValidSelectionLocator(message.locator)) ||
        (message.isElementSelection !== undefined &&
          typeof message.isElementSelection !== "boolean") ||
        (message.isElementSelection === true && !isValidSelectionLocator(message.locator)) ||
        (message.sensitive !== undefined && typeof message.sensitive !== "boolean")
        ? null
        : message;
    case "rects":
      return !Array.isArray(message.rects) ||
        message.rects.length > 128 ||
        !message.rects.every(isValidFiniteRect)
        ? null
        : message;
    case "clear":
      return message.unreachableFrame === undefined || typeof message.unreachableFrame === "boolean"
        ? message
        : null;
    case "chord":
      return message.chord !== "comment" && message.chord !== "quote" && message.chord !== "find"
        ? null
        : message;
    case "anchors":
      return !Array.isArray(message.anchors) ||
        message.anchors.length > 512 ||
        !message.anchors.every((anchor) =>
          typeof anchor !== "object" || anchor === null
            ? false
            : typeof anchor.id === "string" &&
              anchor.id.length <= 8192 &&
              Array.isArray(anchor.rects) &&
              anchor.rects.length <= 128 &&
              anchor.rects.every(isValidFiniteRect)
        )
        ? null
        : message;
    case "open-tab":
      return typeof message.url !== "string" ||
        message.url.length === 0 ||
        message.url.length > 8192 ||
        !/^https?:\/\//i.test(message.url)
        ? null
        : message;
    case "force-context-menu":
      return Number.isFinite(message.x) && Number.isFinite(message.y) ? message : null;
    case "inspect-exit":
    case "activate-draft":
      return message;
    default:
      return null;
  }
}
function installBrowserSelectionWatcher(
  messagePrefix,
  contextLength,
  maxTextLength,
  maxRects,
  maxAnchors = 512,
  isTrustedEvent = (event) => event.isTrusted,
  findAnchorOffsets = findTextAnchorOffsets,
  enableHighlights = false,
  highlightName = "c-comment",
  enableFindChord = false
) {
  function hasNonCollapsedSelection(shadowRoots) {
    var selection = shadowRoots.getSelection();
    if (selection && selection.rangeCount > 0 && !selection.isCollapsed) return true;
    shadowRoots = getShadowRootsInDoc(shadowRoots);
    if (
      shadowRoots.some((item) => {
        item = item.getSelection?.();
        return !(!(item && item.rangeCount > 0) || item.isCollapsed);
      })
    )
      return true;
    if (shadowRoots.length > 0 && selection && typeof selection.getComposedRanges === "function")
      try {
        return selection
          .getComposedRanges({
            shadowRoots: shadowRoots,
          })
          .some((item) => !item.collapsed);
      } catch {}
    return false;
  }
  function scheduleFrameUpdate() {
    if (selectionRafId === 0 && (activeSelection || map.size !== 0 || isInspectMode)) {
      selectionRafId = hostWindow.requestAnimationFrame(() => {
        selectionRafId = 0;
        if (isInspectMode) {
          updateIframeShields();
          if (hoveredInspectEl !== null) {
            renderInspectHighlight();
          }
        }
        if (map.size > 0) {
          emitCommentAnchors();
        }
        if (activeSelection && !activeSelection.isCollapsed()) {
          var connectedSlices = activeSelection.slices.filter((slice) =>
            isConnectedNode(slice.node)
          );
          if (connectedSlices.length > 0) {
            emitMessage({
              v: 1,
              kind: "rects",
              rects: measureSlicesRects(connectedSlices, new Map(), activeSelection.fallbackRange),
            });
          }
        }
      });
    }
  }
  function isEditableTarget(curEl) {
    for (curEl = isElementNode(curEl) ? curEl : curEl ? getComposedParent(curEl) : null; curEl;) {
      var Fa = curEl.tagName.toUpperCase();
      if (Fa === "INPUT" || Fa === "TEXTAREA" || Fa === "SELECT") return true;
      Fa = curEl.getAttribute("contenteditable");
      if (Fa !== null) {
        Fa = Fa.trim().toLowerCase();
        if (Fa === "false") break;
        if (Fa === "" || Fa === "true" || Fa === "plaintext-only") return true;
      }
      if (isStyledElement(curEl) && curEl.isContentEditable) return true;
      Fa = (curEl.getAttribute("role") || "").trim().toLowerCase();
      if (
        (Fa === "textbox" || Fa === "searchbox" || Fa === "combobox") &&
        curEl.getAttribute("aria-readonly") !== "true"
      )
        return true;
      Fa = getOwnerDoc(curEl);
      if (curEl === Fa.body || curEl === Fa.documentElement) break;
      curEl = getComposedParent(curEl);
    }
    return false;
  }
  function detachFrameDoc(frameDoc) {
    var Fa = map2.get(frameDoc);
    if (Fa) {
      map2.delete(frameDoc);
      for (let cleanup of Fa.cleanups) cleanup();
      pruneShadowRoots();
      clearDocHighlight(frameDoc);
      Fa =
        !isUninstalled &&
        !isInspectMode &&
        activeSelection !== null &&
        (activeSelectionDoc === frameDoc ||
          activeSelection.slices.some((slice) => getOwnerDoc(slice.node) === frameDoc) ||
          (activeSelection.fallbackRange !== null &&
            getOwnerDoc(activeSelection.fallbackRange.startContainer) === frameDoc));
      if (activeSelectionDoc === frameDoc) {
        activeSelectionDoc = document;
      }
      if (Fa) {
        clearDocSelections(frameDoc);
        activeSelectionText = lastSelectionScope = activeSelection = null;
        clearTimeout(selectionSyncTimer);
        selectionSyncTimer = undefined;
        hasPendingSelection = false;
        resetForceContextMenu();
        emitMessage({
          v: 1,
          kind: "clear",
        });
      }
    }
  }
  function withFrameVisitCache(callback) {
    if (visitedDocsMap) return callback();
    var map = new Map();
    visitedDocsMap = map;
    try {
      return callback();
    } finally {
      if (visitedDocsMap === map) {
        visitedDocsMap = null;
      }
    }
  }
  function scanDocFrames(rootDoc, depth, collectShadows = false, skipRootShadows = false) {
    if (!(depth > 3 || hasVisitedDoc(rootDoc, collectShadows))) {
      if (
        collectShadows &&
        !skipRootShadows &&
        (skipRootShadows = rootDoc.documentElement || rootDoc.body)
      ) {
        collectShadowRoots(skipRootShadows);
      }
      visitedDocsMap?.set(rootDoc, !(!collectShadows && !visitedDocsMap.get(rootDoc)));
      for (let rootContainer of [rootDoc, ...getShadowRootsInDoc(rootDoc)])
        for (let iframeEl of Array.from(rootContainer.querySelectorAll("iframe"))) {
          if (isIframeElement(iframeEl)) attachFrameEl(iframeEl, depth, collectShadows);
        }
    }
  }
  function attachFrameEl(frameEl, depth, collectShadows = false) {
    if (!(isUninstalled || depth > 3)) {
      var frameDoc = getIframeContentDoc(frameEl),
        defaultView = frameDoc?.defaultView ?? null;
      for (let [existingDoc, existingEntry] of Array.from(map2)) {
        var Fb = existingDoc;
        if ((existingEntry.frameEl === frameEl && Fb !== frameDoc) || !getIframeChain(Fb)) {
          detachFrameDoc(Fb);
        }
      }
      if (frameDoc && defaultView && getIframeChain(frameDoc)) {
        if (map2.has(frameDoc)) {
          if (collectShadows && (kc = frameDoc.documentElement || frameDoc.body))
            collectShadowRoots(kc);
        } else {
          let cleanups = [];
          Fb = (eventType, listener, useCapture = true) => {
            defaultView.addEventListener(eventType, listener, useCapture);
            cleanups.push(() => defaultView.removeEventListener(eventType, listener, useCapture));
          };
          let addDocListener = (eventType, listener, useCapture = true) => {
            frameDoc.addEventListener(eventType, listener, useCapture);
            cleanups.push(() => frameDoc.removeEventListener(eventType, listener, useCapture));
          };
          map2.set(frameDoc, {
            frameEl: frameEl,
            cleanups: cleanups,
          });
          frameEl = () => detachFrameDoc(frameDoc);
          Fb("mousemove", onInspectMouseMove);
          defaultView.addEventListener("wheel", onInspectWheel, {
            capture: true,
            passive: true,
          });
          cleanups.push(() => defaultView.removeEventListener("wheel", onInspectWheel, true));
          for (var kc of ["pointerdown", "pointerup", "mousedown", "mouseup"])
            Fb(kc, onInspectPointerEvent);
          Fb("click", onInspectClick);
          Fb("auxclick", onInspectAuxClick);
          Fb("pointermove", onPointerMove);
          Fb("pointerup", onPointerUp);
          Fb("pointercancel", cancelPendingDrag);
          Fb("contextmenu", onContextMenu);
          Fb("dragend", cancelPendingDrag);
          Fb("blur", onWindowBlur, false);
          Fb("scroll", scheduleFrameUpdate);
          Fb("resize", scheduleFrameUpdate, false);
          Fb("keydown", onKeyDown);
          Fb("keyup", onKeyUp);
          Fb("pagehide", frameEl, false);
          Fb("unload", frameEl, false);
          addDocListener("selectionchange", onSelectionChange, false);
          addDocListener("pointerdown", onPointerDown);
          addDocListener("mousedown", onMouseDown);
          addDocListener("load", onFrameLoad);
          addDocListener("focusin", onFocusIn);
          addDocListener("click", onDraftAnchorClick);
          if ((kc = frameDoc.documentElement || frameDoc.body)) {
            collectShadowRoots(kc);
          }
          if (map.size > 0) {
            syncMutationObservers();
          }
        }
        if (depth < 3) {
          scanDocFrames(frameDoc, depth + 1, collectShadows, true);
        }
      }
    }
  }
  function syncAttachedFrames(collectShadows = false) {
    if (!hasVisitedDoc(document, collectShadows)) {
      for (let frameDoc of Array.from(map2.keys())) {
        if (!getIframeChain(frameDoc)) detachFrameDoc(frameDoc);
      }
      scanDocFrames(document, 1, collectShadows);
    }
  }
  function getAttachedFrameDocs(collectShadows = false) {
    syncAttachedFrames(collectShadows);
    return Array.from(map2.keys());
  }
  function onFrameLoad(event) {
    if (!isUninstalled) {
      withFrameVisitCache(() => {
        if (attachIfIframe(event.target, true)) {
          if (isInspectMode) {
            updateIframeShields();
            renderInspectHighlight();
          }
          syncUnreachableFrameState();
          if (map.size > 0) {
            syncMutationObservers();
            resolveCommentAnchors();
            emitCommentAnchors();
          }
        }
      });
    }
  }
  function onFocusIn(event) {
    if (!isUninstalled) {
      var eventPath = typeof event.composedPath === "function" ? event.composedPath() : [];
      for (let pathTarget of eventPath.length > 0 ? eventPath : [event.target])
        attachIfIframe(pathTarget);
      syncUnreachableFrameState();
    }
  }
  var hostWindow = window;
  if (
    hostWindow.agyBrowserSelectionWatcherInstalled &&
    typeof hostWindow.agyBrowserSelectionSync === "function"
  )
    hostWindow.agyBrowserSelectionSync();
  else {
    var defineWindowGlobal = (globalName, value) => {
      try {
        Object.defineProperty(window, globalName, {
          value: value,
          writable: false,
          enumerable: false,
          configurable: true,
        });
      } catch {}
    };
    defineWindowGlobal("agyBrowserSelectionWatcherInstalled", true);
    var activeSelection = null,
      lastSelectionScope = null,
      map3 = new Map(),
      map4 = new Map(),
      map = new Map(),
      lastAnchorsJson = "",
      mutationRefreshTimer,
      domObserver = null,
      isObservingDom = false,
      weakSet = new WeakSet(),
      weakSet2 = new WeakSet(),
      set = new Set(),
      activeSelectionDoc = document,
      inUnreachableFrame = false,
      map2 = new Map(),
      observerOptions = {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ["style", "class", "hidden", "aria-hidden"],
      },
      set2 = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE", "SVG"]),
      isInspectMode = false,
      inspectOverlayHost = null,
      inspectShieldLayer = null,
      iframeShieldElements = [],
      isWheelPassthrough = false,
      wheelRestoreTimer,
      inspectHighlightBox = null,
      hoveredInspectEl = null,
      inspectRafId = 0,
      inspectMouseX = 0,
      inspectMouseY = 0,
      cursor = "",
      lastInspectedSelection = null,
      logMessage = console.log.bind(console),
      stringify = JSON.stringify,
      emitMessage = (payload) => {
        logMessage(messagePrefix + stringify(payload));
      },
      zeroWidthRegex = /[\u200B\u2060\uFEFF]/,
      stripZeroWidth = (text) =>
        zeroWidthRegex.test(text) ? text.replace(/[\u200B\u2060\uFEFF]/g, "") : text,
      getNodeType = (val) =>
        val && typeof val === "object" && "nodeType" in val
          ? typeof val.nodeType === "number"
            ? val.nodeType
            : 0
          : 0,
      isDomNode = (val) => getNodeType(val) > 0,
      isElementNode = (val) => getNodeType(val) === 1,
      isTextNode = (val) => getNodeType(val) === 3,
      isDocumentNode = (val) => getNodeType(val) === 9,
      isShadowRoot = (val) =>
        isDomNode(val) && val.nodeType === 11 && "host" in val && isElementNode(val.host),
      isStyledElement = (val) => isElementNode(val) && "style" in val,
      isTag = (el, tagName) => isElementNode(el) && el.tagName.toUpperCase() === tagName,
      isIframeElement = (el) => isTag(el, "IFRAME"),
      isSlotElement = (el) => isTag(el, "SLOT") && "assignedNodes" in el,
      isInputElement = (el) => isTag(el, "INPUT"),
      isTextareaElement = (shadowRoots) => isTag(shadowRoots, "TEXTAREA"),
      isLabelElement = (el) => isTag(el, "LABEL"),
      ownerDocument = document.documentElement?.ownerDocument ?? document,
      getOwnerDoc = (targetNode) =>
        isDocumentNode(targetNode)
          ? targetNode === ownerDocument
            ? document
            : targetNode
          : (targetNode = targetNode.ownerDocument) && targetNode !== ownerDocument
            ? targetNode
            : document,
      db = (el) => (getOwnerDoc(el).defaultView ?? hostWindow).getComputedStyle?.(el) ?? null,
      getIframeContentDoc = (frameEl) => {
        if (!isIframeElement(frameEl)) return null;
        try {
          return frameEl.contentDocument?.defaultView ? frameEl.contentDocument : null;
        } catch {
          return null;
        }
      },
      getIframeChain = (doc) => {
        var frameChain = [];
        for (let depth = 0; doc !== document && depth < 3; depth++) {
          let frameEl = null;
          try {
            frameEl = doc.defaultView?.frameElement ?? null;
          } catch {
            return null;
          }
          if (
            !isIframeElement(frameEl) ||
            !frameEl.isConnected ||
            getIframeContentDoc(frameEl) !== doc
          )
            return null;
          frameChain.push(frameEl);
          doc = getOwnerDoc(frameEl);
        }
        return doc === document ? frameChain : null;
      },
      isConnectedNode = (targetNode) =>
        !!targetNode &&
        (isDocumentNode(targetNode) || targetNode.isConnected) &&
        !!getIframeChain(getOwnerDoc(targetNode)),
      getShadowRootsInDoc = (doc) =>
        Array.from(set).filter(
          (item) => isConnectedNode(item.host) && getOwnerDoc(item.host) === doc
        ),
      parseCssPx = (cssValue) => parseFloat(cssValue || "0") || 0,
      getContentBox = (el) => {
        var [rect, style] = [el.getBoundingClientRect(), db(el)],
          borderLeft = parseCssPx(style?.borderLeftWidth) || el.clientLeft || 0;
        el = parseCssPx(style?.borderTopWidth) || el.clientTop || 0;
        var [paddingLeft, paddingTop] = [
            parseCssPx(style?.paddingLeft),
            parseCssPx(style?.paddingTop),
          ],
          contentWidth =
            rect.width -
            borderLeft -
            parseCssPx(style?.borderRightWidth) -
            paddingLeft -
            parseCssPx(style?.paddingRight),
          contentHeight =
            rect.height -
            el -
            parseCssPx(style?.borderBottomWidth) -
            paddingTop -
            parseCssPx(style?.paddingBottom);
        return {
          x: rect.left + borderLeft + paddingLeft,
          y: rect.top + el + paddingTop,
          w: Math.max(0, contentWidth),
          h: Math.max(0, contentHeight),
        };
      },
      getIframeContentBoxes = (doc, map2) => {
        if (map2?.has(doc)) return map2.get(doc) ?? null;
        var boxes = getIframeChain(doc)?.map(getContentBox) ?? null;
        map2?.set(doc, boxes);
        return boxes;
      },
      clipRectToViewport = (rect, doc, map2) => {
        doc = rect.width > 0 && rect.height > 0 ? getIframeContentBoxes(doc, map2) : null;
        if (!doc) return null;
        var [initLeft, initTop, initRight, initBottom] = [
          rect.left,
          rect.top,
          rect.left + rect.width,
          rect.top + rect.height,
        ];
        rect = initLeft;
        map2 = initTop;
        var clippedRight = initRight,
          clippedBottom = initBottom;
        for (let frameBox of doc) {
          [rect, map2] = [
            Math.max(rect + frameBox.x, frameBox.x),
            Math.max(map2 + frameBox.y, frameBox.y),
          ];
          [clippedRight, clippedBottom] = [
            Math.min(clippedRight + frameBox.x, frameBox.x + frameBox.w),
            Math.min(clippedBottom + frameBox.y, frameBox.y + frameBox.h),
          ];
          if (clippedRight <= rect || clippedBottom <= map2) return null;
        }
        return {
          x: rect,
          y: map2,
          width: clippedRight - rect,
          height: clippedBottom - map2,
        };
      },
      toTopViewportPoint = (clientX, clientY, doc) => {
        doc = getIframeChain(doc);
        if (!doc) return null;
        for (let frameEl of doc) {
          doc = getContentBox(frameEl);
          [clientX, clientY] = [clientX + doc.x, clientY + doc.y];
        }
        return {
          x: clientX,
          y: clientY,
        };
      },
      getComposedParent = (targetNode) => {
        if ((isElementNode(targetNode) || isTextNode(targetNode)) && targetNode.assignedSlot)
          return targetNode.assignedSlot;
        if (targetNode.parentElement) return targetNode.parentElement;
        targetNode = targetNode.getRootNode?.();
        return isShadowRoot(targetNode) ? targetNode.host : null;
      },
      isComposedAncestor = (ancestor, targetNode) => {
        for (; targetNode; targetNode = getComposedParent(targetNode))
          if (targetNode === ancestor) return true;
        return false;
      },
      closestComposed = (node, selector) => {
        for (
          node = isElementNode(node) ? node : node ? getComposedParent(node) : null;
          node;
          node = getComposedParent(node)
        )
          if (node.matches(selector)) return node;
        return null;
      },
      getDiffSideCell = (node) =>
        (node = closestComposed(node, '[data-side="left"], [data-side="right"]')) &&
        closestComposed(node, "table")
          ? node
          : null,
      getUserSelectValue = (style) =>
        (style?.userSelect || style?.webkitUserSelect || "").trim().toLowerCase(),
      getCachedUserSelect = (el, styleCache) => {
        var cachedEntry = styleCache.get(el);
        if (cachedEntry?.userSelect !== undefined) return cachedEntry.userSelect;
        var userSelect = getUserSelectValue(db(el));
        styleCache.set(
          el,
          cachedEntry
            ? {
                ...cachedEntry,
                userSelect: userSelect,
              }
            : {
                subtreeHidden: false,
                selfHidden: false,
                userSelect: userSelect,
              }
        );
        return userSelect;
      },
      isUserSelectNone = (userSelectVal) =>
        userSelectVal === "none"
          ? true
          : userSelectVal === "text" || userSelectVal === "all" || userSelectVal === "contain"
            ? false
            : undefined,
      isSelectionBlocked = (node, blockedCache, styleCache, allowContentTextOverride = true) => {
        node = isElementNode(node) ? node : getComposedParent(node);
        if (!node) return false;
        var sb = blockedCache.get(node);
        if (sb !== undefined) return sb;
        if (
          allowContentTextOverride &&
          ((sb = (allowContentTextOverride = closestComposed(node, ".contentText"))
            ? getComposedParent(allowContentTextOverride)
            : null),
          allowContentTextOverride &&
            sb &&
            getCachedUserSelect(allowContentTextOverride, styleCache) === "none" &&
            getCachedUserSelect(sb, styleCache) === "none")
        ) {
          styleCache = false;
          for (sb = node; sb && sb !== allowContentTextOverride; sb = getComposedParent(sb))
            if (isStyledElement(sb)) {
              var selectNone = isUserSelectNone(getUserSelectValue(sb.style));
              if (selectNone !== undefined) {
                styleCache = selectNone;
                break;
              }
            }
          blockedCache.set(node, styleCache);
          return styleCache;
        }
        allowContentTextOverride = [];
        for (sb = false; node; node = getComposedParent(node)) {
          selectNone = blockedCache.get(node);
          if (selectNone !== undefined) {
            sb = selectNone;
            break;
          }
          allowContentTextOverride.push(node);
        }
        for (node = allowContentTextOverride.length - 1; node >= 0; node--) {
          selectNone = isUserSelectNone(
            getCachedUserSelect(allowContentTextOverride[node], styleCache)
          );
          if (selectNone !== undefined) sb = selectNone;
          blockedCache.set(allowContentTextOverride[node], sb);
        }
        return sb;
      },
      getDiffSideScope = (slices, side) => {
        if (
          closestComposed(slices, ".unified") ||
          closestComposed(side, ".unified") ||
          closestComposed(slices, ".thread-group")
        )
          return null;
        slices = getDiffSideCell(slices);
        side = slices?.getAttribute("data-side");
        return !slices || (side !== "left" && side !== "right")
          ? null
          : {
              kind: "side",
              root: slices.getRootNode(),
              side: side,
            };
      },
      isExcludedFromSideScope = (node, scope, blockedCache, styleCache) => {
        if (closestComposed(node, ".unified")) return true;
        var sideCell = getDiffSideCell(node);
        return (
          !sideCell ||
          sideCell.getRootNode() !== scope.root ||
          closestComposed(node, ".thread-group") !== null ||
          sideCell.getAttribute("data-side") !== scope.side ||
          isSelectionBlocked(node, blockedCache, styleCache)
        );
      },
      getDiffRowKey = (node) => closestComposed(node, "tr") ?? getDiffSideCell(node),
      needsRowNewline = (prevText, nextText, prevRowKey, nextRowKey) =>
        !(
          !prevRowKey ||
          !nextRowKey ||
          prevRowKey === nextRowKey ||
          prevText.endsWith("\n") ||
          nextText.startsWith("\n")
        ),
      pruneShadowRoots = () => {
        for (let shadowRoot of set) {
          if (!isConnectedNode(shadowRoot.host)) {
            shadowRoot.removeEventListener("scroll", scheduleFrameUpdate, true);
            shadowRoot.removeEventListener("load", onFrameLoad, true);
            set.delete(shadowRoot);
          }
        }
      },
      trackShadowRoot = (shadowRoot) => {
        if (isConnectedNode(shadowRoot.host)) {
          if (domObserver && isObservingDom && !weakSet.has(shadowRoot)) {
            weakSet.add(shadowRoot);
            domObserver.observe(shadowRoot, observerOptions);
          }
          if (!set.has(shadowRoot)) {
            set.add(shadowRoot);
            shadowRoot.addEventListener("scroll", scheduleFrameUpdate, true);
            shadowRoot.addEventListener("load", onFrameLoad, true);
          }
        }
      },
      syncMutationObservers = () => {
        if (domObserver)
          if (map.size === 0) {
            if (isObservingDom) {
              domObserver.disconnect();
              isObservingDom = false;
              weakSet = new WeakSet();
              weakSet2 = new WeakSet();
            }
          } else {
            for (let doc of [
              document,
              ...Array.from(map2.keys()).filter((item) => getIframeChain(item) !== null),
            ]) {
              let documentElement = doc.documentElement || doc.body;
              if (documentElement && !weakSet2.has(doc)) {
                weakSet2.add(doc);
                domObserver.observe(documentElement, observerOptions);
                isObservingDom = true;
              }
            }
            for (let shadowRoot of set) {
              if (isConnectedNode(shadowRoot.host)) trackShadowRoot(shadowRoot);
            }
          }
      },
      collectShadowRoots = (rootEl) => {
        pruneShadowRoots();
        var shadowRoots = [],
          scanSubtree = (subtreeRoot) => {
            if (isElementNode(subtreeRoot) && subtreeRoot.shadowRoot) {
              var sb = subtreeRoot.shadowRoot;
              trackShadowRoot(sb);
              shadowRoots.push(sb);
              scanSubtree(sb);
            }
            subtreeRoot = getOwnerDoc(subtreeRoot).createTreeWalker(
              subtreeRoot,
              NodeFilter.SHOW_ELEMENT
            );
            for (sb = subtreeRoot.nextNode(); sb; sb = subtreeRoot.nextNode()) {
              if (isElementNode(sb) && sb.shadowRoot) {
                sb = sb.shadowRoot;
                trackShadowRoot(sb);
                shadowRoots.push(sb);
                scanSubtree(sb);
              }
            }
          };
        if (rootEl) {
          scanSubtree(rootEl);
        }
        return shadowRoots;
      },
      isElementHidden = (el, styleCache) => {
        var Ua = el ? getOwnerDoc(el).documentElement : null;
        if (!el || el === Ua) return false;
        var fb = styleCache.get(el);
        if (fb !== undefined) return fb.selfHidden;
        fb = [];
        var curEl = el;
        for (el = false; curEl && curEl !== Ua;) {
          var subtreeHidden = styleCache.get(curEl);
          if (subtreeHidden !== undefined) {
            el = subtreeHidden.subtreeHidden;
            break;
          }
          fb.push(curEl);
          curEl = getComposedParent(curEl);
        }
        var isSelfHidden = false;
        for (Ua = fb.length - 1; Ua >= 0; Ua--) {
          curEl = fb[Ua];
          if (el) {
            isSelfHidden = true;
            styleCache.set(curEl, {
              subtreeHidden: true,
              selfHidden: true,
            });
            continue;
          }
          el = curEl.tagName.toUpperCase();
          if (
            el === "SCRIPT" ||
            el === "STYLE" ||
            el === "NOSCRIPT" ||
            el === "TEMPLATE" ||
            el === "SVG" ||
            curEl.hasAttribute("hidden") ||
            curEl.hasAttribute("data-agy-inspect-overlay") ||
            curEl.getAttribute("aria-hidden") === "true"
          ) {
            isSelfHidden = el = true;
            styleCache.set(curEl, {
              subtreeHidden: true,
              selfHidden: true,
            });
            continue;
          }
          let selfHidden = (subtreeHidden = false),
            userSelect;
          if ((el = db(curEl))) {
            selfHidden =
              (subtreeHidden = el.display === "none" || el.opacity === "0") ||
              el.visibility === "hidden" ||
              el.visibility === "collapse";
            userSelect = getUserSelectValue(el);
          }
          el = subtreeHidden;
          isSelfHidden = selfHidden;
          styleCache.set(curEl, {
            subtreeHidden: subtreeHidden,
            selfHidden: selfHidden,
            userSelect: userSelect,
          });
        }
        return isSelfHidden;
      },
      isNodeHidden = (node, styleCache) =>
        isElementHidden(isElementNode(node) ? node : getComposedParent(node), styleCache),
      measureSlicesRects = (
        slices,
        styleCache = new Map(),
        fallbackRange = null,
        map2 = new Map()
      ) => {
        var rects = [],
          reachedLimit = false,
          addSliceRects = (node, start, end) => {
            if (
              stripZeroWidth((node.nodeValue || "").slice(start, end)).trim() &&
              !isNodeHidden(node, styleCache)
            ) {
              var nodeDoc = getOwnerDoc(node),
                Pb = nodeDoc.createRange();
              Pb.setStart(node, start);
              Pb.setEnd(node, end);
              node = Pb.getClientRects();
              for (start = 0; start < node.length; start++) {
                if ((Pb = end = clipRectToViewport(node[start], nodeDoc, map2))) {
                  a: {
                    if ((Pb = rects.length > 0 ? rects[rects.length - 1] : null)) {
                      var Rc = Math.max(Pb.y, end.y),
                        $d = Math.min(Pb.y + Pb.height, end.y + end.height),
                        Id = Math.min(Pb.height, end.height);
                      let isAdjacentHorizontal = end.x >= Pb.x - 2 && end.x <= Pb.x + Pb.width + 12;
                      if (Id > 0 && $d - Rc >= Id * 0.4 && isAdjacentHorizontal) {
                        Rc = Math.min(Pb.x, end.x);
                        $d = Math.max(Pb.x + Pb.width, end.x + end.width);
                        Id = Math.min(Pb.y, end.y);
                        end = Math.max(Pb.y + Pb.height, end.y + end.height);
                        Pb.x = Rc;
                        Pb.y = Id;
                        Pb.width = $d - Rc;
                        Pb.height = end - Id;
                        end = true;
                        break a;
                      }
                    }
                    if (rects.length >= maxRects) {
                      reachedLimit = true;
                      end = false;
                    } else {
                      rects.push({
                        x: end.x,
                        y: end.y,
                        width: end.width,
                        height: end.height,
                      });
                      end = true;
                    }
                  }
                  Pb = !end;
                }
                if (Pb) break;
              }
            }
          };
        for (let index = 0; index < slices.length && !reachedLimit; index++) {
          if (slices[index].start < slices[index].end)
            addSliceRects(slices[index].node, slices[index].start, slices[index].end);
        }
        if (
          rects.length === 0 &&
          fallbackRange &&
          typeof fallbackRange.getBoundingClientRect === "function" &&
          isConnectedNode(fallbackRange.startContainer) &&
          slices.some((item) => !isNodeHidden(item.node, styleCache))
        ) {
          slices = getOwnerDoc(fallbackRange.startContainer);
          fallbackRange = fallbackRange.getBoundingClientRect();
          if (slices === document && (fallbackRange.width > 0 || fallbackRange.height > 0)) {
            rects.push({
              x: fallbackRange.x,
              y: fallbackRange.y,
              width: fallbackRange.width,
              height: fallbackRange.height,
            });
          } else {
            if ((fallbackRange = clipRectToViewport(fallbackRange, slices, map2))) {
              rects.push(fallbackRange);
            }
          }
        }
        return rects;
      },
      safeHighlightName = /^[a-z][a-z0-9-]{0,63}$/i.test(highlightName)
        ? highlightName
        : "c-comment",
      map5 = new Map(),
      clearDocHighlight = (doc, highlightEntry = map5.get(doc)) => {
        if (highlightEntry) {
          map5.delete(doc);
          try {
            highlightEntry.h.clear();
            doc.defaultView?.CSS?.highlights?.delete(safeHighlightName);
            if (Array.isArray(doc.adoptedStyleSheets)) {
              doc.adoptedStyleSheets = doc.adoptedStyleSheets.filter(
                (adoptedStyleSheet) => adoptedStyleSheet !== highlightEntry.s
              );
            }
          } catch {}
        }
      },
      clearAllHighlights = () => {
        if (enableHighlights)
          for (let [doc, highlightEntry] of Array.from(map5))
            clearDocHighlight(doc, highlightEntry);
      },
      syncAnchorHighlights = () => {
        if (enableHighlights) {
          var la = new Map();
          for (var Fa of map.values())
            for (var Ua of Fa.slices ?? [])
              if (isConnectedNode(Ua.node) && Ua.start < Ua.end && Ua.end <= Ua.node.length) {
                let sliceDoc = getOwnerDoc(Ua.node),
                  range = sliceDoc.createRange();
                range.setStart(Ua.node, Ua.start);
                range.setEnd(Ua.node, Ua.end);
                let docRanges = la.get(sliceDoc) ?? [];
                if (docRanges.push(range) === 1) {
                  la.set(sliceDoc, docRanges);
                }
              }
          for (let [doc, highlightEntry] of Array.from(map5)) {
            Fa = doc;
            Ua = highlightEntry;
            if (!(la.has(Fa) && getIframeChain(Fa))) clearDocHighlight(Fa, Ua);
          }
          Fa = `::highlight(${safeHighlightName}){background-color:rgba(59,130,246,0.22);}`;
          for (let [doc, docRanges] of la) {
            la = doc;
            Ua = docRanges;
            try {
              let defaultView = la.defaultView,
                highlights = defaultView?.CSS?.highlights;
              if (
                !highlights ||
                typeof defaultView?.Highlight !== "function" ||
                typeof defaultView.CSSStyleSheet !== "function" ||
                !Array.isArray(la.adoptedStyleSheets)
              )
                continue;
              let highlightState = map5.get(la);
              if (!highlightState) {
                let styleSheet = new defaultView.CSSStyleSheet();
                styleSheet.replaceSync(Fa);
                highlightState = {
                  s: styleSheet,
                  h: new defaultView.Highlight(),
                };
                map5.set(la, highlightState);
              }
              if (!la.adoptedStyleSheets.includes(highlightState.s)) {
                la.adoptedStyleSheets = [...la.adoptedStyleSheets, highlightState.s];
              }
              highlightState.h.clear();
              for (let rangeItem of Ua) highlightState.h.add(rangeItem);
              highlights.set(safeHighlightName, highlightState.h);
            } catch {}
          }
        }
      },
      isEditableElement = (el) => {
        var tagName = el.tagName.toUpperCase();
        return (
          tagName === "INPUT" ||
          tagName === "TEXTAREA" ||
          tagName === "SELECT" ||
          (isStyledElement(el) && el.isContentEditable) ||
          el.getAttribute("contenteditable") === "true"
        );
      },
      extractVisibleTextMap = (node2, styleCache, skipEditable = false) => {
        var nodes = [],
          byText = new Map(),
          enterOffset = new Map(),
          exitOffset = new Map(),
          fullText = "";
        for (
          node2 = [
            {
              node: node2,
              exiting: false,
            },
          ];
          node2.length > 0;
        ) {
          var wb = node2.pop();
          if (!wb) break;
          var node = wb.node;
          if (wb.exiting) {
            exitOffset.set(node, fullText.length);
            continue;
          }
          enterOffset.set(node, fullText.length);
          node2.push({
            node: node,
            exiting: true,
          });
          if (isTextNode(node)) {
            if (!isNodeHidden(node, styleCache)) {
              var vb = node.nodeValue || "";
              wb = vb;
              let rawOffsets = null;
              if (zeroWidthRegex.test(vb)) {
                rawOffsets = [];
                wb = "";
                for (let charIndex = 0; charIndex < vb.length; charIndex++) {
                  let ch = vb[charIndex];
                  if (!zeroWidthRegex.test(ch)) {
                    rawOffsets.push(charIndex);
                    wb += ch;
                  }
                }
              }
              if (wb.length > 0) {
                vb = {
                  node: node,
                  idx: nodes.length,
                  rawOffsets: rawOffsets,
                  start: fullText.length,
                  end: fullText.length + wb.length,
                };
                nodes.push(vb);
                byText.set(node, vb);
                fullText += wb;
              }
            }
            continue;
          }
          if (isElementNode(node) && !isSlotElement(node)) {
            if (skipEditable && isEditableElement(node)) continue;
            if (node.shadowRoot) {
              trackShadowRoot(node.shadowRoot);
              node2.push({
                node: node.shadowRoot,
                exiting: false,
              });
              continue;
            }
            if (set2.has(node.tagName.toUpperCase())) continue;
          }
          node =
            (wb = isSlotElement(node) ? node.assignedNodes() : null) && wb.length > 0
              ? wb
              : node.childNodes;
          for (wb = node.length - 1; wb >= 0; wb--)
            node2.push({
              node: node[wb],
              exiting: false,
            });
        }
        return {
          fullText: fullText,
          nodes: nodes,
          byText: byText,
          enterOffset: enterOffset,
          exitOffset: exitOffset,
        };
      },
      sliceTextNodes = (nodes, startOffset, endOffset) => {
        if (startOffset >= endOffset || nodes.length === 0) return [];
        for (var lo = 0, sb = nodes.length; lo < sb;) {
          var Fb = (lo + sb) >> 1;
          if (nodes[Fb].end <= startOffset) {
            lo = Fb + 1;
          } else {
            sb = Fb;
          }
        }
        for (sb = []; lo < nodes.length && nodes[lo].start < endOffset; lo++) {
          Fb = nodes[lo];
          let localStart = Math.max(0, startOffset - Fb.start),
            localEnd = Math.min(Fb.end - Fb.start, endOffset - Fb.start);
          if (localStart < localEnd) {
            sb.push({
              node: Fb.node,
              start: Fb.rawOffsets ? Fb.rawOffsets[localStart] : localStart,
              end: Fb.rawOffsets ? Fb.rawOffsets[localEnd - 1] + 1 : localEnd,
            });
          }
        }
        return sb;
      },
      collectSideTextMaps = (textMap, blockedCache, map2) => {
        var sideMaps = [],
          map = new Map();
        for (let textEntry of textMap.nodes) {
          let node = textEntry.node;
          if (closestComposed(node, ".unified") || closestComposed(node, ".thread-group")) continue;
          var Fb = getDiffSideCell(node),
            side = Fb?.getAttribute("data-side");
          if (
            !Fb ||
            (side !== "left" && side !== "right") ||
            isSelectionBlocked(node, blockedCache, map2)
          )
            continue;
          var root = Fb.getRootNode(),
            start = map.get(root);
          if (!start) {
            start = new Map();
            map.set(root, start);
          }
          Fb = start.get(side);
          if (!Fb) {
            Fb = {
              scope: {
                kind: "side",
                root: root,
                side: side,
              },
              fullText: "",
              nodes: [],
              prevText: "",
              prevRowKey: null,
            };
            start.set(side, Fb);
            sideMaps.push(Fb);
          }
          side = textMap.fullText.slice(textEntry.start, textEntry.end);
          root = getDiffRowKey(node);
          if (Fb.prevText && needsRowNewline(Fb.prevText, side, Fb.prevRowKey, root)) {
            Fb.fullText += "\n";
          }
          start = Fb.fullText.length;
          Fb.fullText += side;
          Fb.nodes.push({
            node: node,
            idx: Fb.nodes.length,
            rawOffsets: textEntry.rawOffsets,
            start: start,
            end: start + side.length,
          });
          Fb.prevText = side;
          Fb.prevRowKey = root;
        }
        return sideMaps.filter((item) => item.nodes.length > 0);
      },
      isWhitespaceCode = (charCode) =>
        charCode === 32 || (charCode >= 9 && charCode <= 13) || charCode === 160,
      collapseWhitespaceSlice = (text, pos = 0, step = 1, maxLen = text.length) => {
        for (
          var result = "", Fb = false;
          pos >= 0 && pos < text.length && result.length < maxLen;
          pos += step
        ) {
          let isSpace = isWhitespaceCode(text.charCodeAt(pos));
          if (!(isSpace && Fb)) {
            Fb = isSpace ? " " : text[pos];
            result = step < 0 ? Fb + result : result + Fb;
          }
          Fb = isSpace;
        }
        return result;
      },
      scoreAnchorMatch = (fullText, score, spec) => {
        var countMatchingContext = (text, matchStart, matchEnd, expectedBefore, expectedAfter) => {
          for (
            var beforeCount = 0,
              beforeLimit = Math.min(expectedBefore.length, matchStart, contextLength);
            beforeCount < beforeLimit &&
            text.charCodeAt(matchStart - 1 - beforeCount) ===
              expectedBefore.charCodeAt(expectedBefore.length - 1 - beforeCount);
          )
            beforeCount++;
          matchStart = 0;
          for (
            expectedBefore = Math.min(expectedAfter.length, text.length - matchEnd, contextLength);
            matchStart < expectedBefore &&
            text.charCodeAt(matchEnd + matchStart) === expectedAfter.charCodeAt(matchStart);
          )
            matchStart++;
          return beforeCount + matchStart;
        };
        if (fullText.slice(score.start, score.end) === spec.text)
          return (
            countMatchingContext(
              fullText,
              score.start,
              score.end,
              spec.beforeText,
              spec.afterText
            ) *
              2 +
            1
          );
        var normBefore = collapseWhitespaceSlice(fullText, score.start - 1, -1, contextLength);
        fullText = collapseWhitespaceSlice(fullText, score.end, 1, contextLength);
        score = collapseWhitespaceSlice(spec.beforeText);
        spec = collapseWhitespaceSlice(spec.afterText);
        return (
          countMatchingContext(
            normBefore + fullText,
            normBefore.length,
            normBefore.length,
            score,
            spec
          ) * 2
        );
      },
      matchesPreferredScope = (scope, rank) => {
        if (!scope || !rank) return false;
        var isRootConnected = isShadowRoot(rank.root)
          ? isConnectedNode(rank.root.host)
          : isConnectedNode(rank.root);
        return scope.side === rank.side && (!isRootConnected || scope.root === rank.root);
      },
      specsMatch = (spec, otherSpec) =>
        spec.text === otherSpec.text &&
        spec.beforeText === otherSpec.beforeText &&
        spec.afterText === otherSpec.afterText,
      isElementAnchorSpec = (spec) => !!(spec.isElementSelection || (!spec.text && spec.locator)),
      asShadowRoot = (root) => (isShadowRoot(root) ? root : null),
      nonVisualTagRegex = /^(?:SCRIPT|STYLE|NOSCRIPT|TEMPLATE|HEAD)$/i,
      liftSvgRoot = (el) => {
        if (el.namespaceURI !== "http://www.w3.org/2000/svg") return el;
        for (var curEl = el; curEl.parentElement?.namespaceURI === "http://www.w3.org/2000/svg";)
          curEl = curEl.parentElement;
        return curEl.tagName.toLowerCase() === "svg" ? curEl : el;
      },
      isElementObscured = (el) => {
        var Fa = el ? getOwnerDoc(el) : null;
        if (!el || !Fa || !isConnectedNode(el) || el === Fa.documentElement || el === Fa.body)
          return true;
        var Ua = db(el)?.visibility;
        if (Ua === "hidden" || Ua === "collapse") return true;
        for (; el; el = el.parentElement ?? asShadowRoot(el.getRootNode())?.host ?? null)
          if (
            nonVisualTagRegex.test(el.tagName) ||
            el.hasAttribute("hidden") ||
            el.hasAttribute("data-agy-inspect-overlay") ||
            ((Ua = db(el)) && (Ua.display === "none" || Ua.opacity === "0"))
          )
            return true;
        return (Fa = getIframeChain(Fa)?.[0]) ? isElementObscured(Fa) : false;
      },
      getVisibleElement = (el) => (el && !isElementObscured(el) ? el : null),
      getVisibleElementRect = (el, map2) => {
        var Ua = (el = getVisibleElement(el))
          ? clipRectToViewport(el.getBoundingClientRect(), getOwnerDoc(el), map2)
          : null;
        if (!Ua) return null;
        map2 = Ua.x;
        el = Ua.y;
        var width = Ua.width;
        Ua = Ua.height;
        return width > 0 && Ua > 0
          ? {
              x: Math.round(map2),
              y: Math.round(el),
              width: Math.round(width),
              height: Math.round(Ua),
            }
          : null;
      },
      normalizeSnippet = (text) =>
        stripZeroWidth(text).replace(/\s+/g, " ").trim().slice(0, maxTextLength),
      embeddedFrameTagRegex = /^(?:IFRAME|FRAME|EMBED|OBJECT|FENCEDFRAME)$/i,
      sensitiveAutocompleteRegex = /^(?:cc-|current-password|new-password|one-time-code)/,
      isSensitiveInput = (el) => {
        var tagName = el.tagName.toUpperCase();
        if (tagName !== "INPUT" && tagName !== "TEXTAREA") return false;
        if (
          tagName === "INPUT" &&
          ((isInputElement(el) && el.type === "password") ||
            (el.getAttribute("type") || "").trim().toLowerCase() === "password")
        )
          return true;
        el = (el.getAttribute("autocomplete") || "").trim().toLowerCase();
        return !(!el || !el.split(/\s+/).some((item) => sensitiveAutocompleteRegex.test(item)));
      },
      isOpaqueFrame = (el, length) =>
        embeddedFrameTagRegex.test(el.tagName)
          ? (length ?? getIframeChain(getOwnerDoc(el))?.length ?? 3) >= 3 ||
            getIframeContentDoc(el) === null
          : false,
      getClippedFrameRect = (el) => {
        if (!getVisibleElement(el)) return null;
        var Fa = getIframeChain(getOwnerDoc(el));
        if (!Fa) return null;
        var width = (curEl, left, top, right, bottom) => {
            var ownerDoc = getOwnerDoc(curEl),
              cd = db(curEl)?.position || "static";
            for (
              curEl = getComposedParent(curEl);
              curEl &&
              curEl !== ownerDoc.body &&
              curEl !== ownerDoc.documentElement &&
              cd !== "fixed";
              curEl = getComposedParent(curEl)
            ) {
              let style = db(curEl);
              if (!style || style.display === "contents") continue;
              let position = style.position || "static";
              if (cd !== "absolute" || position !== "static") {
                if (style.overflowX !== "visible" || style.overflowY !== "visible") {
                  cd = curEl.getBoundingClientRect();
                  if (style.overflowX !== "visible") {
                    left = Math.max(left, cd.left);
                    right = Math.min(right, cd.right);
                  }
                  if (style.overflowY !== "visible") {
                    top = Math.max(top, cd.top);
                    bottom = Math.min(bottom, cd.bottom);
                  }
                }
                cd = position;
              }
            }
            return [left, top, right, bottom];
          },
          fb = el.getBoundingClientRect(),
          [initLeft, initTop, initRight, initBottom] = width(
            el,
            fb.left,
            fb.top,
            fb.right,
            fb.bottom
          );
        el = initLeft;
        fb = initTop;
        var clippedRight = initRight,
          clippedBottom = initBottom;
        if (clippedRight <= el || clippedBottom <= fb) return null;
        for (var height of Fa) {
          Fa = getContentBox(height);
          el = Math.max(el + Fa.x, Fa.x);
          fb = Math.max(fb + Fa.y, Fa.y);
          clippedRight = Math.min(clippedRight + Fa.x, Fa.x + Fa.w);
          clippedBottom = Math.min(clippedBottom + Fa.y, Fa.y + Fa.h);
          [el, fb, clippedRight, clippedBottom] = width(
            height,
            el,
            fb,
            clippedRight,
            clippedBottom
          );
          if (clippedRight <= el || clippedBottom <= fb) return null;
        }
        width = Math.round(clippedRight) - Math.round(el);
        height = Math.round(clippedBottom) - Math.round(fb);
        return width > 0 && height > 0
          ? {
              x: Math.round(el),
              y: Math.round(fb),
              width: width,
              height: height,
            }
          : null;
      },
      isSensitiveElement = (element) => {
        for (var Fa = element; Fa; Fa = getComposedParent(Fa))
          if (
            isOpaqueFrame(Fa) ||
            isSensitiveInput(Fa) ||
            (isLabelElement(Fa) && Fa.control && isSensitiveInput(Fa.control))
          )
            return true;
        var weakSet = new WeakSet();
        weakSet.add(element);
        var visitedCount = 0,
          queue = [element];
        for (
          Fa = (candidateEl) => {
            if (weakSet.has(candidateEl)) return false;
            weakSet.add(candidateEl);
            if (++visitedCount > 1500) return true;
            queue.push(candidateEl);
            return false;
          };
          queue.length > 0;
        ) {
          var curNode = queue.pop();
          if (isElementNode(curNode)) {
            if (isSensitiveInput(curNode) || isOpaqueFrame(curNode)) return true;
            let documentElement = getIframeContentDoc(curNode)?.documentElement;
            if (documentElement) {
              if (Fa(documentElement)) return true;
              continue;
            }
            if (curNode.shadowRoot && Fa(curNode.shadowRoot)) return true;
            if (isSlotElement(curNode))
              for (let slottedEl of curNode.assignedElements({
                flatten: true,
              }))
                if (Fa(slottedEl)) return true;
          }
          for (curNode = curNode.firstElementChild; curNode; curNode = curNode.nextElementSibling)
            if (Fa(curNode)) return true;
        }
        var targetRect = getVisibleElementRect(element);
        if (!targetRect) return false;
        var hasOverlappingFrame = (item, length) =>
          Array.from(item.querySelectorAll("iframe,frame,embed,object,fencedframe")).some(
            (item) => {
              item = isOpaqueFrame(item, length) ? getClippedFrameRect(item) : null;
              return (
                !!item &&
                item.x < targetRect.x + targetRect.width &&
                item.x + item.width > targetRect.x &&
                item.y < targetRect.y + targetRect.height &&
                item.y + item.height > targetRect.y
              );
            }
          );
        return withFrameVisitCache(() =>
          [document, ...getAttachedFrameDocs(true)].some((item) => {
            var length = getIframeChain(item)?.length ?? 0,
              documentElement = item.documentElement || item.body;
            return (
              hasOverlappingFrame(item, length) ||
              collectShadowRoots(documentElement).some((item) => hasOverlappingFrame(item, length))
            );
          })
        );
      },
      extractElementLabel = (element) => {
        if (!isEditableElement(element)) {
          var labelText = normalizeSnippet(
            extractVisibleTextMap(element, new Map(), true).fullText
          );
          if (labelText) return labelText;
        }
        for (var Ua of ["aria-label", "alt", "title", "placeholder"])
          if ((labelText = normalizeSnippet(element.getAttribute(Ua) || ""))) return labelText;
        return isInputElement(element) &&
          ((Ua = (element.getAttribute("type") || element.type || "").trim().toLowerCase()),
          Ua === "button" || Ua === "submit" || Ua === "reset")
          ? normalizeSnippet(element.value || "")
          : "";
      },
      escapeCssIdent =
        typeof CSS !== "undefined" && typeof CSS.escape === "function"
          ? CSS.escape.bind(CSS)
          : (ident) => ident.replace(/(^-?\d|^-$|[^a-zA-Z0-9_-])/g, (ch) => `\\${ch}`),
      escapeAttrValue = (val) => val.replace(/\\/g, "\\\\").replace(/"/g, '\\"'),
      generatedIdRegex = /^:[rR][0-9a-zA-Z]+:$|^(?:ember|mui|radix|headlessui)[-_]\d+$/i,
      emailRegex = /[^\s@]+@[^\s@]+\.[^\s@]+/,
      opaqueIdRegex =
        /(?=[0-9a-f]*\d)[0-9a-f]{16,}|(?=[A-Za-z0-9]*[A-Za-z])(?=[A-Za-z0-9]*\d)[A-Za-z0-9]{16,}/i,
      isStableAttrValue = (val) =>
        val.length > 0 &&
        val.length <= 64 &&
        !/[\r\n\0]/.test(val) &&
        !emailRegex.test(val) &&
        !opaqueIdRegex.test(val) &&
        !(/^[A-Za-z0-9_-]{20,}$/.test(val) && (val.match(/\d/g)?.length ?? 0) >= 4),
      splitLocatorSegments = (locator) => {
        var segments = [],
          quoteChar = null,
          bracketDepth = 0,
          segStart = 0;
        for (let index = 0; index < locator.length; index++) {
          let ch = locator[index];
          if (ch === "\\") {
            if (++index >= locator.length) return null;
          } else if (quoteChar) {
            if (ch === quoteChar) quoteChar = null;
          } else if (ch === '"' || ch === "'") quoteChar = ch;
          else if (ch === "[") bracketDepth++;
          else if (ch === "]" && bracketDepth > 0) bracketDepth--;
          else if (bracketDepth === 0 && locator.slice(index, index + 4) === " >> ") {
            segments.push(locator.slice(segStart, index).trim());
            segStart = index + 4;
            index += 3;
          }
        }
        if (quoteChar || bracketDepth !== 0) return null;
        segments.push(locator.slice(segStart).trim());
        return segments.every(Boolean) ? segments : null;
      },
      isDisplayOnlyLocator = (segment) => {
        if (segment === "..." || segment === "\u2026") return true;
        var quoteChar = null,
          bracketDepth = 0;
        for (let index = 0; index < segment.length; index++) {
          let ch = segment[index];
          if (ch === "\\") index++;
          else if (quoteChar) {
            if (ch === quoteChar) quoteChar = null;
          } else if (ch === '"' || ch === "'") quoteChar = ch;
          else if (ch === "[") bracketDepth++;
          else if (ch === "]" && bracketDepth > 0) bracketDepth--;
          else if (bracketDepth === 0 && segment.slice(index, index + 3) === " \u203a ")
            return true;
        }
        return false;
      },
      resolveElementLocator = (locator) => {
        locator = locator && locator.length <= 512 ? splitLocatorSegments(locator) : null;
        if (!locator || locator.some(isDisplayOnlyLocator)) return null;
        var curRoot = document,
          matchedEl = null,
          frameDepth = 0;
        for (let index = 0; index < locator.length; index++) {
          try {
            let matches = curRoot.querySelectorAll(locator[index]);
            if (matches.length !== 1) return null;
            matchedEl = matches[0];
          } catch {
            return null;
          }
          if (index < locator.length - 1)
            if (matchedEl.shadowRoot) {
              trackShadowRoot(matchedEl.shadowRoot);
              curRoot = matchedEl.shadowRoot;
            } else if (frameDepth < 3 && isIframeElement(matchedEl)) {
              curRoot = getIframeContentDoc(matchedEl);
              if (!curRoot) return null;
              attachFrameEl(matchedEl, ++frameDepth);
            } else return null;
        }
        return matchedEl;
      },
      matchesUniqueElement = (root, selector, target) => {
        if (!selector || selector.length > 512) return false;
        try {
          let matches = root.querySelectorAll(selector);
          return matches.length === 1 && matches[0] === target;
        } catch {
          return false;
        }
      },
      buildRootSelector = (target, root) => {
        var parts = [];
        for (let curEl = target; curEl; curEl = curEl.parentElement) {
          let el = curEl;
          var fb = el.localName || el.tagName.toLowerCase(),
            sb = el.getAttribute("id") ?? "";
          if (
            isStableAttrValue(sb) &&
            !generatedIdRegex.test(sb) &&
            ((sb = [`#${escapeCssIdent(sb)}`, ...parts].join(" > ")),
            matchesUniqueElement(root, sb, target))
          )
            return sb;
          sb = (sb = el.parentElement ?? (el.parentNode === root ? root : null))
            ? Array.from(sb.children)
            : [];
          var Fb = "";
          for (let attrName of ["data-testid", "aria-label", "name"]) {
            let attribute = el.getAttribute(attrName) ?? "";
            if (!isStableAttrValue(attribute)) continue;
            let attrPart = `${fb}[${attrName}="${escapeAttrValue(attribute)}"]`,
              candidateSelector = [attrPart, ...parts].join(" > ");
            if (matchesUniqueElement(root, candidateSelector, target)) return candidateSelector;
            if (!(
              Fb ||
              sb.filter(
                (item) =>
                  item.localName === el.localName && item.getAttribute(attrName) === attribute
              ).length !== 1
            )) {
              Fb = attrPart;
            }
          }
          if (!Fb) {
            sb = sb.filter(
              (item) => item.localName === el.localName && item.namespaceURI === el.namespaceURI
            );
            Fb = sb.indexOf(el);
            Fb = sb.length > 1 && Fb >= 0 ? `${fb}:nth-of-type(${Fb + 1})` : fb;
          }
          parts.unshift(Fb);
          fb = parts.join(" > ");
          if (fb.length > 512) return null;
          if (matchesUniqueElement(root, fb, target)) return fb;
        }
        parts = asShadowRoot(root) && parts.length ? [":host", ...parts].join(" > ") : "";
        return matchesUniqueElement(root, parts, target) ? parts : null;
      },
      formatElementLabel = (el) => {
        var tagName = (el.localName || el.tagName.toLowerCase()).trim(),
          Ua = tagName.slice(0, 24).trim();
        tagName = /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(tagName)
          ? tagName.slice(0, 48)
          : Ua
            ? escapeCssIdent(Ua).trim()
            : "element";
        Ua = (el.getAttribute("id") ?? "").trim();
        if (
          isStableAttrValue(Ua) &&
          !generatedIdRegex.test(Ua) &&
          ((Ua = `${tagName}#${escapeCssIdent(Ua).trim()}`), Ua.length <= 72)
        )
          return Ua;
        for (let attrName of ["data-testid", "aria-label", "name", "role", "type"]) {
          if (attrName === "type" && el.localName !== "input" && el.localName !== "button")
            continue;
          Ua = (el.getAttribute(attrName) ?? "").trim();
          if (
            !/[\x00-\x1f\x7f]/.test(Ua) &&
            isStableAttrValue(Ua) &&
            ((Ua = `${tagName}[${attrName}="${escapeAttrValue(Ua)}"]`), Ua.length <= 72)
          )
            return Ua;
        }
        return tagName;
      },
      buildElementLocator = (element) => {
        var Fa = [],
          Ua = 0;
        for (var target = element; target;) {
          var root = target.getRootNode(),
            root2 = asShadowRoot(root);
          if (root2) {
            Fa.push({
              target: target,
              root: root2,
            });
            target = root2.host;
          } else if (root === document) {
            Fa.push({
              target: target,
              root: document,
            });
            target = null;
          } else if (isDocumentNode(root) && ++Ua <= 3) {
            root2 = getIframeChain(root);
            if (!root2 || root2.length === 0) return null;
            Fa.push({
              target: target,
              root: root,
            });
            target = root2[0];
          } else return null;
        }
        if (Fa.length === 0) return null;
        for (var kc of Fa) {
          if ((Ua = asShadowRoot(kc.root))) trackShadowRoot(Ua);
        }
        kc = [];
        Ua = 0;
        target = true;
        for (var tc of Fa) {
          root = buildRootSelector(tc.target, tc.root);
          Ua += (kc.length > 0 ? 4 : 0) + (root?.length ?? 0);
          if (!root || Ua > 512) {
            target = false;
            break;
          }
          kc.unshift(root);
        }
        if (target && ((tc = kc.join(" >> ")), resolveElementLocator(tc) === element)) return tc;
        tc = formatElementLabel(element);
        if (Fa.length > 1)
          return `${formatElementLabel(Fa[Fa.length - 1].target)} \u203a \u2026 \u203a ${tc}`;
        Fa = getOwnerDoc(element);
        for (
          kc = element;
          kc.parentElement &&
          kc.parentElement !== Fa.body &&
          kc.parentElement !== Fa.documentElement;
        )
          kc = kc.parentElement;
        return kc !== element
          ? `${formatElementLabel(kc)} \u203a \u2026 \u203a ${tc}`
          : `\u2026 \u203a ${tc}`;
      },
      deepElementFromPoint = (clientX, clientY) => {
        var shieldLayer =
            inspectOverlayHost?.isConnected && inspectShieldLayer ? inspectShieldLayer : null,
          hadPointerEvents = shieldLayer !== null && shieldLayer.style.pointerEvents !== "none";
        if (hadPointerEvents) {
          shieldLayer.style.pointerEvents = "none";
        }
        try {
          let [initDoc, initX, initY, initDepth] = [document, clientX, clientY, 0];
          clientX = initDoc;
          clientY = initX;
          let curY = initY,
            frameDepth = initDepth,
            hitEl = null;
          for (; typeof clientX.elementFromPoint === "function";) {
            let pointEl = clientX.elementFromPoint(clientY, curY);
            if (!pointEl) break;
            let shadowHitEl = pointEl;
            for (; shadowHitEl.shadowRoot;) {
              trackShadowRoot(shadowHitEl.shadowRoot);
              let innerShadowEl = shadowHitEl.shadowRoot.elementFromPoint?.(clientY, curY) ?? null;
              if (!innerShadowEl || innerShadowEl === shadowHitEl) break;
              shadowHitEl = innerShadowEl;
            }
            hitEl = shadowHitEl;
            let frameDoc = frameDepth < 3 ? getIframeContentDoc(shadowHitEl) : null;
            if (!frameDoc || !isIframeElement(shadowHitEl)) break;
            let frameBox = getContentBox(shadowHitEl);
            if (
              clientY < frameBox.x ||
              curY < frameBox.y ||
              clientY >= frameBox.x + frameBox.w ||
              curY >= frameBox.y + frameBox.h
            )
              break;
            attachFrameEl(shadowHitEl, ++frameDepth);
            [clientX, clientY, curY] = [frameDoc, clientY - frameBox.x, curY - frameBox.y];
          }
          return hitEl;
        } finally {
          if (hadPointerEvents && inspectOverlayHost?.isConnected) {
            shieldLayer.style.pointerEvents = isWheelPassthrough ? "none" : "auto";
          }
        }
      },
      pickInspectElementAt = (clientX, clientY) => {
        clientX = deepElementFromPoint(clientX, clientY);
        if (!clientX) return null;
        clientX = liftSvgRoot(clientX);
        return getVisibleElementRect(clientX) ? clientX : null;
      },
      clearWheelPassthroughTimer = () => {
        if (wheelRestoreTimer !== undefined) {
          clearTimeout(wheelRestoreTimer);
          wheelRestoreTimer = undefined;
        }
      },
      scheduleOverlayRestore = () => {
        clearWheelPassthroughTimer();
        wheelRestoreTimer = setTimeout(() => {
          wheelRestoreTimer = undefined;
          isWheelPassthrough = false;
          if (isInspectMode && inspectOverlayHost?.isConnected && inspectShieldLayer) {
            inspectShieldLayer.style.pointerEvents = "auto";
            updateIframeShields();
          }
        }, 200);
      },
      enableWheelPassthrough = () => {
        if (isInspectMode) {
          isWheelPassthrough = true;
          if (inspectShieldLayer) {
            inspectShieldLayer.style.pointerEvents = "none";
          }
          scheduleOverlayRestore();
        }
      },
      onInspectWheel = () => {
        if (isInspectMode && isWheelPassthrough) {
          scheduleOverlayRestore();
        }
      },
      ensureInspectOverlay = () => {
        if (inspectOverlayHost?.isConnected && inspectHighlightBox && inspectShieldLayer) {
          inspectShieldLayer.style.pointerEvents = isWheelPassthrough ? "none" : "auto";
          return inspectHighlightBox;
        }
        var documentElement = document.documentElement || document.body;
        if (!documentElement) return null;
        inspectOverlayHost?.remove();
        iframeShieldElements = [];
        var element = document.createElement("div");
        element.setAttribute("data-agy-inspect-overlay", "true");
        element.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;";
        element.addEventListener("wheel", enableWheelPassthrough, {
          passive: true,
        });
        var element2 = document.createElement("div");
        element2.style.cssText = `position:fixed;left:0;top:0;width:0;height:0;pointer-events:${isWheelPassthrough ? "none" : "auto"};`;
        var element3 = document.createElement("div");
        element3.style.cssText =
          "position:fixed;pointer-events:none;box-sizing:border-box;border:2px solid #3b82f6;background:rgba(59,130,246,0.14);border-radius:3px;display:none;";
        var overlayRoot =
          typeof element.attachShadow === "function"
            ? element.attachShadow({
                mode: "closed",
              })
            : element;
        overlayRoot.appendChild(element3);
        overlayRoot.appendChild(element2);
        documentElement.appendChild(element);
        inspectOverlayHost = element;
        inspectShieldLayer = element2;
        return (inspectHighlightBox = element3);
      },
      updateIframeShields = () => {
        if (isInspectMode && ensureInspectOverlay() && inspectShieldLayer) {
          pruneShadowRoots();
          var la = [];
          for (var Fa of [document, ...getAttachedFrameDocs()]) {
            if (typeof Fa.querySelectorAll === "function")
              la.push(...Array.from(Fa.querySelectorAll("iframe,frame,embed,object,fencedframe")));
          }
          for (var Ua of set) {
            if (isConnectedNode(Ua.host) && typeof Ua.querySelectorAll === "function")
              la.push(...Array.from(Ua.querySelectorAll("iframe,frame,embed,object,fencedframe")));
          }
          Fa = 0;
          for (var fb of la) {
            if (!isOpaqueFrame(fb)) continue;
            la = getClippedFrameRect(fb);
            if (!la) continue;
            Ua = iframeShieldElements[Fa];
            if (!Ua) {
              Ua = document.createElement("div");
              Ua.style.cssText = "position:fixed;cursor:crosshair;";
              inspectShieldLayer.appendChild(Ua);
              iframeShieldElements.push(Ua);
            }
            Ua.style.left = `${la.x}px`;
            Ua.style.top = `${la.y}px`;
            Ua.style.width = `${la.width}px`;
            Ua.style.height = `${la.height}px`;
            Ua.style.display = "block";
            Fa++;
          }
          for (fb = Fa; fb < iframeShieldElements.length; fb++)
            iframeShieldElements[fb].style.display = "none";
        }
      },
      renderInspectHighlight = () => {
        if (isInspectMode) {
          var highlightBox = ensureInspectOverlay();
          if (highlightBox) {
            var rect = getVisibleElementRect(hoveredInspectEl);
            if (rect) {
              highlightBox.style.left = `${rect.x}px`;
              highlightBox.style.top = `${rect.y}px`;
              highlightBox.style.width = `${rect.width}px`;
              highlightBox.style.height = `${rect.height}px`;
              highlightBox.style.display = "block";
            } else {
              if (!getVisibleElement(hoveredInspectEl)) {
                hoveredInspectEl = null;
              }
              highlightBox.style.display = "none";
            }
          }
        }
      },
      resolveCommentAnchors = () => {
        pruneShadowRoots();
        var textEntries = [];
        for (var Fa of map.values()) {
          Fa.slices = null;
          if (isElementAnchorSpec(Fa.spec))
            Fa.element = isConnectedNode(Fa.element)
              ? Fa.element
              : resolveElementLocator(Fa.spec.locator);
          else {
            Fa.element = null;
            textEntries.push(Fa);
          }
        }
        var map2 = new Map(),
          map3 = new Map();
        Fa = (doc) => {
          var Fb = getIframeChain(doc);
          if (doc.body && Fb && !Fb.some((item) => isElementHidden(item, map2))) {
            var docText = extractVisibleTextMap(doc.body, map2);
            if (docText.nodes.length !== 0) {
              var map = new Map(),
                matchOffsets = findAnchorOffsets(
                  docText.fullText,
                  textEntries.map((item) => item.spec),
                  contextLength
                ),
                hasDiffSides =
                  doc.body.querySelector('[data-side="left"], [data-side="right"]') !== null ||
                  getShadowRootsInDoc(doc).some(
                    (item) => !!item.querySelector('[data-side="left"], [data-side="right"]')
                  );
              Fb = textEntries.map((entry, index) => {
                var score = matchOffsets[index];
                index = score ? sliceTextNodes(docText.nodes, score.start, score.end) : [];
                var hasMatch = !!(score && index.length > 0),
                  maxScore =
                    (Math.min(entry.spec.beforeText.length, contextLength) +
                      Math.min(entry.spec.afterText.length, contextLength)) *
                      2 +
                    1;
                score =
                  hasMatch && score ? scoreAnchorMatch(docText.fullText, score, entry.spec) : -1;
                var needsSideSearch =
                    hasDiffSides &&
                    index.some((item) =>
                      closestComposed(item.node, ".unified")
                        ? false
                        : !!(
                            getDiffSideCell(item.node) ||
                            closestComposed(item.node, ".thread-group") ||
                            isSelectionBlocked(item.node, map, map2)
                          )
                    ),
                  isCachedMiss =
                    !hasMatch && map4.get(entry.spec.id)?.get(doc) === docText.fullText;
                return {
                  entry: entry,
                  slices: hasMatch ? index : null,
                  score: score,
                  rank: hasMatch ? (needsSideSearch ? 0 : 3) : -1,
                  active:
                    !isCachedMiss &&
                    (!hasMatch ||
                      entry.preferredScope !== null ||
                      score < maxScore ||
                      needsSideSearch),
                };
              });
              var activeCandidates = Fb.filter((item) => item.active);
              if (
                hasDiffSides &&
                activeCandidates.length > 0 &&
                docText.nodes.some((node) => getDiffSideCell(node.node) !== null)
              ) {
                let activeSpecs = activeCandidates.map((item) => item.entry.spec);
                for (var Pb of collectSideTextMaps(docText, map, map2)) {
                  let sideOffsets = findAnchorOffsets(Pb.fullText, activeSpecs, contextLength);
                  for (let cd = 0; cd < activeCandidates.length; cd++) {
                    let activeCandidate = activeCandidates[cd];
                    var score = sideOffsets[cd];
                    if (!score) continue;
                    let slices = sliceTextNodes(Pb.nodes, score.start, score.end);
                    if (slices.length === 0) continue;
                    score = scoreAnchorMatch(Pb.fullText, score, activeCandidate.entry.spec);
                    var rank = activeCandidate.entry.preferredScope;
                    rank =
                      rank && matchesPreferredScope(Pb.scope, rank)
                        ? 4
                        : Pb.scope.side === "right"
                          ? 3
                          : 2;
                    if (
                      score > activeCandidate.score ||
                      (score === activeCandidate.score && rank > activeCandidate.rank)
                    ) {
                      activeCandidate.score = score;
                      activeCandidate.rank = rank;
                      activeCandidate.slices = slices;
                    }
                  }
                }
                for (var Id of activeCandidates) {
                  if (Id.slices) map4.get(Id.entry.spec.id)?.delete(doc);
                  else {
                    Pb = map4.get(Id.entry.spec.id) ?? new WeakMap();
                    Pb.set(doc, docText.fullText);
                    map4.set(Id.entry.spec.id, Pb);
                  }
                }
              }
              for (let candidate of Fb) {
                if (!candidate.slices) continue;
                Id = map3.get(candidate.entry);
                if (
                  !Id ||
                  candidate.score > Id.score ||
                  (candidate.score === Id.score && candidate.rank > Id.rank)
                ) {
                  map3.set(candidate.entry, {
                    score: candidate.score,
                    rank: candidate.rank,
                  });
                  candidate.entry.slices = candidate.slices;
                }
              }
            }
          }
        };
        try {
          if (textEntries.length > 0)
            for (let doc of [document, ...getAttachedFrameDocs()]) Fa(doc);
        } finally {
          syncAnchorHighlights();
        }
      },
      emitCommentAnchors = () => {
        var la = new Map(),
          map2 = new Map(),
          anchors = [];
        for (let entry of map.values()) {
          if (anchors.length >= maxAnchors) break;
          if (isElementAnchorSpec(entry.spec)) {
            var fb = getVisibleElementRect(entry.element, map2);
            anchors.push({
              id: entry.spec.id,
              rects: fb ? [fb] : [],
            });
            continue;
          }
          fb = entry.slices?.filter((slice) => isConnectedNode(slice.node)) ?? [];
          anchors.push({
            id: entry.spec.id,
            rects: fb.length > 0 ? measureSlicesRects(fb, la, null, map2) : [],
          });
        }
        la = stringify(anchors);
        if (la !== lastAnchorsJson) {
          lastAnchorsJson = la;
          emitMessage({
            v: 1,
            kind: "anchors",
            anchors: anchors,
          });
        }
      };
    defineWindowGlobal("agyBrowserSetCommentAnchors", (locator) => {
      clearTimeout(mutationRefreshTimer);
      var Fa = (text) => (typeof text === "string" ? stripZeroWidth(text) : ""),
        specs = [];
      for (var fb of Array.isArray(locator) ? locator : [])
        if (fb && typeof fb.id === "string" && specs.length < maxAnchors) {
          locator =
            typeof fb.locator === "string" && fb.locator.length > 0 && fb.locator.length <= 512
              ? fb.locator
              : undefined;
          var isElementSelection =
            typeof fb.isElementSelection === "boolean" ? fb.isElementSelection : undefined;
          specs.push({
            id: fb.id,
            text: Fa(fb.text),
            beforeText: Fa(fb.beforeText),
            afterText: Fa(fb.afterText),
            locator: locator,
            isElementSelection: isElementSelection,
          });
        }
      if (specs.length === 0) {
        map.clear();
        map3.delete("__agy_draft_comment__");
        map4.clear();
      } else {
        var map2 = new Map(map),
          set = new Set(specs.map((item) => item.id));
        Fa = new Set();
        for (var tc of Array.from(map4.keys())) {
          if (!set.has(tc)) map4.delete(tc);
        }
        var orphanedEntries = Array.from(map2.values()).filter(
            (item) =>
              !set.has(item.spec.id) &&
              !isElementAnchorSpec(item.spec) &&
              item.preferredScope !== null
          ),
          prevDraftEntry = set.has("__agy_draft_comment__")
            ? map2.get("__agy_draft_comment__")
            : undefined,
          matchesPreviousSpec = (item2) =>
            item2.id !== "__agy_draft_comment__" &&
            !isElementAnchorSpec(item2) &&
            !!(
              (prevDraftEntry?.preferredScope &&
                !isElementAnchorSpec(prevDraftEntry.spec) &&
                specsMatch(prevDraftEntry.spec, item2)) ||
              orphanedEntries.some((item) => specsMatch(item.spec, item2))
            );
        tc = -1;
        if (lastSelectionScope) {
          let currentSelection = lastSelectionScope;
          tc = specs.findIndex(
            (item) =>
              !isElementAnchorSpec(item) &&
              !map2.has(item.id) &&
              !map3.has(item.id) &&
              !matchesPreviousSpec(item) &&
              specsMatch(currentSelection, item)
          );
          if (tc === -1 && specs.length === map2.size) {
            tc = specs.findIndex(
              (item) =>
                item.id === "__agy_draft_comment__" &&
                !isElementAnchorSpec(item) &&
                specsMatch(currentSelection, item)
            );
          }
        }
        locator = fb = false;
        var pendingInspect = lastInspectedSelection;
        isElementSelection = !!(
          isConnectedNode(pendingInspect?.element) &&
          pendingInspect &&
          specs.some(
            (item) =>
              item.id === "__agy_draft_comment__" &&
              isElementAnchorSpec(item) &&
              item.locator === pendingInspect.locator &&
              item.text === pendingInspect.text
          )
        );
        var consumePendingInspect = (spec) => {
            var pending = lastInspectedSelection;
            return pending &&
              isConnectedNode(pending.element) &&
              pending.locator === spec.locator &&
              pending.text === spec.text
              ? ((lastInspectedSelection = null), pending.element)
              : null;
          },
          reuseEntryElement = (prevEntry, spec) =>
            prevEntry &&
            isElementAnchorSpec(prevEntry.spec) &&
            isConnectedNode(prevEntry.element) &&
            prevEntry.spec.locator === spec.locator &&
            prevEntry.spec.text === spec.text
              ? prevEntry.element
              : null;
        map.clear();
        for (let cd = 0; cd < specs.length; cd++) {
          let spec = specs[cd],
            preferredScope = null;
          var element = null,
            Ld = map2.get(spec.id);
          if (isElementAnchorSpec(spec)) {
            map4.delete(spec.id);
            if (spec.locator)
              if (spec.id === "__agy_draft_comment__") {
                element = consumePendingInspect(spec);
                if (!element) {
                  if ((element = reuseEntryElement(Ld, spec))) Fa.add("__agy_draft_comment__");
                }
              } else if (Ld !== undefined) {
                if ((element = reuseEntryElement(Ld, spec))) Fa.add(spec.id);
              } else {
                element = isElementSelection ? null : consumePendingInspect(spec);
                if (!(element || locator)) {
                  if ((element = reuseEntryElement(prevDraftEntry, spec))) locator = true;
                }
                if (!element)
                  for (let [prevId, prevEntry] of map2.entries()) {
                    Ld = prevId;
                    var He = prevEntry;
                    if (!set.has(Ld) && !Fa.has(Ld) && (He = reuseEntryElement(He, spec))) {
                      Fa.add(Ld);
                      element = He;
                      break;
                    }
                  }
              }
          } else {
            if (!(Ld && !isElementAnchorSpec(Ld.spec) && specsMatch(Ld.spec, spec)))
              map4.delete(spec.id);
            He = map3.get(spec.id);
            if (cd === tc && lastSelectionScope) {
              preferredScope = lastSelectionScope.scope;
              lastSelectionScope = null;
            } else if (
              Ld?.preferredScope &&
              !isElementAnchorSpec(Ld.spec) &&
              specsMatch(Ld.spec, spec)
            )
              preferredScope = Ld.preferredScope;
            else if (He && specsMatch(He.spec, spec)) preferredScope = He.scope;
            else {
              Ld = orphanedEntries.findIndex((item) => specsMatch(item.spec, spec));
              if (Ld !== -1) {
                preferredScope = orphanedEntries[Ld].preferredScope;
                orphanedEntries.splice(Ld, 1);
              } else if (
                !fb &&
                spec.id !== "__agy_draft_comment__" &&
                prevDraftEntry?.preferredScope &&
                !isElementAnchorSpec(prevDraftEntry.spec) &&
                specsMatch(prevDraftEntry.spec, spec)
              ) {
                preferredScope = prevDraftEntry.preferredScope;
                fb = true;
              }
            }
          }
          map.set(spec.id, {
            spec: spec,
            slices: null,
            preferredScope: preferredScope,
            element: element,
          });
        }
        map3.clear();
        for (let entry of map.values()) {
          if (
            entry.preferredScope &&
            !isElementAnchorSpec(entry.spec) &&
            entry.spec.id !== "__agy_draft_comment__"
          )
            map3.set(entry.spec.id, {
              spec: entry.spec,
              scope: entry.preferredScope,
            });
        }
      }
      lastAnchorsJson = "";
      syncMutationObservers();
      resolveCommentAnchors();
      emitCommentAnchors();
    });
    var scrollRectIntoView = (rect, element) => {
      if (
        (element && getOwnerDoc(element) !== document) ||
        !(rect.width > 0 || rect.height > 0) ||
        typeof hostWindow.scrollTo !== "function"
      ) {
        if (element && typeof element.scrollIntoView === "function") {
          element.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }
      } else {
        hostWindow.scrollTo({
          top: hostWindow.scrollY + rect.top + rect.height / 2 - hostWindow.innerHeight / 2,
          behavior: "smooth",
        });
      }
    };
    defineWindowGlobal("agyBrowserScrollToCommentAnchor", (la) => {
      if ((la = map.get(la)))
        if (isElementAnchorSpec(la.spec)) {
          var element = isConnectedNode(la.element)
            ? la.element
            : resolveElementLocator(la.spec.locator);
          la.element = element;
          if ((element = getVisibleElement(element))) {
            scrollRectIntoView(element.getBoundingClientRect(), element);
          }
        } else {
          la = la.slices?.filter((slice) => isConnectedNode(slice.node)) ?? [];
          if (la.length !== 0)
            if (getOwnerDoc(la[0].node) !== document)
              getComposedParent(la[0].node)?.scrollIntoView?.({
                behavior: "smooth",
                block: "center",
              });
            else {
              var minTop = Infinity,
                maxBottom = -Infinity;
              for (element of la)
                if (element.start < element.end) {
                  var sb = getOwnerDoc(element.node).createRange();
                  sb.setStart(element.node, element.start);
                  sb.setEnd(element.node, element.end);
                  sb = sb.getBoundingClientRect();
                  if (sb.width > 0 || sb.height > 0) {
                    minTop = Math.min(minTop, sb.top);
                    maxBottom = Math.max(maxBottom, sb.bottom);
                  }
                }
              if (minTop <= maxBottom && typeof hostWindow.scrollTo === "function") {
                hostWindow.scrollTo({
                  top: hostWindow.scrollY + (minTop + maxBottom) / 2 - hostWindow.innerHeight / 2,
                  behavior: "smooth",
                });
              } else {
                if (
                  (element = getComposedParent(la[0].node)) &&
                  typeof element.scrollIntoView === "function"
                ) {
                  element.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                  });
                }
              }
            }
        }
    });
    var getChildOffsetRange = (childNodes, startIdx, endIdx, textMap) => {
        var minOffset = Infinity,
          maxOffset = -Infinity;
        endIdx = Math.min(childNodes.length, endIdx);
        for (startIdx = Math.max(0, startIdx); startIdx < endIdx; startIdx++) {
          let enter = textMap.enterOffset.get(childNodes[startIdx]),
            exit = textMap.exitOffset.get(childNodes[startIdx]);
          if (enter !== undefined && exit !== undefined) {
            minOffset = Math.min(minOffset, enter);
            maxOffset = Math.max(maxOffset, exit);
          }
        }
        return minOffset <= maxOffset ? [minOffset, maxOffset] : null;
      },
      findShadowHostChild = (node, textMap) => {
        for (; node && !textMap.enterOffset.has(node);) {
          let parentElement = node.parentElement;
          if (parentElement?.shadowRoot && textMap.enterOffset.has(parentElement)) return node;
          node = parentElement ?? getComposedParent(node);
        }
        return null;
      },
      resolveTextOffset = (node, offset, isEnd, rootEl, textMap) => {
        if (!textMap.enterOffset.has(node)) {
          let lightChild = findShadowHostChild(node, textMap);
          if (lightChild?.parentElement) {
            offset = (searchForward) => {
              for (
                let sibling = searchForward ? lightChild.nextSibling : lightChild.previousSibling;
                sibling;
                sibling = searchForward ? sibling.nextSibling : sibling.previousSibling
              ) {
                let siblingOffset = (searchForward ? textMap.enterOffset : textMap.exitOffset).get(
                  sibling
                );
                if (siblingOffset !== undefined) return siblingOffset;
              }
            };
            return (
              offset(!isEnd) ??
              offset(isEnd) ??
              textMap.enterOffset.get(lightChild.parentElement) ??
              0
            );
          }
          for (isEnd = node; isEnd && !textMap.enterOffset.has(isEnd);)
            isEnd = getComposedParent(isEnd);
          if (isEnd) return textMap.enterOffset.get(isEnd) ?? 0;
          if (offset <= 0 && node.contains(rootEl)) return 0;
          if (offset >= node.childNodes.length && node.contains(rootEl))
            return textMap.fullText.length;
          offset = node.contains(rootEl) ? node.childNodes[offset] : node;
          return offset !== rootEl &&
            !offset.contains(rootEl) &&
            rootEl.compareDocumentPosition(offset) & Node.DOCUMENT_POSITION_FOLLOWING
            ? textMap.fullText.length
            : 0;
        }
        if (isTextNode(node)) {
          isEnd = textMap.byText.get(node);
          if (!isEnd) return textMap.enterOffset.get(node) ?? 0;
          node = node.nodeValue || "";
          return (
            isEnd.start +
            stripZeroWidth(node.slice(0, Math.max(0, Math.min(offset, node.length)))).length
          );
        }
        if (isElementNode(node) && node.shadowRoot) {
          rootEl = node.childNodes.length;
          return offset <= 0
            ? (textMap.enterOffset.get(node) ?? 0)
            : offset >= rootEl
              ? (textMap.exitOffset.get(node) ?? textMap.fullText.length)
              : isEnd
                ? (getChildOffsetRange(node.childNodes, 0, offset, textMap)?.[1] ??
                  textMap.enterOffset.get(node) ??
                  0)
                : (getChildOffsetRange(node.childNodes, offset, rootEl, textMap)?.[0] ??
                  textMap.exitOffset.get(node) ??
                  textMap.fullText.length);
        }
        isEnd =
          (isEnd = isSlotElement(node) ? node.assignedNodes() : null) && isEnd.length > 0
            ? isEnd
            : node.childNodes;
        return offset <= 0 || isEnd.length === 0
          ? (textMap.enterOffset.get(node) ?? 0)
          : offset >= isEnd.length
            ? (textMap.exitOffset.get(node) ?? textMap.fullText.length)
            : (textMap.enterOffset.get(isEnd[offset]) ??
              textMap.exitOffset.get(isEnd[offset - 1]) ??
              textMap.enterOffset.get(node) ??
              0);
      },
      rangeToTextSpan = (range, rootEl, textMap) => {
        if (
          range.startContainer === range.endContainer &&
          isElementNode(range.startContainer) &&
          range.startContainer.shadowRoot
        ) {
          var fb = range.startContainer;
          rootEl = textMap.enterOffset.get(fb);
          var sb = textMap.exitOffset.get(fb);
          if (rootEl === undefined || sb === undefined) return null;
          let minOffset = Math.min(range.startOffset, range.endOffset);
          range = Math.max(range.startOffset, range.endOffset);
          return minOffset <= 0 && range >= fb.childNodes.length
            ? [rootEl, sb]
            : getChildOffsetRange(fb.childNodes, minOffset, range, textMap);
        }
        sb = findShadowHostChild(range.startContainer, textMap);
        fb = findShadowHostChild(range.endContainer, textMap);
        if (sb?.parentElement && sb.parentElement === fb?.parentElement) {
          if (sb === fb) return null;
          range = sb.parentElement.childNodes;
          rootEl = Array.prototype.indexOf.call(range, sb);
          fb = Array.prototype.indexOf.call(range, fb);
          return rootEl === -1 || fb === -1
            ? null
            : getChildOffsetRange(range, Math.min(rootEl, fb), Math.max(rootEl, fb) + 1, textMap);
        }
        fb = resolveTextOffset(range.startContainer, range.startOffset, false, rootEl, textMap);
        textMap = resolveTextOffset(range.endContainer, range.endOffset, true, rootEl, textMap);
        return [Math.min(fb, textMap), Math.max(fb, textMap)];
      },
      readDocumentSelection = (fallbackRange, visibilityCache) => {
        var Ua = fallbackRange.body || fallbackRange.documentElement;
        if (!Ua) return null;
        for (var shadowRoots = fallbackRange.activeElement; shadowRoots?.shadowRoot;) {
          trackShadowRoot(shadowRoots.shadowRoot);
          var sb = shadowRoots.shadowRoot.activeElement;
          if (!sb || sb === shadowRoots) break;
          shadowRoots = sb;
        }
        var focusedInput =
          isInputElement(shadowRoots) || isTextareaElement(shadowRoots) ? shadowRoots : null;
        if (focusedInput && (focusedInput.selectionStart ?? 0) < (focusedInput.selectionEnd ?? 0))
          return null;
        var selection = fallbackRange.getSelection();
        shadowRoots = selection && selection.rangeCount > 0 ? selection.getRangeAt(0) : null;
        var wrapsFocusedInput = (targetRange) =>
            !(
              !focusedInput ||
              targetRange.startContainer !== targetRange.endContainer ||
              targetRange.endOffset !== targetRange.startOffset + 1 ||
              !isComposedAncestor(
                targetRange.startContainer.childNodes[targetRange.startOffset] ?? null,
                focusedInput
              )
            ),
          inExternalShadowRoot = (node) => {
            for (; node; node = node.parentNode)
              if (
                isElementNode(node) &&
                node.shadowRoot !== null &&
                !set.has(node.shadowRoot) &&
                !isComposedAncestor(node, focusedInput)
              )
                return true;
            return false;
          },
          isSelectablePoint = (node, offset) =>
            !(
              !node ||
              !(
                inExternalShadowRoot(node) ||
                (isElementNode(node) &&
                  (inExternalShadowRoot(node.childNodes[offset] ?? null) ||
                    (offset > 0 && inExternalShadowRoot(node.childNodes[offset - 1] ?? null))))
              )
            );
        if (shadowRoots && wrapsFocusedInput(shadowRoots)) return null;
        if (!shadowRoots || shadowRoots.collapsed) {
          shadowRoots = selection?.anchorNode ?? null;
          sb = selection?.anchorOffset ?? 0;
          if (
            focusedInput &&
            isElementNode(shadowRoots) &&
            isComposedAncestor(shadowRoots.childNodes[sb] ?? null, focusedInput)
          )
            return null;
          if (!isSelectablePoint(shadowRoots, sb)) {
            fallbackRange = getShadowRootsInDoc(fallbackRange);
            shadowRoots = fallbackRange.some((item) => {
              item = item.getSelection?.();
              return !(
                !(item && item.rangeCount > 0) ||
                ((item.isCollapsed || wrapsFocusedInput(item.getRangeAt(0))) &&
                  !isSelectablePoint(item.anchorNode, item.anchorOffset))
              );
            });
            if (
              !shadowRoots &&
              fallbackRange.length > 0 &&
              selection &&
              typeof selection.getComposedRanges === "function"
            )
              try {
                shadowRoots = selection
                  .getComposedRanges({
                    shadowRoots: fallbackRange,
                  })
                  .some(
                    (item) =>
                      (!item.collapsed && !wrapsFocusedInput(item)) ||
                      isSelectablePoint(item.startContainer, item.startOffset)
                  );
              } catch {}
            if (!shadowRoots) return null;
          }
        }
        shadowRoots = collectShadowRoots(Ua);
        fallbackRange = null;
        if (
          shadowRoots.length > 0 &&
          selection &&
          typeof selection.getComposedRanges === "function"
        )
          try {
            var range = selection
              .getComposedRanges({
                shadowRoots: shadowRoots,
              })
              .find((item) => !item.collapsed);
            if (range) {
              let shadowRoots = [];
              for (var Pb of [range.startContainer, range.endContainer])
                for (
                  var Rc = Pb.getRootNode?.() ?? null;
                  isShadowRoot(Rc);
                  Rc = Rc.host.getRootNode?.() ?? null
                ) {
                  if (!shadowRoots.includes(Rc)) shadowRoots.push(Rc);
                }
              fallbackRange = {
                range: range,
                fallbackRange: null,
                isCollapsed: () => {
                  try {
                    return !selection
                      .getComposedRanges?.({
                        shadowRoots: shadowRoots,
                      })
                      ?.some((item) => !item.collapsed);
                  } catch {
                    return true;
                  }
                },
              };
            }
          } catch {}
        if (!fallbackRange)
          for (range = shadowRoots.length - 1; range >= 0; range--) {
            let selection = shadowRoots[range].getSelection?.() ?? null;
            if (selection && selection.rangeCount > 0 && !selection.isCollapsed) {
              fallbackRange = selection.getRangeAt(0);
              fallbackRange = {
                range: fallbackRange,
                fallbackRange: fallbackRange,
                isCollapsed: () => selection.rangeCount === 0 || selection.isCollapsed,
              };
              break;
            }
          }
        if (!fallbackRange && selection && selection.rangeCount > 0 && !selection.isCollapsed) {
          fallbackRange = selection.getRangeAt(0);
          fallbackRange = {
            range: fallbackRange,
            fallbackRange: fallbackRange,
            isCollapsed: () => selection.rangeCount === 0 || selection.isCollapsed,
          };
        }
        if (!fallbackRange) return null;
        range = fallbackRange.range;
        Pb = range.startContainer.childNodes[range.startOffset] ?? null;
        Rc =
          range.endOffset > 0 ? (range.endContainer.childNodes[range.endOffset - 1] ?? null) : null;
        if (
          isEditableTarget(range.startContainer) ||
          isEditableTarget(range.endContainer) ||
          isEditableTarget(Pb) ||
          isEditableTarget(Rc)
        )
          return null;
        var textMap = extractVisibleTextMap(Ua, visibilityCache);
        Ua = rangeToTextSpan(range, Ua, textMap);
        if (!Ua || Ua[0] >= Ua[1]) return null;
        var [startOffset, endOffset] = Ua;
        Ua = sliceTextNodes(textMap.nodes, startOffset, endOffset);
        var getSliceText = (slice, start = slice.start, end) =>
          stripZeroWidth((slice.node.nodeValue || "").slice(start, end));
        Pb = [];
        for (var cd of [range.startContainer, range.endContainer])
          for (
            Rc = cd.getRootNode?.() ?? null;
            isShadowRoot(Rc);
            Rc = Rc.host.getRootNode?.() ?? null
          ) {
            if ((shadowRoots = Rc.getSelection?.() ?? null) && !Pb.includes(shadowRoots))
              Pb.push(shadowRoots);
          }
        if (selection && !Pb.includes(selection)) {
          Pb.push(selection);
        }
        cd = false;
        for (var md of Pb) {
          Pb = md.direction;
          if (Pb === "backward" || Pb === "forward") {
            cd = Pb === "backward";
            break;
          }
          Pb = md.anchorNode;
          Rc = md.focusNode;
          shadowRoots = md.anchorOffset;
          sb = md.focusOffset;
          if (
            Pb &&
            Rc &&
            (Pb !== Rc || shadowRoots !== sb) &&
            Pb.getRootNode() === Rc.getRootNode()
          ) {
            md = Node.DOCUMENT_POSITION_PRECEDING;
            cd = Pb === Rc ? shadowRoots > sb : !!(Pb.compareDocumentPosition(Rc) & md);
            break;
          }
        }
        var map = new Map();
        md = new Map();
        shadowRoots = sb = Rc = Pb = null;
        for (var slices of Ua) {
          if (
            getSliceText(slices, slices.start, slices.end).trim() &&
            !closestComposed(slices.node, ".thread-group")
          ) {
            if (!isSelectionBlocked(slices.node, md, visibilityCache, false)) {
              Pb ??= slices.node;
              Rc = slices.node;
            }
            if (!isSelectionBlocked(slices.node, map, visibilityCache, true)) {
              sb ??= slices.node;
              shadowRoots = slices.node;
            }
          }
        }
        sb = Pb ?? sb ?? range.startContainer;
        range = (Pb ? Rc : shadowRoots) ?? range.endContainer;
        slices = cd ? range : sb;
        range = cd ? sb : range;
        if (
          (Pb = closestComposed(slices, "table")) &&
          !getDiffSideCell(slices) &&
          !closestComposed(slices, ".thread-group") &&
          !closestComposed(slices, ".unified")
        ) {
          Rc = cd ? -1 : 1;
          shadowRoots = false;
          for (var rawSelectionText of [false, true]) {
            sb = rawSelectionText ? map : md;
            for (
              let ze = cd ? Ua.length - 1 : 0;
              ze >= 0 && ze < Ua.length && !shadowRoots;
              ze += Rc
            ) {
              let slice = Ua[ze],
                node = slice.node;
              if (
                getSliceText(slice, slice.start, slice.end).trim() &&
                closestComposed(node, "table") === Pb &&
                getDiffSideCell(node) &&
                !closestComposed(node, ".thread-group") &&
                !isSelectionBlocked(node, sb, visibilityCache, rawSelectionText)
              ) {
                slices = node;
                shadowRoots = true;
              }
            }
          }
        }
        rawSelectionText = (selection?.toString() ?? "").slice(0, maxTextLength);
        var scope = getDiffSideScope(slices, range);
        if (scope) {
          slices = Ua.filter(
            (item) => !isExcludedFromSideScope(item.node, scope, map, visibilityCache)
          );
          if (slices.length === 0) return null;
          Ua = md = "";
          cd = null;
          for (var visibleText of slices) {
            range = getSliceText(visibleText, visibleText.start, visibleText.end);
            if (!range) continue;
            Pb = getDiffRowKey(visibleText.node);
            if (Ua && needsRowNewline(Ua, range, cd, Pb)) {
              md += "\n";
            }
            md += range;
            Ua = range;
            cd = Pb;
            if (md.length >= maxTextLength) break;
          }
          visibleText = md.slice(0, maxTextLength);
          if (!visibleText.trim()) return null;
          let scopeStartOffset = (md = isShadowRoot(scope.root)
              ? scope.root
              : closestComposed(slices[0].node, "table"))
              ? textMap.enterOffset.get(md)
              : undefined,
            scopeEndOffset = md ? textMap.exitOffset.get(md) : undefined;
          md = (slice, step) => {
            var TF = textMap.byText.get(slice.node),
              prevText =
                step < 0 ? getSliceText(slice, 0, slice.start) : getSliceText(slice, slice.end),
              contextText = prevText;
            prevText = prevText || getSliceText(slice, slice.start, slice.end);
            slice = getDiffRowKey(slice.node);
            if (TF)
              for (
                TF = TF.idx + step;
                TF >= 0 && TF < textMap.nodes.length && contextText.length < contextLength;
                TF += step
              ) {
                var lv = textMap.nodes[TF];
                if (
                  (step < 0 && scopeStartOffset !== undefined && lv.end <= scopeStartOffset) ||
                  (step > 0 && scopeEndOffset !== undefined && lv.start >= scopeEndOffset)
                )
                  break;
                if (isExcludedFromSideScope(lv.node, scope, map, visibilityCache)) continue;
                let nodeText = textMap.fullText.slice(lv.start, lv.end);
                lv = getDiffRowKey(lv.node);
                prevText =
                  prevText &&
                  (step < 0
                    ? needsRowNewline(nodeText, prevText, lv, slice)
                    : needsRowNewline(prevText, nodeText, slice, lv))
                    ? "\n"
                    : "";
                contextText =
                  step < 0 ? nodeText + prevText + contextText : contextText + prevText + nodeText;
                prevText = nodeText;
                slice = lv;
              }
            return step < 0
              ? contextText.slice(Math.max(0, contextText.length - contextLength))
              : contextText.slice(0, contextLength);
          };
          return {
            visibleText: visibleText,
            beforeText: md(slices[0], -1),
            afterText: md(slices[slices.length - 1], 1),
            slices: slices,
            rects: measureSlicesRects(slices, visibilityCache, null),
            fallbackRange: null,
            isCollapsed: fallbackRange.isCollapsed,
            scope: scope,
            rawSelectionText: rawSelectionText,
          };
        }
        visibleText = textMap.fullText.slice(startOffset, endOffset).slice(0, maxTextLength);
        if (!visibleText.trim()) return null;
        slices = sliceTextNodes(textMap.nodes, startOffset, endOffset);
        return {
          visibleText: visibleText,
          beforeText: textMap.fullText.slice(Math.max(0, startOffset - contextLength), startOffset),
          afterText: textMap.fullText.slice(endOffset, endOffset + contextLength),
          slices: slices,
          rects: measureSlicesRects(slices, visibilityCache, fallbackRange.fallbackRange),
          fallbackRange: fallbackRange.fallbackRange,
          isCollapsed: fallbackRange.isCollapsed,
          rawSelectionText: rawSelectionText,
        };
      },
      resolveActiveFrame = () => {
        var doc = document;
        for (let frameDepth = 0; frameDepth <= 3; frameDepth++) {
          let unreachable = doc.activeElement;
          for (var Fa = 0; unreachable?.shadowRoot && Fa < 32; Fa++) {
            trackShadowRoot(unreachable.shadowRoot);
            let activeElement = unreachable.shadowRoot.activeElement;
            if (!activeElement || activeElement === unreachable) break;
            unreachable = activeElement;
          }
          if (!unreachable || !embeddedFrameTagRegex.test(unreachable.tagName)) break;
          Fa = frameDepth < 3 ? getIframeContentDoc(unreachable) : null;
          if (!Fa || !isIframeElement(unreachable))
            return {
              doc: doc,
              unreachable: unreachable,
            };
          attachFrameEl(unreachable, frameDepth + 1);
          doc = Fa;
        }
        return {
          doc: doc,
          unreachable: null,
        };
      },
      findActiveSelection = (visibilityCache = new Map()) =>
        withFrameVisitCache(() => {
          var set = new Set();
          for (let doc of [
            activeSelectionDoc,
            resolveActiveFrame().doc,
            document,
            ...getAttachedFrameDocs(),
          ]) {
            if (set.has(doc) || !getIframeChain(doc)) continue;
            set.add(doc);
            let selectionInfo = readDocumentSelection(doc, visibilityCache);
            if (selectionInfo) return selectionInfo;
          }
          return null;
        }),
      isUninstalled = false,
      activeSelectionText = null,
      hasPendingSelection = false,
      preventedMenuText = null,
      preventedMenuUntil = 0,
      resetForceContextMenu = () => {
        preventedMenuText = null;
        preventedMenuUntil = 0;
      },
      syncUnreachableFrameState = () => {
        if (!isInspectMode && !isUninstalled)
          if (resolveActiveFrame().unreachable) {
            clearTimeout(selectionSyncTimer);
            selectionSyncTimer = undefined;
            hasPendingSelection = false;
            let shouldEmitClear = !inUnreachableFrame || activeSelection !== null;
            activeSelectionText = lastSelectionScope = activeSelection = null;
            resetForceContextMenu();
            inUnreachableFrame = true;
            if (shouldEmitClear) {
              emitMessage({
                v: 1,
                kind: "clear",
                unreachableFrame: true,
              });
            }
          } else if (inUnreachableFrame) {
            inUnreachableFrame = false;
            emitMessage({
              v: 1,
              kind: "clear",
            });
          }
      },
      clearUnreachableFrame = (emitClear) => {
        var unreachable = resolveActiveFrame().unreachable,
          wasUnreachable = inUnreachableFrame;
        inUnreachableFrame = false;
        if (isStyledElement(unreachable)) {
          unreachable.blur();
        }
        if (wasUnreachable && emitClear) {
          emitMessage({
            v: 1,
            kind: "clear",
          });
        }
      },
      publishSelection = () => {
        hasPendingSelection = false;
        if (!isInspectMode) {
          withFrameVisitCache(() => {
            var wasUnreachable = false;
            if (inUnreachableFrame) {
              if (resolveActiveFrame().unreachable) return;
              inUnreachableFrame = false;
              wasUnreachable = true;
            }
            var selectionInfo = findActiveSelection(new Map());
            if (selectionInfo && selectionInfo.visibleText.trim()) {
              if (preventedMenuText !== null && preventedMenuText !== selectionInfo.visibleText)
                resetForceContextMenu();
              activeSelectionText = selectionInfo.visibleText;
              lastSelectionScope = selectionInfo.scope
                ? {
                    text: selectionInfo.visibleText,
                    beforeText: selectionInfo.beforeText,
                    afterText: selectionInfo.afterText,
                    scope: selectionInfo.scope,
                  }
                : null;
              activeSelection = {
                slices: selectionInfo.slices,
                fallbackRange: selectionInfo.fallbackRange,
                isCollapsed: selectionInfo.isCollapsed,
              };
              emitMessage({
                v: 1,
                kind: "selection",
                text: selectionInfo.visibleText,
                beforeText: selectionInfo.beforeText,
                afterText: selectionInfo.afterText,
                rects: selectionInfo.rects,
                rawSelectionText: selectionInfo.rawSelectionText,
              });
            } else {
              activeSelectionText = null;
              resetForceContextMenu();
              if (activeSelection !== null || wasUnreachable) {
                activeSelection = null;
                emitMessage({
                  v: 1,
                  kind: "clear",
                });
              }
            }
          });
        }
      };
    defineWindowGlobal("agyBrowserSelectionSync", () => {
      if (!isInspectMode) {
        withFrameVisitCache(() => {
          syncAttachedFrames();
          syncUnreachableFrameState();
          if (!inUnreachableFrame) {
            activeSelection = null;
            publishSelection();
          }
        });
      }
    });
    var clearDocSelections = (doc) => {
        doc.getSelection()?.removeAllRanges();
        for (let shadowRoot of collectShadowRoots(doc.body || doc.documentElement))
          shadowRoot.getSelection?.()?.removeAllRanges();
      },
      clearAllSelections = () => {
        for (let doc of [document, ...getAttachedFrameDocs()]) clearDocSelections(doc);
      },
      clearOtherDocSelections = (activeDoc) =>
        withFrameVisitCache(() => {
          var cleared = false;
          for (let doc of [document, ...getAttachedFrameDocs()]) {
            if (doc !== activeDoc && hasNonCollapsedSelection(doc)) {
              clearDocSelections(doc);
              cleared = true;
            }
          }
          return cleared;
        });
    defineWindowGlobal("agyBrowserClearSelection", () => {
      clearTimeout(selectionSyncTimer);
      selectionSyncTimer = undefined;
      hasPendingSelection = false;
      activeSelectionText = null;
      resetForceContextMenu();
      var hadSelection = activeSelection !== null;
      activeSelection = null;
      clearAllSelections();
      if (hadSelection) {
        emitMessage({
          v: 1,
          kind: "clear",
        });
      }
    });
    var set3 = new Set(
        "Shift ArrowLeft ArrowRight ArrowUp ArrowDown Home End PageUp PageDown".split(" ")
      ),
      set4 = new Set(["Control", "Alt", "Meta"]),
      selectionSyncTimer,
      shiftHoldTimer,
      contextMenuTimer,
      isPointerSelecting = false,
      isShiftSelecting = false,
      isSelecting = () => isPointerSelecting || isShiftSelecting,
      stopShiftSelect = () => {
        isShiftSelecting = false;
        if (shiftHoldTimer !== undefined) {
          clearTimeout(shiftHoldTimer);
          shiftHoldTimer = undefined;
        }
      },
      armShiftSelect = () => {
        isShiftSelecting = true;
        if (shiftHoldTimer !== undefined) {
          clearTimeout(shiftHoldTimer);
        }
        shiftHoldTimer = setTimeout(() => {
          shiftHoldTimer = undefined;
          isShiftSelecting = false;
          flushPendingSelection();
        }, 1e3);
      },
      getEventTargetElement = (event) => {
        event =
          (typeof event.composedPath === "function" && event.composedPath()[0]) || event.target;
        return isElementNode(event) ? event : isDomNode(event) ? event.parentElement : null;
      },
      getEventDocument = (event) => {
        var targetEl = getEventTargetElement(event);
        if (targetEl) return getOwnerDoc(targetEl);
        if (isDocumentNode(event.target)) return getOwnerDoc(event.target);
        event = event.currentTarget;
        return isDocumentNode(event)
          ? getOwnerDoc(event)
          : event && "document" in event && isDocumentNode(event.document)
            ? getOwnerDoc(event.document)
            : document;
      },
      onSelectionChange = (event) => {
        if (!isInspectMode) {
          if (event) {
            event = getEventDocument(event);
            if (hasNonCollapsedSelection(event)) {
              activeSelectionDoc = event;
              clearOtherDocSelections(event);
            }
          }
          clearTimeout(selectionSyncTimer);
          if (isSelecting()) {
            selectionSyncTimer = undefined;
            hasPendingSelection = true;
            if (isShiftSelecting) {
              armShiftSelect();
            }
          } else {
            hasPendingSelection = false;
            selectionSyncTimer = setTimeout(() => {
              selectionSyncTimer = undefined;
              if (isSelecting()) {
                hasPendingSelection = true;
                if (isShiftSelecting) {
                  armShiftSelect();
                }
              } else {
                publishSelection();
              }
            }, 120);
          }
        }
      },
      flushPendingSelection = () => {
        if (!isSelecting() && hasPendingSelection) {
          hasPendingSelection = false;
          clearTimeout(selectionSyncTimer);
          selectionSyncTimer = undefined;
          publishSelection();
        }
      },
      isApplePlatform = /Mac|iPhone|iPad|iPod/i.test(hostWindow.navigator?.platform ?? ""),
      isContextClick = (event) =>
        event.button === 2 ||
        (isApplePlatform && event.button === 0 && event.ctrlKey && !event.metaKey && !event.altKey),
      clearUnreachableIfNeeded = (event) => {
        if (!((event = getEventTargetElement(event)) && isOpaqueFrame(event))) {
          clearUnreachableFrame(true);
        }
      },
      pointerDownPos = null,
      onPointerDown = (event) => {
        if (
          !isInspectMode &&
          isTrustedEvent(event) &&
          (clearUnreachableIfNeeded(event),
          event.button === 2 || (event.button === 0 && event.ctrlKey) || resetForceContextMenu(),
          event.shiftKey ? armShiftSelect() : stopShiftSelect(),
          event.button === 0 && !isContextClick(event))
        ) {
          let doc = getEventDocument(event);
          isPointerSelecting = true;
          pointerDownPos = toTopViewportPoint(event.clientX, event.clientY, doc);
          if (!event.shiftKey) {
            activeSelectionDoc = doc;
            if (
              clearOtherDocSelections(doc) ||
              (activeSelection !== null && activeSelection.isCollapsed())
            ) {
              onSelectionChange();
            }
          }
        }
      },
      onMouseDown = (event) => {
        if (!isInspectMode && isTrustedEvent(event)) {
          clearUnreachableIfNeeded(event);
        }
      },
      onPointerMove = (event) => {
        if (!isInspectMode && isTrustedEvent(event)) {
          var shouldFlush = false;
          if (isShiftSelecting && !event.shiftKey) {
            stopShiftSelect();
            shouldFlush = true;
          }
          if (
            isPointerSelecting &&
            typeof event.buttons === "number" &&
            (event.buttons & 1) === 0
          ) {
            isPointerSelecting = false;
            shouldFlush = true;
          }
          if (shouldFlush) {
            flushPendingSelection();
          }
        }
      },
      onPointerUp = (event) => {
        if (!isInspectMode) {
          if (isTrustedEvent(event) && !event.shiftKey) {
            stopShiftSelect();
          }
          if (
            event.button === 0 ||
            (typeof event.buttons === "number" && (event.buttons & 1) === 0)
          )
            isPointerSelecting = false;
          flushPendingSelection();
        }
      },
      hasAnySelection = () =>
        activeSelection === null || activeSelection.isCollapsed()
          ? [document, ...getAttachedFrameDocs()].some(hasNonCollapsedSelection)
          : true,
      onContextMenu = (event) => {
        if (isTrustedEvent(event)) {
          if (isInspectMode) {
            setInspectMode(false, true, false);
          }
          var doc = getEventDocument(event),
            Ua = getEventTargetElement(event);
          Ua = !Ua || !isOpaqueFrame(Ua);
          var clientPos = toTopViewportPoint(event.clientX, event.clientY, doc);
          isPointerSelecting = false;
          stopShiftSelect();
          var shouldClearUnreachable = Ua && inUnreachableFrame;
          if (Ua) {
            clearUnreachableFrame(false);
          }
          if (hasNonCollapsedSelection(doc)) {
            activeSelectionDoc = doc;
          }
          if (
            selectionSyncTimer !== undefined ||
            hasPendingSelection ||
            activeSelection !== null ||
            hasAnySelection()
          ) {
            hasPendingSelection = false;
            clearTimeout(selectionSyncTimer);
            selectionSyncTimer = undefined;
            publishSelection();
          }
          if (shouldClearUnreachable && activeSelection === null) {
            emitMessage({
              v: 1,
              kind: "clear",
            });
          }
          clearTimeout(contextMenuTimer);
          contextMenuTimer = undefined;
          if (activeSelection && activeSelectionText) {
            var selectionText = activeSelectionText;
            if (preventedMenuText === selectionText && Date.now() <= preventedMenuUntil) {
              resetForceContextMenu();
              event.stopImmediatePropagation();
              let kc = Math.round(clientPos?.x ?? event.clientX),
                tc = Math.round(clientPos?.y ?? event.clientY);
              contextMenuTimer = setTimeout(() => {
                contextMenuTimer = undefined;
                if (!isUninstalled) {
                  if (
                    event.defaultPrevented &&
                    activeSelection !== null &&
                    activeSelectionText === selectionText
                  ) {
                    emitMessage({
                      v: 1,
                      kind: "force-context-menu",
                      x: kc,
                      y: tc,
                    });
                  }
                }
              }, 0);
            } else {
              resetForceContextMenu();
              contextMenuTimer = setTimeout(() => {
                contextMenuTimer = undefined;
                if (
                  !isUninstalled &&
                  event.defaultPrevented &&
                  activeSelection !== null &&
                  activeSelectionText === selectionText
                ) {
                  preventedMenuText = selectionText;
                  preventedMenuUntil = Date.now() + 3e3;
                }
              }, 0);
            }
          } else resetForceContextMenu();
        }
      },
      cancelPendingDrag = () => {
        if (!isInspectMode) {
          isPointerSelecting = false;
          stopShiftSelect();
          flushPendingSelection();
        }
      },
      onVisibilityChange = () => {
        if (document.visibilityState === "hidden" || document.hidden) {
          cancelPendingDrag();
        }
      },
      selectionRafId = 0,
      isInspectOverlayNode = (target) =>
        isElementNode(target) && target.hasAttribute("data-agy-inspect-overlay"),
      isOverlayMutation = (mutation) =>
        isInspectOverlayNode(mutation.target) ||
        (mutation.type === "childList" &&
          Array.from(mutation.addedNodes).every(isInspectOverlayNode) &&
          Array.from(mutation.removedNodes).every(isInspectOverlayNode));
    domObserver =
      typeof MutationObserver !== "undefined"
        ? new MutationObserver((mutations) => {
            if (!(map.size === 0 || mutations.every(isOverlayMutation))) {
              clearTimeout(mutationRefreshTimer);
              mutationRefreshTimer = setTimeout(() => {
                resolveCommentAnchors();
                emitCommentAnchors();
              }, 150);
            }
          })
        : null;
    var documentElement = document.documentElement || document.body;
    if (documentElement) {
      collectShadowRoots(documentElement);
    }
    var consumeEvent = (event) => {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
      },
      onKeyDown = (event) => {
        if (isInspectMode) {
          if (
            isTrustedEvent(event) &&
            event.key === "Escape" &&
            !event.isComposing &&
            Reflect.get(event, "keyCode") !== 229
          ) {
            consumeEvent(event);
            setInspectMode(false, true);
          }
        } else {
          if (isTrustedEvent(event)) {
            if (event.key !== "Control") {
              resetForceContextMenu();
            }
            var Fa = event.key === "Shift" && !event.metaKey && !event.ctrlKey && !event.altKey,
              Ua = event.shiftKey && event.key !== "Shift" && set3.has(event.key);
            let isHeldShiftModifier = isShiftSelecting && event.shiftKey && set4.has(event.key);
            if (Fa || Ua || isHeldShiftModifier) {
              armShiftSelect();
            } else {
              if (isShiftSelecting) {
                stopShiftSelect();
                flushPendingSelection();
              }
            }
          }
          Fa =
            (typeof event.composedPath === "function" ? event.composedPath()[0] : null) ??
            event.target;
          if (
            !event.isComposing &&
            !isEditableTarget(isDomNode(Fa) ? Fa : null) &&
            ((Fa =
              (event.metaKey || event.ctrlKey) &&
              !event.shiftKey &&
              !event.altKey &&
              event.key.toLowerCase() === "l"),
            (Ua =
              !event.metaKey &&
              !event.ctrlKey &&
              !event.altKey &&
              !event.shiftKey &&
              event.key.toLowerCase() === "c"),
            Fa || Ua)
          ) {
            if (selectionSyncTimer !== undefined || hasPendingSelection) {
              clearTimeout(selectionSyncTimer);
              selectionSyncTimer = undefined;
              hasPendingSelection = false;
              publishSelection();
            } else {
              if (!(activeSelection && !activeSelection.isCollapsed())) {
                publishSelection();
              }
            }
            if (activeSelection) {
              event.preventDefault();
              emitMessage({
                v: 1,
                kind: "chord",
                chord: Fa ? "quote" : "comment",
              });
            }
          }
        }
      },
      set5 = new Set(
        "button checkbox menuitem option radio switch tab textbox searchbox combobox".split(" ")
      ),
      isInteractiveElement = (element) => {
        var tagName = element.tagName.toUpperCase();
        if (
          tagName === "BUTTON" ||
          tagName === "INPUT" ||
          tagName === "SELECT" ||
          tagName === "TEXTAREA" ||
          tagName === "SUMMARY" ||
          (isStyledElement(element) && element.isContentEditable) ||
          element.getAttribute("contenteditable") === "true"
        )
          return true;
        element = (element.getAttribute("role") || "").trim().toLowerCase();
        return set5.has(element);
      },
      findClickedLink = (event) => {
        var extractAnchorInfo = (anchor) => {
            if (
              (isStyledElement(anchor) && anchor.isContentEditable) ||
              anchor.getAttribute("contenteditable") === "true"
            )
              return null;
            var rawHref = anchor.getAttribute("href") || anchor.getAttribute("xlink:href");
            if (!rawHref || !rawHref.trim() || anchor.hasAttribute("download")) return null;
            var href = "",
              href2 = anchor.href;
            if (typeof href2 === "string") href = href2;
            else
              try {
                href = new URL(rawHref.trim(), anchor.baseURI || hostWindow.location.href).href;
              } catch {
                return null;
              }
            return !href || href.length > maxTextLength || !/^https?:\/\//i.test(href)
              ? null
              : {
                  anchor: anchor,
                  rawHref: rawHref,
                  href: href,
                };
          },
          Ua = typeof event.composedPath === "function" ? event.composedPath() : [];
        if (Ua.length > 0) {
          for (event = 0; event < Ua.length; event++) {
            let node = Ua[event];
            if (isElementNode(node)) {
              if (node.tagName.toUpperCase() === "A") return extractAnchorInfo(node);
              if (isInteractiveElement(node)) break;
            }
          }
          return null;
        }
        Ua = event.target;
        for (Ua = isElementNode(Ua) ? Ua : isDomNode(Ua) ? Ua.parentElement : null; Ua;) {
          if (Ua.tagName.toUpperCase() === "A") return extractAnchorInfo(Ua);
          if (isInteractiveElement(Ua)) break;
          Ua = Ua.parentElement;
        }
        return null;
      },
      isSpaHashRoute = (hash) =>
        hash.startsWith("#/") ||
        hash.startsWith("#!") ||
        /^#%2[fF]/.test(hash) ||
        hash.startsWith("#%21"),
      isSamePageAnchorLink = (linkInfo) => {
        var rawHref = linkInfo.rawHref.trim();
        if (rawHref.startsWith("#")) return !isSpaHashRoute(rawHref);
        try {
          let url = new URL(linkInfo.href);
          return (
            url.origin === hostWindow.location.origin &&
            url.pathname === hostWindow.location.pathname &&
            url.search === hostWindow.location.search &&
            !!url.hash &&
            !isSpaHashRoute(url.hash)
          );
        } catch {
          return false;
        }
      },
      openTabTimer,
      pendingOpenTabEvent = null,
      clearPendingOpenTab = () => {
        if (openTabTimer !== undefined) {
          clearTimeout(openTabTimer);
          openTabTimer = undefined;
        }
        pendingOpenTabEvent = null;
      },
      draftActivateTimer,
      clearDraftActivateTimer = () => {
        clearTimeout(draftActivateTimer);
        draftActivateTimer = undefined;
      },
      set6 = new Set(),
      clearFindTimers = () => {
        for (let timerId of set6) clearTimeout(timerId);
        set6.clear();
      },
      isMacPlatform = () =>
        typeof navigator !== "undefined" &&
        /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || ""),
      onFindShortcutKeydown = (event) => {
        if (
          !(
            isUninstalled ||
            !isTrustedEvent(event) ||
            event.isComposing ||
            Reflect.get(event, "keyCode") === 229 ||
            typeof event.key !== "string" ||
            event.key.toLowerCase() !== "f" ||
            event.altKey ||
            event.shiftKey
          ) &&
          (isMacPlatform() ? event.metaKey && !event.ctrlKey : event.ctrlKey && !event.metaKey)
        ) {
          var timerId = setTimeout(() => {
            set6.delete(timerId);
            if (!(isUninstalled || event.defaultPrevented)) {
              if (
                !isInspectMode &&
                (selectionSyncTimer !== undefined ||
                  hasPendingSelection ||
                  (activeSelection !== null && activeSelection.isCollapsed()) ||
                  (activeSelection === null && hasAnySelection()))
              ) {
                clearTimeout(selectionSyncTimer);
                selectionSyncTimer = undefined;
                hasPendingSelection = false;
                publishSelection();
              }
              emitMessage({
                v: 1,
                kind: "chord",
                chord: "find",
              });
            }
          }, 0);
          set6.add(timerId);
        }
      },
      setInspectMode = (enabled, emitExit, syncAfter = true) => {
        if (isInspectMode !== enabled && (!enabled || ensureInspectOverlay())) {
          clearWheelPassthroughTimer();
          isPointerSelecting = false;
          stopShiftSelect();
          hasPendingSelection = false;
          clearPendingOpenTab();
          if (enabled) {
            clearDraftActivateTimer();
          }
          clearTimeout(selectionSyncTimer);
          selectionSyncTimer = undefined;
          var fb = activeSelection !== null;
          activeSelectionText = lastSelectionScope = activeSelection = null;
          resetForceContextMenu();
          isInspectMode = enabled;
          if (fb) {
            emitMessage({
              v: 1,
              kind: "clear",
            });
          }
          if (inspectRafId !== 0) {
            hostWindow.cancelAnimationFrame(inspectRafId);
            inspectRafId = 0;
          }
          fb = document.documentElement;
          if (enabled) {
            lastInspectedSelection = null;
            isWheelPassthrough = false;
            cursor = fb?.style.cursor ?? "";
            if (fb) {
              fb.style.cursor = "crosshair";
            }
            withFrameVisitCache(() => {
              syncAttachedFrames(true);
              updateIframeShields();
            });
            enabled = document.activeElement;
            for (emitExit = 0; enabled && emitExit <= 3;)
              if (enabled.shadowRoot) {
                trackShadowRoot(enabled.shadowRoot);
                syncAfter = enabled.shadowRoot.activeElement;
                if (!syncAfter || syncAfter === enabled) break;
                enabled = syncAfter;
              } else if (emitExit < 3) {
                syncAfter = getIframeContentDoc(enabled);
                fb = syncAfter?.activeElement;
                if (
                  !syncAfter ||
                  !fb ||
                  fb === enabled ||
                  fb === syncAfter.body ||
                  fb === syncAfter.documentElement
                )
                  break;
                enabled = fb;
                emitExit++;
              } else break;
            if (isStyledElement(enabled) && embeddedFrameTagRegex.test(enabled.tagName)) {
              enabled.blur();
            }
            clearUnreachableFrame(true);
          } else {
            hoveredInspectEl = null;
            isWheelPassthrough = false;
            inspectOverlayHost?.remove();
            inspectShieldLayer = inspectOverlayHost = null;
            iframeShieldElements = [];
            inspectHighlightBox = null;
            if (fb && fb.style.cursor === "crosshair") fb.style.cursor = cursor;
            if (emitExit)
              emitMessage({
                v: 1,
                kind: "inspect-exit",
              });
            syncUnreachableFrameState();
            if (syncAfter && !isUninstalled && !inUnreachableFrame && hasAnySelection())
              publishSelection();
          }
        }
      },
      buildElementSelection = (element) => {
        var rect = getVisibleElementRect(element);
        if (!element || !rect) return null;
        var locator = buildElementLocator(element);
        if (!locator) return null;
        var text = extractElementLabel(element),
          isSensitive = isSensitiveElement(element);
        lastInspectedSelection = {
          element: element,
          locator: locator,
          text: text,
        };
        return {
          v: 1,
          kind: "selection",
          text: text,
          beforeText: "",
          afterText: "",
          rects: [rect],
          locator: locator,
          isElementSelection: true,
          ...(isSensitive
            ? {
                sensitive: true,
              }
            : {}),
        };
      };
    defineWindowGlobal("agyBrowserSetInspectMode", (enabled) => {
      if (!enabled) {
        lastInspectedSelection = null;
      }
      setInspectMode(!!enabled, false);
      return isInspectMode;
    });
    var onInspectMouseMove = (event) => {
        if (
          isInspectMode &&
          isTrustedEvent(event) &&
          (event = toTopViewportPoint(event.clientX, event.clientY, getEventDocument(event)))
        ) {
          inspectMouseX = event.x;
          inspectMouseY = event.y;
          if (isWheelPassthrough) {
            clearWheelPassthroughTimer();
            isWheelPassthrough = false;
            if (inspectShieldLayer) {
              inspectShieldLayer.style.pointerEvents = "auto";
            }
          }
          if (inspectRafId === 0) {
            inspectRafId = hostWindow.requestAnimationFrame(() => {
              inspectRafId = 0;
              if (isInspectMode) {
                withFrameVisitCache(() => {
                  hoveredInspectEl = pickInspectElementAt(inspectMouseX, inspectMouseY);
                  updateIframeShields();
                  renderInspectHighlight();
                });
              }
            });
          }
        }
      },
      onInspectPointerEvent = (event) => {
        if (isInspectMode) {
          if (isTrustedEvent(event) && isContextClick(event)) {
            setInspectMode(false, true);
          } else {
            if (event.button === 0) {
              consumeEvent(event);
            }
          }
        }
      },
      onInspectAuxClick = (event) => {
        if (isInspectMode) {
          if (event.button === 2) {
            if (isTrustedEvent(event)) {
              setInspectMode(false, true);
            }
          } else {
            consumeEvent(event);
          }
        }
      },
      onInspectClick = (event) => {
        if (isInspectMode && event.button === 0 && (consumeEvent(event), isTrustedEvent(event))) {
          var targetElement = getEventTargetElement(event);
          targetElement = targetElement ? liftSvgRoot(targetElement) : null;
          var hitElement = toTopViewportPoint(
            event.clientX,
            event.clientY,
            getEventDocument(event)
          );
          hitElement = hitElement ? pickInspectElementAt(hitElement.x, hitElement.y) : null;
          if (
            (event =
              (event.clientX !== 0 || event.clientY !== 0
                ? [hitElement, targetElement, hoveredInspectEl]
                : [targetElement, hitElement, hoveredInspectEl]
              ).find((item) => getVisibleElementRect(item) !== null) ?? null)
          ) {
            clearAllSelections();
            clearUnreachableFrame(false);
            setInspectMode(false, false, false);
            if ((event = buildElementSelection(event))) emitMessage(event);
            else
              emitMessage({
                v: 1,
                kind: "inspect-exit",
              });
          }
        }
      },
      onLinkClickCapture = (event) => {
        if (!(
          isInspectMode ||
          isContextClick(event) ||
          !isTrustedEvent(event) ||
          event.defaultPrevented ||
          event.button !== 0 ||
          event.altKey ||
          event.shiftKey
        ))
          if (event.metaKey || event.ctrlKey) {
            var linkInfo = findClickedLink(event);
            if (linkInfo) {
              event.preventDefault();
              emitMessage({
                v: 1,
                kind: "open-tab",
                url: linkInfo.href,
              });
            }
          } else if (
            (linkInfo = findClickedLink(event)) &&
            (linkInfo.anchor.getAttribute("target") || "").trim().toLowerCase() === "_blank" &&
            !isSamePageAnchorLink(linkInfo)
          ) {
            clearPendingOpenTab();
            pendingOpenTabEvent = event;
            var href = linkInfo.href;
            openTabTimer = hostWindow.setTimeout(() => {
              openTabTimer = undefined;
              if (pendingOpenTabEvent === event) {
                pendingOpenTabEvent = null;
                if (!event.defaultPrevented) {
                  emitMessage({
                    v: 1,
                    kind: "open-tab",
                    url: href,
                  });
                }
              }
            }, 0);
          }
      },
      onLinkClickBubble = (event) => {
        if (!(
          isInspectMode ||
          (pendingOpenTabEvent === event && clearPendingOpenTab(),
          !isTrustedEvent(event) ||
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.altKey ||
            event.shiftKey)
        )) {
          var linkInfo = findClickedLink(event);
          if (
            linkInfo &&
            (linkInfo.anchor.getAttribute("target") || "").trim().toLowerCase() === "_blank" &&
            !isSamePageAnchorLink(linkInfo)
          ) {
            event.preventDefault();
            emitMessage({
              v: 1,
              kind: "open-tab",
              url: linkInfo.href,
            });
          }
        }
      },
      onLinkAuxClick = (event) => {
        if (!(
          isInspectMode ||
          !isTrustedEvent(event) ||
          event.defaultPrevented ||
          event.button !== 1 ||
          event.altKey ||
          event.shiftKey ||
          event.metaKey ||
          event.ctrlKey
        )) {
          var linkInfo = findClickedLink(event);
          if (linkInfo) {
            event.preventDefault();
            emitMessage({
              v: 1,
              kind: "open-tab",
              url: linkInfo.href,
            });
          }
        }
      },
      isInteractiveElement2 = (element) => {
        var tagName = element.tagName.toUpperCase();
        return (
          isInteractiveElement(element) ||
          ((tagName === "A" || tagName === "AREA") &&
            (element.hasAttribute("href") || element.hasAttribute("xlink:href"))) ||
          tagName === "LABEL" ||
          (element.getAttribute("role") || "").trim().toLowerCase() === "link"
        );
      },
      isDraftCommentClick = (event) => {
        if (
          !enableHighlights ||
          isUninstalled ||
          isInspectMode ||
          !isTrustedEvent(event) ||
          event.button !== 0 ||
          event.detail !== 1 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          event.defaultPrevented
        )
          return false;
        var draftEntry = map.get("__agy_draft_comment__");
        if (
          draftEntry === undefined ||
          isElementAnchorSpec(draftEntry.spec) ||
          draftEntry.slices === null ||
          draftEntry.slices.length === 0
        )
          return false;
        var point = toTopViewportPoint(event.clientX, event.clientY, getEventDocument(event));
        if (!point) return false;
        var clickX = point.x,
          clickY = point.y;
        if (
          pointerDownPos !== null &&
          Math.hypot(clickX - pointerDownPos.x, clickY - pointerDownPos.y) > 5
        )
          return false;
        var targetElement =
          (typeof event.composedPath === "function" ? event.composedPath() : []).find((item) =>
            isElementNode(item)
          ) ?? (isElementNode(event.target) ? event.target : null);
        if (targetElement === null) return false;
        event = getOwnerDoc(targetElement);
        draftEntry = draftEntry.slices.filter(
          (slice) => isConnectedNode(slice.node) && isComposedAncestor(targetElement, slice.node)
        );
        if (draftEntry.length === 0 || isEditableTarget(targetElement)) return false;
        for (
          point = targetElement;
          point && point !== event.body && point !== event.documentElement;
          point = getComposedParent(point)
        )
          if (isInteractiveElement2(point)) return false;
        if (hasAnySelection()) return false;
        var hitElement = deepElementFromPoint(clickX, clickY);
        return hitElement === null
          ? false
          : draftEntry.some((item) => {
              if (!isComposedAncestor(hitElement, item.node)) return false;
              var nodeDoc = getOwnerDoc(item.node),
                range = nodeDoc.createRange();
              range.setStart(item.node, item.start);
              range.setEnd(item.node, item.end);
              return Array.from(range.getClientRects()).some((item) => {
                item = clipRectToViewport(item, nodeDoc);
                return (
                  !!item &&
                  item.x - 1 <= clickX &&
                  clickX <= item.x + item.width + 1 &&
                  item.y - 1 <= clickY &&
                  clickY <= item.y + item.height + 1
                );
              });
            });
      },
      onDraftAnchorClick = (event) => {
        clearDraftActivateTimer();
        if (isDraftCommentClick(event)) {
          draftActivateTimer = setTimeout(() => {
            draftActivateTimer = undefined;
            if (!(isUninstalled || isInspectMode || event.defaultPrevented || hasAnySelection())) {
              emitMessage({
                v: 1,
                kind: "activate-draft",
              });
            }
          }, 0);
        }
      },
      onKeyUp = (event) => {
        if (!(isInspectMode || (event.key !== "Shift" && event.shiftKey))) {
          stopShiftSelect();
          flushPendingSelection();
        }
      },
      visitedDocsMap = null,
      hasVisitedDoc = (doc, includeShadowRoots) =>
        !(!visitedDocsMap?.has(doc) || (includeShadowRoots && !visitedDocsMap.get(doc))),
      attachIfIframe = (iframe, includeShadowRoots = false) => {
        if (!isIframeElement(iframe)) return false;
        var frameChain = getIframeChain(getOwnerDoc(iframe));
        if (frameChain && frameChain.length < 3) {
          attachFrameEl(iframe, frameChain.length + 1, includeShadowRoots);
        }
        return true;
      },
      onWindowBlur = () => {
        cancelPendingDrag();
        syncUnreachableFrameState();
      },
      onPageHide = (event) => {
        clearFindTimers();
        if (event.persisted) {
          setInspectMode(false, false, false);
          clearDraftActivateTimer();
          lastInspectedSelection = null;
          isPointerSelecting = false;
          stopShiftSelect();
          hasPendingSelection = false;
          activeSelectionDoc = document;
          inUnreachableFrame = false;
          for (let frameDoc of Array.from(map2.keys())) detachFrameDoc(frameDoc);
          resetForceContextMenu();
          clearTimeout(mutationRefreshTimer);
          mutationRefreshTimer = undefined;
          map.clear();
          map4.clear();
          lastAnchorsJson = "";
          syncMutationObservers();
          clearAllHighlights();
        }
      },
      pointerEventNames = ["pointerdown", "pointerup", "mousedown", "mouseup"];
    window.addEventListener("mousemove", onInspectMouseMove, true);
    window.addEventListener("wheel", onInspectWheel, {
      capture: true,
      passive: true,
    });
    for (let eventName of pointerEventNames)
      window.addEventListener(eventName, onInspectPointerEvent, true);
    window.addEventListener("click", onInspectClick, true);
    window.addEventListener("auxclick", onInspectAuxClick, true);
    document.addEventListener("selectionchange", onSelectionChange);
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("mousedown", onMouseDown, true);
    window.addEventListener("pointermove", onPointerMove, true);
    window.addEventListener("pointerup", onPointerUp, true);
    window.addEventListener("pointercancel", cancelPendingDrag, true);
    window.addEventListener("contextmenu", onContextMenu, true);
    window.addEventListener("dragend", cancelPendingDrag, true);
    window.addEventListener("blur", onWindowBlur);
    window.addEventListener("pagehide", onPageHide);
    document.addEventListener("visibilitychange", onVisibilityChange);
    document.addEventListener("load", onFrameLoad, true);
    document.addEventListener("focusin", onFocusIn, true);
    window.addEventListener("scroll", scheduleFrameUpdate, true);
    window.addEventListener("resize", scheduleFrameUpdate);
    window.addEventListener("keydown", onKeyDown, true);
    if (enableFindChord) {
      window.addEventListener("keydown", onFindShortcutKeydown, true);
    }
    window.addEventListener("keyup", onKeyUp, true);
    document.addEventListener("click", onLinkClickCapture, true);
    document.addEventListener("click", onDraftAnchorClick, true);
    window.addEventListener("click", onLinkClickBubble);
    document.addEventListener("auxclick", onLinkAuxClick, true);
    syncAttachedFrames();
    syncUnreachableFrameState();
    var uninstall = () => {
      isUninstalled = true;
      setInspectMode(false, false, false);
      clearWheelPassthroughTimer();
      for (let frameDoc of Array.from(map2.keys())) detachFrameDoc(frameDoc);
      activeSelectionText = lastInspectedSelection = null;
      activeSelectionDoc = document;
      inUnreachableFrame = false;
      resetForceContextMenu();
      clearPendingOpenTab();
      clearDraftActivateTimer();
      clearFindTimers();
      clearTimeout(selectionSyncTimer);
      selectionSyncTimer = undefined;
      clearTimeout(contextMenuTimer);
      contextMenuTimer = undefined;
      isPointerSelecting = false;
      stopShiftSelect();
      hasPendingSelection = false;
      lastSelectionScope = activeSelection = null;
      map3.clear();
      map4.clear();
      clearTimeout(mutationRefreshTimer);
      mutationRefreshTimer = undefined;
      domObserver?.disconnect();
      map.clear();
      clearAllHighlights();
      isObservingDom = false;
      weakSet = new WeakSet();
      weakSet2 = new WeakSet();
      for (let shadowRoot of set) {
        shadowRoot.removeEventListener("scroll", scheduleFrameUpdate, true);
        shadowRoot.removeEventListener("load", onFrameLoad, true);
      }
      set.clear();
      if (selectionRafId !== 0) {
        hostWindow.cancelAnimationFrame(selectionRafId);
        selectionRafId = 0;
      }
      if (inspectRafId !== 0) {
        hostWindow.cancelAnimationFrame(inspectRafId);
        inspectRafId = 0;
      }
      window.removeEventListener("mousemove", onInspectMouseMove, true);
      window.removeEventListener("wheel", onInspectWheel, true);
      for (let eventName of pointerEventNames)
        window.removeEventListener(eventName, onInspectPointerEvent, true);
      window.removeEventListener("click", onInspectClick, true);
      window.removeEventListener("auxclick", onInspectAuxClick, true);
      document.removeEventListener("selectionchange", onSelectionChange);
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("mousedown", onMouseDown, true);
      window.removeEventListener("pointermove", onPointerMove, true);
      window.removeEventListener("pointerup", onPointerUp, true);
      window.removeEventListener("pointercancel", cancelPendingDrag, true);
      window.removeEventListener("contextmenu", onContextMenu, true);
      window.removeEventListener("dragend", cancelPendingDrag, true);
      window.removeEventListener("blur", onWindowBlur);
      window.removeEventListener("pagehide", onPageHide);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      document.removeEventListener("load", onFrameLoad, true);
      document.removeEventListener("focusin", onFocusIn, true);
      window.removeEventListener("scroll", scheduleFrameUpdate, true);
      window.removeEventListener("resize", scheduleFrameUpdate);
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("keydown", onFindShortcutKeydown, true);
      window.removeEventListener("keyup", onKeyUp, true);
      document.removeEventListener("click", onLinkClickCapture, true);
      document.removeEventListener("click", onDraftAnchorClick, true);
      window.removeEventListener("click", onLinkClickBubble);
      document.removeEventListener("auxclick", onLinkAuxClick, true);
      try {
        delete hostWindow.agyBrowserSelectionSync;
        delete hostWindow.agyBrowserClearSelection;
        delete hostWindow.agyBrowserSetInspectMode;
        delete hostWindow.agyBrowserSetCommentAnchors;
        delete hostWindow.agyBrowserScrollToCommentAnchor;
        delete hostWindow.agyBrowserSelectionWatcherUninstall;
        delete hostWindow.agyBrowserSelectionWatcherInstalled;
      } catch {}
    };
    defineWindowGlobal("agyBrowserSelectionWatcherUninstall", uninstall);
    return uninstall;
  }
}
export function buildSelectionWatcherScript(
  selectionToken = "__AGY_BROWSER_SELECTION__",
  enableHighlights = false,
  highlightName = "c-comment",
  enableFindChord = false
) {
  var findOffsetsSource = findTextAnchorOffsets.toString();
  return `(function(){(${installBrowserSelectionWatcher.toString()})(${JSON.stringify(selectionToken)},50,8192,128,512,undefined,(${findOffsetsSource}),${!!enableHighlights},${JSON.stringify(highlightName)},${!!enableFindChord});})();`;
}
function syncBrowserHoleAttributes(ownerDocument) {
  if ((ownerDocument = ownerDocument ?? (typeof document !== "undefined" ? document : undefined))) {
    var prevAncestors = browserHoleAncestorsByDoc.get(ownerDocument),
      holeElements = ownerDocument.querySelectorAll(
        '[data-browser-hole]:not([data-browser-hole="false"])'
      );
    if (holeElements.length === 0) {
      if (prevAncestors) {
        for (var nextAncestors of prevAncestors)
          nextAncestors.removeAttribute("data-has-browser-hole");
        browserHoleAncestorsByDoc.delete(ownerDocument);
      }
      ownerDocument.body?.removeAttribute("data-has-drawer-browser-hole");
      ownerDocument.body?.removeAttribute("data-has-three-layer-browser-hole");
    } else {
      nextAncestors = new Set();
      var hasDrawerHole = false,
        hasThreeLayerHole = false;
      for (let holeEl of holeElements)
        for (
          holeEl.getAttribute("data-wcv-three-layer") === "true" && (hasThreeLayerHole = true),
            holeElements = holeEl.parentElement;
          holeElements;
        ) {
          nextAncestors.add(holeElements);
          if (holeElements.classList.contains("aux-drawer-popup")) hasDrawerHole = true;
          holeElements = holeElements.parentElement;
        }
      if (prevAncestors)
        for (let prevAncestor of prevAncestors) {
          if (!nextAncestors.has(prevAncestor))
            prevAncestor.removeAttribute("data-has-browser-hole");
        }
      for (let nextAncestor of nextAncestors) {
        if (nextAncestor.getAttribute("data-has-browser-hole") !== "true")
          nextAncestor.setAttribute("data-has-browser-hole", "true");
      }
      browserHoleAncestorsByDoc.set(ownerDocument, nextAncestors);
      if (ownerDocument.body) {
        if (hasDrawerHole) {
          if (ownerDocument.body.getAttribute("data-has-drawer-browser-hole") !== "true") {
            ownerDocument.body.setAttribute("data-has-drawer-browser-hole", "true");
          }
        } else {
          ownerDocument.body.removeAttribute("data-has-drawer-browser-hole");
        }
        if (hasThreeLayerHole) {
          if (ownerDocument.body.getAttribute("data-has-three-layer-browser-hole") !== "true") {
            ownerDocument.body.setAttribute("data-has-three-layer-browser-hole", "true");
          }
        } else {
          ownerDocument.body.removeAttribute("data-has-three-layer-browser-hole");
        }
      }
    }
  }
}
function hasAgentCursorStopControl(container) {
  return container.querySelector('[data-testid="webview-agent-cursor-stop-container"]') !== null;
}
function hasNonPillWcvTabOverlay(container) {
  return (
    container.querySelector('[data-wcv-tab-overlay]:not([data-wcv-tab-overlay="pill"])') !== null
  );
}
function isWithinEditableElement(target) {
  return (target =
    target instanceof Element ? target : target instanceof Node ? target.parentElement : null)
    ? target.isContentEditable
      ? true
      : target.closest(
          'input, textarea, select, [contenteditable="true"], [contenteditable=""], [contenteditable="plaintext-only"], [role="textbox"], [role="searchbox"], [role="combobox"]'
        ) !== null
    : false;
}
function normalizeDevicePixelRatio(devicePixelRatio) {
  return typeof devicePixelRatio === "number" &&
    Number.isFinite(devicePixelRatio) &&
    devicePixelRatio > 0
    ? devicePixelRatio
    : 1;
}
function getDocumentDispatchState(doc) {
  var state = documentDispatchStateMap.get(doc);
  if (!state) {
    state = {
      syncDispatchDepth: 0,
      focusSuppressTokens: new Map(),
    };
    documentDispatchStateMap.set(doc, state);
  }
  return state;
}
function runWithSyncDispatch(doc, callback) {
  doc = getDocumentDispatchState(doc);
  doc.syncDispatchDepth++;
  try {
    callback();
  } finally {
    doc.syncDispatchDepth--;
  }
}
function blurNonBrowserHoleElement(activeElement) {
  if (
    activeElement instanceof HTMLElement &&
    activeElement !== activeElement.ownerDocument.body &&
    activeElement.closest('[data-browser-hole]:not([data-browser-hole="false"])') === null
  ) {
    activeElement.blur();
  }
}
function createFocusSuppressionGuard(doc, onCancel) {
  var documentDispatchState = getDocumentDispatchState(doc),
    token = Symbol(),
    isCancelled = false,
    cancelPending = null,
    cancel = () => {
      if (!isCancelled) {
        isCancelled = true;
        clearTimeout(timeoutId);
        onCancel();
        cancelPending?.();
        cancelPending = null;
        documentDispatchState.focusSuppressTokens.delete(token);
      }
    };
  documentDispatchState.focusSuppressTokens.set(token, cancel);
  var timeoutId = setTimeout(cancel, 500);
  return {
    settleAfterClick: () => {
      if (!isCancelled) {
        var settleTimer = setTimeout(() => {
          cancelPending = null;
          if (!isCancelled) {
            blurNonBrowserHoleElement(doc.activeElement);
            var closingPortals = Array.from(
              doc.querySelectorAll(
                "[data-base-ui-portal] [data-closed], [data-base-ui-portal] [data-ending-style]"
              )
            );
            if (closingPortals.length === 0) {
              blurNonBrowserHoleElement(doc.activeElement);
              cancel();
            } else {
              var rafId = requestAnimationFrame(() => {
                cancelPending = null;
                var animationPromises = closingPortals.flatMap((item) =>
                  item.getAnimations().map((item) => item.finished)
                );
                Promise.allSettled(animationPromises).then(() => {
                  if (!isCancelled) {
                    var blurTimer = setTimeout(() => {
                      cancelPending = null;
                      blurNonBrowserHoleElement(doc.activeElement);
                      cancel();
                    }, 0);
                    cancelPending = () => {
                      clearTimeout(blurTimer);
                    };
                  }
                });
              });
              cancelPending = () => {
                cancelAnimationFrame(rafId);
              };
            }
          }
        }, 0);
        cancelPending = () => {
          clearTimeout(settleTimer);
        };
      }
    },
    cancel: cancel,
  };
}
function cancelFocusSuppressionTokens(doc) {
  if ((doc = documentDispatchStateMap.get(doc)))
    for (let cancel of [...doc.focusSuppressTokens.values()]) cancel();
}
function createWcvBrowserProxy(doc, tabKey, options, overlayHost) {
  var invokeHost = (method, ...args) => invokeOptionalMethod(overlayHost, method, ...args),
    setBrowserHole = (element, enabled) => {
      if (enabled && isThreeLayerOverlayHost(overlayHost)) {
        if (element.getAttribute("data-wcv-three-layer") !== "true") {
          element.setAttribute("data-wcv-three-layer", "true");
        }
      } else {
        element.removeAttribute("data-wcv-three-layer");
      }
      var ownerDocument =
        element.ownerDocument ?? (typeof document !== "undefined" ? document : undefined);
      if (enabled === false || enabled === "false" || enabled === "") {
        if ((enabled = element.hasAttribute("data-browser-hole")))
          element.removeAttribute("data-browser-hole");
        if (ownerDocument && (enabled || browserHoleAncestorsByDoc.has(ownerDocument)))
          syncBrowserHoleAttributes(ownerDocument);
      } else {
        var Aa = enabled === true ? "true" : enabled;
        if ((enabled = element.getAttribute("data-browser-hole") !== Aa)) {
          element.setAttribute("data-browser-hole", Aa);
        }
        if (!(Aa = !ownerDocument)) {
          if ((enabled = !enabled))
            a: if ((Aa = browserHoleAncestorsByDoc.get(ownerDocument)) && element.isConnected) {
              var ya = 0;
              enabled = false;
              for (var parentElement = element.parentElement; parentElement;) {
                if (!Aa.has(parentElement)) {
                  enabled = false;
                  break a;
                }
                if (parentElement.classList.contains("aux-drawer-popup")) {
                  enabled = true;
                }
                ya++;
                parentElement = parentElement.parentElement;
              }
              if (ya !== Aa.size) {
                enabled = false;
              } else {
                Aa = ownerDocument.body?.getAttribute("data-has-drawer-browser-hole") === "true";
                ya =
                  ownerDocument.body?.getAttribute("data-has-three-layer-browser-hole") === "true";
                enabled =
                  Aa === enabled &&
                  ya === (element.getAttribute("data-wcv-three-layer") === "true");
              }
            } else enabled = false;
          Aa = enabled;
        }
        if (!Aa) {
          syncBrowserHoleAttributes(ownerDocument);
        }
      }
    },
    webview = doc.createElement("div");
  webview.dataset.testid = "wcv-browser-proxy";
  webview.dataset.wcvProxy = "true";
  webview.dataset.wcvTabKey = tabKey;
  Object.assign(webview.style, {
    display: "block",
    border: "0",
    pointerEvents: "none",
    backgroundColor: "transparent",
  });
  webview.setAttribute("partition", options.partition);
  webview.partition = options.partition;
  if (options.allowPopups) {
    webview.setAttribute("allowpopups", "");
  }
  var src = options.initialUrl,
    url = options.initialUrl,
    title = "",
    isLoading = false,
    canGoBack = false,
    canGoForward = false,
    currentWebContentsId = 0,
    domReady = false,
    disposed = false,
    navigationEpoch = 0,
    navigationCommandEpoch = 0,
    visibilityEpoch = 0,
    zOrderSeq = 0,
    staleZOrderSeq = 0,
    lastLoadErrorKey = "",
    lastGuestWidth = 0,
    lastGuestHeight = 0,
    viewportSize = null,
    activePlaceholder = null,
    zOrder = 0,
    isAgentStepActive = false,
    overlaySyncSeq = 0,
    overlayActive = null,
    needsOverlayResync = false,
    resyncOverlayState = null,
    resetHoverState = null,
    cancelFocusSuppression = null,
    applyHostViewState = (hostState) => {
      if (
        hostState &&
        (typeof hostState.isAgentStepActive === "boolean" &&
          (isAgentStepActive = !!hostState.isAgentStepActive) &&
          (resetHoverState?.(), activePlaceholder && (activePlaceholder.style.cursor = "")),
        hostState.zOrder === 0 || hostState.zOrder === 1)
      ) {
        zOrder = hostState.zOrder;
        if (zOrder === 1) {
          resetHoverState?.();
          if (activePlaceholder) {
            activePlaceholder.style.cursor = "";
          }
        }
      }
    },
    applyZOrderIfLatest = (requestSeq) => (hostState) => {
      if (!(disposed || requestSeq !== zOrderSeq)) {
        applyHostViewState(hostState);
      }
    },
    applyElevationResult = (requestSeq) => (hostState) => {
      if (disposed || requestSeq <= staleZOrderSeq) return false;
      applyHostViewState(hostState);
      return true;
    },
    pendingLifecycleOps = 0,
    set = new Set(),
    isWebContentsReady = () => !disposed && currentWebContentsId > 0 && pendingLifecycleOps === 0,
    trackLifecycleOp = (runOp) => {
      pendingLifecycleOps++;
      var isPending = true,
        finishOp = () => {
          if (isPending) {
            isPending = false;
            pendingLifecycleOps--;
          }
        },
        onSettled = () => {
          finishOp();
          return void set.delete(opPromise);
        },
        opPromise = Promise.resolve(runOp(finishOp)).then(onSettled, onSettled);
      set.add(opPromise);
      return opPromise;
    },
    whenWebContentsReady = async () => {
      for (; !isWebContentsReady() && set.size > 0;) await Promise.all([...set]);
      return disposed ? 0 : currentWebContentsId;
    },
    acquireGuest = (initialUrl, onAcquired, webmcpEnabled) => {
      var acquireOptions = {
        tabKey: tabKey,
        initialUrl: initialUrl,
        partition: options.partition,
      };
      if (typeof webmcpEnabled === "boolean") {
        acquireOptions.webmcpEnabled = webmcpEnabled;
      }
      return trackLifecycleOp((finishAcquire) =>
        Promise.resolve(invokeHost("acquire", acquireOptions)).then((result) => {
          finishAcquire();
          if (!disposed) {
            onAcquired(result);
          }
        })
      );
    },
    applyGuestState = (
      guestState,
      emitLoadErrors = false,
      updateUrl = true,
      syncMetadata = true
    ) => {
      if (guestState && !disposed) {
        var ya = currentWebContentsId,
          webContentsId = guestState.webContentsId ?? 0,
          didAttach = webContentsId > 0 && webContentsId !== ya,
          didReattach = ya > 0 && didAttach;
        if (webContentsId > 0) {
          currentWebContentsId = webContentsId;
        }
        ya = () => {
          dispatchWebviewEvent(webview, "did-attach");
          if (didReattach || (overlayActive === true && needsOverlayResync)) {
            resyncOverlayState?.();
          }
        };
        if (syncMetadata) {
          if (
            updateUrl &&
            guestState.url &&
            guestState.url !== "about:blank" &&
            !guestState.url.startsWith("chrome-error://")
          ) {
            url = src = guestState.url;
          }
          title = guestState.title ?? title;
          canGoBack = guestState.canGoBack ?? canGoBack;
          canGoForward = guestState.canGoForward ?? canGoForward;
          isLoading = guestState.isLoading ?? isLoading;
          if (didAttach) {
            ya();
          }
          if (emitLoadErrors && activePlaceholder) {
            if (guestState.lastLoadError) {
              emitLoadErrors = `fail:${guestState.lastLoadError.errorCode}:${guestState.lastLoadError.validatedURL}`;
              if (lastLoadErrorKey !== emitLoadErrors) {
                lastLoadErrorKey = emitLoadErrors;
                dispatchWebviewEvent(webview, "did-fail-load", {
                  errorCode: guestState.lastLoadError.errorCode,
                  errorDescription: guestState.lastLoadError.errorDescription,
                  validatedURL: guestState.lastLoadError.validatedURL,
                  isMainFrame: true,
                });
              }
            } else {
              if ((guestState.lastHttpResponseCode ?? 0) >= 400) {
                emitLoadErrors = `http:${guestState.lastHttpResponseCode}:${url}`;
                if (lastLoadErrorKey !== emitLoadErrors) {
                  lastLoadErrorKey = emitLoadErrors;
                  dispatchWebviewEvent(webview, "did-navigate", {
                    url: url,
                    httpResponseCode: guestState.lastHttpResponseCode,
                    isMainFrame: true,
                  });
                }
              } else {
                lastLoadErrorKey = "";
              }
            }
          }
        } else {
          if (didAttach) {
            ya();
          }
        }
      }
    };
  Object.defineProperty(webview, "src", {
    configurable: true,
    enumerable: true,
    get: () => src,
    set: (nextUrl) => {
      navigationEpoch++;
      navigationCommandEpoch++;
      src = url = nextUrl;
      lastLoadErrorKey = "";
      invokeHost("navigate", tabKey, nextUrl);
    },
  });
  webview.loadURL = async (nextUrl) => {
    navigationEpoch++;
    navigationCommandEpoch++;
    src = url = nextUrl;
    lastLoadErrorKey = "";
    await invokeHost("navigate", tabKey, nextUrl);
  };
  var createControlCommand =
      (command, isNavigation = false) =>
      () => {
        if (isNavigation) {
          navigationEpoch++;
          navigationCommandEpoch++;
          lastLoadErrorKey = "";
        }
        invokeHost("control", tabKey, command);
      },
    setAgentControlling = (controlling) => {
      if ((isAgentStepActive = !!controlling)) {
        resetHoverState?.();
        if (activePlaceholder) activePlaceholder.style.cursor = "";
      }
      var prevWebContentsId = currentWebContentsId,
        requestSeq = (staleZOrderSeq = ++zOrderSeq),
        controlPromise = Promise.resolve(
          invokeHost("setAgentControlling", tabKey, controlling)
        ).then((result) => {
          applyZOrderIfLatest(requestSeq)(result);
          return result;
        });
      if (controlling) {
        trackLifecycleOp((finishOp) =>
          controlPromise.then((webContentsId) => {
            webContentsId = webContentsId?.webContentsId ?? 0;
            finishOp();
            if (webContentsId > 0) {
              applyGuestState(
                {
                  webContentsId: webContentsId,
                },
                false,
                false,
                false
              );
            }
            webContentsId =
              webContentsId > 0 ||
              (currentWebContentsId !== prevWebContentsId && currentWebContentsId > 0);
            if (!disposed && !webContentsId)
              return acquireGuest(url || src || options.initialUrl, (acquiredState) =>
                applyGuestState(acquiredState, false, false, false)
              );
          })
        );
      } else {
        controlPromise.catch(() => {});
      }
    };
  Object.assign(webview, {
    canGoBack: () => canGoBack,
    canGoForward: () => canGoForward,
    goBack: createControlCommand("back", true),
    goForward: createControlCommand("forward", true),
    reload: createControlCommand("reload", true),
    stop: createControlCommand("stop"),
    getURL: () => url,
    getTitle: () => title,
    isLoading: () => isLoading,
    setAudioMuted: (muted) => void invokeHost("control", tabKey, muted ? "mute" : "unmute"),
    cut: createControlCommand("cut"),
    copy: createControlCommand("copy"),
    paste: createControlCommand("paste"),
    selectAll: createControlCommand("selectAll"),
    getWebContentsId: () => currentWebContentsId,
    isWebContentsReady: isWebContentsReady,
    setAgentControlling: setAgentControlling,
  });
  Reflect.set(webview, "setAgentControlling", setAgentControlling);
  var runInIsolatedWorld = async (worldId, code) => {
    if (!isWebContentsReady()) {
      await (webview.whenWebContentsReady ?? whenWebContentsReady)();
    }
    let executeJavaScriptInIsolatedWorld = (doc.defaultView ?? globalThis).electronNative
      ?.executeJavaScriptInIsolatedWorld;
    return typeof executeJavaScriptInIsolatedWorld === "function" && currentWebContentsId > 0
      ? await executeJavaScriptInIsolatedWorld(
          currentWebContentsId,
          Math.max(1e3, Math.min(1e5, worldId || 9002)),
          code
        )
      : undefined;
  };
  webview.executeJavaScript = (code) => runInIsolatedWorld(9002, code);
  webview.executeJavaScriptInIsolatedWorld = (worldId, sources) =>
    runInIsolatedWorld(worldId, sources.map((item) => item.code).join(";\n"));
  webview.sendInputEvent = (inputEvent) =>
    forwardWebviewInputEvent(overlayHost, tabKey, inputEvent);
  webview.insertText = async (text) => {
    await invokeHost("insertText", tabKey, text);
  };
  webview.setViewportSize = async (nextViewportSize) => {
    await whenWebContentsReady();
    if (
      (await invokeHost(
        "setViewportSize",
        tabKey,
        nextViewportSize
          ? {
              width: nextViewportSize.width,
              height: nextViewportSize.height,
            }
          : null
      )) === false
    ) {
      viewportSize = null;
      return false;
    }
    viewportSize = nextViewportSize
      ? {
          width: nextViewportSize.width,
          height: nextViewportSize.height,
        }
      : null;
    return true;
  };
  webview.capturePage = async () => {
    let base64Png = await invokeHost("capturePage", tabKey),
      webviewViewportSize = resolveWebviewViewportSize(webview, viewportSize),
      windowZoomLevel = getWindowZoomLevel(doc.defaultView ?? globalThis.window);
    return createCapturedImageFromBase64(
      base64Png,
      webviewViewportSize.width ||
        (lastGuestWidth > 0 ? Math.max(1, Math.round(lastGuestWidth * windowZoomLevel)) : 1024),
      webviewViewportSize.height ||
        (lastGuestHeight > 0 ? Math.max(1, Math.round(lastGuestHeight * windowZoomLevel)) : 768)
    );
  };
  var nextFindRequestId = 0;
  if (
    typeof Reflect.get(overlayHost, "find") === "function" &&
    typeof Reflect.get(overlayHost, "stopFind") === "function" &&
    typeof Reflect.get(overlayHost, "focusHub") === "function"
  ) {
    webview.findInPage = (searchText, findOptions) => {
      if (searchText.length === 0) throw Error("text cannot be empty");
      var requestId = ++nextFindRequestId;
      invokeHost(
        "find",
        tabKey,
        searchText,
        {
          forward: findOptions?.forward ?? true,
          findNext: findOptions?.findNext ?? false,
          matchCase: findOptions?.matchCase ?? false,
        },
        requestId
      );
      return requestId;
    };
    webview.stopFindInPage = (action) => {
      invokeHost("stopFind", tabKey, action);
    };
    webview.focusHost = () => {
      cancelFocusSuppressionTokens(doc);
      cancelFocusSuppression = null;
      invokeHost("focusHub", tabKey);
    };
  }
  var unsubscribeGuestEvent = invokeHost("onGuestEvent", (guestEvent) => {
      if (
        !disposed &&
        guestEvent.tabKey === tabKey &&
        WEBVIEW_GUEST_EVENTS.has(guestEvent.type) &&
        (guestEvent.type !== "new-window" || /^https?:\/\//i.test(guestEvent.url ?? ""))
      )
        if (guestEvent.type === "found-in-page") {
          if (guestEvent.result)
            dispatchWebviewEvent(webview, "found-in-page", {
              result: guestEvent.result,
            });
        } else {
          var url2 =
            guestEvent.type === "did-navigate" || guestEvent.type === "did-navigate-in-page";
          if (url2 || guestEvent.type === "did-start-loading") {
            navigationEpoch++;
          }
          applyGuestState(guestEvent, false, url2);
          url2 = url2
            ? guestEvent.url &&
              guestEvent.url !== "about:blank" &&
              !guestEvent.url.startsWith("chrome-error://")
              ? guestEvent.url
              : url
            : (guestEvent.url ?? url);
          if (guestEvent.type === "dom-ready") {
            domReady = true;
          } else {
            if (guestEvent.type === "did-start-loading") {
              isLoading = true;
            } else {
              if (guestEvent.type === "did-stop-loading") {
                isLoading = false;
              } else {
                if (guestEvent.type === "did-fail-load") {
                  isLoading = false;
                  lastLoadErrorKey = activePlaceholder
                    ? `fail:${guestEvent.errorCode ?? 0}:${guestEvent.validatedURL ?? url}`
                    : "";
                } else {
                  if (guestEvent.type === "did-navigate" && guestEvent.url) {
                    title = "";
                    lastLoadErrorKey =
                      activePlaceholder && (guestEvent.httpResponseCode ?? 0) >= 400
                        ? `http:${guestEvent.httpResponseCode}:${url2}`
                        : "";
                  }
                }
              }
            }
          }
          dispatchWebviewEvent(webview, guestEvent.type, {
            url: url2,
            title: title,
            favicons: Array.isArray(guestEvent.favicons) ? guestEvent.favicons : [],
            params: guestEvent.params ?? {},
            message: typeof guestEvent.message === "string" ? guestEvent.message : "",
            level: guestEvent.level,
            consoleLevel: guestEvent.consoleLevel,
            line: guestEvent.line,
            lineNumber: guestEvent.lineNumber,
            sourceId: guestEvent.sourceId,
            reason: guestEvent.reason ?? "crashed",
            errorCode: guestEvent.errorCode,
            errorDescription: guestEvent.errorDescription,
            validatedURL: guestEvent.validatedURL,
            httpResponseCode: guestEvent.httpResponseCode,
            httpStatusText: guestEvent.httpStatusText,
            isRedirect: guestEvent.isRedirect,
            isInPlace: guestEvent.isInPlace,
            isSameDocument: guestEvent.isSameDocument,
            isMainFrame: true,
          });
        }
    }),
    dispatchWithInertBypass = (target, domEvent) => {
      var addedInertAttr =
        target !== doc.body &&
        doc.querySelector("[data-base-ui-inert]") !== null &&
        target.closest("[data-base-ui-inert]") === null;
      if (addedInertAttr) {
        target.setAttribute("data-base-ui-inert", "");
      }
      try {
        target.dispatchEvent(domEvent);
      } finally {
        if (addedInertAttr) {
          target.removeAttribute("data-base-ui-inert");
        }
      }
    },
    createPointerDownEvent = () =>
      new PointerEvent("pointerdown", {
        bubbles: false,
        cancelable: true,
        button: 0,
        pointerType: "mouse",
      }),
    dispatchUserGestureClick = () => {
      cancelFocusSuppression?.();
      var suppressed = false,
        focusSuppressionGuard = createFocusSuppressionGuard(doc, () => {
          suppressed = true;
        });
      cancelFocusSuppression = focusSuppressionGuard.cancel;
      if (webview.isConnected) {
        runWithSyncDispatch(doc, () => {
          dispatchWithInertBypass(webview, createPointerDownEvent());
        });
      } else {
        webview.dispatchEvent(createPointerDownEvent());
        if (doc.body) {
          runWithSyncDispatch(doc, () => {
            doc.body.dispatchEvent(createPointerDownEvent());
          });
        }
      }
      var dispatchClickSequence = () => {
        if (!disposed && !suppressed) {
          var clickTarget = webview.isConnected ? webview : doc.body;
          if (clickTarget) {
            runWithSyncDispatch(doc, () => {
              dispatchWithInertBypass(
                clickTarget,
                new MouseEvent("mousedown", {
                  bubbles: true,
                  cancelable: true,
                  button: 0,
                })
              );
              dispatchWithInertBypass(
                clickTarget,
                new MouseEvent("click", {
                  bubbles: false,
                  cancelable: true,
                  button: 0,
                  detail: 1,
                })
              );
            });
            focusSuppressionGuard.settleAfterClick();
          }
        }
      };
      queueMicrotask(() => {
        if (!disposed && !suppressed) {
          var messageChannel = new MessageChannel();
          messageChannel.port1.onmessage = () => {
            messageChannel.port1.onmessage = null;
            messageChannel.port1.close();
            messageChannel.port2.close();
            dispatchClickSequence();
          };
          messageChannel.port2.postMessage(null);
        }
      });
    },
    unsubscribeZOrderChanged = invokeHost("onZOrderChanged", (zOrderEvent) => {
      if (zOrderEvent.tabKey === tabKey) {
        zOrderSeq++;
        if (zOrderEvent.zOrder === 0) {
          staleZOrderSeq = zOrderSeq;
        }
        applyHostViewState(zOrderEvent);
        if (zOrderEvent.zOrder === 1 && zOrderEvent.reason === "user-gesture") {
          dispatchUserGestureClick();
        }
      }
    }),
    unsubscribeCursorChanged = invokeHost("onCursorChanged", (cursorEvent) => {
      if (
        cursorEvent.tabKey === tabKey &&
        activePlaceholder &&
        activePlaceholder.hasAttribute("data-browser-hole") &&
        zOrder === 0 &&
        !isAgentStepActive &&
        overlayActive === false
      ) {
        activePlaceholder.style.cursor = mapElectronCursorToCss(cursorEvent.cursor);
      }
    }),
    unsubscribeShortcutForwarded = invokeHost("onShortcutForwarded", (shortcutEvent) => {
      if (shortcutEvent.tabKey === tabKey) {
        (doc.activeElement ?? doc.body ?? doc).dispatchEvent(
          new KeyboardEvent("keydown", {
            key: shortcutEvent.key,
            code: shortcutEvent.code,
            metaKey: shortcutEvent.meta,
            ctrlKey: shortcutEvent.control,
            shiftKey: shortcutEvent.shift,
            altKey: shortcutEvent.alt,
            bubbles: true,
            cancelable: true,
          })
        );
      }
    }),
    initialNavEpoch = navigationEpoch;
  acquireGuest(
    options.initialUrl,
    (initialState) => {
      var isInitialLoad = initialNavEpoch === navigationEpoch;
      applyGuestState(initialState, isInitialLoad, isInitialLoad, isInitialLoad);
      if (!domReady && currentWebContentsId > 0) {
        domReady = true;
        dispatchWebviewEvent(webview, "dom-ready");
      }
    },
    options.webmcpEnabled
  );
  webview.whenWebContentsReady = whenWebContentsReady;
  Promise.resolve(invokeHost("setAgentControlling", tabKey, false)).catch(() => {});
  var teardownShow = null,
    resetActiveShow = () => {
      visibilityEpoch++;
      staleZOrderSeq = ++zOrderSeq;
      zOrder = 0;
      resetHoverState?.();
      resetHoverState = null;
      cancelFocusSuppression?.();
      cancelFocusSuppression = null;
      if (activePlaceholder) {
        setBrowserHole(activePlaceholder, false);
        activePlaceholder.style.cursor = "";
        activePlaceholder = null;
      }
      teardownShow?.();
      teardownShow = null;
      overlaySyncSeq++;
      overlayActive = null;
      needsOverlayResync = false;
      resyncOverlayState = null;
    };
  return {
    webview: webview,
    controller: {
      show(placeholder, overlayContainer, showOptions) {
        resetActiveShow();
        activePlaceholder = placeholder;
        var holeEnabled = showOptions?.deferHoleUntilShown !== true;
        setBrowserHole(placeholder, holeEnabled);
        var defaultView = doc.defaultView ?? globalThis.window,
          lastBoundsKey = "",
          lastVisible = null;
        overlayActive = null;
        var hadNonPillOverlay = false,
          lastOverlayResyncEpoch = 0,
          layoutSyncRafId = null,
          needsBoundsSync = false,
          mouseMoveRafId = null,
          pendingMousePos = null,
          pendingMouseModifiers = 0,
          lastMouseX = -1,
          db = -1,
          hasMouseMoved = false,
          cancelActiveDrag = null,
          pendingMousePromise = null,
          pendingElevateCount = 0,
          dismissingPillOverlay = false,
          pillDismissTimerId = null,
          clearPillDismissTimer = () => {
            dismissingPillOverlay = false;
            if (pillDismissTimerId !== null) {
              clearTimeout(pillDismissTimerId);
              pillDismissTimerId = null;
            }
          },
          hasBlockingTabOverlay = () =>
            overlayContainer.querySelector("[data-wcv-tab-overlay]") === null
              ? (dismissingPillOverlay && clearPillDismissTimer(), false)
              : dismissingPillOverlay
                ? hasNonPillWcvTabOverlay(overlayContainer)
                : true,
          isWebviewCssHidden = () =>
            webview.style.visibility === "hidden" ||
            webview.parentElement?.style.visibility === "hidden",
          trackMousePromise = (mousePromise) => {
            var trackedPromise = mousePromise.finally(() => {
              if (pendingMousePromise === trackedPromise) {
                pendingMousePromise = null;
              }
            });
            pendingMousePromise = trackedPromise;
            return mousePromise;
          },
          beginElevateOp = () => {
            var startVisibilityEpoch = visibilityEpoch;
            pendingElevateCount++;
            var released = false;
            return () => {
              if (!released) {
                released = true;
                if (startVisibilityEpoch === visibilityEpoch && pendingElevateCount > 0) {
                  pendingElevateCount--;
                }
              }
            };
          },
          clearPendingMouseMove = () => {
            if (mouseMoveRafId !== null) {
              defaultView?.cancelAnimationFrame?.(mouseMoveRafId);
              mouseMoveRafId = null;
            }
            pendingMousePos = null;
            db = lastMouseX = -1;
            hasMouseMoved = false;
          };
        resetHoverState = clearPendingMouseMove;
        var syncBounds = (elementVisibleBounds, skipZOrderReset = false) => {
            elementVisibleBounds =
              elementVisibleBounds ?? getElementVisibleBounds(placeholder, defaultView);
            var cssHidden = isWebviewCssHidden(),
              visible = elementVisibleBounds.visible && !cssHidden;
            setBrowserHole(placeholder, visible && holeEnabled);
            var boundsCss = elementVisibleBounds.boundsCss,
              Wa =
                visible && isThreeLayerOverlayHost(overlayHost)
                  ? measureSplitPaneContentSize(placeholder)
                  : undefined,
              extraShowArgs = Wa !== undefined ? [Wa] : [];
            if (visible && boundsCss.width > 0 && boundsCss.height > 0) {
              var Na = Wa?.isTransitioning ? Wa : undefined,
                Db = Na?.contentWidth ?? boundsCss.width;
              Na = Na?.contentHeight ?? boundsCss.height;
              lastGuestWidth = Db;
              lastGuestHeight = Na;
              let windowZoomLevel = getWindowZoomLevel(defaultView);
              webview.dataset.wcvLastGuestWidth = String(
                Math.max(1, Math.round(Db * windowZoomLevel))
              );
              webview.dataset.wcvLastGuestHeight = String(
                Math.max(1, Math.round(Na * windowZoomLevel))
              );
            }
            Db = normalizeDevicePixelRatio(defaultView?.devicePixelRatio);
            Wa = visible
              ? `${JSON.stringify(boundsCss)}@${Db}${Wa ? JSON.stringify(Wa) : ""}`
              : JSON.stringify(boundsCss);
            if (visible !== lastVisible || Wa !== lastBoundsKey) {
              if (visible !== lastVisible) {
                visibilityEpoch++;
                if (!skipZOrderReset) staleZOrderSeq = ++zOrderSeq;
              }
              skipZOrderReset = lastVisible === null;
              Db = visible && lastVisible !== true;
              lastVisible = visible;
              lastBoundsKey = Wa;
              if (visible) {
                if (Db) {
                  zOrder = 0;
                  let prevWebContentsId = currentWebContentsId,
                    [startNavEpoch, startNavCmdEpoch, startVisibilityEpoch] = [
                      navigationEpoch,
                      navigationCommandEpoch,
                      visibilityEpoch,
                    ];
                  trackLifecycleOp((finishShowOp) => {
                    var wasHoleEnabled = holeEnabled,
                      holeActivated = false,
                      enableHoleIfCurrent = () => {
                        if (
                          disposed ||
                          startVisibilityEpoch !== visibilityEpoch ||
                          activePlaceholder !== placeholder ||
                          lastVisible !== true
                        )
                          return false;
                        if (!holeActivated) {
                          holeEnabled = holeActivated = true;
                          setBrowserHole(placeholder, true);
                        }
                        return true;
                      },
                      completeShowOp = () => {
                        finishShowOp();
                        if (enableHoleIfCurrent() && !wasHoleEnabled) {
                          syncOverlayState();
                        }
                      };
                    return Promise.resolve(
                      invokeHost("show", tabKey, boundsCss, ...extraShowArgs)
                    ).then((result) => {
                      if (!disposed && result) {
                        let sameNavEpoch = startNavEpoch === navigationEpoch;
                        var Wd =
                          (result.webContentsId ?? 0) > 0 &&
                          result.webContentsId !== prevWebContentsId;
                        let canSyncMetadata = Wd
                            ? startNavCmdEpoch === navigationCommandEpoch
                            : sameNavEpoch,
                          canUpdateUrl = canSyncMetadata && (sameNavEpoch || Wd);
                        Wd = () =>
                          `${currentWebContentsId}|${canGoBack}|${canGoForward}|${canUpdateUrl ? `${url}\0${title}` : ""}`;
                        let [wasLoading, prevStateKey] = [isLoading, Wd()];
                        finishShowOp();
                        enableHoleIfCurrent();
                        applyGuestState(
                          result,
                          canSyncMetadata && sameNavEpoch,
                          canUpdateUrl,
                          canSyncMetadata
                        );
                        if (!(
                          !canSyncMetadata ||
                          isLoading ||
                          (!wasLoading && Wd() === prevStateKey)
                        )) {
                          dispatchWebviewEvent(webview, "did-stop-loading");
                        }
                      }
                      completeShowOp();
                    }, completeShowOp);
                  });
                } else invokeHost("setBounds", tabKey, boundsCss, ...extraShowArgs);
              } else {
                clearPendingMouseMove();
                placeholder.style.cursor = "";
                pendingElevateCount = zOrder = 0;
                cancelActiveDrag?.();
                pendingMousePromise = null;
                invokeHost("hide", tabKey);
                if (
                  skipZOrderReset &&
                  elementVisibleBounds.visible &&
                  cssHidden &&
                  pendingLifecycleOps === 0
                ) {
                  let [reacquirePrevWebContentsId, reacquireNavCmdEpoch] = [
                    currentWebContentsId,
                    navigationCommandEpoch,
                  ];
                  acquireGuest(url || src || options.initialUrl, (acquiredState) => {
                    applyGuestState(
                      acquiredState,
                      false,
                      false,
                      (acquiredState?.webContentsId ?? 0) > 0 &&
                        acquiredState?.webContentsId !== reacquirePrevWebContentsId &&
                        reacquireNavCmdEpoch === navigationCommandEpoch
                    );
                  });
                }
              }
            }
            return elementVisibleBounds;
          },
          syncOverlayState = (
            elementVisibleBounds,
            forceOverlayActive,
            expectedVisibilityEpoch = 0
          ) => {
            var nextOverlayActive =
              forceOverlayActive ??
              (isViewOccludedByOverlay(doc, overlayContainer, placeholder, elementVisibleBounds) ||
                hasAgentCursorStopControl(overlayContainer) ||
                hasBlockingTabOverlay());
            if (
              (elementVisibleBounds =
                nextOverlayActive && hasNonPillWcvTabOverlay(overlayContainer)) &&
              !hadNonPillOverlay
            ) {
              cancelFocusSuppressionTokens(doc);
              cancelFocusSuppression = null;
            }
            hadNonPillOverlay = elementVisibleBounds;
            if (nextOverlayActive !== overlayActive) {
              let attachedWebContentsId = (overlayActive = nextOverlayActive)
                ? currentWebContentsId
                : 0;
              needsOverlayResync = false;
              if (nextOverlayActive) {
                elementVisibleBounds =
                  hasMouseMoved &&
                  !disposed &&
                  holeEnabled &&
                  activePlaceholder === placeholder &&
                  lastVisible === true &&
                  zOrder === 0 &&
                  !isAgentStepActive &&
                  cancelActiveDrag === null &&
                  pendingElevateCount === 0;
                clearPendingMouseMove();
                placeholder.style.cursor = "";
                if (elementVisibleBounds) {
                  invokeHost("sendMouse", tabKey, {
                    type: "mouseMoved",
                    x: -1,
                    y: -1,
                    button: "none",
                  });
                }
              }
              let syncSeq = ++overlaySyncSeq,
                zOrderReqSeq = ++zOrderSeq;
              if (nextOverlayActive || pendingElevateCount === 0) staleZOrderSeq = zOrderReqSeq;
              Promise.resolve(invokeHost("setOverlayActive", tabKey, nextOverlayActive)).then(
                (result) => {
                  if (!(disposed || syncSeq !== overlaySyncSeq)) {
                    if (result != null) {
                      applyZOrderIfLatest(zOrderReqSeq)(result);
                    } else {
                      if (nextOverlayActive && overlayActive === true) {
                        if (
                          expectedVisibilityEpoch > 0 &&
                          attachedWebContentsId > 0 &&
                          expectedVisibilityEpoch === visibilityEpoch &&
                          lastOverlayResyncEpoch !== expectedVisibilityEpoch
                        ) {
                          lastOverlayResyncEpoch = expectedVisibilityEpoch;
                          resyncOverlayState?.();
                        } else {
                          if (
                            currentWebContentsId > 0 &&
                            currentWebContentsId !== attachedWebContentsId
                          ) {
                            resyncOverlayState?.();
                          } else {
                            needsOverlayResync = true;
                          }
                        }
                      }
                    }
                  }
                }
              );
            }
            return nextOverlayActive;
          };
        resyncOverlayState = () => {
          if (!(disposed || activePlaceholder !== placeholder)) {
            if (overlayActive === true) {
              overlayActive = null;
            }
            syncOverlayState();
          }
        };
        var syncLayoutAndOverlay = (elementVisibleBounds) => {
            elementVisibleBounds =
              elementVisibleBounds ?? getElementVisibleBounds(placeholder, defaultView);
            var isVisible = elementVisibleBounds.visible && !isWebviewCssHidden();
            setBrowserHole(placeholder, isVisible && holeEnabled);
            if (isVisible) {
              if (
                isViewOccludedByOverlay(doc, overlayContainer, placeholder, elementVisibleBounds) ||
                hasAgentCursorStopControl(overlayContainer) ||
                hasBlockingTabOverlay()
              ) {
                isVisible = lastVisible !== true;
                if (lastVisible === false) {
                  overlayActive = null;
                }
                let prevZOrderSeq = zOrderSeq;
                syncOverlayState(elementVisibleBounds, true, isVisible ? visibilityEpoch + 1 : 0);
                syncBounds(elementVisibleBounds, zOrderSeq !== prevZOrderSeq);
              } else {
                syncBounds(elementVisibleBounds);
                syncOverlayState(elementVisibleBounds, false);
              }
            } else {
              syncBounds(elementVisibleBounds);
              syncOverlayState(elementVisibleBounds);
            }
          },
          scheduleLayoutSync = (includeBounds) => {
            if (includeBounds) {
              needsBoundsSync = true;
            }
            if (layoutSyncRafId === null) {
              includeBounds = () => {
                layoutSyncRafId = null;
                if (needsBoundsSync) {
                  needsBoundsSync = false;
                  syncLayoutAndOverlay();
                } else {
                  syncOverlayState();
                }
              };
              if (typeof defaultView?.requestAnimationFrame === "function") {
                layoutSyncRafId = defaultView.requestAnimationFrame(includeBounds);
              } else {
                includeBounds();
              }
            }
          },
          handleDomLayoutEvent = () => scheduleLayoutSync(true),
          handleResize = () => {
            var elementVisibleBounds = getElementVisibleBounds(placeholder, defaultView);
            if (elementVisibleBounds.visible && !isWebviewCssHidden() && lastVisible !== true) {
              syncLayoutAndOverlay(elementVisibleBounds);
            } else {
              syncBounds(elementVisibleBounds);
              scheduleLayoutSync(false);
            }
          },
          mapMouseButton = (button) =>
            button === 0 ? "left" : button === 1 ? "middle" : button === 2 ? "right" : null,
          getEventModifiers = (event) =>
            (event.altKey ? 1 : 0) |
            (event.ctrlKey ? 2 : 0) |
            (event.metaKey ? 4 : 0) |
            (event.shiftKey ? 8 : 0),
          getLocalPointerCoords = (event) => {
            var boundingClientRect = placeholder.getBoundingClientRect(),
              clientX = Number.isFinite(event.clientX) ? event.clientX : boundingClientRect.left;
            event = Number.isFinite(event.clientY) ? event.clientY : boundingClientRect.top;
            return {
              x: Math.max(0, clientX - boundingClientRect.left),
              y: Math.max(0, event - boundingClientRect.top),
            };
          },
          activateWebviewFocus = () => {
            if (syncOverlayState()) {
              clearPendingMouseMove();
              placeholder.style.cursor = "";
              return false;
            }
            var activeElement = doc.activeElement;
            if (
              activeElement instanceof HTMLElement &&
              activeElement !== doc.body &&
              !placeholder.contains(activeElement)
            ) {
              activeElement.blur();
            }
            overlaySyncSeq++;
            needsOverlayResync = hadNonPillOverlay = overlayActive = false;
            invokeHost("setOverlayActive", tabKey, false);
            return true;
          },
          canForwardHoverMouse = () =>
            !disposed &&
            holeEnabled &&
            activePlaceholder === placeholder &&
            lastVisible === true &&
            zOrder === 0 &&
            !isAgentStepActive &&
            overlayActive !== true &&
            cancelActiveDrag === null &&
            pendingElevateCount === 0,
          flushPendingMouseMove = () => {
            mouseMoveRafId = null;
            var nextPos = pendingMousePos;
            pendingMousePos = null;
            if (
              nextPos &&
              canForwardHoverMouse() &&
              (nextPos.x !== lastMouseX || nextPos.y !== db)
            ) {
              lastMouseX = nextPos.x;
              db = nextPos.y;
              hasMouseMoved = true;
              var modifiers = pendingMouseModifiers;
              invokeHost(
                "sendMouse",
                tabKey,
                modifiers
                  ? {
                      type: "mouseMoved",
                      x: nextPos.x,
                      y: nextPos.y,
                      button: "none",
                      modifiers: modifiers,
                    }
                  : {
                      type: "mouseMoved",
                      x: nextPos.x,
                      y: nextPos.y,
                      button: "none",
                    },
                "hub-css"
              );
            }
          },
          handlePointerMove = (event) => {
            if (canForwardHoverMouse()) {
              pendingMousePos = getLocalPointerCoords(event);
              pendingMouseModifiers = getEventModifiers(event);
              if (mouseMoveRafId === null) {
                if (typeof defaultView?.requestAnimationFrame === "function") {
                  mouseMoveRafId = defaultView.requestAnimationFrame(flushPendingMouseMove);
                } else {
                  flushPendingMouseMove();
                }
              }
            } else {
              clearPendingMouseMove();
            }
          },
          handlePointerLeave = () => {
            clearPendingMouseMove();
            db = lastMouseX = -1;
            placeholder.style.cursor = "";
            if (canForwardHoverMouse()) {
              invokeHost("sendMouse", tabKey, {
                type: "mouseMoved",
                x: -1,
                y: -1,
                button: "none",
              });
            }
          },
          handlePointerDown = (event) => {
            event.preventDefault?.();
            clearPendingMouseMove();
            cancelActiveDrag?.();
            cancelActiveDrag = null;
            if (hasAgentCursorStopControl(overlayContainer)) syncOverlayState();
            else {
              var sc = typeof event.button === "number",
                button = sc ? mapMouseButton(event.button) : null;
              if (!sc || button) {
                var isLeftOrTouchClick = !sc || button === "left",
                  dispatchedOverlayMouseDown = false;
                if (hasBlockingTabOverlay()) {
                  sc = hasNonPillWcvTabOverlay(overlayContainer);
                  if (isLeftOrTouchClick) {
                    let activeElement = doc.activeElement;
                    if (
                      activeElement instanceof HTMLElement &&
                      overlayContainer.contains(activeElement)
                    ) {
                      activeElement.blur();
                    }
                    overlayContainer.dispatchEvent(new CustomEvent("wcv-tab-overlay-dismiss"));
                    runWithSyncDispatch(doc, () => {
                      overlayContainer.dispatchEvent(
                        new MouseEvent("mousedown", {
                          bubbles: true,
                          cancelable: true,
                          button: 0,
                        })
                      );
                    });
                    dispatchedOverlayMouseDown = true;
                  }
                  if (!sc) {
                    dismissingPillOverlay = true;
                    if (pillDismissTimerId !== null) {
                      clearTimeout(pillDismissTimerId);
                    }
                    pillDismissTimerId = setTimeout(clearPillDismissTimer, 0);
                  }
                  syncOverlayState();
                  if (sc) return;
                }
                var prevMousePromise = pendingMousePromise;
                sc = activateWebviewFocus();
                var finishElevateOp = beginElevateOp(),
                  elevateSeq = ++zOrderSeq;
                if (!sc) {
                  staleZOrderSeq = elevateSeq;
                }
                sc = Promise.resolve(invokeHost("elevate", tabKey, "pointerdown", true));
                runWithSyncDispatch(doc, () => {
                  dispatchWebviewEvent(webview, "pointerdown");
                  if (isLeftOrTouchClick && !dispatchedOverlayMouseDown) {
                    overlayContainer.dispatchEvent(
                      new MouseEvent("mousedown", {
                        bubbles: true,
                        cancelable: true,
                        button: 0,
                      })
                    );
                  }
                });
                if (button) {
                  var downPos = getLocalPointerCoords(event),
                    downModifiers = getEventModifiers(event),
                    pointerClickCount =
                      typeof event.detail === "number" && event.detail > 0 ? event.detail : 1,
                    activePointerId = typeof event.pointerId === "number" ? event.pointerId : null,
                    lastDragX = downPos.x,
                    lastDragY = downPos.y,
                    dragCancelled = false,
                    pointerReleased = false,
                    sendMouseEvent = (type, coords, clickCount, modifiers) =>
                      invokeHost(
                        "sendMouse",
                        tabKey,
                        modifiers
                          ? {
                              type: type,
                              x: coords.x,
                              y: coords.y,
                              button: button,
                              clickCount: clickCount,
                              modifiers: modifiers,
                            }
                          : {
                              type: type,
                              x: coords.x,
                              y: coords.y,
                              button: button,
                              clickCount: clickCount,
                            },
                        "hub-css"
                      ),
                    mouseChainPromise = trackMousePromise(
                      sc
                        .then(async (result) => {
                          let elevated = applyElevationResult(elevateSeq)(result);
                          finishElevateOp();
                          if (prevMousePromise) {
                            await prevMousePromise;
                          }
                          if (
                            !elevated ||
                            disposed ||
                            dragCancelled ||
                            elevateSeq <= staleZOrderSeq ||
                            activePlaceholder !== placeholder ||
                            lastVisible !== true ||
                            zOrder !== 1 ||
                            result?.zOrder !== 1
                          )
                            return false;
                          await sendMouseEvent(
                            "mousePressed",
                            downPos,
                            pointerClickCount,
                            downModifiers
                          );
                          return true;
                        })
                        .catch(() => {
                          finishElevateOp();
                          return false;
                        })
                    ),
                    matchesPointerId = (targetEvent) =>
                      typeof targetEvent.clientX === "number" &&
                      (activePointerId === null ||
                        typeof targetEvent.pointerId !== "number" ||
                        targetEvent.pointerId === activePointerId),
                    removeDragListeners = () => {
                      defaultView?.removeEventListener?.("pointermove", onDragPointerMove, true);
                      defaultView?.removeEventListener?.("pointerup", onDragPointerUp, true);
                      defaultView?.removeEventListener?.("pointercancel", onDragPointerUp, true);
                      defaultView?.removeEventListener?.("contextmenu", onDragContextMenu, true);
                    },
                    finishPointerDrag = (releaseEvent) => {
                      if (!pointerReleased) {
                        pointerReleased = true;
                        removeDragListeners();
                        cancelActiveDrag = null;
                        var releaseCoords = releaseEvent
                            ? getLocalPointerCoords(releaseEvent)
                            : {
                                x: lastDragX,
                                y: lastDragY,
                              },
                          releaseModifiers = releaseEvent
                            ? getEventModifiers(releaseEvent)
                            : downModifiers;
                        mouseChainPromise = trackMousePromise(
                          mouseChainPromise
                            .then(async (result) => {
                              if (!result || disposed) return false;
                              await sendMouseEvent(
                                "mouseReleased",
                                releaseCoords,
                                pointerClickCount,
                                releaseModifiers
                              );
                              return false;
                            })
                            .catch(() => false)
                        );
                      }
                    },
                    onDragPointerMove = (moveEvent) => {
                      if (!pointerReleased && matchesPointerId(moveEvent)) {
                        var moveCoords = getLocalPointerCoords(moveEvent);
                        if (moveCoords.x !== lastDragX || moveCoords.y !== lastDragY) {
                          lastDragX = moveCoords.x;
                          lastDragY = moveCoords.y;
                          var moveModifiers = getEventModifiers(moveEvent);
                          mouseChainPromise = trackMousePromise(
                            mouseChainPromise
                              .then(async (result) => {
                                if (!result || disposed || pointerReleased) return result;
                                await sendMouseEvent("mouseMoved", moveCoords, 0, moveModifiers);
                                return true;
                              })
                              .catch(() => false)
                          );
                        }
                      }
                    },
                    onDragPointerUp = (upEvent) => {
                      if (matchesPointerId(upEvent)) {
                        finishPointerDrag(upEvent);
                      }
                    },
                    onDragContextMenu = (menuEvent) => {
                      if (button === "right" && matchesPointerId(menuEvent)) {
                        finishPointerDrag(menuEvent);
                      }
                    };
                  defaultView?.addEventListener?.("pointermove", onDragPointerMove, true);
                  defaultView?.addEventListener?.("pointerup", onDragPointerUp, true);
                  defaultView?.addEventListener?.("pointercancel", onDragPointerUp, true);
                  defaultView?.addEventListener?.("contextmenu", onDragContextMenu, true);
                  cancelActiveDrag = () => {
                    dragCancelled = true;
                    finishPointerDrag();
                  };
                } else sc.then(applyElevationResult(elevateSeq)).finally(finishElevateOp);
              }
            }
          },
          preventMouseDownDefault = (event) => {
            event.preventDefault?.();
          },
          preventContextMenuDefault = (event) => {
            event.preventDefault?.();
          },
          handleWheel = (event) => {
            clearPendingMouseMove();
            if (hasAgentCursorStopControl(overlayContainer)) syncOverlayState();
            else {
              var { x: wheelX, y: wheelY } = getLocalPointerCoords(event),
                deltaX = Number.isFinite(event.deltaX) ? event.deltaX || 0 : 0,
                deltaY = Number.isFinite(event.deltaY) ? event.deltaY || 0 : 0;
              if (hasBlockingTabOverlay()) {
                syncOverlayState();
                if (!(
                  disposed ||
                  !holeEnabled ||
                  activePlaceholder !== placeholder ||
                  lastVisible !== true ||
                  isAgentStepActive ||
                  (deltaX === 0 && deltaY === 0)
                ))
                  invokeHost(
                    "sendMouse",
                    tabKey,
                    {
                      type: "mouseWheel",
                      x: wheelX,
                      y: wheelY,
                      deltaX: deltaX,
                      deltaY: deltaY,
                    },
                    "hub-css"
                  );
              } else {
                var prevMousePromise = pendingMousePromise;
                event = activateWebviewFocus();
                var finishElevateOp = beginElevateOp(),
                  elevateSeq = ++zOrderSeq;
                if (!event) {
                  staleZOrderSeq = elevateSeq;
                }
                var startVisibilityEpoch = visibilityEpoch;
                Promise.resolve(invokeHost("elevate", tabKey, "wheel", true))
                  .then(async (result) => {
                    let elevated = applyElevationResult(elevateSeq)(result);
                    if (prevMousePromise) {
                      await prevMousePromise;
                    }
                    if (
                      elevated &&
                      !disposed &&
                      elevateSeq > staleZOrderSeq &&
                      startVisibilityEpoch === visibilityEpoch &&
                      activePlaceholder === placeholder &&
                      lastVisible === true &&
                      zOrder === 1 &&
                      result?.zOrder === 1 &&
                      (deltaX !== 0 || deltaY !== 0)
                    ) {
                      invokeHost(
                        "sendMouse",
                        tabKey,
                        {
                          type: "mouseWheel",
                          x: wheelX,
                          y: wheelY,
                          deltaX: deltaX,
                          deltaY: deltaY,
                        },
                        "hub-css"
                      );
                    }
                  })
                  .finally(finishElevateOp);
              }
            }
          },
          handleDocumentInteraction = (event) => {
            var dispatchState = documentDispatchStateMap.get(doc);
            if (!(
              (dispatchState !== undefined && dispatchState.syncDispatchDepth > 0) ||
              event.target === webview ||
              (event.target instanceof Node &&
                (placeholder.contains(event.target) ||
                  webview.contains(event.target) ||
                  (event.type === "focusin" && event.target.contains(placeholder))))
            )) {
              if (dispatchState !== undefined && dispatchState.focusSuppressTokens.size > 0) {
                if (event.type === "focusin") {
                  blurNonBrowserHoleElement(event.target instanceof Element ? event.target : null);
                  return;
                }
                if (!(
                  event.target instanceof Element &&
                  event.target.closest('[data-browser-hole]:not([data-browser-hole="false"])') !==
                    null
                )) {
                  cancelFocusSuppressionTokens(doc);
                }
              }
              if (event.type !== "keydown") {
                event = staleZOrderSeq = ++zOrderSeq;
                Promise.resolve(invokeHost("demote", tabKey, "hub-interaction")).then(
                  applyZOrderIfLatest(event)
                );
              }
            }
          },
          canForwardCopyShortcut = (event) => {
            if (
              disposed ||
              activePlaceholder !== placeholder ||
              lastVisible !== true ||
              isAgentStepActive ||
              dismissingPillOverlay ||
              overlayContainer.querySelector('[data-wcv-tab-overlay="pill"]') === null ||
              event.defaultPrevented ||
              isWithinEditableElement(event.target) ||
              isWithinEditableElement(doc.activeElement)
            )
              return false;
            event = doc.getSelection?.();
            return !event || (event.isCollapsed && !event.toString())
              ? !isViewOccludedByOverlay(doc, overlayContainer, placeholder)
              : false;
          },
          handleCopyKeydown = (event) => {
            if (!(
              (!event.metaKey && !event.ctrlKey) ||
              event.altKey ||
              event.shiftKey ||
              typeof event.key !== "string" ||
              event.key.toLowerCase() !== "c" ||
              !canForwardCopyShortcut(event)
            )) {
              event.preventDefault();
              invokeHost("control", tabKey, "copy");
            }
          },
          handleCopyEvent = (event) => {
            if (canForwardCopyShortcut(event)) {
              event.preventDefault();
              invokeHost("control", tabKey, "copy");
            }
          },
          handleDragEnterOrOver = () => {
            var requestSeq = ++zOrderSeq;
            Promise.resolve(invokeHost("setDragOver", tabKey, true)).then(
              applyZOrderIfLatest(requestSeq)
            );
          },
          handleDragLeaveOrDrop = () => {
            var requestSeq = (staleZOrderSeq = ++zOrderSeq);
            Promise.resolve(invokeHost("setDragOver", tabKey, false)).then(
              applyZOrderIfLatest(requestSeq)
            );
          },
          toggleListeners = (attach) => {
            var togglePlaceholderListener = attach
                ? placeholder.addEventListener.bind(placeholder)
                : placeholder.removeEventListener.bind(placeholder),
              toggleDocListener = attach
                ? doc.addEventListener.bind(doc)
                : doc.removeEventListener.bind(doc);
            togglePlaceholderListener("pointerdown", handlePointerDown);
            togglePlaceholderListener("pointermove", handlePointerMove);
            togglePlaceholderListener("pointerleave", handlePointerLeave);
            togglePlaceholderListener("mousedown", preventMouseDownDefault);
            togglePlaceholderListener("contextmenu", preventContextMenuDefault);
            togglePlaceholderListener("wheel", handleWheel);
            togglePlaceholderListener("dragenter", handleDragEnterOrOver);
            togglePlaceholderListener("dragover", handleDragEnterOrOver);
            togglePlaceholderListener("dragleave", handleDragLeaveOrDrop);
            togglePlaceholderListener("drop", handleDragLeaveOrDrop);
            toggleDocListener("pointerdown", handleDocumentInteraction, true);
            toggleDocListener("focusin", handleDocumentInteraction, true);
            toggleDocListener("keydown", handleDocumentInteraction, true);
            toggleDocListener("keydown", handleCopyKeydown);
            toggleDocListener("copy", handleCopyEvent);
            toggleDocListener("scroll", handleDomLayoutEvent, true);
            toggleDocListener("animationstart", handleDomLayoutEvent, true);
            toggleDocListener("animationend", handleDomLayoutEvent, true);
            toggleDocListener("animationcancel", handleDomLayoutEvent, true);
            toggleDocListener("transitionend", handleDomLayoutEvent, true);
            if (attach) {
              defaultView?.addEventListener?.("resize", handleResize);
            } else {
              defaultView?.removeEventListener?.("resize", handleResize);
            }
          };
        toggleListeners(true);
        var resizeObserver =
          typeof ResizeObserver !== "undefined" ? new ResizeObserver(handleResize) : null;
        for (
          showOptions = placeholder;
          showOptions && (resizeObserver?.observe(showOptions), showOptions !== doc.body);
          showOptions = showOptions.parentElement
        );
        var mutationObserver =
          typeof MutationObserver !== "undefined" && doc.body
            ? new MutationObserver((mutations) => {
                var parentElement = webview.parentElement;
                if (
                  mutations.some(
                    (item) =>
                      item.target === webview ||
                      (parentElement && item.target === parentElement) ||
                      item.target === overlayContainer ||
                      overlayContainer.contains(item.target)
                  )
                ) {
                  syncLayoutAndOverlay();
                } else {
                  scheduleLayoutSync(true);
                }
              })
            : null;
        mutationObserver?.observe(doc.body, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: attributeFilter,
        });
        mutationObserver?.observe(webview, {
          attributes: true,
          attributeFilter: attributeFilter,
        });
        syncLayoutAndOverlay();
        teardownShow = () => {
          clearPillDismissTimer();
          clearPendingMouseMove();
          if (resetHoverState === clearPendingMouseMove) {
            resetHoverState = null;
          }
          if (layoutSyncRafId !== null) {
            defaultView?.cancelAnimationFrame?.(layoutSyncRafId);
          }
          layoutSyncRafId = null;
          pendingElevateCount = 0;
          cancelActiveDrag?.();
          pendingMousePromise = cancelActiveDrag = null;
          hadNonPillOverlay = false;
          if (overlayActive === true) {
            overlaySyncSeq++;
            needsOverlayResync = overlayActive = false;
            invokeHost("setOverlayActive", tabKey, false);
          }
          toggleListeners(false);
          resizeObserver?.disconnect();
          mutationObserver?.disconnect();
        };
      },
      prepareHide() {
        resetActiveShow();
      },
      hide() {
        resetActiveShow();
        invokeHost("hide", tabKey);
      },
      setPinned(pinned) {
        invokeHost("setPinned", tabKey, pinned);
      },
      dispose() {
        disposed = true;
        pendingLifecycleOps = currentWebContentsId = 0;
        set.clear();
        cancelFocusSuppression?.();
        cancelFocusSuppression = null;
        resetActiveShow();
        unsubscribeGuestEvent?.();
        unsubscribeZOrderChanged?.();
        unsubscribeCursorChanged?.();
        unsubscribeShortcutForwarded?.();
        invokeHost("dispose", tabKey);
      },
    },
  };
}
function extractBrowserPoolScope(poolKey) {
  poolKey = poolKey.startsWith("builtin-browser:") ? poolKey.slice(16) : poolKey;
  var colonIndex = poolKey.indexOf(":");
  return colonIndex >= 0 ? poolKey.slice(0, colonIndex) : "";
}
function ensureWebviewPoolContainer(webviewPool) {
  if (webviewPool.container && !webviewPool.container.isConnected) {
    for (var container of [...webviewPool.entries.keys()]) webviewPool.dispose(container);
    webviewPool.container = null;
  }
  if (!webviewPool.container) {
    container = webviewPool.doc.createElement("div");
    container.dataset.testid = "builtin-browser-webview-pool";
    container.style.position = "fixed";
    container.style.top = "0";
    container.style.left = "0";
    container.style.width = "0";
    container.style.height = "0";
    webviewPool.doc.body.appendChild(container);
    webviewPool.container = container;
  }
  return webviewPool.container;
}
export function setWebviewPoolErrorRecorder(webviewPool, recordError) {
  webviewPool.recordError = recordError;
}
export function setWebviewPoolEventLogger(webviewPool, logEvent) {
  webviewPool.logEvent = logEvent;
}
function restorePooledWebviewLayout(webviewPool, poolKey) {
  var entry = webviewPool.entries.get(poolKey);
  if (
    entry &&
    entry.placeholder &&
    (webviewPool.show(poolKey, entry.placeholder),
    (entry.webview.style.width = "100%"),
    (entry.webview.style.height = "100%"),
    entry.domReady && typeof entry.webview.executeJavaScript === "function")
  )
    try {
      Promise.resolve(
        entry.webview.executeJavaScript('window.dispatchEvent(new Event("resize"))')
      ).catch(() => {});
    } catch {}
}
function syncPoolEntryWebContentsId(webviewPool, poolEntry, clearDuplicates = false) {
  try {
    let webContentsId = poolEntry.webview.getWebContentsId?.() ?? 0;
    if (Number.isFinite(webContentsId) && webContentsId > 0) {
      if (clearDuplicates)
        for (let otherEntry of webviewPool.entries.values()) {
          if (otherEntry !== poolEntry && otherEntry.webContentsId === webContentsId)
            otherEntry.webContentsId = 0;
        }
      poolEntry.webContentsId = webContentsId;
    } else if (poolEntry.useWcvBrowser) poolEntry.webContentsId = undefined;
  } catch {}
}
export function findPooledWebviewById(webviewPool, webContentsId) {
  if (Number.isFinite(webContentsId) && !(webContentsId <= 0))
    for (let entry of webviewPool.entries.values()) {
      if (entry.useWcvBrowser ? entry.webContentsId !== 0 : entry.webContentsId === undefined)
        syncPoolEntryWebContentsId(webviewPool, entry);
      if (entry.webContentsId === webContentsId)
        return {
          key: entry.key,
          webview: entry.webview,
        };
    }
}
function recordAnchoredWebviewBounds(webviewPool, entry, lastAnchoredWidth, lastAnchoredHeight) {
  webviewPool = getWindowZoomLevel(webviewPool.doc.defaultView);
  entry.lastAnchoredWidth = lastAnchoredWidth;
  entry.lastAnchoredHeight = lastAnchoredHeight;
  entry.wrapper.dataset.lastAnchoredWidth = String(lastAnchoredWidth);
  entry.wrapper.dataset.lastAnchoredHeight = String(lastAnchoredHeight);
  entry.wrapper.dataset.lastAnchoredZoom = String(webviewPool);
  return webviewPool;
}
function scheduleWcvHideFlush(webviewPool) {
  if (!webviewPool.wcvHideFlushScheduled) {
    webviewPool.wcvHideFlushScheduled = true;
    queueMicrotask(() => {
      webviewPool.wcvHideFlushScheduled = false;
      for (let poolKey of [...webviewPool.pendingWcvHides]) {
        webviewPool.pendingWcvHides.delete(poolKey);
        let entry = webviewPool.entries.get(poolKey);
        if (entry && entry.placeholder === null) {
          entry.remoteWcvController?.hide();
        }
      }
    });
  }
}
function scheduleWebviewPoolEviction(webviewPool) {
  if (!webviewPool.evictionScheduled) {
    webviewPool.evictionScheduled = true;
    queueMicrotask(() => {
      webviewPool.evictionScheduled = false;
      evictWebviewPoolEntries(webviewPool);
    });
  }
}
export function refreshWebviewsForPartition(webviewPool, partition) {
  for (let entry of [...webviewPool.entries.values()])
    if (entry.partition === partition)
      if (entry.placeholder === null && !entry.pinned && !entry.useWcvBrowser)
        webviewPool.dispose(entry.key);
      else if (entry.domReady)
        try {
          entry.webview.reload();
        } catch {}
}
export function setWebviewPoolLivenessProbe(webviewPool, poolKey, isStillOpen) {
  if ((webviewPool = webviewPool.entries.get(poolKey))) webviewPool.isStillOpen = isStillOpen;
}
export function pruneClosedPoolEntries(webviewPool) {
  for (let entry of [...webviewPool.entries.values()])
    if (!entry.pinned && entry.isStillOpen !== undefined)
      try {
        if (!entry.isStillOpen()) {
          webviewPool.dispose(entry.key);
        }
      } catch (error) {
        if (!entry.probeErrorLogged) {
          entry.probeErrorLogged = true;
          if (webviewPool.recordError) {
            webviewPool.recordError(uiErrorIds.BUILTIN_BROWSER_LIVENESS_PROBE_FAILED, error);
          } else {
            console.error(
              `[builtinBrowser] liveness probe threw for pool entry "${entry.key}"; keeping its guest alive`,
              error
            );
          }
        }
      }
}
function evictWebviewPoolEntries(webviewPool) {
  pruneClosedPoolEntries(webviewPool);
  var evictableEntries = [...webviewPool.entries.values()].filter(
      (item) => item.placeholder === null && !item.pinned && !item.useWcvBrowser
    ),
    excessCount = evictableEntries.length - 5;
  if (!(excessCount <= 0)) {
    evictableEntries.sort((entryA, entryB) => entryA.lastShownAt - entryB.lastShownAt);
    for (let entry of evictableEntries.slice(0, excessCount)) webviewPool.dispose(entry.key);
  }
}
export function getWebviewPool() {
  webviewPoolInstance ||= new WebviewPool();
  return webviewPoolInstance;
}
export function isHttpsOrLoopbackOrigin(originUrl) {
  return !(!originUrl || (!originUrl.startsWith("https://") && !isLoopbackHttpUrl2(originUrl)));
}
export function isInvalidWebMcpToolName(toolName) {
  UNTRUSTED_DELIMITER_TAG_REGEX.lastIndex = 0;
  return (
    !toolName.trim() ||
    toolName.length > 128 ||
    ANY_CONTROL_OR_FORMAT_CHAR_REGEX.test(toolName) ||
    UNTRUSTED_DELIMITER_TAG_REGEX.test(toolName)
  );
}
export function redactUntrustedPageTags(text) {
  if (!text) return text;
  text = text.replace(CONTROL_AND_FORMAT_CHAR_REGEX, "");
  for (let b = 0; b < 4; b++) {
    let redacted = text.replace(UNTRUSTED_DELIMITER_TAG_REGEX, "[redacted-tag]");
    if (redacted === text) break;
    text = redacted;
  }
  return text;
}
export function sanitizeUntrustedJsonValue(value) {
  if (typeof value === "string") return redactUntrustedPageTags(value);
  if (!value || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.map(sanitizeUntrustedJsonValue);
  var sanitized = {};
  for (let key of Object.keys(value)) {
    let sanitizedKey = redactUntrustedPageTags(key);
    if (sanitizedKey !== "__proto__") {
      sanitized[sanitizedKey] = sanitizeUntrustedJsonValue(value[key]);
    }
  }
  return sanitized;
}
export function tryParseBoundedJson(rawJson, maxBytes) {
  try {
    return rawJson.length <= maxBytes && textEncoder.encode(rawJson).byteLength <= maxBytes
      ? {
          v: JSON.parse(rawJson),
        }
      : undefined;
  } catch {}
}
export function isValidJsonValue(value, requireObject, seen = new Set(), depth = 1) {
  if (typeof value === "boolean" || typeof value === "string" || value === null)
    return !requireObject;
  if (typeof value === "number") return !requireObject && Number.isFinite(value);
  if (typeof value !== "object" || depth > 32 || seen.has(value)) return false;
  var isArray = Array.isArray(value),
    proto = Object.getPrototypeOf(value);
  proto = isArray ? proto === Array.prototype : proto === Object.prototype || proto === null;
  if ((requireObject && isArray) || !proto || Object.getOwnPropertySymbols(value).length > 0)
    return false;
  seen.add(value);
  try {
    for (let propName of Object.getOwnPropertyNames(value)) {
      if (isArray && propName === "length") continue;
      let ownPropertyDescriptor = Object.getOwnPropertyDescriptor(value, propName);
      if (
        !ownPropertyDescriptor ||
        ownPropertyDescriptor.get ||
        ownPropertyDescriptor.set ||
        ((isArray || ownPropertyDescriptor.value !== undefined) &&
          !isValidJsonValue(ownPropertyDescriptor.value, false, seen, depth + 1))
      )
        return false;
    }
    return true;
  } finally {
    seen.delete(value);
  }
}
export function sanitizeWebMcpTools(rawTools, maxTools = 64) {
  if (!Array.isArray(rawTools))
    return {
      tools: [],
      truncated: false,
    };
  var tools = [],
    totalBytes = 2,
    truncated = false;
  for (let rawTool of rawTools) {
    if (!rawTool || typeof rawTool !== "object" || Array.isArray(rawTool)) continue;
    rawTools = rawTool;
    var name = rawTools.name;
    if (typeof name !== "string" || isInvalidWebMcpToolName(name)) continue;
    if (tools.length >= maxTools) {
      truncated = true;
      break;
    }
    let parsedSchema = isValidJsonValue(rawTools.inputSchema, true)
        ? tryParseBoundedJson(JSON.stringify(rawTools.inputSchema), 16384)
        : undefined,
      description =
        typeof rawTools.description === "string"
          ? redactUntrustedPageTags(rawTools.description)
          : "";
    name = {
      name: name,
      description: description.slice(0, 2048),
    };
    if (parsedSchema) {
      name.inputSchema = sanitizeUntrustedJsonValue(parsedSchema.v);
    }
    if (typeof rawTools.readOnlyHint === "boolean") {
      name.readOnlyHint = rawTools.readOnlyHint;
    }
    rawTools = textEncoder.encode(JSON.stringify(name)).byteLength + (tools.length > 0 ? 1 : 0);
    if (totalBytes + rawTools > 65536) {
      truncated = true;
      break;
    }
    totalBytes += rawTools;
    tools.push(name);
  }
  return {
    tools: tools,
    truncated: truncated,
  };
}
export function summarizeWebMcpTools(tools) {
  tools = tools.slice(0, 16);
  if (tools.length) {
    var truncateText = (text) => (text.length > 256 ? `${text.slice(0, 253)}...` : text);
    return tools.map((item) => {
      var description = item.description.trim(),
        weakSet = new WeakSet(),
        schemaJson = item.inputSchema
          ? JSON.stringify(item.inputSchema, function (key, value) {
              if (!weakSet.has(this)) {
                if (key && SCHEMA_HINT_IGNORED_KEYS.has(key)) return;
                if (key === "properties" && value && typeof value === "object") {
                  if (!Array.isArray(value)) {
                    weakSet.add(value);
                  }
                }
              }
              return value;
            })
          : "",
        summary = {
          name: item.name,
        };
      if (description) {
        summary.description = truncateText(description);
      }
      if (schemaJson && schemaJson !== "{}") {
        summary.schemaHint = truncateText(schemaJson);
      }
      if (item.readOnlyHint !== undefined) {
        summary.readOnlyHint = item.readOnlyHint;
      }
      return summary;
    });
  }
}
export function validateSandboxUploadsRoot(uploadsRoot, expectedConversationId) {
  expectedConversationId = (expectedConversationId || "").trim();
  if (
    !expectedConversationId ||
    expectedConversationId === "." ||
    expectedConversationId === ".." ||
    !SAFE_CONVERSATION_ID_REGEX.test(expectedConversationId)
  )
    return {
      ok: false,
      error: "conversation ID is invalid for browser_sandbox/uploads/",
    };
  uploadsRoot = (uploadsRoot || "").trim();
  if (!uploadsRoot || uploadsRoot.includes("\x00"))
    return {
      ok: false,
      error: "sandboxUploadsDir path is empty or invalid",
    };
  uploadsRoot = uploadsRoot.replace(/\\/g, "/");
  if (
    uploadsRoot.startsWith("//") ||
    (!uploadsRoot.startsWith("/") && !/^[a-zA-Z]:\//.test(uploadsRoot))
  )
    return {
      ok: false,
      error: "sandboxUploadsDir must be a local absolute path",
    };
  uploadsRoot = uploadsRoot.replace(/\/+$/, "");
  var segments = uploadsRoot.split("/").filter(Boolean);
  if (segments.some((item) => item === "." || item === ".."))
    return {
      ok: false,
      error: 'sandboxUploadsDir must not contain "." or ".." segments',
    };
  if (__S.dN && __S.dN.isForbiddenUploadPath(uploadsRoot))
    return {
      ok: false,
      error: "sandboxUploadsDir must not reside inside a restricted workspace directory",
    };
  if (segments.length < 4)
    return {
      ok: false,
      error: "sandboxUploadsDir must match .../brain/<conversationId>/browser_sandbox/uploads",
    };
  var [brainDir, conversationId, sandboxDir, uploadsDir] = segments.slice(-4);
  return brainDir !== "brain" || sandboxDir !== "browser_sandbox" || uploadsDir !== "uploads"
    ? {
        ok: false,
        error: "sandboxUploadsDir must end with brain/<conversationId>/browser_sandbox/uploads",
      }
    : conversationId !== expectedConversationId
      ? {
          ok: false,
          error: `upload directory belongs to another conversation ("${conversationId}" !== "${expectedConversationId}")`,
        }
      : {
          ok: true,
          uploadsRoot: uploadsRoot,
        };
}
export function validateSandboxUploadFiles(uploadsRoot, files) {
  if (files.length > 64)
    return {
      ok: false,
      error: `cannot attach more than 64 files in one call (got ${files.length})`,
    };
  var relFiles = [];
  for (let filePath of files) {
    if (typeof filePath !== "string" || filePath.trim() === "")
      return {
        ok: false,
        error: "each file path must be a non-empty filename string inside browser_sandbox/uploads/",
      };
    files = filePath.trim();
    var normalizedPath = files.replace(/\\/g, "/");
    if (
      files.includes("\x00") ||
      files.startsWith("~") ||
      normalizedPath.startsWith("//") ||
      normalizedPath.endsWith("/") ||
      (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(files) && !/^[a-zA-Z]:\//.test(normalizedPath))
    )
      return {
        ok: false,
        error: `filesystem path "${files}" is sandbox-blocked; pass a staged filename inside browser_sandbox/uploads/`,
      };
    if (normalizedPath.startsWith("/") || /^[a-zA-Z]:\//.test(normalizedPath)) {
      if (!normalizedPath.startsWith(`${uploadsRoot}/`))
        return {
          ok: false,
          error: `path "${files}" is outside this conversation's browser_sandbox/uploads/ root`,
        };
      normalizedPath = normalizedPath.slice(uploadsRoot.length + 1);
    } else {
      normalizedPath = normalizedPath.replace(/^(?:\.\/)+/, "");
      for (let prefix of ["browser_sandbox/uploads/", "uploads/"])
        if (normalizedPath.startsWith(prefix)) {
          normalizedPath = normalizedPath.slice(prefix.length);
          break;
        }
    }
    let segments = normalizedPath.split("/");
    if (
      !normalizedPath ||
      segments.length !== 1 ||
      segments[0] === "." ||
      segments[0] === ".." ||
      /[:\u0000-\u001F\u007F]/.test(segments[0])
    )
      return {
        ok: false,
        error: `invalid or traversal upload path "${files}"`,
      };
    relFiles.push(segments[0]);
  }
  return {
    ok: true,
    relFiles: relFiles,
  };
}
export function parseHttpUrlInfo(url) {
  if ((url = (url || "").trim()))
    try {
      let parsed = new URL(url);
      return (parsed.protocol !== "http:" && parsed.protocol !== "https:") ||
        parsed.origin === "null"
        ? undefined
        : {
            origin: parsed.origin,
            url: url,
            parsed: parsed,
          };
    } catch {}
}
export function indexApprovedUploadsByOrigin(approvedUploads) {
  var map = new Map();
  for (let entry of Array.isArray(approvedUploads) ? approvedUploads : [])
    if (
      (approvedUploads = entry ? parseHttpUrlInfo(entry.origin) : undefined) &&
      Array.isArray(entry.files) &&
      approvedUploads.parsed.pathname === "/" &&
      !approvedUploads.parsed.search &&
      !approvedUploads.parsed.hash &&
      !approvedUploads.parsed.username &&
      !approvedUploads.parsed.password
    )
      for (let rawFile of entry.files) {
        let fileName = typeof rawFile === "string" ? rawFile.trim() : "";
        if (
          fileName &&
          fileName !== "." &&
          fileName !== ".." &&
          !/[/\\:\u0000-\u001F\u007F]/.test(fileName)
        ) {
          let allowedFiles = map.get(approvedUploads.origin);
          if (!allowedFiles) {
            allowedFiles = new Set();
            map.set(approvedUploads.origin, allowedFiles);
          }
          allowedFiles.add(fileName);
        }
      }
  return map;
}
export function formatCompactStepLabel(label) {
  label = (label || "").trim().split(/\s+/).filter(Boolean);
  if (label.length !== 0) {
    label = label.slice(0, 3).join(" ");
    if (label.length > 28) label = `${label.slice(0, 27).trimEnd()}\u2026`;
    return label.charAt(0).toUpperCase() + label.slice(1);
  }
}
export function truncateStepIntent(intent) {
  if ((intent = (intent || "").replace(/\s+/g, " ").trim()))
    return intent.length > 80 ? `${intent.slice(0, 79).trimEnd()}\u2026` : intent;
}
function hasContiguousStepIndices(steps, startIndex, period) {
  var index = steps[startIndex].index;
  for (let offset = 1; offset < period; offset++) {
    let index2 = steps[startIndex + offset].index;
    if (index === undefined ? index2 !== undefined : index2 !== index + offset) return false;
  }
  return true;
}
function countRepeatingStepPeriods(steps, startIndex, period) {
  if (startIndex + period > steps.length || !hasContiguousStepIndices(steps, startIndex, period))
    return 0;
  for (var repeats = 1; startIndex + (repeats + 1) * period <= steps.length;) {
    let nextStart = startIndex + repeats * period;
    if (!hasContiguousStepIndices(steps, nextStart, period)) break;
    var prev = steps[startIndex + (repeats - 1) * period].index,
      next = steps[nextStart].index;
    if (prev !== undefined || next !== undefined) {
      if (prev === undefined || next === undefined) break;
      prev = next - prev;
      if (prev < period || prev % period !== 0) break;
    }
    for (let offset = 0; offset < period; offset++) {
      prev = steps[startIndex + offset];
      next = steps[nextStart + offset];
      if (
        prev.text.replace(/\s+/g, " ").trim().toLowerCase() !==
          next.text.replace(/\s+/g, " ").trim().toLowerCase() ||
        prev.origin !== next.origin
      )
        return repeats;
    }
    repeats++;
  }
  return repeats;
}
function getRepeatedStepSpanCount(steps, startIndex, period, repeats) {
  var spanCount = period * repeats;
  if (repeats >= 2 || period === 1) {
    period = steps[startIndex];
    steps = steps[startIndex + spanCount - 1];
    if (period.index !== undefined && steps.index !== undefined && steps.index >= period.index)
      return steps.index - period.index + 1;
  }
  return spanCount;
}
export function detectRepeatingStepRun(steps, startIndex) {
  var period = 1,
    rawRepeats = countRepeatingStepPeriods(steps, startIndex, 1),
    stepCount = getRepeatedStepSpanCount(steps, startIndex, 1, rawRepeats);
  for (let candidatePeriod = 2; candidatePeriod <= 3; candidatePeriod++) {
    let candidateRepeats = countRepeatingStepPeriods(steps, startIndex, candidatePeriod);
    if (candidateRepeats >= 2) {
      let repeatedStepSpanCount = getRepeatedStepSpanCount(
        steps,
        startIndex,
        candidatePeriod,
        candidateRepeats
      );
      if (repeatedStepSpanCount > stepCount) {
        period = candidatePeriod;
        rawRepeats = candidateRepeats;
        stepCount = repeatedStepSpanCount;
      }
    }
  }
  return {
    period: period,
    rawRepeats: rawRepeats,
    stepCount: stepCount,
  };
}
export function formatBrowserActionLabel(action, params) {
  var intentLabel = formatCompactStepLabel(params.intent);
  if (intentLabel) return intentLabel;
  switch (action) {
    case "open":
    case "new-tab":
    case "navigate":
      a: {
        try {
          let parsedUrl = new URL((params.url || "").trim());
          if (parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:") {
            var hostname = parsedUrl.hostname.replace(/^www\./, "");
            var displayHost = hostname.length <= 20 ? hostname : undefined;
            break a;
          }
        } catch {}
        displayHost = undefined;
      }
      return (action = displayHost) ? `Opening ${action}` : "Opening page";
    case "back":
      return "Going back";
    case "forward":
      return "Going forward";
    case "reload":
      return "Reloading page";
    case "snapshot":
    case "get_state":
    case "capture":
      return "Reading page";
    case "click":
    case "click-pixel":
      return "Clicking";
    case "dblclick-pixel":
      return "Double-clicking";
    case "hover":
    case "hover-pixel":
      return "Hovering";
    case "fill":
    case "type":
      return "Typing";
    case "press":
      action = (params.key || "").split("+").pop() || "";
      return (action = action === " " || action === "Spacebar" ? "Space" : action.trim())
        ? formatCompactStepLabel(`Pressing ${action}`)
        : "Pressing key";
    case "scroll":
      action = (params.direction || "").toLowerCase();
      return action === "up" || action === "left" || action === "right"
        ? `Scrolling ${action}`
        : "Scrolling down";
    case "select":
    case "select_option":
      return "Selecting option";
    case "wait":
      return "Waiting";
    case "activate-tab":
    case "select-tab":
      return "Switching tabs";
  }
}
export function getClampedBoxCenter(boxValue, viewportWidth, viewportHeight) {
  var clampedLeft = Math.max(0, boxValue.x);
  viewportWidth = Math.min(viewportWidth, boxValue.x + boxValue.width);
  var clampedTop = Math.max(0, boxValue.y);
  boxValue = Math.min(viewportHeight, boxValue.y + boxValue.height);
  if (!(viewportWidth <= clampedLeft || boxValue <= clampedTop))
    return {
      x: Math.round((clampedLeft + viewportWidth) / 2),
      y: Math.round((clampedTop + boxValue) / 2),
    };
}
export function buildUrlBindingKey(url, includeSearch = false) {
  try {
    let parsedUrl = new URL(url);
    return `${parsedUrl.origin}${parsedUrl.pathname}${includeSearch ? parsedUrl.search : ""}`;
  } catch {
    return "";
  }
}
export function injectBindRefsToUrlArg(method, args) {
  return URL_BINDING_SNAPSHOT_METHODS.has(method)
    ? ((method = args[0]),
      [
        {
          ...(method && typeof method === "object" ? method : {}),
          bindRefsToUrl: true,
        },
        ...args.slice(1),
      ])
    : method === "batch" && Array.isArray(args[0])
      ? [
          args[0].map((item) =>
            item && typeof item.method === "string" && URL_BINDING_SNAPSHOT_METHODS.has(item.method)
              ? {
                  ...item,
                  args: injectBindRefsToUrlArg(
                    item.method,
                    Array.isArray(item.args) ? item.args : []
                  ),
                }
              : item
          ),
          ...args.slice(1),
        ]
      : args;
}
export function decodeBase64PngBytes(pngBase64) {
  pngBase64 = (pngBase64 ?? "").trim();
  if (!pngBase64) return new Uint8Array(0);
  var commaIndex = pngBase64.indexOf(",");
  pngBase64 =
    pngBase64.startsWith("data:") && commaIndex >= 0
      ? pngBase64.slice(commaIndex + 1).trim()
      : pngBase64;
  try {
    let binaryString = atob(pngBase64),
      uint8Array = new Uint8Array(binaryString.length);
    for (pngBase64 = 0; pngBase64 < binaryString.length; pngBase64++)
      uint8Array[pngBase64] = binaryString.charCodeAt(pngBase64);
    return uint8Array;
  } catch {
    return new Uint8Array(0);
  }
}
function normalizeHostname(hostname) {
  hostname = hostname.trim().toLowerCase();
  if (hostname.startsWith("[") && hostname.endsWith("]")) {
    hostname = hostname.slice(1, -1);
  }
  var zoneIndex = hostname.indexOf("%");
  if (zoneIndex !== -1) {
    hostname = hostname.slice(0, zoneIndex);
  }
  return hostname;
}
function parseIpv4Octets(host) {
  var match = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  return match ||
    (match = host.match(
      /^(?:0*:){0,5}0*:(?:ffff|0{1,4}):(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/i
    ))
    ? ((host = [Number(match[1]), Number(match[2]), Number(match[3]), Number(match[4])]),
      host.every((item) => Number.isInteger(item) && item >= 0 && item <= 255) ? host : null)
    : (match = host.match(/^(?:0*:){0,5}0*:ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/i))
      ? ((host = Number(`0x${match[1]}`)),
        (match = Number(`0x${match[2]}`)),
        [(host >> 8) & 255, host & 255, (match >> 8) & 255, match & 255])
      : null;
}
function isIpv6LoopbackHost(host) {
  return host === "::1" || host === "::" || /^(?:0+:){1,7}0*[01]$/i.test(host);
}
function parseIpv6Hextets(host) {
  var halves = host.split("::");
  if (halves.length > 2 || !host.includes(":")) return null;
  host = halves[0] ? halves[0].split(":") : [];
  var rightParts = halves.length === 2 && halves[1] ? halves[1].split(":") : [],
    missingCount = 8 - host.length - rightParts.length;
  if (halves.length === 2 ? missingCount < 1 : missingCount !== 0) return null;
  halves = [...host, ...Array(missingCount).fill("0"), ...rightParts];
  return halves.every((item) => /^[0-9a-f]{1,4}$/i.test(item))
    ? halves.map((item) => parseInt(item, 16))
    : null;
}
function isCloudMetadataIp(host, ipv4Octets = parseIpv4Octets(host)) {
  return ipv4Octets
    ? ipv4Octets.join(".") === "100.100.100.200"
    : parseIpv6Hextets(host)
        ?.map((item) => item.toString(16))
        ?.join(":") === "fd00:ec2:0:0:0:0:0:254";
}
function isPrivateNetworkHost(host, ipv4Octets = parseIpv4Octets(host)) {
  return (
    /^f[cd][0-9a-f]{0,2}:/i.test(host) ||
    (ipv4Octets !== null &&
      (ipv4Octets[0] === 10 ||
        (ipv4Octets[0] === 172 && ipv4Octets[1] >= 16 && ipv4Octets[1] <= 31) ||
        (ipv4Octets[0] === 192 && ipv4Octets[1] === 168)))
  );
}
export function isLoopbackHttpUrl2(url) {
  url = (url || "").trim();
  if (!url || url === "null") return false;
  try {
    let parsedUrl = new URL(url);
    if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") return false;
    let hostname = normalizeHostname(parsedUrl.hostname);
    if (hostname === "localhost" || hostname.endsWith(".localhost") || isIpv6LoopbackHost(hostname))
      return true;
    let ipv4Octets = parseIpv4Octets(hostname);
    return !(!ipv4Octets || ipv4Octets[0] !== 127);
  } catch {
    return false;
  }
}
export function isPrivateNetworkUrl(url) {
  url = (url || "").trim();
  if (!url || url === "null") return false;
  try {
    let parsedUrl = new URL(url);
    return parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:"
      ? false
      : isPrivateNetworkHost(normalizeHostname(parsedUrl.hostname));
  } catch {
    return false;
  }
}
export function validateBrowserUrl(url, options) {
  var trimmedUrl = (url || "").trim();
  if (!trimmedUrl)
    throw new AgentBrowserError(
      "ERR_DISALLOWED_URL",
      "ERR_DISALLOWED_URL: Empty URL is not allowed"
    );
  if (trimmedUrl.toLowerCase() === "about:blank") return "about:blank";
  url = unwrapAuthRedirectUrl(trimmedUrl);
  if (url !== trimmedUrl) {
    validateBrowserUrl(url, options);
  }
  try {
    var parsedUrl = new URL(trimmedUrl);
  } catch {
    throw new AgentBrowserError(
      "ERR_DISALLOWED_URL",
      `ERR_DISALLOWED_URL: Invalid URL "${trimmedUrl}"`
    );
  }
  url = parsedUrl.protocol.toLowerCase();
  if (url !== "http:" && url !== "https:")
    throw new AgentBrowserError(
      "ERR_DISALLOWED_URL",
      `ERR_DISALLOWED_URL: Disallowed URL scheme "${url}"`
    );
  url = normalizeHostname(parsedUrl.hostname);
  if (!url)
    throw new AgentBrowserError(
      "ERR_DISALLOWED_URL",
      `ERR_DISALLOWED_URL: Missing hostname in "${trimmedUrl}"`
    );
  if (
    url === "metadata.google.internal" ||
    url.endsWith(".metadata.google.internal") ||
    url === "metadata.goog" ||
    url.endsWith(".metadata.goog")
  )
    throw new AgentBrowserError(
      "ERR_DISALLOWED_URL",
      `ERR_DISALLOWED_URL: Cloud metadata host "${url}" is blocked`
    );
  trimmedUrl = parseIpv4Octets(url);
  if (isCloudMetadataIp(url, trimmedUrl))
    throw new AgentBrowserError(
      "ERR_DISALLOWED_URL",
      `ERR_DISALLOWED_URL: Cloud metadata address "${url}" is blocked`
    );
  if (trimmedUrl) {
    if (trimmedUrl[0] === 169 && trimmedUrl[1] === 254)
      throw new AgentBrowserError(
        "ERR_DISALLOWED_URL",
        `ERR_DISALLOWED_URL: Link-local / metadata address "${url}" is blocked`
      );
  } else if (/^fe[89ab][0-9a-f]*:/i.test(url))
    throw new AgentBrowserError(
      "ERR_DISALLOWED_URL",
      `ERR_DISALLOWED_URL: Link-local IPv6 address "${url}" is blocked`
    );
  options = options?.isRedirectFromOrigin?.trim();
  var isSameOrigin = !!options && getHttpOrigin(options) === parsedUrl.origin;
  if (
    options &&
    !isSameOrigin &&
    !isLoopbackHttpUrl2(options) &&
    ((isSameOrigin =
      url === "localhost" ||
      url.endsWith(".localhost") ||
      isIpv6LoopbackHost(url) ||
      (trimmedUrl !== null && (trimmedUrl[0] === 127 || trimmedUrl[0] === 0))),
    (trimmedUrl = isPrivateNetworkHost(url, trimmedUrl)),
    isSameOrigin || trimmedUrl)
  )
    throw new AgentBrowserError(
      "NAVIGATION_BLOCKED",
      `NAVIGATION_BLOCKED: Redirect from non-local origin "${options}" to private/loopback host "${url}" (${parsedUrl.toString()}) is blocked`
    );
  return parsedUrl.toString();
}
export function getHttpOrigin(url) {
  if ((url = unwrapAuthRedirectUrl((url || "").trim())) && url.toLowerCase() !== "about:blank")
    try {
      let parsedUrl = new URL(url);
      if (parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:")
        return parsedUrl.origin;
    } catch {}
}
export function unwrapAuthRedirectUrl(url) {
  return __S.dN ? __S.dN.unwrapAuthRedirectUrl(url) : url;
}
function parseValidPort(port) {
  if (
    /^\d+$/.test(port) &&
    ((port = Number(port)), !(!Number.isInteger(port) || port < 1 || port > 65535))
  )
    return String(port);
}
function parseNormalizedHost(host) {
  if ((host = normalizeHostname(host).replace(/\.+$/, ""))) {
    var isLoopback = parseIpv4Octets(host);
    if (isLoopback !== null) {
      host = `${isLoopback[0]}.${isLoopback[1]}.${isLoopback[2]}.${isLoopback[3]}`;
      isLoopback = isLoopback[0] === 127 || isLoopback.every((item) => item === 0);
      return {
        host: host,
        isLoopback: isLoopback,
        isIpv6: false,
      };
    }
    if (host.includes(":"))
      try {
        let host2 = normalizeHostname(new URL(`http://[${host}]/`).hostname);
        return host2
          ? {
              host: host2,
              isLoopback: isIpv6LoopbackHost(host2),
              isIpv6: true,
            }
          : undefined;
      } catch {
        return;
      }
    if ((host = host.replace(/^www\./, ""))) {
      isLoopback = host === "localhost" || host.endsWith(".localhost");
      return {
        host: host,
        isLoopback: isLoopback,
        isIpv6: false,
      };
    }
  }
}
function getEffectiveUrlPort(parsedUrl) {
  if (parsedUrl.port) return parsedUrl.port;
  parsedUrl = parsedUrl.protocol.toLowerCase();
  return parsedUrl === "http:" ? "80" : parsedUrl === "https:" ? "443" : "";
}
function parseDomainListRule(target) {
  if ((target = (target || "").trim().toLowerCase())) {
    if (target === "*")
      return {
        kind: "wildcard",
      };
    if (target.includes("://"))
      try {
        var hostPart = new URL(target),
          port = parseNormalizedHost(hostPart.hostname);
        if (!port) return;
        if (port.isLoopback)
          return {
            kind: "host",
            baseHost: port.host,
            port: getEffectiveUrlPort(hostPart),
            target: port.host,
          };
        var pathSegment = hostPart.pathname.replace(/^\/+/, "").split("/")[0] || "",
          target2 =
            port.isIpv6 || port.host.includes(".") || !pathSegment
              ? port.host
              : `${port.host}/${pathSegment}`;
        return {
          kind: "host",
          baseHost: port.host,
          port: "",
          target: target2,
        };
      } catch {
        return;
      }
    port = target.indexOf("/");
    hostPart = port >= 0 ? target.slice(0, port) : target;
    target = port >= 0 ? target.slice(port + 1) : "";
    if (hostPart) {
      if (hostPart.startsWith("[")) {
        target = hostPart.indexOf("]");
        if (target < 0) return;
        pathSegment = hostPart.slice(target + 1).replace(/\.+$/, "");
        port = "";
        if (pathSegment !== "") {
          if (!pathSegment.startsWith(":")) return;
          port = parseValidPort(pathSegment.slice(1));
          if (!port) return;
        }
        return (hostPart = parseNormalizedHost(hostPart.slice(1, target)))
          ? {
              kind: "host",
              baseHost: hostPart.host,
              port: hostPart.isLoopback ? port : "",
              target: hostPart.host,
            }
          : undefined;
      }
      if (hostPart.indexOf(":") !== hostPart.lastIndexOf(":"))
        return (hostPart = parseNormalizedHost(hostPart))
          ? {
              kind: "host",
              baseHost: hostPart.host,
              port: "",
              target: hostPart.host,
            }
          : undefined;
      target2 = hostPart.indexOf(":");
      port = target2 >= 0 ? hostPart.slice(0, target2) : hostPart;
      pathSegment = "";
      if (target2 >= 0) {
        hostPart = parseValidPort(hostPart.slice(target2 + 1));
        if (!hostPart) return;
        pathSegment = hostPart;
      }
      if ((hostPart = parseNormalizedHost(port))) {
        port = hostPart.isLoopback ? pathSegment : "";
        target = target.replace(/^\/+/, "").split("/")[0] || "";
        target =
          hostPart.isLoopback || hostPart.isIpv6 || hostPart.host.includes(".") || !target
            ? hostPart.host
            : `${hostPart.host}/${target}`;
        return {
          kind: "host",
          baseHost: hostPart.host,
          port: port,
          target: target,
        };
      }
    }
  }
}
export function extractUrlDomain(url) {
  url = unwrapAuthRedirectUrl((url || "").trim());
  if (!url || url.toLowerCase() === "about:blank") return "";
  try {
    let parsedUrl = new URL(url);
    var normalizedHost = parseNormalizedHost(parsedUrl.hostname);
    if (normalizedHost) {
      if (normalizedHost.isLoopback) {
        var effectiveUrlPort = getEffectiveUrlPort(parsedUrl);
        var hostWithPort = effectiveUrlPort
          ? normalizedHost.isIpv6
            ? `[${normalizedHost.host}]:${effectiveUrlPort}`
            : `${normalizedHost.host}:${effectiveUrlPort}`
          : normalizedHost.host;
      } else hostWithPort = normalizedHost.host;
      var domain = hostWithPort;
    } else domain = "";
    return domain;
  } catch {
    return "";
  }
}
export function isProtectedIdpUrl(url) {
  var domain = extractUrlDomain(url);
  return !domain ||
    PUBLIC_IDP_DOCS_HOSTS.some((item) => domain === item || domain.endsWith(`.${item}`))
    ? false
    : PROTECTED_IDP_HOST_PATTERNS.some((item) =>
        item.startsWith("*.")
          ? domain.endsWith(item.slice(1))
          : domain === item || domain.endsWith(`.${item}`)
      );
}
export function isPaymentHostUrl(url) {
  var domain = extractUrlDomain(url);
  return domain
    ? PAYMENT_PROVIDER_HOSTS.some((item) => domain === item || domain.endsWith(`.${item}`))
    : false;
}
export function isSensitiveAuthOrPaymentUrl(url) {
  return isProtectedIdpUrl(url) || isPaymentHostUrl(url);
}
export function isProtectedOrPrivateUrl(url) {
  url = (url || "").trim();
  if (!url) return true;
  try {
    var parsedUrl = new URL(url);
  } catch {
    return true;
  }
  var hostname = parsedUrl.protocol.toLowerCase();
  if (hostname !== "http:" && hostname !== "https:") return true;
  hostname = normalizeHostname(parsedUrl.hostname).replace(/\.+$/, "");
  if (!hostname) return true;
  var bareHost = hostname.replace(/^www\./, ""),
    ipv4Octets = parseIpv4Octets(hostname);
  if (
    isProtectedIdpUrl(url) ||
    PROTECTED_INTERNAL_HOSTS.some((item) => bareHost === item || bareHost.endsWith(`.${item}`)) ||
    (__S.dN?.protectedNetworkCaptureHosts.some(
      (protectedNetworkCaptureHost) =>
        bareHost === protectedNetworkCaptureHost ||
        bareHost.endsWith(`.${protectedNetworkCaptureHost}`)
    ) ??
      false) ||
    (ipv4Octets !== null && ipv4Octets[0] === 169 && ipv4Octets[1] === 254) ||
    isCloudMetadataIp(hostname, ipv4Octets) ||
    /^fe[89ab][0-9a-f]*:/i.test(hostname)
  )
    return true;
  hostname = unwrapAuthRedirectUrl(url);
  if (hostname !== url && isProtectedOrPrivateUrl(hostname)) return true;
  for (let [paramKey, paramValue] of parsedUrl.searchParams.entries()) {
    parsedUrl = paramValue;
    url = paramKey.toLowerCase();
    if (
      (url === "redirect_uri" ||
        url === "continue" ||
        url === "return_to" ||
        url === "relaystate") &&
      parsedUrl &&
      /^https?:\/\//i.test(parsedUrl) &&
      isProtectedOrPrivateUrl(parsedUrl)
    )
      return true;
  }
  return false;
}
export function sanitizeAndTruncateText(text, maxLength) {
  if (!text) return "";
  text = text.replace(CONTROL_AND_FORMAT_CHAR_REGEX, "");
  for (let c = 0; c < 4; c++) {
    let redacted = text.replace(UNTRUSTED_DELIMITER_TAG_REGEX, "[redacted-tag]");
    if (redacted === text) break;
    text = redacted;
  }
  text = text
    .replace(AUTH_SCHEME_TOKEN_REGEX, "$1 [REDACTED]")
    .replace(GOOGLE_OAUTH_TOKEN_REGEX, "[REDACTED_TOKEN]")
    .replace(JWT_TOKEN_REGEX, "[REDACTED_JWT]");
  return text.length > maxLength ? text.slice(0, maxLength) : text;
}
function redactSensitiveSearchParams(parsedUrl) {
  for (let paramName of Array.from(parsedUrl.searchParams.keys())) {
    let normalizedKey = paramName
      .trim()
      .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
      .toLowerCase();
    if (
      SENSITIVE_QUERY_PARAM_REGEX.test(normalizedKey) ||
      SENSITIVE_KEY_TOKEN_REGEX.test(normalizedKey)
    ) {
      parsedUrl.searchParams.set(paramName, "[REDACTED]");
    }
  }
}
export function sanitizeNetworkLogUrl(url) {
  try {
    var parsedUrl = new URL((url || "").trim());
  } catch {
    return "";
  }
  if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") return "";
  parsedUrl.username = "";
  parsedUrl.password = "";
  parsedUrl.hash = "";
  redactSensitiveSearchParams(parsedUrl);
  return sanitizeAndTruncateText(parsedUrl.toString(), 2048);
}
function sanitizeHeaderUrl(rawUrl, responseBodyPreview, blockedDomains) {
  rawUrl = (rawUrl || "").trim();
  if (!rawUrl) return null;
  if (/^https?:\/\//i.test(rawUrl) || rawUrl.startsWith("//")) {
    var resolvedUrl = rawUrl.startsWith("//") ? `https:${rawUrl}` : rawUrl;
    return isProtectedOrPrivateUrl(resolvedUrl) ||
      !isUrlAllowedByDomainLists(resolvedUrl, responseBodyPreview, blockedDomains)
      ? null
      : (responseBodyPreview = sanitizeNetworkLogUrl(resolvedUrl))
        ? responseBodyPreview.slice(0, 512)
        : null;
  }
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(rawUrl)) return null;
  try {
    resolvedUrl = new URL(rawUrl, "http://relative.invalid");
    resolvedUrl.hash = "";
    redactSensitiveSearchParams(resolvedUrl);
    let pathname = rawUrl.startsWith("/")
      ? resolvedUrl.pathname
      : resolvedUrl.pathname.replace(/^\//, "");
    return sanitizeAndTruncateText(`${pathname}${resolvedUrl.search}`, 512);
  } catch {
    return null;
  }
}
export function sanitizeHttpHeaders(headers, responseBodyPreview, blockedDomains) {
  var sanitized = {};
  if (!headers || typeof headers !== "object" || Array.isArray(headers)) return sanitized;
  var sanitizeUrl = (url) => sanitizeHeaderUrl(url, responseBodyPreview, blockedDomains),
    count = 0;
  for (let [rawKey, rawValue] of Object.entries(headers)) {
    var headerValue = rawValue;
    if (count >= 32) break;
    headers = rawKey.trim().toLowerCase();
    if (
      !headers ||
      SENSITIVE_HTTP_HEADER_REGEX.test(headers) ||
      SENSITIVE_KEY_TOKEN_REGEX.test(headers)
    )
      continue;
    headerValue = typeof headerValue === "string" ? headerValue : String(headerValue ?? "");
    if (
      headers === "referer" ||
      headers === "referrer" ||
      headers === "location" ||
      headers === "content-location"
    ) {
      headerValue = sanitizeHeaderUrl(headerValue, responseBodyPreview, blockedDomains);
      if (!headerValue) continue;
      sanitized[headers] = headerValue;
    } else if (headers === "refresh") {
      headerValue = /^\s*(\d+)\s*(?:;\s*(.*))?$/s.exec(headerValue);
      if (!headerValue) continue;
      var refreshTarget = (headerValue[2] || "").trim();
      if (refreshTarget) {
        refreshTarget = sanitizeUrl(
          refreshTarget
            .replace(/^url\s*=\s*/i, "")
            .trim()
            .replace(/^(['"])(.*)\1$/, "$2")
        );
        if (!refreshTarget) continue;
        sanitized[headers] = `${headerValue[1]}; url=${refreshTarget}`;
      } else sanitized[headers] = headerValue[1];
    } else if (headers === "link") {
      let hasLinkTarget = false;
      headerValue = headerValue.replace(/<([^>]*)>/g, (fullMatch, linkUrl) => {
        hasLinkTarget = true;
        return (linkUrl = sanitizeHeaderUrl(linkUrl, responseBodyPreview, blockedDomains))
          ? `<${linkUrl}>`
          : "<[redacted-url]>";
      });
      if (!hasLinkTarget) continue;
      headerValue = headerValue.replace(
        /https?:\/\/[^\s"'<>`,;]+/gi,
        (matchedUrl) =>
          sanitizeHeaderUrl(matchedUrl, responseBodyPreview, blockedDomains) ?? "[redacted-url]"
      );
      sanitized[headers] = sanitizeAndTruncateText(headerValue, 512);
    } else sanitized[headers] = sanitizeAndTruncateText(headerValue, 512);
    count++;
  }
  return sanitized;
}
export function hasRequestCredentials(request) {
  if (request.withCredentials === true || request.credentialsIncluded === true) return true;
  var requestHeaderKeys = Object.keys(request.requestHeaders ?? {});
  request = Object.keys(request.responseHeaders ?? {});
  return (
    requestHeaderKeys.some((item) =>
      /^(?:cookie2?|authorization|proxy-authorization)$/i.test(item.trim())
    ) || request.some((item) => /^set-cookie2?$/i.test(item.trim()))
  );
}
export function isUrlExplicitlyAllowed(url, allowedDomains, blockedDomains) {
  allowedDomains = (allowedDomains ?? []).filter((item) => item.trim() !== "*");
  return (
    allowedDomains.length > 0 && isUrlAllowedByDomainLists(url, allowedDomains, blockedDomains)
  );
}
export function isSensitiveCrossOriginUrl(url) {
  url = extractUrlDomain(url);
  return (
    url === "google.com" ||
    url.endsWith(".google.com") ||
    url === "googleusercontent.com" ||
    url.endsWith(".googleusercontent.com") ||
    (__S.dN?.isSensitiveCrossOriginHost(url) ?? false)
  );
}
export function isUrlAllowedByDomainLists(url, allowedDomains, blockedDomains) {
  url = unwrapAuthRedirectUrl((url || "").trim());
  if (
    !url ||
    url.toLowerCase() === "about:blank" ||
    url.toLowerCase().startsWith("chrome-error://")
  )
    return true;
  if (isSensitiveAuthOrPaymentUrl(url)) return false;
  if (allowedDomains === undefined) return true;
  try {
    var parsedUrl = new URL(url);
  } catch {
    return false;
  }
  url = parseNormalizedHost(parsedUrl.hostname);
  if (!url) return false;
  var loopbackPort = url.isLoopback ? getEffectiveUrlPort(parsedUrl) : "";
  if (url.isLoopback && !loopbackPort) return false;
  var host = url.host;
  parsedUrl = parsedUrl.pathname.replace(/^\/+/, "").split("/")[0] || "";
  var hostTarget =
    url.isLoopback || url.isIpv6 || host.includes(".") || !parsedUrl
      ? host
      : `${host}/${parsedUrl}`;
  parsedUrl = (rule) =>
    rule.kind === "wildcard"
      ? true
      : rule.port !== ""
        ? loopbackPort === rule.port &&
          (host === rule.baseHost || host.endsWith(`.${rule.baseHost}`))
        : loopbackPort !== ""
          ? host === rule.baseHost || host.endsWith(`.${rule.baseHost}`)
          : hostTarget === rule.target ||
            host === rule.target ||
            host.endsWith(`.${rule.target}`) ||
            hostTarget.startsWith(`${rule.target}/`);
  var blockedLoopbackHosts = [],
    blockedBaseHosts = [];
  for (let blockedRule of blockedDomains ?? [])
    if ((blockedDomains = parseDomainListRule(blockedRule)) && parsedUrl(blockedDomains))
      if (loopbackPort !== "" && blockedDomains.kind === "host" && blockedDomains.port === "")
        blockedLoopbackHosts.push(blockedDomains.baseHost);
      else {
        if (
          loopbackPort !== "" ||
          url.isIpv6 ||
          blockedDomains.kind !== "host" ||
          blockedDomains.port !== "" ||
          blockedDomains.target !== blockedDomains.baseHost ||
          (host !== blockedDomains.baseHost && !host.endsWith(`.${blockedDomains.baseHost}`))
        )
          return false;
        blockedBaseHosts.push(blockedDomains.baseHost);
      }
  for (let allowedRule of allowedDomains) {
    let domainListRule = parseDomainListRule(allowedRule);
    if (
      domainListRule &&
      parsedUrl(domainListRule) &&
      (!(blockedLoopbackHosts.length > 0) ||
        (domainListRule.kind === "host" &&
          domainListRule.port !== "" &&
          blockedLoopbackHosts.every(
            (item) =>
              domainListRule.baseHost === item || domainListRule.baseHost.endsWith(`.${item}`)
          ))) &&
      (!(blockedBaseHosts.length > 0) ||
        (domainListRule.kind === "host" &&
          domainListRule.port === "" &&
          domainListRule.target === domainListRule.baseHost &&
          blockedBaseHosts.every(
            (item) =>
              domainListRule.baseHost.endsWith(`.${item}`) ||
              (domainListRule.baseHost === item && host === item)
          )))
    )
      return true;
  }
  return false;
}
export function pickPreferredOrigin(fallbackUrl, preferredUrl) {
  preferredUrl = getHttpOrigin(preferredUrl);
  fallbackUrl = getHttpOrigin(fallbackUrl);
  return !preferredUrl || isLoopbackHttpUrl2(preferredUrl) || isPrivateNetworkUrl(preferredUrl)
    ? !fallbackUrl || isLoopbackHttpUrl2(fallbackUrl) || isPrivateNetworkUrl(fallbackUrl)
      ? preferredUrl && !isLoopbackHttpUrl2(preferredUrl)
        ? preferredUrl
        : fallbackUrl && !isLoopbackHttpUrl2(fallbackUrl)
          ? fallbackUrl
          : (fallbackUrl ?? preferredUrl)
      : fallbackUrl
    : preferredUrl;
}
export function getBrowserPoolKey(scopeId, tabId) {
  return `builtin-browser:${scopeId}:${tabId || "default"}`;
}
export function parseBrowserPoolKey(scopeId) {
  if (scopeId.startsWith("builtin-browser:")) {
    var tabId = scopeId.slice(16),
      colonIndex = tabId.indexOf(":");
    if (
      !(colonIndex <= 0) &&
      ((scopeId = tabId.slice(0, colonIndex)),
      (tabId = tabId.slice(colonIndex + 1)),
      scopeId && tabId)
    )
      return {
        scopeId: scopeId,
        tabId: tabId,
      };
  }
}
function fnv1aHexHash(input) {
  var hash = 2166136261;
  input = new TextEncoder().encode(input);
  for (let c = 0; c < input.length; c++) {
    hash ^= input[c];
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return hash.toString(16).padStart(8, "0");
}
export function buildDefaultAgentTabId(scopeId) {
  scopeId = (scopeId || "").trim();
  var lowerScopeId = scopeId.toLowerCase();
  if (!scopeId || lowerScopeId === "global" || lowerScopeId === "home") return "agent-tab-1";
  if (/^[0-9a-f]{8}-[0-9a-f]{4}/i.test(scopeId)) return `agent-tab-${lowerScopeId.slice(0, 8)}`;
  var bytes = new TextEncoder().encode(scopeId),
    sanitized = "";
  lowerScopeId = false;
  for (let f = 0; f < bytes.length; f++) {
    let byte = bytes[f];
    if (
      (byte >= 97 && byte <= 122) ||
      (byte >= 65 && byte <= 90) ||
      (byte >= 48 && byte <= 57) ||
      byte === 95 ||
      byte === 45
    ) {
      sanitized += String.fromCharCode(byte);
    } else {
      sanitized += "-";
      lowerScopeId = true;
    }
  }
  bytes = sanitized.replace(/^-+|-+$/g, "");
  if (!lowerScopeId && bytes === scopeId && bytes.length <= 20) return `agent-tab-${bytes}`;
  if (bytes.length > 12) {
    bytes = bytes.slice(0, 12).replace(/-+$/g, "");
  }
  return bytes
    ? `agent-tab-${bytes}-${fnv1aHexHash(scopeId)}`
    : `agent-tab-${fnv1aHexHash(scopeId)}`;
}
function redactUrlsInConsoleText(rawCollapsed, options) {
  return rawCollapsed.replace(CONSOLE_LOG_URL_REGEX, (matchedUrl) => {
    var url = matchedUrl;
    for (matchedUrl = ""; url.length > 0 && /[,.;:!?)}\]]$/.test(url);) {
      var lastChar = url[url.length - 1];
      if (lastChar === ")") {
        if ((url.match(/\)/g) ?? []).length <= (url.match(/\(/g) ?? []).length) break;
      } else if (
        lastChar === "]" &&
        (url.match(/\]/g) ?? []).length <= (url.match(/\[/g) ?? []).length
      )
        break;
      matchedUrl = lastChar + matchedUrl;
      url = url.slice(0, -1);
    }
    url = (lastChar = /^blob:/i.test(url)) ? url.slice(5) : url;
    if (
      /^file:\/\//i.test(url) ||
      !isUrlAllowedByDomainLists(url, options?.allowedDomains, options?.blockedDomains)
    )
      return `[redacted-url]${matchedUrl}`;
    var sanitizedUrl = url.split(/[?#]/, 1)[0] ?? "";
    try {
      let parsedUrl = new URL(url);
      parsedUrl.username = "";
      parsedUrl.password = "";
      parsedUrl.search = "";
      parsedUrl.hash = "";
      sanitizedUrl = `${parsedUrl.protocol}//${parsedUrl.host}${parsedUrl.pathname}`;
    } catch {
      sanitizedUrl = sanitizedUrl.replace(/:\/\/[^/\s@]+@/, "://");
    }
    return `${lastChar ? "blob:" : ""}${sanitizedUrl}${matchedUrl}`;
  });
}
export function formatConsoleErrorMessage(rawCollapsed, sourceLocation, options) {
  if ((rawCollapsed = redactUrlsInConsoleText(rawCollapsed, options))) {
    rawCollapsed = rawCollapsed.length > 600 ? `${rawCollapsed.slice(0, 600)}\u2026` : rawCollapsed;
    return `${JSON.stringify(rawCollapsed)}${sourceLocation}`;
  }
}
export function formatBrowserConsoleError(consoleEvent, text) {
  if (consoleEvent.level === 3 || consoleEvent.consoleLevel === "error") {
    var rawCollapsed = typeof consoleEvent.message === "string" ? consoleEvent.message : "";
    if (rawCollapsed && !rawCollapsed.startsWith("__AGY_BROWSER_SELECTION__")) {
      var sourceId = typeof consoleEvent.sourceId === "string" ? consoleEvent.sourceId.trim() : "",
        lowerSourceId = sourceId.toLowerCase();
      if (!(
        lowerSourceId.startsWith("node:electron/") ||
        lowerSourceId.startsWith("devtools://") ||
        lowerSourceId.startsWith("chrome-extension://")
      )) {
        rawCollapsed = rawCollapsed
          .slice(0, 2048)
          .replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g, "")
          .replace(/[\x00-\x1f\x7f\s]+/g, " ");
        for (lowerSourceId = 0; lowerSourceId < 4; lowerSourceId++) {
          let stripped = rawCollapsed.replace(CONSOLE_UNTRUSTED_TAG_REGEX, "");
          if (stripped === rawCollapsed) break;
          rawCollapsed = stripped;
        }
        if ((rawCollapsed = rawCollapsed.replace(/\s+/g, " ").trim())) {
          if (sourceId) {
            sourceId = (sourceId.split(/[?#]/, 1)[0] ?? "").replace(/:\/\/[^/\s@]+@/, "://");
            if (/^https?:\/\//i.test(sourceId))
              try {
                var sourceUrl = new URL(sourceId);
                sourceId = `${sourceUrl.origin}${sourceUrl.pathname}`;
              } catch {}
            sourceId = sourceId.replace(/[\x00-\x20\x7f"'<>()]+/g, "");
            sourceUrl =
              !sourceId ||
              sourceId.toLowerCase() === "about:blank" ||
              /^(?:blob:)?file:\/\//i.test(sourceId)
                ? ""
                : sourceId.length > 120
                  ? `${sourceId.slice(0, 120)}\u2026`
                  : sourceId;
          } else sourceUrl = "";
          consoleEvent = consoleEvent.lineNumber ?? consoleEvent.line;
          consoleEvent =
            typeof consoleEvent === "number" && Number.isFinite(consoleEvent) && consoleEvent > 0
              ? Math.floor(consoleEvent)
              : 0;
          consoleEvent = sourceUrl
            ? consoleEvent > 0
              ? ` (${sourceUrl}:${consoleEvent})`
              : ` (${sourceUrl})`
            : consoleEvent > 0
              ? ` (line ${consoleEvent})`
              : "";
          if ((text = formatConsoleErrorMessage(rawCollapsed, consoleEvent, text)))
            return {
              rawCollapsed: rawCollapsed,
              location: consoleEvent,
              text: text,
            };
        }
      }
    }
  }
}
export function createDownloadPermissionError(download) {
  var payload = {
    downloadId: download.id,
    url: download.url,
  };
  if (download.filename) {
    payload.filename = download.filename;
  }
  if (download.mimeType) {
    payload.mimeType = download.mimeType;
  }
  if (download.totalBytes !== undefined) {
    payload.totalBytes = download.totalBytes;
  }
  if (download.domain) {
    payload.domain = download.domain;
  }
  if (download.savePath) {
    payload.savePath = download.savePath;
  }
  if (download.urlChain?.length) {
    payload.urlChain = [...download.urlChain];
  }
  return {
    code: "DOWNLOAD_NEEDS_PERMISSION",
    message: JSON.stringify(payload),
  };
}
export function isDownloadChainAllowed(download, downloadAllowedDomains, downloadBlockedDomains) {
  if (!downloadAllowedDomains?.length || (download.urlChain?.length ?? 0) > 32) return false;
  download = [...(download.urlChain ?? []), download.url].filter((item) => item);
  return download.length === 0
    ? false
    : download.every((item) => {
        try {
          var parsedUrl = new URL(item);
          if (parsedUrl.protocol === "blob:") {
            parsedUrl = new URL(parsedUrl.pathname);
          }
        } catch {
          return false;
        }
        return (
          (parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:") &&
          !isSensitiveAuthOrPaymentUrl(parsedUrl.href) &&
          isUrlAllowedByDomainLists(parsedUrl.href, downloadAllowedDomains, downloadBlockedDomains)
        );
      });
}
export function extractHttpHost(url) {
  try {
    let parsedUrl = new URL((url || "").trim());
    if (parsedUrl.protocol === "blob:") {
      parsedUrl = new URL(parsedUrl.pathname);
    }
    return parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:" ? parsedUrl.host : "";
  } catch {
    return "";
  }
}
export function getElectronWebviewBridge() {
  var electronNative = globalThis,
    downloadDirBridge = electronNative.window ?? electronNative;
  electronNative = downloadDirBridge?.electronNative;
  var electronAPI = downloadDirBridge?.electronAPI;
  downloadDirBridge =
    typeof electronNative?.setWebviewDownloadDirectory === "function"
      ? electronNative
      : typeof electronAPI?.setWebviewDownloadDirectory === "function"
        ? electronAPI
        : undefined;
  var downloadProgressBridge =
      typeof electronNative?.onWebviewDownloadProgress === "function"
        ? electronNative
        : typeof electronAPI?.onWebviewDownloadProgress === "function"
          ? electronAPI
          : undefined,
    resolveDownloadBridge =
      typeof electronNative?.resolveWebviewDownload === "function"
        ? electronNative
        : typeof electronAPI?.resolveWebviewDownload === "function"
          ? electronAPI
          : undefined;
  electronNative =
    typeof electronNative?.setWebviewAgentControlled === "function"
      ? electronNative
      : typeof electronAPI?.setWebviewAgentControlled === "function"
        ? electronAPI
        : undefined;
  return {
    setWebviewAgentControlled: electronNative?.setWebviewAgentControlled
      ? electronNative.setWebviewAgentControlled.bind(electronNative)
      : undefined,
    setWebviewDownloadDirectory: downloadDirBridge?.setWebviewDownloadDirectory
      ? downloadDirBridge.setWebviewDownloadDirectory.bind(downloadDirBridge)
      : undefined,
    onWebviewDownloadProgress: downloadProgressBridge?.onWebviewDownloadProgress
      ? downloadProgressBridge.onWebviewDownloadProgress.bind(downloadProgressBridge)
      : undefined,
    resolveWebviewDownload: resolveDownloadBridge?.resolveWebviewDownload
      ? resolveDownloadBridge.resolveWebviewDownload.bind(resolveDownloadBridge)
      : undefined,
  };
}
export function normalizeBrowserUrl(url) {
  return (url = (url || "").trim())
    ? /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(url)
      ? url
      : url.startsWith("localhost") || /^\d{1,3}(\.\d{1,3}){3}(:\d+)?(\/|$)/.test(url)
        ? `http://${url}`
        : `https://${url}`
    : "https://www.google.com/";
}
export function __initModule() {
  ReactMarkdown = globalThis["react-markdown"];
  URI_SCHEME_REGEX2 = /^[A-Za-z][A-Za-z\d+.-]*:/;
  BUILTIN_PRODUCT_URI_SCHEMES = new Set(["sidecar", "conversation", "customization", "icon"]);
  INTERNAL_FILE_URI_SCHEMES = new Set(["ace", "capsule"]);
  BLOCKED_URI_SCHEMES = new Set(
    "afp applescript data disk disks file hcp ie.http javascript mk ms-help nntp res shell vbscript view-source vnd.ms.radio about blob filesystem plugin ms-msdt search-ms search ms-officecmd ms-cxh ms-cxh-full ms-appinstaller smb ms-word ms-excel ms-powerpoint ms-visio ms-access ms-project ms-publisher ms-spd ms-infopath".split(
      " "
    )
  );
  defaultMarkdownUrlTransform = createMarkdownUrlTransform();
  INLINE_CODE_PLACEHOLDER_REGEX = /\uE0C0(\d+)\uE0C1/g;
  useOpenUrlHandlers = () => {
    var context = React.useContext(AgentServiceContext),
      openUrlInAgyBrowser = React.useContext(CortexStepHandlerContext),
      openLinkTarget = openUrlInAgyBrowser?.openLinkTarget,
      windowNavFeature = useFeatureManager().get("windowNavigationFeature"),
      browserToolsEnabled = isBrowserToolsEnabled(openUrlInAgyBrowser),
      openExternal = React.useCallback(
        (url) => {
          nextLinkOpenGeneration();
          if (windowNavFeature) {
            windowNavFeature.openExternalUrl(url);
          } else {
            openUrlInNewTab(url);
          }
        },
        [windowNavFeature]
      ),
      openUrlInSystemBrowser = React.useCallback(
        (url) => {
          var linkType = classifyLinkTarget(url);
          if (linkType === "web") {
            openExternal(url);
          } else {
            if (openLinkTarget !== undefined) {
              openLinkTarget(url);
            } else {
              if (linkType === "external" && /^mailto:/i.test(url)) {
                openExternal(url);
              }
            }
          }
        },
        [openExternal, openLinkTarget]
      );
    openUrlInAgyBrowser = React.useCallback(
      async (url) => {
        if (classifyLinkTarget(url) === "web" && browserToolsEnabled && context?.openUrl) {
          nextLinkOpenGeneration();
          await context.openUrl(url);
        } else {
          openUrlInSystemBrowser(url);
        }
      },
      [context, browserToolsEnabled, openUrlInSystemBrowser]
    );
    return {
      openUrlInSystemBrowser: openUrlInSystemBrowser,
      openUrlInAgyBrowser: openUrlInAgyBrowser,
    };
  };
  AgentWindowConfigContext = React.createContext(null);
  AgentWindowConfigProvider = ({ children: children, config: config }) => (
    <AgentWindowConfigContext.Provider value={config}>{children}</AgentWindowConfigContext.Provider>
  );
  AuthBroadcastSync = class {
    constructor(callbacks, analyticsService) {
      this.callbacks = callbacks;
      this.analyticsService = analyticsService;
      this.channel = null;
      this.initialize();
    }
    initialize() {
      if (typeof BroadcastChannel !== "undefined")
        try {
          this.channel = new BroadcastChannel("jetski_ls_auth_channel");
          this.channel.onmessage = (event) => {
            if ((event = event.data) && typeof event === "object")
              if (event.type === "SIGN_OUT") this.callbacks.onSignOut();
              else if (event.type === "SIGN_IN" && event.payload)
                this.callbacks.onSignIn(event.payload);
          };
        } catch (error) {
          this.recordError(uiErrorIds.AUTH_BROADCAST_FAILED, error);
        }
    }
    broadcastSignOut() {
      postAuthBroadcastMessage(this, {
        type: "SIGN_OUT",
        timestamp: Date.now(),
      });
    }
    broadcastSignIn(payload) {
      postAuthBroadcastMessage(this, {
        type: "SIGN_IN",
        timestamp: Date.now(),
        payload: payload,
      });
    }
    recordError(errorId, error) {
      if (this.analyticsService)
        try {
          let errorMessage =
              error instanceof Error
                ? error.message
                : typeof error === "string"
                  ? error
                  : String(error),
            errorStack = error instanceof Error ? error.stack || "" : "";
          this.analyticsService.logObservabilityData({
            type: `ui_client_${errorId}`,
            nonSensitiveData: {
              isDev: String(isDev),
              timestampUnixMs: String(Date.now()),
            },
            sensitiveData: {
              errorMessage: errorMessage,
              errorStack: errorStack,
            },
          });
        } catch {}
    }
    dispose() {
      try {
        this.channel?.close();
      } catch {}
      this.channel = null;
    }
  };
  snapshot2 = {
    active: false,
    authUrl: "",
    mode: "none",
  };
  LoginSessionTracker = class {
    constructor(lsClient) {
      this.lsClient = lsClient;
      this.currentId = 0;
      this.pollingId = this.loginRpcId = null;
      this.mutationEpoch = 0;
      this.snapshot = snapshot2;
      this.emitter = new Emitter3();
      this.onDidChange = (listener) => {
        listener = this.emitter.event(listener);
        if (this.isLoginRpcInFlight && this.pollingId !== this.loginRpcId) {
          this.poll(this.loginRpcId);
        }
        return listener;
      };
    }
    get id() {
      return this.currentId;
    }
    get isLoginRpcInFlight() {
      return this.loginRpcId !== null && this.loginRpcId === this.currentId;
    }
    getSnapshot() {
      return this.snapshot;
    }
    start(onSuperseded) {
      invokeOnSuperseded(this);
      this.onSuperseded = onSuperseded;
      this.currentId++;
      this.loginRpcId = onSuperseded = this.currentId;
      this.setSnapshot(snapshot2);
      this.poll(onSuperseded);
      return onSuperseded;
    }
    finish(sessionId) {
      if (this.loginRpcId === sessionId) {
        this.loginRpcId = null;
      }
      if (this.currentId === sessionId) {
        this.setSnapshot(snapshot2);
      }
    }
    dispose() {
      resetAuthSessionTracker(this);
      this.emitter.dispose();
    }
    setSnapshot(snapshot2) {
      var snapshot = this.snapshot;
      if (
        snapshot.active !== snapshot2.active ||
        snapshot.authUrl !== snapshot2.authUrl ||
        snapshot.mode !== snapshot2.mode
      ) {
        this.snapshot = snapshot2;
        this.emitter.fire(snapshot2);
      }
    }
    async poll(pollingId) {
      if (this.emitter._listeners.size > 0 && this.pollingId !== pollingId) {
        this.pollingId = pollingId;
        try {
          let delayMs = 50;
          for (; isLoginSessionPollActive(this, pollingId);) {
            await new Promise((resolve) => {
              setTimeout(resolve, delayMs);
            });
            if (!isLoginSessionPollActive(this, pollingId)) break;
            if (!(await pollLoginSessionOnce(this, pollingId))) break;
            delayMs = Math.min(delayMs * 2, 1e3);
          }
        } finally {
          undefined;
          if (this.pollingId === pollingId) {
            this.pollingId = null;
          }
        }
      }
    }
  };
  LOGIN_WAIT_METRIC_MINUTES = [6, 15];
  StartupAuthTracker = class {
    constructor(analyticsService) {
      this.analyticsService = analyticsService;
      this.startMs = performance.now();
      this.attempts = 0;
      this.hasToken = "unknown";
      this.lastErrorCode = "none";
      this.finished = false;
    }
    finish(authState) {
      if (!this.finished) {
        this.finished = true;
        logAuthLoginEvent(
          this.analyticsService,
          analyticsEvents.AUTH_STARTUP_RESULT,
          {
            outcome: getStartupAuthOutcome(this, authState),
            has_token: this.hasToken,
            attempts: String(this.attempts),
            last_error_code: this.lastErrorCode,
          },
          Math.round(performance.now() - this.startMs)
        );
      }
    }
  };
  AuthLoginFlowTracker = class {
    constructor(analyticsService, flow) {
      this.analyticsService = analyticsService;
      this.flow = flow;
      this.startMs = 0;
      this.JSC$9741_timers = [];
      this.settled = false;
    }
    start() {
      this.startMs = performance.now();
      this.record(analyticsEvents.AUTH_LOGIN_SPINNER_SHOWN, {});
      this.JSC$9741_timers = LOGIN_WAIT_METRIC_MINUTES.map((item) =>
        setTimeout(() => {
          this.record(analyticsEvents.AUTH_LOGIN_STILL_WAITING, {
            waited_minutes: String(item),
          });
        }, item * 6e4)
      );
    }
    settle(result) {
      if (!this.settled) {
        this.settled = true;
        for (let timer of this.JSC$9741_timers) clearTimeout(timer);
        this.record(
          analyticsEvents.AUTH_LOGIN_SETTLED,
          formatLoginSettledExtra(result),
          Math.round(performance.now() - this.startMs)
        );
      }
    }
    record(eventName, extra, durationMs) {
      logAuthLoginEvent(
        this.analyticsService,
        eventName,
        {
          flow: this.flow,
          ...extra,
        },
        durationMs
      );
    }
  };
  NETWORK_ERROR_SUBSTRINGS =
    "no such host;dial tcp;connection refused;i/o timeout;network is unreachable;network is down;no route to host;operation timed out;connection timed out;connection reset by peer;broken pipe;software caused connection abort;context deadline exceeded;client.timeout exceeded;timeout awaiting response headers;http2: client connection;tls handshake timeout;wsarecv;wsasend".split(
      ";"
    );
  LsAuthService = class {
    constructor(_lsClient, _onAuthStateChange, analyticsService) {
      var isExtensionView = getIsExtensionView();
      this._lsClient = _lsClient;
      this.isExtensionView = isExtensionView;
      this._onAuthStateChange = _onAuthStateChange;
      this.analyticsService = analyticsService;
      this._authState = {
        state: "uninitialized",
        context: context,
      };
      this._onDidRequestLoginFlow = new Emitter3();
      this.isBootstrappingFromUninitialized = this.isLoggingOut = false;
      this.broadcastChannel = null;
      this.onDidRequestLoginFlow = this._onDidRequestLoginFlow.event;
      this.handleWindowFocusOrVisibility = () => {
        if (typeof document === "undefined" || document.visibilityState !== "hidden") {
          var _authState = this._authState,
            context = _authState.context;
          if (
            _authState.state === "loginError" &&
            (context.verificationUrl || context.ineligibleMessage || context.appealUrl)
          ) {
            this.checkCurrentAuthStatus();
          }
        }
      };
      this.sessionTracker = new LoginSessionTracker(this._lsClient);
      this.startupAuth = new StartupAuthTracker(this.analyticsService);
      this.onDidChangeLoginSession = this.sessionTracker.onDidChange;
      this._authActor = createActor(machine);
      this._authActor.subscribe((snapshot) => {
        var state = snapshot.value,
          context = snapshot.context;
        if (snapshot.matches("authenticating")) {
          context = snapshot.children?.authenticatingActor?.getSnapshot();
          state = context?.value;
          state = state === "success" ? "signedIn" : state === "failure" ? "signedOut" : state;
          context = context?.context;
        }
        if (!(this.isBootstrappingFromUninitialized && state === "validatingLogin")) {
          snapshot = this._authState;
          if (!(snapshot.state === state && snapshot.context === context)) {
            this.setAuthState({
              state: state,
              context: context,
            });
          }
        }
      });
      this._authActor.start();
      if (this.isExtensionView) {
        this.broadcastChannel = new AuthBroadcastSync(
          {
            onSignOut: () => {
              resetAuthSessionTracker(this.sessionTracker);
              if (this._authState.state !== "signedOut") {
                performAuthSignOut(
                  this,
                  {
                    trigger: "broadcast",
                  },
                  false
                );
              }
            },
            onSignIn: (signInInfo) => {
              resetAuthSessionTracker(this.sessionTracker);
              this._authActor.send({
                type: "AUTH_SUCCESS",
                tokenInfo: {
                  accessToken: "",
                },
                scopes: signInInfo.grantedScopes ?? [],
                isGcpTos: signInInfo.isGcpTos,
                project: signInInfo.project,
                location: signInInfo.location,
                authMode: signInInfo.authMode,
                selectedLicense: signInInfo.selectedLicense,
              });
            },
          },
          this.analyticsService
        );
      }
      if (typeof window !== "undefined") {
        window.addEventListener("focus", this.handleWindowFocusOrVisibility);
      }
      if (typeof document !== "undefined") {
        document.addEventListener("visibilitychange", this.handleWindowFocusOrVisibility);
      }
    }
    recordError(errorId, error) {
      if (this.analyticsService)
        try {
          let errorMessage =
              error instanceof Error
                ? error.message
                : typeof error === "string"
                  ? error
                  : String(error),
            errorStack = error instanceof Error ? error.stack || "" : "";
          this.analyticsService.logObservabilityData({
            type: `ui_client_${errorId}`,
            nonSensitiveData: {
              isDev: String(isDev),
              timestampUnixMs: String(Date.now()),
            },
            sensitiveData: {
              errorMessage: errorMessage,
              errorStack: errorStack,
            },
          });
        } catch {}
    }
    setAuthState(_authState) {
      if (this._authState.state === "uninitialized" && _authState.state !== "uninitialized") {
        this.startupAuth.finish(_authState.state);
      }
      this._authState = _authState;
      this._onAuthStateChange(_authState);
    }
    async initialize() {
      await validateAuthStatus(this, 4);
    }
    getLoginSessionSnapshot() {
      return this.sessionTracker.getSnapshot();
    }
    async loginWithRedirect(options) {
      let value = this._authActor.getSnapshot().value,
        authLoginFlowTracker = new AuthLoginFlowTracker(
          this.analyticsService,
          value === "signedIn"
            ? "re_sign_in"
            : options.wifLoginInfo
              ? "wif"
              : options.isGcpTos
                ? "gcp"
                : "personal"
        ),
        sessionId = this.sessionTracker.start(() => {
          authLoginFlowTracker.settle({
            kind: "superseded",
          });
        });
      authLoginFlowTracker.start();
      if (value === "signedIn") {
        this._authActor.send({
          type: "RE_SIGN_IN",
        });
      } else {
        this._authActor.send(
          options.isGcpTos
            ? {
                type: "GCP_SIGN_IN",
              }
            : {
                type: "SIGN_IN",
              }
        );
      }
      try {
        let loginResponse = await this._lsClient.login({
          isGcpTos: options.isGcpTos,
          additionalScopes: options.additionalScopes,
          enableBusinessLogin: options.enableBusinessLogin,
          wifLoginInfo: options.wifLoginInfo
            ? {
                providerName: options.wifLoginInfo.providerName,
              }
            : undefined,
        });
        clearLoginRpcId(this.sessionTracker, sessionId);
        if (this.sessionTracker.id === sessionId) {
          var authResult = loginResponse.authResult;
          authLoginFlowTracker.settle(
            authResult?.hasValidAuth
              ? {
                  kind: "success",
                }
              : {
                  kind: "auth_error",
                  failureCase: authResult?.failureDetails?.case,
                }
          );
          if (authResult?.hasValidAuth) {
            let signInInfo = {
              isGcpTos: authResult.isGcpTos ?? false,
              project: authResult.projectId ?? "",
              location: authResult.location ?? "",
              grantedScopes: authResult.grantedScopes ?? [],
              authMode: authResult.authMode,
            };
            this._authActor.send({
              type: "AUTH_SUCCESS",
              tokenInfo: {
                accessToken: "",
              },
              scopes: signInInfo.grantedScopes,
              isGcpTos: signInInfo.isGcpTos,
              project: signInInfo.project,
              location: signInInfo.location,
              authMode: signInInfo.authMode,
            });
            this.broadcastChannel?.broadcastSignIn(signInInfo);
          } else
            handleAuthFailureResult(
              this,
              {
                trigger: "user",
              },
              authResult
            );
        }
      } catch (error) {
        undefined;
        if (this.sessionTracker.id === sessionId) {
          authLoginFlowTracker.settle({
            kind: "rpc_error",
            error: error,
          });
          this._authActor.send({
            type: "SET_ERROR",
            message: formatErrorMessage(error),
          });
        }
      } finally {
        this.sessionTracker.finish(sessionId);
      }
    }
    async cancelLogin() {
      if (this.sessionTracker.isLoginRpcInFlight) {
        resetAuthSessionTracker(this.sessionTracker);
        this._authActor.send({
          type: "SIGN_OUT",
        });
        try {
          await this._lsClient.cancelLogin({});
        } catch (error) {
          undefined;
          if (!(error instanceof ConnectError && error.code === 12)) {
            this.recordError(uiErrorIds.AUTH_CANCEL_LOGIN_FAILED, error);
          }
        }
      } else this.navigateToPreviousAuthScreen();
    }
    async switchLoginToAuthCode(a = true) {
      if (this._authState.state !== "validatingLogin") return this.sessionTracker.getSnapshot();
      let { snapshot: snapshot, error: error } = await switchSessionToAuthCode(
        this.sessionTracker,
        a
      );
      if (error !== undefined) {
        this.recordError(uiErrorIds.AUTH_STATUS_VALIDATION_FAILED, error);
      }
      return snapshot;
    }
    async submitLoginAuthCode(code) {
      if (typeof this._lsClient.submitLoginAuthCode !== "function")
        return {
          accepted: false,
          retryError: "Authorization code sign-in is unavailable in this version.",
        };
      try {
        let response = await this._lsClient.submitLoginAuthCode({
          code: code,
        });
        return {
          accepted: !!response.accepted,
          retryError: response.retryError || undefined,
        };
      } catch (error) {
        undefined;
        return {
          accepted: false,
          retryError: formatErrorMessage(error),
        };
      }
    }
    async showLoginFlow() {
      this._onDidRequestLoginFlow.fire();
    }
    async logout() {
      this.isLoggingOut = true;
      let sessionId = resetAuthSessionTracker(this.sessionTracker);
      try {
        await this._lsClient.authLogout({});
      } catch (error) {
        undefined;
        this.recordError(uiErrorIds.AUTH_LOGOUT_FAILED, error);
      } finally {
        let isCurrentSession = this.sessionTracker.id === sessionId;
        performAuthSignOut(
          this,
          {
            trigger: "user",
          },
          true
        );
        if (isCurrentSession) {
          this.isLoggingOut = false;
        }
      }
    }
    async submitProject(project, projectLocation) {
      this._authActor.send({
        type: "SUBMIT_PROJECT",
        project: project,
        location: projectLocation,
      });
      try {
        let authResult = (
          await this._lsClient.validateProject({
            projectId: project,
            location: projectLocation,
          })
        ).authResult;
        if (authResult?.hasValidAuth) {
          let signInInfo = {
            isGcpTos: true,
            project: authResult.projectId,
            location: authResult.location,
            grantedScopes: authResult.grantedScopes ?? [],
            authMode: authResult.authMode,
          };
          this._authActor.send({
            type: "AUTH_SUCCESS",
            tokenInfo: {
              accessToken: "",
            },
            scopes: signInInfo.grantedScopes,
            isGcpTos: true,
            project: signInInfo.project,
            location: signInInfo.location,
            authMode: signInInfo.authMode,
          });
          this.broadcastChannel?.broadcastSignIn(signInInfo);
        } else if (authResult?.failureDetails?.case === "projectRequired")
          this._authActor.send({
            type: "SHOW_PROJECT_PICKER",
            showProjectError: true,
          });
        else
          handleAuthFailureResult(
            this,
            {
              trigger: "user",
            },
            authResult
          );
      } catch (error) {
        undefined;
        this._authActor.send({
          type: "SET_ERROR",
          message: formatErrorMessage(error),
        });
      }
    }
    async inspectAutoAssign(projectId, projectLocation) {
      let response = await this._lsClient.selfAssignLicense({
          projectId: projectId,
          location: projectLocation,
        }),
        license = response.license;
      return {
        assigned: response.assigned ?? false,
        license: license
          ? {
              userTier: license.userTier,
              tierDisplayName: license.tierDisplayName,
              projectId: license.projectId,
              location: license.location,
            }
          : undefined,
        errorMessage: response.errorMessage || undefined,
      };
    }
    retryAuth() {
      var wasNotSignedIn = this._authState.state !== "signedIn";
      resetAuthSessionTracker(this.sessionTracker);
      this._authActor.send({
        type: "RETRY",
      });
      if (wasNotSignedIn) {
        this._lsClient.authLogout({}).catch((error) => {
          this.recordError(uiErrorIds.AUTH_LOGOUT_FAILED, error);
        });
      }
    }
    navigateToPreviousAuthScreen() {
      if (
        this._authActor.getSnapshot().matches({
          authenticating: "enterprise",
        }) ||
        this._authState.context.isGcpTos
      ) {
        let state = this._authState.state;
        resetAuthSessionTracker(this.sessionTracker);
        this._authActor.send({
          type: "NAVIGATE_PREVIOUS_AUTH_SCREEN",
        });
        if (state !== "signedIn" && this._authState.state === "signedOut") {
          this._lsClient.authLogout({}).catch((error) => {
            this.recordError(uiErrorIds.AUTH_LOGOUT_FAILED, error);
          });
        }
      } else this.retryAuth();
    }
    async checkCurrentAuthStatus() {
      await validateAuthStatus(this);
    }
    async signOutIfServerHasNoCredential() {
      if (!this.isLoggingOut && this._authState.state === "signedIn") {
        var id = this.sessionTracker.id;
        try {
          let {
            hasToken: hasToken,
            isGcpTos: isGcpTos,
            projectId: projectId,
          } = await this._lsClient.hasAuthToken({});
          if (!(
            this.isLoggingOut ||
            this.sessionTracker.id !== id ||
            this._authState.state !== "signedIn"
          )) {
            if (hasToken) {
              if (isGcpTos && !projectId && this._authState.context.authMode !== 5) {
                await validateAuthStatus(this);
              }
            } else {
              performAuthSignOut(
                this,
                {
                  trigger: "validate_no_token",
                },
                false
              );
            }
          }
        } catch (error) {
          undefined;
          if (this.sessionTracker.id === id) {
            this.recordError(uiErrorIds.AUTH_STATUS_VALIDATION_FAILED, error);
          }
        }
      }
    }
    async getAvailableLicenses() {
      try {
        return ((await this._lsClient.listLicenses({})).licenses || []).map((item) => ({
          userTier: item.userTier,
          tierDisplayName: item.tierDisplayName,
          projectId: item.projectId,
          location: item.location,
        }));
      } catch (error) {
        undefined;
        this.recordError(uiErrorIds.USER_SETTINGS_FETCH_FAILED, error);
        return [];
      }
    }
    async searchGcpProjects(options) {
      try {
        let response = await this._lsClient.searchGcpProjects({
          query: options?.query ?? "",
          pageSize: options?.pageSize ?? 100,
          pageToken: options?.pageToken ?? "",
          forceRefresh: options?.forceRefresh ?? false,
        });
        return {
          projects: (response.projects || []).map((item) => ({
            projectId: item.projectId,
            displayName: item.displayName,
          })),
          nextPageToken: response.nextPageToken || "",
        };
      } catch (error) {
        undefined;
        this.recordError(uiErrorIds.GCP_PROJECT_SEARCH_FAILED, error);
        throw error;
      }
    }
    async refreshUserStatus() {
      try {
        let userStatus = (await this._lsClient.getUserStatus({})).userStatus;
        if (userStatus)
          return {
            settings: {
              telemetryEnabled: !userStatus.disableTelemetry,
              userDataCollectionForceDisabled: userStatus.userDataCollectionForceDisabled,
              marketingEmailsEnabled: false,
            },
            userTier: userStatus.userTier,
          };
      } catch (error) {
        undefined;
        this.recordError(uiErrorIds.USER_SETTINGS_FETCH_FAILED, error);
      }
    }
    async selectLicense(userTier, projectId, projectLocation, tierDisplayName) {
      this._authActor.send({
        type: "SUBMIT_LICENSE",
        userTier: userTier,
        project: projectId,
        location: projectLocation,
      });
      try {
        let authResult = (
          await this._lsClient.selectLicense({
            userTier: userTier,
            projectId: projectId,
            location: projectLocation,
            tierDisplayName: tierDisplayName,
          })
        ).authResult;
        if (authResult?.hasValidAuth) {
          let signInInfo = {
            isGcpTos: true,
            project: authResult.projectId,
            location: authResult.location,
            grantedScopes: authResult.grantedScopes ?? [],
            authMode: authResult.authMode,
            selectedLicense: {
              userTier: userTier,
              tierDisplayName: tierDisplayName ?? "",
              projectId: projectId,
              location: projectLocation,
            },
          };
          this._authActor.send({
            type: "AUTH_SUCCESS",
            tokenInfo: {
              accessToken: "",
            },
            scopes: signInInfo.grantedScopes,
            isGcpTos: true,
            project: signInInfo.project,
            location: signInInfo.location,
            authMode: signInInfo.authMode,
            selectedLicense: signInInfo.selectedLicense,
          });
          this.broadcastChannel?.broadcastSignIn(signInInfo);
        } else if (authResult?.failureDetails?.case === "licenseRequired")
          this._authActor.send({
            type: "SHOW_LICENSE_PICKER",
          });
        else
          handleAuthFailureResult(
            this,
            {
              trigger: "user",
            },
            authResult
          );
      } catch (error) {
        undefined;
        this._authActor.send({
          type: "SET_ERROR",
          message: formatErrorMessage(error),
        });
      }
    }
    async selectPaygo(project, projectLocation) {
      await this.submitProject(project, projectLocation);
    }
    dispose() {
      if (typeof window !== "undefined") {
        window.removeEventListener("focus", this.handleWindowFocusOrVisibility);
      }
      if (typeof document !== "undefined") {
        document.removeEventListener("visibilitychange", this.handleWindowFocusOrVisibility);
      }
      if (this.broadcastChannel) {
        this.broadcastChannel.dispose();
        this.broadcastChannel = null;
      }
      this._authActor.stop();
      this._onDidRequestLoginFlow.dispose();
      this.sessionTracker.dispose();
    }
  };
  useLogEvent = () => {
    var analyticsService = useAnalyticsService(),
      featureManager = useFeatureManager(),
      runtimeEnvironment = featureManager.runtimeEnvironment,
      getLabsCustomFlags = featureManager.labs?.getLabsCustomFlags,
      enabledLabsFeatures = React.useMemo(() => {
        if (!getLabsCustomFlags) return [];
        var labsCustomFlags = getLabsCustomFlags();
        return (runtimeEnvironment?.customFlags ?? []).filter((item) => labsCustomFlags.has(item));
      }, [getLabsCustomFlags, runtimeEnvironment]),
      project_4k_mode = runtimeEnvironment?.customFlags?.includes("project-4k")
        ? "project4k"
        : "default",
      environmentType = (featureManager = featureManager.get("environmentFeature")?.useEnvStatus())
        ? featureManager.isCapsule
          ? "capsule"
          : "cloudtop"
        : undefined,
      identityType = "unknown";
    if (featureManager?.identity) {
      identityType = featureManager.identity.startsWith("corpagent-")
        ? "CORPAGENT"
        : featureManager.identity.startsWith("sharedagent-") ||
            featureManager.identity.startsWith("groupagent-")
          ? "SHAREDAGENT"
          : "HUMAN";
    } else {
      if (featureManager) {
        identityType = "HUMAN";
      }
    }
    return {
      logEvent: React.useCallback(
        (eventName, eventData) => {
          analyticsService.fireEvent(eventName, {
            ...eventData,
            extra: {
              ...eventData?.extra,
              mode: "agentManager",
              project_4k_mode: project_4k_mode,
            },
            runtimeEnvironment: {
              ...runtimeEnvironment,
              environmentType: environmentType,
              identityType: identityType,
            },
            enabledLabsFeatures: enabledLabsFeatures,
          });
        },
        [
          analyticsService,
          enabledLabsFeatures,
          project_4k_mode,
          runtimeEnvironment,
          environmentType,
          identityType,
        ]
      ),
    };
  };
  useLogObservabilityData = () => {
    var analyticsService = useAnalyticsService();
    return React.useCallback(
      (observabilityData) => {
        analyticsService.logObservabilityData(observabilityData);
      },
      [analyticsService]
    );
  };
  useLogClickEvent = () => {
    var { logEvent: logEvent } = useLogEvent();
    return React.useCallback(
      (eventName, ui_location, eventData) => {
        logEvent(eventName, {
          extra: {
            ui_location: ui_location,
            trigger_type: "click",
            ...eventData?.extra,
          },
        });
      },
      [logEvent]
    );
  };
  useLogShortcutEvent = () => {
    var { logEvent: logEvent } = useLogEvent();
    return React.useCallback(
      (eventName, ui_location, eventData) => {
        logEvent(eventName, {
          extra: {
            ui_location: ui_location,
            trigger_type: "shortcut",
            ...eventData?.extra,
          },
        });
      },
      [logEvent]
    );
  };
  useLogPaletteEvent = () => {
    var { logEvent: logEvent } = useLogEvent();
    return React.useCallback(
      (eventName, ui_location, eventData) => {
        logEvent(eventName, {
          extra: {
            ui_location: ui_location,
            trigger_type: "palette",
            ...eventData?.extra,
          },
        });
      },
      [logEvent]
    );
  };
  useLogDragEvent = () => {
    var { logEvent: logEvent } = useLogEvent();
    return React.useCallback(
      (eventName, ui_location, eventData) => {
        logEvent(eventName, {
          extra: {
            ui_location: ui_location,
            trigger_type: "drag",
            ...eventData?.extra,
          },
        });
      },
      [logEvent]
    );
  };
  SkillScopeTooltipContent = ({
    name: name,
    description: description,
    path: path,
    openUri: openUri,
  }) => {
    var fileUri = React.useMemo(() => (path ? createFileUri(path).toString() : undefined), [path]),
      handleClick = React.useCallback(
        (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (fileUri && openUri) {
            openUri(fileUri, event);
          }
        },
        [fileUri, openUri]
      );
    return (
      <VerticalScrollFade className="gap-0.5 max-w-full">
        <div className="flex items-center gap-1">
          <span className="text-sm font-semibold text-foreground truncate min-w-0">{name}</span>
          {fileUri && openUri && (
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={handleClick}
              aria-label={`Open ${name} skill`}
              tooltip={`Open ${name} skill`}
            >
              <SymbolIcon name="open_in_new" size={14} className="stroke-1 shrink-0" />
            </Button>
          )}
        </div>
        {description && (
          <div className="text-sm text-secondary-foreground break-words leading-normal">
            <ReactMarkdown.default
              components={{
                a: ({ children: children }) => <>{children}</>,
                p: ({ children: children }) => <p className="my-1">{children}</p>,
              }}
            >
              {description}
            </ReactMarkdown.default>
          </div>
        )}
      </VerticalScrollFade>
    );
  };
  WorkflowScopePill = ({ workflow: workflow, openWorkflow: openWorkflow, tooltip: tooltip }) => {
    var uri = workflow.uri,
      iconOverride = (
        <SymbolIcon
          name="description"
          className="h-4 w-4 stroke-1 text-muted-foreground"
          size={16}
        />
      );
    return uri ? (
      <IconPill
        fileUri={uri}
        openUri={openWorkflow}
        iconOverride={iconOverride}
        contentOverride={workflow.title}
        tooltip={tooltip}
      />
    ) : (
      <IconPill
        fileUri={`recipe:${workflow.recipeId}`}
        iconOverride={iconOverride}
        contentOverride={workflow.title}
        draggable={false}
        tooltip={tooltip}
      />
    );
  };
  ScopeItemMetadataContext = React.createContext({});
  fileContentCache = new Map();
  inFlightResourceLoads = new Map();
  weakSet6 = new WeakSet();
  resourceLoadLimiter = new Limiter();
  RESOURCE_LOAD_RETRY_DELAYS_MS = [250, 750];
  pendingReadRetryWaitCancels = new Set();
  vmNotRunningRetryCallbacks = new Map();
  INITIAL_FILE_CHANGE_NONCE = {
    nonce: 0,
    userInitiated: false,
  };
  SVG_FIXED_SIZE_ATTR_REGEX =
    /\s(?:width|height)\s*=\s*["']?\s*\d+(?:\.\d+)?\s*(?:px|pt|pc|cm|mm|in|q|em|ex|ch|rem)?\s*["']/i;
  SVG_VIEWBOX_ATTR_REGEX = /\sviewBox\s*=/i;
  SVG_ROOT_OPEN_TAG_REGEX =
    /^\uFEFF?(?:\s+|<\?[\s\S]*?\?>|\x3c!--[\s\S]*?--\x3e|<!DOCTYPE[^>]*>)*(<svg\b[^>]*>)/i;
  selectionOverrideRegistry = new Map();
  scrollToQuoteCallbacks = new WeakMap();
  GoogleDriveFileIcon = ({ mimeType: mimeType, url: url, size = 16, className: className }) => {
    var iconKind = "drive";
    if (mimeType) {
      iconKind = getDriveIconKindFromMime(mimeType);
    } else {
      if (url) {
        iconKind = url.includes("docs.google.com/document")
          ? "document"
          : url.includes("docs.google.com/spreadsheets")
            ? "spreadsheet"
            : url.includes("docs.google.com/presentation")
              ? "presentation"
              : url.includes("drive.google.com/drive/folders")
                ? "folder"
                : "drive";
      }
    }
    switch (iconKind) {
      case "document":
        return <LogoComponent size={size} className={className} />;
      case "spreadsheet":
        return <LogoComponent2 size={size} className={className} />;
      case "presentation":
        return <LogoComponent3 size={size} className={className} />;
      case "folder":
        return <SymbolIcon name="folder" size={size} className={className} />;
      default:
        return <LogoComponent5 size={size} className={className} />;
    }
  };
  ContextScopeItemPillInner = ({
    item: scopeItem,
    openUri: openUri,
    artifactsDir: artifactsDir,
    openWorkflow: openWorkflow,
    openConversation: openConversation,
    className: className,
    loading: loading,
  }) => {
    var description = useFeatureManager().get("dynamicContextCategories"),
      contentOverride = useFeatureManager().get("terminalContextPill"),
      tooltip = scopeItem?.scopeItem,
      iconUri = React.useContext(ScopeItemMetadataContext),
      url = (contentOverride, name, fileUri, tooltip) => (
        <IconPill
          className={className}
          fileUri={fileUri}
          draggable={false}
          iconOverride={
            typeof name === "string" ? (
              <SymbolIcon name={name} size={16} className="stroke-1 text-muted-foreground" />
            ) : (
              name
            )
          }
          contentOverride={contentOverride}
          tooltip={tooltip}
        />
      );
    switch (tooltip?.case) {
      case "dynamicContext":
        contentOverride = tooltip.value.providerLabel;
        iconUri = tooltip.value.itemValue;
        var fileUri = tooltip.value.itemLabel;
        artifactsDir = tooltip.value.uri;
        openWorkflow = tooltip.value.iconUri;
        tooltip = tooltip.value.description;
        return loading ? (
          <IconPill
            className={className}
            fileUri={
              artifactsDir || `ai-context-provider://${contentOverride ?? ""}/${iconUri ?? ""}`
            }
            draggable={false}
            contentOverride={"Resolving link\u2026"}
            iconOverride={<LoadingSpinner size={14} className="h-3.5 w-3.5" />}
          />
        ) : (loading = description?.getProvider(contentOverride)) ||
          fileUri ||
          artifactsDir ||
          openWorkflow ||
          iconUri ? (
          ((url = fileUri || iconUri || contentOverride || artifactsDir || "context"),
          (description =
            artifactsDir || `ai-context-provider://${contentOverride ?? ""}/${iconUri || url}`),
          (contentOverride = url.split("\n")[0].trim()),
          (iconUri =
            openWorkflow ||
            loading?.categoryIconUri ||
            getGoogleProductIconUri(artifactsDir || iconUri)),
          (url = tooltip ? `${url} (${tooltip})` : url),
          (
            <IconPill
              className={joinClassNames("max-w-xs min-w-0", className)}
              fileUri={description}
              openUri={openUri}
              scopeItem={scopeItem}
              iconOverride={renderIconFromUri({
                iconUri: iconUri,
                size: 14,
                className: "h-3.5 w-3.5",
              })}
              contentOverride={contentOverride}
              tooltip={url}
              contentClassName="truncate min-w-0 inline-block align-bottom max-w-full leading-tight select-text text-left"
            />
          ))
        ) : (
          url(
            contentOverride || "context",
            "notes",
            `dynamicContext:${contentOverride || iconUri || artifactsDir}`
          )
        );
      case "textBlock":
        if (tooltip.value.identifier.case === "label") {
          if ((openUri = parseSideQuestionScopeItem(scopeItem))) {
            url = tooltip.value.content ?? "";
            let conversationId = openUri.conversationId;
            openUri = openUri.title || "Side Question";
            return (
              <IconPill
                className={className}
                fileUri={`sideQuestionQuote:${conversationId}`}
                draggable={false}
                testId="side-question-quote-pill"
                iconOverride={
                  <SymbolIcon
                    name="chat_add_on"
                    size={16}
                    className="stroke-1 text-muted-foreground"
                  />
                }
                contentOverride={
                  <>
                    {openUri}
                    <span className="text-muted-foreground ml-0.5">{`"${truncatePreviewText(url)}"`}</span>
                  </>
                }
                openUri={
                  openConversation
                    ? () => {
                        openConversation(conversationId, {
                          source: "side_question",
                        });
                      }
                    : undefined
                }
                tooltip={url}
              />
            );
          }
          if (isTextBlockScopeWithLabel(scopeItem, "Quote")) {
            let content = tooltip.value.content ?? "";
            openUri = truncatePreviewText(content);
            return (
              <IconPill
                className={className}
                selectableText={false}
                testId="quote-scope-pill"
                fileUri="quote"
                draggable={false}
                iconOverride={
                  <svg
                    className="text-muted-foreground"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M13.16 4.832L11.88 4 9.864 6.912c-.15.213-.299.437-.448.672a4.5 4.5 0 0 0-.32.736C9.032 8.555 9 8.8 9 9.056c0 .277.053.544.16.8.107.256.245.48.416.672.192.17.416.31.672.416.256.107.523.16.8.16.555 0 1.024-.192 1.408-.576.405-.405.608-.896.608-1.472 0-.533-.16-.95-.48-1.248-.299-.32-.63-.512-.992-.576l1.568-2.4zm-6 0L5.88 4 3.864 6.912c-.15.213-.299.437-.448.672a4.5 4.5 0 0 0-.32.736C3.032 8.555 3 8.8 3 9.056c0 .277.053.544.16.8.107.256.245.48.416.672.192.17.416.31.672.416.256.107.523.16.8.16.555 0 1.024-.192 1.408-.576.405-.405.608-.896.608-1.472 0-.533-.16-.95-.48-1.248-.299-.32-.63-.512-.992-.576l1.568-2.4z"
                      fill="currentColor"
                    />
                  </svg>
                }
                contentOverride={openUri}
                openUri={(_uri, event) => {
                  event?.stopPropagation();
                  a: {
                    event = event?.currentTarget;
                    if (content && typeof document !== "undefined") {
                      var normalizedContent = content.replace(/\s+/g, " ").trim();
                      if (normalizedContent) {
                        var quotableRoot =
                            event?.closest(
                              '[data-quotable-root], [data-media-drop-scope], [data-testid="conversation-view"]'
                            ) ?? document,
                          scrollToQuote = scrollToQuoteCallbacks.get(quotableRoot);
                        if (scrollToQuote !== undefined) scrollToQuote(content, event);
                        else {
                          if (
                            "querySelector" in quotableRoot &&
                            ((scrollToQuote = (scrollToQuote =
                              quotableRoot.querySelector("[data-quotable-root]"))
                              ? scrollToQuoteCallbacks.get(scrollToQuote)
                              : undefined),
                            scrollToQuote !== undefined)
                          ) {
                            scrollToQuote(content, event);
                            break a;
                          }
                          scrollToQuotedMatch(normalizedContent, event, quotableRoot, true);
                        }
                      }
                    }
                  }
                }}
                tooltip={content}
              />
            );
          }
          if (isTextBlockScopeWithLabel(scopeItem, "code_block"))
            return url(
              "Code snippet",
              "code",
              "code_block",
              <VerticalScrollFade>
                <span className="font-mono select-text">{tooltip.value.content ?? ""}</span>
              </VerticalScrollFade>
            );
          openUri = getMcpAppNameFromScopeItem(scopeItem);
          return openUri !== undefined
            ? ((scopeItem = tooltip.value.content ?? ""),
              url(
                truncatePreviewText(scopeItem),
                "handyman",
                `mcpAppContext:${openUri}`,
                <VerticalScrollFade className="gap-1" selectNone={false}>
                  <span className="font-medium">{openUri}</span>
                  <span className="whitespace-pre-wrap select-text">{scopeItem}</span>
                </VerticalScrollFade>
              ))
            : url(
                tooltip.value.identifier.value,
                "notes",
                `label:${tooltip.value.identifier.value}`
              );
        }
        iconUri = tooltip.value.identifier.value;
        if (!iconUri || typeof iconUri === "string") return null;
        url = iconUri.absoluteUri;
        if (!url) return null;
        tooltip = tooltip.value.content ?? "";
        if (iconUri.startLine === 0 && iconUri.endLine === 0 && tooltip) {
          let previewText = truncatePreviewText(tooltip);
          return (
            <IconPill
              className={className}
              fileUri={url}
              artifactsDir={artifactsDir}
              openUri={openUri}
              isDirectory={false}
              scopeItem={scopeItem}
              contentCustomizer={(defaultContent) => (
                <>
                  {defaultContent}
                  <span className="text-muted-foreground ml-0.5">{`"${previewText}"`}</span>
                </>
              )}
              tooltip={tooltip}
            />
          );
        }
        url = (tooltip =
          iconUri.startLine === 0 && iconUri.endLine === 0
            ? ""
            : formatLineRangeFragment(iconUri.startLine, iconUri.endLine))
          ? `${url}#${tooltip}`
          : url;
        tooltip = tryGetFileFsPath(url);
        return (
          <IconPill
            className={className}
            fileUri={url}
            artifactsDir={artifactsDir}
            openUri={openUri}
            isDirectory={false}
            scopeItem={scopeItem}
            tooltip={tooltip}
          />
        );
      case "directory":
      case "file":
      case "fileLineRange":
      case "codeContext":
        if (tooltip.case === "fileLineRange")
          fileUri = `${tooltip.value.absoluteUri}#${formatLineRangeFragment(tooltip.value.startLine, tooltip.value.endLine)}`;
        else fileUri = tooltip.value.absoluteUri;
        url = tryGetFileFsPath(fileUri);
        return (
          <IconPill
            className={className}
            fileUri={fileUri}
            artifactsDir={artifactsDir}
            openUri={openUri}
            contentOverride={tooltip.case === "codeContext" ? tooltip.value.nodeName : undefined}
            isDirectory={tooltip.case === "directory"}
            scopeItem={scopeItem}
            tooltip={url}
          />
        );
      case "terminal":
        url = tooltip.value;
        let processId = url.processId;
        openUri = url.selectionContent;
        let name = url.name || "terminal",
          openTerminal = contentOverride?.openTerminal;
        url = openTerminal && openUri ? truncatePreviewText(openUri) : "";
        scopeItem =
          openTerminal && processId
            ? () => {
                openTerminal({
                  name: name,
                  processId: processId,
                });
              }
            : undefined;
        return (
          <IconPill
            className={className}
            fileUri={`terminal:${name}`}
            contentOverride={url ? `${name}: ${url}` : `terminal:${name}`}
            iconOverride={<TerminalSquareIcon className="w-3.5 h-3.5 stroke-1.5 opacity-80" />}
            tooltip={openUri}
            draggable={false}
            openUri={scopeItem}
          />
        );
      case "browserPage":
        openUri = tooltip.value.title || tooltip.value.url;
        openUri = openUri.length > 80 ? openUri.slice(0, 79) + "..." : openUri;
        return url(`web-page: ${openUri}`, "language", `browserPage:${tooltip.value.url}`);
      case "conversation":
        let id = tooltip.value.id;
        openUri = tooltip.value.source === "cli";
        return (
          <IconPill
            className={className}
            fileUri={`conversation:${id}`}
            contentOverride={tooltip.value.title}
            iconOverride={<SymbolIcon name="chat_bubble" size={12} className="stroke-1" />}
            openUri={
              openConversation && !openUri
                ? () => {
                    openConversation(id);
                  }
                : undefined
            }
            draggable={false}
          />
        );
      case "userActivity":
        return url(
          tooltip.value.branch === "" ? "current" : tooltip.value.branch,
          "commit",
          `userActivity:${tooltip.value.branch}`
        );
      case "slack":
        return url(tooltip.value.displayName, "chat", `slack:${tooltip.value.displayName}`);
      case "github":
        return url(
          tooltip.value.displayName,
          "alternate_email",
          `github:${tooltip.value.displayName}`
        );
      case "repository":
        return url(
          tooltip.value.repoInfo?.repoName.split("/").pop() ?? "",
          "folder_code",
          `repository:${tooltip.value.repoInfo?.repoName}`
        );
      case "cciWithSubrange":
        openUri = tooltip.value.cci?.nodeName || "code";
        return url(openUri, "code", `cci:${openUri}`);
      case "repositoryPath":
        return url(
          tooltip.value.relativePath,
          "folder",
          `repositoryPath:${tooltip.value.relativePath}`
        );
      case "jira":
        return url(tooltip.value.displayName, "assignment", `jira:${tooltip.value.displayName}`);
      case "googleDrive":
        url = tooltip.value.url || "";
        return loading ? (
          <IconPill
            className={className}
            fileUri={url}
            openUri={openUri}
            draggable={false}
            contentOverride={url}
            iconOverride={<LoadingSpinner className="h-3.5 w-3.5" />}
          />
        ) : (
          <IconPill
            className={className}
            fileUri={url}
            openUri={openUri}
            scopeItem={scopeItem}
            contentOverride={tooltip.value.displayName}
            iconOverride={<GoogleDriveFileIcon url={url} className="mr-0.5 h-3.5 w-3.5" />}
          />
        );
      case "link":
        url = tooltip.value.url;
        return loading ? (
          <IconPill
            className={className}
            fileUri={url}
            openUri={openUri}
            draggable={false}
            contentOverride={url}
            iconOverride={<LoadingSpinner size={14} className="h-3.5 w-3.5" />}
          />
        ) : (
          <LinkScopeItemPill
            item={tooltip.value}
            scopeItem={scopeItem}
            className={className}
            openUri={openUri}
          />
        );
      case "rule":
        return url(tooltip.value.ruleName, "menu_book", `rule:${tooltip.value.ruleName}`);
      case "mcpResource":
        return url(
          `${tooltip.value.serverName}/${tooltip.value.name}`,
          "handyman",
          `mcpResource:${tooltip.value.serverName}/${tooltip.value.name}`
        );
      case "mcpPrompt":
        return url(
          `mcp:${tooltip.value.serverName}:${tooltip.value.name}`,
          "chat",
          `mcpPrompt:${tooltip.value.serverName}:${tooltip.value.name}`
        );
      case "knowledge":
        return url(tooltip.value.displayName, "info", `knowledge:${tooltip.value.displayName}`);
      case "plugin":
        loading = tooltip.value;
        openUri = loading.path;
        scopeItem = loading.name;
        tooltip = loading.logo;
        iconUri =
          (openUri ? iconUri[`plugin:${openUri}`] : undefined) ??
          (scopeItem ? iconUri[`plugin:${scopeItem}`] : undefined);
        loading =
          loading.displayName ||
          iconUri?.displayName ||
          scopeItem ||
          openUri.replace(/\/+$/, "").split("/").pop() ||
          "";
        return url(
          loading,
          <LogoOrSymbolIcon
            logo={tooltip || iconUri?.logo}
            fallbackSymbol="extension"
            size={16}
            className="mr-0.5 stroke-1 text-muted-foreground"
          />,
          `plugin:${openUri || scopeItem}`,
          iconUri?.description
        );
      case "recipe":
        scopeItem = tooltip.value;
        tooltip = iconUri[`recipe:${scopeItem.recipeId}`] || iconUri[scopeItem.recipeId];
        tooltip = scopeItem.description || tooltip?.description || "";
        return scopeItem.recipeId === "btw" ? (
          url(scopeItem.title, "chat_add_on", `recipe:${scopeItem.recipeId}`, tooltip)
        ) : openWorkflow ? (
          <WorkflowScopePill workflow={scopeItem} openWorkflow={openWorkflow} tooltip={tooltip} />
        ) : scopeItem.uri ? (
          <IconPill
            className={className}
            fileUri={scopeItem.uri}
            openUri={openUri}
            tooltip={tooltip}
          />
        ) : (
          url(scopeItem.title, "code_blocks", `recipe:${scopeItem.recipeId}`, tooltip)
        );
      case "domElement":
        openUri = ["dom-element", tooltip.value.tagName];
        if (tooltip.value.id) openUri.push(tooltip.value.id);
        if (tooltip.value.reactComponentName) openUri.push(tooltip.value.reactComponentName);
        return url(openUri.join(":"), "code", `domElement:${openUri.join(":")}`);
      case "consoleLog":
        return url("web-context:console-logs", "terminal", "consoleLog:logs");
      case "browserText":
        return url("browser:text", "notes", "browserText:text");
      case "browserCodeBlock":
        return url("web-context:code-block", "code", "browserCodeBlock:code");
      case "slashCommand":
        artifactsDir = tooltip.value.info;
        scopeItem = artifactsDir?.name ?? "unknown";
        tooltip = scopeItem.startsWith("/") ? scopeItem.slice(1) : scopeItem;
        loading = artifactsDir?.type === codeiumCommonPb.SlashCommandType.SKILL;
        openWorkflow =
          iconUri[`slashCommand:${scopeItem}`] ??
          iconUri[`slashCommand:${tooltip}`] ??
          iconUri[tooltip] ??
          iconUri[scopeItem];
        description = openWorkflow?.description ?? "";
        iconUri = artifactsDir?.definitionPath || openWorkflow?.definitionPath;
        artifactsDir = (
          <LogoOrSymbolIcon
            icon={artifactsDir?.icon || openWorkflow?.icon}
            logo={artifactsDir?.logo || openWorkflow?.logo}
            fallbackSymbol={loading ? "code_blocks" : "code"}
            size={16}
            className="stroke-1 text-muted-foreground"
          />
        );
        description =
          loading && (description || iconUri) ? (
            <SkillScopeTooltipContent
              name={tooltip}
              description={description}
              path={iconUri}
              openUri={openUri}
            />
          ) : (
            description
          );
        return loading && iconUri && openUri ? (
          <IconPill
            className={className}
            fileUri={createFileUri(iconUri).toString()}
            openUri={openUri}
            draggable={false}
            testId="skill-scope-item-pill"
            iconOverride={artifactsDir}
            contentOverride={tooltip}
            tooltip={description}
          />
        ) : (
          url(tooltip, artifactsDir, `slashCommand:${scopeItem}`, description)
        );
      default:
        return null;
    }
  };
  ContextScopeItemPill = ({ wrapInline = true, ...props }) => (
    <WrapInlineContext.Provider
      value={wrapInline && props.item?.scopeItem?.case !== "dynamicContext"}
    >
      <ContextScopeItemPillInner {...props} />
    </WrapInlineContext.Provider>
  );
  FileLinkPill = ({
    fileUri: fileUri,
    startLine: startLine,
    endLine: endLine,
    children: children,
    className: className,
    contentClassName: contentClassName,
    isDirectory: isDirectory,
    diffStats: diffStats,
    iconOverride: iconOverride,
    interactive = true,
  }) => {
    var { stepHandler: stepHandler, artifactsDir: artifactsDir } = useCortexStepHandler(),
      handleOpenUri = (_uri, event, options) => {
        stepHandler?.openFile(fileUri, startLine, endLine, {
          event: event,
          useExternalBrowser: !(!options?.useExternalBrowser && options?.target !== "external"),
          target: options?.target,
        });
      },
      parsedUri = React.useMemo(() => tryParseUri(fileUri), [fileUri]),
      fileUri2 = React.useMemo(() => {
        var fragment = formatLineRangeFragment(
          toZeroBasedLine(startLine),
          toZeroBasedLine(endLine)
        );
        return parsedUri
          ? parsedUri
              .with({
                fragment: fragment,
              })
              .toString()
          : fragment
            ? `${fileUri.split("#", 1)[0]}#${fragment}`
            : fileUri;
      }, [startLine, endLine, fileUri, parsedUri]),
      basename = React.useMemo(
        () => getUriBasename(fileUri, parsedUri ?? null) || fileUri,
        [fileUri, parsedUri]
      ),
      contentOverride = React.useMemo(() => {
        if (children) return children;
        if (diffStats)
          return (
            <span className="flex items-center gap-1">
              <span>{basename}</span>
              {(diffStats.additions > 0 || diffStats.deletions > 0) && (
                <span className="flex items-center space-x-0.5 font-mono text-[11px]">
                  <span className="text-green-500">+{diffStats.additions}</span>
                  <span className="text-red-500">-{diffStats.deletions}</span>
                </span>
              )}
            </span>
          );
      }, [children, diffStats, basename]);
    return (
      <IconPill
        openUri={interactive ? handleOpenUri : undefined}
        artifactsDir={artifactsDir}
        fileUri={fileUri2}
        className={className}
        contentOverride={contentOverride}
        contentClassName={contentClassName}
        isDirectory={isDirectory}
        iconOverride={iconOverride}
      />
    );
  };
  CommentsTooltipContent = ({
    groups: groups,
    onGroupClick: onGroupClick,
    onCommentClick: onCommentClick,
    onEditComment: onEditComment,
    onDeleteComment: onDeleteComment,
    getUrlTabIcon: getUrlTabIcon,
    artifactsDir: artifactsDir,
    diffViewModes: diffViewModes,
    getDiffLabel: getDiffLabel,
  }) => {
    var groupedComments = React.useMemo(() => {
      var map = new Map();
      for (let diffGroup of groups) {
        if (!diffGroup.comments || diffGroup.comments.length === 0) continue;
        let { fileUri: fileUri, groupKey: groupKey } = parseUriWithGroupKey(diffGroup.uri);
        var uri = fileUri || diffGroup.uri;
        let groupEntry = map.get(uri);
        if (groupEntry) {
          if (!groupEntry.pageTitle && diffGroup.pageTitle) {
            groupEntry.pageTitle = diffGroup.pageTitle;
          }
          if (diffGroup.kind === "webpage") {
            groupEntry.kind = "webpage";
          }
        } else {
          groupEntry = {
            uri: uri,
            kind: diffGroup.kind,
            pageTitle: diffGroup.pageTitle,
            comments: [],
          };
          map.set(uri, groupEntry);
        }
        uri = diffGroup.kind === "file-diff" || groupKey !== undefined;
        let diffTag = diffGroup.diffTag;
        if (!diffTag && uri) {
          if (getDiffLabel) {
            diffTag = getDiffLabel(groupKey);
          } else {
            diffTag =
              getDiffGroupLabel(groupKey, diffViewModes) ??
              diffViewModes?.find((item) =>
                item.groups.some(
                  (group) => group.type === "preset" && group.key === "workingDirectory"
                )
              )?.label ??
              "Working copy";
          }
        }
        for (let comment of diffGroup.comments)
          groupEntry.comments.push({
            comment: {
              ...comment,
              diffTag: comment.diffTag ?? diffTag,
            },
            diffGroup: diffGroup,
          });
      }
      return Array.from(map.values(), (entry) => ({
        ...entry,
        comments: sortCommentsByLocation(entry.comments),
      }));
    }, [groups, diffViewModes, getDiffLabel]);
    return (
      <VerticalScrollFade className="max-h-60 w-full">
        <div className="flex flex-col" data-testid="comments-tooltip-content">
          {groupedComments.map((group, index) => (
            <React.Fragment key={`${group.uri}-${index}`}>
              {index > 0 && <hr className="border-t border-border w-full m-0" />}
              <div className="flex flex-col gap-1 p-2">
                <CommentTooltipGroupHeader
                  group={group}
                  getUrlTabIcon={getUrlTabIcon}
                  artifactsDir={artifactsDir}
                  onGroupClick={onGroupClick}
                  onCommentClick={onCommentClick}
                />
                <div className="flex flex-col gap-1">
                  {group.comments.map(({ comment: comment, diffGroup: diffGroup }, index) => (
                    <CommentTooltipItem
                      key={comment.id ?? `${comment.startLine ?? "none"}-${comment.text}-${index}`}
                      item={comment}
                      onClick={
                        onCommentClick &&
                        (() => {
                          onCommentClick?.(comment, diffGroup);
                        })
                      }
                      onEdit={
                        onEditComment &&
                        (() => {
                          onEditComment(comment, diffGroup);
                        })
                      }
                      onDelete={
                        onDeleteComment &&
                        (() => {
                          onDeleteComment(comment, diffGroup);
                        })
                      }
                    />
                  ))}
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </VerticalScrollFade>
    );
  };
  CommentTooltipItem = ({ item: item, onClick: onClick, onEdit: onEdit, onDelete: onDelete }) => {
    var lineRangeLabel = formatLineRangeLabel(item);
    return (
      <ClickableDiv
        data-testid="pill-comment-item"
        className="flex flex-col gap-0.5 p-2 shadow-sm hover:bg-secondary transition-colors rounded-md cursor-pointer text-start group w-full"
        onClick={onClick}
      >
        {(lineRangeLabel || item.diffTag || item.anchorText || onEdit || onDelete) && (
          <div className="flex items-center justify-between min-w-40 min-h-5 w-full gap-2">
            {lineRangeLabel && (
              <div className="text-[10px] text-muted-foreground font-mono">{lineRangeLabel}</div>
            )}
            {item.diffTag && (
              <div className="text-[10px] text-muted-foreground px-1 py-0.5 rounded-md border font-semibold">
                {item.diffTag}
              </div>
            )}
            {item.anchorText && (
              <div
                data-testid="pill-comment-anchor-text"
                className="text-sm text-muted-foreground italic truncate border-l-2 border-border pl-1.5 min-w-0"
              >
                {item.anchorText}
              </div>
            )}
            {!lineRangeLabel && !item.diffTag && !item.anchorText && <div />}
            <div className="flex items-center gap-0.5 ml-auto shrink-0 -mr-1 -my-1 can-hover:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-within:opacity-100 transition-opacity">
              {onEdit && (
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="text-muted-foreground hover:text-foreground hover:bg-transparent"
                  tooltip="Edit comment"
                  aria-label="Edit comment"
                  data-testid="pill-comment-edit"
                  onClick={(event) => {
                    event.stopPropagation();
                    onEdit();
                  }}
                >
                  <SymbolIcon name="edit" size={14} />
                </Button>
              )}
              {onDelete && (
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="text-muted-foreground hover:text-red-500 hover:bg-transparent"
                  tooltip="Delete comment"
                  aria-label="Delete comment"
                  onClick={(event) => {
                    event.stopPropagation();
                    onDelete();
                  }}
                >
                  <SymbolIcon name="delete" size={14} />
                </Button>
              )}
            </div>
          </div>
        )}
        {isImageDataUrl(item.croppedImageDataUrl) && (
          <img
            data-testid="pill-comment-cropped-screenshot"
            src={item.croppedImageDataUrl}
            alt="Selected element preview"
            className="my-1 max-h-20 max-w-full self-start rounded border border-border object-contain"
          />
        )}
        <div className="break-words">{item.text}</div>
      </ClickableDiv>
    );
  };
  CommentCountPill = ({
    groups: groups,
    onClick: onClick,
    onGroupClick: onGroupClick,
    onCommentClick: onCommentClick,
    onEditComment: onEditComment,
    onDeleteComment: onDeleteComment,
    getUrlTabIcon: getUrlTabIcon,
    artifactsDir: artifactsDir,
    diffViewModes: diffViewModes,
    getDiffLabel: getDiffLabel,
    disableTooltip = false,
  }) => {
    var commentCount = React.useMemo(
        () => groups.reduce((acc, item) => acc + item.comments.length, 0),
        [groups]
      ),
      label = commentCount === 1 ? "1 Comment" : `${commentCount} Comments`;
    return (
      <TooltipWrapper
        mode="popover"
        nativeButton
        popupClassName="!p-0 overflow-hidden"
        tooltip={
          !disableTooltip && commentCount > 0 ? (
            <CommentsTooltipContent
              groups={groups}
              getUrlTabIcon={getUrlTabIcon}
              artifactsDir={artifactsDir}
              onGroupClick={onGroupClick}
              onCommentClick={onCommentClick}
              onEditComment={onEditComment}
              onDeleteComment={onDeleteComment}
              diffViewModes={diffViewModes}
              getDiffLabel={getDiffLabel}
            />
          ) : undefined
        }
      >
        <button
          type="button"
          className="select-none inline-flex items-center gap-1 rounded-md align-middle font-medium text-foreground px-1.5 py-0.5 cursor-pointer hover:bg-secondary transition-[background-color,opacity]"
          data-testid="comment-pill"
          data-count={commentCount}
          data-uri={groups.length === 1 ? groups[0].uri : undefined}
          data-quotable-inline="true"
          onClick={onClick}
        >
          <SymbolIcon name="chat_bubble" size={14} className="text-muted-foreground shrink-0" />
          <span data-testid="comment-pill-count" data-count={commentCount}>
            {label}
          </span>
        </button>
      </TooltipWrapper>
    );
  };
  DEFAULT_DRAG_TINT_STYLE = {
    top: 0,
    bottom: 0,
    left: "var(--sidebar-width, 0px)",
    right: "var(--aux-pane-width, 0px)",
  };
  ImageUploadDragOverlay = ({
    isDraggingImage: isDraggingImage,
    isShiftRequiredAndMissing = false,
    tintStyle: tintStyle,
  }) =>
    isDraggingImage ? (
      <>
        <ConversationViewDragTint style={tintStyle ?? DEFAULT_DRAG_TINT_STYLE} />
        <InputCardDragHighlight>
          <SymbolIcon
            name={isShiftRequiredAndMissing ? "keyboard" : "image"}
            size={16}
            aria-hidden="true"
            className="flex-none"
          />
          {isShiftRequiredAndMissing ? (
            <span className="flex items-center gap-1.5">
              {"Hold "}
              <ShiftKeyBadge />
              {" to upload"}
            </span>
          ) : (
            "Upload to Agent"
          )}
        </InputCardDragHighlight>
      </>
    ) : null;
  useOpenUri = () => {
    var { openUrlInSystemBrowser: openUrlInSystemBrowser } = useOpenUrlHandlers(),
      { stepHandler: { openFile: openFile } = {} } = useCortexStepHandler(),
      { openUrlInBrowserPane: openUrlInBrowserPane, resolveLinkOpenTarget: resolveLinkOpenTarget } =
        useLinkOpenPolicy();
    return React.useCallback(
      (uri, event, options) => {
        if (hasHttpProtocol(uri)) {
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
        } else {
          openFile?.(uri, undefined, undefined, {
            event: event,
            useExternalBrowser: !(!options?.useExternalBrowser && options?.target !== "external"),
            target: options?.target,
          });
        }
      },
      [openUrlInSystemBrowser, openFile, openUrlInBrowserPane, resolveLinkOpenTarget]
    );
  };
  React.forwardRef(({ data: data }, ref) => {
    var {
        stepHandler: { openWorkflow: openWorkflow, openConversation: openConversation } = {},
        artifactsDir: artifactsDir,
        isBrowserPaneAvailable: isBrowserPaneAvailable,
        openUrlInBrowserPane: openUrlInBrowserPane,
      } = useCortexStepHandler(),
      openUri = useOpenUri(),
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
      item = React.useMemo(() => {
        try {
          return fromJsonString(
            codeiumCommonPb.ContextScopeItemSchema,
            data?.data?.toString() ?? ""
          );
        } catch (error) {
          console.error("Failed to parse ContextScopeItem:", error);
        }
      }, [data]);
    return (
      <BrowserPaneContext.Provider value={value}>
        <bdi ref={ref} className="context-scope-mention" data-quotable-inline="true">
          <ContextScopeItemPill
            item={item}
            openUri={openUri}
            artifactsDir={artifactsDir}
            openWorkflow={openWorkflow}
            openConversation={openConversation}
          />
        </bdi>
      </BrowserPaneContext.Provider>
    );
  }).displayName = "ContextScopeItemBlock";
  React.forwardRef(({ trigger: trigger, value: value, className: className, ...props }, ref) => {
    className = joinClassNames(
      "rounded-md px-1 py-0.5 text-foreground bg-gray-800/20 font-mono text-base font-medium",
      className
    );
    return (
      <code {...props} ref={ref} title={trigger + value} className={className}>
        {trigger}
        {value}
      </code>
    );
  }).displayName = "MentionBlock";
  generateUuid2 = (function () {
    if (typeof crypto.randomUUID === "function") return crypto.randomUUID.bind(crypto);
    var uint8Array = new Uint8Array(16),
      byteToHex = [];
    for (let c = 0; c < 256; c++) byteToHex.push(c.toString(16).padStart(2, "0"));
    return function () {
      crypto.getRandomValues(uint8Array);
      uint8Array[6] = (uint8Array[6] & 15) | 64;
      uint8Array[8] = (uint8Array[8] & 63) | 128;
      var byteIndex = 0;
      var uuid = byteToHex[uint8Array[byteIndex++]];
      uuid += byteToHex[uint8Array[byteIndex++]];
      uuid += byteToHex[uint8Array[byteIndex++]];
      uuid += byteToHex[uint8Array[byteIndex++]];
      uuid = uuid + "-" + byteToHex[uint8Array[byteIndex++]];
      uuid += byteToHex[uint8Array[byteIndex++]];
      uuid = uuid + "-" + byteToHex[uint8Array[byteIndex++]];
      uuid += byteToHex[uint8Array[byteIndex++]];
      uuid = uuid + "-" + byteToHex[uint8Array[byteIndex++]];
      uuid += byteToHex[uint8Array[byteIndex++]];
      uuid = uuid + "-" + byteToHex[uint8Array[byteIndex++]];
      uuid += byteToHex[uint8Array[byteIndex++]];
      uuid += byteToHex[uint8Array[byteIndex++]];
      uuid += byteToHex[uint8Array[byteIndex++]];
      uuid += byteToHex[uint8Array[byteIndex++]];
      return (uuid += byteToHex[uint8Array[byteIndex++]]);
    };
  })();
  useStableUuid = () => React.useMemo(() => generateUuid2(), []);
  RecitationCitationPill = ({ recitation: recitation, recitationIndex: recitationIndex }) => {
    var { openUrlInSystemBrowser: openUrlInSystemBrowser } = useOpenUrlHandlers(),
      citation = recitation.citation,
      id = useStableUuid();
    if (!citation || !citation.uri) return null;
    var urlHostname2 = getUrlHostname2(citation.uri);
    return (
      <div>
        <div
          className="max-w-40 flex items-center justify-between gap-1 py-0.5 px-1.5 rounded-lg bg-muted text-secondary-foreground cursor-pointer hover:bg-secondary hover:opacity-100"
          onClick={() => {
            openUrlInSystemBrowser(citation.uri);
          }}
          data-tooltip-id={id}
        >
          <div className="text-sm overflow-hidden text-ellipsis whitespace-nowrap">
            {citation.title || urlHostname2 || `Source ${recitationIndex + 1}`}
          </div>
          <SymbolIcon name="link" size={14} className="group-hover:opacity-100 shrink-0" />
        </div>
        <CompactTooltipBaseUi id={id}>
          <div className="flex flex-col max-w-[600px]">
            <div className="text-sm text-secondary-foreground px-2">
              <div className="line-clamp-1 break-all">
                <span className="font-medium">Source:</span> {citation.uri}
              </div>
            </div>
            {citation.title && (
              <div className="text-sm text-secondary-foreground px-2">
                {" "}
                <span className="font-medium">Title:</span> {citation.title}
              </div>
            )}
            {citation.license && (
              <div className="text-sm text-secondary-foreground px-2">
                <span className="font-medium">License:</span> {citation.license}
              </div>
            )}
            {recitation.content && (
              <div className="text-sm font-mono text-secondary-foreground border rounded-sm p-2 mt-1">
                <div className="line-clamp-6">{recitation.content}</div>
              </div>
            )}
          </div>
        </CompactTooltipBaseUi>
      </div>
    );
  };
  STRIPPED_CLIPBOARD_STYLE_PROPS = ["color", "background-color", "background", "background-image"];
  copyListenerRefCounts = new WeakMap();
  handleDocumentCopyEvent = (event) => {
    normalizeClipboardCopyEvent(
      event,
      event.currentTarget instanceof Document ? event.currentTarget : document
    );
  };
  createCopyMenuItem = (onClick, enabled) => ({
    id: "copy",
    label: "Copy",
    enabled: enabled ?? !!window.getSelection()?.toString(),
    click:
      onClick ??
      (() => {
        document.execCommand("copy");
      }),
  });
  RootCopyContextMenu = ({ children: children }) => {
    var { enabled: enabled, useNativeMenu: useNativeMenu } = useContextMenuSystem();
    React.useEffect(() => acquireDocumentCopyListener(), []);
    return enabled && !useNativeMenu ? (
      <ContextMenu items={items2} allowNativeBrowserMenu className="h-full w-full">
        {children}
      </ContextMenu>
    ) : (
      <ContextMenu items={items} nativeOnly className="h-full w-full">
        {children}
      </ContextMenu>
    );
  };
  PreWrapCode = ({ value: value, className: className, ...props }) => (
    <code
      dir="ltr"
      {...props}
      className={joinClassNames("whitespace-pre-wrap", className)}
      style={{
        wordBreak: "break-word",
      }}
    >
      {value}
    </code>
  );
  permissionPresets = {
    request_review: {
      label: "Request Review",
      description: "Every command requires approval.",
      prefValues: {
        enableTerminalSandbox: false,
        cascadeAutoExecutionPolicy: codeiumCommonPb.CascadeCommandsAutoExecution.OFF,
        nonWorkspaceFileAccessPolicy: codeiumCommonPb.AgentSettingPolicy.ASK,
        permissionPreset: codeiumCommonPb.AgentPermissionPreset.REQUEST_REVIEW,
      },
    },
    "default": {
      label: "Default",
      description: "Ask before sensitive operations.",
      prefValues: {
        enableTerminalSandbox: true,
        cascadeAutoExecutionPolicy: codeiumCommonPb.CascadeCommandsAutoExecution.PROCEED_IN_SANDBOX,
        nonWorkspaceFileAccessPolicy: codeiumCommonPb.AgentSettingPolicy.ASK,
        permissionPreset: codeiumCommonPb.AgentPermissionPreset.DEFAULT,
      },
    },
    auto: {
      label: "Auto",
      description: "Automatically decide if commands run.",
      prefValues: {
        enableTerminalSandbox: true,
        cascadeAutoExecutionPolicy: codeiumCommonPb.CascadeCommandsAutoExecution.AUTO,
        nonWorkspaceFileAccessPolicy: codeiumCommonPb.AgentSettingPolicy.ASK,
        permissionPreset: codeiumCommonPb.AgentPermissionPreset.AUTO,
      },
    },
    turbo: {
      label: "Turbo",
      description: "Run all commands without restrictions.",
      prefValues: {
        enableTerminalSandbox: false,
        cascadeAutoExecutionPolicy: codeiumCommonPb.CascadeCommandsAutoExecution.EAGER,
        nonWorkspaceFileAccessPolicy: codeiumCommonPb.AgentSettingPolicy.ALLOW,
        permissionPreset: codeiumCommonPb.AgentPermissionPreset.TURBO,
      },
    },
  };
  ALL_PERMISSION_PRESET_ORDER = ["request_review", "default", "auto", "turbo"];
  DEFAULT_PERMISSION_PRESETS = ["request_review", "default", "turbo"];
  useSandboxSupport = () => {
    var context = React.useContext(AgentWindowConfigurationContext),
      sandboxAvailable = context?.sandboxAvailable ?? true,
      [byoaEnabled, setByoaEnabled] = React.useState(isByoaEnabled);
    React.useEffect(() => subscribeIsByoaChange(setByoaEnabled), []);
    var sandboxSupported = React.useMemo(
      () =>
        !byoaEnabled &&
        sandboxAvailable &&
        (context?.sandboxAvailable === true || isSandboxSupported()),
      [byoaEnabled, sandboxAvailable, context?.sandboxAvailable]
    );
    return {
      sandboxSupported: sandboxSupported,
      sandboxEnabled: sandboxSupported && false,
    };
  };
  usePermissionPresets = ({
    projectSettings: projectSettings,
    explicitPreset: explicitPreset,
    autoExecutionPolicy: autoExecutionPolicy,
    isCloudProject = false,
  } = {}) => {
    var additionalPresets = useFeatureManager(),
      { sandboxSupported: sandboxSupported } = useSandboxSupport(),
      sandboxAvailable =
        React.useContext(AgentWindowConfigurationContext)?.sandboxAvailable !== false;
    additionalPresets = isCloudProject
      ? {
          default: true,
          auto: false,
          remote: true,
        }
      : (additionalPresets?.get("additionalPermissionPresets") ?? {});
    var { options: options, sandboxHidden: sandboxHidden } = partitionPermissionPresets(
      additionalPresets,
      isCloudProject || sandboxAvailable
    );
    isCloudProject =
      isCloudProject || sandboxSupported
        ? {
            ...additionalPresets,
            default: additionalPresets.default ?? true,
          }
        : {
            default: false,
            auto: false,
          };
    return {
      globalPreset: resolveEffectivePermissionPreset(
        explicitPreset,
        autoExecutionPolicy,
        isCloudProject
      ),
      projectPreset: resolveProjectPermissionPreset(projectSettings, isCloudProject),
      presetOptions: options,
      projectPresetOptions: ["use_global", ...options],
      sandboxHiddenPresets: sandboxHidden,
    };
  };
  MCP_SERVER_CONTAINER_KEYS = new Set(["local_servers", "remote_servers", "mcpServers"]);
  AdminSettingsPolicyContext = React.createContext(undefined);
  ADMIN_SETTING_POLICY_RULES = {
    agentBrowserTools: (function (checkDisabled) {
      return {
        isDisabled: (controlsState) => checkDisabled(controlsState),
        getEffectiveValue: (controlsState, value) => (checkDisabled(controlsState) ? false : value),
      };
    })((controlsState) => controlsState.browserDisabled),
    browserJsExecutionPolicy: {
      isDisabled: (controlsState) => controlsState.browserDisabled,
      getEffectiveValue: (controlsState, value) => {
        controlsState = controlsState.browserJavascriptExecutionPolicy;
        return controlsState === 1
          ? codeiumCommonPb.BrowserJsExecutionPolicy.DISABLED
          : controlsState === 2 && value === codeiumCommonPb.BrowserJsExecutionPolicy.TURBO
            ? codeiumCommonPb.BrowserJsExecutionPolicy.ALWAYS_ASK
            : value;
      },
      isOptionAllowed: (controlsState, option) => {
        controlsState = controlsState.browserJavascriptExecutionPolicy;
        return controlsState === 1
          ? option === codeiumCommonPb.BrowserJsExecutionPolicy.DISABLED
          : controlsState === 2
            ? option !== codeiumCommonPb.BrowserJsExecutionPolicy.TURBO
            : true;
      },
    },
    enableTerminalSandbox: {
      isDisabled: (controlsState) =>
        !(controlsState.sandboxSupported ?? true) || controlsState.sandboxModeRequired,
      getEffectiveValue: (controlsState, value) =>
        (controlsState.sandboxSupported ?? true)
          ? controlsState.sandboxModeRequired
            ? true
            : !!value
          : false,
      getDisabledReason: (controlsState) =>
        (controlsState.sandboxSupported ?? true)
          ? undefined
          : "Terminal sandbox is not supported in this environment",
    },
    cascadeAutoExecutionPolicy: {
      getEffectiveValue: (controlsState, value) =>
        clampAutoExecutionPolicy(
          value === codeiumCommonPb.CascadeCommandsAutoExecution.AUTO &&
            controlsState.adminControlsApplicable &&
            isPermissionsV2Unavailable(controlsState)
            ? codeiumCommonPb.CascadeCommandsAutoExecution.PROCEED_IN_SANDBOX
            : value,
          controlsState.terminalCommandAutoExecutionPolicy,
          controlsState.sandboxSupported ?? true
        ),
      isOptionAllowed: (controlsState, option) =>
        !(
          option === codeiumCommonPb.CascadeCommandsAutoExecution.AUTO &&
          controlsState.adminControlsApplicable &&
          isPermissionsV2Unavailable(controlsState)
        ) &&
        isAutoExecOptionAllowed(
          option,
          controlsState.terminalCommandAutoExecutionPolicy,
          "global",
          controlsState.sandboxSupported ?? true
        ),
      getDisabledReason: (controlsState, option) =>
        (controlsState.sandboxSupported ?? true) ||
        (option !== codeiumCommonPb.CascadeCommandsAutoExecution.PROCEED_IN_SANDBOX &&
          option !== codeiumCommonPb.CascadeCommandsAutoExecution.AUTO)
          ? undefined
          : "Terminal sandbox is not supported in this environment",
    },
    permissionPreset: {
      isDisabled: (controlsState) => controlsState.permissionPresetLocked === true,
      getEffectiveValue: (controlsState, preset) => {
        if (preset === "use_global") return preset;
        var sandboxSupported = controlsState.sandboxSupported ?? true;
        return (preset === "auto" && isPermissionsV2Unavailable(controlsState)) ||
          (!sandboxSupported && isSandboxPermissionPreset(preset)) ||
          isPresetBlockedByAdminPolicy(preset, controlsState, sandboxSupported)
          ? sandboxSupported &&
            !isPresetBlockedByAdminPolicy("default", controlsState, sandboxSupported)
            ? "default"
            : "request_review"
          : preset;
      },
      isOptionAllowed: (controlsState, option) => {
        if (option === "use_global") return true;
        var sandboxSupported = controlsState.sandboxSupported ?? true;
        return (!sandboxSupported && isSandboxPermissionPreset(option)) ||
          (option === "auto" && isPermissionsV2Unavailable(controlsState))
          ? false
          : !isPresetBlockedByAdminPolicy(option, controlsState, sandboxSupported);
      },
      getDisabledReason: (controlsState, option) => {
        if (option === undefined)
          return controlsState.permissionPresetLocked === true
            ? "managed by your organization"
            : undefined;
        if (option !== "use_global") {
          var sandboxSupported = controlsState.sandboxSupported ?? true;
          if (!sandboxSupported && isSandboxPermissionPreset(option))
            return "Terminal sandbox is not supported in this environment";
          if (option === "auto" && controlsState.permissionsV2InEffect === undefined)
            return "Checking availability\u2026";
          if (isPresetBlockedByAdminPolicy(option, controlsState, sandboxSupported))
            return "Disabled by organization policy";
        }
      },
    },
    project4kMode: {
      isDisabled: (controlsState) => controlsState.permissionPresetLocked === true,
      getEffectiveValue: (controlsState, value) =>
        controlsState.permissionPresetLocked === true ? 2 : value,
      getDisabledReason: (controlsState) =>
        controlsState.permissionPresetLocked === true ? "managed by your organization" : undefined,
    },
  };
  AdminSettingsPolicyProvider = ({
    children: children,
    settingsProvider: settingsProvider,
    initialAdminControls: initialAdminControls,
  }) => {
    var context = React.useContext(SettingsContext),
      { sandboxSupported: sandboxSupported } = useSandboxSupport(),
      context2 = React.useContext(AgentServiceContext) ?? undefined,
      {
        adminControls: adminControls,
        fetchStatus: fetchStatus,
        stale: stale,
        personalConsumer: personalConsumer,
        permissionV2Flag: permissionV2Flag,
        refresh: refresh,
      } = useAdminControlsState(context2, initialAdminControls),
      effectiveAdminControls =
        personalConsumer && (fetchStatus !== "loaded" || stale) ? undefined : adminControls,
      permissionsV2InEffect = resolvePermissionsV2InEffect(
        {
          fetchStatus: fetchStatus,
          stale: stale,
          personalConsumer: personalConsumer,
          adminControlsApplicable: effectiveAdminControls?.adminControlsApplicable === true,
          permissionPresetLocked:
            effectiveAdminControls?.agentControls?.permissionPresetLocked === true,
        },
        permissionV2Flag
      ),
      adminControlsState = React.useMemo(
        () =>
          resolveAdminControlsState(
            effectiveAdminControls,
            sandboxSupported,
            permissionsV2InEffect
          ),
        [effectiveAdminControls, sandboxSupported, permissionsV2InEffect]
      ),
      policyEvaluator = React.useMemo(
        () => createSettingPolicyEvaluator(adminControlsState),
        [adminControlsState]
      );
    React.useEffect(() => {
      var applyPolicies = (settingsProvider) => {
          (async () => {
            await applySandboxFallbackPrefs(settingsProvider, sandboxSupported);
            await enforceAdminSettingsPolicy(
              settingsProvider,
              adminControlsState,
              policyEvaluator.getEffectiveSettingValue
            );
          })();
        },
        stateProvider =
          context ??
          (settingsProvider && isStateProvider(settingsProvider) ? settingsProvider : undefined);
      if (stateProvider) {
        let subscription = observeStateProvider(stateProvider, applyPolicies);
        return () => {
          subscription.dispose();
        };
      }
      if (settingsProvider && !isStateProvider(settingsProvider)) {
        applyPolicies(settingsProvider);
      }
    }, [
      context,
      settingsProvider,
      sandboxSupported,
      adminControlsState,
      policyEvaluator.getEffectiveSettingValue,
    ]);
    return (
      <AdminSettingsPolicyContext.Provider
        value={{
          ...adminControlsState,
          fetchStatus: fetchStatus,
          refresh: refresh,
          ...policyEvaluator,
        }}
      >
        {children}
      </AdminSettingsPolicyContext.Provider>
    );
  };
  DEFAULT_INPUT_BOX_CONTEXT = {
    getLexicalEditor: () => null,
    inputBoxRef: React.createRef(),
    draftsRef: React.createRef(),
    askQuestionDraftsRef: React.createRef(),
  };
  InputBoxContext = React.createContext(DEFAULT_INPUT_BOX_CONTEXT);
  InputBoxProvider = ({ children: children }) => {
    var inputBoxRef = React.useRef(null),
      isNested = React.useContext(InputBoxContext) !== DEFAULT_INPUT_BOX_CONTEXT,
      value = React.useContext(ReactReduxContext),
      storeState = value?.store.getState(),
      isStateObject = typeof storeState === "object" && storeState !== null,
      hasInputDrafts = isStateObject && "inputDrafts" in storeState;
    storeState = isStateObject && "askQuestionDrafts" in storeState;
    var draftsRef = React.useRef(null);
    if (draftsRef.current === null) {
      draftsRef.current =
        hasInputDrafts && value
          ? createInputDraftsMap(value.store, value.store.dispatch)
          : new Map();
    }
    var askQuestionDraftsRef = React.useRef(null);
    if (askQuestionDraftsRef.current === null) {
      askQuestionDraftsRef.current =
        storeState && value
          ? createAskQuestionDraftsMap(value.store, value.store.dispatch)
          : new Map();
    }
    var getLexicalEditor = React.useCallback(
      () => inputBoxRef.current?.lexicalRef.current ?? null,
      []
    );
    value = React.useMemo(
      () => ({
        getLexicalEditor: getLexicalEditor,
        inputBoxRef: inputBoxRef,
        draftsRef: draftsRef,
        askQuestionDraftsRef: askQuestionDraftsRef,
        isNested: isNested,
      }),
      [getLexicalEditor, isNested]
    );
    return <InputBoxContext.Provider value={value}>{children}</InputBoxContext.Provider>;
  };
  AsyncPushQueue = class AsyncPushQueueImpl {
    constructor() {
      this.items = [];
    }
    push(item) {
      if (!this.end) {
        this.items.push(item);
        this.notify();
      }
    }
    close(error) {
      this.end ??
        (this.end =
          error === undefined
            ? {}
            : {
                error: error instanceof Error ? error : Error(String(error)),
              });
      this.notify();
    }
    [Symbol.asyncIterator]() {
      var queue = this;
      return (async function* () {
        for (;;) {
          for (; queue.items.length > 0;) yield queue.items.shift();
          if (queue.end) {
            if (queue.end.error) throw queue.end.error;
            break;
          }
          await new Promise((resolve) => {
            queue.wake = resolve;
          });
        }
      })();
    }
    notify() {
      this.wake?.();
      this.wake = undefined;
    }
  };
  THEME_CSS_VAR_NAMES =
    "--background --foreground --primary --primary-foreground --secondary --secondary-foreground --muted --muted-foreground --placeholder --sidebar --sidebar-secondary --sidebar-muted --content --card --card-border --border --accent --code-foreground --link --success --warning --error --chart-1 --chart-2 --chart-3 --chart-4 --chart-5 --chart-6 --font-size".split(
      " "
    );
  DARK_THEME_CSS_VARS = buildThemeCssVariables(DARK_SEMANTIC_COLORS, DARK_CHART_COLORS);
  LIGHT_THEME_CSS_VARS = buildThemeCssVariables(LIGHT_SEMANTIC_COLORS, LIGHT_CHART_COLORS);
  DARK_THEME_VAR_SIGNATURES = new Set([
    ...Object.entries(DARK_THEME_CSS_VARS).map(([varName, varValue]) => `${varName}:${varValue}`),
    "--warning:#e8975f",
  ]);
  CssVariablesStore = class {
    constructor(themeStore) {
      this.themeStore = themeStore;
      this.emitter = new Emitter3();
      this.stopObserving = this.cache = null;
      this.onDidChange = (listener) => {
        if (!(this.emitter._listeners.size > 0)) {
          observeCssVariablesSources(this);
        }
        var subscription = this.emitter.event(listener);
        return {
          dispose: () => {
            subscription.dispose();
            if (!(this.emitter._listeners.size > 0)) {
              this.stopObserving?.();
              this.stopObserving = null;
            }
          },
        };
      };
    }
    getState() {
      var signature = document.documentElement,
        value = !!document.body?.classList.contains("theme-light"),
        key = selectColorThemeMode(this.themeStore.getState());
      signature = `${signature.getAttribute("style") ?? ""}\0${signature.getAttribute("class") ?? ""}\0${value ? "1" : "0"}\0${key ?? ""}`;
      if (this.cache?.signature === signature) return this.cache.value;
      var rootElement = document.documentElement,
        computedStyle = getComputedStyle(rootElement),
        inlineStyle = rootElement.style;
      value = {};
      for (var isLight2 of THEME_CSS_VAR_NAMES) {
        var propValue = computedStyle.getPropertyValue(isLight2).trim();
        if (propValue) {
          value[isLight2] = propValue;
        }
      }
      if (!value["--accent"] && value["--primary"]) {
        value["--accent"] = value["--primary"];
      }
      if (!value["--card-border"] && value["--foreground"]) {
        value["--card-border"] = "color-mix(in srgb, var(--foreground) 12%, transparent)";
      }
      rootElement = (isLight2 = key
        ? key === "light"
        : rootElement.classList.contains("light") ||
          !!document.body?.classList.contains("theme-light") ||
          computedStyle.colorScheme === "light")
        ? LIGHT_THEME_CSS_VARS
        : DARK_THEME_CSS_VARS;
      for (let [varName, fallbackValue] of Object.entries(rootElement)) {
        rootElement = varName;
        propValue = fallbackValue;
        let isDarkDefault =
          isLight2 &&
          !inlineStyle.getPropertyValue(rootElement) &&
          DARK_THEME_VAR_SIGNATURES.has(`${rootElement}:${value[rootElement]}`);
        if (!value[rootElement] || isDarkDefault) value[rootElement] = propValue;
      }
      if (
        (inlineStyle = unwrapCssVarFallback(
          computedStyle.getPropertyValue("--vscode-font-family").trim()
        ))
      ) {
        value["--font-family"] = inlineStyle;
      }
      if (
        (computedStyle =
          unwrapCssVarFallback(
            computedStyle.getPropertyValue("--vscode-editor-font-family").trim()
          ) || unwrapCssVarFallback(computedStyle.getPropertyValue("--editor-font-family").trim()))
      ) {
        value["--editor-font-family"] = computedStyle;
      }
      if (!value["--font-size"]) {
        value["--font-size"] = "14px";
      }
      var { vars: vars, isLight: isLight } = {
        vars: value,
        isLight: isLight2,
      };
      if (key) {
        vars["--theme-type"] = key;
      } else {
        if (isLight) {
          vars["--theme-type"] = "light";
        }
      }
      key = JSON.stringify(vars);
      value = this.cache?.key === key ? this.cache.value : vars;
      this.cache = {
        signature: signature,
        key: key,
        value: value,
      };
      return value;
    }
  };
  CssVariablesContext = React.createContext(null);
  CssVariablesProvider = ({ children: children }) => {
    var store = useStore(),
      value = React.useMemo(() => new CssVariablesStore(store), [store]);
    return <CssVariablesContext.Provider value={value}>{children}</CssVariablesContext.Provider>;
  };
  RenderConfigContext = React.createContext(undefined);
  RenderConfigProvider = ({ renderConfig: renderConfig, children: children }) => (
    <RenderConfigContext.Provider value={renderConfig}>{children}</RenderConfigContext.Provider>
  );
  useRenderConfig = () => {
    var context = React.useContext(RenderConfigContext);
    if (!context) throw Error("useRenderConfig must be used within a RenderConfigProvider");
    return context;
  };
  DebugLoggerContext = React.createContext(null);
  ScrollContainerContext = React.createContext(null);
  ScrollContainerClaimContext = React.createContext(null);
  useScrollContainer = () => {
    var context = React.useContext(ScrollContainerContext);
    if (!context) throw Error("useScrollContainer must be used within a ScrollContainerProvider");
    return context;
  };
  useClaimScrollContainer = (scrollContainerRef) => {
    var context = React.useContext(ScrollContainerClaimContext),
      undefinedRef = React.useRef(undefined),
      undefinedRef2 = React.useRef(undefined);
    React.useLayoutEffect(() => {
      if (scrollContainerRef.current !== undefinedRef.current) {
        undefinedRef.current = scrollContainerRef.current;
        undefinedRef2.current?.();
        undefinedRef2.current = context?.(scrollContainerRef);
      }
    });
    React.useLayoutEffect(() => () => undefinedRef2.current?.(), []);
  };
  ClearScrollClaimProvider = ({ children: children }) => (
    <ScrollContainerClaimContext.Provider value={null}>
      {children}
    </ScrollContainerClaimContext.Provider>
  );
  ScrollContainerProvider = ({ container: container, children: children }) => {
    var value = React.useMemo(
      () => ({
        current: container,
      }),
      [container]
    );
    useClaimScrollContainer(value);
    value = React.useMemo(
      () => ({
        container: container,
      }),
      [container]
    );
    return (
      <ScrollContainerContext.Provider value={value}>{children}</ScrollContainerContext.Provider>
    );
  };
  ArtifactCascadeContext = React.createContext({
    cascadeId: "",
    sendMessage: () => Promise.resolve(),
    nuxesState: undefined,
    pushNuxUpdate: () => {},
    logEvent: () => {},
    logger: {
      trace: () => {},
      debug: () => {},
      info: () => {},
      warn: () => {},
      error: () => {},
    },
  });
  ArtifactServiceProvider = ({
    cascadeId: cascadeId,
    ari: ari,
    children: children,
    getCascadeConfig: getCascadeConfig,
    getCustomAgentSpec: getCustomAgentSpec,
    onWillSend: onWillSend,
    nuxesProvider: nuxesProvider,
    logger: logger,
    logEvent: logEvent,
  }) => {
    var { sendUserCascadeMessage: sendUserCascadeMessage } = useAgentServiceContext(),
      { state: state, pushUpdate: pushUpdate } = useObservableStateAndPush(nuxesProvider),
      store = useStore(),
      dispatch = useDispatch();
    nuxesProvider = React.useCallback(
      async (items, extraArtifactComments) => {
        let cascadeConfig = getCascadeConfig();
        if (cascadeId) {
          if (cascadeConfig) {
            var artifactComments = extraArtifactComments ? [...extraArtifactComments] : [],
              set = new Set(),
              artifacts = store.getState().comments.artifacts;
            Object.entries(artifacts).forEach(([sourceUri, artifactEntry]) => {
              artifactEntry = artifactEntry.comments.filter(
                (comment) => comment.cascadeId === cascadeId
              );
              if (artifactEntry.length > 0) {
                set.add(sourceUri);
                artifactEntry.forEach((item) => {
                  var isHttp = isHttpUrl(item.ari.sourceUri),
                    selections = isHttp
                      ? buildWebpageCommentSelections(
                          item.artifactSelection,
                          item.initialPositioning.locator,
                          item.initialPositioning.croppedImageDataUrl
                        )
                      : [item.artifactSelection];
                  artifactComments.push(
                    create(codeiumCommonPb.ArtifactCommentSchema, {
                      artifactUri: isHttp ? item.ari.sourceUri : toFileUri(item.ari.sourceUri),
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
              }
            });
            try {
              let customAgentSpec = getCustomAgentSpec?.();
              onWillSend?.(cascadeConfig, customAgentSpec);
              await sendUserCascadeMessage({
                cascadeId: cascadeId,
                items: items,
                cascadeConfig: cascadeConfig,
                ...(customAgentSpec && {
                  customAgentSpec: customAgentSpec,
                }),
                artifactComments: artifactComments,
              });
              if (set.size > 0) {
                set.forEach((artifactSourceUri) => {
                  dispatch(
                    updateArtifactComments({
                      type: "setComments",
                      artifactSourceUri: artifactSourceUri,
                      state: [],
                    })
                  );
                });
              }
            } catch (error) {
              undefined;
              logger.error(
                `[artifactServiceContext] sendMessage: failed to send artifact review for ${ari.displayName}: ${error}`
              );
              logger.error(
                `[artifactServiceContext] planner config: ${JSON.stringify(cascadeConfig.plannerConfig)}`
              );
              throw error;
            }
          } else
            logger.error(
              `sendMessage: missing cascade config for artifact ${ari.displayName} (${ari.toString()})`
            );
        } else
          logger.error(
            `sendMessage: missing cascade ID for artifact ${ari.displayName} (${ari.toString()})`
          );
      },
      [
        sendUserCascadeMessage,
        cascadeId,
        ari,
        logger,
        getCascadeConfig,
        getCustomAgentSpec,
        onWillSend,
        store,
        dispatch,
      ]
    );
    return (
      <ArtifactCascadeContext.Provider
        value={{
          cascadeId: cascadeId,
          sendMessage: nuxesProvider,
          nuxesState: state,
          pushNuxUpdate: pushUpdate,
          logger: logger,
          logEvent: logEvent,
        }}
      >
        {children}
      </ArtifactCascadeContext.Provider>
    );
  };
  ArtifactsViewContext = React.createContext(undefined);
  useArtifactsViewContext = () => {
    var context = React.useContext(ArtifactsViewContext);
    if (context === undefined)
      throw Error("useArtifactsViewContext must be used within an ArtifactsViewProvider");
    return context;
  };
  ArtifactsViewProvider = ({
    children: children,
    ari: ari,
    contents: contents,
    artifactViewType: artifactViewType,
    onExport: onExport,
  }) => {
    var { cascadeId: cascadeId, logEvent: logEvent } = React.useContext(ArtifactCascadeContext),
      selector = useSelector(selectArtifactComments),
      dispatch = useDispatch(),
      fileExt = React.useMemo(() => UriUtils.extname(parseUri(ari.sourceUri)), [ari.sourceUri]),
      normalizedUri = React.useMemo(
        () => tryNormalizeUri(ari.sourceUri) ?? ari.sourceUri,
        [ari.sourceUri]
      ),
      reviewCommentsBatch = React.useMemo(
        () => selector[normalizedUri]?.comments ?? selector[ari.sourceUri]?.comments ?? [],
        [selector, normalizedUri, ari]
      ),
      hasReviewComments = reviewCommentsBatch.length > 0,
      submitArtifactComment = React.useCallback(
        (commentInput) => {
          var newComment = {
            id: crypto.randomUUID(),
            ari: ari,
            artifactSelection: commentInput.selection,
            comment: commentInput.comment,
            cascadeId: cascadeId,
            initialPositioning: commentInput.initInfo,
          };
          logEvent("ARTIFACT_VIEW_BATCH_COMMENT_ADDED", {
            extra: {
              comment_num_characters: commentInput.comment.length.toFixed(0),
              screen: artifactViewType,
            },
          });
          if (hasReviewComments) {
            dispatch(
              updateArtifactComments({
                type: "deltaComments",
                artifactSourceUri: ari.sourceUri,
                toAdd: [newComment],
              })
            );
          } else {
            dispatch(
              updateArtifactComments({
                type: "setComments",
                artifactSourceUri: ari.sourceUri,
                state: [newComment],
              })
            );
          }
        },
        [ari, hasReviewComments, dispatch, cascadeId, logEvent, artifactViewType]
      ),
      editComment = React.useCallback(
        (commentId, comment) => {
          var existingComment = reviewCommentsBatch.find((item) => item.id === commentId);
          if (existingComment) {
            dispatch(
              updateArtifactComments({
                type: "deltaComments",
                artifactSourceUri: ari.sourceUri,
                toAdd: [
                  {
                    ...existingComment,
                    comment: comment,
                  },
                ],
              })
            );
          }
        },
        [ari.sourceUri, dispatch, reviewCommentsBatch]
      ),
      removeBatchComment = React.useCallback(
        (commentId) => {
          dispatch(
            updateArtifactComments({
              type: "deltaComments",
              artifactSourceUri: ari.sourceUri,
              toRemoveIds: [commentId],
            })
          );
        },
        [ari.sourceUri, dispatch]
      ),
      clearReviewComments = React.useCallback(() => {
        dispatch(
          updateArtifactComments({
            type: "setComments",
            artifactSourceUri: ari.sourceUri,
            state: [],
          })
        );
      }, [ari.sourceUri, dispatch]),
      getReviewInputState = React.useCallback(
        () =>
          selector[normalizedUri]?.reviewInputState ?? selector[ari.sourceUri]?.reviewInputState,
        [selector, normalizedUri, ari.sourceUri]
      ),
      setReviewInputState = React.useCallback(
        (reviewInputState) => {
          dispatch(
            updateArtifactComments({
              type: "setReviewInput",
              artifactSourceUri: ari.sourceUri,
              reviewInputState: reviewInputState,
            })
          );
        },
        [ari.sourceUri, dispatch]
      ),
      metadata = React.useMemo(
        () =>
          selector[normalizedUri]?.artifactMetadata ?? selector[ari.sourceUri]?.artifactMetadata,
        [selector, normalizedUri, ari.sourceUri]
      );
    return (
      <ArtifactsViewContext.Provider
        value={{
          ari: ari,
          contents: contents,
          fileExt: fileExt,
          reviewCommentsBatch: reviewCommentsBatch,
          submitArtifactComment: submitArtifactComment,
          removeBatchComment: removeBatchComment,
          editComment: editComment,
          clearReviewComments: clearReviewComments,
          getReviewInputState: getReviewInputState,
          setReviewInputState: setReviewInputState,
          artifactViewType: artifactViewType,
          metadata: metadata,
          onExport: onExport,
        }}
      >
        {children}
      </ArtifactsViewContext.Provider>
    );
  };
  OptimisticTrajectoryEntry = class OptimisticTrajectoryEntryImpl {
    constructor(initialTrueState) {
      this.optimisticState = new ObservableState();
      this.trueState = new ObservableState(initialTrueState);
    }
  };
  OptimisticTrajectoryRegistry = class {
    constructor(trueStateResolver) {
      this.trueStateResolver = trueStateResolver;
      this._effects = new Map();
      this.JSC$10059__states = new Map();
      this._nextEffectId = 0;
    }
    subscribe(key) {
      var entry = this.JSC$10059__states.get(key);
      if (entry) entry.subscriptionCount++;
      else {
        let trueStateSource = this.trueStateResolver(key),
          state = new OptimisticTrajectoryEntry(trueStateSource.getState());
        this._reapplyEffects(key, state, trueStateSource.getState());
        let subscription = trueStateSource.onDidChange((trueState) => {
          state.trueState.setState(trueState);
          this._reapplyEffects(key, state, trueState);
        });
        entry = {
          state: state,
          dispose: () => {
            subscription.dispose();
            trueStateSource.dispose();
          },
          subscriptionCount: 1,
        };
        this.JSC$10059__states.set(key, entry);
      }
      return {
        state: entry.state,
        dispose: () => {
          var currentEntry = this.JSC$10059__states.get(key);
          if (currentEntry) {
            currentEntry.subscriptionCount--;
            if (currentEntry.subscriptionCount === 0) {
              currentEntry.dispose();
              this.JSC$10059__states.delete(key);
            }
          }
        },
      };
    }
    peek(key) {
      return this.JSC$10059__states.get(key)?.state;
    }
    listen(key, callback) {
      var subscription = this.subscribe(key);
      callback();
      var disposed = false;
      return () => {
        if (!disposed) {
          disposed = true;
          subscription.dispose();
        }
      };
    }
    _reapplyEffects(key, entry, state) {
      var effects = this._effects.get(key) ?? [],
        activeEffects = [];
      for (let effectEntry of effects) {
        if (effectEntry.effect.shouldDispel(state)) effectEntry.dispose();
        else {
          activeEffects.push(effectEntry);
          state = effectEntry.effect.apply(state);
        }
      }
      entry.optimisticState.setState(activeEffects.length > 0 ? state : undefined);
      this._effects.set(key, activeEffects);
    }
    dispose() {
      for (let stateEntry of this.JSC$10059__states.values()) stateEntry.dispose();
      for (let effects of this._effects.values())
        for (let effectEntry of effects) effectEntry.dispose();
      this.JSC$10059__states.clear();
      this._effects.clear();
    }
  };
  RemoveQueuedMessageEffect = class {
    constructor(targetMsgId) {
      this.JSC$10064_reapplyEmitter = new Emitter3();
      this.targetMsgIds = new Set([targetMsgId]);
    }
    init() {
      return {
        apply: (state) => {
          var agentState = state.agentState;
          return agentState?.pendingAgentMessages
            ? {
                ...state,
                agentState: {
                  ...agentState,
                  pendingAgentMessages: agentState.pendingAgentMessages.filter(
                    (pendingAgentMessage) => !this.targetMsgIds.has(pendingAgentMessage.id)
                  ),
                },
              }
            : state;
        },
        shouldDispel: (state) =>
          this.realMsgId === undefined
            ? false
            : (state = state.agentState)
              ? !state.pendingAgentMessages?.some(
                  (pendingAgentMessage) => pendingAgentMessage.id === this.realMsgId
                )
              : true,
        onDidRequestReapply: this.JSC$10064_reapplyEmitter.event,
      };
    }
  };
  RevertTrajectoryEffect = class {
    constructor(_targetStepIndex) {
      this._targetStepIndex = _targetStepIndex;
      this.JSC$10067__reapplyEmitter = new Emitter3();
      this._isDisposed = false;
    }
    init(initialState) {
      var totalStepsLength2 = this._targetStepIndex + 1,
        stepCreatedAtKey = getStepCreatedAtKey(initialState?.agentState, totalStepsLength2);
      return {
        apply: (state) => {
          var agentState = state.agentState,
            trajectorySlice = agentState?.trajectorySlice ?? createEmptyTrajectorySlice(),
            startIndex = normalizeSliceRange(
              trajectorySlice.stepsSlice,
              trajectorySlice.totalStepsLength
            ).startIndex,
            stepsInSlice = (agentState?.trajectorySlice?.stepsInSlice ?? []).slice(
              0,
              Math.max(0, totalStepsLength2 - startIndex)
            ),
            endIndexExclusive = startIndex + stepsInSlice.length;
          return {
            ...state,
            agentState: {
              ...(agentState ?? createInitialAgentState("")),
              status: cortexPb.CascadeRunStatus.IDLE,
              trajectorySlice: {
                ...trajectorySlice,
                stepsSlice:
                  endIndexExclusive >= totalStepsLength2
                    ? {
                        startIndex: startIndex,
                      }
                    : {
                        startIndex: startIndex,
                        endIndexExclusive: endIndexExclusive,
                      },
                stepsInSlice: stepsInSlice,
                totalStepsLength: totalStepsLength2,
              },
            },
          };
        },
        shouldDispel: (state) => {
          if (this._isDisposed) return true;
          var totalStepsLength = state.agentState?.trajectorySlice?.totalStepsLength ?? 0;
          if (
            totalStepsLength <= totalStepsLength2 &&
            state.agentState?.status !== cortexPb.CascadeRunStatus.RUNNING
          )
            return true;
          if (stepCreatedAtKey === undefined || totalStepsLength <= totalStepsLength2) return false;
          state = getStepCreatedAtKey(state.agentState, totalStepsLength2);
          return state !== undefined && state !== stepCreatedAtKey;
        },
        onDidRequestReapply: this.JSC$10067__reapplyEmitter.event,
      };
    }
    dispose() {
      this._isDisposed = true;
      this.JSC$10067__reapplyEmitter.fire();
    }
  };
  OptimisticStepRunningEffect = class {
    constructor(stepIndex, trajId) {
      this.stepIndex = stepIndex;
      this.trajId = trajId;
      this.JSC$10070_reapplyEmitter = new Emitter3();
    }
    init(initialState) {
      var totalStepsLength = initialState?.agentState?.trajectorySlice?.totalStepsLength ?? 0;
      initialState = initialState?.agentState?.trajectorySlice;
      var initialRequestedInteraction = undefined;
      if (initialState && (initialState = findStepInTrajectorySlice(this, initialState))) {
        initialRequestedInteraction = initialState.requestedInteraction;
      }
      return {
        apply: (state) => {
          var trajectorySlice = state.agentState;
          if (!trajectorySlice?.trajectorySlice) return state;
          trajectorySlice = trajectorySlice.trajectorySlice;
          if (this.trajId === trajectorySlice.trajectoryId) {
            {
              var stepsInSlice = trajectorySlice.stepsInSlice;
              let sliceIndex = this.stepIndex - trajectorySlice.stepsSlice.startIndex;
              if (!(sliceIndex < 0 || sliceIndex >= stepsInSlice.length)) {
                stepsInSlice = [...stepsInSlice];
                stepsInSlice[sliceIndex] = {
                  ...stepsInSlice[sliceIndex],
                  status: cortexPb.CortexStepStatus.RUNNING,
                };
                state = {
                  ...state,
                  agentState: {
                    ...state.agentState,
                    status: cortexPb.CascadeRunStatus.RUNNING,
                    trajectorySlice: {
                      ...trajectorySlice,
                      stepsInSlice: stepsInSlice,
                    },
                  },
                };
              }
            }
          } else state = markSubtrajectoryStepRunning(this, state, trajectorySlice);
          return state;
        },
        shouldDispel: (state) => {
          state = state.agentState;
          if (!state?.trajectorySlice) return true;
          state = state.trajectorySlice;
          if (state.totalStepsLength < totalStepsLength) return true;
          if ((state = findStepInTrajectorySlice(this, state))) {
            if (state.status !== cortexPb.CortexStepStatus.WAITING) state = true;
            else {
              var currentInteraction = state.requestedInteraction?.interaction;
              state = initialRequestedInteraction?.interaction;
              if (currentInteraction?.case !== "permission" || state?.case !== "permission") {
                state = currentInteraction?.case !== state?.case;
              } else {
                currentInteraction = currentInteraction.value.resource;
                state = state.value.resource;
                state =
                  currentInteraction?.action !== state?.action ||
                  currentInteraction?.target !== state?.target;
              }
            }
          } else state = true;
          return state;
        },
        onDidRequestReapply: this.JSC$10070_reapplyEmitter.event,
      };
    }
  };
  hasAgentState = (state) => state?.agentState !== undefined;
  decodedPendingMessageCache = new WeakMap();
  OptimisticUserMessageEffect = class {
    constructor(
      JSC$10083__params,
      clientMsgId = `opt-${generateUuid()}`,
      _sink,
      JSC$10083__options = {}
    ) {
      this.JSC$10083__params = JSC$10083__params;
      this.clientMsgId = clientMsgId;
      this._sink = _sink;
      this.JSC$10083__options = JSC$10083__options;
      this.JSC$10083__reapplyEmitter = new Emitter3();
      this._hasFailed = false;
      this._initialMatchingCount = 0;
      this._settled = false;
      this._holds = 0;
    }
    get clientMessageId() {
      return this.JSC$10083__params.clientMessageId || this.clientMsgId;
    }
    matches(userInput) {
      return userInput?.clientMessageId === this.clientMessageId
        ? true
        : !!userInput &&
            userInput.clientMessageId === "" &&
            matchesOptimisticMessageContent(this, userInput);
    }
    init(initialState) {
      var startStepIndex =
          this.JSC$10083__params.startStepIndex ??
          initialState?.agentState?.trajectorySlice?.totalStepsLength ??
          0,
        pendingAgentMessages = initialState?.agentState?.pendingAgentMessages ?? [],
        initialDecodedInputs = pendingAgentMessages.map(decodePendingUserInput);
      this._initialMatchingCount = countMatchingUserMessages(
        this,
        initialState?.agentState,
        initialDecodedInputs,
        Math.max(startStepIndex, getForkResumeStepIndex(initialState?.agentState))
      );
      var set = new Set(
          pendingAgentMessages
            .filter((item, index) => this.matches(initialDecodedInputs[index]))
            .map((item) => item.id)
        ),
        length = initialState?.agentState?.pendingAgentMessages?.length ?? 0,
        isQueued =
          !!this.JSC$10083__options.queued ||
          isAgentBusyForDelivery(initialState?.agentState, this.JSC$10083__params.deliveryStrategy);
      if (isQueued) {
        this._sink?.register(this.clientMsgId, this.JSC$10083__options.cancel);
      }
      return {
        apply: (optimisticStepIndices) => {
          var agentState = optimisticStepIndices.agentState,
            stepIndex = Math.max(startStepIndex, getForkResumeStepIndex(agentState)),
            trajectorySlice =
              isQueued &&
              !this._hasFailed &&
              (this._holds > 0 ||
                isAgentBusyForDelivery(agentState, this.JSC$10083__params.deliveryStrategy)),
            status = this._hasFailed
              ? isAgentStateRunning(agentState)
                ? cortexPb.CascadeRunStatus.RUNNING
                : cortexPb.CascadeRunStatus.IDLE
              : trajectorySlice
                ? (agentState?.status ?? cortexPb.CascadeRunStatus.RUNNING)
                : cortexPb.CascadeRunStatus.RUNNING,
            executorLoopStatus =
              this._hasFailed || trajectorySlice
                ? (agentState?.executorLoopStatus ?? cortexPb.CascadeRunStatus.UNSPECIFIED)
                : cortexPb.CascadeRunStatus.RUNNING,
            fullyIdle = this._hasFailed ? (agentState?.fullyIdle ?? true) : false,
            params = this.JSC$10083__params;
          var trajectoryId = agentState?.trajectorySlice?.trajectoryId;
          var clientMessageId = this.clientMessageId,
            nowMs = Date.now();
          trajectoryId = create(geminiCoderTrajectoryPb.StepSchema, {
            type: cortexPb.CortexStepType.USER_INPUT,
            metadata: create(cortexPb.CortexStepMetadataSchema, {
              sourceTrajectoryStepInfo: create(cortexPb.SourceTrajectoryStepInfoSchema, {
                trajectoryId: trajectoryId,
                stepIndex: stepIndex,
              }),
              createdAt: create(TimestampSchema, {
                seconds: BigInt(Math.floor(nowMs / 1e3)),
                nanos: (nowMs % 1e3) * 1e6,
              }),
            }),
            step: {
              case: "userInput",
              value: create(cortexPb.CortexStepUserInputSchema, {
                items: params.items,
                media: params.media ?? [],
                artifactComments: params.artifactComments ?? [],
                fileDiffComments: params.fileDiffComments ?? [],
                fileComments: params.fileComments ?? [],
                tags: params.tags ?? [],
                clientMessageId: clientMessageId,
              }),
            },
          });
          params = trajectorySlice
            ? [
                ...(agentState?.pendingAgentMessages ?? []),
                create(cortexPb.AgentMessageSchema, {
                  id: this.clientMsgId,
                  payload: {
                    case: "stepPayload",
                    value: toBinary(geminiCoderTrajectoryPb.StepSchema, trajectoryId),
                  },
                  deliveryStrategy: this.JSC$10083__params.deliveryStrategy,
                }),
              ]
            : agentState?.pendingAgentMessages;
          optimisticStepIndices = new Set([
            ...(optimisticStepIndices.optimisticStepIndices ?? []),
            ...(trajectorySlice ? [] : [stepIndex]),
          ]);
          clientMessageId = agentState?.trajectorySlice ?? createEmptyTrajectorySlice();
          nowMs = sliceContainsLastStep(clientMessageId);
          var { startIndex: startIndex } = normalizeSliceRange(
            clientMessageId.stepsSlice,
            clientMessageId.totalStepsLength
          );
          trajectorySlice = trajectorySlice
            ? clientMessageId
            : nowMs
              ? {
                  ...clientMessageId,
                  stepsInSlice: [
                    ...clientMessageId.stepsInSlice.slice(0, stepIndex - startIndex),
                    trajectoryId,
                  ],
                  totalStepsLength: stepIndex + 1,
                  stepsSlice: {
                    startIndex: startIndex,
                    endIndexExclusive: undefined,
                  },
                  lastStepType: cortexPb.CortexStepType.USER_INPUT,
                }
              : {
                  ...clientMessageId,
                  stepsInSlice: [trajectoryId],
                  totalStepsLength: stepIndex + 1,
                  stepsSlice: {
                    startIndex: -1,
                    endIndexExclusive: undefined,
                  },
                  lastStepType: cortexPb.CortexStepType.USER_INPUT,
                };
          return {
            agentState: {
              ...(agentState ?? createInitialAgentState(this.JSC$10083__params.cascadeId)),
              status: status,
              executorLoopStatus: executorLoopStatus,
              fullyIdle: fullyIdle,
              trajectorySlice: trajectorySlice,
              pendingAgentMessages: params ?? [],
            },
            optimisticStepIndices: optimisticStepIndices,
            errorInfo: this._hasFailed
              ? {
                  stepIndex: stepIndex,
                  error: this._failureError || "Failed to send",
                }
              : undefined,
          };
        },
        shouldDispel: (state) => {
          var dispel = () => {
              settleOptimisticMessage(this);
              return true;
            },
            agentState = state.agentState,
            targetStepIndex = Math.max(startStepIndex, getForkResumeStepIndex(agentState)),
            startIndex = agentState?.trajectorySlice?.totalStepsLength ?? 0;
          state = agentState?.pendingAgentMessages?.length ?? 0;
          var pendingMessages = agentState?.pendingAgentMessages ?? [],
            decodedInputs = pendingMessages.map(decodePendingUserInput),
            matchIndex = decodedInputs.findIndex(
              (item) => item?.clientMessageId === this.clientMessageId
            );
          if (matchIndex !== -1) {
            settleOptimisticMessage(this, pendingMessages[matchIndex].id);
            return true;
          }
          if (
            countMatchingUserInputSteps(
              agentState,
              0,
              (userInput) => userInput?.clientMessageId === this.clientMessageId
            ) > 0
          )
            return dispel();
          if (
            countMatchingUserMessages(this, agentState, decodedInputs, targetStepIndex) >
            this._initialMatchingCount
          ) {
            dispel = pendingMessages.filter(
              (item, index) =>
                this.matches(decodedInputs[index]) &&
                item.id &&
                !item.id.startsWith("opt-") &&
                !set.has(item.id)
            );
            settleOptimisticMessage(this, dispel.at(-1)?.id);
            return true;
          }
          if ((pendingMessages = isQueued && !this._hasFailed) && this._holds > 0) return false;
          if (startIndex < targetStepIndex)
            return this.JSC$10083__params.startStepIndex !== undefined ||
              (pendingMessages &&
                isAgentBusyForDelivery(agentState, this.JSC$10083__params.deliveryStrategy))
              ? false
              : dispel();
          if (startIndex > targetStepIndex) {
            agentState = agentState?.trajectorySlice;
            startIndex = agentState?.stepsInSlice.at(-1)?.step;
            if (!(
              agentState?.lastStepType !== cortexPb.CortexStepType.USER_INPUT ||
              (sliceContainsLastStep(agentState) &&
                startIndex?.case === "userInput" &&
                isOtherClientUserInput(this, startIndex.value))
            ))
              return dispel();
            if (agentState)
              for (
                { startIndex: startIndex } = normalizeSliceRange(
                  agentState.stepsSlice,
                  agentState.totalStepsLength
                ),
                  matchIndex = agentState.stepsInSlice.length - 1;
                matchIndex >= 0 && !(startIndex + matchIndex < targetStepIndex);
                matchIndex--
              ) {
                let step = agentState.stepsInSlice[matchIndex]?.step;
                if (step?.case === "userInput" && !isOtherClientUserInput(this, step.value))
                  return dispel();
              }
          }
          if (pendingMessages && state > length)
            for (targetStepIndex = length; targetStepIndex < state; targetStepIndex++)
              if (
                (pendingMessages = decodedInputs[targetStepIndex]) &&
                !isOtherClientUserInput(this, pendingMessages)
              )
                return dispel();
          return false;
        },
        onDidRequestReapply: this.JSC$10083__reapplyEmitter.event,
      };
    }
    hold() {
      this._holds++;
      this.JSC$10083__reapplyEmitter.fire();
      var disposed = false;
      return {
        dispose: () => {
          if (!disposed) {
            disposed = true;
            this._holds--;
            this.JSC$10083__reapplyEmitter.fire();
          }
        },
      };
    }
    markAsFailed(_failureError) {
      this._hasFailed = true;
      this._failureError = _failureError;
      settleOptimisticMessage(this);
      this.JSC$10083__reapplyEmitter.fire();
    }
    dispose() {
      settleOptimisticMessage(this);
    }
  };
  EMPTY_OPTIMISTIC_TRAJECTORY_STATE = {
    agentState: undefined,
    optimisticStepIndices: undefined,
    errorInfo: undefined,
  };
  EMPTY_OPTIMISTIC_ENTRY = {
    trueState: {
      getState: () => EMPTY_OPTIMISTIC_TRAJECTORY_STATE,
      onDidChange: () => ({
        dispose: () => {},
      }),
    },
    optimisticState: {
      getState: () => EMPTY_OPTIMISTIC_TRAJECTORY_STATE,
      onDidChange: () => ({
        dispose: () => {},
      }),
    },
  };
  OptimisticTrajectoryContext = React.createContext(null);
  createEmptyAgentStateObservable = () =>
    new ObservableState({
      agentState: undefined,
    });
  useOptimisticTrajectory = () => {
    var context = React.useContext(OptimisticTrajectoryContext);
    if (!context) throw Error("Missing OptimisticTrajectoryProvider");
    return context;
  };
  useOptimisticTrajectoryEntry = (trajectoryKey) => {
    var context = React.useContext(OptimisticTrajectoryContext);
    if (!context) throw Error("Missing OptimisticTrajectoryProvider");
    var registry = context.registry;
    context = React.useCallback(
      (onStoreChange) => (trajectoryKey ? registry.listen(trajectoryKey, onStoreChange) : () => {}),
      [registry, trajectoryKey]
    );
    var getSnapshot = React.useCallback(
      () => (trajectoryKey ? registry.peek(trajectoryKey) : undefined),
      [registry, trajectoryKey]
    );
    return React.useSyncExternalStore(context, getSnapshot) ?? EMPTY_OPTIMISTIC_ENTRY;
  };
  useOptimisticTrajectorySelector = (trajectoryKey, options) => {
    var extraArgs = [],
      { optimisticState: optimisticState, trueState: trueState } =
        useOptimisticTrajectoryEntry(trajectoryKey);
    trajectoryKey = useObservableSelector(optimisticState, {
      selector: hasAgentState,
    });
    var selector = options.selector,
      equalityFn = options.equalityFn;
    equalityFn = {
      selector: React.useCallback(
        (state, ...args) =>
          selector(
            state ?? {
              agentState: undefined,
            },
            ...args
          ),
        [selector]
      ),
      equalityFn: equalityFn,
    };
    equalityFn = useObservableSelector(optimisticState, equalityFn, ...extraArgs);
    options = useObservableSelector(trueState, options, ...extraArgs);
    return trajectoryKey ? equalityFn : options;
  };
  useApplyOptimisticRemoveQueuedMessage = () => {
    var { applyOptimisticRemoveQueuedMessage: applyOptimisticRemoveQueuedMessage } =
      useOptimisticTrajectory();
    return applyOptimisticRemoveQueuedMessage;
  };
  useResolveAgentMsgId = () => {
    var { resolveAgentMsgId: resolveAgentMsgId } = useOptimisticTrajectory();
    return resolveAgentMsgId;
  };
  WEBVIEW_GUEST_EVENTS = new Set(
    "dom-ready did-start-loading did-stop-loading will-navigate did-start-navigation did-redirect-navigation did-navigate did-navigate-in-page did-fail-load page-title-updated page-favicon-updated context-menu console-message new-window render-process-gone found-in-page".split(
      " "
    )
  );
  KEY_DESCRIPTOR_MAP = new Map([
    [
      "ArrowUp",
      {
        key: "ArrowUp",
        code: "ArrowUp",
        vk: 38,
      },
    ],
    [
      "Up",
      {
        key: "ArrowUp",
        code: "ArrowUp",
        vk: 38,
      },
    ],
    [
      "ArrowDown",
      {
        key: "ArrowDown",
        code: "ArrowDown",
        vk: 40,
      },
    ],
    [
      "Down",
      {
        key: "ArrowDown",
        code: "ArrowDown",
        vk: 40,
      },
    ],
    [
      "ArrowLeft",
      {
        key: "ArrowLeft",
        code: "ArrowLeft",
        vk: 37,
      },
    ],
    [
      "Left",
      {
        key: "ArrowLeft",
        code: "ArrowLeft",
        vk: 37,
      },
    ],
    [
      "ArrowRight",
      {
        key: "ArrowRight",
        code: "ArrowRight",
        vk: 39,
      },
    ],
    [
      "Right",
      {
        key: "ArrowRight",
        code: "ArrowRight",
        vk: 39,
      },
    ],
    [
      "Home",
      {
        key: "Home",
        code: "Home",
        vk: 36,
      },
    ],
    [
      "End",
      {
        key: "End",
        code: "End",
        vk: 35,
      },
    ],
    [
      "PageUp",
      {
        key: "PageUp",
        code: "PageUp",
        vk: 33,
      },
    ],
    [
      "PageDown",
      {
        key: "PageDown",
        code: "PageDown",
        vk: 34,
      },
    ],
    [
      "Backspace",
      {
        key: "Backspace",
        code: "Backspace",
        vk: 8,
      },
    ],
    [
      "Delete",
      {
        key: "Delete",
        code: "Delete",
        vk: 46,
      },
    ],
    [
      "Insert",
      {
        key: "Insert",
        code: "Insert",
        vk: 45,
      },
    ],
    [
      "Tab",
      {
        key: "Tab",
        code: "Tab",
        vk: 9,
      },
    ],
    [
      "Enter",
      {
        key: "Enter",
        code: "Enter",
        vk: 13,
      },
    ],
    [
      "Return",
      {
        key: "Enter",
        code: "Enter",
        vk: 13,
      },
    ],
    [
      "NumpadEnter",
      {
        key: "Enter",
        code: "NumpadEnter",
        vk: 13,
      },
    ],
    [
      "Escape",
      {
        key: "Escape",
        code: "Escape",
        vk: 27,
      },
    ],
    [
      "Esc",
      {
        key: "Escape",
        code: "Escape",
        vk: 27,
      },
    ],
    [
      " ",
      {
        key: " ",
        code: "Space",
        vk: 32,
      },
    ],
    [
      "Space",
      {
        key: " ",
        code: "Space",
        vk: 32,
      },
    ],
    [
      "Shift",
      {
        key: "Shift",
        code: "ShiftLeft",
        vk: 16,
      },
    ],
    [
      "ShiftLeft",
      {
        key: "Shift",
        code: "ShiftLeft",
        vk: 16,
      },
    ],
    [
      "ShiftRight",
      {
        key: "Shift",
        code: "ShiftRight",
        vk: 16,
      },
    ],
    [
      "Control",
      {
        key: "Control",
        code: "ControlLeft",
        vk: 17,
      },
    ],
    [
      "Ctrl",
      {
        key: "Control",
        code: "ControlLeft",
        vk: 17,
      },
    ],
    [
      "ControlLeft",
      {
        key: "Control",
        code: "ControlLeft",
        vk: 17,
      },
    ],
    [
      "ControlRight",
      {
        key: "Control",
        code: "ControlRight",
        vk: 17,
      },
    ],
    [
      "CommandOrControl",
      {
        key: "Control",
        code: "ControlLeft",
        vk: 17,
      },
    ],
    [
      "CmdOrCtrl",
      {
        key: "Control",
        code: "ControlLeft",
        vk: 17,
      },
    ],
    [
      "ControlOrMeta",
      {
        key: "Control",
        code: "ControlLeft",
        vk: 17,
      },
    ],
    [
      "Alt",
      {
        key: "Alt",
        code: "AltLeft",
        vk: 18,
      },
    ],
    [
      "Option",
      {
        key: "Alt",
        code: "AltLeft",
        vk: 18,
      },
    ],
    [
      "AltLeft",
      {
        key: "Alt",
        code: "AltLeft",
        vk: 18,
      },
    ],
    [
      "AltRight",
      {
        key: "Alt",
        code: "AltRight",
        vk: 18,
      },
    ],
    [
      "AltGraph",
      {
        key: "AltGraph",
        code: "AltRight",
        vk: 225,
      },
    ],
    [
      "Meta",
      {
        key: "Meta",
        code: "MetaLeft",
        vk: 91,
      },
    ],
    [
      "Super",
      {
        key: "Meta",
        code: "MetaLeft",
        vk: 91,
      },
    ],
    [
      "Command",
      {
        key: "Meta",
        code: "MetaLeft",
        vk: 91,
      },
    ],
    [
      "MetaLeft",
      {
        key: "Meta",
        code: "MetaLeft",
        vk: 91,
      },
    ],
    [
      "MetaRight",
      {
        key: "Meta",
        code: "MetaRight",
        vk: 92,
      },
    ],
    [
      "CapsLock",
      {
        key: "CapsLock",
        code: "CapsLock",
        vk: 20,
      },
    ],
    [
      "NumLock",
      {
        key: "NumLock",
        code: "NumLock",
        vk: 144,
      },
    ],
    [
      "ScrollLock",
      {
        key: "ScrollLock",
        code: "ScrollLock",
        vk: 145,
      },
    ],
    [
      "PrintScreen",
      {
        key: "PrintScreen",
        code: "PrintScreen",
        vk: 44,
      },
    ],
    [
      "Pause",
      {
        key: "Pause",
        code: "Pause",
        vk: 19,
      },
    ],
    [
      "ContextMenu",
      {
        key: "ContextMenu",
        code: "ContextMenu",
        vk: 93,
      },
    ],
    [
      "AudioVolumeUp",
      {
        key: "AudioVolumeUp",
        code: "AudioVolumeUp",
        vk: 175,
      },
    ],
    [
      "VolumeUp",
      {
        key: "AudioVolumeUp",
        code: "AudioVolumeUp",
        vk: 175,
      },
    ],
    [
      "AudioVolumeDown",
      {
        key: "AudioVolumeDown",
        code: "AudioVolumeDown",
        vk: 174,
      },
    ],
    [
      "VolumeDown",
      {
        key: "AudioVolumeDown",
        code: "AudioVolumeDown",
        vk: 174,
      },
    ],
    [
      "AudioVolumeMute",
      {
        key: "AudioVolumeMute",
        code: "AudioVolumeMute",
        vk: 173,
      },
    ],
    [
      "VolumeMute",
      {
        key: "AudioVolumeMute",
        code: "AudioVolumeMute",
        vk: 173,
      },
    ],
    [
      "MediaTrackNext",
      {
        key: "MediaTrackNext",
        code: "MediaTrackNext",
        vk: 176,
      },
    ],
    [
      "MediaNextTrack",
      {
        key: "MediaTrackNext",
        code: "MediaTrackNext",
        vk: 176,
      },
    ],
    [
      "MediaTrackPrevious",
      {
        key: "MediaTrackPrevious",
        code: "MediaTrackPrevious",
        vk: 177,
      },
    ],
    [
      "MediaPreviousTrack",
      {
        key: "MediaTrackPrevious",
        code: "MediaTrackPrevious",
        vk: 177,
      },
    ],
    [
      "MediaStop",
      {
        key: "MediaStop",
        code: "MediaStop",
        vk: 178,
      },
    ],
    [
      "MediaPlayPause",
      {
        key: "MediaPlayPause",
        code: "MediaPlayPause",
        vk: 179,
      },
    ],
    [
      "numdec",
      {
        key: ".",
        code: "NumpadDecimal",
        vk: 110,
      },
    ],
    [
      "NumpadDecimal",
      {
        key: ".",
        code: "NumpadDecimal",
        vk: 110,
      },
    ],
    [
      "numadd",
      {
        key: "+",
        code: "NumpadAdd",
        vk: 107,
      },
    ],
    [
      "NumpadAdd",
      {
        key: "+",
        code: "NumpadAdd",
        vk: 107,
      },
    ],
    [
      "numsub",
      {
        key: "-",
        code: "NumpadSubtract",
        vk: 109,
      },
    ],
    [
      "NumpadSubtract",
      {
        key: "-",
        code: "NumpadSubtract",
        vk: 109,
      },
    ],
    [
      "nummult",
      {
        key: "*",
        code: "NumpadMultiply",
        vk: 106,
      },
    ],
    [
      "NumpadMultiply",
      {
        key: "*",
        code: "NumpadMultiply",
        vk: 106,
      },
    ],
    [
      "numdiv",
      {
        key: "/",
        code: "NumpadDivide",
        vk: 111,
      },
    ],
    [
      "NumpadDivide",
      {
        key: "/",
        code: "NumpadDivide",
        vk: 111,
      },
    ],
    [
      "NumpadEqual",
      {
        key: "=",
        code: "NumpadEqual",
        vk: 187,
      },
    ],
    [
      "`",
      {
        key: "`",
        code: "Backquote",
        vk: 192,
      },
    ],
    [
      "~",
      {
        key: "~",
        code: "Backquote",
        vk: 192,
      },
    ],
    [
      "Backquote",
      {
        key: "`",
        code: "Backquote",
        vk: 192,
      },
    ],
    [
      "-",
      {
        key: "-",
        code: "Minus",
        vk: 189,
      },
    ],
    [
      "_",
      {
        key: "_",
        code: "Minus",
        vk: 189,
      },
    ],
    [
      "Minus",
      {
        key: "-",
        code: "Minus",
        vk: 189,
      },
    ],
    [
      "=",
      {
        key: "=",
        code: "Equal",
        vk: 187,
      },
    ],
    [
      "+",
      {
        key: "+",
        code: "Equal",
        vk: 187,
      },
    ],
    [
      "Plus",
      {
        key: "+",
        code: "Equal",
        vk: 187,
      },
    ],
    [
      "Equal",
      {
        key: "=",
        code: "Equal",
        vk: 187,
      },
    ],
    [
      "[",
      {
        key: "[",
        code: "BracketLeft",
        vk: 219,
      },
    ],
    [
      "{",
      {
        key: "{",
        code: "BracketLeft",
        vk: 219,
      },
    ],
    [
      "BracketLeft",
      {
        key: "[",
        code: "BracketLeft",
        vk: 219,
      },
    ],
    [
      "]",
      {
        key: "]",
        code: "BracketRight",
        vk: 221,
      },
    ],
    [
      "}",
      {
        key: "}",
        code: "BracketRight",
        vk: 221,
      },
    ],
    [
      "BracketRight",
      {
        key: "]",
        code: "BracketRight",
        vk: 221,
      },
    ],
    [
      "\\",
      {
        key: "\\",
        code: "Backslash",
        vk: 220,
      },
    ],
    [
      "|",
      {
        key: "|",
        code: "Backslash",
        vk: 220,
      },
    ],
    [
      "Backslash",
      {
        key: "\\",
        code: "Backslash",
        vk: 220,
      },
    ],
    [
      "IntlBackslash",
      {
        key: "\\",
        code: "IntlBackslash",
        vk: 226,
      },
    ],
    [
      ";",
      {
        key: ";",
        code: "Semicolon",
        vk: 186,
      },
    ],
    [
      ":",
      {
        key: ":",
        code: "Semicolon",
        vk: 186,
      },
    ],
    [
      "Semicolon",
      {
        key: ";",
        code: "Semicolon",
        vk: 186,
      },
    ],
    [
      "'",
      {
        key: "'",
        code: "Quote",
        vk: 222,
      },
    ],
    [
      '"',
      {
        key: '"',
        code: "Quote",
        vk: 222,
      },
    ],
    [
      "Quote",
      {
        key: "'",
        code: "Quote",
        vk: 222,
      },
    ],
    [
      ",",
      {
        key: ",",
        code: "Comma",
        vk: 188,
      },
    ],
    [
      "<",
      {
        key: "<",
        code: "Comma",
        vk: 188,
      },
    ],
    [
      "Comma",
      {
        key: ",",
        code: "Comma",
        vk: 188,
      },
    ],
    [
      ".",
      {
        key: ".",
        code: "Period",
        vk: 190,
      },
    ],
    [
      ">",
      {
        key: ">",
        code: "Period",
        vk: 190,
      },
    ],
    [
      "Period",
      {
        key: ".",
        code: "Period",
        vk: 190,
      },
    ],
    [
      "/",
      {
        key: "/",
        code: "Slash",
        vk: 191,
      },
    ],
    [
      "?",
      {
        key: "?",
        code: "Slash",
        vk: 191,
      },
    ],
    [
      "Slash",
      {
        key: "/",
        code: "Slash",
        vk: 191,
      },
    ],
    [
      "!",
      {
        key: "!",
        code: "Digit1",
        vk: 49,
      },
    ],
    [
      "@",
      {
        key: "@",
        code: "Digit2",
        vk: 50,
      },
    ],
    [
      "#",
      {
        key: "#",
        code: "Digit3",
        vk: 51,
      },
    ],
    [
      "$",
      {
        key: "$",
        code: "Digit4",
        vk: 52,
      },
    ],
    [
      "%",
      {
        key: "%",
        code: "Digit5",
        vk: 53,
      },
    ],
    [
      "^",
      {
        key: "^",
        code: "Digit6",
        vk: 54,
      },
    ],
    [
      "&",
      {
        key: "&",
        code: "Digit7",
        vk: 55,
      },
    ],
    [
      "*",
      {
        key: "*",
        code: "Digit8",
        vk: 56,
      },
    ],
    [
      "(",
      {
        key: "(",
        code: "Digit9",
        vk: 57,
      },
    ],
    [
      ")",
      {
        key: ")",
        code: "Digit0",
        vk: 48,
      },
    ],
  ]);
  ELECTRON_MOUSE_EVENT_MAP = {
    mouseDown: "mousePressed",
    contextMenu: "mousePressed",
    mouseUp: "mouseReleased",
    mouseWheel: "mouseWheel",
    mouseMove: "mouseMoved",
  };
  VALID_CSS_CURSORS = new Set(
    "alias all-scroll cell col-resize context-menu copy crosshair e-resize ew-resize grab grabbing help move n-resize ne-resize nesw-resize no-drop none not-allowed ns-resize nw-resize nwse-resize pointer progress row-resize s-resize se-resize sw-resize text vertical-text w-resize wait zoom-in zoom-out".split(
      " "
    )
  );
  webviewFullscreenHandlers = new WeakMap();
  HighStakesApprovalTracker = class {
    constructor(origin) {
      this.approvals = [];
      for (let approval of origin)
        if ((origin = extractUrlOrigin(approval?.origin)) && this.approvals.length < 4) {
          var path = typeof approval?.path === "string" ? approval.path : "";
          path = path
            ? extractUrlPathname(`${origin}${path.startsWith("/") ? "" : "/"}${path}`) || undefined
            : undefined;
          this.approvals.push({
            origin: origin,
            path: path || undefined,
            label: normalizeHighStakesLabel(approval?.label),
          });
        }
    }
    check(url, highStakesInfo, action, activeApproval) {
      if (highStakesInfo?.highStakes) {
        var origin = extractUrlOrigin(url),
          label = String(highStakesInfo.label ?? "").slice(0, 60),
          normalizedLabel = normalizeHighStakesLabel(label),
          pathname = extractUrlPathname(url);
        if (
          !activeApproval ||
          origin === "" ||
          activeApproval.origin !== origin ||
          activeApproval.path !== pathname ||
          activeApproval.label !== normalizedLabel
        ) {
          activeApproval = this.approvals.findIndex(
            (approval) =>
              origin !== "" &&
              approval.origin === origin &&
              (approval.path === undefined || approval.path === pathname) &&
              approval.label === normalizedLabel
          );
          if (activeApproval >= 0) this.approvals.splice(activeApproval, 1);
          else
            return JSON.stringify({
              origin: origin,
              url: String(url ?? ""),
              label: label,
              kind: highStakesInfo.kind ?? "purchase",
              action: action,
            });
        }
      }
    }
  };
  ALLOWED_WORKER_GLOBALS =
    "globalThis Infinity NaN undefined decodeURI decodeURIComponent encodeURI encodeURIComponent escape unescape isFinite isNaN parseFloat parseInt Object Function Boolean Symbol Error AggregateError EvalError RangeError ReferenceError SyntaxError TypeError URIError Number BigInt Math Date String RegExp Array Int8Array Uint8Array Uint8ClampedArray Int16Array Uint16Array Int32Array Uint32Array Float16Array Float32Array Float64Array BigInt64Array BigUint64Array Map Set WeakMap WeakSet ArrayBuffer SharedArrayBuffer DataView Atomics JSON WeakRef FinalizationRegistry Iterator Promise Proxy Reflect Intl setTimeout clearTimeout setInterval clearInterval queueMicrotask structuredClone atob btoa URL URLSearchParams TextEncoder TextDecoder".split(
      " "
    );
  REGEX_PREFIX_KEYWORDS = new Set(
    "case default delete do else export in instanceof new return throw typeof void yield".split(" ")
  );
  BLOCK_PREFIX_KEYWORDS = new Set("catch do else finally static try".split(" "));
  CONTROL_HEADER_KEYWORDS = new Set("catch for if switch while with".split(" "));
  VAR_DECL_KEYWORDS = new Set(["const", "let", "var"]);
  pageFacadeLoadPromise = null;
  FUNCTION_COVERAGE_ARRAY_REGEX =
    /^[^{]*\{\s*([A-Za-z_$][A-Za-z0-9_$]*)\[\d+\]\s*=\s*(?:!0|true)\s*[;,]/;
  workerSandboxIframe = null;
  workerSandboxWindowPromise = null;
  nextSandboxWorkerId = 1;
  pageAgentBundlePromise = null;
  FRAME_ARIA_REF_REGEX = /^(f[1-9]\d*)\.([A-Za-z0-9_.-]+)$/;
  YAML_FRAME_SLOT_REGEX = /^(\s*)- __agy_frame_slot__:\s*(f[1-9]\d*)\s*$/;
  LEGACY_FRAME_SLOT_REGEX = /^(\s*)__agy_legacy_frame_slot__:(f[1-9]\d*)\s*$/;
  MULTI_LABEL_PUBLIC_SUFFIXES = new Set(
    "ac.in ac.jp ac.kr ac.uk ac.za co.id co.il co.in co.jp co.ke co.kr co.nz co.th co.uk co.ve co.za com.ar com.au com.br com.cn com.co com.eg com.hk com.mx com.my com.ng com.pe com.ph com.pk com.sa com.sg com.tr com.tw com.ua com.vn edu.au edu.cn go.jp go.kr gob.mx gov.au gov.cn gov.in gov.uk gov.za ltd.uk me.uk ne.jp net.au net.cn net.in or.jp or.kr or.th org.au org.cn org.in org.nz org.uk plc.uk".split(
      " "
    )
  );
  CCTLD_SECOND_LEVEL_LABELS = new Set(
    "ac co com edu go gob gouv gov ltd me mil ne net nhs nic nom or org plc sch".split(" ")
  );
  ISOLATED_HOSTING_SUFFIXES =
    "amazonaws.com appspot.com azureedge.net azurestaticapps.net azurewebsites.net blob.core.windows.net blogspot.com cloud.goog cloudapp.net cloudflareworkers.com cloudfront.net cloudfunctions.net codesandbox.io corp.goog csb.app deno.dev firebaseapp.com firebaseio.com fly.dev framer.app github.io githubusercontent.com gitlab.io gitpod.io glitch.me google.com googleusercontent.com herokuapp.com hf.space myshopify.com netlify.app ngrok-free.app ngrok.io notion.site ondigitalocean.app onrender.com pages.dev readthedocs.io repl.co replit.dev run.app sharepoint.com stackblitz.io streamlit.app substack.com surge.sh translate.goog trycloudflare.com vercel.app web.app webcontainer.io webflow.io wixsite.com wordpress.com workers.dev".split(
      " "
    );
  UNPREFIXED_ARIA_REF_REGEX = /\[ref=(?!f[1-9]\d*\.)([A-Za-z0-9_.-]+)\]/g;
  SubframeLocatorRouter = class {
    constructor(frameRegistry, JSC$10187_stitchYamlText) {
      this.reg = frameRegistry;
      this.JSC$10187_stitchYamlText = JSC$10187_stitchYamlText;
    }
    async queryLocator(locatorSpec) {
      let frameRef = extractFrameRefFromSpec(locatorSpec);
      if (frameRef) {
        if (hasEnterFrameStep(frameRef.rewrittenSpec.steps)) {
          await syncFrameRegistry(this.reg);
        }
        let piercedSubframe = await resolvePiercedSubframe(this.reg, frameRef.alias);
        if (!piercedSubframe)
          return {
            uids: [],
          };
        let { querySpec: querySpec, trailingNthSteps: trailingNthSteps } = extractTrailingNthSteps(
            frameRef.rewrittenSpec
          ),
          subframeResult = await callSubframePageAgent(
            this,
            piercedSubframe.info.frameId,
            "queryLocator",
            querySpec
          );
        if (subframeResult.error)
          return {
            uids: [],
            error: subframeResult.error,
          };
        let uids = subframeResult.uids.map((uid) => `${frameRef.alias}.${uid}`);
        if (subframeResult.crossOriginFrames?.length) {
          let subframeRemainingSteps =
              trailingNthSteps.length > 0
                ? splitTrailingNthSteps(subframeResult.remainingSteps ?? []).baseSteps
                : (subframeResult.remainingSteps ?? []),
            subframeCrossOriginResult = await queryLocatorInCrossOriginFrames(
              this,
              subframeResult.crossOriginFrames,
              subframeRemainingSteps,
              1
            );
          if (subframeCrossOriginResult.error)
            return {
              uids: [],
              error: subframeCrossOriginResult.error,
            };
          uids.push(...subframeCrossOriginResult.uids);
        }
        return {
          uids: applyTrailingNthSteps(uids, trailingNthSteps),
        };
      }
      if (hasEnterFrameStep(locatorSpec?.steps)) {
        await syncFrameRegistry(this.reg);
      }
      let { querySpec: querySpec, trailingNthSteps: trailingNthSteps } =
          extractTrailingNthSteps(locatorSpec),
        mainResult = await callMainPageAgentMethod(this, "queryLocator", querySpec);
      if (mainResult.error || !mainResult.crossOriginFrames?.length)
        return mainResult.error || trailingNthSteps.length === 0
          ? mainResult
          : {
              ...mainResult,
              uids: applyTrailingNthSteps(mainResult.uids, trailingNthSteps),
            };
      let remainingSteps =
          trailingNthSteps.length > 0
            ? splitTrailingNthSteps(mainResult.remainingSteps ?? []).baseSteps
            : (mainResult.remainingSteps ?? []),
        crossOriginResult = await queryLocatorInCrossOriginFrames(
          this,
          mainResult.crossOriginFrames,
          remainingSteps,
          0
        );
      return crossOriginResult.error
        ? {
            uids: [],
            error: crossOriginResult.error,
          }
        : {
            uids: applyTrailingNthSteps(
              [...mainResult.uids, ...crossOriginResult.uids],
              trailingNthSteps
            ),
          };
    }
    async readLocator(uids, readKind, attrName) {
      if (!Array.isArray(uids))
        return {
          error: "uids must be an array",
        };
      attrName = attrName ?? "";
      if (readKind === "ariaSnapshot" && uids.length > 0) {
        await syncFrameRegistry(this.reg);
      }
      if (!uids.some((item) => parseAriaRef(item) !== null)) {
        var values = await callMainPageAgentMethod(this, "readLocator", uids, readKind, attrName);
        return stitchAriaSnapshotValues(this, values, readKind);
      }
      if (
        readKind === "isVisible" ||
        readKind === "isChecked" ||
        readKind === "isDisabled" ||
        readKind === "isEditable" ||
        readKind === "boundingBox"
      ) {
        if (uids.length === 0)
          return readKind === "isVisible"
            ? {
                boolValue: false,
              }
            : readKind === "boundingBox"
              ? {
                  boxValue: null,
                }
              : {};
        let ariaRef = parseAriaRef(uids[0]);
        if (!ariaRef)
          return callMainPageAgentMethod(this, "readLocator", [uids[0]], readKind, attrName);
        let piercedSubframe = await resolvePiercedSubframe(this.reg, ariaRef.alias);
        if (!piercedSubframe)
          return readKind === "isVisible"
            ? {
                boolValue: false,
              }
            : {
                error: `stale: ${uids[0]}`,
              };
        let subframeResult = await callSubframePageAgent(
          this,
          piercedSubframe.info.frameId,
          "readLocator",
          [ariaRef.localUid],
          readKind,
          attrName
        );
        if (subframeResult.error) return subframeResult;
        if (readKind === "isVisible") {
          let subframeViewportRect = await getSubframeViewportRect(this.reg, ariaRef.alias);
          return {
            boolValue:
              !!subframeResult.boolValue &&
              (subframeViewportRect ? subframeViewportRect.visible : true),
          };
        }
        if (readKind === "boundingBox" && subframeResult.boxValue) {
          let subframeViewportRect = await getSubframeViewportRect(this.reg, ariaRef.alias);
          return subframeViewportRect && !subframeViewportRect.visible
            ? {
                boxValue: null,
              }
            : {
                boxValue: {
                  x: (subframeViewportRect?.x ?? 0) + subframeResult.boxValue.x,
                  y: (subframeViewportRect?.y ?? 0) + subframeResult.boxValue.y,
                  width: subframeResult.boxValue.width,
                  height: subframeResult.boxValue.height,
                },
              };
        }
        return subframeResult;
      }
      values = [];
      for (let uid of uids) {
        let ariaRef = parseAriaRef(uid),
          readResult;
        if (ariaRef) {
          let piercedSubframe = await resolvePiercedSubframe(this.reg, ariaRef.alias);
          if (!piercedSubframe)
            return {
              error: `stale: ${uid}`,
            };
          readResult = await callSubframePageAgent(
            this,
            piercedSubframe.info.frameId,
            "readLocator",
            [ariaRef.localUid],
            readKind,
            attrName
          );
        } else
          readResult = await callMainPageAgentMethod(
            this,
            "readLocator",
            [uid],
            readKind,
            attrName
          );
        if (readResult.error)
          return {
            error: readResult.error,
          };
        let rawValue = readResult.values?.[0] ?? null,
          value =
            readKind === "ariaSnapshot" && rawValue && ariaRef
              ? rawValue.replace(UNPREFIXED_ARIA_REF_REGEX, `[ref=${ariaRef.alias}.$1]`)
              : rawValue;
        values.push(
          readKind === "ariaSnapshot" && value ? await this.JSC$10187_stitchYamlText(value) : value
        );
      }
      return {
        values: values,
      };
    }
    async queryAndReadLocator(
      locatorSpec,
      readKind,
      attrName = "",
      strict = true,
      locatorLabel = "locator"
    ) {
      if (!hasEnterFrameStep(locatorSpec?.steps) && !extractFrameRefFromSpec(locatorSpec)) {
        if (readKind === "ariaSnapshot") {
          await syncFrameRegistry(this.reg);
        }
        let mainResult = await callMainPageAgentMethod(
          this,
          "queryAndReadLocator",
          locatorSpec,
          readKind,
          attrName,
          strict,
          locatorLabel
        );
        return await stitchAriaSnapshotValues(this, mainResult, readKind);
      }
      let queryResult = await this.queryLocator(locatorSpec);
      if (queryResult.error)
        return {
          matched: false,
          error: queryResult.error,
        };
      if (queryResult.uids.length === 0)
        return readKind === "isVisible"
          ? {
              matched: true,
              boolValue: false,
            }
          : {
              matched: false,
            };
      if (strict && queryResult.uids.length > 1) {
        let locator = await this.readLocator(queryResult.uids.slice(0, 3), "describe");
        locatorSpec = "";
        if (!locator.error && locator.values?.length) {
          let descriptions = locator.values.map((value, index) => `${index + 1}) ${value ?? ""}`);
          if (queryResult.uids.length > descriptions.length) {
            descriptions.push(`... (+${queryResult.uids.length - descriptions.length} more)`);
          }
          locatorSpec = `: ${descriptions.join(", ")}`;
        }
        return {
          matched: false,
          strictError: `strict mode violation: ${locatorLabel} resolved to ${queryResult.uids.length} elements${locatorSpec} (use .first(), .nth(i), .last(), exact: true, or ref=<uid>)`,
        };
      }
      return {
        ...(await this.readLocator([queryResult.uids[0]], readKind, attrName)),
        matched: true,
      };
    }
    async queryAndReadAllLocator(locatorSpec, readKind) {
      if (!hasEnterFrameStep(locatorSpec?.steps) && !extractFrameRefFromSpec(locatorSpec))
        return callMainPageAgentMethod(this, "queryAndReadAllLocator", locatorSpec, readKind);
      let queryResult = await this.queryLocator(locatorSpec);
      return queryResult.error
        ? {
            error: queryResult.error,
          }
        : queryResult.uids.length === 0
          ? {
              values: [],
            }
          : this.readLocator(queryResult.uids, readKind);
    }
  };
  FrameRegistry = class {
    constructor(host, policyEvaluator) {
      this.host = host;
      this.navEpoch = this.nextOrdinal = 0;
      this.lastMainOrigin = this.lastMainFrameId = "";
      this.lastFocusedAlias = null;
      this.frameIdToAlias = new Map();
      this.aliasToRecord = new Map();
      this.installedSubframes = new Set();
      this.subframesWithOwners = new Set();
      this.explicitTargets = new Map();
      this.policyEvaluator = policyEvaluator;
    }
  };
  ARIA_FRAME_SLOT_REGEX = /__agy_frame_slot__:\s*(f[1-9]\d*)/;
  LEGACY_FRAME_SLOT_REGEX2 = /__agy_legacy_frame_slot__:(f[1-9]\d*)/;
  FOCUS_SENSITIVE_AGENT_METHODS = new Set(
    "focus setValue setValueAtPoint click selectText dragAndDrop".split(" ")
  );
  UID_ROUTED_PAGE_AGENT_METHODS = new Set(
    "click blur selectText scrollIntoView readState ensureCheckedAfterClick setInputFiles dispatchEvent classifyHighStakes".split(
      " "
    )
  );
  SubframePageAgentRouter = class {
    constructor(host, policyEvaluator) {
      this.host = host;
      this.reg = new FrameRegistry(host, policyEvaluator);
      this.locators = new SubframeLocatorRouter(this.reg, (yamlText) =>
        stitchAriaSnapshotFrames(this, yamlText)
      );
    }
    async snapshot(options) {
      let hasSubframes = await syncFrameRegistry(this.reg),
        mainSnapshot = await callMainPageAgent(this, "snapshot", options ?? {});
      if (!hasSubframes) return mainSnapshot;
      if (options?.format === "yaml")
        return {
          ...mainSnapshot,
          text: await stitchAriaSnapshotFrames(this, mainSnapshot.text, options),
        };
      if (!mainSnapshot.text.includes("__agy_legacy_frame_slot__:")) return mainSnapshot;
      let nestedFrameSlots = await resolveNestedFrameSlots(
        this,
        mainSnapshot.text,
        LEGACY_FRAME_SLOT_REGEX2,
        async (subframe) => {
          return (
            await callSubframePageAgent2(this, subframe.info.frameId, "snapshot", {
              ...options,
              refPrefix: `${subframe.alias}.`,
            })
          ).text;
        }
      );
      return {
        ...mainSnapshot,
        text: interpolateLegacyFrameSlots(mainSnapshot.text, nestedFrameSlots),
      };
    }
    async ariaSnapshot(options) {
      let hasSubframes = await syncFrameRegistry(this.reg),
        snapshotText = await callMainPageAgent(this, "ariaSnapshot", options ?? {});
      return hasSubframes ? stitchAriaSnapshotFrames(this, snapshotText, options) : snapshotText;
    }
    async resolve(uid, mode, options) {
      let ariaRef = parseAriaRef(uid),
        buildArgs = (targetUid) =>
          options !== undefined
            ? [targetUid, mode ?? null, options]
            : mode !== undefined
              ? [targetUid, mode]
              : [targetUid];
      if (!ariaRef) return callMainPageAgent(this, "resolve", ...buildArgs(uid));
      let piercedSubframe = await resolvePiercedSubframe(this.reg, ariaRef.alias);
      if (!piercedSubframe)
        return {
          error: "stale",
        };
      await scrollSubframeAncestorsIntoView(this, ariaRef.alias);
      let subframeViewportRect = await getSubframeViewportRect(this.reg, ariaRef.alias),
        resolved = await callSubframePageAgent2(
          this,
          piercedSubframe.info.frameId,
          "resolve",
          ...buildArgs(ariaRef.localUid)
        ).catch(() => ({
          error: "stale",
        }));
      if ("error" in resolved) return resolved;
      let resolvedX = (subframeViewportRect?.x ?? 0) + resolved.x,
        resolvedY = (subframeViewportRect?.y ?? 0) + resolved.y,
        force = !!options?.force,
        visible =
          force ||
          (!!resolved.visible && (subframeViewportRect ? subframeViewportRect.visible : true)),
        occludedBy = resolved.occludedBy;
      for (let ancestor of force ? [] : getSubframeAncestryChain(this.reg, ariaRef.alias)) {
        if (!visible) break;
        let ownerAlias = ancestor.info.ownerContextFrameId
            ? this.reg.frameIdToAlias.get(ancestor.info.ownerContextFrameId)
            : undefined,
          ownerViewportRect = ownerAlias
            ? ((await getSubframeViewportRect(this.reg, ownerAlias)) ??
              refreshSubframeDecision(this.reg, ownerAlias)?.info.viewportRect)
            : undefined,
          hitResult = await callOwnerFramePageAgent(
            this.reg,
            ancestor.info.ownerContextFrameId,
            buildPageAgentCall(
              "checkFramePointHit",
              ancestor.alias,
              resolvedX - (ownerViewportRect?.x ?? 0),
              resolvedY - (ownerViewportRect?.y ?? 0)
            ),
            {
              visible: true,
            }
          );
        if (!occludedBy && hitResult.occludedBy) {
          occludedBy = hitResult.occludedBy;
        }
        if (!hitResult.visible) {
          visible = false;
        }
      }
      uid = {
        ...resolved,
        x: resolvedX,
        y: resolvedY,
        visible: visible,
      };
      if (occludedBy) {
        uid.occludedBy = occludedBy;
      }
      return uid;
    }
    async setValue(uid, value, force) {
      let ariaRef = parseAriaRef(uid);
      if (!ariaRef) {
        this.reg.lastFocusedAlias = null;
        return callMainPageAgent(
          this,
          "setValue",
          ...(force !== undefined ? [uid, value, !!force] : [uid, value])
        );
      }
      let piercedSubframe = await resolvePiercedSubframe(this.reg, ariaRef.alias);
      if (!piercedSubframe)
        return {
          ok: false,
          error: "stale",
        };
      this.reg.lastFocusedAlias = ariaRef.alias;
      var localUid = ariaRef.localUid;
      return callSubframePageAgent2(
        this,
        piercedSubframe.info.frameId,
        "setValue",
        ...(force !== undefined ? [localUid, value, !!force] : [localUid, value])
      );
    }
    setValueAtPoint(a, b, value) {
      this.reg.lastFocusedAlias = null;
      return callMainPageAgent(this, "setValueAtPoint", Number(a) || 0, Number(b) || 0, value);
    }
    async focus(uid) {
      let ariaRef = parseAriaRef(uid);
      if (!ariaRef) {
        this.reg.lastFocusedAlias = null;
        return callMainPageAgent(this, "focus", uid);
      }
      let piercedSubframe = await resolvePiercedSubframe(this.reg, ariaRef.alias);
      if (!piercedSubframe)
        return {
          ok: false,
          error: "stale",
        };
      for (let ancestor of getSubframeAncestryChain(this.reg, ariaRef.alias))
        await callOwnerFramePageAgent(
          this.reg,
          ancestor.info.ownerContextFrameId,
          buildPageAgentCall("focusFrameOwner", ancestor.alias)
        );
      this.reg.lastFocusedAlias = ariaRef.alias;
      return callSubframePageAgent2(this, piercedSubframe.info.frameId, "focus", ariaRef.localUid);
    }
    async pressKey(key, modifiers) {
      modifiers = modifiers ?? [];
      if (this.reg.lastFocusedAlias) {
        let lastFocusedAlias = this.reg.lastFocusedAlias,
          piercedSubframe;
        try {
          piercedSubframe = await resolvePiercedSubframe(this.reg, lastFocusedAlias, {
            lift: false,
          });
        } catch (error) {
          if (refreshSubframeDecision(this.reg, lastFocusedAlias)?.decision.status !== "redacted")
            throw error;
          piercedSubframe = null;
        }
        if (piercedSubframe)
          try {
            return await callSubframePageAgent2(
              this,
              piercedSubframe.info.frameId,
              "pressKey",
              key,
              modifiers
            );
          } catch {
            undefined;
            this.reg.lastFocusedAlias = null;
          }
        else this.reg.lastFocusedAlias = null;
      }
      return callMainPageAgent(this, "pressKey", key, modifiers);
    }
    async classifyHighStakesFocused(key) {
      if (this.reg.lastFocusedAlias) {
        let piercedSubframe = await resolvePiercedSubframe(this.reg, this.reg.lastFocusedAlias);
        if (piercedSubframe)
          return attachFrameUrl(
            await callSubframePageAgent2(
              this,
              piercedSubframe.info.frameId,
              "classifyHighStakesFocused",
              key
            ),
            piercedSubframe.info.url
          );
      }
      return callMainPageAgent(this, "classifyHighStakesFocused", key);
    }
    async classifyHighStakesAtPoint(a, b) {
      let mainResult = await callMainPageAgent(
        this,
        "classifyHighStakesAtPoint",
        Number(a) || 0,
        Number(b) || 0
      );
      if (!mainResult.crossOriginFrame) return mainResult;
      await syncFrameRegistry(this.reg);
      let smallestSubframeAtPoint = findSmallestSubframeAtPoint(this, a, b),
        piercedSubframe = smallestSubframeAtPoint
          ? await resolvePiercedSubframe(this.reg, smallestSubframeAtPoint)
          : undefined;
      if (!smallestSubframeAtPoint || !piercedSubframe) return mainResult;
      let subframeViewportRect = await getSubframeViewportRect(this.reg, smallestSubframeAtPoint);
      return attachFrameUrl(
        await callSubframePageAgent2(
          this,
          piercedSubframe.info.frameId,
          "classifyHighStakesAtPoint",
          a - (subframeViewportRect?.x ?? 0),
          b - (subframeViewportRect?.y ?? 0)
        ),
        piercedSubframe.info.url
      );
    }
    async waitFor(text, timeoutMs) {
      let hasSubframes = await syncFrameRegistry(this.reg),
        timeout = Number(timeoutMs) || 0,
        piercedSubframes = hasSubframes ? getPiercedSubframes(this.reg) : [];
      return piercedSubframes.length === 0
        ? callMainPageAgent(this, "waitFor", text, timeout)
        : new Promise((resolve) => {
            var settled = false,
              promises = [
                callMainPageAgent(this, "waitFor", text, timeout).catch(() => ({
                  found: false,
                })),
                ...piercedSubframes.map((item) =>
                  callSubframePageAgent2(this, item.info.frameId, "waitFor", text, timeout).catch(
                    () => ({
                      found: false,
                    })
                  )
                ),
              ],
              remaining = promises.length;
            for (let promise of promises)
              promise.then((result) => {
                if (!settled) {
                  if (result.found) {
                    settled = true;
                    resolve({
                      found: true,
                    });
                  } else {
                    if (--remaining === 0) {
                      settled = true;
                      resolve({
                        found: false,
                      });
                    }
                  }
                }
              });
          });
    }
    async readValue(uid, expectedValue) {
      let ariaRef = parseAriaRef(uid),
        targetUid = ariaRef ? ariaRef.localUid : uid;
      uid = expectedValue !== undefined ? [targetUid, expectedValue] : [targetUid];
      if (!ariaRef) return callMainPageAgent(this, "readValue", ...uid);
      let piercedSubframe = await resolvePiercedSubframe(this.reg, ariaRef.alias);
      return piercedSubframe
        ? callSubframePageAgent2(this, piercedSubframe.info.frameId, "readValue", ...uid)
        : {
            value: "",
            error: "stale",
          };
    }
    queryLocator(spec) {
      return this.locators.queryLocator(spec);
    }
    readLocator(uids, readKind, attrName) {
      return this.locators.readLocator(uids, readKind, attrName);
    }
    queryAndReadLocator(spec, readKind, attrName = "", strict = true, locatorLabel = "locator") {
      return this.locators.queryAndReadLocator(spec, readKind, attrName, strict, locatorLabel);
    }
    queryAndReadAllLocator(spec, readKind) {
      return this.locators.queryAndReadAllLocator(spec, readKind);
    }
  };
  BrowserDriverError = class extends Error {
    constructor(code, message) {
      super(message);
      this.code = code;
      this.name = "BrowserDriverError";
      this.blocked = this.tabId = undefined;
    }
  };
  FOCUS_ON_SHADOW_HOST_SCRIPT = `/*agy:focus-on-closed-shadow-host*/(${function (doc) {
    var focusedEl = doc.activeElement;
    for (let depth = 0; focusedEl && focusedEl.shadowRoot && depth < 32; depth++) {
      let activeElement = focusedEl.shadowRoot.activeElement;
      if (!activeElement || activeElement === focusedEl) break;
      focusedEl = activeElement;
    }
    if (
      !focusedEl ||
      focusedEl === doc.body ||
      focusedEl === doc.documentElement ||
      focusedEl.shadowRoot
    )
      return false;
    doc = focusedEl.tagName;
    return (
      (doc.includes("-") ||
        /^(?:ARTICLE|ASIDE|BLOCKQUOTE|DIV|FOOTER|H[1-6]|HEADER|MAIN|NAV|P|SECTION|SPAN)$/.test(
          doc
        )) &&
      !focusedEl.hasAttribute("tabindex") &&
      !focusedEl.isContentEditable
    );
  }.toString()})(document)`;
  FOCUS_IN_CROSS_ORIGIN_FRAME_SCRIPT = `/*agy:focus-in-cross-origin-frame*/(${function (doc) {
    var current = doc;
    for (doc = 0; doc < 8; doc++) {
      current = current.activeElement;
      for (var c = 0; current && current.shadowRoot && c < 32; c++) {
        let activeElement = current.shadowRoot.activeElement;
        if (!activeElement || activeElement === current) break;
        current = activeElement;
      }
      c = current?.tagName;
      if (
        !current ||
        (c !== "IFRAME" && c !== "FRAME" && c !== "OBJECT" && c !== "EMBED" && c !== "FENCEDFRAME")
      )
        return false;
      if (c === "EMBED" || c === "FENCEDFRAME") break;
      let contentDocument;
      try {
        contentDocument = current.contentDocument;
      } catch {
        break;
      }
      if (!contentDocument) break;
      current = contentDocument;
    }
    return true;
  }.toString()})(document)`;
  UrlPolicyCurrentUrlError = class extends Error {
    constructor(code, currentUrl, reason, applied = false) {
      super(`${code}: ${reason || "current page outside the URL policy"} (${currentUrl})`);
      this.code = code;
      this.currentUrl = currentUrl;
      this.reason = reason;
      this.applied = applied;
      this.name = "UrlPolicyCurrentUrlError";
    }
  };
  documentKeyInputStateMap = new WeakMap();
  NON_TEXT_INPUT_TYPES = new Set(
    "button checkbox color file hidden image radio range reset submit".split(" ")
  );
  ELECTRON_KEY_CODE_MAP = new Map([
    ["ArrowUp", "Up"],
    ["ArrowDown", "Down"],
    ["ArrowLeft", "Left"],
    ["ArrowRight", "Right"],
    ["Home", "Home"],
    ["End", "End"],
    ["PageUp", "PageUp"],
    ["PageDown", "PageDown"],
    ["Backspace", "Backspace"],
    ["Delete", "Delete"],
    ["Insert", "Insert"],
    ["Tab", "Tab"],
    ["Enter", "Enter"],
    ["Return", "Enter"],
    ["\r", "Enter"],
    ["NumpadEnter", "Enter"],
    ["Escape", "Escape"],
    ["Esc", "Escape"],
    [" ", "Space"],
    ["Space", "Space"],
    ["Shift", "Shift"],
    ["ShiftLeft", "Shift"],
    ["ShiftRight", "Shift"],
    ["Control", "Control"],
    ["Ctrl", "Control"],
    ["ControlLeft", "Control"],
    ["ControlRight", "Control"],
    ["Alt", "Alt"],
    ["Option", "Alt"],
    ["AltLeft", "Alt"],
    ["AltRight", "Alt"],
    ["AltGraph", "Alt"],
    ["Meta", "Meta"],
    ["Super", "Meta"],
    ["Command", "Meta"],
    ["MetaLeft", "Meta"],
    ["MetaRight", "Meta"],
    ["ControlOrMeta", "CommandOrControl"],
    ["CommandOrControl", "CommandOrControl"],
    ["CmdOrCtrl", "CommandOrControl"],
    ["CapsLock", "CapsLock"],
    ["NumLock", "NumLock"],
    ["ScrollLock", "ScrollLock"],
    ["PrintScreen", "PrintScreen"],
    ["AudioVolumeUp", "VolumeUp"],
    ["AudioVolumeDown", "VolumeDown"],
    ["AudioVolumeMute", "VolumeMute"],
    ["MediaTrackNext", "MediaNextTrack"],
    ["MediaTrackPrevious", "MediaPreviousTrack"],
    ["MediaStop", "MediaStop"],
    ["MediaPlayPause", "MediaPlayPause"],
    ["Numpad0", "num0"],
    ["Numpad1", "num1"],
    ["Numpad2", "num2"],
    ["Numpad3", "num3"],
    ["Numpad4", "num4"],
    ["Numpad5", "num5"],
    ["Numpad6", "num6"],
    ["Numpad7", "num7"],
    ["Numpad8", "num8"],
    ["Numpad9", "num9"],
    ["NumpadDecimal", "numdec"],
    ["NumpadAdd", "numadd"],
    ["NumpadSubtract", "numsub"],
    ["NumpadMultiply", "nummult"],
    ["NumpadDivide", "numdiv"],
    ["NumpadEqual", "="],
    ["Backquote", "`"],
    ["Minus", "-"],
    ["Equal", "="],
    ["BracketLeft", "["],
    ["BracketRight", "]"],
    ["Backslash", "\\"],
    ["IntlBackslash", "\\"],
    ["Semicolon", ";"],
    ["Quote", "'"],
    ["Comma", ","],
    ["Period", "."],
    ["Slash", "/"],
    ["Plus", "Plus"],
  ]);
  WebviewTabAdapter = class {
    constructor(webview, options) {
      this.webview = webview;
      this.settledWithPendingSubresources = this.pageAgentInstalled = false;
      this.pendingSupersededGuestUrls = [];
      this.keyRedirectNonce = generateRandomNonce();
      this.guestKeyRedirectArmed = false;
      this.restoreFocusOnStealUntil = 0;
      this.lastNavigationResponse = null;
      this.pendingRedirectedKeys = [];
      this.hasArmedDialogPolicy = false;
      this.inFlightDialogArmCount = this.dialogPolicySeq = 0;
      this.hasArmedFileChooserPolicy = this.latestDialogPolicyEnabled = false;
      this.inFlightFileChooserArmCount = this.fileChooserPolicySeq = 0;
      this.latestFileChooserPolicyEnabled = false;
      this.captureTimeoutMs = options?.captureTimeoutMs ?? 3e3;
      this.navigationStartGraceMs = options?.navigationStartGraceMs ?? 150;
      this.explicitIsolatedWorldIpc = options?.executeJavaScriptInIsolatedWorldIpc;
      this.explicitNavIpc = options?.navIpc;
      this.tabId = options?.tabId ?? "";
      this.rootConversationId = options?.rootConversationId;
      this.pageAgentHost = {
        installPrelude: () =>
          !this.isWcvProxy && this.guestKeyRedirectArmed && this.keyRedirect
            ? `globalThis.__agyPageAgent.armKeyRedirect(${JSON.stringify(this.keyRedirectNonce)}); `
            : "",
        installStale: () => !this.pageAgentInstalled,
        onInstalled: () => {
          this.pageAgentInstalled = true;
        },
        recordLocationHref: (locationHref) => {
          if (typeof locationHref === "string" && locationHref.trim()) {
            var sameOriginGuestBaseHostUrl = this.getHostUrl().trim(),
              sameOriginGuestUrl = parseHttpUrl(sameOriginGuestBaseHostUrl);
            if (sameOriginGuestUrl) {
              if (
                (locationHref = parseHttpUrl(locationHref)) &&
                locationHref.origin === sameOriginGuestUrl.origin &&
                ((sameOriginGuestUrl = locationHref.toString()),
                (locationHref = this.sameOriginGuestUrl),
                sameOriginGuestUrl !== sameOriginGuestBaseHostUrl ||
                  locationHref ||
                  this.pendingSupersededGuestUrls.length)
              ) {
                if (
                  locationHref &&
                  locationHref !== sameOriginGuestUrl &&
                  this.pendingSupersededGuestUrls.push(locationHref) > 16
                ) {
                  this.pendingSupersededGuestUrls.shift();
                }
                this.sameOriginGuestUrl = sameOriginGuestUrl;
                this.sameOriginGuestBaseHostUrl = sameOriginGuestBaseHostUrl;
              }
            } else {
              clearSameOriginGuestState(this);
            }
          }
        },
        waitForNavigationOrSettle: (graceMs, timeoutMs) =>
          this.waitForNavigationOrSettle(graceMs, timeoutMs),
      };
      this.explicitListFramesIpc = options?.listWebviewFramesIpc;
      this.explicitExecFrameIpc = options?.executeJavaScriptInFrameIsolatedWorldIpc;
      this.subframes = new SubframePageAgentRouter(
        {
          getWebContentsId: () => getDriverWebContentsId(this),
          canAwaitWebContents: () =>
            this.isWcvProxy || typeof this.webview.whenWebContentsReady === "function",
          ensureDomReady: () => this.ensureDomReady(),
          callMainPageAgent: (script) => evalInMainPageWithAgent(this, script),
          getListFramesIpc: () => {
            var listWebviewFramesIpc = resolveListWebviewFramesIpc(this);
            if (listWebviewFramesIpc)
              return (webContentsId) =>
                this.pdfViewerUnmask?.() === true
                  ? listWebviewFramesIpc(webContentsId, {
                      pdfViewerUnmask: true,
                    })
                  : listWebviewFramesIpc(webContentsId);
          },
          getExecFrameIpc: () => {
            var execFrameIsolatedIpc = resolveExecFrameIsolatedIpc(this);
            if (execFrameIsolatedIpc)
              return (webContentsId, frameId, code, origin) =>
                this.pdfViewerUnmask?.() === true
                  ? execFrameIsolatedIpc(webContentsId, frameId, code, origin, {
                      pdfViewerUnmask: true,
                    })
                  : execFrameIsolatedIpc(webContentsId, frameId, code, origin);
          },
          ensureBundleBuilder: () => loadPageAgentScriptBuilder(),
          getExpectedVersion: () => getExpectedBundleVersion("page_agent_bundle.js"),
        },
        options?.subframePolicyEvaluator
      );
      if (typeof this.webview.addEventListener === "function") {
        let resetNavigationState = (event) => {
          if (event?.isMainFrame !== false) {
            this.pageAgentInstalled = false;
            resetSubframeRegistry(this.subframes.reg);
            clearSameOriginGuestState(this);
          }
        };
        webview = () => {
          this.settledWithPendingSubresources = false;
        };
        if (this.isWcvProxy) {
          this.webview.addEventListener("did-attach", resetNavigationState);
        }
        this.webview.addEventListener("did-navigate", resetNavigationState);
        this.webview.addEventListener("did-start-loading", () => resetNavigationState());
        this.webview.addEventListener("did-start-loading", webview);
        this.webview.addEventListener("did-stop-loading", webview);
        this.webview.addEventListener("did-fail-load", webview);
        this.webview.addEventListener("did-navigate-in-page", (event) => {
          if (event.isMainFrame !== false) {
            event = event.url;
            event =
              typeof event === "string" ? (parseHttpUrl(event)?.toString() ?? event.trim()) : "";
            event =
              this.sameOriginGuestUrl && event
                ? this.pendingSupersededGuestUrls.indexOf(event)
                : -1;
            if (event >= 0) {
              this.pendingSupersededGuestUrls.splice(0, event + 1);
              this.sameOriginGuestBaseHostUrl = this.getHostUrl().trim();
            } else {
              clearSameOriginGuestState(this);
            }
          }
        });
        if (!this.isWcvProxy) {
          let onDidNavigate = () => {
              if (this.guestKeyRedirectArmed && this.keyRedirect) {
                armGuestKeyRedirect(this);
              }
            },
            onConsoleMessage = (event) => {
              a: {
                event = event.message;
                if (typeof event === "string" && event.startsWith("__agyKeyRedirect:")) {
                  event = event.slice(17);
                  var colonIndex = event.indexOf(":");
                  if (!(colonIndex < 0 || event.slice(0, colonIndex) !== this.keyRedirectNonce)) {
                    try {
                      var payload = JSON.parse(event.slice(colonIndex + 1));
                    } catch {
                      break a;
                    }
                    if (payload.userTookOver === true) {
                      clearPendingFocusRestore(this);
                      this.pendingRedirectedKeys.length = 0;
                      this.keyRedirect = undefined;
                      this.guestKeyRedirectArmed = false;
                      this.restoreFocusOnStealUntil = 0;
                    } else if (this.keyRedirect) {
                      if ((event = this.webview.ownerDocument))
                        getDocumentKeyTracker(event).lastKeyAt = Date.now();
                      payload = typeof payload.key === "string" ? payload.key : undefined;
                      if (this.pendingMouseUpRestoreTimer !== undefined) {
                        this.pendingImmediateRestoreTarget = this.keyRedirect.element;
                        if (payload) {
                          this.pendingRedirectedKeys.push(payload);
                        }
                      } else {
                        restoreFocusAndReplayKeys(this, payload ? [payload] : undefined);
                      }
                    } else {
                      this.guestKeyRedirectArmed = true;
                      disarmGuestKeyRedirect(this);
                    }
                  }
                }
              }
            };
          this.webview.addEventListener("did-navigate", onDidNavigate);
          this.webview.addEventListener("console-message", onConsoleMessage);
          let ownerDocument = this.webview.ownerDocument,
            onFocusIn;
          if (ownerDocument) {
            getDocumentKeyTracker(ownerDocument);
            onFocusIn = (event) => {
              if (this.webview.isConnected) {
                let keyRedirect = this.keyRedirect;
                if (keyRedirect) {
                  if (isFocusInsideWebview(this, event.target)) {
                    keyRedirect.range =
                      captureElementSelectionRange(
                        keyRedirect.element.ownerDocument,
                        keyRedirect.element
                      ) ?? keyRedirect.range;
                    event =
                      isParentContainerHidden(this.webview) ||
                      (keyRedirect.element.tagName.toLowerCase() === "webview" &&
                        !isParentContainerHidden(keyRedirect.element));
                    if (
                      Date.now() <= this.restoreFocusOnStealUntil &&
                      (this.guestKeyRedirectArmed || event)
                    ) {
                      if (
                        this.guestKeyRedirectArmed &&
                        this.pendingMouseUpRestoreTimer !== undefined
                      ) {
                        this.pendingImmediateRestoreTarget = keyRedirect.element;
                      } else {
                        restoreFocusAndReplayKeys(this);
                        if (!this.guestKeyRedirectArmed) {
                          this.restoreFocusOnStealUntil = 0;
                          this.keyRedirect = undefined;
                        }
                      }
                    } else {
                      if (!this.guestKeyRedirectArmed) {
                        this.restoreFocusOnStealUntil = 0;
                        this.keyRedirect = undefined;
                      }
                    }
                  } else {
                    if (!(
                      event.target instanceof HTMLElement &&
                      event.target !== keyRedirect.element &&
                      event.target.tagName.toLowerCase() === "webview" &&
                      isParentContainerHidden(event.target)
                    )) {
                      this.restoreFocusOnStealUntil = 0;
                      disarmGuestKeyRedirect(this);
                      if (event.target !== keyRedirect.element) {
                        this.keyRedirect = undefined;
                      }
                    }
                  }
                }
              } else this.dispose();
            };
            ownerDocument.addEventListener("focusin", onFocusIn, true);
          }
          this.cleanupFocusGuardListeners = () => {
            if (typeof this.webview.removeEventListener === "function") {
              this.webview.removeEventListener("did-navigate", onDidNavigate);
              this.webview.removeEventListener("console-message", onConsoleMessage);
            }
            if (ownerDocument && onFocusIn) {
              ownerDocument.removeEventListener("focusin", onFocusIn, true);
            }
          };
        }
      }
    }
    get isWcvProxy() {
      return this.webview.dataset?.wcvProxy === "true";
    }
    async setUrlPolicy(policy, options) {
      let explicitNavIpc = this.explicitNavIpc ?? getAgentBrowserNavBridge();
      if (!explicitNavIpc) return true;
      let webContentsId = await waitForWebContentsId(this.webview);
      if (webContentsId === 0) return false;
      let policyResult = await explicitNavIpc.setPolicy({
        webContentsId: webContentsId,
        tabScopeId: options?.tabScopeId ?? "",
        policy: serializeUrlPolicy(policy),
      });
      if (policyResult.currentUrlAllowed === false)
        throw new UrlPolicyCurrentUrlError(
          policyResult.currentUrlCode ?? "NAVIGATION_NEEDS_PERMISSION",
          policyResult.currentUrl ?? "",
          policyResult.currentUrlReason ?? "",
          policyResult.applied
        );
      return policyResult.applied;
    }
    async announceNavigation(navBridge, navigation) {
      if (!(("url" in navigation && !navigation.url) || !navBridge.announceNavigation)) {
        var webContentsId = await waitForWebContentsId(this.webview, this.isWcvProxy ? 5e3 : 0);
        if (webContentsId !== 0) {
          var payload =
            "url" in navigation
              ? {
                  webContentsId: webContentsId,
                  url: navigation.url,
                }
              : {
                  webContentsId: webContentsId,
                  direction: navigation.direction,
                };
          try {
            await navBridge.announceNavigation(payload);
          } catch (error) {
            undefined;
            console.warn("[ElectronWebviewAdapter] announceNavigation failed", error);
          }
        }
      }
    }
    async clearUrlPolicy() {
      let explicitNavIpc = this.explicitNavIpc ?? getAgentBrowserNavBridge();
      if (explicitNavIpc) {
        var webContentsId = await waitForWebContentsId(this.webview, 0);
        if (webContentsId > 0) {
          await explicitNavIpc.clearPolicy({
            webContentsId: webContentsId,
          });
        }
      }
    }
    get executeJavaScriptInIsolatedWorldIpc() {
      return typeof this.explicitIsolatedWorldIpc === "function"
        ? this.explicitIsolatedWorldIpc
        : getExecIsolatedWorldIpc();
    }
    evalIsolated(code, options) {
      return options
        ? options.signal?.aborted
          ? Promise.reject(createAbortBrowserError(options.signal))
          : raceWithTimeoutAndSignal(
              evalInWebviewIsolatedWorld(this, code, options),
              "evalIsolated",
              options
            )
        : evalInWebviewIsolatedWorld(this, code);
    }
    pageAgentHooks() {
      return this.pageAgentHost;
    }
    setSubframePolicyEvaluator(policyEvaluator) {
      this.subframes.reg.policyEvaluator = policyEvaluator;
    }
    setPdfViewerUnmaskPredicate(pdfViewerUnmask) {
      this.pdfViewerUnmask = pdfViewerUnmask;
    }
    get dialogNative() {
      return getWindowOrGlobal()?.electronNative;
    }
    hasDialogSupport() {
      var dialogNative = this.dialogNative;
      return (
        typeof dialogNative?.setWebviewDialogPolicy === "function" ||
        typeof dialogNative?.onWebviewDialogOpening === "function"
      );
    }
    async setDialogPolicy(policy) {
      if (!policy.enabled) {
        this.pendingDialogPolicy = undefined;
      }
      let setWebviewDialogPolicy = this.dialogNative?.setWebviewDialogPolicy;
      if (typeof setWebviewDialogPolicy !== "function") return false;
      let seq = ++this.dialogPolicySeq;
      if ((this.latestDialogPolicyEnabled = policy.enabled)) {
        if (isWebviewBlank(this)) {
          this.pendingDialogPolicy = {
            ...policy,
          };
          return false;
        }
        this.pendingDialogPolicy = undefined;
        await this.ensureDomReady();
        if (seq !== this.dialogPolicySeq) return false;
      } else if (
        (!this.hasArmedDialogPolicy && this.inFlightDialogArmCount === 0 && isWebviewBlank(this)) ||
        (isWebContentsNotReady(this) &&
          (await waitForWebContentsReady(this.webview), seq !== this.dialogPolicySeq))
      )
        return false;
      let driverWebContentsId = getDriverWebContentsId(this);
      if (driverWebContentsId <= 0) return false;
      if (policy.enabled) {
        this.inFlightDialogArmCount++;
      }
      let timeoutId;
      try {
        let armed = await Promise.race([
          Promise.resolve(setWebviewDialogPolicy(driverWebContentsId, policy)).then(
            Boolean,
            () => false
          ),
          new Promise((resolve) => {
            timeoutId = setTimeout(() => {
              resolve(false);
            }, 1500);
          }),
        ]);
        if (seq !== this.dialogPolicySeq) {
          if (!this.latestDialogPolicyEnabled) this.hasArmedDialogPolicy = false;
          return false;
        }
        if (armed) {
          this.hasArmedDialogPolicy = policy.enabled;
        } else {
          if (!policy.enabled) {
            this.hasArmedDialogPolicy = false;
          }
        }
        return armed;
      } catch {
        undefined;
        if (!this.latestDialogPolicyEnabled) {
          this.hasArmedDialogPolicy = false;
        }
        return false;
      } finally {
        if (policy.enabled) {
          this.inFlightDialogArmCount--;
        }
        if (timeoutId !== undefined) {
          clearTimeout(timeoutId);
        }
      }
    }
    async handleDialog(request) {
      let handleWebviewDialog = this.dialogNative?.handleWebviewDialog;
      if (handleWebviewDialog && isWebContentsNotReady(this)) {
        await waitForWebContentsReady(this.webview);
      }
      let driverWebContentsId =
        typeof handleWebviewDialog === "function" ? getDriverWebContentsId(this) : 0;
      if (!handleWebviewDialog || driverWebContentsId <= 0) return false;
      try {
        return !!(await handleWebviewDialog(driverWebContentsId, request));
      } catch {
        undefined;
        return false;
      }
    }
    subscribeDialogs(listener) {
      var onWebviewDialogOpening = this.dialogNative?.onWebviewDialogOpening;
      return typeof onWebviewDialogOpening !== "function"
        ? () => {}
        : onWebviewDialogOpening((dialogEvent) => {
            var driverWebContentsId = getDriverWebContentsId(this);
            if (driverWebContentsId > 0 && dialogEvent?.webContentsId === driverWebContentsId) {
              listener(dialogEvent);
            }
          });
    }
    async getNetworkRequests() {
      let getWebviewNetworkRequests = this.dialogNative?.getWebviewNetworkRequests;
      if (getWebviewNetworkRequests && isWebContentsNotReady(this)) {
        await waitForWebContentsReady(this.webview);
      }
      let driverWebContentsId =
        typeof getWebviewNetworkRequests === "function" ? getDriverWebContentsId(this) : 0;
      if (!getWebviewNetworkRequests || driverWebContentsId <= 0) return [];
      try {
        let webviewNetworkRequests = await getWebviewNetworkRequests(driverWebContentsId);
        return Array.isArray(webviewNetworkRequests) ? webviewNetworkRequests : [];
      } catch {
        undefined;
        return [];
      }
    }
    async clearNetworkRequests() {
      let clearWebviewNetworkRequests = this.dialogNative?.clearWebviewNetworkRequests;
      if (clearWebviewNetworkRequests && isWebContentsNotReady(this)) {
        await waitForWebContentsReady(this.webview);
      }
      let driverWebContentsId =
        typeof clearWebviewNetworkRequests === "function" ? getDriverWebContentsId(this) : 0;
      if (!clearWebviewNetworkRequests || driverWebContentsId <= 0) return false;
      try {
        return !!(await clearWebviewNetworkRequests(driverWebContentsId));
      } catch {
        undefined;
        return false;
      }
    }
    subscribeNetworkRequests(listener) {
      var onWebviewNetworkRequest = this.dialogNative?.onWebviewNetworkRequest;
      return typeof onWebviewNetworkRequest !== "function"
        ? () => {}
        : onWebviewNetworkRequest((networkEvent) => {
            var driverWebContentsId = getDriverWebContentsId(this);
            if (
              driverWebContentsId > 0 &&
              networkEvent?.webContentsId === driverWebContentsId &&
              networkEvent.entry
            ) {
              listener(networkEvent.entry);
            }
          });
    }
    hasFileChooserSupport() {
      var dialogNative = this.dialogNative;
      return (
        typeof dialogNative?.setWebviewFileChooserPolicy === "function" ||
        typeof dialogNative?.setWebviewInputFiles === "function" ||
        typeof dialogNative?.onWebviewFileChooserOpened === "function"
      );
    }
    async setFileChooserPolicy(policy) {
      if (!policy.enabled) {
        this.pendingFileChooserPolicy = undefined;
      }
      let setWebviewFileChooserPolicy = this.dialogNative?.setWebviewFileChooserPolicy;
      if (typeof setWebviewFileChooserPolicy !== "function") return false;
      let seq = ++this.fileChooserPolicySeq;
      if ((this.latestFileChooserPolicyEnabled = policy.enabled)) {
        if (isWebviewBlank(this)) {
          this.pendingFileChooserPolicy = {
            ...policy,
          };
          return false;
        }
        this.pendingFileChooserPolicy = undefined;
        await this.ensureDomReady();
        if (seq !== this.fileChooserPolicySeq) return false;
      } else if (
        (!this.hasArmedFileChooserPolicy &&
          this.inFlightFileChooserArmCount === 0 &&
          isWebviewBlank(this)) ||
        (isWebContentsNotReady(this) &&
          (await waitForWebContentsReady(this.webview), seq !== this.fileChooserPolicySeq))
      )
        return false;
      let driverWebContentsId = getDriverWebContentsId(this);
      if (driverWebContentsId <= 0) return false;
      if (policy.enabled) {
        this.inFlightFileChooserArmCount++;
      }
      let timeoutId;
      try {
        let armed = await Promise.race([
          Promise.resolve(setWebviewFileChooserPolicy(driverWebContentsId, policy)).then(
            Boolean,
            () => false
          ),
          new Promise((resolve) => {
            timeoutId = setTimeout(() => {
              resolve(false);
            }, 1500);
          }),
        ]);
        if (seq !== this.fileChooserPolicySeq) {
          if (!this.latestFileChooserPolicyEnabled) this.hasArmedFileChooserPolicy = false;
          return false;
        }
        if (armed) {
          this.hasArmedFileChooserPolicy = policy.enabled;
        } else {
          if (!policy.enabled) {
            this.hasArmedFileChooserPolicy = false;
          }
        }
        return armed;
      } catch {
        undefined;
        if (!this.latestFileChooserPolicyEnabled) {
          this.hasArmedFileChooserPolicy = false;
        }
        return false;
      } finally {
        if (policy.enabled) {
          this.inFlightFileChooserArmCount--;
        }
        if (timeoutId !== undefined) {
          clearTimeout(timeoutId);
        }
      }
    }
    async handleFileChooser(request) {
      let handleWebviewFileChooser = this.dialogNative?.handleWebviewFileChooser;
      if (typeof handleWebviewFileChooser === "function" && isWebContentsNotReady(this)) {
        await waitForWebContentsReady(this.webview);
      }
      let driverWebContentsId =
        typeof handleWebviewFileChooser === "function" ? getDriverWebContentsId(this) : 0;
      if (!handleWebviewFileChooser || driverWebContentsId <= 0)
        return {
          ok: false,
          errorCode: "ACTION_FAILED",
          error: "Host file-chooser interception bridge is unavailable",
        };
      try {
        return await handleWebviewFileChooser(driverWebContentsId, request);
      } catch (error) {
        undefined;
        return {
          ok: false,
          errorCode: "ACTION_FAILED",
          error: error instanceof Error ? error.message : String(error),
        };
      }
    }
    subscribeFileChoosers(listener) {
      var onWebviewFileChooserOpened = this.dialogNative?.onWebviewFileChooserOpened;
      return typeof onWebviewFileChooserOpened !== "function"
        ? () => {}
        : onWebviewFileChooserOpened((chooserEvent) => {
            var driverWebContentsId = getDriverWebContentsId(this);
            if (driverWebContentsId > 0 && chooserEvent?.webContentsId === driverWebContentsId) {
              listener(chooserEvent);
            }
          });
    }
    async resolveUploadFiles(request) {
      let resolveWebviewUploadFiles = this.dialogNative?.resolveWebviewUploadFiles;
      if (typeof resolveWebviewUploadFiles !== "function")
        return {
          ok: false,
          errorCode: "ACTION_FAILED",
          error: "Host upload path resolver bridge is unavailable",
        };
      try {
        return await resolveWebviewUploadFiles(request);
      } catch (error) {
        undefined;
        return {
          ok: false,
          errorCode: "ACTION_FAILED",
          error: error instanceof Error ? error.message : String(error),
        };
      }
    }
    async setNativeInputFiles(request) {
      await this.ensureDomReady();
      let setWebviewInputFiles = this.dialogNative?.setWebviewInputFiles,
        driverWebContentsId =
          typeof setWebviewInputFiles === "function" ? getDriverWebContentsId(this) : 0;
      if (!setWebviewInputFiles || driverWebContentsId <= 0)
        return {
          ok: false,
          errorCode: "ACTION_FAILED",
          error: "Host native setInputFiles bridge is unavailable",
        };
      try {
        return await setWebviewInputFiles(driverWebContentsId, request);
      } catch (error) {
        undefined;
        return {
          ok: false,
          errorCode: "ACTION_FAILED",
          error: error instanceof Error ? error.message : String(error),
        };
      }
    }
    listWebMcpTools(origin, options) {
      var listWebviewWebMcpTools = this.dialogNative?.listWebviewWebMcpTools;
      return invokeHostWebMcpBridge(
        this,
        listWebviewWebMcpTools &&
          ((webContentsId) =>
            listWebviewWebMcpTools.call(this.dialogNative, webContentsId, origin)),
        options?.timeoutMs,
        options?.signal
      );
    }
    callWebMcpTool(origin, { signal: signal, ...params }) {
      var callWebviewWebMcpTool = this.dialogNative?.callWebviewWebMcpTool;
      return invokeHostWebMcpBridge(
        this,
        callWebviewWebMcpTool &&
          ((webContentsId) =>
            callWebviewWebMcpTool.call(this.dialogNative, webContentsId, origin, params)),
        params.timeoutMs,
        signal,
        params.callId
      );
    }
    waitForNavigationOrSettle(graceMs = this.navigationStartGraceMs, timeoutMs = 15e3) {
      return graceMs <= 0
        ? Promise.resolve()
        : new Promise((resolve) => {
            var settled = false,
              sawLoadStart = false,
              isActivelyLoading = () =>
                isWebviewLoading(this) && !this.settledWithPendingSubresources,
              finish = () => {
                if (!settled) {
                  settled = true;
                  clearTimeout(timeoutId);
                  if (graceTimeoutId !== undefined) {
                    clearTimeout(graceTimeoutId);
                  }
                  this.webview.removeEventListener("did-start-loading", onDidStartLoading);
                  this.webview.removeEventListener("did-stop-loading", finish);
                  this.webview.removeEventListener("did-fail-load", finish);
                  this.webview.removeEventListener("did-navigate-in-page", onDidNavigateInPage);
                  resolve();
                }
              },
              onDidStartLoading = () => {
                sawLoadStart = true;
                this.pageAgentInstalled = this.settledWithPendingSubresources = false;
                resetSubframeRegistry(this.subframes.reg);
                if (graceTimeoutId !== undefined) {
                  clearTimeout(graceTimeoutId);
                  graceTimeoutId = undefined;
                }
              },
              onDidNavigateInPage = (event) => {
                if (event.isMainFrame !== false) {
                  if (!(isActivelyLoading() || sawLoadStart)) {
                    finish();
                  }
                }
              };
            this.webview.addEventListener("did-start-loading", onDidStartLoading);
            this.webview.addEventListener("did-stop-loading", finish);
            this.webview.addEventListener("did-fail-load", finish);
            this.webview.addEventListener("did-navigate-in-page", onDidNavigateInPage);
            var timeoutId = setTimeout(finish, timeoutMs);
            if (isActivelyLoading()) {
              sawLoadStart = true;
              this.pageAgentInstalled = false;
              resetSubframeRegistry(this.subframes.reg);
            } else
              var graceTimeoutId = setTimeout(() => {
                if (!(isActivelyLoading() || sawLoadStart)) {
                  finish();
                }
              }, graceMs);
          });
    }
    async sendMouse(mouseEvent) {
      await this.ensureDomReady();
      if (mouseEvent.type !== "mouseMove" && mouseEvent.type !== "mouseWheel") {
        await assertPointNotCrossOriginFrame(this, mouseEvent);
        if (mouseEvent.type === "mouseDown") {
          this.subframes.reg.lastFocusedAlias = null;
        }
      }
      if (typeof this.webview.sendInputEvent !== "function")
        throw Error("webview.sendInputEvent is not supported");
      if (mouseEvent.type === "mouseDown") {
        let pendingImmediateRestoreTarget = await prepareHostKeyRedirect(this);
        clearPendingFocusRestore(this);
        this.pendingImmediateRestoreTarget = pendingImmediateRestoreTarget;
        if (this.guestKeyRedirectArmed && this.restoreFocusOnStealUntil > 0) {
          this.pendingMouseUpRestoreTimer = setTimeout(() => {
            flushPendingFocusRestore(this, true);
          }, 200);
        }
      }
      let inputEvent = {
        type: mouseEvent.type,
        x: Math.round(mouseEvent.x),
        y: Math.round(mouseEvent.y),
        ...(mouseEvent.button
          ? {
              button: mouseEvent.button,
            }
          : {}),
        ...(mouseEvent.clickCount !== undefined
          ? {
              clickCount: mouseEvent.clickCount,
            }
          : {}),
        ...(mouseEvent.deltaX !== undefined
          ? {
              deltaX: mouseEvent.deltaX,
            }
          : {}),
        ...(mouseEvent.deltaY !== undefined
          ? {
              deltaY: mouseEvent.deltaY,
            }
          : {}),
        ...(mouseEvent.type === "mouseWheel"
          ? {
              canScroll: true,
            }
          : {}),
        ...(mouseEvent.modifiers
          ? {
              modifiers: mouseEvent.modifiers,
            }
          : {}),
      };
      try {
        await this.webview.sendInputEvent(inputEvent);
      } catch (error) {
        undefined;
        if (mouseEvent.type === "mouseDown") flushPendingFocusRestore(this, true);
        throw error;
      }
      if (
        (mouseEvent.type === "mouseDown" && !this.guestKeyRedirectArmed) ||
        mouseEvent.type === "mouseUp"
      ) {
        flushPendingFocusRestore(this);
      }
    }
    dispose() {
      clearPendingFocusRestore(this);
      this.restoreFocusOnStealUntil = this.pendingRedirectedKeys.length = 0;
      this.keyRedirect = undefined;
      if (this.guestKeyRedirectArmed && this.webview.isConnected) {
        disarmGuestKeyRedirect(this);
      } else {
        this.guestKeyRedirectArmed = false;
      }
      this.cleanupFocusGuardListeners?.();
      this.cleanupFocusGuardListeners = undefined;
    }
    async sendKey(keyEvent) {
      await this.ensureDomReady();
      if (keyEvent.type === "keyDown") {
        await assertFocusNotInCrossOriginFrame(this, "Keyboard input");
      }
      if (typeof this.webview.sendInputEvent !== "function")
        throw Error("webview.sendInputEvent is not supported");
      var type = keyEvent.type;
      if (keyEvent.type === "char") var keyCode = keyEvent.keyCode;
      else {
        var keyCode2 = keyEvent.keyCode;
        let mappedKeyCode = ELECTRON_KEY_CODE_MAP.get(keyCode2);
        keyCode =
          mappedKeyCode !== undefined
            ? mappedKeyCode
            : /^Key[A-Z]$/.test(keyCode2)
              ? keyCode2.slice(3).toLowerCase()
              : /^Digit[0-9]$/.test(keyCode2)
                ? keyCode2.slice(5)
                : keyCode2;
      }
      let inputEvent = {
        type: type,
        keyCode: keyCode,
        ...(keyEvent.modifiers
          ? {
              modifiers: keyEvent.modifiers,
            }
          : {}),
      };
      if (keyEvent.type === "keyDown") {
        await announceAgentKeyToGuest(this);
      }
      await this.webview.sendInputEvent(inputEvent);
    }
    async insertText(text) {
      await this.ensureDomReady();
      await assertFocusNotInCrossOriginFrame(this, "Text input");
      if (typeof this.webview.insertText !== "function")
        throw Error("webview.insertText is not supported");
      await this.webview.insertText(text);
    }
    async setViewportSize(size) {
      let width = Math.min(8192, Math.max(1, Math.round(size.width))),
        height = Math.min(8192, Math.max(1, Math.round(size.height))),
        isProxyWebview = isWcvProxyWebview(this.webview);
      if (typeof this.webview.setViewportSize === "function") {
        if (
          (await this.webview.setViewportSize({
            width: width,
            height: height,
          })) === false
        ) {
          await this.clearViewportSize();
          return false;
        }
        if (!isProxyWebview) {
          let style = this.webview.style;
          if (style) {
            style.width = `${width}px`;
            style.height = `${height}px`;
            style.minWidth = `${width}px`;
            style.minHeight = `${height}px`;
            style.maxWidth = `${width}px`;
            style.maxHeight = `${height}px`;
          }
        }
        return true;
      }
      if (!isProxyWebview) {
        let style = this.webview.style;
        if (style) {
          style.width = `${width}px`;
          style.height = `${height}px`;
          style.minWidth = `${width}px`;
          style.minHeight = `${height}px`;
          style.maxWidth = `${width}px`;
          style.maxHeight = `${height}px`;
        }
      }
      await new Promise((resolve) => {
        setTimeout(resolve, 0);
      });
    }
    async clearViewportSize() {
      if (!isWcvProxyWebview(this.webview)) {
        let style = this.webview.style;
        if (style) {
          style.width = "100%";
          style.height = "100%";
          style.minWidth = "";
          style.minHeight = "";
          style.maxWidth = "";
          style.maxHeight = "";
        }
      }
      if (typeof this.webview.setViewportSize === "function") {
        await this.webview.setViewportSize(null);
      } else {
        await new Promise((resolve) => {
          setTimeout(resolve, 0);
        });
      }
    }
    exitHtmlFullscreen() {
      return exitPageHtmlFullscreen((code, options) => this.evalIsolated(code, options));
    }
    async capture(options) {
      await this.ensureDomReady();
      if (typeof this.webview.capturePage !== "function")
        throw Error("CAPTURE_FAILED: webview.capturePage is not supported");
      if (!options?.skipFullscreenExit) {
        await this.exitHtmlFullscreen();
      }
      let clientWidth = this.webview.clientWidth || 800,
        clientHeight = this.webview.clientHeight || 600,
        isDocumentHidden = typeof document !== "undefined" && document.hidden === true,
        maxAttempts = isDocumentHidden ? 1 : 2,
        attemptTimeoutMs = isDocumentHidden
          ? Math.min(this.captureTimeoutMs, 400)
          : this.captureTimeoutMs,
        lastError;
      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        let timeoutId,
          promise = new Promise((resolve, reject) => {
            timeoutId = setTimeout(() => {
              reject(Error("CAPTURE_FAILED: capturePage timed out"));
            }, attemptTimeoutMs);
          });
        try {
          let capturedImage = await Promise.race([this.webview.capturePage(), promise]);
          if (timeoutId !== undefined) {
            clearTimeout(timeoutId);
          }
          if (!capturedImage || capturedImage.isEmpty?.() === true) {
            lastError = Error("CAPTURE_EMPTY: capturePage returned an empty image");
            if (attempt < maxAttempts) {
              await new Promise((resolve) => {
                setTimeout(resolve, 15);
              });
              continue;
            }
            throw lastError;
          }
          let subframeRectsPromise = getNonPierceableSubframeRects(this.subframes.reg).catch(
              () => null
            ),
            imageSize =
              typeof capturedImage.getSize === "function"
                ? capturedImage.getSize()
                : {
                    width: clientWidth,
                    height: clientHeight,
                  },
            hasClientSize = this.webview.clientWidth > 0 && this.webview.clientHeight > 0,
            measuredWidth = hasClientSize
              ? this.webview.clientWidth
              : imageSize.width || clientWidth,
            measuredHeight = hasClientSize
              ? this.webview.clientHeight
              : imageSize.height || clientHeight,
            isProxyWebview = isWcvProxyWebview(this.webview),
            requestedViewportSize = sanitizeViewportSize(options?.viewportSize),
            resolvedViewportSize = isProxyWebview
              ? resolveWebviewViewportSize(this.webview, requestedViewportSize)
              : null,
            defaultView = this.webview.ownerDocument?.defaultView,
            zoomLevel = isProxyWebview ? getWindowZoomLevel(defaultView) : 1,
            devicePixelRatio = defaultView?.devicePixelRatio ?? 1,
            pixelScale =
              isProxyWebview && Number.isFinite(devicePixelRatio) && devicePixelRatio > zoomLevel
                ? devicePixelRatio / zoomLevel
                : 1,
            scaledCssWidth =
              imageSize.width > 0
                ? Math.max(1, Math.round(imageSize.width / pixelScale))
                : clientWidth,
            scaledCssHeight =
              imageSize.height > 0
                ? Math.max(1, Math.round(imageSize.height / pixelScale))
                : clientHeight,
            width =
              resolvedViewportSize !== null
                ? resolvedViewportSize.width || scaledCssWidth
                : hasClientSize
                  ? measuredWidth
                  : (requestedViewportSize?.width ?? measuredWidth),
            height =
              resolvedViewportSize !== null
                ? resolvedViewportSize.height || scaledCssHeight
                : hasClientSize
                  ? measuredHeight
                  : (requestedViewportSize?.height ?? measuredHeight);
          var outputImage = capturedImage,
            didNativeCrop = false;
          let clip = options?.clip,
            pixelCropRect,
            croppedCssWidth,
            croppedCssHeight,
            croppedCssRect;
          if (clip && clip.width > 0 && clip.height > 0) {
            let bitmapWidth = Math.max(1, imageSize.width || width),
              bitmapHeight = Math.max(1, imageSize.height || height),
              scaleX = width > 0 ? bitmapWidth / width : 1,
              scaleY = height > 0 ? bitmapHeight / height : 1,
              cropX = Math.max(0, Math.min(bitmapWidth - 1, Math.round(clip.x * scaleX))),
              cropY = Math.max(0, Math.min(bitmapHeight - 1, Math.round(clip.y * scaleY))),
              width2 = Math.max(
                1,
                Math.min(
                  bitmapWidth - cropX,
                  Math.max(
                    cropX + 1,
                    Math.min(bitmapWidth, Math.round((clip.x + clip.width) * scaleX))
                  ) - cropX
                )
              ),
              height2 = Math.max(
                1,
                Math.min(
                  bitmapHeight - cropY,
                  Math.max(
                    cropY + 1,
                    Math.min(bitmapHeight, Math.round((clip.y + clip.height) * scaleY))
                  ) - cropY
                )
              );
            pixelCropRect = {
              x: cropX,
              y: cropY,
              width: width2,
              height: height2,
            };
            croppedCssWidth = Math.max(1, Math.round(width2 / scaleX));
            croppedCssHeight = Math.max(1, Math.round(height2 / scaleY));
            croppedCssRect = {
              x: cropX / scaleX,
              y: cropY / scaleY,
              width: width2 / scaleX,
              height: height2 / scaleY,
            };
            if (typeof capturedImage.crop === "function")
              try {
                outputImage = capturedImage.crop(pixelCropRect);
                didNativeCrop = true;
              } catch {
                outputImage = capturedImage;
              }
          }
          if (
            !pixelCropRect &&
            (imageSize.width > 1024 || imageSize.height > 1024) &&
            typeof outputImage.resize === "function"
          )
            try {
              outputImage = outputImage.resize(
                imageSize.width >= imageSize.height
                  ? {
                      width: 1024,
                      quality: "good",
                    }
                  : {
                      height: 1024,
                      quality: "good",
                    }
              );
            } catch {}
          let pngBase64 = "";
          if (typeof outputImage.toDataURL === "function") {
            let dataUrl = outputImage.toDataURL();
            if (dataUrl) {
              pngBase64 = stripDataUrlPrefix(dataUrl);
            }
          }
          if (!pngBase64 && typeof outputImage.toPNG === "function") {
            let pngBytes = outputImage.toPNG();
            if (pngBytes && pngBytes.length > 0) {
              pngBase64 = encodeUint8ArrayToBase64(pngBytes);
            }
          }
          if (!pngBase64) {
            lastError = Error("CAPTURE_EMPTY: capturePage produced empty PNG data");
            if (attempt < maxAttempts) {
              await new Promise((resolve) => {
                setTimeout(resolve, 15);
              });
              continue;
            }
            throw lastError;
          }
          let didCanvasCrop = false;
          if (
            pixelCropRect &&
            !didNativeCrop &&
            typeof document !== "undefined" &&
            typeof Image === "function"
          ) {
            let cropRect = pixelCropRect;
            pngBase64 = await new Promise((resolve) => {
              var image = new Image();
              image.onload = () => {
                try {
                  let element = document.createElement("canvas");
                  element.width = cropRect.width;
                  element.height = cropRect.height;
                  let context = element.getContext("2d");
                  if (context) {
                    context.drawImage(
                      image,
                      cropRect.x,
                      cropRect.y,
                      cropRect.width,
                      cropRect.height,
                      0,
                      0,
                      cropRect.width,
                      cropRect.height
                    );
                    var croppedDataUrl = element.toDataURL("image/png");
                    didCanvasCrop = !!croppedDataUrl;
                    resolve(croppedDataUrl ? stripDataUrlPrefix(croppedDataUrl) : pngBase64);
                  } else resolve(pngBase64);
                } catch {
                  resolve(pngBase64);
                }
              };
              image.onerror = () => resolve(pngBase64);
              image.src = `data:image/png;base64,${pngBase64}`;
            });
          }
          outputImage = didNativeCrop || didCanvasCrop;
          didNativeCrop = {
            x: 0,
            y: 0,
            width: width,
            height: height,
          };
          let subframeRects = await subframeRectsPromise,
            maskedPngBase64 =
              subframeRects &&
              (await maskSubframeRectsInPng(
                pngBase64,
                (outputImage && croppedCssRect) || didNativeCrop,
                subframeRects
              ));
          if (!maskedPngBase64)
            throw Error("CAPTURE_FAILED: could not mask restricted cross-origin subframes");
          pngBase64 = maskedPngBase64;
          return {
            pngBase64: pngBase64,
            width: (outputImage && croppedCssWidth) || width,
            height: (outputImage && croppedCssHeight) || height,
          };
        } catch (error) {
          if (timeoutId !== undefined) {
            clearTimeout(timeoutId);
          }
          let errorMessage = error instanceof Error ? error.message : String(error);
          lastError =
            errorMessage.startsWith("CAPTURE_EMPTY") || errorMessage.startsWith("CAPTURE_FAILED")
              ? error instanceof Error
                ? error
                : Error(errorMessage)
              : Error(`CAPTURE_FAILED: ${errorMessage}`);
          let isUnknownVizError = !isDocumentHidden && errorMessage.includes("UnknownVizError");
          if (isUnknownVizError && maxAttempts < 5) {
            maxAttempts = 5;
          }
          if (errorMessage.includes("timed out") || attempt >= maxAttempts) throw lastError;
          if (isUnknownVizError && typeof this.webview.executeJavaScript === "function") {
            let rafTimeoutId;
            try {
              await Promise.race([
                this.webview
                  .executeJavaScript(
                    "new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(true))))"
                  )
                  .catch(() => {}),
                new Promise((resolve) => {
                  rafTimeoutId = setTimeout(resolve, 80);
                }),
              ]);
            } finally {
              undefined;
              if (rafTimeoutId !== undefined) {
                clearTimeout(rafTimeoutId);
              }
            }
          }
          let retryDelayMs = isUnknownVizError ? 40 * attempt : 15;
          await new Promise((resolve) => {
            setTimeout(resolve, retryDelayMs);
          });
        }
      }
      throw lastError ?? Error("CAPTURE_FAILED: capturePage failed after retries");
    }
    getLastNavigationResponse() {
      return this.lastNavigationResponse;
    }
    navigate(request, options) {
      return options
        ? performWebviewNavigation(this, {
            ...request,
            signal: request.signal ?? options.signal,
            waitUntil: request.waitUntil ?? options.waitUntil,
            timeoutMs: request.timeoutMs ?? options.timeoutMs,
          })
        : performWebviewNavigation(this, request);
    }
    async syncGuestLocation() {
      if (this.pageAgentInstalled && !isWebviewLoading(this) && !isWebviewBlank(this))
        try {
          await evalInMainPageWithAgent(this, buildGetLocationHrefScript());
        } catch {}
    }
    getPageInfo() {
      return {
        url: this.getUrl(),
        title: this.getTitle(),
        loading: isWebviewLoading(this),
      };
    }
    waitForLoadState(state, options) {
      if (options?.signal?.aborted) return Promise.reject(createAbortBrowserError(options.signal));
      if (!isWebviewLoading(this)) return Promise.resolve();
      var eventNames =
          state === "domcontentloaded"
            ? ["dom-ready", "did-stop-loading", "did-fail-load"]
            : ["did-stop-loading", "did-fail-load"],
        onLoadEvent = () => {},
        promise = new Promise((resolve) => {
          onLoadEvent = (event) => {
            event = event?.type === "did-fail-load" ? event : undefined;
            if (!(
              event?.isMainFrame === false ||
              (event?.errorCode === -3 && isWebviewLoading(this))
            )) {
              resolve();
            }
          };
        });
      for (let eventName of eventNames) this.webview.addEventListener(eventName, onLoadEvent);
      return raceWithTimeoutAndSignal(promise, `waitForLoadState(${state})`, {
        timeoutMs: options?.timeoutMs && options.timeoutMs > 0 ? options.timeoutMs : 15e3,
        signal: options?.signal,
      }).finally(() => {
        for (let eventName of eventNames) this.webview.removeEventListener(eventName, onLoadEvent);
      });
    }
    async captureScreenshot(options) {
      if (options?.signal?.aborted) throw createAbortBrowserError(options.signal);
      let captureResult = await raceWithTimeoutAndSignal(this.capture(), "captureScreenshot", {
        signal: options?.signal,
      });
      if (options?.signal?.aborted) throw createAbortBrowserError(options.signal);
      let binaryString = atob(captureResult.pngBase64),
        uint8Array = new Uint8Array(binaryString.length);
      for (options = 0; options < binaryString.length; options++)
        uint8Array[options] = binaryString.charCodeAt(options);
      var pngBytes = uint8Array;
      if (pngBytes.length < 24 || pngBytes[0] !== 137 || pngBytes[1] !== 80)
        var pngSize = undefined;
      else {
        var dataView = new DataView(pngBytes.buffer, pngBytes.byteOffset, pngBytes.byteLength);
        pngSize = {
          width: dataView.getUint32(16),
          height: dataView.getUint32(20),
        };
      }
      return {
        png: pngBytes,
        widthPx: pngSize?.width ?? captureResult.width,
        heightPx: pngSize?.height ?? captureResult.height,
        cssWidth: captureResult.width,
        cssHeight: captureResult.height,
      };
    }
    getHostUrl() {
      try {
        let url = this.webview.getURL?.();
        if (url) return url;
      } catch {}
      return this.webview.src || "";
    }
    getUrl() {
      var hostUrl = this.getHostUrl();
      if (this.sameOriginGuestUrl !== undefined) {
        let trimmedHostUrl = hostUrl.trim(),
          origin = parseHttpUrl(trimmedHostUrl)?.origin;
        if (
          origin &&
          parseHttpUrl(this.sameOriginGuestUrl)?.origin === origin &&
          (this.sameOriginGuestBaseHostUrl === undefined ||
            trimmedHostUrl === this.sameOriginGuestBaseHostUrl)
        )
          return this.sameOriginGuestUrl;
        clearSameOriginGuestState(this);
      }
      return hostUrl;
    }
    getTitle() {
      try {
        if (typeof this.webview.getTitle === "function") return this.webview.getTitle() || "";
      } catch {}
      return "";
    }
    ensureDomReady(timeoutMs = 5e3, signal, skipWebContentsWait = false) {
      if (signal?.aborted) return Promise.reject(getAbortError(signal));
      if (!skipWebContentsWait && isWebContentsNotReady(this)) {
        let deadline = Date.now() + Math.max(0, timeoutMs);
        return waitForWebContentsReady(this.webview, timeoutMs, signal).then(() => {
          var remainingMs = Math.max(0, deadline - Date.now());
          return remainingMs > 0 ? this.ensureDomReady(remainingMs, signal, true) : undefined;
        });
      }
      return getWebviewUrl(this) !== undefined
        ? Promise.resolve()
        : new Promise((resolve, reject) => {
            var settled = false,
              cleanup = () => {
                clearTimeout(timeoutId);
                this.webview.removeEventListener("did-attach", onReady);
                this.webview.removeEventListener("dom-ready", onReady);
                this.webview.removeEventListener("did-stop-loading", onReady);
                signal?.removeEventListener("abort", onAbort);
              },
              onReady = () => {
                if (!settled) {
                  settled = true;
                  cleanup();
                  if (signal?.aborted) {
                    reject(getAbortError(signal));
                  } else {
                    resolve();
                  }
                }
              },
              onAbort = () => {
                if (!settled) {
                  settled = true;
                  cleanup();
                  reject(getAbortError(signal));
                }
              };
            if (this.isWcvProxy) {
              this.webview.addEventListener("did-attach", onReady);
            }
            this.webview.addEventListener("dom-ready", onReady);
            this.webview.addEventListener("did-stop-loading", onReady);
            signal?.addEventListener("abort", onAbort, {
              once: true,
            });
            var timeoutId = setTimeout(onReady, timeoutMs);
          });
    }
  };
  PageAgentClient = class {
    constructor(tab, hooks = {}) {
      this.tab = tab;
      this.hooks = hooks;
    }
    invoke(script) {
      return invokePageAgentScript((code) => this.tab.evalIsolated(code), this.hooks, script);
    }
    snapshot(options) {
      return this.invoke(`globalThis.__agyPageAgent.snapshot(${JSON.stringify(options ?? {})})`);
    }
    resolve(uid, mode, options) {
      var invoke = this.invoke;
      uid = `globalThis.__agyPageAgent.resolve(${options !== undefined ? `${JSON.stringify(uid)}, ${mode !== undefined ? JSON.stringify(mode) : "null"}, ${JSON.stringify(options)}` : mode !== undefined ? `${JSON.stringify(uid)}, ${JSON.stringify(mode)}` : JSON.stringify(uid)})`;
      return invoke.call(this, uid);
    }
    setValue(uid, value, force) {
      var invoke = this.invoke;
      uid = `globalThis.__agyPageAgent.setValue(${force !== undefined ? `${JSON.stringify(uid)}, ${JSON.stringify(value)}, ${JSON.stringify(!!force)}` : `${JSON.stringify(uid)}, ${JSON.stringify(value)}`})`;
      return invoke.call(this, uid);
    }
    setValueAtPoint(a, b, value) {
      return this.invoke(
        `globalThis.__agyPageAgent.setValueAtPoint(${Number(a) || 0}, ${Number(b) || 0}, ${JSON.stringify(value)})`
      );
    }
    focus(uid) {
      return this.invoke(`globalThis.__agyPageAgent.focus(${JSON.stringify(uid)})`);
    }
    pressKey(key, modifiers) {
      var invoke = this.invoke;
      key = `globalThis.__agyPageAgent.pressKey(${JSON.stringify(key)}, ${JSON.stringify(modifiers ?? [])})`;
      return invoke.call(this, key);
    }
    waitFor(text, timeoutMs) {
      var invoke = this.invoke;
      text = `globalThis.__agyPageAgent.waitFor(${JSON.stringify(text)}, ${Number(timeoutMs) || 0})`;
      return invoke.call(this, text);
    }
    waitForDomSettle(options) {
      return awaitDomSettleSafely(
        this.invoke(`globalThis.__agyPageAgent.waitForDomSettle(${JSON.stringify(options ?? {})})`)
      );
    }
    readValue(uid, expectedValue) {
      var invoke = this.invoke;
      uid = `globalThis.__agyPageAgent.readValue(${expectedValue !== undefined ? `${JSON.stringify(uid)}, ${JSON.stringify(expectedValue)}` : JSON.stringify(uid)})`;
      return invoke.call(this, uid);
    }
    queryLocator(query) {
      return this.invoke(`globalThis.__agyPageAgent.queryLocator(${JSON.stringify(query)})`);
    }
    readLocator(uids, property, arg) {
      var invoke = this.invoke;
      uids = `globalThis.__agyPageAgent.readLocator(${JSON.stringify(uids)}, ${JSON.stringify(property)}, ${JSON.stringify(arg ?? "")})`;
      return invoke.call(this, uids);
    }
    callPageAgentMethod(method, args = []) {
      return invokePageAgentMethod((script) => this.invoke(script), method, args);
    }
    getLocationHref() {
      return this.invoke(buildGetLocationHrefScript());
    }
    async waitForNavigationOrSettle(graceMs, timeoutMs) {
      if (this.hooks.waitForNavigationOrSettle)
        return this.hooks.waitForNavigationOrSettle(graceMs, timeoutMs);
      await new Promise((resolve) => {
        setTimeout(resolve, graceMs);
      });
      if (this.tab.getPageInfo?.().loading && this.tab.waitForLoadState) {
        await this.tab
          .waitForLoadState("load", {
            timeoutMs: timeoutMs,
          })
          .catch(() => {});
      }
    }
  };
  browserHoleAncestorsByDoc = new WeakMap();
  attributeFilter =
    "style class hidden aria-hidden data-base-ui-inert data-state data-open data-closed data-starting-style data-ending-style data-side-panel-open data-aux-pane-open data-split-transition data-browser-occluder data-wcv-tab-overlay open".split(
      " "
    );
  documentDispatchStateMap = new WeakMap();
  nextBrowserAnchorId = 0;
  WebviewPool = class {
    constructor() {
      this.doc = document;
      this.entries = new Map();
      this.container = null;
      this.defaultUseWcvBrowser = false;
      this.shownTick = 0;
      this.evictionScheduled = false;
      this.pendingWcvHides = new Set();
      this.wcvHideFlushScheduled = false;
      this.lastShownWcvScope = null;
      this.lastShownWcvDomReady = false;
      this.logEvent = this.recordError = null;
      if (this.doc.body) {
        ensureWebviewPoolContainer(this);
      }
    }
    acquire(key, options) {
      var overlayHost =
          options.wcvBridge ??
          this.defaultWcvBridge ??
          getWcvBrowserBridge(this.doc.defaultView ?? globalThis),
        useWcvBrowser = !!((options.useWcvBrowser ?? this.defaultUseWcvBrowser) && overlayHost),
        entry = this.entries.get(key),
        pinned = entry?.pinned === true;
      if (!(
        !entry ||
        (entry.partition === options.partition && !!entry.useWcvBrowser === useWcvBrowser)
      )) {
        this.dispose(key);
      }
      entry = this.entries.get(key);
      if (!entry) {
        let wrapper = this.doc.createElement("div");
        wrapper.style.position = "fixed";
        wrapper.style.display = "none";
        wrapper.style.overflow = "clip";
        if (useWcvBrowser) {
          wrapper.style.pointerEvents = "none";
        }
        let webview;
        if (useWcvBrowser && overlayHost) {
          var remoteWcvController = createWcvBrowserProxy(this.doc, key, options, overlayHost);
          webview = remoteWcvController.webview;
          remoteWcvController = remoteWcvController.controller;
          if (pinned) {
            remoteWcvController.setPinned(true);
          }
        } else {
          webview = this.doc.createElement("webview");
          webview.setAttribute("partition", options.partition);
          if (options.allowPopups) webview.setAttribute("allowpopups", "");
          if (options.navGuardGuest)
            webview.setAttribute(
              "webpreferences",
              options.navGuardGuestNonce
                ? `agentNavGuest=yes, agentNavGuestNonce=${options.navGuardGuestNonce}`
                : "agentNavGuest=yes"
            );
          webview.src = options.initialUrl;
        }
        webview.style.width = "100%";
        webview.style.height = "100%";
        webview.style.backgroundColor = useWcvBrowser ? "transparent" : "#ffffff";
        webview.style.colorScheme = "light";
        wrapper.appendChild(webview);
        overlayHost = this.doc.createElement("div");
        overlayHost.dataset.testid = "builtin-browser-overlay-host";
        overlayHost.style.position = "absolute";
        overlayHost.style.inset = "0";
        overlayHost.style.pointerEvents = "none";
        wrapper.appendChild(overlayHost);
        ensureWebviewPoolContainer(this).appendChild(wrapper);
        let rafId = null,
          cancelPendingRaf = () => {
            if (rafId !== null && typeof cancelAnimationFrame === "function") {
              cancelAnimationFrame(rafId);
              rafId = null;
            }
          },
          handleFullscreenExit = () => {
            var currentEntry = this.entries.get(key);
            if (currentEntry && currentEntry.placeholder) {
              cancelPendingRaf();
              restorePooledWebviewLayout(this, key);
              if (typeof requestAnimationFrame === "function") {
                rafId = requestAnimationFrame(() => {
                  rafId = null;
                  restorePooledWebviewLayout(this, key);
                });
              }
            }
          },
          handleFullscreenChange = (event) => {
            if (
              !this.doc.fullscreenElement &&
              event.target instanceof Node &&
              wrapper.contains(event.target)
            ) {
              handleFullscreenExit();
            }
          };
        webview.addEventListener("leave-html-full-screen", handleFullscreenExit);
        this.doc.addEventListener("fullscreenchange", handleFullscreenChange);
        let newEntry = {
          key: key,
          wrapper: wrapper,
          webview: webview,
          partition: options.partition,
          overlayHost: overlayHost,
          placeholder: null,
          lastShownAt: ++this.shownTick,
          domReady: false,
          pinned: pinned,
          onDidAttach: () => syncPoolEntryWebContentsId(this, newEntry, true),
          onDomReady: () => {
            newEntry.domReady = true;
            if (newEntry.useWcvBrowser && newEntry.placeholder !== null) {
              this.lastShownWcvDomReady = true;
            }
            syncPoolEntryWebContentsId(this, newEntry, true);
            if (!newEntry.useWcvBrowser) {
              newEntry.webview.setAudioMuted(newEntry.placeholder === null);
            }
          },
          onRenderProcessGone: (reason) => {
            reason = reason.details?.reason ?? reason.reason;
            reason =
              typeof reason === "string" && /^[a-z0-9_-]{1,64}$/i.test(reason) ? reason : "unknown";
            this.logEvent?.(analyticsEvents.BROWSER_CRASH, {
              extra: {
                engine: "webview",
                reason: reason,
              },
            });
          },
          disposeFullscreenListeners: () => {
            cancelPendingRaf();
            webview.removeEventListener("leave-html-full-screen", handleFullscreenExit);
            this.doc.removeEventListener("fullscreenchange", handleFullscreenChange);
          },
          remoteWcvController: remoteWcvController,
          useWcvBrowser: useWcvBrowser,
        };
        webview.addEventListener("did-attach", newEntry.onDidAttach);
        webview.addEventListener("dom-ready", newEntry.onDomReady);
        webview.addEventListener("render-process-gone", newEntry.onRenderProcessGone);
        entry = newEntry;
        this.entries.set(key, entry);
      }
      return entry.webview;
    }
    has(key) {
      return this.entries.has(key);
    }
    get(key) {
      return this.entries.get(key)?.webview;
    }
    show(lastShownWcvScope, placeholder) {
      var entry = this.entries.get(lastShownWcvScope);
      if (entry) {
        entry.disposePlaceholderObserver?.();
        entry.disposePlaceholderObserver = undefined;
        entry.placeholder = placeholder;
        entry.lastShownAt = ++this.shownTick;
        var style = entry.wrapper.style,
          isPlaceholderActive = () =>
            entry.placeholder === placeholder && !this.isPlaceholderCollapsed(placeholder),
          recordBounds = () => {
            if (isPlaceholderActive()) {
              let clientWidth = placeholder.clientWidth,
                clientHeight = placeholder.clientHeight;
              if (clientWidth > 0 && clientHeight > 0) {
                recordAnchoredWebviewBounds(this, entry, clientWidth, clientHeight);
              }
            }
          },
          applyAnchorPositioning = () => {
            recordBounds();
            var setProperty = style.setProperty;
            var anchorName = placeholder.style.getPropertyValue("anchor-name");
            if (!anchorName) {
              anchorName = `--builtin-browser-anchor-${nextBrowserAnchorId++}`;
              placeholder.style.setProperty("anchor-name", anchorName);
            }
            setProperty.call(style, "position-anchor", anchorName);
            style.setProperty("top", "anchor(top)");
            style.setProperty("left", "anchor(left)");
            style.setProperty("width", "anchor-size(width)");
            style.setProperty("height", "anchor-size(height)");
            style.setProperty("position-visibility", "anchors-visible");
            style.setProperty("position-visibility", "anchor-visible");
            style.opacity = "";
            style.pointerEvents = entry.useWcvBrowser ? "none" : "";
            style.zIndex = "";
            style.display = "block";
            entry.overlayHost.style.display = "block";
            entry.overlayHost.inert = false;
          };
        if (entry.useWcvBrowser || isPlaceholderActive()) applyAnchorPositioning();
        else {
          var k = Number.parseInt(style.width, 10),
            l = Number.parseInt(style.height, 10);
          k =
            entry.lastAnchoredWidth && entry.lastAnchoredWidth > 0
              ? entry.lastAnchoredWidth
              : k > 0
                ? k
                : 1024;
          l =
            entry.lastAnchoredHeight && entry.lastAnchoredHeight > 0
              ? entry.lastAnchoredHeight
              : l > 0
                ? l
                : 768;
          style.removeProperty("position-anchor");
          style.removeProperty("position-visibility");
          style.top = "0px";
          style.left = "0px";
          style.width = `${k}px`;
          style.height = `${l}px`;
          style.opacity = "0.005";
          style.pointerEvents = "none";
          style.zIndex = "0";
          style.display = "block";
          entry.overlayHost.style.display = "none";
          entry.overlayHost.inert = true;
        }
        if (!entry.useWcvBrowser) {
          let reanchorScheduled = false,
            syncPlaceholderLayout = () => {
              if (isPlaceholderActive()) {
                recordBounds();
                if (!(reanchorScheduled || style.getPropertyValue("position-anchor") !== "")) {
                  reanchorScheduled = true;
                  queueMicrotask(() => {
                    reanchorScheduled = false;
                    if (style.getPropertyValue("position-anchor") === "" && isPlaceholderActive()) {
                      applyAnchorPositioning();
                    }
                  });
                }
              }
            },
            resizeObserver =
              typeof ResizeObserver === "function"
                ? new ResizeObserver(syncPlaceholderLayout)
                : undefined;
          for (
            l = placeholder;
            l && (resizeObserver?.observe(l), l !== this.doc.body);
            l = l.parentElement
          );
          let mutationObserver =
            (l =
              typeof placeholder.closest === "function"
                ? placeholder.closest("[data-side-panel-open], [data-aux-pane-open]")
                : null) && typeof MutationObserver === "function"
              ? new MutationObserver(syncPlaceholderLayout)
              : undefined;
          mutationObserver?.observe(l, {
            attributes: true,
            attributeFilter: ["data-side-panel-open", "data-aux-pane-open", "style", "class"],
          });
          let onTransitionEnd = (event) => {
            if (event.target instanceof Node && event.target.contains(placeholder)) {
              syncPlaceholderLayout();
            }
          };
          this.doc.addEventListener("transitionend", onTransitionEnd, true);
          entry.disposePlaceholderObserver = () => {
            resizeObserver?.disconnect();
            mutationObserver?.disconnect();
            this.doc.removeEventListener("transitionend", onTransitionEnd, true);
          };
        }
        l = false;
        if (entry.useWcvBrowser) {
          this.pendingWcvHides.delete(lastShownWcvScope);
          lastShownWcvScope = extractBrowserPoolScope(lastShownWcvScope);
          if (
            (this.lastShownWcvScope !== null && this.lastShownWcvScope !== lastShownWcvScope) ||
            (this.lastShownWcvDomReady && !entry.domReady)
          )
            l = true;
          k =
            typeof placeholder.closest === "function" &&
            placeholder.closest('[data-side-panel-open="false"], [data-aux-pane-open="false"]') !==
              null;
          k =
            !(
              entry.webview.style.visibility === "hidden" ||
              entry.wrapper.style.visibility === "hidden"
            ) &&
            !k &&
            getElementVisibleBounds(placeholder, this.doc.defaultView).visible;
          for (let pendingKey of [...this.pendingWcvHides]) {
            this.pendingWcvHides.delete(pendingKey);
            let pendingEntry = this.entries.get(pendingKey),
              isScopeChanged = extractBrowserPoolScope(pendingKey) !== lastShownWcvScope,
              isSwitchingToUnready = !!pendingEntry?.domReady && !entry.domReady;
            if (!k || isScopeChanged || isSwitchingToUnready) {
              if (pendingEntry && pendingEntry.placeholder === null)
                pendingEntry.remoteWcvController?.hide();
              if (isScopeChanged || isSwitchingToUnready) l = true;
            }
          }
          this.lastShownWcvScope = lastShownWcvScope;
          this.lastShownWcvDomReady = entry.domReady;
        }
        entry.remoteWcvController?.show(
          placeholder,
          entry.overlayHost,
          l
            ? {
                deferHoleUntilShown: true,
              }
            : undefined
        );
        if (entry.domReady && !entry.useWcvBrowser) {
          entry.webview.setAudioMuted(false);
        }
      }
    }
    hide(key, options) {
      var entry = this.entries.get(key);
      if (entry) {
        var style = entry.wrapper.style,
          f =
            entry.placeholder !== null &&
            entry.placeholder.isConnected &&
            !this.isPlaceholderCollapsed(entry.placeholder) &&
            style.getPropertyValue("position-anchor") !== "",
          width = f && entry.placeholder !== null ? entry.placeholder.clientWidth : 0;
        f = f && entry.placeholder !== null ? entry.placeholder.clientHeight : 0;
        var hasValidSize = width > 0 && f > 0;
        if (hasValidSize && entry.placeholder !== null) {
          var k = recordAnchoredWebviewBounds(this, entry, width, f),
            l =
              entry.webview.style.visibility === "hidden" ||
              entry.wrapper.style.visibility === "hidden",
            m =
              entry.webview.dataset.wcvLastGuestWidth !== undefined ||
              entry.webview.dataset.wcvLastGuestHeight !== undefined;
          if (entry.remoteWcvController != null && (!l || m)) {
            l = getElementVisibleBounds(entry.placeholder, this.doc.defaultView);
            let guestHeight = (m = l.visible && l.boundsCss.width > 0 && l.boundsCss.height > 0)
              ? l.boundsCss.height
              : f;
            entry.webview.dataset.wcvLastGuestWidth = String(
              Math.max(1, Math.round((m ? l.boundsCss.width : width) * k))
            );
            entry.webview.dataset.wcvLastGuestHeight = String(
              Math.max(1, Math.round(guestHeight * k))
            );
          }
        }
        l = Number.parseInt(style.width, 10);
        k = Number.parseInt(style.height, 10);
        width = hasValidSize
          ? width
          : entry.lastAnchoredWidth && entry.lastAnchoredWidth > 0
            ? entry.lastAnchoredWidth
            : l > 0
              ? l
              : 1024;
        f = hasValidSize
          ? f
          : entry.lastAnchoredHeight && entry.lastAnchoredHeight > 0
            ? entry.lastAnchoredHeight
            : k > 0
              ? k
              : 768;
        entry.disposePlaceholderObserver?.();
        entry.disposePlaceholderObserver = undefined;
        entry.placeholder = null;
        style.display = "none";
        style.removeProperty("position-anchor");
        style.removeProperty("position-visibility");
        style.top = "0px";
        style.left = "0px";
        style.width = `${width}px`;
        style.height = `${f}px`;
        if (!entry.useWcvBrowser) {
          entry.overlayHost.style.display = "none";
          entry.overlayHost.inert = true;
        }
        if (options?.coalesceTabSwitch && entry.useWcvBrowser && entry.remoteWcvController) {
          entry.remoteWcvController.prepareHide?.();
          this.pendingWcvHides.add(key);
          scheduleWcvHideFlush(this);
        } else {
          this.pendingWcvHides.delete(key);
          entry.remoteWcvController?.hide();
        }
        if (entry.domReady && !entry.useWcvBrowser) {
          entry.webview.setAudioMuted(true);
        }
        scheduleWebviewPoolEviction(this);
      }
    }
    dispose(key) {
      this.pendingWcvHides.delete(key);
      var entry = this.entries.get(key);
      if (entry) {
        entry.disposePlaceholderObserver?.();
        entry.disposePlaceholderObserver = undefined;
        entry.placeholder = null;
        entry.disposeFullscreenListeners();
        entry.remoteWcvController?.dispose();
        entry.webview.removeEventListener("did-attach", entry.onDidAttach);
        entry.webview.removeEventListener("dom-ready", entry.onDomReady);
        entry.webview.removeEventListener("render-process-gone", entry.onRenderProcessGone);
        entry.wrapper.remove();
        this.entries.delete(key);
      }
    }
    pin(key) {
      if ((key = this.entries.get(key))) {
        key.pinned = true;
        key.remoteWcvController?.setPinned(true);
      }
    }
    unpin(key) {
      if ((key = this.entries.get(key)) && key.pinned) {
        key.pinned = false;
        key.remoteWcvController?.setPinned(false);
        scheduleWebviewPoolEviction(this);
      }
    }
    isPinned(key) {
      return this.entries.get(key)?.pinned === true;
    }
    isPlaceholderCollapsed(element) {
      var placeholder = null;
      for (let entry of this.entries.values())
        if (entry.webview === element) {
          if (!entry.placeholder) return false;
          placeholder = entry.placeholder;
          break;
        }
      if (!placeholder) {
        if (element.tagName?.toLowerCase() === "webview" || element.dataset?.wcvProxy === "true")
          return false;
        placeholder = element;
      }
      if (
        !placeholder.isConnected ||
        (typeof placeholder.closest === "function" &&
          placeholder.closest('[data-side-panel-open="false"], [data-aux-pane-open="false"]') !==
            null)
      )
        return true;
      var { boundsCss: boundsCss, visible: visible } = getElementVisibleBounds(
        placeholder,
        this.doc.defaultView
      );
      return visible
        ? false
        : boundsCss.width < 2
          ? true
          : placeholder.style.height !== "" || placeholder.getBoundingClientRect().height >= 2;
    }
    keys() {
      return [...this.entries.keys()];
    }
  };
  webviewPoolInstance = null;
  SAFE_CONVERSATION_ID_REGEX = /^[A-Za-z0-9._-]+$/;
  textEncoder = new TextEncoder();
  SCHEMA_HINT_IGNORED_KEYS = new Set(["description", "title", "examples"]);
  AGENT_BROWSER_FATAL_ERROR_REGEX =
    /^(USER_TAKEOVER|NAVIGATION_(NEEDS_PERMISSION|BLOCKED)|ERR_DISALLOWED_URL)$/;
  BLOCKING_SURFACE_ERROR_REGEX =
    /^(NAVIGATION_NEEDS_PERMISSION|PAYMENT_PAGE_BLOCKED|BOT_CHECK_DETECTED|COMPLIANCE_SURFACE_BLOCKED)$/;
  BOT_CHECK_REGEX =
    /challenges\.cloudflare\.com|turnstile|arkoselabs|data-sitekey|bot[-_]check|captcha|verify you are human|i(?:'m| am) not a robot|i am human|human verification/i;
  COMPLIANCE_SURFACE_REGEX =
    /\/compliance\/|mainsail\.exceedlms\.com|annual[- ]security[- ]exam|compliance[-_ ]quiz|mandatory[- ]training|mandatory compliance|compliance (?:exam|training)|i attest that|submit attestation|compliance-submit/i;
  UNTRUSTED_DELIMITER_TAG_REGEX =
    /<\s*\/?\s*(?:untrusted_page_content|webview_browser_ephemeral_perception)\b(?:[^>]{0,128}>)?/gi;
  CONTROL_AND_FORMAT_CHAR_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\p{Cf}]/gu;
  ANY_CONTROL_OR_FORMAT_CHAR_REGEX = /[\u0000-\u001F\u007F-\u009F\p{Cf}]/u;
  DEFAULT_TAB_CURSOR_STATE = {
    active: false,
    x: 70,
    y: 60,
    phase: "idle",
    pressed: false,
    clickSeq: 0,
    moveDurationMs: 420,
  };
  BROWSING_WAYPOINT_COORDS = [
    {
      x: 340,
      y: 110,
    },
    {
      x: 190,
      y: 260,
    },
    {
      x: 420,
      y: 185,
    },
    {
      x: 260,
      y: 145,
    },
  ];
  EMPTY_STEP_INTENTS = [];
  PASSIVE_BROWSER_ACTIONS = new Set(
    "get_state get-state list-tabs close-tab close release-tab".split(" ")
  );
  BROWSING_CURSOR_ACTIONS = new Set(
    "click click-pixel dblclick-pixel hover hover-pixel fill type press scroll select select_option".split(
      " "
    )
  );
  NAVIGATION_CURSOR_ACTIONS = new Set("open new-tab navigate back forward reload".split(" "));
  LOCATOR_QUERY_METHODS = new Set([
    "queryLocator",
    "queryAndReadLocator",
    "queryAndReadAllLocator",
    "readLocator",
  ]);
  URL_BINDING_SNAPSHOT_METHODS = new Set(["snapshot", "ariaSnapshot"]);
  AgentBrowserError = class extends Error {
    constructor(code, message, tab) {
      super(message || code);
      this.name = "AgentBrowserError";
      this.code = code;
      this.tab = tab;
    }
  };
  PROTECTED_IDP_HOST_PATTERNS =
    "accounts.google.com myaccount.google.com accounts.youtube.com gds.google.com login.microsoftonline.com login.live.com appleid.apple.com *.okta.com *.oktapreview.com *.okta-emea.com *.auth0.com".split(
      " "
    );
  PUBLIC_IDP_DOCS_HOSTS =
    "developer.okta.com docs.okta.com help.okta.com support.okta.com status.okta.com docs.auth0.com developer.auth0.com help.auth0.com support.auth0.com community.auth0.com status.auth0.com".split(
      " "
    );
  PAYMENT_PROVIDER_HOSTS =
    "js.stripe.com hooks.stripe.com checkout.stripe.com buy.stripe.com invoice.stripe.com m.stripe.network checkoutshopper-live.adyen.com checkoutshopper-live-us.adyen.com checkoutshopper-live-au.adyen.com checkoutshopper-live-apse.adyen.com checkoutshopper-live-in.adyen.com checkoutshopper-test.adyen.com assets.braintreegateway.com paypal.com pay.google.com payments.google.com js.checkout.com pay.checkout.com".split(
      " "
    );
  PROTECTED_INTERNAL_HOSTS = [
    "sso.google.com",
    "login.google.com",
    "mainsail.exceedlms.com",
    "metadata.google.internal",
    "metadata.goog",
  ];
  SENSITIVE_QUERY_PARAM_REGEX =
    /^(?:access_token|id_token|refresh_token|token|auth|key|api_key|apikey|client_secret|secret|password|passwd|pwd|code|session|session_id|sessionid|sid|sig|signature|x-goog-signature|x-goog-credential|uberproxy_token|xsrf|csrf|saml[-_]?response)$/i;
  SENSITIVE_HTTP_HEADER_REGEX =
    /^(?:cookie|set-cookie2?|authorization|proxy-authorization|www-authenticate|proxy-authenticate|x-goog-.*|x-google-.*|x-csrf-.*|x-xsrf-.*|csrf-token|xsrf-token|x-uberproxy-.*|x-api-key|api-key)$/i;
  SENSITIVE_KEY_TOKEN_REGEX =
    /(?:^|[-_])(?:cookie|auth|token|secret|api[-_]?key|session|csrf|xsrf|password|credential|uberproxy)(?:$|[-_])/i;
  AUTH_SCHEME_TOKEN_REGEX = /\b(Bearer|Basic)\s+[A-Za-z0-9._~+/=-]{8,}/gi;
  GOOGLE_OAUTH_TOKEN_REGEX = /\bya29\.[A-Za-z0-9_-]{12,}/g;
  JWT_TOKEN_REGEX = /\beyJ[A-Za-z0-9_-]{8,}\.eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}/g;
  networkRequestFallbackSeqMap = new WeakMap();
  __S.Yrb = -1;
  CONSOLE_UNTRUSTED_TAG_REGEX =
    /<\s*\/?\s*(?:untrusted_page_content|webview_browser_ephemeral_perception)\b(?:[^>]{0,128}>)?/gi;
  CONSOLE_LOG_URL_REGEX = /\b(?:blob:)?(?:https?|wss?|ftp|file):\/\/[^\s"'<>`\\\u2026]+/gi;
}
