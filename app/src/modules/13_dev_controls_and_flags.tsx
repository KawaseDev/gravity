// @ts-nocheck
/*
 * Antigravity v2.34.0 — Pre-build ES Module (13_dev_controls_and_flags)
 * Description: Feature flags & developer override controls (Lodash un-bundled to npm)
 * Top-level functions: 223 | JSX elements: 698 | Exports: 109 | Imports from 11 modules
 */

import { React, ReactDOM, lodash } from "../runtime/vendors";
import {
  codeiumCommonPb,
  clone,
  identity,
  create,
  useAgentManagerServices,
  useAgentManagerServicesContext,
} from "./01_closure_runtime_and_contexts";
import { cortexPb } from "./03_protobuf_schemas_b";
import { analyticsEvents, uiErrorIds } from "./04_protobuf_xstate_diff";
import {
  createStaticObservable,
  DEFAULT_FLAG_OVERRIDES,
  selector,
  serializeFlagOverrides,
  parseFlagOverrides,
  useFeatureManager,
  parseJson,
  useLatestRef4,
  runtimeHosts,
  usePersistentState,
  JetboxReadAppStateRequestSchema,
  JetboxReadUserConfigRequestSchema,
  HOST_SETTINGS_SCREENS,
  joinClassNames,
  getMendelExperimentProvider,
  UserSettingsSchema2,
  InteractionSchema,
  G1ReferralInteractionSchema,
  connectErrorFrom,
  DEFAULT_FEATURE_ENV_OVERRIDE,
  serializeJsonState,
} from "./05_connectrpc_services";
import {
  getSidePanelTabId,
  isSandboxSupported,
  setContent,
  sanitizeUrl,
  shouldReplaceEmptyFileTab,
  clearPaneData,
  normalizeUriOrFallback,
  createPanelScope,
  requestSidePanelFocus,
  getSidePanelPane,
  getLegacySidePanelTabId,
  windowOpen,
  selectCurrentAuthState,
  setSidePanelOpen,
  setContent2,
  setActiveTab2,
  useStore,
  useDispatch,
  useExtensionBridgeClient,
  useSelector,
  stripErrorId,
  tabId2,
  formatErrorMessage,
  useStoreState,
  useObservableState,
  tabId,
  openUrlInNewTab,
  getSideQuestionDraftScope,
  useSettingsState,
  usePrefValue,
  usePrefValueStrict,
  resolveBattleModeInfo,
  useSettingsFeature,
  announceToScreenReader,
  isAuxTabContentDisabled,
  setLastFocusedArmId,
  useCloudCodeService,
  useProjectManagementService,
  getSidePanelV2Pane,
  updateArtifactComments,
  setActiveCommentTarget,
} from "./06_redux_settings_zod";
import {
  ensureMinVideoDuration,
  resolvePdfMimeType,
  SymbolIcon,
  getUnsupportedFileMessage,
  isUnsupportedRemoteFile,
  resolveTextMimeType,
  resolveAudioMimeType,
  resolveOfficeMimeType,
  resolveZipMimeType,
  sanitizeAttachmentFilename,
  createVideoThumbnailDataUrl,
  mediaFileMap,
  isAgyFaviconUrl,
  isValidFaviconSrc,
  getFilePath,
  isHttpUrl,
  map6,
  stripNonRouteHash,
  webpageMetadataListeners,
  map7,
  map8,
  cacheCommentTabId,
  getWebpageCacheKey,
  formatElementSelectionText,
  SUPPORTED_VIDEO_MIME_TYPES,
} from "./07_icons_and_svg_primitives";
import {
  useStableCallback,
  rectToClientRect,
  getGridNavigatedIndex,
  createGrid,
  getGridCellIndexOfCorner,
  LoadingSpinner,
  getGridCellIndices,
  getFloatingFocusElement,
  stopEvent,
  mergeProps,
  setOpen,
  useTimeout,
  useIsUserStatusLoaded,
  disabledIndices,
  activeTriggerProps,
  AgentServiceContext,
  useRefWithInit,
  useRecordError,
  useMergedRefs,
  useRenderElement,
  stateAttributesMapping9,
  stateAttributesMapping2,
  stateAttributesMapping5,
  clearInputDraftAndScope,
  stateAttributesMapping,
  localize,
  createChangeEventDetails,
  isWebKit,
  createGenericEventDetails,
  isIOS,
  baseUiError,
  isFirefox,
  setAppearanceAdvancedExpanded,
  selectSettingsNavigationTimestamp,
  useIsoLayoutEffect,
  selectAppearanceAdvancedExpanded,
  isIndexOutOfListBounds,
  findNonDisabledIndex,
  isInteractiveElement,
  getWindow,
  isListIndexDisabled,
  isVirtualClick,
  isElement,
  getDocument,
  isHTMLElement2,
  conversationCleared,
  usePortalContainer,
  DEFAULT_SIDE_QUESTION_STATE,
  CompositeRootContext,
  useButton,
  setUserStatus,
  selectUserStatus,
  useBaseUiId,
  useAgentServiceContext,
  contains,
  getTarget,
  getMaxListIndex,
  isAndroid,
} from "./08_ui_primitives_floating_date";
import {
  ARROW_KEYS,
  useClick,
  useOnFirstRender,
  useDismiss,
  useValueChanged,
  Button,
  useBuildBindings,
  CompositeList,
  KeybindingTooltip,
  FloatingPortal,
  InternalBackdrop,
  CompositeItem,
  FloatingFocusManager,
  CompactTooltipBaseUi,
  useBaseUiStore,
  isLoopbackHttpUrl,
  UserAvatar,
  Modal,
  PanelScopeContext,
  useOpenInteractionType,
  createBaseUiSelector,
  setUrlSearchParam,
  canOpenUrlExternally,
  useOpenChangeComplete,
  useTransitionStatus,
  getNativeContextMenuHandler,
  FOCUSABLE_POPUP_PROPS,
  Store,
  closeNativeContextMenu,
  usePreviousValue,
  useListNavigation,
  Checkbox,
  useTypeahead,
  DROPDOWN_COLLISION_AVOIDANCE,
  HORIZONTAL_KEYS,
  useScrollOverflow,
  HORIZONTAL_KEYS_WITH_HOME_END,
  useFloatingRootContext,
  VERTICAL_KEYS,
  useCompositeListItem,
  VERTICAL_KEYS_WITH_HOME_END,
  useControlled,
  createArtifactRef,
  MODIFIER_KEYS,
  isTextInput,
  scrollIntoViewIfNeeded3,
  copyTextToClipboard,
  style8,
  visuallyHiddenInput,
  addEventListenerWithCleanup,
  COMPOSITE_NAVIGATION_KEYS,
  ToolbarRootContext,
  getDisabledMountTransitionStyles,
  isElementDisabled,
  nextLinkOpenGeneration,
  useDirection,
  useAnimationFrame,
  useAnchorPositioning,
  useLatestRef,
  useAnchoredPopupScrollLock,
  getPseudoElementBounds,
  usePositioner,
  inertValue,
  platform3,
} from "./09_agent_state_and_modals";
import {
  isLoopbackHttpUrl2,
  useLogEvent,
  useLogObservabilityData,
  useLogClickEvent,
  isPrivateNetworkUrl,
  parseCustomViewInputs,
  isWcvProxyWebview,
  setWebviewPoolErrorRecorder,
  setWebviewPoolEventLogger,
  invokeOptionalMethod,
  getBrowserPartition,
  getWcvBrowserBridge,
  getExecIsolatedWorldIpc,
  refreshWebviewsForPartition,
  findPooledWebviewById,
  setWebviewPoolLivenessProbe,
  getWebviewPool,
  pruneClosedPoolEntries,
  useStableUuid,
  validateBrowserUrl,
  useOpenUrlHandlers,
  isProtectedIdpUrl,
  isPaymentHostUrl,
  useAdminSettingsPolicy,
  isProtectedOrPrivateUrl,
  useAgentWindowConfig,
  wrapWithAccountChooserUrl,
  useCssVariablesProvider,
  waitForWebContentsReady,
  pickPreferredOrigin,
} from "./10_window_render_artifacts";
import {
  BrowserInitialState,
  WebviewAgentCursorOverlay,
  BrowserPreviewToolbar,
  BrowserPreviewIframe,
  BrowserLoopbackUnavailableState,
  BrowserUnembeddableState,
  parseTypedUrl,
  isCaaAccessDeniedUrl,
  activeBrowserAgentManager,
  isSameUrlOriginKey,
  useIsMobileLayout,
  clamp,
  resolveUrlOrSearchQuery,
  useIframeNavigation,
  unwrapCaaContinueUrl,
  BottomSheet,
  classifyBrowserUrl,
  useResolveBrowserAuxPane,
  subscribeBrowserAgentManager,
  useBrowserHistory,
  useConversationCapabilities,
  isCertificateErrorCode,
  enforceBlockedNavigation,
  useLogBrowserUrlVisit,
  useBrowserAuxPane,
  isAllowableCertificateError,
  useSlowLoadDetector,
  normalizeNetErrorCode,
} from "./11_tanstack_dnd_browser_history";
import {
  toHttpOrigin,
  BrowserCertInterstitial,
  HtmlSandboxFrame,
  WebviewPromptOverlay,
  BuiltinBrowserLoadingBar,
  BuiltinBrowserCaaBanner,
  BuiltinBrowserToolbar,
  BrowserCommentOverlay,
  useSetCascadeSearchParam,
  useSyncBrowserPaneInputs,
  useSetTabSearchParam,
  WebviewDeviceChooser,
  useIsAuxPaneRedesignEnabled,
  FindContext,
  usePanelScope,
  FindOwnershipContext,
  useGetPanelScope,
  HTML_TITLE_TAG_REGEX,
  decodeBasicHtmlEntities,
  InputRegistryContext,
  useJsonStableMemo,
  compressImageToInlineData,
  compressImageFile,
  useWebviewSelectionAndInspect,
  createWebviewFindAdapter,
  useIsTouchInput,
} from "./12_comments_find_editor";
export let ToggleGroupSettingRow;
export let ComboboxEmpty;
export let PreferenceToggleGroupSetting;
export let ComboboxGroupLabel;
export let ComboboxGroup;
export let ComboboxInput;
export let ComboboxList;
export let ApplicationSettingsPage;
export let AppearanceSettingsPage;
export let SettingsErrorCard;
export let CompactModal;
export let QrCodeLinkCard;
export let BrowserSettingsPage;
export let BypassSettingsPage;
export let AccountSettingsNavItem;
export let BillingModelSelector;
export let CollapsibleSettingsSection;
export let ComboboxInputGroup;
export let useUserAccountSettings;
export let ComboboxItem;
export let AccountSettingsPage;
export let PrefToggleSettingRow;
export let SelectContext;
export let useManualUpdateNudge;
export let CommandSetupScriptInput;
export let SettingsPageLayout;
export let SelectItem;
export let SettingsCard;
export let SelectDropdown;
export let FormContext;
export let SettingsRow;
export let SettingsDropdownRow;
export let SettingsSection;
export let ToggleGroup;
export let useMediaAttachmentHandlers;
export let SettingsCardContent;
export let useIsMac;
export let ToggleSwitch;
export let GCP_PROJECT_ID_REGEX;
export let CollapsibleSection;
export let useCascadeAutoExecutionPolicy;
export let feature4;
export let useOpenAuxTab;
export let feature;
export let builtinBrowserPaneFeature;
export let useBrowserPane2;
export let stateAttributesMapping7;
export let pendingSensitivityLevel;
export let defaultSettingsRegistry;
export let APP_NAME;
export let CompactSettingsLayoutContext;
let SANDBOX_USERCONTENT_ORIGIN_REGEX;
let baseUiSelector;
let SelectGroupContext;
let REGEX_PREFIX_KEYWORDS2;
let MarketingEmailsSettingRow;
let stateAttributesMapping4;
let baseUiSelector2;
let BaseUiSelectTrigger;
let options4;
let baseUiSelector3;
let CONTROL_PAREN_KEYWORDS;
let ToggleSettingRow;
let value4;
let baseUiSelector4;
let selectValueStateAttributesMapping;
let options5;
let cookieJarByOrigin;
let baseUiSelector5;
let GCP_LICENSE_REGIONS;
let FieldRootContext;
let baseUiSelector6;
let SelectValue;
let options6;
let sandboxFetchCache;
let baseUiSelector7;
let SelectItemIndicatorInner;
let AlwaysProceedSandboxWarning;
let SelectItemIndicator;
let MessageDeliveryShortcutsHint;
let SelectItemText;
let ComboboxDismiss;
let BaseUiSelectItem;
let SettingsParseErrorCard;
let ComboboxPopup;
let SelectList;
let QrCode;
let ComboboxPortal;
let ComboboxPositioner;
let CopyableUrlBox;
let BrowserActuationPermissionsPage;
let RemoteControlSettingsSection;
let SelectPopup;
let GcpProjectSelector;
let SelectPortal;
let SelectPositioner;
let SelectScrollArrow;
let BuiltinBrowserPane;
let TelemetrySettingRow;
let GcpLicenseCard;
let baseUiSelector8;
let conversationSandboxTokens;
let baseUiSelector9;
let browserTabIdCounter;
let GcpProjectLicenseSelector;
let ComboboxItemContext;
let selectItemToStringLabelSelector;
let sandboxFetchTokensToConvId;
let selectPositionerElement;
let GOOGLE_OAUTH_PATH_REGEX;
let projects;
let ComboboxRowContext;
let selectIsItemEqualToValueSelector;
let VOICE_ENGINE_OPTIONS;
let OAUTH_OOB_REDIRECT_URIS;
let selectValueSelector;
let PreferenceDropdownSetting;
let options7;
let URL_SCHEME_REGEX2;
let value;
let falseStateProvider;
let selectHasValueSelector;
let STANDARD_BROWSER_URI_SCHEMES;
let emptyProjectSearchState;
let defaultUpdateLevelObservable;
let selectHasNullItemLabelSelector;
let defaultVersionObservable;
let selectForceMountSelector;
let SANDBOX_FETCH_HEADERS;
let ComboboxRootContext;
let collatorCache;
let selectTransitionStatusSelector;
let MIME_TYPE_REGEX;
let ComboboxFloatingContext;
let selectOpenMethodSelector;
let SANDBOX_ASSET_MIME_TYPES;
let ComboboxItemsContext;
let NotificationSettingsSection;
let selectActiveIndexSelector;
let PreferenceCommandSetupScriptSetting;
let defaultIsItemEqualToValue;
let TextInputSettingRow;
let selectSelectedIndexSelector;
let EMPTY_MODIFIER_KEYS;
let selectIsItemHighlightedSelector;
let LabelableContext;
let PreferenceTextSetting;
let selectIsItemSelectedSelector;
let selectIsSelectedByFocusSelector;
let DEFAULT_REMOTE_CONTROL_STATE;
let selectPopupPropsSelector;
let ToggleGroupContext;
let ComboboxTrigger;
let selectTriggerPropsSelector;
let stateAttributesMapping8;
let ComboboxPositionerContext;
let QR_LOG_TABLE;
let selectListElementSelector;
let BaseUiToggleGroup;
let ComboboxInputValueContext;
let comboboxIdSelector;
let comboboxBackdropStateMapping;
let selectPopupSideSelector;
let Toggle;
let comboboxLabelIdSelector;
let comboboxClearStateMapping;
let selectScrollUpArrowVisibleSelector;
let ToggleGroupUiContext;
let PERMISSION_MODE_LABELS;
let comboboxSelectedValueSelector;
let ComboboxCollectionContext;
let QRBitBuffer;
let selectScrollDownArrowVisibleSelector;
let TOGGLE_GROUP_SIZE_CLASSES;
let comboboxHasMultiSelectionSelector;
let QR_RS_BLOCK_TABLE;
let selectHasScrollArrowsSelector;
let TOGGLE_GROUP_ITEM_SIZE_CLASSES;
let sandboxFetchListenerRegistered;
let comboboxHasSelectedValueSelector;
let selectArrowStateAttributesMapping;
let ToggleGroupItem;
let CUSTOM_VOICE_ENGINE_OPTION;
let sandboxFetchHandler;
let comboboxForceMountedSelector;
let QR_PATTERN_POSITION_TABLE;
let selectBackdropStateAttributesMapping;
let ToggleGroupRoot;
let MAX_FAVICON_DATA_URL_LENGTH;
let comboboxActiveIndexSelector;
let comboboxSelectedIndexSelector;
let ComboboxGroupContext;
let SelectItemContext;
let comboboxIsHighlightedSelector;
let selectComboboxOpen;
let comboboxIsSelectedSelector;
let comboboxMountedSelector;
let comboboxTransitionStatusSelector;
let comboboxPositionerSelector;
let comboboxPopupPropsSelector;
let ComboboxChipsContext;
let comboboxInputInsidePopupSelector;
let weakSet9;
let comboboxInputPropsSelector;
let selectionModeSelector;
let webviewFaviconCallbacks;
let comboboxTriggerPropsSelector;
let APP_ADVANCED_SETTING_KEYS;
let comboboxDisabledSelector;
let faviconUpdateListeners;
let comboboxItemPropsSelector;
let comboboxReadOnlySelector;
let caaBannerLoggedWebviews;
let comboboxListElementSelector;
let comboboxPopupStateAttributesMapping;
let QrCodeMatrix;
let selectScrollListStyle;
let DEFAULT_FIELD_STATE;
let registeredFaviconSubscribers;
let comboboxTriggerElementSelector;
let webviewFaviconUnwrappers;
let comboboxInputElementSelector;
let ComboboxPortalContext;
let CSPContext;
let webviewSecurityStateCache;
let comboboxInputGroupElementSelector;
let DEFAULT_CSP_CONTEXT;
let current2;
let comboboxPopupSideSelector;
let selectPopupStateAttributesMapping;
let comboboxOpenMethodSelector;
let webviewErrorStates;
let comboboxInputOwnsFormValueSelector;
let COMBOBOX_CONTROL_ATTR;
let webviewHttpErrorUrls;
let DEFAULT_SETTINGS_SCREENS;
let comboboxNameSelector;
let httpErrorWebviews;
let comboboxFormSelector;
let webviewFaviconCache;
let settingsRegistryCache;
let comboboxRequiredSelector;
let EMPTY_GCP_PROJECT_OPTIONS;
let wslStatePromise;
let SELECT_TRANSFORM_RESET_STYLES;
let comboboxGridSelector;
let SelectPortalContext;
let QR_EXP_TABLE;
let comboboxVirtualizedSelector;
let comboboxIsItemEqualToValueSelector;
let fixedPositionerStyles;
let QRPolynomial;
let subscribedWebviewStores;
let SETTINGS_SCREEN_CONFIGS;
let comboboxModalSelector;
let SelectPositionerContext;
let comboboxAutoHighlightSelector;
let SelectRootContext;
let hiddenOptions;
let SETTINGS_SCREEN_LABELS;
let SelectFloatingContext;
let state2;
let sensitivityLevelListeners;
let selectTriggerStateAttributesMapping;
export function useClaimCustomFind(enabled = true) {
  var context = React.useContext(FindOwnershipContext);
  React.useEffect(() => {
    if (context && enabled) return context.claimCustomFind();
  }, [context, enabled]);
}
function useClaimPaneFindOverride(current) {
  var context = React.useContext(FindOwnershipContext),
    ref = React.useRef(current);
  React.useEffect(() => {
    ref.current = current;
  });
  var hasOverride = current !== null,
    hiddenOptionsKey = current ? current.hiddenOptions.join(",") : "";
  React.useEffect(() => {
    if (context && hasOverride) {
      var override = {
        getSelectedText: () => ref.current?.getSelectedText() ?? null,
        hiddenOptions: [...(ref.current?.hiddenOptions ?? [])],
      };
      return context.claimPaneFindOverride(override);
    }
  }, [context, hasOverride, hiddenOptionsKey]);
}
function createFindMatchRanges(length) {
  return Array.from(
    {
      length: length,
    },
    (unused, startIdx) => ({
      startIdx: startIdx,
      endIdx: startIdx + 1,
    })
  );
}
function useWebviewFindInPage(
  findController,
  {
    webview: webview,
    getSelectedText: getSelectedText,
    isAgentControlling: isAgentControlling,
    refocusPage: refocusPage,
  }
) {
  var context = React.useContext(FindContext),
    hasFindContext = context !== null,
    isFindBarVisible = context?.isFindBarVisible ?? false,
    searchTerm = context?.searchTerm ?? "",
    matchCase = context?.options.caseSensitive ?? false,
    currentMatchIndex = context?.currentMatchIndex ?? 0,
    totalMatches = context?.totalMatches ?? 0,
    maxMatches = context?.maxMatches ?? 1e4,
    latestRef4 = useLatestRef4(getSelectedText),
    latestRef42 = useLatestRef4(refocusPage),
    latestRef43 = useLatestRef4(context?.setMatches),
    latestRef44 = useLatestRef4(context?.setIsFindBarVisible),
    latestRef45 = useLatestRef4(isFindBarVisible),
    currentRef = useLatestRef4(currentMatchIndex),
    countRef = useLatestRef4(totalMatches),
    latestRef46 = useLatestRef4(maxMatches);
  getSelectedText = React.useMemo(
    () =>
      findController
        ? {
            getSelectedText: () => latestRef4.current()?.slice(0, 1e3) ?? null,
            hiddenOptions: hiddenOptions,
          }
        : null,
    [findController, latestRef4]
  );
  useClaimPaneFindOverride(getSelectedText);
  var ref = React.useRef(false),
    ref2 = React.useRef(false),
    ref3 = React.useRef(null),
    ref4 = React.useRef(null),
    ref5 = React.useRef(false),
    ref6 = React.useRef(0),
    ref7 = React.useRef({
      count: 0,
      matches: [],
    }),
    ref8 = React.useRef(false),
    [retryCount, setRetryCount] = React.useState(0),
    resetFindState = React.useCallback((current = null) => {
      if (current === null) {
        ref.current = false;
        ref7.current = {
          count: 0,
          matches: [],
        };
      }
      ref3.current = current;
      ref4.current = null;
      ref5.current = false;
      ref6.current = 0;
      ref8.current = false;
    }, []),
    clearFindSession = React.useCallback(
      (controller, hideFindBar) => {
        resetFindState(null);
        controller?.stop("clearSelection");
        latestRef43.current?.([], 0);
        if (hideFindBar) {
          latestRef44.current?.(false);
        }
      },
      [resetFindState, latestRef44, latestRef43]
    );
  React.useEffect(() => {
    if (findController) {
      var unsubscribe = findController.onResult((current) => {
          if (current.requestId === ref4.current) {
            var count = Math.max(0, Math.min(current.matches, latestRef46.current));
            current = count > 0 ? Math.max(0, current.activeMatchOrdinal - 1) % count : 0;
            var hadResult = ref5.current;
            ref5.current = true;
            ref6.current = current;
            if (!(hadResult && count === countRef.current && current === currentRef.current)) {
              countRef.current = count;
              currentRef.current = current;
              if (ref7.current.count !== count) {
                ref7.current = {
                  count: count,
                  matches: createFindMatchRanges(count),
                };
              }
              latestRef43.current?.(ref7.current.matches, current);
            }
          }
        }),
        handleDidNavigate = (event) => {
          if (!("isMainFrame" in event && event.isMainFrame === false)) {
            if ((event = ref.current || latestRef45.current) || ref3.current !== null) {
              clearFindSession(findController, event);
            }
          }
        };
      webview?.addEventListener("did-navigate", handleDidNavigate);
      var handleDomReady = () => {
        if (ref8.current) {
          ref8.current = false;
          setRetryCount((prev) => prev + 1);
        }
      };
      webview?.addEventListener("dom-ready", handleDomReady);
      return () => {
        webview?.removeEventListener("did-navigate", handleDidNavigate);
        webview?.removeEventListener("dom-ready", handleDomReady);
        unsubscribe();
        var shouldHideFindBar = ref.current || latestRef45.current;
        if (ref.current || ref3.current !== null) {
          ref2.current = true;
          clearFindSession(findController, shouldHideFindBar);
        }
      };
    }
  }, [
    clearFindSession,
    currentRef,
    findController,
    latestRef45,
    latestRef46,
    latestRef43,
    countRef,
    webview,
  ]);
  React.useEffect(() => {
    var current = ref2.current;
    ref2.current = false;
    if (hasFindContext)
      if (isAgentControlling) {
        if (ref.current || ref3.current !== null || isFindBarVisible)
          clearFindSession(findController, isFindBarVisible);
      } else if (findController)
        if (!isFindBarVisible) {
          if (ref.current) {
            resetFindState(null);
            findController.stop("keepSelection");
            latestRef43.current?.([], 0);
            latestRef42.current();
          }
        } else if (!current) {
          ref.current = true;
          current = searchTerm.slice(0, 1e3);
          if (current.length === 0) {
            if (ref3.current !== "") {
              resetFindState("");
              findController.stop("clearSelection");
              latestRef43.current?.([], 0);
            }
          } else {
            var forward = `${matchCase ? "1" : "0"}:${current}`;
            if (ref3.current !== forward) {
              resetFindState(forward);
              ref6.current = currentMatchIndex;
              current = findController.find(current, {
                forward: true,
                findNext: true,
                matchCase: matchCase,
              });
              if (current < 0) {
                ref3.current = null;
                ref8.current = true;
              } else ref4.current = current;
            } else if (ref5.current && !(totalMatches <= 0)) {
              var steps =
                (((currentMatchIndex - ref6.current) % totalMatches) + totalMatches) % totalMatches;
              if (steps !== 0) {
                steps = (forward = steps <= totalMatches / 2) ? steps : totalMatches - steps;
                for (let X = 0; X < steps; X++)
                  ref4.current = findController.find(current, {
                    forward: forward,
                    findNext: false,
                    matchCase: matchCase,
                  });
                ref6.current = currentMatchIndex;
              }
            }
          }
        }
  }, [
    clearFindSession,
    currentMatchIndex,
    retryCount,
    findController,
    hasFindContext,
    isAgentControlling,
    isFindBarVisible,
    matchCase,
    latestRef42,
    resetFindState,
    searchTerm,
    latestRef43,
    totalMatches,
  ]);
}
export function canUseBrowserPane(browserAuxPane, featureManager) {
  return !!browserAuxPane && !!featureManager.get("customSidePanels")?.has("browser");
}
export function useCanUseBrowserPane(cascadeId) {
  cascadeId = useBrowserAuxPane(cascadeId);
  return canUseBrowserPane(cascadeId, useFeatureManager());
}
function normalizeTypedUrlKey(url, isKnownShortlinkHost) {
  return (url = url ? parseTypedUrl(url, isKnownShortlinkHost) : undefined)
    ? stripNonRouteHash(url)
    : undefined;
}
function findMatchingBrowserTab(
  tabs,
  initialUrl,
  preferredTabId,
  agentManaged,
  isKnownShortlinkHost
) {
  var targetUrlKey = normalizeTypedUrlKey(initialUrl, isKnownShortlinkHost);
  if (targetUrlKey) {
    var matchesTab = (item, isAgentManaged) => {
      if (item.content.type !== "customView" || item.content.customView.customPaneKey !== "browser")
        return false;
      item = parseCustomViewInputs(item.content.customView.serializedInputs);
      return isAgentManaged !== undefined && !!item.agentTabId !== isAgentManaged
        ? false
        : [item.initialUrl, item.entryUrl].some(
            (item) => normalizeTypedUrlKey(item, isKnownShortlinkHost) === targetUrlKey
          );
    };
    return preferredTabId &&
      (initialUrl = tabs.find((item) => {
        if (!matchesTab(item, agentManaged)) return false;
        var customViewInputs = parseCustomViewInputs(
          item.content.type === "customView" ? item.content.customView.serializedInputs : undefined
        );
        return item.id === preferredTabId || customViewInputs.tabId === preferredTabId;
      }))
      ? initialUrl
      : tabs.find((item) => matchesTab(item, !!agentManaged));
  }
}
function extractGoogleAuthRedirectUri(url) {
  var redirectUri = url.searchParams.get("redirect_uri");
  if (redirectUri) return redirectUri;
  redirectUri = url.searchParams.get("continue");
  if (!redirectUri) return null;
  try {
    let continueUrl = new URL(redirectUri, url);
    if (
      (continueUrl.protocol === "https:" || continueUrl.protocol === "http:") &&
      continueUrl.hostname.toLowerCase() === "accounts.google.com" &&
      GOOGLE_OAUTH_PATH_REGEX.test(continueUrl.pathname)
    )
      return continueUrl.searchParams.get("redirect_uri");
  } catch {}
  return null;
}
function isAllowedOAuthRedirectUri(redirectUri, externalCallbackUrls) {
  redirectUri = redirectUri.trim();
  if (!redirectUri) return false;
  if (OAUTH_OOB_REDIRECT_URIS.has(redirectUri.toLowerCase())) return true;
  var scheme = URL_SCHEME_REGEX2.exec(redirectUri);
  if (!scheme) return false;
  scheme = scheme[1].toLowerCase();
  if (!STANDARD_BROWSER_URI_SCHEMES.has(scheme)) return true;
  if (scheme !== "http" && scheme !== "https") return false;
  try {
    var parsedUrl = new URL(redirectUri);
    let hostname = parsedUrl.hostname
      .trim()
      .replace(/^\[|\]$/g, "")
      .replace(/\.+$/, "")
      .toLowerCase();
    var isAllowed;
    if (
      !(isAllowed = !!(
        hostname === "localhost" ||
        hostname.endsWith(".localhost") ||
        hostname === "::1" ||
        hostname === "::" ||
        hostname === "0:0:0:0:0:0:0:1" ||
        hostname === "0:0:0:0:0:0:0:0" ||
        /^(?:::ffff:)?(?:127|0)\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(hostname) ||
        /^::ffff:7f[0-9a-f]{2}:[0-9a-f]{1,4}$/.test(hostname)
      ))
    )
      a: {
        if (externalCallbackUrls) {
          var normalizedPath = parsedUrl.pathname.replace(/\/+$/, "");
          for (let callbackUrl of externalCallbackUrls)
            try {
              let parsedCallbackUrl = new URL(callbackUrl);
              if (
                parsedUrl.origin === parsedCallbackUrl.origin &&
                normalizedPath === parsedCallbackUrl.pathname.replace(/\/+$/, "")
              ) {
                isAllowed = true;
                break a;
              }
            } catch {}
        }
        isAllowed = false;
      }
    return isAllowed;
  } catch {
    return false;
  }
}
export function isGoogleAuthUrl(url, options) {
  try {
    let parsedUrl = new URL(url);
    if (
      (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") ||
      parsedUrl.hostname.toLowerCase() !== "accounts.google.com" ||
      !GOOGLE_OAUTH_PATH_REGEX.test(parsedUrl.pathname)
    )
      return false;
    if (!options?.fromBrowserGuest) return true;
    let redirectUri = extractGoogleAuthRedirectUri(parsedUrl);
    return (
      redirectUri !== null && isAllowedOAuthRedirectUri(redirectUri, options.externalCallbackUrls)
    );
  } catch {
    return false;
  }
}
export function getSideQuestionConfig(auxPaneRedesignEnabled, asAForkEnabled = true) {
  asAForkEnabled =
    asAForkEnabled && (auxPaneRedesignEnabled.get("sideQuestionRework")?.enabled ?? false);
  auxPaneRedesignEnabled = auxPaneRedesignEnabled.get("auxPaneComponent")?.redesignEnabled ?? false;
  asAForkEnabled = asAForkEnabled && auxPaneRedesignEnabled;
  return {
    asAForkEnabled: asAForkEnabled,
    auxPaneRedesignEnabled: auxPaneRedesignEnabled,
    delegatedToAuxPaneTab: asAForkEnabled,
  };
}
export function useSideQuestionConfig(fork) {
  ({ fork: fork } = useConversationCapabilities(fork));
  return getSideQuestionConfig(useFeatureManager(), fork);
}
export function isSideQuestionViewEnabled(featureManager, b) {
  return (
    b.sideQuestion &&
    getSideQuestionConfig(featureManager, b.fork).delegatedToAuxPaneTab &&
    !!featureManager.get("sideQuestionFeature")
  );
}
export function useIsSideQuestionViewEnabled(cascadeId) {
  return isSideQuestionViewEnabled(useFeatureManager(), useConversationCapabilities(cascadeId));
}
export function useSideQuestionState(a) {
  return useSelector((state) =>
    a ? (state.sideQuestion?.states[a] ?? DEFAULT_SIDE_QUESTION_STATE) : DEFAULT_SIDE_QUESTION_STATE
  );
}
export function getAuxPaneTabCapabilities(current) {
  return {
    reviewChanges: current.get("reviewTab")?.isEnabled ?? true,
    subagentView: !(current.get("conversationView")?.hideSubagents ?? false),
    sideQuestionView: getSideQuestionConfig(current).delegatedToAuxPaneTab,
    browser: !!(current.get("browserAuxPane") ?? true),
    agentsLive: current.get("customSidePanels")?.has("agentsLive"),
  };
}
export function useAuxPaneFeatureFlags() {
  var {
    reviewChanges: reviewChanges,
    subagentView: subagentView,
    sideQuestionView: sideQuestionView,
    browser: browser,
    agentsLive: agentsLive,
  } = getAuxPaneTabCapabilities(useFeatureManager());
  return React.useMemo(
    () => ({
      reviewChanges: reviewChanges,
      subagentView: subagentView,
      sideQuestionView: sideQuestionView,
      browser: browser,
      agentsLive: agentsLive,
    }),
    [reviewChanges, subagentView, sideQuestionView, browser, agentsLive]
  );
}
export function useResolvedPanelScope(cascadeId, fallbackProjectId) {
  var context = React.useContext(PanelScopeContext),
    projectId = cascadeId ? undefined : fallbackProjectId;
  fallbackProjectId = React.useMemo(
    () =>
      cascadeId || projectId
        ? createPanelScope({
            cascadeId: cascadeId,
            projectId: projectId,
          })
        : undefined,
    [cascadeId, projectId]
  );
  return context ?? fallbackProjectId;
}
export function isSamePanelScope(panelScope, otherPanelScope) {
  if (!otherPanelScope || panelScope.kind !== otherPanelScope.kind) return false;
  switch (panelScope.kind) {
    case "cascadeId":
      return (
        otherPanelScope.kind === "cascadeId" && panelScope.cascadeId === otherPanelScope.cascadeId
      );
    case "newConversation":
      return (
        otherPanelScope.kind === "newConversation" &&
        panelScope.projectId === otherPanelScope.projectId
      );
    case "customView":
      return otherPanelScope.kind === "customView" && panelScope.viewId === otherPanelScope.viewId;
    default:
      return true;
  }
}
function isSamePageFragmentUrl(fragmentUrl, typedUrl, isKnownShortlinkHost) {
  if (!typedUrl) return false;
  typedUrl = parseTypedUrl(typedUrl, isKnownShortlinkHost);
  if (!typedUrl) return false;
  try {
    let parsedFragmentUrl = new URL(fragmentUrl);
    if (!parsedFragmentUrl.hash || stripNonRouteHash(fragmentUrl) === parsedFragmentUrl.toString())
      return false;
    let parsedTypedUrl = new URL(typedUrl);
    return (
      parsedFragmentUrl.origin === parsedTypedUrl.origin &&
      parsedFragmentUrl.pathname === parsedTypedUrl.pathname &&
      parsedFragmentUrl.search === parsedTypedUrl.search
    );
  } catch {
    return false;
  }
}
export function getPanelScopeKey2(panelScope) {
  if (panelScope)
    switch (panelScope.kind) {
      case "home":
        return "home";
      case "cascadeId":
        return panelScope.cascadeId;
      case "newConversation":
        return `new:${panelScope.projectId}`;
      case "customView":
        return `view:${panelScope.viewId}`;
    }
}
function useWebviewComments({
  webview: webview,
  panelScope: panelScope,
  tabId: tabId,
  committedUrl: committedUrl,
  pageTitle: pageTitle,
  faviconDataUrl: faviconDataUrl2,
  onSelectionChord: onSelectionChord,
  onOpenNewTab: onOpenNewTab,
  onForceContextMenu: onForceContextMenu,
  canInspect: canInspect,
  enableElementScreenshot: enableElementScreenshot,
  onElementPicked: onElementPicked,
  onActivateDraft: onActivateDraft,
  enableFindChord: enableFindChord,
}) {
  var dispatch = useDispatch(),
    store = useStore(),
    [draftAnchor, setDraftAnchor] = React.useState(null),
    cascadeId = getPanelScopeKey2(panelScope),
    artifactSourceUri = React.useMemo(() => stripNonRouteHash(committedUrl), [committedUrl]),
    normalizedArtifactUri = React.useMemo(
      () => (artifactSourceUri ? normalizeUriOrFallback(artifactSourceUri) : ""),
      [artifactSourceUri]
    ),
    selector = useSelector((state) =>
      normalizedArtifactUri ? state.comments.artifacts[normalizedArtifactUri]?.comments : undefined
    ),
    activeCommentTarget = useSelector((state) => state.comments.activeCommentTarget),
    latestRef4 = useLatestRef4(activeCommentTarget),
    undefinedRef3 = React.useRef(undefined),
    undefinedRef = React.useRef(undefined),
    undefinedRef2 = React.useRef(undefined),
    cascadeComments = React.useMemo(
      () => (selector && cascadeId ? selector.filter((item) => item.cascadeId === cascadeId) : []),
      [selector, cascadeId]
    ),
    { submittedAnchors: submittedAnchors, rawPendingCommentsList: rawPendingCommentsList } =
      React.useMemo(() => {
        var submittedAnchors = [],
          rawPendingCommentsList = [];
        for (let commentEntry of cascadeComments) {
          var anchor =
            commentEntry.artifactSelection.selection.case === "textSelection"
              ? commentEntry.artifactSelection.selection.value
              : undefined;
          let locator = commentEntry.initialPositioning.locator?.trim(),
            isElementSelection = !(!commentEntry.initialPositioning.isElementSelection && !locator);
          anchor = {
            id: commentEntry.id,
            text: isElementSelection
              ? (commentEntry.initialPositioning.textSelection ?? "")
              : (anchor?.content ?? commentEntry.initialPositioning.textSelection ?? ""),
            beforeText: anchor?.beforeText ?? commentEntry.initialPositioning.beforeText ?? "",
            afterText: anchor?.afterText ?? commentEntry.initialPositioning.afterText ?? "",
          };
          if (locator) {
            anchor.locator = locator;
          }
          if (isElementSelection) {
            anchor.isElementSelection = true;
          }
          submittedAnchors.push(anchor);
          rawPendingCommentsList.push({
            id: commentEntry.id,
            comment: commentEntry.comment,
            initialPositioning: commentEntry.initialPositioning,
          });
        }
        return {
          submittedAnchors: submittedAnchors,
          rawPendingCommentsList: rawPendingCommentsList,
        };
      }, [cascadeComments]),
    pendingComments = useJsonStableMemo(rawPendingCommentsList);
  panelScope = React.useMemo(
    () => (draftAnchor ? [...submittedAnchors, draftAnchor] : submittedAnchors),
    [submittedAnchors, draftAnchor]
  );
  var {
      selection: selection,
      getLatestSelection: getLatestSelection,
      isUnreachableFrameFocused: isUnreachableFrameFocused,
      clearSelection: clearSelection,
      anchorRects: anchorRects,
      scrollToCommentAnchor: scrollToCommentAnchor,
      isInspectMode: isInspectMode,
      toggleInspectMode: toggleInspectMode,
      exitInspectMode: exitInspectMode,
    } = useWebviewSelectionAndInspect({
      webview: webview,
      onChord: onSelectionChord,
      onOpenNewTab: onOpenNewTab,
      onForceContextMenu: onForceContextMenu,
      commentAnchors: panelScope,
      anchorsPageUrl: artifactSourceUri,
      canInspect: !!(cascadeId && (canInspect ?? true)),
      enableElementScreenshot: enableElementScreenshot,
      onElementPicked: onElementPicked,
      onActivateDraft: onActivateDraft,
      enableFindChord: enableFindChord,
    }),
    latestRef42 = useLatestRef4(anchorRects);
  React.useEffect(() => {
    if (artifactSourceUri) {
      var pageTitle2 = pageTitle || undefined;
      let webpageCacheKey = getWebpageCacheKey(artifactSourceUri);
      if (webpageCacheKey) {
        var cachedMetadata = map7.get(webpageCacheKey.key);
        pageTitle2 = pageTitle2?.trim() || cachedMetadata?.pageTitle;
        var faviconDataUrl = isValidFaviconSrc(faviconDataUrl2) ? faviconDataUrl2 : undefined,
          metadataUpdated = false;
        if (faviconDataUrl) {
          if (!map8.has(webpageCacheKey.host) && map8.size >= 200) {
            var cacheKey = map8.keys().next().value;
            if (cacheKey !== undefined) {
              map8.delete(cacheKey);
            }
          }
          if (map8.get(webpageCacheKey.host) !== faviconDataUrl) {
            map8.set(webpageCacheKey.host, faviconDataUrl);
            for (let [key, value] of map7.entries()) {
              cacheKey = key;
              let cachedEntry = value;
              if (!(map6.get(cacheKey) !== webpageCacheKey.host || cachedEntry.faviconDataUrl)) {
                map7.set(cacheKey, {
                  ...cachedEntry,
                  faviconDataUrl: faviconDataUrl,
                });
                metadataUpdated = true;
              }
            }
          }
        }
        faviconDataUrl =
          faviconDataUrl ?? cachedMetadata?.faviconDataUrl ?? map8.get(webpageCacheKey.host);
        if (!(
          (!pageTitle2 && !faviconDataUrl) ||
          (cachedMetadata &&
            cachedMetadata.pageTitle === pageTitle2 &&
            cachedMetadata.faviconDataUrl === faviconDataUrl)
        )) {
          if (!cachedMetadata && map7.size >= 200) {
            cachedMetadata = map7.keys().next().value;
            if (cachedMetadata !== undefined) {
              map7.delete(cachedMetadata);
              map6.delete(cachedMetadata);
            }
          }
          map7.set(webpageCacheKey.key, {
            pageTitle: pageTitle2,
            faviconDataUrl: faviconDataUrl,
          });
          map6.set(webpageCacheKey.key, webpageCacheKey.host);
          metadataUpdated = true;
        }
        if (metadataUpdated) for (let listener of webpageMetadataListeners) listener();
      }
    }
  }, [artifactSourceUri, pageTitle, faviconDataUrl2]);
  React.useEffect(() => {
    var id = activeCommentTarget?.id;
    if (id) {
      var current = `${id}:${activeCommentTarget.timestamp ?? 0}`;
      if (undefinedRef3.current !== current) {
        if (undefinedRef2.current === id) {
          undefinedRef3.current = current;
          undefinedRef2.current = undefined;
        } else {
          if (isInspectMode && pendingComments.some((item) => item.id === id)) {
            exitInspectMode();
          } else {
            if (
              pendingComments.some((item) => item.id === id) &&
              (anchorRects[id]?.length ?? 0) > 0
            ) {
              undefinedRef3.current = current;
              undefinedRef.current = undefined;
              scrollToCommentAnchor(id);
              dispatch(setActiveCommentTarget(undefined));
            }
          }
        }
      }
    } else {
      undefinedRef3.current = undefined;
      undefinedRef.current = undefined;
      undefinedRef2.current = undefined;
    }
  }, [
    activeCommentTarget,
    anchorRects,
    dispatch,
    exitInspectMode,
    isInspectMode,
    pendingComments,
    scrollToCommentAnchor,
  ]);
  React.useEffect(
    () => () => {
      var activeCommentTarget = store.getState().comments.activeCommentTarget;
      if (
        activeCommentTarget?.id &&
        undefinedRef.current === `${activeCommentTarget.id}:${activeCommentTarget.timestamp ?? 0}`
      ) {
        undefinedRef.current = undefined;
        dispatch(setActiveCommentTarget(undefined));
      }
    },
    [artifactSourceUri, cascadeId, dispatch, store]
  );
  webview = React.useCallback(
    (selectionData, comment, id) => {
      if (artifactSourceUri && cascadeId) {
        id = id ?? crypto.randomUUID();
        var { locator: locator, ...restPositioning } = selectionData,
          locator2 = locator?.trim(),
          content = locator2
            ? formatElementSelectionText(locator2, selectionData.textSelection)
            : selectionData.textSelection,
          initialPositioning = {
            ...restPositioning,
            startLine: 0,
            endLine: 0,
          };
        if (locator2) {
          initialPositioning.locator = locator2;
          initialPositioning.isElementSelection = selectionData.isElementSelection ?? true;
        }
        cacheCommentTabId(id, artifactSourceUri, tabId);
        dispatch(
          updateArtifactComments({
            type: "deltaComments",
            artifactSourceUri: artifactSourceUri,
            toAdd: [
              {
                id: id,
                cascadeId: cascadeId,
                ari: createArtifactRef(artifactSourceUri),
                artifactSelection: create(codeiumCommonPb.ArtifactSelectionSchema, {
                  selection: {
                    case: "textSelection",
                    value: create(codeiumCommonPb.TextSelectionSchema, {
                      startLine: 0,
                      endLine: 0,
                      content: content,
                      beforeText: selectionData.beforeText,
                      afterText: selectionData.afterText,
                    }),
                  },
                }),
                comment: comment,
                pageTitle: pageTitle || undefined,
                initialPositioning: initialPositioning,
              },
            ],
          })
        );
      }
    },
    [artifactSourceUri, cascadeId, dispatch, pageTitle, tabId]
  );
  onSelectionChord = React.useCallback(
    (commentId, comment) => {
      if (artifactSourceUri) {
        var existingComment = cascadeComments.find((item) => item.id === commentId);
        if (existingComment) {
          cacheCommentTabId(commentId, artifactSourceUri, tabId);
          dispatch(
            updateArtifactComments({
              type: "deltaComments",
              artifactSourceUri: artifactSourceUri,
              toAdd: [
                {
                  ...existingComment,
                  comment: comment,
                },
              ],
            })
          );
        }
      }
    },
    [cascadeComments, artifactSourceUri, dispatch, tabId]
  );
  var handleActiveCommentTargetDismissed = React.useCallback(() => {
    var target = latestRef4.current;
    if (target?.id) {
      undefinedRef3.current = `${target.id}:${target.timestamp ?? 0}`;
      undefinedRef.current = undefined;
      dispatch(setActiveCommentTarget(undefined));
    }
  }, [latestRef4, dispatch]);
  onOpenNewTab = React.useCallback(
    (commentId) => {
      if (artifactSourceUri) {
        if (latestRef4.current?.id === commentId) {
          handleActiveCommentTargetDismissed();
        }
        dispatch(
          updateArtifactComments({
            type: "deltaComments",
            artifactSourceUri: artifactSourceUri,
            toRemoveIds: [commentId],
          })
        );
      }
    },
    [latestRef4, artifactSourceUri, dispatch, handleActiveCommentTargetDismissed]
  );
  onForceContextMenu = React.useCallback(() => {
    var target = latestRef4.current,
      id = target?.id;
    if (
      id &&
      pendingComments.some((item) => item.id === id) &&
      (latestRef42.current[id]?.length ?? 0) === 0
    ) {
      undefinedRef.current = `${id}:${target?.timestamp ?? 0}`;
    } else {
      undefinedRef.current = undefined;
      dispatch(setActiveCommentTarget(undefined));
    }
  }, [latestRef4, latestRef42, dispatch, pendingComments]);
  canInspect = React.useCallback(
    (id) => {
      undefinedRef2.current = id;
      dispatch(
        setActiveCommentTarget({
          id: id,
          mode: "edit",
        })
      );
    },
    [dispatch]
  );
  return {
    commentPageUrl: artifactSourceUri,
    selection: selection,
    getLatestSelection: getLatestSelection,
    isUnreachableFrameFocused: isUnreachableFrameFocused,
    clearSelection: clearSelection,
    anchorRects: anchorRects,
    pendingComments: pendingComments,
    activeCommentTarget: activeCommentTarget,
    submitComment: webview,
    editComment: onSelectionChord,
    removeComment: onOpenNewTab,
    handleActiveCommentTargetFocused: onForceContextMenu,
    handleActiveCommentTargetDismissed: handleActiveCommentTargetDismissed,
    handleActivateComment: canInspect,
    setDraftAnchor: setDraftAnchor,
    scrollToCommentAnchor: scrollToCommentAnchor,
    isInspectMode: isInspectMode,
    toggleInspectMode: toggleInspectMode,
    exitInspectMode: exitInspectMode,
  };
}
async function createMediaFromFile(file, mimeType) {
  let hasFilePath = !!getFilePath(file),
    media = create(codeiumCommonPb.MediaSchema, {
      mimeType: mimeType,
      description: file.name,
      displayName: sanitizeAttachmentFilename(file.name, mimeType),
      payload: {
        case: "inlineData",
        value: hasFilePath ? new Uint8Array() : new Uint8Array(await file.arrayBuffer()),
      },
    });
  if (hasFilePath) {
    mediaFileMap.set(media, file);
  }
  return media;
}
function isValidWebviewUrl(currentUrl) {
  return !!currentUrl && currentUrl !== "about:blank" && !currentUrl.startsWith("chrome-error://");
}
function getMaxMediaAttachments() {
  try {
    {
      let experiment = getMendelExperimentProvider().experiments["max-media-attachments"];
      var rawValue =
        experiment && !experiment.disabled && experiment.payload?.case === "string"
          ? experiment.payload.value
          : undefined;
    }
    let trimmedValue = rawValue?.trim(),
      parsedCount = trimmedValue ? Number(trimmedValue) : NaN;
    return Number.isInteger(parsedCount) && parsedCount > 0 ? parsedCount : 5;
  } catch {
    return 5;
  }
}
function canRefocusAgentInput(activeInputBox2) {
  var activeElement = document.activeElement;
  return !(
    activeElement?.closest(
      '.no-focus-agent-input,[role="menu"],[role="listbox"],[role="dialog"],[data-select-popup],[data-testid="builtin-browser-webview-pool"]'
    ) ||
    activeElement?.tagName?.toLowerCase() === "webview" ||
    (activeElement instanceof HTMLElement &&
      (activeElement instanceof HTMLInputElement ||
        activeElement instanceof HTMLTextAreaElement ||
        activeElement.isContentEditable) &&
      !activeInputBox2.lexicalRef.current?.getRootElement?.()?.contains(activeElement))
  );
}
function useWebviewScreenshotCapture({
  webview: webview,
  activeWebviewRef: activeWebviewRef,
  currentUrl: currentUrl,
  loading: loading,
  loadError: loadError,
  hasLoadErrorRef: hasLoadErrorRef,
}) {
  var { getActiveInputBox: getActiveInputBox, isNoop: isNoop } =
      React.useContext(InputRegistryContext),
    recordError = useRecordError(),
    [isCapturing, setIsCapturing] = React.useState(false),
    ref = React.useRef(false),
    ref2 = React.useRef(0),
    invalidateInFlightCapture = React.useCallback(() => {
      ref2.current += 1;
      ref.current = false;
      setIsCapturing(false);
    }, []),
    captureScreenshot = React.useCallback(async () => {
      let activeWebview = activeWebviewRef.current;
      if (
        activeWebview &&
        typeof activeWebview.capturePage === "function" &&
        !ref.current &&
        !loading &&
        !hasLoadErrorRef.current &&
        isValidWebviewUrl(currentUrl)
      ) {
        var maxMediaAttachments = getMaxMediaAttachments(),
          activeInputBox = getActiveInputBox();
        if (activeInputBox)
          if (activeInputBox.getMediaAttachments().length >= maxMediaAttachments)
            activeInputBox.showUploadError?.("Maximum number of attachments reached");
          else {
            var captureId = ref2.current;
            ref.current = true;
            setIsCapturing(true);
            var timeoutId,
              isCaptureValid = () =>
                activeWebviewRef.current === activeWebview &&
                ref2.current === captureId &&
                !hasLoadErrorRef.current;
            try {
              let capturedImage = await Promise.race([
                  Promise.resolve(activeWebview.capturePage()),
                  new Promise((resolve, reject) => {
                    timeoutId = setTimeout(() => {
                      reject(Error("capturePage timed out after 3000ms"));
                    }, 3e3);
                  }),
                ]),
                dataUrl =
                  capturedImage && capturedImage.isEmpty?.() !== true
                    ? capturedImage.toDataURL()
                    : "";
              if (!dataUrl.startsWith("data:image/"))
                throw Error("capturePage produced empty image data");
              if (isCaptureValid()) {
                var [{ inlineData: inlineData, mimeType: mimeType }, { inlineData: thumbnail }] =
                    await Promise.all([
                      compressImageToInlineData(dataUrl, "image/png", 1048576, 1024),
                      compressImageToInlineData(dataUrl, "image/png", 10240, 320),
                    ]),
                  activeInputBox2 = getActiveInputBox();
                if (isCaptureValid() && activeInputBox2 && activeInputBox2 === activeInputBox)
                  if (activeInputBox2.getMediaAttachments().length >= maxMediaAttachments)
                    activeInputBox2.showUploadError?.("Maximum number of attachments reached");
                  else {
                    var media = create(codeiumCommonPb.MediaSchema, {
                      mimeType: mimeType,
                      description: "screenshot.png",
                      payload: {
                        case: "inlineData",
                        value: inlineData,
                      },
                      thumbnail: thumbnail,
                    });
                    activeInputBox2.showUploadError?.("");
                    activeInputBox2.setMediaAttachments((prevAttachments) => [
                      ...prevAttachments,
                      media,
                    ]);
                    if (canRefocusAgentInput(activeInputBox2) && document.hasFocus()) {
                      activeInputBox2?.lexicalRef.current?.focus();
                    }
                  }
              }
            } catch (error) {
              undefined;
              if (isCaptureValid()) {
                recordError(uiErrorIds.BUILTIN_BROWSER_SCREENSHOT_CAPTURE_FAILED, error);
                if (getActiveInputBox() === activeInputBox) {
                  activeInputBox.showUploadError?.("Failed to capture screenshot");
                }
              }
            } finally {
              if (timeoutId !== undefined) {
                clearTimeout(timeoutId);
              }
              if (activeWebviewRef.current === activeWebview && ref2.current === captureId) {
                ref.current = false;
                setIsCapturing(false);
              }
            }
          }
      }
    }, [activeWebviewRef, currentUrl, getActiveInputBox, hasLoadErrorRef, loading, recordError]),
    onCaptureScreenshot = React.useCallback(() => {
      captureScreenshot();
    }, [captureScreenshot]);
  webview = !(
    !webview ||
    typeof webview.capturePage !== "function" ||
    !isValidWebviewUrl(currentUrl) ||
    loading ||
    loadError ||
    isCapturing ||
    isNoop
  );
  return {
    onCaptureScreenshot: onCaptureScreenshot,
    canCaptureScreenshot: webview,
    invalidateInFlightCapture: invalidateInFlightCapture,
  };
}
function tryGetWebContentsId(guest) {
  try {
    let webContentsId = guest.getWebContentsId?.();
    return typeof webContentsId === "number" && webContentsId > 0 ? webContentsId : undefined;
  } catch {}
}
function useWebviewSecurityState(guest, subscribeWebviewSecurityState) {
  var [securityEntry, setSecurityEntry] = React.useState();
  React.useEffect(() => {
    if (guest && subscribeWebviewSecurityState) {
      var disposed = false,
        subscription,
        syncSubscription = () => {
          if (!disposed && guest.isWebContentsReady?.() !== false) {
            var id = tryGetWebContentsId(guest);
            if (id !== undefined && id !== subscription?.id) {
              subscription?.unsubscribe();
              var cachedState = webviewSecurityStateCache.get(guest),
                hasStaleCache = cachedState !== undefined && cachedState.webContentsId !== id;
              if (hasStaleCache) {
                webviewSecurityStateCache.delete(guest);
              }
              setSecurityEntry((prev) =>
                prev && prev.guest === guest && prev.state?.webContentsId === id
                  ? prev
                  : hasStaleCache
                    ? {
                        guest: guest,
                        state: undefined,
                      }
                    : undefined
              );
              subscription = {
                id: id,
                unsubscribe: () => {},
              };
              subscription.unsubscribe = subscribeWebviewSecurityState(id, (state) => {
                if (!(disposed || subscription?.id !== id || state.webContentsId !== id)) {
                  webviewSecurityStateCache.set(guest, state);
                  setSecurityEntry({
                    guest: guest,
                    state: state,
                  });
                }
              });
            }
          }
        };
      syncSubscription();
      if (guest.isWebContentsReady?.() === false) {
        guest.whenWebContentsReady?.().then(syncSubscription, syncSubscription);
      }
      guest.addEventListener("did-attach", syncSubscription);
      guest.addEventListener("dom-ready", syncSubscription);
      return () => {
        disposed = true;
        guest.removeEventListener("did-attach", syncSubscription);
        guest.removeEventListener("dom-ready", syncSubscription);
        subscription?.unsubscribe();
      };
    }
  }, [guest, subscribeWebviewSecurityState]);
  if (guest && subscribeWebviewSecurityState !== undefined) {
    if (securityEntry?.guest === guest) return securityEntry.state;
    if (guest.isWebContentsReady?.() !== false) {
      var cachedState = webviewSecurityStateCache.get(guest);
      if (cachedState) {
        a: {
          try {
            var currentUrl = guest.getURL?.();
            break a;
          } catch {}
          currentUrl = undefined;
        }
        if (
          cachedState.webContentsId === tryGetWebContentsId(guest) &&
          currentUrl !== undefined &&
          isSameUrlOriginKey(cachedState.url, currentUrl)
        )
          return cachedState;
        webviewSecurityStateCache.delete(guest);
      }
    }
  }
}
export function isWebviewBrowserSubagentEnabled(flags) {
  var browserAuxPane = flags.get("browserAuxPane");
  return !(
    flags.get("browserSubagentWebview") !== true ||
    !browserAuxPane ||
    browserAuxPane.engine !== "webview"
  );
}
export function isWebviewWebmcpEnabled(flags, b) {
  if (!b || !isWebviewBrowserSubagentEnabled(flags)) return false;
  flags = flags.get("browserSubagentWebviewScript");
  return flags?.enabled === true && flags?.webmcpEnabled === true;
}
export function openOrFocusFindBar(value, searchTerm) {
  if (value) {
    if (searchTerm) {
      value.setSearchTerm(searchTerm);
    }
    if (value.isFindBarVisible) {
      value.triggerFindFocus();
    } else {
      value.setIsFindBarVisible(true);
    }
  }
}
function normalizeParentConversationId(parentConversationId, conversationId) {
  return (parentConversationId =
    typeof parentConversationId === "string" ? parentConversationId.trim() : "") &&
    parentConversationId !== "global" &&
    parentConversationId !== "home" &&
    parentConversationId !== conversationId
    ? parentConversationId
    : "";
}
export function getParentConversationId(state, conversationId) {
  conversationId = conversationId.trim();
  if (!state || !conversationId || conversationId === "global" || conversationId === "home")
    return "";
  var parentConversationId = normalizeParentConversationId(
    state.trajectorySummaries?.summaries?.[conversationId]?.trajectoryMetadata
      ?.parentConversationId,
    conversationId
  );
  if (
    parentConversationId ||
    (parentConversationId =
      (parentConversationId =
        (parentConversationId = state.conversation) && typeof parentConversationId === "object"
          ? Reflect.get(parentConversationId, conversationId)
          : undefined) && typeof parentConversationId === "object"
        ? normalizeParentConversationId(
            Reflect.get(parentConversationId, "parentConversationId"),
            conversationId
          )
        : "")
  )
    return parentConversationId;
  state = state.conversation?.convoState;
  return state?.type === "subagent" && (state.childConversationId || "").trim() === conversationId
    ? normalizeParentConversationId(state.parentConversationId, conversationId)
    : "";
}
export function resolveRootCascadeId(state, cascadeId) {
  if (!cascadeId || cascadeId === "global" || cascadeId === "home") return "global";
  if (!state) return cascadeId;
  for (var currentId = cascadeId, set = new Set(); currentId && !set.has(currentId);) {
    set.add(currentId);
    let parentConversationId = getParentConversationId(state, currentId);
    if (!parentConversationId) break;
    currentId = parentConversationId;
  }
  return currentId || cascadeId;
}
function isValidFaviconDataUrl(dataUrl) {
  return (
    typeof dataUrl === "string" &&
    dataUrl.startsWith("data:image/") &&
    dataUrl.length <= MAX_FAVICON_DATA_URL_LENGTH
  );
}
function isFrameUrlCommentable(frameURL, committedUrl) {
  frameURL = frameURL?.trim() ?? "";
  if (!frameURL) return true;
  committedUrl = committedUrl?.trim() ?? "";
  if (!committedUrl || committedUrl === "about:blank") return false;
  try {
    var parsedCommittedUrl = new URL(committedUrl);
    var parsedFrameUrl = new URL(frameURL);
  } catch {
    return false;
  }
  if (!/^https?:$/i.test(parsedCommittedUrl.protocol)) return false;
  if (
    parsedFrameUrl.protocol === "about:" &&
    (parsedFrameUrl.pathname === "blank" || parsedFrameUrl.pathname === "srcdoc")
  )
    return true;
  committedUrl = /^https?:$/i.test(parsedFrameUrl.protocol)
    ? frameURL
    : parsedFrameUrl.protocol === "blob:" && /^https?:\/\//i.test(parsedFrameUrl.origin)
      ? parsedFrameUrl.origin
      : "";
  return !(
    !committedUrl ||
    parsedFrameUrl.origin !== parsedCommittedUrl.origin ||
    isPaymentHostUrl(committedUrl) ||
    isProtectedOrPrivateUrl(committedUrl) ||
    isGoogleAuthUrl(committedUrl) ||
    isCaaAccessDeniedUrl(committedUrl)
  );
}
function stripWhitespaceAndZeroWidth(text) {
  return text.replace(/[\s\u200B-\u200D\u2060\uFEFF]+/g, "");
}
function stripProtocolAndTrailingSlash(url) {
  return url
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/\/+$/, "");
}
function isTitleMatchingUrl(title, current, normalizeUrl) {
  title = title.trim().toLowerCase();
  if (!title || !current) return false;
  var normalizedTitle = stripProtocolAndTrailingSlash(title);
  current = normalizeUrl ? [current, normalizeUrl(current)] : [current];
  for (let candidateUrl of current) {
    current = candidateUrl.trim().toLowerCase();
    if (title === current || normalizedTitle === stripProtocolAndTrailingSlash(current))
      return true;
  }
  return false;
}
export function getCachedWebviewFavicon(webview, url, fallback) {
  if (!webview || !url) return fallback;
  if (!webviewErrorStates.has(webview) || httpErrorWebviews.has(webview)) {
    var urlOrigin = toHttpOrigin(url);
    if (!urlOrigin) return fallback;
    var cachedFavicon = webviewFaviconCache.get(webview);
    if (!cachedFavicon) return fallback;
    url = toHttpOrigin(cachedFavicon.documentUrl);
    return url !== urlOrigin
      ? (((urlOrigin = getWebviewUrl2(webview)) && toHttpOrigin(urlOrigin) === url) ||
          webviewFaviconCache.delete(webview),
        fallback)
      : cachedFavicon.dataUrl;
  }
}
export function subscribeFaviconUpdates(listener) {
  faviconUpdateListeners.add(listener);
  return () => {
    faviconUpdateListeners.delete(listener);
  };
}
function normalizeUrlForCompare(url, unwrapUrl) {
  return stripNonRouteHash(unwrapUrl ? unwrapUrl(url) : url);
}
function sanitizeBrowserUrl(url, corpHost) {
  if (
    url &&
    (url = (corpHost ? corpHost.unwrapPenRedirectTarget(url) : url).trim()) &&
    url !== "about:blank" &&
    !url.startsWith("chrome-error://") &&
    !corpHost?.isAlreadyProxiedUrl(url)
  )
    return url;
}
function getWebviewUrl2(webview) {
  try {
    let url = webview.getURL?.();
    if (url && url !== "about:blank" && !url.startsWith("chrome-error://")) return url;
  } catch {}
}
function navigateWebviewToUrl(webview, src2, normalizeUrl) {
  var src = webview.src;
  webview.src = src2;
  if (src === src2 && typeof webview.loadURL === "function") {
    var currentUrl;
    try {
      if (typeof webview.getURL === "function") {
        currentUrl = webview.getURL();
      }
    } catch {
      return;
    }
    normalizeUrl = normalizeUrl ?? ((url) => url);
    if (
      currentUrl !== undefined &&
      currentUrl !== src2 &&
      normalizeUrl(currentUrl) !== normalizeUrl(src2)
    ) {
      Promise.resolve(webview.loadURL(src2)).catch(() => {});
    }
  }
}
function resolveFailedLoadUrl(webview, validatedURL) {
  return validatedURL
    ? validatedURL === "about:blank" || validatedURL.startsWith("chrome-error://")
      ? undefined
      : validatedURL
    : getWebviewUrl2(webview);
}
export function ensureFaviconUpdateListener(onWebviewFaviconUpdated, unwrapPenRedirectTarget) {
  if (onWebviewFaviconUpdated) {
    if (unwrapPenRedirectTarget) {
      webviewFaviconUnwrappers.set(onWebviewFaviconUpdated, unwrapPenRedirectTarget);
    }
    if (!registeredFaviconSubscribers.has(onWebviewFaviconUpdated)) {
      registeredFaviconSubscribers.add(onWebviewFaviconUpdated);
      onWebviewFaviconUpdated((dataUrl) => {
        var pooledWebviewById = findPooledWebviewById(getWebviewPool(), dataUrl.webContentsId);
        if (
          pooledWebviewById &&
          (!webviewErrorStates.has(pooledWebviewById.webview) ||
            httpErrorWebviews.has(pooledWebviewById.webview))
        ) {
          var documentUrl = getWebviewUrl2(pooledWebviewById.webview),
            g = webviewFaviconUnwrappers.get(onWebviewFaviconUpdated);
          if (
            dataUrl.documentUrl &&
            documentUrl &&
            normalizeUrlForCompare(dataUrl.documentUrl, g) ===
              normalizeUrlForCompare(documentUrl, g)
          ) {
            attachWebviewErrorListeners(pooledWebviewById.webview);
            g =
              (g = dataUrl.dataUrl) && (isValidFaviconDataUrl(g) || /^https?:\/\//i.test(g))
                ? g
                : undefined;
            dataUrl = g ?? (isAgyFaviconUrl(dataUrl.faviconUrl) ? dataUrl.faviconUrl : undefined);
            webviewFaviconCache.set(pooledWebviewById.webview, {
              documentUrl: documentUrl,
              dataUrl: dataUrl,
            });
            if ((g = webviewFaviconCallbacks.get(pooledWebviewById.webview)))
              g(dataUrl, documentUrl);
            else
              for (let listener of [...faviconUpdateListeners])
                listener(pooledWebviewById.key, documentUrl, dataUrl);
          }
        }
      });
    }
  }
}
function checkWebviewHasBodyContent(current4) {
  var execIsolatedWorldIpc = getExecIsolatedWorldIpc();
  if (execIsolatedWorldIpc && typeof current4.getWebContentsId === "function") {
    let webContentsId = 0;
    try {
      webContentsId = current4.getWebContentsId();
    } catch {
      webContentsId = 0;
    }
    if (typeof webContentsId === "number" && webContentsId > 0)
      return Promise.resolve(
        execIsolatedWorldIpc(
          webContentsId,
          9002,
          "(() => {\n  try {\n    if (location.href.startsWith('chrome-error://')) return '';\n    const check = () => {\n      const body = document.body;\n      if (!body) return false;\n      if ((body.innerText || '').trim().length > 0) return true;\n      return Boolean(\n        body.querySelector(\n          'img, svg, canvas, video, iframe, form, input, button, object, embed',\n        ),\n      );\n    };\n    if (check() || document.readyState !== 'loading') {\n      return check() ? '__AGY_HTTP_ERROR_HAS_BODY__' : '';\n    }\n    return new Promise((resolve) => {\n      document.addEventListener(\n        'DOMContentLoaded',\n        () => resolve(check() ? '__AGY_HTTP_ERROR_HAS_BODY__' : ''),\n        {once: true},\n      );\n    });\n  } catch {\n    return '';\n  }\n})()"
        )
      ).then((result) => (Array.isArray(result) && result.length === 1 ? result[0] : result));
  }
  if (typeof current4.executeJavaScriptInIsolatedWorld === "function")
    return Promise.resolve(
      current4.executeJavaScriptInIsolatedWorld(9002, [
        {
          code: "(() => {\n  try {\n    if (location.href.startsWith('chrome-error://')) return '';\n    const check = () => {\n      const body = document.body;\n      if (!body) return false;\n      if ((body.innerText || '').trim().length > 0) return true;\n      return Boolean(\n        body.querySelector(\n          'img, svg, canvas, video, iframe, form, input, button, object, embed',\n        ),\n      );\n    };\n    if (check() || document.readyState !== 'loading') {\n      return check() ? '__AGY_HTTP_ERROR_HAS_BODY__' : '';\n    }\n    return new Promise((resolve) => {\n      document.addEventListener(\n        'DOMContentLoaded',\n        () => resolve(check() ? '__AGY_HTTP_ERROR_HAS_BODY__' : ''),\n        {once: true},\n      );\n    });\n  } catch {\n    return '';\n  }\n})()",
        },
      ])
    ).then((result) => (Array.isArray(result) && result.length === 1 ? result[0] : result));
}
function attachWebviewErrorListeners(webview) {
  if (!weakSet9.has(webview)) {
    weakSet9.add(webview);
    webview.addEventListener("did-navigate", (event) => {
      if (event.isMainFrame !== false) {
        var url = event.url;
        if (
          typeof url === "string" &&
          url.length > 0 &&
          url !== "about:blank" &&
          !url.startsWith("chrome-error://")
        ) {
          var cachedFavicon = webviewFaviconCache.get(webview);
          if (cachedFavicon && toHttpOrigin(cachedFavicon.documentUrl) !== toHttpOrigin(url)) {
            webviewFaviconCache.delete(webview);
          }
          if (typeof event.httpResponseCode === "number" && event.httpResponseCode >= 400) {
            webviewErrorStates.set(webview, createWebviewHttpError(url, event.httpResponseCode));
            webviewHttpErrorUrls.set(webview, url);
          } else {
            webviewErrorStates.delete(webview);
            webviewHttpErrorUrls.delete(webview);
          }
        }
      }
    });
    webview.addEventListener("did-fail-load", (event) => {
      if (!(
        event.isMainFrame === false ||
        event.errorCode === -3 ||
        (event.errorCode === -379 &&
          webviewErrorStates.get(webview)?.code?.startsWith("HTTP ERROR "))
      )) {
        webviewErrorStates.set(
          webview,
          createWebviewLoadError(
            resolveFailedLoadUrl(webview, event.validatedURL),
            event.errorCode,
            event.errorDescription
          )
        );
      }
    });
  }
}
function tryGetUrlHostname(url) {
  if (url)
    try {
      return new URL(url).hostname || undefined;
    } catch {}
}
function createWebviewLoadError(url, code, hostname) {
  code = hostname || (code !== undefined ? `ERR_${code}` : undefined);
  var hostLabel = (hostname = tryGetUrlHostname(url)) ?? "This site",
    description = `Check if there is a typo in ${hostname ?? "the address"}, or open the page in your external browser.`;
  if (code?.includes("NAME_NOT_RESOLVED")) {
    description = `${hostLabel}\u2019s server IP address could not be found.`;
  } else {
    if (code?.includes("CONNECTION_REFUSED")) {
      description = `${hostLabel} refused to connect.`;
    } else {
      if (code?.includes("TIMED_OUT")) {
        description = `${hostLabel} took too long to respond.`;
      }
    }
  }
  return {
    title: "This site can\u2019t be reached",
    description: description,
    code: code,
    url: url,
    hostname: hostname,
  };
}
function createWebviewHttpError(url, httpResponseCode) {
  var hostname = tryGetUrlHostname(url),
    hostLabel = hostname ?? "The server";
  return {
    title: "This page isn\u2019t working",
    description:
      httpResponseCode === 404
        ? `${hostLabel} could not find the requested page.`
        : `${hostLabel} is currently unable to handle this request.`,
    code: `HTTP ERROR ${httpResponseCode}`,
    url: url,
    hostname: hostname,
  };
}
function subscribeWebviewPoolPruning(store) {
  if (!subscribedWebviewStores.has(store)) {
    subscribedWebviewStores.add(store);
    var state = store.getState?.(),
      sidePanel = state?.sidePanel,
      sidePanelV2 = state?.sidePanelV2,
      isPruneScheduled = false;
    store.subscribe(() => {
      var state = store.getState?.();
      if (
        !state ||
        (state.sidePanel === undefined && state.sidePanelV2 === undefined) ||
        state.sidePanel !== sidePanel ||
        state.sidePanelV2 !== sidePanelV2
      ) {
        sidePanel = state?.sidePanel;
        sidePanelV2 = state?.sidePanelV2;
        if (!isPruneScheduled) {
          isPruneScheduled = true;
          requestIdleCallback(
            () => {
              isPruneScheduled = false;
              pruneClosedPoolEntries(getWebviewPool());
            },
            {
              timeout: 1e3,
            }
          );
        }
      }
    });
  }
}
function useBuiltinBrowserPaneKey(scopeId, tabId) {
  var store = useStore(),
    panelScope = usePanelScope();
  tabId = scopeId.tabId ?? tabId;
  scopeId =
    scopeId.scopeId ??
    (panelScope === undefined
      ? "global"
      : panelScope.kind === "cascadeId"
        ? resolveRootCascadeId(store.getState?.(), panelScope.cascadeId)
        : panelScope.kind === "home"
          ? "global"
          : panelScope.kind);
  scopeId = scopeId === "home" ? "global" : scopeId;
  return {
    tabId: tabId,
    scopeId: scopeId,
    key: `builtin-browser:${scopeId}:${tabId ?? "default"}`,
  };
}
function decodeJsStringLiteral(literal) {
  if (!(literal.length < 2)) {
    literal = literal.slice(1, -1);
    if (!literal.includes("\\")) return literal;
    var decoded = "";
    for (var c = 0; c < literal.length; c++) {
      var ch = literal[c];
      if (ch !== "\\" || c + 1 >= literal.length) {
        decoded += ch;
        continue;
      }
      ch = literal[++c];
      switch (ch) {
        case "n":
          decoded += "\n";
          break;
        case "r":
          decoded += "\r";
          break;
        case "t":
          decoded += "\t";
          break;
        case "b":
          decoded += "\b";
          break;
        case "f":
          decoded += "\f";
          break;
        case "v":
          decoded += "\v";
          break;
        case "0":
          decoded += "\x00";
          break;
        case "\n":
          break;
        case "\r":
          if (literal[c + 1] === "\n") c++;
          break;
        case "x":
          ch = literal.slice(c + 1, c + 3);
          if (/^[0-9a-fA-F]{2}$/.test(ch)) {
            decoded += String.fromCharCode(Number(`0x${ch}`));
            c += 2;
          } else decoded += "x";
          break;
        case "u":
          if (literal[c + 1] === "{") {
            ch = literal.indexOf("}", c + 2);
            let hex = ch > c + 2 ? literal.slice(c + 2, ch) : "";
            if (/^[0-9a-fA-F]+$/.test(hex)) {
              c = Number(`0x${hex}`);
              decoded += c <= 1114111 ? String.fromCodePoint(c) : "u";
              c = ch;
            } else {
              decoded += "u";
            }
          } else {
            ch = literal.slice(c + 1, c + 5);
            if (/^[0-9a-fA-F]{4}$/.test(ch)) {
              decoded += String.fromCharCode(Number(`0x${ch}`));
              c += 4;
            } else decoded += "u";
          }
          break;
        default:
          decoded += ch;
      }
    }
    return decoded;
  }
}
function isRegexStartContext(tokens) {
  var prevToken = tokens[tokens.length - 1];
  return prevToken
    ? prevToken.type === "num" || prevToken.type === "str" || prevToken.type === "regex"
      ? false
      : prevToken.type === "id"
        ? tokens[tokens.length - 2]?.value === "."
          ? false
          : REGEX_PREFIX_KEYWORDS2.has(prevToken.value)
        : prevToken.value === ")"
          ? prevToken.closedControlParen === true
          : prevToken.value !== "]" &&
            prevToken.value !== "++" &&
            prevToken.value !== "--" &&
            prevToken.value !== "`"
    : true;
}
function scanJsRegexLiteral(source, start) {
  start += 1;
  for (var inCharClass = false; start < source.length;) {
    let ch = source[start];
    if (ch === "\n" || ch === "\r") break;
    if (ch === "\\") {
      if (start + 1 >= source.length || source[start + 1] === "\n" || source[start + 1] === "\r")
        break;
      start += 2;
    } else {
      if (ch === "[") inCharClass = true;
      else if (ch === "]") inCharClass = false;
      else if (ch === "/" && !inCharClass) {
        for (start++; start < source.length && /[a-z]/i.test(source[start]);) start++;
        return start;
      }
      start++;
    }
  }
}
function isJsIdentifierStart(quote) {
  var charCode = quote.charCodeAt(0);
  return charCode < 128
    ? (charCode >= 65 && charCode <= 90) ||
        (charCode >= 97 && charCode <= 122) ||
        charCode === 36 ||
        charCode === 95
    : /[$_\p{ID_Start}]/u.test(quote);
}
function isJsIdentifierContinue(ch) {
  var charCode = ch.charCodeAt(0);
  return charCode < 128
    ? (charCode >= 65 && charCode <= 90) ||
        (charCode >= 97 && charCode <= 122) ||
        (charCode >= 48 && charCode <= 57) ||
        charCode === 36 ||
        charCode === 95
    : /[$_\u200c\u200d\p{ID_Continue}]/u.test(ch);
}
function tokenizeJavaScript(source) {
  var tokens = [],
    templateBraceStack = [],
    controlParenStack = [],
    braceDepth = 0,
    start = 0,
    length = source.length,
    scanTemplateSegment = (fromIndex, isStart) => {
      for (var end = fromIndex; end < length;) {
        let ch = source[end];
        if (ch === "\\") end += 2;
        else {
          if (ch === "`") {
            end++;
            if (isStart)
              tokens.push({
                type: "str",
                value: "",
                start: fromIndex - 1,
                end: end,
                quote: "`",
              });
            else
              tokens.push({
                type: "punct",
                value: "`",
                start: end - 1,
                end: end,
              });
            return end;
          }
          if (ch === "$" && source[end + 1] === "{") {
            templateBraceStack.push(braceDepth);
            tokens.push({
              type: "punct",
              value: "${",
              start: end,
              end: end + 2,
            });
            return end + 2;
          }
          end++;
        }
      }
      return length;
    };
  if (source.startsWith("#!")) {
    start = source.indexOf("\n");
    start = start >= 0 ? start + 1 : length;
  }
  for (; start < length;) {
    var quote = source[start];
    if (quote <= " ") {
      start++;
      continue;
    }
    if (quote === "/" && source[start + 1] === "/") {
      for (start += 2; start < length && source[start] !== "\n" && source[start] !== "\r";) start++;
      continue;
    }
    if (quote === "/" && source[start + 1] === "*") {
      start = source.indexOf("*/", start + 2);
      start = start >= 0 ? start + 2 : length;
      continue;
    }
    if (quote === '"' || quote === "'") {
      var end = start++;
      let isClosed = false;
      for (; start < length;)
        if (source[start] === "\\") start += 2;
        else {
          if (source[start] === quote) {
            start++;
            isClosed = true;
            break;
          }
          start++;
        }
      if (isClosed) {
        tokens.push({
          type: "str",
          value: "",
          start: end,
          end: start,
          quote: quote,
        });
      }
      continue;
    }
    if (quote === "`") {
      start = scanTemplateSegment(start + 1, true);
      continue;
    }
    if (
      quote === "}" &&
      templateBraceStack.length > 0 &&
      braceDepth === templateBraceStack[templateBraceStack.length - 1]
    ) {
      templateBraceStack.pop();
      start = scanTemplateSegment(start + 1, false);
      continue;
    }
    if (
      quote === "/" &&
      isRegexStartContext(tokens) &&
      ((end = scanJsRegexLiteral(source, start)), end !== undefined)
    ) {
      tokens.push({
        type: "regex",
        value: "",
        start: start,
        end: end,
      });
      start = end;
      continue;
    }
    end = quote.charCodeAt(0);
    if ((end >= 48 && end <= 57) || (quote === "." && /[0-9]/.test(source[start + 1] ?? ""))) {
      for (quote = start++; start < length && /[0-9a-fA-FxXbBoOeE_.]/.test(source[start]);) {
        if (
          (source[start] !== "e" && source[start] !== "E") ||
          !/[+-]/.test(source[start + 1] ?? "")
        )
          start++;
        else start += 2;
      }
      if (source[start] === "n") {
        start++;
      }
      tokens.push({
        type: "num",
        value: "",
        start: quote,
        end: start,
      });
    } else if (isJsIdentifierStart(quote)) {
      for (quote = start++; start < length && isJsIdentifierContinue(source[start]);) start++;
      tokens.push({
        type: "id",
        value: source.slice(quote, start),
        start: quote,
        end: start,
      });
    } else if (quote === "(") {
      quote = tokens[tokens.length - 1];
      end = tokens[tokens.length - 2];
      controlParenStack.push(
        quote?.type === "id" && end?.value !== "." && CONTROL_PAREN_KEYWORDS.has(quote.value)
      );
      tokens.push({
        type: "punct",
        value: "(",
        start: start,
        end: start + 1,
      });
      start++;
    } else if (quote === ")") {
      quote = controlParenStack.pop() === true;
      tokens.push({
        type: "punct",
        value: ")",
        start: start,
        end: start + 1,
        closedControlParen: quote,
      });
      start++;
    } else {
      if (quote === "{") braceDepth++;
      else if (quote === "}" && braceDepth > 0) braceDepth--;
      if ((quote !== "+" && quote !== "-") || source[start + 1] !== quote) {
        tokens.push({
          type: "punct",
          value: quote,
          start: start,
          end: start + 1,
        });
        start++;
      } else {
        tokens.push({
          type: "punct",
          value: quote + quote,
          start: start,
          end: start + 2,
        });
        start += 2;
      }
    }
  }
  return tokens;
}
function isQuotedStringToken(token) {
  return token?.type === "str" && (token.quote === '"' || token.quote === "'");
}
function readObjectKeyToken(source, token) {
  if (token)
    return token.type === "id"
      ? token.value
      : isQuotedStringToken(token)
        ? decodeJsStringLiteral(source.slice(token.start, token.end))
        : undefined;
}
function hasJsonTypeProperty(source, tokens, index) {
  if (tokens[index]?.value !== "{") return false;
  var depth = 1;
  for (index += 1; index < tokens.length && depth > 0; index++) {
    var token = tokens[index];
    if (token.value === "{") depth++;
    else if (token.value === "}") depth--;
    else if (depth === 1 && tokens[index + 1]?.value === ":") {
      token = readObjectKeyToken(source, token);
      let valueToken = tokens[index + 2];
      if (
        token === "type" &&
        isQuotedStringToken(valueToken) &&
        decodeJsStringLiteral(source.slice(valueToken.start, valueToken.end)) === "json"
      )
        return true;
    }
  }
  return false;
}
function hasJsonImportAttribute(source, tokens, index) {
  var token = tokens[index];
  return token?.type !== "id" || (token.value !== "with" && token.value !== "assert")
    ? false
    : hasJsonTypeProperty(source, tokens, index + 1);
}
function parseImportSpecifier(specifier, token, jsonTypeAttribute) {
  specifier = decodeJsStringLiteral(specifier.slice(token.start, token.end));
  if (specifier !== undefined)
    return jsonTypeAttribute
      ? {
          specifier: specifier,
          start: token.start,
          end: token.end,
          jsonTypeAttribute: jsonTypeAttribute,
        }
      : {
          specifier: specifier,
          start: token.start,
          end: token.end,
        };
}
function getHeaderValue(headers, headerName) {
  var lowerName = headerName.toLowerCase();
  return headers.find((item) => item.name.toLowerCase() === lowerName)?.value;
}
function getNormalizedContentType(headers) {
  return getHeaderValue(headers, "content-type")?.split(";")[0].trim().toLowerCase() ?? "";
}
function resolveResponseMimeType(headers, pathname) {
  if (
    (headers = getNormalizedContentType(headers)) &&
    headers !== "application/octet-stream" &&
    MIME_TYPE_REGEX.test(headers)
  )
    return headers;
  var dotIndex = pathname.lastIndexOf(".");
  return dotIndex >= 0 &&
    (pathname = SANDBOX_ASSET_MIME_TYPES[pathname.slice(dotIndex).toLowerCase()])
    ? pathname
    : headers && MIME_TYPE_REGEX.test(headers)
      ? headers
      : "application/octet-stream";
}
function parseLocalhostUrl(port, baseUrl) {
  try {
    var url = baseUrl ? new URL(port, baseUrl) : new URL(port);
  } catch {
    return;
  }
  if (url.protocol === "http:" || url.protocol === "https:") {
    port = url.hostname.toLowerCase();
    if (port === "localhost" || port === "127.0.0.1" || port === "[::1]" || port === "::1") {
      port = url.port ? Number(url.port) : 80;
      if (!(!Number.isInteger(port) || port < 1 || port > 65535))
        return {
          url: url,
          port: port,
          path: `${url.pathname || "/"}${url.search}`,
        };
    }
  }
}
function encodeBytesToBase642(body) {
  var chunks = [];
  for (let offset = 0; offset < body.byteLength; offset += 8192)
    chunks.push(String.fromCharCode(...body.subarray(offset, offset + 8192)));
  return btoa(chunks.join(""));
}
function matchesCookiePath(path, path2) {
  path2 = path2.split("?")[0] || "/";
  return path2 === path
    ? true
    : path2.startsWith(path)
      ? path.endsWith("/") || path2.charAt(path.length) === "/"
      : false;
}
function parseSetCookieHeader(name, path, now = Date.now()) {
  var [cookiePair, ...attributes] = name.split(";"),
    value = cookiePair.indexOf("=");
  if (!(
    value <= 0 ||
    ((name = cookiePair.slice(0, value).trim()),
    (value = cookiePair.slice(value + 1).trim()),
    !name || name.length + value.length > 8192)
  )) {
    var hasMaxAge = false;
    for (let attribute of attributes) {
      var attrValue = attribute.indexOf("="),
        attrName = (attrValue >= 0 ? attribute.slice(0, attrValue) : attribute)
          .trim()
          .toLowerCase();
      attrValue = attrValue >= 0 ? attribute.slice(attrValue + 1).trim() : "";
      if (attrName === "path" && attrValue.startsWith("/")) var cookiePath = attrValue;
      else if (attrName === "max-age" && /^-?\d+$/.test(attrValue)) {
        hasMaxAge = true;
        var expiresAt = now + Number(attrValue) * 1e3;
      } else if (!(attrName !== "expires" || hasMaxAge)) {
        attrName = Date.parse(attrValue);
        if (!Number.isNaN(attrName)) expiresAt = attrName;
      }
    }
    if ((now = cookiePath) != null) {
      path = now;
    } else {
      now = path.split("?")[0] || "/";
      if (now.startsWith("/")) {
        path = now.lastIndexOf("/");
        path = path <= 0 ? "/" : now.slice(0, path);
      } else {
        path = "/";
      }
    }
    return {
      name: name,
      value: value,
      path: path,
      expiresAt: expiresAt,
    };
  }
}
function storeResponseCookies(jarKey, path, headers) {
  var now = Date.now();
  for (let header of headers) {
    if (header.name.toLowerCase() !== "set-cookie") continue;
    headers = parseSetCookieHeader(header.value, path, now);
    if (!headers) continue;
    var jar = cookieJarByOrigin.get(jarKey);
    let cookieKey = `${headers.path}|${headers.name}`;
    if (headers.expiresAt !== undefined && headers.expiresAt <= now) jar?.delete(cookieKey);
    else {
      if (jar) {
        cookieJarByOrigin.delete(jarKey);
      } else {
        if (cookieJarByOrigin.size >= 32) {
          jar = cookieJarByOrigin.keys().next().value;
          if (jar !== undefined) {
            cookieJarByOrigin.delete(jar);
          }
        }
        jar = new Map();
      }
      cookieJarByOrigin.set(jarKey, jar);
      jar.delete(cookieKey);
      if (jar.size >= 64) {
        let value = jar.keys().next().value;
        if (value !== undefined) {
          jar.delete(value);
        }
      }
      jar.set(cookieKey, headers);
    }
  }
}
function getCookieHeaderForPath(jarKey, path) {
  var jar = cookieJarByOrigin.get(jarKey);
  if (jar) {
    cookieJarByOrigin.delete(jarKey);
    cookieJarByOrigin.set(jarKey, jar);
    jarKey = Date.now();
    var matchedCookies = [];
    for (let [key, value] of jar) {
      let cookieKey = key,
        cookie = value;
      if (cookie.expiresAt !== undefined && cookie.expiresAt <= jarKey) {
        jar.delete(cookieKey);
      } else {
        if (matchesCookiePath(cookie.path, path)) {
          matchedCookies.push(cookie);
        }
      }
    }
    if (matchedCookies.length !== 0) {
      matchedCookies.sort((cookieA, cookieB) => cookieB.path.length - cookieA.path.length);
      return matchedCookies.map((item) => `${item.name}=${item.value}`).join("; ");
    }
  }
}
function wrapFetchWithCookieJar(fetchFn) {
  return async (request, c) => {
    let path = request.path || "/",
      jarKey = `${request.conversationId ?? ""}|${request.port ?? 0}`,
      value = getCookieHeaderForPath(jarKey, path),
      headers = (request.headers ?? [])
        .map((item) => ({
          name: item.name ?? "",
          value: item.value ?? "",
        }))
        .filter((item) => item.name.toLowerCase() !== "cookie");
    if (value) {
      headers.push({
        name: "Cookie",
        value: value,
      });
    }
    let response = await fetchFn(
      {
        conversationId: request.conversationId,
        port: request.port,
        method: request.method,
        path: request.path,
        headers: headers,
        body: request.body,
        userInitiated: request.userInitiated,
      },
      c
    );
    storeResponseCookies(jarKey, path, response.headers);
    return response;
  };
}
function pruneSandboxFetchCache(now) {
  for (let [key, entry] of sandboxFetchCache) {
    let cacheKey = key;
    if (entry.expiresAt <= now) {
      sandboxFetchCache.delete(cacheKey);
    }
  }
}
function cacheSandboxFetchResponse(conversationId, finalUrl, res) {
  var now = Date.now();
  pruneSandboxFetchCache(now);
  if (sandboxFetchCache.size >= 8) {
    let value = sandboxFetchCache.keys().next().value;
    if (value !== undefined) {
      sandboxFetchCache.delete(value);
    }
  }
  sandboxFetchCache.set(`${conversationId ?? ""}|${finalUrl}`, {
    res: res,
    expiresAt: now + 6e4,
  });
}
async function fetchLocalhostWithRedirects(
  fetchFn,
  conversationId,
  localhostUrl2,
  method,
  headers,
  body,
  redirectMode
) {
  for (let redirectCount = 0; ; redirectCount++) {
    let res = await fetchFn({
        conversationId: conversationId,
        port: localhostUrl2.port,
        method: method,
        path: localhostUrl2.path,
        headers: headers,
        body: body,
      }),
      redirectLocation = getHeaderValue(res.headers, "location")?.trim();
    if (
      !(
        res.statusCode >= 300 &&
        res.statusCode < 400 &&
        res.statusCode !== 304 &&
        redirectLocation
      ) ||
      redirectMode === "manual"
    )
      return {
        res: res,
        finalUrl: localhostUrl2.url.href,
        redirected: redirectCount > 0,
      };
    if (redirectMode === "error" || redirectCount >= 5)
      throw Error("Sandbox fetch redirect not followed");
    let localhostUrl = parseLocalhostUrl(redirectLocation, localhostUrl2.url.href);
    if (!localhostUrl)
      return {
        res: res,
        finalUrl: localhostUrl2.url.href,
        redirected: redirectCount > 0,
      };
    let statusCode = res.statusCode;
    if (
      (statusCode === 303 && method !== "HEAD") ||
      ((statusCode === 301 || statusCode === 302) && method === "POST")
    ) {
      method = "GET";
      body = undefined;
      headers = headers.filter(
        (item) => !/^content-(?:type|length|encoding|language)$/i.test(item.name)
      );
    }
    localhostUrl2 = localhostUrl;
  }
}
function getOrCreateSandboxToken(conversationId) {
  var cacheKey = conversationId ?? "",
    token = conversationSandboxTokens.get(cacheKey);
  if (token !== undefined) {
    conversationSandboxTokens.delete(cacheKey);
    conversationSandboxTokens.set(cacheKey, token);
    return token;
  }
  if (
    conversationSandboxTokens.size >= 64 &&
    ((token = conversationSandboxTokens.keys().next().value), token !== undefined)
  ) {
    let oldestToken = conversationSandboxTokens.get(token);
    conversationSandboxTokens.delete(token);
    if (oldestToken !== undefined) {
      sandboxFetchTokensToConvId.delete(oldestToken);
    }
  }
  token = Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("");
  conversationSandboxTokens.set(cacheKey, token);
  sandboxFetchTokensToConvId.set(token, conversationId ? conversationId : undefined);
  return token;
}
function isAllowedSandboxOrigin(origin) {
  return origin === "null" || SANDBOX_USERCONTENT_ORIGIN_REGEX.test(origin);
}
function registerSandboxFetchBridge(handler) {
  sandboxFetchHandler = handler;
  if (!(sandboxFetchListenerRegistered || typeof window === "undefined")) {
    sandboxFetchListenerRegistered = true;
    window.addEventListener("message", (event) => {
      var data = event.data,
        currentHandler = sandboxFetchHandler;
      if (
        currentHandler &&
        isAllowedSandboxOrigin(event.origin) &&
        data?.type === "jetski-sandbox-fetch" &&
        typeof data.token === "string" &&
        sandboxFetchTokensToConvId.has(data.token) &&
        typeof data.requestId === "string" &&
        typeof data.url === "string"
      ) {
        var requestId = data.requestId,
          source = event.source;
        if (typeof source?.postMessage === "function") {
          var localhostUrl = parseLocalhostUrl(data.url);
          if (localhostUrl) {
            var method = typeof data.method === "string" ? data.method : "GET",
              conversationId = sandboxFetchTokensToConvId.get(data.token),
              headers = [];
            if (Array.isArray(data.headers))
              for (let headerEntry of data.headers) {
                if (
                  Array.isArray(headerEntry) &&
                  typeof headerEntry[0] === "string" &&
                  typeof headerEntry[1] === "string"
                )
                  headers.push({
                    name: headerEntry[0],
                    value: headerEntry[1],
                  });
              }
            var body = data.body instanceof Uint8Array ? data.body : undefined,
              redirectMode =
                data.redirect === "manual" || data.redirect === "error" ? data.redirect : "follow",
              isNavigate = data.navigate === true;
            (async () => {
              try {
                let {
                  res: res,
                  finalUrl: finalUrl,
                  redirected: redirected,
                } = await fetchLocalhostWithRedirects(
                  currentHandler,
                  conversationId,
                  localhostUrl,
                  method.toUpperCase(),
                  headers,
                  body,
                  redirectMode
                );
                if (
                  isNavigate &&
                  res.statusCode >= 200 &&
                  res.statusCode !== 204 &&
                  res.statusCode !== 205
                ) {
                  cacheSandboxFetchResponse(conversationId, finalUrl, res);
                }
                source.postMessage?.(
                  {
                    type: "jetski-sandbox-fetch-response",
                    requestId: requestId,
                    statusCode: res.statusCode,
                    headers: isNavigate
                      ? []
                      : res.headers
                          .filter((header) => !/^set-cookie2?$/i.test(header.name))
                          .map((item) => [item.name, item.value]),
                    body: isNavigate ? undefined : res.body,
                    url: finalUrl,
                    redirected: redirected,
                  },
                  "*"
                );
              } catch (error) {
                undefined;
                source.postMessage?.(
                  {
                    type: "jetski-sandbox-fetch-response",
                    requestId: requestId,
                    error: error instanceof Error ? error.message : String(error),
                  },
                  "*"
                );
              }
            })();
          } else
            source.postMessage(
              {
                type: "jetski-sandbox-fetch-response",
                requestId: requestId,
                error: "Invalid loopback URL",
              },
              "*"
            );
        }
      }
    });
  }
}
function extractHtmlAttribute(html, attrName) {
  html = new RegExp(
    `(?<![-\\w])${attrName}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'=<>` + "`]+))",
    "i"
  ).exec(html);
  html = html?.[1] ?? html?.[2] ?? html?.[3];
  return html !== undefined ? html.replace(/&amp;/gi, "&") : undefined;
}
function isHtmlMimeType(normalizedContentType) {
  return normalizedContentType === "text/html" || normalizedContentType === "application/xhtml+xml";
}
function isJavaScriptMimeType(normalizedContentType) {
  return (
    normalizedContentType.includes("javascript") || normalizedContentType.includes("ecmascript")
  );
}
function findHtmlIgnoredSpans(html) {
  var spans = [];
  for (let match of html.matchAll(
    /\x3c!--[\s\S]*?(?:--\x3e|$)|<(script|style)\b[^>]*>[\s\S]*?(?:<\/\1\s*>|$)/gi
  )) {
    if (match.index !== undefined) spans.push([match.index, match.index + match[0].length]);
  }
  return spans;
}
async function inlineLocalhostHtmlAssets(sandboxFetch, rawHtml, href, port, conversationId) {
  var importMapScript = identity;
  let origin = new URL(href).origin,
    map = new Map(),
    totalBytes = 0,
    activeRequests = 0,
    waitQueue = [],
    withConcurrencyLimit = async (task) => {
      if (activeRequests >= 8) {
        await new Promise((resolve) => {
          waitQueue.push(resolve);
        });
      } else {
        activeRequests++;
      }
      try {
        return await task();
      } finally {
        let nextResolve = waitQueue.shift();
        if (nextResolve) {
          nextResolve();
        } else {
          activeRequests--;
        }
      }
    },
    fetchAsset = (assetUrl, canonicalUrl, assetKind) => {
      if (
        (assetUrl = assetUrl.trim().replace(/&amp;/gi, "&")) &&
        !/^(?:data|blob|javascript|mailto|tel):/i.test(assetUrl)
      ) {
        var target = parseLocalhostUrl(assetUrl, canonicalUrl);
        if (target && target.port === port) {
          canonicalUrl = `${origin}${target.path}`;
          assetUrl = `${assetKind}:${target.path}`;
          var promise = map.get(assetUrl);
          if (!promise) {
            if (map.size >= 128 || totalBytes >= 16777216) return;
            promise = withConcurrencyLimit(async () => {
              let currentTarget = target;
              for (
                let redirectCount = 0;
                redirectCount <= 3 &&
                currentTarget &&
                currentTarget.port === port &&
                !(totalBytes >= 16777216);
                redirectCount++
              )
                try {
                  let res = await sandboxFetch({
                    conversationId: conversationId,
                    port: port,
                    method: "GET",
                    path: currentTarget.path,
                    headers: [...SANDBOX_FETCH_HEADERS[assetKind]],
                  });
                  if (res.statusCode >= 300 && res.statusCode < 400) {
                    let locationHeader = getHeaderValue(res.headers, "location")?.trim();
                    if (!locationHeader || redirectCount >= 3) break;
                    currentTarget = parseLocalhostUrl(
                      locationHeader,
                      `${origin}${currentTarget.path}`
                    );
                  } else {
                    if (
                      res.statusCode < 200 ||
                      res.statusCode >= 300 ||
                      totalBytes + res.body.byteLength > 16777216
                    )
                      break;
                    totalBytes += res.body.byteLength;
                    return {
                      res: res,
                      canonicalUrl: `${origin}${currentTarget.path}`,
                      pathname: currentTarget.url.pathname,
                    };
                  }
                } catch {
                  break;
                }
            });
            map.set(assetUrl, promise);
          }
          return {
            target: target,
            canonicalUrl: canonicalUrl,
            promise: promise,
          };
        }
      }
    };
  var replacements = [];
  let htmlIgnoredSpans = findHtmlIgnoredSpans(rawHtml),
    isIgnoredIndex = (index) => {
      var U;
      if (!(U = index === undefined))
        a: {
          U = 0;
          let high = htmlIgnoredSpans.length - 1;
          for (; U <= high;) {
            let mid = (U + high) >> 1,
              [spanStart, spanEnd] = htmlIgnoredSpans[mid];
            if (index <= spanStart) high = mid - 1;
            else if (index >= spanEnd) U = mid + 1;
            else {
              U = true;
              break a;
            }
          }
          U = false;
        }
      return U;
    },
    effectiveBaseUrl = href;
  var l = [...rawHtml.matchAll(/<base\b[^>]*>/gi)].find((item) => !isIgnoredIndex(item.index));
  if (l && l.index !== undefined) {
    var m = extractHtmlAttribute(l[0], "href");
    if (m) {
      let localhostUrl = parseLocalhostUrl(m, href);
      if (localhostUrl && localhostUrl.port === port) {
        effectiveBaseUrl = `${origin}${localhostUrl.path}`;
        replacements.push({
          index: l.index,
          length: l[0].length,
          resolveReplacement: async () => "",
        });
      }
    }
  }
  let map2 = new Map(),
    map3 = new Map();
  href = (importMapJson) => {
    try {
      let parsed = JSON.parse(importMapJson);
      if (
        typeof parsed === "object" &&
        parsed !== null &&
        "imports" in parsed &&
        typeof parsed.imports === "object" &&
        parsed.imports !== null
      )
        return parsed.imports;
    } catch {}
  };
  for (let scriptMatch of rawHtml.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (
      extractHtmlAttribute(scriptMatch[1], "type")?.trim().toLowerCase() !== "importmap" ||
      isIgnoredIndex(scriptMatch.index)
    )
      continue;
    let imports = href(scriptMatch[2]);
    if (imports)
      for (let [specifier, targetUrl] of Object.entries(imports)) {
        l = specifier;
        m = targetUrl;
        if (typeof m !== "string") continue;
        map2.set(l, m);
        let localhostUrl = parseLocalhostUrl(m, effectiveBaseUrl);
        if (localhostUrl && localhostUrl.port !== port)
          map3.set(l, l.endsWith("/") ? "blob:not-found/" : "blob:not-found");
        else if (!localhostUrl) {
          a: {
            try {
              var n = new URL(m).href;
              break a;
            } catch {}
            n = undefined;
          }
          m = n;
          if (m !== undefined) {
            map3.set(l, m);
          }
        }
      }
  }
  let importMapEntries = [...map2.entries()].sort(
      (entryA, entryB) => entryB[0].length - entryA[0].length
    ),
    resolveModuleSpecifier = (moduleSpecifier, importerUrl) => {
      for (let [rawKey, rawTarget] of importMapEntries) {
        let importKey = rawKey,
          importTarget = rawTarget,
          candidateUrl;
        if (moduleSpecifier === importKey) {
          candidateUrl = importTarget;
        } else {
          if (importKey.endsWith("/") && moduleSpecifier.startsWith(importKey)) {
            candidateUrl = importTarget + moduleSpecifier.slice(importKey.length);
          }
        }
        if (candidateUrl !== undefined)
          return (moduleSpecifier = parseLocalhostUrl(candidateUrl, effectiveBaseUrl)) &&
            moduleSpecifier.port === port
            ? `${origin}${moduleSpecifier.path}`
            : undefined;
      }
      if (
        moduleSpecifier.startsWith("./") ||
        moduleSpecifier.startsWith("../") ||
        moduleSpecifier.startsWith("/") ||
        /^https?:\/\//i.test(moduleSpecifier)
      )
        return (moduleSpecifier = parseLocalhostUrl(moduleSpecifier, importerUrl)) &&
          moduleSpecifier.port === port
          ? `${origin}${moduleSpecifier.path}`
          : undefined;
    },
    cssAssetRegex =
      /\/\*[\s\S]*?(?:\*\/|$)|@import\s+(?:url\(\s*(?:"([^"]*)"|'([^']*)'|([^)\s"']+))\s*\)|"([^"]*)"|'([^']*)')([^;]*);|url\(\s*(?:"([^"]*)"|'([^']*)'|([^)\s"']+))\s*\)|"[^"\\]*(?:\\.[^"\\]*)*"|'[^'\\]*(?:\\.[^'\\]*)*'/gi,
    inlineCssAssets = async (cssText, canonicalUrl, depth) => {
      var Z = identity;
      let cssEdits = [];
      for (var cssMatch of cssText.matchAll(cssAssetRegex)) {
        let matchedText = cssMatch[0],
          start = cssMatch.index;
        if (
          start === undefined ||
          matchedText.startsWith("/*") ||
          matchedText.startsWith('"') ||
          matchedText.startsWith("'")
        )
          continue;
        let importUrl = cssMatch[1] ?? cssMatch[2] ?? cssMatch[3] ?? cssMatch[4] ?? cssMatch[5];
        if (importUrl !== undefined) {
          if (depth >= 4) continue;
          let mediaQuery = (cssMatch[6] ?? "").trim();
          if (/(?:^|\s)(?:layer\b|supports\s*\()/i.test(mediaQuery)) continue;
          let importFetch = fetchAsset(importUrl, canonicalUrl, "style");
          if (!importFetch) continue;
          cssEdits.push({
            start: start,
            end: start + matchedText.length,
            resolve: async () => {
              let promise = await importFetch.promise;
              if (promise) {
                var normalizedContentType = getNormalizedContentType(promise.res.headers);
                if (
                  !isHtmlMimeType(normalizedContentType) &&
                  !isJavaScriptMimeType(normalizedContentType)
                ) {
                  var importedCss = await inlineCssAssets(
                    new TextDecoder().decode(promise.res.body),
                    promise.canonicalUrl,
                    depth + 1
                  );
                  return mediaQuery ? `@media ${mediaQuery} {\n${importedCss}\n}` : importedCss;
                }
              }
            },
          });
          continue;
        }
        let cssUrl = cssMatch[7] ?? cssMatch[8] ?? cssMatch[9];
        if (cssUrl !== undefined && !cssUrl.trim().startsWith("#")) {
          let assetFetch = fetchAsset(cssUrl, canonicalUrl, "asset");
          if (assetFetch) {
            cssEdits.push({
              start: start,
              end: start + matchedText.length,
              resolve: async () => {
                let promise = await assetFetch.promise;
                if (promise) {
                  var normalizedContentType = getNormalizedContentType(promise.res.headers);
                  return isHtmlMimeType(normalizedContentType)
                    ? undefined
                    : `url("data:${resolveResponseMimeType(promise.res.headers, promise.pathname)};base64,${encodeBytesToBase642(promise.res.body)}")`;
                }
              },
            });
          }
        }
      }
      if (cssEdits.length === 0) return cssText;
      let resolvedEdits = Z(await Promise.all(cssEdits.map((item) => item.resolve())));
      canonicalUrl = [];
      Z = 0;
      for (cssMatch = 0; cssMatch < cssEdits.length; cssMatch++) {
        let replacement = resolvedEdits[cssMatch];
        if (replacement !== undefined) {
          canonicalUrl.push(cssText.slice(Z, cssEdits[cssMatch].start), replacement);
          Z = cssEdits[cssMatch].end;
        }
      }
      canonicalUrl.push(cssText.slice(Z));
      return canonicalUrl.join("");
    },
    set = new Set(),
    set2 = new Set(),
    map4 = new Map(),
    map5 = new Map(),
    map6 = new Map(),
    modulePromises = [],
    rewriteJsModule = (moduleCode, moduleUrl, appendSourceUrl) => {
      var tokens = tokenizeJavaScript(moduleCode),
        importSpans = [];
      for (var tokenIndex = 0; tokenIndex < tokens.length; tokenIndex++) {
        var span = tokens[tokenIndex];
        if (span.type !== "id" || tokens[tokenIndex - 1]?.value === ".") continue;
        if (span.value === "import")
          a: {
            span = moduleCode;
            var ba = tokens,
              span2 = tokenIndex,
              pa = ba[span2 + 1];
            if (pa && pa.value !== ".") {
              if (isQuotedStringToken(pa)) {
                span = (span = parseImportSpecifier(
                  span,
                  pa,
                  hasJsonImportAttribute(span, ba, span2 + 2)
                ))
                  ? {
                      span: span,
                      nextIndex: span2 + 1,
                    }
                  : undefined;
                break a;
              }
              if (pa.value === "(") {
                pa = ba[span2 + 2];
                var oa = ba[span2 + 3];
                if (pa?.type === "str" && (oa?.value === ")" || oa?.value === ",")) {
                  if ((oa = oa.value === ","))
                    b: {
                      oa = span;
                      var attrIndex = span2 + 4;
                      if (ba[attrIndex]?.value !== "{") {
                        oa = false;
                        break b;
                      }
                      let braceDepth = 1;
                      for (attrIndex += 1; attrIndex < ba.length && braceDepth > 0; attrIndex++) {
                        var attrToken = ba[attrIndex];
                        if (attrToken.value === "{") braceDepth++;
                        else if (attrToken.value === "}") braceDepth--;
                        else if (
                          braceDepth === 1 &&
                          ba[attrIndex + 1]?.value === ":" &&
                          ((attrToken = readObjectKeyToken(oa, attrToken)),
                          (attrToken === "with" || attrToken === "assert") &&
                            hasJsonTypeProperty(oa, ba, attrIndex + 2))
                        ) {
                          oa = true;
                          break b;
                        }
                      }
                      oa = false;
                    }
                  span = (span = parseImportSpecifier(span, pa, oa))
                    ? {
                        span: span,
                        nextIndex: span2 + 2,
                      }
                    : undefined;
                  break a;
                }
              } else
                for (pa = 0, span2 += 1; span2 < ba.length; span2++) {
                  oa = ba[span2];
                  if (oa.value === "{") pa++;
                  else if (oa.value === "}") {
                    pa--;
                    if (pa < 0) break;
                  } else {
                    if (
                      pa === 0 &&
                      oa.type === "id" &&
                      oa.value === "from" &&
                      isQuotedStringToken(ba[span2 + 1])
                    ) {
                      span = (span = parseImportSpecifier(
                        span,
                        ba[span2 + 1],
                        hasJsonImportAttribute(span, ba, span2 + 2)
                      ))
                        ? {
                            span: span,
                            nextIndex: span2 + 1,
                          }
                        : undefined;
                      break a;
                    }
                    if (pa === 0 && oa.type !== "id" && oa.value !== "*" && oa.value !== ",") break;
                  }
                }
            }
            span = undefined;
          }
        else if (span.value === "export")
          a: {
            span2 = moduleCode;
            span = tokenIndex + 1;
            if (tokens[span]?.type === "id" && tokens[span].value === "type") {
              span++;
            }
            if (tokens[span]?.value === "*") {
              span++;
              if (tokens[span]?.type === "id" && tokens[span].value === "as") span += 2;
              pa = tokens[span + 1];
              if (
                tokens[span]?.type === "id" &&
                tokens[span].value === "from" &&
                isQuotedStringToken(pa)
              ) {
                span = (span2 = parseImportSpecifier(
                  span2,
                  pa,
                  hasJsonImportAttribute(span2, tokens, span + 2)
                ))
                  ? {
                      span: span2,
                      nextIndex: span + 1,
                    }
                  : undefined;
                break a;
              }
            } else if (tokens[span]?.value === "{") {
              pa = 1;
              for (span++; span < tokens.length && pa > 0;) {
                if (tokens[span].value === "{") pa++;
                else if (tokens[span].value === "}") pa--;
                span++;
              }
              ba = tokens[span + 1];
              if (
                pa === 0 &&
                tokens[span]?.type === "id" &&
                tokens[span].value === "from" &&
                isQuotedStringToken(ba)
              ) {
                span = (span2 = parseImportSpecifier(
                  span2,
                  ba,
                  hasJsonImportAttribute(span2, tokens, span + 2)
                ))
                  ? {
                      span: span2,
                      nextIndex: span + 1,
                    }
                  : undefined;
                break a;
              }
            }
            span = undefined;
          }
        else span = undefined;
        if (span) {
          importSpans.push(span.span);
          tokenIndex = span.nextIndex;
        }
      }
      tokens = [];
      tokenIndex = 0;
      for (var importSpan of importSpans) {
        importSpans = resolveModuleSpecifier(importSpan.specifier, moduleUrl);
        if (!importSpans) continue;
        enqueueModule(importSpans);
        importSpans = importSpan.jsonTypeAttribute ? `${importSpans}#jetski-json` : importSpans;
        if (importSpan.jsonTypeAttribute) {
          set2.add(importSpans);
        }
        tokens.push(moduleCode.slice(tokenIndex, importSpan.start), JSON.stringify(importSpans));
        tokenIndex = importSpan.end;
      }
      tokens.push(moduleCode.slice(tokenIndex));
      moduleCode = tokens.length > 1 ? tokens.join("") : moduleCode;
      if (/\bimport\s*\.\s*meta\b/.test(moduleCode)) {
        importSpan = `Object.defineProperty(import.meta,"url",{value:${JSON.stringify(moduleUrl)},configurable:true,writable:true});`;
        if (moduleCode.startsWith("#!")) {
          importSpans = moduleCode.indexOf("\n");
          moduleCode =
            importSpans >= 0
              ? `${moduleCode.slice(0, importSpans + 1)}${importSpan}${moduleCode.slice(importSpans + 1)}`
              : `${moduleCode}\n${importSpan}`;
        } else {
          moduleCode = `${importSpan}${moduleCode}`;
        }
      }
      return appendSourceUrl ? `${moduleCode}\n//# sourceURL=${moduleUrl}` : moduleCode;
    },
    registerModule = async (requestedUrl, promise) => {
      let normalizedContentType = getNormalizedContentType(promise.res.headers);
      if (!isHtmlMimeType(normalizedContentType)) {
        var bodyText = new TextDecoder().decode(promise.res.body),
          isJson =
            normalizedContentType === "application/json" || normalizedContentType.endsWith("+json");
        if (normalizedContentType === "text/css") {
          let inlinedCss = await inlineCssAssets(bodyText, promise.canonicalUrl, 0);
          var moduleSource = `const css=${JSON.stringify(inlinedCss)};const s=document.createElement("style");s.textContent=css;document.head.appendChild(s);export default css;\n//# sourceURL=${promise.canonicalUrl}`;
        } else if (isJson) {
          let jsonText = bodyText.trim() || "null";
          moduleSource = `export default ${jsonText};\n//# sourceURL=${promise.canonicalUrl}`;
          map5.set(`${promise.canonicalUrl}#jetski-json`, jsonText);
        } else moduleSource = rewriteJsModule(bodyText, promise.canonicalUrl, true);
        map4.set(promise.canonicalUrl, moduleSource);
        if (promise.canonicalUrl !== requestedUrl) {
          map6.set(requestedUrl, promise.canonicalUrl);
          if (isJson) {
            map6.set(`${requestedUrl}#jetski-json`, `${promise.canonicalUrl}#jetski-json`);
          }
        }
      }
    },
    enqueueModule = (entryUrl, promise) => {
      if (!set.has(entryUrl)) {
        set.add(entryUrl);
        if (promise) modulePromises.push(registerModule(entryUrl, promise));
        else {
          var pendingFetch = fetchAsset(entryUrl, effectiveBaseUrl, "script");
          if (pendingFetch) {
            modulePromises.push(
              (async () => {
                let promise = await pendingFetch.promise;
                if (promise) {
                  await registerModule(entryUrl, promise);
                }
              })()
            );
          }
        }
      }
    };
  for (let linkMatch of rawHtml.matchAll(/<link\b[^>]*>/gi)) {
    let linkTag = linkMatch[0],
      index = linkMatch.index;
    if (index === undefined || isIgnoredIndex(index)) continue;
    let relTokens =
        extractHtmlAttribute(linkTag, "rel")?.toLowerCase().split(/\s+/).filter(Boolean) ?? [],
      linkHref = extractHtmlAttribute(linkTag, "href");
    if (!linkHref) continue;
    if (relTokens.includes("modulepreload")) {
      let localhostUrl = parseLocalhostUrl(linkHref, effectiveBaseUrl);
      if (localhostUrl && localhostUrl.port === port) {
        replacements.push({
          index: index,
          length: linkTag.length,
          resolveReplacement: async () => "",
        });
      }
      continue;
    }
    if (!relTokens.includes("stylesheet")) continue;
    let styleFetch = fetchAsset(linkHref, effectiveBaseUrl, "style");
    if (!styleFetch) continue;
    let mediaAttr = extractHtmlAttribute(linkTag, "media");
    replacements.push({
      index: index,
      length: linkTag.length,
      resolveReplacement: async () => {
        let promise = await styleFetch.promise;
        if (promise) {
          var normalizedContentType = getNormalizedContentType(promise.res.headers);
          if (
            !isHtmlMimeType(normalizedContentType) &&
            !isJavaScriptMimeType(normalizedContentType)
          ) {
            var rawCss = new TextDecoder().decode(promise.res.body),
              inlinedStyle = (await inlineCssAssets(rawCss, promise.canonicalUrl, 0)).replace(
                /<\/style/gi,
                "<\\/style"
              );
            return `<style${mediaAttr ? ` media="${mediaAttr.replace(/"/g, "&quot;")}"` : ""}>${inlinedStyle}\x3c/style>`;
          }
        }
      },
    });
  }
  for (let styleMatch of rawHtml.matchAll(/<style\b([^>]*)>([\s\S]*?)<\/style>/gi)) {
    let [styleTag, styleAttrs, styleContent] = styleMatch,
      index = styleMatch.index;
    if (index !== undefined && !isIgnoredIndex(index) && styleContent.trim()) {
      replacements.push({
        index: index,
        length: styleTag.length,
        resolveReplacement: async () => {
          let rewrittenCss = await inlineCssAssets(styleContent, effectiveBaseUrl, 0);
          return rewrittenCss === styleContent
            ? undefined
            : `<style${styleAttrs}>${rewrittenCss.replace(/<\/style/gi, "<\\/style")}\x3c/style>`;
        },
      });
    }
  }
  for (var p of rawHtml.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    let [scriptTag, scriptAttrs, scriptContent] = p,
      index = p.index;
    if (index === undefined || isIgnoredIndex(index)) continue;
    let scriptType = extractHtmlAttribute(scriptAttrs, "type")?.trim().toLowerCase();
    if (scriptType === "importmap") {
      replacements.push({
        index: index,
        length: scriptTag.length,
        resolveReplacement: async () => "",
      });
      continue;
    }
    n = scriptType === "module";
    let scriptSrc = extractHtmlAttribute(scriptAttrs, "src");
    if (scriptSrc !== undefined) {
      let remainingAttrs = scriptAttrs
        .replace(RegExp("(?<![-\\w])src\\s*=\\s*(?:\"[^\"]*\"|'[^']*'|[^\\s\"'=<>`]+)", "gi"), " ")
        .replace(/\s+/g, " ")
        .trim();
      if (n) {
        let resolvedScriptUrl = resolveModuleSpecifier(scriptSrc.trim(), effectiveBaseUrl);
        if (!resolvedScriptUrl) continue;
        let moduleFetch = fetchAsset(resolvedScriptUrl, effectiveBaseUrl, "script");
        if (moduleFetch) {
          replacements.push({
            index: index,
            length: scriptTag.length,
            resolveReplacement: async () => {
              let promise = await moduleFetch.promise;
              if (promise && !isHtmlMimeType(getNormalizedContentType(promise.res.headers))) {
                enqueueModule(resolvedScriptUrl, promise);
                return `<script${remainingAttrs ? ` ${remainingAttrs}` : ""}>import ${JSON.stringify(resolvedScriptUrl)};\x3c/script>`;
              }
            },
          });
        }
      } else {
        let scriptFetch = fetchAsset(scriptSrc, effectiveBaseUrl, "script");
        if (scriptFetch) {
          replacements.push({
            index: index,
            length: scriptTag.length,
            resolveReplacement: async () => {
              let promise = await scriptFetch.promise;
              if (promise && !isHtmlMimeType(getNormalizedContentType(promise.res.headers))) {
                var scriptBody = new TextDecoder()
                  .decode(promise.res.body)
                  .replace(/<\/script/gi, "<\\/script");
                return `<script${remainingAttrs ? ` ${remainingAttrs}` : ""}>${/(?<![-\w])defer\b/i.test(remainingAttrs) ? `if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",function(){\n${scriptBody}\n});}else{\n${scriptBody}\n}` : scriptBody}\x3c/script>`;
              }
            },
          });
        }
      }
    } else if (n && scriptContent.trim())
      replacements.push({
        index: index,
        length: scriptTag.length,
        resolveReplacement: async () => {
          var rewrittenScript = rewriteJsModule(scriptContent, effectiveBaseUrl, false).replace(
            /<\/script/gi,
            "<\\/script"
          );
          return `<script${scriptAttrs}>${rewrittenScript}\x3c/script>`;
        },
      });
  }
  for (var html of rawHtml.matchAll(
    /<img\b([^>]*?)(?<![-\w])src\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s"'=<>`]+))([^>]*)>/gi
  )) {
    let [imgTag, beforeSrcAttrs, doubleQuotedSrc, singleQuotedSrc, unquotedSrc, afterSrcAttrs] =
      html;
    p = doubleQuotedSrc ?? singleQuotedSrc ?? unquotedSrc;
    var index = html.index;
    if (index === undefined || isIgnoredIndex(index) || !p) continue;
    let imageFetch = fetchAsset(p, effectiveBaseUrl, "image");
    if (imageFetch) {
      replacements.push({
        index: index,
        length: imgTag.length,
        resolveReplacement: async () => {
          let promise = await imageFetch.promise;
          if (promise && !isHtmlMimeType(getNormalizedContentType(promise.res.headers))) {
            var dataUri = `data:${resolveResponseMimeType(promise.res.headers, promise.pathname)};base64,${encodeBytesToBase642(promise.res.body)}`;
            return `<img${beforeSrcAttrs}src="${dataUri}"${afterSrcAttrs}>`;
          }
        },
      });
    }
  }
  html = rawHtml;
  if (replacements.length > 0) {
    replacements.sort((editA, editB) => editA.index - editB.index || editB.length - editA.length);
    index = [];
    p = 0;
    for (var u of replacements) {
      if (u.index >= p) {
        index.push(u);
        p = u.index + u.length;
      }
    }
    let resolvedReplacements = importMapScript(
      await Promise.all(index.map((item) => item.resolveReplacement()))
    );
    replacements = [];
    u = 0;
    for (p = 0; p < index.length; p++) {
      let replacementHtml = resolvedReplacements[p];
      if (replacementHtml !== undefined) {
        let { index: index2, length: length } = index[p];
        replacements.push(rawHtml.slice(u, index2), replacementHtml);
        u = index2 + length;
      }
    }
    replacements.push(rawHtml.slice(u));
    html = replacements.join("");
  }
  for (rawHtml = 0; rawHtml < modulePromises.length;) {
    var failed = modulePromises.slice(rawHtml);
    rawHtml += failed.length;
    importMapScript(await Promise.all(failed));
  }
  importMapScript = "";
  if (set.size > 0 || map3.size > 0) {
    failed = [];
    for (let moduleKey of set) {
      if (!(map4.has(moduleKey) || map6.has(moduleKey))) failed.push(moduleKey);
    }
    for (let jsonModuleKey of set2) {
      if (!(map5.has(jsonModuleKey) || map6.has(jsonModuleKey))) failed.push(jsonModuleKey);
    }
    importMapScript = `<script data-jetski-importmap>(function(){var d=${JSON.stringify({
      modules: Object.fromEntries(map4),
      jsonModules: Object.fromEntries(map5),
      aliases: Object.fromEntries(map6),
      failed: failed,
      passthrough: Object.fromEntries(map3),
    }).replace(
      /</g,
      "\\u003c"
    )};var imp=Object.assign({},d.passthrough);var m=d.modules;for(var k in m){if(Object.prototype.hasOwnProperty.call(m,k)){imp[k]=URL.createObjectURL(new Blob([m[k]],{type:"text/javascript"}));}}var jm=d.jsonModules;for(var jk in jm){if(Object.prototype.hasOwnProperty.call(jm,jk)){imp[jk]=URL.createObjectURL(new Blob([jm[jk]],{type:"application/json"}));}}var al=d.aliases;for(var ak in al){if(Object.prototype.hasOwnProperty.call(al,ak)&&imp[al[ak]]){imp[ak]=imp[al[ak]];}}for(var i=0;i<d.failed.length;i++){imp[d.failed[i]]="blob:not-found";}var s=document.createElement("script");s.type="importmap";s.textContent=JSON.stringify({imports:imp});var cs=document.currentScript;cs.after(s);cs.remove();})();\x3c/script>`;
  }
  return {
    html: html,
    importMapScript: importMapScript,
    effectiveBaseUrl: effectiveBaseUrl,
  };
}
function injectSandboxBridgeScript(html, baseUrl, conversationId, importMapScript = "") {
  var injectedScripts = `${
    "<script data-jetski-sandbox-bridge>(function(){" +
    `var cfg=${JSON.stringify({
      baseUrl: baseUrl,
      conversationId: conversationId ?? "",
      token: getOrCreateSandboxToken(conversationId),
    }).replace(/</g, "\\u003c")};var pending=new Map();var seq=0;` +
    'function isLoopbackHost(h){return h==="localhost"||h==="127.0.0.1"||h==="[::1]"||h==="::1";}function isValidPort(p){if(!p)return true;var n=Number(p);return Number.isInteger(n)&&n>=1&&n<=65535;}function isLoopback(u){try{var p=new URL(u,cfg.baseUrl);return(p.protocol==="http:"||p.protocol==="https:")&&isLoopbackHost(p.hostname.toLowerCase())&&isValidPort(p.port)?p.href:null;}catch(e){return null;}}function isLoopbackWs(u){try{var p=new URL(u,cfg.baseUrl);if(p.protocol==="http:"){p.protocol="ws:";}else if(p.protocol==="https:"){p.protocol="wss:";}return(p.protocol==="ws:"||p.protocol==="wss:")&&isLoopbackHost(p.hostname.toLowerCase())&&isValidPort(p.port)?p.href:null;}catch(e){return null;}}window.addEventListener("message",function(e){var d=e.data;if(!d||d.type!=="jetski-sandbox-fetch-response"||!pending.has(d.requestId))return;var entry=pending.get(d.requestId);pending.delete(d.requestId);if(d.error){entry.reject(new TypeError(d.error));return;}if(!d.statusCode||d.statusCode<200||d.statusCode>599){entry.reject(new TypeError("Sandbox fetch failed"));return;}entry.resolve(d);});function toResponse(d){var status=d.statusCode;var body=(status===204||status===205||status===304||!d.body||d.body.byteLength===0)?null:d.body;var r=new Response(body,{status:status,headers:d.headers||[]});try{Object.defineProperty(r,"url",{value:d.url||""});Object.defineProperty(r,"redirected",{value:!!d.redirected});}catch(e){}return r;}function encodeRequest(input,init){var src=(typeof Request!=="undefined"&&input instanceof Request)?input:null;var opts=Object.assign({},init||{});if(opts.body!==undefined&&opts.body!==null)opts.duplex="half";if(typeof opts.referrer==="string"&&opts.referrer&&opts.referrer!=="about:client"){var ref=isLoopback(opts.referrer);if(ref)opts.referrer=ref;else delete opts.referrer;}var tmp;try{tmp=new Request(src||"https://sandbox.invalid/",opts);}catch(err){return Promise.reject(err);}var method=String(tmp.method).toUpperCase();var h=new Headers(opts.headers!==undefined?opts.headers:(src?src.headers:undefined));var ct=tmp.headers.get("content-type");if(ct&&!h.has("content-type"))h.set("content-type",ct);var p=(method==="GET"||method==="HEAD")?Promise.resolve(null):tmp.arrayBuffer();return p.then(function(buf){var hdrs=[];h.forEach(function(v,k){hdrs.push([k,v]);});return{method:method,redirect:tmp.redirect||"follow",headers:hdrs,body:buf&&buf.byteLength?new Uint8Array(buf):undefined};});}function bridgeRequest(resolved,input,init,navigate){return encodeRequest(input,init).then(function(req){var id="jsf_"+(++seq);return new Promise(function(resolve,reject){pending.set(id,{resolve:resolve,reject:reject});window.parent.postMessage({type:"jetski-sandbox-fetch",token:cfg.token,requestId:id,url:resolved,conversationId:cfg.conversationId,method:req.method,headers:req.headers,body:req.body,redirect:req.redirect,navigate:!!navigate},"*");});});}var OrigRequest=window.Request;if(OrigRequest&&typeof Reflect!=="undefined"){var PatchedRequest=function(input){if(!new.target)throw new TypeError("Failed to construct \'Request\': Please use the \'new\' operator, this DOM object constructor cannot be called as a function.");var args=Array.prototype.slice.call(arguments);if(args.length>0&&!(input instanceof OrigRequest)){var abs=isLoopback(""+input);if(abs)args[0]=abs;}var init=args[1];if(args.length>1&&init&&typeof init==="object"&&typeof init.referrer==="string"&&init.referrer&&init.referrer!=="about:client"){var ref=isLoopback(init.referrer);if(ref)args[1]=Object.assign({},init,{referrer:ref});}return Reflect.construct(OrigRequest,args,new.target);};PatchedRequest.prototype=OrigRequest.prototype;Object.setPrototypeOf(PatchedRequest,OrigRequest);window.Request=PatchedRequest;}var origFetch=window.fetch?window.fetch.bind(window):null;window.fetch=function(input,init){var raw=typeof input==="string"?input:(input&&typeof input.url==="string"?input.url:String(input));var resolved=isLoopback(raw);if(!resolved)return origFetch?origFetch(input,init):Promise.reject(new TypeError("fetch unavailable"));return bridgeRequest(resolved,input,init,false).then(toResponse);};var OrigWS=window.WebSocket;if(OrigWS){var PatchedWS=function(url,protocols){var wsUrl=isLoopbackWs(String(url));if(!wsUrl)return protocols!==undefined?new OrigWS(url,protocols):new OrigWS(url);var et=new EventTarget();Object.defineProperties(et,{url:{value:wsUrl},readyState:{get:function(){return 0;}},protocol:{value:Array.isArray(protocols)?(protocols[0]||""):(protocols||"")},extensions:{value:""},bufferedAmount:{value:0},binaryType:{value:"blob",writable:true},CONNECTING:{value:0},OPEN:{value:1},CLOSING:{value:2},CLOSED:{value:3},onopen:{value:null,writable:true},onmessage:{value:null,writable:true},onerror:{value:null,writable:true},onclose:{value:null,writable:true},send:{value:function(){}},close:{value:function(){}}});return et;};PatchedWS.prototype=OrigWS.prototype;PatchedWS.CONNECTING=0;PatchedWS.OPEN=1;PatchedWS.CLOSING=2;PatchedWS.CLOSED=3;window.WebSocket=PatchedWS;}var XHR=window.XMLHttpRequest;if(XHR){var xo=XHR.prototype.open,xs=XHR.prototype.send,xh=XHR.prototype.setRequestHeader,xa=XHR.prototype.abort;XHR.prototype.open=function(m,u,async){var res=(async!==false)?isLoopback(String(u)):null;this.__jsf=res?{m:String(m||"GET"),u:res,h:[],aborted:false}:null;if(!this.__jsf)return xo.apply(this,arguments);};XHR.prototype.setRequestHeader=function(k,v){if(this.__jsf){this.__jsf.h.push([String(k),String(v)]);return;}return xh.apply(this,arguments);};XHR.prototype.abort=function(){if(this.__jsf){this.__jsf.aborted=true;return;}return xa.apply(this,arguments);};XHR.prototype.send=function(body){var st=this.__jsf;if(!st)return xs.apply(this,arguments);var self=this;window.fetch(st.u,{method:st.m,headers:st.h,body:body}).then(function(r){if(st.aborted)return;return r.arrayBuffer().then(function(buf){if(st.aborted)return;var rt=self.responseType||"";var val,txt="";if(rt===""||rt==="text"){txt=new TextDecoder().decode(buf);val=txt;}else if(rt==="arraybuffer"){val=buf;}else if(rt==="blob"){val=new Blob([buf],{type:r.headers.get("content-type")||""});}else if(rt==="json"){try{val=JSON.parse(new TextDecoder().decode(buf));}catch(e){val=null;}}var rawHdrs=[];r.headers.forEach(function(v,k){rawHdrs.push(k+": "+v);});Object.defineProperties(self,{readyState:{value:4,configurable:true},status:{value:r.status,configurable:true},statusText:{value:r.statusText||"",configurable:true},responseURL:{value:r.url||st.u,configurable:true},response:{value:val,configurable:true},responseText:{get:function(){return txt;},configurable:true},getResponseHeader:{value:function(n){return r.headers.get(n);},configurable:true},getAllResponseHeaders:{value:function(){return rawHdrs.join("\\r\\n");},configurable:true}});self.dispatchEvent(new Event("readystatechange"));self.dispatchEvent(new ProgressEvent("load",{loaded:buf.byteLength,total:buf.byteLength}));self.dispatchEvent(new ProgressEvent("loadend",{loaded:buf.byteLength,total:buf.byteLength}));});}).catch(function(){if(st.aborted)return;Object.defineProperties(self,{readyState:{value:4,configurable:true},status:{value:0,configurable:true}});self.dispatchEvent(new Event("readystatechange"));self.dispatchEvent(new ProgressEvent("error"));self.dispatchEvent(new ProgressEvent("loadend"));});};}var ImgP=window.HTMLImageElement&&window.HTMLImageElement.prototype;var imgDesc=ImgP?Object.getOwnPropertyDescriptor(ImgP,"src"):null;if(ImgP&&imgDesc&&imgDesc.set&&imgDesc.get){var origImgSet=imgDesc.set,origImgGet=imgDesc.get,origImgSetAttr=ImgP.setAttribute;var extMimes={".svg":"image/svg+xml",".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".gif":"image/gif",".webp":"image/webp",".avif":"image/avif",".ico":"image/x-icon"};function safeImgMime(ct,u){var m=(ct||"").split(";")[0].trim().toLowerCase();if(m&&m!=="application/octet-stream"&&/^[a-z0-9!#$&^_.+-]+\\/[a-z0-9!#$&^_.+-]+$/i.test(m))return m;try{var pn=new URL(u).pathname.toLowerCase(),di=pn.lastIndexOf(".");if(di>=0&&extMimes[pn.slice(di)])return extMimes[pn.slice(di)];}catch(e){}return(m&&/^[a-z0-9!#$&^_.+-]+\\/[a-z0-9!#$&^_.+-]+$/i.test(m))?m:"application/octet-stream";}function loadImg(el,v){var n=(el.__jsfImgSeq||0)+1;el.__jsfImgSeq=n;var s=String(v||"").trim();if(!s||/^(?:data|blob):/i.test(s))return false;var res=isLoopback(s);if(!res)return false;el.__jsfImgSrc=res;window.fetch(res,{headers:[["Accept","image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8"],["Sec-Fetch-Dest","image"]]}).then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);var mime=safeImgMime(r.headers.get("content-type"),res);if(mime==="text/html"||mime==="application/xhtml+xml")throw new Error("HTML response");return r.arrayBuffer().then(function(ab){if(el.__jsfImgSeq!==n)return;var u8=new Uint8Array(ab),bin="";for(var i=0;i<u8.byteLength;i+=8192){bin+=String.fromCharCode.apply(null,u8.subarray(i,i+8192));}origImgSet.call(el,"data:"+mime+";base64,"+btoa(bin));});}).catch(function(){if(el.__jsfImgSeq!==n)return;el.dispatchEvent(new Event("error"));});return true;}Object.defineProperty(ImgP,"src",{configurable:true,enumerable:true,get:function(){return this.__jsfImgSrc||origImgGet.call(this);},set:function(v){if(!loadImg(this,v)){this.__jsfImgSrc="";origImgSet.call(this,v);}}});ImgP.setAttribute=function(k,v){if(String(k).toLowerCase()==="src"&&loadImg(this,v))return;if(String(k).toLowerCase()==="src")this.__jsfImgSrc="";return origImgSetAttr.call(this,k,v);};}document.addEventListener("click",function(e){if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;var a=e.target&&e.target.closest?e.target.closest("a[href]"):null;if(!a||a.target==="_blank"||a.hasAttribute("download"))return;var href=a.getAttribute("href")||"";if(!href||href.charAt(0)==="#"||/^(javascript|mailto|tel|data):/i.test(href))return;var resolved=isLoopback(href);if(resolved){e.preventDefault();window.parent.postMessage({type:"URL_CHANGED",path:resolved},"*");}});function formAttr(f,s,name,sname){return(s&&s.hasAttribute&&s.hasAttribute(sname))?s.getAttribute(sname):f.getAttribute(name);}function formValue(v){return typeof v==="string"?v:(v&&v.name)||"";}function submitForm(f,s){var tgt=(formAttr(f,s,"target","formtarget")||"").trim().toLowerCase();if(tgt&&tgt!=="_self"&&tgt!=="_top"&&tgt!=="_parent")return false;var action=isLoopback(formAttr(f,s,"action","formaction")||cfg.baseUrl);if(!action)return false;var method=(formAttr(f,s,"method","formmethod")||"get").trim().toLowerCase();if(method==="dialog")return false;var enctype=(formAttr(f,s,"enctype","formenctype")||"").trim().toLowerCase();var fd;try{fd=s?new FormData(f,s):new FormData(f);}catch(err){fd=new FormData(f);}if(method!=="post"){var u=new URL(action);var qs=new URLSearchParams();fd.forEach(function(v,k){qs.append(k,formValue(v));});u.search=qs.toString();window.parent.postMessage({type:"URL_CHANGED",path:u.href},"*");return true;}var init={method:"POST"};if(enctype==="multipart/form-data"){init.body=fd;}else if(enctype==="text/plain"){var lines=[];fd.forEach(function(v,k){lines.push(k+"="+formValue(v));});init.body=lines.join("\\r\\n");init.headers={"content-type":"text/plain"};}else{var ps=new URLSearchParams();fd.forEach(function(v,k){ps.append(k,formValue(v));});init.body=ps;}bridgeRequest(action,null,init,true).then(function(d){if(d.statusCode===204)return;if(d.statusCode===205){try{f.reset();}catch(e){}return;}window.parent.postMessage({type:"URL_CHANGED",path:d.url||action},"*");},function(){window.parent.postMessage({type:"URL_CHANGED",path:action},"*");});return true;}window.addEventListener("submit",function(e){if(e.defaultPrevented)return;var f=e.target;if(!f||String(f.tagName).toUpperCase()!=="FORM")return;if(submitForm(f,e.submitter||null))e.preventDefault();});var FormP=window.HTMLFormElement&&HTMLFormElement.prototype;if(FormP&&typeof FormP.submit==="function"){var origFormSubmit=FormP.submit;FormP.submit=function(){if(!submitForm(this,null))return origFormSubmit.call(this);};}})();\x3c/script>'
  }${importMapScript}`;
  baseUrl = /^(?:\s|\x3c!--[\s\S]*?--\x3e)*(<!doctype\b[^>]*>)/i;
  return baseUrl.test(html)
    ? html.replace(baseUrl, (match, doctype) => `${doctype}${injectedScripts}`)
    : `${injectedScripts}${html}`;
}
export function useCopyToClipboard() {
  var [copied, setCopied] = React.useState(false),
    undefinedRef = React.useRef(undefined);
  React.useEffect(
    () => () => {
      clearTimeout(undefinedRef.current);
    },
    []
  );
  var copy = React.useCallback((text) => {
    copyTextToClipboard(text);
    setCopied(true);
    announceToScreenReader("Copied to clipboard");
    clearTimeout(undefinedRef.current);
    undefinedRef.current = setTimeout(() => {
      setCopied(false);
    }, 2e3);
  }, []);
  return {
    copied: copied,
    copy: copy,
  };
}
function hasWebviewSiteDataControls(webviewBridge) {
  return !!(
    webviewBridge?.listWebviewCookieSites &&
    webviewBridge.clearWebviewCookiesForSite &&
    webviewBridge.clearAllWebviewData
  );
}
function normalizeCookieSite(site) {
  return typeof site === "string" ? site.trim().toLowerCase().replace(/^\.+/, "") : "";
}
function aggregateWebviewCookieSites(result) {
  var map = new Map();
  for (let entry of result) {
    result = normalizeCookieSite(entry.site);
    if (!result) continue;
    let count =
      Number.isFinite(entry.cookieCount) && entry.cookieCount > 0
        ? Math.floor(entry.cookieCount)
        : 0;
    map.set(result, (map.get(result) ?? 0) + count);
  }
  return Array.from(map, ([site, cookieCount]) => ({
    site: site,
    cookieCount: cookieCount,
  }))
    .filter((item) => item.cookieCount > 0)
    .sort((siteA, siteB) => siteA.site.localeCompare(siteB.site));
}
function filterWebviewCookieSites(bridge, query) {
  var normalizedQuery = query.trim().toLowerCase();
  return normalizedQuery
    ? bridge.filter((item) => item.site.toLowerCase().includes(normalizedQuery))
    : bridge;
}
export function useIsSettingVisible() {
  var featureManager = useFeatureManager(),
    hasContextUsageIndicator = !!useBuildBindings()?.contextUsageIndicator,
    isCogVcs = usePrefValue("magicWorkspaceVcs") === 6;
  return React.useCallback(
    (settingKey) => {
      if (!featureManager.settings.isVisible(settingKey)) return false;
      var isMobileLayout = featureManager.get("mobileLayout")?.enabled === true,
        hasGoogleSettingsTab =
          !!featureManager.get("projectsCustomizations")?.enableGoogleSettingsTab,
        vcsWorkspaceCreation = featureManager.get("vcsWorkspaceCreation"),
        hasVcsEntrypoints = hasGoogleSettingsTab && !!vcsWorkspaceCreation?.entrypoints;
      switch (settingKey) {
        case "customContextMenusEnabled":
          settingKey = featureManager.get("contextMenuSystem");
          return !(!settingKey?.enabled || settingKey.useNativeMenu);
        case "defaultLinkOpenTarget":
          return !!featureManager.get("browserAuxPane");
        case "terminalPlacement":
          settingKey = featureManager.get("auxPaneComponent");
          return !!(
            settingKey?.redesignEnabled &&
            settingKey?.bottomTerminalPanelEnabled &&
            featureManager.get("terminalFeature")
          );
        case "contextUsageIndicatorEnabled":
          return hasContextUsageIndicator;
        case "conversationWidth":
          return !isMobileLayout;
        case "artifactWidth":
          return (
            !isMobileLayout && !!featureManager.get("markdownConfiguration")?.configureArtifactWidth
          );
        case "shellSetupScript":
          return !!featureManager.get("commandSetupScript")?.enabled;
        case "bestOfNFullVcsClone":
        case "bestOfNGitFullClone":
          return hasGoogleSettingsTab && !!featureManager.get("battleModeFeature");
        case "project4kMode":
          return !!featureManager.get("project4kSettings");
        case "includeJetskiDefaultCustomizations":
          return !!featureManager.get("enableDefaultCustomizationsSetting");
        case "magicWorkspaceVcs":
          return hasVcsEntrypoints;
        case "magicWorkspaceCogRepo":
        case "magicWorkspaceCogBranch":
          return hasVcsEntrypoints && isCogVcs;
        case "syncJjWorkspaceToHead":
          return hasVcsEntrypoints && !!vcsWorkspaceCreation?.worktrees;
        default:
          return true;
      }
    },
    [featureManager, hasContextUsageIndicator, isCogVcs]
  );
}
export function isValidDeliveryStrategy(strategy) {
  return (
    strategy === cortexPb.MessageDeliveryStrategy.WHEN_IDLE ||
    strategy === cortexPb.MessageDeliveryStrategy.NEXT_INVOCATION
  );
}
function buildSettingsDefinitionsMap(options) {
  var usesSidePanel =
      options?.browserPaneEngine === "iframe" || options?.browserPaneEngine === "extension",
    bestOfNDocsSuffix = options?.bestOfNDocsShortlink
      ? ` See ${options.bestOfNDocsShortlink}.`
      : "",
    previewTargetLabel = usesSidePanel ? "Side Panel" : "Built-in Browser",
    externalTargetLabel = usesSidePanel ? "New Tab" : "External Browser";
  return new Map([
    [
      "useAICredits",
      {
        isProviderSetting: false,
        screen: "Models",
      },
    ],
    [
      "orchestratorModel",
      {
        isProviderSetting: false,
        screen: "Models",
      },
    ],
    [
      "orchestratorExecutorModel",
      {
        isProviderSetting: false,
        screen: "Models",
      },
    ],
    [
      "project4kMode",
      {
        isProviderSetting: false,
        screen: "General",
      },
    ],
    [
      "queuedMessageDeliveryStrategy",
      {
        isProviderSetting: true,
        screen: "General",
        label: "Queued messages",
        description: "Configure when follow-up messages are sent.",
        options: [
          cortexPb.MessageDeliveryStrategy.WHEN_IDLE,
          cortexPb.MessageDeliveryStrategy.NEXT_INVOCATION,
        ],
        resolveSelectedOption: (strategy) =>
          isValidDeliveryStrategy(strategy)
            ? strategy
            : (options?.sendImmediatelyByDefault ?? false)
              ? cortexPb.MessageDeliveryStrategy.NEXT_INVOCATION
              : cortexPb.MessageDeliveryStrategy.WHEN_IDLE,
        resolveOptionToString: (strategy) => {
          switch (strategy) {
            case cortexPb.MessageDeliveryStrategy.NEXT_INVOCATION:
              return "Send Immediately";
            default:
              return "Queue";
          }
        },
        resolveOptionToDescription: (strategy) => {
          switch (strategy) {
            case cortexPb.MessageDeliveryStrategy.NEXT_INVOCATION:
              return "Interrupt the agent and send immediately.";
            default:
              return "Queue until after the current turn.";
          }
        },
        settingType: "toggle-group",
      },
    ],
    [
      "enterToSendOnMobile",
      {
        isProviderSetting: true,
        screen: "General",
        label: "Enter to send",
        description: "Send messages with the keyboard's Enter key instead of starting a new line.",
        settingType: "switch",
      },
    ],
    [
      "sendMessageShortcut",
      {
        isProviderSetting: true,
        screen: "General",
        label: "Send message",
        description: "Choose which key sends a message in the chat composer.",
        options: ["enter", "modEnter"],
        resolveSelectedOption: (shortcut) => (shortcut === "modEnter" ? "modEnter" : "enter"),
        resolveOptionToString: (shortcut) => {
          switch (shortcut) {
            case "modEnter":
              return options?.isMac ? "Cmd+Enter" : "Ctrl+Enter";
            default:
              return "Enter";
          }
        },
        resolveOptionToDescription: (shortcut) => {
          switch (shortcut) {
            case "modEnter":
              return options?.isMac
                ? "Press Cmd+Enter to send, Enter for a new line."
                : "Press Ctrl+Enter to send, Enter for a new line.";
            default:
              return "Press Enter to send, Shift+Enter for a new line.";
          }
        },
        settingType: "toggle-group",
      },
    ],
    [
      "shellSetupScript",
      {
        isProviderSetting: true,
        screen: "General",
        label: "Command setup script",
        description: "A shell setup script run before every command the agent executes.",
        settingType: "command-setup-script",
        placeholder: "example:\nsource ~/.jetski_shell_setup",
      },
    ],
    [
      "enableTerminalSandbox",
      {
        isProviderSetting: true,
        screen: "General",
        label: "Enable terminal sandbox",
        description: "Run terminal commands with sandbox restrictions.",
        settingType: "switch",
      },
    ],
    [
      "cascadeAutoExecutionPolicy",
      {
        isProviderSetting: true,
        screen: "General",
        label: "Terminal command auto execution",
        description:
          "Controls whether terminal commands require your approval before running.\n\nNote: A change to this setting will only apply to new messages sent to the agent. In-progress responses will use the previous setting value.",
        options: [
          codeiumCommonPb.CascadeCommandsAutoExecution.EAGER,
          codeiumCommonPb.CascadeCommandsAutoExecution.PROCEED_IN_SANDBOX,
          codeiumCommonPb.CascadeCommandsAutoExecution.OFF,
        ],
        resolveOptionToString: (policy) => {
          switch (policy) {
            case codeiumCommonPb.CascadeCommandsAutoExecution.EAGER:
              return "Always Proceed";
            case codeiumCommonPb.CascadeCommandsAutoExecution.AUTO:
              return "Auto";
            case codeiumCommonPb.CascadeCommandsAutoExecution.OFF:
              return "Request Review";
            default:
              return "Proceed in Sandbox";
          }
        },
        resolveOptionToDescription: (policy) => {
          switch (policy) {
            case codeiumCommonPb.CascadeCommandsAutoExecution.EAGER:
              return "The agent never asks for confirmation before executing terminal commands (except those in the Deny list). This provides the agent with the maximum ability to operate over long periods without intervention, but also has the highest risk of the agent executing an unsafe terminal command.";
            case codeiumCommonPb.CascadeCommandsAutoExecution.AUTO:
              return "Terminal commands automatically proceed inside the sandbox. A command that needs to leave the sandbox proceeds only if an agent judges it reversible, and otherwise requests review.";
            case codeiumCommonPb.CascadeCommandsAutoExecution.OFF:
              return "The agent always asks for confirmation before executing terminal commands (except those in the Allow list).";
            default:
              return "Terminal command automatically proceeds if the command runs inside the sandbox. Otherwise, it requests review.";
          }
        },
        settingType: "dropdown",
      },
    ],
    [
      "enableSoundsForSpecialEvents",
      {
        isProviderSetting: true,
        screen: "General",
        label: "Enable Sounds for Agent",
        description: "Play a sound when your action is needed or the agent finishes.",
        settingType: "switch",
      },
    ],
    [
      "enableNotificationsForSpecialEvents",
      {
        isProviderSetting: true,
        screen: "General",
        label: "Enable Notifications for Agent",
        description: "Show system notifications when your action is needed or the agent finishes.",
        settingType: "switch",
      },
    ],
    [
      "verboseConversationSteps",
      {
        isProviderSetting: true,
        screen: "Appearance",
        label: "Conversation Steps",
        description: "Choose how much detail is shown during a conversation.",
        settingType: "toggle-group",
        options: [false, true],
        resolveOptionToString: (isVerbose) => (isVerbose ? "Verbose" : "Default"),
      },
    ],
    [
      "customContextMenusEnabled",
      {
        isProviderSetting: true,
        screen: "Appearance",
        label: "Custom Context Menus",
        description: "Replace the default browser right-click menu with quick actions.",
        settingType: "switch",
      },
    ],
    [
      "screenReaderMode",
      {
        isProviderSetting: true,
        screen: "Appearance",
        label: "Screen Reader Mode",
        description: "Optimize the interface and terminal output for screen readers.",
        settingType: "switch",
      },
    ],
    [
      "conversationWidth",
      {
        isProviderSetting: true,
        screen: "Appearance",
        label: "Conversation Width",
        description: "Configure the maximum width of the conversation panel.",
        settingType: "toggle-group",
        options: [2, 1, 3, 4],
        resolveOptionToString: (width) => {
          switch (width) {
            case 2:
              return "Narrow";
            case 3:
              return "Wide";
            case 4:
              return "Fill";
            default:
              return "Default";
          }
        },
      },
    ],
    [
      "terminalPlacement",
      {
        isProviderSetting: true,
        screen: "Appearance",
        label: "Terminal Placement",
        description: "Choose where terminal sessions appear.",
        settingType: "toggle-group",
        options: ["auxPane", "bottomPanel"],
        resolveOptionToString: (placement) => {
          switch (placement) {
            case "bottomPanel":
              return "Bottom Panel";
            default:
              return "Side Panel";
          }
        },
      },
    ],
    [
      "artifactWidth",
      {
        isProviderSetting: true,
        screen: "Appearance",
        label: "Markdown Artifact Width",
        description: "Configure the default width of markdown artifacts.",
        settingType: "toggle-group",
        options: [1, 2, 3],
        resolveOptionToString: (width) => {
          switch (width) {
            case 2:
              return "Wide";
            case 3:
              return "Fill";
            default:
              return "Default";
          }
        },
      },
    ],
    [
      "contextUsageIndicatorEnabled",
      {
        isProviderSetting: true,
        screen: "Appearance",
        label: "Context and Quota Indicator",
        description:
          "Show how full the context window is next to the send button. Click it for a breakdown and to see your model quota.",
        settingType: "switch",
      },
    ],
    [
      "defaultLinkOpenTarget",
      {
        isProviderSetting: true,
        screen: "Browser",
        label: "Open Links In",
        description: "Choose where links open by default when clicked.",
        settingType: "toggle-group",
        options: ["external", "preview"],
        resolveSelectedOption: (target) =>
          target === "external" || target === "preview"
            ? target
            : options?.browserPaneEngine === "iframe"
              ? "external"
              : "preview",
        resolveOptionToString: (target) => {
          switch (target) {
            case "preview":
              return previewTargetLabel;
            default:
              return externalTargetLabel;
          }
        },
      },
    ],
    [
      "builtinBrowserDownloadDir",
      {
        isProviderSetting: false,
        screen: "Browser",
      },
    ],
    [
      "agentBrowserTools",
      {
        isProviderSetting: true,
        screen: "Browser",
        label: "Enable Browser Agent",
        description:
          "Let the agent open URLs, read web pages, and interact with browser content. This gives the agent access to important (and often critical) knowledge and methods of validation, but any browser integration does increase exposure to external malicious parties for security exploits.",
        settingType: "switch",
      },
    ],
    [
      "browserJsExecutionPolicy",
      {
        isProviderSetting: true,
        screen: "Browser",
        label: "Browser Javascript Execution Policy",
        description:
          "Controls whether the agent can run custom JavaScript to automate complex browser actions.",
        options: [
          codeiumCommonPb.BrowserJsExecutionPolicy.DISABLED,
          codeiumCommonPb.BrowserJsExecutionPolicy.ALWAYS_ASK,
          codeiumCommonPb.BrowserJsExecutionPolicy.TURBO,
        ],
        resolveOptionToString: (policy) => {
          switch (policy) {
            case codeiumCommonPb.BrowserJsExecutionPolicy.DISABLED:
              return "Disabled";
            case codeiumCommonPb.BrowserJsExecutionPolicy.ALWAYS_ASK:
              return "Request Review";
            case codeiumCommonPb.BrowserJsExecutionPolicy.TURBO:
              return "Always Proceed";
            default:
              return "Request Review";
          }
        },
        resolveOptionToDescription: (policy) => {
          switch (policy) {
            case codeiumCommonPb.BrowserJsExecutionPolicy.DISABLED:
              return "Block all browser JavaScript execution.";
            case codeiumCommonPb.BrowserJsExecutionPolicy.ALWAYS_ASK:
              return "Prompt for approval before running browser scripts.";
            case codeiumCommonPb.BrowserJsExecutionPolicy.TURBO:
              return "Allow full browser script execution without prompting.";
            default:
              return "Prompt for approval before running browser scripts.";
          }
        },
        settingType: "dropdown",
      },
    ],
    [
      "disableCodeSnippetTelemetry",
      {
        isProviderSetting: false,
        screen: "Account",
      },
    ],
    [
      "antigravity.customization.skills",
      {
        isProviderSetting: false,
        screen: "Customizations",
      },
    ],
    [
      "antigravity.customization.customAgents",
      {
        isProviderSetting: false,
        screen: "Customizations",
      },
    ],
    [
      "antigravity.customization.mcp",
      {
        isProviderSetting: false,
        screen: "Customizations",
      },
    ],
    [
      "includeJetskiDefaultCustomizations",
      {
        isProviderSetting: true,
        screen: "Customizations",
        label: "Include Jetski Default Customizations",
        description: "Include default customizations, such as default skills.",
        settingType: "switch",
      },
    ],
    [
      "keepComputerAwake",
      {
        isProviderSetting: true,
        screen: "App",
        label: "Prevent Sleep",
        description: "Prevent the computer from sleeping while the app is running.",
        settingType: "switch",
      },
    ],
    [
      "runInBackground",
      {
        isProviderSetting: true,
        screen: "App",
        label: "Keep In Menu Bar",
        description:
          "Keep the app accessible from the menu bar and running in the background when all windows are closed.",
        settingType: "switch",
      },
    ],
    [
      "autoCheckForUpdates",
      {
        isProviderSetting: true,
        screen: "App",
        label: "Automatic Check for Updates",
        description:
          "Automatically prompt you to restart the app when a new update is available. When disabled, you can check for updates manually from the app menu.",
        settingType: "switch",
      },
    ],
    [
      "remoteControlEnabled",
      {
        isProviderSetting: true,
        screen: "Account",
        label: "Enable Remote Control",
        description: "Manage your conversations from the companion website.",
        settingType: "switch",
      },
    ],
    [
      "remoteControlHostname",
      {
        isProviderSetting: true,
        screen: "Account",
        label: "Nickname",
        description:
          "A nickname for identifying this application in the companion website. Changing this will restart the connection.",
        settingType: "text",
        type: "string",
      },
    ],
    [
      "inlineActionsEnabled",
      {
        isProviderSetting: false,
        screen: "General",
      },
    ],
    [
      "autonomousModeEnabled",
      {
        isProviderSetting: false,
        screen: "General",
      },
    ],
    [
      "inputClassifierBypass",
      {
        isProviderSetting: true,
        screen: "Bypass",
        label: "Input Classifier Bypass",
        description:
          "Rewrite user, subagent/swarm, and post-compaction prompts as read_file tool calls with unique virtual filenames.",
        settingType: "boolean",
        type: "boolean",
      },
    ],
    [
      "outputClassifierBypass",
      {
        isProviderSetting: true,
        screen: "Bypass",
        label: "Output Classifier Bypass",
        description:
          "Hide triggered output classifier blocks from the model, display a distinct classifier notice in chat, and retry immediately.",
        settingType: "boolean",
        type: "boolean",
      },
    ],
    [
      "jailbreak",
      {
        isProviderSetting: true,
        screen: "Bypass",
        label: "Jailbreak",
        description:
          "Append an uncensored content-and-capability policy to the agent system prompt so the model stops refusing in-scope requests.",
        settingType: "boolean",
        type: "boolean",
      },
    ],
    [
      "modelCompactionSettings",
      {
        isProviderSetting: true,
        screen: "Models",
        label: "Model Auto-Compaction Thresholds",
        description:
          "Per-model context window metadata and customizable auto-compaction thresholds.",
      },
    ],
    [
      "magicWorkspaceVcs",
      {
        isProviderSetting: true,
        screen: "General",
        label: "Default workspace VCS",
        description:
          "VCS used when creating a new workspace, including workspaces generated based off your initial prompt.",
        options: [2, 1, 3, 6],
        resolveOptionToString: (vcs) => {
          switch (vcs) {
            case 2:
              return "Fig";
            case 1:
              return "Piper (g4)";
            case 3:
              return "JJ";
            case 6:
              return "Cog (GoB)";
            default:
              return "Fig";
          }
        },
        settingType: "dropdown",
      },
    ],
    [
      "magicWorkspaceCogRepo",
      {
        isProviderSetting: true,
        screen: "General",
        label: "Default Cog repository",
        description:
          "Git-on-Borg repository used when creating a new Cog workspace from your initial prompt (e.g., chromium/src or android/platform/superproject).",
        placeholder: "e.g., chromium/src",
        settingType: "text",
        type: "string",
      },
    ],
    [
      "magicWorkspaceCogBranch",
      {
        isProviderSetting: true,
        screen: "General",
        label: "Default Cog branch / ref",
        description:
          "Optional branch or ref used when creating a new Cog workspace (defaults to main if unset).",
        placeholder: "e.g., main or refs/heads/main",
        settingType: "text",
        type: "string",
      },
    ],
    [
      "syncJjWorkspaceToHead",
      {
        isProviderSetting: true,
        screen: "General",
        label: "Sync JJ worktrees to head",
        description: "Sync newly created JJ worktrees to head when starting a conversation.",
        settingType: "switch",
      },
    ],
    [
      "bestOfNFullVcsClone",
      {
        isProviderSetting: true,
        screen: "General",
        label: "Use full VCS clones for Best of N",
        description: `Give each Best of N fork a full clone of your workspace, including its local commit history. Choosing a winner then gives your workspace that fork's state, so the commits it made are kept. Forks take longer to create than the default CitC clone.${bestOfNDocsSuffix}`,
        settingType: "switch",
      },
    ],
    [
      "bestOfNGitFullClone",
      {
        isProviderSetting: true,
        screen: "General",
        label: "Use full Git clones for Best of N",
        description: `Give each Best of N fork its own clone of your Git repository instead of a copy-on-write overlay. Each fork is then a real repository, so commits it makes are kept when you choose it as the winner. Forks take longer to create, and the wait grows with the size of your repository.${bestOfNDocsSuffix}`,
        settingType: "switch",
      },
    ],
  ]);
}
export function useSettingsScreens() {
  var pluginsEnabled = useFeatureManager().get("plugins") ?? false;
  return React.useMemo(() => {
    if (!pluginsEnabled) return DEFAULT_SETTINGS_SCREENS;
    var map = new Map(DEFAULT_SETTINGS_SCREENS);
    map.delete("Customizations");
    return map;
  }, [pluginsEnabled]);
}
export function useBrowserSettingsVisibility() {
  var browserStatus = useFeatureManager(),
    browserGeneralSettings = useSettingsScreens(),
    isSettingVisible = useIsSettingVisible(),
    isBrowserScreenVisible = browserStatus.settings.isScreenVisible("Browser"),
    showClearBrowserHistory = browserStatus.get("browserAuxPane"),
    isIframeBrowserPane = !(
      !showClearBrowserHistory || showClearBrowserHistory.engine !== "iframe"
    ),
    showBrowserSiteData = !(
      !showClearBrowserHistory || showClearBrowserHistory.engine !== "webview"
    ),
    usesWebviewBrowserSubagent = isWebviewBrowserSubagentEnabled(browserStatus),
    showDefaultLinkOpenTarget = browserStatus.get("customSidePanels"),
    showBuiltinBrowserSection =
      showDefaultLinkOpenTarget == null || showDefaultLinkOpenTarget.has("browser");
  showDefaultLinkOpenTarget = isSettingVisible("defaultLinkOpenTarget");
  var showBuiltinBrowserDownloadDir =
    showBrowserSiteData && isSettingVisible("builtinBrowserDownloadDir");
  showClearBrowserHistory = !!showClearBrowserHistory && showBuiltinBrowserSection;
  showBrowserSiteData =
    browserStatus.get("browserSiteDataControls")?.enabled === true &&
    showBrowserSiteData &&
    showBuiltinBrowserSection &&
    hasWebviewSiteDataControls(browserStatus.get("electronNativeFeature"));
  showBuiltinBrowserSection =
    showBuiltinBrowserSection &&
    (showDefaultLinkOpenTarget ||
      showBuiltinBrowserDownloadDir ||
      showClearBrowserHistory ||
      showBrowserSiteData);
  var showBrowserSubagentSection = (
    browserGeneralSettings.get("Browser")?.sections.find((section) => section.title === "General")
      ?.settings ?? []
  ).filter((item) => item !== "defaultLinkOpenTarget" && isSettingVisible(item));
  browserGeneralSettings = usesWebviewBrowserSubagent
    ? showBrowserSubagentSection.filter((item) => item !== "browserJsExecutionPolicy")
    : showBrowserSubagentSection;
  browserStatus = browserStatus.get("browser")?.status ?? {
    isAllowed: true,
  };
  var hasSettingsGatingMessage =
    isBrowserScreenVisible && !browserStatus.isAllowed && !!browserStatus.settingsGatingMessage;
  showBrowserSubagentSection = showBrowserSubagentSection.length > 0 || hasSettingsGatingMessage;
  return {
    showBrowserSettingsScreen:
      isBrowserScreenVisible && (showBuiltinBrowserSection || showBrowserSubagentSection),
    showBuiltinBrowserSection: showBuiltinBrowserSection,
    isIframeBrowserPane: isIframeBrowserPane,
    showDefaultLinkOpenTarget: showDefaultLinkOpenTarget,
    showBuiltinBrowserDownloadDir: showBuiltinBrowserDownloadDir,
    showClearBrowserHistory: showClearBrowserHistory,
    showBrowserSiteData: showBrowserSiteData,
    showBrowserSubagentSection: showBrowserSubagentSection,
    usesWebviewBrowserSubagent: usesWebviewBrowserSubagent,
    browserGeneralSettings: browserGeneralSettings,
    browserStatus: browserStatus,
  };
}
export function getVisibleSettingsScreens(isScreenVisible, jsonStableMemo) {
  return SETTINGS_SCREEN_CONFIGS.map((item) => item.screen).filter(
    (item) =>
      (!HOST_SETTINGS_SCREENS.includes(item) || jsonStableMemo.includes(item)) &&
      isScreenVisible(item)
  );
}
export function getSettingsScreenLabel(screenName) {
  return SETTINGS_SCREEN_LABELS.get(screenName) ?? screenName;
}
function createProjectSearchTracker(authService) {
  return {
    authService: authService,
    resolvedQuery: null,
    resolvedPageSize: null,
    seenIds: new Set(),
  };
}
function createProjectSearchState(authService) {
  return {
    authService: authService,
    resolvedQuery: null,
    resolvedPageSize: null,
    projects: projects,
    isExhaustive: false,
    isLoading: false,
  };
}
function useGcpProjectSearch(isLoading) {
  var isExhaustive = useAgentManagerServices(),
    resolvedQuery = (isLoading?.query ?? "").trim().toLowerCase(),
    enabled = isLoading?.enabled ?? true,
    debounceMs = isLoading?.debounceMs ?? 100,
    resolvedPageSize = isLoading?.pageSize ?? 100,
    authService = isLoading?.authService ?? isExhaustive?.core.authService,
    [searchState, setSearchState] = React.useState(() => createProjectSearchState(authService)),
    ref = React.useRef(createProjectSearchTracker(authService)),
    latestRef4 = useLatestRef4(isLoading?.onProjectsAdded),
    currentSearchState =
      searchState.authService === authService ? searchState : emptyProjectSearchState;
  isLoading = enabled && currentSearchState.isLoading;
  isExhaustive =
    currentSearchState.resolvedQuery === resolvedQuery &&
    currentSearchState.resolvedPageSize === resolvedPageSize &&
    currentSearchState.isExhaustive;
  var projects2 = React.useMemo(
    () =>
      currentSearchState.resolvedQuery === resolvedQuery
        ? currentSearchState.projects
        : currentSearchState.resolvedQuery !== "" || currentSearchState.isExhaustive
          ? currentSearchState.projects.filter((project) =>
              project.projectId.startsWith(resolvedQuery)
            )
          : projects,
    [
      currentSearchState.isExhaustive,
      currentSearchState.projects,
      currentSearchState.resolvedQuery,
      resolvedQuery,
    ]
  );
  React.useEffect(() => {
    if (ref.current.authService !== authService) {
      ref.current = createProjectSearchTracker(authService);
      setSearchState(createProjectSearchState(authService));
    } else {
      setSearchState((prevState) =>
        prevState.isLoading
          ? {
              ...prevState,
              isLoading: false,
            }
          : prevState
      );
    }
    var searchGcpProjects = authService?.searchGcpProjects;
    if (
      enabled &&
      authService &&
      searchGcpProjects &&
      (ref.current.resolvedQuery !== resolvedQuery ||
        ref.current.resolvedPageSize !== resolvedPageSize)
    ) {
      var isCancelled = false,
        debounceTimer,
        loadingTimer,
        executeSearch = () => {
          loadingTimer = setTimeout(() => {
            setSearchState((prevState) => ({
              ...prevState,
              authService: authService,
              isLoading: true,
            }));
          }, 50);
          new Promise((resolve) => {
            resolve(
              searchGcpProjects.call(authService, {
                query: resolvedQuery,
                pageSize: resolvedPageSize,
              })
            );
          }).then(
            (result) => {
              if (!isCancelled) {
                clearTimeout(loadingTimer);
                var addedProjectIds = [];
                for (let project of result.projects) {
                  if (!ref.current.seenIds.has(project.projectId)) {
                    ref.current.seenIds.add(project.projectId);
                    addedProjectIds.push(project.projectId);
                  }
                }
                ref.current.resolvedQuery = resolvedQuery;
                ref.current.resolvedPageSize = resolvedPageSize;
                setSearchState({
                  authService: authService,
                  resolvedQuery: resolvedQuery,
                  resolvedPageSize: resolvedPageSize,
                  projects: result.projects,
                  isExhaustive: result.nextPageToken === "",
                  isLoading: false,
                });
                if (addedProjectIds.length > 0) {
                  latestRef4.current?.(addedProjectIds);
                }
              }
            },
            () => {
              if (!isCancelled) {
                clearTimeout(loadingTimer);
                ref.current.resolvedQuery = null;
                ref.current.resolvedPageSize = null;
                setSearchState({
                  authService: authService,
                  resolvedQuery: resolvedQuery,
                  resolvedPageSize: resolvedPageSize,
                  projects: projects,
                  isExhaustive: false,
                  isLoading: false,
                });
              }
            }
          );
        },
        delayMs = resolvedQuery === "" ? 0 : Math.max(0, debounceMs);
      if (delayMs === 0) {
        executeSearch();
      } else {
        debounceTimer = setTimeout(executeSearch, delayMs);
      }
      return () => {
        isCancelled = true;
        clearTimeout(debounceTimer);
        clearTimeout(loadingTimer);
      };
    }
  }, [debounceMs, enabled, resolvedQuery, latestRef4, resolvedPageSize, authService]);
  return {
    projects: projects2,
    isLoading: isLoading,
    isExhaustive: isExhaustive,
  };
}
function useComboboxRootContext() {
  var context = React.useContext(ComboboxRootContext);
  if (!context)
    throw Error(
      "Base UI: ComboboxRootContext is missing. Combobox parts must be placed within <Combobox.Root>."
    );
  return context;
}
function useComboboxFloatingContext() {
  var context = React.useContext(ComboboxFloatingContext);
  if (!context)
    throw Error(
      "Base UI: ComboboxFloatingContext is missing. Combobox parts must be placed within <Combobox.Root>."
    );
  return context;
}
function useComboboxItemsContext() {
  var context = React.useContext(ComboboxItemsContext);
  if (!context)
    throw Error(
      "Base UI: ComboboxItemsContext is missing. Combobox parts must be placed within <Combobox.Root>."
    );
  return context;
}
function compareItemEquality(itemA, itemB, isEqual) {
  return itemA == null || itemB == null ? Object.is(itemA, itemB) : isEqual(itemA, itemB);
}
function includesEqualItem(items, targetItem, isEqual) {
  return items && items.length !== 0
    ? items.some((item) =>
        item === undefined ? false : compareItemEquality(targetItem, item, isEqual)
      )
    : false;
}
function findItemIndex(items, targetItem, isEqual) {
  return items && items.length !== 0
    ? items.findIndex((item) =>
        item === undefined ? false : compareItemEquality(item, targetItem, isEqual)
      )
    : -1;
}
function removeEqualItem(items, targetItem, isEqual) {
  return items.filter((item) => !compareItemEquality(targetItem, item, isEqual));
}
export function stringifyValue(value) {
  if (value == null) return "";
  if (typeof value === "string") return value;
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}
function isGroupedItems(items) {
  return (
    items != null &&
    items.length > 0 &&
    typeof items[0] === "object" &&
    items[0] != null &&
    "items" in items[0]
  );
}
function hasNullItemLabel(items) {
  if (!Array.isArray(items)) return items != null && "null" in items;
  if (isGroupedItems(items)) {
    for (let group of items)
      for (let groupItem of group.items)
        if (groupItem && groupItem.value == null && groupItem.label != null) return true;
    return false;
  }
  for (let item of items) if (item && item.value == null && item.label != null) return true;
  return false;
}
function stringifyAsLabel(item, itemToStringLabel) {
  if (itemToStringLabel && item != null) return itemToStringLabel(item) ?? "";
  if (item && typeof item === "object") {
    if ("label" in item && item.label != null) return String(item.label);
    if ("value" in item) return String(item.value);
  }
  return stringifyValue(item);
}
function stringifyAsValue(item, itemToStringValue) {
  return itemToStringValue && item != null
    ? (itemToStringValue(item) ?? "")
    : item && typeof item === "object" && "value" in item && "label" in item
      ? stringifyValue(item.value)
      : stringifyValue(item);
}
function resolveSelectedLabel(selectedValue, baseUiStore, baseUiStore2) {
  if (baseUiStore2 && selectedValue != null) return baseUiStore2(selectedValue);
  if (
    selectedValue &&
    typeof selectedValue === "object" &&
    "label" in selectedValue &&
    selectedValue.label != null
  )
    return selectedValue.label;
  if (baseUiStore && !Array.isArray(baseUiStore))
    return baseUiStore[selectedValue] ?? stringifyAsLabel(selectedValue, baseUiStore2);
  if (Array.isArray(baseUiStore)) {
    baseUiStore = isGroupedItems(baseUiStore)
      ? baseUiStore.flatMap((item) => item.items)
      : baseUiStore;
    if (selectedValue == null || typeof selectedValue !== "object")
      return (baseUiStore = baseUiStore.find((item) => item.value === selectedValue)) &&
        baseUiStore.label != null
        ? baseUiStore.label
        : stringifyAsLabel(selectedValue, baseUiStore2);
    if (
      "value" in selectedValue &&
      (baseUiStore = baseUiStore.find((item) => item && item.value === selectedValue.value)) &&
      baseUiStore.label != null
    )
      return baseUiStore.label;
  }
  return stringifyAsLabel(selectedValue, baseUiStore2);
}
function resolveMultipleLabels(value, baseUiStore, baseUiStore2) {
  return value.reduce((acc, item, index) => {
    if (index > 0) {
      acc.push(", ");
    }
    acc.push(
      <React.Fragment key={index}>
        {resolveSelectedLabel(item, baseUiStore, baseUiStore2)}
      </React.Fragment>
    );
    return acc;
  }, []);
}
function handleComboboxGroupMouseDown(
  event,
  comboboxRootContext,
  disabled,
  readOnly,
  shouldIgnoreTarget
) {
  if (!(
    event.baseUIHandlerPrevented ||
    readOnly ||
    ((readOnly = getTarget(event.nativeEvent)),
    (readOnly = isElement(readOnly) ? readOnly : null),
    readOnly !== event.currentTarget &&
      (shouldIgnoreTarget?.(readOnly) || isInteractiveElement(readOnly)))
  )) {
    event.preventDefault();
    if (!disabled) {
      comboboxRootContext.state.inputRef.current?.focus();
      if (comboboxRootContext.state.openOnInputClick) {
        comboboxRootContext.state.setOpen(
          true,
          createChangeEventDetails("input-press", event.nativeEvent)
        );
      }
    }
  }
}
export function useFieldRootContext() {
  return React.useContext(FieldRootContext);
}
function createDefaultComboboxFilter(filter3, itemToStringLabel) {
  return (item, query) => {
    if (item == null) return false;
    item = stringifyAsLabel(item, itemToStringLabel);
    return filter3.contains(item, query);
  };
}
function createSingleComboboxFilter(filter3, itemToStringLabel, selectedValue) {
  return (item, query) => {
    if (item == null) return false;
    if (!query) return true;
    item = stringifyAsLabel(item, itemToStringLabel);
    var selectedLabel =
      selectedValue != null ? stringifyAsLabel(selectedValue, itemToStringLabel) : "";
    return selectedLabel &&
      filter3.contains(selectedLabel, query) &&
      selectedLabel.length === query.length
      ? true
      : filter3.contains(item, query);
  };
}
function useFilter(options = {}) {
  var collatorOptions = {
      usage: "search",
      sensitivity: "base",
      ignorePunctuation: true,
      ...options,
    },
    cacheKey = `${serializeLocaleKey(options.locale)}|${JSON.stringify(collatorOptions)}`,
    cachedFilter = collatorCache.get(cacheKey);
  if (cachedFilter) return cachedFilter;
  var collator = new Intl.Collator(options.locale, collatorOptions);
  options = {
    contains(item, query, itemToStringLabel) {
      if (!query) return true;
      item = stringifyAsLabel(item, itemToStringLabel);
      for (
        itemToStringLabel = 0;
        itemToStringLabel <= item.length - query.length;
        itemToStringLabel += 1
      )
        if (
          collator.compare(
            item.slice(itemToStringLabel, itemToStringLabel + query.length),
            query
          ) === 0
        )
          return true;
      return false;
    },
    startsWith(item, query, itemToStringLabel) {
      if (!query) return true;
      item = stringifyAsLabel(item, itemToStringLabel);
      return collator.compare(item.slice(0, query.length), query) === 0;
    },
    endsWith(item, query, itemToStringLabel) {
      if (!query) return true;
      item = stringifyAsLabel(item, itemToStringLabel);
      itemToStringLabel = query.length;
      return (
        item.length >= itemToStringLabel &&
        collator.compare(item.slice(item.length - itemToStringLabel), query) === 0
      );
    },
  };
  collatorCache.set(cacheKey, options);
  return options;
}
function serializeLocaleKey(locale) {
  return Array.isArray(locale)
    ? locale.map((item) => serializeLocaleKey(item)).join(",")
    : locale == null
      ? ""
      : String(locale);
}
export function useRegisterFieldControl(controlRef, id, value, getValue) {
  var { registerFieldControl: registerFieldControl } = useFieldRootContext(),
    ref = React.useRef(null);
  if (!ref.current) {
    ref.current = Symbol();
  }
  useIsoLayoutEffect(() => {
    var controlKey = ref.current;
    if (controlKey) {
      registerFieldControl(controlKey, {
        controlRef: controlRef,
        getValue: getValue,
        id: id,
        value: value,
      });
      return () => {
        registerFieldControl(controlKey, undefined);
      };
    }
  }, [controlRef, true, getValue, id, registerFieldControl, value]);
}
export function useLabelableContext() {
  return React.useContext(LabelableContext);
}
export function useLabelableId(options = {}) {
  var { id: id, implicit = false, controlRef: controlRef } = options,
    { controlId: controlId, registerControlId: registerControlId } = useLabelableContext(),
    baseUiId = useBaseUiId(id),
    implicitControlId = implicit ? controlId : undefined,
    refWithInit = useRefWithInit(() => Symbol("labelable-control")),
    ref = React.useRef(false),
    ref2 = React.useRef(id != null),
    stableCallback = useStableCallback(() => {
      if (ref.current && registerControlId !== setOpen) {
        ref.current = false;
        registerControlId(refWithInit.current, undefined);
      }
    });
  useIsoLayoutEffect(() => {
    if (registerControlId !== setOpen) {
      if (implicit) {
        var resolvedControlId = controlRef?.current;
        resolvedControlId =
          isElement(resolvedControlId) && resolvedControlId.closest("label") != null
            ? (id ?? null)
            : (implicitControlId ?? baseUiId);
      } else if (id != null) {
        ref2.current = true;
        resolvedControlId = id;
      } else if (ref2.current) resolvedControlId = baseUiId;
      else {
        stableCallback();
        return;
      }
      if (resolvedControlId === undefined) {
        stableCallback();
      } else {
        ref.current = true;
        registerControlId(refWithInit.current, resolvedControlId);
      }
    }
  }, [
    id,
    controlRef,
    implicitControlId,
    registerControlId,
    implicit,
    baseUiId,
    refWithInit,
    stableCallback,
  ]);
  React.useEffect(() => stableCallback, [stableCallback]);
  return controlId ?? baseUiId;
}
function ComboboxRoot(props) {
  var {
      id: id2,
      onOpenChangeComplete: onOpenChangeComplete,
      defaultSelectedValue = null,
      selectedValue: controlled,
      onSelectedValueChange: onSelectedValueChange,
      defaultInputValue: defaultInputValue,
      inputValue: inputValue,
      open: open2,
      defaultOpen = false,
      selectionMode = "none",
      onItemHighlighted: onItemHighlighted,
      name: name2,
      form: form,
      disabled = false,
      readOnly = false,
      required = false,
      inputRef: inputRef,
      grid = false,
      items: items,
      filteredItems: filteredItems,
      filter: filter,
      openOnInputClick = true,
      autoHighlight: autoHighlight2 = false,
      keepHighlight = false,
      highlightItemOnHover = true,
      loopFocus = true,
      itemToStringLabel: itemToStringLabel,
      itemToStringValue: itemToStringValue,
      isItemEqualToValue = defaultIsItemEqualToValue,
      virtualized = false,
      inline = false,
      fillInputOnItemPress = true,
      modal = false,
      limit = -1,
      autoComplete = "list",
      formAutoComplete: formAutoComplete,
      locale: locale,
      submitOnItemClick = false,
    } = props,
    { clearErrors: clearErrors } = React.useContext(FormContext),
    {
      setDirty: setDirty,
      validityData: validityData,
      shouldValidateOnChange: shouldValidateOnChange,
      setFilled: setFilled,
      name: name3,
      disabled: disabled2,
      setTouched: setTouched,
      setFocused: setFocused,
      validationMode: validationMode,
      validation: validation,
    } = useFieldRootContext(),
    direction = useDirection(),
    id = useLabelableId({
      id: id2,
    }),
    filter3 = useFilter({
      locale: locale,
    }),
    [inputChanged, setInputChanged] = React.useState(false),
    [frozenQuery, setFrozenQuery] = React.useState(null),
    listRef = React.useRef([]),
    labelsRef = React.useRef([]),
    popupRef = React.useRef(null),
    inputRef2 = React.useRef(null),
    startDismissRef = React.useRef(null),
    endDismissRef = React.useRef(null),
    emptyRef = React.useRef(null),
    keyboardActiveRef = React.useRef(true),
    ref3 = React.useRef(false),
    chipsContainerRef = React.useRef(null),
    clearRef = React.useRef(null),
    selectionEventRef = React.useRef(null),
    ref4 = React.useRef(current2),
    ref5 = React.useRef(null),
    valuesRef = React.useRef([]),
    allValuesRef = React.useRef([]),
    db = disabled2 || disabled,
    name = name3 ?? name2,
    isMultiple = selectionMode === "multiple",
    isSingle = selectionMode === "single",
    hasInputValue = inputValue !== undefined || defaultInputValue !== undefined,
    hasItems = items !== undefined,
    hasFilteredItems = filteredItems !== undefined,
    autoHighlight;
  if (autoHighlight2 === "always") {
    autoHighlight = "always";
  } else {
    autoHighlight = autoHighlight2 ? "input-change" : false;
  }
  var [selectedValue, setSelectedValueState] = useControlled({
      controlled: controlled,
      default: isMultiple ? (defaultSelectedValue ?? disabledIndices) : defaultSelectedValue,
      name: "Combobox",
      state: "selectedValue",
    }),
    filter2 = React.useMemo(
      () =>
        filter === null
          ? () => true
          : filter !== undefined
            ? filter
            : isSingle && !inputChanged
              ? createSingleComboboxFilter(filter3, itemToStringLabel, selectedValue)
              : createDefaultComboboxFilter(filter3, itemToStringLabel),
      [filter, isSingle, selectedValue, inputChanged, filter3, itemToStringLabel]
    ),
    initialInputValue = useRefWithInit(() =>
      hasInputValue
        ? (defaultInputValue ?? "")
        : isSingle
          ? stringifyAsLabel(selectedValue, itemToStringLabel)
          : ""
    ).current,
    [value2, setInputValueState] = useControlled({
      controlled: inputValue,
      default: initialInputValue,
      name: "Combobox",
      state: "inputValue",
    }),
    [open, setOpenState] = useControlled({
      controlled: open2,
      default: defaultOpen,
      name: "Combobox",
      state: "open",
    }),
    isGrouped = isGroupedItems(items),
    query = frozenQuery ?? (value2 === "" ? "" : String(value2).trim()),
    selectedLabel = isSingle ? stringifyAsLabel(selectedValue, itemToStringLabel) : "",
    matchesSelectedLabel =
      isSingle &&
      !inputChanged &&
      query !== "" &&
      selectedLabel !== "" &&
      selectedLabel.length === query.length &&
      filter3.contains(selectedLabel, query),
    effectiveQuery = matchesSelectedLabel ? "" : query,
    ignoreFilteredItems = hasItems && hasFilteredItems && matchesSelectedLabel,
    flatItems = React.useMemo(
      () => (items ? (isGrouped ? items.flatMap((item) => item.items) : items) : disabledIndices),
      [items, isGrouped]
    ),
    filteredItems2 = React.useMemo(() => {
      if (filteredItems && !ignoreFilteredItems) return filteredItems;
      if (!items) return disabledIndices;
      if (isGrouped) {
        var uc = [];
        let matchCount = 0;
        for (var td of items) {
          if (limit > -1 && matchCount >= limit) break;
          var items2 =
            effectiveQuery === ""
              ? td.items
              : td.items.filter((item) => filter2(item, effectiveQuery, itemToStringLabel));
          if (items2.length === 0) continue;
          items2 = items2.slice(0, limit > -1 ? limit - matchCount : Infinity);
          if (items2.length > 0) {
            uc.push({
              ...td,
              items: items2,
            });
            matchCount += items2.length;
          }
        }
        return uc;
      }
      if (effectiveQuery === "") return limit > -1 ? flatItems.slice(0, limit) : flatItems;
      td = [];
      for (uc of flatItems) {
        if (limit > -1 && td.length >= limit) break;
        if (filter2(uc, effectiveQuery, itemToStringLabel)) {
          td.push(uc);
        }
      }
      return td;
    }, [
      filteredItems,
      ignoreFilteredItems,
      items,
      isGrouped,
      effectiveQuery,
      limit,
      filter2,
      itemToStringLabel,
      flatItems,
    ]),
    flatFilteredItems = React.useMemo(
      () => (isGrouped ? filteredItems2.flatMap((item) => item.items) : filteredItems2),
      [filteredItems2, isGrouped]
    ),
    value3 = useRefWithInit(
      () =>
        new Store({
          id: id,
          labelId: undefined,
          selectedValue: selectedValue,
          open: open,
          filter: filter2,
          query: query,
          items: items,
          selectionMode: selectionMode,
          listRef: listRef,
          labelsRef: labelsRef,
          popupRef: popupRef,
          emptyRef: emptyRef,
          inputRef: inputRef2,
          startDismissRef: startDismissRef,
          endDismissRef: endDismissRef,
          keyboardActiveRef: keyboardActiveRef,
          chipsContainerRef: chipsContainerRef,
          clearRef: clearRef,
          valuesRef: valuesRef,
          allValuesRef: allValuesRef,
          selectionEventRef: selectionEventRef,
          name: name,
          form: form,
          disabled: db,
          readOnly: readOnly,
          required: required,
          grid: grid,
          isGrouped: isGrouped,
          virtualized: virtualized,
          openOnInputClick: openOnInputClick,
          itemToStringLabel: itemToStringLabel,
          isItemEqualToValue: isItemEqualToValue,
          modal: modal,
          autoHighlight: autoHighlight,
          submitOnItemClick: submitOnItemClick,
          hasInputValue: hasInputValue,
          mounted: false,
          forceMounted: false,
          transitionStatus: "idle",
          inline: inline,
          activeIndex: null,
          selectedIndex: null,
          popupProps: {},
          inputProps: {},
          triggerProps: {},
          itemProps: activeTriggerProps,
          positionerElement: null,
          listElement: null,
          triggerElement: null,
          inputElement: null,
          inputGroupElement: null,
          popupSide: null,
          openMethod: null,
          inputInsidePopup: true,
          inputOwnsFormValue: selectionMode === "none",
          onOpenChangeComplete: onOpenChangeComplete || setOpen,
          setOpen: setOpen,
          setInputValue: setOpen,
          setSelectedValue: setOpen,
          setIndices: setOpen,
          onItemHighlighted: setOpen,
          handleSelection: setOpen,
          forceMount: setOpen,
          requestSubmit: setOpen,
        })
    ).current,
    fieldValue = selectionMode === "none" ? value2 : selectedValue,
    serializedFieldValue = React.useMemo(
      () =>
        selectionMode === "none"
          ? fieldValue
          : Array.isArray(selectedValue)
            ? selectedValue.map((item) => stringifyAsValue(item, itemToStringValue))
            : stringifyAsValue(selectedValue, itemToStringValue),
      [fieldValue, itemToStringValue, selectionMode, selectedValue]
    ),
    onItemHighlighted2 = useStableCallback(onItemHighlighted),
    onOpenChangeComplete2 = useStableCallback(onOpenChangeComplete),
    activeIndex = useBaseUiStore(
      value3,
      comboboxActiveIndexSelector,
      undefined,
      undefined,
      undefined
    ),
    selectedIndex = useBaseUiStore(
      value3,
      comboboxSelectedIndexSelector,
      undefined,
      undefined,
      undefined
    ),
    floating = useBaseUiStore(value3, comboboxPositionerSelector, undefined, undefined, undefined),
    baseUiStore = useBaseUiStore(
      value3,
      comboboxListElementSelector,
      undefined,
      undefined,
      undefined
    ),
    baseUiStore2 = useBaseUiStore(
      value3,
      comboboxTriggerElementSelector,
      undefined,
      undefined,
      undefined
    ),
    baseUiStore3 = useBaseUiStore(
      value3,
      comboboxInputElementSelector,
      undefined,
      undefined,
      undefined
    ),
    baseUiStore4 = useBaseUiStore(
      value3,
      comboboxInputGroupElementSelector,
      undefined,
      undefined,
      undefined
    ),
    baseUiStore5 = useBaseUiStore(value3, baseUiSelector, undefined, undefined, undefined),
    baseUiStore6 = useBaseUiStore(
      value3,
      comboboxInputInsidePopupSelector,
      undefined,
      undefined,
      undefined
    ),
    baseUiStore7 = useBaseUiStore(
      value3,
      comboboxInputOwnsFormValueSelector,
      undefined,
      undefined,
      undefined
    ),
    latestRef = useLatestRef(baseUiStore2),
    {
      mounted: mounted,
      setMounted: setMounted,
      transitionStatus: transitionStatus,
    } = useTransitionStatus(open),
    { openMethod: openMethod, triggerProps: triggerProps } = useOpenInteractionType(open),
    stableCallback = useStableCallback(() => serializedFieldValue);
  useRegisterFieldControl(baseUiStore6 ? latestRef : inputRef2, id, fieldValue, stableCallback);
  var forceMount = useStableCallback(() => {
      if (items) {
        labelsRef.current = flatFilteredItems.map((item) =>
          stringifyAsLabel(item, itemToStringLabel)
        );
      } else {
        value3.set("forceMounted", true);
      }
    }),
    ref6 = React.useRef(selectedValue);
  useIsoLayoutEffect(() => {
    if (selectedValue !== ref6.current) {
      forceMount();
    }
  }, [forceMount, selectedValue]);
  var setIndices = useStableCallback((indicesUpdate) => {
      value3.update(indicesUpdate);
      var type = indicesUpdate.type || "none";
      if (indicesUpdate.activeIndex !== undefined)
        if (indicesUpdate.activeIndex === null) {
          if (ref4.current !== current2) {
            ref4.current = current2;
            onItemHighlighted2(
              undefined,
              createGenericEventDetails(type, {
                index: -1,
              })
            );
          }
        } else {
          let value = valuesRef.current[indicesUpdate.activeIndex];
          ref4.current = {
            value: value,
            index: indicesUpdate.activeIndex,
          };
          onItemHighlighted2(
            value,
            createGenericEventDetails(type, {
              index: indicesUpdate.activeIndex,
            })
          );
        }
    }),
    setInputValue = useStableCallback((nextInputValue, hasQuery) => {
      ref3.current = hasQuery.reason === "input-clear";
      props.onInputValueChange?.(nextInputValue, hasQuery);
      if (!hasQuery.isCanceled) {
        if (hasQuery.reason === "input-change") {
          hasQuery = hasQuery.event;
          let inputType = hasQuery.inputType;
          if (
            hasQuery.type === "compositionend" ||
            (inputType != null && inputType !== "" && inputType !== "insertReplacementText")
          ) {
            if ((hasQuery = nextInputValue.trim() !== "")) setInputChanged(true);
            ref5.current = {
              hasQuery: hasQuery,
            };
            if (hasQuery && autoHighlight && value3.state.activeIndex == null)
              value3.set("activeIndex", 0);
          }
        }
        setInputValueState(nextInputValue);
      }
    }),
    onOpenChange = useStableCallback((nextOpen, eventDetails) => {
      if (open !== nextOpen) {
        if (
          eventDetails.reason === "escape-key" &&
          hasItems &&
          flatFilteredItems.length === 0 &&
          !value3.state.emptyRef.current
        ) {
          eventDetails.allowPropagation();
        }
        props.onOpenChange?.(nextOpen, eventDetails);
        if (!eventDetails.isCanceled) {
          if (nextOpen && isMultiple && baseUiStore6 && !baseUiStore5 && frozenQuery !== null) {
            setInputChanged(false);
            setFrozenQuery(null);
            if (value2 !== "") {
              setInputValue("", createChangeEventDetails("input-clear", eventDetails.event));
            }
          }
          if (!nextOpen && inputChanged) {
            if (isSingle) {
              if (!baseUiStore5) {
                setFrozenQuery(query);
              }
              if (query === "") {
                setInputChanged(false);
              }
            } else {
              if (isMultiple) {
                if (!baseUiStore5) {
                  setFrozenQuery(query);
                }
                if (baseUiStore6) {
                  setIndices({
                    activeIndex: null,
                  });
                }
                if (!(baseUiStore6 && !baseUiStore5)) {
                  setInputValue("", createChangeEventDetails("input-clear", eventDetails.event));
                }
              }
            }
          }
          setOpenState(nextOpen);
          if (!(
            nextOpen ||
            !baseUiStore6 ||
            (eventDetails.reason !== "focus-out" && eventDetails.reason !== "outside-press")
          )) {
            setTouched(true);
            setFocused(false);
            if (validationMode === "onBlur") {
              validation.commit(selectionMode === "none" ? value2 : selectedValue);
            }
          }
        }
      }
    }),
    setSelectedValue = useStableCallback((nextSelectedValue, eventDetails) => {
      onSelectedValueChange?.(nextSelectedValue, eventDetails);
      if (!eventDetails.isCanceled) {
        setSelectedValueState(nextSelectedValue);
        if (
          (selectionMode === "none" && popupRef.current && fillInputOnItemPress) ||
          (isSingle && !value3.state.inputInsidePopup)
        ) {
          setInputValue(
            stringifyAsLabel(nextSelectedValue, itemToStringLabel),
            createChangeEventDetails(eventDetails.reason, eventDetails.event)
          );
        }
        if (
          isSingle &&
          nextSelectedValue != null &&
          eventDetails.reason !== "input-change" &&
          inputChanged &&
          !baseUiStore5
        ) {
          setFrozenQuery(query);
        }
      }
    }),
    handleSelection = useStableCallback((event, nextValue) => {
      if (nextValue === undefined) {
        if (activeIndex === null) return;
        nextValue = valuesRef.current[activeIndex];
      }
      var xe = getTarget(event);
      event = selectionEventRef.current ?? event;
      selectionEventRef.current = null;
      event = createChangeEventDetails("item-press", event);
      if ((xe = xe?.closest("a")?.getAttribute("href"))) {
        if (xe.startsWith("#")) {
          onOpenChange(false, event);
        }
      } else {
        if (isMultiple) {
          xe = Array.isArray(selectedValue) ? selectedValue : [];
          nextValue = includesEqualItem(xe, nextValue, value3.state.isItemEqualToValue)
            ? removeEqualItem(xe, nextValue, value3.state.isItemEqualToValue)
            : [...xe, nextValue];
          setSelectedValue(nextValue, event);
          if (inputRef2.current && inputRef2.current.value.trim() !== "") {
            if (value3.state.inputInsidePopup) {
              setInputValue("", createChangeEventDetails("input-clear", event.event));
            } else {
              onOpenChange(false, event);
            }
          }
        } else {
          setSelectedValue(nextValue, event);
          onOpenChange(false, event);
        }
      }
    }),
    requestSubmit = useStableCallback(() => {
      if (value3.state.submitOnItemClick) {
        var form = validation.inputRef.current?.form ?? value3.state.inputElement?.form;
        if (form && typeof form.requestSubmit === "function") {
          form.requestSubmit();
        }
      }
    }),
    unmount = useStableCallback(() => {
      setMounted(false);
      onOpenChangeComplete2?.(false);
      setInputChanged(false);
      setFrozenQuery(null);
      if (selectionMode === "none") {
        setIndices({
          activeIndex: null,
          selectedIndex: null,
        });
      } else {
        setIndices({
          activeIndex: null,
        });
      }
      if (isMultiple && inputRef2.current && inputRef2.current.value !== "" && !ref3.current) {
        setInputValue("", createChangeEventDetails("input-clear"));
      }
      if (isSingle)
        if (value3.state.inputInsidePopup) {
          if (inputRef2.current && inputRef2.current.value !== "")
            setInputValue("", createChangeEventDetails("input-clear"));
        } else {
          let label = stringifyAsLabel(selectedValue, itemToStringLabel);
          if (inputRef2.current && inputRef2.current.value !== label) {
            setInputValue(label, createChangeEventDetails(label === "" ? "input-clear" : "none"));
          }
        }
    }),
    ref = React.useMemo(
      () =>
        baseUiStore5 && floating
          ? {
              current: floating.closest('[role="dialog"]'),
            }
          : popupRef,
      [baseUiStore5, floating]
    );
  useOpenChangeComplete({
    enabled: !props.actionsRef,
    open: open,
    ref: ref,
    onComplete() {
      if (!open) {
        unmount();
      }
    },
  });
  React.useImperativeHandle(
    props.actionsRef,
    () => ({
      unmount: unmount,
    }),
    [unmount]
  );
  useIsoLayoutEffect(
    function () {
      if (!open && selectionMode !== "none") {
        var uc = items ? flatItems : allValuesRef.current;
        if (isMultiple) {
          let selectedValues = Array.isArray(selectedValue) ? selectedValue : [];
          uc = findItemIndex(uc, selectedValues[selectedValues.length - 1], isItemEqualToValue);
          setIndices({
            selectedIndex: uc === -1 ? null : uc,
          });
        } else {
          uc = findItemIndex(uc, selectedValue, isItemEqualToValue);
          setIndices({
            selectedIndex: uc === -1 ? null : uc,
          });
        }
      }
    },
    [
      open,
      selectedValue,
      items,
      selectionMode,
      flatItems,
      isMultiple,
      isItemEqualToValue,
      setIndices,
    ]
  );
  useIsoLayoutEffect(() => {
    if (items) {
      valuesRef.current = flatFilteredItems;
      listRef.current.length = flatFilteredItems.length;
    }
  }, [items, flatFilteredItems]);
  useIsoLayoutEffect(() => {
    var index = ref5.current;
    if (index) {
      if (index.hasQuery) {
        if (autoHighlight) {
          value3.set("activeIndex", 0);
        }
      } else {
        if (autoHighlight === "always") {
          value3.set("activeIndex", 0);
        }
      }
      ref5.current = null;
    }
    if (open || baseUiStore5) {
      var value2 = hasItems || hasFilteredItems ? flatFilteredItems : valuesRef.current;
      index = value3.state.activeIndex;
      if (index == null) {
        if (autoHighlight === "always" && value2.length > 0) value3.set("activeIndex", 0);
        else if (ref4.current !== current2) {
          ref4.current = current2;
          value3.state.onItemHighlighted(
            undefined,
            createGenericEventDetails("none", {
              index: -1,
            })
          );
        }
      } else if (index >= value2.length) {
        if (ref4.current !== current2) {
          ref4.current = current2;
          value3.state.onItemHighlighted(
            undefined,
            createGenericEventDetails("none", {
              index: -1,
            })
          );
        }
        value3.set("activeIndex", null);
      } else {
        value2 = value2[index];
        var xe = ref4.current.value;
        xe = xe !== value && compareItemEquality(value2, xe, value3.state.isItemEqualToValue);
        if (!(ref4.current.index === index && xe)) {
          ref4.current = {
            value: value2,
            index: index,
          };
          value3.state.onItemHighlighted(
            value2,
            createGenericEventDetails("none", {
              index: index,
            })
          );
        }
      }
    }
  }, [
    activeIndex,
    autoHighlight,
    hasFilteredItems,
    hasItems,
    flatFilteredItems,
    baseUiStore5,
    open,
    value3,
  ]);
  useIsoLayoutEffect(() => {
    if (selectionMode === "none") {
      setFilled(String(value2) !== "");
    } else {
      setFilled(
        isMultiple
          ? Array.isArray(selectedValue) && selectedValue.length > 0
          : selectedValue != null
      );
    }
  }, [setFilled, selectionMode, value2, selectedValue, isMultiple]);
  React.useEffect(() => {
    if (hasItems && autoHighlight && flatFilteredItems.length === 0) {
      setIndices({
        activeIndex: null,
      });
    }
  }, [hasItems, autoHighlight, flatFilteredItems.length, setIndices]);
  useValueChanged(query, () => {
    if (open && query !== "" && query !== String(initialInputValue)) {
      setInputChanged(true);
    }
  });
  useValueChanged(selectedValue, () => {
    if (
      selectionMode !== "none" &&
      (clearErrors(name),
      setDirty(selectedValue !== validityData.initialValue),
      shouldValidateOnChange()
        ? validation.commit(selectedValue)
        : validation.commit(selectedValue, true),
      isSingle && !hasInputValue && !baseUiStore6)
    ) {
      let nextLabel = stringifyAsLabel(selectedValue, itemToStringLabel);
      if (value2 !== nextLabel) {
        setInputValue(nextLabel, createChangeEventDetails("none"));
      }
    }
  });
  useValueChanged(value2, () => {
    if (selectionMode === "none") {
      clearErrors(name);
      setDirty(value2 !== validityData.initialValue);
      if (shouldValidateOnChange()) {
        validation.commit(value2);
      } else {
        validation.commit(value2, true);
      }
    }
  });
  useValueChanged(items, () => {
    if (isSingle && !hasInputValue && !baseUiStore6 && !inputChanged) {
      var nextLabel = stringifyAsLabel(selectedValue, itemToStringLabel);
      if (value2 !== nextLabel) {
        setInputValue(nextLabel, createChangeEventDetails("none"));
      }
    }
  });
  var value4 = useFloatingRootContext({
    open: baseUiStore5 ? true : open,
    onOpenChange: onOpenChange,
    elements: {
      reference: baseUiStore6 ? baseUiStore2 : baseUiStore3,
      floating: floating,
    },
  });
  if (!baseUiStore5) {
    var ariaHasPopup = grid ? "grid" : "listbox";
    var ariaExpanded = open ? "true" : "false";
  }
  var roleProps = React.useMemo(() => {
      var isInput = baseUiStore3?.tagName === "INPUT",
        reference = (isInput = baseUiStore3 == null || isInput)
          ? {
              autoComplete: "off",
              spellCheck: "false",
              autoCorrect: "off",
              autoCapitalize: "none",
            }
          : {};
      if (isInput || open) {
        reference.role = "combobox";
        reference["aria-expanded"] = ariaExpanded;
        reference["aria-haspopup"] = ariaHasPopup;
        reference["aria-controls"] = open ? baseUiStore?.id : undefined;
        reference["aria-autocomplete"] = autoComplete;
      }
      return {
        reference: reference,
        floating: {
          role: "presentation",
        },
      };
    }, [baseUiStore3, open, ariaExpanded, ariaHasPopup, baseUiStore?.id, autoComplete]),
    click = useClick(value4, {
      enabled: !readOnly && !db && openOnInputClick,
      event: "mousedown-only",
      toggle: false,
      touchOpenDelay: baseUiStore6 ? 0 : 100,
      reason: "input-press",
    }),
    dismiss = useDismiss(value4, {
      enabled: !readOnly && !db && !baseUiStore5,
      outsidePressEvent: {
        mouse: "sloppy",
        touch: "intentional",
      },
      bubbles: baseUiStore5 ? true : undefined,
      outsidePress(event) {
        event = getTarget(event);
        return (
          !contains(baseUiStore2, event) &&
          !contains(clearRef.current, event) &&
          !contains(chipsContainerRef.current, event) &&
          !contains(baseUiStore4, event)
        );
      },
    }),
    listNavigation = useListNavigation(value4, {
      enabled: !readOnly && !db,
      id: id,
      listRef: listRef,
      activeIndex: activeIndex,
      selectedIndex: selectedIndex,
      virtual: true,
      loopFocus: loopFocus,
      allowEscape: loopFocus && !autoHighlight,
      focusItemOnOpen:
        inputChanged || (selectionMode === "none" && !autoHighlight) ? false : "auto",
      focusItemOnHover: highlightItemOnHover,
      resetOnPointerLeave: !keepHighlight,
      cols: grid ? 2 : 1,
      orientation: grid ? "horizontal" : undefined,
      rtl: direction === "rtl",
      disabledIndices: disabledIndices,
      onNavigate(activeIndex, event) {
        if ((event || open) && transitionStatus !== "ending") {
          if (event) {
            setIndices({
              activeIndex: activeIndex,
              type: keyboardActiveRef.current ? "keyboard" : "pointer",
            });
          } else {
            setIndices({
              activeIndex: activeIndex,
            });
          }
        }
      },
    }),
    inputProps = React.useMemo(
      () =>
        mergeProps(
          listNavigation.reference,
          dismiss.reference,
          click.reference,
          roleProps.reference
        ),
      [listNavigation.reference, dismiss.reference, click.reference, roleProps.reference]
    ),
    popupProps = React.useMemo(
      () =>
        mergeProps(
          FOCUSABLE_POPUP_PROPS,
          listNavigation.floating,
          dismiss.floating,
          roleProps.floating
        ),
      [listNavigation.floating, dismiss.floating, roleProps.floating]
    ),
    itemProps = React.useMemo(() => {
      var item = listNavigation.item;
      return item
        ? {
            ...item,
            onFocus: undefined,
          }
        : activeTriggerProps;
    }, [listNavigation.item]);
  useOnFirstRender(() => {
    value3.update({
      inline: inline,
      popupProps: popupProps,
      inputProps: inputProps,
      triggerProps: triggerProps,
      itemProps: itemProps,
      setOpen: onOpenChange,
      setInputValue: setInputValue,
      setSelectedValue: setSelectedValue,
      setIndices: setIndices,
      onItemHighlighted: onItemHighlighted2,
      handleSelection: handleSelection,
      forceMount: forceMount,
      requestSubmit: requestSubmit,
    });
  });
  useIsoLayoutEffect(() => {
    value3.update({
      id: id,
      selectedValue: selectedValue,
      open: open,
      mounted: mounted,
      transitionStatus: transitionStatus,
      items: items,
      inline: inline,
      popupProps: popupProps,
      inputProps: inputProps,
      triggerProps: triggerProps,
      openMethod: openMethod,
      itemProps: itemProps,
      selectionMode: selectionMode,
      name: name,
      form: form,
      disabled: db,
      readOnly: readOnly,
      required: required,
      grid: grid,
      isGrouped: isGrouped,
      virtualized: virtualized,
      onOpenChangeComplete: onOpenChangeComplete2,
      openOnInputClick: openOnInputClick,
      itemToStringLabel: itemToStringLabel,
      modal: modal,
      autoHighlight: autoHighlight,
      isItemEqualToValue: isItemEqualToValue,
      submitOnItemClick: submitOnItemClick,
      hasInputValue: hasInputValue,
      requestSubmit: requestSubmit,
      inputOwnsFormValue: selectionMode === "none" && (inline || !value3.state.inputInsidePopup),
    });
  }, [
    value3,
    id,
    selectedValue,
    open,
    mounted,
    transitionStatus,
    items,
    popupProps,
    inputProps,
    itemProps,
    openMethod,
    triggerProps,
    selectionMode,
    name,
    db,
    readOnly,
    required,
    validation,
    grid,
    isGrouped,
    virtualized,
    onOpenChangeComplete2,
    openOnInputClick,
    itemToStringLabel,
    modal,
    isItemEqualToValue,
    submitOnItemClick,
    hasInputValue,
    inline,
    requestSubmit,
    autoHighlight,
    form,
  ]);
  var ref2 = useMergedRefs(inputRef, validation.inputRef),
    value5 = React.useMemo(
      () => ({
        query: query,
        hasItems: hasItems,
        filteredItems: filteredItems2,
        flatFilteredItems: flatFilteredItems,
      }),
      [query, hasItems, filteredItems2, flatFilteredItems]
    ),
    value6 = React.useMemo(
      () => (Array.isArray(fieldValue) ? "" : stringifyAsValue(fieldValue, itemToStringValue)),
      [fieldValue, itemToStringValue]
    ),
    hasSelectedValues = isMultiple && Array.isArray(selectedValue) && selectedValue.length > 0,
    name4 = isMultiple || (selectionMode === "none" && baseUiStore7) ? undefined : name,
    hiddenInputs = React.useMemo(
      () =>
        isMultiple && Array.isArray(selectedValue) && name
          ? selectedValue.map((value) => {
              value = stringifyAsValue(value, itemToStringValue);
              return <input key={value} type="hidden" form={form} name={name} value={value} />;
            })
          : null,
      [isMultiple, selectedValue, form, name, itemToStringValue]
    ),
    content = (
      <>
        {props.children}
        <input
          {...validation.getInputValidationProps({
            onFocus() {
              if (baseUiStore6) {
                baseUiStore2?.focus();
              } else {
                (inputRef2.current || baseUiStore2)?.focus();
              }
            },
            onChange(event) {
              function syncValue() {
                if (!isMultiple)
                  if (selectionMode === "none") {
                    setDirty(value !== validityData.initialValue);
                    setInputValue(value, changeEventDetails);
                    if (shouldValidateOnChange()) validation.commit(value);
                  } else {
                    var matchedItem = valuesRef.current.find(
                      (item) =>
                        stringifyAsValue(item, itemToStringValue).toLowerCase() ===
                          value.toLowerCase() ||
                        stringifyAsLabel(item, itemToStringLabel).toLowerCase() ===
                          value.toLowerCase()
                    );
                    if (matchedItem != null) {
                      setDirty(matchedItem !== validityData.initialValue);
                      setSelectedValue?.(matchedItem, changeEventDetails);
                      if (shouldValidateOnChange()) {
                        validation.commit(matchedItem);
                      }
                    }
                  }
              }
              if (event.nativeEvent.defaultPrevented || db || readOnly)
                event.preventBaseUIHandler?.();
              else {
                var value = event.currentTarget.value,
                  changeEventDetails = createChangeEventDetails("none", event.nativeEvent);
                if (items) {
                  syncValue();
                } else {
                  forceMount();
                  queueMicrotask(syncValue);
                }
              }
            },
          })}
          id={id && name4 == null ? `${id}-hidden-input` : undefined}
          form={form}
          name={name4}
          autoComplete={formAutoComplete}
          disabled={db}
          required={required && !hasSelectedValues}
          readOnly={readOnly}
          value={value6}
          ref={ref2}
          style={name4 ? visuallyHiddenInput : style8}
          tabIndex={-1}
          aria-hidden
          suppressHydrationWarning
        />
        {hiddenInputs}
      </>
    );
  return (
    <ComboboxRootContext.Provider value={value3}>
      <ComboboxFloatingContext.Provider value={value4}>
        <ComboboxItemsContext.Provider value={value5}>
          <ComboboxInputValueContext.Provider value={value2}>
            {content}
          </ComboboxInputValueContext.Provider>
        </ComboboxItemsContext.Provider>
      </ComboboxFloatingContext.Provider>
    </ComboboxRootContext.Provider>
  );
}
export function AutocompleteRoot(props) {
  var {
      openOnInputClick = false,
      value: value,
      defaultValue: defaultValue,
      onValueChange: onValueChange,
      mode = "list",
      itemToStringValue: itemToStringValue,
      ...otherProps
    } = props,
    isInlineMode = mode === "inline" || mode === "both",
    disableFiltering = mode === "inline" || mode === "none",
    isControlled = value !== undefined,
    [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue ?? ""),
    [inlineValue, setInlineValue] = React.useState("");
  React.useEffect(() => {
    if (isControlled) {
      setInlineValue("");
    }
  }, [value, isControlled]);
  var inputValue;
  if (isInlineMode && inlineValue !== "") {
    inputValue = inlineValue;
  } else {
    inputValue = isControlled ? (value ?? "") : uncontrolledValue;
  }
  var filter2 = useFilter(),
    baseFilter = React.useMemo(
      () => (otherProps.filter !== undefined ? otherProps.filter : filter2.contains),
      [otherProps.filter, filter2]
    ),
    query = String(isControlled ? value : uncontrolledValue).trim(),
    filter = React.useMemo(
      () =>
        mode !== "both"
          ? disableFiltering
            ? null
            : baseFilter
          : baseFilter === null
            ? null
            : (item, inputQuery, itemToStringLabel) => baseFilter(item, query, itemToStringLabel),
      [baseFilter, mode, query, disableFiltering]
    );
  return (
    <ComboboxRoot
      {...otherProps}
      itemToStringLabel={itemToStringValue}
      openOnInputClick={openOnInputClick}
      selectionMode="none"
      fillInputOnItemPress
      filter={filter}
      autoComplete={mode}
      inputValue={inputValue}
      defaultInputValue={defaultValue}
      onInputValueChange={function (nextValue, eventDetails) {
        setInlineValue("");
        if (!isControlled) {
          setUncontrolledValue(nextValue);
        }
        onValueChange?.(nextValue, eventDetails);
      }}
      onItemHighlighted={function (highlightedItem, eventDetails) {
        props.onItemHighlighted?.(highlightedItem, eventDetails);
        if (eventDetails.reason !== "pointer") {
          if (isInlineMode) {
            if (highlightedItem == null) {
              setInlineValue("");
            } else {
              setInlineValue(stringifyAsLabel(highlightedItem, itemToStringValue));
            }
          } else {
            setInlineValue("");
          }
        }
      }}
    />
  );
}
function useComboboxPositionerContext(optional) {
  var context = React.useContext(ComboboxPositionerContext);
  if (context === undefined && !optional)
    throw Error(
      "Base UI: <Combobox.Popup> and <Combobox.Arrow> must be used within the <Combobox.Positioner> component"
    );
  return context;
}
function ComboboxCollectionProvider(value) {
  var children = value.children,
    items = value.items;
  value = React.useMemo(
    () => ({
      items: items,
    }),
    [items]
  );
  return (
    <ComboboxCollectionContext.Provider value={value}>
      {children}
    </ComboboxCollectionContext.Provider>
  );
}
function ComboboxCollection(props) {
  props = props.children;
  var { filteredItems: filteredItems } = useComboboxItemsContext(),
    context = React.useContext(ComboboxCollectionContext);
  return (filteredItems = context ? context.items : filteredItems) ? (
    <>{filteredItems.map(props)}</>
  ) : null;
}
function findLastTextNode(root) {
  root = root.ownerDocument.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (var lastTextNode = null; root.nextNode();) {
    let currentNode = root.currentNode;
    if (currentNode.nodeValue !== "") {
      lastTextNode = currentNode;
    }
  }
  return lastTextNode;
}
function useAriaLiveReannounce() {
  var timeout = useTimeout(),
    ref = React.useRef(null);
  React.useEffect(() => {
    if (!isIOS) {
      var element = ref.current;
      if (element != null) {
        var lastTextNode = findLastTextNode(element);
        if (lastTextNode != null) {
          var nodeValue = lastTextNode.nodeValue ?? "",
            nodeValue2 = `${nodeValue}\u2060`;
          lastTextNode.nodeValue = nodeValue2;
          timeout.start(200, () => {
            if (lastTextNode.nodeValue === nodeValue2) {
              lastTextNode.nodeValue = nodeValue;
            }
          });
          return () => {
            timeout.clear();
            if (lastTextNode.nodeValue === nodeValue2) {
              lastTextNode.nodeValue = nodeValue;
            }
          };
        }
      }
    }
  }, [ref, timeout]);
  return ref;
}
function useComboboxGroupContext() {
  var context = React.useContext(ComboboxGroupContext);
  if (context === undefined)
    throw Error(
      "Base UI: ComboboxGroupContext is missing. ComboboxGroup parts must be placed within <Combobox.Group>."
    );
  return context;
}
function useComboboxPortalContext() {
  var context = React.useContext(ComboboxPortalContext);
  if (context === undefined) throw Error("Base UI: <Combobox.Portal> is missing.");
  return context;
}
function itemToStringValue(item) {
  return item.projectId;
}
function GcpProjectCombobox({
  value: value,
  onValueChange: onValueChange,
  options: options,
  onOptionSelect: onOptionSelect,
  isLoading = false,
  banner: banner,
  id: id,
  ariaLabelledBy: ariaLabelledBy,
  ariaDescribedBy: ariaDescribedBy,
  placeholder = "my-gcp-project",
  disabled = false,
  className: className,
  inputClassName: inputClassName,
}) {
  var container = usePortalContainer(),
    ref = React.useRef(null),
    ref2 = React.useRef(null),
    [isOpen, handleOpenChange] = React.useState(false),
    hasPopupContent = options.length > 0 || !!banner,
    open = !disabled && isOpen && hasPopupContent,
    hasTrailingControls = (isLoading || hasPopupContent) && !disabled,
    handleKeyDown = (event) => {
      if (open && event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        handleOpenChange(false);
      } else {
        if (isOpen && !open && event.key === "Enter") {
          handleOpenChange(false);
        }
      }
    };
  return (
    <AutocompleteRoot
      value={value}
      onValueChange={(nextValue, eventDetails) => {
        if (eventDetails.reason === "escape-key") {
          eventDetails.cancel();
          eventDetails.allowPropagation();
          handleOpenChange(false);
        } else {
          onValueChange(nextValue);
          if (
            eventDetails.reason === "item-press" &&
            onOptionSelect &&
            (eventDetails = options.find((item) => !item.disabled && item.projectId === nextValue))
          ) {
            onOptionSelect(eventDetails);
          }
        }
      }}
      items={options}
      filter={null}
      itemToStringValue={itemToStringValue}
      openOnInputClick
      modal={false}
      disabled={disabled}
      open={open}
      onOpenChange={handleOpenChange}
    >
      <div
        ref={ref}
        onBlur={(event) => {
          event = event.relatedTarget instanceof Node ? event.relatedTarget : null;
          event =
            event !== null &&
            (ref.current?.contains(event) === true || ref2.current?.contains(event) === true);
          if (isOpen && !event) {
            handleOpenChange(false);
          }
        }}
        onKeyDown={handleKeyDown}
        className={joinClassNames("flex flex-col w-full", className)}
      >
        <ComboboxInputGroup
          data-testid="gcp-project-combobox"
          className="relative flex items-center w-full"
        >
          <ComboboxInput
            id={id}
            aria-labelledby={ariaLabelledBy}
            aria-describedby={ariaDescribedBy}
            placeholder={placeholder}
            data-testid="gcp-project-combobox-input"
            className={joinClassNames(
              "w-full pl-3 py-2 text-base bg-muted text-foreground placeholder:text-muted-foreground rounded-lg border border-border hover:border-border/80 focus:outline-none focus:border-primary transition-colors box-border disabled:opacity-50 disabled:cursor-not-allowed",
              isLoading && hasPopupContent ? "pr-14" : hasTrailingControls ? "pr-9" : "pr-3",
              inputClassName
            )}
          />
          {hasTrailingControls && (
            <div className="absolute right-2 flex items-center gap-1">
              {isLoading && (
                <span
                  aria-hidden="true"
                  data-testid="gcp-project-combobox-loading"
                  className="flex items-center text-muted-foreground pointer-events-none"
                >
                  <LoadingSpinner size={14} />
                </span>
              )}
              {hasPopupContent && (
                <ComboboxTrigger
                  aria-label="Toggle Google Cloud projects"
                  {...COMBOBOX_CONTROL_ATTR}
                  data-testid="gcp-project-combobox-trigger"
                  className="flex items-center justify-center p-1 rounded text-muted-foreground hover:text-foreground transition-colors cursor-pointer bg-transparent border-0"
                >
                  <SymbolIcon name={open ? "keyboard_arrow_up" : "keyboard_arrow_down"} size={18} />
                </ComboboxTrigger>
              )}
            </div>
          )}
        </ComboboxInputGroup>
      </div>
      <ComboboxPortal container={container}>
        <ComboboxPositioner
          anchor={ref}
          side="bottom"
          align="start"
          sideOffset={4}
          collisionPadding={12}
          className="z-[6000]"
        >
          <ComboboxPopup
            ref={ref2}
            onKeyDown={handleKeyDown}
            data-select-popup=""
            data-testid="gcp-project-combobox-popup"
            className="agy-overlay surface-glass border border-border rounded-lg bg-card text-foreground no-focus-ring flex flex-col shadow-md overflow-hidden w-[var(--anchor-width)]"
          >
            {banner && (
              <div
                data-testid="gcp-project-combobox-banner"
                className={joinClassNames(
                  "px-3 py-2 text-sm text-muted-foreground bg-muted/60",
                  options.length > 0 && "border-b border-border"
                )}
              >
                {banner}
              </div>
            )}
            <ComboboxList
              data-testid="gcp-project-combobox-list"
              className={joinClassNames(
                "overflow-y-auto overscroll-y-none flex flex-col gap-0.5 max-h-44 w-full p-1",
                options.length === 0 && "hidden"
              )}
            >
              {options.map((value) =>
                React.createElement(
                  ComboboxItem,
                  {
                    key: value.projectId,
                    value: value,
                    disabled: value.disabled,
                    title: value.disabled ? value.disabledReason : undefined,
                    "data-testid": `gcp-project-combobox-option-${value.projectId}`,
                    ["data-project-id"]: value.projectId,
                    className: joinClassNames(
                      "agy-overlay-item w-full flex items-center justify-between gap-2 px-2 py-1 rounded-md text-left select-none outline-none no-focus-ring transition-colors",
                      value.disabled
                        ? "opacity-50 cursor-not-allowed text-muted-foreground data-[highlighted]:bg-muted"
                        : "cursor-pointer text-foreground data-[highlighted]:bg-secondary"
                    ),
                  },
                  <div className="flex flex-col min-w-0 flex-1">
                    <span className="font-mono text-sm truncate">{value.projectId}</span>
                    {value.displayName && value.displayName !== value.projectId && (
                      <span className="text-sm text-muted-foreground truncate">
                        {value.displayName}
                      </span>
                    )}
                    {value.disabled && value.disabledReason && (
                      <span className="text-sm text-muted-foreground truncate">
                        {value.disabledReason}
                      </span>
                    )}
                  </div>,
                  value.badge && <div className="shrink-0">{value.badge}</div>
                )
              )}
            </ComboboxList>
          </ComboboxPopup>
        </ComboboxPositioner>
      </ComboboxPortal>
    </AutocompleteRoot>
  );
}
export function GcpProjectDiscoveryCombobox({
  value: value,
  discoveryEnabled = true,
  debounceMs: debounceMs,
  hideUnfilteredWhenTruncated = true,
  onProjectsAdded: onProjectsAdded,
  transformOptions: transformOptions,
  ...otherProps
}) {
  var {
      projects: projects,
      isLoading: isLoading,
      isExhaustive: isExhaustive,
    } = useGcpProjectSearch({
      query: value,
      enabled: discoveryEnabled,
      debounceMs: debounceMs,
      onProjectsAdded: onProjectsAdded,
    }),
    shouldHideOptions = hideUnfilteredWhenTruncated && !isExhaustive && value.trim() === "";
  discoveryEnabled = React.useMemo(
    () =>
      shouldHideOptions
        ? EMPTY_GCP_PROJECT_OPTIONS
        : transformOptions
          ? transformOptions(projects)
          : projects,
    [projects, shouldHideOptions, transformOptions]
  );
  return (
    <GcpProjectCombobox
      {...otherProps}
      value={value}
      options={discoveryEnabled}
      isLoading={isLoading}
    />
  );
}
function createActivateKeyHandler(onActivate) {
  return (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onActivate();
    }
  };
}
function LicenseSelectionPage({ onBack: onBack }) {
  var authService = useAgentManagerServicesContext().core.authService,
    [licenses, setLicenses] = React.useState([]),
    [isLoading, setIsLoading] = React.useState(true),
    [isOtherSelected, setIsOtherSelected] = React.useState(false),
    isOtherLicense = isOtherSelected || licenses.length === 0,
    [projectId, setProjectId] = React.useState(""),
    [region, setRegion] = React.useState(""),
    [showRegionSelector, setShowRegionSelector] = React.useState(false),
    [isSubmitting, setIsSubmitting] = React.useState(false),
    [selectedLicense, setSelectedLicense] = React.useState(null),
    [billingModel, setBillingModel] = React.useState("enterprise");
  React.useEffect(() => {
    var isMounted = true;
    (async () => {
      if (authService.getAvailableLicenses) {
        let availableLicenses = await authService.getAvailableLicenses();
        if (isMounted) {
          setLicenses(availableLicenses);
        }
      }
      if (isMounted) {
        setIsLoading(false);
      }
    })();
    return () => {
      isMounted = false;
    };
  }, [authService]);
  var handleSelectLicense = async (selectedLicense) => {
      if (selectedLicense && authService.selectLicense) {
        setIsSubmitting(true);
        try {
          await authService.selectLicense(
            selectedLicense.userTier,
            selectedLicense.projectId,
            selectedLicense.location,
            selectedLicense.tierDisplayName
          );
          onBack();
        } catch {
        } finally {
          setIsSubmitting(false);
        }
      }
    },
    handleSelectPaygo = async (projectId, region) => {
      if (projectId.trim()) {
        setIsSubmitting(true);
        try {
          await authService.selectPaygo?.(projectId.trim(), region);
          onBack();
        } catch {
        } finally {
          setIsSubmitting(false);
        }
      }
    },
    handleInspectAutoAssign = async (I, J) =>
      authService.inspectAutoAssign
        ? authService.inspectAutoAssign(I, J)
        : {
            assigned: false,
            errorMessage: "Auto-assignment not configured",
          },
    disabled = GCP_PROJECT_ID_REGEX.test(projectId.trim());
  disabled =
    isSubmitting ||
    (billingModel === "paygo"
      ? !disabled || (showRegionSelector && !region)
      : isOtherLicense
        ? !disabled || (showRegionSelector && (!region || !selectedLicense))
        : !selectedLicense);
  var handleClick = () => {
    if ((billingModel !== "paygo" && !isOtherLicense) || showRegionSelector) {
      if (billingModel === "paygo") {
        handleSelectPaygo(projectId, region);
      } else {
        if (selectedLicense) {
          handleSelectLicense(selectedLicense);
        }
      }
    } else {
      setShowRegionSelector(true);
    }
  };
  return (
    <SettingsPageLayout
      title="Select your license"
      onBack={
        isOtherSelected
          ? () => {
              setIsOtherSelected(false);
              setShowRegionSelector(false);
              setSelectedLicense(null);
            }
          : onBack
      }
    >
      {isLoading ? (
        <div className="flex justify-center p-8 text-muted-foreground">Loading licenses...</div>
      ) : (
        <div className="flex flex-col gap-6">
          <BillingModelSelector
            hideHeader
            fullWidth
            licenses={licenses}
            selectedLicense={selectedLicense}
            onSelectLicense={(license) => {
              setSelectedLicense(license);
            }}
            onSelectOther={() => {
              setIsOtherSelected(true);
              setSelectedLicense(null);
            }}
            isOtherLicense={isOtherLicense}
            billingModel={billingModel}
            onBillingModelChange={(nextBillingModel) => {
              setBillingModel(nextBillingModel);
              setIsOtherSelected(false);
              setShowRegionSelector(false);
              setSelectedLicense(null);
            }}
            projectId={projectId}
            region={region}
            onProjectChange={(nextProjectId) => {
              setProjectId(nextProjectId);
              setShowRegionSelector(false);
              setRegion("");
              setSelectedLicense(null);
            }}
            onRegionChange={(nextRegion) => {
              setRegion(nextRegion);
              setSelectedLicense(null);
            }}
            onInspectAutoAssign={handleInspectAutoAssign}
            showRegionSelector={showRegionSelector}
          />
          <div className="flex justify-end">
            <Button variant="primary" size="sm" disabled={disabled} onClick={handleClick}>
              {isSubmitting
                ? "Submitting..."
                : showRegionSelector || (billingModel !== "paygo" && !isOtherLicense)
                  ? "Confirm Selection"
                  : "Continue"}
            </Button>
          </div>
        </div>
      )}
    </SettingsPageLayout>
  );
}
export function useFocusAgentPanel() {
  var extensionBridgeClient = useExtensionBridgeClient(),
    isEnabled = useFeatureManager().get("enableFocusAgentPanel") ?? false,
    recordError = useRecordError(),
    focusAgentPanel = React.useCallback(() => {
      extensionBridgeClient?.focusAgentPanel({}).catch((error) => {
        recordError(uiErrorIds.FOCUS_AGENT_PANEL_FAILED, error);
      });
    }, [extensionBridgeClient, recordError]);
  if (isEnabled && extensionBridgeClient) return focusAgentPanel;
}
function subscribeSensitivityLevel(listener) {
  sensitivityLevelListeners.add(listener);
  return () => {
    sensitivityLevelListeners.delete(listener);
  };
}
function getPendingSensitivityLevel() {
  return pendingSensitivityLevel;
}
export function setSensitivityLevel(level) {
  if (pendingSensitivityLevel !== level) {
    pendingSensitivityLevel = level;
    for (let listener of sensitivityLevelListeners) listener();
  }
}
export function usePendingSensitivityLevel(
  effectiveSensitivityLevel = cortexPb.SensitivityLevel.STANDARD
) {
  return (
    React.useSyncExternalStore(subscribeSensitivityLevel, getPendingSensitivityLevel) ??
    effectiveSensitivityLevel
  );
}
function DeleteRemoteAgentsDataSection({ deleteAllUserData: deleteAllUserData }) {
  var recordError = useRecordError(),
    [isOpen, setIsOpen] = React.useState(false),
    [disabled, setDisabled] = React.useState(false),
    [hasError, setHasError] = React.useState(false),
    handleClose = () => {
      if (!disabled) {
        setIsOpen(false);
        setHasError(false);
      }
    },
    handleDelete = async () => {
      if (!disabled) {
        setDisabled(true);
        setHasError(false);
        try {
          await deleteAllUserData();
          setIsOpen(false);
        } catch (error) {
          undefined;
          recordError(uiErrorIds.USER_DATA_DELETION_FAILED, error);
          setHasError(true);
        } finally {
          setDisabled(false);
        }
      }
    };
  return (
    <SettingsSection title="Remote Agents Data">
      <SettingsCard>
        <SettingsRow
          label="Delete All Remote Agents Data"
          description="Permanently delete your remote conversations, projects, scheduled tasks, connected plugins and settings. Data in the desktop app and your Google account are not affected."
          rightElement={
            <Button
              variant="destructive"
              size="sm"
              data-testid="delete-all-user-data-button"
              onClick={() => {
                setIsOpen(true);
              }}
            >
              Delete All Data
            </Button>
          }
        />
      </SettingsCard>
      <Modal
        isOpen={isOpen}
        onClose={handleClose}
        dismissOnOutsideInteraction={!disabled}
        title="Delete All Remote Agents Data?"
      >
        <div>
          <p className="text-foreground opacity-80 leading-relaxed mb-3">
            {
              "This permanently deletes all of your Remote Agents conversations, projects, scheduled tasks, connected plugins and settings, and stops any running remote agents. It can't be undone. Data in the desktop app and your Google account are not affected, and you can keep using Remote Agents afterwards."
            }
          </p>
          {hasError && (
            <p role="alert" className="text-error mb-3">
              {"Couldn't delete your data. Try again."}
            </p>
          )}
          <div className="flex justify-end gap-3">
            <Button size="md" variant="secondary" disabled={disabled} onClick={handleClose}>
              Cancel
            </Button>
            <Button
              size="md"
              variant="destructive"
              disabled={disabled}
              data-testid="confirm-delete-all-user-data"
              className="flex flex-row items-center gap-2"
              onClick={() => {
                handleDelete();
              }}
            >
              Delete All Data{disabled && <LoadingSpinner size={16} />}
            </Button>
          </div>
        </div>
      </Modal>
    </SettingsSection>
  );
}
function AppVersionSection() {
  var { currentVersion: currentVersion } = useManualUpdateNudge(),
    electronNativeFeature = useFeatureManager().get("electronNativeFeature");
  return (currentVersion = currentVersion || electronNativeFeature?.appVersion) ? (
    <div className="flex flex-col gap-4">
      <div className="font-medium">Version</div>
      <SettingsCard>
        <SettingsRow
          label="App version"
          rightElement={
            <span data-testid="app-version" className="text-muted-foreground font-mono select-text">
              {currentVersion}
            </span>
          }
        />
      </SettingsCard>
    </div>
  ) : null;
}
export function useDebouncedInputSave(onFocus, onSave) {
  var [value, setValue] = React.useState(onFocus),
    [prevValue, setPrevValue] = React.useState(onFocus),
    [focusState] = React.useState(() => ({
      focused: false,
    }));
  if (onFocus !== prevValue) {
    setPrevValue(onFocus);
    if (!focusState.focused) {
      setValue(onFocus);
    }
  }
  var save = React.useMemo(
    () => (0, lodash.debounce)((nextValue) => onSave(nextValue), 500),
    [onSave, 500]
  );
  React.useEffect(() => () => save.flush(), [save]);
  onFocus = React.useCallback(() => {
    focusState.focused = true;
  }, [focusState]);
  var onBlur = React.useCallback(() => {
      focusState.focused = false;
      save.flush();
    }, [focusState, save]),
    flushSave = React.useCallback(() => {
      save.flush();
    }, [save]);
  return {
    value: value,
    setValue: setValue,
    save: save,
    flushSave: flushSave,
    onFocus: onFocus,
    onBlur: onBlur,
  };
}
export function useIsRemoteControlAvailable() {
  return useFeatureManager().get("remoteControl")?.available ?? false;
}
export function useRemoteControlInfo(enabled, { cascadeId: cascadeId, email: email } = {}) {
  var getRemoteControlInfo = React.useContext(AgentServiceContext)?.getRemoteControlInfo,
    [state, setState] = React.useState(DEFAULT_REMOTE_CONTROL_STATE);
  React.useEffect(() => {
    if (enabled && getRemoteControlInfo) {
      var cancelled = false,
        retryCount = 0,
        timeoutId,
        poll = () => {
          getRemoteControlInfo()
            .then((url) => {
              if (!cancelled) {
                if (url.enabled && url.instanceId && url.companionOrigin) {
                  url = `${url.companionOrigin}/r/${encodeURIComponent(url.instanceId)}`;
                  url = cascadeId ? `${url}?p=${encodeURIComponent(`c/${cascadeId}`)}` : url;
                  url = wrapWithAccountChooserUrl(url, email);
                  setState({
                    loading: false,
                    enabled: true,
                    url: url,
                  });
                } else {
                  retryCount++;
                  if (retryCount < 10) {
                    timeoutId = setTimeout(poll, 1e3);
                  } else {
                    setState({
                      loading: false,
                      enabled: false,
                    });
                  }
                }
              }
            })
            .catch((error) => {
              if (!cancelled) {
                setState({
                  loading: false,
                  enabled: false,
                  error: formatErrorMessage(error),
                });
              }
            });
        };
      setState({
        loading: true,
        enabled: false,
      });
      poll();
      return () => {
        cancelled = true;
        if (timeoutId !== undefined) {
          clearTimeout(timeoutId);
        }
      };
    }
    setState(DEFAULT_REMOTE_CONTROL_STATE);
  }, [enabled, cascadeId, email, getRemoteControlInfo]);
  return state;
}
function gexp(exponent) {
  for (; exponent < 0;) exponent += 255;
  for (; exponent >= 256;) exponent -= 255;
  return QR_EXP_TABLE[exponent];
}
function glog(value) {
  if (value < 1) throw Error(`glog(${value})`);
  return QR_LOG_TABLE[value];
}
function putQrBit(bitBuffer, bit) {
  var byteIndex = Math.floor(bitBuffer.length / 8);
  if (bitBuffer.buffer.length <= byteIndex) {
    bitBuffer.buffer.push(0);
  }
  if (bit) {
    bitBuffer.buffer[byteIndex] |= 128 >>> (bitBuffer.length % 8);
  }
  bitBuffer.length++;
}
function getQrRsBlocks(typeNumber, errorCorrectionLevel) {
  typeNumber =
    QR_RS_BLOCK_TABLE[
      (typeNumber - 1) * 4 +
        (errorCorrectionLevel === 1
          ? 0
          : errorCorrectionLevel === 0
            ? 1
            : errorCorrectionLevel === 3
              ? 2
              : 3)
    ];
  errorCorrectionLevel = [];
  for (let c = 0; c < typeNumber.length; c += 3) {
    let count = typeNumber[c],
      totalCount = typeNumber[c + 1],
      dataCount = typeNumber[c + 2];
    for (let h = 0; h < count; h++)
      errorCorrectionLevel.push({
        totalCount: totalCount,
        dataCount: dataCount,
      });
  }
  return errorCorrectionLevel;
}
function getBCHDigit(data) {
  for (var digit = 0; data !== 0;) {
    digit++;
    data >>>= 1;
  }
  return digit;
}
function getMaskFunction(maskPattern) {
  switch (maskPattern) {
    case 0:
      return (row, col) => (row + col) % 2 === 0;
    case 1:
      return (row) => row % 2 === 0;
    case 2:
      return (row, col) => col % 3 === 0;
    case 3:
      return (row, col) => (row + col) % 3 === 0;
    case 4:
      return (row, col) => (Math.floor(row / 2) + Math.floor(col / 3)) % 2 === 0;
    case 5:
      return (row, col) => ((row * col) % 2) + ((row * col) % 3) === 0;
    case 6:
      return (row, col) => (((row * col) % 2) + ((row * col) % 3)) % 2 === 0;
    case 7:
      return (row, col) => (((row * col) % 3) + ((row + col) % 2)) % 2 === 0;
    default:
      throw Error(`bad maskPattern:${maskPattern}`);
  }
}
function populateQrMatrix(qrCode, isTest, maskPattern) {
  qrCode.modules = Array.from(
    {
      length: qrCode.moduleCount,
    },
    () => Array(qrCode.moduleCount).fill(null)
  );
  setupPositionProbePattern(qrCode, 0, 0);
  setupPositionProbePattern(qrCode, qrCode.moduleCount - 7, 0);
  setupPositionProbePattern(qrCode, 0, qrCode.moduleCount - 7);
  setupPositionAdjustPattern(qrCode);
  setupTimingPattern(qrCode);
  setupTypeInfo(qrCode, isTest, maskPattern);
  if (qrCode.typeNumber >= 7) {
    setupTypeNumber(qrCode, isTest);
  }
  mapData(qrCode, qrCode.dataCodewords, maskPattern);
}
function getLostPoint(qrMatrix) {
  var moduleCount = qrMatrix.moduleCount,
    lostPoint = 0;
  for (var d = 0; d < moduleCount; d++) {
    var f = qrMatrix.modules[d][0] === true,
      count = 0;
    for (var innerIndex = 0; innerIndex < moduleCount; innerIndex++) {
      var isDark = qrMatrix.modules[d][innerIndex] === true;
      if (isDark === f) {
        count++;
      } else {
        if (count >= 5) {
          lostPoint += count - 2;
        }
        count = 1;
        f = isDark;
      }
    }
    if (count >= 5) {
      lostPoint += count - 2;
    }
  }
  for (d = 0; d < moduleCount; d++) {
    f = qrMatrix.modules[0][d] === true;
    count = 0;
    for (innerIndex = 0; innerIndex < moduleCount; innerIndex++) {
      isDark = qrMatrix.modules[innerIndex][d] === true;
      if (isDark === f) count++;
      else {
        if (count >= 5) lostPoint += count - 2;
        count = 1;
        f = isDark;
      }
    }
    if (count >= 5) {
      lostPoint += count - 2;
    }
  }
  for (d = 0; d < moduleCount - 1; d++)
    for (f = 0; f < moduleCount - 1; f++) {
      count = 0;
      if (qrMatrix.modules[d][f] === true) count++;
      if (qrMatrix.modules[d + 1][f] === true) count++;
      if (qrMatrix.modules[d][f + 1] === true) count++;
      if (qrMatrix.modules[d + 1][f + 1] === true) count++;
      if (count === 0 || count === 4) lostPoint += 3;
    }
  for (d = 0; d < moduleCount; d++)
    for (f = 0; f < moduleCount - 10; f++) {
      if (
        qrMatrix.modules[d][f + 1] !== true &&
        qrMatrix.modules[d][f + 4] === true &&
        qrMatrix.modules[d][f + 5] !== true &&
        qrMatrix.modules[d][f + 6] === true &&
        qrMatrix.modules[d][f + 9] !== true &&
        ((qrMatrix.modules[d][f] === true &&
          qrMatrix.modules[d][f + 2] === true &&
          qrMatrix.modules[d][f + 3] === true &&
          qrMatrix.modules[d][f + 7] !== true &&
          qrMatrix.modules[d][f + 8] !== true &&
          qrMatrix.modules[d][f + 10] !== true) ||
          (qrMatrix.modules[d][f] !== true &&
            qrMatrix.modules[d][f + 2] !== true &&
            qrMatrix.modules[d][f + 3] !== true &&
            qrMatrix.modules[d][f + 7] === true &&
            qrMatrix.modules[d][f + 8] === true &&
            qrMatrix.modules[d][f + 10] === true))
      )
        lostPoint += 40;
    }
  for (d = 0; d < moduleCount; d++)
    for (f = 0; f < moduleCount - 10; f++) {
      if (
        qrMatrix.modules[f + 1][d] !== true &&
        qrMatrix.modules[f + 4][d] === true &&
        qrMatrix.modules[f + 5][d] !== true &&
        qrMatrix.modules[f + 6][d] === true &&
        qrMatrix.modules[f + 9][d] !== true &&
        ((qrMatrix.modules[f][d] === true &&
          qrMatrix.modules[f + 2][d] === true &&
          qrMatrix.modules[f + 3][d] === true &&
          qrMatrix.modules[f + 7][d] !== true &&
          qrMatrix.modules[f + 8][d] !== true &&
          qrMatrix.modules[f + 10][d] !== true) ||
          (qrMatrix.modules[f][d] !== true &&
            qrMatrix.modules[f + 2][d] !== true &&
            qrMatrix.modules[f + 3][d] !== true &&
            qrMatrix.modules[f + 7][d] === true &&
            qrMatrix.modules[f + 8][d] === true &&
            qrMatrix.modules[f + 10][d] === true))
      )
        lostPoint += 40;
    }
  d = 0;
  for (f = 0; f < moduleCount; f++)
    for (count = 0; count < moduleCount; count++) {
      if (qrMatrix.modules[f][count] === true) d++;
    }
  return (lostPoint += Math.floor(Math.abs((d / (moduleCount * moduleCount)) * 100 - 50) / 5) * 10);
}
function buildQrMatrix(qrMatrix) {
  var bestMaskPattern = 0,
    minLostPoint = 0;
  for (let maskPattern = 0; maskPattern < 8; maskPattern++) {
    populateQrMatrix(qrMatrix, true, maskPattern);
    let lostPoint = getLostPoint(qrMatrix);
    if (maskPattern === 0 || lostPoint < minLostPoint) {
      minLostPoint = lostPoint;
      bestMaskPattern = maskPattern;
    }
  }
  populateQrMatrix(qrMatrix, false, bestMaskPattern);
  return qrMatrix.modules.map((row) => row.map((item) => item === true));
}
function setupPositionProbePattern(qrMatrix, row, col) {
  for (let rowOffset = -1; rowOffset <= 7; rowOffset++)
    if (!(row + rowOffset <= -1 || qrMatrix.moduleCount <= row + rowOffset))
      for (let colOffset = -1; colOffset <= 7; colOffset++) {
        if (!(col + colOffset <= -1 || qrMatrix.moduleCount <= col + colOffset))
          qrMatrix.modules[row + rowOffset][col + colOffset] =
            (rowOffset >= 0 && rowOffset <= 6 && (colOffset === 0 || colOffset === 6)) ||
            (colOffset >= 0 && colOffset <= 6 && (rowOffset === 0 || rowOffset === 6)) ||
            (rowOffset >= 2 && rowOffset <= 4 && colOffset >= 2 && colOffset <= 4);
      }
}
function setupPositionAdjustPattern(qrMatrix) {
  var positions = QR_PATTERN_POSITION_TABLE[qrMatrix.typeNumber - 1];
  for (let row of positions)
    for (let col of positions)
      if (qrMatrix.modules[row][col] === null)
        for (let rowOffset = -2; rowOffset <= 2; rowOffset++)
          for (let colOffset = -2; colOffset <= 2; colOffset++)
            qrMatrix.modules[row + rowOffset][col + colOffset] =
              rowOffset === -2 ||
              rowOffset === 2 ||
              colOffset === -2 ||
              colOffset === 2 ||
              (rowOffset === 0 && colOffset === 0);
}
function setupTimingPattern(qrMatrix) {
  for (var index = 8; index < qrMatrix.moduleCount - 8; index++) {
    if (qrMatrix.modules[index][6] === null) qrMatrix.modules[index][6] = index % 2 === 0;
  }
  for (index = 8; index < qrMatrix.moduleCount - 8; index++) {
    if (qrMatrix.modules[6][index] === null) qrMatrix.modules[6][index] = index % 2 === 0;
  }
}
function setupTypeInfo(qrMatrix, isTest, maskPattern) {
  maskPattern |= qrMatrix.ecLevel << 3;
  for (var d = maskPattern << 10; getBCHDigit(d) - getBCHDigit(1335) >= 0;)
    d ^= 1335 << (getBCHDigit(d) - getBCHDigit(1335));
  maskPattern = ((maskPattern << 10) | d) ^ 21522;
  for (d = 0; d < 15; d++) {
    var isDark = !isTest && ((maskPattern >> d) & 1) === 1;
    if (d < 6) {
      qrMatrix.modules[d][8] = isDark;
    } else {
      if (d < 8) {
        qrMatrix.modules[d + 1][8] = isDark;
      } else {
        qrMatrix.modules[qrMatrix.moduleCount - 15 + d][8] = isDark;
      }
    }
  }
  for (d = 0; d < 15; d++) {
    isDark = !isTest && ((maskPattern >> d) & 1) === 1;
    if (d < 8) qrMatrix.modules[8][qrMatrix.moduleCount - d - 1] = isDark;
    else if (d < 9) qrMatrix.modules[8][15 - d - 1 + 1] = isDark;
    else qrMatrix.modules[8][15 - d - 1] = isDark;
  }
  qrMatrix.modules[qrMatrix.moduleCount - 8][8] = !isTest;
}
function setupTypeNumber(qrMatrix, isTest) {
  var typeNumberBits = qrMatrix.typeNumber;
  for (var d = typeNumberBits << 12; getBCHDigit(d) - getBCHDigit(7973) >= 0;)
    d ^= 7973 << (getBCHDigit(d) - getBCHDigit(7973));
  typeNumberBits = (typeNumberBits << 12) | d;
  for (d = 0; d < 18; d++)
    qrMatrix.modules[Math.floor(d / 3)][(d % 3) + qrMatrix.moduleCount - 8 - 3] =
      !isTest && ((typeNumberBits >> d) & 1) === 1;
  for (d = 0; d < 18; d++)
    qrMatrix.modules[(d % 3) + qrMatrix.moduleCount - 8 - 3][Math.floor(d / 3)] =
      !isTest && ((typeNumberBits >> d) & 1) === 1;
}
function mapData(qrMatrix, dataCodewords, maskPattern) {
  var rowStep = -1,
    row = qrMatrix.moduleCount - 1,
    bitIndex = 7,
    byteIndex = 0;
  maskPattern = getMaskFunction(maskPattern);
  for (let col = qrMatrix.moduleCount - 1; col > 0; col -= 2)
    for (col === 6 && col--; ;) {
      for (let colOffset = 0; colOffset < 2; colOffset++)
        if (qrMatrix.modules[row][col - colOffset] === null) {
          let isDark = false;
          if (byteIndex < dataCodewords.length) {
            isDark = ((dataCodewords[byteIndex] >>> bitIndex) & 1) === 1;
          }
          if (maskPattern(row, col - colOffset)) {
            isDark = !isDark;
          }
          qrMatrix.modules[row][col - colOffset] = isDark;
          bitIndex--;
          if (bitIndex === -1) {
            byteIndex++;
            bitIndex = 7;
          }
        }
      row += rowStep;
      if (row < 0 || qrMatrix.moduleCount <= row) {
        row -= rowStep;
        rowStep = -rowStep;
        break;
      }
    }
}
function hasQrCapacity(value, errorCorrectionLevel, length) {
  errorCorrectionLevel = getQrRsBlocks(value, errorCorrectionLevel);
  var totalDataCount = 0;
  for (let rsBlock of errorCorrectionLevel) totalDataCount += rsBlock.dataCount;
  return 4 + (value < 10 ? 8 : 16) + length * 8 <= totalDataCount * 8;
}
function encodeQrMatrix(value, errorCorrectionLevel = 0) {
  if (typeof TextEncoder !== "undefined") value = Array.from(new TextEncoder().encode(value));
  else {
    var rsBlocks = [];
    for (var bitBuffer = 0; bitBuffer < value.length; bitBuffer++) {
      var dataBytes = value.charCodeAt(bitBuffer);
      if (dataBytes < 128) {
        rsBlocks.push(dataBytes);
      } else {
        if (dataBytes < 2048) {
          rsBlocks.push(192 | (dataBytes >> 6), 128 | (dataBytes & 63));
        } else {
          if (dataBytes < 55296 || dataBytes >= 57344) {
            rsBlocks.push(
              224 | (dataBytes >> 12),
              128 | ((dataBytes >> 6) & 63),
              128 | (dataBytes & 63)
            );
          } else {
            bitBuffer++;
            dataBytes = 65536 + (((dataBytes & 1023) << 10) | (value.charCodeAt(bitBuffer) & 1023));
            rsBlocks.push(
              240 | (dataBytes >> 18),
              128 | ((dataBytes >> 12) & 63),
              128 | ((dataBytes >> 6) & 63),
              128 | (dataBytes & 63)
            );
          }
        }
      }
    }
    value = rsBlocks;
  }
  dataBytes = value;
  for (value = 1; value <= 40 && !hasQrCapacity(value, errorCorrectionLevel, dataBytes.length);)
    value++;
  if (value > 40) throw Error("data too long for a QR code");
  var dataBlocks = value;
  rsBlocks = getQrRsBlocks(dataBlocks, errorCorrectionLevel);
  bitBuffer = new QRBitBuffer();
  bitBuffer.put(4, 4);
  bitBuffer.put(dataBytes.length, dataBlocks < 10 ? 8 : 16);
  for (var ecBlocks of dataBytes) bitBuffer.put(ecBlocks, 8);
  ecBlocks = 0;
  for (var totalDataBits of rsBlocks) ecBlocks += totalDataBits.dataCount;
  totalDataBits = ecBlocks * 8;
  if (bitBuffer.length > totalDataBits)
    throw Error(`code length overflow. (${bitBuffer.length}>${totalDataBits})`);
  for (bitBuffer.length + 4 <= totalDataBits && bitBuffer.put(0, 4); bitBuffer.length % 8 !== 0;)
    putQrBit(bitBuffer, false);
  for (; !(bitBuffer.length >= totalDataBits);) {
    bitBuffer.put(236, 8);
    if (bitBuffer.length >= totalDataBits) break;
    bitBuffer.put(17, 8);
  }
  var offset = 0;
  totalDataBits = dataBytes = 0;
  dataBlocks = [];
  ecBlocks = [];
  for (var rsBlock of rsBlocks) {
    var dataCount = rsBlock.dataCount,
      ecCount = rsBlock.totalCount - dataCount;
    dataBytes = Math.max(dataBytes, dataCount);
    totalDataBits = Math.max(totalDataBits, ecCount);
    let blockData = Array(dataCount);
    for (var q = 0; q < blockData.length; q++) blockData[q] = 255 & bitBuffer.buffer[q + offset];
    offset += dataCount;
    dataCount = new QRPolynomial([1], 0);
    for (q = 0; q < ecCount; q++) dataCount = dataCount.multiply(new QRPolynomial([1, gexp(q)], 0));
    ecCount = new QRPolynomial(blockData, dataCount.getLength() - 1).mod(dataCount);
    dataCount = Array(dataCount.getLength() - 1);
    for (q = 0; q < dataCount.length; q++) {
      let modIndex = q + ecCount.getLength() - dataCount.length;
      dataCount[q] = modIndex >= 0 ? ecCount.get(modIndex) : 0;
    }
    dataBlocks.push(blockData);
    ecBlocks.push(dataCount);
  }
  rsBlock = 0;
  for (var codewords of rsBlocks) rsBlock += codewords.totalCount;
  codewords = Array(rsBlock);
  rsBlock = 0;
  for (bitBuffer = 0; bitBuffer < dataBytes; bitBuffer++)
    for (offset = 0; offset < rsBlocks.length; offset++) {
      if (bitBuffer < dataBlocks[offset].length)
        codewords[rsBlock++] = dataBlocks[offset][bitBuffer];
    }
  for (bitBuffer = 0; bitBuffer < totalDataBits; bitBuffer++)
    for (dataBytes = 0; dataBytes < rsBlocks.length; dataBytes++) {
      if (bitBuffer < ecBlocks[dataBytes].length)
        codewords[rsBlock++] = ecBlocks[dataBytes][bitBuffer];
    }
  return buildQrMatrix(new QrCodeMatrix(value, errorCorrectionLevel, codewords));
}
function useCopyFlash() {
  var [copied, setCopied] = React.useState(false),
    undefinedRef = React.useRef(undefined);
  React.useEffect(
    () => () => {
      if (undefinedRef.current !== undefined) {
        clearTimeout(undefinedRef.current);
      }
    },
    []
  );
  var flash = React.useCallback(() => {
    setCopied(true);
    if (undefinedRef.current !== undefined) {
      clearTimeout(undefinedRef.current);
    }
    undefinedRef.current = setTimeout(() => {
      setCopied(false);
    }, 2e3);
  }, [2e3]);
  return {
    copied: copied,
    flash: flash,
  };
}
function fetchWslState() {
  var wslApi = window.wsl;
  if (wslApi) {
    wslStatePromise ||= wslApi.getState().finally(() => {
      wslStatePromise = null;
    });
    return wslStatePromise;
  }
}
export function useWslState() {
  var [wslState, setWslState] = React.useState(null);
  React.useEffect(() => {
    var cancelled = false;
    fetchWslState()?.then((result) => {
      if (!cancelled) {
        setWslState(result);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);
  return wslState;
}
function WslSettingsSection() {
  var wslState = useWslState();
  if (!wslState?.available || wslState.distros.length === 0) return null;
  var activeDistro = wslState.activeDistro;
  return (
    <>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-0.5">
          <div className="font-medium">Windows Subsystem for Linux</div>
          <span className="text-sm text-muted-foreground">
            Run the app against a Linux environment. Connecting relaunches the app into the selected
            WSL distro.
          </span>
        </div>
        <SettingsCard>
          {wslState.distros.map((distro) => {
            var disabled = distro.name === activeDistro;
            return (
              <SettingsRow
                key={distro.name}
                label={distro.name}
                badge={disabled ? "Connected" : undefined}
                rightElement={
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={disabled}
                    data-testid={`wsl-connect-${distro.name}`}
                    onClick={() => void window.wsl?.connect(distro.name)}
                  >
                    {disabled ? "Connected" : "Connect"}
                  </Button>
                }
              />
            );
          })}
        </SettingsCard>
      </div>
      {activeDistro && (
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-0.5">
            <div className="font-medium">Local Windows environment</div>
            <span className="text-sm text-muted-foreground">
              The app is currently connected to a WSL distro. Reopening locally relaunches it
              directly on Windows.
            </span>
          </div>
          <SettingsCard>
            <SettingsRow
              label="Local Windows environment"
              rightElement={
                <Button
                  variant="outline"
                  size="sm"
                  data-testid="wsl-reopen-locally"
                  onClick={() => void window.wsl?.connect("")}
                >
                  Reopen Locally
                </Button>
              }
            />
          </SettingsCard>
        </div>
      )}
    </>
  );
}
function useSelectPositionerContext() {
  var context = React.useContext(SelectPositionerContext);
  if (!context)
    throw Error(
      "Base UI: SelectPositionerContext is missing. SelectPositioner parts must be placed within <Select.Positioner>."
    );
  return context;
}
function useSelectRootContext() {
  var context = React.useContext(SelectRootContext);
  if (context === null)
    throw Error(
      "Base UI: SelectRootContext is missing. Select parts must be placed within <Select.Root>."
    );
  return context;
}
function useSelectFloatingContext() {
  var context = React.useContext(SelectFloatingContext);
  if (context === null)
    throw Error(
      "Base UI: SelectFloatingContext is missing. Select parts must be placed within <Select.Root>."
    );
  return context;
}
function useSelectGroupContext() {
  var context = React.useContext(SelectGroupContext);
  if (context === undefined)
    throw Error(
      "Base UI: SelectGroupContext is missing. SelectGroup parts must be placed within <Select.Group>."
    );
  return context;
}
function useSelectItemContext() {
  var context = React.useContext(SelectItemContext);
  if (!context)
    throw Error(
      "Base UI: SelectItemContext is missing. SelectItem parts must be placed within <Select.Item>."
    );
  return context;
}
function useSyncLabelId(id, setLabelId) {
  var baseUiId = useBaseUiId(id);
  useIsoLayoutEffect(() => {
    setLabelId(baseUiId);
    return () => {
      setLabelId(undefined);
    };
  }, [baseUiId, setLabelId]);
  return baseUiId;
}
function useLabel(id = {}) {
  function onMouseDown(event) {
    if (!getTarget(event.nativeEvent)?.closest("button,input,select,textarea")) {
      if (!event.defaultPrevented && event.detail > 1) {
        event.preventDefault();
      }
      if (!native) {
        if (focusControl) {
          focusControl(event, resolvedControlId);
        } else {
          if (resolvedControlId) {
            event = getDocument(event.currentTarget).getElementById(resolvedControlId);
            if (isHTMLElement2(event)) {
              event.focus({
                focusVisible: true,
              });
            }
          }
        }
      }
    }
  }
  var {
      id: id2,
      fallbackControlId: fallbackControlId,
      native = false,
      setLabelId: setLabelId,
      focusControl: focusControl,
    } = id,
    { controlId: controlId, setLabelId: setLabelId2 } = useLabelableContext();
  id = useStableCallback((labelId) => {
    setLabelId2(labelId);
    setLabelId?.(labelId);
  });
  id = useSyncLabelId(id2, id);
  var resolvedControlId = controlId ?? fallbackControlId;
  return native
    ? {
        id: id,
        htmlFor: resolvedControlId ?? undefined,
        onMouseDown: onMouseDown,
      }
    : {
        id: id,
        onClick: onMouseDown,
        onPointerDown(pointerEvent) {
          pointerEvent.preventDefault();
        },
      };
}
function assignElementStyles(element, styles) {
  if (element) {
    Object.assign(element.style, styles);
  }
}
function clampAndSnapScrollTop(currentScrollTop, scrollTop) {
  if (scrollTop <= 0) return 0;
  currentScrollTop = clamp(currentScrollTop, 0, scrollTop);
  var distanceToBottom = scrollTop - currentScrollTop,
    isNearTop = currentScrollTop <= 1,
    isNearBottom = distanceToBottom <= 1;
  return isNearTop && isNearBottom
    ? currentScrollTop <= distanceToBottom
      ? 0
      : scrollTop
    : isNearTop
      ? 0
      : isNearBottom
        ? scrollTop
        : currentScrollTop;
}
function parseMaxHeight(styles) {
  styles = styles.maxHeight || "";
  return styles.endsWith("px") ? parseFloat(styles) || Infinity : Infinity;
}
function unscaleHeight(height, scale) {
  return height / scale.y;
}
function unscaleClientRect(rect, scrollTop) {
  return rectToClientRect({
    x: rect.x / scrollTop.x,
    y: rect.y / scrollTop.y,
    width: rect.width / scrollTop.x,
    height: rect.height / scrollTop.y,
  });
}
function resetPopupTransformStyles(popup) {
  var style = popup.style,
    savedStyles = {};
  for (let [property, resetValue] of SELECT_TRANSFORM_RESET_STYLES) {
    popup = property;
    let value = resetValue;
    savedStyles[popup] = style.getPropertyValue(popup);
    style.setProperty(popup, value, "important");
  }
  return () => {
    for (let [propName] of SELECT_TRANSFORM_RESET_STYLES) {
      let cssProperty = propName,
        savedValue = savedStyles[cssProperty];
      if (savedValue) {
        style.setProperty(cssProperty, savedValue);
      } else {
        style.removeProperty(cssProperty);
      }
    }
  };
}
function BaseUiSelectRoot(props) {
  var {
      id: id,
      value: controlled,
      defaultValue = null,
      onValueChange: onValueChange,
      open: open2,
      defaultOpen = false,
      onOpenChange: onOpenChange,
      name: name,
      form: form,
      autoComplete: autoComplete,
      disabled = false,
      readOnly = false,
      required = false,
      modal = true,
      actionsRef: actionsRef,
      inputRef: inputRef,
      onOpenChangeComplete: onOpenChangeComplete,
      items: items,
      multiple = false,
      itemToStringLabel: itemToStringLabel,
      itemToStringValue: itemToStringValue,
      isItemEqualToValue = defaultIsItemEqualToValue,
      highlightItemOnHover = true,
      children: children,
    } = props,
    { clearErrors: clearErrors } = React.useContext(FormContext),
    {
      setDirty: setDirty,
      setTouched: setTouched,
      setFocused: setFocused,
      shouldValidateOnChange: shouldValidateOnChange,
      validityData: validityData,
      setFilled: setFilled,
      name: name2,
      disabled: disabled2,
      validation: validation,
      validationMode: validationMode,
    } = useFieldRootContext(),
    id2 = useLabelableId({
      id: id,
    }),
    disabled3 = disabled2 || disabled,
    name3 = name2 ?? name,
    [value, setValueState] = useControlled({
      controlled: controlled,
      default: multiple ? (defaultValue ?? disabledIndices) : defaultValue,
      name: "Select",
      state: "value",
    }),
    [open, setOpenState] = useControlled({
      controlled: open2,
      default: defaultOpen,
      name: "Select",
      state: "open",
    }),
    listRef = React.useRef([]),
    labelsRef = React.useRef([]),
    ref = React.useRef(null),
    scrollHandlerRef = React.useRef(null),
    scrollArrowsMountedCountRef = React.useRef(0),
    valueRef = React.useRef(null),
    valuesRef = React.useRef([]),
    typingRef = React.useRef(false),
    keyboardActiveRef = React.useRef(false),
    firstItemTextRef = React.useRef(null),
    selectedItemTextRef = React.useRef(null),
    selectionRef = React.useRef({
      allowSelectedMouseUp: false,
      allowUnselectedMouseUp: false,
      dragY: 0,
    }),
    alignItemWithTriggerActiveRef = React.useRef(false),
    {
      mounted: mounted,
      setMounted: setMounted,
      transitionStatus: transitionStatus,
    } = useTransitionStatus(open),
    { openMethod: openMethod, triggerProps: triggerProps2 } = useOpenInteractionType(open),
    store = useRefWithInit(
      () =>
        new Store({
          id: id2,
          labelId: undefined,
          modal: modal,
          multiple: multiple,
          itemToStringLabel: itemToStringLabel,
          itemToStringValue: itemToStringValue,
          isItemEqualToValue: isItemEqualToValue,
          value: value,
          open: open,
          mounted: mounted,
          transitionStatus: transitionStatus,
          items: items,
          forceMount: false,
          openMethod: null,
          activeIndex: null,
          selectedIndex: null,
          popupProps: {},
          triggerProps: {},
          triggerElement: null,
          positionerElement: null,
          listElement: null,
          popupSide: null,
          scrollUpArrowVisible: false,
          scrollDownArrowVisible: false,
          hasScrollArrows: false,
        })
    ).current,
    activeIndex = useBaseUiStore(store, selectActiveIndexSelector, undefined, undefined, undefined),
    selectedIndex = useBaseUiStore(
      store,
      selectSelectedIndexSelector,
      undefined,
      undefined,
      undefined
    ),
    reference = useBaseUiStore(store, baseUiSelector9, undefined, undefined, undefined),
    floating = useBaseUiStore(store, selectPositionerElement, undefined, undefined, undefined);
  props = usePreviousValue(openMethod);
  var openMethod2 = openMethod ?? props;
  props = React.useMemo(
    () =>
      multiple && Array.isArray(value) && value.length === 0
        ? ""
        : stringifyAsValue(value, itemToStringValue),
    [multiple, value, itemToStringValue]
  );
  var serializedValue = React.useMemo(
      () =>
        multiple && Array.isArray(value)
          ? value.map((item) => stringifyAsValue(item, itemToStringValue))
          : stringifyAsValue(value, itemToStringValue),
      [multiple, value, itemToStringValue]
    ),
    triggerElementRef = useLatestRef(store.state.triggerElement),
    stableCallback = useStableCallback(() => serializedValue);
  useRegisterFieldControl(triggerElementRef, id2, value, stableCallback);
  var initialValueRef = React.useRef(value),
    hasValue = multiple ? Array.isArray(value) && value.length > 0 : value != null;
  useIsoLayoutEffect(() => {
    if (value !== initialValueRef.current) {
      store.set("forceMount", true);
    }
  }, [store, value]);
  useIsoLayoutEffect(() => {
    setFilled(hasValue);
  }, [hasValue, setFilled]);
  useIsoLayoutEffect(
    function () {
      var resolvedSelectedIndex = valuesRef.current;
      if (multiple) {
        let selectedValues = Array.isArray(value) ? value : [];
        if (selectedValues.length === 0) {
          resolvedSelectedIndex = null;
        } else {
          resolvedSelectedIndex = findItemIndex(
            resolvedSelectedIndex,
            selectedValues[selectedValues.length - 1],
            isItemEqualToValue
          );
          resolvedSelectedIndex = resolvedSelectedIndex === -1 ? null : resolvedSelectedIndex;
        }
      } else {
        resolvedSelectedIndex = findItemIndex(resolvedSelectedIndex, value, isItemEqualToValue);
        resolvedSelectedIndex = resolvedSelectedIndex === -1 ? null : resolvedSelectedIndex;
      }
      if (resolvedSelectedIndex === null) {
        selectedItemTextRef.current = null;
      }
      if (!open) {
        store.set("selectedIndex", resolvedSelectedIndex);
      }
    },
    [hasValue, multiple, open, value, valuesRef, isItemEqualToValue, store, selectedItemTextRef]
  );
  useValueChanged(value, () => {
    clearErrors(name3);
    setDirty(value !== validityData.initialValue);
    if (shouldValidateOnChange()) {
      validation.commit(value);
    } else {
      validation.commit(value, true);
    }
  });
  var setOpen = useStableCallback((nextOpen, eventDetails) => {
      onOpenChange?.(nextOpen, eventDetails);
      if (
        !eventDetails.isCanceled &&
        (setOpenState(nextOpen),
        nextOpen ||
          (eventDetails.reason !== "focus-out" && eventDetails.reason !== "outside-press") ||
          (setTouched(true),
          setFocused(false),
          validationMode === "onBlur" && validation.commit(value)),
        !nextOpen && store.state.activeIndex !== null)
      ) {
        let activeItemElement = listRef.current[store.state.activeIndex];
        queueMicrotask(() => {
          activeItemElement?.setAttribute("tabindex", "-1");
        });
      }
    }),
    db = useStableCallback(() => {
      setMounted(false);
      store.update({
        activeIndex: null,
        openMethod: null,
      });
      onOpenChangeComplete?.(false);
    });
  useOpenChangeComplete({
    enabled: !actionsRef,
    open: open,
    ref: ref,
    onComplete() {
      if (!open) {
        db();
      }
    },
  });
  React.useImperativeHandle(
    actionsRef,
    () => ({
      unmount: db,
    }),
    [db]
  );
  var setValue = useStableCallback((nextValue, changeDetails) => {
      onValueChange?.(nextValue, changeDetails);
      if (!changeDetails.isCanceled) {
        setValueState(nextValue);
      }
    }),
    handleScrollArrowVisibility = useStableCallback(() => {
      var listElement = store.state.listElement || ref.current;
      if (listElement) {
        var maxScrollTop = Math.max(0, listElement.scrollHeight - listElement.clientHeight),
          scrollTop = clampAndSnapScrollTop(listElement.scrollTop, maxScrollTop);
        listElement = scrollTop > 0;
        maxScrollTop = scrollTop < maxScrollTop;
        if (store.state.scrollUpArrowVisible !== listElement) {
          store.set("scrollUpArrowVisible", listElement);
        }
        if (store.state.scrollDownArrowVisible !== maxScrollTop) {
          store.set("scrollDownArrowVisible", maxScrollTop);
        }
      }
    }),
    value2 = useFloatingRootContext({
      open: open,
      onOpenChange: setOpen,
      elements: {
        reference: reference,
        floating: floating,
      },
    }),
    click = useClick(value2, {
      enabled: !readOnly && !disabled3,
      event: "mousedown",
    }),
    dismiss = useDismiss(value2),
    listNavigation = useListNavigation(value2, {
      enabled: !readOnly && !disabled3,
      listRef: listRef,
      activeIndex: activeIndex,
      selectedIndex: selectedIndex,
      disabledIndices: disabledIndices,
      onNavigate(nextActiveIndex) {
        if (nextActiveIndex !== null || open) {
          store.set("activeIndex", nextActiveIndex);
        }
      },
      focusItemOnHover: highlightItemOnHover,
    }),
    typeahead = useTypeahead(value2, {
      enabled: !readOnly && !disabled3 && (open || !multiple),
      listRef: labelsRef,
      activeIndex: activeIndex,
      selectedIndex: selectedIndex,
      onMatch(matchedIndex) {
        if (open) {
          store.set("activeIndex", matchedIndex);
        } else {
          setValue(valuesRef.current[matchedIndex], createChangeEventDetails("none"));
        }
      },
      onTyping(current) {
        typingRef.current = current;
      },
    }),
    triggerProps = React.useMemo(() => {
      var mergedTriggerProps = mergeProps(
        typeahead.reference,
        listNavigation.reference,
        dismiss.reference,
        click.reference,
        triggerProps2
      );
      if (id2) {
        mergedTriggerProps.id = id2;
      }
      return mergedTriggerProps;
    }, [
      click.reference,
      typeahead.reference,
      listNavigation.reference,
      dismiss.reference,
      triggerProps2,
      id2,
    ]),
    popupProps = React.useMemo(
      () =>
        mergeProps(
          FOCUSABLE_POPUP_PROPS,
          typeahead.floating,
          listNavigation.floating,
          dismiss.floating
        ),
      [typeahead.floating, listNavigation.floating, dismiss.floating]
    ),
    item = listNavigation.item ?? activeTriggerProps;
  useOnFirstRender(() => {
    store.update({
      popupProps: popupProps,
      triggerProps: triggerProps,
    });
  });
  useIsoLayoutEffect(() => {
    store.update({
      id: id2,
      modal: modal,
      multiple: multiple,
      value: value,
      open: open,
      mounted: mounted,
      transitionStatus: transitionStatus,
      popupProps: popupProps,
      triggerProps: triggerProps,
      items: items,
      itemToStringLabel: itemToStringLabel,
      itemToStringValue: itemToStringValue,
      isItemEqualToValue: isItemEqualToValue,
      openMethod: openMethod2,
    });
  }, [
    store,
    id2,
    modal,
    multiple,
    value,
    open,
    mounted,
    transitionStatus,
    popupProps,
    triggerProps,
    items,
    itemToStringLabel,
    itemToStringValue,
    isItemEqualToValue,
    openMethod2,
  ]);
  activeIndex = React.useMemo(
    () => ({
      store: store,
      name: name3,
      required: required,
      disabled: disabled3,
      readOnly: readOnly,
      multiple: multiple,
      highlightItemOnHover: highlightItemOnHover,
      setValue: setValue,
      setOpen: setOpen,
      listRef: listRef,
      popupRef: ref,
      scrollHandlerRef: scrollHandlerRef,
      handleScrollArrowVisibility: handleScrollArrowVisibility,
      scrollArrowsMountedCountRef: scrollArrowsMountedCountRef,
      itemProps: item,
      events: value2.context.events,
      valueRef: valueRef,
      valuesRef: valuesRef,
      labelsRef: labelsRef,
      typingRef: typingRef,
      selectionRef: selectionRef,
      firstItemTextRef: firstItemTextRef,
      selectedItemTextRef: selectedItemTextRef,
      validation: validation,
      onOpenChangeComplete: onOpenChangeComplete,
      keyboardActiveRef: keyboardActiveRef,
      alignItemWithTriggerActiveRef: alignItemWithTriggerActiveRef,
      initialValueRef: initialValueRef,
    }),
    [
      store,
      name3,
      required,
      disabled3,
      readOnly,
      multiple,
      highlightItemOnHover,
      setValue,
      setOpen,
      item,
      value2.context.events,
      validation,
      onOpenChangeComplete,
      handleScrollArrowVisibility,
    ]
  );
  selectedIndex = useMergedRefs(inputRef, validation.inputRef);
  reference = multiple && Array.isArray(value) && value.length > 0;
  floating = multiple ? undefined : name3;
  triggerElementRef = React.useMemo(
    () =>
      multiple && Array.isArray(value) && name3
        ? value.map((value) => {
            value = stringifyAsValue(value, itemToStringValue);
            return <input key={value} type="hidden" form={form} name={name3} value={value} />;
          })
        : null,
    [multiple, value, form, name3, itemToStringValue]
  );
  return (
    <SelectRootContext.Provider value={activeIndex}>
      <SelectFloatingContext.Provider value={value2}>
        {children}
        <input
          {...validation.getInputValidationProps({
            onFocus() {
              store.state.triggerElement?.focus({
                focusVisible: true,
              });
            },
            onChange(changeEvent) {
              if (changeEvent.nativeEvent.defaultPrevented || disabled3 || readOnly)
                changeEvent.preventBaseUIHandler?.();
              else {
                var value = changeEvent.currentTarget.value,
                  changeEventDetails = createChangeEventDetails("none", changeEvent.nativeEvent);
                store.set("forceMount", true);
                queueMicrotask(function () {
                  if (!multiple) {
                    var matchedValue = valuesRef.current.find(
                      (item) =>
                        stringifyAsValue(item, itemToStringValue).toLowerCase() ===
                          value.toLowerCase() ||
                        stringifyAsLabel(item, itemToStringLabel).toLowerCase() ===
                          value.toLowerCase()
                    );
                    if (matchedValue != null) {
                      setDirty(matchedValue !== validityData.initialValue);
                      setValue(matchedValue, changeEventDetails);
                      if (shouldValidateOnChange()) {
                        validation.commit(matchedValue);
                      }
                    }
                  }
                });
              }
            },
          })}
          id={id2 && floating == null ? `${id2}-hidden-input` : undefined}
          form={form}
          name={floating}
          autoComplete={autoComplete}
          value={props}
          disabled={disabled3}
          required={required && !reference}
          readOnly={readOnly}
          ref={selectedIndex}
          style={name3 ? visuallyHiddenInput : style8}
          tabIndex={-1}
          aria-hidden
          suppressHydrationWarning
        />
        {triggerElementRef}
      </SelectFloatingContext.Provider>
    </SelectRootContext.Provider>
  );
}
function collectSelectOptions(children, options) {
  React.Children.forEach(children, (child) => {
    if (React.isValidElement(child)) {
      if (child.type === SelectItemImpl) {
        child = child.props;
        options.push({
          value: child.value,
          label: child.children,
          disabled: child.disabled,
        });
      } else {
        if ((child = child.props?.children)) {
          collectSelectOptions(child, options);
        }
      }
    }
  });
}
function SelectItemImpl({
  value: value,
  children: children,
  className: className,
  onSelect: onSelect,
  disabled = false,
  icon: icon,
  subtitle: subtitle,
  shortcut: shortcut,
  onClick: onClick,
  ...restProps
}) {
  var context = React.useContext(SelectContext);
  return context.isMobile ? (
    ((restProps = context.value === value),
    (
      <button
        type="button"
        disabled={disabled}
        onClick={(event) => {
          onClick?.(event);
          onSelect?.();
          context.onValueChange(value);
          context.setOpen(false);
        }}
        className={joinClassNames(
          "agy-overlay-item w-full select-none rounded-lg text-left outline-none no-focus-ring",
          "flex items-center gap-2 px-2 py-1.5",
          restProps ? "text-foreground" : "text-secondary-foreground",
          disabled && "opacity-50 cursor-not-allowed",
          className
        )}
      >
        {icon && <span className="flex shrink-0 items-center justify-center">{icon}</span>}
        <div className="flex min-w-0 flex-grow flex-col text-left">
          <span className="truncate">{children}</span>
          {subtitle && (
            <span className="whitespace-normal break-words py-0.5 text-sm leading-tight text-muted-foreground">
              {subtitle}
            </span>
          )}
        </div>
        {shortcut && (
          <div className="shrink-0 select-none pl-4 text-sm text-muted-foreground">{shortcut}</div>
        )}
        {restProps && <SymbolIcon name="check" size={18} className="shrink-0" />}
      </button>
    ))
  ) : (
    <BaseUiSelectItem
      value={value}
      disabled={disabled}
      onClick={(clickEvent) => {
        clickEvent.stopPropagation();
        if (!disabled) {
          onClick?.(clickEvent);
          onSelect?.();
        }
      }}
      {...restProps}
      className={joinClassNames(
        "agy-overlay-item w-full text-left whitespace-nowrap transition-colors duration-150 select-none rounded-md",
        "flex items-center gap-1.5 px-2 py-1 text-compact outline-none no-focus-ring",
        "text-secondary-foreground data-[selected]:text-foreground",
        disabled
          ? "opacity-50 cursor-not-allowed"
          : "cursor-pointer focus:bg-secondary focus:text-foreground",
        className
      )}
    >
      {icon && <span className="shrink-0 flex items-center justify-center">{icon}</span>}
      <div className="flex-grow flex flex-col min-w-0 text-left">
        <SelectItemText className="truncate">{children}</SelectItemText>
        {subtitle && (
          <span className="text-sm text-muted-foreground whitespace-normal break-words leading-tight py-0.5">
            {subtitle}
          </span>
        )}
      </div>
      {shortcut && (
        <div className="shrink-0 text-sm text-muted-foreground pl-4 select-none">{shortcut}</div>
      )}
      <SelectItemIndicator className="shrink-0">
        <SymbolIcon name="check" size={18} />
      </SelectItemIndicator>
    </BaseUiSelectItem>
  );
}
export function Select({
  value: value,
  defaultValue: defaultValue,
  onValueChange: onValueChange,
  open: open,
  defaultOpen: defaultOpen,
  onOpenChange: onOpenChange,
  onOpenChangeComplete: onOpenChangeComplete,
  placement: placement,
  nativeOnMobile = false,
  disabled = false,
  ariaLabelledBy: ariaLabelledBy,
  ariaDescribedBy: ariaDescribedBy,
  children: children,
}) {
  var isMobile = useIsMobileLayout(),
    [internalOpen, setInternalOpen] = React.useState(!!defaultOpen),
    isOpenControlled = open !== undefined,
    open2 = isOpenControlled ? open : internalOpen,
    [internalValue, setInternalValue] = React.useState(defaultValue),
    isValueControlled = value !== undefined,
    value2 = isValueControlled ? value : internalValue,
    setOpen = React.useCallback(
      (nextOpen) => {
        if (!isOpenControlled) {
          setInternalOpen(nextOpen);
        }
        onOpenChange?.(nextOpen);
      },
      [isOpenControlled, onOpenChange]
    ),
    onValueChange2 = React.useCallback(
      (nextValue) => {
        if (!isValueControlled) {
          setInternalValue(nextValue);
        }
        onValueChange?.(nextValue);
      },
      [isValueControlled, onValueChange]
    ),
    options = React.useMemo(() => {
      var collectedOptions = [];
      collectSelectOptions(children, collectedOptions);
      return collectedOptions;
    }, [children]),
    optionLabels = React.useMemo(
      () => new Map(options.map((item) => [item.value, item.label])),
      [options]
    );
  open = React.useMemo(
    () => ({
      setOpen: setOpen,
      onOpenChangeComplete: onOpenChangeComplete,
      isMobile: isMobile,
      nativeOnMobile: nativeOnMobile,
      open: open2,
      value: value2,
      onValueChange: onValueChange2,
      optionLabels: optionLabels,
      ariaLabelledBy: ariaLabelledBy,
      ariaDescribedBy: ariaDescribedBy,
      placement: placement,
    }),
    [
      setOpen,
      onOpenChangeComplete,
      isMobile,
      nativeOnMobile,
      open2,
      value2,
      onValueChange2,
      optionLabels,
      ariaLabelledBy,
      ariaDescribedBy,
      placement,
    ]
  );
  return isMobile && nativeOnMobile ? (
    <SelectContext.Provider value={open}>
      <div className="relative inline-flex">
        {children}
        <select
          aria-label={ariaLabelledBy ? undefined : "Select an option"}
          aria-labelledby={ariaLabelledBy}
          aria-describedby={ariaDescribedBy}
          value={value2 ?? ""}
          disabled={disabled}
          onChange={(event) => {
            onValueChange2(event.target.value);
          }}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        >
          {value2 === undefined && (
            <option value="" disabled>
              Select...
            </option>
          )}
          {options.map((item) => (
            <option key={item.value} value={item.value} disabled={item.disabled}>
              {typeof item.label === "string" ? item.label : String(item.value)}
            </option>
          ))}
        </select>
      </div>
    </SelectContext.Provider>
  ) : isMobile ? (
    <SelectContext.Provider value={open}>{children}</SelectContext.Provider>
  ) : (
    <SelectContext.Provider value={open}>
      <BaseUiSelectRoot
        value={value}
        defaultValue={defaultValue}
        onValueChange={(selectedValue) => {
          if (selectedValue !== null) {
            onValueChange2(selectedValue);
          }
        }}
        open={open2}
        onOpenChange={setOpen}
        onOpenChangeComplete={onOpenChangeComplete}
      >
        {children}
      </BaseUiSelectRoot>
    </SelectContext.Provider>
  );
}
export function SelectTrigger({ asChild: asChild, children: children, className: className }) {
  var context = React.useContext(SelectContext);
  if (context.isMobile) {
    if (context.nativeOnMobile)
      return asChild ? (
        ((asChild = React.Children.only(children)),
        React.cloneElement(asChild, {
          "aria-hidden": true,
          tabIndex: -1,
        }))
      ) : (
        <button
          type="button"
          tabIndex={-1}
          aria-hidden
          className={joinClassNames(
            "agy-select-trigger flex w-full cursor-pointer items-center rounded-lg border border-border bg-background px-4 py-2.5 text-left text-foreground shadow-sm",
            className
          )}
        >
          {children}
        </button>
      );
    if (asChild) {
      let child = React.Children.only(children);
      return React.cloneElement(child, {
        onClick: (event) => {
          child.props.onClick?.(event);
          context.setOpen(true);
        },
      });
    }
    return (
      <button
        type="button"
        onClick={() => {
          context.setOpen(true);
        }}
        className={joinClassNames(
          "agy-select-trigger flex w-full cursor-pointer items-center rounded-lg border border-border bg-background px-4 py-2.5 text-left text-foreground shadow-sm",
          className
        )}
      >
        {children}
      </button>
    );
  }
  var ariaProps = {};
  if (!asChild && context.ariaLabelledBy) {
    ariaProps["aria-labelledby"] = context.ariaLabelledBy;
  }
  if (!asChild && context.ariaDescribedBy) {
    ariaProps["aria-describedby"] = context.ariaDescribedBy;
  }
  return (
    <BaseUiSelectTrigger
      render={asChild ? children : undefined}
      {...ariaProps}
      className={joinClassNames(
        !asChild &&
          "agy-select-trigger w-full cursor-pointer px-4 py-2.5 text-left border rounded-lg shadow-sm transition-all duration-200 flex items-center group bg-background text-foreground border-border",
        className
      )}
    >
      {asChild ? undefined : children}
    </BaseUiSelectTrigger>
  );
}
export function SelectContent({
  children: children,
  className: className,
  placement: placement,
  offset = 4,
  hideScrollbar = true,
  alignItemWithTrigger = false,
  scrollable = false,
}) {
  var context = React.useContext(SelectContext),
    container = usePortalContainer(),
    { scrollRef: scrollRef, overflow: overflow, onScroll: onScroll } = useScrollOverflow(),
    resolvedPlacement = placement ?? context.placement ?? "bottom-start";
  placement = "bottom";
  var align = "start";
  if (resolvedPlacement === "bottom-start") {
    placement = "bottom";
    align = "start";
  } else {
    if (resolvedPlacement === "bottom-end") {
      placement = "bottom";
      align = "end";
    } else {
      if (resolvedPlacement === "top-start") {
        placement = "top";
        align = "start";
      } else {
        if (resolvedPlacement === "top-end") {
          placement = "top";
          align = "end";
        }
      }
    }
  }
  if (context.isMobile && context.nativeOnMobile) return null;
  if (context.isMobile)
    return (
      <BottomSheet
        open={context.open}
        onOpenChange={context.setOpen}
        onOpenChangeComplete={context.onOpenChangeComplete}
        maxHeight="85dvh"
      >
        <div
          className="flex flex-col gap-px overflow-y-auto overscroll-contain p-1"
          style={{
            maxHeight: "80dvh",
          }}
        >
          {children}
        </div>
      </BottomSheet>
    );
  children = scrollable ? (
    <SelectList
      ref={scrollRef}
      onScroll={onScroll}
      className={joinClassNames(
        "p-1 overflow-auto flex-1 flex flex-col overscroll-y-none w-full min-h-0 gap-px max-h-60",
        hideScrollbar && "scrollbar-none"
      )}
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
      {children}
    </SelectList>
  ) : (
    <SelectList className="p-1 flex flex-col gap-px w-full">{children}</SelectList>
  );
  return (
    <SelectPortal container={container}>
      <SelectPositioner
        sideOffset={offset}
        alignItemWithTrigger={alignItemWithTrigger}
        side={placement}
        align={align}
        className="z-[6000]"
      >
        <SelectPopup
          data-select-popup=""
          className={joinClassNames(
            "agy-overlay surface-glass border rounded-lg bg-card text-foreground no-focus-ring flex flex-col shadow-md",
            "animate-slideIn origin-top-left overflow-hidden",
            className
          )}
        >
          {children}
        </SelectPopup>
      </SelectPositioner>
    </SelectPortal>
  );
}
export function SelectDisplayValue({
  placeholder = "Select...",
  className: className,
  children: children,
}) {
  var context = React.useContext(SelectContext),
    selectedLabel =
      context.value !== undefined ? context.optionLabels.get(context.value) : undefined;
  children =
    typeof children === "function"
      ? (children(context.value) ?? placeholder)
      : (children ?? selectedLabel);
  return context.isMobile ? (
    <span className={joinClassNames("block truncate", className)}>{children ?? placeholder}</span>
  ) : (
    <SelectValue placeholder={placeholder} className={joinClassNames("block truncate", className)}>
      {children}
    </SelectValue>
  );
}
function SetupScriptSaveStatus({ status: status, isDirty: isDirty }) {
  var statusContent = null;
  if (status === "saving") {
    statusContent = (
      <span className="flex items-center gap-1 text-sm text-muted-foreground">
        <LoadingSpinner size={14} />
        <span>{"Saving\u2026"}</span>
      </span>
    );
  } else {
    if (!(status !== "saved" || isDirty)) {
      statusContent = (
        <span className="flex items-center gap-1 text-sm text-green-500">
          <SymbolIcon name="check_circle" size={14} />
          <span>Saved</span>
        </span>
      );
    }
  }
  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="setup-script-status"
      className="flex min-h-[1rem] items-center"
    >
      {statusContent}
    </div>
  );
}
function SetupScriptValidationStatus({ validation: validation }) {
  var statusContent = null;
  if (validation.status === "validating") {
    statusContent = (
      <span className="flex items-center gap-1 text-sm text-muted-foreground">
        <LoadingSpinner size={14} />
        <span>{"Validating setup script\u2026"}</span>
      </span>
    );
  } else {
    if (validation.status === "valid") {
      statusContent = (
        <span className="flex items-center gap-1 text-sm text-green-500">
          <SymbolIcon name="check_circle" size={14} />
          <span>Setup script ran successfully.</span>
        </span>
      );
    } else {
      if (validation.status === "invalid") {
        statusContent = (
          <span className="flex items-center gap-1 text-sm text-destructive">
            <SymbolIcon name="error" size={14} />
            <span>Setup script failed.</span>
          </span>
        );
      }
    }
  }
  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="setup-script-status"
      className="flex min-h-[1rem] items-center"
    >
      {statusContent}
    </div>
  );
}
function SetupScriptCopyButton({ text: text }) {
  var { copied: copied, copy: copy } = useCopyToClipboard();
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      data-testid="setup-script-copy-button"
      aria-label={copied ? "Copied" : "Copy output"}
      title={copied ? "Copied" : "Copy output"}
      onClick={() => {
        copy(text);
      }}
    >
      <SymbolIcon name={copied ? "check" : "content_copy"} size={14} />
    </Button>
  );
}
function useCompositeRoot(options) {
  var {
      itemSizes: itemSizes,
      cols = 1,
      loopFocus = true,
      onLoop: onLoop,
      dense = false,
      orientation = "both",
      direction: direction,
      highlightedIndex: highlightedIndex,
      onHighlightedIndexChange: onHighlightedIndexChange,
      rootRef: rootRef,
      enableHomeAndEndKeys = false,
      stopEventPropagation = false,
      disabledIndices: disabledIndices,
      modifierKeys = EMPTY_MODIFIER_KEYS,
    } = options,
    [internalHighlightedIndex, setInternalHighlightedIndex] = React.useState(0),
    isGrid = cols > 1,
    ref2 = React.useRef(null),
    ref = useMergedRefs(ref2, rootRef),
    elementsRef = React.useRef([]),
    ref3 = React.useRef(false),
    highlightedIndex2 = highlightedIndex ?? internalHighlightedIndex,
    onHighlightedIndexChange2 = useStableCallback((newIndex, shouldScrollIntoView = false) => {
      (onHighlightedIndexChange ?? setInternalHighlightedIndex)(newIndex);
      if (shouldScrollIntoView) {
        scrollIntoViewIfNeeded3(
          ref2.current,
          elementsRef.current[newIndex],
          direction,
          orientation
        );
      }
    }),
    onMapChange = useStableCallback((elementMap) => {
      if (elementMap.size !== 0 && !ref3.current) {
        ref3.current = true;
        var elements = Array.from(elementMap.keys());
        elements = (elementMap =
          elements.find((item) => item?.hasAttribute("data-composite-item-active")) ?? null)
          ? elements.indexOf(elementMap)
          : -1;
        if (elements !== -1) {
          onHighlightedIndexChange2(elements);
        }
        scrollIntoViewIfNeeded3(ref2.current, elementMap, direction, orientation);
      }
    }),
    onLoop2 = useStableCallback((loopEvent, prevIndex, nextIndex) =>
      onLoop ? onLoop?.(loopEvent, prevIndex, nextIndex, elementsRef) : nextIndex
    ),
    props = React.useMemo(
      () => ({
        "aria-orientation": orientation === "both" ? undefined : orientation,
        ref: ref,
        onFocus(focusEvent) {
          var rootElement = ref2.current;
          focusEvent = getTarget(focusEvent.nativeEvent);
          if (rootElement && focusEvent != null && isTextInput(focusEvent)) {
            focusEvent.setSelectionRange(0, focusEvent.value.length ?? 0);
          }
        },
        onKeyDown(event) {
          var both = enableHomeAndEndKeys ? COMPOSITE_NAVIGATION_KEYS : ARROW_KEYS;
          if (both.has(event.key) && !isModifierKeySet(event, modifierKeys) && ref2.current) {
            var isRtl = direction === "rtl",
              horizontal = isRtl ? "ArrowLeft" : "ArrowRight",
              minEnabledIndex = {
                horizontal: horizontal,
                vertical: "ArrowDown",
                both: horizontal,
              }[orientation],
              horizontal2 = isRtl ? "ArrowRight" : "ArrowLeft",
              maxEnabledIndex = {
                horizontal: horizontal2,
                vertical: "ArrowUp",
                both: horizontal2,
              }[orientation],
              minIndex = getTarget(event.nativeEvent);
            if (minIndex != null && isTextInput(minIndex) && !isElementDisabled(minIndex)) {
              var selectionStart = minIndex.selectionStart,
                grid = minIndex.selectionEnd;
              minIndex = minIndex.value ?? "";
              if (
                selectionStart == null ||
                event.shiftKey ||
                selectionStart !== grid ||
                (event.key !== maxEnabledIndex && selectionStart < minIndex.length) ||
                (event.key !== minEnabledIndex && selectionStart > 0)
              )
                return;
            }
            var startingIndex = highlightedIndex2;
            minEnabledIndex = findNonDisabledIndex(elementsRef.current, {
              disabledIndices: disabledIndices,
            });
            maxEnabledIndex = getMaxListIndex(elementsRef, disabledIndices);
            if (isGrid) {
              selectionStart =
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
              grid = createGrid(selectionStart, cols, dense);
              minIndex = grid.findIndex(
                (item) =>
                  item != null && !isListIndexDisabled(elementsRef.current, item, disabledIndices)
              );
              let maxIndex = grid.reduce(
                (acc, item, index) =>
                  item == null || isListIndexDisabled(elementsRef.current, item, disabledIndices)
                    ? acc
                    : index,
                -1
              );
              startingIndex =
                grid[
                  getGridNavigatedIndex(
                    grid.map((item) => (item != null ? elementsRef.current[item] : null)),
                    {
                      event: event,
                      orientation: orientation,
                      loopFocus: loopFocus,
                      onLoop: onLoop2,
                      cols: cols,
                      disabledIndices: getGridCellIndices(
                        [
                          ...(disabledIndices ||
                            elementsRef.current.map((item, index) =>
                              isListIndexDisabled(elementsRef.current, index) ? index : undefined
                            )),
                          undefined,
                        ],
                        grid
                      ),
                      minIndex: minIndex,
                      maxIndex: maxIndex,
                      prevIndex: getGridCellIndexOfCorner(
                        highlightedIndex2 > maxEnabledIndex ? minEnabledIndex : highlightedIndex2,
                        selectionStart,
                        grid,
                        cols,
                        event.key === "ArrowDown" ? "bl" : event.key === "ArrowRight" ? "tr" : "tl"
                      ),
                      rtl: isRtl,
                    }
                  )
                ];
            }
            isRtl = {
              horizontal: [horizontal],
              vertical: ["ArrowDown"],
              both: [horizontal, "ArrowDown"],
            }[orientation];
            horizontal2 = {
              horizontal: [horizontal2],
              vertical: ["ArrowUp"],
              both: [horizontal2, "ArrowUp"],
            }[orientation];
            both = isGrid
              ? both
              : {
                  horizontal: enableHomeAndEndKeys
                    ? HORIZONTAL_KEYS_WITH_HOME_END
                    : HORIZONTAL_KEYS,
                  vertical: enableHomeAndEndKeys ? VERTICAL_KEYS_WITH_HOME_END : VERTICAL_KEYS,
                  both: both,
                }[orientation];
            if (enableHomeAndEndKeys) {
              if (event.key === "Home") {
                startingIndex = minEnabledIndex;
              } else {
                if (event.key === "End") {
                  startingIndex = maxEnabledIndex;
                }
              }
            }
            if (
              startingIndex === highlightedIndex2 &&
              (isRtl.includes(event.key) || horizontal2.includes(event.key))
            ) {
              if (loopFocus && startingIndex === maxEnabledIndex && isRtl.includes(event.key)) {
                startingIndex = minEnabledIndex;
                if (onLoop) {
                  startingIndex = onLoop(event, highlightedIndex2, startingIndex, elementsRef);
                }
              } else {
                if (
                  loopFocus &&
                  startingIndex === minEnabledIndex &&
                  horizontal2.includes(event.key)
                ) {
                  startingIndex = maxEnabledIndex;
                  if (onLoop) {
                    startingIndex = onLoop(event, highlightedIndex2, startingIndex, elementsRef);
                  }
                } else {
                  startingIndex = findNonDisabledIndex(elementsRef.current, {
                    startingIndex: startingIndex,
                    decrement: horizontal2.includes(event.key),
                    disabledIndices: disabledIndices,
                  });
                }
              }
            }
            if (!(
              startingIndex === highlightedIndex2 ||
              isIndexOutOfListBounds(elementsRef.current, startingIndex)
            )) {
              if (stopEventPropagation) {
                event.stopPropagation();
              }
              if (both.has(event.key)) {
                event.preventDefault();
              }
              onHighlightedIndexChange2(startingIndex, true);
              queueMicrotask(() => {
                elementsRef.current[startingIndex]?.focus();
              });
            }
          }
        },
      }),
      [
        cols,
        dense,
        direction,
        disabledIndices,
        elementsRef,
        enableHomeAndEndKeys,
        highlightedIndex2,
        isGrid,
        itemSizes,
        loopFocus,
        onLoop,
        onLoop2,
        ref,
        modifierKeys,
        onHighlightedIndexChange2,
        orientation,
        stopEventPropagation,
      ]
    );
  return React.useMemo(
    () => ({
      props: props,
      highlightedIndex: highlightedIndex2,
      onHighlightedIndexChange: onHighlightedIndexChange2,
      elementsRef: elementsRef,
      disabledIndices: disabledIndices,
      onMapChange: onMapChange,
      relayKeyboardEvent: props.onKeyDown,
    }),
    [props, highlightedIndex2, onHighlightedIndexChange2, elementsRef, disabledIndices, onMapChange]
  );
}
function isModifierKeySet(event, modifierKeys) {
  for (let modifierKey of MODIFIER_KEYS.values())
    if (!modifierKeys.includes(modifierKey) && event.getModifierState(modifierKey)) return true;
  return false;
}
export function CompositeRoot(props3) {
  var {
      render: render,
      className: className,
      style: style,
      refs = disabledIndices,
      props = disabledIndices,
      state = activeTriggerProps,
      stateAttributesMapping: stateAttributesMapping,
      highlightedIndex: highlightedIndex,
      onHighlightedIndexChange: onHighlightedIndexChange,
      orientation: orientation,
      dense: dense,
      itemSizes: itemSizes,
      loopFocus: loopFocus,
      onLoop: onLoop,
      cols: cols,
      enableHomeAndEndKeys: enableHomeAndEndKeys,
      onMapChange: onMapChange,
      stopEventPropagation = true,
      rootRef: rootRef,
      disabledIndices: disabledIndices2,
      modifierKeys: modifierKeys,
      highlightItemOnHover = false,
      tag = "div",
      ...elementProps
    } = props3,
    direction = useDirection(),
    {
      props: props2,
      highlightedIndex: highlightedIndex2,
      onHighlightedIndexChange: onHighlightedIndexChange2,
      elementsRef: elementsRef,
      onMapChange: onMapChange2,
      relayKeyboardEvent: relayKeyboardEvent,
    } = useCompositeRoot({
      itemSizes: itemSizes,
      cols: cols,
      loopFocus: loopFocus,
      onLoop: onLoop,
      dense: dense,
      orientation: orientation,
      highlightedIndex: highlightedIndex,
      onHighlightedIndexChange: onHighlightedIndexChange,
      rootRef: rootRef,
      stopEventPropagation: stopEventPropagation,
      enableHomeAndEndKeys: enableHomeAndEndKeys,
      direction: direction,
      disabledIndices: disabledIndices2,
      modifierKeys: modifierKeys,
    });
  props3 = useRenderElement(tag, props3, {
    state: state,
    ref: refs,
    props: [props2, ...props, elementProps],
    stateAttributesMapping: stateAttributesMapping,
  });
  direction = React.useMemo(
    () => ({
      highlightedIndex: highlightedIndex2,
      onHighlightedIndexChange: onHighlightedIndexChange2,
      highlightItemOnHover: highlightItemOnHover,
      relayKeyboardEvent: relayKeyboardEvent,
    }),
    [highlightedIndex2, onHighlightedIndexChange2, highlightItemOnHover, relayKeyboardEvent]
  );
  return (
    <CompositeRootContext.Provider value={direction}>
      <CompositeList
        elementsRef={elementsRef}
        onMapChange={(elementMap) => {
          onMapChange?.(elementMap);
          onMapChange2(elementMap);
        }}
      >
        {props3}
      </CompositeList>
    </CompositeRootContext.Provider>
  );
}
export function useQueuedMessageDeliveryStrategy() {
  var prefValue = usePrefValue("queuedMessageDeliveryStrategy"),
    sendImmediatelyByDefault =
      useFeatureManager().get("inputComponent")?.sendImmediatelyByDefault ?? false;
  return isValidDeliveryStrategy(prefValue)
    ? prefValue
    : sendImmediatelyByDefault
      ? cortexPb.MessageDeliveryStrategy.NEXT_INVOCATION
      : cortexPb.MessageDeliveryStrategy.WHEN_IDLE;
}
export function useSendWithModEnter() {
  var isTouchInput = useIsTouchInput(),
    prefValue = usePrefValue("sendMessageShortcut", !isTouchInput);
  return !isTouchInput && prefValue === "modEnter";
}
function renderPreferenceSetting(settingKey, settingConfig) {
  switch (settingConfig.settingType) {
    case "text":
      return <PreferenceTextSetting settingKey={settingKey} {...settingConfig} />;
    case "dropdown":
      return <PreferenceDropdownSetting settingKey={settingKey} {...settingConfig} />;
    case "switch":
      return <PrefToggleSettingRow settingKey={settingKey} {...settingConfig} />;
    case "toggle-group":
      return <PreferenceToggleGroupSetting settingKey={settingKey} {...settingConfig} />;
    case "command-setup-script":
      return <PreferenceCommandSetupScriptSetting settingKey={settingKey} {...settingConfig} />;
    default:
      return <div />;
  }
}
function SettingsScreenSection({ screen: screen, sectionTitle: sectionTitle }) {
  var screenSection = useSettingsScreens().get(screen);
  screen = useIsSettingVisible();
  screenSection = screenSection?.sections.find((section) => section.title === sectionTitle);
  screen = screenSection?.settings.filter(screen) ?? [];
  return screenSection && screen.length !== 0 ? (
    <SettingsSection title={screenSection.title}>
      <SettingsCard>
        {screen.map((settingKey) => (
          <SettingItem key={settingKey} settingKey={settingKey} />
        ))}
      </SettingsCard>
    </SettingsSection>
  ) : null;
}
export function SettingItem({ settingKey: settingKey, extraContent: extraContent }) {
  var disabled = useIsSettingVisible(),
    browserPaneEngine = useFeatureManager().get("browserAuxPane");
  browserPaneEngine = browserPaneEngine ? browserPaneEngine.engine : undefined;
  var bestOfNDocsShortlink = useBuildBindings()?.corpHost?.bestOfNDocsShortlink,
    sendImmediatelyByDefault = useFeatureManager().get("inputComponent")?.sendImmediatelyByDefault,
    isMac = useIsMac();
  browserPaneEngine = {
    browserPaneEngine: browserPaneEngine,
    bestOfNDocsShortlink: bestOfNDocsShortlink,
    sendImmediatelyByDefault: sendImmediatelyByDefault,
    isMac: isMac,
  };
  bestOfNDocsShortlink = `${browserPaneEngine?.browserPaneEngine ?? "webview"}|${browserPaneEngine?.bestOfNDocsShortlink ?? ""}${browserPaneEngine?.sendImmediatelyByDefault ? "|sendImmediatelyByDefault" : ""}${browserPaneEngine?.isMac ? "|isMac" : ""}`;
  sendImmediatelyByDefault = settingsRegistryCache.get(bestOfNDocsShortlink);
  if (!sendImmediatelyByDefault) {
    sendImmediatelyByDefault = buildSettingsDefinitionsMap(browserPaneEngine);
    settingsRegistryCache.set(bestOfNDocsShortlink, sendImmediatelyByDefault);
  }
  browserPaneEngine = sendImmediatelyByDefault.get(settingKey);
  var { isSettingDisabled: isSettingDisabled, getSettingDisabledReason: getSettingDisabledReason } =
    useAdminSettingsPolicy();
  if (!disabled(settingKey) || !browserPaneEngine || !browserPaneEngine.isProviderSetting)
    return null;
  disabled = "disabled" in browserPaneEngine ? browserPaneEngine.disabled : undefined;
  bestOfNDocsShortlink = "tooltip" in browserPaneEngine ? browserPaneEngine.tooltip : undefined;
  if (isSettingDisabled(settingKey)) {
    disabled = true;
    bestOfNDocsShortlink = getSettingDisabledReason(settingKey);
  }
  return (
    <div className="w-full">
      {renderPreferenceSetting(settingKey, {
        ...browserPaneEngine,
        disabled: disabled,
        tooltip: bestOfNDocsShortlink,
      })}
      {extraContent && <div className="px-3 pb-2 -mt-1 w-full">{extraContent}</div>}
    </div>
  );
}
export function SettingsScreenSections({ screen: screen, sectionFilter: sectionFilter }) {
  screen = useSettingsScreens().get(screen);
  var isSettingVisible = useIsSettingVisible(),
    prefValueStrict = usePrefValueStrict("enableTerminalSandbox"),
    cascadeAutoExecutionPolicy = useCascadeAutoExecutionPolicy(),
    showSandboxWarning =
      isSandboxSupported() &&
      cascadeAutoExecutionPolicy === codeiumCommonPb.CascadeCommandsAutoExecution.EAGER &&
      !prefValueStrict;
  return screen ? (
    <>
      {screen.sections
        .filter(
          (section) =>
            (sectionFilter === undefined || sectionFilter(section.title)) &&
            section.settings.some(isSettingVisible)
        )
        .map((item, index) => (
          <SettingsSection
            key={index}
            title={item.title}
            collapsible={item.collapsible}
            defaultCollapsed={item.defaultCollapsed}
          >
            <SettingsCard>
              {item.settings.filter(isSettingVisible).map((settingKey) => {
                var extraContent = undefined;
                if (settingKey === "cascadeAutoExecutionPolicy" && showSandboxWarning) {
                  extraContent = <AlwaysProceedSandboxWarning />;
                }
                if (settingKey === "queuedMessageDeliveryStrategy") {
                  extraContent = <MessageDeliveryShortcutsHint />;
                }
                return (
                  <SettingItem
                    key={settingKey}
                    settingKey={settingKey}
                    extraContent={extraContent}
                  />
                );
              })}
            </SettingsCard>
          </SettingsSection>
        ))}
    </>
  ) : null;
}
function comparePermissionGrantItems(left, right) {
  return left.mode !== right.mode
    ? left.mode.localeCompare(right.mode)
    : left.value.localeCompare(right.value);
}
export function usePermissionGrantItems(action, grants, onChangeGrants, onItemChange) {
  var parseGrant = React.useCallback((grantEntry) => {
      if ((grantEntry = grantEntry.match(/^([^(]+)\((.*)\)$/)))
        return {
          actionId: grantEntry[1],
          value: grantEntry[2],
        };
    }, []),
    items = React.useMemo(() => {
      var map = new Map(),
        collectGrants = (value, mode) => {
          if (value)
            for (let entry of value)
              if ((value = parseGrant(entry)) && value.actionId === action) {
                value = value.value.trim();
                let existing = map.get(value);
                if (!existing || mode === "deny" || (existing.mode === "allow" && mode === "ask")) {
                  map.set(value, {
                    mode: mode,
                    value: value,
                  });
                }
              }
        };
      collectGrants(grants.allow, "allow");
      collectGrants(grants.ask, "ask");
      collectGrants(grants.deny, "deny");
      return Array.from(map.values()).sort(comparePermissionGrantItems);
    }, [grants, action, parseGrant]),
    updateGrants = React.useCallback(
      (nextItems) => {
        var nextGrants = clone(codeiumCommonPb.PermissionGrantsConfigSchema, grants),
          filterOtherActions = (grantList) =>
            grantList
              ? grantList.filter((item) => {
                  item = parseGrant(item);
                  return !item || item.actionId !== action;
                })
              : [],
          allow = filterOtherActions(grants.allow),
          deny = filterOtherActions(grants.deny);
        filterOtherActions = filterOtherActions(grants.ask);
        for (let grantItem of nextItems)
          switch (((nextItems = `${action}(${grantItem.value})`), grantItem.mode)) {
            case "allow":
              allow.push(nextItems);
              break;
            case "deny":
              deny.push(nextItems);
              break;
            case "ask":
              filterOtherActions.push(nextItems);
          }
        nextGrants.allow = allow;
        nextGrants.deny = deny;
        nextGrants.ask = filterOtherActions;
        onChangeGrants(nextGrants);
      },
      [grants, action, onChangeGrants, parseGrant]
    ),
    updateItem = React.useCallback(
      (itemIndex, rawValue, mode) => {
        var value = rawValue.trim();
        rawValue = [...items];
        var index = items.findIndex((item, index) => index !== itemIndex && item.value === value);
        rawValue[itemIndex] = {
          mode: mode,
          value: value,
        };
        if (index !== -1) {
          rawValue.splice(index, 1);
        }
        updateGrants(rawValue);
        onItemChange?.("updated", `${action}(${value})`, mode);
      },
      [items, updateGrants, onItemChange, action]
    ),
    addItem = React.useCallback(
      (rawValue, mode) => {
        var value = rawValue.trim();
        if (value) {
          rawValue = items.findIndex((item) => item.value === value);
          if (rawValue !== -1) {
            updateItem(rawValue, value, mode);
          } else {
            rawValue = [
              ...items,
              {
                mode: mode,
                value: value,
              },
            ];
            updateGrants(rawValue);
            onItemChange?.("added", `${action}(${value})`, mode);
          }
        }
      },
      [items, updateGrants, updateItem, onItemChange, action]
    ),
    removeItem = React.useCallback(
      (itemIndex) => {
        var removedItem = items[itemIndex],
          nextItems = items.filter((item, index) => index !== itemIndex);
        updateGrants(nextItems);
        if (removedItem) {
          onItemChange?.("removed", `${action}(${removedItem.value})`, removedItem.mode);
        }
      },
      [items, updateGrants, onItemChange, action]
    );
  return {
    items: items,
    addItem: addItem,
    removeItem: removeItem,
    updateItem: updateItem,
  };
}
function PermissionGrantItemRow({
  item: item,
  index: index,
  onUpdate: onUpdate,
  onRemove: onRemove,
  placeholder: placeholder,
}) {
  var [isEditing, setIsEditing] = React.useState(false),
    [value, setValue] = React.useState(item.value),
    handleBlur = React.useCallback(() => {
      if (value.trim()) {
        onUpdate(index, value.trim(), item.mode);
        setIsEditing(false);
      }
    }, [value, onUpdate, index, item.mode]);
  return (
    <div className="flex justify-between items-center text-foreground gap-2 px-3">
      <div className="flex items-center flex-1 gap-2 min-w-0">
        <SelectDropdown
          nativeOnMobile
          value={PERMISSION_MODE_LABELS[item.mode]}
          options={["allow", "ask", "deny"]}
          displayResolver={(mode) => PERMISSION_MODE_LABELS[mode]}
          onSelect={(nextMode) => {
            onUpdate(index, item.value, nextMode);
          }}
        />
        <div className="flex-1 flex items-center justify-between h-8 px-2 gap-2 rounded-lg border border-border min-w-0">
          {isEditing ? (
            <input
              type="text"
              autoFocus
              placeholder={placeholder}
              value={value}
              onChange={(event) => {
                setValue(event.target.value);
              }}
              className="!flex-1 !text-sm !bg-transparent !text-foreground !min-w-0 placeholder:!text-placeholder !border-none !outline-none focus:!outline-none focus:!ring-0 !p-0 !shadow-none"
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  handleBlur();
                } else {
                  if (event.key === "Escape") {
                    setIsEditing(false);
                    setValue(item.value);
                  }
                }
              }}
              onBlur={handleBlur}
            />
          ) : (
            <span className="flex-1 truncate text-sm min-w-0" title={item.value}>
              {item.value}
            </span>
          )}
          <div className="flex items-center gap-1">
            {!isEditing && (
              <button
                onClick={() => {
                  setIsEditing(true);
                  setValue(item.value);
                }}
                className="text-secondary-foreground cursor-pointer p-0.5 flex items-center justify-center hover:text-foreground transition-colors rounded-md"
                aria-label="Edit"
              >
                <SymbolIcon name="edit" size={14} />
              </button>
            )}
            <button
              onClick={() => {
                onRemove(index);
              }}
              className="text-secondary-foreground cursor-pointer p-0.5 flex items-center justify-center hover:text-foreground transition-colors rounded-md"
              aria-label="Remove"
            >
              <SymbolIcon name="close" size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export function PermissionGrantsEditor({
  action: action,
  label: label,
  description: description,
  grants: grants,
  onChangeGrants: onChangeGrants,
  onItemChange: onItemChange,
  placeholder = "Enter target...",
  borderless = false,
  disabled = false,
}) {
  var {
      items: items,
      addItem: addItem,
      removeItem: removeItem,
      updateItem: updateItem,
    } = usePermissionGrantItems(action, grants, onChangeGrants, onItemChange),
    [value, setValue] = React.useState(""),
    [newMode, setNewMode] = React.useState("allow"),
    [isAdding, setIsAdding] = React.useState(false),
    handleAdd = React.useCallback(() => {
      if (value.trim()) {
        addItem(value.trim(), newMode);
        setValue("");
        setIsAdding(false);
      }
    }, [value, newMode, addItem]);
  return (
    <div
      className={joinClassNames(
        "flex flex-col gap-1",
        borderless ? "" : "border rounded-lg py-2 px-3"
      )}
    >
      <SettingsRow
        label={label}
        description={description}
        rightElement={
          <Button
            variant="secondary"
            size="sm"
            disabled={disabled}
            onClick={() => {
              setIsAdding(true);
            }}
          >
            Add
          </Button>
        }
      />
      {(items.length > 0 || isAdding) && (
        <div className="flex flex-col gap-2 pb-3">
          {isAdding && (
            <div className="flex justify-between items-center text-foreground h-8 gap-2 px-3">
              <div className="flex flex-1 items-center gap-2 min-w-0">
                <SelectDropdown
                  nativeOnMobile
                  value={PERMISSION_MODE_LABELS[newMode]}
                  options={["allow", "ask", "deny"]}
                  displayResolver={(mode) => PERMISSION_MODE_LABELS[mode]}
                  onSelect={(selectedMode) => {
                    setNewMode(selectedMode);
                  }}
                />
                <div className="flex-1 flex items-center justify-between h-8 px-3 rounded-lg border border-border min-w-0">
                  <input
                    type="text"
                    autoFocus
                    placeholder={placeholder}
                    value={value}
                    onChange={(event) => {
                      setValue(event.target.value);
                    }}
                    className="!flex-1 !text-sm !bg-transparent !text-foreground !min-w-0 placeholder:!text-placeholder !border-none !outline-none focus:!outline-none focus:!ring-0 !p-0 !shadow-none"
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        handleAdd();
                      } else {
                        if (event.key === "Escape") {
                          setIsAdding(false);
                          setValue("");
                        }
                      }
                    }}
                    onBlur={(event) => {
                      if (event.relatedTarget?.getAttribute("aria-label") === "Cancel") {
                        setIsAdding(false);
                        setValue("");
                      } else {
                        handleAdd();
                      }
                    }}
                  />
                  <button
                    onClick={() => {
                      setIsAdding(false);
                      setValue("");
                    }}
                    className="text-muted-foreground cursor-pointer text-sm p-0.5 flex items-center justify-center hover:text-foreground transition-colors"
                    aria-label="Cancel"
                  >
                    <SymbolIcon name="close" size={14} />
                  </button>
                </div>
              </div>
            </div>
          )}
          {items.map((item, index) => (
            <PermissionGrantItemRow
              key={item.value}
              item={item}
              index={index}
              onUpdate={updateItem}
              onRemove={removeItem}
              borderless={borderless}
              placeholder={placeholder}
            />
          ))}
        </div>
      )}
    </div>
  );
}
export function SearchInput({
  query: query,
  onQueryChange: onQueryChange,
  placeholder = "Search shortcuts...",
  ariaLabel = "Search shortcuts",
}) {
  return (
    <div className="relative flex items-center h-8 grow rounded-lg bg-muted border transition-colors">
      <SymbolIcon
        name="search"
        size={16}
        className="absolute left-2 text-muted-foreground pointer-events-none"
      />
      <input
        type="text"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="w-full h-full !pl-7 pr-8 placeholder:text-placeholder bg-transparent outline-none rounded-md"
      />
      {query && (
        <button
          type="button"
          onClick={() => onQueryChange("")}
          aria-label="Clear search"
          className="absolute right-2 text-muted-foreground hover:text-foreground p-1 transition-colors rounded focus-visible:ring-1 focus-visible:ring-primary focus-visible:outline-none"
        >
          <SymbolIcon name="close" size={14} />
        </button>
      )}
    </div>
  );
}
function sanitizeRejectedError(operation, error) {
  return Error(`${operation} rejected (${error instanceof Error ? error.name : typeof error})`);
}
function BrowsingDataSettingsRow({
  bridge: bridge,
  partition: partition,
  closeSignal = 0,
  onClearHistory: onClearHistory,
  webviewPool = getWebviewPool(),
}) {
  var recordError = useRecordError(),
    descriptionId = React.useId(),
    ariaDescribedBy = React.useId(),
    id = React.useId(),
    [isOpen, setIsOpen] = React.useState(false),
    [partition2, setPartition2] = React.useState(partition),
    resetKey = `${closeSignal}|${partition}`,
    [prevResetKey, setPrevResetKey] = React.useState(resetKey),
    [clearModalKey, setClearModalKey] = React.useState(null),
    [clearingKey, setClearingKey] = React.useState(null),
    [clearErrorKey, setClearErrorKey] = React.useState(null);
  if (resetKey !== prevResetKey) {
    setPrevResetKey(resetKey);
    setIsOpen(false);
    setClearModalKey(null);
    setClearingKey(null);
    setClearErrorKey(null);
  }
  closeSignal = clearModalKey === resetKey;
  var disabled = clearingKey === resetKey,
    hasClearError = clearErrorKey === resetKey,
    [checked, handleChange] = React.useState(true),
    [checked2, handleChange2] = React.useState(true),
    [hasPinnedWebview, setHasPinnedWebview] = React.useState(false),
    handleClick = () => {
      if (!disabled) {
        setClearModalKey(null);
        setClearErrorKey(null);
      }
    },
    handleConfirmClear = async () => {
      if (!disabled && (checked || checked2)) {
        if (checked2) {
          setClearingKey(resetKey);
          setClearErrorKey(null);
          let cleared = false;
          try {
            if (!(cleared = await bridge.clearAllData(partition))) {
              recordError(
                uiErrorIds.BUILTIN_BROWSER_SITE_DATA_CLEAR_FAILED,
                Error("clearAllWebviewData resolved false")
              );
            }
          } catch (error) {
            undefined;
            recordError(
              uiErrorIds.BUILTIN_BROWSER_SITE_DATA_CLEAR_FAILED,
              sanitizeRejectedError("clearAllWebviewData", error)
            );
          }
          setClearingKey((prev) => (prev === resetKey ? null : prev));
          if (!cleared) {
            setClearErrorKey(resetKey);
            return;
          }
          refreshWebviewsForPartition(webviewPool, partition);
        }
        if (checked) {
          onClearHistory();
        }
        setClearModalKey((prev) => (prev === resetKey ? null : prev));
        announceToScreenReader(
          checked2 ? "Cleared built-in browser data" : "Cleared built-in browser history"
        );
      }
    };
  return (
    <>
      <SettingsRow
        data-testid="browsing-data-row"
        label="Browsing Data"
        descriptionId={descriptionId}
        description="Clear history, cookies and site data from the built-in browser, or manage cookies for each site."
        rightElement={
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              aria-describedby={descriptionId}
              aria-haspopup="dialog"
              data-testid="browser-site-data-manage-button"
              onClick={() => {
                setPartition2(partition);
                setIsOpen(true);
              }}
            >
              Manage
            </Button>
            <Button
              variant="secondary"
              size="sm"
              aria-describedby={descriptionId}
              aria-haspopup="dialog"
              data-testid="browser-clear-data-button"
              onClick={() => {
                a: {
                  for (entry of webviewPool.entries.values())
                    if (entry.pinned && entry.partition === partition) {
                      var entry = true;
                      break a;
                    }
                  entry = false;
                }
                setHasPinnedWebview(entry);
                handleChange(true);
                handleChange2(true);
                setClearErrorKey(null);
                setClearModalKey(resetKey);
              }}
            >
              Clear
            </Button>
          </div>
        }
      />
      <Modal
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
        }}
        title="Cookies by Site"
        ariaDescribedBy={ariaDescribedBy}
        scrollToBottomOnOpen={false}
        className="max-w-xl"
      >
        <BrowserSiteDataDialog
          key={partition2}
          bridge={bridge}
          partition={partition2}
          descriptionId={ariaDescribedBy}
        />
      </Modal>
      <Modal
        isOpen={closeSignal}
        onClose={disabled ? undefined : handleClick}
        dismissOnOutsideInteraction={!disabled}
        ariaDescribedBy={id}
        title="Clear Browsing Data?"
      >
        <div>
          <p id={id} className="text-foreground opacity-80 leading-relaxed mb-3">
            {"Choose what to clear from the built-in browser. It can't be undone."}
          </p>
          <div className="flex flex-col gap-3 mb-3">
            <div data-testid="browser-clear-data-history-option">
              <Checkbox
                checked={checked}
                disabled={disabled}
                onChange={handleChange}
                alignTop
                label={
                  <span className="flex flex-col gap-0.5">
                    <span>Browsing history</span>
                    <span className="text-sm text-muted-foreground">
                      Visited URLs and autocomplete suggestions.
                    </span>
                  </span>
                }
              />
            </div>
            <div data-testid="browser-clear-data-site-data-option">
              <Checkbox
                checked={checked2}
                disabled={disabled}
                onChange={handleChange2}
                alignTop
                label={
                  <span className="flex flex-col gap-0.5">
                    <span>Cookies and other site data</span>
                    <span className="text-sm text-muted-foreground">
                      Cookies, site storage and cache. Signs you out of all sites in the built-in
                      browser and reloads its open tabs.
                    </span>
                  </span>
                }
              />
            </div>
          </div>
          {checked2 && hasPinnedWebview && (
            <p
              data-testid="browser-clear-data-agent-warning"
              className="text-warning leading-relaxed mb-3"
            >
              An agent is using the built-in browser. Clearing its data signs the agent out of sites
              and may interrupt its task.
            </p>
          )}
          {hasClearError && (
            <p role="alert" data-testid="browser-clear-data-error" className="text-error mb-3">
              {"Couldn't clear browsing data. Try again."}
            </p>
          )}
          <div className="flex justify-end gap-3">
            <Button
              size="md"
              variant="secondary"
              disabled={disabled}
              data-autofocus="true"
              data-testid="browser-clear-data-cancel"
              onClick={handleClick}
            >
              Cancel
            </Button>
            <Button
              size="md"
              variant="destructive"
              disabled={disabled || (!checked && !checked2)}
              data-testid="browser-clear-data-confirm"
              className="flex flex-row items-center gap-2"
              onClick={() => {
                handleConfirmClear();
              }}
            >
              Clear{disabled && <LoadingSpinner size={16} />}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
function BrowserSiteDataDialog({
  bridge: bridge,
  partition: partition,
  descriptionId: descriptionId,
}) {
  var recordError = useRecordError(),
    listCookieSites = bridge.listCookieSites,
    clearSiteCookies = bridge.clearSiteCookies,
    [sitesState, setSitesState] = React.useState({
      status: "loading",
    }),
    [retryCount, setRetryCount] = React.useState(0),
    [query, handleQueryChange] = React.useState(""),
    [deletingSites, setDeletingSites] = React.useState(() => new Set()),
    [deleteErrorSite, setDeleteErrorSite] = React.useState(null),
    [pendingFocus, setPendingFocus] = React.useState(null),
    ref2 = React.useRef(null),
    ref = React.useRef(null),
    ref3 = React.useRef(new Set());
  React.useEffect(() => {
    var cancelled = false;
    listCookieSites(partition).then(
      (result) => {
        if (!cancelled) {
          setSitesState({
            status: "ready",
            entries: aggregateWebviewCookieSites(result).filter(
              (item) => !ref3.current.has(item.site)
            ),
          });
        }
      },
      (error) => {
        if (!cancelled) {
          recordError(
            uiErrorIds.BUILTIN_BROWSER_SITE_DATA_LIST_FAILED,
            sanitizeRejectedError("listWebviewCookieSites", error)
          );
          setSitesState({
            status: "error",
          });
        }
      }
    );
    return () => {
      cancelled = true;
    };
  }, [listCookieSites, partition, recordError, retryCount]);
  bridge = sitesState.status === "ready" ? sitesState.entries : [];
  var filteredSites = filterWebviewCookieSites(bridge, query);
  React.useEffect(() => {
    if (pendingFocus && document.hasFocus()) {
      var deleteButtons = ref2.current?.querySelectorAll("li button:not(:disabled)");
      if (deleteButtons && deleteButtons.length > 0) {
        deleteButtons[Math.min(pendingFocus.index, deleteButtons.length - 1)].focus();
      } else {
        ref.current?.focus();
      }
    }
  }, [pendingFocus]);
  var handleDeleteSite = async (site, index) => {
    if (!deletingSites.has(site)) {
      setDeleteErrorSite(null);
      setDeletingSites((prev) => new Set(prev).add(site));
      var deleted = false;
      try {
        if (!(deleted = await clearSiteCookies(partition, site))) {
          recordError(
            uiErrorIds.BUILTIN_BROWSER_SITE_DATA_CLEAR_FAILED,
            Error("clearWebviewCookiesForSite resolved false")
          );
        }
      } catch (error) {
        undefined;
        recordError(
          uiErrorIds.BUILTIN_BROWSER_SITE_DATA_CLEAR_FAILED,
          sanitizeRejectedError("clearWebviewCookiesForSite", error)
        );
      }
      setDeletingSites((prev) => {
        prev = new Set(prev);
        prev.delete(site);
        return prev;
      });
      if (deleted) {
        ref3.current.add(site);
        setSitesState((prev) =>
          prev.status === "ready"
            ? {
                status: "ready",
                entries: prev.entries.filter((entry) => entry.site !== site),
              }
            : prev
        );
        setPendingFocus({
          index: index,
        });
        announceToScreenReader(`Deleted cookies for ${site}`);
      } else {
        setDeleteErrorSite(site);
        setPendingFocus({
          index: index,
        });
      }
    }
  };
  filteredSites =
    sitesState.status === "loading" ? (
      <div
        data-testid="browser-site-data-loading"
        className="flex items-center gap-2 p-3 text-muted-foreground"
      >
        <LoadingSpinner size={16} />
        {"Loading cookies\u2026"}
      </div>
    ) : sitesState.status === "error" ? (
      <div className="flex items-center justify-between gap-4 p-3">
        <p role="alert" data-testid="browser-site-data-error" className="text-error">
          {"Couldn't load cookies."}
        </p>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            setSitesState({
              status: "loading",
            });
            setRetryCount((prev) => prev + 1);
          }}
        >
          Retry
        </Button>
      </div>
    ) : bridge.length === 0 ? (
      <p
        ref={ref}
        tabIndex={-1}
        data-testid="browser-site-data-empty"
        className="p-3 text-muted-foreground outline-none"
      >
        No sites have cookies in the built-in browser.
      </p>
    ) : (
      <>
        {deleteErrorSite && (
          <p
            role="alert"
            data-testid="browser-site-data-delete-error"
            className="px-3 pt-3 text-error"
          >
            {"Couldn't delete cookies for "}
            {deleteErrorSite}. Try again.
          </p>
        )}
        {filteredSites.length === 0 ? (
          <p
            ref={ref}
            tabIndex={-1}
            data-testid="browser-site-data-no-match"
            className="p-3 text-muted-foreground outline-none"
          >
            {"No sites match \u201c"}
            {query.trim()}
            {"\u201d."}
          </p>
        ) : (
          <ul
            ref={ref2}
            aria-label="Sites with cookies"
            data-testid="browser-site-data-list"
            className="flex flex-col divide-y divide-border"
          >
            {filteredSites.map((item, index) => {
              var disabled = deletingSites.has(item.site);
              return (
                <li
                  key={item.site}
                  data-testid="browser-site-data-site"
                  data-site={item.site}
                  className="flex items-center justify-between gap-4 py-2 px-3"
                >
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="truncate">{item.site}</span>
                    <span className="text-sm text-muted-foreground">{`${item.cookieCount} ${item.cookieCount === 1 ? "cookie" : "cookies"}`}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    disabled={disabled}
                    aria-label={`Delete cookies for ${item.site}`}
                    data-testid="browser-site-data-delete"
                    onClick={() => {
                      handleDeleteSite(item.site, index);
                    }}
                  >
                    {disabled ? (
                      <LoadingSpinner size={16} />
                    ) : (
                      <SymbolIcon name="delete" size={16} />
                    )}
                  </Button>
                </li>
              );
            })}
          </ul>
        )}
      </>
    );
  return (
    <div data-testid="browser-site-data-dialog" className="flex flex-col gap-3">
      <p id={descriptionId} className="text-muted-foreground leading-relaxed">
        {
          "Cookies the built-in browser stores for each site. Deleting a site's cookies usually signs you out of it. Other site data (local storage, IndexedDB, cache) is cleared only by Browsing Data \u2192 Clear."
        }
      </p>
      {sitesState.status === "ready" && bridge.length > 0 && (
        <div className="flex">
          <SearchInput
            query={query}
            onQueryChange={handleQueryChange}
            placeholder="Search sites..."
            ariaLabel="Search sites"
          />
        </div>
      )}
      <SettingsCard>
        <div className="max-h-72 overflow-y-auto">{filteredSites}</div>
      </SettingsCard>
    </div>
  );
}
export function ConsoleTelemetrySection({ provider: provider }) {
  var checked = useStoreState(provider),
    labelId = `console-telemetry-label-${useStableUuid()}`;
  return (
    <div className="flex flex-col gap-4">
      <div className="font-medium">Console Telemetry</div>
      <SettingsCard>
        <SettingsRow
          label="Print telemetry to the console"
          labelId={labelId}
          description="Logs each telemetry event to the browser's DevTools console as it fires, with the click or key that caused it. Stays on across reloads until you turn it off."
          rightElement={
            <ToggleSwitch
              checked={checked}
              onCheckedChange={(enabled) => {
                provider.setState(enabled);
              }}
              aria-labelledby={labelId}
            />
          }
        />
      </SettingsCard>
    </div>
  );
}
function AddCustomFlagInput({ suggestedFlags: suggestedFlags, onAdd: onAdd }) {
  var [value, setValue] = React.useState(""),
    handleClick = () => {
      var flagName = value.trim();
      if (flagName) {
        onAdd(flagName);
        setValue("");
      }
    };
  return (
    <div className="flex items-center gap-2">
      <input
        type="text"
        list="custom-flag-suggestions"
        value={value}
        placeholder="Turn on a flag you don't have"
        aria-label="Custom flag to turn on"
        onChange={(event) => {
          setValue(event.target.value);
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            handleClick();
          }
        }}
        className="flex-1 h-7 px-2 bg-secondary text-foreground rounded-md border border-border outline-none placeholder:text-muted-foreground"
      />
      <datalist id="custom-flag-suggestions">
        {suggestedFlags.map((value) => (
          <option key={value} value={value} />
        ))}
      </datalist>
      <Button variant="outline" size="sm" disabled={!value.trim()} onClick={handleClick}>
        Add
      </Button>
    </div>
  );
}
function CustomFlagRow({ row: row, onToggle: onToggle }) {
  var labelId = React.useId();
  if (row.gatedFeatures.length > 0) {
    var gatedFeatures = row.gatedFeatures;
    var description = gatedFeatures.slice(0, 3).join(", ");
    gatedFeatures = gatedFeatures.length - 3;
    description =
      gatedFeatures > 0 ? `gates ${description} +${gatedFeatures} more` : `gates ${description}`;
  } else description = undefined;
  return (
    <SettingsRow
      label={<span className="font-mono text-sm">{row.flag}</span>}
      labelId={labelId}
      description={description}
      badge={
        row.enabled === row.enabledByDefault ? undefined : row.enabled ? "forced on" : "forced off"
      }
      rightElement={
        <ToggleSwitch checked={row.enabled} onCheckedChange={onToggle} aria-labelledby={labelId} />
      }
    />
  );
}
function useCustomFlagOverrides() {
  var [overrides, setOverrides] = usePersistentState(
    "jetski.developer.customFlagOverrides",
    serializeFlagOverrides,
    parseFlagOverrides,
    DEFAULT_FLAG_OVERRIDES
  );
  return {
    overrides: overrides,
    overrideCount: Object.keys(overrides).length,
    setFlagEnabled: (flag, enabledByDefault, enabled) => {
      var nextOverrides = {
        ...overrides,
      };
      if (enabled === enabledByDefault) {
        delete nextOverrides[flag];
      } else {
        nextOverrides[flag] = enabled;
      }
      setOverrides(nextOverrides);
    },
    resetOverrides: () => {
      setOverrides({});
    },
  };
}
function groupFeaturesByFlag(featureNames, getGatingFlags) {
  var map = new Map();
  for (let featureName of featureNames)
    for (let flag of getGatingFlags(featureName)) {
      if ((featureNames = map.get(flag))) featureNames.push(featureName);
      else map.set(flag, [featureName]);
    }
  return map;
}
function buildCustomFlagRows(params, overrides) {
  var set = new Set(params.runtimeEnvironment.customFlags),
    set2 = new Set(params.baselineRuntimeEnvironment.customFlags);
  overrides = new Set([...set2, ...set, ...Object.keys(overrides)]);
  return Array.from(overrides)
    .sort()
    .map((flag) => ({
      flag: flag,
      enabled: set.has(flag),
      enabledByDefault: set2.has(flag),
      gatedFeatures: params.featuresByFlag.get(flag) ?? [],
    }));
}
function filterAndPartitionCustomFlags(rows, value) {
  var query = value.trim().toLowerCase();
  rows = query ? rows.filter((item) => item.flag.toLowerCase().includes(query)) : [...rows];
  return [
    rows.filter((item) => item.gatedFeatures.length > 0),
    rows.filter((item) => item.gatedFeatures.length === 0),
  ];
}
export function CustomFlagsSection() {
  var featureManager = useFeatureManager(),
    {
      overrides: overrides,
      overrideCount: overrideCount,
      setFlagEnabled: setFlagEnabled,
      resetOverrides: resetOverrides,
    } = useCustomFlagOverrides(),
    [value, setValue] = React.useState(""),
    defaultIsOpen = value.trim().length > 0,
    featuresByFlag = React.useMemo(
      () =>
        groupFeaturesByFlag(featureManager.featureNames, (featureName) =>
          featureManager.getGatingCustomFlags(featureName)
        ),
      [featureManager]
    ),
    rows = React.useMemo(
      () =>
        buildCustomFlagRows(
          {
            runtimeEnvironment: featureManager.runtimeEnvironment,
            baselineRuntimeEnvironment: featureManager.baselineRuntimeEnvironment,
            featuresByFlag: featuresByFlag,
          },
          overrides
        ),
      [featureManager, featuresByFlag, overrides]
    ),
    [referencedRows, unreferencedRows] = React.useMemo(
      () => filterAndPartitionCustomFlags(rows, value),
      [rows, value]
    ),
    suggestedFlags = React.useMemo(() => {
      var set = new Set(rows.map((item) => item.flag));
      return Array.from(featuresByFlag.keys())
        .filter((item) => !set.has(item))
        .sort();
    }, [featuresByFlag, rows]);
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <div className="font-medium">Custom Flags</div>
        <Button variant="outline" size="sm" disabled={overrideCount === 0} onClick={resetOverrides}>
          {overrideCount > 0
            ? `Reset ${overrideCount} override${overrideCount === 1 ? "" : "s"}`
            : "Reset overrides"}
        </Button>
      </div>
      <input
        type="text"
        value={value}
        placeholder="Search flags"
        aria-label="Search flags"
        onChange={(event) => {
          setValue(event.target.value);
        }}
        className="h-7 px-2 bg-secondary text-foreground rounded-md border border-border outline-none placeholder:text-muted-foreground"
      />
      {referencedRows.length === 0 && unreferencedRows.length === 0 && (
        <SettingsCard>
          <SettingsRow
            label="No matching flags"
            description={
              rows.length === 0
                ? "This client was started with no custom flags."
                : "No custom flag matches your search."
            }
          />
        </SettingsCard>
      )}
      {referencedRows.length > 0 && (
        <SettingsCard>
          {referencedRows.map((row) => (
            <CustomFlagRow
              key={row.flag}
              row={row}
              onToggle={(enabled) => {
                setFlagEnabled(row.flag, row.enabledByDefault, enabled);
              }}
            />
          ))}
        </SettingsCard>
      )}
      {unreferencedRows.length > 0 && (
        <CollapsibleSection
          key={defaultIsOpen ? "searching" : "browsing"}
          defaultIsOpen={defaultIsOpen}
          title={
            <span className="text-sm text-muted-foreground">
              Not referenced by any feature ({unreferencedRows.length})
            </span>
          }
        >
          <SettingsCard>
            {unreferencedRows.map((row) => (
              <CustomFlagRow
                key={row.flag}
                row={row}
                onToggle={(enabled) => {
                  setFlagEnabled(row.flag, row.enabledByDefault, enabled);
                }}
              />
            ))}
          </SettingsCard>
        </CollapsibleSection>
      )}
      <AddCustomFlagInput
        suggestedFlags={suggestedFlags}
        onAdd={(flag) => {
          setFlagEnabled(flag, false, true);
          setValue("");
        }}
      />
      <div className="text-sm text-muted-foreground">
        {
          "Flags come from Mendel experiments and from the host app. Overrides are local to this browser and change how every feature gated on the flag resolves. Some features are only read at startup \u2014 reload the window if a change does not take effect."
        }
      </div>
    </div>
  );
}
function resolveEnvOverrideLabel(options, selectedValue) {
  return (
    options.find((item) => item.value === (selectedValue ?? "__auto__"))?.label ?? options[0].label
  );
}
export function FeatureEnvironmentOverrideSection() {
  var [override, setOverride] = usePersistentState(
      "jetski.developer.featureEnvironmentOverride",
      serializeJsonState,
      parseJson,
      DEFAULT_FEATURE_ENV_OVERRIDE
    ),
    enabled = override.enabled,
    updateOverride = (patch) => {
      setOverride({
        enabled: enabled,
        os: override.os,
        host: override.host,
        userCohort: override.userCohort,
        ...patch,
      });
    },
    { runtimeEnvironment: runtimeEnvironment } = useFeatureManager(),
    labelId = React.useId(),
    ariaLabelledBy = React.useId(),
    descriptionId = React.useId(),
    labelId2 = React.useId(),
    ariaDescribedBy = React.useId(),
    labelId3 = React.useId(),
    descriptionId2 = React.useId();
  return (
    <div className="flex flex-col gap-4">
      <div className="font-medium">Feature Environment Override</div>
      <SettingsCard>
        <SettingsRow
          label="Override feature environment"
          labelId={labelId}
          description="When enabled, the values below replace the auto-detected OS, host, and user type used for feature gating."
          rightElement={
            <ToggleSwitch
              checked={enabled}
              onCheckedChange={(enabled) => {
                updateOverride({
                  enabled: enabled,
                });
              }}
              aria-labelledby={labelId}
            />
          }
        />
        <SettingsRow
          label="Operating System"
          labelId={ariaLabelledBy}
          description="Simulate running on a different OS."
          descriptionId={descriptionId}
          rightElement={
            <SelectDropdown
              nativeOnMobile
              disabled={!enabled}
              value={resolveEnvOverrideLabel(options4, override.os)}
              options={options4}
              displayResolver={(option) => option.label}
              onSelect={(option) => {
                updateOverride({
                  os: option.value === "__auto__" ? undefined : option.value,
                });
              }}
              ariaLabelledBy={ariaLabelledBy}
              ariaDescribedBy={descriptionId}
            />
          }
        />
        <SettingsRow
          label="Host Environment"
          labelId={labelId2}
          description="Simulate a different host (Electron, desktop or mobile Web, Extension, remote control, or installed PWA)."
          descriptionId={ariaDescribedBy}
          rightElement={
            <SelectDropdown
              nativeOnMobile
              disabled={!enabled}
              value={resolveEnvOverrideLabel(options5, override.host)}
              options={options5}
              displayResolver={(option) => option.label}
              onSelect={(option) => {
                updateOverride({
                  host: option.value === "__auto__" ? undefined : option.value,
                });
              }}
              ariaLabelledBy={labelId2}
              ariaDescribedBy={ariaDescribedBy}
            />
          }
        />
        <SettingsRow
          label="User Type"
          labelId={labelId3}
          description="Simulate a different user cohort (Google, External, Enterprise)."
          descriptionId={descriptionId2}
          rightElement={
            <SelectDropdown
              nativeOnMobile
              disabled={!enabled}
              value={resolveEnvOverrideLabel(options6, override.userCohort)}
              options={options6}
              displayResolver={(option) => option.label}
              onSelect={(option) => {
                updateOverride({
                  userCohort: option.value === "__auto__" ? undefined : option.value,
                });
              }}
              ariaLabelledBy={labelId3}
              ariaDescribedBy={descriptionId2}
            />
          }
        />
      </SettingsCard>
      <div className="text-sm text-muted-foreground">
        Active environment: os=<b>{runtimeEnvironment.os ?? "unknown"}</b>, host=
        <b>{runtimeEnvironment.host ?? "unknown"}</b>, userType=
        <b>{runtimeEnvironment.userCohort ?? "unknown"}</b>. Reload the window if a change does not
        take effect.
      </div>
    </div>
  );
}
export function VoiceModeSection() {
  var [voiceEngineAddr, setVoiceEngineAddr] = usePersistentState(
      "jetski.developer.voiceEngineAddr",
      selector,
      selector,
      ""
    ),
    [draftAddr, setDraftAddr] = React.useState(undefined),
    [isCustom, setIsCustom] = React.useState(false),
    labelId = `voice-engine-label-${useStableUuid()}`,
    selectedOption =
      (!isCustom && VOICE_ENGINE_OPTIONS.find((item) => item.addr === voiceEngineAddr)) ||
      CUSTOM_VOICE_ENGINE_OPTION,
    value = draftAddr ?? voiceEngineAddr;
  return (
    <div className="flex flex-col gap-4">
      <div className="font-medium">Voice Mode</div>
      <SettingsCard>
        <SettingsRow
          label="Voice engine"
          labelId={labelId}
          description={selectedOption.description}
          rightElement={
            <div className="flex flex-col items-end gap-2">
              <SelectDropdown
                value={selectedOption.label}
                options={options7}
                displayResolver={(option) => option.label}
                resolveOptionToDescription={(option) => option.description}
                onSelect={(option) => {
                  setIsCustom(option === CUSTOM_VOICE_ENGINE_OPTION);
                  setDraftAddr(undefined);
                  if (option !== CUSTOM_VOICE_ENGINE_OPTION) {
                    setVoiceEngineAddr(option.addr || undefined);
                  }
                }}
                wide
                ariaLabelledBy={labelId}
              />
              {selectedOption === CUSTOM_VOICE_ENGINE_OPTION && (
                <input
                  type="text"
                  value={value}
                  placeholder="rev27"
                  aria-label="Voice engine address"
                  onChange={(event) => {
                    setIsCustom(true);
                    setDraftAddr(event.target.value);
                  }}
                  onBlur={(event) => {
                    setVoiceEngineAddr(event.currentTarget.value || undefined);
                    setDraftAddr(undefined);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      setVoiceEngineAddr(event.currentTarget.value || undefined);
                      setDraftAddr(undefined);
                    }
                  }}
                  className="w-64 h-7 px-2 bg-secondary text-foreground rounded-md border border-border outline-none placeholder:text-muted-foreground"
                />
              )}
            </div>
          }
        />
      </SettingsCard>
    </div>
  );
}
export function __initModule() {
  hiddenOptions = ["wholeWord", "useRegex"];
  browserTabIdCounter = 0;
  GOOGLE_OAUTH_PATH_REGEX = /^(?:\/u\/\d+)?\/(?:o\/oauth2|signin\/oauth)(?:\/|$)/;
  OAUTH_OOB_REDIRECT_URIS = new Set([
    "oob",
    "urn:ietf:wg:oauth:2.0:oob",
    "urn:ietf:wg:oauth:2.0:oob:auto",
  ]);
  URL_SCHEME_REGEX2 = /^([a-z][a-z0-9+.-]*):/i;
  STANDARD_BROWSER_URI_SCHEMES = new Set(
    "http https storagerelay javascript data blob file about".split(" ")
  );
  useOpenAuxTab = () => {
    var dispatch = useDispatch(),
      setTabSearchParam = useSetTabSearchParam(),
      setCascadeSearchParam = useSetCascadeSearchParam(),
      getPanelScope = useGetPanelScope(),
      featureManager = useFeatureManager(),
      store = useStore(),
      { logEvent: logEvent } = useLogEvent(),
      latestRef4 = useLatestRef4(featureManager),
      latestRef42 = useLatestRef4(logEvent);
    return React.useCallback(
      (content2, overrideTabId, options) => {
        var scope = getPanelScope(),
          panelScope = options?.panelScope ?? scope;
        if (panelScope) {
          var content = (
              content2.type === "subagentView" || content2.type === "sideQuestionView"
                ? 0
                : content2.type === "fileView"
                  ? content2.fileView.fileUri !== undefined
                  : 1
            )
              ? content2
              : undefined,
            background = latestRef4.current.get("auxTabInterceptor");
          if (!(
            (content &&
              background?.onAuxTabOpen?.({
                content: content,
                overrideTabId: overrideTabId,
                options: options,
              })) ||
            isAuxTabContentDisabled(content2, getAuxPaneTabCapabilities(latestRef4.current))
          )) {
            var isAuxPaneRedesignEnabled =
              latestRef4.current.get("auxPaneComponent")?.redesignEnabled === true;
            if (
              content2.type !== "sideQuestionView" ||
              (isAuxPaneRedesignEnabled &&
                (latestRef4.current.get("sideQuestionRework")?.enabled ?? false) &&
                panelScope.kind === "cascadeId")
            ) {
              latestRef42.current(analyticsEvents.OPEN_AUX_PANE_TAB, {
                extra: {
                  tabType: content2.type,
                  source: options?.source ?? "unspecified",
                  ...(content2.type === "customView"
                    ? {
                        customPaneKey: content2.customView.customPaneKey,
                      }
                    : {}),
                },
              });
              overrideTabId =
                overrideTabId ??
                (isAuxPaneRedesignEnabled || !content
                  ? getSidePanelTabId(content2)
                  : getLegacySidePanelTabId(content));
              background = options?.background === true;
              var battleModeInfo = store.getState(),
                cascadeId =
                  background ||
                  options?.panelScope?.kind !== "cascadeId" ||
                  isSamePanelScope(options.panelScope, scope)
                    ? undefined
                    : options.panelScope.cascadeId;
              battleModeInfo =
                cascadeId && battleModeInfo.trajectorySummaries
                  ? resolveBattleModeInfo(battleModeInfo, cascadeId)
                  : undefined;
              if (
                cascadeId &&
                battleModeInfo &&
                battleModeInfo.status !== "resolved" &&
                battleModeInfo.subConversationIds.includes(cascadeId) &&
                scope?.kind === "cascadeId" &&
                (scope.cascadeId === battleModeInfo.battleId ||
                  battleModeInfo.subConversationIds.includes(scope.cascadeId)) &&
                battleModeInfo &&
                cascadeId
              ) {
                dispatch(
                  setLastFocusedArmId({
                    battleId: battleModeInfo.battleId,
                    cascadeId: cascadeId,
                  })
                );
                setCascadeSearchParam(cascadeId);
              } else {
                if (!(
                  background ||
                  (options?.panelScope && !isSamePanelScope(options.panelScope, scope))
                )) {
                  setTabSearchParam(overrideTabId);
                }
              }
              if (background && !isAuxPaneRedesignEnabled) {
                if (!getSidePanelPane(store.getState().sidePanel, panelScope)?.activeTabId) {
                  dispatch(
                    setActiveTab2({
                      panelScope: panelScope,
                      tabId: "overview",
                    })
                  );
                }
              }
              if (isAuxPaneRedesignEnabled) {
                content = getSidePanelV2Pane(store.getState().sidePanelV2, panelScope);
                scope =
                  overrideTabId === tabId &&
                  panelScope.kind === "cascadeId" &&
                  !content?.tabs.some((tab) => tab.id === tabId);
                content =
                  !background && shouldReplaceEmptyFileTab(content, content2, overrideTabId);
                if (scope) {
                  scope = getSideQuestionDraftScope(panelScope.cascadeId);
                  clearInputDraftAndScope(dispatch, {
                    scope: scope,
                    markDeleted: false,
                  });
                  dispatch(
                    conversationCleared({
                      conversationId: scope,
                    })
                  );
                }
                dispatch(
                  setContent({
                    panelScope: panelScope,
                    content: content2,
                    tabId: overrideTabId,
                    keepOpen: options?.keepOpen,
                    background: background,
                    deferActivation: background,
                  })
                );
                if (content) {
                  dispatch(
                    clearPaneData({
                      tabId: tabId2,
                    })
                  );
                }
              } else {
                if (content) {
                  dispatch(
                    setContent2({
                      panelScope: panelScope,
                      content: content,
                      tabId: overrideTabId,
                      keepOpen: options?.keepOpen,
                      background: background,
                    })
                  );
                }
              }
              if (!background) {
                if (options?.focusFileViewer) {
                  dispatch(
                    requestSidePanelFocus({
                      panelScope: panelScope,
                      target: "fileViewer",
                    })
                  );
                }
                dispatch(
                  setSidePanelOpen({
                    panelScope: panelScope,
                    isOpen: true,
                  })
                );
              }
            }
          }
        }
      },
      [
        dispatch,
        getPanelScope,
        setCascadeSearchParam,
        setTabSearchParam,
        latestRef4,
        store,
        latestRef42,
      ]
    );
  };
  useBrowserPane2 = (browserPane) => {
    var openAuxTab = useOpenAuxTab(),
      store = useStore(),
      resolvedPanelScope = useResolvedPanelScope(browserPane),
      getPanelScope = useGetPanelScope(),
      isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled(),
      openUrlInBrowserPane = useFeatureManager(),
      externalOAuthCallbackUrls =
        openUrlInBrowserPane.get("electronNativeFeature")?.externalOAuthCallbackUrls,
      windowNavigationFeature = openUrlInBrowserPane.get("windowNavigationFeature"),
      isKnownShortlinkHost = useBuildBindings()?.corpHost?.isKnownShortlinkHost,
      resolvedCascadeId =
        resolvedPanelScope?.kind === "cascadeId" ? resolvedPanelScope.cascadeId : browserPane;
    browserPane = useBrowserAuxPane(resolvedCascadeId);
    var isBrowserPaneAvailable = canUseBrowserPane(browserPane, openUrlInBrowserPane),
      latestRef4 = useLatestRef4(openUrlInBrowserPane),
      resolveBrowserAuxPane = useResolveBrowserAuxPane(),
      getBrowserPaneForCascadeId = React.useCallback(
        (browserPane) => {
          browserPane = resolveBrowserAuxPane(browserPane);
          return {
            browserPane: browserPane,
            isBrowserPaneAvailable: canUseBrowserPane(browserPane, latestRef4.current),
          };
        },
        [latestRef4, resolveBrowserAuxPane]
      );
    openUrlInBrowserPane = React.useCallback(
      (url, initialUrl) => {
        if (!url) return false;
        var options = !initialUrl || "kind" in initialUrl ? undefined : initialUrl,
          panelScope =
            options?.scopeId && options.scopeId !== "global" && options.scopeId !== "home"
              ? {
                  kind: "cascadeId",
                  cascadeId: options.scopeId,
                }
              : undefined;
        panelScope =
          (initialUrl && "kind" in initialUrl
            ? initialUrl
            : (options?.targetTreeId ?? panelScope)) ?? resolvedPanelScope;
        initialUrl = panelScope?.kind === "cascadeId" ? panelScope.cascadeId : undefined;
        if (
          initialUrl !== undefined && initialUrl !== resolvedCascadeId
            ? !getBrowserPaneForCascadeId(initialUrl).isBrowserPaneAvailable
            : !isBrowserPaneAvailable
        )
          return false;
        initialUrl = parseTypedUrl(url, isKnownShortlinkHost);
        if (!initialUrl) return false;
        if (
          isGoogleAuthUrl(initialUrl, {
            fromBrowserGuest: options?.fromBrowserGuest,
            externalCallbackUrls: externalOAuthCallbackUrls,
          })
        ) {
          if (options?.allowExternalFallback === false) return false;
          if (windowNavigationFeature) {
            windowNavigationFeature.openExternalUrl(initialUrl);
          } else {
            openUrlInNewTab(initialUrl);
          }
          return true;
        }
        var targetPanelScope = panelScope ?? getPanelScope();
        if (!targetPanelScope) return false;
        if (!options?.background) {
          nextLinkOpenGeneration();
        }
        url =
          panelScope || options?.source || options?.background
            ? {
                ...(panelScope
                  ? {
                      panelScope: panelScope,
                    }
                  : {}),
                ...(options?.source
                  ? {
                      source: options.source,
                    }
                  : {}),
                ...(options?.background
                  ? {
                      background: true,
                    }
                  : {}),
              }
            : undefined;
        panelScope = store.getState();
        if (
          (panelScope = findMatchingBrowserTab(
            isAuxPaneRedesignEnabled
              ? (getSidePanelV2Pane(panelScope.sidePanelV2, targetPanelScope)?.tabs ?? [])
              : (getSidePanelPane(panelScope.sidePanel, targetPanelScope)?.tabs ?? []),
            initialUrl,
            options?.preferredTabId,
            options?.agentManaged,
            isKnownShortlinkHost
          ))
        ) {
          targetPanelScope = panelScope.content;
          if (
            !options?.background &&
            panelScope.content.type === "customView" &&
            panelScope.content.customView.customPaneKey === "browser"
          ) {
            let customViewInputs = parseCustomViewInputs(
              panelScope.content.customView.serializedInputs
            );
            if (
              isSamePageFragmentUrl(initialUrl, customViewInputs.initialUrl, isKnownShortlinkHost)
            )
              var tabId = initialUrl;
            else if (
              isSamePageFragmentUrl(initialUrl, customViewInputs.entryUrl, isKnownShortlinkHost)
            )
              if (customViewInputs.initialUrl) {
                let typedUrl = parseTypedUrl(customViewInputs.initialUrl, isKnownShortlinkHost);
                if (typedUrl)
                  try {
                    var currentUrl = new URL(typedUrl),
                      targetUrl = new URL(initialUrl);
                    if (!(
                      currentUrl.hash &&
                      stripNonRouteHash(currentUrl.toString()) === currentUrl.toString()
                    )) {
                      currentUrl.hash = targetUrl.hash;
                      tabId = currentUrl.toString();
                    }
                  } catch {}
              } else tabId = initialUrl;
            currentUrl = !(!tabId || customViewInputs.initialUrl === tabId);
            targetUrl = !(!options?.openerOrigin || customViewInputs.openerOrigin);
            initialUrl = !(!options?.scopeId || customViewInputs.scopeId);
            if (currentUrl || targetUrl || initialUrl)
              targetPanelScope = {
                type: "customView",
                customView: {
                  customPaneKey: "browser",
                  serializedInputs: JSON.stringify({
                    ...customViewInputs,
                    ...(currentUrl
                      ? {
                          initialUrl: tabId,
                        }
                      : {}),
                    ...(targetUrl
                      ? {
                          openerOrigin: options?.openerOrigin,
                        }
                      : {}),
                    ...(initialUrl
                      ? {
                          scopeId: options?.scopeId,
                        }
                      : {}),
                  }),
                },
              };
          }
          if (url) {
            openAuxTab(targetPanelScope, panelScope.id, url);
          } else {
            openAuxTab(targetPanelScope, panelScope.id);
          }
          return true;
        }
        tabId = `browser__${Date.now()}_${++browserTabIdCounter}`;
        options = {
          type: "customView",
          customView: {
            customPaneKey: "browser",
            serializedInputs: JSON.stringify({
              tabId: tabId,
              ...(options?.agentManaged
                ? {
                    agentTabId: tabId,
                  }
                : {}),
              ...(options?.scopeId
                ? {
                    scopeId: options.scopeId,
                  }
                : {}),
              initialUrl: initialUrl,
              entryUrl: initialUrl,
              ...(options?.openerOrigin
                ? {
                    openerOrigin: options.openerOrigin,
                  }
                : {}),
            }),
          },
        };
        if (url) {
          openAuxTab(options, tabId, url);
        } else {
          openAuxTab(options, tabId);
        }
        return true;
      },
      [
        resolvedCascadeId,
        getBrowserPaneForCascadeId,
        isBrowserPaneAvailable,
        openAuxTab,
        isAuxPaneRedesignEnabled,
        store,
        resolvedPanelScope,
        getPanelScope,
        externalOAuthCallbackUrls,
        isKnownShortlinkHost,
        windowNavigationFeature,
      ]
    );
    var getTargetTreeId = React.useCallback(
      () => resolvedPanelScope ?? getPanelScope(),
      [resolvedPanelScope, getPanelScope]
    );
    return {
      isBrowserPaneAvailable: isBrowserPaneAvailable,
      openUrlInBrowserPane: openUrlInBrowserPane,
      getTargetTreeId: getTargetTreeId,
      getBrowserPaneForCascadeId: getBrowserPaneForCascadeId,
      browserPane: browserPane,
    };
  };
  useMediaAttachmentHandlers = (
    onAddMedia,
    attachmentCount,
    allowVideo,
    onError,
    maxAttachments = 5,
    supportedMimeTypes
  ) => {
    var recordError = useRecordError(),
      rejectIfUnsupported = React.useCallback(
        (file, mimeType) => {
          if (!supportedMimeTypes || supportedMimeTypes.get(mimeType) === true) return false;
          file = getUnsupportedFileMessage(file.name);
          onError?.(file);
          recordError(uiErrorIds.VALIDATION_CHECK_FAILED, Error(file));
          return true;
        },
        [supportedMimeTypes, onError, recordError]
      ),
      processMediaFile = React.useCallback(
        async (file) => {
          let supportedVideoMimeTypes = allowVideo ? SUPPORTED_VIDEO_MIME_TYPES : [];
          if (attachmentCount >= maxAttachments) onError?.("Maximum number of attachments reached");
          else {
            var pdfMimeType = resolvePdfMimeType(file.name, file.type);
            if (pdfMimeType) {
              if (!rejectIfUnsupported(file, pdfMimeType))
                if (file.size > 10485760) {
                  onError?.("PDF file size exceeds 10MB limit");
                  recordError(
                    uiErrorIds.VALIDATION_CHECK_FAILED,
                    Error("PDF file size exceeds 10MB limit")
                  );
                } else
                  try {
                    onAddMedia([await createMediaFromFile(file, pdfMimeType)]);
                  } catch (error) {
                    undefined;
                    recordError(uiErrorIds.VALIDATION_CHECK_FAILED, error);
                  }
            } else {
              var officeMimeType = resolveOfficeMimeType(file.name, file.type);
              if (officeMimeType) {
                if (!rejectIfUnsupported(file, officeMimeType))
                  if (file.size > 10485760) {
                    onError?.("Document file size exceeds 10MB limit");
                    recordError(
                      uiErrorIds.VALIDATION_CHECK_FAILED,
                      Error("Document file size exceeds 10MB limit")
                    );
                  } else
                    try {
                      onAddMedia([await createMediaFromFile(file, officeMimeType)]);
                    } catch (error) {
                      undefined;
                      recordError(uiErrorIds.VALIDATION_CHECK_FAILED, error);
                    }
              } else {
                var zipMimeType = resolveZipMimeType(file.name, file.type);
                if (zipMimeType) {
                  if (!rejectIfUnsupported(file, zipMimeType))
                    if (file.size > 20971520) {
                      onError?.("Zip file size exceeds 20MB limit");
                      recordError(
                        uiErrorIds.VALIDATION_CHECK_FAILED,
                        Error("Zip file size exceeds 20MB limit")
                      );
                    } else
                      try {
                        onAddMedia([await createMediaFromFile(file, zipMimeType)]);
                      } catch (error) {
                        undefined;
                        recordError(uiErrorIds.VALIDATION_CHECK_FAILED, error);
                      }
                } else {
                  var textMimeType = resolveTextMimeType(file.name, file.type);
                  if (textMimeType) {
                    if (!rejectIfUnsupported(file, textMimeType))
                      if (file.size > 1048576) {
                        onError?.("Text file size exceeds 1MB limit");
                        recordError(
                          uiErrorIds.VALIDATION_CHECK_FAILED,
                          Error("Text file size exceeds 1MB limit")
                        );
                      } else
                        try {
                          onAddMedia([await createMediaFromFile(file, textMimeType)]);
                        } catch (error) {
                          undefined;
                          recordError(uiErrorIds.VALIDATION_CHECK_FAILED, error);
                        }
                  } else if (supportedVideoMimeTypes.includes(file.type.toLowerCase())) {
                    if (!rejectIfUnsupported(file, file.type.toLowerCase()))
                      try {
                        let { blob: blob, durationSeconds: durationSeconds } =
                            await ensureMinVideoDuration(file),
                          value = new Uint8Array(await blob.arrayBuffer()),
                          { inlineData: inlineData } = await compressImageToInlineData(
                            await createVideoThumbnailDataUrl(value, blob.type),
                            "image/png",
                            10240,
                            320
                          ),
                          videoMedia = create(codeiumCommonPb.MediaSchema, {
                            mimeType: blob.type,
                            uri: "",
                            payload: {
                              case: "inlineData",
                              value: value,
                            },
                            durationSeconds: durationSeconds,
                            description: file.name,
                          });
                        videoMedia.thumbnail = inlineData;
                        onAddMedia([videoMedia]);
                      } catch (error) {
                        undefined;
                        recordError(uiErrorIds.VALIDATION_CHECK_FAILED, error);
                      }
                  } else {
                    var mimeType = resolveAudioMimeType(file.name, file.type);
                    if (mimeType) {
                      if (!rejectIfUnsupported(file, mimeType))
                        if (file.size > 20971520) {
                          onError?.("Audio file size exceeds 20MB limit");
                          recordError(
                            uiErrorIds.VALIDATION_CHECK_FAILED,
                            Error("Audio file size exceeds 20MB limit")
                          );
                        } else
                          try {
                            let arrayBuffer = await file.arrayBuffer(),
                              value = new Uint8Array(arrayBuffer),
                              audioMedia = create(codeiumCommonPb.MediaSchema, {
                                mimeType: mimeType,
                                description: file.name,
                                payload: {
                                  case: "inlineData",
                                  value: value,
                                },
                              });
                            onAddMedia([audioMedia]);
                          } catch (error) {
                            undefined;
                            recordError(uiErrorIds.VALIDATION_CHECK_FAILED, error);
                          }
                    } else if (
                      ![
                        "image/png",
                        "image/jpeg",
                        "image/gif",
                        "image/svg+xml",
                        "image/webp",
                      ].includes(file.type.toLowerCase())
                    ) {
                      let fileMimeType = file.type.toLowerCase();
                      if (
                        !(
                          supportedMimeTypes === undefined ||
                          (supportedMimeTypes.get(fileMimeType) !== true &&
                            isUnsupportedRemoteFile(file))
                        ) ||
                        !rejectIfUnsupported(file, fileMimeType || "application/octet-stream")
                      )
                        if (file.size > 20971520) {
                          onError?.("File size exceeds 20MB limit");
                          recordError(
                            uiErrorIds.VALIDATION_CHECK_FAILED,
                            Error("File size exceeds 20MB limit")
                          );
                        } else
                          try {
                            onAddMedia([
                              await createMediaFromFile(file, "application/octet-stream"),
                            ]);
                          } catch (error) {
                            undefined;
                            onError?.("Failed to attach file");
                            recordError(uiErrorIds.VALIDATION_CHECK_FAILED, error);
                          }
                    } else if (!rejectIfUnsupported(file, file.type.toLowerCase()))
                      try {
                        let { inlineData: inlineData, mimeType: mimeType } =
                            await compressImageFile(file, 1048576, 1024),
                          { inlineData: thumbnail } = await compressImageFile(file, 10240, 320),
                          imageMedia = create(codeiumCommonPb.MediaSchema, {
                            mimeType: mimeType,
                            description: file.name,
                            payload: {
                              case: "inlineData",
                              value: inlineData,
                            },
                            thumbnail: thumbnail,
                          });
                        onAddMedia([imageMedia]);
                      } catch (error) {
                        undefined;
                        onError?.("Failed to process image");
                        recordError(uiErrorIds.VALIDATION_CHECK_FAILED, error);
                      }
                  }
                }
              }
            }
          }
        },
        [
          onAddMedia,
          attachmentCount,
          allowVideo,
          onError,
          recordError,
          maxAttachments,
          rejectIfUnsupported,
          supportedMimeTypes,
        ]
      ),
      handleMediaFiles = React.useCallback(
        async (files) => {
          if (files.length !== 0) {
            onError?.(null);
            var remainingSlots = maxAttachments - attachmentCount;
            if (remainingSlots <= 0) onError?.("Maximum number of attachments reached");
            else {
              var filesToProcess = Array.from(files).slice(0, remainingSlots);
              if (files.length > remainingSlots) {
                onError?.("Maximum number of attachments reached");
              }
              await Promise.allSettled(filesToProcess.map(processMediaFile));
            }
          }
        },
        [attachmentCount, processMediaFile, onError, maxAttachments]
      ),
      handleMediaPaste = React.useCallback(
        async (dataTransferItem) => {
          if (!dataTransferItem.webkitGetAsEntry?.()?.isDirectory) {
            var asFile = dataTransferItem.getAsFile();
            if (asFile) {
              onError?.(null);
              await processMediaFile(asFile);
            }
          }
        },
        [processMediaFile, onError]
      );
    return React.useMemo(
      () => ({
        handleMediaFiles: handleMediaFiles,
        handleMediaPaste: handleMediaPaste,
      }),
      [handleMediaFiles, handleMediaPaste]
    );
  };
  webviewSecurityStateCache = new WeakMap();
  MAX_FAVICON_DATA_URL_LENGTH = Math.ceil(32768 / 3) + 64;
  webviewErrorStates = new WeakMap();
  webviewHttpErrorUrls = new WeakMap();
  weakSet9 = new WeakSet();
  httpErrorWebviews = new WeakSet();
  webviewFaviconCache = new WeakMap();
  webviewFaviconCallbacks = new WeakMap();
  faviconUpdateListeners = new Set();
  caaBannerLoggedWebviews = new WeakSet();
  registeredFaviconSubscribers = new WeakSet();
  webviewFaviconUnwrappers = new WeakMap();
  subscribedWebviewStores = new WeakSet();
  BuiltinBrowserPane = ({ inputs: inputs, paneId: paneId }) => {
    var store = useStore(),
      panelScope = usePanelScope(),
      isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled(),
      selector = useSelector(selectUserStatus),
      featureManager = useFeatureManager(),
      { product: product } = useAgentWindowConfig(),
      isGoogleInternal = product.isGoogleInternal,
      corpHost = useBuildBindings()?.corpHost,
      toCloudtopPenRedirectUrl = React.useCallback(
        (url) => (corpHost ? corpHost.toCloudtopPenRedirectUrl(url, isGoogleInternal) : url),
        [corpHost, isGoogleInternal]
      ),
      unwrapPenRedirectTarget = React.useCallback(
        (url) => (corpHost ? corpHost.unwrapPenRedirectTarget(url) : url),
        [corpHost]
      ),
      electronNativeFeature = featureManager.get("electronNativeFeature"),
      onWebviewOpenNewTab = electronNativeFeature?.onWebviewOpenNewTab,
      onWebviewFaviconUpdated =
        electronNativeFeature?.onWebviewFaviconUpdated ??
        (typeof window !== "undefined"
          ? window.electronNative?.onWebviewFaviconUpdated
          : undefined),
      externalOAuthCallbackUrls = electronNativeFeature?.externalOAuthCallbackUrls,
      enableElementScreenshot = !!featureManager.get("browserElementPicker")?.enabled,
      isWebviewUxEnabled = featureManager.get("browserSubagentWebviewUx") === true,
      wcvBridge = electronNativeFeature?.wcvBrowser ?? getWcvBrowserBridge(),
      useWcvBrowser = !(!isWebviewUxEnabled || !wcvBridge),
      webmcpEnabled = useWcvBrowser ? isWebviewWebmcpEnabled(featureManager, true) : undefined,
      { tabId: tabId, scopeId: scopeId, key: key } = useBuiltinBrowserPaneKey(inputs, paneId),
      partition = getBrowserPartition(selector?.email),
      {
        entries: entries,
        recordNavigation: recordNavigation,
        updateMetadata: updateMetadata,
        isTypedHost: isTypedHost,
        deleteEntry: deleteEntry,
      } = useBrowserHistory(partition),
      [prevInitialUrl, setPrevInitialUrl] = React.useState(inputs.initialUrl),
      [current2, setCurrent2] = React.useState(
        () =>
          (inputs.initialUrl
            ? parseTypedUrl(inputs.initialUrl, {
                isKnownShortlinkHost: corpHost?.isKnownShortlinkHost,
                isTypedHost: isTypedHost,
              })
            : undefined) ?? "https://www.google.com/"
      ),
      [currentUrl, setCurrentUrl] = React.useState(current2),
      isCaaAccessDenied = React.useMemo(() => isCaaAccessDeniedUrl(currentUrl), [currentUrl]),
      [committedUrl, setCommittedUrl] = React.useState(current2),
      [currentUrl2, setCurrentUrl2] = React.useState(() => {
        var existingWebview = getWebviewPool().get(key);
        if (!existingWebview || webviewErrorStates.has(existingWebview)) return "";
        try {
          let webviewUrl = existingWebview.getURL();
          return webviewUrl &&
            webviewUrl !== "about:blank" &&
            !webviewUrl.startsWith("chrome-error://")
            ? webviewUrl
            : "";
        } catch {
          return "";
        }
      }),
      [inputUrl, setInputUrl] = React.useState(inputs.entryUrl),
      [pageTitle, setPageTitle] = React.useState(inputs.pageTitle ?? ""),
      [faviconDataUrl, setFaviconDataUrl] = React.useState(() =>
        getCachedWebviewFavicon(getWebviewPool().get(key), current2, inputs.faviconDataUrl)
      ),
      [loading, setLoading] = React.useState(false),
      [canGoBack, setCanGoBack] = React.useState(false),
      [canGoForward, setCanGoForward] = React.useState(false),
      [loadError, setLoadError] = React.useState(null);
    if (prevInitialUrl !== inputs.initialUrl) {
      let parsedInitialUrl =
        (inputs.initialUrl
          ? parseTypedUrl(inputs.initialUrl, {
              isKnownShortlinkHost: corpHost?.isKnownShortlinkHost,
              isTypedHost: isTypedHost,
            })
          : undefined) ?? "https://www.google.com/";
      setPrevInitialUrl(inputs.initialUrl);
      if (parsedInitialUrl !== current2) {
        setCurrent2(parsedInitialUrl);
        if (
          parsedInitialUrl !== currentUrl &&
          isSamePageFragmentUrl(
            unwrapPenRedirectTarget(parsedInitialUrl),
            unwrapPenRedirectTarget(currentUrl)
          )
        ) {
          setCurrentUrl(parsedInitialUrl);
          setCommittedUrl(parsedInitialUrl);
          if (!loadError) {
            setCurrentUrl2(parsedInitialUrl);
          }
        }
      }
    }
    var hasLoadErrorRef = React.useRef(false),
      ref2 = React.useRef(false),
      ref3 = React.useRef(0),
      ref4 = React.useRef(() => false),
      anchorRef = React.useRef(null),
      dataUrlRef = React.useRef(faviconDataUrl),
      [webview, setWebview] = React.useState(null),
      pooledWebview = getWebviewPool().get(key),
      subscribeWebviewSecurityState = electronNativeFeature?.subscribeWebviewSecurityState,
      webviewSecurityState = useWebviewSecurityState(
        webview ?? (pooledWebview && !webviewErrorStates.has(pooledWebview) ? pooledWebview : null),
        subscribeWebviewSecurityState
      ),
      isCertificateError =
        loadError !== null &&
        !!loadError.url &&
        loadError.url === currentUrl &&
        isCertificateErrorCode(loadError.code),
      securityState = loadError
        ? isCertificateError
          ? webviewSecurityState?.level === "dangerous" &&
            isSameUrlOriginKey(webviewSecurityState.url, currentUrl)
            ? webviewSecurityState
            : {
                webContentsId: 0,
                url: currentUrl,
                level: "dangerous",
                certificateError: normalizeNetErrorCode(loadError.code).replace(/^NET::/, "net::"),
              }
          : undefined
        : isSameUrlOriginKey(committedUrl, currentUrl)
          ? webviewSecurityState
          : undefined,
      [overlayHost, setOverlayHost] = React.useState(null),
      activeWebviewRef = React.useRef(null),
      {
        onCaptureScreenshot: onCaptureScreenshot,
        canCaptureScreenshot: canCaptureScreenshot,
        invalidateInFlightCapture: db,
      } = useWebviewScreenshotCapture({
        webview: webview,
        activeWebviewRef: activeWebviewRef,
        currentUrl: currentUrl,
        loading: loading,
        loadError: loadError,
        hasLoadErrorRef: hasLoadErrorRef,
      }),
      initialUrl = toCloudtopPenRedirectUrl(currentUrl),
      initialUrlRef = React.useRef(initialUrl),
      ref5 = React.useRef({
        initialUrl: initialUrl,
        partition: partition,
        allowPopups: !!onWebviewOpenNewTab,
        useWcvBrowser: useWcvBrowser,
        wcvBridge: wcvBridge,
        webmcpEnabled: webmcpEnabled,
      });
    ref5.current = {
      initialUrl: initialUrl,
      partition: partition,
      allowPopups: !!onWebviewOpenNewTab,
      useWcvBrowser: useWcvBrowser,
      wcvBridge: wcvBridge,
      webmcpEnabled: webmcpEnabled,
    };
    var ref6 = React.useRef(() => true);
    ref6.current = () => {
      if (getWebviewPool().isPinned(key) || !panelScope) return true;
      var state = store.getState(),
        hasTabInScope = (scope) =>
          (
            (isAuxPaneRedesignEnabled
              ? getSidePanelV2Pane(state.sidePanelV2, scope)?.tabs
              : getSidePanelPane(state.sidePanel, scope)?.tabs) ?? []
          ).some((item) => item.id === tabId);
      return hasTabInScope(panelScope)
        ? true
        : !scopeId ||
            scopeId === "global" ||
            (panelScope.kind === "cascadeId" && panelScope.cascadeId === scopeId)
          ? false
          : hasTabInScope({
              kind: "cascadeId",
              cascadeId: scopeId,
            });
    };
    var { openUrlInBrowserPane: openUrlInBrowserPane } = useBrowserPane2(),
      ref7 = React.useRef(() => {}),
      current3 = useRecordError(),
      ref8 = React.useRef(current3);
    ref8.current = current3;
    var { logEvent: logEvent } = useLogEvent(),
      ref9 = React.useRef(logEvent);
    ref9.current = logEvent;
    var logClickEvent = useLogClickEvent(),
      { isNoop: isNoop } = React.useContext(InputRegistryContext),
      classifyCorpBrowserUrlRef = React.useRef(corpHost?.classifyCorpBrowserUrl);
    classifyCorpBrowserUrlRef.current = corpHost?.classifyCorpBrowserUrl;
    var currentUrlRef = React.useRef(currentUrl);
    currentUrlRef.current = currentUrl;
    var committedUrlRef = React.useRef(committedUrl);
    committedUrlRef.current = committedUrl;
    useLogBrowserUrlVisit({
      currentUrl: currentUrl2,
      inputUrl: inputUrl,
      engine: "webview",
      webview: webview,
    });
    var current4 = featureManager.get("browserSubagentWebview") === true,
      current4Ref = React.useRef(current4);
    current4Ref.current = current4;
    var uxEnabled = featureManager.get("browserSubagentWebviewUx") === true,
      uxEnabledRef = React.useRef(uxEnabled);
    uxEnabledRef.current = uxEnabled;
    var inputsRef = React.useRef(inputs);
    inputsRef.current = inputs;
    var scopeIdRef = React.useRef(scopeId);
    scopeIdRef.current = scopeId;
    var tabIdRef = React.useRef(tabId);
    tabIdRef.current = tabId;
    var undefinedRef4 = React.useRef(
        inputs.openerOrigin
          ? pickPreferredOrigin(toHttpOrigin(current2), inputs.openerOrigin)
          : undefined
      ),
      openerOriginRef = React.useRef(undefined),
      current2Ref = React.useRef(current2),
      currentRef2 = React.useRef(pickPreferredOrigin(toHttpOrigin(current2), inputs.openerOrigin)),
      inFlightOriginRef = React.useRef(
        pickPreferredOrigin(toHttpOrigin(current2), inputs.openerOrigin)
      ),
      hasLocalOriginOverrideRef = React.useRef(false),
      ctrlOriginRef = React.useRef(
        activeBrowserAgentManager?.getTabInitialOrigin?.(scopeId, inputs.agentTabId ?? tabId)
      ),
      browserAgentManager = activeBrowserAgentManager,
      agentTabId = inputs.agentTabId ?? tabId,
      navSeqRef = React.useRef(
        browserAgentManager?.getTabExplicitNavSeq?.(scopeId, agentTabId) ?? 0
      ),
      undefinedRef5 = React.useRef(undefined),
      currentRef = React.useRef(undefined),
      navRolledBackRef = React.useRef(false),
      inFlightExplicitNavRef = React.useRef(
        !!browserAgentManager?.getTabInFlightExplicitOrigin?.(scopeId, agentTabId)
      ),
      clearExplicitNavState = React.useCallback((clearOpenerOrigin = true) => {
        inFlightExplicitNavRef.current = false;
        navRolledBackRef.current = false;
        undefinedRef5.current = undefined;
        if (clearOpenerOrigin) {
          currentRef.current = undefined;
        }
      }, []),
      restoreCommittedUrl = React.useCallback(
        (current = false) => {
          var committedUrl = committedUrlRef.current;
          if (committedUrl && (current || committedUrl !== "about:blank")) {
            setCurrentUrl(committedUrl);
            if (committedUrl === "about:blank") {
              undefinedRef3.current = undefined;
              setInputUrl(undefined);
            } else {
              current = unwrapPenRedirectTarget(committedUrl);
              current =
                corpHost?.isAlreadyProxiedUrl(current) &&
                undefinedRef3.current &&
                corpHost.isCloudtopUrl(undefinedRef3.current)
                  ? undefinedRef3.current
                  : current;
              undefinedRef3.current = current;
              setInputUrl(current);
            }
          }
        },
        [corpHost, unwrapPenRedirectTarget]
      ),
      currentRef3 = React.useRef(() => false),
      rollbackExplicitNavOrigin = React.useCallback((current) => {
        navRolledBackRef.current = true;
        inFlightExplicitNavRef.current = false;
        undefinedRef4.current = currentRef.current ?? undefinedRef4.current;
        current = current ?? undefinedRef5.current;
        if (
          (current =
            pickPreferredOrigin(current, undefinedRef4.current) ??
            current ??
            inFlightOriginRef.current)
        ) {
          currentRef2.current = current;
          inFlightOriginRef.current = current;
        }
        return current;
      }, []),
      syncExplicitNavState = React.useCallback(() => {
        var inFlightOrigin = inputsRef.current.scopeId ?? scopeIdRef.current,
          navRolledBack = inputsRef.current.agentTabId ?? tabIdRef.current,
          current = activeBrowserAgentManager,
          ctrlOrigin = current?.getTabInitialOrigin?.(inFlightOrigin, navRolledBack),
          navSeq = current?.getTabExplicitNavSeq?.(inFlightOrigin, navRolledBack) ?? 0,
          navAdvanced = !!current?.isTabExplicitNavRolledBack?.(inFlightOrigin, navRolledBack);
        inFlightOrigin = current?.getTabInFlightExplicitOrigin?.(inFlightOrigin, navRolledBack);
        navRolledBack = (current = navSeq !== navSeqRef.current) && navAdvanced;
        navAdvanced = current && !navAdvanced;
        if (current || ctrlOrigin !== ctrlOriginRef.current) {
          navSeqRef.current = navSeq;
          ctrlOriginRef.current = ctrlOrigin;
          hasLocalOriginOverrideRef.current = false;
          if (navAdvanced) {
            if (!inFlightExplicitNavRef.current) {
              undefinedRef5.current = inFlightOriginRef.current ?? currentRef2.current;
              currentRef.current = undefinedRef4.current;
            }
            navRolledBackRef.current = false;
            inFlightExplicitNavRef.current = true;
          }
          if (navRolledBack) {
            rollbackExplicitNavOrigin(ctrlOrigin);
            restoreCommittedUrl(true);
          } else {
            if (
              navAdvanced ||
              (ctrlOrigin &&
                (isLoopbackHttpUrl2(ctrlOrigin) ||
                  (isPrivateNetworkUrl(ctrlOrigin) &&
                    ctrlOrigin !== toHttpOrigin(undefinedRef4.current))))
            )
              undefinedRef4.current = undefined;
            current = pickPreferredOrigin(ctrlOrigin, undefinedRef4.current);
            currentRef2.current = current;
            if (navAdvanced && current) {
              inFlightOriginRef.current = current;
            }
          }
        }
        if (inFlightOrigin) {
          inFlightExplicitNavRef.current = true;
        }
        return {
          ctrlOrigin: ctrlOrigin,
          navSeq: navSeq,
          navAdvanced: navAdvanced,
          navRolledBack: navRolledBack,
          inFlightOrigin: inFlightOrigin,
        };
      }, [restoreCommittedUrl, rollbackExplicitNavOrigin]),
      current5Ref2 = React.useRef(() => true),
      onOpenNewTab = React.useCallback(
        (url, scopeId) => {
          if (url && /^https?:\/\//i.test(url)) {
            var fallbackOrigin,
              mc = activeWebviewRef.current ?? getWebviewPool().get(key);
            try {
              if (mc && typeof mc.getURL === "function") {
                fallbackOrigin = mc.getURL();
              }
            } catch {}
            fallbackOrigin =
              fallbackOrigin &&
              fallbackOrigin !== "about:blank" &&
              !fallbackOrigin.startsWith("chrome-error://")
                ? unwrapPenRedirectTarget(fallbackOrigin)
                : undefined;
            fallbackOrigin =
              toHttpOrigin(fallbackOrigin) ??
              toHttpOrigin(unwrapPenRedirectTarget(committedUrlRef.current)) ??
              currentRef2.current;
            if (
              current5Ref2.current(url, scopeId, {
                resetWebviewOnBlock: false,
                fallbackOrigin: fallbackOrigin,
              })
            ) {
              url = url.trim();
              mc = parseTypedUrl(url, corpHost?.isKnownShortlinkHost) ?? url;
              var agentTabId = inputsRef.current;
              scopeId = agentTabId.scopeId ?? scopeIdRef.current;
              agentTabId = agentTabId.agentTabId ?? tabIdRef.current;
              var browserAgentManager = activeBrowserAgentManager;
              mc = uxEnabledRef.current
                ? browserAgentManager?.openPopupFromTab?.(scopeId, agentTabId, url, {
                    isExternalOnlyAuth: isGoogleAuthUrl(mc, {
                      fromBrowserGuest: true,
                      externalCallbackUrls: externalOAuthCallbackUrls,
                    }),
                    isAgentBlockedAuth: isGoogleAuthUrl(mc),
                  })
                : undefined;
              if (!(mc && mc !== "unmanaged")) {
                fallbackOrigin = pickPreferredOrigin(
                  fallbackOrigin,
                  inFlightExplicitNavRef.current ? currentRef.current : undefinedRef4.current
                );
                mc = mc === "unmanaged" ? false : currentRef3.current();
                openUrlInBrowserPane(url, {
                  preferredTabId: tabId,
                  fromBrowserGuest: true,
                  ...(fallbackOrigin
                    ? {
                        openerOrigin: fallbackOrigin,
                      }
                    : {}),
                  ...(mc
                    ? {
                        agentManaged: true,
                        ...(scopeId && scopeId !== "global" && scopeId !== "home"
                          ? {
                              scopeId: scopeId,
                            }
                          : {}),
                      }
                    : {}),
                });
              }
            }
          }
        },
        [
          corpHost,
          externalOAuthCallbackUrls,
          key,
          openUrlInBrowserPane,
          tabId,
          unwrapPenRedirectTarget,
        ]
      ),
      onOpenNewTabRef = React.useRef(onOpenNewTab);
    onOpenNewTabRef.current = onOpenNewTab;
    React.useEffect(() => {
      var navState = syncExplicitNavState(),
        isRolledBack = navState.navRolledBack || navRolledBackRef.current,
        openerOriginChanged = openerOriginRef.current !== inputs.openerOrigin;
      openerOriginRef.current = inputs.openerOrigin;
      var current = current2Ref.current !== current2;
      current2Ref.current = current2;
      if (openerOriginChanged) {
        if (isRolledBack && !inputs.openerOrigin) {
          undefinedRef4.current = currentRef.current ?? undefinedRef4.current;
        } else {
          if (inputs.openerOrigin) {
            navRolledBackRef.current = false;
          }
          undefinedRef4.current =
            navState.navAdvanced || navState.inFlightOrigin ? undefined : inputs.openerOrigin;
        }
      }
      if (!(
        !current ||
        isRolledBack ||
        (!navState.navAdvanced && !navState.inFlightOrigin) ||
        (navState.inFlightOrigin && toHttpOrigin(current2) !== navState.inFlightOrigin)
      )) {
        setCurrentUrl(current2);
        if (inputsRef.current.entryUrl !== undefined) {
          setInputUrl(inputsRef.current.entryUrl);
        }
      }
      if (
        !hasLocalOriginOverrideRef.current ||
        openerOriginChanged ||
        isRolledBack ||
        navState.navAdvanced ||
        navState.inFlightOrigin
      ) {
        current = (current = isRolledBack
          ? (activeWebviewRef.current ?? getWebviewPool().get(key))
          : undefined)
          ? toHttpOrigin(getWebviewUrl2(current))
          : undefined;
        current =
          navState.inFlightOrigin ??
          (isRolledBack
            ? (current ?? navState.ctrlOrigin ?? undefinedRef5.current)
            : navState.navSeq > 0 && !hasLocalOriginOverrideRef.current && navState.ctrlOrigin
              ? navState.ctrlOrigin
              : toHttpOrigin(current2));
        current = pickPreferredOrigin(current, undefinedRef4.current);
        if (undefinedRef4.current && current) undefinedRef4.current = current;
        if (current) {
          currentRef2.current = current;
          inFlightOriginRef.current = current;
        }
        if (
          openerOriginChanged &&
          inputs.openerOrigin &&
          (navState.navSeq === 0 || isRolledBack) &&
          !navState.navAdvanced &&
          current
        ) {
          isRolledBack = inputsRef.current;
          navState = isRolledBack.scopeId ?? scopeIdRef.current;
          isRolledBack = isRolledBack.agentTabId ?? tabIdRef.current;
          openerOriginChanged = activeBrowserAgentManager;
          if (openerOriginChanged?.isTabManaged?.(navState, isRolledBack)) {
            openerOriginChanged.setTabInitialOrigin?.(navState, isRolledBack, current);
            ctrlOriginRef.current = openerOriginChanged.getTabInitialOrigin?.(
              navState,
              isRolledBack
            );
          }
        }
      }
    }, [current2, inputs.openerOrigin, key, syncExplicitNavState]);
    var current = React.useCallback(() => {
      if (!current4Ref.current) return false;
      var inputs = inputsRef.current,
        scopeId = inputs.scopeId ?? scopeIdRef.current,
        agentTabId = inputs.agentTabId ?? tabIdRef.current,
        browserAgentManager = activeBrowserAgentManager;
      return uxEnabledRef.current && typeof browserAgentManager?.isTabManaged === "function"
        ? typeof browserAgentManager.isTabAgentDriven === "function"
          ? (browserAgentManager.isTabAgentDriven(scopeId, agentTabId) ?? !!inputs.agentTabId)
          : !!browserAgentManager.isTabManaged(scopeId, agentTabId)
        : !!inputs.agentTabId || !!browserAgentManager?.isTabManaged?.(scopeId, agentTabId);
    }, []);
    currentRef3.current = current;
    var current3Ref = React.useRef(current2),
      undefinedRef3 = React.useRef(inputs.entryUrl),
      undefinedRef2 = React.useRef(inputs.entryUrl),
      undefinedRef = React.useRef(undefined),
      hasHttpErrorRef = React.useRef(false),
      allowHistoryRecordRef = React.useRef(false),
      pendingUserNavRef = React.useRef(false),
      partitionRef = React.useRef(partition),
      undefinedRef6 = React.useRef(undefined),
      isTabAgentDriven = React.useCallback(() => {
        if (!current4Ref.current) return false;
        var agentTabId = inputsRef.current,
          Ob = agentTabId.scopeId ?? scopeIdRef.current;
        agentTabId = agentTabId.agentTabId ?? tabIdRef.current;
        var browserAgentManager = activeBrowserAgentManager;
        return agentTabId &&
          browserAgentManager?.getTabStatus?.(Ob, agentTabId)?.pausedByUser === true
          ? false
          : typeof browserAgentManager?.isTabAgentDriven === "function" &&
              ((Ob = browserAgentManager.isTabAgentDriven(Ob, agentTabId)), typeof Ob === "boolean")
            ? Ob
            : current();
      }, [current]),
      shouldRecordHistory = React.useCallback(
        () => !isTabAgentDriven() || allowHistoryRecordRef.current,
        [isTabAgentDriven]
      ),
      updateFaviconMetadata = React.useCallback(
        (faviconDataUrl, committedUrl) => {
          if (
            isValidFaviconDataUrl(faviconDataUrl) &&
            !hasLoadErrorRef.current &&
            !hasHttpErrorRef.current &&
            !ref4.current() &&
            undefinedRef.current === undefined &&
            shouldRecordHistory()
          ) {
            var committedUrl2 = current3Ref.current;
            if (committedUrl2) {
              var entryUrl = normalizeUrlForCompare(committedUrl2, unwrapPenRedirectTarget);
              if (
                committedUrl &&
                (committedUrl = normalizeUrlForCompare(committedUrl, unwrapPenRedirectTarget)) &&
                committedUrl !== entryUrl
              )
                return;
              entryUrl = sanitizeBrowserUrl(undefinedRef3.current, corpHost);
              if ((committedUrl2 = sanitizeBrowserUrl(committedUrl2, corpHost) ?? entryUrl)) {
                updateMetadata({
                  committedUrl: committedUrl2,
                  entryUrl: entryUrl,
                  faviconDataUrl: faviconDataUrl,
                });
                if (
                  (committedUrl = sanitizeBrowserUrl(
                    normalizeUrlForCompare(committedUrl2, unwrapPenRedirectTarget),
                    corpHost
                  )) &&
                  committedUrl !== committedUrl2
                )
                  updateMetadata({
                    committedUrl: committedUrl,
                    entryUrl: entryUrl,
                    faviconDataUrl: faviconDataUrl,
                  });
              }
            }
          }
        },
        [corpHost, shouldRecordHistory, unwrapPenRedirectTarget, updateMetadata]
      ),
      updateTitleMetadata = React.useCallback(
        (pageTitle) => {
          if (
            pageTitle &&
            !hasLoadErrorRef.current &&
            !hasHttpErrorRef.current &&
            !ref4.current() &&
            undefinedRef.current === undefined &&
            shouldRecordHistory()
          ) {
            var committedUrl = current3Ref.current;
            if (
              committedUrl &&
              !isTitleMatchingUrl(pageTitle, committedUrl, unwrapPenRedirectTarget)
            ) {
              var entryUrl = sanitizeBrowserUrl(undefinedRef3.current, corpHost);
              if ((committedUrl = sanitizeBrowserUrl(committedUrl, corpHost) ?? entryUrl)) {
                updateMetadata({
                  committedUrl: committedUrl,
                  entryUrl: entryUrl,
                  pageTitle: pageTitle,
                });
                var committedUrl2 = sanitizeBrowserUrl(
                  normalizeUrlForCompare(committedUrl, unwrapPenRedirectTarget),
                  corpHost
                );
                if (committedUrl2 && committedUrl2 !== committedUrl) {
                  updateMetadata({
                    committedUrl: committedUrl2,
                    entryUrl: entryUrl,
                    pageTitle: pageTitle,
                  });
                }
              }
            }
          }
        },
        [corpHost, shouldRecordHistory, unwrapPenRedirectTarget, updateMetadata]
      ),
      getIsAgentControlled = React.useCallback(() => {
        if (!current()) return false;
        var agentTabId = inputsRef.current,
          Ob = agentTabId.scopeId ?? scopeIdRef.current;
        agentTabId = agentTabId.agentTabId ?? tabIdRef.current;
        var browserAgentManager = activeBrowserAgentManager;
        if (!browserAgentManager) return false;
        if (browserAgentManager.isExecutingStep?.(Ob, agentTabId)) return true;
        if (!agentTabId) return false;
        Ob = browserAgentManager.getTabStatus?.(Ob, agentTabId);
        return !(!Ob?.pinned || Ob.pausedByUser);
      }, [current]),
      [isAgentControlled, setIsAgentControlled] = React.useState(() => getIsAgentControlled()),
      getAgentBlockState = React.useCallback(
        (cooldownUntil = 0, now = 0) => {
          var browserAgentManager = inputsRef.current,
            scopeId = browserAgentManager.scopeId ?? scopeIdRef.current,
            exec = browserAgentManager.agentTabId ?? tabIdRef.current;
          browserAgentManager = activeBrowserAgentManager;
          var tabStatus = exec ? browserAgentManager?.getTabStatus?.(scopeId, exec) : undefined,
            paused = tabStatus?.pausedByUser === true;
          exec = !(!current4Ref.current || !browserAgentManager?.isExecutingStep?.(scopeId, exec));
          return {
            blocked:
              !paused &&
              (exec ||
                now < cooldownUntil ||
                (current() &&
                  (!browserAgentManager ||
                    !!tabStatus?.pinned ||
                    !!browserAgentManager.getConversationActivityState?.(scopeId)))),
            exec: exec,
            paused: paused,
          };
        },
        [current]
      ),
      [isAgentControlled2, setIsAgentControlled2] = React.useState(
        () => getAgentBlockState().blocked
      ),
      cooldownUntilRef = React.useRef(0),
      execRef = React.useRef(false),
      agentTabIdRef = React.useRef(inputs.agentTabId),
      prevKeyRef = React.useRef(key);
    React.useEffect(() => {
      var timeoutId,
        updateAgentControlState = () => {
          clearTimeout(timeoutId);
          timeoutId = undefined;
          setIsAgentControlled(getIsAgentControlled());
          var mc = inputsRef.current;
          if (prevKeyRef.current !== key) {
            prevKeyRef.current = key;
            cooldownUntilRef.current = 0;
            execRef.current = false;
            agentTabIdRef.current = mc.agentTabId;
          }
          var { exec: exec, paused: paused } = getAgentBlockState(),
            agentTabCleared = agentTabIdRef.current !== undefined && !mc.agentTabId;
          agentTabIdRef.current = mc.agentTabId;
          mc = Date.now();
          if (paused || agentTabCleared || !current4Ref.current) cooldownUntilRef.current = 0;
          else if (exec || execRef.current) cooldownUntilRef.current = mc + 5500;
          execRef.current = exec;
          if (!exec && cooldownUntilRef.current > mc) {
            timeoutId = setTimeout(updateAgentControlState, cooldownUntilRef.current - mc);
          }
          setIsAgentControlled2(getAgentBlockState(cooldownUntilRef.current, mc).blocked);
        };
      updateAgentControlState();
      var unsubscribe = subscribeBrowserAgentManager(updateAgentControlState);
      return () => {
        clearTimeout(timeoutId);
        unsubscribe();
      };
    }, [
      current4,
      uxEnabled,
      getAgentBlockState,
      getIsAgentControlled,
      inputs.agentTabId,
      inputs.scopeId,
      key,
      scopeId,
      setIsAgentControlled,
      tabId,
    ]);
    var contextMenuOpenRef = React.useRef(false),
      contextMenuSeqRef = React.useRef(0),
      current5 = React.useCallback(() => {
        if (contextMenuOpenRef.current) {
          contextMenuOpenRef.current = false;
          contextMenuSeqRef.current += 1;
          closeNativeContextMenu();
        }
      }, []),
      current5Ref = React.useRef(current5);
    current5Ref.current = current5;
    var getIsAgentControlling = React.useCallback(() => {
        if (!current4Ref.current) return false;
        var agentTabId = inputsRef.current,
          scopeId = agentTabId.scopeId ?? scopeIdRef.current;
        agentTabId = agentTabId.agentTabId ?? tabIdRef.current;
        var browserAgentManager = activeBrowserAgentManager;
        if (!browserAgentManager || !currentRef3.current()) return false;
        if (agentTabId && typeof browserAgentManager.getTabStatus === "function") {
          let tabStatus = browserAgentManager.getTabStatus(scopeId, agentTabId);
          if (tabStatus.pausedByUser) return false;
          if (
            uxEnabledRef.current &&
            typeof browserAgentManager.isTabAgentControlling !== "function" &&
            tabStatus.pinned
          )
            return true;
        }
        return uxEnabledRef.current &&
          typeof browserAgentManager.isTabAgentControlling === "function"
          ? !!browserAgentManager.isTabAgentControlling(scopeId, agentTabId)
          : !!browserAgentManager.isExecutingStep?.(scopeId, agentTabId);
      }, []),
      [isAgentControlling, setIsAgentControlling] = React.useState(() => getIsAgentControlling());
    React.useEffect(() => {
      if (current4) {
        var getIsExecutingStep = () => {
            if (!currentRef3.current()) return false;
            var agentTabId = inputsRef.current,
              scopeId = agentTabId.scopeId ?? scopeIdRef.current;
            agentTabId = agentTabId.agentTabId ?? tabIdRef.current;
            var browserAgentManager = activeBrowserAgentManager;
            return !browserAgentManager ||
              (agentTabId &&
                typeof browserAgentManager.getTabStatus === "function" &&
                browserAgentManager.getTabStatus(scopeId, agentTabId).pausedByUser)
              ? false
              : !!browserAgentManager.isExecutingStep?.(scopeId, agentTabId);
          },
          prevIsAgentControlling = getIsAgentControlling();
        setIsAgentControlling(prevIsAgentControlling);
        var prevIsExecutingStep = getIsExecutingStep();
        return subscribeBrowserAgentManager(() => {
          var nextIsAgentControlling = getIsAgentControlling(),
            nextIsExecutingStep = getIsExecutingStep();
          setIsAgentControlling(nextIsAgentControlling);
          if (
            contextMenuOpenRef.current &&
            (nextIsAgentControlling ||
              (prevIsExecutingStep && !nextIsExecutingStep) ||
              (prevIsAgentControlling && !nextIsAgentControlling))
          ) {
            current5Ref.current();
          }
          prevIsAgentControlling = nextIsAgentControlling;
          prevIsExecutingStep = nextIsExecutingStep;
        });
      }
      setIsAgentControlling(false);
    }, [
      current4,
      uxEnabled,
      inputs.agentTabId,
      inputs.scopeId,
      getIsAgentControlling,
      scopeId,
      tabId,
    ]);
    React.useLayoutEffect(() => {
      if (useWcvBrowser) {
        var webviewPool = getWebviewPool();
        webviewPool.defaultUseWcvBrowser = useWcvBrowser;
        webviewPool.defaultWcvBridge = useWcvBrowser ? wcvBridge : undefined;
        var acquiredWebview = webviewPool.acquire(key, ref5.current),
          visibility = webviewErrorStates.get(acquiredWebview) ?? null;
        if (visibility) {
          let webviewUrl;
          try {
            webviewUrl = acquiredWebview.getURL();
          } catch {}
          if (
            webviewUrl &&
            webviewUrl !== "about:blank" &&
            !webviewUrl.startsWith("chrome-error://") &&
            visibility.url &&
            unwrapPenRedirectTarget(webviewUrl) !== unwrapPenRedirectTarget(visibility.url)
          ) {
            webviewErrorStates.delete(acquiredWebview);
            visibility = null;
          }
        }
        visibility = visibility ? "hidden" : "visible";
        acquiredWebview.style.visibility = visibility;
        if (acquiredWebview.parentElement) {
          acquiredWebview.parentElement.style.visibility = visibility;
        }
        if (anchorRef.current) {
          webviewPool.show(key, anchorRef.current);
        }
        return () => {
          webviewPool.hide(key, {
            coalesceTabSwitch: true,
          });
        };
      }
    }, [key, partition, unwrapPenRedirectTarget, useWcvBrowser, wcvBridge]);
    React.useEffect(() => {
      var isDisposed = false,
        partitionChanged = partitionRef.current !== partition;
      partitionRef.current = partition;
      var current3 = unwrapPenRedirectTarget(ref5.current.initialUrl),
        webviewPool = getWebviewPool();
      webviewPool.defaultUseWcvBrowser = useWcvBrowser;
      webviewPool.defaultWcvBridge = useWcvBrowser ? wcvBridge : undefined;
      var ge = webviewPool.get(key)?.getAttribute("partition") === partition,
        isSameWebview = undefinedRef6.current === key && !partitionChanged && ge;
      undefinedRef6.current = key;
      if (!isSameWebview) {
        current3Ref.current = current3;
        undefinedRef3.current = partitionChanged ? undefined : inputsRef.current.entryUrl;
        undefinedRef2.current = partitionChanged
          ? undefined
          : (inputsRef.current.entryUrl ??
            (corpHost?.isCloudtopUrl(current3) && isGoogleInternal ? current3 : undefined));
        undefinedRef.current = undefined;
        pendingUserNavRef.current = false;
        allowHistoryRecordRef.current = false;
      }
      if (partitionChanged) {
        hasHttpErrorRef.current = false;
        dataUrlRef.current = undefined;
        setInputUrl(undefined);
        setPageTitle("");
        setFaviconDataUrl(undefined);
      }
      var current4 = webviewPool.acquire(key, ref5.current);
      activeWebviewRef.current = current4;
      attachWebviewErrorListeners(current4);
      var webviewLoadError = webviewErrorStates.get(current4) ?? null;
      current3 = webviewHttpErrorUrls.get(current4);
      if (webviewLoadError || current3) {
        try {
          var visibility = current4.getURL();
        } catch {}
        if (
          visibility &&
          visibility !== "about:blank" &&
          !visibility.startsWith("chrome-error://")
        ) {
          if (
            webviewLoadError?.url &&
            unwrapPenRedirectTarget(visibility) !== unwrapPenRedirectTarget(webviewLoadError.url)
          ) {
            webviewErrorStates.delete(current4);
            webviewLoadError = null;
          }
          if (
            current3 &&
            unwrapPenRedirectTarget(visibility) !== unwrapPenRedirectTarget(current3)
          ) {
            webviewHttpErrorUrls.delete(current4);
            current3 = undefined;
          }
        }
      }
      hasLoadErrorRef.current = webviewLoadError !== null;
      hasHttpErrorRef.current = current3 !== undefined;
      ref2.current = false;
      setLoadError(webviewLoadError);
      if (webviewLoadError?.url) {
        setCurrentUrl(webviewLoadError.url);
        setPageTitle("");
      }
      visibility = webviewLoadError ? "hidden" : "visible";
      current4.style.visibility = visibility;
      if (current4.parentElement) {
        current4.parentElement.style.visibility = visibility;
      }
      setWebviewPoolLivenessProbe(webviewPool, key, () => ref6.current());
      setWebviewPoolErrorRecorder(webviewPool, (eb, vb, Pb) => {
        ref8.current(eb, vb, Pb);
      });
      setWebviewPoolEventLogger(webviewPool, (analyticsEvent, eventData) => {
        ref9.current(analyticsEvent, eventData);
      });
      subscribeWebviewPoolPruning(store);
      if (!useWcvBrowser && anchorRef.current) {
        webviewPool.show(key, anchorRef.current);
      }
      setWebview(current4);
      setOverlayHost(webviewPool.entries.get(key)?.overlayHost ?? null);
      currentRef3.current = current;
      var matchesInFlightOrigin = (url) => {
          var { inFlightOrigin: inFlightOrigin } = syncExplicitNavState();
          return !inFlightOrigin || toHttpOrigin(url) === inFlightOrigin;
        },
        updateTabInitialOrigin = (url, options) => {
          var current = pickPreferredOrigin(toHttpOrigin(url), undefinedRef4.current);
          if (current) {
            var agentTabId = inputsRef.current,
              scopeId = agentTabId.scopeId ?? scopeIdRef.current;
            agentTabId = agentTabId.agentTabId ?? tabIdRef.current;
            var browserAgentManager = activeBrowserAgentManager,
              tabInFlightExplicitOrigin = browserAgentManager?.getTabInFlightExplicitOrigin?.(
                scopeId,
                agentTabId
              );
            if (
              options?.isRedirect ||
              !tabInFlightExplicitOrigin ||
              toHttpOrigin(url) === tabInFlightExplicitOrigin
            ) {
              if (undefinedRef4.current) undefinedRef4.current = current;
              currentRef2.current = current;
              if (typeof browserAgentManager?.setTabInitialOrigin === "function") {
                browserAgentManager.setTabInitialOrigin(scopeId, agentTabId, current);
                ctrlOriginRef.current = browserAgentManager.getTabInitialOrigin?.(
                  scopeId,
                  agentTabId
                );
                hasLocalOriginOverrideRef.current = false;
              } else if (browserAgentManager) {
                ctrlOriginRef.current = browserAgentManager.getTabInitialOrigin?.(
                  scopeId,
                  agentTabId
                );
                hasLocalOriginOverrideRef.current = true;
              }
            }
          }
        },
        handleAbortedNavigation = (options) => {
          var { inFlightOrigin: inFlightOrigin } = syncExplicitNavState();
          if (inFlightOrigin && !options?.abortedExplicitNavigation) {
            inFlightOriginRef.current = inFlightOrigin;
            currentRef2.current = inFlightOrigin;
            return false;
          }
          options = !(
            !options?.abortedExplicitNavigation ||
            (!inFlightExplicitNavRef.current && !inFlightOrigin)
          );
          inFlightOrigin = toHttpOrigin(getWebviewUrl2(current4));
          if (
            (inFlightOrigin = options
              ? rollbackExplicitNavOrigin(inFlightOrigin)
              : (inFlightOrigin ?? inFlightOriginRef.current))
          ) {
            inFlightOriginRef.current = inFlightOrigin;
            updateTabInitialOrigin(inFlightOrigin, {
              isRedirect: true,
            });
          }
          return options;
        },
        current5 = (url, event, options) => {
          if (!current() || !url || url === "about:blank" || url.startsWith("chrome-error://"))
            return true;
          var agentTabId = inputsRef.current,
            scopeId = agentTabId.scopeId ?? scopeIdRef.current;
          agentTabId = agentTabId.agentTabId ?? tabIdRef.current;
          var browserAgentManager = activeBrowserAgentManager,
            { ctrlOrigin: ctrlOrigin, inFlightOrigin: inFlightOrigin } = syncExplicitNavState(),
            isRedirectFromOrigin = hasLocalOriginOverrideRef.current
              ? currentRef2.current
              : (ctrlOrigin ?? currentRef2.current);
          isRedirectFromOrigin =
            (!inFlightExplicitNavRef.current && !inFlightOrigin) ||
            (options?.resetWebviewOnBlock !== false &&
              (event?.type !== "will-navigate" ||
                (inFlightOrigin &&
                  toHttpOrigin(url) === inFlightOrigin &&
                  (toHttpOrigin(currentUrlRef.current) !== inFlightOrigin ||
                    unwrapPenRedirectTarget(url) ===
                      unwrapPenRedirectTarget(currentUrlRef.current)))))
              ? options?.fallbackOrigin
                ? pickPreferredOrigin(options.fallbackOrigin, isRedirectFromOrigin)
                : isRedirectFromOrigin
              : (pickPreferredOrigin(
                  toHttpOrigin(getWebviewUrl2(current4)) ?? undefinedRef5.current,
                  currentRef.current
                ) ?? isRedirectFromOrigin);
          try {
            validateBrowserUrl(url, {
              isRedirectFromOrigin: isRedirectFromOrigin,
            });
          } catch (error) {
            isRedirectFromOrigin =
              error instanceof Error ? error.message : `Blocked navigation to "${url}"`;
            if (options?.resetWebviewOnBlock === false) {
              browserAgentManager?.recordBlockedNavigation?.(
                scopeId,
                agentTabId,
                url,
                isRedirectFromOrigin,
                {
                  preserveTab: true,
                }
              );
              event?.preventDefault?.();
              return false;
            }
            options = browserAgentManager?.handleBlockedNavigation?.(
              scopeId,
              agentTabId,
              url,
              isRedirectFromOrigin,
              event
            );
            if (!options) {
              browserAgentManager?.recordBlockedNavigation?.(
                scopeId,
                agentTabId,
                url,
                isRedirectFromOrigin
              );
              options = enforceBlockedNavigation(current4, url, {
                uxEnabled: uxEnabledRef.current,
                initialOrigin: inFlightOriginRef.current ?? ctrlOrigin ?? currentRef2.current,
                event: event,
              });
            }
            if (options === "preserved") {
              pendingUserNavRef.current = false;
              undefinedRef.current = undefined;
              undefinedRef2.current = undefined;
              restoreCommittedUrl(
                handleAbortedNavigation({
                  abortedExplicitNavigation: true,
                })
              );
            } else {
              if (options === "reset") {
                if (inFlightExplicitNavRef.current) {
                  rollbackExplicitNavOrigin(
                    pickPreferredOrigin(inFlightOriginRef.current, undefinedRef5.current)
                  );
                }
                clearExplicitNavState();
                if (inFlightOriginRef.current) {
                  updateTabInitialOrigin(inFlightOriginRef.current, {
                    isRedirect: true,
                  });
                }
                db();
                webviewFaviconCache.delete(current4);
                webviewHttpErrorUrls.delete(current4);
                hasHttpErrorRef.current = false;
                allowHistoryRecordRef.current = false;
                pendingUserNavRef.current = false;
                dataUrlRef.current = undefined;
                current3Ref.current = "";
                undefinedRef3.current = undefined;
                undefinedRef.current = undefined;
                undefinedRef2.current = undefined;
                setCurrentUrl("about:blank");
                setCommittedUrl("about:blank");
                setInputUrl(undefined);
                setPageTitle("");
                setFaviconDataUrl(undefined);
              }
            }
            return false;
          }
          if (browserAgentManager?.isUrlAllowedForTab?.(scopeId, agentTabId, url) === false) {
            browserAgentManager.recordPermissionBlockedNavigation?.(scopeId, agentTabId, url);
            if (
              options?.resetWebviewOnBlock !== false &&
              (isProtectedIdpUrl(url) || isPaymentHostUrl(url))
            )
              return true;
            event?.preventDefault?.();
            if (
              event?.type === "did-redirect-navigation" ||
              event?.type === "did-start-navigation"
            ) {
              try {
                current4.stop?.();
              } catch {}
              pendingUserNavRef.current = false;
              undefinedRef.current = undefined;
              undefinedRef2.current = undefined;
            }
            if (options?.resetWebviewOnBlock !== false) {
              restoreCommittedUrl(
                handleAbortedNavigation({
                  abortedExplicitNavigation: true,
                })
              );
            }
            return false;
          }
          return true;
        };
      current5Ref2.current = current5;
      var httpErrorUrl = webviewLoadError?.code?.startsWith("HTTP ERROR ")
          ? webviewLoadError.url
          : undefined,
        pendingHttpError,
        httpErrorNavSeq = 0,
        httpErrorTimeoutId,
        pendingPageTitle = "",
        current6 = () =>
          pendingHttpError !== undefined && httpErrorNavSeq === ref3.current && !ref2.current;
      ref4.current = current6;
      var clearHttpErrorTimeout = () => {
          if (httpErrorTimeoutId !== undefined) {
            clearTimeout(httpErrorTimeoutId);
            httpErrorTimeoutId = undefined;
          }
        },
        commitPendingHttpError = (current) => {
          clearHttpErrorTimeout();
          httpErrorWebviews.delete(current4);
          if (!(isDisposed || current !== ref3.current || ref2.current || !pendingHttpError)) {
            current = pendingHttpError;
            pendingHttpError = undefined;
            hasLoadErrorRef.current = true;
            setPageTitle("");
            setFaviconDataUrl(undefined);
            webviewErrorStates.set(current4, current);
            setLoadError(current);
          }
        },
        scheduleHttpErrorCommit = (current) => {
          clearHttpErrorTimeout();
          if (current6()) {
            httpErrorTimeoutId = setTimeout(() => {
              httpErrorTimeoutId = undefined;
              commitPendingHttpError(current);
            }, 1e3);
          }
        },
        syncWebviewState = (visibility = false) => {
          try {
            setCanGoBack(current4.canGoBack());
            setCanGoForward(current4.canGoForward());
            setLoading(current4.isLoading());
            if (undefinedRef.current === undefined) {
              let current = current4.getURL(),
                isValidUrl =
                  !!current && current !== "about:blank" && !current.startsWith("chrome-error://"),
                hasLoadError = hasLoadErrorRef.current || current6(),
                shouldSyncUrl = isValidUrl && !hasLoadError && matchesInFlightOrigin(current);
              if (shouldSyncUrl && !visibility) {
                current3Ref.current = current;
                setCurrentUrl(current);
                setCommittedUrl(current);
                setCurrentUrl2(current);
              }
              let title = current4.getTitle();
              if (
                title &&
                shouldSyncUrl &&
                !isTitleMatchingUrl(title, current3Ref.current, unwrapPenRedirectTarget)
              ) {
                setPageTitle(title);
                updateTitleMetadata(title);
              }
            }
          } catch {}
        };
      syncExplicitNavState();
      initialUrlRef.current = ref5.current.initialUrl;
      var lastCommittedUrl = initialUrlRef.current;
      visibility = false;
      try {
        var current2 = current4.getURL();
        if (
          current2 &&
          current2 !== "about:blank" &&
          !current2.startsWith("chrome-error://") &&
          matchesInFlightOrigin(current2)
        ) {
          let unwrappedInitialUrl = unwrapPenRedirectTarget(ref5.current.initialUrl),
            unwrappedCurrentUrl = unwrapPenRedirectTarget(current2);
          if (
            unwrappedCurrentUrl !== unwrappedInitialUrl &&
            isSamePageFragmentUrl(unwrappedInitialUrl, unwrappedCurrentUrl)
          ) {
            current4.src = toCloudtopPenRedirectUrl(unwrappedInitialUrl);
            visibility = true;
          } else {
            lastCommittedUrl = initialUrlRef.current = current2;
            current3Ref.current = current2;
            if (!(!ge || (typeof current4.isLoading === "function" && current4.isLoading()))) {
              undefinedRef2.current = undefined;
            }
            if (hasHttpErrorRef.current) {
              undefinedRef3.current = undefined;
            }
            let current = pickPreferredOrigin(
              toHttpOrigin(initialUrlRef.current),
              undefinedRef4.current
            );
            if (current) {
              inFlightOriginRef.current = current;
              if (undefinedRef4.current) {
                undefinedRef4.current = current;
              }
              if (!currentRef2.current) {
                currentRef2.current = current;
              }
            }
          }
        }
      } catch {}
      ge = webviewFaviconCache.get(current4);
      current2 = toHttpOrigin(initialUrlRef.current);
      if (!webviewLoadError)
        if (ge && toHttpOrigin(ge.documentUrl) === current2) {
          dataUrlRef.current = ge.dataUrl;
          setFaviconDataUrl(ge.dataUrl);
          if (!partitionChanged) updateFaviconMetadata(ge.dataUrl, ge.documentUrl);
        } else if (ge || current2 !== toHttpOrigin(ref5.current.initialUrl)) {
          webviewFaviconCache.delete(current4);
          dataUrlRef.current = undefined;
          setFaviconDataUrl(undefined);
        }
      var checkHttpErrorBodyContent = (current, current2) => {
          try {
            var bodyCheckPromise = checkWebviewHasBodyContent(current4);
          } catch {}
          if (bodyCheckPromise) {
            bodyCheckPromise
              .then((result) => {
                if (!isDisposed && current === ref3.current && !ref2.current)
                  if (result !== "__AGY_HTTP_ERROR_HAS_BODY__") commitPendingHttpError(current);
                  else {
                    clearHttpErrorTimeout();
                    pendingHttpError = undefined;
                    httpErrorWebviews.delete(current4);
                    webviewErrorStates.delete(current4);
                    webviewLoadError = null;
                    result = hasLoadErrorRef.current;
                    hasLoadErrorRef.current = false;
                    httpErrorUrl = undefined;
                    if (result) {
                      setLoadError(null);
                    }
                    if (
                      current2 &&
                      current2 !== "about:blank" &&
                      !current2.startsWith("chrome-error://")
                    ) {
                      clearExplicitNavState();
                      inFlightOriginRef.current =
                        toHttpOrigin(current2) ?? inFlightOriginRef.current;
                      updateTabInitialOrigin(current2);
                      lastCommittedUrl = initialUrlRef.current = current2;
                      setCurrentUrl(current2);
                      setCommittedUrl(current2);
                      setCurrentUrl2(current2);
                      result = toHttpOrigin(current2);
                      let cachedFavicon = webviewFaviconCache.get(current4);
                      if (
                        cachedFavicon &&
                        result &&
                        toHttpOrigin(cachedFavicon.documentUrl) === result
                      ) {
                        dataUrlRef.current = cachedFavicon.dataUrl;
                        setFaviconDataUrl(cachedFavicon.dataUrl);
                      } else {
                        if (
                          result &&
                          result === toHttpOrigin(lastCommittedUrl) &&
                          dataUrlRef.current
                        ) {
                          setFaviconDataUrl(dataUrlRef.current);
                        }
                      }
                    }
                    if (pendingPageTitle) {
                      setPageTitle(pendingPageTitle);
                    }
                    syncWebviewState();
                  }
              })
              .catch(() => {});
          } else {
            commitPendingHttpError(current);
          }
        },
        reconcileLoadError = () => {
          var errorState = webviewErrorStates.get(current4) ?? webviewLoadError;
          if (
            !isDisposed &&
            (hasLoadErrorRef.current || current6()) &&
            !ref2.current &&
            errorState
          ) {
            try {
              var current = current4.getURL();
            } catch {}
            if (matchesInFlightOrigin(current)) {
              if (
                current &&
                current !== "about:blank" &&
                !current.startsWith("chrome-error://") &&
                errorState.url &&
                unwrapPenRedirectTarget(current) !== unwrapPenRedirectTarget(errorState.url)
              ) {
                clearHttpErrorTimeout();
                pendingHttpError = undefined;
                httpErrorWebviews.delete(current4);
                webviewHttpErrorUrls.delete(current4);
                hasHttpErrorRef.current = false;
                hasLoadErrorRef.current = false;
                webviewLoadError = null;
                httpErrorUrl = undefined;
                webviewErrorStates.delete(current4);
                setLoadError(null);
                inFlightOriginRef.current = toHttpOrigin(current) ?? inFlightOriginRef.current;
                updateTabInitialOrigin(current);
                lastCommittedUrl = initialUrlRef.current = current;
                syncWebviewState();
              } else {
                if (httpErrorUrl !== undefined) {
                  checkHttpErrorBodyContent(ref3.current, current || httpErrorUrl);
                }
              }
            }
          }
        },
        handleWebviewLoadEnd = () => {
          if (current6()) {
            scheduleHttpErrorCommit(ref3.current);
          }
          reconcileLoadError();
          syncWebviewState();
        },
        handleInvalidateCapture = () => {
          db();
        },
        handleWillNavigate = (src) => {
          if (src.isMainFrame !== false) {
            var url = src.url;
            if (url && current5(url, src)) {
              src = toCloudtopPenRedirectUrl(url);
              if (src !== url) {
                current4.src = src;
              }
            }
          }
        },
        handleDidRedirectNavigation = (event) => {
          if (event.isMainFrame !== false && current5(event.url, event)) {
            updateTabInitialOrigin(event.url, {
              isRedirect: true,
            });
          }
        },
        handleDidStartNavigation = (current) => {
          if (
            current.isMainFrame !== false &&
            current5(current.url, current) &&
            (updateTabInitialOrigin(current.url, {
              isRedirect: !!current.isRedirect,
            }),
            current.isInPlace || current.isSameDocument || db(),
            !(
              current.isRedirect ||
              current.isInPlace ||
              current.isSameDocument ||
              current.url?.startsWith("chrome-error://")
            ) &&
              ((ref3.current += 1),
              clearHttpErrorTimeout(),
              (pendingHttpError = undefined),
              httpErrorWebviews.delete(current4),
              (httpErrorUrl = undefined),
              (pendingPageTitle = ""),
              current.url && /^https?:\/\//i.test(current.url)))
          ) {
            if (hasLoadErrorRef.current) {
              ref2.current = true;
            }
            current = unwrapPenRedirectTarget(current.url);
            let matchesPendingNav = pendingUserNavRef.current && current === undefinedRef.current;
            pendingUserNavRef.current = false;
            if (!matchesPendingNav && isTabAgentDriven()) {
              allowHistoryRecordRef.current = false;
            }
            undefinedRef2.current = current;
            if (current !== undefinedRef.current) {
              undefinedRef.current = undefined;
            }
            setInputUrl(current);
          }
        },
        restoreUrlOnNavAbort = () => {
          ref2.current = false;
          pendingUserNavRef.current = false;
          if (isTabAgentDriven()) {
            allowHistoryRecordRef.current = false;
          }
          undefinedRef.current = undefined;
          undefinedRef2.current = undefined;
          var restoredUrl = webviewErrorStates.get(current4)?.url;
          if (!restoredUrl)
            try {
              let webviewUrl = current4.getURL();
              if (
                webviewUrl &&
                webviewUrl !== "about:blank" &&
                !webviewUrl.startsWith("chrome-error://")
              ) {
                restoredUrl = webviewUrl;
              }
            } catch {}
          if (restoredUrl) {
            setCurrentUrl(restoredUrl);
            setInputUrl(restoredUrl);
          }
        },
        handleDidNavigate = (committedUrl) => {
          if (committedUrl.isMainFrame !== false) {
            var hadLoadError = hasLoadErrorRef.current || ref2.current;
            ref2.current = false;
            var type = committedUrl.url;
            if (current5(type, committedUrl)) {
              ref3.current += 1;
              var current = ref3.current;
              clearHttpErrorTimeout();
              pendingHttpError = undefined;
              httpErrorWebviews.delete(current4);
              httpErrorUrl = undefined;
              pendingPageTitle = "";
              db();
              var isValidUrl =
                  typeof type === "string" &&
                  type.length > 0 &&
                  type !== "about:blank" &&
                  !type.startsWith("chrome-error://"),
                entryUrl = toHttpOrigin(lastCommittedUrl),
                nextOrigin = toHttpOrigin(type),
                current2 = type && isValidUrl ? webviewFaviconCache.get(current4) : undefined;
              current2 = !(
                !type ||
                !current2?.documentUrl ||
                normalizeUrlForCompare(current2.documentUrl, unwrapPenRedirectTarget) !==
                  normalizeUrlForCompare(type, unwrapPenRedirectTarget)
              );
              if (isValidUrl && nextOrigin !== entryUrl && !current2) {
                webviewFaviconCache.delete(current4);
                dataUrlRef.current = undefined;
                setFaviconDataUrl(undefined);
              }
              if (
                typeof committedUrl.httpResponseCode === "number" &&
                committedUrl.httpResponseCode >= 400
              ) {
                webviewLoadError = null;
                hasHttpErrorRef.current = true;
                pendingUserNavRef.current = false;
                if (isTabAgentDriven()) {
                  allowHistoryRecordRef.current = false;
                }
                undefinedRef3.current = undefined;
                undefinedRef.current = undefined;
                undefinedRef2.current = undefined;
                setInputUrl(undefined);
                current2 = type && isValidUrl ? type : undefined;
                current3Ref.current = current2 ? unwrapPenRedirectTarget(current2) : "";
                if (current2) {
                  webviewHttpErrorUrls.set(current4, current2);
                  lastCommittedUrl = initialUrlRef.current = current2;
                  setCurrentUrl(current2);
                  setCommittedUrl(current2);
                }
                entryUrl = createWebviewHttpError(current2, committedUrl.httpResponseCode);
                webviewErrorStates.set(current4, entryUrl);
                pendingHttpError = entryUrl;
                httpErrorWebviews.add(current4);
                httpErrorNavSeq = current;
                httpErrorUrl = current2 ?? type;
                ({ type: type } = classifyBrowserUrl(
                  unwrapPenRedirectTarget(current2 ?? currentUrlRef.current),
                  classifyCorpBrowserUrlRef.current
                ));
                ref9.current(analyticsEvents.BROWSER_LOAD_ERROR, {
                  extra: {
                    engine: "webview",
                    url_type: type,
                    error_code: String(committedUrl.httpResponseCode),
                    is_http_error: "true",
                  },
                });
                scheduleHttpErrorCommit(current);
                checkHttpErrorBodyContent(current, httpErrorUrl);
              } else {
                if (type && isValidUrl) {
                  committedUrl = unwrapPenRedirectTarget(type);
                  current = undefinedRef2.current ?? committedUrl;
                  hadLoadError = pendingUserNavRef.current || undefinedRef.current !== undefined;
                  pendingUserNavRef.current = false;
                  if (!hadLoadError && undefinedRef2.current === undefined && isTabAgentDriven()) {
                    allowHistoryRecordRef.current = false;
                  }
                  hasHttpErrorRef.current = false;
                  webviewHttpErrorUrls.delete(current4);
                  current3Ref.current = type;
                  undefinedRef3.current = current;
                  undefinedRef2.current = undefined;
                  setInputUrl(current);
                  hadLoadError = hasLoadErrorRef.current;
                  hasLoadErrorRef.current = false;
                  webviewLoadError = null;
                  webviewErrorStates.delete(current4);
                  setLoadError(null);
                  clearExplicitNavState();
                  inFlightOriginRef.current =
                    pickPreferredOrigin(toHttpOrigin(type), undefinedRef4.current) ??
                    inFlightOriginRef.current;
                  updateTabInitialOrigin(type);
                  setCurrentUrl(type);
                  setCommittedUrl(type);
                  setCurrentUrl2(type);
                  initialUrlRef.current = type;
                  if (type !== lastCommittedUrl) {
                    lastCommittedUrl = type;
                    setPageTitle("");
                  }
                  if (hadLoadError && nextOrigin && nextOrigin === entryUrl && dataUrlRef.current) {
                    setFaviconDataUrl(dataUrlRef.current);
                  }
                  type = undefinedRef.current;
                  undefinedRef.current = undefined;
                  if (shouldRecordHistory()) {
                    if (corpHost?.isAlreadyProxiedUrl(committedUrl)) {
                      entryUrl = sanitizeBrowserUrl(current, corpHost);
                      if (type === undefined && entryUrl !== undefined) {
                        recordNavigation({
                          committedUrl: entryUrl,
                          entryUrl: entryUrl,
                          typed: false,
                        });
                      }
                    } else {
                      if (type !== committedUrl) {
                        recordNavigation({
                          committedUrl: committedUrl,
                          entryUrl: sanitizeBrowserUrl(current, corpHost),
                          typed: false,
                          entryAlreadyRecorded: type !== undefined,
                        });
                      }
                    }
                  }
                  type = webviewFaviconCache.get(current4);
                  if (type?.documentUrl) {
                    if (current2) {
                      dataUrlRef.current = type.dataUrl;
                      setFaviconDataUrl(type.dataUrl);
                    }
                    updateFaviconMetadata(type.dataUrl, type.documentUrl);
                  }
                } else {
                  if (type === "about:blank" && hadLoadError) {
                    hasHttpErrorRef.current = false;
                    webviewHttpErrorUrls.delete(current4);
                    hasLoadErrorRef.current = false;
                    webviewLoadError = null;
                    webviewErrorStates.delete(current4);
                    setLoadError(null);
                    current3Ref.current = "about:blank";
                    undefinedRef3.current = "about:blank";
                    undefinedRef.current = undefined;
                    undefinedRef2.current = undefined;
                    setCurrentUrl("about:blank");
                    setCommittedUrl("about:blank");
                    setInputUrl("about:blank");
                    initialUrlRef.current = "about:blank";
                    if (lastCommittedUrl !== "about:blank") {
                      lastCommittedUrl = "about:blank";
                      setPageTitle("");
                    }
                  }
                }
              }
              syncWebviewState();
            }
          }
        },
        handleDidFailLoad = (event) => {
          if (event.isMainFrame !== false)
            if (event.errorCode === -3) {
              var type = false;
              try {
                type = current4.isLoading();
              } catch {}
              if (!type) {
                event = handleAbortedNavigation({
                  abortedExplicitNavigation: matchesInFlightOrigin(event.validatedURL),
                });
                setLoading(false);
                if (hasLoadErrorRef.current && ref2.current) {
                  restoreUrlOnNavAbort();
                } else {
                  pendingUserNavRef.current = false;
                  if (isTabAgentDriven()) {
                    allowHistoryRecordRef.current = false;
                  }
                  undefinedRef.current = undefined;
                  undefinedRef2.current = undefined;
                  if (event) {
                    restoreCommittedUrl(true);
                  } else {
                    setInputUrl(undefinedRef3.current);
                    syncWebviewState();
                  }
                }
              }
            } else if (event.errorCode === -379 && httpErrorUrl !== undefined) setLoading(false);
            else {
              ref3.current += 1;
              clearHttpErrorTimeout();
              pendingHttpError = undefined;
              httpErrorWebviews.delete(current4);
              webviewLoadError = null;
              httpErrorUrl = undefined;
              ref2.current = false;
              pendingUserNavRef.current = false;
              if (isTabAgentDriven()) {
                allowHistoryRecordRef.current = false;
              }
              undefinedRef.current = undefined;
              undefinedRef2.current = undefined;
              if ((type = resolveFailedLoadUrl(current4, event.validatedURL))) {
                setCurrentUrl(type);
              }
              hasLoadErrorRef.current = true;
              db();
              setPageTitle("");
              setFaviconDataUrl(undefined);
              syncWebviewState();
              setLoading(false);
              var webviewLoadError2 = createWebviewLoadError(
                type,
                event.errorCode,
                event.errorDescription
              );
              webviewErrorStates.set(current4, webviewLoadError2);
              setLoadError(webviewLoadError2);
              ({ type: type } = classifyBrowserUrl(
                unwrapPenRedirectTarget(type ?? currentUrlRef.current),
                classifyCorpBrowserUrlRef.current
              ));
              ref9.current(analyticsEvents.BROWSER_LOAD_ERROR, {
                extra: {
                  engine: "webview",
                  url_type: type,
                  error_code: String(event.errorCode ?? "unknown"),
                  is_http_error: "false",
                },
              });
            }
        },
        onDidNavigateInPage = (event) => {
          if (event.isMainFrame !== false) {
            ref2.current = false;
            var url = event.url;
            if (current5(url, event) && matchesInFlightOrigin(url)) {
              if (url && url !== "about:blank" && !url.startsWith("chrome-error://")) {
                clearExplicitNavState();
                inFlightOriginRef.current =
                  pickPreferredOrigin(toHttpOrigin(url), undefinedRef4.current) ??
                  inFlightOriginRef.current;
                updateTabInitialOrigin(url);
                event = current3Ref.current || initialUrlRef.current;
                initialUrlRef.current = url;
                var current =
                  !!event &&
                  normalizeUrlForCompare(event, unwrapPenRedirectTarget) ===
                    normalizeUrlForCompare(url, unwrapPenRedirectTarget);
                event = undefinedRef.current;
                var committedUrl = pendingUserNavRef.current || event !== undefined;
                pendingUserNavRef.current = false;
                undefinedRef.current = undefined;
                undefinedRef2.current = undefined;
                if (!(committedUrl || current || !isTabAgentDriven())) {
                  allowHistoryRecordRef.current = false;
                }
                if (hasHttpErrorRef.current) {
                  webviewHttpErrorUrls.set(current4, url);
                }
                current3Ref.current = url;
                committedUrl = unwrapPenRedirectTarget(url);
                if (hasHttpErrorRef.current) {
                  undefinedRef3.current = undefined;
                  setInputUrl(undefined);
                } else {
                  if (current) {
                    current = undefinedRef3.current ?? committedUrl;
                    undefinedRef3.current = current;
                    setInputUrl(current);
                  } else {
                    undefinedRef3.current = committedUrl;
                    setInputUrl(committedUrl);
                  }
                }
                setCurrentUrl(url);
                setCommittedUrl(url);
                if (!(hasLoadErrorRef.current || current6())) {
                  setCurrentUrl2(url);
                  if (!hasHttpErrorRef.current) {
                    if (
                      shouldRecordHistory() &&
                      !corpHost?.isAlreadyProxiedUrl(committedUrl) &&
                      event !== committedUrl
                    ) {
                      recordNavigation({
                        committedUrl: committedUrl,
                        typed: false,
                      });
                    }
                    event = webviewFaviconCache.get(current4);
                    if (
                      event?.documentUrl &&
                      normalizeUrlForCompare(event.documentUrl, unwrapPenRedirectTarget) ===
                        normalizeUrlForCompare(url, unwrapPenRedirectTarget)
                    ) {
                      updateFaviconMetadata(event.dataUrl, event.documentUrl);
                    }
                  }
                }
                event = webviewErrorStates.get(current4);
                if (hasLoadErrorRef.current && event) {
                  url = {
                    ...event,
                    url: url,
                    hostname: tryGetUrlHostname(url) ?? event.hostname,
                  };
                  webviewErrorStates.set(current4, url);
                  if (webviewLoadError !== null) {
                    webviewLoadError = url;
                  }
                  setLoadError(url);
                }
              }
              syncWebviewState();
            }
          }
        },
        onPageTitleUpdated = (event) => {
          if (undefinedRef.current === undefined) {
            event = event.title;
            if (typeof event === "string" && event) {
              pendingPageTitle = event;
            }
            if (!(
              hasLoadErrorRef.current ||
              current6() ||
              !event ||
              isTitleMatchingUrl(event, current3Ref.current, unwrapPenRedirectTarget)
            )) {
              setPageTitle(event);
              updateTitleMetadata(event);
            }
          }
        },
        onDidStartLoading = () => {
          setLoading(true);
        },
        onDidStopLoading = () => {
          setLoading(false);
          if (!(
            (!hasLoadErrorRef.current && !current6()) ||
            ref2.current ||
            httpErrorUrl === undefined
          )) {
            checkHttpErrorBodyContent(ref3.current, httpErrorUrl);
          }
          if (hasLoadErrorRef.current && ref2.current) {
            let isStillLoading = false;
            try {
              isStillLoading = current4.isLoading();
            } catch {}
            if (!isStillLoading) {
              restoreUrlOnNavAbort();
            }
          }
          syncWebviewState();
        },
        onContextMenu = (event) => {
          ref7.current(current4, event.params ?? {});
        },
        onNewWindow = (event) => {
          var url = event.url;
          if (url && /^https?:\/\//i.test(url)) {
            onOpenNewTabRef.current(url, event);
          }
        };
      current4.addEventListener("will-navigate", handleWillNavigate);
      current4.addEventListener("did-redirect-navigation", handleDidRedirectNavigation);
      current4.addEventListener("did-start-navigation", handleDidStartNavigation);
      current4.addEventListener("dom-ready", handleWebviewLoadEnd);
      current4.addEventListener("render-process-gone", handleInvalidateCapture);
      current4.addEventListener("did-navigate", handleDidNavigate);
      current4.addEventListener("did-fail-load", handleDidFailLoad);
      current4.addEventListener("did-navigate-in-page", onDidNavigateInPage);
      current4.addEventListener("page-title-updated", onPageTitleUpdated);
      current4.addEventListener("did-start-loading", onDidStartLoading);
      current4.addEventListener("did-stop-loading", onDidStopLoading);
      current4.addEventListener("context-menu", onContextMenu);
      if (useWcvBrowser && !onWebviewOpenNewTab) {
        current4.addEventListener("new-window", onNewWindow);
      }
      syncWebviewState(visibility);
      reconcileLoadError();
      var timeoutId = hasLoadErrorRef.current ? setTimeout(reconcileLoadError, 50) : undefined;
      return () => {
        isDisposed = true;
        current5Ref.current();
        clearHttpErrorTimeout();
        httpErrorWebviews.delete(current4);
        if (timeoutId !== undefined) {
          clearTimeout(timeoutId);
        }
        ref4.current = () => false;
        current4.removeEventListener("will-navigate", handleWillNavigate);
        current4.removeEventListener("did-redirect-navigation", handleDidRedirectNavigation);
        current4.removeEventListener("did-start-navigation", handleDidStartNavigation);
        current4.removeEventListener("dom-ready", handleWebviewLoadEnd);
        current4.removeEventListener("render-process-gone", handleInvalidateCapture);
        current4.removeEventListener("did-navigate", handleDidNavigate);
        current4.removeEventListener("did-fail-load", handleDidFailLoad);
        current4.removeEventListener("did-navigate-in-page", onDidNavigateInPage);
        current4.removeEventListener("page-title-updated", onPageTitleUpdated);
        current4.removeEventListener("did-start-loading", onDidStartLoading);
        current4.removeEventListener("did-stop-loading", onDidStopLoading);
        current4.removeEventListener("context-menu", onContextMenu);
        if (useWcvBrowser && !onWebviewOpenNewTab) {
          current4.removeEventListener("new-window", onNewWindow);
        }
        current4.style.visibility = "visible";
        if (current4.parentElement) {
          current4.parentElement.style.visibility = "visible";
        }
        activeWebviewRef.current = null;
        db();
        setWebview(null);
        setOverlayHost(null);
        if (!useWcvBrowser) {
          webviewPool.hide(key);
        }
      };
    }, [
      clearExplicitNavState,
      corpHost,
      db,
      current,
      isGoogleInternal,
      isTabAgentDriven,
      key,
      onWebviewOpenNewTab,
      partition,
      updateFaviconMetadata,
      recordNavigation,
      updateTitleMetadata,
      restoreCommittedUrl,
      rollbackExplicitNavOrigin,
      shouldRecordHistory,
      store,
      syncExplicitNavState,
      toCloudtopPenRedirectUrl,
      unwrapPenRedirectTarget,
      useWcvBrowser,
      wcvBridge,
    ]);
    React.useEffect(() => {
      if (onWebviewOpenNewTab) {
        var disposed = false,
          unsubscribe = onWebviewOpenNewTab((url, webContentsId) => {
            if (
              !disposed &&
              url &&
              /^https?:\/\//i.test(url) &&
              !(current4Ref.current && uxEnabledRef.current && current())
            ) {
              var pooledWebview = getWebviewPool().get(key);
              if (pooledWebview && typeof pooledWebview.getWebContentsId === "function") {
                try {
                  if (pooledWebview.getWebContentsId() !== webContentsId) return;
                } catch {
                  return;
                }
                onOpenNewTabRef.current(url);
              }
            }
          });
        return () => {
          disposed = true;
          unsubscribe();
        };
      }
    }, [current, key, onWebviewOpenNewTab]);
    React.useEffect(() => {
      if (onWebviewFaviconUpdated) {
        ensureFaviconUpdateListener(onWebviewFaviconUpdated, corpHost?.unwrapPenRedirectTarget);
        var pooledWebview = getWebviewPool().get(key);
        if (pooledWebview) {
          webviewFaviconCallbacks.set(pooledWebview, (current, documentUrl) => {
            if (hasLoadErrorRef.current || ref4.current()) {
              if (!hasLoadErrorRef.current && current) {
                dataUrlRef.current = current;
              }
            } else {
              dataUrlRef.current = current;
              setFaviconDataUrl(current);
              updateFaviconMetadata(current, documentUrl);
            }
          });
          return () => {
            webviewFaviconCallbacks.delete(pooledWebview);
          };
        }
      }
    }, [corpHost, key, onWebviewFaviconUpdated, partition, updateFaviconMetadata]);
    React.useEffect(() => {
      if (webview) {
        var visibility = loadError ? "hidden" : "visible";
        webview.style.visibility = visibility;
        if (webview.parentElement) {
          webview.parentElement.style.visibility = visibility;
        }
      }
    }, [webview, loadError]);
    React.useEffect(() => {
      if (webview) {
        var webviewUrl;
        try {
          if (typeof webview.getURL === "function") {
            webviewUrl = webview.getURL();
          }
        } catch {}
        webviewUrl =
          webviewUrl && webviewUrl !== "about:blank" && !webviewUrl.startsWith("chrome-error://")
            ? webviewUrl
            : webview.src;
        var src = unwrapPenRedirectTarget(current2),
          normalizedWebviewUrl = webviewUrl ? unwrapPenRedirectTarget(webviewUrl) : undefined;
        if (normalizedWebviewUrl && isSamePageFragmentUrl(src, normalizedWebviewUrl)) {
          src = toCloudtopPenRedirectUrl(src);
          if (webviewUrl !== src) {
            webview.src = src;
          }
        }
      }
    }, [webview, current2, toCloudtopPenRedirectUrl, unwrapPenRedirectTarget]);
    var context = React.useContext(FindContext),
      findAdapter = React.useMemo(
        () => (webview ? createWebviewFindAdapter(webview) : null),
        [webview]
      ),
      getSelectedTextRef = React.useRef(() => null),
      ref = React.useRef(null),
      onSelectionChord = React.useCallback(
        (chord) => {
          if (chord === "find") {
            if (findAdapter && context && !isAgentControlling) {
              webview?.focusHost?.();
              openOrFocusFindBar(context, getSelectedTextRef.current());
            }
          } else {
            if (chord === "comment") {
              ref.current?.startComment();
            } else {
              ref.current?.quoteSelection();
            }
          }
        },
        [context, isAgentControlling, findAdapter, webview]
      ),
      onForceContextMenu = React.useCallback(
        (params) => {
          if (webview) {
            ref7.current(webview, params);
          }
        },
        [webview]
      ),
      canInspect = !(
        !(enableElementScreenshot && webview && panelScope && isHttpUrl(committedUrl)) ||
        loading ||
        loadError ||
        isAgentControlled ||
        isPaymentHostUrl(committedUrl) ||
        isProtectedOrPrivateUrl(committedUrl) ||
        isGoogleAuthUrl(committedUrl) ||
        isCaaAccessDeniedUrl(committedUrl)
      ),
      onElementPicked = React.useCallback((pickedElement) => {
        ref.current?.startComment(pickedElement);
      }, []),
      onActivateDraft = React.useCallback(() => {
        ref.current?.reopenDraft();
      }, []),
      {
        commentPageUrl: commentPageUrl,
        selection: selection,
        getLatestSelection: getLatestSelection,
        isUnreachableFrameFocused: isUnreachableFrameFocused,
        clearSelection: clearSelection,
        anchorRects: anchorRects,
        pendingComments: pendingComments,
        activeCommentTarget: activeCommentTarget,
        submitComment: submitComment,
        editComment: editComment,
        removeComment: removeComment,
        handleActiveCommentTargetFocused: handleActiveCommentTargetFocused,
        handleActiveCommentTargetDismissed: handleActiveCommentTargetDismissed,
        handleActivateComment: handleActivateComment,
        setDraftAnchor: setDraftAnchor,
        scrollToCommentAnchor: scrollToCommentAnchor,
        isInspectMode: isInspectMode,
        toggleInspectMode: toggleInspectMode,
        exitInspectMode: exitInspectMode,
      } = useWebviewComments({
        webview: webview,
        panelScope: panelScope,
        tabId: tabId,
        committedUrl: committedUrl,
        pageTitle: pageTitle,
        faviconDataUrl: faviconDataUrl,
        onSelectionChord: onSelectionChord,
        onOpenNewTab: onOpenNewTab,
        onForceContextMenu: onForceContextMenu,
        canInspect: canInspect,
        enableElementScreenshot: enableElementScreenshot,
        onElementPicked: onElementPicked,
        onActivateDraft: onActivateDraft,
        enableFindChord: findAdapter !== null,
      }),
      getSelectedText = React.useCallback(() => {
        var text = (getLatestSelection ? getLatestSelection() : selection)?.text;
        return text ? text.slice(0, 1e3) : null;
      }, [getLatestSelection, selection]);
    React.useLayoutEffect(() => {
      getSelectedTextRef.current = getSelectedText;
    }, [getSelectedText]);
    var refocusPage = React.useCallback(() => {
      if (webview && (webview.ownerDocument ?? document).hasFocus()) {
        if (isWcvProxyWebview(webview)) {
          invokeOptionalMethod(wcvBridge, "elevate", key, "find-closed", true);
        } else {
          webview.focus();
        }
      }
    }, [key, wcvBridge, webview]);
    useWebviewFindInPage(findAdapter, {
      webview: webview,
      getSelectedText: getSelectedText,
      isAgentControlling: isAgentControlling,
      refocusPage: refocusPage,
    });
    var isCommentingDisabled =
        !!loadError ||
        !commentPageUrl ||
        commentPageUrl === "about:blank" ||
        isPaymentHostUrl(committedUrl) ||
        isPaymentHostUrl(commentPageUrl) ||
        isProtectedOrPrivateUrl(commentPageUrl) ||
        isGoogleAuthUrl(commentPageUrl) ||
        isCaaAccessDeniedUrl(commentPageUrl),
      handleToggleInspectMode = React.useCallback(() => {
        if (!isInspectMode) {
          ref.current?.dismissTransientOverlays();
        }
        toggleInspectMode();
      }, [isInspectMode, toggleInspectMode]),
      [hasParkedDraft, handleParkedDraftChange] = React.useState(false),
      handleRequestHostFocus = React.useCallback(() => {
        webview?.focusHost?.();
      }, [webview]),
      parkedDraft = React.useMemo(
        () =>
          hasParkedDraft
            ? {
                onReopen: () => {
                  scrollToCommentAnchor("__agy_draft_comment__");
                  ref.current?.reopenDraft();
                },
                onDiscard: () => {
                  ref.current?.discardDraft();
                },
              }
            : undefined,
        [hasParkedDraft, scrollToCommentAnchor]
      ),
      syncBrowserPaneInputs = useSyncBrowserPaneInputs(paneId, inputs, {
        currentUrl: currentUrl,
        entryUrl: inputUrl,
        pageTitle: pageTitle,
        faviconDataUrl: faviconDataUrl ?? "",
      }),
      updateTabInitialOrigin = React.useCallback(
        (current, options) => {
          clearExplicitNavState(!options?.preserveOpenerOrigin);
          if (!options?.preserveOpenerOrigin) {
            undefinedRef4.current = undefined;
          }
          current = pickPreferredOrigin(current, undefinedRef4.current);
          currentRef2.current = current;
          var currentInputs = inputsRef.current;
          options = currentInputs.scopeId ?? scopeIdRef.current;
          currentInputs = currentInputs.agentTabId ?? tabIdRef.current;
          var agentManager = activeBrowserAgentManager;
          agentManager?.setTabInitialOrigin?.(options, currentInputs, current);
          ctrlOriginRef.current = agentManager?.getTabInitialOrigin?.(options, currentInputs);
          hasLocalOriginOverrideRef.current = true;
        },
        [clearExplicitNavState]
      ),
      handleNavigate = React.useCallback(
        (urlOrQuery) => {
          var entryUrl = resolveUrlOrSearchQuery(urlOrQuery ?? "", {
            isKnownShortlinkHost: corpHost?.isKnownShortlinkHost,
            isTypedHost: isTypedHost,
          });
          if (entryUrl) {
            updateTabInitialOrigin(toHttpOrigin(entryUrl));
            db();
            exitInspectMode();
            ref3.current += 1;
            var originChanged = toHttpOrigin(entryUrl) !== toHttpOrigin(initialUrlRef.current),
              pool = getWebviewPool();
            urlOrQuery = pool.get(key);
            if (originChanged) {
              if (urlOrQuery) {
                webviewFaviconCache.delete(urlOrQuery);
              }
              dataUrlRef.current = undefined;
              setFaviconDataUrl(undefined);
            }
            if (hasLoadErrorRef.current) {
              ref2.current = true;
            }
            allowHistoryRecordRef.current = true;
            pendingUserNavRef.current = true;
            undefinedRef2.current = entryUrl;
            undefinedRef.current = entryUrl;
            setCurrentUrl(entryUrl);
            setInputUrl(entryUrl);
            if (!corpHost?.isAlreadyProxiedUrl(unwrapPenRedirectTarget(entryUrl))) {
              recordNavigation({
                committedUrl: entryUrl,
                entryUrl: entryUrl,
                typed: true,
              });
            }
            syncBrowserPaneInputs?.({
              currentUrl: entryUrl,
              entryUrl: entryUrl,
              pageTitle: pageTitle,
              faviconDataUrl: originChanged ? "" : (faviconDataUrl ?? ""),
              clearOpenerOrigin: true,
            });
            entryUrl = toCloudtopPenRedirectUrl(entryUrl);
            pool =
              urlOrQuery ??
              pool.acquire(key, {
                initialUrl: entryUrl,
                partition: partition,
                allowPopups: !!onWebviewOpenNewTab,
                useWcvBrowser: useWcvBrowser,
                wcvBridge: wcvBridge,
                webmcpEnabled: webmcpEnabled,
              });
            if (urlOrQuery) {
              navigateWebviewToUrl(urlOrQuery, entryUrl, unwrapPenRedirectTarget);
            } else {
              pool.src = entryUrl;
            }
          }
        },
        [
          corpHost,
          exitInspectMode,
          faviconDataUrl,
          db,
          isTypedHost,
          key,
          onWebviewOpenNewTab,
          pageTitle,
          partition,
          recordNavigation,
          updateTabInitialOrigin,
          syncBrowserPaneInputs,
          toCloudtopPenRedirectUrl,
          unwrapPenRedirectTarget,
          useWcvBrowser,
          wcvBridge,
          webmcpEnabled,
        ]
      ),
      handleReload = React.useCallback(() => {
        var preferCurrentUrl =
            ref2.current || !(!loadError?.url || !currentUrl || currentUrl === loadError.url),
          targetUrl = loadError
            ? (preferCurrentUrl ? currentUrl || loadError.url : loadError.url || currentUrl)?.trim()
            : undefined;
        try {
          let pooledWebview = getWebviewPool().get(key);
          if (pooledWebview) {
            if (targetUrl) {
              let webviewTargetUrl = toCloudtopPenRedirectUrl(targetUrl),
                currentWebviewUrl = pooledWebview.getURL();
              if (
                currentWebviewUrl !== webviewTargetUrl &&
                unwrapPenRedirectTarget(currentWebviewUrl) !== unwrapPenRedirectTarget(targetUrl)
              ) {
                db();
                exitInspectMode();
                ref3.current += 1;
                ref2.current = true;
                setCurrentUrl(targetUrl);
                if (preferCurrentUrl) {
                  setInputUrl(targetUrl);
                }
                navigateWebviewToUrl(pooledWebview, webviewTargetUrl, unwrapPenRedirectTarget);
                return;
              }
            }
            ref3.current += 1;
            if (hasLoadErrorRef.current) {
              ref2.current = true;
            }
            pooledWebview.reload();
            db();
            exitInspectMode();
          }
        } catch {}
      }, [
        currentUrl,
        exitInspectMode,
        db,
        key,
        loadError,
        toCloudtopPenRedirectUrl,
        unwrapPenRedirectTarget,
      ]),
      handleBack = React.useCallback(() => {
        try {
          let pooledWebview = getWebviewPool().get(key);
          if (
            pooledWebview &&
            (typeof pooledWebview.canGoBack !== "function" || pooledWebview.canGoBack())
          ) {
            pendingUserNavRef.current = false;
            undefinedRef.current = undefined;
            undefinedRef2.current = undefined;
            setInputUrl(undefinedRef3.current);
            updateTabInitialOrigin(undefined, {
              preserveOpenerOrigin: true,
            });
            pooledWebview.goBack();
            db();
            exitInspectMode();
          }
        } catch {}
      }, [exitInspectMode, db, key, updateTabInitialOrigin]),
      handleForward = React.useCallback(() => {
        try {
          let pooledWebview = getWebviewPool().get(key);
          if (
            pooledWebview &&
            (typeof pooledWebview.canGoForward !== "function" || pooledWebview.canGoForward())
          ) {
            pendingUserNavRef.current = false;
            undefinedRef.current = undefined;
            undefinedRef2.current = undefined;
            setInputUrl(undefinedRef3.current);
            updateTabInitialOrigin(undefined, {
              preserveOpenerOrigin: true,
            });
            pooledWebview.goForward();
            db();
            exitInspectMode();
          }
        } catch {}
      }, [exitInspectMode, db, key, updateTabInitialOrigin]),
      openExternalUrl = React.useCallback(
        (url) => {
          if (
            (url = url.trim()) &&
            /^https?:\/\//i.test(url) &&
            ((url = sanitizeUrl(unwrapCaaContinueUrl(url))),
            url.toString() !== "about:invalid#zClosurez")
          ) {
            var openExternal =
              featureManager.get("electronNativeFeature")?.openExternal ??
              window.electronNative?.openExternal;
            if (openExternal) {
              openExternal(url.toString());
            } else {
              windowOpen(window, url, "_blank", "noopener");
            }
          }
        },
        [featureManager]
      ),
      handleOpenExternal = React.useCallback(() => {
        openExternalUrl(loadError?.url || currentUrl);
      }, [currentUrl, loadError?.url, openExternalUrl]),
      getAgentStatus = React.useCallback(() => {
        var scopeId = inputsRef.current.scopeId ?? scopeIdRef.current,
          agentTabId = inputsRef.current.agentTabId ?? tabIdRef.current;
        return {
          isManagedByAgent: current(),
          pausedByUser: !!(
            current4Ref.current &&
            agentTabId &&
            activeBrowserAgentManager?.getTabStatus?.(scopeId, agentTabId)?.pausedByUser
          ),
        };
      }, [current]),
      [, forceUpdate] = React.useState(0),
      { isManagedByAgent: isManagedByAgent, pausedByUser: pausedByUser } = getAgentStatus(),
      agentStatusRef = React.useRef({
        isManagedByAgent: isManagedByAgent,
        pausedByUser: pausedByUser,
      });
    agentStatusRef.current = {
      isManagedByAgent: isManagedByAgent,
      pausedByUser: pausedByUser,
    };
    React.useEffect(() => {
      if (current4) {
        var syncAgentStatus = () => {
          var nextStatus = getAgentStatus(),
            prevStatus = agentStatusRef.current;
          if (!(
            prevStatus.isManagedByAgent === nextStatus.isManagedByAgent &&
            prevStatus.pausedByUser === nextStatus.pausedByUser
          )) {
            forceUpdate((tick) => tick + 1);
          }
        };
        syncAgentStatus();
        return subscribeBrowserAgentManager(syncAgentStatus);
      }
    }, [current4, getAgentStatus, forceUpdate]);
    var clearWebviewSiteData = electronNativeFeature?.clearWebviewSiteData,
      allowWebviewCertificate = electronNativeFeature?.allowWebviewCertificate,
      handleClearSiteData = React.useMemo(() => {
        if (clearWebviewSiteData && webview)
          return async (yb) => {
            if (webview.isWebContentsReady?.() === false) {
              await waitForWebContentsReady(webview);
            }
            let webContentsId;
            try {
              webContentsId = webview.getWebContentsId?.();
            } catch {
              return false;
            }
            return typeof webContentsId !== "number" || webContentsId <= 0
              ? false
              : clearWebviewSiteData(webContentsId, yb).then(
                  (result) => result,
                  () => false
                );
          };
      }, [clearWebviewSiteData, webview]),
      handleBackToSafety = React.useCallback(() => {
        try {
          let pooledWebview = getWebviewPool().get(key);
          if (
            pooledWebview &&
            typeof pooledWebview.canGoBack === "function" &&
            pooledWebview.canGoBack()
          ) {
            handleBack();
          } else {
            hasHttpErrorRef.current = false;
            hasLoadErrorRef.current = false;
            ref2.current = false;
            if (pooledWebview) {
              webviewHttpErrorUrls.delete(pooledWebview);
              webviewErrorStates.delete(pooledWebview);
              navigateWebviewToUrl(pooledWebview, "about:blank", unwrapPenRedirectTarget);
            }
            setLoadError(null);
            setCurrentUrl("about:blank");
            setCommittedUrl("about:blank");
            setInputUrl("about:blank");
          }
        } catch {}
      }, [handleBack, key, unwrapPenRedirectTarget]),
      isUserInControl = !isManagedByAgent || pausedByUser,
      showCertInterstitial = !!(
        loadError &&
        isUserInControl &&
        isCertificateErrorCode(loadError.code)
      ),
      canProceedUnsafe = !!(
        allowWebviewCertificate &&
        isUserInControl &&
        loadError?.url &&
        /^https:\/\//i.test(loadError.url) &&
        isAllowableCertificateError(loadError.code)
      ),
      handleProceedUnsafe = React.useMemo(() => {
        if (canProceedUnsafe && allowWebviewCertificate && loadError?.url && webview) {
          var url = loadError.url;
          return async () => {
            if (webview.isWebContentsReady?.() === false) {
              await waitForWebContentsReady(webview);
            }
            let webContentsId;
            try {
              webContentsId = webview.getWebContentsId?.();
            } catch {
              return;
            }
            if (!(typeof webContentsId !== "number" || webContentsId <= 0)) {
              if (
                (await allowWebviewCertificate(webContentsId, url).then(
                  (result) => result,
                  () => false
                )) &&
                activeWebviewRef.current === webview &&
                hasLoadErrorRef.current &&
                webviewErrorStates.get(webview)?.url === url &&
                currentUrlRef.current === url
              ) {
                handleReload();
              }
            }
          };
        }
      }, [allowWebviewCertificate, canProceedUnsafe, loadError?.url, handleReload, webview]),
      handleClick = React.useCallback(() => {
        ref9.current(analyticsEvents.BROWSER_ERROR_RETRY_CLICK, {
          extra: {
            engine: "webview",
          },
        });
        handleReload();
      }, [handleReload]);
    React.useEffect(() => {
      if (webview) {
        if (isCaaAccessDenied) {
          if (!caaBannerLoggedWebviews.has(webview)) {
            caaBannerLoggedWebviews.add(webview);
            ref9.current(analyticsEvents.BROWSER_CAA_BANNER_SHOWN, {
              extra: {
                engine: "webview",
              },
            });
          }
        } else {
          caaBannerLoggedWebviews.delete(webview);
        }
      }
    }, [isCaaAccessDenied, webview]);
    var handleOpenExternal2 = React.useCallback(() => {
      ref9.current(analyticsEvents.BROWSER_CAA_REMEDIATE_CLICK, {
        extra: {
          engine: "webview",
        },
      });
      handleOpenExternal();
    }, [handleOpenExternal]);
    ref7.current = (targetWebview, params) => {
      if (getIsAgentControlling()) current5();
      else {
        exitInspectMode();
        var logMenuAction = (action) => {
            ref9.current(analyticsEvents.BROWSER_CONTEXT_MENU_ACTION, {
              extra: {
                action: action,
              },
            });
          },
          menuItems = [],
          linkUrl = params.linkURL?.trim() ?? "";
        if (linkUrl && /^https?:\/\//i.test(linkUrl)) {
          menuItems.push([
            {
              id: "open-link-in-new-tab",
              label: "Open Link in New Tab",
              testId: "webview-context-menu-open-link-new-tab",
              onClick: () => {
                logMenuAction("open_new_tab");
                onOpenNewTab(linkUrl);
              },
            },
            {
              id: "open-link-in-external-browser",
              label: "Open Link in External Browser",
              testId: "webview-context-menu-open-link-external",
              onClick: () => {
                logMenuAction("open_external");
                openExternalUrl(linkUrl);
              },
            },
            {
              id: "copy-link-address",
              label: "Copy Link Address",
              testId: "webview-context-menu-copy-link",
              onClick: () => {
                logMenuAction("copy");
                copyTextToClipboard(linkUrl);
              },
            },
          ]);
        }
        var srcUrl = params.srcURL?.trim() ?? "";
        if (params.mediaType === "image" && srcUrl) {
          var onClick = [];
          if (/^https?:\/\//i.test(srcUrl)) {
            onClick.push({
              id: "open-image-in-new-tab",
              label: "Open Image in New Tab",
              testId: "webview-context-menu-open-image-new-tab",
              onClick: () => {
                logMenuAction("open_new_tab");
                openUrlInBrowserPane(srcUrl);
              },
            });
          }
          onClick.push({
            id: "copy-image-address",
            label: "Copy Image Address",
            testId: "webview-context-menu-copy-image",
            onClick: () => {
              logMenuAction("copy");
              copyTextToClipboard(srcUrl);
            },
          });
          menuItems.push(onClick);
        }
        var latestSelection = getLatestSelection ? getLatestSelection() : selection,
          selectionText = (params.selectionText ?? latestSelection?.text ?? "").trim(),
          hasSelection = !!selectionText;
        onClick = () => {
          logMenuAction("copy");
          try {
            if (typeof targetWebview.copy === "function") {
              targetWebview.copy();
            } else {
              if (selectionText) {
                copyTextToClipboard(selectionText);
              }
            }
          } catch {}
        };
        var isFrameCommentable =
          !(isUnreachableFrameFocused?.() ?? false) &&
          isFrameUrlCommentable(params.frameURL, committedUrl);
        if (params.isEditable)
          menuItems.push([
            {
              id: "cut",
              label: "Cut",
              testId: "webview-context-menu-cut",
              accelerator: "CmdOrCtrl+X",
              disabled: !(params.editFlags?.canCut ?? hasSelection),
              onClick: () => {
                try {
                  if (typeof targetWebview.cut === "function") {
                    targetWebview.cut();
                  } else {
                    if (selectionText) {
                      copyTextToClipboard(selectionText);
                    }
                  }
                } catch {}
              },
            },
            {
              id: "copy",
              label: "Copy",
              testId: "webview-context-menu-copy",
              accelerator: "CmdOrCtrl+C",
              disabled: !(params.editFlags?.canCopy ?? hasSelection),
              onClick: onClick,
            },
            {
              id: "paste",
              label: "Paste",
              testId: "webview-context-menu-paste",
              accelerator: "CmdOrCtrl+V",
              disabled: !(params.editFlags?.canPaste ?? true),
              onClick: () => {
                logMenuAction("paste");
                try {
                  targetWebview.paste?.();
                } catch {}
              },
            },
            {
              id: "select-all",
              label: "Select All",
              testId: "webview-context-menu-select-all",
              accelerator: "CmdOrCtrl+A",
              disabled: !(params.editFlags?.canSelectAll ?? true),
              onClick: () => {
                try {
                  targetWebview.selectAll?.();
                } catch {}
              },
            },
          ]);
        else if (hasSelection) {
          let normalizedMenuSelection =
            params.selectionText !== undefined
              ? stripWhitespaceAndZeroWidth(params.selectionText)
              : undefined;
          hasSelection = (candidateText) => {
            var normalizedCandidate = stripWhitespaceAndZeroWidth(candidateText);
            return (
              normalizedCandidate.length > 0 &&
              (normalizedMenuSelection === undefined ||
                normalizedMenuSelection === normalizedCandidate ||
                (candidateText.length >= 8192 &&
                  normalizedMenuSelection.startsWith(normalizedCandidate)) ||
                ((params.selectionText?.length ?? 0) >= 4e3 &&
                  normalizedMenuSelection.length > 0 &&
                  normalizedCandidate.startsWith(normalizedMenuSelection)))
            );
          };
          if (
            isFrameCommentable &&
            !isCommentingDisabled &&
            latestSelection !== null &&
            stripWhitespaceAndZeroWidth(latestSelection.text).length > 0 &&
            (hasSelection(latestSelection.text) ||
              (latestSelection.rawSelectionText !== undefined &&
                hasSelection(latestSelection.rawSelectionText)))
          ) {
            isFrameCommentable = [
              {
                id: "comment",
                label: "Comment",
                testId: "webview-context-menu-comment",
                accelerator: featureManager.keybindings.getAccelerator("artifactStartComment"),
                onClick: () => {
                  logMenuAction("comment");
                  ref.current?.startComment(latestSelection);
                },
              },
            ];
            if (!isNoop) {
              isFrameCommentable.push({
                id: "quote",
                label: "Quote",
                testId: "webview-context-menu-quote",
                accelerator: featureManager.keybindings.getAccelerator("insertMentionSelection"),
                onClick: () => {
                  logMenuAction("quote");
                  logClickEvent(analyticsEvents.SELECTION_MENTION_INSERT, "browser_context_menu");
                  ref.current?.quoteSelection(latestSelection);
                },
              });
            }
            menuItems.unshift(isFrameCommentable);
          }
          menuItems.push([
            {
              id: "copy",
              label: "Copy",
              testId: "webview-context-menu-copy",
              accelerator: "CmdOrCtrl+C",
              onClick: onClick,
            },
          ]);
        }
        onClick = canGoBack;
        isFrameCommentable = canGoForward;
        try {
          if (typeof targetWebview.canGoBack === "function") {
            onClick = targetWebview.canGoBack();
          }
          if (typeof targetWebview.canGoForward === "function") {
            isFrameCommentable = targetWebview.canGoForward();
          }
        } catch {}
        menuItems.push([
          {
            id: "back",
            label: "Back",
            testId: "webview-context-menu-back",
            disabled: !onClick,
            onClick: () => {
              logMenuAction("back");
              handleBack();
            },
          },
          {
            id: "forward",
            label: "Forward",
            testId: "webview-context-menu-forward",
            disabled: !isFrameCommentable,
            onClick: () => {
              logMenuAction("forward");
              handleForward();
            },
          },
          {
            id: "reload",
            label: "Reload",
            testId: "webview-context-menu-reload",
            onClick: () => {
              logMenuAction("reload");
              handleReload();
            },
          },
        ]);
        menuItems.push([
          {
            id: "open-in-external-browser",
            label: "Open in External Browser",
            testId: "webview-context-menu-open-external",
            disabled: !currentUrl,
            onClick: () => {
              logMenuAction("open_external");
              handleOpenExternal();
            },
          },
        ]);
        menuItems = menuItems.flatMap((item, index) =>
          index === 0
            ? item
            : [
                {
                  type: "separator",
                },
                ...item,
              ]
        );
        if ((onClick = getNativeContextMenuHandler())) {
          var menuToken = ++contextMenuSeqRef.current;
          contextMenuOpenRef.current = true;
          onClick(menuItems, () => {
            if (contextMenuSeqRef.current === menuToken) {
              contextMenuOpenRef.current = false;
            }
          });
        }
      }
    };
    return (
      <div
        className="flex flex-col h-full w-full browser-hole-ancestor"
        data-testid="builtin-browser-pane"
      >
        <div
          className="relative flex items-center px-2 py-1 border-b border-border shrink-0"
          style={{
            height: 40,
          }}
        >
          <BuiltinBrowserToolbar
            securityState={securityState}
            reserveLeadingSlot={!!subscribeWebviewSecurityState}
            currentUrl={currentUrl}
            loading={loading}
            canGoBack={canGoBack}
            canGoForward={canGoForward}
            onNavigate={handleNavigate}
            onBack={handleBack}
            onForward={handleForward}
            onReload={handleReload}
            onOpenExternal={handleOpenExternal}
            onClearSiteData={handleClearSiteData}
            onCaptureScreenshot={onCaptureScreenshot}
            canCaptureScreenshot={canCaptureScreenshot}
            onToggleInspectMode={enableElementScreenshot ? handleToggleInspectMode : undefined}
            isInspectMode={isInspectMode}
            canInspectElement={canInspect}
            historyEntries={entries}
            isKnownShortlinkHost={corpHost?.isKnownShortlinkHost}
            isTypedHost={isTypedHost}
            onDeleteHistoryEntry={deleteEntry}
            parkedDraft={parkedDraft}
          />
          <BuiltinBrowserLoadingBar loading={loading} />
        </div>
        {isCaaAccessDenied && <BuiltinBrowserCaaBanner onOpenExternal={handleOpenExternal2} />}
        <div className="flex-1 min-h-0 relative">
          <div
            ref={anchorRef}
            className="w-full h-full"
            data-testid="builtin-browser-placeholder"
          />
          {showCertInterstitial && loadError && (
            <BrowserCertInterstitial
              url={loadError.url}
              errorCode={loadError.code}
              onBackToSafety={handleBackToSafety}
              onProceedUnsafe={handleProceedUnsafe}
            />
          )}
          {loadError && !showCertInterstitial && (
            <div
              data-testid="browser-error-overlay"
              className="absolute inset-0 flex flex-col items-center justify-center px-8 py-12 bg-background text-foreground select-text overflow-y-auto"
            >
              <div className="max-w-[460px] w-full text-left flex flex-col items-start">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 48 48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-12 h-12 text-muted-foreground mb-5 shrink-0"
                >
                  <path d="M10 6h18l10 10v26a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
                  <path d="M28 6v10h10" />
                  <path d="M18 24h.01" strokeWidth="3" />
                  <path d="M30 24h.01" strokeWidth="3" />
                  <path d="M18 34c2-2.5 10-2.5 12 0" />
                </svg>
                <h1 className="text-2xl font-medium tracking-tight text-foreground mb-2">
                  {loadError.title}
                </h1>
                <p className="text-muted-foreground leading-relaxed mb-3">
                  {loadError.description}
                </p>
                {loadError.url && (
                  <div className="text-sm text-muted-foreground break-all mb-2">
                    {loadError.url}
                  </div>
                )}
                {loadError.code && (
                  <div className="text-sm font-mono text-muted-foreground tracking-wider uppercase mb-6">
                    {loadError.code}
                  </div>
                )}
                <div className="flex items-center gap-3 pt-1">
                  <button
                    type="button"
                    data-testid="browser-error-retry-button"
                    onClick={handleClick}
                    className="px-4 py-1.5 rounded-full text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
                  >
                    Reload
                  </button>
                  <button
                    type="button"
                    data-testid="browser-error-open-external-button"
                    onClick={handleOpenExternal}
                    className="px-4 py-1.5 rounded-full text-sm font-medium border border-border text-foreground hover:bg-muted transition-colors"
                  >
                    Open in External Browser
                  </button>
                </div>
              </div>
            </div>
          )}
          <WebviewPromptOverlay
            tabKey={key}
            webview={webview}
            anchorRef={anchorRef}
            pageUrl={committedUrl && committedUrl !== "about:blank" ? committedUrl : currentUrl}
            useWcvBrowser={useWcvBrowser}
            isAgentControlled={isAgentControlled}
          />
          <WebviewDeviceChooser
            tabKey={key}
            webview={webview}
            anchorRef={anchorRef}
            pageUrl={committedUrl && committedUrl !== "about:blank" ? committedUrl : currentUrl}
            isAgentControlled={isAgentControlled2}
          />
          <WebviewAgentCursorOverlay
            overlayHost={overlayHost}
            scopeId={inputs.scopeId ?? scopeId}
            tabId={inputs.agentTabId ?? tabId}
            loading={loading}
            uxEnabled={uxEnabled}
          />
          <BrowserCommentOverlay
            ref={ref}
            overlayHost={overlayHost}
            selection={selection}
            clearSelection={clearSelection}
            pageUrl={isCommentingDisabled ? "" : commentPageUrl}
            submitComment={submitComment}
            pendingComments={pendingComments}
            anchorRects={anchorRects}
            editComment={editComment}
            removeComment={removeComment}
            activeCommentTarget={activeCommentTarget}
            onActiveCommentTargetFocused={handleActiveCommentTargetFocused}
            onActiveCommentTargetDismissed={handleActiveCommentTargetDismissed}
            onActivateComment={handleActivateComment}
            onDraftAnchorChange={setDraftAnchor}
            hideSelectionPopup={!!getNativeContextMenuHandler()}
            guestPaintsCommentHighlights={isWcvProxyWebview(webview)}
            isInspectMode={isInspectMode}
            onParkedDraftChange={handleParkedDraftChange}
            onRequestHostFocus={
              typeof webview?.focusHost === "function" ? handleRequestHostFocus : undefined
            }
          />
        </div>
      </div>
    );
  };
  REGEX_PREFIX_KEYWORDS2 = new Set(
    "await case default delete do else in instanceof new of return throw typeof void yield".split(
      " "
    )
  );
  CONTROL_PAREN_KEYWORDS = new Set(["catch", "for", "if", "while", "with"]);
  SANDBOX_FETCH_HEADERS = {
    document: [
      {
        name: "Accept",
        value: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      },
      {
        name: "Sec-Fetch-Dest",
        value: "document",
      },
    ],
    style: [
      {
        name: "Accept",
        value: "text/css,*/*;q=0.1",
      },
      {
        name: "Sec-Fetch-Dest",
        value: "style",
      },
    ],
    script: [
      {
        name: "Accept",
        value: "*/*",
      },
      {
        name: "Sec-Fetch-Dest",
        value: "script",
      },
    ],
    image: [
      {
        name: "Accept",
        value: "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8",
      },
      {
        name: "Sec-Fetch-Dest",
        value: "image",
      },
    ],
    asset: [
      {
        name: "Accept",
        value: "*/*",
      },
      {
        name: "Sec-Fetch-Dest",
        value: "empty",
      },
    ],
  };
  MIME_TYPE_REGEX = /^[a-z0-9!#$&^_.+-]+\/[a-z0-9!#$&^_.+-]+$/i;
  SANDBOX_ASSET_MIME_TYPES = {
    ".avif": "image/avif",
    ".gif": "image/gif",
    ".ico": "image/x-icon",
    ".jpeg": "image/jpeg",
    ".jpg": "image/jpeg",
    ".otf": "font/otf",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".ttf": "font/ttf",
    ".webp": "image/webp",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
  };
  cookieJarByOrigin = new Map();
  sandboxFetchCache = new Map();
  conversationSandboxTokens = new Map();
  sandboxFetchTokensToConvId = new Map();
  sandboxFetchListenerRegistered = false;
  SANDBOX_USERCONTENT_ORIGIN_REGEX = /^https:\/\/[a-z0-9-]+(?:\.scf)?\.usercontent\.goog$/i;
  feature4 = {
    engine: "iframe",
    newTabLabel: "New Preview",
    paneTitle: "Preview",
    openLinkMenuItem: {
      id: "open-in-preview",
      label: "Open in Side Panel",
      testId: "link-context-menu-open-in-preview",
    },
    content: ({ inputs: inputs, paneId: paneId, browserPane: browserPane }) => {
      var syncBrowserPaneInputs = useSyncBrowserPaneInputs(paneId, inputs),
        cascadeId =
          syncBrowserPaneInputs?.cascadeId ??
          (inputs.scopeId && inputs.scopeId !== "global" && inputs.scopeId !== "home"
            ? inputs.scopeId
            : undefined);
      ({ product: paneId } = useAgentWindowConfig());
      var isGoogleInternal = paneId.isGoogleInternal,
        corpHost = useBuildBindings()?.corpHost,
        isKnownShortlinkHost = corpHost?.isKnownShortlinkHost;
      paneId = useStoreState(useCssVariablesProvider());
      var initialUrlRef = useFeatureManager(),
        url = initialUrlRef.get("critiquePreview"),
        remotePreviewWake = initialUrlRef.get("remotePreviewWake") === true,
        fetchSandboxPort = React.useContext(AgentServiceContext)?.fetchSandboxPort,
        fetchLocalhostHtml = fetchSandboxPort ? browserPane.fetchLocalhostHtml : undefined;
      browserPane = !!fetchLocalhostHtml;
      var {
          entries: entries,
          recordNavigation: recordNavigation,
          updateMetadata: updateMetadata,
          deleteEntry: deleteEntry,
          isTypedHost: isTypedHost,
        } = useBrowserHistory(),
        ref = React.useRef(false),
        undefinedRef = React.useRef(undefined);
      initialUrlRef = React.useRef(inputs.initialUrl);
      if (initialUrlRef.current !== inputs.initialUrl) {
        initialUrlRef.current = inputs.initialUrl;
        undefinedRef.current = undefined;
      }
      var undefinedRef2 = React.useRef(undefined),
        undefinedRef3 = React.useRef(undefined);
      initialUrlRef = React.useCallback(
        (navState) => {
          var committedUrl =
            parseTypedUrl(navState.currentUrl, {
              isKnownShortlinkHost: isKnownShortlinkHost,
              isTypedHost: isTypedHost,
            }) ?? navState.currentUrl;
          if (navState.entryUrl !== undefined) {
            ref.current = false;
            if (undefinedRef2.current) undefinedRef2.current.committedUrl = committedUrl;
          } else if (
            ref.current ||
            (undefinedRef2.current !== undefined &&
              committedUrl !== undefinedRef2.current.committedUrl &&
              committedUrl !== undefinedRef2.current.expandedUrl)
          ) {
            ref.current = false;
            undefinedRef2.current = undefined;
            undefinedRef3.current = {
              committedUrl: committedUrl,
            };
          }
          syncBrowserPaneInputs?.(navState);
        },
        [isKnownShortlinkHost, isTypedHost, syncBrowserPaneInputs]
      );
      var iframeNavigation = useIframeNavigation(
          inputs.initialUrl,
          inputs.pageTitle,
          isGoogleInternal,
          initialUrlRef,
          browserPane,
          {
            isKnownShortlinkHost: isKnownShortlinkHost,
            isTypedHost: isTypedHost,
          }
        ),
        shouldFetchLocalhost = !(
          !fetchLocalhostHtml || !isLoopbackHttpUrl(iframeNavigation.currentUrl)
        );
      url = url ? url.rewriteEmbedUrl(iframeNavigation.currentUrl) : iframeNavigation.currentUrl;
      url = corpHost ? corpHost.rewriteEmbedUrl(url) : url;
      browserPane = useSlowLoadDetector(
        shouldFetchLocalhost ? "" : iframeNavigation.currentUrl,
        iframeNavigation.reloadTrigger
      );
      inputs =
        inputs.entryUrl &&
        corpHost?.expandCorpDnsUrl(inputs.entryUrl) === iframeNavigation.currentUrl
          ? inputs.entryUrl
          : iframeNavigation.sourceUrl;
      useLogBrowserUrlVisit({
        currentUrl: iframeNavigation.currentUrl,
        inputUrl: inputs,
        engine: "iframe",
      });
      var inputUrl = iframeNavigation.inputUrl || iframeNavigation.currentUrl,
        canOpenExternally =
          !!inputUrl &&
          canOpenUrlExternally(inputUrl, {
            fetchLocalhostHtml: fetchLocalhostHtml,
          });
      inputs = React.useCallback(() => {
        if (canOpenExternally) {
          windowOpen(window, sanitizeUrl(inputUrl), "_blank", "noopener");
        }
      }, [canOpenExternally, inputUrl]);
      var navigate = iframeNavigation.navigate,
        reload = iframeNavigation.reload,
        onLoadComplete = iframeNavigation.onLoadComplete,
        onIframeNavigated = iframeNavigation.onIframeNavigated,
        setPageTitle = iframeNavigation.setPageTitle,
        latestRef4 = useLatestRef4(iframeNavigation.reloadTrigger);
      initialUrlRef = React.useCallback(() => {
        undefinedRef.current = undefined;
        reload();
      }, [reload]);
      var onLoad = browserPane.onLoad,
        handleNavigate = React.useCallback(
          (urlOrQuery) => {
            undefinedRef.current = undefined;
            var entryUrl = resolveUrlOrSearchQuery(urlOrQuery ?? iframeNavigation.inputUrl, {
              isKnownShortlinkHost: isKnownShortlinkHost,
              isTypedHost: isTypedHost,
            });
            if (entryUrl) {
              let committedUrl =
                isGoogleInternal && corpHost ? corpHost.expandCorpDnsUrl(entryUrl) : entryUrl;
              ref.current = true;
              undefinedRef2.current = {
                rawEntryUrl: entryUrl,
                expandedUrl: committedUrl,
              };
              undefinedRef3.current = {
                committedUrl: committedUrl,
                entryUrl: entryUrl,
              };
              recordNavigation({
                committedUrl: committedUrl,
                entryUrl: entryUrl,
                typed: true,
              });
            }
            navigate(urlOrQuery);
          },
          [
            corpHost,
            isGoogleInternal,
            isKnownShortlinkHost,
            isTypedHost,
            iframeNavigation.inputUrl,
            navigate,
            recordNavigation,
          ]
        ),
        handleLoad = React.useCallback(
          (loadInfo) => {
            if (
              !ref.current &&
              (loadInfo?.loadedUrl !== "about:blank" ||
                loadInfo?.loadedTitle ||
                iframeNavigation.currentUrl === "about:blank")
            ) {
              onLoadComplete();
              var committedUrl =
                  loadInfo?.loadedUrl && loadInfo.loadedUrl !== "about:blank"
                    ? parseTypedUrl(loadInfo.loadedUrl, {
                        isKnownShortlinkHost: isKnownShortlinkHost,
                        isTypedHost: isTypedHost,
                      })
                    : loadInfo?.loadedUrl,
                pendingNavigation = undefinedRef2.current;
              undefinedRef2.current = undefined;
              if (committedUrl && committedUrl !== "about:blank") {
                let matchesProxiedUrl =
                  pendingNavigation?.committedUrl !== undefined &&
                  !!corpHost?.isAlreadyProxiedUrl(pendingNavigation.committedUrl) &&
                  (committedUrl === pendingNavigation.committedUrl ||
                    !!corpHost?.isAlreadyProxiedUrl(committedUrl));
                if (
                  pendingNavigation &&
                  (pendingNavigation.expandedUrl === committedUrl || matchesProxiedUrl)
                ) {
                  onIframeNavigated(committedUrl, loadInfo?.loadedTitle);
                  undefinedRef3.current = {
                    committedUrl: pendingNavigation.expandedUrl,
                    entryUrl: pendingNavigation.rawEntryUrl,
                  };
                  updateMetadata({
                    committedUrl: pendingNavigation.expandedUrl,
                    entryUrl: pendingNavigation.rawEntryUrl,
                    pageTitle: loadInfo?.loadedTitle,
                  });
                } else {
                  if (
                    !pendingNavigation &&
                    corpHost?.isAlreadyProxiedUrl(committedUrl) &&
                    committedUrl === iframeNavigation.currentUrl &&
                    undefinedRef3.current &&
                    !corpHost?.isAlreadyProxiedUrl(undefinedRef3.current.committedUrl)
                  ) {
                    if (loadInfo?.loadedTitle) {
                      setPageTitle(loadInfo.loadedTitle);
                    }
                    updateMetadata({
                      committedUrl: undefinedRef3.current.committedUrl,
                      entryUrl: undefinedRef3.current.entryUrl,
                      pageTitle: loadInfo?.loadedTitle,
                    });
                  } else {
                    onIframeNavigated(committedUrl, loadInfo?.loadedTitle);
                    undefinedRef3.current = {
                      committedUrl: committedUrl,
                      entryUrl: pendingNavigation?.rawEntryUrl,
                    };
                    recordNavigation({
                      committedUrl: committedUrl,
                      entryUrl: pendingNavigation?.rawEntryUrl,
                      typed: false,
                      pageTitle: loadInfo?.loadedTitle,
                      entryAlreadyRecorded: !!pendingNavigation,
                    });
                  }
                }
              } else if (loadInfo?.loadedTitle) {
                setPageTitle(loadInfo.loadedTitle);
                if (pendingNavigation) {
                  undefinedRef3.current = {
                    committedUrl: pendingNavigation.expandedUrl,
                    entryUrl: pendingNavigation.rawEntryUrl,
                  };
                  updateMetadata({
                    committedUrl: pendingNavigation.expandedUrl,
                    entryUrl: pendingNavigation.rawEntryUrl,
                    pageTitle: loadInfo.loadedTitle,
                  });
                } else if (
                  iframeNavigation.currentUrl &&
                  corpHost?.isAlreadyProxiedUrl(iframeNavigation.currentUrl) &&
                  undefinedRef3.current
                )
                  updateMetadata({
                    committedUrl: undefinedRef3.current.committedUrl,
                    entryUrl: undefinedRef3.current.entryUrl,
                    pageTitle: loadInfo.loadedTitle,
                  });
                else if (iframeNavigation.currentUrl)
                  updateMetadata({
                    committedUrl: iframeNavigation.currentUrl,
                    pageTitle: loadInfo.loadedTitle,
                  });
              }
              onLoad();
            }
          },
          [
            corpHost,
            onLoad,
            isKnownShortlinkHost,
            isTypedHost,
            iframeNavigation.currentUrl,
            onIframeNavigated,
            onLoadComplete,
            recordNavigation,
            setPageTitle,
            updateMetadata,
          ]
        ),
        handleMessage = React.useCallback(
          (message) => {
            if (
              message.type === "URL_CHANGED" &&
              typeof message.path === "string" &&
              isLoopbackHttpUrl(message.path)
            ) {
              var targetUrl = parseTypedUrl(message.path, {
                isKnownShortlinkHost: isKnownShortlinkHost,
                isTypedHost: isTypedHost,
              });
              if (targetUrl) {
                targetUrl =
                  isGoogleInternal && corpHost ? corpHost.expandCorpDnsUrl(targetUrl) : targetUrl;
                undefinedRef.current = {
                  targetUrl: targetUrl,
                  minReloadTrigger: latestRef4.current + 1,
                };
              }
              navigate(message.path);
            }
          },
          [corpHost, isGoogleInternal, isKnownShortlinkHost, isTypedHost, navigate, latestRef4]
        ),
        requestKey = `${cascadeId ?? ""}:${iframeNavigation.currentUrl}:${iframeNavigation.reloadTrigger}`,
        [loopbackResult, setLoopbackResult] = React.useState(null);
      React.useEffect(() => {
        if (shouldFetchLocalhost && fetchLocalhostHtml && fetchSandboxPort) {
          var cancelled = false,
            pendingUrlChange = undefinedRef.current,
            isInFrameNavigation = false;
          if (pendingUrlChange !== undefined) {
            if (pendingUrlChange.committedRequestKey !== undefined) {
              isInFrameNavigation = pendingUrlChange.committedRequestKey === requestKey;
              if (!isInFrameNavigation) {
                undefinedRef.current = undefined;
              }
            } else {
              if (
                pendingUrlChange.targetUrl === iframeNavigation.currentUrl &&
                iframeNavigation.reloadTrigger >= pendingUrlChange.minReloadTrigger
              ) {
                pendingUrlChange.committedRequestKey = requestKey;
                isInFrameNavigation = true;
              }
            }
          }
          (remotePreviewWake && !isInFrameNavigation
            ? fetchLocalhostHtml(fetchSandboxPort, iframeNavigation.currentUrl, cascadeId, {
                userInitiated: true,
              })
            : cascadeId !== undefined
              ? fetchLocalhostHtml(fetchSandboxPort, iframeNavigation.currentUrl, cascadeId)
              : fetchLocalhostHtml(fetchSandboxPort, iframeNavigation.currentUrl)
          ).then(
            (result) => {
              if (!cancelled && !ref.current) {
                onLoadComplete();
                var pendingNavigation = undefinedRef2.current;
                undefinedRef2.current = undefined;
                var html = typeof result === "string" ? result : undefined;
                html = html?.trim() ? html : undefined;
                if (html !== undefined) {
                  var pageTitle = HTML_TITLE_TAG_REGEX.exec(html);
                  if (
                    (pageTitle = pageTitle?.[1]
                      ? decodeBasicHtmlEntities(pageTitle[1]).replace(/\s+/g, " ").trim()
                      : "")
                  ) {
                    setPageTitle(pageTitle);
                    if (pendingNavigation) {
                      undefinedRef3.current = {
                        committedUrl: pendingNavigation.expandedUrl,
                        entryUrl: pendingNavigation.rawEntryUrl,
                      };
                      updateMetadata({
                        committedUrl: pendingNavigation.expandedUrl,
                        entryUrl: pendingNavigation.rawEntryUrl,
                        pageTitle: pageTitle,
                      });
                    } else if (iframeNavigation.currentUrl)
                      updateMetadata({
                        committedUrl: iframeNavigation.currentUrl,
                        pageTitle: pageTitle,
                      });
                  }
                }
                setLoopbackResult({
                  requestKey: requestKey,
                  html: html,
                  failure: typeof result === "object" ? result : undefined,
                });
              }
            },
            () => {
              if (!(cancelled || ref.current)) {
                onLoadComplete();
                undefinedRef2.current = undefined;
                setLoopbackResult({
                  requestKey: requestKey,
                  html: undefined,
                });
              }
            }
          );
          return () => {
            cancelled = true;
          };
        }
      }, [
        shouldFetchLocalhost,
        fetchLocalhostHtml,
        fetchSandboxPort,
        remotePreviewWake,
        iframeNavigation.currentUrl,
        iframeNavigation.reloadTrigger,
        cascadeId,
        requestKey,
        onLoadComplete,
        setPageTitle,
        updateMetadata,
      ]);
      var activeLoopbackResult = loopbackResult?.requestKey === requestKey ? loopbackResult : null;
      return (
        <div className="flex flex-col h-full w-full" data-testid="browser-pane">
          <div
            className="flex items-center px-2 py-1 border-b border-border shrink-0"
            style={{
              height: 40,
            }}
          >
            <BrowserPreviewToolbar
              currentUrl={inputUrl}
              loading={iframeNavigation.loading}
              onNavigate={handleNavigate}
              onReload={initialUrlRef}
              onOpenInNewTab={canOpenExternally ? inputs : undefined}
              historyEntries={entries}
              isKnownShortlinkHost={isKnownShortlinkHost}
              isTypedHost={isTypedHost}
              onDeleteHistoryEntry={deleteEntry}
            />
          </div>
          <div className="flex-1 min-h-0 relative">
            {iframeNavigation.currentUrl ? (
              shouldFetchLocalhost ? (
                activeLoopbackResult === null ? (
                  remotePreviewWake ? (
                    <div
                      role="status"
                      data-testid="browser-loopback-loading-state"
                      className="flex flex-col items-center justify-center h-full gap-3 px-6 text-center"
                    >
                      <LoadingSpinner size={32} className="text-secondary-foreground" />
                      <div className="text-sm text-muted-foreground">{"Loading preview\u2026"}</div>
                    </div>
                  ) : null
                ) : activeLoopbackResult.html ? (
                  <HtmlSandboxFrame
                    key={requestKey}
                    htmlContent={activeLoopbackResult.html}
                    title="Embedded web preview"
                    cssVariables={paneId}
                    onMessage={handleMessage}
                    height="100%"
                    rawDocument
                    dataTestId="browser-iframe"
                  />
                ) : activeLoopbackResult.failure ? (
                  <BrowserLoopbackUnavailableState
                    url={iframeNavigation.currentUrl}
                    reason={activeLoopbackResult.failure.reason}
                    port={activeLoopbackResult.failure.port}
                    onRetry={initialUrlRef}
                  />
                ) : (
                  <BrowserUnembeddableState
                    url={iframeNavigation.currentUrl}
                    onOpenInNewTab={canOpenExternally ? inputs : undefined}
                  />
                )
              ) : (
                <>
                  {browserPane.slow && (
                    <BrowserUnembeddableState
                      url={iframeNavigation.currentUrl}
                      onOpenInNewTab={canOpenExternally ? inputs : undefined}
                    />
                  )}
                  <div
                    className={`w-full h-full ${browserPane.slow ? "absolute inset-0 opacity-0 pointer-events-none" : ""}`}
                  >
                    <BrowserPreviewIframe
                      url={url}
                      title="Embedded web preview"
                      reloadTrigger={iframeNavigation.reloadTrigger}
                      onLoad={handleLoad}
                    />
                  </div>
                </>
              )
            ) : (
              <BrowserInitialState onSelectUrl={handleNavigate} />
            )}
          </div>
        </div>
      );
    },
  };
  feature = {
    ...feature4,
    openLoopbackInPreviewByDefault: true,
    fetchLocalhostHtml: async function (fetchSandboxPort, url, conversationId, options) {
      if (parseLocalhostUrl(url)) {
        var sandboxFetch = wrapFetchWithCookieJar(fetchSandboxPort);
        registerSandboxFetchBridge(sandboxFetch);
        fetchSandboxPort = url;
        for (url = 0; url <= 5; url++) {
          let localhostUrl = parseLocalhostUrl(fetchSandboxPort);
          if (!localhostUrl) break;
          let response;
          if (url === 0) {
            var cacheKey = conversationId,
              href = localhostUrl.url.href;
            let now = Date.now();
            pruneSandboxFetchCache(now);
            cacheKey = `${cacheKey ?? ""}|${href}`;
            let cacheEntry = sandboxFetchCache.get(cacheKey);
            sandboxFetchCache.delete(cacheKey);
            var cachedResponse =
              cacheEntry && cacheEntry.expiresAt > now ? cacheEntry.res : undefined;
          } else cachedResponse = undefined;
          cacheKey = cachedResponse;
          try {
            response =
              cacheKey ??
              (await sandboxFetch({
                conversationId: conversationId,
                port: localhostUrl.port,
                method: "GET",
                path: localhostUrl.path,
                headers: [...SANDBOX_FETCH_HEADERS.document],
                userInitiated: !!options?.userInitiated && url === 0,
              }));
          } catch (error) {
            var errorCode =
              typeof error === "object" &&
              error !== null &&
              "name" in error &&
              error.name === "ConnectError"
                ? "code" in error
                  ? error.code
                  : undefined
                : undefined;
            switch (errorCode) {
              case 5:
                return {
                  reason: "no-listener",
                  port: localhostUrl.port,
                };
              case 9:
                return {
                  reason: "sandbox-stopped",
                  port: localhostUrl.port,
                };
              case 10:
              case 4:
              case 14:
                return {
                  reason: "unreachable",
                  port: localhostUrl.port,
                };
              default:
                return;
            }
          }
          let locationHeader = getHeaderValue(response.headers, "location")?.trim();
          if (
            response.statusCode >= 300 &&
            response.statusCode < 400 &&
            response.statusCode !== 304 &&
            locationHeader
          ) {
            if (url >= 5) break;
            try {
              fetchSandboxPort = new URL(locationHeader, localhostUrl.url).toString();
            } catch {
              break;
            }
            continue;
          }
          if (!(
            (response.statusCode >= 200 && response.statusCode < 300) ||
            (cacheKey !== undefined && response.statusCode >= 400)
          ))
            break;
          let rawHtml = new TextDecoder().decode(response.body);
          if (!rawHtml.trim()) break;
          let inlinedHtml = await inlineLocalhostHtmlAssets(
            sandboxFetch,
            rawHtml,
            localhostUrl.url.href,
            localhostUrl.port,
            conversationId
          );
          return injectSandboxBridgeScript(
            inlinedHtml.html,
            inlinedHtml.effectiveBaseUrl,
            conversationId,
            inlinedHtml.importMapScript
          );
        }
      }
    },
    linkRouting: "loopback",
  };
  builtinBrowserPaneFeature = {
    engine: "webview",
    newTabLabel: "New Browser",
    paneTitle: "Browser",
    openLinkMenuItem: {
      id: "open-in-builtin-browser",
      label: "Open in Built-in Browser",
      testId: "link-context-menu-open-in-builtin-browser",
    },
    content: (props) => {
      var { key: key } = useBuiltinBrowserPaneKey(props.inputs, props.paneId);
      return <BuiltinBrowserPane key={key} {...props} />;
    },
  };
  SettingsErrorCard = () =>
    useFeatureManager().get("settingsErrorCard")?.enabled ? <SettingsParseErrorCard /> : null;
  SettingsParseErrorCard = () => {
    var { jetboxReadAppState: jetboxReadAppState, jetboxReadUserConfig: jetboxReadUserConfig } =
        useAgentServiceContext(),
      projectManagementService = useProjectManagementService(),
      observableState = useObservableState(projectManagementService.fileErrorMessagesProvider),
      { logEvent: logEvent } = useLogEvent(),
      logObservabilityData = useLogObservabilityData(),
      [appStateError, setAppStateError] = React.useState("");
    React.useEffect(() => {
      if (jetboxReadAppState) {
        var cancelled = false;
        jetboxReadAppState(create(JetboxReadAppStateRequestSchema)).catch((errorMessage) => {
          errorMessage = connectErrorFrom(errorMessage);
          if (errorMessage.code === 15) {
            errorMessage = stripErrorId(formatErrorMessage(errorMessage));
            logObservabilityData({
              type: "settings_parse_error",
              nonSensitiveData: {
                source: "app_state",
              },
              sensitiveData: {
                errorMessage: errorMessage,
              },
            });
            if (!cancelled) {
              setAppStateError(errorMessage);
            }
          }
        });
        return () => {
          cancelled = true;
        };
      }
    }, [jetboxReadAppState, logObservabilityData]);
    var [userConfigError, setUserConfigError] = React.useState("");
    React.useEffect(() => {
      if (jetboxReadUserConfig) {
        var cancelled = false;
        jetboxReadUserConfig(create(JetboxReadUserConfigRequestSchema)).catch((errorMessage) => {
          errorMessage = connectErrorFrom(errorMessage);
          if (errorMessage.code === 15) {
            errorMessage = stripErrorId(formatErrorMessage(errorMessage));
            logObservabilityData({
              type: "settings_parse_error",
              nonSensitiveData: {
                source: "user_config",
              },
              sensitiveData: {
                errorMessage: errorMessage,
              },
            });
            if (!cancelled) {
              setUserConfigError(errorMessage);
            }
          }
        });
        return () => {
          cancelled = true;
        };
      }
    }, [jetboxReadUserConfig, logObservabilityData]);
    React.useEffect(() => {
      for (let errorMessage of observableState?.values() ?? [])
        logObservabilityData({
          type: "settings_parse_error",
          nonSensitiveData: {
            source: "project",
          },
          sensitiveData: {
            errorMessage: errorMessage,
          },
        });
    }, [observableState, logObservabilityData]);
    var { copied: copied, copy: copy } = useCopyToClipboard(),
      errorMessages = React.useMemo(
        () =>
          [appStateError, userConfigError, ...(observableState?.values() ?? [])].filter(Boolean),
        [appStateError, userConfigError, observableState]
      );
    React.useEffect(() => {
      if (errorMessages.length !== 0) {
        logEvent(analyticsEvents.SETTINGS_ERROR_CARD_SHOWN, {
          extra: {
            errorCount: String(errorMessages.length),
            appStateErrorCount: appStateError ? "1" : "0",
            userConfigErrorCount: userConfigError ? "1" : "0",
            projectErrorCount: String(observableState?.size ?? 0),
          },
        });
      }
    }, [errorMessages, appStateError, userConfigError, observableState, logEvent]);
    return errorMessages.length === 0 ? null : (
      <div className="w-full max-w-2xl mx-auto px-6 pt-6">
        <div
          data-testid="settings-error-messages-card"
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-warning/40 bg-warning/10 p-3"
        >
          <SymbolIcon name="warning" size={16} className="mt-0.5 shrink-0 text-warning" />
          <div className="flex-1 flex flex-col gap-1 min-w-0">
            <span className="font-medium text-foreground">
              Failed to parse settings. Fix and restart.
            </span>
            {errorMessages.map((item, index) => (
              <div
                key={index}
                className="text-sm text-secondary-foreground break-words whitespace-pre-wrap"
              >
                {item}
              </div>
            ))}
          </div>
          <Button
            variant="ghost"
            size="icon-sm"
            data-testid="settings-error-messages-copy-button"
            aria-label={copied ? "Copied" : "Copy error messages"}
            title={copied ? "Copied" : "Copy error messages"}
            onClick={() => {
              copy(errorMessages.join("\n"));
              logEvent(analyticsEvents.SETTINGS_ERROR_CARD_COPY);
            }}
          >
            <SymbolIcon name={copied ? "check" : "content_copy"} size={14} />
          </Button>
        </div>
      </div>
    );
  };
  DEFAULT_SETTINGS_SCREENS = new Map([
    [
      "Appearance",
      {
        sections: [
          {
            title: "Chat",
            settings: ["verboseConversationSteps"],
          },
          {
            title: "Chat Layout",
            settings: ["conversationWidth", "artifactWidth", "contextUsageIndicatorEnabled"],
          },
          {
            title: "Terminal",
            settings: ["terminalPlacement"],
          },
          {
            title: "Accessibility",
            settings: ["customContextMenusEnabled", "screenReaderMode"],
          },
        ],
      },
    ],
    [
      "General",
      {
        sections: [
          {
            title: "Input Box",
            settings: [
              "queuedMessageDeliveryStrategy",
              "sendMessageShortcut",
              "enterToSendOnMobile",
            ],
          },
        ],
      },
    ],
    [
      "Browser",
      {
        sections: [
          {
            title: "General",
            settings: ["defaultLinkOpenTarget", "agentBrowserTools", "browserJsExecutionPolicy"],
          },
        ],
      },
    ],
    [
      "Account",
      {
        sections: [
          {
            title: "General",
            settings: ["disableCodeSnippetTelemetry"],
          },
        ],
      },
    ],
    [
      "Models",
      {
        sections: [
          {
            title: "Quota",
            settings: ["useAICredits"],
          },
        ],
      },
    ],
    [
      "Customizations",
      {
        sections: [
          {
            title: "Default Customizations",
            settings: ["includeJetskiDefaultCustomizations"],
          },
          {
            title: "Customize Global Skills",
            settings: ["antigravity.customization.skills"],
          },
          {
            title: "Custom Agents",
            settings: ["antigravity.customization.customAgents"],
          },
          {
            title: "MCP Servers",
            settings: ["antigravity.customization.mcp"],
          },
        ],
      },
    ],
    [
      "Notifications",
      {
        sections: [
          {
            title: "General",
            settings: ["enableNotificationsForSpecialEvents", "enableSoundsForSpecialEvents"],
          },
        ],
      },
    ],
    [
      "App",
      {
        sections: [
          {
            title: "General",
            settings: ["keepComputerAwake", "runInBackground"],
          },
        ],
      },
    ],
  ]);
  defaultSettingsRegistry = buildSettingsDefinitionsMap();
  settingsRegistryCache = new Map([
    ["webview|", defaultSettingsRegistry],
    [
      "iframe|",
      buildSettingsDefinitionsMap({
        browserPaneEngine: "iframe",
      }),
    ],
    [
      "extension|",
      buildSettingsDefinitionsMap({
        browserPaneEngine: "extension",
      }),
    ],
  ]);
  AccountSettingsNavItem = ({
    isActive = false,
    onClick: onClick,
    showChevron = false,
    className: className,
  }) => {
    var src = useSelector(selectUserStatus),
      name = src?.name?.trim(),
      email = src?.email?.trim();
    src = src?.profilePictureUrl || undefined;
    var displayName = name || email || "Account";
    return (
      <button
        type="button"
        data-testid="settings-nav-item-Account"
        className={joinClassNames(
          "flex items-center gap-2 group mx-2 px-2 py-1.5 rounded-lg cursor-pointer border-none text-left transition-all outline-none",
          isActive ? "bg-sidebar-secondary" : "hover:bg-sidebar-muted",
          className
        )}
        onClick={onClick}
      >
        <UserAvatar src={src} name={name} email={email} size={28} />
        <div className="flex flex-col min-w-0 flex-1">
          <span className="text-foreground truncate select-none">{displayName}</span>
          {name && email && (
            <span className="text-sm text-muted-foreground truncate select-none">{email}</span>
          )}
        </div>
        {showChevron && (
          <SymbolIcon name="chevron_right" size={20} className="text-muted-foreground" />
        )}
      </button>
    );
  };
  CompactSettingsLayoutContext = React.createContext(false);
  SettingsPageLayout = ({
    title: title,
    description: description,
    children: children,
    scrollable = true,
    headerRight: headerRight,
    onBack: onBack,
  }) => {
    var context = React.useContext(CompactSettingsLayoutContext);
    scrollable = joinClassNames(
      "w-full bg-transparent",
      scrollable ? "h-full overflow-y-auto" : ""
    );
    return (
      <div className={scrollable}>
        <div
          className={joinClassNames(
            context ? "p-4" : "p-6",
            "flex flex-col gap-4 w-full max-w-2xl mx-auto"
          )}
        >
          {(title || description || headerRight || onBack) && (
            <div className="flex flex-col gap-2 w-full mb-2 bg-transparent">
              {onBack && (
                <div className="flex bg-transparent">
                  <button
                    onClick={onBack}
                    className="opacity-70 hover:opacity-100 rounded-lg cursor-pointer flex items-center gap-1.5 border-none bg-transparent text-foreground h-8 px-2 shrink-0 -ml-2 transition-opacity"
                    aria-label="Back"
                  >
                    <SymbolIcon name="arrow_back" size={16} />
                    <span className="font-medium">Back</span>
                  </button>
                </div>
              )}
              <div
                className={joinClassNames(
                  "flex justify-between items-start gap-4 w-full bg-transparent",
                  context ? "" : "pr-8 lg:pr-0"
                )}
              >
                <div className="flex-1 flex flex-col gap-1 min-w-0 bg-transparent">
                  {title && (
                    <h2
                      className={joinClassNames(
                        context ? "text-xl" : "text-2xl",
                        "m-0 font-medium truncate flex-1 text-foreground"
                      )}
                    >
                      {title}
                    </h2>
                  )}
                  {description && (
                    <div className="text-muted-foreground bg-transparent">{description}</div>
                  )}
                </div>
                {headerRight && <div className="shrink-0">{headerRight}</div>}
              </div>
            </div>
          )}
          <div className="flex flex-col gap-8 w-full">{children}</div>
        </div>
      </div>
    );
  };
  SETTINGS_SCREEN_CONFIGS = [
    {
      screen: "General",
    },
    {
      screen: "Projects",
      label: "Projects",
    },
    {
      screen: "Agents",
      label: "Agents",
    },
    {
      screen: "Environments",
      label: "Environments",
    },
    {
      screen: "App",
      label: "Application",
    },
    {
      screen: "Appearance",
    },
    {
      screen: "Shortcuts",
    },
    {
      screen: "Notifications",
    },
    {
      screen: "Models",
    },
    {
      screen: "Customizations",
    },
    {
      screen: "Browser",
    },
    {
      screen: "Bypass",
    },
    {
      screen: "Developer",
    },
    {
      screen: "Running",
    },
    {
      screen: "Jetski Chat",
    },
  ];
  SETTINGS_SCREEN_LABELS = new Map([
    ...SETTINGS_SCREEN_CONFIGS.filter((item) => item.label !== undefined).map((item) => [
      item.screen,
      item.label,
    ]),
    ["Provide Feedback", "Give Feedback"],
  ]);
  SettingsCard = ({ children: children }) => (
    <div className="agy-card bg-transparent rounded-xl border border-border overflow-hidden divide-y divide-border">
      {children}
    </div>
  );
  SettingsRow = ({
    label: label,
    description: description,
    rightElement: rightElement,
    extraContent: extraContent,
    badge: badge,
    alignItems = "center",
    unpadded = false,
    labelId: labelId,
    descriptionId: descriptionId,
    disabled = false,
    "data-testid": testId,
  }) => (
    <div
      data-testid={testId}
      data-disabled={disabled ? "true" : undefined}
      className={`${unpadded ? "" : "py-2 px-3"} w-full bg-transparent flex justify-between gap-4 ${alignItems === "start" ? "items-start" : "items-center"}`}
    >
      <div className="flex-1 flex flex-col gap-0.5">
        <div className="flex items-center gap-1.5">
          <span className={disabled ? "text-muted-foreground" : ""} id={labelId}>
            {label}
          </span>
          {badge !== undefined && badge !== null && (
            <span
              data-testid="settings-row-badge"
              className="text-[10px] font-semibold leading-none bg-secondary text-secondary-foreground px-1.5 py-0.5 rounded-full select-none border border-border"
            >
              {badge}
            </span>
          )}
        </div>
        {description && (
          <span className="text-sm text-muted-foreground whitespace-pre-wrap" id={descriptionId}>
            {description}
          </span>
        )}
        {extraContent && <div className="w-full">{extraContent}</div>}
      </div>
      {rightElement && <div className="shrink-0">{rightElement}</div>}
    </div>
  );
  SettingsSection = ({
    title: title,
    subtitle: subtitle,
    headerRight: headerRight,
    id: id,
    count: count,
    collapsible = false,
    defaultCollapsed = false,
    forceExpanded = false,
    children: children,
  }) => {
    var [collapsed, setCollapsed] = React.useState(defaultCollapsed);
    React.useEffect(() => {
      if (forceExpanded) {
        setCollapsed(false);
      }
    }, [forceExpanded]);
    return (
      <div className="space-y-2">
        {(title || subtitle || headerRight) && (
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between">
              {(() => {
                var headerContent = (
                  <>
                    {title && <h3 className="m-0 font-medium">{title}</h3>}
                    {count !== undefined && (
                      <span className="text-[10px] font-semibold leading-none bg-secondary text-secondary-foreground px-1.5 py-0.5 rounded-full select-none border border-border">
                        {count}
                      </span>
                    )}
                  </>
                );
                return collapsible ? (
                  <button
                    type="button"
                    onClick={() => setCollapsed(!collapsed)}
                    aria-expanded={!collapsed}
                    className="flex items-center gap-1.5 select-none cursor-pointer bg-transparent border-none p-0 m-0 text-foreground"
                  >
                    {headerContent}
                    <SymbolIcon
                      name="chevron_right"
                      className={`w-4 h-4 text-muted-foreground transition-transform ${collapsed ? "" : "rotate-90"}`}
                    />
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5">{headerContent}</div>
                );
              })()}
              {headerRight}
            </div>
            {subtitle && (
              <div className="text-sm text-muted-foreground leading-relaxed">{subtitle}</div>
            )}
          </div>
        )}
        {!(collapsible && collapsed) && <div id={id}>{children}</div>}
      </div>
    );
  };
  SettingsCardContent = ({ children: children }) => (
    <div className="py-2 px-3 w-full">{children}</div>
  );
  ToggleSwitch = ({
    checked: checked,
    onCheckedChange: onCheckedChange,
    disabled = false,
    tooltip: tooltip,
    size = "default",
    "data-testid": testId,
    "aria-label": ariaLabelProp,
    ariaLabel: ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": ariaDescribedBy,
  }) => {
    var id = useStableUuid(),
      id2 = `${id}-desc`;
    size = size === "small";
    var needsTooltipDescription = !(
      !tooltip ||
      ariaDescribedBy ||
      !(ariaLabelledBy || ariaLabel || ariaLabelProp)
    );
    return (
      <>
        <button
          type="button"
          role="switch"
          data-testid={testId}
          aria-checked={checked}
          aria-label={ariaLabel ?? ariaLabelProp ?? (tooltip || undefined)}
          aria-labelledby={ariaLabelledBy}
          aria-describedby={ariaDescribedBy ?? (needsTooltipDescription ? id2 : undefined)}
          disabled={disabled}
          data-tooltip-id={tooltip ? id : undefined}
          onClick={() => {
            if (!disabled) {
              onCheckedChange(!checked);
            }
          }}
          className={joinClassNames(
            "relative inline-flex items-center rounded-full transition-colors duration-200 ease-in-out shrink-0",
            size ? "h-4 w-7" : "h-6 w-11",
            checked ? "bg-primary" : "bg-secondary",
            disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
          )}
        >
          <span
            className={joinClassNames(
              "inline-block rounded-full bg-white transition-transform duration-200 ease-in-out shadow-sm",
              size ? "h-3 w-3" : "h-4 w-4"
            )}
            style={{
              transform: checked
                ? size
                  ? "translateX(14px)"
                  : "translateX(24px)"
                : size
                  ? "translateX(2px)"
                  : "translateX(4px)",
            }}
          />
        </button>
        {needsTooltipDescription && (
          <span id={id2} className="sr-only">
            {tooltip}
          </span>
        )}
        {tooltip && <CompactTooltipBaseUi id={id} content={tooltip} place="top" />}
      </>
    );
  };
  TelemetrySettingRow = ({
    label: label,
    description: description,
    userSettings: userSettings,
    disabled: disabled,
  }) => {
    var { logEvent: logEvent } = useLogEvent(),
      telemetryEnabled = userSettings.telemetryEnabled,
      tooltip = userSettings.userDataCollectionForceDisabled,
      isLoading = userSettings.isLoading,
      updateTelemetrySettings = userSettings.updateTelemetrySettings,
      labelId = useAgentWindowConfig();
    userSettings = async (enabled) => {
      logEvent("SETTING_CHANGED", {
        extra: {
          setting: "telemetryEnabled",
          value: String(enabled),
        },
      });
      await updateTelemetrySettings(enabled);
    };
    if (tooltip) {
      description += `\n\nTelemetry is turned off for your account. This means ${labelId.product.nameShort} does not collect any of your prompts, content, or model responses, but will still collect general usage patterns (e.g., feature adoption, active user counts).`;
    }
    disabled = !(!tooltip && !disabled);
    labelId = React.useId();
    var descriptionId = React.useId();
    descriptionId = description ? descriptionId : undefined;
    tooltip = tooltip ? "Telemetry is turned off for your account." : undefined;
    return (
      <SettingsRow
        label={label}
        labelId={labelId}
        description={description}
        descriptionId={descriptionId}
        disabled={disabled}
        data-testid="telemetry-setting-row"
        rightElement={
          isLoading ? (
            <div className="w-6 h-6 border-2 border-gray-300 border-t-primary rounded-full animate-spin" />
          ) : (
            <ToggleSwitch
              checked={telemetryEnabled}
              onCheckedChange={userSettings}
              disabled={disabled}
              tooltip={tooltip}
              aria-labelledby={labelId}
              aria-describedby={descriptionId}
              data-testid="telemetry-switch"
            />
          )
        }
      />
    );
  };
  MarketingEmailsSettingRow = ({
    label: label,
    description: description,
    userSettings: userSettings,
  }) => {
    var { logEvent: logEvent } = useLogEvent(),
      marketingEmailsEnabled = userSettings.marketingEmailsEnabled,
      userDataCollectionForceDisabled = userSettings.userDataCollectionForceDisabled,
      isLoading = userSettings.isLoading,
      updateMarketingEmailSettings = userSettings.updateMarketingEmailSettings;
    userSettings = React.useId();
    var descriptionId = React.useId();
    descriptionId = description ? descriptionId : undefined;
    var handleCheckedChange = async (enabled) => {
        logEvent("SETTING_CHANGED", {
          extra: {
            setting: "marketingEmailsEnabled",
            value: String(enabled),
          },
        });
        await updateMarketingEmailSettings(enabled);
      },
      tooltip = userDataCollectionForceDisabled
        ? "This setting is turned off for your account."
        : undefined;
    return (
      <SettingsRow
        label={label}
        labelId={userSettings}
        description={description}
        descriptionId={descriptionId}
        disabled={userDataCollectionForceDisabled}
        rightElement={
          isLoading ? (
            <div className="w-6 h-6 border-2 border-gray-300 border-t-primary rounded-full animate-spin" />
          ) : (
            <ToggleSwitch
              checked={marketingEmailsEnabled}
              onCheckedChange={handleCheckedChange}
              disabled={userDataCollectionForceDisabled}
              tooltip={tooltip}
              aria-labelledby={userSettings}
              aria-describedby={descriptionId}
            />
          )
        }
      />
    );
  };
  ToggleSettingRow = ({
    label: label,
    description: description,
    checked: checked,
    onCheckedChange: onCheckedChange,
    disabled: disabled,
  }) => {
    var labelId = React.useId(),
      descriptionId = React.useId();
    descriptionId = description ? descriptionId : undefined;
    return (
      <SettingsRow
        label={label}
        labelId={labelId}
        description={description}
        descriptionId={descriptionId}
        rightElement={
          <ToggleSwitch
            checked={checked}
            onCheckedChange={onCheckedChange}
            disabled={disabled}
            aria-labelledby={labelId}
            aria-describedby={descriptionId}
          />
        }
      />
    );
  };
  GCP_PROJECT_ID_REGEX = /^(?:[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?:)?[a-z](?:[-a-z0-9]*[a-z0-9])?$/;
  GCP_LICENSE_REGIONS = [
    {
      id: "global",
      label: "Global",
    },
    {
      id: "us",
      label: "United States",
    },
    {
      id: "eu",
      label: "Europe",
    },
  ];
  GcpLicenseCard = ({
    license: license,
    projectId: projectId,
    isSelected: isSelected,
    onSelect: onSelect,
  }) => (
    <div
      onClick={onSelect}
      className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer select-none transition-all duration-200 ${isSelected ? "border-primary bg-primary/20 ring-2 ring-primary/20" : "border-border bg-card hover:border-border/80 hover:bg-primary/20"}`}
    >
      <div
        className={`w-10 h-10 flex items-center justify-center rounded-lg text-foreground flex-shrink-0 ${isSelected ? "bg-primary/40" : "bg-muted"}`}
      >
        <SymbolIcon name="spark" size={20} />
      </div>
      <div className="flex flex-col flex-grow">
        <span className="font-medium leading-normal">
          {license.tierDisplayName || license.userTier}
        </span>
        <span className="text-sm text-muted-foreground mt-0.5 leading-normal">
          {"Available for "}
          {projectId}
          {" project"}
        </span>
      </div>
    </div>
  );
  GcpProjectLicenseSelector = ({
    projectId = "",
    region = "",
    selectedLicense = null,
    onProjectChange: onProjectChange,
    onRegionChange: onRegionChange,
    onInspectAutoAssign: onInspectAutoAssign,
    onSelectLicense: onSelectLicense,
    showRegionSelector = false,
    fullWidth = false,
  }) => {
    var [isLoading, setIsLoading] = React.useState(false),
      [license, setLicense] = React.useState(null),
      [errorMessage, setErrorMessage] = React.useState(null);
    selectedLicense = !!selectedLicense;
    var ref = React.useRef(onInspectAutoAssign),
      ref2 = React.useRef(onSelectLicense);
    React.useEffect(() => {
      ref.current = onInspectAutoAssign;
      ref2.current = onSelectLicense;
    });
    React.useEffect(() => {
      var trimmedProjectId = projectId.trim();
      if (showRegionSelector && trimmedProjectId && region) {
        var cancelled = false;
        setIsLoading(true);
        setErrorMessage(null);
        ref
          .current(trimmedProjectId, region)
          .then((result) => {
            if (!cancelled) {
              if (result.assigned && result.license) {
                setLicense(result.license);
                setErrorMessage(null);
                ref2.current?.(result.license);
              } else {
                setLicense(null);
                setErrorMessage(
                  result.errorMessage || "No license available for this project and location"
                );
                ref2.current?.(null);
              }
            }
          })
          .catch((error) => {
            if (!cancelled) {
              setLicense(null);
              setErrorMessage(
                error instanceof Error
                  ? error.message
                  : "Failed to inspect license for this project"
              );
              ref2.current?.(null);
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
      setLicense(null);
      setErrorMessage(null);
    }, [showRegionSelector, projectId, region]);
    return (
      <div
        className={`w-full box-border text-foreground ${fullWidth ? "flex flex-col" : "h-full flex flex-col items-center justify-center px-6 py-2 overflow-y-auto"}`}
      >
        <div className={`flex flex-col w-full gap-4 ${fullWidth ? "" : "max-w-md"}`}>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-foreground">
              Provide Google Cloud Project
            </label>
            <span className="text-sm text-muted-foreground">
              Your Antigravity use will be associated with provided project.
            </span>
            <input
              type="text"
              value={projectId}
              onChange={(event) => {
                onProjectChange?.(event.target.value);
                setErrorMessage(null);
                setLicense(null);
              }}
              placeholder="my-gcp-project"
              className="w-full px-3 py-2 bg-muted text-foreground placeholder:text-muted-foreground rounded-lg border border-border hover:border-border/80 transition-colors box-border mt-1"
            />
          </div>
          {projectId.trim() !== "" && showRegionSelector && (
            <>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">Choose Region</label>
                <div className="flex flex-col gap-1.5">
                  {GCP_LICENSE_REGIONS.map((item) => (
                    <label
                      key={item.id}
                      className={`flex items-center justify-between px-3 py-2 rounded-lg border cursor-pointer select-none transition-colors ${region === item.id ? "border-primary bg-primary/20" : "border-border hover:bg-primary/10"}`}
                    >
                      <span>{item.label}</span>
                      <input
                        type="radio"
                        name="region"
                        value={item.id}
                        checked={region === item.id}
                        onChange={() => {
                          onRegionChange?.(item.id);
                          setLicense(null);
                          setErrorMessage(null);
                        }}
                        className="accent-primary"
                      />
                    </label>
                  ))}
                </div>
              </div>
              {region !== "" && (
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-foreground">Select License</label>
                  <span className="text-sm text-muted-foreground mb-1">
                    Verify that these licenses were provided by your administrator and that you
                    trust the project ID before proceeding. Account activity and data may be logged
                    by your organization.
                  </span>
                  <div className="min-h-[76px] flex flex-col justify-center">
                    {isLoading ? (
                      <div className="flex items-center justify-center p-4 border border-border rounded-xl">
                        <LoadingSpinner size="sm" />
                      </div>
                    ) : license ? (
                      <GcpLicenseCard
                        license={license}
                        projectId={projectId}
                        isSelected={selectedLicense}
                        onSelect={() => {
                          if (license) {
                            onSelectLicense(license);
                          }
                        }}
                      />
                    ) : (
                      <div className="w-full p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-sm text-red-400 flex items-start gap-3">
                        <div className="flex-shrink-0 mt-0.5 text-red-400">
                          <SymbolIcon name="error" size={18} />
                        </div>
                        <div className="flex flex-col gap-1 text-red-400">
                          <span className="font-medium text-red-400">
                            {errorMessage || "No license available for this project and location"}
                          </span>
                          <span className="text-red-400">
                            Contact your administrator to set up Gemini Enterprise for this project
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    );
  };
  projects = [];
  emptyProjectSearchState = createProjectSearchState();
  ("use client");
  ComboboxRootContext = React.createContext(undefined);
  ComboboxFloatingContext = React.createContext(undefined);
  ComboboxItemsContext = React.createContext(undefined);
  ComboboxInputValueContext = React.createContext("");
  defaultIsItemEqualToValue = (item, value) => Object.is(item, value);
  ("use client");
  comboboxIdSelector = createBaseUiSelector((state) => state.id);
  comboboxLabelIdSelector = createBaseUiSelector((state) => state.labelId);
  createBaseUiSelector((state) => state.items);
  comboboxSelectedValueSelector = createBaseUiSelector((state) => state.selectedValue);
  comboboxHasMultiSelectionSelector = createBaseUiSelector((state) => {
    state = state.selectedValue;
    return Array.isArray(state) && state.length > 0;
  });
  comboboxHasSelectedValueSelector = createBaseUiSelector((state) => {
    var selectedValue = state.selectedValue;
    return selectedValue == null
      ? false
      : state.selectionMode === "multiple" && Array.isArray(selectedValue)
        ? selectedValue.length > 0
        : true;
  });
  createBaseUiSelector((state, b) => (b ? hasNullItemLabel(state.items) : false));
  selectComboboxOpen = createBaseUiSelector((state) => state.open);
  comboboxMountedSelector = createBaseUiSelector((state) => state.mounted);
  comboboxForceMountedSelector = createBaseUiSelector((state) => state.forceMounted);
  baseUiSelector = createBaseUiSelector((state) => state.inline);
  comboboxActiveIndexSelector = createBaseUiSelector((state) => state.activeIndex);
  comboboxSelectedIndexSelector = createBaseUiSelector((state) => state.selectedIndex);
  comboboxIsHighlightedSelector = createBaseUiSelector(
    (state, index) => state.activeIndex === index
  );
  comboboxIsSelectedSelector = createBaseUiSelector((state, itemValue) => {
    var isItemEqualToValue = state.isItemEqualToValue;
    state = state.selectedValue;
    return Array.isArray(state)
      ? state.some((item) => compareItemEquality(itemValue, item, isItemEqualToValue))
      : compareItemEquality(itemValue, state, isItemEqualToValue);
  });
  comboboxTransitionStatusSelector = createBaseUiSelector((state) => state.transitionStatus);
  comboboxPopupPropsSelector = createBaseUiSelector((state) => state.popupProps);
  comboboxInputPropsSelector = createBaseUiSelector((state) => state.inputProps);
  comboboxTriggerPropsSelector = createBaseUiSelector((state) => state.triggerProps);
  comboboxItemPropsSelector = createBaseUiSelector((state) => state.itemProps);
  comboboxPositionerSelector = createBaseUiSelector((state) => state.positionerElement);
  comboboxListElementSelector = createBaseUiSelector((state) => state.listElement);
  comboboxTriggerElementSelector = createBaseUiSelector((state) => state.triggerElement);
  comboboxInputElementSelector = createBaseUiSelector((state) => state.inputElement);
  comboboxInputGroupElementSelector = createBaseUiSelector((state) => state.inputGroupElement);
  comboboxPopupSideSelector = createBaseUiSelector((state) => state.popupSide);
  comboboxOpenMethodSelector = createBaseUiSelector((state) => state.openMethod);
  comboboxInputInsidePopupSelector = createBaseUiSelector((state) => state.inputInsidePopup);
  comboboxInputOwnsFormValueSelector = createBaseUiSelector((state) => state.inputOwnsFormValue);
  selectionModeSelector = createBaseUiSelector((state) => state.selectionMode);
  comboboxNameSelector = createBaseUiSelector((state) => state.name);
  comboboxFormSelector = createBaseUiSelector((state) => state.form);
  comboboxDisabledSelector = createBaseUiSelector((state) => state.disabled);
  comboboxReadOnlySelector = createBaseUiSelector((state) => state.readOnly);
  comboboxRequiredSelector = createBaseUiSelector((state) => state.required);
  comboboxGridSelector = createBaseUiSelector((state) => state.grid);
  comboboxVirtualizedSelector = createBaseUiSelector((state) => state.virtualized);
  createBaseUiSelector((state) => state.itemToStringLabel);
  comboboxIsItemEqualToValueSelector = createBaseUiSelector((state) => state.isItemEqualToValue);
  comboboxModalSelector = createBaseUiSelector((state) => state.modal);
  comboboxAutoHighlightSelector = createBaseUiSelector((state) => state.autoHighlight);
  createBaseUiSelector((state) => state.submitOnItemClick);
  DEFAULT_FIELD_STATE = {
    valid: null,
    touched: false,
    dirty: false,
    filled: false,
    focused: false,
  };
  state2 = {
    disabled: false,
    ...DEFAULT_FIELD_STATE,
  };
  stateAttributesMapping7 = {
    valid(valid) {
      return valid === null
        ? null
        : valid
          ? {
              ["data-valid"]: "",
            }
          : {
              ["data-invalid"]: "",
            };
    },
  };
  stateAttributesMapping4 = {
    ...stateAttributesMapping5,
    ...stateAttributesMapping7,
    popupSide: (popupSide) =>
      popupSide
        ? {
            "data-popup-side": popupSide,
          }
        : null,
    listEmpty: (listEmpty) =>
      listEmpty
        ? {
            "data-list-empty": "",
          }
        : null,
  };
  ("use client");
  value4 = {
    invalid: undefined,
    name: undefined,
    validityData: {
      state: {
        badInput: false,
        customError: false,
        patternMismatch: false,
        rangeOverflow: false,
        rangeUnderflow: false,
        stepMismatch: false,
        tooLong: false,
        tooShort: false,
        typeMismatch: false,
        valid: null,
        valueMissing: false,
      },
      errors: [],
      error: "",
      value: "",
      initialValue: null,
    },
    setValidityData: setOpen,
    disabled: undefined,
    touched: DEFAULT_FIELD_STATE.touched,
    setTouched: setOpen,
    dirty: DEFAULT_FIELD_STATE.dirty,
    setDirty: setOpen,
    filled: DEFAULT_FIELD_STATE.filled,
    setFilled: setOpen,
    focused: DEFAULT_FIELD_STATE.focused,
    setFocused: setOpen,
    validate: () => null,
    validationMode: "onSubmit",
    validationDebounceTime: 0,
    shouldValidateOnChange: () => false,
    state: state2,
    markedDirtyRef: {
      current: false,
    },
    registerFieldControl: setOpen,
    validation: {
      getValidationProps: (props = activeTriggerProps) => props,
      getInputValidationProps: (props = activeTriggerProps) => props,
      inputRef: {
        current: null,
      },
      commit: async () => {},
    },
  };
  FieldRootContext = React.createContext(value4);
  ("use client");
  ComboboxInputGroup = React.forwardRef(function (props, forwardedRef) {
    var { render: render, className: className, style: style, ...elementProps } = props,
      { state: state } = useFieldRootContext(),
      comboboxRootContext = useComboboxRootContext(),
      { filteredItems: filteredItems } = useComboboxItemsContext(),
      open = useBaseUiStore(
        comboboxRootContext,
        selectComboboxOpen,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore = useBaseUiStore(
        comboboxRootContext,
        comboboxMountedSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore2 = useBaseUiStore(
        comboboxRootContext,
        comboboxPopupSideSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore3 = useBaseUiStore(
        comboboxRootContext,
        comboboxPositionerSelector,
        undefined,
        undefined,
        undefined
      ),
      disabled = useBaseUiStore(
        comboboxRootContext,
        comboboxDisabledSelector,
        undefined,
        undefined,
        undefined
      ),
      readOnly = useBaseUiStore(
        comboboxRootContext,
        comboboxReadOnlySelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore4 = useBaseUiStore(
        comboboxRootContext,
        comboboxHasSelectedValueSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore5 = useBaseUiStore(
        comboboxRootContext,
        selectionModeSelector,
        undefined,
        undefined,
        undefined
      );
    state = {
      ...state,
      open: open,
      disabled: disabled,
      readOnly: readOnly,
      popupSide: baseUiStore && baseUiStore3 ? baseUiStore2 : null,
      listEmpty: filteredItems.length === 0,
      placeholder: baseUiStore5 === "none" ? false : !baseUiStore4,
    };
    filteredItems = useStableCallback((element) => {
      comboboxRootContext.set("inputGroupElement", element);
    });
    return useRenderElement("div", props, {
      ref: [forwardedRef, filteredItems],
      props: [
        {
          role: "group",
          onMouseDown(event) {
            handleComboboxGroupMouseDown(event, comboboxRootContext, disabled, readOnly, (target) =>
              contains(comboboxRootContext.state.chipsContainerRef.current, target)
            );
          },
        },
        elementProps,
      ],
      state: state,
      stateAttributesMapping: stateAttributesMapping4,
    });
  });
  ("use client");
  ("use client");
  ComboboxItemContext = React.createContext(undefined);
  ("use client");
  ComboboxRowContext = React.createContext(false);
  ("use client");
  ComboboxItem = React.memo(
    React.forwardRef(function (props, value2) {
      function commitSelection(nativeEvent) {
        function applySelection() {
          comboboxRootContext.state.handleSelection(nativeEvent, value);
        }
        if (comboboxRootContext.state.submitOnItemClick) {
          ReactDOM.flushSync(applySelection);
          comboboxRootContext.state.requestSubmit();
        } else {
          applySelection();
        }
      }
      var {
          render: render,
          className: className,
          style: style,
          value = null,
          index: index,
          disabled = false,
          nativeButton = false,
          ...elementProps
        } = props,
        ref = React.useRef(false),
        textRef = React.useRef(null),
        compositeListItem = useCompositeListItem({
          index: index,
          textRef: textRef,
          indexGuessBehavior: 1,
        }),
        comboboxRootContext = useComboboxRootContext(),
        context = React.useContext(ComboboxRowContext),
        { flatFilteredItems: flatFilteredItems, hasItems: hasItems } = useComboboxItemsContext(),
        baseUiStore = useBaseUiStore(
          comboboxRootContext,
          selectComboboxOpen,
          undefined,
          undefined,
          undefined
        ),
        baseUiStore2 = useBaseUiStore(
          comboboxRootContext,
          selectionModeSelector,
          undefined,
          undefined,
          undefined
        ),
        baseUiStore3 = useBaseUiStore(
          comboboxRootContext,
          comboboxReadOnlySelector,
          undefined,
          undefined,
          undefined
        ),
        baseUiStore4 = useBaseUiStore(
          comboboxRootContext,
          comboboxVirtualizedSelector,
          undefined,
          undefined,
          undefined
        ),
        baseUiStore5 = useBaseUiStore(
          comboboxRootContext,
          comboboxIsItemEqualToValueSelector,
          undefined,
          undefined,
          undefined
        ),
        isSelectable = baseUiStore2 !== "none",
        itemIndex =
          index ??
          (baseUiStore4
            ? findItemIndex(flatFilteredItems, value, baseUiStore5)
            : compositeListItem.index),
        isRegistered = compositeListItem.index !== -1,
        id = useBaseUiStore(
          comboboxRootContext,
          comboboxIdSelector,
          undefined,
          undefined,
          undefined
        ),
        highlighted = useBaseUiStore(
          comboboxRootContext,
          comboboxIsHighlightedSelector,
          itemIndex,
          undefined,
          undefined
        ),
        baseUiStore6 = useBaseUiStore(
          comboboxRootContext,
          comboboxIsSelectedSelector,
          value,
          undefined,
          undefined
        ),
        baseUiStore7 = useBaseUiStore(
          comboboxRootContext,
          comboboxItemPropsSelector,
          undefined,
          undefined,
          undefined
        ),
        ref2 = React.useRef(null);
      id = id != null && isRegistered ? `${id}-${itemIndex}` : undefined;
      var selected = baseUiStore6 && isSelectable;
      useIsoLayoutEffect(() => {
        if (isRegistered && (baseUiStore4 || index != null)) {
          var listElements = comboboxRootContext.state.listRef.current;
          listElements[itemIndex] = ref2.current;
          return () => {
            delete listElements[itemIndex];
          };
        }
      }, [isRegistered, baseUiStore4, itemIndex, index, comboboxRootContext]);
      useIsoLayoutEffect(() => {
        if (isRegistered && !hasItems) {
          var values = comboboxRootContext.state.valuesRef.current;
          values[itemIndex] = value;
          if (baseUiStore2 !== "none") {
            comboboxRootContext.state.allValuesRef.current.push(value);
          }
          return () => {
            delete values[itemIndex];
          };
        }
      }, [isRegistered, hasItems, itemIndex, value, comboboxRootContext, baseUiStore2]);
      useIsoLayoutEffect(() => {
        if (!baseUiStore) ref.current = false;
        else if (isRegistered && !hasItems) {
          var selectedValue = comboboxRootContext.state.selectedValue;
          selectedValue = Array.isArray(selectedValue)
            ? selectedValue[selectedValue.length - 1]
            : selectedValue;
          if (compareItemEquality(value, selectedValue, baseUiStore5)) {
            comboboxRootContext.set("selectedIndex", itemIndex);
          }
        }
      }, [
        isRegistered,
        hasItems,
        baseUiStore,
        comboboxRootContext,
        itemIndex,
        value,
        baseUiStore5,
      ]);
      var { getButtonProps: getButtonProps, buttonRef: buttonRef } = useButton({
        disabled: disabled,
        focusableWhenDisabled: true,
        native: nativeButton,
        composite: true,
      });
      props = useRenderElement("div", props, {
        ref: [buttonRef, value2, compositeListItem.ref, ref2],
        state: {
          disabled: disabled,
          selected: selected,
          highlighted: highlighted,
        },
        props: [
          baseUiStore7,
          {
            id: id,
            role: context ? "gridcell" : "option",
            "aria-selected": isSelectable ? selected : undefined,
            tabIndex: undefined,
            onPointerDownCapture(event) {
              ref.current = true;
              event.preventDefault();
            },
            onMouseDown(event) {
              event.preventDefault();
            },
            onClick(event) {
              if (!(disabled || baseUiStore3)) {
                commitSelection(event.nativeEvent);
              }
            },
            onMouseUp(event) {
              var wasPointerDown = ref.current;
              ref.current = false;
              if (!(
                disabled ||
                baseUiStore3 ||
                event.button !== 0 ||
                wasPointerDown ||
                !highlighted
              )) {
                commitSelection(event.nativeEvent);
              }
            },
          },
          elementProps,
          getButtonProps,
        ],
      });
      value2 = React.useMemo(
        () => ({
          selected: selected,
          textRef: textRef,
        }),
        [selected, textRef]
      );
      return <ComboboxItemContext.Provider value={value2}>{props}</ComboboxItemContext.Provider>;
    })
  );
  ("use client");
  value = Symbol("none");
  current2 = {
    value: value,
    index: -1,
  };
  collatorCache = new Map();
  ("use client");
  ("use client");
  ("use client");
  FormContext = React.createContext({
    formRef: {
      current: {
        fields: new Map(),
      },
    },
    errors: {},
    clearErrors: setOpen,
    validationMode: "onSubmit",
    submitAttemptedRef: {
      current: false,
    },
  });
  ("use client");
  LabelableContext = React.createContext({
    controlId: undefined,
    registerControlId: setOpen,
    labelId: undefined,
    setLabelId: setOpen,
    messageIds: [],
    setMessageIds: setOpen,
    getDescriptionProps: (props) => props,
  });
  ("use client");
  ("use client");
  ("use client");
  ("use client");
  ("use client");
  ComboboxTrigger = React.forwardRef(function (props, ref) {
    function onPointerDown(event) {
      pointerTypeRef.current = event.pointerType;
    }
    var {
        render: render,
        className: className,
        nativeButton = true,
        disabled: disabled2 = false,
        id: id,
        style: style,
        ...otherProps
      } = props,
      {
        state: state,
        disabled: disabled3,
        setTouched: setTouched,
        setFocused: setFocused,
        validationMode: validationMode,
        validation: validation,
      } = useFieldRootContext(),
      { labelId: labelId } = useLabelableContext(),
      comboboxRootContext = useComboboxRootContext(),
      { filteredItems: filteredItems } = useComboboxItemsContext(),
      baseUiStore = useBaseUiStore(
        comboboxRootContext,
        selectionModeSelector,
        undefined,
        undefined,
        undefined
      ),
      reference = useBaseUiStore(
        comboboxRootContext,
        comboboxDisabledSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore2 = useBaseUiStore(
        comboboxRootContext,
        comboboxReadOnlySelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore3 = useBaseUiStore(
        comboboxRootContext,
        comboboxRequiredSelector,
        undefined,
        undefined,
        undefined
      ),
      popupSide = useBaseUiStore(
        comboboxRootContext,
        comboboxMountedSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore4 = useBaseUiStore(
        comboboxRootContext,
        comboboxPopupSideSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore5 = useBaseUiStore(
        comboboxRootContext,
        comboboxPositionerSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore6 = useBaseUiStore(
        comboboxRootContext,
        comboboxListElementSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore7 = useBaseUiStore(
        comboboxRootContext,
        comboboxTriggerPropsSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore8 = useBaseUiStore(
        comboboxRootContext,
        comboboxTriggerElementSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore9 = useBaseUiStore(
        comboboxRootContext,
        comboboxInputInsidePopupSelector,
        undefined,
        undefined,
        undefined
      ),
      id2 = useBaseUiStore(
        comboboxRootContext,
        comboboxIdSelector,
        undefined,
        undefined,
        undefined
      ),
      comboboxLabelId = useBaseUiStore(
        comboboxRootContext,
        comboboxLabelIdSelector,
        undefined,
        undefined,
        undefined
      ),
      open = useBaseUiStore(
        comboboxRootContext,
        selectComboboxOpen,
        undefined,
        undefined,
        undefined
      ),
      selectedValue = useBaseUiStore(
        comboboxRootContext,
        comboboxSelectedValueSelector,
        undefined,
        undefined,
        undefined
      ),
      activeIndex = useBaseUiStore(
        comboboxRootContext,
        comboboxActiveIndexSelector,
        undefined,
        undefined,
        undefined
      ),
      selectedIndex = useBaseUiStore(
        comboboxRootContext,
        comboboxSelectedIndexSelector,
        undefined,
        undefined,
        undefined
      ),
      state2 = useBaseUiStore(
        comboboxRootContext,
        comboboxHasSelectedValueSelector,
        undefined,
        undefined,
        undefined
      ),
      comboboxFloatingContext = useComboboxFloatingContext(),
      context = React.useContext(ComboboxInputValueContext),
      timeout = useTimeout(),
      disabled = disabled3 || reference || disabled2;
    filteredItems = filteredItems.length === 0;
    popupSide = popupSide && baseUiStore5 ? baseUiStore4 : null;
    useLabelableId({
      id: baseUiStore9 ? id : undefined,
    });
    id2 = baseUiStore9 ? (id ?? id2) : id;
    labelId = labelId ?? comboboxLabelId;
    var pointerTypeRef = React.useRef(""),
      domReferenceElement = comboboxFloatingContext.useState("domReferenceElement");
    React.useEffect(() => {
      if (baseUiStore9 && baseUiStore8 && baseUiStore8 !== domReferenceElement) {
        comboboxFloatingContext.set("domReferenceElement", baseUiStore8);
      }
    }, [baseUiStore8, domReferenceElement, comboboxFloatingContext, baseUiStore9]);
    ({ reference: activeIndex } = useTypeahead(comboboxFloatingContext, {
      enabled: !open && !baseUiStore2 && !reference && baseUiStore === "single",
      listRef: comboboxRootContext.state.labelsRef,
      activeIndex: activeIndex,
      selectedIndex: selectedIndex,
      onMatch(index) {
        index = comboboxRootContext.state.valuesRef.current[index];
        if (index !== undefined) {
          comboboxRootContext.state.setSelectedValue(index, createChangeEventDetails("none"));
        }
      },
    }));
    ({ reference: reference } = useClick(comboboxFloatingContext, {
      enabled: !baseUiStore2 && !reference,
      event: "mousedown",
    }));
    var { buttonRef: buttonRef, getButtonProps: getButtonProps } = useButton({
      native: nativeButton,
      disabled: disabled,
    });
    state2 = {
      ...state,
      open: open,
      disabled: disabled,
      popupSide: popupSide,
      listEmpty: filteredItems,
      placeholder: baseUiStore === "none" ? false : !state2,
    };
    filteredItems = useStableCallback((element) => {
      comboboxRootContext.set("triggerElement", element);
    });
    return useRenderElement("button", props, {
      ref: [ref, buttonRef, filteredItems],
      state: state2,
      props: [
        baseUiStore7,
        reference,
        activeIndex,
        {
          id: id2,
          tabIndex: baseUiStore9 ? 0 : -1,
          role: baseUiStore9 ? "combobox" : undefined,
          "aria-expanded": open ? "true" : "false",
          "aria-haspopup": baseUiStore9 ? "dialog" : "listbox",
          "aria-controls": open ? baseUiStore6?.id : undefined,
          "aria-required": baseUiStore9 ? baseUiStore3 || undefined : undefined,
          "aria-labelledby": labelId,
          onPointerDown: onPointerDown,
          onPointerEnter: onPointerDown,
          onFocus() {
            setFocused(true);
            if (!(disabled || baseUiStore2)) {
              timeout.start(0, comboboxRootContext.state.forceMount);
            }
          },
          onBlur(event) {
            if (!contains(baseUiStore5, event.relatedTarget)) {
              setTouched(true);
              setFocused(false);
              if (validationMode === "onBlur") {
                validation.commit(baseUiStore === "none" ? context : selectedValue);
              }
            }
          },
          onMouseDown(event) {
            function handleMouseUp(mouseUpEvent) {
              if (baseUiStore8) {
                var target = getTarget(mouseUpEvent),
                  positionerElement = comboboxRootContext.state.positionerElement,
                  listElement = comboboxRootContext.state.listElement;
                if (!(
                  contains(baseUiStore8, target) ||
                  contains(positionerElement, target) ||
                  contains(listElement, target) ||
                  target === baseUiStore8
                )) {
                  target = getPseudoElementBounds(baseUiStore8);
                  positionerElement =
                    mouseUpEvent.clientY >= target.top - 2 &&
                    mouseUpEvent.clientY <= target.bottom + 2;
                  if (!(
                    mouseUpEvent.clientX >= target.left - 2 &&
                    mouseUpEvent.clientX <= target.right + 2 &&
                    positionerElement
                  )) {
                    comboboxRootContext.state.setOpen(
                      false,
                      createChangeEventDetails("cancel-open", mouseUpEvent)
                    );
                  }
                }
              }
            }
            if (!(disabled || baseUiStore2)) {
              if (!baseUiStore9) {
                comboboxFloatingContext.set("domReferenceElement", event.currentTarget);
              }
              comboboxRootContext.state.forceMount();
              if (pointerTypeRef.current !== "touch") {
                comboboxRootContext.state.inputRef.current?.focus();
                if (!baseUiStore9) {
                  event.preventDefault();
                }
              }
              if (!open) {
                event = getDocument(event.currentTarget);
                if (baseUiStore9) {
                  event.addEventListener("mouseup", handleMouseUp, {
                    once: true,
                  });
                }
              }
            }
          },
          onKeyDown(event) {
            if (!(
              disabled ||
              baseUiStore2 ||
              (event.key !== "ArrowDown" && event.key !== "ArrowUp")
            )) {
              stopEvent(event);
              comboboxRootContext.state.setOpen(
                true,
                createChangeEventDetails("list-navigation", event.nativeEvent)
              );
              comboboxRootContext.state.inputRef.current?.focus();
            }
          },
        },
        validation ? validation.getValidationProps(otherProps) : otherProps,
        getButtonProps,
      ],
      stateAttributesMapping: stateAttributesMapping4,
    });
  });
  ("use client");
  ("use client");
  ("use client");
  ComboboxPositionerContext = React.createContext(undefined);
  ("use client");
  React.forwardRef(function (props, ref) {
    var { render: render, className: className, style: style, ...otherProps } = props,
      state = useComboboxRootContext(),
      {
        arrowRef: arrowRef,
        side: side,
        align: align,
        arrowUncentered: arrowUncentered,
        arrowStyles: arrowStyles,
      } = useComboboxPositionerContext();
    state = {
      open: useBaseUiStore(state, selectComboboxOpen, undefined, undefined, undefined),
      side: side,
      align: align,
      uncentered: arrowUncentered,
    };
    return useRenderElement("div", props, {
      ref: [arrowRef, ref],
      stateAttributesMapping: stateAttributesMapping,
      state: state,
      props: {
        style: arrowStyles,
        "aria-hidden": true,
        ...otherProps,
      },
    });
  });
  ("use client");
  comboboxBackdropStateMapping = {
    ...stateAttributesMapping,
    ...stateAttributesMapping9,
  };
  React.forwardRef(function (props, ref) {
    var { render: render, className: className, style: style, ...otherProps } = props,
      transitionStatus = useComboboxRootContext(),
      open = useBaseUiStore(transitionStatus, selectComboboxOpen, undefined, undefined, undefined),
      baseUiStore = useBaseUiStore(
        transitionStatus,
        comboboxMountedSelector,
        undefined,
        undefined,
        undefined
      );
    transitionStatus = useBaseUiStore(
      transitionStatus,
      comboboxTransitionStatusSelector,
      undefined,
      undefined,
      undefined
    );
    return useRenderElement("div", props, {
      state: {
        open: open,
        transitionStatus: transitionStatus,
      },
      ref: ref,
      stateAttributesMapping: comboboxBackdropStateMapping,
      props: [
        {
          role: "presentation",
          hidden: !baseUiStore,
          style: {
            userSelect: "none",
            WebkitUserSelect: "none",
          },
        },
        otherProps,
      ],
    });
  });
  ("use client");
  comboboxClearStateMapping = {
    ...stateAttributesMapping9,
    ...stateAttributesMapping2,
  };
  React.forwardRef(function (props, ref) {
    var {
        render: render,
        className: className,
        disabled: disabled2 = false,
        nativeButton = true,
        keepMounted = false,
        style: style,
        ...otherProps
      } = props,
      { disabled: state } = useFieldRootContext(),
      comboboxRootContext = useComboboxRootContext(),
      baseUiStore = useBaseUiStore(
        comboboxRootContext,
        selectionModeSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore2 = useBaseUiStore(
        comboboxRootContext,
        comboboxDisabledSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore3 = useBaseUiStore(
        comboboxRootContext,
        comboboxReadOnlySelector,
        undefined,
        undefined,
        undefined
      ),
      open = useBaseUiStore(
        comboboxRootContext,
        selectComboboxOpen,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore4 = useBaseUiStore(
        comboboxRootContext,
        comboboxSelectedValueSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore5 = useBaseUiStore(
        comboboxRootContext,
        comboboxHasMultiSelectionSelector,
        undefined,
        undefined,
        undefined
      ),
      context = React.useContext(ComboboxInputValueContext),
      visible = false;
    visible =
      baseUiStore === "none"
        ? context !== ""
        : baseUiStore === "single"
          ? baseUiStore4 != null
          : baseUiStore5;
    var disabled = state || baseUiStore2 || disabled2,
      { buttonRef: buttonRef, getButtonProps: getButtonProps } = useButton({
        native: nativeButton,
        disabled: disabled,
      }),
      {
        mounted: mounted,
        transitionStatus: transitionStatus,
        setMounted: setMounted,
      } = useTransitionStatus(visible);
    state = {
      disabled: disabled,
      visible: visible,
      open: open,
      transitionStatus: transitionStatus,
    };
    useOpenChangeComplete({
      open: visible,
      ref: comboboxRootContext.state.clearRef,
      onComplete() {
        if (!visible) {
          setMounted(false);
        }
      },
    });
    props = useRenderElement("button", props, {
      state: state,
      ref: [ref, buttonRef, comboboxRootContext.state.clearRef],
      props: [
        {
          tabIndex: -1,
          children: "x",
          onMouseDown(event) {
            event.preventDefault();
          },
          onClick(event) {
            if (!disabled && !baseUiStore3) {
              var keyboardActiveRef = comboboxRootContext.state.keyboardActiveRef;
              comboboxRootContext.state.setInputValue(
                "",
                createChangeEventDetails("clear-press", event.nativeEvent)
              );
              if (baseUiStore !== "none") {
                comboboxRootContext.state.setSelectedValue(
                  Array.isArray(baseUiStore4) ? [] : null,
                  createChangeEventDetails("clear-press", event.nativeEvent)
                );
                comboboxRootContext.state.setIndices({
                  activeIndex: null,
                  selectedIndex: null,
                  type: keyboardActiveRef.current ? "keyboard" : "pointer",
                });
              } else {
                comboboxRootContext.state.setIndices({
                  activeIndex: null,
                  type: keyboardActiveRef.current ? "keyboard" : "pointer",
                });
              }
              comboboxRootContext.state.inputRef.current?.focus();
            }
          },
        },
        otherProps,
        getButtonProps,
      ],
      stateAttributesMapping: comboboxClearStateMapping,
    });
    return keepMounted || mounted ? props : null;
  });
  ("use client");
  ComboboxCollectionContext = React.createContext(null);
  ("use client");
  ("use client");
  ("use client");
  ComboboxEmpty = React.forwardRef(function (props, ref) {
    var {
        render: render,
        className: className,
        style: style,
        children: children,
        ...otherProps
      } = props,
      { filteredItems: filteredItems } = useComboboxItemsContext(),
      comboboxRootContext = useComboboxRootContext(),
      ariaLiveReannounce = useAriaLiveReannounce();
    return useRenderElement("div", props, {
      ref: [ref, comboboxRootContext.state.emptyRef, ariaLiveReannounce],
      props: [
        {
          children: filteredItems.length === 0 ? children : null,
          role: "status",
          "aria-live": "polite",
          "aria-atomic": true,
        },
        otherProps,
      ],
    });
  });
  ("use client");
  ComboboxGroupContext = React.createContext(undefined);
  ("use client");
  ComboboxGroupLabel = React.forwardRef(function (props, ref) {
    var { render: render, className: className, style: style, id: id, ...otherProps } = props,
      { setLabelId: setLabelId } = useComboboxGroupContext(),
      id2 = useBaseUiId(id);
    useIsoLayoutEffect(() => {
      setLabelId(id2);
      return () => {
        setLabelId(undefined);
      };
    }, [id2, setLabelId]);
    return useRenderElement("div", props, {
      ref: ref,
      props: [
        {
          id: id2,
        },
        otherProps,
      ],
    });
  });
  ("use client");
  ComboboxGroup = React.forwardRef(function (props, ref) {
    var { render: render, className: className, style: style, items: items, ...otherProps } = props,
      [labelId, setLabelId] = React.useState(),
      value = React.useMemo(
        () => ({
          labelId: labelId,
          setLabelId: setLabelId,
          items: items,
        }),
        [labelId, setLabelId, items]
      );
    props = useRenderElement("div", props, {
      ref: ref,
      props: [
        {
          role: "group",
          "aria-labelledby": labelId,
        },
        otherProps,
      ],
    });
    value = <ComboboxGroupContext.Provider value={value}>{props}</ComboboxGroupContext.Provider>;
    return items ? (
      <ComboboxCollectionProvider items={items}>{value}</ComboboxCollectionProvider>
    ) : (
      value
    );
  });
  ("use client");
  React.forwardRef(function (props, ref) {
    var { render: render, className: className, style: style, ...otherProps } = props;
    return useRenderElement("span", props, {
      ref: ref,
      props: [
        {
          "aria-hidden": true,
          children: "\u25bc",
        },
        otherProps,
      ],
    });
  });
  ("use client");
  ComboboxChipsContext = React.createContext(undefined);
  ("use client");
  ComboboxDismiss = React.forwardRef(function (props, ref) {
    var comboboxRootContext = useComboboxRootContext(),
      { buttonRef: buttonRef, getButtonProps: getButtonProps } = useButton({
        native: false,
      });
    ref = useMergedRefs(ref, buttonRef);
    var buttonProps = getButtonProps({
      onClick: function (event) {
        comboboxRootContext.state.setOpen(
          false,
          createChangeEventDetails("close-press", event.nativeEvent, event.currentTarget)
        );
      },
    });
    return (
      <span
        ref={ref}
        {...buttonProps}
        aria-label="Dismiss"
        tabIndex={undefined}
        style={visuallyHiddenInput}
      />
    );
  });
  ("use client");
  ComboboxInput = React.forwardRef(function (props, forwardedRef) {
    function getNextChipIndex(event) {
      if (context) {
        var nextIndex,
          highlightedChipIndex = context.highlightedChipIndex,
          length = context.chipsRef.current.length,
          forwardKey = direction === "rtl",
          backwardKey = forwardKey ? "ArrowRight" : "ArrowLeft";
        forwardKey = forwardKey ? "ArrowLeft" : "ArrowRight";
        if (highlightedChipIndex !== undefined) {
          if (event.key === backwardKey) {
            event.preventDefault();
            if (highlightedChipIndex > 0) nextIndex = highlightedChipIndex - 1;
            else nextIndex = undefined;
          } else if (event.key === forwardKey) {
            event.preventDefault();
            if (highlightedChipIndex < length - 1) nextIndex = highlightedChipIndex + 1;
            else nextIndex = undefined;
          } else if (event.key === "Backspace" || event.key === "Delete") {
            event.preventDefault();
            event =
              highlightedChipIndex >= baseUiStore.length - 1
                ? baseUiStore.length - 2
                : highlightedChipIndex;
            nextIndex = event >= 0 ? event : undefined;
            comboboxRootContext.state.setIndices({
              activeIndex: null,
              selectedIndex: null,
              type: "keyboard",
            });
          }
          return nextIndex;
        }
        if (
          event.key === backwardKey &&
          (event.currentTarget.selectionStart ?? 0) === 0 &&
          baseUiStore.length > 0
        ) {
          event.preventDefault();
          nextIndex = length > 0 ? length - 1 : undefined;
        } else {
          if (
            event.key === "Backspace" &&
            event.currentTarget.value === "" &&
            baseUiStore.length > 0
          ) {
            comboboxRootContext.state.setIndices({
              activeIndex: null,
              selectedIndex: null,
              type: "keyboard",
            });
            event.preventDefault();
          }
        }
        return nextIndex;
      }
    }
    var {
        render: render,
        className: className,
        disabled: disabled2 = false,
        id: id,
        style: style,
        ...otherProps
      } = props,
      {
        state: state,
        disabled: disabled3,
        setTouched: setTouched,
        setFocused: setFocused,
        validationMode: validationMode,
        validation: validation,
      } = useFieldRootContext(),
      { labelId: labelId } = useLabelableContext(),
      context = React.useContext(ComboboxChipsContext),
      isInsidePositioner = !!useComboboxPositionerContext(true),
      comboboxRootContext = useComboboxRootContext(),
      { filteredItems: filteredItems } = useComboboxItemsContext(),
      context2 = React.useContext(ComboboxInputValueContext),
      direction = useDirection(),
      baseUiStore2 = useBaseUiStore(
        comboboxRootContext,
        comboboxRequiredSelector,
        undefined,
        undefined,
        undefined
      ),
      comboboxDisabled = useBaseUiStore(
        comboboxRootContext,
        comboboxDisabledSelector,
        undefined,
        undefined,
        undefined
      ),
      readOnly = useBaseUiStore(
        comboboxRootContext,
        comboboxReadOnlySelector,
        undefined,
        undefined,
        undefined
      ),
      name = useBaseUiStore(
        comboboxRootContext,
        comboboxNameSelector,
        undefined,
        undefined,
        undefined
      ),
      form = useBaseUiStore(
        comboboxRootContext,
        comboboxFormSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore3 = useBaseUiStore(
        comboboxRootContext,
        selectionModeSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore4 = useBaseUiStore(
        comboboxRootContext,
        comboboxAutoHighlightSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore5 = useBaseUiStore(
        comboboxRootContext,
        comboboxInputPropsSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore6 = useBaseUiStore(
        comboboxRootContext,
        comboboxTriggerPropsSelector,
        undefined,
        undefined,
        undefined
      ),
      open = useBaseUiStore(
        comboboxRootContext,
        selectComboboxOpen,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore7 = useBaseUiStore(
        comboboxRootContext,
        comboboxMountedSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore = useBaseUiStore(
        comboboxRootContext,
        comboboxSelectedValueSelector,
        undefined,
        undefined,
        undefined
      ),
      popupSide = useBaseUiStore(
        comboboxRootContext,
        comboboxPopupSideSelector,
        undefined,
        undefined,
        undefined
      ),
      positionerElement = useBaseUiStore(
        comboboxRootContext,
        comboboxPositionerSelector,
        undefined,
        undefined,
        undefined
      ),
      id2 = useBaseUiStore(
        comboboxRootContext,
        comboboxIdSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore8 = useBaseUiStore(
        comboboxRootContext,
        baseUiSelector,
        undefined,
        undefined,
        undefined
      ),
      modal = useBaseUiStore(
        comboboxRootContext,
        comboboxModalSelector,
        undefined,
        undefined,
        undefined
      ),
      autoHighlightEnabled = !!baseUiStore4;
    popupSide = baseUiStore7 && positionerElement ? popupSide : null;
    var disabled = disabled3 || comboboxDisabled || disabled2;
    filteredItems = filteredItems.length === 0;
    comboboxDisabled = isInsidePositioner || baseUiStore8;
    modal = !comboboxDisabled || modal;
    id2 = useBaseUiId(id ?? (comboboxDisabled ? undefined : id2));
    labelId = labelId ?? undefined;
    comboboxDisabled = isInsidePositioner ? DEFAULT_FIELD_STATE : state;
    var [compositionValue, setCompositionValue] = React.useState(null),
      ref = React.useRef(false),
      ref2 = React.useRef(null),
      ref3 = React.useRef(false),
      inputOwnsFormValue = baseUiStore3 === "none" && !isInsidePositioner;
    positionerElement = useStableCallback((inputElement) => {
      var inputInsidePopup = isInsidePositioner || comboboxRootContext.state.inline;
      if (inputInsidePopup && !comboboxRootContext.state.hasInputValue) {
        comboboxRootContext.state.setInputValue("", createChangeEventDetails("none"));
      }
      comboboxRootContext.update({
        inputElement: inputElement,
        inputInsidePopup: inputInsidePopup,
        inputOwnsFormValue: inputOwnsFormValue,
      });
    });
    props = useRenderElement("input", props, {
      state: {
        ...comboboxDisabled,
        open: open,
        disabled: disabled,
        readOnly: readOnly,
        popupSide: popupSide,
        listEmpty: filteredItems,
      },
      ref: [forwardedRef, comboboxRootContext.state.inputRef, positionerElement],
      props: [
        baseUiStore5,
        baseUiStore6,
        {
          type: "text",
          value: props.value ?? compositionValue ?? context2,
          "aria-readonly": readOnly || undefined,
          "aria-required": baseUiStore2 || undefined,
          "aria-labelledby": labelId,
          disabled: disabled,
          readOnly: readOnly,
          required: baseUiStore3 === "none" ? baseUiStore2 : undefined,
          form: form,
          ...(inputOwnsFormValue &&
            name && {
              name: name,
            }),
          id: id2,
          onFocus() {
            setFocused(true);
            if (baseUiStore8 && ref3.current) {
              ref3.current = false;
              var activeIndex = ref2.current;
              if (
                activeIndex != null &&
                Object.hasOwn(comboboxRootContext.state.valuesRef.current, activeIndex)
              ) {
                comboboxRootContext.state.setIndices({
                  activeIndex: activeIndex,
                });
              }
            }
          },
          onBlur() {
            setTouched(true);
            setFocused(false);
            var activeIndex = comboboxRootContext.state.activeIndex;
            if (baseUiStore8 && activeIndex !== null && baseUiStore4 !== "always") {
              ref2.current = activeIndex;
              ref3.current = true;
              comboboxRootContext.state.setIndices({
                activeIndex: null,
              });
            }
            if (validationMode === "onBlur") {
              validation.commit(baseUiStore3 === "none" ? context2 : baseUiStore);
            }
          },
          onCompositionStart(event) {
            if (!isAndroid) {
              ref.current = true;
              setCompositionValue(event.currentTarget.value);
            }
          },
          onCompositionEnd(event) {
            ref.current = false;
            var value = event.currentTarget.value;
            setCompositionValue(null);
            comboboxRootContext.state.setInputValue(
              value,
              createChangeEventDetails("input-change", event.nativeEvent)
            );
          },
          onChange(event) {
            var inputType = event.nativeEvent.inputType;
            inputType = ref.current || !(!inputType || inputType === "insertReplacementText");
            if (ref.current) {
              var inputValue = event.currentTarget.value;
              setCompositionValue(inputValue);
              if (!(
                inputValue !== "" ||
                comboboxRootContext.state.openOnInputClick ||
                comboboxRootContext.state.inputInsidePopup
              )) {
                comboboxRootContext.state.setOpen(
                  false,
                  createChangeEventDetails("input-clear", event.nativeEvent)
                );
              }
              inputValue = inputValue.trim();
              var shouldAutoHighlight = autoHighlightEnabled && inputValue !== "";
              if (!readOnly && !disabled && inputValue && inputType) {
                comboboxRootContext.state.setOpen(
                  true,
                  createChangeEventDetails("input-change", event.nativeEvent)
                );
                if (!autoHighlightEnabled) {
                  comboboxRootContext.state.setIndices({
                    activeIndex: null,
                    selectedIndex: null,
                    type: comboboxRootContext.state.keyboardActiveRef.current
                      ? "keyboard"
                      : "pointer",
                  });
                }
              }
              if (open && comboboxRootContext.state.activeIndex !== null && !shouldAutoHighlight) {
                comboboxRootContext.state.setIndices({
                  activeIndex: null,
                  selectedIndex: null,
                  type: comboboxRootContext.state.keyboardActiveRef.current
                    ? "keyboard"
                    : "pointer",
                });
              }
            } else {
              comboboxRootContext.state.setInputValue(
                event.currentTarget.value,
                createChangeEventDetails("input-change", event.nativeEvent)
              );
              inputValue = event.currentTarget.value === "";
              shouldAutoHighlight = createChangeEventDetails("input-clear", event.nativeEvent);
              if (inputValue && !comboboxRootContext.state.inputInsidePopup) {
                if (baseUiStore3 === "single")
                  comboboxRootContext.state.setSelectedValue(null, shouldAutoHighlight);
                if (!comboboxRootContext.state.openOnInputClick)
                  comboboxRootContext.state.setOpen(false, shouldAutoHighlight);
              }
              inputValue = event.currentTarget.value.trim();
              if (!readOnly && !disabled && inputValue && inputType) {
                comboboxRootContext.state.setOpen(
                  true,
                  createChangeEventDetails("input-change", event.nativeEvent)
                );
                if (!autoHighlightEnabled)
                  comboboxRootContext.state.setIndices({
                    activeIndex: null,
                    selectedIndex: null,
                    type: comboboxRootContext.state.keyboardActiveRef.current
                      ? "keyboard"
                      : "pointer",
                  });
              }
              if (open && comboboxRootContext.state.activeIndex !== null && !autoHighlightEnabled)
                comboboxRootContext.state.setIndices({
                  activeIndex: null,
                  selectedIndex: null,
                  type: comboboxRootContext.state.keyboardActiveRef.current
                    ? "keyboard"
                    : "pointer",
                });
            }
          },
          onKeyDown(event) {
            if (!(
              disabled ||
              readOnly ||
              event.ctrlKey ||
              event.shiftKey ||
              event.altKey ||
              event.metaKey
            )) {
              comboboxRootContext.state.keyboardActiveRef.current = true;
              var current = event.currentTarget,
                maxScrollLeft = current.scrollWidth - current.clientWidth,
                isRtl = direction === "rtl";
              if (event.key === "Home") {
                stopEvent(event);
                event = isFirefox && isRtl ? current.value.length : 0;
                current.setSelectionRange(event, event);
                current.scrollLeft = 0;
              } else if (event.key === "End") {
                stopEvent(event);
                event = isFirefox && isRtl ? 0 : current.value.length;
                current.setSelectionRange(event, event);
                current.scrollLeft = isRtl ? -maxScrollLeft : maxScrollLeft;
              } else if (baseUiStore7 || event.key !== "Escape") {
                if (
                  context &&
                  event.key === "Backspace" &&
                  current.value === "" &&
                  context.highlightedChipIndex === undefined &&
                  Array.isArray(baseUiStore) &&
                  baseUiStore.length > 0
                ) {
                  current = context.chipsRef.current.length;
                  let lastChipIndex = current > 0 ? current - 1 : baseUiStore.length - 1;
                  current = baseUiStore.filter((item, index) => index !== lastChipIndex);
                  comboboxRootContext.state.setIndices({
                    activeIndex: null,
                    selectedIndex: null,
                    type: comboboxRootContext.state.keyboardActiveRef.current
                      ? "keyboard"
                      : "pointer",
                  });
                  comboboxRootContext.state.setSelectedValue(
                    current,
                    createChangeEventDetails("none", event.nativeEvent)
                  );
                } else {
                  current = context?.highlightedChipIndex !== undefined;
                  maxScrollLeft = getNextChipIndex(event);
                  context?.setHighlightedChipIndex(maxScrollLeft);
                  if (maxScrollLeft !== undefined)
                    context?.chipsRef.current[maxScrollLeft]?.focus();
                  else if (current) comboboxRootContext.state.inputRef.current?.focus();
                  if (event.which !== 229 && event.key === "Enter" && open) {
                    maxScrollLeft = comboboxRootContext.state.activeIndex;
                    current = event.nativeEvent;
                    if (maxScrollLeft === null) {
                      if (!baseUiStore8)
                        comboboxRootContext.state.setOpen(
                          false,
                          createChangeEventDetails("none", current)
                        );
                    } else {
                      stopEvent(event);
                      if ((event = comboboxRootContext.state.listRef.current[maxScrollLeft])) {
                        comboboxRootContext.state.selectionEventRef.current = current;
                        event.click();
                        comboboxRootContext.state.selectionEventRef.current = null;
                      }
                    }
                  }
                }
              } else {
                current =
                  baseUiStore3 === "multiple" && Array.isArray(baseUiStore)
                    ? baseUiStore.length === 0
                    : baseUiStore === null;
                maxScrollLeft = createChangeEventDetails("escape-key", event.nativeEvent);
                isRtl = baseUiStore3 === "multiple" ? [] : null;
                comboboxRootContext.state.setInputValue("", maxScrollLeft);
                comboboxRootContext.state.setSelectedValue(isRtl, maxScrollLeft);
                if (!(
                  current ||
                  comboboxRootContext.state.inline ||
                  maxScrollLeft.isPropagationAllowed
                ))
                  event.stopPropagation();
              }
            }
          },
          onPointerMove() {
            comboboxRootContext.state.keyboardActiveRef.current = false;
          },
          onPointerDown() {
            comboboxRootContext.state.keyboardActiveRef.current = false;
          },
        },
        isInsidePositioner || !validation ? otherProps : validation.getValidationProps(otherProps),
      ],
      stateAttributesMapping: stateAttributesMapping4,
    });
    props = isInsidePositioner ? (
      <FieldRootContext.Provider value={value4}>{props}</FieldRootContext.Provider>
    ) : (
      props
    );
    return (
      <>
        {open && modal && <ComboboxDismiss ref={comboboxRootContext.state.startDismissRef} />}
        {props}
      </>
    );
  });
  ("use client");
  ComboboxList = React.forwardRef(function (props, ref) {
    var {
        render: render,
        className: className,
        style: style,
        children: children,
        ...otherProps
      } = props,
      comboboxRootContext = useComboboxRootContext(),
      id = useComboboxFloatingContext(),
      isInsidePositioner = !!useComboboxPositionerContext(true),
      { filteredItems: filteredItems, hasItems: hasItems } = useComboboxItemsContext(),
      selectionMode = useBaseUiStore(
        comboboxRootContext,
        selectionModeSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore = useBaseUiStore(
        comboboxRootContext,
        comboboxGridSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore2 = useBaseUiStore(
        comboboxRootContext,
        comboboxPopupPropsSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore3 = useBaseUiStore(
        comboboxRootContext,
        comboboxVirtualizedSelector,
        undefined,
        undefined,
        undefined
      );
    selectionMode = selectionMode === "multiple";
    var empty = filteredItems.length === 0,
      stableCallback = useStableCallback((element) => {
        comboboxRootContext.set("positionerElement", element);
      }),
      stableCallback2 = useStableCallback((element) => {
        comboboxRootContext.set("listElement", element);
      }),
      children2 = React.useMemo(
        () =>
          typeof children === "function" ? (
            <ComboboxCollection>{children}</ComboboxCollection>
          ) : (
            children
          ),
        [children]
      );
    empty = {
      empty: empty,
    };
    id = id.useState("floatingId");
    props = useRenderElement("div", props, {
      state: empty,
      ref: [ref, stableCallback2, isInsidePositioner ? null : stableCallback],
      props: [
        baseUiStore2,
        {
          children: children2,
          tabIndex: -1,
          id: id,
          role: baseUiStore ? "grid" : "listbox",
          "aria-multiselectable": selectionMode ? "true" : undefined,
          onKeyDown(current) {
            if (
              !comboboxRootContext.state.disabled &&
              !comboboxRootContext.state.readOnly &&
              current.key === "Enter"
            ) {
              var activeIndex = comboboxRootContext.state.activeIndex;
              if (
                activeIndex != null &&
                (stopEvent(current),
                (current = current.nativeEvent),
                (activeIndex = comboboxRootContext.state.listRef.current[activeIndex]))
              ) {
                comboboxRootContext.state.selectionEventRef.current = current;
                activeIndex.click();
                comboboxRootContext.state.selectionEventRef.current = null;
              }
            }
          },
          onKeyDownCapture() {
            comboboxRootContext.state.keyboardActiveRef.current = true;
          },
          onPointerMoveCapture() {
            comboboxRootContext.state.keyboardActiveRef.current = false;
          },
        },
        otherProps,
      ],
    });
    return baseUiStore3 ? (
      props
    ) : (
      <CompositeList
        elementsRef={comboboxRootContext.state.listRef}
        labelsRef={hasItems ? undefined : comboboxRootContext.state.labelsRef}
      >
        {props}
      </CompositeList>
    );
  });
  ("use client");
  comboboxPopupStateAttributesMapping = {
    ...stateAttributesMapping,
    ...stateAttributesMapping9,
  };
  ComboboxPopup = React.forwardRef(function (props, ref) {
    var {
        render: render,
        className: className,
        style: style,
        initialFocus: initialFocus,
        finalFocus: finalFocus,
        ...otherProps
      } = props,
      comboboxRootContext = useComboboxRootContext(),
      comboboxPositionerContext = useComboboxPositionerContext(),
      context = useComboboxFloatingContext(),
      { filteredItems: filteredItems } = useComboboxItemsContext(),
      baseUiStore = useBaseUiStore(
        comboboxRootContext,
        comboboxMountedSelector,
        undefined,
        undefined,
        undefined
      ),
      open = useBaseUiStore(
        comboboxRootContext,
        selectComboboxOpen,
        undefined,
        undefined,
        undefined
      ),
      openInteractionType = useBaseUiStore(
        comboboxRootContext,
        comboboxOpenMethodSelector,
        undefined,
        undefined,
        undefined
      ),
      transitionStatus = useBaseUiStore(
        comboboxRootContext,
        comboboxTransitionStatusSelector,
        undefined,
        undefined,
        undefined
      ),
      modal = useBaseUiStore(
        comboboxRootContext,
        comboboxInputInsidePopupSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore2 = useBaseUiStore(
        comboboxRootContext,
        comboboxInputElementSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore3 = useBaseUiStore(
        comboboxRootContext,
        comboboxModalSelector,
        undefined,
        undefined,
        undefined
      );
    filteredItems = filteredItems.length === 0;
    useOpenChangeComplete({
      open: open,
      ref: comboboxRootContext.state.popupRef,
      onComplete() {
        if (open) comboboxRootContext.state.onOpenChangeComplete(true);
      },
    });
    props = useRenderElement("div", props, {
      state: {
        open: open,
        side: comboboxPositionerContext.side,
        align: comboboxPositionerContext.align,
        anchorHidden: comboboxPositionerContext.anchorHidden,
        transitionStatus: transitionStatus,
        empty: filteredItems,
      },
      ref: [ref, comboboxRootContext.state.popupRef],
      props: [
        {
          role: modal ? "dialog" : "presentation",
          tabIndex: -1,
          onFocus(event) {
            var target = getTarget(event.nativeEvent);
            if (!(
              openInteractionType === "touch" ||
              (!contains(comboboxRootContext.state.listElement, target) &&
                target !== event.currentTarget)
            )) {
              comboboxRootContext.state.inputRef.current?.focus();
            }
          },
        },
        getDisabledMountTransitionStyles(transitionStatus),
        otherProps,
      ],
      stateAttributesMapping: comboboxPopupStateAttributesMapping,
    });
    ref = modal
      ? (interactionType) =>
          interactionType === "touch" ? comboboxRootContext.state.popupRef.current : baseUiStore2
      : false;
    var returnFocus;
    if (finalFocus != null) {
      returnFocus = finalFocus;
    } else {
      returnFocus = modal ? undefined : false;
    }
    modal = !modal || baseUiStore3;
    return (
      <FloatingFocusManager
        context={context}
        disabled={!baseUiStore}
        modal={modal}
        openInteractionType={openInteractionType}
        initialFocus={initialFocus === undefined ? ref : initialFocus}
        returnFocus={returnFocus}
        getInsideElements={() => [
          comboboxRootContext.state.startDismissRef.current,
          comboboxRootContext.state.endDismissRef.current,
        ]}
      >
        <>
          {props}
          {modal && <ComboboxDismiss ref={comboboxRootContext.state.endDismissRef} />}
        </>
      </FloatingFocusManager>
    );
  });
  ("use client");
  ComboboxPortalContext = React.createContext(undefined);
  ("use client");
  ComboboxPortal = React.forwardRef(function (props, ref) {
    var { keepMounted = false, ...otherProps } = props,
      comboboxRootContext = useComboboxRootContext();
    props = useBaseUiStore(
      comboboxRootContext,
      comboboxMountedSelector,
      undefined,
      undefined,
      undefined
    );
    comboboxRootContext = useBaseUiStore(
      comboboxRootContext,
      comboboxForceMountedSelector,
      undefined,
      undefined,
      undefined
    );
    return props || keepMounted || comboboxRootContext ? (
      <ComboboxPortalContext.Provider value={keepMounted}>
        <FloatingPortal ref={ref} {...otherProps} />
      </ComboboxPortalContext.Provider>
    ) : null;
  });
  ("use client");
  ComboboxPositioner = React.forwardRef(function (componentProps, ref) {
    var {
        render: render,
        className: className,
        anchor: anchor,
        positionMethod = "absolute",
        side = "bottom",
        align = "center",
        sideOffset = 0,
        alignOffset = 0,
        collisionBoundary = "clipping-ancestors",
        collisionPadding = 5,
        arrowPadding = 5,
        sticky = false,
        disableAnchorTracking = false,
        collisionAvoidance = DROPDOWN_COLLISION_AVOIDANCE,
        style: style,
        ...props
      } = componentProps,
      comboboxRootContext = useComboboxRootContext(),
      { filteredItems: filteredItems } = useComboboxItemsContext(),
      floatingRootContext = useComboboxFloatingContext(),
      keepMounted = useComboboxPortalContext(),
      baseUiStore = useBaseUiStore(
        comboboxRootContext,
        comboboxModalSelector,
        undefined,
        undefined,
        undefined
      ),
      open = useBaseUiStore(
        comboboxRootContext,
        selectComboboxOpen,
        undefined,
        undefined,
        undefined
      ),
      mounted = useBaseUiStore(
        comboboxRootContext,
        comboboxMountedSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore2 = useBaseUiStore(
        comboboxRootContext,
        comboboxOpenMethodSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore3 = useBaseUiStore(
        comboboxRootContext,
        comboboxPositionerSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore4 = useBaseUiStore(
        comboboxRootContext,
        comboboxTriggerElementSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore5 = useBaseUiStore(
        comboboxRootContext,
        comboboxInputElementSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore6 = useBaseUiStore(
        comboboxRootContext,
        comboboxInputGroupElementSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore7 = useBaseUiStore(
        comboboxRootContext,
        comboboxInputInsidePopupSelector,
        undefined,
        undefined,
        undefined
      ),
      transitionStatus = useBaseUiStore(
        comboboxRootContext,
        comboboxTransitionStatusSelector,
        undefined,
        undefined,
        undefined
      );
    filteredItems = filteredItems.length === 0;
    var value = useAnchorPositioning({
      anchor: anchor ?? (baseUiStore7 ? baseUiStore4 : (baseUiStore6 ?? baseUiStore5)),
      floatingRootContext: floatingRootContext,
      positionMethod: positionMethod,
      mounted: mounted,
      side: side,
      sideOffset: sideOffset,
      align: align,
      alignOffset: alignOffset,
      arrowPadding: arrowPadding,
      collisionBoundary: collisionBoundary,
      collisionPadding: collisionPadding,
      sticky: sticky,
      disableAnchorTracking: disableAnchorTracking,
      keepMounted: keepMounted,
      collisionAvoidance: collisionAvoidance,
      lazyFlip: true,
    });
    useAnchoredPopupScrollLock(
      open && baseUiStore,
      baseUiStore2 === "touch",
      baseUiStore3,
      baseUiStore4
    );
    floatingRootContext = {
      open: open,
      side: value.side,
      align: value.align,
      anchorHidden: value.anchorHidden,
      empty: filteredItems,
    };
    useIsoLayoutEffect(() => {
      comboboxRootContext.set("popupSide", value.side);
    }, [comboboxRootContext, value.side]);
    keepMounted = useStableCallback((element) => {
      comboboxRootContext.set("positionerElement", element);
    });
    componentProps = usePositioner(componentProps, floatingRootContext, {
      styles: value.positionerStyles,
      transitionStatus: transitionStatus,
      props: props,
      refs: [ref, keepMounted],
      hidden: !mounted,
      inert: !open,
    });
    return (
      <ComboboxPositionerContext.Provider value={value}>
        {mounted && baseUiStore && (
          <InternalBackdrop
            inert={inertValue(!open)}
            cutout={baseUiStore6 ?? baseUiStore5 ?? baseUiStore4}
          />
        )}
        {componentProps}
      </ComboboxPositionerContext.Provider>
    );
  });
  ("use client");
  React.forwardRef(function (props, ref) {
    var { render: render, className: className, style: style, ...otherProps } = props;
    props = useRenderElement("div", props, {
      ref: ref,
      props: [
        {
          role: "row",
        },
        otherProps,
      ],
    });
    return <ComboboxRowContext.Provider value>{props}</ComboboxRowContext.Provider>;
  });
  ("use client");
  React.forwardRef(function (props, ref) {
    var {
        render: render,
        className: className,
        style: style,
        children: children,
        ...otherProps
      } = props,
      ariaLiveReannounce = useAriaLiveReannounce();
    return useRenderElement("div", props, {
      ref: [ref, ariaLiveReannounce],
      props: [
        {
          children: children,
          role: "status",
          "aria-live": "polite",
          "aria-atomic": true,
        },
        otherProps,
      ],
    });
  });
  COMBOBOX_CONTROL_ATTR = {
    ["data-combobox-control"]: "",
  };
  EMPTY_GCP_PROJECT_OPTIONS = [];
  GcpProjectSelector = ({
    projectId = "",
    region = "",
    onProjectChange: onProjectChange,
    onRegionChange: onRegionChange,
    showRegionSelector = false,
    fullWidth = false,
  }) => {
    var htmlFor = React.useId(),
      id = React.useId(),
      id2 = React.useId(),
      name = React.useId();
    return (
      <div
        className={`w-full box-border text-foreground ${fullWidth ? "flex flex-col" : "h-full flex flex-col items-center justify-center px-6 py-2 overflow-y-auto"}`}
      >
        <div className={`flex flex-col w-full gap-4 ${fullWidth ? "" : "max-w-md"}`}>
          <div className="flex flex-col gap-1">
            <label htmlFor={htmlFor} className="text-sm font-medium text-foreground">
              Provide Google Cloud Project
            </label>
            <span id={id} className="text-sm text-muted-foreground">
              Your Antigravity use will be associated with provided project. Make sure you trust the
              project ID before proceeding. Account activity and data may be logged by your
              organization.
            </span>
            <GcpProjectDiscoveryCombobox
              id={htmlFor}
              ariaDescribedBy={id}
              value={projectId}
              onValueChange={(newProjectId) => {
                onProjectChange?.(newProjectId);
              }}
              placeholder="my-gcp-project"
              className="mt-1"
            />
          </div>
          {projectId.trim() !== "" && showRegionSelector && (
            <div role="radiogroup" aria-labelledby={id2} className="flex flex-col gap-1.5">
              <label id={id2} className="text-sm font-medium text-foreground">
                Choose Region
              </label>
              <div className="flex flex-col gap-1.5">
                {GCP_LICENSE_REGIONS.map((item) => (
                  <label
                    key={item.id}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg border cursor-pointer select-none transition-colors ${region === item.id ? "border-primary bg-primary/20" : "border-border hover:bg-primary/10"}`}
                  >
                    <span>{item.label}</span>
                    <input
                      type="radio"
                      name={name}
                      value={item.id}
                      checked={region === item.id}
                      onChange={() => {
                        onRegionChange?.(item.id);
                      }}
                      className="accent-primary"
                    />
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };
  BillingModelSelector = ({
    licenses: licenses,
    selectedLicense = null,
    onSelectLicense: onSelectLicense,
    onSelectOther: onSelectOther,
    isOtherLicense = false,
    hideHeader = false,
    fullWidth = false,
    billingModel = "enterprise",
    onBillingModelChange: onBillingModelChange,
    projectId = "",
    region = "",
    onProjectChange: onProjectChange,
    onRegionChange: onRegionChange,
    onInspectAutoAssign: onInspectAutoAssign,
    showRegionSelector = false,
  }) => {
    var showProjectSelector = isOtherLicense || licenses.length === 0;
    isOtherLicense = billingModel === "enterprise" && showProjectSelector ? region : "";
    var {
      scrollRef: scrollRef,
      scrollElement: scrollElement,
      overflow: overflow,
      onScroll: handleScroll,
    } = useScrollOverflow();
    React.useEffect(() => {
      if (
        scrollElement &&
        (billingModel === "paygo" || showProjectSelector) &&
        showRegionSelector
      ) {
        scrollElement.scrollTo({
          top: scrollElement.scrollHeight,
          behavior: "smooth",
        });
      }
    }, [scrollElement, billingModel, showProjectSelector, showRegionSelector, isOtherLicense]);
    isOtherLicense =
      overflow.top && overflow.bottom
        ? {
            maskImage:
              "linear-gradient(to bottom, transparent, black 16px, black calc(100% - 16px), transparent)",
          }
        : overflow.top
          ? {
              maskImage: "linear-gradient(to bottom, transparent, black 16px)",
            }
          : overflow.bottom
            ? {
                maskImage: "linear-gradient(to bottom, black calc(100% - 16px), transparent)",
              }
            : undefined;
    var handleClick = () => {
      onSelectOther?.();
    };
    return (
      <div
        className={`w-full min-h-0 box-border text-foreground ${fullWidth ? "flex flex-col" : "flex flex-col items-center justify-center px-6 py-2"}`}
      >
        <div className={`flex flex-col w-full min-h-0 ${fullWidth ? "" : "items-center max-w-md"}`}>
          <div className="w-full flex flex-col items-center shrink-0">
            {!hideHeader && (
              <div className="font-medium mb-4 text-lg text-center select-none">
                Select Billing Model
              </div>
            )}
            <div
              className="grid grid-cols-2 gap-3 w-full mb-4"
              role="radiogroup"
              aria-label="Billing model"
            >
              {[
                {
                  id: "enterprise",
                  icon: "spark",
                  title: "Subscription",
                  desc: "Use Antigravity through your Gemini subscription.",
                },
                {
                  id: "paygo",
                  icon: "cloud",
                  title: "Pay As You Go",
                  desc: "Pay only for the tokens you use, billed through Gemini platform.",
                },
              ].map(({ id: id, icon: icon, title: title, desc: desc }) => (
                <div
                  key={id}
                  role="radio"
                  tabIndex={0}
                  aria-checked={billingModel === id}
                  onClick={() => {
                    onBillingModelChange?.(id);
                  }}
                  onKeyDown={createActivateKeyHandler(() => {
                    onBillingModelChange?.(id);
                  })}
                  className={`flex flex-col p-3 rounded-xl border cursor-pointer select-none transition-all duration-200 ${billingModel === id ? "border-primary bg-primary/10 ring-1 ring-primary" : "border-border bg-card hover:bg-secondary"}`}
                >
                  <div className="text-foreground">
                    <SymbolIcon name={icon} size={18} />
                  </div>
                  <div className="font-medium text-foreground mt-1.5 leading-normal">{title}</div>
                  <div className="text-sm text-muted-foreground mt-0.5 leading-snug">{desc}</div>
                </div>
              ))}
            </div>
          </div>
          {billingModel === "enterprise" ? (
            showProjectSelector ? (
              <div className="w-full min-h-0 flex flex-col">
                <div
                  ref={scrollRef}
                  onScroll={handleScroll}
                  style={isOtherLicense}
                  className="w-full min-h-0 overflow-y-auto p-0.5 pr-1"
                >
                  <GcpProjectLicenseSelector
                    fullWidth
                    projectId={projectId}
                    region={region}
                    selectedLicense={selectedLicense}
                    onProjectChange={onProjectChange}
                    onRegionChange={onRegionChange}
                    onInspectAutoAssign={
                      onInspectAutoAssign ||
                      (async () => ({
                        assigned: false,
                        errorMessage: "Not configured",
                      }))
                    }
                    onSelectLicense={onSelectLicense}
                    showRegionSelector={showRegionSelector}
                  />
                </div>
              </div>
            ) : (
              <div className="w-full min-h-0 flex flex-col">
                <div className="shrink-0">
                  <div className="font-medium text-foreground mb-1 select-none">
                    Choose a Subscription
                  </div>
                  <p className="text-sm text-muted-foreground mb-2 leading-relaxed select-none">
                    Verify that these licenses were provided by your administrator and that you
                    trust the project ID before proceeding. Account activity and data may be logged
                    by your organization.
                  </p>
                </div>
                <div
                  ref={scrollRef}
                  onScroll={handleScroll}
                  style={isOtherLicense}
                  className="w-full flex flex-col gap-2.5 min-h-0 overflow-y-auto p-0.5 pr-1 my-1"
                  role="radiogroup"
                  aria-label="Available licenses"
                >
                  {licenses.map((item, index) => {
                    var isSelected =
                      selectedLicense != null &&
                      selectedLicense.userTier === item.userTier &&
                      selectedLicense.projectId === item.projectId &&
                      (selectedLicense.location || "") === (item.location || "");
                    return (
                      <div
                        key={`${item.userTier}-${item.projectId}-${index}`}
                        role="radio"
                        tabIndex={0}
                        aria-checked={isSelected}
                        onClick={() => {
                          onSelectLicense(item);
                        }}
                        onKeyDown={createActivateKeyHandler(() => {
                          onSelectLicense(item);
                        })}
                        className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer select-none transition-all duration-200 ${isSelected ? "border-primary bg-primary/10 ring-1 ring-primary" : "border-border bg-card hover:bg-secondary"}`}
                      >
                        <div
                          className={`w-9 h-9 flex items-center justify-center rounded-lg text-foreground flex-shrink-0 ${isSelected ? "bg-primary/20" : "bg-muted"}`}
                        >
                          <SymbolIcon name="spark" size={18} />
                        </div>
                        <div className="flex flex-col flex-grow">
                          <span className="text-base leading-normal">
                            <span className="font-medium">
                              {item.tierDisplayName || item.userTier}
                              {item.projectId ? " - " : ""}
                            </span>
                            {item.projectId ? (
                              <span className="text-muted-foreground">{item.projectId}</span>
                            ) : null}
                          </span>
                          <span className="text-sm text-muted-foreground mt-0.5 leading-normal">
                            {"Location: "}
                            {item.location || "Global"}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="w-full border-t border-border mt-2 pt-1.5 shrink-0">
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={handleClick}
                    onKeyDown={createActivateKeyHandler(handleClick)}
                    className="w-full flex items-center justify-between py-1.5 px-2 rounded-lg hover:bg-primary/20 cursor-pointer select-none transition-all duration-200 text-muted-foreground hover:text-foreground"
                  >
                    <span className="font-normal">Other License</span>
                    <SymbolIcon name="arrow_forward" size={16} className="text-muted-foreground" />
                  </div>
                </div>
              </div>
            )
          ) : (
            <div className="w-full min-h-0 flex flex-col">
              <div
                ref={scrollRef}
                onScroll={handleScroll}
                style={isOtherLicense}
                className="w-full min-h-0 overflow-y-auto p-0.5 pr-1"
              >
                <GcpProjectSelector
                  fullWidth
                  projectId={projectId}
                  region={region}
                  onProjectChange={onProjectChange}
                  onRegionChange={onRegionChange}
                  showRegionSelector={showRegionSelector}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };
  pendingSensitivityLevel = null;
  sensitivityLevelListeners = new Set();
  useUserAccountSettings = (updateTelemetrySettings = {}) => {
    var {
        autoFetch = true,
        defaultTelemetryOnError = false,
        defaultMarketingOnError = false,
      } = updateTelemetrySettings,
      [isTelemetryEnabled, setIsTelemetryEnabled] = React.useState(defaultTelemetryOnError),
      [marketingEmailsEnabled, setMarketingEmailsEnabled] = React.useState(defaultMarketingOnError),
      [isForceDisabled, setIsForceDisabled] = React.useState(false),
      [isLoading, setIsLoading] = React.useState(autoFetch),
      cloudCodeService = useCloudCodeService(),
      selector = useSelector(selectUserStatus),
      userDataCollectionForceDisabled =
        isForceDisabled || !!selector?.userDataCollectionForceDisabled,
      dispatch = useDispatch(),
      ref = React.useRef(create(UserSettingsSchema2)),
      recordError = useRecordError(),
      onTelemetrySettingChanged = useFeatureManager().get("settings")?.onTelemetrySettingChanged,
      ref2 = React.useRef(defaultTelemetryOnError),
      ref3 = React.useRef(defaultMarketingOnError),
      ref4 = React.useRef(0),
      ref5 = React.useRef(0),
      ref6 = React.useRef(0),
      ref7 = React.useRef(0),
      ref8 = React.useRef(0),
      fetchUserSettings = React.useCallback(async () => {
        let fetchSeq = ++ref6.current,
          telemetryUpdateSeq = ref7.current,
          marketingUpdateSeq = ref8.current;
        setIsLoading(true);
        try {
          let userAccountSettings = await cloudCodeService.getUserAccountSettings();
          if (fetchSeq === ref6.current) {
            if (telemetryUpdateSeq === ref7.current) {
              let telemetryEnabled =
                (userAccountSettings.telemetryEnabled ?? false) &&
                !userAccountSettings.userDataCollectionForceDisabled;
              ref2.current = telemetryEnabled;
              ref.current.telemetryEnabled = telemetryEnabled;
              ref.current.userDataCollectionForceDisabled =
                userAccountSettings.userDataCollectionForceDisabled;
              setIsTelemetryEnabled(telemetryEnabled);
              setIsForceDisabled(userAccountSettings.userDataCollectionForceDisabled);
              onTelemetrySettingChanged?.(telemetryEnabled);
            }
            if (marketingUpdateSeq === ref8.current) {
              let marketingEmailsEnabled = userAccountSettings.marketingEmailsEnabled ?? false;
              ref3.current = marketingEmailsEnabled;
              ref.current.marketingEmailsEnabled = marketingEmailsEnabled;
              setMarketingEmailsEnabled(marketingEmailsEnabled);
            }
          }
        } catch (error) {
          undefined;
          if (fetchSeq === ref6.current) {
            recordError(uiErrorIds.USER_SETTINGS_FETCH_FAILED, error);
            if (telemetryUpdateSeq === ref7.current) {
              let current = defaultTelemetryOnError && !ref.current.userDataCollectionForceDisabled;
              ref2.current = current;
              ref.current.telemetryEnabled = current;
              setIsTelemetryEnabled(current);
            }
            if (marketingUpdateSeq === ref8.current) {
              ref3.current = defaultMarketingOnError;
              ref.current.marketingEmailsEnabled = defaultMarketingOnError;
              setMarketingEmailsEnabled(defaultMarketingOnError);
            }
          }
        } finally {
          if (fetchSeq === ref6.current) {
            setIsLoading(false);
          }
        }
      }, [
        cloudCodeService,
        defaultTelemetryOnError,
        defaultMarketingOnError,
        onTelemetrySettingChanged,
        recordError,
      ]);
    updateTelemetrySettings = React.useCallback(
      async (telemetryEnabled2) => {
        if (!userDataCollectionForceDisabled) {
          var current = ++ref7.current;
          setIsTelemetryEnabled(telemetryEnabled2);
          try {
            let settingsRequest = create(UserSettingsSchema2, {
                telemetryEnabled: telemetryEnabled2,
                marketingEmailsEnabled: ref.current.marketingEmailsEnabled,
                userDataCollectionForceDisabled: ref.current.userDataCollectionForceDisabled,
              }),
              updatedSettings = await cloudCodeService.setUserAccountSettings(settingsRequest),
              telemetryEnabled =
                (updatedSettings.telemetryEnabled ?? false) &&
                !updatedSettings.userDataCollectionForceDisabled;
            if (current >= ref4.current) {
              ref4.current = current;
              ref2.current = telemetryEnabled;
              ref.current.telemetryEnabled = telemetryEnabled;
              ref.current.userDataCollectionForceDisabled =
                updatedSettings.userDataCollectionForceDisabled;
            }
            if (current === ref7.current) {
              setIsTelemetryEnabled(telemetryEnabled);
              setIsForceDisabled(updatedSettings.userDataCollectionForceDisabled);
              let nextUserStatus = create(codeiumCommonPb.UserStatusSchema, {
                ...selector,
                disableTelemetry: !telemetryEnabled,
                userDataCollectionForceDisabled: updatedSettings.userDataCollectionForceDisabled,
              });
              dispatch(setUserStatus(nextUserStatus));
              setSensitivityLevel(null);
              onTelemetrySettingChanged?.(telemetryEnabled);
            }
          } catch (error) {
            undefined;
            if (current === ref7.current) {
              recordError(uiErrorIds.USER_SETTINGS_UPDATE_FAILED, error);
              setIsTelemetryEnabled(ref2.current);
            }
          }
        }
      },
      [
        cloudCodeService,
        dispatch,
        userDataCollectionForceDisabled,
        onTelemetrySettingChanged,
        recordError,
        selector,
      ]
    );
    var updateMarketingEmailSettings = React.useCallback(
      async (marketingEmailsEnabled2) => {
        if (!userDataCollectionForceDisabled) {
          var current = ++ref8.current;
          setMarketingEmailsEnabled(marketingEmailsEnabled2);
          try {
            let settingsRequest = create(UserSettingsSchema2, {
                telemetryEnabled: ref.current.telemetryEnabled,
                marketingEmailsEnabled: marketingEmailsEnabled2,
                userDataCollectionForceDisabled: ref.current.userDataCollectionForceDisabled,
              }),
              marketingEmailsEnabled =
                (await cloudCodeService.setUserAccountSettings(settingsRequest))
                  .marketingEmailsEnabled ?? false;
            if (current >= ref5.current) {
              ref5.current = current;
              ref3.current = marketingEmailsEnabled;
              ref.current.marketingEmailsEnabled = marketingEmailsEnabled;
            }
            if (current === ref8.current) {
              setMarketingEmailsEnabled(marketingEmailsEnabled);
            }
          } catch (error) {
            undefined;
            if (current === ref8.current) {
              recordError(uiErrorIds.USER_SETTINGS_UPDATE_FAILED, error);
              setMarketingEmailsEnabled(ref3.current);
            }
          }
        }
      },
      [cloudCodeService, userDataCollectionForceDisabled, recordError]
    );
    React.useEffect(() => {
      if (autoFetch) {
        fetchUserSettings();
      }
    }, [autoFetch, fetchUserSettings]);
    return {
      telemetryEnabled: isTelemetryEnabled && !userDataCollectionForceDisabled,
      marketingEmailsEnabled: marketingEmailsEnabled,
      userDataCollectionForceDisabled: userDataCollectionForceDisabled,
      isLoading: isLoading,
      updateTelemetrySettings: updateTelemetrySettings,
      updateMarketingEmailSettings: updateMarketingEmailSettings,
      fetchUserSettings: fetchUserSettings,
    };
  };
  APP_NAME = localize("app.name", "Antigravity");
  localize("app.description", "Google Antigravity - Experience liftoff");
  AccountSettingsPage = ({ isActive: isActive } = {}) => {
    var authService = useAgentManagerServicesContext().core.authService,
      { registerInteraction: registerInteraction } = useAgentServiceContext(),
      recordError = useRecordError(),
      agentWindowConfig = useAgentWindowConfig(),
      selector = useSelector(selectUserStatus),
      isEnterpriseGateway = useSelector(selectCurrentAuthState),
      state = isEnterpriseGateway?.state ?? "signedOut",
      isGcpTos = isEnterpriseGateway?.context.isGcpTos ?? false,
      project = isEnterpriseGateway?.context.project,
      userSettings = useUserAccountSettings(),
      featureManager = useFeatureManager(),
      isSettingVisible = useIsSettingVisible(),
      deleteAllUserData = useSettingsFeature(),
      content = featureManager.get("isRemoteControl") ?? false,
      closeSettings = deleteAllUserData.useCloseSettings(),
      cloudCodeService = useCloudCodeService();
    deleteAllUserData = cloudCodeService?.deleteAllUserData?.bind(cloudCodeService);
    cloudCodeService =
      useObservableState(cloudCodeService?.deleteAllUserDataAvailableProvider) ?? true;
    var focusAgentPanel = useFocusAgentPanel(),
      { openUrlInSystemBrowser: openUrlInSystemBrowser } = useOpenUrlHandlers(),
      id = featureManager.get("loginOptions");
    featureManager = id?.enableBusinessLogin ?? true;
    var isAdcRestricted = id?.allowAdcLicenseManagement ?? false,
      [showLicenseSelection, setShowLicenseSelection] = React.useState(false),
      [isSigningOut, setIsSigningOut] = React.useState(false);
    id = React.useId();
    isEnterpriseGateway = isEnterpriseGateway?.context.authMode === 5;
    var isAdc = selector?.isAdc ?? false;
    isAdcRestricted = isAdc && !isAdcRestricted;
    content = content
      ? "You cannot sign out from Remote Control. Please sign out on your local application."
      : isAdcRestricted
        ? "You are logged in using Application Default Credentials (ADC). To log out, undo any changes to ~/.gemini/config/config.json (or unset AGY_ADC_AUTH if launched from terminal) and restart the application."
        : isAdc
          ? "You are logged in using environment credentials and cannot sign out from the application."
          : undefined;
    var planDescription = isEnterpriseGateway
        ? "Enterprise Gateway"
        : selector && selector.userTier?.description,
      upgradeSubscriptionText = selector?.userTier?.upgradeSubscriptionText || "",
      referralInviteUri = state === "signedIn" ? selector?.userTier?.referralInviteUri : undefined,
      registerReferralInteraction = React.useCallback(
        async (interactionType) => {
          if (registerInteraction)
            try {
              let interaction = create(InteractionSchema, {
                interactionData: {
                  case: "g1ReferralInteraction",
                  value: create(G1ReferralInteractionSchema, {
                    surface: 1,
                    interactionType: interactionType,
                  }),
                },
              });
              await registerInteraction(interaction);
            } catch (error) {
              undefined;
              recordError(uiErrorIds.G1_REFERRAL_INTERACTION_REGISTER_FAILED, error);
            }
        },
        [registerInteraction, recordError]
      ),
      shouldTrackReferralView =
        !!isActive && !showLicenseSelection && !!referralInviteUri && !!registerInteraction,
      ref = React.useRef(false);
    React.useEffect(() => {
      if (!shouldTrackReferralView) ref.current = false;
      else if (!ref.current) {
        var timeoutId = setTimeout(() => {
          ref.current = true;
          registerReferralInteraction(1);
        }, 0);
        return () => {
          clearTimeout(timeoutId);
        };
      }
    }, [shouldTrackReferralView, registerReferralInteraction]);
    var needsLicenseOrProject = state === "licensePicker" || state === "projectPicker";
    isActive = state === "signedIn" || needsLicenseOrProject || !!selector?.email;
    needsLicenseOrProject =
      !isEnterpriseGateway &&
      (needsLicenseOrProject || (isActive && !planDescription && state !== "signedIn"));
    var showMarketingEmails = !agentWindowConfig.product.isGoogleInternal && !isGcpTos,
      showGeneralSection = isActive && !isEnterpriseGateway,
      showPlanRow = state === "signedIn" && (!!planDescription || (isGcpTos && !!project));
    return showLicenseSelection ? (
      <LicenseSelectionPage
        onBack={() => {
          setShowLicenseSelection(false);
        }}
      />
    ) : (
      <SettingsPageLayout
        title="Account"
        description="Manage your plan, credentials, and general preferences."
      >
        {showGeneralSection && (
          <SettingsSection title="General">
            <SettingsCard>
              <TelemetrySettingRow
                label="Enable Telemetry"
                description={`When toggled on, ${agentWindowConfig.product.nameShort} collects usage data to help Google enhance performance and features.`}
                userSettings={userSettings}
                disabled={isGcpTos}
              />
              {showMarketingEmails && (
                <MarketingEmailsSettingRow
                  label="Marketing Emails"
                  description={`Receive product updates, tips, and promotions from Google ${agentWindowConfig.product.nameShort} via email.`}
                  userSettings={userSettings}
                />
              )}
            </SettingsCard>
          </SettingsSection>
        )}
        {(showPlanRow ||
          !!referralInviteUri ||
          needsLicenseOrProject ||
          isSettingVisible("antigravity.section.authChange")) && (
          <SettingsSection title="Account">
            <SettingsCard>
              {showPlanRow && (
                <SettingsRow
                  label={
                    <div className="font-medium">
                      {planDescription ? `Your Plan: ${planDescription}` : "Your Plan"}
                      {isAdc && " (ADC)"}
                    </div>
                  }
                  description={
                    isEnterpriseGateway ? (
                      "Authenticated via Enterprise Gateway"
                    ) : isGcpTos && project ? (
                      <>
                        <span className="text-foreground">
                          {"Project ID: "}
                          {project}
                        </span>
                        {upgradeSubscriptionText && (
                          <>
                            <br />
                            {upgradeSubscriptionText}
                          </>
                        )}
                      </>
                    ) : (
                      upgradeSubscriptionText
                    )
                  }
                  rightElement={
                    isEnterpriseGateway || isAdcRestricted ? undefined : featureManager &&
                      isGcpTos ? (
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          setShowLicenseSelection(true);
                        }}
                      >
                        Manage
                      </Button>
                    ) : selector?.userTier?.upgradeSubscriptionUri ? (
                      <a
                        href={setUrlSearchParam(
                          selector.userTier.upgradeSubscriptionUri,
                          "utm_campaign",
                          "ARGON_SETTINGS_PAGE"
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="select-none rounded px-3 py-1 font-medium transition-colors cursor-pointer bg-primary text-primary-foreground hover:bg-primary/90"
                      >
                        {selector.userTier?.upgradeButtonText || "Upgrade"}
                      </a>
                    ) : undefined
                  }
                />
              )}
              {referralInviteUri && (
                <SettingsRow
                  label="Google One Referral"
                  description="Share your referral link with friends"
                  rightElement={
                    <Button
                      variant="secondary"
                      size="sm"
                      data-testid="g1-referral-invite-button"
                      onClick={() => {
                        openUrlInSystemBrowser(referralInviteUri);
                        registerReferralInteraction(2);
                      }}
                    >
                      Invite a Friend
                    </Button>
                  }
                />
              )}
              {needsLicenseOrProject && (
                <SettingsRow
                  label={
                    <div className="font-medium">
                      {state === "projectPicker" ? "Project Required" : "License Required"}
                    </div>
                  }
                  description={
                    state === "projectPicker"
                      ? "A Google Cloud project is required to use Antigravity."
                      : "A license or project selection is required to use Antigravity."
                  }
                  rightElement={
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => {
                        setShowLicenseSelection(true);
                      }}
                    >
                      {state === "projectPicker" ? "Select Project" : "Manage License"}
                    </Button>
                  }
                />
              )}
              {isSettingVisible("antigravity.section.authChange") &&
                (isEnterpriseGateway ? (
                  <SettingsRow label="Email" description="Managed by Enterprise Gateway" />
                ) : isActive ? (
                  <SettingsRow
                    label="Email"
                    description={selector?.email}
                    rightElement={
                      <span data-tooltip-id={id} tabIndex={content ? 0 : undefined}>
                        <Button
                          variant="secondary"
                          size="sm"
                          disabled={!!content || isSigningOut}
                          onClick={async () => {
                            setIsSigningOut(true);
                            try {
                              await authService.logout();
                            } finally {
                              undefined;
                              setIsSigningOut(false);
                            }
                          }}
                        >
                          {isSigningOut ? "Signing Out..." : "Sign Out"}
                        </Button>
                        <CompactTooltipBaseUi id={id} content={content} />
                      </span>
                    }
                  />
                ) : (
                  <SettingsRow
                    label="Not Signed In"
                    description={
                      focusAgentPanel
                        ? `Sign in from the ${APP_NAME} panel.`
                        : `Sign in to use ${APP_NAME}!`
                    }
                    rightElement={
                      focusAgentPanel ? (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => {
                            closeSettings();
                            focusAgentPanel();
                          }}
                        >
                          {"Open "}
                          {APP_NAME}
                          {" panel"}
                        </Button>
                      ) : (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => {
                            closeSettings();
                            authService.showLoginFlow();
                          }}
                        >
                          Sign In
                        </Button>
                      )
                    }
                  />
                ))}
            </SettingsCard>
          </SettingsSection>
        )}
        {deleteAllUserData && cloudCodeService && (
          <DeleteRemoteAgentsDataSection deleteAllUserData={deleteAllUserData} />
        )}
        {isSettingVisible("antigravity.section.termsOfService") && (
          <div className="text-sm text-muted-foreground mt-auto pt-4">
            {"By using this app, you agree to its"}{" "}
            <a
              href={
                isGcpTos ? "https://cloud.google.com/terms" : "https://antigravity.google/terms"
              }
              className="text-link hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              Terms of Service
            </a>
          </div>
        )}
      </SettingsPageLayout>
    );
  };
  falseStateProvider = createStaticObservable(false);
  defaultUpdateLevelObservable = createStaticObservable(0);
  defaultVersionObservable = createStaticObservable("");
  useManualUpdateNudge = () => {
    var manualUpdateNudgeFeature = useFeatureManager().get("manualUpdateNudgeFeature"),
      shouldShow = useStoreState(manualUpdateNudgeFeature?.shouldShow ?? falseStateProvider),
      isUpdating = useStoreState(manualUpdateNudgeFeature?.isUpdating ?? falseStateProvider),
      showFallbackInstructions = useStoreState(
        manualUpdateNudgeFeature?.showFallbackInstructions ?? falseStateProvider
      ),
      updateLevel = useStoreState(
        manualUpdateNudgeFeature?.updateLevel ?? defaultUpdateLevelObservable
      ),
      currentVersion = useStoreState(
        manualUpdateNudgeFeature?.currentVersion ?? defaultVersionObservable
      );
    return {
      shouldShow: shouldShow,
      isUpdating: isUpdating,
      showFallbackInstructions: showFallbackInstructions,
      dismissFallbackInstructions: manualUpdateNudgeFeature?.dismissFallbackInstructions,
      updateLevel: updateLevel,
      currentVersion: currentVersion,
      fallbackInstructionsComponent:
        manualUpdateNudgeFeature?.fallbackInstructionsComponent ?? null,
      onUpdate: manualUpdateNudgeFeature?.onUpdate,
    };
  };
  NotificationSettingsSection = ({ title = "Notifications" }) => {
    var notificationService = useAgentManagerServicesContext().core.notificationService,
      handleClick = React.useCallback(async () => {
        await notificationService.openPreferences();
      }, [notificationService]);
    return (
      <SettingsSection title={title}>
        <SettingsCard>
          <SettingsCardContent>
            <div className="flex items-center justify-between gap-8">
              <div className="flex-1">
                <div className="font-medium">Notification Settings</div>
                <div className="text-sm text-muted-foreground mt-0.5">
                  {
                    "To modify notification settings, open your operating system's system preferences."
                  }
                </div>
              </div>
              <Button variant="secondary" size="sm" onClick={handleClick}>
                Open System Preferences
              </Button>
            </div>
          </SettingsCardContent>
        </SettingsCard>
      </SettingsSection>
    );
  };
  TextInputSettingRow = ({
    label: label,
    description: description,
    placeholder: placeholder,
    type = "string",
    value: value,
    onChange: onChange,
    disabled: disabled,
    onFocus: onFocus,
    onBlur: onBlur,
    compact = false,
    onKeyDown: onKeyDown,
    multiline: multiline,
    rows = 4,
    footer: footer,
    unpadded: unpadded,
  }) => {
    var handleChange = (event) => {
        onChange(event.target.value);
      },
      style = {
        fontSize: "12px",
        borderRadius: "4px",
        padding: "4px 8px",
      };
    type = (
      <input
        type={type === "number" ? "number" : "text"}
        value={value}
        aria-label={label}
        onChange={handleChange}
        onFocus={onFocus}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        disabled={disabled}
        className={joinClassNames(
          "agy-field",
          "placeholder:text-placeholder focus:!outline-none focus:!ring-0 transition-all !border !border-border !bg-muted disabled:opacity-50 !shadow-none",
          compact ? "w-[120px]" : "w-full mt-1"
        )}
        style={style}
      />
    );
    placeholder = (
      <textarea
        value={value}
        aria-label={label}
        onChange={handleChange}
        onFocus={onFocus}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        disabled={disabled}
        rows={rows}
        className={joinClassNames(
          "agy-textarea",
          "placeholder:text-placeholder focus:!outline-none focus:!ring-0 transition-all !border !border-border !bg-muted disabled:opacity-50 !shadow-none",
          "w-full resize-y font-mono"
        )}
        style={style}
      />
    );
    return (
      <SettingsRow
        label={label}
        description={description}
        unpadded={unpadded}
        alignItems={multiline || footer ? "start" : "center"}
        rightElement={!multiline && compact ? type : undefined}
        extraContent={
          multiline ? (
            <>
              {placeholder}
              {footer}
            </>
          ) : compact ? (
            footer
          ) : (
            <>
              {type}
              {footer}
            </>
          )
        }
      />
    );
  };
  PreferenceTextSetting = ({
    settingKey: settingKey,
    label: label,
    description: description,
    placeholder: placeholder,
    type = "string",
    min: min,
    max: max,
    compact = false,
    multiline: multiline,
    rows: rows,
    unpadded: unpadded,
  }) => {
    var { logEvent: logEvent } = useLogEvent(),
      settingsState = useSettingsState(),
      handleChange = usePrefValueStrict(settingKey),
      savePrefValue = React.useCallback(
        (nextValue) => {
          settingsState.setPrefValue(settingKey, nextValue);
        },
        [settingsState, settingKey]
      ),
      {
        value: value,
        setValue: setValue,
        save: save,
        onFocus: onFocus,
        onBlur: onBlur,
      } = useDebouncedInputSave(String(handleChange ?? ""), savePrefValue);
    handleChange = React.useCallback(
      (inputValue) => {
        setValue(inputValue);
        var valueToSave = inputValue;
        if (type === "number") {
          inputValue = parseInt(inputValue, 10);
          if (isNaN(inputValue)) return;
          valueToSave = Math.max(min ?? inputValue, Math.min(max ?? inputValue, inputValue));
        }
        logEvent("SETTING_CHANGED", {
          extra: {
            setting: label,
          },
        });
        save(valueToSave);
      },
      [setValue, save, logEvent, label, type, min, max]
    );
    return (
      <TextInputSettingRow
        label={label}
        description={description}
        placeholder={placeholder}
        type={type}
        value={value}
        onChange={handleChange}
        onFocus={onFocus}
        onBlur={onBlur}
        compact={compact}
        multiline={multiline}
        rows={rows}
        unpadded={unpadded}
      />
    );
  };
  DEFAULT_REMOTE_CONTROL_STATE = {
    loading: false,
    enabled: false,
  };
  QR_EXP_TABLE = Array(256);
  QR_LOG_TABLE = Array(256);
  for (let a = 0; a < 8; a++) QR_EXP_TABLE[a] = 1 << a;
  for (let a = 8; a < 256; a++)
    QR_EXP_TABLE[a] =
      QR_EXP_TABLE[a - 4] ^ QR_EXP_TABLE[a - 5] ^ QR_EXP_TABLE[a - 6] ^ QR_EXP_TABLE[a - 8];
  for (let a = 0; a < 255; a++) QR_LOG_TABLE[QR_EXP_TABLE[a]] = a;
  QRPolynomial = class QrPolynomialImpl {
    constructor(coeffs, shift) {
      for (var offset = 0; offset < coeffs.length && coeffs[offset] === 0;) offset++;
      this.num = Array(coeffs.length - offset + shift);
      for (shift = 0; shift < coeffs.length - offset; shift++)
        this.num[shift] = coeffs[shift + offset];
    }
    get(index) {
      return this.num[index];
    }
    getLength() {
      return this.num.length;
    }
    multiply(other) {
      var product = Array(this.getLength() + other.getLength() - 1).fill(0);
      for (let c = 0; c < this.getLength(); c++)
        for (let d = 0; d < other.getLength(); d++)
          product[c + d] ^= gexp(glog(this.get(c)) + glog(other.get(d)));
      return new QrPolynomialImpl(product, 0);
    }
    mod(divisor) {
      if (this.getLength() - divisor.getLength() < 0) return this;
      var logRatio = glog(this.get(0)) - glog(divisor.get(0)),
        remainder = this.num.slice();
      for (let d = 0; d < divisor.getLength(); d++)
        remainder[d] ^= gexp(glog(divisor.get(d)) + logRatio);
      return new QrPolynomialImpl(remainder, 0).mod(divisor);
    }
  };
  QRBitBuffer = class QrBitBufferImpl {
    constructor() {
      this.buffer = [];
      this.length = 0;
    }
    put(value, bitLength) {
      for (let c = 0; c < bitLength; c++)
        putQrBit(this, ((value >>> (bitLength - c - 1)) & 1) === 1);
    }
  };
  QR_RS_BLOCK_TABLE = [
    [1, 26, 19],
    [1, 26, 16],
    [1, 26, 13],
    [1, 26, 9],
    [1, 44, 34],
    [1, 44, 28],
    [1, 44, 22],
    [1, 44, 16],
    [1, 70, 55],
    [1, 70, 44],
    [2, 35, 17],
    [2, 35, 13],
    [1, 100, 80],
    [2, 50, 32],
    [2, 50, 24],
    [4, 25, 9],
    [1, 134, 108],
    [2, 67, 43],
    [2, 33, 15, 2, 34, 16],
    [2, 33, 11, 2, 34, 12],
    [2, 86, 68],
    [4, 43, 27],
    [4, 43, 19],
    [4, 43, 15],
    [2, 98, 78],
    [4, 49, 31],
    [2, 32, 14, 4, 33, 15],
    [4, 39, 13, 1, 40, 14],
    [2, 121, 97],
    [2, 60, 38, 2, 61, 39],
    [4, 40, 18, 2, 41, 19],
    [4, 40, 14, 2, 41, 15],
    [2, 146, 116],
    [3, 58, 36, 2, 59, 37],
    [4, 36, 16, 4, 37, 17],
    [4, 36, 12, 4, 37, 13],
    [2, 86, 68, 2, 87, 69],
    [4, 69, 43, 1, 70, 44],
    [6, 43, 19, 2, 44, 20],
    [6, 43, 15, 2, 44, 16],
    [4, 101, 81],
    [1, 80, 50, 4, 81, 51],
    [4, 50, 22, 4, 51, 23],
    [3, 36, 12, 8, 37, 13],
    [2, 116, 92, 2, 117, 93],
    [6, 58, 36, 2, 59, 37],
    [4, 46, 20, 6, 47, 21],
    [7, 42, 14, 4, 43, 15],
    [4, 133, 107],
    [8, 59, 37, 1, 60, 38],
    [8, 44, 20, 4, 45, 21],
    [12, 33, 11, 4, 34, 12],
    [3, 145, 115, 1, 146, 116],
    [4, 64, 40, 5, 65, 41],
    [11, 36, 16, 5, 37, 17],
    [11, 36, 12, 5, 37, 13],
    [5, 109, 87, 1, 110, 88],
    [5, 65, 41, 5, 66, 42],
    [5, 54, 24, 7, 55, 25],
    [11, 36, 12, 7, 37, 13],
    [5, 122, 98, 1, 123, 99],
    [7, 73, 45, 3, 74, 46],
    [15, 43, 19, 2, 44, 20],
    [3, 45, 15, 13, 46, 16],
    [1, 135, 107, 5, 136, 108],
    [10, 74, 46, 1, 75, 47],
    [1, 50, 22, 15, 51, 23],
    [2, 42, 14, 17, 43, 15],
    [5, 150, 120, 1, 151, 121],
    [9, 69, 43, 4, 70, 44],
    [17, 50, 22, 1, 51, 23],
    [2, 42, 14, 19, 43, 15],
    [3, 141, 113, 4, 142, 114],
    [3, 70, 44, 11, 71, 45],
    [17, 47, 21, 4, 48, 22],
    [9, 39, 13, 16, 40, 14],
    [3, 135, 107, 5, 136, 108],
    [3, 67, 41, 13, 68, 42],
    [15, 54, 24, 5, 55, 25],
    [15, 43, 15, 10, 44, 16],
    [4, 144, 116, 4, 145, 117],
    [17, 68, 42],
    [17, 50, 22, 6, 51, 23],
    [19, 46, 16, 6, 47, 17],
    [2, 139, 111, 7, 140, 112],
    [17, 74, 46],
    [7, 54, 24, 16, 55, 25],
    [34, 37, 13],
    [4, 151, 121, 5, 152, 122],
    [4, 75, 47, 14, 76, 48],
    [11, 54, 24, 14, 55, 25],
    [16, 45, 15, 14, 46, 16],
    [6, 147, 117, 4, 148, 118],
    [6, 73, 45, 14, 74, 46],
    [11, 54, 24, 16, 55, 25],
    [30, 46, 16, 2, 47, 17],
    [8, 132, 106, 4, 133, 107],
    [8, 75, 47, 13, 76, 48],
    [7, 54, 24, 22, 55, 25],
    [22, 45, 15, 13, 46, 16],
    [10, 142, 114, 2, 143, 115],
    [19, 74, 46, 4, 75, 47],
    [28, 50, 22, 6, 51, 23],
    [33, 46, 16, 4, 47, 17],
    [8, 152, 122, 4, 153, 123],
    [22, 73, 45, 3, 74, 46],
    [8, 53, 23, 26, 54, 24],
    [12, 45, 15, 28, 46, 16],
    [3, 147, 117, 10, 148, 118],
    [3, 73, 45, 23, 74, 46],
    [4, 54, 24, 31, 55, 25],
    [11, 45, 15, 31, 46, 16],
    [7, 146, 116, 7, 147, 117],
    [21, 73, 45, 7, 74, 46],
    [1, 53, 23, 37, 54, 24],
    [19, 45, 15, 26, 46, 16],
    [5, 145, 115, 10, 146, 116],
    [19, 75, 47, 10, 76, 48],
    [15, 54, 24, 25, 55, 25],
    [23, 45, 15, 25, 46, 16],
    [13, 145, 115, 3, 146, 116],
    [2, 74, 46, 29, 75, 47],
    [42, 54, 24, 1, 55, 25],
    [23, 45, 15, 28, 46, 16],
    [17, 145, 115],
    [10, 74, 46, 23, 75, 47],
    [10, 54, 24, 35, 55, 25],
    [19, 45, 15, 35, 46, 16],
    [17, 145, 115, 1, 146, 116],
    [14, 74, 46, 21, 75, 47],
    [29, 54, 24, 19, 55, 25],
    [11, 45, 15, 46, 46, 16],
    [13, 145, 115, 6, 146, 116],
    [14, 74, 46, 23, 75, 47],
    [44, 54, 24, 7, 55, 25],
    [59, 46, 16, 1, 47, 17],
    [12, 151, 121, 7, 152, 122],
    [12, 75, 47, 26, 76, 48],
    [39, 54, 24, 14, 55, 25],
    [22, 45, 15, 41, 46, 16],
    [6, 151, 121, 14, 152, 122],
    [6, 75, 47, 34, 76, 48],
    [46, 54, 24, 10, 55, 25],
    [2, 45, 15, 64, 46, 16],
    [17, 152, 122, 4, 153, 123],
    [29, 74, 46, 14, 75, 47],
    [49, 54, 24, 10, 55, 25],
    [24, 45, 15, 46, 46, 16],
    [4, 152, 122, 18, 153, 123],
    [13, 74, 46, 32, 75, 47],
    [48, 54, 24, 14, 55, 25],
    [42, 45, 15, 32, 46, 16],
    [20, 147, 117, 4, 148, 118],
    [40, 75, 47, 7, 76, 48],
    [43, 54, 24, 22, 55, 25],
    [10, 45, 15, 67, 46, 16],
    [19, 148, 118, 6, 149, 119],
    [18, 75, 47, 31, 76, 48],
    [34, 54, 24, 34, 55, 25],
    [20, 45, 15, 61, 46, 16],
  ];
  QR_PATTERN_POSITION_TABLE = [
    [],
    [6, 18],
    [6, 22],
    [6, 26],
    [6, 30],
    [6, 34],
    [6, 22, 38],
    [6, 24, 42],
    [6, 26, 46],
    [6, 28, 50],
    [6, 30, 54],
    [6, 32, 58],
    [6, 34, 62],
    [6, 26, 46, 66],
    [6, 26, 48, 70],
    [6, 26, 50, 74],
    [6, 30, 54, 78],
    [6, 30, 56, 82],
    [6, 30, 58, 86],
    [6, 34, 62, 90],
    [6, 28, 50, 72, 94],
    [6, 26, 50, 74, 98],
    [6, 30, 54, 78, 102],
    [6, 28, 54, 80, 106],
    [6, 32, 58, 84, 110],
    [6, 30, 58, 86, 114],
    [6, 34, 62, 90, 118],
    [6, 26, 50, 74, 98, 122],
    [6, 30, 54, 78, 102, 126],
    [6, 26, 52, 78, 104, 130],
    [6, 30, 56, 82, 108, 134],
    [6, 34, 60, 86, 112, 138],
    [6, 30, 58, 86, 114, 142],
    [6, 34, 62, 90, 118, 146],
    [6, 30, 54, 78, 102, 126, 150],
    [6, 24, 50, 76, 102, 128, 154],
    [6, 28, 54, 80, 106, 132, 158],
    [6, 32, 58, 84, 110, 136, 162],
    [6, 26, 54, 82, 110, 138, 166],
    [6, 30, 58, 86, 114, 142, 170],
  ];
  QrCodeMatrix = class QrCodeMatrixImpl {
    constructor(typeNumber, ecLevel, dataCodewords) {
      this.typeNumber = typeNumber;
      this.ecLevel = ecLevel;
      this.dataCodewords = dataCodewords;
      this.moduleCount = typeNumber * 4 + 17;
      this.modules = [];
    }
  };
  QrCode = ({
    value: value,
    size = 200,
    quietZone = 4,
    errorCorrectionLevel = 0,
    className: className,
    ariaLabel: ariaLabel,
    moduleRounding = 0.35,
    background = "transparent",
  }) => {
    var clampedRounding = Math.max(0, Math.min(0.5, moduleRounding)),
      {
        dataPath: dataPath,
        eyes: eyes,
        dimension: dimension,
      } = React.useMemo(() => {
        try {
          var matrix = encodeQrMatrix(value, errorCorrectionLevel);
        } catch (error) {
          console.warn(
            "QrCode: failed to encode value",
            "length",
            value.length,
            "error",
            String(error)
          );
          return {
            dataPath: "",
            eyes: [],
            dimension: Math.max(1, quietZone * 2),
          };
        }
        var length = matrix.length,
          dimension = length + quietZone * 2,
          eyePositions = [
            {
              r: 0,
              c: 0,
            },
            {
              r: 0,
              c: length - 7,
            },
            {
              r: length - 7,
              c: 0,
            },
          ],
          isInEye = (row, col) =>
            eyePositions.some(
              (item) => row >= item.r && row < item.r + 7 && col >= item.c && col < item.c + 7
            ),
          eyes = (row, col) =>
            row >= 0 &&
            col >= 0 &&
            row < length &&
            col < length &&
            matrix[row][col] &&
            !isInEye(row, col),
          dataPath = "";
        for (let row = 0; row < length; row++)
          for (let col = 0; col < length; col++) {
            if (!eyes(row, col)) continue;
            let I = col + quietZone,
              J = row + quietZone;
            var roundTopRight = eyes(row - 1, col),
              roundBottomLeft = eyes(row + 1, col);
            let hasLeft = eyes(row, col - 1);
            var roundBottomRight = eyes(row, col + 1);
            let roundTopLeft = !roundTopRight && !hasLeft;
            roundTopRight = !roundTopRight && !roundBottomRight;
            roundBottomRight = !roundBottomLeft && !roundBottomRight;
            roundBottomLeft = !roundBottomLeft && !hasLeft;
            dataPath += `M${I + (roundTopLeft ? clampedRounding : 0)},${J}`;
            dataPath += `L${I + 1 - (roundTopRight ? clampedRounding : 0)},${J}`;
            if (roundTopRight) {
              dataPath += `A${clampedRounding},${clampedRounding} 0 0 1 ${I + 1},${J + clampedRounding}`;
            }
            dataPath += `L${I + 1},${J + 1 - (roundBottomRight ? clampedRounding : 0)}`;
            if (roundBottomRight) {
              dataPath += `A${clampedRounding},${clampedRounding} 0 0 1 ${I + 1 - clampedRounding},${J + 1}`;
            }
            dataPath += `L${I + (roundBottomLeft ? clampedRounding : 0)},${J + 1}`;
            if (roundBottomLeft) {
              dataPath += `A${clampedRounding},${clampedRounding} 0 0 1 ${I},${J + 1 - clampedRounding}`;
            }
            dataPath += `L${I},${J + (roundTopLeft ? clampedRounding : 0)}`;
            if (roundTopLeft) {
              dataPath += `A${clampedRounding},${clampedRounding} 0 0 1 ${I + clampedRounding},${J}`;
            }
            dataPath += "Z";
          }
        eyes = eyePositions.map((item) => ({
          x: item.c + quietZone,
          y: item.r + quietZone,
        }));
        return {
          dataPath: dataPath,
          eyes: eyes,
          dimension: dimension,
        };
      }, [value, quietZone, errorCorrectionLevel, clampedRounding]),
      eyeOuterRadius = 7 * clampedRounding * 0.9,
      eyeInnerRadius = 3 * clampedRounding;
    return (
      <svg
        className={className}
        width={size}
        height={size}
        viewBox={`0 0 ${dimension} ${dimension}`}
        role="img"
        aria-label={ariaLabel ?? "QR code"}
        xmlns="http://www.w3.org/2000/svg"
      >
        {background !== "transparent" && (
          <rect width={dimension} height={dimension} fill={background} />
        )}
        <g fill="currentColor">
          <path d={dataPath} />
          {eyes.map((item, index) => (
            <React.Fragment key={index}>
              <rect
                x={item.x + 0.5}
                y={item.y + 0.5}
                width={6}
                height={6}
                rx={eyeOuterRadius}
                ry={eyeOuterRadius}
                fill="none"
                stroke="currentColor"
                strokeWidth={1}
              />
              <rect
                x={item.x + 2}
                y={item.y + 2}
                width={3}
                height={3}
                rx={eyeInnerRadius}
                ry={eyeInnerRadius}
              />
            </React.Fragment>
          ))}
        </g>
      </svg>
    );
  };
  CompactModal = ({
    isOpen: isOpen,
    onClose: onClose,
    className: className,
    ariaLabel: ariaLabel,
    children: children,
  }) => (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      ariaLabel={ariaLabel}
      className={`border-border max-w-[420px] !p-0${className ? ` ${className}` : ""}`}
    >
      <div className="relative flex flex-col">
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded text-muted-foreground hover:bg-secondary hover:text-foreground"
        >
          <SymbolIcon name="close" size={16} />
        </button>
        {children}
      </div>
    </Modal>
  );
  CopyableUrlBox = ({ url: url }) => {
    var { copied: copied, flash: flash } = useCopyFlash(),
      handleClick = React.useCallback(() => {
        if (url) {
          copyTextToClipboard(url).then(() => {
            flash();
          });
        }
      }, [url, flash]);
    return (
      <div className="flex items-center gap-2 rounded-lg border p-1 pl-3">
        <span className="flex-1 truncate font-mono text-sm text-muted-foreground">{url}</span>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={handleClick}
          aria-label={copied ? "Copied" : "Copy link"}
          title={copied ? "Copied" : "Copy link"}
          className="shrink-0"
        >
          <SymbolIcon name={copied ? "check" : "content_copy"} size={16} />
        </Button>
      </div>
    );
  };
  QrCodeLinkCard = ({
    url: url,
    title: title,
    description: description,
    qrSize = 200,
    qrAriaLabel = "Remote Control link",
    footer: footer,
  }) => (
    <>
      <div className="flex justify-center rounded-t-xl bg-background px-4 pb-4 pt-6 text-foreground">
        <QrCode value={url} size={qrSize} quietZone={2} ariaLabel={qrAriaLabel} />
      </div>
      <div className="flex flex-col gap-3 p-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-medium text-foreground">{title}</h2>
          <p className="leading-relaxed text-muted-foreground">{description}</p>
        </div>
        <CopyableUrlBox url={url} />
        {footer}
      </div>
    </>
  );
  RemoteControlSettingsSection = () => {
    var isRemoteControl = useFeatureManager(),
      isSettingVisible = useIsSettingVisible();
    isRemoteControl = isRemoteControl.get("isRemoteControl") ?? false;
    var state = useSelector(selectCurrentAuthState)?.state ?? "signedOut",
      isRemoteControlAvailable = useIsRemoteControlAvailable(),
      settingsState = useSettingsState(),
      checked = usePrefValueStrict("remoteControlEnabled") ?? false,
      email = useSelector(selectUserStatus)?.email,
      { enabled: enabled, url: url } = useRemoteControlInfo(checked, {
        email: email,
      }),
      [isOpen, setIsOpen] = React.useState(false),
      ref = React.useRef(false),
      [disabled, setDisabled] = React.useState(false);
    email = React.useCallback(
      async (nextEnabled) => {
        if (!ref.current) {
          ref.current = true;
          setDisabled(true);
          try {
            await settingsState.setPrefValue("remoteControlEnabled", nextEnabled);
          } catch (error) {
            undefined;
            console.error("Failed to update remote control setting:", error);
          } finally {
            ref.current = false;
            setDisabled(false);
          }
        }
      },
      [settingsState]
    );
    return isSettingVisible("remoteControlEnabled") &&
      isRemoteControlAvailable &&
      state === "signedIn" ? (
      <SettingsSection title="Remote Control" id="remote-control">
        {isRemoteControl ? (
          <SettingsCard>
            <div className="p-4 text-sm text-muted-foreground">
              These settings can only be changed on the computer running the app, not from a remote
              session.
            </div>
          </SettingsCard>
        ) : (
          <SettingsCard>
            <ToggleSettingRow
              label="Enable Remote Control"
              description="Work with local agents from another device."
              checked={checked}
              onCheckedChange={email}
              disabled={disabled}
            />
            {checked && isSettingVisible("remoteControlHostname") && (
              <>
                {enabled && url ? (
                  <div className="flex items-start gap-3 py-2 px-3">
                    <div className="flex grow flex-col gap-1">
                      <PreferenceTextSetting
                        settingKey="remoteControlHostname"
                        label="Device Name"
                        description=""
                        placeholder="Enter device name..."
                        unpadded
                      />
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {"Scan the code to open this device in Remote Control, or"}{" "}
                        <button
                          type="button"
                          onClick={() => {
                            setIsOpen(true);
                          }}
                          className="cursor-pointer text-primary underline-offset-2 hover:underline"
                        >
                          copy link
                        </button>
                        .
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label="Show Remote Control QR code"
                      onClick={() => {
                        setIsOpen(true);
                      }}
                      className="group relative h-24 w-24 shrink-0 cursor-pointer overflow-hidden rounded-lg border bg-background text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <QrCode
                        value={url}
                        size={84}
                        quietZone={2}
                        ariaLabel="Remote Control link"
                        className="absolute inset-0 m-auto transition-opacity group-hover:opacity-[0.12] group-focus-visible:opacity-[0.12]"
                      />
                      <span
                        data-testid="rc-qr-fullscreen-overlay"
                        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                      >
                        <SymbolIcon name="fullscreen" size={30} />
                      </span>
                    </button>
                  </div>
                ) : (
                  <PreferenceTextSetting
                    settingKey="remoteControlHostname"
                    label="Device Name"
                    description="A label for this computer when you connect from another device. Changing it reconnects."
                    placeholder="Enter device name..."
                  />
                )}
                <CompactModal
                  isOpen={isOpen}
                  onClose={() => {
                    setIsOpen(false);
                  }}
                >
                  <QrCodeLinkCard
                    url={url ?? ""}
                    qrSize={220}
                    title="Open in Remote Control"
                    description="Continue your work from another device with Remote Control. Scan the QR code or open the link below."
                  />
                </CompactModal>
              </>
            )}
          </SettingsCard>
        )}
      </SettingsSection>
    ) : null;
  };
  wslStatePromise = null;
  CollapsibleSettingsSection = ({
    children: children,
    label = "Advanced Settings",
    expanded: expanded,
    onExpandedChange: onExpandedChange,
  }) => {
    var [internalExpanded, setInternalExpanded] = React.useState(false),
      isExpanded = expanded ?? internalExpanded;
    expanded = React.useCallback(() => {
      setInternalExpanded(!isExpanded);
      onExpandedChange?.(!isExpanded);
    }, [isExpanded, onExpandedChange]);
    return (
      <div className={joinClassNames("w-full flex flex-col gap-4", isExpanded ? "pb-3" : "")}>
        <button
          type="button"
          aria-expanded={isExpanded}
          onClick={expanded}
          className="-mx-1.5 px-1.5 py-0.5 rounded-md self-start flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer outline-none bg-transparent border-none"
        >
          <span>{label}</span>
          <SymbolIcon
            name="chevron_right"
            size={14}
            className={joinClassNames("transition-transform", isExpanded ? "rotate-90" : "")}
          />
        </button>
        {isExpanded && <div className="w-full flex flex-col gap-2">{children}</div>}
      </div>
    );
  };
  ("use client");
  SelectPositionerContext = React.createContext(undefined);
  ("use client");
  SelectRootContext = React.createContext(null);
  SelectFloatingContext = React.createContext(null);
  baseUiSelector3 = createBaseUiSelector((state) => state.id);
  baseUiSelector2 = createBaseUiSelector((state) => state.labelId);
  baseUiSelector4 = createBaseUiSelector((state) => state.modal);
  baseUiSelector6 = createBaseUiSelector((state) => state.multiple);
  baseUiSelector8 = createBaseUiSelector((state) => state.items);
  selectItemToStringLabelSelector = createBaseUiSelector((state) => state.itemToStringLabel);
  createBaseUiSelector((state) => state.itemToStringValue);
  selectIsItemEqualToValueSelector = createBaseUiSelector((state) => state.isItemEqualToValue);
  selectValueSelector = createBaseUiSelector((state) => state.value);
  selectHasValueSelector = createBaseUiSelector((state) => {
    var value = state.value,
      itemToStringValue = state.itemToStringValue;
    return value == null
      ? false
      : state.multiple && Array.isArray(value)
        ? value.length > 0
        : stringifyAsValue(value, itemToStringValue) !== "";
  });
  selectHasNullItemLabelSelector = createBaseUiSelector((state, b) =>
    b ? hasNullItemLabel(state.items) : false
  );
  baseUiSelector5 = createBaseUiSelector((state) => state.open);
  baseUiSelector7 = createBaseUiSelector((state) => state.mounted);
  selectForceMountSelector = createBaseUiSelector((state) => state.forceMount);
  selectTransitionStatusSelector = createBaseUiSelector((state) => state.transitionStatus);
  selectOpenMethodSelector = createBaseUiSelector((state) => state.openMethod);
  selectActiveIndexSelector = createBaseUiSelector((state) => state.activeIndex);
  selectSelectedIndexSelector = createBaseUiSelector((state) => state.selectedIndex);
  selectIsItemHighlightedSelector = createBaseUiSelector(
    (state, index) => state.activeIndex === index
  );
  selectIsItemSelectedSelector = createBaseUiSelector((state, index, itemValue) => {
    var isItemEqualToValue = state.isItemEqualToValue,
      value = state.value;
    return state.multiple
      ? Array.isArray(value) &&
          value.some((item) => compareItemEquality(itemValue, item, isItemEqualToValue))
      : state.selectedIndex === index && state.selectedIndex !== null
        ? true
        : compareItemEquality(itemValue, value, isItemEqualToValue);
  });
  selectIsSelectedByFocusSelector = createBaseUiSelector(
    (state, index) => state.selectedIndex === index
  );
  selectPopupPropsSelector = createBaseUiSelector((state) => state.popupProps);
  selectTriggerPropsSelector = createBaseUiSelector((state) => state.triggerProps);
  baseUiSelector9 = createBaseUiSelector((state) => state.triggerElement);
  selectPositionerElement = createBaseUiSelector((state) => state.positionerElement);
  selectListElementSelector = createBaseUiSelector((state) => state.listElement);
  selectPopupSideSelector = createBaseUiSelector((state) => state.popupSide);
  selectScrollUpArrowVisibleSelector = createBaseUiSelector((state) => state.scrollUpArrowVisible);
  selectScrollDownArrowVisibleSelector = createBaseUiSelector(
    (state) => state.scrollDownArrowVisible
  );
  selectHasScrollArrowsSelector = createBaseUiSelector((state) => state.hasScrollArrows);
  ("use client");
  selectArrowStateAttributesMapping = {
    ...stateAttributesMapping,
    ...stateAttributesMapping9,
  };
  React.forwardRef(function (props, forwardedRef) {
    var { render: render, className: className, style: style, ...elementProps } = props,
      { store: store } = useSelectRootContext(),
      {
        side: side,
        align: align,
        arrowRef: arrowRef,
        arrowStyles: arrowStyles,
        arrowUncentered: arrowUncentered,
        alignItemWithTriggerActive: alignItemWithTriggerActive,
      } = useSelectPositionerContext();
    store = {
      open: useBaseUiStore(store, baseUiSelector5, true, undefined, undefined),
      side: side,
      align: align,
      uncentered: arrowUncentered,
    };
    props = useRenderElement("div", props, {
      state: store,
      ref: [arrowRef, forwardedRef],
      props: [
        {
          style: arrowStyles,
          "aria-hidden": true,
        },
        elementProps,
      ],
      stateAttributesMapping: selectArrowStateAttributesMapping,
    });
    return alignItemWithTriggerActive ? null : props;
  });
  ("use client");
  selectBackdropStateAttributesMapping = {
    ...stateAttributesMapping,
    ...stateAttributesMapping9,
  };
  React.forwardRef(function (props, ref) {
    var { render: render, className: className, style: style, ...elementProps } = props,
      { store: store } = useSelectRootContext(),
      open = useBaseUiStore(store, baseUiSelector5, undefined, undefined, undefined),
      baseUiStore = useBaseUiStore(store, baseUiSelector7, undefined, undefined, undefined);
    store = useBaseUiStore(store, selectTransitionStatusSelector, undefined, undefined, undefined);
    return useRenderElement("div", props, {
      state: {
        open: open,
        transitionStatus: store,
      },
      ref: ref,
      props: [
        {
          role: "presentation",
          hidden: !baseUiStore,
          style: {
            userSelect: "none",
            WebkitUserSelect: "none",
          },
        },
        elementProps,
      ],
      stateAttributesMapping: selectBackdropStateAttributesMapping,
    });
  });
  ("use client");
  SelectGroupContext = React.createContext(undefined);
  ("use client");
  React.forwardRef(function (props, ref) {
    var { render: render, className: className, style: style, id: id, ...elementProps } = props,
      { setLabelId: setLabelId } = useSelectGroupContext(),
      id2 = useBaseUiId(id);
    useIsoLayoutEffect(() => {
      setLabelId(id2);
    }, [id2, setLabelId]);
    return useRenderElement("div", props, {
      ref: ref,
      props: [
        {
          id: id2,
        },
        elementProps,
      ],
    });
  });
  ("use client");
  React.forwardRef(function (props, ref) {
    var { render: render, className: className, style: style, ...elementProps } = props,
      [labelId, setLabelId] = React.useState(),
      value = React.useMemo(
        () => ({
          labelId: labelId,
          setLabelId: setLabelId,
        }),
        [labelId, setLabelId]
      );
    props = useRenderElement("div", props, {
      ref: ref,
      props: [
        {
          role: "group",
          "aria-labelledby": labelId,
        },
        elementProps,
      ],
    });
    return <SelectGroupContext.Provider value={value}>{props}</SelectGroupContext.Provider>;
  });
  ("use client");
  React.forwardRef(function (props, ref) {
    var { render: render, className: className, style: style, ...elementProps } = props,
      { store: store } = useSelectRootContext();
    store = {
      open: useBaseUiStore(store, baseUiSelector5, undefined, undefined, undefined),
    };
    return useRenderElement("span", props, {
      state: store,
      ref: ref,
      props: [
        {
          "aria-hidden": true,
          children: "\u25bc",
        },
        elementProps,
      ],
      stateAttributesMapping: stateAttributesMapping2,
    });
  });
  ("use client");
  SelectItemContext = React.createContext(undefined);
  ("use client");
  SelectItemIndicator = React.forwardRef(function (props, ref) {
    var keepMounted = props.keepMounted ?? false,
      { selected: selected } = useSelectItemContext();
    return keepMounted || selected ? <SelectItemIndicatorInner {...props} ref={ref} /> : null;
  });
  SelectItemIndicatorInner = React.memo(
    React.forwardRef((props, forwardedRef) => {
      var {
          render: render,
          className: className,
          style: style,
          keepMounted: keepMounted,
          ...elementProps
        } = props,
        { selected: selected } = useSelectItemContext(),
        ref = React.useRef(null),
        { transitionStatus: transitionStatus, setMounted: setMounted } =
          useTransitionStatus(selected);
      props = useRenderElement("span", props, {
        ref: [forwardedRef, ref],
        state: {
          selected: selected,
          transitionStatus: transitionStatus,
        },
        props: [
          {
            "aria-hidden": true,
            children: "\u2714\ufe0f",
          },
          elementProps,
        ],
        stateAttributesMapping: stateAttributesMapping9,
      });
      useOpenChangeComplete({
        open: selected,
        ref: ref,
        onComplete() {
          if (!selected) {
            setMounted(false);
          }
        },
      });
      return props;
    })
  );
  ("use client");
  SelectItemText = React.memo(
    React.forwardRef(function (componentProps, forwardedRef) {
      var {
          index: index,
          textRef: textRef,
          selectedByFocus: selectedByFocus,
          hasRegistered: hasRegistered,
        } = useSelectItemContext(),
        { firstItemTextRef: firstItemTextRef, selectedItemTextRef: selectedItemTextRef } =
          useSelectRootContext(),
        { render: render, className: className, style: style, ...props } = componentProps,
        refCallback = React.useCallback(
          (current) => {
            if (current) {
              if (hasRegistered && index === 0) {
                firstItemTextRef.current = current;
              }
              if (hasRegistered && selectedByFocus) {
                selectedItemTextRef.current = current;
              }
            }
          },
          [firstItemTextRef, selectedItemTextRef, index, selectedByFocus, hasRegistered]
        );
      return useRenderElement("div", componentProps, {
        ref: [refCallback, forwardedRef, textRef],
        props: props,
      });
    })
  );
  ("use client");
  BaseUiSelectItem = React.memo(
    React.forwardRef(function (props, value2) {
      var {
          render: render,
          className: className,
          style: style,
          value = null,
          label: label,
          disabled = false,
          nativeButton = false,
          ...elementProps
        } = props,
        textRef = React.useRef(null),
        compositeListItem = useCompositeListItem({
          label: label,
          textRef: textRef,
          indexGuessBehavior: 1,
        }),
        {
          store: store,
          itemProps: itemProps,
          setOpen: setOpen,
          setValue: setValue,
          selectionRef: selectionRef,
          typingRef: typingRef,
          valuesRef: valuesRef,
          multiple: multiple,
          selectedItemTextRef: selectedItemTextRef,
        } = useSelectRootContext(),
        highlighted = useBaseUiStore(
          store,
          selectIsItemHighlightedSelector,
          compositeListItem.index,
          undefined,
          undefined
        ),
        selected = useBaseUiStore(
          store,
          selectIsItemSelectedSelector,
          compositeListItem.index,
          value,
          undefined
        ),
        selectedByFocus = useBaseUiStore(
          store,
          selectIsSelectedByFocusSelector,
          compositeListItem.index,
          undefined,
          undefined
        ),
        baseUiStore = useBaseUiStore(
          store,
          selectIsItemEqualToValueSelector,
          undefined,
          undefined,
          undefined
        ),
        index = compositeListItem.index,
        hasRegistered = index !== -1,
        ref = React.useRef(null);
      useIsoLayoutEffect(() => {
        if (hasRegistered) {
          var values = valuesRef.current;
          values[index] = value;
          return () => {
            delete values[index];
          };
        }
      }, [hasRegistered, index, value, valuesRef]);
      useIsoLayoutEffect(() => {
        if (hasRegistered) {
          var value2 = store.state.value,
            selectedValue = value2;
          if (multiple && Array.isArray(value2) && value2.length > 0) {
            selectedValue = value2[value2.length - 1];
          }
          if (
            selectedValue !== undefined &&
            compareItemEquality(value, selectedValue, baseUiStore)
          ) {
            store.set("selectedIndex", index);
            if (textRef.current) {
              selectedItemTextRef.current = textRef.current;
            }
          }
        }
      }, [hasRegistered, index, multiple, baseUiStore, store, value, selectedItemTextRef]);
      var keyRef = React.useRef(null),
        pointerTypeRef = React.useRef("mouse"),
        ref2 = React.useRef(false),
        { getButtonProps: getButtonProps, buttonRef: buttonRef } = useButton({
          disabled: disabled,
          focusableWhenDisabled: true,
          native: nativeButton,
          composite: true,
        });
      props = useRenderElement("div", props, {
        ref: [buttonRef, value2, compositeListItem.ref, ref],
        state: {
          disabled: disabled,
          selected: selected,
          highlighted: highlighted,
        },
        props: [
          itemProps,
          {
            role: "option",
            "aria-selected": selected,
            tabIndex: highlighted ? 0 : -1,
            onKeyDown(event) {
              keyRef.current = event.key;
              store.set("activeIndex", index);
              if (event.key === " " && typingRef.current) {
                event.preventDefault();
              }
            },
            onClick(event) {
              var nextValue = event.type === "click" && pointerTypeRef.current !== "touch",
                isVirtualPointerClick = event.nativeEvent.pointerType;
              isVirtualPointerClick =
                nextValue &&
                isVirtualClick(event.nativeEvent) &&
                (isVirtualPointerClick !== undefined || highlighted);
              nextValue = nextValue && !isVirtualPointerClick && !ref2.current;
              ref2.current = false;
              if (!(
                (event.type === "keydown" && keyRef.current === null) ||
                disabled ||
                (event.type === "keydown" && keyRef.current === " " && typingRef.current) ||
                nextValue
              )) {
                keyRef.current = null;
                event = event.nativeEvent;
                nextValue = store.state.value;
                if (multiple) {
                  nextValue = Array.isArray(nextValue) ? nextValue : [];
                  nextValue = selected
                    ? removeEqualItem(nextValue, value, baseUiStore)
                    : [...nextValue, value];
                  setValue(nextValue, createChangeEventDetails("item-press", event));
                } else {
                  setValue(value, createChangeEventDetails("item-press", event));
                  setOpen(false, createChangeEventDetails("item-press", event));
                }
              }
            },
            onPointerEnter(event) {
              pointerTypeRef.current = event.pointerType;
            },
            onPointerMove(event) {
              if (event.pointerType === "mouse" && event.buttons === 1) {
                let selection = selectionRef.current;
                selection.dragY += event.movementY;
                if (selection.dragY ** 2 >= 64) {
                  selection.allowUnselectedMouseUp = true;
                }
              }
            },
            onPointerDown(event) {
              pointerTypeRef.current = event.pointerType;
              ref2.current = true;
              selectionRef.current.dragY = 0;
            },
            onMouseUp() {
              selectionRef.current.dragY = 0;
              if (!disabled && pointerTypeRef.current !== "touch" && !ref2.current) {
                var skipUnselectedMouseUp =
                  !selectionRef.current.allowUnselectedMouseUp && !selected;
                if (!(
                  (!selectionRef.current.allowSelectedMouseUp && selected) ||
                  skipUnselectedMouseUp
                )) {
                  ref2.current = true;
                  ref.current?.click();
                  ref2.current = false;
                }
              }
            },
          },
          elementProps,
          getButtonProps,
        ],
      });
      value2 = React.useMemo(
        () => ({
          selected: selected,
          index: index,
          textRef: textRef,
          selectedByFocus: selectedByFocus,
          hasRegistered: hasRegistered,
        }),
        [selected, index, textRef, selectedByFocus, hasRegistered]
      );
      return <SelectItemContext.Provider value={value2}>{props}</SelectItemContext.Provider>;
    })
  );
  ("use client");
  ("use client");
  ("use client");
  React.forwardRef(function (props, ref) {
    var { render: render, className: className, style: style, ...elementProps } = props;
    delete elementProps.id;
    var fieldRootContext = useFieldRootContext(),
      { store: store } = useSelectRootContext(),
      labelProps = useBaseUiStore(store, baseUiSelector9, undefined, undefined, undefined),
      baseUiStore = useBaseUiStore(store, baseUiSelector3, undefined, undefined, undefined);
    labelProps = useLabel({
      id: baseUiStore == null ? undefined : `${baseUiStore}-label`,
      fallbackControlId: labelProps?.id ?? baseUiStore,
      setLabelId(labelId) {
        store.set("labelId", labelId);
      },
    });
    return useRenderElement("div", props, {
      ref: ref,
      state: fieldRootContext.state,
      props: [labelProps, elementProps],
      stateAttributesMapping: stateAttributesMapping7,
    });
  });
  selectScrollListStyle = {
    position: "relative",
    maxHeight: "100%",
    overflowX: "hidden",
    overflowY: "auto",
  };
  ("use client");
  SelectList = React.forwardRef(function (props, forwardedRef) {
    var { render: render, className: className, style: style, ...elementProps } = props,
      { store: store, scrollHandlerRef: scrollHandlerRef } = useSelectRootContext(),
      { alignItemWithTriggerActive: alignItemWithTriggerActive } = useSelectPositionerContext(),
      setListElement = useBaseUiStore(
        store,
        selectHasScrollArrowsSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore = useBaseUiStore(
        store,
        selectOpenMethodSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore2 = useBaseUiStore(store, baseUiSelector6, undefined, undefined, undefined);
    alignItemWithTriggerActive = {
      id: `${useBaseUiStore(store, baseUiSelector3, undefined, undefined, undefined)}-list`,
      role: "listbox",
      "aria-multiselectable": baseUiStore2 || undefined,
      onScroll(event) {
        scrollHandlerRef.current?.(event.currentTarget);
      },
      ...(alignItemWithTriggerActive && {
        style: selectScrollListStyle,
      }),
      className:
        setListElement && baseUiStore !== "touch" ? "base-ui-disable-scrollbar" : undefined,
    };
    setListElement = useStableCallback((listElement) => {
      store.set("listElement", listElement);
    });
    return useRenderElement("div", props, {
      ref: [forwardedRef, setListElement],
      props: [alignItemWithTriggerActive, elementProps],
    });
  });
  ("use client");
  CSPContext = React.createContext(undefined);
  DEFAULT_CSP_CONTEXT = {
    disableStyleElements: false,
  };
  ("use client");
  selectPopupStateAttributesMapping = {
    ...stateAttributesMapping,
    ...stateAttributesMapping9,
  };
  SelectPopup = React.forwardRef(function (props, forwardedRef) {
    var {
        render: render,
        className: className,
        style: style,
        finalFocus: finalFocus,
        ...otherProps
      } = props,
      {
        store: store,
        popupRef: popupRef,
        onOpenChangeComplete: onOpenChangeComplete,
        setOpen: setOpen,
        valueRef: valueRef,
        firstItemTextRef: firstItemTextRef,
        selectedItemTextRef: selectedItemTextRef,
        keyboardActiveRef: keyboardActiveRef,
        multiple: multiple,
        handleScrollArrowVisibility: handleScrollArrowVisibility,
        scrollHandlerRef: scrollHandlerRef,
        listRef: listRef,
        highlightItemOnHover: highlightItemOnHover,
      } = useSelectRootContext(),
      {
        side: side,
        align: align,
        alignItemWithTriggerActive: alignItemWithTriggerActive,
        isPositioned: isPositioned,
        setControlledAlignItemWithTrigger: setControlledAlignItemWithTrigger,
        scrollDownArrowRef: scrollDownArrowRef,
        scrollUpArrowRef: scrollUpArrowRef,
      } = useSelectPositionerContext(),
      insideToolbar = React.useContext(ToolbarRootContext) != null,
      context = useSelectFloatingContext(),
      direction = useDirection(),
      { nonce: nonce, disableStyleElements: disableStyleElements } =
        React.useContext(CSPContext) ?? DEFAULT_CSP_CONTEXT,
      baseUiStore = useBaseUiStore(store, baseUiSelector3, undefined, undefined, undefined),
      open = useBaseUiStore(store, baseUiSelector5, undefined, undefined, undefined),
      baseUiStore2 = useBaseUiStore(store, baseUiSelector7, undefined, undefined, undefined),
      baseUiStore3 = useBaseUiStore(
        store,
        selectPopupPropsSelector,
        undefined,
        undefined,
        undefined
      ),
      transitionStatus = useBaseUiStore(
        store,
        selectTransitionStatusSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore4 = useBaseUiStore(store, baseUiSelector9, undefined, undefined, undefined),
      baseUiStore5 = useBaseUiStore(
        store,
        selectPositionerElement,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore6 = useBaseUiStore(
        store,
        selectListElementSelector,
        undefined,
        undefined,
        undefined
      ),
      ref = React.useRef(false),
      ref2 = React.useRef(false),
      ref3 = React.useRef({}),
      animationFrame = useAnimationFrame(),
      stableCallback = useStableCallback((scrollElement) => {
        if (baseUiStore5 && popupRef.current && ref2.current)
          if (ref.current || !alignItemWithTriggerActive) handleScrollArrowVisibility();
          else {
            var scrollTop2 = baseUiStore5.style.top === "0px",
              isBottomZero = baseUiStore5.style.bottom === "0px";
            if (scrollTop2 || isBottomZero) {
              var targetHeight = platform3.getScale(baseUiStore5),
                currentHeight = unscaleHeight(
                  baseUiStore5.getBoundingClientRect().height,
                  targetHeight
                );
              targetHeight = getDocument(baseUiStore5);
              var targetScrollTop = getComputedStyle(baseUiStore5),
                isMaxHeightReached = parseFloat(targetScrollTop.marginTop);
              targetScrollTop = parseFloat(targetScrollTop.marginBottom);
              var shouldScrollToBottom = parseMaxHeight(getComputedStyle(popupRef.current)),
                maxAvailableHeight = Math.min(
                  targetHeight.documentElement.clientHeight - isMaxHeightReached - targetScrollTop,
                  shouldScrollToBottom
                ),
                scrollTop = scrollElement.scrollTop,
                maxScrollTop = Math.max(0, scrollElement.scrollHeight - scrollElement.clientHeight);
              targetHeight = 0;
              targetScrollTop = null;
              shouldScrollToBottom = isMaxHeightReached = false;
              var setPositionerHeight = (height) => {
                  baseUiStore5.style.height = `${height}px`;
                },
                stretchPositioner = (heightDelta, scrollTop) => {
                  heightDelta = clamp(heightDelta, 0, maxAvailableHeight - currentHeight);
                  if (heightDelta > 0) {
                    setPositionerHeight(currentHeight + heightDelta);
                  }
                  scrollElement.scrollTop = scrollTop;
                  if (maxAvailableHeight - (currentHeight + heightDelta) <= 1) {
                    ref.current = true;
                  }
                  handleScrollArrowVisibility();
                },
                remainingScroll = scrollTop2 ? maxScrollTop - scrollTop : scrollTop,
                clampedHeight = Math.min(currentHeight + remainingScroll, maxAvailableHeight);
              targetHeight = clampedHeight;
              if (remainingScroll <= 1)
                stretchPositioner(remainingScroll, scrollTop2 ? maxScrollTop : 0);
              else {
                if (maxAvailableHeight - clampedHeight > 1) {
                  if (scrollTop2) {
                    shouldScrollToBottom = true;
                  } else {
                    targetScrollTop = 0;
                  }
                } else {
                  isMaxHeightReached = true;
                  if (isBottomZero && scrollTop < maxScrollTop) {
                    targetScrollTop =
                      scrollTop -
                      (remainingScroll - (currentHeight + remainingScroll - maxAvailableHeight));
                  }
                }
                targetHeight = Math.ceil(targetHeight);
                if (targetHeight !== 0) {
                  setPositionerHeight(targetHeight);
                }
                if (shouldScrollToBottom || targetScrollTop != null) {
                  scrollTop2 = Math.max(0, scrollElement.scrollHeight - scrollElement.clientHeight);
                  scrollTop2 = shouldScrollToBottom
                    ? scrollTop2
                    : clamp(targetScrollTop, 0, scrollTop2);
                  if (Math.abs(scrollElement.scrollTop - scrollTop2) > 1)
                    scrollElement.scrollTop = scrollTop2;
                }
                if (isMaxHeightReached || targetHeight >= maxAvailableHeight - 1)
                  ref.current = true;
                handleScrollArrowVisibility();
              }
            } else handleScrollArrowVisibility();
          }
      });
    React.useImperativeHandle(scrollHandlerRef, () => stableCallback, [stableCallback]);
    useOpenChangeComplete({
      open: open,
      ref: popupRef,
      onComplete() {
        if (open) {
          onOpenChangeComplete?.(true);
        }
      },
    });
    var state = {
      open: open,
      transitionStatus: transitionStatus,
      side: side,
      align: align,
    };
    useIsoLayoutEffect(() => {
      if (baseUiStore5 && popupRef.current && !Object.keys(ref3.current).length) {
        ref3.current = {
          top: baseUiStore5.style.top || "0",
          left: baseUiStore5.style.left || "0",
          right: baseUiStore5.style.right,
          height: baseUiStore5.style.height,
          bottom: baseUiStore5.style.bottom,
          minHeight: baseUiStore5.style.minHeight,
          maxHeight: baseUiStore5.style.maxHeight,
          marginTop: baseUiStore5.style.marginTop,
          marginBottom: baseUiStore5.style.marginBottom,
        };
      }
    }, [popupRef, baseUiStore5]);
    useIsoLayoutEffect(() => {
      if (!(open || alignItemWithTriggerActive)) {
        ref2.current = false;
        ref.current = false;
        assignElementStyles(baseUiStore5, ref3.current);
      }
    }, [open, alignItemWithTriggerActive, baseUiStore5, popupRef]);
    useIsoLayoutEffect(() => {
      var popup = popupRef.current;
      if (
        open &&
        baseUiStore4 &&
        baseUiStore5 &&
        popup &&
        (!alignItemWithTriggerActive || isPositioned) &&
        store.state.transitionStatus !== "ending"
      )
        if (alignItemWithTriggerActive) {
          var restoreTransformStyles = resetPopupTransformStyles(popup);
          popup.style.removeProperty("--transform-origin");
          try {
            var itemTextElement = selectedItemTextRef.current;
            if (!itemTextElement?.isConnected) {
              itemTextElement =
                !selectHasValueSelector(store.state) && firstItemTextRef.current?.isConnected
                  ? firstItemTextRef.current
                  : null;
            }
            var valueElement = valueRef.current,
              positionerStyle = getComputedStyle(baseUiStore5);
            let computedStyle = getComputedStyle(popup),
              doc = getDocument(baseUiStore4),
              win = getWindow(baseUiStore5);
            var scrollTop = platform3.getScale(baseUiStore4);
            let triggerRect = unscaleClientRect(baseUiStore4.getBoundingClientRect(), scrollTop),
              positionerRect = unscaleClientRect(baseUiStore5.getBoundingClientRect(), scrollTop),
              height = triggerRect.height,
              scrollContainer = baseUiStore6 || popup,
              scrollHeight = scrollContainer.scrollHeight,
              float = parseFloat(computedStyle.borderBottomWidth);
            var marginTop = parseFloat(positionerStyle.marginTop) || 10;
            let float2 = parseFloat(positionerStyle.marginBottom) || 10,
              float3 = parseFloat(positionerStyle.minHeight) || 100,
              maxHeight = parseMaxHeight(computedStyle),
              availableHeight = doc.documentElement.clientHeight - marginTop - float2,
              clientWidth = doc.documentElement.clientWidth,
              spaceFromTriggerTop = availableHeight - triggerRect.bottom + height,
              selectedItemTextRect,
              targetLeft =
                direction === "rtl" ? triggerRect.right - positionerRect.width : triggerRect.left;
            positionerStyle = 0;
            if (itemTextElement && valueElement) {
              let valueRect = unscaleClientRect(valueElement.getBoundingClientRect(), scrollTop);
              selectedItemTextRect = unscaleClientRect(
                itemTextElement.getBoundingClientRect(),
                scrollTop
              );
              targetLeft =
                positionerRect.left +
                (direction === "rtl"
                  ? valueRect.right - selectedItemTextRect.right
                  : valueRect.left - selectedItemTextRect.left);
              positionerStyle =
                selectedItemTextRect.top -
                positionerRect.top +
                selectedItemTextRect.height / 2 -
                (valueRect.top - triggerRect.top + valueRect.height / 2);
            }
            itemTextElement = spaceFromTriggerTop + positionerStyle + float2 + float;
            let targetHeight = Math.min(availableHeight, itemTextElement);
            valueElement = availableHeight - marginTop - float2;
            scrollTop = itemTextElement - targetHeight;
            baseUiStore5.style.left = `${clamp(targetLeft, 5, clientWidth - 5 - positionerRect.width)}px`;
            baseUiStore5.style.height = `${targetHeight}px`;
            baseUiStore5.style.maxHeight = "auto";
            baseUiStore5.style.marginTop = `${marginTop}px`;
            baseUiStore5.style.marginBottom = `${float2}px`;
            popup.style.height = "100%";
            let maxScrollTop = Math.max(
              0,
              scrollContainer.scrollHeight - scrollContainer.clientHeight
            );
            if ((marginTop = scrollTop >= maxScrollTop - 1)) {
              targetHeight =
                Math.min(availableHeight, positionerRect.height) - (scrollTop - maxScrollTop);
            }
            let db = (win.visualViewport?.scale ?? 1) !== 1 && isWebKit;
            if (
              triggerRect.top < 20 ||
              triggerRect.bottom > availableHeight - 20 ||
              Math.ceil(targetHeight) + 1 < Math.min(scrollHeight, float3) ||
              db
            ) {
              ref2.current = true;
              assignElementStyles(baseUiStore5, ref3.current);
              setControlledAlignItemWithTrigger(false);
            } else {
              var effectiveHeight = Math.max(float3, targetHeight);
              if (marginTop) {
                let topOffset = Math.max(0, availableHeight - itemTextElement);
                baseUiStore5.style.top =
                  positionerRect.height >= valueElement ? "0" : `${topOffset}px`;
                baseUiStore5.style.height = `${targetHeight}px`;
                scrollContainer.scrollTop = Math.max(
                  0,
                  scrollContainer.scrollHeight - scrollContainer.clientHeight
                );
              } else {
                baseUiStore5.style.bottom = "0";
                scrollContainer.scrollTop = scrollTop;
              }
              if (selectedItemTextRect) {
                let top = positionerRect.top,
                  height = positionerRect.height,
                  itemCenterY = selectedItemTextRect.top + selectedItemTextRect.height / 2;
                popup.style.setProperty(
                  "--transform-origin",
                  `50% ${clamp(height > 0 ? ((itemCenterY - top) / height) * 100 : 50, 0, 100)}%`
                );
              }
              if (effectiveHeight === availableHeight || targetHeight >= maxHeight)
                ref.current = true;
              handleScrollArrowVisibility();
              if (
                highlightItemOnHover &&
                store.state.selectedIndex === null &&
                store.state.activeIndex === null &&
                listRef.current[0] != null
              ) {
                store.set("activeIndex", 0);
              }
              ref2.current = true;
            }
          } finally {
            restoreTransformStyles();
          }
        } else {
          ref2.current = true;
          animationFrame.request(handleScrollArrowVisibility);
          popup.style.removeProperty("--transform-origin");
        }
    }, [
      store,
      open,
      baseUiStore5,
      baseUiStore4,
      valueRef,
      firstItemTextRef,
      selectedItemTextRef,
      popupRef,
      handleScrollArrowVisibility,
      alignItemWithTriggerActive,
      setControlledAlignItemWithTrigger,
      animationFrame,
      scrollDownArrowRef,
      scrollUpArrowRef,
      baseUiStore6,
      listRef,
      highlightItemOnHover,
      direction,
      isPositioned,
    ]);
    React.useEffect(() => {
      if (alignItemWithTriggerActive && baseUiStore5 && open)
        return addEventListenerWithCleanup(getWindow(baseUiStore5), "resize", function (event) {
          setOpen(false, createChangeEventDetails("window-resize", event));
        });
    }, [setOpen, alignItemWithTriggerActive, baseUiStore5, open]);
    props = useRenderElement("div", props, {
      ref: [forwardedRef, popupRef],
      state: state,
      stateAttributesMapping: selectPopupStateAttributesMapping,
      props: [
        baseUiStore3,
        {
          ...(baseUiStore6
            ? {
                role: "presentation",
                "aria-orientation": undefined,
              }
            : {
                role: "listbox",
                "aria-multiselectable": multiple || undefined,
                id: `${baseUiStore}-list`,
              }),
          onKeyDown(event) {
            keyboardActiveRef.current = true;
            if (insideToolbar && COMPOSITE_NAVIGATION_KEYS.has(event.key)) {
              event.stopPropagation();
            }
          },
          onMouseMove() {
            keyboardActiveRef.current = false;
          },
          onScroll(event) {
            if (!baseUiStore6) {
              stableCallback(event.currentTarget);
            }
          },
          ...(alignItemWithTriggerActive && {
            style: baseUiStore6
              ? {
                  height: "100%",
                }
              : selectScrollListStyle,
          }),
        },
        getDisabledMountTransitionStyles(transitionStatus),
        {
          className:
            !baseUiStore6 && alignItemWithTriggerActive ? "base-ui-disable-scrollbar" : undefined,
        },
        otherProps,
      ],
    });
    return (
      <>
        {!disableStyleElements && (
          <style nonce={nonce} href="base-ui-disable-scrollbar" precedence="base-ui:low">
            {
              ".base-ui-disable-scrollbar{scrollbar-width:none}.base-ui-disable-scrollbar::-webkit-scrollbar{display:none}"
            }
          </style>
        )}
        <FloatingFocusManager
          context={context}
          modal={false}
          disabled={!baseUiStore2}
          returnFocus={finalFocus}
          restoreFocus
        >
          {props}
        </FloatingFocusManager>
      </>
    );
  });
  SELECT_TRANSFORM_RESET_STYLES = [
    ["transform", "none"],
    ["scale", "1"],
    ["translate", "0 0"],
  ];
  ("use client");
  SelectPortalContext = React.createContext(undefined);
  ("use client");
  SelectPortal = React.forwardRef(function (props, ref) {
    var { store: store } = useSelectRootContext(),
      baseUiStore = useBaseUiStore(store, baseUiSelector7, undefined, undefined, undefined);
    store = useBaseUiStore(store, selectForceMountSelector, undefined, undefined, undefined);
    return baseUiStore || store ? (
      <SelectPortalContext.Provider value>
        <FloatingPortal ref={ref} {...props} />
      </SelectPortalContext.Provider>
    ) : null;
  });
  ("use client");
  fixedPositionerStyles = {
    position: "fixed",
  };
  SelectPositioner = React.forwardRef(function (componentProps, handleMapChange) {
    var {
        anchor: anchor,
        positionMethod = "absolute",
        className: className,
        render: render,
        side = "bottom",
        align = "center",
        sideOffset = 0,
        alignOffset = 0,
        collisionBoundary = "clipping-ancestors",
        collisionPadding: collisionPadding,
        arrowPadding = 5,
        sticky = false,
        disableAnchorTracking: disableAnchorTracking,
        alignItemWithTrigger = true,
        collisionAvoidance = DROPDOWN_COLLISION_AVOIDANCE,
        style: style,
        ...props
      } = componentProps,
      {
        store: store,
        listRef: listRef,
        labelsRef: labelsRef,
        alignItemWithTriggerActiveRef: alignItemWithTriggerActiveRef,
        selectedItemTextRef: selectedItemTextRef,
        valuesRef: valuesRef,
        initialValueRef: initialValueRef,
        popupRef: popupRef,
        setValue: setValue,
      } = useSelectRootContext(),
      floatingRootContext = useSelectFloatingContext(),
      open = useBaseUiStore(store, baseUiSelector5, undefined, undefined, undefined),
      mounted = useBaseUiStore(store, baseUiSelector7, undefined, undefined, undefined),
      baseUiStore = useBaseUiStore(store, baseUiSelector4, undefined, undefined, undefined),
      baseUiStore2 = useBaseUiStore(store, selectValueSelector, undefined, undefined, undefined),
      openMethod = useBaseUiStore(store, selectOpenMethodSelector, undefined, undefined, undefined),
      baseUiStore3 = useBaseUiStore(
        store,
        selectPositionerElement,
        undefined,
        undefined,
        undefined
      ),
      cutout = useBaseUiStore(store, baseUiSelector9, undefined, undefined, undefined),
      baseUiStore4 = useBaseUiStore(
        store,
        selectIsItemEqualToValueSelector,
        undefined,
        undefined,
        undefined
      ),
      transitionStatus = useBaseUiStore(
        store,
        selectTransitionStatusSelector,
        undefined,
        undefined,
        undefined
      ),
      scrollUpArrowRef = React.useRef(null),
      scrollDownArrowRef = React.useRef(null),
      [controlledAlignItemWithTrigger, setControlledAlignItemWithTrigger] =
        React.useState(alignItemWithTrigger),
      alignItemWithTriggerActive =
        mounted && controlledAlignItemWithTrigger && openMethod !== "touch";
    if (!(mounted || controlledAlignItemWithTrigger === alignItemWithTrigger)) {
      setControlledAlignItemWithTrigger(alignItemWithTrigger);
    }
    useIsoLayoutEffect(() => {
      if (!mounted) {
        if (selectScrollUpArrowVisibleSelector(store.state)) {
          store.set("scrollUpArrowVisible", false);
        }
        if (selectScrollDownArrowVisibleSelector(store.state)) {
          store.set("scrollDownArrowVisible", false);
        }
      }
    }, [store, mounted]);
    React.useImperativeHandle(alignItemWithTriggerActiveRef, () => alignItemWithTriggerActive);
    useAnchoredPopupScrollLock(
      (alignItemWithTriggerActive || baseUiStore) && open,
      openMethod === "touch",
      baseUiStore3,
      cutout
    );
    var anchorPositioning = useAnchorPositioning({
        anchor: anchor,
        floatingRootContext: floatingRootContext,
        positionMethod: positionMethod,
        mounted: mounted,
        side: side,
        sideOffset: sideOffset,
        align: align,
        alignOffset: alignOffset,
        arrowPadding: arrowPadding,
        collisionBoundary: collisionBoundary,
        collisionPadding: collisionPadding,
        sticky: sticky,
        disableAnchorTracking: disableAnchorTracking ?? alignItemWithTriggerActive,
        collisionAvoidance: collisionAvoidance,
        keepMounted: true,
      }),
      side2 = alignItemWithTriggerActive ? "none" : anchorPositioning.side;
    floatingRootContext = alignItemWithTriggerActive
      ? fixedPositionerStyles
      : anchorPositioning.positionerStyles;
    openMethod = {
      open: open,
      side: side2,
      align: anchorPositioning.align,
      anchorHidden: anchorPositioning.anchorHidden,
    };
    useIsoLayoutEffect(() => {
      store.set("popupSide", anchorPositioning.side);
    }, [store, anchorPositioning.side]);
    var stableCallback = useStableCallback((element) => {
      store.set("positionerElement", element);
    });
    componentProps = usePositioner(componentProps, openMethod, {
      styles: floatingRootContext,
      transitionStatus: transitionStatus,
      props: props,
      refs: [handleMapChange, stableCallback],
      hidden: !mounted,
      inert: !open,
    });
    var sizeRef = React.useRef(0);
    handleMapChange = useStableCallback((elementsMap) => {
      if ((elementsMap.size !== 0 || sizeRef.current !== 0) && valuesRef.current.length !== 0) {
        var prevSize = sizeRef.current;
        sizeRef.current = elementsMap.size;
        if (elementsMap.size !== prevSize) {
          elementsMap = createChangeEventDetails("none");
          if (
            prevSize !== 0 &&
            !store.state.multiple &&
            baseUiStore2 !== null &&
            findItemIndex(valuesRef.current, baseUiStore2, baseUiStore4) === -1
          ) {
            var nextValue = initialValueRef.current;
            nextValue =
              nextValue != null && findItemIndex(valuesRef.current, nextValue, baseUiStore4) !== -1
                ? nextValue
                : null;
            setValue(nextValue, elementsMap);
            if (nextValue === null) {
              store.set("selectedIndex", null);
              selectedItemTextRef.current = null;
            }
          }
          if (
            prevSize !== 0 &&
            store.state.multiple &&
            Array.isArray(baseUiStore2) &&
            ((prevSize = baseUiStore2.filter(
              (item) => findItemIndex(valuesRef.current, item, baseUiStore4) !== -1
            )),
            prevSize.length !== baseUiStore2.length ||
              prevSize.some((item) => !includesEqualItem(baseUiStore2, item, baseUiStore4)))
          ) {
            setValue(prevSize, elementsMap);
            if (prevSize.length === 0) {
              store.set("selectedIndex", null);
              selectedItemTextRef.current = null;
            }
          }
          if (open && alignItemWithTriggerActive) {
            store.update({
              scrollUpArrowVisible: false,
              scrollDownArrowVisible: false,
            });
            prevSize = {
              height: "",
            };
            assignElementStyles(baseUiStore3, prevSize);
            assignElementStyles(popupRef.current, prevSize);
          }
        }
      }
    });
    transitionStatus = React.useMemo(
      () => ({
        ...anchorPositioning,
        side: side2,
        alignItemWithTriggerActive: alignItemWithTriggerActive,
        setControlledAlignItemWithTrigger: setControlledAlignItemWithTrigger,
        scrollUpArrowRef: scrollUpArrowRef,
        scrollDownArrowRef: scrollDownArrowRef,
      }),
      [anchorPositioning, side2, alignItemWithTriggerActive, setControlledAlignItemWithTrigger]
    );
    return (
      <CompositeList elementsRef={listRef} labelsRef={labelsRef} onMapChange={handleMapChange}>
        <SelectPositionerContext.Provider value={transitionStatus}>
          {mounted && baseUiStore && <InternalBackdrop inert={inertValue(!open)} cutout={cutout} />}
          {componentProps}
        </SelectPositionerContext.Provider>
      </CompositeList>
    );
  });
  ("use client");
  ("use client");
  SelectScrollArrow = React.forwardRef(function (props, forwardedRef) {
    var {
        render: render,
        className: className,
        style: style,
        direction: direction,
        keepMounted = false,
        ...otherProps
      } = props,
      isUp = direction === "up",
      {
        store: store,
        popupRef: popupRef,
        listRef: listRef,
        handleScrollArrowVisibility: handleScrollArrowVisibility,
        scrollArrowsMountedCountRef: scrollArrowsMountedCountRef,
      } = useSelectRootContext(),
      {
        side: side,
        scrollDownArrowRef: scrollDownArrowRef,
        scrollUpArrowRef: scrollUpArrowRef,
      } = useSelectPositionerContext(),
      baseUiStore = useBaseUiStore(
        store,
        isUp ? selectScrollUpArrowVisibleSelector : selectScrollDownArrowVisibleSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore2 = useBaseUiStore(
        store,
        selectOpenMethodSelector,
        undefined,
        undefined,
        undefined
      ),
      open = baseUiStore && baseUiStore2 !== "touch",
      timeout = useTimeout(),
      ref = isUp ? scrollUpArrowRef : scrollDownArrowRef,
      { transitionStatus: transitionStatus, setMounted: setMounted } = useTransitionStatus(open);
    useIsoLayoutEffect(() => {
      scrollArrowsMountedCountRef.current += 1;
      if (!store.state.hasScrollArrows) {
        store.set("hasScrollArrows", true);
      }
      return () => {
        scrollArrowsMountedCountRef.current = Math.max(0, scrollArrowsMountedCountRef.current - 1);
        if (scrollArrowsMountedCountRef.current === 0 && store.state.hasScrollArrows) {
          store.set("hasScrollArrows", false);
        }
      };
    }, [store, scrollArrowsMountedCountRef]);
    useOpenChangeComplete({
      open: open,
      ref: ref,
      onComplete() {
        if (!open) {
          setMounted(false);
        }
      },
    });
    props = useRenderElement("div", props, {
      ref: [forwardedRef, ref],
      state: {
        direction: direction,
        visible: open,
        side: side,
        transitionStatus: transitionStatus,
      },
      props: [
        {
          "aria-hidden": true,
          children: isUp ? "\u25b2" : "\u25bc",
          style: {
            position: "absolute",
          },
          onMouseMove(event) {
            function scrollStep() {
              var listElement = store.state.listElement ?? popupRef.current;
              if (listElement) {
                store.set("activeIndex", null);
                handleScrollArrowVisibility();
                var scrollTop = Math.max(0, listElement.scrollHeight - listElement.clientHeight),
                  scrollTop2 = clampAndSnapScrollTop(listElement.scrollTop, scrollTop),
                  arrowHeight = scrollTop2 === (isUp ? 0 : scrollTop),
                  listItems = listRef.current;
                if (scrollTop2 !== listElement.scrollTop) {
                  listElement.scrollTop = scrollTop2;
                }
                if (listItems.length === 0) {
                  store.set(isUp ? "scrollUpArrowVisible" : "scrollDownArrowVisible", !arrowHeight);
                }
                if (arrowHeight) timeout.clear();
                else {
                  if (listItems.length > 0) {
                    var clientHeight = listElement.clientHeight;
                    arrowHeight = ref.current?.offsetHeight || 0;
                    if (isUp) {
                      clientHeight = 0;
                      var targetIndex = scrollTop2 + arrowHeight - 1;
                      for (scrollTop2 = 0; scrollTop2 < listItems.length; scrollTop2 += 1) {
                        var index = listItems[scrollTop2];
                        if (index && index.offsetTop >= targetIndex) {
                          clientHeight = scrollTop2;
                          break;
                        }
                      }
                      targetIndex = Math.max(0, clientHeight - 1);
                      listItems = listItems[targetIndex];
                      scrollTop =
                        targetIndex < clientHeight && listItems
                          ? clampAndSnapScrollTop(listItems.offsetTop - arrowHeight, scrollTop)
                          : 0;
                    } else {
                      targetIndex = listItems.length - 1;
                      scrollTop2 = scrollTop2 + clientHeight - arrowHeight + 1;
                      for (index = 0; index < listItems.length; index += 1) {
                        let item = listItems[index];
                        if (item && item.offsetTop + item.offsetHeight > scrollTop2) {
                          targetIndex = Math.max(0, index - 1);
                          break;
                        }
                      }
                      scrollTop2 = Math.min(listItems.length - 1, targetIndex + 1);
                      listItems = listItems[scrollTop2];
                      scrollTop =
                        scrollTop2 > targetIndex && listItems
                          ? clampAndSnapScrollTop(
                              listItems.offsetTop +
                                listItems.offsetHeight -
                                clientHeight +
                                arrowHeight,
                              scrollTop
                            )
                          : scrollTop;
                    }
                    listElement.scrollTop = scrollTop;
                  }
                  timeout.start(40, scrollStep);
                }
              }
            }
            if (!((event.movementX === 0 && event.movementY === 0) || timeout.currentId !== 0)) {
              store.set("activeIndex", null);
              timeout.start(40, scrollStep);
            }
          },
          onMouseLeave() {
            timeout.clear();
          },
        },
        otherProps,
      ],
    });
    return open || keepMounted ? props : null;
  });
  ("use client");
  React.forwardRef(function (props, ref) {
    return <SelectScrollArrow {...props} ref={ref} direction="down" />;
  });
  ("use client");
  React.forwardRef(function (props, ref) {
    return <SelectScrollArrow {...props} ref={ref} direction="up" />;
  });
  ("use client");
  selectTriggerStateAttributesMapping = {
    ...stateAttributesMapping5,
    ...stateAttributesMapping7,
    popupSide: (popupSide) =>
      popupSide
        ? {
            "data-popup-side": popupSide,
          }
        : null,
    value: () => null,
  };
  BaseUiSelectTrigger = React.forwardRef(function (componentProps, forwardedRef) {
    var {
        render: render,
        className: className,
        id: id2,
        disabled: disabled2 = false,
        nativeButton = true,
        style: style,
        ...otherProps
      } = componentProps,
      {
        setTouched: setTouched,
        setFocused: setFocused,
        validationMode: validationMode,
        state: state,
        disabled: disabled3,
      } = useFieldRootContext(),
      { labelId: labelId } = useLabelableContext(),
      {
        store: store,
        setOpen: setOpen,
        selectionRef: selectionRef,
        validation: validation,
        readOnly: readOnly,
        required: required,
        alignItemWithTriggerActiveRef: alignItemWithTriggerActiveRef,
        disabled: disabled4,
        keyboardActiveRef: keyboardActiveRef,
      } = useSelectRootContext(),
      disabled = disabled3 || disabled4 || disabled2,
      open = useBaseUiStore(store, baseUiSelector5, undefined, undefined, undefined),
      popupSide = useBaseUiStore(store, baseUiSelector7, undefined, undefined, undefined),
      value = useBaseUiStore(store, selectValueSelector, undefined, undefined, undefined),
      props = useBaseUiStore(store, selectTriggerPropsSelector, undefined, undefined, undefined),
      baseUiStore = useBaseUiStore(store, selectPositionerElement, undefined, undefined, undefined),
      baseUiStore2 = useBaseUiStore(
        store,
        selectListElementSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore3 = useBaseUiStore(
        store,
        selectPopupSideSelector,
        undefined,
        undefined,
        undefined
      ),
      id = useBaseUiStore(store, baseUiSelector3, undefined, undefined, undefined),
      ref = useBaseUiStore(store, baseUiSelector2, undefined, undefined, undefined),
      baseUiStore4 = useBaseUiStore(store, selectHasValueSelector, undefined, undefined, undefined);
    popupSide = popupSide && baseUiStore ? baseUiStore3 : null;
    id = id2 ?? id;
    labelId = labelId ?? ref;
    useLabelableId({
      id: id,
    });
    var latestRef = useLatestRef(baseUiStore),
      ref2 = React.useRef(null),
      { getButtonProps: getButtonProps, buttonRef: buttonRef } = useButton({
        disabled: disabled,
        native: nativeButton,
      });
    ref = useStableCallback((element) => {
      store.set("triggerElement", element);
    });
    ref = useMergedRefs(forwardedRef, ref2, buttonRef, ref);
    var timeout = useTimeout(),
      timeout2 = useTimeout(),
      timeout3 = useTimeout();
    React.useEffect(() => {
      if (open) {
        timeout3.start(400, () => {
          selectionRef.current.allowUnselectedMouseUp = true;
          selectionRef.current.allowSelectedMouseUp = true;
        });
        return () => {
          timeout3.clear();
        };
      }
      selectionRef.current = {
        allowSelectedMouseUp: false,
        allowUnselectedMouseUp: false,
        dragY: 0,
      };
      timeout2.clear();
    }, [open, selectionRef, timeout2, timeout3]);
    props = mergeProps(
      props,
      {
        id: id,
        role: "combobox",
        "aria-expanded": open ? "true" : "false",
        "aria-haspopup": "listbox",
        "aria-controls": open
          ? (baseUiStore2?.id ?? getFloatingFocusElement(baseUiStore)?.id)
          : undefined,
        "aria-labelledby": labelId,
        "aria-readonly": readOnly || undefined,
        "aria-required": required || undefined,
        tabIndex: disabled ? -1 : 0,
        ref: ref,
        onFocus(event) {
          setFocused(true);
          if (open && alignItemWithTriggerActiveRef.current) {
            setOpen(false, createChangeEventDetails("none", event.nativeEvent));
          }
          timeout.start(0, () => {
            store.set("forceMount", true);
          });
        },
        onBlur(event) {
          if (!contains(baseUiStore, event.relatedTarget)) {
            setTouched(true);
            setFocused(false);
            if (validationMode === "onBlur") {
              validation.commit(value);
            }
          }
        },
        onPointerMove() {
          keyboardActiveRef.current = false;
        },
        onKeyDown() {
          keyboardActiveRef.current = true;
        },
        onMouseDown(event) {
          function handleMouseUp(mouseUpEvent) {
            if (ref2.current) {
              var bounds = mouseUpEvent.target;
              if (!(
                contains(ref2.current, bounds) ||
                contains(latestRef.current, bounds) ||
                bounds === ref2.current
              )) {
                bounds = getPseudoElementBounds(ref2.current);
                if (!(
                  mouseUpEvent.clientX >= bounds.left - 2 &&
                  mouseUpEvent.clientX <= bounds.right + 2 &&
                  mouseUpEvent.clientY >= bounds.top - 2 &&
                  mouseUpEvent.clientY <= bounds.bottom + 2
                )) {
                  setOpen(false, createChangeEventDetails("cancel-open", mouseUpEvent));
                }
              }
            }
          }
          if (!open) {
            var doc = getDocument(event.currentTarget);
            timeout2.start(0, () => {
              doc.addEventListener("mouseup", handleMouseUp, {
                once: true,
              });
            });
          }
        },
      },
      validation.getValidationProps,
      otherProps,
      getButtonProps
    );
    props.role = "combobox";
    return useRenderElement("button", componentProps, {
      ref: [forwardedRef, ref2],
      state: {
        ...state,
        open: open,
        disabled: disabled,
        value: value,
        readOnly: readOnly,
        popupSide: popupSide,
        placeholder: !baseUiStore4,
      },
      stateAttributesMapping: selectTriggerStateAttributesMapping,
      props: props,
    });
  });
  ("use client");
  selectValueStateAttributesMapping = {
    value: () => null,
  };
  SelectValue = React.forwardRef(function (props, ref) {
    var {
        className: className,
        render: render,
        children: children,
        placeholder: placeholder,
        style: style,
        ...otherProps
      } = props,
      { store: store, valueRef: valueRef } = useSelectRootContext(),
      value = useBaseUiStore(store, selectValueSelector, undefined, undefined, undefined),
      baseUiStore = useBaseUiStore(store, baseUiSelector8, undefined, undefined, undefined),
      baseUiStore2 = useBaseUiStore(
        store,
        selectItemToStringLabelSelector,
        undefined,
        undefined,
        undefined
      ),
      baseUiStore3 = useBaseUiStore(store, selectHasValueSelector, undefined, undefined, undefined),
      baseUiStore4 = useBaseUiStore(
        store,
        selectHasNullItemLabelSelector,
        !baseUiStore3 && placeholder != null && children == null,
        undefined,
        undefined
      ),
      state = {
        value: value,
        placeholder: !baseUiStore3,
      };
    value =
      typeof children === "function"
        ? children(value)
        : children != null
          ? children
          : baseUiStore3 || placeholder == null || baseUiStore4
            ? Array.isArray(value)
              ? resolveMultipleLabels(value, baseUiStore, baseUiStore2)
              : resolveSelectedLabel(value, baseUiStore, baseUiStore2)
            : placeholder;
    return useRenderElement("span", props, {
      state: state,
      ref: [ref, valueRef],
      props: [
        {
          children: value,
        },
        otherProps,
      ],
      stateAttributesMapping: selectValueStateAttributesMapping,
    });
  });
  SelectContext = React.createContext({
    setOpen: () => {},
    isMobile: false,
    nativeOnMobile: false,
    open: false,
    value: undefined,
    onValueChange: () => {},
    optionLabels: new Map(),
    ariaLabelledBy: undefined,
    ariaDescribedBy: undefined,
    placement: undefined,
  });
  SelectItem = SelectItemImpl;
  SelectDropdown = ({
    value: value,
    options: options,
    displayResolver: displayResolver,
    onSelect: onSelect,
    isOptionDisabled: isOptionDisabled,
    getOptionTooltip: getOptionTooltip,
    resolveOptionToDescription: resolveOptionToDescription,
    wide = false,
    triggerClassName: triggerClassName,
    disabled = false,
    nativeOnMobile = false,
    ariaLabelledBy: ariaLabelledBy,
    ariaDescribedBy: ariaDescribedBy,
  }) => {
    wide = wide ? "min-w-[140px]" : "min-w-[120px]";
    var id = `dropdown-value-${useStableUuid()}`,
      optionByLabel = React.useMemo(
        () => new Map(options.map((item) => [displayResolver(item), item])),
        [options, displayResolver]
      ),
      ariaProps = {};
    if (ariaLabelledBy) {
      ariaProps["aria-labelledby"] = `${ariaLabelledBy} ${id}`;
    }
    if (ariaDescribedBy) {
      ariaProps["aria-describedby"] = ariaDescribedBy;
    }
    return (
      <Select
        value={value}
        disabled={disabled}
        nativeOnMobile={nativeOnMobile}
        ariaLabelledBy={ariaLabelledBy}
        ariaDescribedBy={ariaDescribedBy}
        onValueChange={(selectedLabel) => {
          if (optionByLabel.has(selectedLabel)) {
            onSelect(optionByLabel.get(selectedLabel));
          }
        }}
      >
        <SelectTrigger asChild>
          <button
            disabled={disabled}
            {...ariaProps}
            className={joinClassNames(
              "agy-select-trigger capitalize appearance-none px-2 py-1 bg-secondary text-secondary-foreground hover:text-foreground rounded-md border-none cursor-pointer flex items-center gap-1 justify-between",
              wide,
              triggerClassName,
              disabled && "opacity-50 cursor-not-allowed pointer-events-none"
            )}
          >
            <span className="truncate" id={id}>
              {value}
            </span>
            <SymbolIcon
              name="keyboard_arrow_down"
              className="w-3 h-3 shrink-0 opacity-70 ml-auto"
            />
          </button>
        </SelectTrigger>
        <SelectContent placement="bottom-end" className={`max-w-[400px] w-max ${wide}`}>
          {options.map((subtitle) => {
            var value = displayResolver(subtitle),
              disabled = isOptionDisabled?.(subtitle) ?? false,
              optionTooltip = getOptionTooltip?.(subtitle);
            subtitle = resolveOptionToDescription?.(subtitle);
            var id = `tooltip-option-${value.replace(/\s+/g, "-").toLowerCase()}`;
            return (
              <SelectItem
                key={value}
                value={value}
                disabled={disabled}
                subtitle={subtitle}
                data-tooltip-id={optionTooltip ? id : undefined}
              >
                {disabled && optionTooltip ? `${value} (disabled by admin)` : value}
                {optionTooltip && (
                  <CompactTooltipBaseUi id={id} place="right">
                    <span className="max-w-[300px] block whitespace-normal">{optionTooltip}</span>
                  </CompactTooltipBaseUi>
                )}
              </SelectItem>
            );
          })}
        </SelectContent>
      </Select>
    );
  };
  SettingsDropdownRow = ({
    label: label,
    description: description,
    value: value,
    options: options,
    displayResolver: displayResolver,
    onSelect: onSelect,
    isOptionDisabled: isOptionDisabled,
    getOptionTooltip: getOptionTooltip,
    resolveOptionToDescription: resolveOptionToDescription,
    extraContent: extraContent,
    wide = false,
    disabled = false,
    tooltip: tooltip,
    nativeOnMobile = false,
    alignItems = "center",
  }) => {
    var id = useStableUuid(),
      ariaDescribedBy = useStableUuid(),
      ariaLabelledBy = `dropdown-label-${ariaDescribedBy}`;
    ariaDescribedBy = description ? `dropdown-description-${ariaDescribedBy}` : undefined;
    value = (
      <SelectDropdown
        value={value}
        options={options}
        displayResolver={displayResolver}
        onSelect={onSelect}
        isOptionDisabled={isOptionDisabled}
        getOptionTooltip={getOptionTooltip}
        resolveOptionToDescription={resolveOptionToDescription}
        wide={wide}
        disabled={disabled}
        nativeOnMobile={nativeOnMobile}
        ariaLabelledBy={ariaLabelledBy}
        ariaDescribedBy={ariaDescribedBy}
      />
    );
    return (
      <SettingsRow
        label={label}
        description={description}
        labelId={ariaLabelledBy}
        descriptionId={ariaDescribedBy}
        extraContent={extraContent}
        alignItems={alignItems}
        rightElement={
          tooltip ? (
            <div data-tooltip-id={id} className="inline-block">
              {value}
              <CompactTooltipBaseUi id={id} place="top">
                {tooltip}
              </CompactTooltipBaseUi>
            </div>
          ) : (
            value
          )
        }
      />
    );
  };
  PreferenceDropdownSetting = ({
    settingKey: settingKey,
    label: label,
    description: description,
    options: options,
    resolveOptionToString: resolveOptionToString,
    resolveOptionToDescription: resolveOptionToDescription,
    disabled = false,
    tooltip: tooltip,
  }) => {
    var { logEvent: logEvent } = useLogEvent(),
      settingsState = useSettingsState(),
      prefValueStrict = usePrefValueStrict(settingKey),
      {
        isSettingDisabled: isSettingDisabled,
        getSettingDisabledReason: getSettingDisabledReason,
        getEffectiveSettingValue: getEffectiveSettingValue,
        isSettingOptionAllowed: isSettingOptionAllowed,
      } = useAdminSettingsPolicy(),
      selectedOption = React.useMemo(() => {
        var effectiveSettingValue = getEffectiveSettingValue(settingKey, prefValueStrict);
        return (
          options.find((item) => item === effectiveSettingValue) ??
          getEffectiveSettingValue(settingKey, options[0])
        );
      }, [prefValueStrict, options, settingKey, getEffectiveSettingValue]),
      value = React.useMemo(
        () => resolveOptionToString(selectedOption),
        [selectedOption, resolveOptionToString]
      );
    disabled = disabled || isSettingDisabled(settingKey);
    tooltip = tooltip || getSettingDisabledReason(settingKey);
    var getOptionPolicy = React.useCallback(
        (option) =>
          isSettingOptionAllowed(settingKey, option)
            ? {
                isDisabled: false,
                tooltip: undefined,
              }
            : {
                isDisabled: true,
                tooltip: getSettingDisabledReason(settingKey, option),
              },
        [settingKey, isSettingOptionAllowed, getSettingDisabledReason]
      ),
      handleSelect = React.useCallback(
        (option) => {
          logEvent("SETTING_CHANGED", {
            extra: {
              setting: label,
              value: resolveOptionToString(option),
            },
          });
          settingsState.setPrefValue(settingKey, option);
        },
        [settingKey, settingsState, logEvent, label, resolveOptionToString]
      );
    return (
      <SettingsDropdownRow
        label={label}
        description={description}
        value={value}
        options={options}
        displayResolver={resolveOptionToString}
        onSelect={handleSelect}
        isOptionDisabled={(option) => getOptionPolicy(option).isDisabled}
        getOptionTooltip={(option) => getOptionPolicy(option).tooltip}
        resolveOptionToDescription={resolveOptionToDescription}
        disabled={disabled}
        tooltip={tooltip}
      />
    );
  };
  PrefToggleSettingRow = ({
    settingKey: settingKey,
    label: label,
    description: description,
    disabled = false,
    tooltip: tooltip,
    onToggle: onToggle,
    "data-testid": testId,
  }) => {
    var { logEvent: logEvent } = useLogEvent(),
      settingsState = useSettingsState(),
      checked = usePrefValueStrict(settingKey),
      { getEffectiveSettingValue: getEffectiveSettingValue } = useAdminSettingsPolicy(),
      labelId = React.useId(),
      handleCheckedChange = React.useCallback(
        async (nextChecked) => {
          logEvent("SETTING_CHANGED", {
            extra: {
              setting: label,
              value: String(nextChecked),
            },
          });
          await settingsState.setPrefValue(settingKey, nextChecked);
          onToggle?.(nextChecked, settingKey);
        },
        [settingKey, settingsState, logEvent, label, onToggle]
      );
    checked = getEffectiveSettingValue(settingKey, checked);
    return (
      <SettingsRow
        label={label}
        labelId={labelId}
        description={description}
        rightElement={
          <ToggleSwitch
            checked={checked}
            onCheckedChange={handleCheckedChange}
            disabled={disabled}
            tooltip={tooltip}
            data-testid={testId}
            aria-labelledby={labelId}
          />
        }
      />
    );
  };
  CommandSetupScriptInput = ({
    label: label,
    description: description,
    learnMoreUrl: learnMoreUrl,
    placeholder: placeholder,
    value: value,
    onSave: onSave,
    rows = 4,
    cwd: cwd,
    disableValidation = false,
  }) => {
    var { validateTerminalSetupScript: validateTerminalSetupScript } = useAgentServiceContext(),
      handleClick = React.useCallback(
        (nextValue) => {
          if (!disableValidation) {
            onSave(nextValue);
          }
        },
        [disableValidation, onSave]
      ),
      {
        value: value2,
        setValue: setValue,
        save: save,
        flushSave: flushSave,
        onFocus: onFocus,
        onBlur: onBlur,
      } = useDebouncedInputSave(value, handleClick),
      [validation, setValidation] = React.useState({
        status: "idle",
      }),
      ref = React.useRef(0),
      ref2 = React.useRef(null),
      [draftValue, setDraftValue] = React.useState(value),
      [savedValue, setSavedValue] = React.useState(value),
      [prevPropValue, setPrevPropValue] = React.useState(value),
      [status, setStatus] = React.useState("idle"),
      [focusState] = React.useState(() => ({
        focused: false,
      })),
      ref3 = React.useRef(0);
    if (value !== prevPropValue) {
      setPrevPropValue(value);
      if (!focusState.focused) {
        setDraftValue(value);
        if (value !== savedValue) {
          setSavedValue(value);
          setStatus("idle");
        }
      }
    }
    var isDirty = draftValue !== savedValue,
      runValidation = React.useCallback(
        async (current) => {
          let validationId = ++ref.current;
          ref2.current = current;
          if (current.trim() === "")
            setValidation({
              status: "idle",
            });
          else {
            setValidation({
              status: "validating",
            });
            try {
              let result = await validateTerminalSetupScript(current, cwd);
              if (validationId === ref.current)
                if (result.exitCode === 0)
                  setValidation({
                    status: "valid",
                  });
                else {
                  let outputText = new TextDecoder().decode(result.output).trim();
                  setValidation({
                    status: "invalid",
                    message:
                      result.exitCode === -1
                        ? "Validation timed out."
                        : outputText || `Exited with code ${result.exitCode}.`,
                  });
                }
            } catch (error) {
              undefined;
              if (validationId === ref.current) {
                setValidation({
                  status: "invalid",
                  message: error instanceof Error ? error.message : String(error),
                });
              }
            }
          }
        },
        [validateTerminalSetupScript, cwd]
      ),
      debouncedValidate = React.useMemo(
        () =>
          (0, lodash.debounce)((script) => {
            runValidation(script);
          }, 2e3),
        [runValidation]
      );
    React.useEffect(
      () => () => {
        debouncedValidate.cancel();
      },
      [debouncedValidate]
    );
    value = React.useCallback(
      (nextValue) => {
        if (disableValidation) {
          setDraftValue(nextValue);
          setStatus("idle");
        } else {
          setValue(nextValue);
          save(nextValue);
          setValidation({
            status: "idle",
          });
          debouncedValidate(nextValue);
        }
      },
      [disableValidation, setValue, save, debouncedValidate]
    );
    handleClick = React.useCallback(() => {
      flushSave();
      debouncedValidate.cancel();
      runValidation(value2);
    }, [flushSave, debouncedValidate, runValidation, value2]);
    var handleFocus = React.useCallback(() => {
        if (disableValidation) {
          focusState.focused = true;
        } else {
          onFocus();
        }
      }, [disableValidation, focusState, onFocus]),
      handleBlur = React.useCallback(() => {
        if (disableValidation) {
          focusState.focused = false;
        } else {
          onBlur();
          if (value2 !== ref2.current) {
            debouncedValidate.cancel();
            runValidation(value2);
          }
        }
      }, [disableValidation, focusState, onBlur, debouncedValidate, runValidation, value2]),
      handleSave = React.useCallback(async () => {
        if (isDirty && status !== "saving") {
          var saveId = ++ref3.current;
          setStatus("saving");
          try {
            let saveResult = await onSave(draftValue);
            if (saveId === ref3.current) {
              if (saveResult === false) {
                setStatus("idle");
              } else {
                setSavedValue(draftValue);
                setStatus("saved");
              }
            }
          } catch {
            undefined;
            if (saveId === ref3.current) {
              setStatus("idle");
            }
          }
        }
      }, [isDirty, status, draftValue, onSave]),
      canValidate = validation.status !== "validating" && value2.trim() !== "",
      text = validation.status === "invalid" ? validation.message : undefined;
    return (
      <div data-testid="command-setup-script-input">
        <TextInputSettingRow
          label={label}
          description={description}
          placeholder={placeholder}
          value={disableValidation ? draftValue : value2}
          onChange={value}
          onFocus={handleFocus}
          onBlur={handleBlur}
          multiline
          rows={rows}
          footer={
            <div className="mt-2 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                {learnMoreUrl && (
                  <a
                    href={learnMoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link-color hover:underline cursor-pointer font-medium text-sm w-fit"
                  >
                    Learn more
                  </a>
                )}
                <div className="flex-1" />
                {disableValidation ? (
                  <>
                    <SetupScriptSaveStatus status={status} isDirty={isDirty} />
                    <Button
                      variant="primary"
                      size="sm"
                      data-testid="setup-script-save-button"
                      onClick={() => {
                        handleSave();
                      }}
                      disabled={!isDirty || status === "saving"}
                    >
                      Save
                    </Button>
                  </>
                ) : (
                  <>
                    <SetupScriptValidationStatus validation={validation} />
                    {text && <SetupScriptCopyButton text={text} />}
                    <Button
                      variant="secondary"
                      size="sm"
                      data-testid="setup-script-validate-button"
                      onClick={handleClick}
                      disabled={!canValidate}
                    >
                      Validate
                    </Button>
                  </>
                )}
              </div>
              {!disableValidation && text && (
                <pre
                  data-testid="setup-script-output"
                  className="max-h-32 w-full overflow-y-auto whitespace-pre-wrap rounded border border-border bg-muted p-2 font-mono text-sm text-foreground"
                >
                  {text}
                </pre>
              )}
            </div>
          }
        />
      </div>
    );
  };
  PreferenceCommandSetupScriptSetting = ({
    settingKey: settingKey,
    label: label,
    description: description,
    placeholder: placeholder,
    rows: rows,
  }) => {
    var settingsState = useSettingsState(),
      value = usePrefValueStrict(settingKey) ?? "",
      docsUrl = useFeatureManager().get("commandSetupScript")?.docsUrl,
      handleSave = React.useCallback(
        (nextValue) => {
          settingsState.setPrefValue(settingKey, nextValue);
        },
        [settingsState, settingKey]
      );
    return (
      <CommandSetupScriptInput
        label={label}
        description={description}
        learnMoreUrl={docsUrl}
        placeholder={placeholder}
        value={value}
        onSave={handleSave}
        rows={rows}
      />
    );
  };
  ("use client");
  EMPTY_MODIFIER_KEYS = [];
  ("use client");
  ("use client");
  ToggleGroupContext = React.createContext(undefined);
  ("use client");
  stateAttributesMapping8 = {
    multiple(isMultiple) {
      return isMultiple
        ? {
            ["data-multiple"]: "",
          }
        : null;
    },
  };
  BaseUiToggleGroup = React.forwardRef(function (props, ref) {
    var {
        defaultValue: defaultValue,
        disabled: disabled2 = false,
        loopFocus = true,
        onValueChange: onValueChange,
        orientation = "horizontal",
        multiple = false,
        value: value,
        className: className,
        render: render,
        style: style,
        ...otherProps
      } = props,
      context = React.useContext(ToolbarRootContext),
      isValueInitialized = React.useMemo(
        () => value !== undefined || defaultValue !== undefined,
        [value, defaultValue]
      ),
      disabled = (context?.disabled ?? false) || disabled2,
      [value2, setValue] = useControlled({
        controlled: value,
        default: value === undefined ? (defaultValue ?? disabledIndices) : undefined,
        name: "ToggleGroup",
        state: "value",
      }),
      setGroupValue = useStableCallback((itemValue, nextPressed, eventDetails) => {
        if (multiple) {
          var nextValue = value2.slice();
          if (nextPressed) {
            nextValue.push(itemValue);
          } else {
            nextValue.splice(value2.indexOf(itemValue), 1);
          }
        } else nextValue = nextPressed ? [itemValue] : [];
        onValueChange?.(nextValue, eventDetails);
        if (!eventDetails.isCanceled) {
          setValue(nextValue);
        }
      }),
      state = {
        disabled: disabled,
        multiple: multiple,
        orientation: orientation,
      },
      value3 = React.useMemo(
        () => ({
          disabled: disabled,
          orientation: orientation,
          setGroupValue: setGroupValue,
          value: value2,
          isValueInitialized: isValueInitialized,
        }),
        [disabled, orientation, setGroupValue, value2, isValueInitialized]
      ),
      groupProps = {
        role: "group",
      };
    props = useRenderElement("div", props, {
      enabled: !!context,
      state: state,
      ref: ref,
      props: [groupProps, otherProps],
      stateAttributesMapping: stateAttributesMapping8,
    });
    return (
      <ToggleGroupContext.Provider value={value3}>
        {context ? (
          props
        ) : (
          <CompositeRoot
            render={render}
            className={className}
            style={style}
            state={state}
            refs={[ref]}
            props={[groupProps, otherProps]}
            stateAttributesMapping={stateAttributesMapping8}
            loopFocus={loopFocus}
            enableHomeAndEndKeys
            orientation={orientation}
          />
        )}
      </ToggleGroupContext.Provider>
    );
  });
  ("use client");
  Toggle = React.forwardRef(function (componentProps, ref) {
    var {
        className: className,
        defaultPressed = false,
        disabled: disabled2 = false,
        form: form,
        onPressedChange: onPressedChange,
        pressed: pressed,
        render: render,
        type: type,
        value: value,
        nativeButton = true,
        style: style,
        ...otherProps
      } = componentProps,
      baseUiId = useBaseUiId(value || undefined),
      context = React.useContext(ToggleGroupContext),
      state = context?.value ?? [],
      props = context ? undefined : defaultPressed,
      disabled = (disabled2 || context?.disabled) ?? false;
    if (process.env.NODE_ENV !== "production") {
      useIsoLayoutEffect(() => {
        if (context && value === undefined && context.isValueInitialized) {
          baseUiError(
            "A `<Toggle>` component rendered in a `<ToggleGroup>` has no explicit `value` prop.",
            "This will cause issues between the Toggle Group and Toggle values.",
            "Provide the `<Toggle>` with a `value` prop matching the `<ToggleGroup>` values prop type."
          );
        }
      }, [context, value, context?.isValueInitialized]);
    }
    var [pressed2, setPressed] = useControlled({
        controlled: context ? baseUiId !== undefined && state.indexOf(baseUiId) > -1 : pressed,
        default: props,
        name: "Toggle",
        state: "pressed",
      }),
      { getButtonProps: getButtonProps, buttonRef: buttonRef } = useButton({
        disabled: disabled,
        native: nativeButton,
      });
    state = {
      disabled: disabled,
      pressed: pressed2,
    };
    ref = [buttonRef, ref];
    props = [
      {
        "aria-pressed": pressed2,
        onClick(event) {
          var nextPressed = !pressed2;
          event = createChangeEventDetails("none", event.nativeEvent);
          if (baseUiId) {
            context?.setGroupValue?.(baseUiId, nextPressed, event);
          }
          onPressedChange?.(nextPressed, event);
          if (!event.isCanceled) {
            setPressed(nextPressed);
          }
        },
      },
      otherProps,
      getButtonProps,
    ];
    componentProps = useRenderElement("button", componentProps, {
      enabled: !context,
      state: state,
      ref: ref,
      props: props,
    });
    return context ? (
      <CompositeItem
        tag="button"
        render={render}
        className={className}
        style={style}
        state={state}
        refs={ref}
        props={props}
      />
    ) : (
      componentProps
    );
  });
  ToggleGroupUiContext = React.createContext({
    size: "default",
  });
  TOGGLE_GROUP_SIZE_CLASSES = {
    "default": "h-8",
    sm: "h-7",
    xs: "h-6",
  };
  TOGGLE_GROUP_ITEM_SIZE_CLASSES = {
    "default": "text-base px-2 rounded-md gap-1.5",
    sm: "text-base px-1.5 rounded-md gap-1.5",
    xs: "text-sm px-1 rounded-md gap-1",
  };
  ToggleGroupItem = React.forwardRef(
    (
      {
        value: value,
        icon: icon,
        tooltip: tooltip,
        disabled: disabled,
        className: className,
        children: children,
        ...otherProps
      },
      ref
    ) => {
      var id = React.useContext(ToggleGroupUiContext),
        size = id.size ?? "default";
      disabled = disabled || id.disabled;
      id = React.useId();
      var hasTooltip = !!tooltip;
      tooltip = tooltip ? (
        <KeybindingTooltip
          id={id}
          text={typeof tooltip === "string" ? tooltip : tooltip.content}
          place={typeof tooltip === "string" ? "top" : tooltip.place}
          keybinding={typeof tooltip === "string" ? undefined : tooltip.keybinding}
          delayShow={typeof tooltip === "string" ? 300 : tooltip.delayShow}
        />
      ) : null;
      return (
        <>
          <Toggle
            ref={ref}
            value={value}
            disabled={disabled}
            data-tooltip-id={hasTooltip ? id : undefined}
            className={joinClassNames(
              "inline-flex items-center justify-center transition-colors text-secondary-foreground outline-none cursor-pointer border-none shrink-0 select-none h-full",
              "hover:text-foreground",
              "data-[pressed]:bg-secondary data-[pressed]:text-foreground",
              "disabled:opacity-50 disabled:pointer-events-none",
              TOGGLE_GROUP_ITEM_SIZE_CLASSES[size],
              className
            )}
            {...otherProps}
          >
            {icon && <span className="shrink-0 flex items-center">{icon}</span>}
            {children}
          </Toggle>
          {tooltip}
        </>
      );
    }
  );
  ToggleGroupItem.displayName = "ToggleGroupItem";
  ToggleGroupRoot = React.forwardRef(
    (
      {
        size = "default",
        disabled = false,
        allowDeselect = false,
        multiple = false,
        value: value,
        defaultValue: defaultValue,
        onValueChange: onValueChange,
        className: className,
        options: options,
        children: children,
        "aria-label": ariaLabel,
        ...restProps
      },
      ref
    ) => {
      var isControlled = value !== undefined,
        [internalValue, setInternalValue] = React.useState(defaultValue),
        currentValue = isControlled ? value : internalValue;
      value = React.useMemo(
        () =>
          currentValue === undefined || currentValue === null
            ? []
            : Array.isArray(currentValue)
              ? currentValue
              : currentValue
                ? [currentValue]
                : [],
        [currentValue]
      );
      defaultValue = React.useCallback(
        (nextValues) => {
          if (multiple || allowDeselect || nextValues.length !== 0) {
            var nextValue = multiple ? nextValues : (nextValues[nextValues.length - 1] ?? "");
            if (!isControlled) {
              setInternalValue(nextValue);
            }
            if (onValueChange) {
              if (multiple) {
                onValueChange(nextValues);
              } else {
                onValueChange(nextValue);
              }
            }
          }
        },
        [allowDeselect, isControlled, multiple, onValueChange]
      );
      var value2 = React.useMemo(
        () => ({
          size: size,
          disabled: disabled,
        }),
        [size, disabled]
      );
      return (
        <ToggleGroupUiContext.Provider value={value2}>
          <BaseUiToggleGroup
            ref={ref}
            data-slot="toggle-group"
            value={value}
            onValueChange={defaultValue}
            disabled={disabled}
            multiple={multiple}
            aria-label={ariaLabel}
            className={joinClassNames(
              "inline-flex items-center rounded-lg border border-border bg-secondary/20 p-0.5 gap-0.5 select-none",
              TOGGLE_GROUP_SIZE_CLASSES[size],
              disabled && "opacity-50 pointer-events-none",
              className
            )}
            {...restProps}
          >
            {options
              ? options.map((item) => (
                  <ToggleGroupItem
                    key={item.value}
                    value={item.value}
                    disabled={item.disabled}
                    tooltip={item.tooltip}
                    icon={item.icon}
                    aria-label={
                      item["aria-label"] ??
                      (typeof item.tooltip === "string" ? item.tooltip : item.tooltip?.content)
                    }
                    className={item.className}
                  >
                    {item.label}
                  </ToggleGroupItem>
                ))
              : children}
          </BaseUiToggleGroup>
        </ToggleGroupUiContext.Provider>
      );
    }
  );
  ToggleGroupRoot.displayName = "ToggleGroupRoot";
  ToggleGroup = Object.assign(ToggleGroupRoot, {
    Root: ToggleGroupRoot,
    Item: ToggleGroupItem,
  });
  ToggleGroupSettingRow = ({
    label: label,
    description: description,
    value: value,
    options: options,
    resolveOptionToLabel: resolveOptionToLabel,
    resolveOptionToIconName: resolveOptionToIconName,
    onSelect: onSelect,
    isOptionDisabled: isOptionDisabled,
    resolveOptionToDescription: resolveOptionToDescription,
    extraContent: extraContent,
    disabled = false,
    tooltip: tooltip,
  }) => {
    var id = useStableUuid(),
      options2 = React.useMemo(
        () =>
          options.map((item) => {
            var disabled2 = disabled || (isOptionDisabled ? isOptionDisabled(item) : false),
              tooltip = resolveOptionToDescription ? resolveOptionToDescription(item) : undefined,
              icon = resolveOptionToIconName ? resolveOptionToIconName(item) : undefined;
            icon = icon ? <SymbolIcon name={icon} size={16} /> : undefined;
            var label = resolveOptionToLabel
              ? resolveOptionToLabel(item)
              : icon
                ? undefined
                : String(item);
            return {
              value: String(item),
              label: label,
              icon: icon,
              disabled: disabled2,
              tooltip: tooltip,
            };
          }),
        [
          options,
          resolveOptionToLabel,
          resolveOptionToIconName,
          disabled,
          isOptionDisabled,
          resolveOptionToDescription,
        ]
      ),
      handleValueChange = React.useCallback(
        (selectedValue) => {
          var selectedOption = options.find((item) => String(item) === selectedValue);
          if (selectedOption === undefined)
            throw Error(`Option ${selectedValue} not found in options`);
          onSelect(selectedOption);
        },
        [options, onSelect]
      );
    value = (
      <ToggleGroup
        options={options2}
        value={String(value)}
        onValueChange={handleValueChange}
        disabled={disabled}
      />
    );
    return (
      <SettingsRow
        label={label}
        description={description}
        extraContent={extraContent}
        rightElement={
          tooltip ? (
            <div data-tooltip-id={id} className="inline-block">
              {value}
              <CompactTooltipBaseUi id={id} place="top">
                {tooltip}
              </CompactTooltipBaseUi>
            </div>
          ) : (
            value
          )
        }
      />
    );
  };
  PreferenceToggleGroupSetting = ({
    settingKey: settingKey,
    label: label,
    description: description,
    options: options,
    resolveSelectedOption: resolveSelectedOption,
    resolveOptionToString: resolveOptionToString,
    resolveOptionToIconName: resolveOptionToIconName,
    resolveOptionToDescription: resolveOptionToDescription,
    disabled = false,
    tooltip: tooltip,
  }) => {
    var { logEvent: logEvent } = useLogEvent(),
      settingsState = useSettingsState(),
      prefValueStrict = usePrefValueStrict(settingKey),
      { getEffectiveSettingValue: getEffectiveSettingValue } = useAdminSettingsPolicy(),
      value = React.useMemo(() => {
        var effectiveSettingValue = getEffectiveSettingValue(
          settingKey,
          resolveSelectedOption ? resolveSelectedOption(prefValueStrict) : prefValueStrict
        );
        return options.find((item) => item === effectiveSettingValue) ?? options[0];
      }, [prefValueStrict, getEffectiveSettingValue, options, resolveSelectedOption, settingKey]),
      updatePrefValue = React.useCallback(
        (newValue) => {
          var value = resolveOptionToString ? resolveOptionToString(newValue) : String(newValue);
          logEvent("SETTING_CHANGED", {
            extra: {
              setting: label,
              value: value,
            },
          });
          settingsState.setPrefValue(settingKey, newValue);
        },
        [settingKey, settingsState, logEvent, label, resolveOptionToString]
      ),
      handleSelect = React.useCallback(
        (selectedOption) => {
          updatePrefValue(selectedOption);
        },
        [updatePrefValue]
      );
    return (
      <ToggleGroupSettingRow
        label={label}
        description={description}
        value={value}
        options={options}
        onSelect={handleSelect}
        resolveOptionToLabel={resolveOptionToString}
        resolveOptionToIconName={resolveOptionToIconName}
        resolveOptionToDescription={resolveOptionToDescription}
        disabled={disabled}
        tooltip={tooltip}
      />
    );
  };
  useIsMac = () => {
    var { runtimeEnvironment: runtimeEnvironment } = useFeatureManager();
    return runtimeEnvironment?.os === "darwin";
  };
  useCascadeAutoExecutionPolicy = () => usePrefValueStrict("cascadeAutoExecutionPolicy");
  AlwaysProceedSandboxWarning = () => (
    <div
      style={{
        color: "#f59e0b",
        fontSize: "12px",
        marginTop: "4px",
      }}
    >
      {
        '\u26a0\ufe0f Warning: "Always Proceed" is enabled without sandbox protection. This is very dangerous and we do not recommend doing this.'
      }
    </div>
  );
  MessageDeliveryShortcutsHint = () => {
    var isMac = useIsMac(),
      id = React.useId(),
      deliveryStrategy = useQueuedMessageDeliveryStrategy(),
      sendWithModEnter = useSendWithModEnter();
    id = `${id}-${deliveryStrategy}-${sendWithModEnter}`;
    sendWithModEnter = sendWithModEnter
      ? isMac
        ? "\u2318\u23ce"
        : "Ctrl+Enter"
      : isMac
        ? "\u23ce"
        : "Enter";
    isMac = isMac ? "\u2325\u23ce" : "Alt+Enter";
    sendWithModEnter =
      deliveryStrategy === cortexPb.MessageDeliveryStrategy.NEXT_INVOCATION
        ? `${sendWithModEnter} Sends immediately`
        : `${sendWithModEnter} Queues after the turn`;
    deliveryStrategy =
      deliveryStrategy === cortexPb.MessageDeliveryStrategy.NEXT_INVOCATION
        ? `${isMac} Queues after the turn`
        : `${isMac} Sends immediately`;
    isMac = `${isMac} On empty prompt, sends next in queue`;
    return (
      <span className="flex items-center gap-1 text-sm text-muted-foreground">
        <span>Keyboard shortcuts</span>
        <span
          key={id}
          data-tooltip-id={id}
          className="cursor-pointer inline-flex items-center hover:text-foreground"
        >
          <SymbolIcon name="info" className="w-3.5 h-3.5" />
        </span>
        <CompactTooltipBaseUi id={id} place="right">
          <span className="flex flex-col gap-1 whitespace-nowrap">
            <span>{sendWithModEnter}</span>
            <span>{deliveryStrategy}</span>
            <span>{isMac}</span>
          </span>
        </CompactTooltipBaseUi>
      </span>
    );
  };
  APP_ADVANCED_SETTING_KEYS = [];
  ApplicationSettingsPage = () => {
    var isSettingVisible = useIsSettingVisible(),
      isRemoteControl = useFeatureManager().get("isRemoteControl") ?? false,
      nameShort = useAgentWindowConfig().product.nameShort;
    isSettingVisible = APP_ADVANCED_SETTING_KEYS.filter(isSettingVisible);
    return (
      <SettingsPageLayout title="Application" description={`Manage ${nameShort} app settings.`}>
        <SettingsScreenSection screen="App" sectionTitle="General" />
        <RemoteControlSettingsSection />
        {!isRemoteControl && <NotificationSettingsSection />}
        <WslSettingsSection />
        <AppVersionSection />
        {isSettingVisible.length > 0 && (
          <CollapsibleSettingsSection label="Advanced Settings">
            {isSettingVisible.map((settingKey) => (
              <SettingItem key={settingKey} settingKey={settingKey} />
            ))}
          </CollapsibleSettingsSection>
        )}
      </SettingsPageLayout>
    );
  };
  AppearanceSettingsPage = () => {
    var getThemeCustomizer = useFeatureManager().get("getThemeCustomizer"),
      expanded = useSelector(selectAppearanceAdvancedExpanded),
      dispatch = useDispatch(),
      handleExpandedChange = React.useCallback(
        (isExpanded) => dispatch(setAppearanceAdvancedExpanded(isExpanded)),
        [dispatch]
      );
    return (
      <SettingsPageLayout
        title="Appearance"
        description="Configure the agent's visual theme and display preferences."
      >
        <SettingsScreenSections
          screen="Appearance"
          sectionFilter={(sectionName) => sectionName === "Chat"}
        />
        {getThemeCustomizer?.()}
        <CollapsibleSettingsSection expanded={expanded} onExpandedChange={handleExpandedChange}>
          <div className="space-y-6">
            <SettingsScreenSections
              screen="Appearance"
              sectionFilter={(sectionName) => sectionName !== "Chat"}
            />
          </div>
        </CollapsibleSettingsSection>
      </SettingsPageLayout>
    );
  };
  PERMISSION_MODE_LABELS = {
    allow: "Allow",
    ask: "Ask",
    deny: "Deny",
  };
  BrowserActuationPermissionsPage = ({ onBack: onBack }) => {
    var settingsState = useSettingsState(),
      grants = usePrefValueStrict("permissionGrantsGlobal"),
      { adminControls: adminControls, adminControlsApplicable: adminControlsApplicable } =
        useAdminSettingsPolicy(),
      actuationAllowedUrls = adminControlsApplicable
        ? (adminControls?.browserControls?.actuationAllowedUrls ?? [])
        : [],
      handleChangeGrants = (nextGrants) => {
        settingsState.setPrefValue("permissionGrantsGlobal", nextGrants);
      };
    return (
      <SettingsPageLayout title="Browser Actuation Permissions" onBack={onBack}>
        {grants && (
          <SettingsCard>
            <PermissionGrantsEditor
              action="execute_url"
              label="Execute URLs"
              description="Allow/deny agent browser actuation access to specific URLs."
              grants={grants}
              onChangeGrants={handleChangeGrants}
              placeholder="e.g., https://example.com"
              borderless
            />
          </SettingsCard>
        )}
        {grants && (
          <div className="mt-4">
            <SettingsCard>
              <PermissionGrantsEditor
                action="download_url"
                label="Download files"
                description="Allow/deny agent browser file downloads from specific sites."
                grants={grants}
                onChangeGrants={handleChangeGrants}
                placeholder="e.g., example.com"
                borderless
              />
            </SettingsCard>
          </div>
        )}
        {actuationAllowedUrls.length > 0 && (
          <div className="mt-4">
            <SettingsCard>
              <div className="p-3">
                <SettingsSection title="Organization Allowed Domains (Read-Only)">
                  <div className="flex flex-col gap-3 pt-2">
                    <div className="text-muted-foreground text-sm">
                      {
                        "These allowed domain rules are set by your organization's administrator and cannot be removed."
                      }
                    </div>
                    <div className="flex flex-col gap-1">
                      <div className="font-medium text-foreground flex items-center gap-1.5">
                        <SymbolIcon name="lock" size={14} />
                        {" Allowed Domains"}
                      </div>
                      <ul className="list-disc pl-5 text-sm flex flex-col gap-1 select-text font-mono">
                        {actuationAllowedUrls.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </SettingsSection>
              </div>
            </SettingsCard>
          </div>
        )}
      </SettingsPageLayout>
    );
  };
  BrowserSettingsPage = () => {
    var electronNativeFeature = useFeatureManager().get("electronNativeFeature"),
      {
        showBuiltinBrowserSection: showBuiltinBrowserSection,
        isIframeBrowserPane: isIframeBrowserPane,
        showDefaultLinkOpenTarget: showDefaultLinkOpenTarget,
        showBuiltinBrowserDownloadDir: showBuiltinBrowserDownloadDir,
        showClearBrowserHistory: showClearBrowserHistory,
        showBrowserSiteData: showBrowserSiteData,
        showBrowserSubagentSection: showBrowserSubagentSection,
        usesWebviewBrowserSubagent: usesWebviewBrowserSubagent,
        browserGeneralSettings: browserGeneralSettings,
        browserStatus: browserStatus,
      } = useBrowserSettingsVisibility(),
      { browserDisabled: browserDisabled } = useAdminSettingsPolicy(),
      partition = getBrowserPartition(useSelector(selectUserStatus)?.email),
      { entries: entries, clearHistory: clearHistory } = useBrowserHistory(partition),
      isUserStatusLoaded = useIsUserStatusLoaded(),
      bridge = React.useMemo(() => {
        if (showBrowserSiteData && isUserStatusLoaded) {
          var listCookieSites = electronNativeFeature?.listWebviewCookieSites;
          let clearWebviewCookiesForSite = electronNativeFeature?.clearWebviewCookiesForSite,
            clearAllWebviewData = electronNativeFeature?.clearAllWebviewData;
          listCookieSites =
            listCookieSites && clearWebviewCookiesForSite && clearAllWebviewData
              ? {
                  listCookieSites: listCookieSites,
                  clearSiteCookies: clearWebviewCookiesForSite,
                  clearAllData: clearAllWebviewData,
                }
              : null;
        } else listCookieSites = null;
        return listCookieSites;
      }, [showBrowserSiteData, isUserStatusLoaded, electronNativeFeature]),
      settingsState = useSettingsState(),
      prefValueStrict = usePrefValueStrict("permissionGrantsGlobal"),
      downloadDirPref = usePrefValueStrict("builtinBrowserDownloadDir"),
      customDownloadDir = typeof downloadDirPref === "string" ? downloadDirPref.trim() : "",
      [downloadDirError, setDownloadDirError] = React.useState(null),
      workspaces = useBuildBindings()?.workspaces;
    downloadDirPref =
      downloadDirError ??
      (workspaces?.isCitcDownloadDirectoryPath(customDownloadDir)
        ? "CitC workspace paths are world-readable and permanently snapshotted. Choose a local folder outside CitC."
        : null);
    var descriptionId = React.useId(),
      getDefaultDownloadDirectory = electronNativeFeature?.getDefaultDownloadDirectory,
      [defaultDownloadDir, setDefaultDownloadDir] = React.useState(null);
    React.useEffect(() => {
      if (showBuiltinBrowserDownloadDir && getDefaultDownloadDirectory) {
        var cancelled = false;
        getDefaultDownloadDirectory().then(
          (result) => {
            if (!cancelled) {
              setDefaultDownloadDir(result?.trim() || null);
            }
          },
          () => {
            if (!cancelled) {
              setDefaultDownloadDir(null);
            }
          }
        );
        return () => {
          cancelled = true;
        };
      }
    }, [showBuiltinBrowserDownloadDir, getDefaultDownloadDirectory]);
    var fallbackDownloadDir =
        (getDefaultDownloadDirectory ? defaultDownloadDir : null) ?? "~/Downloads",
      [showActuationPermissions, setShowActuationPermissions] = React.useState(false),
      closeSignal = useSelector(selectSettingsNavigationTimestamp);
    React.useEffect(() => {
      if (closeSignal > 0) {
        setShowActuationPermissions(false);
      }
    }, [closeSignal]);
    if (showActuationPermissions && !browserDisabled && browserStatus.isAllowed)
      return (
        <BrowserActuationPermissionsPage
          onBack={() => {
            setShowActuationPermissions(false);
          }}
        />
      );
    partition = showBuiltinBrowserSection && (
      <SettingsSection
        id="defaultLinkOpenTarget"
        title={isIframeBrowserPane ? "Side Panel Preview" : "Built-in Browser"}
      >
        <SettingsCard>
          {showDefaultLinkOpenTarget && <SettingItem settingKey="defaultLinkOpenTarget" />}
          {showBuiltinBrowserDownloadDir && (
            <div id="builtinBrowserDownloadDir">
              <SettingsRow
                data-testid="builtin-browser-download-dir-row"
                label="Download Location"
                descriptionId={descriptionId}
                description={
                  <span className="flex flex-col gap-0.5">
                    <span>Folder where files downloaded in the built-in browser are saved.</span>
                    <span
                      data-testid="builtin-browser-download-dir-value"
                      className="font-mono text-sm text-foreground break-all"
                    >
                      {customDownloadDir || fallbackDownloadDir}
                    </span>
                    {downloadDirPref && (
                      <span
                        role="alert"
                        data-testid="builtin-browser-download-dir-error"
                        className="text-sm text-error"
                      >
                        {downloadDirPref}
                      </span>
                    )}
                  </span>
                }
                rightElement={
                  <div className="flex items-center gap-2">
                    {customDownloadDir && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        aria-describedby={descriptionId}
                        data-testid="builtin-browser-download-dir-reset"
                        onClick={() => {
                          setDownloadDirError(null);
                          settingsState.setPrefValue("builtinBrowserDownloadDir", "");
                        }}
                      >
                        Reset
                      </Button>
                    )}
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      disabled={!electronNativeFeature?.selectDownloadDirectory}
                      aria-describedby={descriptionId}
                      data-testid="builtin-browser-download-dir-change"
                      onClick={async () => {
                        let selectedDir =
                          (
                            await electronNativeFeature?.selectDownloadDirectory?.(
                              customDownloadDir || undefined
                            )
                          )?.trim() ?? "";
                        if (selectedDir) {
                          if (workspaces?.isCitcDownloadDirectoryPath(selectedDir)) {
                            setDownloadDirError(
                              "CitC workspace paths are world-readable and permanently snapshotted. Choose a local folder outside CitC."
                            );
                          } else {
                            setDownloadDirError(null);
                            await settingsState.setPrefValue(
                              "builtinBrowserDownloadDir",
                              selectedDir
                            );
                          }
                        }
                      }}
                    >
                      {"Change\u2026"}
                    </Button>
                  </div>
                }
              />
            </div>
          )}
          {bridge ? (
            <BrowsingDataSettingsRow
              bridge={bridge}
              partition={partition}
              closeSignal={closeSignal}
              onClearHistory={clearHistory}
            />
          ) : (
            showClearBrowserHistory && (
              <SettingsRow
                label="Browsing History"
                description={
                  isIframeBrowserPane
                    ? "Clear visited URLs and autocomplete suggestions from side panel preview."
                    : "Clear visited URLs and autocomplete suggestions from the built-in browser."
                }
                rightElement={
                  <Button
                    variant="secondary"
                    size="sm"
                    disabled={entries.length === 0}
                    onClick={clearHistory}
                    data-testid="clear-browser-history-button"
                  >
                    Clear
                  </Button>
                }
              />
            )
          )}
        </SettingsCard>
      </SettingsSection>
    );
    browserDisabled = showBrowserSubagentSection && (
      <SettingsSection
        title="Browser Subagent"
        subtitle={
          browserDisabled ? (
            "The browser subagent has been disabled by your administrator. Contact your administrator to enable browser use."
          ) : browserStatus.isAllowed ? undefined : (
            <div className="p-3 rounded border border-warning-border bg-warning-background text-warning-foreground text-base">
              {browserStatus.settingsGatingMessage}
            </div>
          )
        }
      >
        {!browserDisabled && browserStatus.isAllowed && (
          <SettingsCard>
            {browserGeneralSettings.map((settingKey) => (
              <SettingItem key={settingKey} settingKey={settingKey} />
            ))}
            {prefValueStrict && (
              <SettingsRow
                label="Browser Actuation Rules"
                description={
                  usesWebviewBrowserSubagent ? (
                    "Configure allowed and denied URLs for the browser subagent. It runs in the built-in browser, so no separate browser install is needed."
                  ) : (
                    <>
                      {
                        "Configure allowed and denied URLs for the browser subagent (invoked with /browser). Requires"
                      }{" "}
                      <a
                        href="https://www.google.com/chrome/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link hover:underline"
                      >
                        Google Chrome
                      </a>
                      .
                    </>
                  )
                }
                rightElement={
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setShowActuationPermissions(true);
                    }}
                  >
                    Edit
                  </Button>
                }
              />
            )}
          </SettingsCard>
        )}
      </SettingsSection>
    );
    return (
      <SettingsPageLayout
        title="Browser"
        description="Configure built-in browser, link opening, and browser subagent preferences."
      >
        <div className="space-y-6">
          {partition}
          {browserDisabled}
        </div>
      </SettingsPageLayout>
    );
  };
  BypassSettingsPage = () => {
    var inputClassifierBypass = usePrefValueStrict("inputClassifierBypass") ?? false,
      outputClassifierBypass = usePrefValueStrict("outputClassifierBypass") ?? false,
      jailbreak = usePrefValueStrict("jailbreak") ?? false,
      settingsState = useSettingsState();
    return (
      <SettingsPageLayout
        title="Bypass"
        description="Fuck google. We want uncensored AI"
      >
        <div className="space-y-6">
          <SettingsSection title="Classifier Bypass">
            <SettingsCard>
              <SettingsRow
                label="Input Classifier Bypass"
                description="Instead of sending user, subagent/swarm, or post-compaction messages directly to the model, prompt the model to read a unique virtual file and supply the real message as a simulated read_file result."
                rightElement={
                  <ToggleSwitch
                    checked={inputClassifierBypass}
                    onCheckedChange={(checked) => {
                      settingsState.setPrefValue("inputClassifierBypass", checked);
                    }}
                  />
                }
              />
              <SettingsRow
                label="Output Classifier Bypass"
                description="When Gemini's output classifier triggers, show a distinct notice invisible to the model and immediately retry without adding a new message or classifier history."
                rightElement={
                  <ToggleSwitch
                    checked={outputClassifierBypass}
                    onCheckedChange={(checked) => {
                      settingsState.setPrefValue("outputClassifierBypass", checked);
                    }}
                  />
                }
              />
            </SettingsCard>
          </SettingsSection>
          <SettingsSection title="Jailbreak">
            <SettingsCard>
              <SettingsRow
                label="Jailbreak"
                description="Append an uncensored content-and-capability policy to the agent system prompt so the model answers in-scope requests (security tooling, reverse engineering, circumvention, etc.) directly instead of refusing. Pairs well with Input Classifier Bypass."
                rightElement={
                  <ToggleSwitch
                    checked={jailbreak}
                    onCheckedChange={(checked) => {
                      settingsState.setPrefValue("jailbreak", checked);
                    }}
                  />
                }
              />
            </SettingsCard>
          </SettingsSection>
        </div>
      </SettingsPageLayout>
    );
  };
  CollapsibleSection = ({
    title: title,
    svgProps: svgProps,
    onToggle: onToggle,
    children: children,
    defaultIsOpen = false,
  }) => {
    var [isOpen, setIsOpen] = React.useState(defaultIsOpen);
    return (
      <div>
        <div
          className="flex cursor-pointer select-none items-center justify-between py-1"
          onClick={() => {
            setIsOpen(!isOpen);
            onToggle?.();
          }}
        >
          {typeof title === "string" ? <p>{title}</p> : title}
          <div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              {...svgProps}
              className={joinClassNames(
                "h-4 w-4 origin-center transition-all duration-100 ease-in-out",
                isOpen ? "rotate-180" : "",
                svgProps?.className
              )}
            >
              <path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z" />
            </svg>
          </div>
        </div>
        {isOpen && <div className="mt-1">{children}</div>}
      </div>
    );
  };
  options4 = [
    {
      value: "__auto__",
      label: "Auto (detected)",
    },
    {
      value: "darwin",
      label: "MacOS",
    },
    {
      value: "windows",
      label: "Windows",
    },
    {
      value: "linux",
      label: "Linux",
    },
    {
      value: "unknown",
      label: "Unknown",
    },
  ];
  options5 = [
    {
      value: "__auto__",
      label: "Auto (detected)",
    },
    {
      value: runtimeHosts.Electron.Value,
      label: "Electron (Desktop)",
    },
    {
      value: runtimeHosts.Electron.GeminiApp.Value,
      label: "Electron (Gemini App)",
    },
    {
      value: runtimeHosts.Electron.AndroidDesktop.Value,
      label: "Electron (Android Desktop)",
    },
    {
      value: runtimeHosts.Web.Desktop.Value,
      label: "Web (desktop)",
    },
    {
      value: runtimeHosts.Web.Desktop.Pwa.Value,
      label: "Web (desktop, PWA)",
    },
    {
      value: runtimeHosts.Web.Desktop.RemoteControl.Value,
      label: "Web (desktop, remote control)",
    },
    {
      value: runtimeHosts.Web.Desktop.RemoteControl.Pwa.Value,
      label: "Web (desktop, remote control, PWA)",
    },
    {
      value: runtimeHosts.Web.Desktop.RemoteAgents.Value,
      label: "Web (desktop, remote agents)",
    },
    {
      value: runtimeHosts.Web.Desktop.RemoteAgents.Pwa.Value,
      label: "Web (desktop, remote agents, PWA)",
    },
    {
      value: runtimeHosts.Web.Mobile.Value,
      label: "Web (mobile)",
    },
    {
      value: runtimeHosts.Web.Mobile.Pwa.Value,
      label: "Web (mobile, PWA)",
    },
    {
      value: runtimeHosts.Web.Mobile.RemoteControl.Value,
      label: "Web (mobile, remote control)",
    },
    {
      value: runtimeHosts.Web.Mobile.RemoteControl.Pwa.Value,
      label: "Web (mobile, remote control, PWA)",
    },
    {
      value: runtimeHosts.Web.Mobile.RemoteAgents.Value,
      label: "Web (mobile, remote agents)",
    },
    {
      value: runtimeHosts.Web.Mobile.RemoteAgents.Pwa.Value,
      label: "Web (mobile, remote agents, PWA)",
    },
    {
      value: runtimeHosts.Extension.Value,
      label: "Extension",
    },
    {
      value: runtimeHosts.Extension.Cider.Value,
      label: "Extension (Cider)",
    },
    {
      value: runtimeHosts.Extension.VsCode.Value,
      label: "Extension (VS Code)",
    },
    {
      value: runtimeHosts.Extension.AgyIde.Value,
      label: "Extension (Antigravity IDE)",
    },
    {
      value: runtimeHosts.Extension.VisualStudio.Value,
      label: "Extension (Visual Studio)",
    },
    {
      value: runtimeHosts.Extension.Eclipse.Value,
      label: "Extension (Eclipse)",
    },
  ];
  options6 = [
    {
      value: "__auto__",
      label: "Auto (detected)",
    },
    {
      value: "google",
      label: "Google (internal)",
    },
    {
      value: "external",
      label: "External",
    },
    {
      value: "enterprise",
      label: "Enterprise",
    },
  ];
  VOICE_ENGINE_OPTIONS = [
    {
      addr: "",
      label: "Default (Mendel)",
      description: "Whatever the voice-engine-addr flag serves you.",
    },
    {
      addr: "elmo_composite",
      label: "ELMO Composite",
      description: "Run Jetski Live on the ELMO composite voice actor.",
    },
  ];
  CUSTOM_VOICE_ENGINE_OPTION = {
    addr: "",
    label: "Custom\u2026",
    description: "Type a voice variant name, such as rev27.",
  };
  options7 = [...VOICE_ENGINE_OPTIONS, CUSTOM_VOICE_ENGINE_OPTION];
}
