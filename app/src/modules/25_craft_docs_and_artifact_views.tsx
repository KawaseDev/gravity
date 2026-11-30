// @ts-nocheck
/*
 * Antigravity v2.34.0 — Pre-build ES Module (25_craft_docs_and_artifact_views)
 * Description: Craft Docs, Math.uuid, artifact & diagram renderers (ELK.js un-bundled to npm)
 * Top-level functions: 644 | JSX elements: 312 | Exports: 65 | Imports from 19 modules
 */

import { React } from "../runtime/vendors";
import { __S } from "../runtime/sharedState";
import {
  Ca,
  googInherits,
  toBinary,
  base64Encode,
  identity,
  create,
  fromBinary,
  googGlobal,
  googTypeOf,
  useAgentManagerServices,
  googIsObject,
  googPartial,
} from "./01_closure_runtime_and_contexts";
import {
  uiErrorIds,
  Emitter3,
  parseUri,
  uriFrom2,
  timestampDate,
  normalizeUri2,
  fromJsonString,
  fromJson,
  toJsonString,
} from "./04_protobuf_xstate_diff";
import {
  CustomThemeSeedsSchema,
  CreateDirectoryRequestSchema,
  errorFromJson,
  endStreamFromJson,
  requestHeader,
  trailerDemux,
  validateResponse,
  runUnaryCall,
  runStreamingCall,
  useFeatureManager,
  getJsonOptions,
  trailerParse,
  findTrailerError,
  options3,
  set3,
  ReadDirRequestSchema,
  LanguageServerService,
  getMendelExperimentProvider,
  isMendelFlagEnabled,
  DeleteAllUserDataRequestSchema,
  GetUserDataDeletionStatusRequestSchema,
  getIsExtensionView,
  encodeEnvelope,
  isRemoteControl,
  connectErrorFrom,
  isInIframe,
  ConnectError,
  getRemoteControlBasePath,
  createEnvelopeReadableStream,
  PostOnboardingStateSchema,
  appendHeaders,
  StatUriRequestSchema,
  createContextValues,
  createMethodUrl,
  createClientMethodSerializers,
  createClient,
  isGeminiAppHost,
  ObservableState,
} from "./05_connectrpc_services";
import {
  selectInheritedBrowserTabs,
  getSidePanelPane,
  getPanelScopeKey,
  initialTrajectorySummariesState,
  selectTrajectorySummariesState,
  createScript,
  arrayLastIndexOf,
  arrayRemove,
  setErrorSeverity,
  enhanceError,
  resultEqualityCheck,
  arrayIndexOf,
  useSelector,
  objectUrlFromSafeSource2,
  getTerminalTabId,
  useObservableState,
  selectIsSidePanelOpen,
  useSettingsState,
  useGetSettingsState,
  usePrefValueStrict,
  isAuxTabContentDisabled,
  FileSystemProvidersContext,
  sortTabsByOrder,
  resolveActiveTab,
  getSidePanelV2Pane,
  getTrajectoryWorkspaceUris,
} from "./06_redux_settings_zod";
import { SymbolIcon, fnv1aHash } from "./07_icons_and_svg_primitives";
import {
  ThrottledDelayer,
  timeout,
  selectSettingsContextProjectId,
  selectColorThemeMode,
  isVoiceSessionActive,
} from "./08_ui_primitives_floating_date";
import { CompactTooltipBaseUi } from "./09_agent_state_and_modals";
import { useStableUuid } from "./10_window_render_artifacts";
import {
  useIsMobileLayout,
  Popover,
  PopoverTrigger2,
  PopoverContent,
} from "./11_tanstack_dnd_browser_history";
import {
  useTabSearchParam,
  useIsAuxPaneRedesignEnabled,
  usePanelScope,
} from "./12_comments_find_editor";
import {
  ToggleGroupSettingRow,
  PreferenceToggleGroupSetting,
  useIsSettingVisible,
  SettingsPageLayout,
  SettingsCard,
  SelectDropdown,
  SettingsRow,
  SettingsDropdownRow,
  SettingsSection,
  ToggleGroup,
  ToggleSwitch,
  useAuxPaneFeatureFlags,
  useOpenAuxTab,
} from "./13_dev_controls_and_flags";
import { TerminalStoreContext, useViewActiveTerminalId } from "./14_terminal_settings_onboarding";
import {
  serviceDesc,
  ExtensionApiService,
  createComputerPermissionsClient,
} from "./15_xterm_terminal_engine";
import {
  displayResolver3,
  handlePointerEnter,
  useThemeMode,
  handleSelect,
  useUpdateThemeMode,
  subscribeTypefaceChange,
  useCustomThemeSeeds,
  useUpdateCustomThemeSeeds,
  options8,
  displayResolver2,
  useAuxPaneTerminalTabs,
  activeThemePresets,
  LEGACY_LIGHT_THEME_SEEDS,
  LEGACY_DARK_THEME_SEEDS,
  defaults,
  defaults2,
  DEFAULT_THEME_NAMES,
  useOptionalCustomizationsStore,
  useAuxPanePinnedTabs,
  useResolvedPinnedAuxTabs,
  reapplyActiveTheme,
  toPinnableTabDescriptor,
  subscribeThemeStorage,
  stripDefaultThemeSeeds,
  getTypefaceSnapshot,
} from "./16_customizations_fastpick_sidebar";
import {
  hostClientIdentity,
  WebSocketDialError,
  WebSocketTransport,
  createHostClientInterceptor,
} from "./17_markdown_unified_remark";
import { getRelativeLuminance, Color } from "./19_onboarding_and_chat_steps_a";
import { sinkValue } from "./22_best_of_n_and_conversation_ui";
import { registry, appRouter, onNavigate, navigateReplace } from "./24_voice_dock_and_hub_chrome";
import { resetSeenNuxs, writeJetboxAppState } from "./26_hub_app_and_theme_bootstrap";
export let hostMessageOneofFields;
export let githubComponent;
export let customLinks;
export let ConsoleLogsMessage;
export let mount;
export let mount2;
export let ThemeCustomizer;
export let IframeMessage;
export let InstancesQueryMessage;
export let InstancesResponseMessage;
export let NativeNotificationService;
export let SelectInstanceMessage;
export let RESETTABLE_URL_PARAMS;
export let WebNotificationService;
export let UiReadyMessage;
export let AgentServiceClient;
export let UrlNavigateMessage;
export let UrlResponseMessage;
export let UserThemePreferenceChangeMessage;
let jspbArrayStateKey;
let JspbBinaryCodec;
let SOCKET_DATA_EVENT_ID;
let NotificationPermissionStateMessage;
let ProxyServiceClient;
let JSPB_ALLOW_NULL_SENTINEL;
let handleEventWrapperKey;
let deserializeIframeMessageJspb;
let GitHubWorkflowRuleRow;
let getContrastRatio;
let PIE_CHART_DARK_COLORS;
let csrfTokenListeners;
let GitHubRepoPolicyEditor;
let getContrastingTextClass;
let JSPB_MESSAGE_MARKER;
let cachedEmptyJspbMap;
let jspbInt32FieldCodec;
let sha256RoundConstants;
let NativeTransportBase;
let AGENT_OVERLAY_COLORS;
let GitHubOrgPolicyEditor;
let ThemeColorPickerRow;
let ActuatorStatusReporters;
let GitHubPatSettingsSection;
let GitHubActionSelect;
let GitHubPolicyRuleRow;
let ThemeCodePreview;
let PostMessageTransport2;
let MappedIterator;
let jspbBoolFieldCodec;
let SHA256_ROUND_CONSTANTS_ARR;
let CHANNEL_MESSAGE_EVENT_ID;
let SIDECAR_ERROR_PREFIX_REGEX;
let themePresetsByMode;
let PostMessageRpcRouter;
let MERMAID_LAYOUT_DEFAULTS;
let jspbNonEmptyStringCodec;
let SHA256_ZERO_PAD_63;
let ChannelMessageEvent;
let DISALLOWED_UNICODE_CHARS_REGEX;
let HEX_COLOR_REGEX;
let LEGACY_THEME_PRESETS;
let JSPB_INDEX_PIVOT_SENTINEL;
let cachedZeroJspbUInt64;
let StreamError;
let jspbOneofMessageCodec;
let SHA256_PADDING_BLOCK;
let PortNativeTransport;
let CONTROL_AND_WHITESPACE_REGEX;
let GitHubPoliciesSection;
let BIGINT_MIN_SAFE_INT;
let jspbBytesFieldCodec;
let XChannelNativeTransport;
let textDecoderRecoversOnError;
let isNumberGuard;
let JspbUnknownFields;
let BIGINT_MAX_SAFE_INT;
let jspbUint32FieldCodec;
let TlpReceivedSegment;
let cachedUtf8Decoder;
let isStringGuard;
let BIGINT_UINT32_MASK;
let JSPB_STRING_MAP_FORMAT;
let SHA256_INIT_HASH_BLOCKS;
let BUNDLE_ID_REGEX;
let ref;
let HAS_TEXT_DECODER;
let isBooleanGuard;
let BIGINT_32;
let scfHashTextEncoder;
let ThemeModeSettingsCard;
let cachedUtf8Encoder;
let hasNativeBigInt;
let currentJspbPivotSelector;
let IS_LITTLE_ENDIAN;
let scfHashDelimiterBuffer;
let MemoryStorageService;
let AsyncStreamQueue;
let THEME_MODE_OPTIONS;
let HAS_TEXT_ENCODER;
let MIN_SAFE_INT_BIGINT;
let uint32Array2;
let BridgedStorageService;
let LocalStorageService;
let CONTRAST_OPTIONS;
let MAX_SAFE_INT_BIGINT;
let MuxStreamStatus;
let TlpTransport;
let VideoFrameCache;
let resolveOptionToString;
let strictJspbArrayChecks;
let MuxStreamData;
let posterOverlayStyle;
let WebRtcPreviewSession;
let MESSAGE_PORT_MESSAGE_KINDS;
let resolveOptionToDescription2;
let closureFlags;
let MIN_SAFE_INT_STR;
let JspbBinaryEncoder;
let DEFAULT_TLP_PARAMETERS;
let resolveOptionToIconName;
let MAX_SAFE_INT_STR;
let cachedJspbBoolMetadata;
let base64CharToByteMap;
let JspbByteBuffer;
let cachedSessionCsrfToken;
let TlpSocketSnapshot;
let memoizedTransportMaps;
let DownloadBlobMessage;
let isSafeInt64;
let cachedJspbDefaultMetadata;
let byteStringInternalToken;
let MuxStreamHeaders;
let MemoizedMap;
let HAS_UINT8_SLICE;
let JspbBinaryWriter;
let MuxStopStream;
let Heap;
let AGENTS_LAYOUT_OPTIONS;
let closureStrictJspbArrayFlag;
let jspbMessageCodecToken;
let ByteString;
let recursionDepth;
let muxStreamFrameBinarySchema;
let PriorityQueue;
let getMemoizedTransport;
let EditorStateMessage;
let jspbBoolCodecToken;
let deserializeMuxStreamFrame;
let TlpChannelClient;
let jspbStringCodecToken;
let JspbUInt64;
let serializeMuxStreamFrame;
let UDd;
let InstanceInfoMessage;
let MessagePortTransport;
let jspbInt32CodecToken;
let bigInt64Array;
let DEFAULT_SCF_SANDBOX_FLAGS;
let SocketSnapshotEvent;
let noopStreamRegistry;
let WebSocketFallbackTransport;
let jspbUint32CodecToken;
let hasNativeSymbol;
let GitHubTokenValidationError;
let TlpSegmentData;
let scfRenderTextEncoder;
let ValidationError;
let ProxyCallRequest;
let jspbInt64CodecToken;
let nextGitHubNodeId;
let TlpFinMessage;
let ConnectionTimeoutError;
let ClearNotificationsMessage;
let ManualUpdateNudgeFeature;
let serializeProxyCallRequest;
let IS_IE;
let jspbBytesCodecToken;
let jspbOneofMapKey;
let TlpSynMessage;
let safeContentFrameConfig;
let ConnectionClosedError;
let VALID_STREAM_STATES;
let NotificationPermissionQuery;
let ProxyCallResponse;
let WEBKIT;
let bigIntAsIntN;
let jspbEnumCodecToken;
let jspbUnknownFieldsKey;
let JspbMessage;
let TlpSocketBase;
let ZDd;
let NotificationPermissionRequest;
let deserializeProxyCallResponse;
let base64ByteToCharMaps;
let trunc;
let JSPB_INT64_ZERO;
let jspbEmptyArray;
let SocketDataEvent;
let ComputerPreviewController;
let NUMERIC_STRING_REGEX2;
let tlpSegmentBinarySchema;
let SOCKET_CLOSED_EVENT_ID;
let computerPreviewControllers;
let codeSyntaxThemePresets;
let jspbSubmessageFieldCodec;
let deserializeTlpSegment;
let PASSIVE_EVENTS;
let SocketClosedEvent;
let AGENT_INTENT_LABELS;
let lastAgentSoundPlayedAt;
let XChannelTransport;
let ELK2;
let BUILTIN_THEME_PRESETS;
let jspbStringFieldCodec;
let jspbExtensionMessageCodec;
let serializeTlpSegment;
let CLOSURE_LISTENABLE_PROP_;
let SOCKET_ESTABLISHED_EVENT_ID;
let MuxStreamStateMachine;
let absoluteInsetStyle;
let NotificationPayloadMessage;
let elkInstance;
let stripHashPrefix;
let MuxStreamFrame;
let jspbWriterInfoSymbol;
let PortChannelMessage;
let listenerKeyCounter_;
let SocketEstablishedEvent;
let DeferredPromise2;
let ACTION_KIND_TO_INTENT;
let centeredOverlayStyle;
let hasUint8Array;
let isValidHexColor;
let TlpAckMessage;
let jspbReaderInfoSymbol;
let SOCKET_SNAPSHOT_EVENT_ID;
let state;
let ShowNotificationMessage;
let connectDefaultFetchOptions;
let canUseNativeBase64;
let jspbReaderFnSymbol;
let TlpTransportBase;
let ReloadHostMessage;
let NARROW_CHARS;
let WEBSAFE_BASE64_CHAR_RE;
let copyOnWrite;
let TlpEndpoint;
let jspbWriterFnSymbol;
let TRANSPORT_DATA_EVENT_ID;
let nextStreamIdentifier;
let WIDE_CHARS;
let WEBSAFE_BASE64_DECODE_MAP;
let jspbUnknownReviverSymbol;
let MessagePortChannel;
let PROTOTYPE_FIELDS_;
let TransportDataEvent;
let MuxStreamBase;
let StorageItemsQueryMessage;
let ActiveNotificationTracker;
let EXTRA_WIDE_CHARS;
let TlpRoutingHeader;
let jspbReadMessageSet;
let connectMessageChannel;
let TRANSPORT_SOCKET_EVENT_ID;
let PUNCTUATION_CHARS;
let jspbCreateMessageSetWriter;
let TransportSocketEvent;
let StorageItemsResponseMessage;
let EMOJI_REGEX;
let SUPPORTED_MERMAID_TYPES;
let cachedEmptyByteString;
let split64Low;
let SEGMENT_FLAG_ONEOF_FIELDS;
let FallbackMessageSerializer;
let TOOLBAR_NAV_KEY_HANDLERS;
let UpdateStorageItemsMessage;
let DEFAULT_GITHUB_POLICIES;
let grpcWebDefaultFetchOptions;
let FLOWCHART_ARROW_REGEX;
let split64High;
let TlpSegment;
let parsePdfViewerScriptProto;
let JspbJsonMessageSerializer;
let STREAM_STATE_BADGE_LABELS;
let GITHUB_PAT_ENV_REGEX;
let FLOWCHART_INLINE_ARROW_REGEX;
let MERMAID_FRONTMATTER_REGEX;
let cachedPdfViewerScriptProto;
let LISTENER_MAP_PROP_;
let JspbBinaryMessageSerializer;
let MuxClientStream;
let REDACT_REASON_DESCRIPTIONS;
let ReloadUpdatedInstanceMessage;
let INLINE_FORMAT_TAG_REGEX;
let FLOWCHART_NODE_PATTERNS;
let MERMAID_DIRECTIVE_REGEX;
let jspbIncidentCounts;
let isSafeInteger;
let SCF_REPORTING_CONFIG;
let ENABLE_SHADOW_DOM_SYMBOL;
let onStringMap_;
let SerializerFactory;
let BARE_NODE_ID_REGEX;
let TRAILING_NODE_ATTRS_REGEX;
let jspbArrayStateSymbol;
let isFiniteNumber2;
let CUSTOM_SALT_SYMBOL;
let listenerCountEstimate_;
let TlpPortRegistry;
let IframeUrlMessage;
let githubNodeIdCounter;
let HAS_INLINE_FORMAT_TAG_REGEX;
let NODE_CLASS_SHORTHAND_REGEX;
let STANDALONE_NODE_ATTRS_REGEX;
let jspbDefaultInstanceKey;
let SafeContentFrame;
let PDF_WITH_DOWNLOAD_FALLBACK_SYMBOL;
let RESERVED_TLP_PORTS;
let renderOverlay;
let parseScopePatterns;
let INLINE_NODE_ATTRS_REGEX;
let jspbUnparsedExtIncidentKey;
let JSPB_PIVOT_SELECTOR_MARKER;
let CONNECTION_ALLOWLIST_SYMBOL;
let MAX_LEASEABLE_TLP_PORTS;
let renderBadge;
let assignPolicyNodeIds;
let MERMAID_BACKTICK_STRING_REGEX;
let jspbUnknownSerializeKey;
let JspbMap;
let SHIM_DOMAIN_SYMBOL;
let MuxStreamClientBase;
let nextDefaultOrgName;
let syntaxTokenCssVars;
let DECIMAL_HTML_ENTITY_REGEX;
let jspbBinaryErrorKey;
let JSPB_MAP_INTERNAL_TOKEN;
let elkSyncWorker;
let SCF_PRODUCT_ID_REGEX;
let ALPHANUMERIC_CHARS;
let tileLayerFillStyle;
let deserializeUserThemeMessage;
let nextDefaultRepoName;
let ALL_SYNTAX_CSS_VARS;
let HEX_HTML_ENTITY_REGEX;
let jspbArrayCheckIncidentKey;
let needsMapSubclassShim;
let BinaryDecoder;
let SCF_SHIM_DOMAIN_REGEX;
let TLP_CLOSING_SOCKET_STATES;
let availableActions;
let baseLightSyntaxThemes;
let MERMAID_HTML_ENTITIES;
let jspbMessageMarkerKey;
let MapSubclassShim;
let jspbBinaryDecoderPool;
let SCF_INVALID_PRODUCT_ID_MSG;
let TlpSocket;
let availableActions2;
let baseDarkSyntaxThemes;
let regExp4;
let jspbPivotSelectorSymbol;
let JspbMapBase;
let SCF_INVALID_SHIM_DOMAIN_MSG;
let eventHandlerTypeArray_;
let CLOSED_AGENTS_PANEL_STATE;
let availableActions3;
let MERMAID_SHAPE_DELIMITERS;
let jspbArrayStatePropertyDesc;
let jspbBinaryReaderPool;
let jspbMapFieldCodec;
let scfReportHooks;
let TlpStreamingCallStub;
let MERMAID_NODE_ATTR_REGEX;
let defineProperties;
let JspbBinaryReader;
let AgentsPaneAutoOpenController;
let EMPTY_TABS;
let LOOPBACK_IP_ADDRESSES;
let agentBundleVersionGlobal;
let THEME_PREVIEW_CODE_LINES;
let rawJspbEmptyArray;
let facadeBundleVersionGlobal;
let PIE_CHART_LIGHT_COLORS;
function initElkSync() {
  if (!elkInstance) {
    var deferredCallbacks = [],
      origSetTimeout = globalThis.setTimeout;
    globalThis.setTimeout = (callback, delay) =>
      delay === 0 ? (deferredCallbacks.push(callback), 0) : origSetTimeout(callback, delay);
    var globalObj = globalThis,
      hasSelf = "self" in globalObj,
      savedSelf = globalObj.self;
    if (hasSelf && typeof globalObj.document === "undefined") {
      delete globalObj.self;
    }
    elkInstance = new ELK2();
    if (hasSelf) {
      globalObj.self = savedSelf;
    }
    globalThis.setTimeout = origSetTimeout;
    deferredCallbacks.forEach((item) => item());
    elkSyncWorker = elkInstance.worker.worker;
  }
}
function runElkLayoutSync(graph) {
  initElkSync();
  var data,
    error,
    onmessage = elkSyncWorker.onmessage;
  elkSyncWorker.onmessage = (event) => {
    if (event.data.error) {
      error = event.data.error;
    } else {
      data = event.data.data;
    }
  };
  elkSyncWorker.dispatcher.saveDispatch({
    data: {
      id: 0,
      cmd: "layout",
      graph: graph,
    },
  });
  elkSyncWorker.onmessage = onmessage;
  if (error) throw error;
  if (!data) throw Error("ELK layout did not return synchronously");
  return data;
}
function measureTextWidth(text, fontSize, fontWeight) {
  fontWeight = fontWeight >= 600 ? 0.6 : fontWeight >= 500 ? 0.57 : 0.54;
  var d = 0;
  for (let char of text) {
    text = d;
    d = char.codePointAt(0);
    d =
      d === undefined ||
      (d >= 768 && d <= 879) ||
      (d >= 6832 && d <= 6911) ||
      (d >= 7616 && d <= 7679) ||
      (d >= 8400 && d <= 8447) ||
      (d >= 65056 && d <= 65071)
        ? 0
        : (d >= 4352 && d <= 4447) ||
            (d >= 11904 && d <= 12031) ||
            (d >= 12032 && d <= 12255) ||
            (d >= 12288 && d <= 12351) ||
            (d >= 12352 && d <= 12447) ||
            (d >= 12448 && d <= 12543) ||
            (d >= 12544 && d <= 12591) ||
            (d >= 12592 && d <= 12687) ||
            (d >= 12688 && d <= 12799) ||
            (d >= 12800 && d <= 13311) ||
            (d >= 13312 && d <= 19903) ||
            (d >= 19968 && d <= 40959) ||
            (d >= 44032 && d <= 55215) ||
            (d >= 63744 && d <= 64255) ||
            (d >= 65280 && d <= 65376) ||
            (d >= 65504 && d <= 65510) ||
            d >= 131072 ||
            EMOJI_REGEX.test(char)
          ? 2
          : char === " "
            ? 0.3
            : EXTRA_WIDE_CHARS.has(char)
              ? 1.5
              : WIDE_CHARS.has(char)
                ? 1.2
                : NARROW_CHARS.has(char)
                  ? 0.4
                  : PUNCTUATION_CHARS.has(char)
                    ? 0.5
                    : char === "r"
                      ? 0.8
                      : d >= 65 && d <= 90
                        ? 1.2
                        : 1;
    d = text + d;
  }
  return d * fontSize * fontWeight + fontSize * 0.15;
}
function measureMultilineText(label, fontSize, fontWeight) {
  label = label.split("\n");
  var lineHeight = fontSize * 1.3,
    width = 0;
  for (let line of label) {
    let lineWidth = measureTextWidth(
      line.replace(/<\/?(?:b|strong|i|em|u|s|del)\s*>/gi, ""),
      fontSize,
      fontWeight
    );
    if (lineWidth > width) {
      width = lineWidth;
    }
  }
  return {
    width: width,
    height: label.length * lineHeight,
    lines: label,
    lineHeight: lineHeight,
  };
}
function layoutClassDiagram(diagram) {
  if (diagram.classes.length === 0)
    return {
      width: 0,
      height: 0,
      classes: [],
      relationships: [],
    };
  var classSizes2 = new Map();
  for (var elkGraph2 of diagram.classes) {
    var headerHeight = elkGraph2.annotation ? 48 : 32,
      attrHeight = elkGraph2.attributes.length > 0 ? elkGraph2.attributes.length * 20 + 8 : 8,
      methodHeight = elkGraph2.methods.length > 0 ? elkGraph2.methods.length * 20 + 8 : 8;
    let labelWidth = measureTextWidth(elkGraph2.label, 13, 500),
      attributesWidth = measureClassMembersWidth(elkGraph2.attributes),
      methodsWidth = measureClassMembersWidth(elkGraph2.methods);
    classSizes2.set(elkGraph2.id, {
      width: Math.max(120, labelWidth + 16, attributesWidth + 16, methodsWidth + 16),
      height: headerHeight + attrHeight + methodHeight,
      headerHeight: headerHeight,
      attrHeight: attrHeight,
      methodHeight: methodHeight,
    });
  }
  elkGraph2 = {
    id: "root",
    layoutOptions: {
      "elk.algorithm": "layered",
      "elk.direction": "DOWN",
      "elk.spacing.nodeNode": "40",
      "elk.layered.spacing.nodeNodeBetweenLayers": "60",
      "elk.padding": "[top=40,left=40,bottom=40,right=40]",
      "elk.edgeRouting": "ORTHOGONAL",
      "elk.edgeLabels.placement": "CENTER",
    },
    children: [],
    edges: [],
  };
  for (var h of diagram.classes) {
    headerHeight = classSizes2.get(h.id);
    elkGraph2.children.push({
      id: h.id,
      width: headerHeight.width,
      height: headerHeight.height,
    });
  }
  for (h = 0; h < diagram.relationships.length; h++) {
    headerHeight = diagram.relationships[h];
    attrHeight = {
      id: `e${h}`,
      sources: [headerHeight.from],
      targets: [headerHeight.to],
    };
    if (headerHeight.label) {
      methodHeight = measureMultilineText(headerHeight.label, 11, 400);
      attrHeight.labels = [
        {
          text: headerHeight.label,
          width: methodHeight.width + 8,
          height: methodHeight.height + 6,
        },
      ];
    }
    elkGraph2.edges.push(attrHeight);
  }
  var { elkGraph: elkGraph, classSizes: classSizes } = {
    elkGraph: elkGraph2,
    classSizes: classSizes2,
  };
  classSizes2 = runElkLayoutSync(elkGraph);
  h = new Map();
  for (var classes of diagram.classes) h.set(classes.id, classes);
  classes = [];
  for (var relationships of classSizes2.children ?? [])
    if ((elkGraph2 = h.get(relationships.id))) {
      headerHeight = classSizes.get(elkGraph2.id);
      classes.push({
        id: elkGraph2.id,
        label: elkGraph2.label,
        annotation: elkGraph2.annotation,
        attributes: elkGraph2.attributes,
        methods: elkGraph2.methods,
        x: relationships.x ?? 0,
        y: relationships.y ?? 0,
        width: relationships.width ?? headerHeight.width,
        height: relationships.height ?? headerHeight.height,
        headerHeight: headerHeight.headerHeight,
        attrHeight: headerHeight.attrHeight,
        methodHeight: headerHeight.methodHeight,
      });
    }
  relationships = [];
  for (h = 0; h < (classSizes2.edges?.length ?? 0); h++) {
    attrHeight = classSizes2.edges[h];
    elkGraph2 = diagram.relationships[h];
    headerHeight = [];
    if (attrHeight.sections && attrHeight.sections.length > 0) {
      methodHeight = attrHeight.sections[0];
      headerHeight.push({
        x: methodHeight.startPoint.x,
        y: methodHeight.startPoint.y,
      });
      if (methodHeight.bendPoints)
        for (let bendPoint of methodHeight.bendPoints)
          headerHeight.push({
            x: bendPoint.x,
            y: bendPoint.y,
          });
      headerHeight.push({
        x: methodHeight.endPoint.x,
        y: methodHeight.endPoint.y,
      });
    }
    let labelPosition;
    if (attrHeight.labels && attrHeight.labels.length > 0) {
      attrHeight = attrHeight.labels[0];
      if (attrHeight.x != null && attrHeight.y != null) {
        labelPosition = {
          x: attrHeight.x + (attrHeight.width ?? 0) / 2,
          y: attrHeight.y + (attrHeight.height ?? 0) / 2,
        };
      }
    }
    relationships.push({
      from: elkGraph2.from,
      to: elkGraph2.to,
      type: elkGraph2.type,
      markerAt: elkGraph2.markerAt,
      label: elkGraph2.label,
      fromCardinality: elkGraph2.fromCardinality,
      toCardinality: elkGraph2.toCardinality,
      points: headerHeight,
      labelPosition: labelPosition,
    });
  }
  return {
    width: classSizes2.width ?? 600,
    height: classSizes2.height ?? 400,
    classes: classes,
    relationships: relationships,
  };
}
function measureClassMembersWidth(members) {
  if (members.length === 0) return 0;
  var maxWidth = 0;
  for (let member of members) {
    members =
      `${member.visibility ? `${member.visibility} ` : ""}${member.isMethod ? `${member.name}(${member.params || ""})` : member.name}${member.type ? `: ${member.type}` : ""}`
        .length *
      11 *
      0.6;
    if (members > maxWidth) maxWidth = members;
  }
  return maxWidth;
}
function unescapeDiagramLabel(label) {
  return (label.startsWith('"') && label.endsWith('"') ? label.slice(1, -1) : label)
    .replace(/\\(["\\n])/g, (match, escapedChar) => (escapedChar === "n" ? "\n" : escapedChar))
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/?(?:sub|sup|small|mark)\s*>/gi, "")
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(/(^|[^\*])\*([^\s*](?:[^*]*[^\s*])?)\*(?!\*)/g, "$1<i>$2</i>")
    .replace(/~~(.+?)~~/g, "<s>$1</s>");
}
function escapeXml2(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
function parseInlineFormattedText(text) {
  var segments = [],
    bold = false,
    italic = false,
    underline = false,
    strikethrough = false,
    lastIndex = 0;
  INLINE_FORMAT_TAG_REGEX.lastIndex = 0;
  for (var match; (match = INLINE_FORMAT_TAG_REGEX.exec(text)) !== null;) {
    if (match.index > lastIndex) {
      segments.push({
        text: text.slice(lastIndex, match.index),
        bold: bold,
        italic: italic,
        underline: underline,
        strikethrough: strikethrough,
      });
    }
    lastIndex = match.index + match[0].length;
    let isClosing = !!match[1];
    if (match[2]) {
      bold = !isClosing;
    } else {
      if (match[3]) {
        italic = !isClosing;
      } else {
        if (match[4]) {
          underline = !isClosing;
        } else {
          if (match[5]) {
            strikethrough = !isClosing;
          }
        }
      }
    }
  }
  if (lastIndex < text.length) {
    segments.push({
      text: text.slice(lastIndex),
      bold: bold,
      italic: italic,
      underline: underline,
      strikethrough: strikethrough,
    });
  }
  return segments;
}
function renderFormattedSvgText(text) {
  if (!HAS_INLINE_FORMAT_TAG_REGEX.test(text)) return escapeXml2(text);
  text = parseInlineFormattedText(text);
  return text.length === 0
    ? ""
    : text.every((item) => !item.bold && !item.italic && !item.underline && !item.strikethrough)
      ? text.map((item) => escapeXml2(item.text)).join("")
      : text
          .map((item) => {
            var escapedText = escapeXml2(item.text);
            if (!(item.bold || item.italic || item.underline || item.strikethrough))
              return escapedText;
            var attrs = [];
            if (item.bold) {
              attrs.push('font-weight="bold"');
            }
            if (item.italic) {
              attrs.push('font-style="italic"');
            }
            var decorations = [];
            if (item.underline) {
              decorations.push("underline");
            }
            if (item.strikethrough) {
              decorations.push("line-through");
            }
            if (decorations.length) {
              attrs.push(`text-decoration="${decorations.join(" ")}"`);
            }
            return `<tspan ${attrs.join(" ")}>${escapedText}</tspan>`;
          })
          .join("");
}
function renderMultilineText(text, b, c, fontSize, attrs) {
  var lines = text.split("\n");
  if (lines.length === 1)
    return `<text x="${b}" y="${c}" ${attrs} dy="${fontSize * 0.35}">${renderFormattedSvgText(text)}</text>`;
  var lineHeight = fontSize * 1.3,
    startDy = -((lines.length - 1) / 2) * lineHeight + fontSize * 0.35;
  text = lines
    .map(
      (item, index) =>
        `<tspan x="${b}" dy="${index === 0 ? startDy : lineHeight}">${renderFormattedSvgText(item)}</tspan>`
    )
    .join("");
  return `<text x="${b}" y="${c}" ${attrs}>${text}</text>`;
}
function parseClassDiagram(lines) {
  var diagram = {
      classes: [],
      relationships: [],
      namespaces: [],
    },
    map = new Map(),
    currentNamespace = null,
    currentClass = null,
    braceDepth = 0;
  for (let p = 1; p < lines.length; p++) {
    var from = lines[p];
    if (currentClass && braceDepth > 0) {
      if (from === "}") {
        braceDepth--;
        if (braceDepth === 0) {
          currentClass = null;
        }
        continue;
      }
      var fromCardinality = from.match(/^<<(\w+)>>$/);
      if (fromCardinality) {
        currentClass.annotation = fromCardinality[1];
        continue;
      }
      if ((from = parseClassMember(from))) {
        if (from.isMethod) {
          currentClass.methods.push(from.member);
        } else {
          currentClass.attributes.push(from.member);
        }
      }
      continue;
    }
    if ((fromCardinality = from.match(/^namespace\s+(\S+)\s*\{$/))) {
      currentNamespace = {
        name: fromCardinality[1],
        classIds: [],
      };
      continue;
    }
    if (from === "}" && currentNamespace) {
      diagram.namespaces.push(currentNamespace);
      currentNamespace = null;
      continue;
    }
    if ((fromCardinality = from.match(/^class\s+(\S+?)(?:\s*~(\w+)~)?\s*\{$/))) {
      from = fromCardinality[1];
      currentClass = fromCardinality[2];
      braceDepth = ensureClassNode(map, from);
      if (currentClass) {
        braceDepth.label = `${from}<${currentClass}>`;
      }
      currentClass = braceDepth;
      braceDepth = 1;
      if (currentNamespace) {
        currentNamespace.classIds.push(from);
      }
      continue;
    }
    if ((fromCardinality = from.match(/^class\s+(\S+?)(?:\s*~(\w+)~)?\s*$/))) {
      from = fromCardinality[1];
      fromCardinality = fromCardinality[2];
      var l = ensureClassNode(map, from);
      if (fromCardinality) {
        l.label = `${from}<${fromCardinality}>`;
      }
      if (currentNamespace) {
        currentNamespace.classIds.push(from);
      }
      continue;
    }
    if ((fromCardinality = from.match(/^class\s+(\S+?)\s*\{\s*<<(\w+)>>\s*\}$/))) {
      ensureClassNode(map, fromCardinality[1]).annotation = fromCardinality[2];
      continue;
    }
    if ((l = from.match(/^(\S+?)\s*:\s*(.+)$/))) {
      fromCardinality = l[2];
      if (!fromCardinality.match(/<\|--|--|\*--|o--|--\x3e|\.\.>|\.\.\|>/)) {
        from = ensureClassNode(map, l[1]);
        if ((fromCardinality = parseClassMember(fromCardinality))) {
          if (fromCardinality.isMethod) {
            from.methods.push(fromCardinality.member);
          } else {
            from.attributes.push(fromCardinality.member);
          }
        }
        continue;
      }
    }
    a: {
      var label = from.match(
        /^(\S+?)\s+(?:"([^"]*?)"\s+)?(<\|--|<\|\.\.|\*--|o--|--\x3e|--\*|--o|--\|>|\.\.>|\.\.\|>|<--|<\.\.?|--)\s+(?:"([^"]*?)"\s+)?(\S+?)(?:\s*:\s*(.+))?$/
      );
      if (!label) {
        from = null;
        break a;
      }
      from = label[1];
      fromCardinality = (fromCardinality = label[2])
        ? unescapeDiagramLabel(fromCardinality)
        : undefined;
      l = label[3].trim();
      var toCardinality = label[4];
      toCardinality = toCardinality ? unescapeDiagramLabel(toCardinality) : undefined;
      let to = label[5];
      label = (label = label[6]?.trim()) ? unescapeDiagramLabel(label) : undefined;
      from = (l = parseClassRelationshipType(l))
        ? {
            from: from,
            to: to,
            type: l.type,
            markerAt: l.markerAt,
            label: label,
            fromCardinality: fromCardinality,
            toCardinality: toCardinality,
          }
        : null;
    }
    if (from) {
      ensureClassNode(map, from.from);
      ensureClassNode(map, from.to);
      diagram.relationships.push(from);
    }
  }
  diagram.classes = [...map.values()];
  return diagram;
}
function ensureClassNode(classMap, id) {
  var classNode = classMap.get(id);
  if (!classNode) {
    classNode = {
      id: id,
      label: id,
      attributes: [],
      methods: [],
    };
    classMap.set(id, classNode);
  }
  return classNode;
}
function parseClassMember(visibility) {
  var isAbstract = visibility.trim().replace(/;$/, "");
  if (!isAbstract) return null;
  visibility = "";
  if (/^[+\-#~]/.test(isAbstract)) {
    visibility = isAbstract[0];
    isAbstract = isAbstract.slice(1).trim();
  }
  var isAbstract2 = isAbstract.match(/^(.+?)\(([^)]*)\)(?:\s*(.+))?$/);
  if (isAbstract2) {
    var d = isAbstract2[1].trim(),
      params = isAbstract2[2]?.trim() || undefined;
    isAbstract2 = isAbstract2[3]?.trim();
    let isStatic = d.endsWith("$") || isAbstract.includes("$");
    isAbstract = d.endsWith("*") || isAbstract.includes("*");
    return {
      member: {
        visibility: visibility,
        name: d.replace(/[$*]$/, ""),
        type: isAbstract2 || undefined,
        isStatic: isStatic,
        isAbstract: isAbstract,
        isMethod: true,
        params: params,
      },
      isMethod: true,
    };
  }
  params = isAbstract.split(/\s+/);
  if (params.length >= 2) {
    d = params[0];
    isAbstract = params.slice(1).join(" ");
  } else {
    isAbstract = params[0] ?? isAbstract;
  }
  params = isAbstract.endsWith("$");
  isAbstract2 = isAbstract.endsWith("*");
  return {
    member: {
      visibility: visibility,
      name: isAbstract.replace(/[$*]$/, ""),
      type: d || undefined,
      isStatic: params,
      isAbstract: isAbstract2,
      isMethod: false,
    },
    isMethod: false,
  };
}
function parseClassRelationshipType(symbol) {
  switch (symbol.trim()) {
    case "<|--":
      return {
        type: "inheritance",
        markerAt: "from",
      };
    case "--|>":
      return {
        type: "inheritance",
        markerAt: "to",
      };
    case "<|..":
      return {
        type: "realization",
        markerAt: "from",
      };
    case "..|>":
      return {
        type: "realization",
        markerAt: "to",
      };
    case "*--":
      return {
        type: "composition",
        markerAt: "from",
      };
    case "--*":
      return {
        type: "composition",
        markerAt: "to",
      };
    case "o--":
      return {
        type: "aggregation",
        markerAt: "from",
      };
    case "--o":
      return {
        type: "aggregation",
        markerAt: "to",
      };
    case "--\x3e":
      return {
        type: "association",
        markerAt: "to",
      };
    case "<--":
      return {
        type: "association",
        markerAt: "from",
      };
    case "..>":
      return {
        type: "dependency",
        markerAt: "to",
      };
    case "<..":
      return {
        type: "dependency",
        markerAt: "from",
      };
    case "--":
      return {
        type: "association",
        markerAt: "to",
      };
    default:
      return null;
  }
}
function buildStyleBlock(font, includeMono) {
  return [
    "<style>",
    `  ${[`@import url('https://fonts.googleapis.com/css2?family=${encodeURIComponent(font)}:wght@400;500;600;700&amp;display=swap');`, ...(includeMono ? ["@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&amp;display=swap');"] : [])].join("\n  ")}`,
    `  text { font-family: '${font}', system-ui, sans-serif; }`,
    ...(includeMono
      ? [
          "  .mono { font-family: 'JetBrains Mono', 'SF Mono', 'Fira Code', ui-monospace, monospace; }",
        ]
      : []),
    "  svg {\n    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */\n    --_text:          var(--fg);\n    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));\n    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));\n    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));\n    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));\n    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));\n    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));\n    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));\n    --_group-fill:    var(--bg);\n    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));\n    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));\n    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));\n  }\n\x3c/style>",
  ].join("\n");
}
function svgOpenTag(width, height, colors, transparent) {
  colors = [
    `--bg:${colors.bg}`,
    `--fg:${colors.fg}`,
    colors.line ? `--line:${colors.line}` : "",
    colors.accent ? `--accent:${colors.accent}` : "",
    colors.muted ? `--muted:${colors.muted}` : "",
    colors.surface ? `--surface:${colors.surface}` : "",
    colors.border ? `--border:${colors.border}` : "",
  ]
    .filter(Boolean)
    .join(";");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" style="${colors}${transparent ? "" : ";background:var(--bg)"}">`;
}
function renderClassSvg(diagram, colors, font = "Inter", transparent = false) {
  var svgParts = [];
  svgParts.push(svgOpenTag(diagram.width, diagram.height, colors, transparent));
  svgParts.push(buildStyleBlock(font, true));
  svgParts.push("<defs>");
  svgParts.push(
    '  <marker id="cls-inherit" markerWidth="12" markerHeight="10" refX="12" refY="5" orient="auto-start-reverse">\n    <polygon points="0 0, 12 5, 0 10" fill="var(--bg)" stroke="var(--_arrow)" stroke-width="1.5" />\n  </marker>\n  <marker id="cls-composition" markerWidth="12" markerHeight="10" refX="0" refY="5" orient="auto-start-reverse">\n    <polygon points="6 0, 12 5, 6 10, 0 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="1" />\n  </marker>\n  <marker id="cls-aggregation" markerWidth="12" markerHeight="10" refX="0" refY="5" orient="auto-start-reverse">\n    <polygon points="6 0, 12 5, 6 10, 0 5" fill="var(--bg)" stroke="var(--_arrow)" stroke-width="1.5" />\n  </marker>\n  <marker id="cls-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto-start-reverse">\n    <polyline points="0 0, 8 3, 0 6" fill="none" stroke="var(--_arrow)" stroke-width="1.5" />\n  </marker>'
  );
  svgParts.push("</defs>");
  for (var g of diagram.relationships) svgParts.push(renderClassRelationship(g));
  for (var classNode of diagram.classes) {
    colors = svgParts;
    font = colors.push;
    transparent = classNode.x;
    var k = classNode.y,
      l = classNode.width,
      m = classNode.height,
      n = classNode.headerHeight,
      p = classNode.attrHeight;
    g = [];
    g.push(
      `<g class="class-node" data-id="${escapeXmlAttr(classNode.id)}" data-label="${escapeXmlAttr(classNode.label)}"${classNode.annotation ? ` data-annotation="${escapeXmlAttr(classNode.annotation)}"` : ""}>`
    );
    g.push(
      `  <rect x="${transparent}" y="${k}" width="${l}" height="${m}" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />`
    );
    g.push(
      `  <rect x="${transparent}" y="${k}" width="${l}" height="${n}" rx="0" ry="0" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="1" />`
    );
    m = k + n / 2;
    if (classNode.annotation) {
      g.push(
        `  <text x="${transparent + l / 2}" y="${k + 12}" text-anchor="middle" dy="0.35em" font-size="10" font-weight="500" font-style="italic" fill="var(--_text-muted)">&lt;&lt;${escapeXml2(classNode.annotation)}&gt;&gt;</text>`
      );
      m = k + n / 2 + 6;
    }
    g.push(
      "  " +
        renderMultilineText(
          classNode.label,
          transparent + l / 2,
          m,
          13,
          'text-anchor="middle" font-size="13" font-weight="700" fill="var(--_text)"'
        )
    );
    k += n;
    g.push(
      `  <line x1="${transparent}" y1="${k}" x2="${transparent + l}" y2="${k}" stroke="var(--_node-stroke)" stroke-width="0.75" />`
    );
    for (n = 0; n < classNode.attributes.length; n++)
      g.push(
        "  " + renderClassMemberSvg(classNode.attributes[n], transparent + 8, k + 4 + n * 20 + 10)
      );
    p = k + p;
    g.push(
      `  <line x1="${transparent}" y1="${p}" x2="${transparent + l}" y2="${p}" stroke="var(--_node-stroke)" stroke-width="0.75" />`
    );
    for (l = 0; l < classNode.methods.length; l++)
      g.push(
        "  " + renderClassMemberSvg(classNode.methods[l], transparent + 8, p + 4 + l * 20 + 10)
      );
    g.push("</g>");
    transparent = g.join("\n");
    font.call(colors, transparent);
  }
  for (let relationship of diagram.relationships) {
    diagram = svgParts;
    classNode = diagram.push;
    a: {
      if (
        (!relationship.label && !relationship.fromCardinality && !relationship.toCardinality) ||
        relationship.points.length < 2
      ) {
        colors = "";
        break a;
      }
      colors = [];
      if (relationship.label) {
        if ((font = relationship.labelPosition) == null) {
          font = relationship.points;
          font =
            font.length === 0
              ? {
                  x: 0,
                  y: 0,
                }
              : font[Math.floor(font.length / 2)];
        }
        colors.push(
          renderMultilineText(
            relationship.label,
            font.x,
            font.y - 8,
            11,
            'font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)"'
          )
        );
      }
      if (relationship.fromCardinality) {
        font = relationship.points[0];
        transparent = getCardinalityOffset(font, relationship.points[1]);
        colors.push(
          renderMultilineText(
            relationship.fromCardinality,
            font.x + transparent.x,
            font.y + transparent.y,
            11,
            'font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)"'
          )
        );
      }
      if (relationship.toCardinality) {
        font = relationship.points[relationship.points.length - 1];
        transparent = getCardinalityOffset(
          font,
          relationship.points[relationship.points.length - 2]
        );
        colors.push(
          renderMultilineText(
            relationship.toCardinality,
            font.x + transparent.x,
            font.y + transparent.y,
            11,
            'font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)"'
          )
        );
      }
      colors = colors.join("\n");
    }
    classNode.call(diagram, colors);
  }
  svgParts.push("</svg>");
  return svgParts.join("\n");
}
function renderClassMemberSvg(member, b, c) {
  var abstractAttr = member.isAbstract ? ' font-style="italic"' : "",
    staticAttr = member.isStatic ? ' text-decoration="underline"' : "",
    tspans = [];
  if (member.visibility) {
    tspans.push(`<tspan fill="var(--_text-faint)">${escapeXml2(member.visibility)} </tspan>`);
  }
  tspans.push(
    `<tspan fill="var(--_text-sec)">${escapeXml2(member.isMethod ? `${member.name}(${member.params || ""})` : member.name)}</tspan>`
  );
  if (member.type) {
    tspans.push('<tspan fill="var(--_text-faint)">: </tspan>');
    tspans.push(`<tspan fill="var(--_text-muted)">${escapeXml2(member.type)}</tspan>`);
  }
  return `<text x="${b}" y="${c}" class="mono" dy="0.35em" font-size="11" font-weight="400"${abstractAttr}${staticAttr}>${tspans.join("")}</text>`;
}
function renderClassRelationship(relationship) {
  if (relationship.points.length < 2) return "";
  var pointsStr = relationship.points.map((point) => `${point.x},${point.y}`).join(" "),
    dashAttr =
      relationship.type === "dependency" || relationship.type === "realization"
        ? ' stroke-dasharray="6 4"'
        : "",
    classMarkerAttr = getClassMarkerAttr(relationship.type, relationship.markerAt),
    attrs = [
      'class="class-relationship"',
      `data-from="${escapeXmlAttr(relationship.from)}"`,
      `data-to="${escapeXmlAttr(relationship.to)}"`,
      `data-type="${relationship.type}"`,
      `data-marker-at="${relationship.markerAt}"`,
    ];
  if (relationship.label) {
    attrs.push(`data-label="${escapeXmlAttr(relationship.label)}"`);
  }
  if (relationship.fromCardinality) {
    attrs.push(`data-from-cardinality="${escapeXmlAttr(relationship.fromCardinality)}"`);
  }
  if (relationship.toCardinality) {
    attrs.push(`data-to-cardinality="${escapeXmlAttr(relationship.toCardinality)}"`);
  }
  return `<polyline ${attrs.join(" ")} points="${pointsStr}" fill="none" stroke="var(--_line)" stroke-width="1"${dashAttr}${classMarkerAttr} />`;
}
function getClassMarkerAttr(type, markerAt) {
  return (type = getClassMarkerId(type))
    ? markerAt === "from"
      ? ` marker-start="url(#${type})"`
      : ` marker-end="url(#${type})"`
    : "";
}
function getClassMarkerId(type) {
  switch (type) {
    case "inheritance":
    case "realization":
      return "cls-inherit";
    case "composition":
      return "cls-composition";
    case "aggregation":
      return "cls-aggregation";
    case "association":
    case "dependency":
      return "cls-arrow";
    default:
      return null;
  }
}
function getCardinalityOffset(font, nextPoint) {
  var dx = nextPoint.x - font.x;
  font = nextPoint.y - font.y;
  return Math.abs(dx) > Math.abs(font)
    ? {
        x: dx > 0 ? 14 : -14,
        y: -10,
      }
    : {
        x: -14,
        y: font > 0 ? 14 : -14,
      };
}
function escapeXmlAttr(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
function layoutErDiagram(diagram) {
  if (diagram.entities.length === 0)
    return {
      width: 0,
      height: 0,
      entities: [],
      relationships: [],
    };
  var entitySizes2 = new Map();
  for (var elkGraph2 of diagram.entities) {
    var points = measureTextWidth(elkGraph2.label, 13, 500),
      f = 0;
    for (var g of elkGraph2.attributes) {
      let attrWidth =
        `${g.type}  ${g.name}${g.keys.length > 0 ? "  " + g.keys.join(",") : ""}`.length * 11 * 0.6;
      if (attrWidth > f) {
        f = attrWidth;
      }
    }
    entitySizes2.set(elkGraph2.id, {
      width: Math.max(140, points + 28, f + 28),
      height: 34 + Math.max(elkGraph2.attributes.length, 1) * 22,
    });
  }
  elkGraph2 = {
    id: "root",
    layoutOptions: {
      "elk.algorithm": "layered",
      "elk.direction": "RIGHT",
      "elk.spacing.nodeNode": "70",
      "elk.layered.spacing.nodeNodeBetweenLayers": "90",
      "elk.padding": "[top=40,left=40,bottom=40,right=40]",
      "elk.edgeRouting": "ORTHOGONAL",
      "elk.edgeLabels.placement": "CENTER",
    },
    children: [],
    edges: [],
  };
  for (var h of diagram.entities) {
    points = entitySizes2.get(h.id);
    elkGraph2.children.push({
      id: h.id,
      width: points.width,
      height: points.height,
    });
  }
  for (h = 0; h < diagram.relationships.length; h++) {
    points = diagram.relationships[h];
    f = measureMultilineText(points.label, 11, 400);
    g = {
      id: `e${h}`,
      sources: [points.entity1],
      targets: [points.entity2],
    };
    if (points.label)
      g.labels = [
        {
          text: points.label,
          width: f.width + 8,
          height: f.height + 6,
        },
      ];
    elkGraph2.edges.push(g);
  }
  var { elkGraph: elkGraph, entitySizes: entitySizes } = {
    elkGraph: elkGraph2,
    entitySizes: entitySizes2,
  };
  entitySizes2 = runElkLayoutSync(elkGraph);
  h = new Map();
  for (var entities of diagram.entities) h.set(entities.id, entities);
  entities = [];
  for (var relationships of entitySizes2.children ?? []) {
    if ((elkGraph2 = h.get(relationships.id)))
      entities.push({
        id: elkGraph2.id,
        label: elkGraph2.label,
        attributes: elkGraph2.attributes,
        x: relationships.x ?? 0,
        y: relationships.y ?? 0,
        width: relationships.width ?? entitySizes.get(elkGraph2.id).width,
        height: relationships.height ?? entitySizes.get(elkGraph2.id).height,
        headerHeight: 34,
        rowHeight: 22,
      });
  }
  relationships = [];
  for (h = 0; h < (entitySizes2.edges?.length ?? 0); h++) {
    f = entitySizes2.edges[h];
    elkGraph2 = diagram.relationships[h];
    points = [];
    if (f.sections && f.sections.length > 0) {
      f = f.sections[0];
      points.push({
        x: f.startPoint.x,
        y: f.startPoint.y,
      });
      if (f.bendPoints)
        for (let bendPoint of f.bendPoints)
          points.push({
            x: bendPoint.x,
            y: bendPoint.y,
          });
      points.push({
        x: f.endPoint.x,
        y: f.endPoint.y,
      });
    }
    relationships.push({
      entity1: elkGraph2.entity1,
      entity2: elkGraph2.entity2,
      cardinality1: elkGraph2.cardinality1,
      cardinality2: elkGraph2.cardinality2,
      label: elkGraph2.label,
      identifying: elkGraph2.identifying,
      points: points,
    });
  }
  return {
    width: entitySizes2.width ?? 600,
    height: entitySizes2.height ?? 400,
    entities: entities,
    relationships: relationships,
  };
}
function parseErDiagram(lines) {
  var diagram = {
      entities: [],
      relationships: [],
    },
    map = new Map(),
    currentEntity = null;
  for (let n = 1; n < lines.length; n++) {
    var type = lines[n];
    if (currentEntity) {
      if (type === "}") {
        currentEntity = null;
        continue;
      }
      a: {
        var comment = undefined;
        var keys = type.match(/^(\S+)\s+(\S+)(?:\s+(.+))?$/);
        if (!keys) {
          comment = null;
          break a;
        }
        type = keys[1];
        var name = keys[2],
          cardinality2 = keys[3]?.trim() ?? "";
        keys = [];
        var cardinality1 = cardinality2.match(/"([^"]*)"/);
        if (cardinality1) {
          comment = unescapeDiagramLabel(cardinality1[1]);
        }
        cardinality2 = cardinality2.replace(/"[^"]*"/, "").trim();
        for (let token of cardinality2.split(/\s+/)) {
          cardinality2 = token.toUpperCase();
          if (!(cardinality2 !== "PK" && cardinality2 !== "FK" && cardinality2 !== "UK"))
            keys.push(cardinality2);
        }
        comment = {
          type: type,
          name: name,
          keys: keys,
          comment: comment,
        };
      }
      if (comment) {
        currentEntity.attributes.push(comment);
      }
      continue;
    }
    if ((comment = type.match(/^(\S+)\s*\{$/))) {
      currentEntity = ensureEntity(map, comment[1]);
      continue;
    }
    a: {
      name = type.match(/^(\S+)\s+([|o}{]+(?:--|\.\.)[|o}{]+)\s+(\S+)\s*:\s*(.+)$/);
      if (!name) {
        comment = null;
        break a;
      }
      comment = name[1];
      keys = name[2];
      type = name[3];
      name = name[4].trim().replace(/^["']|["']$/g, "");
      name = unescapeDiagramLabel(name);
      cardinality1 = keys.match(/^([|o}{]+)(--|\.\.?)([|o}{]+)$/);
      if (!cardinality1) {
        comment = null;
        break a;
      }
      keys = cardinality1[2];
      cardinality2 = cardinality1[3];
      cardinality1 = parseErCardinality(cardinality1[1]);
      cardinality2 = parseErCardinality(cardinality2);
      comment =
        cardinality1 && cardinality2
          ? {
              entity1: comment,
              entity2: type,
              cardinality1: cardinality1,
              cardinality2: cardinality2,
              label: name,
              identifying: keys === "--",
            }
          : null;
    }
    if (comment) {
      ensureEntity(map, comment.entity1);
      ensureEntity(map, comment.entity2);
      diagram.relationships.push(comment);
    }
  }
  diagram.entities = [...map.values()];
  return diagram;
}
function ensureEntity(entityMap, id) {
  var entity = entityMap.get(id);
  if (!entity) {
    entity = {
      id: id,
      label: id,
      attributes: [],
    };
    entityMap.set(id, entity);
  }
  return entity;
}
function parseErCardinality(token) {
  token = token.split("").sort().join("");
  return token === "||"
    ? "one"
    : token === "o|"
      ? "zero-one"
      : token === "|}" || token === "{|"
        ? "many"
        : token === "{o" || token === "o{"
          ? "zero-many"
          : null;
}
function renderErSvg(diagram, colors, font = "Inter", transparent = false) {
  var svgParts = [];
  svgParts.push(svgOpenTag(diagram.width, diagram.height, colors, transparent));
  svgParts.push(buildStyleBlock(font, true));
  svgParts.push("<defs>");
  svgParts.push("</defs>");
  for (var g of diagram.relationships) svgParts.push(renderErRelationship(g));
  for (var h of diagram.entities) {
    colors = svgParts;
    font = colors.push;
    transparent = h.x;
    var k = h.y;
    g = h.width;
    var l = h.height,
      m = h.headerHeight;
    let rowHeight = h.rowHeight;
    var n = h.label;
    let attributes = h.attributes,
      entityParts = [];
    entityParts.push(
      `<g class="entity" data-id="${escapeXmlAttr2(h.id)}" data-label="${escapeXmlAttr2(n)}">`
    );
    entityParts.push(
      `  <rect x="${transparent}" y="${k}" width="${g}" height="${l}" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />`
    );
    entityParts.push(
      `  <rect x="${transparent}" y="${k}" width="${g}" height="${m}" rx="0" ry="0" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="1" />`
    );
    entityParts.push(
      "  " +
        renderMultilineText(
          n,
          transparent + g / 2,
          k + m / 2,
          13,
          'text-anchor="middle" font-size="13" font-weight="700" fill="var(--_text)"'
        )
    );
    m = k + m;
    entityParts.push(
      `  <line x1="${transparent}" y1="${m}" x2="${transparent + g}" y2="${m}" stroke="var(--_node-stroke)" stroke-width="0.75" />`
    );
    for (n = 0; n < attributes.length; n++) {
      k = entityParts;
      l = k.push;
      var attr = attributes[n];
      var entityX = transparent,
        rowY = m + n * rowHeight + rowHeight / 2,
        entityWidth = g;
      let attrParts = [],
        comment = attr.comment && attr.comment.length > 0;
      if (comment) {
        attrParts.push(
          `<g><title>${escapeXml2(attr.comment.replace(/<br\s*\/?>/gi, "\n"))}</title>`
        );
      }
      var badgeWidth = 0;
      if (attr.keys.length > 0) {
        badgeWidth = attr.keys.join(",");
        badgeWidth = measureTextWidth(badgeWidth, 9, 600) + 8;
        attrParts.push(
          `<rect x="${entityX + 6}" y="${rowY - 7}" width="${badgeWidth}" height="14" rx="2" ry="2" fill="var(--_key-badge)" />`
        );
        attrParts.push(
          `<text x="${entityX + 6 + badgeWidth / 2}" y="${rowY}" text-anchor="middle" dy="0.35em" font-size="9" font-weight="600" fill="var(--_text-sec)">${attr.keys.join(",")}</text>`
        );
      }
      attrParts.push(
        `<text x="${entityX + 8 + (badgeWidth > 0 ? badgeWidth + 6 : 0)}" y="${rowY}" class="mono" dy="0.35em" font-size="11" font-weight="400"><tspan fill="var(--_text-muted)">${escapeXml2(attr.type)}</tspan></text>`
      );
      attrParts.push(
        `<text x="${entityX + entityWidth - 8}" y="${rowY}" class="mono" text-anchor="end" dy="0.35em" font-size="11" font-weight="400"><tspan fill="var(--_text-sec)">${escapeXml2(attr.name)}</tspan></text>`
      );
      if (comment) {
        attrParts.push("</g>");
      }
      attr = attrParts.join("\n");
      l.call(k, "  " + attr.replace(/\n/g, "\n  "));
    }
    if (attributes.length === 0) {
      entityParts.push(
        `  <text x="${transparent + g / 2}" y="${m + rowHeight / 2}" text-anchor="middle" dy="0.35em" font-size="11" fill="var(--_text-faint)" font-style="italic">(no attributes)</text>`
      );
    }
    entityParts.push("</g>");
    transparent = entityParts.join("\n");
    font.call(colors, transparent);
  }
  for (var rel of diagram.relationships) {
    h = svgParts;
    colors = h.push;
    a: {
      if (rel.points.length < 2) {
        font = "";
        break a;
      }
      font = [];
      font.push(renderErCardinalityMarker(rel.points[0], rel.points[1], rel.cardinality1));
      font.push(
        renderErCardinalityMarker(
          rel.points[rel.points.length - 1],
          rel.points[rel.points.length - 2],
          rel.cardinality2
        )
      );
      font = font.join("\n");
    }
    colors.call(h, font);
  }
  for (let relationship of diagram.relationships) {
    diagram = svgParts;
    rel = diagram.push;
    a: {
      if (!relationship.label || relationship.points.length < 2) {
        h = "";
        break a;
      }
      h = getErPolylineMidpoint(relationship.points);
      font = measureMultilineText(relationship.label, 11, 400);
      colors = font.width + 8;
      font = font.height + 6;
      h = `<rect x="${h.x - colors / 2}" y="${h.y - font / 2}" width="${colors}" height="${font}" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="0.5" />\n${renderMultilineText(relationship.label, h.x, h.y, 11, 'text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-muted)"')}`;
    }
    rel.call(diagram, h);
  }
  svgParts.push("</svg>");
  return svgParts.join("\n");
}
function renderErRelationship(relationship) {
  if (relationship.points.length < 2) return "";
  var pointsStr = relationship.points.map((point) => `${point.x},${point.y}`).join(" "),
    dashAttr = relationship.identifying ? "" : ' stroke-dasharray="6 4"',
    labelAttr = relationship.label ? ` data-label="${escapeXmlAttr2(relationship.label)}"` : "";
  return `<polyline ${['class="er-relationship"', `data-entity1="${escapeXmlAttr2(relationship.entity1)}"`, `data-entity2="${escapeXmlAttr2(relationship.entity2)}"`, `data-cardinality1="${relationship.cardinality1}"`, `data-cardinality2="${relationship.cardinality2}"`, `data-identifying="${relationship.identifying}"`].join(" ")}${labelAttr} points="${pointsStr}" fill="none" stroke="var(--_line)" stroke-width="1"${dashAttr} />`;
}
function renderErCardinalityMarker(endpoint, nextPoint, cardinality) {
  var parts = [],
    dx = endpoint.x - nextPoint.x;
  nextPoint = endpoint.y - nextPoint.y;
  var g = Math.sqrt(dx * dx + nextPoint * nextPoint);
  if (g === 0) return "";
  dx /= g;
  nextPoint /= g;
  g = -nextPoint;
  var nearX = endpoint.x - dx * 4,
    nearY = endpoint.y - nextPoint * 4,
    farX = endpoint.x - dx * 16,
    farY = endpoint.y - nextPoint * 16,
    isMany = cardinality === "many" || cardinality === "zero-many",
    isZero = cardinality === "zero-one" || cardinality === "zero-many";
  if (cardinality === "one" || cardinality === "zero-one") {
    parts.push(
      `<line x1="${nearX + g * 6}" y1="${nearY + dx * 6}" x2="${nearX - g * 6}" y2="${nearY - dx * 6}" stroke="var(--_line)" stroke-width="1.25" />`
    );
    cardinality = nearX - dx * 4;
    let secondBarY = nearY - nextPoint * 4;
    parts.push(
      `<line x1="${cardinality + g * 6}" y1="${secondBarY + dx * 6}" x2="${cardinality - g * 6}" y2="${secondBarY - dx * 6}" stroke="var(--_line)" stroke-width="1.25" />`
    );
  }
  if (isMany) {
    parts.push(
      `<line x1="${nearX + g * 7}" y1="${nearY + dx * 7}" x2="${farX}" y2="${farY}" stroke="var(--_line)" stroke-width="1.25" />`
    );
    parts.push(
      `<line x1="${nearX}" y1="${nearY}" x2="${farX}" y2="${farY}" stroke="var(--_line)" stroke-width="1.25" />`
    );
    parts.push(
      `<line x1="${nearX - g * 7}" y1="${nearY - dx * 7}" x2="${farX}" y2="${farY}" stroke="var(--_line)" stroke-width="1.25" />`
    );
  }
  if (isZero) {
    cardinality = isMany ? 20 : 12;
    parts.push(
      `<circle cx="${endpoint.x - dx * cardinality}" cy="${endpoint.y - nextPoint * cardinality}" r="4" fill="var(--bg)" stroke="var(--_line)" stroke-width="1.25" />`
    );
  }
  return parts.join("\n");
}
function getErPolylineMidpoint(points) {
  if (points.length === 0)
    return {
      x: 0,
      y: 0,
    };
  if (points.length === 1) return points[0];
  var b = 0;
  for (var c = 1; c < points.length; c++) {
    var d = points[c].x - points[c - 1].x,
      f = points[c].y - points[c - 1].y;
    b += Math.sqrt(d * d + f * f);
  }
  if (b === 0) return points[0];
  f = b / 2;
  var accLength = 0;
  for (b = 1; b < points.length; b++) {
    c = points[b].x - points[b - 1].x;
    d = points[b].y - points[b - 1].y;
    let segLength = Math.sqrt(c * c + d * d);
    if (accLength + segLength >= f) {
      f = segLength > 0 ? (f - accLength) / segLength : 0;
      return {
        x: points[b - 1].x + c * f,
        y: points[b - 1].y + d * f,
      };
    }
    accLength += segLength;
  }
  return points[points.length - 1];
}
function escapeXmlAttr2(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
function clipEdgeToNodeShape(points, node, isStart) {
  if (
    points.length < 2 ||
    node.shape === "rectangle" ||
    node.shape === "rounded" ||
    node.shape === "stadium"
  )
    return points;
  var clippedPoints = [...points];
  if (node.shape === "diamond") {
    if (isStart) {
      clippedPoints[0] = intersectDiamondEdge(points[0], points[1], node);
    } else {
      isStart = points.length - 1;
      clippedPoints[isStart] = intersectDiamondEdge(points[isStart], points[isStart - 1], node);
    }
  }
  return clippedPoints;
}
function intersectDiamondEdge(endpoint, adjacentPoint, node) {
  var d = node.x + node.width / 2,
    f = node.y + node.height / 2,
    topVertex = {
      x: d,
      y: node.y,
    },
    rightVertex = {
      x: node.x + node.width,
      y: f,
    },
    bottomVertex = {
      x: d,
      y: node.y + node.height,
    };
  node = {
    x: node.x,
    y: f,
  };
  var dx = endpoint.x - adjacentPoint.x;
  adjacentPoint = endpoint.y - adjacentPoint.y;
  if (Math.abs(dx) < Math.abs(adjacentPoint)) {
    f = endpoint.x;
    return adjacentPoint > 0
      ? f <= d
        ? (intersectSegmentAtX(f, node, topVertex) ?? topVertex)
        : (intersectSegmentAtX(f, topVertex, rightVertex) ?? topVertex)
      : f <= d
        ? (intersectSegmentAtX(f, bottomVertex, node) ?? bottomVertex)
        : (intersectSegmentAtX(f, rightVertex, bottomVertex) ?? bottomVertex);
  }
  d = endpoint.y;
  return dx > 0
    ? d <= f
      ? (intersectSegmentAtY(d, topVertex, node) ?? node)
      : (intersectSegmentAtY(d, node, bottomVertex) ?? node)
    : d <= f
      ? (intersectSegmentAtY(d, topVertex, rightVertex) ?? rightVertex)
      : (intersectSegmentAtY(d, rightVertex, bottomVertex) ?? rightVertex);
}
function intersectSegmentAtY(a, p1, p2) {
  var d = p2.y - p1.y;
  if (Math.abs(d) < 0.001) return null;
  d = (a - p1.y) / d;
  return d < 0 || d > 1
    ? null
    : {
        x: p1.x + d * (p2.x - p1.x),
        y: a,
      };
}
function intersectSegmentAtX(a, p1, p2) {
  var d = p2.x - p1.x;
  if (Math.abs(d) < 0.001) return null;
  d = (a - p1.x) / d;
  return d < 0 || d > 1
    ? null
    : {
        x: a,
        y: p1.y + d * (p2.y - p1.y),
      };
}
function toElkDirection(direction) {
  switch (direction) {
    case "LR":
      return "RIGHT";
    case "RL":
      return "LEFT";
    case "BT":
      return "UP";
    default:
      return "DOWN";
  }
}
function computeFlowchartNodeSize(width, shape) {
  var height = measureMultilineText(width, 13, 500);
  width = height.width + 40;
  height = height.height + 20;
  if (shape === "diamond") {
    width = height = Math.max(width, height) + 24;
  }
  if (shape === "circle" || shape === "doublecircle") {
    width = Math.ceil(Math.sqrt(width * width + height * height)) + 8;
    height = width = shape === "doublecircle" ? width + 12 : width;
  }
  if (shape === "hexagon") {
    width += 20;
  }
  if (shape === "trapezoid" || shape === "trapezoid-alt") width += 20;
  if (shape === "asymmetric") {
    width += 12;
  }
  if (shape === "cylinder") {
    height += 14;
  }
  if (shape === "state-start" || shape === "state-end")
    return {
      width: 28,
      height: 28,
    };
  width = Math.max(width, 60);
  height = Math.max(height, 36);
  return {
    width: width,
    height: height,
  };
}
function graphToElk(graph, config) {
  var set = new Set(),
    set2 = new Set();
  for (var f of graph.subgraphs) {
    set2.add(f.id);
    collectSubgraphIds(f, set, set2);
  }
  var g = buildNodeSubgraphMap(graph.subgraphs),
    map = new Map();
  map.set(null, []);
  f = [];
  for (var index = 0; index < graph.edges.length; index++) {
    var edge = graph.edges[index],
      portId = g.get(edge.source),
      targetSubgraph = g.get(edge.target);
    if (portId && portId === targetSubgraph) {
      if (!map.has(portId)) {
        map.set(portId, []);
      }
      map.get(portId).push({
        index: index,
        edge: edge,
      });
    } else {
      if (portId || targetSubgraph) {
        f.push({
          index: index,
          edge: edge,
          sourceSubgraph: portId,
          targetSubgraph: targetSubgraph,
        });
      } else {
        map.get(null).push({
          index: index,
          edge: edge,
        });
      }
    }
  }
  g = graph.subgraphs.some((subgraph) => subgraph.direction !== undefined);
  index = {
    id: "root",
    layoutOptions: {
      "elk.algorithm": "layered",
      "elk.direction": toElkDirection(graph.direction),
      "elk.spacing.nodeNode": String(config.nodeSpacing),
      "elk.layered.spacing.nodeNodeBetweenLayers": String(config.layerSpacing),
      "elk.spacing.edgeEdge": "12",
      "elk.layered.spacing.edgeEdgeBetweenLayers": "12",
      "elk.layered.spacing.edgeNodeBetweenLayers": "12",
      "elk.padding": `[top=${config.padding},left=${config.padding},bottom=${config.padding},right=${config.padding}]`,
      "elk.edgeRouting": "ORTHOGONAL",
      "elk.layered.nodePlacement.bk.fixedAlignment": "BALANCED",
      "elk.contentAlignment": "H_CENTER V_CENTER",
      "elk.layered.thoroughness": String(MERMAID_LAYOUT_DEFAULTS.thoroughness),
      "elk.layered.highDegreeNodes.treatment": "true",
      "elk.layered.highDegreeNodes.threshold": "8",
      "elk.layered.compaction.postCompaction.strategy": "LEFT_RIGHT_CONSTRAINT_LOCKING",
      "elk.layered.considerModelOrder.strategy": "NODES_AND_EDGES",
      "elk.layered.wrapping.strategy": "OFF",
      "elk.hierarchyHandling": g ? "SEPARATE" : "INCLUDE_CHILDREN",
    },
    children: [],
    edges: [],
  };
  edge = new Map();
  if (g)
    for (let {
      index: edgeIndex,
      edge: edge2,
      sourceSubgraph: sourceSubgraph,
      targetSubgraph: targetSubgraph,
    } of f) {
      if (sourceSubgraph) {
        portId = `${sourceSubgraph}_out_${edgeIndex}`;
        if (!edge.has(sourceSubgraph)) edge.set(sourceSubgraph, []);
        edge.get(sourceSubgraph).push({
          portId: portId,
          edgeIndex: edgeIndex,
          direction: "outgoing",
          internalNodeId: edge2.source,
        });
      }
      if (targetSubgraph) {
        portId = `${targetSubgraph}_in_${edgeIndex}`;
        if (!edge.has(targetSubgraph)) edge.set(targetSubgraph, []);
        edge.get(targetSubgraph).push({
          portId: portId,
          edgeIndex: edgeIndex,
          direction: "incoming",
          internalNodeId: edge2.target,
        });
      }
    }
  for (let [nodeId, node] of graph.nodes) {
    portId = nodeId;
    targetSubgraph = node;
    if (!set.has(portId) && !set2.has(portId)) {
      let flowchartNodeSize = computeFlowchartNodeSize(targetSubgraph.label, targetSubgraph.shape);
      index.children.push({
        id: portId,
        width: flowchartNodeSize.width,
        height: flowchartNodeSize.height,
        labels: [
          {
            text: targetSubgraph.label,
          },
        ],
      });
    }
  }
  for (let topSubgraph of graph.subgraphs)
    index.children.push(buildElkSubgraph(topSubgraph, graph, config, map, edge));
  for (let { index: index2, edge: edge } of map.get(null)) {
    graph = {
      id: `e${index2}`,
      sources: [edge.source],
      targets: [edge.target],
    };
    if (edge.label) {
      config = measureMultilineText(edge.label, 11, 400);
      graph.labels = [
        {
          text: edge.label,
          width: config.width + 8,
          height: config.height + 6,
          layoutOptions: {
            "elk.edgeLabels.inline": "true",
            "elk.edgeLabels.placement": "CENTER",
          },
        },
      ];
    }
    index.edges.push(graph);
  }
  for (let {
    index: index2,
    edge: edge,
    sourceSubgraph: sourceSubgraph,
    targetSubgraph: targetSubgraph,
  } of f) {
    f = {
      id: `e${index2}`,
      sources: g && sourceSubgraph ? [`${sourceSubgraph}_out_${index2}`] : [edge.source],
      targets: g && targetSubgraph ? [`${targetSubgraph}_in_${index2}`] : [edge.target],
    };
    if (edge.label) {
      graph = measureMultilineText(edge.label, 11, 400);
      f.labels = [
        {
          text: edge.label,
          width: graph.width + 8,
          height: graph.height + 6,
          layoutOptions: {
            "elk.edgeLabels.inline": "true",
            "elk.edgeLabels.placement": "CENTER",
          },
        },
      ];
    }
    index.edges.push(f);
  }
  return index;
}
function buildElkSubgraph(subgraph, graph, config, subgraphEdges, subgraphPorts) {
  var layoutOptions = {
    "elk.algorithm": "layered",
    "elk.padding": "[top=44,left=16,bottom=16,right=16]",
    "elk.edgeRouting": "ORTHOGONAL",
    "elk.contentAlignment": "H_CENTER V_CENTER",
    "elk.spacing.edgeEdge": "12",
    "elk.layered.spacing.edgeEdgeBetweenLayers": "12",
    "elk.layered.spacing.edgeNodeBetweenLayers": "12",
    "elk.layered.nodePlacement.bk.fixedAlignment": "BALANCED",
    "elk.layered.spacing.nodeNodeBetweenLayers": String(config.layerSpacing),
    "elk.spacing.nodeNode": String(config.nodeSpacing),
  };
  if (subgraph.direction) {
    layoutOptions["elk.direction"] = toElkDirection(subgraph.direction);
  }
  layoutOptions = {
    id: subgraph.id,
    layoutOptions: layoutOptions,
    labels: subgraph.label
      ? [
          {
            text: subgraph.label,
          },
        ]
      : undefined,
    children: [],
    edges: [],
  };
  var id = subgraphPorts.get(subgraph.id) ?? [];
  if (id.length > 0) {
    layoutOptions.ports = id.map((item) => ({
      id: item.portId,
    }));
  }
  for (let id of subgraph.nodeIds) {
    let node = graph.nodes.get(id);
    if (node) {
      let flowchartNodeSize = computeFlowchartNodeSize(node.label, node.shape);
      layoutOptions.children.push({
        id: id,
        width: flowchartNodeSize.width,
        height: flowchartNodeSize.height,
        labels: [
          {
            text: node.label,
          },
        ],
      });
    }
  }
  for (let childSubgraph of subgraph.children)
    layoutOptions.children.push(
      buildElkSubgraph(childSubgraph, graph, config, subgraphEdges, subgraphPorts)
    );
  subgraph = subgraphEdges.get(subgraph.id) ?? [];
  for (let { index: index, edge: edge } of subgraph) {
    subgraph = {
      id: `e${index}`,
      sources: [edge.source],
      targets: [edge.target],
    };
    if (edge.label) {
      graph = measureMultilineText(edge.label, 11, 400);
      subgraph.labels = [
        {
          text: edge.label,
          width: graph.width + 8,
          height: graph.height + 6,
          layoutOptions: {
            "elk.edgeLabels.inline": "true",
            "elk.edgeLabels.placement": "CENTER",
          },
        },
      ];
    }
    layoutOptions.edges.push(subgraph);
  }
  for (let port of id) {
    id = `e${port.edgeIndex}_internal`;
    layoutOptions.edges.push(
      port.direction === "incoming"
        ? {
            id: id,
            sources: [port.portId],
            targets: [port.internalNodeId],
          }
        : {
            id: id,
            sources: [port.internalNodeId],
            targets: [port.portId],
          }
    );
  }
  return layoutOptions;
}
function collectSubgraphIds(subgraph, nodeIds, subgraphIds) {
  for (let nodeId of subgraph.nodeIds) nodeIds.add(nodeId);
  for (let childSubgraph of subgraph.children) {
    subgraphIds.add(childSubgraph.id);
    collectSubgraphIds(childSubgraph, nodeIds, subgraphIds);
  }
}
function buildNodeSubgraphMap(subgraphs) {
  function visit(subgraph) {
    for (let nodeId of subgraph.nodeIds) map.set(nodeId, subgraph.id);
    for (let childSubgraph of subgraph.children) visit(childSubgraph);
  }
  var map = new Map();
  for (let topSubgraph of subgraphs) visit(topSubgraph);
  return map;
}
function collectGroupBounds(groups) {
  var bounds = [];
  for (let group of groups) {
    bounds.push({
      x: group.x,
      y: group.y,
      right: group.x + group.width,
      bottom: group.y + group.height,
    });
    bounds.push(...collectGroupBounds(group.children));
  }
  return bounds;
}
function elkToPositionedGraph(height, graph, mergeEdges = false) {
  var nodes = [],
    edges = [],
    groups = [],
    h = new Set();
  for (let subgraph of graph.subgraphs) collectSubgraphTreeIds(subgraph, h);
  extractLayoutNodesAndGroups(height, graph, h, nodes, groups, 0, 0);
  h = collectGroupBounds(groups);
  h =
    h.length > 0
      ? {
          leftX: Math.min(...h.map((item) => item.x)) - 20,
          rightX: Math.max(...h.map((item) => item.right)) + 20,
        }
      : undefined;
  extractRoutedEdges(height, graph, edges, h);
  alignSameLayerNodes(nodes, edges, graph.direction);
  if (mergeEdges) {
    mergeHubEdges(edges, nodes, groups, graph.direction);
  }
  graph = new Map(nodes.map((item) => [item.id, item]));
  for (var width of edges) {
    mergeEdges = graph.get(width.source);
    h = graph.get(width.target);
    if (mergeEdges) width.points = clipEdgeToNodeShape(width.points, mergeEdges, true);
    if (h) width.points = clipEdgeToNodeShape(width.points, h, false);
  }
  width = height.width ?? 800;
  height = height.height ?? 600;
  graph = MERMAID_LAYOUT_DEFAULTS.padding;
  for (let edge of edges) {
    for (let point of edge.points) {
      width = Math.max(width, point.x + 8 + graph);
      height = Math.max(height, point.y + 8 + graph);
    }
    if (edge.labelPosition) {
      width = Math.max(width, edge.labelPosition.x + 60 + graph);
      height = Math.max(height, edge.labelPosition.y + 20 + graph);
    }
  }
  return {
    width: width,
    height: height,
    nodes: nodes,
    edges: edges,
    groups: groups,
  };
}
function extractLayoutNodesAndGroups(elkNode, graph, subgraphIds, nodes, groups, offsetX, offsetY) {
  if (elkNode.children)
    for (let child of elkNode.children) {
      elkNode = (child.x ?? 0) + offsetX;
      let t = (child.y ?? 0) + offsetY,
        width = child.width ?? 0,
        height = child.height ?? 0;
      if (subgraphIds.has(child.id)) {
        var children = [];
        extractLayoutNodesAndGroups(child, graph, subgraphIds, nodes, children, elkNode, t);
        var inlineStyle = findSubgraphById(graph.subgraphs, child.id);
        groups.push({
          id: child.id,
          label: inlineStyle?.label ?? "",
          x: elkNode,
          y: t,
          width: width,
          height: height,
          children: children,
        });
      } else {
        if ((children = graph.nodes.get(child.id))) {
          inlineStyle = undefined;
          var m = child.id,
            mermaidGraph = graph,
            p = mermaidGraph.classAssignments.get(m);
          if (p && (p = mermaidGraph.classDefs.get(p))) {
            inlineStyle = {
              ...p,
            };
          }
          if ((m = mermaidGraph.nodeStyles.get(m))) {
            inlineStyle = inlineStyle
              ? {
                  ...inlineStyle,
                  ...m,
                }
              : {
                  ...m,
                };
          }
          nodes.push({
            id: child.id,
            label: children.label,
            shape: children.shape,
            x: elkNode,
            y: t,
            width: width,
            height: height,
            inlineStyle: inlineStyle,
          });
        }
        if (child.children && child.children.length > 0) {
          extractLayoutNodesAndGroups(child, graph, subgraphIds, nodes, groups, elkNode, t);
        }
      }
    }
}
function getPolylineMidpoint(points) {
  if (points.length === 0)
    return {
      x: 0,
      y: 0,
    };
  if (points.length === 1) return points[0];
  var b = 0;
  for (var c = 1; c < points.length; c++) {
    var d = points[c].x - points[c - 1].x,
      f = points[c].y - points[c - 1].y;
    b += Math.sqrt(d * d + f * f);
  }
  f = b / 2;
  for (b = 1; b < points.length; b++) {
    c = points[b].x - points[b - 1].x;
    d = points[b].y - points[b - 1].y;
    let segLength = Math.sqrt(c * c + d * d);
    if (f <= segLength) {
      f /= segLength;
      return {
        x: points[b - 1].x + f * c,
        y: points[b - 1].y + f * d,
      };
    }
    f -= segLength;
  }
  return points[points.length - 1];
}
function extractRoutedEdges(height, graph, edges, groupBounds) {
  var points = new Map();
  collectElkEdgeRoutes(height, points, 0, 0);
  height = 0;
  for (let [edgeIndex, edgeRoute] of points) {
    var g = edgeIndex;
    points = edgeRoute;
    var hasArrowEnd = graph.edges[g];
    if (!hasArrowEnd) continue;
    var rawPoints = [];
    if (points.outgoing && points.outgoing.points.length > 0) {
      rawPoints.push(...points.outgoing.points);
    }
    if (points.external && points.external.points.length > 0) {
      if (rawPoints.length > 0) {
        rawPoints.push(...points.external.points.slice(1));
      } else {
        rawPoints.push(...points.external.points);
      }
    }
    if (points.incoming && points.incoming.points.length > 0) {
      if (rawPoints.length > 0) {
        rawPoints.push(...points.incoming.points.slice(1));
      } else {
        rawPoints.push(...points.incoming.points);
      }
    }
    let resolvedLabelPos;
    if (hasArrowEnd.label && rawPoints.length >= 2) {
      resolvedLabelPos = points.external?.labelPosition ?? getPolylineMidpoint(rawPoints);
    }
    points = orthogonalizeEdgePoints(rawPoints, groupBounds, height);
    if (points !== rawPoints) {
      height++;
    }
    if (hasArrowEnd.label && points !== rawPoints && points.length >= 2) {
      resolvedLabelPos = getPolylineMidpoint(points);
    }
    rawPoints = edges;
    var push = rawPoints.push,
      source = hasArrowEnd.source,
      target = hasArrowEnd.target,
      label = hasArrowEnd.label,
      style = hasArrowEnd.style,
      hasArrowStart = hasArrowEnd.hasArrowStart;
    hasArrowEnd = hasArrowEnd.hasArrowEnd;
    var labelPosition = resolvedLabelPos;
    let inlineStyle = undefined;
    var sourceGraph = graph;
    let defaultLinkStyle = sourceGraph.linkStyles.get("default");
    if (defaultLinkStyle) {
      inlineStyle = {
        ...defaultLinkStyle,
      };
    }
    if ((g = sourceGraph.linkStyles.get(g))) {
      inlineStyle = inlineStyle
        ? {
            ...inlineStyle,
            ...g,
          }
        : {
            ...g,
          };
    }
    push.call(rawPoints, {
      source: source,
      target: target,
      label: label,
      style: style,
      hasArrowStart: hasArrowStart,
      hasArrowEnd: hasArrowEnd,
      points: points,
      labelPosition: labelPosition,
      inlineStyle: inlineStyle,
    });
  }
}
function orthogonalizeEdgePoints(points, groupBounds, height = 0) {
  if (points.length < 2) return points;
  var d = false;
  for (var f = 1; f < points.length; f++) {
    var g = Math.abs(points[f].y - points[f - 1].y);
    if (Math.abs(points[f].x - points[f - 1].x) > 1 && g > 1) {
      d = true;
      break;
    }
  }
  if (!d) return points;
  d = [points[0]];
  for (f = 1; f < points.length; f++) {
    g = d[d.length - 1];
    let currPoint = points[f];
    var h = Math.abs(currPoint.y - g.y);
    if (Math.abs(currPoint.x - g.x) > 1 && h > 1) {
      if (groupBounds) {
        h = Math.floor(height / 2) * 12;
        h = height % 2 === 0 ? groupBounds.rightX + h : groupBounds.leftX - h;
        d.push({
          x: h,
          y: g.y,
        });
        d.push({
          x: h,
          y: currPoint.y,
        });
      } else {
        h = (g.y + currPoint.y) / 2;
        d.push({
          x: g.x,
          y: h,
        });
        d.push({
          x: currPoint.x,
          y: h,
        });
      }
    }
    d.push(currPoint);
  }
  return d;
}
function collectElkEdgeRoutes(elkNode, routesMap, offsetX, offsetY) {
  if (elkNode.edges)
    for (let elkEdge of elkNode.edges) {
      let isInternal = elkEdge.id.endsWith("_internal"),
        edgeIndex = parseInt(elkEdge.id.substring(1), 10);
      if (isNaN(edgeIndex)) continue;
      let points = [];
      if (elkEdge.sections && elkEdge.sections.length > 0) {
        var f = elkEdge.sections[0];
        points.push({
          x: f.startPoint.x + offsetX,
          y: f.startPoint.y + offsetY,
        });
        if (f.bendPoints)
          for (let bendPoint of f.bendPoints)
            points.push({
              x: bendPoint.x + offsetX,
              y: bendPoint.y + offsetY,
            });
        points.push({
          x: f.endPoint.x + offsetX,
          y: f.endPoint.y + offsetY,
        });
      }
      let labelPosition;
      if (elkEdge.labels && elkEdge.labels.length > 0) {
        f = elkEdge.labels[0];
        if (f.x != null && f.y != null) {
          labelPosition = {
            x: f.x + (f.width ?? 0) / 2 + offsetX,
            y: f.y + (f.height ?? 0) / 2 + offsetY,
          };
        }
      }
      if (!routesMap.has(edgeIndex)) {
        routesMap.set(edgeIndex, {});
      }
      f = routesMap.get(edgeIndex);
      if (isInternal) {
        var g = elkEdge.sources?.[0] ?? "",
          h = elkEdge.targets?.[0] ?? "";
        g = g.includes("_in_") || g.includes("_out_");
        h = h.includes("_in_") || h.includes("_out_");
        if (g) {
          f.incoming = {
            edgeIndex: edgeIndex,
            isInternal: isInternal,
            points: points,
            labelPosition: labelPosition,
          };
        } else {
          if (h) {
            f.outgoing = {
              edgeIndex: edgeIndex,
              isInternal: isInternal,
              points: points,
              labelPosition: labelPosition,
            };
          }
        }
      } else
        f.external = {
          edgeIndex: edgeIndex,
          isInternal: isInternal,
          points: points,
          labelPosition: labelPosition,
        };
    }
  if (elkNode.children)
    for (let child of elkNode.children)
      collectElkEdgeRoutes(child, routesMap, offsetX + (child.x ?? 0), offsetY + (child.y ?? 0));
}
function findSubgraphById(subgraphs, id) {
  for (let subgraph of subgraphs) {
    if (subgraph.id === id) return subgraph;
    if ((subgraphs = findSubgraphById(subgraph.children, id))) return subgraphs;
  }
}
function collectSubgraphTreeIds(subgraph, ids) {
  ids.add(subgraph.id);
  for (let child of subgraph.children) collectSubgraphTreeIds(child, ids);
}
function alignSameLayerNodes(nodes, edges, direction) {
  if (nodes.length !== 0) {
    var isHorizontal = direction === "LR" || direction === "RL",
      set = new Set();
    for (var g of edges) {
      set.add(`${g.source}:${g.target}`);
      set.add(`${g.target}:${g.source}`);
    }
    direction = MERMAID_LAYOUT_DEFAULTS.layerSpacing * 0.6;
    var sortedNodes = [...nodes].sort((nodeA, nodeB) =>
      isHorizontal ? nodeA.x - nodeB.x : nodeA.y - nodeB.y
    );
    g = [];
    var k = [sortedNodes[0]];
    for (let m = 1; m < sortedNodes.length; m++) {
      let gap =
          (isHorizontal ? sortedNodes[m].x : sortedNodes[m].y) -
          (isHorizontal ? sortedNodes[m - 1].x : sortedNodes[m - 1].y),
        hasEdgeToLayer = k.some((item) => set.has(`${item.id}:${sortedNodes[m].id}`));
      if (gap <= direction && !hasEdgeToLayer) {
        k.push(sortedNodes[m]);
      } else {
        g.push(k);
        k = [sortedNodes[m]];
      }
    }
    g.push(k);
    direction = new Map();
    for (var l of g) {
      if (l.length <= 1) continue;
      k = l.map((item) => (isHorizontal ? item.x : item.y));
      g = Math.min(...k);
      k = Math.max(...k);
      if (k - g <= 1) continue;
      g = (g + k) / 2;
      for (let node of l) {
        k = g - (isHorizontal ? node.x : node.y);
        if (Math.abs(k) > 0.5) {
          if (isHorizontal) node.x = g;
          else node.y = g;
          direction.set(node.id, k);
        }
      }
    }
    if (direction.size !== 0) {
      nodes.map((item) => [item.id, item]);
      for (let edge of edges) {
        if (edge.points.length < 2) continue;
        edges = direction.get(edge.source);
        nodes = direction.get(edge.target);
        if (edges != null) {
          l = edge.points[0];
          if (isHorizontal) {
            l.x += edges;
            if (edge.points.length > 1 && edge.points[1].x === l.x - edges) {
              edge.points[1].x += edges;
            }
          } else {
            l.y += edges;
            if (edge.points.length > 1 && edge.points[1].y === l.y - edges) {
              edge.points[1].y += edges;
            }
          }
        }
        if (nodes != null) {
          edges = edge.points[edge.points.length - 1];
          if (isHorizontal) {
            edges.x += nodes;
            if (edge.points.length > 1) {
              l = edge.points[edge.points.length - 2];
              if (l.x === edges.x - nodes) {
                l.x += nodes;
              }
            }
          } else {
            edges.y += nodes;
            if (edge.points.length > 1) {
              l = edge.points[edge.points.length - 2];
              if (l.y === edges.y - nodes) {
                l.y += nodes;
              }
            }
          }
        }
      }
    }
  }
}
function findContainingGroups(a, b, groups) {
  var result = [];
  for (let group of groups) {
    if (a >= group.x && a <= group.x + group.width && b >= group.y && b <= group.y + group.height) {
      result.push(group);
      result.push(...findContainingGroups(a, b, group.children));
    }
  }
  return result;
}
function nudgeJunctionOutsideGroups(targetCoord, anchorX, anchorY, groups, direction) {
  var isLR = direction === "LR",
    isRL = direction === "RL";
  direction = direction === "BT";
  var isHorizontal = isLR || isRL,
    set = new Set(findContainingGroups(anchorX, anchorY, groups).map((item) => item.id));
  return (anchorX = findContainingGroups(
    isHorizontal ? targetCoord : anchorX,
    isHorizontal ? anchorY : targetCoord,
    groups
  ).find((item) => !set.has(item.id)))
    ? isLR
      ? anchorX.x - 12
      : isRL
        ? anchorX.x + anchorX.width + 12
        : direction
          ? anchorX.y + anchorX.height + 12
          : anchorX.y - 12
    : targetCoord;
}
function mergeHubEdges(edges2, nodes, groups, direction) {
  function getMergeableEdges(candidateEdges, hubNode, kind) {
    if (candidateEdges.length < 2) return [];
    var style = candidateEdges[0].style;
    return candidateEdges.some((item) => item.label || item.style !== style)
      ? []
      : candidateEdges.filter((item) =>
          (item = map.get(kind === "out" ? item.target : item.source))
            ? kind === "out"
              ? isDownstream(hubNode, item)
              : isDownstream(item, hubNode)
            : false
        );
  }
  var map = new Map(nodes.map((item) => [item.id, item])),
    set = new Set(),
    isLeftToRight = direction === "LR",
    isRightToLeft = direction === "RL",
    isBottomToTop = direction === "BT",
    isHorizontal = isLeftToRight || isRightToLeft,
    flowSign = isRightToLeft || isBottomToTop ? -1 : 1,
    getCrossCenter = (node) =>
      (isHorizontal ? node.y : node.x) + (isHorizontal ? node.height : node.width) / 2,
    getExitCoord = (node) =>
      isLeftToRight
        ? node.x + node.width
        : isRightToLeft
          ? node.x
          : isBottomToTop
            ? node.y
            : node.y + node.height,
    getEntryCoord = (node) =>
      isLeftToRight
        ? node.x
        : isRightToLeft
          ? node.x + node.width
          : isBottomToTop
            ? node.y + node.height
            : node.y,
    toPoint = (flowCoord, crossCoord) =>
      isHorizontal
        ? {
            x: flowCoord,
            y: crossCoord,
          }
        : {
            x: crossCoord,
            y: flowCoord,
          },
    isDownstream = (fromNode, toNode) =>
      isLeftToRight
        ? toNode.x > fromNode.x + fromNode.width
        : isRightToLeft
          ? toNode.x + toNode.width < fromNode.x
          : isBottomToTop
            ? toNode.y + toNode.height < fromNode.y
            : toNode.y > fromNode.y + fromNode.height,
    flowMin = (coords) => (flowSign > 0 ? Math.min(...coords) : Math.max(...coords)),
    flowMax = (coords) => (flowSign > 0 ? Math.max(...coords) : Math.min(...coords)),
    hubs = [],
    edges = new Map();
  for (var junction of edges2) {
    if (junction.source !== junction.target) {
      if (!edges.has(junction.source)) edges.set(junction.source, []);
      edges.get(junction.source).push(junction);
    }
  }
  for (let [sourceId, outEdges] of edges) {
    junction = outEdges;
    edges = map.get(sourceId);
    if (!edges) continue;
    junction = getMergeableEdges(junction, edges, "out");
    if (junction.length < 2) continue;
    var junction2 = getExitCoord(edges);
    junction2 +=
      (flowMin(junction.map((item) => getEntryCoord(map.get(item.target)))) - junction2) / 2;
    junction2 = nudgeJunctionOutsideGroups(
      junction2,
      edges.x + edges.width / 2,
      edges.y + edges.height / 2,
      groups,
      direction
    );
    hubs.push({
      kind: "out",
      hub: edges,
      edges: junction,
      junction: junction2,
    });
    junction.forEach((item) => set.add(item));
  }
  edges = new Map();
  for (var D of edges2) {
    if (!(set.has(D) || D.source === D.target)) {
      if (!edges.has(D.target)) edges.set(D.target, []);
      edges.get(D.target).push(D);
    }
  }
  for (let [targetId, inEdges] of edges) {
    edges = inEdges;
    D = map.get(targetId);
    if (!D) continue;
    edges = getMergeableEdges(edges, D, "in");
    if (edges.length < 2) continue;
    junction = flowMax(edges.map((item) => getExitCoord(map.get(item.source))));
    junction += (getEntryCoord(D) - junction) / 2;
    junction = nudgeJunctionOutsideGroups(
      junction,
      D.x + D.width / 2,
      D.y + D.height / 2,
      groups,
      direction
    );
    hubs.push({
      kind: "in",
      hub: D,
      edges: edges,
      junction: junction,
    });
  }
  var map2 = new Map(),
    map3 = new Map();
  direction = (portMap, nodeId, hub) => {
    var nodeHubs = portMap.get(nodeId) ?? [];
    if (!nodeHubs.includes(hub)) {
      nodeHubs.push(hub);
    }
    portMap.set(nodeId, nodeHubs);
  };
  for (var I of hubs)
    for (var J of I.edges) {
      direction(map2, J.source, I);
      direction(map3, J.target, I);
    }
  var getHubSortPos = (hub, nodeId) => {
      if (hub.hub.id !== nodeId) return getCrossCenter(hub.hub);
      nodeId = hub.edges.map((edge) => map.get(hub.kind === "out" ? edge.target : edge.source));
      return nodeId.reduce((acc, item) => acc + getCrossCenter(item), 0) / nodeId.length;
    },
    map4 = new Map(),
    map5 = new Map(hubs.map((item, index) => [item, index])),
    getPortKey = (portMap, nodeId, hub) =>
      `${portMap === map2 ? "exit" : "entry"}:${nodeId}:${map5.get(hub)}`;
  for (let portMap of [map2, map3])
    for (let [rawNodeId, portHubs] of portMap) {
      let nodeId = rawNodeId;
      I = portHubs;
      let node = map.get(nodeId),
        sortedHubs = [...I].sort(
          (hubA, hubB) => getHubSortPos(hubA, nodeId) - getHubSortPos(hubB, nodeId)
        );
      sortedHubs.forEach((item, index) =>
        map4.set(
          getPortKey(portMap, nodeId, item),
          (isHorizontal ? node.y : node.x) +
            ((isHorizontal ? node.height : node.width) * (index + 1)) / (sortedHubs.length + 1)
        )
      );
    }
  var groupBounds = collectGroupBounds(groups);
  I = (hub, limitCoord) => {
    var crossCoords = hub.edges.flatMap((edge) => [
        map4.get(getPortKey(map2, edge.source, hub)),
        map4.get(getPortKey(map3, edge.target, hub)),
      ]),
      minCross = Math.min(...crossCoords);
    crossCoords = Math.max(...crossCoords);
    var maxOffset = Math.abs(limitCoord - hub.junction);
    for (let groupBound of groupBounds) {
      let [crossStart, crossEnd] = isHorizontal
        ? [groupBound.y, groupBound.bottom]
        : [groupBound.x, groupBound.right];
      if (!(crossEnd < minCross || crossStart > crossCoords))
        for (let boundCoord of isHorizontal
          ? [groupBound.x, groupBound.right]
          : [groupBound.y, groupBound.bottom]) {
          if (!((boundCoord - hub.junction) * (limitCoord - hub.junction) <= 0))
            maxOffset = Math.min(maxOffset, Math.abs(boundCoord - hub.junction));
        }
    }
    return maxOffset;
  };
  groups = new Set(
    hubs.filter((item) =>
      item.edges.some(
        (edge) => map2.get(edge.source).length > 1 || map3.get(edge.target).length > 1
      )
    )
  );
  J = new Map();
  for (var P of groups) {
    direction = Math.round(P.junction * 2) / 2;
    J.set(direction, [...(J.get(direction) ?? []), P]);
  }
  for (var Q of J.values()) {
    if (Q.length < 2) continue;
    P = Q.filter((item) => item.kind === "out").sort(
      (hubA, hubB) => getCrossCenter(hubA.hub) - getCrossCenter(hubB.hub)
    );
    J = Q.filter((item) => item.kind === "in").sort(
      (hubA, hubB) => getCrossCenter(hubA.hub) - getCrossCenter(hubB.hub)
    );
    let inOffset = P.length > 0 ? 1 : 0,
      spacing = 12;
    for (var T of P) spacing = Math.min(spacing, I(T, getExitCoord(T.hub)) / P.length);
    for (let inHub of J)
      spacing = Math.min(spacing, I(inHub, getEntryCoord(inHub.hub)) / (J.length + inOffset));
    P.forEach((item, index) => {
      item.junction -= flowSign * index * spacing;
    });
    J.forEach((item, index) => {
      item.junction += flowSign * (index + inOffset) * spacing;
    });
  }
  var routeHubEdges = (hub) => {
    for (let hubEdge of hub.edges) {
      let sourceNode = map.get(hubEdge.source),
        targetNode = map.get(hubEdge.target),
        sourceCross = map4.get(getPortKey(map2, hubEdge.source, hub)),
        targetCross = map4.get(getPortKey(map3, hubEdge.target, hub));
      hubEdge.points = [
        toPoint(getExitCoord(sourceNode), sourceCross),
        toPoint(hub.junction, sourceCross),
        toPoint(hub.junction, targetCross),
        toPoint(getEntryCoord(targetNode), targetCross),
      ];
    }
  };
  hubs.forEach(routeHubEdges);
  var getFlowCoord = (point) => (isHorizontal ? point.x : point.y),
    getCrossCoord = (point) => (isHorizontal ? point.y : point.x),
    map6 = new Map();
  for (let hub of hubs) hub.edges.forEach((edge) => map6.set(edge, hub));
  var collectObstacles = (hub, isCrossAxis, spanStart, spanEnd) => {
      var getTargetCoord = isCrossAxis ? getCrossCoord : getFlowCoord,
        getSpanCoord = isCrossAxis ? getFlowCoord : getCrossCoord,
        spanMin = Math.min(spanStart, spanEnd);
      spanStart = Math.max(spanStart, spanEnd);
      spanEnd = [];
      for (let otherEdge of edges2)
        if (map6.get(otherEdge) !== hub)
          for (let pa = 1; pa < otherEdge.points.length; pa++) {
            let prevPoint = otherEdge.points[pa - 1],
              currPoint = otherEdge.points[pa];
            if (!(Math.abs(getTargetCoord(prevPoint) - getTargetCoord(currPoint)) > 0.5)) {
              if (
                Math.min(spanStart, Math.max(getSpanCoord(prevPoint), getSpanCoord(currPoint))) -
                  Math.max(spanMin, Math.min(getSpanCoord(prevPoint), getSpanCoord(currPoint))) >
                1
              ) {
                spanEnd.push([getTargetCoord(prevPoint), getTargetCoord(prevPoint)]);
              }
            }
          }
      for (let node of nodes) {
        let [targetPos, targetSize, orthoPos, orthoSize] = isCrossAxis
          ? [
              isHorizontal ? node.y : node.x,
              isHorizontal ? node.height : node.width,
              isHorizontal ? node.x : node.y,
              isHorizontal ? node.width : node.height,
            ]
          : [
              isHorizontal ? node.x : node.y,
              isHorizontal ? node.width : node.height,
              isHorizontal ? node.y : node.x,
              isHorizontal ? node.height : node.width,
            ];
        if (Math.min(spanStart, orthoPos + orthoSize) - Math.max(spanMin, orthoPos) > 1) {
          spanEnd.push([targetPos, targetPos + targetSize]);
        }
      }
      return spanEnd;
    },
    findClearCoord = (initialCoord, obstacles, minBound, maxBound) => {
      var lineCoords = [];
      for (let [obsStart, obsEnd] of obstacles) {
        obstacles = obsStart;
        var da = obsEnd;
        if (da <= obstacles) {
          lineCoords.push(obstacles);
        } else {
          if (da <= initialCoord) {
            minBound = Math.max(minBound, da);
          } else {
            if (obstacles >= initialCoord) {
              maxBound = Math.min(maxBound, obstacles);
            } else {
              if (initialCoord - obstacles < da - initialCoord) {
                maxBound = Math.min(maxBound, initialCoord);
              } else {
                minBound = Math.max(minBound, initialCoord);
              }
            }
          }
        }
      }
      obstacles = (coord) =>
        lineCoords.reduce((acc, item) => Math.min(acc, Math.abs(item - coord)), 8);
      if (obstacles(initialCoord) >= 7.999999) return initialCoord;
      var sortedCoords = [...lineCoords].sort((coordA, coordB) => coordA - coordB),
        candidates = [minBound + 0.5, maxBound - 0.5];
      sortedCoords.forEach((item, index) =>
        candidates.push(item - 8, item + 8, (item + (sortedCoords[index + 1] ?? item)) / 2)
      );
      da = initialCoord;
      var bestClearance = obstacles(initialCoord);
      for (let candidate of candidates) {
        if (candidate < minBound + 0.5 || candidate > maxBound - 0.5) continue;
        let clearanceDelta = obstacles(candidate) - bestClearance;
        if (
          clearanceDelta > 1e-6 ||
          (clearanceDelta > -1e-6 &&
            Math.abs(candidate - initialCoord) < Math.abs(da - initialCoord))
        ) {
          da = candidate;
          bestClearance = obstacles(candidate);
        }
      }
      return da;
    };
  for (let hub of groups) {
    Q = hub.edges.map((edge) => map.get(hub.kind === "out" ? edge.target : edge.source));
    hubs = hub.kind === "out" ? getExitCoord(hub.hub) : flowMax(Q.map(getExitCoord));
    Q = hub.kind === "out" ? flowMin(Q.map(getEntryCoord)) : getEntryCoord(hub.hub);
    hubs = hub.junction - flowSign * I(hub, hubs);
    Q = hub.junction + flowSign * I(hub, Q);
    T = hub.edges.flatMap((edge) => [
      map4.get(getPortKey(map2, edge.source, hub)),
      map4.get(getPortKey(map3, edge.target, hub)),
    ]);
    T = [...collectObstacles(hub, false, Math.min(...T), Math.max(...T)), [hubs, hubs], [Q, Q]];
    hub.junction = findClearCoord(hub.junction, T, Math.min(hubs, Q), Math.max(hubs, Q));
    routeHubEdges(hub);
  }
  for (let portMap of [map2, map3])
    for (let [rawNodeId, portHubs] of portMap) {
      let nodeId = rawNodeId;
      flowMin = portHubs;
      if (!groups.has(flowMin[0])) continue;
      let node = map.get(nodeId),
        portFlowCoord = portMap === map2 ? getExitCoord(node) : getEntryCoord(node),
        sortedHubs = [...flowMin].sort(
          (hubA, hubB) =>
            map4.get(getPortKey(portMap, nodeId, hubA)) -
            map4.get(getPortKey(portMap, nodeId, hubB))
        );
      sortedHubs.forEach((item, index) => {
        var minPortCross =
          index > 0
            ? map4.get(getPortKey(portMap, nodeId, sortedHubs[index - 1]))
            : (isHorizontal ? node.y : node.x) + 4;
        index =
          index < sortedHubs.length - 1
            ? map4.get(getPortKey(portMap, nodeId, sortedHubs[index + 1]))
            : (isHorizontal ? node.y : node.x) + (isHorizontal ? node.height : node.width) - 4;
        var obstacles = collectObstacles(item, true, portFlowCoord, item.junction);
        map4.set(
          getPortKey(portMap, nodeId, item),
          findClearCoord(
            map4.get(getPortKey(portMap, nodeId, item)),
            obstacles,
            minPortCross,
            index
          )
        );
        routeHubEdges(item);
      });
    }
}
function layoutFlowchart(graph, options = {}) {
  options = graphToElk(graph, {
    ...MERMAID_LAYOUT_DEFAULTS,
    ...options,
  });
  options = runElkLayoutSync(options);
  return elkToPositionedGraph(options, graph, MERMAID_LAYOUT_DEFAULTS.mergeEdges);
}
function parseMermaidGraph(text) {
  text = text
    .split("\n")
    .map((item) => item.trim())
    .filter((item) => item.length > 0 && !item.startsWith("%%"));
  if (text.length === 0) throw Error("Empty mermaid diagram");
  return /^stateDiagram(-v2)?\s*$/i.test(text[0]) ? parseStateDiagram(text) : parseFlowchart(text);
}
function parseFlowchart(lines) {
  var graph = lines[0].match(/^(?:graph|flowchart)\s+(TD|TB|LR|BT|RL)\s*$/i);
  if (!graph)
    throw Error(
      `Invalid mermaid header: "${lines[0]}". Expected "graph TD", "flowchart LR", "stateDiagram-v2", etc.`
    );
  graph = {
    direction: graph[1].toUpperCase(),
    nodes: new Map(),
    edges: [],
    subgraphs: [],
    classDefs: new Map(),
    classAssignments: new Map(),
    nodeStyles: new Map(),
    linkStyles: new Map(),
  };
  var subgraphStack = [];
  for (let g = 1; g < lines.length; g++) {
    var id = lines[g],
      label = id.match(/^classDef\s+(\w+)\s+(.+)$/);
    if (label) {
      id = label[1];
      label = parseMermaidStyleProps(label[2]);
      graph.classDefs.set(id, label);
      continue;
    }
    if ((label = id.match(/^class\s+([\w,-]+)\s+(\w+)$/))) {
      id = label[1].split(",").map((item) => item.trim());
      label = label[2];
      for (let nodeId of id) graph.classAssignments.set(nodeId, label);
      continue;
    }
    if ((label = id.match(/^style\s+([\w,-]+)\s+(.+)$/))) {
      id = label[1].split(",").map((item) => item.trim());
      label = parseMermaidStyleProps(label[2]);
      for (let nodeId of id)
        graph.nodeStyles.set(nodeId, {
          ...graph.nodeStyles.get(nodeId),
          ...label,
        });
      continue;
    }
    if ((label = id.match(/^linkStyle\s+(default|[\d,\s]+)\s+(.+)$/))) {
      id = label[1].trim();
      label = parseMermaidStyleProps(label[2]);
      if (id === "default")
        graph.linkStyles.set("default", {
          ...graph.linkStyles.get("default"),
          ...label,
        });
      else {
        id = id.split(",").map((item) => parseInt(item.trim(), 10));
        for (let linkIndex of id) {
          if (!isNaN(linkIndex))
            graph.linkStyles.set(linkIndex, {
              ...graph.linkStyles.get(linkIndex),
              ...label,
            });
        }
      }
      continue;
    }
    if ((label = id.match(/^direction\s+(TD|TB|LR|BT|RL)\s*$/i))) {
      if (subgraphStack.length > 0) {
        subgraphStack[subgraphStack.length - 1].direction = label[1].toUpperCase();
      }
      continue;
    }
    if ((label = id.match(/^subgraph\s+(.+)$/))) {
      id = label[1].trim();
      if (
        (label =
          id.match(/^([\w-]+)\s*\["((?:[^"\\]|\\.)*)"\]$/) || id.match(/^([\w-]+)\s*\[(.+)\]$/))
      ) {
        id = label[1];
        label = unescapeDiagramLabel(label[2]);
      } else {
        label = unescapeDiagramLabel(id);
        id = id.replace(/\s+/g, "_").replace(/[^\w]/g, "");
      }
      subgraphStack.push({
        id: id,
        label: label,
        nodeIds: [],
        children: [],
      });
    } else {
      if (id === "end") {
        if ((id = subgraphStack.pop())) {
          if (subgraphStack.length > 0) {
            subgraphStack[subgraphStack.length - 1].children.push(id);
          } else {
            graph.subgraphs.push(id);
          }
        }
      } else {
        parseFlowchartEdgeLine(id, graph, subgraphStack);
      }
    }
  }
  return graph;
}
function parseStateDiagram(lines) {
  var graph = {
      direction: "TD",
      nodes: new Map(),
      edges: [],
      subgraphs: [],
      classDefs: new Map(),
      classAssignments: new Map(),
      nodeStyles: new Map(),
      linkStyles: new Map(),
    },
    subgraphStack = [],
    set = new Set(),
    startCount = 0,
    endCount = 0;
  for (let m = 1; m < lines.length; m++) {
    var id = lines[m],
      target = id.match(/^direction\s+(TD|TB|LR|BT|RL)\s*$/i);
    if (target) {
      if (subgraphStack.length > 0) {
        subgraphStack[subgraphStack.length - 1].direction = target[1].toUpperCase();
      } else {
        graph.direction = target[1].toUpperCase();
      }
      continue;
    }
    if ((target = id.match(/^linkStyle\s+(default|[\d,\s]+)\s+(.+)$/))) {
      id = target[1].trim();
      target = parseMermaidStyleProps(target[2]);
      if (id === "default")
        graph.linkStyles.set("default", {
          ...graph.linkStyles.get("default"),
          ...target,
        });
      else {
        id = id.split(",").map((item) => parseInt(item.trim(), 10));
        for (let linkIndex of id) {
          if (!isNaN(linkIndex))
            graph.linkStyles.set(linkIndex, {
              ...graph.linkStyles.get(linkIndex),
              ...target,
            });
        }
      }
      continue;
    }
    if ((target = id.match(/^state\s+(?:"([^"]+)"\s+as\s+)?([\w\p{L}]+)\s*\{$/u))) {
      id = target[2];
      subgraphStack.push({
        id: id,
        label: target[1] ?? target[2],
        nodeIds: [],
        children: [],
      });
      set.add(id);
      graph.nodes.delete(id);
      continue;
    }
    if (id === "}") {
      if ((id = subgraphStack.pop())) {
        if (subgraphStack.length > 0) {
          subgraphStack[subgraphStack.length - 1].children.push(id);
        } else {
          graph.subgraphs.push(id);
        }
      }
      continue;
    }
    if ((target = id.match(/^state\s+"([^"]+)"\s+as\s+([\w\p{L}]+)\s*$/u))) {
      id = unescapeDiagramLabel(target[1]);
      registerStateNode(graph, subgraphStack, {
        id: target[2],
        label: id,
        shape: "rounded",
      });
      continue;
    }
    var label = id.match(
      /^(\[\*\]|[\w\p{L}-]+)\s*(--\x3e)\s*(\[\*\]|[\w\p{L}-]+)(?:\s*:\s*(.+))?$/u
    );
    if (label) {
      id = label[1];
      target = label[3];
      label = (label = label[4]?.trim()) ? unescapeDiagramLabel(label) : undefined;
      if (id === "[*]") {
        startCount++;
        id = `_start${startCount > 1 ? startCount : ""}`;
        registerStateNode(graph, subgraphStack, {
          id: id,
          label: "",
          shape: "state-start",
        });
      } else {
        if (!set.has(id)) {
          ensureStateNode(graph, subgraphStack, id);
        }
      }
      if (target === "[*]") {
        endCount++;
        target = `_end${endCount > 1 ? endCount : ""}`;
        registerStateNode(graph, subgraphStack, {
          id: target,
          label: "",
          shape: "state-end",
        });
      } else {
        if (!set.has(target)) {
          ensureStateNode(graph, subgraphStack, target);
        }
      }
      graph.edges.push({
        source: id,
        target: target,
        label: label,
        style: "solid",
        hasArrowStart: false,
        hasArrowEnd: true,
      });
      continue;
    }
    if ((target = id.match(/^([\w\p{L}-]+)\s*:\s*(.+)$/u))) {
      id = target[1];
      target = unescapeDiagramLabel(target[2].trim());
      registerStateNode(graph, subgraphStack, {
        id: id,
        label: target,
        shape: "rounded",
      });
    }
  }
  return graph;
}
function registerStateNode(graph, subgraphStack, node) {
  if (!graph.nodes.has(node.id)) {
    graph.nodes.set(node.id, node);
  }
  if (subgraphStack.length > 0) {
    graph = subgraphStack[subgraphStack.length - 1];
    if (!graph.nodeIds.includes(node.id)) {
      graph.nodeIds.push(node.id);
    }
  }
}
function ensureStateNode(graph, subgraphStack, id) {
  if (graph.nodes.has(id)) {
    if (subgraphStack.length > 0) {
      graph = subgraphStack[subgraphStack.length - 1];
      if (!graph.nodeIds.includes(id)) {
        graph.nodeIds.push(id);
      }
    }
  } else {
    registerStateNode(graph, subgraphStack, {
      id: id,
      label: id,
      shape: "rounded",
    });
  }
}
function parseMermaidStyleProps(styleStr) {
  var b = styleStr.replace(/;\s*$/, "");
  styleStr = {};
  for (let entry of b.split(",")) {
    var c = entry.indexOf(":");
    if (c > 0) {
      b = entry.slice(0, c).trim();
      c = entry.slice(c + 1).trim();
      if (b && c) {
        styleStr[b] = c;
      }
    }
  }
  return styleStr;
}
function parseFlowchartEdgeLine(line, graph, subgraphStack) {
  line = line.trim();
  var sourceIds = parseFlowchartNodeGroup(line, graph, subgraphStack);
  if (sourceIds && sourceIds.ids.length !== 0)
    for (line = sourceIds.remaining.trim(), sourceIds = sourceIds.ids; line.length > 0;) {
      let hasArrowStart;
      var style = undefined,
        hasArrowEnd = undefined,
        label = undefined;
      if ((style = line.match(FLOWCHART_ARROW_REGEX))) {
        hasArrowStart = !!style[1];
        hasArrowEnd = style[2];
        label = (label = style[3]?.trim()) ? unescapeDiagramLabel(label) : undefined;
        line = line.slice(style[0].length).trim();
        style =
          hasArrowEnd === "~~~"
            ? "invisible"
            : hasArrowEnd === "-.->" || hasArrowEnd === "-.-"
              ? "dotted"
              : hasArrowEnd === "==>" || hasArrowEnd === "==="
                ? "thick"
                : "solid";
        hasArrowEnd = hasArrowEnd.endsWith(">");
      } else {
        style = line.match(FLOWCHART_INLINE_ARROW_REGEX);
        if (!style) break;
        hasArrowStart = !!style[1];
        label = (label = style[3].trim()) ? unescapeDiagramLabel(label) : undefined;
        var targetGroup = style[2];
        hasArrowEnd = style[4];
        line = line.slice(style[0].length).trim();
        style =
          targetGroup === "-." || hasArrowEnd === ".->" || hasArrowEnd === "-.-"
            ? "dotted"
            : targetGroup === "==" || hasArrowEnd === "==>" || hasArrowEnd === "==="
              ? "thick"
              : "solid";
        hasArrowEnd = hasArrowEnd.endsWith(">");
      }
      targetGroup = parseFlowchartNodeGroup(line, graph, subgraphStack);
      if (!targetGroup || targetGroup.ids.length === 0) break;
      line = targetGroup.remaining.trim();
      for (let source of sourceIds)
        for (let target of targetGroup.ids)
          graph.edges.push({
            source: source,
            target: target,
            label: label,
            style: style,
            hasArrowStart: hasArrowStart,
            hasArrowEnd: hasArrowEnd,
          });
      sourceIds = targetGroup.ids;
    }
}
function parseFlowchartNodeGroup(text, graph, subgraphStack) {
  var remaining = parseFlowchartNodeToken(text, graph, subgraphStack);
  if (!remaining) return null;
  text = [remaining.id];
  for (remaining = remaining.remaining.trim(); remaining.startsWith("&");) {
    remaining = remaining.slice(1).trim();
    let flowchartNodeToken = parseFlowchartNodeToken(remaining, graph, subgraphStack);
    if (!flowchartNodeToken) break;
    text.push(flowchartNodeToken.id);
    remaining = flowchartNodeToken.remaining.trim();
  }
  return {
    ids: text,
    remaining: remaining,
  };
}
function parseFlowchartNodeToken(text, graph, subgraphStack) {
  var id = null,
    label = text;
  for (let { regex: regex, shape: shape } of FLOWCHART_NODE_PATTERNS) {
    var match = text.match(regex);
    if (match) {
      id = match[1];
      label = unescapeDiagramLabel(match[2]);
      registerFlowchartNode(graph, subgraphStack, {
        id: id,
        label: label,
        shape: shape,
      });
      label = text.slice(match[0].length);
      break;
    }
  }
  if (id === null && (match = text.match(BARE_NODE_ID_REGEX))) {
    id = match[1];
    if (!graph.nodes.has(id)) {
      registerFlowchartNode(graph, subgraphStack, {
        id: id,
        label: id,
        shape: "rectangle",
      });
    }
    label = text.slice(match[0].length);
  }
  if (id === null) return null;
  if ((text = label.match(NODE_CLASS_SHORTHAND_REGEX))) {
    graph.classAssignments.set(id, text[1]);
    label = label.slice(text[0].length);
  }
  return {
    id: id,
    remaining: label,
  };
}
function registerFlowchartNode(graph, subgraphStack, node) {
  if (!graph.nodes.has(node.id)) {
    graph.nodes.set(node.id, node);
  }
  graph = node.id;
  if (subgraphStack.length > 0) {
    subgraphStack = subgraphStack[subgraphStack.length - 1];
    if (!subgraphStack.nodeIds.includes(graph)) {
      subgraphStack.nodeIds.push(graph);
    }
  }
}
function polarToCartesian(centerY, radius, angle) {
  return {
    x: 138 + radius * Math.cos(angle),
    y: centerY + radius * Math.sin(angle),
  };
}
function layoutPieChart(chart) {
  var total = chart.slices.reduce((acc, slice) => acc + slice.value, 0),
    height = chart.title ? 64 : 28,
    width = 80;
  for (var f of chart.slices) {
    var g = measureTextWidth(chart.showData ? `${f.label} [${f.value}]` : f.label, 13, 400);
    if (g > width) {
      width = g;
    }
  }
  f = chart.slices.length * 24;
  g = Math.max(220, f);
  var centerY = height + g / 2;
  width = Math.max(
    284 + (22 + Math.ceil(width) + 16) + 28,
    chart.title ? Math.ceil(measureTextWidth(chart.title, 18, 600)) + 56 : 0
  );
  height = height + g + 28;
  var currentAngle = -Math.PI / 2,
    slices = [],
    legend = [],
    legendStartY = centerY - f / 2 + 12;
  chart.slices.forEach((slice, colorIndex) => {
    var t = total > 0 ? slice.value / total : 0,
      percentage = t * 100,
      v = t * Math.PI * 2,
      w = currentAngle;
    t = currentAngle + v;
    v = w + v / 2;
    var pathData = t - w;
    if (pathData <= 1e-6) pathData = "";
    else if (pathData >= Math.PI * 2 - 1e-4) {
      pathData = polarToCartesian(centerY, 110, -Math.PI / 2);
      w = polarToCartesian(centerY, 110, Math.PI / 2);
      pathData = [
        `M ${pathData.x.toFixed(2)} ${pathData.y.toFixed(2)}`,
        `A 110 110 0 1 1 ${w.x.toFixed(2)} ${w.y.toFixed(2)}`,
        `A 110 110 0 1 1 ${pathData.x.toFixed(2)} ${pathData.y.toFixed(2)}`,
        "Z",
      ].join(" ");
    } else {
      w = polarToCartesian(centerY, 110, w);
      var endPoint = polarToCartesian(centerY, 110, t);
      pathData = [
        `M ${(138).toFixed(2)} ${centerY.toFixed(2)}`,
        `L ${w.x.toFixed(2)} ${w.y.toFixed(2)}`,
        `A 110 110 0 ${pathData > Math.PI ? 1 : 0} 1 ${endPoint.x.toFixed(2)} ${endPoint.y.toFixed(2)}`,
        "Z",
      ].join(" ");
    }
    if (percentage >= 5) {
      var labelY = polarToCartesian(centerY, percentage >= 99.99 ? 0 : 71.5, v);
      var labelX = labelY.x;
      labelY = labelY.y;
    }
    slices.push({
      label: slice.label,
      value: slice.value,
      percentage: percentage,
      pathData: pathData,
      labelX: labelX,
      labelY: labelY,
      colorIndex: colorIndex,
    });
    legend.push({
      label: slice.label,
      value: slice.value,
      x: 284,
      y: legendStartY + colorIndex * 24,
      colorIndex: colorIndex,
    });
    currentAngle = t;
  });
  return {
    width: width,
    height: height,
    title: chart.title
      ? {
          text: chart.title,
          x: width / 2,
          y: 42,
        }
      : undefined,
    showData: chart.showData,
    slices: slices,
    legend: legend,
  };
}
function stripPieTitleQuotes(title) {
  title = title.replace(/;+\s*$/, "").trim();
  return (title.startsWith('"') && title.endsWith('"')) ||
    (title.startsWith("'") && title.endsWith("'"))
    ? title.slice(1, -1).trim()
    : title;
}
function parsePieChart(lines) {
  var title,
    showData = false,
    slices = [];
  if (lines.length === 0) throw Error("Empty pie chart");
  for (let h = 0; h < lines.length; h++) {
    var label = lines[h];
    if (!label) continue;
    if (h === 0 && /^pie\b/i.test(label)) {
      label = label.replace(/^pie\b/i, "").trim();
      if (/^(?:showData\b|\bshowData$)/i.test(label) || /\bshowData\s+title\b/i.test(label)) {
        showData = true;
        label = label.replace(/\bshowData\b/i, "").trim();
      }
      if ((label = label.match(/^title\s+(.+)$/i)) && label[1]) {
        title = stripPieTitleQuotes(label[1]);
      }
      continue;
    }
    if (/^showData;?\s*$/i.test(label)) {
      showData = true;
      continue;
    }
    var value = label.match(/^title\s+(.+)$/i);
    if (value && value[1]) {
      title = stripPieTitleQuotes(value[1]);
      continue;
    }
    if (/^(?:accTitle|accDescr)\b/i.test(label)) continue;
    if (
      (value = label.match(/^(?:"([^"]+)"|'([^']+)'|([^:]+?))\s*:\s*(-?\d+(?:\.\d+)?)\s*;?\s*$/))
    ) {
      label = (value[1] ?? value[2] ?? value[3] ?? "").trim();
      value = value[4];
      value = value !== undefined ? Number(value) : NaN;
      if (label && Number.isFinite(value) && value >= 0)
        slices.push({
          label: label,
          value: value,
        });
    }
  }
  lines = slices.reduce((acc, item) => acc + item.value, 0);
  if (slices.length === 0 || lines <= 0)
    throw Error("Pie chart must contain at least one positive data slice");
  return {
    title: title,
    showData: showData,
    slices: slices,
  };
}
function hexToHsl(hex) {
  var b = hex.replace("#", "");
  hex = parseInt(b.substring(0, 2), 16) / 255;
  var green = parseInt(b.substring(2, 4), 16) / 255;
  b = parseInt(b.substring(4, 6), 16) / 255;
  var max = Math.max(hex, green, b),
    min = Math.min(hex, green, b),
    lightness = (max + min) / 2;
  if (max === min) return [0, 0, lightness * 100];
  var delta = max - min;
  return [
    (max === hex
      ? ((green - b) / delta + (green < b ? 6 : 0)) / 6
      : max === green
        ? ((b - hex) / delta + 2) / 6
        : ((hex - green) / delta + 4) / 6) * 360,
    (lightness > 0.5 ? delta / (2 - max - min) : delta / (max + min)) * 100,
    lightness * 100,
  ];
}
function isSixDigitHexColor(color) {
  return /^#[0-9a-fA-F]{6}$/.test(color);
}
function deriveSeriesColor(index, baseColor, bgColor) {
  if (index === 0) return baseColor;
  bgColor = bgColor && isSixDigitHexColor(bgColor) ? bgColor : undefined;
  var [hue, saturation] = hexToHsl(isSixDigitHexColor(baseColor) ? baseColor : "#3b82f6");
  baseColor = Math.ceil(index / 2);
  index = index % 2 === 1;
  bgColor = bgColor && hexToHsl(bgColor)[2] < 50 ? !index : index;
  index = (((hue + (bgColor ? -8 : 12) * baseColor) % 360) + 360) % 360;
  var lightness =
    (bgColor ? Math.max(25, 48 - baseColor * 13) : Math.min(78, 55 + baseColor * 11)) / 100;
  baseColor = (Math.max(55, Math.min(85, saturation)) / 100) * (1 - Math.abs(2 * lightness - 1));
  bgColor = baseColor * (1 - Math.abs(((index / 60) % 2) - 1));
  lightness -= baseColor / 2;
  if (index < 60) {
    index = baseColor;
    var green = bgColor;
    baseColor = 0;
  } else if (index < 120) {
    index = bgColor;
    green = baseColor;
    baseColor = 0;
  } else if (index < 180) {
    index = 0;
    green = baseColor;
    baseColor = bgColor;
  } else if (index < 240) {
    index = 0;
    green = bgColor;
  } else if (index < 300) {
    index = bgColor;
    green = 0;
  } else {
    index = baseColor;
    green = 0;
    baseColor = bgColor;
  }
  return `#${Math.round((index + lightness) * 255)
    .toString(16)
    .padStart(2, "0")}${Math.round((green + lightness) * 255)
    .toString(16)
    .padStart(2, "0")}${Math.round((baseColor + lightness) * 255)
    .toString(16)
    .padStart(2, "0")}`;
}
function getPieSliceColor(colorIndex, transparent, accent) {
  transparent = transparent ? PIE_CHART_DARK_COLORS : PIE_CHART_LIGHT_COLORS;
  transparent = transparent[colorIndex % transparent.length] ?? "#3b82f6";
  return colorIndex === 0 && accent ? `var(--accent, ${transparent})` : transparent;
}
function renderPieSvg(layout, theme, font = "Inter", transparent = false) {
  var parts = [];
  parts.push(svgOpenTag(layout.width, layout.height, theme, transparent));
  parts.push(buildStyleBlock(font, false));
  font = (transparent = !!(theme.bg && isSixDigitHexColor(theme.bg) && hexToHsl(theme.bg)[2] < 50))
    ? "#fafafa"
    : "#18181b";
  var colorIndices = Array.from(
      new Set([
        ...layout.slices.map((slice) => slice.colorIndex),
        ...layout.legend.map((item) => item.colorIndex),
      ])
    ).sort((n, p) => n - p),
    cssVars = [],
    cssRules = [],
    labelColor = transparent ? "#09090b" : "#ffffff";
  for (let colorIndex of colorIndices) {
    cssVars.push(
      `    --pie-color-${colorIndex}: ${getPieSliceColor(colorIndex, transparent, theme.accent)};`
    );
    cssVars.push(`    --pie-label-color-${colorIndex}: ${labelColor};`);
    cssRules.push(`    .pie-color-${colorIndex} { fill: var(--pie-color-${colorIndex}); }`);
    cssRules.push(`    .pie-label-${colorIndex} { fill: var(--pie-label-color-${colorIndex}); }`);
  }
  theme = [
    "  <style>\n    svg {",
    ...cssVars,
    "    }",
    `    .pie-title { fill: var(--_text, ${font}); font-size: 18px; font-weight: 700; }`,
    "    .pie-slice { stroke: var(--bg); stroke-width: 2.5; stroke-linejoin: round; }",
    `    .pie-slice-label { font-size: 13px; font-weight: 700; letter-spacing: -0.01em; paint-order: stroke fill; stroke: ${transparent ? "rgba(255, 255, 255, 0.45)" : "rgba(0, 0, 0, 0.35)"}; stroke-width: 2px; stroke-linejoin: round; }`,
    `    .pie-legend-text { fill: var(--_text, ${font}); font-size: 13px; font-weight: 500; }`,
    ...cssRules,
    "  \x3c/style>",
  ].join("\n");
  parts.push(theme);
  if (layout.title) {
    parts.push(
      `  <text class="pie-title" x="${layout.title.x.toFixed(1)}" y="${layout.title.y.toFixed(1)}" text-anchor="middle" dominant-baseline="central" fill="var(--_text, ${font})">${escapeXml2(layout.title.text)}</text>`
    );
  }
  parts.push('  <g class="pie-slices">');
  for (var m of layout.slices) {
    if (m.pathData)
      parts.push(`    <path class="pie-slice pie-color-${m.colorIndex}" d="${m.pathData}" />`);
  }
  parts.push("  </g>");
  parts.push('  <g class="pie-labels">');
  for (let slice of layout.slices) {
    if (slice.labelX !== undefined && slice.labelY !== undefined)
      parts.push(
        `    <text class="pie-slice-label pie-label-${slice.colorIndex}" x="${slice.labelX.toFixed(1)}" y="${slice.labelY.toFixed(1)}" text-anchor="middle" dominant-baseline="central">${Math.round(slice.percentage)}%</text>`
      );
  }
  parts.push("  </g>");
  parts.push('  <g class="pie-legend">');
  for (let legendItem of layout.legend) {
    m = layout.showData ? `${legendItem.label} [${legendItem.value}]` : legendItem.label;
    parts.push(
      `    <rect class="pie-legend-swatch pie-color-${legendItem.colorIndex}" x="${legendItem.x.toFixed(1)}" y="${(legendItem.y - 6).toFixed(1)}" width="12" height="12" rx="3" />`
    );
    parts.push(
      `    <text class="pie-legend-text" x="${(legendItem.x + 20).toFixed(1)}" y="${legendItem.y.toFixed(1)}" dominant-baseline="central" fill="var(--_text, ${font})">${escapeXml2(m)}</text>`
    );
  }
  parts.push("  </g>");
  parts.push("</svg>");
  return parts.join("\n");
}
function renderFlowchartSvg(graph, theme, font = "Inter", transparent = false) {
  var parts = [];
  parts.push(svgOpenTag(graph.width, graph.height, theme, transparent));
  parts.push(buildStyleBlock(font, false));
  parts.push("<defs>");
  parts.push(
    '  <marker id="arrowhead" markerWidth="8" markerHeight="5" refX="7" refY="2.5" orient="auto">\n    <polygon points="0 0, 8 2.5, 0 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />\n  </marker>\n  <marker id="arrowhead-start" markerWidth="8" markerHeight="5" refX="1" refY="2.5" orient="auto-start-reverse">\n    <polygon points="8 0, 0 2.5, 8 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />\n  </marker>'
  );
  theme = new Set();
  for (var g of graph.edges) {
    if (g.inlineStyle?.stroke) theme.add(g.inlineStyle.stroke);
  }
  for (var h of theme) {
    g = parts;
    theme = g.push;
    transparent = escapeAttr(h);
    transparent = `fill="${transparent}" stroke="${transparent}" stroke-width="0.75" stroke-linejoin="round"`;
    var k = sanitizeMarkerIdSuffix(h);
    theme.call(
      g,
      `  <marker id="arrowhead-${k}" markerWidth="8" markerHeight="5" refX="7" refY="2.5" orient="auto">\n    <polygon points="0 0, 8 2.5, 0 5" ${transparent} />` +
        "\n  </marker>" +
        `\n  <marker id="arrowhead-start-${k}" markerWidth="8" markerHeight="5" refX="1" refY="2.5" orient="auto-start-reverse">` +
        `\n    <polygon points="8 0, 0 2.5, 8 5" ${transparent} />` +
        "\n  </marker>"
    );
  }
  parts.push("</defs>");
  for (var l of graph.groups) parts.push(renderFlowchartSubgraph(l, font));
  for (var m of graph.edges) {
    font = parts;
    h = font.push;
    a: {
      if (m.points.length < 2 || m.style === "invisible") {
        l = "";
        break a;
      }
      l = formatPolylinePoints(m.points);
      g = m.style === "dotted" ? ' stroke-dasharray="4 4"' : "";
      transparent = m.style === "thick" ? 2 : 1;
      theme = escapeAttr(m.inlineStyle?.stroke ?? "var(--_line)");
      transparent = escapeAttr(m.inlineStyle?.["stroke-width"] ?? String(transparent));
      var n = m.inlineStyle?.stroke ? `-${sanitizeMarkerIdSuffix(m.inlineStyle.stroke)}` : "";
      k = "";
      if (m.hasArrowEnd) {
        k += ` marker-end="url(#arrowhead${n})"`;
      }
      if (m.hasArrowStart) {
        k += ` marker-start="url(#arrowhead-start${n})"`;
      }
      n = [
        'class="edge"',
        `data-from="${escapeAttr(m.source)}"`,
        `data-to="${escapeAttr(m.target)}"`,
        `data-style="${m.style}"`,
        `data-arrow-start="${m.hasArrowStart}"`,
        `data-arrow-end="${m.hasArrowEnd}"`,
      ];
      if (m.label) {
        n.push(`data-label="${escapeAttr(m.label)}"`);
      }
      l = `<polyline ${n.join(" ")} points="${l}" fill="none" stroke="${theme}" stroke-width="${transparent}"${g}${k} />`;
    }
    h.call(font, l);
  }
  for (var p of graph.edges) {
    if (p.label) {
      m = parts;
      font = m.push;
      g = p.labelPosition ?? getFlowchartEdgeMidpoint(p.points);
      h = p.label;
      theme = measureMultilineText(h, 11, 400);
      l = g.x;
      g = g.y;
      transparent = theme.width + 16;
      theme = theme.height + 16;
      theme = `<rect x="${l - transparent / 2}" y="${g - theme / 2}" width="${transparent}" height="${theme}" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />`;
      l = renderMultilineText(
        h,
        l,
        g,
        11,
        'text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)"'
      );
      font.call(
        m,
        `<g class="edge-label" data-from="${escapeAttr(p.source)}" data-to="${escapeAttr(p.target)}" data-label="${escapeAttr(h)}">\n  ${`${theme}\n${l}`.replace(/\n/g, "\n  ")}\n</g>`
      );
    }
  }
  for (let node of graph.nodes) {
    graph = parts;
    p = graph.push;
    m = renderFlowchartNodeShape(node);
    font =
      (node.shape !== "state-start" && node.shape !== "state-end") || node.label
        ? renderMultilineText(
            node.label,
            node.x + node.width / 2,
            node.y + node.height / 2,
            13,
            `text-anchor="middle" font-size="13" font-weight="500" fill="${escapeAttr(node.inlineStyle?.color ?? "var(--_text)")}"`
          )
        : "";
    h = [];
    h.push(
      `<g class="node" data-id="${escapeAttr(node.id)}" data-label="${escapeAttr(node.label)}" data-shape="${node.shape}">`
    );
    h.push(`  ${m.replace(/\n/g, "\n  ")}`);
    if (font) h.push(`  ${font.replace(/\n/g, "\n  ")}`);
    h.push("</g>");
    m = h.join("\n");
    p.call(graph, m);
  }
  parts.push("</svg>");
  return parts.join("\n");
}
function sanitizeMarkerIdSuffix(value) {
  return value.replace(/[^a-zA-Z0-9]/g, (ch) => ch.charCodeAt(0).toString(16));
}
function renderFlowchartSubgraph(group, font) {
  var parts = [];
  parts.push(
    `<g class="subgraph" data-id="${escapeAttr(group.id)}" data-label="${escapeAttr(group.label)}">`
  );
  parts.push(
    `  <rect x="${group.x}" y="${group.y}" width="${group.width}" height="${group.height}" rx="0" ry="0" fill="var(--_group-fill)" stroke="var(--_node-stroke)" stroke-width="1" />`
  );
  parts.push(
    `  <rect x="${group.x}" y="${group.y}" width="${group.width}" height="28" rx="0" ry="0" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="1" />`
  );
  parts.push(
    "  " +
      renderMultilineText(
        group.label,
        group.x + 12,
        group.y + 14,
        12,
        'font-size="12" font-weight="600" fill="var(--_text-sec)"'
      )
  );
  for (let child of group.children) parts.push(renderFlowchartSubgraph(child, font));
  parts.push("</g>");
  return parts.join("\n");
}
function formatPolylinePoints(points) {
  return points.map((item) => `${item.x},${item.y}`).join(" ");
}
function getFlowchartEdgeMidpoint(points) {
  if (points.length === 0)
    return {
      x: 0,
      y: 0,
    };
  if (points.length === 1) return points[0];
  var b = 0;
  for (var c = 1; c < points.length; c++) b += getPointDistance(points[c - 1], points[c]);
  c = b / 2;
  for (b = 1; b < points.length; b++) {
    let pointDistance = getPointDistance(points[b - 1], points[b]);
    if (c <= pointDistance) {
      c /= pointDistance;
      return {
        x: points[b - 1].x + c * (points[b].x - points[b - 1].x),
        y: points[b - 1].y + c * (points[b].y - points[b - 1].y),
      };
    }
    c -= pointDistance;
  }
  return points[points.length - 1];
}
function getPointDistance(pointA, pointB) {
  return Math.sqrt((pointB.x - pointA.x) ** 2 + (pointB.y - pointA.y) ** 2);
}
function renderFlowchartNodeShape(node) {
  var b = node.x,
    c = node.y,
    width = node.width,
    height = node.height,
    strokeWidth = node.inlineStyle,
    fill = escapeAttr(strokeWidth?.fill ?? "var(--_node-fill)"),
    stroke = escapeAttr(strokeWidth?.stroke ?? "var(--_node-stroke)");
  strokeWidth = escapeAttr(strokeWidth?.["stroke-width"] ?? "0.75");
  switch (node.shape) {
    case "diamond":
      b += width / 2;
      c += height / 2;
      width /= 2;
      height /= 2;
      return `<polygon points="${[`${b},${c - height}`, `${b + width},${c}`, `${b},${c + height}`, `${b - width},${c}`].join(" ")}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" />`;
    case "rounded":
      return `<rect x="${b}" y="${c}" width="${width}" height="${height}" rx="6" ry="6" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" />`;
    case "stadium":
      node = height / 2;
      return `<rect x="${b}" y="${c}" width="${width}" height="${height}" rx="${node}" ry="${node}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" />`;
    case "circle":
      return `<circle cx="${b + width / 2}" cy="${c + height / 2}" r="${Math.min(width, height) / 2}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" />`;
    case "subroutine":
      return `<rect x="${b}" y="${c}" width="${width}" height="${height}" rx="0" ry="0" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" />\n<line x1="${b + 8}" y1="${c}" x2="${b + 8}" y2="${c + height}" stroke="${stroke}" stroke-width="${strokeWidth}" />\n<line x1="${b + width - 8}" y1="${c}" x2="${b + width - 8}" y2="${c + height}" stroke="${stroke}" stroke-width="${strokeWidth}" />`;
    case "doublecircle":
      b += width / 2;
      c += height / 2;
      height = Math.min(width, height) / 2;
      return `<circle cx="${b}" cy="${c}" r="${height}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" />\n<circle cx="${b}" cy="${c}" r="${height - 5}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" />`;
    case "hexagon":
      node = height / 4;
      return `<polygon points="${[`${b + node},${c}`, `${b + width - node},${c}`, `${b + width},${c + height / 2}`, `${b + width - node},${c + height}`, `${b + node},${c + height}`, `${b},${c + height / 2}`].join(" ")}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" />`;
    case "cylinder":
      node = b + width / 2;
      let bodyY = c + 7,
        bodyHeight = height - 14;
      return `<rect x="${b}" y="${bodyY}" width="${width}" height="${bodyHeight}" fill="${fill}" stroke="none" />\n<line x1="${b}" y1="${bodyY}" x2="${b}" y2="${bodyY + bodyHeight}" stroke="${stroke}" stroke-width="${strokeWidth}" />\n<line x1="${b + width}" y1="${bodyY}" x2="${b + width}" y2="${bodyY + bodyHeight}" stroke="${stroke}" stroke-width="${strokeWidth}" />\n<ellipse cx="${node}" cy="${c + height - 7}" rx="${width / 2}" ry="7" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" />\n<ellipse cx="${node}" cy="${bodyY}" rx="${width / 2}" ry="7" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" />`;
    case "asymmetric":
      return `<polygon points="${[`${b + 12},${c}`, `${b + width},${c}`, `${b + width},${c + height}`, `${b + 12},${c + height}`, `${b},${c + height / 2}`].join(" ")}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" />`;
    case "trapezoid":
      node = width * 0.15;
      return `<polygon points="${[`${b + node},${c}`, `${b + width - node},${c}`, `${b + width},${c + height}`, `${b},${c + height}`].join(" ")}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" />`;
    case "trapezoid-alt":
      node = width * 0.15;
      return `<polygon points="${[`${b},${c}`, `${b + width},${c}`, `${b + width - node},${c + height}`, `${b + node},${c + height}`].join(" ")}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" />`;
    case "state-start":
      return `<circle cx="${b + width / 2}" cy="${c + height / 2}" r="${Math.min(width, height) / 2 - 2}" fill="var(--_text)" stroke="none" />`;
    case "state-end":
      fill = b + width / 2;
      stroke = c + height / 2;
      height = Math.min(width, height) / 2 - 2;
      return `<circle cx="${fill}" cy="${stroke}" r="${height}" fill="none" stroke="var(--_text)" stroke-width="1.5" />\n<circle cx="${fill}" cy="${stroke}" r="${height - 4}" fill="var(--_text)" stroke="none" />`;
    default:
      return `<rect x="${b}" y="${c}" width="${width}" height="${height}" rx="0" ry="0" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" />`;
  }
}
function escapeAttr(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
function layoutSequenceDiagram(diagram) {
  if (diagram.actors.length === 0)
    return {
      width: 0,
      height: 0,
      actors: [],
      lifelines: [],
      messages: [],
      activations: [],
      blocks: [],
      notes: [],
    };
  var actorWidths = diagram.actors.map((actor) => {
      actor = measureTextWidth(actor.label, 13, 500);
      return Math.max(actor + 32, 80);
    }),
    actorHeights = diagram.actors.map((actor) =>
      actor.type === "actor" ? 54 + measureMultilineText(actor.label, 13, 500).height / 2 : 40
    ),
    d = Math.max(...actorHeights),
    map = new Map();
  for (var actors = 0; actors < diagram.actors.length; actors++)
    map.set(diagram.actors[actors].id, actors);
  actors = actorWidths
    .slice(1)
    .map((item, index) => Math.max(140, (actorWidths[index] + item) / 2 + 40));
  for (var h of diagram.messages) {
    var k = map.get(h.from),
      actorIndex = map.get(h.to);
    if (!h.label || k === undefined || actorIndex === undefined) continue;
    var isSelf = measureMultilineText(h.label, 11, 400).width,
      width = h.stepNumber !== undefined ? 44 : 28;
    if (k === actorIndex && k < actors.length) {
      actors[k] = Math.max(actors[k], 38 + isSelf + 36);
    } else {
      if (Math.abs(k - actorIndex) === 1) {
        k = Math.min(k, actorIndex);
        actors[k] = Math.max(actors[k], isSelf + width);
      }
    }
  }
  for (var p of diagram.messages) {
    isSelf = map.get(p.from);
    width = map.get(p.to);
    if (!p.label || isSelf === undefined || width === undefined) continue;
    h = Math.min(isSelf, width);
    isSelf = Math.max(isSelf, width);
    if (isSelf - h <= 1) continue;
    width = p.stepNumber !== undefined ? 44 : 28;
    width = measureMultilineText(p.label, 11, 400).width + width;
    k = 0;
    for (actorIndex = h; actorIndex < isSelf; actorIndex++) k += actors[actorIndex];
    if (k < width) for (width = (width - k) / (isSelf - h); h < isSelf; h++) actors[h] += width;
  }
  var actorXs = [];
  p = 30 + actorWidths[0] / 2;
  for (h = 0; h < diagram.actors.length; h++) {
    if (h > 0) p += actors[h - 1];
    actorXs.push(p);
  }
  actors = diagram.actors.map((actor, index) => ({
    id: actor.id,
    label: actor.label,
    type: actor.type,
    x: actorXs[index],
    y: 30,
    width: actorWidths[index],
    height: 40,
  }));
  var bottomY = 30 + d + 20,
    messages = [];
  d = new Map();
  for (var activations of diagram.blocks) {
    p = d.get(activations.startIndex) ?? 0;
    d.set(activations.startIndex, Math.max(p, 28));
    for (var w of activations.dividers) {
      p = d.get(w.index) ?? 0;
      d.set(w.index, Math.max(p, 24));
    }
  }
  w = new Map();
  for (var notes of diagram.notes) {
    activations = w.get(notes.afterIndex) ?? [];
    activations.push(notes);
    w.set(notes.afterIndex, activations);
  }
  notes = [];
  p = new Map();
  activations = [];
  for (h = 0; h < diagram.messages.length; h++) {
    width = diagram.messages[h];
    k = map.get(width.from) ?? 0;
    actorIndex = map.get(width.to) ?? 0;
    isSelf = width.from === width.to;
    let blockOffset = d.get(h) ?? 0;
    if (blockOffset > 0) {
      bottomY += blockOffset;
    }
    messages.push({
      from: width.from,
      to: width.to,
      label: width.label,
      lineStyle: width.lineStyle,
      arrowHead: width.arrowHead,
      arrowStart: width.arrowStart,
      x1: actorXs[k],
      x2: actorXs[actorIndex],
      y: bottomY,
      isSelf: isSelf,
      stepNumber: width.stepNumber,
    });
    if (width.activate) {
      if (!p.has(width.to)) {
        p.set(width.to, []);
      }
      k = p.get(width.to);
      k.push({
        startY: bottomY,
        depth: k.length,
      });
    }
    if (width.deactivate && (k = p.get(width.from)) && k.length > 0) {
      let { startY: startY, depth: depth } = k.pop();
      k = map.get(width.from) ?? 0;
      activations.push({
        actorId: width.from,
        x: actorXs[k] - 5 + depth * 4,
        topY: startY,
        bottomY: bottomY,
        width: 10,
      });
    }
    bottomY += isSelf ? 70 : 40;
    if ((width = w.get(h)) && width.length > 0) {
      isSelf = messages[h].y + (isSelf ? 30 : 0) + 8;
      for (var actorId of width) {
        width = Math.max(60, measureTextWidth(actorId.text, 11, 400) + 24);
        k = map.get(actorId.actorIds[0] ?? "") ?? 0;
        if (actorId.position === "left") k = actorXs[k] - actorWidths[k] / 2 - width - 10;
        else if (actorId.position === "right") k = actorXs[k] + actorWidths[k] / 2 + 10;
        else if (actorId.actorIds.length > 1) {
          actorIndex = map.get(actorId.actorIds[actorId.actorIds.length - 1] ?? "") ?? k;
          k = (actorXs[k] + actorXs[actorIndex]) / 2 - width / 2;
        } else k = actorXs[k] - width / 2;
        notes.push({
          text: actorId.text,
          x: k,
          y: isSelf,
          width: width,
          height: 23,
          position: actorId.position,
          actors: actorId.actorIds,
        });
        isSelf += 27;
      }
      bottomY = Math.max(bottomY, isSelf + 20);
    }
  }
  for (let [activeActorId, activationStack] of p) {
    actorId = activeActorId;
    w = activationStack;
    for (let { startY: startY, depth: depth } of w) {
      w = map.get(actorId) ?? 0;
      activations.push({
        actorId: actorId,
        x: actorXs[w] - 5 + depth * 4,
        topY: startY,
        bottomY: bottomY - 20,
        width: 10,
      });
    }
  }
  actorId = diagram.blocks.map((block) => {
    var topY = (messages[block.startIndex]?.y ?? bottomY) - 40,
      blockBottomY = (messages[block.endIndex]?.y ?? bottomY) + 8 + 12,
      M = new Set();
    for (var N = block.startIndex; N <= block.endIndex; N++) {
      var msg = diagram.messages[N];
      if (msg) {
        M.add(map.get(msg.from) ?? 0);
        M.add(map.get(msg.to) ?? 0);
      }
    }
    if (M.size === 0) for (N = 0; N < diagram.actors.length; N++) M.add(N);
    N = Math.min(...M);
    M = Math.max(...M);
    var leftX = actorXs[N] - actorWidths[N] / 2 - 10;
    M = actorXs[M] + actorWidths[M] / 2 + 10;
    N =
      Math.ceil(
        measureMultilineText(`${block.type}${block.label ? ` [${block.label}]` : ""}`, 11, 600)
          .width * 1.12
      ) + 22;
    M = Math.max(M, leftX + N + 10);
    for (N = block.startIndex; N <= block.endIndex; N++) {
      msg = messages[N];
      if (msg?.isSelf && msg.label)
        M = Math.max(M, msg.x1 + 38 + measureMultilineText(msg.label, 11, 400).width + 10);
    }
    for (var dividers of block.dividers) {
      if (dividers.label)
        M = Math.max(
          M,
          leftX + measureMultilineText(`[${dividers.label}]`, 11, 400).width + 16 + 10
        );
    }
    dividers = block.dividers.map((divider) => {
      var T = messages[divider.index],
        msgY = T?.y ?? bottomY,
        yOffset = 28;
      if (divider.label && T?.label) {
        var ja = measureTextWidth(`[${divider.label}]`, 11, 400);
        let labelLeft = leftX + 8;
        ja = labelLeft + ja;
        let msgLabelWidth = measureTextWidth(T.label, 11, 400);
        T = T.isSelf ? T.x1 + 36 : (T.x1 + T.x2) / 2 - msgLabelWidth / 2;
        if (ja > T && labelLeft < T + msgLabelWidth) {
          yOffset = 36;
        }
      }
      return {
        y: msgY - yOffset,
        label: divider.label,
      };
    });
    return {
      type: block.type,
      label: block.label,
      x: leftX,
      y: topY,
      width: M - leftX,
      height: blockBottomY - topY,
      dividers: dividers,
    };
  });
  var totalHeight = bottomY + 30;
  d = 30;
  w = 0;
  for (var A of actors) {
    d = Math.min(d, A.x - A.width / 2);
    w = Math.max(w, A.x + A.width / 2);
  }
  for (var C of actorId) {
    d = Math.min(d, C.x);
    w = Math.max(w, C.x + C.width);
    for (var B of C.dividers) {
      if (B.label) {
        p = measureTextWidth(`[${B.label}]`, 11, 400);
        A = C.x + 8;
        p = A + p;
        d = Math.min(d, A);
        w = Math.max(w, p);
      }
    }
  }
  for (let note of notes) {
    d = Math.min(d, note.x);
    w = Math.max(w, note.x + note.width);
  }
  for (var D of messages) {
    if (D.isSelf && D.label) {
      C = D.x1 + 30 + 8;
      B = measureTextWidth(D.label, 11, 400);
      w = Math.max(w, C + B + 8);
    }
  }
  for (var G of messages) {
    if (G.label) {
      C = measureTextWidth(G.label, 11, 400);
      D = G.isSelf ? G.x1 + 36 : (G.x1 + G.x2) / 2 - C / 2;
      C = D + C;
      d = Math.min(d, D);
      w = Math.max(w, C);
    }
  }
  G = d < 30 ? 30 - d : 0;
  if (G > 0) {
    for (var lifelines of actors) lifelines.x += G;
    for (let message of messages) {
      message.x1 += G;
      message.x2 += G;
    }
    for (let activation of activations) activation.x += G;
    for (let blockItem of actorId) blockItem.x += G;
    for (let noteItem of notes) noteItem.x += G;
    for (lifelines = 0; lifelines < actorXs.length; lifelines++) actorXs[lifelines] += G;
  }
  lifelines = diagram.actors.map((actor, index) => ({
    actorId: actor.id,
    x: actorXs[index],
    topY: 30 + actorHeights[index],
    bottomY: totalHeight - 30,
  }));
  return {
    width: Math.max(w + G + 30, 200),
    height: Math.max(totalHeight, 100),
    actors: actors,
    lifelines: lifelines,
    messages: messages,
    activations: activations,
    blocks: actorId,
    notes: notes,
  };
}
function parseSequenceDiagram(lines) {
  var diagram = {
      actors: [],
      messages: [],
      blocks: [],
      notes: [],
    },
    set = new Set(),
    blockStack = [];
  for (let q = 1; q < lines.length; q++) {
    var type = lines[q],
      from = type.match(/^autonumber(?:\s+(off|\d+)(?:\s+(\d+))?)?$/i);
    if (from) {
      var autonumber =
        from[1]?.toLowerCase() === "off"
          ? undefined
          : {
              next: from[1] ? Number(from[1]) : (autonumber?.next ?? 1),
              step: from[2] ? Number(from[2]) : (autonumber?.step ?? 1),
            };
      continue;
    }
    var to = type.match(/^(participant|actor)\s+(\S+?)(?:\s+as\s+(.+))?$/);
    if (to) {
      type = to[1];
      from = to[2];
      to = to[3]?.trim() ?? from;
      to = unescapeDiagramLabel(to);
      if (!set.has(from)) {
        set.add(from);
        diagram.actors.push({
          id: from,
          label: to,
          type: type,
        });
      }
      continue;
    }
    if ((from = type.match(/^Note\s+(left of|right of|over)\s+([^:]+):\s*(.+)$/i))) {
      type = from[1].toLowerCase();
      to = from[2].trim();
      from = unescapeDiagramLabel(from[3].trim());
      to = to.split(",").map((item) => item.trim());
      for (let actorId of to) ensureActor(diagram, set, actorId);
      var position = "over";
      if (type === "left of") {
        position = "left";
      } else {
        if (type === "right of") {
          position = "right";
        }
      }
      diagram.notes.push({
        actorIds: to,
        text: from,
        position: position,
        afterIndex: diagram.messages.length - 1,
      });
      continue;
    }
    if ((from = type.match(/^(loop|alt|opt|par|critical|break|rect)\s*(.*)$/))) {
      type = from[1];
      from = from[2]?.trim() ?? "";
      from = unescapeDiagramLabel(from);
      blockStack.push({
        type: type,
        label: from,
        startIndex: diagram.messages.length,
        dividers: [],
      });
      continue;
    }
    if ((from = type.match(/^(else|and)\s*(.*)$/)) && blockStack.length > 0) {
      type = from[2]?.trim() ?? "";
      type = unescapeDiagramLabel(type);
      blockStack[blockStack.length - 1].dividers.push({
        index: diagram.messages.length,
        label: type,
      });
      continue;
    }
    if (type === "end" && blockStack.length > 0) {
      type = blockStack.pop();
      diagram.blocks.push({
        type: type.type,
        label: type.label,
        startIndex: type.startIndex,
        endIndex: Math.max(diagram.messages.length - 1, type.startIndex),
        dividers: type.dividers,
      });
      continue;
    }
    var label = type.match(
      /^(\S+?)\s*(<<--?>>|--?>?>|--?[)x]|--?>>|--?>)\s*([+-]?)(\S+?)\s*:\s*(.+)$/
    );
    if (label) {
      from = label[1];
      position = label[2];
      type = label[3];
      to = label[4];
      label = unescapeDiagramLabel(label[5].trim());
      ensureActor(diagram, set, from);
      ensureActor(diagram, set, to);
      var lineStyle = position.includes("--") ? "dashed" : "solid",
        arrowHead = position.endsWith(">>") || position.includes("x") ? "filled" : "open";
      position = position.startsWith("<<") ? "filled" : undefined;
      from = {
        from: from,
        to: to,
        label: label,
        lineStyle: lineStyle,
        arrowHead: arrowHead,
      };
      if (position) {
        from.arrowStart = position;
      }
      if (type === "+") {
        from.activate = true;
      }
      if (type === "-") {
        from.deactivate = true;
      }
      if (autonumber) {
        from.stepNumber = autonumber.next;
        autonumber.next += autonumber.step;
      }
      diagram.messages.push(from);
      continue;
    }
    if (
      (label = type.match(
        /^(\S+?)\s*(<<--?>>|->>|--\x3e>|-\)|--\)|-x|--x|->|--\x3e)\s*([+-]?)(\S+?)\s*:\s*(.+)$/
      ))
    ) {
      from = label[1];
      position = label[2];
      type = label[3];
      to = label[4];
      label = unescapeDiagramLabel(label[5].trim());
      ensureActor(diagram, set, from);
      ensureActor(diagram, set, to);
      lineStyle = position.includes("--") ? "dashed" : "solid";
      arrowHead = position.endsWith(">>") || position.includes("x") ? "filled" : "open";
      position = position.startsWith("<<") ? "filled" : undefined;
      from = {
        from: from,
        to: to,
        label: label,
        lineStyle: lineStyle,
        arrowHead: arrowHead,
      };
      if (position) from.arrowStart = position;
      if (type === "+") from.activate = true;
      if (type === "-") from.deactivate = true;
      if (autonumber) {
        from.stepNumber = autonumber.next;
        autonumber.next += autonumber.step;
      }
      diagram.messages.push(from);
    }
  }
  return diagram;
}
function ensureActor(diagram, seenActors, id) {
  if (!seenActors.has(id)) {
    seenActors.add(id);
    diagram.actors.push({
      id: id,
      label: id,
      type: "participant",
    });
  }
}
function renderSequenceSvg(layout, theme, font = "Inter", transparent = false) {
  var svgParts = [];
  svgParts.push(svgOpenTag(layout.width, layout.height, theme, transparent));
  svgParts.push(buildStyleBlock(font, false));
  svgParts.push("<defs>");
  svgParts.push(
    '  <marker id="seq-arrow" markerWidth="8" markerHeight="5" refX="8" refY="2.5" orient="auto-start-reverse">\n    <polygon points="0 0, 8 2.5, 0 5" fill="var(--_arrow)" />\n  </marker>\n  <marker id="seq-arrow-open" markerWidth="8" markerHeight="5" refX="8" refY="2.5" orient="auto-start-reverse">\n    <polyline points="0 0, 8 2.5, 0 5" fill="none" stroke="var(--_arrow)" stroke-width="1" />\n  </marker>'
  );
  svgParts.push("</defs>");
  for (var g of layout.lifelines)
    svgParts.push(
      `<line class="lifeline" data-actor="${escapeXmlAttr3(g.actorId)}" x1="${g.x}" y1="${g.topY}" x2="${g.x}" y2="${g.bottomY}" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />`
    );
  for (var h of layout.blocks) {
    theme = svgParts;
    font = theme.push;
    transparent = [];
    transparent.push(
      `<g class="block" data-type="${escapeXmlAttr3(h.type)}"${h.label ? ` data-label="${escapeXmlAttr3(h.label)}"` : ""}>`
    );
    if (h.type === "rect")
      transparent.push(
        `  <rect x="${h.x}" y="${h.y}" width="${h.width}" height="${h.height}" rx="0" ry="0" fill="${escapeXmlAttr3(h.label || "none")}" stroke="none" stroke-width="1" opacity="0.3" />`
      );
    else {
      transparent.push(
        `  <rect x="${h.x}" y="${h.y}" width="${h.width}" height="${h.height}" rx="0" ry="0" fill="none" stroke="var(--_node-stroke)" stroke-width="1" />`
      );
      g = `${h.type}${h.label ? ` [${h.label}]` : ""}`;
      var k = Math.ceil(measureTextWidth(g.split("\n")[0], 11, 600) * 1.12) + 22;
      transparent.push(
        `  <rect x="${h.x}" y="${h.y}" width="${k}" height="20" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="1" />`
      );
      transparent.push(
        "  " +
          renderMultilineText(
            g,
            h.x + 8,
            h.y + 10,
            11,
            'font-size="11" font-weight="600" fill="var(--_text-sec)"'
          )
      );
    }
    for (var l of h.dividers) {
      transparent.push(
        `  <line x1="${h.x}" y1="${l.y}" x2="${h.x + h.width}" y2="${l.y}" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />`
      );
      if (l.label) {
        g = measureMultilineText(`[${l.label}]`, 11, 400);
        transparent.push(
          `  <rect x="${h.x + 5}" y="${l.y + 14 - g.height / 2 - 1}" width="${Math.ceil(g.width * 1.1) + 6}" height="${g.height + 2}" rx="2" ry="2" fill="var(--bg)" />`
        );
        transparent.push(
          "  " +
            renderMultilineText(
              `[${l.label}]`,
              h.x + 8,
              l.y + 14,
              11,
              'font-size="11" text-anchor="start" font-weight="400" fill="var(--_text-muted)"'
            )
        );
      }
    }
    transparent.push("</g>");
    transparent = transparent.join("\n");
    font.call(theme, transparent);
  }
  for (var m of layout.activations)
    svgParts.push(
      `<rect class="activation" data-actor="${escapeXmlAttr3(m.actorId)}" x="${m.x}" y="${m.topY}" width="${m.width}" height="${m.bottomY - m.topY}" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />`
    );
  for (var n of layout.messages) {
    h = svgParts;
    l = h.push;
    m = [];
    theme = n.lineStyle === "dashed" ? ' stroke-dasharray="6 4"' : "";
    font = n.arrowHead === "filled" ? "seq-arrow" : "seq-arrow-open";
    m.push(
      `<g class="message" data-from="${escapeXmlAttr3(n.from)}" data-to="${escapeXmlAttr3(n.to)}" data-label="${escapeXmlAttr3(n.label)}" data-line-style="${n.lineStyle}" data-arrow-head="${n.arrowHead}"${n.arrowStart ? ` data-arrow-start="${n.arrowStart}"` : ""} data-self="${n.isSelf}"${n.stepNumber !== undefined ? ` data-step="${n.stepNumber}"` : ""}>`
    );
    if (n.isSelf) {
      m.push(
        `  <polyline points="${n.x1},${n.y} ${n.x1 + 30},${n.y} ${n.x1 + 30},${n.y + 20} ${n.x2},${n.y + 20}" fill="none" stroke="var(--_line)" stroke-width="1"${theme} marker-end="url(#${font})" />`
      );
      if (n.label) {
        theme = measureMultilineText(n.label, 11, 400);
        m.push(
          `  <rect x="${n.x1 + 30 + 8 - 3}" y="${n.y + 10 - theme.height / 2 - 1}" width="${Math.ceil(theme.width * 1.1) + 6}" height="${theme.height + 2}" rx="2" ry="2" fill="var(--bg)" />`
        );
      }
      m.push(
        "  " +
          renderMultilineText(
            n.label,
            n.x1 + 30 + 8,
            n.y + 10,
            11,
            'font-size="11" text-anchor="start" font-weight="400" fill="var(--_text-muted)"'
          )
      );
    } else {
      m.push(
        `  <line x1="${n.x1}" y1="${n.y}" x2="${n.x2}" y2="${n.y}" stroke="var(--_line)" stroke-width="1"${theme}${n.arrowStart ? ` marker-start="url(#${n.arrowStart === "filled" ? "seq-arrow" : "seq-arrow-open"})"` : ""} marker-end="url(#${font})" />`
      );
      theme = (n.x1 + n.x2) / 2;
      if (n.label) {
        font = measureMultilineText(n.label, 11, 400);
        transparent = Math.ceil(font.width * 1.1) + 6;
        m.push(
          `  <rect x="${theme - transparent / 2}" y="${n.y - 10 - font.height / 2 - 1}" width="${transparent}" height="${font.height + 2}" rx="2" ry="2" fill="var(--bg)" />`
        );
      }
      m.push(
        "  " +
          renderMultilineText(
            n.label,
            theme,
            n.y - 10,
            11,
            'font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)"'
          )
      );
    }
    if (n.stepNumber !== undefined) {
      theme = String(n.stepNumber);
      font = theme.length <= 2 ? 9 : 11;
      transparent = n.isSelf || n.x2 >= n.x1 ? 1 : -1;
      transparent = n.x1 + (n.arrowStart ? transparent * (8 + font + 2) : 0);
      m.push(
        `  <circle class="sequence-number" cx="${transparent}" cy="${n.y}" r="${font}" fill="var(--_arrow)" stroke="var(--bg)" stroke-width="1" />`
      );
      m.push(
        "  " +
          renderMultilineText(
            theme,
            transparent,
            n.y,
            10,
            'class="sequence-number-label" font-size="10" text-anchor="middle" font-weight="600" fill="var(--bg)"'
          )
      );
    }
    m.push("</g>");
    m = m.join("\n");
    l.call(h, m);
  }
  for (var p of layout.notes) {
    n = svgParts;
    h = n.push;
    l = p.x;
    m = p.y;
    theme = p.width;
    font = p.height;
    transparent =
      p.actors && p.actors.length > 0
        ? ` data-actors="${p.actors.map(escapeXmlAttr3).join(",")}"`
        : "";
    g = p.position ? ` data-position="${escapeXmlAttr3(p.position)}"` : "";
    k = [
      `${l},${m}`,
      `${l + theme - 6},${m}`,
      `${l + theme},${m + 6}`,
      `${l + theme},${m + font}`,
      `${l},${m + font}`,
    ].join(" ");
    l =
      `<g class="note"${g}${transparent}>\n  <polygon points="${k}" fill="var(--bg)" stroke="var(--_node-stroke)" stroke-width="0.75" />\n  <polygon points="${l + theme - 6},${m} ${l + theme},${m + 6} ${l + theme - 6},${m + 6}" fill="var(--_inner-stroke)" stroke="var(--_node-stroke)" stroke-width="0.75" />\n  ${renderMultilineText(p.text, l + theme / 2, m + font / 2, 11, 'font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)"')}` +
      "\n</g>";
    h.call(n, l);
  }
  for (let actor of layout.actors) {
    layout = svgParts;
    p = layout.push;
    n = actor.x;
    h = actor.y;
    font = actor.width;
    l = actor.height;
    m = actor.label;
    transparent = actor.type;
    theme = [];
    theme.push(
      `<g class="actor" data-id="${escapeXmlAttr3(actor.id)}" data-label="${escapeXmlAttr3(m)}" data-type="${transparent}">`
    );
    if (transparent === "actor") {
      font = (l / 24) * 0.9;
      transparent = 1 / font;
      theme.push(
        `  <g transform="translate(${n - 12 * font},${h + (l - 24 * font) / 2}) scale(${font})">\n    <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" fill="none" stroke="var(--_line)" stroke-width="${transparent}" />\n    <path d="M15 10C15 11.6569 13.6569 13 12 13C10.3431 13 9 11.6569 9 10C9 8.34315 10.3431 7 12 7C13.6569 7 15 8.34315 15 10Z" fill="none" stroke="var(--_line)" stroke-width="${transparent}" />\n    <path d="M5.62842 18.3563C7.08963 17.0398 9.39997 16 12 16C14.6 16 16.9104 17.0398 18.3716 18.3563" fill="none" stroke="var(--_line)" stroke-width="${transparent}" />` +
          "\n  </g>"
      );
      theme.push(
        "  " +
          renderMultilineText(
            m,
            n,
            h + l + 14,
            13,
            'font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)"'
          )
      );
    } else {
      theme.push(
        `  <rect x="${n - font / 2}" y="${h}" width="${font}" height="${l}" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />`
      );
      theme.push(
        "  " +
          renderMultilineText(
            m,
            n,
            h + l / 2,
            13,
            'font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)"'
          )
      );
    }
    theme.push("</g>");
    n = theme.join("\n");
    p.call(layout, n);
  }
  svgParts.push("</svg>");
  return svgParts.join("\n");
}
function escapeXmlAttr3(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
function layoutVerticalXYChart(chart) {
  var hasTitle = !!chart.title,
    hasXAxisTitle = !!chart.xAxis.title,
    hasYAxisTitle = !!chart.yAxis.title,
    legend = chart.series.length > 1,
    range = chart.yAxis.range,
    gridLines = computeNiceAxisTicks(range.min, range.max),
    width = Math.max(
      ...gridLines.map((item) => {
        item = formatChartTickValue(item);
        return measureTextWidth(item, 14, 400);
      }),
      58
    ),
    plotTop = 22 + (hasTitle ? 42 : 0) + (legend ? 28 : 0),
    plotLeft = 22 + width + 18 + (hasYAxisTitle ? 30 : 0);
  width = plotLeft + 600 + 22;
  var height = plotTop + 340 + (60 + (hasXAxisTitle ? 30 : 0)),
    plotArea = {
      x: plotLeft,
      y: plotTop,
      width: 600,
      height: 340,
    },
    chartCategoryCount = getChartCategoryCount(chart),
    lines = (categoryIndex) => plotLeft + (600 / chartCategoryCount) * (categoryIndex + 0.5),
    bars = 600 / chartCategoryCount,
    valueToY = (item) => plotTop + 340 - ((item - range.min) / (range.max - range.min || 1)) * 340,
    ticks = buildXYChartXAxisTicks(chart, lines, plotTop + 340),
    ticks2 = gridLines.map((item) => ({
      label: formatChartTickValue(item),
      x: plotLeft,
      y: valueToY(item),
      tx: plotLeft - 4,
      ty: valueToY(item),
      labelX: plotLeft - 18,
      labelY: valueToY(item),
      textAnchor: "end",
    }));
  gridLines = gridLines.map((item) => ({
    x1: plotLeft,
    y1: valueToY(item),
    x2: plotLeft + 600,
    y2: valueToY(item),
  }));
  var chartCategoryLabels = getChartCategoryLabels(chart, chartCategoryCount),
    colorIndices = chart.series.map((sery, index) => index);
  bars = buildXYChartBars(
    chart,
    lines,
    valueToY,
    bars,
    range.min,
    chartCategoryLabels,
    colorIndices
  );
  lines = buildXYChartLines(chart, lines, valueToY, chartCategoryLabels, colorIndices);
  legend = legend
    ? layoutXyChartLegend(chart, width / 2, 22 + (hasTitle ? 42 : 0) + 14, colorIndices)
    : [];
  return {
    width: width,
    height: height,
    title: hasTitle
      ? {
          text: chart.title,
          x: width / 2,
          y: 40,
        }
      : undefined,
    xAxis: {
      ticks: ticks,
      line: {
        x1: plotLeft,
        y1: plotTop + 340,
        x2: plotLeft + 600,
        y2: plotTop + 340,
      },
      ...(hasXAxisTitle
        ? {
            title: {
              text: chart.xAxis.title,
              x: plotLeft + 300,
              y: height - 22,
            },
          }
        : {}),
    },
    yAxis: {
      ticks: ticks2,
      line: {
        x1: plotLeft,
        y1: plotTop,
        x2: plotLeft,
        y2: plotTop + 340,
      },
      ...(hasYAxisTitle
        ? {
            title: {
              text: chart.yAxis.title,
              x: 26,
              y: plotTop + 170,
              rotate: -90,
            },
          }
        : {}),
    },
    plotArea: plotArea,
    bars: bars,
    lines: lines,
    gridLines: gridLines,
    legend: legend,
  };
}
function layoutHorizontalXYChart(legend) {
  var hasTitle = !!legend.title,
    yAxis = !!legend.xAxis.title,
    xAxis = !!legend.yAxis.title,
    hasLegend = legend.series.length > 1,
    range = legend.yAxis.range,
    gridLines = computeNiceAxisTicks(range.min, range.max),
    bars = getChartCategoryCount(legend),
    chartCategoryLabels = getChartCategoryLabels(legend, bars),
    width = Math.max(...chartCategoryLabels.map((item) => measureTextWidth(item, 14, 400)), 40),
    plotTop = 22 + (hasTitle ? 42 : 0) + (hasLegend ? 28 : 0),
    plotLeft = 22 + width + 18 + (yAxis ? 30 : 0);
  width = plotLeft + 600 + 22;
  var height = plotTop + 340 + (60 + (xAxis ? 30 : 0)),
    plotArea = {
      x: plotLeft,
      y: plotTop,
      width: 600,
      height: 340,
    },
    valueToX = (item) => plotLeft + ((item - range.min) / (range.max - range.min || 1)) * 600,
    bandHeight = 340 / bars,
    ticks = gridLines.map((item) => ({
      label: formatChartTickValue(item),
      x: valueToX(item),
      y: plotTop + 340,
      tx: valueToX(item),
      ty: plotTop + 340 + 4,
      labelX: valueToX(item),
      labelY: plotTop + 340 + 18,
      textAnchor: "middle",
    })),
    ticks2 = chartCategoryLabels.map((label, index) => ({
      label: label,
      x: plotLeft,
      y: plotTop + (index + 0.5) * bandHeight,
      tx: plotLeft - 4,
      ty: plotTop + (index + 0.5) * bandHeight,
      labelX: plotLeft - 18,
      labelY: plotTop + (index + 0.5) * bandHeight,
      textAnchor: "end",
    }));
  gridLines = gridLines.map((item) => ({
    x1: valueToX(item),
    y1: plotTop,
    x2: valueToX(item),
    y2: plotTop + 340,
  }));
  var colorIndices = legend.series.map((sery, index) => index),
    z = legend.series.filter((sery) => sery.type === "bar").length;
  bars = [];
  if (z > 0) {
    var seriesIndex = bandHeight * 0.8;
    seriesIndex = Math.min(z > 1 ? (seriesIndex - (z - 1) * 0) / z : seriesIndex, 40);
    z = z > 1 ? seriesIndex * z + 0 * (z - 1) : seriesIndex;
    var points = 0;
    let allSeriesIndex = 0;
    for (var lines of legend.series) {
      if (lines.type === "bar") {
        for (let dataIndex = 0; dataIndex < lines.data.length; dataIndex++) {
          let barY = plotTop + (dataIndex + 0.5) * bandHeight - z / 2 + points * (seriesIndex + 0),
            valueX = valueToX(Math.max(lines.data[dataIndex], range.min)),
            baselineX = valueToX(Math.max(0, range.min));
          bars.push({
            x: Math.min(baselineX, valueX),
            y: barY,
            width: Math.abs(valueX - baselineX),
            height: seriesIndex,
            value: lines.data[dataIndex],
            label: chartCategoryLabels[dataIndex],
            seriesIndex: points,
            colorIndex: colorIndices[allSeriesIndex],
          });
        }
        points++;
      }
      allSeriesIndex++;
    }
  }
  lines = [];
  z = seriesIndex = 0;
  for (var title of legend.series) {
    if (title.type !== "line") {
      z++;
      continue;
    }
    points = title.data.map((value, index) => ({
      x: valueToX(value),
      y: plotTop + (index + 0.5) * bandHeight,
      value: value,
      label: chartCategoryLabels[index],
    }));
    lines.push({
      points: points,
      seriesIndex: seriesIndex,
      colorIndex: colorIndices[z],
    });
    seriesIndex++;
    z++;
  }
  xAxis = {
    ticks: ticks,
    line: {
      x1: plotLeft,
      y1: plotTop + 340,
      x2: plotLeft + 600,
      y2: plotTop + 340,
    },
    ...(xAxis
      ? {
          title: {
            text: legend.yAxis.title,
            x: plotLeft + 300,
            y: height - 22,
          },
        }
      : {}),
  };
  yAxis = {
    ticks: ticks2,
    line: {
      x1: plotLeft,
      y1: plotTop,
      x2: plotLeft,
      y2: plotTop + 340,
    },
    ...(yAxis
      ? {
          title: {
            text: legend.xAxis.title,
            x: 26,
            y: plotTop + 170,
            rotate: -90,
          },
        }
      : {}),
  };
  title = hasTitle
    ? {
        text: legend.title,
        x: width / 2,
        y: 40,
      }
    : undefined;
  legend = hasLegend
    ? layoutXyChartLegend(legend, width / 2, 22 + (hasTitle ? 42 : 0) + 14, colorIndices)
    : [];
  return {
    width: width,
    height: height,
    horizontal: true,
    title: title,
    xAxis: xAxis,
    yAxis: yAxis,
    plotArea: plotArea,
    bars: bars,
    lines: lines,
    gridLines: gridLines,
    legend: legend,
  };
}
function getChartCategoryCount(chart) {
  if (chart.xAxis.categories) return chart.xAxis.categories.length;
  for (let series of chart.series) if (series.data.length > 0) return series.data.length;
  return 1;
}
function getChartCategoryLabels(chart, length) {
  if (chart.xAxis.categories) return chart.xAxis.categories;
  if (chart.xAxis.range) {
    chart = chart.xAxis.range;
    let min = chart.min;
    chart = chart.max;
    let step = length > 1 ? (chart - min) / (length - 1) : 0;
    return Array.from(
      {
        length: length,
      },
      (unused, g) => formatChartTickValue(min + step * g)
    );
  }
  return Array.from(
    {
      length: length,
    },
    (ignored, index) => String(index + 1)
  );
}
function buildXYChartXAxisTicks(chart, lines, axisY) {
  var chartCategoryCount = getChartCategoryCount(chart);
  return getChartCategoryLabels(chart, chartCategoryCount).map((label, index) => ({
    label: label,
    x: lines(index),
    y: axisY,
    tx: lines(index),
    ty: axisY + 4,
    labelX: lines(index),
    labelY: axisY + 18,
    textAnchor: "middle",
  }));
}
function buildXYChartBars(chart, lines, valueToY, width, min, chartCategoryLabels, colorIndices) {
  var k = chart.series.filter((sery) => sery.type === "bar").length;
  if (k === 0) return [];
  width *= 0.8;
  width = Math.min(k > 1 ? (width - (k - 1) * 0) / k : width, 40);
  k = k > 1 ? width * k + 0 * (k - 1) : width;
  var bars = [],
    seriesIndex = 0,
    allSeriesIndex = 0;
  for (let series of chart.series) {
    if (series.type === "bar") {
      for (chart = 0; chart < series.data.length; chart++) {
        let barX = lines(chart) - k / 2 + seriesIndex * (width + 0),
          valueY = valueToY(series.data[chart]),
          baselineY = valueToY(Math.max(0, min));
        bars.push({
          x: barX,
          y: Math.min(valueY, baselineY),
          width: width,
          height: Math.abs(baselineY - valueY),
          value: series.data[chart],
          label: chartCategoryLabels[chart],
          seriesIndex: seriesIndex,
          colorIndex: colorIndices[allSeriesIndex],
        });
      }
      seriesIndex++;
    }
    allSeriesIndex++;
  }
  return bars;
}
function buildXYChartLines(points, lines, valueToY, chartCategoryLabels, colorIndices) {
  var lineSeries = [],
    seriesIndex = 0,
    allSeriesIndex = 0;
  for (let series of points.series) {
    if (series.type !== "line") {
      allSeriesIndex++;
      continue;
    }
    points = series.data.map((value, index) => ({
      x: lines(index),
      y: valueToY(value),
      value: value,
      label: chartCategoryLabels[index],
    }));
    lineSeries.push({
      points: points,
      seriesIndex: seriesIndex,
      colorIndex: colorIndices[allSeriesIndex],
    });
    seriesIndex++;
    allSeriesIndex++;
  }
  return lineSeries;
}
function computeNiceAxisTicks(min, max) {
  var c = max - min;
  if (c <= 0) return [min];
  var d = c / 6;
  c = Math.pow(10, Math.floor(Math.log10(d)));
  d /= c;
  c = d <= 1.5 ? c : d <= 3 ? 2 * c : d <= 7 ? 5 * c : 10 * c;
  d = Math.ceil(min / c) * c;
  for (min = []; d <= max + c * 0.001; d += c) min.push(Math.round(d * 1e10) / 1e10);
  return min;
}
function formatChartTickValue(item) {
  return Number.isInteger(item) ? String(item) : item.toFixed(Math.abs(item) < 10 ? 1 : 0);
}
function layoutXyChartLegend(chart, centerX, c, colorIndices) {
  var legendItems = [],
    barIndex = 0,
    lineIndex = 0;
  for (let k = 0; k < chart.series.length; k++) {
    let series = chart.series[k];
    legendItems.push({
      label: series.type === "bar" ? `Bar ${barIndex + 1}` : `Line ${lineIndex + 1}`,
      x: 0,
      y: c,
      type: series.type,
      seriesIndex: series.type === "bar" ? barIndex : lineIndex,
      colorIndex: colorIndices[k],
    });
    if (series.type === "bar") {
      barIndex++;
    } else {
      lineIndex++;
    }
  }
  chart = legendItems.map((item) => 20 + measureTextWidth(item.label, 14, 400));
  c = chart.reduce((acc, item) => acc + item, 0) + (legendItems.length - 1) * 16;
  centerX -= c / 2;
  for (c = 0; c < legendItems.length; c++) {
    legendItems[c].x = centerX;
    centerX += chart[c] + 16;
  }
  return legendItems;
}
function parseXYChart(lines) {
  var xAxis = {},
    yAxis = {},
    series = [],
    horizontal = false;
  for (var min of lines) {
    if (/^xychart(-beta)?\b/i.test(min)) {
      if (/\bhorizontal\b/i.test(min)) {
        horizontal = true;
      }
      continue;
    }
    if ((lines = min.match(/^title\s+"([^"]+)"/))) {
      var title = lines[1];
      continue;
    }
    if ((lines = min.match(/^x-axis\s+(?:"([^"]*)"\s*)?\[([^\]]+)\]/))) {
      if (lines[1]) {
        xAxis.title = lines[1];
      }
      xAxis.categories = lines[2].split(",").map((item) => item.trim());
      continue;
    }
    if (
      (lines = min.match(
        /^x-axis\s+(?:"([^"]*)"\s+)?(-?\d+(?:\.\d+)?)\s*--\x3e\s*(-?\d+(?:\.\d+)?)/
      ))
    ) {
      if (lines[1]) {
        xAxis.title = lines[1];
      }
      xAxis.range = {
        min: parseFloat(lines[2]),
        max: parseFloat(lines[3]),
      };
      continue;
    }
    if (
      (lines = min.match(
        /^y-axis\s+(?:"([^"]*)"\s+)?(-?\d+(?:\.\d+)?)\s*--\x3e\s*(-?\d+(?:\.\d+)?)/
      ))
    ) {
      if (lines[1]) {
        yAxis.title = lines[1];
      }
      yAxis.range = {
        min: parseFloat(lines[2]),
        max: parseFloat(lines[3]),
      };
      continue;
    }
    if ((lines = min.match(/^y-axis\s+"([^"]+)"\s*$/))) {
      yAxis.title = lines[1];
      continue;
    }
    if ((lines = min.match(/^bar\s+\[([^\]]+)\]/))) {
      series.push({
        type: "bar",
        data: parseXySeriesNumbers(lines[1]),
      });
      continue;
    }
    if ((lines = min.match(/^line\s+\[([^\]]+)\]/))) {
      series.push({
        type: "line",
        data: parseXySeriesNumbers(lines[1]),
      });
    }
  }
  if (!yAxis.range && series.length > 0) {
    lines = series.flatMap((item) => item.data);
    min = Math.min(...lines);
    lines = Math.max(...lines);
    let span = lines - min || 1;
    min -= span * 0.1;
    if (min > 0 && min < span * 0.5) {
      min = 0;
    }
    yAxis.range = {
      min: min,
      max: lines + span * 0.1,
    };
  }
  if (!yAxis.range) {
    yAxis.range = {
      min: 0,
      max: 100,
    };
  }
  return {
    title: title,
    horizontal: horizontal,
    xAxis: xAxis,
    yAxis: yAxis,
    series: series,
  };
}
function parseXySeriesNumbers(raw) {
  return raw.split(",").map((item) => parseFloat(item.trim()));
}
function renderXYChartSvg(chart, theme, font = "Inter", transparent = false, interactive = false) {
  var svgParts = [],
    h = Math.max(
      0,
      ...chart.bars.map((bar) => bar.colorIndex),
      ...chart.lines.map((line) => line.colorIndex)
    );
  transparent = svgOpenTag(chart.width, chart.height, theme, transparent).replace(
    "<svg ",
    `<svg data-xychart-colors="${h}" `
  );
  svgParts.push(transparent);
  svgParts.push(buildStyleBlock(font, false));
  font = Math.max(...chart.lines.map((line) => line.points.length), 0);
  font = font > 0 && font <= 12;
  var { style: style, defs: defs } = buildXYChartStyle(chart, interactive, theme.accent, theme.bg);
  svgParts.push(style);
  if (defs) {
    svgParts.push(defs);
  }
  theme = chart.plotArea;
  var m = chart.xAxis.ticks.map((tick) => tick.x),
    n = chart.horizontal
      ? chart.yAxis.ticks.map((tick) => tick.y)
      : chart.gridLines.map((gridLine) => gridLine.y1);
  transparent = m.length > 1 ? Math.abs(m[1] - m[0]) : theme.width / 6;
  h = n.length > 1 ? Math.abs(n[1] - n[0]) : theme.height / 6;
  transparent /= Math.max(1, Math.round(transparent / 20));
  h /= Math.max(1, Math.round(h / 20));
  m = m[0] ?? theme.x;
  var p = n[0] ?? theme.y;
  n = m - Math.ceil((m - theme.x) / transparent) * transparent;
  for (m = p - Math.ceil((p - theme.y) / h) * h; m <= theme.y + theme.height + 0.5; m += h)
    for (p = n; p <= theme.x + theme.width + 0.5; p += transparent)
      svgParts.push(
        `<circle cx="${roundToTenth(p)}" cy="${roundToTenth(m)}" r="1.5" class="xychart-grid"/>`
      );
  theme = [];
  for (var q of chart.bars) {
    transparent = ` data-value="${q.value}"${q.label ? ` data-label="${escapeXml(q.label)}"` : ""}`;
    h = chart.horizontal
      ? roundedHorizontalBarPath(q.x, q.y, q.width, q.height)
      : buildVerticalBarPath(q.x, q.y, q.width, q.height);
    svgParts.push(
      `<path d="${h}" class="xychart-bar xychart-color-${q.colorIndex}"${transparent}/>`
    );
    if (interactive) {
      h = cwd(q.value);
      transparent = q.label ? `${q.label}: ${h}` : h;
      h = renderXyChartTooltip(q.x + q.width / 2, q.y, h);
      theme.push(
        `<g class="xychart-bar-group"><rect x="${roundToTenth(q.x)}" y="${roundToTenth(q.y)}" width="${roundToTenth(q.width)}" height="${roundToTenth(q.height)}" fill="transparent"/><title>${escapeXml(transparent)}</title>` +
          h +
          "</g>"
      );
    }
  }
  for (var t of chart.lines) {
    if (t.points.length === 0) continue;
    q = cubicSplinePath(t.points);
    svgParts.push(
      `<path d="${q}" class="xychart-line-shadow xychart-color-${t.colorIndex}" transform="translate(0,2)"/>`
    );
    svgParts.push(`<path d="${q}" class="xychart-line xychart-color-${t.colorIndex}"/>`);
  }
  t = [];
  if (interactive || font) {
    let map = new Map();
    for (var u of chart.legend) {
      if (u.type === "line") map.set(u.seriesIndex, u.label);
    }
    u = new Map();
    for (var v of chart.lines)
      for (var w of v.points) {
        q = roundToTenth(w.x);
        if (!u.has(q)) u.set(q, []);
        u.get(q).push({
          x: w.x,
          y: w.y,
          value: w.value,
          label: w.label,
          seriesIndex: v.seriesIndex,
          colorIndex: v.colorIndex,
        });
      }
    for (let pointsAtX of u.values()) {
      v = pointsAtX[0].x;
      w = pointsAtX[0].label || "";
      if (interactive && pointsAtX.length > 1) {
        q = Math.min(...pointsAtX.map((item) => item.y));
        u = Math.max(...pointsAtX.map((item) => item.y));
        u = `<rect x="${roundToTenth(v - 15)}" y="${roundToTenth(q - 15)}" width="${roundToTenth(30)}" height="${roundToTenth(u - q + 30)}" fill="transparent" class="xychart-hit"/>`;
        transparent = pointsAtX.map((item) => ({
          text: cwd(item.value),
          legendLabel: map.get(item.seriesIndex) || `Line ${item.seriesIndex + 1}`,
        }));
        v = renderMultiSeriesTooltip(v, q - 5, w, transparent);
        q = transparent.map((item) => item.text);
        w = w ? `${w}: ${q.join(" \u00b7 ")}` : q.join(" \u00b7 ");
        u = `<g class="xychart-dot-group">${u}`;
        for (let dot of pointsAtX)
          u += `<circle cx="${roundToTenth(dot.x)}" cy="${roundToTenth(dot.y)}" r="5" class="xychart-dot xychart-color-${dot.colorIndex}"${` data-value="${dot.value}"${dot.label ? ` data-label="${escapeXml(dot.label)}"` : ""}`}/>`;
        u += `<title>${escapeXml(w)}</title>${v}</g>`;
        t.push(u);
      } else if (interactive) {
        w = pointsAtX[0];
        u = ` data-value="${w.value}"${w.label ? ` data-label="${escapeXml(w.label)}"` : ""}`;
        transparent = cwd(w.value);
        q = w.label ? `${w.label}: ${transparent}` : transparent;
        transparent = renderXyChartTooltip(v, w.y - 5, transparent);
        t.push(
          `<g class="xychart-dot-group">${font ? `<circle cx="${roundToTenth(v)}" cy="${roundToTenth(w.y)}" r="15" fill="transparent" class="xychart-hit"/>` : ""}<circle cx="${roundToTenth(w.x)}" cy="${roundToTenth(w.y)}" r="5" class="xychart-dot xychart-color-${w.colorIndex}"${u}/><title>${escapeXml(q)}</title>${transparent}</g>`
        );
      } else
        for (let dotEntry of pointsAtX)
          svgParts.push(
            `<circle cx="${roundToTenth(dotEntry.x)}" cy="${roundToTenth(dotEntry.y)}" r="5" class="xychart-dot xychart-color-${dotEntry.colorIndex}"${` data-value="${dotEntry.value}"${dotEntry.label ? ` data-label="${escapeXml(dotEntry.label)}"` : ""}`}/>`
          );
    }
  }
  for (let xTick of chart.xAxis.ticks)
    svgParts.push(
      `<text x="${xTick.labelX}" y="${xTick.labelY}" text-anchor="${xTick.textAnchor}" font-size="14" font-weight="400" dy="0.35em" class="xychart-label">${escapeXml(xTick.label)}</text>`
    );
  for (let yTick of chart.yAxis.ticks)
    svgParts.push(
      `<text x="${yTick.labelX}" y="${yTick.labelY}" text-anchor="${yTick.textAnchor}" font-size="14" font-weight="400" dy="0.35em" class="xychart-label">${escapeXml(yTick.label)}</text>`
    );
  if (chart.xAxis.title) {
    interactive = chart.xAxis.title;
    svgParts.push(
      `<text x="${interactive.x}" y="${interactive.y}" text-anchor="middle"${interactive.rotate ? ` transform="rotate(${interactive.rotate},${interactive.x},${interactive.y})"` : ""} font-size="15" font-weight="500" dy="0.35em" class="xychart-axis-title">${escapeXml(interactive.text)}</text>`
    );
  }
  if (chart.yAxis.title) {
    interactive = chart.yAxis.title;
    svgParts.push(
      `<text x="${interactive.x}" y="${interactive.y}" text-anchor="middle"${interactive.rotate ? ` transform="rotate(${interactive.rotate},${interactive.x},${interactive.y})"` : ""} font-size="15" font-weight="500" dy="0.35em" class="xychart-axis-title">${escapeXml(interactive.text)}</text>`
    );
  }
  if (chart.title) {
    svgParts.push(
      `<text x="${chart.title.x}" y="${chart.title.y}" text-anchor="middle" font-size="18" font-weight="600" dy="0.35em" class="xychart-title">${escapeXml(chart.title.text)}</text>`
    );
  }
  for (let legendItem of chart.legend) {
    if (legendItem.type === "bar")
      svgParts.push(
        `<rect x="${legendItem.x}" y="${legendItem.y - 7}" width="14" height="14" rx="3" class="xychart-bar xychart-color-${legendItem.colorIndex}"/>`
      );
    else {
      chart = legendItem.y;
      svgParts.push(
        `<line x1="${legendItem.x}" y1="${chart}" x2="${legendItem.x + 14}" y2="${chart}" stroke-width="2.5" stroke-linecap="round" class="xychart-legend-line xychart-color-${legendItem.colorIndex}"/>`
      );
    }
    svgParts.push(
      `<text x="${legendItem.x + 14 + 6}" y="${legendItem.y}" text-anchor="start" font-size="14" font-weight="400" dy="0.35em" class="xychart-label">${escapeXml(legendItem.label)}</text>`
    );
  }
  for (let barGroup of theme) svgParts.push(barGroup);
  for (let dotGroup of t) svgParts.push(dotGroup);
  svgParts.push("</svg>");
  return svgParts.join("\n");
}
function buildXYChartStyle(chart, interactive, accent, bg) {
  var accentColor = accent ?? "#3b82f6";
  accent = new Set();
  for (var g of chart.bars) accent.add(g.colorIndex);
  for (let line of chart.lines) accent.add(line.colorIndex);
  chart = [];
  for (let colorIndex of [...accent].sort((first, second) => first - second)) {
    g =
      colorIndex === 0 ? "var(--accent, #3b82f6)" : deriveSeriesColor(colorIndex, accentColor, bg);
    chart.push(`    --xychart-color-${colorIndex}: ${g};`);
    chart.push(
      `    --xychart-bar-fill-${colorIndex}: color-mix(in srgb, var(--bg) 75%, var(--xychart-color-${colorIndex}) 25%);`
    );
  }
  bg = [];
  for (let idx of [...accent].sort((left, right) => left - right)) {
    accent = `var(--xychart-color-${idx})`;
    bg.push(
      `  .xychart-bar.xychart-color-${idx} { stroke: ${accent}; fill: var(--xychart-bar-fill-${idx}); }`
    );
    bg.push(`  path.xychart-color-${idx}, line.xychart-color-${idx} { stroke: ${accent}; }`);
    bg.push(`  circle.xychart-color-${idx} { fill: ${accent}; }`);
  }
  interactive = interactive
    ? "\n  .xychart-tip { opacity: 0; pointer-events: none; }\n  .xychart-tip-bg { fill: var(--_text); filter: drop-shadow(0 1px 3px color-mix(in srgb, var(--fg) 20%, transparent)); }\n  .xychart-tip-text { fill: var(--bg); font-size: 15px; font-weight: 500; }\n  .xychart-tip-ptr { fill: var(--_text); }\n  .xychart-bar-group:hover .xychart-tip,\n  .xychart-dot-group:hover .xychart-tip { opacity: 1; }"
    : "";
  return {
    style: `<style>
  .xychart-grid { fill: var(--_inner-stroke); stroke: none; opacity: 0.65; }
  .xychart-bar { stroke-width: 1.5; }
  .xychart-line { fill: none; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
  .xychart-line-shadow { fill: none; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; opacity: 0.12; }
  .xychart-dot { stroke: var(--bg); stroke-width: 2; }
  .xychart-label { fill: var(--_text-muted); }
  .xychart-axis-title { fill: var(--_text-sec); }
  .xychart-title { fill: var(--_text); }${chart.length > 0 ? `\n  svg {\n${chart.join("\n")}\n  }` : ""}
${bg.join("\n")}${interactive}
\x3c/style>`,
    defs: "",
  };
}
function buildVerticalBarPath(a, b, width, height) {
  var radius = Math.min(8, width / 2, height / 2);
  return radius <= 0
    ? `M${roundToTenth(a)},${roundToTenth(b)} h${roundToTenth(width)} v${roundToTenth(height)} h${roundToTenth(-width)} Z`
    : [
        `M${roundToTenth(a)},${roundToTenth(b + radius)}`,
        `Q${roundToTenth(a)},${roundToTenth(b)} ${roundToTenth(a + radius)},${roundToTenth(b)}`,
        `L${roundToTenth(a + width - radius)},${roundToTenth(b)}`,
        `Q${roundToTenth(a + width)},${roundToTenth(b)} ${roundToTenth(a + width)},${roundToTenth(b + radius)}`,
        `L${roundToTenth(a + width)},${roundToTenth(b + height - radius)}`,
        `Q${roundToTenth(a + width)},${roundToTenth(b + height)} ${roundToTenth(a + width - radius)},${roundToTenth(b + height)}`,
        `L${roundToTenth(a + radius)},${roundToTenth(b + height)}`,
        `Q${roundToTenth(a)},${roundToTenth(b + height)} ${roundToTenth(a)},${roundToTenth(b + height - radius)}`,
        "Z",
      ].join(" ");
}
function roundedHorizontalBarPath(a, b, width, height) {
  var radius = Math.min(8, width / 2, height / 2);
  return radius <= 0
    ? `M${roundToTenth(a)},${roundToTenth(b)} h${roundToTenth(width)} v${roundToTenth(height)} h${roundToTenth(-width)} Z`
    : [
        `M${roundToTenth(a + radius)},${roundToTenth(b)}`,
        `L${roundToTenth(a + width - radius)},${roundToTenth(b)}`,
        `Q${roundToTenth(a + width)},${roundToTenth(b)} ${roundToTenth(a + width)},${roundToTenth(b + radius)}`,
        `L${roundToTenth(a + width)},${roundToTenth(b + height - radius)}`,
        `Q${roundToTenth(a + width)},${roundToTenth(b + height)} ${roundToTenth(a + width - radius)},${roundToTenth(b + height)}`,
        `L${roundToTenth(a + radius)},${roundToTenth(b + height)}`,
        `Q${roundToTenth(a)},${roundToTenth(b + height)} ${roundToTenth(a)},${roundToTenth(b + height - radius)}`,
        `L${roundToTenth(a)},${roundToTenth(b + radius)}`,
        `Q${roundToTenth(a)},${roundToTenth(b)} ${roundToTenth(a + radius)},${roundToTenth(b)}`,
        "Z",
      ].join(" ");
}
function cubicSplinePath(points) {
  if (points.length === 0) return "";
  if (points.length === 1) return `M${roundToTenth(points[0].x)},${roundToTenth(points[0].y)}`;
  if (points.length === 2)
    return `M${roundToTenth(points[0].x)},${roundToTenth(points[0].y)} L${roundToTenth(points[1].x)},${roundToTenth(points[1].y)}`;
  var length = points.length,
    dx = [],
    d = [];
  for (var f = 0; f < length - 1; f++) {
    dx.push(points[f + 1].x - points[f].x);
    d.push(dx[f] === 0 ? 0 : (points[f + 1].y - points[f].y) / dx[f]);
  }
  f = Array(length).fill(0);
  if (length > 2) {
    var g = Array(length).fill(0),
      h = Array(length).fill(0);
    for (var k = 1; k < length - 1; k++) {
      var denom = 2 * (dx[k - 1] + dx[k]);
      let rhs = 3 * (d[k] - d[k - 1]);
      if (k === 1) {
        g[k] = dx[k] / denom;
        h[k] = rhs / denom;
      } else {
        denom -= dx[k - 1] * g[k - 1];
        g[k] = dx[k] / denom;
        h[k] = (rhs - dx[k - 1] * h[k - 1]) / denom;
      }
    }
    for (k = length - 2; k >= 1; k--) f[k] = h[k] - g[k] * f[k + 1];
  }
  g = Array(length).fill(0);
  for (h = 0; h < length - 1; h++) g[h] = d[h] - (dx[h] * (2 * f[h] + f[h + 1])) / 3;
  g[length - 1] = d[length - 2] + (dx[length - 2] * f[length - 2]) / 3;
  d = `M${roundToTenth(points[0].x)},${roundToTenth(points[0].y)}`;
  for (f = 0; f < length - 1; f++) {
    h = dx[f] / 3;
    d += ` C${roundToTenth(points[f].x + h)},${roundToTenth(points[f].y + g[f] * h)} ${roundToTenth(points[f + 1].x - h)},${roundToTenth(points[f + 1].y - g[f + 1] * h)} ${roundToTenth(points[f + 1].x)},${roundToTenth(points[f + 1].y)}`;
  }
  return d;
}
function renderMultiSeriesTooltip(a, b, title, transparent) {
  var boxWidth = measureTextWidth(title, 15, 600),
    g = Math.max(
      ...transparent.map((item) => {
        var labelWidth = measureTextWidth(item.legendLabel, 15, 500);
        item = measureTextWidth(item.text, 15, 500);
        return labelWidth + 10 + item;
      })
    );
  boxWidth = Math.max(boxWidth, g) + 28;
  g = 26 + transparent.length * 20 + 6;
  var curY = Math.max(4, b - 12 - g - 6);
  b = a - boxWidth / 2;
  var bottomY = curY + g;
  g = `<rect x="${roundToTenth(b)}" y="${roundToTenth(curY)}" width="${roundToTenth(boxWidth)}" height="${g}" rx="8" class="xychart-tip xychart-tip-bg"/>`;
  g += `<polygon points="${roundToTenth(a - 6)},${roundToTenth(bottomY)} ${roundToTenth(a + 6)},${roundToTenth(bottomY)} ${roundToTenth(a)},${roundToTenth(bottomY + 6)}" class="xychart-tip xychart-tip-ptr"/>`;
  curY = curY + 6 + 10;
  g += `<text x="${roundToTenth(a)}" y="${roundToTenth(curY)}" text-anchor="middle" font-weight="600" font-size="15" dy="0.35em" class="xychart-tip xychart-tip-text">${escapeXml(title)}</text>`;
  a = b + 14;
  title = b + boxWidth - 14;
  for (let entry of transparent) {
    curY += 20;
    g += `<text x="${roundToTenth(a)}" y="${roundToTenth(curY)}" text-anchor="start" font-size="15" font-weight="500" dy="0.35em" class="xychart-tip xychart-tip-text">${escapeXml(entry.legendLabel)}</text>`;
    g += `<text x="${roundToTenth(title)}" y="${roundToTenth(curY)}" text-anchor="end" font-size="15" font-weight="500" dy="0.35em" class="xychart-tip xychart-tip-text">${escapeXml(entry.text)}</text>`;
  }
  return g;
}
function renderXyChartTooltip(a, b, text) {
  var width = measureTextWidth(text, 15, 500) + 28;
  b = Math.max(4, b - 12 - 32 - 6);
  var bottomY = b + 32;
  return `<rect x="${roundToTenth(a - width / 2)}" y="${roundToTenth(b)}" width="${roundToTenth(width)}" height="32" rx="8" class="xychart-tip xychart-tip-bg"/><polygon points="${roundToTenth(a - 6)},${roundToTenth(bottomY)} ${roundToTenth(a + 6)},${roundToTenth(bottomY)} ${roundToTenth(a)},${roundToTenth(bottomY + 6)}" class="xychart-tip xychart-tip-ptr"/><text x="${roundToTenth(a)}" y="${roundToTenth(b + 16)}" text-anchor="middle" dy="0.35em" class="xychart-tip xychart-tip-text">${escapeXml(text)}</text>`;
}
function cwd(value) {
  return Number.isInteger(value)
    ? value.toLocaleString("en-US")
    : value.toFixed(Math.abs(value) < 10 ? 1 : 0);
}
function roundToTenth(value) {
  return String(Math.round(value * 10) / 10);
}
function escapeXml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function detectDiagramType(source) {
  source =
    source
      .split(/[\n;]/)
      .map((item) => item.trim())
      .find((item) => item.length > 0 && !item.startsWith("%%"))
      ?.toLowerCase() ?? "";
  return /^xychart(-beta)?\b/.test(source)
    ? "xychart"
    : /^pie\b/.test(source)
      ? "pie"
      : /^sequencediagram\s*$/.test(source)
        ? "sequence"
        : /^classdiagram\s*$/.test(source)
          ? "class"
          : /^erdiagram\s*$/.test(source)
            ? "er"
            : "flowchart";
}
function unescapeXmlEntities(text) {
  var entityMap = {
    "&amp;": "&",
    "&lt;": "<",
    "&gt;": ">",
    "&quot;": '"',
    "&apos;": "'",
  };
  return text.replace(/&amp;|&lt;|&gt;|&quot;|&apos;/g, (entity) => entityMap[entity] || entity);
}
function renderMermaidSVG(diagramText, options = {}) {
  diagramText = unescapeXmlEntities(diagramText);
  var colors = {
      bg: options.bg ?? "#FFFFFF",
      fg: options.fg ?? "#27272A",
      line: options.line,
      accent: options.accent,
      muted: options.muted,
      surface: options.surface,
      border: options.border,
    },
    font = options.font ?? "Inter",
    transparent = options.transparent ?? false,
    diagramType = detectDiagramType(diagramText),
    lines = diagramText
      .split("\n")
      .map((item) => item.trim())
      .filter((item) => item.length > 0 && !item.startsWith("%%"));
  switch (diagramType) {
    case "sequence":
      options = parseSequenceDiagram(lines);
      options = layoutSequenceDiagram(options);
      return renderSequenceSvg(options, colors, font, transparent);
    case "class":
      options = parseClassDiagram(lines);
      options = layoutClassDiagram(options);
      return renderClassSvg(options, colors, font, transparent);
    case "er":
      options = parseErDiagram(lines);
      options = layoutErDiagram(options);
      return renderErSvg(options, colors, font, transparent);
    case "xychart":
      diagramText = parseXYChart(lines);
      diagramText = diagramText.horizontal
        ? layoutHorizontalXYChart(diagramText)
        : layoutVerticalXYChart(diagramText);
      return renderXYChartSvg(diagramText, colors, font, transparent, options.interactive ?? false);
    case "pie":
      options = parsePieChart(lines);
      options = layoutPieChart(options);
      return renderPieSvg(options, colors, font, transparent);
    default:
      diagramText = parseMermaidGraph(diagramText);
      options = layoutFlowchart(diagramText, options);
      return renderFlowchartSvg(options, colors, font, transparent);
  }
}
export async function renderMermaid(diagramText, options = {}) {
  return renderMermaidSVG(diagramText, options);
}
export function formatMermaidError(errorMessage) {
  errorMessage = errorMessage.split("\n")[0];
  return errorMessage.startsWith("Invalid mermaid header")
    ? `${errorMessage}. Supported types: ${SUPPORTED_MERMAID_TYPES.join(", ")}.`
    : errorMessage;
}
export function preprocessMermaidCode(code) {
  code = code.trimStart();
  code = code.replace(MERMAID_FRONTMATTER_REGEX, "");
  code = code.replace(MERMAID_DIRECTIVE_REGEX, "");
  code = code.replace(TRAILING_NODE_ATTRS_REGEX, "$1");
  code = code.replace(
    STANDALONE_NODE_ATTRS_REGEX,
    (match, prefix, nodeId, attrs, suffix, offset, input) =>
      getMermaidNodeAttr(attrs, "shape") == null && getMermaidNodeAttr(attrs, "label") == null
        ? ((match = input.slice(0, offset) + input.slice(offset + match.length)),
          new RegExp(`(?<![\\w-])${nodeId}(?![\\w-])`).test(match)
            ? ""
            : `${prefix}${nodeId}${suffix}`)
        : match
  );
  code = code.replace(INLINE_NODE_ATTRS_REGEX, (inlineMatch, inlineNodeId, inlineAttrs) => {
    var shape = getMermaidNodeAttr(inlineAttrs, "shape");
    inlineAttrs = getMermaidNodeAttr(inlineAttrs, "label");
    if (shape == null && inlineAttrs == null) return inlineNodeId;
    shape = (shape ?? "rect").toLowerCase();
    inlineAttrs = (inlineAttrs ?? inlineNodeId).replace(/"/g, "'");
    var [openDelim, closeDelim] = MERMAID_SHAPE_DELIMITERS[shape] ?? ["[", "]"];
    return `${inlineNodeId}${openDelim}"${inlineAttrs}"${closeDelim}`;
  });
  code = code.replace(MERMAID_BACKTICK_STRING_REGEX, '"$1"');
  code = code.replace(regExp4, (entity) => MERMAID_HTML_ENTITIES[entity] ?? entity);
  code = code.replace(DECIMAL_HTML_ENTITY_REGEX, (decMatch, decCodePoint) => {
    decCodePoint = Number(decCodePoint);
    return decCodePoint > 127 && decCodePoint <= 1114111
      ? String.fromCodePoint(decCodePoint)
      : decMatch;
  });
  code = code.replace(HEX_HTML_ENTITY_REGEX, (hexMatch, hexCodePoint) => {
    hexCodePoint = Number(`0x${hexCodePoint}`);
    return hexCodePoint > 127 && hexCodePoint <= 1114111
      ? String.fromCodePoint(hexCodePoint)
      : hexMatch;
  });
  return code.trim();
}
function getMermaidNodeAttr(attrString, attrName) {
  for (let match of attrString.matchAll(MERMAID_NODE_ATTR_REGEX))
    if (match[1].toLowerCase() === attrName) return (match[2] ?? match[3] ?? match[4] ?? "").trim();
}
export function encodeSvgDataUrl(svg) {
  svg = new TextEncoder().encode(svg);
  var binaryString = "";
  for (let offset = 0; offset < svg.length; offset += 32768)
    binaryString += String.fromCharCode(...svg.subarray(offset, offset + 32768));
  return `data:image/svg+xml;base64,${btoa(binaryString)}`;
}
function isPostMessageRpc(message) {
  return (
    message != null &&
    typeof message === "object" &&
    "type" in message &&
    message.type === "postmessage-rpc"
  );
}
export function createPostMessageRpcBridge(router, b) {
  var client = createClient(ExtensionApiService, new PostMessageTransport2(router, b));
  router = new PostMessageRpcRouter(router, b);
  return {
    client: client,
    router: router,
  };
}
function throwInvalidUtf8() {
  throw Error("Invalid UTF8");
}
function appendCodeUnitsToString(str, codeUnits) {
  codeUnits = String.fromCharCode.apply(null, codeUnits);
  return str == null ? codeUnits : str + codeUnits;
}
function googThrowException(error) {
  googGlobal.setTimeout(() => {
    throw error;
  }, 0);
}
function stringContains(str, substr) {
  return str.indexOf(substr) != -1;
}
function getUserAgentString() {
  var nav = googGlobal.navigator;
  return nav && (nav = nav.userAgent) ? nav : "";
}
function matchUserAgent(substr) {
  return stringContains(getUserAgentString(), substr);
}
function isFirefoxUserAgent() {
  return matchUserAgent("Firefox") || matchUserAgent("FxiOS");
}
function isChromeUserAgent() {
  return (
    ((matchUserAgent("Chrome") || matchUserAgent("CriOS")) && !matchUserAgent("Edge")) ||
    matchUserAgent("Silk")
  );
}
function isIphoneUserAgent() {
  return matchUserAgent("iPhone") && !matchUserAgent("iPod") && !matchUserAgent("iPad");
}
function isIosUserAgent() {
  if (!(isIphoneUserAgent() || matchUserAgent("iPad"))) {
    matchUserAgent("iPod");
  }
}
function encodeByteArray(bytes) {
  var byteToCharMap;
  if (byteToCharMap === undefined) {
    byteToCharMap = 0;
  }
  initBase64LookupMaps();
  byteToCharMap = base64ByteToCharMaps[byteToCharMap];
  for (
    var output = Array(Math.floor(bytes.length / 3)),
      paddingChar = byteToCharMap[64] || "",
      f = 0,
      outIndex = 0;
    f < bytes.length - 2;
    f += 3
  ) {
    var byte1 = bytes[f],
      byte2 = bytes[f + 1],
      byte3 = bytes[f + 2],
      char1 = byteToCharMap[byte1 >> 2];
    byte1 = byteToCharMap[((byte1 & 3) << 4) | (byte2 >> 4)];
    byte2 = byteToCharMap[((byte2 & 15) << 2) | (byte3 >> 6)];
    byte3 = byteToCharMap[byte3 & 63];
    output[outIndex++] = char1 + byte1 + byte2 + byte3;
  }
  char1 = 0;
  byte3 = paddingChar;
  switch (bytes.length - f) {
    case 2:
      char1 = bytes[f + 1];
      byte3 = byteToCharMap[(char1 & 15) << 2] || paddingChar;
    case 1:
      bytes = bytes[f];
      output[outIndex] =
        byteToCharMap[bytes >> 2] +
        byteToCharMap[((bytes & 3) << 4) | (char1 >> 4)] +
        byte3 +
        paddingChar;
  }
  return output.join("");
}
function decodeStringToByteArray(base64Str) {
  var bytes = [];
  decodeBase64WithCallback(base64Str, function (byteVal) {
    bytes.push(byteVal);
  });
  return bytes;
}
function decodeBase64ToUint8ArrayFallback(base64Str) {
  var length = base64Str.length,
    byteLength = (length * 3) / 4;
  if (byteLength % 3) {
    byteLength = Math.floor(byteLength);
  } else {
    if (stringContains("=.", base64Str[length - 1])) {
      byteLength = stringContains("=.", base64Str[length - 2]) ? byteLength - 2 : byteLength - 1;
    }
  }
  var uint8Array = new Uint8Array(byteLength),
    outIndex = 0;
  decodeBase64WithCallback(base64Str, function (byteVal) {
    uint8Array[outIndex++] = byteVal;
  });
  return outIndex !== byteLength ? uint8Array.subarray(0, outIndex) : uint8Array;
}
function decodeBase64WithCallback(input, pushByte) {
  function readSextet(fallback) {
    for (; index < input.length;) {
      let ch = input.charAt(index++),
        mapped = base64CharToByteMap[ch];
      if (mapped != null) return mapped;
      if (!/^[\s\xa0]*$/.test(ch)) throw Error("Unknown base64 encoding at char: " + ch);
    }
    return fallback;
  }
  initBase64LookupMaps();
  for (var index = 0; ;) {
    let sextet1 = readSextet(-1),
      sextet2 = readSextet(0),
      sextet3 = readSextet(64),
      sextet4 = readSextet(64);
    if (sextet4 === 64 && sextet1 === -1) break;
    pushByte((sextet1 << 2) | (sextet2 >> 4));
    if (sextet3 != 64) {
      pushByte(((sextet2 << 4) & 240) | (sextet3 >> 2));
      if (sextet4 != 64) {
        pushByte(((sextet3 << 6) & 192) | sextet4);
      }
    }
  }
}
function initBase64LookupMaps() {
  if (!base64CharToByteMap) {
    base64CharToByteMap = {};
    var baseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),
      variants = ["+/=", "+/", "-_=", "-_.", "-_"];
    for (let variantIndex = 0; variantIndex < 5; variantIndex++) {
      let alphabet = baseChars.concat(variants[variantIndex].split(""));
      base64ByteToCharMaps[variantIndex] = alphabet;
      for (let charIndex = 0; charIndex < alphabet.length; charIndex++) {
        let ch = alphabet[charIndex];
        if (base64CharToByteMap[ch] === undefined) {
          base64CharToByteMap[ch] = charIndex;
        }
      }
    }
  }
}
function websafeBase64CharToStandard(ch) {
  return WEBSAFE_BASE64_DECODE_MAP[ch] || "";
}
function decodeStringToUint8Array(base64Str) {
  if (!canUseNativeBase64) return decodeBase64ToUint8ArrayFallback(base64Str);
  base64Str = WEBSAFE_BASE64_CHAR_RE.test(base64Str)
    ? base64Str.replace(WEBSAFE_BASE64_CHAR_RE, websafeBase64CharToStandard)
    : base64Str;
  base64Str = atob(base64Str);
  var uint8Array = new Uint8Array(base64Str.length);
  for (let c = 0; c < base64Str.length; c++) uint8Array[c] = base64Str.charCodeAt(c);
  return uint8Array;
}
function emptyByteString() {
  return (cachedEmptyByteString ||= new ByteString(null, byteStringInternalToken));
}
function getByteStringBytes(byteString) {
  assertByteStringInternal(byteStringInternalToken);
  var JSC$20688_value_ = byteString.JSC$20688_value_;
  if (!(
    JSC$20688_value_ == null ||
    (hasUint8Array && JSC$20688_value_ != null && JSC$20688_value_ instanceof Uint8Array)
  )) {
    if (typeof JSC$20688_value_ === "string") {
      JSC$20688_value_ = decodeStringToUint8Array(JSC$20688_value_);
    } else {
      googTypeOf(JSC$20688_value_);
      JSC$20688_value_ = null;
    }
  }
  return JSC$20688_value_ == null
    ? JSC$20688_value_
    : (byteString.JSC$20688_value_ = JSC$20688_value_);
}
function assertByteStringInternal(token) {
  if (token !== byteStringInternalToken) throw Error("illegal external caller");
}
function createJspbTypeError(message) {
  message = Error(message);
  setErrorSeverity(message, "warning");
  return message;
}
function reportJspbIncident(incidentKey, maxCount) {
  if (incidentKey != null) {
    var counts = (jspbIncidentCounts ??= {});
    var count = counts[incidentKey] || 0;
    if (!(count >= maxCount)) {
      counts[incidentKey] = count + 1;
      incidentKey = Error();
      setErrorSeverity(incidentKey, "incident");
      googThrowException(incidentKey);
    }
  }
}
function supportsBigInt() {
  return typeof BigInt === "function";
}
function createJspbSymbol(description, fallbackKey, useGlobalRegistry = false) {
  return typeof Symbol === "function" && typeof Symbol() === "symbol"
    ? useGlobalRegistry && Symbol.for && description
      ? Symbol.for(description)
      : description != null
        ? Symbol(description)
        : Symbol()
    : fallbackKey;
}
function addJspbArrayStateFlag(arr, flag) {
  if (!(hasNativeSymbol || jspbArrayStateKey in arr)) {
    defineProperties(arr, jspbArrayStatePropertyDesc);
  }
  arr[jspbArrayStateKey] |= flag;
}
function setJspbArrayState(arr, state) {
  if (!(hasNativeSymbol || jspbArrayStateKey in arr)) {
    defineProperties(arr, jspbArrayStatePropertyDesc);
  }
  arr[jspbArrayStateKey] = state;
}
function markJspbArrayImmutable(arr) {
  addJspbArrayStateFlag(arr, 34);
  return arr;
}
function markJspbMapArray(arr) {
  addJspbArrayStateFlag(arr, 8192);
  return arr;
}
function markJspbArrayConstructed(arr) {
  addJspbArrayStateFlag(arr, 32);
  return arr;
}
function inheritJspbRepeatedState(state, parentState) {
  if (2 & parentState) {
    state |= 2;
  }
  return state | 1;
}
function isJspbMessage(value) {
  return value != null && value[jspbMessageMarkerKey] === JSPB_MESSAGE_MARKER;
}
function isMessageImmutable(message, state) {
  return state === undefined
    ? message.copyOnWrite !== copyOnWrite &&
        !!(
          2 &
          (message.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows[jspbArrayStateKey] | 0)
        )
    : !!(2 & state) && message.copyOnWrite !== copyOnWrite;
}
function coerceToByteString(value, lenient) {
  if (value != null)
    if (typeof value === "string")
      value = value ? new ByteString(value, byteStringInternalToken) : emptyByteString();
    else if (!(value instanceof ByteString))
      if (hasUint8Array && value != null && value instanceof Uint8Array)
        value = value.length
          ? new ByteString(new Uint8Array(value), byteStringInternalToken)
          : emptyByteString();
      else {
        if (!lenient) throw Error();
        value = undefined;
      }
  return value;
}
function forEachJspbField(backingArray, state, callback) {
  var indexOffset = state & 128 ? 0 : -1,
    length = backingArray.length,
    hasExtensionObj;
  if ((hasExtensionObj = !!length)) {
    hasExtensionObj = backingArray[length - 1];
    hasExtensionObj =
      hasExtensionObj != null &&
      typeof hasExtensionObj === "object" &&
      hasExtensionObj.constructor === Object;
  }
  var endIndex = length + (hasExtensionObj ? -1 : 0);
  for (state = state & 128 ? 1 : 0; state < endIndex; state++)
    callback(state - indexOffset, backingArray[state]);
  if (hasExtensionObj) {
    backingArray = backingArray[length - 1];
    for (let key in backingArray) {
      if (!isNaN(key)) callback(+key, backingArray[key]);
    }
  }
}
function getJspbIndexPivot(state) {
  return state & 128 ? JSPB_INDEX_PIVOT_SENTINEL : undefined;
}
function markTypeGuard(guard) {
  guard.isGuard_doNotManuallySetPrettyPlease = true;
  return guard;
}
function toJspbInt64(value) {
  var checkedValue = value;
  if (isStringGuard(checkedValue)) {
    if (!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(checkedValue)) throw Error(String(checkedValue));
  } else if (isNumberGuard(checkedValue) && !Number.isSafeInteger(checkedValue))
    throw Error(String(checkedValue));
  return hasNativeBigInt
    ? BigInt(value)
    : (value = isBooleanGuard(value)
        ? value
          ? "1"
          : "0"
        : isStringGuard(value)
          ? value.trim() || "0"
          : String(value));
}
function isDecimalMagnitudeLte(value, rhs) {
  if (value.length > rhs.length) return false;
  if (value.length < rhs.length || value === rhs) return true;
  for (let c = 0; c < value.length; c++) {
    let leftChar = value[c],
      rightChar = rhs[c];
    if (leftChar > rightChar) return false;
    if (leftChar < rightChar) return true;
  }
}
function splitUint64(value) {
  var lowBits = value >>> 0;
  split64Low = lowBits;
  split64High = ((value - lowBits) / 4294967296) >>> 0;
}
function splitSignedInt64(value) {
  if (value < 0) {
    splitUint64(0 - value);
    let [lowBits, highBits] = negateSplitInt64(split64Low, split64High);
    split64Low = lowBits >>> 0;
    split64High = highBits >>> 0;
  } else splitUint64(value);
}
function joinUint64(lowBits, highBits) {
  highBits >>>= 0;
  lowBits >>>= 0;
  if (highBits <= 2097151) var result = "" + (4294967296 * highBits + lowBits);
  else if (supportsBigInt()) result = "" + ((BigInt(highBits) << BigInt(32)) | BigInt(lowBits));
  else {
    result = ((lowBits >>> 24) | (highBits << 8)) & 16777215;
    highBits = (highBits >> 16) & 65535;
    lowBits = (lowBits & 16777215) + result * 6777216 + highBits * 6710656;
    result += highBits * 8147497;
    highBits *= 2;
    if (lowBits >= 1e7) {
      result += (lowBits / 1e7) >>> 0;
      lowBits %= 1e7;
    }
    if (result >= 1e7) {
      highBits += (result / 1e7) >>> 0;
      result %= 1e7;
    }
    result = highBits + padSevenDecimalDigits(result) + padSevenDecimalDigits(lowBits);
  }
  return result;
}
function padSevenDecimalDigits(value) {
  value = String(value);
  return "0000000".slice(value.length) + value;
}
function joinInt64(split64Low, split64High) {
  if (split64High & 2147483648) {
    if (supportsBigInt())
      split64Low = "" + ((BigInt(split64High | 0) << BigInt(32)) | BigInt(split64Low >>> 0));
    else {
      let [lowBits, highBits] = negateSplitInt64(split64Low, split64High);
      split64Low = "-" + joinUint64(lowBits, highBits);
    }
  } else split64Low = joinUint64(split64Low, split64High);
  return split64Low;
}
function splitDecimalInt64(decimalStr) {
  if (decimalStr.length < 16) splitSignedInt64(Number(decimalStr));
  else if (supportsBigInt()) {
    decimalStr = BigInt(decimalStr);
    split64Low = Number(decimalStr & BigInt(4294967295)) >>> 0;
    split64High = Number((decimalStr >> BigInt(32)) & BigInt(4294967295));
  } else {
    let isNegative = +(decimalStr[0] === "-");
    split64High = split64Low = 0;
    let length = decimalStr.length;
    for (
      let chunkStart = 0 + isNegative, chunkEnd = ((length - isNegative) % 6) + isNegative;
      chunkEnd <= length;
      chunkStart = chunkEnd, chunkEnd += 6
    ) {
      let chunkValue = Number(decimalStr.slice(chunkStart, chunkEnd));
      split64High *= 1e6;
      split64Low = split64Low * 1e6 + chunkValue;
      if (split64Low >= 4294967296) {
        split64High += Math.trunc(split64Low / 4294967296);
        split64High >>>= 0;
        split64Low >>>= 0;
      }
    }
    if (isNegative) {
      let [lowBits, highBits] = negateSplitInt64(split64Low, split64High);
      split64Low = lowBits;
      split64High = highBits;
    }
  }
}
function negateSplitInt64(split64Low, split64High) {
  split64High = ~split64High;
  if (split64Low) {
    split64Low = ~split64Low + 1;
  } else {
    split64High += 1;
  }
  return [split64Low, split64High];
}
function cloneArray(arr) {
  return Array.prototype.slice.call(arr);
}
function assertJspbBoolean(value) {
  if (typeof value !== "boolean")
    throw Error(`Expected boolean but got ${googTypeOf(value)}: ${value}`);
  return value;
}
export function coerceJspbBoolean(value) {
  if (value == null || typeof value === "boolean") return value;
  if (typeof value === "number") return !!value;
}
function isValidJspbInt64(value) {
  switch (typeof value) {
    case "bigint":
      return true;
    case "number":
      return isFiniteNumber2(value);
    case "string":
      return NUMERIC_STRING_REGEX2.test(value);
    default:
      return false;
  }
}
function assertJspbEnum(value) {
  if (!isFiniteNumber2(value)) throw createJspbTypeError("enum");
  return value | 0;
}
export function coerceJspbInt32(value) {
  return value == null ? value : isFiniteNumber2(value) ? value | 0 : undefined;
}
function parseJspbInt32(value) {
  if (value == null) return value;
  if (typeof value === "string" && value) value = +value;
  else if (typeof value !== "number") return;
  return isFiniteNumber2(value) ? value | 0 : undefined;
}
function assertJspbUint32(value) {
  if (typeof value !== "number") throw createJspbTypeError("uint32");
  if (!isFiniteNumber2(value)) throw createJspbTypeError("uint32");
  return value >>> 0;
}
function parseJspbUint32(value) {
  if (value == null) return value;
  if (typeof value === "string" && value) value = +value;
  else if (typeof value !== "number") return;
  return isFiniteNumber2(value) ? value >>> 0 : undefined;
}
function normalizeInt64String(decimalStr) {
  var length = decimalStr.length;
  if (
    decimalStr[0] === "-"
      ? length < 20 || (length === 20 && decimalStr <= "-9223372036854775808")
      : length < 19 || (length === 19 && decimalStr <= "9223372036854775807")
  )
    return decimalStr;
  splitDecimalInt64(decimalStr);
  return joinInt64(split64Low, split64High);
}
function stringToJspbInt64(str) {
  var num = trunc(Number(str));
  if (isSafeInteger(num)) return toJspbInt64(num);
  num = str.indexOf(".");
  if (num !== -1) {
    str = str.substring(0, num);
  }
  return supportsBigInt()
    ? toJspbInt64(bigIntAsIntN(64, BigInt(str)))
    : toJspbInt64(normalizeInt64String(str));
}
function numberToJspbInt64(value) {
  if (!isSafeInteger(value)) {
    value = trunc(value);
    if (isSafeInteger(value)) {
      value = String(value);
    } else {
      splitSignedInt64(value);
      value = joinInt64(split64Low, split64High);
    }
  }
  return toJspbInt64(value);
}
function coerceJspbInt64(value) {
  var valueType = typeof value;
  if (value == null) return value;
  if (valueType === "bigint") return toJspbInt64(bigIntAsIntN(64, value));
  if (isValidJspbInt64(value))
    return valueType === "string" ? stringToJspbInt64(value) : numberToJspbInt64(value);
}
function normalizeJspbInt64(value) {
  if (value == null) return value;
  var valueType = typeof value;
  if (valueType === "bigint") return toJspbInt64(bigIntAsIntN(64, value));
  if (isValidJspbInt64(value)) {
    if (valueType === "string") {
      a: {
        valueType = trunc(Number(value));
        if (isSafeInteger(valueType)) {
          value = String(valueType);
          break a;
        }
        valueType = value.indexOf(".");
        if (valueType !== -1) {
          value = value.substring(0, valueType);
        }
        value = normalizeInt64String(value);
      }
      return value;
    }
    if (valueType === "number") {
      value = trunc(value);
      if (!isSafeInteger(value)) {
        splitSignedInt64(value);
        valueType = split64Low;
        var highBits = split64High;
        if ((value = highBits & 2147483648)) {
          valueType = (~valueType + 1) >>> 0;
          highBits = ~highBits >>> 0;
          if (valueType == 0) highBits = (highBits + 1) >>> 0;
        }
        let magnitude = highBits * 4294967296 + (valueType >>> 0);
        valueType = Number.isSafeInteger(magnitude) ? magnitude : joinUint64(valueType, highBits);
        value =
          typeof valueType === "number"
            ? value
              ? -valueType
              : valueType
            : value
              ? "-" + valueType
              : valueType;
      }
      return value;
    }
  }
}
function assertJspbString(value) {
  if (typeof value !== "string") throw Error();
  return value;
}
function asJspbString(value) {
  return value == null || typeof value === "string" ? value : undefined;
}
function wrapJspbMessage(value, messageCtor, createIfMissing, parentState) {
  if (isJspbMessage(value)) return value;
  if (!Array.isArray(value))
    return createIfMissing
      ? parentState & 2
        ? messageCtor[jspbDefaultInstanceKey] ||
          (messageCtor[jspbDefaultInstanceKey] = createDefaultJspbInstance(messageCtor))
        : new messageCtor()
      : undefined;
  createIfMissing = value[jspbArrayStateKey] | 0;
  parentState = createIfMissing | (parentState & 32) | (parentState & 2);
  if (parentState !== createIfMissing) {
    setJspbArrayState(value, parentState);
  }
  return new messageCtor(value);
}
function createDefaultJspbInstance(messageCtor) {
  messageCtor = new messageCtor();
  markJspbArrayImmutable(messageCtor.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows);
  return messageCtor;
}
function coerceJspbStringMapValue(value, strict, useDefault) {
  return strict ? assertJspbString(value) : (asJspbString(value) ?? (useDefault ? "" : undefined));
}
function defaultJspbPivotSelector(defaultPivot) {
  return defaultPivot;
}
function passthroughJspbValue(value) {
  return value;
}
function assertJspbMapMutable(map) {
  if (map.arrayState & 2) throw Error("Cannot mutate an immutable Map");
}
function mapValueToJspbMessage(value, b, createIfMissing, messageCtor, ensureMutable, parentState) {
  value = wrapJspbMessage(value, messageCtor, createIfMissing, parentState);
  if (ensureMutable) {
    value = toMutableJspbMessage(value);
  }
  return value;
}
function getJspbMapEntryPair(key) {
  return [key, this.get(key)];
}
function getEmptyJspbMap() {
  return (cachedEmptyJspbMap ||= new JspbMap(
    markJspbArrayImmutable([]),
    undefined,
    undefined,
    undefined,
    JSPB_MAP_INTERNAL_TOKEN
  ));
}
function getJspbUnknownFields(backingArray) {
  var unknownFieldsKey = Ca(jspbUnknownFieldsKey);
  return unknownFieldsKey ? backingArray[unknownFieldsKey] : undefined;
}
function forEachNumericKey(obj, callback) {
  for (let key in obj) {
    if (!isNaN(key)) callback(obj, +key, obj[key]);
  }
}
function cloneJspbUnknownFields(unknownFields) {
  var jspbUnknownFields = new JspbUnknownFields();
  forEachNumericKey(unknownFields, (sourceObj, fieldNumber, values) => {
    jspbUnknownFields[fieldNumber] = cloneArray(values);
  });
  jspbUnknownFields.reviveUnknownFields = unknownFields.reviveUnknownFields;
  return jspbUnknownFields;
}
function reportLargeUnknownFieldTag(unknownFields, fieldNumber) {
  if (!(fieldNumber < 100)) {
    reportJspbIncident(jspbUnknownSerializeKey, 1);
  }
}
function mapJspbBackingArray(backingArray, state, serializeJspbValue, immutable) {
  var isCloning = immutable !== undefined;
  immutable = !!immutable;
  var result = Ca(jspbUnknownFieldsKey),
    pivot;
  if (!isCloning && hasNativeSymbol && result && (pivot = backingArray[result])) {
    forEachNumericKey(pivot, reportLargeUnknownFieldTag);
  }
  result = [];
  var arrayLength = backingArray.length;
  pivot = 4294967295;
  var pushExtensionObj = false,
    isMessageArray = !!(state & 64),
    indexOffset = isMessageArray ? (state & 128 ? 0 : -1) : undefined;
  if (!(state & 1)) {
    var extensionObj = arrayLength && backingArray[arrayLength - 1];
    if (
      extensionObj != null &&
      typeof extensionObj === "object" &&
      extensionObj.constructor === Object
    ) {
      arrayLength--;
      pivot = arrayLength;
    } else {
      extensionObj = undefined;
    }
    if (!(!isMessageArray || state & 128 || isCloning)) {
      pushExtensionObj = true;
      pivot =
        (currentJspbPivotSelector ?? defaultJspbPivotSelector)(
          pivot - indexOffset,
          indexOffset,
          backingArray,
          extensionObj,
          undefined
        ) + indexOffset;
    }
  }
  state = undefined;
  for (var q = 0; q < arrayLength; q++) {
    let item = backingArray[q];
    if (item != null && (item = serializeJspbValue(item, immutable)) != null)
      if (isMessageArray && q >= pivot) {
        let fieldNumber = q - indexOffset;
        (state ??= {})[fieldNumber] = item;
      } else result[q] = item;
  }
  if (extensionObj)
    for (let extKey in extensionObj) {
      arrayLength = extensionObj[extKey];
      if (arrayLength == null || (arrayLength = serializeJspbValue(arrayLength, immutable)) == null)
        continue;
      q = +extKey;
      let targetIndex;
      if (isMessageArray && !Number.isNaN(q) && (targetIndex = q + indexOffset) < pivot) {
        result[targetIndex] = arrayLength;
      } else {
        (state ??= {})[extKey] = arrayLength;
      }
    }
  if (state) {
    if (pushExtensionObj) {
      result.push(state);
    } else {
      result[pivot] = state;
    }
  }
  if (
    isCloning &&
    (serializeJspbValue = Ca(jspbUnknownFieldsKey)) &&
    (backingArray = getJspbUnknownFields(backingArray)) &&
    backingArray instanceof JspbUnknownFields
  ) {
    result[serializeJspbValue] = cloneJspbUnknownFields(backingArray);
  }
  return result;
}
function serializeJspbMapEntry(entry) {
  entry[0] = serializeJspbValue(entry[0]);
  entry[1] = serializeJspbValue(entry[1]);
  return entry;
}
function serializeJspbValue(value) {
  switch (typeof value) {
    case "number":
      return Number.isFinite(value) ? value : "" + value;
    case "bigint":
      return isSafeInt64(value) ? Number(value) : "" + value;
    case "boolean":
      return value ? 1 : 0;
    case "object":
      if (Array.isArray(value)) {
        var JSC$20688_value_2 = value[jspbArrayStateKey] | 0;
        return value.length === 0 && JSC$20688_value_2 & 1
          ? undefined
          : mapJspbBackingArray(value, JSC$20688_value_2, serializeJspbValue);
      }
      if (isJspbMessage(value)) return serializeJspbMessage(value);
      if (value instanceof ByteString) {
        let JSC$20688_value_ = value.JSC$20688_value_;
        if (JSC$20688_value_ == null) value = "";
        else if (typeof JSC$20688_value_ === "string") value = JSC$20688_value_;
        else {
          if (canUseNativeBase64) {
            JSC$20688_value_2 = "";
            for (var offset = 0, chunkLimit = JSC$20688_value_.length - 10240; offset < chunkLimit;)
              JSC$20688_value_2 += String.fromCharCode.apply(
                null,
                JSC$20688_value_.subarray(offset, (offset += 10240))
              );
            JSC$20688_value_2 += String.fromCharCode.apply(
              null,
              offset ? JSC$20688_value_.subarray(offset) : JSC$20688_value_
            );
            JSC$20688_value_2 = btoa(JSC$20688_value_2);
          } else JSC$20688_value_2 = encodeByteArray(JSC$20688_value_);
          value = value.JSC$20688_value_ = JSC$20688_value_2;
        }
        return value;
      }
      if (value instanceof JspbMap) {
        value = value.size !== 0 ? value.toArrayInternalUnsorted(serializeJspbMapEntry) : undefined;
        return value;
      }
      return;
  }
  return value;
}
function serializeJspbWithPivot(message, pivotSelector) {
  if (pivotSelector) {
    currentJspbPivotSelector =
      pivotSelector == null ||
      pivotSelector === defaultJspbPivotSelector ||
      pivotSelector[jspbPivotSelectorSymbol] !== JSPB_PIVOT_SELECTOR_MARKER
        ? defaultJspbPivotSelector
        : pivotSelector;
    try {
      return serializeJspbMessage(message);
    } finally {
      currentJspbPivotSelector = undefined;
    }
  }
  return serializeJspbMessage(message);
}
function serializeJspbMessage(message) {
  message = message.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows;
  return mapJspbBackingArray(message, message[jspbArrayStateKey] | 0, serializeJspbValue);
}
function parseJspbMessageMetadata(metadata) {
  switch (typeof metadata) {
    case "boolean":
      return (cachedJspbBoolMetadata ||= [0, undefined, true]);
    case "number":
      return metadata > 0
        ? undefined
        : metadata === 0
          ? (cachedJspbDefaultMetadata ||= [0, undefined])
          : [-metadata, undefined];
    case "string":
      return [0, metadata];
    case "object":
      return metadata;
  }
}
function initJspbMessageArray(backingArray, metadata) {
  return normalizeJspbBackingArray(backingArray, metadata[0], metadata[1]);
}
function normalizeJspbBackingArray(backingArray, pivot, messageId, extraFlags = 0) {
  if (backingArray == null) {
    var state = 32;
    if (messageId) {
      backingArray = [messageId];
      state |= 128;
    } else {
      backingArray = [];
    }
    if (pivot) {
      state = (state & -16760833) | ((pivot & 1023) << 14);
    }
  } else {
    if (!Array.isArray(backingArray)) throw Error("narr");
    state = backingArray[jspbArrayStateKey] | 0;
    if (strictJspbArrayChecks && 1 & state) throw Error("rfarr");
    if (2048 & state && !(2 & state)) {
      reportJspbCowArrayError();
    }
    if (state & 256) throw Error("farr");
    if (state & 64) {
      if ((state | extraFlags) !== state) setJspbArrayState(backingArray, state | extraFlags);
      return backingArray;
    }
    if (messageId && ((state |= 128), messageId !== backingArray[0])) throw Error("mid");
    a: {
      messageId = backingArray;
      state |= 64;
      var arrayLength = messageId.length;
      if (arrayLength) {
        var lastIndex = arrayLength - 1;
        let extensionObj = messageId[lastIndex];
        if (
          extensionObj != null &&
          typeof extensionObj === "object" &&
          extensionObj.constructor === Object
        ) {
          pivot = state & 128 ? 0 : -1;
          lastIndex -= pivot;
          if (lastIndex >= 1024) throw Error("pvtlmt");
          for (var extKey in extensionObj) {
            arrayLength = +extKey;
            if (arrayLength < lastIndex) {
              messageId[arrayLength + pivot] = extensionObj[extKey];
              delete extensionObj[extKey];
            }
          }
          state = (state & -16760833) | ((lastIndex & 1023) << 14);
          break a;
        }
      }
      if (pivot) {
        extKey = Math.max(pivot, arrayLength - (state & 128 ? 0 : -1));
        if (extKey > 1024) throw Error("spvt");
        state = (state & -16760833) | ((extKey & 1023) << 14);
      }
    }
  }
  setJspbArrayState(backingArray, state | 64 | extraFlags);
  return backingArray;
}
function reportJspbCowArrayError() {
  if (strictJspbArrayChecks) throw Error("carr");
  reportJspbIncident(jspbArrayCheckIncidentKey, 5);
}
function cloneJspbFieldValue(value, immutable) {
  if (typeof value !== "object") return value;
  if (Array.isArray(value)) {
    var state = value[jspbArrayStateKey] | 0;
    return value.length === 0 && state & 1
      ? undefined
      : freezeOrCloneJspbArray(value, state, immutable);
  }
  if (isJspbMessage(value)) return freezeOrCloneJspbMessage(value);
  if (value instanceof JspbMap) {
    immutable = value.arrayState;
    if (immutable & 2) return value;
    if (!value.size) return;
    state = markJspbArrayImmutable(value.toArrayInternalUnsorted());
    if (value.valueCtor)
      for (value = 0; value < state.length; value++) {
        let entry = state[value],
          entryValue = entry[1];
        if (entryValue == null || typeof entryValue !== "object") {
          entryValue = undefined;
        } else {
          if (isJspbMessage(entryValue)) {
            entryValue = freezeOrCloneJspbMessage(entryValue);
          } else {
            if (Array.isArray(entryValue)) {
              entryValue = freezeOrCloneJspbArray(
                entryValue,
                entryValue[jspbArrayStateKey] | 0,
                !!(immutable & 32)
              );
            } else {
              entryValue = undefined;
            }
          }
        }
        entry[1] = entryValue;
      }
    return state;
  }
  if (value instanceof ByteString) return value;
}
function freezeOrCloneJspbArray(arr, state, canShare) {
  if (state & 2) return arr;
  if (!canShare || 4096 & state || 16 & state) {
    arr = cloneJspbArray(arr, state, false, canShare && !(state & 16));
  } else {
    addJspbArrayStateFlag(arr, 34);
    if (state & 4) {
      Object.freeze(arr);
    }
  }
  return arr;
}
function cloneJspbWithArray(
  message,
  internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
  isCopyOnWrite
) {
  message = new message.constructor(internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows);
  if (isCopyOnWrite) {
    message.copyOnWrite = copyOnWrite;
  }
  message.noLegacyNull = copyOnWrite;
  return message;
}
function freezeOrCloneJspbMessage(message) {
  var internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows =
      message.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
    state = internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows[jspbArrayStateKey] | 0;
  return isMessageImmutable(message, state)
    ? message
    : prepareJspbArrayForCow(message, internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows, state)
      ? cloneJspbWithArray(message, internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows)
      : cloneJspbArray(internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows, state);
}
function cloneJspbArray(backingArray, state, makeImmutable, canShare) {
  canShare ??= !!(34 & state);
  backingArray = mapJspbBackingArray(backingArray, state, cloneJspbFieldValue, canShare);
  canShare = 32;
  if (makeImmutable) {
    canShare |= 2;
  }
  state = (state & 16769217) | canShare;
  setJspbArrayState(backingArray, state);
  return backingArray;
}
function toMutableJspbMessage(message) {
  var internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows =
      message.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
    state = internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows[jspbArrayStateKey] | 0;
  return isMessageImmutable(message, state)
    ? prepareJspbArrayForCow(message, internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows, state)
      ? cloneJspbWithArray(message, internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows, true)
      : new message.constructor(
          cloneJspbArray(internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows, state, false)
        )
    : message;
}
function materializeJspbCopyOnWrite(message) {
  if (message.copyOnWrite !== copyOnWrite) return false;
  var internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows =
    message.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows;
  internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows = cloneJspbArray(
    internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
    internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows[jspbArrayStateKey] | 0
  );
  addJspbArrayStateFlag(internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows, 2048);
  message.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows =
    internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows;
  message.copyOnWrite = undefined;
  message.noLegacyNull = undefined;
  return true;
}
function ensureJspbMutable(message) {
  if (
    !materializeJspbCopyOnWrite(message) &&
    isMessageImmutable(
      message,
      message.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows[jspbArrayStateKey] | 0
    )
  )
    throw Error();
}
function markJspbArrayHasMutableChild(
  internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
  state
) {
  if (state === undefined) {
    state = internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows[jspbArrayStateKey] | 0;
  }
  if (state & 32 && !(state & 4096)) {
    setJspbArrayState(internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows, state | 4096);
  }
}
function prepareJspbArrayForCow(
  message,
  internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
  state
) {
  return state & 2
    ? true
    : state & 32 && !(state & 4096)
      ? (setJspbArrayState(internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows, state | 2),
        (message.copyOnWrite = copyOnWrite),
        true)
      : false;
}
export function getJspbField(message, fieldNumber, indexPivot, allowNull, coerceJspbInt64) {
  fieldNumber = getJspbArrayField(
    message.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
    fieldNumber,
    indexPivot,
    coerceJspbInt64
  );
  if (fieldNumber !== null || (allowNull && message.noLegacyNull !== copyOnWrite))
    return fieldNumber;
}
function getJspbArrayFieldMapped(backingArray, fieldNumber, converter) {
  return getJspbArrayField(backingArray, fieldNumber, undefined, converter);
}
function getJspbArrayField(backingArray, fieldNumber, indexPivot, converter) {
  if (fieldNumber === -1) return null;
  var arrayIndex = fieldNumber + (indexPivot ? 0 : -1),
    lastIndex = backingArray.length - 1;
  if (!(lastIndex < 1 + (indexPivot ? 0 : -1))) {
    if (arrayIndex >= lastIndex) {
      var lastItem = backingArray[lastIndex];
      if (lastItem != null && typeof lastItem === "object" && lastItem.constructor === Object) {
        indexPivot = lastItem[fieldNumber];
        var isExtension = true;
      } else if (arrayIndex === lastIndex) indexPivot = lastItem;
      else return;
    } else indexPivot = backingArray[arrayIndex];
    if (converter && indexPivot != null) {
      converter = converter(indexPivot);
      if (converter == null) return converter;
      if (!Object.is(converter, indexPivot)) {
        if (isExtension) lastItem[fieldNumber] = converter;
        else backingArray[arrayIndex] = converter;
        return converter;
      }
    }
    return indexPivot;
  }
}
function setJspbField(message, fieldNumber, value) {
  ensureJspbMutable(message);
  var internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows =
    message.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows;
  setJspbArrayField(
    internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
    internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows[jspbArrayStateKey] | 0,
    fieldNumber,
    value
  );
  return message;
}
function setJspbArrayField(backingArray, state, fieldNumber, value, indexPivot) {
  var arrayIndex = fieldNumber + (indexPivot ? 0 : -1),
    lastIndex = backingArray.length - 1;
  if (lastIndex >= 1 + (indexPivot ? 0 : -1) && arrayIndex >= lastIndex) {
    let extensionObj = backingArray[lastIndex];
    if (
      extensionObj != null &&
      typeof extensionObj === "object" &&
      extensionObj.constructor === Object
    ) {
      extensionObj[fieldNumber] = value;
      return state;
    }
  }
  if (arrayIndex <= lastIndex) {
    backingArray[arrayIndex] = value;
    return state;
  }
  if (value !== undefined) {
    lastIndex = ((state ??= backingArray[jspbArrayStateKey] | 0) >> 14) & 1023 || 536870912;
    if (fieldNumber >= lastIndex) {
      if (value != null) {
        backingArray[lastIndex + (indexPivot ? 0 : -1)] = {
          [fieldNumber]: value,
        };
      }
    } else {
      backingArray[arrayIndex] = value;
    }
  }
  return state;
}
export function hasJspbMessageField(message, fieldNumber) {
  message = getJspbArrayField(
    message.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
    fieldNumber
  );
  return isJspbMessage(message) || Array.isArray(message);
}
function getJspbRepeatedArray(backingArray, fieldNumber, jspbIndexPivot) {
  backingArray = getJspbArrayField(backingArray, fieldNumber, jspbIndexPivot);
  return Array.isArray(backingArray) ? backingArray : jspbEmptyArray;
}
function isJspbArrayImmutable(state) {
  return (!!(2 & state) && !!(4 & state)) || !!(256 & state);
}
function coerceToByteStringLenient(value) {
  return coerceToByteString(value, true);
}
function cloneJspbMapArray(entries) {
  entries = cloneArray(entries);
  for (let b = 0; b < entries.length; b++) {
    let entry = (entries[b] = cloneArray(entries[b]));
    if (Array.isArray(entry[1])) {
      entry[1] = markJspbArrayImmutable(entry[1]);
    }
  }
  return markJspbMapArray(entries);
}
export function setJspbRepeatedStringField(message, fieldNumber, values) {
  ensureJspbMutable(message);
  var internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows =
      message.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
    parentState = internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows[jspbArrayStateKey] | 0;
  if (values == null) {
    setJspbArrayField(
      internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
      parentState,
      fieldNumber
    );
    return message;
  }
  var arrayState = values === jspbEmptyArray ? 7 : values[jspbArrayStateKey] | 0,
    initialState = arrayState,
    isImmutable = isJspbArrayImmutable(arrayState),
    isArrayFrozen = isImmutable || Object.isFrozen(values);
  if (!isImmutable) {
    arrayState = 0;
  }
  if (!isArrayFrozen) {
    values = cloneArray(values);
    initialState = 0;
    arrayState = propagateJspbMutability(arrayState, parentState);
    isArrayFrozen = false;
  }
  arrayState |= 5;
  arrayState |=
    (4 & arrayState ? (512 & arrayState ? 512 : 1024 & arrayState ? 1024 : 0) : undefined) ?? 1024;
  for (isImmutable = 0; isImmutable < values.length; isImmutable++) {
    let item = values[isImmutable],
      validatedItem = assertJspbString(item);
    if (!Object.is(item, validatedItem)) {
      if (isArrayFrozen) {
        values = cloneArray(values);
        initialState = 0;
        arrayState = propagateJspbMutability(arrayState, parentState);
        isArrayFrozen = false;
      }
      values[isImmutable] = validatedItem;
    }
  }
  if (arrayState !== initialState) {
    if (isArrayFrozen) {
      values = cloneArray(values);
      arrayState = propagateJspbMutability(arrayState, parentState);
    }
    setJspbArrayState(values, arrayState);
  }
  setJspbArrayField(
    internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
    parentState,
    fieldNumber,
    values
  );
  return message;
}
export function getJspbOneofField(message, hostMessageOneofFields, fieldNumber) {
  message = message.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows;
  return resolveJspbOneofCase(
    getOrCreateJspbOneofMap(message),
    message,
    undefined,
    hostMessageOneofFields
  ) === fieldNumber
    ? fieldNumber
    : -1;
}
function getOrCreateJspbOneofMap(backingArray) {
  if (hasNativeSymbol)
    return backingArray[jspbOneofMapKey] ?? (backingArray[jspbOneofMapKey] = new Map());
  if (jspbOneofMapKey in backingArray) return backingArray[jspbOneofMapKey];
  var value = new Map();
  Object.defineProperty(backingArray, jspbOneofMapKey, {
    value: value,
  });
  return value;
}
function setJspbOneofCase(backingArray, state, oneofFields, fieldNumber, indexPivot) {
  var orCreateJspbOneofMap = getOrCreateJspbOneofMap(backingArray),
    jspbOneofCase = resolveJspbOneofCase(
      orCreateJspbOneofMap,
      backingArray,
      state,
      oneofFields,
      indexPivot
    );
  if (jspbOneofCase !== fieldNumber) {
    if (jspbOneofCase) {
      state = setJspbArrayField(backingArray, state, jspbOneofCase, undefined, indexPivot);
    }
    orCreateJspbOneofMap.set(oneofFields, fieldNumber);
  }
  return state;
}
function resolveJspbOneofCase(
  orCreateJspbOneofMap,
  backingArray,
  state,
  hostMessageOneofFields,
  indexPivot
) {
  var activeField = orCreateJspbOneofMap.get(hostMessageOneofFields);
  if (activeField != null) return activeField;
  activeField = 0;
  for (let h = 0; h < hostMessageOneofFields.length; h++) {
    let fieldNumber = hostMessageOneofFields[h];
    if (getJspbArrayField(backingArray, fieldNumber, indexPivot) != null) {
      if (activeField !== 0) {
        state = setJspbArrayField(backingArray, state, activeField, undefined, indexPivot);
      }
      activeField = fieldNumber;
    }
  }
  orCreateJspbOneofMap.set(hostMessageOneofFields, activeField);
  return activeField;
}
function getMutableJspbSubmessageArray(backingArray, metadata, fieldNumber) {
  var state = backingArray[jspbArrayStateKey] | 0,
    jspbIndexPivot = getJspbIndexPivot(state),
    jspbArrayField = getJspbArrayField(backingArray, fieldNumber, jspbIndexPivot);
  if (isJspbMessage(jspbArrayField)) {
    if (!isMessageImmutable(jspbArrayField)) {
      materializeJspbCopyOnWrite(jspbArrayField);
      return jspbArrayField.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows;
    }
    var childArray = jspbArrayField.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows;
  } else if (Array.isArray(jspbArrayField)) {
    childArray = jspbArrayField;
    if (state & 2) markJspbArrayImmutable(childArray);
  }
  if (childArray) {
    let childState = childArray[jspbArrayStateKey] | 0;
    if (childState & 2) {
      childArray = cloneJspbArray(childArray, childState);
    }
  }
  childArray = initJspbMessageArray(childArray, metadata);
  if (childArray !== jspbArrayField) {
    setJspbArrayField(backingArray, state, fieldNumber, childArray, jspbIndexPivot);
  }
  return childArray;
}
function getJspbSubmessageField(backingArray, state, messageCtor, fieldNumber) {
  var didWrap = false;
  fieldNumber = getJspbArrayFieldMapped(backingArray, fieldNumber, (rawValue) => {
    var wrapped = wrapJspbMessage(rawValue, messageCtor, false, state);
    didWrap = wrapped !== rawValue && wrapped != null;
    return wrapped;
  });
  if (fieldNumber != null) {
    if (didWrap && !isMessageImmutable(fieldNumber))
      markJspbArrayHasMutableChild(backingArray, state);
    return fieldNumber;
  }
}
function getJspbWrapperField(message, messageCtor, fieldNumber) {
  var internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows =
      message.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
    state = internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows[jspbArrayStateKey] | 0;
  messageCtor = getJspbSubmessageField(
    internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
    state,
    messageCtor,
    fieldNumber
  );
  if (messageCtor == null) return messageCtor;
  state = internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows[jspbArrayStateKey] | 0;
  if (!isMessageImmutable(message, state)) {
    let mutableChild = toMutableJspbMessage(messageCtor);
    if (mutableChild !== messageCtor) {
      if (materializeJspbCopyOnWrite(message)) {
        internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows =
          message.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows;
        state = internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows[jspbArrayStateKey] | 0;
      }
      messageCtor = mutableChild;
      state = setJspbArrayField(
        internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
        state,
        fieldNumber,
        messageCtor
      );
      markJspbArrayHasMutableChild(internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows, state);
    }
  }
  return messageCtor;
}
function getJspbRepeatedMessageField(port, messageCtor, fieldNumber) {
  var internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows =
    port.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows;
  return accessJspbRepeatedMessages(
    port,
    internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
    internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows[jspbArrayStateKey] | 0,
    messageCtor,
    fieldNumber,
    1
  );
}
function accessJspbRepeatedMessages(
  message,
  internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
  parentState,
  messageCtor,
  fieldNumber,
  accessMode,
  h,
  ensureMutableItems
) {
  accessMode =
    accessMode && accessMode !== 4
      ? accessMode !== 1 && (message ? isMessageImmutable(message, parentState) : 2 & parentState)
        ? 1
        : accessMode
      : 4;
  h = !!h || accessMode === 3;
  var shouldMutateElements =
    !!ensureMutableItems && !(message ? isMessageImmutable(message, parentState) : 2 & parentState);
  if (
    (accessMode === 2 || shouldMutateElements) &&
    message &&
    materializeJspbCopyOnWrite(message)
  ) {
    internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows =
      message.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows;
    parentState = internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows[jspbArrayStateKey] | 0;
  }
  ensureMutableItems = getJspbRepeatedArray(
    internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
    fieldNumber
  );
  var initialState =
      ensureMutableItems === jspbEmptyArray ? 7 : ensureMutableItems[jspbArrayStateKey] | 0,
    state = inheritJspbRepeatedState(initialState, parentState);
  if ((message = !(4 & state))) {
    var items = ensureMutableItems,
      wrapState = parentState;
    let isFrozen = !!(2 & state);
    if (isFrozen) {
      wrapState |= 2;
    }
    let allMutable = !isFrozen,
      allImmutable = true,
      readIndex = 0,
      length = 0;
    for (; readIndex < items.length; readIndex++) {
      let wrapped = wrapJspbMessage(items[readIndex], messageCtor, false, wrapState);
      if (wrapped instanceof messageCtor) {
        if (!isFrozen) {
          let itemImmutable = isMessageImmutable(wrapped);
          allMutable &&= !itemImmutable;
          allImmutable &&= itemImmutable;
        }
        items[length++] = wrapped;
      }
    }
    if (length < readIndex) {
      items.length = length;
    }
    state |= 4;
    state = allImmutable ? state & -4097 : state | 4096;
    state = allMutable ? state | 8 : state & -9;
  }
  if (state !== initialState) {
    setJspbArrayState(ensureMutableItems, state);
    if (2 & state) {
      Object.freeze(ensureMutableItems);
    }
  }
  if (
    shouldMutateElements &&
    !(
      8 & state ||
      (!ensureMutableItems.length &&
        (accessMode === 1 ||
          (accessMode !== 4 ? 0 : 2 & state || (!(16 & state) && 32 & parentState))))
    )
  ) {
    if (isJspbArrayImmutable(state)) {
      ensureMutableItems = cloneArray(ensureMutableItems);
      state = propagateJspbMutability(state, parentState);
      parentState = setJspbArrayField(
        internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
        parentState,
        fieldNumber,
        ensureMutableItems
      );
    }
    messageCtor = ensureMutableItems;
    shouldMutateElements = state;
    for (initialState = 0; initialState < messageCtor.length; initialState++) {
      items = messageCtor[initialState];
      state = toMutableJspbMessage(items);
      if (items !== state) messageCtor[initialState] = state;
    }
    shouldMutateElements |= 8;
    state = shouldMutateElements = messageCtor.length
      ? shouldMutateElements | 4096
      : shouldMutateElements & -4097;
    setJspbArrayState(ensureMutableItems, state);
  }
  shouldMutateElements = messageCtor = state;
  if ((initialState = isJspbArrayImmutable(messageCtor)) && accessMode === 2) {
    ensureMutableItems = cloneArray(ensureMutableItems);
    shouldMutateElements = 0;
    messageCtor = propagateJspbMutability(messageCtor, parentState);
    parentState = setJspbArrayField(
      internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
      parentState,
      fieldNumber,
      ensureMutableItems
    );
    initialState = false;
  }
  if (!initialState) {
    if (
      accessMode === 1 ||
      (accessMode !== 4 ? 0 : 2 & messageCtor || (!(16 & messageCtor) && 32 & parentState))
    ) {
      messageCtor |=
        !ensureMutableItems.length ||
        (message && !(4096 & messageCtor)) ||
        (32 & parentState && !(4096 & messageCtor || 16 & messageCtor))
          ? 2
          : 256;
      if (messageCtor !== shouldMutateElements) {
        setJspbArrayState(ensureMutableItems, messageCtor);
      }
      Object.freeze(ensureMutableItems);
    } else {
      if (!h) {
        messageCtor |= 16;
      }
      if (messageCtor !== shouldMutateElements) {
        setJspbArrayState(ensureMutableItems, messageCtor);
      }
    }
  }
  if (!(2 & messageCtor || !(4096 & messageCtor || 16 & messageCtor))) {
    markJspbArrayHasMutableChild(
      internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
      parentState
    );
  }
  return ensureMutableItems;
}
export function getJspbOneofMessageOrDefault(message, messageCtor, fieldNumber) {
  fieldNumber = getJspbOneofField(message, hostMessageOneofFields, fieldNumber);
  message = message.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows;
  return (
    getJspbSubmessageField(message, message[jspbArrayStateKey] | 0, messageCtor, fieldNumber) ||
    messageCtor[jspbDefaultInstanceKey] ||
    (messageCtor[jspbDefaultInstanceKey] = createDefaultJspbInstance(messageCtor))
  );
}
function nullToUndefined(value) {
  if (value == null) {
    value = undefined;
  }
  return value;
}
function setWrapperField(message, fieldNumber, value) {
  value = nullToUndefined(value);
  setJspbField(message, fieldNumber, value);
  if (value && !isMessageImmutable(value)) {
    markJspbArrayHasMutableChild(message.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows);
  }
  return message;
}
export function setOneofMessageField(message, fieldNumber, hostMessageOneofFields, value) {
  value = nullToUndefined(value);
  a: {
    var fieldValue = value;
    ensureJspbMutable(message);
    let internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows =
        message.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
      state = internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows[jspbArrayStateKey] | 0;
    if (fieldValue == null) {
      let orCreateJspbOneofMap = getOrCreateJspbOneofMap(
        internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows
      );
      if (
        resolveJspbOneofCase(
          orCreateJspbOneofMap,
          internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
          state,
          hostMessageOneofFields
        ) === fieldNumber
      )
        orCreateJspbOneofMap.set(hostMessageOneofFields, 0);
      else break a;
    } else
      state = setJspbOneofCase(
        internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
        state,
        hostMessageOneofFields,
        fieldNumber
      );
    setJspbArrayField(
      internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
      state,
      fieldNumber,
      fieldValue
    );
  }
  if (value && !isMessageImmutable(value)) {
    markJspbArrayHasMutableChild(message.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows);
  }
  return message;
}
function setJspbRepeatedMessageField(message, fieldNumber, values) {
  ensureJspbMutable(message);
  var internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows =
      message.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
    parentState = internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows[jspbArrayStateKey] | 0;
  if (values == null)
    setJspbArrayField(
      internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
      parentState,
      fieldNumber
    );
  else {
    var arrayState = values === jspbEmptyArray ? 7 : values[jspbArrayStateKey] | 0,
      initialState = arrayState,
      isImmutable = isJspbArrayImmutable(arrayState),
      isArrayFrozen = isImmutable || Object.isFrozen(values),
      allMutable = true,
      allImmutable = true;
    for (let q = 0; q < values.length; q++) {
      var item = values[q];
      if (!isImmutable) {
        item = isMessageImmutable(item);
        allMutable &&= !item;
        allImmutable &&= item;
      }
    }
    if (!isImmutable) {
      arrayState = allMutable ? 13 : 5;
      arrayState = allImmutable ? arrayState & -4097 : arrayState | 4096;
    }
    if (!(isArrayFrozen && arrayState === initialState)) {
      values = cloneArray(values);
      initialState = 0;
      arrayState = propagateJspbMutability(arrayState, parentState);
    }
    if (arrayState !== initialState) {
      setJspbArrayState(values, arrayState);
    }
    parentState = setJspbArrayField(
      internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
      parentState,
      fieldNumber,
      values
    );
    if (!(2 & arrayState || !(4096 & arrayState || 16 & arrayState))) {
      markJspbArrayHasMutableChild(
        internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
        parentState
      );
    }
  }
  return message;
}
function propagateJspbMutability(childState, parentState) {
  var nextState;
  if (2 & parentState) {
    nextState = childState | 2;
  } else {
    nextState = childState & -3;
  }
  childState = nextState;
  return childState & -273;
}
function getJspbIntField(message, fieldNumber) {
  return parseJspbInt32(getJspbField(message, fieldNumber));
}
function getTlpSequenceNumber(message) {
  return parseJspbUint32(getJspbField(message, 1));
}
export function getStringFieldWithDefault(message, fieldNumber) {
  return asJspbString(getJspbField(message, fieldNumber)) ?? "";
}
function setJspbInt32Field(message, fieldNumber, value) {
  if (value != null) {
    if (typeof value !== "number") throw createJspbTypeError("int32");
    if (!isFiniteNumber2(value)) throw createJspbTypeError("int32");
    value |= 0;
  }
  return setJspbField(message, fieldNumber, value);
}
export function setStringField(message, fieldNumber, value) {
  if (value != null && typeof value !== "string") throw Error();
  return setJspbField(message, fieldNumber, value);
}
function getMapField(message, fieldNumber) {
  var internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows =
      message.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
    isImmutable = internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows[jspbArrayStateKey] | 0;
  a: {
    var state = isImmutable;
    isImmutable = isMessageImmutable(message, isImmutable);
    if (!isImmutable && materializeJspbCopyOnWrite(message)) {
      internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows =
        message.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows;
      state = internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows[jspbArrayStateKey] | 0;
    }
    var mapData = getJspbArrayField(
      internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
      fieldNumber
    );
    message = false;
    if (mapData == null) {
      if (isImmutable) {
        fieldNumber = getEmptyJspbMap();
        break a;
      }
      mapData = [];
    } else if (mapData.constructor === JspbMap) {
      if (mapData.arrayState & 2 && !isImmutable) mapData = mapData.toArrayInternalUnsorted();
      else {
        fieldNumber = mapData;
        break a;
      }
    } else if (Array.isArray(mapData)) message = !!((mapData[jspbArrayStateKey] | 0) & 2);
    else mapData = [];
    if (isImmutable) {
      if (!mapData.length) {
        fieldNumber = getEmptyJspbMap();
        break a;
      }
      if (!message) {
        message = true;
        markJspbArrayImmutable(mapData);
      }
    } else if (message) {
      message = false;
      markJspbMapArray(mapData);
      mapData = cloneJspbMapArray(mapData);
    }
    if (!message && state & 32) {
      markJspbArrayConstructed(mapData);
    }
    isImmutable = new JspbMap(
      mapData,
      undefined,
      coerceJspbStringMapValue,
      coerceJspbStringMapValue
    );
    state = setJspbArrayField(
      internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
      state,
      fieldNumber,
      isImmutable
    );
    if (!message) {
      markJspbArrayHasMutableChild(internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows, state);
    }
    fieldNumber = isImmutable;
  }
  return fieldNumber;
}
function toJspbByteBuffer(data, b) {
  if (typeof data === "string") return new JspbByteBuffer(decodeStringToUint8Array(data), b);
  if (Array.isArray(data)) return new JspbByteBuffer(new Uint8Array(data), b);
  if (data.constructor === Uint8Array) return new JspbByteBuffer(data, false);
  if (data.constructor === ArrayBuffer) {
    data = new Uint8Array(data);
    return new JspbByteBuffer(data, false);
  }
  if (data.constructor === ByteString) {
    b = getByteStringBytes(data) || new Uint8Array(0);
    return new JspbByteBuffer(b, true, data);
  }
  if (data instanceof Uint8Array) {
    data =
      data.constructor === Uint8Array
        ? data
        : new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
    return new JspbByteBuffer(data, false);
  }
  throw Error();
}
function readJspbVarintBool(decoder_) {
  for (
    var acc = 0, cursor = decoder_.cursor_, limit = cursor + 10, bytes_ = decoder_.bytes_;
    cursor < limit;
  ) {
    let byteVal = bytes_[cursor++];
    acc |= byteVal;
    if ((byteVal & 128) === 0) {
      setDecoderCursor(decoder_, cursor);
      return !!(acc & 127);
    }
  }
  throw Error();
}
function readSignedVarint32(decoder_) {
  var bytes_ = decoder_.bytes_,
    cursor = decoder_.cursor_,
    byteVal = bytes_[cursor++],
    result = byteVal & 127;
  if (
    byteVal & 128 &&
    ((byteVal = bytes_[cursor++]),
    (result |= (byteVal & 127) << 7),
    byteVal & 128 &&
      ((byteVal = bytes_[cursor++]),
      (result |= (byteVal & 127) << 14),
      byteVal & 128 &&
        ((byteVal = bytes_[cursor++]),
        (result |= (byteVal & 127) << 21),
        byteVal & 128 &&
          ((byteVal = bytes_[cursor++]),
          (result |= byteVal << 28),
          byteVal & 128 &&
            bytes_[cursor++] & 128 &&
            bytes_[cursor++] & 128 &&
            bytes_[cursor++] & 128 &&
            bytes_[cursor++] & 128 &&
            bytes_[cursor++] & 128))))
  )
    throw Error();
  setDecoderCursor(decoder_, cursor);
  return result;
}
function setDecoderCursor(decoder, cursor_) {
  decoder.cursor_ = cursor_;
  if (cursor_ > decoder.end_) throw Error();
}
function advanceJspbDecoder(decoder, cursor_2) {
  if (cursor_2 < 0) throw Error();
  var cursor_ = decoder.cursor_;
  cursor_2 = cursor_ + cursor_2;
  if (cursor_2 > decoder.end_) throw Error();
  decoder.cursor_ = cursor_2;
  return cursor_;
}
function readJspbDecoderByteString(decoder_, byteLength) {
  if (byteLength == 0) return emptyByteString();
  var c = advanceJspbDecoder(decoder_, byteLength);
  if (decoder_.aliasBytesFields && decoder_.bytesAreImmutable_) {
    c = decoder_.bytes_.subarray(c, c + byteLength);
  } else {
    decoder_ = decoder_.bytes_;
    byteLength = c + byteLength;
    c =
      c === byteLength
        ? new Uint8Array(0)
        : HAS_UINT8_SLICE
          ? decoder_.slice(c, byteLength)
          : new Uint8Array(decoder_.subarray(c, byteLength));
  }
  return c.length == 0 ? emptyByteString() : new ByteString(c, byteStringInternalToken);
}
function allocJspbBinaryReader(bytes, b, c, options) {
  if (jspbBinaryReaderPool.length) {
    let reader = jspbBinaryReaderPool.pop();
    reader.setOptions(options);
    reader.decoder_.init(bytes, b, c, options);
    return reader;
  }
  return new JspbBinaryReader(bytes, b, c, options);
}
function freeJspbBinaryReader(reader) {
  reader.decoder_.clear();
  reader.nextField_ = -1;
  reader.nextWireType_ = -1;
  if (jspbBinaryReaderPool.length < 100) {
    jspbBinaryReaderPool.push(reader);
  }
}
function readNextJspbField(reader) {
  var nextField_ = reader.decoder_;
  if (nextField_.cursor_ == nextField_.end_) return false;
  reader.fieldCursor_ = reader.decoder_.cursor_;
  var nextWireType_ = readSignedVarint32(reader.decoder_) >>> 0;
  nextField_ = nextWireType_ >>> 3;
  nextWireType_ &= 7;
  if (!(nextWireType_ >= 0 && nextWireType_ <= 5)) throw Error();
  if (nextField_ < 1) throw Error();
  reader.nextField_ = nextField_;
  reader.nextWireType_ = nextWireType_;
  return true;
}
function skipJspbWireField(reader) {
  try {
    switch (reader.nextWireType_) {
      case 0:
        if (reader.nextWireType_ != 0) skipJspbWireField(reader);
        else readJspbVarintBool(reader.decoder_);
        break;
      case 1:
        var decoder_ = reader.decoder_;
        setDecoderCursor(decoder_, decoder_.cursor_ + 8);
        break;
      case 2:
        if (reader.nextWireType_ != 2) skipJspbWireField(reader);
        else {
          var byteLength = readSignedVarint32(reader.decoder_) >>> 0,
            decoder_2 = reader.decoder_;
          setDecoderCursor(decoder_2, decoder_2.cursor_ + byteLength);
        }
        break;
      case 5:
        var decoder_3 = reader.decoder_;
        setDecoderCursor(decoder_3, decoder_3.cursor_ + 4);
        break;
      case 3:
        enterJspbRecursion();
        let nextField_ = reader.nextField_;
        try {
          do {
            if (!readNextJspbField(reader)) throw Error();
            if (reader.nextWireType_ == 4) {
              if (reader.nextField_ != nextField_) throw Error();
              break;
            }
            skipJspbWireField(reader);
          } while (1);
        } catch (error) {
          if (error instanceof RangeError) throw new SyntaxError();
          throw error;
        } finally {
          if (recursionDepth > 0) {
            recursionDepth--;
          }
        }
        break;
      default:
        throw Error();
    }
  } catch (error) {
    if (error instanceof RangeError) throw new SyntaxError();
    throw error;
  }
}
function enterJspbRecursion() {
  if (recursionDepth >= 100) throw new SyntaxError();
  recursionDepth++;
}
function readJspbDelimitedMessage(reader, message, readerFn) {
  var end_ = reader.decoder_.end_,
    cursor_ = readSignedVarint32(reader.decoder_) >>> 0;
  cursor_ = reader.decoder_.cursor_ + cursor_;
  var byteDiff = cursor_ - end_;
  if (byteDiff <= 0) {
    reader.decoder_.setEnd(cursor_);
    readerFn(message, reader, undefined, undefined, undefined);
    byteDiff = cursor_ - reader.decoder_.cursor_;
  }
  if (byteDiff) throw Error();
  reader.decoder_.cursor_ = cursor_;
  reader.decoder_.setEnd(end_);
  return message;
}
function readJspbString(reader) {
  var byteLength = readSignedVarint32(reader.decoder_) >>> 0;
  reader = reader.decoder_;
  var c = advanceJspbDecoder(reader, byteLength);
  reader = reader.bytes_;
  if (HAS_TEXT_DECODER) {
    var d = reader,
      f;
    if (!(f = cachedUtf8Decoder)) {
      f = cachedUtf8Decoder = new TextDecoder("utf-8", {
        fatal: true,
      });
    }
    byteLength = c + byteLength;
    d = c === 0 && byteLength === d.length ? d : d.subarray(c, byteLength);
    try {
      var g = f.decode(d);
    } catch (error) {
      if (textDecoderRecoversOnError === undefined) {
        try {
          f.decode(new Uint8Array([128]));
        } catch (error) {}
        try {
          f.decode(new Uint8Array([97]));
          textDecoderRecoversOnError = true;
        } catch (error) {
          textDecoderRecoversOnError = false;
        }
      }
      if (!textDecoderRecoversOnError) {
        cachedUtf8Decoder = undefined;
      }
      throw error;
    }
  } else {
    g = c;
    byteLength = g + byteLength;
    c = [];
    let output = null;
    let byte2;
    for (; g < byteLength;) {
      var byte1 = reader[g++];
      if (byte1 < 128) {
        c.push(byte1);
      } else {
        if (byte1 < 224) {
          if (g >= byteLength) {
            throwInvalidUtf8();
          } else {
            byte2 = reader[g++];
            if (byte1 < 194 || (byte2 & 192) !== 128) {
              g--;
              throwInvalidUtf8();
            } else {
              c.push(((byte1 & 31) << 6) | (byte2 & 63));
            }
          }
        } else {
          if (byte1 < 240) {
            if (g >= byteLength - 1) {
              throwInvalidUtf8();
            } else {
              byte2 = reader[g++];
              if (
                (byte2 & 192) !== 128 ||
                (byte1 === 224 && byte2 < 160) ||
                (byte1 === 237 && byte2 >= 160) ||
                ((f = reader[g++]) & 192) !== 128
              ) {
                g--;
                throwInvalidUtf8();
              } else {
                c.push(((byte1 & 15) << 12) | ((byte2 & 63) << 6) | (f & 63));
              }
            }
          } else {
            if (byte1 <= 244) {
              if (g >= byteLength - 2) {
                throwInvalidUtf8();
              } else {
                byte2 = reader[g++];
                if (
                  (byte2 & 192) !== 128 ||
                  ((byte1 << 28) + (byte2 - 144)) >> 30 !== 0 ||
                  ((f = reader[g++]) & 192) !== 128 ||
                  ((d = reader[g++]) & 192) !== 128
                ) {
                  g--;
                  throwInvalidUtf8();
                } else {
                  byte1 = ((byte1 & 7) << 18) | ((byte2 & 63) << 12) | ((f & 63) << 6) | (d & 63);
                  byte1 -= 65536;
                  c.push(((byte1 >> 10) & 1023) + 55296, (byte1 & 1023) + 56320);
                }
              }
            } else {
              throwInvalidUtf8();
            }
          }
        }
      }
      if (c.length >= 8192) {
        output = appendCodeUnitsToString(output, c);
        c.length = 0;
      }
    }
    g = appendCodeUnitsToString(output, c);
  }
  return g;
}
function readJspbBytes(reader) {
  var byteLength = readSignedVarint32(reader.decoder_) >>> 0;
  return readJspbDecoderByteString(reader.decoder_, byteLength);
}
function writeSplitVarint64(encoder_, lowBits, highBits) {
  for (; highBits > 0 || lowBits > 127;) {
    encoder_.JSC$20729_buffer_.push((lowBits & 127) | 128);
    lowBits = ((lowBits >>> 7) | (highBits << 25)) >>> 0;
    highBits >>>= 7;
  }
  encoder_.JSC$20729_buffer_.push(lowBits);
}
function writeUnsignedVarint32(encoder_, value) {
  for (; value > 127;) {
    encoder_.JSC$20729_buffer_.push((value & 127) | 128);
    value >>>= 7;
  }
  encoder_.JSC$20729_buffer_.push(value);
}
function writeSignedVarint32(encoder_, value) {
  if (value >= 0) writeUnsignedVarint32(encoder_, value);
  else {
    for (let c = 0; c < 9; c++) {
      encoder_.JSC$20729_buffer_.push((value & 127) | 128);
      value >>= 7;
    }
    encoder_.JSC$20729_buffer_.push(1);
  }
}
function appendWriterBlock(writer, block) {
  if (block.length !== 0) {
    writer.blocks_.push(block);
    writer.totalLength_ += block.length;
  }
}
function writeJspbBytes(writer, fieldNumber, buffer) {
  writeUnsignedVarint32(writer.encoder_, fieldNumber * 8 + 2);
  writeUnsignedVarint32(writer.encoder_, buffer.length);
  appendWriterBlock(writer, writer.encoder_.end());
  appendWriterBlock(writer, buffer);
}
function writeJspbSubmessage(writer, fieldNumber, message, writerFn) {
  if (message != null) {
    writeUnsignedVarint32(writer.encoder_, fieldNumber * 8 + 2);
    fieldNumber = writer.encoder_.end();
    appendWriterBlock(writer, fieldNumber);
    fieldNumber.push(writer.totalLength_);
    writerFn(message, writer);
    message = fieldNumber.pop();
    for (message = writer.totalLength_ + writer.encoder_.length() - message; message > 127;) {
      fieldNumber.push((message & 127) | 128);
      message >>>= 7;
      writer.totalLength_++;
    }
    fieldNumber.push(message);
    writer.totalLength_++;
  }
}
function Y8() {
  var ctor = class {
    constructor() {
      throw Error();
    }
  };
  Object.setPrototypeOf(ctor, ctor.prototype);
  return ctor;
}
function deserializeJspbJson(messageCtor, json) {
  if (json == null || json == "") return new messageCtor();
  json = JSON.parse(json);
  if (!Array.isArray(json)) throw Error("dnarr");
  return new messageCtor(markJspbArrayConstructed(json));
}
function defineJspbMessageCodec(a, b) {
  return new JspbBinaryCodec(a, b, jspbMessageCodecToken);
}
function writeJspbSubmessageField(writer, message, fieldNumber, messageMetadata, writerFn) {
  writeJspbSubmessage(writer, fieldNumber, getJspbBackingArray(message, messageMetadata), writerFn);
}
function getOrCreateJspbBinaryMap(infoSymbol, bindScalarFn, bindMessageFn, binaryFields) {
  var binaryMap = binaryFields[infoSymbol];
  if (binaryMap) return binaryMap;
  binaryMap = {};
  binaryMap.binaryFields = binaryFields;
  binaryMap.messageMetadata = parseJspbMessageMetadata(binaryFields[0]);
  var extensions = binaryFields[1],
    index = 1;
  if (extensions && extensions.constructor === Object) {
    binaryMap.extensions = extensions;
    extensions = binaryFields[++index];
    if (typeof extensions === "function" && extensions.length > 0) {
      binaryMap.isMessageSet = true;
      jspbReadMessageSet ??= extensions;
      jspbCreateMessageSetWriter ??= binaryFields[index + 1];
      extensions = binaryFields[(index += 2)];
    }
  }
  for (var oneofMap = {}; extensions && isJspbOneofFieldList(extensions);) {
    for (var fieldNumber = 0; fieldNumber < extensions.length; fieldNumber++)
      oneofMap[extensions[fieldNumber]] = extensions;
    extensions = binaryFields[++index];
  }
  for (fieldNumber = 1; extensions !== undefined;) {
    if (typeof extensions === "number") {
      fieldNumber += extensions;
      extensions = binaryFields[++index];
    }
    let codec;
    var submessageFields = undefined;
    if (extensions instanceof JspbBinaryCodec) {
      codec = extensions;
    } else {
      codec = jspbSubmessageFieldCodec;
      index--;
    }
    if (codec?.$$isMsg) {
      extensions = binaryFields[++index];
      submessageFields = binaryFields;
      var endFieldNumber = index;
      if (typeof extensions === "function") {
        extensions = extensions();
        submessageFields[endFieldNumber] = extensions;
      }
      submessageFields = extensions;
    }
    extensions = binaryFields[++index];
    endFieldNumber = fieldNumber + 1;
    if (typeof extensions === "number" && extensions < 0) {
      endFieldNumber -= extensions;
      extensions = binaryFields[++index];
    }
    for (; fieldNumber < endFieldNumber; fieldNumber++) {
      let oneofFields = oneofMap[fieldNumber];
      if (submessageFields) {
        bindMessageFn(binaryMap, fieldNumber, codec, submessageFields, oneofFields);
      } else {
        bindScalarFn(binaryMap, fieldNumber, codec, oneofFields);
      }
    }
  }
  return (binaryFields[infoSymbol] = binaryMap);
}
function isJspbOneofFieldList(extensions) {
  return (
    Array.isArray(extensions) &&
    !!extensions.length &&
    typeof extensions[0] === "number" &&
    extensions[0] > 0
  );
}
function normalizeJspbFieldCodec(codec) {
  return Array.isArray(codec)
    ? codec[0] instanceof JspbBinaryCodec
      ? codec
      : [jspbExtensionMessageCodec, codec]
    : [codec, undefined];
}
function getJspbBackingArray(message, messageMetadata) {
  if (message instanceof JspbMessage)
    return message.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows;
  if (Array.isArray(message)) return initJspbMessageArray(message, messageMetadata);
}
function bindJspbScalarReader(binaryMap, fieldNumber, codec, oneofFields) {
  var $$binaryReaderFn = codec.$$binaryReaderFn;
  binaryMap[fieldNumber] = oneofFields
    ? (reader, message, fieldNum) => $$binaryReaderFn(reader, message, fieldNum, oneofFields)
    : $$binaryReaderFn;
}
function bindJspbMessageReader(binaryMap, fieldNumber, codec, submessageFields, oneofFields) {
  var $$binaryReaderFn = codec.$$binaryReaderFn,
    readerFn,
    messageMetadata;
  binaryMap[fieldNumber] = (reader, message, fieldNum) =>
    $$binaryReaderFn(
      reader,
      message,
      fieldNum,
      (messageMetadata ||= getOrCreateJspbBinaryMap(
        jspbReaderInfoSymbol,
        bindJspbScalarReader,
        bindJspbMessageReader,
        submessageFields
      ).messageMetadata),
      (readerFn ||= getOrCreateJspbReaderFn(submessageFields)),
      oneofFields
    );
}
function getOrCreateJspbReaderFn(binaryFields) {
  var readerFn = binaryFields[jspbReaderFnSymbol];
  if (readerFn != null) return readerFn;
  var orCreateJspbBinaryMap = getOrCreateJspbBinaryMap(
    jspbReaderInfoSymbol,
    bindJspbScalarReader,
    bindJspbMessageReader,
    binaryFields
  );
  readerFn = orCreateJspbBinaryMap.isMessageSet
    ? (messageArray, binaryReader) =>
        jspbReadMessageSet(messageArray, binaryReader, orCreateJspbBinaryMap)
    : (message, reader) => {
        a: {
          enterJspbRecursion();
          try {
            for (; readNextJspbField(reader) && reader.nextWireType_ != 4;) {
              let nextField_ = reader.nextField_,
                fieldReader = orCreateJspbBinaryMap[nextField_];
              if (fieldReader == null) {
                let extensions = orCreateJspbBinaryMap.extensions;
                if (extensions) {
                  let extensionCodec = extensions[nextField_];
                  if (extensionCodec) {
                    let jspbExtensionReader = getJspbExtensionReader(extensionCodec);
                    if (jspbExtensionReader != null) {
                      fieldReader = orCreateJspbBinaryMap[nextField_] = jspbExtensionReader;
                    }
                  }
                }
              }
              if (fieldReader == null || !fieldReader(reader, message, nextField_)) {
                var g = reader;
                let fieldCursor_ = g.fieldCursor_;
                skipJspbWireField(g);
                if (g.discardUnknownFields) var unknownBytes = undefined;
                else {
                  let byteLength = g.decoder_.cursor_ - fieldCursor_;
                  g.decoder_.cursor_ = fieldCursor_;
                  unknownBytes = readJspbDecoderByteString(g.decoder_, byteLength);
                }
                g = undefined;
                var targetMessage = message,
                  unknownFieldNum = nextField_,
                  unknownEntry = unknownBytes;
                if (unknownEntry) {
                  (
                    (g =
                      targetMessage[jspbUnknownFieldsKey] ??
                      (targetMessage[jspbUnknownFieldsKey] = new JspbUnknownFields()))[
                      unknownFieldNum
                    ] ?? (g[unknownFieldNum] = [])
                  ).push(unknownEntry);
                }
              }
            }
            let jspbUnknownFields = getJspbUnknownFields(message);
            if (jspbUnknownFields) {
              jspbUnknownFields.reviveUnknownFields =
                orCreateJspbBinaryMap.binaryFields[jspbUnknownReviverSymbol];
            }
            var success = true;
            break a;
          } catch (error) {
            if (error instanceof RangeError) throw new SyntaxError();
            throw error;
          } finally {
            if (recursionDepth > 0) {
              recursionDepth--;
            }
          }
          success = undefined;
        }
        return success;
      };
  binaryFields[jspbReaderFnSymbol] = readerFn;
  binaryFields[jspbUnknownReviverSymbol] = reviveJspbUnknownExtensions.bind(binaryFields);
  return readerFn;
}
function reviveJspbUnknownExtensions(messageArray, fieldNumber, options, onUnhandled) {
  var f = this[jspbReaderInfoSymbol],
    readerFn = this[jspbReaderFnSymbol],
    revivedArray = initJspbMessageArray(undefined, f.messageMetadata),
    jspbUnknownFields = getJspbUnknownFields(messageArray);
  if (jspbUnknownFields) {
    var hasRevived = false,
      extensions = f.extensions;
    if (extensions) {
      f = (n, extFieldNumber, entries) => {
        if (entries.length !== 0)
          if (extensions[extFieldNumber])
            for (let entry of entries) {
              n = allocJspbBinaryReader(entry);
              try {
                hasRevived = true;
                readerFn(revivedArray, n);
              } finally {
                freeJspbBinaryReader(n);
              }
            }
          else onUnhandled?.(messageArray, extFieldNumber, entries);
      };
      if (fieldNumber == null) forEachNumericKey(jspbUnknownFields, f);
      else if (jspbUnknownFields != null) {
        let fieldEntries = jspbUnknownFields[fieldNumber];
        if (fieldEntries) {
          f(jspbUnknownFields, fieldNumber, fieldEntries);
        }
      }
      if (hasRevived) {
        let arrayState = messageArray[jspbArrayStateKey] | 0;
        if (arrayState & 2 && arrayState & 2048 && !options?.reviveIntoImmutable) throw Error();
        let jspbIndexPivot = getJspbIndexPivot(arrayState),
          mergeField = (targetFieldNum, fieldValue) => {
            if (getJspbArrayField(messageArray, targetFieldNum, jspbIndexPivot) != null)
              switch (options?.resolutionBehavior) {
                case 1:
                  return;
                default:
                  throw Error();
              }
            if (fieldValue != null) {
              arrayState = setJspbArrayField(
                messageArray,
                arrayState,
                targetFieldNum,
                fieldValue,
                jspbIndexPivot
              );
            }
            delete jspbUnknownFields[targetFieldNum];
          };
        if (fieldNumber == null) {
          forEachJspbField(
            revivedArray,
            revivedArray[jspbArrayStateKey] | 0,
            (revivedFieldNum, revivedValue) => {
              mergeField(revivedFieldNum, revivedValue);
            }
          );
        } else {
          mergeField(fieldNumber, getJspbArrayField(revivedArray, fieldNumber, jspbIndexPivot));
        }
      }
    }
  }
}
function getJspbExtensionReader(extensionCodec) {
  extensionCodec = normalizeJspbFieldCodec(extensionCodec);
  var $$binaryReaderFn = extensionCodec[0].$$binaryReaderFn;
  if ((extensionCodec = extensionCodec[1])) {
    let orCreateJspbReaderFn = getOrCreateJspbReaderFn(extensionCodec),
      messageMetadata = getOrCreateJspbBinaryMap(
        jspbReaderInfoSymbol,
        bindJspbScalarReader,
        bindJspbMessageReader,
        extensionCodec
      ).messageMetadata;
    return (reader, message, fieldNumber) =>
      $$binaryReaderFn(reader, message, fieldNumber, messageMetadata, orCreateJspbReaderFn);
  }
  return $$binaryReaderFn;
}
function bindJspbScalarWriter(binaryMap, fieldNumber, codec) {
  binaryMap[fieldNumber] = codec.$$binaryWriterFn;
}
function bindJspbMessageWriter(binaryMap, fieldNumber, codec, submessageFields) {
  var writerFn,
    messageMetadata,
    $$binaryWriterFn = codec.$$binaryWriterFn;
  binaryMap[fieldNumber] = (writer, fieldValue, fieldNum) =>
    $$binaryWriterFn(
      writer,
      fieldValue,
      fieldNum,
      (messageMetadata ||= getOrCreateJspbBinaryMap(
        jspbWriterInfoSymbol,
        bindJspbScalarWriter,
        bindJspbMessageWriter,
        submessageFields
      ).messageMetadata),
      (writerFn ||= getOrCreateJspbWriterFn(submessageFields))
    );
}
function getOrCreateJspbWriterFn(binaryFields) {
  var writerFn = binaryFields[jspbWriterFnSymbol];
  if (!writerFn) {
    let orCreateJspbBinaryMap = getOrCreateJspbBinaryMap(
      jspbWriterInfoSymbol,
      bindJspbScalarWriter,
      bindJspbMessageWriter,
      binaryFields
    );
    writerFn = (messageArray, writer) =>
      writeJspbMessageFields(messageArray, writer, orCreateJspbBinaryMap);
    binaryFields[jspbWriterFnSymbol] = writerFn;
  }
  return writerFn;
}
function writeJspbMessageFields(messageArray, writer, binaryMap) {
  forEachJspbField(messageArray, messageArray[jspbArrayStateKey] | 0, (fieldNumber, fieldValue) => {
    if (fieldValue != null) {
      var jspbFieldWriter = getJspbFieldWriter(binaryMap, fieldNumber);
      if (jspbFieldWriter) {
        jspbFieldWriter(writer, fieldValue, fieldNumber);
      } else {
        if (!(fieldNumber < 500)) {
          reportJspbIncident(jspbBinaryErrorKey, 3);
        }
      }
    }
  });
  if ((messageArray = getJspbUnknownFields(messageArray))) {
    forEachNumericKey(messageArray, (unknownFields, fieldKey, unknownEntries) => {
      writer.writeUnknownFields(unknownEntries);
    });
  }
}
function getJspbFieldWriter(binaryMap, fieldNumber) {
  var c = binaryMap[fieldNumber];
  if (c) return c;
  if ((c = binaryMap.extensions))
    if ((c = c[fieldNumber])) {
      c = normalizeJspbFieldCodec(c);
      var $$binaryWriterFn = c[0].$$binaryWriterFn;
      if ((c = c[1])) {
        let orCreateJspbWriterFn = getOrCreateJspbWriterFn(c),
          messageMetadata = getOrCreateJspbBinaryMap(
            jspbWriterInfoSymbol,
            bindJspbScalarWriter,
            bindJspbMessageWriter,
            c
          ).messageMetadata;
        c = binaryMap.isMessageSet
          ? jspbCreateMessageSetWriter(messageMetadata, orCreateJspbWriterFn)
          : (writer, fieldValue, fieldNum) =>
              $$binaryWriterFn(writer, fieldValue, fieldNum, messageMetadata, orCreateJspbWriterFn);
      } else c = $$binaryWriterFn;
      return (binaryMap[fieldNumber] = c);
    }
}
function createJspbFieldCodec(a, b, c) {
  return new JspbBinaryCodec(a, b, c);
}
function setJspbArrayField2(messageArray, fieldNumber, value) {
  setJspbArrayField(
    messageArray,
    messageArray[jspbArrayStateKey] | 0,
    fieldNumber,
    value,
    getJspbIndexPivot(messageArray[jspbArrayStateKey] | 0)
  );
}
function writeJspbInt32Field(writer, value, fieldNumber) {
  value = parseJspbInt32(value);
  if (value != null && value != null) {
    writeUnsignedVarint32(writer.encoder_, fieldNumber * 8 + 0);
    writeSignedVarint32(writer.encoder_, value);
  }
}
function writeJspbStringField(writer, value, fieldNumber) {
  value = asJspbString(value);
  if (value != null) {
    if (HAS_TEXT_ENCODER) value = (cachedUtf8Encoder ||= new TextEncoder()).encode(value);
    else {
      let writeOffset = 0,
        uint8Array = new Uint8Array(3 * value.length);
      for (let h = 0; h < value.length; h++) {
        var codeUnit = value.charCodeAt(h);
        if (codeUnit < 128) uint8Array[writeOffset++] = codeUnit;
        else {
          if (codeUnit < 2048) uint8Array[writeOffset++] = (codeUnit >> 6) | 192;
          else {
            if (codeUnit >= 55296 && codeUnit <= 57343) {
              if (codeUnit <= 56319 && h < value.length) {
                let lowSurrogate = value.charCodeAt(++h);
                if (lowSurrogate >= 56320 && lowSurrogate <= 57343) {
                  codeUnit = (codeUnit - 55296) * 1024 + lowSurrogate - 56320 + 65536;
                  uint8Array[writeOffset++] = (codeUnit >> 18) | 240;
                  uint8Array[writeOffset++] = ((codeUnit >> 12) & 63) | 128;
                  uint8Array[writeOffset++] = ((codeUnit >> 6) & 63) | 128;
                  uint8Array[writeOffset++] = (codeUnit & 63) | 128;
                  continue;
                } else h--;
              }
              codeUnit = 65533;
            }
            uint8Array[writeOffset++] = (codeUnit >> 12) | 224;
            uint8Array[writeOffset++] = ((codeUnit >> 6) & 63) | 128;
          }
          uint8Array[writeOffset++] = (codeUnit & 63) | 128;
        }
      }
      value = writeOffset === uint8Array.length ? uint8Array : uint8Array.subarray(0, writeOffset);
    }
    writeJspbBytes(writer, fieldNumber, value);
  }
}
function writeJspbMessageField(writer, message, fieldNumber, messageMetadata, writerFn) {
  writeJspbSubmessage(writer, fieldNumber, getJspbBackingArray(message, messageMetadata), writerFn);
}
function writeJspbBytesField(writer, value, fieldNumber) {
  value =
    value == null || typeof value == "string" || value instanceof ByteString ? value : undefined;
  if (value != null) {
    writeJspbBytes(writer, fieldNumber, toJspbByteBuffer(value, true).buffer);
  }
}
function createJspbBinaryDeserializer(messageCtor, binaryFields) {
  return (bytes, options) => {
    a: {
      let readerOptions = {
        treatNewDataAsImmutable: true,
      };
      if (options) {
        Object.assign(readerOptions, options);
      }
      bytes = allocJspbBinaryReader(bytes, undefined, undefined, readerOptions);
      try {
        let message = new messageCtor(),
          internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows =
            message.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows;
        getOrCreateJspbReaderFn(binaryFields)(
          internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
          bytes
        );
        var result = message;
        break a;
      } catch (error) {
        if (error instanceof RangeError) throw new SyntaxError();
        throw error;
      } finally {
        freeJspbBinaryReader(bytes);
      }
      result = undefined;
    }
    return result;
  };
}
function createJspbBinarySerializer(binaryFields) {
  return (message) => {
    var jspbBinaryWriter = new JspbBinaryWriter();
    writeJspbMessageFields(
      message.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
      jspbBinaryWriter,
      getOrCreateJspbBinaryMap(
        jspbWriterInfoSymbol,
        bindJspbScalarWriter,
        bindJspbMessageWriter,
        binaryFields
      )
    );
    appendWriterBlock(jspbBinaryWriter, jspbBinaryWriter.encoder_.end());
    message = new Uint8Array(jspbBinaryWriter.totalLength_);
    var blocks_ = jspbBinaryWriter.blocks_,
      length = blocks_.length,
      offset = 0;
    for (let h = 0; h < length; h++) {
      let block = blocks_[h];
      message.set(block, offset);
      offset += block.length;
    }
    jspbBinaryWriter.blocks_ = [message];
    return message;
  };
}
function createJspbJsonDeserializer(messageCtor) {
  return (json) => deserializeJspbJson(messageCtor, json);
}
function setMuxHeadersServiceTarget(message, serviceTarget) {
  return setStringField(message, 1, serviceTarget);
}
function setMuxHeadersId(message, id) {
  return setStringField(message, 4, id);
}
function setTlpAckSegmentNumber(message, segmentNumber) {
  return setJspbField(
    message,
    1,
    segmentNumber == null ? segmentNumber : assertJspbUint32(segmentNumber)
  );
}
function setTlpPort(message, port) {
  if (port != null)
    a: {
      if (!isValidJspbInt64(port)) throw createJspbTypeError("int64");
      switch (typeof port) {
        case "string":
          port = stringToJspbInt64(port);
          break a;
        case "bigint":
          port = toJspbInt64(bigIntAsIntN(64, port));
          break a;
        default:
          port = numberToJspbInt64(port);
          break a;
      }
    }
  return setJspbField(message, 1, port);
}
function setTlpSource(message, source) {
  return setWrapperField(message, 1, source);
}
function setSegmentSeqNumber(message, seqNumber) {
  return setJspbField(message, 1, seqNumber == null ? seqNumber : assertJspbUint32(seqNumber));
}
function setTlpPacketAck(message, ack) {
  return setWrapperField(message, 2, ack);
}
function setTlpSynFlag(message) {
  var tlpSynMessage = new TlpSynMessage();
  return setOneofMessageField(message, 3, SEGMENT_FLAG_ONEOF_FIELDS, tlpSynMessage);
}
function createTlpFinSegment() {
  var tlpSegment = new TlpSegment(),
    tlpFinMessage = new TlpFinMessage();
  return setOneofMessageField(tlpSegment, 4, SEGMENT_FLAG_ONEOF_FIELDS, tlpFinMessage);
}
function n9(message, b) {
  return setWrapperField(message, 6, b);
}
function createMessageChannel(onMessage) {
  var messageChannel = new MessageChannel();
  bindPortMessageHandler(messageChannel.port1, onMessage);
  return messageChannel;
}
function createPortChannel(port, onMessage) {
  bindPortMessageHandler(port, onMessage);
  return new MessagePortChannel(port);
}
function bindPortMessageHandler(port, onMessage) {
  if (onMessage) {
    port.onmessage = (event) => {
      onMessage(new PortChannelMessage(event.data, createPortChannel(event.ports[0])));
    };
  }
}
function coerceInt64ToNumberOrString(value) {
  isSafeInt64(value);
  return isSafeInt64(value) ? Number(value) : String(value);
}
async function waitTimeoutWithAbort(options) {
  return new Promise((resolve, reject) => {
    var signal = options?.signal;
    if (signal) {
      var onAbort = () => {
        clearTimeout(timeoutId);
        reject(
          Error("Timeout aborted", {
            cause: signal.reason,
          })
        );
      };
      if (signal.aborted) {
        onAbort();
        return;
      }
      signal.addEventListener("abort", onAbort, {
        once: true,
      });
    }
    var timeoutId = setTimeout(() => {
      resolve(options?.result);
      if (signal) {
        signal.removeEventListener("abort", onAbort);
      }
    }, 15e3);
  });
}
function sendScfReport(productID, reportType, shimOrigin, message) {
  if (SCF_REPORTING_CONFIG.REPORTING_ENABLED && isScfReportingAllowed(productID)) {
    if (reportType === "heartbeat") {
      var samplingRate = SCF_REPORTING_CONFIG.HEARTBEAT_SAMPLE_RATE;
      var type = "HEARTBEAT";
    } else if (reportType === "network_error") {
      samplingRate = SCF_REPORTING_CONFIG.CRASH_SAMPLE_RATE;
      type = "CRASHED";
    } else throw Error(`Unsupported report type: ${reportType}`);
    if (!(Math.random() > samplingRate)) {
      var reportUrl = SCF_REPORTING_CONFIG.SCF_REPORTING_PRODUCTION_ID;
      if (SCF_REPORTING_CONFIG.TEST_PRODUCT_IDS.includes(productID)) {
        reportUrl = SCF_REPORTING_CONFIG.SCF_REPORTING_TEST_ID;
      }
      var connectionType = undefined,
        effectiveConnectionType = undefined;
      if (SCF_REPORTING_CONFIG.ENABLE_COLLECTING_NETWORK_INFO) {
        effectiveConnectionType = navigator?.connection;
        connectionType =
          effectiveConnectionType?.type ?? effectiveConnectionType?.effectiveType ?? "unknown";
        effectiveConnectionType = effectiveConnectionType?.effectiveType ?? "unknown";
      }
      productID = {
        type: type,
        host: window.location.hostname,
        additionalData: JSON.stringify({
          productID: productID,
          samplingRate: samplingRate,
          shimOrigin: shimOrigin,
          connectionType: connectionType,
          effectiveConnectionType: effectiveConnectionType,
          reportType: reportType,
          message: message,
        }),
      };
      reportUrl = SCF_REPORTING_CONFIG.REPORTING_URL_PREFIX + reportUrl;
      productID = JSON.stringify(productID);
      if (scfReportHooks.sendReport) scfReportHooks.sendReport(reportUrl, productID);
      else
        try {
          navigator.sendBeacon?.(reportUrl, productID);
        } catch (error) {}
    }
  }
}
function isScfReportingAllowed(productID) {
  return (
    SCF_REPORTING_CONFIG.PRODUCT_IDS_ALLOWLIST.includes(productID) ||
    SCF_REPORTING_CONFIG.TEST_PRODUCT_IDS.includes(productID)
  );
}
async function reportScfNetworkError(error, productID, origin, additionalMessage) {
  if (
    error instanceof Error &&
    error.message === Error("Failed to load SafeContentFrame").message
  ) {
    error = [
      origin,
      "https://test-h1023759661.scf.usercontent.goog/test-product/shim.html",
      "https://0test-h1023759661.scf.usercontent.goog/test-product/shim.html",
      "https://safecontentframe.static.usercontent.goog",
      "https://translate.goog/",
    ];
    let reportData = {
        fetch: {},
      },
      fetchPromises = [];
    reportData.additionalMessage = additionalMessage;
    try {
      for (let url of error)
        fetchPromises.push(
          fetch(url, {
            credentials: "omit",
            mode: "no-cors",
            signal: AbortSignal.timeout(1e4),
          })
            .then(() => ({
              url: url,
              result: "success",
            }))
            .catch((error) => ({
              url: url,
              result: error instanceof Error ? error.message : "unknown error",
            }))
        );
      let fetchResults = await Promise.all(fetchPromises);
      for (let { url: url, result: result } of fetchResults) reportData.fetch[url] = result;
    } catch (error) {}
    sendScfReport(productID, "network_error", origin, JSON.stringify(reportData));
  }
}
function ClosureCryptHash() {
  this.blockSize = -1;
}
function ClosureSha2(numHashBlocks_, initHashBlocks_) {
  this.blockSize = -1;
  this.blockSize = 64;
  this.chunk_ = googGlobal.Uint8Array ? new Uint8Array(this.blockSize) : Array(this.blockSize);
  this.total_ = this.inChunk_ = 0;
  this.hash_ = [];
  this.numHashBlocks_ = numHashBlocks_;
  this.initHashBlocks_ = initHashBlocks_;
  this.w_ = googGlobal.Int32Array ? new Int32Array(64) : Array(64);
  if (sha256RoundConstants === undefined) {
    if (googGlobal.Int32Array) {
      sha256RoundConstants = new Int32Array(SHA256_ROUND_CONSTANTS_ARR);
    } else {
      sha256RoundConstants = SHA256_ROUND_CONSTANTS_ARR;
    }
  }
  this.reset();
}
function computeSha2Chunk(hasher) {
  for (var b = hasher.chunk_, words = hasher.w_, d = 0, f = 0; f < b.length;) {
    words[d++] = (b[f] << 24) | (b[f + 1] << 16) | (b[f + 2] << 8) | b[f + 3];
    f = d * 4;
  }
  for (b = 16; b < 64; b++) {
    d = words[b - 15] | 0;
    f = words[b - 2] | 0;
    words[b] =
      ((((words[b - 16] | 0) + (((d >>> 7) | (d << 25)) ^ ((d >>> 18) | (d << 14)) ^ (d >>> 3))) |
        0) +
        (((words[b - 7] | 0) + (((f >>> 17) | (f << 15)) ^ ((f >>> 19) | (f << 13)) ^ (f >>> 10))) |
          0)) |
      0;
  }
  b = hasher.hash_[0] | 0;
  d = hasher.hash_[1] | 0;
  f = hasher.hash_[2] | 0;
  var hashD = hasher.hash_[3] | 0,
    hashE = hasher.hash_[4] | 0,
    hashF = hasher.hash_[5] | 0,
    hashG = hasher.hash_[6] | 0,
    hashH = hasher.hash_[7] | 0;
  for (let n = 0; n < 64; n++) {
    let temp2 =
        ((((b >>> 2) | (b << 30)) ^ ((b >>> 13) | (b << 19)) ^ ((b >>> 22) | (b << 10))) +
          ((b & d) ^ (b & f) ^ (d & f))) |
        0,
      temp1 =
        (((hashH +
          (((hashE >>> 6) | (hashE << 26)) ^
            ((hashE >>> 11) | (hashE << 21)) ^
            ((hashE >>> 25) | (hashE << 7)))) |
          0) +
          ((((((hashE & hashF) ^ (~hashE & hashG)) + (sha256RoundConstants[n] | 0)) | 0) +
            (words[n] | 0)) |
            0)) |
        0;
    hashH = hashG;
    hashG = hashF;
    hashF = hashE;
    hashE = (hashD + temp1) | 0;
    hashD = f;
    f = d;
    d = b;
    b = (temp1 + temp2) | 0;
  }
  hasher.hash_[0] = (hasher.hash_[0] + b) | 0;
  hasher.hash_[1] = (hasher.hash_[1] + d) | 0;
  hasher.hash_[2] = (hasher.hash_[2] + f) | 0;
  hasher.hash_[3] = (hasher.hash_[3] + hashD) | 0;
  hasher.hash_[4] = (hasher.hash_[4] + hashE) | 0;
  hasher.hash_[5] = (hasher.hash_[5] + hashF) | 0;
  hasher.hash_[6] = (hasher.hash_[6] + hashG) | 0;
  hasher.hash_[7] = (hasher.hash_[7] + hashH) | 0;
}
function ClosureSha256() {
  ClosureSha2.call(this, 8, SHA256_INIT_HASH_BLOCKS);
}
async function computeSha256Digest(data, useSubtleCrypto = true) {
  if (useSubtleCrypto && window.crypto?.subtle) {
    data = await crypto.subtle.digest("SHA-256", data);
  } else {
    useSubtleCrypto = new ClosureSha256();
    useSubtleCrypto.update(new Uint8Array(data));
    data = new Uint8Array(useSubtleCrypto.digest()).buffer;
  }
  return data;
}
async function hashScfParts({ useSubtleCrypto = true, parts: parts }) {
  if (parts.length === 0) throw Error("No parts provided");
  if (!scfHashTextEncoder || !scfHashDelimiterBuffer)
    throw Error("TextEncoder not supported in this browser.");
  var buffers = [];
  for (let d = 0; d < parts.length; d++) {
    let part = parts[d];
    if (typeof part === "string") {
      buffers.push(scfHashTextEncoder.encode(part).buffer);
    } else {
      buffers.push(part);
    }
    if (d < parts.length - 1) {
      buffers.push(scfHashDelimiterBuffer);
    }
  }
  parts = concatArrayBuffers(...buffers);
  return await computeSha256Digest(parts, useSubtleCrypto);
}
function generateRandomScfSalt() {
  var uint8Array = new Uint8Array(10);
  crypto.getRandomValues(uint8Array);
  return uint8Array;
}
function encodeUint8ArrayBase36(uint8Array) {
  return uint8Array.reduce((acc, item) => BigInt(256) * acc + BigInt(item), BigInt(0)).toString(36);
}
function concatArrayBuffers(...buffers) {
  var b = 0;
  for (var c of buffers) b += c.byteLength;
  b = new Uint8Array(b);
  c = 0;
  for (let buffer of buffers) {
    b.set(new Uint8Array(buffer), c);
    c += buffer.byteLength;
  }
  return b.buffer;
}
async function computeScfFileHash({
  product: product,
  trustedOrigin: trustedOrigin,
  salt: salt,
  useSubtleCrypto = true,
}) {
  let saltBuffer = salt ? salt : new ArrayBuffer(0),
    digest = await hashScfParts({
      useSubtleCrypto: useSubtleCrypto,
      parts: [product, saltBuffer, trustedOrigin],
    }),
    uint8Array = new Uint8Array(digest);
  return encodeUint8ArrayBase36(uint8Array).padStart(50, "0").slice(0, 50);
}
function buildScfShimUrl(options, shimDomain = "scf.usercontent.goog") {
  var trustedOrigin = options.trustedOrigin,
    product = options.product,
    connectionAllowlistOptions = options.connectionAllowlistOptions;
  shimDomain = `${options.fileHash}-h${options.version}.${shimDomain}`;
  for (var g of shimDomain.split("."));
  options = options.cache ? "&cache=1" : "";
  g = "";
  if (connectionAllowlistOptions !== undefined) {
    g = buildConnectionAllowParam(
      ["blob:*", ...connectionAllowlistOptions.allowUrls],
      connectionAllowlistOptions.allowRedirects
    );
  }
  return `https://${shimDomain}/${product}/shim.html?origin=${encodeURIComponent(trustedOrigin)}${options}${g}`;
}
function buildConnectionAllowParam(allowUrls, allowRedirects) {
  for (let url of allowUrls)
    if (!/^[\x20-\x7e]+$/.test(url))
      throw Error(`Connection allowlist item: '${url}' must be printable ASCII characters.`);
  allowUrls = "(" + allowUrls.map((item) => `"${item.replaceAll('"', "%22")}"`).join(" ") + ")";
  return `&connection_allow=${encodeURIComponent(allowRedirects ? `${allowUrls};redirects=allow` : allowUrls)}`;
}
function isNonNullScfOrigin() {
  var origin = window.origin;
  return (
    typeof origin === "string" &&
    (origin.startsWith("https://") ||
      origin.startsWith("http://") ||
      origin.startsWith("chrome-extension://"))
  );
}
function getScfPdfViewerScript() {
  var a = (cachedPdfViewerScriptProto ||= parsePdfViewerScriptProto(
    '[null,null,null,null,null,"(function(){\'use strict\';var h\\u003d!1;function k(a){if(!a||typeof a!\\u003d\\u003d\\"object\\"\\u0026\\u0026typeof a!\\u003d\\u003d\\"function\\")throw Error(\\"Invalid PDF viewer message\\");var f\\u003da.action,d\\u003da.file,e\\u003da.filename;a\\u003da.urlFragment;if(typeof f!\\u003d\\u003d\\"string\\")throw Error(\\"Invalid PDF viewer message\\");if(a!\\u003d\\u003dvoid 0\\u0026\\u0026typeof a!\\u003d\\u003d\\"string\\")throw Error(\\"Invalid PDF viewer message\\");if(typeof e!\\u003d\\u003d\\"string\\")throw Error(\\"Invalid PDF viewer message\\");if(!(d instanceof ArrayBuffer))throw Error(\\"Invalid PDF viewer message\\");return{action:f,file:d,filename:e,urlFragment:a}}\\nfunction m(a){var {action:f,file:d,filename:e,urlFragment:l}\\u003dk(a.data);if(a.source!\\u003d\\u003dwindow.parent)throw Error(\\"Only messages from parent are allowed\\");var g\\u003da.ports[0];if(f\\u003d\\u003d\\u003d\\"renderPdf\\"\\u0026\\u0026!h){if(d\\u003d\\u003d\\u003dvoid 0)throw Error(\\"Invalid PDF viewer message\\");a\\u003dURL.createObjectURL(new Blob([d],{type:\\"application/pdf\\"}));var b\\u003de\\u003d\\u003d\\u003d\\"__SCF_TEST_NO_PDF_SUPPORT__\\";if(b||navigator.pdfViewerEnabled\\u003d\\u003d\\u003d!1){let c\\u003ddocument.createElement(\\"a\\");c.href\\u003da;c.download\\u003db?\\"test.pdf\\":e.replace(/[^a-zA-Z0-9._-]/g,\\"_\\");c.textContent\\u003d\\n`Download ${c.download}`;c.style.cssText\\u003d\\"background-color: #1a73e8; color: white; text-decoration: none; padding: 10px 24px; border-radius: 4px;\\";document.body.style.cssText\\u003d\\"display: flex; justify-content: center; align-items: center; height: 100vh; font-family: sans-serif; margin: 0;\\";document.body.replaceChildren(c);g\\u0026\\u0026g.postMessage(\\"Native PDF viewer not supported\\")}else b\\u003ddocument.createElement(\\"iframe\\"),a\\u003dnew URL(a),l\\u0026\\u0026(a.hash\\u003dl),b.src\\u003da.href,b.style.cssText\\u003d\\"position:absolute; top:0; left:0; bottom:0; right:0; width:100vw; height:100vh; border:none; margin:0; padding:0; z-index:999999;\\",\\nb.onload\\u003d()\\u003d\\u003e{g\\u0026\\u0026g.postMessage(\\"Iframe with the PDF loaded\\")},document.body.replaceChildren(b);h\\u003d!0;window.removeEventListener(\\"message\\",m)}}window.addEventListener(\\"message\\",m);}).call(this);\\n"]'
  ));
  if (!a) return null;
  a = asJspbString(getJspbField(a, 6, undefined, JSPB_ALLOW_NULL_SENTINEL));
  return a === null || a === undefined ? null : createScript(a);
}
function createIframeTimeoutFn(fullyLoadedPromise, isLoaded) {
  return (timeoutMs) => {
    var promise = new Promise((resolve, reject) => {
      setTimeout(async () => {
        if (isLoaded()) {
          resolve(await fullyLoadedPromise);
        } else {
          reject(Error("The iframe did not finish loading in the specified time"));
        }
      }, timeoutMs);
    });
    return Promise.race([fullyLoadedPromise, promise]);
  };
}
function isSafeContentFrameSupported() {
  var context = safeContentFrameConfig.context ?? window;
  return "BigInt" in context && "TextEncoder" in context;
}
function postScfShimMessage(safeContentFrame, message, origin) {
  if (!safeContentFrame.shimIframe || !safeContentFrame.shimIframe.contentWindow)
    throw Error("Error when accessing iframe.contentWindow");
  var messageChannel = new MessageChannel();
  safeContentFrame.shimIframe.contentWindow.postMessage(message, origin, [messageChannel.port2]);
  return new Promise((resolve) => {
    messageChannel.port1.onmessage = (event) => {
      event = event.data;
      if (event.type === "msg") {
        if (event.message === "Reloading iframe") resolve();
      } else if (event.type === "error") throw Error(event.message);
    };
  });
}
async function renderX(safeContentFrame, body, mimeType, container, options) {
  let withoutSandbox = !!options?.withoutSandbox,
    ignoreUrlFragment = !!options?.ignoreUrlFragment;
  if (safeContentFrame.renderCalled) throw Error("renderX() can only be called once");
  if (!scfRenderTextEncoder) throw Error("TextEncoder not supported in this browser.");
  if (
    !withoutSandbox &&
    safeContentFrame.shimOptions?.pdfViewer?.[PDF_WITH_DOWNLOAD_FALLBACK_SYMBOL] !== undefined &&
    mimeType.toLowerCase() === "application/pdf" &&
    body instanceof ArrayBuffer
  )
    return renderScfPdfWithFallback(
      safeContentFrame,
      body,
      container,
      safeContentFrame.shimOptions.pdfViewer[PDF_WITH_DOWNLOAD_FALLBACK_SYMBOL]
    );
  safeContentFrame.renderCalled = true;
  let sandbox = safeContentFrame.shimOptions?.sandbox ?? DEFAULT_SCF_SANDBOX_FLAGS;
  if (!(mimeType.toLowerCase() === "application/pdf" || withoutSandbox)) {
    safeContentFrame.shimIframe.sandbox.add(...sandbox);
    safeContentFrame.shimIframe.sandbox.add("allow-scripts");
    safeContentFrame.shimIframe.sandbox.add("allow-same-origin");
  }
  let useSubtleCrypto = safeContentFrame.shimOptions?.useSubtleCrypto,
    salt,
    enableBrowserCaching = safeContentFrame.shimOptions?.enableBrowserCaching,
    urlFragment = ignoreUrlFragment ? undefined : safeContentFrame.shimOptions?.urlFragment,
    unsafeDocumentWrite = options?.unsafeDocumentWrite;
  if (enableBrowserCaching) {
    if (enableBrowserCaching === true)
      salt = await hashScfParts({
        useSubtleCrypto: useSubtleCrypto,
        parts: [body, location.pathname],
      });
    else if (typeof enableBrowserCaching === "object" && enableBrowserCaching[CUSTOM_SALT_SYMBOL])
      salt = await computeSha256Digest(
        scfRenderTextEncoder.encode(enableBrowserCaching[CUSTOM_SALT_SYMBOL]).buffer,
        useSubtleCrypto
      );
    else throw Error("enableBrowserCaching must be true or an object with CUSTOM_SALT_SYMBOL");
  } else salt = generateRandomScfSalt().buffer;
  let trustedOrigin = window.origin,
    fileHash = await computeScfFileHash({
      product: safeContentFrame.productID,
      salt: salt,
      useSubtleCrypto: useSubtleCrypto,
      trustedOrigin: trustedOrigin,
      version: Number("1023759661"),
    }),
    src = buildScfShimUrl(
      {
        trustedOrigin: trustedOrigin,
        fileHash: fileHash,
        version: "1023759661",
        product: safeContentFrame.productID,
        cache: !!enableBrowserCaching,
        connectionAllowlistOptions:
          safeContentFrame.shimOptions?.connectionAllowlist?.[CONNECTION_ALLOWLIST_SYMBOL],
      },
      safeContentFrame.shimOptions?.shimDomain?.[SHIM_DOMAIN_SYMBOL] ?? "scf.usercontent.goog"
    ),
    origin = new URL(src).origin;
  if (safeContentFrame.shimBlobUrlFactory !== undefined) {
    let shimBlob = safeContentFrame.shimBlobUrlFactory(src),
      objectURL = URL.createObjectURL(shimBlob);
    safeContentFrame.shimIframe.src = objectURL;
    origin = new URL(objectURL).origin;
  } else safeContentFrame.shimIframe.src = src;
  if (safeContentFrame.shimOptions?.useShadowDom === ENABLE_SHADOW_DOM_SYMBOL) {
    let element = document.createElement("safe-content-frame"),
      shadowRoot = element.attachShadow({
        mode: "open",
      });
    safeContentFrame.shimIframe.part.add("shim-iframe");
    shadowRoot.appendChild(safeContentFrame.shimIframe);
    container.appendChild(element);
  } else container.appendChild(safeContentFrame.shimIframe);
  if (isScfReportingAllowed(safeContentFrame.productID)) {
    let promise = new Promise((resolve, reject) => {
      setTimeout(() => {
        if (safeContentFrame.shimIframe.parentNode && safeContentFrame.shimIframe.contentWindow) {
          reject(Error("Failed to load SafeContentFrame"));
        } else {
          reject(Error("Error when accessing iframe.contentWindow"));
        }
      }, 15e3);
    });
    try {
      await Promise.race([safeContentFrame.attachedPromise, promise]);
    } catch (error) {
      undefined;
      await reportScfNetworkError(error, safeContentFrame.productID, origin, "attachedPromise");
      throw error;
    }
  } else await safeContentFrame.attachedPromise;
  let isLoaded = false,
    frameHandle,
    fullyLoadedPromise = new Promise((resolve) => {
      safeContentFrame.shimIframe.addEventListener(
        "load",
        () => {
          isLoaded = true;
          resolve(frameHandle);
        },
        {
          once: true,
        }
      );
    });
  frameHandle = {
    sendMessage: (message, transfer) => {
      if (!safeContentFrame.shimIframe || !safeContentFrame.shimIframe.contentWindow)
        throw Error("Error when accessing iframe.contentWindow");
      safeContentFrame.shimIframe.contentWindow.postMessage(message, origin, transfer);
    },
    origin: origin,
    fullyLoadedPromise: fullyLoadedPromise,
    fullyLoadedPromiseWithTimeout: createIframeTimeoutFn(fullyLoadedPromise, () => isLoaded),
  };
  let sendShimMessagePromise = postScfShimMessage(
    safeContentFrame,
    {
      body: body,
      mimeType: mimeType,
      salt: salt,
      urlFragment: urlFragment,
      unsafeDocumentWrite: unsafeDocumentWrite,
    },
    origin
  );
  if (isScfReportingAllowed(safeContentFrame.productID)) {
    let promise = new Promise((resolve, reject) => {
      setTimeout(() => {
        if (safeContentFrame.shimIframe.parentNode && safeContentFrame.shimIframe.contentWindow) {
          reject(Error("Failed to load SafeContentFrame"));
        } else {
          reject(Error("Error when accessing iframe.contentWindow"));
        }
      }, 7e3);
    });
    try {
      await Promise.race([sendShimMessagePromise, promise]);
      sendScfReport(safeContentFrame.productID, "heartbeat", origin);
    } catch (error) {
      undefined;
      await reportScfNetworkError(
        error,
        safeContentFrame.productID,
        origin,
        "sendShimMessagePromise"
      );
      throw error;
    }
  } else await sendShimMessagePromise;
  return frameHandle;
}
async function renderScfPdfWithFallback(safeContentFrame, file, container, filename) {
  let urlFragment = safeContentFrame.shimOptions?.urlFragment,
    viewerHtml = `<!DOCTYPE html><html><head><meta charset="utf-8">
    <script>${getScfPdfViewerScript()}\x3c/script></head><body></body></html>`,
    shimHandle = await renderX(
      safeContentFrame,
      viewerHtml,
      "text/html; charset=utf-8",
      container,
      {
        withoutSandbox: true,
        ignoreUrlFragment: true,
      }
    );
  await shimHandle.fullyLoadedPromiseWithTimeout(3e4);
  let isPdfLoaded = false,
    messageChannel = new MessageChannel(),
    pdfHandle,
    fullyLoadedPromise = new Promise((resolve) => {
      messageChannel.port1.onmessage = (event) => {
        if (
          event.data === "Iframe with the PDF loaded" ||
          event.data === "Native PDF viewer not supported"
        ) {
          isPdfLoaded = true;
          resolve(pdfHandle);
        }
      };
    });
  pdfHandle = {
    sendMessage: shimHandle.sendMessage,
    origin: shimHandle.origin,
    fullyLoadedPromise: fullyLoadedPromise,
    fullyLoadedPromiseWithTimeout: createIframeTimeoutFn(fullyLoadedPromise, () => isPdfLoaded),
  };
  shimHandle.sendMessage(
    {
      action: "renderPdf",
      file: file,
      filename: filename,
      urlFragment: urlFragment,
    },
    [messageChannel.port2]
  );
  return pdfHandle;
}
function googDispose(disposable) {
  if (disposable && typeof disposable.dispose == "function") {
    disposable.dispose();
  }
}
function GoogDisposable() {
  this.disposed_ = this.disposed_;
  this.onDisposeCallbacks_ = this.onDisposeCallbacks_;
}
function addOnDisposeCallback(disposable, callback) {
  if (disposable.disposed_) {
    callback();
  } else {
    if (!disposable.onDisposeCallbacks_) {
      disposable.onDisposeCallbacks_ = [];
    }
    disposable.onDisposeCallbacks_.push(callback);
  }
}
function EventId(id) {
  this.id = id;
}
function ClosureEvent(type, target) {
  this.type = type instanceof EventId ? String(type) : type;
  this.currentTarget = this.target = target;
  this.defaultPrevented = this.propagationStopped_ = false;
}
function BrowserEvent(event, currentTarget) {
  ClosureEvent.call(this, event ? event.type : "");
  this.relatedTarget = this.currentTarget = this.target = null;
  this.button =
    this.screenY =
    this.screenX =
    this.clientY =
    this.clientX =
    this.offsetY =
    this.offsetX =
      0;
  this.key = "";
  this.charCode = this.keyCode = 0;
  this.metaKey = this.shiftKey = this.altKey = this.ctrlKey = false;
  this.state = null;
  this.pointerId = 0;
  this.pointerType = "";
  this.timeStamp = 0;
  this.event_ = null;
  if (event) {
    this.init(event, currentTarget);
  }
}
function isGoogListenable(obj) {
  return !(!obj || !obj[CLOSURE_LISTENABLE_PROP_]);
}
function ClosureEventListener(listener, src, type, capture, handler) {
  this.listener = listener;
  this.proxy = null;
  this.src = src;
  this.type = type;
  this.capture = !!capture;
  this.handler = handler;
  this.key = ++listenerKeyCounter_;
  this.removed = this.callOnce = false;
}
function markAsRemoved(listener) {
  listener.removed = true;
  listener.listener = null;
  listener.proxy = null;
  listener.src = null;
  listener.handler = null;
}
function googObjectForEach(keys_, fn, thisArg) {
  for (let key in keys_) fn.call(thisArg, keys_[key], key, keys_);
}
function googObjectExtend(target, source) {
  for (let f = 1; f < arguments.length; f++) {
    var sourceObj = arguments[f];
    for (key in sourceObj) target[key] = sourceObj[key];
    for (let protoIdx = 0; protoIdx < PROTOTYPE_FIELDS_.length; protoIdx++) {
      var key = PROTOTYPE_FIELDS_[protoIdx];
      if (Object.prototype.hasOwnProperty.call(sourceObj, key)) {
        target[key] = sourceObj[key];
      }
    }
  }
}
function ListenerMap(src) {
  this.src = src;
  this.listeners = {};
  this.typeCount_ = 0;
}
function removeListenerFromMap(eventTargetListeners_, listener) {
  var type = listener.type;
  if (
    type in eventTargetListeners_.listeners &&
    arrayRemove(eventTargetListeners_.listeners[type], listener)
  ) {
    markAsRemoved(listener);
    if (eventTargetListeners_.listeners[type].length == 0) {
      delete eventTargetListeners_.listeners[type];
      eventTargetListeners_.typeCount_--;
    }
  }
}
function getListenerFromMap(listenerMap, type, listener, capture, handler) {
  listenerMap = listenerMap.listeners[type.toString()];
  type = -1;
  if (listenerMap) {
    type = findListenerIndex(listenerMap, listener, capture, handler);
  }
  return type > -1 ? listenerMap[type] : null;
}
function findListenerIndex(listeners, listener, capture, handler) {
  for (let f = 0; f < listeners.length; ++f) {
    let entry = listeners[f];
    if (
      !entry.removed &&
      entry.listener == listener &&
      entry.capture == !!capture &&
      entry.handler == handler
    )
      return f;
  }
  return -1;
}
function googEventsListen(src, type, listener, options, handler) {
  if (options && options.once) return googEventsListenOnce(src, type, listener, options, handler);
  if (Array.isArray(type)) {
    for (let g = 0; g < type.length; g++)
      googEventsListen(src, type[g], listener, options, handler);
    return null;
  }
  listener = wrapListener(listener);
  return isGoogListenable(src)
    ? src.listen(type, listener, googIsObject(options) ? !!options.capture : !!options, handler)
    : googEventsListen_(src, type, listener, false, options, handler);
}
function googEventsListen_(src, type, listener, proxy, options, handler) {
  if (!type) throw Error("Invalid event type");
  var capture = googIsObject(options) ? !!options.capture : !!options,
    listenerMap = getListenerMap(src);
  if (!listenerMap) {
    src[LISTENER_MAP_PROP_] = listenerMap = new ListenerMap(src);
  }
  listener = listenerMap.add(type, listener, proxy, capture, handler);
  if (listener.proxy) return listener;
  proxy = googEventsGetProxy();
  listener.proxy = proxy;
  proxy.src = src;
  proxy.listener = listener;
  if (src.addEventListener) {
    if (!PASSIVE_EVENTS) options = capture;
    if (options === undefined) options = false;
    src.addEventListener(type.toString(), proxy, options);
  } else if (src.attachEvent) src.attachEvent(getOnString_(type.toString()), proxy);
  else if (src.addListener && src.removeListener) src.addListener(proxy);
  else throw Error("addEventListener and attachEvent are unavailable.");
  listenerCountEstimate_++;
  return listener;
}
function googEventsGetProxy() {
  function proxy(event) {
    return eventHandler.call(proxy.src, proxy.listener, event);
  }
  var eventHandler = handleBrowserEvent;
  return proxy;
}
function googEventsListenOnce(src, type, listener, options, handler) {
  if (Array.isArray(type)) {
    for (let g = 0; g < type.length; g++)
      googEventsListenOnce(src, type[g], listener, options, handler);
    return null;
  }
  listener = wrapListener(listener);
  return isGoogListenable(src)
    ? src.eventTargetListeners_.add(
        String(type),
        listener,
        true,
        googIsObject(options) ? !!options.capture : !!options,
        handler
      )
    : googEventsListen_(src, type, listener, true, options, handler);
}
function googEventsUnlisten(src, type, listener, options, handler) {
  if (Array.isArray(type))
    for (let g = 0; g < type.length; g++)
      googEventsUnlisten(src, type[g], listener, options, handler);
  else {
    options = googIsObject(options) ? !!options.capture : !!options;
    listener = wrapListener(listener);
    if (isGoogListenable(src))
      src.eventTargetListeners_.remove(String(type), listener, options, handler);
    else if (
      src &&
      (src = getListenerMap(src)) &&
      (type = getListenerFromMap(src, type, listener, options, handler))
    )
      unlistenByKey(type);
  }
}
function unlistenByKey(listenerKey) {
  if (typeof listenerKey !== "number" && listenerKey && !listenerKey.removed) {
    var src = listenerKey.src;
    if (isGoogListenable(src)) removeListenerFromMap(src.eventTargetListeners_, listenerKey);
    else {
      var c = listenerKey.type,
        proxy = listenerKey.proxy;
      if (src.removeEventListener) {
        src.removeEventListener(c, proxy, listenerKey.capture);
      } else {
        if (src.detachEvent) {
          src.detachEvent(getOnString_(c), proxy);
        } else {
          if (src.addListener && src.removeListener) {
            src.removeListener(proxy);
          }
        }
      }
      listenerCountEstimate_--;
      if ((c = getListenerMap(src))) {
        removeListenerFromMap(c, listenerKey);
        if (c.typeCount_ == 0) {
          c.src = null;
          src[LISTENER_MAP_PROP_] = null;
        }
      } else {
        markAsRemoved(listenerKey);
      }
    }
  }
}
function getOnString_(type) {
  return type in onStringMap_ ? onStringMap_[type] : (onStringMap_[type] = "on" + type);
}
function handleBrowserEvent(listenerEntry, event) {
  if (listenerEntry.removed) listenerEntry = true;
  else {
    event = new BrowserEvent(event, this);
    let listener = listenerEntry.listener,
      handler = listenerEntry.handler || listenerEntry.src;
    if (listenerEntry.callOnce) {
      unlistenByKey(listenerEntry);
    }
    listenerEntry = listener.call(handler, event);
  }
  return listenerEntry;
}
function getListenerMap(src) {
  src = src[LISTENER_MAP_PROP_];
  return src instanceof ListenerMap ? src : null;
}
function wrapListener(listener) {
  if (typeof listener === "function") return listener;
  if (!listener[handleEventWrapperKey]) {
    listener[handleEventWrapperKey] = function (event) {
      return listener.handleEvent(event);
    };
  }
  return listener[handleEventWrapperKey];
}
function ClosureEventTarget() {
  GoogDisposable.call(this);
  this.eventTargetListeners_ = new ListenerMap(this);
  this.actualEventTarget_ = this;
  this.parentEventTarget_ = null;
}
function dispatchListeners(target, type, capture, event) {
  type = target.eventTargetListeners_.listeners[String(type)];
  if (!type) return true;
  type = type.concat();
  var result = true;
  for (let g = 0; g < type.length; ++g) {
    let listenerEntry = type[g];
    if (listenerEntry && !listenerEntry.removed && listenerEntry.capture == capture) {
      let listener = listenerEntry.listener,
        handler = listenerEntry.handler || listenerEntry.src;
      if (listenerEntry.callOnce) {
        removeListenerFromMap(target.eventTargetListeners_, listenerEntry);
      }
      result = listener.call(handler, event) !== false && result;
    }
  }
  return result && !event.defaultPrevented;
}
function setSnapshotPort(snapshot, port) {
  return setJspbInt32Field(snapshot, 1, port);
}
function setSnapshotState(snapshot, state) {
  return setJspbField(snapshot, 2, state == null ? state : assertJspbEnum(state));
}
function setSnapshotRecvNext(snapshot, recvNext) {
  return setJspbInt32Field(snapshot, 3, recvNext);
}
function setSnapshotSendNext(snapshot, sendNext) {
  return setJspbInt32Field(snapshot, 4, sendNext);
}
function setSnapshotSendUnacked(snapshot, sendUnacked) {
  return setJspbInt32Field(snapshot, 5, sendUnacked);
}
function setSnapshotSendQueue(snapshot, sendQueue) {
  return setJspbRepeatedMessageField(snapshot, 6, sendQueue);
}
function setSnapshotReceiveQueue(snapshot, receiveQueue) {
  return setJspbRepeatedMessageField(snapshot, 7, receiveQueue);
}
function StructNode(JSC$20915_key_, JSC$20915_value_) {
  this.JSC$20915_key_ = JSC$20915_key_;
  this.JSC$20915_value_ = JSC$20915_value_;
}
function hasQueuedSegment(receiveQueue, segmentNumber) {
  return receiveQueue.nodes_.some((item) => item.getKey() == segmentNumber);
}
function ClosureQueue() {
  this.front_ = [];
  this.back_ = [];
}
function flipQueueBuffers(queue) {
  if (queue.front_.length === 0) {
    queue.front_ = queue.back_;
    queue.front_.reverse();
    queue.back_ = [];
  }
}
function emitSocketSnapshot(socket) {
  if (socket.JSC$20930_snapshotEnabled) {
    socket.dispatchEvent(new SocketSnapshotEvent(buildTlpSocketSnapshot(socket)));
  }
}
function enqueueSendSegments(socket, ...segments) {
  for (let segment of segments) socket.sendQueueInternal.enqueue(segment);
  emitSocketSnapshot(socket);
}
function mutateReceiveQueue(socket, mutator) {
  mutator = mutator(socket.receiveQueueInternal);
  emitSocketSnapshot(socket);
  return mutator;
}
function buildTlpSocketSnapshot(socket) {
  return setSnapshotReceiveQueue(
    setSnapshotSendQueue(
      setSnapshotSendUnacked(
        setSnapshotSendNext(
          setSnapshotRecvNext(
            setSnapshotState(
              setSnapshotPort(new TlpSocketSnapshot(), socket.port),
              socket.getState()
            ),
            socket.recvNext
          ),
          socket.sendNext
        ),
        socket.sendUnacked
      ),
      socket.sendQueueInternal.getValues()
    ),
    socket.receiveQueue.getValues().map((item) => {
      var c = new TlpReceivedSegment();
      item = setJspbInt32Field(c, 1, item.segmentNumber).setData(item.data);
      c = item.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows;
      var arrayState = c[jspbArrayStateKey] | 0;
      return isMessageImmutable(item, arrayState)
        ? item
        : prepareJspbArrayForCow(item, c, arrayState)
          ? cloneJspbWithArray(item, c)
          : new item.constructor(cloneJspbArray(c, arrayState, true));
    })
  );
}
async function dispatchSocketEstablishedAsync(socket) {
  var socketEstablishedEvent = new SocketEstablishedEvent();
  await Promise.resolve().then(() => {
    socket.dispatchEvent(socketEstablishedEvent);
  });
}
function addSocketClosingCallback(socket, callback) {
  socket.closingCallbacks.push(callback);
  return () => {
    var index = socket.closingCallbacks.indexOf(callback);
    if (index >= 0) {
      socket.closingCallbacks.splice(index, 1);
    }
  };
}
function EventHandler(handler_) {
  GoogDisposable.call(this);
  this.handler_ = handler_;
  this.keys_ = {};
}
function eventHandlerListenOnce(eventHandler, src, type, listener, options, handler) {
  if (Array.isArray(type))
    for (let h = 0; h < type.length; h++)
      eventHandlerListenOnce(eventHandler, src, type[h], listener, options, handler);
  else if (
    (src = googEventsListenOnce(
      src,
      type,
      listener || eventHandler.handleEvent,
      options,
      handler || eventHandler.handler_ || eventHandler
    ))
  )
    eventHandler.keys_[src.key] = src;
}
function eventHandlerUnlisten(eventHandler, target, eventType, listener, capture, handlerScope) {
  if (Array.isArray(eventType))
    for (let h = 0; h < eventType.length; h++)
      eventHandlerUnlisten(eventHandler, target, eventType[h], listener, capture, handlerScope);
  else {
    listener = listener || eventHandler.handleEvent;
    capture = googIsObject(capture) ? !!capture.capture : !!capture;
    handlerScope = handlerScope || eventHandler.handler_ || eventHandler;
    listener = wrapListener(listener);
    capture = !!capture;
    eventType = isGoogListenable(target)
      ? getListenerFromMap(
          target.eventTargetListeners_,
          String(eventType),
          listener,
          capture,
          handlerScope
        )
      : target
        ? (target = getListenerMap(target))
          ? getListenerFromMap(target, eventType, listener, capture, handlerScope)
          : null
        : null;
    if (eventType) {
      unlistenByKey(eventType);
      delete eventHandler.keys_[eventType.key];
    }
  }
}
function defaultOnRetryNoop() {}
function defaultInitialSequenceNumber() {
  return 0;
}
function teardownSocket(transport, socket) {
  transport.sockets.delete(socket.port);
  socket.setState(1);
}
function flushTlpSendQueue(transport, socket) {
  for (
    ;
    socket.sendNext < socket.sendUnacked + transport.windowSize && socket.sendQueueLength > 0;
  ) {
    var segment = socket;
    if (segment.sendQueueInternal.isEmpty()) segment = undefined;
    else {
      var sendQueue = segment.sendQueueInternal;
      flipQueueBuffers(sendQueue);
      sendQueue = sendQueue.front_.pop();
      emitSocketSnapshot(segment);
      segment = sendQueue;
    }
    if (!segment) break;
    setSegmentSeqNumber(segment, socket.sendNext++);
    transmitSegment(transport, socket, segment);
  }
}
function createTlpSocket(transport, port) {
  var tlpSocket = new TlpSocket(transport, port);
  tlpSocket.JSC$20930_snapshotEnabled = false;
  addOnDisposeCallback(tlpSocket, () => {
    setTimeout(() => {
      transport.ports.release(tlpSocket.port);
    }, 0);
  });
  var snapshotListener = () => {};
  transport.JSC$20996_eventHandler.listen(tlpSocket, SOCKET_SNAPSHOT_EVENT_ID, snapshotListener);
  addOnDisposeCallback(tlpSocket, () => {
    eventHandlerUnlisten(
      transport.JSC$20996_eventHandler,
      tlpSocket,
      SOCKET_SNAPSHOT_EVENT_ID,
      snapshotListener
    );
  });
  transport.sockets.set(tlpSocket.port, tlpSocket);
  return tlpSocket;
}
function transmitSegment(transport, socket, segment, skipRetransmit = false) {
  if (!skipRetransmit) {
    socket.unackedSegments.set(getTlpSequenceNumber(segment) ?? 0, segment);
  }
  sendTlpSegmentWithRetry(transport, socket, segment, 0, skipRetransmit);
}
function connectTlpSocket(transport) {
  a: {
    var socket = transport.ports;
    if (socket.usedPorts.size >= MAX_LEASEABLE_TLP_PORTS)
      throw Error("All ports have been leased.");
    for (;;) {
      var c = Math.floor(Math.random() * 100001);
      if (!RESERVED_TLP_PORTS.has(c) && !socket.usedPorts.has(c)) {
        socket.usedPorts.add(c);
        socket = c;
        break a;
      }
    }
    socket = undefined;
  }
  socket = createTlpSocket(transport, socket);
  transport.initialSendSeg = transport.initialSequenceNumberFactory();
  socket.sendUnacked = transport.initialSendSeg;
  socket.sendNext = transport.initialSendSeg + 1;
  socket.setState(3);
  c = n9(
    setTlpSynFlag(setSegmentSeqNumber(new TlpSegment(), transport.initialSendSeg)),
    setTlpSource(new TlpRoutingHeader(), setTlpPort(new TlpEndpoint(), socket.port))
  );
  transmitSegment(transport, socket, c);
  return socket;
}
function clearRetransmitTimer(socket) {
  if (socket.retransmitTimer !== null) {
    clearTimeout(socket.retransmitTimer.timeoutId);
    socket.retransmitTimer = null;
  }
}
function startRetransmitTimer(transport, socket, retryCount) {
  clearRetransmitTimer(socket);
  var timeoutId = setTimeout(() => {
    socket.retransmitTimer = null;
    if (socket.getState() !== 1) {
      var segment = socket.unackedSegments.get(socket.sendUnacked);
      if (segment) {
        sendTlpSegmentWithRetry(transport, socket, segment, retryCount + 1, false);
      }
    }
  }, transport.retransmissionInterval);
  socket.retransmitTimer = {
    timeoutId: timeoutId,
    retryCount: retryCount,
  };
}
function acknowledgeSegment(transport, socket, segmentNumber) {
  if (socket.unackedSegments.delete(segmentNumber) && segmentNumber === socket.sendUnacked) {
    for (
      socket.sendUnacked++;
      !socket.unackedSegments.has(socket.sendUnacked) && socket.sendUnacked < socket.sendNext;
    )
      socket.sendUnacked++;
    clearRetransmitTimer(socket);
    if (socket.unackedSegments.size > 0) {
      startRetransmitTimer(transport, socket, 0);
    }
  }
}
function flushTlpReceiveQueue(transport, socket) {
  for (
    var isConnected = socket.getState() === 5;
    !socket.receiveQueue.isEmpty() &&
    socket.receiveQueue.peek().segmentNumber === socket.recvNext &&
    isConnected;
  ) {
    let queuedSegment = mutateReceiveQueue(socket, (queue) => queue.remove());
    if (queuedSegment.segmentNumber !== socket.recvNext)
      throw Error("Encountered out of order data");
    socket.dispatchEvent(new SocketDataEvent(queuedSegment.data));
    transport.dispatchEvent(new TransportDataEvent(queuedSegment.data));
    socket.recvNext++;
  }
}
function scheduleSocketCloseTimer(transport, socket) {
  socket.closeTimerId = setTimeout(() => {
    teardownSocket(transport, socket);
  }, transport.retransmissionInterval * transport.maxRetries);
}
function handleTlpAck(transport, socket, segmentNumber) {
  switch (socket.getState()) {
    case 3:
    case 4:
      if (segmentNumber !== transport.initialSendSeg) break;
      acknowledgeSegment(transport, socket, segmentNumber);
      socket.setState(5);
      break;
    case 5:
    case 6:
    case 7:
    case 9:
      acknowledgeSegment(transport, socket, segmentNumber);
      flushTlpSendQueue(transport, socket);
      if (socket.getState() === 6 && segmentNumber === socket.sendNext - 1) socket.setState(7);
      break;
    case 8:
      acknowledgeSegment(transport, socket, segmentNumber);
      if (segmentNumber === socket.sendNext - 1) {
        socket.setState(10);
        scheduleSocketCloseTimer(transport, socket);
      }
      break;
    case 11:
      acknowledgeSegment(transport, socket, segmentNumber);
      if (segmentNumber === socket.sendNext - 1) teardownSocket(transport, socket);
  }
}
function receiveTlpDataSegment(transport, socket, segmentNumber, data) {
  if (socket.getState() === 5) {
    if (socket.recvNext <= segmentNumber && !hasQueuedSegment(socket.receiveQueue, segmentNumber)) {
      mutateReceiveQueue(
        socket,
        (queue) =>
          void queue.enqueue(segmentNumber, {
            segmentNumber: segmentNumber,
            data: data,
          })
      );
    }
    var ackSegment = n9(
      setTlpPacketAck(
        setSegmentSeqNumber(new TlpSegment(), socket.sendNext - 1),
        setTlpAckSegmentNumber(new TlpAckMessage(), segmentNumber)
      ),
      setTlpSource(new TlpRoutingHeader(), setTlpPort(new TlpEndpoint(), socket.port))
    );
    transmitSegment(transport, socket, ackSegment, true);
    flushTlpReceiveQueue(transport, socket);
  }
}
function sendTlpSegmentWithRetry(transport, socket, segment, retryCount, skipRetransmit) {
  transport.onRetry(retryCount);
  getTlpSequenceNumber(segment);
  if (retryCount >= transport.maxRetries) {
    clearRetransmitTimer(socket);
    teardownSocket(transport, socket);
  } else {
    if (!(skipRetransmit || socket.retransmitTimer !== null)) {
      startRetransmitTimer(transport, socket, retryCount);
    }
    try {
      transport.nativeTransport.send(transport.serializer.serializeMessage(segment));
    } catch (error) {}
  }
}
function createParentTlpTransportFactory(a) {
  var parent = window.parent,
    parameters = DEFAULT_TLP_PARAMETERS;
  return (channelName) => {
    if (channelName === "") throw Error("Empty string not allowed.");
    var nativeTransport = new XChannelNativeTransport(channelName, parent, a);
    return new TlpTransport(nativeTransport, {
      channelName: channelName,
      parameters: parameters,
    });
  };
}
function createMemoizedTransportMap() {
  var memoizedMap = new MemoizedMap((factoryFn) => new MemoizedMap((arg) => factoryFn(arg)));
  memoizedTransportMaps.add(memoizedMap);
  return (fn, key) => memoizedMap.get(fn).get(key);
}
async function G9() {}
async function recordStreamDataMetric(a, promise) {
  var c = (a = identity);
  try {
    c(await a(promise));
    G9();
  } finally {
    a();
  }
}
async function recordStreamMessageMetric(promise) {
  await promise;
  G9();
}
function closeStreamByReceivedFrame(stateMachine) {
  stateMachine.setState("CLOSED");
  stateMachine.callbacks.onClosedByReceivedFrame();
}
function transitionMuxStreamOnSend(stateMachine, frame) {
  if (
    hasJspbMessageField(frame, 4) &&
    stateMachine.state !== "CLOSED_REMOTE" &&
    stateMachine.state !== "OPEN"
  ) {
    stateMachine.callbacks.onError(
      new StreamError(`Data cannot be sent because the stream is in ${stateMachine.state} state.`)
    );
    return false;
  }
  switch (stateMachine.state) {
    case "IDLE":
      return hasJspbMessageField(frame, 3)
        ? true
        : (stateMachine.callbacks.onError(
            new StreamError("Headers must be sent before any other frames.")
          ),
          false);
    case "OPEN":
      if (coerceJspbBoolean(getJspbField(frame, 2)) != null) stateMachine.setState("CLOSED_LOCAL");
      else if (hasJspbMessageField(frame, 5)) stateMachine.setState("CLOSED");
      return true;
    case "CLOSED_LOCAL":
      if (hasJspbMessageField(frame, 5)) {
        stateMachine.setState("CLOSED");
        return true;
      }
      stateMachine.callbacks.onError(
        new StreamError(
          "A stream that is in the CLOSED_LOCAL state can only send a StopStream frame."
        )
      );
      return false;
    case "CLOSED_REMOTE":
      if (coerceJspbBoolean(getJspbField(frame, 2)) != null || hasJspbMessageField(frame, 5))
        stateMachine.setState("CLOSED");
      return true;
    case "CLOSED":
      stateMachine.callbacks.onError(
        new StreamError("A stream that is in the CLOSED state cannot send frames.")
      );
      return false;
    default:
      return false;
  }
}
function emitStreamEvent(stream, eventType, payload) {
  if (stream.callbacks.has(eventType)) {
    stream.callbacks.get(eventType).forEach((item) => {
      item(payload);
    });
  }
}
function sendMuxStreamFrame(stream, frame) {
  var identifier = stream.getIdentifier();
  setJspbInt32Field(frame, 6, identifier);
  if (transitionMuxStreamOnSend(stream.stateMachine, frame)) {
    frame = stream.frameSerializer.serializeMessage(frame);
    try {
      stream.socket.send(frame);
    } catch (error) {
      if (error instanceof Error) {
        stream.reportError(error);
      } else {
        if (typeof error === "string") {
          stream.reportError(Error(error));
        } else {
          stream.reportError(
            Error("An unexpected error occurred while attempting to send frame over socket.")
          );
        }
      }
    }
  }
}
function googTimerCallOnce(listener, delay) {
  if (typeof listener !== "function")
    if (listener && typeof listener.handleEvent == "function")
      listener = listener.handleEvent.bind(listener);
    else throw Error("Invalid listener argument");
  return Number(delay) > 2147483647 ? -1 : googGlobal.setTimeout(listener, delay || 0);
}
function startStreamConnectionTimer(stream) {
  stream.connectionTimerId = googTimerCallOnce(() => {
    stream.reportError(new ConnectionTimeoutError());
    stream.close();
  }, stream.options.connectionTimeout ?? 3e3);
  runWhenSocketOpen(stream, () => {
    if (stream.connectionTimerId !== null) {
      googGlobal.clearTimeout(stream.connectionTimerId);
      stream.connectionTimerId = null;
    }
  });
  stream.on("ERROR", () => {
    if (stream.connectionTimerId !== null) {
      googGlobal.clearTimeout(stream.connectionTimerId);
      stream.connectionTimerId = null;
    }
  });
}
function runWhenSocketOpen(stream, callback) {
  if (stream.socket.getState() === 5) {
    callback();
  } else {
    if (stream.socket.getState() === 3) {
      eventHandlerListenOnce(
        stream.JSC$21077_eventHandler,
        stream.socket,
        SOCKET_ESTABLISHED_EVENT_ID,
        callback
      );
    } else {
      stream.reportError(new StreamError("Connection has closed."));
      if (stream.getState() !== "CLOSED") {
        stream.close();
      }
    }
  }
}
async function deferToMicrotask(callback) {
  await Promise.resolve();
  callback();
}
function validatePositiveTimeout(timeout) {
  if (timeout && timeout <= 0) throw new ValidationError();
}
function attachStreamSocketListener(socket, frameSerializer, stream) {
  var eventHandler = new EventHandler();
  addOnDisposeCallback(stream, googPartial(googDispose, eventHandler));
  eventHandler.listen(socket, SOCKET_DATA_EVENT_ID, (frame) => {
    frame = frameSerializer.deserializeMessage(frame.data);
    if (frame.getIdentifier() === stream.getIdentifier())
      if (getJspbIntField(frame, 6) != null) {
        if (getJspbIntField(frame, 6) != null && frame.getIdentifier() === 0)
          stream.reportError(new StreamError("0 is a reserved stream ID."));
        else if (frame.getIdentifier() !== stream.getIdentifier())
          stream.reportError(
            new StreamError("Received frame with identifier that does not match this stream.")
          );
        else {
          if (hasJspbMessageField(frame, 3)) {
            var g = getJspbWrapperField(frame, MuxStreamHeaders, 3);
            if (hasJspbMessageField(g, 3)) {
              emitStreamEvent(stream, "STATUS", g.getStatus());
            } else {
              stream.reportError(new StreamError("Did not receive status from server endpoint."));
            }
          } else if (hasJspbMessageField(frame, 4)) {
            g = frame.getData();
            var canReceiveData = stream.stateMachine;
            canReceiveData =
              canReceiveData.state === "CLOSED_LOCAL" || canReceiveData.state === "OPEN";
            var state = stream.getState();
            if (canReceiveData) {
              if (stream.dataSerializer) {
                recordStreamDataMetric(g.getData().length, stream.metricMetadataResolver.promise);
                recordStreamMessageMetric(stream.metricMetadataResolver.promise);
                g = stream.dataSerializer.deserializeMessage(g.getData());
                emitStreamEvent(stream, "DATA", g);
              } else {
                stream.reportError(new StreamError("Data serializer was not provided."));
              }
            } else {
              stream.reportError(
                new StreamError(`Data cannot be received because the stream is in ${state} state.`)
              );
            }
          }
          g = stream.stateMachine;
          switch (g.state) {
            case "IDLE":
              if (!hasJspbMessageField(frame, 3))
                g.callbacks.onError(
                  new StreamError("Headers must be received before any other frames.")
                );
              break;
            case "OPEN":
              if (coerceJspbBoolean(getJspbField(frame, 2)) != null) g.setState("CLOSED_REMOTE");
              else if (hasJspbMessageField(frame, 5)) closeStreamByReceivedFrame(g);
              break;
            case "CLOSED_LOCAL":
              if (
                coerceJspbBoolean(getJspbField(frame, 2)) != null ||
                hasJspbMessageField(frame, 5)
              )
                closeStreamByReceivedFrame(g);
              break;
            case "CLOSED_REMOTE":
              if (hasJspbMessageField(frame, 5)) closeStreamByReceivedFrame(g);
              else
                g.callbacks.onError(
                  new StreamError(
                    "A stream that is in the CLOSED_REMOTE state can only receive a StopStream frame."
                  )
                );
              break;
            case "CLOSED":
              g.callbacks.onError(
                new StreamError("A stream that is in the CLOSED state cannot receive frames.")
              );
          }
        }
      } else stream.reportError(new StreamError("Frames must be associated with a stream."));
  });
}
function openMuxStream(muxClient) {
  var socket = muxClient.getSocket(),
    frameSerializer = new SerializerFactory().create(
      MuxStreamFrame,
      serializeMuxStreamFrame,
      deserializeMuxStreamFrame
    ),
    stream = muxClient.createStream(socket, frameSerializer, muxClient.serializer, {
      connectionTimeout: muxClient.options.connectionTimeout,
    });
  muxClient.JSC$21087_activeStreams.add(stream);
  addOnDisposeCallback(stream, () => {
    muxClient.JSC$21087_activeStreams.delete(stream);
  });
  attachStreamSocketListener(socket, frameSerializer, stream);
  return stream;
}
async function sendStreamHeadersAndPayload(headers, payload, stream) {
  stream.metricMetadataResolver.resolve({
    serviceTarget: getStringFieldWithDefault(headers, 1),
    id: getStringFieldWithDefault(headers, 4),
  });
  stream.sendHeaders(headers);
  stream.emit(payload, true);
}
function generateStreamRequestUuid() {
  for (var chars = Array(36), randomBits = 0, nibble, d = 0; d < 36; d++) {
    if (d == 8 || d == 13 || d == 18 || d == 23) chars[d] = "-";
    else if (d == 14) chars[d] = "4";
    else {
      if (randomBits <= 2) randomBits = (33554432 + Math.random() * 16777216) | 0;
      nibble = randomBits & 15;
      randomBits >>= 4;
      chars[d] = ALPHANUMERIC_CHARS[d == 19 ? (nibble & 3) | 8 : nibble];
    }
  }
  return chars.join("");
}
function composeStreamInterceptors(handler, interceptors) {
  for (let interceptor of interceptors) {
    let nextHandler = handler;
    handler = (request) => interceptor.intercept(request, nextHandler);
  }
  return handler;
}
function startStreamingRpcCall(muxClient, serviceTarget, payload) {
  var requestId = generateStreamRequestUuid();
  serviceTarget = setMuxHeadersId(
    setMuxHeadersServiceTarget(new MuxStreamHeaders(), serviceTarget),
    requestId
  );
  G9();
  muxClient = openMuxStream(muxClient);
  sendStreamHeadersAndPayload(serviceTarget, payload, muxClient);
  muxClient.on("STATUS", (status) => {
    if (status.getCode() !== 0) {
      G9();
    }
    G9();
  });
  return muxClient;
}
function areFiniteNumbers(...values) {
  return values.every((item) => typeof item === "number" && Number.isFinite(item));
}
function isValidWindowBounds(bounds) {
  return (
    !!bounds &&
    areFiniteNumbers(bounds.x, bounds.y, bounds.widthPoints, bounds.heightPoints) &&
    bounds.widthPoints > 0 &&
    bounds.heightPoints > 0
  );
}
function normalizePointToWindowUv(point, windowBounds) {
  if (point && isValidWindowBounds(windowBounds) && areFiniteNumbers(point.x, point.y))
    return {
      u: (point.x - windowBounds.x) / windowBounds.widthPoints,
      v: (point.y - windowBounds.y) / windowBounds.heightPoints,
    };
}
function normalizeRectToWindowUv(caret, windowBounds) {
  if (
    caret &&
    isValidWindowBounds(windowBounds) &&
    areFiniteNumbers(caret.x, caret.y, caret.width, caret.height) &&
    !(caret.width < 0 || caret.height < 0)
  )
    return {
      u: (caret.x - windowBounds.x) / windowBounds.widthPoints,
      v: (caret.y - windowBounds.y) / windowBounds.heightPoints,
      w: caret.width / windowBounds.widthPoints,
      h: caret.height / windowBounds.heightPoints,
    };
}
function clampUvRectToUnitBounds(uvRect) {
  var minU = Math.max(0, uvRect.u),
    minV = Math.max(0, uvRect.v),
    maxU = Math.min(1, uvRect.u + uvRect.w);
  uvRect = Math.min(1, uvRect.v + uvRect.h);
  if (!(maxU <= minU || uvRect <= minV))
    return {
      u: minU,
      v: minV,
      w: maxU - minU,
      h: uvRect - minV,
    };
}
function computeDefaultGridLayout(length) {
  if (length <= 1)
    return {
      cols: 1,
      rows: 1,
    };
  if (length === 2)
    return {
      cols: 2,
      rows: 1,
    };
  if (length <= 4)
    return {
      cols: 2,
      rows: 2,
    };
  var cols = Math.ceil(Math.sqrt(length));
  return {
    cols: cols,
    rows: Math.ceil(length / cols),
  };
}
function fitAspectRatioBox(width, height, aspectRatio) {
  if (
    !areFiniteNumbers(width, height, aspectRatio) ||
    width <= 0 ||
    height <= 0 ||
    aspectRatio <= 0
  )
    return {
      width: 0,
      height: 0,
    };
  width = Math.min(width, height * aspectRatio);
  return {
    width: width,
    height: width / aspectRatio,
  };
}
function getCursorPillFlipDirection(
  cursor,
  containerSize,
  pillSize,
  offset = {
    x: 12,
    y: 21,
  }
) {
  return !areFiniteNumbers(cursor.x, cursor.y, containerSize.width, containerSize.height) ||
    containerSize.width <= 0
    ? {
        left: false,
        up: false,
      }
    : {
        left:
          cursor.x + offset.x + pillSize.width > containerSize.width &&
          cursor.x > containerSize.width - cursor.x,
        up:
          cursor.y + offset.y + pillSize.height > containerSize.height &&
          cursor.y > containerSize.height - cursor.y,
      };
}
function computeCursorPillOffset(cursor, containerSize, pillSize) {
  var d = {
      x: 12,
      y: 21,
    },
    cursorPillFlipDirection = getCursorPillFlipDirection(cursor, containerSize, pillSize, d),
    offsetX = cursorPillFlipDirection.left ? -(pillSize.width + 2) : d.x;
  d = cursorPillFlipDirection.up ? -(pillSize.height + 2) : d.y;
  if (
    areFiniteNumbers(cursor.x, cursor.y, containerSize.width, containerSize.height) &&
    containerSize.width > 0
  ) {
    offsetX =
      Math.min(Math.max(cursor.x + offsetX, 0), Math.max(0, containerSize.width - pillSize.width)) -
      cursor.x;
    d =
      Math.min(Math.max(cursor.y + d, 0), Math.max(0, containerSize.height - pillSize.height)) -
      cursor.y;
  }
  return {
    ...cursorPillFlipDirection,
    x: offsetX,
    y: d,
  };
}
function computeOptimalGridDimensions(length, width, height, aspectRatio) {
  if (
    length <= 1 ||
    !areFiniteNumbers(width, height, aspectRatio) ||
    width <= 0 ||
    height <= 0 ||
    aspectRatio <= 0
  )
    return computeDefaultGridLayout(length);
  var cols = 1,
    rows = length,
    bestArea = -1,
    bestEmptyCells = 0;
  for (let candidateCols = 1; candidateCols <= length; candidateCols++) {
    let candidateRows = Math.ceil(length / candidateCols);
    var l = (width - (candidateCols - 1) * 8) / candidateCols,
      m = (height - (candidateRows - 1) * 8) / candidateRows - 28;
    if (l <= 0 || m <= 0) continue;
    l = fitAspectRatioBox(l, m, aspectRatio);
    l = l.width * l.height;
    m = candidateCols * candidateRows - length;
    if (l > bestArea + 0.5 || (Math.abs(l - bestArea) <= 0.5 && m < bestEmptyCells)) {
      cols = candidateCols;
      rows = candidateRows;
      bestArea = l;
      bestEmptyCells = m;
    }
  }
  return bestArea < 0
    ? computeDefaultGridLayout(length)
    : {
        cols: cols,
        rows: rows,
      };
}
function distributeItemsAcrossRows(length2, length) {
  var baseCount = Math.floor(length2 / length);
  return Array.from(
    {
      length: length,
    },
    (d, rowIndex) => baseCount + (rowIndex < length2 % length ? 1 : 0)
  );
}
function getCombinations(items, count) {
  if (count === 0) return [[]];
  if (items.length < count) return [];
  var [first, ...rest] = items;
  return [
    ...getCombinations(rest, count - 1).map((item) => [first, ...item]),
    ...getCombinations(rest, count),
  ];
}
function generateRowIndexPartitions(length, rowCount) {
  rowCount = distributeItemsAcrossRows(length, rowCount);
  if (length > 8) {
    let offset = 0;
    return [
      rowCount.map((length) => {
        var rowIndices = Array.from(
          {
            length: length,
          },
          (k, colIndex) => offset + colIndex
        );
        offset += length;
        return rowIndices;
      }),
    ];
  }
  var partitions = [],
    backtrack = (remainingIndices, remainingSizes, currentPartition) => {
      if (remainingIndices.length === 0) partitions.push(currentPartition);
      else {
        var [firstIndex, ...restIndices] = remainingIndices;
        for (let rowSize of new Set(remainingSizes)) {
          remainingIndices = [...remainingSizes];
          remainingIndices.splice(remainingIndices.indexOf(rowSize), 1);
          for (let chosenIndices of getCombinations(restIndices, rowSize - 1))
            backtrack(
              restIndices.filter((item) => !chosenIndices.includes(item)),
              remainingIndices,
              [...currentPartition, [firstIndex, ...chosenIndices]]
            );
        }
      }
    };
  backtrack(
    Array.from(
      {
        length: length,
      },
      (_item, index) => index
    ),
    rowCount,
    []
  );
  return partitions;
}
function layoutWindowPartitionRows(stableJsonValue, rowPartition, containerSize) {
  var aspectRatios = stableJsonValue.map(
      (item) => item.window.widthPoints / item.window.heightPoints
    ),
    rowHeights = [];
  for (var g of rowPartition) {
    let availableWidth = containerSize.width - 6 * (g.length - 1),
      aspectSum = g.reduce((acc, item) => acc + aspectRatios[item], 0);
    if (availableWidth <= 0 || aspectSum <= 0)
      return {
        placements: [],
        area: 0,
        heights: [],
      };
    rowHeights.push(availableWidth / aspectSum);
  }
  g = rowHeights.reduce((acc, item) => acc + item, 0) + 6 * (rowPartition.length - 1);
  var fitScale = Math.min(1, containerSize.height / g),
    placements = [],
    currentY = (containerSize.height - g * fitScale) / 2,
    area = 0;
  rowPartition.forEach((width, index) => {
    var height = rowHeights[index] * fitScale;
    index =
      width.reduce((acc, item) => acc + aspectRatios[item] * height, 0) +
      6 * fitScale * (width.length - 1);
    index = (containerSize.width - index) / 2;
    for (let windowIndex of width) {
      width = aspectRatios[windowIndex] * height;
      let entry = stableJsonValue[windowIndex];
      placements.push({
        streamId: entry.streamId,
        rect: {
          x: index,
          y: currentY,
          width: width,
          height: height,
        },
        window: entry.window,
        scale: width / entry.window.widthPoints,
      });
      area += width * height;
      index += width + 6 * fitScale;
    }
    currentY += height + 6 * fitScale;
  });
  return {
    placements: placements,
    area: area,
    heights: rowHeights.map((item) => item * fitScale),
  };
}
function computeBestWindowTileLayout(stableJsonValue, containerSize) {
  for (let rowCount = 1; rowCount <= stableJsonValue.length; rowCount++)
    for (let partition of generateRowIndexPartitions(stableJsonValue.length, rowCount)) {
      let layout = layoutWindowPartitionRows(stableJsonValue, partition, containerSize);
      if (layout.heights.length === 0) continue;
      let score =
        layout.area * Math.sqrt(Math.min(...layout.heights) / Math.max(...layout.heights));
      if (!bestLayout || score > bestLayout.score + 0.5)
        var bestLayout = {
          placements: layout.placements,
          score: score,
        };
    }
  return bestLayout ? bestLayout.placements : [];
}
function computeCombinedWindowPlacements(mode, stableJsonValue, containerSize) {
  stableJsonValue = stableJsonValue.filter((item) => isValidWindowBounds(item.window));
  if (
    stableJsonValue.length === 0 ||
    !areFiniteNumbers(containerSize.width, containerSize.height) ||
    containerSize.width <= 0 ||
    containerSize.height <= 0
  )
    return [];
  if (mode === "desktop") {
    let minX = Math.min(...stableJsonValue.map((item) => item.window.x)),
      minY = Math.min(...stableJsonValue.map((item) => item.window.y));
    mode = Math.max(...stableJsonValue.map((item) => item.window.x + item.window.widthPoints));
    let maxY = Math.max(...stableJsonValue.map((item) => item.window.y + item.window.heightPoints)),
      scale = Math.min(containerSize.width / (mode - minX), containerSize.height / (maxY - minY)),
      offsetX = (containerSize.width - (mode - minX) * scale) / 2,
      offsetY = (containerSize.height - (maxY - minY) * scale) / 2;
    return [...stableJsonValue]
      .sort((prev, next) => prev.lastActivityMs - next.lastActivityMs)
      .map((item) => ({
        streamId: item.streamId,
        rect: {
          x: offsetX + (item.window.x - minX) * scale,
          y: offsetY + (item.window.y - minY) * scale,
          width: item.window.widthPoints * scale,
          height: item.window.heightPoints * scale,
        },
        window: item.window,
        scale: scale,
      }));
  }
  return computeBestWindowTileLayout(stableJsonValue, containerSize);
}
function createAgentsLayoutStore() {
  var layoutMode = "stage",
    set = new Set();
  return {
    get: () => layoutMode,
    set: (nextMode) => {
      if (nextMode !== layoutMode) {
        layoutMode = nextMode;
        for (let listener of [...set]) listener();
      }
    },
    subscribe: (subscriber) => {
      set.add(subscriber);
      return () => {
        set.delete(subscriber);
      };
    },
  };
}
function subscribeNoopLayout() {
  return () => {};
}
function getDefaultLayoutMode() {
  return "grid";
}
function AgentsLayoutToggle({ store: store }) {
  var value = React.useSyncExternalStore(
    store?.subscribe ?? subscribeNoopLayout,
    store?.get ?? getDefaultLayoutMode
  );
  return (
    <ToggleGroup
      size="xs"
      aria-label="Layout"
      data-agy-layout={value}
      className="shrink-0"
      value={value}
      onValueChange={(nextValue) => {
        var option = AGENTS_LAYOUT_OPTIONS.find(([optionValue]) => optionValue === nextValue);
        if (option) {
          store.set(option[0]);
        }
      }}
    >
      {AGENTS_LAYOUT_OPTIONS.map(([value, label]) => (
        <ToggleGroup.Item key={value} value={value} data-agy-layout-option={value}>
          {label}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup>
  );
}
function useNoopVisibility() {}
function useDefaultScreenLocked() {
  return false;
}
function useNoopActiveKeys() {}
function useNoopPreviewState() {}
function ActuatorPaneReporter({ provider: provider, visible: visible, onReport: onReport }) {
  (provider.useVisibility ?? useNoopVisibility)(visible);
  var tiles = provider.useTiles(),
    chips = provider.useChips(),
    active = provider.useActive(),
    keys =
      (provider.useActiveKeys ?? useNoopActiveKeys)() ?? (active ? [provider.actuatorType] : []),
    preview = (provider.usePreviewState ?? useNoopPreviewState)(),
    screenLocked = (provider.useScreenLocked ?? useDefaultScreenLocked)();
  visible = JSON.stringify([tiles, chips, active, keys, preview, screenLocked]);
  React.useEffect(() => {
    onReport(provider.actuatorType, {
      tiles: tiles,
      chips: chips,
      active: active,
      keys: keys,
      preview: preview,
      screenLocked: screenLocked,
    });
  }, [visible, provider, onReport]);
  return <></>;
}
function useActuatorPaneReports() {
  var [reports, setReports] = React.useState({}),
    handleReport = React.useCallback((actuatorType, report) => {
      setReports((prevReports) => ({
        ...prevReports,
        [actuatorType]: report,
      }));
    }, []);
  return [reports, handleReport];
}
function ActuatorPaneReporters({ providers: providers, visible: visible, onReport: onReport }) {
  return (
    <>
      {providers.map((provider) => (
        <ActuatorPaneReporter
          key={provider.actuatorType}
          provider={provider}
          visible={visible}
          onReport={onReport}
        />
      ))}
    </>
  );
}
function ActuatorStatusReporter({ provider: provider, onReport: onReport }) {
  var active = provider.useActive(),
    keys =
      (provider.useActiveKeys ?? useNoopActiveKeys)() ?? (active ? [provider.actuatorType] : []),
    statusKey = JSON.stringify([active, keys]);
  React.useEffect(() => {
    onReport(provider.actuatorType, {
      active: active,
      keys: keys,
    });
  }, [statusKey, provider, onReport]);
  return <></>;
}
function useActuatorStatusReports() {
  var [reports, setReports] = React.useState({}),
    handleReport = React.useCallback((actuatorType, report) => {
      setReports((prevReports) => ({
        ...prevReports,
        [actuatorType]: report,
      }));
    }, []);
  return [reports, handleReport];
}
function useElementSize() {
  var [element, setElement] = React.useState(null),
    [size, setSize] = React.useState({
      width: 0,
      height: 0,
    });
  React.useEffect(() => {
    if (element && typeof ResizeObserver !== "undefined") {
      var updateSize = () => {
          setSize((prevSize) =>
            prevSize.width === element.clientWidth && prevSize.height === element.clientHeight
              ? prevSize
              : {
                  width: element.clientWidth,
                  height: element.clientHeight,
                }
          );
        },
        resizeObserver = new ResizeObserver(updateSize);
      resizeObserver.observe(element);
      updateSize();
      return () => {
        resizeObserver.disconnect();
      };
    }
  }, [element]);
  return [setElement, size];
}
function getAverageTileAspect(tiles) {
  tiles = tiles.map((item) => item.aspect).filter((item) => typeof item === "number" && item > 0);
  return tiles.length ? tiles.reduce((acc, item) => acc + item, 0) / tiles.length : 1.6;
}
function getTileDataAttributes(tile) {
  var attributes = {};
  for (let [entryKey, entryValue] of Object.entries(tile.data ?? {})) {
    tile = entryKey;
    let value = entryValue;
    if (/^[a-z][a-z0-9-]*$/.test(tile)) {
      attributes[`data-${tile}`] = value;
    }
  }
  return attributes;
}
function ActuatorTileActions({
  provider: provider,
  tile: tile,
  iconButtons: iconButtons,
  onNote: onNote,
}) {
  return (
    <>
      {tile.canTakeOver && provider.takeOver && (
        <button
          type="button"
          className="agy-tile-takeover shrink-0 px-2 py-0.5 rounded bg-secondary"
          title="Pause this agent; it keeps its place and streams. Resume to continue."
          aria-label="Pause"
          onClick={() => {
            var note = provider.takeOver?.(tile);
            if (note) {
              onNote(note, tile.key);
            }
          }}
        >
          {iconButtons ? <SymbolIcon name="pause" size={14} /> : "Pause"}
        </button>
      )}
      {tile.canHandBack && provider.handBack && (
        <button
          type="button"
          className="agy-tile-handback shrink-0 px-2 py-0.5 rounded bg-secondary"
          title="Resume this agent where it paused"
          aria-label="Resume"
          onClick={() => provider.handBack?.(tile)}
        >
          {iconButtons ? <SymbolIcon name="play_arrow" size={14} /> : "Resume"}
        </button>
      )}
      {tile.stoppable && (
        <button
          type="button"
          className="agy-tile-stop shrink-0 px-2 py-0.5 rounded bg-red-600 text-white"
          title="Stop this agent"
          aria-label="Stop"
          onClick={() => {
            provider.stop(tile);
          }}
        >
          {iconButtons ? <SymbolIcon name="stop_circle" size={14} /> : "Stop"}
        </button>
      )}
      {tile.stopped && <span className="shrink-0 text-muted-foreground">Stopped</span>}
    </>
  );
}
function AgentTileHeaderContent({
  provider: provider,
  tile: tile,
  title: title,
  showAgentLabel = true,
  iconButtons = false,
  onNote: onNote,
}) {
  return (
    <>
      <SymbolIcon className="shrink-0" name={provider.icon} size={14} />
      {tile.color && (
        <span
          className="w-2 h-2 rounded-full shrink-0"
          style={{
            background: tile.color,
          }}
        />
      )}
      {title}
      {tile.agentLabel && showAgentLabel && (
        <span className="truncate shrink min-w-0 text-muted-foreground">{tile.agentLabel}</span>
      )}
      {tile.activityLabel && (
        <span className="agy-tile-activity shrink-0 px-1.5 rounded bg-secondary text-muted-foreground">
          {tile.activityLabel}
        </span>
      )}
      <span className="flex-1" />
      <ActuatorTileActions
        provider={provider}
        tile={tile}
        iconButtons={iconButtons}
        onNote={onNote}
      />
    </>
  );
}
function ActuatorTileCard({
  provider: provider,
  tile: tile,
  focused: focused,
  onFocus: onFocus,
  onNote: onNote,
}) {
  var [ref, headerSize] = useElementSize();
  var headerLayout = headerSize.width;
  headerLayout =
    headerLayout > 0
      ? {
          iconButtons: headerLayout < 340,
          showAgentLabel: headerLayout >= 240,
        }
      : {
          iconButtons: false,
          showAgentLabel: true,
        };
  focused = focused ? "Back to all agents" : "Focus this tile";
  return (
    <div
      className="flex flex-col min-h-0 min-w-0 rounded-md border border-border bg-background overflow-hidden"
      data-agy-tile=""
      data-tile-key={tile.key}
      data-actuator-type={provider.actuatorType}
      data-state={tile.state}
      {...getTileDataAttributes(tile)}
    >
      <div
        ref={ref}
        className="flex items-center gap-2 px-2 py-1 text-xs border-b border-border overflow-hidden"
        data-agy-header={headerLayout.iconButtons ? "compact" : "full"}
      >
        <AgentTileHeaderContent
          provider={provider}
          tile={tile}
          showAgentLabel={headerLayout.showAgentLabel}
          iconButtons={headerLayout.iconButtons}
          onNote={onNote}
          title={
            <button
              type="button"
              className="truncate shrink-0 max-w-full min-w-0 font-medium text-left"
              onClick={onFocus}
              title={
                !headerLayout.showAgentLabel && tile.agentLabel
                  ? `${tile.title} \u00b7 ${tile.agentLabel} (${focused})`
                  : focused
              }
            >
              {tile.title}
            </button>
          }
        />
      </div>
      <div className="relative flex-1 min-h-0">{provider.renderTile(tile)}</div>
    </div>
  );
}
function ActuatorStripRow({ provider: provider, tile: tile, onNote: onNote }) {
  return (
    <div
      className="flex items-center gap-2 px-2 py-1 text-xs rounded border border-border overflow-hidden"
      data-agy-strip-row={tile.key}
      data-actuator-type={provider.actuatorType}
      data-state={tile.state}
      {...getTileDataAttributes(tile)}
    >
      <AgentTileHeaderContent
        provider={provider}
        tile={tile}
        onNote={onNote}
        title={<span className="truncate shrink-0 font-medium">{tile.title}</span>}
      />
    </div>
  );
}
function ActuatorCombinedArea({
  providers: providers,
  entries: entries,
  mode: mode,
  onNote: onNote,
}) {
  return (
    <div className="flex-1 min-h-0 flex flex-col gap-2" data-agy-combined-area={mode}>
      <div
        className="relative flex-1 min-h-0 rounded-md border border-border bg-black overflow-hidden"
        data-agy-canvas=""
      >
        {providers.map((item) =>
          item.renderCombined ? (
            <div key={item.actuatorType} className="absolute inset-0">
              {item.renderCombined(mode)}
            </div>
          ) : null
        )}
      </div>
      <div className="flex flex-col gap-1 shrink-0 max-h-[30%] overflow-y-auto" data-agy-strip="">
        {entries.map(({ provider: provider, tile: tile }) => (
          <ActuatorStripRow key={tile.key} provider={provider} tile={tile} onNote={onNote} />
        ))}
      </div>
    </div>
  );
}
function useElementVisibility(elementRef) {
  var [isIntersecting, setIsIntersecting] = React.useState(true),
    [isDocumentVisible, setIsDocumentVisible] = React.useState(
      document.visibilityState !== "hidden"
    );
  React.useEffect(() => {
    var element = elementRef.current,
      observer =
        element && typeof IntersectionObserver === "function"
          ? new IntersectionObserver((entries) => {
              setIsIntersecting(entries.some((item) => item.isIntersecting));
            })
          : undefined;
    if (observer && element) {
      observer.observe(element);
    }
    var handleVisibilityChange = () => {
      setIsDocumentVisible(document.visibilityState !== "hidden");
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [elementRef]);
  return isIntersecting && isDocumentVisible;
}
function AgentFilterBar({ entries: entries, focusedKey: focusedKey, onSelect: onSelect }) {
  var filterKeys = [undefined, ...entries.map((item) => item.tile.key)],
    activeIndex = Math.max(0, filterKeys.indexOf(focusedKey)),
    ref = React.useRef([]),
    getButtonProps = (itemIndex) => ({
      type: "button",
      "aria-pressed": itemIndex === activeIndex,
      "data-agy-filter-item": "",
      tabIndex: itemIndex === activeIndex ? 0 : -1,
      ref: (buttonEl) => {
        ref.current[itemIndex] = buttonEl;
      },
      onClick: () => {
        onSelect(filterKeys[itemIndex]);
      },
    });
  return (
    <div
      className="flex items-center gap-1 text-xs overflow-x-auto"
      role="toolbar"
      aria-label="Filter agents"
      data-agy-agent-filter=""
      onKeyDown={(event) => {
        var nextIndex = TOOLBAR_NAV_KEY_HANDLERS[event.key]?.(activeIndex, filterKeys.length);
        if (nextIndex !== undefined) {
          event.preventDefault();
          onSelect(filterKeys[nextIndex]);
          ref.current[nextIndex]?.focus();
        }
      }}
    >
      <button
        {...getButtonProps(0)}
        className={`px-2 py-0.5 rounded ${activeIndex === 0 ? "bg-secondary" : ""}`}
      >
        All agents
      </button>
      {entries.map(({ provider: provider, tile: tile }, index) => (
        <button
          key={tile.key}
          {...getButtonProps(index + 1)}
          className={`flex items-center gap-1 px-2 py-0.5 rounded whitespace-nowrap ${activeIndex === index + 1 ? "bg-secondary" : ""}`}
        >
          <SymbolIcon name={provider.icon} size={12} />
          {tile.color && (
            <span
              className="w-2 h-2 rounded-full"
              style={{
                background: tile.color,
              }}
            />
          )}
          {tile.title}
        </button>
      ))}
    </div>
  );
}
function AgentsPaneToolbar({ providers: providers, reports: reports, layoutStore: layoutStore }) {
  var chipEntries = providers.flatMap((provider) =>
      (reports[provider.actuatorType]?.chips ?? []).map((chip) => ({
        provider: provider,
        chip: chip,
      }))
    ),
    hasStoppable = hasStoppableAgents(providers, reports);
  return chipEntries.length || layoutStore ? (
    <div className="flex items-center gap-2 min-w-0 shrink-0 text-xs" data-agy-pane-bar="">
      <div className="flex items-center gap-1 min-w-0 overflow-hidden" data-agy-chips="">
        {chipEntries.map(({ provider: provider, chip: chip }) => (
          <span
            key={chip.key}
            className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs border border-border truncate"
            data-agy-chip={chip.key}
            style={{
              opacity: chip.stopped ? 0.5 : 1,
            }}
          >
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{
                background: chip.color,
              }}
            />
            <SymbolIcon name={provider.icon} size={12} />
            {chip.label}
            {chip.detail ? ` \u00b7 ${chip.detail}` : ""}
          </span>
        ))}
      </div>
      <span className="flex-1" />
      {layoutStore && (
        <div className="flex items-center gap-2 shrink-0" data-agy-layout-bar="">
          <span className="text-muted-foreground">Layout</span>
          <AgentsLayoutToggle store={layoutStore} />
        </div>
      )}
      {hasStoppable && (
        <button
          type="button"
          className="agy-pane-stop flex items-center gap-1 shrink-0 px-2 py-0.5 rounded bg-red-600 text-white text-xs"
          onClick={() => {
            for (let actuatorProvider of providers) actuatorProvider.stopAll();
          }}
        >
          <SymbolIcon name="stop_circle" size={14} />
          Stop all agents
        </button>
      )}
    </div>
  ) : null;
}
function hasStoppableAgents(providers, reports) {
  return providers.some((item) =>
    (reports[item.actuatorType]?.chips ?? []).some((item) => item.stoppable ?? !item.stopped)
  );
}
function AgentsPaneEmptyState({ providers: providers, reports: reports }) {
  var isScreenLocked = providers.some((item) => reports[item.actuatorType]?.screenLocked),
    size = new Set(providers.flatMap((item) => reports[item.actuatorType]?.keys ?? [])).size,
    previewMessage = providers.map((item) => reports[item.actuatorType]?.preview);
  previewMessage =
    size === 0
      ? undefined
      : previewMessage.includes("unavailable")
        ? `${size} ${size === 1 ? "agent" : "agents"} working, live preview unavailable`
        : previewMessage.includes("connecting")
          ? "Connecting to the live preview\u2026"
          : undefined;
  return (
    <div
      className="flex-1 flex flex-col items-center justify-center gap-2 text-sm text-muted-foreground"
      data-agy-empty=""
    >
      {isScreenLocked ? (
        <span data-agy-screen-locked="">
          {"Screen locked: agents can't use this Mac until you unlock it"}
        </span>
      ) : previewMessage === undefined ? (
        "No agent is working right now."
      ) : (
        <span data-agy-empty-working="">{previewMessage}</span>
      )}
      {size > 0 &&
        (isScreenLocked || previewMessage !== undefined) &&
        !hasStoppableAgents(providers, reports) && (
          <button
            type="button"
            className="agy-empty-stop flex items-center gap-1 px-2 py-0.5 rounded bg-red-600 text-white text-xs"
            onClick={() => {
              for (let actuatorProvider of providers) actuatorProvider.stopAll();
            }}
          >
            <SymbolIcon name="stop_circle" size={14} />
            Stop all agents
          </button>
        )}
    </div>
  );
}
function AgentsLivePane({ providers: providers, layoutStore: layoutStore }) {
  var ref = React.useRef(null),
    mode = React.useSyncExternalStore(
      layoutStore?.subscribe ?? subscribeNoopLayout,
      layoutStore?.get ?? getDefaultLayoutMode
    ),
    visible = useElementVisibility(ref),
    [reports, handleReport] = useActuatorPaneReports(),
    [focusedKey, setFocusedKey] = React.useState(undefined),
    [note, setNote] = React.useState(undefined);
  React.useEffect(() => {
    var unsubscribes = providers
      .map((item) =>
        item.subscribeFocus?.((nextKey) => {
          setFocusedKey(nextKey);
        })
      )
      .filter((item) => typeof item === "function");
    return () => {
      for (let unsubscribe of unsubscribes) unsubscribe();
    };
  }, [providers]);
  var entries = providers.flatMap((provider) =>
      (reports[provider.actuatorType]?.tiles ?? []).map((tile) => ({
        provider: provider,
        tile: tile,
      }))
    ),
    supportsCombined = entries.some((item) => item.provider.renderCombined);
  mode = mode !== "grid" && supportsCombined ? mode : undefined;
  var t = note ? entries.find((item) => item.tile.key === note.tileKey)?.tile : undefined,
    isNoteTilePaused = !!t?.canHandBack && !t.stopped,
    isNoteTileInactive = !t || !!t.stopped;
  React.useEffect(() => {
    if (note) {
      if (isNoteTilePaused) {
        if (!note.seenPaused) {
          setNote({
            ...note,
            seenPaused: true,
          });
        }
      } else {
        if (isNoteTileInactive || note.seenPaused) {
          setNote(undefined);
        }
      }
    }
  }, [note, isNoteTilePaused, isNoteTileInactive]);
  var handleNote = (text, tileKey) => {
      setNote({
        text: text,
        tileKey: tileKey,
        seenPaused: false,
      });
    },
    handleSelect = (nextFocusedKey) => {
      setFocusedKey(nextFocusedKey);
      for (let actuatorProvider of providers) actuatorProvider.onUserFocusChange?.(nextFocusedKey);
    },
    focusedEntry = entries.find((item) => item.tile.key === focusedKey);
  t = focusedEntry ? [focusedEntry] : entries;
  var [ref2, gridSize] = useElementSize(),
    optimalGridDimensions = computeOptimalGridDimensions(
      t.length,
      gridSize.width,
      gridSize.height,
      getAverageTileAspect(t.map((item) => item.tile))
    );
  return (
    <div
      ref={ref}
      className="h-full w-full flex flex-col gap-2 p-2 bg-background text-foreground overflow-hidden"
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
      }}
      data-agy-agents-pane=""
    >
      <ActuatorPaneReporters providers={providers} visible={visible} onReport={handleReport} />
      <AgentsPaneToolbar
        providers={providers}
        reports={reports}
        layoutStore={supportsCombined ? layoutStore : undefined}
      />
      {note && (
        <div
          className="flex items-center gap-2 px-2 py-1 rounded bg-secondary text-xs"
          data-agy-note=""
        >
          <span className="flex-1">{note.text}</span>
          <button
            type="button"
            onClick={() => {
              setNote(undefined);
            }}
          >
            Dismiss
          </button>
        </div>
      )}
      {entries.length > 1 && !mode && (
        <AgentFilterBar
          entries={entries}
          focusedKey={focusedEntry?.tile.key}
          onSelect={handleSelect}
        />
      )}
      {entries.length === 0 ? (
        <AgentsPaneEmptyState providers={providers} reports={reports} />
      ) : mode ? (
        <ActuatorCombinedArea
          providers={providers}
          entries={entries}
          mode={mode}
          onNote={handleNote}
        />
      ) : (
        <div
          ref={ref2}
          className="flex-1 min-h-0 grid gap-2"
          data-agy-grid={`${optimalGridDimensions.cols}x${optimalGridDimensions.rows}`}
          style={{
            display: "grid",
            flex: "1 1 0",
            minHeight: 0,
            gridTemplateColumns: `repeat(${optimalGridDimensions.cols}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${optimalGridDimensions.rows}, minmax(0, 1fr))`,
          }}
        >
          {t.map(({ provider: provider, tile: tile }) => (
            <ActuatorTileCard
              key={tile.key}
              provider={provider}
              tile={tile}
              focused={focusedEntry?.tile.key === tile.key}
              onFocus={() => {
                handleSelect(focusedEntry?.tile.key === tile.key ? undefined : tile.key);
              }}
              onNote={handleNote}
            />
          ))}
        </div>
      )}
    </div>
  );
}
function useActuatorStatuses(providers) {
  var [reports, handleReport] = useActuatorStatusReports(),
    isActive = providers.some((item) => reports[item.actuatorType]?.active),
    activeKeys = providers.flatMap((item) => reports[item.actuatorType]?.keys ?? []);
  return [
    isActive,
    <ActuatorStatusReporters key="c" providers={providers} onReport={handleReport} />,
    activeKeys,
  ];
}
function createAgentsPaneIcon(providers) {
  return function ({ size: size }) {
    var [isActive, statusReporters] = useActuatorStatuses(providers);
    return (
      <span className="relative inline-flex">
        {statusReporters}
        <SymbolIcon name="computer" size={size ?? 16} />
        {isActive && (
          <span
            className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-red-500"
            data-agy-live-dot=""
          />
        )}
      </span>
    );
  };
}
function useAgentsPaneAutoOpener(current) {
  var [controller] = React.useState(() => new AgentsPaneAutoOpenController()),
    owner = React.useRef(current);
  React.useEffect(() => {
    owner.current = current;
  }, [current]);
  var {
      activeKeys: activeKeys,
      enabled: enabled,
      registered: registered,
      treeKey: treeKey,
      panel: panel,
      ready = true,
    } = current,
    stateKey = JSON.stringify([
      [...activeKeys].sort(),
      enabled,
      registered,
      treeKey ?? null,
      panel,
      ready,
    ]);
  React.useEffect(() => {
    var latestOwner = owner.current;
    if (latestOwner.ready !== false && controller.step(latestOwner)) {
      latestOwner.open();
    }
  }, [stateKey, controller]);
  React.useEffect(() => {
    Reflect.set(globalThis, "__agyAgentsPane", {
      open: () => {
        var ownerSnapshot = owner.current;
        if (!ownerSnapshot.registered || ownerSnapshot.treeKey === undefined) return false;
        controller.dismissed = false;
        controller.attention = false;
        ownerSnapshot.open();
        return true;
      },
      state: () => ({
        ...controller.state(),
        registered: owner.current.registered,
        active: owner.current.activeKeys.length > 0,
        tree: owner.current.treeKey ?? null,
        panel: owner.current.panel,
      }),
      owner: owner,
    });
    return () => {
      var existingApi = Reflect.get(globalThis, "__agyAgentsPane");
      if (
        typeof existingApi === "object" &&
        existingApi !== null &&
        Reflect.get(existingApi, "owner") === owner
      ) {
        Reflect.deleteProperty(globalThis, "__agyAgentsPane");
      }
    };
  }, [controller]);
}
function isAgentsLiveTab(tab) {
  tab = tab.content;
  return tab?.type === "customView" && tab.customView?.customPaneKey === "agentsLive";
}
function getAgentsPanelState(open, tabs, activeTabId) {
  tabs = (tabs ?? []).find(isAgentsLiveTab);
  var agentsActive = tabs !== undefined && tabs.id === activeTabId;
  return {
    open: open,
    hasAgentsTab: tabs !== undefined,
    agentsActive: agentsActive,
    otherActive: activeTabId !== undefined && !agentsActive,
  };
}
function resolveSidePanelV2ActiveTab(options) {
  var displayedPinnedIds = new Set(options.pinnedTabs.map((pinnedTab) => pinnedTab.id)),
    allTabs = options.storedTabs.filter(
      (storedTab) => !displayedPinnedIds.has(storedTab.id) && !options.isHidden(storedTab)
    ),
    set = new Set(allTabs.map((item) => item.id)),
    visibleInheritedTabs = options.inheritedTabs.filter(
      (inheritedTab) =>
        !set.has(inheritedTab.id) &&
        !displayedPinnedIds.has(inheritedTab.id) &&
        !options.isHidden(inheritedTab)
    );
  allTabs = [
    ...options.pinnedTabs,
    ...sortTabsByOrder(
      [...allTabs, ...visibleInheritedTabs],
      options.tabOrder ? [...options.tabOrder] : undefined
    ),
    ...options.derivedTerminalTabs,
  ];
  return (
    resolveActiveTab({
      allTabs: allTabs,
      displayedPinnedIds: displayedPinnedIds,
      urlTabId: options.urlTabId,
      storedActiveTabId: options.storedActiveTabId,
      viewActiveTerminalTabId: options.viewActiveTerminalTabId,
    }) ??
    (options.storedActiveTabId === "newTab__empty"
      ? undefined
      : options.pinnedTabs.find((pinnedTab) => toPinnableTabDescriptor(pinnedTab) === undefined))
  );
}
function SidePanelV2TabReporter({
  panelScope: panelScope,
  treeKey: treeKey,
  urlTabId: urlTabId,
  onReport: onReport,
}) {
  var { pins: pins } = useAuxPanePinnedTabs(),
    pinnedTabs = useResolvedPinnedAuxTabs(panelScope, pins),
    { tabs: tabs } = useAuxPaneTerminalTabs(panelScope),
    auxPaneFeatureFlags = useAuxPaneFeatureFlags(),
    selector = useSelector((rootState) => {
      rootState = rootState?.sidePanelV2
        ? getSidePanelV2Pane(rootState.sidePanelV2, panelScope)
        : undefined;
      return {
        tabs: rootState?.tabs ?? EMPTY_TABS,
        tabOrder: rootState?.tabOrder,
        activeTabId: rootState?.activeTabId,
      };
    }, resultEqualityCheck),
    inheritedTabs = useSelector((storeState) =>
      storeState?.sidePanelV2 ? selectInheritedBrowserTabs(storeState, panelScope) : EMPTY_TABS
    ),
    context = React.useContext(TerminalStoreContext);
  pins = useViewActiveTerminalId(getPanelScopeKey(panelScope));
  var splitGroupProvider = React.useMemo(() => context?.getSplitGroupProvider(), [context]);
  splitGroupProvider = useObservableState(splitGroupProvider);
  var viewActiveTerminalTabId = pins
      ? getTerminalTabId(
          splitGroupProvider?.get(pins) ?? context?.getTerminalGroupKey?.(pins) ?? pins
        )
      : undefined,
    tabId = React.useMemo(
      () =>
        resolveSidePanelV2ActiveTab({
          pinnedTabs: pinnedTabs,
          storedTabs: selector.tabs,
          inheritedTabs: inheritedTabs,
          tabOrder: selector.tabOrder,
          derivedTerminalTabs: tabs,
          isHidden: (tab) => isAuxTabContentDisabled(tab.content, auxPaneFeatureFlags),
          urlTabId: urlTabId,
          storedActiveTabId: selector.activeTabId,
          viewActiveTerminalTabId: viewActiveTerminalTabId,
        })?.id,
      [
        pinnedTabs,
        selector,
        inheritedTabs,
        tabs,
        auxPaneFeatureFlags,
        urlTabId,
        viewActiveTerminalTabId,
      ]
    );
  React.useEffect(() => {
    onReport({
      treeKey: treeKey,
      tabId: tabId,
    });
  }, [onReport, treeKey, tabId]);
  React.useEffect(() => () => onReport(undefined), [onReport]);
  return null;
}
function AgentsPaneAutoOpener({ providers: providers, enabled = true }) {
  var [, statusReporters, activeKeys] = useActuatorStatuses(providers);
  providers = !!useFeatureManager().get("customSidePanels")?.has("agentsLive");
  var openAuxTab = useOpenAuxTab(),
    panelScope = usePanelScope(),
    treeKey = panelScope ? JSON.stringify(panelScope) : undefined,
    isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled(),
    urlTabId = useTabSearchParam(),
    [v2TabReport, handleReport] = React.useState(),
    selector = useSelector(
      (rootState) =>
        !!panelScope && !!rootState?.sidePanel && selectIsSidePanelOpen(rootState, panelScope)
    ),
    shouldTrackV2Tab = isAuxPaneRedesignEnabled && panelScope !== undefined && selector,
    v2ActiveTabId =
      shouldTrackV2Tab && v2TabReport?.treeKey === treeKey ? v2TabReport?.tabId : undefined,
    panel = useSelector((state) => {
      if (!panelScope || !state?.sidePanel) return CLOSED_AGENTS_PANEL_STATE;
      if (isAuxPaneRedesignEnabled)
        return getAgentsPanelState(
          selector,
          getSidePanelV2Pane(state.sidePanelV2, panelScope)?.tabs,
          v2ActiveTabId
        );
      state = getSidePanelPane(state.sidePanel, panelScope);
      return getAgentsPanelState(
        selector,
        state?.tabs,
        urlTabId ?? state?.activeTabId ?? "overview"
      );
    }, resultEqualityCheck);
  useAgentsPaneAutoOpener({
    activeKeys: activeKeys,
    enabled: enabled,
    registered: providers,
    treeKey: treeKey,
    panel: panel,
    ready: !shouldTrackV2Tab || v2TabReport?.treeKey === treeKey,
    open: () => {
      openAuxTab(
        {
          type: "customView",
          customView: {
            customPaneKey: "agentsLive",
            serializedInputs: "{}",
          },
        },
        undefined,
        {
          keepOpen: true,
        }
      );
    },
  });
  return (
    <>
      {statusReporters}
      {shouldTrackV2Tab && panelScope && treeKey && (
        <SidePanelV2TabReporter
          panelScope={panelScope}
          treeKey={treeKey}
          urlTabId={urlTabId}
          onReport={handleReport}
        />
      )}
    </>
  );
}
function createAgentsPaneDescriptor(providers2) {
  var providers = [...providers2],
    agentsPaneIcon = createAgentsPaneIcon(providers),
    layoutStore = providers.some((item) => item.renderCombined)
      ? createAgentsLayoutStore()
      : undefined;
  return {
    toString: () => "{}",
    fromString: () => ({}),
    title: "Agents",
    icon: "computer",
    getIcon: () => agentsPaneIcon,
    isEqual: () => true,
    MainHeader: function () {
      return <></>;
    },
    Content: function () {
      return <AgentsLivePane providers={providers} layoutStore={layoutStore} />;
    },
    hideFindInPane: true,
    plusMenuEntry: {
      label: "Agents",
      icon: "computer",
    },
  };
}
function getActorColorHex(actor) {
  var actorId = actor.id;
  actor = actor.colorIndex;
  var length = AGENT_OVERLAY_COLORS.length;
  actorId =
    actor !== undefined && Number.isInteger(actor)
      ? ((actor % length) + length) % length
      : fnv1aHash(actorId) % length;
  return "#" + AGENT_OVERLAY_COLORS[actorId].toString(16).padStart(6, "0");
}
function sanitizeDisplayLabel(label) {
  label = label
    .replace(DISALLOWED_UNICODE_CHARS_REGEX, "")
    .replace(CONTROL_AND_WHITESPACE_REGEX, " ")
    .trim();
  if (!label) return "unnamed";
  var chars = [...label];
  return chars.length <= 32 ? label : chars.slice(0, 31).join("").trimEnd() + "\u2026";
}
function formatActorLabel(actor) {
  return `Agent: ${sanitizeDisplayLabel(actor.label ?? "")}`;
}
function formatNonBundleAppName(appName) {
  return !appName || (appName && BUNDLE_ID_REGEX.test(appName.trim()))
    ? ""
    : formatBundleAppName(appName);
}
function formatBundleAppName(appName) {
  if (!appName || !appName.trim()) return "";
  appName = sanitizeDisplayLabel(appName);
  if (!BUNDLE_ID_REGEX.test(appName)) return appName;
  appName = appName.slice(appName.lastIndexOf(".") + 1);
  return appName.charAt(0).toUpperCase() + appName.slice(1);
}
function rekeyCachedFrame(frames, prevStreamId, streamId) {
  var cachedFrame = frames.get(prevStreamId);
  if (cachedFrame && prevStreamId !== streamId) {
    frames.frames.delete(prevStreamId);
    frames.drop(streamId);
    frames.frames.set(streamId, {
      ...cachedFrame,
      streamId: streamId,
    });
  }
}
function useVideoFrameReady(controller, streamId, stream, enabled) {
  var [isReady, setIsReady] = React.useState(false);
  React.useLayoutEffect(() => {
    if (enabled) {
      var orCreateVideoElement = getOrCreateVideoElement(controller, streamId),
        updateReady = () => {
          setIsReady(
            orCreateVideoElement.readyState >= 2 &&
              orCreateVideoElement.videoWidth > 0 &&
              orCreateVideoElement.videoHeight > 0
          );
        };
      updateReady();
      var eventNames = ["loadeddata", "playing", "resize", "emptied"];
      for (let eventName of eventNames)
        orCreateVideoElement.addEventListener(eventName, updateReady);
      var frameCallbackId = orCreateVideoElement.requestVideoFrameCallback?.call(
        orCreateVideoElement,
        updateReady
      );
      return () => {
        for (let eventType of eventNames)
          orCreateVideoElement.removeEventListener(eventType, updateReady);
        if (frameCallbackId !== undefined) {
          orCreateVideoElement.cancelVideoFrameCallback?.call(
            orCreateVideoElement,
            frameCallbackId
          );
        }
      };
    }
  }, [controller, streamId, stream, enabled]);
  return enabled && isReady;
}
function getReconnectingPosterFrame(controller, tile, c, videoReady) {
  if (tile) {
    var state = tile.state;
    return (state === "live" ? videoReady : (state !== "waiting" && state !== "starting") || c)
      ? undefined
      : getActiveStreamFrame(controller, tile.streamId);
  }
}
function ReconnectingPosterOverlay({ frame: frame, label = "Reconnecting\u2026" }) {
  var ref = React.useRef(null);
  React.useLayoutEffect(() => {
    var canvas = ref.current;
    if (!(!canvas || frame.width <= 0 || frame.height <= 0)) {
      canvas.width = frame.width;
      canvas.height = frame.height;
      canvas.getContext("2d")?.drawImage(frame.canvas, 0, 0);
    }
  }, [frame, frame.atMs, frame.width, frame.height]);
  return (
    <div
      style={posterOverlayStyle}
      className="pointer-events-none"
      data-agy-poster={frame.streamId}
    >
      <canvas
        ref={ref}
        aria-hidden="true"
        style={{
          ...posterOverlayStyle,
          width: "100%",
          height: "100%",
        }}
      />
      <div
        role="status"
        data-agy-reconnecting=""
        className="absolute top-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded bg-black/70 text-white text-xs"
        style={{
          position: "absolute",
          top: 8,
          right: 8,
        }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
          }}
        />
        {label}
      </div>
    </div>
  );
}
function isRecordObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function isBoundedString(value, maxLength = 256) {
  return typeof value === "string" && value.length <= maxLength;
}
function isFiniteNumber3(value) {
  return typeof value === "number" && Number.isFinite(value);
}
function isValidActorMode(mode) {
  return mode === "background" || mode === "foreground";
}
function parseActorPayload(actor) {
  if (isRecordObject(actor) && isBoundedString(actor.id, 512) && actor.id) {
    var result = {
      id: actor.id,
    };
    if (isBoundedString(actor.label)) {
      result.label = actor.label;
    }
    if (isFiniteNumber3(actor.colorIndex) && Number.isInteger(actor.colorIndex)) {
      result.colorIndex = actor.colorIndex;
    }
    return result;
  }
}
function parseWindowGeometry(raw) {
  if (
    isRecordObject(raw) &&
    "windowId x y widthPoints heightPoints scaleFactor"
      .split(" ")
      .every((item) => isFiniteNumber3(raw[item]))
  )
    return {
      windowId: raw.windowId,
      x: raw.x,
      y: raw.y,
      widthPoints: raw.widthPoints,
      heightPoints: raw.heightPoints,
      scaleFactor: raw.scaleFactor,
    };
}
function parseRectBounds(bounds) {
  if (
    isRecordObject(bounds) &&
    ["x", "y", "width", "height"].every((item) => isFiniteNumber3(bounds[item]))
  )
    return {
      x: bounds.x,
      y: bounds.y,
      width: bounds.width,
      height: bounds.height,
    };
}
function parsePreviewAgent(raw) {
  if (isRecordObject(raw)) {
    var actor = parseActorPayload(raw.actor);
    if (actor && isValidActorMode(raw.mode)) {
      actor = {
        actor: actor,
        mode: raw.mode,
        appName: isBoundedString(raw.appName) ? raw.appName : "",
        lastActivityMs: isFiniteNumber3(raw.lastActivityMs) ? raw.lastActivityMs : 0,
      };
      if (isBoundedString(raw.rootConversationId, 512)) {
        actor.rootConversationId = raw.rootConversationId;
      }
      if (raw.stopped === true) {
        actor.stopped = true;
      }
      if (raw.userInControl === true) {
        actor.userInControl = true;
      }
      if (raw.takenOverBy === "local" || raw.takenOverBy === "remote")
        actor.takenOverBy = raw.takenOverBy;
      return actor;
    }
  }
}
function parsePreviewActivity(raw) {
  if (isRecordObject(raw)) {
    var actor = parseActorPayload(raw.actor);
    if (actor && isBoundedString(raw.kind, 64) && isValidActorMode(raw.mode)) {
      actor = {
        actor: actor,
        kind: raw.kind,
        mode: raw.mode,
        ok: raw.ok !== false,
      };
      if (isBoundedString(raw.appId)) {
        actor.appId = raw.appId;
      }
      var point = parseRectBounds(raw.bounds);
      if (point) {
        actor.bounds = point;
      }
      point = raw.point;
      point =
        isRecordObject(point) && isFiniteNumber3(point.x) && isFiniteNumber3(point.y)
          ? {
              x: point.x,
              y: point.y,
            }
          : undefined;
      if (point) {
        actor.point = point;
      }
      if (
        isRecordObject(raw.scroll) &&
        isFiniteNumber3(raw.scroll.dx) &&
        isFiniteNumber3(raw.scroll.dy)
      ) {
        actor.scroll = {
          dx: raw.scroll.dx,
          dy: raw.scroll.dy,
        };
      }
      return actor;
    }
  }
}
function parseRedactReason(redactReason) {
  return typeof redactReason === "string" && /^[a-z_]{1,32}$/.test(redactReason)
    ? redactReason
    : undefined;
}
function parsePreviewStream(redactReason) {
  if (isRecordObject(redactReason)) {
    for (var stream of ["streamId", "mid", "appId", "bundleId"])
      if (!isBoundedString(redactReason[stream])) return;
    if (VALID_STREAM_STATES.has(redactReason.state)) {
      stream = {
        streamId: redactReason.streamId,
        mid: redactReason.mid,
        appId: redactReason.appId,
        bundleId: redactReason.bundleId,
        state: redactReason.state,
      };
      if ((redactReason = parseRedactReason(redactReason.redactReason)))
        stream.redactReason = redactReason;
      return stream;
    }
  }
}
function parsePreviewFrameMeta(redactReason) {
  var frameMeta = parseWindowGeometry(redactReason.window);
  if (
    frameMeta &&
    isBoundedString(redactReason.streamId) &&
    isBoundedString(redactReason.appId) &&
    isFiniteNumber3(redactReason.widthPx) &&
    isFiniteNumber3(redactReason.heightPx) &&
    isFiniteNumber3(redactReason.tsMs)
  ) {
    frameMeta = {
      streamId: redactReason.streamId,
      appId: redactReason.appId,
      window: frameMeta,
      widthPx: redactReason.widthPx,
      heightPx: redactReason.heightPx,
      redacted: redactReason.redacted === true,
      minimized: redactReason.minimized === true,
      tsMs: redactReason.tsMs,
    };
    if ((redactReason = parseRedactReason(redactReason.redactReason)))
      frameMeta.redactReason = redactReason;
    return frameMeta;
  }
}
function getUtf8ByteLength(agents) {
  return new TextEncoder().encode(agents).length;
}
function parsePreviewMessage(agents) {
  if (!(typeof agents !== "string" || agents.length > 65536 || getUtf8ByteLength(agents) > 65536)) {
    try {
      var streams = JSON.parse(agents);
    } catch {
      return;
    }
    if (isRecordObject(streams) && streams.v === 1)
      switch (streams.t) {
        case "agents":
          if (!Array.isArray(streams.agents) || streams.agents.length > 32) break;
          agents = streams.agents.map(parsePreviewAgent);
          return agents.some((item) => !item)
            ? undefined
            : {
                v: 1,
                t: "agents",
                agents: agents,
                paused: streams.paused === true,
                screenLocked: streams.screenLocked === true,
              };
        case "activity":
          return (streams = parsePreviewActivity(streams.a))
            ? {
                v: 1,
                t: "activity",
                a: streams,
              }
            : undefined;
        case "streams":
          if (!Array.isArray(streams.streams) || streams.streams.length > 12) break;
          streams = streams.streams.map(parsePreviewStream);
          return streams.some((item) => !item)
            ? undefined
            : {
                v: 1,
                t: "streams",
                streams: streams,
              };
        case "frame_meta":
          return (streams = parsePreviewFrameMeta(streams))
            ? {
                v: 1,
                t: "frame_meta",
                ...streams,
              }
            : undefined;
      }
  }
}
function serializePreviewCommand(command) {
  if (command.v === 1) {
    if (command.t === "stopAll")
      return JSON.stringify({
        v: 1,
        t: "stopAll",
      });
    if (command.t === "stopAgent" && isBoundedString(command.actorId, 512) && command.actorId)
      return JSON.stringify({
        v: 1,
        t: "stopAgent",
        actorId: command.actorId,
      });
    if (
      (command.t === "takeOver" || command.t === "handBack") &&
      isBoundedString(command.actorId, 512) &&
      command.actorId
    )
      return JSON.stringify({
        v: 1,
        t: command.t,
        actorId: command.actorId,
      });
    if (command.t === "keyframe" && isBoundedString(command.streamId, 64) && command.streamId)
      return JSON.stringify({
        v: 1,
        t: "keyframe",
        streamId: command.streamId,
      });
  }
}
function recordAppNameMapping(appNames, appKey, appName) {
  appName = formatNonBundleAppName(appName);
  appKey = appKey?.toLowerCase();
  return !appName ||
    !appKey ||
    appNames[appKey] === appName ||
    (Object.keys(appNames).length >= 64 && !(appKey in appNames))
    ? appNames
    : {
        ...appNames,
        [appKey]: appName,
      };
}
function syncAgentAppNames(state2) {
  var appNames = state2.appNames;
  for (let agent of state2.agents)
    appNames = recordAppNameMapping(appNames, state2.marks[agent.actor.id]?.appId, agent.appName);
  return appNames;
}
function upsertActorMark(marks, mark) {
  var nextMarks = {
    ...marks,
    [mark.actor.id]: mark,
  };
  marks = Object.keys(nextMarks);
  if (marks.length > 16) {
    marks.sort((idA, idB) => nextMarks[idA].atMs - nextMarks[idB].atMs);
    for (let actorId of marks.slice(0, marks.length - 16)) delete nextMarks[actorId];
  }
  return nextMarks;
}
function reducePreviewActivity(state2, feed, atMs) {
  var mark = state2.marks[feed.actor.id];
  if (feed.kind === "done")
    return mark
      ? {
          ...state2,
          marks: upsertActorMark(state2.marks, {
            ...mark,
            kind: "done",
            intent: undefined,
            foreground: false,
            atMs: atMs,
          }),
        }
      : state2;
  if (!feed.ok) return state2;
  var intent = ACTION_KIND_TO_INTENT.get(feed.kind);
  if (!intent) return state2;
  var step = intent === "look" && mark && (mark.bounds || mark.point),
    bounds = step ? mark.bounds : (feed.bounds ?? (feed.point ? undefined : mark?.bounds)),
    point = step ? mark.point : (feed.point ?? (feed.bounds ? undefined : mark?.point)),
    steps = mark?.steps ?? [];
  if (!step && (bounds || point)) {
    step = steps[steps.length - 1];
    let stepDelayMs = intent === "typing" ? 0 : 300;
    step = {
      intent: intent,
      showAtMs: Math.max(
        atMs,
        Math.min(step ? step.showAtMs + stepDelayMs : 0, atMs + stepDelayMs)
      ),
    };
    if (bounds) {
      step.bounds = bounds;
    }
    if (point) {
      step.point = point;
    }
    steps = [...steps.filter((item) => item.showAtMs >= atMs - 2e3), step].slice(-6);
  }
  mark = {
    actor: feed.actor,
    appId: feed.appId ?? mark?.appId,
    kind: feed.kind,
    intent: intent,
    bounds: bounds,
    point: point,
    foreground: feed.mode === "foreground",
    atMs: atMs,
    actedMs: atMs,
    steps: steps,
  };
  feed = [
    {
      actorId: feed.actor.id,
      kind: feed.kind,
      appId: mark.appId ?? "",
      atMs: atMs,
    },
    ...state2.feed,
  ].slice(0, 20);
  return {
    ...state2,
    marks: upsertActorMark(state2.marks, mark),
    feed: feed,
  };
}
function reducePreviewMessage(state2, message, meta) {
  switch (message.t) {
    case "agents":
      state2 = {
        ...state2,
        agents: message.agents,
        paused: message.paused,
        screenLocked: message.screenLocked === true,
      };
      return {
        ...state2,
        appNames: syncAgentAppNames(state2),
      };
    case "activity":
      state2 = reducePreviewActivity(state2, message.a, meta);
      return {
        ...state2,
        appNames: syncAgentAppNames(state2),
      };
    case "streams":
      let set = new Set(message.streams.map((stream) => stream.streamId));
      meta = {};
      for (let [streamId, entryMeta] of Object.entries(state2.meta)) {
        var liveSeen = streamId;
        let streamMeta = entryMeta;
        if (set.has(liveSeen)) {
          meta[liveSeen] = streamMeta;
        }
      }
      liveSeen = {};
      for (var appNames of Object.keys(state2.liveSeen)) {
        if (set.has(appNames)) liveSeen[appNames] = true;
      }
      appNames = state2.appNames;
      for (let streamItem of message.streams)
        appNames = recordAppNameMapping(appNames, streamItem.bundleId, streamItem.appId);
      return {
        ...state2,
        streams: message.streams,
        meta: meta,
        liveSeen: liveSeen,
        appNames: appNames,
      };
    case "frame_meta":
      let { v: version, t: messageType, ...frameMeta } = message;
      return {
        ...state2,
        meta: {
          ...state2.meta,
          [message.streamId]: frameMeta,
        },
        liveSeen:
          message.redacted || message.minimized || state2.liveSeen[message.streamId]
            ? state2.liveSeen
            : {
                ...state2.liveSeen,
                [message.streamId]: true,
              },
      };
    default:
      return state2;
  }
}
function getCurrentActivityStep(mark, nowMs) {
  mark = mark.steps ?? [];
  var currentStep;
  for (let step of mark) {
    if (step.showAtMs <= nowMs) currentStep = step;
  }
  return currentStep ?? mark[0];
}
function computeOverlayAlpha(alpha) {
  return alpha <= 4e3 ? 1 : alpha <= 2e4 ? 0.5 : Math.max(0, 0.5 * (1 - (alpha - 2e4) / 1e3));
}
function getForegroundActorId(state2, nowMs) {
  var latestMark;
  for (let mark of Object.values(state2.marks)) {
    if (!(
      !mark.foreground ||
      !mark.intent ||
      mark.intent === "look" ||
      nowMs - mark.atMs > 5e3 ||
      (latestMark && !(mark.atMs > latestMark.atMs))
    ))
      latestMark = mark;
  }
  return latestMark?.actor.id;
}
function resolveStreamStatus(reason, frameMeta, liveSeen) {
  if (reason.state === "ended") {
    liveSeen = {
      state: "ended",
    };
  } else {
    if (reason.state === "redacted" || frameMeta?.redacted) {
      reason = frameMeta?.redactReason ?? reason.redactReason;
      liveSeen =
        reason === "starting" || reason === "hold" || (!reason && !liveSeen)
          ? {
              state: "starting",
            }
          : {
              state: "redacted",
              reason: reason,
            };
    } else {
      liveSeen =
        reason.state === "minimized" || frameMeta?.minimized
          ? {
              state: "minimized",
            }
          : {
              state: frameMeta ? "live" : "waiting",
            };
    }
  }
  return liveSeen;
}
function getStreamState(state, streamId) {
  var streamInfo = state.streams.find((stream) => stream.streamId === streamId);
  if (streamInfo)
    return resolveStreamStatus(streamInfo, state.meta[streamId], state.liveSeen[streamId] === true)
      .state;
}
function resolveActorColorIndex(actor, colorIndex) {
  if (actor.colorIndex !== undefined) return actor;
  colorIndex = colorIndex.get(actor.id)?.actor.colorIndex;
  return colorIndex === undefined
    ? actor
    : {
        ...actor,
        colorIndex: colorIndex,
      };
}
function computeStreamTiles(state2, nowMs) {
  var foregroundActorId = getForegroundActorId(state2, nowMs),
    map = new Map(state2.agents.map((agent) => [agent.actor.id, agent])),
    tiles = state2.streams.map((stream) => {
      var frameMeta = state2.meta[stream.streamId],
        { state: state, reason: reason } = resolveStreamStatus(
          stream,
          frameMeta,
          state2.liveSeen[stream.streamId] === true
        ),
        alpha = Object.values(state2.marks)
          .filter((item) => {
            if ((item = item.appId)) {
              item = item.toLowerCase();
              item = item === stream.bundleId.toLowerCase() || item === stream.appId.toLowerCase();
            } else {
              item = false;
            }
            return item;
          })
          .sort((markA, markB) => markB.actedMs - markA.actedMs),
        latestMark = alpha[0],
        caret = latestMark ? map.get(latestMark.actor.id) : undefined,
        tile = {
          streamId: stream.streamId,
          mid: stream.mid,
          appId: stream.appId,
          bundleId: stream.bundleId,
          title:
            formatNonBundleAppName(caret?.appName) ||
            state2.appNames[stream.bundleId.toLowerCase()] ||
            formatNonBundleAppName(stream.appId) ||
            formatBundleAppName(stream.bundleId) ||
            stream.bundleId,
          state: state,
          overlays: [],
        };
      if (reason) {
        tile.redactReason = reason;
      }
      if (frameMeta) {
        tile.tsMs = frameMeta.tsMs;
        if (frameMeta.widthPx > 0 && frameMeta.heightPx > 0) {
          tile.aspect = frameMeta.widthPx / frameMeta.heightPx;
        }
      }
      if (latestMark) {
        tile.agent = {
          actorId: latestMark.actor.id,
          color: getActorColorHex(resolveActorColorIndex(latestMark.actor, map)),
          name: formatActorLabel(latestMark.actor),
          mode: caret?.mode ?? (latestMark.foreground ? "foreground" : "background"),
          stopped: caret?.stopped === true,
          userInControl: caret?.userInControl === true,
        };
        if (caret?.takenOverBy) {
          tile.agent.takenOverBy = caret.takenOverBy;
        }
      }
      if (state === "live" && frameMeta)
        for (let mark of alpha) {
          latestMark = map.get(mark.actor.id);
          alpha = nowMs - mark.actedMs;
          alpha =
            state2.agents.length > 0 && !latestMark
              ? Math.min(computeOverlayAlpha(alpha), alpha <= 4e3 ? 1 : 0)
              : computeOverlayAlpha(alpha);
          if (alpha <= 0 || latestMark?.stopped || latestMark?.userInControl) continue;
          caret = (latestMark = getCurrentActivityStep(mark, nowMs))
            ? latestMark.bounds
            : mark.bounds;
          var box = normalizeRectToWindowUv(caret, frameMeta.window);
          box = box ? clampUvRectToUnitBounds(box) : undefined;
          box = (caret =
            (latestMark?.intent ?? mark.intent) === "typing" && caret && caret.width <= 4
              ? box
              : undefined)
            ? undefined
            : box;
          var cursor = normalizePointToWindowUv(
            latestMark ? latestMark.point : mark.point,
            frameMeta.window
          );
          cursor = caret
            ? {
                u: caret.u + caret.w,
                v: caret.v + caret.h,
              }
            : (cursor ??
              (box
                ? {
                    u: box.u + box.w / 2,
                    v: box.v + box.h / 2,
                  }
                : undefined));
          if (!(
            cursor &&
            cursor.u >= -0.01 &&
            cursor.u <= 1.01 &&
            cursor.v >= -0.01 &&
            cursor.v <= 1.01
          ))
            continue;
          var resolvedIntent = !latestMark || latestMark === mark.steps?.[mark.steps.length - 1];
          let intentAgeMs = resolvedIntent
            ? nowMs - Math.max(mark.atMs, latestMark?.showAtMs ?? 0)
            : nowMs - latestMark.showAtMs;
          resolvedIntent = resolvedIntent ? mark.intent : latestMark.intent;
          alpha = {
            actorId: mark.actor.id,
            color: getActorColorHex(resolveActorColorIndex(mark.actor, map)),
            name: formatActorLabel(mark.actor),
            cursor: cursor,
            box: box,
            intent: intentAgeMs <= 2e3 ? resolvedIntent : undefined,
            stepKey: `${mark.actor.id}:${latestMark?.showAtMs ?? mark.atMs}`,
            pressed:
              !!latestMark &&
              (latestMark.intent === "press" || latestMark.intent === "select") &&
              nowMs - latestMark.showAtMs < 600,
            waiting: foregroundActorId !== undefined && foregroundActorId !== mark.actor.id,
            alpha: alpha,
          };
          if (caret) {
            alpha.caret = caret;
          }
          if (latestMark) {
            alpha.stepIntent = latestMark.intent;
          }
          tile.overlays.push(alpha);
        }
      return tile;
    });
  return [
    ...tiles.filter((item) => item.state !== "ended"),
    ...tiles.filter((item) => item.state === "ended"),
  ];
}
function useStableJsonValue(items) {
  var key = JSON.stringify(items),
    [cached, setCached] = React.useState({
      key: key,
      items: items,
    });
  if (cached.key === key) return cached.items;
  setCached({
    key: key,
    items: items,
  });
  return items;
}
function getCombinedWindowItems(state, tiles) {
  var items = [];
  for (let tile of tiles) {
    var windowInfo = state.meta[tile.streamId];
    if (tile.state !== "ended" && windowInfo) {
      tiles = items;
      var push = tiles.push,
        streamId = tile.streamId;
      windowInfo = windowInfo.window;
      var previewState = state;
      let set = new Set([tile.appId.toLowerCase(), tile.bundleId.toLowerCase()]),
        lastActivityMs = 0;
      for (let mark of Object.values(previewState.marks)) {
        if (mark.appId && set.has(mark.appId.toLowerCase()))
          lastActivityMs = Math.max(lastActivityMs, mark.actedMs);
      }
      push.call(tiles, {
        streamId: streamId,
        window: windowInfo,
        lastActivityMs: lastActivityMs,
      });
    }
  }
  return items;
}
function CombinedWindowTile({
  controller: controller,
  tile: tile,
  stream: stream,
  placement: placement,
  z: zIndex,
  phase: phase,
  liveSeen: liveSeen,
  renderOverlay: renderOverlay,
  renderBadge: renderBadge,
}) {
  var streamId = tile.streamId,
    ref = React.useRef(null);
  React.useLayoutEffect(() => {
    var videoHost = ref.current;
    if (videoHost) {
      var orCreateVideoElement = getOrCreateVideoElement(controller, streamId);
      if (orCreateVideoElement.srcObject !== (stream ?? null)) {
        orCreateVideoElement.srcObject = stream ?? null;
      }
      if (orCreateVideoElement.parentNode !== videoHost) {
        videoHost.appendChild(orCreateVideoElement);
      }
      orCreateVideoElement.play().catch(() => {});
      var detachCapture = attachVideoFrameCapture(controller, streamId, orCreateVideoElement);
      return () => {
        detachCapture();
        if (orCreateVideoElement.parentNode === videoHost) {
          videoHost.removeChild(orCreateVideoElement);
        }
      };
    }
  }, [stream, streamId, controller]);
  React.useEffect(() => {
    requestStreamKeyframe(controller, streamId);
  }, [controller, streamId, phase]);
  var isMinimized = tile.state === "minimized";
  React.useLayoutEffect(() => {
    getOrCreateVideoElement(controller, streamId).style.opacity = isMinimized ? "0.4" : "1";
  }, [controller, streamId, isMinimized]);
  phase = useVideoFrameReady(controller, streamId, stream, true);
  liveSeen = getReconnectingPosterFrame(controller, tile, liveSeen, phase);
  placement = placement.rect;
  phase = {
    width: placement.width,
    height: placement.height,
  };
  return (
    <div
      data-agy-combined-window={streamId}
      data-state={tile.state}
      data-mid={tile.mid}
      className="bg-black rounded overflow-hidden shadow-[0_1px_4px_rgba(0,0,0,0.35)]"
      style={{
        position: "absolute",
        left: placement.x,
        top: placement.y,
        width: placement.width,
        height: placement.height,
        zIndex: zIndex,
      }}
    >
      <div ref={ref} style={tileLayerFillStyle} data-agy-video-host="" />
      {liveSeen && <ReconnectingPosterOverlay frame={liveSeen} />}
      <div style={tileLayerFillStyle}>{renderOverlay(tile.overlays, phase)}</div>
      <div
        data-agy-window-label=""
        className="absolute left-1.5 bottom-1.5 flex items-center gap-1 px-1.5 py-px rounded bg-black/60 text-white text-xs whitespace-nowrap overflow-hidden text-ellipsis pointer-events-none"
        style={{
          maxWidth: Math.max(0, placement.width - 12),
        }}
      >
        {tile.agent && (
          <span
            className="w-1.5 h-1.5 shrink-0 rounded-full"
            style={{
              background: tile.agent.color,
            }}
          />
        )}
        {tile.title}
      </div>
      {!(liveSeen && (tile.state === "waiting" || tile.state === "starting")) &&
        renderBadge?.(tile)}
    </div>
  );
}
function CombinedPreviewCanvas({
  controller: controller,
  mode: mode,
  renderOverlay: renderOverlay,
  renderBadge: renderBadge,
}) {
  var snapshot = React.useSyncExternalStore(controller.subscribe, controller.getSnapshot),
    ref = React.useRef(null),
    [canvasSize, setCanvasSize] = React.useState({
      width: 0,
      height: 0,
    });
  React.useEffect(() => {
    var canvasEl = ref.current;
    if (canvasEl && typeof ResizeObserver !== "undefined") {
      var updateSize = () => {
          setCanvasSize((prevSize) =>
            prevSize.width === canvasEl.clientWidth && prevSize.height === canvasEl.clientHeight
              ? prevSize
              : {
                  width: canvasEl.clientWidth,
                  height: canvasEl.clientHeight,
                }
          );
        },
        resizeObserver = new ResizeObserver(updateSize);
      resizeObserver.observe(canvasEl);
      updateSize();
      return () => {
        resizeObserver.disconnect();
      };
    }
  }, []);
  var tiles = React.useMemo(
      () => computeStreamTiles(snapshot.state, snapshot.nowMs),
      [snapshot.state, snapshot.nowMs]
    ),
    stableJsonValue = useStableJsonValue(getCombinedWindowItems(snapshot.state, tiles)),
    placements = React.useMemo(
      () => computeCombinedWindowPlacements(mode, stableJsonValue, canvasSize),
      [mode, stableJsonValue, canvasSize]
    ),
    map = new Map(tiles.map((item) => [item.streamId, item]));
  tiles = placements
    .map((item, index) => ({
      p: item,
      z: index,
    }))
    .sort((entryA, entryB) => (entryA.p.streamId < entryB.p.streamId ? -1 : 1));
  return (
    <div
      ref={ref}
      data-agy-combined={mode}
      data-agy-combined-count={placements.length}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
      }}
    >
      {tiles.map(({ p: placement, z: zIndex }) => {
        var tile = map.get(placement.streamId);
        return tile ? (
          <CombinedWindowTile
            key={placement.streamId}
            controller={controller}
            tile={tile}
            stream={snapshot.streamsByMid.get(tile.mid)}
            placement={placement}
            z={zIndex + 1}
            phase={snapshot.phase}
            liveSeen={snapshot.state.liveSeen[placement.streamId] === true}
            renderOverlay={renderOverlay}
            renderBadge={renderBadge}
          />
        ) : null;
      })}
      {placements.length === 0 && (
        <div
          data-agy-combined-empty=""
          className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground"
        >
          {"Waiting for the agents\u2019 windows\u2026"}
        </div>
      )}
    </div>
  );
}
function isLoopbackCandidate(candidate) {
  candidate = candidate
    .trim()
    .replace(/^a=/, "")
    .replace(/^candidate:/, "")
    .split(/\s+/);
  candidate = candidate.length >= 8 ? candidate[4] : undefined;
  return candidate !== undefined && LOOPBACK_IP_ADDRESSES.has(candidate.toLowerCase());
}
function filterLoopbackSdp(sdp) {
  return sdp
    .split(/\r?\n/)
    .filter((item) => !item.startsWith("a=candidate:") || isLoopbackCandidate(item))
    .join("\r\n");
}
function extractSdpCandidates(remoteSdp) {
  return remoteSdp.split(/\r?\n/).filter((item) => item.startsWith("a=candidate:"));
}
function formatDebugCandidate(candidate) {
  var parts = candidate
    .trim()
    .replace(/^a=/, "")
    .replace(/^candidate:/, "")
    .split(/\s+/);
  if (parts.length < 8) return "<malformed>";
  candidate = isLoopbackCandidate(candidate) ? parts[4] : "<redacted>";
  return `${parts[7]} ${parts[2].toLowerCase()} ${candidate}`;
}
function parseSidecarErrorDetail(detail) {
  var match = SIDECAR_ERROR_PREFIX_REGEX.exec(detail);
  switch (match?.[1]) {
    case "SIDECAR_MISSING":
      return {
        detail: "not installed",
        final: true,
      };
    case "UNAVAILABLE":
      return {
        detail: detail.slice(match[0].length),
        final: true,
      };
    default:
      return {
        detail: detail,
        final: false,
      };
  }
}
function formatTruncatedError(error) {
  return error instanceof Error ? error.message.slice(0, 200) : "error";
}
function attachDataChannelHandler(channel, counters, onMessage) {
  channel.onmessage = (event) => {
    if ((event = parsePreviewMessage(event.data))) {
      counters.received++;
      onMessage(event);
    } else {
      counters.dropped++;
    }
  };
}
function createTrackMediaStream(trackEvent, createStream = (tracks) => new MediaStream(tracks)) {
  return createStream([trackEvent.track]);
}
function waitForIceGathering(peerConnection, gatherTimeoutMs) {
  return new Promise((resolve) => {
    function finish() {
      clearTimeout(timeoutId);
      peerConnection.removeEventListener("icegatheringstatechange", onStateChange);
      resolve();
    }
    function onStateChange() {
      if (peerConnection.iceGatheringState === "complete") {
        finish();
      }
    }
    if (peerConnection.iceGatheringState === "complete") resolve();
    else {
      var timeoutId = setTimeout(finish, gatherTimeoutMs);
      peerConnection.addEventListener("icegatheringstatechange", onStateChange);
    }
  });
}
function transitionSessionPhase(session, phase, detail, isFinal) {
  if (!(session.phase === "closed" || session.phase === "failed" || session.closed)) {
    session.phase = phase;
    session.events.onPhase(phase, detail, isFinal);
  }
}
function cleanupWebRtcSession(session) {
  clearInterval(session.renewTimer);
  session.renewTimer = undefined;
  try {
    session.dc?.close();
    session.pc?.close();
  } catch {}
  closeHostPreviewSession(session);
}
function closeHostPreviewSession(session) {
  var sessionId = session.sessionId;
  if (sessionId && !session.hostClosed) {
    session.hostClosed = true;
    session.service.close(sessionId).catch(() => {});
  }
}
function bindPreviewDataChannel(session, channel) {
  session.dc = channel;
  attachDataChannelHandler(channel, session.counters, (message) => {
    session.events.onMessage(message);
  });
}
function getOrCreateVideoElement(controller, streamId) {
  var videoEl = controller.videoEls.get(streamId);
  if (!videoEl) {
    videoEl = document.createElement("video");
    videoEl.autoplay = true;
    videoEl.muted = true;
    videoEl.playsInline = true;
    videoEl.setAttribute("data-agy-video", streamId);
    Object.assign(videoEl.style, {
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
      objectFit: "fill",
    });
    controller.videoEls.set(streamId, videoEl);
  }
  return videoEl;
}
function getActiveStreamFrame(controller, streamId) {
  var streamState = getStreamState(controller.snapshot.state, streamId);
  if (streamState === "live" || streamState === "waiting" || streamState === "starting")
    return controller.frames.get(streamId);
}
function attachVideoFrameCapture(controller, streamId, el) {
  controller.videos.get(streamId)?.cancel();
  var videoEntry = {
      el: el,
      frameTimes: [],
      cancel: () => {},
    },
    frameCaptureIntervalMs = controller.opts.frameCaptureIntervalMs ?? 1e3,
    maybeCapture = () => {
      var lastCapturedAt = controller.capturedAt.get(streamId);
      if (
        lastCapturedAt === undefined ||
        controller.now() - lastCapturedAt >= frameCaptureIntervalMs
      ) {
        captureStreamFrame(controller, streamId, el);
      }
    },
    requestVideoFrameCallback = el.requestVideoFrameCallback;
  if (requestVideoFrameCallback) {
    let callbackId = 0,
      active = true,
      onVideoFrame = (nowMs, metadata) => {
        if (active) {
          for (
            videoEntry.frameTimes.push(nowMs);
            videoEntry.frameTimes.length && nowMs - videoEntry.frameTimes[0] > 2e3;
          )
            videoEntry.frameTimes.shift();
          videoEntry.last = {
            receiveTime: metadata.receiveTime,
            rtpTimestamp: metadata.rtpTimestamp,
            presentedFrames: metadata.presentedFrames,
            mediaTime: metadata.mediaTime,
          };
          maybeCapture();
          callbackId = requestVideoFrameCallback.call(el, onVideoFrame);
        }
      };
    callbackId = requestVideoFrameCallback.call(el, onVideoFrame);
    videoEntry.cancel = () => {
      active = false;
      el.cancelVideoFrameCallback?.call(el, callbackId);
    };
  } else {
    let intervalId = setInterval(maybeCapture, frameCaptureIntervalMs);
    videoEntry.cancel = () => {
      clearInterval(intervalId);
    };
  }
  controller.videos.set(streamId, videoEntry);
  return () => {
    if (controller.videos.get(streamId) === videoEntry) {
      captureStreamFrame(controller, streamId, el);
      videoEntry.cancel();
      controller.videos.delete(streamId);
    }
  };
}
function requestStreamKeyframe(controller, streamId) {
  if (controller.snapshot.phase === "connected" && controller.conn) {
    var nowMs = controller.now(),
      lastRequestedAt = controller.keyframeAt.get(streamId),
      keyframeMinIntervalMs = controller.opts.keyframeMinIntervalMs ?? 250;
    if (!(lastRequestedAt !== undefined && nowMs - lastRequestedAt < keyframeMinIntervalMs)) {
      if (
        controller.conn.send({
          v: 1,
          t: "keyframe",
          streamId: streamId,
        })
      ) {
        controller.keyframeAt.set(streamId, nowMs);
      }
    }
  }
}
function pruneStaleVideoElements(controller) {
  var set = new Set(controller.snapshot.state.streams.map((stream) => stream.streamId));
  for (let [entryStreamId, entryVideoEl] of controller.videoEls) {
    let streamId = entryStreamId,
      videoEl = entryVideoEl;
    if (!set.has(streamId)) {
      videoEl.srcObject = null;
      videoEl.remove();
      controller.videoEls.delete(streamId);
      controller.keyframeAt.delete(streamId);
      controller.capturedAt.delete(streamId);
    }
  }
}
function clearGraceTimer(controller) {
  clearTimeout(controller.graceTimer);
  controller.graceTimer = undefined;
}
function registerComputerPaneDebug(owner) {
  Reflect.set(globalThis, "__agyComputerPane", {
    debug: () => owner.debug(),
    owner: owner,
  });
}
function scheduleGracefulDisconnect(controller) {
  captureAllStreamFrames(controller);
  var releaseGraceMs = controller.opts.releaseGraceMs ?? 5e3,
    disconnectIfIdle = () => {
      clearGraceTimer(controller);
      if (!(controller.holds > 0)) {
        controller.disconnect();
        unregisterComputerPaneDebug(controller);
      }
    };
  controller.syncTick();
  if (releaseGraceMs <= 0) {
    disconnectIfIdle();
  } else {
    clearGraceTimer(controller);
    controller.graceTimer = setTimeout(disconnectIfIdle, releaseGraceMs);
  }
}
function captureAllStreamFrames(controller) {
  for (let [streamId, videoEl] of controller.videoEls)
    captureStreamFrame(controller, streamId, videoEl);
}
function unregisterComputerPaneDebug(controller) {
  var debugHandle = Reflect.get(globalThis, "__agyComputerPane");
  if (
    typeof debugHandle === "object" &&
    debugHandle !== null &&
    Reflect.get(debugHandle, "owner") === controller
  ) {
    Reflect.deleteProperty(globalThis, "__agyComputerPane");
  }
}
function clearRestoringState(controller) {
  controller.previous = undefined;
  if (controller.snapshot.restoring) {
    controller.emit({
      state: state,
      restoring: false,
    });
  }
}
function reconcileStreamFrames(controller, state2, state) {
  var set = new Set(state.streams.map((stream) => stream.streamId)),
    orphanedFrameIds = controller.frames.ids().filter((item) => !set.has(item)),
    meta = state.meta;
  for (let streamInfo of state.streams) {
    var candidate = getStreamState(state, streamInfo.streamId);
    if (candidate !== "live" && candidate !== "waiting" && candidate !== "starting") continue;
    if (controller.frames.has(streamInfo.streamId)) continue;
    let appKey = (streamInfo.bundleId || streamInfo.appId).toLowerCase();
    candidate = orphanedFrameIds.filter((item) => controller.frameApps.get(item) === appKey);
    if (candidate.length !== 1) continue;
    candidate = candidate[0];
    orphanedFrameIds.splice(orphanedFrameIds.indexOf(candidate), 1);
    rekeyCachedFrame(controller.frames, candidate, streamInfo.streamId);
    controller.frameApps.set(streamInfo.streamId, appKey);
    controller.frameApps.delete(candidate);
    candidate = state2.meta[candidate];
    if (!(!candidate || meta[streamInfo.streamId] || candidate.redacted || candidate.minimized)) {
      meta = {
        ...meta,
        [streamInfo.streamId]: {
          ...candidate,
          streamId: streamInfo.streamId,
        },
      };
    }
  }
  return meta === state.meta
    ? state
    : {
        ...state,
        meta: meta,
      };
}
function pruneInactiveStreamFrames(controller, state, retainActive) {
  if (retainActive) {
    controller.frames.retain(new Set(state.streams.map((stream) => stream.streamId)));
  }
  for (let frameId of controller.frames.ids()) {
    retainActive = getStreamState(state, frameId);
    if (!(retainActive !== "redacted" && retainActive !== "ended" && retainActive !== "minimized"))
      controller.frames.drop(frameId);
  }
  pruneOrphanedFrameApps(controller);
}
function schedulePreviewReconnect(controller, ignoreRetryLimit) {
  if (!(controller.holds === 0 || controller.retryTimer)) {
    if (!ignoreRetryLimit && controller.retries >= (controller.opts.maxRetries ?? 3)) {
      ignoreRetryLimit = controller.conn;
      controller.conn = undefined;
      ignoreRetryLimit?.close();
    } else {
      if (!ignoreRetryLimit) {
        controller.retries++;
      }
      controller.retryTimer = setTimeout(() => {
        controller.retryTimer = undefined;
        if (controller.holds !== 0) {
          controller.conn?.close();
          controller.conn = undefined;
          controller.connect();
        }
      }, controller.opts.retryMs ?? 2e3);
    }
  }
}
function clearCachedStreamFrames(controller) {
  clearTimeout(controller.frameTtlTimer);
  controller.frameTtlTimer = undefined;
  controller.frames.clear();
  controller.capturedAt.clear();
  controller.frameApps.clear();
  controller.previous = undefined;
  if (controller.snapshot.restoring) {
    clearRestoringState(controller);
  }
}
function pruneOrphanedFrameApps(controller) {
  var set = new Set(controller.frames.ids());
  for (let streamId of [...controller.frameApps.keys()]) {
    if (!set.has(streamId)) controller.frameApps.delete(streamId);
  }
}
function captureStreamFrame(controller, streamId, videoEl) {
  if (
    !controller.snapshot.restoring &&
    getStreamState(controller.snapshot.state, streamId) === "live" &&
    controller.frames.capture(streamId, videoEl)
  ) {
    controller.capturedAt.set(streamId, controller.now());
    if (
      (videoEl = controller.snapshot.state.streams.find((stream) => stream.streamId === streamId))
    ) {
      controller.frameApps.set(streamId, (videoEl.bundleId || videoEl.appId).toLowerCase());
    }
  }
}
function formatPercentString(ratio) {
  return `${(ratio * 100).toFixed(3)}%`;
}
function prefersReducedMotion2() {
  return typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function AgentCursorRipple({ color: color, delayMs: delayMs, count: count }) {
  var ref = React.useRef(null);
  React.useLayoutEffect(() => {
    var children = ref.current?.children ?? [];
    for (let g = 0; g < children.length; g++)
      children[g].animate(
        [
          {
            transform: "scale(0.3)",
            opacity: 0.9,
          },
          {
            transform: "scale(1.8)",
            opacity: 0,
          },
        ],
        {
          duration: 400,
          delay: delayMs + g * 140,
          easing: "ease-out",
          fill: "both",
        }
      );
  }, [delayMs]);
  return (
    <div ref={ref} data-agy-ripple={count}>
      {Array.from(
        {
          length: count,
        },
        (_item, index) => (
          <div
            key={index}
            style={{
              position: "absolute",
              left: -12,
              top: -12,
              width: 24,
              height: 24,
              borderRadius: "50%",
              border: `2px solid ${color}`,
              opacity: 0,
              pointerEvents: "none",
            }}
          />
        )
      )}
    </div>
  );
}
function AgentCaretOverlay({ actorId: actorId, caret: caret, color: color }) {
  var ref = React.useRef(null);
  React.useLayoutEffect(() => {
    if (!prefersReducedMotion2()) {
      var animation = ref.current?.animate(
        [
          {
            opacity: 1,
          },
          {
            opacity: 1,
            offset: 0.5,
          },
          {
            opacity: 0.15,
          },
          {
            opacity: 1,
          },
        ],
        {
          duration: 1e3,
          iterations: Infinity,
        }
      );
      return () => animation?.cancel();
    }
  }, []);
  return (
    <div
      ref={ref}
      data-agy-caret={actorId}
      style={{
        position: "absolute",
        left: formatPercentString(caret.u),
        top: formatPercentString(caret.v),
        width: 2,
        height: formatPercentString(Math.max(caret.h, 0.01)),
        background: color,
      }}
    />
  );
}
function AgentCursorOverlay({ o: overlay, box: box, travel: travel }) {
  var label =
      overlay.name +
      (overlay.intent ? ` \u00b7 ${AGENT_INTENT_LABELS[overlay.intent]}` : "") +
      (overlay.waiting ? " \u00b7 waiting for the pointer" : ""),
    ref = React.useRef(null),
    [pillSize, setPillSize] = React.useState();
  React.useLayoutEffect(() => {
    var pillEl = ref.current;
    if (pillEl) {
      var offsetWidth = pillEl.offsetWidth,
        offsetHeight = pillEl.offsetHeight;
      if (!(offsetWidth <= 0)) {
        setPillSize((prevSize) =>
          prevSize?.width === offsetWidth && prevSize?.height === offsetHeight
            ? prevSize
            : {
                width: offsetWidth,
                height: offsetHeight,
              }
        );
      }
    }
  }, [label, box?.width]);
  var pillPlacement = pillSize ?? {
      width: 16 + 7.2 * [...label].length,
      height: 18,
    },
    ref2 = React.useRef(null),
    ref3 = React.useRef(null);
  React.useLayoutEffect(() => {
    var cursorEl = ref2.current;
    if (cursorEl && travel.from && travel.ms !== 0) {
      var animate = cursorEl.animate,
        startDx = travel.from.dx,
        startDy = travel.from.dy;
      let ctrlDx = startDx / 2 - startDy * 0.2,
        ctrlDy = startDy / 2 + startDx * 0.2,
        keyframes = [];
      for (let stepIndex = 0; stepIndex <= 12; stepIndex++) {
        var u = stepIndex / 12;
        let startWeight = (1 - u) * (1 - u);
        u *= 2 * (1 - u);
        keyframes.push({
          transform: `translate(${(startWeight * startDx + u * ctrlDx).toFixed(2)}px, ${(startWeight * startDy + u * ctrlDy).toFixed(2)}px)`,
        });
      }
      animate.call(cursorEl, keyframes, {
        duration: travel.ms,
        easing: "ease-in-out",
      });
    }
  }, [overlay.cursor.u, overlay.cursor.v]);
  React.useLayoutEffect(() => {
    if (overlay.pressed) {
      ref3.current?.animate(
        [
          {
            transform: "scale(1)",
          },
          {
            transform: "scale(0.8)",
          },
          {
            transform: "scale(1)",
          },
        ],
        {
          duration: 160,
          delay: travel.ms,
          easing: "ease-out",
        }
      );
    }
  }, [overlay.stepKey]);
  pillPlacement =
    box && box.width > 0
      ? computeCursorPillOffset(
          {
            x: overlay.cursor.u * box.width,
            y: overlay.cursor.v * box.height,
          },
          box,
          pillPlacement
        )
      : {
          left: false,
          up: false,
          x: 12,
          y: 21,
        };
  return (
    <div
      ref={ref2}
      className="absolute"
      data-agy-cursor={overlay.actorId}
      data-agy-travel-ms={travel.ms}
      style={{
        position: "absolute",
        left: formatPercentString(overlay.cursor.u),
        top: formatPercentString(overlay.cursor.v),
        width: 14,
        height: 21,
      }}
    >
      {overlay.pressed && (
        <AgentCursorRipple
          key={overlay.stepKey}
          color={overlay.color}
          delayMs={travel.ms}
          count={overlay.stepIntent === "select" ? 2 : 1}
        />
      )}
      <svg
        width="14"
        height="21"
        viewBox="0 0 14 21"
        ref={ref3}
        aria-hidden="true"
        style={{
          display: "block",
          transformOrigin: "0 0",
        }}
      >
        <path
          d="M0 0 L0 17 L4.6 13.2 L7.6 20.2 L10.6 18.9 L7.7 12.2 L13.2 12.2 Z"
          fill={overlay.color}
          stroke="#fff"
          strokeWidth="1.5"
        />
      </svg>
      <div
        ref={ref}
        className="px-2 py-0.5 rounded-full text-xs font-semibold text-white whitespace-nowrap"
        data-agy-pill={`${pillPlacement.left ? "left" : "right"}-${pillPlacement.up ? "up" : "down"}`}
        style={{
          position: "absolute",
          left: pillPlacement.x,
          top: pillPlacement.y,
          background: overlay.color,
          whiteSpace: "nowrap",
          ...(box && box.width > 0
            ? {
                maxWidth: Math.max(0, box.width - 8),
                overflow: "hidden",
                textOverflow: "ellipsis",
              }
            : {}),
        }}
      >
        {label}
      </div>
    </div>
  );
}
function AgentTargetBoxOverlay({ o: overlay, box: box, delayMs: delayMs }) {
  var ref = React.useRef(null);
  React.useLayoutEffect(() => {
    if (!prefersReducedMotion2()) {
      ref.current?.animate(
        [
          {
            opacity: 0,
          },
          {
            opacity: 1,
            offset: 0.15,
          },
          {
            opacity: 1,
            offset: 0.35,
          },
          {
            opacity: 0,
          },
        ],
        {
          duration: 600,
          delay: delayMs,
          fill: "both",
        }
      );
    }
  }, [overlay.stepKey]);
  box = {
    position: "absolute",
    left: formatPercentString(box.u),
    top: formatPercentString(box.v),
    width: formatPercentString(box.w),
    height: formatPercentString(box.h),
  };
  return (
    <>
      <div
        className="absolute rounded-sm"
        data-agy-box={overlay.actorId}
        style={{
          ...box,
          border: `1.5px dashed ${overlay.color}`,
          opacity: 0.45,
        }}
      />
      <div
        ref={ref}
        data-agy-highlight={overlay.actorId}
        style={{
          ...box,
          borderRadius: 3,
          border: `1.5px solid ${overlay.color}`,
          background: `${overlay.color}1f`,
          opacity: 0,
        }}
      />
    </>
  );
}
function useCursorTravelTransitions(overlays, box) {
  var key = JSON.stringify(
      overlays.map((item) => item.cursor && [item.actorId, item.cursor.u, item.cursor.v])
    ),
    [cached, setCached] = React.useState(() => ({
      key: key,
      overlays: overlays,
      travels: new Map(),
    }));
  if (cached.key === key) return cached.travels;
  var reducedMotion = prefersReducedMotion2(),
    travels = new Map();
  for (let currentOverlay of overlays) {
    let cursor = currentOverlay.cursor;
    if (!cursor) continue;
    let cursor2 = cached.overlays.find(
        (overlay) => overlay.actorId === currentOverlay.actorId
      )?.cursor,
      dx = cursor2 && box ? (cursor2.u - cursor.u) * box.width : 0,
      dy = cursor2 && box ? (cursor2.v - cursor.v) * box.height : 0,
      distance = Math.hypot(dx, dy);
    travels.set(
      currentOverlay.actorId,
      cursor2?.u === cursor.u && cursor2.v === cursor.v
        ? (cached.travels.get(currentOverlay.actorId) ?? {
            ms: 0,
          })
        : distance < 1 || reducedMotion
          ? {
              ms: 0,
            }
          : {
              from: {
                dx: dx,
                dy: dy,
              },
              ms:
                currentOverlay.stepIntent === "typing"
                  ? 90
                  : !areFiniteNumbers(distance) || distance <= 0
                    ? 0
                    : Math.round(Math.min(900, 300 + 0.6 * distance)),
            }
    );
  }
  setCached({
    key: key,
    overlays: overlays,
    travels: travels,
  });
  return travels;
}
function ComputerOverlayLayer({ overlays: overlays, box: box }) {
  var cursorTravelTransitions = useCursorTravelTransitions(overlays, box);
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      data-agy-overlay=""
      style={absoluteInsetStyle}
    >
      {overlays.map((item) => {
        var travel = cursorTravelTransitions.get(item.actorId) ?? {
          ms: 0,
        };
        return (
          <div
            key={item.actorId}
            style={{
              opacity: item.alpha,
            }}
          >
            {item.box && (
              <AgentTargetBoxOverlay
                o={{
                  ...item,
                  box: item.box,
                }}
                box={item.box}
                delayMs={travel.ms}
              />
            )}
            {item.caret && (
              <AgentCaretOverlay actorId={item.actorId} caret={item.caret} color={item.color} />
            )}
            {item.cursor && (
              <AgentCursorOverlay
                o={{
                  ...item,
                  cursor: item.cursor,
                }}
                box={box}
                travel={travel}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
function useComputerControllerState(controller) {
  return React.useSyncExternalStore(controller.subscribe, controller.getSnapshot);
}
function ComputerStreamTile({ controller: controller, streamId: streamId }) {
  var frame = useComputerControllerState(controller),
    tile = computeStreamTiles(frame.state, frame.nowMs).find((item) => item.streamId === streamId),
    stream = tile ? frame.streamsByMid.get(tile.mid) : undefined,
    hasTile = tile !== undefined,
    ref = React.useRef(null),
    ref2 = React.useRef(null);
  React.useLayoutEffect(() => {
    var videoHost = ref.current;
    if (videoHost) {
      var orCreateVideoElement = getOrCreateVideoElement(controller, streamId);
      if (orCreateVideoElement.srcObject !== (stream ?? null)) {
        orCreateVideoElement.srcObject = stream ?? null;
      }
      if (orCreateVideoElement.parentNode !== videoHost) {
        videoHost.appendChild(orCreateVideoElement);
      }
      orCreateVideoElement.play().catch(() => {});
      var detachCapture = attachVideoFrameCapture(controller, streamId, orCreateVideoElement);
      return () => {
        detachCapture();
        if (orCreateVideoElement.parentNode === videoHost) {
          videoHost.removeChild(orCreateVideoElement);
        }
      };
    }
  }, [stream, streamId, controller, hasTile]);
  React.useEffect(() => {
    if (hasTile) {
      requestStreamKeyframe(controller, streamId);
    }
  }, [controller, streamId, hasTile, frame.phase]);
  var isMinimized = tile?.state === "minimized";
  React.useLayoutEffect(() => {
    if (hasTile) {
      getOrCreateVideoElement(controller, streamId).style.opacity = isMinimized ? "0.4" : "1";
    }
  }, [controller, streamId, hasTile, isMinimized]);
  var frameReady = useVideoFrameReady(controller, streamId, stream, hasTile);
  frame = getReconnectingPosterFrame(
    controller,
    tile,
    frame.state.liveSeen[streamId] === true,
    frameReady
  );
  var [videoAspect, setVideoAspect] = React.useState(0);
  React.useEffect(() => {
    if (hasTile) {
      var orCreateVideoElement = getOrCreateVideoElement(controller, streamId),
        updateAspect = () => {
          setVideoAspect(
            orCreateVideoElement.videoWidth > 0 && orCreateVideoElement.videoHeight > 0
              ? orCreateVideoElement.videoWidth / orCreateVideoElement.videoHeight
              : 0
          );
        };
      updateAspect();
      orCreateVideoElement.addEventListener("loadedmetadata", updateAspect);
      orCreateVideoElement.addEventListener("resize", updateAspect);
      return () => {
        orCreateVideoElement.removeEventListener("loadedmetadata", updateAspect);
        orCreateVideoElement.removeEventListener("resize", updateAspect);
      };
    }
  }, [stream, hasTile, controller, streamId]);
  var [containerSize, setContainerSize] = React.useState({
    width: 0,
    height: 0,
  });
  React.useEffect(() => {
    var containerEl = ref2.current;
    if (containerEl && typeof ResizeObserver !== "undefined") {
      var resizeObserver = new ResizeObserver(() => {
        setContainerSize({
          width: containerEl.clientWidth,
          height: containerEl.clientHeight,
        });
      });
      resizeObserver.observe(containerEl);
      setContainerSize({
        width: containerEl.clientWidth,
        height: containerEl.clientHeight,
      });
      return () => {
        resizeObserver.disconnect();
      };
    }
  }, [hasTile]);
  if (!tile) return null;
  frameReady = videoAspect || tile.aspect || (frame ? frame.width / frame.height : 0) || 1.6;
  var contentBox = fitAspectRatioBox(containerSize.width, containerSize.height, frameReady);
  return (
    <div
      ref={ref2}
      className="absolute inset-0 flex items-center justify-center bg-black"
      style={centeredOverlayStyle}
      data-mid={tile.mid}
    >
      <div
        className="relative shrink-0"
        data-agy-content-box={`${Math.round(contentBox.width)}x${Math.round(contentBox.height)}`}
        style={
          contentBox.width > 0
            ? {
                position: "relative",
                width: contentBox.width,
                height: contentBox.height,
              }
            : {
                position: "relative",
                aspectRatio: String(frameReady),
                width: "100%",
                maxHeight: "100%",
              }
        }
      >
        <div ref={ref} style={absoluteInsetStyle} data-agy-video-host="" />
        {frame && <ReconnectingPosterOverlay frame={frame} />}
        <ComputerOverlayLayer
          overlays={tile.overlays}
          box={contentBox.width > 0 ? contentBox : undefined}
        />
      </div>
      <StreamTileStatusBadge tile={tile} posterShown={!!frame} />
    </div>
  );
}
function StreamTileStatusBadge({ tile: tile, posterShown = false }) {
  if (posterShown && (tile.state === "waiting" || tile.state === "starting")) return null;
  var userInControl = tile.agent?.userInControl === true && tile.state === "live";
  if ((posterShown = userInControl ? "Paused" : STREAM_STATE_BADGE_LABELS[tile.state])) {
    var createElement = React.createElement;
    userInControl = userInControl ? "user-in-control" : tile.state;
    var redactReason = tile.redactReason;
    var title =
      tile.state === "redacted"
        ? (title = tile.redactReason)
          ? (REDACT_REASON_DESCRIPTIONS.get(title) ?? `Hidden by policy (${title}).`)
          : "Hidden by the preview policy."
        : undefined;
    tile = createElement.call(
      React,
      "div",
      {
        className:
          "absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded bg-black/70 text-white text-xs",
        "data-agy-badge": userInControl,
        "data-agy-redact-reason": redactReason,
        title: title,
      },
      tile.state === "redacted" && <SymbolIcon name="visibility_off" size={14} />,
      posterShown
    );
  } else tile = null;
  return tile;
}
function mapStreamTileToActuatorTile(item) {
  var data = {
      "stream-id": item.streamId,
      mid: item.mid,
    },
    actuatorTile = {
      key: `computer:${item.streamId}`,
      title: item.title,
      state: item.state,
      data: data,
      stoppable: !!item.agent && (!item.agent.stopped || item.agent.userInControl),
      canTakeOver: !!item.agent && !item.agent.stopped && !item.agent.userInControl,
      canHandBack: item.agent?.userInControl === true && true,
      stopped: item.agent?.stopped === true && !item.agent.userInControl,
    };
  if (item.agent?.userInControl) {
    data["user-in-control"] = "true";
  }
  if (item.aspect) {
    actuatorTile.aspect = item.aspect;
  }
  if (item.overlays.some((overlay) => overlay.intent === "typing")) {
    actuatorTile.activityLabel = "typing\u2026";
  }
  if (item.agent) {
    actuatorTile.color = item.agent.color;
    actuatorTile.agentLabel = item.agent.name;
    data["actor-id"] = item.agent.actorId;
  }
  return actuatorTile;
}
function getActiveComputerAgentKeys(computerControllerState) {
  return computerControllerState.hostAgentIds
    ? [...new Set(computerControllerState.hostAgentIds)].sort().map((item) => `computer:${item}`)
    : computerControllerState.hostActive
      ? ["computer"]
      : [];
}
function createComputerActuatorProvider(controller) {
  return {
    renderCombined: (mode) => (
      <CombinedPreviewCanvas
        controller={controller}
        mode={mode}
        renderOverlay={renderOverlay}
        renderBadge={renderBadge}
      />
    ),
    actuatorType: "computer",
    icon: "computer",
    useVisibility(visible) {
      React.useEffect(() => (visible ? controller.acquire() : undefined), [controller, visible]);
    },
    useTiles() {
      var computerControllerState = useComputerControllerState(controller);
      return React.useMemo(
        () =>
          computeStreamTiles(computerControllerState.state, computerControllerState.nowMs).map(
            (item) => mapStreamTileToActuatorTile(item)
          ),
        [computerControllerState.state, computerControllerState.nowMs]
      );
    },
    useChips() {
      var computerControllerState = useComputerControllerState(controller),
        statusChip =
          computerControllerState.phase !== "failed"
            ? undefined
            : {
                key: "computer:status",
                color: "var(--muted-foreground)",
                label: "Computer",
                detail: computerControllerState.detail
                  ? `Live preview unavailable \u00b7 ${computerControllerState.detail}`
                  : "Live preview unavailable",
                stopped: true,
                stoppable: false,
              };
      return React.useMemo(() => {
        var agentChips = computerControllerState.state.agents.map((agent) => {
          var key = `computer:${agent.actor.id}`,
            color = getActorColorHex(agent.actor),
            label = formatActorLabel(agent.actor);
          var appLabel = computerControllerState.state;
          var appName = agent.appName;
          appLabel = appName
            ? formatNonBundleAppName(appName) ||
              appLabel.appNames[appName.toLowerCase()] ||
              formatBundleAppName(appName)
            : "";
          return {
            key: key,
            color: color,
            label: label,
            detail: [
              appLabel,
              agent.userInControl ? "paused" : agent.stopped ? "stopped" : agent.mode,
            ]
              .filter(Boolean)
              .join(" \u00b7 "),
            stopped: agent.stopped === true && !agent.userInControl,
          };
        });
        return statusChip ? [statusChip, ...agentChips] : agentChips;
      }, [computerControllerState.state, statusChip?.detail, statusChip?.stopped]);
    },
    useActive() {
      var computerControllerState = useComputerControllerState(controller);
      return (
        computerControllerState.hostActive ||
        computerControllerState.state.agents.some((agent) => !agent.stopped)
      );
    },
    useScreenLocked() {
      var computerControllerState = useComputerControllerState(controller);
      return (
        computerControllerState.phase === "connected" && computerControllerState.state.screenLocked
      );
    },
    useActiveKeys() {
      var computerControllerState = useComputerControllerState(controller);
      return React.useMemo(
        () => getActiveComputerAgentKeys(computerControllerState),
        [computerControllerState.hostActive, computerControllerState.hostAgentIds]
      );
    },
    usePreviewState() {
      var previewState = useComputerControllerState(controller);
      previewState =
        previewState.phase === "failed"
          ? "unavailable"
          : previewState.phase === "connecting"
            ? "connecting"
            : undefined;
      return previewState;
    },
    renderTile(streamId) {
      return (streamId = streamId.data?.["stream-id"]) ? (
        <ComputerStreamTile controller={controller} streamId={streamId} />
      ) : null;
    },
    stop(tile) {
      if ((tile = tile.data?.["actor-id"])) {
        controller.stopAgent(tile);
      }
    },
    takeOver(tile) {
      var actorId = tile.data?.["actor-id"];
      if (actorId) {
        controller.takeOver(actorId);
        return `${tile.agentLabel ?? "The agent"} is paused in ${tile.title}; its view keeps playing here. Resume to let it continue.`;
      }
    },
    handBack(tile) {
      if ((tile = tile.data?.["actor-id"])) {
        controller.handBack(tile);
      }
    },
    stopAll() {
      controller.stopAll();
    },
  };
}
function sanitizeActiveAgentIds(agentIds) {
  return Array.isArray(agentIds)
    ? agentIds
        .filter((item) => typeof item === "string" && item.length > 0)
        .filter((item) => item.length <= 256)
        .slice(0, 32)
    : [];
}
function wrapComputerPreviewBridge(agyComputerPreview) {
  var bridge = {
      open: () => agyComputerPreview.open(),
      answer: (sessionId, answer) => agyComputerPreview.answer(sessionId, answer),
      renew: (sessionId) => agyComputerPreview.renew(sessionId),
      close: (sessionId) => agyComputerPreview.close(sessionId),
    },
    stopAll = agyComputerPreview.stopAll,
    stopAgent = agyComputerPreview.stopAgent;
  if (stopAll) {
    bridge.stopAll = () => stopAll.call(agyComputerPreview);
  }
  if (stopAgent) {
    bridge.stopAgent = (actorId) => stopAgent.call(agyComputerPreview, actorId);
  }
  var getActive = agyComputerPreview.getActive,
    onActive = agyComputerPreview.onActive;
  if (onActive) {
    bridge.onAgentsActive = (callback) => {
      var emitted = false;
      onActive.call(agyComputerPreview, (active) => {
        emitted = true;
        callback(active);
      });
      getActive
        ?.call(agyComputerPreview)
        .then((result) => {
          if (!emitted) {
            callback(result);
          }
        })
        .catch(() => {});
    };
  }
  var getActiveAgents = agyComputerPreview.getActiveAgents,
    onActiveAgents = agyComputerPreview.onActiveAgents;
  if (onActiveAgents) {
    bridge.onActiveAgents = (callback) => {
      var subscribed = true,
        emitted = false,
        unsubscribe = onActiveAgents.call(agyComputerPreview, (agentIds) => {
          emitted = true;
          if (subscribed) {
            callback(sanitizeActiveAgentIds(agentIds));
          }
        });
      getActiveAgents
        ?.call(agyComputerPreview)
        .then((result) => {
          if (subscribed && !emitted) {
            callback(sanitizeActiveAgentIds(result));
          }
        })
        .catch(() => {});
      return () => {
        subscribed = false;
        unsubscribe();
      };
    };
  }
  return bridge;
}
export function createComputerPreviewFeature() {
  var agyComputerPreview = window.agyComputerPreview;
  if (agyComputerPreview) {
    var cachedPane,
      getPane = () => {
        if (!cachedPane) {
          var providers = wrapComputerPreviewBridge(agyComputerPreview);
          let controller = computerPreviewControllers.get(providers);
          if (!controller) {
            controller = new ComputerPreviewController(providers);
            computerPreviewControllers.set(providers, controller);
          }
          providers = [createComputerActuatorProvider(controller)];
          cachedPane = {
            providers: providers,
            inner: createAgentsPaneDescriptor(providers),
          };
        }
        return cachedPane;
      },
      permissions = createComputerPermissionsClient(agyComputerPreview);
    if (permissions) {
      permissions.appName = "Antigravity";
    }
    return {
      auxPane: [
        "agentsLive",
        {
          toString: () => "{}",
          fromString: () => ({}),
          title: "Agents",
          icon: "computer",
          getIcon: (f) => getPane().inner.getIcon?.(f) ?? "computer",
          isEqual: () => true,
          MainHeader: function (props) {
            var MainHeader = getPane().inner.MainHeader;
            return <>{React.createElement(MainHeader, props)}</>;
          },
          Content: function (props) {
            var Content = getPane().inner.Content;
            return <>{React.createElement(Content, props)}</>;
          },
          hideFindInPane: true,
          plusMenuEntry: {
            label: "Agents",
            icon: "computer",
          },
        },
      ],
      autoOpener: function () {
        return useFeatureManager().get("customSidePanels")?.has("agentsLive") ? (
          <AgentsPaneAutoOpener providers={getPane().providers} />
        ) : (
          <></>
        );
      },
      permissions: permissions,
    };
  }
}
export function subscribeCsrfTokenChange(listener) {
  csrfTokenListeners.add(listener);
  return () => {
    csrfTokenListeners.delete(listener);
  };
}
export function getProductName() {
  var productName = window.__APP_CONFIG__?.productName;
  if (!productName) throw Error("Missing product name in __APP_CONFIG__");
  return productName;
}
export async function exchangeBootstrapAuthToken() {
  if (typeof window !== "undefined" && window.location) {
    var hash = window.location.hash;
    if (hash && hash.includes("t=")) {
      var match = hash.match(/[#&]t=([^&]+)/);
      if (match && match[1]) {
        try {
          let nextHash = hash
            .slice(1)
            .split("&")
            .filter((item) => !item.startsWith("t="))
            .join("&");
          window.history.replaceState(
            window.history.state,
            "",
            window.location.pathname + window.location.search + (nextHash ? `#${nextHash}` : "")
          );
        } catch {}
        try {
          var bootstrapToken = decodeURIComponent(match[1]);
        } catch {
          return;
        }
        try {
          let response = await fetch("/auth", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              bootstrapToken: bootstrapToken,
            }),
          });
          if (response.ok) {
            let authData = await response.json();
            if (authData.sessionToken) {
              cachedSessionCsrfToken = authData.sessionToken;
              try {
                window.localStorage?.setItem("agy_session_csrf_token", authData.sessionToken);
              } catch {}
              let appWindow;
              (appWindow = window).__APP_CONFIG__ ?? (appWindow.__APP_CONFIG__ = {});
              return (window.__APP_CONFIG__.csrfToken = authData.sessionToken);
            }
          }
        } catch {}
      }
    }
  }
}
export function getCsrfToken() {
  if (cachedSessionCsrfToken) return cachedSessionCsrfToken;
  var csrfToken = window.__APP_CONFIG__?.csrfToken;
  if (csrfToken) {
    try {
      if (window.localStorage?.getItem("agy_session_csrf_token") !== null) {
        window.localStorage?.setItem("agy_session_csrf_token", csrfToken);
      }
    } catch {}
    return csrfToken;
  }
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      let item = window.localStorage.getItem("agy_session_csrf_token");
      if (item) return (cachedSessionCsrfToken = item);
    }
  } catch {}
  csrfToken = __S.AHd?.();
  if (!csrfToken) throw Error("Missing LS CSRF token cookie");
  return csrfToken;
}
export async function refreshCsrfToken(options) {
  try {
    let response = await fetch(window.location.href, {
      cache: "no-store",
    });
    if (response.ok) {
      var match = (await response.text()).match(/"?csrfToken"?\s*:\s*"([^"]*)"/);
      if (match) {
        var csrfToken = match[1];
        if (csrfToken) {
          try {
            var item = window.localStorage?.getItem("agy_session_csrf_token");
            if (item !== null && item !== undefined) {
              window.localStorage?.setItem("agy_session_csrf_token", csrfToken);
            }
          } catch {}
          var prevToken = cachedSessionCsrfToken ?? item ?? window.__APP_CONFIG__?.csrfToken;
          if (cachedSessionCsrfToken !== undefined || item) cachedSessionCsrfToken = csrfToken;
          var appWindow;
          (appWindow = window).__APP_CONFIG__ ?? (appWindow.__APP_CONFIG__ = {});
          window.__APP_CONFIG__.csrfToken = csrfToken;
          if (csrfToken !== prevToken)
            for (let listener of [...csrfTokenListeners]) listener(csrfToken);
          return csrfToken;
        }
        if (options?.invalidateStoredOnRedacted)
          try {
            window.localStorage?.removeItem("agy_session_csrf_token");
          } catch {}
      }
    }
  } catch (error) {
    undefined;
    console.error("[refreshCsrfToken] Failed to refresh CSRF token:", error);
  }
}
export function getAppVersion() {
  return window.__APP_CONFIG__?.appVersion;
}
export function isAppDevMode() {
  return !!window.__APP_CONFIG__?.devMode;
}
export function formatProductDisplayName() {
  var name = getProductName();
  if (name.toLowerCase() === "antigravity") return "Gravity";
  return name
    .split("-")
    .map((item) =>
      item.toLowerCase() === "cli" ? "CLI" : item.charAt(0).toUpperCase() + item.slice(1)
    )
    .join(" ");
}
export function createDevToolingFeature(services, nuxesProvider) {
  if (isAppDevMode())
    return {
      reloadWindow: () => {
        window.location.reload();
      },
      resetOnboarding: () => {
        writeJetboxAppState(services, {
          postOnboarding: create(PostOnboardingStateSchema, {
            completedSteps: [],
          }),
          agentOnboardingCompleted: 1,
        });
      },
      resetNux: () => {
        nuxesProvider.pushUpdate({
          kind: "reset",
        });
      },
    };
}
function createExtensionStorageBridge(extensionApi) {
  return {
    getItems: async () => {
      return (await extensionApi.storageGetItems({})).items;
    },
    updateItems: async (updates) => {
      let keysToDelete = [],
        items = {};
      for (let [key, value] of Object.entries(updates)) {
        updates = key;
        let itemValue = value;
        if (itemValue == null) {
          keysToDelete.push(updates);
        } else {
          items[updates] = itemValue;
        }
      }
      try {
        await extensionApi.storageUpdateItems({
          items: items,
          keysToDelete: keysToDelete,
        });
      } catch (error) {
        undefined;
        console.error(
          "[extensionStorageBridge] Call to extensionApi.storageUpdateItems() failed:",
          error
        );
      }
    },
  };
}
function createDownloadBlobMessage(promise) {
  var downloadBlobMessage = new DownloadBlobMessage();
  return setStringField(downloadBlobMessage, 1, promise);
}
function setDownloadBlobFilename(downloadBlobMessage, filename) {
  return setStringField(downloadBlobMessage, 2, filename);
}
function setDownloadBlobMimeType(downloadBlobMessage, type) {
  return setStringField(downloadBlobMessage, 3, type);
}
export function getInstancesList(message) {
  var internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows =
    message.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows;
  return accessJspbRepeatedMessages(
    message,
    internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
    internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows[jspbArrayStateKey] | 0,
    InstanceInfoMessage,
    1,
    undefined,
    false,
    true
  );
}
function setNotificationPayloadId(notificationPayload, id) {
  return setStringField(notificationPayload, 1, id);
}
function setNotificationPayloadBody(notificationPayload, body) {
  return setStringField(notificationPayload, 3, body);
}
function setNotificationPayloadSilent(notificationPayload, silent) {
  return setJspbField(notificationPayload, 4, silent == null ? silent : assertJspbBoolean(silent));
}
function createShowNotificationMessage(notificationPayload) {
  var showNotificationMessage = new ShowNotificationMessage();
  return setWrapperField(showNotificationMessage, 1, notificationPayload);
}
function getStorageItemsMap(storageItemsResponse) {
  return getMapField(storageItemsResponse, 1);
}
export function createIframeUrlMessage(url) {
  var iframeUrlMessage = new IframeUrlMessage();
  return setStringField(iframeUrlMessage, 1, url);
}
function setIframeShowNotification(iframeMessage, showNotificationMessage) {
  return setOneofMessageField(iframeMessage, 5, hostMessageOneofFields, showNotificationMessage);
}
function createPermissionQueryMessage() {
  var iframeMessage = new IframeMessage(),
    notificationPermissionQuery = new NotificationPermissionQuery();
  return setOneofMessageField(
    iframeMessage,
    6,
    hostMessageOneofFields,
    notificationPermissionQuery
  );
}
function createNotificationPermissionRequest() {
  var iframeMessage = new IframeMessage(),
    notificationPermissionRequest = new NotificationPermissionRequest();
  return setOneofMessageField(
    iframeMessage,
    8,
    hostMessageOneofFields,
    notificationPermissionRequest
  );
}
function setIframeDownloadBlob(iframeMessage, downloadBlobMessage) {
  return setOneofMessageField(iframeMessage, 17, hostMessageOneofFields, downloadBlobMessage);
}
function createInstanceUpdatedMessage() {
  var iframeMessage = new IframeMessage(),
    reloadUpdatedInstanceMessage = new ReloadUpdatedInstanceMessage();
  return setOneofMessageField(
    iframeMessage,
    24,
    hostMessageOneofFields,
    reloadUpdatedInstanceMessage
  );
}
function createStorageRequestMessage() {
  var iframeMessage = new IframeMessage(),
    storageItemsQueryMessage = new StorageItemsQueryMessage();
  return setOneofMessageField(iframeMessage, 29, hostMessageOneofFields, storageItemsQueryMessage);
}
export function deserializeIframeMessage(data) {
  if (!data) return null;
  if (data.jspbPayload)
    try {
      return deserializeIframeMessageJspb(data.jspbPayload);
    } catch (error) {
      console.error("Failed to deserialize IframeMessage proto:", error);
    }
  return null;
}
export function serializeJspbPayload(message) {
  return {
    jspbPayload: message.serialize(),
  };
}
export function toProtoThemeMode(themeMode) {
  switch (themeMode) {
    case "system":
      return 1;
    case "light":
      return 2;
    case "dark":
      return 3;
    default:
      return 0;
  }
}
export function sanitizeCustomBackgroundHex(hexColor) {
  if (
    typeof hexColor === "string" &&
    ((hexColor = hexColor.trim()), HEX_COLOR_REGEX.test(hexColor))
  ) {
    var normalizedHex = hexColor.toLowerCase();
    if (normalizedHex !== "#f3f3f3" && normalizedHex !== "#161616") return hexColor;
  }
}
export function parseHostThemePalette(serializedTheme) {
  if (!serializedTheme) return null;
  try {
    return deserializeUserThemeMessage(serializedTheme);
  } catch {
    return null;
  }
}
export function postHostMessage(message) {
  window.parent.postMessage(serializeJspbPayload(message), "*");
}
export function subscribeIframeMessages(onMessage) {
  if (!isInIframe()) return () => {};
  var handleMessage = (event) => {
    if (!isPostMessageRpc(event.data)) {
      if ((event = deserializeIframeMessage(event.data))) {
        onMessage(event);
      }
    }
  };
  window.addEventListener("message", handleMessage);
  return () => {
    window.removeEventListener("message", handleMessage);
  };
}
export async function downloadBlobViaHost(blob, filename) {
  let type = blob.type || "application/octet-stream",
    promise = await new Promise((resolve, reject) => {
      var fileReader = new FileReader();
      fileReader.onloadend = () => {
        if (typeof fileReader.result === "string") {
          resolve(fileReader.result.split(",")[1] || "");
        } else {
          reject(Error("Failed to convert blob to base64"));
        }
      };
      fileReader.onerror = () => reject(fileReader.error || Error("FileReader error"));
      fileReader.readAsDataURL(blob);
    });
  postHostMessage(
    setIframeDownloadBlob(
      new IframeMessage(),
      setDownloadBlobMimeType(
        setDownloadBlobFilename(createDownloadBlobMessage(promise), filename),
        type
      )
    )
  );
}
export function reloadHostCallback() {
  if (isInIframe()) {
    var iframeMessage = new IframeMessage();
    var reloadHostMessage = new ReloadHostMessage();
    iframeMessage = setOneofMessageField(
      iframeMessage,
      27,
      hostMessageOneofFields,
      reloadHostMessage
    );
    postHostMessage(iframeMessage);
  }
}
function createIframeStorageBridge() {
  return {
    getItems() {
      return new Promise((resolve, reject) => {
        var timeoutId = setTimeout(() => {
            unsubscribe();
            reject(Error("Host did not answer storage request within 2000ms"));
          }, 2e3),
          unsubscribe = subscribeIframeMessages((message) => {
            if (
              hasJspbMessageField(message, getJspbOneofField(message, hostMessageOneofFields, 30))
            ) {
              clearTimeout(timeoutId);
              unsubscribe();
              var items = {};
              for (let [key, value] of getStorageItemsMap(
                getJspbOneofMessageOrDefault(message, StorageItemsResponseMessage, 30)
              ).entries())
                items[key] = value;
              resolve(items);
            }
          });
        postHostMessage(createStorageRequestMessage());
      });
    },
    updateItems(updates) {
      var updateMessage = new UpdateStorageItemsMessage(),
        keysToDelete = [];
      for (let [entryKey, entryValue] of Object.entries(updates)) {
        updates = entryKey;
        let itemValue = entryValue;
        if (itemValue === null) {
          keysToDelete.push(updates);
        } else {
          getMapField(updateMessage, 1).set(updates, itemValue);
        }
      }
      setJspbRepeatedStringField(updateMessage, 2, keysToDelete);
      keysToDelete = new IframeMessage();
      updateMessage = setOneofMessageField(keysToDelete, 31, hostMessageOneofFields, updateMessage);
      postHostMessage(updateMessage);
      return Promise.resolve();
    },
  };
}
export async function initClientStorageService(extensionApi) {
  if (typeof window !== "undefined" && window.nativeStorage)
    try {
      let storageService = new BridgedStorageService(window.nativeStorage);
      await storageService.init();
      return {
        backend: "native-bridge",
        storageService: storageService,
      };
    } catch (error) {
      undefined;
      console.warn(
        "[clientStorageFeature] native storage bridge failed to initialize, falling back:",
        error
      );
    }
  if (getIsExtensionView() && extensionApi)
    try {
      let storageService = new BridgedStorageService(createExtensionStorageBridge(extensionApi));
      await storageService.init();
      return {
        backend: "extension-bridge",
        storageService: storageService,
      };
    } catch (error) {
      undefined;
      console.warn(
        "[clientStorageFeature] extension storage bridge failed to initialize, falling back:",
        error
      );
    }
  if (isRemoteControl() && isInIframe())
    try {
      let storageService = new BridgedStorageService(createIframeStorageBridge());
      await storageService.init();
      return {
        backend: "iframe-bridge",
        storageService: storageService,
      };
    } catch (error) {
      undefined;
      console.warn(
        "[clientStorageFeature] iframe storage bridge failed to initialize, falling back:",
        error
      );
    }
  try {
    window.localStorage.setItem("__storage_test__", "__storage_test__");
    window.localStorage.removeItem("__storage_test__");
    var storageService = new LocalStorageService();
  } catch (error) {
    console.warn(
      "localStorage is not accessible, falling back to in-memory storage. Changes will not persist across reloads.",
      error
    );
    storageService = new MemoryStorageService();
  }
  return {
    backend: "web",
    storageService: storageService,
  };
}
function createSafeContentFrameMounter({ productId: productId, shimOptions: shimOptions }) {
  var cooldownUntil = 0;
  return ({ document: htmlDoc, container: container, allow: allow, onError: onError }) => {
    if (!isSafeContentFrameSupported())
      throw Error("SafeContentFrame is not supported in this browser");
    if (Date.now() < cooldownUntil) throw Error("SafeContentFrame recently failed to render");
    var safeContentFrame = new SafeContentFrame(productId, shimOptions);
    if (allow) {
      safeContentFrame.shimIframe.allow = allow;
    }
    var element = container.ownerDocument.createElement("div");
    element.style.width = "100%";
    element.style.height = "100%";
    container.appendChild(element);
    var abortController = new AbortController(),
      resolveOrigin,
      rejectOrigin;
    container = new Promise((resolve, reject) => {
      resolveOrigin = resolve;
      rejectOrigin = reject;
    });
    container.catch(() => {});
    var settle = (err) => {
      if (!abortController.signal.aborted) {
        abortController.abort(Error("settled"));
        if (err !== undefined) {
          cooldownUntil = Date.now() + 6e5;
          rejectOrigin(err);
          onError(err);
        }
      }
    };
    (async () => {
      try {
        await waitTimeoutWithAbort({
          signal: abortController.signal,
        });
        settle(Error("SafeContentFrame did not render in time"));
      } catch {}
    })();
    (async () => {
      try {
        let renderResult = await safeContentFrame.renderHtml(htmlDoc, element);
        if (!abortController.signal.aborted) {
          resolveOrigin(renderResult.origin);
        }
        settle();
      } catch (error) {
        undefined;
        settle(error);
      }
    })();
    return {
      iframe: safeContentFrame.shimIframe,
      origin: container,
      dispose: () => {
        if (!abortController.signal.aborted) {
          rejectOrigin(Error("SafeContentFrame was disposed"));
        }
        settle();
        element.remove();
      },
    };
  };
}
function convertUriToFilePath(uri) {
  if (uri.authority && uri.path.length > 1)
    return `\\\\${uri.authority}${uri.path.replace(/\//g, "\\")}`;
  var driveMatch = /^\/([a-zA-Z]):(.*)$/.exec(uri.path);
  return driveMatch
    ? `${driveMatch[1].toLowerCase()}:${driveMatch[2].replace(/\//g, "\\") || "\\"}`
    : uri.path;
}
function convertFilePathToUri(filePath) {
  var uncMatch = /^\\\\([^\\]+)(.*)$/.exec(filePath);
  return uncMatch
    ? uriFrom2({
        scheme: "file",
        authority: uncMatch[1],
        path: uncMatch[2].replace(/\\/g, "/") || "/",
      })
    : /^[a-zA-Z]:/.test(filePath)
      ? uriFrom2({
          scheme: "file",
          path: `/${filePath.replace(/\\/g, "/")}`,
        })
      : uriFrom2({
          scheme: "file",
          path: filePath.replace(/^\/+/, "/"),
        });
}
export function createInteractiveFolderPickerFeature(deps, homeDirUri) {
  return {
    label: "Open Folder (Interactive)",
    id: "add-folder",
    isImportant: true,
    addWorkspace: async (options) => {
      let showInteractiveFolderPicker = options.showInteractiveFolderPicker,
        recordError = options.recordError,
        initialPath = homeDirUri ? convertUriToFilePath(homeDirUri) : "/",
        selectedPath = await showInteractiveFolderPicker({
          initialPath: initialPath,
          fetchDirectoryContents: async (dirPath) => {
            try {
              let uri = normalizeUri2(
                  dirPath.startsWith("file://") ? dirPath : convertFilePathToUri(dirPath)
                ),
                readDirRequest = create(ReadDirRequestSchema, {
                  uri: uri,
                });
              return (await deps.lsClient.readDir(readDirRequest)).entries
                .filter((entry) => entry.fileType === 2)
                .map((item) => {
                  var label = item.uri,
                    id = item.uri;
                  try {
                    let uri = parseUri(item.uri);
                    label = uri.path.split("/").pop() || item.uri;
                    id = convertUriToFilePath(uri);
                  } catch (error) {
                    recordError(
                      uiErrorIds.URL_PARSE_FAILED,
                      `[InteractiveFolderPickerFeature] Failed to parse URI ${item.uri} with error: ${error}`
                    );
                  }
                  return {
                    id: id,
                    label: label,
                    isDir: true,
                  };
                })
                .filter((item) => item.label !== "." && item.label !== ".." && item.id !== dirPath);
            } catch (error) {
              undefined;
              recordError(
                uiErrorIds.DIRECTORY_READ_FAILED,
                error instanceof Error
                  ? `[InteractiveFolderPickerFeature] Failed to read directory ${dirPath}: ${error.message}`
                  : error
              );
              return [];
            }
          },
          statPath: async (targetPath) => {
            let uri = normalizeUri2(
              targetPath.startsWith("file://") ? targetPath : convertFilePathToUri(targetPath)
            );
            try {
              let statRequest = create(StatUriRequestSchema, {
                uri: uri,
              });
              return {
                exists: true,
                isDirectory: (await deps.lsClient.statUri(statRequest)).fileType === 2,
              };
            } catch {
              undefined;
              return {
                exists: false,
                isDirectory: false,
              };
            }
          },
          createDirectory: async (newDirPath) => {
            let uri = normalizeUri2(
                newDirPath.startsWith("file://") ? newDirPath : convertFilePathToUri(newDirPath)
              ),
              createDirRequest = create(CreateDirectoryRequestSchema, {
                uri: uri,
              });
            await deps.lsClient.createDirectory(createDirRequest);
          },
        });
      if (selectedPath)
        try {
          let uri = normalizeUri2(
              selectedPath.startsWith("file://") ? selectedPath : convertFilePathToUri(selectedPath)
            ),
            selectedStatRequest = create(StatUriRequestSchema, {
              uri: uri,
            }),
            statResult = await deps.lsClient.statUri(selectedStatRequest);
          if (statResult.fileType !== 2)
            recordError(
              uiErrorIds.DIRECTORY_READ_FAILED,
              `[InteractiveFolderPickerFeature] Selected path is not a directory: ${selectedPath}`
            );
          else
            return {
              workspaceUri: normalizeUri2(statResult.normalizedUri || uri),
            };
        } catch (error) {
          undefined;
          recordError(
            uiErrorIds.DIRECTORY_READ_FAILED,
            error instanceof Error
              ? `[InteractiveFolderPickerFeature] Failed to stat selected URI ${selectedPath}: ${error.message}`
              : error
          );
        }
    },
  };
}
async function checkManualUpdateStatus(feature) {
  try {
    if (!feature.isUpdating.getState()) {
      var updateStatus = await feature.lsClient.getUpdateStatus({});
      if (updateStatus.status) {
        feature.JSC$21573_hasStatus = true;
        feature.currentVersion.setState(updateStatus.status.currentVersion);
        feature.updateAvailable = updateStatus.status.updateAvailable;
        if (feature.updateAvailable) {
          var updateLevel = feature.updateLevel,
            setState = updateLevel.setState;
          var state = feature.currentVersion.getState(),
            urgencyConfig = feature.options.urgencyConfig;
          if (urgencyConfig?.referenceDate) {
            var dateParts = parseDateParts(state.split(".")),
              dateParts2 = parseDateParts(
                urgencyConfig.referenceDate.replace(/\./g, "-").split("-")
              );
            if (dateParts && dateParts2) {
              var daysBehind = Math.ceil((dateParts2.getTime() - dateParts.getTime()) / 864e5);
              var urgencyLevel =
                daysBehind >= urgencyConfig.level4Days
                  ? 4
                  : daysBehind >= urgencyConfig.level3Days
                    ? 3
                    : daysBehind >= urgencyConfig.level2Days
                      ? 2
                      : 1;
            } else urgencyLevel = 1;
          } else urgencyLevel = 1;
          setState.call(updateLevel, urgencyLevel);
          feature.shouldShow.setState(true);
        } else {
          feature.updateLevel.setState(0);
          feature.shouldShow.setState(false);
        }
      }
      feature.checkFailing = false;
    }
  } catch (error) {
    undefined;
    if (!feature.checkFailing) {
      feature.checkFailing = true;
      feature.options.recordError(uiErrorIds.UPDATE_STATUS_CHECK_FAILED, error);
    }
  } finally {
    scheduleUpdateStatusCheck(feature);
  }
}
function scheduleUpdateStatusCheck(feature) {
  if (!feature.disposed) {
    if (feature.timeoutId !== undefined) {
      clearTimeout(feature.timeoutId);
    }
    feature.timeoutId = setTimeout(
      () => void checkManualUpdateStatus(feature),
      getUpdateCheckDelayMs(feature)
    );
  }
}
function getUpdateCheckDelayMs(feature) {
  if (feature.JSC$21573_hasStatus) return 18e5;
  var delayMs = Math.min(15e3 * 2 ** feature.unansweredChecks, 18e5);
  feature.unansweredChecks++;
  return delayMs;
}
function parseDateParts(parts) {
  if (parts.length < 3) return null;
  var year = parseInt(parts[0], 10),
    monthIndex = parseInt(parts[1], 10) - 1;
  parts = parseInt(parts[2], 10);
  return isNaN(year) ||
    isNaN(monthIndex) ||
    isNaN(parts) ||
    year < 2e3 ||
    monthIndex < 0 ||
    monthIndex > 11 ||
    parts < 1 ||
    parts > 31
    ? null
    : new Date(year, monthIndex, parts);
}
function fallbackInstructionsComponent() {
  return (
    <div className="space-y-3 text-foreground">
      <p>A new version is available.</p>
      <div className="space-y-2">
        <p className="font-medium">To update:</p>
        <ol className="list-decimal list-inside space-y-1.5 text-sm">
          <li>
            Go to the machine you are controlling and quit Antigravity. It installs pending updates
            the next time it starts.
          </li>
          <li>Start it again.</li>
          <li>Reload this window.</li>
        </ol>
      </div>
    </div>
  );
}
function delayUpdateStatusPoll() {
  return new Promise((resolve) => {
    setTimeout(resolve, 2e3);
  });
}
export function createManualUpdateNudgeFeature(lsClient, recordError) {
  var previousVersion = "",
    fetchCurrentVersion = async () => {
      try {
        return (await lsClient.getUpdateStatus({})).status?.currentVersion ?? "";
      } catch {
        undefined;
        return "";
      }
    };
  return new ManualUpdateNudgeFeature(lsClient, {
    fallbackInstructionsComponent: fallbackInstructionsComponent,
    recordError: recordError,
    beforeApply: async () => {
      previousVersion = await fetchCurrentVersion();
    },
    afterApply: async () => {
      let pollStartMs = Date.now(),
        nextVersion = "";
      for (; Date.now() - pollStartMs < 18e4;) {
        await delayUpdateStatusPoll();
        if ((nextVersion = await fetchCurrentVersion()) && nextVersion !== previousVersion) break;
        nextVersion = "";
      }
      if (!nextVersion) throw Error("Timed out waiting for the update to be installed.");
      let instanceUpdatedMessage = createInstanceUpdatedMessage();
      window.parent.postMessage(serializeJspbPayload(instanceUpdatedMessage), "*");
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          reject(Error("Timed out waiting for the updated instance to load."));
        }, 2e4);
      });
    },
  });
}
export function createConnectionBannersFeature(connectionHealthProvider) {
  var observableState = new ObservableState([]),
    disconnectTimerId = null,
    disconnectBanner = {
      key: "ls-disconnect",
      message: isRemoteControl()
        ? "Lost connection to the remote instance. Please wait a minute or refresh the page."
        : "Lost connection to the language server. Agent features may not work.",
      ...undefined,
    };
  connectionHealthProvider.onDidChange((isConnected) => {
    if (isConnected) {
      if (disconnectTimerId) {
        clearTimeout(disconnectTimerId);
        disconnectTimerId = null;
      }
      if (observableState.getState().length > 0) {
        observableState.setState([]);
      }
    } else {
      disconnectTimerId ||= setTimeout(() => {
        disconnectTimerId = null;
        observableState.setState([disconnectBanner]);
      }, 15e3);
    }
  });
  return observableState;
}
export function createRecentWorkspacesProvider(store) {
  var recentWorkspaces = [],
    emitter3 = new Emitter3(),
    computeRecentWorkspaces = (summariesState) => {
      var map = new Map();
      for (let summary of Object.values(summariesState.summaries)) {
        summariesState = getTrajectoryWorkspaceUris(summary).at(0);
        if (!summariesState) continue;
        let label = summariesState.split("/").pop() ?? summariesState,
          existingEntry = map.get(summariesState),
          latestTime = summary.lastUserInputTime
            ? timestampDate(summary.lastUserInputTime)
            : undefined;
        if (existingEntry) {
          if (latestTime && (!existingEntry.latestTime || latestTime > existingEntry.latestTime)) {
            existingEntry.latestTime = latestTime;
          }
        } else {
          map.set(summariesState, {
            latestTime: latestTime,
            label: label,
          });
        }
      }
      return Array.from(map.entries())
        .sort((entryA, entryB) => {
          entryA = entryA[1].latestTime;
          entryB = entryB[1].latestTime;
          return entryA || entryB
            ? entryA
              ? entryB
                ? entryB.getTime() - entryA.getTime()
                : -1
              : 1
            : 0;
        })
        .map(([uri, workspaceInfo]) => ({
          uri: uri,
          label: workspaceInfo.label,
        }));
    },
    prevSummariesState = selectTrajectorySummariesState(store.getState());
  recentWorkspaces = computeRecentWorkspaces(prevSummariesState);
  var unsubscribe = store.subscribe(() => {
    var trajectorySummaries =
      store.getState().trajectorySummaries ?? initialTrajectorySummariesState;
    if (trajectorySummaries !== prevSummariesState) {
      prevSummariesState = trajectorySummaries;
      recentWorkspaces = computeRecentWorkspaces(trajectorySummaries);
      emitter3.fire(recentWorkspaces);
    }
  });
  return {
    provider: {
      getState: () => recentWorkspaces,
      onDidChange: emitter3.event,
    },
    disposable: {
      dispose: () => {
        unsubscribe();
        emitter3.dispose();
      },
    },
  };
}
function isSpecialEventSoundEnabled(stateStore) {
  return (
    isMendelFlagEnabled(getMendelExperimentProvider(), "enable-notifications-settings") &&
    (stateStore?.getEnableSoundsForSpecialEvents() ?? false)
  );
}
async function playAgentNotificationSound(soundFile, stateStore) {
  if (soundFile && isSpecialEventSoundEnabled(stateStore) && !isVoiceSessionActive()) {
    var fetchStartMs = Date.now();
    try {
      let response = await fetch(soundFile);
      if (response.ok) {
        var blob = await response.blob();
        if (isSpecialEventSoundEnabled(stateStore) && !isVoiceSessionActive()) {
          var nowMs = Date.now();
          if (!(nowMs - fetchStartMs > 5e3 || nowMs - lastAgentSoundPlayedAt < 2e3)) {
            lastAgentSoundPlayedAt = nowMs;
            var objectUrl = objectUrlFromSafeSource2(blob),
              audio = new Audio(objectUrl);
            audio.volume = (stateStore?.getAgentSoundVolume() ?? 100) / 100;
            soundFile = () => {
              URL.revokeObjectURL(objectUrl);
            };
            audio.addEventListener("ended", soundFile);
            audio.addEventListener("error", soundFile);
            try {
              await audio.play();
            } catch (error) {
              undefined;
              URL.revokeObjectURL(objectUrl);
              console.debug("Agent sound playback blocked.", error);
            }
          }
        }
      }
    } catch (error) {
      undefined;
      console.warn("Failed to play agent sound.", error);
    }
  }
}
export function createNuxesProvider(nuxService, lsClient) {
  function pushUpdate(update) {
    if (update.kind === "refetch") fetchNuxes();
    else {
      var state = observableState.getState();
      if (state.kind === 0) pendingUpdates.push(update);
      else
        switch (update.kind) {
          case "dismiss":
            switch (map.get(update.nuxId) ?? "persistent") {
              case "persistent":
                nuxService.dismissNux(update.nuxId);
                break;
              case "untilReload":
                observableState.setState({
                  ...state,
                  untilReloadDismissedNuxes: {
                    ...state.untilReloadDismissedNuxes,
                    [update.nuxId]: true,
                  },
                });
            }
            break;
          case "markImpressionReported":
            observableState.setState({
              ...state,
              impressionReportedNuxes: {
                ...state.impressionReportedNuxes,
                [update.nuxId]: true,
              },
            });
            break;
          case "reset":
            observableState.setState({
              ...state,
              untilReloadDismissedNuxes: {},
              impressionReportedNuxes: {},
            });
            resetSeenNuxs(nuxService);
            break;
          case "addMountedLocation":
            if (state.mountedLocations[update.location]) break;
            observableState.setState({
              ...state,
              mountedLocations: {
                ...state.mountedLocations,
                [update.location]: true,
              },
            });
            break;
          case "setTrigger":
            if (!!state.ranTriggers[update.trigger] !== update.ran)
              observableState.setState({
                ...state,
                ranTriggers: {
                  ...state.ranTriggers,
                  [update.trigger]: update.ran,
                },
              });
        }
    }
  }
  var observableState = new ObservableState({
      kind: 0,
    }),
    pendingUpdates = [],
    isFetching = false,
    map = new Map(),
    fetchNuxes = async () => {
      if (!isFetching) {
        isFetching = true;
        try {
          var fetchedConfigs =
            (await lsClient.getCascadeNuxes({})).nuxes?.map((nux) => ({
              uid: nux.uid,
              location: nux.location,
              trigger: nux.trigger,
              title: nux.title,
              body: nux.body,
              analyticsEventName: nux.analyticsEventName,
              learnMoreUrl: nux.learnMoreUrl ?? "",
              priority: nux.priority,
              icon: nux.icon,
              requiresIdleCascade: nux.requiresIdleCascade,
              imageUrl: nux.imageUrl,
              videoUrl: nux.videoUrl,
              availableInteractions: nux.availableInteractions,
              learnMoreButtonText: nux.learnMoreButtonText,
              primaryCtaText: nux.primaryCtaText,
              fileUrl: nux.fileUrl,
              fileContent: nux.fileContent,
              session: nux.session,
              g1RedirectUrl: nux.g1RedirectUrl,
            })) ?? [];
          for (let config of fetchedConfigs)
            map.set(config.uid, config.g1RedirectUrl ? "untilReload" : "persistent");
          let seenNuxes = {};
          nuxService.seenNuxUidsProvider.getState().forEach((item) => {
            seenNuxes[item] = true;
          });
          let state = observableState.getState();
          observableState.setState({
            kind: 1,
            seenNuxes: seenNuxes,
            untilReloadDismissedNuxes: state.kind === 1 ? state.untilReloadDismissedNuxes : {},
            impressionReportedNuxes: state.kind === 1 ? state.impressionReportedNuxes : {},
            fetchedConfigs: fetchedConfigs,
            mountedLocations: state.kind === 1 ? state.mountedLocations : {},
            ranTriggers: state.kind === 1 ? state.ranTriggers : {},
          });
          fetchedConfigs = pendingUpdates;
          pendingUpdates = [];
          for (let pendingUpdate of fetchedConfigs) pushUpdate(pendingUpdate);
        } catch (error) {
          undefined;
          console.error("Failed to fetch NUX configs:", error);
          if (observableState.getState().kind !== 1) {
            observableState.setState({
              kind: 1,
              seenNuxes: {},
              untilReloadDismissedNuxes: {},
              impressionReportedNuxes: {},
              fetchedConfigs: [],
              mountedLocations: {},
              ranTriggers: {},
            });
          }
        } finally {
          isFetching = false;
        }
      }
    };
  nuxService.seenNuxUidsProvider.onDidChange((seenUids) => {
    var state = observableState.getState();
    if (state.kind === 1) {
      var seenNuxes = {};
      seenUids.forEach((item) => {
        seenNuxes[item] = true;
      });
      observableState.setState({
        ...state,
        seenNuxes: seenNuxes,
      });
    }
  });
  return {
    getState: () => observableState.getState(),
    onDidChange: observableState.onDidChange,
    pushUpdate: pushUpdate,
  };
}
function promptPwaInstallForNotifications(deps) {
  if (!deps.storageService.get("didAskForPwaInstallForNotifications")) {
    deps.storageService.store("didAskForPwaInstallForNotifications", "true");
    deps.permissionRequestManager.requestPermission({
      id: "notifications-pwa-install",
      title: "Enable Notifications",
      message:
        "Download this site as an app to get notified when the agent needs your attention or completes a task.",
      actions: [
        {
          label: "Got it",
          style: "primary",
          onClick: () => {
            deps.permissionRequestManager.dismissPermission("notifications-pwa-install");
          },
        },
      ],
    });
  }
}
async function validateGitHubToken(token) {
  let response;
  try {
    response = await fetch("https://api.github.com/user", {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
      },
    });
  } catch (error) {
    undefined;
    throw new GitHubTokenValidationError(
      "Could not reach GitHub to validate the token. Check your connection."
    );
  }
  if (response.status === 401)
    throw new GitHubTokenValidationError(
      "Invalid GitHub token. Please check the token and try again."
    );
  if (!response.ok)
    throw new GitHubTokenValidationError(
      `GitHub token validation failed (status ${response.status}).`
    );
  let userData = await response.json();
  if (!userData || typeof userData.login !== "string" || !userData.login)
    throw new GitHubTokenValidationError("Could not determine the GitHub username for this token.");
  return userData.login;
}
function capitalizeWord(word) {
  return word.length > 0 ? word.charAt(0).toUpperCase() + word.slice(1) : word;
}
function parseGitHubAllowPolicies(repo) {
  var orgMap = new Map();
  for (var policies of repo) {
    repo = policies;
    if (repo.startsWith("custom(") && repo.endsWith(")")) {
      repo = repo.slice(7, -1);
    }
    var repoState = repo.match(/^(gh|git|workflow)\.([^(]+)\((.+)\)$/);
    if (!repoState) continue;
    var pulls = repoState[1];
    repo = repoState[2].toLowerCase();
    var policyArgs = undefined;
    try {
      policyArgs = JSON.parse(repoState[3]);
    } catch {
      continue;
    }
    repoState = policyArgs.org;
    var branches = policyArgs.repo,
      issueArg = policyArgs.issue,
      workflows = policyArgs.pr,
      branchArg = policyArgs.branch,
      workflowPathArg = policyArgs.path,
      issues = policyArgs.ref;
    if (!repoState || !branches) continue;
    let orgReposMap = orgMap.get(repoState);
    if (!orgReposMap) {
      orgReposMap = new Map();
      orgMap.set(repoState, orgReposMap);
    }
    repoState = orgReposMap.get(branches);
    if (!repoState) {
      repoState = {
        issueToActions: new Map(),
        prToActions: new Map(),
        branchToActions: new Map(),
        workflowToRefs: new Map(),
        allowReadWorkflow: false,
        allowCreateIssue: false,
        allowCreatePr: false,
        allowReadContents: false,
      };
      orgReposMap.set(branches, repoState);
    }
    if (pulls === "git") {
      if (repo === "read") {
        repoState.allowReadContents = true;
      } else {
        if (branchArg !== undefined) {
          issues = String(branchArg);
          pulls = repoState.branchToActions.get(issues);
          if (!pulls) {
            pulls = new Set();
            repoState.branchToActions.set(issues, pulls);
          }
          pulls.add(repo);
        }
      }
    } else {
      if (pulls === "workflow") {
        if (repo === "read") {
          repoState.allowReadWorkflow = true;
        } else {
          if (workflowPathArg !== undefined && issues !== undefined) {
            repo = String(workflowPathArg);
            pulls = repoState.workflowToRefs.get(repo);
            if (!pulls) {
              pulls = new Set();
              repoState.workflowToRefs.set(repo, pulls);
            }
            pulls.add(String(issues));
          }
        }
      } else {
        if (repo === "create") {
          if (issueArg !== undefined) {
            repoState.allowCreateIssue = true;
          }
          if (workflows !== undefined) {
            repoState.allowCreatePr = true;
          }
        } else {
          if (issueArg !== undefined) {
            issues = String(issueArg);
            pulls = repoState.issueToActions.get(issues);
            if (!pulls) {
              pulls = new Set();
              repoState.issueToActions.set(issues, pulls);
            }
            pulls.add(repo);
          } else {
            if (workflows !== undefined) {
              issues = String(workflows);
              pulls = repoState.prToActions.get(issues);
              if (!pulls) {
                pulls = new Set();
                repoState.prToActions.set(issues, pulls);
              }
              pulls.add(repo);
            }
          }
        }
      }
    }
  }
  policies = [];
  for (let [orgName, orgRepos] of orgMap.entries()) {
    orgMap = orgName;
    repo = orgRepos;
    policyArgs = [];
    for (let [repoName, repoData] of repo.entries()) {
      repoState = repoName;
      repo = repoData;
      pulls = new Map();
      for (let [issueNumber, issueActionSet] of repo.issueToActions.entries()) {
        issues = issueNumber;
        branches = Array.from(issueActionSet).sort().join(",");
        issueArg = pulls.get(branches);
        if (!issueArg) {
          issueArg = new Set();
          pulls.set(branches, issueArg);
        }
        issueArg.add(issues);
      }
      branches = new Map();
      for (let [prNumber, prActionSet] of repo.prToActions.entries()) {
        issues = prNumber;
        issueArg = Array.from(prActionSet).sort().join(",");
        workflows = branches.get(issueArg);
        if (!workflows) {
          workflows = new Set();
          branches.set(issueArg, workflows);
        }
        workflows.add(issues);
      }
      issueArg = new Map();
      for (let [branchName, branchActionSet] of repo.branchToActions.entries()) {
        issues = branchName;
        workflows = Array.from(branchActionSet).sort().join(",");
        branchArg = issueArg.get(workflows);
        if (!branchArg) {
          branchArg = new Set();
          issueArg.set(workflows, branchArg);
        }
        branchArg.add(issues);
      }
      issues = [];
      for (let [issueActionsKey, issueNumbers] of pulls.entries()) {
        pulls = issueActionsKey.split(",");
        issues.push({
          number: {
            anyOf: Array.from(issueNumbers).sort(),
          },
          policy: {
            actions: pulls.sort(),
          },
        });
      }
      pulls = [];
      for (let [prActionsKey, prNumbers] of branches.entries()) {
        branches = prActionsKey.split(",");
        pulls.push({
          number: {
            anyOf: Array.from(prNumbers).sort(),
          },
          policy: {
            actions: branches.sort(),
          },
        });
      }
      branches = [];
      for (let [branchActionsKey, branchNames] of issueArg.entries()) {
        issueArg = branchActionsKey.split(",");
        branches.push({
          name: {
            anyOf: Array.from(branchNames).sort(),
          },
          policy: {
            actions: issueArg.sort(),
          },
        });
      }
      issueArg = new Map();
      for (let [workflowPath, workflowRefSet] of repo.workflowToRefs.entries()) {
        workflows = workflowPath;
        branchArg = Array.from(workflowRefSet).sort().join(",");
        workflowPathArg = issueArg.get(branchArg);
        if (!workflowPathArg) {
          workflowPathArg = new Set();
          issueArg.set(branchArg, workflowPathArg);
        }
        workflowPathArg.add(workflows);
      }
      workflows = [];
      for (let [workflowRefsKey, workflowPaths] of issueArg.entries()) {
        issueArg = workflowRefsKey;
        workflows.push({
          path: {
            anyOf: Array.from(workflowPaths).sort(),
          },
          ref: {
            anyOf: issueArg.split(",").sort(),
          },
        });
      }
      repoState = {
        name: {
          anyOf: [repoState],
        },
      };
      if (repo.allowCreateIssue) {
        repoState.allowCreateIssue = true;
      }
      if (repo.allowCreatePr) {
        repoState.allowCreatePr = true;
      }
      if (repo.allowReadContents) {
        repoState.allowReadContents = true;
      }
      if (repo.allowReadWorkflow) {
        repoState.allowReadWorkflow = true;
      }
      if (workflows.length > 0) {
        repoState.workflows = workflows;
      }
      if (issues.length > 0) {
        repoState.issues = issues;
      }
      if (pulls.length > 0) {
        repoState.pulls = pulls;
      }
      if (branches.length > 0) {
        repoState.branches = branches;
      }
      policyArgs.push(repoState);
    }
    repo = [];
    for (let repoPolicy of policyArgs) {
      if (
        (policyArgs = repo.find(
          (item) =>
            item.allowCreateIssue === repoPolicy.allowCreateIssue &&
            item.allowCreatePr === repoPolicy.allowCreatePr &&
            item.allowReadContents === repoPolicy.allowReadContents &&
            item.allowReadWorkflow === repoPolicy.allowReadWorkflow &&
            JSON.stringify(item.issues) === JSON.stringify(repoPolicy.issues) &&
            JSON.stringify(item.pulls) === JSON.stringify(repoPolicy.pulls) &&
            JSON.stringify(item.branches) === JSON.stringify(repoPolicy.branches) &&
            JSON.stringify(item.workflows) === JSON.stringify(repoPolicy.workflows)
        ))
      )
        policyArgs.name.anyOf = Array.from(
          new Set([...policyArgs.name.anyOf, ...repoPolicy.name.anyOf])
        ).sort();
      else repo.push(repoPolicy);
    }
    policies.push({
      name: {
        anyOf: [orgMap],
      },
      repo: repo,
    });
  }
  orgMap = [];
  for (let orgPolicy of policies) {
    if (
      (policies = orgMap.find(
        (item) => JSON.stringify(item.repo) === JSON.stringify(orgPolicy.repo)
      ))
    )
      policies.name.anyOf = Array.from(
        new Set([...policies.name.anyOf, ...orgPolicy.name.anyOf])
      ).sort();
    else orgMap.push(orgPolicy);
  }
  policies = {};
  if (orgMap.length > 0) {
    policies["github.com"] = {
      org: orgMap,
    };
  }
  return {
    policies: policies,
  };
}
function serializeGitHubPolicies(policyConfig) {
  var serializedPolicies = [];
  if (!policyConfig || !policyConfig.policies) return serializedPolicies;
  for (let hostPolicy of Object.values(policyConfig.policies))
    if (hostPolicy && hostPolicy.org)
      for (let orgPolicy of hostPolicy.org)
        if (orgPolicy && orgPolicy.name && orgPolicy.name.anyOf)
          for (let orgName of orgPolicy.name.anyOf)
            if (orgPolicy.repo)
              for (let repoPolicy of orgPolicy.repo)
                if (repoPolicy && repoPolicy.name && repoPolicy.name.anyOf)
                  for (let repo of repoPolicy.name.anyOf) {
                    if (repoPolicy.allowCreateIssue) {
                      policyConfig = JSON.stringify({
                        issue: "*",
                        org: orgName,
                        repo: repo,
                      });
                      serializedPolicies.push(`custom(gh.create(${policyConfig}))`);
                    }
                    if (repoPolicy.allowCreatePr) {
                      policyConfig = JSON.stringify({
                        org: orgName,
                        pr: "*",
                        repo: repo,
                      });
                      serializedPolicies.push(`custom(gh.create(${policyConfig}))`);
                    }
                    if (repoPolicy.allowReadContents) {
                      policyConfig = JSON.stringify({
                        contents: "*",
                        org: orgName,
                        repo: repo,
                      });
                      serializedPolicies.push(`custom(git.read(${policyConfig}))`);
                    }
                    if (repoPolicy.issues)
                      for (let issueRule of repoPolicy.issues)
                        if (
                          issueRule.number &&
                          issueRule.number.anyOf &&
                          issueRule.policy &&
                          issueRule.policy.actions
                        )
                          for (let issue of issueRule.number.anyOf)
                            for (let issueAction of issueRule.policy.actions) {
                              policyConfig = JSON.stringify({
                                issue: issue,
                                org: orgName,
                                repo: repo,
                              });
                              serializedPolicies.push(`custom(gh.${issueAction}(${policyConfig}))`);
                            }
                    if (repoPolicy.pulls)
                      for (let prRule of repoPolicy.pulls)
                        if (
                          prRule.number &&
                          prRule.number.anyOf &&
                          prRule.policy &&
                          prRule.policy.actions
                        )
                          for (let prNumber of prRule.number.anyOf)
                            for (let prAction of prRule.policy.actions) {
                              policyConfig = JSON.stringify({
                                org: orgName,
                                pr: prNumber,
                                repo: repo,
                              });
                              serializedPolicies.push(`custom(gh.${prAction}(${policyConfig}))`);
                            }
                    if (repoPolicy.branches)
                      for (let branchRule of repoPolicy.branches)
                        if (
                          branchRule.name &&
                          branchRule.name.anyOf &&
                          branchRule.policy &&
                          branchRule.policy.actions
                        )
                          for (let branch of branchRule.name.anyOf)
                            for (let branchAction of branchRule.policy.actions) {
                              policyConfig = JSON.stringify({
                                branch: branch,
                                org: orgName,
                                repo: repo,
                              });
                              serializedPolicies.push(
                                `custom(git.${branchAction}(${policyConfig}))`
                              );
                            }
                    if (repoPolicy.allowReadWorkflow) {
                      policyConfig = JSON.stringify({
                        org: orgName,
                        path: "*",
                        ref: "*",
                        repo: repo,
                      });
                      serializedPolicies.push(`custom(workflow.read(${policyConfig}))`);
                    }
                    if (repoPolicy.workflows)
                      for (let workflowRule of repoPolicy.workflows) {
                        var workflowPaths = workflowRule.path?.anyOf ?? [];
                        policyConfig = workflowRule.ref?.anyOf ?? [];
                        for (let path of workflowPaths)
                          for (let ref of policyConfig) {
                            workflowPaths = JSON.stringify({
                              org: orgName,
                              path: path,
                              ref: ref,
                              repo: repo,
                            });
                            serializedPolicies.push(`custom(workflow.dispatch(${workflowPaths}))`);
                          }
                      }
                  }
  return serializedPolicies;
}
export async function deleteAllUserDataAndWait(lsClient, recordError) {
  await lsClient.deleteAllUserData(
    create(DeleteAllUserDataRequestSchema, {
      backend: 2,
    })
  );
  let hasReportedError = false;
  for (;;) {
    try {
      let { state: state } = await lsClient.getUserDataDeletionStatus(
        create(GetUserDataDeletionStatusRequestSchema, {
          backend: 2,
        })
      );
      if (state !== 2) break;
      hasReportedError = false;
    } catch (error) {
      undefined;
      if (!hasReportedError) {
        hasReportedError = true;
        recordError(uiErrorIds.USER_DATA_DELETION_STATUS_CHECK_FAILED, error);
      }
    }
    await timeout(5e3);
  }
}
function encodeConnectEnvelope(payload) {
  var uint8Array = new Uint8Array(5 + payload.length);
  uint8Array[0] = 0;
  var length = payload.length;
  uint8Array[1] = (length >> 24) & 255;
  uint8Array[2] = (length >> 16) & 255;
  uint8Array[3] = (length >> 8) & 255;
  uint8Array[4] = length & 255;
  uint8Array.set(payload, 5);
  return uint8Array;
}
function validateStreamTrailerFrame(data, transportName, path) {
  data = new TextDecoder().decode(data);
  try {
    let trailer = JSON.parse(data);
    if (
      trailer.code !== undefined &&
      trailer.code !== 0 &&
      String(trailer.code).toLowerCase() !== "ok"
    ) {
      console.error(`[${transportName}] Received error trailer frame on ${path}:`, data);
      throw new ConnectError(trailer.message || "Stream error", trailer.code);
    }
  } catch (error) {
    if (error instanceof ConnectError) throw error;
    console.error(`[${transportName}] Failed to parse trailer frame on ${path}:`, data);
    throw new ConnectError("Failed to parse trailer frame: " + data, 13);
  }
}
function forEachHeaderEntry(headers, callback) {
  if (headers)
    if (headers instanceof Headers)
      headers.forEach((item, index) => {
        callback(index, item);
      });
    else if (Array.isArray(headers)) for (let [key, value] of headers) callback(key, value);
    else for (let [entryKey, entryValue] of Object.entries(headers)) callback(entryKey, entryValue);
}
function getHeaderValue2(headers, headerName) {
  return (
    ("get" in headers && typeof headers.get === "function"
      ? headers.get(headerName)
      : headers[headerName]) ?? ""
  );
}
function logRequestLatency(path, startTS, endTS, headers, streamMetrics) {
  var hostArrive = Number(getHeaderValue2(headers, "x-latency-host-arrive")),
    hostDepart = Number(getHeaderValue2(headers, "x-latency-host-depart")),
    boqArrive = Number(getHeaderValue2(headers, "x-latency-boq-arrive")),
    boqDepart = Number(getHeaderValue2(headers, "x-latency-boq-depart")),
    boqForwardArrive = Number(getHeaderValue2(headers, "x-latency-boq-forward-arrive")),
    boqForwardDepart = Number(getHeaderValue2(headers, "x-latency-boq-forward-depart")),
    lsArrive = Number(getHeaderValue2(headers, "x-latency-ls-arrive"));
  headers = Number(getHeaderValue2(headers, "x-latency-ls-depart"));
  path = `[Latency] ${path} [ total: ${endTS - startTS}ms`;
  if (streamMetrics) {
    path += `, ttfb: ${streamMetrics.firstByteTS - startTS}ms`;
    path += `, chunks: ${streamMetrics.chunkCount}`;
    path += `, bytes: ${streamMetrics.totalBytes}`;
    path += `, stream_duration: ${endTS - streamMetrics.firstByteTS}ms`;
  }
  if (hostArrive && hostDepart) {
    streamMetrics = hostDepart - hostArrive;
    path += `, iframe_to_host_network_rt: ${endTS - startTS - streamMetrics}ms`;
    if (boqArrive && boqDepart) {
      startTS = boqDepart - boqArrive;
      path += `, host_to_boq_network_rt: ${streamMetrics - startTS}ms`;
      if (boqForwardArrive && boqForwardDepart) {
        boqForwardArrive = boqForwardDepart - boqForwardArrive;
        path += `, boq_to_forward_network_rt: ${startTS - boqForwardArrive}ms`;
        if (lsArrive && headers) {
          lsArrive = headers - lsArrive;
          path += `, forward_to_ls_network_rt: ${boqForwardArrive - lsArrive}ms`;
          path += `, ls_processing: ${lsArrive}ms`;
        } else {
          path += `, forward_processing: ${boqForwardArrive}ms`;
        }
      } else {
        if (lsArrive && headers) {
          lsArrive = headers - lsArrive;
          path += `, boq_to_ls_network_rt: ${startTS - lsArrive}ms`;
          path += `, ls_processing: ${lsArrive}ms`;
        } else {
          path += `, boq_processing: ${startTS}ms`;
        }
      }
    } else {
      if (lsArrive && headers) {
        lsArrive = headers - lsArrive;
        path += `, host_to_ls_network_rt: ${streamMetrics - lsArrive}ms`;
        path += `, ls_processing: ${lsArrive}ms`;
      } else {
        path += `, host_processing: ${streamMetrics}ms`;
      }
    }
  } else {
    path += `, iframe_processing: ${endTS - startTS}ms`;
  }
  console.log(path + " ]");
}
function failMessagePortCall(transport, id, pendingCall, reason) {
  console.error(`[MessagePortTransport] Failing call ${id}: ${reason}`);
  transport.settle(id);
  sendMessagePortCancel(transport, id);
  pendingCall.abandon(new ConnectError(`Bad response from host: ${reason}`, 13));
}
function sendMessagePortCancel(transport, id) {
  if (!transport.disposed) {
    transport.port.postMessage({
      sessionId: transport.sessionId,
      id: id,
      kind: "cancel",
    });
  }
}
function startMessagePortIdleTimer(transport, callId, pendingCall) {
  pendingCall.idleTimer = setTimeout(() => {
    if (transport.pending.get(callId) === pendingCall) {
      transport.pending.delete(callId);
      sendMessagePortCancel(transport, callId);
      pendingCall.abandon(
        new ConnectError(`Host stopped responding after ${transport.idleTimeoutMs}ms`, 14)
      );
    }
  }, transport.idleTimeoutMs);
}
function postMessageWithTransfer(transport, message) {
  var body = message.body;
  if (
    body.buffer instanceof ArrayBuffer &&
    body.byteLength > 0 &&
    body.byteOffset === 0 &&
    body.byteLength === body.buffer.byteLength
  ) {
    transport.port.postMessage(message, [body.buffer]);
  } else {
    transport.port.postMessage(message);
  }
}
function buildMessagePortHeaders(transport, headers, isStreaming) {
  var resultHeaders = {};
  forEachHeaderEntry(headers, (key, value) => {
    resultHeaders[key] = value;
  });
  resultHeaders["x-is-streaming"] = String(isStreaming);
  resultHeaders["x-jetski-remote-control-user-agent"] = navigator.userAgent;
  if (transport.latencyDebugEnabled) {
    resultHeaders["x-latency-debug-enabled"] = "true";
  }
  return resultHeaders;
}
function toUpstreamProxyError(proxyError) {
  var status = proxyError.status ?? 500,
    errorMessage = `Upstream proxy error: HTTP ${status}${proxyError.errorText ? `: ${proxyError.errorText}` : ""}`;
  return proxyError.canonicalCode !== undefined &&
    Number.isInteger(proxyError.canonicalCode) &&
    proxyError.canonicalCode >= 1 &&
    proxyError.canonicalCode <= 16
    ? new ConnectError(errorMessage, proxyError.canonicalCode)
    : status === 404
      ? new ConnectError(errorMessage, 5)
      : Error(errorMessage);
}
function readMessagePortStream(transport, callId, method, path, startTS, streamState, cleanup) {
  return (async function* () {
    let receivedTrailer = false;
    try {
      let readableStream = new ReadableStream({
          async start(controller) {
            for await (let chunk of streamState.queue) {
              controller.enqueue(chunk);
            }
            controller.close();
          },
        }),
        reader = createEnvelopeReadableStream(readableStream).getReader();
      for (;;) {
        let { done: done, value: value } = await reader.read();
        if (done) break;
        if (value)
          if (value.flags === 2) {
            validateStreamTrailerFrame(value.data, "MessagePortTransport", path);
            receivedTrailer = true;
            break;
          } else if (value.flags === 0) yield fromBinary(method.output, value.data);
          else
            console.warn(
              `[MessagePortTransport] Received unexpected frame flag (${value.flags}) on ${path}, ignoring frame.`
            );
      }
      if (streamState.error) throw streamState.error;
      if (!receivedTrailer) throw new ConnectError("Stream closed before receiving OK trailer", 14);
    } finally {
      undefined;
      if (transport.pending.has(callId)) {
        transport.settle(callId);
        sendMessagePortCancel(transport, callId);
      }
      streamState.queue.close();
      cleanup();
      if (transport.latencyDebugEnabled && streamState.respHeaders.size > 0) {
        logRequestLatency(
          path,
          startTS,
          Date.now(),
          streamState.respHeaders,
          streamState.chunkCount > 0
            ? {
                firstByteTS: streamState.firstByteTS,
                chunkCount: streamState.chunkCount,
                totalBytes: streamState.totalBytes,
              }
            : undefined
        );
      }
    }
  })();
}
function setProxyRequestBody(proxyCallRequest, body) {
  setJspbField(proxyCallRequest, 4, coerceToByteString(body, false));
}
function copyHeadersToMap(headersMap, headers) {
  forEachHeaderEntry(headers, (key, value) => {
    headersMap.set(key, value);
  });
}
function readXChannelStream(transport, method, proxyCallRequest, path, startTS, respHeaders) {
  return (async function* () {
    let call = transport.proxyServiceClient.call(proxyCallRequest),
      asyncStreamQueue = new AsyncStreamQueue(),
      firstByteTS = 0,
      chunkCount = 0,
      totalBytes = 0,
      streamError,
      receivedTrailer = false;
    call.on("DATA", (response) => {
      var status = response.getStatus();
      if (status && status !== 200) {
        console.error(`[XChannelTransport] Upstream stream error on ${path}: HTTP ${status}`);
        streamError = new ConnectError(`Upstream stream error: HTTP ${status}`, 14);
        asyncStreamQueue.close();
      } else {
        if (
          !(coerceJspbBoolean(getJspbField(response, 2)) ?? false) &&
          (transport.latencyDebugEnabled &&
            getMapField(response, 4) &&
            getMapField(response, 4).size > 0 &&
            (firstByteTS === 0 && (firstByteTS = Date.now()),
            getMapField(response, 4).forEach((item, index) => {
              respHeaders.set(index, item);
            })),
          (response = response.getData()))
        ) {
          response =
            typeof response.asUint8Array === "function" ? response.asUint8Array() : response;
          if (firstByteTS === 0) {
            firstByteTS = Date.now();
          }
          chunkCount++;
          totalBytes += response.length;
          asyncStreamQueue.push(response);
        }
      }
    });
    call.on("STATE", (state) => {
      if (state === "CLOSED") {
        asyncStreamQueue.close();
      }
    });
    call.on("ERROR", (error) => {
      console.warn(`[XChannelTransport] Stream error on ${path}:`, error);
      streamError =
        error instanceof ConnectError
          ? error
          : new ConnectError(error?.message ? String(error.message) : "Stream transport error", 14);
      asyncStreamQueue.close();
    });
    try {
      let readableStream = new ReadableStream({
          async start(controller) {
            for await (let chunk of asyncStreamQueue) {
              controller.enqueue(chunk);
            }
            controller.close();
          },
        }),
        reader = createEnvelopeReadableStream(readableStream).getReader();
      for (;;) {
        let { done: done, value: value } = await reader.read();
        if (done) break;
        if (value)
          if (value.flags === 2) {
            validateStreamTrailerFrame(value.data, "XChannelTransport", path);
            receivedTrailer = true;
            break;
          } else if (value.flags === 0) yield fromBinary(method.output, value.data);
          else
            console.warn(
              `[XChannelTransport] Received unexpected frame flag (${value.flags}) on ${path}, ignoring frame.`
            );
      }
      if (streamError) throw streamError;
      if (!receivedTrailer) throw new ConnectError("Stream closed before receiving OK trailer", 14);
    } finally {
      undefined;
      if (transport.latencyDebugEnabled && respHeaders.size > 0) {
        let endTS = Date.now();
        logRequestLatency(
          path,
          startTS,
          endTS,
          respHeaders,
          chunkCount > 0
            ? {
                firstByteTS: firstByteTS,
                chunkCount: chunkCount,
                totalBytes: totalBytes,
              }
            : undefined
        );
      }
    }
  })();
}
function decorateLsClient(lsClient) {
  var decorator = globalThis.__JETSKI_LS_CLIENT_DECORATOR__;
  return decorator ? decorator(lsClient) : lsClient;
}
function assertFetchApi() {
  try {
    new Headers();
  } catch (error) {
    throw Error(
      "connect-web requires the fetch API. Are you running on an old version of Node.js? Node.js is not supported in Connect for Web - please stay tuned for Connect for Node."
    );
  }
}
function createConnectTransport(options) {
  assertFetchApi();
  var useBinaryFormat = options.useBinaryFormat ?? false;
  return {
    async unary(method, signal, timeoutMs, headers, message, contextValues) {
      var { serialize: serialize, parse: parse } = createClientMethodSerializers(
        method,
        useBinaryFormat,
        options.jsonOptions,
        options.binaryOptions
      );
      timeoutMs =
        timeoutMs === undefined ? options.defaultTimeoutMs : timeoutMs <= 0 ? undefined : timeoutMs;
      return await runUnaryCall({
        interceptors: options.interceptors,
        signal: signal,
        timeoutMs: timeoutMs,
        req: {
          stream: false,
          service: method.parent,
          method: method,
          requestMethod: "POST",
          url: createMethodUrl(options.baseUrl, method),
          header: requestHeader(method.methodKind, useBinaryFormat, timeoutMs, headers),
          contextValues: contextValues ?? createContextValues(),
          message: message,
        },
        next: async (req) => {
          let body = null;
          if (options.useHttpGet === true && method.idempotency === 1) {
            var originalReq = req,
              messageBytes = serialize(req.message),
              useBase64 = useBinaryFormat,
              query = "?connect=v1";
            let contentType = originalReq.header.get("Content-Type");
            if (contentType?.indexOf("application/") === 0) {
              query += "&encoding=" + encodeURIComponent(contentType.slice(12));
            }
            let contentEncoding = originalReq.header.get("Content-Encoding");
            if (contentEncoding !== null && contentEncoding !== "identity") {
              query += "&compression=" + encodeURIComponent(contentEncoding);
              useBase64 = true;
            }
            if (useBase64) {
              query += "&base64=1";
            }
            var encodedMessage = useBase64
              ? base64Encode(messageBytes, "url")
              : encodeURIComponent(new TextDecoder().decode(messageBytes));
            let url = originalReq.url + (query + ("&message=" + encodedMessage)),
              header = new Headers(originalReq.header);
            for (let headerName of [
              "Connect-Protocol-Version",
              "Content-Type",
              "Content-Length",
              "Content-Encoding",
              "Accept-Encoding",
            ])
              header.delete(headerName);
            req = {
              ...originalReq,
              requestMethod: "GET",
              url: url,
              header: header,
            };
          } else body = serialize(req.message);
          let response = await (options.fetch ?? globalThis.fetch)(req.url, {
              ...connectDefaultFetchOptions,
              method: req.requestMethod,
              headers: req.header,
              signal: req.signal,
              body: body,
            }),
            { isUnaryError: isUnaryError, unaryError: unaryError } = validateResponse(
              method.methodKind,
              useBinaryFormat,
              response.status,
              response.headers
            );
          if (isUnaryError)
            throw errorFromJson(
              await response.json(),
              appendHeaders(...trailerDemux(response.headers)),
              unaryError
            );
          let [header, trailer] = trailerDemux(response.headers);
          return {
            stream: false,
            service: method.parent,
            method: method,
            header: header,
            message: useBinaryFormat
              ? parse(new Uint8Array(await response.arrayBuffer()))
              : fromJson(method.output, await response.json(), getJsonOptions(options.jsonOptions)),
            trailer: trailer,
          };
        },
      });
    },
    async stream(method, signal, timeoutMs, headers, message, contextValues) {
      function readResponseStream(body, trailer, headers, signal) {
        return (async function* () {
          let reader = createEnvelopeReadableStream(body).getReader(),
            endStreamReceived = false;
          for (;;) {
            let readResult = await reader.read();
            if (readResult.done) break;
            let value = readResult.value,
              flags = value.flags,
              data = value.data;
            if ((flags & 1) === 1)
              throw new ConnectError("protocol error: received unsupported compressed output", 13);
            if ((flags & 2) === 2) {
              endStreamReceived = true;
              let endStream = endStreamFromJson(data);
              if (endStream.error) {
                let error = endStream.error;
                headers.forEach((item, index) => {
                  error.metadata.append(index, item);
                });
                throw error;
              }
              endStream.metadata.forEach((item, index) => trailer.set(index, item));
            } else yield parse(data);
          }
          if ("throwIfAborted" in signal) {
            signal.throwIfAborted();
          }
          if (!endStreamReceived) throw Error("missing EndStreamResponse");
        })();
      }
      async function encodeRequestBody(message) {
        if (method.methodKind != "server_streaming")
          throw Error("The fetch API does not support streaming request bodies");
        let iterResult = await message[Symbol.asyncIterator]().next();
        if (iterResult.done == 1) throw Error("missing request message");
        return encodeEnvelope(serialize(iterResult.value));
      }
      var { serialize: serialize, parse: parse } = createClientMethodSerializers(
        method,
        useBinaryFormat,
        options.jsonOptions,
        options.binaryOptions
      );
      timeoutMs =
        timeoutMs === undefined ? options.defaultTimeoutMs : timeoutMs <= 0 ? undefined : timeoutMs;
      return await runStreamingCall({
        interceptors: options.interceptors,
        timeoutMs: timeoutMs,
        signal: signal,
        req: {
          stream: true,
          service: method.parent,
          method: method,
          requestMethod: "POST",
          url: createMethodUrl(options.baseUrl, method),
          header: requestHeader(method.methodKind, useBinaryFormat, timeoutMs, headers),
          contextValues: contextValues ?? createContextValues(),
          message: message,
        },
        next: async (req) => {
          let response = await (options.fetch ?? globalThis.fetch)(req.url, {
            ...connectDefaultFetchOptions,
            method: req.requestMethod,
            headers: req.header,
            signal: req.signal,
            body: await encodeRequestBody(req.message),
          });
          validateResponse(method.methodKind, useBinaryFormat, response.status, response.headers);
          if (response.body === null) throw Error("missing response body");
          let trailer = new Headers();
          return {
            ...req,
            header: response.headers,
            trailer: trailer,
            message: readResponseStream(response.body, trailer, response.headers, req.signal),
          };
        },
      });
    },
  };
}
function grpcWebRequestHeader(useBinaryFormat, timeoutMs, headers) {
  headers = new Headers(headers ?? {});
  headers.set(
    "Content-Type",
    useBinaryFormat ? "application/grpc-web+proto" : "application/grpc-web+json"
  );
  headers.set("X-Grpc-Web", "1");
  useBinaryFormat =
    headers.get("User-Agent") ?? headers.get("X-User-Agent") ?? "CONNECT_ES_USER_AGENT";
  headers.set("X-User-Agent", useBinaryFormat);
  if (timeoutMs !== undefined) {
    headers.set("Grpc-Timeout", `${timeoutMs}m`);
  }
  return headers;
}
function codeFromHttpStatus2(status) {
  switch (status) {
    case 400:
      return 13;
    case 401:
      return 16;
    case 403:
      return 7;
    case 404:
      return 12;
    case 429:
      return 14;
    case 502:
      return 14;
    case 503:
      return 14;
    case 504:
      return 14;
    default:
      return 2;
  }
}
function validateGrpcWebResponse(status, headers) {
  if (status >= 200 && status < 300)
    return {
      foundStatus: headers.has("Grpc-Status"),
      headerError: findTrailerError(headers),
    };
  throw new ConnectError(
    decodeURIComponent(headers.get("Grpc-Message") ?? `HTTP ${status}`),
    codeFromHttpStatus2(status),
    headers
  );
}
function validateTrailer(trailer, headers) {
  var trailerError = findTrailerError(trailer);
  if (trailerError) {
    headers.forEach((item, index) => {
      trailerError.metadata.append(index, item);
    });
    throw trailerError;
  }
  if (!headers.has("Grpc-Status") && !trailer.has("Grpc-Status"))
    throw new ConnectError("protocol error: missing status", 13);
}
function createGrpcWebTransport(options) {
  assertFetchApi();
  var useBinaryFormat = options.useBinaryFormat ?? true;
  return {
    async unary(method, signal, timeoutMs, headers, message, contextValues) {
      var { serialize: serialize, parse: parse } = createClientMethodSerializers(
        method,
        useBinaryFormat,
        options.jsonOptions,
        options.binaryOptions
      );
      timeoutMs =
        timeoutMs === undefined ? options.defaultTimeoutMs : timeoutMs <= 0 ? undefined : timeoutMs;
      return await runUnaryCall({
        interceptors: options.interceptors,
        signal: signal,
        timeoutMs: timeoutMs,
        req: {
          stream: false,
          service: method.parent,
          method: method,
          requestMethod: "POST",
          url: createMethodUrl(options.baseUrl, method),
          header: grpcWebRequestHeader(useBinaryFormat, timeoutMs, headers),
          contextValues: contextValues ?? createContextValues(),
          message: message,
        },
        next: async (req) => {
          let response = await (options.fetch ?? globalThis.fetch)(req.url, {
              ...grpcWebDefaultFetchOptions,
              method: req.requestMethod,
              headers: req.header,
              signal: req.signal,
              body: encodeEnvelope(serialize(req.message)),
            }),
            { headerError: headerError } = validateGrpcWebResponse(
              response.status,
              response.headers
            );
          if (!response.body) {
            if (headerError !== undefined) throw headerError;
            throw Error("missing response body");
          }
          let reader = createEnvelopeReadableStream(response.body).getReader(),
            trailer,
            message;
          for (;;) {
            let readResult = await reader.read();
            if (readResult.done) break;
            let value = readResult.value,
              flags = value.flags,
              data = value.data;
            if ((flags & 1) === 1)
              throw new ConnectError("protocol error: received unsupported compressed output", 13);
            if (flags === 128) {
              if (trailer !== undefined) throw Error("extra trailer");
              trailer = trailerParse(data);
            } else {
              if (message !== undefined) throw new ConnectError("extra message", 12);
              message = parse(data);
            }
          }
          if (trailer === undefined) {
            if (headerError !== undefined) throw headerError;
            throw new ConnectError("missing trailer", response.headers.has("Grpc-Status") ? 12 : 2);
          }
          validateTrailer(trailer, response.headers);
          if (message === undefined)
            throw new ConnectError("missing message", trailer.has("Grpc-Status") ? 12 : 2);
          return {
            stream: false,
            service: method.parent,
            method: method,
            header: response.headers,
            message: message,
            trailer: trailer,
          };
        },
      });
    },
    async stream(method, signal, timeoutMs, headers, message, contextValues) {
      function readResponseStream(body, foundStatus, trailer, headers, signal) {
        return (async function* () {
          let reader = createEnvelopeReadableStream(body).getReader();
          if (foundStatus) {
            if (!(await reader.read()).done) throw Error("extra data for trailers-only");
          } else {
            for (var foundTrailer = false; ;) {
              let readResult = await reader.read();
              if (readResult.done) break;
              let value = readResult.value,
                data = value.data;
              if ((value.flags & 128) === 128) {
                if (foundTrailer) throw Error("extra trailer");
                foundTrailer = true;
                let parsedTrailer = trailerParse(data);
                validateTrailer(parsedTrailer, headers);
                parsedTrailer.forEach((item, index) => trailer.set(index, item));
              } else {
                if (foundTrailer) throw Error("extra message");
                yield parse(data);
              }
            }
            if ("throwIfAborted" in signal) {
              signal.throwIfAborted();
            }
            if (!foundTrailer) throw Error("missing trailer");
          }
        })();
      }
      async function encodeRequestBody(message) {
        if (method.methodKind != "server_streaming")
          throw Error("The fetch API does not support streaming request bodies");
        let iterResult = await message[Symbol.asyncIterator]().next();
        if (iterResult.done == 1) throw Error("missing request message");
        return encodeEnvelope(serialize(iterResult.value));
      }
      var { serialize: serialize, parse: parse } = createClientMethodSerializers(
        method,
        useBinaryFormat,
        options.jsonOptions,
        options.binaryOptions
      );
      timeoutMs =
        timeoutMs === undefined ? options.defaultTimeoutMs : timeoutMs <= 0 ? undefined : timeoutMs;
      return runStreamingCall({
        interceptors: options.interceptors,
        signal: signal,
        timeoutMs: timeoutMs,
        req: {
          stream: true,
          service: method.parent,
          method: method,
          requestMethod: "POST",
          url: createMethodUrl(options.baseUrl, method),
          header: grpcWebRequestHeader(useBinaryFormat, timeoutMs, headers),
          contextValues: contextValues ?? createContextValues(),
          message: message,
        },
        next: async (req) => {
          let response = await (options.fetch ?? globalThis.fetch)(req.url, {
              ...grpcWebDefaultFetchOptions,
              method: req.requestMethod,
              headers: req.header,
              signal: req.signal,
              body: await encodeRequestBody(req.message),
            }),
            { foundStatus: foundStatus, headerError: headerError } = validateGrpcWebResponse(
              response.status,
              response.headers
            );
          if (headerError != undefined) throw headerError;
          if (!response.body) throw Error("missing response body");
          let trailer = new Headers();
          return {
            ...req,
            header: response.headers,
            trailer: trailer,
            message: readResponseStream(
              response.body,
              foundStatus,
              trailer,
              response.headers,
              req.signal
            ),
          };
        },
      });
    },
  };
}
function getWebSocketTransportMode() {
  var searchParams = new URLSearchParams(window.location.search),
    useWebSocket = searchParams.get("useWebSocket");
  return useWebSocket !== null
    ? useWebSocket === "true"
      ? "explicit"
      : "off"
    : searchParams.get("wsTransport") === "3"
      ? "hub"
      : "off";
}
function hexToRgb(color) {
  var blue =
    color.length === 3
      ? color
          .split("")
          .map((item) => item + item)
          .join("")
      : color;
  color = Number("0x" + blue.slice(0, 2));
  var green = Number("0x" + blue.slice(2, 4));
  blue = Number("0x" + blue.slice(4, 6));
  return {
    r: color,
    g: green,
    b: blue,
  };
}
function rgbToHex(red, green, blue) {
  return [red, green, blue]
    .map((item) => {
      item = Math.round(item).toString(16);
      return item.length === 1 ? "0" + item : item;
    })
    .join("")
    .toUpperCase();
}
function rgbToHsv(red, green, blue) {
  red /= 255;
  green /= 255;
  blue /= 255;
  var max = Math.max(red, green, blue),
    min = Math.min(red, green, blue),
    delta = max - min,
    hue = 0;
  if (max !== min) {
    switch (max) {
      case red:
        hue = (green - blue) / delta + (green < blue ? 6 : 0);
        break;
      case green:
        hue = (blue - red) / delta + 2;
        break;
      case blue:
        hue = (red - green) / delta + 4;
    }
    hue /= 6;
  }
  return {
    h: hue * 360,
    s: (max === 0 ? 0 : delta / max) * 100,
    v: max * 100,
  };
}
function hsvToRgb(hue, saturation, value) {
  hue /= 360;
  saturation /= 100;
  value /= 100;
  var red = 0,
    green = 0,
    blue = 0,
    sector = Math.floor(hue * 6),
    fraction = hue * 6 - sector;
  hue = value * (1 - saturation);
  var descending = value * (1 - fraction * saturation);
  saturation = value * (1 - (1 - fraction) * saturation);
  switch (sector % 6) {
    case 0:
      red = value;
      green = saturation;
      blue = hue;
      break;
    case 1:
      red = descending;
      green = value;
      blue = hue;
      break;
    case 2:
      red = hue;
      green = value;
      blue = saturation;
      break;
    case 3:
      red = hue;
      green = descending;
      blue = value;
      break;
    case 4:
      red = saturation;
      green = hue;
      blue = value;
      break;
    case 5:
      red = value;
      green = hue;
      blue = descending;
  }
  return {
    r: Math.round(red * 255),
    g: Math.round(green * 255),
    b: Math.round(blue * 255),
  };
}
function HsvColorPicker({ color: color, onChange: onChange, onChangeEnd: onChangeEnd }) {
  var [current, setCurrent] = React.useState(() => {
      var { r: red, g: green, b: blue } = hexToRgb(color);
      return rgbToHsv(red, green, blue);
    }),
    ref3 = React.useRef(current);
  React.useEffect(() => {
    ref3.current = current;
  }, [current]);
  var ref = React.useRef(null),
    ref2 = React.useRef(null),
    [prevColor, setPrevColor] = React.useState(color);
  if (color.toUpperCase() !== prevColor.toUpperCase()) {
    setPrevColor(color);
    let { r: red, g: green, b: blue } = hexToRgb(color);
    setCurrent(rgbToHsv(red, green, blue));
  }
  var handleSvChange = (event) => {
      if (ref.current) {
        var boundingClientRect = ref.current.getBoundingClientRect(),
          saturation =
            ((("touches" in event ? event.touches[0].clientX : event.clientX) -
              boundingClientRect.left) /
              boundingClientRect.width) *
            100;
        event =
          (1 -
            (("touches" in event ? event.touches[0].clientY : event.clientY) -
              boundingClientRect.top) /
              boundingClientRect.height) *
          100;
        saturation = Math.max(0, Math.min(100, saturation));
        event = Math.max(0, Math.min(100, event));
        saturation = {
          ...current,
          s: saturation,
          v: event,
        };
        setCurrent(saturation);
        var { r: red, g: green, b: blue } = hsvToRgb(saturation.h, saturation.s, saturation.v);
        onChange(rgbToHex(red, green, blue));
      }
    },
    handleHueChange = (event) => {
      if (ref2.current) {
        var boundingClientRect = ref2.current.getBoundingClientRect();
        event =
          ((("touches" in event ? event.touches[0].clientX : event.clientX) -
            boundingClientRect.left) /
            boundingClientRect.width) *
          360;
        event = Math.max(0, Math.min(360, event));
        event = {
          ...current,
          h: event,
        };
        setCurrent(event);
        var { r: red, g: green, b: blue } = hsvToRgb(event.h, event.s, event.v);
        onChange(rgbToHex(red, green, blue));
      }
    },
    createDragHandler = (updateColor) => (event) => {
      updateColor(event.nativeEvent);
      var handleMouseMove = (moveEvent) => {
          updateColor(moveEvent);
        },
        handleTouchMove = (moveEvent) => {
          updateColor(moveEvent);
        },
        handleMouseUp = () => {
          window.removeEventListener("mousemove", handleMouseMove);
          window.removeEventListener("mouseup", handleMouseUp);
          var {
              r: red,
              g: green,
              b: blue,
            } = hsvToRgb(ref3.current.h, ref3.current.s, ref3.current.v),
            hex = rgbToHex(red, green, blue);
          onChangeEnd?.(hex);
        },
        handleTouchEnd = () => {
          window.removeEventListener("touchmove", handleTouchMove);
          window.removeEventListener("touchend", handleTouchEnd);
          var {
              r: red,
              g: green,
              b: blue,
            } = hsvToRgb(ref3.current.h, ref3.current.s, ref3.current.v),
            hex = rgbToHex(red, green, blue);
          onChangeEnd?.(hex);
        };
      if ("touches" in event) {
        window.addEventListener("touchmove", handleTouchMove);
        window.addEventListener("touchend", handleTouchEnd);
      } else {
        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseup", handleMouseUp);
      }
    },
    hueHex = hsvToRgb(current.h, 100, 100);
  hueHex = rgbToHex(hueHex.r, hueHex.g, hueHex.b);
  var currentHex = hsvToRgb(current.h, current.s, current.v);
  currentHex = rgbToHex(currentHex.r, currentHex.g, currentHex.b);
  return (
    <div className="flex flex-col gap-1 w-48">
      <div
        ref={ref}
        className="relative w-full h-32 cursor-pointer rounded-t-lg"
        style={{
          backgroundColor: `#${hueHex}`,
        }}
        onMouseDown={createDragHandler(handleSvChange)}
        onTouchStart={createDragHandler(handleSvChange)}
      >
        <div className="absolute inset-0 bg-linear-to-r from-white to-transparent rounded-t-lg" />
        <div className="absolute inset-0 bg-linear-to-b from-transparent to-black rounded-t-lg" />
        <div
          className="absolute w-4 h-4 border border-white rounded-full -translate-x-1/2 translate-y-1/2"
          style={{
            left: `${current.s}%`,
            bottom: `${current.v}%`,
            boxShadow: "0 0 2px rgba(0,0,0,0.5)",
            backgroundColor: `#${currentHex}`,
          }}
        />
      </div>
      <div
        ref={ref2}
        className="relative w-full h-4 cursor-pointer rounded-b-lg"
        style={{
          background:
            "linear-gradient(to right, #ff0000 0%, #ffff00 17%, #00ff00 33%, #00ffff 50%, #0000ff 67%, #ff00ff 83%, #ff0000 100%)",
        }}
        onMouseDown={createDragHandler(handleHueChange)}
        onTouchStart={createDragHandler(handleHueChange)}
      >
        <div
          className="absolute w-4 h-4 border border-white rounded-full -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${(current.h / 360) * 100}%`,
            top: "50%",
            boxShadow: "0 0 2px rgba(0,0,0,0.5)",
            backgroundColor: `#${hueHex}`,
          }}
        />
      </div>
    </div>
  );
}
export function getStoredThemePreset(selector, storageService) {
  var defaultPreset = selector === "light" ? "Default Light" : "Default Dark";
  selector = `theme-preset-${selector}`;
  if ((storageService = storageService?.get(selector)) != null) var storedPreset = storageService;
  else
    a: {
      try {
        storedPreset = window.localStorage.getItem(selector) ?? undefined;
        break a;
      } catch {}
      storedPreset = undefined;
    }
  return storedPreset && storedPreset !== "Default" ? storedPreset : defaultPreset;
}
export function applySyntaxThemePreset(selector, presetName) {
  if (typeof document !== "undefined" && document.body) {
    var style = document.body.style;
    if ((selector = codeSyntaxThemePresets[selector]?.[presetName])) {
      for (let tokenKey of Object.keys(syntaxTokenCssVars))
        style.setProperty(syntaxTokenCssVars[tokenKey], selector[tokenKey]);
      style.setProperty("--syntax-default-fg", "var(--foreground)");
    } else for (let cssVar of ALL_SYNTAX_CSS_VARS) style.removeProperty(cssVar);
  }
}
function getThemePresetsForMode(mode) {
  var presets = themePresetsByMode[mode],
    defaultName = mode === "light" ? "Default Light" : "Default Dark",
    defaultSeeds = mode === "light" ? defaults : defaults2;
  mode = {
    [defaultName]: {
      background: defaultSeeds.background,
      foregroundOverride: defaultSeeds.foreground,
      primary: defaultSeeds.primary,
    },
    [LEGACY_THEME_PRESETS[mode]]: presets[defaultName],
  };
  for (let [presetName, preset] of Object.entries(presets)) {
    presets = presetName;
    defaultName = preset;
    if (!Object.hasOwn(mode, presets)) mode[presets] = defaultName;
  }
  return mode;
}
export function syncPluginThemes(plugins) {
  var presetsByMode = {
      light: {
        ...BUILTIN_THEME_PRESETS.light,
      },
      dark: {
        ...BUILTIN_THEME_PRESETS.dark,
      },
    },
    syntaxByMode = {
      light: {},
      dark: {},
    },
    extraSeedsByMode = {
      light: {},
      dark: {},
    };
  for (let plugin of plugins)
    if (!plugin.disabled)
      for (let theme of plugin.themes ?? []) {
        plugins = theme.mode === "light" ? "light" : "dark";
        let themeName = (theme.label || theme.id || "").trim();
        if (
          !themeName ||
          Object.hasOwn(BUILTIN_THEME_PRESETS[plugins], themeName) ||
          DEFAULT_THEME_NAMES[plugins].includes(themeName ?? "") ||
          themeName === LEGACY_THEME_PRESETS[plugins]
        )
          continue;
        var seeds = plugins === "light" ? LEGACY_LIGHT_THEME_SEEDS : LEGACY_DARK_THEME_SEEDS;
        seeds = {
          background: theme.seeds?.background || seeds.background,
          foregroundOverride: theme.seeds?.foreground || seeds.foreground,
          primary: theme.seeds?.primary || seeds.primary,
        };
        if (theme.seeds?.primaryForeground) {
          seeds.primaryForegroundOverride = theme.seeds.primaryForeground;
        }
        if (theme.seeds?.codeForeground) {
          seeds.codeForegroundOverride = theme.seeds.codeForeground;
        }
        presetsByMode[plugins][themeName] = seeds;
        syntaxByMode[plugins][themeName] = {
          ...(theme.syntax ?? {}),
        };
        if ((seeds = extractExtraThemeSeeds(theme.seeds))) {
          extraSeedsByMode[plugins][themeName] = seeds;
        } else {
          delete extraSeedsByMode[plugins][themeName];
        }
      }
  themePresetsByMode.light = presetsByMode.light;
  themePresetsByMode.dark = presetsByMode.dark;
  codeSyntaxThemePresets.light = {
    ...baseLightSyntaxThemes,
  };
  codeSyntaxThemePresets.dark = {
    ...baseDarkSyntaxThemes,
  };
  for (let mode of ["light", "dark"]) {
    presetsByMode =
      mode === "light"
        ? baseLightSyntaxThemes["Default Light"]
        : baseDarkSyntaxThemes["Default Dark"];
    for (let [presetName, syntaxTokens] of Object.entries(syntaxByMode[mode] || {}))
      codeSyntaxThemePresets[mode][presetName] = {
        ...presetsByMode,
        ...syntaxTokens,
      };
  }
  if (JSON.stringify(extraSeedsByMode) !== JSON.stringify(__S.agc)) {
    __S.agc = {
      light: {
        ...extraSeedsByMode.light,
      },
      dark: {
        ...extraSeedsByMode.dark,
      },
    };
    reapplyActiveTheme();
  }
}
function extractExtraThemeSeeds(seeds) {
  if (seeds) {
    seeds = Object.entries({
      link: seeds.link,
      success: seeds.success,
      warning: seeds.warning,
      error: seeds.error,
      sidebar: seeds.sidebar,
      card: seeds.card,
      homeGlow: seeds.homeGlow,
      border: seeds.border,
      cardBorder: seeds.cardBorder,
      sidebarStrong: seeds.sidebarStrong,
      cardStrong: seeds.cardStrong,
      borderStrong: seeds.borderStrong,
      cardBorderStrong: seeds.cardBorderStrong,
    }).filter(([, value]) => value);
    return seeds.length > 0 ? Object.fromEntries(seeds) : undefined;
  }
}
export function __initModule() {
  ELK2 = globalThis.ELK.default;
  elkInstance = null;
  elkSyncWorker = null;
  NARROW_CHARS = new Set("iltfjI1!|.,:;'".split(""));
  WIDE_CHARS = new Set("WMwm@%".split(""));
  EXTRA_WIDE_CHARS = new Set(["W", "M"]);
  PUNCTUATION_CHARS = new Set('()[]{}/\\-"`'.split(""));
  EMOJI_REGEX =
    /[\u{1F300}-\u{1F5FF}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F900}-\u{1F9FF}]/u;
  INLINE_FORMAT_TAG_REGEX = /<(\/)?(?:(b|strong)|(i|em)|(u)|(s|del))\s*>/gi;
  HAS_INLINE_FORMAT_TAG_REGEX = /<\/?(?:b|strong|i|em|u|s|del)\s*>/i;
  MERMAID_LAYOUT_DEFAULTS = {
    font: "Inter",
    padding: 40,
    nodeSpacing: 28,
    layerSpacing: 48,
    mergeEdges: true,
    thoroughness: 3,
  };
  FLOWCHART_ARROW_REGEX = /^(<)?(--\x3e|-.->|==>|---|~~~|-\.-|===)(?:\|([^|]*)\|)?/;
  FLOWCHART_INLINE_ARROW_REGEX = /^(<)?(--|-\.|==)\s+(.+?)\s+(--\x3e|---|\.\->|-\.\-|==>|===)/;
  FLOWCHART_NODE_PATTERNS = [
    {
      regex: /^([\w-]+)\(\(\("((?:[^"\\]|\\.)*)"\)\)\)/,
      shape: "doublecircle",
    },
    {
      regex: /^([\w-]+)\(\["((?:[^"\\]|\\.)*)"\]\)/,
      shape: "stadium",
    },
    {
      regex: /^([\w-]+)\(\("((?:[^"\\]|\\.)*)"\)\)/,
      shape: "circle",
    },
    {
      regex: /^([\w-]+)\[\["((?:[^"\\]|\\.)*)"\]\]/,
      shape: "subroutine",
    },
    {
      regex: /^([\w-]+)\[\("((?:[^"\\]|\\.)*)"\)\]/,
      shape: "cylinder",
    },
    {
      regex: /^([\w-]+)\[\/"((?:[^"\\]|\\.)*)"\\\]/,
      shape: "trapezoid",
    },
    {
      regex: /^([\w-]+)\[\\"((?:[^"\\]|\\.)*)"\/\]/,
      shape: "trapezoid-alt",
    },
    {
      regex: /^([\w-]+)>"((?:[^"\\]|\\.)*)"\]/,
      shape: "asymmetric",
    },
    {
      regex: /^([\w-]+)\{\{"((?:[^"\\]|\\.)*)"\}\}/,
      shape: "hexagon",
    },
    {
      regex: /^([\w-]+)\["((?:[^"\\]|\\.)*)"\]/,
      shape: "rectangle",
    },
    {
      regex: /^([\w-]+)\("((?:[^"\\]|\\.)*)"\)/,
      shape: "rounded",
    },
    {
      regex: /^([\w-]+)\{"((?:[^"\\]|\\.)*)"\}/,
      shape: "diamond",
    },
    {
      regex: /^([\w-]+)\(\(\((.+?)\)\)\)/,
      shape: "doublecircle",
    },
    {
      regex: /^([\w-]+)\(\[(.+?)\]\)/,
      shape: "stadium",
    },
    {
      regex: /^([\w-]+)\(\((.+?)\)\)/,
      shape: "circle",
    },
    {
      regex: /^([\w-]+)\[\[(.+?)\]\]/,
      shape: "subroutine",
    },
    {
      regex: /^([\w-]+)\[\((.+?)\)\]/,
      shape: "cylinder",
    },
    {
      regex: /^([\w-]+)\[\/(.+?)\\\]/,
      shape: "trapezoid",
    },
    {
      regex: /^([\w-]+)\[\\(.+?)\/\]/,
      shape: "trapezoid-alt",
    },
    {
      regex: /^([\w-]+)>(.+?)\]/,
      shape: "asymmetric",
    },
    {
      regex: /^([\w-]+)\{\{(.+?)\}\}/,
      shape: "hexagon",
    },
    {
      regex: /^([\w-]+)\[(.+?)\]/,
      shape: "rectangle",
    },
    {
      regex: /^([\w-]+)\((.+?)\)/,
      shape: "rounded",
    },
    {
      regex: /^([\w-]+)\{(.+?)\}/,
      shape: "diamond",
    },
  ];
  BARE_NODE_ID_REGEX = /^([\w-]+)/;
  NODE_CLASS_SHORTHAND_REGEX = /^:::([\w][\w-]*)/;
  PIE_CHART_LIGHT_COLORS = "#2563eb #059669 #d97706 #7c3aed #db2777 #0891b2 #ea580c #4f46e5".split(
    " "
  );
  PIE_CHART_DARK_COLORS = "#60a5fa #34d399 #fbbf24 #a78bfa #f472b6 #22d3ee #fb923c #818cf8".split(
    " "
  );
  SUPPORTED_MERMAID_TYPES =
    "flowchart/graph stateDiagram-v2 sequenceDiagram classDiagram erDiagram xychart-beta pie".split(
      " "
    );
  MERMAID_FRONTMATTER_REGEX = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/;
  MERMAID_DIRECTIVE_REGEX = /%%\{[\s\S]*?\}%%/g;
  TRAILING_NODE_ATTRS_REGEX = /([\])}])@\{((?:[^}"\x27]|"[^"]*"|\x27[^\x27]*\x27)*)\}/g;
  STANDALONE_NODE_ATTRS_REGEX =
    /^([ \t]*)([A-Za-z_][\w-]*)@\{((?:[^}"\x27]|"[^"]*"|\x27[^\x27]*\x27)*)\}[ \t]*(\r?\n|$)/gm;
  INLINE_NODE_ATTRS_REGEX = /\b([A-Za-z_][\w-]*)@\{((?:[^}"\x27]|"[^"]*"|\x27[^\x27]*\x27)*)\}/g;
  MERMAID_BACKTICK_STRING_REGEX = /"`([^"]*?)`"/g;
  DECIMAL_HTML_ENTITY_REGEX = /&#(\d+);/g;
  HEX_HTML_ENTITY_REGEX = /&#x([0-9a-fA-F]+);/g;
  MERMAID_HTML_ENTITIES = {
    "&rarr;": "\u2192",
    "&larr;": "\u2190",
    "&harr;": "\u2194",
    "&rArr;": "\u21d2",
    "&lArr;": "\u21d0",
    "&le;": "\u2264",
    "&ge;": "\u2265",
    "&ne;": "\u2260",
    "&bull;": "\u2022",
    "&ndash;": "\u2013",
    "&mdash;": "\u2014",
    "&nbsp;": " ",
  };
  regExp4 = new RegExp(Object.keys(MERMAID_HTML_ENTITIES).join("|"), "g");
  MERMAID_SHAPE_DELIMITERS = {
    cyl: ["[(", ")]"],
    cylinder: ["[(", ")]"],
    database: ["[(", ")]"],
    db: ["[(", ")]"],
    hex: ["{{", "}}"],
    hexagon: ["{{", "}}"],
    prepare: ["{{", "}}"],
    stadium: ["([", "])"],
    pill: ["([", "])"],
    terminal: ["([", "])"],
    subproc: ["[[", "]]"],
    subroutine: ["[[", "]]"],
    "fr-rect": ["[[", "]]"],
    "framed-rectangle": ["[[", "]]"],
    diamond: ["{", "}"],
    decision: ["{", "}"],
    rhombus: ["{", "}"],
    circle: ["((", "))"],
    circ: ["((", "))"],
    "dbl-circ": ["(((", ")))"],
    doublecircle: ["(((", ")))"],
    asym: [">", "]"],
    odd: [">", "]"],
    flag: [">", "]"],
    "trap-b": ["[/", "\\]"],
    trapezoid: ["[/", "\\]"],
    "trap-t": ["[\\", "/]"],
    "inv-trapezoid": ["[\\", "/]"],
    rounded: ["(", ")"],
    event: ["(", ")"],
  };
  MERMAID_NODE_ATTR_REGEX =
    /([A-Za-z_][\w-]*)\s*:\s*(?:"([^"]*)"|\x27([^\x27]*)\x27|([^,\n\r}]+))/g;
  PostMessageTransport2 = class {
    constructor(postMessage, JSC$20671_onDidReceiveMessage) {
      this.channel = "agy-ext-extension-api";
      this.postMessage = postMessage;
      this.JSC$20671_onDidReceiveMessage = JSC$20671_onDidReceiveMessage;
      this.pendingRequests = new Map();
      this.lastRequestId = 0;
      this.JSC$20671_onDidReceiveMessage((message) => {
        if (isPostMessageRpc(message) && message.channel === this.channel) {
          var pending = this.pendingRequests.get(message.requestId);
          if (pending) {
            if (message.error) {
              console.error("[Jetski] PostMessageTransport error: ", message);
              pending.reject(new ConnectError(message.errorVal.message, message.errorVal.code));
            } else {
              pending.resolve(message.payload);
            }
          }
        }
      });
    }
    async unary(method, signal, timeoutMs, headers, value) {
      let payload = create(method.input, value),
        rpcPath = `/${method.parent.typeName}/${method.name}`,
        details = [
          {
            desc: method.input,
            value: value,
          },
        ],
        requestId = ++this.lastRequestId,
        deferred = Promise.withResolvers();
      this.pendingRequests.set(requestId, deferred);
      this.postMessage({
        type: "postmessage-rpc",
        channel: this.channel,
        requestId: requestId,
        rpcPath: rpcPath,
        payload: payload,
      });
      value = () => {
        deferred.reject(new ConnectError("Request aborted", 1, headers, details, signal));
      };
      signal?.addEventListener("abort", value, {
        once: true,
      });
      let timeoutId;
      if (timeoutMs) {
        timeoutId = setTimeout(() => {
          deferred.reject(new ConnectError("Request timed out", 4, headers, details, signal));
        }, timeoutMs);
      }
      try {
        let promise = await deferred.promise;
        return {
          stream: false,
          service: method.parent,
          method: method,
          header: new Headers(),
          message: create(method.output, promise),
          trailer: new Headers(),
        };
      } finally {
        undefined;
        this.pendingRequests.delete(requestId);
        clearTimeout(timeoutId);
        signal?.removeEventListener("abort", value);
      }
    }
    stream() {
      throw Error("Streaming methods are not supported by PostMessageTransport.");
    }
  };
  PostMessageRpcRouter = class {
    constructor(postMessage, JSC$20676_onDidReceiveMessage) {
      this.serviceDesc = serviceDesc;
      this.channel = "agy-ext-antigravity-api";
      this.postMessage = postMessage;
      this.JSC$20676_onDidReceiveMessage = JSC$20676_onDidReceiveMessage;
      this.methods = new Map();
      this.JSC$20676_onDidReceiveMessage(async (message) => {
        if (
          isPostMessageRpc(message) &&
          !message.error &&
          message.channel === this.channel &&
          message.payload
        ) {
          var handler = this.methods.get(message.rpcPath);
          if (handler)
            try {
              let payload = await handler.fn(create(handler.input, message.payload));
              this.postMessage({
                ...message,
                error: false,
                payload: payload,
              });
            } catch (error) {
              let connectError = connectErrorFrom(error);
              this.postMessage({
                type: "postmessage-rpc",
                channel: this.channel,
                requestId: message.requestId,
                rpcPath: message.rpcPath,
                error: true,
                errorVal: {
                  message: connectError.rawMessage,
                  code: connectError.code,
                },
              });
            }
          else
            this.postMessage({
              type: "postmessage-rpc",
              channel: this.channel,
              requestId: message.requestId,
              rpcPath: message.rpcPath,
              error: true,
              errorVal: {
                message: `Endpoint ${message.rpcPath} not implemented`,
                code: 5,
              },
            });
        }
      });
    }
    service(impl) {
      for (let method of this.serviceDesc.methods) {
        if (method.methodKind !== "unary") continue;
        let handlerFn = impl[method.localName];
        if (!handlerFn || typeof handlerFn !== "function") continue;
        let context = {
          method: method,
          service: this.serviceDesc,
          requestMethod: "POST",
          requestHeader: new Headers(),
          responseHeader: new Headers(),
          responseTrailer: new Headers(),
        };
        this.methods.set(`/${this.serviceDesc.typeName}/${method.name}`, {
          fn: (req) => handlerFn.bind(impl)(req, context),
          input: method.input,
          output: method.output,
        });
      }
      return this;
    }
    rpc(method, fn) {
      this.methods.set(`/${this.serviceDesc.typeName}/${method.name}`, {
        fn: fn,
        input: method.input,
        output: method.output,
      });
      return this;
    }
  };
  textDecoderRecoversOnError = undefined;
  HAS_TEXT_DECODER = typeof TextDecoder !== "undefined";
  HAS_TEXT_ENCODER = typeof TextEncoder !== "undefined";
  a: {
    for (var parts = ["CLOSURE_FLAGS"], current = googGlobal, Qwd = 0; Qwd < parts.length; Qwd++) {
      current = current[parts[Qwd]];
      if (current == null) {
        closureFlags = null;
        break a;
      }
    }
    closureFlags = current;
  }
  closureStrictJspbArrayFlag = closureFlags && closureFlags[748402147];
  strictJspbArrayChecks = closureStrictJspbArrayFlag != null ? closureStrictJspbArrayFlag : true;
  matchUserAgent("Opera");
  IS_IE = matchUserAgent("Trident") || matchUserAgent("MSIE");
  matchUserAgent("Edge");
  if (!(
    !matchUserAgent("Gecko") ||
    (stringContains(getUserAgentString().toLowerCase(), "webkit") && !matchUserAgent("Edge")) ||
    matchUserAgent("Trident") ||
    matchUserAgent("MSIE")
  )) {
    matchUserAgent("Edge");
  }
  WEBKIT = stringContains(getUserAgentString().toLowerCase(), "webkit") && !matchUserAgent("Edge");
  if (WEBKIT) {
    matchUserAgent("Mobile");
  }
  matchUserAgent("Macintosh");
  matchUserAgent("Windows");
  if (!matchUserAgent("Linux")) {
    matchUserAgent("CrOS");
  }
  matchUserAgent("Android");
  isIphoneUserAgent();
  matchUserAgent("iPad");
  matchUserAgent("iPod");
  isIosUserAgent();
  stringContains(getUserAgentString().toLowerCase(), "kaios");
  isFirefoxUserAgent();
  if (!isIphoneUserAgent()) {
    matchUserAgent("iPod");
  }
  matchUserAgent("iPad");
  if (!(
    !matchUserAgent("Android") ||
    isChromeUserAgent() ||
    isFirefoxUserAgent() ||
    matchUserAgent("Opera")
  )) {
    matchUserAgent("Silk");
  }
  isChromeUserAgent();
  if (!(
    !matchUserAgent("Safari") ||
    isChromeUserAgent() ||
    matchUserAgent("Coast") ||
    matchUserAgent("Opera") ||
    matchUserAgent("Edge") ||
    matchUserAgent("Edg/") ||
    matchUserAgent("OPR") ||
    isFirefoxUserAgent() ||
    matchUserAgent("Silk") ||
    matchUserAgent("Android")
  )) {
    isIosUserAgent();
  }
  base64ByteToCharMaps = {};
  base64CharToByteMap = null;
  hasUint8Array = typeof Uint8Array !== "undefined";
  canUseNativeBase64 = !IS_IE && typeof btoa === "function";
  WEBSAFE_BASE64_CHAR_RE = /[-_.]/g;
  WEBSAFE_BASE64_DECODE_MAP = {
    "-": "+",
    _: "/",
    ".": "=",
  };
  byteStringInternalToken = {};
  ByteString = class {
    asUint8Array() {
      return new Uint8Array(getByteStringBytes(this) || 0);
    }
    isEmpty() {
      return this.JSC$20688_value_ == null;
    }
    sizeBytes() {
      var byteStringBytes = getByteStringBytes(this);
      return byteStringBytes ? byteStringBytes.length : 0;
    }
    constructor(JSC$20688_value_, internalToken) {
      assertByteStringInternal(internalToken);
      this.JSC$20688_value_ = JSC$20688_value_;
      if (JSC$20688_value_ != null && JSC$20688_value_.length === 0)
        throw Error("ByteString should be constructed with non-empty values");
    }
  };
  jspbIncidentCounts = undefined;
  hasNativeSymbol = typeof Symbol === "function" && typeof Symbol() === "symbol";
  jspbArrayStateSymbol = createJspbSymbol("jas", undefined, true);
  jspbDefaultInstanceKey = createJspbSymbol(undefined, "0di");
  jspbOneofMapKey = createJspbSymbol(undefined, "1oa");
  jspbUnknownFieldsKey = createJspbSymbol(undefined, Symbol());
  jspbUnparsedExtIncidentKey = createJspbSymbol(undefined, "0ub");
  jspbUnknownSerializeKey = createJspbSymbol(undefined, "0ubs");
  jspbBinaryErrorKey = createJspbSymbol(undefined, "0ubsb");
  jspbArrayCheckIncidentKey = createJspbSymbol(undefined, "0actk");
  jspbMessageMarkerKey = createJspbSymbol("m_m", "messagePrototypeMarker", true);
  jspbPivotSelectorSymbol = createJspbSymbol(undefined, "vps");
  jspbArrayStatePropertyDesc = {
    internalArrayState: {
      value: 0,
      configurable: true,
      writable: true,
      enumerable: false,
    },
  };
  defineProperties = Object.defineProperties;
  jspbArrayStateKey = hasNativeSymbol ? jspbArrayStateSymbol : "internalArrayState";
  rawJspbEmptyArray = [];
  setJspbArrayState(rawJspbEmptyArray, 7);
  jspbEmptyArray = Object.freeze(rawJspbEmptyArray);
  JSPB_MESSAGE_MARKER = {};
  copyOnWrite = {};
  MappedIterator = class MappedIteratorImpl {
    constructor(iterable, mapper, thisArg) {
      this.iterable = iterable;
      this.mapper = mapper;
      this.thisArg = thisArg;
    }
    next() {
      var result = this.iterable.next();
      if (!result.done) {
        result.value = this.mapper.call(this.thisArg, result.value);
      }
      return result;
    }
    [Symbol.iterator]() {
      return this;
    }
  };
  Object.freeze({});
  JSPB_INDEX_PIVOT_SENTINEL = {};
  isNumberGuard = markTypeGuard((value) => typeof value === "number");
  isStringGuard = markTypeGuard((value) => typeof value === "string");
  isBooleanGuard = markTypeGuard((value) => typeof value === "boolean");
  hasNativeBigInt =
    typeof googGlobal.BigInt === "function" && typeof googGlobal.BigInt(0) === "bigint";
  isSafeInt64 = markTypeGuard((value) =>
    hasNativeBigInt
      ? value >= MIN_SAFE_INT_BIGINT && value <= MAX_SAFE_INT_BIGINT
      : value[0] === "-"
        ? isDecimalMagnitudeLte(value, MIN_SAFE_INT_STR)
        : isDecimalMagnitudeLte(value, MAX_SAFE_INT_STR)
  );
  MIN_SAFE_INT_STR = Number.MIN_SAFE_INTEGER.toString();
  MIN_SAFE_INT_BIGINT = hasNativeBigInt ? BigInt(Number.MIN_SAFE_INTEGER) : undefined;
  MAX_SAFE_INT_STR = Number.MAX_SAFE_INTEGER.toString();
  MAX_SAFE_INT_BIGINT = hasNativeBigInt ? BigInt(Number.MAX_SAFE_INTEGER) : undefined;
  HAS_UINT8_SLICE = typeof Uint8Array.prototype.slice === "function";
  split64Low = 0;
  split64High = 0;
  bigIntAsIntN = typeof BigInt === "function" ? BigInt.asIntN : undefined;
  isSafeInteger = Number.isSafeInteger;
  isFiniteNumber2 = Number.isFinite;
  trunc = Math.trunc;
  NUMERIC_STRING_REGEX2 = /^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;
  JSPB_PIVOT_SELECTOR_MARKER = {};
  JSPB_MAP_INTERNAL_TOKEN = {};
  needsMapSubclassShim = (function () {
    try {
      sinkValue(
        new (class extends Map {
          constructor() {
            super();
          }
        })()
      );
      return false;
    } catch {
      return true;
    }
  })();
  MapSubclassShim = class MapSubclassShimImpl {
    constructor() {
      this.map_ = new Map();
    }
    get(key) {
      return this.map_.get(key);
    }
    set(key, value) {
      this.map_.set(key, value);
      this.size = this.map_.size;
      return this;
    }
    delete(key) {
      key = this.map_.delete(key);
      this.size = this.map_.size;
      return key;
    }
    clear() {
      this.map_.clear();
      this.size = this.map_.size;
    }
    has(key) {
      return this.map_.has(key);
    }
    entries() {
      return this.map_.entries();
    }
    keys() {
      return this.map_.keys();
    }
    values() {
      return this.map_.values();
    }
    forEach(callback, thisArg) {
      return this.map_.forEach(callback, thisArg);
    }
    [Symbol.iterator]() {
      return this.entries();
    }
  };
  JspbMapBase = (() =>
    needsMapSubclassShim
      ? (Object.setPrototypeOf(MapSubclassShim.prototype, Map.prototype),
        Object.defineProperties(MapSubclassShim.prototype, {
          size: {
            value: 0,
            configurable: true,
            enumerable: true,
            writable: true,
          },
        }),
        MapSubclassShim)
      : class extends Map {
          constructor() {
            super();
          }
        })();
  JspbMap = class extends JspbMapBase {
    constructor(
      entries,
      valueCtor,
      keyToApi = passthroughJspbValue,
      valueToApi = passthroughJspbValue
    ) {
      super();
      this.arrayState = entries[jspbArrayStateKey] | 0;
      this.valueCtor = valueCtor;
      this.keyToApi = keyToApi;
      this.valueToApi = this.valueCtor ? mapValueToJspbMessage : valueToApi;
      for (let f = 0; f < entries.length; f++) {
        let entry = entries[f],
          key = keyToApi(entry[0], false, true),
          value = entry[1];
        if (valueCtor) {
          if (value === undefined) {
            value = null;
          }
        } else {
          value = valueToApi(entry[1], false, true, undefined, undefined, this.arrayState);
        }
        super.set(key, value);
      }
    }
    toArrayInternalUnsorted(mapper) {
      return markJspbMapArray(Array.from(super.entries(), mapper));
    }
    clear() {
      assertJspbMapMutable(this);
      super.clear();
    }
    delete(key) {
      assertJspbMapMutable(this);
      return super.delete(this.keyToApi(key, true, false));
    }
    entries() {
      if (this.valueCtor) {
        var iterator = super.keys();
        iterator = new MappedIterator(iterator, getJspbMapEntryPair, this);
      } else iterator = super.entries();
      return iterator;
    }
    values() {
      if (this.valueCtor) {
        var iterator = super.keys();
        iterator = new MappedIterator(iterator, JspbMap.prototype.get, this);
      } else iterator = super.values();
      return iterator;
    }
    forEach(callback, thisArg) {
      if (this.valueCtor) {
        super.forEach((item, index, map) => {
          callback.call(thisArg, map.get(index), index, map);
        });
      } else {
        super.forEach(callback, thisArg);
      }
    }
    set(key, value) {
      assertJspbMapMutable(this);
      key = this.keyToApi(key, true, false);
      return key == null
        ? this
        : value == null
          ? (super.delete(key), this)
          : super.set(
              key,
              this.valueToApi(value, true, true, this.valueCtor, false, this.arrayState)
            );
    }
    setWireEntry(entry) {
      var key = this.keyToApi(entry[0], false, true);
      entry = entry[1];
      entry = this.valueCtor
        ? entry === undefined
          ? null
          : entry
        : this.valueToApi(entry, false, true, undefined, false, this.arrayState);
      super.set(key, entry);
    }
    has(key) {
      return super.has(this.keyToApi(key, false, false));
    }
    get(key) {
      key = this.keyToApi(key, false, false);
      var value = super.get(key);
      if (value !== undefined) {
        var valueCtor = this.valueCtor;
        return valueCtor
          ? ((valueCtor = this.valueToApi(
              value,
              false,
              true,
              valueCtor,
              this.callToMutableOnAccess,
              this.arrayState
            )),
            valueCtor !== value && super.set(key, valueCtor),
            valueCtor)
          : value;
      }
    }
    [Symbol.iterator]() {
      return this.entries();
    }
  };
  JspbMap.prototype.toJSON = undefined;
  JspbUnknownFields = class {};
  JSPB_INT64_ZERO = toJspbInt64(0);
  JSPB_ALLOW_NULL_SENTINEL = {};
  JspbByteBuffer = class {
    constructor(buffer, JSC$20711_isImmutable, c) {
      this.buffer = buffer;
      if (c && !JSC$20711_isImmutable) throw Error();
      this.JSC$20711_isImmutable = JSC$20711_isImmutable;
    }
  };
  BinaryDecoder = class {
    constructor(bytes, start, byteLength, options) {
      this.bytes_ = null;
      this.bytesAreImmutable_ = false;
      this.cursor_ = this.end_ = this.start_ = 0;
      this.init(bytes, start, byteLength, options);
    }
    init(
      bytes,
      start,
      byteLength,
      { aliasBytesFields = false, treatNewDataAsImmutable = false } = {}
    ) {
      this.aliasBytesFields = aliasBytesFields;
      this.treatNewDataAsImmutable = treatNewDataAsImmutable;
      if (bytes) {
        bytes = toJspbByteBuffer(bytes, this.treatNewDataAsImmutable);
        this.bytes_ = bytes.buffer;
        this.bytesAreImmutable_ = bytes.JSC$20711_isImmutable;
        this.start_ = start || 0;
        this.end_ = byteLength !== undefined ? this.start_ + byteLength : this.bytes_.length;
        this.cursor_ = this.start_;
      }
    }
    clear() {
      this.bytes_ = null;
      this.bytesAreImmutable_ = false;
      this.cursor_ = this.end_ = this.start_ = 0;
      this.aliasBytesFields = false;
    }
    setEnd(end_) {
      this.end_ = end_;
    }
    reset() {
      this.cursor_ = this.start_;
    }
  };
  jspbBinaryDecoderPool = [];
  recursionDepth = 0;
  JspbBinaryReader = class {
    constructor(decoder_, start, byteLength, options) {
      if (jspbBinaryDecoderPool.length) {
        let decoder = jspbBinaryDecoderPool.pop();
        decoder.init(decoder_, start, byteLength, options);
        decoder_ = decoder;
      } else decoder_ = new BinaryDecoder(decoder_, start, byteLength, options);
      this.decoder_ = decoder_;
      this.fieldCursor_ = this.decoder_.cursor_;
      this.nextWireType_ = this.nextField_ = -1;
      this.setOptions(options);
    }
    setOptions({ discardUnknownFields = false } = {}) {
      this.discardUnknownFields = discardUnknownFields;
    }
    reset() {
      this.decoder_.reset();
      this.fieldCursor_ = this.decoder_.cursor_;
      this.nextWireType_ = this.nextField_ = -1;
    }
  };
  jspbBinaryReaderPool = [];
  JspbUInt64 = class {
    constructor(lo, hi) {
      this.lo = lo >>> 0;
      this.hi = hi >>> 0;
    }
  };
  JspbBinaryEncoder = class {
    constructor() {
      this.JSC$20729_buffer_ = [];
    }
    length() {
      return this.JSC$20729_buffer_.length;
    }
    end() {
      var JSC$20729_buffer_ = this.JSC$20729_buffer_;
      this.JSC$20729_buffer_ = [];
      return JSC$20729_buffer_;
    }
  };
  JspbBinaryWriter = class {
    constructor() {
      this.blocks_ = [];
      this.totalLength_ = 0;
      this.encoder_ = new JspbBinaryEncoder();
    }
    writeUnknownFields(unknownFields) {
      appendWriterBlock(this, this.encoder_.end());
      for (let b = 0; b < unknownFields.length; b++)
        appendWriterBlock(this, getByteStringBytes(unknownFields[b]) || new Uint8Array(0));
    }
  };
  jspbMessageCodecToken = Y8();
  jspbBoolCodecToken = Y8();
  jspbStringCodecToken = Y8();
  jspbInt32CodecToken = Y8();
  jspbUint32CodecToken = Y8();
  jspbInt64CodecToken = Y8();
  jspbBytesCodecToken = Y8();
  jspbEnumCodecToken = Y8();
  JspbMessage = class {
    constructor(backingArray) {
      this.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows = normalizeJspbBackingArray(
        backingArray,
        undefined,
        undefined,
        2048
      );
    }
    toJSON() {
      return serializeJspbWithPivot(this);
    }
    serialize(a) {
      return JSON.stringify(serializeJspbWithPivot(this, a));
    }
    getExtension(extension) {
      var internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows =
          this.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
        fieldIndex = extension.fieldIndex,
        unknownFieldsKey = Ca(jspbUnknownFieldsKey);
      if (
        hasNativeSymbol &&
        unknownFieldsKey &&
        internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows[unknownFieldsKey]?.[fieldIndex] !=
          null
      ) {
        reportJspbIncident(jspbUnparsedExtIncidentKey, 3);
      }
      return extension.ctor
        ? extension.isRepeated
          ? extension.getExtensionFn(
              this,
              extension.ctor,
              extension.fieldIndex,
              4,
              extension.hasMessageId
            )
          : extension.getExtensionFn(
              this,
              extension.ctor,
              extension.fieldIndex,
              extension.hasMessageId
            )
        : extension.isRepeated
          ? extension.getExtensionFn(this, extension.fieldIndex, 4, extension.hasMessageId)
          : extension.getExtensionFn(
              this,
              extension.fieldIndex,
              extension.defaultValue,
              extension.hasMessageId
            );
    }
    clone() {
      var internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows =
          this.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
        arrayState = internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows[jspbArrayStateKey] | 0;
      return prepareJspbArrayForCow(
        this,
        internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
        arrayState
      )
        ? cloneJspbWithArray(this, internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows, true)
        : new this.constructor(
            cloneJspbArray(
              internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows,
              arrayState,
              false
            )
          );
    }
  };
  JspbMessage.prototype[jspbMessageMarkerKey] = JSPB_MESSAGE_MARKER;
  JspbMessage.prototype.toString = function () {
    return this.internalArrayDoNotAccessOrElseMightBeUndefinedWhoKnows.toString();
  };
  JspbBinaryCodec = class {
    constructor($$binaryReaderFn, $$binaryWriterFn, codecToken) {
      this.$$binaryReaderFn = $$binaryReaderFn;
      this.$$binaryWriterFn = $$binaryWriterFn;
      $$binaryReaderFn = Ca(jspbMessageCodecToken);
      this.$$isMsg = (!!$$binaryReaderFn && codecToken === $$binaryReaderFn) || false;
    }
  };
  jspbSubmessageFieldCodec = defineJspbMessageCodec(function (
    reader,
    backingArray,
    fieldNumber,
    messageCtor,
    readerFn
  ) {
    if (reader.nextWireType_ !== 2) return false;
    readJspbDelimitedMessage(
      reader,
      getMutableJspbSubmessageArray(backingArray, messageCtor, fieldNumber),
      readerFn
    );
    return true;
  }, writeJspbSubmessageField);
  jspbExtensionMessageCodec = defineJspbMessageCodec(function (
    reader,
    backingArray,
    fieldNumber,
    messageCtor,
    readerFn
  ) {
    if (reader.nextWireType_ !== 2) return false;
    readJspbDelimitedMessage(
      reader,
      getMutableJspbSubmessageArray(backingArray, messageCtor, fieldNumber),
      readerFn
    );
    return true;
  }, writeJspbSubmessageField);
  jspbWriterInfoSymbol = Symbol();
  jspbReaderInfoSymbol = Symbol();
  jspbReaderFnSymbol = Symbol();
  jspbWriterFnSymbol = Symbol();
  jspbUnknownReviverSymbol = Symbol();
  jspbMapFieldCodec = defineJspbMessageCodec(
    function (reader, backingArray, fieldNumber, messageCtor, readerFn) {
      if (reader.nextWireType_ !== 2) return false;
      reader = readJspbDelimitedMessage(
        reader,
        initJspbMessageArray([undefined, undefined], messageCtor),
        readerFn
      );
      reader = cloneArray(reader);
      messageCtor = backingArray[jspbArrayStateKey] | 0;
      readerFn = getJspbIndexPivot(messageCtor);
      if (messageCtor & 2) throw Error();
      var mapField = getJspbArrayField(backingArray, fieldNumber, readerFn);
      if (mapField instanceof JspbMap) {
        if ((mapField.arrayState & 2) != 0) {
          mapField = mapField.toArrayInternalUnsorted();
          mapField.push(reader);
          setJspbArrayField(backingArray, messageCtor, fieldNumber, mapField, readerFn);
        } else mapField.setWireEntry(reader);
      } else if (Array.isArray(mapField)) {
        var mapArrayState = mapField[jspbArrayStateKey] | 0;
        if (!(mapArrayState & 8192)) {
          setJspbArrayState(mapField, (mapArrayState |= 8192));
        }
        if (mapArrayState & 2) {
          mapField = cloneJspbMapArray(mapField);
          setJspbArrayField(backingArray, messageCtor, fieldNumber, mapField, readerFn);
        }
        mapField.push(reader);
      } else
        setJspbArrayField(
          backingArray,
          messageCtor,
          fieldNumber,
          markJspbMapArray([reader]),
          readerFn
        );
      return true;
    },
    function (writer, value, fieldNumber, messageCtor, writerFn) {
      if (value instanceof JspbMap)
        value.forEach((item, index) => {
          writeJspbSubmessage(
            writer,
            fieldNumber,
            initJspbMessageArray([index, item], messageCtor),
            writerFn
          );
        });
      else if (Array.isArray(value)) {
        for (let g = 0; g < value.length; g++) {
          let entry = value[g];
          if (Array.isArray(entry)) {
            writeJspbSubmessage(
              writer,
              fieldNumber,
              initJspbMessageArray(entry, messageCtor),
              writerFn
            );
          }
        }
        markJspbMapArray(value);
      }
    }
  );
  jspbInt32FieldCodec = createJspbFieldCodec(
    function (reader, backingArray, fieldNumber) {
      if (reader.nextWireType_ !== 0) return false;
      setJspbArrayField2(backingArray, fieldNumber, readSignedVarint32(reader.decoder_));
      return true;
    },
    writeJspbInt32Field,
    jspbInt32CodecToken
  );
  jspbBoolFieldCodec = createJspbFieldCodec(
    function (reader, backingArray, fieldNumber) {
      if (reader.nextWireType_ !== 0) return false;
      setJspbArrayField2(backingArray, fieldNumber, readJspbVarintBool(reader.decoder_));
      return true;
    },
    function (writer, value, fieldNumber) {
      value = coerceJspbBoolean(value);
      if (value != null) {
        writeUnsignedVarint32(writer.encoder_, fieldNumber * 8 + 0);
        writer.encoder_.JSC$20729_buffer_.push(value ? 1 : 0);
      }
    },
    jspbBoolCodecToken
  );
  jspbStringFieldCodec = createJspbFieldCodec(
    function (reader, backingArray, fieldNumber) {
      if (reader.nextWireType_ !== 2) return false;
      setJspbArrayField2(backingArray, fieldNumber, readJspbString(reader));
      return true;
    },
    writeJspbStringField,
    jspbStringCodecToken
  );
  jspbNonEmptyStringCodec = createJspbFieldCodec(
    function (reader, backingArray, fieldNumber) {
      if (reader.nextWireType_ !== 2) return false;
      reader = readJspbString(reader);
      setJspbArrayField2(backingArray, fieldNumber, reader === "" ? undefined : reader);
      return true;
    },
    writeJspbStringField,
    jspbStringCodecToken
  );
  jspbOneofMessageCodec = defineJspbMessageCodec(function (
    reader,
    backingArray,
    fieldNumber,
    messageCtor,
    readerFn,
    oneofFields
  ) {
    if (reader.nextWireType_ !== 2) return false;
    var arrayState = backingArray[jspbArrayStateKey] | 0;
    setJspbOneofCase(
      backingArray,
      arrayState,
      oneofFields,
      fieldNumber,
      getJspbIndexPivot(arrayState)
    );
    backingArray = getMutableJspbSubmessageArray(backingArray, messageCtor, fieldNumber);
    readJspbDelimitedMessage(reader, backingArray, readerFn);
    return true;
  }, writeJspbMessageField);
  jspbBytesFieldCodec = createJspbFieldCodec(
    function (reader, backingArray, fieldNumber) {
      if (reader.nextWireType_ !== 2) return false;
      setJspbArrayField2(backingArray, fieldNumber, readJspbBytes(reader));
      return true;
    },
    writeJspbBytesField,
    jspbBytesCodecToken
  );
  jspbUint32FieldCodec = createJspbFieldCodec(
    function (reader, backingArray, fieldNumber) {
      if (reader.nextWireType_ !== 0) return false;
      setJspbArrayField2(backingArray, fieldNumber, readSignedVarint32(reader.decoder_) >>> 0);
      return true;
    },
    function (writer, value, fieldNumber) {
      value = parseJspbUint32(value);
      if (value != null && value != null) {
        writeUnsignedVarint32(writer.encoder_, fieldNumber * 8 + 0);
        writeUnsignedVarint32(writer.encoder_, value);
      }
    },
    jspbUint32CodecToken
  );
  JSPB_STRING_MAP_FORMAT = [true, jspbStringFieldCodec, jspbStringFieldCodec];
  MuxStreamStatus = class extends JspbMessage {
    getCode() {
      return getJspbIntField(this, 1) ?? 0;
    }
    getMessage() {
      return getStringFieldWithDefault(this, 2);
    }
  };
  MuxStreamData = class extends JspbMessage {
    getData() {
      return getStringFieldWithDefault(this, 1);
    }
    setData(data) {
      return setStringField(this, 1, data);
    }
  };
  MuxStreamHeaders = class extends JspbMessage {
    getStatus() {
      return getJspbWrapperField(this, MuxStreamStatus, 3);
    }
  };
  MuxStopStream = class extends JspbMessage {
    setError(error) {
      return setJspbField(this, 1, error == null ? error : assertJspbEnum(error));
    }
    clearError() {
      return setJspbField(this, 1);
    }
    hasError() {
      return coerceJspbInt32(getJspbField(this, 1)) != null;
    }
  };
  MuxStreamFrame = class extends JspbMessage {
    getData() {
      return getJspbWrapperField(this, MuxStreamData, 4);
    }
    setData(data) {
      return setWrapperField(this, 4, data);
    }
    getIdentifier() {
      return getJspbIntField(this, 6) ?? 0;
    }
  };
  muxStreamFrameBinarySchema = [
    0,
    1,
    jspbBoolFieldCodec,
    [
      0,
      jspbStringFieldCodec,
      1,
      [
        0,
        createJspbFieldCodec(
          function (reader, backingArray, fieldNumber) {
            if (reader.nextWireType_ !== 0) return false;
            reader = readSignedVarint32(reader.decoder_);
            setJspbArrayField2(backingArray, fieldNumber, reader === 0 ? undefined : reader);
            return true;
          },
          writeJspbInt32Field,
          jspbInt32CodecToken
        ),
        jspbNonEmptyStringCodec,
        (function (readerFn, writerFn, codecToken = jspbMessageCodecToken) {
          return new JspbBinaryCodec(readerFn, writerFn, codecToken);
        })(
          function (reader, backingArray, fieldNumber, messageCtor, readerFn) {
            if (reader.nextWireType_ !== 2) return false;
            messageCtor = initJspbMessageArray(undefined, messageCtor);
            var arrayState = backingArray[jspbArrayStateKey] | 0;
            if (arrayState & 2) throw Error();
            var jspbIndexPivot = getJspbIndexPivot(arrayState),
              repeatedArray = getJspbRepeatedArray(backingArray, fieldNumber, jspbIndexPivot),
              repeatedState =
                repeatedArray === jspbEmptyArray ? 7 : repeatedArray[jspbArrayStateKey] | 0,
              nextState = inheritJspbRepeatedState(repeatedState, arrayState);
            if (2 & nextState || isJspbArrayImmutable(nextState) || 16 & nextState) {
              if (!(nextState === repeatedState || isJspbArrayImmutable(nextState)))
                setJspbArrayState(repeatedArray, nextState);
              repeatedArray = cloneArray(repeatedArray);
              repeatedState = 0;
              nextState = propagateJspbMutability(nextState, arrayState);
              setJspbArrayField(
                backingArray,
                arrayState,
                fieldNumber,
                repeatedArray,
                jspbIndexPivot
              );
            }
            nextState &= -13;
            if (nextState !== repeatedState) {
              setJspbArrayState(repeatedArray, nextState);
            }
            repeatedArray.push(messageCtor);
            readJspbDelimitedMessage(reader, messageCtor, readerFn);
            return true;
          },
          function (writer, values, fieldNumber, messageCtor, writerFn) {
            if (Array.isArray(values)) {
              for (let g = 0; g < values.length; g++)
                writeJspbMessageField(writer, values[g], fieldNumber, messageCtor, writerFn);
              writer = values[jspbArrayStateKey] | 0;
              if (!(writer & 1)) {
                setJspbArrayState(values, writer | 1);
              }
            }
          }
        ),
        [
          0,
          jspbNonEmptyStringCodec,
          createJspbFieldCodec(
            function (reader, backingArray, fieldNumber) {
              if (reader.nextWireType_ !== 2) return false;
              reader = readJspbBytes(reader);
              setJspbArrayField2(
                backingArray,
                fieldNumber,
                reader === emptyByteString() ? undefined : reader
              );
              return true;
            },
            function (writer, value, fieldNumber) {
              if (value != null) {
                if (value instanceof JspbMessage) {
                  let serializeBinaryFnForAnyProto_ = value.serializeBinaryFnForAnyProto_;
                  if (serializeBinaryFnForAnyProto_) {
                    value = serializeBinaryFnForAnyProto_(value);
                    if (value != null) {
                      writeJspbBytes(writer, fieldNumber, toJspbByteBuffer(value, true).buffer);
                    }
                  } else {
                    reportJspbIncident(jspbBinaryErrorKey, 3);
                  }
                  return;
                }
                if (Array.isArray(value)) {
                  reportJspbIncident(jspbBinaryErrorKey, 3);
                  return;
                }
              }
              writeJspbBytesField(writer, value, fieldNumber);
            },
            jspbBytesCodecToken
          ),
        ],
      ],
      jspbStringFieldCodec,
      jspbBoolFieldCodec,
    ],
    [0, jspbStringFieldCodec, jspbBytesFieldCodec],
    [
      0,
      createJspbFieldCodec(
        function (reader, backingArray, fieldNumber) {
          if (reader.nextWireType_ !== 0) return false;
          setJspbArrayField2(backingArray, fieldNumber, readSignedVarint32(reader.decoder_));
          return true;
        },
        function (writer, value, fieldNumber) {
          value = parseJspbInt32(value);
          if (value != null) {
            value = parseInt(value, 10);
            writeUnsignedVarint32(writer.encoder_, fieldNumber * 8 + 0);
            writeSignedVarint32(writer.encoder_, value);
          }
        },
        jspbEnumCodecToken
      ),
      jspbStringFieldCodec,
    ],
    jspbInt32FieldCodec,
  ];
  deserializeMuxStreamFrame = createJspbBinaryDeserializer(
    MuxStreamFrame,
    muxStreamFrameBinarySchema
  );
  serializeMuxStreamFrame = createJspbBinarySerializer(muxStreamFrameBinarySchema);
  TlpAckMessage = class extends JspbMessage {};
  TlpSegmentData = class extends JspbMessage {};
  TlpFinMessage = class extends JspbMessage {};
  TlpEndpoint = class extends JspbMessage {};
  TlpRoutingHeader = class extends JspbMessage {
    getSource() {
      return getJspbWrapperField(this, TlpEndpoint, 1);
    }
  };
  TlpSynMessage = class extends JspbMessage {};
  TlpSegment = class extends JspbMessage {
    getData() {
      return getJspbWrapperField(this, TlpSegmentData, 5);
    }
    setData(data) {
      return setWrapperField(this, 5, data);
    }
  };
  SEGMENT_FLAG_ONEOF_FIELDS = [3, 4];
  tlpSegmentBinarySchema = [
    0,
    SEGMENT_FLAG_ONEOF_FIELDS,
    jspbUint32FieldCodec,
    [0, jspbUint32FieldCodec],
    jspbOneofMessageCodec,
    [0],
    jspbOneofMessageCodec,
    [0],
    [0, jspbStringFieldCodec, jspbBytesFieldCodec],
    [
      0,
      [
        0,
        createJspbFieldCodec(
          function (reader, backingArray, fieldNumber) {
            if (reader.nextWireType_ !== 0) backingArray = false;
            else {
              {
                var decoder = reader.decoder_;
                let currentByte,
                  lowBits = 0,
                  shift = (reader = 0),
                  bytes_ = decoder.bytes_,
                  cursor = decoder.cursor_;
                do {
                  currentByte = bytes_[cursor++];
                  lowBits |= (currentByte & 127) << shift;
                  shift += 7;
                } while (shift < 32 && currentByte & 128);
                if (shift > 32)
                  for (
                    reader |= (currentByte & 127) >> 4, shift = 3;
                    shift < 32 && currentByte & 128;
                    shift += 7
                  ) {
                    currentByte = bytes_[cursor++];
                    reader |= (currentByte & 127) << shift;
                  }
                setDecoderCursor(decoder, cursor);
                if (currentByte & 128) throw Error();
                decoder = lowBits >>> 0;
                reader >>>= 0;
                reader = supportsBigInt()
                  ? toJspbInt64(
                      BigInt.asIntN(
                        64,
                        (BigInt.asUintN(32, BigInt(reader)) << BigInt(32)) +
                          BigInt.asUintN(32, BigInt(decoder))
                      )
                    )
                  : toJspbInt64(joinInt64(decoder, reader));
              }
              setJspbArrayField2(backingArray, fieldNumber, reader);
              backingArray = true;
            }
            return backingArray;
          },
          function (writer, value, fieldNumber) {
            value = normalizeJspbInt64(value);
            if (value != null && value != null)
              switch ((writeUnsignedVarint32(writer.encoder_, fieldNumber * 8 + 0), typeof value)) {
                case "number":
                  writer = writer.encoder_;
                  splitSignedInt64(value);
                  writeSplitVarint64(writer, split64Low, split64High);
                  break;
                case "bigint":
                  if (typeof BigInt64Array !== "undefined") {
                    if (!bigInt64Array) {
                      bigInt64Array = new BigInt64Array(1);
                      uint32Array2 = new Uint32Array(bigInt64Array.buffer);
                      bigInt64Array[0] = BigInt(1);
                      IS_LITTLE_ENDIAN = uint32Array2[0] === 1;
                    }
                    bigInt64Array[0] = value;
                    fieldNumber = IS_LITTLE_ENDIAN ? 0 : 1;
                    fieldNumber = new JspbUInt64(
                      uint32Array2[fieldNumber],
                      uint32Array2[1 - fieldNumber]
                    );
                  } else {
                    if (!BIGINT_32) {
                      BIGINT_MIN_SAFE_INT = BigInt(Number.MIN_SAFE_INTEGER);
                      BIGINT_MAX_SAFE_INT = BigInt(Number.MAX_SAFE_INTEGER);
                      BIGINT_UINT32_MASK = BigInt(4294967295);
                      BIGINT_32 = BigInt(32);
                    }
                    if (value >= BIGINT_MIN_SAFE_INT && value <= BIGINT_MAX_SAFE_INT) {
                      fieldNumber = Number(value);
                      fieldNumber = new JspbUInt64(
                        fieldNumber & 4294967295,
                        Math.floor(fieldNumber / 4294967296)
                      );
                    } else {
                      fieldNumber = BigInt.asUintN(64, value);
                      fieldNumber = new JspbUInt64(
                        Number(fieldNumber & BIGINT_UINT32_MASK),
                        Number(fieldNumber >> BIGINT_32)
                      );
                    }
                  }
                  writeSplitVarint64(writer.encoder_, fieldNumber.lo, fieldNumber.hi);
                  break;
                default:
                  if (value) {
                    if (/^-?\d+$/.test(value)) {
                      splitDecimalInt64(value);
                      fieldNumber = new JspbUInt64(split64Low, split64High);
                    } else fieldNumber = null;
                  } else fieldNumber = cachedZeroJspbUInt64 ||= new JspbUInt64(0, 0);
                  writeSplitVarint64(writer.encoder_, fieldNumber.lo, fieldNumber.hi);
              }
          },
          jspbInt64CodecToken
        ),
        jspbStringFieldCodec,
      ],
      -1,
    ],
  ];
  deserializeTlpSegment = createJspbBinaryDeserializer(TlpSegment, tlpSegmentBinarySchema);
  serializeTlpSegment = createJspbBinarySerializer(tlpSegmentBinarySchema);
  PortChannelMessage = class PortChannelMessageImpl {
    constructor(data, channel) {
      this.data = data;
      this.channel = channel;
    }
    reply(message, b, transferables) {
      this.channel.send(message, b, transferables);
    }
  };
  MessagePortChannel = class MessagePortChannelImpl {
    constructor(port_) {
      this.port_ = port_;
    }
    send(message, b, transferables = []) {
      b = createMessageChannel(b);
      this.port_.postMessage(message, [b.port2].concat(transferables));
    }
  };
  connectMessageChannel = ({
    destination: destination,
    origin: origin,
    token: token,
    channelName = "ZNWN1d",
    onMessage: onMessage,
  }) => {
    if (origin === "*") throw Error("Sending to wildcard origin not allowed.");
    var messageChannel = createMessageChannel(onMessage);
    destination.postMessage(
      token
        ? {
            n: channelName,
            t: token,
          }
        : channelName,
      origin,
      [messageChannel.port2]
    );
    return createPortChannel(messageChannel.port1, onMessage);
  };
  parsePdfViewerScriptProto = (function (messageCtor) {
    return (json) => {
      json = JSON.parse(json);
      if (!Array.isArray(json))
        throw Error("Expected jspb data to be an array, got " + googTypeOf(json) + ": " + json);
      markJspbArrayImmutable(json);
      return new messageCtor(json);
    };
  })(class extends JspbMessage {});
  cachedPdfViewerScriptProto = null;
  ENABLE_SHADOW_DOM_SYMBOL = Symbol("ENABLE_SHADOW_DOM");
  CUSTOM_SALT_SYMBOL = Symbol("customSalt");
  PDF_WITH_DOWNLOAD_FALLBACK_SYMBOL = Symbol("pdfWithDownloadFallback");
  CONNECTION_ALLOWLIST_SYMBOL = Symbol("CONNECTION_ALLOWLIST_SYMBOL");
  SHIM_DOMAIN_SYMBOL = Symbol("SHIM_DOMAIN_SYMBOL");
  SCF_PRODUCT_ID_REGEX = /^[a-z0-9-_]{6,30}$/;
  SCF_SHIM_DOMAIN_REGEX = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/;
  SCF_INVALID_PRODUCT_ID_MSG = `productID must match the expression: ${SCF_PRODUCT_ID_REGEX}`;
  SCF_INVALID_SHIM_DOMAIN_MSG = `shimDomain must match the expression: ${SCF_SHIM_DOMAIN_REGEX}`;
  SCF_REPORTING_CONFIG = {
    REPORTING_ENABLED: true,
    REPORTING_URL_PREFIX: "https://csp.withgoogle.com/csp/lcreport/",
    SCF_REPORTING_PRODUCTION_ID: "scf-rendered-content",
    SCF_REPORTING_TEST_ID: "scf-rendered-content-test",
    PRODUCT_IDS_ALLOWLIST: ["looker-studio", "careerscms", "translate-web", "notebooklm-apps"],
    TEST_PRODUCT_IDS: ["scf-demo", "test-product"],
    CRASH_SAMPLE_RATE: 1,
    HEARTBEAT_SAMPLE_RATE: 0.01,
    ENABLE_COLLECTING_NETWORK_INFO: false,
  };
  scfReportHooks = {};
  googInherits(ClosureSha2, ClosureCryptHash);
  SHA256_ZERO_PAD_63 = [];
  for (let a = 0; a < 63; a++) SHA256_ZERO_PAD_63[a] = 0;
  SHA256_PADDING_BLOCK = [].concat(128, SHA256_ZERO_PAD_63);
  ClosureSha2.prototype.reset = function () {
    this.total_ = this.inChunk_ = 0;
    if (googGlobal.Int32Array) var hash_ = new Int32Array(this.initHashBlocks_);
    else {
      {
        hash_ = this.initHashBlocks_;
        let length = hash_.length;
        if (length > 0) {
          let hashCopy = Array(length);
          for (let d = 0; d < length; d++) hashCopy[d] = hash_[d];
          hash_ = hashCopy;
        } else hash_ = [];
      }
    }
    this.hash_ = hash_;
  };
  ClosureSha2.prototype.update = function (message, total_) {
    if (total_ === undefined) {
      total_ = message.length;
    }
    var index = 0,
      inChunk_ = this.inChunk_;
    if (typeof message === "string")
      for (; index < total_;) {
        this.chunk_[inChunk_++] = message.charCodeAt(index++);
        if (inChunk_ == this.blockSize) {
          computeSha2Chunk(this);
          inChunk_ = 0;
        }
      }
    else {
      var f = googTypeOf(message);
      if (f == "array" || (f == "object" && typeof message.length == "number"))
        for (; index < total_;) {
          f = message[index++];
          if (!("number" == typeof f && 0 <= f && 255 >= f && f == (f | 0)))
            throw Error("message must be a byte array");
          this.chunk_[inChunk_++] = f;
          if (inChunk_ == this.blockSize) {
            computeSha2Chunk(this);
            inChunk_ = 0;
          }
        }
      else throw Error("message must be string or array");
    }
    this.inChunk_ = inChunk_;
    this.total_ += total_;
  };
  ClosureSha2.prototype.digest = function () {
    var digest = [],
      b = this.total_ * 8;
    if (this.inChunk_ < 56) {
      this.update(SHA256_PADDING_BLOCK, 56 - this.inChunk_);
    } else {
      this.update(SHA256_PADDING_BLOCK, this.blockSize - (this.inChunk_ - 56));
    }
    for (var index = 63; index >= 56; index--) {
      this.chunk_[index] = b & 255;
      b /= 256;
    }
    computeSha2Chunk(this);
    b = 0;
    for (index = 0; index < this.numHashBlocks_; index++)
      for (let bitShift = 24; bitShift >= 0; bitShift -= 8)
        digest[b++] = (this.hash_[index] >> bitShift) & 255;
    return digest;
  };
  SHA256_ROUND_CONSTANTS_ARR = [
    1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221,
    3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580,
    3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986,
    2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895,
    666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037,
    2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344,
    430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779,
    1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298,
  ];
  googInherits(ClosureSha256, ClosureSha2);
  SHA256_INIT_HASH_BLOCKS = [
    1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225,
  ];
  scfHashTextEncoder = window.TextEncoder ? new TextEncoder() : undefined;
  scfHashDelimiterBuffer = scfHashTextEncoder
    ? scfHashTextEncoder.encode("$@#|").buffer
    : undefined;
  DEFAULT_SCF_SANDBOX_FLAGS = ["allow-same-origin", "allow-scripts", "allow-forms", "allow-popups"];
  scfRenderTextEncoder = window.TextEncoder ? new TextEncoder() : undefined;
  safeContentFrameConfig = {};
  SafeContentFrame = class {
    constructor(productID, shimOptions) {
      this.productID = productID;
      this.shimOptions = shimOptions;
      this.renderCalled = false;
      this.shimIframe = document.createElement("iframe");
      if (!SCF_PRODUCT_ID_REGEX.test(productID)) throw Error(SCF_INVALID_PRODUCT_ID_MSG);
      productID = shimOptions?.shimDomain?.[SHIM_DOMAIN_SYMBOL];
      if (productID !== undefined && !SCF_SHIM_DOMAIN_REGEX.test(productID))
        throw Error(SCF_INVALID_SHIM_DOMAIN_MSG);
      if (!isNonNullScfOrigin()) throw Error("SafeContentFrame only works in non-null origins");
      if (safeContentFrameConfig.shimBlobUrlFactory !== undefined) {
        this.shimBlobUrlFactory = safeContentFrameConfig.shimBlobUrlFactory;
      }
      this.attachedPromise = new Promise((resolve) => {
        this.shimIframe.addEventListener(
          "load",
          () => {
            resolve();
          },
          {
            once: true,
          }
        );
        this.shimIframe.addEventListener(
          "error",
          () => {
            resolve();
          },
          {
            once: true,
          }
        );
      });
    }
    async renderRaw(content, mimeType, c) {
      return renderX(this, content, mimeType, c);
    }
    async renderPdf(content, b) {
      return this.renderRaw(content, "application/pdf", b);
    }
    async renderHtml(html, b, c) {
      return renderX(this, html, "text/html; charset=utf-8", b, {
        ...c,
      });
    }
    async renderSvg(svg, b) {
      return this.renderRaw(svg, "image/svg+xml; charset=utf8", b);
    }
  };
  SafeContentFrame.prototype.renderSvg = SafeContentFrame.prototype.renderSvg;
  SafeContentFrame.prototype.renderHtml = SafeContentFrame.prototype.renderHtml;
  SafeContentFrame.prototype.renderPdf = SafeContentFrame.prototype.renderPdf;
  SafeContentFrame.prototype.renderRaw = SafeContentFrame.prototype.renderRaw;
  GoogDisposable.prototype.disposed_ = false;
  GoogDisposable.prototype.isDisposed = function () {
    return this.disposed_;
  };
  GoogDisposable.prototype.dispose = function () {
    if (!this.disposed_) {
      this.disposed_ = true;
      this.disposeInternal();
    }
  };
  GoogDisposable.prototype[Symbol.dispose] = function () {
    this.dispose();
  };
  GoogDisposable.prototype.disposeInternal = function () {
    if (this.onDisposeCallbacks_)
      for (; this.onDisposeCallbacks_.length;) this.onDisposeCallbacks_.shift()();
  };
  EventId.prototype.toString = function () {
    return this.id;
  };
  ClosureEvent.prototype.stopPropagation = function () {
    this.propagationStopped_ = true;
  };
  ClosureEvent.prototype.preventDefault = function () {
    this.defaultPrevented = true;
  };
  googInherits(BrowserEvent, ClosureEvent);
  BrowserEvent.prototype.init = function (event_, relatedTarget) {
    var type = (this.type = event_.type),
      touch =
        event_.changedTouches && event_.changedTouches.length ? event_.changedTouches[0] : null;
    this.target = event_.target || event_.srcElement;
    this.currentTarget = relatedTarget;
    relatedTarget = event_.relatedTarget;
    if (!relatedTarget) {
      if (type == "mouseover") {
        relatedTarget = event_.fromElement;
      } else {
        if (type == "mouseout") {
          relatedTarget = event_.toElement;
        }
      }
    }
    this.relatedTarget = relatedTarget;
    if (touch) {
      this.clientX = touch.clientX !== undefined ? touch.clientX : touch.pageX;
      this.clientY = touch.clientY !== undefined ? touch.clientY : touch.pageY;
      this.screenX = touch.screenX || 0;
      this.screenY = touch.screenY || 0;
    } else {
      this.offsetX = WEBKIT || event_.offsetX !== undefined ? event_.offsetX : event_.layerX;
      this.offsetY = WEBKIT || event_.offsetY !== undefined ? event_.offsetY : event_.layerY;
      this.clientX = event_.clientX !== undefined ? event_.clientX : event_.pageX;
      this.clientY = event_.clientY !== undefined ? event_.clientY : event_.pageY;
      this.screenX = event_.screenX || 0;
      this.screenY = event_.screenY || 0;
    }
    this.button = event_.button;
    this.keyCode = event_.keyCode || 0;
    this.key = event_.key || "";
    this.charCode = event_.charCode || (type == "keypress" ? event_.keyCode : 0);
    this.ctrlKey = event_.ctrlKey;
    this.altKey = event_.altKey;
    this.shiftKey = event_.shiftKey;
    this.metaKey = event_.metaKey;
    this.pointerId = event_.pointerId || 0;
    this.pointerType = event_.pointerType;
    this.state = event_.state;
    this.timeStamp = event_.timeStamp;
    this.event_ = event_;
    if (event_.defaultPrevented) {
      BrowserEvent.superClass_.preventDefault.call(this);
    }
  };
  BrowserEvent.prototype.stopPropagation = function () {
    BrowserEvent.superClass_.stopPropagation.call(this);
    if (this.event_.stopPropagation) {
      this.event_.stopPropagation();
    } else {
      this.event_.cancelBubble = true;
    }
  };
  BrowserEvent.prototype.preventDefault = function () {
    BrowserEvent.superClass_.preventDefault.call(this);
    var event_ = this.event_;
    if (event_.preventDefault) {
      event_.preventDefault();
    } else {
      event_.returnValue = false;
    }
  };
  PASSIVE_EVENTS = (function () {
    if (!googGlobal.addEventListener || !Object.defineProperty) return false;
    var passiveSupported = false,
      options = Object.defineProperty({}, "passive", {
        get: function () {
          passiveSupported = true;
        },
      });
    try {
      let listener = () => {};
      googGlobal.addEventListener("test", listener, options);
      googGlobal.removeEventListener("test", listener, options);
    } catch (error) {}
    return passiveSupported;
  })();
  CLOSURE_LISTENABLE_PROP_ = "closure_listenable_" + ((Math.random() * 1e6) | 0);
  listenerKeyCounter_ = 0;
  PROTOTYPE_FIELDS_ =
    "constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(
      " "
    );
  ListenerMap.prototype.add = function (type, listener, callOnce, capture, handler) {
    var typeKey = type.toString();
    type = this.listeners[typeKey];
    if (!type) {
      type = this.listeners[typeKey] = [];
      this.typeCount_++;
    }
    var listenerIndex = findListenerIndex(type, listener, capture, handler);
    if (listenerIndex > -1) {
      listener = type[listenerIndex];
      if (!callOnce) {
        listener.callOnce = false;
      }
    } else {
      listener = new ClosureEventListener(listener, this.src, typeKey, !!capture, handler);
      listener.callOnce = callOnce;
      type.push(listener);
    }
    return listener;
  };
  ListenerMap.prototype.remove = function (type, listener, capture, handler) {
    type = type.toString();
    if (!(type in this.listeners)) return false;
    var listeners = this.listeners[type];
    listener = findListenerIndex(listeners, listener, capture, handler);
    return listener > -1
      ? (markAsRemoved(listeners[listener]),
        Array.prototype.splice.call(listeners, listener, 1),
        listeners.length == 0 && (delete this.listeners[type], this.typeCount_--),
        true)
      : false;
  };
  ListenerMap.prototype.removeAll = function (type) {
    type = type && type.toString();
    var removedCount = 0;
    for (let typeKey in this.listeners)
      if (!type || typeKey == type) {
        let listeners = this.listeners[typeKey];
        for (let index = 0; index < listeners.length; index++) {
          ++removedCount;
          markAsRemoved(listeners[index]);
        }
        delete this.listeners[typeKey];
        this.typeCount_--;
      }
    return removedCount;
  };
  ListenerMap.prototype.getListeners = function (type, capture) {
    type = this.listeners[type.toString()];
    var result = [];
    if (type)
      for (let index = 0; index < type.length; ++index) {
        let listener = type[index];
        if (listener.capture == capture) {
          result.push(listener);
        }
      }
    return result;
  };
  LISTENER_MAP_PROP_ = "closure_lm_" + ((Math.random() * 1e6) | 0);
  onStringMap_ = {};
  listenerCountEstimate_ = 0;
  handleEventWrapperKey = "__closure_events_fn_" + ((Math.random() * 1e9) >>> 0);
  googInherits(ClosureEventTarget, GoogDisposable);
  ClosureEventTarget.prototype[CLOSURE_LISTENABLE_PROP_] = true;
  __S.ma = ClosureEventTarget.prototype;
  __S.ma.addEventListener = function (type, listener, capture, handler) {
    googEventsListen(this, type, listener, capture, handler);
  };
  __S.ma.removeEventListener = function (type, listener, capture, handler) {
    googEventsUnlisten(this, type, listener, capture, handler);
  };
  __S.ma.dispatchEvent = function (event) {
    var ancestors,
      currentTarget = this.parentEventTarget_;
    if (currentTarget)
      for (ancestors = []; currentTarget; currentTarget = currentTarget.parentEventTarget_)
        ancestors.push(currentTarget);
    currentTarget = this.actualEventTarget_;
    var type = event.type || event;
    if (typeof event === "string") event = new ClosureEvent(event, currentTarget);
    else if (event instanceof ClosureEvent) event.target = event.target || currentTarget;
    else {
      var f = event;
      event = new ClosureEvent(type, currentTarget);
      googObjectExtend(event, f);
    }
    f = true;
    var index;
    if (ancestors)
      for (index = ancestors.length - 1; !event.propagationStopped_ && index >= 0; index--) {
        var target = (event.currentTarget = ancestors[index]);
        f = dispatchListeners(target, type, true, event) && f;
      }
    if (!event.propagationStopped_) {
      target = event.currentTarget = currentTarget;
      f = dispatchListeners(target, type, true, event) && f;
      if (!event.propagationStopped_) {
        f = dispatchListeners(target, type, false, event) && f;
      }
    }
    if (ancestors)
      for (index = 0; !event.propagationStopped_ && index < ancestors.length; index++) {
        target = event.currentTarget = ancestors[index];
        f = dispatchListeners(target, type, false, event) && f;
      }
    return f;
  };
  __S.ma.disposeInternal = function () {
    ClosureEventTarget.superClass_.disposeInternal.call(this);
    if (this.eventTargetListeners_) {
      this.eventTargetListeners_.removeAll(undefined);
    }
    this.parentEventTarget_ = null;
  };
  __S.ma.listen = function (type, listener, capture, handler) {
    return this.eventTargetListeners_.add(String(type), listener, false, capture, handler);
  };
  __S.ma.getListeners = function (type, capture) {
    return this.eventTargetListeners_.getListeners(String(type), capture);
  };
  NativeTransportBase = class extends ClosureEventTarget {};
  ChannelMessageEvent = class extends ClosureEvent {
    constructor(data) {
      super(CHANNEL_MESSAGE_EVENT_ID);
      this.data = data;
    }
  };
  CHANNEL_MESSAGE_EVENT_ID = new EventId("a");
  PortNativeTransport = class PortNativeTransportImpl extends NativeTransportBase {
    constructor(channelName, channel) {
      super();
      this.channelName = channelName;
      this.channel = channel;
    }
    send(message) {
      this.channel.send(message);
    }
  };
  XChannelNativeTransport = class extends PortNativeTransport {
    constructor(channelName, destination, origin) {
      super(
        channelName,
        connectMessageChannel({
          channelName: channelName,
          destination: destination,
          origin: origin,
          onMessage: (event) => {
            this.dispatchEvent(new ChannelMessageEvent(event.data));
          },
        })
      );
    }
  };
  TlpReceivedSegment = class extends JspbMessage {
    getData() {
      return getStringFieldWithDefault(this, 2);
    }
    setData(data) {
      return setStringField(this, 2, data);
    }
  };
  TlpSocketSnapshot = class extends JspbMessage {};
  StructNode.prototype.getKey = function () {
    return this.JSC$20915_key_;
  };
  StructNode.prototype.getValue = function () {
    return this.JSC$20915_value_;
  };
  StructNode.prototype.clone = function () {
    return new StructNode(this.JSC$20915_key_, this.JSC$20915_value_);
  };
  Heap = class HeapImpl {
    constructor(source) {
      this.nodes_ = [];
      if (source)
        a: {
          if (source instanceof HeapImpl) {
            var keys = source.nodes_;
            var c = [],
              d = keys.length;
            for (var f = 0; f < d; f++) c.push(keys[f].getKey());
            keys = c;
            source = source.getValues();
            if (this.nodes_.length <= 0) {
              c = this.nodes_;
              for (d = 0; d < keys.length; d++) c.push(new StructNode(keys[d], source[d]));
              break a;
            }
          } else {
            keys = [];
            d = 0;
            for (f in source) keys[d++] = f;
            d = [];
            f = 0;
            for (c in source) d[f++] = source[c];
            source = d;
          }
          for (c = 0; c < keys.length; c++) this.insert(keys[c], source[c]);
        }
    }
    insert(key, value) {
      var c = this.nodes_;
      c.push(new StructNode(key, value));
      key = c.length - 1;
      value = this.nodes_;
      for (c = value[key]; key > 0;) {
        let parentIndex = (key - 1) >> 1;
        if (value[parentIndex].getKey() > c.getKey()) {
          value[key] = value[parentIndex];
          key = parentIndex;
        } else break;
      }
      value[key] = c;
    }
    remove() {
      var a = this.nodes_,
        b = a.length,
        rootNode = a[0];
      if (!(b <= 0)) {
        if (b == 1) a.length = 0;
        else {
          a[0] = a.pop();
          a = 0;
          b = this.nodes_;
          let length = b.length,
            node = b[a];
          for (; a < length >> 1;) {
            var childIndex = a * 2 + 1;
            let rightChildIndex = a * 2 + 2;
            childIndex =
              rightChildIndex < length && b[rightChildIndex].getKey() < b[childIndex].getKey()
                ? rightChildIndex
                : childIndex;
            if (b[childIndex].getKey() > node.getKey()) break;
            b[a] = b[childIndex];
            a = childIndex;
          }
          b[a] = node;
        }
        return rootNode.getValue();
      }
    }
    peek() {
      var nodes_ = this.nodes_;
      if (nodes_.length != 0) return nodes_[0].getValue();
    }
    getValues() {
      var nodes_ = this.nodes_,
        values = [],
        length = nodes_.length;
      for (let index = 0; index < length; index++) values.push(nodes_[index].getValue());
      return values;
    }
    clone() {
      return new HeapImpl(this);
    }
    isEmpty() {
      return this.nodes_.length === 0;
    }
    clear() {
      this.nodes_.length = 0;
    }
  };
  PriorityQueue = class PriorityQueueImpl extends Heap {
    enqueue(priority, value) {
      this.insert(priority, value);
    }
  };
  __S.ma = ClosureQueue.prototype;
  __S.ma.enqueue = function (item) {
    this.back_.push(item);
  };
  __S.ma.peek = function () {
    flipQueueBuffers(this);
    var front_ = this.front_;
    return front_[front_.length - 1];
  };
  __S.ma.isEmpty = function () {
    return this.front_.length === 0 && this.back_.length === 0;
  };
  __S.ma.clear = function () {
    this.front_ = [];
    this.back_ = [];
  };
  __S.ma.contains = function (item) {
    return arrayIndexOf(this.front_, item) >= 0 || arrayIndexOf(this.back_, item) >= 0;
  };
  __S.ma.remove = function (item) {
    {
      var b = this.front_;
      let index = arrayLastIndexOf(b, item);
      if (index >= 0) {
        Array.prototype.splice.call(b, index, 1);
        b = true;
      } else {
        b = false;
      }
    }
    return b || arrayRemove(this.back_, item);
  };
  __S.ma.getValues = function () {
    var values = [];
    for (var b = this.front_.length - 1; b >= 0; --b) values.push(this.front_[b]);
    b = this.back_.length;
    for (let index = 0; index < b; ++index) values.push(this.back_[index]);
    return values;
  };
  TlpSocketBase = class extends ClosureEventTarget {
    constructor() {
      super(...arguments);
      this.closeTimerId = null;
      this.JSC$20930_snapshotEnabled = false;
      this.sendQueueInternal = new ClosureQueue();
      this.receiveQueueInternal = new PriorityQueue();
      this.retransmitTimer = null;
      this.sendUnackedInternal = this.sendNextInternal = this.recvNextInternal = 0;
      this.unackedSegments = new Map();
    }
    get sendQueueLength() {
      var sendQueueInternal = this.sendQueueInternal;
      return sendQueueInternal.front_.length + sendQueueInternal.back_.length;
    }
    get receiveQueue() {
      return this.receiveQueueInternal;
    }
    get recvNext() {
      return this.recvNextInternal;
    }
    set recvNext(recvNextInternal) {
      this.recvNextInternal = recvNextInternal;
      emitSocketSnapshot(this);
    }
    get sendNext() {
      return this.sendNextInternal;
    }
    set sendNext(sendNextInternal) {
      this.sendNextInternal = sendNextInternal;
      emitSocketSnapshot(this);
    }
    get sendUnacked() {
      return this.sendUnackedInternal;
    }
    set sendUnacked(sendUnackedInternal) {
      this.sendUnackedInternal = sendUnackedInternal;
      emitSocketSnapshot(this);
    }
    setState() {
      emitSocketSnapshot(this);
    }
  };
  SocketDataEvent = class extends ClosureEvent {
    constructor(data) {
      super(SOCKET_DATA_EVENT_ID);
      this.data = data;
    }
  };
  SOCKET_DATA_EVENT_ID = new EventId("b");
  SocketClosedEvent = class extends ClosureEvent {
    constructor() {
      super(SOCKET_CLOSED_EVENT_ID);
    }
  };
  SOCKET_CLOSED_EVENT_ID = new EventId("c");
  SocketEstablishedEvent = class extends ClosureEvent {
    constructor() {
      super(SOCKET_ESTABLISHED_EVENT_ID);
    }
  };
  SOCKET_ESTABLISHED_EVENT_ID = new EventId("d");
  SocketSnapshotEvent = class extends ClosureEvent {
    constructor(snapshot) {
      super(SOCKET_SNAPSHOT_EVENT_ID);
      this.snapshot = snapshot;
    }
  };
  SOCKET_SNAPSHOT_EVENT_ID = new EventId("e");
  TlpTransportBase = class extends ClosureEventTarget {
    constructor() {
      super(...arguments);
    }
  };
  TransportDataEvent = class extends ClosureEvent {
    constructor(data) {
      super(TRANSPORT_DATA_EVENT_ID);
      this.data = data;
    }
  };
  TRANSPORT_DATA_EVENT_ID = new EventId("f");
  TransportSocketEvent = class extends ClosureEvent {
    constructor(socket) {
      super(TRANSPORT_SOCKET_EVENT_ID);
      this.socket = socket;
    }
  };
  TRANSPORT_SOCKET_EVENT_ID = new EventId("g");
  FallbackMessageSerializer = class {
    constructor(nativeSerializer, backupNativeSerializer) {
      this.nativeSerializer = nativeSerializer;
      this.backupNativeSerializer = backupNativeSerializer;
    }
    serializeMessage(message) {
      try {
        return this.nativeSerializer.serializeMessage(message);
      } catch (error) {
        return this.backupNativeSerializer.serializeMessage(message);
      }
    }
    deserializeMessage(data) {
      try {
        return this.nativeSerializer.deserializeMessage(data);
      } catch (error) {
        return this.backupNativeSerializer.deserializeMessage(data);
      }
    }
  };
  JspbJsonMessageSerializer = class {
    constructor(responseCtor) {
      this.responseCtor = responseCtor;
    }
    serializeMessage(message) {
      return message.serialize();
    }
    deserializeMessage(data) {
      return deserializeJspbJson(this.responseCtor, data);
    }
  };
  JspbBinaryMessageSerializer = class {
    constructor(JSC$20962_serializeBinary, deserializeBinary) {
      this.JSC$20962_serializeBinary = JSC$20962_serializeBinary;
      this.deserializeBinary = deserializeBinary;
    }
    serializeMessage(message) {
      return encodeByteArray(this.JSC$20962_serializeBinary(message));
    }
    deserializeMessage(data) {
      data = decodeStringToByteArray(data);
      return this.deserializeBinary(data);
    }
  };
  SerializerFactory = class {
    create(messageCtor, serializeBinary, deserializeBinary, options = {}) {
      var serializer = options.serializer;
      messageCtor = new JspbJsonMessageSerializer(messageCtor);
      serializeBinary = new JspbBinaryMessageSerializer(serializeBinary, deserializeBinary);
      switch (options.serializerType) {
        case 1:
          return new FallbackMessageSerializer(serializeBinary, messageCtor);
        case 0:
          return new FallbackMessageSerializer(messageCtor, serializeBinary);
        case 2:
          if (!serializer) throw Error("Serializer must be provided for CUSTOM serializer type");
          return new FallbackMessageSerializer(serializer, messageCtor);
        default:
          return new FallbackMessageSerializer(serializeBinary, messageCtor);
      }
    }
  };
  TlpPortRegistry = class {
    constructor() {
      this.usedPorts = new Set();
      this.logger = null;
    }
    release(port) {
      this.usedPorts.delete(port);
    }
  };
  RESERVED_TLP_PORTS = new Set([0]);
  MAX_LEASEABLE_TLP_PORTS = 1e5 - RESERVED_TLP_PORTS.size;
  TlpSocket = class extends TlpSocketBase {
    constructor(tlpTransport, port) {
      super();
      this.tlpTransport = tlpTransport;
      this.state = 1;
      this.closingCallbacks = [];
      this.hasInvokedOnClosingCallbacks = false;
      addOnDisposeCallback(this, () => {
        this.closingCallbacks = [];
      });
      addOnDisposeCallback(this, () => {});
      if (typeof port === "number") this.port = port;
      else {
        this.port = getJspbIntField(port, 1) ?? 0;
        this.state = coerceJspbInt32(getJspbField(port, 2)) ?? 0;
        this.recvNextInternal = getJspbIntField(port, 3) ?? 0;
        this.sendNextInternal = getJspbIntField(port, 4) ?? 0;
        this.sendUnackedInternal = getJspbIntField(port, 5) ?? 0;
        tlpTransport = getJspbRepeatedMessageField(port, TlpSegment, 6).map((item) => item.clone());
        for (let segment of tlpTransport) this.sendQueueInternal.enqueue(segment);
        for (let receivedSegment of getJspbRepeatedMessageField(port, TlpReceivedSegment, 7))
          this.receiveQueueInternal.enqueue(getJspbIntField(receivedSegment, 1) ?? 0, {
            segmentNumber: getJspbIntField(receivedSegment, 1) ?? 0,
            data: receivedSegment.getData(),
          });
      }
    }
    send(data) {
      this.tlpTransport.send(this, data);
    }
    close() {
      this.tlpTransport.close(this);
    }
    getState() {
      return this.state;
    }
    setState(state) {
      this.state = state;
      if (!this.hasInvokedOnClosingCallbacks && TLP_CLOSING_SOCKET_STATES.has(this.state)) {
        this.hasInvokedOnClosingCallbacks = true;
        let callbacks = [...this.closingCallbacks];
        for (let callback of callbacks) callback();
      }
      if (this.state === 1) {
        this.dispatchEvent(new SocketClosedEvent());
        this.dispose();
      } else {
        if (this.state === 5) {
          dispatchSocketEstablishedAsync(this);
        } else {
          if (this.state === 9) {
            this.close();
          }
        }
      }
      super.setState(state);
    }
  };
  TLP_CLOSING_SOCKET_STATES = new Set([6, 7, 10, 11, 8, 9, 1]);
  googInherits(EventHandler, GoogDisposable);
  eventHandlerTypeArray_ = [];
  EventHandler.prototype.listen = function (target, type, listener, capture) {
    if (!Array.isArray(type)) {
      if (type) {
        eventHandlerTypeArray_[0] = type.toString();
      }
      type = eventHandlerTypeArray_;
    }
    for (let index = 0; index < type.length; index++) {
      let listenerKey = googEventsListen(
        target,
        type[index],
        listener || this.handleEvent,
        capture || false,
        this.handler_ || this
      );
      if (!listenerKey) break;
      this.keys_[listenerKey.key] = listenerKey;
    }
    return this;
  };
  EventHandler.prototype.removeAll = function () {
    googObjectForEach(
      this.keys_,
      function (listenerKey, key) {
        if (this.keys_.hasOwnProperty(key)) {
          unlistenByKey(listenerKey);
        }
      },
      this
    );
    this.keys_ = {};
  };
  EventHandler.prototype.disposeInternal = function () {
    EventHandler.superClass_.disposeInternal.call(this);
    this.removeAll();
  };
  EventHandler.prototype.handleEvent = function () {
    throw Error("EventHandler.handleEvent not implemented");
  };
  TlpTransport = class extends TlpTransportBase {
    constructor(
      nativeTransport,
      {
        channelName = "__NOT_PROVIDED__SHOULD_NOT_READ__",
        ports = new TlpPortRegistry(),
        parameters = {},
        serializer = new SerializerFactory().create(
          TlpSegment,
          serializeTlpSegment,
          deserializeTlpSegment
        ),
      } = {}
    ) {
      super();
      this.nativeTransport = nativeTransport;
      this.logger = null;
      this.initialSendSeg = this.initialRecvSeg = 0;
      this.JSC$20996_eventHandler = new EventHandler(this);
      this.sockets = new Map();
      this.ports = ports;
      this.serializer = serializer;
      this.channelName = channelName;
      this.initialSequenceNumberFactory =
        parameters.initialSequenceNumberFactory ?? defaultInitialSequenceNumber;
      this.windowSize = parameters.windowSize ?? 10;
      this.maxRetries = parameters.maxRetries ?? 3;
      this.retransmissionInterval = parameters.retransmissionInterval ?? 200;
      this.onRetry = parameters.onRetry ?? defaultOnRetryNoop;
      addOnDisposeCallback(this, () => {
        this.sockets.forEach((socket) => {
          try {
            socket.close();
          } catch (error) {
            enhanceError(error);
          }
        });
        this.sockets.clear();
      });
      addOnDisposeCallback(this, googPartial(googDispose, this.nativeTransport));
      addOnDisposeCallback(this, googPartial(googDispose, this.JSC$20996_eventHandler));
      this.JSC$20996_eventHandler.listen(nativeTransport, CHANNEL_MESSAGE_EVENT_ID, (event) => {
        event = event.data;
        try {
          var port = this.serializer.deserializeMessage(event);
        } catch (error) {
          return;
        }
        event = 0;
        var k = getJspbWrapperField(port, TlpRoutingHeader, 6).getSource();
        k = coerceInt64ToNumberOrString(
          getJspbField(k, 1, undefined, undefined, coerceJspbInt64) ?? JSPB_INT64_ZERO
        );
        if (this.sockets.has(k)) {
          event = k;
        }
        if ((event = this.sockets.get(event)) && getTlpSequenceNumber(port) != null) {
          k = getTlpSequenceNumber(port) ?? 0;
          var l;
          if ((l = hasJspbMessageField(port, 2))) {
            l = getJspbWrapperField(port, TlpAckMessage, 2);
            l = getTlpSequenceNumber(l) != null;
          }
          if (l) {
            var initialRecvSeg = getJspbWrapperField(port, TlpAckMessage, 2);
            initialRecvSeg = getTlpSequenceNumber(initialRecvSeg) ?? 0;
          }
          if (hasJspbMessageField(port, getJspbOneofField(port, SEGMENT_FLAG_ONEOF_FIELDS, 3)))
            switch (
              ((k = initialRecvSeg),
              (initialRecvSeg = getTlpSequenceNumber(port) ?? 0),
              event.getState())
            ) {
              case 2:
                if (k) break;
                event.setState(4);
                port = getJspbWrapperField(port, TlpRoutingHeader, 6).getSource();
                port = coerceInt64ToNumberOrString(
                  getJspbField(port, 1, undefined, undefined, coerceJspbInt64) ?? JSPB_INT64_ZERO
                );
                event.port = port;
                this.sockets.delete(0);
                this.sockets.set(event.port, event);
                port = createTlpSocket(this, 0);
                port.setState(2);
                this.dispatchEvent(new TransportSocketEvent(port));
                this.initialSendSeg = this.initialSequenceNumberFactory();
                event.sendUnacked = this.initialSendSeg;
                event.sendNext = this.initialSendSeg + 1;
                this.initialRecvSeg = initialRecvSeg;
                event.recvNext = this.initialRecvSeg + 1;
                port = n9(
                  setTlpPacketAck(
                    setTlpSynFlag(setSegmentSeqNumber(new TlpSegment(), this.initialSendSeg)),
                    setTlpAckSegmentNumber(new TlpAckMessage(), initialRecvSeg)
                  ),
                  setTlpSource(new TlpRoutingHeader(), setTlpPort(new TlpEndpoint(), event.port))
                );
                transmitSegment(this, event, port);
                break;
              case 3:
                if (k != null && k === this.initialSendSeg) {
                  handleTlpAck(this, event, k);
                  if (event.getState() !== 5) throw Error("Expected to be in ESTABLISHED state");
                  event.sendNext = event.sendNext || this.initialSendSeg + 1;
                  this.initialRecvSeg = initialRecvSeg;
                  event.recvNext = this.initialRecvSeg + 1;
                  port = n9(
                    setTlpPacketAck(
                      setSegmentSeqNumber(new TlpSegment(), event.sendNext - 1),
                      setTlpAckSegmentNumber(new TlpAckMessage(), initialRecvSeg)
                    ),
                    setTlpSource(new TlpRoutingHeader(), setTlpPort(new TlpEndpoint(), event.port))
                  );
                  transmitSegment(this, event, port, true);
                  flushTlpSendQueue(this, event);
                  flushTlpReceiveQueue(this, event);
                }
            }
          else {
            if (initialRecvSeg != null) {
              handleTlpAck(this, event, initialRecvSeg);
            }
            if ((initialRecvSeg = hasJspbMessageField(port, 5))) {
              initialRecvSeg = port.getData();
              initialRecvSeg = asJspbString(getJspbField(initialRecvSeg, 1)) != null;
            }
            if (initialRecvSeg) {
              initialRecvSeg = port.getData();
              receiveTlpDataSegment(this, event, k, getStringFieldWithDefault(initialRecvSeg, 1));
            }
            if (
              hasJspbMessageField(port, getJspbOneofField(port, SEGMENT_FLAG_ONEOF_FIELDS, 4)) &&
              !new Set([1, 2, 3]).has(event.getState())
            )
              switch (
                ((event.recvNext = k + 1),
                (port = n9(
                  setTlpPacketAck(
                    setSegmentSeqNumber(new TlpSegment(), event.sendNext - 1),
                    setTlpAckSegmentNumber(new TlpAckMessage(), k)
                  ),
                  setTlpSource(new TlpRoutingHeader(), setTlpPort(new TlpEndpoint(), event.port))
                )),
                transmitSegment(this, event, port, true),
                event.getState())
              ) {
                case 4:
                case 5:
                  event.setState(9);
                  break;
                case 6:
                  event.setState(8);
                  break;
                case 7:
                  event.setState(10);
                  scheduleSocketCloseTimer(this, event);
                  break;
                case 9:
                case 8:
                case 11:
                  break;
                case 10:
                  scheduleSocketCloseTimer(this, event);
                  break;
                default:
                  throw Error("Unknown state");
              }
          }
        }
      });
    }
    close(socket) {
      switch (socket.getState()) {
        case 1:
          throw Error("Unable to close connection because connection does not exist");
        case 2:
        case 3:
          teardownSocket(this, socket);
          break;
        case 4:
        case 5:
          socket.setState(6);
          enqueueSendSegments(
            socket,
            n9(
              createTlpFinSegment(),
              setTlpSource(new TlpRoutingHeader(), setTlpPort(new TlpEndpoint(), socket.port))
            )
          );
          flushTlpSendQueue(this, socket);
          break;
        case 8:
        case 6:
        case 7:
        case 10:
        case 11:
          throw Error(
            `Unable to close connection. Connection closing. Current state: ${socket.getState()}`
          );
        case 9:
          socket.setState(11);
          enqueueSendSegments(
            socket,
            n9(
              createTlpFinSegment(),
              setTlpSource(new TlpRoutingHeader(), setTlpPort(new TlpEndpoint(), socket.port))
            )
          );
          flushTlpSendQueue(this, socket);
          break;
        default:
          throw Error(`Unable to close connection. Unknown connection state: ${socket.getState()}`);
      }
    }
    send(socket, data) {
      switch (socket.getState()) {
        case 1:
          throw Error("Unable to send message because connection does not exist");
        case 2:
          throw Error("Cannot send, passive connection");
        case 3:
        case 4:
          var tlpSegment = new TlpSegment(),
            setData = tlpSegment.setData;
          var segmentData = new TlpSegmentData();
          segmentData = setStringField(segmentData, 1, data);
          data = new TextEncoder().encode(data);
          data = setJspbField(segmentData, 2, coerceToByteString(data, false));
          enqueueSendSegments(
            socket,
            n9(
              setData.call(tlpSegment, data),
              setTlpSource(new TlpRoutingHeader(), setTlpPort(new TlpEndpoint(), socket.port))
            )
          );
          break;
        case 5:
        case 9:
          tlpSegment = new TlpSegment();
          setData = tlpSegment.setData;
          segmentData = new TlpSegmentData();
          segmentData = setStringField(segmentData, 1, data);
          data = new TextEncoder().encode(data);
          data = setJspbField(segmentData, 2, coerceToByteString(data, false));
          enqueueSendSegments(
            socket,
            n9(
              setData.call(tlpSegment, data),
              setTlpSource(new TlpRoutingHeader(), setTlpPort(new TlpEndpoint(), socket.port))
            )
          );
          flushTlpSendQueue(this, socket);
          break;
        case 6:
        case 7:
        case 8:
        case 11:
        case 10:
          throw Error(
            `Unable to send data. Connection is closing. Current state: ${socket.getState()}`
          );
        default:
          throw Error(`Unable to send data. Unknown connection state: ${socket.getState()}`);
      }
    }
  };
  memoizedTransportMaps = new Set();
  MemoizedMap = class MemoizedMapImpl {
    constructor(create) {
      this.create = create;
      this.map = new Map();
    }
    get(key) {
      if (!this.map.has(key)) {
        this.map.set(key, this.create(key));
      }
      return this.map.get(key);
    }
    clear() {
      this.map.clear();
    }
  };
  createMemoizedTransportMap();
  getMemoizedTransport = createMemoizedTransportMap();
  TlpChannelClient = class extends GoogDisposable {
    constructor(a) {
      super();
      this.unregisterSocketListener = this.socket = null;
      this.TEST_ONLY = {
        getSocket: () => this.socket,
        getTransport: () => this.transport,
      };
      this.transport = getMemoizedTransport(a, "poc-channel");
      addOnDisposeCallback(this, () => {
        this.unregisterSocketListener?.();
        this.unregisterSocketListener = null;
        this.socket?.close();
        this.socket = null;
      });
    }
    getSocket() {
      if (!this.socket) {
        let socket = connectTlpSocket(this.transport);
        this.socket = socket;
        this.unregisterSocketListener?.();
        let unregisterSocketListener = addSocketClosingCallback(socket, () => {
          this.socket = null;
          unregisterSocketListener();
        });
        this.unregisterSocketListener = unregisterSocketListener;
      }
      return this.socket;
    }
  };
  UDd = class {};
  noopStreamRegistry = new (class {
    removeStream() {}
  })();
  ValidationError = class extends Error {
    constructor() {
      super("Timeout must be a positive non-zero integer.");
      this.name = "ValidationError";
      Object.setPrototypeOf(this, new.target.prototype);
    }
  };
  ConnectionTimeoutError = class extends Error {
    constructor() {
      super("Failed to establish connection.");
      this.name = "ConnectionTimeoutError";
      Object.setPrototypeOf(this, new.target.prototype);
    }
  };
  ConnectionClosedError = class extends Error {
    constructor() {
      super("Socket closed.");
      this.name = "ConnectionClosedError";
      Object.setPrototypeOf(this, new.target.prototype);
    }
  };
  StreamError = class extends Error {
    constructor(message) {
      super(message);
      this.name = "StreamError";
      Object.setPrototypeOf(this, new.target.prototype);
    }
  };
  ZDd = class ZDd extends UDd {
    constructor() {
      super(...arguments);
    }
  };
  new ZDd();
  MuxStreamStateMachine = class {
    constructor(callbacks) {
      this.callbacks = callbacks;
      this.state = "IDLE";
      this.validTransitions = new Map([
        ["CLOSED", []],
        ["CLOSED_LOCAL", ["CLOSED"]],
        ["CLOSED_REMOTE", ["CLOSED"]],
        ["OPEN", ["CLOSED_LOCAL", "CLOSED_REMOTE", "CLOSED"]],
        ["IDLE", ["OPEN"]],
      ]);
    }
    getState() {
      return this.state;
    }
    setState(state) {
      var b = this.state;
      if (this.validTransitions.has(b)) {
        if (this.validTransitions.get(b).includes(state)) {
          b = true;
        } else {
          this.callbacks.onError(new StreamError(`Invalid state transition: ${b} -> ${state}`));
          b = false;
        }
      } else {
        this.callbacks.onError(new StreamError(`Stream is in unsupported state: ${b}`));
        b = false;
      }
      if (b) {
        this.state = state;
        this.callbacks.onStateChange(state);
      }
    }
  };
  DeferredPromise2 = class DeferredPromise2Impl {
    constructor() {
      this.promise = new Promise((resolve, reject) => {
        this.resolve = resolve;
        this.reject = reject;
      });
    }
  };
  MuxStreamBase = class extends ClosureEventTarget {
    constructor(socket, frameSerializer) {
      var identifier = nextStreamIdentifier;
      super();
      this.socket = socket;
      this.identifier = identifier;
      this.frameSerializer = frameSerializer;
      this.logger = null;
      this.callbacks = new Map();
      this.dataSerializer = null;
      this.metricMetadataResolver = new DeferredPromise2();
      this.TEST_ONLY = {
        getSocket: () => this.socket,
      };
      this.stateMachine = new MuxStreamStateMachine({
        onStateChange: (state) => {
          emitStreamEvent(this, "STATE", state);
        },
        onError: (error) => {
          this.reportError(error);
        },
        onClosedByReceivedFrame: () => {
          this.dispose();
        },
      });
      this.on("STATE", (state) => {
        if (state === "CLOSED") {
          Promise.resolve().then(() => {
            this.dispose();
          });
        }
      });
      var unregisterClosingCallback = addSocketClosingCallback(this.socket, () => {
        this.reportError(new ConnectionClosedError());
        this.setState("CLOSED");
      });
      addOnDisposeCallback(this, () => {
        unregisterClosingCallback();
      });
    }
    disposeInternal() {
      this.callbacks.clear();
      noopStreamRegistry.removeStream(this);
      this.metricMetadataResolver.resolve();
      super.disposeInternal();
    }
    on(eventType, callback) {
      var callbacks = this.callbacks.get(eventType) ?? [];
      callbacks.push(callback);
      this.callbacks.set(eventType, callbacks);
      return this;
    }
    sendHeaders(headers, b) {
      var muxStreamFrame = new MuxStreamFrame();
      headers = setWrapperField(muxStreamFrame, 3, headers);
      b = setJspbField(headers, 2, b == null ? b : assertJspbBoolean(b));
      sendMuxStreamFrame(this, b);
    }
    emit(message, b) {
      if (this.dataSerializer) {
        var muxStreamFrame = new MuxStreamFrame();
        b = setJspbField(muxStreamFrame, 2, b == null ? b : assertJspbBoolean(b));
        message = this.dataSerializer.serializeMessage(message);
        message = new MuxStreamData().setData(message);
        recordStreamDataMetric(0, this.metricMetadataResolver.promise);
        recordStreamMessageMetric(this.metricMetadataResolver.promise);
        b.setData(message);
        sendMuxStreamFrame(this, b);
      } else this.reportError(new StreamError("Data serializer was not provided."));
    }
    close(stopStream = new MuxStopStream().setError(1)) {
      var muxStreamFrame = new MuxStreamFrame();
      stopStream = setWrapperField(muxStreamFrame, 5, stopStream);
      sendMuxStreamFrame(this, stopStream);
    }
    getState() {
      return this.stateMachine.getState();
    }
    reportError(streamError) {
      try {
        emitStreamEvent(this, "ERROR", streamError);
      } catch (error) {
        this.dispose();
      }
    }
    getIdentifier() {
      return this.identifier;
    }
    removeListener(eventType, callback) {
      eventType = this.callbacks.get(eventType) ?? [];
      callback = eventType.indexOf(callback);
      if (callback >= 0) {
        eventType.splice(callback, 1);
      }
      return this;
    }
    setState(state) {
      this.stateMachine.setState(state);
    }
  };
  MuxClientStream = class extends MuxStreamBase {
    constructor(socket, frameSerializer, dataSerializer, options = {}) {
      nextStreamIdentifier = nextStreamIdentifier === undefined ? 1 : nextStreamIdentifier + 2;
      super(socket, frameSerializer);
      this.options = options;
      this.JSC$21077_eventHandler = new EventHandler(this);
      this.connectionTimerId = null;
      this.dataSerializer = dataSerializer;
      addOnDisposeCallback(this, googPartial(googDispose, this.JSC$21077_eventHandler));
    }
    sendHeaders(headers) {
      startStreamConnectionTimer(this);
      deferToMicrotask(() => {
        this.setState("OPEN");
        runWhenSocketOpen(this, () => {
          super.sendHeaders(headers);
        });
      });
    }
    emit(message, b) {
      deferToMicrotask(() => {
        runWhenSocketOpen(this, () => {
          super.emit(message, b);
        });
      });
    }
    close() {
      deferToMicrotask(() => {
        if (this.socket.getState() === 1) {
          this.setState("CLOSED");
        } else {
          super.close();
        }
      });
    }
    disposeInternal() {
      if (this.connectionTimerId !== null) {
        googGlobal.clearTimeout(this.connectionTimerId);
        this.connectionTimerId = null;
      }
      super.disposeInternal();
    }
  };
  MuxStreamClientBase = class extends ClosureEventTarget {
    constructor(getSocket, serializer, options = {}) {
      super();
      this.getSocket = getSocket;
      this.serializer = serializer;
      this.options = options;
      this.JSC$21087_activeStreams = new Set();
      this.TEST_ONLY = {
        getActiveStreams: () => this.JSC$21087_activeStreams,
      };
      validatePositiveTimeout(this.options.connectionTimeout);
      if (globalThis.window) {
        getSocket = new EventHandler();
        addOnDisposeCallback(this, googPartial(googDispose, getSocket));
        getSocket.listen(globalThis.window, "beforeunload", () => {
          this.dispose();
        });
      }
    }
    createStream(socket, frameSerializer, dataSerializer, options) {
      return new MuxClientStream(socket, frameSerializer, dataSerializer, options);
    }
    disposeInternal() {
      for (let stream of [...this.JSC$21087_activeStreams]) stream.dispose();
      this.JSC$21087_activeStreams.clear();
      super.disposeInternal();
    }
  };
  ALPHANUMERIC_CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz".split("");
  TlpStreamingCallStub = class extends MuxStreamClientBase {
    call(a, b, options = {}) {
      validatePositiveTimeout(options.requestTimeout);
      return composeStreamInterceptors(
        (d) => startStreamingRpcCall(this, a, d),
        this.options.streamingInterceptors ?? []
      )(b);
    }
  };
  AgentsPaneAutoOpenController = class {
    constructor() {
      this.seen = new Set();
      this.attention = this.dismissed = this.pending = false;
      this.lastTree = undefined;
      this.shown = false;
    }
    step(input) {
      var seen = new Set(input.activeKeys),
        hasActive = seen.size > 0,
        open = input.panel.open && input.panel.hasAgentsTab,
        treeChanged = input.treeKey !== this.lastTree,
        hasNewKey = false;
      for (let key of seen) {
        if (!this.seen.has(key)) hasNewKey = true;
      }
      this.seen = seen;
      if (hasNewKey) {
        this.pending = true;
        this.dismissed = false;
      }
      if (!treeChanged && this.shown && !open && hasActive) {
        this.dismissed = true;
        this.pending = false;
      }
      if (treeChanged && hasActive && !this.dismissed) {
        this.pending = true;
      }
      this.lastTree = input.treeKey;
      this.shown = open;
      if (!hasActive || !input.enabled) {
        this.attention = this.pending = false;
        if (!hasActive) this.dismissed = false;
        return false;
      }
      if (input.panel.agentsActive && input.panel.open) {
        this.attention = false;
      }
      if (!this.pending || this.dismissed || !input.registered || input.treeKey === undefined)
        return false;
      this.pending = false;
      return input.panel.open && input.panel.otherActive
        ? ((this.attention = !input.panel.agentsActive), false)
        : !(input.panel.open && input.panel.agentsActive);
    }
    state() {
      return {
        keys: [...this.seen].sort(),
        pending: this.pending,
        dismissed: this.dismissed,
        attention: this.attention,
      };
    }
  };
  AGENTS_LAYOUT_OPTIONS = [
    ["stage", "Stage"],
    ["desktop", "Desktop"],
    ["grid", "Grid"],
  ];
  ActuatorStatusReporters = React.memo(function ({ providers: providers, onReport: onReport }) {
    return (
      <>
        {providers.map((provider) => (
          <ActuatorStatusReporter
            key={provider.actuatorType}
            provider={provider}
            onReport={onReport}
          />
        ))}
      </>
    );
  });
  TOOLBAR_NAV_KEY_HANDLERS = {
    ArrowRight: (index, count) => (index + 1) % count,
    ArrowLeft: (index, count) => (index - 1 + count) % count,
    Home: () => 0,
    End: (index, count) => count - 1,
  };
  CLOSED_AGENTS_PANEL_STATE = getAgentsPanelState(false, []);
  EMPTY_TABS = [];
  AGENT_OVERLAY_COLORS = [
    689407, 16725855, 3199320, 16752394, 12540658, 4245728, 16766474, 11308648,
  ];
  DISALLOWED_UNICODE_CHARS_REGEX = /[\p{Cf}\p{Co}\p{Cn}\p{Cs}]/gu;
  CONTROL_AND_WHITESPACE_REGEX = /[\p{Cc}\p{White_Space}]+/gu;
  BUNDLE_ID_REGEX = /^[A-Za-z0-9-]+(\.[A-Za-z0-9-]+){2,}$/;
  VideoFrameCache = class {
    constructor(now = () => Date.now(), ttlMs = 6e5) {
      this.now = now;
      this.ttlMs = ttlMs;
      this.frames = new Map();
    }
    capture(streamId, video) {
      if (!(video.readyState >= 2 && video.videoWidth > 0 && video.videoHeight > 0)) return false;
      var height = Math.min(1, 1280 / Math.max(video.videoWidth, video.videoHeight)),
        width = Math.max(1, Math.round(video.videoWidth * height));
      height = Math.max(1, Math.round(video.videoHeight * height));
      var canvas = this.frames.get(streamId)?.canvas ?? document.createElement("canvas");
      if (canvas.width !== width) {
        canvas.width = width;
      }
      if (canvas.height !== height) {
        canvas.height = height;
      }
      var context = canvas.getContext("2d");
      if (!context) return false;
      try {
        context.drawImage(video, 0, 0, width, height);
      } catch {
        return false;
      }
      this.frames.set(streamId, {
        streamId: streamId,
        canvas: canvas,
        width: width,
        height: height,
        atMs: this.now(),
      });
      return true;
    }
    get(streamId) {
      var frame = this.frames.get(streamId);
      if (frame && this.now() - frame.atMs > this.ttlMs) this.drop(streamId);
      else return frame;
    }
    has(streamId) {
      return this.get(streamId) !== undefined;
    }
    ids() {
      return [...this.frames.keys()].filter((item) => this.has(item));
    }
    drop(streamId) {
      var frame = this.frames.get(streamId);
      if (frame) {
        this.frames.delete(streamId);
        frame.canvas.width = 0;
        frame.canvas.height = 0;
      }
    }
    retain(activeIds) {
      for (let streamId of [...this.frames.keys()]) {
        if (!activeIds.has(streamId)) this.drop(streamId);
      }
    }
    clear() {
      for (let streamId of [...this.frames.keys()]) this.drop(streamId);
    }
  };
  posterOverlayStyle = {
    position: "absolute",
    inset: 0,
  };
  VALID_STREAM_STATES = new Set(["live", "minimized", "redacted", "ended"]);
  ACTION_KIND_TO_INTENT = new Map([
    ["ax_press", "press"],
    ["click", "press"],
    ["double_click", "press"],
    ["right_click", "press"],
    ["ax_select", "select"],
    ["ax_set_value", "typing"],
    ["type", "typing"],
    ["key", "typing"],
    ["ax_scroll", "scroll"],
    ["scroll", "scroll"],
    ["move", "pointer"],
    ["drag", "pointer"],
    ["focus_app", "pointer"],
    ["bind_app", "look"],
    ["ax_snapshot", "look"],
    ["window_screenshot", "look"],
    ["screenshot", "look"],
  ]);
  state = {
    agents: [],
    paused: false,
    screenLocked: false,
    streams: [],
    meta: {},
    marks: {},
    feed: [],
    liveSeen: {},
    appNames: {},
  };
  tileLayerFillStyle = {
    position: "absolute",
    inset: 0,
  };
  LOOPBACK_IP_ADDRESSES = new Set(["127.0.0.1", "::1"]);
  SIDECAR_ERROR_PREFIX_REGEX = /^(SIDECAR_MISSING|UNAVAILABLE|SPAWN_FAILED|OPEN_FAILED): /;
  WebRtcPreviewSession = class {
    constructor(service, events, options = {}) {
      this.service = service;
      this.events = events;
      this.phase = "idle";
      this.hostClosed = this.closed = false;
      this.remoteSdp = this.localSdp = "";
      this.counters = {
        received: 0,
        dropped: 0,
        sent: 0,
      };
      this.loopbackOnly = options.loopbackOnly ?? true;
      this.gatherTimeoutMs = options.gatherTimeoutMs ?? 3e3;
      this.createPeerConnection =
        options.createPeerConnection ?? ((config) => new RTCPeerConnection(config));
    }
    ended() {
      return this.closed || this.phase === "failed";
    }
    fail(detail, isFinal) {
      if (!(this.phase === "failed" || this.closed)) {
        transitionSessionPhase(this, "failed", detail, isFinal);
        cleanupWebRtcSession(this);
      }
    }
    async start() {
      if (this.phase === "idle") {
        transitionSessionPhase(this, "connecting");
        try {
          let offer = await this.service.open();
          this.sessionId = offer.sessionId;
          if (this.closed) closeHostPreviewSession(this);
          else {
            var remoteSdp = this.loopbackOnly ? filterLoopbackSdp(offer.sdp) : offer.sdp;
            this.remoteSdp = remoteSdp;
            if (this.loopbackOnly && extractSdpCandidates(remoteSdp).length === 0)
              this.fail("the host offered no loopback candidate");
            else {
              var peerConnection = this.createPeerConnection({
                iceServers: [],
                bundlePolicy: "max-bundle",
              });
              this.pc = peerConnection;
              peerConnection.ontrack = (event) => {
                var mid = event.transceiver?.mid ?? "";
                event = createTrackMediaStream(event);
                this.events.onTrack(mid, event);
              };
              peerConnection.ondatachannel = (event) => {
                if (event.channel.label !== "agy-computer") {
                  event.channel.close();
                } else {
                  bindPreviewDataChannel(this, event.channel);
                }
              };
              peerConnection.onconnectionstatechange = () => {
                switch (peerConnection.connectionState) {
                  case "connected":
                    transitionSessionPhase(this, "connected");
                    break;
                  case "failed":
                    this.fail("ICE/DTLS failed");
                    break;
                  case "closed":
                    transitionSessionPhase(this, "closed");
                }
              };
              await peerConnection.setRemoteDescription({
                type: "offer",
                sdp: remoteSdp,
              });
              await peerConnection.setLocalDescription(await peerConnection.createAnswer());
              await waitForIceGathering(peerConnection, this.gatherTimeoutMs);
              if (!this.ended()) {
                var rawLocalSdp = peerConnection.localDescription?.sdp ?? "";
                this.localSdp = this.loopbackOnly ? filterLoopbackSdp(rawLocalSdp) : rawLocalSdp;
                await this.service.answer(offer.sessionId, this.localSdp);
                if (!this.ended()) {
                  this.renewTimer = setInterval(() => {
                    this.renew();
                  }, 15e3);
                }
              }
            }
          }
        } catch (error) {
          let { detail: detail, final: final } = parseSidecarErrorDetail(
            formatTruncatedError(error)
          );
          this.fail(detail, final);
        }
      }
    }
    async renew() {
      if (this.ended()) {
        clearInterval(this.renewTimer);
        this.renewTimer = undefined;
      } else if (this.sessionId) {
        var renewed = false;
        try {
          renewed = await this.service.renew(this.sessionId);
        } catch {
          undefined;
          renewed = false;
        }
        if (!(renewed || this.closed)) {
          this.fail("session expired");
        }
      }
    }
    send(command) {
      var b = this.dc;
      var counters = this.counters;
      if ((command = serializePreviewCommand(command)) && b && b.readyState === "open") {
        b.send(command);
        counters.sent++;
        b = true;
      } else {
        b = false;
      }
      return b;
    }
    close() {
      if (!this.closed) {
        this.closed = true;
        cleanupWebRtcSession(this);
        this.phase = "closed";
        this.events.onPhase("closed");
      }
    }
    debug() {
      return {
        sessionId: this.sessionId,
        phase: this.phase,
        iceState: this.pc?.iceConnectionState,
        connectionState: this.pc?.connectionState,
        localCandidates: extractSdpCandidates(this.localSdp).map(formatDebugCandidate),
        remoteCandidates: extractSdpCandidates(this.remoteSdp).map(formatDebugCandidate),
        dc: {
          state: this.dc?.readyState ?? "none",
          ...this.counters,
        },
      };
    }
  };
  ComputerPreviewController = class {
    constructor(service) {
      var opts = {};
      this.service = service;
      this.opts = opts;
      this.listeners = new Set();
      this.retries = this.holds = 0;
      this.videoEls = new Map();
      this.keyframeAt = new Map();
      this.tickRate = 250;
      this.videos = new Map();
      this.capturedAt = new Map();
      this.frameApps = new Map();
      this.subscribe = (listener) => {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
      };
      this.getSnapshot = () => this.snapshot;
      this.now = opts.now ?? (() => Date.now());
      this.frames = new VideoFrameCache(this.now, opts.frameCacheTtlMs ?? 6e5);
      this.snapshot = {
        state: state,
        phase: "idle",
        streamsByMid: new Map(),
        nowMs: this.now(),
        hostActive: false,
        version: 0,
      };
      service?.onAgentsActive?.((hostActive) => {
        this.emit({
          hostActive: hostActive,
        });
      });
      service?.onActiveAgents?.((hostAgentIds) => {
        this.emit({
          hostAgentIds: hostAgentIds,
        });
      });
    }
    emit(patch = {}) {
      this.snapshot = {
        ...this.snapshot,
        ...patch,
        nowMs: this.now(),
        version: this.snapshot.version + 1,
      };
      if (patch.state) {
        pruneStaleVideoElements(this);
      }
      for (let listener of [...this.listeners]) listener();
      this.syncTick();
    }
    syncTick() {
      var nowMs = this.snapshot.nowMs,
        tickRate = Object.values(this.snapshot.state.marks),
        shouldTick = tickRate.some((item) => nowMs - item.actedMs < 21e3),
        hasVeryRecentMarks = tickRate.some((item) => nowMs - item.actedMs < 6e3);
      tickRate = tickRate.some((item) => item.steps?.some((step) => step.showAtMs > nowMs))
        ? 50
        : hasVeryRecentMarks
          ? 250
          : 1e3;
      shouldTick = shouldTick && this.holds > 0;
      if (!(!this.tickTimer || (shouldTick && this.tickRate === tickRate))) {
        clearInterval(this.tickTimer);
        this.tickTimer = undefined;
      }
      if (shouldTick && !this.tickTimer) {
        this.tickRate = tickRate;
        this.tickTimer = setInterval(() => {
          this.emit();
        }, tickRate);
      }
    }
    acquire() {
      this.holds++;
      if (this.holds === 1) {
        clearTimeout(this.frameTtlTimer);
        this.frameTtlTimer = undefined;
        if (this.graceTimer !== undefined) {
          clearGraceTimer(this);
          let phase = this.snapshot.phase;
          if (!(this.conn && phase !== "failed" && phase !== "closed")) {
            clearTimeout(this.retryTimer);
            this.retryTimer = undefined;
            this.retries = 0;
            this.conn?.close();
            this.conn = undefined;
            this.restore();
            this.connect();
          }
          this.syncTick();
        } else {
          this.retries = 0;
          this.restore();
          this.connect();
          registerComputerPaneDebug(this);
        }
      }
      var released = false;
      return () => {
        if (!released) {
          released = true;
          this.holds--;
          if (this.holds === 0) {
            scheduleGracefulDisconnect(this);
          }
        }
      };
    }
    restore() {
      var previous = this.previous;
      if (previous && !(this.snapshot.state.streams.length > 0)) {
        var streams = previous.streams.filter((stream) => this.frames.has(stream.streamId));
        if (streams.length !== 0) {
          var meta = {};
          for (let stream of streams) {
            if (previous.meta[stream.streamId])
              meta[stream.streamId] = previous.meta[stream.streamId];
          }
          this.emit({
            state: {
              ...state,
              streams: streams,
              meta: meta,
              appNames: previous.appNames,
            },
            restoring: true,
          });
        }
      }
    }
    connect() {
      var events = {
        onMessage: (message) => {
          if (this.conn === conn) {
            var state2 = this.snapshot.state,
              state = reducePreviewMessage(state2, message, this.now());
            if (message.t === "streams") {
              state = reconcileStreamFrames(this, state2, state);
            }
            pruneInactiveStreamFrames(this, state, message.t === "streams");
            if (message.t === "streams") {
              this.previous = undefined;
              this.emit({
                state: state,
                restoring: false,
              });
              for (let stream of message.streams) requestStreamKeyframe(this, stream.streamId);
            } else
              this.emit({
                state: state,
              });
          }
        },
        onTrack: (mid, mediaStream) => {
          if (this.conn === conn) {
            var streamsByMid = new Map(this.snapshot.streamsByMid);
            streamsByMid.set(mid, mediaStream);
            this.emit({
              streamsByMid: streamsByMid,
            });
          }
        },
        onPhase: (phase, detail, isFinal) => {
          if (this.conn === conn) {
            if (phase === "connected") {
              this.retries = 0;
            }
            this.emit({
              phase: phase,
              detail: detail,
            });
            if (phase === "connected")
              for (let stream of this.snapshot.state.streams)
                requestStreamKeyframe(this, stream.streamId);
            if (!(phase !== "failed" && phase !== "closed")) {
              clearRestoringState(this);
            }
            if (phase === "failed") {
              if (isFinal) {
                this.conn = undefined;
                conn?.close();
              } else {
                schedulePreviewReconnect(this, detail === "session expired");
              }
            }
          }
        },
      };
      if (this.opts.createSession) var conn = this.opts.createSession(events);
      else if (this.service) conn = new WebRtcPreviewSession(this.service, events, this.opts);
      else {
        this.emit({
          phase: "failed",
          detail: "no live view service",
        });
        clearRestoringState(this);
        return;
      }
      this.conn = conn;
      conn.start();
    }
    disconnect() {
      clearTimeout(this.retryTimer);
      this.retryTimer = undefined;
      captureAllStreamFrames(this);
      var state2 = this.snapshot.state;
      if (!this.snapshot.restoring) {
        var streams = state2.streams.filter(
          (stream) =>
            getStreamState(state2, stream.streamId) === "live" ||
            getActiveStreamFrame(this, stream.streamId) !== undefined
        );
        this.previous =
          streams.length > 0
            ? {
                streams: streams,
                meta: state2.meta,
                appNames: state2.appNames,
              }
            : undefined;
      }
      streams = this.conn;
      this.conn = undefined;
      streams?.close();
      this.keyframeAt.clear();
      clearTimeout(this.frameTtlTimer);
      this.frameTtlTimer = setTimeout(() => {
        this.frameTtlTimer = undefined;
        if (this.holds === 0) {
          clearCachedStreamFrames(this);
        }
      }, this.opts.frameCacheTtlMs ?? 6e5);
      this.emit({
        phase: "closed",
        detail: undefined,
        streamsByMid: new Map(),
        state: state,
        restoring: false,
      });
    }
    dispose() {
      clearGraceTimer(this);
      this.holds = 0;
      if (this.conn || this.snapshot.phase !== "idle") {
        this.disconnect();
      }
      unregisterComputerPaneDebug(this);
      clearCachedStreamFrames(this);
    }
    send(command) {
      return this.conn?.send(command) ?? false;
    }
    stopAgent(actorId) {
      if (
        this.send({
          v: 1,
          t: "stopAgent",
          actorId: actorId,
        })
      )
        return true;
      var stopAgent = this.service?.stopAgent;
      if (!stopAgent) return false;
      stopAgent.call(this.service, actorId).catch((error) => {
        console.warn("[agentsLive] stopAgent failed:", formatTruncatedError(error));
      });
      return true;
    }
    takeOver(actorId) {
      return this.send({
        v: 1,
        t: "takeOver",
        actorId: actorId,
      });
    }
    handBack(actorId) {
      return this.send({
        v: 1,
        t: "handBack",
        actorId: actorId,
      });
    }
    stopAll() {
      if (
        this.send({
          v: 1,
          t: "stopAll",
        })
      )
        return true;
      var stopAll = this.service?.stopAll;
      if (!stopAll) return false;
      stopAll.call(this.service).catch((error) => {
        console.warn("[agentsLive] stopAll failed:", formatTruncatedError(error));
      });
      return true;
    }
    debug() {
      var snapshot = this.snapshot,
        streamTiles = computeStreamTiles(snapshot.state, this.now()),
        connDebug = this.conn?.debug();
      return {
        tiles: streamTiles.map((item) => {
          var videoEntry = this.videos.get(item.streamId),
            el = videoEntry?.el,
            videoPlaybackQuality = el?.getVideoPlaybackQuality?.(),
            frameTimes = videoEntry?.frameTimes ?? [],
            elapsedMs =
              frameTimes.length > 1 ? frameTimes[frameTimes.length - 1] - frameTimes[0] : 0;
          return {
            streamId: item.streamId,
            appId: item.appId,
            state: item.state,
            framesDecoded:
              videoPlaybackQuality?.totalVideoFrames ?? videoEntry?.last?.presentedFrames ?? 0,
            fps: elapsedMs > 0 ? +(((frameTimes.length - 1) * 1e3) / elapsedMs).toFixed(1) : 0,
            lastTsMs: item.tsMs,
            videoW: el?.videoWidth ?? 0,
            videoH: el?.videoHeight ?? 0,
            rvfc: videoEntry?.last,
          };
        }),
        pc: {
          phase: snapshot.phase,
          iceState: connDebug?.iceState,
          localCandidates: connDebug?.localCandidates ?? [],
          remoteCandidates: connDebug?.remoteCandidates ?? [],
        },
        dc: {
          state: connDebug?.dc.state ?? "none",
          events: connDebug?.dc.received ?? 0,
          dropped: connDebug?.dc.dropped ?? 0,
          sent: connDebug?.dc.sent ?? 0,
        },
        frameCache: this.frames.ids(),
        overlay: streamTiles.flatMap((item) =>
          item.overlays.map((overlay) => ({
            actorId: overlay.actorId,
            u: overlay.cursor?.u ?? NaN,
            v: overlay.cursor?.v ?? NaN,
            color: overlay.color,
            label: overlay.name,
          }))
        ),
      };
    }
  };
  computerPreviewControllers = new WeakMap();
  AGENT_INTENT_LABELS = {
    press: "press",
    select: "select",
    typing: "typing",
    scroll: "scroll \u2195",
    pointer: "pointer",
    look: "looking",
  };
  absoluteInsetStyle = {
    position: "absolute",
    inset: 0,
  };
  centeredOverlayStyle = {
    ...absoluteInsetStyle,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };
  STREAM_STATE_BADGE_LABELS = {
    minimized: "Minimized",
    redacted: "Hidden by policy",
    starting: "Starting preview\u2026",
    ended: "Stream ended",
    waiting: "Waiting for video\u2026",
  };
  REDACT_REASON_DESCRIPTIONS = new Map([
    ["secure_field", "A password or secure field is on screen."],
    ["denied_app", "This app is not allowed in previews."],
    ["browser_page", "This page is not allowed in previews."],
    ["title_rule", "The window title matches a privacy rule."],
    ["policy", "Hidden by the preview policy."],
  ]);
  renderOverlay = (overlays, box) => <ComputerOverlayLayer overlays={overlays} box={box} />;
  renderBadge = (tile) => <StreamTileStatusBadge tile={tile} />;
  Object.freeze([]);
  (agentBundleVersionGlobal = globalThis).__agyExpectedPageAgentBundleVersion ??
    (agentBundleVersionGlobal.__agyExpectedPageAgentBundleVersion = "bafc0c57");
  (facadeBundleVersionGlobal = globalThis).__agyExpectedPageFacadeBundleVersion ??
    (facadeBundleVersionGlobal.__agyExpectedPageFacadeBundleVersion = "562136cd");
  csrfTokenListeners = new Set();
  __S.GHd = null;
  customLinks = {
    docs: "https://antigravity.google/docs",
    docsRules: "https://antigravity.google/docs/rules",
    docsMcp: "https://antigravity.google/docs/mcp",
    reportIssue: "https://antigravity.google/support",
    troubleshooting: "https://antigravity.google/support",
    changelog: "https://antigravity.google/docs/changelog",
    pricing:
      "https://one.google.com/ai?utm_source=antigravity&utm_medium=web&utm_campaign=argon_limit_upsell",
    docsBrowser: "https://antigravity.google/docs/ide/browser",
    docsPermissions: "https://antigravity.google/docs/permissions",
    docsSandbox: "https://antigravity.google/docs/sandbox",
    docsCustomizations: "https://antigravity.google/docs/mcp",
    docsAgents: "https://antigravity.google/docs/subagents#asynchronous-subagents",
  };
  BridgedStorageService = class {
    constructor(bridge = window.nativeStorage) {
      this.bridge = bridge;
      this.cache = new Map();
      this.pendingChanges = new Map();
      this.flushDelayer = new ThrottledDelayer();
      this.listeners = new Set();
    }
    async init() {
      if (!this.bridge) throw Error("No native storage bridge found during initialization");
      let items = (await this.bridge.getItems()) || {};
      for (let [key, value] of Object.entries(items)) this.cache.set(key, value);
      this.bridge.onChanged?.((changes) => {
        var updates = {};
        for (let [entryKey, rawValue] of Object.entries(changes)) {
          changes = entryKey;
          let nextValue = rawValue ?? null;
          if (!(
            this.pendingChanges.has(changes) || (this.cache.get(changes) ?? null) === nextValue
          )) {
            if (nextValue === null) {
              this.cache.delete(changes);
            } else {
              this.cache.set(changes, nextValue);
            }
            updates[changes] = nextValue;
          }
        }
        if (Object.keys(updates).length > 0) {
          this.notify(updates);
        }
      });
    }
    onDidChange(listener) {
      this.listeners.add(listener);
      return () => {
        this.listeners.delete(listener);
      };
    }
    notify(changes) {
      for (let listener of this.listeners) listener(changes);
    }
    get(key, defaultValue) {
      return this.cache.get(key) ?? defaultValue;
    }
    store(key, value) {
      this.cache.set(key, value);
      this.pendingChanges.set(key, value);
      this.notify({
        [key]: value,
      });
      this.flush();
    }
    remove(key) {
      this.cache.delete(key);
      this.pendingChanges.set(key, null);
      this.notify({
        [key]: null,
      });
      this.flush();
    }
    flush() {
      return this.flushDelayer.trigger(async () => {
        let bridge = this.bridge ?? window.nativeStorage;
        if (!bridge) throw Error("Missing native storage bridge");
        if (this.pendingChanges.size !== 0) {
          var updates = Object.fromEntries(this.pendingChanges.entries());
          this.pendingChanges.clear();
          await bridge.updateItems(updates);
        }
      });
    }
  };
  ConsoleLogsMessage = class extends JspbMessage {};
  DownloadBlobMessage = class extends JspbMessage {};
  EditorStateMessage = class extends JspbMessage {
    getAction() {
      return getStringFieldWithDefault(this, 1);
    }
  };
  InstancesQueryMessage = class extends JspbMessage {};
  InstanceInfoMessage = class extends JspbMessage {
    getStatus() {
      return getStringFieldWithDefault(this, 3);
    }
  };
  InstancesResponseMessage = class extends JspbMessage {};
  ClearNotificationsMessage = class extends JspbMessage {
    getCascadeId() {
      return getStringFieldWithDefault(this, 1);
    }
    setCascadeId(cascadeId) {
      return setStringField(this, 1, cascadeId);
    }
  };
  NotificationPermissionQuery = class extends JspbMessage {};
  NotificationPermissionRequest = class extends JspbMessage {};
  NotificationPermissionStateMessage = class extends JspbMessage {};
  NotificationPayloadMessage = class extends JspbMessage {
    getId() {
      return getStringFieldWithDefault(this, 1);
    }
    getTitle() {
      return getStringFieldWithDefault(this, 2);
    }
    setTitle(title) {
      return setStringField(this, 2, title);
    }
    getCascadeId() {
      return getStringFieldWithDefault(this, 6);
    }
    setCascadeId(cascadeId) {
      return setStringField(this, 6, cascadeId);
    }
  };
  ShowNotificationMessage = class extends JspbMessage {
    hasPayload() {
      return hasJspbMessageField(this, 1);
    }
  };
  ReloadHostMessage = class extends JspbMessage {};
  SelectInstanceMessage = class extends JspbMessage {};
  StorageItemsQueryMessage = class extends JspbMessage {};
  StorageItemsResponseMessage = class extends JspbMessage {};
  UpdateStorageItemsMessage = class extends JspbMessage {};
  UiReadyMessage = class extends JspbMessage {};
  ReloadUpdatedInstanceMessage = class extends JspbMessage {};
  IframeUrlMessage = class extends JspbMessage {};
  UrlNavigateMessage = class extends JspbMessage {};
  UrlResponseMessage = class extends JspbMessage {};
  UserThemePreferenceChangeMessage = class extends JspbMessage {
    getTheme() {
      return coerceJspbInt32(getJspbField(this, 1)) ?? 0;
    }
    setTheme(theme) {
      return setJspbField(this, 1, theme == null ? theme : assertJspbEnum(theme));
    }
    getLightBackgroundColor() {
      return getStringFieldWithDefault(this, 2);
    }
    getDarkBackgroundColor() {
      return getStringFieldWithDefault(this, 3);
    }
  };
  deserializeUserThemeMessage = createJspbJsonDeserializer(UserThemePreferenceChangeMessage);
  IframeMessage = class extends JspbMessage {
    getEditorState() {
      return getJspbWrapperField(
        this,
        EditorStateMessage,
        getJspbOneofField(this, hostMessageOneofFields, 15)
      );
    }
    setEditorState(editorState) {
      return setOneofMessageField(this, 15, hostMessageOneofFields, editorState);
    }
    getConsoleLogs() {
      return getJspbWrapperField(
        this,
        ConsoleLogsMessage,
        getJspbOneofField(this, hostMessageOneofFields, 25)
      );
    }
  };
  deserializeIframeMessageJspb = createJspbJsonDeserializer(IframeMessage);
  hostMessageOneofFields = [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26,
    27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42,
  ];
  HEX_COLOR_REGEX = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
  MemoryStorageService = class {
    constructor() {
      this.memoryStorage = new Map();
      this.listeners = new Set();
    }
    notify(key, value) {
      key = {
        [key]: value,
      };
      for (let listener of this.listeners) listener(key);
    }
    get(key, defaultValue) {
      return this.memoryStorage.get(key) ?? defaultValue;
    }
    store(key, value) {
      this.memoryStorage.set(key, value);
      this.notify(key, value);
    }
    remove(key) {
      this.memoryStorage.delete(key);
      this.notify(key, null);
    }
    onDidChange(listener) {
      this.listeners.add(listener);
      return () => {
        this.listeners.delete(listener);
      };
    }
  };
  LocalStorageService = class {
    constructor() {
      this.listeners = new Set();
      this.knownKeys = new Set(Object.keys(window.localStorage));
      this.handleStorageEvent = (event) => {
        if (!event.storageArea || event.storageArea === window.localStorage)
          if (event.key !== null) {
            if (event.newValue === null) this.knownKeys.delete(event.key);
            else this.knownKeys.add(event.key);
            this.notify({
              [event.key]: event.newValue,
            });
          } else if (this.knownKeys.size > 0) {
            event = {};
            for (let key of this.knownKeys) event[key] = null;
            this.knownKeys.clear();
            this.notify(event);
          }
      };
      window.addEventListener("storage", this.handleStorageEvent);
    }
    dispose() {
      window.removeEventListener("storage", this.handleStorageEvent);
      this.listeners.clear();
    }
    notify(changes) {
      for (let listener of this.listeners) listener(changes);
    }
    get(key, defaultValue) {
      this.knownKeys.add(key);
      return window.localStorage.getItem(key) ?? defaultValue;
    }
    store(key, value) {
      this.knownKeys.add(key);
      window.localStorage.setItem(key, value);
      this.notify({
        [key]: value,
      });
    }
    remove(key) {
      this.knownKeys.delete(key);
      window.localStorage.removeItem(key);
      this.notify({
        [key]: null,
      });
    }
    onDidChange(listener) {
      this.listeners.add(listener);
      return () => {
        this.listeners.delete(listener);
      };
    }
  };
  mount = createSafeContentFrameMounter({
    productId: "antigravity-mcp-app",
    shimOptions: {
      sandbox: ["allow-scripts", "allow-same-origin", "allow-forms"],
    },
  });
  mount2 = createSafeContentFrameMounter({
    productId: "antigravity-rc-genui",
  });
  ManualUpdateNudgeFeature = class {
    constructor(lsClient, options) {
      this.lsClient = lsClient;
      this.options = options;
      this.shouldShow = new ObservableState(false);
      this.isUpdating = new ObservableState(false);
      this.showFallbackInstructions = new ObservableState(false);
      this.dismissFallbackInstructions = () => {
        this.showFallbackInstructions.setState(false);
      };
      this.updateLevel = new ObservableState(0);
      this.currentVersion = new ObservableState("");
      this.timeoutId = undefined;
      this.JSC$21573_hasStatus = this.disposed = false;
      this.unansweredChecks = 0;
      this.updateAvailable = this.checkFailing = false;
      this.onUpdate = async () => {
        if (!this.isUpdating.getState()) {
          this.isUpdating.setState(true);
          try {
            await this.options.beforeApply?.();
            if (!(await this.lsClient.applyUpdate({})).notifiedHost)
              throw Error("Nothing is able to perform the update.");
            await this.options.afterApply?.();
          } catch (error) {
            undefined;
            this.isUpdating.setState(false);
            throw error;
          }
        }
      };
      this.fallbackInstructionsComponent = options.fallbackInstructionsComponent;
    }
    dispose() {
      this.disposed = true;
      if (this.timeoutId !== undefined) {
        clearTimeout(this.timeoutId);
      }
    }
  };
  lastAgentSoundPlayedAt = 0;
  NativeNotificationService = class {
    constructor(permissionRequestManager, storageService, stateStore) {
      var nativeNotifications = window.nativeNotifications,
        shouldOfferPreferences = window.sshRemote?.kind !== "ssh";
      this.permissionRequestManager = permissionRequestManager;
      this.storageService = storageService;
      this.bridge = nativeNotifications;
      this.stateStore = stateStore;
      this.offerPreferences = shouldOfferPreferences ?? true;
      this.bridge?.onClicked((notification) => {
        if (notification && notification.cascadeId) {
          onNavigate(notification.cascadeId);
        }
      });
    }
    async sendNotification(options) {
      if (this.stateStore?.getEnableNotificationsForSpecialEvents() ?? true) {
        if (this.bridge) {
          var message = !!this.storageService.get("didAskForNotificationPermission");
          if (this.offerPreferences && !message && this.permissionRequestManager) {
            this.storageService.store("didAskForNotificationPermission", "true");
            message =
              "Choose whether to be notified when the agent needs your attention or completes a task.";
            if (isGeminiAppHost()) {
              message =
                "Allow Gemini to notify you when the agent needs your attention or completes a task.";
            }
            this.permissionRequestManager.requestPermission({
              id: "notifications",
              title: "Notification Preferences",
              message: message,
              actions: [
                {
                  label: "Dismiss",
                  style: "outline",
                  onClick: () => {
                    this.permissionRequestManager?.dismissPermission("notifications");
                  },
                },
                {
                  label: "Open Preferences",
                  style: "primary",
                  onClick: () => {
                    this.openPreferences();
                    this.permissionRequestManager?.dismissPermission("notifications");
                  },
                },
              ],
            });
          }
          return this.bridge.send({
            ...options,
            silent:
              options.silent ??
              (isSpecialEventSoundEnabled(this.stateStore) || isVoiceSessionActive()),
          });
        }
        throw Error("Missing notifications functionality");
      }
    }
    async playSound(options) {
      await playAgentNotificationSound(options.soundFile, this.stateStore);
    }
    async openPreferences() {
      if (this.bridge) return this.bridge.openSystemPreferences();
      throw Error("Missing notifications functionality");
    }
    async clearNotifications() {}
  };
  RESETTABLE_URL_PARAMS =
    "settingsOpen settingsScreen settingsSection settingsProjectId project section cascadeId focused".split(
      " "
    );
  ActiveNotificationTracker = class {
    constructor() {
      this.JSC$21593_activeNotifications = new Map();
    }
    track(cascadeId, notification) {
      var existingNotification = this.JSC$21593_activeNotifications.get(cascadeId);
      if (existingNotification) {
        existingNotification.close();
      }
      this.JSC$21593_activeNotifications.set(cascadeId, notification);
      var handleClose = () => {
        notification.removeEventListener("close", handleClose);
        if (this.JSC$21593_activeNotifications.get(cascadeId) === notification) {
          this.JSC$21593_activeNotifications.delete(cascadeId);
        }
      };
      notification.addEventListener("close", handleClose);
    }
    clear(cascadeId) {
      var notification = this.JSC$21593_activeNotifications.get(cascadeId);
      if (notification) {
        this.JSC$21593_activeNotifications.delete(cascadeId);
        notification.close();
      }
    }
  };
  WebNotificationService = class {
    constructor(permissionRequestManager, storageService, extensionApi, stateStore) {
      this.permissionRequestManager = permissionRequestManager;
      this.storageService = storageService;
      this.onNavigate = onNavigate;
      this.extensionApi = extensionApi;
      this.stateStore = stateStore;
      this.sentNotificationIds = new Set();
      this.tracker = new ActiveNotificationTracker();
      this.JSC$21604_activeNotifications = new Map();
      this.isAwaitingEmbeddedPermissionRequest = this.requiresPwaInstall = false;
      this.pendingNotificationOptions = null;
      this.pendingEmbeddedPermissionResolvers = [];
      this.isEmbedded = isInIframe();
      if (this.extensionApi) {
        this.extensionApi
          .getBrowserNotificationPermissionState({})
          .then((result) => {
            this.notificationPermission = result.permission ?? "denied";
          })
          .catch((error) => {
            console.error("[WebNotificationService] Failed to get permission state:", error);
            this.notificationPermission = "denied";
          });
      } else {
        if (this.isEmbedded) {
          subscribeIframeMessages((message) => {
            if (
              hasJspbMessageField(message, getJspbOneofField(message, hostMessageOneofFields, 7))
            ) {
              var permissionState = getJspbOneofMessageOrDefault(
                message,
                NotificationPermissionStateMessage,
                7
              );
              message = this.isAwaitingEmbeddedPermissionRequest;
              let pendingNotificationOptions = this.pendingNotificationOptions,
                pendingEmbeddedPermissionResolvers = this.pendingEmbeddedPermissionResolvers;
              this.isAwaitingEmbeddedPermissionRequest = false;
              this.pendingNotificationOptions = null;
              this.pendingEmbeddedPermissionResolvers = [];
              this.notificationPermission =
                getStringFieldWithDefault(permissionState, 1) ?? "default";
              this.requiresPwaInstall =
                coerceJspbBoolean(getJspbField(permissionState, 2)) ?? false;
              console.log(
                "[WebNotificationService] Received permission state from parent:",
                this.notificationPermission,
                "requiresPwaInstall:",
                this.requiresPwaInstall
              );
              permissionState =
                this.notificationPermission === "denied"
                  ? false
                  : this.notificationPermission === "granted"
                    ? true
                    : undefined;
              for (let resolve of pendingEmbeddedPermissionResolvers) resolve(permissionState);
              if (this.notificationPermission === "denied" && message) {
                this.stateStore?.setEnableNotificationsForSpecialEvents(false);
              } else {
                if (
                  this.notificationPermission === "granted" &&
                  message &&
                  pendingNotificationOptions
                ) {
                  this.sendNotification(pendingNotificationOptions);
                }
              }
            }
          });
          postHostMessage(createPermissionQueryMessage());
        } else {
          if (typeof Notification !== "undefined") {
            this.notificationPermission = Notification.permission;
          }
        }
      }
    }
    async playSound(options) {
      await playAgentNotificationSound(options.soundFile, this.stateStore);
    }
    requestPermission() {
      if (this.requiresPwaInstall) {
        promptPwaInstallForNotifications(this);
        return Promise.resolve(undefined);
      }
      if (this.extensionApi)
        return this.notificationPermission === "granted"
          ? Promise.resolve(true)
          : this.notificationPermission === "denied"
            ? Promise.resolve(false)
            : this.notificationPermission === undefined
              ? Promise.resolve(undefined)
              : this.extensionApi
                  .requestBrowserNotificationPermission({})
                  .then((result) => {
                    this.notificationPermission = result = result.permission ?? "denied";
                    return result === "denied" ? false : result === "granted" ? true : undefined;
                  })
                  .catch(() => {});
      if (this.isEmbedded) {
        let promise = new Promise((resolve) => {
          this.pendingEmbeddedPermissionResolvers.push(resolve);
        });
        postHostMessage(createNotificationPermissionRequest());
        return promise;
      }
      if (typeof Notification === "undefined") return Promise.resolve(undefined);
      this.notificationPermission = Notification.permission;
      return this.notificationPermission === "default" &&
        typeof Notification.requestPermission === "function"
        ? Notification.requestPermission()
            .then((notificationPermission) => {
              this.notificationPermission = notificationPermission;
              return notificationPermission === "denied"
                ? false
                : notificationPermission === "granted"
                  ? true
                  : undefined;
            })
            .catch(() => {})
        : Promise.resolve(this.notificationPermission !== "denied");
    }
    async sendNotification(pendingNotificationOptions) {
      var data = identity;
      if (
        (this.stateStore?.getEnableNotificationsForSpecialEvents() ?? true) &&
        !this.sentNotificationIds.has(pendingNotificationOptions.id)
      )
        if (this.requiresPwaInstall) promptPwaInstallForNotifications(this);
        else {
          if (!(this.extensionApi || this.isEmbedded || typeof Notification === "undefined")) {
            this.notificationPermission = Notification.permission;
          }
          var didAskForPermission = !!this.storageService.get("didAskForNotificationPermission");
          if (!(this.notificationPermission !== "default" || didAskForPermission)) {
            this.storageService.store("didAskForNotificationPermission", "true");
            if (this.extensionApi) {
              this.notificationPermission =
                data(await this.extensionApi.requestBrowserNotificationPermission({})).permission ??
                "denied";
            } else {
              this.permissionRequestManager.requestPermission({
                id: "notifications",
                title: "Enable Notifications",
                message: "Get notified when the agent needs your attention or completes a task.",
                actions: [
                  {
                    label: "Block",
                    style: "outline",
                    onClick: () => {
                      this.permissionRequestManager.dismissPermission("notifications");
                      this.stateStore?.setEnableNotificationsForSpecialEvents(false);
                    },
                  },
                  {
                    label: "Allow",
                    style: "primary",
                    onClick: () => {
                      if (this.isEmbedded) {
                        this.isAwaitingEmbeddedPermissionRequest = true;
                        this.pendingNotificationOptions = pendingNotificationOptions;
                        postHostMessage(createNotificationPermissionRequest());
                        this.permissionRequestManager.dismissPermission("notifications");
                      } else {
                        Notification.requestPermission().then((notificationPermission) => {
                          this.notificationPermission = notificationPermission;
                          this.permissionRequestManager.dismissPermission("notifications");
                          if (notificationPermission === "granted") {
                            this.sendNotification(pendingNotificationOptions);
                          } else {
                            this.stateStore?.setEnableNotificationsForSpecialEvents(false);
                          }
                        });
                      }
                    },
                  },
                ],
              });
            }
          }
          if (this.notificationPermission === "granted") {
            this.sentNotificationIds.add(pendingNotificationOptions.id);
            var silent =
              pendingNotificationOptions.silent ??
              (isSpecialEventSoundEnabled(this.stateStore) || isVoiceSessionActive());
            if (this.extensionApi) {
              if (!(typeof document !== "undefined" && document.hasFocus()))
                this.extensionApi
                  .showBrowserNotification({
                    payload: {
                      id: pendingNotificationOptions.id,
                      title: pendingNotificationOptions.title,
                      body: pendingNotificationOptions.body,
                      silent: silent,
                      cascadeId: pendingNotificationOptions.payload?.cascadeId,
                      path: pendingNotificationOptions.payload?.cascadeId
                        ? `/c/${pendingNotificationOptions.payload.cascadeId}`
                        : undefined,
                    },
                  })
                  .catch((error) => {
                    console.error("[WebNotificationService] Failed to show notification:", error);
                  });
            } else if (this.isEmbedded) {
              let payload = setNotificationPayloadSilent(
                setNotificationPayloadBody(
                  setNotificationPayloadId(
                    new NotificationPayloadMessage(),
                    pendingNotificationOptions.id
                  ).setTitle(pendingNotificationOptions.title),
                  pendingNotificationOptions.body
                ),
                silent
              );
              if (pendingNotificationOptions.payload?.cascadeId) {
                payload.setCascadeId(pendingNotificationOptions.payload.cascadeId);
                setStringField(payload, 5, `/c/${pendingNotificationOptions.payload.cascadeId}`);
              }
              postHostMessage(
                setIframeShowNotification(
                  new IframeMessage(),
                  createShowNotificationMessage(payload)
                )
              );
            } else if (typeof document === "undefined" || !document.hasFocus()) {
              try {
                var notification = new Notification(pendingNotificationOptions.title, {
                  body: pendingNotificationOptions.body,
                  silent: silent,
                  tag: pendingNotificationOptions.id,
                });
              } catch (error) {
                if (!(error instanceof TypeError)) throw error;
                let cascadeId = pendingNotificationOptions.payload?.cascadeId;
                data = cascadeId
                  ? {
                      cascadeId: cascadeId,
                      path: `/c/${cascadeId}`,
                    }
                  : undefined;
                let notificationOptions = {
                  body: pendingNotificationOptions.body,
                  silent: silent,
                  tag: pendingNotificationOptions.id,
                };
                if (data) {
                  notificationOptions.data = data;
                }
                navigator.serviceWorker
                  ?.getRegistration?.()
                  ?.then((result) =>
                    result?.showNotification(pendingNotificationOptions.title, notificationOptions)
                  )
                  .catch(() => {});
                return;
              }
              if (pendingNotificationOptions.payload?.cascadeId) {
                this.tracker.track(pendingNotificationOptions.payload.cascadeId, notification);
              }
              this.JSC$21604_activeNotifications.set(pendingNotificationOptions.id, notification);
              notification.onclose = () => {
                if (
                  this.JSC$21604_activeNotifications.get(pendingNotificationOptions.id) ===
                  notification
                ) {
                  this.JSC$21604_activeNotifications.delete(pendingNotificationOptions.id);
                }
              };
              notification.onclick = () => {
                window.focus();
                if (pendingNotificationOptions.payload?.cascadeId)
                  this.onNavigate(pendingNotificationOptions.payload.cascadeId);
                if (
                  this.JSC$21604_activeNotifications.get(pendingNotificationOptions.id) ===
                  notification
                ) {
                  this.JSC$21604_activeNotifications.delete(pendingNotificationOptions.id);
                }
                notification.close();
              };
            }
          }
        }
    }
    async clearNotifications(cascadeId) {
      if (!this.extensionApi)
        if (this.isEmbedded) {
          var iframeMessage = new IframeMessage();
          cascadeId = new ClearNotificationsMessage().setCascadeId(cascadeId);
          iframeMessage = setOneofMessageField(
            iframeMessage,
            19,
            hostMessageOneofFields,
            cascadeId
          );
          postHostMessage(iframeMessage);
        } else this.tracker.clear(cascadeId);
    }
    async openPreferences() {
      console.log("[WebNotificationService] openSystemPreferences is a no-op in browser");
    }
  };
  DEFAULT_GITHUB_POLICIES = {
    policies: {
      "github.com": {
        org: [
          {
            name: {
              anyOf: ["*"],
            },
            repo: [
              {
                name: {
                  anyOf: ["*"],
                },
                allowCreateIssue: true,
                allowCreatePr: true,
                allowReadContents: true,
                issues: [
                  {
                    number: {
                      anyOf: ["*"],
                    },
                    policy: {
                      actions: ["read"],
                    },
                  },
                ],
                pulls: [
                  {
                    number: {
                      anyOf: ["*"],
                    },
                    policy: {
                      actions: ["read"],
                    },
                  },
                ],
                branches: [
                  {
                    name: {
                      anyOf: ["fix-*", "feature-*"],
                    },
                    policy: {
                      actions: ["create"],
                    },
                  },
                ],
                allowReadWorkflow: true,
                workflows: [],
              },
            ],
          },
        ],
      },
    },
  };
  GITHUB_PAT_ENV_REGEX = RegExp("^PERMISSIONED_GITHUB__GH_TOKEN=(.*)$", "m");
  GitHubTokenValidationError = class GitHubTokenValidationError extends Error {};
  GitHubPatSettingsSection = () => {
    var fileSystemProvider = React.useContext(FileSystemProvidersContext).get("") ?? null,
      [token, setToken] = React.useState(""),
      [token2, setToken2] = React.useState(""),
      [showToken, setShowToken] = React.useState(false),
      [envFileUri, setEnvFileUri] = React.useState(null),
      [, setIsSaving] = React.useState(false),
      [errorMessage, setErrorMessage] = React.useState(null),
      [validatedToken, setValidatedToken] = React.useState(null),
      authenticatedUsername =
        validatedToken && validatedToken.token === token2 ? validatedToken.username : "",
      loadToken = React.useCallback(async () => {
        if (fileSystemProvider && fileSystemProvider.getHomeDirUri && fileSystemProvider.readFile)
          try {
            let dotEnvUri = `${await fileSystemProvider.getHomeDirUri()}/.env`;
            setEnvFileUri(dotEnvUri);
            try {
              await fileSystemProvider.stat(dotEnvUri);
            } catch (error) {
              setToken("");
              setToken2("");
              return;
            }
            let file = await fileSystemProvider.readFile(dotEnvUri),
              match = new TextDecoder().decode(file).match(GITHUB_PAT_ENV_REGEX);
            if (match) {
              setToken(match[1]);
              setToken2(match[1]);
            } else {
              setToken("");
              setToken2("");
            }
          } catch (error) {
            undefined;
            console.error("Failed to load GitHub PAT token:", error);
            setErrorMessage("Failed to load token from ~/.env");
          }
      }, [fileSystemProvider]);
    React.useEffect(() => {
      loadToken();
    }, [loadToken]);
    React.useEffect(() => {
      if (token2 && validatedToken?.token !== token2) {
        var isCancelled = false;
        validateGitHubToken(token2).then(
          (username) => {
            if (!isCancelled) {
              setValidatedToken({
                token: token2,
                username: username,
              });
            }
          },
          (validationError) => {
            if (!isCancelled) {
              console.error("Failed to validate saved GitHub PAT token:", validationError);
              setErrorMessage(
                validationError instanceof GitHubTokenValidationError
                  ? validationError.message
                  : "Failed to validate the saved GitHub token."
              );
            }
          }
        );
        return () => {
          isCancelled = true;
        };
      }
    }, [token2, validatedToken]);
    React.useEffect(() => {
      if (fileSystemProvider && envFileUri && fileSystemProvider.watch) {
        var watcher = null,
          changeSubscription = null;
        try {
          watcher = fileSystemProvider.watch(envFileUri, {
            excludes: [],
          });
          changeSubscription = fileSystemProvider.onDidChangeFile((fileChanges) => {
            if (fileChanges.some((item) => item.resource === envFileUri)) {
              loadToken();
            }
          });
        } catch (error) {
          console.error("Failed to setup file watcher for ~/.env:", error);
        }
        return () => {
          watcher?.dispose();
          changeSubscription?.dispose();
        };
      }
    }, [fileSystemProvider, envFileUri, loadToken]);
    var handleBlur = React.useCallback(async () => {
      if (fileSystemProvider && envFileUri && (token !== token2 || errorMessage)) {
        setIsSaving(true);
        setErrorMessage(null);
        try {
          let username = "";
          if (token) {
            username = await validateGitHubToken(token);
          }
          var existingContent = "";
          try {
            var A = await fileSystemProvider.readFile(envFileUri);
            existingContent = new TextDecoder().decode(A);
          } catch (error) {}
          {
            A = `PERMISSIONED_GITHUB__GH_TOKEN=${token}`;
            let tokenLineRegex = RegExp("^PERMISSIONED_GITHUB__GH_TOKEN=.*$", "m");
            if (tokenLineRegex.test(existingContent))
              var updatedContent = existingContent.replace(tokenLineRegex, A);
            else if (existingContent) {
              let newline = existingContent.endsWith("\n") ? "" : "\n";
              updatedContent = `${existingContent}${newline}${A}`;
            } else updatedContent = A;
          }
          if (updatedContent && !updatedContent.endsWith("\n")) {
            updatedContent += "\n";
          }
          let encodedContent = new TextEncoder().encode(updatedContent);
          if (fileSystemProvider.writeToHomeDotEnv)
            await fileSystemProvider.writeToHomeDotEnv(encodedContent);
          else throw Error("No method available to save GitHub token");
          setToken2(token);
          setValidatedToken(
            username
              ? {
                  token: token,
                  username: username,
                }
              : null
          );
        } catch (error) {
          undefined;
          console.error("Failed to save GitHub PAT token:", error);
          setErrorMessage(
            error instanceof GitHubTokenValidationError
              ? error.message
              : "Failed to save token to ~/.env"
          );
        } finally {
          setIsSaving(false);
        }
      }
    }, [fileSystemProvider, envFileUri, token, token2, errorMessage]);
    return (
      <SettingsSection
        title="GitHub Personal Access Token"
        subtitle={
          <>
            {"Validated with GitHub and stored in"}{" "}
            <code className="bg-muted px-1 py-0.5 rounded text-[11px] font-mono">~/.env</code>
            {
              ". It is not visible in the agent's sandbox and is shared across all your projects."
            }{" "}
            <a
              href="https://github.com/settings/tokens"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link hover:underline cursor-pointer font-medium"
            >
              Create a token
            </a>
            .
          </>
        }
      >
        <SettingsCard>
          <div className="p-3 flex flex-col gap-2">
            <div className="flex items-center w-full rounded-md border border-border bg-muted px-2 focus-within:ring-1 focus-within:ring-ring transition-shadow">
              <input
                type="text"
                value={token}
                onChange={(event) => {
                  setToken(event.target.value);
                }}
                onBlur={handleBlur}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.currentTarget.blur();
                  }
                }}
                placeholder="(empty)"
                autoComplete="off"
                style={{
                  WebkitTextSecurity: showToken ? "none" : "disc",
                }}
                className="flex-1 min-w-0 border-none bg-transparent py-1.5 text-sm text-foreground placeholder:text-placeholder outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  setShowToken(!showToken);
                }}
                className="text-muted-foreground hover:text-foreground cursor-pointer border-none bg-transparent flex items-center justify-center p-1 shrink-0"
                aria-label={showToken ? "Hide token" : "Show token"}
                title={showToken ? "Hide token" : "Show token"}
              >
                <SymbolIcon name={showToken ? "visibility_off" : "visibility"} size={16} />
              </button>
            </div>
            {authenticatedUsername && !errorMessage && (
              <div className="text-sm text-muted-foreground">
                {"Authenticated as"}{" "}
                <code className="bg-muted px-1 py-0.5 rounded text-[11px] font-mono text-foreground">
                  {authenticatedUsername}
                </code>
              </div>
            )}
            {errorMessage && <div className="text-sm text-destructive">{errorMessage}</div>}
          </div>
        </SettingsCard>
      </SettingsSection>
    );
  };
  githubNodeIdCounter = 0;
  nextGitHubNodeId = () => `gh-node-${githubNodeIdCounter++}`;
  parseScopePatterns = (input) => {
    input = input
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    return input.length > 0 ? input : ["*"];
  };
  assignPolicyNodeIds = (policyConfig) => {
    var policies = {};
    for (let [policyKey, policy] of Object.entries(policyConfig.policies))
      policies[policyKey] = {
        org: (policy.org ?? []).map((item) => ({
          ...item,
          id: item.id ?? nextGitHubNodeId(),
          repo: (item.repo ?? []).map((item) => ({
            ...item,
            id: item.id ?? nextGitHubNodeId(),
            issues: item.issues?.map((issue) => ({
              ...issue,
              id: issue.id ?? nextGitHubNodeId(),
            })),
            pulls: item.pulls?.map((pull) => ({
              ...pull,
              id: pull.id ?? nextGitHubNodeId(),
            })),
            branches: item.branches?.map((branch) => ({
              ...branch,
              id: branch.id ?? nextGitHubNodeId(),
            })),
            workflows: item.workflows?.map((workflow) => ({
              ...workflow,
              id: workflow.id ?? nextGitHubNodeId(),
            })),
          })),
        })),
      };
    return {
      policies: policies,
    };
  };
  nextDefaultOrgName = (orgs) => {
    for (var index = 1; ;) {
      let candidateName = `new-org-${index}`;
      if (!orgs.some((item) => item.name?.anyOf?.includes(candidateName))) return candidateName;
      index++;
    }
  };
  nextDefaultRepoName = (repos) => {
    for (var index = 1; ;) {
      let candidateName = `new-repo-${index}`;
      if (!repos.some((item) => item.name?.anyOf?.includes(candidateName))) return candidateName;
      index++;
    }
  };
  availableActions = ["read", "update"];
  availableActions2 = ["read", "update", "merge", "approve"];
  availableActions3 = ["create", "update", "delete"];
  GitHubActionSelect = ({
    ariaLabel: ariaLabel,
    availableActions: availableActions,
    activeActions: activeActions,
    onToggleAction: onToggleAction,
  }) => {
    var [isOpen, setIsOpen] = React.useState(false),
      ref = React.useRef(null);
    React.useEffect(() => {
      if (isOpen) {
        var handleMouseDown = (event) => {
          if (ref.current && !ref.current.contains(event.target)) {
            setIsOpen(false);
          }
        };
        document.addEventListener("mousedown", handleMouseDown);
        return () => {
          document.removeEventListener("mousedown", handleMouseDown);
        };
      }
    }, [isOpen]);
    var selectedActions = availableActions.filter((item) => activeActions.includes(item)),
      buttonLabel =
        selectedActions.length > 0 ? selectedActions.map(capitalizeWord).join(", ") : "No access";
    return (
      <div ref={ref} className="relative">
        <button
          type="button"
          aria-label={ariaLabel}
          aria-expanded={isOpen}
          onClick={() => {
            setIsOpen((prev) => !prev);
          }}
          className="flex items-center justify-between gap-1 min-w-[10rem] border border-border rounded bg-muted px-2 py-0.5 text-sm cursor-pointer focus:outline-none focus:ring-1 focus:ring-ring"
        >
          <span
            className={selectedActions.length > 0 ? "text-foreground" : "text-muted-foreground"}
          >
            {buttonLabel}
          </span>
          <SymbolIcon name="keyboard_arrow_down" size={16} />
        </button>
        {isOpen && (
          <div className="absolute left-0 top-full z-10 mt-1 flex flex-col gap-0.5 rounded-md border border-border bg-card p-2 shadow-md min-w-[10rem]">
            {availableActions.map((item) => (
              <label
                key={item}
                className="flex items-center gap-2 cursor-pointer select-none rounded px-1 py-0.5 hover:bg-muted"
              >
                <input
                  type="checkbox"
                  checked={activeActions.includes(item)}
                  onChange={() => {
                    onToggleAction(item);
                  }}
                  className="accent-primary rounded border-border h-4 w-4"
                />
                <span className="capitalize">{item}</span>
              </label>
            ))}
          </div>
        )}
      </div>
    );
  };
  GitHubPolicyRuleRow = ({
    scope: scope,
    scopeAriaLabel: scopeAriaLabel,
    actionsAriaLabel: actionsAriaLabel,
    availableActions: availableActions,
    activeActions: activeActions,
    onCommitScope: onCommitScope,
    onToggleAction: onToggleAction,
    onDelete: onDelete,
  }) => {
    var [value, setValue] = React.useState(scope);
    return (
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] text-foreground">Agent can</span>
        <GitHubActionSelect
          ariaLabel={actionsAriaLabel}
          availableActions={availableActions}
          activeActions={activeActions}
          onToggleAction={onToggleAction}
        />
        <span className="text-[11px] text-foreground">for</span>
        <input
          type="text"
          value={value}
          aria-label={scopeAriaLabel}
          onChange={(event) => {
            setValue(event.target.value);
          }}
          onBlur={() => {
            onCommitScope(parseScopePatterns(value));
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.currentTarget.blur();
            }
          }}
          className="w-40 border border-border rounded bg-muted px-2 py-0.5 text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-1 focus:ring-ring"
        />
        <button
          type="button"
          onClick={onDelete}
          aria-label="Remove policy"
          className="text-muted-foreground hover:text-destructive cursor-pointer border-none bg-transparent flex items-center justify-center p-1 shrink-0"
        >
          <SymbolIcon name="delete" size={16} />
        </button>
      </div>
    );
  };
  GitHubWorkflowRuleRow = ({
    workflowsValue: workflowsValue,
    refsValue: refsValue,
    onCommitWorkflows: onCommitWorkflows,
    onCommitRefs: onCommitRefs,
    onDelete: onDelete,
  }) => {
    var [value, setValue] = React.useState(workflowsValue),
      [value2, setValue2] = React.useState(refsValue),
      parseList = (rawValue) =>
        rawValue
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);
    workflowsValue = (event) => {
      if (event.key === "Enter") {
        event.currentTarget.blur();
      }
    };
    return (
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] text-foreground">Agent can run</span>
        <input
          type="text"
          value={value}
          aria-label="Workflow files"
          onChange={(event) => {
            setValue(event.target.value);
          }}
          onBlur={() => {
            onCommitWorkflows(parseList(value));
          }}
          onKeyDown={workflowsValue}
          className="w-40 border border-border rounded bg-muted px-2 py-0.5 text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-1 focus:ring-ring"
          placeholder="e.g. ci.yml,deploy.yml or *"
        />
        <span className="text-[11px] text-foreground">at ref</span>
        <input
          type="text"
          value={value2}
          aria-label="Workflow refs"
          onChange={(event) => {
            setValue2(event.target.value);
          }}
          onBlur={() => {
            onCommitRefs(parseList(value2));
          }}
          onKeyDown={workflowsValue}
          className="w-40 border border-border rounded bg-muted px-2 py-0.5 text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-1 focus:ring-ring"
          placeholder="e.g. main,dev or *"
        />
        <button
          type="button"
          onClick={onDelete}
          aria-label="Remove policy"
          className="text-muted-foreground hover:text-destructive cursor-pointer border-none bg-transparent flex items-center justify-center p-1 shrink-0"
        >
          <SymbolIcon name="delete" size={16} />
        </button>
      </div>
    );
  };
  GitHubRepoPolicyEditor = ({ repo: repo, onChange: onChange, onDelete: onDelete }) => {
    var [value, setValue] = React.useState(repo.name?.anyOf?.join(", ") || ""),
      issues = repo.issues ?? [],
      pulls = repo.pulls ?? [],
      branches = repo.branches ?? [],
      workflows = repo.workflows ?? [],
      toggleAction = (actions, action) =>
        actions.includes(action) ? actions.filter((item) => item !== action) : [...actions, action],
      updateIssueRule = (index, updatedRule) => {
        var issues2 = [...issues];
        issues2[index] = updatedRule;
        onChange({
          ...repo,
          issues: issues2,
        });
      },
      deleteIssueRule = (index2) => {
        var nextIssues = issues.filter((item, index) => index !== index2);
        onChange({
          ...repo,
          issues: nextIssues.length > 0 ? nextIssues : undefined,
        });
      },
      deletePullRule = (index2) => {
        var nextPulls = pulls.filter((item, index) => index !== index2);
        onChange({
          ...repo,
          pulls: nextPulls.length > 0 ? nextPulls : undefined,
        });
      },
      updateBranchRule = (index, updatedRule) => {
        var branches2 = [...branches];
        branches2[index] = updatedRule;
        onChange({
          ...repo,
          branches: branches2,
        });
      },
      deleteBranchRule = (index2) => {
        var nextBranches = branches.filter((item, index) => index !== index2);
        onChange({
          ...repo,
          branches: nextBranches.length > 0 ? nextBranches : undefined,
        });
      },
      updateWorkflowRule = (index, updatedRule) => {
        var workflows2 = [...workflows];
        workflows2[index] = updatedRule;
        onChange({
          ...repo,
          workflows: workflows2,
        });
      },
      deleteWorkflowRule = (index2) => {
        var nextWorkflows = workflows.filter((item, index) => index !== index2);
        onChange({
          ...repo,
          workflows: nextWorkflows.length > 0 ? nextWorkflows : undefined,
        });
      };
    return (
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-foreground">Repositories</span>
              <input
                type="text"
                value={value}
                onChange={(event) => {
                  setValue(event.target.value);
                }}
                onBlur={() => {
                  onChange({
                    ...repo,
                    name: {
                      anyOf: parseScopePatterns(value),
                    },
                  });
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.currentTarget.blur();
                  }
                }}
                className="border border-border rounded bg-muted px-2 py-0.5 text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-1 focus:ring-ring"
                placeholder="e.g. jetski or *"
              />
            </div>
            {onDelete && (
              <button
                type="button"
                onClick={onDelete}
                aria-label="Delete repository policy"
                className="text-muted-foreground hover:text-destructive cursor-pointer border-none bg-transparent flex items-center justify-center p-1 shrink-0"
              >
                <SymbolIcon name="delete" size={16} />
              </button>
            )}
          </div>
          <span className="text-[11px] text-muted-foreground">
            A comma-separated list like repo-a, repo-b, or * for all.
          </span>
        </div>
        <div className="flex flex-col gap-4 text-sm">
          <div
            className="flex flex-col gap-3 rounded-lg border border-border bg-muted p-4"
            data-section="contents"
          >
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-semibold text-foreground">Contents</span>
              <span className="text-[11px] text-muted-foreground">
                Read access to code, refs, commits, and other repository contents.
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 mt-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] font-semibold text-foreground">Read access</span>
                <span className="text-[11px] text-muted-foreground">
                  Toggle this on to enable read access on contents.
                </span>
              </div>
              <ToggleSwitch
                size="small"
                checked={repo.allowReadContents || false}
                onCheckedChange={(allowReadContents) => {
                  onChange({
                    ...repo,
                    allowReadContents: allowReadContents,
                  });
                }}
              />
            </div>
          </div>
          <div
            className="flex flex-col gap-3 rounded-lg border border-border bg-muted p-4"
            data-section="issues"
          >
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-semibold text-foreground">Issues</span>
              <span className="text-[11px] text-muted-foreground">
                Allow creating issues and grant access to specific issues.
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 mt-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] font-semibold text-foreground">Issue creation</span>
                <span className="text-[11px] text-muted-foreground">
                  Toggle this on to allow creating new issues.
                </span>
              </div>
              <ToggleSwitch
                size="small"
                checked={repo.allowCreateIssue || false}
                onCheckedChange={(allowCreateIssue) => {
                  onChange({
                    ...repo,
                    allowCreateIssue: allowCreateIssue,
                  });
                }}
              />
            </div>
            <div className="flex flex-col gap-0.5 mt-3">
              <span className="text-[11px] font-semibold text-foreground">Access rules</span>
              <span className="text-[11px] text-muted-foreground">
                {
                  "Grant the selected actions on the listed issue numbers \u2014 a comma-separated list like 1, 2, 3, or * for all."
                }
              </span>
            </div>
            {issues.map((item, index) => (
              <GitHubPolicyRuleRow
                key={item.id ?? index}
                scope={item.number?.anyOf?.join(", ") || ""}
                scopeAriaLabel="Issue numbers"
                actionsAriaLabel="Issue actions"
                availableActions={availableActions}
                activeActions={item.policy?.actions || []}
                onCommitScope={(anyOf) => {
                  updateIssueRule(index, {
                    ...item,
                    number: {
                      anyOf: anyOf,
                    },
                  });
                }}
                onToggleAction={(action) => {
                  updateIssueRule(index, {
                    ...item,
                    policy: {
                      actions: toggleAction(item.policy?.actions || [], action),
                    },
                  });
                }}
                onDelete={() => {
                  deleteIssueRule(index);
                }}
              />
            ))}
            <button
              className="self-start text-sm text-link hover:underline cursor-pointer border-none bg-transparent font-medium"
              onClick={() => {
                onChange({
                  ...repo,
                  issues: [
                    ...issues,
                    {
                      id: nextGitHubNodeId(),
                      number: {
                        anyOf: ["*"],
                      },
                      policy: {
                        actions: ["read"],
                      },
                    },
                  ],
                });
              }}
            >
              + Add issue policy
            </button>
          </div>
          <div
            className="flex flex-col gap-3 rounded-lg border border-border bg-muted p-4"
            data-section="pulls"
          >
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-semibold text-foreground">Pull requests</span>
              <span className="text-[11px] text-muted-foreground">
                Allow opening pull requests and grant access to specific PRs.
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 mt-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] font-semibold text-foreground">
                  Pull request creation
                </span>
                <span className="text-[11px] text-muted-foreground">
                  Toggle this on to allow creating new pull requests.
                </span>
              </div>
              <ToggleSwitch
                size="small"
                checked={repo.allowCreatePr || false}
                onCheckedChange={(allowCreatePr) => {
                  onChange({
                    ...repo,
                    allowCreatePr: allowCreatePr,
                  });
                }}
              />
            </div>
            <div className="flex flex-col gap-0.5 mt-3">
              <span className="text-[11px] font-semibold text-foreground">Access rules</span>
              <span className="text-[11px] text-muted-foreground">
                {
                  "Grant the selected actions on the listed pull request numbers \u2014 a comma-separated list like 1, 2, 3, or * for all."
                }
              </span>
            </div>
            {pulls.map((item, index) => (
              <GitHubPolicyRuleRow
                key={item.id ?? index}
                scope={item.number?.anyOf?.join(", ") || ""}
                scopeAriaLabel="Pull request numbers"
                actionsAriaLabel="Pull request actions"
                availableActions={availableActions2}
                activeActions={item.policy?.actions || []}
                onCommitScope={(anyOf) => {
                  anyOf = {
                    ...item,
                    number: {
                      anyOf: anyOf,
                    },
                  };
                  var pulls2 = [...pulls];
                  pulls2[index] = anyOf;
                  onChange({
                    ...repo,
                    pulls: pulls2,
                  });
                }}
                onToggleAction={(action) => {
                  action = {
                    ...item,
                    policy: {
                      actions: toggleAction(item.policy?.actions || [], action),
                    },
                  };
                  var pulls2 = [...pulls];
                  pulls2[index] = action;
                  onChange({
                    ...repo,
                    pulls: pulls2,
                  });
                }}
                onDelete={() => {
                  deletePullRule(index);
                }}
              />
            ))}
            <button
              className="self-start text-sm text-link hover:underline cursor-pointer border-none bg-transparent font-medium"
              onClick={() => {
                onChange({
                  ...repo,
                  pulls: [
                    ...pulls,
                    {
                      id: nextGitHubNodeId(),
                      number: {
                        anyOf: ["*"],
                      },
                      policy: {
                        actions: ["read"],
                      },
                    },
                  ],
                });
              }}
            >
              + Add pull request policy
            </button>
          </div>
          <div
            className="flex flex-col gap-3 rounded-lg border border-border bg-muted p-4"
            data-section="branches"
          >
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-semibold text-foreground">Remote branches</span>
              <span className="text-[11px] text-muted-foreground">
                Grant create, update, or delete access to specific branches.
              </span>
            </div>
            <div className="flex flex-col gap-0.5 mt-3">
              <span className="text-[11px] font-semibold text-foreground">Access rules</span>
              <span className="text-[11px] text-muted-foreground">
                {
                  "Grant the selected actions on the listed branch names \u2014 a comma-separated list like main, dev, prod (glob patterns like fix-* allowed), or * for all."
                }
              </span>
            </div>
            {branches.map((item, index) => (
              <GitHubPolicyRuleRow
                key={item.id ?? index}
                scope={item.name?.anyOf?.join(", ") || ""}
                scopeAriaLabel="Branch names"
                actionsAriaLabel="Branch actions"
                availableActions={availableActions3}
                activeActions={item.policy?.actions || []}
                onCommitScope={(anyOf) => {
                  updateBranchRule(index, {
                    ...item,
                    name: {
                      anyOf: anyOf,
                    },
                  });
                }}
                onToggleAction={(action) => {
                  updateBranchRule(index, {
                    ...item,
                    policy: {
                      actions: toggleAction(item.policy?.actions || [], action),
                    },
                  });
                }}
                onDelete={() => {
                  deleteBranchRule(index);
                }}
              />
            ))}
            <button
              className="self-start text-sm text-link hover:underline cursor-pointer border-none bg-transparent font-medium"
              onClick={() => {
                onChange({
                  ...repo,
                  branches: [
                    ...branches,
                    {
                      id: nextGitHubNodeId(),
                      name: {
                        anyOf: ["*"],
                      },
                      policy: {
                        actions: ["create"],
                      },
                    },
                  ],
                });
              }}
            >
              + Add branch policy
            </button>
          </div>
          <div
            className="flex flex-col gap-3 rounded-lg border border-border bg-muted p-4"
            data-section="workflow"
          >
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-semibold text-foreground">Workflow runs</span>
              <span className="text-[11px] text-muted-foreground">
                Grant read access to workflow runs and allow dispatching workflows on specific files
                and refs.
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 mt-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] font-semibold text-foreground">Run visibility</span>
                <span className="text-[11px] text-muted-foreground">
                  Allow reading workflow runs (list, view, watch) across the whole repository.
                </span>
              </div>
              <ToggleSwitch
                size="small"
                checked={repo.allowReadWorkflow || false}
                onCheckedChange={(allowReadWorkflow) => {
                  onChange({
                    ...repo,
                    allowReadWorkflow: allowReadWorkflow,
                  });
                }}
              />
            </div>
            <div className="flex flex-col gap-0.5 mt-3">
              <span className="text-[11px] font-semibold text-foreground">Access rules</span>
              <span className="text-[11px] text-muted-foreground">
                {
                  "Each rule lets the agent run the listed workflow files on the listed refs \u2014 each a comma-separated list like ci.yml, deploy.yml and main, dev (glob patterns like fix-* allowed), or * for all. Both fields must be set for a rule to grant anything."
                }
              </span>
            </div>
            {workflows.map((item, index) => (
              <GitHubWorkflowRuleRow
                key={item.id ?? index}
                workflowsValue={item.path?.anyOf?.join(", ") || ""}
                refsValue={item.ref?.anyOf?.join(", ") || ""}
                onCommitWorkflows={(anyOf) => {
                  updateWorkflowRule(index, {
                    ...item,
                    path: {
                      anyOf: anyOf,
                    },
                  });
                }}
                onCommitRefs={(anyOf) => {
                  updateWorkflowRule(index, {
                    ...item,
                    ref: {
                      anyOf: anyOf,
                    },
                  });
                }}
                onDelete={() => {
                  deleteWorkflowRule(index);
                }}
              />
            ))}
            <button
              className="self-start text-sm text-link hover:underline cursor-pointer border-none bg-transparent font-medium"
              onClick={() => {
                onChange({
                  ...repo,
                  workflows: [
                    ...workflows,
                    {
                      id: nextGitHubNodeId(),
                      path: {
                        anyOf: [],
                      },
                      ref: {
                        anyOf: [],
                      },
                    },
                  ],
                });
              }}
            >
              + Add workflow run policy
            </button>
          </div>
        </div>
      </div>
    );
  };
  GitHubOrgPolicyEditor = ({ org: org, onChange: onChange, onDelete: onDelete }) => {
    var [value, setValue] = React.useState(org.name?.anyOf?.join(", ") || ""),
      deleteRepoPolicy = (index2) => {
        var repo = org.repo.filter((item, index) => index !== index2);
        onChange({
          ...org,
          repo: repo,
        });
      };
    return (
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-foreground">Organizations</span>
              <input
                type="text"
                value={value}
                onChange={(event) => {
                  setValue(event.target.value);
                }}
                onBlur={() => {
                  onChange({
                    ...org,
                    name: {
                      anyOf: parseScopePatterns(value),
                    },
                  });
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.currentTarget.blur();
                  }
                }}
                className="border border-border rounded bg-muted px-2 py-0.5 text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-1 focus:ring-ring"
                placeholder="e.g. google or *"
              />
            </div>
            {onDelete && (
              <button
                type="button"
                onClick={onDelete}
                aria-label="Delete organization policy"
                className="text-muted-foreground hover:text-destructive cursor-pointer border-none bg-transparent flex items-center justify-center p-1 shrink-0"
              >
                <SymbolIcon name="delete" size={16} />
              </button>
            )}
          </div>
          <span className="text-[11px] text-muted-foreground">
            A comma-separated list like org-a, org-b, or * for all.
          </span>
        </div>
        <div className="pl-3 flex flex-col gap-6 border-l border-border">
          {org.repo.map((repo, index) => (
            <div
              key={repo.id ?? index}
              className={index > 0 ? "border-t border-border pt-6" : undefined}
            >
              <GitHubRepoPolicyEditor
                repo={repo}
                onChange={(updatedRepo) => {
                  var repo = [...org.repo];
                  repo[index] = updatedRepo;
                  onChange({
                    ...org,
                    repo: repo,
                  });
                }}
                onDelete={
                  org.repo.length > 1
                    ? () => {
                        deleteRepoPolicy(index);
                      }
                    : undefined
                }
              />
            </div>
          ))}
          <button
            className="self-start text-sm text-link hover:underline cursor-pointer border-none bg-transparent font-medium"
            onClick={() => {
              var defaultRepoName = nextDefaultRepoName(org.repo);
              onChange({
                ...org,
                repo: [
                  ...org.repo,
                  {
                    id: nextGitHubNodeId(),
                    name: {
                      anyOf: [defaultRepoName],
                    },
                    allowCreateIssue: true,
                    allowCreatePr: true,
                    allowReadContents: true,
                    issues: [
                      {
                        id: nextGitHubNodeId(),
                        number: {
                          anyOf: ["*"],
                        },
                        policy: {
                          actions: ["read"],
                        },
                      },
                    ],
                    pulls: [
                      {
                        id: nextGitHubNodeId(),
                        number: {
                          anyOf: ["*"],
                        },
                        policy: {
                          actions: ["read"],
                        },
                      },
                    ],
                    branches: [
                      {
                        id: nextGitHubNodeId(),
                        name: {
                          anyOf: ["fix-*", "feature-*"],
                        },
                        policy: {
                          actions: ["create"],
                        },
                      },
                    ],
                    allowReadWorkflow: true,
                    workflows: [],
                  },
                ],
              });
            }}
          >
            + Add Repository policy
          </button>
        </div>
      </div>
    );
  };
  GitHubPoliciesSection = ({ grants: grants, onChangeGrants: onChangeGrants }) => {
    var settingsState = useSettingsState(),
      handleClick = usePrefValueStrict("permissionGrantsGlobal"),
      effectiveGrants = grants ?? handleClick,
      selector = useSelector(selectSettingsContextProjectId),
      hasProjectContext = !!selector && selector !== "outside-of-project",
      projectSettingsProvider = settingsState.projectSettingsProvider,
      [checked, setChecked] = React.useState(true);
    React.useEffect(() => {
      if (
        hasProjectContext &&
        projectSettingsProvider?.getProjectEnablePermissionedGithub !== undefined
      ) {
        setChecked(projectSettingsProvider.getProjectEnablePermissionedGithub(selector));
      } else {
        setChecked(true);
      }
    }, [selector, projectSettingsProvider, hasProjectContext]);
    var [githubPolicies, setGithubPolicies] = React.useState(() =>
        assignPolicyNodeIds(DEFAULT_GITHUB_POLICIES)
      ),
      ref = React.useRef(false);
    React.useEffect(() => {
      if (effectiveGrants?.allow && !ref.current) {
        ref.current = true;
        var gitHubAllowPolicies = parseGitHubAllowPolicies(effectiveGrants.allow);
        if (gitHubAllowPolicies.policies?.["github.com"]) {
          setGithubPolicies(assignPolicyNodeIds(gitHubAllowPolicies));
        } else {
          setGithubPolicies({
            policies: {
              "github.com": {
                org: [],
              },
            },
          });
        }
      }
    }, [effectiveGrants]);
    var saveGithubPolicies = React.useCallback(
      async (policies) => {
        let otherAllowRules = (effectiveGrants?.allow || []).filter(
            (item) =>
              !item.startsWith("custom(gh.") &&
              !item.startsWith("custom(git.") &&
              !item.startsWith("custom(workflow.")
          ),
          githubAllowRules = serializeGitHubPolicies(policies),
          allow = Array.from(new Set([...otherAllowRules, ...githubAllowRules]));
        policies = {
          ...effectiveGrants,
          allow: allow,
        };
        if (onChangeGrants) {
          onChangeGrants(policies);
        } else {
          await settingsState.setPrefValue("permissionGrantsGlobal", policies);
        }
      },
      [settingsState, effectiveGrants, onChangeGrants]
    );
    grants = React.useCallback(
      async (enabled) => {
        setChecked(enabled);
        if (hasProjectContext && projectSettingsProvider?.setProjectEnablePermissionedGithub) {
          await projectSettingsProvider.setProjectEnablePermissionedGithub(selector, enabled);
        }
        if (
          enabled &&
          !effectiveGrants?.allow?.some(
            (item) =>
              item.startsWith("custom(gh.") ||
              item.startsWith("custom(git.") ||
              item.startsWith("custom(workflow.")
          )
        ) {
          setGithubPolicies(assignPolicyNodeIds(DEFAULT_GITHUB_POLICIES));
          saveGithubPolicies(DEFAULT_GITHUB_POLICIES);
        }
      },
      [selector, projectSettingsProvider, hasProjectContext, effectiveGrants, saveGithubPolicies]
    );
    var handleDeleteOrg = (index2) => {
      var policy = githubPolicies.policies["github.com"];
      if (policy) {
        var remainingOrgs = policy.org.filter((item, index) => index !== index2);
        policy = {
          ...githubPolicies,
          policies: {
            ...githubPolicies.policies,
            "github.com": {
              ...policy,
              org: remainingOrgs,
            },
          },
        };
        setGithubPolicies(policy);
        saveGithubPolicies(policy);
      }
    };
    handleClick = () => {
      var policy = githubPolicies.policies["github.com"];
      if (policy) {
        var x = nextDefaultOrgName(policy.org);
        x = [
          ...policy.org,
          {
            id: nextGitHubNodeId(),
            name: {
              anyOf: [x],
            },
            repo: [
              {
                id: nextGitHubNodeId(),
                name: {
                  anyOf: ["new-repo-1"],
                },
                allowCreateIssue: true,
                allowCreatePr: true,
                allowReadContents: true,
                issues: [
                  {
                    id: nextGitHubNodeId(),
                    number: {
                      anyOf: ["*"],
                    },
                    policy: {
                      actions: ["read"],
                    },
                  },
                ],
                pulls: [
                  {
                    id: nextGitHubNodeId(),
                    number: {
                      anyOf: ["*"],
                    },
                    policy: {
                      actions: ["read"],
                    },
                  },
                ],
                branches: [
                  {
                    id: nextGitHubNodeId(),
                    name: {
                      anyOf: ["fix-*", "feature-*"],
                    },
                    policy: {
                      actions: ["create"],
                    },
                  },
                ],
                allowReadWorkflow: true,
                workflows: [],
              },
            ],
          },
        ];
        policy = {
          ...githubPolicies,
          policies: {
            ...githubPolicies.policies,
            "github.com": {
              ...policy,
              org: x,
            },
          },
        };
        setGithubPolicies(policy);
        saveGithubPolicies(policy);
      }
    };
    var githubHostPolicy = githubPolicies.policies["github.com"];
    return (
      <SettingsSection
        title="GitHub Policies"
        subtitle="Enable fine-grained GitHub permissions and define the org, repository, and resource-level access the agent is allowed to use."
        headerRight={
          hasProjectContext ? (
            <ToggleSwitch checked={checked} onCheckedChange={grants} />
          ) : undefined
        }
      >
        {checked && (
          <SettingsCard>
            <div className="flex flex-col gap-5 p-3">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-foreground">Host</span>
                <code className="bg-muted text-muted-foreground text-[11px] font-mono px-1.5 py-0.5 rounded">
                  github.com
                </code>
              </div>
              {githubHostPolicy.org.map((item, index) => (
                <div
                  key={item.id ?? index}
                  className={index > 0 ? "border-t border-border pt-5" : undefined}
                >
                  <GitHubOrgPolicyEditor
                    org={item}
                    onChange={(updatedOrg) => {
                      var policy = githubPolicies.policies["github.com"];
                      if (policy) {
                        var updatedOrgs = [...policy.org];
                        updatedOrgs[index] = updatedOrg;
                        updatedOrg = {
                          ...githubPolicies,
                          policies: {
                            ...githubPolicies.policies,
                            "github.com": {
                              ...policy,
                              org: updatedOrgs,
                            },
                          },
                        };
                        setGithubPolicies(updatedOrg);
                        saveGithubPolicies(updatedOrg);
                      }
                    }}
                    onDelete={
                      githubHostPolicy.org.length > 1
                        ? () => {
                            handleDeleteOrg(index);
                          }
                        : undefined
                    }
                  />
                </div>
              ))}
              <button
                className="self-start text-sm text-link hover:underline cursor-pointer border-none bg-transparent font-medium"
                onClick={handleClick}
              >
                + Add Organization policy
              </button>
            </div>
          </SettingsCard>
        )}
      </SettingsSection>
    );
  };
  githubComponent = ({ onBack: onBack, grants: grants, onChangeGrants: onChangeGrants }) => (
    <SettingsPageLayout
      title="GitHub Permissions"
      description="Manage fine-grained permissions for GitHub."
      onBack={onBack}
    >
      <GitHubPatSettingsSection />
      <GitHubPoliciesSection grants={grants} onChangeGrants={onChangeGrants} />
    </SettingsPageLayout>
  );
  AsyncStreamQueue = class {
    constructor() {
      this.queue = [];
      this.resolveNext = null;
      this.closed = false;
    }
    push(value) {
      if (this.resolveNext) {
        this.resolveNext({
          value: value,
          done: false,
        });
        this.resolveNext = null;
      } else {
        this.queue.push(value);
      }
    }
    close() {
      this.closed = true;
      if (this.resolveNext) {
        this.resolveNext({
          value: undefined,
          done: true,
        });
        this.resolveNext = null;
      }
    }
    [Symbol.asyncIterator]() {
      return {
        next: () =>
          this.queue.length > 0
            ? Promise.resolve({
                value: this.queue.shift(),
                done: false,
              })
            : this.closed
              ? Promise.resolve({
                  value: undefined,
                  done: true,
                })
              : new Promise((resolve) => {
                  this.resolveNext = resolve;
                }),
      };
    }
  };
  MESSAGE_PORT_MESSAGE_KINDS = new Set(["data", "done", "error"]);
  MessagePortTransport = class {
    constructor(port, sessionId, options) {
      this.port = port;
      this.sessionId = sessionId;
      this.pending = new Map();
      this.nextId = 0;
      this.disposed = false;
      this.latencyDebugEnabled = options.latencyDebugEnabled ?? false;
      this.binaryUnaryEnabled = options.binaryUnaryEnabled ?? false;
      this.idleTimeoutMs = options.idleTimeoutMs ?? 3e5;
      port.onmessage = (event) => {
        this.dispatch(event.data);
      };
      port.onmessageerror = (event) => {
        console.error("[MessagePortTransport] Undeserializable message from host:", event);
      };
    }
    dispose() {
      if (!this.disposed) {
        this.disposed = true;
        var connectError = new ConnectError("Remote Control channel closed", 14);
        for (let pendingCall of [...this.pending.values()]) pendingCall.abandon(connectError);
        this.pending.clear();
        this.port.onmessage = null;
        this.port.onmessageerror = null;
        this.port.close();
      }
    }
    dispatch(message) {
      if (
        (typeof message !== "object" || message === null
          ? 0
          : typeof message.sessionId === "string" &&
            message.sessionId.length > 0 &&
            typeof message.id === "number" &&
            typeof message.kind === "string") &&
        MESSAGE_PORT_MESSAGE_KINDS.has(message.kind)
      ) {
        if (message.sessionId !== this.sessionId)
          console.warn(
            `[MessagePortTransport] Ignoring message from stale session ${message.sessionId} (current ${this.sessionId}).`
          );
        else {
          var pendingCall = this.pending.get(message.id);
          if (pendingCall)
            if (message.kind !== "data" || message.chunk instanceof Uint8Array)
              try {
                pendingCall.handle(message);
              } catch (error) {
                failMessagePortCall(
                  this,
                  message.id,
                  pendingCall,
                  `handler threw on a '${message.kind}' message: ${String(error)}`
                );
              }
            else
              failMessagePortCall(
                this,
                message.id,
                pendingCall,
                `'data' message carried no chunk; keys present: [${Object.keys(message).join(", ")}]`
              );
        }
      } else console.warn("[MessagePortTransport] Ignoring malformed message from host:", message);
    }
    register(id, pendingCall) {
      this.pending.set(id, pendingCall);
      return pendingCall;
    }
    settle(id) {
      var pendingCall = this.pending.get(id);
      if (pendingCall) {
        if (pendingCall.idleTimer !== undefined) {
          clearTimeout(pendingCall.idleTimer);
        }
        this.pending.delete(id);
      }
    }
    async unary(method, signal, timeoutMs, requestHeaders, input) {
      if (this.disposed) throw new ConnectError("Remote Control channel closed", 14);
      var path = `/${method.parent.typeName}/${method.name}`;
      input = create(method.input, input);
      var headers = buildMessagePortHeaders(this, requestHeaders, false);
      if (this.binaryUnaryEnabled) {
        headers["content-type"] = "application/proto";
        var body = toBinary(method.input, input);
      } else {
        headers["content-type"] = "application/json";
        body = new TextEncoder().encode(toJsonString(method.input, input));
      }
      var startTimeMs = this.latencyDebugEnabled ? Date.now() : 0,
        id = ++this.nextId;
      return new Promise((resolve, reject) => {
        if (signal?.aborted) reject(new ConnectError("Request aborted", 1));
        else {
          var timeoutId,
            cleanup = () => {
              this.settle(id);
              if (timeoutId !== undefined) {
                clearTimeout(timeoutId);
              }
              if (onAbort && signal) {
                signal.removeEventListener("abort", onAbort);
              }
            },
            pendingCall = this.register(id, {
              handle: (msg) => {
                if (msg.kind === "done") {
                  cleanup();
                  reject(Error("Upstream proxy returned an empty response"));
                } else if (msg.kind === "error") {
                  cleanup();
                  reject(toUpstreamProxyError(msg));
                } else if (this.binaryUnaryEnabled || msg.chunk.length !== 0) {
                  cleanup();
                  if (this.latencyDebugEnabled && msg.headers) {
                    logRequestLatency(path, startTimeMs, Date.now(), msg.headers);
                  }
                  try {
                    let message;
                    message = this.binaryUnaryEnabled
                      ? fromBinary(method.output, msg.chunk)
                      : fromJsonString(method.output, new TextDecoder().decode(msg.chunk), {
                          ignoreUnknownFields: true,
                          registry: registry,
                        });
                    let header = new Headers();
                    for (let [key, value] of Object.entries(msg.headers ?? {}))
                      header.set(key, value);
                    resolve({
                      stream: false,
                      service: method.parent,
                      method: method,
                      header: header,
                      message: message,
                      trailer: new Headers(),
                    });
                  } catch (error) {
                    reject(error);
                  }
                } else {
                  cleanup();
                  reject(Error("Upstream proxy returned an empty response"));
                }
              },
              abandon: (error) => {
                cleanup();
                reject(error);
              },
            });
          startMessagePortIdleTimer(this, id, pendingCall);
          if (signal) {
            var onAbort = () => {
              cleanup();
              sendMessagePortCancel(this, id);
              reject(new ConnectError("Request aborted", 1));
            };
            signal.addEventListener("abort", onAbort, {
              once: true,
            });
          }
          if (timeoutMs !== undefined && timeoutMs > 0) {
            timeoutId = setTimeout(() => {
              cleanup();
              sendMessagePortCancel(this, id);
              reject(new ConnectError("Request timed out", 4));
            }, timeoutMs);
          }
          try {
            postMessageWithTransfer(this, {
              sessionId: this.sessionId,
              id: id,
              kind: "unary",
              path: path,
              headers: headers,
              body: body,
            });
          } catch (error) {
            cleanup();
            throw error;
          }
        }
      });
    }
    async stream(method, signal, timeoutMs, requestHeaders, input) {
      if (this.disposed) throw new ConnectError("Remote Control channel closed", 14);
      let path = `/${method.parent.typeName}/${method.name}`,
        headers = buildMessagePortHeaders(this, requestHeaders, true),
        firstInput;
      for await (let item of input) {
        firstInput = item;
        break;
      }
      let requestBytes = firstInput
          ? toBinary(method.input, create(method.input, firstInput))
          : new Uint8Array(0),
        body = encodeConnectEnvelope(requestBytes),
        startTimeMs = this.latencyDebugEnabled ? Date.now() : 0,
        id = ++this.nextId,
        streamState = {
          queue: new AsyncStreamQueue(),
          respHeaders: new Map(),
          firstByteTS: 0,
          chunkCount: 0,
          totalBytes: 0,
        },
        timeoutId,
        onAbort,
        cleanup = () => {
          this.settle(id);
          if (timeoutId !== undefined) {
            clearTimeout(timeoutId);
            timeoutId = undefined;
          }
          if (onAbort && signal) {
            signal.removeEventListener("abort", onAbort);
          }
        };
      this.register(id, {
        handle: (msg) => {
          if (msg.kind === "error") {
            streamState.error = toUpstreamProxyError(msg);
            cleanup();
            streamState.queue.close();
          } else {
            if (msg.headers && this.latencyDebugEnabled) {
              if (streamState.firstByteTS === 0) {
                streamState.firstByteTS = Date.now();
              }
              for (let [key, value] of Object.entries(msg.headers))
                streamState.respHeaders.set(key, value);
            }
            if (msg.kind === "data" && msg.chunk.length > 0) {
              if (streamState.firstByteTS === 0) {
                streamState.firstByteTS = Date.now();
              }
              streamState.chunkCount++;
              streamState.totalBytes += msg.chunk.length;
              streamState.queue.push(msg.chunk);
            }
            if (msg.kind === "done") {
              cleanup();
              streamState.queue.close();
            }
          }
        },
        abandon: (error) => {
          cleanup();
          streamState.error = error;
          streamState.queue.close();
        },
      });
      if (signal) {
        if (signal.aborted) {
          cleanup();
          throw new ConnectError("Request aborted", 1);
        }
        onAbort = () => {
          cleanup();
          sendMessagePortCancel(this, id);
          streamState.error = new ConnectError("Request aborted", 1);
          streamState.queue.close();
        };
        signal.addEventListener("abort", onAbort, {
          once: true,
        });
      }
      if (timeoutMs !== undefined && timeoutMs > 0) {
        timeoutId = setTimeout(() => {
          cleanup();
          sendMessagePortCancel(this, id);
          streamState.error = new ConnectError("Request timed out", 4);
          streamState.queue.close();
        }, timeoutMs);
      }
      try {
        postMessageWithTransfer(this, {
          sessionId: this.sessionId,
          id: id,
          kind: "stream",
          path: path,
          headers: headers,
          body: body,
        });
      } catch (error) {
        cleanup();
        throw error;
      }
      return {
        stream: true,
        service: method.parent,
        method: method,
        header: new Headers(),
        message: readMessagePortStream(this, id, method, path, startTimeMs, streamState, cleanup),
        trailer: new Headers(),
      };
    }
  };
  WebSocketFallbackTransport = class {
    constructor(webSocket, http, onFallback) {
      this.webSocket = webSocket;
      this.http = http;
      this.onFallback = onFallback;
      this.useHttp = false;
    }
    async call(invoke, allowFallbackAfterOpen) {
      if (!this.useHttp)
        try {
          return await invoke(this.webSocket);
        } catch (error) {
          if (!(error instanceof WebSocketDialError)) throw error;
          if (error.diagnostics.hadOpened) {
            if (!allowFallbackAfterOpen) throw error;
          } else if (!this.useHttp) {
            this.useHttp = true;
            try {
              this.onFallback?.(error.diagnostics);
            } catch {}
          }
        }
      return invoke(this.http);
    }
    unary(method, signal, timeoutMs, header, input) {
      return this.call(
        (transport) => transport.unary(method, signal, timeoutMs, header, input),
        true
      );
    }
    stream(method, signal, timeoutMs, header, input) {
      return this.call(
        (transport) => transport.stream(method, signal, timeoutMs, header, input),
        false
      );
    }
  };
  ProxyCallRequest = class extends JspbMessage {
    getUrl() {
      return getStringFieldWithDefault(this, 1);
    }
    getMethod() {
      return getStringFieldWithDefault(this, 2);
    }
    hasMethod() {
      return asJspbString(getJspbField(this, 2)) != null;
    }
  };
  serializeProxyCallRequest = createJspbBinarySerializer([
    0,
    jspbStringFieldCodec,
    -1,
    jspbMapFieldCodec,
    JSPB_STRING_MAP_FORMAT,
    jspbBytesFieldCodec,
  ]);
  ProxyCallResponse = class extends JspbMessage {
    getData() {
      var jspbField = getJspbField(this, 1, undefined, undefined, coerceToByteStringLenient);
      return jspbField == null ? emptyByteString() : jspbField;
    }
    setData(data) {
      return setJspbField(this, 1, coerceToByteString(data, false));
    }
    getStatus() {
      return getJspbIntField(this, 3) ?? 0;
    }
  };
  deserializeProxyCallResponse = createJspbBinaryDeserializer(ProxyCallResponse, [
    0,
    jspbBytesFieldCodec,
    jspbBoolFieldCodec,
    jspbInt32FieldCodec,
    jspbMapFieldCodec,
    JSPB_STRING_MAP_FORMAT,
  ]);
  ProxyServiceClient = class extends GoogDisposable {
    constructor(transportFactory) {
      super();
      this.TEST_ONLY = {
        getClient: () => this.client,
        getCallStub: () => this.callStub,
      };
      this.client = new TlpChannelClient(transportFactory);
      this.callStub = new TlpStreamingCallStub(
        () => this.client.getSocket(),
        new SerializerFactory().create(
          ProxyCallResponse,
          serializeProxyCallRequest,
          deserializeProxyCallResponse,
          {
            serializerType: undefined,
            serializer: undefined,
          }
        ),
        undefined
      );
    }
    call(request, options = {}) {
      return this.callStub.call("ProxyService.call", request, options);
    }
    dispose() {
      this.client.dispose();
    }
  };
  DEFAULT_TLP_PARAMETERS = {
    retransmissionInterval: 500,
    maxRetries: 60,
  };
  XChannelTransport = class {
    constructor() {
      this.latencyDebugEnabled = false;
      this.remoteControlVersion = "v1";
      this.binaryUnaryEnabled = false;
      this.initPromise = new Promise((resolve, reject) => {
        var handleMessage = (event) => {
            if (
              event.source === window.parent &&
              event.data &&
              event.data.type === "INITIAL_CONFIG"
            ) {
              console.log("[XChannelTransport] Received INITIAL_CONFIG:", event.data);
              clearTimeout(timeoutId);
              window.removeEventListener("message", handleMessage);
              this.parentOrigin = event.data.parentOrigin;
              var g = event.data.initialPath || "/",
                h = !!event.data.isByoa;
              if (__S.Aj !== h) {
                __S.Aj = h;
                for (let listener of set3)
                  try {
                    listener(h);
                  } catch {}
              }
              this.remoteControlVersion = event.data.remoteControlVersion || "v1";
              this.latencyDebugEnabled = event.data.latencyDebugEnabled || false;
              this.binaryUnaryEnabled = event.data.binaryUnaryEnabled ?? false;
              console.log(
                `[XChannelTransport] Unary mode: ${this.remoteControlVersion === "v2" && this.binaryUnaryEnabled ? "binary (proto)" : "json"}`
              );
              h = `${getRemoteControlBasePath() || ""}${g}`;
              window.__initialConfigReceived = true;
              if (appRouter !== null) {
                navigateReplace(g);
              } else {
                window.history.replaceState(null, "", h);
              }
              g = event.data.portSessionId;
              h = event.ports?.[0];
              if (
                event.data.messagePortEnabled &&
                this.remoteControlVersion === "v2" &&
                h &&
                typeof g === "string" &&
                g.length > 0
              ) {
                console.log("[XChannelTransport] Using MessagePort transport.");
                this.portTransport = new MessagePortTransport(h, g, {
                  latencyDebugEnabled: this.latencyDebugEnabled,
                  binaryUnaryEnabled: this.binaryUnaryEnabled,
                });
              } else {
                this.proxyServiceClient = new ProxyServiceClient(
                  createParentTlpTransportFactory(this.parentOrigin ?? "")
                );
              }
              resolve();
            }
          },
          timeoutId = setTimeout(() => {
            window.removeEventListener("message", handleMessage);
            reject(Error("Timeout waiting for INITIAL_CONFIG"));
          }, 1e4);
        window.addEventListener("message", handleMessage);
      });
    }
    async unary(method, signal, timeoutMs, header, input) {
      await this.initPromise;
      if (this.portTransport)
        return this.portTransport.unary(method, signal, timeoutMs, header, input);
      let requestMessage = create(method.input, input),
        path = `/${method.parent.typeName}/${method.name}`,
        useBinary = this.remoteControlVersion === "v2" && this.binaryUnaryEnabled,
        proxyCallRequest = new ProxyCallRequest();
      setStringField(proxyCallRequest, 1, path);
      setStringField(proxyCallRequest, 2, "POST");
      if (useBinary) {
        copyHeadersToMap(getMapField(proxyCallRequest, 3), header);
        getMapField(proxyCallRequest, 3).set("content-type", "application/proto");
        setProxyRequestBody(proxyCallRequest, toBinary(method.input, requestMessage));
      } else {
        if (this.remoteControlVersion === "v2") {
          copyHeadersToMap(getMapField(proxyCallRequest, 3), header);
        }
        let jsonBody = toJsonString(method.input, requestMessage),
          bodyBytes = new TextEncoder().encode(jsonBody);
        setProxyRequestBody(proxyCallRequest, bodyBytes);
      }
      getMapField(proxyCallRequest, 3).set("x-is-streaming", "false");
      getMapField(proxyCallRequest, 3).set(
        "x-jetski-remote-control-user-agent",
        navigator.userAgent
      );
      let startTimeMs = 0;
      if (this.latencyDebugEnabled) {
        startTimeMs = Date.now();
        getMapField(proxyCallRequest, 3).set("x-latency-debug-enabled", "true");
      }
      return new Promise((resolve, reject) => {
        var rpcCall = this.proxyServiceClient.call(proxyCallRequest),
          settled = false,
          receivedData = false,
          chunks = [],
          totalBytes = 0,
          mapField,
          httpStatus = 0,
          canonicalCode = 0,
          appendChunk = (response) => {
            receivedData = true;
            if ((response = response.getData())) {
              response =
                typeof response.asUint8Array === "function" ? response.asUint8Array() : response;
              chunks.push(response);
              totalBytes += response.length;
            }
          };
        rpcCall.on("DATA", (response) => {
          var statusCode = response.getStatus();
          if (statusCode && statusCode !== 200) {
            httpStatus = statusCode;
            statusCode = Number(getMapField(response, 4).get("jetski-canonical-code") ?? "");
            if (Number.isInteger(statusCode) && statusCode >= 1 && statusCode <= 16) {
              canonicalCode = statusCode;
            }
            appendChunk(response);
          } else {
            if (!(coerceJspbBoolean(getJspbField(response, 2)) ?? false)) {
              if (
                this.latencyDebugEnabled &&
                getMapField(response, 4) &&
                getMapField(response, 4).size > 0
              ) {
                mapField = getMapField(response, 4);
              }
              appendChunk(response);
            }
          }
        });
        rpcCall.on("STATE", (state) => {
          if (state === "CLOSED" && !settled) {
            settled = true;
            state = new Uint8Array(totalBytes);
            let offset = 0;
            for (var chunk of chunks) {
              state.set(chunk, offset);
              offset += chunk.length;
            }
            if (httpStatus) {
              chunk = state.length > 1024 ? state.subarray(0, 1024) : state;
              chunk = new TextDecoder().decode(chunk);
              state = state.length > 1024 ? "... (truncated)" : "";
              state = `Upstream proxy error: HTTP ${httpStatus}${chunk ? `: ${chunk}${state}` : ""}`;
              if (canonicalCode) reject(new ConnectError(state, canonicalCode));
              else reject(httpStatus === 404 ? new ConnectError(state, 5) : Error(state));
            } else if (!receivedData || (!useBinary && state.length === 0))
              reject(Error("Upstream proxy returned an empty response"));
            else
              try {
                let message;
                message = useBinary
                  ? fromBinary(method.output, state)
                  : fromJsonString(method.output, new TextDecoder().decode(state), {
                      ignoreUnknownFields: true,
                      registry: registry,
                    });
                if (this.latencyDebugEnabled && mapField) {
                  let endTimeMs = Date.now();
                  logRequestLatency(path, startTimeMs, endTimeMs, mapField);
                }
                resolve({
                  stream: false,
                  service: method.parent,
                  method: method,
                  header: new Headers(),
                  message: message,
                  trailer: new Headers(),
                });
              } catch (error) {
                reject(error);
              }
          }
        });
        rpcCall.on("ERROR", (error) => {
          if (!settled) {
            settled = true;
            reject(error);
          }
        });
      });
    }
    async stream(method, signal, timeoutMs, header, input) {
      await this.initPromise;
      if (this.portTransport)
        return this.portTransport.stream(method, signal, timeoutMs, header, input);
      let path = `/${method.parent.typeName}/${method.name}`,
        proxyCallRequest = new ProxyCallRequest();
      setStringField(proxyCallRequest, 1, path);
      setStringField(proxyCallRequest, 2, "POST");
      if (this.remoteControlVersion === "v2") {
        copyHeadersToMap(getMapField(proxyCallRequest, 3), header);
      }
      getMapField(proxyCallRequest, 3).set("x-is-streaming", "true");
      getMapField(proxyCallRequest, 3).set(
        "x-jetski-remote-control-user-agent",
        navigator.userAgent
      );
      signal = 0;
      if (this.latencyDebugEnabled) {
        signal = Date.now();
        getMapField(proxyCallRequest, 3).set("x-latency-debug-enabled", "true");
      }
      let firstInput;
      for await (let item of input) {
        firstInput = item;
        break;
      }
      if (firstInput) {
        let requestMessage = create(method.input, firstInput),
          requestBytes = toBinary(method.input, requestMessage);
        if (this.remoteControlVersion === "v2") {
          setProxyRequestBody(proxyCallRequest, encodeConnectEnvelope(requestBytes));
        } else {
          setProxyRequestBody(proxyCallRequest, requestBytes);
        }
      } else if (this.remoteControlVersion === "v2")
        setProxyRequestBody(proxyCallRequest, encodeConnectEnvelope(new Uint8Array(0)));
      let map = new Map();
      return {
        stream: true,
        service: method.parent,
        method: method,
        header: new Headers(),
        message: readXChannelStream(this, method, proxyCallRequest, path, signal, map),
        trailer: new Headers(),
      };
    }
  };
  connectDefaultFetchOptions = {
    redirect: "error",
  };
  grpcWebDefaultFetchOptions = {
    redirect: "error",
  };
  AgentServiceClient = class {
    constructor(options = {}) {
      var baseUrl = options.baseUrl || window.location.origin,
        csrfInterceptor = (next) => async (req) => {
          req.header.set("x-codeium-csrf-token", getCsrfToken());
          return await next(req);
        },
        handleTosViolation = (error) => {
          if (
            error.code === 7 &&
            (error.message.includes("Terms of Service") || error.message.includes("TOS_VIOLATION"))
          )
            this.onTosViolation?.();
        },
        onRpcError = (error) => {
          if (error instanceof ConnectError) {
            handleTosViolation(error);
            if (error.code === 16 && error.message.toLowerCase().includes("csrf")) {
              refreshCsrfToken({
                invalidateStoredOnRedacted: true,
              });
            }
          }
        },
        errorInterceptor = (next) => async (req) => {
          try {
            let response = await next(req);
            return response.stream
              ? {
                  ...response,
                  message: (function () {
                    return (async function* () {
                      try {
                        for await (let item of response.message) {
                          yield item;
                        }
                      } catch (error) {
                        undefined;
                        onRpcError(error);
                        throw error;
                      }
                    })();
                  })(),
                }
              : response;
          } catch (error) {
            undefined;
            onRpcError(error);
            throw error;
          }
        },
        handleCsrfError = (error) => {
          if (
            error instanceof ConnectError &&
            error.code === 7 &&
            error.message.toLowerCase().includes("csrf")
          ) {
            refreshCsrfToken();
          }
        },
        csrfErrorInterceptor = (next) => async (req) => {
          try {
            let response = await next(req);
            return response.stream
              ? {
                  ...response,
                  message: (function () {
                    return (async function* () {
                      try {
                        for await (let item of response.message) {
                          yield item;
                        }
                      } catch (error) {
                        undefined;
                        handleCsrfError(error);
                        throw error;
                      }
                    })();
                  })(),
                }
              : response;
          } catch (error) {
            undefined;
            handleCsrfError(error);
            throw error;
          }
        },
        wsTransportMode = typeof window === "undefined" ? "off" : getWebSocketTransportMode();
      if (!(isRemoteControl() || wsTransportMode === "explicit")) {
        this.actuatorTransportFactory = () =>
          createConnectTransport({
            baseUrl: baseUrl,
            useBinaryFormat: true,
            interceptors: [csrfInterceptor, errorInterceptor, csrfErrorInterceptor],
          });
      }
      var createGrpcTransport = () => {
        var interceptors = [csrfInterceptor, errorInterceptor],
          clientIdentity = hostClientIdentity();
        if (clientIdentity) {
          interceptors.push(createHostClientInterceptor(clientIdentity));
        }
        return createGrpcWebTransport({
          baseUrl: baseUrl,
          interceptors: interceptors,
          useBinaryFormat: false,
          jsonOptions: {
            ignoreUnknownFields: true,
            registry: registry,
          },
        });
      };
      if (isRemoteControl()) options = new XChannelTransport();
      else if (wsTransportMode !== "off") {
        var wsTransport = new URL(
          baseUrl,
          typeof window !== "undefined" ? window.location.href : "http://127.0.0.1"
        );
        wsTransport = new WebSocketTransport({
          url: `${wsTransport.protocol === "https:" ? "wss:" : "ws:"}//${wsTransport.host}/connect-websocket`,
          csrfToken: () => getCsrfToken(),
          hostClientIdentity: hostClientIdentity,
          recordError: options.recordError,
          onRpcError: onRpcError,
          registry: registry,
          dialTimeoutMs: wsTransportMode === "hub" ? 4e3 : undefined,
          initialDialTimeoutMs: wsTransportMode === "hub" ? 7e3 : undefined,
          onInitialOpen: wsTransportMode === "hub" ? options.onWebSocketInitialOpen : undefined,
        });
        options =
          wsTransportMode === "hub"
            ? new WebSocketFallbackTransport(
                wsTransport,
                createGrpcTransport(),
                options.onWebSocketFallback
              )
            : wsTransport;
      } else options = createGrpcTransport();
      this.lsClient = decorateLsClient(createClient(LanguageServerService, options));
    }
    async runCommand(request) {
      return await this.lsClient.runCommand(request);
    }
    async searchCode(request) {
      return await this.lsClient.searchCode(request);
    }
  };
  syntaxTokenCssVars = {
    comment: "--syntax-comment",
    punctuation: "--syntax-punctuation",
    property: "--syntax-property",
    deleted: "--syntax-deleted",
    inserted: "--syntax-inserted",
    tag: "--syntax-tag",
    constant: "--syntax-constant",
    number: "--syntax-number",
    string: "--syntax-string",
    attrName: "--syntax-attr-name",
    builtin: "--syntax-builtin",
    operator: "--syntax-operator",
    variable: "--syntax-variable",
    attrValue: "--syntax-attr-value",
    keyword: "--syntax-keyword",
    "function": "--syntax-function",
    className: "--syntax-class-name",
    regex: "--syntax-regex",
  };
  ALL_SYNTAX_CSS_VARS = [...Object.values(syntaxTokenCssVars), "--syntax-default-fg"];
  codeSyntaxThemePresets = {
    light: {
      "Default Light": {
        comment: "slategray",
        punctuation: "#999",
        property: "#905",
        deleted: "#905",
        inserted: "#5c8a00",
        tag: "#905",
        constant: "#905",
        number: "#905",
        string: "#5c8a00",
        attrName: "#5c8a00",
        builtin: "#5c8a00",
        operator: "#9a6e3a",
        variable: "#e90",
        attrValue: "#07a",
        keyword: "#07a",
        function: "#dd4a68",
        className: "#dd4a68",
        regex: "#e90",
      },
      Catppuccin: {
        comment: "#7C7F93",
        punctuation: "#7C7F93",
        property: "#1E66F5",
        deleted: "#D20F39",
        inserted: "#40A02B",
        tag: "#8839EF",
        constant: "#FE640B",
        number: "#FE640B",
        string: "#40A02B",
        attrName: "#DF8E1D",
        builtin: "#D20F39",
        operator: "#04A5E5",
        variable: "#4C4F69",
        attrValue: "#40A02B",
        keyword: "#8839EF",
        function: "#1E66F5",
        className: "#DF8E1D",
        regex: "#EA76CB",
      },
      Everforest: {
        comment: "#708073",
        punctuation: "#5c6a72",
        property: "#267da8",
        deleted: "#d13835",
        inserted: "#547300",
        tag: "#d13835",
        constant: "#b84692",
        number: "#b84692",
        string: "#547300",
        attrName: "#a67200",
        builtin: "#c75b12",
        operator: "#c75b12",
        variable: "#5c6a72",
        attrValue: "#547300",
        keyword: "#d13835",
        function: "#247a58",
        className: "#a67200",
        regex: "#b84692",
      },
      "Gruvbox Material": {
        comment: "#928374",
        punctuation: "#7c6f64",
        property: "#45707a",
        deleted: "#c14a4a",
        inserted: "#6c782e",
        tag: "#c35e0a",
        constant: "#945e80",
        number: "#945e80",
        string: "#6c782e",
        attrName: "#b47109",
        builtin: "#4c7a5d",
        operator: "#c35e0a",
        variable: "#4f3829",
        attrValue: "#6c782e",
        keyword: "#c14a4a",
        function: "#6c782e",
        className: "#b47109",
        regex: "#4c7a5d",
      },
      "One Light": {
        comment: "#A0A1A7",
        punctuation: "#383A42",
        property: "#E45649",
        deleted: "#E45649",
        inserted: "#449344",
        tag: "#E45649",
        constant: "#986801",
        number: "#986801",
        string: "#449344",
        attrName: "#986801",
        builtin: "#C18401",
        operator: "#0184BC",
        variable: "#E45649",
        attrValue: "#449344",
        keyword: "#A626A4",
        function: "#4078F2",
        className: "#C18401",
        regex: "#0184BC",
      },
      "Solarized Light": {
        comment: "#93A1A1",
        punctuation: "#657B83",
        property: "#268BD2",
        deleted: "#DC322F",
        inserted: "#859900",
        tag: "#268BD2",
        constant: "#D33682",
        number: "#D33682",
        string: "#2AA198",
        attrName: "#93A1A1",
        builtin: "#B58900",
        operator: "#859900",
        variable: "#268BD2",
        attrValue: "#2AA198",
        keyword: "#859900",
        function: "#268BD2",
        className: "#B58900",
        regex: "#CB4B16",
      },
    },
    dark: {
      "Default Dark": {
        comment: "#8292a2",
        punctuation: "#f8f8f2",
        property: "#f92672",
        deleted: "#f92672",
        inserted: "#a6e22e",
        tag: "#f92672",
        constant: "#f92672",
        number: "#ae81ff",
        string: "#a6e22e",
        attrName: "#a6e22e",
        builtin: "#a6e22e",
        operator: "#f8f8f2",
        variable: "#f8f8f2",
        attrValue: "#e6db74",
        keyword: "#66d9ef",
        function: "#e6db74",
        className: "#e6db74",
        regex: "#fd971f",
      },
      Catppuccin: {
        comment: "#939AB7",
        punctuation: "#939AB7",
        property: "#8AADF4",
        deleted: "#ED8796",
        inserted: "#A6DA95",
        tag: "#C6A0F6",
        constant: "#F5A97F",
        number: "#F5A97F",
        string: "#A6DA95",
        attrName: "#EED49F",
        builtin: "#ED8796",
        operator: "#91D7E3",
        variable: "#CAD3F5",
        attrValue: "#A6DA95",
        keyword: "#C6A0F6",
        function: "#8AADF4",
        className: "#EED49F",
        regex: "#F5BDE6",
      },
      Dracula: {
        comment: "#6272A4",
        punctuation: "#F8F8F2",
        property: "#8BE9FD",
        deleted: "#FF5555",
        inserted: "#50FA7B",
        tag: "#FF79C6",
        constant: "#BD93F9",
        number: "#BD93F9",
        string: "#F1FA8C",
        attrName: "#50FA7B",
        builtin: "#8BE9FD",
        operator: "#FF79C6",
        variable: "#F8F8F2",
        attrValue: "#F1FA8C",
        keyword: "#FF79C6",
        function: "#50FA7B",
        className: "#8BE9FD",
        regex: "#FF5555",
      },
      Everforest: {
        comment: "#9aa69d",
        punctuation: "#a7b3aa",
        property: "#7fbbb3",
        deleted: "#e67e80",
        inserted: "#a7c080",
        tag: "#e67e80",
        constant: "#d699b6",
        number: "#d699b6",
        string: "#a7c080",
        attrName: "#dbbc7f",
        builtin: "#e69875",
        operator: "#e69875",
        variable: "#d3c6aa",
        attrValue: "#a7c080",
        keyword: "#e67e80",
        function: "#83c092",
        className: "#dbbc7f",
        regex: "#d699b6",
      },
      Monokai: {
        comment: "#75715E",
        punctuation: "#F8F8F2",
        property: "#F92672",
        deleted: "#F92672",
        inserted: "#A6E22E",
        tag: "#F92672",
        constant: "#AE81FF",
        number: "#AE81FF",
        string: "#E6DB74",
        attrName: "#A6E22E",
        builtin: "#66D9EF",
        operator: "#F92672",
        variable: "#F8F8F2",
        attrValue: "#E6DB74",
        keyword: "#F92672",
        function: "#A6E22E",
        className: "#A6E22E",
        regex: "#FD971F",
      },
      Nord: {
        comment: "#616E88",
        punctuation: "#ECEFF4",
        property: "#8FBCBB",
        deleted: "#BF616A",
        inserted: "#A3BE8C",
        tag: "#81A1C1",
        constant: "#81A1C1",
        number: "#B48EAD",
        string: "#A3BE8C",
        attrName: "#8FBCBB",
        builtin: "#8FBCBB",
        operator: "#81A1C1",
        variable: "#D8DEE9",
        attrValue: "#A3BE8C",
        keyword: "#81A1C1",
        function: "#88C0D0",
        className: "#8FBCBB",
        regex: "#EBCB8B",
      },
      "One Dark Pro": {
        comment: "#5C6370",
        punctuation: "#ABB2BF",
        property: "#E06C75",
        deleted: "#E06C75",
        inserted: "#98C379",
        tag: "#E06C75",
        constant: "#D19A66",
        number: "#D19A66",
        string: "#98C379",
        attrName: "#D19A66",
        builtin: "#E5C07B",
        operator: "#56B6C2",
        variable: "#E06C75",
        attrValue: "#98C379",
        keyword: "#C678DD",
        function: "#61AFEF",
        className: "#E5C07B",
        regex: "#56B6C2",
      },
      "Tokyo Night": {
        comment: "#565F89",
        punctuation: "#A9B1D6",
        property: "#7AA2F7",
        deleted: "#F7768E",
        inserted: "#9ECE6A",
        tag: "#F7768E",
        constant: "#FF9E64",
        number: "#FF9E64",
        string: "#9ECE6A",
        attrName: "#7AA2F7",
        builtin: "#2AC3DE",
        operator: "#89DDFF",
        variable: "#C0CAF5",
        attrValue: "#9ECE6A",
        keyword: "#BB9AF7",
        function: "#7AA2F7",
        className: "#2AC3DE",
        regex: "#B4F9F8",
      },
      "Solarized Dark": {
        comment: "#586E75",
        punctuation: "#839496",
        property: "#268BD2",
        deleted: "#DC322F",
        inserted: "#859900",
        tag: "#268BD2",
        constant: "#D33682",
        number: "#D33682",
        string: "#2AA198",
        attrName: "#586E75",
        builtin: "#B58900",
        operator: "#859900",
        variable: "#268BD2",
        attrValue: "#2AA198",
        keyword: "#859900",
        function: "#268BD2",
        className: "#B58900",
        regex: "#CB4B16",
      },
      "Gruvbox Material": {
        comment: "#7c6f64",
        punctuation: "#928374",
        property: "#7daea3",
        deleted: "#ea6962",
        inserted: "#a9b665",
        tag: "#e78a4e",
        constant: "#d3869b",
        number: "#d3869b",
        string: "#a9b665",
        attrName: "#d8a657",
        builtin: "#89b482",
        operator: "#e78a4e",
        variable: "#d4be98",
        attrValue: "#a9b665",
        keyword: "#ea6962",
        function: "#a9b665",
        className: "#d8a657",
        regex: "#89b482",
      },
      Vesper: {
        comment: "#7C7C7C",
        punctuation: "#A0A0A0",
        property: "#FFFFFF",
        deleted: "#F85149",
        inserted: "#99FFE4",
        tag: "#FFC799",
        constant: "#FFC799",
        number: "#FFC799",
        string: "#99FFE4",
        attrName: "#FFC799",
        builtin: "#FFC799",
        operator: "#FBADFF",
        variable: "#FFFFFF",
        attrValue: "#99FFE4",
        keyword: "#FBADFF",
        function: "#FFC799",
        className: "#FFC799",
        regex: "#A0A0A0",
      },
    },
  };
  codeSyntaxThemePresets.light["Legacy Light"] = codeSyntaxThemePresets.light["Default Light"];
  codeSyntaxThemePresets.dark["Legacy Dark"] = codeSyntaxThemePresets.dark["Default Dark"];
  baseLightSyntaxThemes = {
    ...codeSyntaxThemePresets.light,
  };
  baseDarkSyntaxThemes = {
    ...codeSyntaxThemePresets.dark,
  };
  THEME_PREVIEW_CODE_LINES = [
    [
      {
        text: "// Greet a user by name",
        color: "comment",
      },
    ],
    [
      {
        text: "const ",
        color: "keyword",
      },
      {
        text: "greet",
        color: "function",
      },
      {
        text: " = ",
        color: "operator",
      },
      {
        text: "(",
      },
      {
        text: "name",
        color: "variable",
      },
      {
        text: ": ",
      },
      {
        text: "string",
        color: "className",
      },
      {
        text: ") => {",
      },
    ],
    [
      {
        text: "  return ",
        color: "keyword",
      },
      {
        text: "`Hello, ${name}!`",
        color: "string",
      },
      {
        text: ";",
      },
    ],
    [
      {
        text: "};",
      },
    ],
  ];
  ThemeCodePreview = ({
    mode: mode,
    preset: preset,
    backgroundColor: backgroundColor,
    foregroundColor: foregroundColor,
  }) => {
    var syntaxColors =
      codeSyntaxThemePresets[mode][preset] ??
      codeSyntaxThemePresets[mode][mode === "light" ? "Default Light" : "Default Dark"];
    return (
      <div
        className="p-4 font-mono leading-relaxed"
        style={{
          backgroundColor: backgroundColor,
          color: foregroundColor,
          whiteSpace: "pre",
          overflowX: "auto",
        }}
      >
        {THEME_PREVIEW_CODE_LINES.map((item, index) => (
          <div key={index}>
            {item.map((item, index) => (
              <span
                key={index}
                style={
                  item.color
                    ? {
                        color: syntaxColors[item.color],
                      }
                    : undefined
                }
              >
                {item.text}
              </span>
            ))}
          </div>
        ))}
      </div>
    );
  };
  getContrastRatio = (hexA, hexB) => {
    try {
      let colorA = Color.fromHex(hexA),
        colorB = Color.fromHex(hexB),
        relativeLuminance = getRelativeLuminance(colorA),
        relativeLuminance2 = getRelativeLuminance(colorB);
      return relativeLuminance > relativeLuminance2
        ? (relativeLuminance + 0.05) / (relativeLuminance2 + 0.05)
        : (relativeLuminance2 + 0.05) / (relativeLuminance + 0.05);
    } catch {
      return 0;
    }
  };
  getContrastingTextClass = (backgroundColor) =>
    getContrastRatio(backgroundColor, "#ffffff") >= getContrastRatio(backgroundColor, "#000000")
      ? "!text-white"
      : "!text-black";
  ThemeColorPickerRow = ({
    label: label,
    value: value,
    onChange: onChange,
    onBlur: onBlur,
    onChangeEnd: onChangeEnd,
    swatchColor: swatchColor,
    tooltip: tooltip,
    textColorOverride: textColorOverride,
  }) => (
    <SettingsRow
      label={label}
      rightElement={
        <div className="flex items-center gap-2">
          {tooltip}
          <div className="relative flex items-center">
            <Popover
              placement="bottom-start"
              offset={16}
              onOpenChange={(isOpen) => {
                if (!isOpen) {
                  onBlur();
                }
              }}
            >
              <PopoverTrigger2
                className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded border border-border cursor-pointer"
                aria-label={`${label} color picker`}
                style={{
                  backgroundColor: swatchColor,
                }}
              >
                {null}
              </PopoverTrigger2>
              <PopoverContent className="z-50 rounded-xl !w-fit p-1">
                <HsvColorPicker color={value} onChange={onChange} onChangeEnd={onChangeEnd} />
              </PopoverContent>
            </Popover>
            <span
              className={`absolute left-[30px] text-muted-foreground ${textColorOverride || ""}`}
            >
              #
            </span>
            <input
              type="text"
              aria-label={label}
              value={value}
              onChange={(event) => {
                onChange(event.target.value.replace(/^#/, "").slice(0, 6));
              }}
              onBlur={() => {
                onBlur();
              }}
              maxLength={7}
              className={`bg-muted border pl-10 pr-2 py-1 rounded-md w-28 focus:outline-none uppercase ${textColorOverride || "!text-foreground"}`}
            />
          </div>
        </div>
      }
    />
  );
  BUILTIN_THEME_PRESETS = {
    light: {
      "Default Light": {
        background: "#F9F9F9",
        foregroundOverride: "#101010",
        primary: "#007acc",
      },
      Catppuccin: {
        background: "#EAECF0",
        foregroundOverride: "#4C4F69",
        primary: "#8839EF",
      },
      Everforest: {
        background: "#f8f0dc",
        foregroundOverride: "#5c6a72",
        primary: "#4e7525",
        primaryForegroundOverride: "#f8f0dc",
        codeForegroundOverride: "#2d7a58",
      },
      "Gruvbox Material": {
        background: "#f9f5d7",
        foregroundOverride: "#4f3829",
        primary: "#c35e0a",
      },
      "One Light": {
        background: "#F5F5F5",
        foregroundOverride: "#383A42",
        primary: "#4078F2",
      },
      "Solarized Light": {
        background: "#FAF4E5",
        foregroundOverride: "#435155",
        primary: "#CB4B16",
      },
    },
    dark: {
      "Default Dark": {
        background: "#101010",
        foregroundOverride: "#cccccc",
        primary: "#007acc",
      },
      Catppuccin: {
        background: "#24273A",
        foregroundOverride: "#CAD3F5",
        primary: "#C6A0F6",
      },
      Dracula: {
        background: "#282A36",
        foregroundOverride: "#F8F8F2",
        primary: "#BD93F9",
      },
      Everforest: {
        background: "#2d353b",
        foregroundOverride: "#d3c6aa",
        primary: "#a7c080",
        primaryForegroundOverride: "#232a2e",
        codeForegroundOverride: "#a7c080",
      },
      "Gruvbox Material": {
        background: "#141617",
        foregroundOverride: "#d4be98",
        primary: "#e78a4e",
        primaryForegroundOverride: "#141617",
        codeForegroundOverride: "#a9b665",
      },
      Monokai: {
        background: "#272822",
        foregroundOverride: "#F8F8F2",
        primary: "#F92672",
      },
      Nord: {
        background: "#2E3440",
        foregroundOverride: "#D8DEE9",
        primary: "#88C0D0",
        primaryForegroundOverride: "#2E3440",
      },
      "One Dark Pro": {
        background: "#282C34",
        foregroundOverride: "#ABB2BF",
        primary: "#61AFEF",
      },
      "Tokyo Night": {
        background: "#1A1B26",
        foregroundOverride: "#A9B1D6",
        primary: "#7AA2F7",
      },
      "Solarized Dark": {
        background: "#002B36",
        foregroundOverride: "#93A1A1",
        primary: "#268BD2",
      },
      Vesper: {
        background: "#101010",
        foregroundOverride: "#FFFFFF",
        primary: "#FFC799",
      },
    },
  };
  themePresetsByMode = {
    light: {
      ...BUILTIN_THEME_PRESETS.light,
    },
    dark: {
      ...BUILTIN_THEME_PRESETS.dark,
    },
  };
  LEGACY_THEME_PRESETS = {
    light: "Legacy Light",
    dark: "Legacy Dark",
  };
  stripHashPrefix = (hex) => (hex.startsWith("#") ? hex.slice(1) : hex);
  isValidHexColor = (hex) => /^([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})$/.test(hex);
  ref = (element) => {
    element?.scrollIntoView?.({
      block: "nearest",
      behavior: "smooth",
    });
  };
  ThemeModeSettingsCard = ({
    seeds: seeds,
    onUpdate: onUpdate,
    defaults: defaults,
    mode: mode,
    textColorOverride: textColorOverride,
    onWarningChange: onWarningChange,
    activeMode: activeMode,
  }) => {
    var hideSyntaxPreview = useFeatureManager().get("theme")?.hideSyntaxPreview,
      [showCodePreview, setShowCodePreview] = React.useState(false),
      id = useStableUuid(),
      storageService = useAgentManagerServices()?.core.storageService,
      themePresetsForMode = getThemePresetsForMode(mode),
      defaultPresetName = mode === "light" ? "Default Light" : "Default Dark",
      [selectedPreset, setSelectedPreset] = React.useState(() =>
        getStoredThemePreset(mode, storageService)
      ),
      value = Object.hasOwn(themePresetsForMode, selectedPreset)
        ? selectedPreset
        : defaultPresetName,
      effectiveSeeds = value === defaultPresetName ? stripDefaultThemeSeeds(seeds, mode) : seeds;
    seeds = themePresetsForMode[value];
    var background = effectiveSeeds?.background || seeds.background || defaults.background,
      foregroundOverride =
        effectiveSeeds?.foregroundOverride || seeds.foregroundOverride || defaults.foreground,
      primary = effectiveSeeds?.primary || seeds.primary || defaults.primary,
      [value2, setValue2] = React.useState(stripHashPrefix(background)),
      [value3, setValue3] = React.useState(stripHashPrefix(foregroundOverride)),
      [value4, setValue4] = React.useState(stripHashPrefix(primary));
    React.useEffect(() => {
      setValue2(stripHashPrefix(background));
      setValue3(stripHashPrefix(foregroundOverride));
      setValue4(stripHashPrefix(primary));
    }, [background, foregroundOverride, primary]);
    defaults = useStableUuid();
    var labelId = `theme-preset-label-${useStableUuid()}`,
      contrastRatio = React.useMemo(
        () => getContrastRatio(background, foregroundOverride),
        [background, foregroundOverride]
      ),
      hasLowContrast = contrastRatio < 4;
    React.useEffect(() => {
      onWarningChange?.(hasLowContrast);
    }, [hasLowContrast, onWarningChange]);
    var revertInvalidHex = (field, hexValue, fallbackColor) => {
        if (!isValidHexColor(hexValue)) {
          if (field === "background") {
            setValue2(stripHashPrefix(fallbackColor));
          }
          if (field === "foregroundOverride") {
            setValue3(stripHashPrefix(fallbackColor));
          }
          if (field === "primary") {
            setValue4(stripHashPrefix(fallbackColor));
          }
        }
      },
      commitColorChange = (field, hexValue, currentColor) => {
        revertInvalidHex(field, hexValue, currentColor);
        var normalizedHex = hexValue;
        if (hexValue.length === 3 && isValidHexColor(hexValue)) {
          normalizedHex = hexValue
            .split("")
            .map((item) => item + item)
            .join("");
          if (field === "background") {
            setValue2(normalizedHex);
          }
          if (field === "foregroundOverride") {
            setValue3(normalizedHex);
          }
          if (field === "primary") {
            setValue4(normalizedHex);
          }
        }
        if (
          isValidHexColor(normalizedHex) &&
          normalizedHex.toLowerCase() !== stripHashPrefix(currentColor).toLowerCase()
        ) {
          onUpdate(
            create(CustomThemeSeedsSchema, {
              ...effectiveSeeds,
              ...(field === "primary"
                ? {
                    primaryForegroundOverride: undefined,
                  }
                : {}),
              [field]: `#${normalizedHex}`,
            })
          );
        }
      },
      swatchColor = isValidHexColor(value2) ? `#${value2}` : background,
      foregroundColor = isValidHexColor(value3) ? `#${value3}` : foregroundOverride,
      swatchColor2 = isValidHexColor(value4) ? `#${value4}` : primary;
    textColorOverride =
      textColorOverride ||
      ((activeMode !== undefined && activeMode !== mode) || !hasLowContrast
        ? undefined
        : getContrastingTextClass(background));
    seeds =
      value2.toLowerCase() !== stripHashPrefix(seeds.background).toLowerCase() ||
      value3.toLowerCase() !== stripHashPrefix(seeds.foregroundOverride).toLowerCase() ||
      value4.toLowerCase() !== stripHashPrefix(seeds.primary).toLowerCase();
    var handleSelect = (value) => {
      setSelectedPreset(value);
      storageService?.store(`theme-preset-${mode}`, value);
      if (activeThemePresets[mode] !== value) {
        activeThemePresets[mode] = value;
        reapplyActiveTheme();
      }
      if (mode === activeMode) {
        applySyntaxThemePreset(mode, value);
      }
      var presetSeeds = themePresetsForMode[value] ?? themePresetsForMode[defaultPresetName];
      setValue2(stripHashPrefix(presetSeeds.background));
      setValue3(stripHashPrefix(presetSeeds.foregroundOverride));
      setValue4(stripHashPrefix(presetSeeds.primary));
      onUpdate(create(CustomThemeSeedsSchema, value === defaultPresetName ? {} : presetSeeds));
    };
    return (
      <SettingsCard>
        <SettingsRow
          label="Preset"
          labelId={labelId}
          rightElement={
            <div className="flex items-center gap-2">
              {seeds && (
                <>
                  <button
                    type="button"
                    aria-label="Reset to preset"
                    onClick={() => {
                      handleSelect(value);
                    }}
                    className={`text-muted-foreground hover:text-foreground transition-colors cursor-pointer outline-none bg-transparent border-none ${textColorOverride || ""}`}
                    data-tooltip-id={defaults}
                  >
                    <SymbolIcon name="undo" size={16} />
                  </button>
                  <CompactTooltipBaseUi id={defaults} content="Reset to preset" place="top" />
                </>
              )}
              <SelectDropdown
                nativeOnMobile
                value={value}
                options={Object.keys(themePresetsForMode)}
                displayResolver={(presetName) => presetName}
                onSelect={handleSelect}
                ariaLabelledBy={labelId}
              />
            </div>
          }
        />
        <ThemeColorPickerRow
          label="Background"
          value={value2}
          onChange={(hex) => {
            setValue2(hex);
          }}
          onBlur={() => {
            commitColorChange("background", value2, background);
          }}
          swatchColor={swatchColor}
          textColorOverride={textColorOverride}
        />
        <ThemeColorPickerRow
          label="Foreground"
          value={value3}
          onChange={(hex) => {
            setValue3(hex);
          }}
          onBlur={() => {
            commitColorChange("foregroundOverride", value3, foregroundOverride);
          }}
          swatchColor={foregroundColor}
          textColorOverride={textColorOverride}
          tooltip={
            <>
              <span
                className={`text-yellow-500 ${hasLowContrast ? "visible" : "invisible"}`}
                data-tooltip-id={id}
              >
                <SymbolIcon name="warning" size={16} />
              </span>
              <CompactTooltipBaseUi id={id} place="top">
                <span
                  className={textColorOverride || ""}
                >{`Low contrast ratio (${contrastRatio.toFixed(1)}:1). Text may be hard to read.`}</span>
              </CompactTooltipBaseUi>
            </>
          }
        />
        <ThemeColorPickerRow
          label="Accent"
          value={value4}
          onChange={(hex) => {
            setValue4(hex);
          }}
          onBlur={() => {
            commitColorChange("primary", value4, primary);
          }}
          swatchColor={swatchColor2}
          textColorOverride={textColorOverride}
        />
        {!hideSyntaxPreview && (
          <>
            <button
              type="button"
              data-testid="theme-code-preview-toggle"
              data-mode={mode}
              aria-expanded={showCodePreview}
              onClick={() => {
                setShowCodePreview((prev) => !prev);
              }}
              className={`py-2 px-3 flex items-center gap-1 w-full text-sm text-muted-foreground hover:text-foreground focus-visible:-outline-offset-2 focus-visible:bg-secondary/40 focus-visible:text-foreground transition-colors cursor-pointer outline-none bg-transparent border-none text-left ${textColorOverride || ""}`}
            >
              <span>Code Preview</span>
              <SymbolIcon
                name="chevron_right"
                size={14}
                className={`transition-transform${showCodePreview ? " rotate-90" : ""}`}
              />
            </button>
            {showCodePreview && (
              <div ref={ref}>
                <ThemeCodePreview
                  mode={mode}
                  preset={value}
                  backgroundColor={swatchColor}
                  foregroundColor={foregroundColor}
                />
              </div>
            )}
          </>
        )}
      </SettingsCard>
    );
  };
  THEME_MODE_OPTIONS = [1, 2, 3];
  CONTRAST_OPTIONS = [1, 2];
  resolveOptionToString = (option) => {
    switch (option) {
      case 2:
        return "Strong";
      default:
        return "Default";
    }
  };
  resolveOptionToDescription2 = (option) => {
    switch (option) {
      case 2:
        return "Light";
      case 3:
        return "Dark";
      default:
        return "System";
    }
  };
  resolveOptionToIconName = (option) => {
    switch (option) {
      case 2:
        return "light_mode";
      case 3:
        return "dark_mode";
      default:
        return "monitor";
    }
  };
  ThemeCustomizer = () => {
    var isSettingVisible = useIsSettingVisible(),
      value = useOptionalCustomizationsStore();
    useObservableState(value?.provider);
    var themeMode = useThemeMode(),
      updateThemeMode = useUpdateThemeMode(),
      options = React.useMemo(() => THEME_MODE_OPTIONS, []);
    value = React.useMemo(
      () => options.find((item) => item === themeMode) || options[0],
      [themeMode, options]
    );
    var handleSelect2 = React.useCallback(
        (nextThemeMode) => {
          updateThemeMode(nextThemeMode);
        },
        [updateThemeMode]
      ),
      typeface = React.useSyncExternalStore(
        subscribeTypefaceChange,
        getTypefaceSnapshot,
        getTypefaceSnapshot
      ),
      prefValueStrict = usePrefValueStrict("fontSize") ?? 14,
      isMobileLayout = useIsMobileLayout(),
      getSettingsState = useGetSettingsState(),
      handleSelect3 = React.useCallback(
        (fontSize) => {
          getSettingsState().setPrefValue("fontSize", fontSize);
        },
        [getSettingsState]
      ),
      seeds = useCustomThemeSeeds("light"),
      handleUpdate = useUpdateCustomThemeSeeds("light"),
      seeds2 = useCustomThemeSeeds("dark"),
      handleUpdate2 = useUpdateCustomThemeSeeds("dark"),
      activeMode = useSelector(selectColorThemeMode),
      storageService = useAgentManagerServices()?.core.storageService;
    React.useEffect(() => subscribeThemeStorage(storageService), [storageService]);
    var [hasLightContrastWarning, handleWarningChange] = React.useState(false),
      [hasDarkContrastWarning, handleWarningChange2] = React.useState(false),
      textColorOverride = activeMode === "dark",
      B = textColorOverride
        ? seeds2?.background || defaults2.background
        : seeds?.background || defaults.background;
    textColorOverride = (textColorOverride ? hasDarkContrastWarning : hasLightContrastWarning)
      ? getContrastingTextClass(B)
      : undefined;
    B = value !== 3;
    var showDarkTheme = value !== 2;
    return (
      <>
        <SettingsSection title="Appearance">
          <SettingsCard>
            {isSettingVisible("themeMode") && (
              <ToggleGroupSettingRow
                label="Theme"
                value={value}
                options={options}
                resolveOptionToDescription={resolveOptionToDescription2}
                resolveOptionToIconName={resolveOptionToIconName}
                onSelect={handleSelect2}
              />
            )}
            {isSettingVisible("contrast") && (
              <PreferenceToggleGroupSetting
                settingKey="contrast"
                label="Contrast"
                description=""
                options={CONTRAST_OPTIONS}
                resolveOptionToString={resolveOptionToString}
              />
            )}
            <div onPointerEnter={handlePointerEnter} onFocus={handlePointerEnter}>
              <SettingsDropdownRow
                label="Font"
                value={displayResolver2(typeface)}
                options={options8}
                displayResolver={displayResolver2}
                onSelect={handleSelect}
                nativeOnMobile
              />
            </div>
            {isSettingVisible("fontSize") && (
              <SettingsDropdownRow
                label="Font Size"
                description={isMobileLayout ? "Appears larger on mobile" : undefined}
                value={displayResolver3(prefValueStrict)}
                options={options3}
                displayResolver={displayResolver3}
                onSelect={handleSelect3}
                nativeOnMobile
              />
            )}
          </SettingsCard>
        </SettingsSection>
        {B && (
          <SettingsSection title="Light Theme">
            <ThemeModeSettingsCard
              seeds={seeds}
              onUpdate={handleUpdate}
              mode="light"
              textColorOverride={textColorOverride}
              defaults={defaults}
              onWarningChange={handleWarningChange}
              activeMode={activeMode}
            />
          </SettingsSection>
        )}
        {showDarkTheme && (
          <SettingsSection title="Dark Theme">
            <ThemeModeSettingsCard
              seeds={seeds2}
              onUpdate={handleUpdate2}
              mode="dark"
              textColorOverride={textColorOverride}
              defaults={defaults2}
              onWarningChange={handleWarningChange2}
              activeMode={activeMode}
            />
          </SettingsSection>
        )}
      </>
    );
  };
}
