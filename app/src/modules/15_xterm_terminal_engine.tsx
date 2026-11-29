// @ts-nocheck
/*
 * Antigravity v2.34.0 — Pre-build ES Module (15_xterm_terminal_engine)
 * Description: xterm.js terminal emulator engine and addons
 * Top-level functions: 183 | JSX elements: 83 | Exports: 123 | Imports from 13 modules
 */

import { React } from "../runtime/vendors";
import { __S } from "../runtime/sharedState";
import {
  codeiumCommonPb,
  Ha,
  file_google_protobuf_timestamp,
  La,
  enumDesc,
  create,
  fileDesc,
  file_storage_datapol_annotations_proto_semantic_annotations,
  messageDesc,
  useAgentManagerServices,
} from "./01_closure_runtime_and_contexts";
import { cortexPb } from "./03_protobuf_schemas_b";
import {
  getGenericStepRenderInfo,
  getEffectiveStepCase,
  resolveTypedTrajectoryStep,
  isPlannerResponseError,
  uiErrorIds,
  createFileUri,
  extractTitlePartFileUris,
  hasFileDiffTitlePart,
  getStepFocusTitle,
  timestampFromMs,
  selector4,
  timestampDate,
  normalizeUriKey,
  sliceContainsLastStep,
  jetskiCortexPb,
} from "./04_protobuf_xstate_diff";
import {
  noopStateProvider,
  useFeatureManager,
  runtimeHosts,
  CONVERSATION_MAX_WIDTHS,
  joinClassNames,
  ConnectError,
} from "./05_connectrpc_services";
import {
  trySanitizeUrl,
  setElementAttribute,
  initialTrajectorySummariesState,
  windowOpen,
  getTrajectorySummary,
  selectCurrentAuthState,
  unwrapStyleSheet,
  resultEqualityCheck,
  setStyleTextContent,
  hasDeniedPermission,
  useStore,
  useDispatch,
  useSelector,
  useExtensionRouter,
  useObservableSelector,
  usePrefValue,
  resolveBattleModeInfo,
  selectIsBattleMode,
  skipToken,
  filterUserStatusGeminiModels,
} from "./06_redux_settings_zod";
import {
  SymbolIcon,
  styleSheetSafeByReview,
  safeStyleRule,
  concatStyleSheets,
} from "./07_icons_and_svg_primitives";
import {
  PortalContainerProvider,
  useVoiceChatsQuery,
  AgentServiceContext,
  useRecordError,
  setActiveScreen,
  navigateToProjectScreen,
  formatDateOrTime,
  setContextProjectId,
  timestampToMillis,
  formatDuration,
  syncCreditsFromUserStatus,
  extractRpcUiErrorMessage,
  useVoiceCallStartedAt,
  extractAccessBlockedMessage,
  setAccessBlockedMessage,
  liveTranscriptOpenHandlers,
  setUserStatus,
  dateTimeFormat,
  selectUserStatus,
  useVoiceLiveLines,
  useModalStackEntry,
  interceptOverlayDismiss,
} from "./08_ui_primitives_floating_date";
import {
  Button,
  CompactTooltipBaseUi,
  DialogPopup,
  DialogPortal,
  DialogRoot,
  CortexStepHandlerContext,
  useCortexStepHandler,
  Modal,
  AttentionDotBadge,
  ModalCloseButton,
  classifyArtifactUri,
  useOptionalAgentStateProvider,
} from "./09_agent_state_and_modals";
import { AgentWindowConfigContext, useAdminSettingsPolicy } from "./10_window_render_artifacts";
import {
  useIsMobileLayout,
  BottomSheet,
  getRootSearchParams,
} from "./11_tanstack_dnd_browser_history";
import { useRouterState, useUpdateSearchParams } from "./12_comments_find_editor";
import { useCopyToClipboard } from "./13_dev_controls_and_flags";
import { SettingsView } from "./14_terminal_settings_onboarding";
export let IRenderService;
export let SettingsModalHost;
export let CharacterJoinerService;
export let EditorStateMessageSchema;
export let BattleModeTurnMarkers;
export let VoiceChatMarker;
export let OscLinkProvider;
export let QuotaBucketInfoSchema;
export let DecorationService;
export let QuotaGroupInfoSchema;
export let GetUserQuotaSummaryResponseSchema;
export let serviceDesc;
export let ExtensionApiService;
export let FitAddon;
export let HeaderButtonIcon;
export let C0Codes;
export let ShimmerText;
export let DomRenderer;
export let beforeTurnMarkers;
export let keybindings;
export let BRAIN_ARTIFACT_PATH_REGEX;
export let ICharSizeService;
export let CharSizeService;
export let getStepFileUris;
export let IMouseService;
export let maxWidth;
export let colorChannels;
export let DEFAULT_CONVERSATION_FILTERS;
export let isEditTrajectoryStep;
export let ISelectionService;
export let CustomViewHeaderTitle;
export let ICharacterJoinerService;
export let CoreBrowserService;
export let isStepInProgress;
export let color;
export let ILinkProviderService;
export let LinkProviderService;
export let isActiveToolStep;
export let getCodeActionTargetUri;
export let MouseService;
export let useBattleModeSession;
export let browser;
export let useSubConversationLabel;
export let useIsBattleModeFork;
export let useIsBattleConversation;
export let ICoreBrowserService;
export let IThemeService;
export let _ansiColors;
export let IDecorationService;
export let RenderService;
export let DEFAULT_ATTR_DATA;
export let Disposable2;
export let MutableDisposable;
export let VsEvent;
export let SelectionService;
export let Emitter2;
export let Viewport;
export let AccessibilityManager;
export let BufferDecorationRenderer;
export let OverviewRulerRenderer;
export let ThemeService;
export let Linkifier2;
export let C1_ESCAPED;
export let CompositionHelper;
export let CoreTerminal;
export let CellData;
export let KEYCODE_KEY_MAPPINGS;
let ErrorNoTelemetry;
let onCancellationRequested2;
let HorizontalScrollbar;
let IdleTaskQueueFallback;
let CircularList;
let LabeledDivider;
let isWebKit3;
let StringToUtf32;
let JoinedCellData;
let SortedList;
let voiceWorkRunsSelector;
let isChrome3;
let Utf8ToUtf32;
let decorationStartX;
let PERMISSION_MISSING_PREFIX_REGEX;
let isSafari2;
let Params;
let decorationEndX;
let TouchEventType;
let VoiceTranscriptCard;
let SettingsModalContent;
let PERMISSION_MISSING_REGEX;
let isStandalone;
let NULL_COLOR;
let DcsParser;
let InternalDecoration;
let rgba;
let DcsHandler;
let mouseWheelClassifier;
let DESKTOP_PERMISSION_MISSING_REGEX;
let isWindows4;
let file_third_party_gemini_coder_proto_iframe_messages;
let drawHeight;
let isLinux3;
let OscParser;
let overviewRulerColumnWidths;
let _isNative;
let DomRendererRowFactory;
let TransitionTable;
let host;
let drawX;
let isElectronRenderer3;
let _transitions;
let AGENT_MESSAGE_HEADER_REGEX;
let Language2;
let FastDomNode;
let WidthCache;
let setTimeout0IsFaster3;
let SelectionRenderModel;
let EscapeSequenceParser;
let C02;
let isChrome4;
let terminalClass;
let C12;
let KeyCodeStrMap;
let GlobalPointerMoveMonitor;
let bmpCombiningRanges;
let colorRed;
let host3;
let TimeBasedDebouncer;
let uiMap;
let EventType;
let TextMetricsMeasureStrategy;
let UnicodeV6;
let colorGreen;
let serviceDecoratorMap;
let userSettingsUSMap;
let Widget;
let DomMeasureStrategy;
let UnicodeService;
let colorBlue;
let FILE_EDIT_TOOL_NAMES;
let userSettingsGeneralMap;
let ScrollbarArrow;
let GLEVEL;
let colorAlpha;
let EVENT_KEY_CODE_MAP;
let BaseMeasureStrategy;
let KeyCodeUtils;
let ScreenDprMonitor;
let dirtyRowSwapTemp;
let HEADER_ICON_ARIA_LABELS;
let KeyCodeChord;
let cssColor;
let areSubConversationsIdle;
let ICoreMouseService;
let ctrlKeyMod;
let rgb;
let EMPTY_SUB_CONVERSATION_IDS;
let ICharsetService;
let metaKeyMod;
let ScrollbarVisibilityController;
let IInstantiationService;
let StandardKeyboardEvent;
let DirtyRowService;
let ILogService;
let IframeUtils;
let RenderDebouncer;
let InputHandler;
let userAgent3;
let IOscLinkService;
let StandardMouseEvent;
let AbstractScrollbar;
let platform2;
let GITHUB_REPO_TOOL_NAMES;
let IUnicodeService;
let StandardWheelEvent;
let ScrollbarState;
let TaskQueue;
let WriteBuffer;
let useBattleModeTurnMarkers;
let errorHandler2;
let CancellationToken2;
let VerticalScrollbar;
let IdleTaskQueue;
let FILE_VIEW_STEP_CASES;
let ScrollState;
let PriorityTaskQueue;
let nextMarkerId;
let IBufferService;
let BugIndicatingError2;
let DebouncedIdleTask;
let Marker;
let ICoreService;
let foreground;
let TERMINAL_STEP_CASES;
let TimeoutTimer;
let SmoothScrollingOperation;
let IOptionsService;
let background;
let TERMINAL_CORTEX_STEP_STATUSES;
let CompareResult2;
let IntervalTimer;
let SyncOutputHandler;
let TerminalBuffer;
let selectionBackgroundTransparent;
let Iterable2;
let Promises2;
let Scrollable;
let BufferSet;
let mainWindow;
let SmoothScrollingUpdate;
let BufferService;
let DisposableNone;
let AsyncIterableObject2;
let CharsetService;
let BufferLine;
let StopWatch2;
let DEFAULT_PROTOCOLS;
let DisposableStore2;
let CHARSETS;
let eventProfIdPool;
let MouseWheelClassifierData;
let SelectionModel;
let savedCharset;
let EMPTY_VOICE_CHATS;
let eventProfilingAll;
let windowRegistry;
let fromCharCode;
let JSC$13520__active;
let EMPTY_VOICE_CHAT_MARKERS_MAP;
let EventProfiling2;
let getWindowId;
let regExp3;
let DEFAULT_ENCODINGS;
let JSC$13523__params;
let DomListener;
let CoreMouseService;
let JSC$13527__active;
let LeakageMonitor2;
let TwoKeyMap;
let DEFAULT_MODES;
let userAgent32;
let OscHandler;
let leakageMonitorIdPool2;
let scheduleAtNextAnimationFrame;
let AbstractScrollableElement;
let ColorContrastCache;
let DEFAULT_DEC_PRIVATE_MODES;
let isMacintosh3;
let ListenerLeakError2;
let WindowIntervalTimer;
let SmoothScrollableElement;
let p5b;
let CoreService;
let _language2;
let HIGH_COMBINING;
let Stacktrace2;
let freeze2;
let ServiceCollection;
let _userAgent2;
let uint8Array;
let ListenerRefusalError2;
let AnimationFrameQueueItem;
let ansi256Colors;
let InstantiationService;
let $globalThis2;
let listenerIdPool;
let ansiCubeChannelValues;
let optionsToLogLevel;
let nodeProcess2;
let Listener;
let PASTE_CONTROL_CHARS_REGEX;
let ColorZoneStore;
let cursor;
let LogService;
let DEFAULT_OPTIONS;
let FONT_WEIGHT_OPTIONS;
let getWindow2;
let sortedListIndex;
let dateTimeFormat3;
let C13;
let cellDataWorkIndex;
let OptionsService;
let ExtendedAttrs;
let EventDeliveryQueue2;
let OscLinkService;
let WindowManager;
let X11_RGB_COLOR_REGEX;
let windowManager;
let AttributeData;
let HEX_COLOR_DIGITS_REGEX;
let EMPTY_VOICE_WORK_RUNS;
let isFirefox2;
function PortalContainerWrapper({ portalContainerRef: portalContainerRef, children: children }) {
  return (
    <PortalContainerProvider containerRef={portalContainerRef}>{children}</PortalContainerProvider>
  );
}
function SettingsBottomSheet({
  isOpen: isOpen,
  onClose: onClose,
  onClosed: onClosed,
  children: children,
}) {
  var ref = React.useRef(null);
  return (
    <BottomSheet
      open={isOpen}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          onClose();
        }
      }}
      onOpenChangeComplete={(nextOpen) => {
        if (!nextOpen) {
          onClosed?.();
        }
      }}
      height="95dvh"
    >
      <div ref={ref} className="relative flex min-h-0 flex-1 flex-col">
        {children ? (
          <PortalContainerWrapper portalContainerRef={ref}>{children}</PortalContainerWrapper>
        ) : null}
      </div>
    </BottomSheet>
  );
}
function SettingsDialog({
  isOpen: isOpen,
  onClose: onClose,
  isAnimatingOut: isAnimatingOut,
  onAnimationEnd: onAnimationEnd,
  modalFullScreen: modalFullScreen,
  showAvatarSpacer: showAvatarSpacer,
  children: children,
}) {
  var ref = React.useRef(null),
    ref2 = React.useRef(null),
    modalStackEntry = useModalStackEntry(isOpen, onClose);
  return (
    <DialogRoot
      open={isOpen}
      onOpenChange={(nextOpen, eventDetails) => {
        if (!(
          nextOpen ||
          interceptOverlayDismiss(eventDetails, modalStackEntry, ref.current, ref2.current)
        )) {
          onClose();
        }
      }}
    >
      <DialogPortal
        container={
          typeof document !== "undefined"
            ? (document.getElementById("root") ?? document.body)
            : undefined
        }
        keepMounted
      >
        <div
          ref={ref}
          className={joinClassNames(
            "fixed inset-0 z-[5000] flex items-center justify-center settings-modal-backdrop",
            modalFullScreen ? "p-0" : "p-8",
            isAnimatingOut
              ? "animate-modalFadeOut pointer-events-none bg-transparent"
              : "animate-modalFadeIn bg-black/30"
          )}
          style={{
            WebkitAppRegion: "no-drag",
            zIndex: 5e3,
          }}
          onAnimationEnd={onAnimationEnd}
          aria-hidden={isOpen ? undefined : "true"}
        >
          <DialogPopup
            ref={ref2}
            aria-label="Settings"
            className={joinClassNames(
              "agy-dialog bg-background w-full h-full overflow-hidden flex flex-col relative settings-modal-container outline-none",
              modalFullScreen
                ? "rounded-none shadow-none border-transparent max-w-full max-h-full"
                : "max-w-5xl max-h-[80vh] rounded-2xl shadow-2xl border",
              isAnimatingOut
                ? "animate-modalScaleOut opacity-0"
                : "animate-modalScaleIn opacity-100"
            )}
          >
            <ModalCloseButton
              onClick={onClose}
              autoFocus
              data-autofocus="true"
              className={joinClassNames(
                "absolute z-30 no-focus-ring",
                modalFullScreen ? "top-1.5" : "top-4",
                !(modalFullScreen && showAvatarSpacer) && "right-4"
              )}
              style={
                modalFullScreen && showAvatarSpacer
                  ? {
                      right: 89,
                    }
                  : undefined
              }
            />
            <div className="flex-1 overflow-hidden min-h-0">
              <PortalContainerWrapper portalContainerRef={ref}>{children}</PortalContainerWrapper>
            </div>
          </DialogPopup>
          <style>
            {
              "\n            @keyframes modalFadeIn {\n              from { opacity: 0; background-color: transparent; }\n              to { opacity: 1; background-color: var(--bg-overlay-subtle, rgba(0, 0, 0, 0.3)); }\n            }\n            @keyframes modalFadeOut {\n              from { opacity: 1; background-color: var(--bg-overlay-subtle, rgba(0, 0, 0, 0.3)); }\n              to { opacity: 0; background-color: transparent; }\n            }\n            @keyframes modalScaleIn {\n              from { opacity: 0; transform: scale(0.95); }\n              to { opacity: 1; transform: scale(1); }\n            }\n            @keyframes modalScaleOut {\n              from { opacity: 1; transform: scale(1); }\n              to { opacity: 0; transform: scale(0.95); }\n            }\n            .animate-modalFadeIn {\n              animation: modalFadeIn 200ms var(--ease-expo-out) forwards;\n            }\n            .animate-modalFadeOut {\n              animation: modalFadeOut 200ms var(--ease-expo-out) forwards;\n            }\n            .animate-modalScaleIn {\n              animation: modalScaleIn 200ms var(--ease-expo-out) forwards;\n            }\n            .animate-modalScaleOut {\n              animation: modalScaleOut 200ms var(--ease-expo-out) forwards;\n            }\n            .settings-modal-backdrop {\n              transition: padding 200ms var(--ease-expo-out);\n            }\n            .settings-modal-container {\n              transition: max-width 200ms var(--ease-expo-out),\n                          max-height 200ms var(--ease-expo-out),\n                          border-radius 200ms var(--ease-expo-out),\n                          border-color 200ms var(--ease-expo-out),\n                          box-shadow 200ms var(--ease-expo-out);\n            }\n          "
            }
          </style>
        </div>
      </DialogPortal>
    </DialogRoot>
  );
}
function hasPopulatedUserStatus(userStatus2) {
  return !!(
    userStatus2?.email ||
    userStatus2?.userTier ||
    userStatus2?.cascadeModelConfigData?.clientModelConfigs?.length
  );
}
async function syncUserStatus({
  agentService: agentService,
  store: store,
  geminiModelsOnly: geminiModelsOnly,
  onTelemetrySettingChanged: onTelemetrySettingChanged,
  isDisposed: isDisposed,
  onStatusUnavailable: onStatusUnavailable,
  ifFetchFails: ifFetchFails,
}) {
  let dispatch = store.dispatch;
  try {
    if (typeof agentService.getUserStatus !== "function") {
      if (ifFetchFails === "clearStatus")
        dispatch(setUserStatus(create(codeiumCommonPb.UserStatusSchema)));
    } else {
      var { userStatus: userStatus } = await agentService.getUserStatus();
      if (!isDisposed()) {
        if (userStatus) {
          let userStatus2 = store.getState().userStatus,
            accessBlockedMessage =
              ifFetchFails === "keepStatus" && hasPopulatedUserStatus(userStatus2)
                ? extractAccessBlockedMessage(userStatus)
                : undefined;
          if (accessBlockedMessage) dispatch(setAccessBlockedMessage(accessBlockedMessage));
          else if (
            ifFetchFails === "clearStatus" ||
            !hasPopulatedUserStatus(userStatus2) ||
            hasPopulatedUserStatus(userStatus)
          ) {
            dispatch(setUserStatus(filterUserStatusGeminiModels(userStatus, geminiModelsOnly)));
            if (userStatus.email)
              onTelemetrySettingChanged?.(
                !userStatus.disableTelemetry && !userStatus.userDataCollectionForceDisabled
              );
          }
        }
        if (!(userStatus?.email && !userStatus.cascadeModelConfigData?.errorMessage)) {
          onStatusUnavailable?.();
        }
      }
    }
  } catch (error) {
    undefined;
    console.warn("[UserStatusSync] Failed to fetch user status:", error);
    if (!isDisposed()) {
      var rpcErrorMessage =
        error instanceof ConnectError && error.code === 7
          ? extractRpcUiErrorMessage(error.rawMessage || error.message)
          : undefined;
      if ((agentService = rpcErrorMessage)) {
        dispatch(setAccessBlockedMessage(agentService));
      } else {
        if (ifFetchFails === "clearStatus") {
          dispatch(setUserStatus(create(codeiumCommonPb.UserStatusSchema)));
        }
        onStatusUnavailable?.();
      }
    }
  }
}
function useSignOutOnStatusUnavailable() {
  var store = useStore(),
    authService = useAgentManagerServices()?.core.authService;
  return React.useCallback(() => {
    if (selectCurrentAuthState(store.getState())?.state === "signedIn") {
      authService?.signOutIfServerHasNoCredential?.();
    }
  }, [store, authService]);
}
export function useRefreshUserStatus() {
  var store = useStore(),
    agentService = React.useContext(AgentServiceContext),
    featureManager = useFeatureManager(),
    geminiModelsOnly = featureManager.get("models")?.geminiModelsOnly === true,
    onTelemetrySettingChanged = featureManager.get("settings")?.onTelemetrySettingChanged,
    onStatusUnavailable = useSignOutOnStatusUnavailable();
  return React.useCallback(async () => {
    if (agentService) {
      var initialAuthState = selectCurrentAuthState(store.getState());
      await syncUserStatus({
        agentService: agentService,
        store: store,
        geminiModelsOnly: geminiModelsOnly,
        onTelemetrySettingChanged: onTelemetrySettingChanged,
        isDisposed: () => selectCurrentAuthState(store.getState()) !== initialAuthState,
        onStatusUnavailable: onStatusUnavailable,
        ifFetchFails: "keepStatus",
      });
    }
  }, [store, agentService, geminiModelsOnly, onTelemetrySettingChanged, onStatusUnavailable]);
}
export function UserStatusSync() {
  var dispatch = useDispatch(),
    store = useStore(),
    agentService = React.useContext(AgentServiceContext),
    selector = useSelector(selectCurrentAuthState),
    authService = useAgentManagerServices()?.core.authService,
    extensionRouter = useExtensionRouter(),
    featureManager = useFeatureManager(),
    geminiModelsOnly = featureManager.get("models")?.geminiModelsOnly === true,
    onTelemetrySettingChanged = featureManager.get("settings")?.onTelemetrySettingChanged,
    onStatusUnavailable = useSignOutOnStatusUnavailable();
  React.useEffect(() => {
    if (agentService)
      if (selector?.state === "signedOut")
        dispatch(setUserStatus(create(codeiumCommonPb.UserStatusSchema)));
      else {
        var disposed = false,
          isDisposed = () => disposed;
        syncUserStatus({
          agentService: agentService,
          store: store,
          geminiModelsOnly: geminiModelsOnly,
          onTelemetrySettingChanged: onTelemetrySettingChanged,
          isDisposed: isDisposed,
          onStatusUnavailable: onStatusUnavailable,
          ifFetchFails: "clearStatus",
        });
        var intervalId = setInterval(() => {
          syncUserStatus({
            agentService: agentService,
            store: store,
            geminiModelsOnly: geminiModelsOnly,
            onTelemetrySettingChanged: onTelemetrySettingChanged,
            isDisposed: isDisposed,
            onStatusUnavailable: onStatusUnavailable,
            ifFetchFails: "keepStatus",
          });
        }, 6e5);
        return () => {
          disposed = true;
          clearInterval(intervalId);
        };
      }
  }, [
    dispatch,
    store,
    agentService,
    selector,
    geminiModelsOnly,
    onTelemetrySettingChanged,
    onStatusUnavailable,
  ]);
  React.useEffect(() => {
    if (extensionRouter && agentService) {
      var disposed = false,
        refreshPromise = null,
        authCheckDone = false,
        needsRerun = false;
      extensionRouter.rpc(serviceDesc.method.refreshAuthStatus, async () => {
        if (refreshPromise) {
          if (authCheckDone) needsRerun = true;
          await refreshPromise;
          return {};
        }
        let refreshTask = (async () => {
          do {
            authCheckDone = needsRerun = false;
            let authStateBefore = selectCurrentAuthState(store.getState()),
              state = authStateBefore?.state;
            if (state !== "uninitialized" && state !== "validatingLogin")
              try {
                await authService?.checkCurrentAuthStatus?.();
              } catch (error) {
                undefined;
                console.warn("[UserStatusSync] Failed to refresh auth status:", error);
              }
            authCheckDone = true;
            let authStateAfter = selectCurrentAuthState(store.getState());
            if (!(
              disposed ||
              authStateAfter?.state === "signedOut" ||
              authStateAfter !== authStateBefore
            )) {
              await syncUserStatus({
                agentService: agentService,
                store: store,
                geminiModelsOnly: geminiModelsOnly,
                onTelemetrySettingChanged: onTelemetrySettingChanged,
                isDisposed: () =>
                  disposed || selectCurrentAuthState(store.getState()) !== authStateBefore,
                ifFetchFails: "keepStatus",
              });
            }
          } while (needsRerun && !disposed);
        })();
        refreshPromise = refreshTask;
        try {
          await refreshTask;
        } finally {
          undefined;
          refreshPromise = null;
        }
        return {};
      });
      return () => {
        disposed = true;
      };
    }
  }, [
    extensionRouter,
    agentService,
    authService,
    store,
    geminiModelsOnly,
    onTelemetrySettingChanged,
  ]);
  var userStatus = useSelector(selectUserStatus),
    useAICredits = usePrefValue("useAICredits") === true;
  React.useEffect(() => {
    dispatch(
      syncCreditsFromUserStatus({
        userStatus: userStatus,
        useAICredits: useAICredits,
      })
    );
  }, [dispatch, useAICredits, userStatus]);
  return null;
}
function createSidebarSelectKeybinding(key) {
  return {
    feature: null,
    applyAll: [
      {
        runtimeGating: {
          host: host3,
          customFlag: "enable-sidebar-redesign",
        },
        feature: [
          {
            binding: {
              ctrl: true,
              key: key,
            },
          },
        ],
      },
      {
        runtimeGating: {
          host: host3,
          os: ["darwin"],
          customFlag: "enable-sidebar-redesign",
        },
        feature: [
          {
            binding: {
              mod: true,
              key: key,
            },
          },
        ],
      },
    ],
  };
}
export function filterProject({ hasVisibleConversations: hasVisibleConversations }) {
  return hasVisibleConversations;
}
export function getSourceStepIndex(metadata) {
  return metadata?.sourceTrajectoryStepInfo?.stepIndex ?? -1;
}
export function hasLastTrajectoryStep(steps, trajectoryLength) {
  if (steps.length === 0 || trajectoryLength <= 0) return false;
  steps = getSourceStepIndex(steps[steps.length - 1].metadata);
  return steps >= 0 && steps === trajectoryLength - 1;
}
export function getStepCreatedAtMs(step) {
  return timestampToMillis(step.metadata?.createdAt) ?? 0;
}
function isFinalPlannerStep(step) {
  return (
    step.step.case === "plannerResponse" &&
    step.step.value.toolCalls.length === 0 &&
    step.step.case === "plannerResponse" &&
    !isPlannerResponseError(step) &&
    !!step.step.value.response.trim()
  );
}
function matchVoiceChatHandoffs(chat, turnStartTimesMs) {
  var handoffs = [],
    sortedTurnStartTimes = [...turnStartTimesMs].sort((q, t) => q - t),
    startedAtMs = chat.startedAtMs ?? 0,
    endBoundMs =
      chat.stoppedAtMs !== undefined ? chat.stoppedAtMs + 2e3 + 1 : Number.POSITIVE_INFINITY,
    hasExplicitHandoff = chat.lines.some(
      (line) => line.role === jetskiCortexPb.VoiceChatLine_Role.HANDOFF
    ),
    startTimeIndex = 0,
    claimTurnStartMs = (timeMs, upperBoundMs, turnStartMs) => {
      for (
        var candidateTimeMs = Math.max(startedAtMs, timeMs - 2e3);
        startTimeIndex < sortedTurnStartTimes.length &&
        sortedTurnStartTimes[startTimeIndex] < candidateTimeMs;
      )
        startTimeIndex++;
      candidateTimeMs = sortedTurnStartTimes[startTimeIndex];
      if (!(
        candidateTimeMs === undefined ||
        candidateTimeMs - timeMs > 1e4 ||
        candidateTimeMs >= upperBoundMs
      )) {
        if (
          turnStartMs !== undefined &&
          candidateTimeMs >= turnStartMs &&
          ((timeMs = sortedTurnStartTimes[startTimeIndex + 1]),
          timeMs === undefined || timeMs >= upperBoundMs || timeMs - turnStartMs > 1e4)
        )
          return;
        startTimeIndex++;
        return candidateTimeMs;
      }
    },
    getLineTimeMs = (lineIndex) => chat.lines[lineIndex].timeMs ?? 0,
    preHandoffLineIndices = [],
    flushImplicitHandoff = (preHandoffLineIndices2) => {
      if (!hasExplicitHandoff && preHandoffLineIndices.length !== 0) {
        for (
          var anchorTimeMs = Math.max(
            startedAtMs,
            (chat.lines[preHandoffLineIndices[0]].timeMs ?? 0) - 2e3
          );
          startTimeIndex < sortedTurnStartTimes.length &&
          sortedTurnStartTimes[startTimeIndex] < anchorTimeMs;
        )
          startTimeIndex++;
        var handoffTimeMs = sortedTurnStartTimes[startTimeIndex];
        if (!(handoffTimeMs === undefined || handoffTimeMs >= preHandoffLineIndices2)) {
          preHandoffLineIndices2 = preHandoffLineIndices
            .slice(0, 2)
            .filter((item) => (chat.lines[item].timeMs ?? 0) <= handoffTimeMs + 2e3);
          if (preHandoffLineIndices2.length !== 0) {
            anchorTimeMs = Math.max(...preHandoffLineIndices2.map(getLineTimeMs));
            if (!(handoffTimeMs - anchorTimeMs > 1e4)) {
              startTimeIndex++;
              handoffs.push({
                afterLineIndex: preHandoffLineIndices2[preHandoffLineIndices2.length - 1],
                preHandoffLineIndices: preHandoffLineIndices2,
                handoffTimeMs: handoffTimeMs,
                turnStartMs: handoffTimeMs,
              });
            }
          }
        }
      }
    };
  chat.lines.forEach((line, afterLineIndex) => {
    if (line.role === jetskiCortexPb.VoiceChatLine_Role.USER) {
      flushImplicitHandoff((chat.lines[afterLineIndex].timeMs ?? 0) - 2e3);
      preHandoffLineIndices = [afterLineIndex];
    } else if (
      line.role === jetskiCortexPb.VoiceChatLine_Role.VOICE &&
      preHandoffLineIndices.length > 0
    )
      preHandoffLineIndices.push(afterLineIndex);
    else if (
      line.role === jetskiCortexPb.VoiceChatLine_Role.HANDOFF &&
      (preHandoffLineIndices.length > 0 ||
        chat.lines[afterLineIndex - 1]?.role === jetskiCortexPb.VoiceChatLine_Role.HANDOFF)
    ) {
      var turnStartMs =
        line.timeMs !== undefined
          ? chat.lines
              .slice(afterLineIndex + 1)
              .find(
                (item) =>
                  item.role === jetskiCortexPb.VoiceChatLine_Role.HANDOFF &&
                  item.timeMs !== undefined &&
                  item.timeMs > line.timeMs
              )?.timeMs
          : undefined;
      turnStartMs =
        line.timeMs !== undefined
          ? claimTurnStartMs(line.timeMs, endBoundMs, turnStartMs)
          : undefined;
      handoffs.push({
        afterLineIndex: afterLineIndex,
        preHandoffLineIndices: preHandoffLineIndices,
        handoffTimeMs: line.timeMs,
        turnStartMs: turnStartMs,
      });
      preHandoffLineIndices = [];
    }
  });
  flushImplicitHandoff(endBoundMs);
  return handoffs;
}
function buildHandoffTurnStartMap(chat, turnStartTimesMs) {
  var map = new Map();
  chat = matchVoiceChatHandoffs(
    {
      startedAtMs: timestampToMillis(chat.startedAt),
      stoppedAtMs: timestampToMillis(chat.stoppedAt),
      lines: chat.lines.map((line) => ({
        role: line.role,
        timeMs: timestampToMillis(line.time),
      })),
    },
    turnStartTimesMs
  );
  for (let handoff of chat)
    if (handoff.turnStartMs !== undefined)
      for (let lineIndex of handoff.preHandoffLineIndices) map.set(lineIndex, handoff.turnStartMs);
  return map;
}
function getStepCompletedAtMs(item) {
  var completedAtMs = timestampToMillis(item.metadata?.completedAt);
  return completedAtMs
    ? completedAtMs
    : TERMINAL_CORTEX_STEP_STATUSES.has(item.status)
      ? getStepCreatedAtMs(item)
      : Number.POSITIVE_INFINITY;
}
export function getTurnEndTimeMs(userStep, steps) {
  return steps.reduce(
    (acc, item) =>
      Math.max(acc, timestampToMillis(item.metadata?.completedAt) ?? getStepCreatedAtMs(item)),
    userStep ? getStepCreatedAtMs(userStep) : 0
  );
}
export function findMidTurnStopTimeMs(voiceChatMarkers, steps, isTurnActive, beforeTurnMarkers2) {
  var maxStepCompletedAtMs = steps.reduce(
      (acc, item) => Math.max(acc, getStepCompletedAtMs(item)),
      0
    ),
    anchorIndex = beforeTurnMarkers2 ? steps.indexOf(beforeTurnMarkers2) : -1,
    anchorCreatedAtMs = beforeTurnMarkers2 ? getStepCreatedAtMs(beforeTurnMarkers2) : undefined,
    maxBeforeAnchorMs =
      anchorIndex > 0
        ? steps
            .slice(0, anchorIndex)
            .reduce((acc, item) => Math.max(acc, getStepCompletedAtMs(item)), 0)
        : 0,
    maxAfterAnchorMs =
      anchorIndex >= 0
        ? steps
            .slice(anchorIndex + 1)
            .reduce((acc, item) => Math.max(acc, getStepCompletedAtMs(item)), 0)
        : 0;
  steps = voiceChatMarkers
    .filter((item) => !item.before && item.kind === "stopped")
    .map((item) => item.timeMs)
    .filter((item) =>
      item === undefined
        ? false
        : anchorCreatedAtMs !== undefined && item > anchorCreatedAtMs
          ? maxAfterAnchorMs > item
            ? true
            : !isTurnActive || maxBeforeAnchorMs > item
              ? false
              : !voiceChatMarkers.some(
                  (item2) =>
                    !item2.before &&
                    !item2.retells &&
                    item2.kind !== "stopped" &&
                    item2.timeMs !== undefined &&
                    item2.timeMs > anchorCreatedAtMs &&
                    item2.timeMs <= item
                )
          : isTurnActive || maxStepCompletedAtMs > item
    );
  return steps.length > 0 ? Math.min(...steps) : undefined;
}
export function continuesIntoNextVoiceTurn(steps, steps2) {
  steps2 = steps2?.find((item) => item.step.case === "userInput");
  return (
    steps2 !== undefined &&
    steps2.step.case === "userInput" &&
    steps2.step.value.tags.includes("voice_turn") &&
    !steps.some(isFinalPlannerStep)
  );
}
export function findLastFinalPlannerStep(steps) {
  for (let b = steps.length - 1; b >= 0; b--) if (isFinalPlannerStep(steps[b])) return steps[b];
}
export function interleaveMidTurnMarkers(steps2, midTurnMarkers) {
  if (midTurnMarkers.length === 0)
    return [
      {
        kind: "steps",
        steps: steps2,
      },
    ];
  var lastFinalPlannerStep = findLastFinalPlannerStep(steps2),
    anchorSteps = midTurnMarkers.map((item) => {
      if (item.retells) return item.anchor ?? lastFinalPlannerStep;
      item = item.timeMs ?? Number.POSITIVE_INFINITY;
      for (let m = steps2.length - 1; m >= 0; m--)
        if (getStepCompletedAtMs(steps2[m]) <= item) return steps2[m];
    }),
    set = new Set(anchorSteps.filter((item) => item !== undefined && steps2.includes(item))),
    result = [],
    steps = [],
    markerIndex = 0;
  for (let step of steps2) {
    let stepCompletedAtMs = getStepCompletedAtMs(step);
    for (
      ;
      stepCompletedAtMs > 0 &&
      markerIndex < midTurnMarkers.length &&
      !set.has(anchorSteps[markerIndex]) &&
      stepCompletedAtMs > (midTurnMarkers[markerIndex].timeMs ?? Number.POSITIVE_INFINITY);
    ) {
      if (steps.length > 0)
        result.push({
          kind: "steps",
          steps: steps,
        });
      steps = [];
      result.push({
        kind: "marker",
        marker: midTurnMarkers[markerIndex++],
      });
    }
    steps.push(step);
    set.delete(step);
  }
  if (steps.length > 0) {
    result.push({
      kind: "steps",
      steps: steps,
    });
  }
  for (let marker of midTurnMarkers.slice(markerIndex))
    result.push({
      kind: "marker",
      marker: marker,
    });
  return result;
}
export function getVoiceChatMarkerKey(marker) {
  return `${marker.kind}:${timestampToMillis(marker.chat.startedAt)}`;
}
export function useIsVoiceRelayEnabled() {
  return !!useFeatureManager().get("inputComponent")?.enableVoiceRelay;
}
function hasVoiceChatContent(item) {
  return item.lines.some(
    (line) =>
      line.role === jetskiCortexPb.VoiceChatLine_Role.USER ||
      line.role === jetskiCortexPb.VoiceChatLine_Role.VOICE ||
      line.role === jetskiCortexPb.VoiceChatLine_Role.HANDOFF
  );
}
export function useVoiceChats(cascadeId, enabled = true) {
  var isVoiceRelayEnabled = useIsVoiceRelayEnabled(),
    queryArg = enabled && isVoiceRelayEnabled && cascadeId ? cascadeId : skipToken,
    {
      data = EMPTY_VOICE_CHATS,
      error: error,
      isFetching: isFetching,
      refetch: refetch,
    } = useVoiceChatsQuery(queryArg),
    recordError = useRecordError();
  React.useEffect(() => {
    if (error) {
      recordError(uiErrorIds.VOICE_CHATS_FETCH_FAILED, error);
    }
  }, [error, recordError]);
  var filteredChats = React.useMemo(
      () =>
        data.every((item) => !item.stoppedAt || hasVoiceChatContent(item))
          ? data
          : data.filter((item) => !item.stoppedAt || hasVoiceChatContent(item)),
      [data]
    ),
    startedAt = useVoiceCallStartedAt(cascadeId),
    lines = useVoiceLiveLines(cascadeId),
    [pendingLiveChat, setPendingLiveChat] = React.useState(() =>
      startedAt !== undefined
        ? {
            cascadeId: cascadeId,
            startedAt: startedAt,
            lines: lines,
          }
        : undefined
    );
  if (!(
    startedAt === undefined ||
    (pendingLiveChat?.cascadeId === cascadeId &&
      pendingLiveChat.startedAt === startedAt &&
      pendingLiveChat.lines === lines)
  )) {
    setPendingLiveChat({
      cascadeId: cascadeId,
      startedAt: startedAt,
      lines: lines,
    });
  }
  enabled =
    pendingLiveChat !== undefined &&
    pendingLiveChat.cascadeId === cascadeId &&
    data.some((item) => (timestampToMillis(item.startedAt) ?? 0) >= pendingLiveChat.startedAt);
  enabled =
    pendingLiveChat === undefined || pendingLiveChat.cascadeId !== cascadeId || enabled
      ? undefined
      : pendingLiveChat;
  var startedAt2 = enabled?.startedAt,
    needsRefetch = startedAt === undefined && startedAt2 !== undefined,
    pendingLines = needsRefetch ? enabled?.lines : undefined,
    ref = React.useRef(false);
  React.useEffect(() => {
    if (needsRefetch) {
      if (queryArg === skipToken) {
        setPendingLiveChat(undefined);
      } else {
        if (!(isFetching || ref.current)) {
          ref.current = true;
          refetch().finally(() => {
            ref.current = false;
            setPendingLiveChat(undefined);
          });
        }
      }
    } else {
      ref.current = false;
    }
  }, [needsRefetch, isFetching, queryArg, refetch]);
  return React.useMemo(() => {
    if (startedAt2 === undefined) return filteredChats;
    if (!pendingLines)
      return [
        ...filteredChats,
        create(jetskiCortexPb.VoiceChatSchema, {
          startedAt: timestampFromMs(startedAt2),
        }),
      ];
    if (pendingLines.length === 0) return filteredChats;
    var pendingVoiceChat = create(jetskiCortexPb.VoiceChatSchema, {
      startedAt: timestampFromMs(startedAt2),
      lines: pendingLines.map((item) =>
        create(jetskiCortexPb.VoiceChatLineSchema, {
          role:
            item.kind === "user"
              ? jetskiCortexPb.VoiceChatLine_Role.USER
              : jetskiCortexPb.VoiceChatLine_Role.VOICE,
          text: item.text,
          time: timestampFromMs(item.timeMs),
          spokenChars: item.spokenChars,
        })
      ),
    });
    return [...filteredChats, pendingVoiceChat];
  }, [pendingLines, filteredChats, startedAt2]);
}
function getStepCreatedAtMs2(step) {
  return timestampToMillis(step.metadata?.createdAt) ?? 0;
}
export function anchorVoiceChatsToSteps(stepsInSlice, voiceChats, containsLastStep = true) {
  if (voiceChats.length === 0) return EMPTY_VOICE_CHAT_MARKERS_MAP;
  var timedSteps = stepsInSlice.filter((item) => getStepCreatedAtMs2(item) > 0),
    maxCreatedAtMs = 0,
    stepTimestampsMs = timedSteps.map(
      (item) => (maxCreatedAtMs = Math.max(maxCreatedAtMs, getStepCreatedAtMs2(item)))
    ),
    voiceTurnStepIndices = timedSteps.reduce((acc, item, index) => {
      if (item.step.case === "userInput" && item.step.value.tags.includes("voice_turn")) {
        acc.push(index);
      }
      return acc;
    }, []),
    voiceTurnTimesMs = voiceTurnStepIndices.map((item) => getStepCreatedAtMs2(timedSteps[item])),
    startsAtStepZero =
      stepsInSlice.length === 0 || getSourceStepIndex(stepsInSlice[0].metadata) <= 0,
    map = new Map(),
    anchorMarker = (timeMs, marker, anchor = -1) => {
      var low = 0;
      for (var before = stepTimestampsMs.length; low < before;) {
        let mid = (low + before) >> 1;
        if (stepTimestampsMs[mid] > timeMs) {
          before = mid;
        } else {
          low = mid + 1;
        }
      }
      if (low === stepTimestampsMs.length && !containsLastStep) return anchor;
      low = Math.max(anchor, low - 1);
      before = low >= 0 ? timedSteps[low] : undefined;
      if (!before && !startsAtStepZero) return anchor;
      anchor = before ?? stepsInSlice[0];
      timeMs = before ? Math.max(timeMs, getStepCreatedAtMs2(before)) : timeMs;
      before = !before;
      map.set(anchor, [
        ...(map.get(anchor) ?? []),
        {
          ...marker,
          anchor: anchor,
          timeMs: timeMs,
          before: before,
        },
      ]);
      return low;
    };
  for (let chat of voiceChats) {
    voiceChats = timestampToMillis(chat.startedAt) ?? 0;
    let stoppedAtMs = timestampToMillis(chat.stoppedAt) ?? 0;
    if (chat.stoppedAt && !hasVoiceChatContent(chat)) continue;
    let minAnchorIndex = anchorMarker(voiceChats, {
        kind: "started",
        chat: chat,
      }),
      handoffTurnStartMap = buildHandoffTurnStartMap(chat, voiceTurnTimesMs),
      map = new Map();
    for (let stepIndex of voiceTurnStepIndices) {
      let stepCreatedAtMs2 = getStepCreatedAtMs2(timedSteps[stepIndex]);
      map.set(stepCreatedAtMs2, [...(map.get(stepCreatedAtMs2) ?? []), stepIndex]);
    }
    let lastTurnStartMs,
      latestLineTimeMs = voiceChats;
    chat.lines.forEach((line, index) => {
      var lineTimeMs = timestampToMillis(line.time);
      if (lineTimeMs !== undefined) {
        latestLineTimeMs = Math.max(latestLineTimeMs, lineTimeMs);
      }
      index = handoffTurnStartMap.get(index);
      if (!(
        index === undefined ||
        (line.role !== jetskiCortexPb.VoiceChatLine_Role.USER && index === lastTurnStartMs)
      )) {
        line = map.get(index)?.shift();
        if (line !== undefined) {
          minAnchorIndex = Math.max(minAnchorIndex, line);
        }
        lastTurnStartMs = index;
      }
    });
    if (chat.stoppedAt) {
      anchorMarker(
        Math.max(stoppedAtMs, latestLineTimeMs),
        {
          kind: "stopped",
          chat: chat,
        },
        minAnchorIndex
      );
    }
  }
  return map;
}
export function useFilteredVoiceTurns({
  cascadeId: cascadeId,
  turns: turns,
  trajectorySlice: trajectorySlice,
  getTrajectoryTurns: getTrajectoryTurns,
  debugMode: debugMode,
  enabled: enabled,
}) {
  var isVoiceRelayEnabled = useIsVoiceRelayEnabled(),
    recordError = useRecordError(),
    shouldFilter = enabled && isVoiceRelayEnabled && !debugMode && !!cascadeId;
  debugMode = useVoiceChats(cascadeId ?? "", shouldFilter).length > 0;
  enabled = React.useMemo(
    () =>
      !(
        !shouldFilter ||
        !trajectorySlice?.stepsInSlice.some(
          (item) => item.step.case === "userInput" && item.step.value.tags.includes("voice_turn")
        )
      ),
    [shouldFilter, trajectorySlice]
  );
  var hideVoiceTurns = shouldFilter && (debugMode || enabled),
    [voiceTurnsState, setVoiceTurnsState] = React.useState(() => ({
      cascadeId: undefined,
      byStart: new Map(),
    })),
    ref = React.useRef(null);
  if (ref.current === null) {
    ref.current = new Set();
  }
  var sliceVoiceTurnMap = React.useMemo(() => {
      var map = new Map();
      if (!hideVoiceTurns || !trajectorySlice) return map;
      for (let step of trajectorySlice.stepsInSlice) {
        let stepIndex = step.metadata?.sourceTrajectoryStepInfo?.stepIndex;
        if (stepIndex !== undefined) {
          if (!(stepIndex !== 0 && step.step.case !== "userInput")) {
            map.set(
              stepIndex,
              step.step.case === "userInput" && step.step.value.tags.includes("voice_turn")
            );
          }
        }
      }
      return map;
    }, [hideVoiceTurns, trajectorySlice]),
    cachedVoiceTurnMap =
      voiceTurnsState.cascadeId === cascadeId ? voiceTurnsState.byStart : undefined;
  React.useEffect(() => {
    if (hideVoiceTurns && cascadeId) {
      setVoiceTurnsState((prev) => {
        var changed = prev.cascadeId !== cascadeId,
          byStart = new Map(prev.cascadeId === cascadeId ? prev.byStart : new Map());
        for (let [entryStepIndex, entryIsVoiceTurn] of sliceVoiceTurnMap) {
          let turnStepIndex = entryStepIndex,
            isVoiceTurn = entryIsVoiceTurn;
          if (byStart.get(turnStepIndex) !== isVoiceTurn) {
            byStart.set(turnStepIndex, isVoiceTurn);
            changed = true;
          }
        }
        return changed
          ? {
              cascadeId: cascadeId,
              byStart: byStart,
            }
          : prev;
      });
    }
  }, [cascadeId, hideVoiceTurns, sliceVoiceTurnMap]);
  React.useEffect(() => {
    if (hideVoiceTurns && cascadeId && turns && getTrajectoryTurns) {
      var inFlightKeys = ref.current,
        stepIndices = turns
          .map((item) => item.startStepIndex)
          .filter(
            (item) =>
              !sliceVoiceTurnMap.has(item) &&
              !cachedVoiceTurnMap?.has(item) &&
              !inFlightKeys.has(`${cascadeId}:${item}`)
          );
      if (stepIndices.length !== 0) {
        for (let turnStartIndex of stepIndices) inFlightKeys.add(`${cascadeId}:${turnStartIndex}`);
        getTrajectoryTurns({
          conversationId: cascadeId,
          stepIndices: stepIndices,
        })
          .then((result) => {
            setVoiceTurnsState((byStart) => {
              byStart = new Map(byStart.cascadeId === cascadeId ? byStart.byStart : new Map());
              for (var z of stepIndices) {
                if (!byStart.has(z)) byStart.set(z, false);
              }
              for (let turn of result.turns) {
                z = turn.firstStep;
                z = z?.step.case === "userInput" && z.step.value.tags.includes("voice_turn");
                byStart.set(turn.startStepIndex, z);
              }
              return {
                cascadeId: cascadeId,
                byStart: byStart,
              };
            });
          })
          .catch((error) => {
            recordError(uiErrorIds.CONVERSATION_NAVIGATOR_TURN_LOAD_FAILED, error);
            setVoiceTurnsState((byStart) => {
              byStart = new Map(byStart.cascadeId === cascadeId ? byStart.byStart : new Map());
              for (let failedStepIndex of stepIndices) {
                if (!byStart.has(failedStepIndex)) byStart.set(failedStepIndex, false);
              }
              return {
                cascadeId: cascadeId,
                byStart: byStart,
              };
            });
          })
          .finally(() => {
            for (let settledStepIndex of stepIndices)
              inFlightKeys.delete(`${cascadeId}:${settledStepIndex}`);
          });
      }
    }
  }, [
    cascadeId,
    getTrajectoryTurns,
    hideVoiceTurns,
    cachedVoiceTurnMap,
    sliceVoiceTurnMap,
    recordError,
    turns,
  ]);
  return {
    turns: React.useMemo(
      () =>
        turns && hideVoiceTurns
          ? turns.filter(
              (item) =>
                (sliceVoiceTurnMap.get(item.startStepIndex) ??
                  cachedVoiceTurnMap?.get(item.startStepIndex)) !== true
            )
          : turns,
      [hideVoiceTurns, cachedVoiceTurnMap, sliceVoiceTurnMap, turns]
    ),
    hideVoiceTurns: hideVoiceTurns,
  };
}
function formatVoiceChatDuration(chat) {
  chat = Math.max(
    0,
    Math.round(
      ((timestampToMillis(chat.stoppedAt) ?? 0) - (timestampToMillis(chat.startedAt) ?? 0)) / 1e3
    )
  );
  var minutes = Math.floor(chat / 60);
  return minutes > 0 ? `${minutes}m ${String(chat % 60).padStart(2, "0")}s` : `${chat}s`;
}
function formatTranscriptWorkLabel(line) {
  return line.active
    ? "Working"
    : line.durationMs !== undefined && line.durationMs > 0
      ? `Worked for ${formatDuration(line.durationMs)}`
      : "Worked";
}
function hasCopyableTranscriptLines(lines) {
  return lines.some((item) => (item.kind === "work" ? !item.active : !item.interim && !!item.text));
}
function formatTranscriptForCopy(lines) {
  return lines
    .flatMap((item) => {
      var timestampPrefix =
        item.kind === "user" && item.timeMs !== undefined
          ? `[${dateTimeFormat3.format(new Date(item.timeMs))}] `
          : "";
      return item.kind === "work"
        ? item.active
          ? []
          : [`${timestampPrefix}${formatTranscriptWorkLabel(item)}`]
        : item.interim || !item.text
          ? []
          : [`${timestampPrefix}${item.kind === "user" ? "User" : "Assistant"}: ${item.text}`];
    })
    .join("\n\n");
}
function TranscriptLineTimestamp({ line: line }) {
  var id = `transcript-time-${React.useId()}`;
  if (line.kind !== "user" || line.interim || line.timeMs === undefined) return null;
  line = new Date(line.timeMs);
  return (
    <div className="mt-1 flex h-5 flex-row items-center justify-end select-none">
      <span
        data-screenshot-volatile
        data-testid="transcript-line-timestamp"
        data-tooltip-id={id}
        className="text-sm text-muted-foreground tabular-nums whitespace-nowrap"
      >
        {dateTimeFormat3.format(line)}
      </span>
      <CompactTooltipBaseUi id={id} place="top-end">
        {dateTimeFormat.format(line)}
      </CompactTooltipBaseUi>
    </div>
  );
}
function LiveTranscriptList({ lines: lines }) {
  return lines.length === 0 ? (
    <div className="flex h-full items-center justify-center p-6 text-muted-foreground">
      Nothing said yet
    </div>
  ) : (
    <ol data-testid="live-transcript" className="m-0 flex list-none flex-col px-5 pt-5 pb-7">
      {lines.map((line, className) => {
        var prevLine = className > 0 ? lines[className - 1] : undefined;
        className =
          className === 0
            ? undefined
            : line.kind === "work"
              ? "mt-1.5"
              : prevLine?.kind === "work" && line.kind === "voice"
                ? "mt-2"
                : "mt-5";
        return line.kind === "work" ? (
          ((prevLine = formatTranscriptWorkLabel(line)),
          (
            <li
              key={line.key}
              data-testid="transcript-work-line"
              className={joinClassNames(
                className,
                "leading-snug text-muted-foreground tabular-nums select-none"
              )}
            >
              {line.active ? (
                <ShimmerText active className="text-muted-foreground">
                  {prevLine}
                </ShimmerText>
              ) : (
                prevLine
              )}
            </li>
          ))
        ) : line.kind === "user" ? (
          <li key={line.key} className={joinClassNames(className, "flex flex-col items-end")}>
            <p
              data-testid="transcript-line-text"
              className={joinClassNames(
                "m-0 max-w-[85%] rounded-2xl rounded-tr-md bg-secondary px-3.5 py-2 leading-relaxed whitespace-pre-wrap",
                line.interim ? "text-muted-foreground" : "text-foreground"
              )}
            >
              {line.text}
            </p>
            <TranscriptLineTimestamp line={line} />
          </li>
        ) : (
          <li key={line.key} className={className}>
            <p
              data-testid="transcript-line-text"
              className="m-0 leading-relaxed whitespace-pre-wrap text-foreground"
            >
              {line.text}
            </p>
          </li>
        );
      })}
    </ol>
  );
}
function useFormattedVoiceLiveLines(cascadeId) {
  var voiceLiveLines = useVoiceLiveLines(cascadeId);
  return React.useMemo(
    () =>
      voiceLiveLines.map((item) => ({
        kind: item.kind,
        key: `${cascadeId}:${item.kind}${item.seq}`,
        text: item.text,
        timeMs: item.timeMs,
        interim: item.interim,
      })),
    [cascadeId, voiceLiveLines]
  );
}
function hasPermissionMissingPrefix(message) {
  return !!message && PERMISSION_MISSING_PREFIX_REGEX.test(message);
}
export function isDesktopPermissionMissing(name, messages) {
  return name !== "desktop" ? false : messages.some(hasPermissionMissingPrefix);
}
export function hasDesktopResultPermMissing(toolName, result) {
  return toolName === "desktop" && !!result && DESKTOP_PERMISSION_MISSING_REGEX.test(result);
}
export function containsPermissionMissing(content) {
  return !!content && PERMISSION_MISSING_REGEX.test(content);
}
export function parseAgentMessageEnvelope(content, sender) {
  var match = AGENT_MESSAGE_HEADER_REGEX.exec(content);
  content = match ? content.slice(match[0].length) : content;
  return (sender = sender?.trim() || match?.[1]?.trim())
    ? {
        sender: sender,
        content: content,
      }
    : {
        content: content,
      };
}
export function resolveRootAncestor(current, getParent) {
  var set = new Set([current]);
  for (let depth = 0; depth < 32; depth++) {
    let parent = getParent(current);
    if (!parent || set.has(parent)) break;
    set.add(parent);
    current = parent;
  }
  return current;
}
export function getComputerPermissionStatus(screenRecording) {
  var accessibility = screenRecording.accessibility ? "granted" : "missing";
  screenRecording = screenRecording.screenRecording
    ? screenRecording.screenRecordingNeedsRelaunch
      ? "relaunch"
      : "granted"
    : "missing";
  var readyCount = (accessibility === "granted" ? 1 : 0) + (screenRecording === "granted" ? 1 : 0);
  return {
    accessibility: accessibility,
    screenRecording: screenRecording,
    readyCount: readyCount,
    allReady: readyCount === 2,
  };
}
export function parsePermissionGuideResult(rawResult) {
  rawResult = typeof rawResult === "object" && rawResult !== null ? rawResult : {};
  var appName = rawResult.appName;
  return {
    guide: rawResult.guide === "shown" ? "shown" : "unavailable",
    appName: typeof appName === "string" ? appName.trim().slice(0, 100) : "",
  };
}
export function createComputerPermissionsClient(agyComputerPreview) {
  var getPermissions = agyComputerPreview?.getPermissions;
  if (!agyComputerPreview || typeof getPermissions !== "function") return null;
  var client = {
      getPermissions: async () => {
        var rawPermissions = await getPermissions.call(agyComputerPreview);
        var permissions =
          typeof rawPermissions !== "object" ||
          rawPermissions === null ||
          typeof rawPermissions.accessibility !== "boolean" ||
          typeof rawPermissions.screenRecording !== "boolean"
            ? null
            : {
                accessibility: rawPermissions.accessibility,
                screenRecording: rawPermissions.screenRecording,
                screenRecordingNeedsRelaunch: rawPermissions.screenRecordingNeedsRelaunch === true,
              };
        if (!permissions) throw Error("the host returned no permissions");
        return permissions;
      },
    },
    openPermissionSettings = agyComputerPreview.openPermissionSettings;
  if (typeof openPermissionSettings === "function") {
    client.openPermissionSettings = async (h) => {
      return parsePermissionGuideResult(await openPermissionSettings.call(agyComputerPreview, h));
    };
  }
  var closePermissionGuide = agyComputerPreview.closePermissionGuide;
  if (typeof closePermissionGuide === "function") {
    client.closePermissionGuide = () => closePermissionGuide.call(agyComputerPreview);
  }
  var relaunchApp = agyComputerPreview.relaunchApp;
  if (typeof relaunchApp === "function") {
    client.relaunchApp = () => relaunchApp.call(agyComputerPreview);
  }
  return client;
}
export function resolveStepRendererConfig(renderConfig, stepOrCase) {
  return (renderConfig = (stepOrCase =
    typeof stepOrCase === "string" ? stepOrCase : getEffectiveStepCase(stepOrCase))
    ? renderConfig[stepOrCase]
    : undefined)
    ? renderConfig
    : {
        isRendered: () => false,
        icon: null,
        isTool: false,
      };
}
export function isInvokeSubagentStep(step) {
  return getEffectiveStepCase(step) === "invokeSubagent"
    ? true
    : step.step.case === "generic" && step.metadata?.toolCall?.name === "invoke_subagent";
}
function isBrowserAgentPart(value) {
  return value.subtitle === "browser" || (!value.subtitle && value.title === "browser");
}
export function isBrowserSubagentStep(step) {
  var typedTrajectoryStep = resolveTypedTrajectoryStep(step);
  if (typedTrajectoryStep.step.case === "invokeSubagent")
    return (
      typedTrajectoryStep.step.value.subagents?.some(
        (subagent) => subagent.typeName === "browser"
      ) ?? false
    );
  if (step.step.case !== "generic" || step.metadata?.toolCall?.name !== "invoke_subagent")
    return false;
  step = getGenericStepRenderInfo(step);
  return (
    (step?.titleParts?.some(
      (titlePart) => titlePart.part?.case === "agent" && isBrowserAgentPart(titlePart.part.value)
    ) ??
      false) ||
    (step?.contentBlocks?.some(
      (contentBlock) =>
        contentBlock.block?.case === "agent" && isBrowserAgentPart(contentBlock.block.value)
    ) ??
      false)
  );
}
export function isMediaStep(step) {
  return getEffectiveStepCase(step) === "generateImage"
    ? true
    : step.step.case === "generic"
      ? (getGenericStepRenderInfo(step)?.contentBlocks?.some(
          (contentBlock) => contentBlock.block?.case === "media"
        ) ?? false)
      : false;
}
function isMcpAppViewStep(step) {
  step = resolveTypedTrajectoryStep(step);
  return step.step.case === "mcpTool" && !!step.step.value?.appView?.resourceUri;
}
export function isMediaOrInteractiveStep(step) {
  return (
    isMediaStep(step) || isMcpAppViewStep(step) || getEffectiveStepCase(step) === "askQuestion"
  );
}
function isStandaloneToolStep(step) {
  return (
    isMediaOrInteractiveStep(step) ||
    isInvokeSubagentStep(step) ||
    (step.step.case === "generic" &&
      GITHUB_REPO_TOOL_NAMES.has(step.metadata?.toolCall?.name ?? ""))
  );
}
export function getStepDisplayMode(
  step,
  isStepRendered,
  debugMode,
  isStandaloneTool = isStandaloneToolStep
) {
  if (step.step.case === "plannerResponse") {
    if (!debugMode && isPlannerResponseError(step)) return "invisible";
    isStepRendered = step.step.value;
    return isStepRendered?.response?.trim() ||
      (debugMode &&
        isPlannerResponseError(step) &&
        (step.error?.userErrorMessage || step.error?.shortError || step.error?.fullError))
      ? "text"
      : isStepRendered?.thinking || isStepRendered?.rawThinking
        ? "tool"
        : "invisible";
  }
  return step.step.case === "errorMessage"
    ? step.step.value?.shouldShowUser || debugMode
      ? "text"
      : "invisible"
    : (debugMode ||
          !step.error ||
          hasDeniedPermission(step) ||
          (getGenericStepRenderInfo(step)?.showOnError ?? false) ||
          isMcpAppViewStep(step) ||
          isDesktopPermissionMissing(step.metadata?.toolCall?.name, [
            step.error.userErrorMessage,
            step.error.shortError,
            step.error.fullError,
          ])) &&
        isStepRendered(step, debugMode)
      ? isStandaloneTool(step)
        ? "text"
        : "tool"
      : "invisible";
}
function isFileViewTrajectoryStep(step) {
  var stepCase = resolveTypedTrajectoryStep(step).step.case;
  if (!stepCase) return false;
  if (FILE_VIEW_STEP_CASES.has(stepCase)) return true;
  if (stepCase === "generic" && (stepCase = getGenericStepRenderInfo(step)?.aggregationKey))
    return stepCase === "files" || stepCase === "folders";
  stepCase = resolveTypedTrajectoryStep(step);
  step =
    stepCase.step.case === "mcpTool"
      ? stepCase.step.value.toolCall?.name
      : stepCase.step.case === "generic"
        ? step.metadata?.toolCall?.name
        : stepCase.step.case === "agencyToolCall"
          ? stepCase.step.value.functionName || step.metadata?.toolCall?.name
          : undefined;
  return !step ||
    step === "list_permissions" ||
    step.includes("search") ||
    step.includes("grep") ||
    step.includes("find")
    ? false
    : step.includes("file") ||
        step.includes("read") ||
        step.includes("view") ||
        step.includes("dir") ||
        step.includes("list");
}
export function getStepCategory(step) {
  if (isEditTrajectoryStep(step)) return "edit";
  var typedTrajectoryStep = resolveTypedTrajectoryStep(step),
    stepCase = typedTrajectoryStep.step.case;
  return (stepCase && TERMINAL_STEP_CASES.has(stepCase)) ||
    (stepCase === "generic" &&
      (getGenericStepRenderInfo(typedTrajectoryStep)?.aggregationKey === "terminal" ||
        step.metadata?.toolCall?.name === "run_command"))
    ? "terminal"
    : "other";
}
function isSingleVisibleTerminalStep(steps) {
  steps = steps.filter((item) => !isHiddenTrajectoryStep(item));
  return steps.length === 1 && getStepCategory(steps[0]) === "terminal";
}
export function isCollapsibleToolGroup(group) {
  return (
    group?.kind === "tools" &&
    !group.steps.every(isHiddenTrajectoryStep) &&
    !isSingleVisibleTerminalStep(group.steps)
  );
}
export function isHiddenTrajectoryStep(item) {
  var stepCase = item.step.case;
  return stepCase === "systemMessage" ||
    stepCase === "ephemeralMessage" ||
    stepCase === "checkpoint"
    ? true
    : stepCase === "plannerResponse"
      ? ((item = item.step.value),
        (stepCase = item?.response),
        !(!item?.thinking && !item?.rawThinking) && !stepCase?.trim())
      : false;
}
function normalizeStepFileUri(uri) {
  if ((uri = uri?.replace(/^"|"$/g, "").trim()))
    return normalizeUriKey(uri.startsWith("file://") ? uri : createFileUri(uri));
}
export function getStepsTargetNoun(steps, artifactsDir) {
  var fileCount = 0,
    artifactCount = 0,
    set = new Set();
  for (let step of steps)
    if (
      !isHiddenTrajectoryStep(step) &&
      !step.error &&
      (getStepCategory(step) === "edit" || isFileViewTrajectoryStep(step))
    ) {
      steps = resolveTypedTrajectoryStep(step);
      var fileUris = getStepFileUris(steps);
      if (fileUris[0]) {
        steps = normalizeStepFileUri(fileUris[0]);
      } else {
        if (steps.step.case === "listDirectory" && steps.step.value.directoryPathUri) {
          steps = normalizeStepFileUri(steps.step.value.directoryPathUri);
        } else {
          if (step.step.case === "generic") {
            steps = step.step.value.args;
            steps = normalizeStepFileUri(
              steps?.Path ?? steps?.AbsolutePath ?? steps?.DirectoryPath
            );
          } else {
            steps = undefined;
          }
        }
      }
      if ((fileUris = steps)) {
        if (set.has(fileUris)) continue;
        set.add(fileUris);
      }
      steps = step;
      var artifactsDirectory = artifactsDir;
      let typedTrajectoryStep = resolveTypedTrajectoryStep(steps);
      if (
        (typedTrajectoryStep.step.case === "codeAction" &&
          typedTrajectoryStep.step.value.isArtifactFile) ||
        (steps.step.case === "generic" && steps.step.value.args?.ArtifactMetadata) ||
        (fileUris &&
          artifactsDirectory &&
          classifyArtifactUri(fileUris, artifactsDirectory).kind === 1)
      ) {
        artifactCount++;
      } else {
        fileCount++;
      }
    }
  return fileCount > 0
    ? fileCount + artifactCount === 1
      ? "file"
      : "files"
    : artifactCount > 0
      ? artifactCount === 1
        ? "artifact"
        : "artifacts"
      : "";
}
export function getLatestStepFocusTitle(steps, isStepRendered, debugMode) {
  for (let d = steps.length - 1; d >= 0; d--) {
    let step = steps[d],
      stepFocusTitle = getStepFocusTitle(step);
    if (stepFocusTitle) return stepFocusTitle;
    if (
      step.step.case === "userInput" ||
      getStepDisplayMode(step, isStepRendered, debugMode, () => false) === "text"
    )
      break;
  }
}
export function groupToolAndTextSteps(inputSteps, isStepRendered, debugMode) {
  var groups = [],
    steps = [];
  for (let h = 0; h < inputSteps.length; h++) {
    let step = inputSteps[h];
    var focus = getStepFocusTitle(step) ?? focus;
    switch (getStepDisplayMode(step, isStepRendered, debugMode)) {
      case "text":
        if (steps.length > 0) {
          groups.push({
            kind: "tools",
            steps: steps,
            focus: focus,
          });
          steps = [];
        }
        if (!isStandaloneToolStep(step)) focus = undefined;
        groups.push({
          kind: "text",
          step: step,
        });
        break;
      case "tool":
        steps.push(step);
    }
  }
  if (steps.length > 0) {
    groups.push({
      kind: "tools",
      steps: steps,
      focus: focus,
    });
  }
  return groups;
}
function collectEdgeSteps(steps, direction, classifyStep) {
  for (
    var collected = [],
      f = direction === "forward" ? 0 : steps.length - 1,
      end = direction === "forward" ? steps.length : -1,
      delta = direction === "forward" ? 1 : -1;
    f !== end;
    f += delta
  ) {
    let step = steps[f],
      action = classifyStep(step);
    if (action === 0) collected.push(step);
    else if (action === 2) break;
  }
  return direction === "backward" ? collected.reverse() : collected;
}
export function getLeadingSteps(steps, isStepVisible) {
  return collectEdgeSteps(steps, "forward", (step) =>
    step.step.case === "systemMessage"
      ? 0
      : step.step.case === "ephemeralMessage"
        ? 1
        : step.step.case === "plannerResponse"
          ? isPlannerResponseError(step)
            ? 1
            : step.step.value?.response?.trim()
              ? 0
              : 2
          : isStepVisible(step)
            ? 2
            : 1
  );
}
function isUserMarkdownSystemStep(step) {
  return step.step.case === "systemMessage" && !!step.step.value?.metadata?.user_markdown;
}
export function getLeadingSystemSteps(steps, tailSteps) {
  steps = collectEdgeSteps(steps, "forward", (step) => {
    if (step.step.case === "systemMessage")
      return isUserMarkdownSystemStep(step) ? 2 : tailSteps(step) ? 0 : 1;
    if (step.step.case === "ephemeralMessage") return 1;
    if (step.step.case === "plannerResponse") {
      if (isPlannerResponseError(step)) return 1;
      step = step.step.value;
      return step?.response?.trim() || step?.thinking || step?.rawThinking ? 2 : 1;
    }
    return tailSteps(step) ? 2 : 1;
  });
  return steps.some(tailSteps) ? steps : [];
}
function getTrailingMcpAppThinkingSteps(steps, isStepVisible) {
  var thinkingSteps = [];
  for (let f = steps.length - 1; f >= 0; f--) {
    let step = steps[f];
    if (!isPlannerResponseError(step)) {
      a: {
        if (step.step.case !== "plannerResponse" || isPlannerResponseError(step)) {
          var isThinkingOnly = false;
          break a;
        }
        isThinkingOnly = step.step.value;
        isThinkingOnly =
          !isThinkingOnly?.response?.trim() &&
          !(!isThinkingOnly?.thinking && !isThinkingOnly?.rawThinking);
      }
      if (isThinkingOnly) thinkingSteps.push(step);
      else if (
        step.step.case !== "ephemeralMessage" &&
        (step.step.case !== "plannerResponse" || step.step.value?.response?.trim()) &&
        isStepVisible(step)
      )
        return thinkingSteps.length > 0 && isMcpAppViewStep(step) ? thinkingSteps : [];
    }
  }
  return [];
}
export function getTrailingSteps(steps, isStepVisible) {
  var trailingMcpAppThinkingSteps = getTrailingMcpAppThinkingSteps(steps, isStepVisible);
  steps = collectEdgeSteps(steps, "backward", (step) =>
    step.step.case === "plannerResponse"
      ? isPlannerResponseError(step)
        ? 1
        : step.step.value?.response?.trim() || trailingMcpAppThinkingSteps.includes(step)
          ? 0
          : step.step.value?.thinking || step.step.value?.rawThinking
            ? 2
            : 1
      : step.step.case === "errorMessage"
        ? step.step.value?.shouldShowUser
          ? 0
          : 1
        : isStandaloneToolStep(step) && isStepVisible(step)
          ? 0
          : step.step.case === "systemMessage"
            ? isStepVisible(step)
              ? 0
              : 1
            : step.step.case === "ephemeralMessage" ||
                step.metadata?.toolCall?.name === "swarm_wait"
              ? 1
              : isStepVisible(step)
                ? 2
                : 1
  );
  var index = steps.findIndex(
    (item) => !isHiddenTrajectoryStep(item) || isUserMarkdownSystemStep(item)
  );
  return index >= 0 ? steps.slice(index) : [];
}
export function hasVisibleToolSteps(steps, isStepVisible) {
  return steps.some((item) =>
    isHiddenTrajectoryStep(item) ||
    item.step.case === "plannerResponse" ||
    item.step.case === "errorMessage" ||
    isStandaloneToolStep(item)
      ? false
      : isStepVisible(item)
  );
}
export function getStepsDurationMs(steps) {
  var totalDurationMs = 0,
    startIndex = 0;
  for (let f = 1; f <= steps.length; f++)
    if (
      f === steps.length ||
      steps[f].metadata?.executionId !== steps[startIndex].metadata?.executionId
    ) {
      var segmentSteps = steps.slice(startIndex, f);
      startIndex = segmentSteps[0]?.metadata?.createdAt;
      segmentSteps = segmentSteps.at(-1);
      let metadata = segmentSteps?.metadata;
      segmentSteps =
        segmentSteps?.taskDetails?.movedToBackgroundAt ??
        metadata?.completedAt ??
        metadata?.createdAt;
      totalDurationMs +=
        startIndex && segmentSteps
          ? (Number(segmentSteps.seconds) - Number(startIndex.seconds)) * 1e3 +
            (segmentSteps.nanos - startIndex.nanos) / 1e6
          : 0;
      startIndex = f;
    }
  return totalDurationMs;
}
export function getSegmentExecutionId(segment) {
  return segment.steps.at(-1)?.metadata?.executionId ?? "";
}
function canMergeAdjacentToolSegments(
  prevSegment,
  nextSegment,
  { isStepVisible: isStepVisible, activeExecutionId: activeExecutionId }
) {
  if (
    getSegmentExecutionId(nextSegment) === activeExecutionId ||
    !hasVisibleToolSteps(prevSegment.steps, isStepVisible) ||
    !hasVisibleToolSteps(nextSegment.steps, isStepVisible)
  )
    return false;
  activeExecutionId = (step) => !isStepVisible(step);
  return (
    getTrailingSteps(prevSegment.steps, isStepVisible).every(activeExecutionId) &&
    getLeadingSteps(nextSegment.steps, isStepVisible).every(activeExecutionId)
  );
}
function mergeAdjacentSegments(segments, shouldMerge) {
  var merged = [];
  for (let segment of segments) {
    if ((segments = merged.at(-1)) && shouldMerge(segments, segment))
      merged[merged.length - 1] = {
        ...segments,
        steps: [...segments.steps, ...segment.steps],
      };
    else merged.push(segment);
  }
  return merged;
}
export function segmentStepsByExecution(steps2, isLatest = false, mergeOptions) {
  if (steps2.length === 0) return [];
  var segments = [],
    executionId = steps2[0]?.metadata?.executionId ?? "",
    steps = [];
  for (let step of steps2) {
    steps2 = step.metadata?.executionId ?? "";
    if (steps2 !== executionId && steps.length > 0) {
      segments.push({
        executionId: executionId,
        steps: steps,
        isLatest: false,
      });
      steps = [];
      executionId = steps2;
    }
    steps.push(step);
  }
  if (steps.length > 0) {
    segments.push({
      executionId: executionId,
      steps: steps,
      isLatest: false,
    });
  }
  if (mergeOptions) {
    executionId = mergeAdjacentSegments(segments, (prevSegment, nextSegment) => {
      nextSegment = nextSegment.steps.at(0);
      return (
        nextSegment !== undefined &&
        nextSegment.completedInteractions.length > 0 &&
        !nextSegment.taskDetails
      );
    });
    executionId = mergeAdjacentSegments(executionId, (prevSegment, nextSegment) =>
      canMergeAdjacentToolSegments(prevSegment, nextSegment, mergeOptions)
    );
    segments.splice(0, segments.length, ...executionId);
  }
  if (segments.length > 0) {
    segments[segments.length - 1].isLatest = isLatest;
  }
  return segments;
}
export function buildExecutionSegmentKeys(segments) {
  var lastExecutionId = "";
  return segments.map(({ executionId: executionId }) =>
    executionId
      ? (lastExecutionId = executionId)
      : lastExecutionId
        ? `after-${lastExecutionId}`
        : "lead"
  );
}
export function splitTurnStepsIntoParts(steps2, clearedAfterStep) {
  var parts = [],
    steps = [],
    flushSteps = (endIndex) => {
      if (steps.length > 0) {
        parts.push({
          kind: "agentSteps",
          steps: steps,
          key: `agent-steps-${endIndex}-${steps[0]?.metadata?.executionId || "default"}`,
        });
        steps = [];
      }
    };
  steps2.forEach((step, index) => {
    if (
      step.step.case === "systemMessage" &&
      step.step.value.metadata?.auto_proceed_uri !== undefined
    ) {
      flushSteps(index);
      parts.push({
        kind: "autoProceed",
        step: step,
        key: `auto-proceed-${index}-${step.metadata?.sourceTrajectoryStepInfo?.stepIndex || "default"}`,
      });
    } else {
      steps.push(step);
    }
    if (step === clearedAfterStep) {
      flushSteps(index + 1);
      parts.push({
        kind: "clearedNotice",
        key: "cleared-notice",
      });
    }
  });
  flushSteps(steps2.length);
  return parts;
}
export function getLastVisibleToolSegment(isStepVisible, getStepRendererConfig, activeExecutionId) {
  var lastPart = isStepVisible[isStepVisible.length - 1];
  if (
    lastPart &&
    lastPart.kind === "agentSteps" &&
    ((isStepVisible = (step) => getStepRendererConfig(step).isRendered(step, false)),
    (lastPart = segmentStepsByExecution(lastPart.steps, false, {
      isStepVisible: isStepVisible,
      activeExecutionId: activeExecutionId,
    })),
    (lastPart = lastPart[lastPart.length - 1]) &&
      (activeExecutionId === undefined || getSegmentExecutionId(lastPart) === activeExecutionId))
  )
    return hasVisibleToolSteps(lastPart.steps, isStepVisible) ? lastPart : undefined;
}
export function hasCollapsibleTailToolGroup(
  parts,
  getStepRendererConfig,
  isTurnInactive,
  activeExecutionId
) {
  if (isTurnInactive) return false;
  isTurnInactive = getLastVisibleToolSegment(parts, getStepRendererConfig, activeExecutionId);
  if (!isTurnInactive) return false;
  parts = (entry) => getStepRendererConfig(entry).isRendered(entry, false);
  var leadingSteps = getLeadingSteps(isTurnInactive.steps, parts);
  isTurnInactive = isTurnInactive.steps.filter((step) => !leadingSteps.includes(step));
  var trailingSteps = getTrailingSteps(isTurnInactive, parts);
  parts = isTurnInactive.filter((item) => !trailingSteps.includes(item));
  parts = groupToolAndTextSteps(
    parts,
    (entry, debugMode) => getStepRendererConfig(entry).isRendered(entry, debugMode),
    false
  );
  return parts.some((item) => item.kind === "tools" && item.steps.some(isActiveToolStep))
    ? parts.some((item) => isCollapsibleToolGroup(item) && item.steps.some(isActiveToolStep))
    : trailingSteps.length > 0
      ? false
      : isCollapsibleToolGroup(parts[parts.length - 1]);
}
function extractVoiceWorkRuns(trajectorySlice, isRunning) {
  var stepsInSlice = trajectorySlice?.stepsInSlice;
  if (!trajectorySlice || !stepsInSlice || stepsInSlice.length === 0) return EMPTY_VOICE_WORK_RUNS;
  trajectorySlice = trajectorySlice.stepsSlice ? sliceContainsLastStep(trajectorySlice) : true;
  for (var workRuns = [], f = 0; f < stepsInSlice.length;) {
    var step = stepsInSlice[f];
    if (step.step.case !== "userInput") {
      f++;
      continue;
    }
    let nextIndex = f + 1;
    for (; nextIndex < stepsInSlice.length && stepsInSlice[nextIndex].step.case !== "userInput";)
      nextIndex++;
    if (step.step.value.tags.includes("voice_turn")) {
      let startMs = timestampToMillis(step.metadata?.createdAt) ?? 0;
      var turnSteps = stepsInSlice.slice(f + 1, nextIndex);
      let active = trajectorySlice && nextIndex === stepsInSlice.length && isRunning,
        durationMs;
      if (!active && turnSteps.length > 0) {
        turnSteps = getStepsDurationMs(turnSteps);
        if (turnSteps > 0) {
          durationMs = turnSteps;
        }
      }
      step = getSourceStepIndex(step.metadata);
      workRuns.push({
        key: `w${step >= 0 ? step : f}`,
        startMs: startMs,
        durationMs: durationMs,
        active: active,
      });
    }
    f = nextIndex;
  }
  return workRuns.length === 0
    ? EMPTY_VOICE_WORK_RUNS
    : workRuns.sort((k, l) => k.startMs - l.startMs);
}
function appendOrMergeWorkRun(lines, workLine) {
  var lastLine = lines[lines.length - 1];
  if (lastLine?.kind === "work") {
    let totalDurationMs = (lastLine.durationMs ?? 0) + (workLine.durationMs ?? 0);
    lines[lines.length - 1] = {
      kind: "work",
      key: lastLine.key,
      timeMs: lastLine.timeMs ?? workLine.timeMs,
      durationMs: totalDurationMs > 0 ? totalDurationMs : undefined,
      active: !(!lastLine.active && !workLine.active),
    };
  } else lines.push(workLine);
}
function mergeTranscriptWithWorkRuns(
  transcriptKey,
  startedAtMs,
  stoppedAtMs,
  lines,
  observableSelector
) {
  if (lines.length === 0) return [];
  var handoffs = matchVoiceChatHandoffs(
    {
      startedAtMs: startedAtMs,
      stoppedAtMs: stoppedAtMs,
      lines: lines,
    },
    observableSelector.map((item) => item.startMs)
  );
  if (handoffs.length === 0) return lines.flatMap((item) => (item.spoken ? [item.spoken] : []));
  startedAtMs = new Map();
  for (var handoffsByLine of observableSelector) {
    if ((observableSelector = startedAtMs.get(handoffsByLine.startMs)))
      observableSelector.push(handoffsByLine);
    else startedAtMs.set(handoffsByLine.startMs, [handoffsByLine]);
  }
  handoffsByLine = new Map();
  for (var lastSpokenIndex of handoffs) {
    if ((handoffs = handoffsByLine.get(lastSpokenIndex.afterLineIndex)))
      handoffs.push(lastSpokenIndex);
    else handoffsByLine.set(lastSpokenIndex.afterLineIndex, [lastSpokenIndex]);
  }
  lastSpokenIndex = -1;
  for (handoffs = lines.length - 1; handoffs >= 0; handoffs--)
    if (lines[handoffs].spoken) {
      lastSpokenIndex = handoffs;
      break;
    }
  handoffs = [];
  for (observableSelector = 0; observableSelector < lines.length; observableSelector++) {
    var spokenLine = lines[observableSelector].spoken;
    if (spokenLine) {
      handoffs.push(spokenLine);
    }
    var lineHandoffs = handoffsByLine.get(observableSelector);
    if (!lineHandoffs) continue;
    spokenLine = stoppedAtMs === undefined || observableSelector >= lastSpokenIndex;
    for (let handoff of lineHandoffs) {
      lineHandoffs =
        handoff.turnStartMs !== undefined
          ? startedAtMs.get(handoff.turnStartMs)?.shift()
          : undefined;
      appendOrMergeWorkRun(handoffs, {
        kind: "work",
        key: lineHandoffs
          ? `${transcriptKey}:${lineHandoffs.key}`
          : `${transcriptKey}:w${observableSelector}`,
        timeMs:
          handoff.handoffTimeMs ??
          (lineHandoffs && lineHandoffs.startMs > 0 ? lineHandoffs.startMs : undefined),
        durationMs: lineHandoffs?.durationMs,
        active: spokenLine && !!lineHandoffs?.active,
      });
    }
  }
  return handoffs;
}
function useVoiceChatTranscript({ cascadeId: cascadeId, startedAtMs: startedAtMs }) {
  var voiceCallStartedAt = useVoiceCallStartedAt(cascadeId),
    isLive =
      voiceCallStartedAt !== undefined &&
      (startedAtMs === undefined || startedAtMs === voiceCallStartedAt),
    formattedVoiceLiveLines = useFormattedVoiceLiveLines(cascadeId),
    voiceChats = useVoiceChats(cascadeId, !isLive),
    voiceChat = React.useMemo(
      () =>
        startedAtMs !== undefined
          ? voiceChats.find((item) => timestampToMillis(item.startedAt) === startedAtMs)
          : voiceChats[voiceChats.length - 1],
      [voiceChats, startedAtMs]
    ),
    transcriptKey = `${cascadeId}:${(isLive ? voiceCallStartedAt : (timestampToMillis(voiceChat?.startedAt) ?? startedAtMs)) ?? "empty"}`;
  cascadeId = useOptionalAgentStateProvider(cascadeId) ?? noopStateProvider;
  var observableSelector = useObservableSelector(cascadeId, voiceWorkRunsSelector);
  cascadeId = React.useMemo(
    () =>
      voiceCallStartedAt === undefined
        ? formattedVoiceLiveLines
        : mergeTranscriptWithWorkRuns(
            transcriptKey,
            voiceCallStartedAt,
            undefined,
            formattedVoiceLiveLines.map((spoken) => ({
              role:
                spoken.kind === "user"
                  ? jetskiCortexPb.VoiceChatLine_Role.USER
                  : jetskiCortexPb.VoiceChatLine_Role.VOICE,
              timeMs: spoken.timeMs,
              spoken: spoken,
            })),
            observableSelector
          ),
    [formattedVoiceLiveLines, voiceCallStartedAt, transcriptKey, observableSelector]
  );
  var recordedLines = React.useMemo(
    () =>
      voiceChat
        ? mergeTranscriptWithWorkRuns(
            transcriptKey,
            timestampToMillis(voiceChat.startedAt),
            timestampToMillis(voiceChat.stoppedAt),
            voiceChat.lines.map((line, index) => {
              var timeMs = timestampToMillis(line.time);
              return {
                role: line.role,
                timeMs: timeMs,
                spoken:
                  line.role === jetskiCortexPb.VoiceChatLine_Role.USER ||
                  line.role === jetskiCortexPb.VoiceChatLine_Role.VOICE
                    ? {
                        kind:
                          line.role === jetskiCortexPb.VoiceChatLine_Role.USER ? "user" : "voice",
                        key: `${transcriptKey}:s${index}`,
                        text: line.text,
                        timeMs: timeMs,
                      }
                    : undefined,
              };
            }),
            observableSelector
          )
        : [],
    [voiceChat, transcriptKey, observableSelector]
  );
  return {
    lines: isLive ? cascadeId : recordedLines,
    isLive: isLive,
    transcriptKey: transcriptKey,
  };
}
function CopyVoiceTranscriptButton({ lines: lines }) {
  var { copied: copied, copy: copy } = useCopyToClipboard(),
    dataTooltipId = `copy-transcript-${React.useId()}`;
  return hasCopyableTranscriptLines(lines) ? (
    <>
      <HeaderButtonIcon
        iconName={copied ? "check" : "content_copy"}
        aria-label={copied ? "Copied transcript" : "Copy transcript"}
        dataTestId="copy-voice-transcript"
        dataTooltipId={dataTooltipId}
        onClick={() => {
          copy(formatTranscriptForCopy(lines));
        }}
      />
      <CompactTooltipBaseUi id={dataTooltipId} place="bottom-end">
        {copied ? "Copied" : "Copy transcript"}
      </CompactTooltipBaseUi>
    </>
  ) : null;
}
function Content2({ inputs: inputs }) {
  var cascadeId = inputs.cascadeId,
    startedAtMs = inputs.startedAtMs,
    { lines: lines, isLive: isLive, transcriptKey: transcriptKey } = useVoiceChatTranscript(inputs);
  inputs = hasCopyableTranscriptLines(lines);
  var ref = React.useRef(null),
    ref2 = React.useRef(true);
  React.useLayoutEffect(() => {
    ref2.current = true;
  }, [cascadeId, startedAtMs, isLive]);
  React.useLayoutEffect(() => {
    var scrollContainer = ref.current;
    if (scrollContainer && ref2.current) {
      scrollContainer.scrollTop = scrollContainer.scrollHeight;
    }
  }, [lines]);
  return (
    <div className="flex h-full flex-col">
      {inputs && (
        <div className="flex shrink-0 items-center justify-end px-4 pt-2">
          <CopyVoiceTranscriptButton key={transcriptKey} lines={lines} />
        </div>
      )}
      <div
        ref={ref}
        data-testid="live-transcript-pane"
        onScroll={(event) => {
          event = event.currentTarget;
          ref2.current = event.scrollHeight - event.scrollTop - event.clientHeight < 32;
        }}
        className="min-h-0 flex-1 overflow-y-auto"
      >
        <LiveTranscriptList key={transcriptKey} lines={lines} />
      </div>
    </div>
  );
}
export function createTranscriptPaneDescriptor(title) {
  return {
    toString: (inputs) => JSON.stringify(inputs),
    fromString: (serialized) => JSON.parse(serialized),
    isEqual: (b, c) => b.cascadeId === c.cascadeId && b.startedAtMs === c.startedAtMs,
    title: title ?? "Live transcript",
    icon: "article",
    MainHeader: () => {
      var isGoogleInternal =
        React.useContext(AgentWindowConfigContext)?.product?.isGoogleInternal ?? true;
      return (
        <CustomViewHeaderTitle
          icon={{
            type: "googleSymbol",
            name: "article",
          }}
          text={title ?? (isGoogleInternal ? "Live transcript" : "Voice transcript")}
        />
      );
    },
    Content: Content2,
    hideFindInPane: true,
  };
}
export /*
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
*/
function proposeDimensions(fitAddon) {
  if (
    fitAddon._terminal &&
    fitAddon._terminal.element &&
    fitAddon._terminal.element.parentElement
  ) {
    var dimensions = fitAddon._terminal._core._renderService.dimensions;
    if (dimensions.css.cell.width !== 0 && dimensions.css.cell.height !== 0) {
      var scrollbarWidth =
          fitAddon._terminal.options.scrollback === 0
            ? 0
            : fitAddon._terminal.options.overviewRuler?.width || 14,
        parentStyle = window.getComputedStyle(fitAddon._terminal.element.parentElement),
        parentHeight = parseInt(parentStyle.getPropertyValue("height"));
      parentStyle = Math.max(0, parseInt(parentStyle.getPropertyValue("width")));
      var elementStyle = window.getComputedStyle(fitAddon._terminal.element);
      fitAddon = parseInt(elementStyle.getPropertyValue("padding-top"));
      var paddingBottom = parseInt(elementStyle.getPropertyValue("padding-bottom")),
        paddingRight = parseInt(elementStyle.getPropertyValue("padding-right"));
      elementStyle = parseInt(elementStyle.getPropertyValue("padding-left"));
      return {
        cols: Math.max(
          2,
          Math.floor(
            (parentStyle - (paddingRight + elementStyle) - scrollbarWidth) /
              dimensions.css.cell.width
          )
        ),
        rows: Math.max(
          1,
          Math.floor((parentHeight - (fitAddon + paddingBottom)) / dimensions.css.cell.height)
        ),
      };
    }
  }
}
function flushDebouncedA11yRows(debouncedRenderer) {
  if (
    debouncedRenderer.JSC$13155__rowStart !== undefined &&
    debouncedRenderer.JSC$13155__rowEnd !== undefined &&
    debouncedRenderer.JSC$13155__rowCount !== undefined
  ) {
    var rowStart = Math.max(debouncedRenderer.JSC$13155__rowStart, 0),
      rowEnd = Math.min(
        debouncedRenderer.JSC$13155__rowEnd,
        debouncedRenderer.JSC$13155__rowCount - 1
      );
    debouncedRenderer.JSC$13155__rowStart = undefined;
    debouncedRenderer.JSC$13155__rowEnd = undefined;
    debouncedRenderer.JSC$13155__renderCallback(rowStart, rowEnd);
  }
}
function createDecorator(serviceId) {
  function decorator(di$target, key, index) {
    if (arguments.length !== 3)
      throw Error("@IServiceName-decorator can only be used to decorate a parameter");
    var id = decorator;
    if (di$target.di$target === di$target) {
      di$target.di$dependencies.push({
        id: id,
        index: index,
      });
    } else {
      di$target.di$dependencies = [
        {
          id: id,
          index: index,
        },
      ];
      di$target.di$target = di$target;
    }
  }
  if (serviceDecoratorMap.has(serviceId)) return serviceDecoratorMap.get(serviceId);
  decorator._id = serviceId;
  serviceDecoratorMap.set(serviceId, decorator);
  return decorator;
}
function onUnexpectedError2(error) {
  if (!(error instanceof Error && error.name === "Canceled" && error.message === "Canceled")) {
    errorHandler2.JSC$13160_unexpectedErrorHandler(error);
    errorHandler2.emit(error);
  }
}
function once(fn) {
  var thisArg = this,
    didCall = false,
    result;
  return function () {
    if (didCall) return result;
    didCall = true;
    return (result = fn.apply(thisArg, arguments));
  };
}
function dispose2(disposable) {
  if (Iterable2.is(disposable)) {
    let errors = [];
    for (let item of disposable)
      if (item)
        try {
          item.dispose();
        } catch (error) {
          errors.push(error);
        }
    if (errors.length === 1) throw errors[0];
    if (errors.length > 1)
      throw new AggregateError(errors, "Encountered errors while disposing of store");
    return Array.isArray(disposable) ? [] : disposable;
  }
  if (disposable) {
    disposable.dispose();
    return disposable;
  }
}
function combinedDisposable2(...disposables) {
  return toDisposable(() => dispose2(disposables));
}
export function toDisposable(fn) {
  return {
    dispose: once(() => {
      fn();
    }),
  };
}
function getMostFrequentStack2(stacktrace) {
  if (stacktrace.JSC$13200__stacks) {
    var maxCount = 0;
    for (let [stack, count] of stacktrace.JSC$13200__stacks) {
      stacktrace = stack;
      let currentCount = count;
      if (!mostFrequent || maxCount < currentCount) {
        var mostFrequent = [stacktrace, currentCount];
        maxCount = currentCount;
      }
    }
    return mostFrequent;
  }
}
function deliverEventToListener(emitter, listener, event) {
  if (listener)
    if ((emitter = emitter.JSC$13214__options?.onListenerError || onUnexpectedError2))
      try {
        listener.value(event);
      } catch (error) {
        emitter(error);
      }
    else listener.value(event);
}
function deliverEventQueue(emitter, JSC$13214__deliveryQueue) {
  for (
    var _listeners = JSC$13214__deliveryQueue.current._listeners;
    JSC$13214__deliveryQueue.i < JSC$13214__deliveryQueue.end;
  )
    deliverEventToListener(
      emitter,
      _listeners[JSC$13214__deliveryQueue.i++],
      JSC$13214__deliveryQueue.value
    );
  JSC$13214__deliveryQueue.reset();
}
function extractKeyCode(browserEvent) {
  if (browserEvent.charCode) {
    browserEvent = String.fromCharCode(browserEvent.charCode).toUpperCase();
    return KeyCodeUtils.fromString(browserEvent);
  }
  browserEvent = browserEvent.keyCode;
  if (browserEvent === 3) return 7;
  if (isFirefox2)
    switch (browserEvent) {
      case 59:
        return 85;
      case 60:
        if (isLinux3) return 97;
        break;
      case 61:
        return 86;
      case 107:
        return 109;
      case 109:
        return 111;
      case 173:
        return 88;
      case 224:
        if (isMacintosh3) return 57;
    }
  else if (
    isWebKit3 &&
    ((isMacintosh3 && browserEvent === 93) || (!isMacintosh3 && browserEvent === 92))
  )
    return 57;
  return EVENT_KEY_CODE_MAP[browserEvent] || 0;
}
function setTimeoutIfNotSet(_revealTimer, callback) {
  if (_revealTimer._isDisposed)
    throw new BugIndicatingError2("Calling 'setIfNotSet' on a disposed TimeoutTimer");
  if (_revealTimer.JSC$13243__token === -1) {
    _revealTimer.JSC$13243__token = setTimeout(() => {
      _revealTimer.JSC$13243__token = -1;
      callback();
    }, 0);
  }
}
function cancelAndSetTimeout(timer, callback, timeout) {
  if (timer._isDisposed)
    throw new BugIndicatingError2("Calling 'cancelAndSet' on a disposed TimeoutTimer");
  timer.cancel();
  timer.JSC$13243__token = setTimeout(() => {
    timer.JSC$13243__token = -1;
    callback();
  }, timeout);
}
function mapAsyncIterable(iterable, mapFn) {
  return new AsyncIterableObject2(async (emitter) => {
    for await (let item of iterable) {
      emitter.emitOne(mapFn(item));
    }
  });
}
function filterAsyncIterable(iterable, predicate) {
  return new AsyncIterableObject2(async (emitter) => {
    for await (let item of iterable) {
      if (predicate(item)) {
        emitter.emitOne(item);
      }
    }
  });
}
async function asyncIterableToPromise(iterable) {
  let items = [];
  for await (let item of iterable) {
    items.push(item);
  }
  return items;
}
export function addDisposableListener(node, type, handler, useCapture) {
  return new DomListener(node, type, handler, useCapture);
}
function addDisposablePointerDownListener(node, handler) {
  return addDisposableListener(node, "pointerdown", handler);
}
function compareAnimationFramePriority(first, second) {
  return second.priority - first.priority;
}
export function pasteToTerminal(text, textarea, coreService, optionsService) {
  text = text
    .replace(/\r?\n/g, "\r")
    .replace(/\x1b/g, "\u241b")
    .replace(PASTE_CONTROL_CHARS_REGEX, "");
  text =
    coreService.decPrivateModes.bracketedPasteMode &&
    optionsService.rawOptions.ignoreBracketedPasteMode !== true
      ? "\u001b[200~" + text.replace(/\x1b/g, "\u241b") + "\u001b[201~"
      : text;
  coreService.triggerDataEvent(text, true);
  textarea.value = "";
}
export function moveTextAreaUnderMouseCursor(event, textarea, screenElement) {
  var boundingClientRect = screenElement.getBoundingClientRect();
  screenElement = event.clientX - boundingClientRect.left - 10;
  event = event.clientY - boundingClientRect.top - 10;
  textarea.style.width = "20px";
  textarea.style.height = "20px";
  textarea.style.left = `${screenElement}px`;
  textarea.style.top = `${event}px`;
  textarea.style.zIndex = "1000";
  textarea.focus();
}
function toColorRGB(color) {
  return [(color >>> 16) & 255, (color >>> 8) & 255, color & 255];
}
function stringFromCodePoint(codePoint) {
  return codePoint > 65535
    ? ((codePoint -= 65536),
      String.fromCharCode((codePoint >> 10) + 55296) +
        String.fromCharCode((codePoint % 1024) + 56320))
    : String.fromCharCode(codePoint);
}
function utf32ToString(codePoints, start = 0, end = codePoints.length) {
  for (var result = ""; start < end; ++start) {
    let codePoint = codePoints[start];
    if (codePoint > 65535) {
      codePoint -= 65536;
      result +=
        String.fromCharCode((codePoint >> 10) + 55296) +
        String.fromCharCode((codePoint % 1024) + 56320);
    } else {
      result += String.fromCharCode(codePoint);
    }
  }
  return result;
}
function cellDataFromCharData(charData) {
  var cellData = new CellData();
  cellData.setFromCharData(charData);
  return cellData;
}
function setFastDomNodeWidth(slider, width) {
  var _width = toCssPixelValue(width);
  if (slider._width !== _width) {
    slider._width = _width;
    slider.domNode.style.width = slider._width;
  }
}
function setFastDomNodeHeight(slider, height) {
  var _height = toCssPixelValue(height);
  if (slider._height !== _height) {
    slider._height = _height;
    slider.domNode.style.height = slider._height;
  }
}
function setFastDomNodeTop(slider, topValue) {
  var _top = toCssPixelValue(topValue);
  if (slider._top !== _top) {
    slider._top = _top;
    slider.domNode.style.top = slider._top;
  }
}
function setFastDomNodeLeft(slider, leftValue) {
  var _left = toCssPixelValue(leftValue);
  if (slider._left !== _left) {
    slider._left = _left;
    slider.domNode.style.left = slider._left;
  }
}
function toggleFastDomNodeActive(slider, isActive) {
  slider.domNode.classList.toggle("active", isActive);
  slider._className = slider.domNode.className;
}
function setFastDomNodeLayerHinting(slider) {
  if (slider._layerHint !== true) {
    slider._layerHint = true;
    slider.domNode.style.transform = slider._layerHint ? "translate3d(0px, 0px, 0px)" : "";
  }
}
function setFastDomNodeContain(slider) {
  if (slider._contain !== "strict") {
    slider._contain = "strict";
    slider.domNode.style.contain = slider._contain;
  }
}
function toCssPixelValue(value) {
  return typeof value === "number" ? `${value}px` : value;
}
function createDivFastDomNode() {
  var element = document.createElement("div");
  return new FastDomNode(element);
}
function stopMonitoring(monitor, invokeStopCallback) {
  if (monitor._pointerMoveCallback) {
    monitor._hooks.clear();
    monitor._pointerMoveCallback = null;
    var _onStopCallback = monitor._onStopCallback;
    monitor._onStopCallback = null;
    if (invokeStopCallback && _onStopCallback) {
      _onStopCallback(undefined);
    }
  }
}
function startMonitoring(
  monitor,
  target,
  pointerId,
  buttons,
  _pointerMoveCallback,
  _onStopCallback
) {
  if (monitor._pointerMoveCallback) {
    stopMonitoring(monitor, false);
  }
  monitor._pointerMoveCallback = _pointerMoveCallback;
  monitor._onStopCallback = _onStopCallback;
  _pointerMoveCallback = target;
  try {
    target.setPointerCapture(pointerId);
    monitor._hooks.add(
      toDisposable(() => {
        try {
          target.releasePointerCapture(pointerId);
        } catch (error) {}
      })
    );
  } catch (error) {
    _pointerMoveCallback = getWindow2(target);
  }
  monitor._hooks.add(
    addDisposableListener(_pointerMoveCallback, "pointermove", (event) => {
      if (event.buttons !== buttons) {
        stopMonitoring(monitor, true);
      } else {
        event.preventDefault();
        monitor._pointerMoveCallback(event);
      }
    })
  );
  monitor._hooks.add(
    addDisposableListener(_pointerMoveCallback, "pointerup", () => stopMonitoring(monitor, true))
  );
}
function updateScrollbarVisibility(controller) {
  if (controller._isNeeded) {
    if (controller._shouldBeVisible) {
      revealScrollbarControl(controller);
    } else {
      hideScrollbarControl(controller, true);
    }
  } else {
    hideScrollbarControl(controller, false);
  }
}
function setIsNeeded(_visibilityController, _computedIsNeeded) {
  if (_visibilityController._isNeeded !== _computedIsNeeded) {
    _visibilityController._isNeeded = _computedIsNeeded;
    updateScrollbarVisibility(_visibilityController);
  }
}
function setScrollbarVisibilityDomNode(_visibilityController, JSC$13321__domNode) {
  _visibilityController.JSC$13321__domNode = JSC$13321__domNode;
  _visibilityController.JSC$13321__domNode.setClassName(_visibilityController._invisibleClassName);
  _visibilityController._rawShouldBeVisible = false;
  _visibilityController._updateShouldBeVisible();
}
function revealScrollbarControl(controller) {
  if (!controller._isVisible) {
    controller._isVisible = true;
    setTimeoutIfNotSet(controller._revealTimer, () => {
      controller.JSC$13321__domNode?.setClassName(controller._visibleClassName);
    });
  }
}
function hideScrollbarControl(controller, withFadeAnimation) {
  controller._revealTimer.cancel();
  if (controller._isVisible) {
    controller._isVisible = false;
    controller.JSC$13321__domNode?.setClassName(
      controller._invisibleClassName + (withFadeAnimation ? " fade" : "")
    );
  }
}
function setScrollbarSize(scrollbar, size) {
  scrollbar._updateScrollbarSize(size);
  scrollbar._scrollbarState._scrollbarSize = Math.round(size);
  scrollbar.JSC$13327__shouldRender = true;
  if (!scrollbar._lazyRender) {
    scrollbar.render();
  }
}
function withScrollPosition(_state, scrollPosition) {
  return new ScrollState(
    _state._forceIntegerValues,
    _state.width,
    _state.scrollWidth,
    typeof scrollPosition.scrollLeft !== "undefined"
      ? scrollPosition.scrollLeft
      : _state.rawScrollLeft,
    _state.height,
    _state.scrollHeight,
    typeof scrollPosition.scrollTop !== "undefined" ? scrollPosition.scrollTop : _state.rawScrollTop
  );
}
function setScrollPositionNow(JSC$13359__scrollable, scrollPosition) {
  scrollPosition = withScrollPosition(JSC$13359__scrollable._state, scrollPosition);
  if (JSC$13359__scrollable._smoothScrolling) {
    JSC$13359__scrollable._smoothScrolling.dispose();
    JSC$13359__scrollable._smoothScrolling = null;
  }
  JSC$13359__scrollable._setState(scrollPosition, false);
}
function setScrollPositionSmooth(JSC$13359__scrollable, scrollPosition, _smoothScrolling) {
  if (JSC$13359__scrollable._smoothScrollDuration === 0)
    setScrollPositionNow(JSC$13359__scrollable, scrollPosition);
  else {
    if (JSC$13359__scrollable._smoothScrolling) {
      scrollPosition = {
        scrollLeft:
          typeof scrollPosition.scrollLeft === "undefined"
            ? JSC$13359__scrollable._smoothScrolling.to.scrollLeft
            : scrollPosition.scrollLeft,
        scrollTop:
          typeof scrollPosition.scrollTop === "undefined"
            ? JSC$13359__scrollable._smoothScrolling.to.scrollTop
            : scrollPosition.scrollTop,
      };
      scrollPosition = withScrollPosition(JSC$13359__scrollable._state, scrollPosition);
      if (
        JSC$13359__scrollable._smoothScrolling.to.scrollLeft === scrollPosition.scrollLeft &&
        JSC$13359__scrollable._smoothScrolling.to.scrollTop === scrollPosition.scrollTop
      )
        return;
      _smoothScrolling = _smoothScrolling
        ? new SmoothScrollingOperation(
            JSC$13359__scrollable._smoothScrolling.from,
            scrollPosition,
            JSC$13359__scrollable._smoothScrolling.startTime,
            JSC$13359__scrollable._smoothScrolling.duration
          )
        : startSmoothScrolling(
            JSC$13359__scrollable._state,
            scrollPosition,
            JSC$13359__scrollable._smoothScrollDuration
          );
      JSC$13359__scrollable._smoothScrolling.dispose();
      JSC$13359__scrollable._smoothScrolling = _smoothScrolling;
    } else
      JSC$13359__scrollable._smoothScrolling = startSmoothScrolling(
        JSC$13359__scrollable._state,
        withScrollPosition(JSC$13359__scrollable._state, scrollPosition),
        JSC$13359__scrollable._smoothScrollDuration
      );
    JSC$13359__scrollable._smoothScrolling.animationFrameDisposable =
      JSC$13359__scrollable._scheduleAtNextAnimationFrame(() => {
        if (JSC$13359__scrollable._smoothScrolling) {
          JSC$13359__scrollable._smoothScrolling.animationFrameDisposable = null;
          JSC$13359__scrollable._performSmoothScrolling();
        }
      });
  }
}
function createEaseOutCubic(from, to) {
  var delta = to - from;
  return function (progress) {
    return from + delta * (1 - Math.pow(1 - progress, 3));
  };
}
function createComposed(inAnimation, outAnimation) {
  return function (progress) {
    return progress < 0.33
      ? inAnimation(progress / 0.33)
      : outAnimation((progress - 0.33) / (1 - 0.33));
  };
}
function startSmoothScrolling(_state, targetState, _smoothScrollDuration) {
  _smoothScrollDuration += 10;
  var startTime = Date.now() - 10;
  return new SmoothScrollingOperation(_state, targetState, startTime, _smoothScrollDuration);
}
function setScrollDimensions(_scrollableElement, dimensions) {
  _scrollableElement = _scrollableElement.JSC$13359__scrollable;
  var _state = _scrollableElement._state;
  _scrollableElement._setState(
    new ScrollState(
      _state._forceIntegerValues,
      typeof dimensions.width !== "undefined" ? dimensions.width : _state.width,
      typeof dimensions.scrollWidth !== "undefined" ? dimensions.scrollWidth : _state.scrollWidth,
      _state.scrollLeft,
      typeof dimensions.height !== "undefined" ? dimensions.height : _state.height,
      typeof dimensions.scrollHeight !== "undefined"
        ? dimensions.scrollHeight
        : _state.scrollHeight,
      _state.scrollTop
    ),
    !!_scrollableElement._smoothScrolling
  );
  _scrollableElement._smoothScrolling?.acceptScrollDimensions(_scrollableElement._state);
}
function revealScrollbars(scrollableElement) {
  var _visibilityController = scrollableElement._verticalScrollbar._visibilityController;
  _visibilityController._rawShouldBeVisible = true;
  _visibilityController._updateShouldBeVisible();
  _visibilityController = scrollableElement._horizontalScrollbar._visibilityController;
  _visibilityController._rawShouldBeVisible = true;
  _visibilityController._updateShouldBeVisible();
  scrollableElement._scheduleHide();
}
function hideScrollbars(scrollableElement) {
  if (!scrollableElement._mouseIsOver && !scrollableElement._isDragging) {
    var _visibilityController = scrollableElement._verticalScrollbar._visibilityController;
    _visibilityController._rawShouldBeVisible = false;
    _visibilityController._updateShouldBeVisible();
    scrollableElement = scrollableElement._horizontalScrollbar._visibilityController;
    scrollableElement._rawShouldBeVisible = false;
    scrollableElement._updateShouldBeVisible();
  }
}
function resolveScrollableOptions(options) {
  var resolvedOptions = {
    lazyRender: typeof options.lazyRender !== "undefined" ? options.lazyRender : false,
    className: typeof options.className !== "undefined" ? options.className : "",
    useShadows: typeof options.useShadows !== "undefined" ? options.useShadows : true,
    handleMouseWheel:
      typeof options.handleMouseWheel !== "undefined" ? options.handleMouseWheel : true,
    flipAxes: typeof options.flipAxes !== "undefined" ? options.flipAxes : false,
    consumeMouseWheelIfScrollbarIsNeeded:
      typeof options.consumeMouseWheelIfScrollbarIsNeeded !== "undefined"
        ? options.consumeMouseWheelIfScrollbarIsNeeded
        : false,
    alwaysConsumeMouseWheel:
      typeof options.alwaysConsumeMouseWheel !== "undefined"
        ? options.alwaysConsumeMouseWheel
        : false,
    scrollYToX: typeof options.scrollYToX !== "undefined" ? options.scrollYToX : false,
    mouseWheelScrollSensitivity:
      typeof options.mouseWheelScrollSensitivity !== "undefined"
        ? options.mouseWheelScrollSensitivity
        : 1,
    fastScrollSensitivity:
      typeof options.fastScrollSensitivity !== "undefined" ? options.fastScrollSensitivity : 5,
    scrollPredominantAxis:
      typeof options.scrollPredominantAxis !== "undefined" ? options.scrollPredominantAxis : true,
    mouseWheelSmoothScroll:
      typeof options.mouseWheelSmoothScroll !== "undefined" ? options.mouseWheelSmoothScroll : true,
    arrowSize: typeof options.arrowSize !== "undefined" ? options.arrowSize : 11,
    listenOnDomNode:
      typeof options.listenOnDomNode !== "undefined" ? options.listenOnDomNode : null,
    horizontal: typeof options.horizontal !== "undefined" ? options.horizontal : 1,
    horizontalScrollbarSize:
      typeof options.horizontalScrollbarSize !== "undefined" ? options.horizontalScrollbarSize : 10,
    horizontalSliderSize:
      typeof options.horizontalSliderSize !== "undefined" ? options.horizontalSliderSize : 0,
    horizontalHasArrows:
      typeof options.horizontalHasArrows !== "undefined" ? options.horizontalHasArrows : false,
    vertical: typeof options.vertical !== "undefined" ? options.vertical : 1,
    verticalScrollbarSize:
      typeof options.verticalScrollbarSize !== "undefined" ? options.verticalScrollbarSize : 10,
    verticalHasArrows:
      typeof options.verticalHasArrows !== "undefined" ? options.verticalHasArrows : false,
    verticalSliderSize:
      typeof options.verticalSliderSize !== "undefined" ? options.verticalSliderSize : 0,
    scrollByPage: typeof options.scrollByPage !== "undefined" ? options.scrollByPage : false,
  };
  resolvedOptions.horizontalSliderSize =
    typeof options.horizontalSliderSize !== "undefined"
      ? options.horizontalSliderSize
      : resolvedOptions.horizontalScrollbarSize;
  resolvedOptions.verticalSliderSize =
    typeof options.verticalSliderSize !== "undefined"
      ? options.verticalSliderSize
      : resolvedOptions.verticalScrollbarSize;
  if (isMacintosh3) {
    resolvedOptions.className += " mac";
  }
  return resolvedOptions;
}
function queueDecorationRefresh(renderer) {
  if (renderer.JSC$13375__animationFrame === undefined) {
    renderer.JSC$13375__animationFrame = renderer._renderService.addRefreshCallback(() => {
      renderer._doRefreshDecorations();
      renderer.JSC$13375__animationFrame = undefined;
    });
  }
}
function _queueRefresh(renderer, updateDimensions, updateAnchor) {
  renderer._shouldUpdateDimensions = updateDimensions || renderer._shouldUpdateDimensions;
  renderer._shouldUpdateAnchor = updateAnchor || renderer._shouldUpdateAnchor;
  if (renderer.JSC$13384__animationFrame === undefined) {
    renderer.JSC$13384__animationFrame = renderer._coreBrowserService.window.requestAnimationFrame(
      () => {
        renderer._refreshDecorations();
        renderer.JSC$13384__animationFrame = undefined;
      }
    );
  }
}
function createSafeKeyframesRule(animationName, keyframes) {
  var keyframesCss = "";
  for (let [offset, styles] of Object.entries(keyframes)) {
    keyframes = offset;
    let styleText = styles;
    if (["0%", "50%"].includes(keyframes)) {
      keyframesCss += `${keyframes}{${styleText.replace(/</g, "\\3C ")}}`;
    }
  }
  animationName = safeStyleRule`${animationName} {${keyframesCss}}`;
  return styleSheetSafeByReview(
    `@keyframes ${unwrapStyleSheet(animationName).replace(/</g, "\\3C ")}`,
    {
      justification: "SafeStyleSheet does not support @keyframes",
    }
  );
}
function createZeroSize() {
  return {
    width: 0,
    height: 0,
  };
}
function mergeJoinedRanges(ranges, newRange) {
  var isMerging = false;
  for (let d = 0; d < ranges.length; d++) {
    let range = ranges[d];
    if (isMerging) {
      if (newRange[1] <= range[0]) {
        ranges[d - 1][1] = newRange[1];
        return;
      }
      if (newRange[1] <= range[1]) {
        ranges[d - 1][1] = Math.max(newRange[1], range[1]);
        ranges.splice(d, 1);
        return;
      }
      ranges.splice(d, 1);
      d--;
    } else {
      if (newRange[1] <= range[0]) {
        ranges.splice(d, 0, newRange);
        return;
      }
      if (newRange[1] <= range[1]) {
        range[0] = Math.min(newRange[0], range[0]);
        return;
      }
      if (newRange[0] < range[1]) {
        range[0] = Math.min(newRange[0], range[0]);
        isMerging = true;
      }
    }
  }
  if (isMerging) {
    ranges[ranges.length - 1][1] = newRange[1];
  } else {
    ranges.push(newRange);
  }
}
function toPaddedHex(value) {
  value = value.toString(16);
  return value.length < 2 ? "0" + value : value;
}
function contrastRatio(luminance1, luminance2) {
  return luminance1 < luminance2
    ? (luminance2 + 0.05) / (luminance1 + 0.05)
    : (luminance1 + 0.05) / (luminance2 + 0.05);
}
function createDomRendererRow(
  _rowFactory,
  model,
  rowIndex,
  isCursorRow,
  cursorStyle,
  cursorInactiveStyle,
  cursorX,
  cursorBlink,
  width,
  _widthCache,
  linkStart,
  linkEnd
) {
  var elements = [],
    joinedCharacters = _rowFactory.JSC$13414__characterJoinerService.getJoinedCharacters(rowIndex),
    colors = _rowFactory._themeService.colors,
    lineLength = model.getNoBgTrimmedLength();
  if (isCursorRow && lineLength < cursorX + 1) {
    lineLength = cursorX + 1;
  }
  var cellCount = 0,
    textContent = "",
    isCursorCell = 0,
    prevBg = 0,
    prevFg = 0,
    prevExt = 0,
    prevIsLink = false,
    prevSpacing = 0,
    prevIsSelected = false,
    spacing = 0,
    skipJoinUntil = 0,
    classes = [],
    hasLink = linkStart !== -1 && linkEnd !== -1;
  for (var col = 0; col < lineLength; col++) {
    model.loadCell(col, _rowFactory.JSC$13414__workCell);
    spacing = _rowFactory.JSC$13414__workCell.getWidth();
    if (spacing === 0) continue;
    let isJoined = false,
      canJoin = col >= skipJoinUntil,
      endCol = col,
      cell = _rowFactory.JSC$13414__workCell;
    if (joinedCharacters.length > 0 && col === joinedCharacters[0][0] && canJoin) {
      var isSelected = joinedCharacters.shift(),
        isInLink = _rowFactory._isCellInSelection(isSelected[0], rowIndex);
      for (isCursorCell = isSelected[0] + 1; isCursorCell < isSelected[1]; isCursorCell++)
        canJoin &&= isInLink === _rowFactory._isCellInSelection(isCursorCell, rowIndex);
      canJoin &&= !isCursorRow || cursorX < isSelected[0] || cursorX >= isSelected[1];
      if (canJoin) {
        isJoined = true;
        cell = new JoinedCellData(
          _rowFactory.JSC$13414__workCell,
          model.translateToString(true, isSelected[0], isSelected[1]),
          isSelected[1] - isSelected[0]
        );
        endCol = isSelected[1] - 1;
        spacing = cell.getWidth();
      } else {
        skipJoinUntil = isSelected[1];
      }
    }
    isSelected = _rowFactory._isCellInSelection(col, rowIndex);
    isCursorCell = isCursorRow && col === cursorX;
    isInLink = hasLink && col >= linkStart && col <= linkEnd;
    let hasDecoration = false;
    _rowFactory.JSC$13414__decorationService.forEachDecorationAtCell(
      col,
      rowIndex,
      undefined,
      () => {
        hasDecoration = true;
      }
    );
    var chars = cell.getChars() || " ";
    if (chars === " " && (cell.isUnderline() || cell.isOverline())) {
      chars = "\u00a0";
    }
    spacing = spacing * width - _widthCache.get(chars, cell.isBold(), cell.isItalic());
    if (element) {
      if (
        cellCount &&
        ((isSelected && prevIsSelected) ||
          (!isSelected && !prevIsSelected && cell.bg === prevBg)) &&
        ((isSelected && prevIsSelected && colors.selectionForeground) || cell.fg === prevFg) &&
        cell.extended.ext === prevExt &&
        isInLink === prevIsLink &&
        spacing === prevSpacing &&
        !isCursorCell &&
        !isJoined &&
        !hasDecoration &&
        canJoin
      ) {
        textContent = cell.isInvisible() ? textContent + " " : textContent + chars;
        cellCount++;
        continue;
      } else {
        if (cellCount) {
          element.textContent = textContent;
        }
        var element = _rowFactory._document.createElement("span");
        cellCount = 0;
        textContent = "";
      }
    } else element = _rowFactory._document.createElement("span");
    prevBg = cell.bg;
    prevFg = cell.fg;
    prevExt = cell.extended.ext;
    prevIsLink = isInLink;
    prevSpacing = spacing;
    prevIsSelected = isSelected;
    if (isJoined && cursorX >= col && cursorX <= endCol) {
      cursorX = col;
    }
    if (
      !_rowFactory._coreService.isCursorHidden &&
      isCursorCell &&
      _rowFactory._coreService.isCursorInitialized
    ) {
      classes.push("xterm-cursor");
      if (_rowFactory._coreBrowserService.isFocused) {
        if (cursorBlink) classes.push("xterm-cursor-blink");
        classes.push(
          cursorStyle === "bar"
            ? "xterm-cursor-bar"
            : cursorStyle === "underline"
              ? "xterm-cursor-underline"
              : "xterm-cursor-block"
        );
      } else if (cursorInactiveStyle)
        switch (cursorInactiveStyle) {
          case "outline":
            classes.push("xterm-cursor-outline");
            break;
          case "block":
            classes.push("xterm-cursor-block");
            break;
          case "bar":
            classes.push("xterm-cursor-bar");
            break;
          case "underline":
            classes.push("xterm-cursor-underline");
        }
    }
    if (cell.isBold()) {
      classes.push("xterm-bold");
    }
    if (cell.isItalic()) {
      classes.push("xterm-italic");
    }
    if (cell.isDim()) {
      classes.push("xterm-dim");
    }
    textContent = cell.isInvisible() ? " " : cell.getChars() || " ";
    if (cell.isUnderline()) {
      classes.push(`xterm-underline-${cell.extended.underlineStyle}`);
      if (textContent === " ") {
        textContent = "\u00a0";
      }
      if (!cell.isUnderlineColorDefault()) {
        if (cell.isUnderlineColorRGB()) {
          element.style.textDecorationColor = `rgb(${toColorRGB(cell.getUnderlineColor()).join(",")})`;
        } else {
          chars = cell.getUnderlineColor();
          if (
            _rowFactory._optionsService.rawOptions.drawBoldTextInBrightColors &&
            cell.isBold() &&
            chars < 8
          ) {
            chars += 8;
          }
          element.style.textDecorationColor = colors.ansi[chars].css;
        }
      }
    }
    if (cell.isOverline()) {
      classes.push("xterm-overline");
      if (textContent === " ") {
        textContent = "\u00a0";
      }
    }
    if (cell.isStrikethrough()) {
      classes.push("xterm-strikethrough");
    }
    if (isInLink) {
      element.style.textDecoration = "underline";
    }
    let fg = cell.getFgColor(),
      fgMode = cell.getFgColorMode(),
      bg = cell.getBgColor(),
      bgMode = cell.getBgColorMode();
    if ((isInLink = !!cell.isInverse())) {
      chars = fg;
      fg = bg;
      bg = chars;
      chars = fgMode;
      fgMode = bgMode;
      bgMode = chars;
    }
    let bgColor,
      fgColor,
      isTopLayer = false;
    _rowFactory.JSC$13414__decorationService.forEachDecorationAtCell(
      col,
      rowIndex,
      undefined,
      (decoration) => {
        if (!(decoration.options.layer !== "top" && isTopLayer)) {
          if (decoration.backgroundColorRGB) {
            bgMode = 50331648;
            bg = (decoration.backgroundColorRGB.rgba >> 8) & 16777215;
            bgColor = decoration.backgroundColorRGB;
          }
          if (decoration.foregroundColorRGB) {
            fgMode = 50331648;
            fg = (decoration.foregroundColorRGB.rgba >> 8) & 16777215;
            fgColor = decoration.foregroundColorRGB;
          }
          isTopLayer = decoration.options.layer === "top";
        }
      }
    );
    if (!isTopLayer && isSelected) {
      bgColor = _rowFactory._coreBrowserService.isFocused
        ? colors.selectionBackgroundOpaque
        : colors.selectionInactiveBackgroundOpaque;
      bg = (bgColor.rgba >> 8) & 16777215;
      bgMode = 50331648;
      isTopLayer = true;
      if (colors.selectionForeground) {
        fgMode = 50331648;
        fg = (colors.selectionForeground.rgba >> 8) & 16777215;
        fgColor = colors.selectionForeground;
      }
    }
    if (isTopLayer) {
      classes.push("xterm-decoration-top");
    }
    switch (bgMode) {
      case 16777216:
      case 33554432:
        col = colors.ansi[bg];
        classes.push(`xterm-bg-${bg}`);
        break;
      case 50331648:
        col = colorChannels.toColor(bg >> 16, (bg >> 8) & 255, bg & 255);
        _rowFactory._addStyle(
          element,
          `background-color:#${padHexColor6((bg >>> 0).toString(16))}`
        );
        break;
      default:
        if (isInLink) {
          col = colors.foreground;
          classes.push("xterm-bg-257");
        } else col = colors.background;
    }
    if (!bgColor) {
      if (cell.isDim()) {
        bgColor = color.multiplyOpacity(col);
      }
    }
    switch (fgMode) {
      case 16777216:
      case 33554432:
        if (
          cell.isBold() &&
          fg < 8 &&
          _rowFactory._optionsService.rawOptions.drawBoldTextInBrightColors
        )
          fg += 8;
        if (
          !_rowFactory._applyMinimumContrast(
            element,
            col,
            colors.ansi[fg],
            cell,
            bgColor,
            undefined
          )
        )
          classes.push(`xterm-fg-${fg}`);
        break;
      case 50331648:
        isSelected = colorChannels.toColor((fg >> 16) & 255, (fg >> 8) & 255, fg & 255);
        if (!_rowFactory._applyMinimumContrast(element, col, isSelected, cell, bgColor, fgColor))
          _rowFactory._addStyle(element, `color:#${padHexColor6(fg.toString(16))}`);
        break;
      default:
        if (
          !_rowFactory._applyMinimumContrast(
            element,
            col,
            colors.foreground,
            cell,
            bgColor,
            fgColor
          )
        ) {
          if (isInLink) classes.push("xterm-fg-257");
        }
    }
    if (classes.length) {
      element.className = classes.join(" ");
      classes.length = 0;
    }
    if (isCursorCell || isJoined || hasDecoration || !canJoin) {
      element.textContent = textContent;
    } else {
      cellCount++;
    }
    if (spacing !== _rowFactory.defaultSpacing) {
      element.style.letterSpacing = `${spacing}px`;
    }
    elements.push(element);
    col = endCol;
  }
  if (element && cellCount) {
    element.textContent = textContent;
  }
  return elements;
}
function padHexColor6(hex) {
  for (; hex.length < 6;) hex = "0" + hex;
  return hex;
}
function setWidthCacheFont(_widthCache, fontFamily, fontSize, fontWeight, fontWeightBold) {
  if (
    fontFamily !== _widthCache._font ||
    fontSize !== _widthCache.JSC$13416__fontSize ||
    fontWeight !== _widthCache._weight ||
    fontWeightBold !== _widthCache._weightBold
  ) {
    _widthCache._font = fontFamily;
    _widthCache.JSC$13416__fontSize = fontSize;
    _widthCache._weight = fontWeight;
    _widthCache._weightBold = fontWeightBold;
    _widthCache._container.style.fontFamily = _widthCache._font;
    _widthCache._container.style.fontSize = `${_widthCache.JSC$13416__fontSize}px`;
    _widthCache._measureElements[0].style.fontWeight = `${fontWeight}`;
    _widthCache._measureElements[1].style.fontWeight = `${fontWeightBold}`;
    _widthCache._measureElements[2].style.fontWeight = `${fontWeight}`;
    _widthCache._measureElements[3].style.fontWeight = `${fontWeightBold}`;
    _widthCache.clear();
  }
}
function getCoordsRelativeToElement(win, event, element) {
  var boundingClientRect = element.getBoundingClientRect();
  element = win.getComputedStyle(element);
  win = parseInt(element.getPropertyValue("padding-left"));
  element = parseInt(element.getPropertyValue("padding-top"));
  return [
    event.clientX - boundingClientRect.left - win,
    event.clientY - boundingClientRect.top - element,
  ];
}
function flushRenderDebouncer(debouncer) {
  debouncer.JSC$13456__animationFrame = undefined;
  if (
    debouncer.JSC$13456__rowStart !== undefined &&
    debouncer.JSC$13456__rowEnd !== undefined &&
    debouncer.JSC$13456__rowCount !== undefined
  ) {
    var startRow = Math.max(debouncer.JSC$13456__rowStart, 0),
      endRow = Math.min(debouncer.JSC$13456__rowEnd, debouncer.JSC$13456__rowCount - 1);
    debouncer.JSC$13456__rowStart = undefined;
    debouncer.JSC$13456__rowEnd = undefined;
    debouncer.JSC$13456__renderCallback(startRow, endRow);
  }
  debouncer._runRefreshCallbacks();
}
function scheduleTaskQueue(taskQueue) {
  if (!taskQueue._idleCallback) {
    taskQueue._idleCallback = taskQueue._requestCallback(taskQueue._process.bind(taskQueue));
  }
}
function bufferSyncOutputRows(_syncOutputHandler, JSC$13481__start, _end) {
  if (_syncOutputHandler._isBuffering) {
    _syncOutputHandler.JSC$13481__start = Math.min(
      _syncOutputHandler.JSC$13481__start,
      JSC$13481__start
    );
    _syncOutputHandler._end = Math.max(_syncOutputHandler._end, _end);
  } else {
    _syncOutputHandler.JSC$13481__start = JSC$13481__start;
    _syncOutputHandler._end = _end;
    _syncOutputHandler._isBuffering = true;
  }
  if (_syncOutputHandler._timeout === undefined) {
    _syncOutputHandler._timeout = _syncOutputHandler._coreBrowserService.window.setTimeout(() => {
      _syncOutputHandler._timeout = undefined;
      _syncOutputHandler._coreService.decPrivateModes.synchronizedOutput = false;
      _syncOutputHandler._onTimeout();
    }, 1e3);
  }
}
function buildVerticalMoveSequence(fromRow, toRow, _bufferService, applicationCursorKeys) {
  var rowDelta = fromRow - countWrappedLinesAbove(fromRow, _bufferService),
    wrappedCount = toRow - countWrappedLinesAbove(toRow, _bufferService);
  rowDelta = Math.abs(rowDelta - wrappedCount);
  wrappedCount = 0;
  var adjustedFromRow = fromRow - countWrappedLinesAbove(fromRow, _bufferService),
    adjustedToRow = toRow - countWrappedLinesAbove(toRow, _bufferService);
  for (let l = 0; l < Math.abs(adjustedFromRow - adjustedToRow); l++) {
    if (
      _bufferService.buffer.lines.get(
        adjustedFromRow + ((fromRow > toRow ? "A" : "B") === "A" ? -1 : 1) * l
      )?.isWrapped
    )
      wrappedCount++;
  }
  return repeatSequence(
    rowDelta - wrappedCount,
    formatCursorSequence(fromRow > toRow ? "A" : "B", applicationCursorKeys)
  );
}
function countWrappedLinesAbove(row, _bufferService) {
  var count = 0,
    line = _bufferService.buffer.lines.get(row);
  for (line = line?.isWrapped; line && row >= 0 && row < _bufferService.rows;) {
    count++;
    line = _bufferService.buffer.lines.get(--row);
    line = line?.isWrapped;
  }
  return count;
}
function getBufferTextRange(startX, startY, endX, endY, isForward, _bufferService) {
  for (
    var currentX = startX, result = "";
    (currentX !== endX || startY !== endY) &&
    startY >= 0 &&
    startY < _bufferService.buffer.lines.length;
  ) {
    currentX += isForward ? 1 : -1;
    if (isForward && currentX > _bufferService.cols - 1) {
      result += _bufferService.buffer.translateBufferLineToString(startY, false, startX, currentX);
      startX = currentX = 0;
      startY++;
    } else if (!isForward && currentX < 0) {
      result += _bufferService.buffer.translateBufferLineToString(startY, false, 0, startX + 1);
      startX = currentX = _bufferService.cols - 1;
      startY--;
    }
  }
  return (
    result + _bufferService.buffer.translateBufferLineToString(startY, false, startX, currentX)
  );
}
function formatCursorSequence(direction, applicationCursorKeys) {
  return C0Codes.ESC + (applicationCursorKeys ? "O" : "[") + direction;
}
function repeatSequence(count, sequence) {
  count = Math.floor(count);
  var result = "";
  for (let d = 0; d < count; d++) result += sequence;
  return result;
}
function isSelectionReversed(selectionModel) {
  var selectionStart = selectionModel.selectionStart;
  selectionModel = selectionModel.selectionEnd;
  return selectionStart && selectionModel
    ? selectionStart[1] > selectionModel[1] ||
        (selectionStart[1] === selectionModel[1] && selectionStart[0] > selectionModel[0])
    : false;
}
function getRangeLength(range, cols) {
  if (range.start.y > range.end.y)
    throw Error(
      `Buffer range end (${range.end.x}, ${range.end.y}) cannot be before start (${range.start.x}, ${range.start.y})`
    );
  return cols * (range.end.y - range.start.y) + (range.end.x - range.start.x + 1);
}
function parseColor(colorCss, fallback) {
  if (colorCss !== undefined)
    try {
      return cssColor.toColor(colorCss);
    } catch {}
  return fallback;
}
function copyCellsFrom(dstLine, srcLine, srcCol, dstCol, count, applyInReverse) {
  var srcData = srcLine._data;
  if (applyInReverse)
    for (--count; count >= 0; count--) {
      for (applyInReverse = 0; applyInReverse < 3; applyInReverse++)
        dstLine._data[(dstCol + count) * 3 + applyInReverse] =
          srcData[(srcCol + count) * 3 + applyInReverse];
      if (srcData[(srcCol + count) * 3 + 2] & 268435456) {
        dstLine._extendedAttrs[dstCol + count] = srcLine._extendedAttrs[srcCol + count];
      }
    }
  else
    for (applyInReverse = 0; applyInReverse < count; applyInReverse++) {
      for (let k = 0; k < 3; k++)
        dstLine._data[(dstCol + applyInReverse) * 3 + k] =
          srcData[(srcCol + applyInReverse) * 3 + k];
      if (srcData[(srcCol + applyInReverse) * 3 + 2] & 268435456) {
        dstLine._extendedAttrs[dstCol + applyInReverse] =
          srcLine._extendedAttrs[srcCol + applyInReverse];
      }
    }
  srcData = Object.keys(srcLine._combined);
  for (count = 0; count < srcData.length; count++) {
    applyInReverse = parseInt(srcData[count], 10);
    if (applyInReverse >= srcCol)
      dstLine._combined[applyInReverse - srcCol + dstCol] = srcLine._combined[applyInReverse];
  }
}
function xParseColor(color) {
  if (color) {
    color = color.toLowerCase();
    if (color.indexOf("rgb:") === 0) {
      color = color.slice(4);
      if ((color = X11_RGB_COLOR_REGEX.exec(color))) {
        var maxChannelValue = color[1] ? 15 : color[4] ? 255 : color[7] ? 4095 : 65535;
        return [
          Math.round(
            (parseInt(color[1] || color[4] || color[7] || color[10], 16) / maxChannelValue) * 255
          ),
          Math.round(
            (parseInt(color[2] || color[5] || color[8] || color[11], 16) / maxChannelValue) * 255
          ),
          Math.round(
            (parseInt(color[3] || color[6] || color[9] || color[12], 16) / maxChannelValue) * 255
          ),
        ];
      }
    } else if (
      color.indexOf("#") === 0 &&
      ((color = color.slice(1)),
      HEX_COLOR_DIGITS_REGEX.exec(color) && [3, 6, 9, 12].includes(color.length))
    ) {
      maxChannelValue = color.length / 3;
      let rgb = [0, 0, 0];
      for (let channelIndex = 0; channelIndex < 3; ++channelIndex) {
        let channelValue = parseInt(
          color.slice(
            maxChannelValue * channelIndex,
            maxChannelValue * channelIndex + maxChannelValue
          ),
          16
        );
        rgb[channelIndex] =
          maxChannelValue === 1
            ? channelValue << 4
            : maxChannelValue === 2
              ? channelValue
              : maxChannelValue === 3
                ? channelValue >> 4
                : channelValue >> 8;
      }
      return rgb;
    }
  }
}
function toDoublePaddedHex(channel) {
  channel = channel.toString(16);
  channel = channel.length < 2 ? "0" + channel : channel;
  return channel + channel;
}
export function toRgbString(rgb) {
  var [red, green, blue] = rgb;
  return `rgb:${toDoublePaddedHex(red)}/${toDoublePaddedHex(green)}/${toDoublePaddedHex(blue)}`;
}
function startOscHandlers(oscParser) {
  oscParser.JSC$13527__active = oscParser.JSC$13527__handlers[oscParser._id] || JSC$13527__active;
  if (oscParser.JSC$13527__active.length)
    for (let b = oscParser.JSC$13527__active.length - 1; b >= 0; b--)
      oscParser.JSC$13527__active[b].start();
  else oscParser.JSC$13527__handlerFb(oscParser._id, "START");
}
function transitionTableAddMany(transitionTable, codes, state, action, nextState) {
  for (let g = 0; g < codes.length; g++)
    transitionTable.table[(state << 8) | codes[g]] = (action << 4) | nextState;
}
function saveParseStack(parser, state, handlers, handlerPos, transition, chunkPos) {
  parser.JSC$13541__parseStack.state = state;
  parser.JSC$13541__parseStack.handlers = handlers;
  parser.JSC$13541__parseStack.handlerPos = handlerPos;
  parser.JSC$13541__parseStack.transition = transition;
  parser.JSC$13541__parseStack.chunkPos = chunkPos;
}
function createUnicodePropertyValue(width, isCombining = false) {
  return 0 | ((width & 3) << 1) | (isCombining ? 1 : 0);
}
function isWindowOptionAllowed(option, windowOptions) {
  if (option > 24) return windowOptions.setWinLines || false;
  switch (option) {
    case 1:
      return !!windowOptions.restoreWin;
    case 2:
      return !!windowOptions.minimizeWin;
    case 3:
      return !!windowOptions.setWinPosition;
    case 4:
      return !!windowOptions.setWinSizePixels;
    case 5:
      return !!windowOptions.raiseWin;
    case 6:
      return !!windowOptions.lowerWin;
    case 7:
      return !!windowOptions.refreshWin;
    case 8:
      return !!windowOptions.setWinSizeChars;
    case 9:
      return !!windowOptions.maximizeWin;
    case 10:
      return !!windowOptions.fullscreenWin;
    case 11:
      return !!windowOptions.getWinState;
    case 13:
      return !!windowOptions.getWinPosition;
    case 14:
      return !!windowOptions.getWinSizePixels;
    case 15:
      return !!windowOptions.getScreenSizePixels;
    case 16:
      return !!windowOptions.getCellSizePixels;
    case 18:
      return !!windowOptions.getWinSizeChars;
    case 19:
      return !!windowOptions.getScreenSizeChars;
    case 20:
      return !!windowOptions.getIconTitle;
    case 21:
      return !!windowOptions.getWinTitle;
    case 22:
      return !!windowOptions.pushTitle;
    case 23:
      return !!windowOptions.popTitle;
    case 24:
      return !!windowOptions.setWinLines;
  }
  return false;
}
function handleRequestMode(inputHandler, params, isAnsi) {
  var decPrivateModes = inputHandler._coreService.decPrivateModes,
    activeEncoding = inputHandler._coreMouseService,
    activeProtocol = activeEncoding.activeProtocol;
  activeEncoding = activeEncoding.activeEncoding;
  var _coreService = inputHandler._coreService,
    cols = inputHandler._bufferService,
    alt = cols.buffers;
  cols = cols.cols;
  var active = alt.active;
  alt = alt.alt;
  inputHandler = inputHandler._optionsService.rawOptions;
  var sendModeReport = (mode, modeState) => {
    _coreService.triggerDataEvent(`${C0Codes.ESC}[${isAnsi ? "" : "?"}${mode};${modeState}$y`);
    return true;
  };
  params = params.params[0];
  return isAnsi
    ? params === 2
      ? sendModeReport(params, 4)
      : params === 4
        ? sendModeReport(params, _coreService.modes.insertMode ? 1 : 2)
        : params === 12
          ? sendModeReport(params, 3)
          : params === 20
            ? sendModeReport(params, inputHandler.convertEol ? 1 : 2)
            : sendModeReport(params, 0)
    : params === 1
      ? sendModeReport(params, decPrivateModes.applicationCursorKeys ? 1 : 2)
      : params === 3
        ? sendModeReport(
            params,
            inputHandler.windowOptions.setWinLines ? (cols === 80 ? 2 : cols === 132 ? 1 : 0) : 0
          )
        : params === 6
          ? sendModeReport(params, decPrivateModes.origin ? 1 : 2)
          : params === 7
            ? sendModeReport(params, decPrivateModes.wraparound ? 1 : 2)
            : params === 8
              ? sendModeReport(params, 3)
              : params === 9
                ? sendModeReport(params, activeProtocol === "X10" ? 1 : 2)
                : params === 12
                  ? sendModeReport(params, inputHandler.cursorBlink ? 1 : 2)
                  : params === 25
                    ? sendModeReport(params, _coreService.isCursorHidden ? 2 : 1)
                    : params === 45
                      ? sendModeReport(params, decPrivateModes.reverseWraparound ? 1 : 2)
                      : params === 66
                        ? sendModeReport(params, decPrivateModes.applicationKeypad ? 1 : 2)
                        : params === 67
                          ? sendModeReport(params, 4)
                          : params === 1e3
                            ? sendModeReport(params, activeProtocol === "VT200" ? 1 : 2)
                            : params === 1002
                              ? sendModeReport(params, activeProtocol === "DRAG" ? 1 : 2)
                              : params === 1003
                                ? sendModeReport(params, activeProtocol === "ANY" ? 1 : 2)
                                : params === 1004
                                  ? sendModeReport(params, decPrivateModes.sendFocus ? 1 : 2)
                                  : params === 1005
                                    ? sendModeReport(params, 4)
                                    : params === 1006
                                      ? sendModeReport(params, activeEncoding === "SGR" ? 1 : 2)
                                      : params === 1015
                                        ? sendModeReport(params, 4)
                                        : params === 1016
                                          ? sendModeReport(
                                              params,
                                              activeEncoding === "SGR_PIXELS" ? 1 : 2
                                            )
                                          : params === 1048
                                            ? sendModeReport(params, 1)
                                            : params === 47 || params === 1047 || params === 1049
                                              ? sendModeReport(params, active === alt ? 1 : 2)
                                              : params === 2004
                                                ? sendModeReport(
                                                    params,
                                                    decPrivateModes.bracketedPasteMode ? 1 : 2
                                                  )
                                                : params === 2026
                                                  ? sendModeReport(
                                                      params,
                                                      decPrivateModes.synchronizedOutput ? 1 : 2
                                                    )
                                                  : sendModeReport(params, 0);
}
function setIconName(inputHandler, _iconName) {
  inputHandler._iconName = _iconName;
  return true;
}
function handleRequestStatusString(inputHandler, data) {
  var sendResponse = (response) => {
      inputHandler._coreService.triggerDataEvent(`${C0Codes.ESC}${response}${C0Codes.ESC}\\`);
      return true;
    },
    buffer = inputHandler._bufferService.buffer,
    rawOptions = inputHandler._optionsService.rawOptions,
    cursorStyleCodes = {
      block: 2,
      underline: 4,
      bar: 6,
    };
  return data === '"q'
    ? sendResponse(`P1$r${inputHandler._curAttrData.isProtected() ? 1 : 0}"q`)
    : data === '"p'
      ? sendResponse('P1$r61;1"p')
      : data === "r"
        ? sendResponse(`P1$r${buffer.scrollTop + 1};${buffer.scrollBottom + 1}r`)
        : data === "m"
          ? sendResponse("P1$r0m")
          : data === " q"
            ? sendResponse(
                `P1$r${cursorStyleCodes[rawOptions.cursorStyle] - (rawOptions.cursorBlink ? 1 : 0)} q`
              )
            : sendResponse("P0$r");
}
function saveInputParseState(inputHandler, cursorStartX, cursorStartY, decodedLength, position) {
  inputHandler.JSC$13560__parseStack.paused = true;
  inputHandler.JSC$13560__parseStack.cursorStartX = cursorStartX;
  inputHandler.JSC$13560__parseStack.cursorStartY = cursorStartY;
  inputHandler.JSC$13560__parseStack.decodedLength = decodedLength;
  inputHandler.JSC$13560__parseStack.position = position;
}
function updateWindowsModeWrappedState(_bufferService) {
  var prevLineLastCell = _bufferService.buffer.lines
    .get(_bufferService.buffer.ybase + _bufferService.buffer.y - 1)
    ?.get(_bufferService.cols - 1);
  if (
    (_bufferService = _bufferService.buffer.lines.get(
      _bufferService.buffer.ybase + _bufferService.buffer.y
    )) &&
    prevLineLastCell
  ) {
    _bufferService.isWrapped = prevLineLastCell[3] !== 0 && prevLineLastCell[3] !== 32;
  }
}
function reflowSmallerGetNewLineLengths(wrappedLines, _cols, newCols) {
  for (
    var newLineLengths = [],
      totalLength = wrappedLines
        .map((item, index) => getWrappedLineTrimmedLength(wrappedLines, index, _cols))
        .reduce((acc, item) => acc + item),
      col = 0,
      lineIndex = 0,
      processedLength = 0;
    processedLength < totalLength;
  ) {
    if (totalLength - processedLength < newCols) {
      newLineLengths.push(totalLength - processedLength);
      break;
    }
    col += newCols;
    var newLineLength = getWrappedLineTrimmedLength(wrappedLines, lineIndex, _cols);
    if (col > newLineLength) {
      col -= newLineLength;
      lineIndex++;
    }
    if ((newLineLength = wrappedLines[lineIndex].getWidth(col - 1) === 2)) {
      col--;
    }
    newLineLength = newLineLength ? newCols - 1 : newCols;
    newLineLengths.push(newLineLength);
    processedLength += newLineLength;
  }
  return newLineLengths;
}
function getWrappedLineTrimmedLength(lines, lineIndex, cols) {
  if (lineIndex === lines.length - 1) return lines[lineIndex].getTrimmedLength();
  var isLastCellEmpty =
    !lines[lineIndex].hasContent(cols - 1) && lines[lineIndex].getWidth(cols - 1) === 1;
  lines = lines[lineIndex + 1].getWidth(0) === 2;
  return isLastCellEmpty && lines ? cols - 1 : cols;
}
function fillViewportRows(buffer, fillAttr) {
  if (buffer.lines.length === 0) {
    if (fillAttr === undefined) {
      fillAttr = DEFAULT_ATTR_DATA;
    }
    let c = buffer._rows;
    for (; c--;) buffer.lines.push(buffer.getBlankLine(fillAttr));
  }
}
function encodeMouseButtonCode(event, isSgr) {
  var code = (event.ctrl ? 16 : 0) | (event.shift ? 4 : 0) | (event.alt ? 8 : 0);
  if (event.button === 4) {
    code |= 64 | event.action;
  } else {
    code |= event.button & 3;
    if (event.button & 4) {
      code |= 64;
    }
    if (event.button & 8) {
      code |= 128;
    }
    if (event.action === 32) {
      code |= 32;
    } else {
      if (!(event.action !== 0 || isSgr)) {
        code |= 3;
      }
    }
  }
  return code;
}
function cloneObject(value, depth = 5) {
  if (typeof value !== "object") return value;
  var cloned = Array.isArray(value) ? [] : {};
  for (let key in value)
    cloned[key] = depth <= 1 ? value[key] : value[key] && cloneObject(value[key], depth - 1);
  return cloned;
}
function sortedListForEachByKey(_decorations, key, callback) {
  _decorations._flushCleanupInserted();
  _decorations._flushCleanupDeleted();
  if (
    _decorations.JSC$13628__array.length !== 0 &&
    ((sortedListIndex = _decorations._search(key)),
    !(sortedListIndex < 0 || sortedListIndex >= _decorations.JSC$13628__array.length) &&
      _decorations._getKey(_decorations.JSC$13628__array[sortedListIndex]) === key)
  ) {
    do callback(_decorations.JSC$13628__array[sortedListIndex]);
    while (
      ++sortedListIndex < _decorations.JSC$13628__array.length &&
      _decorations._getKey(_decorations.JSC$13628__array[sortedListIndex]) === key
    );
  }
}
export function updateColumnSelectClass(terminal, event) {
  if (terminal._selectionService?.shouldColumnSelect(event)) {
    terminal.element.classList.add("column-select");
  } else {
    terminal.element.classList.remove("column-select");
  }
}
export function bindTerminalMouseEvents(terminal) {
  function handleMouseEvent(event) {
    var mouseReportCoords = term.JSC$13642__mouseService.getMouseReportCoords(
      event,
      term.screenElement
    );
    if (!mouseReportCoords) return false;
    switch (event.overrideType || event.type) {
      case "mousemove":
        var action = 32;
        if (event.buttons === undefined) {
          var button = 3;
          if (event.button !== undefined) {
            button = event.button < 3 ? event.button : 3;
          }
        } else button = event.buttons & 1 ? 0 : event.buttons & 4 ? 1 : event.buttons & 2 ? 2 : 3;
        break;
      case "mouseup":
        action = 0;
        button = event.button < 3 ? event.button : 3;
        break;
      case "mousedown":
        action = 1;
        button = event.button < 3 ? event.button : 3;
        break;
      case "wheel":
        if (term._customWheelEventHandler && term._customWheelEventHandler(event) === false)
          return false;
        button = event.deltaY;
        if (
          button === 0 ||
          term.coreMouseService.consumeWheelEvent(
            event,
            term._renderService?.dimensions?.device?.cell?.height,
            term._coreBrowserService?.dpr
          ) === 0
        )
          return false;
        action = button < 0 ? 0 : 1;
        button = 4;
        break;
      default:
        return false;
    }
    return action === undefined || button === undefined || button > 4
      ? false
      : term.coreMouseService.triggerMouseEvent({
          col: mouseReportCoords.col,
          row: mouseReportCoords.row,
          x: mouseReportCoords.x,
          y: mouseReportCoords.y,
          button: button,
          action: action,
          ctrl: event.ctrlKey,
          alt: event.altKey,
          shift: event.shiftKey,
        });
  }
  var term = terminal,
    element = terminal.element,
    docMouseUpListener = null,
    wheelListener = null,
    docMouseMoveListener = null,
    elMouseMoveListener = null,
    onDocMouseUp = (event) => {
      handleMouseEvent(event);
      if (!event.buttons) {
        terminal._document.removeEventListener("mouseup", docMouseUpListener);
        if (docMouseMoveListener) {
          terminal._document.removeEventListener("mousemove", docMouseMoveListener);
        }
      }
      return terminal.cancel(event);
    },
    onWheel = (event) => {
      handleMouseEvent(event);
      return terminal.cancel(event, true);
    },
    onDocMouseMove = (event) => {
      if (event.buttons) {
        handleMouseEvent(event);
      }
    },
    onElMouseMove = (event) => {
      if (!event.buttons) {
        handleMouseEvent(event);
      }
    };
  terminal._register(
    terminal.coreMouseService.onProtocolChange((eventMask) => {
      if (eventMask) {
        if (terminal.optionsService.rawOptions.logLevel === "debug") {
          terminal.JSC$13624__logService.debug(
            "Binding to mouse events:",
            terminal.coreMouseService.explainEvents(eventMask)
          );
        }
        terminal.element.classList.add("enable-mouse-events");
        terminal._selectionService.disable();
      } else {
        terminal.JSC$13624__logService.debug("Unbinding from mouse events.");
        terminal.element.classList.remove("enable-mouse-events");
        terminal._selectionService.enable();
      }
      if (eventMask & 8) {
        if (!elMouseMoveListener) {
          element.addEventListener("mousemove", onElMouseMove);
          elMouseMoveListener = onElMouseMove;
        }
      } else {
        element.removeEventListener("mousemove", elMouseMoveListener);
        elMouseMoveListener = null;
      }
      if (eventMask & 16) {
        if (!wheelListener) {
          element.addEventListener("wheel", onWheel, {
            passive: false,
          });
          wheelListener = onWheel;
        }
      } else {
        element.removeEventListener("wheel", wheelListener);
        wheelListener = null;
      }
      if (eventMask & 2) {
        docMouseUpListener ||= onDocMouseUp;
      } else {
        terminal._document.removeEventListener("mouseup", docMouseUpListener);
        docMouseUpListener = null;
      }
      if (eventMask & 4) {
        docMouseMoveListener ||= onDocMouseMove;
      } else {
        terminal._document.removeEventListener("mousemove", docMouseMoveListener);
        docMouseMoveListener = null;
      }
    })
  );
  terminal.coreMouseService.activeProtocol = terminal.coreMouseService.activeProtocol;
  terminal._register(
    addDisposableListener(element, "mousedown", (event) => {
      event.preventDefault();
      terminal.focus();
      if (
        terminal.coreMouseService.areMouseEventsActive &&
        !terminal._selectionService.shouldForceSelection(event)
      ) {
        handleMouseEvent(event);
        if (docMouseUpListener) terminal._document.addEventListener("mouseup", docMouseUpListener);
        if (docMouseMoveListener)
          terminal._document.addEventListener("mousemove", docMouseMoveListener);
        return terminal.cancel(event);
      }
    })
  );
  terminal._register(
    addDisposableListener(
      element,
      "wheel",
      (event) => {
        if (!wheelListener) {
          if (
            terminal._customWheelEventHandler &&
            terminal._customWheelEventHandler(event) === false
          )
            return false;
          if (!terminal.buffer.hasScrollback) {
            if (event.deltaY === 0) return false;
            if (
              term.coreMouseService.consumeWheelEvent(
                event,
                term._renderService?.dimensions?.device?.cell?.height,
                term._coreBrowserService?.dpr
              ) === 0
            )
              return terminal.cancel(event, true);
            terminal.coreService.triggerDataEvent(
              C0Codes.ESC +
                (terminal.coreService.decPrivateModes.applicationCursorKeys ? "O" : "[") +
                (event.deltaY < 0 ? "A" : "B"),
              true
            );
            return terminal.cancel(event, true);
          }
        }
      },
      {
        passive: false,
      }
    )
  );
}
export function __initModule() {
  SettingsModalContent = ({
    targetScreen: targetScreen,
    targetProjectId: targetProjectId,
    targetSection: targetSection,
    isOpen: isOpen,
  }) => {
    var dispatch = useDispatch(),
      { refresh: refresh } = useAdminSettingsPolicy();
    React.useEffect(() => {
      if (isOpen) {
        refresh();
        if (targetProjectId) {
          dispatch(setContextProjectId(targetProjectId));
          dispatch(
            navigateToProjectScreen({
              projectId: targetProjectId,
            })
          );
          if (targetScreen) {
            dispatch(setActiveScreen(targetScreen));
          }
        } else {
          if (targetScreen) {
            dispatch(setActiveScreen(targetScreen));
          } else {
            dispatch(setActiveScreen("Account"));
          }
        }
      }
    }, [targetScreen, targetProjectId, dispatch, isOpen, refresh]);
    return (
      <div className="h-full w-full bg-background text-foreground overflow-hidden">
        <SettingsView targetSection={targetSection} />
      </div>
    );
  };
  SettingsModalHost = () => {
    var updateSearchParams = useUpdateSearchParams(),
      isOpen = useRouterState({
        select: (state) => getRootSearchParams(state).settingsOpen === true,
      }),
      targetScreen = useRouterState({
        select: (state) => getRootSearchParams(state).settingsScreen,
      }),
      targetProjectId = useRouterState({
        select: (state) => getRootSearchParams(state).settingsProjectId,
      }),
      targetSection = useRouterState({
        select: (state) => getRootSearchParams(state).settingsSection,
      }),
      current = useIsMobileLayout(),
      showAvatarSpacer = useFeatureManager(),
      reason = showAvatarSpacer.get("settings")?.disabled?.reason,
      modalFullScreen = showAvatarSpacer.get("settingsNavigation")?.modalFullScreen === true;
    showAvatarSpacer = showAvatarSpacer.get("avatarSpacer") ?? false;
    var [current2, setCurrent2] = React.useState(isOpen),
      [isAnimatingOut, setIsAnimatingOut] = React.useState(false),
      ref = React.useRef(current2);
    React.useEffect(() => {
      ref.current = current2;
    }, [current2]);
    var handleClose = React.useCallback(() => {
        updateSearchParams(
          (prevParams) => {
            var {
              settingsOpen: settingsOpen,
              settingsScreen: settingsScreen,
              settingsProjectId: settingsProjectId,
              settingsSection: settingsSection,
              ...restParams
            } = prevParams;
            return restParams;
          },
          {
            replace: true,
          }
        );
      }, [updateSearchParams]),
      ref2 = React.useRef(current);
    React.useEffect(() => {
      var layoutChanged = ref2.current !== current;
      ref2.current = current;
      if (isOpen) {
        setCurrent2(true);
        setIsAnimatingOut(false);
      } else if (ref.current)
        if (layoutChanged && !reason) {
          setCurrent2(false);
          setIsAnimatingOut(false);
        } else {
          setIsAnimatingOut(true);
          if (!current || reason)
            var timeoutId = setTimeout(() => {
              setCurrent2(false);
              setIsAnimatingOut(false);
            }, 250);
        }
      return () => {
        if (timeoutId) {
          clearTimeout(timeoutId);
        }
      };
    }, [isOpen, current, reason]);
    targetScreen = (
      <SettingsModalContent
        targetScreen={targetScreen}
        targetProjectId={targetProjectId}
        targetSection={targetSection}
        isOpen={isOpen}
      />
    );
    return current && !reason ? (
      <SettingsBottomSheet
        isOpen={isOpen}
        onClose={handleClose}
        onClosed={() => {
          setCurrent2(false);
          setIsAnimatingOut(false);
        }}
      >
        {isOpen || current2 ? targetScreen : null}
      </SettingsBottomSheet>
    ) : current2 ? (
      reason ? (
        <Modal isOpen={isOpen} onClose={handleClose} title="Settings Unavailable">
          <p className="text-muted-foreground" data-testid="settings-disabled-notice">
            {reason}
          </p>
          <div className="mt-4 flex justify-end">
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
          </div>
        </Modal>
      ) : (
        <SettingsDialog
          isOpen={isOpen}
          onClose={handleClose}
          isAnimatingOut={isAnimatingOut}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget && isAnimatingOut) {
              setCurrent2(false);
              setIsAnimatingOut(false);
            }
          }}
          modalFullScreen={modalFullScreen}
          showAvatarSpacer={showAvatarSpacer}
        >
          {targetScreen}
        </SettingsDialog>
      )
    ) : null;
  };
  file_third_party_gemini_coder_proto_iframe_messages = fileDesc(
    "CjR0aGlyZF9wYXJ0eS9nZW1pbmlfY29kZXIvcHJvdG8vaWZyYW1lX21lc3NhZ2VzLnByb3RvEiRnZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUiKQoQVXJsQ2hhbmdlTWVzc2FnZRIVCgRwYXRoGAEgASgJQgegoPCYAewOIhMKEVVybENoYW5nZVJlc3BvbnNlIisKElVybE5hdmlnYXRlTWVzc2FnZRIVCgRwYXRoGAEgASgJQgegoPCYAewOIhUKE1VybE5hdmlnYXRlUmVzcG9uc2UiEQoPVXJsUXVlcnlNZXNzYWdlIisKElVybFJlc3BvbnNlTWVzc2FnZRIVCgRwYXRoGAEgASgJQgegoPCYAewOIosCChpOb3RpZmljYXRpb25SZXF1ZXN0TWVzc2FnZRJZCgdwYXlsb2FkGAEgASgLMkguZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLk5vdGlmaWNhdGlvblJlcXVlc3RNZXNzYWdlLlBheWxvYWQakQEKB1BheWxvYWQSEwoCaWQYASABKAlCB6Cg8JgB5wcSFgoFdGl0bGUYAiABKAlCB6Cg8JgB7A4SFQoEYm9keRgDIAEoCUIHoKDwmAHsDhIOCgZzaWxlbnQYBCABKAgSFQoEcGF0aBgFIAEoCUIHoKDwmAHsDhIbCgpjYXNjYWRlX2lkGAYgASgJQgegoPCYAfwRIh0KG0Jyb3dzZXJOb3RpZmljYXRpb25SZXNwb25zZSIkCiJOb3RpZmljYXRpb25QZXJtaXNzaW9uUXVlcnlNZXNzYWdlIl8KIk5vdGlmaWNhdGlvblBlcm1pc3Npb25TdGF0ZU1lc3NhZ2USGwoKcGVybWlzc2lvbhgBIAEoCUIHoKDwmAHnBxIcChRyZXF1aXJlc19wd2FfaW5zdGFsbBgCIAEoCCImCiROb3RpZmljYXRpb25QZXJtaXNzaW9uUmVxdWVzdE1lc3NhZ2UiKAoaTm90aWZpY2F0aW9uRGlzbWlzc01lc3NhZ2USCgoCaWQYASABKAkiEQoPRW52UXVlcnlNZXNzYWdlIoIBCg9FbnZTdGF0ZU1lc3NhZ2USFAoDZW52GAEgASgJQgegoPCYAecHEh0KDGNhcHN1bGVfZnFkbhgCIAEoCUIHoKDwmAHnBxIaCglyb2xlX25hbWUYAyABKAlCB6Cg8JgB5wcSHgoNcm9sZV9pZGVudGl0eRgEIAEoCUIHoKDwmAHnByI4ChhFbnZpcm9ubWVudENoYW5nZU1lc3NhZ2USHAoLdGFyZ2V0X3BhdGgYASABKAlCB6Cg8JgB7A4iGwoZRW52aXJvbm1lbnRDaGFuZ2VSZXNwb25zZSIsChJUaXRsZUNoYW5nZU1lc3NhZ2USFgoFdGl0bGUYASABKAlCB6Cg8JgB7A4iFQoTVGl0bGVDaGFuZ2VSZXNwb25zZSLoAgoSVGhlbWVDaGFuZ2VNZXNzYWdlEhYKBXRoZW1lGAEgASgJQgegoPCYAecHEiEKEGJhY2tncm91bmRfY29sb3IYAiABKAlCB6Cg8JgB5wcSXQoGY29sb3JzGAMgAygLMkQuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlRoZW1lQ2hhbmdlTWVzc2FnZS5Db2xvcnNFbnRyeUIHoKDwmAHnBxJbCgVmb250cxgEIAMoCzJDLmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5UaGVtZUNoYW5nZU1lc3NhZ2UuRm9udHNFbnRyeUIHoKDwmAHnBxotCgtDb2xvcnNFbnRyeRILCgNrZXkYASABKAkSDQoFdmFsdWUYAiABKAk6AjgBGiwKCkZvbnRzRW50cnkSCwoDa2V5GAEgASgJEg0KBXZhbHVlGAIgASgJOgI4ASIVChNUaGVtZUNoYW5nZVJlc3BvbnNlIrACCiBVc2VyVGhlbWVQcmVmZXJlbmNlQ2hhbmdlTWVzc2FnZRJyCgV0aGVtZRgBIAEoDjJaLmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5Vc2VyVGhlbWVQcmVmZXJlbmNlQ2hhbmdlTWVzc2FnZS5Vc2VyVGhlbWVQcmVmZXJlbmNlQgegoPCYAecHEicKFmxpZ2h0X2JhY2tncm91bmRfY29sb3IYAiABKAlCB6Cg8JgB5wcSJgoVZGFya19iYWNrZ3JvdW5kX2NvbG9yGAMgASgJQgegoPCYAecHIkcKE1VzZXJUaGVtZVByZWZlcmVuY2USDwoLVU5TUEVDSUZJRUQQABIKCgZTWVNURU0QARIJCgVMSUdIVBACEggKBERBUksQAyIjCiFVc2VyVGhlbWVQcmVmZXJlbmNlQ2hhbmdlUmVzcG9uc2UihgEKEEFkZFNraWxsc01lc3NhZ2USTwoHcGF5bG9hZBgBIAEoCzI+LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5BZGRTa2lsbHNNZXNzYWdlLlBheWxvYWQaIQoHUGF5bG9hZBIWCgVwYXRocxgBIAMoCUIHoKDwmAHsDiITChFBZGRTa2lsbHNSZXNwb25zZSL1BQoSRWRpdG9yU3RhdGVNZXNzYWdlEhcKBmFjdGlvbhgBIAEoCUIHoKDwmAHnBxJaCg9hY3RpdmVfZG9jdW1lbnQYAiABKAsyQS5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuRWRpdG9yU3RhdGVNZXNzYWdlLkRvY3VtZW50EloKD290aGVyX2RvY3VtZW50cxgDIAMoCzJBLmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5FZGl0b3JTdGF0ZU1lc3NhZ2UuRG9jdW1lbnQajQQKCERvY3VtZW50EhQKA3VyaRgBIAEoCUIHoKDwmAHsDhIPCgd2ZXJzaW9uGAIgASgFEhwKC2xhbmd1YWdlX2lkGAMgASgJQgegoPCYAecHEloKCXNlbGVjdGlvbhgEIAEoCzJHLmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5FZGl0b3JTdGF0ZU1lc3NhZ2UuRG9jdW1lbnQuUmFuZ2USXgoNdmlzaWJsZV9yYW5nZRgFIAEoCzJHLmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5FZGl0b3JTdGF0ZU1lc3NhZ2UuRG9jdW1lbnQuUmFuZ2USFQoEdGV4dBgGIAEoCUIHoKDwmAHsDhorCghQb3NpdGlvbhIMCgRsaW5lGAEgASgFEhEKCWNoYXJhY3RlchgCIAEoBRq7AQoFUmFuZ2USWQoFc3RhcnQYASABKAsySi5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuRWRpdG9yU3RhdGVNZXNzYWdlLkRvY3VtZW50LlBvc2l0aW9uElcKA2VuZBgCIAEoCzJKLmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5FZGl0b3JTdGF0ZU1lc3NhZ2UuRG9jdW1lbnQuUG9zaXRpb24iFQoTRWRpdG9yU3RhdGVSZXNwb25zZSJAChhHY2VydFJlbmV3UmVxdWVzdE1lc3NhZ2USDQoFdmFsaWQYASABKAgSFQoNZXhwaXJlc19hdF9tcxgCIAEoASJwChZEb3dubG9hZFJlcXVlc3RNZXNzYWdlEhwKC2RhdGFfYmFzZTY0GAEgASgJQgegoPCYAewOEhkKCGZpbGVuYW1lGAIgASgJQgegoPCYAewOEh0KDGNvbnRlbnRfdHlwZRgDIAEoCUIHoKDwmAHnByIvChlGYXZpY29uQmFkZ2VDaGFuZ2VNZXNzYWdlEhIKCnNob3dfYmFkZ2UYASABKAgiPgofTm90aWZpY2F0aW9uQ2xlYXJSZXF1ZXN0TWVzc2FnZRIbCgpjYXNjYWRlX2lkGAEgASgJQgegoPCYAfwRIu8BCgxJbnN0YW5jZUluZm8SDAoEdXVpZBgBIAEoCRIUCgxkaXNwbGF5X25hbWUYAiABKAkSDgoGc3RhdHVzGAMgASgJEg8KB3ZlcnNpb24YBCABKAkSEQoJaXNfYWN0aXZlGAUgASgIEkcKBWdyb3VwGAYgASgOMjguZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkluc3RhbmNlSW5mby5Hcm91cCI+CgVHcm91cBIVChFHUk9VUF9VTlNQRUNJRklFRBAAEh4KGkdST1VQX1JFTU9URV9DT05WRVJTQVRJT05TEAEiFwoVSW5zdGFuY2VzUXVlcnlNZXNzYWdlImEKGEluc3RhbmNlc1Jlc3BvbnNlTWVzc2FnZRJFCglpbnN0YW5jZXMYASADKAsyMi5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuSW5zdGFuY2VJbmZvIiUKFVNlbGVjdEluc3RhbmNlTWVzc2FnZRIMCgR1dWlkGAEgASgJIhYKFFVwZGF0ZUFwcGxpZWRNZXNzYWdlIisKEkNvbnNvbGVMb2dzTWVzc2FnZRIVCgRsb2dzGAEgAygJQgegoPCYAewOIhAKDlVpUmVhZHlNZXNzYWdlIhYKFFJlbG9hZFJlcXVlc3RNZXNzYWdlIkcKE0NvbnRleHRDYXRlZ29yeUluZm8SDwoHdHJpZ2dlchgBIAEoCRINCgVsYWJlbBgCIAEoCRIQCghpY29uX3VyaRgDIAEoCSIdChtHZXRDb250ZXh0Q2F0ZWdvcmllc1JlcXVlc3QibQocR2V0Q29udGV4dENhdGVnb3JpZXNSZXNwb25zZRJNCgpjYXRlZ29yaWVzGAEgAygLMjkuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkNvbnRleHRDYXRlZ29yeUluZm8iUgoTQ29udGV4dENhdGVnb3J5SXRlbRINCgV2YWx1ZRgBIAEoCRINCgVsYWJlbBgCIAEoCRIQCghpY29uX3VyaRgDIAEoCRILCgN1cmkYBCABKAkiPQobUXVlcnlDb250ZXh0Q2F0ZWdvcnlSZXF1ZXN0Eg8KB3RyaWdnZXIYASABKAkSDQoFcXVlcnkYAiABKAkiaAocUXVlcnlDb250ZXh0Q2F0ZWdvcnlSZXNwb25zZRJICgVpdGVtcxgBIAMoCzI5LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5Db250ZXh0Q2F0ZWdvcnlJdGVtIoEBCg1MaXZlVmlkZW9SZWN0EhIKAXgYASABKAFCB6Cg8JgB8BUSEgoBeRgCIAEoAUIHoKDwmAHwFRIWCgV3aWR0aBgDIAEoAUIHoKDwmAHwFRIXCgZoZWlnaHQYBCABKAFCB6Cg8JgB8BUSFwoGcmFkaXVzGAUgASgBQgegoPCYAfAVIhsKGUxpdmVWaWRlb0hvc3RRdWVyeU1lc3NhZ2UiXgoZTGl2ZVZpZGVvSG9zdFN0YXRlTWVzc2FnZRIfCg5ob3N0X3N1cHBvcnRlZBgBIAEoCEIHoKDwmAHwFRIgCg9leHRlbnNpb25fcmVhZHkYAiABKAhCB6Cg8JgB8BUi9QEKHUxpdmVWaWRlb1N1cmZhY2VVcHNlcnRNZXNzYWdlEhsKCnN1cmZhY2VfaWQYASABKAlCB6Cg8JgB/BESFwoGdGFiX2lkGAIgASgFQgegoPCYAfAVEkEKBHJlY3QYAyABKAsyMy5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuTGl2ZVZpZGVvUmVjdBJBCgRjbGlwGAQgASgLMjMuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkxpdmVWaWRlb1JlY3QSGAoHdmlzaWJsZRgFIAEoCEIHoKDwmAHwFSI8Ch1MaXZlVmlkZW9TdXJmYWNlUmVtb3ZlTWVzc2FnZRIbCgpzdXJmYWNlX2lkGAEgASgJQgegoPCYAfwRIoUBChlMaXZlVmlkZW9PY2NsdWRlcnNNZXNzYWdlEkIKBXJlY3RzGAEgAygLMjMuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkxpdmVWaWRlb1JlY3QSJAoTcG9pbnRlcl9wYXNzdGhyb3VnaBgCIAEoCEIHoKDwmAHwFSL+BAocTGl2ZVZpZGVvU3VyZmFjZVN0YXRlTWVzc2FnZRIbCgpzdXJmYWNlX2lkGAEgASgJQgegoPCYAfwREhcKBnRhYl9pZBgCIAEoBUIHoKDwmAHwFRJmCgVzdGF0ZRgDIAEoDjJOLmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5MaXZlVmlkZW9TdXJmYWNlU3RhdGVNZXNzYWdlLlN0cmVhbVN0YXRlQgegoPCYAfAVEhoKCXRhYl93aWR0aBgEIAEoBUIHoKDwmAHwFRIbCgp0YWJfaGVpZ2h0GAUgASgFQgegoPCYAfAVEhkKCHRhYl96b29tGAYgASgBQgegoPCYAfAVEmkKCmVuZF9yZWFzb24YByABKA4yTC5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuTGl2ZVZpZGVvU3VyZmFjZVN0YXRlTWVzc2FnZS5FbmRSZWFzb25CB6Cg8JgB8BUSFgoFZXJyb3IYCCABKAlCB6Cg8JgB8V0icgoLU3RyZWFtU3RhdGUSHAoYU1RSRUFNX1NUQVRFX1VOU1BFQ0lGSUVEEAASFQoRU1RSRUFNX1NUQVRFX0xJVkUQARIWChJTVFJFQU1fU1RBVEVfRU5ERUQQAhIWChJTVFJFQU1fU1RBVEVfRVJST1IQAyJ1CglFbmRSZWFzb24SGgoWRU5EX1JFQVNPTl9VTlNQRUNJRklFRBAAEhYKEkVORF9SRUFTT05fU1RPUFBFRBABEhkKFUVORF9SRUFTT05fU1VQRVJTRURFRBACEhkKFUVORF9SRUFTT05fVEFCX0NMT1NFRBADIt8PChdMaXZlVmlkZW9Db21tYW5kUmVxdWVzdBIbCgpyZXF1ZXN0X2lkGAEgASgJQgegoPCYAfwREhcKBnRhYl9pZBgCIAEoBUIHoKDwmAHwFRJbCglmb2N1c190YWIYAyABKAsyRi5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuTGl2ZVZpZGVvQ29tbWFuZFJlcXVlc3QuRm9jdXNUYWJIABJbCgl0YWtlX292ZXIYBCABKAsyRi5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuTGl2ZVZpZGVvQ29tbWFuZFJlcXVlc3QuVGFrZU92ZXJIABJbCglnaXZlX2JhY2sYBSABKAsyRi5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuTGl2ZVZpZGVvQ29tbWFuZFJlcXVlc3QuR2l2ZUJhY2tIABJdCgpjcmVhdGVfdGFiGAYgASgLMkcuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkxpdmVWaWRlb0NvbW1hbmRSZXF1ZXN0LkNyZWF0ZVRhYkgAEmEKDG5hdmlnYXRlX3RhYhgHIAEoCzJJLmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5MaXZlVmlkZW9Db21tYW5kUmVxdWVzdC5OYXZpZ2F0ZVRhYkgAElsKCWNsb3NlX3RhYhgIIAEoCzJGLmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5MaXZlVmlkZW9Db21tYW5kUmVxdWVzdC5DbG9zZVRhYkgAEl8KC2lucHV0X2V2ZW50GAkgASgLMkguZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkxpdmVWaWRlb0NvbW1hbmRSZXF1ZXN0LklucHV0RXZlbnRIABoKCghGb2N1c1RhYhoKCghUYWtlT3ZlchoKCghHaXZlQmFjaxpSCglDcmVhdGVUYWISFAoDdXJsGAEgASgJQgegoPCYAewOEhYKBXdpZHRoGAIgASgFQgegoPCYAfAVEhcKBmhlaWdodBgDIAEoBUIHoKDwmAHwFRr4AQoLTmF2aWdhdGVUYWISaQoGYWN0aW9uGAEgASgOMlAuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkxpdmVWaWRlb0NvbW1hbmRSZXF1ZXN0Lk5hdmlnYXRlVGFiLkFjdGlvbkIHoKDwmAHwFRIUCgN1cmwYAiABKAlCB6Cg8JgB7A4iaAoGQWN0aW9uEhYKEkFDVElPTl9VTlNQRUNJRklFRBAAEg4KCkFDVElPTl9VUkwQARIRCg1BQ1RJT05fUkVMT0FEEAISDwoLQUNUSU9OX0JBQ0sQAxISCg5BQ1RJT05fRk9SV0FSRBAEGgoKCENsb3NlVGFiGu0GCgpJbnB1dEV2ZW50EmQKBGtpbmQYASABKA4yTS5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuTGl2ZVZpZGVvQ29tbWFuZFJlcXVlc3QuSW5wdXRFdmVudC5LaW5kQgegoPCYAfAVEhIKAXgYAiABKAFCB6Cg8JgB8BUSEgoBeRgDIAEoAUIHoKDwmAHwFRJtCgZidXR0b24YBCABKA4yVC5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuTGl2ZVZpZGVvQ29tbWFuZFJlcXVlc3QuSW5wdXRFdmVudC5Nb3VzZUJ1dHRvbkIHoKDwmAHwFRIYCgdidXR0b25zGAUgASgFQgegoPCYAfAVEhwKC2NsaWNrX2NvdW50GAYgASgFQgegoPCYAfAVEhoKCW1vZGlmaWVycxgHIAEoBUIHoKDwmAHwFRIYCgdkZWx0YV94GAggASgBQgegoPCYAfAVEhgKB2RlbHRhX3kYCSABKAFCB6Cg8JgB8BUSFAoDa2V5GAogASgJQgegoPCYAewOEhUKBGNvZGUYCyABKAlCB6Cg8JgB7A4SGQoIa2V5X2NvZGUYDCABKAVCB6Cg8JgB7A4SFwoGcmVwZWF0GA0gASgIQgegoPCYAfAVEhUKBHRleHQYDiABKAlCB6Cg8JgB7A4iowEKBEtpbmQSFAoQS0lORF9VTlNQRUNJRklFRBAAEhUKEUtJTkRfUE9JTlRFUl9ET1dOEAESEwoPS0lORF9QT0lOVEVSX1VQEAISFQoRS0lORF9QT0lOVEVSX01PVkUQAxIOCgpLSU5EX1dIRUVMEAQSEQoNS0lORF9LRVlfRE9XThAFEg8KC0tJTkRfS0VZX1VQEAYSDgoKS0lORF9QQVNURRAHIrsBCgtNb3VzZUJ1dHRvbhIcChhNT1VTRV9CVVRUT05fVU5TUEVDSUZJRUQQABIVChFNT1VTRV9CVVRUT05fTk9ORRABEhUKEU1PVVNFX0JVVFRPTl9MRUZUEAISFwoTTU9VU0VfQlVUVE9OX01JRERMRRADEhYKEk1PVVNFX0JVVFRPTl9SSUdIVBAEEhUKEU1PVVNFX0JVVFRPTl9CQUNLEAUSGAoUTU9VU0VfQlVUVE9OX0ZPUldBUkQQBkIICgZhY3Rpb24ifQoYTGl2ZVZpZGVvQ29tbWFuZFJlc3BvbnNlEhsKCnJlcXVlc3RfaWQYASABKAlCB6Cg8JgB/BESEwoCb2sYAiABKAhCB6Cg8JgB8BUSFgoFZXJyb3IYAyABKAlCB6Cg8JgB8V0SFwoGdGFiX2lkGAQgASgFQgegoPCYAfAVIpEDCiBMaXZlVmlkZW9UYWtlb3ZlckRldGFjaGVkTWVzc2FnZRIXCgZ0YWJfaWQYASABKAVCB6Cg8JgB8BUSbAoGcmVhc29uGAIgASgOMlMuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkxpdmVWaWRlb1Rha2VvdmVyRGV0YWNoZWRNZXNzYWdlLkRldGFjaFJlYXNvbkIHoKDwmAHwFSLlAQoMRGV0YWNoUmVhc29uEh0KGURFVEFDSF9SRUFTT05fVU5TUEVDSUZJRUQQABIiCh5ERVRBQ0hfUkVBU09OX0NBTkNFTEVEX0JZX1VTRVIQARIoCiRERVRBQ0hfUkVBU09OX1JFUExBQ0VEX1dJVEhfREVWVE9PTFMQAhIfChtERVRBQ0hfUkVBU09OX1RBUkdFVF9DTE9TRUQQAxIgChxERVRBQ0hfUkVBU09OX1JFU1RSSUNURURfVVJMEAQSJQohREVUQUNIX1JFQVNPTl9CUklER0VfRElTQ09OTkVDVEVEEAUimQEKGExpdmVWaWRlb1RhYlN0YXRlTWVzc2FnZRIXCgZ0YWJfaWQYASABKAVCB6Cg8JgB8BUSFAoDdXJsGAIgASgJQgegoPCYAewOEhYKBXRpdGxlGAMgASgJQgegoPCYAewOEhgKB2xvYWRpbmcYBCABKAhCB6Cg8JgB8BUSHAoLZmF2aWNvbl91cmwYBSABKAlCB6Cg8JgB7A4i2A4KEUdsaWNBY3R1YXRvckZyYW1lEl0KDXByb2JlX3JlcXVlc3QYASABKAsyRC5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuR2xpY0FjdHVhdG9yRnJhbWUuUHJvYmVSZXF1ZXN0SAASXwoOcHJvYmVfcmVzcG9uc2UYAiABKAsyRS5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuR2xpY0FjdHVhdG9yRnJhbWUuUHJvYmVSZXNwb25zZUgAEmgKE29wZW5fc3RyZWFtX3JlcXVlc3QYAyABKAsySS5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuR2xpY0FjdHVhdG9yRnJhbWUuT3BlblN0cmVhbVJlcXVlc3RIABJqChRjbG9zZV9zdHJlYW1fcmVxdWVzdBgEIAEoCzJKLmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5HbGljQWN0dWF0b3JGcmFtZS5DbG9zZVN0cmVhbVJlcXVlc3RIABJfCg5zdHJlYW1fbWVzc2FnZRgFIAEoCzJFLmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5HbGljQWN0dWF0b3JGcmFtZS5TdHJlYW1NZXNzYWdlSAASVwoKc3RyZWFtX2VuZBgGIAEoCzJBLmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5HbGljQWN0dWF0b3JGcmFtZS5TdHJlYW1FbmRIABJdCg11bmFyeV9yZXF1ZXN0GAcgASgLMkQuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkdsaWNBY3R1YXRvckZyYW1lLlVuYXJ5UmVxdWVzdEgAEl8KDnVuYXJ5X3Jlc3BvbnNlGAggASgLMkUuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkdsaWNBY3R1YXRvckZyYW1lLlVuYXJ5UmVzcG9uc2VIABrOAQoIUnBjRXJyb3ISFQoEY29kZRgBIAEoBUIHoKDwmAHwFRIYCgdtZXNzYWdlGAIgASgJQgegoPCYAfFdElgKB2RldGFpbHMYAyADKAsyRy5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuR2xpY0FjdHVhdG9yRnJhbWUuUnBjRXJyb3IuRGV0YWlsGjcKBkRldGFpbBIVCgR0eXBlGAEgASgJQgegoPCYAfAVEhYKBXZhbHVlGAIgASgMQgegoPCYAfFdGg4KDFByb2JlUmVxdWVzdBorCg1Qcm9iZVJlc3BvbnNlEhoKCWF2YWlsYWJsZRgBIAEoCEIHoKDwmAHwFRpTChFPcGVuU3RyZWFtUmVxdWVzdBIaCglzdHJlYW1faWQYASABKAlCB6Cg8JgB/BESIgoRc3Vic2NyaWJlX3JlcXVlc3QYAiABKAxCB6Cg8JgB7A4aMAoSQ2xvc2VTdHJlYW1SZXF1ZXN0EhoKCXN0cmVhbV9pZBgBIAEoCUIHoKDwmAH8ERpMCg1TdHJlYW1NZXNzYWdlEhoKCXN0cmVhbV9pZBgBIAEoCUIHoKDwmAH8ERIfCg5zZXJ2ZXJfbWVzc2FnZRgCIAEoDEIHoKDwmAHsDhp4CglTdHJlYW1FbmQSGgoJc3RyZWFtX2lkGAEgASgJQgegoPCYAfwREk8KBWVycm9yGAIgASgLMkAuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkdsaWNBY3R1YXRvckZyYW1lLlJwY0Vycm9yGqMBCgxVbmFyeVJlcXVlc3QSGwoKcmVxdWVzdF9pZBgBIAEoCUIHoKDwmAH8ERJcCgZtZXRob2QYAiABKA4yQy5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuR2xpY0FjdHVhdG9yRnJhbWUuVW5hcnlNZXRob2RCB6Cg8JgB8BUSGAoHcGF5bG9hZBgDIAEoDEIHoKDwmAHsDhqmAQoNVW5hcnlSZXNwb25zZRIbCgpyZXF1ZXN0X2lkGAEgASgJQgegoPCYAfwREhoKB3BheWxvYWQYAiABKAxCB6Cg8JgB7A5IABJRCgVlcnJvchgDIAEoCzJALmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5HbGljQWN0dWF0b3JGcmFtZS5ScGNFcnJvckgAQgkKB291dGNvbWUifgoLVW5hcnlNZXRob2QSHAoYVU5BUllfTUVUSE9EX1VOU1BFQ0lGSUVEEAASFwoTVU5BUllfTUVUSE9EX1VQREFURRABEhgKFFVOQVJZX01FVEhPRF9GVUxGSUxMEAISHgoaVU5BUllfTUVUSE9EX1JFUE9SVF9TVEFUVVMQA0IHCgVmcmFtZSL+HgoNSWZyYW1lTWVzc2FnZRJMCgp1cmxfY2hhbmdlGAEgASgLMjYuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlVybENoYW5nZU1lc3NhZ2VIABJQCgx1cmxfbmF2aWdhdGUYAiABKAsyOC5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuVXJsTmF2aWdhdGVNZXNzYWdlSAASSgoJdXJsX3F1ZXJ5GAMgASgLMjUuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlVybFF1ZXJ5TWVzc2FnZUgAElAKDHVybF9yZXNwb25zZRgEIAEoCzI4LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5VcmxSZXNwb25zZU1lc3NhZ2VIABJgChRub3RpZmljYXRpb25fcmVxdWVzdBgFIAEoCzJALmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5Ob3RpZmljYXRpb25SZXF1ZXN0TWVzc2FnZUgAEnEKHW5vdGlmaWNhdGlvbl9wZXJtaXNzaW9uX3F1ZXJ5GAYgASgLMkguZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLk5vdGlmaWNhdGlvblBlcm1pc3Npb25RdWVyeU1lc3NhZ2VIABJxCh1ub3RpZmljYXRpb25fcGVybWlzc2lvbl9zdGF0ZRgHIAEoCzJILmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5Ob3RpZmljYXRpb25QZXJtaXNzaW9uU3RhdGVNZXNzYWdlSAASdQofbm90aWZpY2F0aW9uX3Blcm1pc3Npb25fcmVxdWVzdBgIIAEoCzJKLmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5Ob3RpZmljYXRpb25QZXJtaXNzaW9uUmVxdWVzdE1lc3NhZ2VIABJKCgllbnZfcXVlcnkYCSABKAsyNS5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuRW52UXVlcnlNZXNzYWdlSAASSgoJZW52X3N0YXRlGAogASgLMjUuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkVudlN0YXRlTWVzc2FnZUgAElQKCmVudl9jaGFuZ2UYCyABKAsyPi5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuRW52aXJvbm1lbnRDaGFuZ2VNZXNzYWdlSAASUAoMdGl0bGVfY2hhbmdlGAwgASgLMjguZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlRpdGxlQ2hhbmdlTWVzc2FnZUgAElAKDHRoZW1lX2NoYW5nZRgNIAEoCzI4LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5UaGVtZUNoYW5nZU1lc3NhZ2VIABJMCgphZGRfc2tpbGxzGA4gASgLMjYuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkFkZFNraWxsc01lc3NhZ2VIABJQCgxlZGl0b3Jfc3RhdGUYDyABKAsyOC5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuRWRpdG9yU3RhdGVNZXNzYWdlSAASXQoTZ2NlcnRfcmVuZXdfcmVxdWVzdBgQIAEoCzI+LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5HY2VydFJlbmV3UmVxdWVzdE1lc3NhZ2VIABJYChBkb3dubG9hZF9yZXF1ZXN0GBEgASgLMjwuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkRvd25sb2FkUmVxdWVzdE1lc3NhZ2VIABJfChRmYXZpY29uX2JhZGdlX2NoYW5nZRgSIAEoCzI/LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5GYXZpY29uQmFkZ2VDaGFuZ2VNZXNzYWdlSAASawoabm90aWZpY2F0aW9uX2NsZWFyX3JlcXVlc3QYEyABKAsyRS5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuTm90aWZpY2F0aW9uQ2xlYXJSZXF1ZXN0TWVzc2FnZUgAElYKD2luc3RhbmNlc19xdWVyeRgUIAEoCzI7LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5JbnN0YW5jZXNRdWVyeU1lc3NhZ2VIABJcChJpbnN0YW5jZXNfcmVzcG9uc2UYFSABKAsyPi5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuSW5zdGFuY2VzUmVzcG9uc2VNZXNzYWdlSAASVgoPc2VsZWN0X2luc3RhbmNlGBYgASgLMjsuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlNlbGVjdEluc3RhbmNlTWVzc2FnZUgAEmAKFG5vdGlmaWNhdGlvbl9kaXNtaXNzGBcgASgLMkAuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLk5vdGlmaWNhdGlvbkRpc21pc3NNZXNzYWdlSAASVAoOdXBkYXRlX2FwcGxpZWQYGCABKAsyOi5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuVXBkYXRlQXBwbGllZE1lc3NhZ2VIABJQCgxjb25zb2xlX2xvZ3MYGSABKAsyOC5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuQ29uc29sZUxvZ3NNZXNzYWdlSAASSAoIdWlfcmVhZHkYGiABKAsyNC5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuVWlSZWFkeU1lc3NhZ2VIABJUCg5yZWxvYWRfcmVxdWVzdBgbIAEoCzI6LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5SZWxvYWRSZXF1ZXN0TWVzc2FnZUgAEm4KHHVzZXJfdGhlbWVfcHJlZmVyZW5jZV9jaGFuZ2UYHCABKAsyRi5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuVXNlclRoZW1lUHJlZmVyZW5jZUNoYW5nZU1lc3NhZ2VIABJhChlzdG9yYWdlX2dldF9pdGVtc19yZXF1ZXN0GB0gASgLMjwuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlN0b3JhZ2VHZXRJdGVtc1JlcXVlc3RIABJjChpzdG9yYWdlX2dldF9pdGVtc19yZXNwb25zZRgeIAEoCzI9LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5TdG9yYWdlR2V0SXRlbXNSZXNwb25zZUgAEmcKHHN0b3JhZ2VfdXBkYXRlX2l0ZW1zX3JlcXVlc3QYHyABKAsyPy5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuU3RvcmFnZVVwZGF0ZUl0ZW1zUmVxdWVzdEgAEmAKFWxpdmVfdmlkZW9faG9zdF9xdWVyeRggIAEoCzI/LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5MaXZlVmlkZW9Ib3N0UXVlcnlNZXNzYWdlSAASYAoVbGl2ZV92aWRlb19ob3N0X3N0YXRlGCEgASgLMj8uZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkxpdmVWaWRlb0hvc3RTdGF0ZU1lc3NhZ2VIABJoChlsaXZlX3ZpZGVvX3N1cmZhY2VfdXBzZXJ0GCIgASgLMkMuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkxpdmVWaWRlb1N1cmZhY2VVcHNlcnRNZXNzYWdlSAASaAoZbGl2ZV92aWRlb19zdXJmYWNlX3JlbW92ZRgjIAEoCzJDLmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5MaXZlVmlkZW9TdXJmYWNlUmVtb3ZlTWVzc2FnZUgAEl8KFGxpdmVfdmlkZW9fb2NjbHVkZXJzGCQgASgLMj8uZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkxpdmVWaWRlb09jY2x1ZGVyc01lc3NhZ2VIABJmChhsaXZlX3ZpZGVvX3N1cmZhY2Vfc3RhdGUYJSABKAsyQi5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuTGl2ZVZpZGVvU3VyZmFjZVN0YXRlTWVzc2FnZUgAEmMKGmxpdmVfdmlkZW9fY29tbWFuZF9yZXF1ZXN0GCYgASgLMj0uZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkxpdmVWaWRlb0NvbW1hbmRSZXF1ZXN0SAASZQobbGl2ZV92aWRlb19jb21tYW5kX3Jlc3BvbnNlGCcgASgLMj4uZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkxpdmVWaWRlb0NvbW1hbmRSZXNwb25zZUgAEm4KHGxpdmVfdmlkZW9fdGFrZW92ZXJfZGV0YWNoZWQYKCABKAsyRi5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuTGl2ZVZpZGVvVGFrZW92ZXJEZXRhY2hlZE1lc3NhZ2VIABJeChRsaXZlX3ZpZGVvX3RhYl9zdGF0ZRgpIAEoCzI+LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5MaXZlVmlkZW9UYWJTdGF0ZU1lc3NhZ2VIABJWChNnbGljX2FjdHVhdG9yX2ZyYW1lGCogASgLMjcuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkdsaWNBY3R1YXRvckZyYW1lSABCCQoHcGF5bG9hZCImCg5PcGVuVXJsUmVxdWVzdBIUCgN1cmwYASABKAlCB6Cg8JgB7A4iEQoPT3BlblVybFJlc3BvbnNlIjoKD09wZW5GaWxlUmVxdWVzdBIZCghmaWxlX3VyaRgBIAEoCUIHoKDwmAHsDhIMCgRsaW5lGAIgASgFIhIKEE9wZW5GaWxlUmVzcG9uc2UiTQoTT3BlbkFydGlmYWN0UmVxdWVzdBIZCghmaWxlX3VyaRgBIAEoCUIHoKDwmAHsDhIbCgpjYXNjYWRlX2lkGAIgASgJQgegoPCYAfwRIhYKFE9wZW5BcnRpZmFjdFJlc3BvbnNlImUKE09wZW5TZXR0aW5nc1JlcXVlc3QSFQoNdGFyZ2V0X3NjcmVlbhgBIAEoCRIZChF0YXJnZXRfcHJvamVjdF9pZBgCIAEoCRIcChR0YXJnZXRfd29ya3NwYWNlX3VyaRgDIAEoCSIWChRPcGVuU2V0dGluZ3NSZXNwb25zZSIYChZGb2N1c0FnZW50UGFuZWxSZXF1ZXN0IhkKF0ZvY3VzQWdlbnRQYW5lbFJlc3BvbnNlIksKE09wZW5UZXJtaW5hbFJlcXVlc3QSIAoPY29udmVyc2F0aW9uX2lkGAEgASgJQgegoPCYAfwREhIKCnN0ZXBfaW5kZXgYAyABKAUiFgoUT3BlblRlcm1pbmFsUmVzcG9uc2UiygEKD09wZW5EaWZmUmVxdWVzdBIdCgxvcmlnaW5hbF91cmkYASABKAlCB6Cg8JgB7A4SHQoMbW9kaWZpZWRfdXJpGAIgASgJQgegoPCYAewOEhkKCGZpbGVfdXJpGAMgASgJQgegoPCYAewOEiIKEW9yaWdpbmFsX2NvbnRlbnRzGAQgASgJQgegoPCYAewOEiIKEW1vZGlmaWVkX2NvbnRlbnRzGAUgASgJQgegoPCYAewOEhYKBXRpdGxlGAYgASgJQgegoPCYAewOIhIKEE9wZW5EaWZmUmVzcG9uc2Ui3wEKE0FkZEFnZW50RWRpdFJlcXVlc3QSGQoIZmlsZV91cmkYASABKAlCB6Cg8JgB7A4SIgoRb3JpZ2luYWxfY29udGVudHMYAiABKAlCB6Cg8JgB7A4SIgoRbW9kaWZpZWRfY29udGVudHMYAyABKAlCB6Cg8JgB7A4SEQoJc2tpcF9vcGVuGAQgASgIEhIKCnR1cm5faW5kZXgYBSABKAUSFwoPY29udmVyc2F0aW9uX2lkGAYgASgJEhIKCnN0cmljdF9uYXYYByABKAgSEQoJa2VlcF9vcGVuGAggASgIIhYKFEFkZEFnZW50RWRpdFJlc3BvbnNlIjMKGENsb3NlQWxsRGlmZlpvbmVzUmVxdWVzdBIXCg9jb252ZXJzYXRpb25faWQYASABKAkiGwoZQ2xvc2VBbGxEaWZmWm9uZXNSZXNwb25zZSItChtSZXNvbHZlQWxsQWdlbnRFZGl0c1JlcXVlc3QSDgoGYWNjZXB0GAEgASgIIh4KHFJlc29sdmVBbGxBZ2VudEVkaXRzUmVzcG9uc2UifQoSRmlsZUFnZW50RWRpdFN0YXRlEhQKA3VyaRgBIAEoCUIHoKDwmAHsDhIaChJudW1fbGluZXNfaW5zZXJ0ZWQYAiABKAUSGQoRbnVtX2xpbmVzX2RlbGV0ZWQYAyABKAUSGgoSY3JlYXRlZF9ieV9jYXNjYWRlGAQgASgIIh8KHVJlcXVlc3RBZ2VudEVkaXRzU3RhdGVSZXF1ZXN0ImoKHlJlcXVlc3RBZ2VudEVkaXRzU3RhdGVSZXNwb25zZRJICgZzdGF0ZXMYASADKAsyOC5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuRmlsZUFnZW50RWRpdFN0YXRlIh4KHFJlcXVlc3REaWZmWm9uZXNTdGF0ZVJlcXVlc3QiaQodUmVxdWVzdERpZmZab25lc1N0YXRlUmVzcG9uc2USSAoGc3RhdGVzGAEgAygLMjguZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkZpbGVBZ2VudEVkaXRTdGF0ZSI1ChZDaGF0TWVzc2FnZVNlbnRSZXF1ZXN0EhsKCmNhc2NhZGVfaWQYASABKAlCB6Cg8JgB/BEiGQoXQ2hhdE1lc3NhZ2VTZW50UmVzcG9uc2UiOQoaQ29udmVyc2F0aW9uU3RhcnRlZFJlcXVlc3QSGwoKY2FzY2FkZV9pZBgBIAEoCUIHoKDwmAH8ESIdChtDb252ZXJzYXRpb25TdGFydGVkUmVzcG9uc2UiGwoZT25BbnRpZ3Jhdml0eVJlYWR5UmVxdWVzdCIcChpPbkFudGlncmF2aXR5UmVhZHlSZXNwb25zZSIvChZTdG9yYWdlR2V0SXRlbXNSZXF1ZXN0EhUKBGtleXMYASADKAlCB6Cg8JgB7A4iqQEKF1N0b3JhZ2VHZXRJdGVtc1Jlc3BvbnNlEmAKBWl0ZW1zGAEgAygLMkguZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlN0b3JhZ2VHZXRJdGVtc1Jlc3BvbnNlLkl0ZW1zRW50cnlCB6Cg8JgB7A4aLAoKSXRlbXNFbnRyeRILCgNrZXkYASABKAkSDQoFdmFsdWUYAiABKAk6AjgBIs4BChlTdG9yYWdlVXBkYXRlSXRlbXNSZXF1ZXN0EmIKBWl0ZW1zGAEgAygLMkouZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlN0b3JhZ2VVcGRhdGVJdGVtc1JlcXVlc3QuSXRlbXNFbnRyeUIHoKDwmAHsDhIfCg5rZXlzX3RvX2RlbGV0ZRgCIAMoCUIHoKDwmAHsDhosCgpJdGVtc0VudHJ5EgsKA2tleRgBIAEoCRINCgV2YWx1ZRgCIAEoCToCOAEiHAoaU3RvcmFnZVVwZGF0ZUl0ZW1zUmVzcG9uc2UiFgoUQ2xpcGJvYXJkUmVhZFJlcXVlc3QiLgoVQ2xpcGJvYXJkUmVhZFJlc3BvbnNlEhUKBHRleHQYASABKAlCB6Cg8JgB7A4ihAEKF1Nob3dOb3RpZmljYXRpb25SZXF1ZXN0EhYKBXRpdGxlGAEgASgJQgegoPCYAewOEhgKB21lc3NhZ2UYAiABKAlCB6Cg8JgB7A4SJQoUcHJpbWFyeV9hY3Rpb25fbGFiZWwYAyABKAlCB6Cg8JgB7A4SEAoIbWFya2Rvd24YBCABKAgiSwoYU2hvd05vdGlmaWNhdGlvblJlc3BvbnNlEg8KB2hhbmRsZWQYASABKAgSHgoWcHJpbWFyeV9hY3Rpb25fY2xpY2tlZBgCIAEoCCIXChVHZXRFZGl0b3JTdGF0ZVJlcXVlc3Qi0AEKFkdldEVkaXRvclN0YXRlUmVzcG9uc2USWgoPYWN0aXZlX2RvY3VtZW50GAEgASgLMkEuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkVkaXRvclN0YXRlTWVzc2FnZS5Eb2N1bWVudBJaCg9vdGhlcl9kb2N1bWVudHMYAiADKAsyQS5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuRWRpdG9yU3RhdGVNZXNzYWdlLkRvY3VtZW50InEKFEluc2VydFNuaXBwZXRSZXF1ZXN0EhgKB3NuaXBwZXQYASABKAlCB6Cg8JgB7A4SGQoIZmlsZV91cmkYAiABKAlCB6Cg8JgB7A4SEgoKc3RhcnRfbGluZRgDIAEoBRIQCghlbmRfbGluZRgEIAEoBSIXChVJbnNlcnRTbmlwcGV0UmVzcG9uc2UiSgoRQWRkQ29udGV4dFJlcXVlc3QSNQoFaXRlbXMYASADKAsyJi5leGEuY29kZWl1bV9jb21tb25fcGIuVGV4dE9yU2NvcGVJdGVtIhQKEkFkZENvbnRleHRSZXNwb25zZSIUChJUcmlnZ2VyU2VuZFJlcXVlc3QiFQoTVHJpZ2dlclNlbmRSZXNwb25zZSIoChJTZW5kQ29tbWFuZFJlcXVlc3QSEgoKY29tbWFuZF9pZBgBIAEoCSIVChNTZW5kQ29tbWFuZFJlc3BvbnNlIhUKE0xpc3RDb21tYW5kc1JlcXVlc3QiKAoLQ29tbWFuZEluZm8SCgoCaWQYASABKAkSDQoFdGl0bGUYAiABKAkiWwoUTGlzdENvbW1hbmRzUmVzcG9uc2USQwoIY29tbWFuZHMYASADKAsyMS5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuQ29tbWFuZEluZm8inAIKFEtleWJvYXJkRXZlbnRSZXF1ZXN0EhUKBHR5cGUYASABKAlCB6Cg8JgB5wcSTQoEZGF0YRgCIAEoCzI/LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5LZXlib2FyZEV2ZW50UmVxdWVzdC5EYXRhGp0BCgREYXRhEhQKA2tleRgBIAEoCUIHoKDwmAHnBxIQCghrZXlfY29kZRgCIAEoBRIVCgRjb2RlGAMgASgJQgegoPCYAecHEhEKCXNoaWZ0X2tleRgEIAEoCBIPCgdhbHRfa2V5GAUgASgIEhAKCGN0cmxfa2V5GAYgASgIEhAKCG1ldGFfa2V5GAcgASgIEg4KBnJlcGVhdBgIIAEoCCIXChVLZXlib2FyZEV2ZW50UmVzcG9uc2UijAIKEU1vdXNlRXZlbnRSZXF1ZXN0EhUKBHR5cGUYASABKAlCB6Cg8JgB5wcSSgoEZGF0YRgCIAEoCzI8LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5Nb3VzZUV2ZW50UmVxdWVzdC5EYXRhGpMBCgREYXRhEg4KBmJ1dHRvbhgBIAEoBRIPCgdidXR0b25zGAIgASgFEhAKCGNsaWVudF94GAMgASgFEhAKCGNsaWVudF95GAQgASgFEhEKCXNoaWZ0X2tleRgFIAEoCBIPCgdhbHRfa2V5GAYgASgIEhAKCGN0cmxfa2V5GAcgASgIEhAKCG1ldGFfa2V5GAggASgIIhQKEk1vdXNlRXZlbnRSZXNwb25zZSIXChVXZWJ2aWV3Rm9jdXNlZFJlcXVlc3QiGAoWV2Vidmlld0ZvY3VzZWRSZXNwb25zZSK+AQodUmVwb3J0RmVlZGJhY2tNZXRhZGF0YVJlcXVlc3QSbAoIbWV0YWRhdGEYASADKAsyUS5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuUmVwb3J0RmVlZGJhY2tNZXRhZGF0YVJlcXVlc3QuTWV0YWRhdGFFbnRyeUIHoKDwmAHsDhovCg1NZXRhZGF0YUVudHJ5EgsKA2tleRgBIAEoCRINCgV2YWx1ZRgCIAEoCToCOAEiIAoeUmVwb3J0RmVlZGJhY2tNZXRhZGF0YVJlc3BvbnNlIjwKFlByb3ZpZGVGZWVkYmFja1JlcXVlc3QSDQoFdGl0bGUYASABKAkSEwoLZGVzY3JpcHRpb24YAiABKAkiGQoXUHJvdmlkZUZlZWRiYWNrUmVzcG9uc2UiGwoZR2V0SG9zdERpYWdub3N0aWNzUmVxdWVzdCKbAQoaR2V0SG9zdERpYWdub3N0aWNzUmVzcG9uc2USHQoMaW5zdGFsbF9sb2dzGAEgAygJQgegoPCYAewOEh8KDmV4dGVuc2lvbl9sb2dzGAIgAygJQgegoPCYAewOEh8KDmJpbmFyeV92ZXJzaW9uGAMgASgJQgegoPCYAecHEhwKC2JpbmFyeV9wYXRoGAQgASgJQgegoPCYAewOIjgKFkNoYW5nZVdvcmtzcGFjZVJlcXVlc3QSHgoNd29ya3NwYWNlX3VyaRgBIAEoCUIHoKDwmAHsDiIZChdDaGFuZ2VXb3Jrc3BhY2VSZXNwb25zZSJXChtFeGVjdXRlTm90ZWJvb2tDZWxsc1JlcXVlc3QSHQoMbm90ZWJvb2tfdXJpGAEgASgJQgegoPCYAewOEhkKCGNlbGxfaWRzGAIgAygJQgegoPCYAecHIsQFChxFeGVjdXRlTm90ZWJvb2tDZWxsc1Jlc3BvbnNlEm4KEGV4ZWN1dGlvbl9yZXN1bHQYASABKAsyUi5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuRXhlY3V0ZU5vdGVib29rQ2VsbHNSZXNwb25zZS5FeGVjdXRpb25SZXN1bHRIABJmCgxlcnJvcl9yZXN1bHQYAiABKAsyTi5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuRXhlY3V0ZU5vdGVib29rQ2VsbHNSZXNwb25zZS5FcnJvclJlc3VsdEgAEnkKFm5vdF9pbXBsZW1lbnRlZF9yZXN1bHQYAyABKAsyVy5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuRXhlY3V0ZU5vdGVib29rQ2VsbHNSZXNwb25zZS5Ob3RJbXBsZW1lbnRlZFJlc3VsdEgAGlsKCkNlbGxPdXRwdXQSGAoHY2VsbF9pZBgBIAEoCUIHoKDwmAHnBxIVCgR0ZXh0GAIgASgJQgegoPCYAewOEhwKC2Vycm9yX3RyYWNlGAMgASgJQgegoPCYAewOGqIBCg9FeGVjdXRpb25SZXN1bHQSFgoFdHhfaWQYASABKAlCB6Cg8JgB5wcSXgoHb3V0cHV0cxgCIAMoCzJNLmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5FeGVjdXRlTm90ZWJvb2tDZWxsc1Jlc3BvbnNlLkNlbGxPdXRwdXQSFwoGc3RhdHVzGAMgASgJQgegoPCYAecHGi0KC0Vycm9yUmVzdWx0Eh4KDWVycm9yX21lc3NhZ2UYASABKAlCB6Cg8JgB7A4aFgoUTm90SW1wbGVtZW50ZWRSZXN1bHRCCAoGcmVzdWx0IjcKGEJyb2FkY2FzdENvbW1lbnRzUmVxdWVzdBIbChNjb21tZW50c19zdGF0ZV9qc29uGAEgASgJIhsKGUJyb2FkY2FzdENvbW1lbnRzUmVzcG9uc2UiMQoSU2V0Q29tbWVudHNSZXF1ZXN0EhsKE2NvbW1lbnRzX3N0YXRlX2pzb24YASABKAkiFQoTU2V0Q29tbWVudHNSZXNwb25zZSKHAQoVQWRkRmlsZUNvbW1lbnRSZXF1ZXN0EhAKCGZpbGVfdXJpGAEgASgJEhIKCmNvbW1lbnRfaWQYAiABKAkSDwoHY29tbWVudBgDIAEoCRI3CglzZWxlY3Rpb24YBCABKAsyJC5leGEuY29kZWl1bV9jb21tb25fcGIuVGV4dFNlbGVjdGlvbiIYChZBZGRGaWxlQ29tbWVudFJlc3BvbnNlIkAKGERlbGV0ZUZpbGVDb21tZW50UmVxdWVzdBIQCghmaWxlX3VyaRgBIAEoCRISCgpjb21tZW50X2lkGAIgASgJIhsKGURlbGV0ZUZpbGVDb21tZW50UmVzcG9uc2UiTwoWRWRpdEZpbGVDb21tZW50UmVxdWVzdBIQCghmaWxlX3VyaRgBIAEoCRISCgpjb21tZW50X2lkGAIgASgJEg8KB2NvbW1lbnQYAyABKAkiGQoXRWRpdEZpbGVDb21tZW50UmVzcG9uc2UiOAoWTmV3Q29udmVyc2F0aW9uUmVxdWVzdBIeCg13b3Jrc3BhY2VfdXJpGAEgASgJQgegoPCYAewOIhkKF05ld0NvbnZlcnNhdGlvblJlc3BvbnNlIjYKF09wZW5Db252ZXJzYXRpb25SZXF1ZXN0EhsKCmNhc2NhZGVfaWQYASABKAlCB6Cg8JgB/BEiGgoYT3BlbkNvbnZlcnNhdGlvblJlc3BvbnNlImoKE0NvbnZlcnNhdGlvblN1bW1hcnkSEgoKY2FzY2FkZV9pZBgBIAEoCRI/CgdzdW1tYXJ5GAIgASgLMi4uZXhhLmpldHNraV9jb3J0ZXhfcGIuQ2FzY2FkZVRyYWplY3RvcnlTdW1tYXJ5Im8KG0NvbnZlcnNhdGlvbnNDaGFuZ2VkTWVzc2FnZRJQCg1jb252ZXJzYXRpb25zGAEgAygLMjkuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkNvbnZlcnNhdGlvblN1bW1hcnkiHgocQ29udmVyc2F0aW9uc0NoYW5nZWRSZXNwb25zZSJDChpTZWFyY2hDb252ZXJzYXRpb25zUmVxdWVzdBIWCgVxdWVyeRgBIAEoCUIHoKDwmAHsDhINCgVsaW1pdBgCIAEoBSJGChBTdHJpbmdNYXRjaFJhbmdlEhQKDHN0YXJ0X29mZnNldBgBIAEoBRIcChRlbmRfb2Zmc2V0X2V4Y2x1c2l2ZRgCIAEoBSL8AwoYQ29udmVyc2F0aW9uU2VhcmNoUmVzdWx0EhsKCmNhc2NhZGVfaWQYASABKAlCB6Cg8JgB/BESFgoFdGl0bGUYAiABKAlCB6Cg8JgB7A4SHwoOd29ya3NwYWNlX25hbWUYAyABKAlCB6Cg8JgB7A4SGAoHc25pcHBldBgEIAEoCUIHoKDwmAHsDhI2ChJsYXN0X21vZGlmaWVkX3RpbWUYBSABKAsyGi5nb29nbGUucHJvdG9idWYuVGltZXN0YW1wEhcKD25lZWRzX2F0dGVudGlvbhgGIAEoCBJSChJ0aXRsZV9tYXRjaF9yYW5nZXMYByADKAsyNi5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuU3RyaW5nTWF0Y2hSYW5nZRJUChRzbmlwcGV0X21hdGNoX3JhbmdlcxgIIAMoCzI2LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5TdHJpbmdNYXRjaFJhbmdlEkcKDG1hdGNoX3NvdXJjZRgJIAEoDjIxLmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5NYXRjaFNvdXJjZRIQCghhcmNoaXZlZBgKIAEoCBIaChJtYXRjaGVkX3N0ZXBfaW5kZXgYCyABKAUigwEKG1NlYXJjaENvbnZlcnNhdGlvbnNSZXNwb25zZRJPCgdyZXN1bHRzGAEgAygLMj4uZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkNvbnZlcnNhdGlvblNlYXJjaFJlc3VsdBITCgtpbmRleF9zdGFsZRgCIAEoCCIiCiBUcmlnZ2VyQ29udmVyc2F0aW9uU2VhcmNoUmVxdWVzdCI0CiFUcmlnZ2VyQ29udmVyc2F0aW9uU2VhcmNoUmVzcG9uc2USDwoHaGFuZGxlZBgBIAEoCCJsChtTZXRDb250ZXh0Q2F0ZWdvcmllc1JlcXVlc3QSTQoKY2F0ZWdvcmllcxgBIAMoCzI5LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5Db250ZXh0Q2F0ZWdvcnlJbmZvIh4KHFNldENvbnRleHRDYXRlZ29yaWVzUmVzcG9uc2UiMwoaR2V0VXNlclF1b3RhU3VtbWFyeVJlcXVlc3QSFQoNZm9yY2VfcmVmcmVzaBgBIAEoCCKjAQoPUXVvdGFCdWNrZXRJbmZvEhEKCWJ1Y2tldF9pZBgBIAEoCRIUCgxkaXNwbGF5X25hbWUYAiABKAkSEwoLZGVzY3JpcHRpb24YAyABKAkSDgoGd2luZG93GAQgASgJEhoKEnJlbWFpbmluZ19mcmFjdGlvbhgFIAEoAhIPCgdlbmFibGVkGAYgASgIEhUKDXJlc2V0X3RpbWVfbXMYByABKAEigwEKDlF1b3RhR3JvdXBJbmZvEhQKDGRpc3BsYXlfbmFtZRgBIAEoCRITCgtkZXNjcmlwdGlvbhgCIAEoCRJGCgdidWNrZXRzGAMgAygLMjUuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlF1b3RhQnVja2V0SW5mbyJjChtHZXRVc2VyUXVvdGFTdW1tYXJ5UmVzcG9uc2USRAoGZ3JvdXBzGAEgAygLMjQuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlF1b3RhR3JvdXBJbmZvIhAKDlNpZ25PdXRSZXF1ZXN0IhEKD1NpZ25PdXRSZXNwb25zZSIaChhSZWZyZXNoQXV0aFN0YXR1c1JlcXVlc3QiGwoZUmVmcmVzaEF1dGhTdGF0dXNSZXNwb25zZSIXChVHZXRDb25zb2xlTG9nc1JlcXVlc3QiLwoWR2V0Q29uc29sZUxvZ3NSZXNwb25zZRIVCgRsb2dzGAEgAygJQgegoPCYAewOIhkKF0dldEhvc3RNaWNTdGF0dXNSZXF1ZXN0Ii0KGEdldEhvc3RNaWNTdGF0dXNSZXNwb25zZRIRCglhdmFpbGFibGUYASABKAgiFwoVQWNxdWlyZUhvc3RNaWNSZXF1ZXN0IkkKFkFjcXVpcmVIb3N0TWljUmVzcG9uc2USFwoGd3NfdXJsGAEgASgJQgegoPCYAecHEhYKBXRva2VuGAIgASgJQgegoPCYAakUIoEBChtDYW5SZXNvbHZlQ29ubmVjdGlvblJlcXVlc3QSTAoEdHlwZRgBIAEoDjI+LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5Db25uZWN0aW9uUmVzb2x1dGlvblR5cGUSFAoMbWFjaGluZV90eXBlGAIgASgJIjMKHENhblJlc29sdmVDb25uZWN0aW9uUmVzcG9uc2USEwoLY2FuX3Jlc29sdmUYASABKAgihAEKGFJlc29sdmVDb25uZWN0aW9uUmVxdWVzdBJMCgR0eXBlGAEgASgOMj4uZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkNvbm5lY3Rpb25SZXNvbHV0aW9uVHlwZRIaChJyZXNldF9jb252ZXJzYXRpb24YAiABKAgiQwoZUmVzb2x2ZUNvbm5lY3Rpb25SZXNwb25zZRIPCgdzdWNjZXNzGAEgASgIEhUKDWVycm9yX21lc3NhZ2UYAiABKAkizQEKE0xvZ1RlbGVtZXRyeVJlcXVlc3QSGwoKZXZlbnRfbmFtZRgBIAEoCUIHoKDwmAHnBxJmCgpwcm9wZXJ0aWVzGAIgAygLMkkuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkxvZ1RlbGVtZXRyeVJlcXVlc3QuUHJvcGVydGllc0VudHJ5QgegoPCYAewOGjEKD1Byb3BlcnRpZXNFbnRyeRILCgNrZXkYASABKAkSDQoFdmFsdWUYAiABKAk6AjgBIhYKFExvZ1RlbGVtZXRyeVJlc3BvbnNlIjEKHlRlbGVtZXRyeVNldHRpbmdDaGFuZ2VkUmVxdWVzdBIPCgdlbmFibGVkGAEgASgIIiEKH1RlbGVtZXRyeVNldHRpbmdDaGFuZ2VkUmVzcG9uc2UiWQoYQXV0aFN0YXR1c0NoYW5nZWRSZXF1ZXN0EhEKCXNpZ25lZF9pbhgBIAEoCBIWCgVlbWFpbBgCIAEoCUIHoKDwmAHOCBISCgppc19nY3BfdG9zGAMgASgIIhsKGUF1dGhTdGF0dXNDaGFuZ2VkUmVzcG9uc2UiZwoXRmlsZURpZmZzQ2hhbmdlZE1lc3NhZ2USTAoKZmlsZV9kaWZmcxgBIAMoCzI4LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5GaWxlQWdlbnRFZGl0U3RhdGUiGgoYRmlsZURpZmZzQ2hhbmdlZFJlc3BvbnNlIhwKGkdldEtleWJpbmRpbmdTY2hlbWVSZXF1ZXN0IjYKG0dldEtleWJpbmRpbmdTY2hlbWVSZXNwb25zZRIXCgZzY2hlbWUYASABKAlCB6Cg8JgB5wciNQoaU2V0S2V5YmluZGluZ1NjaGVtZVJlcXVlc3QSFwoGc2NoZW1lGAEgASgJQgegoPCYAecHIh0KG1NldEtleWJpbmRpbmdTY2hlbWVSZXNwb25zZSIeChxPcGVuS2V5Ym9hcmRTaG9ydGN1dHNSZXF1ZXN0Ih8KHU9wZW5LZXlib2FyZFNob3J0Y3V0c1Jlc3BvbnNlKo4BCgtNYXRjaFNvdXJjZRIcChhNQVRDSF9TT1VSQ0VfVU5TUEVDSUZJRUQQABIWChJNQVRDSF9TT1VSQ0VfVElUTEUQARIVChFNQVRDSF9TT1VSQ0VfVVNFUhACEhYKEk1BVENIX1NPVVJDRV9BR0VOVBADEhoKFk1BVENIX1NPVVJDRV9XT1JLU1BBQ0UQBCrIAQoYQ29ubmVjdGlvblJlc29sdXRpb25UeXBlEioKJkNPTk5FQ1RJT05fUkVTT0xVVElPTl9UWVBFX1VOU1BFQ0lGSUVEEAASKwonQ09OTkVDVElPTl9SRVNPTFVUSU9OX1RZUEVfUkVGUkVTSF9BVVRIEAESKAokQ09OTkVDVElPTl9SRVNPTFVUSU9OX1RZUEVfUkVDT05ORUNUEAISKQolQ09OTkVDVElPTl9SRVNPTFVUSU9OX1RZUEVfUkVTVEFSVF9MUxADMswZCg5BbnRpZ3Jhdml0eUFwaRJ7CgZHZXRVcmwSNS5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuVXJsUXVlcnlNZXNzYWdlGjguZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlVybFJlc3BvbnNlTWVzc2FnZSIAEoEBCghOYXZpZ2F0ZRI4LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5VcmxOYXZpZ2F0ZU1lc3NhZ2UaOS5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuVXJsTmF2aWdhdGVSZXNwb25zZSIAEocBCg5TZXRFZGl0b3JTdGF0ZRI4LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5FZGl0b3JTdGF0ZU1lc3NhZ2UaOS5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuRWRpdG9yU3RhdGVSZXNwb25zZSIAEp8BChRTZXRDb250ZXh0Q2F0ZWdvcmllcxJBLmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5TZXRDb250ZXh0Q2F0ZWdvcmllc1JlcXVlc3QaQi5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuU2V0Q29udGV4dENhdGVnb3JpZXNSZXNwb25zZSIAEo0BCg1JbnNlcnRTbmlwcGV0EjouZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkluc2VydFNuaXBwZXRSZXF1ZXN0GjsuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkluc2VydFNuaXBwZXRSZXNwb25zZSIDiAIBEoEBCgpBZGRDb250ZXh0EjcuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkFkZENvbnRleHRSZXF1ZXN0GjguZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkFkZENvbnRleHRSZXNwb25zZSIAEoEBCghTZXRUaGVtZRI4LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5UaGVtZUNoYW5nZU1lc3NhZ2UaOS5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuVGhlbWVDaGFuZ2VSZXNwb25zZSIAEn4KCUFkZFNraWxscxI2LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5BZGRTa2lsbHNNZXNzYWdlGjcuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkFkZFNraWxsc1Jlc3BvbnNlIgAShAEKC1NldENvbW1lbnRzEjguZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlNldENvbW1lbnRzUmVxdWVzdBo5LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5TZXRDb21tZW50c1Jlc3BvbnNlIgASkAEKD05ld0NvbnZlcnNhdGlvbhI8LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5OZXdDb252ZXJzYXRpb25SZXF1ZXN0Gj0uZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLk5ld0NvbnZlcnNhdGlvblJlc3BvbnNlIgASkwEKEE9wZW5Db252ZXJzYXRpb24SPS5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuT3BlbkNvbnZlcnNhdGlvblJlcXVlc3QaPi5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuT3BlbkNvbnZlcnNhdGlvblJlc3BvbnNlIgASjQEKDkFkZEZpbGVDb21tZW50EjsuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkFkZEZpbGVDb21tZW50UmVxdWVzdBo8LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5BZGRGaWxlQ29tbWVudFJlc3BvbnNlIgASlgEKEURlbGV0ZUZpbGVDb21tZW50Ej4uZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkRlbGV0ZUZpbGVDb21tZW50UmVxdWVzdBo/LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5EZWxldGVGaWxlQ29tbWVudFJlc3BvbnNlIgASkAEKD0VkaXRGaWxlQ29tbWVudBI8LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5FZGl0RmlsZUNvbW1lbnRSZXF1ZXN0Gj0uZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkVkaXRGaWxlQ29tbWVudFJlc3BvbnNlIgAShAEKC1RyaWdnZXJTZW5kEjguZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlRyaWdnZXJTZW5kUmVxdWVzdBo5LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5UcmlnZ2VyU2VuZFJlc3BvbnNlIgAShAEKC1NlbmRDb21tYW5kEjguZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlNlbmRDb21tYW5kUmVxdWVzdBo5LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5TZW5kQ29tbWFuZFJlc3BvbnNlIgAShwEKDExpc3RDb21tYW5kcxI5LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5MaXN0Q29tbWFuZHNSZXF1ZXN0GjouZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkxpc3RDb21tYW5kc1Jlc3BvbnNlIgASjwEKDFNldEZpbGVEaWZmcxI9LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5GaWxlRGlmZnNDaGFuZ2VkTWVzc2FnZRo+LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5GaWxlRGlmZnNDaGFuZ2VkUmVzcG9uc2UiABKcAQoTU2VhcmNoQ29udmVyc2F0aW9ucxJALmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5TZWFyY2hDb252ZXJzYXRpb25zUmVxdWVzdBpBLmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5TZWFyY2hDb252ZXJzYXRpb25zUmVzcG9uc2UiABKcAQoTR2V0VXNlclF1b3RhU3VtbWFyeRJALmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5HZXRVc2VyUXVvdGFTdW1tYXJ5UmVxdWVzdBpBLmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5HZXRVc2VyUXVvdGFTdW1tYXJ5UmVzcG9uc2UiABJ4CgdTaWduT3V0EjQuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlNpZ25PdXRSZXF1ZXN0GjUuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlNpZ25PdXRSZXNwb25zZSIAEpYBChFSZWZyZXNoQXV0aFN0YXR1cxI+LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5SZWZyZXNoQXV0aFN0YXR1c1JlcXVlc3QaPy5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuUmVmcmVzaEF1dGhTdGF0dXNSZXNwb25zZSIAEo0BCg5HZXRDb25zb2xlTG9ncxI7LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5HZXRDb25zb2xlTG9nc1JlcXVlc3QaPC5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuR2V0Q29uc29sZUxvZ3NSZXNwb25zZSIAMqg4CgxFeHRlbnNpb25BcGkSgwEKDk9uRGlkQ2hhbmdlVXJsEjYuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlVybENoYW5nZU1lc3NhZ2UaNy5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuVXJsQ2hhbmdlUmVzcG9uc2UiABKVAQoUT25EaWRTZW5kQ2hhdE1lc3NhZ2USPC5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuQ2hhdE1lc3NhZ2VTZW50UmVxdWVzdBo9LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5DaGF0TWVzc2FnZVNlbnRSZXNwb25zZSIAEp8BChZPbkRpZFN0YXJ0Q29udmVyc2F0aW9uEkAuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkNvbnZlcnNhdGlvblN0YXJ0ZWRSZXF1ZXN0GkEuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkNvbnZlcnNhdGlvblN0YXJ0ZWRSZXNwb25zZSIAEqMBChhPbkRpZENoYW5nZUNvbnZlcnNhdGlvbnMSQS5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuQ29udmVyc2F0aW9uc0NoYW5nZWRNZXNzYWdlGkIuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkNvbnZlcnNhdGlvbnNDaGFuZ2VkUmVzcG9uc2UiABJ4CgdPcGVuVXJsEjQuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLk9wZW5VcmxSZXF1ZXN0GjUuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLk9wZW5VcmxSZXNwb25zZSIAEnsKCE9wZW5GaWxlEjUuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLk9wZW5GaWxlUmVxdWVzdBo2LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5PcGVuRmlsZVJlc3BvbnNlIgAShwEKDE9wZW5BcnRpZmFjdBI5LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5PcGVuQXJ0aWZhY3RSZXF1ZXN0GjouZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLk9wZW5BcnRpZmFjdFJlc3BvbnNlIgAShwEKDE9wZW5TZXR0aW5ncxI5LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5PcGVuU2V0dGluZ3NSZXF1ZXN0GjouZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLk9wZW5TZXR0aW5nc1Jlc3BvbnNlIgASkAEKD0ZvY3VzQWdlbnRQYW5lbBI8LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5Gb2N1c0FnZW50UGFuZWxSZXF1ZXN0Gj0uZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkZvY3VzQWdlbnRQYW5lbFJlc3BvbnNlIgAShwEKDE9wZW5UZXJtaW5hbBI5LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5PcGVuVGVybWluYWxSZXF1ZXN0GjouZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLk9wZW5UZXJtaW5hbFJlc3BvbnNlIgASewoIT3BlbkRpZmYSNS5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuT3BlbkRpZmZSZXF1ZXN0GjYuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLk9wZW5EaWZmUmVzcG9uc2UiABKHAQoMQWRkQWdlbnRFZGl0EjkuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkFkZEFnZW50RWRpdFJlcXVlc3QaOi5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuQWRkQWdlbnRFZGl0UmVzcG9uc2UiABKWAQoRQ2xvc2VBbGxEaWZmWm9uZXMSPi5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuQ2xvc2VBbGxEaWZmWm9uZXNSZXF1ZXN0Gj8uZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkNsb3NlQWxsRGlmZlpvbmVzUmVzcG9uc2UiABKfAQoUUmVzb2x2ZUFsbEFnZW50RWRpdHMSQS5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuUmVzb2x2ZUFsbEFnZW50RWRpdHNSZXF1ZXN0GkIuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlJlc29sdmVBbGxBZ2VudEVkaXRzUmVzcG9uc2UiABKlAQoWUmVxdWVzdEFnZW50RWRpdHNTdGF0ZRJDLmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5SZXF1ZXN0QWdlbnRFZGl0c1N0YXRlUmVxdWVzdBpELmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5SZXF1ZXN0QWdlbnRFZGl0c1N0YXRlUmVzcG9uc2UiABKiAQoVUmVxdWVzdERpZmZab25lc1N0YXRlEkIuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlJlcXVlc3REaWZmWm9uZXNTdGF0ZVJlcXVlc3QaQy5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuUmVxdWVzdERpZmZab25lc1N0YXRlUmVzcG9uc2UiABKQAQoPU3RvcmFnZUdldEl0ZW1zEjwuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlN0b3JhZ2VHZXRJdGVtc1JlcXVlc3QaPS5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuU3RvcmFnZUdldEl0ZW1zUmVzcG9uc2UiABKZAQoSU3RvcmFnZVVwZGF0ZUl0ZW1zEj8uZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlN0b3JhZ2VVcGRhdGVJdGVtc1JlcXVlc3QaQC5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuU3RvcmFnZVVwZGF0ZUl0ZW1zUmVzcG9uc2UiABKKAQoNQ2xpcGJvYXJkUmVhZBI6LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5DbGlwYm9hcmRSZWFkUmVxdWVzdBo7LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5DbGlwYm9hcmRSZWFkUmVzcG9uc2UiABKMAQoPT25LZXlib2FyZEV2ZW50EjouZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLktleWJvYXJkRXZlbnRSZXF1ZXN0GjsuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLktleWJvYXJkRXZlbnRSZXNwb25zZSIAEoMBCgxPbk1vdXNlRXZlbnQSNy5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuTW91c2VFdmVudFJlcXVlc3QaOC5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuTW91c2VFdmVudFJlc3BvbnNlIgASjwEKEE9uV2Vidmlld0ZvY3VzZWQSOy5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuV2Vidmlld0ZvY3VzZWRSZXF1ZXN0GjwuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLldlYnZpZXdGb2N1c2VkUmVzcG9uc2UiABK9AQolR2V0QnJvd3Nlck5vdGlmaWNhdGlvblBlcm1pc3Npb25TdGF0ZRJILmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5Ob3RpZmljYXRpb25QZXJtaXNzaW9uUXVlcnlNZXNzYWdlGkguZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLk5vdGlmaWNhdGlvblBlcm1pc3Npb25TdGF0ZU1lc3NhZ2UiABK+AQokUmVxdWVzdEJyb3dzZXJOb3RpZmljYXRpb25QZXJtaXNzaW9uEkouZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLk5vdGlmaWNhdGlvblBlcm1pc3Npb25SZXF1ZXN0TWVzc2FnZRpILmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5Ob3RpZmljYXRpb25QZXJtaXNzaW9uU3RhdGVNZXNzYWdlIgASoAEKF1Nob3dCcm93c2VyTm90aWZpY2F0aW9uEkAuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLk5vdGlmaWNhdGlvblJlcXVlc3RNZXNzYWdlGkEuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkJyb3dzZXJOb3RpZmljYXRpb25SZXNwb25zZSIAEpMBChBTaG93Tm90aWZpY2F0aW9uEj0uZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlNob3dOb3RpZmljYXRpb25SZXF1ZXN0Gj4uZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlNob3dOb3RpZmljYXRpb25SZXNwb25zZSIAEqUBChZSZXBvcnRGZWVkYmFja01ldGFkYXRhEkMuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlJlcG9ydEZlZWRiYWNrTWV0YWRhdGFSZXF1ZXN0GkQuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlJlcG9ydEZlZWRiYWNrTWV0YWRhdGFSZXNwb25zZSIAEpABCg9Qcm92aWRlRmVlZGJhY2sSPC5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuUHJvdmlkZUZlZWRiYWNrUmVxdWVzdBo9LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5Qcm92aWRlRmVlZGJhY2tSZXNwb25zZSIAEpkBChJHZXRIb3N0RGlhZ25vc3RpY3MSPy5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuR2V0SG9zdERpYWdub3N0aWNzUmVxdWVzdBpALmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5HZXRIb3N0RGlhZ25vc3RpY3NSZXNwb25zZSIAEpABCg9DaGFuZ2VXb3Jrc3BhY2USPC5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuQ2hhbmdlV29ya3NwYWNlUmVxdWVzdBo9LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5DaGFuZ2VXb3Jrc3BhY2VSZXNwb25zZSIAEp8BChRFeGVjdXRlTm90ZWJvb2tDZWxscxJBLmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5FeGVjdXRlTm90ZWJvb2tDZWxsc1JlcXVlc3QaQi5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuRXhlY3V0ZU5vdGVib29rQ2VsbHNSZXNwb25zZSIAEo0BCg5HZXRFZGl0b3JTdGF0ZRI7LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5HZXRFZGl0b3JTdGF0ZVJlcXVlc3QaPC5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuR2V0RWRpdG9yU3RhdGVSZXNwb25zZSIAEpYBChFCcm9hZGNhc3RDb21tZW50cxI+LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5Ccm9hZGNhc3RDb21tZW50c1JlcXVlc3QaPy5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuQnJvYWRjYXN0Q29tbWVudHNSZXNwb25zZSIAEp8BChRDYW5SZXNvbHZlQ29ubmVjdGlvbhJBLmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5DYW5SZXNvbHZlQ29ubmVjdGlvblJlcXVlc3QaQi5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuQ2FuUmVzb2x2ZUNvbm5lY3Rpb25SZXNwb25zZSIAEpYBChFSZXNvbHZlQ29ubmVjdGlvbhI+LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5SZXNvbHZlQ29ubmVjdGlvblJlcXVlc3QaPy5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuUmVzb2x2ZUNvbm5lY3Rpb25SZXNwb25zZSIAEpkBChJPbkFudGlncmF2aXR5UmVhZHkSPy5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuT25BbnRpZ3Jhdml0eVJlYWR5UmVxdWVzdBpALmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5PbkFudGlncmF2aXR5UmVhZHlSZXNwb25zZSIAEocBCgxMb2dUZWxlbWV0cnkSOS5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuTG9nVGVsZW1ldHJ5UmVxdWVzdBo6LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5Mb2dUZWxlbWV0cnlSZXNwb25zZSIAEp8BChRHZXRDb250ZXh0Q2F0ZWdvcmllcxJBLmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5HZXRDb250ZXh0Q2F0ZWdvcmllc1JlcXVlc3QaQi5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuR2V0Q29udGV4dENhdGVnb3JpZXNSZXNwb25zZSIAEp8BChRRdWVyeUNvbnRleHRDYXRlZ29yeRJBLmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5RdWVyeUNvbnRleHRDYXRlZ29yeVJlcXVlc3QaQi5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuUXVlcnlDb250ZXh0Q2F0ZWdvcnlSZXNwb25zZSIAEq4BChlUcmlnZ2VyQ29udmVyc2F0aW9uU2VhcmNoEkYuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlRyaWdnZXJDb252ZXJzYXRpb25TZWFyY2hSZXF1ZXN0GkcuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlRyaWdnZXJDb252ZXJzYXRpb25TZWFyY2hSZXNwb25zZSIAEqwBChtPbkRpZENoYW5nZVRlbGVtZXRyeVNldHRpbmcSRC5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuVGVsZW1ldHJ5U2V0dGluZ0NoYW5nZWRSZXF1ZXN0GkUuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLlRlbGVtZXRyeVNldHRpbmdDaGFuZ2VkUmVzcG9uc2UiABKaAQoVT25EaWRDaGFuZ2VBdXRoU3RhdHVzEj4uZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkF1dGhTdGF0dXNDaGFuZ2VkUmVxdWVzdBo/LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5BdXRoU3RhdHVzQ2hhbmdlZFJlc3BvbnNlIgASkwEKEEdldEhvc3RNaWNTdGF0dXMSPS5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuR2V0SG9zdE1pY1N0YXR1c1JlcXVlc3QaPi5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuR2V0SG9zdE1pY1N0YXR1c1Jlc3BvbnNlIgASjQEKDkFjcXVpcmVIb3N0TWljEjsuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLkFjcXVpcmVIb3N0TWljUmVxdWVzdBo8LmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5BY3F1aXJlSG9zdE1pY1Jlc3BvbnNlIgASnAEKE0dldEtleWJpbmRpbmdTY2hlbWUSQC5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuR2V0S2V5YmluZGluZ1NjaGVtZVJlcXVlc3QaQS5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuR2V0S2V5YmluZGluZ1NjaGVtZVJlc3BvbnNlIgASnAEKE1NldEtleWJpbmRpbmdTY2hlbWUSQC5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuU2V0S2V5YmluZGluZ1NjaGVtZVJlcXVlc3QaQS5nZW1pbmlfY29kZXIuYWdlbnRfdWlfdG9vbGtpdC5pZnJhbWUuU2V0S2V5YmluZGluZ1NjaGVtZVJlc3BvbnNlIgASogEKFU9wZW5LZXlib2FyZFNob3J0Y3V0cxJCLmdlbWluaV9jb2Rlci5hZ2VudF91aV90b29sa2l0LmlmcmFtZS5PcGVuS2V5Ym9hcmRTaG9ydGN1dHNSZXF1ZXN0GkMuZ2VtaW5pX2NvZGVyLmFnZW50X3VpX3Rvb2xraXQuaWZyYW1lLk9wZW5LZXlib2FyZFNob3J0Y3V0c1Jlc3BvbnNlIgBCDNLvgJACBmxhdGVzdGIIZWRpdGlvbnNw6Ac",
    [
      file_google_protobuf_timestamp,
      file_storage_datapol_annotations_proto_semantic_annotations,
      codeiumCommonPb.file_third_party_jetski_codeium_common_pb_codeium_common,
      jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    ]
  );
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 0);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 1);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 2);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 3);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 4);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 5);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 6);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 6, 0);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 7);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 8);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 9);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 10);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 11);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 12);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 13);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 14);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 15);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 16);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 17);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 18);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 19);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 20);
  enumDesc(file_third_party_gemini_coder_proto_iframe_messages, 20, 0);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 21);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 22);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 22, 0);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 23);
  EditorStateMessageSchema = messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 24);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 24, 0);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 24, 0, 0);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 24, 0, 1);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 25);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 26);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 27);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 28);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 29);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 30);
  enumDesc(file_third_party_gemini_coder_proto_iframe_messages, 30, 0);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 31);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 32);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 33);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 34);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 35);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 36);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 37);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 38);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 39);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 40);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 41);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 42);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 43);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 44);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 45);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 46);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 47);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 48);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 49);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 50);
  enumDesc(file_third_party_gemini_coder_proto_iframe_messages, 50, 0);
  enumDesc(file_third_party_gemini_coder_proto_iframe_messages, 50, 1);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 51);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 51, 0);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 51, 1);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 51, 2);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 51, 3);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 51, 4);
  enumDesc(file_third_party_gemini_coder_proto_iframe_messages, 51, 4, 0);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 51, 5);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 51, 6);
  enumDesc(file_third_party_gemini_coder_proto_iframe_messages, 51, 6, 0);
  enumDesc(file_third_party_gemini_coder_proto_iframe_messages, 51, 6, 1);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 52);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 53);
  enumDesc(file_third_party_gemini_coder_proto_iframe_messages, 53, 0);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 54);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 55);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 55, 0);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 55, 0, 0);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 55, 1);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 55, 2);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 55, 3);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 55, 4);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 55, 5);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 55, 6);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 55, 7);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 55, 8);
  enumDesc(file_third_party_gemini_coder_proto_iframe_messages, 55, 0);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 56);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 57);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 58);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 59);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 60);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 61);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 62);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 63);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 64);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 65);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 66);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 67);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 68);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 69);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 70);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 71);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 72);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 73);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 74);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 75);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 76);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 77);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 78);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 79);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 80);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 81);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 82);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 83);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 84);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 85);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 86);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 87);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 88);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 89);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 90);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 91);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 92);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 93);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 94);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 95);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 96);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 97);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 98);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 99);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 100);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 101);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 102);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 103);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 104);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 105);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 106);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 107);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 108);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 109);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 109, 0);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 110);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 111);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 111, 0);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 112);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 113);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 114);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 115);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 116);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 117);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 118);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 119);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 120);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 121);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 122);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 123);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 124);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 124, 0);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 124, 1);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 124, 2);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 124, 3);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 125);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 126);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 127);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 128);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 129);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 130);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 131);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 132);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 133);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 134);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 135);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 136);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 137);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 138);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 139);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 140);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 141);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 142);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 143);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 144);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 145);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 146);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 147);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 148);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 149);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 150);
  QuotaBucketInfoSchema = messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 151);
  QuotaGroupInfoSchema = messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 152);
  GetUserQuotaSummaryResponseSchema = messageDesc(
    file_third_party_gemini_coder_proto_iframe_messages,
    153
  );
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 154);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 155);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 156);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 157);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 158);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 159);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 160);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 161);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 162);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 163);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 164);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 165);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 166);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 167);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 168);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 169);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 170);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 171);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 172);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 173);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 174);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 175);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 176);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 177);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 178);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 179);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 180);
  messageDesc(file_third_party_gemini_coder_proto_iframe_messages, 181);
  enumDesc(file_third_party_gemini_coder_proto_iframe_messages, 0);
  enumDesc(file_third_party_gemini_coder_proto_iframe_messages, 1);
  serviceDesc = file_third_party_gemini_coder_proto_iframe_messages.services[0];
  ExtensionApiService = file_third_party_gemini_coder_proto_iframe_messages.services[1];
  host = [
    runtimeHosts.Web.Desktop.Pwa,
    runtimeHosts.Web.Desktop.RemoteControl.Pwa,
    runtimeHosts.Web.Desktop.RemoteAgents.Pwa,
  ];
  host3 = [...host, runtimeHosts.Electron];
  keybindings = {
    acceptAgentStep: {
      feature: [
        {
          binding: {
            alt: true,
            key: "Enter",
          },
        },
      ],
    },
    rejectAgentStep: {
      feature: [
        {
          binding: {
            alt: true,
            shift: true,
            key: "Backspace",
          },
        },
      ],
    },
    toggleModelSelector: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "/",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "/",
              },
            },
          ],
        },
      ],
    },
    startVoiceRecording: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "m",
          },
          isHold: true,
        },
      ],
    },
    stopVoiceRecording: {
      feature: [
        {
          binding: {
            key: "m",
          },
          looseMatch: true,
          eventType: "keyup",
          isHold: true,
        },
      ],
    },
    toggleVoiceRecording: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "m",
          },
        },
      ],
    },
    toggleVoiceMute: {
      feature: [
        {
          binding: {
            alt: true,
            code: "KeyM",
          },
        },
      ],
    },
    toggleVoiceAgentMute: {
      feature: [
        {
          binding: {
            alt: true,
            shift: true,
            code: "KeyM",
          },
        },
      ],
    },
    toggleBottomPane: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "j",
          },
        },
        {
          binding: {
            ctrl: true,
            key: "`",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "j",
              },
            },
            {
              binding: {
                ctrl: true,
                key: "`",
              },
            },
          ],
        },
      ],
    },
    toggleProjectSelector: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: ";",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: ";",
              },
            },
          ],
        },
      ],
    },
    toggleEnvironmentSelector: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: ".",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: ".",
              },
            },
          ],
        },
      ],
    },
    toggleAuxPane: {
      feature: [
        {
          binding: {
            ctrl: true,
            shift: true,
            key: "b",
          },
        },
        {
          binding: {
            ctrl: true,
            alt: true,
            key: "b",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            host: host,
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                shift: true,
                key: "b",
              },
            },
            {
              binding: {
                mod: true,
                alt: true,
                code: "KeyB",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: host,
          },
          feature: [
            {
              binding: {
                ctrl: true,
                shift: true,
                key: "b",
              },
            },
            {
              binding: {
                ctrl: true,
                alt: true,
                key: "b",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: [runtimeHosts.Web],
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                alt: true,
                code: "KeyB",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: [runtimeHosts.Web],
          },
          feature: [
            {
              binding: {
                mod: true,
                alt: true,
                key: "b",
              },
            },
          ],
        },
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                shift: true,
                key: "b",
              },
            },
            {
              binding: {
                mod: true,
                alt: true,
                code: "KeyB",
              },
            },
          ],
        },
      ],
    },
    toggleMaximizeAuxPane: {
      feature: [
        {
          binding: {
            ctrl: true,
            shift: true,
            key: "m",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            host: host,
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                shift: true,
                key: "m",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: host,
          },
          feature: [
            {
              binding: {
                ctrl: true,
                shift: true,
                key: "m",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: [runtimeHosts.Web],
          },
          feature: [],
        },
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                shift: true,
                key: "m",
              },
            },
          ],
        },
      ],
    },
    openNewConversation: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "n",
          },
        },
        {
          binding: {
            ctrl: true,
            shift: true,
            key: "o",
          },
        },
        {
          binding: {
            ctrl: true,
            shift: true,
            key: "l",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            host: host,
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "n",
              },
            },
            {
              binding: {
                mod: true,
                shift: true,
                key: "o",
              },
            },
            {
              binding: {
                mod: true,
                shift: true,
                key: "l",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: host,
          },
          feature: [
            {
              binding: {
                ctrl: true,
                key: "n",
              },
            },
            {
              binding: {
                ctrl: true,
                shift: true,
                key: "o",
              },
            },
            {
              binding: {
                ctrl: true,
                shift: true,
                key: "l",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: [runtimeHosts.Web],
          },
          feature: [
            {
              binding: {
                mod: true,
                shift: true,
                key: "o",
              },
            },
            {
              binding: {
                mod: true,
                shift: true,
                key: "l",
              },
            },
          ],
        },
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "n",
              },
            },
            {
              binding: {
                mod: true,
                shift: true,
                key: "o",
              },
            },
            {
              binding: {
                mod: true,
                shift: true,
                key: "l",
              },
            },
          ],
        },
      ],
    },
    openNewWindow: {
      feature: null,
      applyFirst: [
        {
          runtimeGating: {
            host: host,
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                shift: true,
                key: "n",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: host,
          },
          feature: [
            {
              binding: {
                ctrl: true,
                shift: true,
                key: "n",
              },
            },
          ],
        },
      ],
    },
    closeTab: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "w",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            host: host,
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "w",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: host,
          },
          feature: [
            {
              binding: {
                ctrl: true,
                key: "w",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: [runtimeHosts.Web],
          },
          feature: [],
        },
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "w",
              },
            },
          ],
        },
      ],
    },
    ["settings.open"]: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: ",",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: ",",
              },
            },
          ],
        },
      ],
    },
    createSplitTerminal: {
      feature: [
        {
          binding: {
            ctrl: true,
            shift: true,
            code: "Digit5",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "\\",
              },
            },
          ],
        },
      ],
    },
    splitConvoVertical: {
      feature: [
        {
          binding: {
            ctrl: true,
            shift: true,
            key: "d",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                shift: true,
                key: "d",
              },
            },
          ],
        },
      ],
    },
    splitConvoHorizontal: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "d",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "d",
              },
            },
          ],
        },
      ],
    },
    openNewTerminalTab: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "t",
          },
        },
        {
          binding: {
            ctrl: true,
            shift: true,
            code: "Backquote",
          },
        },
      ],
      applyAll: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "t",
              },
            },
            {
              binding: {
                ctrl: true,
                shift: true,
                code: "Backquote",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: [runtimeHosts.Web, runtimeHosts.Electron],
          },
          feature: [
            {
              binding: {
                ctrl: true,
                shift: true,
                code: "Backquote",
              },
            },
          ],
        },
      ],
    },
    openNewAuxTab: {
      feature: [],
      applyAll: [
        {
          runtimeGating: {
            host: [...host, runtimeHosts.Electron],
          },
          feature: [
            {
              binding: {
                ctrl: true,
                key: "t",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: [...host, runtimeHosts.Electron],
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "t",
              },
            },
          ],
        },
      ],
    },
    reopenClosedAuxTab: {
      feature: [],
      applyAll: [
        {
          runtimeGating: {
            host: [...host, runtimeHosts.Electron],
          },
          feature: [
            {
              binding: {
                ctrl: true,
                shift: true,
                key: "t",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: [...host, runtimeHosts.Electron],
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                shift: true,
                key: "t",
              },
            },
          ],
        },
      ],
    },
    toggleOverviewPanel: {
      feature: [],
      applyAll: [
        {
          runtimeGating: {
            host: [runtimeHosts.Web, runtimeHosts.Electron],
          },
          feature: [
            {
              binding: {
                ctrl: true,
                alt: true,
                key: "o",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: [runtimeHosts.Web, runtimeHosts.Electron],
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                alt: true,
                code: "KeyO",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: [runtimeHosts.Web.Mobile.RemoteAgents],
          },
          feature: [],
        },
      ],
    },
    toggleFileWordWrap: {
      feature: null,
      applyAll: [
        {
          runtimeGating: {
            customFlag: "enable-enhanced-file-viewer",
          },
          feature: [
            {
              binding: {
                alt: true,
                key: "z",
              },
            },
          ],
        },
      ],
    },
    openCommandPalette: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "p",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "p",
              },
            },
          ],
        },
      ],
    },
    openCommandPaletteWithPrefix: {
      feature: [
        {
          binding: {
            ctrl: true,
            shift: true,
            key: "p",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                shift: true,
                key: "p",
              },
            },
          ],
        },
      ],
    },
    openConvoPicker: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "k",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "k",
              },
            },
          ],
        },
      ],
    },
    openConvoPickerV2: {
      feature: [
        {
          binding: {
            ctrl: true,
            alt: true,
            key: "k",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                alt: true,
                code: "KeyK",
              },
            },
          ],
        },
      ],
    },
    openWorkspaceSelector: {
      feature: [
        {
          binding: {
            ctrl: true,
            shift: true,
            key: "k",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                shift: true,
                key: "k",
              },
            },
          ],
        },
      ],
    },
    openInCider: {
      feature: [
        {
          binding: {
            alt: true,
            shift: true,
            code: "KeyC",
          },
        },
      ],
    },
    mentionSelection: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "l",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            host: [runtimeHosts.Web],
          },
          feature: [],
        },
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "l",
              },
            },
          ],
        },
      ],
    },
    insertMentionSelection: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "l",
          },
        },
        {
          binding: {
            ctrl: true,
            key: "i",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            host: host,
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "l",
              },
            },
            {
              binding: {
                mod: true,
                key: "i",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: host,
          },
          feature: [
            {
              binding: {
                ctrl: true,
                key: "l",
              },
            },
            {
              binding: {
                ctrl: true,
                key: "i",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: [runtimeHosts.Web],
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "i",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: [runtimeHosts.Web],
          },
          feature: [
            {
              binding: {
                ctrl: true,
                key: "i",
              },
            },
          ],
        },
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "l",
              },
            },
            {
              binding: {
                mod: true,
                key: "i",
              },
            },
          ],
        },
      ],
    },
    insertQuoteSelection: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "l",
          },
        },
        {
          binding: {
            ctrl: true,
            key: "i",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            host: host,
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "l",
              },
            },
            {
              binding: {
                mod: true,
                key: "i",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: host,
          },
          feature: [
            {
              binding: {
                ctrl: true,
                key: "l",
              },
            },
            {
              binding: {
                ctrl: true,
                key: "i",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: [runtimeHosts.Web],
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "i",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: [runtimeHosts.Web],
          },
          feature: [
            {
              binding: {
                ctrl: true,
                key: "i",
              },
            },
          ],
        },
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "l",
              },
            },
            {
              binding: {
                mod: true,
                key: "i",
              },
            },
          ],
        },
      ],
    },
    insertSideQuestionSelection: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "e",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "e",
              },
            },
          ],
        },
      ],
    },
    insertCodeSearchSelection: {
      feature: [
        {
          binding: {
            alt: true,
            code: "KeyC",
          },
        },
      ],
    },
    artifactStartComment: {
      feature: [
        {
          binding: {
            key: "c",
          },
        },
        {
          binding: {
            ctrl: true,
            alt: true,
            key: "m",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                key: "c",
              },
            },
            {
              binding: {
                mod: true,
                alt: true,
                code: "KeyM",
              },
            },
          ],
        },
      ],
    },
    focusInput: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "l",
          },
        },
        {
          binding: {
            ctrl: true,
            key: "i",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            host: host,
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "l",
              },
            },
            {
              binding: {
                mod: true,
                key: "i",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: host,
          },
          feature: [
            {
              binding: {
                ctrl: true,
                key: "l",
              },
            },
            {
              binding: {
                ctrl: true,
                key: "i",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: [runtimeHosts.Web],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "i",
              },
            },
          ],
        },
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "l",
              },
            },
            {
              binding: {
                mod: true,
                key: "i",
              },
            },
          ],
        },
      ],
    },
    zoomIn: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "=",
          },
        },
        {
          binding: {
            ctrl: true,
            key: "+",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            host: [runtimeHosts.Web],
          },
          feature: null,
        },
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "=",
              },
            },
            {
              binding: {
                mod: true,
                key: "+",
              },
            },
          ],
        },
      ],
    },
    zoomOut: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "-",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            host: [runtimeHosts.Web],
          },
          feature: null,
        },
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "-",
              },
            },
          ],
        },
      ],
    },
    zoomReset: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "0",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            host: [runtimeHosts.Web],
          },
          feature: null,
        },
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "0",
              },
            },
          ],
        },
      ],
    },
    findInPane: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "f",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "f",
              },
            },
          ],
        },
      ],
    },
    goBack: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "[",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            host: host,
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "[",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: host,
          },
          feature: [
            {
              binding: {
                ctrl: true,
                key: "[",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: [runtimeHosts.Web],
          },
          feature: null,
        },
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "[",
              },
            },
          ],
        },
      ],
    },
    goForward: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "]",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            host: host,
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "]",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: host,
          },
          feature: [
            {
              binding: {
                ctrl: true,
                key: "]",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: [runtimeHosts.Web],
          },
          feature: null,
        },
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "]",
              },
            },
          ],
        },
      ],
    },
    codeSearch: {
      feature: [
        {
          binding: {
            ctrl: true,
            shift: true,
            key: "f",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                shift: true,
                key: "f",
              },
            },
          ],
        },
      ],
    },
    openScheduledTasks: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "u",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "u",
              },
            },
          ],
        },
      ],
    },
    ["conversation.selectNext"]: {
      feature: [
        {
          binding: {
            alt: true,
            key: "ArrowDown",
          },
        },
      ],
    },
    ["conversation.selectPrevious"]: {
      feature: [
        {
          binding: {
            alt: true,
            key: "ArrowUp",
          },
        },
      ],
    },
    ["sidebar.selectItem1"]: createSidebarSelectKeybinding("1"),
    ["sidebar.selectItem2"]: createSidebarSelectKeybinding("2"),
    ["sidebar.selectItem3"]: createSidebarSelectKeybinding("3"),
    ["sidebar.selectItem4"]: createSidebarSelectKeybinding("4"),
    ["sidebar.selectItem5"]: createSidebarSelectKeybinding("5"),
    ["sidebar.selectItem6"]: createSidebarSelectKeybinding("6"),
    ["sidebar.selectItem7"]: createSidebarSelectKeybinding("7"),
    ["sidebar.selectItem8"]: createSidebarSelectKeybinding("8"),
    ["sidebar.selectItem9"]: createSidebarSelectKeybinding("9"),
    ["conversation.moveUp"]: {
      feature: [
        {
          binding: {
            alt: true,
            shift: true,
            key: "ArrowUp",
          },
        },
      ],
    },
    ["conversation.moveDown"]: {
      feature: [
        {
          binding: {
            alt: true,
            shift: true,
            key: "ArrowDown",
          },
        },
      ],
    },
    openShortcutsOverlay: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "?",
          },
        },
        {
          binding: {
            ctrl: true,
            shift: true,
            key: "/",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "?",
              },
            },
            {
              binding: {
                mod: true,
                shift: true,
                key: "/",
              },
            },
          ],
        },
      ],
    },
    ["terminal.sendSelectionToAgent"]: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "l",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "l",
              },
            },
          ],
        },
      ],
    },
    refreshGcert: {
      feature: [],
    },
    ["sidebar.toggleSidebar"]: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "b",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "b",
              },
            },
          ],
        },
      ],
    },
    ["sidebar.feedback"]: {
      feature: [],
    },
    ["conversationView.copyConversationMarkdown"]: {
      feature: [],
    },
    ["conversationView.archiveConversation"]: {
      feature: [
        {
          binding: {
            ctrl: true,
            alt: true,
            key: "a",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                alt: true,
                code: "KeyA",
              },
            },
          ],
        },
      ],
    },
    ["conversationView.pinConversation"]: {
      feature: [
        {
          binding: {
            alt: true,
            shift: true,
            key: "p",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                alt: true,
                code: "KeyP",
              },
            },
          ],
        },
      ],
    },
    ["conversationView.unpinConversation"]: {
      feature: [
        {
          binding: {
            alt: true,
            shift: true,
            key: "p",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                alt: true,
                code: "KeyP",
              },
            },
          ],
        },
      ],
    },
    ["conversationView.findInConversation"]: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "f",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "f",
              },
            },
          ],
        },
      ],
    },
    ["conversationView.jumpToPreviousTurn"]: {
      feature: [
        {
          binding: {
            mod: true,
            alt: true,
            code: "BracketLeft",
          },
        },
        {
          binding: {
            key: "[",
          },
        },
      ],
    },
    ["conversationView.jumpToNextTurn"]: {
      feature: [
        {
          binding: {
            mod: true,
            alt: true,
            code: "BracketRight",
          },
        },
        {
          binding: {
            key: "]",
          },
        },
      ],
    },
    ["auxPane.selectPreviousTab"]: {
      feature: [
        {
          binding: {
            ctrl: true,
            shift: true,
            key: "Tab",
          },
        },
        {
          binding: {
            ctrl: true,
            shift: true,
            code: "Comma",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            host: host,
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                ctrl: true,
                shift: true,
                key: "Tab",
              },
            },
            {
              binding: {
                mod: true,
                shift: true,
                code: "Comma",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: host,
          },
          feature: [
            {
              binding: {
                ctrl: true,
                shift: true,
                key: "Tab",
              },
            },
            {
              binding: {
                ctrl: true,
                shift: true,
                code: "Comma",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: [runtimeHosts.Web],
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                shift: true,
                code: "Comma",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: [runtimeHosts.Web],
          },
          feature: [
            {
              binding: {
                ctrl: true,
                shift: true,
                code: "Comma",
              },
            },
          ],
        },
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                ctrl: true,
                shift: true,
                key: "Tab",
              },
            },
            {
              binding: {
                mod: true,
                shift: true,
                code: "Comma",
              },
            },
          ],
        },
      ],
    },
    ["auxPane.selectNextTab"]: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "Tab",
          },
        },
        {
          binding: {
            ctrl: true,
            shift: true,
            code: "Period",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            host: host,
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                ctrl: true,
                key: "Tab",
              },
            },
            {
              binding: {
                mod: true,
                shift: true,
                code: "Period",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: host,
          },
          feature: [
            {
              binding: {
                ctrl: true,
                key: "Tab",
              },
            },
            {
              binding: {
                ctrl: true,
                shift: true,
                code: "Period",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: [runtimeHosts.Web],
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                shift: true,
                code: "Period",
              },
            },
          ],
        },
        {
          runtimeGating: {
            host: [runtimeHosts.Web],
          },
          feature: [
            {
              binding: {
                ctrl: true,
                shift: true,
                code: "Period",
              },
            },
          ],
        },
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                ctrl: true,
                key: "Tab",
              },
            },
            {
              binding: {
                mod: true,
                shift: true,
                code: "Period",
              },
            },
          ],
        },
      ],
    },
    selectAllInView: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "a",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "a",
              },
            },
          ],
        },
      ],
    },
    terminalSelectAll: {
      feature: [
        {
          binding: {
            ctrl: true,
            shift: true,
            key: "a",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                mod: true,
                key: "a",
              },
            },
            {
              binding: {
                ctrl: true,
                shift: true,
                key: "a",
              },
            },
          ],
        },
      ],
    },
    cancelInvocation: {
      feature: [
        {
          binding: {
            ctrl: true,
            key: "d",
          },
        },
      ],
      applyFirst: [
        {
          runtimeGating: {
            os: ["darwin"],
          },
          feature: [
            {
              binding: {
                ctrl: true,
                key: "c",
              },
            },
          ],
        },
      ],
    },
    submitPrompt: {
      feature: [],
    },
  };
  BRAIN_ARTIFACT_PATH_REGEX =
    /(?:file:\/\/|vscode-remote:\/\/[^/]+)?.*\/(jetski|antigravity|jetski-[^/]+|antigravity-[^/]+)\/brain\/(.*)/;
  DEFAULT_CONVERSATION_FILTERS = [
    {
      id: "last_7_days",
      label: "Last 7 days",
      defaultOn: false,
      filterConversation: function (conversation) {
        conversation = conversation.lastModifiedTimeMs;
        var now = Date.now();
        return conversation === undefined ? true : now - conversation <= 6048e5;
      },
      filterProject: filterProject,
    },
  ];
  HEADER_ICON_ARIA_LABELS = {
    more_vert: "More actions",
    more_horiz: "More options",
    close: "Close",
    add: "Add",
    toc: "Table of contents",
    arrow_back: "Back",
    refresh: "Refresh",
  };
  HeaderButtonIcon = React.forwardRef(
    (
      {
        state = "normal",
        size = "icon-lg",
        iconName: iconName,
        dataTooltipId: dataTooltipId,
        dataTestId: dataTestId,
        className: className,
        style: style,
        showAttentionDot = false,
        "aria-label": ariaLabel,
        ...restProps
      },
      ref
    ) => (
      <Button
        ref={ref}
        variant={state === "selected" ? "secondary" : "custom"}
        size={size}
        disabled={state === "disabled"}
        aria-label={
          ariaLabel ??
          (typeof iconName === "string" ? HEADER_ICON_ARIA_LABELS[iconName] : undefined)
        }
        data-tooltip-id={dataTooltipId}
        data-testid={dataTestId}
        style={{
          WebkitAppRegion: "no-drag",
          ...style,
        }}
        className={joinClassNames(
          "group",
          state !== "selected" &&
            "bg-transparent text-secondary-foreground hover:text-foreground hover:bg-secondary focus-visible:text-foreground focus-visible:bg-secondary",
          className
        )}
        {...restProps}
      >
        <AttentionDotBadge show={showAttentionDot} size={18}>
          {typeof iconName === "string" ? (
            <SymbolIcon name={iconName} className="pointer-events-none outline-none" size={18} />
          ) : (
            React.createElement(iconName, {
              size: 18,
              className: "pointer-events-none outline-none",
            })
          )}
        </AttentionDotBadge>
      </Button>
    )
  );
  HeaderButtonIcon.displayName = "HeaderButtonIcon";
  ShimmerText = ({ active = true, className: className, title: title, children: children }) => (
    <span className={joinClassNames(active && "animate-shimmer-text", className)} title={title}>
      <span className="shimmer-text-mask">
        <span className="shimmer-text-content">{children}</span>
      </span>
    </span>
  );
  areSubConversationsIdle = (trajectorySummaries, subConversationIds) =>
    subConversationIds && subConversationIds.length !== 0
      ? subConversationIds.every(
          (item) => trajectorySummaries.summaries[item]?.status === cortexPb.CascadeRunStatus.IDLE
        )
      : false;
  EMPTY_SUB_CONVERSATION_IDS = [];
  useBattleModeSession = (conversationId) => {
    var session = useSelector((state) =>
        conversationId ? resolveBattleModeInfo(state, conversationId) : undefined
      ),
      subConversationIds = session?.subConversationIds,
      allFinished = useSelector((state) =>
        areSubConversationsIdle(
          state.trajectorySummaries ?? initialTrajectorySummariesState,
          subConversationIds
        )
      );
    return {
      subConversationIds: subConversationIds ?? EMPTY_SUB_CONVERSATION_IDS,
      allFinished: allFinished,
      session: session,
    };
  };
  useSubConversationLabel = (conversationId) =>
    useSelector((state) => {
      state = conversationId ? resolveBattleModeInfo(state, conversationId) : undefined;
      if (state && conversationId) {
        state = state.subConversationIds.indexOf(conversationId);
        state = state >= 0 ? String.fromCharCode(65 + state) : "";
      } else {
        state = "";
      }
      return state ? `Conversation ${state}` : "";
    });
  useIsBattleModeFork = (conversationId) =>
    useSelector((state) =>
      conversationId
        ? !!getTrajectorySummary(state, conversationId)?.trajectoryMetadata?.isBattleModeFork
        : false
    );
  useIsBattleConversation = (conversationId) =>
    useSelector((state) => (conversationId ? selectIsBattleMode(state, conversationId) : false));
  useBattleModeTurnMarkers = (turn, b) => {
    var { battleModeStartStepIndex: battleModeStartStepIndex } = useCortexStepHandler(),
      d = useSelector((state) => resolveBattleModeInfo(state, b))?.battleId,
      {
        summaryBattleId: summaryBattleId,
        startFromSummaryRaw: startFromSummaryRaw,
        endStepIndexRaw: endStepIndexRaw,
        endTypeRaw: endTypeRaw,
      } = useSelector((state) => {
        state = state.trajectorySummaries ?? initialTrajectorySummariesState;
        return {
          summaryBattleId: state?.summaries?.[b]?.battleModeInfo?.battleId,
          startFromSummaryRaw: state?.summaries?.[b]?.battleModeInfo?.startStepIndex,
          endStepIndexRaw: state?.summaries?.[b]?.battleModeInfo?.endStepIndex,
          endTypeRaw: state?.summaries?.[b]?.battleModeInfo?.endType,
        };
      }, resultEqualityCheck),
      l = d !== undefined && summaryBattleId !== undefined && summaryBattleId !== d,
      m = l ? undefined : startFromSummaryRaw;
    d = l ? undefined : endStepIndexRaw;
    l = l ? undefined : endTypeRaw;
    battleModeStartStepIndex = m !== undefined && m !== 0 ? m : battleModeStartStepIndex;
    m = getSourceStepIndex(turn.steps[0]?.metadata);
    turn = getSourceStepIndex(turn.steps[turn.steps.length - 1]?.metadata);
    return {
      hasStartBattleMarker:
        !(
          l === cortexPb.BattleEndType.SKIP ||
          l === cortexPb.BattleEndType.KILL ||
          l === cortexPb.BattleEndType.REFERENCE
        ) &&
        battleModeStartStepIndex !== undefined &&
        m <= battleModeStartStepIndex &&
        battleModeStartStepIndex <= turn,
      hasEndBattleMarker: d !== undefined && d !== 0 && m <= d && d <= turn,
    };
  };
  LabeledDivider = ({ label: label }) => (
    <div className="w-full my-2">
      <div className="flex items-center">
        <div className="flex-grow h-px bg-secondary" />
        <span className="px-3 text-secondary-foreground whitespace-nowrap">{label}</span>
        <div className="flex-grow h-px bg-secondary" />
      </div>
    </div>
  );
  BattleModeTurnMarkers = ({ container: container, cascadeId: cascadeId, children: children }) => {
    var { hasStartBattleMarker: hasStartBattleMarker, hasEndBattleMarker: hasEndBattleMarker } =
      useBattleModeTurnMarkers(container, cascadeId);
    return (
      <>
        {hasStartBattleMarker && <LabeledDivider label="Best-of-N Started" />}
        {children}
        {hasEndBattleMarker && <LabeledDivider label="Best-of-N Ended" />}
      </>
    );
  };
  beforeTurnMarkers = [];
  TERMINAL_CORTEX_STEP_STATUSES = new Set([
    cortexPb.CortexStepStatus.UNSPECIFIED,
    cortexPb.CortexStepStatus.DONE,
    cortexPb.CortexStepStatus.INVALID,
    cortexPb.CortexStepStatus.CLEARED,
    cortexPb.CortexStepStatus.CANCELED,
    cortexPb.CortexStepStatus.ERROR,
    cortexPb.CortexStepStatus.INTERRUPTED,
  ]);
  EMPTY_VOICE_CHATS = [];
  EMPTY_VOICE_CHAT_MARKERS_MAP = new Map();
  VoiceChatMarker = ({ info: { kind: kind, chat: chat } }) => {
    var marker =
        kind === "started"
          ? `Started voice chat \u00b7 ${chat.startedAt ? formatDateOrTime(timestampDate(chat.startedAt)) : ""}`
          : `Stopped voice chat \u00b7 ${formatVoiceChatDuration(chat)}`,
      micIcon = kind === "stopped" ? undefined : <SymbolIcon name="mic" size={14} />;
    marker = (
      <LabeledDivider
        label={
          <span data-testid="voice-chat-marker" className="inline-flex items-center gap-1.5">
            {micIcon}
            {marker}
          </span>
        }
      />
    );
    return kind !== "stopped" ? (
      marker
    ) : (
      <>
        {marker}
        <VoiceTranscriptCard chat={chat} />
      </>
    );
  };
  VoiceTranscriptCard = ({ chat: chat }) => {
    var b = React.useContext(CortexStepHandlerContext),
      title = (b?.isGoogleInternal ?? true) ? "Live transcript" : "Voice transcript",
      agentStateProvider = b?.cascadeContext?.state?.agentStateProvider,
      startedAtMs = timestampToMillis(chat.startedAt);
    b = chat.lines.some(
      (line) =>
        line.role === jetskiCortexPb.VoiceChatLine_Role.USER ||
        line.role === jetskiCortexPb.VoiceChatLine_Role.VOICE
    );
    if (!agentStateProvider || !b) return null;
    b = [
      chat.startedAt ? formatDateOrTime(timestampDate(chat.startedAt)) : "",
      formatVoiceChatDuration(chat),
    ]
      .filter(Boolean)
      .join(" \u00b7 ");
    var summary = chat.summary?.trim() ?? "",
      summaryPoints = (chat.summaryPoints ?? []).map((item) => item.trim()).filter(Boolean),
      hasSummary = !!summary || summaryPoints.length > 0,
      showSummary = hasSummary || chat.summaryPending,
      summaryText = [summary, ...summaryPoints].filter(Boolean).join(". ");
    return (
      <div className="flex w-full pb-2 pt-1 animate-in fade-in slide-in-from-bottom-1 duration-300">
        <button
          type="button"
          data-testid="voice-transcript-card"
          aria-label={
            summaryText
              ? `Open ${title}, ${b}. ${summaryText}`
              : chat.summaryPending
                ? `Open ${title}, ${b}. Summarizing call`
                : `Open ${title}, ${b}`
          }
          onClick={() => {
            var n = selector4(agentStateProvider.getState());
            if (n)
              liveTranscriptOpenHandlers[liveTranscriptOpenHandlers.length - 1]?.(n, startedAtMs);
          }}
          className="artifact-card group flex w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-card-border bg-card text-left outline-none transition-colors hover:bg-secondary/35 focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span className="flex w-full items-center gap-3 px-3.5 py-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-foreground">
              <SymbolIcon name="article" size={18} className="h-[18px] w-[18px]" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate font-medium text-foreground">{title}</span>
              <span className="truncate text-sm tabular-nums text-muted-foreground">{b}</span>
            </span>
            <span className="flex h-7 shrink-0 items-center rounded-lg bg-secondary px-2.5 text-sm font-medium text-secondary-foreground transition-colors group-hover:bg-foreground/10 group-hover:text-foreground">
              Open
            </span>
          </span>
          {showSummary && (
            <span
              data-testid="voice-transcript-summary"
              className="flex w-full flex-col border-t border-border/60 px-4 py-3.5"
            >
              {hasSummary ? (
                <>
                  {summary && (
                    <span
                      data-testid="voice-transcript-summary-lead"
                      className="block text-[15px] leading-6 font-medium text-foreground"
                    >
                      {summary}
                    </span>
                  )}
                  {summaryPoints.length > 0 && (
                    <span className={joinClassNames("flex flex-col gap-1.5", summary && "mt-2")}>
                      {summaryPoints.map((item, index) => (
                        <span
                          key={index}
                          data-testid="voice-transcript-summary-point"
                          className="flex items-start gap-2.5 text-[14px] leading-6 text-foreground/85"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-muted-foreground/70"
                          />
                          <span className="min-w-0 flex-1">{item}</span>
                        </span>
                      ))}
                    </span>
                  )}
                </>
              ) : (
                <span
                  data-testid="voice-transcript-summary-pending"
                  className="block text-[14px] leading-6 text-muted-foreground"
                >
                  <ShimmerText className="text-muted-foreground">
                    {"Summarizing call\u2026"}
                  </ShimmerText>
                </span>
              )}
            </span>
          )}
        </button>
      </div>
    );
  };
  maxWidth = `max(30vw, var(--max-conversation-width, ${CONVERSATION_MAX_WIDTHS[1]}))`;
  CustomViewHeaderTitle = ({ icon: Icon, text: text }) => {
    var iconElement = null;
    if (Icon)
      switch (Icon.type) {
        case "googleSymbol":
          iconElement = <SymbolIcon className="flex-shrink-0" size={18} name={Icon.name} />;
          break;
        case "component":
          iconElement = <Icon.icon className="flex-shrink-0" size={18} strokeWidth={1.8} />;
      }
    return (
      <div className="flex items-center gap-1.5 min-w-0">
        {iconElement}
        <span className="truncate min-w-0 flex-1">{text}</span>
      </div>
    );
  };
  dateTimeFormat3 = new Intl.DateTimeFormat(undefined, {
    timeStyle: "short",
  });
  PERMISSION_MISSING_PREFIX_REGEX = /^(?:\s*declaring permissions:)*\s*PERMISSION_MISSING\b/;
  PERMISSION_MISSING_REGEX = /\bPERMISSION_MISSING\b/;
  DESKTOP_PERMISSION_MISSING_REGEX =
    /^desktop: (?:\d+\/\d+ actions ok|script failed, \d+ ops); error PERMISSION_MISSING\b/;
  AGENT_MESSAGE_HEADER_REGEX =
    /^\[Message\](?:\s+timestamp=\S+)?\s+sender=(\S+)\s+priority=\S+\s+content=/;
  isStepInProgress = (stepStatus) =>
    [
      cortexPb.CortexStepStatus.GENERATING,
      cortexPb.CortexStepStatus.WAITING,
      cortexPb.CortexStepStatus.PENDING,
      cortexPb.CortexStepStatus.RUNNING,
      cortexPb.CortexStepStatus.QUEUED,
    ].includes(stepStatus);
  isActiveToolStep = (step) =>
    step.status === cortexPb.CortexStepStatus.WAITING ||
    (step.status === cortexPb.CortexStepStatus.RUNNING && !step.taskDetails);
  getCodeActionTargetUri = (codeAction) => {
    if (codeAction && (codeAction = codeAction.actionSpec))
      switch (codeAction?.spec.case) {
        case "command":
          codeAction = codeAction.spec.value.target;
          switch (codeAction.case) {
            case "file":
              return codeAction.value.absoluteUri;
            case "lineRange":
              return codeAction.value.absoluteUri;
            case "contentTarget":
              return codeAction.value.absoluteUri;
          }
          break;
        case "createFile":
          return codeAction.spec.value.path?.absoluteUri;
        case "deleteFile":
          return codeAction.spec.value.path?.absoluteUri;
        case "sed":
          return codeAction.spec.value.path?.absoluteUri;
      }
  };
  FILE_EDIT_TOOL_NAMES = new Set(
    "edit_file write_file replace_file_content multi_replace_file_content write_to_file notebook_edit".split(
      " "
    )
  );
  getStepFileUris = (step) => {
    switch (step.step.case) {
      case "viewFile":
        return [step.step.value.absolutePathUri];
      case "codeAction":
        return (step = getCodeActionTargetUri(step.step.value)) ? [step] : [];
      case "generic":
        var b = extractTitlePartFileUris(getGenericStepRenderInfo(step));
        return b.length > 0
          ? b
          : (b = step.metadata?.toolCall?.name) &&
              (FILE_EDIT_TOOL_NAMES.has(b) || b === "read_file") &&
              ((step =
                step.step.value.args?.TargetFile ??
                step.step.value.args?.Path ??
                step.step.value.args?.NotebookPath),
              typeof step === "string" && (step = step.replace(/^"|"$/g, "")))
            ? [step.startsWith("/") ? `file://${step}` : step]
            : [];
      default:
        return [];
    }
  };
  isEditTrajectoryStep = (step) => {
    var b = resolveTypedTrajectoryStep(step);
    if (b.step.case === "codeAction") return true;
    if (b.step.case === "generic") {
      if ((b = step.metadata?.toolCall?.name) && FILE_EDIT_TOOL_NAMES.has(b)) return true;
      step = getGenericStepRenderInfo(step);
      return step?.aggregationKey === "edits" || hasFileDiffTitlePart(step);
    }
    return false;
  };
  GITHUB_REPO_TOOL_NAMES = new Set([
    "create_github_repository",
    "fork_github_repository",
    "attach_github_repository",
    "detach_github_repository",
  ]);
  FILE_VIEW_STEP_CASES = new Set(["viewFile", "viewContentChunk", "listDirectory"]);
  TERMINAL_STEP_CASES = new Set([
    "runCommand",
    "commandStatus",
    "sendCommandInput",
    "readTerminal",
  ]);
  EMPTY_VOICE_WORK_RUNS = [];
  voiceWorkRunsSelector = {
    selector: (state) =>
      extractVoiceWorkRuns(
        state?.trajectorySlice,
        state?.status === cortexPb.CascadeRunStatus.RUNNING
      ),
    equalityFn: (prev, next) =>
      prev === next ||
      (prev.length === next.length &&
        prev.every(
          (item, index) =>
            item.key === next[index].key &&
            item.startMs === next[index].startMs &&
            item.durationMs === next[index].durationMs &&
            item.active === next[index].active
        )),
  };
  FitAddon = class {
    activate(_terminal) {
      this._terminal = _terminal;
    }
    dispose() {}
  };
  __S.K1b = "Terminal input";
  __S.L1b = "Too much output to announce, navigate to rows manually to read";
  TimeBasedDebouncer = class {
    constructor(JSC$13155__renderCallback) {
      this.JSC$13155__renderCallback = JSC$13155__renderCallback;
      this._debounceThresholdMS = 1e3;
      this._lastRefreshMs = 0;
      this._additionalRefreshRequested = false;
    }
    dispose() {
      if (this._refreshTimeoutID) {
        clearTimeout(this._refreshTimeoutID);
      }
    }
    refresh(_lastRefreshMs, rowEnd, JSC$13155__rowCount) {
      this.JSC$13155__rowCount = JSC$13155__rowCount;
      _lastRefreshMs = _lastRefreshMs !== undefined ? _lastRefreshMs : 0;
      rowEnd = rowEnd !== undefined ? rowEnd : this.JSC$13155__rowCount - 1;
      this.JSC$13155__rowStart =
        this.JSC$13155__rowStart !== undefined
          ? Math.min(this.JSC$13155__rowStart, _lastRefreshMs)
          : _lastRefreshMs;
      this.JSC$13155__rowEnd =
        this.JSC$13155__rowEnd !== undefined ? Math.max(this.JSC$13155__rowEnd, rowEnd) : rowEnd;
      _lastRefreshMs = performance.now();
      if (_lastRefreshMs - this._lastRefreshMs >= 1e3) {
        this._lastRefreshMs = _lastRefreshMs;
        flushDebouncedA11yRows(this);
      } else {
        if (!this._additionalRefreshRequested) {
          _lastRefreshMs = 1e3 - (_lastRefreshMs - this._lastRefreshMs);
          this._additionalRefreshRequested = true;
          this._refreshTimeoutID = window.setTimeout(() => {
            this._lastRefreshMs = performance.now();
            flushDebouncedA11yRows(this);
            this._additionalRefreshRequested = false;
            this._refreshTimeoutID = undefined;
          }, _lastRefreshMs);
        }
      }
    }
  };
  serviceDecoratorMap = new Map();
  ICharSizeService = createDecorator("CharSizeService");
  ICoreBrowserService = createDecorator("CoreBrowserService");
  IMouseService = createDecorator("MouseService");
  IRenderService = createDecorator("RenderService");
  ISelectionService = createDecorator("SelectionService");
  ICharacterJoinerService = createDecorator("CharacterJoinerService");
  IThemeService = createDecorator("ThemeService");
  ILinkProviderService = createDecorator("LinkProviderService");
  IBufferService = createDecorator("BufferService");
  ICoreMouseService = createDecorator("CoreMouseService");
  ICoreService = createDecorator("CoreService");
  ICharsetService = createDecorator("CharsetService");
  IInstantiationService = createDecorator("InstantiationService");
  ILogService = createDecorator("LogService");
  IOptionsService = createDecorator("OptionsService");
  IOscLinkService = createDecorator("OscLinkService");
  IUnicodeService = createDecorator("UnicodeService");
  IDecorationService = createDecorator("DecorationService");
  mainWindow = typeof window === "object" ? window : globalThis;
  errorHandler2 = new (class {
    constructor() {
      this.listeners = [];
      this.JSC$13160_unexpectedErrorHandler = function (error) {
        setTimeout(() => {
          if (error.stack) {
            if (error.name === "CodeExpectedError")
              throw new ErrorNoTelemetry(error.message + "\n\n" + error.stack);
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
  ErrorNoTelemetry = class extends Error {
    constructor(message) {
      super(message);
      this.name = "CodeExpectedError";
    }
  };
  BugIndicatingError2 = class extends Error {
    constructor(message) {
      super(message || "An unexpected bug occurred.");
      Object.setPrototypeOf(this, BugIndicatingError2.prototype);
    }
  };
  (function (compareResult) {
    compareResult.isLessThan = function (result) {
      return result < 0;
    };
    compareResult.isLessThanOrEqual = function (result) {
      return result <= 0;
    };
    compareResult.isGreaterThan = function (result) {
      return result > 0;
    };
    compareResult.isNeitherLessOrGreaterThan = function (result) {
      return result === 0;
    };
    compareResult.greaterThan = 1;
    compareResult.lessThan = -1;
    compareResult.neitherLessOrGreaterThan = 0;
  })((CompareResult2 ||= {}));
  (function (iterableNs) {
    function isIterable(value) {
      return value && typeof value === "object" && typeof value[Symbol.iterator] === "function";
    }
    function single(element) {
      return (function* () {
        yield element;
      })();
    }
    iterableNs.is = isIterable;
    var _empty = Object.freeze([]);
    iterableNs.empty = function () {
      return _empty;
    };
    iterableNs.single = single;
    iterableNs.wrap = function (elementOrIterable) {
      return isIterable(elementOrIterable) ? elementOrIterable : single(elementOrIterable);
    };
    iterableNs.from = function (iterable) {
      return iterable || _empty;
    };
    iterableNs.reverse = function (array) {
      return (function* () {
        for (let k = array.length - 1; k >= 0; k--) yield array[k];
      })();
    };
    iterableNs.isEmpty = function (iterable) {
      return !iterable || iterable[Symbol.iterator]().next().done === true;
    };
    iterableNs.first = function (iterable) {
      return iterable[Symbol.iterator]().next().value;
    };
    iterableNs.some = function (iterable, predicate) {
      var h = 0;
      for (let item of iterable) if (predicate(item, h++)) return true;
      return false;
    };
    iterableNs.find = function (iterable, predicate) {
      for (let item of iterable) if (predicate(item)) return item;
    };
    iterableNs.filter = function (iterable, predicate) {
      return (function* () {
        for (let item of iterable) {
          if (predicate(item)) yield item;
        }
      })();
    };
    iterableNs.map = function (iterable, fn) {
      return (function* () {
        let index = 0;
        for (let item of iterable) yield fn(item, index++);
      })();
    };
    iterableNs.flatMap = function (iterable, fn) {
      return (function* () {
        let index = 0;
        for (let item of iterable) yield* fn(item, index++);
      })();
    };
    iterableNs.concat = function (...iterables) {
      return (function* () {
        for (let iterable of iterables) yield* iterable;
      })();
    };
    iterableNs.reduce = function (iterable, reducer, acc) {
      for (let item of iterable) acc = reducer(acc, item);
      return acc;
    };
    iterableNs.slice = function (array, from, to = array.length) {
      return (function* () {
        for (
          from < 0 && (from += array.length),
            to < 0 ? (to += array.length) : to > array.length && (to = array.length);
          from < to;
          from++
        )
          yield array[from];
      })();
    };
    iterableNs.consume = function (iterable, atMost = Number.POSITIVE_INFINITY) {
      var result = [];
      if (atMost === 0) return [result, iterable];
      var iterator = iterable[Symbol.iterator]();
      for (iterable = 0; iterable < atMost; iterable++) {
        let next = iterator.next();
        if (next.done) return [result, iterableNs.empty()];
        result.push(next.value);
      }
      return [
        result,
        {
          [Symbol.iterator]() {
            return iterator;
          },
        },
      ];
    };
    iterableNs.asyncToArray = async function (iterable) {
      let result = [];
      for await (let item of iterable) {
        result.push(item);
      }
      return Promise.resolve(result);
    };
  })((Iterable2 ||= {}));
  DisposableStore2 = class {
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
          dispose2(this._toDispose);
        } finally {
          this._toDispose.clear();
        }
    }
    add(disposable) {
      if (!disposable) return disposable;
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
  Disposable2 = class {
    constructor() {
      this._store = new DisposableStore2();
    }
    dispose() {
      this._store.dispose();
    }
    _register(disposable) {
      if (disposable === this) throw Error("Cannot register a disposable on itself!");
      return this._store.add(disposable);
    }
  };
  DisposableNone = Object.freeze({
    dispose() {},
  });
  MutableDisposable = class {
    constructor() {
      this._isDisposed = false;
    }
    get value() {
      return this._isDisposed ? undefined : this._value;
    }
    set value(_value) {
      if (!(this._isDisposed || _value === this._value)) {
        this._value?.dispose();
        this._value = _value;
      }
    }
    clear() {
      this.value = undefined;
    }
    dispose() {
      this._isDisposed = true;
      this._value?.dispose();
      this._value = undefined;
    }
  };
  StopWatch2 = class {
    constructor() {
      this.JSC$13184__now = globalThis.performance.now.bind(globalThis.performance);
      this.JSC$13184__startTime = this.JSC$13184__now();
      this.JSC$13184__stopTime = -1;
    }
    stop() {
      this.JSC$13184__stopTime = this.JSC$13184__now();
    }
    reset() {
      this.JSC$13184__startTime = this.JSC$13184__now();
      this.JSC$13184__stopTime = -1;
    }
  };
  (function (eventNs) {
    function b() {}
    function once(event) {
      return (listener, thisArgs = null, disposables) => {
        var didFire = false,
          disposable = undefined;
        disposable = event(
          (value) => {
            if (!didFire) {
              if (disposable) disposable.dispose();
              else didFire = true;
              return listener.call(thisArgs, value);
            }
          },
          null,
          disposables
        );
        if (didFire) {
          disposable.dispose();
        }
        return disposable;
      };
    }
    function map(event, mapFn, disposables) {
      return createLazyEvent(
        (listener, thisArgs = null, listenerDisposables) =>
          event((value) => listener.call(thisArgs, mapFn(value)), null, listenerDisposables),
        disposables
      );
    }
    function filter(event, filterFn, disposables) {
      return createLazyEvent(
        (listener, thisArgs = null, listenerDisposables) =>
          event(
            (value) => filterFn(value) && listener.call(thisArgs, value),
            null,
            listenerDisposables
          ),
        disposables
      );
    }
    function createLazyEvent(subscribe, disposables) {
      var subscription,
        options = {
          onWillAddFirstListener() {
            subscription = subscribe(emitter2.fire, emitter2);
          },
          onDidRemoveLastListener() {
            subscription?.dispose();
          },
        };
      if (!disposables) {
        b(options);
      }
      var emitter2 = new Emitter2(options);
      disposables?.add(emitter2);
      return emitter2.event;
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
        count = 0,
        flush;
      leakWarningThreshold = {
        leakWarningThreshold: leakWarningThreshold,
        onWillAddFirstListener() {
          subscription = event((value) => {
            count++;
            output = merge(output, value);
            if (leading && !handle) {
              emitter2.fire(output);
              output = undefined;
            }
            flush = () => {
              var toEmit = output;
              handle = output = undefined;
              if (!leading || count > 1) {
                emitter2.fire(toEmit);
              }
              count = 0;
            };
            if (typeof delay === "number") {
              clearTimeout(handle);
              handle = setTimeout(flush, delay);
            } else {
              if (handle === undefined) {
                handle = 0;
                queueMicrotask(flush);
              }
            }
          });
        },
        onWillRemoveListener() {
          if (flushOnListenerRemove && count > 0) {
            flush?.();
          }
        },
        onDidRemoveLastListener() {
          flush = undefined;
          subscription.dispose();
        },
      };
      if (!disposables) {
        b(leakWarningThreshold);
      }
      var emitter2 = new Emitter2(leakWarningThreshold);
      disposables?.add(emitter2);
      return emitter2.event;
    }
    eventNs.None = () => DisposableNone;
    eventNs.defer = function (event, disposables) {
      return debounce(event, () => {}, 0, undefined, true, undefined, disposables);
    };
    eventNs.once = once;
    eventNs.map = map;
    eventNs.forEach = function (event, each, disposables) {
      return createLazyEvent(
        (listener, thisArgs = null, listenerDisposables) =>
          event(
            (value) => {
              each(value);
              listener.call(thisArgs, value);
            },
            null,
            listenerDisposables
          ),
        disposables
      );
    };
    eventNs.filter = filter;
    eventNs.signal = function (event) {
      return event;
    };
    eventNs.any = function (...events) {
      return (listener, thisArgs = null, disposables) => {
        var disposable = combinedDisposable2(
          ...events.map((item) => item((value) => listener.call(thisArgs, value)))
        );
        return addDisposable(disposable, disposables);
      };
    };
    eventNs.reduce = function (event, reducer, initialValue, disposables) {
      var acc = initialValue;
      return map(event, (value) => (acc = reducer(acc, value)), disposables);
    };
    eventNs.debounce = debounce;
    eventNs.accumulate = function (event, delay = 0, disposables) {
      return eventNs.debounce(
        event,
        (acc, value) => {
          if (!acc) return [value];
          acc.push(value);
          return acc;
        },
        delay,
        undefined,
        true,
        undefined,
        disposables
      );
    };
    eventNs.latch = function (event, equals = (prev, next) => prev === next, disposables) {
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
    eventNs.split = function (event, predicate, disposables) {
      return [
        eventNs.filter(event, predicate, disposables),
        eventNs.filter(event, (value) => !predicate(value), disposables),
      ];
    };
    eventNs.buffer = function (event, flushAfterTimeout = false, initialBuffer = [], disposables) {
      var buffer = initialBuffer.slice(),
        subscription = event((value) => {
          if (buffer) {
            buffer.push(value);
          } else {
            emitter2.fire(value);
          }
        });
      if (disposables) {
        disposables.add(subscription);
      }
      var flush = () => {
          buffer?.forEach((item) => emitter2.fire(item));
          buffer = null;
        },
        emitter2 = new Emitter2({
          onWillAddFirstListener() {
            if (!subscription) {
              subscription = event((value) => emitter2.fire(value));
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
        disposables.add(emitter2);
      }
      return emitter2.event;
    };
    eventNs.chain = function (event, fn) {
      return (listener, thisArgs, disposables) => {
        var chain = fn(new ChainableEvent());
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
      filter(predicate) {
        this.steps.push((value) => (predicate(value) ? value : haltChainable));
        return this;
      }
      reduce(reducer, initialValue) {
        var acc = initialValue;
        this.steps.push((value) => (acc = reducer(acc, value)));
        return this;
      }
      latch(equals = (prev, next) => prev === next) {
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
    eventNs.fromNodeEventEmitter = function (emitter, eventName, mapArgs = (value) => value) {
      var onEvent = (...args) => emitter2.fire(mapArgs(...args)),
        emitter2 = new Emitter2({
          onWillAddFirstListener: () => emitter.on(eventName, onEvent),
          onDidRemoveLastListener: () => emitter.removeListener(eventName, onEvent),
        });
      return emitter2.event;
    };
    eventNs.fromDOMEventEmitter = function (target, eventName, mapArgs = (event) => event) {
      var onEvent = (...args) => emitter2.fire(mapArgs(...args)),
        emitter2 = new Emitter2({
          onWillAddFirstListener: () => target.addEventListener(eventName, onEvent),
          onDidRemoveLastListener: () => target.removeEventListener(eventName, onEvent),
        });
      return emitter2.event;
    };
    eventNs.toPromise = function (event) {
      return new Promise((resolve) => once(event)(resolve));
    };
    eventNs.fromPromise = function (promise) {
      var emitter2 = new Emitter2();
      promise
        .then(
          (result) => {
            emitter2.fire(result);
          },
          () => {
            emitter2.fire(undefined);
          }
        )
        .finally(() => {
          emitter2.dispose();
        });
      return emitter2.event;
    };
    eventNs.forward = function (event, emitter) {
      return event((value) => emitter.fire(value));
    };
    eventNs.runAndSubscribe = function (event, handler) {
      handler(undefined);
      return event((value) => handler(value));
    };
    class ObservableEventWrapper {
      constructor(_observable, disposables) {
        this._observable = _observable;
        this._counter = 0;
        this._hasChanged = false;
        var options = {
          onWillAddFirstListener: () => {
            _observable.addObserver(this);
          },
          onDidRemoveLastListener: () => {
            _observable.removeObserver(this);
          },
        };
        if (!disposables) {
          b(options);
        }
        this.emitter = new Emitter2(options);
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
    eventNs.fromObservable = function (observable, disposables) {
      return new ObservableEventWrapper(observable, disposables).emitter.event;
    };
    eventNs.fromObservableLight = function (observable) {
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
        if (disposables instanceof DisposableStore2) {
          disposables.add(disposable);
        } else {
          if (Array.isArray(disposables)) {
            disposables.push(disposable);
          }
        }
        return disposable;
      };
    };
  })((VsEvent ||= {}));
  EventProfiling2 = class {
    constructor(profName) {
      this.JSC$13196_durations = [];
      this.name = `${profName}_${eventProfIdPool++}`;
      eventProfilingAll.add(this);
    }
    start() {
      this.JSC$13196__stopWatch = new StopWatch2();
    }
    stop() {
      if (this.JSC$13196__stopWatch) {
        var a = this.JSC$13196__stopWatch;
        a =
          a.JSC$13184__stopTime !== -1
            ? a.JSC$13184__stopTime - a.JSC$13184__startTime
            : a.JSC$13184__now() - a.JSC$13184__startTime;
        this.JSC$13196_durations.push(a);
        this.JSC$13196__stopWatch = undefined;
      }
    }
  };
  eventProfilingAll = new Set();
  eventProfIdPool = 0;
  LeakageMonitor2 = class LeakageMonitor {
    constructor(JSC$13200__errorHandler, threshold) {
      var name = (leakageMonitorIdPool2++).toString(16).padStart(3, "0");
      this.JSC$13200__errorHandler = JSC$13200__errorHandler;
      this.threshold = threshold;
      this.name = name;
      this.JSC$13200__warnCountdown = 0;
    }
    dispose() {
      this.JSC$13200__stacks?.clear();
    }
    check(stacktrace, listenerCount) {
      var threshold = this.threshold;
      if (!(threshold <= 0 || listenerCount < threshold)) {
        if (!this.JSC$13200__stacks) {
          this.JSC$13200__stacks = new Map();
        }
        var count = this.JSC$13200__stacks.get(stacktrace.value) || 0;
        this.JSC$13200__stacks.set(stacktrace.value, count + 1);
        --this.JSC$13200__warnCountdown;
        if (this.JSC$13200__warnCountdown <= 0) {
          this.JSC$13200__warnCountdown = threshold * 0.5;
          let [topStack, maxCount] = getMostFrequentStack2(this);
          listenerCount = `[${this.name}] potential listener LEAK detected, having ${listenerCount} listeners already. MOST frequent listener (${maxCount}):`;
          console.warn(listenerCount);
          console.warn(topStack);
          this.JSC$13200__errorHandler(new ListenerLeakError2(listenerCount, topStack));
        }
        return () => {
          var currentCount = this.JSC$13200__stacks.get(stacktrace.value) || 0;
          this.JSC$13200__stacks.set(stacktrace.value, currentCount - 1);
        };
      }
    }
  };
  leakageMonitorIdPool2 = 1;
  Stacktrace2 = class Stacktrace {
    constructor() {
      this.value = Error().stack ?? "";
    }
    print() {
      console.warn(this.value.split("\n").slice(2).join("\n"));
    }
  };
  ListenerLeakError2 = class extends Error {
    constructor(message, stack) {
      super(message);
      this.name = "ListenerLeakError";
      this.stack = stack;
    }
  };
  ListenerRefusalError2 = class extends Error {
    constructor(message, stack) {
      super(message);
      this.name = "ListenerRefusalError";
      this.stack = stack;
    }
  };
  listenerIdPool = 0;
  Listener = class ListenerImpl {
    constructor(value) {
      this.value = value;
      this.id = listenerIdPool++;
    }
  };
  Emitter2 = class {
    constructor(JSC$13214__options) {
      this._size = 0;
      this.JSC$13214__options = JSC$13214__options;
      this.JSC$13214__leakageMon = this.JSC$13214__options?.leakWarningThreshold
        ? new LeakageMonitor2(
            JSC$13214__options?.onListenerError ?? onUnexpectedError2,
            this.JSC$13214__options?.leakWarningThreshold ?? -1
          )
        : undefined;
      this.JSC$13214__perfMon = this.JSC$13214__options?._profName
        ? new EventProfiling2(this.JSC$13214__options._profName)
        : undefined;
      this.JSC$13214__deliveryQueue = this.JSC$13214__options?.deliveryQueue;
    }
    dispose() {
      if (!this.JSC$13214__disposed) {
        this.JSC$13214__disposed = true;
        if (this.JSC$13214__deliveryQueue?.current === this) {
          this.JSC$13214__deliveryQueue.reset();
        }
        if (this._listeners) {
          this._listeners = undefined;
          this._size = 0;
        }
        this.JSC$13214__options?.onDidRemoveLastListener?.();
        this.JSC$13214__leakageMon?.dispose();
      }
    }
    get event() {
      this.JSC$13214__event ??
        (this.JSC$13214__event = (listener, thisArgs, disposables) => {
          if (
            this.JSC$13214__leakageMon &&
            this._size > this.JSC$13214__leakageMon.threshold ** 2
          ) {
            disposables = `[${this.JSC$13214__leakageMon.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${this.JSC$13214__leakageMon.threshold})`;
            console.warn(disposables);
            listener = getMostFrequentStack2(this.JSC$13214__leakageMon) ?? ["UNKNOWN stack", -1];
            (this.JSC$13214__options?.onListenerError || onUnexpectedError2)(
              new ListenerRefusalError2(
                `${disposables}. HINT: Stack shows most frequent listener (${listener[1]}-times)`,
                listener[0]
              )
            );
            return DisposableNone;
          }
          if (this.JSC$13214__disposed) return DisposableNone;
          if (thisArgs) {
            listener = listener.bind(thisArgs);
          }
          var _listeners2 = new Listener(listener);
          if (
            this.JSC$13214__leakageMon &&
            this._size >= Math.ceil(this.JSC$13214__leakageMon.threshold * 0.2)
          ) {
            _listeners2.stack = new Stacktrace2();
            var removeStack = this.JSC$13214__leakageMon.check(_listeners2.stack, this._size + 1);
          }
          if (this._listeners) {
            if (this._listeners instanceof Listener) {
              this.JSC$13214__deliveryQueue ??
                (this.JSC$13214__deliveryQueue = new EventDeliveryQueue2());
              this._listeners = [this._listeners, _listeners2];
            } else {
              this._listeners.push(_listeners2);
            }
          } else {
            this.JSC$13214__options?.onWillAddFirstListener?.(this);
            this._listeners = _listeners2;
            this.JSC$13214__options?.onDidAddFirstListener?.(this);
          }
          this._size++;
          listener = toDisposable(() => {
            removeStack?.();
            this.JSC$13214__options?.onWillRemoveListener?.(this);
            if (this._listeners)
              if (this._size === 1) {
                this._listeners = undefined;
                this.JSC$13214__options?.onDidRemoveLastListener?.(this);
                this._size = 0;
              } else {
                var _listeners = this._listeners,
                  h = _listeners.indexOf(_listeners2);
                if (h === -1) {
                  console.log("disposed?", this.JSC$13214__disposed);
                  console.log("size?", this._size);
                  console.log("arr?", JSON.stringify(this._listeners));
                  throw Error("Attempted to dispose unknown listener");
                }
                this._size--;
                _listeners[h] = undefined;
                h = this.JSC$13214__deliveryQueue.current === this;
                if (this._size * 2 <= _listeners.length) {
                  let length = 0;
                  for (let l = 0; l < _listeners.length; l++) {
                    if (_listeners[l]) _listeners[length++] = _listeners[l];
                    else if (h) {
                      this.JSC$13214__deliveryQueue.end--;
                      if (length < this.JSC$13214__deliveryQueue.i)
                        this.JSC$13214__deliveryQueue.i--;
                    }
                  }
                  _listeners.length = length;
                }
              }
          });
          if (disposables instanceof DisposableStore2) {
            disposables.add(listener);
          } else {
            if (Array.isArray(disposables)) {
              disposables.push(listener);
            }
          }
          return listener;
        });
      return this.JSC$13214__event;
    }
    fire(event) {
      if (this.JSC$13214__deliveryQueue?.current) {
        deliverEventQueue(this, this.JSC$13214__deliveryQueue);
        this.JSC$13214__perfMon?.stop();
      }
      this.JSC$13214__perfMon?.start(this._size);
      if (this._listeners)
        if (this._listeners instanceof Listener)
          deliverEventToListener(this, this._listeners, event);
        else {
          let JSC$13214__deliveryQueue = this.JSC$13214__deliveryQueue;
          JSC$13214__deliveryQueue.enqueue(this, event, this._listeners.length);
          deliverEventQueue(this, JSC$13214__deliveryQueue);
        }
      this.JSC$13214__perfMon?.stop();
    }
  };
  EventDeliveryQueue2 = class EventDeliveryQueue {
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
  WindowManager = class WindowManagerImpl {
    constructor() {
      this.JSC$13219_mapWindowIdToZoomLevel = new Map();
      this.JSC$13219__onDidChangeZoomLevel = new Emitter2();
      this.onDidChangeZoomLevel = this.JSC$13219__onDidChangeZoomLevel.event;
      this.JSC$13219_mapWindowIdToZoomFactor = new Map();
      new Emitter2();
      this.JSC$13219_mapWindowIdToFullScreen = new Map();
    }
    getZoomLevel(targetWindow) {
      return this.JSC$13219_mapWindowIdToZoomLevel.get(this.getWindowId(targetWindow)) ?? 0;
    }
    setZoomLevel(zoomLevel, targetWindow) {
      if (this.getZoomLevel(targetWindow) !== zoomLevel) {
        targetWindow = this.getWindowId(targetWindow);
        this.JSC$13219_mapWindowIdToZoomLevel.set(targetWindow, zoomLevel);
        this.JSC$13219__onDidChangeZoomLevel.fire(targetWindow);
      }
    }
    isFullscreen(targetWindow) {
      return !!this.JSC$13219_mapWindowIdToFullScreen.get(this.getWindowId(targetWindow));
    }
    getWindowId(targetWindow) {
      return targetWindow.vscodeWindowId;
    }
  };
  windowManager = new WindowManager();
  userAgent32 = typeof navigator === "object" ? navigator.userAgent : "";
  isFirefox2 = userAgent32.indexOf("Firefox") >= 0;
  isWebKit3 = userAgent32.indexOf("AppleWebKit") >= 0;
  isChrome3 = userAgent32.indexOf("Chrome") >= 0;
  isSafari2 = !isChrome3 && userAgent32.indexOf("Safari") >= 0;
  userAgent32.indexOf("Electron/");
  userAgent32.indexOf("Android");
  isStandalone = false;
  if (typeof mainWindow.matchMedia === "function") {
    let standaloneQuery = mainWindow.matchMedia(
        "(display-mode: standalone) or (display-mode: window-controls-overlay)"
      ),
      fullscreenQuery = mainWindow.matchMedia("(display-mode: fullscreen)");
    isStandalone = standaloneQuery.matches;
    var mediaQuery = standaloneQuery;
    if (typeof mediaQuery === "string") {
      mediaQuery = mainWindow.matchMedia(mediaQuery);
    }
    mediaQuery.addEventListener("change", ({ matches: matches }) => {
      if (!(isStandalone && fullscreenQuery.matches)) {
        isStandalone = matches;
      }
    });
  }
  isWindows4 = false;
  isMacintosh3 = false;
  isLinux3 = false;
  _isNative = false;
  _language2 = "en";
  _userAgent2 = undefined;
  $globalThis2 = globalThis;
  nodeProcess2 = undefined;
  if (
    typeof $globalThis2.vscode !== "undefined" &&
    typeof $globalThis2.vscode.process !== "undefined"
  ) {
    nodeProcess2 = $globalThis2.vscode.process;
  } else {
    if (typeof process !== "undefined" && typeof process?.versions?.node === "string") {
      nodeProcess2 = process;
    }
  }
  isElectronRenderer3 =
    typeof nodeProcess2?.versions?.electron === "string" && nodeProcess2?.type === "renderer";
  if (typeof nodeProcess2 === "object") {
    isWindows4 = nodeProcess2.platform === "win32";
    isMacintosh3 = nodeProcess2.platform === "darwin";
    isLinux3 = nodeProcess2.platform === "linux";
    _language2 = "en";
    let VSCODE_NLS_CONFIG = nodeProcess2.env.VSCODE_NLS_CONFIG;
    if (VSCODE_NLS_CONFIG)
      try {
        _language2 = JSON.parse(VSCODE_NLS_CONFIG).resolvedLanguage || "en";
      } catch (error) {}
    _isNative = true;
  } else if (typeof navigator !== "object" || isElectronRenderer3)
    console.error("Unable to resolve platform.");
  else {
    _userAgent2 = navigator.userAgent;
    isWindows4 = _userAgent2.indexOf("Windows") >= 0;
    isMacintosh3 = _userAgent2.indexOf("Macintosh") >= 0;
    if (!(_userAgent2.indexOf("Macintosh") >= 0 || _userAgent2.indexOf("iPad") >= 0))
      _userAgent2.indexOf("iPhone");
    isLinux3 = _userAgent2.indexOf("Linux") >= 0;
    _userAgent2?.indexOf("Mobi");
    _language2 = globalThis._VSCODE_NLS_LANGUAGE || "en";
    navigator.language.toLowerCase();
  }
  (function (language) {
    language.value = function () {
      return _language2;
    };
    language.isDefaultVariant = function () {
      return _language2.length === 2
        ? _language2 === "en"
        : _language2.length >= 3
          ? _language2[0] === "e" && _language2[1] === "n" && _language2[2] === "-"
          : false;
    };
    language.isDefault = function () {
      return _language2 === "en";
    };
  })((Language2 ||= {}));
  setTimeout0IsFaster3 =
    typeof $globalThis2.postMessage === "function" && !$globalThis2.importScripts;
  (() => {
    if (setTimeout0IsFaster3) {
      let pendingTasks = [];
      $globalThis2.addEventListener("message", (event) => {
        if (event.data && event.data.vscodeScheduleAsyncWork)
          for (let d = 0, length = pendingTasks.length; d < length; d++) {
            let entry = pendingTasks[d];
            if (entry.id === event.data.vscodeScheduleAsyncWork) {
              pendingTasks.splice(d, 1);
              entry.callback();
              break;
            }
          }
      });
      let lastId = 0;
      return (callback) => {
        var id = ++lastId;
        pendingTasks.push({
          id: id,
          callback: callback,
        });
        $globalThis2.postMessage(
          {
            vscodeScheduleAsyncWork: id,
          },
          "*"
        );
      };
    }
    return (callback) => setTimeout(callback);
  })();
  isChrome4 = !!(_userAgent2 && _userAgent2.indexOf("Chrome") >= 0);
  if (_userAgent2) {
    _userAgent2.indexOf("Firefox");
  }
  if (!isChrome4 && _userAgent2) {
    _userAgent2.indexOf("Safari");
  }
  if (_userAgent2) {
    _userAgent2.indexOf("Edg/");
  }
  if (_userAgent2) {
    _userAgent2.indexOf("Android");
  }
  if (!_isNative) {
    if (document.queryCommandSupported) {
      document.queryCommandSupported("copy");
    }
  }
  KeyCodeStrMap = class KeyCodeStrMapImpl {
    constructor() {
      this.JSC$13225__keyCodeToStr = [];
      this.JSC$13225__strToKeyCode = Object.create(null);
    }
    define(keyCode, str) {
      this.JSC$13225__keyCodeToStr[keyCode] = str;
      this.JSC$13225__strToKeyCode[str.toLowerCase()] = keyCode;
    }
  };
  uiMap = new KeyCodeStrMap();
  userSettingsUSMap = new KeyCodeStrMap();
  userSettingsGeneralMap = new KeyCodeStrMap();
  EVENT_KEY_CODE_MAP = Array(230);
  Object.create(null);
  Object.create(null);
  (function (keyCodeUtils) {
    keyCodeUtils.toString = function (keyCode) {
      return uiMap.JSC$13225__keyCodeToStr[keyCode];
    };
    keyCodeUtils.fromString = function (str) {
      return uiMap.JSC$13225__strToKeyCode[str.toLowerCase()] || 0;
    };
    keyCodeUtils.toUserSettingsUS = function (keyCode) {
      return userSettingsUSMap.JSC$13225__keyCodeToStr[keyCode];
    };
    keyCodeUtils.toUserSettingsGeneral = function (keyCode) {
      return userSettingsGeneralMap.JSC$13225__keyCodeToStr[keyCode];
    };
    keyCodeUtils.fromUserSettings = function (str) {
      return (
        userSettingsUSMap.JSC$13225__strToKeyCode[str.toLowerCase()] ||
        userSettingsGeneralMap.JSC$13225__strToKeyCode[str.toLowerCase()] ||
        0
      );
    };
    keyCodeUtils.toElectronAccelerator = function (keyCode) {
      if (keyCode >= 98 && keyCode <= 113) return null;
      switch (keyCode) {
        case 16:
          return "Up";
        case 18:
          return "Down";
        case 15:
          return "Left";
        case 17:
          return "Right";
      }
      return uiMap.JSC$13225__keyCodeToStr[keyCode];
    };
  })((KeyCodeUtils ||= {}));
  KeyCodeChord = class {
    constructor(ctrlKey, shiftKey, altKey, metaKey, keyCode) {
      this.ctrlKey = ctrlKey;
      this.shiftKey = shiftKey;
      this.altKey = altKey;
      this.metaKey = metaKey;
      this.keyCode = keyCode;
    }
    equals(other) {
      return (
        other instanceof KeyCodeChord &&
        this.ctrlKey === other.ctrlKey &&
        this.shiftKey === other.shiftKey &&
        this.altKey === other.altKey &&
        this.metaKey === other.metaKey &&
        this.keyCode === other.keyCode
      );
    }
  };
  ctrlKeyMod = isMacintosh3 ? 256 : 2048;
  metaKeyMod = isMacintosh3 ? 2048 : 256;
  StandardKeyboardEvent = class {
    constructor(browserEvent) {
      this._standardKeyboardEventBrand = true;
      this.browserEvent = browserEvent;
      this.target = browserEvent.target;
      this.ctrlKey = browserEvent.ctrlKey;
      this.shiftKey = browserEvent.shiftKey;
      this.altKey = browserEvent.altKey;
      this.metaKey = browserEvent.metaKey;
      this.altGraphKey = browserEvent.getModifierState?.("AltGraph");
      this.keyCode = extractKeyCode(browserEvent);
      this.code = browserEvent.code;
      this.ctrlKey = this.ctrlKey || this.keyCode === 5;
      this.altKey = this.altKey || this.keyCode === 6;
      this.shiftKey = this.shiftKey || this.keyCode === 4;
      this.metaKey = this.metaKey || this.keyCode === 57;
      this._asKeybinding = this._computeKeybinding();
      this._asKeyCodeChord = this._computeKeyCodeChord();
    }
    preventDefault() {
      if (this.browserEvent && this.browserEvent.preventDefault) {
        this.browserEvent.preventDefault();
      }
    }
    stopPropagation() {
      if (this.browserEvent && this.browserEvent.stopPropagation) {
        this.browserEvent.stopPropagation();
      }
    }
    toKeyCodeChord() {
      return this._asKeyCodeChord;
    }
    equals(other) {
      return this._asKeybinding === other;
    }
    _computeKeybinding() {
      var key = 0;
      if (this.keyCode !== 5 && this.keyCode !== 4 && this.keyCode !== 6 && this.keyCode !== 57) {
        key = this.keyCode;
      }
      var modifiers = 0;
      if (this.ctrlKey) {
        modifiers |= ctrlKeyMod;
      }
      if (this.altKey) {
        modifiers |= 512;
      }
      if (this.shiftKey) {
        modifiers |= 1024;
      }
      if (this.metaKey) {
        modifiers |= metaKeyMod;
      }
      return modifiers | key;
    }
    _computeKeyCodeChord() {
      var key = 0;
      if (this.keyCode !== 5 && this.keyCode !== 4 && this.keyCode !== 6 && this.keyCode !== 57) {
        key = this.keyCode;
      }
      return new KeyCodeChord(this.ctrlKey, this.shiftKey, this.altKey, this.metaKey, key);
    }
  };
  IframeUtils = class {};
  StandardMouseEvent = class {
    constructor(targetWindow, browserEvent) {
      this.timestamp = Date.now();
      this.browserEvent = browserEvent;
      this.leftButton = browserEvent.button === 0;
      this.middleButton = browserEvent.button === 1;
      this.rightButton = browserEvent.button === 2;
      this.buttons = browserEvent.buttons;
      this.target = browserEvent.target;
      this.detail = browserEvent.detail || 1;
      if (browserEvent.type === "dblclick") {
        this.detail = 2;
      }
      this.ctrlKey = browserEvent.ctrlKey;
      this.shiftKey = browserEvent.shiftKey;
      this.altKey = browserEvent.altKey;
      this.metaKey = browserEvent.metaKey;
      if (typeof browserEvent.pageX === "number") {
        this.posx = browserEvent.pageX;
        this.posy = browserEvent.pageY;
      } else {
        this.posx =
          browserEvent.clientX +
          this.target.ownerDocument.body.scrollLeft +
          this.target.ownerDocument.documentElement.scrollLeft;
        this.posy =
          browserEvent.clientY +
          this.target.ownerDocument.body.scrollTop +
          this.target.ownerDocument.documentElement.scrollTop;
      }
      if ((browserEvent = browserEvent.view) && targetWindow !== browserEvent) {
        var top = 0,
          left = 0;
        targetWindow = IframeUtils.getSameOriginWindowChain(targetWindow);
        for (f of targetWindow) {
          targetWindow = f.window.deref();
          top += targetWindow?.scrollY ?? 0;
          left += targetWindow?.scrollX ?? 0;
          if (targetWindow === browserEvent) break;
          if (!f.iframeElement) break;
          targetWindow = f.iframeElement.getBoundingClientRect();
          top += targetWindow.top;
          left += targetWindow.left;
        }
        var f = {
          top: top,
          left: left,
        };
      } else
        f = {
          top: 0,
          left: 0,
        };
      this.posx -= f.left;
      this.posy -= f.top;
    }
    preventDefault() {
      this.browserEvent.preventDefault();
    }
    stopPropagation() {
      this.browserEvent.stopPropagation();
    }
  };
  StandardWheelEvent = class {
    constructor(browserEvent) {
      this.browserEvent = browserEvent || null;
      this.target = browserEvent
        ? browserEvent.target || browserEvent.targetNode || browserEvent.srcElement
        : null;
      this.deltaX = this.deltaY = 0;
      var isLegacyChrome = false;
      if (isChrome3) {
        isLegacyChrome = navigator.userAgent.match(/Chrome\/(\d+)/);
        isLegacyChrome = (isLegacyChrome ? parseInt(isLegacyChrome[1]) : 123) <= 122;
      }
      if (browserEvent) {
        let devicePixelRatio = browserEvent.view?.devicePixelRatio || 1;
        if (typeof browserEvent.wheelDeltaY !== "undefined") {
          this.deltaY = isLegacyChrome
            ? browserEvent.wheelDeltaY / (120 * devicePixelRatio)
            : browserEvent.wheelDeltaY / 120;
        } else {
          if (
            typeof browserEvent.VERTICAL_AXIS !== "undefined" &&
            browserEvent.axis === browserEvent.VERTICAL_AXIS
          ) {
            this.deltaY = -browserEvent.detail / 3;
          } else {
            if (browserEvent.type === "wheel") {
              this.deltaY =
                browserEvent.deltaMode === browserEvent.DOM_DELTA_LINE
                  ? isFirefox2 && !isMacintosh3
                    ? -browserEvent.deltaY / 3
                    : -browserEvent.deltaY
                  : -browserEvent.deltaY / 40;
            }
          }
        }
        if (typeof browserEvent.wheelDeltaX !== "undefined") {
          this.deltaX =
            isSafari2 && isWindows4
              ? -(browserEvent.wheelDeltaX / 120)
              : isLegacyChrome
                ? browserEvent.wheelDeltaX / (120 * devicePixelRatio)
                : browserEvent.wheelDeltaX / 120;
        } else {
          if (
            typeof browserEvent.HORIZONTAL_AXIS !== "undefined" &&
            browserEvent.axis === browserEvent.HORIZONTAL_AXIS
          ) {
            this.deltaX = -browserEvent.detail / 3;
          } else {
            if (browserEvent.type === "wheel") {
              this.deltaX =
                browserEvent.deltaMode === browserEvent.DOM_DELTA_LINE
                  ? isFirefox2 && !isMacintosh3
                    ? -browserEvent.deltaX / 3
                    : -browserEvent.deltaX
                  : -browserEvent.deltaX / 40;
            }
          }
        }
        if (this.deltaY === 0 && this.deltaX === 0 && browserEvent.wheelDelta) {
          this.deltaY = isLegacyChrome
            ? browserEvent.wheelDelta / (120 * devicePixelRatio)
            : browserEvent.wheelDelta / 120;
        }
      }
    }
    preventDefault() {
      this.browserEvent?.preventDefault();
    }
    stopPropagation() {
      this.browserEvent?.stopPropagation();
    }
  };
  onCancellationRequested2 = Object.freeze(function (listener, thisArgs) {
    var timer = setTimeout(listener.bind(thisArgs), 0);
    return {
      dispose() {
        clearTimeout(timer);
      },
    };
  });
  (function (cancellationToken) {
    cancellationToken.isCancellationToken = function (value) {
      return value === cancellationToken.None || value === cancellationToken.Cancelled
        ? true
        : value && typeof value === "object"
          ? typeof value.isCancellationRequested === "boolean" &&
            typeof value.onCancellationRequested === "function"
          : false;
    };
    cancellationToken.None = Object.freeze({
      isCancellationRequested: false,
      onCancellationRequested: VsEvent.None,
    });
    cancellationToken.Cancelled = Object.freeze({
      isCancellationRequested: true,
      onCancellationRequested: onCancellationRequested2,
    });
  })((CancellationToken2 ||= {}));
  TimeoutTimer = class {
    constructor() {
      this._isDisposed = false;
      this.JSC$13243__token = -1;
    }
    dispose() {
      this.cancel();
      this._isDisposed = true;
    }
    cancel() {
      if (this.JSC$13243__token !== -1) {
        clearTimeout(this.JSC$13243__token);
        this.JSC$13243__token = -1;
      }
    }
  };
  IntervalTimer = class {
    constructor() {
      this.disposable = undefined;
      this.isDisposed = false;
    }
    cancel() {
      this.disposable?.dispose();
      this.disposable = undefined;
    }
    JSC$13246_cancelAndSet(runner, interval, targetWindow = globalThis) {
      if (this.isDisposed)
        throw new BugIndicatingError2("Calling 'cancelAndSet' on a disposed IntervalTimer");
      this.cancel();
      var handle = targetWindow.setInterval(() => {
        runner();
      }, interval);
      this.disposable = toDisposable(() => {
        targetWindow.clearInterval(handle);
        this.disposable = undefined;
      });
    }
    dispose() {
      this.cancel();
      this.isDisposed = true;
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
  })((Promises2 ||= {}));
  AsyncIterableObject2 = class {
    constructor(executor) {
      this._state = 0;
      this.JSC$13250__results = [];
      this._error = null;
      this.JSC$13250__onStateChanged = new Emitter2();
      queueMicrotask(async () => {
        let emitter = {
          emitOne: (value) => this.emitOne(value),
          emitMany: (values) => this.emitMany(values),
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
            if (this._state === 2) throw this._error;
            if (index < this.JSC$13250__results.length)
              return {
                done: false,
                value: this.JSC$13250__results[index++],
              };
            if (this._state === 1)
              return {
                done: true,
                value: undefined,
              };
            await VsEvent.toPromise(this.JSC$13250__onStateChanged.event);
          } while (1);
        },
        return: async () => ({
          done: true,
          value: undefined,
        }),
      };
    }
    map(mapFn) {
      return mapAsyncIterable(this, mapFn);
    }
    filter(filterFn) {
      return filterAsyncIterable(this, filterFn);
    }
    toPromise() {
      return asyncIterableToPromise(this);
    }
    emitOne(value) {
      if (this._state === 0) {
        this.JSC$13250__results.push(value);
        this.JSC$13250__onStateChanged.fire();
      }
    }
    emitMany(values) {
      if (this._state === 0) {
        this.JSC$13250__results = this.JSC$13250__results.concat(values);
        this.JSC$13250__onStateChanged.fire();
      }
    }
    resolve() {
      if (this._state === 0) {
        this._state = 1;
        this.JSC$13250__onStateChanged.fire();
      }
    }
    reject(_error) {
      if (this._state === 0) {
        this._state = 2;
        this._error = _error;
        this.JSC$13250__onStateChanged.fire();
      }
    }
  };
  (function (values) {
    return new AsyncIterableObject2((emitter) => {
      emitter.emitMany(values);
    });
  })([]);
  new DataView(new ArrayBuffer(320));
  windowRegistry = (function () {
    var map = new Map(),
      mainRegisteredWindow = {
        window: mainWindow,
        disposables: new DisposableStore2(),
      };
    map.set(mainWindow.vscodeWindowId, mainRegisteredWindow);
    var emitter2 = new Emitter2(),
      emitter22 = new Emitter2(),
      emitter23 = new Emitter2();
    return {
      onDidRegisterWindow: emitter2.event,
      onWillUnregisterWindow: emitter23.event,
      onDidUnregisterWindow: emitter22.event,
      registerWindow(targetWindow) {
        if (map.has(targetWindow.vscodeWindowId)) return DisposableNone;
        var disposableStore2 = new DisposableStore2(),
          registeredWindow = {
            window: targetWindow,
            disposables: disposableStore2.add(new DisposableStore2()),
          };
        map.set(targetWindow.vscodeWindowId, registeredWindow);
        disposableStore2.add(
          toDisposable(() => {
            map.delete(targetWindow.vscodeWindowId);
            emitter22.fire(targetWindow);
          })
        );
        disposableStore2.add(
          addDisposableListener(targetWindow, "beforeunload", () => {
            emitter23.fire(targetWindow);
          })
        );
        emitter2.fire(registeredWindow);
        return disposableStore2;
      },
      getWindows() {
        return map.values();
      },
      getWindowsCount() {
        return map.size;
      },
      getWindowId(targetWindow) {
        return targetWindow.vscodeWindowId;
      },
      hasWindow(windowId) {
        return map.has(windowId);
      },
      getWindowById: function (windowId, fallbackToMain) {
        return (
          (typeof windowId === "number" ? map.get(windowId) : undefined) ??
          (fallbackToMain ? mainRegisteredWindow : undefined)
        );
      },
      getWindow(nodeOrEvent) {
        return nodeOrEvent?.ownerDocument?.defaultView
          ? nodeOrEvent.ownerDocument.defaultView.window
          : nodeOrEvent?.view
            ? nodeOrEvent.view.window
            : mainWindow;
      },
      getDocument(nodeOrEvent) {
        return getWindow2(nodeOrEvent).document;
      },
    };
  })();
  getWindow2 = windowRegistry.getWindow;
  getWindowId = windowRegistry.getWindowId;
  DomListener = class DomListenerImpl {
    constructor(_node, JSC$13256__type, JSC$13256__handler, options) {
      this._node = _node;
      this.JSC$13256__type = JSC$13256__type;
      this.JSC$13256__handler = JSC$13256__handler;
      this.JSC$13256__options = options || false;
      this._node.addEventListener(
        this.JSC$13256__type,
        this.JSC$13256__handler,
        this.JSC$13256__options
      );
    }
    dispose() {
      if (this.JSC$13256__handler) {
        this._node.removeEventListener(
          this.JSC$13256__type,
          this.JSC$13256__handler,
          this.JSC$13256__options
        );
        this.JSC$13256__handler = this._node = null;
      }
    }
  };
  WindowIntervalTimer = class extends IntervalTimer {
    JSC$13246_cancelAndSet(runner, interval, targetWindow) {
      return super.JSC$13246_cancelAndSet(runner, interval, targetWindow ?? undefined);
    }
  };
  AnimationFrameQueueItem = class AnimationFrameQueueItemImpl {
    constructor(_runner) {
      this._runner = _runner;
      this.priority = 0;
      this._canceled = false;
    }
    dispose() {
      this._canceled = true;
    }
    execute() {
      if (!this._canceled)
        try {
          this._runner();
        } catch (error) {
          onUnexpectedError2(error);
        }
    }
  };
  (function () {
    var map = new Map(),
      map2 = new Map(),
      map3 = new Map(),
      map4 = new Map();
    scheduleAtNextAnimationFrame = (targetWindow, runner) => {
      var windowId = getWindowId(targetWindow);
      runner = new AnimationFrameQueueItem(runner);
      var queue = map.get(windowId);
      if (!queue) {
        queue = [];
        map.set(windowId, queue);
      }
      queue.push(runner);
      if (!map3.get(windowId)) {
        map3.set(windowId, true);
        targetWindow.requestAnimationFrame(() => {
          map3.set(windowId, false);
          var currentQueue = map.get(windowId) ?? [];
          map2.set(windowId, currentQueue);
          map.set(windowId, []);
          for (map4.set(windowId, true); currentQueue.length > 0;) {
            currentQueue.sort(compareAnimationFramePriority);
            currentQueue.shift().execute();
          }
          map4.set(windowId, false);
        });
      }
      return runner;
    };
  })();
  AccessibilityManager = class extends Disposable2 {
    constructor(_terminal, mainDocument, _coreBrowserService, _renderService) {
      super();
      this._terminal = _terminal;
      this._coreBrowserService = _coreBrowserService;
      this._renderService = _renderService;
      this._rowColumns = new WeakMap();
      this._liveRegionLineCount = 0;
      this._charsToConsume = [];
      this._charsToAnnounce = "";
      mainDocument = this._coreBrowserService.mainDocument;
      this._accessibilityContainer = mainDocument.createElement("div");
      this._accessibilityContainer.classList.add("xterm-accessibility");
      this._rowContainer = mainDocument.createElement("div");
      this._rowContainer.setAttribute("role", "list");
      this._rowContainer.classList.add("xterm-accessibility-tree");
      this._rowElements = [];
      for (let f = 0; f < this._terminal.rows; f++) {
        this._rowElements[f] = this._createAccessibilityTreeNode();
        this._rowContainer.appendChild(this._rowElements[f]);
      }
      this._topBoundaryFocusListener = (event) => this._handleBoundaryFocus(event, 0);
      this._bottomBoundaryFocusListener = (event) => this._handleBoundaryFocus(event, 1);
      this._rowElements[0].addEventListener("focus", this._topBoundaryFocusListener);
      this._rowElements[this._rowElements.length - 1].addEventListener(
        "focus",
        this._bottomBoundaryFocusListener
      );
      this._accessibilityContainer.appendChild(this._rowContainer);
      this._liveRegion = mainDocument.createElement("div");
      this._liveRegion.classList.add("live-region");
      this._liveRegion.setAttribute("aria-live", "assertive");
      this._accessibilityContainer.appendChild(this._liveRegion);
      this._liveRegionDebouncer = this._register(
        new TimeBasedDebouncer(this.JSC$13277__renderRows.bind(this))
      );
      if (!this._terminal.element) throw Error("Cannot enable accessibility before Terminal.open");
      this._terminal.element.insertAdjacentElement("afterbegin", this._accessibilityContainer);
      this._register(this._terminal.onResize((size) => this._handleResize(size.rows)));
      this._register(this._terminal.onRender((range) => this._refreshRows(range.start, range.end)));
      this._register(this._terminal.onScroll(() => this._refreshRows()));
      this._register(this._terminal.onA11yChar((char) => this._handleChar(char)));
      this._register(this._terminal.onLineFeed(() => this._handleChar("\n")));
      this._register(this._terminal.onA11yTab((spaceCount) => this._handleTab(spaceCount)));
      this._register(this._terminal.onKey((event) => this._handleKey(event.key)));
      this._register(this._terminal.onBlur(() => this._clearLiveRegion()));
      this._register(this._renderService.onDimensionsChange(() => this._refreshRowsDimensions()));
      this._register(
        addDisposableListener(mainDocument, "selectionchange", () => this._handleSelectionChange())
      );
      this._register(this._coreBrowserService.onDprChange(() => this._refreshRowsDimensions()));
      this._refreshRowsDimensions();
      this._refreshRows();
      this._register(
        toDisposable(() => {
          this._accessibilityContainer.remove();
          this._rowElements.length = 0;
        })
      );
    }
    _handleTab(spaceCount) {
      for (let b = 0; b < spaceCount; b++) this._handleChar(" ");
    }
    _handleChar(_charsToAnnounce) {
      if (this._liveRegionLineCount < 21) {
        if (this._charsToConsume.length > 0) {
          if (this._charsToConsume.shift() !== _charsToAnnounce) {
            this._charsToAnnounce += _charsToAnnounce;
          }
        } else {
          this._charsToAnnounce += _charsToAnnounce;
        }
        if (_charsToAnnounce === "\n") {
          this._liveRegionLineCount++;
          if (this._liveRegionLineCount === 21) {
            this._liveRegion.textContent += __S.L1b;
          }
        }
      }
    }
    _clearLiveRegion() {
      this._liveRegion.textContent = "";
      this._liveRegionLineCount = 0;
    }
    _handleKey(key) {
      this._clearLiveRegion();
      if (!/[\u0000-\u001F\u007F-\u009F]/.test(key)) {
        this._charsToConsume.push(key);
      }
    }
    _refreshRows(start, end) {
      this._liveRegionDebouncer.refresh(start, end, this._terminal.rows);
    }
    JSC$13277__renderRows(start, end) {
      for (
        var buffer = this._terminal.buffer, setSize = buffer.lines.length.toString();
        start <= end;
        start++
      ) {
        let columns = [],
          textContent =
            buffer.lines
              .get(buffer.ydisp + start)
              ?.translateToString(true, undefined, undefined, columns) || "",
          posInSet = (buffer.ydisp + start + 1).toString(),
          rowElement = this._rowElements[start];
        if (rowElement) {
          if (textContent.length === 0) {
            rowElement.textContent = "\u00a0";
            this._rowColumns.set(rowElement, [0, 1]);
          } else {
            rowElement.textContent = textContent;
            this._rowColumns.set(rowElement, columns);
          }
          rowElement.setAttribute("aria-posinset", posInSet);
          rowElement.setAttribute("aria-setsize", setSize);
          this._alignRowWidth(rowElement);
        }
      }
      this._announceCharacters();
    }
    _announceCharacters() {
      if (this._charsToAnnounce.length !== 0) {
        this._liveRegion.textContent += this._charsToAnnounce;
        this._charsToAnnounce = "";
      }
    }
    _handleBoundaryFocus(event, position) {
      var boundaryElement = event.target,
        adjacentElement = this._rowElements[position === 0 ? 1 : this._rowElements.length - 2];
      if (
        boundaryElement.getAttribute("aria-posinset") !==
          (position === 0 ? "1" : `${this._terminal.buffer.lines.length}`) &&
        event.relatedTarget === adjacentElement
      ) {
        if (position === 0) {
          adjacentElement = boundaryElement;
          boundaryElement = this._rowElements.pop();
          this._rowContainer.removeChild(boundaryElement);
        } else {
          adjacentElement = this._rowElements.shift();
          this._rowContainer.removeChild(adjacentElement);
        }
        adjacentElement.removeEventListener("focus", this._topBoundaryFocusListener);
        boundaryElement.removeEventListener("focus", this._bottomBoundaryFocusListener);
        if (position === 0) {
          boundaryElement = this._createAccessibilityTreeNode();
          this._rowElements.unshift(boundaryElement);
          this._rowContainer.insertAdjacentElement("afterbegin", boundaryElement);
        } else {
          boundaryElement = this._createAccessibilityTreeNode();
          this._rowElements.push(boundaryElement);
          this._rowContainer.appendChild(boundaryElement);
        }
        this._rowElements[0].addEventListener("focus", this._topBoundaryFocusListener);
        this._rowElements[this._rowElements.length - 1].addEventListener(
          "focus",
          this._bottomBoundaryFocusListener
        );
        this._terminal.scrollLines(position === 0 ? -1 : 1);
        this._rowElements[position === 0 ? 1 : this._rowElements.length - 2].focus();
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    }
    _handleSelectionChange() {
      if (this._rowElements.length !== 0) {
        var selection = this._coreBrowserService.mainDocument.getSelection();
        if (selection)
          if (selection.isCollapsed) {
            if (this._rowContainer.contains(selection.anchorNode)) this._terminal.clearSelection();
          } else if (selection.anchorNode && selection.focusNode) {
            var startPoint = {
              node: selection.anchorNode,
              offset: selection.anchorOffset,
            };
            selection = {
              node: selection.focusNode,
              offset: selection.focusOffset,
            };
            if (
              startPoint.node.compareDocumentPosition(selection.node) &
                Node.DOCUMENT_POSITION_PRECEDING ||
              (startPoint.node === selection.node && startPoint.offset > selection.offset)
            )
              [startPoint, selection] = [selection, startPoint];
            if (
              startPoint.node.compareDocumentPosition(this._rowElements[0]) &
              (Node.DOCUMENT_POSITION_CONTAINED_BY | Node.DOCUMENT_POSITION_FOLLOWING)
            ) {
              startPoint = {
                node: this._rowElements[0].childNodes[0],
                offset: 0,
              };
            }
            if (this._rowContainer.contains(startPoint.node)) {
              var node = this._rowElements.slice(-1)[0];
              if (
                selection.node.compareDocumentPosition(node) &
                (Node.DOCUMENT_POSITION_CONTAINED_BY | Node.DOCUMENT_POSITION_PRECEDING)
              ) {
                selection = {
                  node: node,
                  offset: node.textContent?.length ?? 0,
                };
              }
              if (
                this._rowContainer.contains(selection.node) &&
                ((node = ({ node: node, offset: offset }) => {
                  var rowElement = node instanceof Text ? node.parentNode : node;
                  node = parseInt(rowElement?.getAttribute("aria-posinset"), 10) - 1;
                  if (isNaN(node)) {
                    console.warn("row is invalid. Race condition?");
                    return null;
                  }
                  rowElement = this._rowColumns.get(rowElement);
                  if (!rowElement) {
                    console.warn("columns is null. Race condition?");
                    return null;
                  }
                  offset =
                    offset < rowElement.length ? rowElement[offset] : rowElement.slice(-1)[0] + 1;
                  if (offset >= this._terminal.cols) {
                    ++node;
                    offset = 0;
                  }
                  return {
                    row: node,
                    column: offset,
                  };
                }),
                (startPoint = node(startPoint)),
                (selection = node(selection)),
                startPoint && selection)
              ) {
                if (
                  startPoint.row > selection.row ||
                  (startPoint.row === selection.row && startPoint.column >= selection.column)
                )
                  throw Error("invalid range");
                this._terminal.select(
                  startPoint.column,
                  startPoint.row,
                  (selection.row - startPoint.row) * this._terminal.cols -
                    startPoint.column +
                    selection.column
                );
              }
            }
          } else console.error("anchorNode and/or focusNode are null");
      }
    }
    _handleResize(rows) {
      this._rowElements[this._rowElements.length - 1].removeEventListener(
        "focus",
        this._bottomBoundaryFocusListener
      );
      for (let b = this._rowContainer.children.length; b < this._terminal.rows; b++) {
        this._rowElements[b] = this._createAccessibilityTreeNode();
        this._rowContainer.appendChild(this._rowElements[b]);
      }
      for (; this._rowElements.length > rows;)
        this._rowContainer.removeChild(this._rowElements.pop());
      this._rowElements[this._rowElements.length - 1].addEventListener(
        "focus",
        this._bottomBoundaryFocusListener
      );
      this._refreshRowsDimensions();
    }
    _createAccessibilityTreeNode() {
      var element = this._coreBrowserService.mainDocument.createElement("div");
      element.setAttribute("role", "listitem");
      element.tabIndex = -1;
      this._refreshRowDimensions(element);
      return element;
    }
    _refreshRowsDimensions() {
      if (this._renderService.dimensions.css.cell.height) {
        Object.assign(this._accessibilityContainer.style, {
          width: `${this._renderService.dimensions.css.canvas.width}px`,
          fontSize: `${this._terminal.options.fontSize}px`,
        });
        if (this._rowElements.length !== this._terminal.rows) {
          this._handleResize(this._terminal.rows);
        }
        for (let a = 0; a < this._terminal.rows; a++) {
          this._refreshRowDimensions(this._rowElements[a]);
          this._alignRowWidth(this._rowElements[a]);
        }
      }
    }
    _refreshRowDimensions(element) {
      element.style.height = `${this._renderService.dimensions.css.cell.height}px`;
    }
    _alignRowWidth(element) {
      element.style.transform = "";
      var width = element.getBoundingClientRect().width,
        cols = this._rowColumns.get(element)?.slice(-1)?.[0];
      if (cols) {
        element.style.transform = `scaleX(${(cols * this._renderService.dimensions.css.cell.width) / width})`;
      }
    }
  };
  Ha(
    [La(1, IInstantiationService), La(2, ICoreBrowserService), La(3, IRenderService)],
    AccessibilityManager
  );
  PASTE_CONTROL_CHARS_REGEX = /\x9b20[01]~|[\x00-\x08\x0b\x0c\x0e-\x1a\x1c-\x1f\x7f-\x9f]/g;
  Linkifier2 = class extends Disposable2 {
    get currentLink() {
      return this._currentLink;
    }
    constructor(
      _element,
      JSC$13285__mouseService,
      _renderService,
      _bufferService,
      JSC$13285__linkProviderService
    ) {
      super();
      this._element = _element;
      this.JSC$13285__mouseService = JSC$13285__mouseService;
      this._renderService = _renderService;
      this._bufferService = _bufferService;
      this.JSC$13285__linkProviderService = JSC$13285__linkProviderService;
      this._linkCacheDisposables = [];
      this._isMouseOut = true;
      this._wasResized = false;
      this._activeLine = -1;
      this._onShowLinkUnderline = this._register(new Emitter2());
      this.onShowLinkUnderline = this._onShowLinkUnderline.event;
      this._onHideLinkUnderline = this._register(new Emitter2());
      this.onHideLinkUnderline = this._onHideLinkUnderline.event;
      this._register(
        toDisposable(() => {
          dispose2(this._linkCacheDisposables);
          this._linkCacheDisposables.length = 0;
          this._lastMouseEvent = undefined;
          this._activeProviderReplies?.clear();
        })
      );
      this._register(
        this._bufferService.onResize(() => {
          this._clearCurrentLink();
          this._wasResized = true;
        })
      );
      this._register(
        addDisposableListener(this._element, "mouseleave", () => {
          this._isMouseOut = true;
          this._clearCurrentLink();
        })
      );
      this._register(
        addDisposableListener(
          this._element,
          "mousemove",
          this.JSC$13285__handleMouseMove.bind(this)
        )
      );
      this._register(
        addDisposableListener(this._element, "mousedown", this._handleMouseDown.bind(this))
      );
      this._register(
        addDisposableListener(this._element, "mouseup", this.JSC$13285__handleMouseUp.bind(this))
      );
    }
    JSC$13285__handleMouseMove(_lastMouseEvent) {
      this._lastMouseEvent = _lastMouseEvent;
      var _lastBufferCell = this._positionFromMouseEvent(
        _lastMouseEvent,
        this._element,
        this.JSC$13285__mouseService
      );
      if (_lastBufferCell) {
        this._isMouseOut = false;
        _lastMouseEvent = _lastMouseEvent.composedPath();
        for (let c = 0; c < _lastMouseEvent.length; c++) {
          let element = _lastMouseEvent[c];
          if (element.classList.contains("xterm")) break;
          if (element.classList.contains("xterm-hover")) return;
        }
        if (!(
          this._lastBufferCell &&
          _lastBufferCell.x === this._lastBufferCell.x &&
          _lastBufferCell.y === this._lastBufferCell.y
        )) {
          this._handleHover(_lastBufferCell);
          this._lastBufferCell = _lastBufferCell;
        }
      }
    }
    _handleHover(position) {
      if (this._activeLine !== position.y || this._wasResized) {
        this._clearCurrentLink();
        this._askForLink(position, false);
        this._wasResized = false;
      } else {
        if (!(this._currentLink && this._linkAtPosition(this._currentLink.link, position))) {
          this._clearCurrentLink();
          this._askForLink(position, true);
        }
      }
    }
    _askForLink(position, useCache) {
      if (!(this._activeProviderReplies && useCache)) {
        this._activeProviderReplies?.forEach((_activeProviderReply) => {
          _activeProviderReply?.forEach((item) => {
            if (item.link.dispose) {
              item.link.dispose();
            }
          });
        });
        this._activeProviderReplies = new Map();
        this._activeLine = position.y;
      }
      var linkFound = false;
      for (let [d, provider] of this.JSC$13285__linkProviderService.linkProviders.entries()) {
        let providerIndex = d,
          linkProvider = provider;
        if (useCache) {
          if (this._activeProviderReplies?.get(providerIndex)) {
            linkFound = this._checkLinkProviderResult(providerIndex, position, linkFound);
          }
        } else {
          linkProvider.provideLinks(position.y, (links) => {
            if (!this._isMouseOut) {
              links = links?.map((link) => ({
                link: link,
              }));
              this._activeProviderReplies?.set(providerIndex, links);
              linkFound = this._checkLinkProviderResult(providerIndex, position, linkFound);
              if (
                this._activeProviderReplies?.size ===
                this.JSC$13285__linkProviderService.linkProviders.length
              ) {
                this._removeIntersectingLinks(position.y, this._activeProviderReplies);
              }
            }
          });
        }
      }
    }
    _removeIntersectingLinks(a, replies) {
      var set = new Set();
      for (let g = 0; g < replies.size; g++) {
        let providerLinks = replies.get(g);
        if (providerLinks)
          for (let k = 0; k < providerLinks.length; k++) {
            var linkItem = providerLinks[k],
              f = linkItem.link.range.start.y < a ? 0 : linkItem.link.range.start.x;
            for (
              linkItem =
                linkItem.link.range.end.y > a
                  ? this._bufferService.cols
                  : linkItem.link.range.end.x;
              f <= linkItem;
              f++
            ) {
              if (set.has(f)) {
                providerLinks.splice(k--, 1);
                break;
              }
              set.add(f);
            }
          }
      }
    }
    _checkLinkProviderResult(providerIndex, position, linkFound) {
      if (!this._activeProviderReplies) return linkFound;
      var links = this._activeProviderReplies.get(providerIndex),
        hasHigherPriority = false;
      for (let g = 0; g < providerIndex; g++)
        if (!this._activeProviderReplies.has(g) || this._activeProviderReplies.get(g))
          hasHigherPriority = true;
      if (
        !hasHigherPriority &&
        links &&
        (providerIndex = links.find((item) => this._linkAtPosition(item.link, position)))
      ) {
        linkFound = true;
        this._handleNewLink(providerIndex);
      }
      if (
        this._activeProviderReplies.size ===
          this.JSC$13285__linkProviderService.linkProviders.length &&
        !linkFound
      )
        for (providerIndex = 0; providerIndex < this._activeProviderReplies.size; providerIndex++)
          if (
            (links = this._activeProviderReplies
              .get(providerIndex)
              ?.find((item) => this._linkAtPosition(item.link, position)))
          ) {
            linkFound = true;
            this._handleNewLink(links);
            break;
          }
      return linkFound;
    }
    _handleMouseDown() {
      this._mouseDownLink = this._currentLink;
    }
    JSC$13285__handleMouseUp(event) {
      if (this._currentLink) {
        var position = this._positionFromMouseEvent(
          event,
          this._element,
          this.JSC$13285__mouseService
        );
        if (position) {
          var isSameLink;
          if ((isSameLink = this._mouseDownLink)) {
            isSameLink = this._mouseDownLink.link;
            var link = this._currentLink.link;
            isSameLink =
              isSameLink.text === link.text &&
              isSameLink.range.start.x === link.range.start.x &&
              isSameLink.range.start.y === link.range.start.y &&
              isSameLink.range.end.x === link.range.end.x &&
              isSameLink.range.end.y === link.range.end.y;
          }
          if (isSameLink && this._linkAtPosition(this._currentLink.link, position)) {
            this._currentLink.link.activate(event, this._currentLink.link.text);
          }
        }
      }
    }
    _clearCurrentLink(startLine, endLine) {
      if (
        this._currentLink &&
        this._lastMouseEvent &&
        (!startLine ||
          !endLine ||
          (this._currentLink.link.range.start.y >= startLine &&
            this._currentLink.link.range.end.y <= endLine))
      ) {
        this._linkLeave(this._element, this._currentLink.link, this._lastMouseEvent);
        this._currentLink = undefined;
        dispose2(this._linkCacheDisposables);
        this._linkCacheDisposables.length = 0;
      }
    }
    _handleNewLink(_currentLink) {
      if (this._lastMouseEvent) {
        var position = this._positionFromMouseEvent(
          this._lastMouseEvent,
          this._element,
          this.JSC$13285__mouseService
        );
        if (position && this._linkAtPosition(_currentLink.link, position)) {
          this._currentLink = _currentLink;
          this._currentLink.state = {
            decorations: {
              underline:
                _currentLink.link.decorations === undefined
                  ? true
                  : _currentLink.link.decorations.underline,
              pointerCursor:
                _currentLink.link.decorations === undefined
                  ? true
                  : _currentLink.link.decorations.pointerCursor,
            },
            isHovered: true,
          };
          this._linkHover(this._element, _currentLink.link, this._lastMouseEvent);
          _currentLink.link.decorations = {};
          Object.defineProperties(_currentLink.link.decorations, {
            pointerCursor: {
              get: () => this._currentLink?.state?.decorations.pointerCursor,
              set: (pointerCursor) => {
                if (
                  this._currentLink?.state &&
                  this._currentLink.state.decorations.pointerCursor !== pointerCursor
                ) {
                  this._currentLink.state.decorations.pointerCursor = pointerCursor;
                  if (this._currentLink.state.isHovered) {
                    this._element.classList.toggle("xterm-cursor-pointer", pointerCursor);
                  }
                }
              },
            },
            underline: {
              get: () => this._currentLink?.state?.decorations.underline,
              set: (underline) => {
                if (
                  this._currentLink?.state &&
                  this._currentLink?.state?.decorations.underline !== underline
                ) {
                  this._currentLink.state.decorations.underline = underline;
                  if (this._currentLink.state.isHovered) {
                    this._fireUnderlineEvent(_currentLink.link, underline);
                  }
                }
              },
            },
          });
          this._linkCacheDisposables.push(
            this._renderService.onRenderedViewportChange((range) => {
              if (this._currentLink) {
                var startLine =
                  range.start === 0 ? 0 : range.start + 1 + this._bufferService.buffer.ydisp;
                range = this._bufferService.buffer.ydisp + 1 + range.end;
                if (
                  this._currentLink.link.range.start.y >= startLine &&
                  this._currentLink.link.range.end.y <= range
                ) {
                  this._clearCurrentLink(startLine, range);
                  if (
                    this._lastMouseEvent &&
                    (startLine = this._positionFromMouseEvent(
                      this._lastMouseEvent,
                      this._element,
                      this.JSC$13285__mouseService
                    ))
                  ) {
                    this._askForLink(startLine, false);
                  }
                }
              }
            })
          );
        }
      }
    }
    _linkHover(element, link, event) {
      if (this._currentLink?.state) {
        this._currentLink.state.isHovered = true;
        if (this._currentLink.state.decorations.underline) {
          this._fireUnderlineEvent(link, true);
        }
        if (this._currentLink.state.decorations.pointerCursor) {
          element.classList.add("xterm-cursor-pointer");
        }
      }
      if (link.hover) {
        link.hover(event, link.text);
      }
    }
    _fireUnderlineEvent(link, show) {
      link = link.range;
      var ydisp = this._bufferService.buffer.ydisp;
      (show ? this._onShowLinkUnderline : this._onHideLinkUnderline).fire(
        this._createLinkUnderlineEvent(
          link.start.x - 1,
          link.start.y - ydisp - 1,
          link.end.x,
          link.end.y - ydisp - 1,
          undefined
        )
      );
    }
    _linkLeave(element, link, event) {
      if (this._currentLink?.state) {
        this._currentLink.state.isHovered = false;
        if (this._currentLink.state.decorations.underline) {
          this._fireUnderlineEvent(link, false);
        }
        if (this._currentLink.state.decorations.pointerCursor) {
          element.classList.remove("xterm-cursor-pointer");
        }
      }
      if (link.leave) {
        link.leave(event, link.text);
      }
    }
    _linkAtPosition(link, position) {
      var end = link.range.end.y * this._bufferService.cols + link.range.end.x;
      position = position.y * this._bufferService.cols + position.x;
      return (
        link.range.start.y * this._bufferService.cols + link.range.start.x <= position &&
        position <= end
      );
    }
    _positionFromMouseEvent(event, element, mouseService) {
      if (
        (event = mouseService.getCoords(
          event,
          element,
          this._bufferService.cols,
          this._bufferService.rows
        ))
      )
        return {
          x: event[0],
          y: event[1] + this._bufferService.buffer.ydisp,
        };
    }
    _createLinkUnderlineEvent(x1, y1, x2, y2, fg) {
      return {
        x1: x1,
        y1: y1,
        x2: x2,
        y2: y2,
        cols: this._bufferService.cols,
        fg: fg,
      };
    }
  };
  Ha(
    [
      La(1, IMouseService),
      La(2, IRenderService),
      La(3, IBufferService),
      La(4, ILinkProviderService),
    ],
    Linkifier2
  );
  AttributeData = class {
    constructor() {
      this.bg = this.fg = 0;
      this.extended = new ExtendedAttrs();
    }
    clone() {
      var attributeData = new AttributeData();
      attributeData.fg = this.fg;
      attributeData.bg = this.bg;
      attributeData.extended = this.extended.clone();
      return attributeData;
    }
    isInverse() {
      return this.fg & 67108864;
    }
    isBold() {
      return this.fg & 134217728;
    }
    isUnderline() {
      return this.hasExtendedAttrs() && this.extended.underlineStyle !== 0
        ? 1
        : this.fg & 268435456;
    }
    isBlink() {
      return this.fg & 536870912;
    }
    isInvisible() {
      return this.fg & 1073741824;
    }
    isItalic() {
      return this.bg & 67108864;
    }
    isDim() {
      return this.bg & 134217728;
    }
    isStrikethrough() {
      return this.fg & 2147483648;
    }
    isProtected() {
      return this.bg & 536870912;
    }
    isOverline() {
      return this.bg & 1073741824;
    }
    getFgColorMode() {
      return this.fg & 50331648;
    }
    getBgColorMode() {
      return this.bg & 50331648;
    }
    isFgRGB() {
      return (this.fg & 50331648) === 50331648;
    }
    isBgRGB() {
      return (this.bg & 50331648) === 50331648;
    }
    isFgPalette() {
      return (this.fg & 50331648) === 16777216 || (this.fg & 50331648) === 33554432;
    }
    isBgPalette() {
      return (this.bg & 50331648) === 16777216 || (this.bg & 50331648) === 33554432;
    }
    isFgDefault() {
      return (this.fg & 50331648) === 0;
    }
    isBgDefault() {
      return (this.bg & 50331648) === 0;
    }
    isAttributeDefault() {
      return this.fg === 0 && this.bg === 0;
    }
    getFgColor() {
      switch (this.fg & 50331648) {
        case 16777216:
        case 33554432:
          return this.fg & 255;
        case 50331648:
          return this.fg & 16777215;
        default:
          return -1;
      }
    }
    getBgColor() {
      switch (this.bg & 50331648) {
        case 16777216:
        case 33554432:
          return this.bg & 255;
        case 50331648:
          return this.bg & 16777215;
        default:
          return -1;
      }
    }
    hasExtendedAttrs() {
      return this.bg & 268435456;
    }
    updateExtended() {
      if (this.extended.isEmpty()) {
        this.bg &= -268435457;
      } else {
        this.bg |= 268435456;
      }
    }
    getUnderlineColor() {
      if (this.bg & 268435456 && ~this.extended.underlineColor)
        switch (this.extended.underlineColor & 50331648) {
          case 16777216:
          case 33554432:
            return this.extended.underlineColor & 255;
          case 50331648:
            return this.extended.underlineColor & 16777215;
        }
      return this.getFgColor();
    }
    getUnderlineColorMode() {
      return this.bg & 268435456 && ~this.extended.underlineColor
        ? this.extended.underlineColor & 50331648
        : this.getFgColorMode();
    }
    isUnderlineColorRGB() {
      return this.bg & 268435456 && ~this.extended.underlineColor
        ? (this.extended.underlineColor & 50331648) === 50331648
        : this.isFgRGB();
    }
    isUnderlineColorPalette() {
      return this.bg & 268435456 && ~this.extended.underlineColor
        ? (this.extended.underlineColor & 50331648) === 16777216 ||
            (this.extended.underlineColor & 50331648) === 33554432
        : this.isFgPalette();
    }
    isUnderlineColorDefault() {
      return this.bg & 268435456 && ~this.extended.underlineColor
        ? (this.extended.underlineColor & 50331648) === 0
        : this.isFgDefault();
    }
    getUnderlineStyle() {
      return this.fg & 268435456 ? (this.bg & 268435456 ? this.extended.underlineStyle : 1) : 0;
    }
    getUnderlineVariantOffset() {
      return this.extended.underlineVariantOffset;
    }
  };
  ExtendedAttrs = class {
    get ext() {
      return this._urlId ? (this._ext & -469762049) | (this.underlineStyle << 26) : this._ext;
    }
    set ext(_ext) {
      this._ext = _ext;
    }
    get underlineStyle() {
      return this._urlId ? 5 : (this._ext & 469762048) >> 26;
    }
    set underlineStyle(value) {
      this._ext &= -469762049;
      this._ext |= (value << 26) & 469762048;
    }
    get underlineColor() {
      return this._ext & 67108863;
    }
    set underlineColor(value) {
      this._ext &= -67108864;
      this._ext |= value & 67108863;
    }
    get urlId() {
      return this._urlId;
    }
    set urlId(_urlId) {
      this._urlId = _urlId;
    }
    get underlineVariantOffset() {
      var offset = (this._ext & 3758096384) >> 29;
      return offset < 0 ? offset ^ 4294967288 : offset;
    }
    set underlineVariantOffset(value) {
      this._ext &= 536870911;
      this._ext |= (value << 29) & 3758096384;
    }
    constructor(_ext = 0, _urlId = 0) {
      this._ext = _ext;
      this._urlId = _urlId;
    }
    clone() {
      return new ExtendedAttrs(this._ext, this._urlId);
    }
    isEmpty() {
      return this.underlineStyle === 0 && this._urlId === 0;
    }
  };
  StringToUtf32 = class {
    constructor() {
      this._interim = 0;
    }
    clear() {
      this._interim = 0;
    }
    decode(input, target) {
      var length = input.length;
      if (!length) return 0;
      var targetIndex = 0,
        f = 0;
      if (this._interim) {
        var _interim = input.charCodeAt(f++);
        if (56320 <= _interim && _interim <= 57343) {
          target[targetIndex++] = (this._interim - 55296) * 1024 + _interim - 56320 + 65536;
        } else {
          target[targetIndex++] = this._interim;
          target[targetIndex++] = _interim;
        }
        this._interim = 0;
      }
      for (; f < length; ++f) {
        _interim = input.charCodeAt(f);
        if (55296 <= _interim && _interim <= 56319) {
          if (++f >= length) {
            this._interim = _interim;
            break;
          }
          let lowSurrogate = input.charCodeAt(f);
          if (56320 <= lowSurrogate && lowSurrogate <= 57343) {
            target[targetIndex++] = (_interim - 55296) * 1024 + lowSurrogate - 56320 + 65536;
          } else {
            target[targetIndex++] = _interim;
            target[targetIndex++] = lowSurrogate;
          }
        } else if (_interim !== 65279) target[targetIndex++] = _interim;
      }
      return targetIndex;
    }
  };
  Utf8ToUtf32 = class {
    constructor() {
      this.interim = new Uint8Array(3);
    }
    clear() {
      this.interim.fill(0);
    }
    decode(input, target) {
      var length = input.length;
      if (!length) return 0;
      var targetIndex = 0,
        byte1,
        byte2,
        byte3,
        byte4;
      var codepoint = 0;
      if (this.interim[0]) {
        var unrollLimit = false,
          n = this.interim[0];
        n &= (n & 224) === 192 ? 31 : (n & 240) === 224 ? 15 : 7;
        let interimIndex = 0,
          interimByte;
        for (; (interimByte = this.interim[++interimIndex] & 63) && interimIndex < 4;) {
          n <<= 6;
          n |= interimByte;
        }
        let byteCount =
            (this.interim[0] & 224) === 192 ? 2 : (this.interim[0] & 240) === 224 ? 3 : 4,
          remainingBytes = byteCount - interimIndex;
        for (; codepoint < remainingBytes;) {
          if (codepoint >= length) return 0;
          interimByte = input[codepoint++];
          if ((interimByte & 192) !== 128) {
            codepoint--;
            unrollLimit = true;
            break;
          } else {
            this.interim[interimIndex++] = interimByte;
            n <<= 6;
            n |= interimByte & 63;
          }
        }
        if (!unrollLimit) {
          if (byteCount === 2) {
            if (n < 128) {
              codepoint--;
            } else {
              target[targetIndex++] = n;
            }
          } else {
            if (byteCount === 3) {
              if (!(n < 2048 || (n >= 55296 && n <= 57343) || n === 65279)) {
                target[targetIndex++] = n;
              }
            } else {
              if (!(n < 65536 || n > 1114111)) {
                target[targetIndex++] = n;
              }
            }
          }
        }
        this.interim.fill(0);
      }
      unrollLimit = length - 4;
      for (n = codepoint; n < length;) {
        for (
          ;
          !(
            !(n < unrollLimit) ||
            (byte1 = input[n]) & 128 ||
            (byte2 = input[n + 1]) & 128 ||
            (byte3 = input[n + 2]) & 128 ||
            (byte4 = input[n + 3]) & 128
          );
        ) {
          target[targetIndex++] = byte1;
          target[targetIndex++] = byte2;
          target[targetIndex++] = byte3;
          target[targetIndex++] = byte4;
          n += 4;
        }
        byte1 = input[n++];
        if (byte1 < 128) target[targetIndex++] = byte1;
        else if ((byte1 & 224) === 192) {
          if (n >= length) {
            this.interim[0] = byte1;
            break;
          }
          byte2 = input[n++];
          if ((byte2 & 192) !== 128) {
            n--;
          } else {
            codepoint = ((byte1 & 31) << 6) | (byte2 & 63);
            if (codepoint < 128) {
              n--;
            } else {
              target[targetIndex++] = codepoint;
            }
          }
        } else if ((byte1 & 240) === 224) {
          if (n >= length) {
            this.interim[0] = byte1;
            break;
          }
          byte2 = input[n++];
          if ((byte2 & 192) !== 128) n--;
          else {
            if (n >= length) {
              this.interim[0] = byte1;
              this.interim[1] = byte2;
              break;
            }
            byte3 = input[n++];
            if ((byte3 & 192) !== 128) {
              n--;
            } else {
              codepoint = ((byte1 & 15) << 12) | ((byte2 & 63) << 6) | (byte3 & 63);
              if (!(
                codepoint < 2048 ||
                (codepoint >= 55296 && codepoint <= 57343) ||
                codepoint === 65279
              )) {
                target[targetIndex++] = codepoint;
              }
            }
          }
        } else if ((byte1 & 248) === 240) {
          if (n >= length) {
            this.interim[0] = byte1;
            break;
          }
          byte2 = input[n++];
          if ((byte2 & 192) !== 128) n--;
          else {
            if (n >= length) {
              this.interim[0] = byte1;
              this.interim[1] = byte2;
              break;
            }
            byte3 = input[n++];
            if ((byte3 & 192) !== 128) n--;
            else {
              if (n >= length) {
                this.interim[0] = byte1;
                this.interim[1] = byte2;
                this.interim[2] = byte3;
                break;
              }
              byte4 = input[n++];
              if ((byte4 & 192) !== 128) {
                n--;
              } else {
                codepoint =
                  ((byte1 & 7) << 18) | ((byte2 & 63) << 12) | ((byte3 & 63) << 6) | (byte4 & 63);
                if (!(codepoint < 65536 || codepoint > 1114111)) {
                  target[targetIndex++] = codepoint;
                }
              }
            }
          }
        }
      }
      return targetIndex;
    }
  };
  CellData = class extends AttributeData {
    constructor() {
      super(...arguments);
      this.bg = this.fg = this.content = 0;
      this.extended = new ExtendedAttrs();
      this.combinedData = "";
    }
    isCombined() {
      return this.content & 2097152;
    }
    getWidth() {
      return this.content >> 22;
    }
    getChars() {
      return this.content & 2097152
        ? this.combinedData
        : this.content & 2097151
          ? stringFromCodePoint(this.content & 2097151)
          : "";
    }
    getCode() {
      return this.isCombined()
        ? this.combinedData.charCodeAt(this.combinedData.length - 1)
        : this.content & 2097151;
    }
    setFromCharData(charData) {
      this.fg = charData[0];
      this.bg = 0;
      var isCombined = false;
      if (charData[1].length > 2) isCombined = true;
      else if (charData[1].length === 2) {
        let highSurrogate = charData[1].charCodeAt(0);
        if (55296 <= highSurrogate && highSurrogate <= 56319) {
          let lowSurrogate = charData[1].charCodeAt(1);
          if (56320 <= lowSurrogate && lowSurrogate <= 57343) {
            this.content =
              ((highSurrogate - 55296) * 1024 + lowSurrogate - 56320 + 65536) | (charData[2] << 22);
          } else {
            isCombined = true;
          }
        } else isCombined = true;
      } else this.content = charData[1].charCodeAt(0) | (charData[2] << 22);
      if (isCombined) {
        this.combinedData = charData[1];
        this.content = 2097152 | (charData[2] << 22);
      }
    }
    getAsCharData() {
      return [this.fg, this.getChars(), this.getWidth(), this.getCode()];
    }
  };
  OscLinkProvider = class {
    constructor(_bufferService, _optionsService, JSC$13305__oscLinkService) {
      this._bufferService = _bufferService;
      this._optionsService = _optionsService;
      this.JSC$13305__oscLinkService = JSC$13305__oscLinkService;
    }
    provideLinks(a, callback) {
      var line = this._bufferService.buffer.lines.get(a - 1);
      if (line) {
        var links = [],
          linkHandler = this._optionsService.rawOptions.linkHandler,
          cellData = new CellData(),
          trimmedLength = line.getTrimmedLength(),
          text = -1,
          startX = -1,
          isLinkEnd = false;
        for (let n = 0; n < trimmedLength; n++)
          if (startX !== -1 || line.hasContent(n)) {
            line.loadCell(n, cellData);
            if (cellData.hasExtendedAttrs() && cellData.extended.urlId) {
              if (startX === -1) {
                startX = n;
                text = cellData.extended.urlId;
                continue;
              } else isLinkEnd = cellData.extended.urlId !== text;
            } else if (startX !== -1) isLinkEnd = true;
            if (isLinkEnd || (startX !== -1 && n === trimmedLength - 1)) {
              if ((text = this.JSC$13305__oscLinkService.getLinkData(text)?.uri)) {
                let range = {
                  start: {
                    x: startX + 1,
                    y: a,
                  },
                  end: {
                    x: n + (isLinkEnd || n !== trimmedLength - 1 ? 0 : 1),
                    y: a,
                  },
                };
                startX = false;
                if (!linkHandler?.allowNonHttpProtocols)
                  try {
                    let parsedUrl = new URL(text);
                    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
                      startX = true;
                    }
                  } catch (error) {
                    startX = true;
                  }
                if (!startX) {
                  links.push({
                    text: text,
                    range: range,
                    activate: (event, uri) => {
                      if (linkHandler) {
                        event = linkHandler.activate(event, uri, range);
                      } else {
                        if (
                          confirm(
                            `Do you want to navigate to ${uri}?\n\nWARNING: This link could potentially be dangerous`
                          )
                        ) {
                          windowOpen(window, trySanitizeUrl(uri), "noopener");
                        }
                        event = undefined;
                      }
                      return event;
                    },
                    hover: (event, uri) => linkHandler?.hover?.(event, uri, range),
                    leave: (event, uri) => linkHandler?.leave?.(event, uri, range),
                  });
                }
              }
              isLinkEnd = false;
              if (cellData.hasExtendedAttrs() && cellData.extended.urlId) {
                startX = n;
                text = cellData.extended.urlId;
              } else {
                text = startX = -1;
              }
            }
          }
        callback(links);
      } else callback(undefined);
    }
  };
  Ha([La(0, IBufferService), La(1, IOptionsService), La(2, IOscLinkService)], OscLinkProvider);
  FastDomNode = class {
    constructor(domNode) {
      this.domNode = domNode;
      this._backgroundColor =
        this.JSC$13308__color =
        this._position =
        this._display =
        this._className =
        this._letterSpacing =
        this._lineHeight =
        this._textDecoration =
        this._fontVariationSettings =
        this._fontFeatureSettings =
        this._fontStyle =
        this._fontWeight =
        this._fontFamily =
        this._paddingRight =
        this._paddingBottom =
        this._paddingLeft =
        this._paddingTop =
        this._right =
        this._bottom =
        this._left =
        this._top =
        this._height =
        this._width =
        this._maxWidth =
          "";
      this._layerHint = false;
      this._contain = "none";
      this._boxShadow = "";
    }
    setClassName(_className) {
      if (this._className !== _className) {
        this._className = _className;
        this.domNode.className = this._className;
      }
    }
    setPosition(_position) {
      if (this._position !== _position) {
        this._position = _position;
        this.domNode.style.position = this._position;
      }
    }
    setColor(JSC$13308__color) {
      if (this.JSC$13308__color !== JSC$13308__color) {
        this.JSC$13308__color = JSC$13308__color;
        this.domNode.style.color = this.JSC$13308__color;
      }
    }
    setAttribute(name, value) {
      setElementAttribute(this.domNode, name, value);
    }
    removeAttribute(name) {
      this.domNode.removeAttribute(name);
    }
    appendChild(child) {
      this.domNode.appendChild(child.domNode);
    }
    removeChild(child) {
      this.domNode.removeChild(child.domNode);
    }
  };
  GlobalPointerMoveMonitor = class {
    constructor() {
      this._hooks = new DisposableStore2();
      this._onStopCallback = this._pointerMoveCallback = null;
    }
    dispose() {
      stopMonitoring(this, false);
      this._hooks.dispose();
    }
  };
  TouchEventType = EventType ||= {};
  TouchEventType.Tap = "-xterm-gesturetap";
  TouchEventType.Change = "-xterm-gesturechange";
  TouchEventType.Start = "-xterm-gesturestart";
  TouchEventType.End = "-xterm-gesturesend";
  TouchEventType.Contextmenu = "-xterm-gesturecontextmenu";
  Widget = class extends Disposable2 {
    onclick(domNode, listener) {
      this._register(
        addDisposableListener(domNode, "click", (event) =>
          listener(new StandardMouseEvent(getWindow2(domNode), event))
        )
      );
    }
    onmousedown(domNode, listener) {
      this._register(
        addDisposableListener(domNode, "mousedown", (event) =>
          listener(new StandardMouseEvent(getWindow2(domNode), event))
        )
      );
    }
    onmouseover(domNode, listener) {
      this._register(
        addDisposableListener(domNode, "mouseover", (event) =>
          listener(new StandardMouseEvent(getWindow2(domNode), event))
        )
      );
    }
    onmouseleave(domNode, listener) {
      this._register(
        addDisposableListener(domNode, "mouseleave", (event) =>
          listener(new StandardMouseEvent(getWindow2(domNode), event))
        )
      );
    }
    onkeydown(domNode, listener) {
      this._register(
        addDisposableListener(domNode, "keydown", (event) =>
          listener(new StandardKeyboardEvent(event))
        )
      );
    }
    onkeyup(domNode, listener) {
      this._register(
        addDisposableListener(domNode, "keyup", (event) =>
          listener(new StandardKeyboardEvent(event))
        )
      );
    }
    oninput(domNode, listener) {
      this._register(addDisposableListener(domNode, "input", listener));
    }
    onblur(domNode, listener) {
      this._register(addDisposableListener(domNode, "blur", listener));
    }
    onfocus(domNode, listener) {
      this._register(addDisposableListener(domNode, "focus", listener));
    }
    onchange(domNode, listener) {
      this._register(addDisposableListener(domNode, "change", listener));
    }
  };
  ScrollbarArrow = class extends Widget {
    constructor(options) {
      super();
      this._onActivate = options.onActivate;
      this.bgDomNode = document.createElement("div");
      this.bgDomNode.className = "arrow-background";
      this.bgDomNode.style.position = "absolute";
      this.bgDomNode.style.width = options.bgWidth + "px";
      this.bgDomNode.style.height = options.bgHeight + "px";
      if (typeof options.top !== "undefined") {
        this.bgDomNode.style.top = "0px";
      }
      if (typeof options.left !== "undefined") {
        this.bgDomNode.style.left = "0px";
      }
      if (typeof options.bottom !== "undefined") {
        this.bgDomNode.style.bottom = "0px";
      }
      if (typeof options.right !== "undefined") {
        this.bgDomNode.style.right = "0px";
      }
      this.domNode = document.createElement("div");
      this.domNode.className = options.className;
      this.domNode.style.position = "absolute";
      this.domNode.style.width = "11px";
      this.domNode.style.height = "11px";
      if (typeof options.top !== "undefined") {
        this.domNode.style.top = options.top + "px";
      }
      if (typeof options.left !== "undefined") {
        this.domNode.style.left = options.left + "px";
      }
      if (typeof options.bottom !== "undefined") {
        this.domNode.style.bottom = options.bottom + "px";
      }
      if (typeof options.right !== "undefined") {
        this.domNode.style.right = options.right + "px";
      }
      this.JSC$13318__pointerMoveMonitor = this._register(new GlobalPointerMoveMonitor());
      this._register(
        addDisposablePointerDownListener(this.bgDomNode, (event) => this._arrowPointerDown(event))
      );
      this._register(
        addDisposablePointerDownListener(this.domNode, (event) => this._arrowPointerDown(event))
      );
      this._pointerdownRepeatTimer = this._register(new WindowIntervalTimer());
      this._pointerdownScheduleRepeatTimer = this._register(new TimeoutTimer());
    }
    _arrowPointerDown(event) {
      if (event.target && event.target instanceof Element) {
        this._onActivate();
        this._pointerdownRepeatTimer.cancel();
        cancelAndSetTimeout(
          this._pointerdownScheduleRepeatTimer,
          () => {
            this._pointerdownRepeatTimer.JSC$13246_cancelAndSet(
              () => this._onActivate(),
              1e3 / 24,
              getWindow2(event)
            );
          },
          200
        );
        startMonitoring(
          this.JSC$13318__pointerMoveMonitor,
          event.target,
          event.pointerId,
          event.buttons,
          () => {},
          () => {
            this._pointerdownRepeatTimer.cancel();
            this._pointerdownScheduleRepeatTimer.cancel();
          }
        );
        event.preventDefault();
      }
    }
  };
  ScrollbarVisibilityController = class extends Disposable2 {
    constructor(JSC$13321__visibility, _visibleClassName, _invisibleClassName) {
      super();
      this.JSC$13321__visibility = JSC$13321__visibility;
      this._visibleClassName = _visibleClassName;
      this._invisibleClassName = _invisibleClassName;
      this.JSC$13321__domNode = null;
      this._shouldBeVisible = this._rawShouldBeVisible = this._isNeeded = this._isVisible = false;
      this._revealTimer = this._register(new TimeoutTimer());
    }
    _applyVisibilitySetting() {
      return this.JSC$13321__visibility === 2
        ? false
        : this.JSC$13321__visibility === 3
          ? true
          : this._rawShouldBeVisible;
    }
    _updateShouldBeVisible() {
      var _shouldBeVisible = this._applyVisibilitySetting();
      if (this._shouldBeVisible !== _shouldBeVisible) {
        this._shouldBeVisible = _shouldBeVisible;
        updateScrollbarVisibility(this);
      }
    }
  };
  AbstractScrollbar = class extends Widget {
    constructor(options) {
      super();
      this._lazyRender = options.lazyRender;
      this._host = options.host;
      this.JSC$13327__scrollable = options.scrollable;
      this._scrollByPage = options.scrollByPage;
      this._scrollbarState = options.scrollbarState;
      this._visibilityController = this._register(
        new ScrollbarVisibilityController(
          options.visibility,
          "visible scrollbar " + options.extraScrollbarClassName,
          "invisible scrollbar " + options.extraScrollbarClassName
        )
      );
      setIsNeeded(this._visibilityController, this._scrollbarState._computedIsNeeded);
      this.JSC$13327__pointerMoveMonitor = this._register(new GlobalPointerMoveMonitor());
      this.JSC$13327__shouldRender = true;
      this.domNode = createDivFastDomNode();
      this.domNode.setAttribute("role", "presentation");
      this.domNode.setAttribute("aria-hidden", "true");
      setScrollbarVisibilityDomNode(this._visibilityController, this.domNode);
      this.domNode.setPosition("absolute");
      this._register(
        addDisposableListener(this.domNode.domNode, "pointerdown", (event) =>
          this._domNodePointerDown(event)
        )
      );
    }
    _createArrow(options) {
      options = this._register(new ScrollbarArrow(options));
      this.domNode.domNode.appendChild(options.bgDomNode);
      this.domNode.domNode.appendChild(options.domNode);
    }
    _createSlider(top, left, width, height) {
      this.slider = createDivFastDomNode();
      this.slider.setClassName("slider");
      this.slider.setPosition("absolute");
      setFastDomNodeTop(this.slider, top);
      setFastDomNodeLeft(this.slider, left);
      if (typeof width === "number") {
        setFastDomNodeWidth(this.slider, width);
      }
      if (typeof height === "number") {
        setFastDomNodeHeight(this.slider, height);
      }
      setFastDomNodeLayerHinting(this.slider);
      setFastDomNodeContain(this.slider);
      this.domNode.domNode.appendChild(this.slider.domNode);
      this._register(
        addDisposableListener(this.slider.domNode, "pointerdown", (event) => {
          if (event.button === 0) {
            event.preventDefault();
            this._sliderPointerDown(event);
          }
        })
      );
      this.onclick(this.slider.domNode, (event) => {
        if (event.leftButton) {
          event.stopPropagation();
        }
      });
    }
    _onElementSize(_visibleSize) {
      var scrollbarState = this._scrollbarState;
      _visibleSize = Math.round(_visibleSize);
      if (scrollbarState._visibleSize !== _visibleSize) {
        scrollbarState._visibleSize = _visibleSize;
        scrollbarState._refreshComputedValues();
        scrollbarState = true;
      } else {
        scrollbarState = false;
      }
      if (scrollbarState) {
        setIsNeeded(this._visibilityController, this._scrollbarState._computedIsNeeded);
        this.JSC$13327__shouldRender = true;
        if (!this._lazyRender) {
          this.render();
        }
      }
      return this.JSC$13327__shouldRender;
    }
    _onElementScrollSize(_scrollSize) {
      var scrollbarState = this._scrollbarState;
      _scrollSize = Math.round(_scrollSize);
      if (scrollbarState._scrollSize !== _scrollSize) {
        scrollbarState._scrollSize = _scrollSize;
        scrollbarState._refreshComputedValues();
        scrollbarState = true;
      } else {
        scrollbarState = false;
      }
      if (scrollbarState) {
        setIsNeeded(this._visibilityController, this._scrollbarState._computedIsNeeded);
        this.JSC$13327__shouldRender = true;
        if (!this._lazyRender) {
          this.render();
        }
      }
      return this.JSC$13327__shouldRender;
    }
    _onElementScrollPosition(scrollPosition) {
      if (this._scrollbarState.setScrollPosition(scrollPosition)) {
        setIsNeeded(this._visibilityController, this._scrollbarState._computedIsNeeded);
        this.JSC$13327__shouldRender = true;
        if (!this._lazyRender) {
          this.render();
        }
      }
      return this.JSC$13327__shouldRender;
    }
    render() {
      if (this.JSC$13327__shouldRender) {
        this.JSC$13327__shouldRender = false;
        this._renderDomNode(
          this._scrollbarState._computedAvailableSize,
          this._scrollbarState._scrollbarSize
        );
        this._updateSlider(
          this._scrollbarState._computedSliderSize,
          this._scrollbarState._arrowSize + this._scrollbarState._computedSliderPosition
        );
      }
    }
    _domNodePointerDown(event) {
      if (event.target === this.domNode.domNode) {
        this._onPointerDown(event);
      }
    }
    _onPointerDown(event) {
      if (
        event.target === this.domNode.domNode &&
        typeof event.offsetX === "number" &&
        typeof event.offsetY === "number"
      ) {
        var offsetX = event.offsetX;
        var offsetY = event.offsetY;
      } else {
        offsetX = this.domNode.domNode;
        offsetY = offsetX.getBoundingClientRect();
        var domWindow = getWindow2(offsetX);
        offsetX = offsetY.left + domWindow.scrollX;
        offsetY = offsetY.top + domWindow.scrollY;
        offsetX = event.pageX - offsetX;
        offsetY = event.pageY - offsetY;
      }
      offsetX = this._pointerDownRelativePosition(offsetX, offsetY);
      if (this._scrollByPage) {
        offsetY = this._scrollbarState;
        if (offsetY._computedIsNeeded) {
          domWindow = offsetY._scrollPosition;
          offsetX = domWindow =
            offsetX - offsetY._arrowSize < offsetY._computedSliderPosition
              ? domWindow - offsetY._visibleSize
              : domWindow + offsetY._visibleSize;
        } else {
          offsetX = 0;
        }
      } else {
        offsetY = this._scrollbarState;
        offsetX = offsetY._computedIsNeeded
          ? Math.round(
              (offsetX - offsetY._arrowSize - offsetY._computedSliderSize / 2) /
                offsetY._computedSliderRatio
            )
          : 0;
      }
      this._setDesiredScrollPositionNow(offsetX);
      if (event.button === 0) {
        event.preventDefault();
        this._sliderPointerDown(event);
      }
    }
    _sliderPointerDown(event) {
      if (event.target && event.target instanceof Element) {
        var startPointerPosition = this._sliderPointerPosition(event),
          startOrthogonalPosition = this._sliderOrthogonalPointerPosition(event),
          initialState = this._scrollbarState.clone();
        toggleFastDomNodeActive(this.slider, true);
        startMonitoring(
          this.JSC$13327__pointerMoveMonitor,
          event.target,
          event.pointerId,
          event.buttons,
          (moveEvent) => {
            var orthogonalDelta = Math.abs(
              this._sliderOrthogonalPointerPosition(moveEvent) - startOrthogonalPosition
            );
            if (isWindows4 && orthogonalDelta > 140) {
              this._setDesiredScrollPositionNow(initialState._scrollPosition);
            } else {
              this._setDesiredScrollPositionNow(
                initialState._computedIsNeeded
                  ? Math.round(
                      (initialState._computedSliderPosition +
                        (this._sliderPointerPosition(moveEvent) - startPointerPosition)) /
                        initialState._computedSliderRatio
                    )
                  : 0
              );
            }
          },
          () => {
            toggleFastDomNodeActive(this.slider, false);
            this._host.onDragEnd();
          }
        );
        this._host.onDragStart();
      }
    }
    _setDesiredScrollPositionNow(scrollPosition) {
      var update = {};
      this.writeScrollPosition(update, scrollPosition);
      setScrollPositionNow(this.JSC$13327__scrollable, update);
    }
  };
  ScrollbarState = class {
    constructor(
      arrowSize,
      scrollbarSize,
      oppositeScrollbarSize,
      _visibleSize,
      _scrollSize,
      _scrollPosition
    ) {
      this._scrollbarSize = Math.round(scrollbarSize);
      this._oppositeScrollbarSize = Math.round(oppositeScrollbarSize);
      this._arrowSize = Math.round(arrowSize);
      this._visibleSize = _visibleSize;
      this._scrollSize = _scrollSize;
      this._scrollPosition = _scrollPosition;
      this._computedAvailableSize = 0;
      this._computedIsNeeded = false;
      this._computedSliderPosition = this._computedSliderRatio = this._computedSliderSize = 0;
      this._refreshComputedValues();
    }
    clone() {
      return new ScrollbarState(
        this._arrowSize,
        this._scrollbarSize,
        this._oppositeScrollbarSize,
        this._visibleSize,
        this._scrollSize,
        this._scrollPosition
      );
    }
    setScrollPosition(_scrollPosition) {
      _scrollPosition = Math.round(_scrollPosition);
      return this._scrollPosition !== _scrollPosition
        ? ((this._scrollPosition = _scrollPosition), this._refreshComputedValues(), true)
        : false;
    }
    _refreshComputedValues() {
      {
        var computedSliderRatio = this._visibleSize,
          _scrollSize = this._scrollSize;
        let availableSize = Math.max(0, computedSliderRatio - this._oppositeScrollbarSize),
          availableSliderSize = Math.max(0, availableSize - 2 * this._arrowSize),
          computedIsNeeded = _scrollSize > 0 && _scrollSize > computedSliderRatio;
        if (computedIsNeeded) {
          var computedValues = Math.round(
            Math.max(20, Math.floor((computedSliderRatio * availableSliderSize) / _scrollSize))
          );
          computedSliderRatio =
            (availableSliderSize - computedValues) / (_scrollSize - computedSliderRatio);
          computedValues = {
            computedAvailableSize: Math.round(availableSize),
            computedIsNeeded: computedIsNeeded,
            computedSliderSize: Math.round(computedValues),
            computedSliderRatio: computedSliderRatio,
            computedSliderPosition: Math.round(this._scrollPosition * computedSliderRatio),
          };
        } else
          computedValues = {
            computedAvailableSize: Math.round(availableSize),
            computedIsNeeded: computedIsNeeded,
            computedSliderSize: Math.round(availableSliderSize),
            computedSliderRatio: 0,
            computedSliderPosition: 0,
          };
      }
      this._computedAvailableSize = computedValues.computedAvailableSize;
      this._computedIsNeeded = computedValues.computedIsNeeded;
      this._computedSliderSize = computedValues.computedSliderSize;
      this._computedSliderRatio = computedValues.computedSliderRatio;
      this._computedSliderPosition = computedValues.computedSliderPosition;
    }
  };
  HorizontalScrollbar = class extends AbstractScrollbar {
    constructor(scrollable, options, host) {
      var _state = scrollable._state;
      super({
        lazyRender: options.lazyRender,
        host: host,
        scrollbarState: new ScrollbarState(
          options.horizontalHasArrows ? options.arrowSize : 0,
          options.horizontal === 2 ? 0 : options.horizontalScrollbarSize,
          options.vertical === 2 ? 0 : options.verticalScrollbarSize,
          _state.width,
          _state.scrollWidth,
          scrollable._state.scrollLeft
        ),
        visibility: options.horizontal,
        extraScrollbarClassName: "horizontal",
        scrollable: scrollable,
        scrollByPage: options.scrollByPage,
      });
      if (options.horizontalHasArrows)
        throw Error("horizontalHasArrows is not supported in xterm.js");
      this._createSlider(
        Math.floor((options.horizontalScrollbarSize - options.horizontalSliderSize) / 2),
        0,
        undefined,
        options.horizontalSliderSize
      );
    }
    _updateSlider(sliderSize, sliderPosition) {
      setFastDomNodeWidth(this.slider, sliderSize);
      setFastDomNodeLeft(this.slider, sliderPosition);
    }
    _renderDomNode(width, _bottom) {
      setFastDomNodeWidth(this.domNode, width);
      setFastDomNodeHeight(this.domNode, _bottom);
      setFastDomNodeLeft(this.domNode, 0);
      width = this.domNode;
      _bottom = toCssPixelValue(0);
      if (width._bottom !== _bottom) {
        width._bottom = _bottom;
        width.domNode.style.bottom = width._bottom;
      }
    }
    _pointerDownRelativePosition(offsetX) {
      return offsetX;
    }
    _sliderPointerPosition(event) {
      return event.pageX;
    }
    _sliderOrthogonalPointerPosition(event) {
      return event.pageY;
    }
    _updateScrollbarSize(scrollbarSize) {
      setFastDomNodeHeight(this.slider, scrollbarSize);
    }
    writeScrollPosition(target, scrollLeft) {
      target.scrollLeft = scrollLeft;
    }
    updateOptions(options) {
      setScrollbarSize(this, options.horizontal === 2 ? 0 : options.horizontalScrollbarSize);
      this._scrollbarState._oppositeScrollbarSize = Math.round(
        options.vertical === 2 ? 0 : options.verticalScrollbarSize
      );
      var _visibilityController = this._visibilityController,
        horizontal = options.horizontal;
      if (_visibilityController.JSC$13321__visibility !== horizontal) {
        _visibilityController.JSC$13321__visibility = horizontal;
        _visibilityController._updateShouldBeVisible();
      }
      this._scrollByPage = options.scrollByPage;
    }
  };
  VerticalScrollbar = class extends AbstractScrollbar {
    constructor(scrollable, options, host) {
      var _state = scrollable._state;
      super({
        lazyRender: options.lazyRender,
        host: host,
        scrollbarState: new ScrollbarState(
          options.verticalHasArrows ? options.arrowSize : 0,
          options.vertical === 2 ? 0 : options.verticalScrollbarSize,
          0,
          _state.height,
          _state.scrollHeight,
          scrollable._state.scrollTop
        ),
        visibility: options.vertical,
        extraScrollbarClassName: "vertical",
        scrollable: scrollable,
        scrollByPage: options.scrollByPage,
      });
      if (options.verticalHasArrows)
        throw Error("horizontalHasArrows is not supported in xterm.js");
      this._createSlider(
        0,
        Math.floor((options.verticalScrollbarSize - options.verticalSliderSize) / 2),
        options.verticalSliderSize,
        undefined
      );
    }
    _updateSlider(sliderHeight, sliderTop) {
      setFastDomNodeHeight(this.slider, sliderHeight);
      setFastDomNodeTop(this.slider, sliderTop);
    }
    _renderDomNode(height, _right) {
      setFastDomNodeWidth(this.domNode, _right);
      setFastDomNodeHeight(this.domNode, height);
      height = this.domNode;
      _right = toCssPixelValue(0);
      if (height._right !== _right) {
        height._right = _right;
        height.domNode.style.right = height._right;
      }
      setFastDomNodeTop(this.domNode, 0);
    }
    _pointerDownRelativePosition(a, offsetY) {
      return offsetY;
    }
    _sliderPointerPosition(event) {
      return event.pageY;
    }
    _sliderOrthogonalPointerPosition(event) {
      return event.pageX;
    }
    _updateScrollbarSize(size) {
      setFastDomNodeWidth(this.slider, size);
    }
    writeScrollPosition(target, scrollTop) {
      target.scrollTop = scrollTop;
    }
    updateOptions(options) {
      setScrollbarSize(this, options.vertical === 2 ? 0 : options.verticalScrollbarSize);
      this._scrollbarState._oppositeScrollbarSize = 0;
      var _visibilityController = this._visibilityController,
        vertical = options.vertical;
      if (_visibilityController.JSC$13321__visibility !== vertical) {
        _visibilityController.JSC$13321__visibility = vertical;
        _visibilityController._updateShouldBeVisible();
      }
      this._scrollByPage = options.scrollByPage;
    }
  };
  ScrollState = class {
    constructor(
      _forceIntegerValues,
      width,
      scrollWidth,
      rawScrollLeft,
      height,
      scrollHeight,
      rawScrollTop
    ) {
      this._forceIntegerValues = _forceIntegerValues;
      this._scrollStateBrand = undefined;
      if (this._forceIntegerValues) {
        width |= 0;
        scrollWidth |= 0;
        rawScrollLeft |= 0;
        height |= 0;
        scrollHeight |= 0;
        rawScrollTop |= 0;
      }
      this.rawScrollLeft = rawScrollLeft;
      this.rawScrollTop = rawScrollTop;
      if (width < 0) {
        width = 0;
      }
      if (rawScrollLeft + width > scrollWidth) {
        rawScrollLeft = scrollWidth - width;
      }
      if (rawScrollLeft < 0) {
        rawScrollLeft = 0;
      }
      if (height < 0) {
        height = 0;
      }
      if (rawScrollTop + height > scrollHeight) {
        rawScrollTop = scrollHeight - height;
      }
      if (rawScrollTop < 0) {
        rawScrollTop = 0;
      }
      this.width = width;
      this.scrollWidth = scrollWidth;
      this.scrollLeft = rawScrollLeft;
      this.height = height;
      this.scrollHeight = scrollHeight;
      this.scrollTop = rawScrollTop;
    }
    equals(other) {
      return (
        this.rawScrollLeft === other.rawScrollLeft &&
        this.rawScrollTop === other.rawScrollTop &&
        this.width === other.width &&
        this.scrollWidth === other.scrollWidth &&
        this.scrollLeft === other.scrollLeft &&
        this.height === other.height &&
        this.scrollHeight === other.scrollHeight &&
        this.scrollTop === other.scrollTop
      );
    }
  };
  Scrollable = class extends Disposable2 {
    constructor(options) {
      super();
      this._scrollableBrand = undefined;
      this.JSC$13345__onScroll = this._register(new Emitter2());
      this.onScroll = this.JSC$13345__onScroll.event;
      this._smoothScrollDuration = options.smoothScrollDuration;
      this._scheduleAtNextAnimationFrame = options.scheduleAtNextAnimationFrame;
      this._state = new ScrollState(options.forceIntegerValues, 0, 0, 0, 0, 0, 0);
      this._smoothScrolling = null;
    }
    dispose() {
      if (this._smoothScrolling) {
        this._smoothScrolling.dispose();
        this._smoothScrolling = null;
      }
      super.dispose();
    }
    hasPendingScrollAnimation() {
      return !!this._smoothScrolling;
    }
    _performSmoothScrolling() {
      if (this._smoothScrolling) {
        var update = this._smoothScrolling._tick(Date.now());
        this._setState(withScrollPosition(this._state, update), true);
        if (this._smoothScrolling) {
          if (update.isDone) {
            this._smoothScrolling.dispose();
            this._smoothScrolling = null;
          } else {
            this._smoothScrolling.animationFrameDisposable = this._scheduleAtNextAnimationFrame(
              () => {
                if (this._smoothScrolling) {
                  this._smoothScrolling.animationFrameDisposable = null;
                  this._performSmoothScrolling();
                }
              }
            );
          }
        }
      }
    }
    _setState(_state2, inSmoothScrolling) {
      var _state = this._state;
      if (!_state.equals(_state2)) {
        _state2 = this._state = _state2;
        this.JSC$13345__onScroll.fire({
          inSmoothScrolling: inSmoothScrolling,
          oldWidth: _state.width,
          oldScrollWidth: _state.scrollWidth,
          oldScrollLeft: _state.scrollLeft,
          width: _state2.width,
          scrollWidth: _state2.scrollWidth,
          scrollLeft: _state2.scrollLeft,
          oldHeight: _state.height,
          oldScrollHeight: _state.scrollHeight,
          oldScrollTop: _state.scrollTop,
          height: _state2.height,
          scrollHeight: _state2.scrollHeight,
          scrollTop: _state2.scrollTop,
          widthChanged: _state2.width !== _state.width,
          scrollWidthChanged: _state2.scrollWidth !== _state.scrollWidth,
          scrollLeftChanged: _state2.scrollLeft !== _state.scrollLeft,
          heightChanged: _state2.height !== _state.height,
          scrollHeightChanged: _state2.scrollHeight !== _state.scrollHeight,
          scrollTopChanged: _state2.scrollTop !== _state.scrollTop,
        });
      }
    }
  };
  SmoothScrollingUpdate = class {
    constructor(scrollLeft, scrollTop, isDone) {
      this.scrollLeft = scrollLeft;
      this.scrollTop = scrollTop;
      this.isDone = isDone;
    }
  };
  SmoothScrollingOperation = class {
    constructor(from, to, startTime, duration) {
      this.from = from;
      this.to = to;
      this.duration = duration;
      this.startTime = startTime;
      this.animationFrameDisposable = null;
      this._initAnimations();
    }
    _initAnimations() {
      this.scrollLeft = this._initAnimation(
        this.from.scrollLeft,
        this.to.scrollLeft,
        this.to.width
      );
      this.scrollTop = this._initAnimation(this.from.scrollTop, this.to.scrollTop, this.to.height);
    }
    _initAnimation(from, to, viewportSize) {
      if (Math.abs(from - to) > 2.5 * viewportSize) {
        let fromStop;
        if (from < to) {
          fromStop = from + 0.75 * viewportSize;
          viewportSize = to - 0.75 * viewportSize;
        } else {
          fromStop = from - 0.75 * viewportSize;
          viewportSize = to + 0.75 * viewportSize;
        }
        return createComposed(
          createEaseOutCubic(from, fromStop),
          createEaseOutCubic(viewportSize, to)
        );
      }
      return createEaseOutCubic(from, to);
    }
    dispose() {
      if (this.animationFrameDisposable !== null) {
        this.animationFrameDisposable.dispose();
        this.animationFrameDisposable = null;
      }
    }
    acceptScrollDimensions(state) {
      this.to = withScrollPosition(state, this.to);
      this._initAnimations();
    }
    _tick(now) {
      var progress = (now - this.startTime) / this.duration;
      return progress < 1
        ? ((now = this.scrollLeft(progress)),
          (progress = this.scrollTop(progress)),
          new SmoothScrollingUpdate(now, progress, false))
        : new SmoothScrollingUpdate(this.to.scrollLeft, this.to.scrollTop, true);
    }
  };
  MouseWheelClassifierData = class MouseWheelClassifierData {
    constructor(timestamp, deltaX, deltaY) {
      this.timestamp = timestamp;
      this.deltaX = deltaX;
      this.deltaY = deltaY;
      this.score = 0;
    }
  };
  mouseWheelClassifier = new (class {
    constructor() {
      this._capacity = 5;
      this._memory = [];
      this._rear = this._front = -1;
    }
    accept(timestamp, deltaX, deltaY) {
      var prevData = null;
      timestamp = new MouseWheelClassifierData(timestamp, deltaX, deltaY);
      if (this._front === -1 && this._rear === -1) {
        this._memory[0] = timestamp;
        this._rear = this._front = 0;
      } else {
        prevData = this._memory[this._rear];
        this._rear = (this._rear + 1) % 5;
        if (this._rear === this._front) {
          this._front = (this._front + 1) % 5;
        }
        this._memory[this._rear] = timestamp;
      }
      timestamp.score = this._computeScore(timestamp, prevData);
    }
    _computeScore(current, previous) {
      if (Math.abs(current.deltaX) > 0 && Math.abs(current.deltaY) > 0) return 1;
      var score = 0.5;
      if (!(this._isAlmostInt(current.deltaX) && this._isAlmostInt(current.deltaY))) {
        score += 0.25;
      }
      if (previous) {
        let currentDeltaX = Math.abs(current.deltaX);
        var currentDeltaY = Math.abs(current.deltaY);
        current = Math.abs(previous.deltaX);
        let previousDeltaY = Math.abs(previous.deltaY);
        previous = Math.max(Math.min(currentDeltaY, previousDeltaY), 1);
        currentDeltaY = Math.max(currentDeltaY, previousDeltaY);
        if (
          Math.max(currentDeltaX, current) % Math.max(Math.min(currentDeltaX, current), 1) === 0 &&
          currentDeltaY % previous === 0
        ) {
          score -= 0.5;
        }
      }
      return Math.min(Math.max(score, 0), 1);
    }
    _isAlmostInt(value) {
      return Math.abs(Math.round(value) - value) < 0.01;
    }
  })();
  AbstractScrollableElement = class extends Widget {
    get options() {
      return this.JSC$13359__options;
    }
    constructor(element, options, JSC$13359__scrollable) {
      super();
      this.JSC$13359__onScroll = this._register(new Emitter2());
      this.onScroll = this.JSC$13359__onScroll.event;
      this._onWillScroll = this._register(new Emitter2());
      this.JSC$13359__options = resolveScrollableOptions(options);
      this.JSC$13359__scrollable = JSC$13359__scrollable;
      this._register(
        this.JSC$13359__scrollable.onScroll((event) => {
          this._onWillScroll.fire(event);
          this._onDidScroll(event);
          this.JSC$13359__onScroll.fire(event);
        })
      );
      options = {
        onMouseWheel: (event) => this._onMouseWheel(event),
        onDragStart: () => this._onDragStart(),
        onDragEnd: () => this._onDragEnd(),
      };
      this._verticalScrollbar = this._register(
        new VerticalScrollbar(this.JSC$13359__scrollable, this.JSC$13359__options, options)
      );
      this._horizontalScrollbar = this._register(
        new HorizontalScrollbar(this.JSC$13359__scrollable, this.JSC$13359__options, options)
      );
      this.JSC$13359__domNode = document.createElement("div");
      this.JSC$13359__domNode.className =
        "xterm-scrollable-element " + this.JSC$13359__options.className;
      this.JSC$13359__domNode.setAttribute("role", "presentation");
      this.JSC$13359__domNode.style.position = "relative";
      this.JSC$13359__domNode.appendChild(element);
      this.JSC$13359__domNode.appendChild(this._horizontalScrollbar.domNode.domNode);
      this.JSC$13359__domNode.appendChild(this._verticalScrollbar.domNode.domNode);
      if (this.JSC$13359__options.useShadows) {
        this._leftShadowDomNode = createDivFastDomNode();
        this._leftShadowDomNode.setClassName("shadow");
        this.JSC$13359__domNode.appendChild(this._leftShadowDomNode.domNode);
        this._topShadowDomNode = createDivFastDomNode();
        this._topShadowDomNode.setClassName("shadow");
        this.JSC$13359__domNode.appendChild(this._topShadowDomNode.domNode);
        this._topLeftShadowDomNode = createDivFastDomNode();
        this._topLeftShadowDomNode.setClassName("shadow");
        this.JSC$13359__domNode.appendChild(this._topLeftShadowDomNode.domNode);
      } else {
        this._topLeftShadowDomNode = this._topShadowDomNode = this._leftShadowDomNode = null;
      }
      this._listenOnDomNode = this.JSC$13359__options.listenOnDomNode || this.JSC$13359__domNode;
      this._mouseWheelToDispose = [];
      this._setListeningToMouseWheel(this.JSC$13359__options.handleMouseWheel);
      this.onmouseover(this._listenOnDomNode, (event) => this._onMouseOver(event));
      this.onmouseleave(this._listenOnDomNode, (event) => this._onMouseLeave(event));
      this._hideTimeout = this._register(new TimeoutTimer());
      this._mouseIsOver = this._isDragging = false;
      this._revealOnScroll = this.JSC$13359__shouldRender = true;
    }
    dispose() {
      this._mouseWheelToDispose = dispose2(this._mouseWheelToDispose);
      super.dispose();
    }
    getDomNode() {
      return this.JSC$13359__domNode;
    }
    updateOptions(newOptions) {
      if (typeof newOptions.handleMouseWheel !== "undefined") {
        this.JSC$13359__options.handleMouseWheel = newOptions.handleMouseWheel;
        this._setListeningToMouseWheel(this.JSC$13359__options.handleMouseWheel);
      }
      if (typeof newOptions.mouseWheelScrollSensitivity !== "undefined") {
        this.JSC$13359__options.mouseWheelScrollSensitivity =
          newOptions.mouseWheelScrollSensitivity;
      }
      if (typeof newOptions.fastScrollSensitivity !== "undefined") {
        this.JSC$13359__options.fastScrollSensitivity = newOptions.fastScrollSensitivity;
      }
      if (typeof newOptions.scrollPredominantAxis !== "undefined") {
        this.JSC$13359__options.scrollPredominantAxis = newOptions.scrollPredominantAxis;
      }
      if (typeof newOptions.horizontal !== "undefined") {
        this.JSC$13359__options.horizontal = newOptions.horizontal;
      }
      if (typeof newOptions.vertical !== "undefined") {
        this.JSC$13359__options.vertical = newOptions.vertical;
      }
      if (typeof newOptions.horizontalScrollbarSize !== "undefined") {
        this.JSC$13359__options.horizontalScrollbarSize = newOptions.horizontalScrollbarSize;
      }
      if (typeof newOptions.verticalScrollbarSize !== "undefined") {
        this.JSC$13359__options.verticalScrollbarSize = newOptions.verticalScrollbarSize;
      }
      if (typeof newOptions.scrollByPage !== "undefined") {
        this.JSC$13359__options.scrollByPage = newOptions.scrollByPage;
      }
      this._horizontalScrollbar.updateOptions(this.JSC$13359__options);
      this._verticalScrollbar.updateOptions(this.JSC$13359__options);
      if (!this.JSC$13359__options.lazyRender) {
        this._render();
      }
    }
    _setListeningToMouseWheel(shouldListen) {
      if (this._mouseWheelToDispose.length > 0 !== shouldListen) {
        this._mouseWheelToDispose = dispose2(this._mouseWheelToDispose);
        if (shouldListen) {
          this._mouseWheelToDispose.push(
            addDisposableListener(
              this._listenOnDomNode,
              "wheel",
              (event) => {
                this._onMouseWheel(new StandardWheelEvent(event));
              },
              {
                passive: false,
              }
            )
          );
        }
      }
    }
    _onMouseWheel(event) {
      if (!event.browserEvent?.defaultPrevented) {
        if (isChrome3) {
          var zoomFactor =
            windowManager.JSC$13219_mapWindowIdToZoomFactor.get(
              windowManager.getWindowId(getWindow2(event.browserEvent))
            ) ?? 1;
          mouseWheelClassifier.accept(
            Date.now(),
            event.deltaX * zoomFactor,
            event.deltaY * zoomFactor
          );
        } else mouseWheelClassifier.accept(Date.now(), event.deltaX, event.deltaY);
        var didScroll = false;
        if (event.deltaY || event.deltaX) {
          var deltaY = event.deltaY * this.JSC$13359__options.mouseWheelScrollSensitivity,
            deltaX = event.deltaX * this.JSC$13359__options.mouseWheelScrollSensitivity;
          if (this.JSC$13359__options.scrollPredominantAxis) {
            if (this.JSC$13359__options.scrollYToX && deltaX + deltaY === 0) {
              deltaX = deltaY = 0;
            } else {
              if (Math.abs(deltaY) >= Math.abs(deltaX)) {
                deltaX = 0;
              } else {
                deltaY = 0;
              }
            }
          }
          if (this.JSC$13359__options.flipAxes) {
            [deltaY, deltaX] = [deltaX, deltaY];
          }
          zoomFactor = !isMacintosh3 && event.browserEvent && event.browserEvent.shiftKey;
          if (!((!this.JSC$13359__options.scrollYToX && !zoomFactor) || deltaX)) {
            deltaX = deltaY;
            deltaY = 0;
          }
          if (event.browserEvent && event.browserEvent.altKey) {
            deltaX *= this.JSC$13359__options.fastScrollSensitivity;
            deltaY *= this.JSC$13359__options.fastScrollSensitivity;
          }
          zoomFactor = this.JSC$13359__scrollable;
          var currentState = zoomFactor._smoothScrolling
            ? zoomFactor._smoothScrolling.to
            : zoomFactor._state;
          zoomFactor = {};
          if (deltaY) {
            deltaY = 50 * deltaY;
            this._verticalScrollbar.writeScrollPosition(
              zoomFactor,
              currentState.scrollTop - (deltaY < 0 ? Math.floor(deltaY) : Math.ceil(deltaY))
            );
          }
          if (deltaX) {
            deltaX = 50 * deltaX;
            this._horizontalScrollbar.writeScrollPosition(
              zoomFactor,
              currentState.scrollLeft - (deltaX < 0 ? Math.floor(deltaX) : Math.ceil(deltaX))
            );
          }
          zoomFactor = withScrollPosition(this.JSC$13359__scrollable._state, zoomFactor);
          if (
            currentState.scrollLeft !== zoomFactor.scrollLeft ||
            currentState.scrollTop !== zoomFactor.scrollTop
          ) {
            if ((didScroll = this.JSC$13359__options.mouseWheelSmoothScroll))
              if (mouseWheelClassifier._front === -1 && mouseWheelClassifier._rear === -1)
                didScroll = false;
              else {
                didScroll = 1;
                deltaX = 0;
                currentState = 1;
                deltaY = mouseWheelClassifier._rear;
                do {
                  let weight =
                    deltaY === mouseWheelClassifier._front ? didScroll : Math.pow(2, -currentState);
                  didScroll -= weight;
                  deltaX += mouseWheelClassifier._memory[deltaY].score * weight;
                  if (deltaY === mouseWheelClassifier._front) break;
                  deltaY = (5 + deltaY - 1) % 5;
                  currentState++;
                } while (1);
                didScroll = deltaX <= 0.5;
              }
            if (didScroll) {
              setScrollPositionSmooth(this.JSC$13359__scrollable, zoomFactor);
            } else {
              setScrollPositionNow(this.JSC$13359__scrollable, zoomFactor);
            }
            didScroll = true;
          }
        }
        zoomFactor = didScroll;
        if (!zoomFactor && this.JSC$13359__options.alwaysConsumeMouseWheel) {
          zoomFactor = true;
        }
        if (
          !zoomFactor &&
          this.JSC$13359__options.consumeMouseWheelIfScrollbarIsNeeded &&
          (this._verticalScrollbar._scrollbarState._computedIsNeeded ||
            this._horizontalScrollbar._scrollbarState._computedIsNeeded)
        ) {
          zoomFactor = true;
        }
        if (zoomFactor) {
          event.preventDefault();
          event.stopPropagation();
        }
      }
    }
    _onDidScroll(event) {
      var scrollbar = this._horizontalScrollbar;
      scrollbar.JSC$13327__shouldRender =
        scrollbar._onElementScrollSize(event.scrollWidth) || scrollbar.JSC$13327__shouldRender;
      scrollbar.JSC$13327__shouldRender =
        scrollbar._onElementScrollPosition(event.scrollLeft) || scrollbar.JSC$13327__shouldRender;
      scrollbar.JSC$13327__shouldRender =
        scrollbar._onElementSize(event.width) || scrollbar.JSC$13327__shouldRender;
      this.JSC$13359__shouldRender =
        scrollbar.JSC$13327__shouldRender || this.JSC$13359__shouldRender;
      scrollbar = this._verticalScrollbar;
      scrollbar.JSC$13327__shouldRender =
        scrollbar._onElementScrollSize(event.scrollHeight) || scrollbar.JSC$13327__shouldRender;
      scrollbar.JSC$13327__shouldRender =
        scrollbar._onElementScrollPosition(event.scrollTop) || scrollbar.JSC$13327__shouldRender;
      scrollbar.JSC$13327__shouldRender =
        scrollbar._onElementSize(event.height) || scrollbar.JSC$13327__shouldRender;
      this.JSC$13359__shouldRender =
        scrollbar.JSC$13327__shouldRender || this.JSC$13359__shouldRender;
      if (this.JSC$13359__options.useShadows) {
        this.JSC$13359__shouldRender = true;
      }
      revealScrollbars(this);
      if (!this.JSC$13359__options.lazyRender) {
        this._render();
      }
    }
    _render() {
      if (
        this.JSC$13359__shouldRender &&
        ((this.JSC$13359__shouldRender = false),
        this._horizontalScrollbar.render(),
        this._verticalScrollbar.render(),
        this.JSC$13359__options.useShadows)
      ) {
        var scrollState = this.JSC$13359__scrollable._state,
          hasTopShadow = scrollState.scrollTop > 0;
        let hasLeftShadow = scrollState.scrollLeft > 0;
        scrollState = hasLeftShadow ? " left" : "";
        let topClassName = hasTopShadow ? " top" : "";
        hasTopShadow = hasLeftShadow || hasTopShadow ? " top-left-corner" : "";
        this._leftShadowDomNode.setClassName(`shadow${scrollState}`);
        this._topShadowDomNode.setClassName(`shadow${topClassName}`);
        this._topLeftShadowDomNode.setClassName(
          `shadow${hasTopShadow}${topClassName}${scrollState}`
        );
      }
    }
    _onDragStart() {
      this._isDragging = true;
      revealScrollbars(this);
    }
    _onDragEnd() {
      this._isDragging = false;
      hideScrollbars(this);
    }
    _onMouseLeave() {
      this._mouseIsOver = false;
      hideScrollbars(this);
    }
    _onMouseOver() {
      this._mouseIsOver = true;
      revealScrollbars(this);
    }
    _scheduleHide() {
      if (!(this._mouseIsOver || this._isDragging)) {
        cancelAndSetTimeout(this._hideTimeout, () => hideScrollbars(this), 500);
      }
    }
  };
  SmoothScrollableElement = class extends AbstractScrollableElement {
    setScrollPosition(scrollPosition) {
      if (scrollPosition.reuseAnimation) {
        setScrollPositionSmooth(
          this.JSC$13359__scrollable,
          scrollPosition,
          scrollPosition.reuseAnimation
        );
      } else {
        setScrollPositionNow(this.JSC$13359__scrollable, scrollPosition);
      }
    }
  };
  Viewport = class extends Disposable2 {
    constructor(
      viewportElement,
      screenElement,
      _bufferService,
      coreBrowserService,
      coreMouseService,
      themeService,
      _optionsService,
      _renderService
    ) {
      super();
      this._bufferService = _bufferService;
      this._optionsService = _optionsService;
      this._renderService = _renderService;
      this.JSC$13372__onRequestScrollLines = this._register(new Emitter2());
      this.onRequestScrollLines = this.JSC$13372__onRequestScrollLines.event;
      this._suppressOnScrollHandler = this._isHandlingScroll = this._isSyncing = false;
      var scrollable = this._register(
        new Scrollable({
          forceIntegerValues: false,
          smoothScrollDuration: this._optionsService.rawOptions.smoothScrollDuration,
          scheduleAtNextAnimationFrame: (callback) =>
            scheduleAtNextAnimationFrame(coreBrowserService.window, callback),
        })
      );
      this._register(
        this._optionsService.onSpecificOptionChange("smoothScrollDuration", () => {
          scrollable._smoothScrollDuration = this._optionsService.rawOptions.smoothScrollDuration;
        })
      );
      this._scrollableElement = this._register(
        new SmoothScrollableElement(
          screenElement,
          {
            vertical: 1,
            horizontal: 2,
            useShadows: false,
            mouseWheelSmoothScroll: true,
            ...this._getChangeOptions(),
          },
          scrollable
        )
      );
      this._register(
        this._optionsService.onMultipleOptionChange(
          ["scrollSensitivity", "fastScrollSensitivity", "overviewRuler"],
          () => this._scrollableElement.updateOptions(this._getChangeOptions())
        )
      );
      this._register(
        coreMouseService.onProtocolChange((protocol) => {
          this._scrollableElement.updateOptions({
            handleMouseWheel: !(protocol & 16),
          });
        })
      );
      setScrollDimensions(this._scrollableElement, {
        height: 0,
        scrollHeight: 0,
      });
      this._register(
        VsEvent.runAndSubscribe(themeService.onChangeColors, () => {
          this._scrollableElement.getDomNode().style.backgroundColor =
            themeService.colors.background.css;
        })
      );
      viewportElement.appendChild(this._scrollableElement.getDomNode());
      this._register(toDisposable(() => this._scrollableElement.getDomNode().remove()));
      this._styleElement = coreBrowserService.mainDocument.createElement("style");
      screenElement.appendChild(this._styleElement);
      this._register(toDisposable(() => this._styleElement.remove()));
      this._register(
        VsEvent.runAndSubscribe(themeService.onChangeColors, () => {
          setStyleTextContent(
            this._styleElement,
            concatStyleSheets([
              safeStyleRule`.xterm .xterm-scrollable-element > .scrollbar > .slider {  background: ${themeService.colors.scrollbarSliderBackground.css};}`,
              safeStyleRule`.xterm .xterm-scrollable-element > .scrollbar > .slider:hover {  background: ${themeService.colors.scrollbarSliderHoverBackground.css};}`,
              safeStyleRule`.xterm .xterm-scrollable-element > .scrollbar > .slider.active {  background: ${themeService.colors.scrollbarSliderActiveBackground.css};}`,
            ])
          );
        })
      );
      this._register(this._bufferService.onResize(() => this.queueSync()));
      this._register(
        this._bufferService.buffers.onBufferActivate(() => {
          this._latestYDisp = undefined;
          this.queueSync();
        })
      );
      this._register(this._bufferService.onScroll(() => this._sync()));
      this._register(this._scrollableElement.onScroll((event) => this._handleScroll(event)));
    }
    scrollLines(lines) {
      this._scrollableElement.setScrollPosition({
        reuseAnimation: true,
        scrollTop:
          this._scrollableElement.JSC$13359__scrollable._state.scrollTop +
          lines * this._renderService.dimensions.css.cell.height,
      });
    }
    scrollToLine(_latestYDisp, disableSmoothScroll) {
      if (disableSmoothScroll) {
        this._latestYDisp = _latestYDisp;
      }
      this._scrollableElement.setScrollPosition({
        reuseAnimation: !disableSmoothScroll,
        scrollTop: _latestYDisp * this._renderService.dimensions.css.cell.height,
      });
    }
    _getChangeOptions() {
      return {
        mouseWheelScrollSensitivity: this._optionsService.rawOptions.scrollSensitivity,
        fastScrollSensitivity: this._optionsService.rawOptions.fastScrollSensitivity,
        verticalScrollbarSize: this._optionsService.rawOptions.overviewRuler?.width || 14,
      };
    }
    queueSync() {
      if (this._queuedAnimationFrame === undefined) {
        this._queuedAnimationFrame = this._renderService.addRefreshCallback(() => {
          this._queuedAnimationFrame = undefined;
          this._sync(this._latestYDisp);
        });
      }
    }
    _sync(ydisp = this._bufferService.buffer.ydisp) {
      if (this._renderService && !this._isSyncing) {
        this._suppressOnScrollHandler = this._isSyncing = true;
        setScrollDimensions(this._scrollableElement, {
          height: this._renderService.dimensions.css.canvas.height,
          scrollHeight:
            this._renderService.dimensions.css.cell.height *
            this._bufferService.buffer.lines.length,
        });
        this._suppressOnScrollHandler = false;
        if (ydisp !== this._latestYDisp) {
          this._scrollableElement.setScrollPosition({
            scrollTop: ydisp * this._renderService.dimensions.css.cell.height,
          });
        }
        this._isSyncing = false;
      }
    }
    _handleScroll(_latestYDisp) {
      if (this._renderService && !this._isHandlingScroll && !this._suppressOnScrollHandler) {
        this._isHandlingScroll = true;
        _latestYDisp = Math.round(
          _latestYDisp.scrollTop / this._renderService.dimensions.css.cell.height
        );
        var lineDelta = _latestYDisp - this._bufferService.buffer.ydisp;
        if (lineDelta !== 0) {
          this._latestYDisp = _latestYDisp;
          this.JSC$13372__onRequestScrollLines.fire(lineDelta);
        }
        this._isHandlingScroll = false;
      }
    }
  };
  Ha(
    [
      La(2, IBufferService),
      La(3, ICoreBrowserService),
      La(4, ICoreMouseService),
      La(5, IThemeService),
      La(6, IOptionsService),
      La(7, IRenderService),
    ],
    Viewport
  );
  BufferDecorationRenderer = class extends Disposable2 {
    constructor(
      _screenElement,
      _bufferService,
      _coreBrowserService,
      JSC$13375__decorationService,
      _renderService
    ) {
      super();
      this._screenElement = _screenElement;
      this._bufferService = _bufferService;
      this._coreBrowserService = _coreBrowserService;
      this.JSC$13375__decorationService = JSC$13375__decorationService;
      this._renderService = _renderService;
      this._decorationElements = new Map();
      this._dimensionsChanged = this._altBufferIsActive = false;
      this._container = document.createElement("div");
      this._container.classList.add("xterm-decoration-container");
      this._screenElement.appendChild(this._container);
      this._register(
        this._renderService.onRenderedViewportChange(() => this._doRefreshDecorations())
      );
      this._register(
        this._renderService.onDimensionsChange(() => {
          this._dimensionsChanged = true;
          queueDecorationRefresh(this);
        })
      );
      this._register(this._coreBrowserService.onDprChange(() => queueDecorationRefresh(this)));
      this._register(
        this._bufferService.buffers.onBufferActivate(() => {
          this._altBufferIsActive = this._bufferService.buffer === this._bufferService.buffers.alt;
        })
      );
      this._register(
        this.JSC$13375__decorationService.onDecorationRegistered(() => queueDecorationRefresh(this))
      );
      this._register(
        this.JSC$13375__decorationService.onDecorationRemoved((decoration) =>
          this._removeDecoration(decoration)
        )
      );
      this._register(
        toDisposable(() => {
          this._container.remove();
          this._decorationElements.clear();
        })
      );
    }
    _doRefreshDecorations() {
      for (let decoration of this.JSC$13375__decorationService.decorations)
        this._renderDecoration(decoration);
      this._dimensionsChanged = false;
    }
    _renderDecoration(decoration) {
      this._refreshStyle(decoration);
      if (this._dimensionsChanged) {
        this._refreshXPosition(decoration);
      }
    }
    _createElement(decoration) {
      var element = this._coreBrowserService.mainDocument.createElement("div");
      element.classList.add("xterm-decoration");
      element.classList.toggle("xterm-decoration-top-layer", decoration?.options?.layer === "top");
      element.style.width = `${Math.round((decoration.options.width || 1) * this._renderService.dimensions.css.cell.width)}px`;
      element.style.height = `${(decoration.options.height || 1) * this._renderService.dimensions.css.cell.height}px`;
      element.style.top = `${(decoration.marker.line - this._bufferService.buffers.active.ydisp) * this._renderService.dimensions.css.cell.height}px`;
      element.style.lineHeight = `${this._renderService.dimensions.css.cell.height}px`;
      var offsetX = decoration.options.x ?? 0;
      if (offsetX && offsetX > this._bufferService.cols) {
        element.style.display = "none";
      }
      this._refreshXPosition(decoration, element);
      return element;
    }
    _refreshStyle(decoration) {
      var line = decoration.marker.line - this._bufferService.buffers.active.ydisp;
      if (line < 0 || line >= this._bufferService.rows) {
        if (decoration.element) {
          decoration.element.style.display = "none";
          decoration.onRenderEmitter.fire(decoration.element);
        }
      } else {
        let element = this._decorationElements.get(decoration);
        if (!element) {
          element = this._createElement(decoration);
          decoration.element = element;
          this._decorationElements.set(decoration, element);
          this._container.appendChild(element);
          decoration.onDispose(() => {
            this._decorationElements.delete(decoration);
            element.remove();
          });
        }
        element.style.display = this._altBufferIsActive ? "none" : "block";
        if (!this._altBufferIsActive) {
          element.style.width = `${Math.round((decoration.options.width || 1) * this._renderService.dimensions.css.cell.width)}px`;
          element.style.height = `${(decoration.options.height || 1) * this._renderService.dimensions.css.cell.height}px`;
          element.style.top = `${line * this._renderService.dimensions.css.cell.height}px`;
          element.style.lineHeight = `${this._renderService.dimensions.css.cell.height}px`;
        }
        decoration.onRenderEmitter.fire(element);
      }
    }
    _refreshXPosition(decoration, element = decoration.element) {
      if (element) {
        var offsetX = decoration.options.x ?? 0;
        if ((decoration.options.anchor || "left") === "right") {
          element.style.right = offsetX
            ? `${offsetX * this._renderService.dimensions.css.cell.width}px`
            : "";
        } else {
          element.style.left = offsetX
            ? `${offsetX * this._renderService.dimensions.css.cell.width}px`
            : "";
        }
      }
    }
    _removeDecoration(decoration) {
      this._decorationElements.get(decoration)?.remove();
      this._decorationElements.delete(decoration);
      decoration.dispose();
    }
  };
  Ha(
    [
      La(1, IBufferService),
      La(2, ICoreBrowserService),
      La(3, IDecorationService),
      La(4, IRenderService),
    ],
    BufferDecorationRenderer
  );
  ColorZoneStore = class {
    constructor() {
      this._zones = [];
      this._zonePool = [];
      this._zonePoolIndex = 0;
      this._linePadding = {
        full: 0,
        left: 0,
        center: 0,
        right: 0,
      };
    }
    get zones() {
      this._zonePool.length = Math.min(this._zonePool.length, this._zones.length);
      return this._zones;
    }
    clear() {
      this._zonePoolIndex = this._zones.length = 0;
    }
    addDecoration(decoration) {
      if (decoration.options.overviewRulerOptions) {
        for (let zone of this._zones)
          if (
            zone.color === decoration.options.overviewRulerOptions.color &&
            zone.position === decoration.options.overviewRulerOptions.position
          ) {
            if (this._lineIntersectsZone(zone, decoration.marker.line)) return;
            if (
              this._lineAdjacentToZone(
                zone,
                decoration.marker.line,
                decoration.options.overviewRulerOptions.position
              )
            ) {
              this._addLineToZone(zone, decoration.marker.line);
              return;
            }
          }
        if (this._zonePoolIndex < this._zonePool.length) {
          this._zonePool[this._zonePoolIndex].color = decoration.options.overviewRulerOptions.color;
          this._zonePool[this._zonePoolIndex].position =
            decoration.options.overviewRulerOptions.position;
          this._zonePool[this._zonePoolIndex].startBufferLine = decoration.marker.line;
          this._zonePool[this._zonePoolIndex].endBufferLine = decoration.marker.line;
          this._zones.push(this._zonePool[this._zonePoolIndex++]);
        } else {
          this._zones.push({
            color: decoration.options.overviewRulerOptions.color,
            position: decoration.options.overviewRulerOptions.position,
            startBufferLine: decoration.marker.line,
            endBufferLine: decoration.marker.line,
          });
          this._zonePool.push(this._zones[this._zones.length - 1]);
          this._zonePoolIndex++;
        }
      }
    }
    setPadding(_linePadding) {
      this._linePadding = _linePadding;
    }
    _lineIntersectsZone(zone, line) {
      return line >= zone.startBufferLine && line <= zone.endBufferLine;
    }
    _lineAdjacentToZone(zone, line, position) {
      return (
        line >= zone.startBufferLine - this._linePadding[position || "full"] &&
        line <= zone.endBufferLine + this._linePadding[position || "full"]
      );
    }
    _addLineToZone(zone, line) {
      zone.startBufferLine = Math.min(zone.startBufferLine, line);
      zone.endBufferLine = Math.max(zone.endBufferLine, line);
    }
  };
  drawHeight = {
    full: 0,
    left: 0,
    center: 0,
    right: 0,
  };
  overviewRulerColumnWidths = {
    full: 0,
    left: 0,
    center: 0,
    right: 0,
  };
  drawX = {
    full: 0,
    left: 0,
    center: 0,
    right: 0,
  };
  OverviewRulerRenderer = class extends Disposable2 {
    get _width() {
      return this._optionsService.options.overviewRuler?.width || 0;
    }
    constructor(
      _viewportElement,
      _screenElement,
      _bufferService,
      JSC$13384__decorationService,
      _renderService,
      _optionsService,
      _themeService,
      _coreBrowserService
    ) {
      super();
      this._viewportElement = _viewportElement;
      this._screenElement = _screenElement;
      this._bufferService = _bufferService;
      this.JSC$13384__decorationService = JSC$13384__decorationService;
      this._renderService = _renderService;
      this._optionsService = _optionsService;
      this._themeService = _themeService;
      this._coreBrowserService = _coreBrowserService;
      this._colorZoneStore = new ColorZoneStore();
      this._shouldUpdateAnchor = this._shouldUpdateDimensions = true;
      this._lastKnownBufferLength = 0;
      this.JSC$13384__canvas = this._coreBrowserService.mainDocument.createElement("canvas");
      this.JSC$13384__canvas.classList.add("xterm-decoration-overview-ruler");
      this._refreshCanvasDimensions();
      this._viewportElement.parentElement?.insertBefore(
        this.JSC$13384__canvas,
        this._viewportElement
      );
      this._register(toDisposable(() => this.JSC$13384__canvas?.remove()));
      var context = this.JSC$13384__canvas.getContext("2d");
      if (context) this.JSC$13384__ctx = context;
      else throw Error("Ctx cannot be null");
      this._register(
        this.JSC$13384__decorationService.onDecorationRegistered(() =>
          _queueRefresh(this, undefined, true)
        )
      );
      this._register(
        this.JSC$13384__decorationService.onDecorationRemoved(() =>
          _queueRefresh(this, undefined, true)
        )
      );
      this._register(this._renderService.onRenderedViewportChange(() => _queueRefresh(this)));
      this._register(
        this._bufferService.buffers.onBufferActivate(() => {
          this.JSC$13384__canvas.style.display =
            this._bufferService.buffer === this._bufferService.buffers.alt ? "none" : "block";
        })
      );
      this._register(
        this._bufferService.onScroll(() => {
          if (this._lastKnownBufferLength !== this._bufferService.buffers.normal.lines.length) {
            this._refreshDrawHeightConstants();
            this._refreshColorZonePadding();
          }
        })
      );
      this._register(
        this._renderService.onRender(() => {
          if (!(
            this._containerHeight && this._containerHeight === this._screenElement.clientHeight
          )) {
            _queueRefresh(this, true);
            this._containerHeight = this._screenElement.clientHeight;
          }
        })
      );
      this._register(this._coreBrowserService.onDprChange(() => _queueRefresh(this, true)));
      this._register(
        this._optionsService.onSpecificOptionChange("overviewRuler", () =>
          _queueRefresh(this, true)
        )
      );
      this._register(this._themeService.onChangeColors(() => _queueRefresh(this)));
      _queueRefresh(this, true);
    }
    _refreshDrawConstants() {
      var left = Math.floor((this.JSC$13384__canvas.width - 1) / 3),
        center = Math.ceil((this.JSC$13384__canvas.width - 1) / 3);
      overviewRulerColumnWidths.full = this.JSC$13384__canvas.width;
      overviewRulerColumnWidths.left = left;
      overviewRulerColumnWidths.center = center;
      overviewRulerColumnWidths.right = left;
      this._refreshDrawHeightConstants();
      drawX.full = 1;
      drawX.left = 1;
      drawX.center = 1 + overviewRulerColumnWidths.left;
      drawX.right = 1 + overviewRulerColumnWidths.left + overviewRulerColumnWidths.center;
    }
    _refreshDrawHeightConstants() {
      drawHeight.full = Math.round(2 * this._coreBrowserService.dpr);
      var left = Math.round(
        Math.max(
          Math.min(this.JSC$13384__canvas.height / this._bufferService.buffer.lines.length, 12),
          6
        ) * this._coreBrowserService.dpr
      );
      drawHeight.left = left;
      drawHeight.center = left;
      drawHeight.right = left;
    }
    _refreshColorZonePadding() {
      this._colorZoneStore.setPadding({
        full: Math.floor(
          (this._bufferService.buffers.active.lines.length / (this.JSC$13384__canvas.height - 1)) *
            drawHeight.full
        ),
        left: Math.floor(
          (this._bufferService.buffers.active.lines.length / (this.JSC$13384__canvas.height - 1)) *
            drawHeight.left
        ),
        center: Math.floor(
          (this._bufferService.buffers.active.lines.length / (this.JSC$13384__canvas.height - 1)) *
            drawHeight.center
        ),
        right: Math.floor(
          (this._bufferService.buffers.active.lines.length / (this.JSC$13384__canvas.height - 1)) *
            drawHeight.right
        ),
      });
      this._lastKnownBufferLength = this._bufferService.buffers.normal.lines.length;
    }
    _refreshCanvasDimensions() {
      this.JSC$13384__canvas.style.width = `${this._width}px`;
      this.JSC$13384__canvas.width = Math.round(this._width * this._coreBrowserService.dpr);
      this.JSC$13384__canvas.style.height = `${this._screenElement.clientHeight}px`;
      this.JSC$13384__canvas.height = Math.round(
        this._screenElement.clientHeight * this._coreBrowserService.dpr
      );
      this._refreshDrawConstants();
      this._refreshColorZonePadding();
    }
    _refreshDecorations() {
      if (this._shouldUpdateDimensions) {
        this._refreshCanvasDimensions();
      }
      this.JSC$13384__ctx.clearRect(
        0,
        0,
        this.JSC$13384__canvas.width,
        this.JSC$13384__canvas.height
      );
      this._colorZoneStore.clear();
      for (var decoration of this.JSC$13384__decorationService.decorations)
        this._colorZoneStore.addDecoration(decoration);
      this.JSC$13384__ctx.lineWidth = 1;
      this._renderRulerOutline();
      decoration = this._colorZoneStore.zones;
      for (let zone of decoration) {
        if (zone.position !== "full") this._renderColorZone(zone);
      }
      for (let zone of decoration) {
        if (zone.position === "full") this._renderColorZone(zone);
      }
      this._shouldUpdateAnchor = this._shouldUpdateDimensions = false;
    }
    _renderRulerOutline() {
      this.JSC$13384__ctx.fillStyle = this._themeService.colors.overviewRulerBorder.css;
      this.JSC$13384__ctx.fillRect(0, 0, 1, this.JSC$13384__canvas.height);
      if (this._optionsService.rawOptions.overviewRuler.showTopBorder) {
        this.JSC$13384__ctx.fillRect(1, 0, this.JSC$13384__canvas.width - 1, 1);
      }
      if (this._optionsService.rawOptions.overviewRuler.showBottomBorder) {
        this.JSC$13384__ctx.fillRect(
          1,
          this.JSC$13384__canvas.height - 1,
          this.JSC$13384__canvas.width - 1,
          this.JSC$13384__canvas.height
        );
      }
    }
    _renderColorZone(zone) {
      this.JSC$13384__ctx.fillStyle = zone.color;
      this.JSC$13384__ctx.fillRect(
        drawX[zone.position || "full"],
        Math.round(
          (zone.startBufferLine / this._bufferService.buffers.active.lines.length) *
            (this.JSC$13384__canvas.height - 1) -
            drawHeight[zone.position || "full"] / 2
        ),
        overviewRulerColumnWidths[zone.position || "full"],
        Math.round(
          ((zone.endBufferLine - zone.startBufferLine) /
            this._bufferService.buffers.active.lines.length) *
            (this.JSC$13384__canvas.height - 1) +
            drawHeight[zone.position || "full"]
        )
      );
    }
  };
  Ha(
    [
      La(2, IBufferService),
      La(3, IDecorationService),
      La(4, IRenderService),
      La(5, IOptionsService),
      La(6, IThemeService),
      La(7, ICoreBrowserService),
    ],
    OverviewRulerRenderer
  );
  C02 = C0Codes ||= {};
  C02.NUL = "\x00";
  C02.SOH = "\u0001";
  C02.STX = "\u0002";
  C02.ETX = "\u0003";
  C02.EOT = "\u0004";
  C02.ENQ = "\u0005";
  C02.ACK = "\u0006";
  C02.BEL = "\u0007";
  C02.BS = "\b";
  C02.HT = "\t";
  C02.LF = "\n";
  C02.VT = "\v";
  C02.FF = "\f";
  C02.CR = "\r";
  C02.SO = "\u000e";
  C02.SI = "\u000f";
  C02.DLE = "\u0010";
  C02.DC1 = "\u0011";
  C02.DC2 = "\u0012";
  C02.DC3 = "\u0013";
  C02.DC4 = "\u0014";
  C02.NAK = "\u0015";
  C02.SYN = "\u0016";
  C02.ETB = "\u0017";
  C02.CAN = "\u0018";
  C02.EM = "\u0019";
  C02.SUB = "\u001a";
  C02.ESC = "\u001b";
  C02.FS = "\u001c";
  C02.GS = "\u001d";
  C02.RS = "\u001e";
  C02.US = "\u001f";
  C02.SP = " ";
  C02.DEL = "\u007f";
  C12 = C13 ||= {};
  C12.PAD = "\u0080";
  C12.HOP = "\u0081";
  C12.BPH = "\u0082";
  C12.NBH = "\u0083";
  C12.IND = "\u0084";
  C12.NEL = "\u0085";
  C12.SSA = "\u0086";
  C12.ESA = "\u0087";
  C12.HTS = "\u0088";
  C12.HTJ = "\u0089";
  C12.VTS = "\u008a";
  C12.PLD = "\u008b";
  C12.PLU = "\u008c";
  C12.RI = "\u008d";
  C12.SS2 = "\u008e";
  C12.SS3 = "\u008f";
  C12.DCS = "\u0090";
  C12.PU1 = "\u0091";
  C12.PU2 = "\u0092";
  C12.STS = "\u0093";
  C12.CCH = "\u0094";
  C12.MW = "\u0095";
  C12.SPA = "\u0096";
  C12.EPA = "\u0097";
  C12.SOS = "\u0098";
  C12.SGCI = "\u0099";
  C12.SCI = "\u009a";
  C12.CSI = "\u009b";
  C12.ST = "\u009c";
  C12.OSC = "\u009d";
  C12.PM = "\u009e";
  C12.APC = "\u009f";
  (C1_ESCAPED ||= {}).ST = `${C0Codes.ESC}\\`;
  CompositionHelper = class {
    get isComposing() {
      return this._isComposing;
    }
    constructor(
      JSC$13391__textarea,
      JSC$13391__compositionView,
      _bufferService,
      _optionsService,
      _coreService,
      _renderService
    ) {
      this.JSC$13391__textarea = JSC$13391__textarea;
      this.JSC$13391__compositionView = JSC$13391__compositionView;
      this._bufferService = _bufferService;
      this._optionsService = _optionsService;
      this._coreService = _coreService;
      this._renderService = _renderService;
      this._isSendingComposition = this._isComposing = false;
      this._compositionPosition = {
        start: 0,
        end: 0,
      };
      this._dataAlreadySent = "";
    }
    compositionstart() {
      this._isComposing = true;
      this._compositionPosition.start = this.JSC$13391__textarea.value.length;
      this._dataAlreadySent = this.JSC$13391__compositionView.textContent = "";
      this.JSC$13391__compositionView.classList.add("active");
    }
    compositionupdate(event) {
      this.JSC$13391__compositionView.textContent = event.data;
      this.updateCompositionElements();
      setTimeout(() => {
        this._compositionPosition.end = this.JSC$13391__textarea.value.length;
      }, 0);
    }
    compositionend() {
      this._finalizeComposition(true);
    }
    keydown(event) {
      if (this._isComposing || this._isSendingComposition) {
        if (
          event.keyCode === 20 ||
          event.keyCode === 229 ||
          event.keyCode === 16 ||
          event.keyCode === 17 ||
          event.keyCode === 18
        )
          return false;
        this._finalizeComposition(false);
      }
      return event.keyCode === 229 ? (this._handleAnyTextareaChanges(), false) : true;
    }
    _finalizeComposition(waitForPropagation) {
      this.JSC$13391__compositionView.classList.remove("active");
      this._isComposing = false;
      if (waitForPropagation) {
        let start = this._compositionPosition.start;
        this._isSendingComposition = true;
        setTimeout(() => {
          if (this._isSendingComposition) {
            this._isSendingComposition = false;
            let data;
            start += this._dataAlreadySent.length;
            data = this._isComposing
              ? this.JSC$13391__textarea.value.substring(start, this._compositionPosition.start)
              : this.JSC$13391__textarea.value.substring(start);
            if (data.length > 0) {
              this._coreService.triggerDataEvent(data, true);
            }
          }
        }, 0);
      } else {
        this._isSendingComposition = false;
        this._coreService.triggerDataEvent(
          this.JSC$13391__textarea.value.substring(
            this._compositionPosition.start,
            this._compositionPosition.end
          ),
          true
        );
      }
    }
    _handleAnyTextareaChanges() {
      var value = this.JSC$13391__textarea.value;
      setTimeout(() => {
        if (!this._isComposing) {
          let value2 = this.JSC$13391__textarea.value,
            _dataAlreadySent = value2.replace(value, "");
          this._dataAlreadySent = _dataAlreadySent;
          if (value2.length > value.length) {
            this._coreService.triggerDataEvent(_dataAlreadySent, true);
          } else {
            if (value2.length < value.length) {
              this._coreService.triggerDataEvent(`${C0Codes.DEL}`, true);
            } else {
              if (value2.length === value.length && value2 !== value) {
                this._coreService.triggerDataEvent(value2, true);
              }
            }
          }
        }
      }, 0);
    }
    updateCompositionElements(dontRecurse) {
      if (this._isComposing) {
        if (this._bufferService.buffer.isCursorInViewport) {
          var cellHeight = this._renderService.dimensions.css.cell.height;
          let cursorTop =
              this._bufferService.buffer.y * this._renderService.dimensions.css.cell.height,
            cursorLeft =
              Math.min(this._bufferService.buffer.x, this._bufferService.cols - 1) *
              this._renderService.dimensions.css.cell.width;
          this.JSC$13391__compositionView.style.left = cursorLeft + "px";
          this.JSC$13391__compositionView.style.top = cursorTop + "px";
          this.JSC$13391__compositionView.style.height = cellHeight + "px";
          this.JSC$13391__compositionView.style.lineHeight = cellHeight + "px";
          this.JSC$13391__compositionView.style.fontFamily =
            this._optionsService.rawOptions.fontFamily;
          this.JSC$13391__compositionView.style.fontSize =
            this._optionsService.rawOptions.fontSize + "px";
          cellHeight = this.JSC$13391__compositionView.getBoundingClientRect();
          this.JSC$13391__textarea.style.left = cursorLeft + "px";
          this.JSC$13391__textarea.style.top = cursorTop + "px";
          this.JSC$13391__textarea.style.width = Math.max(cellHeight.width, 1) + "px";
          this.JSC$13391__textarea.style.height = Math.max(cellHeight.height, 1) + "px";
          this.JSC$13391__textarea.style.lineHeight = cellHeight.height + "px";
        }
        if (!dontRecurse) {
          setTimeout(() => this.updateCompositionElements(true), 0);
        }
      }
    }
  };
  Ha(
    [La(2, IBufferService), La(3, IOptionsService), La(4, ICoreService), La(5, IRenderService)],
    CompositionHelper
  );
  JoinedCellData = class extends AttributeData {
    constructor(firstCell, combinedData, _width) {
      super();
      this.content = 0;
      this.combinedData = "";
      this.fg = firstCell.fg;
      this.bg = firstCell.bg;
      this.combinedData = combinedData;
      this._width = _width;
    }
    isCombined() {
      return 2097152;
    }
    getWidth() {
      return this._width;
    }
    getChars() {
      return this.combinedData;
    }
    getCode() {
      return 2097151;
    }
    setFromCharData() {
      throw Error("not implemented");
    }
    getAsCharData() {
      return [this.fg, this.getChars(), this.getWidth(), this.getCode()];
    }
  };
  CharacterJoinerService = class {
    constructor(_bufferService) {
      this._bufferService = _bufferService;
      this._characterJoiners = [];
      this._nextCharacterJoinerId = 0;
      this.JSC$13401__workCell = new CellData();
    }
    register(handler) {
      handler = {
        id: this._nextCharacterJoinerId++,
        handler: handler,
      };
      this._characterJoiners.push(handler);
      return handler.id;
    }
    deregister(joinerId) {
      for (let b = 0; b < this._characterJoiners.length; b++)
        if (this._characterJoiners[b].id === joinerId) {
          this._characterJoiners.splice(b, 1);
          return true;
        }
      return false;
    }
    getJoinedCharacters(row) {
      if (this._characterJoiners.length === 0) return [];
      var line = this._bufferService.buffer.lines.get(row);
      if (!line || line.length === 0) return [];
      row = [];
      var lineString = line.translateToString(true),
        startCol = 0,
        stringIndex = 0,
        startIndex = 0,
        currentFg = line.getFg(0),
        currentBg = line.getBg(0);
      for (let col = 0; col < line.getTrimmedLength(); col++) {
        line.loadCell(col, this.JSC$13401__workCell);
        if (this.JSC$13401__workCell.getWidth() !== 0) {
          if (
            this.JSC$13401__workCell.fg !== currentFg ||
            this.JSC$13401__workCell.bg !== currentBg
          ) {
            if (col - startCol > 1)
              for (
                startCol = this._getJoinedRanges(
                  lineString,
                  startIndex,
                  stringIndex,
                  line,
                  startCol
                ),
                  startIndex = 0;
                startIndex < startCol.length;
                startIndex++
              )
                row.push(startCol[startIndex]);
            startCol = col;
            startIndex = stringIndex;
            currentFg = this.JSC$13401__workCell.fg;
            currentBg = this.JSC$13401__workCell.bg;
          }
          stringIndex += this.JSC$13401__workCell.getChars().length || 1;
        }
      }
      if (this._bufferService.cols - startCol > 1)
        for (
          line = this._getJoinedRanges(lineString, startIndex, stringIndex, line, startCol),
            lineString = 0;
          lineString < line.length;
          lineString++
        )
          row.push(line[lineString]);
      return row;
    }
    _getJoinedRanges(lineString, startIndex, endIndex, line, startCol) {
      lineString = lineString.substring(startIndex, endIndex);
      startIndex = [];
      try {
        startIndex = this._characterJoiners[0].handler(lineString);
      } catch (error) {
        console.error(error);
      }
      for (endIndex = 1; endIndex < this._characterJoiners.length; endIndex++)
        try {
          let joinerRanges = this._characterJoiners[endIndex].handler(lineString);
          for (let h = 0; h < joinerRanges.length; h++)
            mergeJoinedRanges(startIndex, joinerRanges[h]);
        } catch (error) {
          console.error(error);
        }
      this._stringRangesToCellRanges(startIndex, line, startCol);
      return startIndex;
    }
    _stringRangesToCellRanges(ranges, line, startCol) {
      var rangeIndex = 0,
        foundStart = false,
        stringIndex = 0,
        currentRange = ranges[rangeIndex];
      if (currentRange) {
        for (; startCol < this._bufferService.cols; startCol++) {
          let width = line.getWidth(startCol),
            length = line.getString(startCol).length || 1;
          if (width !== 0) {
            if (!foundStart && currentRange[0] <= stringIndex) {
              currentRange[0] = startCol;
              foundStart = true;
            }
            if (currentRange[1] <= stringIndex) {
              currentRange[1] = startCol;
              currentRange = ranges[++rangeIndex];
              if (!currentRange) break;
              if (currentRange[0] <= stringIndex) {
                currentRange[0] = startCol;
                foundStart = true;
              } else {
                foundStart = false;
              }
            }
            stringIndex += length;
          }
        }
        if (currentRange) {
          currentRange[1] = this._bufferService.cols;
        }
      }
    }
  };
  Ha([La(0, IBufferService)], CharacterJoinerService);
  colorRed = 0;
  colorGreen = 0;
  colorBlue = 0;
  colorAlpha = 0;
  NULL_COLOR = {
    css: "#00000000",
    rgba: 0,
  };
  (function (colorChannels) {
    colorChannels.toCss = function (red, green, blue, alpha) {
      return alpha !== undefined
        ? `#${toPaddedHex(red)}${toPaddedHex(green)}${toPaddedHex(blue)}${toPaddedHex(alpha)}`
        : `#${toPaddedHex(red)}${toPaddedHex(green)}${toPaddedHex(blue)}`;
    };
    colorChannels.toRgba = function (red, green, blue, alpha = 255) {
      return ((red << 24) | (green << 16) | (blue << 8) | alpha) >>> 0;
    };
    colorChannels.toColor = function (red, green, blue, alpha) {
      return {
        css: colorChannels.toCss(red, green, blue, alpha),
        rgba: colorChannels.toRgba(red, green, blue, alpha),
      };
    };
  })((colorChannels ||= {}));
  (function (color) {
    function opacity(inputColor, alpha) {
      colorAlpha = Math.round(alpha * 255);
      [colorRed, colorGreen, colorBlue] = rgba.toChannels(inputColor.rgba);
      return {
        css: colorChannels.toCss(colorRed, colorGreen, colorBlue, colorAlpha),
        rgba: colorChannels.toRgba(colorRed, colorGreen, colorBlue, colorAlpha),
      };
    }
    color.blend = function (background, foreground) {
      colorAlpha = (foreground.rgba & 255) / 255;
      if (colorAlpha === 1)
        return {
          css: foreground.css,
          rgba: foreground.rgba,
        };
      var fgGreen = (foreground.rgba >> 16) & 255,
        fgBlue = (foreground.rgba >> 8) & 255,
        bgRed = (background.rgba >> 24) & 255,
        bgGreen = (background.rgba >> 16) & 255;
      background = (background.rgba >> 8) & 255;
      colorRed = bgRed + Math.round((((foreground.rgba >> 24) & 255) - bgRed) * colorAlpha);
      colorGreen = bgGreen + Math.round((fgGreen - bgGreen) * colorAlpha);
      colorBlue = background + Math.round((fgBlue - background) * colorAlpha);
      return {
        css: colorChannels.toCss(colorRed, colorGreen, colorBlue),
        rgba: colorChannels.toRgba(colorRed, colorGreen, colorBlue),
      };
    };
    color.isOpaque = function (inputColor) {
      return (inputColor.rgba & 255) === 255;
    };
    color.ensureContrastRatio = function (colorA, colorB, ratio) {
      if ((colorA = rgba.ensureContrastRatio(colorA.rgba, colorB.rgba, ratio)))
        return colorChannels.toColor(
          (colorA >> 24) & 255,
          (colorA >> 16) & 255,
          (colorA >> 8) & 255
        );
    };
    color.opaque = function (rgba2) {
      rgba2 = (rgba2.rgba | 255) >>> 0;
      [colorRed, colorGreen, colorBlue] = rgba.toChannels(rgba2);
      return {
        css: colorChannels.toCss(colorRed, colorGreen, colorBlue),
        rgba: rgba2,
      };
    };
    color.opacity = opacity;
    color.multiplyOpacity = function (inputColor) {
      colorAlpha = inputColor.rgba & 255;
      return opacity(inputColor, (colorAlpha * 0.5) / 255);
    };
    color.toColorRGB = function (inputColor) {
      return [
        (inputColor.rgba >> 24) & 255,
        (inputColor.rgba >> 16) & 255,
        (inputColor.rgba >> 8) & 255,
      ];
    };
  })((color ||= {}));
  (function (cssColor) {
    try {
      let element = document.createElement("canvas");
      element.width = 1;
      element.height = 1;
      let context = element.getContext("2d", {
        willReadFrequently: true,
      });
      if (context) {
        var canvasContext = context;
        canvasContext.globalCompositeOperation = "copy";
        var linearGradient = canvasContext.createLinearGradient(0, 0, 1, 1);
      }
    } catch {}
    cssColor.toColor = function (fillStyle) {
      if (fillStyle.match(/#[\da-f]{3,8}/i))
        switch (fillStyle.length) {
          case 4:
            colorRed = parseInt(fillStyle.charAt(1).repeat(2), 16);
            colorGreen = parseInt(fillStyle.charAt(2).repeat(2), 16);
            colorBlue = parseInt(fillStyle.charAt(3).repeat(2), 16);
            return colorChannels.toColor(colorRed, colorGreen, colorBlue);
          case 5:
            colorRed = parseInt(fillStyle.charAt(1).repeat(2), 16);
            colorGreen = parseInt(fillStyle.charAt(2).repeat(2), 16);
            colorBlue = parseInt(fillStyle.charAt(3).repeat(2), 16);
            colorAlpha = parseInt(fillStyle.charAt(4).repeat(2), 16);
            return colorChannels.toColor(colorRed, colorGreen, colorBlue, colorAlpha);
          case 7:
            return {
              css: fillStyle,
              rgba: ((parseInt(fillStyle.slice(1), 16) << 8) | 255) >>> 0,
            };
          case 9:
            return {
              css: fillStyle,
              rgba: parseInt(fillStyle.slice(1), 16) >>> 0,
            };
        }
      var match = fillStyle.match(
        /rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(,\s*(0|1|\d?\.(\d+))\s*)?\)/
      );
      if (match) {
        colorRed = parseInt(match[1]);
        colorGreen = parseInt(match[2]);
        colorBlue = parseInt(match[3]);
        colorAlpha = Math.round((match[5] === undefined ? 1 : parseFloat(match[5])) * 255);
        return colorChannels.toColor(colorRed, colorGreen, colorBlue, colorAlpha);
      }
      if (!canvasContext || !linearGradient) throw Error("css.toColor: Unsupported css format");
      canvasContext.fillStyle = linearGradient;
      canvasContext.fillStyle = fillStyle;
      if (typeof canvasContext.fillStyle !== "string")
        throw Error("css.toColor: Unsupported css format");
      canvasContext.fillRect(0, 0, 1, 1);
      [colorRed, colorGreen, colorBlue, colorAlpha] = canvasContext.getImageData(0, 0, 1, 1).data;
      if (colorAlpha !== 255) throw Error("css.toColor: Unsupported css format");
      return {
        rgba: colorChannels.toRgba(colorRed, colorGreen, colorBlue, colorAlpha),
        css: fillStyle,
      };
    };
  })((cssColor ||= {}));
  (function (rgbNamespace) {
    function relativeLuminance2(red, green, blue) {
      red /= 255;
      green /= 255;
      blue /= 255;
      return (
        (red <= 0.03928 ? red / 12.92 : Math.pow((red + 0.055) / 1.055, 2.4)) * 0.2126 +
        (green <= 0.03928 ? green / 12.92 : Math.pow((green + 0.055) / 1.055, 2.4)) * 0.7152 +
        (blue <= 0.03928 ? blue / 12.92 : Math.pow((blue + 0.055) / 1.055, 2.4)) * 0.0722
      );
    }
    rgbNamespace.relativeLuminance = function (rgbValue) {
      return relativeLuminance2((rgbValue >> 16) & 255, (rgbValue >> 8) & 255, rgbValue & 255);
    };
    rgbNamespace.relativeLuminance2 = relativeLuminance2;
  })((rgb ||= {}));
  (function (rgbaNamespace) {
    function reduceLuminance(bgRgba, fgRgba, targetRatio) {
      var bgRed = (bgRgba >> 24) & 255,
        bgGreen = (bgRgba >> 16) & 255;
      bgRgba = (bgRgba >> 8) & 255;
      var fgRed = (fgRgba >> 24) & 255,
        fgGreen = (fgRgba >> 16) & 255;
      fgRgba = (fgRgba >> 8) & 255;
      for (
        var currentRatio = contrastRatio(
          rgb.relativeLuminance2(fgRed, fgGreen, fgRgba),
          rgb.relativeLuminance2(bgRed, bgGreen, bgRgba)
        );
        currentRatio < targetRatio && (fgRed > 0 || fgGreen > 0 || fgRgba > 0);
      ) {
        fgRed -= Math.max(0, Math.ceil(fgRed * 0.1));
        fgGreen -= Math.max(0, Math.ceil(fgGreen * 0.1));
        fgRgba -= Math.max(0, Math.ceil(fgRgba * 0.1));
        currentRatio = contrastRatio(
          rgb.relativeLuminance2(fgRed, fgGreen, fgRgba),
          rgb.relativeLuminance2(bgRed, bgGreen, bgRgba)
        );
      }
      return ((fgRed << 24) | (fgGreen << 16) | (fgRgba << 8) | 255) >>> 0;
    }
    function increaseLuminance(bgRgba, fgRgba, targetRatio) {
      var bgRed = (bgRgba >> 24) & 255,
        bgGreen = (bgRgba >> 16) & 255;
      bgRgba = (bgRgba >> 8) & 255;
      var fgRed = (fgRgba >> 24) & 255,
        fgGreen = (fgRgba >> 16) & 255;
      fgRgba = (fgRgba >> 8) & 255;
      for (
        var currentRatio = contrastRatio(
          rgb.relativeLuminance2(fgRed, fgGreen, fgRgba),
          rgb.relativeLuminance2(bgRed, bgGreen, bgRgba)
        );
        currentRatio < targetRatio && (fgRed < 255 || fgGreen < 255 || fgRgba < 255);
      ) {
        fgRed = Math.min(255, fgRed + Math.ceil((255 - fgRed) * 0.1));
        fgGreen = Math.min(255, fgGreen + Math.ceil((255 - fgGreen) * 0.1));
        fgRgba = Math.min(255, fgRgba + Math.ceil((255 - fgRgba) * 0.1));
        currentRatio = contrastRatio(
          rgb.relativeLuminance2(fgRed, fgGreen, fgRgba),
          rgb.relativeLuminance2(bgRed, bgGreen, bgRgba)
        );
      }
      return ((fgRed << 24) | (fgGreen << 16) | (fgRgba << 8) | 255) >>> 0;
    }
    rgbaNamespace.blend = function (bgRgba, fgRgba) {
      colorAlpha = (fgRgba & 255) / 255;
      if (colorAlpha === 1) return fgRgba;
      var bgRed = (bgRgba >> 24) & 255,
        bgGreen = (bgRgba >> 16) & 255;
      bgRgba = (bgRgba >> 8) & 255;
      colorRed = bgRed + Math.round((((fgRgba >> 24) & 255) - bgRed) * colorAlpha);
      colorGreen = bgGreen + Math.round((((fgRgba >> 16) & 255) - bgGreen) * colorAlpha);
      colorBlue = bgRgba + Math.round((((fgRgba >> 8) & 255) - bgRgba) * colorAlpha);
      return colorChannels.toRgba(colorRed, colorGreen, colorBlue);
    };
    rgbaNamespace.ensureContrastRatio = function (bgRgba, fgRgba, targetRatio) {
      var bgLuminance = rgb.relativeLuminance(bgRgba >> 8),
        fgLuminance = rgb.relativeLuminance(fgRgba >> 8);
      if (contrastRatio(bgLuminance, fgLuminance) < targetRatio) {
        if (fgLuminance < bgLuminance) {
          fgLuminance = reduceLuminance(bgRgba, fgRgba, targetRatio);
          var adjustedRatio = contrastRatio(bgLuminance, rgb.relativeLuminance(fgLuminance >> 8));
          return adjustedRatio < targetRatio
            ? ((bgRgba = increaseLuminance(bgRgba, fgRgba, targetRatio)),
              (bgLuminance = contrastRatio(bgLuminance, rgb.relativeLuminance(bgRgba >> 8))),
              adjustedRatio > bgLuminance ? fgLuminance : bgRgba)
            : fgLuminance;
        }
        fgLuminance = increaseLuminance(bgRgba, fgRgba, targetRatio);
        adjustedRatio = contrastRatio(bgLuminance, rgb.relativeLuminance(fgLuminance >> 8));
        return adjustedRatio < targetRatio
          ? ((bgRgba = reduceLuminance(bgRgba, fgRgba, targetRatio)),
            (bgLuminance = contrastRatio(bgLuminance, rgb.relativeLuminance(bgRgba >> 8))),
            adjustedRatio > bgLuminance ? fgLuminance : bgRgba)
          : fgLuminance;
      }
    };
    rgbaNamespace.reduceLuminance = reduceLuminance;
    rgbaNamespace.increaseLuminance = increaseLuminance;
    rgbaNamespace.toChannels = function (rgbaValue) {
      return [
        (rgbaValue >> 24) & 255,
        (rgbaValue >> 16) & 255,
        (rgbaValue >> 8) & 255,
        rgbaValue & 255,
      ];
    };
  })((rgba ||= {}));
  DomRendererRowFactory = class {
    constructor(
      _document,
      JSC$13414__characterJoinerService,
      _optionsService,
      _coreBrowserService,
      _coreService,
      JSC$13414__decorationService,
      _themeService
    ) {
      this._document = _document;
      this.JSC$13414__characterJoinerService = JSC$13414__characterJoinerService;
      this._optionsService = _optionsService;
      this._coreBrowserService = _coreBrowserService;
      this._coreService = _coreService;
      this.JSC$13414__decorationService = JSC$13414__decorationService;
      this._themeService = _themeService;
      this.JSC$13414__workCell = new CellData();
      this._columnSelectMode = false;
      this.defaultSpacing = 0;
    }
    handleSelectionChanged(_selectionStart, _selectionEnd, _columnSelectMode) {
      this._selectionStart = _selectionStart;
      this._selectionEnd = _selectionEnd;
      this._columnSelectMode = _columnSelectMode;
    }
    _applyMinimumContrast(element, bgColor, fgColor, cell, bgColorOverride, fgColorOverride) {
      var contrastCache;
      if (!(contrastCache = this._optionsService.rawOptions.minimumContrastRatio === 1)) {
        contrastCache = cell.getCode();
        contrastCache =
          (57508 <= contrastCache && contrastCache <= 57558) ||
          (9472 <= contrastCache && contrastCache <= 9631);
      }
      if (contrastCache) return false;
      contrastCache = this._getContrastCache(cell);
      var adjustedColor = undefined;
      if (!(bgColorOverride || fgColorOverride)) {
        adjustedColor = contrastCache.getColor(bgColor.rgba, fgColor.rgba);
      }
      if (adjustedColor === undefined) {
        cell = this._optionsService.rawOptions.minimumContrastRatio / (cell.isDim() ? 2 : 1);
        adjustedColor = color.ensureContrastRatio(
          bgColorOverride || bgColor,
          fgColorOverride || fgColor,
          cell
        );
        contrastCache.setColor(
          (bgColorOverride || bgColor).rgba,
          (fgColorOverride || fgColor).rgba,
          adjustedColor ?? null
        );
      }
      return adjustedColor ? (this._addStyle(element, `color:${adjustedColor.css}`), true) : false;
    }
    _getContrastCache(cell) {
      return cell.isDim()
        ? this._themeService.colors.halfContrastCache
        : this._themeService.colors.contrastCache;
    }
    _addStyle(element, style) {
      element.setAttribute("style", `${element.getAttribute("style") || ""}${style};`);
    }
    _isCellInSelection(col, row) {
      var _selectionStart = this._selectionStart,
        _selectionEnd = this._selectionEnd;
      return _selectionStart && _selectionEnd
        ? this._columnSelectMode
          ? _selectionStart[0] <= _selectionEnd[0]
            ? col >= _selectionStart[0] &&
              row >= _selectionStart[1] &&
              col < _selectionEnd[0] &&
              row <= _selectionEnd[1]
            : col < _selectionStart[0] &&
              row >= _selectionStart[1] &&
              col >= _selectionEnd[0] &&
              row <= _selectionEnd[1]
          : (row > _selectionStart[1] && row < _selectionEnd[1]) ||
            (_selectionStart[1] === _selectionEnd[1] &&
              row === _selectionStart[1] &&
              col >= _selectionStart[0] &&
              col < _selectionEnd[0]) ||
            (_selectionStart[1] < _selectionEnd[1] &&
              row === _selectionEnd[1] &&
              col < _selectionEnd[0]) ||
            (_selectionStart[1] < _selectionEnd[1] &&
              row === _selectionStart[1] &&
              col >= _selectionStart[0])
        : false;
    }
  };
  Ha(
    [
      La(1, ICharacterJoinerService),
      La(2, IOptionsService),
      La(3, ICoreBrowserService),
      La(4, ICoreService),
      La(5, IDecorationService),
      La(6, IThemeService),
    ],
    DomRendererRowFactory
  );
  WidthCache = class {
    constructor(doc, helperContainer) {
      this._flat = new Float32Array(256);
      this._font = "";
      this.JSC$13416__fontSize = 0;
      this._weight = "normal";
      this._weightBold = "bold";
      this._measureElements = [];
      this._container = doc.createElement("div");
      this._container.classList.add("xterm-width-cache-measure-container");
      this._container.setAttribute("aria-hidden", "true");
      this._container.style.whiteSpace = "pre";
      this._container.style.fontKerning = "none";
      var element = doc.createElement("span");
      element.classList.add("xterm-char-measure-element");
      var element2 = doc.createElement("span");
      element2.classList.add("xterm-char-measure-element");
      element2.style.fontWeight = "bold";
      var element3 = doc.createElement("span");
      element3.classList.add("xterm-char-measure-element");
      element3.style.fontStyle = "italic";
      var element4 = doc.createElement("span");
      element4.classList.add("xterm-char-measure-element");
      element4.style.fontWeight = "bold";
      element4.style.fontStyle = "italic";
      this._measureElements = [element, element2, element3, element4];
      this._container.appendChild(element);
      this._container.appendChild(element2);
      this._container.appendChild(element3);
      this._container.appendChild(element4);
      helperContainer.appendChild(this._container);
      this.clear();
    }
    dispose() {
      this._container.remove();
      this._measureElements.length = 0;
      this._holey = undefined;
    }
    clear() {
      this._flat.fill(-9999);
      this._holey = new Map();
    }
    get(chars, bold, italic) {
      var cacheKey = 0;
      if (!bold && !italic && chars.length === 1 && (cacheKey = chars.charCodeAt(0)) < 256) {
        if (this._flat[cacheKey] !== -9999) return this._flat[cacheKey];
        chars = this._measure(chars, 0);
        if (chars > 0) {
          this._flat[cacheKey] = chars;
        }
        return chars;
      }
      cacheKey = chars;
      if (bold) {
        cacheKey += "B";
      }
      if (italic) {
        cacheKey += "I";
      }
      var width = this._holey.get(cacheKey);
      if (width === undefined) {
        width = 0;
        if (bold) {
          width |= 1;
        }
        if (italic) {
          width |= 2;
        }
        width = this._measure(chars, width);
        if (width > 0) {
          this._holey.set(cacheKey, width);
        }
      }
      return width;
    }
    _measure(chars, styleIndex) {
      styleIndex = this._measureElements[styleIndex];
      styleIndex.textContent = chars.repeat(32);
      return styleIndex.offsetWidth / 32;
    }
  };
  SelectionRenderModel = class SelectionRenderModelImpl {
    constructor() {
      this.clear();
    }
    clear() {
      this.columnSelectMode = this.hasSelection = false;
      this.endCol =
        this.startCol =
        this.viewportCappedEndRow =
        this.viewportCappedStartRow =
        this.viewportEndRow =
        this.viewportStartRow =
          0;
      this.selectionEnd = this.selectionStart = undefined;
    }
    update(terminal, selectionStart, selectionEnd, columnSelectMode = false) {
      this.selectionStart = selectionStart;
      this.selectionEnd = selectionEnd;
      if (
        !selectionStart ||
        !selectionEnd ||
        (selectionStart[0] === selectionEnd[0] && selectionStart[1] === selectionEnd[1])
      )
        this.clear();
      else {
        var viewportEndRow = terminal.buffers.active.ydisp,
          viewportStartRow = selectionStart[1] - viewportEndRow;
        viewportEndRow = selectionEnd[1] - viewportEndRow;
        var viewportCappedStartRow = Math.max(viewportStartRow, 0),
          viewportCappedEndRow = Math.min(viewportEndRow, terminal.rows - 1);
        if (viewportCappedStartRow >= terminal.rows || viewportCappedEndRow < 0) {
          this.clear();
        } else {
          this.hasSelection = true;
          this.columnSelectMode = columnSelectMode;
          this.viewportStartRow = viewportStartRow;
          this.viewportEndRow = viewportEndRow;
          this.viewportCappedStartRow = viewportCappedStartRow;
          this.viewportCappedEndRow = viewportCappedEndRow;
          this.startCol = selectionStart[0];
          this.endCol = selectionEnd[0];
        }
      }
    }
    isCellSelected(terminal, col, row) {
      if (!this.hasSelection) return false;
      row -= terminal.buffer.active.viewportY;
      return this.columnSelectMode
        ? this.startCol <= this.endCol
          ? col >= this.startCol &&
            row >= this.viewportCappedStartRow &&
            col < this.endCol &&
            row <= this.viewportCappedEndRow
          : col < this.startCol &&
            row >= this.viewportCappedStartRow &&
            col >= this.endCol &&
            row <= this.viewportCappedEndRow
        : (row > this.viewportStartRow && row < this.viewportEndRow) ||
            (this.viewportStartRow === this.viewportEndRow &&
              row === this.viewportStartRow &&
              col >= this.startCol &&
              col < this.endCol) ||
            (this.viewportStartRow < this.viewportEndRow &&
              row === this.viewportEndRow &&
              col < this.endCol) ||
            (this.viewportStartRow < this.viewportEndRow &&
              row === this.viewportStartRow &&
              col >= this.startCol);
    }
  };
  terminalClass = 1;
  DomRenderer = class extends Disposable2 {
    constructor(
      _terminal,
      _document,
      _element,
      _screenElement,
      _viewportElement,
      _helperContainer,
      _linkifier2,
      instantiationService,
      _charSizeService,
      _optionsService,
      _bufferService,
      _coreService,
      _coreBrowserService,
      _themeService
    ) {
      super();
      this._terminal = _terminal;
      this._document = _document;
      this._element = _element;
      this._screenElement = _screenElement;
      this._viewportElement = _viewportElement;
      this._helperContainer = _helperContainer;
      this._linkifier2 = _linkifier2;
      this._charSizeService = _charSizeService;
      this._optionsService = _optionsService;
      this._bufferService = _bufferService;
      this._coreService = _coreService;
      this._coreBrowserService = _coreBrowserService;
      this._themeService = _themeService;
      this._terminalClass = terminalClass++;
      this._rowElements = [];
      this._selectionRenderModel = new SelectionRenderModel();
      this.onRequestRedraw = this._register(new Emitter2()).event;
      this._rowContainer = this._document.createElement("div");
      this._rowContainer.classList.add("xterm-rows");
      this._rowContainer.style.lineHeight = "normal";
      this._rowContainer.setAttribute("aria-hidden", "true");
      this._refreshRowElements(this._bufferService.cols, this._bufferService.rows);
      this._selectionContainer = this._document.createElement("div");
      this._selectionContainer.classList.add("xterm-selection");
      this._selectionContainer.setAttribute("aria-hidden", "true");
      this.dimensions = {
        css: {
          canvas: createZeroSize(),
          cell: createZeroSize(),
        },
        device: {
          canvas: createZeroSize(),
          cell: createZeroSize(),
          char: {
            width: 0,
            height: 0,
            left: 0,
            top: 0,
          },
        },
      };
      this._updateDimensions();
      this._register(this._optionsService.onOptionChange(() => this._handleOptionsChanged()));
      this._register(this._themeService.onChangeColors((colors) => this._injectCss(colors)));
      this._injectCss(this._themeService.colors);
      this._rowFactory = instantiationService.createInstance(DomRendererRowFactory, document);
      this._element.classList.add("xterm-dom-renderer-owner-" + this._terminalClass);
      this._screenElement.appendChild(this._rowContainer);
      this._screenElement.appendChild(this._selectionContainer);
      this._register(
        this._linkifier2.onShowLinkUnderline((linkEvent) => this._handleLinkHover(linkEvent))
      );
      this._register(
        this._linkifier2.onHideLinkUnderline((linkEvent) => this._handleLinkLeave(linkEvent))
      );
      this._register(
        toDisposable(() => {
          this._element.classList.remove("xterm-dom-renderer-owner-" + this._terminalClass);
          this._rowContainer.remove();
          this._selectionContainer.remove();
          this._widthCache.dispose();
          this._themeStyleElement.remove();
          this._dimensionsStyleElement.remove();
        })
      );
      this._widthCache = new WidthCache(this._document, this._helperContainer);
      setWidthCacheFont(
        this._widthCache,
        this._optionsService.rawOptions.fontFamily,
        this._optionsService.rawOptions.fontSize,
        this._optionsService.rawOptions.fontWeight,
        this._optionsService.rawOptions.fontWeightBold
      );
      this._setDefaultSpacing();
    }
    _updateDimensions() {
      var dpr = this._coreBrowserService.dpr;
      this.dimensions.device.char.width = this._charSizeService.width * dpr;
      this.dimensions.device.char.height = Math.ceil(this._charSizeService.height * dpr);
      this.dimensions.device.cell.width =
        this.dimensions.device.char.width +
        Math.round(this._optionsService.rawOptions.letterSpacing);
      this.dimensions.device.cell.height = Math.floor(
        this.dimensions.device.char.height * this._optionsService.rawOptions.lineHeight
      );
      this.dimensions.device.char.left = 0;
      this.dimensions.device.char.top = 0;
      this.dimensions.device.canvas.width =
        this.dimensions.device.cell.width * this._bufferService.cols;
      this.dimensions.device.canvas.height =
        this.dimensions.device.cell.height * this._bufferService.rows;
      this.dimensions.css.canvas.width = Math.round(this.dimensions.device.canvas.width / dpr);
      this.dimensions.css.canvas.height = Math.round(this.dimensions.device.canvas.height / dpr);
      this.dimensions.css.cell.width = this.dimensions.css.canvas.width / this._bufferService.cols;
      this.dimensions.css.cell.height =
        this.dimensions.css.canvas.height / this._bufferService.rows;
      for (let rowElement of this._rowElements) {
        rowElement.style.width = `${this.dimensions.css.canvas.width}px`;
        rowElement.style.height = `${this.dimensions.css.cell.height}px`;
        rowElement.style.lineHeight = `${this.dimensions.css.cell.height}px`;
        rowElement.style.overflow = "hidden";
      }
      if (!this._dimensionsStyleElement) {
        this._dimensionsStyleElement = this._document.createElement("style");
        this._screenElement.appendChild(this._dimensionsStyleElement);
      }
      dpr = safeStyleRule`${this._terminalSelector} .${"xterm-rows"} span {
        display: inline-block;
        height: 100%;
        vertical-align: top;
      }`;
      setStyleTextContent(this._dimensionsStyleElement, dpr);
      this._selectionContainer.style.height = this._viewportElement.style.height;
      this._screenElement.style.width = `${this.dimensions.css.canvas.width}px`;
      this._screenElement.style.height = `${this.dimensions.css.canvas.height}px`;
    }
    _injectCss(colors) {
      if (!this._themeStyleElement) {
        this._themeStyleElement = this._document.createElement("style");
        this._screenElement.appendChild(this._themeStyleElement);
      }
      var styles = safeStyleRule`${this._terminalSelector} .${"xterm-rows"} {
        pointer-events: none;
        color: ${colors.foreground.css};
        font-family: ${this._optionsService.rawOptions.fontFamily};
        font-size: ${this._optionsService.rawOptions.fontSize}px;
        font-kerning: none;
        white-space: pre;
      }`;
      styles = concatStyleSheets([
        styles,
        safeStyleRule`${this._terminalSelector} .${"xterm-rows"} .xterm-dim {
        color: ${color.multiplyOpacity(colors.foreground).css};
      }`,
      ]);
      styles = concatStyleSheets([
        styles,
        safeStyleRule`${this._terminalSelector} span:not(.${"xterm-bold"}) {
        font-weight: ${this._optionsService.rawOptions.fontWeight};
      }`,
        safeStyleRule`${this._terminalSelector} span.${"xterm-bold"} {
        font-weight: ${this._optionsService.rawOptions.fontWeightBold};
      }`,
        safeStyleRule`${this._terminalSelector} span.${"xterm-italic"} {
        font-style: italic;
      }`,
      ]);
      var blinkUnderlineName = `blink_underline_${this._terminalClass}`,
        blinkBarName = `blink_bar_${this._terminalClass}`,
        blinkBlockName = `blink_block_${this._terminalClass}`;
      styles = concatStyleSheets([
        styles,
        createSafeKeyframesRule(`${blinkUnderlineName}`, {
          "50%": "border-bottom-style:hidden;",
        }),
      ]);
      styles = concatStyleSheets([
        styles,
        createSafeKeyframesRule(`${blinkBarName}`, {
          "50%": "box-shadow:none;",
        }),
      ]);
      styles = concatStyleSheets([
        styles,
        createSafeKeyframesRule(`${blinkBlockName}`, {
          "0%": `background-color:${`${colors.cursor.css}`};color:${`${colors.cursorAccent.css}`};`,
          "50%": `background-color:inherit;color:${`${colors.cursor.css}`};`,
        }),
      ]);
      styles = concatStyleSheets([
        styles,
        safeStyleRule`${this._terminalSelector} .${"xterm-rows"}.${"xterm-focus"} .${"xterm-cursor"}.${"xterm-cursor-blink"}.${"xterm-cursor-underline"} {
        animation: ${blinkUnderlineName} 1s step-end infinite;
      }`,
        safeStyleRule`${this._terminalSelector} .${"xterm-rows"}.${"xterm-focus"} .${"xterm-cursor"}.${"xterm-cursor-blink"}.${"xterm-cursor-bar"} {
        animation: ${blinkBarName} 1s step-end infinite;
      }`,
        safeStyleRule`${this._terminalSelector} .${"xterm-rows"}.${"xterm-focus"} .${"xterm-cursor"}.${"xterm-cursor-blink"}.${"xterm-cursor-block"} {
        animation: ${blinkBlockName} 1s step-end infinite;
      }`,
        safeStyleRule`${this._terminalSelector} .${"xterm-rows"} .${"xterm-cursor"}.${"xterm-cursor-block"} {
        background-color: ${colors.cursor.css};
        color: ${colors.cursorAccent.css};
      }`,
        safeStyleRule`${this._terminalSelector} .${"xterm-rows"} .${"xterm-cursor"}.${"xterm-cursor-block"}:not(.${"xterm-cursor-blink"}) {
        background-color: ${colors.cursor.css} !important;
        color: ${colors.cursorAccent.css} !important;
      }`,
        safeStyleRule`${this._terminalSelector} .${"xterm-rows"} .${"xterm-cursor"}.${"xterm-cursor-outline"} {
        outline: 1px solid ${colors.cursor.css};
        outline-offset: -1px;
      }`,
        safeStyleRule`${this._terminalSelector} .${"xterm-rows"} .${"xterm-cursor"}.${"xterm-cursor-bar"} {
        box-shadow: ${this._optionsService.rawOptions.cursorWidth}px 0 0 ${colors.cursor.css} inset;
      }`,
        safeStyleRule`${this._terminalSelector} .${"xterm-rows"} .${"xterm-cursor"}.${"xterm-cursor-underline"} {
        border-bottom: 1px ${colors.cursor.css};
        border-bottom-style: solid;
        height: calc(100% - 1px);
      }`,
      ]);
      styles = concatStyleSheets([
        styles,
        safeStyleRule`${this._terminalSelector} .${"xterm-selection"} {
        position: absolute;
        top: 0;
        left: 0;
        z-index: 1;
        pointer-events: none;
      }`,
        safeStyleRule`${this._terminalSelector}.focus .${"xterm-selection"} div {
        position: absolute;
        background-color: ${colors.selectionBackgroundOpaque.css};
      }`,
        safeStyleRule`${this._terminalSelector} .${"xterm-selection"} div {
        position: absolute;
        background-color: ${colors.selectionInactiveBackgroundOpaque.css};
      }`,
      ]);
      for (let [colorIndex, ansiColor] of colors.ansi.entries()) {
        blinkUnderlineName = colorIndex;
        blinkBarName = ansiColor;
        styles = concatStyleSheets([
          styles,
          safeStyleRule`${this._terminalSelector} .${"xterm-fg-"}${blinkUnderlineName} { color: ${blinkBarName.css}; }`,
          safeStyleRule`${this._terminalSelector} .${"xterm-fg-"}${blinkUnderlineName}.${"xterm-dim"} { color: ${color.multiplyOpacity(blinkBarName).css}; }`,
          safeStyleRule`${this._terminalSelector} .${"xterm-bg-"}${blinkUnderlineName} { background-color: ${blinkBarName.css}; }`,
        ]);
      }
      styles = concatStyleSheets([
        styles,
        safeStyleRule`${this._terminalSelector} .${"xterm-fg-"}${257} { color: ${color.opaque(colors.background).css}; }`,
        safeStyleRule`${this._terminalSelector} .${"xterm-fg-"}${257}.${"xterm-dim"} { color: ${color.multiplyOpacity(color.opaque(colors.background)).css}; }`,
        safeStyleRule`${this._terminalSelector} .${"xterm-bg-"}${257} { background-color: ${colors.foreground.css}; }`,
      ]);
      setStyleTextContent(this._themeStyleElement, styles);
    }
    _setDefaultSpacing() {
      var defaultSpacing = this.dimensions.css.cell.width - this._widthCache.get("W", false, false);
      this._rowContainer.style.letterSpacing = `${defaultSpacing}px`;
      this._rowFactory.defaultSpacing = defaultSpacing;
    }
    handleDevicePixelRatioChange() {
      this._updateDimensions();
      this._widthCache.clear();
      this._setDefaultSpacing();
    }
    _refreshRowElements(cols, rows) {
      for (cols = this._rowElements.length; cols <= rows; cols++) {
        let element = this._document.createElement("div");
        this._rowContainer.appendChild(element);
        this._rowElements.push(element);
      }
      for (; this._rowElements.length > rows;)
        this._rowContainer.removeChild(this._rowElements.pop());
    }
    handleResize(cols, rows) {
      this._refreshRowElements(cols, rows);
      this._updateDimensions();
      this.handleSelectionChanged(
        this._selectionRenderModel.selectionStart,
        this._selectionRenderModel.selectionEnd,
        this._selectionRenderModel.columnSelectMode
      );
    }
    handleCharSizeChanged() {
      this._updateDimensions();
      this._widthCache.clear();
      this._setDefaultSpacing();
    }
    handleBlur() {
      this._rowContainer.classList.remove("xterm-focus");
      this.renderRows(0, this._bufferService.rows - 1);
    }
    handleFocus() {
      this._rowContainer.classList.add("xterm-focus");
      this.renderRows(this._bufferService.buffer.y, this._bufferService.buffer.y);
    }
    handleSelectionChanged(selectionStart, selectionEnd, columnSelectMode) {
      this._selectionContainer.replaceChildren();
      this._rowFactory.handleSelectionChanged(selectionStart, selectionEnd, columnSelectMode);
      this.renderRows(0, this._bufferService.rows - 1);
      if (
        selectionStart &&
        selectionEnd &&
        (this._selectionRenderModel.update(
          this._terminal,
          selectionStart,
          selectionEnd,
          columnSelectMode
        ),
        this._selectionRenderModel.hasSelection)
      ) {
        var viewportStartRow = this._selectionRenderModel.viewportStartRow,
          viewportEndRow = this._selectionRenderModel.viewportEndRow,
          viewportCappedStartRow = this._selectionRenderModel.viewportCappedStartRow,
          viewportCappedEndRow = this._selectionRenderModel.viewportCappedEndRow,
          documentFragment = this._document.createDocumentFragment();
        if (columnSelectMode) {
          columnSelectMode = selectionStart[0] > selectionEnd[0];
          documentFragment.appendChild(
            this._createSelectionElement(
              viewportCappedStartRow,
              columnSelectMode ? selectionEnd[0] : selectionStart[0],
              columnSelectMode ? selectionStart[0] : selectionEnd[0],
              viewportCappedEndRow - viewportCappedStartRow + 1
            )
          );
        } else {
          documentFragment.appendChild(
            this._createSelectionElement(
              viewportCappedStartRow,
              viewportStartRow === viewportCappedStartRow ? selectionStart[0] : 0,
              viewportCappedStartRow === viewportEndRow ? selectionEnd[0] : this._bufferService.cols
            )
          );
          documentFragment.appendChild(
            this._createSelectionElement(
              viewportCappedStartRow + 1,
              0,
              this._bufferService.cols,
              viewportCappedEndRow - viewportCappedStartRow - 1
            )
          );
          if (viewportCappedStartRow !== viewportCappedEndRow) {
            documentFragment.appendChild(
              this._createSelectionElement(
                viewportCappedEndRow,
                0,
                viewportEndRow === viewportCappedEndRow ? selectionEnd[0] : this._bufferService.cols
              )
            );
          }
        }
        this._selectionContainer.appendChild(documentFragment);
      }
    }
    _createSelectionElement(row, startCol, endCol, rowCount = 1) {
      var element = this._document.createElement("div"),
        left = startCol * this.dimensions.css.cell.width;
      startCol = this.dimensions.css.cell.width * (endCol - startCol);
      if (left + startCol > this.dimensions.css.canvas.width) {
        startCol = this.dimensions.css.canvas.width - left;
      }
      element.style.height = `${rowCount * this.dimensions.css.cell.height}px`;
      element.style.top = `${row * this.dimensions.css.cell.height}px`;
      element.style.left = `${left}px`;
      element.style.width = `${startCol}px`;
      return element;
    }
    handleCursorMove() {}
    _handleOptionsChanged() {
      this._updateDimensions();
      this._injectCss(this._themeService.colors);
      setWidthCacheFont(
        this._widthCache,
        this._optionsService.rawOptions.fontFamily,
        this._optionsService.rawOptions.fontSize,
        this._optionsService.rawOptions.fontWeight,
        this._optionsService.rawOptions.fontWeightBold
      );
      this._setDefaultSpacing();
    }
    clear() {
      for (let rowElement of this._rowElements) rowElement.replaceChildren();
    }
    renderRows(startRow, endRow) {
      for (
        var buffer = this._bufferService.buffer,
          cursorRow = buffer.ybase + buffer.y,
          cursorCol = Math.min(buffer.x, this._bufferService.cols - 1),
          cursorBlink =
            this._coreService.decPrivateModes.cursorBlink ??
            this._optionsService.rawOptions.cursorBlink,
          cursorStyle =
            this._coreService.decPrivateModes.cursorStyle ??
            this._optionsService.rawOptions.cursorStyle,
          cursorInactiveStyle = this._optionsService.rawOptions.cursorInactiveStyle;
        startRow <= endRow;
        startRow++
      ) {
        let bufferRow = startRow + buffer.ydisp,
          rowElement = this._rowElements[startRow],
          lineData = buffer.lines.get(bufferRow);
        if (!rowElement || !lineData) break;
        rowElement.replaceChildren(
          ...createDomRendererRow(
            this._rowFactory,
            lineData,
            bufferRow,
            bufferRow === cursorRow,
            cursorStyle,
            cursorInactiveStyle,
            cursorCol,
            cursorBlink,
            this.dimensions.css.cell.width,
            this._widthCache,
            -1,
            -1
          )
        );
      }
    }
    get _terminalSelector() {
      return `.xterm-dom-renderer-owner-${this._terminalClass}`;
    }
    _handleLinkHover(linkEvent) {
      this._setCellUnderline(
        linkEvent.x1,
        linkEvent.x2,
        linkEvent.y1,
        linkEvent.y2,
        linkEvent.cols,
        true
      );
    }
    _handleLinkLeave(linkEvent) {
      this._setCellUnderline(
        linkEvent.x1,
        linkEvent.x2,
        linkEvent.y1,
        linkEvent.y2,
        linkEvent.cols,
        false
      );
    }
    _setCellUnderline(startCol, endCol, startRow, endRow, cols, showUnderline) {
      if (startRow < 0) {
        startCol = 0;
      }
      if (endRow < 0) {
        endCol = 0;
      }
      var buffer = this._bufferService.rows - 1;
      startRow = Math.max(Math.min(startRow, buffer), 0);
      endRow = Math.max(Math.min(endRow, buffer), 0);
      cols = Math.min(cols, this._bufferService.cols);
      buffer = this._bufferService.buffer;
      var cursorRow = buffer.ybase + buffer.y,
        cursorCol = Math.min(buffer.x, cols - 1),
        cursorBlink = this._optionsService.rawOptions.cursorBlink,
        cursorStyle = this._optionsService.rawOptions.cursorStyle,
        cursorInactiveStyle = this._optionsService.rawOptions.cursorInactiveStyle;
      for (let row = startRow; row <= endRow; ++row) {
        let bufferRow = row + buffer.ydisp,
          rowElement = this._rowElements[row],
          lineData = buffer.lines.get(bufferRow);
        if (!rowElement || !lineData) break;
        rowElement.replaceChildren(
          ...createDomRendererRow(
            this._rowFactory,
            lineData,
            bufferRow,
            bufferRow === cursorRow,
            cursorStyle,
            cursorInactiveStyle,
            cursorCol,
            cursorBlink,
            this.dimensions.css.cell.width,
            this._widthCache,
            showUnderline ? (row === startRow ? startCol : 0) : -1,
            showUnderline ? (row === endRow ? endCol : cols) - 1 : -1
          )
        );
      }
    }
  };
  Ha(
    [
      La(7, IInstantiationService),
      La(8, ICharSizeService),
      La(9, IOptionsService),
      La(10, IBufferService),
      La(11, ICoreService),
      La(12, ICoreBrowserService),
      La(13, IThemeService),
    ],
    DomRenderer
  );
  CharSizeService = class extends Disposable2 {
    get hasValidSize() {
      return this.width > 0 && this.height > 0;
    }
    constructor(doc, parentElement, _optionsService) {
      super();
      this._optionsService = _optionsService;
      this.height = this.width = 0;
      this._onCharSizeChange = this._register(new Emitter2());
      this.onCharSizeChange = this._onCharSizeChange.event;
      try {
        this._measureStrategy = this._register(
          new TextMetricsMeasureStrategy(this._optionsService)
        );
      } catch {
        this._measureStrategy = this._register(
          new DomMeasureStrategy(doc, parentElement, this._optionsService)
        );
      }
      this._register(
        this._optionsService.onMultipleOptionChange(["fontFamily", "fontSize"], () =>
          this.measure()
        )
      );
    }
    measure() {
      var result = this._measureStrategy.measure();
      if (result.width !== this.width || result.height !== this.height) {
        this.width = result.width;
        this.height = result.height;
        this._onCharSizeChange.fire();
      }
    }
  };
  Ha([La(2, IOptionsService)], CharSizeService);
  BaseMeasureStrategy = class BaseMeasureStrategyImpl extends Disposable2 {
    constructor() {
      super(...arguments);
      this._result = {
        width: 0,
        height: 0,
      };
    }
    _validateAndSet(width, height) {
      if (width !== undefined && width > 0 && height !== undefined && height > 0) {
        this._result.width = width;
        this._result.height = height;
      }
    }
  };
  DomMeasureStrategy = class DomMeasureStrategyImpl extends BaseMeasureStrategy {
    constructor(_document, _parentElement, _optionsService) {
      super();
      this._document = _document;
      this._parentElement = _parentElement;
      this._optionsService = _optionsService;
      this._measureElement = this._document.createElement("span");
      this._measureElement.classList.add("xterm-char-measure-element");
      this._measureElement.textContent = "W".repeat(32);
      this._measureElement.setAttribute("aria-hidden", "true");
      this._measureElement.style.whiteSpace = "pre";
      this._measureElement.style.fontKerning = "none";
      this._parentElement.appendChild(this._measureElement);
    }
    measure() {
      this._measureElement.style.fontFamily = this._optionsService.rawOptions.fontFamily;
      this._measureElement.style.fontSize = `${this._optionsService.rawOptions.fontSize}px`;
      this._validateAndSet(
        Number(this._measureElement.offsetWidth) / 32,
        Number(this._measureElement.offsetHeight)
      );
      return this._result;
    }
  };
  TextMetricsMeasureStrategy = class TextMetricsMeasureStrategyImpl extends BaseMeasureStrategy {
    constructor(_optionsService) {
      super();
      this._optionsService = _optionsService;
      this.JSC$13439__canvas = new OffscreenCanvas(100, 100);
      this.JSC$13439__ctx = this.JSC$13439__canvas.getContext("2d");
      var metrics = this.JSC$13439__ctx.measureText("W");
      if (!(
        "width" in metrics &&
        "fontBoundingBoxAscent" in metrics &&
        "fontBoundingBoxDescent" in metrics
      ))
        throw Error("Required font metrics not supported");
    }
    measure() {
      this.JSC$13439__ctx.font = `${this._optionsService.rawOptions.fontSize}px ${this._optionsService.rawOptions.fontFamily}`;
      var metrics = this.JSC$13439__ctx.measureText("W");
      this._validateAndSet(
        metrics.width,
        metrics.fontBoundingBoxAscent + metrics.fontBoundingBoxDescent
      );
      return this._result;
    }
  };
  CoreBrowserService = class extends Disposable2 {
    constructor(JSC$13443__textarea, _window, mainDocument) {
      super();
      this.JSC$13443__textarea = JSC$13443__textarea;
      this._window = _window;
      this.mainDocument = mainDocument;
      this._isFocused = false;
      this._cachedIsFocused = undefined;
      this.JSC$13443__onDprChange = this._register(new Emitter2());
      this.onDprChange = this.JSC$13443__onDprChange.event;
      this._onWindowChange = this._register(new Emitter2());
      this.onWindowChange = this._onWindowChange.event;
      this._screenDprMonitor = this._register(new ScreenDprMonitor(this._window));
      this._register(
        this.onWindowChange((_parentWindow) => {
          var _screenDprMonitor = this._screenDprMonitor;
          _screenDprMonitor._parentWindow = _parentWindow;
          _screenDprMonitor._setWindowResizeListener();
          _screenDprMonitor._setDprAndFireIfDiffers();
        })
      );
      this._register(
        VsEvent.forward(this._screenDprMonitor.onDprChange, this.JSC$13443__onDprChange)
      );
      this._register(
        addDisposableListener(this.JSC$13443__textarea, "focus", () => (this._isFocused = true))
      );
      this._register(
        addDisposableListener(this.JSC$13443__textarea, "blur", () => (this._isFocused = false))
      );
    }
    get window() {
      return this._window;
    }
    set window(_window) {
      if (this._window !== _window) {
        this._window = _window;
        this._onWindowChange.fire(this._window);
      }
    }
    get dpr() {
      return this.window.devicePixelRatio;
    }
    get isFocused() {
      if (this._cachedIsFocused === undefined) {
        this._cachedIsFocused =
          this._isFocused && this.JSC$13443__textarea.ownerDocument.hasFocus();
        queueMicrotask(() => (this._cachedIsFocused = undefined));
      }
      return this._cachedIsFocused;
    }
  };
  ScreenDprMonitor = class ScreenDprMonitorImpl extends Disposable2 {
    constructor(_parentWindow) {
      super();
      this._parentWindow = _parentWindow;
      this._windowResizeListener = this._register(new MutableDisposable());
      this.JSC$13445__onDprChange = this._register(new Emitter2());
      this.onDprChange = this.JSC$13445__onDprChange.event;
      this._outerListener = () => this._setDprAndFireIfDiffers();
      this._currentDevicePixelRatio = this._parentWindow.devicePixelRatio;
      this._updateDpr();
      this._setWindowResizeListener();
      this._register(
        toDisposable(() => {
          if (this._resolutionMediaMatchList && this._outerListener) {
            this._resolutionMediaMatchList.removeListener(this._outerListener);
            this._outerListener = this._resolutionMediaMatchList = undefined;
          }
        })
      );
    }
    _setWindowResizeListener() {
      this._windowResizeListener.value = addDisposableListener(this._parentWindow, "resize", () =>
        this._setDprAndFireIfDiffers()
      );
    }
    _setDprAndFireIfDiffers() {
      if (this._parentWindow.devicePixelRatio !== this._currentDevicePixelRatio) {
        this.JSC$13445__onDprChange.fire(this._parentWindow.devicePixelRatio);
      }
      this._updateDpr();
    }
    _updateDpr() {
      if (this._outerListener) {
        this._resolutionMediaMatchList?.removeListener(this._outerListener);
        this._currentDevicePixelRatio = this._parentWindow.devicePixelRatio;
        this._resolutionMediaMatchList = this._parentWindow.matchMedia(
          `screen and (resolution: ${this._parentWindow.devicePixelRatio}dppx)`
        );
        this._resolutionMediaMatchList.addListener(this._outerListener);
      }
    }
  };
  LinkProviderService = class extends Disposable2 {
    constructor() {
      super();
      this.linkProviders = [];
      this._register(toDisposable(() => (this.linkProviders.length = 0)));
    }
    registerLinkProvider(linkProvider) {
      this.linkProviders.push(linkProvider);
      return {
        dispose: () => {
          var index = this.linkProviders.indexOf(linkProvider);
          if (index !== -1) {
            this.linkProviders.splice(index, 1);
          }
        },
      };
    }
  };
  MouseService = class {
    constructor(_renderService, _charSizeService) {
      this._renderService = _renderService;
      this._charSizeService = _charSizeService;
    }
    getCoords(event, element, colCount, rowCount, isSelection) {
      a: {
        var width = this._renderService.dimensions.css.cell.width,
          height = this._renderService.dimensions.css.cell.height,
          win = window;
        if (
          this._charSizeService.hasValidSize &&
          (event = getCoordsRelativeToElement(win, event, element))
        ) {
          event[0] = Math.ceil((event[0] + (isSelection ? width / 2 : 0)) / width);
          event[1] = Math.ceil(event[1] / height);
          event[0] = Math.min(Math.max(event[0], 1), colCount + (isSelection ? 1 : 0));
          event[1] = Math.min(Math.max(event[1], 1), rowCount);
          colCount = event;
          break a;
        }
        colCount = undefined;
      }
      return colCount;
    }
    getMouseReportCoords(event, element) {
      event = getCoordsRelativeToElement(window, event, element);
      if (this._charSizeService.hasValidSize) {
        event[0] = Math.min(
          Math.max(event[0], 0),
          this._renderService.dimensions.css.canvas.width - 1
        );
        event[1] = Math.min(
          Math.max(event[1], 0),
          this._renderService.dimensions.css.canvas.height - 1
        );
        return {
          col: Math.floor(event[0] / this._renderService.dimensions.css.cell.width),
          row: Math.floor(event[1] / this._renderService.dimensions.css.cell.height),
          x: Math.floor(event[0]),
          y: Math.floor(event[1]),
        };
      }
    }
  };
  Ha([La(0, IRenderService), La(1, ICharSizeService)], MouseService);
  RenderDebouncer = class {
    constructor(JSC$13456__renderCallback, _coreBrowserService) {
      this.JSC$13456__renderCallback = JSC$13456__renderCallback;
      this._coreBrowserService = _coreBrowserService;
      this._refreshCallbacks = [];
    }
    dispose() {
      if (this.JSC$13456__animationFrame) {
        this._coreBrowserService.window.cancelAnimationFrame(this.JSC$13456__animationFrame);
        this.JSC$13456__animationFrame = undefined;
      }
    }
    addRefreshCallback(callback) {
      this._refreshCallbacks.push(callback);
      if (!this.JSC$13456__animationFrame) {
        this.JSC$13456__animationFrame = this._coreBrowserService.window.requestAnimationFrame(() =>
          flushRenderDebouncer(this)
        );
      }
      return this.JSC$13456__animationFrame;
    }
    refresh(startRow, endRow, JSC$13456__rowCount) {
      this.JSC$13456__rowCount = JSC$13456__rowCount;
      startRow = startRow !== undefined ? startRow : 0;
      endRow = endRow !== undefined ? endRow : this.JSC$13456__rowCount - 1;
      this.JSC$13456__rowStart =
        this.JSC$13456__rowStart !== undefined
          ? Math.min(this.JSC$13456__rowStart, startRow)
          : startRow;
      this.JSC$13456__rowEnd =
        this.JSC$13456__rowEnd !== undefined ? Math.max(this.JSC$13456__rowEnd, endRow) : endRow;
      if (!this.JSC$13456__animationFrame) {
        this.JSC$13456__animationFrame = this._coreBrowserService.window.requestAnimationFrame(() =>
          flushRenderDebouncer(this)
        );
      }
    }
    _runRefreshCallbacks() {
      for (let callback of this._refreshCallbacks) callback(0);
      this._refreshCallbacks = [];
    }
  };
  browser = {};
  browser.isNode = typeof process !== "undefined" && "title" in process;
  userAgent3 = browser.isNode ? "node" : navigator.userAgent;
  platform2 = browser.isNode ? "node" : navigator.platform;
  browser.isFirefox = userAgent3.includes("Firefox");
  browser.isLegacyEdge = userAgent3.includes("Edge");
  browser.isSafari = /^((?!chrome|android).)*safari/i.test(userAgent3);
  browser.getSafariVersion = function () {
    if (!browser.isSafari) return 0;
    var match = userAgent3.match(/Version\/(\d+)/);
    return match === null || match.length < 2 ? 0 : parseInt(match[1]);
  };
  browser.isMac = ["Macintosh", "MacIntel", "MacPPC", "Mac68K"].includes(platform2);
  browser.isIpad = platform2 === "iPad";
  browser.isIphone = platform2 === "iPhone";
  browser.isWindows = ["Windows", "Win16", "Win32", "WinCE"].includes(platform2);
  browser.isLinux = platform2.indexOf("Linux") >= 0;
  browser.isChromeOS = /\bCrOS\b/.test(userAgent3);
  TaskQueue = class TaskQueueImpl {
    constructor() {
      this._tasks = [];
      this._i = 0;
    }
    enqueue(task) {
      this._tasks.push(task);
      scheduleTaskQueue(this);
    }
    flush() {
      for (; this._i < this._tasks.length;) {
        if (!this._tasks[this._i]()) this._i++;
      }
      this.clear();
    }
    clear() {
      if (this._idleCallback) {
        this._cancelCallback(this._idleCallback);
        this._idleCallback = undefined;
      }
      this._i = 0;
      this._tasks.length = 0;
    }
    _process(deadline) {
      this._idleCallback = undefined;
      for (
        var taskDuration,
          maxDuration = 0,
          remainingTime = deadline.timeRemaining(),
          nextRemainingTime;
        this._i < this._tasks.length;
      ) {
        taskDuration = performance.now();
        if (!this._tasks[this._i]()) {
          this._i++;
        }
        taskDuration = Math.max(1, performance.now() - taskDuration);
        maxDuration = Math.max(taskDuration, maxDuration);
        nextRemainingTime = deadline.timeRemaining();
        if (maxDuration * 1.5 > nextRemainingTime) {
          if (remainingTime - taskDuration < -20) {
            console.warn(
              `task queue exceeded allotted deadline by ${Math.abs(Math.round(remainingTime - taskDuration))}ms`
            );
          }
          scheduleTaskQueue(this);
          return;
        }
        remainingTime = nextRemainingTime;
      }
      this.clear();
    }
  };
  IdleTaskQueueFallback = class extends TaskQueue {
    _requestCallback(callback) {
      return setTimeout(() => callback(this._createDeadline(16)));
    }
    _cancelCallback(timeoutId) {
      clearTimeout(timeoutId);
    }
    _createDeadline(timeout) {
      var endTime = performance.now() + timeout;
      return {
        timeRemaining: () => Math.max(0, endTime - performance.now()),
      };
    }
  };
  IdleTaskQueue = class IdleTaskQueueImpl extends TaskQueue {
    _requestCallback(callback) {
      return requestIdleCallback(callback);
    }
    _cancelCallback(callbackId) {
      cancelIdleCallback(callbackId);
    }
  };
  PriorityTaskQueue =
    !browser.isNode && "requestIdleCallback" in window ? IdleTaskQueue : IdleTaskQueueFallback;
  DebouncedIdleTask = class {
    constructor() {
      this._queue = new PriorityTaskQueue();
    }
    set(task) {
      this._queue.clear();
      this._queue.enqueue(task);
    }
    flush() {
      this._queue.flush();
    }
  };
  RenderService = class extends Disposable2 {
    get dimensions() {
      return this._renderer.value.dimensions;
    }
    constructor(
      JSC$13479__rowCount,
      screenElement,
      _optionsService,
      _charSizeService,
      _coreService,
      decorationService,
      bufferService,
      _coreBrowserService,
      themeService
    ) {
      super();
      this.JSC$13479__rowCount = JSC$13479__rowCount;
      this._optionsService = _optionsService;
      this._charSizeService = _charSizeService;
      this._coreService = _coreService;
      this._coreBrowserService = _coreBrowserService;
      this._renderer = this._register(new MutableDisposable());
      this._pausedResizeTask = new DebouncedIdleTask();
      this._observerDisposable = this._register(new MutableDisposable());
      this._needsFullRefresh = this._isPaused = false;
      this._isNextRenderRedrawOnly = true;
      this._needsSelectionRefresh = false;
      this._canvasHeight = this._canvasWidth = 0;
      this._selectionState = {
        start: undefined,
        end: undefined,
        columnSelectMode: false,
      };
      this._onDimensionsChange = this._register(new Emitter2());
      this.onDimensionsChange = this._onDimensionsChange.event;
      this._onRenderedViewportChange = this._register(new Emitter2());
      this.onRenderedViewportChange = this._onRenderedViewportChange.event;
      this.JSC$13479__onRender = this._register(new Emitter2());
      this.onRender = this.JSC$13479__onRender.event;
      this._onRefreshRequest = this._register(new Emitter2());
      this.onRefreshRequest = this._onRefreshRequest.event;
      this._renderDebouncer = new RenderDebouncer((start, end) => {
        if (this._renderer.value) {
          if (this._coreService.decPrivateModes.synchronizedOutput) {
            bufferSyncOutputRows(this._syncOutputHandler, start, end);
          } else {
            start = Math.min(start, this.JSC$13479__rowCount - 1);
            end = Math.min(end, this.JSC$13479__rowCount - 1);
            this._renderer.value.renderRows(start, end);
            if (this._needsSelectionRefresh) {
              this._renderer.value.handleSelectionChanged(
                this._selectionState.start,
                this._selectionState.end,
                this._selectionState.columnSelectMode
              );
              this._needsSelectionRefresh = false;
            }
            if (!this._isNextRenderRedrawOnly) {
              this._onRenderedViewportChange.fire({
                start: start,
                end: end,
              });
            }
            this.JSC$13479__onRender.fire({
              start: start,
              end: end,
            });
            this._isNextRenderRedrawOnly = true;
          }
        }
      }, this._coreBrowserService);
      this._register(this._renderDebouncer);
      this._syncOutputHandler = new SyncOutputHandler(
        this._coreBrowserService,
        this._coreService,
        () => this._fullRefresh()
      );
      this._register(toDisposable(() => this._syncOutputHandler.dispose()));
      this._register(
        this._coreBrowserService.onDprChange(() => this.handleDevicePixelRatioChange())
      );
      this._register(bufferService.onResize(() => this._fullRefresh()));
      this._register(bufferService.buffers.onBufferActivate(() => this._renderer.value?.clear()));
      this._register(this._optionsService.onOptionChange(() => this._handleOptionsChanged()));
      this._register(this._charSizeService.onCharSizeChange(() => this.handleCharSizeChanged()));
      this._register(decorationService.onDecorationRegistered(() => this._fullRefresh()));
      this._register(decorationService.onDecorationRemoved(() => this._fullRefresh()));
      this._register(
        this._optionsService.onMultipleOptionChange(
          "customGlyphs drawBoldTextInBrightColors letterSpacing lineHeight fontFamily fontSize fontWeight fontWeightBold minimumContrastRatio rescaleOverlappingGlyphs".split(
            " "
          ),
          () => {
            this.clear();
            this.handleResize(bufferService.cols, bufferService.rows);
            this._fullRefresh();
          }
        )
      );
      this._register(
        this._optionsService.onMultipleOptionChange(["cursorBlink", "cursorStyle"], () =>
          this.refreshRows(bufferService.buffer.y, bufferService.buffer.y, true)
        )
      );
      this._register(themeService.onChangeColors(() => this._fullRefresh()));
      this._registerIntersectionObserver(this._coreBrowserService.window, screenElement);
      this._register(
        this._coreBrowserService.onWindowChange((win) =>
          this._registerIntersectionObserver(win, screenElement)
        )
      );
    }
    _registerIntersectionObserver(win, screenElement) {
      if ("IntersectionObserver" in win) {
        let intersectionObserver = new win.IntersectionObserver(
          (entries) => this._handleIntersectionChange(entries[entries.length - 1]),
          {
            threshold: 0,
          }
        );
        intersectionObserver.observe(screenElement);
        this._observerDisposable.value = toDisposable(() => intersectionObserver.disconnect());
      }
    }
    _handleIntersectionChange(entry) {
      if (!(
        (this._isPaused =
          entry.isIntersecting === undefined
            ? entry.intersectionRatio === 0
            : !entry.isIntersecting) || this._charSizeService.hasValidSize
      )) {
        this._charSizeService.measure();
      }
      if (!this._isPaused && this._needsFullRefresh) {
        this._pausedResizeTask.flush();
        this.refreshRows(0, this.JSC$13479__rowCount - 1);
        this._needsFullRefresh = false;
      }
    }
    refreshRows(startRow, endRow, isRedrawOnly = false) {
      if (this._isPaused) this._needsFullRefresh = true;
      else if (this._coreService.decPrivateModes.synchronizedOutput)
        bufferSyncOutputRows(this._syncOutputHandler, startRow, endRow);
      else {
        var bufferedRange = this._syncOutputHandler.flush();
        if (bufferedRange) {
          startRow = Math.min(startRow, bufferedRange.start);
          endRow = Math.max(endRow, bufferedRange.end);
        }
        if (!isRedrawOnly) {
          this._isNextRenderRedrawOnly = false;
        }
        this._renderDebouncer.refresh(startRow, endRow, this.JSC$13479__rowCount);
      }
    }
    resize(cols, JSC$13479__rowCount) {
      this.JSC$13479__rowCount = JSC$13479__rowCount;
      this._fireOnCanvasResize();
    }
    _handleOptionsChanged() {
      if (this._renderer.value) {
        this.refreshRows(0, this.JSC$13479__rowCount - 1);
        this._fireOnCanvasResize();
      }
    }
    _fireOnCanvasResize() {
      if (
        this._renderer.value &&
        (this._renderer.value.dimensions.css.canvas.width !== 0 ||
          this._renderer.value.dimensions.css.canvas.height !== 0)
      ) {
        this._onDimensionsChange.fire(this._renderer.value.dimensions);
      }
    }
    hasRenderer() {
      return !!this._renderer.value;
    }
    setRenderer(value) {
      this._renderer.value = value;
      if (this._renderer.value) {
        this._renderer.value.onRequestRedraw((range) =>
          this.refreshRows(range.start, range.end, true)
        );
        this._needsSelectionRefresh = true;
        this._fullRefresh();
      }
    }
    addRefreshCallback(callback) {
      return this._renderDebouncer.addRefreshCallback(callback);
    }
    _fullRefresh() {
      if (this._isPaused) {
        this._needsFullRefresh = true;
      } else {
        this.refreshRows(0, this.JSC$13479__rowCount - 1);
      }
    }
    clearTextureAtlas() {
      if (this._renderer.value) {
        this._renderer.value.clearTextureAtlas?.();
        this._fullRefresh();
      }
    }
    handleDevicePixelRatioChange() {
      this._charSizeService.measure();
      if (this._renderer.value) {
        this._renderer.value.handleDevicePixelRatioChange();
        this.refreshRows(0, this.JSC$13479__rowCount - 1);
      }
    }
    handleResize(cols, rows) {
      if (this._renderer.value) {
        if (this._isPaused) {
          this._pausedResizeTask.set(() => this._renderer.value?.handleResize(cols, rows));
        } else {
          this._renderer.value.handleResize(cols, rows);
        }
        this._fullRefresh();
      }
    }
    handleCharSizeChanged() {
      this._renderer.value?.handleCharSizeChanged();
    }
    handleBlur() {
      this._renderer.value?.handleBlur();
    }
    handleFocus() {
      this._renderer.value?.handleFocus();
    }
    handleSelectionChanged(start, end, columnSelectMode) {
      this._selectionState.start = start;
      this._selectionState.end = end;
      this._selectionState.columnSelectMode = columnSelectMode;
      this._renderer.value?.handleSelectionChanged(start, end, columnSelectMode);
    }
    handleCursorMove() {
      this._renderer.value?.handleCursorMove();
    }
    clear() {
      this._renderer.value?.clear();
    }
  };
  Ha(
    [
      La(2, IOptionsService),
      La(3, ICharSizeService),
      La(4, ICoreService),
      La(5, IDecorationService),
      La(6, IBufferService),
      La(7, ICoreBrowserService),
      La(8, IThemeService),
    ],
    RenderService
  );
  SyncOutputHandler = class SyncOutputHandlerImpl {
    constructor(_coreBrowserService, _coreService, _onTimeout) {
      this._coreBrowserService = _coreBrowserService;
      this._coreService = _coreService;
      this._onTimeout = _onTimeout;
      this._end = this.JSC$13481__start = 0;
      this._isBuffering = false;
    }
    flush() {
      if (this._timeout !== undefined) {
        this._coreBrowserService.window.clearTimeout(this._timeout);
        this._timeout = undefined;
      }
      if (this._isBuffering) {
        var range = {
          start: this.JSC$13481__start,
          end: this._end,
        };
        this._isBuffering = false;
        return range;
      }
    }
    dispose() {
      if (this._timeout !== undefined) {
        this._coreBrowserService.window.clearTimeout(this._timeout);
        this._timeout = undefined;
      }
    }
  };
  SelectionModel = class {
    constructor(_bufferService) {
      this._bufferService = _bufferService;
      this.isSelectAllActive = false;
      this.selectionStartLength = 0;
    }
    clearSelection() {
      this.selectionEnd = this.selectionStart = undefined;
      this.isSelectAllActive = false;
      this.selectionStartLength = 0;
    }
    get finalSelectionStart() {
      return this.isSelectAllActive
        ? [0, 0]
        : this.selectionEnd && this.selectionStart
          ? isSelectionReversed(this)
            ? this.selectionEnd
            : this.selectionStart
          : this.selectionStart;
    }
    get finalSelectionEnd() {
      if (this.isSelectAllActive)
        return [
          this._bufferService.cols,
          this._bufferService.buffer.ybase + this._bufferService.rows - 1,
        ];
      if (this.selectionStart) {
        if (!this.selectionEnd || isSelectionReversed(this)) {
          var endCol = this.selectionStart[0] + this.selectionStartLength;
          return endCol > this._bufferService.cols
            ? endCol % this._bufferService.cols === 0
              ? [
                  this._bufferService.cols,
                  this.selectionStart[1] + Math.floor(endCol / this._bufferService.cols) - 1,
                ]
              : [
                  endCol % this._bufferService.cols,
                  this.selectionStart[1] + Math.floor(endCol / this._bufferService.cols),
                ]
            : [endCol, this.selectionStart[1]];
        }
        return this.selectionStartLength && this.selectionEnd[1] === this.selectionStart[1]
          ? ((endCol = this.selectionStart[0] + this.selectionStartLength),
            endCol > this._bufferService.cols
              ? [
                  endCol % this._bufferService.cols,
                  this.selectionStart[1] + Math.floor(endCol / this._bufferService.cols),
                ]
              : [Math.max(endCol, this.selectionEnd[0]), this.selectionEnd[1]])
          : this.selectionEnd;
      }
    }
  };
  regExp3 = new RegExp(String.fromCharCode(160), "g");
  SelectionService = class extends Disposable2 {
    constructor(
      _element,
      _screenElement,
      JSC$13494__linkifier,
      _bufferService,
      _coreService,
      JSC$13494__mouseService,
      _optionsService,
      _renderService,
      _coreBrowserService
    ) {
      super();
      this._element = _element;
      this._screenElement = _screenElement;
      this.JSC$13494__linkifier = JSC$13494__linkifier;
      this._bufferService = _bufferService;
      this._coreService = _coreService;
      this.JSC$13494__mouseService = JSC$13494__mouseService;
      this._optionsService = _optionsService;
      this._renderService = _renderService;
      this._coreBrowserService = _coreBrowserService;
      this._dragScrollAmount = 0;
      this._enabled = true;
      this.JSC$13494__workCell = new CellData();
      this._mouseDownTimeStamp = 0;
      this._oldHasSelection = false;
      this._oldSelectionEnd = this._oldSelectionStart = undefined;
      this._onLinuxMouseSelection = this._register(new Emitter2());
      this.onLinuxMouseSelection = this._onLinuxMouseSelection.event;
      this._onRedrawRequest = this._register(new Emitter2());
      this.onRequestRedraw = this._onRedrawRequest.event;
      this.JSC$13494__onSelectionChange = this._register(new Emitter2());
      this.onSelectionChange = this.JSC$13494__onSelectionChange.event;
      this.JSC$13494__onRequestScrollLines = this._register(new Emitter2());
      this.onRequestScrollLines = this.JSC$13494__onRequestScrollLines.event;
      this._mouseMoveListener = (event) => {
        event.stopImmediatePropagation();
        if (this._model.selectionStart) {
          var oldSelectionEnd = this._model.selectionEnd
            ? [this._model.selectionEnd[0], this._model.selectionEnd[1]]
            : null;
          this._model.selectionEnd = this._getMouseBufferCoords(event);
          if (this._model.selectionEnd) {
            if (this._activeSelectionMode === 2) {
              this._model.selectionEnd[0] =
                this._model.selectionEnd[1] < this._model.selectionStart[1]
                  ? 0
                  : this._bufferService.cols;
            } else {
              if (this._activeSelectionMode === 1) {
                this._selectToWordAt(this._model.selectionEnd);
              }
            }
            this._dragScrollAmount = this._getMouseEventScrollAmount(event);
            if (this._activeSelectionMode !== 3) {
              if (this._dragScrollAmount > 0) {
                this._model.selectionEnd[0] = this._bufferService.cols;
              } else {
                if (this._dragScrollAmount < 0) {
                  this._model.selectionEnd[0] = 0;
                }
              }
            }
            event = this._bufferService.buffer;
            if (
              this._model.selectionEnd[1] < event.lines.length &&
              (event = event.lines.get(this._model.selectionEnd[1])) &&
              event.hasWidth(this._model.selectionEnd[0]) === 0 &&
              this._model.selectionEnd[0] < this._bufferService.cols
            ) {
              this._model.selectionEnd[0]++;
            }
            if (!(
              oldSelectionEnd &&
              oldSelectionEnd[0] === this._model.selectionEnd[0] &&
              oldSelectionEnd[1] === this._model.selectionEnd[1]
            )) {
              this.refresh(true);
            }
          } else {
            this.refresh(true);
          }
        }
      };
      this._mouseUpListener = (event) => {
        var elapsedTime = event.timeStamp - this._mouseDownTimeStamp;
        this._removeMouseDownListeners();
        if (
          this.selectionText.length <= 1 &&
          elapsedTime < 500 &&
          event.altKey &&
          this._optionsService.rawOptions.altClickMovesCursor
        ) {
          if (
            this._bufferService.buffer.ybase === this._bufferService.buffer.ydisp &&
            (elapsedTime = this.JSC$13494__mouseService.getCoords(
              event,
              this._element,
              this._bufferService.cols,
              this._bufferService.rows,
              false
            )) &&
            elapsedTime[0] !== undefined &&
            elapsedTime[1] !== undefined
          ) {
            event = elapsedTime[0] - 1;
            elapsedTime = elapsedTime[1] - 1;
            var _bufferService = this._bufferService,
              applicationCursorKeys = this._coreService.decPrivateModes.applicationCursorKeys,
              cursorX = _bufferService.buffer.x,
              cursorY = _bufferService.buffer.y;
            if (_bufferService.buffer.hasScrollback)
              event =
                cursorY === elapsedTime
                  ? repeatSequence(
                      Math.abs(cursorX - event),
                      formatCursorSequence(cursorX > event ? "D" : "C", applicationCursorKeys)
                    )
                  : repeatSequence(
                      _bufferService.cols -
                        (cursorY > elapsedTime ? event : cursorX) +
                        (Math.abs(cursorY - elapsedTime) - 1) * _bufferService.cols +
                        1 +
                        ((cursorY > elapsedTime ? cursorX : event) - 1),
                      formatCursorSequence(cursorY > elapsedTime ? "D" : "C", applicationCursorKeys)
                    );
            else {
              var moveSequence = cursorX,
                currentY = cursorY;
              moveSequence =
                (buildVerticalMoveSequence(
                  currentY,
                  elapsedTime,
                  _bufferService,
                  applicationCursorKeys
                ).length === 0
                  ? ""
                  : repeatSequence(
                      getBufferTextRange(
                        moveSequence,
                        currentY,
                        moveSequence,
                        currentY - countWrappedLinesAbove(currentY, _bufferService),
                        false,
                        _bufferService
                      ).length,
                      formatCursorSequence("D", applicationCursorKeys)
                    )) +
                buildVerticalMoveSequence(
                  cursorY,
                  elapsedTime,
                  _bufferService,
                  applicationCursorKeys
                );
              currentY = cursorY;
              cursorY =
                buildVerticalMoveSequence(
                  currentY,
                  elapsedTime,
                  _bufferService,
                  applicationCursorKeys
                ).length > 0
                  ? elapsedTime - countWrappedLinesAbove(elapsedTime, _bufferService)
                  : currentY;
              currentY =
                buildVerticalMoveSequence(event, elapsedTime, _bufferService, applicationCursorKeys)
                  .length > 0
                  ? elapsedTime - countWrappedLinesAbove(elapsedTime, _bufferService)
                  : currentY;
              currentY =
                (cursorX < event && currentY <= elapsedTime) ||
                (cursorX >= event && currentY < elapsedTime)
                  ? "C"
                  : "D";
              event = repeatSequence(
                getBufferTextRange(
                  cursorX,
                  cursorY,
                  event,
                  elapsedTime,
                  currentY === "C",
                  _bufferService
                ).length,
                formatCursorSequence(currentY, applicationCursorKeys)
              );
              event = moveSequence + event;
            }
            this._coreService.triggerDataEvent(event, true);
          }
        } else this._fireEventIfSelectionChanged();
      };
      this._coreService.onUserInput(() => {
        if (this.hasSelection) {
          this.clearSelection();
        }
      });
      this._trimListener = this._bufferService.buffer.lines.onTrim((amount) =>
        this._handleTrim(amount)
      );
      this._register(
        this._bufferService.buffers.onBufferActivate((event) => this._handleBufferActivate(event))
      );
      this.enable();
      this._model = new SelectionModel(this._bufferService);
      this._activeSelectionMode = 0;
      this._register(
        toDisposable(() => {
          this._removeMouseDownListeners();
        })
      );
      this._register(
        this._bufferService.onResize((event) => {
          if (event.rowsChanged) {
            this.clearSelection();
          }
        })
      );
    }
    reset() {
      this.clearSelection();
    }
    disable() {
      this.clearSelection();
      this._enabled = false;
    }
    enable() {
      this._enabled = true;
    }
    get selectionStart() {
      return this._model.finalSelectionStart;
    }
    get selectionEnd() {
      return this._model.finalSelectionEnd;
    }
    get hasSelection() {
      var finalSelectionStart = this._model.finalSelectionStart,
        finalSelectionEnd = this._model.finalSelectionEnd;
      return finalSelectionStart && finalSelectionEnd
        ? finalSelectionStart[0] !== finalSelectionEnd[0] ||
            finalSelectionStart[1] !== finalSelectionEnd[1]
        : false;
    }
    get selectionText() {
      var selectionStart = this._model.finalSelectionStart,
        selectionEnd = this._model.finalSelectionEnd;
      if (!selectionStart || !selectionEnd) return "";
      var buffer = this._bufferService.buffer,
        lines = [];
      if (this._activeSelectionMode === 3) {
        if (selectionStart[0] === selectionEnd[0]) return "";
        var startCol = selectionStart[0] < selectionEnd[0] ? selectionStart[0] : selectionEnd[0],
          endCol = selectionStart[0] < selectionEnd[0] ? selectionEnd[0] : selectionStart[0];
        for (
          selectionStart = selectionStart[1];
          selectionStart <= selectionEnd[1];
          selectionStart++
        ) {
          var lineText = buffer.translateBufferLineToString(selectionStart, true, startCol, endCol);
          lines.push(lineText);
        }
      } else {
        lines.push(
          buffer.translateBufferLineToString(
            selectionStart[1],
            true,
            selectionStart[0],
            selectionStart[1] === selectionEnd[1] ? selectionEnd[0] : undefined
          )
        );
        for (startCol = selectionStart[1] + 1; startCol <= selectionEnd[1] - 1; startCol++) {
          endCol = buffer.lines.get(startCol);
          lineText = buffer.translateBufferLineToString(startCol, true);
          if (endCol?.isWrapped) lines[lines.length - 1] += lineText;
          else lines.push(lineText);
        }
        if (selectionStart[1] !== selectionEnd[1]) {
          selectionStart = buffer.lines.get(selectionEnd[1]);
          selectionEnd = buffer.translateBufferLineToString(
            selectionEnd[1],
            true,
            0,
            selectionEnd[0]
          );
          if (selectionStart && selectionStart.isWrapped) {
            lines[lines.length - 1] += selectionEnd;
          } else {
            lines.push(selectionEnd);
          }
        }
      }
      return lines
        .map((item) => item.replace(regExp3, " "))
        .join(browser.isWindows ? "\r\n" : "\n");
    }
    clearSelection() {
      this._model.clearSelection();
      this._removeMouseDownListeners();
      this.refresh();
      this.JSC$13494__onSelectionChange.fire();
    }
    refresh(isNewSelection) {
      if (!this._refreshAnimationFrame) {
        this._refreshAnimationFrame = this._coreBrowserService.window.requestAnimationFrame(() =>
          this._refresh()
        );
      }
      if (browser.isLinux && isNewSelection && this.selectionText.length) {
        this._onLinuxMouseSelection.fire(this.selectionText);
      }
    }
    _refresh() {
      this._refreshAnimationFrame = undefined;
      this._onRedrawRequest.fire({
        start: this._model.finalSelectionStart,
        end: this._model.finalSelectionEnd,
        columnSelectMode: this._activeSelectionMode === 3,
      });
    }
    _isClickInSelection(event) {
      event = this._getMouseBufferCoords(event);
      var finalSelectionStart = this._model.finalSelectionStart,
        finalSelectionEnd = this._model.finalSelectionEnd;
      return finalSelectionStart && finalSelectionEnd && event
        ? this._areCoordsInSelection(event, finalSelectionStart, finalSelectionEnd)
        : false;
    }
    isCellInSelection(col, row) {
      var finalSelectionStart = this._model.finalSelectionStart,
        finalSelectionEnd = this._model.finalSelectionEnd;
      return finalSelectionStart && finalSelectionEnd
        ? this._areCoordsInSelection([col, row], finalSelectionStart, finalSelectionEnd)
        : false;
    }
    _areCoordsInSelection(coords, start, end) {
      return (
        (coords[1] > start[1] && coords[1] < end[1]) ||
        (start[1] === end[1] &&
          coords[1] === start[1] &&
          coords[0] >= start[0] &&
          coords[0] < end[0]) ||
        (start[1] < end[1] && coords[1] === end[1] && coords[0] < end[0]) ||
        (start[1] < end[1] && coords[1] === start[1] && coords[0] >= start[0])
      );
    }
    _selectWordAtCursor(event, allowEmptyString) {
      var range = this.JSC$13494__linkifier.currentLink?.link?.range;
      return range
        ? ((this._model.selectionStart = [range.start.x - 1, range.start.y - 1]),
          (this._model.selectionStartLength = getRangeLength(range, this._bufferService.cols)),
          (this._model.selectionEnd = undefined),
          true)
        : (event = this._getMouseBufferCoords(event))
          ? (this._selectWordAt(event, allowEmptyString),
            (this._model.selectionEnd = undefined),
            true)
          : false;
    }
    selectAll() {
      this._model.isSelectAllActive = true;
      this.refresh();
      this.JSC$13494__onSelectionChange.fire();
    }
    selectLines(start, end) {
      this._model.clearSelection();
      start = Math.max(start, 0);
      end = Math.min(end, this._bufferService.buffer.lines.length - 1);
      this._model.selectionStart = [0, start];
      this._model.selectionEnd = [this._bufferService.cols, end];
      this.refresh();
      this.JSC$13494__onSelectionChange.fire();
    }
    _handleTrim(amount) {
      var _model = this._model;
      if (_model.selectionStart) {
        _model.selectionStart[1] -= amount;
      }
      if (_model.selectionEnd) {
        _model.selectionEnd[1] -= amount;
      }
      if (_model.selectionEnd && _model.selectionEnd[1] < 0) {
        _model.clearSelection();
        amount = true;
      } else {
        if (_model.selectionStart && _model.selectionStart[1] < 0) {
          _model.selectionStart[1] = 0;
        }
        amount = false;
      }
      if (amount) {
        this.refresh();
      }
    }
    _getMouseBufferCoords(event) {
      if (
        (event = this.JSC$13494__mouseService.getCoords(
          event,
          this._screenElement,
          this._bufferService.cols,
          this._bufferService.rows,
          true
        ))
      ) {
        event[0]--;
        event[1]--;
        event[1] += this._bufferService.buffer.ydisp;
        return event;
      }
    }
    _getMouseEventScrollAmount(event) {
      event = getCoordsRelativeToElement(
        this._coreBrowserService.window,
        event,
        this._screenElement
      )[1];
      var height = this._renderService.dimensions.css.canvas.height;
      if (event >= 0 && event <= height) return 0;
      if (event > height) {
        event -= height;
      }
      event = Math.min(Math.max(event, -50), 50);
      event /= 50;
      return event / Math.abs(event) + Math.round(event * 14);
    }
    shouldForceSelection(event) {
      return browser.isMac
        ? event.altKey && this._optionsService.rawOptions.macOptionClickForcesSelection
        : event.shiftKey;
    }
    handleMouseDown(event) {
      this._mouseDownTimeStamp = event.timeStamp;
      if ((event.button !== 2 || !this.hasSelection) && event.button === 0) {
        if (!this._enabled) {
          if (!this.shouldForceSelection(event)) return;
          event.stopPropagation();
        }
        event.preventDefault();
        this._dragScrollAmount = 0;
        if (this._enabled && event.shiftKey) {
          this._handleIncrementalClick(event);
        } else {
          if (event.detail === 1) {
            this._handleSingleClick(event);
          } else {
            if (event.detail === 2) {
              this._handleDoubleClick(event);
            } else {
              if (event.detail === 3) {
                this._handleTripleClick(event);
              }
            }
          }
        }
        this._addMouseDownListeners();
        this.refresh(true);
      }
    }
    _addMouseDownListeners() {
      if (this._screenElement.ownerDocument) {
        this._screenElement.ownerDocument.addEventListener("mousemove", this._mouseMoveListener);
        this._screenElement.ownerDocument.addEventListener("mouseup", this._mouseUpListener);
      }
      this._dragScrollIntervalTimer = this._coreBrowserService.window.setInterval(
        () => this._dragScroll(),
        50
      );
    }
    _removeMouseDownListeners() {
      if (this._screenElement.ownerDocument) {
        this._screenElement.ownerDocument.removeEventListener("mousemove", this._mouseMoveListener);
        this._screenElement.ownerDocument.removeEventListener("mouseup", this._mouseUpListener);
      }
      this._coreBrowserService.window.clearInterval(this._dragScrollIntervalTimer);
      this._dragScrollIntervalTimer = undefined;
    }
    _handleIncrementalClick(event) {
      if (this._model.selectionStart) {
        this._model.selectionEnd = this._getMouseBufferCoords(event);
      }
    }
    _handleSingleClick(event) {
      this._model.selectionStartLength = 0;
      this._model.isSelectAllActive = false;
      this._activeSelectionMode = this.shouldColumnSelect(event) ? 3 : 0;
      this._model.selectionStart = this._getMouseBufferCoords(event);
      if (this._model.selectionStart) {
        this._model.selectionEnd = undefined;
        if (
          (event = this._bufferService.buffer.lines.get(this._model.selectionStart[1])) &&
          event.length !== this._model.selectionStart[0] &&
          event.hasWidth(this._model.selectionStart[0]) === 0
        ) {
          this._model.selectionStart[0]++;
        }
      }
    }
    _handleDoubleClick(event) {
      if (this._selectWordAtCursor(event, true)) {
        this._activeSelectionMode = 1;
      }
    }
    _handleTripleClick(event) {
      if ((event = this._getMouseBufferCoords(event))) {
        this._activeSelectionMode = 2;
        this._selectLineAt(event[1]);
      }
    }
    shouldColumnSelect(event) {
      return (
        event.altKey &&
        !(browser.isMac && this._optionsService.rawOptions.macOptionClickForcesSelection)
      );
    }
    _dragScroll() {
      if (this._model.selectionEnd && this._model.selectionStart && this._dragScrollAmount) {
        this.JSC$13494__onRequestScrollLines.fire({
          amount: this._dragScrollAmount,
          suppressScrollEvent: false,
        });
        let buffer = this._bufferService.buffer;
        if (this._dragScrollAmount > 0) {
          if (this._activeSelectionMode !== 3) {
            this._model.selectionEnd[0] = this._bufferService.cols;
          }
          this._model.selectionEnd[1] = Math.min(
            buffer.ydisp + this._bufferService.rows,
            buffer.lines.length - 1
          );
        } else {
          if (this._activeSelectionMode !== 3) {
            this._model.selectionEnd[0] = 0;
          }
          this._model.selectionEnd[1] = buffer.ydisp;
        }
        this.refresh();
      }
    }
    _fireEventIfSelectionChanged() {
      var finalSelectionStart = this._model.finalSelectionStart,
        finalSelectionEnd = this._model.finalSelectionEnd,
        hasSelection =
          !!finalSelectionStart &&
          !!finalSelectionEnd &&
          (finalSelectionStart[0] !== finalSelectionEnd[0] ||
            finalSelectionStart[1] !== finalSelectionEnd[1]);
      if (hasSelection) {
        if (finalSelectionStart && finalSelectionEnd) {
          if (!(
            this._oldSelectionStart &&
            this._oldSelectionEnd &&
            finalSelectionStart[0] === this._oldSelectionStart[0] &&
            finalSelectionStart[1] === this._oldSelectionStart[1] &&
            finalSelectionEnd[0] === this._oldSelectionEnd[0] &&
            finalSelectionEnd[1] === this._oldSelectionEnd[1]
          )) {
            this._fireOnSelectionChange(finalSelectionStart, finalSelectionEnd, hasSelection);
          }
        }
      } else {
        if (this._oldHasSelection) {
          this._fireOnSelectionChange(finalSelectionStart, finalSelectionEnd, hasSelection);
        }
      }
    }
    _fireOnSelectionChange(_oldSelectionStart, _oldSelectionEnd, _oldHasSelection) {
      this._oldSelectionStart = _oldSelectionStart;
      this._oldSelectionEnd = _oldSelectionEnd;
      this._oldHasSelection = _oldHasSelection;
      this.JSC$13494__onSelectionChange.fire();
    }
    _handleBufferActivate(event) {
      this.clearSelection();
      this._trimListener.dispose();
      this._trimListener = event.activeBuffer.lines.onTrim((amount) => this._handleTrim(amount));
    }
    _convertViewportColToCharacterIndex(bufferLine, viewportCol) {
      var charIndex = viewportCol;
      for (let d = 0; viewportCol >= d; d++) {
        let length = bufferLine.loadCell(d, this.JSC$13494__workCell).getChars().length;
        if (this.JSC$13494__workCell.getWidth() === 0) {
          charIndex--;
        } else {
          if (length > 1 && viewportCol !== d) {
            charIndex += length - 1;
          }
        }
      }
      return charIndex;
    }
    setSelection(col, row, selectionStartLength) {
      this._model.clearSelection();
      this._removeMouseDownListeners();
      this._model.selectionStart = [col, row];
      this._model.selectionStartLength = selectionStartLength;
      this.refresh();
      this._fireEventIfSelectionChanged();
    }
    rightClickSelect(event) {
      if (!this._isClickInSelection(event)) {
        if (this._selectWordAtCursor(event, false)) {
          this.refresh(true);
        }
        this._fireEventIfSelectionChanged();
      }
    }
    _getWordAt(coords, allowEmptyString, followLeft = true, followRight = true) {
      if (!(coords[0] >= this._bufferService.cols)) {
        var buffer = this._bufferService.buffer,
          bufferLine = buffer.lines.get(coords[1]);
        if (bufferLine) {
          var lineText = buffer.translateBufferLineToString(coords[1], false),
            startIndex = this._convertViewportColToCharacterIndex(bufferLine, coords[0]),
            endIndex = startIndex,
            start = coords[0] - startIndex,
            length2 = 0,
            rightWideOffset = 0,
            leftExtraChars = 0,
            rightExtraChars = 0;
          if (lineText.charAt(startIndex) === " ") {
            for (; startIndex > 0 && lineText.charAt(startIndex - 1) === " ";) startIndex--;
            for (; endIndex < lineText.length && lineText.charAt(endIndex + 1) === " ";) endIndex++;
          } else {
            var leftCol = coords[0];
            let rightCol = coords[0];
            if (bufferLine.getWidth(leftCol) === 0) {
              length2++;
              leftCol--;
            }
            if (bufferLine.getWidth(rightCol) === 2) {
              rightWideOffset++;
              rightCol++;
            }
            var length = bufferLine.getString(rightCol).length;
            if (length > 1) {
              rightExtraChars += length - 1;
              endIndex += length - 1;
            }
            for (
              ;
              leftCol > 0 &&
              startIndex > 0 &&
              !this._isCharWordSeparator(
                bufferLine.loadCell(leftCol - 1, this.JSC$13494__workCell)
              );
            ) {
              bufferLine.loadCell(leftCol - 1, this.JSC$13494__workCell);
              length = this.JSC$13494__workCell.getChars().length;
              if (this.JSC$13494__workCell.getWidth() === 0) {
                length2++;
                leftCol--;
              } else if (length > 1) {
                leftExtraChars += length - 1;
                startIndex -= length - 1;
              }
              startIndex--;
              leftCol--;
            }
            for (
              ;
              rightCol < bufferLine.length &&
              endIndex + 1 < lineText.length &&
              !this._isCharWordSeparator(
                bufferLine.loadCell(rightCol + 1, this.JSC$13494__workCell)
              );
            ) {
              bufferLine.loadCell(rightCol + 1, this.JSC$13494__workCell);
              leftCol = this.JSC$13494__workCell.getChars().length;
              if (this.JSC$13494__workCell.getWidth() === 2) {
                rightWideOffset++;
                rightCol++;
              } else if (leftCol > 1) {
                rightExtraChars += leftCol - 1;
                endIndex += leftCol - 1;
              }
              endIndex++;
              rightCol++;
            }
          }
          endIndex++;
          start = startIndex + start - length2 + leftExtraChars;
          length2 = Math.min(
            this._bufferService.cols,
            endIndex - startIndex + length2 + rightWideOffset - leftExtraChars - rightExtraChars
          );
          if (allowEmptyString || lineText.slice(startIndex, endIndex).trim() !== "") {
            if (
              followLeft &&
              start === 0 &&
              bufferLine.getCodePoint(0) !== 32 &&
              (allowEmptyString = buffer.lines.get(coords[1] - 1)) &&
              bufferLine.isWrapped &&
              allowEmptyString.getCodePoint(this._bufferService.cols - 1) !== 32 &&
              (allowEmptyString = this._getWordAt(
                [this._bufferService.cols - 1, coords[1] - 1],
                false,
                true,
                false
              ))
            ) {
              allowEmptyString = this._bufferService.cols - allowEmptyString.start;
              start -= allowEmptyString;
              length2 += allowEmptyString;
            }
            if (
              followRight &&
              start + length2 === this._bufferService.cols &&
              bufferLine.getCodePoint(this._bufferService.cols - 1) !== 32
            ) {
              followRight = buffer.lines.get(coords[1] + 1);
              if (
                followRight?.isWrapped &&
                followRight.getCodePoint(0) !== 32 &&
                (coords = this._getWordAt([0, coords[1] + 1], false, false, true))
              )
                length2 += coords.length;
            }
            return {
              start: start,
              length: length2,
            };
          }
        }
      }
    }
    _selectWordAt(coords, allowEmptyString) {
      if ((allowEmptyString = this._getWordAt(coords, allowEmptyString))) {
        for (; allowEmptyString.start < 0;) {
          allowEmptyString.start += this._bufferService.cols;
          coords[1]--;
        }
        this._model.selectionStart = [allowEmptyString.start, coords[1]];
        this._model.selectionStartLength = allowEmptyString.length;
      }
    }
    _selectToWordAt(coords) {
      var wordRange = this._getWordAt(coords, true);
      if (wordRange) {
        for (coords = coords[1]; wordRange.start < 0;) {
          wordRange.start += this._bufferService.cols;
          coords--;
        }
        if (!isSelectionReversed(this._model))
          for (; wordRange.start + wordRange.length > this._bufferService.cols;) {
            wordRange.length -= this._bufferService.cols;
            coords++;
          }
        this._model.selectionEnd = [
          isSelectionReversed(this._model) ? wordRange.start : wordRange.start + wordRange.length,
          coords,
        ];
      }
    }
    _isCharWordSeparator(cell) {
      return cell.getWidth() === 0
        ? false
        : this._optionsService.rawOptions.wordSeparator.indexOf(cell.getChars()) >= 0;
    }
    _selectLineAt(line) {
      line = this._bufferService.buffer.getWrappedRangeForLine(line);
      var range = {
        start: {
          x: 0,
          y: line.first,
        },
        end: {
          x: this._bufferService.cols - 1,
          y: line.last,
        },
      };
      this._model.selectionStart = [0, line.first];
      this._model.selectionEnd = undefined;
      this._model.selectionStartLength = getRangeLength(range, this._bufferService.cols);
    }
  };
  Ha(
    [
      La(3, IBufferService),
      La(4, ICoreService),
      La(5, IMouseService),
      La(6, IOptionsService),
      La(7, IRenderService),
      La(8, ICoreBrowserService),
    ],
    SelectionService
  );
  TwoKeyMap = class {
    constructor() {
      this._data = {};
    }
    set(key1, key2, value) {
      if (!this._data[key1]) {
        this._data[key1] = {};
      }
      this._data[key1][key2] = value;
    }
    get(key1, key2) {
      return this._data[key1] ? this._data[key1][key2] : undefined;
    }
    clear() {
      this._data = {};
    }
  };
  ColorContrastCache = class {
    constructor() {
      this.JSC$13500__color = new TwoKeyMap();
      this._css = new TwoKeyMap();
    }
    setCss(color1, color2, value) {
      this._css.set(color1, color2, value);
    }
    getCss(color1, color2) {
      return this._css.get(color1, color2);
    }
    setColor(color1, color2, value) {
      this.JSC$13500__color.set(color1, color2, value);
    }
    getColor(color1, color2) {
      return this.JSC$13500__color.get(color1, color2);
    }
    clear() {
      this.JSC$13500__color.clear();
      this._css.clear();
    }
  };
  p5b = Object;
  freeze2 = p5b.freeze;
  ansi256Colors = [
    cssColor.toColor("#2e3436"),
    cssColor.toColor("#cc0000"),
    cssColor.toColor("#4e9a06"),
    cssColor.toColor("#c4a000"),
    cssColor.toColor("#3465a4"),
    cssColor.toColor("#75507b"),
    cssColor.toColor("#06989a"),
    cssColor.toColor("#d3d7cf"),
    cssColor.toColor("#555753"),
    cssColor.toColor("#ef2929"),
    cssColor.toColor("#8ae234"),
    cssColor.toColor("#fce94f"),
    cssColor.toColor("#729fcf"),
    cssColor.toColor("#ad7fa8"),
    cssColor.toColor("#34e2e2"),
    cssColor.toColor("#eeeeec"),
  ];
  ansiCubeChannelValues = [0, 95, 135, 175, 215, 255];
  for (let a = 0; a < 216; a++) {
    let red = ansiCubeChannelValues[((a / 36) % 6) | 0],
      green = ansiCubeChannelValues[((a / 6) % 6) | 0],
      blue = ansiCubeChannelValues[a % 6];
    ansi256Colors.push({
      css: colorChannels.toCss(red, green, blue),
      rgba: colorChannels.toRgba(red, green, blue),
    });
  }
  for (let a = 0; a < 24; a++) {
    let gray = 8 + a * 10;
    ansi256Colors.push({
      css: colorChannels.toCss(gray, gray, gray),
      rgba: colorChannels.toRgba(gray, gray, gray),
    });
  }
  _ansiColors = freeze2.call(p5b, ansi256Colors);
  foreground = cssColor.toColor("#ffffff");
  background = cssColor.toColor("#000000");
  cursor = cssColor.toColor("#ffffff");
  selectionBackgroundTransparent = {
    css: "rgba(255, 255, 255, 0.3)",
    rgba: 4294967117,
  };
  ThemeService = class extends Disposable2 {
    get colors() {
      return this._colors;
    }
    constructor(_optionsService) {
      super();
      this._optionsService = _optionsService;
      this._contrastCache = new ColorContrastCache();
      this._halfContrastCache = new ColorContrastCache();
      this._onChangeColors = this._register(new Emitter2());
      this.onChangeColors = this._onChangeColors.event;
      this._colors = {
        foreground: foreground,
        background: background,
        cursor: cursor,
        cursorAccent: background,
        selectionForeground: undefined,
        selectionBackgroundTransparent: selectionBackgroundTransparent,
        selectionBackgroundOpaque: color.blend(background, selectionBackgroundTransparent),
        selectionInactiveBackgroundTransparent: selectionBackgroundTransparent,
        selectionInactiveBackgroundOpaque: color.blend(background, selectionBackgroundTransparent),
        scrollbarSliderBackground: color.opacity(foreground, 0.2),
        scrollbarSliderHoverBackground: color.opacity(foreground, 0.4),
        scrollbarSliderActiveBackground: color.opacity(foreground, 0.5),
        overviewRulerBorder: foreground,
        ansi: _ansiColors.slice(),
        contrastCache: this._contrastCache,
        halfContrastCache: this._halfContrastCache,
      };
      this._updateRestoreColors();
      this._setTheme(this._optionsService.rawOptions.theme);
      this._register(
        this._optionsService.onSpecificOptionChange("minimumContrastRatio", () =>
          this._contrastCache.clear()
        )
      );
      this._register(
        this._optionsService.onSpecificOptionChange("theme", () =>
          this._setTheme(this._optionsService.rawOptions.theme)
        )
      );
    }
    _setTheme(theme = {}) {
      var _colors = this._colors;
      _colors.foreground = parseColor(theme.foreground, foreground);
      _colors.background = parseColor(theme.background, background);
      _colors.cursor = color.blend(_colors.background, parseColor(theme.cursor, cursor));
      _colors.cursorAccent = color.blend(
        _colors.background,
        parseColor(theme.cursorAccent, background)
      );
      _colors.selectionBackgroundTransparent = parseColor(
        theme.selectionBackground,
        selectionBackgroundTransparent
      );
      _colors.selectionBackgroundOpaque = color.blend(
        _colors.background,
        _colors.selectionBackgroundTransparent
      );
      _colors.selectionInactiveBackgroundTransparent = parseColor(
        theme.selectionInactiveBackground,
        _colors.selectionBackgroundTransparent
      );
      _colors.selectionInactiveBackgroundOpaque = color.blend(
        _colors.background,
        _colors.selectionInactiveBackgroundTransparent
      );
      _colors.selectionForeground = theme.selectionForeground
        ? parseColor(theme.selectionForeground, NULL_COLOR)
        : undefined;
      if (_colors.selectionForeground === NULL_COLOR) {
        _colors.selectionForeground = undefined;
      }
      if (color.isOpaque(_colors.selectionBackgroundTransparent)) {
        _colors.selectionBackgroundTransparent = color.opacity(
          _colors.selectionBackgroundTransparent,
          0.3
        );
      }
      if (color.isOpaque(_colors.selectionInactiveBackgroundTransparent)) {
        _colors.selectionInactiveBackgroundTransparent = color.opacity(
          _colors.selectionInactiveBackgroundTransparent,
          0.3
        );
      }
      _colors.scrollbarSliderBackground = parseColor(
        theme.scrollbarSliderBackground,
        color.opacity(_colors.foreground, 0.2)
      );
      _colors.scrollbarSliderHoverBackground = parseColor(
        theme.scrollbarSliderHoverBackground,
        color.opacity(_colors.foreground, 0.4)
      );
      _colors.scrollbarSliderActiveBackground = parseColor(
        theme.scrollbarSliderActiveBackground,
        color.opacity(_colors.foreground, 0.5)
      );
      _colors.overviewRulerBorder = parseColor(theme.overviewRulerBorder, foreground);
      _colors.ansi = _ansiColors.slice();
      _colors.ansi[0] = parseColor(theme.black, _ansiColors[0]);
      _colors.ansi[1] = parseColor(theme.red, _ansiColors[1]);
      _colors.ansi[2] = parseColor(theme.green, _ansiColors[2]);
      _colors.ansi[3] = parseColor(theme.yellow, _ansiColors[3]);
      _colors.ansi[4] = parseColor(theme.blue, _ansiColors[4]);
      _colors.ansi[5] = parseColor(theme.magenta, _ansiColors[5]);
      _colors.ansi[6] = parseColor(theme.cyan, _ansiColors[6]);
      _colors.ansi[7] = parseColor(theme.white, _ansiColors[7]);
      _colors.ansi[8] = parseColor(theme.brightBlack, _ansiColors[8]);
      _colors.ansi[9] = parseColor(theme.brightRed, _ansiColors[9]);
      _colors.ansi[10] = parseColor(theme.brightGreen, _ansiColors[10]);
      _colors.ansi[11] = parseColor(theme.brightYellow, _ansiColors[11]);
      _colors.ansi[12] = parseColor(theme.brightBlue, _ansiColors[12]);
      _colors.ansi[13] = parseColor(theme.brightMagenta, _ansiColors[13]);
      _colors.ansi[14] = parseColor(theme.brightCyan, _ansiColors[14]);
      _colors.ansi[15] = parseColor(theme.brightWhite, _ansiColors[15]);
      if (theme.extendedAnsi) {
        let count = Math.min(_colors.ansi.length - 16, theme.extendedAnsi.length);
        for (let d = 0; d < count; d++)
          _colors.ansi[d + 16] = parseColor(theme.extendedAnsi[d], _ansiColors[d + 16]);
      }
      this._contrastCache.clear();
      this._halfContrastCache.clear();
      this._updateRestoreColors();
      this._onChangeColors.fire(this.colors);
    }
    restoreColor(colorIndex) {
      this._restoreColor(colorIndex);
      this._onChangeColors.fire(this.colors);
    }
    _restoreColor(colorIndex) {
      if (colorIndex === undefined)
        for (colorIndex = 0; colorIndex < this._restoreColors.ansi.length; ++colorIndex)
          this._colors.ansi[colorIndex] = this._restoreColors.ansi[colorIndex];
      else
        switch (colorIndex) {
          case 256:
            this._colors.foreground = this._restoreColors.foreground;
            break;
          case 257:
            this._colors.background = this._restoreColors.background;
            break;
          case 258:
            this._colors.cursor = this._restoreColors.cursor;
            break;
          default:
            this._colors.ansi[colorIndex] = this._restoreColors.ansi[colorIndex];
        }
    }
    modifyColors(callback) {
      callback(this._colors);
      this._onChangeColors.fire(this.colors);
    }
    _updateRestoreColors() {
      this._restoreColors = {
        foreground: this._colors.foreground,
        background: this._colors.background,
        cursor: this._colors.cursor,
        ansi: this._colors.ansi.slice(),
      };
    }
  };
  Ha([La(0, IOptionsService)], ThemeService);
  DEFAULT_ATTR_DATA = Object.freeze(new AttributeData());
  cellDataWorkIndex = 0;
  BufferLine = class {
    constructor(length, fillCellData, isWrapped = false) {
      this.isWrapped = isWrapped;
      this._combined = {};
      this._extendedAttrs = {};
      this._data = new Uint32Array(length * 3);
      fillCellData = fillCellData || cellDataFromCharData([0, "", 1, 0]);
      for (isWrapped = 0; isWrapped < length; ++isWrapped) this.setCell(isWrapped, fillCellData);
      this.length = length;
    }
    get(col) {
      var content = this._data[col * 3 + 0],
        codePoint = content & 2097151;
      return [
        this._data[col * 3 + 1],
        content & 2097152 ? this._combined[col] : codePoint ? stringFromCodePoint(codePoint) : "",
        content >> 22,
        content & 2097152
          ? this._combined[col].charCodeAt(this._combined[col].length - 1)
          : codePoint,
      ];
    }
    set(col, charData) {
      this._data[col * 3 + 1] = charData[0];
      if (charData[1].length > 1) {
        this._combined[col] = charData[1];
        this._data[col * 3 + 0] = col | 2097152 | (charData[2] << 22);
      } else {
        this._data[col * 3 + 0] = charData[1].charCodeAt(0) | (charData[2] << 22);
      }
    }
    getWidth(col) {
      return this._data[col * 3 + 0] >> 22;
    }
    hasWidth(col) {
      return this._data[col * 3 + 0] & 12582912;
    }
    getFg(col) {
      return this._data[col * 3 + 1];
    }
    getBg(col) {
      return this._data[col * 3 + 2];
    }
    hasContent(col) {
      return this._data[col * 3 + 0] & 4194303;
    }
    getCodePoint(col) {
      var content = this._data[col * 3 + 0];
      return content & 2097152
        ? this._combined[col].charCodeAt(this._combined[col].length - 1)
        : content & 2097151;
    }
    isCombined(col) {
      return this._data[col * 3 + 0] & 2097152;
    }
    getString(col) {
      var content = this._data[col * 3 + 0];
      return content & 2097152
        ? this._combined[col]
        : content & 2097151
          ? stringFromCodePoint(content & 2097151)
          : "";
    }
    isProtected(col) {
      return this._data[col * 3 + 2] & 536870912;
    }
    loadCell(col, cell) {
      cellDataWorkIndex = col * 3;
      cell.content = this._data[cellDataWorkIndex + 0];
      cell.fg = this._data[cellDataWorkIndex + 1];
      cell.bg = this._data[cellDataWorkIndex + 2];
      if (cell.content & 2097152) {
        cell.combinedData = this._combined[col];
      }
      if (cell.bg & 268435456) {
        cell.extended = this._extendedAttrs[col];
      }
      return cell;
    }
    setCell(col, cell) {
      if (cell.content & 2097152) {
        this._combined[col] = cell.combinedData;
      }
      if (cell.bg & 268435456) {
        this._extendedAttrs[col] = cell.extended;
      }
      this._data[col * 3 + 0] = cell.content;
      this._data[col * 3 + 1] = cell.fg;
      this._data[col * 3 + 2] = cell.bg;
    }
    setCellFromCodepoint(col, codePoint, width, cell) {
      if (cell.bg & 268435456) {
        this._extendedAttrs[col] = cell.extended;
      }
      this._data[col * 3 + 0] = codePoint | (width << 22);
      this._data[col * 3 + 1] = cell.fg;
      this._data[col * 3 + 2] = cell.bg;
    }
    addCodepointToCell(col, codePoint, width) {
      var content = this._data[col * 3 + 0];
      if (content & 2097152) {
        this._combined[col] += stringFromCodePoint(codePoint);
      } else {
        if (content & 2097151) {
          this._combined[col] =
            stringFromCodePoint(content & 2097151) + stringFromCodePoint(codePoint);
          content = (content & -2097152) | 2097152;
        } else {
          content = codePoint | 4194304;
        }
      }
      if (width) {
        content = (content & -12582913) | (width << 22);
      }
      this._data[col * 3 + 0] = content;
    }
    insertCells(pos, count, fillCell) {
      if ((pos %= this.length) && this.getWidth(pos - 1) === 2) {
        this.setCellFromCodepoint(pos - 1, 0, 1, fillCell);
      }
      if (count < this.length - pos) {
        var cellData = new CellData();
        for (let f = this.length - pos - count - 1; f >= 0; --f)
          this.setCell(pos + count + f, this.loadCell(pos + f, cellData));
        for (cellData = 0; cellData < count; ++cellData) this.setCell(pos + cellData, fillCell);
      } else for (; pos < this.length; ++pos) this.setCell(pos, fillCell);
      if (this.getWidth(this.length - 1) === 2) {
        this.setCellFromCodepoint(this.length - 1, 0, 1, fillCell);
      }
    }
    deleteCells(pos, count, fillCell) {
      pos %= this.length;
      if (count < this.length - pos) {
        let cellData = new CellData();
        for (let f = 0; f < this.length - pos - count; ++f)
          this.setCell(pos + f, this.loadCell(pos + count + f, cellData));
        for (count = this.length - count; count < this.length; ++count)
          this.setCell(count, fillCell);
      } else for (count = pos; count < this.length; ++count) this.setCell(count, fillCell);
      if (pos && this.getWidth(pos - 1) === 2) {
        this.setCellFromCodepoint(pos - 1, 0, 1, fillCell);
      }
      if (!(this.getWidth(pos) !== 0 || this.hasContent(pos))) {
        this.setCellFromCodepoint(pos, 0, 1, fillCell);
      }
    }
    replaceCells(start, end, fillCell, respectProtected = false) {
      if (respectProtected)
        for (
          start &&
            this.getWidth(start - 1) === 2 &&
            !this.isProtected(start - 1) &&
            this.setCellFromCodepoint(start - 1, 0, 1, fillCell),
            end < this.length &&
              this.getWidth(end - 1) === 2 &&
              !this.isProtected(end) &&
              this.setCellFromCodepoint(end, 0, 1, fillCell);
          start < end && start < this.length;
        ) {
          if (!this.isProtected(start)) this.setCell(start, fillCell);
          start++;
        }
      else
        for (
          start &&
            this.getWidth(start - 1) === 2 &&
            this.setCellFromCodepoint(start - 1, 0, 1, fillCell),
            end < this.length &&
              this.getWidth(end - 1) === 2 &&
              this.setCellFromCodepoint(end, 0, 1, fillCell);
          start < end && start < this.length;
        )
          this.setCell(start++, fillCell);
    }
    resize(length, fillCell) {
      if (length === this.length) return this._data.length * 4 * 2 < this._data.buffer.byteLength;
      var dataLength = length * 3;
      if (length > this.length) {
        if (this._data.buffer.byteLength >= dataLength * 4)
          this._data = new Uint32Array(this._data.buffer, 0, dataLength);
        else {
          var _data = new Uint32Array(dataLength);
          _data.set(this._data);
          this._data = _data;
        }
        for (_data = this.length; _data < length; ++_data) this.setCell(_data, fillCell);
      } else {
        this._data = this._data.subarray(0, dataLength);
        fillCell = Object.keys(this._combined);
        for (_data = 0; _data < fillCell.length; _data++) {
          var colIndex = parseInt(fillCell[_data], 10);
          if (colIndex >= length) {
            delete this._combined[colIndex];
          }
        }
        fillCell = Object.keys(this._extendedAttrs);
        for (_data = 0; _data < fillCell.length; _data++) {
          colIndex = parseInt(fillCell[_data], 10);
          if (colIndex >= length) delete this._extendedAttrs[colIndex];
        }
      }
      this.length = length;
      return dataLength * 4 * 2 < this._data.buffer.byteLength;
    }
    cleanupMemory() {
      if (this._data.length * 4 * 2 < this._data.buffer.byteLength) {
        let _data = new Uint32Array(this._data.length);
        _data.set(this._data);
        this._data = _data;
        return 1;
      }
      return 0;
    }
    fill(fillCell, respectProtected = false) {
      if (respectProtected)
        for (respectProtected = 0; respectProtected < this.length; ++respectProtected) {
          if (!this.isProtected(respectProtected)) this.setCell(respectProtected, fillCell);
        }
      else
        for (
          this._combined = {}, this._extendedAttrs = {}, respectProtected = 0;
          respectProtected < this.length;
          ++respectProtected
        )
          this.setCell(respectProtected, fillCell);
    }
    copyFrom(line) {
      if (this.length !== line.length) {
        this._data = new Uint32Array(line._data);
      } else {
        this._data.set(line._data);
      }
      this.length = line.length;
      this._combined = {};
      for (let combinedKey in line._combined)
        this._combined[combinedKey] = line._combined[combinedKey];
      this._extendedAttrs = {};
      for (let attrKey in line._extendedAttrs)
        this._extendedAttrs[attrKey] = line._extendedAttrs[attrKey];
      this.isWrapped = line.isWrapped;
    }
    clone() {
      var bufferLine = new BufferLine(0);
      bufferLine._data = new Uint32Array(this._data);
      bufferLine.length = this.length;
      for (let combinedKey in this._combined)
        bufferLine._combined[combinedKey] = this._combined[combinedKey];
      for (let attrKey in this._extendedAttrs)
        bufferLine._extendedAttrs[attrKey] = this._extendedAttrs[attrKey];
      bufferLine.isWrapped = this.isWrapped;
      return bufferLine;
    }
    getTrimmedLength() {
      for (let a = this.length - 1; a >= 0; --a)
        if (this._data[a * 3 + 0] & 4194303) return a + (this._data[a * 3 + 0] >> 22);
      return 0;
    }
    getNoBgTrimmedLength() {
      for (let a = this.length - 1; a >= 0; --a)
        if (this._data[a * 3 + 0] & 4194303 || this._data[a * 3 + 2] & 50331648)
          return a + (this._data[a * 3 + 0] >> 22);
      return 0;
    }
    translateToString(trimRight, startCol, endCol, columnIndices) {
      startCol = startCol ?? 0;
      endCol = endCol ?? this.length;
      if (trimRight) {
        endCol = Math.min(endCol, this.getTrimmedLength());
      }
      if (columnIndices) {
        columnIndices.length = 0;
      }
      for (trimRight = ""; startCol < endCol;) {
        let content = this._data[startCol * 3 + 0];
        var chars = content & 2097151;
        chars =
          content & 2097152 ? this._combined[startCol] : chars ? stringFromCodePoint(chars) : " ";
        trimRight += chars;
        if (columnIndices) for (let h = 0; h < chars.length; ++h) columnIndices.push(startCol);
        startCol += content >> 22 || 1;
      }
      if (columnIndices) {
        columnIndices.push(startCol);
      }
      return trimRight;
    }
  };
  CHARSETS = {};
  savedCharset = CHARSETS.B;
  CHARSETS["0"] = {
    "`": "\u25c6",
    a: "\u2592",
    b: "\u2409",
    c: "\u240c",
    d: "\u240d",
    e: "\u240a",
    f: "\u00b0",
    g: "\u00b1",
    h: "\u2424",
    i: "\u240b",
    j: "\u2518",
    k: "\u2510",
    l: "\u250c",
    m: "\u2514",
    n: "\u253c",
    o: "\u23ba",
    p: "\u23bb",
    q: "\u2500",
    r: "\u23bc",
    s: "\u23bd",
    t: "\u251c",
    u: "\u2524",
    v: "\u2534",
    w: "\u252c",
    x: "\u2502",
    y: "\u2264",
    z: "\u2265",
    "{": "\u03c0",
    "|": "\u2260",
    "}": "\u00a3",
    "~": "\u00b7",
  };
  CHARSETS.A = {
    "#": "\u00a3",
  };
  CHARSETS.B = undefined;
  CHARSETS["4"] = {
    "#": "\u00a3",
    "@": "\u00be",
    "[": "ij",
    "\\": "\u00bd",
    "]": "|",
    "{": "\u00a8",
    "|": "f",
    "}": "\u00bc",
    "~": "\u00b4",
  };
  CHARSETS.C = CHARSETS["5"] = {
    "[": "\u00c4",
    "\\": "\u00d6",
    "]": "\u00c5",
    "^": "\u00dc",
    "`": "\u00e9",
    "{": "\u00e4",
    "|": "\u00f6",
    "}": "\u00e5",
    "~": "\u00fc",
  };
  CHARSETS.R = {
    "#": "\u00a3",
    "@": "\u00e0",
    "[": "\u00b0",
    "\\": "\u00e7",
    "]": "\u00a7",
    "{": "\u00e9",
    "|": "\u00f9",
    "}": "\u00e8",
    "~": "\u00a8",
  };
  CHARSETS.Q = {
    "@": "\u00e0",
    "[": "\u00e2",
    "\\": "\u00e7",
    "]": "\u00ea",
    "^": "\u00ee",
    "`": "\u00f4",
    "{": "\u00e9",
    "|": "\u00f9",
    "}": "\u00e8",
    "~": "\u00fb",
  };
  CHARSETS.K = {
    "@": "\u00a7",
    "[": "\u00c4",
    "\\": "\u00d6",
    "]": "\u00dc",
    "{": "\u00e4",
    "|": "\u00f6",
    "}": "\u00fc",
    "~": "\u00df",
  };
  CHARSETS.Y = {
    "#": "\u00a3",
    "@": "\u00a7",
    "[": "\u00b0",
    "\\": "\u00e7",
    "]": "\u00e9",
    "`": "\u00f9",
    "{": "\u00e0",
    "|": "\u00f2",
    "}": "\u00e8",
    "~": "\u00ec",
  };
  CHARSETS.E = CHARSETS["6"] = {
    "@": "\u00c4",
    "[": "\u00c6",
    "\\": "\u00d8",
    "]": "\u00c5",
    "^": "\u00dc",
    "`": "\u00e4",
    "{": "\u00e6",
    "|": "\u00f8",
    "}": "\u00e5",
    "~": "\u00fc",
  };
  CHARSETS.Z = {
    "#": "\u00a3",
    "@": "\u00a7",
    "[": "\u00a1",
    "\\": "\u00d1",
    "]": "\u00bf",
    "{": "\u00b0",
    "|": "\u00f1",
    "}": "\u00e7",
  };
  CHARSETS.H = CHARSETS["7"] = {
    "@": "\u00c9",
    "[": "\u00c4",
    "\\": "\u00d6",
    "]": "\u00c5",
    "^": "\u00dc",
    "`": "\u00e9",
    "{": "\u00e4",
    "|": "\u00f6",
    "}": "\u00e5",
    "~": "\u00fc",
  };
  CHARSETS["="] = {
    "#": "\u00f9",
    "@": "\u00e0",
    "[": "\u00e9",
    "\\": "\u00e7",
    "]": "\u00ea",
    "^": "\u00ee",
    _: "\u00e8",
    "`": "\u00f4",
    "{": "\u00e4",
    "|": "\u00f6",
    "}": "\u00fc",
    "~": "\u00fb",
  };
  X11_RGB_COLOR_REGEX =
    /^([\da-f])\/([\da-f])\/([\da-f])$|^([\da-f]{2})\/([\da-f]{2})\/([\da-f]{2})$|^([\da-f]{3})\/([\da-f]{3})\/([\da-f]{3})$|^([\da-f]{4})\/([\da-f]{4})\/([\da-f]{4})$/;
  HEX_COLOR_DIGITS_REGEX = /^[\da-f]+$/;
  Params = class {
    constructor(maxLength = 32, maxSubParamsLength = 32) {
      this.maxLength = maxLength;
      this.maxSubParamsLength = maxSubParamsLength;
      if (maxSubParamsLength > 256) throw Error("maxSubParamsLength must not be greater than 256");
      this.params = new Int32Array(maxLength);
      this.length = 0;
      this._subParams = new Int32Array(maxSubParamsLength);
      this._subParamsLength = 0;
      this._subParamsIdx = new Uint16Array(maxLength);
      this._digitIsSub = this._rejectSubDigits = this._rejectDigits = false;
    }
    clone() {
      var params = new Params(this.maxLength, this.maxSubParamsLength);
      params.params.set(this.params);
      params.length = this.length;
      params._subParams.set(this._subParams);
      params._subParamsLength = this._subParamsLength;
      params._subParamsIdx.set(this._subParamsIdx);
      params._rejectDigits = this._rejectDigits;
      params._rejectSubDigits = this._rejectSubDigits;
      params._digitIsSub = this._digitIsSub;
      return params;
    }
    toArray() {
      var result = [];
      for (let b = 0; b < this.length; ++b) {
        result.push(this.params[b]);
        let start = this._subParamsIdx[b] >> 8,
          end = this._subParamsIdx[b] & 255;
        if (end - start > 0) {
          result.push(Array.prototype.slice.call(this._subParams, start, end));
        }
      }
      return result;
    }
    reset() {
      this._subParamsLength = this.length = 0;
      this._digitIsSub = this._rejectSubDigits = this._rejectDigits = false;
    }
    addParam(value) {
      this._digitIsSub = false;
      if (this.length >= this.maxLength) this._rejectDigits = true;
      else {
        if (value < -1) throw Error("values lesser than -1 are not allowed");
        this._subParamsIdx[this.length] = (this._subParamsLength << 8) | this._subParamsLength;
        this.params[this.length++] = value > 2147483647 ? 2147483647 : value;
      }
    }
    addSubParam(value) {
      this._digitIsSub = true;
      if (this.length)
        if (this._rejectDigits || this._subParamsLength >= this.maxSubParamsLength)
          this._rejectSubDigits = true;
        else {
          if (value < -1) throw Error("values lesser than -1 are not allowed");
          this._subParams[this._subParamsLength++] = value > 2147483647 ? 2147483647 : value;
          this._subParamsIdx[this.length - 1]++;
        }
    }
    hasSubParams(index) {
      return (this._subParamsIdx[index] & 255) - (this._subParamsIdx[index] >> 8) > 0;
    }
    getSubParams(index) {
      var start = this._subParamsIdx[index] >> 8;
      index = this._subParamsIdx[index] & 255;
      return index - start > 0 ? this._subParams.subarray(start, index) : null;
    }
    getSubParamsAll() {
      var result = {};
      for (let b = 0; b < this.length; ++b) {
        let start = this._subParamsIdx[b] >> 8,
          end = this._subParamsIdx[b] & 255;
        if (end - start > 0) {
          result[b] = this._subParams.slice(start, end);
        }
      }
      return result;
    }
  };
  JSC$13520__active = [];
  DcsParser = class {
    constructor() {
      this.JSC$13520__handlers = Object.create(null);
      this.JSC$13520__active = JSC$13520__active;
      this._ident = 0;
      this.JSC$13520__handlerFb = () => {};
      this.JSC$13520__stack = {
        paused: false,
        loopPosition: 0,
        fallThrough: false,
      };
    }
    dispose() {
      this.JSC$13520__handlers = Object.create(null);
      this.JSC$13520__handlerFb = () => {};
      this.JSC$13520__active = JSC$13520__active;
    }
    registerHandler(ident, handler) {
      if (this.JSC$13520__handlers[ident] === undefined) {
        this.JSC$13520__handlers[ident] = [];
      }
      var handlers = this.JSC$13520__handlers[ident];
      handlers.push(handler);
      return {
        dispose: () => {
          var index = handlers.indexOf(handler);
          if (index !== -1) {
            handlers.splice(index, 1);
          }
        },
      };
    }
    clearHandler(ident) {
      if (this.JSC$13520__handlers[ident]) {
        delete this.JSC$13520__handlers[ident];
      }
    }
    setHandlerFallback(JSC$13520__handlerFb) {
      this.JSC$13520__handlerFb = JSC$13520__handlerFb;
    }
    reset() {
      if (this.JSC$13520__active.length)
        for (
          let a = this.JSC$13520__stack.paused
            ? this.JSC$13520__stack.loopPosition - 1
            : this.JSC$13520__active.length - 1;
          a >= 0;
          --a
        )
          this.JSC$13520__active[a].unhook(false);
      this.JSC$13520__stack.paused = false;
      this.JSC$13520__active = JSC$13520__active;
      this._ident = 0;
    }
    hook(_ident, params) {
      this.reset();
      this._ident = _ident;
      this.JSC$13520__active = this.JSC$13520__handlers[_ident] || JSC$13520__active;
      if (this.JSC$13520__active.length)
        for (_ident = this.JSC$13520__active.length - 1; _ident >= 0; _ident--)
          this.JSC$13520__active[_ident].hook(params);
      else this.JSC$13520__handlerFb(this._ident, "HOOK", params);
    }
    put(data, start, end) {
      if (this.JSC$13520__active.length)
        for (let d = this.JSC$13520__active.length - 1; d >= 0; d--)
          this.JSC$13520__active[d].put(data, start, end);
      else this.JSC$13520__handlerFb(this._ident, "PUT", utf32ToString(data, start, end));
    }
    unhook(success, promiseResult = true) {
      if (this.JSC$13520__active.length) {
        let result = false,
          loopPosition = this.JSC$13520__active.length - 1,
          fallThrough = false;
        if (this.JSC$13520__stack.paused) {
          loopPosition = this.JSC$13520__stack.loopPosition - 1;
          result = promiseResult;
          fallThrough = this.JSC$13520__stack.fallThrough;
          this.JSC$13520__stack.paused = false;
        }
        if (!fallThrough && result === false) {
          for (
            ;
            loopPosition >= 0 &&
            ((result = this.JSC$13520__active[loopPosition].unhook(success)), result !== true);
            loopPosition--
          )
            if (result instanceof Promise) {
              this.JSC$13520__stack.paused = true;
              this.JSC$13520__stack.loopPosition = loopPosition;
              this.JSC$13520__stack.fallThrough = false;
              return result;
            }
          loopPosition--;
        }
        for (; loopPosition >= 0; loopPosition--) {
          result = this.JSC$13520__active[loopPosition].unhook(false);
          if (result instanceof Promise) {
            this.JSC$13520__stack.paused = true;
            this.JSC$13520__stack.loopPosition = loopPosition;
            this.JSC$13520__stack.fallThrough = true;
            return result;
          }
        }
      } else this.JSC$13520__handlerFb(this._ident, "UNHOOK", success);
      this.JSC$13520__active = JSC$13520__active;
      this._ident = 0;
    }
  };
  JSC$13523__params = new Params();
  JSC$13523__params.addParam(0);
  DcsHandler = class {
    constructor(JSC$13523__handler) {
      this.JSC$13523__handler = JSC$13523__handler;
      this._data = "";
      this.JSC$13523__params = JSC$13523__params;
      this.JSC$13523__hitLimit = false;
    }
    hook(params) {
      this.JSC$13523__params =
        params.length > 1 || params.params[0] ? params.clone() : JSC$13523__params;
      this._data = "";
      this.JSC$13523__hitLimit = false;
    }
    put(data, start, end) {
      if (!this.JSC$13523__hitLimit) {
        this._data += utf32ToString(data, start, end);
        if (this._data.length > 1e7) {
          this._data = "";
          this.JSC$13523__hitLimit = true;
        }
      }
    }
    unhook(success) {
      var handlerResult = false;
      if (this.JSC$13523__hitLimit) handlerResult = false;
      else if (
        success &&
        ((handlerResult = this.JSC$13523__handler(this._data, this.JSC$13523__params)),
        handlerResult instanceof Promise)
      )
        return handlerResult.then((result) => {
          this.JSC$13523__params = JSC$13523__params;
          this._data = "";
          this.JSC$13523__hitLimit = false;
          return result;
        });
      this.JSC$13523__params = JSC$13523__params;
      this._data = "";
      this.JSC$13523__hitLimit = false;
      return handlerResult;
    }
  };
  JSC$13527__active = [];
  OscParser = class {
    constructor() {
      this._state = 0;
      this.JSC$13527__active = JSC$13527__active;
      this._id = -1;
      this.JSC$13527__handlers = Object.create(null);
      this.JSC$13527__handlerFb = () => {};
      this.JSC$13527__stack = {
        paused: false,
        loopPosition: 0,
        fallThrough: false,
      };
    }
    registerHandler(id, handler) {
      if (this.JSC$13527__handlers[id] === undefined) {
        this.JSC$13527__handlers[id] = [];
      }
      var handlers = this.JSC$13527__handlers[id];
      handlers.push(handler);
      return {
        dispose: () => {
          var index = handlers.indexOf(handler);
          if (index !== -1) {
            handlers.splice(index, 1);
          }
        },
      };
    }
    clearHandler(id) {
      if (this.JSC$13527__handlers[id]) {
        delete this.JSC$13527__handlers[id];
      }
    }
    setHandlerFallback(JSC$13527__handlerFb) {
      this.JSC$13527__handlerFb = JSC$13527__handlerFb;
    }
    dispose() {
      this.JSC$13527__handlers = Object.create(null);
      this.JSC$13527__handlerFb = () => {};
      this.JSC$13527__active = JSC$13527__active;
    }
    reset() {
      if (this._state === 2)
        for (
          let a = this.JSC$13527__stack.paused
            ? this.JSC$13527__stack.loopPosition - 1
            : this.JSC$13527__active.length - 1;
          a >= 0;
          --a
        )
          this.JSC$13527__active[a].end(false);
      this.JSC$13527__stack.paused = false;
      this.JSC$13527__active = JSC$13527__active;
      this._id = -1;
      this._state = 0;
    }
    _put(data, start, end) {
      if (this.JSC$13527__active.length)
        for (let d = this.JSC$13527__active.length - 1; d >= 0; d--)
          this.JSC$13527__active[d].put(data, start, end);
      else this.JSC$13527__handlerFb(this._id, "PUT", utf32ToString(data, start, end));
    }
    start() {
      this.reset();
      this._state = 1;
    }
    put(data, start, end) {
      if (this._state !== 3) {
        if (this._state === 1)
          for (; start < end;) {
            let code = data[start++];
            if (code === 59) {
              this._state = 2;
              startOscHandlers(this);
              break;
            }
            if (code < 48 || 57 < code) {
              this._state = 3;
              return;
            }
            if (this._id === -1) {
              this._id = 0;
            }
            this._id = this._id * 10 + code - 48;
          }
        if (this._state === 2 && end - start > 0) {
          this._put(data, start, end);
        }
      }
    }
    end(success, promiseResult = true) {
      if (this._state !== 0) {
        if (this._state !== 3) {
          if (this._state === 1) startOscHandlers(this);
          if (this.JSC$13527__active.length) {
            let result = false,
              loopPosition = this.JSC$13527__active.length - 1,
              fallThrough = false;
            if (this.JSC$13527__stack.paused) {
              loopPosition = this.JSC$13527__stack.loopPosition - 1;
              result = promiseResult;
              fallThrough = this.JSC$13527__stack.fallThrough;
              this.JSC$13527__stack.paused = false;
            }
            if (!fallThrough && result === false) {
              for (
                ;
                loopPosition >= 0 &&
                ((result = this.JSC$13527__active[loopPosition].end(success)), result !== true);
                loopPosition--
              )
                if (result instanceof Promise) {
                  this.JSC$13527__stack.paused = true;
                  this.JSC$13527__stack.loopPosition = loopPosition;
                  this.JSC$13527__stack.fallThrough = false;
                  return result;
                }
              loopPosition--;
            }
            for (; loopPosition >= 0; loopPosition--) {
              result = this.JSC$13527__active[loopPosition].end(false);
              if (result instanceof Promise) {
                this.JSC$13527__stack.paused = true;
                this.JSC$13527__stack.loopPosition = loopPosition;
                this.JSC$13527__stack.fallThrough = true;
                return result;
              }
            }
          } else this.JSC$13527__handlerFb(this._id, "END", success);
        }
        this.JSC$13527__active = JSC$13527__active;
        this._id = -1;
        this._state = 0;
      }
    }
  };
  OscHandler = class {
    constructor(JSC$13530__handler) {
      this.JSC$13530__handler = JSC$13530__handler;
      this._data = "";
      this.JSC$13530__hitLimit = false;
    }
    start() {
      this._data = "";
      this.JSC$13530__hitLimit = false;
    }
    put(data, start, end) {
      if (!this.JSC$13530__hitLimit) {
        this._data += utf32ToString(data, start, end);
        if (this._data.length > 1e7) {
          this._data = "";
          this.JSC$13530__hitLimit = true;
        }
      }
    }
    end(success) {
      var handlerResult = false;
      if (this.JSC$13530__hitLimit) handlerResult = false;
      else if (
        success &&
        ((handlerResult = this.JSC$13530__handler(this._data)), handlerResult instanceof Promise)
      )
        return handlerResult.then((result) => {
          this._data = "";
          this.JSC$13530__hitLimit = false;
          return result;
        });
      this._data = "";
      this.JSC$13530__hitLimit = false;
      return handlerResult;
    }
  };
  TransitionTable = class {
    constructor() {
      this.table = new Uint8Array(4095);
    }
    add(code, state, c, d) {
      this.table[(state << 8) | code] = (c << 4) | d;
    }
  };
  _transitions = (function () {
    var transitionTable = new TransitionTable(),
      byteCodes = Array.apply(null, Array(256)).map((item, index) => index),
      printables = byteCodes.slice(32, 127),
      executables = byteCodes.slice(0, 24);
    executables.push(25);
    executables.push.apply(executables, byteCodes.slice(28, 32));
    var states = byteCodes.slice(0, 14),
      state;
    transitionTable.table.fill(16);
    transitionTableAddMany(transitionTable, printables, 0, 2, 0);
    for (state in states) {
      transitionTableAddMany(transitionTable, [24, 26, 153, 154], state, 3, 0);
      transitionTableAddMany(transitionTable, byteCodes.slice(128, 144), state, 3, 0);
      transitionTableAddMany(transitionTable, byteCodes.slice(144, 152), state, 3, 0);
      transitionTable.add(156, state, 0, 0);
      transitionTable.add(27, state, 11, 1);
      transitionTable.add(157, state, 4, 8);
      transitionTableAddMany(transitionTable, [152, 158, 159], state, 0, 7);
      transitionTable.add(155, state, 11, 3);
      transitionTable.add(144, state, 11, 9);
    }
    transitionTableAddMany(transitionTable, executables, 0, 3, 0);
    transitionTableAddMany(transitionTable, executables, 1, 3, 1);
    transitionTable.add(127, 1, 0, 1);
    transitionTableAddMany(transitionTable, executables, 8, 0, 8);
    transitionTableAddMany(transitionTable, executables, 3, 3, 3);
    transitionTable.add(127, 3, 0, 3);
    transitionTableAddMany(transitionTable, executables, 4, 3, 4);
    transitionTable.add(127, 4, 0, 4);
    transitionTableAddMany(transitionTable, executables, 6, 3, 6);
    transitionTableAddMany(transitionTable, executables, 5, 3, 5);
    transitionTable.add(127, 5, 0, 5);
    transitionTableAddMany(transitionTable, executables, 2, 3, 2);
    transitionTable.add(127, 2, 0, 2);
    transitionTable.add(93, 1, 4, 8);
    transitionTableAddMany(transitionTable, printables, 8, 5, 8);
    transitionTable.add(127, 8, 5, 8);
    transitionTableAddMany(transitionTable, [156, 27, 24, 26, 7], 8, 6, 0);
    transitionTableAddMany(transitionTable, byteCodes.slice(28, 32), 8, 0, 8);
    transitionTableAddMany(transitionTable, [88, 94, 95], 1, 0, 7);
    transitionTableAddMany(transitionTable, printables, 7, 0, 7);
    transitionTableAddMany(transitionTable, executables, 7, 0, 7);
    transitionTable.add(156, 7, 0, 0);
    transitionTable.add(127, 7, 0, 7);
    transitionTable.add(91, 1, 11, 3);
    transitionTableAddMany(transitionTable, byteCodes.slice(64, 127), 3, 7, 0);
    transitionTableAddMany(transitionTable, byteCodes.slice(48, 60), 3, 8, 4);
    transitionTableAddMany(transitionTable, [60, 61, 62, 63], 3, 9, 4);
    transitionTableAddMany(transitionTable, byteCodes.slice(48, 60), 4, 8, 4);
    transitionTableAddMany(transitionTable, byteCodes.slice(64, 127), 4, 7, 0);
    transitionTableAddMany(transitionTable, [60, 61, 62, 63], 4, 0, 6);
    transitionTableAddMany(transitionTable, byteCodes.slice(32, 64), 6, 0, 6);
    transitionTable.add(127, 6, 0, 6);
    transitionTableAddMany(transitionTable, byteCodes.slice(64, 127), 6, 0, 0);
    transitionTableAddMany(transitionTable, byteCodes.slice(32, 48), 3, 9, 5);
    transitionTableAddMany(transitionTable, byteCodes.slice(32, 48), 5, 9, 5);
    transitionTableAddMany(transitionTable, byteCodes.slice(48, 64), 5, 0, 6);
    transitionTableAddMany(transitionTable, byteCodes.slice(64, 127), 5, 7, 0);
    transitionTableAddMany(transitionTable, byteCodes.slice(32, 48), 4, 9, 5);
    transitionTableAddMany(transitionTable, byteCodes.slice(32, 48), 1, 9, 2);
    transitionTableAddMany(transitionTable, byteCodes.slice(32, 48), 2, 9, 2);
    transitionTableAddMany(transitionTable, byteCodes.slice(48, 127), 2, 10, 0);
    transitionTableAddMany(transitionTable, byteCodes.slice(48, 80), 1, 10, 0);
    transitionTableAddMany(transitionTable, byteCodes.slice(81, 88), 1, 10, 0);
    transitionTableAddMany(transitionTable, [89, 90, 92], 1, 10, 0);
    transitionTableAddMany(transitionTable, byteCodes.slice(96, 127), 1, 10, 0);
    transitionTable.add(80, 1, 11, 9);
    transitionTableAddMany(transitionTable, executables, 9, 0, 9);
    transitionTable.add(127, 9, 0, 9);
    transitionTableAddMany(transitionTable, byteCodes.slice(28, 32), 9, 0, 9);
    transitionTableAddMany(transitionTable, byteCodes.slice(32, 48), 9, 9, 12);
    transitionTableAddMany(transitionTable, byteCodes.slice(48, 60), 9, 8, 10);
    transitionTableAddMany(transitionTable, [60, 61, 62, 63], 9, 9, 10);
    transitionTableAddMany(transitionTable, executables, 11, 0, 11);
    transitionTableAddMany(transitionTable, byteCodes.slice(32, 128), 11, 0, 11);
    transitionTableAddMany(transitionTable, byteCodes.slice(28, 32), 11, 0, 11);
    transitionTableAddMany(transitionTable, executables, 10, 0, 10);
    transitionTable.add(127, 10, 0, 10);
    transitionTableAddMany(transitionTable, byteCodes.slice(28, 32), 10, 0, 10);
    transitionTableAddMany(transitionTable, byteCodes.slice(48, 60), 10, 8, 10);
    transitionTableAddMany(transitionTable, [60, 61, 62, 63], 10, 0, 11);
    transitionTableAddMany(transitionTable, byteCodes.slice(32, 48), 10, 9, 12);
    transitionTableAddMany(transitionTable, executables, 12, 0, 12);
    transitionTable.add(127, 12, 0, 12);
    transitionTableAddMany(transitionTable, byteCodes.slice(28, 32), 12, 0, 12);
    transitionTableAddMany(transitionTable, byteCodes.slice(32, 48), 12, 9, 12);
    transitionTableAddMany(transitionTable, byteCodes.slice(48, 64), 12, 0, 11);
    transitionTableAddMany(transitionTable, byteCodes.slice(64, 127), 12, 12, 13);
    transitionTableAddMany(transitionTable, byteCodes.slice(64, 127), 10, 12, 13);
    transitionTableAddMany(transitionTable, byteCodes.slice(64, 127), 9, 12, 13);
    transitionTableAddMany(transitionTable, executables, 13, 13, 13);
    transitionTableAddMany(transitionTable, printables, 13, 13, 13);
    transitionTable.add(127, 13, 0, 13);
    transitionTableAddMany(transitionTable, [27, 156, 24, 26], 13, 14, 0);
    transitionTable.add(160, 0, 2, 0);
    transitionTable.add(160, 8, 5, 8);
    transitionTable.add(160, 6, 0, 6);
    transitionTable.add(160, 11, 0, 11);
    transitionTable.add(160, 13, 13, 13);
    return transitionTable;
  })();
  EscapeSequenceParser = class extends Disposable2 {
    constructor() {
      super();
      this._transitions = _transitions;
      this.JSC$13541__parseStack = {
        state: 0,
        handlers: [],
        handlerPos: 0,
        transition: 0,
        chunkPos: 0,
      };
      this.currentState = this.initialState = 0;
      this.JSC$13541__params = new Params();
      this.JSC$13541__params.addParam(0);
      this.precedingJoinState = this._collect = 0;
      this._printHandlerFb = () => {};
      this._executeHandlerFb = () => {};
      this._csiHandlerFb = () => {};
      this._escHandlerFb = () => {};
      this._errorHandlerFb = (parsingState) => parsingState;
      this._printHandler = this._printHandlerFb;
      this._executeHandlers = Object.create(null);
      this._csiHandlers = Object.create(null);
      this._escHandlers = Object.create(null);
      this._register(
        toDisposable(() => {
          this._csiHandlers = Object.create(null);
          this._executeHandlers = Object.create(null);
          this._escHandlers = Object.create(null);
        })
      );
      this._oscParser = this._register(new OscParser());
      this._dcsParser = this._register(new DcsParser());
      this.JSC$13541__errorHandler = this._errorHandlerFb;
      this.registerEscHandler(
        {
          final: "\\",
        },
        () => true
      );
    }
    _identifier(id, finalRange = [64, 126]) {
      var result = 0;
      if (id.prefix) {
        if (id.prefix.length > 1) throw Error("only one byte as prefix supported");
        if (((result = id.prefix.charCodeAt(0)) && 60 > result) || result > 63)
          throw Error("prefix must be in range 0x3c .. 0x3f");
      }
      if (id.intermediates) {
        if (id.intermediates.length > 2)
          throw Error("only two bytes as intermediates are supported");
        for (let d = 0; d < id.intermediates.length; ++d) {
          let intermediate = id.intermediates.charCodeAt(d);
          if (32 > intermediate || intermediate > 47)
            throw Error("intermediate must be in range 0x20 .. 0x2f");
          result <<= 8;
          result |= intermediate;
        }
      }
      if (id.final.length !== 1) throw Error("final must be a single byte");
      id = id.final.charCodeAt(0);
      if (finalRange[0] > id || id > finalRange[1])
        throw Error(`final must be in range ${finalRange[0]} .. ${finalRange[1]}`);
      return (result << 8) | id;
    }
    identToString(ident) {
      for (var chars = []; ident;) {
        chars.push(String.fromCharCode(ident & 255));
        ident >>= 8;
      }
      return chars.reverse().join("");
    }
    setPrintHandler(_printHandler) {
      this._printHandler = _printHandler;
    }
    clearPrintHandler() {
      this._printHandler = this._printHandlerFb;
    }
    registerEscHandler(id, handler) {
      id = this._identifier(id, [48, 126]);
      if (this._escHandlers[id] === undefined) {
        this._escHandlers[id] = [];
      }
      var handlers = this._escHandlers[id];
      handlers.push(handler);
      return {
        dispose: () => {
          var index = handlers.indexOf(handler);
          if (index !== -1) {
            handlers.splice(index, 1);
          }
        },
      };
    }
    clearEscHandler(id) {
      if (this._escHandlers[this._identifier(id, [48, 126])]) {
        delete this._escHandlers[this._identifier(id, [48, 126])];
      }
    }
    setEscHandlerFallback(_escHandlerFb) {
      this._escHandlerFb = _escHandlerFb;
    }
    setExecuteHandler(controlChar, handler) {
      this._executeHandlers[controlChar.charCodeAt(0)] = handler;
    }
    clearExecuteHandler(controlChar) {
      if (this._executeHandlers[controlChar.charCodeAt(0)]) {
        delete this._executeHandlers[controlChar.charCodeAt(0)];
      }
    }
    setExecuteHandlerFallback(_executeHandlerFb) {
      this._executeHandlerFb = _executeHandlerFb;
    }
    registerCsiHandler(id, handler) {
      id = this._identifier(id);
      if (this._csiHandlers[id] === undefined) {
        this._csiHandlers[id] = [];
      }
      var handlers = this._csiHandlers[id];
      handlers.push(handler);
      return {
        dispose: () => {
          var index = handlers.indexOf(handler);
          if (index !== -1) {
            handlers.splice(index, 1);
          }
        },
      };
    }
    clearCsiHandler(id) {
      if (this._csiHandlers[this._identifier(id)]) {
        delete this._csiHandlers[this._identifier(id)];
      }
    }
    setCsiHandlerFallback(_csiHandlerFb) {
      this._csiHandlerFb = _csiHandlerFb;
    }
    registerDcsHandler(id, handler) {
      return this._dcsParser.registerHandler(this._identifier(id), handler);
    }
    clearDcsHandler(id) {
      this._dcsParser.clearHandler(this._identifier(id));
    }
    setDcsHandlerFallback(fallback) {
      this._dcsParser.setHandlerFallback(fallback);
    }
    registerOscHandler(ident, handler) {
      return this._oscParser.registerHandler(ident, handler);
    }
    clearOscHandler(ident) {
      this._oscParser.clearHandler(ident);
    }
    setOscHandlerFallback(fallback) {
      this._oscParser.setHandlerFallback(fallback);
    }
    setErrorHandler(JSC$13541__errorHandler) {
      this.JSC$13541__errorHandler = JSC$13541__errorHandler;
    }
    clearErrorHandler() {
      this.JSC$13541__errorHandler = this._errorHandlerFb;
    }
    reset() {
      this.currentState = this.initialState;
      this._oscParser.reset();
      this._dcsParser.reset();
      this.JSC$13541__params.reset();
      this.JSC$13541__params.addParam(0);
      this.precedingJoinState = this._collect = 0;
      if (this.JSC$13541__parseStack.state !== 0) {
        this.JSC$13541__parseStack.state = 2;
        this.JSC$13541__parseStack.handlers = [];
      }
    }
    parse(data, length, promiseResult) {
      var code = 0;
      if (this.JSC$13541__parseStack.state)
        if (this.JSC$13541__parseStack.state === 2) {
          this.JSC$13541__parseStack.state = 0;
          code = this.JSC$13541__parseStack.chunkPos + 1;
        } else {
          if (promiseResult === undefined || this.JSC$13541__parseStack.state === 1) {
            this.JSC$13541__parseStack.state = 1;
            throw Error("improper continuation due to previous async handler, giving up parsing");
          }
          code = this.JSC$13541__parseStack.handlers;
          var handlerPos = this.JSC$13541__parseStack.handlerPos - 1;
          switch (this.JSC$13541__parseStack.state) {
            case 3:
              if (promiseResult === false && handlerPos > -1)
                for (; handlerPos >= 0; handlerPos--) {
                  var g = code[handlerPos](this.JSC$13541__params);
                  if (g === true) break;
                  else if (g instanceof Promise) {
                    this.JSC$13541__parseStack.handlerPos = handlerPos;
                    return g;
                  }
                }
              this.JSC$13541__parseStack.handlers = [];
              break;
            case 4:
              if (promiseResult === false && handlerPos > -1)
                for (; handlerPos >= 0 && ((g = code[handlerPos]()), g !== true); handlerPos--)
                  if (g instanceof Promise) {
                    this.JSC$13541__parseStack.handlerPos = handlerPos;
                    return g;
                  }
              this.JSC$13541__parseStack.handlers = [];
              break;
            case 6:
              code = data[this.JSC$13541__parseStack.chunkPos];
              if ((g = this._dcsParser.unhook(code !== 24 && code !== 26, promiseResult))) return g;
              if (code === 27) this.JSC$13541__parseStack.transition |= 1;
              this.JSC$13541__params.reset();
              this.JSC$13541__params.addParam(0);
              this._collect = 0;
              break;
            case 5:
              code = data[this.JSC$13541__parseStack.chunkPos];
              if ((g = this._oscParser.end(code !== 24 && code !== 26, promiseResult))) return g;
              if (code === 27) this.JSC$13541__parseStack.transition |= 1;
              this.JSC$13541__params.reset();
              this.JSC$13541__params.addParam(0);
              this._collect = 0;
          }
          this.JSC$13541__parseStack.state = 0;
          code = this.JSC$13541__parseStack.chunkPos + 1;
          this.precedingJoinState = 0;
          this.currentState = this.JSC$13541__parseStack.transition & 15;
        }
      for (handlerPos = code; handlerPos < length; ++handlerPos) {
        code = data[handlerPos];
        promiseResult =
          this._transitions.table[(this.currentState << 8) | (code < 160 ? code : 160)];
        switch (promiseResult >> 4) {
          case 2:
            for (g = handlerPos + 1; ; ++g) {
              if (g >= length || (code = data[g]) < 32 || (code > 126 && code < 160)) {
                this._printHandler(data, handlerPos, g);
                handlerPos = g - 1;
                break;
              }
              if (++g >= length || (code = data[g]) < 32 || (code > 126 && code < 160)) {
                this._printHandler(data, handlerPos, g);
                handlerPos = g - 1;
                break;
              }
              if (++g >= length || (code = data[g]) < 32 || (code > 126 && code < 160)) {
                this._printHandler(data, handlerPos, g);
                handlerPos = g - 1;
                break;
              }
              if (++g >= length || (code = data[g]) < 32 || (code > 126 && code < 160)) {
                this._printHandler(data, handlerPos, g);
                handlerPos = g - 1;
                break;
              }
            }
            break;
          case 3:
            if (this._executeHandlers[code]) this._executeHandlers[code]();
            else this._executeHandlerFb(code);
            this.precedingJoinState = 0;
            break;
          case 1:
            if (
              this.JSC$13541__errorHandler({
                position: handlerPos,
                code: code,
                currentState: this.currentState,
                collect: this._collect,
                params: this.JSC$13541__params,
                abort: false,
              }).abort
            )
              return;
            break;
          case 7:
            for (
              var h = this._csiHandlers[(this._collect << 8) | code], k = h ? h.length - 1 : -1;
              k >= 0 && ((g = h[k](this.JSC$13541__params)), g !== true);
              k--
            )
              if (g instanceof Promise) {
                saveParseStack(this, 3, h, k, promiseResult, handlerPos);
                return g;
              }
            if (k < 0) this._csiHandlerFb((this._collect << 8) | code, this.JSC$13541__params);
            this.precedingJoinState = 0;
            break;
          case 8:
            do
              switch (code) {
                case 59:
                  this.JSC$13541__params.addParam(0);
                  break;
                case 58:
                  this.JSC$13541__params.addSubParam(-1);
                  break;
                default:
                  h = undefined;
                  k = this.JSC$13541__params;
                  g = code - 48;
                  if (!(
                    k._rejectDigits ||
                    !(h = k._digitIsSub ? k._subParamsLength : k.length) ||
                    (k._digitIsSub && k._rejectSubDigits)
                  )) {
                    k = k._digitIsSub ? k._subParams : k.params;
                    var currentParam = k[h - 1];
                    k[h - 1] = ~currentParam ? Math.min(currentParam * 10 + g, 2147483647) : g;
                  }
              }
            while (++handlerPos < length && (code = data[handlerPos]) > 47 && code < 60);
            handlerPos--;
            break;
          case 9:
            this._collect <<= 8;
            this._collect |= code;
            break;
          case 10:
            for (
              k = (h = this._escHandlers[(this._collect << 8) | code]) ? h.length - 1 : -1;
              k >= 0 && ((g = h[k]()), g !== true);
              k--
            )
              if (g instanceof Promise) {
                saveParseStack(this, 4, h, k, promiseResult, handlerPos);
                return g;
              }
            if (k < 0) this._escHandlerFb((this._collect << 8) | code);
            this.precedingJoinState = 0;
            break;
          case 11:
            this.JSC$13541__params.reset();
            this.JSC$13541__params.addParam(0);
            this._collect = 0;
            break;
          case 12:
            this._dcsParser.hook((this._collect << 8) | code, this.JSC$13541__params);
            break;
          case 13:
            for (g = handlerPos + 1; ; ++g)
              if (
                g >= length ||
                (code = data[g]) === 24 ||
                code === 26 ||
                code === 27 ||
                (code > 127 && code < 160)
              ) {
                this._dcsParser.put(data, handlerPos, g);
                handlerPos = g - 1;
                break;
              }
            break;
          case 14:
            if ((g = this._dcsParser.unhook(code !== 24 && code !== 26))) {
              saveParseStack(this, 6, [], 0, promiseResult, handlerPos);
              return g;
            }
            if (code === 27) promiseResult |= 1;
            this.JSC$13541__params.reset();
            this.JSC$13541__params.addParam(0);
            this.precedingJoinState = this._collect = 0;
            break;
          case 4:
            this._oscParser.start();
            break;
          case 5:
            for (g = handlerPos + 1; ; g++)
              if (g >= length || (code = data[g]) < 32 || (code > 127 && code < 160)) {
                this._oscParser.put(data, handlerPos, g);
                handlerPos = g - 1;
                break;
              }
            break;
          case 6:
            if ((g = this._oscParser.end(code !== 24 && code !== 26))) {
              saveParseStack(this, 5, [], 0, promiseResult, handlerPos);
              return g;
            }
            if (code === 27) promiseResult |= 1;
            this.JSC$13541__params.reset();
            this.JSC$13541__params.addParam(0);
            this.precedingJoinState = this._collect = 0;
        }
        this.currentState = promiseResult & 15;
      }
    }
  };
  bmpCombiningRanges = [
    [768, 879],
    [1155, 1158],
    [1160, 1161],
    [1425, 1469],
    [1471, 1471],
    [1473, 1474],
    [1476, 1477],
    [1479, 1479],
    [1536, 1539],
    [1552, 1557],
    [1611, 1630],
    [1648, 1648],
    [1750, 1764],
    [1767, 1768],
    [1770, 1773],
    [1807, 1807],
    [1809, 1809],
    [1840, 1866],
    [1958, 1968],
    [2027, 2035],
    [2305, 2306],
    [2364, 2364],
    [2369, 2376],
    [2381, 2381],
    [2385, 2388],
    [2402, 2403],
    [2433, 2433],
    [2492, 2492],
    [2497, 2500],
    [2509, 2509],
    [2530, 2531],
    [2561, 2562],
    [2620, 2620],
    [2625, 2626],
    [2631, 2632],
    [2635, 2637],
    [2672, 2673],
    [2689, 2690],
    [2748, 2748],
    [2753, 2757],
    [2759, 2760],
    [2765, 2765],
    [2786, 2787],
    [2817, 2817],
    [2876, 2876],
    [2879, 2879],
    [2881, 2883],
    [2893, 2893],
    [2902, 2902],
    [2946, 2946],
    [3008, 3008],
    [3021, 3021],
    [3134, 3136],
    [3142, 3144],
    [3146, 3149],
    [3157, 3158],
    [3260, 3260],
    [3263, 3263],
    [3270, 3270],
    [3276, 3277],
    [3298, 3299],
    [3393, 3395],
    [3405, 3405],
    [3530, 3530],
    [3538, 3540],
    [3542, 3542],
    [3633, 3633],
    [3636, 3642],
    [3655, 3662],
    [3761, 3761],
    [3764, 3769],
    [3771, 3772],
    [3784, 3789],
    [3864, 3865],
    [3893, 3893],
    [3895, 3895],
    [3897, 3897],
    [3953, 3966],
    [3968, 3972],
    [3974, 3975],
    [3984, 3991],
    [3993, 4028],
    [4038, 4038],
    [4141, 4144],
    [4146, 4146],
    [4150, 4151],
    [4153, 4153],
    [4184, 4185],
    [4448, 4607],
    [4959, 4959],
    [5906, 5908],
    [5938, 5940],
    [5970, 5971],
    [6002, 6003],
    [6068, 6069],
    [6071, 6077],
    [6086, 6086],
    [6089, 6099],
    [6109, 6109],
    [6155, 6157],
    [6313, 6313],
    [6432, 6434],
    [6439, 6440],
    [6450, 6450],
    [6457, 6459],
    [6679, 6680],
    [6912, 6915],
    [6964, 6964],
    [6966, 6970],
    [6972, 6972],
    [6978, 6978],
    [7019, 7027],
    [7616, 7626],
    [7678, 7679],
    [8203, 8207],
    [8234, 8238],
    [8288, 8291],
    [8298, 8303],
    [8400, 8431],
    [12330, 12335],
    [12441, 12442],
    [43014, 43014],
    [43019, 43019],
    [43045, 43046],
    [64286, 64286],
    [65024, 65039],
    [65056, 65059],
    [65279, 65279],
    [65529, 65531],
  ];
  HIGH_COMBINING = [
    [68097, 68099],
    [68101, 68102],
    [68108, 68111],
    [68152, 68154],
    [68159, 68159],
    [119143, 119145],
    [119155, 119170],
    [119173, 119179],
    [119210, 119213],
    [119362, 119364],
    [917505, 917505],
    [917536, 917631],
    [917760, 917999],
  ];
  UnicodeV6 = class {
    constructor() {
      this.version = "6";
      if (!uint8Array) {
        uint8Array = new Uint8Array(65536);
        uint8Array.fill(1);
        uint8Array[0] = 0;
        uint8Array.fill(0, 1, 32);
        uint8Array.fill(0, 127, 160);
        uint8Array.fill(2, 4352, 4448);
        uint8Array[9001] = 2;
        uint8Array[9002] = 2;
        uint8Array.fill(2, 11904, 42192);
        uint8Array[12351] = 1;
        uint8Array.fill(2, 44032, 55204);
        uint8Array.fill(2, 63744, 64256);
        uint8Array.fill(2, 65040, 65050);
        uint8Array.fill(2, 65072, 65136);
        uint8Array.fill(2, 65280, 65377);
        uint8Array.fill(2, 65504, 65511);
        for (let a = 0; a < bmpCombiningRanges.length; ++a)
          uint8Array.fill(0, bmpCombiningRanges[a][0], bmpCombiningRanges[a][1] + 1);
      }
    }
    wcwidth(codepoint) {
      if (codepoint < 32) codepoint = 0;
      else if (codepoint < 127) codepoint = 1;
      else if (codepoint < 65536) codepoint = uint8Array[codepoint];
      else {
        a: {
          var low = 0;
          let high = HIGH_COMBINING.length - 1,
            mid;
          if (!(codepoint < HIGH_COMBINING[0][0] || codepoint > HIGH_COMBINING[high][1]))
            for (; high >= low;) {
              mid = (low + high) >> 1;
              if (codepoint > HIGH_COMBINING[mid][1]) low = mid + 1;
              else if (codepoint < HIGH_COMBINING[mid][0]) high = mid - 1;
              else {
                low = true;
                break a;
              }
            }
          low = false;
        }
        codepoint = low
          ? 0
          : (codepoint >= 131072 && codepoint <= 196605) ||
              (codepoint >= 196608 && codepoint <= 262141)
            ? 2
            : 1;
      }
      return codepoint;
    }
    charProperties(codepoint, preceding) {
      codepoint = this.wcwidth(codepoint);
      var shouldJoin = codepoint === 0 && preceding !== 0;
      if (shouldJoin) {
        preceding = (preceding >> 1) & 3;
        if (preceding === 0) {
          shouldJoin = false;
        } else {
          if (preceding > codepoint) {
            codepoint = preceding;
          }
        }
      }
      return createUnicodePropertyValue(codepoint, shouldJoin);
    }
  };
  UnicodeService = class {
    constructor() {
      this._providers = Object.create(null);
      this.JSC$13547__active = "";
      this._onChange = new Emitter2();
      this.onChange = this._onChange.event;
      var _activeProvider = new UnicodeV6();
      this.register(_activeProvider);
      this.JSC$13547__active = _activeProvider.version;
      this._activeProvider = _activeProvider;
    }
    dispose() {
      this._onChange.dispose();
    }
    get versions() {
      return Object.keys(this._providers);
    }
    get activeVersion() {
      return this.JSC$13547__active;
    }
    set activeVersion(JSC$13547__active) {
      if (!this._providers[JSC$13547__active])
        throw Error(`unknown Unicode version "${JSC$13547__active}"`);
      this.JSC$13547__active = JSC$13547__active;
      this._activeProvider = this._providers[JSC$13547__active];
      this._onChange.fire(JSC$13547__active);
    }
    register(provider) {
      this._providers[provider.version] = provider;
    }
    wcwidth(codepoint) {
      return this._activeProvider.wcwidth(codepoint);
    }
    getStringCellWidth(str) {
      var totalWidth = 0,
        preceding = 0,
        length = str.length;
      for (let h = 0; h < length; ++h) {
        var code = str.charCodeAt(h);
        if (55296 <= code && code <= 56319) {
          if (++h >= length) return totalWidth + this.wcwidth(code);
          var g = str.charCodeAt(h);
          if (56320 <= g && g <= 57343) {
            code = (code - 55296) * 1024 + g - 56320 + 65536;
          } else {
            totalWidth += this.wcwidth(g);
          }
        }
        code = this.charProperties(code, preceding);
        g = (code >> 1) & 3;
        if ((code & 1) !== 0) {
          g -= (preceding >> 1) & 3;
        }
        totalWidth += g;
        preceding = code;
      }
      return totalWidth;
    }
    charProperties(codepoint, preceding) {
      return this._activeProvider.charProperties(codepoint, preceding);
    }
  };
  GLEVEL = {
    "(": 0,
    ")": 1,
    "*": 2,
    "+": 3,
    "-": 1,
    ".": 2,
  };
  dirtyRowSwapTemp = 0;
  InputHandler = class extends Disposable2 {
    constructor(
      _bufferService,
      JSC$13560__charsetService,
      _coreService,
      JSC$13560__logService,
      _optionsService,
      JSC$13560__oscLinkService,
      _coreMouseService,
      _unicodeService
    ) {
      var JSC$13560__parser = new EscapeSequenceParser();
      super();
      this._bufferService = _bufferService;
      this.JSC$13560__charsetService = JSC$13560__charsetService;
      this._coreService = _coreService;
      this.JSC$13560__logService = JSC$13560__logService;
      this._optionsService = _optionsService;
      this.JSC$13560__oscLinkService = JSC$13560__oscLinkService;
      this._coreMouseService = _coreMouseService;
      this._unicodeService = _unicodeService;
      this.JSC$13560__parser = JSC$13560__parser;
      this._parseBuffer = new Uint32Array(4096);
      this._stringDecoder = new StringToUtf32();
      this._utf8Decoder = new Utf8ToUtf32();
      this._iconName = this._windowTitle = "";
      this._windowTitleStack = [];
      this._iconNameStack = [];
      this._curAttrData = DEFAULT_ATTR_DATA.clone();
      this._eraseAttrDataInternal = DEFAULT_ATTR_DATA.clone();
      this._onRequestBell = this._register(new Emitter2());
      this.onRequestBell = this._onRequestBell.event;
      this._onRequestRefreshRows = this._register(new Emitter2());
      this.onRequestRefreshRows = this._onRequestRefreshRows.event;
      this._onRequestReset = this._register(new Emitter2());
      this.onRequestReset = this._onRequestReset.event;
      this._onRequestSendFocus = this._register(new Emitter2());
      this.onRequestSendFocus = this._onRequestSendFocus.event;
      this._onRequestSyncScrollBar = this._register(new Emitter2());
      this._onRequestWindowsOptionsReport = this._register(new Emitter2());
      this.onRequestWindowsOptionsReport = this._onRequestWindowsOptionsReport.event;
      this._onA11yChar = this._register(new Emitter2());
      this.onA11yChar = this._onA11yChar.event;
      this._onA11yTab = this._register(new Emitter2());
      this.onA11yTab = this._onA11yTab.event;
      this.JSC$13560__onCursorMove = this._register(new Emitter2());
      this.onCursorMove = this.JSC$13560__onCursorMove.event;
      this.JSC$13560__onLineFeed = this._register(new Emitter2());
      this.onLineFeed = this.JSC$13560__onLineFeed.event;
      this.JSC$13560__onScroll = this._register(new Emitter2());
      this.onScroll = this.JSC$13560__onScroll.event;
      this.JSC$13560__onTitleChange = this._register(new Emitter2());
      this.onTitleChange = this.JSC$13560__onTitleChange.event;
      this._onColor = this._register(new Emitter2());
      this.onColor = this._onColor.event;
      this.JSC$13560__parseStack = {
        paused: false,
        cursorStartX: 0,
        cursorStartY: 0,
        decodedLength: 0,
        position: 0,
      };
      this._specialColors = [256, 257, 258];
      this._register(this.JSC$13560__parser);
      this._dirtyRowTracker = new DirtyRowService(this._bufferService);
      this.JSC$13560__activeBuffer = this._bufferService.buffer;
      this._register(
        this._bufferService.buffers.onBufferActivate(
          (event) => (this.JSC$13560__activeBuffer = event.activeBuffer)
        )
      );
      this.JSC$13560__parser.setCsiHandlerFallback((ident, params) => {
        this.JSC$13560__logService.debug("Unknown CSI code: ", {
          identifier: this.JSC$13560__parser.identToString(ident),
          params: params.toArray(),
        });
      });
      this.JSC$13560__parser.setEscHandlerFallback((ident) => {
        this.JSC$13560__logService.debug("Unknown ESC code: ", {
          identifier: this.JSC$13560__parser.identToString(ident),
        });
      });
      this.JSC$13560__parser.setExecuteHandlerFallback((code) => {
        this.JSC$13560__logService.debug("Unknown EXECUTE code: ", {
          code: code,
        });
      });
      this.JSC$13560__parser.setOscHandlerFallback((identifier, action, data) => {
        this.JSC$13560__logService.debug("Unknown OSC code: ", {
          identifier: identifier,
          action: action,
          data: data,
        });
      });
      this.JSC$13560__parser.setDcsHandlerFallback((ident, action, payload) => {
        if (action === "HOOK") {
          payload = payload.toArray();
        }
        this.JSC$13560__logService.debug("Unknown DCS code: ", {
          identifier: this.JSC$13560__parser.identToString(ident),
          action: action,
          payload: payload,
        });
      });
      this.JSC$13560__parser.setPrintHandler((data, start, end) => this.print(data, start, end));
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "@",
        },
        (params) => this.insertChars(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          intermediates: " ",
          final: "@",
        },
        (params) => this.scrollLeft(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "A",
        },
        (params) => this.cursorUp(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          intermediates: " ",
          final: "A",
        },
        (params) => this.scrollRight(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "B",
        },
        (params) => this.cursorDown(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "C",
        },
        (params) => this.cursorForward(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "D",
        },
        (params) => this.cursorBackward(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "E",
        },
        (params) => this.cursorNextLine(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "F",
        },
        (params) => this.cursorPrecedingLine(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "G",
        },
        (params) => this.cursorCharAbsolute(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "H",
        },
        (params) => this.cursorPosition(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "I",
        },
        (params) => this.cursorForwardTab(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "J",
        },
        (params) => this.eraseInDisplay(params, false)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          prefix: "?",
          final: "J",
        },
        (params) => this.eraseInDisplay(params, true)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "K",
        },
        (params) => this.eraseInLine(params, false)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          prefix: "?",
          final: "K",
        },
        (params) => this.eraseInLine(params, true)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "L",
        },
        (params) => this.insertLines(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "M",
        },
        (params) => this.deleteLines(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "P",
        },
        (params) => this.deleteChars(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "S",
        },
        (params) => this.scrollUp(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "T",
        },
        (params) => this.scrollDown(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "X",
        },
        (params) => this.eraseChars(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "Z",
        },
        (params) => this.cursorBackwardTab(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "`",
        },
        (params) => this.charPosAbsolute(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "a",
        },
        (params) => this.hPositionRelative(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "b",
        },
        (params) => this.repeatPrecedingCharacter(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "c",
        },
        (params) => this.sendDeviceAttributesPrimary(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          prefix: ">",
          final: "c",
        },
        (params) => this.sendDeviceAttributesSecondary(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "d",
        },
        (params) => this.linePosAbsolute(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "e",
        },
        (params) => this.vPositionRelative(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "f",
        },
        (params) => this.hVPosition(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "g",
        },
        (params) => this.tabClear(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "h",
        },
        (params) => this.setMode(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          prefix: "?",
          final: "h",
        },
        (params) => {
          for (let n = 0; n < params.length; n++)
            switch (params.params[n]) {
              case 1:
                this._coreService.decPrivateModes.applicationCursorKeys = true;
                break;
              case 2:
                this.JSC$13560__charsetService.setgCharset(0, savedCharset);
                this.JSC$13560__charsetService.setgCharset(1, savedCharset);
                this.JSC$13560__charsetService.setgCharset(2, savedCharset);
                this.JSC$13560__charsetService.setgCharset(3, savedCharset);
                break;
              case 3:
                if (this._optionsService.rawOptions.windowOptions.setWinLines) {
                  this._bufferService.resize(132, this._bufferService.rows);
                  this._onRequestReset.fire();
                }
                break;
              case 6:
                this._coreService.decPrivateModes.origin = true;
                this._setCursor(0, 0);
                break;
              case 7:
                this._coreService.decPrivateModes.wraparound = true;
                break;
              case 12:
                this._optionsService.options.cursorBlink = true;
                break;
              case 45:
                this._coreService.decPrivateModes.reverseWraparound = true;
                break;
              case 66:
                this.JSC$13560__logService.debug("Serial port requested application keypad.");
                this._coreService.decPrivateModes.applicationKeypad = true;
                this._onRequestSyncScrollBar.fire();
                break;
              case 9:
                this._coreMouseService.activeProtocol = "X10";
                break;
              case 1e3:
                this._coreMouseService.activeProtocol = "VT200";
                break;
              case 1002:
                this._coreMouseService.activeProtocol = "DRAG";
                break;
              case 1003:
                this._coreMouseService.activeProtocol = "ANY";
                break;
              case 1004:
                this._coreService.decPrivateModes.sendFocus = true;
                this._onRequestSendFocus.fire();
                break;
              case 1005:
                this.JSC$13560__logService.debug("DECSET 1005 not supported (see #2507)");
                break;
              case 1006:
                this._coreMouseService.activeEncoding = "SGR";
                break;
              case 1015:
                this.JSC$13560__logService.debug("DECSET 1015 not supported (see #2507)");
                break;
              case 1016:
                this._coreMouseService.activeEncoding = "SGR_PIXELS";
                break;
              case 25:
                this._coreService.isCursorHidden = false;
                break;
              case 1048:
                this.saveCursor();
                break;
              case 1049:
                this.saveCursor();
              case 47:
              case 1047:
                this._bufferService.buffers.activateAltBuffer(this._eraseAttrData());
                this._coreService.isCursorInitialized = true;
                this._onRequestRefreshRows.fire(undefined);
                this._onRequestSyncScrollBar.fire();
                break;
              case 2004:
                this._coreService.decPrivateModes.bracketedPasteMode = true;
                break;
              case 2026:
                this._coreService.decPrivateModes.synchronizedOutput = true;
            }
          return true;
        }
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "l",
        },
        (params) => this.resetMode(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          prefix: "?",
          final: "l",
        },
        (params) => {
          for (let n = 0; n < params.length; n++)
            switch (params.params[n]) {
              case 1:
                this._coreService.decPrivateModes.applicationCursorKeys = false;
                break;
              case 3:
                if (this._optionsService.rawOptions.windowOptions.setWinLines) {
                  this._bufferService.resize(80, this._bufferService.rows);
                  this._onRequestReset.fire();
                }
                break;
              case 6:
                this._coreService.decPrivateModes.origin = false;
                this._setCursor(0, 0);
                break;
              case 7:
                this._coreService.decPrivateModes.wraparound = false;
                break;
              case 12:
                this._optionsService.options.cursorBlink = false;
                break;
              case 45:
                this._coreService.decPrivateModes.reverseWraparound = false;
                break;
              case 66:
                this.JSC$13560__logService.debug("Switching back to normal keypad.");
                this._coreService.decPrivateModes.applicationKeypad = false;
                this._onRequestSyncScrollBar.fire();
                break;
              case 9:
              case 1e3:
              case 1002:
              case 1003:
                this._coreMouseService.activeProtocol = "NONE";
                break;
              case 1004:
                this._coreService.decPrivateModes.sendFocus = false;
                break;
              case 1005:
                this.JSC$13560__logService.debug("DECRST 1005 not supported (see #2507)");
                break;
              case 1006:
                this._coreMouseService.activeEncoding = "DEFAULT";
                break;
              case 1015:
                this.JSC$13560__logService.debug("DECRST 1015 not supported (see #2507)");
                break;
              case 1016:
                this._coreMouseService.activeEncoding = "DEFAULT";
                break;
              case 25:
                this._coreService.isCursorHidden = true;
                break;
              case 1048:
                this.restoreCursor();
                break;
              case 1049:
              case 47:
              case 1047:
                this._bufferService.buffers.activateNormalBuffer();
                if (params.params[n] === 1049) this.restoreCursor();
                this._coreService.isCursorInitialized = true;
                this._onRequestRefreshRows.fire(undefined);
                this._onRequestSyncScrollBar.fire();
                break;
              case 2004:
                this._coreService.decPrivateModes.bracketedPasteMode = false;
                break;
              case 2026:
                this._coreService.decPrivateModes.synchronizedOutput = false;
                this._onRequestRefreshRows.fire(undefined);
            }
          return true;
        }
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "m",
        },
        (params) => this.charAttributes(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "n",
        },
        (params) => this.deviceStatus(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          prefix: "?",
          final: "n",
        },
        (params) => {
          switch (params.params[0]) {
            case 6:
              this._coreService.triggerDataEvent(
                `${C0Codes.ESC}[?${this.JSC$13560__activeBuffer.y + 1};${this.JSC$13560__activeBuffer.x + 1}R`
              );
          }
          return true;
        }
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          intermediates: "!",
          final: "p",
        },
        (params) => this.softReset(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          intermediates: " ",
          final: "q",
        },
        (params) => this.setCursorStyle(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "r",
        },
        (params) => this.setScrollRegion(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "s",
        },
        (params) => this.saveCursor(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "t",
        },
        (params) => this.windowOptions(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          final: "u",
        },
        (params) => this.restoreCursor(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          intermediates: "'",
          final: "}",
        },
        (params) => this.insertColumns(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          intermediates: "'",
          final: "~",
        },
        (params) => this.deleteColumns(params)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          intermediates: '"',
          final: "q",
        },
        (params) => {
          params = params.params[0];
          if (params === 1) {
            this._curAttrData.bg |= 536870912;
          }
          if (params === 2 || params === 0) this._curAttrData.bg &= -536870913;
          return true;
        }
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          intermediates: "$",
          final: "p",
        },
        (params) => handleRequestMode(this, params, true)
      );
      this.JSC$13560__parser.registerCsiHandler(
        {
          prefix: "?",
          intermediates: "$",
          final: "p",
        },
        (params) => handleRequestMode(this, params, false)
      );
      this.JSC$13560__parser.setExecuteHandler(C0Codes.BEL, () => this.bell());
      this.JSC$13560__parser.setExecuteHandler(C0Codes.LF, () => this.lineFeed());
      this.JSC$13560__parser.setExecuteHandler(C0Codes.VT, () => this.lineFeed());
      this.JSC$13560__parser.setExecuteHandler(C0Codes.FF, () => this.lineFeed());
      this.JSC$13560__parser.setExecuteHandler(C0Codes.CR, () => this.carriageReturn());
      this.JSC$13560__parser.setExecuteHandler(C0Codes.BS, () => this.backspace());
      this.JSC$13560__parser.setExecuteHandler(C0Codes.HT, () => this.tab());
      this.JSC$13560__parser.setExecuteHandler(C0Codes.SO, () => this.shiftOut());
      this.JSC$13560__parser.setExecuteHandler(C0Codes.SI, () => this.shiftIn());
      this.JSC$13560__parser.setExecuteHandler(C13.IND, () => this.index());
      this.JSC$13560__parser.setExecuteHandler(C13.NEL, () => this.nextLine());
      this.JSC$13560__parser.setExecuteHandler(C13.HTS, () => this.tabSet());
      this.JSC$13560__parser.registerOscHandler(
        0,
        new OscHandler((data) => {
          this.setTitle(data);
          setIconName(this, data);
          return true;
        })
      );
      this.JSC$13560__parser.registerOscHandler(
        1,
        new OscHandler((data) => setIconName(this, data))
      );
      this.JSC$13560__parser.registerOscHandler(2, new OscHandler((data) => this.setTitle(data)));
      this.JSC$13560__parser.registerOscHandler(
        4,
        new OscHandler((data) => this.setOrReportIndexedColor(data))
      );
      this.JSC$13560__parser.registerOscHandler(
        8,
        new OscHandler((data) => {
          {
            let semicolonIndex = data.indexOf(";");
            if (semicolonIndex === -1) var paramsOrResult = true;
            else {
              paramsOrResult = data.slice(0, semicolonIndex).trim();
              paramsOrResult = (data = data.slice(semicolonIndex + 1))
                ? this._createHyperlink(paramsOrResult, data)
                : paramsOrResult.trim()
                  ? false
                  : this._finishHyperlink();
            }
          }
          return paramsOrResult;
        })
      );
      this.JSC$13560__parser.registerOscHandler(
        10,
        new OscHandler((data) => this.setOrReportFgColor(data))
      );
      this.JSC$13560__parser.registerOscHandler(
        11,
        new OscHandler((data) => this.setOrReportBgColor(data))
      );
      this.JSC$13560__parser.registerOscHandler(
        12,
        new OscHandler((data) => this.setOrReportCursorColor(data))
      );
      this.JSC$13560__parser.registerOscHandler(
        104,
        new OscHandler((data) => this.restoreIndexedColor(data))
      );
      this.JSC$13560__parser.registerOscHandler(
        110,
        new OscHandler((data) => this.restoreFgColor(data))
      );
      this.JSC$13560__parser.registerOscHandler(
        111,
        new OscHandler((data) => this.restoreBgColor(data))
      );
      this.JSC$13560__parser.registerOscHandler(
        112,
        new OscHandler((data) => this.restoreCursorColor(data))
      );
      this.JSC$13560__parser.registerEscHandler(
        {
          final: "7",
        },
        () => this.saveCursor()
      );
      this.JSC$13560__parser.registerEscHandler(
        {
          final: "8",
        },
        () => this.restoreCursor()
      );
      this.JSC$13560__parser.registerEscHandler(
        {
          final: "D",
        },
        () => this.index()
      );
      this.JSC$13560__parser.registerEscHandler(
        {
          final: "E",
        },
        () => this.nextLine()
      );
      this.JSC$13560__parser.registerEscHandler(
        {
          final: "H",
        },
        () => this.tabSet()
      );
      this.JSC$13560__parser.registerEscHandler(
        {
          final: "M",
        },
        () => this.reverseIndex()
      );
      this.JSC$13560__parser.registerEscHandler(
        {
          final: "=",
        },
        () => this.keypadApplicationMode()
      );
      this.JSC$13560__parser.registerEscHandler(
        {
          final: ">",
        },
        () => this.keypadNumericMode()
      );
      this.JSC$13560__parser.registerEscHandler(
        {
          final: "c",
        },
        () => this.fullReset()
      );
      this.JSC$13560__parser.registerEscHandler(
        {
          final: "n",
        },
        () => this.setgLevel(2)
      );
      this.JSC$13560__parser.registerEscHandler(
        {
          final: "o",
        },
        () => this.setgLevel(3)
      );
      this.JSC$13560__parser.registerEscHandler(
        {
          final: "|",
        },
        () => this.setgLevel(3)
      );
      this.JSC$13560__parser.registerEscHandler(
        {
          final: "}",
        },
        () => this.setgLevel(2)
      );
      this.JSC$13560__parser.registerEscHandler(
        {
          final: "~",
        },
        () => this.setgLevel(1)
      );
      this.JSC$13560__parser.registerEscHandler(
        {
          intermediates: "%",
          final: "@",
        },
        () => this.selectDefaultCharset()
      );
      this.JSC$13560__parser.registerEscHandler(
        {
          intermediates: "%",
          final: "G",
        },
        () => this.selectDefaultCharset()
      );
      for (let final in CHARSETS) {
        this.JSC$13560__parser.registerEscHandler(
          {
            intermediates: "(",
            final: final,
          },
          () => this.selectCharset("(" + final)
        );
        this.JSC$13560__parser.registerEscHandler(
          {
            intermediates: ")",
            final: final,
          },
          () => this.selectCharset(")" + final)
        );
        this.JSC$13560__parser.registerEscHandler(
          {
            intermediates: "*",
            final: final,
          },
          () => this.selectCharset("*" + final)
        );
        this.JSC$13560__parser.registerEscHandler(
          {
            intermediates: "+",
            final: final,
          },
          () => this.selectCharset("+" + final)
        );
        this.JSC$13560__parser.registerEscHandler(
          {
            intermediates: "-",
            final: final,
          },
          () => this.selectCharset("-" + final)
        );
        this.JSC$13560__parser.registerEscHandler(
          {
            intermediates: ".",
            final: final,
          },
          () => this.selectCharset("." + final)
        );
        this.JSC$13560__parser.registerEscHandler(
          {
            intermediates: "/",
            final: final,
          },
          () => this.selectCharset("/" + final)
        );
      }
      this.JSC$13560__parser.registerEscHandler(
        {
          intermediates: "#",
          final: "8",
        },
        () => this.screenAlignmentPattern()
      );
      this.JSC$13560__parser.setErrorHandler((parsingState) => {
        this.JSC$13560__logService.error("Parsing error: ", parsingState);
        return parsingState;
      });
      this.JSC$13560__parser.registerDcsHandler(
        {
          intermediates: "$",
          final: "q",
        },
        new DcsHandler((data) => handleRequestStatusString(this, data))
      );
    }
    _logSlowResolvingAsync(promise) {
      if (this.JSC$13560__logService.logLevel <= 3) {
        Promise.race([
          promise,
          new Promise((resolve, reject) => setTimeout(() => reject("#SLOW_TIMEOUT"), 5e3)),
        ]).catch((error) => {
          if (error !== "#SLOW_TIMEOUT") throw error;
          console.warn("async parser handler taking longer than 5000 ms");
        });
      }
    }
    _getCurrentLinkId() {
      return this._curAttrData.extended.urlId;
    }
    parse(data, promiseResult) {
      var cursorStartX = this.JSC$13560__activeBuffer.x,
        cursorStartY = this.JSC$13560__activeBuffer.y,
        position = 0,
        paused = this.JSC$13560__parseStack.paused;
      if (paused) {
        if (
          (promiseResult = this.JSC$13560__parser.parse(
            this._parseBuffer,
            this.JSC$13560__parseStack.decodedLength,
            promiseResult
          ))
        ) {
          this._logSlowResolvingAsync(promiseResult);
          return promiseResult;
        }
        cursorStartX = this.JSC$13560__parseStack.cursorStartX;
        cursorStartY = this.JSC$13560__parseStack.cursorStartY;
        this.JSC$13560__parseStack.paused = false;
        if (data.length > 131072) {
          position = this.JSC$13560__parseStack.position + 131072;
        }
      }
      if (this.JSC$13560__logService.logLevel <= 1) {
        this.JSC$13560__logService.debug(
          `parsing data ${typeof data === "string" ? ` "${data}"` : ` "${Array.prototype.map.call(data, (code) => String.fromCharCode(code)).join("")}"`}`
        );
      }
      if (this.JSC$13560__logService.logLevel === 0) {
        this.JSC$13560__logService.trace(
          "parsing data (codes)",
          typeof data === "string" ? data.split("").map((item) => item.charCodeAt(0)) : data
        );
      }
      if (this._parseBuffer.length < data.length && this._parseBuffer.length < 131072) {
        this._parseBuffer = new Uint32Array(Math.min(data.length, 131072));
      }
      if (!paused) {
        this._dirtyRowTracker.clearRange();
      }
      if (data.length > 131072)
        for (; position < data.length; position += 131072) {
          promiseResult = position + 131072 < data.length ? position + 131072 : data.length;
          paused =
            typeof data === "string"
              ? this._stringDecoder.decode(
                  data.substring(position, promiseResult),
                  this._parseBuffer
                )
              : this._utf8Decoder.decode(data.subarray(position, promiseResult), this._parseBuffer);
          if ((promiseResult = this.JSC$13560__parser.parse(this._parseBuffer, paused))) {
            saveInputParseState(this, cursorStartX, cursorStartY, paused, position);
            this._logSlowResolvingAsync(promiseResult);
            return promiseResult;
          }
        }
      else if (
        !paused &&
        ((data =
          typeof data === "string"
            ? this._stringDecoder.decode(data, this._parseBuffer)
            : this._utf8Decoder.decode(data, this._parseBuffer)),
        (promiseResult = this.JSC$13560__parser.parse(this._parseBuffer, data)))
      ) {
        saveInputParseState(this, cursorStartX, cursorStartY, data, 0);
        this._logSlowResolvingAsync(promiseResult);
        return promiseResult;
      }
      if (!(
        this.JSC$13560__activeBuffer.x === cursorStartX &&
        this.JSC$13560__activeBuffer.y === cursorStartY
      )) {
        this.JSC$13560__onCursorMove.fire();
      }
      cursorStartX =
        this._dirtyRowTracker.end +
        (this._bufferService.buffer.ybase - this._bufferService.buffer.ydisp);
      cursorStartY =
        this._dirtyRowTracker.start +
        (this._bufferService.buffer.ybase - this._bufferService.buffer.ydisp);
      if (cursorStartY < this._bufferService.rows) {
        this._onRequestRefreshRows.fire({
          start: Math.min(cursorStartY, this._bufferService.rows - 1),
          end: Math.min(cursorStartX, this._bufferService.rows - 1),
        });
      }
    }
    print(data, start, end) {
      var width,
        charset = this.JSC$13560__charsetService.charset,
        screenReaderMode = this._optionsService.rawOptions.screenReaderMode,
        cols = this._bufferService.cols,
        wraparound = this._coreService.decPrivateModes.wraparound,
        insertMode = this._coreService.modes.insertMode,
        _curAttrData = this._curAttrData,
        bufferRow = this.JSC$13560__activeBuffer.lines.get(
          this.JSC$13560__activeBuffer.ybase + this.JSC$13560__activeBuffer.y
        );
      this._dirtyRowTracker.markDirty(this.JSC$13560__activeBuffer.y);
      if (
        this.JSC$13560__activeBuffer.x &&
        end - start > 0 &&
        bufferRow.getWidth(this.JSC$13560__activeBuffer.x - 1) === 2
      ) {
        bufferRow.setCellFromCodepoint(this.JSC$13560__activeBuffer.x - 1, 0, 1, _curAttrData);
      }
      var precedingJoinState = this.JSC$13560__parser.precedingJoinState;
      for (let v = start; v < end; ++v) {
        var code = data[v];
        if (code < 127 && charset && (width = charset[String.fromCharCode(code)])) {
          code = width.charCodeAt(0);
        }
        var charProps = this._unicodeService.charProperties(code, precedingJoinState);
        width = (charProps >> 1) & 3;
        var isJoined = (charProps & 1) !== 0;
        let oldWidth = isJoined ? (precedingJoinState >> 1) & 3 : 0;
        precedingJoinState = charProps;
        if (screenReaderMode) {
          this._onA11yChar.fire(stringFromCodePoint(code));
        }
        if (this._curAttrData.extended.urlId) {
          this.JSC$13560__oscLinkService.addLineToLink(
            this._curAttrData.extended.urlId,
            this.JSC$13560__activeBuffer.ybase + this.JSC$13560__activeBuffer.y
          );
        }
        if (this.JSC$13560__activeBuffer.x + width - oldWidth > cols)
          if (wraparound) {
            charProps = bufferRow;
            let oldCursorX = this.JSC$13560__activeBuffer.x - oldWidth;
            this.JSC$13560__activeBuffer.x = oldWidth;
            this.JSC$13560__activeBuffer.y++;
            if (this.JSC$13560__activeBuffer.y === this.JSC$13560__activeBuffer.scrollBottom + 1) {
              this.JSC$13560__activeBuffer.y--;
              this._bufferService.scroll(this._eraseAttrData(), true);
            } else {
              if (this.JSC$13560__activeBuffer.y >= this._bufferService.rows) {
                this.JSC$13560__activeBuffer.y = this._bufferService.rows - 1;
              }
              this.JSC$13560__activeBuffer.lines.get(
                this.JSC$13560__activeBuffer.ybase + this.JSC$13560__activeBuffer.y
              ).isWrapped = true;
            }
            bufferRow = this.JSC$13560__activeBuffer.lines.get(
              this.JSC$13560__activeBuffer.ybase + this.JSC$13560__activeBuffer.y
            );
            for (
              oldWidth > 0 &&
              bufferRow instanceof BufferLine &&
              copyCellsFrom(bufferRow, charProps, oldCursorX, 0, oldWidth, false);
              oldCursorX < cols;
            )
              charProps.setCellFromCodepoint(oldCursorX++, 0, 1, _curAttrData);
          } else {
            this.JSC$13560__activeBuffer.x = cols - 1;
            if (width === 2) continue;
          }
        if (isJoined && this.JSC$13560__activeBuffer.x)
          for (
            isJoined = bufferRow.getWidth(this.JSC$13560__activeBuffer.x - 1) ? 1 : 2,
              bufferRow.addCodepointToCell(this.JSC$13560__activeBuffer.x - isJoined, code, width),
              code = width - oldWidth;
            --code >= 0;
          )
            bufferRow.setCellFromCodepoint(this.JSC$13560__activeBuffer.x++, 0, 0, _curAttrData);
        else {
          if (insertMode) {
            bufferRow.insertCells(
              this.JSC$13560__activeBuffer.x,
              width - oldWidth,
              this.JSC$13560__activeBuffer.getNullCell(_curAttrData)
            );
            if (bufferRow.getWidth(cols - 1) === 2)
              bufferRow.setCellFromCodepoint(cols - 1, 0, 1, _curAttrData);
          }
          bufferRow.setCellFromCodepoint(
            this.JSC$13560__activeBuffer.x++,
            code,
            width,
            _curAttrData
          );
          if (width > 0)
            for (; --width;)
              bufferRow.setCellFromCodepoint(this.JSC$13560__activeBuffer.x++, 0, 0, _curAttrData);
        }
      }
      this.JSC$13560__parser.precedingJoinState = precedingJoinState;
      if (
        this.JSC$13560__activeBuffer.x < cols &&
        end - start > 0 &&
        bufferRow.getWidth(this.JSC$13560__activeBuffer.x) === 0 &&
        !bufferRow.hasContent(this.JSC$13560__activeBuffer.x)
      ) {
        bufferRow.setCellFromCodepoint(this.JSC$13560__activeBuffer.x, 0, 1, _curAttrData);
      }
      this._dirtyRowTracker.markDirty(this.JSC$13560__activeBuffer.y);
    }
    registerCsiHandler(identifier, callback) {
      return identifier.final !== "t" || identifier.prefix || identifier.intermediates
        ? this.JSC$13560__parser.registerCsiHandler(identifier, callback)
        : this.JSC$13560__parser.registerCsiHandler(identifier, (params) =>
            isWindowOptionAllowed(params.params[0], this._optionsService.rawOptions.windowOptions)
              ? callback(params)
              : true
          );
    }
    registerDcsHandler(identifier, callback) {
      return this.JSC$13560__parser.registerDcsHandler(identifier, new DcsHandler(callback));
    }
    registerEscHandler(identifier, callback) {
      return this.JSC$13560__parser.registerEscHandler(identifier, callback);
    }
    registerOscHandler(identifier, callback) {
      return this.JSC$13560__parser.registerOscHandler(identifier, new OscHandler(callback));
    }
    bell() {
      this._onRequestBell.fire();
      return true;
    }
    lineFeed() {
      this._dirtyRowTracker.markDirty(this.JSC$13560__activeBuffer.y);
      if (this._optionsService.rawOptions.convertEol) {
        this.JSC$13560__activeBuffer.x = 0;
      }
      this.JSC$13560__activeBuffer.y++;
      if (this.JSC$13560__activeBuffer.y === this.JSC$13560__activeBuffer.scrollBottom + 1) {
        this.JSC$13560__activeBuffer.y--;
        this._bufferService.scroll(this._eraseAttrData());
      } else {
        if (this.JSC$13560__activeBuffer.y >= this._bufferService.rows) {
          this.JSC$13560__activeBuffer.y = this._bufferService.rows - 1;
        } else {
          this.JSC$13560__activeBuffer.lines.get(
            this.JSC$13560__activeBuffer.ybase + this.JSC$13560__activeBuffer.y
          ).isWrapped = false;
        }
      }
      if (this.JSC$13560__activeBuffer.x >= this._bufferService.cols) {
        this.JSC$13560__activeBuffer.x--;
      }
      this._dirtyRowTracker.markDirty(this.JSC$13560__activeBuffer.y);
      this.JSC$13560__onLineFeed.fire();
      return true;
    }
    carriageReturn() {
      this.JSC$13560__activeBuffer.x = 0;
      return true;
    }
    backspace() {
      if (!this._coreService.decPrivateModes.reverseWraparound) {
        this._restrictCursor();
        if (this.JSC$13560__activeBuffer.x > 0) this.JSC$13560__activeBuffer.x--;
        return true;
      }
      this._restrictCursor(this._bufferService.cols);
      if (this.JSC$13560__activeBuffer.x > 0) this.JSC$13560__activeBuffer.x--;
      else if (
        this.JSC$13560__activeBuffer.x === 0 &&
        this.JSC$13560__activeBuffer.y > this.JSC$13560__activeBuffer.scrollTop &&
        this.JSC$13560__activeBuffer.y <= this.JSC$13560__activeBuffer.scrollBottom &&
        this.JSC$13560__activeBuffer.lines.get(
          this.JSC$13560__activeBuffer.ybase + this.JSC$13560__activeBuffer.y
        )?.isWrapped
      ) {
        this.JSC$13560__activeBuffer.lines.get(
          this.JSC$13560__activeBuffer.ybase + this.JSC$13560__activeBuffer.y
        ).isWrapped = false;
        this.JSC$13560__activeBuffer.y--;
        this.JSC$13560__activeBuffer.x = this._bufferService.cols - 1;
        let line = this.JSC$13560__activeBuffer.lines.get(
          this.JSC$13560__activeBuffer.ybase + this.JSC$13560__activeBuffer.y
        );
        if (
          line.hasWidth(this.JSC$13560__activeBuffer.x) &&
          !line.hasContent(this.JSC$13560__activeBuffer.x)
        ) {
          this.JSC$13560__activeBuffer.x--;
        }
      }
      this._restrictCursor();
      return true;
    }
    tab() {
      if (this.JSC$13560__activeBuffer.x >= this._bufferService.cols) return true;
      var originalX = this.JSC$13560__activeBuffer.x;
      this.JSC$13560__activeBuffer.x = this.JSC$13560__activeBuffer.nextStop();
      if (this._optionsService.rawOptions.screenReaderMode) {
        this._onA11yTab.fire(this.JSC$13560__activeBuffer.x - originalX);
      }
      return true;
    }
    shiftOut() {
      this.JSC$13560__charsetService.setgLevel(1);
      return true;
    }
    shiftIn() {
      this.JSC$13560__charsetService.setgLevel(0);
      return true;
    }
    _restrictCursor(maxCol = this._bufferService.cols - 1) {
      this.JSC$13560__activeBuffer.x = Math.min(
        maxCol,
        Math.max(0, this.JSC$13560__activeBuffer.x)
      );
      this.JSC$13560__activeBuffer.y = this._coreService.decPrivateModes.origin
        ? Math.min(
            this.JSC$13560__activeBuffer.scrollBottom,
            Math.max(this.JSC$13560__activeBuffer.scrollTop, this.JSC$13560__activeBuffer.y)
          )
        : Math.min(this._bufferService.rows - 1, Math.max(0, this.JSC$13560__activeBuffer.y));
      this._dirtyRowTracker.markDirty(this.JSC$13560__activeBuffer.y);
    }
    _setCursor(a, b) {
      this._dirtyRowTracker.markDirty(this.JSC$13560__activeBuffer.y);
      if (this._coreService.decPrivateModes.origin) {
        this.JSC$13560__activeBuffer.x = a;
        this.JSC$13560__activeBuffer.y = this.JSC$13560__activeBuffer.scrollTop + b;
      } else {
        this.JSC$13560__activeBuffer.x = a;
        this.JSC$13560__activeBuffer.y = b;
      }
      this._restrictCursor();
      this._dirtyRowTracker.markDirty(this.JSC$13560__activeBuffer.y);
    }
    _moveCursor(dx, dy) {
      this._restrictCursor();
      this._setCursor(this.JSC$13560__activeBuffer.x + dx, this.JSC$13560__activeBuffer.y + dy);
    }
    cursorUp(params) {
      var distanceFromScrollTop =
        this.JSC$13560__activeBuffer.y - this.JSC$13560__activeBuffer.scrollTop;
      if (distanceFromScrollTop >= 0) {
        this._moveCursor(0, -Math.min(distanceFromScrollTop, params.params[0] || 1));
      } else {
        this._moveCursor(0, -(params.params[0] || 1));
      }
      return true;
    }
    cursorDown(params) {
      var distanceToScrollBottom =
        this.JSC$13560__activeBuffer.scrollBottom - this.JSC$13560__activeBuffer.y;
      if (distanceToScrollBottom >= 0) {
        this._moveCursor(0, Math.min(distanceToScrollBottom, params.params[0] || 1));
      } else {
        this._moveCursor(0, params.params[0] || 1);
      }
      return true;
    }
    cursorForward(params) {
      this._moveCursor(params.params[0] || 1, 0);
      return true;
    }
    cursorBackward(params) {
      this._moveCursor(-(params.params[0] || 1), 0);
      return true;
    }
    cursorNextLine(params) {
      this.cursorDown(params);
      this.JSC$13560__activeBuffer.x = 0;
      return true;
    }
    cursorPrecedingLine(params) {
      this.cursorUp(params);
      this.JSC$13560__activeBuffer.x = 0;
      return true;
    }
    cursorCharAbsolute(params) {
      this._setCursor((params.params[0] || 1) - 1, this.JSC$13560__activeBuffer.y);
      return true;
    }
    cursorPosition(params) {
      this._setCursor(
        params.length >= 2 ? (params.params[1] || 1) - 1 : 0,
        (params.params[0] || 1) - 1
      );
      return true;
    }
    charPosAbsolute(params) {
      this._setCursor((params.params[0] || 1) - 1, this.JSC$13560__activeBuffer.y);
      return true;
    }
    hPositionRelative(params) {
      this._moveCursor(params.params[0] || 1, 0);
      return true;
    }
    linePosAbsolute(params) {
      this._setCursor(this.JSC$13560__activeBuffer.x, (params.params[0] || 1) - 1);
      return true;
    }
    vPositionRelative(params) {
      this._moveCursor(0, params.params[0] || 1);
      return true;
    }
    hVPosition(params) {
      this.cursorPosition(params);
      return true;
    }
    tabClear(params) {
      params = params.params[0];
      if (params === 0) {
        delete this.JSC$13560__activeBuffer.tabs[this.JSC$13560__activeBuffer.x];
      } else {
        if (params === 3) {
          this.JSC$13560__activeBuffer.tabs = {};
        }
      }
      return true;
    }
    cursorForwardTab(params) {
      if (this.JSC$13560__activeBuffer.x >= this._bufferService.cols) return true;
      for (params = params.params[0] || 1; params--;)
        this.JSC$13560__activeBuffer.x = this.JSC$13560__activeBuffer.nextStop();
      return true;
    }
    cursorBackwardTab(params) {
      if (this.JSC$13560__activeBuffer.x >= this._bufferService.cols) return true;
      for (params = params.params[0] || 1; params--;)
        this.JSC$13560__activeBuffer.x = this.JSC$13560__activeBuffer.prevStop();
      return true;
    }
    _eraseInBufferLine(a, start, end, clearWrap = false, respectProtected = false) {
      a = this.JSC$13560__activeBuffer.lines.get(this.JSC$13560__activeBuffer.ybase + a);
      a.replaceCells(
        start,
        end,
        this.JSC$13560__activeBuffer.getNullCell(this._eraseAttrData()),
        respectProtected
      );
      if (clearWrap) {
        a.isWrapped = false;
      }
    }
    _resetBufferLine(a, respectProtected = false) {
      var line = this.JSC$13560__activeBuffer.lines.get(this.JSC$13560__activeBuffer.ybase + a);
      if (line) {
        line.fill(
          this.JSC$13560__activeBuffer.getNullCell(this._eraseAttrData()),
          respectProtected
        );
        this._bufferService.buffer.clearMarkers(this.JSC$13560__activeBuffer.ybase + a);
        line.isWrapped = false;
      }
    }
    eraseInDisplay(params, respectProtected = false) {
      this._restrictCursor(this._bufferService.cols);
      switch (params.params[0]) {
        case 0:
          params = this.JSC$13560__activeBuffer.y;
          this._dirtyRowTracker.markDirty(params);
          for (
            this._eraseInBufferLine(
              params++,
              this.JSC$13560__activeBuffer.x,
              this._bufferService.cols,
              this.JSC$13560__activeBuffer.x === 0,
              respectProtected
            );
            params < this._bufferService.rows;
            params++
          )
            this._resetBufferLine(params, respectProtected);
          this._dirtyRowTracker.markDirty(params);
          break;
        case 1:
          params = this.JSC$13560__activeBuffer.y;
          this._dirtyRowTracker.markDirty(params);
          this._eraseInBufferLine(
            params,
            0,
            this.JSC$13560__activeBuffer.x + 1,
            true,
            respectProtected
          );
          if (this.JSC$13560__activeBuffer.x + 1 >= this._bufferService.cols)
            this.JSC$13560__activeBuffer.lines.get(params + 1).isWrapped = false;
          for (; params--;) this._resetBufferLine(params, respectProtected);
          this._dirtyRowTracker.markDirty(0);
          break;
        case 2:
          if (this._optionsService.rawOptions.scrollOnEraseInDisplay) {
            params = this._bufferService.rows;
            for (
              this._dirtyRowTracker.markRangeDirty(0, params - 1);
              params-- &&
              !this.JSC$13560__activeBuffer.lines
                .get(this.JSC$13560__activeBuffer.ybase + params)
                ?.getTrimmedLength();
            );
            for (; params >= 0; params--) this._bufferService.scroll(this._eraseAttrData());
          } else {
            params = this._bufferService.rows;
            for (this._dirtyRowTracker.markDirty(params - 1); params--;)
              this._resetBufferLine(params, respectProtected);
            this._dirtyRowTracker.markDirty(0);
          }
          break;
        case 3:
          respectProtected = this.JSC$13560__activeBuffer.lines.length - this._bufferService.rows;
          if (respectProtected > 0) {
            this.JSC$13560__activeBuffer.lines.trimStart(respectProtected);
            this.JSC$13560__activeBuffer.ybase = Math.max(
              this.JSC$13560__activeBuffer.ybase - respectProtected,
              0
            );
            this.JSC$13560__activeBuffer.ydisp = Math.max(
              this.JSC$13560__activeBuffer.ydisp - respectProtected,
              0
            );
            this.JSC$13560__onScroll.fire(0);
          }
      }
      return true;
    }
    eraseInLine(params, respectProtected = false) {
      this._restrictCursor(this._bufferService.cols);
      switch (params.params[0]) {
        case 0:
          this._eraseInBufferLine(
            this.JSC$13560__activeBuffer.y,
            this.JSC$13560__activeBuffer.x,
            this._bufferService.cols,
            this.JSC$13560__activeBuffer.x === 0,
            respectProtected
          );
          break;
        case 1:
          this._eraseInBufferLine(
            this.JSC$13560__activeBuffer.y,
            0,
            this.JSC$13560__activeBuffer.x + 1,
            false,
            respectProtected
          );
          break;
        case 2:
          this._eraseInBufferLine(
            this.JSC$13560__activeBuffer.y,
            0,
            this._bufferService.cols,
            true,
            respectProtected
          );
      }
      this._dirtyRowTracker.markDirty(this.JSC$13560__activeBuffer.y);
      return true;
    }
    insertLines(params) {
      this._restrictCursor();
      params = params.params[0] || 1;
      if (
        this.JSC$13560__activeBuffer.y > this.JSC$13560__activeBuffer.scrollBottom ||
        this.JSC$13560__activeBuffer.y < this.JSC$13560__activeBuffer.scrollTop
      )
        return true;
      for (
        var row = this.JSC$13560__activeBuffer.ybase + this.JSC$13560__activeBuffer.y,
          scrollBottomRow =
            this._bufferService.rows -
            1 +
            this.JSC$13560__activeBuffer.ybase -
            (this._bufferService.rows - 1 - this.JSC$13560__activeBuffer.scrollBottom) +
            1;
        params--;
      ) {
        this.JSC$13560__activeBuffer.lines.splice(scrollBottomRow - 1, 1);
        this.JSC$13560__activeBuffer.lines.splice(
          row,
          0,
          this.JSC$13560__activeBuffer.getBlankLine(this._eraseAttrData())
        );
      }
      this._dirtyRowTracker.markRangeDirty(
        this.JSC$13560__activeBuffer.y,
        this.JSC$13560__activeBuffer.scrollBottom
      );
      this.JSC$13560__activeBuffer.x = 0;
      return true;
    }
    deleteLines(params) {
      this._restrictCursor();
      params = params.params[0] || 1;
      if (
        this.JSC$13560__activeBuffer.y > this.JSC$13560__activeBuffer.scrollBottom ||
        this.JSC$13560__activeBuffer.y < this.JSC$13560__activeBuffer.scrollTop
      )
        return true;
      var row = this.JSC$13560__activeBuffer.ybase + this.JSC$13560__activeBuffer.y;
      var scrollBottomRow =
        this._bufferService.rows - 1 - this.JSC$13560__activeBuffer.scrollBottom;
      for (
        scrollBottomRow =
          this._bufferService.rows - 1 + this.JSC$13560__activeBuffer.ybase - scrollBottomRow;
        params--;
      ) {
        this.JSC$13560__activeBuffer.lines.splice(row, 1);
        this.JSC$13560__activeBuffer.lines.splice(
          scrollBottomRow,
          0,
          this.JSC$13560__activeBuffer.getBlankLine(this._eraseAttrData())
        );
      }
      this._dirtyRowTracker.markRangeDirty(
        this.JSC$13560__activeBuffer.y,
        this.JSC$13560__activeBuffer.scrollBottom
      );
      this.JSC$13560__activeBuffer.x = 0;
      return true;
    }
    insertChars(params) {
      this._restrictCursor();
      var line = this.JSC$13560__activeBuffer.lines.get(
        this.JSC$13560__activeBuffer.ybase + this.JSC$13560__activeBuffer.y
      );
      if (line) {
        line.insertCells(
          this.JSC$13560__activeBuffer.x,
          params.params[0] || 1,
          this.JSC$13560__activeBuffer.getNullCell(this._eraseAttrData())
        );
        this._dirtyRowTracker.markDirty(this.JSC$13560__activeBuffer.y);
      }
      return true;
    }
    deleteChars(params) {
      this._restrictCursor();
      var line = this.JSC$13560__activeBuffer.lines.get(
        this.JSC$13560__activeBuffer.ybase + this.JSC$13560__activeBuffer.y
      );
      if (line) {
        line.deleteCells(
          this.JSC$13560__activeBuffer.x,
          params.params[0] || 1,
          this.JSC$13560__activeBuffer.getNullCell(this._eraseAttrData())
        );
        this._dirtyRowTracker.markDirty(this.JSC$13560__activeBuffer.y);
      }
      return true;
    }
    scrollUp(params) {
      for (params = params.params[0] || 1; params--;) {
        this.JSC$13560__activeBuffer.lines.splice(
          this.JSC$13560__activeBuffer.ybase + this.JSC$13560__activeBuffer.scrollTop,
          1
        );
        this.JSC$13560__activeBuffer.lines.splice(
          this.JSC$13560__activeBuffer.ybase + this.JSC$13560__activeBuffer.scrollBottom,
          0,
          this.JSC$13560__activeBuffer.getBlankLine(this._eraseAttrData())
        );
      }
      this._dirtyRowTracker.markRangeDirty(
        this.JSC$13560__activeBuffer.scrollTop,
        this.JSC$13560__activeBuffer.scrollBottom
      );
      return true;
    }
    scrollDown(params) {
      for (params = params.params[0] || 1; params--;) {
        this.JSC$13560__activeBuffer.lines.splice(
          this.JSC$13560__activeBuffer.ybase + this.JSC$13560__activeBuffer.scrollBottom,
          1
        );
        this.JSC$13560__activeBuffer.lines.splice(
          this.JSC$13560__activeBuffer.ybase + this.JSC$13560__activeBuffer.scrollTop,
          0,
          this.JSC$13560__activeBuffer.getBlankLine(DEFAULT_ATTR_DATA)
        );
      }
      this._dirtyRowTracker.markRangeDirty(
        this.JSC$13560__activeBuffer.scrollTop,
        this.JSC$13560__activeBuffer.scrollBottom
      );
      return true;
    }
    scrollLeft(params) {
      if (
        this.JSC$13560__activeBuffer.y > this.JSC$13560__activeBuffer.scrollBottom ||
        this.JSC$13560__activeBuffer.y < this.JSC$13560__activeBuffer.scrollTop
      )
        return true;
      params = params.params[0] || 1;
      for (
        let b = this.JSC$13560__activeBuffer.scrollTop;
        b <= this.JSC$13560__activeBuffer.scrollBottom;
        ++b
      ) {
        let line = this.JSC$13560__activeBuffer.lines.get(this.JSC$13560__activeBuffer.ybase + b);
        line.deleteCells(
          0,
          params,
          this.JSC$13560__activeBuffer.getNullCell(this._eraseAttrData())
        );
        line.isWrapped = false;
      }
      this._dirtyRowTracker.markRangeDirty(
        this.JSC$13560__activeBuffer.scrollTop,
        this.JSC$13560__activeBuffer.scrollBottom
      );
      return true;
    }
    scrollRight(params) {
      if (
        this.JSC$13560__activeBuffer.y > this.JSC$13560__activeBuffer.scrollBottom ||
        this.JSC$13560__activeBuffer.y < this.JSC$13560__activeBuffer.scrollTop
      )
        return true;
      params = params.params[0] || 1;
      for (
        let b = this.JSC$13560__activeBuffer.scrollTop;
        b <= this.JSC$13560__activeBuffer.scrollBottom;
        ++b
      ) {
        let line = this.JSC$13560__activeBuffer.lines.get(this.JSC$13560__activeBuffer.ybase + b);
        line.insertCells(
          0,
          params,
          this.JSC$13560__activeBuffer.getNullCell(this._eraseAttrData())
        );
        line.isWrapped = false;
      }
      this._dirtyRowTracker.markRangeDirty(
        this.JSC$13560__activeBuffer.scrollTop,
        this.JSC$13560__activeBuffer.scrollBottom
      );
      return true;
    }
    insertColumns(params) {
      if (
        this.JSC$13560__activeBuffer.y > this.JSC$13560__activeBuffer.scrollBottom ||
        this.JSC$13560__activeBuffer.y < this.JSC$13560__activeBuffer.scrollTop
      )
        return true;
      params = params.params[0] || 1;
      for (
        let b = this.JSC$13560__activeBuffer.scrollTop;
        b <= this.JSC$13560__activeBuffer.scrollBottom;
        ++b
      ) {
        let line = this.JSC$13560__activeBuffer.lines.get(this.JSC$13560__activeBuffer.ybase + b);
        line.insertCells(
          this.JSC$13560__activeBuffer.x,
          params,
          this.JSC$13560__activeBuffer.getNullCell(this._eraseAttrData())
        );
        line.isWrapped = false;
      }
      this._dirtyRowTracker.markRangeDirty(
        this.JSC$13560__activeBuffer.scrollTop,
        this.JSC$13560__activeBuffer.scrollBottom
      );
      return true;
    }
    deleteColumns(params) {
      if (
        this.JSC$13560__activeBuffer.y > this.JSC$13560__activeBuffer.scrollBottom ||
        this.JSC$13560__activeBuffer.y < this.JSC$13560__activeBuffer.scrollTop
      )
        return true;
      params = params.params[0] || 1;
      for (
        let b = this.JSC$13560__activeBuffer.scrollTop;
        b <= this.JSC$13560__activeBuffer.scrollBottom;
        ++b
      ) {
        let line = this.JSC$13560__activeBuffer.lines.get(this.JSC$13560__activeBuffer.ybase + b);
        line.deleteCells(
          this.JSC$13560__activeBuffer.x,
          params,
          this.JSC$13560__activeBuffer.getNullCell(this._eraseAttrData())
        );
        line.isWrapped = false;
      }
      this._dirtyRowTracker.markRangeDirty(
        this.JSC$13560__activeBuffer.scrollTop,
        this.JSC$13560__activeBuffer.scrollBottom
      );
      return true;
    }
    eraseChars(params) {
      this._restrictCursor();
      var line = this.JSC$13560__activeBuffer.lines.get(
        this.JSC$13560__activeBuffer.ybase + this.JSC$13560__activeBuffer.y
      );
      if (line) {
        line.replaceCells(
          this.JSC$13560__activeBuffer.x,
          this.JSC$13560__activeBuffer.x + (params.params[0] || 1),
          this.JSC$13560__activeBuffer.getNullCell(this._eraseAttrData())
        );
        this._dirtyRowTracker.markDirty(this.JSC$13560__activeBuffer.y);
      }
      return true;
    }
    repeatPrecedingCharacter(params) {
      var buffer = this.JSC$13560__parser.precedingJoinState;
      if (!buffer) return true;
      params = params.params[0] || 1;
      buffer = this.JSC$13560__activeBuffer.x - ((buffer >> 1) & 3);
      var charOrEnd = this.JSC$13560__activeBuffer.lines
        .get(this.JSC$13560__activeBuffer.ybase + this.JSC$13560__activeBuffer.y)
        .getString(buffer);
      buffer = new Uint32Array(charOrEnd.length * params);
      var codepointCount = 0;
      for (var f = 0; f < charOrEnd.length;) {
        let codePoint = charOrEnd.codePointAt(f) || 0;
        buffer[codepointCount++] = codePoint;
        f += codePoint > 65535 ? 2 : 1;
      }
      charOrEnd = codepointCount;
      for (f = 1; f < params; ++f) {
        buffer.copyWithin(charOrEnd, 0, codepointCount);
        charOrEnd += codepointCount;
      }
      this.print(buffer, 0, charOrEnd);
      return true;
    }
    sendDeviceAttributesPrimary(params) {
      if (params.params[0] > 0) return true;
      if (this._is("xterm") || this._is("rxvt-unicode") || this._is("screen")) {
        this._coreService.triggerDataEvent(C0Codes.ESC + "[?1;2c");
      } else {
        if (this._is("linux")) {
          this._coreService.triggerDataEvent(C0Codes.ESC + "[?6c");
        }
      }
      return true;
    }
    sendDeviceAttributesSecondary(params) {
      if (params.params[0] > 0) return true;
      if (this._is("xterm")) {
        this._coreService.triggerDataEvent(C0Codes.ESC + "[>0;276;0c");
      } else {
        if (this._is("rxvt-unicode")) {
          this._coreService.triggerDataEvent(C0Codes.ESC + "[>85;95;0c");
        } else {
          if (this._is("linux")) {
            this._coreService.triggerDataEvent(params.params[0] + "c");
          } else {
            if (this._is("screen")) {
              this._coreService.triggerDataEvent(C0Codes.ESC + "[>83;40003;0c");
            }
          }
        }
      }
      return true;
    }
    _is(termName) {
      return (this._optionsService.rawOptions.termName + "").indexOf(termName) === 0;
    }
    setMode(params) {
      for (let b = 0; b < params.length; b++)
        switch (params.params[b]) {
          case 4:
            this._coreService.modes.insertMode = true;
            break;
          case 20:
            this._optionsService.options.convertEol = true;
        }
      return true;
    }
    resetMode(params) {
      for (let b = 0; b < params.length; b++)
        switch (params.params[b]) {
          case 4:
            this._coreService.modes.insertMode = false;
            break;
          case 20:
            this._optionsService.options.convertEol = false;
        }
      return true;
    }
    _updateAttrColor(color, mode, redOrIndex, green, blue) {
      if (mode === 2) {
        mode = [redOrIndex, green, blue];
        color =
          ((color | 50331648) & -16777216) |
          ((mode[0] & 255) << 16) |
          ((mode[1] & 255) << 8) |
          (mode[2] & 255);
      } else {
        if (mode === 5) {
          color = (color & -50331904) | 33554432 | (redOrIndex & 255);
        }
      }
      return color;
    }
    _extractColor(a, b, c) {
      var d = [0, 0, -1, 0, 0, 0],
        slotOffset = 0,
        consumedCount = 0;
      do {
        d[consumedCount + slotOffset] = a.params[b + consumedCount];
        if (a.hasSubParams(b + consumedCount)) {
          a = a.getSubParams(b + consumedCount);
          b = 0;
          do {
            if (d[1] === 5) slotOffset = 1;
            d[consumedCount + b + 1 + slotOffset] = a[b];
          } while (++b < a.length && b + consumedCount + 1 + slotOffset < d.length);
          break;
        }
        if (
          (d[1] === 5 && consumedCount + slotOffset >= 2) ||
          (d[1] === 2 && consumedCount + slotOffset >= 5)
        )
          break;
        if (d[1]) {
          slotOffset = 1;
        }
      } while (++consumedCount + b < a.length && consumedCount + slotOffset < d.length);
      for (slotOffset = 2; slotOffset < d.length; ++slotOffset) {
        if (d[slotOffset] === -1) d[slotOffset] = 0;
      }
      switch (d[0]) {
        case 38:
          c.fg = this._updateAttrColor(c.fg, d[1], d[3], d[4], d[5]);
          break;
        case 48:
          c.bg = this._updateAttrColor(c.bg, d[1], d[3], d[4], d[5]);
          break;
        case 58:
          c.extended = c.extended.clone();
          c.extended.underlineColor = this._updateAttrColor(
            c.extended.underlineColor,
            d[1],
            d[3],
            d[4],
            d[5]
          );
      }
      return consumedCount;
    }
    _processUnderline(underlineStyle, attrData) {
      attrData.extended = attrData.extended.clone();
      if (!~underlineStyle || underlineStyle > 5) underlineStyle = 1;
      attrData.extended.underlineStyle = underlineStyle;
      attrData.fg |= 268435456;
      if (underlineStyle === 0) {
        attrData.fg &= -268435457;
      }
      attrData.updateExtended();
    }
    _processSGR0(attrData) {
      attrData.fg = DEFAULT_ATTR_DATA.fg;
      attrData.bg = DEFAULT_ATTR_DATA.bg;
      attrData.extended = attrData.extended.clone();
      attrData.extended.underlineStyle = 0;
      attrData.extended.underlineColor &= -67108864;
      attrData.updateExtended();
    }
    charAttributes(params) {
      if (params.length === 1 && params.params[0] === 0) {
        this._processSGR0(this._curAttrData);
        return true;
      }
      var length = params.length,
        _curAttrData = this._curAttrData;
      for (let index = 0; index < length; index++) {
        var param = params.params[index];
        if (param >= 30 && param <= 37) {
          _curAttrData.fg &= -50331904;
          _curAttrData.fg |= 16777216 | (param - 30);
        } else {
          if (param >= 40 && param <= 47) {
            _curAttrData.bg &= -50331904;
            _curAttrData.bg |= 16777216 | (param - 40);
          } else {
            if (param >= 90 && param <= 97) {
              _curAttrData.fg &= -50331904;
              _curAttrData.fg |= (param - 90) | 16777224;
            } else {
              if (param >= 100 && param <= 107) {
                _curAttrData.bg &= -50331904;
                _curAttrData.bg |= (param - 100) | 16777224;
              } else {
                if (param === 0) {
                  this._processSGR0(_curAttrData);
                } else {
                  if (param === 1) {
                    _curAttrData.fg |= 134217728;
                  } else {
                    if (param === 3) {
                      _curAttrData.bg |= 67108864;
                    } else {
                      if (param === 4) {
                        _curAttrData.fg |= 268435456;
                        this._processUnderline(
                          params.hasSubParams(index) ? params.getSubParams(index)[0] : 1,
                          _curAttrData
                        );
                      } else {
                        if (param === 5) {
                          _curAttrData.fg |= 536870912;
                        } else {
                          if (param === 7) {
                            _curAttrData.fg |= 67108864;
                          } else {
                            if (param === 8) {
                              _curAttrData.fg |= 1073741824;
                            } else {
                              if (param === 9) {
                                _curAttrData.fg |= 2147483648;
                              } else {
                                if (param === 2) {
                                  _curAttrData.bg |= 134217728;
                                } else {
                                  if (param === 21) {
                                    this._processUnderline(2, _curAttrData);
                                  } else {
                                    if (param === 22) {
                                      _curAttrData.fg &= -134217729;
                                      _curAttrData.bg &= -134217729;
                                    } else {
                                      if (param === 23) {
                                        _curAttrData.bg &= -67108865;
                                      } else {
                                        if (param === 24) {
                                          _curAttrData.fg &= -268435457;
                                          this._processUnderline(0, _curAttrData);
                                        } else {
                                          if (param === 25) {
                                            _curAttrData.fg &= -536870913;
                                          } else {
                                            if (param === 27) {
                                              _curAttrData.fg &= -67108865;
                                            } else {
                                              if (param === 28) {
                                                _curAttrData.fg &= -1073741825;
                                              } else {
                                                if (param === 29) {
                                                  _curAttrData.fg &= 2147483647;
                                                } else {
                                                  if (param === 39) {
                                                    _curAttrData.fg &= -67108864;
                                                    _curAttrData.fg |=
                                                      DEFAULT_ATTR_DATA.fg & 16777215;
                                                  } else {
                                                    if (param === 49) {
                                                      _curAttrData.bg &= -67108864;
                                                      _curAttrData.bg |=
                                                        DEFAULT_ATTR_DATA.bg & 16777215;
                                                    } else {
                                                      if (
                                                        param === 38 ||
                                                        param === 48 ||
                                                        param === 58
                                                      ) {
                                                        index += this._extractColor(
                                                          params,
                                                          index,
                                                          _curAttrData
                                                        );
                                                      } else {
                                                        if (param === 53) {
                                                          _curAttrData.bg |= 1073741824;
                                                        } else {
                                                          if (param === 55) {
                                                            _curAttrData.bg &= -1073741825;
                                                          } else {
                                                            if (param === 59) {
                                                              _curAttrData.extended =
                                                                _curAttrData.extended.clone();
                                                              _curAttrData.extended.underlineColor =
                                                                -1;
                                                              _curAttrData.updateExtended();
                                                            } else {
                                                              if (param === 100) {
                                                                _curAttrData.fg &= -67108864;
                                                                _curAttrData.fg |=
                                                                  DEFAULT_ATTR_DATA.fg & 16777215;
                                                                _curAttrData.bg &= -67108864;
                                                                _curAttrData.bg |=
                                                                  DEFAULT_ATTR_DATA.bg & 16777215;
                                                              } else {
                                                                this.JSC$13560__logService.debug(
                                                                  "Unknown SGR attribute: %d.",
                                                                  param
                                                                );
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
                  }
                }
              }
            }
          }
        }
      }
      return true;
    }
    deviceStatus(params) {
      switch (params.params[0]) {
        case 5:
          this._coreService.triggerDataEvent(`${C0Codes.ESC}[0n`);
          break;
        case 6:
          this._coreService.triggerDataEvent(
            `${C0Codes.ESC}[${this.JSC$13560__activeBuffer.y + 1};${this.JSC$13560__activeBuffer.x + 1}R`
          );
      }
      return true;
    }
    softReset() {
      this._coreService.isCursorHidden = false;
      this._onRequestSyncScrollBar.fire();
      this.JSC$13560__activeBuffer.scrollTop = 0;
      this.JSC$13560__activeBuffer.scrollBottom = this._bufferService.rows - 1;
      this._curAttrData = DEFAULT_ATTR_DATA.clone();
      this._coreService.reset();
      this.JSC$13560__charsetService.reset();
      this.JSC$13560__activeBuffer.savedX = 0;
      this.JSC$13560__activeBuffer.savedY = this.JSC$13560__activeBuffer.ybase;
      this.JSC$13560__activeBuffer.savedCurAttrData.fg = this._curAttrData.fg;
      this.JSC$13560__activeBuffer.savedCurAttrData.bg = this._curAttrData.bg;
      this.JSC$13560__activeBuffer.savedCharset = this.JSC$13560__charsetService.charset;
      this._coreService.decPrivateModes.origin = false;
      return true;
    }
    setCursorStyle(params) {
      params = params.length === 0 ? 1 : params.params[0];
      if (params === 0) {
        this._coreService.decPrivateModes.cursorStyle = undefined;
        this._coreService.decPrivateModes.cursorBlink = undefined;
      } else {
        switch (params) {
          case 1:
          case 2:
            this._coreService.decPrivateModes.cursorStyle = "block";
            break;
          case 3:
          case 4:
            this._coreService.decPrivateModes.cursorStyle = "underline";
            break;
          case 5:
          case 6:
            this._coreService.decPrivateModes.cursorStyle = "bar";
        }
        this._coreService.decPrivateModes.cursorBlink = params % 2 === 1;
      }
      return true;
    }
    setScrollRegion(params) {
      var topRow = params.params[0] || 1,
        bottomRow;
      if (
        params.length < 2 ||
        (bottomRow = params.params[1]) > this._bufferService.rows ||
        bottomRow === 0
      )
        bottomRow = this._bufferService.rows;
      if (bottomRow > topRow) {
        this.JSC$13560__activeBuffer.scrollTop = topRow - 1;
        this.JSC$13560__activeBuffer.scrollBottom = bottomRow - 1;
        this._setCursor(0, 0);
      }
      return true;
    }
    windowOptions(params) {
      if (!isWindowOptionAllowed(params.params[0], this._optionsService.rawOptions.windowOptions))
        return true;
      var param = params.length > 1 ? params.params[1] : 0;
      switch (params.params[0]) {
        case 14:
          if (param !== 2) this._onRequestWindowsOptionsReport.fire(0);
          break;
        case 16:
          this._onRequestWindowsOptionsReport.fire(1);
          break;
        case 18:
          if (this._bufferService)
            this._coreService.triggerDataEvent(
              `${C0Codes.ESC}[8;${this._bufferService.rows};${this._bufferService.cols}t`
            );
          break;
        case 22:
          if (param === 0 || param === 2) {
            this._windowTitleStack.push(this._windowTitle);
            if (this._windowTitleStack.length > 10) this._windowTitleStack.shift();
          }
          if (param === 0 || param === 1) {
            this._iconNameStack.push(this._iconName);
            if (this._iconNameStack.length > 10) this._iconNameStack.shift();
          }
          break;
        case 23:
          if ((param === 0 || param === 2) && this._windowTitleStack.length)
            this.setTitle(this._windowTitleStack.pop());
          if ((param === 0 || param === 1) && this._iconNameStack.length)
            setIconName(this, this._iconNameStack.pop());
      }
      return true;
    }
    saveCursor() {
      this.JSC$13560__activeBuffer.savedX = this.JSC$13560__activeBuffer.x;
      this.JSC$13560__activeBuffer.savedY =
        this.JSC$13560__activeBuffer.ybase + this.JSC$13560__activeBuffer.y;
      this.JSC$13560__activeBuffer.savedCurAttrData.fg = this._curAttrData.fg;
      this.JSC$13560__activeBuffer.savedCurAttrData.bg = this._curAttrData.bg;
      this.JSC$13560__activeBuffer.savedCharset = this.JSC$13560__charsetService.charset;
      return true;
    }
    restoreCursor() {
      this.JSC$13560__activeBuffer.x = this.JSC$13560__activeBuffer.savedX || 0;
      this.JSC$13560__activeBuffer.y = Math.max(
        this.JSC$13560__activeBuffer.savedY - this.JSC$13560__activeBuffer.ybase,
        0
      );
      this._curAttrData.fg = this.JSC$13560__activeBuffer.savedCurAttrData.fg;
      this._curAttrData.bg = this.JSC$13560__activeBuffer.savedCurAttrData.bg;
      this.JSC$13560__charsetService.charset = this._savedCharset;
      if (this.JSC$13560__activeBuffer.savedCharset) {
        this.JSC$13560__charsetService.charset = this.JSC$13560__activeBuffer.savedCharset;
      }
      this._restrictCursor();
      return true;
    }
    setTitle(_windowTitle) {
      this._windowTitle = _windowTitle;
      this.JSC$13560__onTitleChange.fire(_windowTitle);
      return true;
    }
    setOrReportIndexedColor(data) {
      var actions = [];
      for (data = data.split(";"); data.length > 1;) {
        var index = data.shift(),
          color = data.shift();
        if (/^\d+$/.exec(index)) {
          index = parseInt(index);
          if (0 <= index && index < 256) {
            if (color === "?") {
              actions.push({
                type: 0,
                index: index,
              });
            } else {
              if ((color = xParseColor(color))) {
                actions.push({
                  type: 1,
                  index: index,
                  color: color,
                });
              }
            }
          }
        }
      }
      if (actions.length) {
        this._onColor.fire(actions);
      }
      return true;
    }
    _createHyperlink(params, uri) {
      if (this._curAttrData.extended.urlId) {
        this._finishHyperlink();
      }
      params = params.split(":");
      var id,
        index = params.findIndex((item) => item.startsWith("id="));
      if (index !== -1) {
        id = params[index].slice(3) || undefined;
      }
      this._curAttrData.extended = this._curAttrData.extended.clone();
      this._curAttrData.extended.urlId = this.JSC$13560__oscLinkService.registerLink({
        id: id,
        uri: uri,
      });
      this._curAttrData.updateExtended();
      return true;
    }
    _finishHyperlink() {
      this._curAttrData.extended = this._curAttrData.extended.clone();
      this._curAttrData.extended.urlId = 0;
      this._curAttrData.updateExtended();
      return true;
    }
    _setOrReportSpecialColor(data, colorIndex) {
      data = data.split(";");
      for (
        let c = 0;
        c < data.length && !(colorIndex >= this._specialColors.length);
        ++c, ++colorIndex
      )
        if (data[c] === "?")
          this._onColor.fire([
            {
              type: 0,
              index: this._specialColors[colorIndex],
            },
          ]);
        else {
          let color = xParseColor(data[c]);
          if (color) {
            this._onColor.fire([
              {
                type: 1,
                index: this._specialColors[colorIndex],
                color: color,
              },
            ]);
          }
        }
      return true;
    }
    setOrReportFgColor(data) {
      return this._setOrReportSpecialColor(data, 0);
    }
    setOrReportBgColor(data) {
      return this._setOrReportSpecialColor(data, 1);
    }
    setOrReportCursorColor(data) {
      return this._setOrReportSpecialColor(data, 2);
    }
    restoreIndexedColor(data) {
      if (!data) {
        this._onColor.fire([
          {
            type: 2,
          },
        ]);
        return true;
      }
      var actions = [];
      data = data.split(";");
      for (let c = 0; c < data.length; ++c)
        if (/^\d+$/.exec(data[c])) {
          let index = parseInt(data[c]);
          if (0 <= index && index < 256) {
            actions.push({
              type: 2,
              index: index,
            });
          }
        }
      if (actions.length) {
        this._onColor.fire(actions);
      }
      return true;
    }
    restoreFgColor() {
      this._onColor.fire([
        {
          type: 2,
          index: 256,
        },
      ]);
      return true;
    }
    restoreBgColor() {
      this._onColor.fire([
        {
          type: 2,
          index: 257,
        },
      ]);
      return true;
    }
    restoreCursorColor() {
      this._onColor.fire([
        {
          type: 2,
          index: 258,
        },
      ]);
      return true;
    }
    nextLine() {
      this.JSC$13560__activeBuffer.x = 0;
      this.index();
      return true;
    }
    keypadApplicationMode() {
      this.JSC$13560__logService.debug("Serial port requested application keypad.");
      this._coreService.decPrivateModes.applicationKeypad = true;
      this._onRequestSyncScrollBar.fire();
      return true;
    }
    keypadNumericMode() {
      this.JSC$13560__logService.debug("Switching back to normal keypad.");
      this._coreService.decPrivateModes.applicationKeypad = false;
      this._onRequestSyncScrollBar.fire();
      return true;
    }
    selectDefaultCharset() {
      this.JSC$13560__charsetService.setgLevel(0);
      this.JSC$13560__charsetService.setgCharset(0, savedCharset);
      return true;
    }
    selectCharset(charsetSpec) {
      if (charsetSpec.length !== 2) {
        this.selectDefaultCharset();
        return true;
      }
      if (charsetSpec[0] === "/") return true;
      this.JSC$13560__charsetService.setgCharset(
        GLEVEL[charsetSpec[0]],
        CHARSETS[charsetSpec[1]] || savedCharset
      );
      return true;
    }
    index() {
      this._restrictCursor();
      this.JSC$13560__activeBuffer.y++;
      if (this.JSC$13560__activeBuffer.y === this.JSC$13560__activeBuffer.scrollBottom + 1) {
        this.JSC$13560__activeBuffer.y--;
        this._bufferService.scroll(this._eraseAttrData());
      } else {
        if (this.JSC$13560__activeBuffer.y >= this._bufferService.rows) {
          this.JSC$13560__activeBuffer.y = this._bufferService.rows - 1;
        }
      }
      this._restrictCursor();
      return true;
    }
    tabSet() {
      return (this.JSC$13560__activeBuffer.tabs[this.JSC$13560__activeBuffer.x] = true);
    }
    reverseIndex() {
      this._restrictCursor();
      if (this.JSC$13560__activeBuffer.y === this.JSC$13560__activeBuffer.scrollTop) {
        this.JSC$13560__activeBuffer.lines.shiftElements(
          this.JSC$13560__activeBuffer.ybase + this.JSC$13560__activeBuffer.y,
          this.JSC$13560__activeBuffer.scrollBottom - this.JSC$13560__activeBuffer.scrollTop,
          1
        );
        this.JSC$13560__activeBuffer.lines.set(
          this.JSC$13560__activeBuffer.ybase + this.JSC$13560__activeBuffer.y,
          this.JSC$13560__activeBuffer.getBlankLine(this._eraseAttrData())
        );
        this._dirtyRowTracker.markRangeDirty(
          this.JSC$13560__activeBuffer.scrollTop,
          this.JSC$13560__activeBuffer.scrollBottom
        );
      } else {
        this.JSC$13560__activeBuffer.y--;
        this._restrictCursor();
      }
      return true;
    }
    fullReset() {
      this.JSC$13560__parser.reset();
      this._onRequestReset.fire();
      return true;
    }
    reset() {
      this._curAttrData = DEFAULT_ATTR_DATA.clone();
      this._eraseAttrDataInternal = DEFAULT_ATTR_DATA.clone();
    }
    _eraseAttrData() {
      this._eraseAttrDataInternal.bg &= -67108864;
      this._eraseAttrDataInternal.bg |= this._curAttrData.bg & 67108863;
      return this._eraseAttrDataInternal;
    }
    setgLevel(glevel) {
      this.JSC$13560__charsetService.setgLevel(glevel);
      return true;
    }
    screenAlignmentPattern() {
      var cellData = new CellData();
      cellData.content = 4194373;
      cellData.fg = this._curAttrData.fg;
      cellData.bg = this._curAttrData.bg;
      this._setCursor(0, 0);
      for (let row = 0; row < this._bufferService.rows; ++row) {
        let line = this.JSC$13560__activeBuffer.lines.get(
          this.JSC$13560__activeBuffer.ybase + this.JSC$13560__activeBuffer.y + row
        );
        if (line) {
          line.fill(cellData);
          line.isWrapped = false;
        }
      }
      this._dirtyRowTracker.markAllDirty();
      this._setCursor(0, 0);
      return true;
    }
    markRangeDirty(start, end) {
      this._dirtyRowTracker.markRangeDirty(start, end);
    }
  };
  DirtyRowService = class DirtyRowService {
    constructor(_bufferService) {
      this._bufferService = _bufferService;
      this.clearRange();
    }
    clearRange() {
      this.end = this.start = this._bufferService.buffer.y;
    }
    markDirty(start) {
      if (start < this.start) {
        this.start = start;
      } else {
        if (start > this.end) {
          this.end = start;
        }
      }
    }
    markRangeDirty(start, end) {
      if (start > end) {
        dirtyRowSwapTemp = start;
        start = end;
        end = dirtyRowSwapTemp;
      }
      if (start < this.start) {
        this.start = start;
      }
      if (end > this.end) {
        this.end = end;
      }
    }
    markAllDirty() {
      this.markRangeDirty(0, this._bufferService.rows - 1);
    }
  };
  Ha([La(0, IBufferService)], DirtyRowService);
  WriteBuffer = class extends Disposable2 {
    constructor(_action) {
      super();
      this._action = _action;
      this.JSC$13566__writeBuffer = [];
      this._callbacks = [];
      this._bufferOffset = this._pendingData = 0;
      this._isSyncWriting = false;
      this._syncCalls = 0;
      this._didUserInput = false;
      this.JSC$13566__onWriteParsed = this._register(new Emitter2());
      this.onWriteParsed = this.JSC$13566__onWriteParsed.event;
    }
    write(data, callback) {
      if (this._pendingData > 5e7)
        throw Error("write data discarded, use flow control to avoid losing data");
      if (!this.JSC$13566__writeBuffer.length) {
        this._bufferOffset = 0;
        if (this._didUserInput) {
          this._didUserInput = false;
          this._pendingData += data.length;
          this.JSC$13566__writeBuffer.push(data);
          this._callbacks.push(callback);
          this._innerWrite();
          return;
        }
        setTimeout(() => this._innerWrite());
      }
      this._pendingData += data.length;
      this.JSC$13566__writeBuffer.push(data);
      this._callbacks.push(callback);
    }
    _innerWrite(startTime = 0, sync = true) {
      for (
        var batchStart = startTime || performance.now();
        this.JSC$13566__writeBuffer.length > this._bufferOffset;
      ) {
        startTime = this.JSC$13566__writeBuffer[this._bufferOffset];
        var actionResult = this._action(startTime, sync);
        if (actionResult) {
          actionResult
            .catch((error) => {
              queueMicrotask(() => {
                throw error;
              });
              return Promise.resolve(false);
            })
            .then((result) =>
              performance.now() - batchStart >= 12
                ? setTimeout(() => this._innerWrite(0, result))
                : this._innerWrite(batchStart, result)
            );
          return;
        }
        if ((actionResult = this._callbacks[this._bufferOffset])) {
          actionResult();
        }
        this._bufferOffset++;
        this._pendingData -= startTime.length;
        if (performance.now() - batchStart >= 12) break;
      }
      if (this.JSC$13566__writeBuffer.length > this._bufferOffset) {
        if (this._bufferOffset > 50) {
          this.JSC$13566__writeBuffer = this.JSC$13566__writeBuffer.slice(this._bufferOffset);
          this._callbacks = this._callbacks.slice(this._bufferOffset);
          this._bufferOffset = 0;
        }
        setTimeout(() => this._innerWrite());
      } else {
        this.JSC$13566__writeBuffer.length = 0;
        this._bufferOffset = this._pendingData = this._callbacks.length = 0;
      }
      this.JSC$13566__onWriteParsed.fire();
    }
  };
  CircularList = class extends Disposable2 {
    constructor(_maxLength) {
      super();
      this._maxLength = _maxLength;
      this.onDeleteEmitter = this._register(new Emitter2());
      this.onDelete = this.onDeleteEmitter.event;
      this.onInsertEmitter = this._register(new Emitter2());
      this.onInsert = this.onInsertEmitter.event;
      this.onTrimEmitter = this._register(new Emitter2());
      this.onTrim = this.onTrimEmitter.event;
      this.JSC$13570__array = Array(this._maxLength);
      this.JSC$13570__length = this._startIndex = 0;
    }
    get maxLength() {
      return this._maxLength;
    }
    set maxLength(_maxLength) {
      if (this._maxLength !== _maxLength) {
        var JSC$13570__array = Array(_maxLength);
        for (let c = 0; c < Math.min(_maxLength, this.length); c++)
          JSC$13570__array[c] = this.JSC$13570__array[this._getCyclicIndex(c)];
        this.JSC$13570__array = JSC$13570__array;
        this._maxLength = _maxLength;
        this._startIndex = 0;
      }
    }
    get length() {
      return this.JSC$13570__length;
    }
    set length(JSC$13570__length) {
      if (JSC$13570__length > this.JSC$13570__length)
        for (let b = this.JSC$13570__length; b < JSC$13570__length; b++)
          this.JSC$13570__array[b] = undefined;
      this.JSC$13570__length = JSC$13570__length;
    }
    get(index) {
      return this.JSC$13570__array[this._getCyclicIndex(index)];
    }
    set(index, value) {
      this.JSC$13570__array[this._getCyclicIndex(index)] = value;
    }
    push(value) {
      this.JSC$13570__array[this._getCyclicIndex(this.JSC$13570__length)] = value;
      if (this.JSC$13570__length === this._maxLength) {
        this._startIndex = ++this._startIndex % this._maxLength;
        this.onTrimEmitter.fire(1);
      } else {
        this.JSC$13570__length++;
      }
    }
    recycle() {
      if (this.JSC$13570__length !== this._maxLength)
        throw Error("Can only recycle when the buffer is full");
      this._startIndex = ++this._startIndex % this._maxLength;
      this.onTrimEmitter.fire(1);
      return this.JSC$13570__array[this._getCyclicIndex(this.JSC$13570__length - 1)];
    }
    get isFull() {
      return this.JSC$13570__length === this._maxLength;
    }
    pop() {
      return this.JSC$13570__array[this._getCyclicIndex(this.JSC$13570__length-- - 1)];
    }
    splice(index, amount, ...items) {
      if (amount) {
        for (let d = index; d < this.JSC$13570__length - amount; d++)
          this.JSC$13570__array[this._getCyclicIndex(d)] =
            this.JSC$13570__array[this._getCyclicIndex(d + amount)];
        this.JSC$13570__length -= amount;
        this.onDeleteEmitter.fire({
          index: index,
          amount: amount,
        });
      }
      for (amount = this.JSC$13570__length - 1; amount >= index; amount--)
        this.JSC$13570__array[this._getCyclicIndex(amount + items.length)] =
          this.JSC$13570__array[this._getCyclicIndex(amount)];
      for (amount = 0; amount < items.length; amount++)
        this.JSC$13570__array[this._getCyclicIndex(index + amount)] = items[amount];
      if (items.length) {
        this.onInsertEmitter.fire({
          index: index,
          amount: items.length,
        });
      }
      if (this.JSC$13570__length + items.length > this._maxLength) {
        index = this.JSC$13570__length + items.length - this._maxLength;
        this._startIndex += index;
        this.JSC$13570__length = this._maxLength;
        this.onTrimEmitter.fire(index);
      } else {
        this.JSC$13570__length += items.length;
      }
    }
    trimStart(JSC$13570__length) {
      if (JSC$13570__length > this.JSC$13570__length) {
        JSC$13570__length = this.JSC$13570__length;
      }
      this._startIndex += JSC$13570__length;
      this.JSC$13570__length -= JSC$13570__length;
      this.onTrimEmitter.fire(JSC$13570__length);
    }
    shiftElements(JSC$13570__length, count, offset) {
      if (!(count <= 0)) {
        if (JSC$13570__length < 0 || JSC$13570__length >= this.JSC$13570__length)
          throw Error("start argument out of range");
        if (JSC$13570__length + offset < 0)
          throw Error("Cannot shift elements in list beyond index 0");
        if (offset > 0) {
          for (var d = count - 1; d >= 0; d--)
            this.set(JSC$13570__length + d + offset, this.get(JSC$13570__length + d));
          JSC$13570__length = JSC$13570__length + count + offset - this.JSC$13570__length;
          if (JSC$13570__length > 0)
            for (
              this.JSC$13570__length += JSC$13570__length;
              this.JSC$13570__length > this._maxLength;
            ) {
              this.JSC$13570__length--;
              this._startIndex++;
              this.onTrimEmitter.fire(1);
            }
        } else
          for (d = 0; d < count; d++)
            this.set(JSC$13570__length + d + offset, this.get(JSC$13570__length + d));
      }
    }
    _getCyclicIndex(index) {
      return (this._startIndex + index) % this._maxLength;
    }
  };
  Marker = class {
    get id() {
      return this._id;
    }
    constructor(line) {
      this.line = line;
      this.isDisposed = false;
      this._disposables = [];
      this._id = nextMarkerId++;
      this.JSC$13574__onDispose = this.register(new Emitter2());
      this.onDispose = this.JSC$13574__onDispose.event;
    }
    dispose() {
      if (!this.isDisposed) {
        this.isDisposed = true;
        this.line = -1;
        this.JSC$13574__onDispose.fire();
        dispose2(this._disposables);
        this._disposables.length = 0;
      }
    }
    register(disposable) {
      this._disposables.push(disposable);
      return disposable;
    }
  };
  nextMarkerId = 1;
  TerminalBuffer = class {
    constructor(_hasScrollback, _optionsService, _bufferService) {
      this._hasScrollback = _hasScrollback;
      this._optionsService = _optionsService;
      this._bufferService = _bufferService;
      this.x = this.y = this.ybase = this.ydisp = 0;
      this.tabs = {};
      this.savedX = this.savedY = 0;
      this.savedCurAttrData = DEFAULT_ATTR_DATA.clone();
      this.savedCharset = savedCharset;
      this.markers = [];
      this._nullCell = cellDataFromCharData([0, "", 1, 0]);
      this._whitespaceCell = cellDataFromCharData([0, " ", 1, 32]);
      this._isClearing = false;
      this._memoryCleanupQueue = new PriorityTaskQueue();
      this._memoryCleanupPosition = 0;
      this._cols = this._bufferService.cols;
      this._rows = this._bufferService.rows;
      this.lines = new CircularList(this._getCorrectBufferLength(this._rows));
      this.scrollTop = 0;
      this.scrollBottom = this._rows - 1;
      this.setupTabStops();
    }
    getNullCell(attr) {
      if (attr) {
        this._nullCell.fg = attr.fg;
        this._nullCell.bg = attr.bg;
        this._nullCell.extended = attr.extended;
      } else {
        this._nullCell.fg = 0;
        this._nullCell.bg = 0;
        this._nullCell.extended = new ExtendedAttrs();
      }
      return this._nullCell;
    }
    getWhitespaceCell(attr) {
      if (attr) {
        this._whitespaceCell.fg = attr.fg;
        this._whitespaceCell.bg = attr.bg;
        this._whitespaceCell.extended = attr.extended;
      } else {
        this._whitespaceCell.fg = 0;
        this._whitespaceCell.bg = 0;
        this._whitespaceCell.extended = new ExtendedAttrs();
      }
      return this._whitespaceCell;
    }
    getBlankLine(attr, isWrapped) {
      return new BufferLine(this._bufferService.cols, this.getNullCell(attr), isWrapped);
    }
    get hasScrollback() {
      return this._hasScrollback && this.lines.maxLength > this._rows;
    }
    get isCursorInViewport() {
      var relativeY = this.ybase + this.y - this.ydisp;
      return relativeY >= 0 && relativeY < this._rows;
    }
    _getCorrectBufferLength(rows) {
      if (!this._hasScrollback) return rows;
      rows += this._optionsService.rawOptions.scrollback;
      return rows > 4294967295 ? 4294967295 : rows;
    }
    clear() {
      this.x = this.y = this.ybase = this.ydisp = 0;
      this.lines = new CircularList(this._getCorrectBufferLength(this._rows));
      this.scrollTop = 0;
      this.scrollBottom = this._rows - 1;
      this.setupTabStops();
    }
    resize(_cols, _rows) {
      var nullCell = this.getNullCell(DEFAULT_ATTR_DATA),
        cleanupCount = 0,
        maxLength = this._getCorrectBufferLength(_rows);
      if (maxLength > this.lines.maxLength) {
        this.lines.maxLength = maxLength;
      }
      if (this.lines.length > 0) {
        if (this._cols < _cols)
          for (var yOffset = 0; yOffset < this.lines.length; yOffset++)
            cleanupCount += +this.lines.get(yOffset).resize(_cols, nullCell);
        yOffset = 0;
        if (this._rows < _rows)
          for (var h = this._rows; h < _rows; h++) {
            if (this.lines.length < _rows + this.ybase) {
              if (
                this._optionsService.rawOptions.windowsMode ||
                this._optionsService.rawOptions.windowsPty.backend !== undefined ||
                this._optionsService.rawOptions.windowsPty.buildNumber !== undefined
              )
                this.lines.push(new BufferLine(_cols, nullCell));
              else if (this.ybase > 0 && this.lines.length <= this.ybase + this.y + yOffset + 1) {
                this.ybase--;
                yOffset++;
                if (this.ydisp > 0) this.ydisp--;
              } else this.lines.push(new BufferLine(_cols, nullCell));
            }
          }
        else
          for (h = this._rows; h > _rows; h--) {
            if (this.lines.length > _rows + this.ybase) {
              if (this.lines.length > this.ybase + this.y + 1) this.lines.pop();
              else {
                this.ybase++;
                this.ydisp++;
              }
            }
          }
        if (maxLength < this.lines.maxLength) {
          h = this.lines.length - maxLength;
          if (h > 0) {
            this.lines.trimStart(h);
            this.ybase = Math.max(this.ybase - h, 0);
            this.ydisp = Math.max(this.ydisp - h, 0);
            this.savedY = Math.max(this.savedY - h, 0);
          }
          this.lines.maxLength = maxLength;
        }
        this.x = Math.min(this.x, _cols - 1);
        this.y = Math.min(this.y, _rows - 1);
        if (yOffset) {
          this.y += yOffset;
        }
        this.savedX = Math.min(this.savedX, _cols - 1);
        this.scrollTop = 0;
      }
      this.scrollBottom = _rows - 1;
      if (this._isReflowEnabled && (this._reflow(_cols, _rows), this._cols > _cols))
        for (maxLength = 0; maxLength < this.lines.length; maxLength++)
          cleanupCount += +this.lines.get(maxLength).resize(_cols, nullCell);
      this._cols = _cols;
      this._rows = _rows;
      this._memoryCleanupQueue.clear();
      if (cleanupCount > 0.1 * this.lines.length) {
        this._memoryCleanupPosition = 0;
        this._memoryCleanupQueue.enqueue(() => this._batchedMemoryCleanup());
      }
    }
    _batchedMemoryCleanup() {
      var hasMore = true;
      if (this._memoryCleanupPosition >= this.lines.length) {
        this._memoryCleanupPosition = 0;
        hasMore = false;
      }
      for (var cleanedCount = 0; this._memoryCleanupPosition < this.lines.length;) {
        cleanedCount += this.lines.get(this._memoryCleanupPosition++).cleanupMemory();
        if (cleanedCount > 100) return true;
      }
      return hasMore;
    }
    get _isReflowEnabled() {
      var windowsPty = this._optionsService.rawOptions.windowsPty;
      return windowsPty && windowsPty.buildNumber
        ? this._hasScrollback && windowsPty.backend === "conpty" && windowsPty.buildNumber >= 21376
        : this._hasScrollback && !this._optionsService.rawOptions.windowsMode;
    }
    _reflow(newCols, newRows) {
      if (this._cols !== newCols) {
        if (newCols > this._cols) {
          this._reflowLarger(newCols, newRows);
        } else {
          this._reflowSmaller(newCols, newRows);
        }
      }
    }
    _reflowLarger(newCols, newRows) {
      var reflowCursorLine = this._optionsService.rawOptions.reflowCursorLine;
      var lines = this.lines,
        oldCols = this._cols,
        cursorY = this.ybase + this.y,
        nullCell = this.getNullCell(DEFAULT_ATTR_DATA);
      var toRemove = [];
      for (var amount = 0; amount < lines.length - 1; amount++) {
        var destLineIndex = amount,
          destCol = lines.get(++destLineIndex);
        if (!destCol.isWrapped) continue;
        let wrappedLines = [lines.get(amount)];
        for (; destLineIndex < lines.length && destCol.isWrapped;) {
          wrappedLines.push(destCol);
          destCol = lines.get(++destLineIndex);
        }
        if (!reflowCursorLine && cursorY >= amount && cursorY < destLineIndex) {
          amount += wrappedLines.length - 1;
          continue;
        }
        destLineIndex = 0;
        destCol = getWrappedLineTrimmedLength(wrappedLines, destLineIndex, oldCols);
        var srcLineIndex = 1;
        let srcCol = 0;
        for (; srcLineIndex < wrappedLines.length;) {
          let wrappedLineTrimmedLength = getWrappedLineTrimmedLength(
              wrappedLines,
              srcLineIndex,
              oldCols
            ),
            copyLength = Math.min(wrappedLineTrimmedLength - srcCol, newCols - destCol);
          copyCellsFrom(
            wrappedLines[destLineIndex],
            wrappedLines[srcLineIndex],
            srcCol,
            destCol,
            copyLength,
            false
          );
          destCol += copyLength;
          if (destCol === newCols) {
            destLineIndex++;
            destCol = 0;
          }
          srcCol += copyLength;
          if (srcCol === wrappedLineTrimmedLength) {
            srcLineIndex++;
            srcCol = 0;
          }
          if (
            destCol === 0 &&
            destLineIndex !== 0 &&
            wrappedLines[destLineIndex - 1].getWidth(newCols - 1) === 2
          ) {
            copyCellsFrom(
              wrappedLines[destLineIndex],
              wrappedLines[destLineIndex - 1],
              newCols - 1,
              destCol++,
              1,
              false
            );
            wrappedLines[destLineIndex - 1].setCell(newCols - 1, nullCell);
          }
        }
        wrappedLines[destLineIndex].replaceCells(destCol, newCols, nullCell);
        destCol = 0;
        for (srcLineIndex = wrappedLines.length - 1; srcLineIndex > 0; srcLineIndex--)
          if (srcLineIndex > destLineIndex || wrappedLines[srcLineIndex].getTrimmedLength() === 0)
            destCol++;
          else break;
        if (destCol > 0) {
          toRemove.push(amount + wrappedLines.length - destCol);
          toRemove.push(destCol);
        }
        amount += wrappedLines.length - 1;
      }
      if (toRemove.length > 0) {
        lines = this.lines;
        oldCols = [];
        cursorY = 0;
        amount = toRemove[cursorY];
        reflowCursorLine = 0;
        for (nullCell = 0; nullCell < lines.length; nullCell++) {
          if (amount === nullCell) {
            amount = toRemove[++cursorY];
            lines.onDeleteEmitter.fire({
              index: nullCell - reflowCursorLine,
              amount: amount,
            });
            nullCell += amount - 1;
            reflowCursorLine += amount;
            amount = toRemove[++cursorY];
          } else oldCols.push(nullCell);
        }
        toRemove = oldCols;
        lines = this.lines;
        oldCols = [];
        for (cursorY = 0; cursorY < toRemove.length; cursorY++)
          oldCols.push(lines.get(toRemove[cursorY]));
        for (cursorY = 0; cursorY < oldCols.length; cursorY++) lines.set(cursorY, oldCols[cursorY]);
        lines.length = toRemove.length;
        this._reflowLargerAdjustViewport(newCols, newRows, reflowCursorLine);
      }
    }
    _reflowLargerAdjustViewport(newCols, newRows, linesRemoved) {
      for (
        var nullCell = this.getNullCell(DEFAULT_ATTR_DATA), remaining = linesRemoved;
        remaining-- > 0;
      ) {
        if (this.ybase === 0) {
          if (this.y > 0) this.y--;
          if (this.lines.length < newRows) this.lines.push(new BufferLine(newCols, nullCell));
        } else {
          if (this.ydisp === this.ybase) this.ydisp--;
          this.ybase--;
        }
      }
      this.savedY = Math.max(this.savedY - linesRemoved, 0);
    }
    _reflowSmaller(newCols, newRows) {
      var reflowCursorLine = this._optionsService.rawOptions.reflowCursorLine,
        nullCell = this.getNullCell(DEFAULT_ATTR_DATA),
        index = [],
        totalAdded = 0;
      for (var h = this.lines.length - 1; h >= 0; h--) {
        var line = this.lines.get(h);
        if (!line || (!line.isWrapped && line.getTrimmedLength() <= newCols)) continue;
        for (var wrappedLines = [line]; line.isWrapped && h > 0;) {
          line = this.lines.get(--h);
          wrappedLines.unshift(line);
        }
        if (
          !reflowCursorLine &&
          ((line = this.ybase + this.y), line >= h && line < h + wrappedLines.length)
        )
          continue;
        var srcCol = wrappedLines[wrappedLines.length - 1].getTrimmedLength(),
          newLineLengths = reflowSmallerGetNewLineLengths(wrappedLines, this._cols, newCols);
        line = newLineLengths.length - wrappedLines.length;
        var trimmedCount = undefined;
        trimmedCount =
          this.ybase === 0 && this.y !== this.lines.length - 1
            ? Math.max(0, this.y - this.lines.maxLength + line)
            : Math.max(0, this.lines.length - this.lines.maxLength + line);
        var newLines = [];
        for (var destCol = 0; destCol < line; destCol++) {
          var srcLineIndex = this.getBlankLine(DEFAULT_ATTR_DATA, true);
          newLines.push(srcLineIndex);
        }
        if (newLines.length > 0) {
          index.push({
            start: h + wrappedLines.length + totalAdded,
            newLines: newLines,
          });
          totalAdded += newLines.length;
        }
        wrappedLines.push(...newLines);
        newLines = newLineLengths.length - 1;
        destCol = newLineLengths[newLines];
        if (destCol === 0) {
          newLines--;
          destCol = newLineLengths[newLines];
        }
        for (srcLineIndex = wrappedLines.length - line - 1; srcLineIndex >= 0;) {
          let copyLength = Math.min(srcCol, destCol);
          if (wrappedLines[newLines] === undefined) break;
          copyCellsFrom(
            wrappedLines[newLines],
            wrappedLines[srcLineIndex],
            srcCol - copyLength,
            destCol - copyLength,
            copyLength,
            true
          );
          destCol -= copyLength;
          if (destCol === 0) {
            newLines--;
            destCol = newLineLengths[newLines];
          }
          srcCol -= copyLength;
          if (srcCol === 0) {
            srcLineIndex--;
            srcCol = getWrappedLineTrimmedLength(
              wrappedLines,
              Math.max(srcLineIndex, 0),
              this._cols
            );
          }
        }
        for (srcCol = 0; srcCol < wrappedLines.length; srcCol++) {
          if (newLineLengths[srcCol] < newCols)
            wrappedLines[srcCol].setCell(newLineLengths[srcCol], nullCell);
        }
        for (wrappedLines = line - trimmedCount; wrappedLines-- > 0;) {
          if (this.ybase === 0) {
            if (this.y < newRows - 1) {
              this.y++;
              this.lines.pop();
            } else {
              this.ybase++;
              this.ydisp++;
            }
          } else if (
            this.ybase <
            Math.min(this.lines.maxLength, this.lines.length + totalAdded) - newRows
          ) {
            if (this.ybase === this.ydisp) this.ydisp++;
            this.ybase++;
          }
        }
        this.savedY = Math.min(this.savedY + line, this.ybase + newRows - 1);
      }
      if (index.length > 0) {
        newCols = [];
        reflowCursorLine = [];
        for (newRows = 0; newRows < this.lines.length; newRows++)
          reflowCursorLine.push(this.lines.get(newRows));
        newRows = this.lines.length;
        nullCell = newRows - 1;
        h = 0;
        wrappedLines = index[h];
        this.lines.length = Math.min(this.lines.maxLength, this.lines.length + totalAdded);
        line = 0;
        for (
          newLineLengths = Math.min(this.lines.maxLength - 1, newRows + totalAdded - 1);
          newLineLengths >= 0;
          newLineLengths--
        )
          if (wrappedLines && wrappedLines.start > nullCell + line) {
            for (trimmedCount = wrappedLines.newLines.length - 1; trimmedCount >= 0; trimmedCount--)
              this.lines.set(newLineLengths--, wrappedLines.newLines[trimmedCount]);
            newLineLengths++;
            newCols.push({
              index: nullCell + 1,
              amount: wrappedLines.newLines.length,
            });
            line += wrappedLines.newLines.length;
            wrappedLines = index[++h];
          } else this.lines.set(newLineLengths, reflowCursorLine[nullCell--]);
        index = 0;
        for (reflowCursorLine = newCols.length - 1; reflowCursorLine >= 0; reflowCursorLine--) {
          newCols[reflowCursorLine].index += index;
          this.lines.onInsertEmitter.fire(newCols[reflowCursorLine]);
          index += newCols[reflowCursorLine].amount;
        }
        totalAdded = Math.max(0, newRows + totalAdded - this.lines.maxLength);
        if (totalAdded > 0) {
          this.lines.onTrimEmitter.fire(totalAdded);
        }
      }
    }
    translateBufferLineToString(lineIndex, trimRight, startCol = 0, endCol) {
      return (lineIndex = this.lines.get(lineIndex))
        ? lineIndex.translateToString(trimRight, startCol, endCol)
        : "";
    }
    getWrappedRangeForLine(last) {
      for (var first = last; first > 0 && this.lines.get(first).isWrapped;) first--;
      for (; last + 1 < this.lines.length && this.lines.get(last + 1).isWrapped;) last++;
      return {
        first: first,
        last: last,
      };
    }
    setupTabStops(startIndex) {
      if (startIndex !== null && startIndex !== undefined) {
        if (!this.tabs[startIndex]) {
          startIndex = this.prevStop(startIndex);
        }
      } else {
        this.tabs = {};
        startIndex = 0;
      }
      for (; startIndex < this._cols; startIndex += this._optionsService.rawOptions.tabStopWidth)
        this.tabs[startIndex] = true;
    }
    prevStop(a) {
      if (a === null || a === undefined) a = this.x;
      for (; !this.tabs[--a] && a > 0;);
      return a >= this._cols ? this._cols - 1 : a < 0 ? 0 : a;
    }
    nextStop(a) {
      if (a === null || a === undefined) a = this.x;
      for (; !this.tabs[++a] && a < this._cols;);
      return a >= this._cols ? this._cols - 1 : a < 0 ? 0 : a;
    }
    clearMarkers(a) {
      this._isClearing = true;
      for (let b = 0; b < this.markers.length; b++) {
        if (this.markers[b].line === a) {
          this.markers[b].dispose();
          this.markers.splice(b--, 1);
        }
      }
      this._isClearing = false;
    }
    clearAllMarkers() {
      this._isClearing = true;
      for (let a = 0; a < this.markers.length; a++) this.markers[a].dispose();
      this.markers.length = 0;
      this._isClearing = false;
    }
    addMarker(a) {
      var marker = new Marker(a);
      this.markers.push(marker);
      marker.register(
        this.lines.onTrim((line) => {
          marker.line -= line;
          if (marker.line < 0) {
            marker.dispose();
          }
        })
      );
      marker.register(
        this.lines.onInsert((event) => {
          if (marker.line >= event.index) {
            marker.line += event.amount;
          }
        })
      );
      marker.register(
        this.lines.onDelete((event) => {
          if (marker.line >= event.index && marker.line < event.index + event.amount) {
            marker.dispose();
          }
          if (marker.line > event.index) {
            marker.line -= event.amount;
          }
        })
      );
      marker.register(marker.onDispose(() => this._removeMarker(marker)));
      return marker;
    }
    _removeMarker(marker) {
      if (!this._isClearing) {
        this.markers.splice(this.markers.indexOf(marker), 1);
      }
    }
  };
  BufferSet = class extends Disposable2 {
    constructor(_optionsService, _bufferService) {
      super();
      this._optionsService = _optionsService;
      this._bufferService = _bufferService;
      this._onBufferActivate = this._register(new Emitter2());
      this.onBufferActivate = this._onBufferActivate.event;
      this.reset();
      this._register(
        this._optionsService.onSpecificOptionChange("scrollback", () =>
          this.resize(this._bufferService.cols, this._bufferService.rows)
        )
      );
      this._register(
        this._optionsService.onSpecificOptionChange("tabStopWidth", () => this.setupTabStops())
      );
    }
    reset() {
      this.JSC$13581__normal = new TerminalBuffer(true, this._optionsService, this._bufferService);
      fillViewportRows(this.JSC$13581__normal);
      this._alt = new TerminalBuffer(false, this._optionsService, this._bufferService);
      this.JSC$13581__activeBuffer = this.JSC$13581__normal;
      this._onBufferActivate.fire({
        activeBuffer: this.JSC$13581__normal,
        inactiveBuffer: this._alt,
      });
      this.setupTabStops();
    }
    get alt() {
      return this._alt;
    }
    get active() {
      return this.JSC$13581__activeBuffer;
    }
    get normal() {
      return this.JSC$13581__normal;
    }
    activateNormalBuffer() {
      if (this.JSC$13581__activeBuffer !== this.JSC$13581__normal) {
        this.JSC$13581__normal.x = this._alt.x;
        this.JSC$13581__normal.y = this._alt.y;
        this._alt.clearAllMarkers();
        this._alt.clear();
        this.JSC$13581__activeBuffer = this.JSC$13581__normal;
        this._onBufferActivate.fire({
          activeBuffer: this.JSC$13581__normal,
          inactiveBuffer: this._alt,
        });
      }
    }
    activateAltBuffer(fillAttr) {
      if (this.JSC$13581__activeBuffer !== this._alt) {
        fillViewportRows(this._alt, fillAttr);
        this._alt.x = this.JSC$13581__normal.x;
        this._alt.y = this.JSC$13581__normal.y;
        this.JSC$13581__activeBuffer = this._alt;
        this._onBufferActivate.fire({
          activeBuffer: this._alt,
          inactiveBuffer: this.JSC$13581__normal,
        });
      }
    }
    resize(cols, rows) {
      this.JSC$13581__normal.resize(cols, rows);
      this._alt.resize(cols, rows);
      this.setupTabStops(cols);
    }
    setupTabStops(startIndex) {
      this.JSC$13581__normal.setupTabStops(startIndex);
      this._alt.setupTabStops(startIndex);
    }
  };
  BufferService = class extends Disposable2 {
    get buffer() {
      return this.buffers.active;
    }
    constructor(optionsService) {
      super();
      this.isUserScrolling = false;
      this.JSC$13585__onResize = this._register(new Emitter2());
      this.onResize = this.JSC$13585__onResize.event;
      this.JSC$13585__onScroll = this._register(new Emitter2());
      this.onScroll = this.JSC$13585__onScroll.event;
      this.cols = Math.max(optionsService.rawOptions.cols || 0, 2);
      this.rows = Math.max(optionsService.rawOptions.rows || 0, 1);
      this.buffers = this._register(new BufferSet(optionsService, this));
      this._register(
        this.buffers.onBufferActivate((event) => {
          this.JSC$13585__onScroll.fire(event.activeBuffer.ydisp);
        })
      );
    }
    resize(cols, rows) {
      var colsChanged = this.cols !== cols,
        rowsChanged = this.rows !== rows;
      this.cols = cols;
      this.rows = rows;
      this.buffers.resize(cols, rows);
      this.JSC$13585__onResize.fire({
        cols: cols,
        rows: rows,
        colsChanged: colsChanged,
        rowsChanged: rowsChanged,
      });
    }
    reset() {
      this.buffers.reset();
      this.isUserScrolling = false;
    }
    scroll(eraseAttr, isWrapped = false) {
      var buffer = this.buffer;
      var blankLine = this._cachedBlankLine;
      if (!(
        blankLine &&
        blankLine.length === this.cols &&
        blankLine.getFg(0) === eraseAttr.fg &&
        blankLine.getBg(0) === eraseAttr.bg
      )) {
        this._cachedBlankLine = blankLine = buffer.getBlankLine(eraseAttr, isWrapped);
      }
      blankLine.isWrapped = isWrapped;
      isWrapped = buffer.ybase + buffer.scrollTop;
      eraseAttr = buffer.ybase + buffer.scrollBottom;
      if (buffer.scrollTop === 0) {
        isWrapped = buffer.lines.isFull;
        if (eraseAttr === buffer.lines.length - 1) {
          if (isWrapped) buffer.lines.recycle().copyFrom(blankLine);
          else buffer.lines.push(blankLine.clone());
        } else buffer.lines.splice(eraseAttr + 1, 0, blankLine.clone());
        if (isWrapped) {
          if (this.isUserScrolling) {
            buffer.ydisp = Math.max(buffer.ydisp - 1, 0);
          }
        } else {
          buffer.ybase++;
          if (!this.isUserScrolling) {
            buffer.ydisp++;
          }
        }
      } else {
        buffer.lines.shiftElements(isWrapped + 1, eraseAttr - isWrapped + 1 - 1, -1);
        buffer.lines.set(eraseAttr, blankLine.clone());
      }
      if (!this.isUserScrolling) {
        buffer.ydisp = buffer.ybase;
      }
      this.JSC$13585__onScroll.fire(buffer.ydisp);
    }
    scrollLines(amount, suppressScrollEvent) {
      var buffer = this.buffer;
      if (amount < 0) {
        if (buffer.ydisp === 0) return;
        this.isUserScrolling = true;
      } else if (amount + buffer.ydisp >= buffer.ybase) this.isUserScrolling = false;
      var ydisp = buffer.ydisp;
      buffer.ydisp = Math.max(Math.min(buffer.ydisp + amount, buffer.ybase), 0);
      if (ydisp !== buffer.ydisp) {
        if (!suppressScrollEvent) {
          this.JSC$13585__onScroll.fire(buffer.ydisp);
        }
      }
    }
  };
  Ha([La(0, IOptionsService)], BufferService);
  CharsetService = class {
    constructor() {
      this.glevel = 0;
      this._charsets = [];
    }
    reset() {
      this.charset = undefined;
      this._charsets = [];
      this.glevel = 0;
    }
    setgLevel(glevel) {
      this.glevel = glevel;
      this.charset = this._charsets[glevel];
    }
    setgCharset(glevel, charset) {
      this._charsets[glevel] = charset;
      if (this.glevel === glevel) {
        this.charset = charset;
      }
    }
  };
  DEFAULT_PROTOCOLS = {
    NONE: {
      events: 0,
      restrict: () => false,
    },
    X10: {
      events: 1,
      restrict: (mouseEvent) => {
        if (mouseEvent.button === 4 || mouseEvent.action !== 1) return false;
        mouseEvent.ctrl = false;
        mouseEvent.alt = false;
        mouseEvent.shift = false;
        return true;
      },
    },
    VT200: {
      events: 19,
      restrict: (mouseEvent) => mouseEvent.action !== 32,
    },
    DRAG: {
      events: 23,
      restrict: (mouseEvent) => !(mouseEvent.action === 32 && mouseEvent.button === 3),
    },
    ANY: {
      events: 31,
      restrict: () => true,
    },
  };
  fromCharCode = String.fromCharCode;
  DEFAULT_ENCODINGS = {
    DEFAULT: (mouseEvent) => {
      mouseEvent = [
        encodeMouseButtonCode(mouseEvent, false) + 32,
        mouseEvent.col + 32,
        mouseEvent.row + 32,
      ];
      return mouseEvent[0] > 255 || mouseEvent[1] > 255 || mouseEvent[2] > 255
        ? ""
        : `\x1b[M${fromCharCode(mouseEvent[0])}${fromCharCode(mouseEvent[1])}${fromCharCode(mouseEvent[2])}`;
    },
    SGR: (mouseEvent) =>
      `\x1b[<${encodeMouseButtonCode(mouseEvent, true)};${mouseEvent.col};${mouseEvent.row}${mouseEvent.action === 0 && mouseEvent.button !== 4 ? "m" : "M"}`,
    SGR_PIXELS: (mouseEvent) =>
      `\x1b[<${encodeMouseButtonCode(mouseEvent, true)};${mouseEvent.x};${mouseEvent.y}${mouseEvent.action === 0 && mouseEvent.button !== 4 ? "m" : "M"}`,
  };
  CoreMouseService = class extends Disposable2 {
    constructor(_bufferService, _coreService, _optionsService) {
      super();
      this._bufferService = _bufferService;
      this._coreService = _coreService;
      this._optionsService = _optionsService;
      this._protocols = {};
      this._encodings = {};
      this._activeEncoding = this._activeProtocol = "";
      this._lastEvent = null;
      this._wheelPartialScroll = 0;
      this._onProtocolChange = this._register(new Emitter2());
      this.onProtocolChange = this._onProtocolChange.event;
      for (let protocolName of Object.keys(DEFAULT_PROTOCOLS))
        this.addProtocol(protocolName, DEFAULT_PROTOCOLS[protocolName]);
      for (let encodingName of Object.keys(DEFAULT_ENCODINGS))
        this.addEncoding(encodingName, DEFAULT_ENCODINGS[encodingName]);
      this.reset();
    }
    addProtocol(name, protocol) {
      this._protocols[name] = protocol;
    }
    addEncoding(name, encoding) {
      this._encodings[name] = encoding;
    }
    get activeProtocol() {
      return this._activeProtocol;
    }
    get areMouseEventsActive() {
      return this._protocols[this._activeProtocol].events !== 0;
    }
    set activeProtocol(_activeProtocol) {
      if (!this._protocols[_activeProtocol]) throw Error(`unknown protocol "${_activeProtocol}"`);
      this._activeProtocol = _activeProtocol;
      this._onProtocolChange.fire(this._protocols[_activeProtocol].events);
    }
    get activeEncoding() {
      return this._activeEncoding;
    }
    set activeEncoding(_activeEncoding) {
      if (!this._encodings[_activeEncoding]) throw Error(`unknown encoding "${_activeEncoding}"`);
      this._activeEncoding = _activeEncoding;
    }
    reset() {
      this.activeProtocol = "NONE";
      this.activeEncoding = "DEFAULT";
      this._lastEvent = null;
      this._wheelPartialScroll = 0;
    }
    consumeWheelEvent(event, b, c) {
      if (event.deltaY === 0 || event.shiftKey || b === undefined || c === undefined) return 0;
      var _wheelPartialScroll = this._applyScrollModifier(event.deltaY, event);
      if (event.deltaMode === WheelEvent.DOM_DELTA_PIXEL) {
        _wheelPartialScroll /= b / c + 0;
        if (Math.abs(event.deltaY) < 50) {
          _wheelPartialScroll *= 0.3;
        }
        this._wheelPartialScroll += _wheelPartialScroll;
        _wheelPartialScroll =
          Math.floor(Math.abs(this._wheelPartialScroll)) * (this._wheelPartialScroll > 0 ? 1 : -1);
        this._wheelPartialScroll %= 1;
      } else {
        if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) {
          _wheelPartialScroll *= this._bufferService.rows;
        }
      }
      return _wheelPartialScroll;
    }
    _applyScrollModifier(deltaY, event) {
      return event.altKey || event.ctrlKey || event.shiftKey
        ? deltaY *
            this._optionsService.rawOptions.fastScrollSensitivity *
            this._optionsService.rawOptions.scrollSensitivity
        : deltaY * this._optionsService.rawOptions.scrollSensitivity;
    }
    triggerMouseEvent(_lastEvent) {
      if (
        _lastEvent.col < 0 ||
        _lastEvent.col >= this._bufferService.cols ||
        _lastEvent.row < 0 ||
        _lastEvent.row >= this._bufferService.rows ||
        (_lastEvent.button === 4 && _lastEvent.action === 32) ||
        (_lastEvent.button === 3 && _lastEvent.action !== 32) ||
        (_lastEvent.button !== 4 && (_lastEvent.action === 2 || _lastEvent.action === 3))
      )
        return false;
      _lastEvent.col++;
      _lastEvent.row++;
      if (
        (_lastEvent.action === 32 &&
          this._lastEvent &&
          this._equalEvents(this._lastEvent, _lastEvent, this._activeEncoding === "SGR_PIXELS")) ||
        !this._protocols[this._activeProtocol].restrict(_lastEvent)
      )
        return false;
      var encodedData = this._encodings[this._activeEncoding](_lastEvent);
      if (encodedData) {
        if (this._activeEncoding === "DEFAULT") {
          this._coreService.triggerBinaryEvent(encodedData);
        } else {
          this._coreService.triggerDataEvent(encodedData, true);
        }
      }
      this._lastEvent = _lastEvent;
      return true;
    }
    explainEvents(events) {
      return {
        down: !!(events & 1),
        up: !!(events & 2),
        drag: !!(events & 4),
        move: !!(events & 8),
        wheel: !!(events & 16),
      };
    }
    _equalEvents(eventA, eventB, usePixels) {
      if (usePixels) {
        if (eventA.x !== eventB.x || eventA.y !== eventB.y) return false;
      } else if (eventA.col !== eventB.col || eventA.row !== eventB.row) return false;
      return !(
        eventA.button !== eventB.button ||
        eventA.action !== eventB.action ||
        eventA.ctrl !== eventB.ctrl ||
        eventA.alt !== eventB.alt ||
        eventA.shift !== eventB.shift
      );
    }
  };
  Ha([La(0, IBufferService), La(1, ICoreService), La(2, IOptionsService)], CoreMouseService);
  DEFAULT_MODES = Object.freeze({
    insertMode: false,
  });
  DEFAULT_DEC_PRIVATE_MODES = Object.freeze({
    applicationCursorKeys: false,
    applicationKeypad: false,
    bracketedPasteMode: false,
    cursorBlink: undefined,
    cursorStyle: undefined,
    origin: false,
    reverseWraparound: false,
    sendFocus: false,
    synchronizedOutput: false,
    wraparound: true,
  });
  CoreService = class extends Disposable2 {
    constructor(_bufferService, JSC$13598__logService, _optionsService) {
      super();
      this._bufferService = _bufferService;
      this.JSC$13598__logService = JSC$13598__logService;
      this._optionsService = _optionsService;
      this.isCursorHidden = this.isCursorInitialized = false;
      this.JSC$13598__onData = this._register(new Emitter2());
      this.onData = this.JSC$13598__onData.event;
      this._onUserInput = this._register(new Emitter2());
      this.onUserInput = this._onUserInput.event;
      this.JSC$13598__onBinary = this._register(new Emitter2());
      this.onBinary = this.JSC$13598__onBinary.event;
      this._onRequestScrollToBottom = this._register(new Emitter2());
      this.onRequestScrollToBottom = this._onRequestScrollToBottom.event;
      this.modes = cloneObject(DEFAULT_MODES);
      this.decPrivateModes = cloneObject(DEFAULT_DEC_PRIVATE_MODES);
    }
    reset() {
      this.modes = cloneObject(DEFAULT_MODES);
      this.decPrivateModes = cloneObject(DEFAULT_DEC_PRIVATE_MODES);
    }
    triggerDataEvent(data, wasUserInput = false) {
      if (!this._optionsService.rawOptions.disableStdin) {
        var buffer = this._bufferService.buffer;
        if (
          wasUserInput &&
          this._optionsService.rawOptions.scrollOnUserInput &&
          buffer.ybase !== buffer.ydisp
        ) {
          this._onRequestScrollToBottom.fire();
        }
        if (wasUserInput) {
          this._onUserInput.fire();
        }
        this.JSC$13598__logService.debug(`sending data "${data}"`);
        this.JSC$13598__logService.trace("sending data (codes)", () =>
          data.split("").map((item) => item.charCodeAt(0))
        );
        this.JSC$13598__onData.fire(data);
      }
    }
    triggerBinaryEvent(data) {
      if (!this._optionsService.rawOptions.disableStdin) {
        this.JSC$13598__logService.debug(`sending binary "${data}"`);
        this.JSC$13598__logService.trace("sending binary (codes)", () =>
          data.split("").map((item) => item.charCodeAt(0))
        );
        this.JSC$13598__onBinary.fire(data);
      }
    }
  };
  Ha([La(0, IBufferService), La(1, ILogService), La(2, IOptionsService)], CoreService);
  ServiceCollection = class {
    constructor() {
      var entries = [];
      this._entries = new Map();
      for (let [id, instance] of entries) this.set(id, instance);
    }
    set(id, instance) {
      var prev = this._entries.get(id);
      this._entries.set(id, instance);
      return prev;
    }
    forEach(callback) {
      for (let [id, instance] of this._entries.entries()) callback(id, instance);
    }
    has(id) {
      return this._entries.has(id);
    }
    get(id) {
      return this._entries.get(id);
    }
  };
  InstantiationService = class {
    constructor() {
      this._services = new ServiceCollection();
      this._services.set(IInstantiationService, this);
    }
    setService(id, instance) {
      this._services.set(id, instance);
    }
    getService(id) {
      return this._services.get(id);
    }
    createInstance(ctor, ...args) {
      var dependencies = (ctor.di$dependencies || []).sort((depA, depB) => depA.index - depB.index),
        services = [];
      for (let dep of dependencies) {
        let service = this._services.get(dep.id);
        if (!service)
          throw Error(`[createInstance] ${ctor.name} depends on UNKNOWN service ${dep.id._id}.`);
        services.push(service);
      }
      dependencies = dependencies.length > 0 ? dependencies[0].index : args.length;
      if (args.length !== dependencies)
        throw Error(
          `[createInstance] First service dependency of ${ctor.name} at position ${dependencies + 1} conflicts with ${args.length} static arguments`
        );
      return new ctor(...args, ...services);
    }
  };
  optionsToLogLevel = {
    trace: 0,
    debug: 1,
    info: 2,
    warn: 3,
    error: 4,
    off: 5,
  };
  LogService = class extends Disposable2 {
    get logLevel() {
      return this._logLevel;
    }
    constructor(_optionsService) {
      super();
      this._optionsService = _optionsService;
      this._logLevel = 5;
      this._updateLogLevel();
      this._register(
        this._optionsService.onSpecificOptionChange("logLevel", () => this._updateLogLevel())
      );
    }
    _updateLogLevel() {
      this._logLevel = optionsToLogLevel[this._optionsService.rawOptions.logLevel];
    }
    _evalLazyOptionalParams(args) {
      for (let b = 0; b < args.length; b++) {
        if (typeof args[b] === "function") args[b] = args[b]();
      }
    }
    _log(logFn, message, args) {
      this._evalLazyOptionalParams(args);
      logFn.call(
        console,
        (this._optionsService.options.logger ? "" : "xterm.js: ") + message,
        ...args
      );
    }
    trace(message, ...args) {
      if (this._logLevel <= 0) {
        this._log(
          this._optionsService.options.logger?.trace.bind(this._optionsService.options.logger) ??
            console.log,
          message,
          args
        );
      }
    }
    debug(message, ...args) {
      if (this._logLevel <= 1) {
        this._log(
          this._optionsService.options.logger?.debug.bind(this._optionsService.options.logger) ??
            console.log,
          message,
          args
        );
      }
    }
    info(message, ...args) {
      if (this._logLevel <= 2) {
        this._log(
          this._optionsService.options.logger?.info.bind(this._optionsService.options.logger) ??
            console.info,
          message,
          args
        );
      }
    }
    warn(message, ...args) {
      if (this._logLevel <= 3) {
        this._log(
          this._optionsService.options.logger?.warn.bind(this._optionsService.options.logger) ??
            console.warn,
          message,
          args
        );
      }
    }
    error(message, ...args) {
      if (this._logLevel <= 4) {
        this._log(
          this._optionsService.options.logger?.error.bind(this._optionsService.options.logger) ??
            console.error,
          message,
          args
        );
      }
    }
  };
  Ha([La(0, IOptionsService)], LogService);
  DEFAULT_OPTIONS = {
    cols: 80,
    rows: 24,
    cursorBlink: false,
    cursorStyle: "block",
    cursorWidth: 1,
    cursorInactiveStyle: "outline",
    customGlyphs: true,
    drawBoldTextInBrightColors: true,
    documentOverride: null,
    fastScrollModifier: "alt",
    fastScrollSensitivity: 5,
    fontFamily: "monospace",
    fontSize: 15,
    fontWeight: "normal",
    fontWeightBold: "bold",
    ignoreBracketedPasteMode: false,
    lineHeight: 1,
    letterSpacing: 0,
    linkHandler: null,
    logLevel: "info",
    logger: null,
    scrollback: 1e3,
    scrollOnEraseInDisplay: false,
    scrollOnUserInput: true,
    scrollSensitivity: 1,
    screenReaderMode: false,
    smoothScrollDuration: 0,
    macOptionIsMeta: false,
    macOptionClickForcesSelection: false,
    minimumContrastRatio: 1,
    disableStdin: false,
    allowProposedApi: false,
    allowTransparency: false,
    tabStopWidth: 8,
    theme: {},
    reflowCursorLine: false,
    rescaleOverlappingGlyphs: false,
    rightClickSelectsWord: browser.isMac,
    windowOptions: {},
    windowsMode: false,
    windowsPty: {},
    wordSeparator: " ()[]{}',\"`",
    altClickMovesCursor: true,
    convertEol: false,
    termName: "xterm",
    cancelEvents: false,
    overviewRuler: {},
  };
  FONT_WEIGHT_OPTIONS = "normal bold 100 200 300 400 500 600 700 800 900".split(" ");
  OptionsService = class extends Disposable2 {
    constructor(options) {
      super();
      this._onOptionChange = this._register(new Emitter2());
      this.onOptionChange = this._onOptionChange.event;
      var rawOptions = {
        ...DEFAULT_OPTIONS,
      };
      for (let key in options)
        if (key in rawOptions)
          try {
            rawOptions[key] = this._sanitizeAndValidateOption(key, options[key]);
          } catch (error) {
            console.error(error);
          }
      this.rawOptions = rawOptions;
      this.options = {
        ...rawOptions,
      };
      this._setupOptions();
      this._register(
        toDisposable(() => {
          this.rawOptions.linkHandler = null;
          this.rawOptions.documentOverride = null;
        })
      );
    }
    onSpecificOptionChange(key, listener) {
      return this.onOptionChange((changedKey) => {
        if (changedKey === key) {
          listener(this.rawOptions[key]);
        }
      });
    }
    onMultipleOptionChange(keys, listener) {
      return this.onOptionChange((key) => {
        if (keys.indexOf(key) !== -1) {
          listener();
        }
      });
    }
    _setupOptions() {
      var getter = (key) => {
          if (!(key in DEFAULT_OPTIONS)) throw Error(`No option with key "${key}"`);
          return this.rawOptions[key];
        },
        setter = (key, value) => {
          if (!(key in DEFAULT_OPTIONS)) throw Error(`No option with key "${key}"`);
          value = this._sanitizeAndValidateOption(key, value);
          if (this.rawOptions[key] !== value) {
            this.rawOptions[key] = value;
            this._onOptionChange.fire(key);
          }
        };
      for (let optionKey in this.rawOptions) {
        let descriptor = {
          get: getter.bind(this, optionKey),
          set: setter.bind(this, optionKey),
        };
        Object.defineProperty(this.options, optionKey, descriptor);
      }
    }
    _sanitizeAndValidateOption(key, value) {
      switch (key) {
        case "cursorStyle":
          value ||= DEFAULT_OPTIONS[key];
          if (value !== "block" && value !== "underline" && value !== "bar")
            throw Error(`"${value}" is not a valid value for ${key}`);
          break;
        case "wordSeparator":
          value ||= DEFAULT_OPTIONS[key];
          break;
        case "fontWeight":
        case "fontWeightBold":
          if (typeof value === "number" && 1 <= value && value <= 1e3) break;
          value = FONT_WEIGHT_OPTIONS.includes(value) ? value : DEFAULT_OPTIONS[key];
          break;
        case "cursorWidth":
          value = Math.floor(value);
        case "lineHeight":
        case "tabStopWidth":
          if (value < 1) throw Error(`${key} cannot be less than 1, value: ${value}`);
          break;
        case "minimumContrastRatio":
          value = Math.max(1, Math.min(21, Math.round(value * 10) / 10));
          break;
        case "scrollback":
          value = Math.min(value, 4294967295);
          if (value < 0) throw Error(`${key} cannot be less than 0, value: ${value}`);
          break;
        case "fastScrollSensitivity":
        case "scrollSensitivity":
          if (value <= 0) throw Error(`${key} cannot be less than or equal to 0, value: ${value}`);
          break;
        case "rows":
        case "cols":
          if (!value && value !== 0) throw Error(`${key} must be numeric, value: ${value}`);
          break;
        case "windowsPty":
          value = value ?? {};
      }
      return value;
    }
  };
  OscLinkService = class {
    constructor(_bufferService) {
      this._bufferService = _bufferService;
      this._nextId = 1;
      this._entriesWithId = new Map();
      this._dataByLinkId = new Map();
    }
    registerLink(data) {
      var buffer = this._bufferService.buffer;
      if (data.id === undefined) {
        let marker = buffer.addMarker(buffer.ybase + buffer.y),
          entry = {
            data: data,
            id: this._nextId++,
            lines: [marker],
          };
        marker.onDispose(() => this._removeMarkerFromLink(entry, marker));
        this._dataByLinkId.set(entry.id, entry);
        return entry.id;
      }
      var existingEntry = this._entriesWithId.get(this._getEntryIdKey(data));
      if (existingEntry) {
        this.addLineToLink(existingEntry.id, buffer.ybase + buffer.y);
        return existingEntry.id;
      }
      var newMarker = buffer.addMarker(buffer.ybase + buffer.y),
        newEntry = {
          id: this._nextId++,
          key: this._getEntryIdKey(data),
          data: data,
          lines: [newMarker],
        };
      newMarker.onDispose(() => this._removeMarkerFromLink(newEntry, newMarker));
      this._entriesWithId.set(newEntry.key, newEntry);
      this._dataByLinkId.set(newEntry.id, newEntry);
      return newEntry.id;
    }
    addLineToLink(linkId, lineIndex) {
      var entry = this._dataByLinkId.get(linkId);
      if (entry && entry.lines.every((line) => line.line !== lineIndex)) {
        let marker = this._bufferService.buffer.addMarker(lineIndex);
        entry.lines.push(marker);
        marker.onDispose(() => this._removeMarkerFromLink(entry, marker));
      }
    }
    getLinkData(linkId) {
      return this._dataByLinkId.get(linkId)?.data;
    }
    _getEntryIdKey(data) {
      return `${data.id};;${data.uri}`;
    }
    _removeMarkerFromLink(entry, marker) {
      marker = entry.lines.indexOf(marker);
      if (marker !== -1) {
        entry.lines.splice(marker, 1);
        if (entry.lines.length === 0) {
          if (entry.data.id !== undefined) {
            this._entriesWithId.delete(entry.key);
          }
          this._dataByLinkId.delete(entry.id);
        }
      }
    }
  };
  Ha([La(0, IBufferService)], OscLinkService); /*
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
                        Originally forked from (with the author's permission):
                        Fabrice Bellard's javascript vt100 for jslinux:
                        http://bellard.org/jslinux/
                        Copyright (c) 2011 Fabrice Bellard
                        The original design remains. The terminal itself
                        has been extended to include xterm CSI codes, among
                        other features.
                        Terminal Emulation References:
                        http://vt100.net/
                        http://invisible-island.net/xterm/ctlseqs/ctlseqs.txt
                        http://invisible-island.net/xterm/ctlseqs/ctlseqs.html
                        http://invisible-island.net/vttest/
                        http://www.inwap.com/pdp10/ansicode.txt
                        http://linux.die.net/man/4/console_codes
                        http://linux.die.net/man/7/urxvt
                        */
  CoreTerminal = class extends Disposable2 {
    get onScroll() {
      if (!this._onScrollApi) {
        this._onScrollApi = this._register(new Emitter2());
        this.JSC$13624__onScroll.event((event) => {
          this._onScrollApi?.fire(event.position);
        });
      }
      return this._onScrollApi.event;
    }
    get cols() {
      return this._bufferService.cols;
    }
    get rows() {
      return this._bufferService.rows;
    }
    get buffers() {
      return this._bufferService.buffers;
    }
    get options() {
      return this.optionsService.options;
    }
    set options(options) {
      for (let key in options) this.optionsService.options[key] = options[key];
    }
    constructor(options) {
      super();
      this._windowsWrappingHeuristics = this._register(new MutableDisposable());
      this.JSC$13624__onBinary = this._register(new Emitter2());
      this.onBinary = this.JSC$13624__onBinary.event;
      this.JSC$13624__onData = this._register(new Emitter2());
      this.onData = this.JSC$13624__onData.event;
      this.JSC$13624__onLineFeed = this._register(new Emitter2());
      this.onLineFeed = this.JSC$13624__onLineFeed.event;
      this.JSC$13624__onResize = this._register(new Emitter2());
      this.onResize = this.JSC$13624__onResize.event;
      this.JSC$13624__onWriteParsed = this._register(new Emitter2());
      this.onWriteParsed = this.JSC$13624__onWriteParsed.event;
      this.JSC$13624__onScroll = this._register(new Emitter2());
      this._instantiationService = new InstantiationService();
      this.optionsService = this._register(new OptionsService(options));
      this._instantiationService.setService(IOptionsService, this.optionsService);
      this._bufferService = this._register(
        this._instantiationService.createInstance(BufferService)
      );
      this._instantiationService.setService(IBufferService, this._bufferService);
      this.JSC$13624__logService = this._register(
        this._instantiationService.createInstance(LogService)
      );
      this._instantiationService.setService(ILogService, this.JSC$13624__logService);
      this.coreService = this._register(this._instantiationService.createInstance(CoreService));
      this._instantiationService.setService(ICoreService, this.coreService);
      this.coreMouseService = this._register(
        this._instantiationService.createInstance(CoreMouseService)
      );
      this._instantiationService.setService(ICoreMouseService, this.coreMouseService);
      this.unicodeService = this._register(
        this._instantiationService.createInstance(UnicodeService)
      );
      this._instantiationService.setService(IUnicodeService, this.unicodeService);
      this.JSC$13624__charsetService = this._instantiationService.createInstance(CharsetService);
      this._instantiationService.setService(ICharsetService, this.JSC$13624__charsetService);
      this.JSC$13624__oscLinkService = this._instantiationService.createInstance(OscLinkService);
      this._instantiationService.setService(IOscLinkService, this.JSC$13624__oscLinkService);
      this._inputHandler = this._register(
        new InputHandler(
          this._bufferService,
          this.JSC$13624__charsetService,
          this.coreService,
          this.JSC$13624__logService,
          this.optionsService,
          this.JSC$13624__oscLinkService,
          this.coreMouseService,
          this.unicodeService
        )
      );
      this._register(VsEvent.forward(this._inputHandler.onLineFeed, this.JSC$13624__onLineFeed));
      this._register(this._inputHandler);
      this._register(VsEvent.forward(this._bufferService.onResize, this.JSC$13624__onResize));
      this._register(VsEvent.forward(this.coreService.onData, this.JSC$13624__onData));
      this._register(VsEvent.forward(this.coreService.onBinary, this.JSC$13624__onBinary));
      this._register(this.coreService.onRequestScrollToBottom(() => this.scrollToBottom(true)));
      this._register(
        this.coreService.onUserInput(() => {
          this.JSC$13624__writeBuffer._didUserInput = true;
        })
      );
      this._register(
        this.optionsService.onMultipleOptionChange(["windowsMode", "windowsPty"], () =>
          this._handleWindowsPtyOptionChange()
        )
      );
      this._register(
        this._bufferService.onScroll(() => {
          this.JSC$13624__onScroll.fire({
            position: this._bufferService.buffer.ydisp,
          });
          this._inputHandler.markRangeDirty(
            this._bufferService.buffer.scrollTop,
            this._bufferService.buffer.scrollBottom
          );
        })
      );
      this.JSC$13624__writeBuffer = this._register(
        new WriteBuffer((data, c) => this._inputHandler.parse(data, c))
      );
      this._register(
        VsEvent.forward(this.JSC$13624__writeBuffer.onWriteParsed, this.JSC$13624__onWriteParsed)
      );
    }
    write(data, b) {
      this.JSC$13624__writeBuffer.write(data, b);
    }
    input(data, wasUserInput = true) {
      this.coreService.triggerDataEvent(data, wasUserInput);
    }
    resize(cols, rows) {
      if (!(isNaN(cols) || isNaN(rows))) {
        cols = Math.max(cols, 2);
        rows = Math.max(rows, 1);
        this._bufferService.resize(cols, rows);
      }
    }
    scroll(a, b = false) {
      this._bufferService.scroll(a, b);
    }
    scrollLines(lines, b) {
      this._bufferService.scrollLines(lines, b);
    }
    scrollToBottom() {
      this.scrollLines(this._bufferService.buffer.ybase - this._bufferService.buffer.ydisp);
    }
    scrollToLine(line) {
      line -= this._bufferService.buffer.ydisp;
      if (line !== 0) {
        this.scrollLines(line);
      }
    }
    registerEscHandler(id, callback) {
      return this._inputHandler.registerEscHandler(id, callback);
    }
    registerDcsHandler(id, callback) {
      return this._inputHandler.registerDcsHandler(id, callback);
    }
    registerCsiHandler(id, callback) {
      return this._inputHandler.registerCsiHandler(id, callback);
    }
    registerOscHandler(id, callback) {
      return this._inputHandler.registerOscHandler(id, callback);
    }
    _setup() {
      this._handleWindowsPtyOptionChange();
    }
    reset() {
      this._inputHandler.reset();
      this._bufferService.reset();
      this.JSC$13624__charsetService.reset();
      this.coreService.reset();
      this.coreMouseService.reset();
    }
    _handleWindowsPtyOptionChange() {
      var enableWrappingHeuristics = false,
        windowsPty = this.optionsService.rawOptions.windowsPty;
      if (
        windowsPty &&
        windowsPty.buildNumber !== undefined &&
        windowsPty.buildNumber !== undefined
      ) {
        enableWrappingHeuristics =
          windowsPty.backend === "conpty" && windowsPty.buildNumber < 21376;
      } else {
        if (this.optionsService.rawOptions.windowsMode) {
          enableWrappingHeuristics = true;
        }
      }
      if (enableWrappingHeuristics) {
        this._enableWindowsWrappingHeuristics();
      } else {
        this._windowsWrappingHeuristics.clear();
      }
    }
    _enableWindowsWrappingHeuristics() {
      if (!this._windowsWrappingHeuristics.value) {
        let disposables = [];
        disposables.push(
          this.onLineFeed(updateWindowsModeWrappedState.bind(null, this._bufferService))
        );
        disposables.push(
          this.registerCsiHandler(
            {
              final: "H",
            },
            () => {
              updateWindowsModeWrappedState(this._bufferService);
              return false;
            }
          )
        );
        this._windowsWrappingHeuristics.value = toDisposable(() => {
          for (let disposable of disposables) disposable.dispose();
        });
      }
    }
  };
  KEYCODE_KEY_MAPPINGS = {
    48: ["0", ")"],
    49: ["1", "!"],
    50: ["2", "@"],
    51: ["3", "#"],
    52: ["4", "$"],
    53: ["5", "%"],
    54: ["6", "^"],
    55: ["7", "&"],
    56: ["8", "*"],
    57: ["9", "("],
    186: [";", ":"],
    187: ["=", "+"],
    188: [",", "<"],
    189: ["-", "_"],
    190: [".", ">"],
    191: ["/", "?"],
    192: ["`", "~"],
    219: ["[", "{"],
    220: ["\\", "|"],
    221: ["]", "}"],
    222: ["'", '"'],
  };
  sortedListIndex = 0;
  SortedList = class {
    constructor(_getKey) {
      this._getKey = _getKey;
      this.JSC$13628__array = [];
      this._insertedValues = [];
      this._flushInsertedTask = new PriorityTaskQueue();
      this._isFlushingInserted = false;
      this._deletedIndices = [];
      this._flushDeletedTask = new PriorityTaskQueue();
      this._isFlushingDeleted = false;
    }
    clear() {
      this.JSC$13628__array.length = 0;
      this._insertedValues.length = 0;
      this._flushInsertedTask.clear();
      this._isFlushingInserted = false;
      this._deletedIndices.length = 0;
      this._flushDeletedTask.clear();
      this._isFlushingDeleted = false;
    }
    insert(value) {
      this._flushCleanupDeleted();
      if (this._insertedValues.length === 0) {
        this._flushInsertedTask.enqueue(() => this._flushInserted());
      }
      this._insertedValues.push(value);
    }
    _flushInserted() {
      var sortedInserted = this._insertedValues.sort(
          (valA, valB) => this._getKey(valA) - this._getKey(valB)
        ),
        insertedIndex = 0,
        existingIndex = 0,
        JSC$13628__array = Array(this.JSC$13628__array.length + this._insertedValues.length);
      for (let f = 0; f < JSC$13628__array.length; f++) {
        if (
          existingIndex >= this.JSC$13628__array.length ||
          this._getKey(sortedInserted[insertedIndex]) <=
            this._getKey(this.JSC$13628__array[existingIndex])
        ) {
          JSC$13628__array[f] = sortedInserted[insertedIndex];
          insertedIndex++;
        } else JSC$13628__array[f] = this.JSC$13628__array[existingIndex++];
      }
      this.JSC$13628__array = JSC$13628__array;
      this._insertedValues.length = 0;
    }
    _flushCleanupInserted() {
      if (!this._isFlushingInserted && this._insertedValues.length > 0) {
        this._flushInsertedTask.flush();
      }
    }
    delete(value) {
      this._flushCleanupInserted();
      if (this.JSC$13628__array.length === 0) return false;
      var key = this._getKey(value);
      if (key === undefined) return false;
      sortedListIndex = this._search(key);
      if (sortedListIndex === -1 || this._getKey(this.JSC$13628__array[sortedListIndex]) !== key)
        return false;
      do
        if (this.JSC$13628__array[sortedListIndex] === value) {
          if (this._deletedIndices.length === 0)
            this._flushDeletedTask.enqueue(() => this._flushDeleted());
          this._deletedIndices.push(sortedListIndex);
          return true;
        }
      while (
        ++sortedListIndex < this.JSC$13628__array.length &&
        this._getKey(this.JSC$13628__array[sortedListIndex]) === key
      );
      return false;
    }
    _flushDeleted() {
      this._isFlushingDeleted = true;
      var sortedDeleted = this._deletedIndices.sort((indexA, indexB) => indexA - indexB),
        deletedCursor = 0,
        JSC$13628__array = Array(this.JSC$13628__array.length - sortedDeleted.length),
        writeIndex = 0;
      for (let f = 0; f < this.JSC$13628__array.length; f++) {
        if (sortedDeleted[deletedCursor] === f) deletedCursor++;
        else JSC$13628__array[writeIndex++] = this.JSC$13628__array[f];
      }
      this.JSC$13628__array = JSC$13628__array;
      this._deletedIndices.length = 0;
      this._isFlushingDeleted = false;
    }
    _flushCleanupDeleted() {
      if (!this._isFlushingDeleted && this._deletedIndices.length > 0) {
        this._flushDeletedTask.flush();
      }
    }
    values() {
      this._flushCleanupInserted();
      this._flushCleanupDeleted();
      return [...this.JSC$13628__array].values();
    }
    _search(key) {
      for (var low = 0, high = this.JSC$13628__array.length - 1; high >= low;) {
        let mid = (low + high) >> 1,
          midKey = this._getKey(this.JSC$13628__array[mid]);
        if (midKey > key) high = mid - 1;
        else if (midKey < key) low = mid + 1;
        else {
          for (; mid > 0 && this._getKey(this.JSC$13628__array[mid - 1]) === key;) mid--;
          return mid;
        }
      }
      return low;
    }
  };
  decorationStartX = 0;
  decorationEndX = 0;
  DecorationService = class extends Disposable2 {
    get decorations() {
      return this._decorations.values();
    }
    constructor() {
      super();
      this._decorations = new SortedList((decoration) => decoration?.marker.line);
      this._onDecorationRegistered = this._register(new Emitter2());
      this.onDecorationRegistered = this._onDecorationRegistered.event;
      this._onDecorationRemoved = this._register(new Emitter2());
      this.onDecorationRemoved = this._onDecorationRemoved.event;
      this._register(toDisposable(() => this.reset()));
    }
    registerDecoration(options) {
      if (!options.marker.isDisposed) {
        var internalDecoration = new InternalDecoration(options),
          markerDisposable = internalDecoration.marker.onDispose(() =>
            internalDecoration.dispose()
          ),
          decorationDisposable = internalDecoration.onDispose(() => {
            decorationDisposable.dispose();
            if (internalDecoration) {
              if (this._decorations.delete(internalDecoration)) {
                this._onDecorationRemoved.fire(internalDecoration);
              }
              markerDisposable.dispose();
            }
          });
        this._decorations.insert(internalDecoration);
        this._onDecorationRegistered.fire(internalDecoration);
        return internalDecoration;
      }
    }
    reset() {
      for (let decoration of this._decorations.values()) decoration.dispose();
      this._decorations.clear();
    }
    forEachDecorationAtCell(a, line, layer, callback) {
      sortedListForEachByKey(this._decorations, line, (decoration) => {
        decorationStartX = decoration.options.x ?? 0;
        decorationEndX = decorationStartX + (decoration.options.width ?? 1);
        if (
          a >= decorationStartX &&
          a < decorationEndX &&
          (!layer || (decoration.options.layer ?? "bottom") === layer)
        ) {
          callback(decoration);
        }
      });
    }
  };
  InternalDecoration = class InternalDecoration extends DisposableStore2 {
    get backgroundColorRGB() {
      if (this._cachedBg === null) {
        if (this.options.backgroundColor) {
          this._cachedBg = cssColor.toColor(this.options.backgroundColor);
        } else {
          this._cachedBg = undefined;
        }
      }
      return this._cachedBg;
    }
    get foregroundColorRGB() {
      if (this._cachedFg === null) {
        if (this.options.foregroundColor) {
          this._cachedFg = cssColor.toColor(this.options.foregroundColor);
        } else {
          this._cachedFg = undefined;
        }
      }
      return this._cachedFg;
    }
    constructor(options) {
      super();
      this.options = options;
      this.onRenderEmitter = this.add(new Emitter2());
      this.onRender = this.onRenderEmitter.event;
      this.JSC$13634__onDispose = this.add(new Emitter2());
      this.onDispose = this.JSC$13634__onDispose.event;
      this._cachedFg = this._cachedBg = null;
      this.marker = options.marker;
      if (this.options.overviewRulerOptions && !this.options.overviewRulerOptions.position) {
        this.options.overviewRulerOptions.position = "full";
      }
    }
    dispose() {
      this.JSC$13634__onDispose.fire();
      super.dispose();
    }
  };
}
