// @ts-nocheck
/*
 * Antigravity v2.34.0 — Pre-build ES Module (05_connectrpc_services)
 * Description: ConnectRPC / gRPC-Web transport and service definitions
 * Top-level functions: 188 | JSX elements: 0 | Exports: 392 | Imports from 3 modules
 */

import { React } from "../runtime/vendors";
import { __S } from "../runtime/sharedState";
import {
  codeiumCommonPb,
  ErrorInfoSchema,
  file_google_protobuf_any,
  file_google_protobuf_timestamp,
  file_google_internal_cloud_code_v1internal_credits,
  file_google_internal_cloud_code_v1internal_onboarding,
  file_google_api_visibility,
  file_google_api_inclusion,
  toBinary,
  file_google_api_field_behavior,
  file_google_protobuf_duration,
  base64Decode,
  enumDesc,
  file_google_api_http,
  create,
  file_google_protobuf_struct,
  file_google_api_policy,
  extDesc,
  file_google_api_resource,
  fromBinary,
  fileDesc,
  file_net_proto2_proto_descriptor,
  file_storage_datapol_annotations_proto_semantic_annotations,
  file_apps_framework_data_service_annotations,
  messageDesc,
  useToolkitServicesContext,
} from "./01_closure_runtime_and_contexts";
import {
  cortexPb,
  file_third_party_jetski_chat_client_server_pb_chat_client_server,
  file_third_party_jetski_diff_action_pb_diff_action,
  file_third_party_jetski_chat_pb_chat,
  file_third_party_jetski_context_module_pb_context_module,
  file_third_party_jetski_index_pb_index,
} from "./03_protobuf_schemas_b";
import {
  startsWithIgnoreCase,
  uiErrorIds,
  isLinux,
  Emitter3,
  file_third_party_jetski_cortex_pb_custom_extensions,
  geminiCoderTrajectoryPb,
  pathNormalize,
  isWindowsPlatform,
  createFileUri,
  pathResolve,
  metaKey,
  pathRelative,
  isWeb,
  pathDirname,
  compareSubstringIgnoreCase,
  getRoot,
  isEqualOrParent,
  posix2,
  tryParseUri,
  equals,
  pathSep,
  fromJsonString,
  toJsonString,
  jetskiCortexPb,
} from "./04_protobuf_xstate_diff";
export let CustomThemeSeedsSchema;
export let GetCascadeTrajectoryRequestSchema;
export let CreateDirectoryRequestSchema;
export let DeleteAgentMessageRequestSchema;
export let FulfillAgentBrowserRequestRequestSchema;
export let noopStateProvider;
export let ConfigOverridesSchema;
export let CompleteMcpOAuthRequestSchema;
export let SignOutPluginAuthProviderRequestSchema;
export let ResolveFolderRequestSchema;
export let TriggerOptionSchema;
export let DisconnectMcpOAuthRequestSchema;
export let SHIFTED_KEY_MAP;
export let SetDefaultPluginAuthAccountRequestSchema;
export let CloneGitHubRepoRequestSchema;
export let CommandPaletteFeature;
export let FieldValuesSchema;
export let StartMcpOAuthSignInRequestSchema;
export let SetPluginAuthAccountLabelRequestSchema;
export let ResolveWorkspaceUrlPreviewRequestSchema;
export let REMOTE_PATH_PREFIX_REGEX;
export let observableState;
export let GetLoadCodeAssistRequestSchema;
export let GetAllWorkflowsRequestSchema;
export let StartPluginAuthSignInRequestSchema;
export let SearchDriveFilesRequestSchema;
export let DEFAULT_FLAG_OVERRIDES;
export let observableState2;
export let GetAvailableModelsRequestSchema;
export let GetAllRulesRequestSchema;
export let DeleteSkillRequestSchema;
export let GetChangelistStatusRequestSchema;
export let CONTRAST_SURFACE_PRESETS;
export let selector;
export let RetrieveUserQuotaSummaryRequestSchema;
export let GetCustomizationStatesRequestSchema;
export let PluginFacetSchema;
export let GetGerritChangeStatusRequestSchema;
export let ArtifactWidth;
export let GetRemoteControlInfoRequestSchema;
export let GetAllSkillsRequestSchema;
export let SkillFacetSchema;
export let GetGoogleChatLinkInfoRequestSchema;
export let ARTIFACT_MAX_WIDTH_MAP;
export let GetUserStatusRequestSchema;
export let ListMcpResourcesRequestSchema;
export let COMMAND_IDS;
export let MarketplaceCustomizationSchema;
export let GetGitHubPullRequestsRequestSchema;
export let OnboardingRole;
export let GetRepoInfosRequestSchema;
export let Ii;
export let ListMcpPromptsRequestSchema;
export let SIDEBAR_SELECT_ITEM_COMMANDS;
export let GetMarketplaceBundlesRequestSchema;
export let CreateScratchProjectFolderRequestSchema;
export let OnboardingScreen;
export let GetLocalUserInfoRequestSchema;
export let asProjectId;
export let GetMcpPromptRequestSchema;
export let BASE_COMMAND_METADATA;
export let SearchMarketplaceRequestSchema;
export let WatchVersionControlStateRequestSchema;
export let GetJJWorktreesRequestSchema;
export let asWorkspaceUri;
export let GetMcpAppResourceRequestSchema;
export let GetMarketplaceFeaturedRequestSchema;
export let GetVersionControlFileContentRequestSchema;
export let CreateWorktreeRequestSchema;
export let asWorkspaceUri2;
export let LaunchMcpAppRequestSchema;
export let GetOnboardingPersonasRequestSchema;
export let GetCommitDetailsRequestSchema;
export let DARK_SEMANTIC_COLORS;
export let GetBattleWorktreeDiffRequestSchema;
export let CallMcpAppToolRequestSchema;
export let GetMarketplaceCustomizationRequestSchema;
export let CheckoutCommitRequestSchema;
export let DARK_CHART_COLORS;
export let CreateCitcWorkspaceRequestSchema;
export let SendActionToChatPanelRequestSchema;
export let InstallCustomizationRequestSchema;
export let GitStageRequestSchema;
export let LIGHT_SEMANTIC_COLORS;
export let FetchUserInfoRequestSchema;
export let GetMendelFlagsRequestSchema;
export let IncludeBundleMemberRequestSchema;
export let GitUnstageRequestSchema;
export let LIGHT_CHART_COLORS;
export let SetUserInfoRequestSchema;
export let ConvertTrajectoryToMarkdownRequestSchema;
export let useLatestRef4;
export let GetTokenBaseRequestSchema;
export let GitCommitRequestSchema;
export let ATOM_ONE_LIGHT_THEME;
export let file_third_party_jetski_project_pb_project;
export let GetDebugDiagnosticsRequestSchema;
export let runtimeHosts;
export let ImportProjectFromUrlRequestSchema;
export let ValidateTerminalSetupScriptRequestSchema;
export let GitDiscardRequestSchema;
export let ATOM_ONE_DARK_THEME;
export let ResourceSchema;
export let WarmUpEnvironmentRequestSchema;
export let CreateTrajectoryShareRequestSchema;
export let JetboxReadAppStateRequestSchema;
export let GitPushRequestSchema;
export let ResourcesSchema;
export let GetTurnDiffRequestSchema;
export let GetAvailableCascadePluginsRequestSchema;
export let JetboxReadUserConfigRequestSchema;
export let FetchAdminControlsRequestSchema;
export let ProjectSettingsSchema;
export let GetTrajectoryFileDiffsRequestSchema;
export let CONVERSATION_MAX_WIDTHS;
export let ReadFileRequestSchema;
export let JetboxWriteSummaryRequestSchema;
export let GetHoverRequestSchema;
export let ProjectSchema;
export let GetCodeActionDiffRequestSchema;
export let options3;
export let ReadFileResponseSchema;
export let JetboxDeleteSummaryRequestSchema;
export let GetDefinitionRequestSchema;
export let extUriRelativePath;
export let NewEnvironmentArgsSchema;
export let HOST_SETTINGS_SCREENS;
export let CheckDevToolsActivePortRequestSchema;
export let JetboxSubscribeToSummariesResponseSchema;
export let GetReferencesRequestSchema;
export let LoadSharedTrajectoryRequestSchema;
export let WriteFileRequestSchema;
export let SearchFilesRequestSchema;
export let ListContextProvidersRequestSchema;
export let set3;
export let StartCascadeRequestSchema;
export let UploadToDriveRequestSchema;
export let SearchConversationsRequestSchema;
export let ResolveContextUriRequestSchema;
export let SlashCommandDefinitionSchema;
export let joinClassNames;
export let InlineFileSchema;
export let DEFAULT_PROJECT_4K_MODE_COPY;
export let ForkConversationRequestSchema;
export let AgentBrowserWireResponseSchema;
export let UserSettingsSchema;
export let GetSlashCommandsRequestSchema;
export let ReadDirRequestSchema;
export let SendAgentMessageRequestSchema;
export let SubscribeToAgentBrowserRequestsRequestSchema;
export let CogWorkspaceConfigSchema;
export let WatchDirectoryRequestSchema;
export let GetSidecarEventsRequestSchema;
export let UpdateAgentBrowserSubscriptionRequestSchema;
export let observableState3;
export let GoogleSpecificConfigSchema;
export let GetTrajectoryTurnsRequestSchema;
export let SetBrowserOpenConversationRequestSchema;
export let GetSidecarLogsRequestSchema;
export let GetVoiceCallDebugRequestSchema;
export let SeenNuxUidsSchema;
export let GetChapterTitlesRequestSchema;
export let RegisterInteractionRequestSchema;
export let ListSidecarLogFilesRequestSchema;
export let GitHubPullRequestErrorCode;
export let JetboxAppStateSchema;
export let AnalyticsEventSchema;
export let ResolveSidecarConfigRequestSchema;
export let LanguageServerService;
export let MendelExperimentProvider;
export let GetAllCascadeTrajectoriesRequestSchema;
export let RecordAnalyticsEventRequestSchema;
export let ListTriggerOptionsRequestSchema;
export let CancelCascadeInvocationRequestSchema;
export let RecordErrorRequestSchema;
export let ListTriggersRequestSchema;
export let ForceStopCascadeTreeRequestSchema;
export let RecordObservabilityDataRequestSchema;
export let CreateTriggerRequestSchema;
export let UserSettingsSchema2;
export let UserConfigSchema;
export let CancelCascadeStepsRequestSchema;
export let ListPagesRequestSchema;
export let UpdateTriggerRequestSchema;
export let InteractionSchema;
export let ConversationGroupConfigSchema;
export let SkipBrowserSubagentRequestSchema;
export let OpenUrlRequestSchema;
export let DeleteTriggerRequestSchema;
export let NUXInteractionSchema;
export let PluginUserConfigSchema;
export let EditorStateSchema;
export let FocusUserPageRequestSchema;
export let RunTriggerRequestSchema;
export let G1ReferralInteractionSchema;
export let DetectBattleModeAutoTriggerRequestSchema;
export let CaptureConsoleLogsRequestSchema;
export let ListEnvironmentsRequestSchema;
export let CascadePluginRemoteConfigTemplateSchema;
export let StartBattleModeRequestSchema;
export let CaptureScreenshotRequestSchema;
export let DeleteAllUserDataRequestSchema;
export let GitFolderSchema;
export let GetContribVariantsRequestSchema;
export let HandleScreenRecordingRequestSchema;
export let GetUserDataDeletionStatusRequestSchema;
export let Code;
export let EnvironmentSchema;
export let EndBattleModeRequestSchema;
export let GetAgentScriptsRequestSchema;
export let StartAudioTranscriptionRequestSchema;
export let PermissionGrantsSchema;
export let RemoteTriggerSchema;
export let EliminateBattleModeArmRequestSchema;
export let GetAgentScriptsResponseSchema;
export let GetInputCompletionRequestSchema;
export let SecurityPluginSettingsSchema;
export let file_third_party_jetski_language_server_pb_language_server;
export let SaveMediaAsArtifactRequestSchema;
export let ListCustomizationPathsByFileRequestSchema;
export let SendInputCompletionFeedbackRequestSchema;
export let ConnectError;
export let VcsWorkspaceStateSchema;
export let ProjectEnvironmentConfigSchema;
export let DeleteMediaArtifactRequestSchema;
export let UpdateCustomizationPathsFileRequestSchema;
export let CogWorkspaceOptionsSchema;
export let PostOnboardingStateSchema;
export let SendUserCascadeMessageRequestSchema;
export let RevertToCascadeStepRequestSchema;
export let GetAllPluginsRequestSchema;
export let CreateMagicProjectRequestSchema;
export let CustomKeybindingSchema;
export let StatUriRequestSchema;
export let GetRevertPreviewRequestSchema;
export let PluginSchema;
export let GetPermissionSettingsRequestSchema;
export let CustomKeybindingListSchema;
export let UpdateCustomizationRequestSchema;
export let HandleCascadeUserInteractionRequestSchema;
export let GetPluginRequestSchema;
export let UpdatePermissionSettingsRequestSchema;
export let FeatureManager;
export let PlatformKeybindingOverridesSchema;
export let JetboxWriteStateRequestSchema;
export let DeleteCascadeTrajectoryRequestSchema;
export let ResolveCommandPluginRequestSchema;
export let ListResourceProvidersRequestSchema;
export let CustomKeybindingsConfigSchema;
export let ManageSidecarRequestSchema;
export let GetBuildWithGooglePluginsRequestSchema;
export let ListAvailableResourcesRequestSchema;
export let FeatureManagerContext;
export let FileSystemError;
export let ConversationGroupRegistrySchema;
export let SendAudioChunkRequestSchema;
export let UpdateConversationAnnotationsRequestSchema;
export let DownloadBuildWithGooglePluginRequestSchema;
export let ListRemotePluginsRequestSchema;
export let PluginMcpUserConfigSchema;
export let EndAudioSessionRequestSchema;
export let RefreshMcpServersRequestSchema;
export let DeletePluginRequestSchema;
export let DisconnectRemotePluginRequestSchema;
export let noopSettingsFeature;
export let ObservableState;
export let EnvironmentSchema2;
export let SearchContextRequestSchema;
export let ToggleMcpServerRequestSchema;
export let ListPluginAuthProvidersRequestSchema;
export let GenerateEnvironmentNameRequestSchema;
export let DEFAULT_FEATURE_ENV_OVERRIDE;
export let Environment_CapsuleConfigSchema;
export let GetMcpServerStatesRequestSchema;
export let SignInPluginAuthProviderRequestSchema;
export let AddEnvironmentToProjectRequestSchema;
let WEB_ROUTE_PREFIX_REGEX;
let set4;
let contentTypeRegExp;
let corpExtensionHostChecker;
let cachedParentBaseUrlParam;
let file_google_api_client;
let hasReadParentBaseUrlParam;
let file_google_api_field_info;
let resolvedParentBaseUrl;
let file_google_internal_cloud_code_v1internal_model_configs;
let hasResolvedParentBaseUrl;
let file_third_party_jetski_prompt_pb_prompt;
let map;
let file_third_party_jetski_analytics_pb_analytics;
let KEYBINDING_ID_ALIASES;
let file_third_party_jetski_api_server_pb_api_server;
let file_google_internal_cloud_code_v1internal_jetski_service;
let file_google_internal_cloud_code_v1internal_quota_summary;
let cachedIsInIframe;
let file_third_party_jetski_cascade_plugins_pb_cascade_plugins;
let file_third_party_jetski_code_edit_code_edit_pb_code_edit;
let cachedIsEnterpriseEnabled;
let set5;
let extUriIsEqualAuthority;
let cachedHideWelcomePrefix;
let file_status;
let cleanupVisualViewportListeners;
let extUriBasename;
let extUriHasTrailingPathSeparator;
let cachedEnableMicrophone;
let cachedIsCde;
let file_third_party_jetski_vcs_pb_vcs;
let file_third_party_jetski_jetbox_state_pb_jetbox_state;
let MendelFlagOverrideSync;
let cachedDefaultGroupByNone;
let GetCascadeTrajectoryStepsRequestSchema;
let KEY_CODE_CHAR_MAP;
let GetCascadeTrajectoryGeneratorMetadataRequestSchema;
let file_google_api_annotations;
let file_third_party_jetski_config_pb_config;
let extUri2;
let VARIANT_DIMENSIONS;
let file_google_api_launch_stage;
let KEY_DISPLAY_SYMBOLS;
let file_google_internal_cloud_code_v1internal_entitlement;
let CONTROL_CHARS_REGEX;
let INVALID_EXTENSION_CHARS_REGEX;
let set6;
let INVALID_FILENAME_CHARS_REGEX;
let file_third_party_jetski_host_bridge_pb_host_bridge;
let URI_SCHEME_REGEX;
let file_third_party_jetski_plugin_context_pb_plugin_context;
let URI_SCHEME_PREFIX_REGEX;
let file_third_party_jetski_reactive_component_pb_reactive_component;
let HANDLER_ID_REGEX;
let KeybindingManager;
let EnvelopeDecoder;
let file_third_party_jetski_remote_agent_proxy_pb_remote_agent_proxy;
let PLUGIN_HANDLER_SEGMENT_REGEX;
let cachedIsExtensionView;
let DEFAULT_SCREEN_VISIBILITY_CONFIG;
let stringToCode;
let NATIVE_HANDLER_ID_REGEX;
let cachedExtensionVariant;
let SettingsVisibilityManager;
let hasReadExtensionVariant;
let StatusSchema;
let HOST_VERSION_REGEX;
let cachedHostVersion;
let hasReadHostVersion;
let runtimeEnvironment;
let SetMendelFlagOverridesRequestSchema;
let ABFS_LABEL_SUFFIX_REGEX;
let cachedIsGeminiAppHost;
let noopSettingsAction;
let cachedIsElectron;
let cachedIsAndroidDesktopHost;
let cachedIsAntigravityIdeHost;
/*
Copyright 2021-2025 The Connect Authors
SPDX-License-Identifier: Apache-2.0
*/
function makeAnyClient(service, createMethod) {
  var client = {};
  for (let method of service.methods) {
    service = createMethod(method);
    if (service != null) client[method.localName] = service;
  }
  return client;
}
function codeToString(code) {
  var codeName = Code[code];
  return typeof codeName != "string"
    ? code.toString()
    : codeName[0].toLowerCase() +
        codeName.substring(1).replace(/[A-Z]/g, (match) => "_" + match.toLowerCase());
}
function codeFromString(code) {
  if (!stringToCode) {
    stringToCode = {};
    for (let value of Object.values(Code)) {
      if (typeof value != "string") stringToCode[codeToString(value)] = value;
    }
  }
  return stringToCode[code];
}
export function connectErrorFrom(error, code = 2) {
  return error instanceof ConnectError
    ? error
    : error instanceof Error
      ? error.name == "AbortError" || error.name == "TimeoutError"
        ? new ConnectError(error.message, 1)
        : new ConnectError(error.message, code, undefined, undefined, error)
      : new ConnectError(String(error), code, undefined, undefined, error);
}
export function findErrorInfoDetails(connectError) {
  var registry =
      ErrorInfoSchema.kind === "message"
        ? {
            getMessage: (typeName) =>
              typeName === ErrorInfoSchema.typeName ? ErrorInfoSchema : undefined,
          }
        : ErrorInfoSchema,
    details = [];
  for (let detail of connectError.details) {
    if ("desc" in detail) {
      if (registry.getMessage(detail.desc.typeName)) {
        details.push(create(detail.desc, detail.value));
      }
      continue;
    }
    if ((connectError = registry.getMessage(detail.type)))
      try {
        details.push(fromBinary(connectError, detail.value));
      } catch (error) {}
  }
  return details;
}
function shiftEnvelopeBytes(buffer, target) {
  var byteLength = target.byteLength;
  if (buffer.byteLength < byteLength) return false;
  for (var offset = 0; offset < byteLength;) {
    let chunk = buffer.buf.shift();
    if (chunk.byteLength > byteLength - offset) {
      target.set(chunk.subarray(0, byteLength - offset), offset);
      buffer.buf.unshift(chunk.subarray(byteLength - offset));
      offset += byteLength - offset;
    } else {
      target.set(chunk, offset);
      offset += chunk.byteLength;
    }
  }
  return true;
}
export function createEnvelopeReadableStream(stream) {
  var reader,
    envelopeDecoder = new EnvelopeDecoder();
  return new ReadableStream({
    start() {
      reader = stream.getReader();
    },
    async pull(controller) {
      let enqueued = false;
      for (; !enqueued;) {
        let result = await reader.read();
        if (result.done) {
          if (envelopeDecoder.byteLength > 0)
            controller.error(new ConnectError("protocol error: incomplete envelope", 3));
          controller.close();
        } else
          for (let envelope of envelopeDecoder.decode(result.value)) {
            controller.enqueue(envelope);
            enqueued = true;
          }
      }
    },
  });
}
export function encodeEnvelope(data) {
  var uint8Array = new Uint8Array(data.length + 5);
  uint8Array.set(data, 5);
  var dataView = new DataView(uint8Array.buffer, uint8Array.byteOffset, uint8Array.byteLength);
  dataView.setUint8(0, 0);
  dataView.setUint32(1, data.length);
  return uint8Array;
}
function createAsyncIterable(items) {
  return (async function* () {
    yield* items;
  })();
}
export function createContextValues() {
  return {
    get(key) {
      return key.id in this ? this[key.id] : key.defaultValue;
    },
    set(key, value) {
      this[key.id] = value;
      return this;
    },
    delete(key) {
      delete this[key.id];
      return this;
    },
  };
}
function decodeBinaryHeader(value) {
  var schema = StatusSchema;
  try {
    let bytes = base64Decode(value);
    return schema ? fromBinary(schema, bytes) : bytes;
  } catch (error) {
    throw connectErrorFrom(error, 15);
  }
}
export function appendHeaders(...headerSets) {
  var headers = new Headers();
  for (let source of headerSets)
    source.forEach((item, index) => {
      headers.append(index, item);
    });
  return headers;
}
function createLinkedAbortController(...signals) {
  function onAbort() {
    if (!abortController.signal.aborted) {
      abortController.abort(getAbortSignalReason(this));
    }
    for (let signal of validSignals) signal.removeEventListener("abort", onAbort);
  }
  var abortController = new AbortController(),
    validSignals = signals.filter((item) => item !== undefined).concat(abortController.signal);
  for (let signal of validSignals) {
    if (signal.aborted) {
      onAbort.apply(signal);
      break;
    }
    signal.addEventListener("abort", onAbort);
  }
  return abortController;
}
function createDeadlineSignal(timeoutMs) {
  var abortController = new AbortController(),
    onTimeout = () => {
      abortController.abort(new ConnectError("the operation timed out", 4));
    },
    timerId;
  if (timeoutMs !== undefined) {
    if (timeoutMs <= 0) {
      onTimeout();
    } else {
      timerId = setTimeout(onTimeout, timeoutMs);
    }
  }
  return {
    signal: abortController.signal,
    cleanup: () => clearTimeout(timerId),
  };
}
function getAbortSignalReason(signal) {
  if (signal.aborted) {
    if (signal.reason !== undefined) return signal.reason;
    signal = Error("This operation was aborted");
    signal.name = "AbortError";
    return signal;
  }
}
export function createClient(service, transport) {
  return makeAnyClient(service, (method) => {
    switch (method.methodKind) {
      case "unary":
        return createUnaryFn(transport, method);
      case "server_streaming":
        return createServerStreamingFn(transport, method);
      case "client_streaming":
        return createClientStreamingFn(transport, method);
      case "bidi_streaming":
        return createBiDiStreamingFn(transport, method);
      default:
        return null;
    }
  });
}
function createUnaryFn(transport, method) {
  return async (request, options) => {
    let response = await transport.unary(
      method,
      options?.signal,
      options?.timeoutMs,
      options?.headers,
      request,
      options?.contextValues
    );
    options?.onHeader?.(response.header);
    options?.onTrailer?.(response.trailer);
    return response.message;
  };
}
function createServerStreamingFn(transport, method) {
  return (request, options) =>
    createStreamAsyncIterable(
      transport.stream(
        method,
        options?.signal,
        options?.timeoutMs,
        options?.headers,
        createAsyncIterable([request]),
        options?.contextValues
      ),
      options
    );
}
function createClientStreamingFn(transport, method) {
  return async (request, options) => {
    let response = await transport.stream(
      method,
      options?.signal,
      options?.timeoutMs,
      options?.headers,
      request,
      options?.contextValues
    );
    options?.onHeader?.(response.header);
    let responseMessage;
    request = 0;
    for await (let message of response.message) {
      responseMessage = message;
      request++;
    }
    if (!responseMessage) throw new ConnectError("protocol error: missing response message", 12);
    if (request > 1)
      throw new ConnectError(
        "protocol error: received extra messages for client streaming method",
        12
      );
    options?.onTrailer?.(response.trailer);
    return responseMessage;
  };
}
function createBiDiStreamingFn(transport, method) {
  return (request, options) =>
    createStreamAsyncIterable(
      transport.stream(
        method,
        options?.signal,
        options?.timeoutMs,
        options?.headers,
        request,
        options?.contextValues
      ),
      options
    );
}
function createStreamAsyncIterable(responsePromise, options) {
  var iterator = (function () {
    return (async function* () {
      let response = await responsePromise;
      options?.onHeader?.(response.header);
      yield* response.message;
      options?.onTrailer?.(response.trailer);
    })();
  })()[Symbol.asyncIterator]();
  return {
    [Symbol.asyncIterator]: () => ({
      next: () => iterator.next(),
    }),
  };
}
export function errorFromJson(jsonValue, metadata, fallback) {
  if (metadata) {
    new Headers(metadata).forEach((item, index) => fallback.metadata.append(index, item));
  }
  if (typeof jsonValue !== "object" || jsonValue == null || Array.isArray(jsonValue))
    throw fallback;
  var code = fallback.code;
  if ("code" in jsonValue && typeof jsonValue.code === "string") {
    code = codeFromString(jsonValue.code) ?? code;
  }
  var message = jsonValue.message;
  if (message != null && typeof message !== "string") throw fallback;
  metadata = new ConnectError(message ?? "", code, metadata);
  if ("details" in jsonValue && Array.isArray(jsonValue.details))
    for (let detail of jsonValue.details) {
      if (
        detail === null ||
        typeof detail != "object" ||
        Array.isArray(detail) ||
        typeof detail.type != "string" ||
        typeof detail.value != "string"
      )
        throw fallback;
      try {
        metadata.details.push({
          type: detail.type,
          value: base64Decode(detail.value),
          debug: detail.debug,
        });
      } catch (error) {
        throw fallback;
      }
    }
  return metadata;
}
export function endStreamFromJson(metadata) {
  var error = new ConnectError("invalid end stream", 2);
  try {
    var jsonObject = JSON.parse(
      typeof metadata == "string" ? metadata : new TextDecoder().decode(metadata)
    );
  } catch (error2) {
    throw error;
  }
  if (typeof jsonObject != "object" || jsonObject == null || Array.isArray(jsonObject)) throw error;
  metadata = new Headers();
  if ("metadata" in jsonObject) {
    if (
      typeof jsonObject.metadata != "object" ||
      jsonObject.metadata == null ||
      Array.isArray(jsonObject.metadata)
    )
      throw error;
    for (let [rawKey, rawValues] of Object.entries(jsonObject.metadata)) {
      let key = rawKey,
        values = rawValues;
      if (!Array.isArray(values) || values.some((item) => typeof item != "string")) throw error;
      for (let value of values) metadata.append(key, value);
    }
  }
  error =
    "error" in jsonObject && jsonObject.error != null
      ? errorFromJson(jsonObject.error, metadata, error)
      : undefined;
  return {
    metadata: metadata,
    error: error,
  };
}
export function requestHeader(methodKind, useBinaryFormat, timeoutMs, headers) {
  headers = new Headers(headers ?? {});
  if (timeoutMs !== undefined) {
    headers.set("Connect-Timeout-Ms", `${timeoutMs}`);
  }
  headers.set(
    "Content-Type",
    methodKind == "unary"
      ? useBinaryFormat
        ? "application/proto"
        : "application/json"
      : useBinaryFormat
        ? "application/connect+proto"
        : "application/connect+json"
  );
  headers.set("Connect-Protocol-Version", "1");
  headers.has("User-Agent");
  return headers;
}
export function trailerDemux(headers) {
  var headers2 = new Headers(),
    headers3 = new Headers();
  headers.forEach((item, index) => {
    if (index.toLowerCase().startsWith("trailer-")) {
      headers3.append(index.substring(8), item);
    } else {
      headers2.append(index, item);
    }
  });
  return [headers2, headers3];
}
function codeFromHttpStatus(status) {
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
export function validateResponse(methodKind, unaryError, status, headers) {
  var contentType = headers.get("Content-Type");
  var parsedContentType = (parsedContentType = contentType?.match(contentTypeRegExp))
    ? {
        stream: !!parsedContentType[1],
        binary: !!parsedContentType[3],
      }
    : undefined;
  if (status !== 200) {
    unaryError = new ConnectError(`HTTP ${status}`, codeFromHttpStatus(status), headers);
    if (methodKind == "unary" && parsedContentType && !parsedContentType.binary)
      return {
        isUnaryError: true,
        unaryError: unaryError,
      };
    throw unaryError;
  }
  if (
    parsedContentType?.binary !== unaryError ||
    parsedContentType.stream !== (methodKind !== "unary")
  )
    throw new ConnectError(
      `unsupported content type ${contentType}`,
      parsedContentType === undefined ? 2 : 13,
      headers
    );
  return {
    isUnaryError: false,
  };
}
export function createMethodUrl(baseUrl, method) {
  return baseUrl.toString().replace(/\/?$/, `/${method.parent.typeName}/${method.name}`);
}
function applyInterceptors(next, interceptors) {
  if (!interceptors) return next;
  for (let interceptor of interceptors.concat().reverse()) next = interceptor(next);
  return next;
}
function normalizeMessageIterable(input, message) {
  function normalizeResult(result) {
    return result.done === true
      ? result
      : {
          done: result.done,
          value: create(input, result.value),
        };
  }
  return {
    [Symbol.asyncIterator]() {
      var iterator = message[Symbol.asyncIterator](),
        wrappedIterator = {
          next: () => iterator.next().then(normalizeResult),
        };
      if (iterator.throw !== undefined) {
        wrappedIterator.throw = (err) => iterator.throw(err).then(normalizeResult);
      }
      if (iterator.return !== undefined) {
        wrappedIterator.return = (value) => iterator.return(value).then(normalizeResult);
      }
      return wrappedIterator;
    },
  };
}
export function runUnaryCall(options) {
  var next = applyInterceptors(options.next, options.interceptors),
    [signal, abortWithError, cleanup] = createCallAbortSignals(options);
  options = {
    ...options.req,
    message: create(options.req.method.input, options.req.message),
    signal: signal,
  };
  return next(options).then((result) => {
    cleanup();
    return result;
  }, abortWithError);
}
export function runStreamingCall(options) {
  var next = applyInterceptors(options.next, options.interceptors),
    [signal, abortWithError, cleanup] = createCallAbortSignals(options),
    req = {
      ...options.req,
      message: normalizeMessageIterable(options.req.method.input, options.req.message),
      signal: signal,
    },
    completed = false;
  signal.addEventListener("abort", function () {
    var reqIterator = options.req.message[Symbol.asyncIterator]();
    if (!completed) {
      reqIterator.throw?.(this.reason).catch(() => {});
    }
    reqIterator.return?.().catch(() => {});
  });
  return next(req).then(
    (result) => ({
      ...result,
      message: {
        [Symbol.asyncIterator]() {
          var resIterator = result.message[Symbol.asyncIterator]();
          return {
            next() {
              return resIterator.next().then((result) => {
                if (result.done == 1) {
                  completed = true;
                  cleanup();
                }
                return result;
              }, abortWithError);
            },
          };
        },
      },
    }),
    abortWithError
  );
}
function createCallAbortSignals(options) {
  var { signal: signal, cleanup: cleanup } = createDeadlineSignal(options.timeoutMs),
    linkedAbortController = createLinkedAbortController(options.signal, signal);
  return [
    linkedAbortController.signal,
    function (reason) {
      reason = connectErrorFrom(signal.aborted ? getAbortSignalReason(signal) : reason);
      linkedAbortController.abort(reason);
      cleanup();
      return Promise.reject(reason);
    },
    function () {
      cleanup();
      linkedAbortController.abort();
    },
  ];
}
export function getJsonOptions(jsonOptions) {
  jsonOptions = {
    ...jsonOptions,
  };
  jsonOptions.ignoreUnknownFields ?? (jsonOptions.ignoreUnknownFields = true);
  return jsonOptions;
}
export function createClientMethodSerializers(method, useBinaryFormat, jsonOptions, binaryOptions) {
  var inputSerializer = useBinaryFormat
    ? createBinarySerializer(method.input, binaryOptions)
    : createJsonSerializer(method.input, jsonOptions);
  return {
    parse: (useBinaryFormat
      ? createBinarySerializer(method.output, binaryOptions)
      : createJsonSerializer(method.output, jsonOptions)
    ).parse,
    serialize: inputSerializer.serialize,
  };
}
function createBinarySerializer(schema, binaryOptions) {
  return {
    parse(bytes) {
      try {
        return fromBinary(schema, bytes, binaryOptions);
      } catch (error) {
        throw new ConnectError(
          `parse binary: ${error instanceof Error ? error.message : String(error)}`,
          13
        );
      }
    },
    serialize(message) {
      try {
        return toBinary(schema, message, binaryOptions);
      } catch (error) {
        throw new ConnectError(
          `serialize binary: ${error instanceof Error ? error.message : String(error)}`,
          13
        );
      }
    },
  };
}
function createJsonSerializer(schema, jsonOptions) {
  var textEncoder = jsonOptions?.textEncoder ?? new TextEncoder(),
    textDecoder = jsonOptions?.textDecoder ?? new TextDecoder(),
    jsonOptions2 = getJsonOptions(jsonOptions);
  return {
    parse(bytes) {
      try {
        let jsonString = textDecoder.decode(bytes);
        return fromJsonString(schema, jsonString, jsonOptions2);
      } catch (error) {
        throw connectErrorFrom(error, 3);
      }
    },
    serialize(message) {
      try {
        let jsonString = toJsonString(schema, message, jsonOptions2);
        return textEncoder.encode(jsonString);
      } catch (error) {
        throw connectErrorFrom(error, 13);
      }
    },
  };
}
export function trailerParse(data) {
  var headers = new Headers();
  data = new TextDecoder().decode(data).split("\r\n");
  for (let line of data) {
    if (line === "") continue;
    var colonIndex = line.indexOf(":");
    if (colonIndex > 0) {
      data = line.substring(0, colonIndex).trim();
      colonIndex = line.substring(colonIndex + 1).trim();
      headers.append(data, colonIndex);
    }
  }
  return headers;
}
export function findTrailerError(headers) {
  var statusValue = headers.get("Grpc-Status-Details-Bin");
  if (statusValue != null) {
    statusValue = decodeBinaryHeader(statusValue);
    if (statusValue.code == 0) return;
    headers = new ConnectError(statusValue.message, statusValue.code, headers);
    headers.details = statusValue.details.map((detail) => ({
      type: detail.typeUrl.substring(detail.typeUrl.lastIndexOf("/") + 1),
      value: detail.value,
    }));
    return headers;
  }
  statusValue = headers.get("Grpc-Status");
  if (statusValue != null && statusValue !== "0") {
    var statusCode = parseInt(statusValue, 10);
    return statusCode in Code
      ? new ConnectError(decodeURIComponent(headers.get("Grpc-Message") ?? ""), statusCode, headers)
      : new ConnectError(`invalid grpc-status: ${statusValue}`, 13, headers);
  }
}
export function isVmNotRunningError(error, conversationId) {
  error = connectErrorFrom(error);
  return (
    error.code === 9 &&
    /environment is not running/i.test(error.rawMessage) &&
    !!conversationId &&
    (conversationId.includes("/jetski_remote_agents_3p/") || !conversationId.includes("/"))
  );
}
export function shouldRetry(error) {
  error =
    error instanceof ConnectError
      ? error.code
      : typeof error === "object" &&
          error !== null &&
          "code" in error &&
          typeof error.code === "number"
        ? error.code
        : undefined;
  return error === 4 || error === 8 || error === 14;
}
function _matchesPrefix(ignoreCase, word, wordToMatchAgainst) {
  return !wordToMatchAgainst || wordToMatchAgainst.length < word.length
    ? null
    : (
          ignoreCase
            ? startsWithIgnoreCase(wordToMatchAgainst, word)
            : wordToMatchAgainst.indexOf(word) === 0
        )
      ? word.length > 0
        ? [
            {
              start: 0,
              end: word.length,
            },
          ]
        : []
      : null;
}
export function isStateProvider(settingsProvider) {
  return (
    settingsProvider !== null &&
    settingsProvider !== undefined &&
    typeof settingsProvider === "object" &&
    "getState" in settingsProvider &&
    "onDidChange" in settingsProvider
  );
}
export function deriveStateProvider(provider, selector, isEqual = (prev, next) => prev === next) {
  var currentState = selector(provider.getState()),
    emitter3 = new Emitter3(),
    subscription = provider.onDidChange((nextState) => {
      nextState = selector(nextState);
      if (!isEqual(nextState, currentState)) {
        currentState = nextState;
        emitter3.fire(nextState);
      }
    });
  return {
    getState: () => currentState,
    onDidChange: emitter3.event,
    dispose: () => {
      subscription.dispose();
      emitter3.dispose();
    },
  };
}
export function combineStateProviders(providers, combiner) {
  var currentState = combiner(providers[0].getState(), providers[1].getState()),
    emitter3 = new Emitter3(),
    subscriptions = [];
  for (let provider of providers) {
    let subscription = provider.onDidChange(() => {
      var nextState = combiner(providers[0].getState(), providers[1].getState());
      if (nextState !== currentState) {
        currentState = nextState;
        emitter3.fire(nextState);
      }
    });
    subscriptions.push(subscription);
  }
  return {
    getState: () => currentState,
    onDidChange: emitter3.event,
    dispose: () => {
      for (let subscription of subscriptions) subscription.dispose();
      emitter3.dispose();
    },
  };
}
export function waitForState(projectStateProvider, predicate) {
  var state = projectStateProvider.getState();
  return predicate(state)
    ? Promise.resolve(state)
    : new Promise((resolve) => {
        var subscription = projectStateProvider.onDidChange((nextState) => {
          if (predicate(nextState)) {
            subscription.dispose();
            resolve(nextState);
          }
        });
      });
}
export function observeStateProvider(provider, listener) {
  listener(provider.getState());
  return provider.onDidChange(listener);
}
export function linkStateProvider(underlyingProvider, provider, { omitInitial = false } = {}) {
  if (!omitInitial) {
    provider.setState(underlyingProvider.getState());
  }
  return underlyingProvider.onDidChange((state) => provider.setState(state));
}
export function createStaticObservable(state) {
  return {
    getState: () => state,
    onDidChange: () => ({
      dispose: () => {},
    }),
  };
}
export function deriveOwnedStateProvider(
  provider,
  selector,
  isEqual = (prev, next) => prev === next
) {
  var currentState = selector(provider.getState()),
    emitter3 = new Emitter3(),
    subscription = provider.onDidChange((nextState) => {
      nextState = selector(nextState);
      if (!isEqual(nextState, currentState)) {
        currentState = nextState;
        emitter3.fire(nextState);
      }
    });
  return {
    getState: () => currentState,
    onDidChange: emitter3.event,
    dispose: () => {
      subscription.dispose();
      emitter3.dispose();
      provider.dispose();
    },
  };
}
export function getHostTheme() {
  return observableState.getState();
}
export function subscribeHostTheme(listener) {
  var subscription = observableState.onDidChange((theme) => {
    if (theme !== undefined) {
      listener(theme);
    }
  });
  return () => {
    subscription.dispose();
  };
}
export async function fetchFullCascadeTrajectory(lsClient, request) {
  let cascadeTrajectory = await lsClient.getCascadeTrajectory(request);
  if (!cascadeTrajectory.trajectory) return cascadeTrajectory;
  let trajectory = cascadeTrajectory.trajectory,
    length = trajectory.steps.length,
    numTotalSteps = cascadeTrajectory.numTotalSteps,
    length2 = trajectory.generatorMetadata.length,
    numTotalGeneratorMetadata = cascadeTrajectory.numTotalGeneratorMetadata,
    hasMoreSteps = length < numTotalSteps,
    hasMoreGeneratorMetadata = length2 < numTotalGeneratorMetadata;
  if (!hasMoreSteps && !hasMoreGeneratorMetadata) return cascadeTrajectory;
  let [remainingSteps, remainingGeneratorMetadata] = await Promise.all([
    hasMoreSteps
      ? fetchRemainingTrajectorySteps(
          lsClient,
          request.cascadeId,
          request.trajectoryVerbosity,
          length,
          numTotalSteps
        )
      : Promise.resolve([]),
    hasMoreGeneratorMetadata
      ? fetchRemainingGeneratorMetadata(
          lsClient,
          request.cascadeId,
          length2,
          numTotalGeneratorMetadata
        )
      : Promise.resolve([]),
  ]);
  trajectory.steps.push(...remainingSteps);
  trajectory.generatorMetadata.push(...remainingGeneratorMetadata);
  return cascadeTrajectory;
}
async function fetchRemainingTrajectorySteps(
  lsClient,
  cascadeId,
  trajectoryVerbosity,
  stepOffset,
  numTotalSteps
) {
  let steps = [];
  for (; stepOffset < numTotalSteps;) {
    let cascadeTrajectorySteps = await lsClient.getCascadeTrajectorySteps(
      create(GetCascadeTrajectoryStepsRequestSchema, {
        cascadeId: cascadeId,
        trajectoryVerbosity: trajectoryVerbosity,
        stepOffset: stepOffset,
      })
    );
    if (cascadeTrajectorySteps.steps.length === 0) break;
    steps.push(...cascadeTrajectorySteps.steps);
    stepOffset += cascadeTrajectorySteps.steps.length;
  }
  return steps;
}
async function fetchRemainingGeneratorMetadata(
  lsClient,
  cascadeId,
  generatorMetadataOffset,
  numTotalGeneratorMetadata
) {
  let generatorMetadata = [];
  for (; generatorMetadataOffset < numTotalGeneratorMetadata;) {
    let cascadeTrajectoryGeneratorMetadata = await lsClient.getCascadeTrajectoryGeneratorMetadata(
      create(GetCascadeTrajectoryGeneratorMetadataRequestSchema, {
        cascadeId: cascadeId,
        generatorMetadataOffset: generatorMetadataOffset,
      })
    );
    if (cascadeTrajectoryGeneratorMetadata.generatorMetadata.length === 0) break;
    generatorMetadata.push(...cascadeTrajectoryGeneratorMetadata.generatorMetadata);
    generatorMetadataOffset += cascadeTrajectoryGeneratorMetadata.generatorMetadata.length;
  }
  return generatorMetadata;
}
export function parseValidatedJson(jsonString, validator) {
  if (!jsonString)
    return {
      success: false,
      error: Error("Empty or undefined input string"),
    };
  try {
    let data = JSON.parse(jsonString);
    return validator(data)
      ? {
          success: true,
          data: data,
        }
      : {
          success: false,
          error: Error("Type validation failed"),
        };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error : Error(String(error)),
    };
  }
}
export function isPlainObject4(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
export function parseJsonObject(jsonString) {
  jsonString = parseValidatedJson(jsonString, isPlainObject4);
  return jsonString.success ? jsonString.data : null;
}
export function parseHandlerTargetKey(value) {
  var colonIndex = value.indexOf(":");
  if (!(colonIndex <= 0)) {
    var kind = value.slice(0, colonIndex);
    value = value.slice(colonIndex + 1);
    switch (kind) {
      case "ext":
        return value === value.toLowerCase() &&
          value.startsWith(".") &&
          value.length >= 2 &&
          !value.includes("..") &&
          !value.endsWith(".") &&
          !INVALID_EXTENSION_CHARS_REGEX.test(value)
          ? {
              kind: "ext",
              value: value,
            }
          : undefined;
      case "name":
        return value === value.toLowerCase() &&
          value.trim().length > 0 &&
          value !== "." &&
          value !== ".." &&
          !INVALID_FILENAME_CHARS_REGEX.test(value)
          ? {
              kind: "name",
              value: value,
            }
          : undefined;
      case "scheme":
        return URI_SCHEME_REGEX.test(value)
          ? {
              kind: "scheme",
              value: value,
            }
          : undefined;
    }
  }
}
export function isValidHandlerId(handlerId) {
  if (CONTROL_CHARS_REGEX.test(handlerId)) return false;
  if (handlerId === "os:default") return true;
  if (handlerId.startsWith("builtin:")) return HANDLER_ID_REGEX.test(handlerId.slice(8));
  if (handlerId.startsWith("app:")) return HANDLER_ID_REGEX.test(handlerId.slice(4));
  if (handlerId.startsWith("plugin:")) {
    handlerId = handlerId.slice(7);
    if (handlerId.indexOf("/") <= 0 || handlerId.includes("//")) return false;
    let segments = handlerId.split("/");
    return segments.every(
      (item, index) =>
        (index === segments.length - 1 && item === "") ||
        (item !== "." && item !== ".." && PLUGIN_HANDLER_SEGMENT_REGEX.test(item))
    );
  }
  return handlerId.startsWith("native:") ? NATIVE_HANDLER_ID_REGEX.test(handlerId.slice(7)) : false;
}
export function parseSchemeHandlerTarget(value) {
  if (value) {
    var trimmed = value.trim(),
      colonIndex = trimmed.indexOf(":");
    if (colonIndex === -1 || colonIndex === trimmed.length - 1)
      value = (colonIndex === -1 ? trimmed : trimmed.slice(0, -1)).toLowerCase();
    else {
      value = URI_SCHEME_PREFIX_REGEX.exec(value);
      if (!value) return;
      value = value[1].toLowerCase();
    }
    return URI_SCHEME_REGEX.test(value)
      ? {
          kind: "scheme",
          value: value,
        }
      : undefined;
  }
}
export function serializeDefaultHandlers(handlers) {
  if (!isPlainObject4(handlers)) return "{}";
  var entries = [];
  for (let [rawKey, rawHandler] of Object.entries(handlers)) {
    handlers = rawKey;
    let handlerId = rawHandler;
    if (
      parseHandlerTargetKey(handlers) !== undefined &&
      typeof handlerId === "string" &&
      (handlerId === "ask" || isValidHandlerId(handlerId))
    ) {
      entries.push([handlers, handlerId]);
    }
  }
  entries.sort(([keyA], [keyB]) => (keyA < keyB ? -1 : keyA > keyB ? 1 : 0));
  handlers = {};
  for (let [key, handler] of entries) handlers[key] = handler;
  return JSON.stringify(handlers);
}
function normalizeSubpath(subpath) {
  return subpath?.replace(/^\/+|\/+$/g, "") || undefined;
}
export function encodeCustomViewId(viewId, subpath) {
  viewId = (subpath = normalizeSubpath(subpath))
    ? JSON.stringify({
        v: viewId,
        s: subpath,
      })
    : JSON.stringify({
        v: viewId,
      });
  viewId = new TextEncoder().encode(viewId);
  subpath = "";
  for (let c = 0; c < viewId.length; c++) subpath += String.fromCharCode(viewId[c]);
  return `_view:${btoa(subpath).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")}`;
}
export function parseViewCascadeId(cascadeId) {
  if (!cascadeId || !cascadeId.startsWith("_view:")) return null;
  a: if (
    (cascadeId = cascadeId.slice(6)) &&
    /^[A-Za-z0-9\-_]+$/.test(cascadeId) &&
    cascadeId.length % 4 !== 1
  ) {
    try {
      var base64 =
        cascadeId.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((cascadeId.length + 3) % 4);
      let binaryStr = atob(base64),
        uint8Array = new Uint8Array(binaryStr.length);
      for (base64 = 0; base64 < binaryStr.length; base64++)
        uint8Array[base64] = binaryStr.charCodeAt(base64);
      var jsonStr = new TextDecoder().decode(uint8Array);
      break a;
    } catch {
      jsonStr = null;
      break a;
    }
    jsonStr = undefined;
  } else jsonStr = null;
  if (!jsonStr) return null;
  try {
    let parsed = JSON.parse(jsonStr);
    if (!parsed || typeof parsed !== "object" || typeof parsed.v !== "string" || !parsed.v)
      return null;
    let subpath = typeof parsed.s === "string" ? normalizeSubpath(parsed.s) : undefined;
    return subpath
      ? {
          viewId: parsed.v,
          subpath: subpath,
        }
      : {
          viewId: parsed.v,
        };
  } catch {
    return null;
  }
}
export function isCustomViewCascadeId(cascadeId) {
  return parseViewCascadeId(cascadeId) !== null;
}
export function isPlaceholderCascadeId(cascadeId) {
  return cascadeId === "_new" || !!cascadeId?.startsWith("_view:");
}
function safeDecodeURIComponent(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}
export function parseCustomViewRoute(routerState) {
  if (!routerState) return null;
  if (Array.isArray(routerState.matches) && routerState.matches.length > 0) {
    for (let match of routerState.matches) {
      routerState = match?.params;
      if (typeof routerState?.viewId === "string" && routerState.viewId)
        var viewId = routerState.viewId;
      if (typeof routerState?._splat === "string") var viewId2 = routerState._splat;
    }
    return viewId
      ? {
          viewId: viewId,
          subpath: normalizeSubpath(viewId2),
        }
      : null;
  }
  viewId = routerState.location?.pathname?.match(/^\/view\/([^/]+)(?:\/(.*))?$/);
  return viewId
    ? (viewId2 = safeDecodeURIComponent(viewId[1]))
      ? {
          viewId: viewId2,
          subpath: normalizeSubpath(
            viewId[2] !== undefined ? safeDecodeURIComponent(viewId[2]) : undefined
          ),
        }
      : null
    : null;
}
export function areOptionalMessagesEqual(schema, first, second) {
  return first === undefined
    ? second === undefined
    : second === undefined
      ? first === undefined
      : equals(schema, first, second);
}
export function formatAbfsWorkspaceLabel(label, instance) {
  return instance === "fuchsia"
    ? `${label} (ABFS-Fuchsia)`
    : instance && instance !== "default"
      ? `${label} (ABFS-${instance})`
      : `${label} (ABFS-Android)`;
}
function normalizeUriToPath(uriOrPath) {
  if ((uriOrPath = uriOrPath.trim()))
    return /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(uriOrPath)
      ? tryParseUri(uriOrPath)?.path
      : uriOrPath;
}
export function extractAbfsWorkspaceName(path) {
  if ((path = normalizeUriToPath(path)))
    return (path =
      path.match(/^\/google\/abfs\/mounts\/[^/]+\/([^/]+?)(?:\/fuchsia)?\/?$/) ??
      path.match(/\/fuchsia-workspaces\/([^/]+?)(?:\/fuchsia)?\/?$/) ??
      path.match(/\/abfs-mounts\/fuchsia\/([^/]+?)(?:\/fuchsia)?\/?$/) ??
      path.match(/\/abfs-mounts\/[^/]+\/([^/]+?)\/?$/))
      ? path[1]
      : undefined;
}
function isFuchsiaAbfsPath(uriOrPath) {
  return (uriOrPath = normalizeUriToPath(uriOrPath))
    ? /^\/google\/abfs\/mounts\/[^/]+\/[^/]+/.test(uriOrPath) ||
        /\/fuchsia-workspaces\/[^/]+/.test(uriOrPath) ||
        /\/abfs-mounts\/fuchsia\/[^/]+/.test(uriOrPath)
    : false;
}
export function isAbfsFuchsiaPath(path) {
  return (path = normalizeUriToPath(path))
    ? /^\/google\/abfs\/mounts\/[^/]+\/[^/]+\/fuchsia\/?$/.test(path) ||
        /\/fuchsia-workspaces\/[^/]+\/fuchsia\/?$/.test(path) ||
        /\/abfs-mounts\/fuchsia\/[^/]+\/fuchsia\/?$/.test(path)
    : false;
}
export function getAbfsInstance(uriOrPath, label) {
  if (label) {
    if (label.endsWith("(ABFS-Android)")) return "default";
    if (label.endsWith("(ABFS-Fuchsia)")) return "fuchsia";
    if (
      (label = label.match(/\(ABFS-([^)]+)\)$/)) &&
      label[1] !== "Android" &&
      label[1] !== "Fuchsia"
    )
      return label[1];
  }
  if (isFuchsiaAbfsPath(uriOrPath)) return "fuchsia";
  if ((uriOrPath = normalizeUriToPath(uriOrPath))) {
    if ((label = uriOrPath.match(/\/abfs-mounts\/([^/]+)\/[^/]+/))) return label[1];
    if (
      /(?:^|\/)[^/]+\/[^/]+\/fuchsia\/?$/.test(uriOrPath) &&
      !/^\/google\/(?:src|cog)\/cloud\//.test(uriOrPath) &&
      !/\/(?:home|Users)\/[^/]+\/fuchsia\/?$/.test(uriOrPath) &&
      !/\/abfs-mounts\/(?!fuchsia\/)[^/]+\/fuchsia\/?$/.test(uriOrPath)
    )
      return "fuchsia";
  }
  return "default";
}
export function isAbfsWorkspace(uriOrPath, label) {
  return label && ABFS_LABEL_SUFFIX_REGEX.test(label)
    ? true
    : (uriOrPath = normalizeUriToPath(uriOrPath))
      ? isFuchsiaAbfsPath(uriOrPath) || /\/abfs-mounts\/[^/]+\/[^/]+/.test(uriOrPath)
      : false;
}
export function isTmpAbfsMountPath(path) {
  return path.startsWith("/tmp/abfs-") || path.startsWith("/var/tmp/abfs-");
}
export function isTempAbfsWorkspaceUri(uri) {
  return uri ? ((uri = normalizeUriToPath(uri)) ? isTmpAbfsMountPath(uri) : false) : false;
}
function buildRuntimeHostTree(Value, variants) {
  var hostNode = {
    Value: Value,
  };
  for (let [key, variant] of Object.entries(variants ?? {})) {
    variants = variant;
    hostNode[key] = buildRuntimeHostTree(`${Value}.${variants.suffix}`, variants.variants);
  }
  return hostNode;
}
export function matchesRuntimeHost(expectedHost, actualHost) {
  return actualHost === expectedHost.Value || actualHost.startsWith(`${expectedHost.Value}.`);
}
export function isPwaRuntimeHost(host) {
  return host?.endsWith(".pwa") === true;
}
function collectNestedStrings(obj) {
  return Object.values(obj).flatMap((item) =>
    typeof item === "string" ? [item] : collectNestedStrings(item)
  );
}
export async function consumeStreamWithRetry(options) {
  let {
    createStream: createStream,
    onMessage: onMessage,
    abort: abort,
    onDisconnect: onDisconnect,
    onError: onError,
    retryTimeoutMs = 1e3,
  } = options;
  for (; !abort.signal.aborted;) {
    try {
      let stream = createStream(abort.signal);
      for await (let message of stream) {
        if (abort.signal.aborted) return;
        onMessage(message);
      }
    } catch (error) {
      if (abort.signal.aborted) break;
      if (onError?.(error) === false) break;
    }
    onDisconnect?.();
    if (!abort.signal.aborted) {
      await new Promise((resolve) => setTimeout(resolve, retryTimeoutMs));
    }
  }
}
export function stringifyWithBigInt(value) {
  return JSON.stringify(
    value,
    (key, val) => (typeof val === "bigint" ? val.toString() : val),
    undefined
  );
}
export function shouldOmitTokenColor(item) {
  return item.highlightClass ? /(?:^|\s)!?text-/.test(item.highlightClass) : !!item.isHighlighted;
}
export function parseCssStyleString(style, omitColor = false) {
  if (style) {
    var cacheKey = omitColor ? `${style}\0no-color` : style,
      styles = map.get(cacheKey);
    if (styles) return styles;
    styles = {};
    for (let declaration of style.split(";")) {
      var colonIndex = declaration.indexOf(":");
      if (colonIndex > 0) {
        style = declaration.slice(0, colonIndex).trim();
        if (omitColor && style.toLowerCase() === "color") continue;
        colonIndex = declaration.slice(colonIndex + 1).trim();
        style = style.replace(/-([a-z])/g, (match, letter) => letter.toUpperCase());
        styles[style] = colonIndex;
      }
    }
    map.set(cacheKey, styles);
    return styles;
  }
}
function uriToFsPath2(uri) {
  uri =
    uri.authority && uri.path.length > 1 && uri.scheme === "file"
      ? `//${uri.authority}${uri.path}`
      : uri.path.charCodeAt(0) === 47 &&
          ((uri.path.charCodeAt(1) >= 65 && uri.path.charCodeAt(1) <= 90) ||
            (uri.path.charCodeAt(1) >= 97 && uri.path.charCodeAt(1) <= 122)) &&
          uri.path.charCodeAt(2) === 58
        ? uri.path.substr(1)
        : uri.path;
  if (isWindowsPlatform) {
    uri = uri.replace(/\//g, "\\");
  }
  return uri;
}
function serializeFlagOverridesKey(desired) {
  return JSON.stringify(
    Object.keys(desired)
      .sort()
      .map((item) => [item, desired[item]])
  );
}
async function flushMendelFlagOverrides(overrideSync) {
  try {
    do {
      overrideSync.dirty = false;
      let appliedKey = serializeFlagOverridesKey(overrideSync.desired);
      if (appliedKey !== overrideSync.appliedKey)
        try {
          await overrideSync.send({
            ...overrideSync.desired,
          });
          overrideSync.appliedKey = appliedKey;
        } catch (error) {
          undefined;
          console.warn(
            "Failed to send developer Mendel flag overrides to the language server",
            error
          );
        }
    } while (overrideSync.dirty);
  } finally {
    overrideSync.flushing = undefined;
  }
}
function areExperimentsEqual(experiments, mendelFlagsMap) {
  var keys = Object.keys(experiments);
  return keys.length !== Object.keys(mendelFlagsMap).length
    ? false
    : keys.every((item) =>
        areOptionalMessagesEqual(
          codeiumCommonPb.ExperimentWithVariantSchema,
          experiments[item],
          mendelFlagsMap[item]
        )
      );
}
async function fetchMendelFlagsMap(lsClient) {
  try {
    let experiments =
      (await lsClient.getMendelFlags(create(GetMendelFlagsRequestSchema, {}))).experimentConfig
        ?.experiments ?? [];
    lsClient = {};
    for (let experiment of experiments) {
      if (experiment.keyString) lsClient[experiment.keyString] = experiment;
    }
    return lsClient;
  } catch (error) {
    undefined;
    console.error("Failed to fetch Mendel flags", error);
  }
}
export function getMendelExperimentProvider() {
  if (!__S.gj) throw Error("MendelExperimentProvider not initialized. Call initialize first.");
  return __S.gj;
}
export async function fetchMendelExperiments(mendelProvider) {
  let mendelFlagsMap = await fetchMendelFlagsMap(mendelProvider.lsClient);
  if (mendelFlagsMap !== undefined) {
    var loaded = mendelProvider.loaded;
    mendelProvider.loaded = true;
    mendelProvider.flagOverrideSync.retry();
    if (!(loaded && areExperimentsEqual(mendelProvider.experiments, mendelFlagsMap))) {
      mendelProvider.stateProvider.setState(mendelFlagsMap);
    }
  }
}
function startMendelPollTimer(mendelProvider) {
  clearMendelPollTimer(mendelProvider);
  mendelProvider.pollTimer = setInterval(() => {
    fetchMendelExperiments(mendelProvider);
  }, 3e5);
}
export function isMendelFlagEnabled(mendelProvider, flagKey) {
  return (mendelProvider = mendelProvider.experiments[flagKey]) ? !mendelProvider.disabled : false;
}
export function getEnabledMendelFlags(customFlags2) {
  var experiments = customFlags2.experiments;
  return Object.keys(experiments).filter((item) => !experiments[item]?.disabled);
}
export function getExperimentEnabledProvider(mendelProvider, flagKey) {
  var provider = mendelProvider.experimentEnabledProviders.get(flagKey);
  if (!provider) {
    provider = deriveStateProvider(mendelProvider.stateProvider, (experiments) =>
      (experiments = experiments[flagKey]) ? !experiments.disabled : false
    );
    mendelProvider.experimentEnabledProviders.set(flagKey, provider);
  }
  return provider;
}
export function getMendelStringProvider(flagKey) {
  var mendelExperimentProvider = getMendelExperimentProvider(),
    provider = mendelExperimentProvider.experimentStringProviders.get(flagKey);
  if (!provider) {
    provider = deriveStateProvider(mendelExperimentProvider.stateProvider, (experiments) => {
      if (
        (experiments = experiments[flagKey]) &&
        !experiments.disabled &&
        experiments.payload?.case === "string"
      )
        return experiments.payload.value;
    });
    mendelExperimentProvider.experimentStringProviders.set(flagKey, provider);
  }
  return provider;
}
function clearMendelPollTimer(mendelProvider) {
  if (mendelProvider.pollTimer !== null) {
    clearInterval(mendelProvider.pollTimer);
    mendelProvider.pollTimer = null;
  }
}
export function isRemoteCustomizations(env) {
  return env?.isRemoteHost ?? env?.pluginSources === "remote";
}
function failsRuntimeGating(entry, env) {
  if (!entry.runtimeGating) return false;
  var gating = entry.runtimeGating;
  entry = gating.userCohort;
  var viewportWidthCohort = gating.viewportWidthCohort,
    host = gating.host,
    os = gating.os,
    customFlag = gating.customFlag,
    isInIframe = gating.isInIframe;
  gating = gating.isDevMode;
  if (
    (entry && (!env.userCohort || !entry.includes(env.userCohort))) ||
    (viewportWidthCohort &&
      (!env.viewportWidthCohort || !viewportWidthCohort.includes(env.viewportWidthCohort)))
  )
    return true;
  if (host) {
    let host2 = env.host;
    if (!host2 || !host.some((item) => matchesRuntimeHost(item, host2))) return true;
  }
  return !(
    (!os || (env.os && os.includes(env.os))) &&
    (!customFlag || (env.customFlags && env.customFlags.includes(customFlag))) &&
    (isInIframe === undefined || !!env.isInIframe === isInIframe) &&
    (gating === undefined || !!env.isDevMode === gating)
  );
}
function isMergeableFeatureObject(value) {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    Object.prototype.toString.call(value) === "[object Object]" &&
    !("$$typeof" in value)
  );
}
function mergeFeatureValue(baseFeature, feature) {
  return feature === undefined
    ? (baseFeature ?? null)
    : isMergeableFeatureObject(baseFeature) && isMergeableFeatureObject(feature)
      ? {
          ...baseFeature,
          ...feature,
        }
      : feature;
}
function findMatchingApplyFirst(featureConfig, env) {
  return featureConfig.applyFirst?.find((item) => !failsRuntimeGating(item, env));
}
function mergeApplyAllOverlays(baseFeature, applyAll, env) {
  for (let overlay of applyAll ?? []) {
    if (!failsRuntimeGating(overlay, env))
      baseFeature = mergeFeatureValue(baseFeature, overlay.feature);
  }
  return baseFeature;
}
function matchesRuntimeGating(entry, env) {
  if (!entry.runtimeGating) return true;
  var gating = entry.runtimeGating;
  entry = gating.userCohort;
  var viewportWidthCohort = gating.viewportWidthCohort,
    host = gating.host,
    os = gating.os,
    customFlag = gating.customFlag,
    isInIframe = gating.isInIframe;
  gating = gating.isDevMode;
  if (
    (entry && env.userCohort && !entry.includes(env.userCohort)) ||
    (viewportWidthCohort &&
      env.viewportWidthCohort &&
      !viewportWidthCohort.includes(env.viewportWidthCohort))
  )
    return false;
  var host2 = env.host;
  return !(
    (host && host2 && !host.some((item) => matchesRuntimeHost(item, host2))) ||
    (os && env.os && !os.includes(env.os)) ||
    (customFlag && (!env.customFlags || !env.customFlags.includes(customFlag))) ||
    (isInIframe !== undefined && !!env.isInIframe !== isInIframe) ||
    (gating !== undefined && !!env.isDevMode !== gating)
  );
}
function applyImportantFeatureRules(baseFeature, important, env) {
  for (let rule of important ?? [])
    if (matchesRuntimeGating(rule, env)) {
      if (rule.feature === null) return null;
      if (isMergeableFeatureObject(baseFeature)) {
        baseFeature = {
          ...baseFeature,
          ...rule.feature,
        };
      }
    }
  return baseFeature;
}
export function resolveFeatureEntry(entry, env) {
  var resolved = mergeApplyAllOverlays(entry.feature ?? null, entry.applyAll, env),
    matchingApplyFirst = findMatchingApplyFirst(entry, env);
  resolved = matchingApplyFirst
    ? mergeFeatureValue(resolved, matchingApplyFirst.feature)
    : resolved;
  return applyImportantFeatureRules(resolved, entry.important, env);
}
function resolveFeatureConfig(baseEntry, variantOverlays, env, skinOverlay) {
  var resolved = resolveFeatureEntry(baseEntry, env);
  if (skinOverlay) {
    resolved = mergeFeatureOverlay(resolved, skinOverlay, env);
  }
  for (let overlay of variantOverlays) resolved = mergeFeatureOverlay(resolved, overlay, env);
  resolved = applyImportantFeatureRules(resolved, baseEntry.important, env);
  return applyImportantFeatureRules(resolved, skinOverlay?.important, env);
}
function mergeFeatureOverlay(baseFeature, overlay, env) {
  baseFeature = mergeFeatureValue(baseFeature, overlay.feature);
  baseFeature = mergeApplyAllOverlays(baseFeature, overlay.applyAll, env);
  overlay = findMatchingApplyFirst(overlay, env)?.feature;
  return mergeFeatureValue(baseFeature, overlay);
}
export function getIsExtensionView() {
  return cachedIsExtensionView
    ? true
    : typeof window !== "undefined" &&
        new URLSearchParams(window.location.search).get("extensionView") === "true"
      ? (cachedIsExtensionView = true)
      : false;
}
export function getExtensionVariantParam() {
  if (hasReadExtensionVariant) return cachedExtensionVariant;
  if (typeof window !== "undefined") {
    cachedExtensionVariant =
      new URLSearchParams(window.location.search).get("extensionVariant") || undefined;
    hasReadExtensionVariant = true;
    return cachedExtensionVariant;
  }
}
export function getHostVersionParam() {
  if (hasReadHostVersion) return cachedHostVersion;
  if (typeof window !== "undefined") {
    var hostVersion = new URLSearchParams(window.location.search).get("hostVersion");
    cachedHostVersion =
      hostVersion && HOST_VERSION_REGEX.test(hostVersion) ? hostVersion : undefined;
    hasReadHostVersion = true;
    return cachedHostVersion;
  }
}
export function isGeminiAppHost() {
  return cachedIsGeminiAppHost !== undefined
    ? cachedIsGeminiAppHost
    : typeof window === "undefined"
      ? false
      : (cachedIsGeminiAppHost =
          new URLSearchParams(window.location.search).get("hostVariant") === "gemini-app");
}
function isAndroidDesktopHost() {
  return cachedIsAndroidDesktopHost !== undefined
    ? cachedIsAndroidDesktopHost
    : typeof window === "undefined"
      ? false
      : (cachedIsAndroidDesktopHost =
          new URLSearchParams(window.location.search).get("hostVariant") === "android-desktop");
}
export function isAntigravityIdeHost() {
  return cachedIsAntigravityIdeHost !== undefined
    ? cachedIsAntigravityIdeHost
    : typeof window === "undefined"
      ? false
      : (cachedIsAntigravityIdeHost =
          new URLSearchParams(window.location.search).get("hostVariant") === "antigravity-ide");
}
export function isRemoteControl() {
  return typeof window === "undefined" ? false : !!window.__APP_CONFIG__?.isRemoteControl;
}
function resolveParentBaseUrl(
  origin = typeof window !== "undefined" ? window.location.origin : ""
) {
  var isCorpHost = corpExtensionHostChecker,
    rawBaseUrl = cachedParentBaseUrlParam?.trim();
  if (rawBaseUrl)
    try {
      let parsedUrl = new URL(rawBaseUrl);
      var isInvalid;
      if (
        !(isInvalid =
          (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") ||
          parsedUrl.username ||
          parsedUrl.password)
      ) {
        rawBaseUrl = parsedUrl;
        if (rawBaseUrl.origin && rawBaseUrl.origin !== "null") {
          if (origin && origin !== "null" && rawBaseUrl.origin === origin)
            var isAllowedOrigin = true;
          else {
            var hostname = rawBaseUrl.hostname.toLowerCase();
            if (
              hostname === "localhost" ||
              hostname === "127.0.0.1" ||
              hostname === "[::1]" ||
              hostname === "::1"
            )
              var isAllowedHost = true;
            else {
              if (rawBaseUrl.protocol === "https:") {
                var isTrustedHttpsHost;
                if (
                  !(isTrustedHttpsHost =
                    hostname.endsWith(".google.com") ||
                    !!isCorpHost?.(hostname) ||
                    hostname.endsWith(".cloudworkstations.dev") ||
                    hostname.endsWith(".cloudworkstations.googleusercontent.com") ||
                    hostname.endsWith(".cloudshell.dev") ||
                    hostname.endsWith(".cloudshell.googleusercontent.com"))
                )
                  b: {
                    var allowedDomains =
                      typeof window !== "undefined"
                        ? window.__APP_CONFIG__?.allowedDomains
                        : undefined;
                    if (allowedDomains?.length) {
                      var lowerHost = hostname.toLowerCase();
                      for (let rawDomain of allowedDomains) {
                        let domain = rawDomain
                          .trim()
                          .toLowerCase()
                          .replace(/^\*\./, "")
                          .replace(/^\.+|\.+$/g, "");
                        if (
                          domain &&
                          domain.includes(".") &&
                          !domain.includes("*") &&
                          (lowerHost === domain || lowerHost.endsWith(`.${domain}`))
                        ) {
                          isTrustedHttpsHost = true;
                          break b;
                        }
                      }
                    }
                    isTrustedHttpsHost = false;
                  }
                var isHttpsAllowed = isTrustedHttpsHost;
              } else isHttpsAllowed = false;
              isAllowedHost = isHttpsAllowed;
            }
            isAllowedOrigin = isAllowedHost;
          }
        } else isAllowedOrigin = false;
        isInvalid = !isAllowedOrigin;
      }
      return isInvalid ? undefined : `${parsedUrl.origin}${parsedUrl.pathname.replace(/\/+$/, "")}`;
    } catch {}
}
export function setCorpExtensionHostChecker(isCorpExtensionHost) {
  if (corpExtensionHostChecker !== isCorpExtensionHost) {
    corpExtensionHostChecker = isCorpExtensionHost;
    hasResolvedParentBaseUrl = false;
    resolvedParentBaseUrl = undefined;
  }
}
export function getParentBaseUrl() {
  if (
    typeof window !== "undefined" &&
    (hasReadParentBaseUrlParam ||
      typeof window === "undefined" ||
      ((cachedParentBaseUrlParam = isInIframe()
        ? new URLSearchParams(window.location.search).get("parentBaseUrl")
        : null),
      (hasReadParentBaseUrlParam = true)),
    isInIframe())
  ) {
    if (!hasResolvedParentBaseUrl) {
      resolvedParentBaseUrl = resolveParentBaseUrl(window.location.origin);
      hasResolvedParentBaseUrl = true;
    }
    return resolvedParentBaseUrl;
  }
}
export function prefixParentBaseUrl(path) {
  var parentBaseUrl = getParentBaseUrl();
  if (parentBaseUrl && path.startsWith("/") && !path.startsWith("//")) {
    path = path.replace(WEB_ROUTE_PREFIX_REGEX, "") || "/";
    path = path.startsWith("/") ? path : `/${path}`;
    return `${parentBaseUrl}${path}`;
  }
}
export function getRemoteControlBasePath() {
  if (isRemoteControl() && typeof window !== "undefined") {
    let match = window.location.pathname.match(WEB_ROUTE_PREFIX_REGEX);
    return match ? match[0] : undefined;
  }
}
export function prefixRemoteControlPath(path) {
  var remoteControlBasePath = getRemoteControlBasePath();
  return remoteControlBasePath && path.startsWith("/") ? `${remoteControlBasePath}${path}` : path;
}
function isAppConfigDevMode() {
  return typeof window === "undefined" ? false : !!window.__APP_CONFIG__?.devMode;
}
export function isInIframe() {
  if (cachedIsInIframe !== undefined) return cachedIsInIframe;
  if (typeof window === "undefined") return false;
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}
export function isPwa() {
  return typeof window !== "undefined" && window.matchMedia
    ? window.matchMedia(
        "(display-mode: standalone), (display-mode: window-controls-overlay), (display-mode: minimal-ui)"
      ).matches || window.navigator.standalone === true
    : false;
}
export function removeUrlSearchParam(paramName) {
  if (typeof window !== "undefined") {
    var url = new URL(window.location.href);
    if (url.searchParams.has(paramName)) {
      url.searchParams.delete(paramName);
      window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
    }
  }
}
export function isElectronPlatform() {
  if (cachedIsElectron !== undefined) return cachedIsElectron;
  if (typeof window !== "undefined") {
    var platformParam = new URLSearchParams(window.location.search).get("platform");
    if (platformParam === "electron") return (cachedIsElectron = true);
    if (platformParam === "web") return (cachedIsElectron = false);
  }
  return (cachedIsElectron = platformParam =
    ((typeof navigator !== "undefined" ? navigator.userAgent : "") || "").includes("Electron/"));
}
export function isEnterpriseEnabled() {
  return cachedIsEnterpriseEnabled !== undefined
    ? cachedIsEnterpriseEnabled
    : typeof window === "undefined"
      ? true
      : (cachedIsEnterpriseEnabled =
          new URLSearchParams(window.location.search).get("isEnterpriseDisabled") !== "true");
}
export function shouldHideWelcomePrefix() {
  return cachedHideWelcomePrefix !== undefined
    ? cachedHideWelcomePrefix
    : typeof window === "undefined"
      ? false
      : (cachedHideWelcomePrefix =
          new URLSearchParams(window.location.search).get("hideWelcomePrefix") === "true");
}
export function isMicrophonePolicyAllowed() {
  var doc = typeof document !== "undefined" ? document : undefined;
  if (!doc) return true;
  a: {
    for (let policyProp of ["permissionsPolicy", "featurePolicy"])
      if (policyProp in doc) {
        let policy = Reflect.get(doc, policyProp);
        if (typeof policy === "object" && policy !== null) {
          doc = policy;
          break a;
        }
      }
    doc = undefined;
  }
  if (typeof doc?.allowsFeature !== "function") return true;
  try {
    return doc.allowsFeature("microphone");
  } catch {
    return true;
  }
}
export function isMicrophoneEnabledByQuery() {
  return cachedEnableMicrophone !== undefined
    ? cachedEnableMicrophone
    : typeof window === "undefined"
      ? true
      : (cachedEnableMicrophone =
          new URLSearchParams(window.location.search).get("enableMicrophone") !== "false");
}
export function isCdeEnabled() {
  return cachedIsCde !== undefined
    ? cachedIsCde
    : typeof window === "undefined"
      ? false
      : (cachedIsCde = new URLSearchParams(window.location.search).get("cde") === "true");
}
export function isByoaEnabled() {
  if (__S.Aj !== undefined) return __S.Aj;
  if (typeof window !== "undefined") {
    let appConfig = window.__APP_CONFIG__;
    if (appConfig?.isByoa !== undefined) return !!appConfig.isByoa;
  }
  return false;
}
export function subscribeIsByoaChange(listener) {
  set3.add(listener);
  return () => {
    set3.delete(listener);
  };
}
export function isDefaultGroupByNone() {
  return cachedDefaultGroupByNone !== undefined
    ? cachedDefaultGroupByNone
    : typeof window === "undefined"
      ? false
      : (cachedDefaultGroupByNone =
          new URLSearchParams(window.location.search).get("defaultGroupByNone") === "true");
}
export function normalizeKeyEventCode(code) {
  if (code)
    return /^Key([A-Z])$/i.test(code)
      ? code.slice(3).toUpperCase()
      : /^Digit([0-9])$/i.test(code)
        ? code.slice(5)
        : KEY_CODE_CHAR_MAP[code.toLowerCase()];
}
export function getNormalizedBindingKey(binding) {
  if (binding.key) {
    if (binding.shift) {
      let mappedKey = SHIFTED_KEY_MAP[binding.key];
      if (mappedKey) return mappedKey.toLowerCase();
    }
    return binding.key === " " ? "space" : binding.key.toLowerCase();
  }
  return binding.code ? (normalizeKeyEventCode(binding.code) ?? binding.code).toLowerCase() : "";
}
export function isKeybindingAllowed(entry, inWeb = false, isMac = metaKey) {
  return !((entry.disableInWeb && inWeb && !isPwa()) || (entry.binding.isMacOnly && !isMac));
}
export function resolveKeybindingModifiers(binding, isMac = metaKey) {
  var shift = !!binding.shift,
    alt = !!binding.alt,
    ctrl = !!binding.ctrl,
    meta = !!binding.mod;
  if (!isMac) {
    ctrl = !!binding.ctrl || !!binding.mod;
    meta = false;
  }
  return {
    ctrl: ctrl,
    shift: shift,
    alt: alt,
    meta: meta,
  };
}
export function matchesKeybinding(event, entry, inWeb = false, isMac = metaKey) {
  if (!isKeybindingAllowed(entry, inWeb, isMac) || event.getModifierState?.("AltGraph"))
    return false;
  inWeb = entry.looseMatch;
  var keybindingModifiers = resolveKeybindingModifiers(entry.binding, isMac);
  if (entry.binding.key) {
    var expectedKey = entry.binding.key === " " ? "space" : entry.binding.key.toLowerCase();
    expectedKey =
      keybindingModifiers.shift && SHIFTED_KEY_MAP[expectedKey]
        ? SHIFTED_KEY_MAP[expectedKey]
        : expectedKey;
    let eventKey = event.key === " " ? "space" : event.key.toLowerCase(),
      shiftedEventKey =
        event.shiftKey && SHIFTED_KEY_MAP[eventKey] ? SHIFTED_KEY_MAP[eventKey] : undefined;
    isMac =
      !isMac || /^[a-z]$/i.test(event.key) || (!event.altKey && event.key !== "Dead")
        ? undefined
        : normalizeKeyEventCode(event.code)?.toLowerCase();
    if (eventKey !== expectedKey && shiftedEventKey !== expectedKey && isMac !== expectedKey)
      return false;
  }
  return !entry.binding.key && entry.binding.code && event.code !== entry.binding.code
    ? false
    : inWeb
      ? !(
          (keybindingModifiers.ctrl && !event.ctrlKey) ||
          (keybindingModifiers.shift && !event.shiftKey) ||
          (keybindingModifiers.alt && !event.altKey) ||
          (keybindingModifiers.meta && !event.metaKey)
        )
      : !!event.ctrlKey === keybindingModifiers.ctrl &&
        !!event.shiftKey === keybindingModifiers.shift &&
        !!event.altKey === keybindingModifiers.alt &&
        !!event.metaKey === keybindingModifiers.meta;
}
export function normalizeKeybindings(keybindings) {
  return keybindings ? (Array.isArray(keybindings) ? keybindings : [keybindings]) : [];
}
export function matchesCommandKeybinding(event, commandMetadata, inWeb = false, isMac = metaKey) {
  return normalizeKeybindings(commandMetadata.keybindings).some((item) =>
    matchesKeybinding(event, item, inWeb, isMac)
  );
}
export function getActiveKeybinding(keybinding) {
  return normalizeKeybindings(keybinding).find((item) => !(item.disableInWeb && !isPwa()));
}
export function formatKeybinding(binding, os) {
  os = os !== undefined ? os === "darwin" : metaKey;
  var { ctrl: ctrl, shift: shift, alt: alt, meta: meta } = resolveKeybindingModifiers(binding, os);
  binding = binding.key ?? binding.code ?? "";
  binding = KEY_DISPLAY_SYMBOLS[binding]
    ? KEY_DISPLAY_SYMBOLS[binding]
    : binding.startsWith("Key")
      ? binding.slice(3).toUpperCase()
      : binding.length === 1
        ? binding.toUpperCase()
        : binding;
  if (os) {
    os = "";
    if (ctrl) os += "\u2303";
    if (alt) os += "\u2325";
    if (shift) os += "\u21e7";
    if (meta) os += "\u2318";
    return os + binding;
  }
  os = [];
  if (ctrl) {
    os.push("Ctrl");
  }
  if (alt) {
    os.push("Alt");
  }
  if (shift) {
    os.push("Shift");
  }
  os.push(binding);
  return os.join("+");
}
export function formatCommandKeybinding(commandMetadata, inWeb = isWeb) {
  return (commandMetadata = normalizeKeybindings(commandMetadata.keybindings).find(
    (item) => !(item.disableInWeb && inWeb && !isPwa())
  ))
    ? formatKeybinding(commandMetadata.binding)
    : undefined;
}
export function splitKeybindingSegments(formatted) {
  return formatted
    ? formatted
        .replace(/(^|\+|[\u2303\u2325\u21e7\u2318])\+(?=$| )/g, "$1\x00")
        .split(/ |\+|(?<=[\u2303\u2325\u21e7\u2318])/)
        .filter(Boolean)
        .map((item) => (item === "\x00" ? "+" : item))
    : [];
}
function getKeybindingIdAliases(commandId) {
  return Object.entries(KEYBINDING_ID_ALIASES)
    .filter(([, targetId]) => targetId === commandId)
    .map(([aliasId]) => aliasId);
}
function isValidKeybindingEntry(entry) {
  if (!entry || typeof entry !== "object" || Array.isArray(entry)) return false;
  var binding = entry.binding;
  if (!binding || typeof binding !== "object" || Array.isArray(binding)) return false;
  entry = binding.key;
  binding = binding.code;
  return (
    (typeof entry === "string" && entry.length > 0) ||
    (typeof binding === "string" && binding.length > 0)
  );
}
export function sanitizeCustomKeybindings(customKeybindings) {
  if (
    !customKeybindings ||
    typeof customKeybindings !== "object" ||
    Array.isArray(customKeybindings)
  )
    return {};
  var sanitized = {};
  for (let [commandId, rawValue] of Object.entries(customKeybindings)) {
    customKeybindings = commandId;
    var entry = rawValue;
    if (!set6.has(customKeybindings) || !entry || typeof entry !== "object" || Array.isArray(entry))
      continue;
    entry = entry.bindings;
    if (Array.isArray(entry)) {
      sanitized[customKeybindings] = {
        bindings: entry.filter(isValidKeybindingEntry),
      };
    }
  }
  return sanitized;
}
function matchesDefaultKeybindings(registry, commandId, bindings) {
  commandId = registry.getDefault(commandId);
  if (!commandId) return false;
  var defaultBindings = normalizeKeybindings(commandId.keybindings);
  return bindings.length !== defaultBindings.length
    ? false
    : bindings.every(
        (item, index) =>
          formatKeybinding(item.binding, registry.env.os) ===
          formatKeybinding(defaultBindings[index].binding, registry.env.os)
      );
}
function getMatchingVariants(variants, env) {
  if (!variants) return [];
  var matchingVariants = [];
  for (let dimension of VARIANT_DIMENSIONS) {
    var dimValue = env[dimension];
    dimValue = dimValue !== undefined ? variants[dimension]?.[dimValue] : undefined;
    if (dimValue) {
      matchingVariants.push(dimValue);
    }
  }
  return matchingVariants;
}
function flattenSkinConfig(skin) {
  return {
    ...(skin.features ?? {}),
    ...(skin.outerShell ?? {}),
    ...(skin.platformComponents ?? {}),
  };
}
function resolveMatchingSkinConfig(skins, env) {
  return (skins = skins.find(
    (item) =>
      !failsRuntimeGating(
        {
          runtimeGating: item.when,
        },
        env
      )
  ))
    ? flattenSkinConfig(skins.skin)
    : {};
}
function resolveManagerFeature(manager, featureName, env, variantFeatures, skinConfig) {
  variantFeatures = variantFeatures
    .map((item) => item[featureName])
    .filter((item) => item !== undefined);
  var baseEntry = manager.config[featureName];
  skinConfig = skinConfig[featureName];
  var effectiveEntry = baseEntry ?? skinConfig;
  if (!effectiveEntry) {
    if (manager.skinFeatureNames.has(featureName)) return null;
    if (variantFeatures.length > 0 && env.isDevMode) {
      console.warn(
        `A variant declares "${featureName}" but the base config does not define it, so the variant is ignored. Add it to the base config.`
      );
    }
    return null;
  }
  return resolveFeatureConfig(
    effectiveEntry,
    variantFeatures,
    env,
    baseEntry ? skinConfig : undefined
  );
}
function extractVariantFeatures(variants) {
  return variants.map((item) => item.features).filter((item) => item !== undefined);
}
export function useFeatureManager() {
  return React.useContext(FeatureManagerContext);
}
export function serializeJsonState(state) {
  return JSON.stringify(state);
}
export function parseJson(jsonString) {
  return JSON.parse(jsonString);
}
export function createOpenFolderFeature(fallbackFeature) {
  return {
    label: "Open Folder",
    id: "add-folder",
    isImportant: true,
    addWorkspace: async (context) => {
      let recordError = context.recordError;
      if (typeof window.dialog?.showOpenDialog === "function")
        try {
          let selectedPath = await window.dialog.showOpenDialog();
          if (selectedPath)
            return {
              workspaceUri: createFileUri(selectedPath).toString(),
            };
          return;
        } catch (error) {
          recordError(
            uiErrorIds.DIRECTORY_READ_FAILED,
            error instanceof Error ? `Failed to open workspace: ${error.message}` : error
          );
          return;
        }
      return fallbackFeature?.addWorkspace(context);
    },
  };
}
export function hasSectionComponent(item) {
  return item.sectionComponent != null;
}
export function applyFlagOverrides(flags, flagOverrides = DEFAULT_FLAG_OVERRIDES) {
  flags = flags.filter((item) => flagOverrides[item] !== false);
  for (let [key, enabled] of Object.entries(flagOverrides)) {
    let flagName = key;
    if (enabled && !flags.includes(flagName)) {
      flags.push(flagName);
    }
  }
  return flags;
}
export function serializeFlagOverrides(flagOverrides) {
  return JSON.stringify(flagOverrides);
}
export function parseFlagOverrides(rawJson) {
  var parsed = JSON.parse(rawJson);
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return {};
  rawJson = {};
  for (let [entryKey, entryValue] of Object.entries(parsed)) {
    parsed = entryKey;
    let flagValue = entryValue;
    if (typeof flagValue === "boolean") {
      rawJson[parsed] = flagValue;
    }
  }
  return rawJson;
}
function isDeveloperModeFlagEnabled() {
  try {
    return isMendelFlagEnabled(getMendelExperimentProvider(), "enable-developer-mode");
  } catch {
    return false;
  }
}
function subscribeDeveloperModeFlag(listener) {
  try {
    let subscription = getExperimentEnabledProvider(
      getMendelExperimentProvider(),
      "enable-developer-mode"
    ).onDidChange(() => {
      listener();
    });
    return () => {
      subscription.dispose();
    };
  } catch {
    return () => {};
  }
}
export function usePersistentState(current, current2, deserializer, defaultValue) {
  var { core: core } = useToolkitServicesContext(),
    storageService = core.storageService,
    latestRef4 = useLatestRef4(current2),
    latestRef42 = useLatestRef4(deserializer),
    latestRef43 = useLatestRef4(defaultValue),
    [state, setState] = React.useState(() => {
      try {
        let storedValue = storageService.get(current);
        return storedValue === undefined || storedValue === null
          ? defaultValue
          : deserializer(storedValue);
      } catch (error) {
        console.warn(`[usePersistentState] Error reading key "${current}":`, error);
        return defaultValue;
      }
    }),
    currentRef = React.useRef(state);
  current2 = React.useRef(current);
  if (current2.current !== current) {
    current2.current = current;
    current2 = defaultValue;
    try {
      var setValue = storageService.get(current);
      if (setValue !== undefined && setValue !== null) {
        current2 = deserializer(setValue);
      }
    } catch (error) {
      console.warn(`[usePersistentState] Error reading key "${current}":`, error);
    }
    setState(current2);
    currentRef.current = current2;
  }
  var ref = React.useRef(false);
  React.useEffect(
    () =>
      storageService.onDidChange((changes) => {
        if (current in changes && !ref.current) {
          changes = changes[current];
          if (changes === undefined || changes === null) {
            currentRef.current = latestRef43.current;
            setState(latestRef43.current);
          } else
            try {
              let current = latestRef42.current(changes);
              currentRef.current = current;
              setState(current);
            } catch (error) {
              console.warn(
                `[usePersistentState] Error deserializing key "${current}" on change:`,
                error
              );
            }
        }
      }),
    [current, storageService, latestRef42, latestRef43]
  );
  setValue = React.useCallback(
    (nextValue) => {
      try {
        let current2;
        current2 =
          typeof nextValue === "function"
            ? nextValue(currentRef.current)
            : nextValue === undefined
              ? latestRef43.current
              : nextValue;
        currentRef.current = current2;
        setState(current2);
        queueMicrotask(() => {
          ref.current = true;
          if (nextValue === undefined) {
            storageService.remove(current);
          } else {
            storageService.store(current, latestRef4.current(current2));
          }
          ref.current = false;
        });
      } catch (error) {
        console.warn(`[usePersistentState] Error writing key "${current}":`, error);
      }
    },
    [current, storageService, latestRef43, latestRef4]
  );
  return [state, setValue];
}
function isUnzoomedViewport(viewport) {
  return Math.abs((viewport.scale ?? 1) - 1) <= 0.01;
}
function getVisualViewportHeight() {
  var viewport = typeof window !== "undefined" ? window.visualViewport : null;
  if (
    viewport &&
    isUnzoomedViewport(viewport) &&
    viewport.height > 0 &&
    !(viewport.height >= Math.max(window.innerHeight, viewport.height + viewport.offsetTop) - 1)
  )
    return viewport.height;
}
function getVisualViewportWidth() {
  var viewport = typeof window !== "undefined" ? window.visualViewport : null;
  if (
    viewport &&
    isUnzoomedViewport(viewport) &&
    viewport.width > 0 &&
    !(
      viewport.width >=
      Math.max(
        typeof document !== "undefined"
          ? document.documentElement?.clientWidth ||
              document.body?.clientWidth ||
              (typeof window !== "undefined" ? window.innerWidth : 0)
          : 0,
        viewport.width + viewport.offsetLeft
      ) -
        1
    )
  )
    return viewport.width;
}
function resetVisualViewportScroll() {
  var viewport = typeof window !== "undefined" ? window.visualViewport : null;
  if (
    viewport &&
    isUnzoomedViewport(viewport) &&
    (window.scrollX > 0 || window.scrollY > 0 || viewport.offsetLeft > 0 || viewport.offsetTop > 0)
  ) {
    window.scrollTo(0, 0);
  }
}
function handleVisualViewportChange() {
  resetVisualViewportScroll();
  set5.forEach((item) => {
    item();
  });
}
function subscribeVisualViewport(listener) {
  var viewport = typeof window !== "undefined" ? window.visualViewport : null;
  if (viewport && set5.size === 0 && !cleanupVisualViewportListeners) {
    resetVisualViewportScroll();
    viewport.addEventListener("resize", handleVisualViewportChange);
    viewport.addEventListener("scroll", handleVisualViewportChange);
    window.addEventListener("resize", handleVisualViewportChange);
    cleanupVisualViewportListeners = () => {
      viewport.removeEventListener("resize", handleVisualViewportChange);
      viewport.removeEventListener("scroll", handleVisualViewportChange);
      window.removeEventListener("resize", handleVisualViewportChange);
    };
  }
  set5.add(listener);
  return () => {
    set5.delete(listener);
    if (set5.size === 0 && cleanupVisualViewportListeners) {
      cleanupVisualViewportListeners();
      cleanupVisualViewportListeners = undefined;
    }
  };
}
function noopViewportSubscribe() {
  return () => {};
}
function noopViewportSnapshot() {}
function useVisualViewportMetric(getSnapshot, enabled) {
  var metric = React.useSyncExternalStore(
    enabled ? subscribeVisualViewport : noopViewportSubscribe,
    enabled ? getSnapshot : noopViewportSnapshot,
    noopViewportSnapshot
  );
  React.useLayoutEffect(() => {
    if (enabled && metric !== undefined) {
      resetVisualViewportScroll();
    }
  }, [enabled, metric]);
  return metric;
}
export function useVisualViewportHeight(enabled = true) {
  return useVisualViewportMetric(getVisualViewportHeight, enabled);
}
export function useVisualViewportWidth(showDragHandle = true) {
  return useVisualViewportMetric(getVisualViewportWidth, showDragHandle);
}
function detectRuntimeHost() {
  if (isGeminiAppHost()) return runtimeHosts.Electron.GeminiApp.Value;
  if (getIsExtensionView()) {
    if (isAntigravityIdeHost()) return runtimeHosts.Extension.AgyIde.Value;
    var extensionVariant = getExtensionVariantParam();
    if (extensionVariant) {
      var host = `${runtimeHosts.Extension.Value}.${extensionVariant}`;
      host = set4.has(host) ? host : runtimeHosts.Extension.Value;
    } else host = runtimeHosts.Extension.Value;
    if (extensionVariant && host === runtimeHosts.Extension.Value && isAppConfigDevMode()) {
      console.warn(
        `Unrecognized extension variant "${extensionVariant}"; reporting the bare "${runtimeHosts.Extension.Value}" host. Variant overrides will not apply.`
      );
    }
    return host;
  }
  if (typeof window !== "undefined" && window.electronNative)
    return isAndroidDesktopHost()
      ? runtimeHosts.Electron.AndroidDesktop.Value
      : runtimeHosts.Electron.Value;
  host = typeof navigator !== "undefined" ? navigator.userAgent : "";
  if (/android|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(host)) {
    extensionVariant = true;
  } else {
    extensionVariant = typeof navigator !== "undefined" ? navigator.maxTouchPoints : 0;
    extensionVariant = /macintosh/i.test(host) && extensionVariant > 1;
  }
  extensionVariant = extensionVariant ? runtimeHosts.Web.Mobile : runtimeHosts.Web.Desktop;
  extensionVariant = isRemoteControl()
    ? extensionVariant.RemoteControl
    : (typeof window === "undefined" ? 0 : window.__APP_CONFIG__?.isRemoteAgents)
      ? extensionVariant.RemoteAgents
      : extensionVariant;
  return isPwa() ? extensionVariant.Pwa.Value : extensionVariant.Value;
}
function detectRuntimeOs() {
  return metaKey ? "darwin" : isWindowsPlatform ? "windows" : isLinux ? "linux" : "unknown";
}
function getViewportWidthCohort(width) {
  return width > 0 && width < 640 ? "narrow" : "desktop";
}
function getViewportWidthCohort2() {
  return getViewportWidthCohort(
    getVisualViewportWidth() ??
      ((typeof document !== "undefined" ? document.body?.clientWidth : 0) ||
        (typeof window !== "undefined" ? window.innerWidth : 0))
  );
}
export function getFeatureEnvironment(storageService, isDeveloperMode) {
  var baseEnvironment = {
    host: detectRuntimeHost(),
    viewportWidthCohort: getViewportWidthCohort2(),
    os: detectRuntimeOs(),
    isInIframe: isInIframe(),
    isDevMode: isAppConfigDevMode(),
  };
  if (!(baseEnvironment.isDevMode || (isDeveloperMode ?? isDeveloperModeFlagEnabled())))
    return baseEnvironment;
  a: {
    try {
      let rawOverride = storageService.get("jetski.developer.featureEnvironmentOverride");
      if (!rawOverride) {
        var override = null;
        break a;
      }
      let json = parseJson(rawOverride);
      override = json.enabled ? json : null;
      break a;
    } catch {
      override = null;
      break a;
    }
    override = undefined;
  }
  return (storageService = override)
    ? {
        ...baseEnvironment,
        ...(storageService.os !== undefined
          ? {
              os: storageService.os,
            }
          : {}),
        ...(storageService.host !== undefined
          ? {
              host: storageService.host,
            }
          : {}),
        ...(storageService.userCohort !== undefined
          ? {
              userCohort: storageService.userCohort,
            }
          : {}),
      }
    : baseEnvironment;
}
export function useFeatureEnvironment() {
  var [viewportWidthCohort, setViewportWidthCohort] = React.useState(getViewportWidthCohort2),
    [host, setHost] = React.useState(detectRuntimeHost);
  React.useEffect(() => {
    var body = document.body;
    if (body) {
      var resizeObserver = new ResizeObserver((entries) => {
        for (let entry of entries)
          setViewportWidthCohort(
            getViewportWidthCohort(getVisualViewportWidth() ?? entry.contentRect.width)
          );
        setHost(detectRuntimeHost());
      });
      resizeObserver.observe(body);
      var visualViewport = window.visualViewport,
        handleResize = () => {
          setViewportWidthCohort(getViewportWidthCohort2());
          setHost(detectRuntimeHost());
        };
      visualViewport?.addEventListener("resize", handleResize);
      return () => {
        resizeObserver.disconnect();
        visualViewport?.removeEventListener("resize", handleResize);
      };
    }
    console.warn("[useFeatureEnvironment] document.body is null in useEffect");
  }, []);
  var os = React.useMemo(() => detectRuntimeOs(), []),
    [envOverride] = usePersistentState(
      "jetski.developer.featureEnvironmentOverride",
      serializeJsonState,
      parseJson,
      DEFAULT_FEATURE_ENV_OVERRIDE
    ),
    isDeveloperMode = React.useSyncExternalStore(
      subscribeDeveloperModeFlag,
      isDeveloperModeFlagEnabled,
      () => false
    ),
    detectedRuntimeEnvironment = React.useMemo(
      () => ({
        host: host,
        viewportWidthCohort: viewportWidthCohort,
        os: os,
        isInIframe: isInIframe(),
        isDevMode: isAppConfigDevMode(),
      }),
      [host, viewportWidthCohort, os]
    ),
    canApplyDeveloperOverrides =
      !!detectedRuntimeEnvironment.isDevMode || (isDeveloperMode ?? isDeveloperModeFlagEnabled());
  return {
    runtimeEnvironment: React.useMemo(
      () =>
        canApplyDeveloperOverrides && envOverride.enabled
          ? {
              ...detectedRuntimeEnvironment,
              ...(envOverride.os !== undefined
                ? {
                    os: envOverride.os,
                  }
                : {}),
              ...(envOverride.host !== undefined
                ? {
                    host: envOverride.host,
                  }
                : {}),
              ...(envOverride.userCohort !== undefined
                ? {
                    userCohort: envOverride.userCohort,
                  }
                : {}),
            }
          : detectedRuntimeEnvironment,
      [canApplyDeveloperOverrides, detectedRuntimeEnvironment, envOverride]
    ),
    detectedRuntimeEnvironment: detectedRuntimeEnvironment,
    canApplyDeveloperOverrides: canApplyDeveloperOverrides,
  };
}
export function filterProject4kFlags(flags, isDevMode, host) {
  return host !== undefined && matchesRuntimeHost(runtimeHosts.Extension, host)
    ? flags.filter((item) => item !== "project-4k" && item !== "enable-project-4k")
    : isDevMode || flags.includes("enable-project-4k")
      ? flags
      : flags.filter((item) => item !== "project-4k");
}
function pickNonEmptyString(value, fallback) {
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}
export function normalizeModeCopyEntry(entry, fallback) {
  return !entry || typeof entry !== "object" || Array.isArray(entry)
    ? fallback
    : {
        title: pickNonEmptyString(entry.title, fallback.title),
        description: pickNonEmptyString(entry.description, fallback.description),
      };
}
export function __initModule() {
  Code = {
    Canceled: 1,
    Unknown: 2,
    InvalidArgument: 3,
    DeadlineExceeded: 4,
    NotFound: 5,
    AlreadyExists: 6,
    PermissionDenied: 7,
    ResourceExhausted: 8,
    FailedPrecondition: 9,
    Aborted: 10,
    OutOfRange: 11,
    Unimplemented: 12,
    Internal: 13,
    Unavailable: 14,
    DataLoss: 15,
    Unauthenticated: 16,
    1: "Canceled",
    2: "Unknown",
    3: "InvalidArgument",
    4: "DeadlineExceeded",
    5: "NotFound",
    6: "AlreadyExists",
    7: "PermissionDenied",
    8: "ResourceExhausted",
    9: "FailedPrecondition",
    10: "Aborted",
    11: "OutOfRange",
    12: "Unimplemented",
    13: "Internal",
    14: "Unavailable",
    15: "DataLoss",
    16: "Unauthenticated",
  };
  ConnectError = class extends Error {
    constructor(rawMessage, code = 2, metadata, details, cause) {
      super(
        rawMessage.length ? `[${codeToString(code)}] ${rawMessage}` : `[${codeToString(code)}]`
      );
      this.name = "ConnectError";
      Object.setPrototypeOf(this, new.target.prototype);
      this.rawMessage = rawMessage;
      this.code = code;
      this.metadata = new Headers(metadata ?? {});
      this.details = details ?? [];
      this.cause = cause;
    }
    static [Symbol.hasInstance](instance) {
      return instance instanceof Error
        ? Object.getPrototypeOf(instance) === ConnectError.prototype
          ? true
          : instance.name === "ConnectError" &&
            "code" in instance &&
            typeof instance.code === "number" &&
            "metadata" in instance &&
            "details" in instance &&
            Array.isArray(instance.details) &&
            "rawMessage" in instance &&
            typeof instance.rawMessage == "string" &&
            "cause" in instance
        : false;
    }
  };
  EnvelopeDecoder = class EnvelopeDecoder {
    constructor() {
      this.header = new Uint8Array(5);
      this.headerView = new DataView(this.header.buffer);
      this.buf = [];
    }
    get byteLength() {
      return this.buf.reduce((acc, item) => acc + item.byteLength, 0);
    }
    decode(chunk) {
      this.buf.push(chunk);
      for (chunk = []; ;) {
        let envelope = this.pop();
        if (!envelope) break;
        chunk.push(envelope);
      }
      return chunk;
    }
    pop() {
      if (!this.env && ((this.env = this.head()), !this.env)) return;
      if (shiftEnvelopeBytes(this, this.env.data)) {
        let env = this.env;
        this.env = undefined;
        return env;
      }
    }
    head() {
      if (shiftEnvelopeBytes(this, this.header)) {
        var flags = this.headerView.getUint8(0),
          uint32 = this.headerView.getUint32(1);
        if (uint32 > 4294967295)
          throw new ConnectError(
            `message size ${uint32} is larger than configured readMaxBytes 4294967295`,
            8
          );
        return {
          flags: flags,
          data: new Uint8Array(uint32),
        };
      }
    }
  };
  contentTypeRegExp = /^application\/(connect\+)?(?:(json)(?:; ?charset=utf-?8)?|(proto))$/i;
  file_status = fileDesc(
    "CgxzdGF0dXMucHJvdG8SCmdvb2dsZS5ycGMiTgoGU3RhdHVzEgwKBGNvZGUYASABKAUSDwoHbWVzc2FnZRgCIAEoCRIlCgdkZXRhaWxzGAMgAygLMhQuZ29vZ2xlLnByb3RvYnVmLkFueUJeCg5jb20uZ29vZ2xlLnJwY0ILU3RhdHVzUHJvdG9QAVo3Z29vZ2xlLmdvbGFuZy5vcmcvZ2VucHJvdG8vZ29vZ2xlYXBpcy9ycGMvc3RhdHVzO3N0YXR1c6ICA1JQQ2IGcHJvdG8z",
    [file_google_protobuf_any]
  );
  StatusSchema = messageDesc(file_status, 0);
  FileSystemError = class extends Error {
    constructor(message, code) {
      super(message);
      this.code = code;
      this.name = `${code} (FileSystemError)`;
    }
  };
  _matchesPrefix.bind(undefined, true);
  Object.freeze({
    score: 0,
  });
  ObservableState = class {
    constructor(state) {
      this.state = state;
      this.JSC$6053__onDidChange = new Emitter3();
    }
    getState() {
      return this.state;
    }
    get onDidChange() {
      return this.JSC$6053__onDidChange.event;
    }
    setState(state) {
      this.state = state;
      this.JSC$6053__onDidChange.fire(state);
    }
    dispose() {
      this.JSC$6053__onDidChange.dispose();
    }
  };
  noopStateProvider = {
    getState: () => {},
    onDidChange: () => ({
      dispose: () => {},
    }),
  };
  observableState = new ObservableState();
  observableState3 = new ObservableState({});
  observableState2 = new ObservableState({});
  selector = (state) => state;
  file_google_api_annotations = fileDesc(
    "Chxnb29nbGUvYXBpL2Fubm90YXRpb25zLnByb3RvEgpnb29nbGUuYXBpOkIKBGh0dHASFS5wcm90bzIuTWV0aG9kT3B0aW9ucxiwyrwiIAEoCzIULmdvb2dsZS5hcGkuSHR0cFJ1bGVSBGh0dHBCcQoOY29tLmdvb2dsZS5hcGlCEEFubm90YXRpb25zUHJvdG9QAVpBZ29vZ2xlLmdvbGFuZy5vcmcvZ2VucHJvdG8vZ29vZ2xlYXBpcy9hcGkvYW5ub3RhdGlvbnM7YW5ub3RhdGlvbnP4AQGiAgRHQVBJYgZwcm90bzM",
    [file_google_api_http, file_net_proto2_proto_descriptor]
  );
  extDesc(file_google_api_annotations, 0);
  file_google_api_launch_stage = fileDesc(
    "Ch1nb29nbGUvYXBpL2xhdW5jaF9zdGFnZS5wcm90bxIKZ29vZ2xlLmFwaSqMAQoLTGF1bmNoU3RhZ2USHAoYTEFVTkNIX1NUQUdFX1VOU1BFQ0lGSUVEEAASEQoNVU5JTVBMRU1FTlRFRBAGEg0KCVBSRUxBVU5DSBAHEhAKDEVBUkxZX0FDQ0VTUxABEgkKBUFMUEhBEAISCAoEQkVUQRADEgYKAkdBEAQSDgoKREVQUkVDQVRFRBAFQtwECg5jb20uZ29vZ2xlLmFwaUIQTGF1bmNoU3RhZ2VQcm90b1ABogIER0FQSYrV29IPqgQKI3Byb3RvX2ZpbGU6Z29vZ2xlL2FwaS9zZXJ2aWNlLnByb3RvCh5wYWNrYWdlOmdvb2dsZS9hcGkvY2xvdWRxdW90YXMKH3BhY2thZ2U6Z29vZ2xlL2Nsb3VkL2RvY3VtZW50YWkKKXBhY2thZ2U6Z29vZ2xlL2Nsb3VkL3BvbGljeXRyb3VibGVzaG9vdGVyCh9wYWNrYWdlOmdvb2dsZS9jbG91ZC9zZXJ2ZXJsZXNzCixwYWNrYWdlOmdvb2dsZS9pZGVudGl0eS9hY2Nlc3Njb250ZXh0bWFuYWdlcgoncGFja2FnZTpnb29nbGUvaW50ZXJuYWwvYXBpL2Nsb3VkcXVvdGFzChZwYWNrYWdlOmdvb2dsZS9sb2dnaW5nChlwYWNrYWdlOmdvb2dsZS9tb25pdG9yaW5nCjdvd25pbmdfcGFja2FnZTpjbG91ZC9zZWN1cml0eS9pYW0vYXNzaXN0L2NoZWNrZXIvc2VydmVyCiVwYWNrYWdlOmltYWdlL3Rlbm9yL2JvcS9hcGkvdjIvc2VydmVyCkZwYWNrYWdlOmphdmEvY29tL2dvb2dsZS9maXJlYmFzZS9jb25zb2xlL3Rlc3Rpbmcvc2VydmljZXMvc2VydmljZXVzYWdlCkRwYWNrYWdlOmphdmEvY29tL2dvb2dsZS9maXJlYmFzZS9jb25zb2xlL3Rlc3Rpbmcvc2VydmljZXMvbW9uaXRvcmluZ2IGcHJvdG8z",
    [file_google_api_inclusion]
  );
  enumDesc(file_google_api_launch_stage, 0);
  file_google_api_client = fileDesc(
    "Chdnb29nbGUvYXBpL2NsaWVudC5wcm90bxIKZ29vZ2xlLmFwaSLWAQoWQ29tbW9uTGFuZ3VhZ2VTZXR0aW5ncxIeChJyZWZlcmVuY2VfZG9jc191cmkYASABKAlCAhgBEkcKDGRlc3RpbmF0aW9ucxgCIAMoDjIkLmdvb2dsZS5hcGkuQ2xpZW50TGlicmFyeURlc3RpbmF0aW9uQgsYAcL2jNwEA4ABARJTChpzZWxlY3RpdmVfZ2FwaWNfZ2VuZXJhdGlvbhgDIAEoCzIkLmdvb2dsZS5hcGkuU2VsZWN0aXZlR2FwaWNHZW5lcmF0aW9uQgnC9ozcBAOAAQEiowUKFUNsaWVudExpYnJhcnlTZXR0aW5ncxIaCgd2ZXJzaW9uGAEgASgJQgnC9ozcBAOAAQESOAoMbGF1bmNoX3N0YWdlGAIgASgOMhcuZ29vZ2xlLmFwaS5MYXVuY2hTdGFnZUIJwvaM3AQDgAEBEiUKEnJlc3RfbnVtZXJpY19lbnVtcxgDIAEoCEIJwvaM3AQDgAEBEicKBmJ1bmRsZRgEIAEoCUIX+tLkkwIREg9HT09HTEVfSU5URVJOQUwSOgoNamF2YV9zZXR0aW5ncxgVIAEoCzIYLmdvb2dsZS5hcGkuSmF2YVNldHRpbmdzQgnC9ozcBAOAAQESOAoMY3BwX3NldHRpbmdzGBYgASgLMhcuZ29vZ2xlLmFwaS5DcHBTZXR0aW5nc0IJwvaM3AQDgAEBEjgKDHBocF9zZXR0aW5ncxgXIAEoCzIXLmdvb2dsZS5hcGkuUGhwU2V0dGluZ3NCCcL2jNwEA4ABARI+Cg9weXRob25fc2V0dGluZ3MYGCABKAsyGi5nb29nbGUuYXBpLlB5dGhvblNldHRpbmdzQgnC9ozcBAOAAQESOgoNbm9kZV9zZXR0aW5ncxgZIAEoCzIYLmdvb2dsZS5hcGkuTm9kZVNldHRpbmdzQgnC9ozcBAOAAQESPgoPZG90bmV0X3NldHRpbmdzGBogASgLMhouZ29vZ2xlLmFwaS5Eb3RuZXRTZXR0aW5nc0IJwvaM3AQDgAEBEjoKDXJ1Ynlfc2V0dGluZ3MYGyABKAsyGC5nb29nbGUuYXBpLlJ1YnlTZXR0aW5nc0IJwvaM3AQDgAEBEjYKC2dvX3NldHRpbmdzGBwgASgLMhYuZ29vZ2xlLmFwaS5Hb1NldHRpbmdzQgnC9ozcBAOAAQFKBAgFEBUivwUKClB1Ymxpc2hpbmcSTgoQcHVibGlzaGluZ19kZWxheRgBIAEoCzIZLmdvb2dsZS5wcm90b2J1Zi5EdXJhdGlvbkIZGAH60uSTAhESD0dPT0dMRV9JTlRFUk5BTBI+Cg9tZXRob2Rfc2V0dGluZ3MYAiADKAsyGi5nb29nbGUuYXBpLk1ldGhvZFNldHRpbmdzQgnC9ozcBAOAAQESOgoSYnVnX2Fzc2lnbmVlX2VtYWlsGAsgASgJQh6goPCYAc4I+tLkkwIREg9HT09HTEVfSU5URVJOQUwSIAoNbmV3X2lzc3VlX3VyaRhlIAEoCUIJwvaM3AQDgAEBEiQKEWRvY3VtZW50YXRpb25fdXJpGGYgASgJQgnC9ozcBAOAAQESIQoOYXBpX3Nob3J0X25hbWUYZyABKAlCCcL2jNwEA4ABARIfCgxnaXRodWJfbGFiZWwYaCABKAlCCcL2jNwEA4ABARIpChZjb2Rlb3duZXJfZ2l0aHViX3RlYW1zGGkgAygJQgnC9ozcBAOAAQESIQoOZG9jX3RhZ19wcmVmaXgYaiABKAlCCcL2jNwEA4ABARJGCgxvcmdhbml6YXRpb24YayABKA4yJS5nb29nbGUuYXBpLkNsaWVudExpYnJhcnlPcmdhbml6YXRpb25CCcL2jNwEA4ABARJGChBsaWJyYXJ5X3NldHRpbmdzGG0gAygLMiEuZ29vZ2xlLmFwaS5DbGllbnRMaWJyYXJ5U2V0dGluZ3NCCcL2jNwEA4ABARI0CiFwcm90b19yZWZlcmVuY2VfZG9jdW1lbnRhdGlvbl91cmkYbiABKAlCCcL2jNwEA4ABARIzCiByZXN0X3JlZmVyZW5jZV9kb2N1bWVudGF0aW9uX3VyaRhvIAEoCUIJwvaM3AQDgAEBSgQIAxALSgQIDBBlSgQIbBBtIoQCCgxKYXZhU2V0dGluZ3MSIgoPbGlicmFyeV9wYWNrYWdlGAEgASgJQgnC9ozcBAOAAQESVwoTc2VydmljZV9jbGFzc19uYW1lcxgCIAMoCzIvLmdvb2dsZS5hcGkuSmF2YVNldHRpbmdzLlNlcnZpY2VDbGFzc05hbWVzRW50cnlCCcL2jNwEA4ABARI9CgZjb21tb24YAyABKAsyIi5nb29nbGUuYXBpLkNvbW1vbkxhbmd1YWdlU2V0dGluZ3NCCcL2jNwEA4ABARo4ChZTZXJ2aWNlQ2xhc3NOYW1lc0VudHJ5EgsKA2tleRgBIAEoCRINCgV2YWx1ZRgCIAEoCToCOAEiTAoLQ3BwU2V0dGluZ3MSPQoGY29tbW9uGAEgASgLMiIuZ29vZ2xlLmFwaS5Db21tb25MYW5ndWFnZVNldHRpbmdzQgnC9ozcBAOAAQEicAoLUGhwU2V0dGluZ3MSPQoGY29tbW9uGAEgASgLMiIuZ29vZ2xlLmFwaS5Db21tb25MYW5ndWFnZVNldHRpbmdzQgnC9ozcBAOAAQESIgoPbGlicmFyeV9wYWNrYWdlGAIgASgJQgnC9ozcBAOAAQEi0gIKDlB5dGhvblNldHRpbmdzEj0KBmNvbW1vbhgBIAEoCzIiLmdvb2dsZS5hcGkuQ29tbW9uTGFuZ3VhZ2VTZXR0aW5nc0IJwvaM3AQDgAEBElkKFWV4cGVyaW1lbnRhbF9mZWF0dXJlcxgCIAEoCzIvLmdvb2dsZS5hcGkuUHl0aG9uU2V0dGluZ3MuRXhwZXJpbWVudGFsRmVhdHVyZXNCCcL2jNwEA4ABARqlAQoURXhwZXJpbWVudGFsRmVhdHVyZXMSKAoVcmVzdF9hc3luY19pb19lbmFibGVkGAEgASgIQgnC9ozcBAOAAQESMgofcHJvdG9idWZfcHl0aG9uaWNfdHlwZXNfZW5hYmxlZBgCIAEoCEIJwvaM3AQDgAEBEi8KHHVudmVyc2lvbmVkX3BhY2thZ2VfZGlzYWJsZWQYAyABKAhCCcL2jNwEA4ABASJNCgxOb2RlU2V0dGluZ3MSPQoGY29tbW9uGAEgASgLMiIuZ29vZ2xlLmFwaS5Db21tb25MYW5ndWFnZVNldHRpbmdzQgnC9ozcBAOAAQEi7AMKDkRvdG5ldFNldHRpbmdzEj0KBmNvbW1vbhgBIAEoCzIiLmdvb2dsZS5hcGkuQ29tbW9uTGFuZ3VhZ2VTZXR0aW5nc0IJwvaM3AQDgAEBElQKEHJlbmFtZWRfc2VydmljZXMYAiADKAsyLy5nb29nbGUuYXBpLkRvdG5ldFNldHRpbmdzLlJlbmFtZWRTZXJ2aWNlc0VudHJ5QgnC9ozcBAOAAQESVgoRcmVuYW1lZF9yZXNvdXJjZXMYAyADKAsyMC5nb29nbGUuYXBpLkRvdG5ldFNldHRpbmdzLlJlbmFtZWRSZXNvdXJjZXNFbnRyeUIJwvaM3AQDgAEBEiQKEWlnbm9yZWRfcmVzb3VyY2VzGAQgAygJQgnC9ozcBAOAAQESKwoYZm9yY2VkX25hbWVzcGFjZV9hbGlhc2VzGAUgAygJQgnC9ozcBAOAAQESKQoWaGFuZHdyaXR0ZW5fc2lnbmF0dXJlcxgGIAMoCUIJwvaM3AQDgAEBGjYKFFJlbmFtZWRTZXJ2aWNlc0VudHJ5EgsKA2tleRgBIAEoCRINCgV2YWx1ZRgCIAEoCToCOAEaNwoVUmVuYW1lZFJlc291cmNlc0VudHJ5EgsKA2tleRgBIAEoCRINCgV2YWx1ZRgCIAEoCToCOAEiTQoMUnVieVNldHRpbmdzEj0KBmNvbW1vbhgBIAEoCzIiLmdvb2dsZS5hcGkuQ29tbW9uTGFuZ3VhZ2VTZXR0aW5nc0IJwvaM3AQDgAEBItUBCgpHb1NldHRpbmdzEj0KBmNvbW1vbhgBIAEoCzIiLmdvb2dsZS5hcGkuQ29tbW9uTGFuZ3VhZ2VTZXR0aW5nc0IJwvaM3AQDgAEBElAKEHJlbmFtZWRfc2VydmljZXMYAiADKAsyKy5nb29nbGUuYXBpLkdvU2V0dGluZ3MuUmVuYW1lZFNlcnZpY2VzRW50cnlCCcL2jNwEA4ABARo2ChRSZW5hbWVkU2VydmljZXNFbnRyeRILCgNrZXkYASABKAkSDQoFdmFsdWUYAiABKAk6AjgBIs8DCg5NZXRob2RTZXR0aW5ncxIbCghzZWxlY3RvchgBIAEoCUIJwvaM3AQDgAEBEkcKDGxvbmdfcnVubmluZxgCIAEoCzImLmdvb2dsZS5hcGkuTWV0aG9kU2V0dGluZ3MuTG9uZ1J1bm5pbmdCCcL2jNwEA4ABARIoChVhdXRvX3BvcHVsYXRlZF9maWVsZHMYAyADKAlCCcL2jNwEA4ABARIxCghiYXRjaGluZxgEIAEoCzIfLmdvb2dsZS5hcGkuQmF0Y2hpbmdDb25maWdQcm90bxr5AQoLTG9uZ1J1bm5pbmcSQAoSaW5pdGlhbF9wb2xsX2RlbGF5GAEgASgLMhkuZ29vZ2xlLnByb3RvYnVmLkR1cmF0aW9uQgnC9ozcBAOAAQESKAoVcG9sbF9kZWxheV9tdWx0aXBsaWVyGAIgASgCQgnC9ozcBAOAAQESPAoObWF4X3BvbGxfZGVsYXkYAyABKAsyGS5nb29nbGUucHJvdG9idWYuRHVyYXRpb25CCcL2jNwEA4ABARJAChJ0b3RhbF9wb2xsX3RpbWVvdXQYBCABKAsyGS5nb29nbGUucHJvdG9idWYuRHVyYXRpb25CCcL2jNwEA4ABASKWAQoYU2VsZWN0aXZlR2FwaWNHZW5lcmF0aW9uEhoKB21ldGhvZHMYASADKAlCCcL2jNwEA4ABARIvChxnZW5lcmF0ZV9vbWl0dGVkX2FzX2ludGVybmFsGAIgASgIQgnC9ozcBAOAAQESLQoMYXNfZGVueV9saXN0GAMgASgIQhf60uSTAhESD0dPT0dMRV9JTlRFUk5BTCKLAQoTQmF0Y2hpbmdDb25maWdQcm90bxI1Cgp0aHJlc2hvbGRzGAEgASgLMiEuZ29vZ2xlLmFwaS5CYXRjaGluZ1NldHRpbmdzUHJvdG8SPQoQYmF0Y2hfZGVzY3JpcHRvchgCIAEoCzIjLmdvb2dsZS5hcGkuQmF0Y2hpbmdEZXNjcmlwdG9yUHJvdG8i6wIKFUJhdGNoaW5nU2V0dGluZ3NQcm90bxIfChdlbGVtZW50X2NvdW50X3RocmVzaG9sZBgBIAEoBRIeChZyZXF1ZXN0X2J5dGVfdGhyZXNob2xkGAIgASgDEjIKD2RlbGF5X3RocmVzaG9sZBgDIAEoCzIZLmdvb2dsZS5wcm90b2J1Zi5EdXJhdGlvbhIbChNlbGVtZW50X2NvdW50X2xpbWl0GAQgASgFEhoKEnJlcXVlc3RfYnl0ZV9saW1pdBgFIAEoBRIiChpmbG93X2NvbnRyb2xfZWxlbWVudF9saW1pdBgGIAEoBRIfChdmbG93X2NvbnRyb2xfYnl0ZV9saW1pdBgHIAEoBRJfCiRmbG93X2NvbnRyb2xfbGltaXRfZXhjZWVkZWRfYmVoYXZpb3IYCCABKA4yMS5nb29nbGUuYXBpLkZsb3dDb250cm9sTGltaXRFeGNlZWRlZEJlaGF2aW9yUHJvdG8iaQoXQmF0Y2hpbmdEZXNjcmlwdG9yUHJvdG8SFQoNYmF0Y2hlZF9maWVsZBgBIAEoCRIcChRkaXNjcmltaW5hdG9yX2ZpZWxkcxgCIAMoCRIZChFzdWJyZXNwb25zZV9maWVsZBgDIAEoCSqvAQoZQ2xpZW50TGlicmFyeU9yZ2FuaXphdGlvbhIrCidDTElFTlRfTElCUkFSWV9PUkdBTklaQVRJT05fVU5TUEVDSUZJRUQQABIJCgVDTE9VRBABEgcKA0FEUxACEgoKBlBIT1RPUxADEg8KC1NUUkVFVF9WSUVXEAQSDAoIU0hPUFBJTkcQBRIHCgNHRU8QBhIRCg1HRU5FUkFUSVZFX0FJEAcSCgoGSEVBTFRIEAgqdwoYQ2xpZW50TGlicmFyeURlc3RpbmF0aW9uEioKJkNMSUVOVF9MSUJSQVJZX0RFU1RJTkFUSU9OX1VOU1BFQ0lGSUVEEAASCgoGR0lUSFVCEAoSEwoPUEFDS0FHRV9NQU5BR0VSEBQaAhgBIgQIARAJIgQICxATKmcKJUZsb3dDb250cm9sTGltaXRFeGNlZWRlZEJlaGF2aW9yUHJvdG8SEgoOVU5TRVRfQkVIQVZJT1IQABITCg9USFJPV19FWENFUFRJT04QARIJCgVCTE9DSxACEgoKBklHTk9SRRADOjoKDGRlZmF1bHRfaG9zdBIWLnByb3RvMi5TZXJ2aWNlT3B0aW9ucxiZCCABKAlSC2RlZmF1bHRIb3N0OjoKDG9hdXRoX3Njb3BlcxIWLnByb3RvMi5TZXJ2aWNlT3B0aW9ucxiaCCABKAlSC29hdXRoU2NvcGVzOkQKC2FwaV92ZXJzaW9uEhYucHJvdG8yLlNlcnZpY2VPcHRpb25zGMG6q/oBIAEoCUIHoKDwmAHnB1IKYXBpVmVyc2lvbjpBChBtZXRob2Rfc2lnbmF0dXJlEhUucHJvdG8yLk1ldGhvZE9wdGlvbnMYmwggAygJUg9tZXRob2RTaWduYXR1cmVCdAoOY29tLmdvb2dsZS5hcGlCC0NsaWVudFByb3RvUAFaQWdvb2dsZS5nb2xhbmcub3JnL2dlbnByb3RvL2dvb2dsZWFwaXMvYXBpL2Fubm90YXRpb25zO2Fubm90YXRpb25zogIER0FQSYrV29IPBQoDYWxsYgZwcm90bzM",
    [
      file_google_api_inclusion,
      file_google_api_launch_stage,
      file_google_api_policy,
      file_google_api_visibility,
      file_google_protobuf_duration,
      file_net_proto2_proto_descriptor,
      file_storage_datapol_annotations_proto_semantic_annotations,
    ]
  );
  messageDesc(file_google_api_client, 0);
  messageDesc(file_google_api_client, 1);
  messageDesc(file_google_api_client, 2);
  messageDesc(file_google_api_client, 3);
  messageDesc(file_google_api_client, 4);
  messageDesc(file_google_api_client, 5);
  messageDesc(file_google_api_client, 6);
  messageDesc(file_google_api_client, 6, 0);
  messageDesc(file_google_api_client, 7);
  messageDesc(file_google_api_client, 8);
  messageDesc(file_google_api_client, 9);
  messageDesc(file_google_api_client, 10);
  messageDesc(file_google_api_client, 11);
  messageDesc(file_google_api_client, 11, 0);
  messageDesc(file_google_api_client, 12);
  messageDesc(file_google_api_client, 13);
  messageDesc(file_google_api_client, 14);
  messageDesc(file_google_api_client, 15);
  enumDesc(file_google_api_client, 0);
  enumDesc(file_google_api_client, 1);
  enumDesc(file_google_api_client, 2);
  extDesc(file_google_api_client, 0);
  extDesc(file_google_api_client, 1);
  extDesc(file_google_api_client, 2);
  extDesc(file_google_api_client, 3);
  file_google_api_field_info = fileDesc(
    "Chtnb29nbGUvYXBpL2ZpZWxkX2luZm8ucHJvdG8SCmdvb2dsZS5hcGkiwQEKCUZpZWxkSW5mbxIsCgZmb3JtYXQYASABKA4yHC5nb29nbGUuYXBpLkZpZWxkSW5mby5Gb3JtYXQSMwoQcmVmZXJlbmNlZF90eXBlcxgCIAMoCzIZLmdvb2dsZS5hcGkuVHlwZVJlZmVyZW5jZSJRCgZGb3JtYXQSFgoSRk9STUFUX1VOU1BFQ0lGSUVEEAASCQoFVVVJRDQQARIICgRJUFY0EAISCAoESVBWNhADEhAKDElQVjRfT1JfSVBWNhAEIlEKDVR5cGVSZWZlcmVuY2USEQoJdHlwZV9uYW1lGAEgASgJEi0KDGFwaV92ZXJzaW9ucxgCIAEoCUIX+tLkkwIREg9HT09HTEVfSU5URVJOQUw6TgoKZmllbGRfaW5mbxIULnByb3RvMi5GaWVsZE9wdGlvbnMYzPH5igEgASgLMhUuZ29vZ2xlLmFwaS5GaWVsZEluZm9SCWZpZWxkSW5mb0J3Cg5jb20uZ29vZ2xlLmFwaUIORmllbGRJbmZvUHJvdG9QAVpBZ29vZ2xlLmdvbGFuZy5vcmcvZ2VucHJvdG8vZ29vZ2xlYXBpcy9hcGkvYW5ub3RhdGlvbnM7YW5ub3RhdGlvbnOiAgRHQVBJitXb0g8FCgNhbGxiBnByb3RvMw",
    [file_google_api_inclusion, file_google_api_visibility, file_net_proto2_proto_descriptor]
  );
  messageDesc(file_google_api_field_info, 0);
  enumDesc(file_google_api_field_info, 0, 0);
  messageDesc(file_google_api_field_info, 1);
  extDesc(file_google_api_field_info, 0);
  file_google_internal_cloud_code_v1internal_entitlement = fileDesc(
    "Cjdnb29nbGUvaW50ZXJuYWwvY2xvdWQvY29kZS92MWludGVybmFsL2VudGl0bGVtZW50LnByb3RvEiVnb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsIi0KC0VudGl0bGVtZW50Eh4KCXVzZXJfdGllchgBIAEoCUIL4kEBAqCg8JgB8g5CPwopY29tLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWxCEEVudGl0bGVtZW50UHJvdG9QAWIGcHJvdG8z",
    [file_google_api_field_behavior, file_storage_datapol_annotations_proto_semantic_annotations]
  );
  messageDesc(file_google_internal_cloud_code_v1internal_entitlement, 0);
  file_google_internal_cloud_code_v1internal_model_configs = fileDesc(
    "Cjlnb29nbGUvaW50ZXJuYWwvY2xvdWQvY29kZS92MWludGVybmFsL21vZGVsX2NvbmZpZ3MucHJvdG8SJWdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwi4QEKG0ZldGNoQXZhaWxhYmxlTW9kZWxzUmVxdWVzdBIsCgdwcm9qZWN0GAEgASgJQhviQQECoKDwmAHMCML2jNwEChoIUkVTT1VSQ0USHwoKcmVxdWVzdF9pZBgCIAEoCUIL4kEBAaCg8JgB/BESVAoLZW50aXRsZW1lbnQYCSABKAsyMi5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLkVudGl0bGVtZW50QgviQQEBoKDwmAHnBxIdCghsb2NhdGlvbhgDIAEoCUIL4kEBAaCg8JgBpA0iVwoJUXVvdGFJbmZvEhoKEnJlbWFpbmluZ19mcmFjdGlvbhgBIAEoAhIuCgpyZXNldF90aW1lGAIgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcCJZCg9CZXlvbmRNb2RlbEluZm8SEAoIbW9kZWxfaWQYASABKAkSGQoRcXVvdGFfYnVja2V0X3RlYW0YAiABKAkSGQoRcXVvdGFfYnVja2V0X25hbWUYAyABKAkitw4KDE1vZGVsRGV0YWlscxIdCgxkaXNwbGF5X25hbWUYASABKAlCB6Cg8JgB5wcSFwoPc3VwcG9ydHNfaW1hZ2VzGAIgASgIEhkKEXN1cHBvcnRzX3RoaW5raW5nGAMgASgIEhcKD3RoaW5raW5nX2J1ZGdldBgEIAEoBRIbChNtaW5fdGhpbmtpbmdfYnVkZ2V0GAUgASgFEhcKC3JlY29tbWVuZGVkGAYgASgIQgIYARISCgptYXhfdG9rZW5zGAcgASgFEhkKEW1heF9vdXRwdXRfdG9rZW5zGAggASgFEhoKDnRva2VuaXplcl90eXBlGAkgASgJQgIYARJECgpxdW90YV9pbmZvGAogASgLMjAuZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5RdW90YUluZm8SJQoUYmV0YV93YXJuaW5nX21lc3NhZ2UYCyABKAlCB6Cg8JgB5wcSDAoEYmV0YRgMIAEoCBIQCghkaXNhYmxlZBgNIAEoCBIcCgtkZXNjcmlwdGlvbhgOIAEoCUIHoKDwmAHnBxIrCgVtb2RlbBgPIAEoDjIcLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Nb2RlbBI4CgxhcGlfcHJvdmlkZXIYECABKA4yIi5leGEuY29kZWl1bV9jb21tb25fcGIuQVBJUHJvdmlkZXISPAoObW9kZWxfcHJvdmlkZXIYESABKA4yJC5leGEuY29kZWl1bV9jb21tb25fcGIuTW9kZWxQcm92aWRlchIjChtzdXBwb3J0c19jdW11bGF0aXZlX2NvbnRleHQYEiABKAgSIQoZdGFiX2p1bXBfcHJpbnRfbGluZV9yYW5nZRgTIAEoCBInCh9zdXBwb3J0c19lc3RpbWF0ZV90b2tlbl9jb3VudGVyGBQgASgIEhMKC2lzX2ludGVybmFsGBUgASgIEikKIWFkZF9jdXJzb3JfdG9fZmluZF9yZXBsYWNlX3RhcmdldBgWIAEoCBJJChVwcm9tcHRfdGVtcGxhdGVyX3R5cGUYFyABKA4yKi5leGEuY29kZWl1bV9jb21tb25fcGIuUHJvbXB0VGVtcGxhdGVyVHlwZRJFChN0b29sX2Zvcm1hdHRlcl90eXBlGBggASgOMiguZXhhLmNvZGVpdW1fY29tbW9uX3BiLlRvb2xGb3JtYXR0ZXJUeXBlEiEKFXN1cHBvcnRzX3Jhd190aGlua2luZxgZIAEoCEICGAESFgoOc3VwcG9ydHNfdmlkZW8YGiABKAgSFAoMc3VwcG9ydHNfcGRmGBsgASgIEiMKG3JlcXVpcmVzX2xlYWRfaW5fZ2VuZXJhdGlvbhgcIAEoCBIaCgl0YWdfdGl0bGUYHSABKAlCB6Cg8JgB5wcSIAoPdGFnX2Rlc2NyaXB0aW9uGB4gASgJQgegoPCYAecHEiUKHXJlcXVpcmVzX25vX3htbF90b29sX2V4YW1wbGVzGB8gASgIEmkKFHN1cHBvcnRlZF9taW1lX3R5cGVzGCAgAygLMksuZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5Nb2RlbERldGFpbHMuU3VwcG9ydGVkTWltZVR5cGVzRW50cnkSOAowcmVxdWlyZXNfaW1hZ2Vfb3V0cHV0X291dHNpZGVfZnVuY3Rpb25fcmVzcG9uc2VzGCEgASgIEg8KB3ByZXZpZXcYIiABKAgSFgoOdGhpbmtpbmdfbGV2ZWwYIyABKAUSGQoRdG9vbF9yZXNwb25zZV9rZXkYJCABKAkSUgoRbW9kZWxfZXhwZXJpbWVudHMYJSABKAsyNy5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLk1vZGVsRXhwZXJpbWVudHMSJAocc3VwcG9ydHNfdGhvdWdodF9jaXJjdWxhdGlvbhgmIAEoCBIXCg92ZXJ0ZXhfbW9kZWxfaWQYJyABKAkSJgoec3VwcG9ydHNfZGVmZXJyZWRfdG9vbF9sb2FkaW5nGCggASgIEhEKCW1vZGVsX3VybBgpIAEoCRIiChpzdXBwb3J0c19hZGFwdGl2ZV90aGlua2luZxgqIAEoCBIfChdpZ25vcmVfZXhwZXJpbWVudF9uYW1lcxgrIAMoCRJRChFiZXlvbmRfbW9kZWxfaW5mbxgsIAEoCzI2Lmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuQmV5b25kTW9kZWxJbmZvEiQKHHN1cHBvcnRzX21vZGVsX2luZm9fb3ZlcnJpZGUYLSABKAgSHAoUbW9kZWxfZXhwZXJpbWVudF9pZHMYLiADKAkaOQoXU3VwcG9ydGVkTWltZVR5cGVzRW50cnkSCwoDa2V5GAEgASgJEg0KBXZhbHVlGAIgASgIOgI4ASJtCglNb2RlbFNvcnQSHQoMZGlzcGxheV9uYW1lGAEgASgJQgegoPCYAecHEkEKBmdyb3VwcxgCIAMoCzIxLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuTW9kZWxHcm91cCJHCgpNb2RlbEdyb3VwEh0KDGRpc3BsYXlfbmFtZRgBIAEoCUIHoKDwmAHnBxIaCgltb2RlbF9pZHMYAiADKAlCB6Cg8JgB5wcioAEKHERlcHJlY2F0ZWRNb2RlbFJlcm91dGluZ0luZm8SFAoMbmV3X21vZGVsX2lkGAEgASgJEjQKDm9sZF9tb2RlbF9lbnVtGAIgASgOMhwuZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1vZGVsEjQKDm5ld19tb2RlbF9lbnVtGAMgASgOMhwuZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1vZGVsInQKD0V4cGVyaW1lbnRWYWx1ZRIUCgpib29sX3ZhbHVlGAEgASgISAASFQoLZmxvYXRfdmFsdWUYAiABKAFIABITCglpbnRfdmFsdWUYAyABKANIABIWCgxzdHJpbmdfdmFsdWUYBCABKAlIAEIHCgV2YWx1ZSLdAQoQTW9kZWxFeHBlcmltZW50cxJdCgtleHBlcmltZW50cxgBIAMoCzJILmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuTW9kZWxFeHBlcmltZW50cy5FeHBlcmltZW50c0VudHJ5GmoKEEV4cGVyaW1lbnRzRW50cnkSCwoDa2V5GAEgASgJEkUKBXZhbHVlGAIgASgLMjYuZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5FeHBlcmltZW50VmFsdWU6AjgBIl4KEVRpZXJlZE1vZGVsQ29uZmlnEhsKCmZsYXNoX2xpdGUYASADKAlCB6Cg8JgB5wcSFgoFZmxhc2gYAiADKAlCB6Cg8JgB5wcSFAoDcHJvGAMgAygJQgegoPCYAecHImIKFlN1cHBvcnRlZFRoaW5raW5nTGV2ZWwSIAoPdGhpbmtpbmdfc3VmZml4GAEgASgJQgegoPCYAecHEiYKFXRoaW5raW5nX2Rpc3BsYXlfbmFtZRgCIAEoCUIHoKDwmAHnByKTAQoQTW9kZWxWYXJpYW50TGlzdBIdCgxkaXNwbGF5X25hbWUYASABKAlCB6Cg8JgB5wcSYAoZc3VwcG9ydGVkX3RoaW5raW5nX2xldmVscxgCIAMoCzI9Lmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuU3VwcG9ydGVkVGhpbmtpbmdMZXZlbCKcDAocRmV0Y2hBdmFpbGFibGVNb2RlbHNSZXNwb25zZRJfCgZtb2RlbHMYASADKAsyTy5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLkZldGNoQXZhaWxhYmxlTW9kZWxzUmVzcG9uc2UuTW9kZWxzRW50cnkSKQoWZGVmYXVsdF9hZ2VudF9tb2RlbF9pZBgCIAEoCUIJGAGgoPCYAecHEksKEWFnZW50X21vZGVsX3NvcnRzGAMgAygLMjAuZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5Nb2RlbFNvcnQSJAoRY29tbWFuZF9tb2RlbF9pZHMYBCADKAlCCRgBoKDwmAHnBxIeCg10YWJfbW9kZWxfaWRzGAUgAygJQgegoPCYAecHEisKGmltYWdlX2dlbmVyYXRpb25fbW9kZWxfaWRzGAYgAygJQgegoPCYAecHEiMKEG1xdWVyeV9tb2RlbF9pZHMYByADKAlCCRgBoKDwmAHnBxIlChR3ZWJfc2VhcmNoX21vZGVsX2lkcxgIIAMoCUIHoKDwmAHnBxIpChhjb21taXRfbWVzc2FnZV9tb2RlbF9pZHMYCiADKAlCB6Cg8JgB5wcSeQoUZGVwcmVjYXRlZF9tb2RlbF9pZHMYCSADKAsyWy5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLkZldGNoQXZhaWxhYmxlTW9kZWxzUmVzcG9uc2UuRGVwcmVjYXRlZE1vZGVsSWRzRW50cnkSLgodYXVkaW9fdHJhbnNjcmlwdGlvbl9tb2RlbF9pZHMYCyADKAlCB6Cg8JgB5wcSWgoXYmF0dGxlX21vZGVfbW9kZWxfc29ydHMYDCADKAsyMC5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLk1vZGVsU29ydEIHoKDwmAHnBxJSChB0aWVyZWRfbW9kZWxfaWRzGA4gASgLMjguZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5UaWVyZWRNb2RlbENvbmZpZxIfCg5leHBlcmltZW50X2lkcxgNIAMoBUIHoKDwmAH9ERKBAQoYc2hhcmVkX21vZGVsX2V4cGVyaW1lbnRzGA8gAygLMl8uZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5GZXRjaEF2YWlsYWJsZU1vZGVsc1Jlc3BvbnNlLlNoYXJlZE1vZGVsRXhwZXJpbWVudHNFbnRyeRJuCg5ncm91cGVkX21vZGVscxgQIAMoCzJWLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuRmV0Y2hBdmFpbGFibGVNb2RlbHNSZXNwb25zZS5Hcm91cGVkTW9kZWxzRW50cnkaYgoLTW9kZWxzRW50cnkSCwoDa2V5GAEgASgJEkIKBXZhbHVlGAIgASgLMjMuZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5Nb2RlbERldGFpbHM6AjgBGn4KF0RlcHJlY2F0ZWRNb2RlbElkc0VudHJ5EgsKA2tleRgBIAEoCRJSCgV2YWx1ZRgCIAEoCzJDLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuRGVwcmVjYXRlZE1vZGVsUmVyb3V0aW5nSW5mbzoCOAEadgobU2hhcmVkTW9kZWxFeHBlcmltZW50c0VudHJ5EgsKA2tleRgBIAEoCRJGCgV2YWx1ZRgCIAEoCzI3Lmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuTW9kZWxFeHBlcmltZW50czoCOAEabQoSR3JvdXBlZE1vZGVsc0VudHJ5EgsKA2tleRgBIAEoCRJGCgV2YWx1ZRgCIAEoCzI3Lmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuTW9kZWxWYXJpYW50TGlzdDoCOAFCQAopY29tLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWxCEU1vZGVsQ29uZmlnc1Byb3RvUAFiBnByb3RvMw",
    [
      file_google_api_field_behavior,
      file_google_api_policy,
      file_google_internal_cloud_code_v1internal_entitlement,
      file_google_protobuf_timestamp,
      file_storage_datapol_annotations_proto_semantic_annotations,
      codeiumCommonPb.file_third_party_jetski_codeium_common_pb_codeium_common,
    ]
  );
  messageDesc(file_google_internal_cloud_code_v1internal_model_configs, 0);
  messageDesc(file_google_internal_cloud_code_v1internal_model_configs, 1);
  messageDesc(file_google_internal_cloud_code_v1internal_model_configs, 2);
  messageDesc(file_google_internal_cloud_code_v1internal_model_configs, 3);
  messageDesc(file_google_internal_cloud_code_v1internal_model_configs, 4);
  messageDesc(file_google_internal_cloud_code_v1internal_model_configs, 5);
  messageDesc(file_google_internal_cloud_code_v1internal_model_configs, 6);
  messageDesc(file_google_internal_cloud_code_v1internal_model_configs, 7);
  messageDesc(file_google_internal_cloud_code_v1internal_model_configs, 8);
  messageDesc(file_google_internal_cloud_code_v1internal_model_configs, 9);
  messageDesc(file_google_internal_cloud_code_v1internal_model_configs, 10);
  messageDesc(file_google_internal_cloud_code_v1internal_model_configs, 11);
  messageDesc(file_google_internal_cloud_code_v1internal_model_configs, 12);
  file_third_party_jetski_prompt_pb_prompt = fileDesc(
    "Cil0aGlyZF9wYXJ0eS9qZXRza2kvcHJvbXB0X3BiL3Byb21wdC5wcm90bxINZXhhLnByb21wdF9wYiJLCg5QZW5kaW5nQ29tbWFuZBIcCgtpbnN0cnVjdGlvbhgBIAEoCUIHoKDwmAHsDhIbCgpjb21wbGV0aW9uGAIgASgJQgegoPCYAewOIvsEChFDb21tYW5kSW50ZW50SW5mbxIaCglzZWxlY3Rpb24YASABKAlCB6Cg8JgB7A4SHAoLaW5zdHJ1Y3Rpb24YAiABKAlCB6Cg8JgB7A4SNwoOaW5wdXRfZG9jdW1lbnQYAyABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuRG9jdW1lbnQSJQoUc2VsZWN0aW9uX3N0YXJ0X2xpbmUYBCABKARCB6Cg8JgB8BUSIwoSc2VsZWN0aW9uX2VuZF9saW5lGAUgASgEQgegoPCYAfAVEkkKFXRlcm1pbmFsX2NvbW1hbmRfZGF0YRgGIAEoCzIqLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5UZXJtaW5hbENvbW1hbmREYXRhEkYKEXByZXZpb3VzX2NvbW1hbmRzGAcgAygLMisuZXhhLmNvZGVpdW1fY29tbW9uX3BiLlRlcm1pbmFsU2hlbGxDb21tYW5kEjcKEHBlbmRpbmdfY29tbWFuZHMYCCADKAsyHS5leGEucHJvbXB0X3BiLlBlbmRpbmdDb21tYW5kEkwKDnJlcXVlc3Rfc291cmNlGAkgASgOMisuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkNvbW1hbmRSZXF1ZXN0U291cmNlQgegoPCYAfAVEkoKE2ludGVsbGlzZW5zZV9wcm9tcHQYCiADKAsyLS5leGEuY29kZWl1bV9jb21tb25fcGIuSW50ZWxsaXNlbnNlU3VnZ2VzdGlvbhJBChJkaWFnbm9zdGljc19wcm9tcHQYCyADKAsyJS5leGEuY29kZWl1bV9jb21tb25fcGIuQ29kZURpYWdub3N0aWMizQMKF1VuaWZpZWRQcm9tcHRDb21wb25lbnRzEkkKFWNvbnRleHRfbW9kdWxlX3Jlc3VsdBgCIAEoCzIqLmV4YS5jb250ZXh0X21vZHVsZV9wYi5Db250ZXh0TW9kdWxlUmVzdWx0EjMKEWNvcnRleF90cmFqZWN0b3J5GAMgASgLMhguZ2VtaW5pX2NvZGVyLlRyYWplY3RvcnkSPQoTY29tbWFuZF9pbnRlbnRfaW5mbxgEIAEoCzIgLmV4YS5wcm9tcHRfcGIuQ29tbWFuZEludGVudEluZm8SLwoNY2hhdF9tZXNzYWdlcxgBIAMoCzIYLmV4YS5jaGF0X3BiLkNoYXRNZXNzYWdlEj8KEGNvZGVfZGlhZ25vc3RpY3MYBSADKAsyJS5leGEuY29kZWl1bV9jb21tb25fcGIuQ29kZURpYWdub3N0aWMSSAoVa25vd2xlZGdlX2Jhc2VfZ3JvdXBzGAggAygLMikuZXhhLmNvZGVpdW1fY29tbW9uX3BiLktub3dsZWRnZUJhc2VHcm91cEoECAYQB0oECAcQCFIVa25vd2xlZGdlX2Jhc2VfcmVzdWx0UhRrbm93bGVkZ2VfYmFzZV9pdGVtcyI7Ch5TeXN0ZW1Qcm9tcHRDb25zdHJ1Y3Rpb25Db25maWcSGQoRZWxlbWVudF9zZXBhcmF0b3IYASABKAkiVAoYQ29tbWFuZFByb21wdENhY2hlQ29uZmlnEhkKEW1heF90cmFja2VkX2ZpbGVzGAEgASgDEh0KFW1heF9jYWNoZV9hZ2Vfc2Vjb25kcxgCIAEoAyLaCAoWQ3VtdWxhdGl2ZVByb21wdENvbmZpZxIlCh1wZXJzaXN0ZW50X2NvbnRleHRfbXVsdGlwbGllchgHIAEoAhItCiVwZXJzaXN0ZW50X2FjdGl2ZV9kb2N1bWVudF9tdWx0aXBsaWVyGAogASgCEicKH3BlcnNpc3RlbnRfb3Blbl9kb2NzX211bHRpcGxpZXIYCyABKAISKgoicGVyc2lzdGVudF9tYXhfdG9rZW5zX3Blcl9vcGVuX2RvYxgRIAEoAxImCh5wZXJzaXN0ZW50X21heF9jY2lzX2NvbnNpZGVyZWQYDCABKAMSJwofcGVyc2lzdGVudF9kb2N1bWVudF9zdWZmaXhfZnJhYxgUIAEoAhIlCh10cmFqZWN0b3J5X2NvbnRleHRfbXVsdGlwbGllchgCIAEoAhIvCid0cmFqZWN0b3J5X3JlZnJlc2hfdGhyZXNob2xkX211bHRpcGxpZXIYDyABKAISKAogdHJhamVjdG9yeV90cnVuY2F0aW9uX211bHRpcGxpZXIYECABKAISJAocZXBoZW1lcmFsX2NvbnRleHRfbXVsdGlwbGllchgJIAEoAhIhChlpbnRlbnRfcmVzZXJ2YXRpb25fdG9rZW5zGAYgASgDEiwKJGVwaGVtZXJhbF9hY3RpdmVfZG9jdW1lbnRfbXVsdGlwbGllchgNIAEoAhIlCh1lcGhlbWVyYWxfbWF4X2NjaXNfY29uc2lkZXJlZBgOIAEoAxImCh5lcGhlbWVyYWxfZG9jdW1lbnRfc3VmZml4X2ZyYWMYFSABKAISQQoaYWxsb3dlZF9jYXNjYWRlX3N0ZXBfdHlwZXMYEiADKA4yHS5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBUeXBlEmgKG2FsbG93ZWRfaW1wbGljaXRfc3RlcF90eXBlcxgWIAMoCzJDLmV4YS5wcm9tcHRfcGIuQ3VtdWxhdGl2ZVByb21wdENvbmZpZy5BbGxvd2VkSW1wbGljaXRTdGVwVHlwZXNFbnRyeRIeChZkaXNhYmxlX2N1c3RvbV9zdGVwX2lkGBcgASgIEiMKFnRyYWplY3Rvcnlfc3RhcnRfaW5kZXgYGCABKAVIAIgBARIiChp0cmFqZWN0b3J5X2luZGV4X2luY3JlbWVudBgZIAEoBRo/Ch1BbGxvd2VkSW1wbGljaXRTdGVwVHlwZXNFbnRyeRILCgNrZXkYASABKAkSDQoFdmFsdWUYAiABKAg6AjgBQhkKF190cmFqZWN0b3J5X3N0YXJ0X2luZGV4SgQIARACSgQIAxAESgQIBBAFSgQIBRAGUiJhY3RpdmVfZG9jdW1lbnRfY29udGV4dF9tdWx0aXBsaWVyUh9jb250ZXh0X2l0ZW1fY29udGV4dF9tdWx0aXBsaWVyUhhjYWNoZV9jb250ZXh0X211bHRpcGxpZXJSE21heF9jY2lzX2NvbnNpZGVyZWRCGPICFU9QRU5fVE9fT1BBUVVFX0hZQlJJRGIGcHJvdG8z",
    [
      file_storage_datapol_annotations_proto_semantic_annotations,
      geminiCoderTrajectoryPb.file_third_party_gemini_coder_proto_trajectory,
      file_third_party_jetski_chat_pb_chat,
      codeiumCommonPb.file_third_party_jetski_codeium_common_pb_codeium_common,
      file_third_party_jetski_context_module_pb_context_module,
      cortexPb.file_third_party_jetski_cortex_pb_cortex,
    ]
  );
  messageDesc(file_third_party_jetski_prompt_pb_prompt, 0);
  messageDesc(file_third_party_jetski_prompt_pb_prompt, 1);
  messageDesc(file_third_party_jetski_prompt_pb_prompt, 2);
  messageDesc(file_third_party_jetski_prompt_pb_prompt, 3);
  messageDesc(file_third_party_jetski_prompt_pb_prompt, 4);
  messageDesc(file_third_party_jetski_prompt_pb_prompt, 5);
  file_third_party_jetski_analytics_pb_analytics = fileDesc(
    "Ci90aGlyZF9wYXJ0eS9qZXRza2kvYW5hbHl0aWNzX3BiL2FuYWx5dGljcy5wcm90bxIQZXhhLmFuYWx5dGljc19wYiLQBwoZUmVjb3JkQ29tbWFuZFVzYWdlUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESDwoHY29tbWFuZBgCIAEoCRIRCglzZWxlY3Rpb24YAyABKAkSQwoOcmVxdWVzdF9zb3VyY2UYBCABKA4yKy5leGEuY29kZWl1bV9jb21tb25fcGIuQ29tbWFuZFJlcXVlc3RTb3VyY2USEQoJcHJvbXB0X2lkGAUgASgJEhUKDWNvbXBsZXRpb25faWQYBiABKAkSEgoKY29tcGxldGlvbhgHIAEoCRIOCgZwcm9tcHQYCCABKAkSOAoScmVxdWVzdGVkX21vZGVsX2lkGAkgASgOMhwuZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1vZGVsEjYKC3N0b3BfcmVhc29uGAogASgOMiEuZXhhLmNvZGVpdW1fY29tbW9uX3BiLlN0b3BSZWFzb24SMQoIbGFuZ3VhZ2UYCyABKA4yHy5leGEuY29kZWl1bV9jb21tb25fcGIuTGFuZ3VhZ2USPgoPcHJvdmlkZXJfc291cmNlGAwgASgOMiUuZXhhLmNvZGVpdW1fY29tbW9uX3BiLlByb3ZpZGVyU291cmNlEkkKGWNvbW1hbmRfcHJvbXB0X2NvbXBvbmVudHMYDSABKAsyJi5leGEucHJvbXB0X3BiLlVuaWZpZWRQcm9tcHRDb21wb25lbnRzEk0KG2NvcnRleF90cmFqZWN0b3J5X3JlZmVyZW5jZRgOIAEoCzIoLmV4YS5jb3J0ZXhfcGIuQ29ydGV4VHJhamVjdG9yeVJlZmVyZW5jZRJWChxzdXBlcl9jb21wbGV0ZV9maWx0ZXJfcmVhc29uGA8gASgLMjAuZXhhLmNvZGVpdW1fY29tbW9uX3BiLlN1cGVyQ29tcGxldGVGaWx0ZXJSZWFzb24SXQofc3VwZXJjb21wbGV0ZV90cmlnZ2VyX2NvbmRpdGlvbhgRIAEoDjI0LmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5TdXBlcmNvbXBsZXRlVHJpZ2dlckNvbmRpdGlvbhJJChZwcm9tcHRfc3RhZ2VfbGF0ZW5jaWVzGBAgAygLMikuZXhhLmNvZGVpdW1fY29tbW9uX3BiLlByb21wdFN0YWdlTGF0ZW5jeRJEChJjb21wbGV0aW9uX3Byb2ZpbGUYEiABKAsyKC5leGEuY29kZWl1bV9jb21tb25fcGIuQ29tcGxldGlvblByb2ZpbGUiHAoaUmVjb3JkQ29tbWFuZFVzYWdlUmVzcG9uc2UiUwoZQmF0Y2hSZWNvcmRQcm9tcHRzUmVxdWVzdBI2Cgdwcm9tcHRzGAEgAygLMiUuZXhhLmFuYWx5dGljc19wYi5SZWNvcmRQcm9tcHRSZXF1ZXN0IhwKGkJhdGNoUmVjb3JkUHJvbXB0c1Jlc3BvbnNlIoEFChNSZWNvcmRQcm9tcHRSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARI6CgdyZXF1ZXN0GAIgASgLMikuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkNvbXBsZXRpb25zUmVxdWVzdBIRCglwcm9tcHRfaWQYAyABKAkSLQoJdGltZXN0YW1wGAQgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcBIKCgJpcBgFIAEoCRIZChFpbmZlcmVuY2VfYWRkcmVzcxgGIAEoCRI+Cg9wcm92aWRlcl9zb3VyY2UYByABKA4yJS5leGEuY29kZWl1bV9jb21tb25fcGIuUHJvdmlkZXJTb3VyY2USGgoSYXBpX3NlcnZlcl9hZGRyZXNzGAggASgJEjUKD2ZpcnN0bGluZV9tb2RlbBgJIAEoDjIcLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Nb2RlbBJCChFwcm9tcHRfY29tcG9uZW50cxgKIAEoCzInLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Qcm9tcHRDb21wb25lbnRzEh0KFWlzX3NlcnZlcl9zaWRlX3Byb21wdBgLIAEoCBJJChl1bmlmaWVkX3Byb21wdF9jb21wb25lbnRzGAwgASgLMiYuZXhhLnByb21wdF9wYi5VbmlmaWVkUHJvbXB0Q29tcG9uZW50cxJNChtjb3J0ZXhfdHJhamVjdG9yeV9yZWZlcmVuY2UYDSABKAsyKC5leGEuY29ydGV4X3BiLkNvcnRleFRyYWplY3RvcnlSZWZlcmVuY2UipAMKGFJlY29yZENvbXBsZXRpb25zUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESVwodY29tcGxldGlvbnNfd2l0aF9sYXRlbmN5X2luZm8YAiADKAsyMC5leGEuY29kZWl1bV9jb21tb25fcGIuQ29tcGxldGlvbldpdGhMYXRlbmN5SW5mbxIRCglwcm9tcHRfaWQYAyABKAkSFQoNcHJvbXB0X2xlbmd0aBgEIAEoBBI+Cg9wcm92aWRlcl9zb3VyY2UYBSABKA4yJS5leGEuY29kZWl1bV9jb21tb25fcGIuUHJvdmlkZXJTb3VyY2USFQoNcmVsYXRpdmVfcGF0aBgGIAEoCRI1CgpyZXBvc2l0b3J5GAcgASgLMiEuZXhhLmNvZGVpdW1fY29tbW9uX3BiLlJlcG9zaXRvcnkSEQoJbW9kZWxfdGFnGAggASgJEi0KCXRpbWVzdGFtcBgJIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXAiGwoZUmVjb3JkQ29tcGxldGlvbnNSZXNwb25zZSJgCh1CYXRjaFJlY29yZENvbXBsZXRpb25zUmVxdWVzdBI/Cgtjb21wbGV0aW9ucxgBIAMoCzIqLmV4YS5hbmFseXRpY3NfcGIuUmVjb3JkQ29tcGxldGlvbnNSZXF1ZXN0IiAKHkJhdGNoUmVjb3JkQ29tcGxldGlvbnNSZXNwb25zZSKhAwocUmVjb3JkQ29udGV4dFRvUHJvbXB0UmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESOgoLcHJvbXB0X3VzZXIYAiABKA4yJS5leGEuY29udGV4dF9tb2R1bGVfcGIuQ29udGV4dFVzZUNhc2USFwoPY2hhdF9tZXNzYWdlX2lkGAMgASgJEmUKJHJldHJpZXZlZF9jb2RlX2NvbnRleHRfaXRlbV9tZXRhZGF0YRgEIAMoCzI3LmV4YS5jb250ZXh0X21vZHVsZV9wYi5SZXRyaWV2ZWRDb2RlQ29udGV4dEl0ZW1NZXRhZGF0YRISCgpsYXRlbmN5X21zGAUgASgEEi0KCXRpbWVzdGFtcBgGIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXASOAoMY29ydGV4X3N0YXRlGAcgASgLMiIuZXhhLmNvcnRleF9wYi5Db3J0ZXhXb3JrZmxvd1N0YXRlEhEKCXByb21wdF9pZBgIIAEoCSIfCh1SZWNvcmRDb250ZXh0VG9Qcm9tcHRSZXNwb25zZSKCAwodUmVjb3JkQ29ydGV4VHJhamVjdG9yeVJlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEhUKDXRyYWplY3RvcnlfaWQYAiABKAkSEgoKY2FzY2FkZV9pZBgFIAEoCRI8Cg90cmFqZWN0b3J5X3R5cGUYAyABKA4yIy5leGEuY29ydGV4X3BiLkNvcnRleFRyYWplY3RvcnlUeXBlEkAKEXRyYWplY3Rvcnlfc291cmNlGAcgASgOMiUuZXhhLmNvcnRleF9wYi5Db3J0ZXhUcmFqZWN0b3J5U291cmNlEjkKB3BhcmVudHMYBCADKAsyKC5leGEuY29ydGV4X3BiLkNvcnRleFRyYWplY3RvcnlSZWZlcmVuY2USRAoTdHJhamVjdG9yeV9tZXRhZGF0YRgGIAEoCzInLmV4YS5jb3J0ZXhfcGIuQ29ydGV4VHJhamVjdG9yeU1ldGFkYXRhIiAKHlJlY29yZENvcnRleFRyYWplY3RvcnlSZXNwb25zZSK5AQohUmVjb3JkQ29ydGV4VHJhamVjdG9yeVN0ZXBSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARIgCgRzdGVwGAIgASgLMhIuZ2VtaW5pX2NvZGVyLlN0ZXASOwoJcmVmZXJlbmNlGAMgASgLMiguZXhhLmNvcnRleF9wYi5Db3J0ZXhUcmFqZWN0b3J5UmVmZXJlbmNlIiQKIlJlY29yZENvcnRleFRyYWplY3RvcnlTdGVwUmVzcG9uc2Uy7gYKEEFuYWx5dGljc1NlcnZpY2UScQoSUmVjb3JkQ29tbWFuZFVzYWdlEisuZXhhLmFuYWx5dGljc19wYi5SZWNvcmRDb21tYW5kVXNhZ2VSZXF1ZXN0GiwuZXhhLmFuYWx5dGljc19wYi5SZWNvcmRDb21tYW5kVXNhZ2VSZXNwb25zZSIAEm4KEVJlY29yZENvbXBsZXRpb25zEiouZXhhLmFuYWx5dGljc19wYi5SZWNvcmRDb21wbGV0aW9uc1JlcXVlc3QaKy5leGEuYW5hbHl0aWNzX3BiLlJlY29yZENvbXBsZXRpb25zUmVzcG9uc2UiABJ6ChVSZWNvcmRDb250ZXh0VG9Qcm9tcHQSLi5leGEuYW5hbHl0aWNzX3BiLlJlY29yZENvbnRleHRUb1Byb21wdFJlcXVlc3QaLy5leGEuYW5hbHl0aWNzX3BiLlJlY29yZENvbnRleHRUb1Byb21wdFJlc3BvbnNlIgASfQoWUmVjb3JkQ29ydGV4VHJhamVjdG9yeRIvLmV4YS5hbmFseXRpY3NfcGIuUmVjb3JkQ29ydGV4VHJhamVjdG9yeVJlcXVlc3QaMC5leGEuYW5hbHl0aWNzX3BiLlJlY29yZENvcnRleFRyYWplY3RvcnlSZXNwb25zZSIAEokBChpSZWNvcmRDb3J0ZXhUcmFqZWN0b3J5U3RlcBIzLmV4YS5hbmFseXRpY3NfcGIuUmVjb3JkQ29ydGV4VHJhamVjdG9yeVN0ZXBSZXF1ZXN0GjQuZXhhLmFuYWx5dGljc19wYi5SZWNvcmRDb3J0ZXhUcmFqZWN0b3J5U3RlcFJlc3BvbnNlIgAScQoSQmF0Y2hSZWNvcmRQcm9tcHRzEisuZXhhLmFuYWx5dGljc19wYi5CYXRjaFJlY29yZFByb21wdHNSZXF1ZXN0GiwuZXhhLmFuYWx5dGljc19wYi5CYXRjaFJlY29yZFByb21wdHNSZXNwb25zZSIAEn0KFkJhdGNoUmVjb3JkQ29tcGxldGlvbnMSLy5leGEuYW5hbHl0aWNzX3BiLkJhdGNoUmVjb3JkQ29tcGxldGlvbnNSZXF1ZXN0GjAuZXhhLmFuYWx5dGljc19wYi5CYXRjaFJlY29yZENvbXBsZXRpb25zUmVzcG9uc2UiAEIY8gIVT1BFTl9UT19PUEFRVUVfSFlCUklEYgZwcm90bzM",
    [
      file_google_protobuf_timestamp,
      geminiCoderTrajectoryPb.file_third_party_gemini_coder_proto_trajectory,
      codeiumCommonPb.file_third_party_jetski_codeium_common_pb_codeium_common,
      file_third_party_jetski_context_module_pb_context_module,
      cortexPb.file_third_party_jetski_cortex_pb_cortex,
      file_third_party_jetski_prompt_pb_prompt,
    ]
  );
  messageDesc(file_third_party_jetski_analytics_pb_analytics, 0);
  messageDesc(file_third_party_jetski_analytics_pb_analytics, 1);
  messageDesc(file_third_party_jetski_analytics_pb_analytics, 2);
  messageDesc(file_third_party_jetski_analytics_pb_analytics, 3);
  messageDesc(file_third_party_jetski_analytics_pb_analytics, 4);
  messageDesc(file_third_party_jetski_analytics_pb_analytics, 5);
  messageDesc(file_third_party_jetski_analytics_pb_analytics, 6);
  messageDesc(file_third_party_jetski_analytics_pb_analytics, 7);
  messageDesc(file_third_party_jetski_analytics_pb_analytics, 8);
  messageDesc(file_third_party_jetski_analytics_pb_analytics, 9);
  messageDesc(file_third_party_jetski_analytics_pb_analytics, 10);
  messageDesc(file_third_party_jetski_analytics_pb_analytics, 11);
  messageDesc(file_third_party_jetski_analytics_pb_analytics, 12);
  messageDesc(file_third_party_jetski_analytics_pb_analytics, 13);
  messageDesc(file_third_party_jetski_analytics_pb_analytics, 14);
  file_third_party_jetski_api_server_pb_api_server = fileDesc(
    "CjF0aGlyZF9wYXJ0eS9qZXRza2kvYXBpX3NlcnZlcl9wYi9hcGlfc2VydmVyLnByb3RvEhFleGEuYXBpX3NlcnZlcl9wYiJwChRTdHJlYW1pbmdUZXN0UmVxdWVzdBIOCgZsZW5ndGgYASABKA0SGQoRc2xlZXBfZHVyYXRpb25fbXMYAiABKA0SEgoKbnVtX2NodW5rcxgDIAEoDRIZChFyYW5kb21pemVfY29udGVudBgEIAEoCCIpChVTdHJlYW1pbmdUZXN0UmVzcG9uc2USEAoIcmVzcG9uc2UYASABKAkiTwoWR2V0Q2FzY2FkZU51eGVzUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAEiUQoXR2V0Q2FzY2FkZU51eGVzUmVzcG9uc2USNgoFbnV4ZXMYASADKAsyJy5leGEuY29kZWl1bV9jb21tb25fcGIuQ2FzY2FkZU5VWENvbmZpZyL7AQoXR2V0VHJhbnNjcmlwdGlvblJlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEhIKCmF1ZGlvX2RhdGEYAiABKAwSDgoGcHJvbXB0GAMgASgJElEKDGxhdGVuY3lfaW5mbxgEIAMoCzI7LmV4YS5hcGlfc2VydmVyX3BiLkdldFRyYW5zY3JpcHRpb25SZXF1ZXN0LkxhdGVuY3lJbmZvRW50cnkaMgoQTGF0ZW5jeUluZm9FbnRyeRILCgNrZXkYASABKAkSDQoFdmFsdWUYAiABKAQ6AjgBIjQKGEdldFRyYW5zY3JpcHRpb25SZXNwb25zZRIYChB0cmFuc2NyaWJlZF90ZXh0GAIgASgJIq8BChxHZXRWaWRlb1N1bW1hcml6YXRpb25SZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARITCgt2aWRlb19ieXRlcxgCIAEoDBIRCgltaW1lX3R5cGUYAyABKAkSMAoKY2hhdF9tb2RlbBgEIAEoDjIcLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Nb2RlbCIwCh1HZXRWaWRlb1N1bW1hcml6YXRpb25SZXNwb25zZRIPCgdzdW1tYXJ5GAEgASgJIsgDChlHZXRJbWFnZUdlbmVyYXRpb25SZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARIOCgZwcm9tcHQYAiABKAkSKwoFbW9kZWwYBCABKA4yHC5leGEuY29kZWl1bV9jb21tb25fcGIuTW9kZWwSUwoMbGF0ZW5jeV9pbmZvGAUgAygLMj0uZXhhLmFwaV9zZXJ2ZXJfcGIuR2V0SW1hZ2VHZW5lcmF0aW9uUmVxdWVzdC5MYXRlbmN5SW5mb0VudHJ5EjoKDGlucHV0X2ltYWdlcxgDIAMoCzIgLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5JbWFnZURhdGFCAhgBEjEKC2lucHV0X21lZGlhGAYgAygLMhwuZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1lZGlhEhUKDXRyYWplY3RvcnlfaWQYByABKAkSEgoKc3RlcF9pbmRleBgIIAEoBRIUCgxhc3BlY3RfcmF0aW8YCSABKAkaMgoQTGF0ZW5jeUluZm9FbnRyeRILCgNrZXkYASABKAkSDQoFdmFsdWUYAiABKAQ6AjgBIpwBChpHZXRJbWFnZUdlbmVyYXRpb25SZXNwb25zZRIzCgVpbWFnZRgBIAEoCzIgLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5JbWFnZURhdGFCAhgBEhIKCm1vZGVsX25hbWUYAiABKAkSNQoPZ2VuZXJhdGVkX21lZGlhGAMgASgLMhwuZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1lZGlhIuUBChpSZWNvcmROZXdDb3J0ZXhQbGFuUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESEQoJY29ydGV4X2lkGAIgASgJEjoKDnJlcXVlc3Rfc291cmNlGAYgASgOMiIuZXhhLmNvcnRleF9wYi5Db3J0ZXhSZXF1ZXN0U291cmNlEhEKCXBsYW5fZ29hbBgDIAEoCRITCgtpbnB1dF9maWxlcxgEIAMoCRIZChFpbnB1dF9kaXJlY3RvcmllcxgFIAMoCSIdChtSZWNvcmROZXdDb3J0ZXhQbGFuUmVzcG9uc2Ui6gEKGFJlY29yZENvcnRleEVycm9yUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESEQoJY29ydGV4X2lkGAIgASgJEg0KBWVycm9yGAMgASgJEhQKDGVycm9yX2RldGFpbBgEIAEoCRI8CghjYXRlZ29yeRgFIAEoDjIqLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Db3J0ZXhFcnJvckNhdGVnb3J5EhMKC2NhdGVnb3J5X2lkGAYgASgJEgwKBHRlc3QYByABKAkiGwoZUmVjb3JkQ29ydGV4RXJyb3JSZXNwb25zZSLiAgodUmVjb3JkQ29ydGV4Q29kaW5nUGxhblJlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEhYKDmNvZGluZ19wbGFuX2lkGAIgASgJEhEKCWNvcnRleF9pZBgDIAEoCRIYChBjb2RpbmdfcGxhbl9nb2FsGAQgASgJEjsKDG1vZGVsX2NvbmZpZxgFIAEoCzIlLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5DaGF0Tm9kZUNvbmZpZxIVCg1zeXN0ZW1fcHJvbXB0GAYgASgJEjcKD21lc3NhZ2VfcHJvbXB0cxgHIAMoCzIeLmV4YS5jaGF0X3BiLkNoYXRNZXNzYWdlUHJvbXB0EhkKEW51bV9vdXRwdXRfdG9rZW5zGAogAygEEh0KFXJlc3BvbnNlX2xhdGVuY2llc19tcxgLIAMoBCIgCh5SZWNvcmRDb3J0ZXhDb2RpbmdQbGFuUmVzcG9uc2UixQIKHVJlY29yZENvcnRleENvZGluZ1N0ZXBSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARIWCg5jb2Rpbmdfc3RlcF9pZBgCIAEoCRIWCg5jb2RpbmdfcGxhbl9pZBgDIAEoCRISCgpzdGVwX2luZGV4GAQgASgNEhMKC2FjdGlvbl90eXBlGAUgASgJEhMKC2luc3RydWN0aW9uGAYgASgJEg4KBnNvdXJjZRgHIAEoCRIOCgZ0YXJnZXQYCCABKAkSGAoQYWN0aW9uX3NwZWNfanNvbhgJIAEoCRIZChFzdGVwX291dGxpbmVfanNvbhgKIAEoCRIUCgxzdGVwX3ZlcnNpb24YCyABKA0SFAoMcGxhbl92ZXJzaW9uGAwgASgNIiAKHlJlY29yZENvcnRleENvZGluZ1N0ZXBSZXNwb25zZSLAAQolUmVjb3JkQ29ydGV4Q29kaW5nU3RlcEZlZWRiYWNrUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESFgoOY29kaW5nX3N0ZXBfaWQYAiABKAkSMQoIZmVlZGJhY2sYAyABKA4yHy5leGEuYXBpX3NlcnZlcl9wYi5GZWVkYmFja1R5cGUSFQoNY29tcGxldGlvbl9pZBgEIAEoCSIoCiZSZWNvcmRDb3J0ZXhDb2RpbmdTdGVwRmVlZGJhY2tSZXNwb25zZSKJAQobUmVjb3JkQ29ydGV4RmVlZGJhY2tSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARIRCgljb3J0ZXhfaWQYAiABKAkSEAoIZmVlZGJhY2sYAyABKAkSDgoGcmF0aW5nGAQgASgFIh4KHFJlY29yZENvcnRleEZlZWRiYWNrUmVzcG9uc2UikgIKFVJlY29yZERlYm91bmNlUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESPgoPcHJvdmlkZXJfc291cmNlGAIgASgOMiUuZXhhLmNvZGVpdW1fY29tbW9uX3BiLlByb3ZpZGVyU291cmNlEjEKCGxhbmd1YWdlGAMgASgOMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLkxhbmd1YWdlEhcKD2VkaXRvcl9sYW5ndWFnZRgEIAEoCRIZChFwcm9tcHRfbGF0ZW5jeV9tcxgFIAEoBBIbChNkZWJvdW5jZV9sYXRlbmN5X21zGAYgASgEIhgKFlJlY29yZERlYm91bmNlUmVzcG9uc2UiugIKE09wcG9ydHVuaXR5TWV0YWRhdGESNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEjEKCGxhbmd1YWdlGAIgASgOMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLkxhbmd1YWdlEj4KD2NvbXBsZXRpb25fdHlwZRgDIAEoDjIlLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Db21wbGV0aW9uVHlwZRJCChFjb21wbGV0aW9uX3NvdXJjZRgEIAEoDjInLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Db21wbGV0aW9uU291cmNlEjUKCnJlcG9zaXRvcnkYBSABKAsyIS5leGEuY29kZWl1bV9jb21tb25fcGIuUmVwb3NpdG9yeSJbChpSZWNvcmRPcHBvcnR1bml0aWVzUmVxdWVzdBI9Cg1vcHBvcnR1bml0aWVzGAEgAygLMiYuZXhhLmFwaV9zZXJ2ZXJfcGIuT3Bwb3J0dW5pdHlNZXRhZGF0YSIdChtSZWNvcmRPcHBvcnR1bml0aWVzUmVzcG9uc2Ui8wEKDUJ5dGVEZWx0YUluZm8SNgoLY29kZV9zb3VyY2UYASABKA4yIS5leGEuY29kZWl1bV9jb21tb25fcGIuQ29kZVNvdXJjZRIRCgludW1fYnl0ZXMYAiABKAUSPgoPY29tcGxldGlvbl90eXBlGAMgASgOMiUuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkNvbXBsZXRpb25UeXBlEj4KD3Byb3ZpZGVyX3NvdXJjZRgEIAEoDjIlLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Qcm92aWRlclNvdXJjZRIXCg9nZW5lcmF0b3JfbW9kZWwYBSABKAkitAEKEUNvZGVUcmFja2VyVXBkYXRlEjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARIxCghsYW5ndWFnZRgCIAEoDjIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5MYW5ndWFnZRI1CgtieXRlX2RlbHRhcxgDIAMoCzIgLmV4YS5hcGlfc2VydmVyX3BiLkJ5dGVEZWx0YUluZm8iWAofUmVjb3JkQ29kZVRyYWNrZXJVcGRhdGVzUmVxdWVzdBI1Cgd1cGRhdGVzGAEgAygLMiQuZXhhLmFwaV9zZXJ2ZXJfcGIuQ29kZVRyYWNrZXJVcGRhdGUiIgogUmVjb3JkQ29kZVRyYWNrZXJVcGRhdGVzUmVzcG9uc2UiWwoeUmVjb3JkQ29tcGxldGlvbkV4YW1wbGVSZXF1ZXN0EjkKB2V4YW1wbGUYASABKAsyKC5leGEuY29kZWl1bV9jb21tb25fcGIuQ29tcGxldGlvbkV4YW1wbGUiIQofUmVjb3JkQ29tcGxldGlvbkV4YW1wbGVSZXNwb25zZSJaChRDY2lXaXRoU3VicmFuZ2VCYXRjaBJCChJjY2lfd2l0aF9zdWJyYW5nZXMYASADKAsyJi5leGEuY29kZWl1bV9jb21tb25fcGIuQ2NpV2l0aFN1YnJhbmdlInoKEUVhcmx5UmV0dXJuQ29uZmlnEh0KFW1pbl9jb21wbGV0ZV9mcmFjdGlvbhgBIAEoARIeChZtaW5fYWRkaXRpb25hbF93YWl0X21zGAIgASgFEiYKHm1pbl9hZGRpdGlvbmFsX3dhaXRfbXVsdGlwbGllchgDIAEoAiKUAgoQR2V0TVF1ZXJ5UmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESKwoFbW9kZWwYAiABKA4yHC5leGEuY29kZWl1bV9jb21tb25fcGIuTW9kZWwSDQoFcXVlcnkYAyABKAkSSgoZY2NpX3dpdGhfc3VicmFuZ2VfYmF0Y2hlcxgEIAMoCzInLmV4YS5hcGlfc2VydmVyX3BiLkNjaVdpdGhTdWJyYW5nZUJhdGNoEkEKE2Vhcmx5X3JldHVybl9jb25maWcYBSABKAsyJC5leGEuYXBpX3NlcnZlcl9wYi5FYXJseVJldHVybkNvbmZpZyJlCg9TY29yZVdpdGhTdGF0dXMSNAoGc3RhdHVzGAEgASgOMiQuZXhhLmFwaV9zZXJ2ZXJfcGIuTVF1ZXJ5U2NvcmVTdGF0dXMSDQoFc2NvcmUYAiABKAISDQoFZXJyb3IYAyABKAkiQAoKU2NvcmVCYXRjaBIyCgZzY29yZXMYASADKAsyIi5leGEuYXBpX3NlcnZlcl9wYi5TY29yZVdpdGhTdGF0dXMieAoRR2V0TVF1ZXJ5UmVzcG9uc2USNAoNc2NvcmVfYmF0Y2hlcxgBIAMoCzIdLmV4YS5hcGlfc2VydmVyX3BiLlNjb3JlQmF0Y2gSEwoLc2NvcmVyX25hbWUYAiABKAkSGAoQdG9rZW5zX3Byb2Nlc3NlZBgDIAEoDSLoAwoqR2V0U3RyZWFtaW5nRXh0ZXJuYWxDaGF0Q29tcGxldGlvbnNSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARI8ChRjaGF0X21lc3NhZ2VfcHJvbXB0cxgCIAMoCzIeLmV4YS5jaGF0X3BiLkNoYXRNZXNzYWdlUHJvbXB0EhUKDXN5c3RlbV9wcm9tcHQYAyABKAkSRgoTY29tcGxldGlvbnNfcmVxdWVzdBgEIAEoCzIpLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Db21wbGV0aW9uc1JlcXVlc3QSPgoPcHJvdmlkZXJfc291cmNlGAUgASgOMiUuZXhhLmNvZGVpdW1fY29tbW9uX3BiLlByb3ZpZGVyU291cmNlEi4KCG1vZGVsX2lkGAYgASgOMhwuZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1vZGVsEkIKEWV4cGVyaW1lbnRfY29uZmlnGAggASgLMicuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkV4cGVyaW1lbnRDb25maWcSEQoJcHJvbXB0X2lkGAkgASgJSgQIBxAIUhlza2lwX2NvbXBsZXRpb25fdGVsZW1ldHJ5InwKK0dldFN0cmVhbWluZ0V4dGVybmFsQ2hhdENvbXBsZXRpb25zUmVzcG9uc2USPAoJZGVsdGFfbWFwGAEgASgLMikuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkNvbXBsZXRpb25EZWx0YU1hcBIPCgdsYXRlbmN5GAIgASgBItwBChRHZXRFbWJlZGRpbmdzUmVxdWVzdBI5CgdyZXF1ZXN0GAEgASgLMiguZXhhLmNvZGVpdW1fY29tbW9uX3BiLkVtYmVkZGluZ3NSZXF1ZXN0Ej0KDHJldHJ5X3BvbGljeRgDIAEoDjInLmV4YS5hcGlfc2VydmVyX3BiLkVtYmVkZGluZ1JldHJ5UG9saWN5EjUKD2VtYmVkZGluZ19tb2RlbBgEIAEoDjIcLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Nb2RlbEoECAIQA1INaGlnaF9wcmlvcml0eSJkChVHZXRFbWJlZGRpbmdzUmVzcG9uc2USOgoIcmVzcG9uc2UYASABKAsyKC5leGEuY29kZWl1bV9jb21tb25fcGIuRW1iZWRkaW5nUmVzcG9uc2USDwoHbGF0ZW5jeRgCIAEoASL/AQolQmF0Y2hSZWNvcmRVc2VyTGFzdFVwZGF0ZVRpbWVzUmVxdWVzdBJxChZ1c2VyX2xhc3RfdXBkYXRlX3RpbWVzGAEgAygLMlEuZXhhLmFwaV9zZXJ2ZXJfcGIuQmF0Y2hSZWNvcmRVc2VyTGFzdFVwZGF0ZVRpbWVzUmVxdWVzdC5Vc2VyTGFzdFVwZGF0ZVRpbWVzRW50cnkaYwoYVXNlckxhc3RVcGRhdGVUaW1lc0VudHJ5EgsKA2tleRgBIAEoCRI2CgV2YWx1ZRgCIAEoCzInLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5MYXN0VXBkYXRlUmVjb3JkOgI4ASIoCiZCYXRjaFJlY29yZFVzZXJMYXN0VXBkYXRlVGltZXNSZXNwb25zZSLIAgoeUmVjb3JkQ2hhdFJlcXVlc3RSZWNvcmRSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARI+CgxjaGF0X3JlcXVlc3QYAiABKAsyKC5leGEuYXBpX3NlcnZlcl9wYi5HZXRDaGF0TWVzc2FnZVJlcXVlc3QSGQoRZGlzYWJsZV90ZWxlbWV0cnkYAyABKAgSEgoKZGVwbG95bWVudBgEIAEoCRISCgpzdGFydF90aW1lGAUgASgJEhAKCGVuZF90aW1lGAYgASgJEjYKC3VzZXJfc3RhdHVzGAcgASgLMiEuZXhhLmNvZGVpdW1fY29tbW9uX3BiLlVzZXJTdGF0dXMSDQoFZXJyb3IYCCABKAkSEwoLcmVxdWVzdF91aWQYCSABKAkibwokQmF0Y2hSZWNvcmRDaGF0UmVxdWVzdFJlY29yZHNSZXF1ZXN0EkcKDGNoYXRfcmVjb3JkcxgBIAMoCzIxLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZENoYXRSZXF1ZXN0UmVjb3JkUmVxdWVzdCInCiVCYXRjaFJlY29yZENoYXRSZXF1ZXN0UmVjb3Jkc1Jlc3BvbnNlIkUKHEdldENvbXBsZXRpb25FeGFtcGxlc1JlcXVlc3QSFAoMbWF4X2V4YW1wbGVzGAEgASgNEg8KB2FwaV9rZXkYAiABKAkiZwodR2V0Q29tcGxldGlvbkV4YW1wbGVzUmVzcG9uc2USRgoIZXhhbXBsZXMYASADKAsyNC5leGEuY29kZWl1bV9jb21tb25fcGIuQ29tcGxldGlvbkV4YW1wbGVXaXRoTWV0YWRhdGEiugQKFlByb3ZpZGVGZWVkYmFja1JlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEhEKCXByb21wdF9pZBgCIAEoCRIVCg1jb21wbGV0aW9uX2lkGAMgASgJEjcKBnNvdXJjZRgEIAEoDjInLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Db21wbGV0aW9uU291cmNlEjEKCGZlZWRiYWNrGAUgASgOMh8uZXhhLmFwaV9zZXJ2ZXJfcGIuRmVlZGJhY2tUeXBlEjgKCmV4dHJhX2luZm8YDCABKA4yJC5leGEuYXBpX3NlcnZlcl9wYi5GZWVkYmFja0V4dHJhSW5mbxISCgpsYXRlbmN5X21zGAYgASgEEhoKEm5ldHdvcmtfbGF0ZW5jeV9tcxgIIAEoBBIbChNkZWJvdW5jZV9sYXRlbmN5X21zGAkgASgEEhkKEWNsaWVudF9sYXRlbmN5X21zGAogASgEEhkKEXRpbWVzdGFtcF91bml4X21zGAcgASgDEhkKEWZlZWRiYWNrX2RlbGF5X21zGAsgASgDEj4KD3Byb3ZpZGVyX3NvdXJjZRgNIAEoDjIlLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Qcm92aWRlclNvdXJjZRIZChF2aWV3X2NvbHVtbnNfb3BlbhgOIAEoBBIgChhoYXNfYWN0aXZlX3ZpbV9leHRlbnNpb24YDyABKAgiGQoXUHJvdmlkZUZlZWRiYWNrUmVzcG9uc2UiigEKGFVwbG9hZEVycm9yVHJhY2VzUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESNwoMZXJyb3JfdHJhY2VzGAIgAygLMiEuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkVycm9yVHJhY2UiGwoZVXBsb2FkRXJyb3JUcmFjZXNSZXNwb25zZSLoAgobUmVjb3JkQXN5bmNUZWxlbWV0cnlSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARI3CgxlcnJvcl90cmFjZXMYAiADKAsyIS5leGEuY29kZWl1bV9jb21tb25fcGIuRXJyb3JUcmFjZRJHChR3b3Jrc3BhY2VfaW5kZXhfZGF0YRgDIAMoCzIpLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Xb3Jrc3BhY2VJbmRleERhdGESPgoPd29ya3NwYWNlX3N0YXRzGAQgAygLMiUuZXhhLmNvZGVpdW1fY29tbW9uX3BiLldvcmtzcGFjZVN0YXRzEhQKDG1lbW9yeV9zdGF0cxgFIAEoDBI6Cg1pbmRleGVyX3N0YXRzGAYgASgLMiMuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkluZGV4ZXJTdGF0cyIeChxSZWNvcmRBc3luY1RlbGVtZXRyeVJlc3BvbnNlIp4JChVHZXRDaGF0TWVzc2FnZVJlcXVlc3QSMQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGESDgoGcHJvbXB0GAIgASgJEjwKFGNoYXRfbWVzc2FnZV9wcm9tcHRzGAMgAygLMh4uZXhhLmNoYXRfcGIuQ2hhdE1lc3NhZ2VQcm9tcHQSHwoXdXNlX2ludGVybmFsX2NoYXRfbW9kZWwYBSABKAgSOQoTaW50ZXJuYWxfY2hhdF9tb2RlbBgGIAEoDjIcLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Nb2RlbBJEChpjdXN0b21fbW9kZWxfaW5mb19vdmVycmlkZRgUIAEoCzIgLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Nb2RlbEluZm8SPwoMcmVxdWVzdF90eXBlGAcgASgOMikuZXhhLmFwaV9zZXJ2ZXJfcGIuQ2hhdE1lc3NhZ2VSZXF1ZXN0VHlwZRJFCg1jb25maWd1cmF0aW9uGAggASgLMi4uZXhhLmNvZGVpdW1fY29tbW9uX3BiLkNvbXBsZXRpb25Db25maWd1cmF0aW9uEkIKEWV4cGVyaW1lbnRfY29uZmlnGAkgASgLMicuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkV4cGVyaW1lbnRDb25maWcSLgoFdG9vbHMYCiADKAsyHy5leGEuY2hhdF9wYi5DaGF0VG9vbERlZmluaXRpb24SMAoLdG9vbF9jaG9pY2UYDCABKAsyGy5leGEuY2hhdF9wYi5DaGF0VG9vbENob2ljZRJEChtzeXN0ZW1fcHJvbXB0X2NhY2hlX29wdGlvbnMYDSABKAsyHy5leGEuY2hhdF9wYi5Qcm9tcHRDYWNoZU9wdGlvbnMSFwoPY2hhdF9tb2RlbF9uYW1lGA4gASgJEkYKFHRyYWplY3RvcnlfcmVmZXJlbmNlGA8gASgLMiguZXhhLmNvcnRleF9wYi5Db3J0ZXhUcmFqZWN0b3J5UmVmZXJlbmNlEhEKCXByb21wdF9pZBgRIAEoCRI+Cg9wcm92aWRlcl9zb3VyY2UYEiABKA4yJS5leGEuY29kZWl1bV9jb21tb25fcGIuUHJvdmlkZXJTb3VyY2USMQoIbGFuZ3VhZ2UYEyABKA4yHy5leGEuY29kZWl1bV9jb21tb25fcGIuTGFuZ3VhZ2USGQoRZW5hYmxlX2FpX2NyZWRpdHMYFSABKAgSFwoPY29udmVyc2F0aW9uX2lkGBYgASgJElUKD2N1c3RvbV9tZXRhZGF0YRgXIAMoCzI8LmV4YS5hcGlfc2VydmVyX3BiLkdldENoYXRNZXNzYWdlUmVxdWVzdC5DdXN0b21NZXRhZGF0YUVudHJ5GjUKE0N1c3RvbU1ldGFkYXRhRW50cnkSCwoDa2V5GAEgASgJEg0KBXZhbHVlGAIgASgJOgI4AUoECAQQBUoECAsQDEoECBAQEVIKbW9kZWxfbmFtZVIbZGlzYWJsZV9wYXJhbGxlbF90b29sX2NhbGxzUgpjYXNjYWRlX2lkItcGChZHZXRDaGF0TWVzc2FnZVJlc3BvbnNlEhIKCm1lc3NhZ2VfaWQYASABKAkSEgoKZGVsdGFfdGV4dBgDIAEoCRIUCgxkZWx0YV90b2tlbnMYBCABKA0SNgoLc3RvcF9yZWFzb24YBSABKA4yIS5leGEuY29kZWl1bV9jb21tb25fcGIuU3RvcFJlYXNvbhI9ChBkZWx0YV90b29sX2NhbGxzGAYgAygLMiMuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkNoYXRUb29sQ2FsbBI1CgV1c2FnZRgHIAEoCzImLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Nb2RlbFVzYWdlU3RhdHMSHAoUZGVsdGFfcmF3X2dlbmVyYXRpb24YEiABKAkSFgoOZGVsdGFfdGhpbmtpbmcYCSABKAkSGgoSZGVsdGFfcmF3X3RoaW5raW5nGBkgASgJEhcKD2RlbHRhX3NpZ25hdHVyZRgKIAEoDBIZChF0aGlua2luZ19yZWRhY3RlZBgLIAEoCBIPCgdsYXRlbmN5GAwgASgBEkIKEWNpdGF0aW9uX21ldGFkYXRhGBEgASgLMicuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkNpdGF0aW9uTWV0YWRhdGESFAoMc2hlcmxvZ19saW5rGBMgASgJEhAKCHRyYWNlX2lkGBQgASgJEhQKDHN0b3BfbWVzc2FnZRgVIAEoCRJIChBjb25zdW1lZF9jcmVkaXRzGBYgAygLMi4uZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5DcmVkaXRzEhYKDnJlc3BvbnNlX21vZGVsGBcgASgJEiQKHHByb3ZpZGVyX2Fzc2lnbmVkX21lc3NhZ2VfaWQYGCABKAkSQAoXZGVsdGFfY3VzdG9tX2V4dGVuc2lvbnMYGiABKAsyHy5leGEuY29ydGV4X3BiLkN1c3RvbUV4dGVuc2lvbnNKBAgCEANKBAgIEAlKBAgNEA5KBAgOEA9KBAgPEBBKBAgQEBFSCXRpbWVzdGFtcFIGcmVkYWN0UhJjb21wbGV0aW9uX3Byb2ZpbGVSC2NyZWRpdF9jb3N0UglvdXRwdXRfaWRSC3RoaW5raW5nX2lkIvgDCilHZXRTdHJlYW1pbmdNb2RlbEFQSVRleHRDb21wbGV0aW9uUmVxdWVzdBIxCghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YRIrCgVtb2RlbBgCIAEoDjIcLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Nb2RlbBIVCg1zeXN0ZW1fcHJvbXB0GAMgASgJEkQKG3N5c3RlbV9wcm9tcHRfY2FjaGVfb3B0aW9ucxgHIAEoCzIfLmV4YS5jaGF0X3BiLlByb21wdENhY2hlT3B0aW9ucxI8ChRjaGF0X21lc3NhZ2VfcHJvbXB0cxgEIAMoCzIeLmV4YS5jaGF0X3BiLkNoYXRNZXNzYWdlUHJvbXB0ElAKGGNvbXBsZXRpb25fY29uZmlndXJhdGlvbhgFIAEoCzIuLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Db21wbGV0aW9uQ29uZmlndXJhdGlvbhI/CgxyZXF1ZXN0X3R5cGUYBiABKA4yKS5leGEuYXBpX3NlcnZlcl9wYi5DaGF0TWVzc2FnZVJlcXVlc3RUeXBlEj0KE292ZXJyaWRlX21vZGVsX2luZm8YCCABKAsyIC5leGEuY29kZWl1bV9jb21tb25fcGIuTW9kZWxJbmZvImoKKkdldFN0cmVhbWluZ01vZGVsQVBJVGV4dENvbXBsZXRpb25SZXNwb25zZRI8CglkZWx0YV9tYXAYASABKAsyKS5leGEuY29kZWl1bV9jb21tb25fcGIuQ29tcGxldGlvbkRlbHRhTWFwIqcFChFSZWNvcmRDaGF0UmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESEgoKbGF0ZW5jeV9tcxgCIAEoBBIuCgxjaGF0X21lc3NhZ2UYAyABKAsyGC5leGEuY2hhdF9wYi5DaGF0TWVzc2FnZRI8ChRjaGF0X21lc3NhZ2VfcHJvbXB0cxgEIAMoCzIeLmV4YS5jaGF0X3BiLkNoYXRNZXNzYWdlUHJvbXB0EhUKDXN5c3RlbV9wcm9tcHQYBSABKAkSSwoWY29udGV4dF9pbmNsdXNpb25fdHlwZRgGIAEoDjIrLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Db250ZXh0SW5jbHVzaW9uVHlwZRIgChhleHBlcmltZW50X2ZlYXR1cmVzX2pzb24YByABKAkSHwoXZXhwZXJpbWVudF92YXJpYW50X2pzb24YCSABKAkSLgoIbW9kZWxfaWQYCCABKA4yHC5leGEuY29kZWl1bV9jb21tb25fcGIuTW9kZWwSFAoMYWN0aXZlX3JlcG9zGAogAygJEhgKEGd1aWRlbGluZV9wcm9tcHQYCyABKAkSRgoWY2hhdF9wcm9tcHRfY29tcG9uZW50cxgNIAEoCzImLmV4YS5wcm9tcHRfcGIuVW5pZmllZFByb21wdENvbXBvbmVudHMSTQobY29ydGV4X3RyYWplY3RvcnlfcmVmZXJlbmNlGA4gASgLMiguZXhhLmNvcnRleF9wYi5Db3J0ZXhUcmFqZWN0b3J5UmVmZXJlbmNlEjsKDnBpbm5lZF9jb250ZXh0GA8gASgLMiMuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkNvbnRleHRTY29wZSIUChJSZWNvcmRDaGF0UmVzcG9uc2Ui1gEKGVJlY29yZENoYXRGZWVkYmFja1JlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEhIKCm1lc3NhZ2VfaWQYAiABKAkSLwoIZmVlZGJhY2sYAyABKA4yHS5leGEuY2hhdF9wYi5DaGF0RmVlZGJhY2tUeXBlEg4KBnJlYXNvbhgEIAEoCRItCgl0aW1lc3RhbXAYBSABKAsyGi5nb29nbGUucHJvdG9idWYuVGltZXN0YW1wIhwKGlJlY29yZENoYXRGZWVkYmFja1Jlc3BvbnNlIr4BCh1SZWNvcmRDaGF0UGFuZWxTZXNzaW9uUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESMwoPc3RhcnRfdGltZXN0YW1wGAIgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcBIxCg1lbmRfdGltZXN0YW1wGAMgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcCIgCh5SZWNvcmRDaGF0UGFuZWxTZXNzaW9uUmVzcG9uc2Ui4wUKG1JlY29yZENvbnRleHRSZWZyZXNoUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESQwoOcmVmcmVzaF9yZWFzb24YAiABKA4yKy5leGEuY29udGV4dF9tb2R1bGVfcGIuQ29udGV4dFJlZnJlc2hSZWFzb24SEwoLZGlkX3JlZnJlc2gYAyABKAgSJgoeY3VycmVudF9kb2N1bWVudF9hYnNvbHV0ZV9wYXRoGAQgASgJEiYKHmN1cnJlbnRfZG9jdW1lbnRfcmVsYXRpdmVfcGF0aBgFIAEoCRIiChpjdXJyZW50X2RvY3VtZW50X3dvcmtzcGFjZRgGIAEoCRIfChdjdXJyZW50X2NoYXRfbWVzc2FnZV9pZBgHIAEoCRJCChljdXJyZW50X2RvY3VtZW50X2xhbmd1YWdlGAggASgOMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLkxhbmd1YWdlEhIKCmxhdGVuY3lfbXMYCSABKAQSHwoXc3RhdGVfdXBkYXRlX2xhdGVuY3lfbXMYCiABKAQSYgoTY29kZV9jb250ZXh0X2NvdW50cxgLIAMoCzJFLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZENvbnRleHRSZWZyZXNoUmVxdWVzdC5Db2RlQ29udGV4dENvdW50c0VudHJ5Ei0KCXRpbWVzdGFtcBgMIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXASHgoWbG9jYWxfY29kZWJhc2VfcXVlcmllcxgNIAMoCRIhChljb250ZXh0X21vZHVsZV9zdGF0c19qc29uGA4gASgJEhUKDXJlZnJlc2hfZXJyb3IYDyABKAkaOAoWQ29kZUNvbnRleHRDb3VudHNFbnRyeRILCgNrZXkYASABKAkSDQoFdmFsdWUYAiABKAQ6AjgBIh4KHFJlY29yZENvbnRleHRSZWZyZXNoUmVzcG9uc2UieQoSUmVjb3JkRXZlbnRSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARIsCgZldmVudHMYAiADKAsyHC5leGEuY29kZWl1bV9jb21tb25fcGIuRXZlbnQiFQoTUmVjb3JkRXZlbnRSZXNwb25zZSLEAQoaUmVjb3JkUGlubmVkQ29udGV4dFJlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEjIKBXNjb3BlGAIgASgLMiMuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkNvbnRleHRTY29wZRI7Cg5wcmV2aW91c19zY29wZRgDIAEoCzIjLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Db250ZXh0U2NvcGUiHQobUmVjb3JkUGlubmVkQ29udGV4dFJlc3BvbnNlIsABChNSZWNvcmRTZWFyY2hSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARINCgVxdWVyeRgCIAEoCRIRCglzZWFyY2hfaWQYAyABKAkSEgoKbGF0ZW5jeV9tcxgEIAEoBBI8CgtzZWFyY2hfdHlwZRgFIAEoDjInLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5TZWFyY2hSZXN1bHRUeXBlIrQCChNSZWNvcmRNUXVlcnlSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARIWCg5yZWZyZXNoX3JlYXNvbhgCIAEoCRINCgVxdWVyeRgDIAEoCRItCgl0aW1lc3RhbXAYBCABKAsyGi5nb29nbGUucHJvdG9idWYuVGltZXN0YW1wEhUKDWl0ZW1zX3NjYW5uZWQYBSABKAMSGAoQdG9rZW5zX3Byb2Nlc3NlZBgGIAEoAxIXCg9qb2JfZHVyYXRpb25fbXMYByABKAMSEgoKcmVxdWVzdF9pZBgIIAEoCRISCgplcnJvcl9qc29uGAkgASgJEh4KFnJlbGV2YW5jZV9zY29yZXJfbW9kZWwYCiABKAkiFgoUUmVjb3JkTVF1ZXJ5UmVzcG9uc2Ui6AMKHVJlY29yZENoYXRNb2RlbE5vZGVSdW5SZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARIOCgZydW5faWQYAiABKAkSEgoKbWl4aW5fdHlwZRgDIAEoCRISCgpsYXRlbmN5X21zGAQgASgEEhUKDXN5c3RlbV9wcm9tcHQYBSABKAkSPAoUY2hhdF9tZXNzYWdlX3Byb21wdHMYBiADKAsyHi5leGEuY2hhdF9wYi5DaGF0TWVzc2FnZVByb21wdBJLChZjb250ZXh0X2luY2x1c2lvbl90eXBlGAcgASgOMisuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkNvbnRleHRJbmNsdXNpb25UeXBlEi4KCG1vZGVsX2lkGAggASgOMhwuZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1vZGVsEi0KCXRpbWVzdGFtcBgJIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXASDQoFZXJyb3IYCiABKAkSFgoObnVtX2l0ZXJhdGlvbnMYCyABKAUSGQoRY29tcGxldGlvbl90b2tlbnMYDCABKAUSFQoNcHJvbXB0X3Rva2VucxgNIAEoBSIgCh5SZWNvcmRDaGF0TW9kZWxOb2RlUnVuUmVzcG9uc2Ui+AEKF1JlY29yZENvcnRleFN0ZXBSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARIWCg5jb3J0ZXhfcGxhbl9pZBgCIAEoCRImCgpzdGVwX3Byb3RvGAMgASgLMhIuZ2VtaW5pX2NvZGVyLlN0ZXASFAoMZXhlY3V0aW9uX2lkGAQgASgJEjoKDnN0YXRlX3NuYXBzaG90GAUgASgLMiIuZXhhLmNvcnRleF9wYi5Db3J0ZXhXb3JrZmxvd1N0YXRlEhQKDGV2ZW50X3NvdXJjZRgGIAEoCSIaChhSZWNvcmRDb3J0ZXhTdGVwUmVzcG9uc2Ui2AEKJ1JlY29yZFRyYWplY3RvcnlTZWdtZW50QW5hbHl0aWNzUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESNAoSdHJhamVjdG9yeV9zZWdtZW50GAIgASgLMhguZ2VtaW5pX2NvZGVyLlRyYWplY3RvcnkSGAoQc3RhcnRfc3RlcF9pbmRleBgDIAEoDRImCh5zdGFydF9nZW5lcmF0b3JfbWV0YWRhdGFfaW5kZXgYBCABKA0iKgooUmVjb3JkVHJhamVjdG9yeVNlZ21lbnRBbmFseXRpY3NSZXNwb25zZSKLAQokUmVjb3JkRnVsbFRyYWplY3RvcnlBbmFseXRpY3NSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARIsCgp0cmFqZWN0b3J5GAIgASgLMhguZ2VtaW5pX2NvZGVyLlRyYWplY3RvcnkiJwolUmVjb3JkRnVsbFRyYWplY3RvcnlBbmFseXRpY3NSZXNwb25zZSLVAQokUmVjb3JkVHJhamVjdG9yeVNlZ21lbnRFdmVudHNSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARIVCg10cmFqZWN0b3J5X2lkGAIgASgJEhQKDGV4ZWN1dGlvbl9pZBgDIAEoCRI1CgdyZWNvcmRzGAQgAygLMiQuZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldHJpY3NSZWNvcmQSEgoKZXZlbnRfdHlwZRgFIAEoCSInCiVSZWNvcmRUcmFqZWN0b3J5U2VnbWVudEV2ZW50c1Jlc3BvbnNlIqECCiRSZWNvcmRDb3J0ZXhHZW5lcmF0b3JNZXRhZGF0YVJlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEhUKDXRyYWplY3RvcnlfaWQYAiABKAkSEgoKY2FzY2FkZV9pZBgDIAEoCRJGChJnZW5lcmF0b3JfbWV0YWRhdGEYBCABKAsyKi5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBHZW5lcmF0b3JNZXRhZGF0YRIWCg5tZXRhZGF0YV9pbmRleBgFIAEoDRIZChFsYXN0X2NvbW1vbl9pbmRleBgGIAEoBRIcChR1cGxvYWRfdG9fZnVsbF90YWJsZRgHIAEoCCInCiVSZWNvcmRDb3J0ZXhHZW5lcmF0b3JNZXRhZGF0YVJlc3BvbnNlIrIDCiRSZWNvcmRDb21taXRNZXNzYWdlR2VuZXJhdGlvblJlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEh4KFmdlbmVyYXRpb25fZHVyYXRpb25fbXMYAiABKAQSFQoNc3lzdGVtX3Byb21wdBgDIAEoCRITCgtmdWxsX3Byb21wdBgEIAEoCRIVCg1wcm9tcHRfdG9rZW5zGAUgASgFEhkKEWNvbXBsZXRpb25fdG9rZW5zGAYgASgFEhEKCXJlcG9fcm9vdBgHIAEoCRITCgticmFuY2hfbmFtZRgIIAEoCRIaChJsYXRlc3RfY29tbWl0X2hhc2gYCSABKAkSGQoRbnVtX2ZpbGVzX2NoYW5nZWQYCiABKA0SFwoPbnVtX2xpbmVzX2FkZGVkGAsgASgNEhkKEW51bV9saW5lc19kZWxldGVkGAwgASgNEh4KFmNvbW1pdF9tZXNzYWdlX3N1bW1hcnkYDSABKAkSIgoaY29tbWl0X21lc3NhZ2VfZGVzY3JpcHRpb24YDiABKAkiJwolUmVjb3JkQ29ydGV4RXhlY3V0aW9uTWV0YWRhdGFSZXNwb25zZSKPAgokUmVjb3JkQ29ydGV4RXhlY3V0aW9uTWV0YWRhdGFSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARIUCgxleGVjdXRpb25faWQYAiABKAkSEgoKY2FzY2FkZV9pZBgDIAEoCRIVCg10cmFqZWN0b3J5X2lkGAQgASgJEhcKD2V4cGVyaW1lbnRfanNvbhgFIAEoCRIgChhleHBlcmltZW50X3ZhcmlhbnRzX2pzb24YBiABKAkSNAoOY2FzY2FkZV9jb25maWcYByABKAsyHC5leGEuY29ydGV4X3BiLkNhc2NhZGVDb25maWciJwolUmVjb3JkQ29tbWl0TWVzc2FnZUdlbmVyYXRpb25SZXNwb25zZSKoAQokUmVjb3JkU3RhdGVJbml0aWFsaXphdGlvbkRhdGFSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARJJChlzdGF0ZV9pbml0aWFsaXphdGlvbl9kYXRhGAIgASgLMiYuZXhhLmNvcnRleF9wYi5TdGF0ZUluaXRpYWxpemF0aW9uRGF0YSInCiVSZWNvcmRTdGF0ZUluaXRpYWxpemF0aW9uRGF0YVJlc3BvbnNlIqkCCh5SZWNvcmRDb21taXRNZXNzYWdlU2F2ZVJlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEhEKCXJlcG9fcm9vdBgCIAEoCRITCgticmFuY2hfbmFtZRgDIAEoCRITCgtjb21taXRfaGFzaBgEIAEoCRIWCg5jb21taXRfbWVzc2FnZRgFIAEoCRI0ChBjb21taXRfdGltZXN0YW1wGAYgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcBIaChJwYXJlbnRfY29tbWl0X2hhc2gYByABKAkSEwoLYXV0aG9yX25hbWUYCCABKAkSFAoMYXV0aG9yX2VtYWlsGAkgASgJIiEKH1JlY29yZENvbW1pdE1lc3NhZ2VTYXZlUmVzcG9uc2UiFgoUUmVjb3JkU2VhcmNoUmVzcG9uc2UilgEKGlJlY29yZFNlYXJjaFJlc3VsdHNSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARJBCg5zZWFyY2hfcmVzdWx0cxgCIAMoCzIpLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5TZWFyY2hSZXN1bHRSZWNvcmQiHQobUmVjb3JkU2VhcmNoUmVzdWx0c1Jlc3BvbnNlImYKGlJlY29yZFNlYXJjaERvY09wZW5SZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARIRCglyZXN1bHRfaWQYAiABKAkiHQobUmVjb3JkU2VhcmNoRG9jT3BlblJlc3BvbnNlIqYBCh5SZWNvcmRTZWFyY2hSZXN1bHRzVmlld1JlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEhkKEWNsdXN0ZXJfc2VhcmNoX2lkGAIgASgJEhcKD2V4YWN0X3NlYXJjaF9pZBgDIAEoCRIZChFzZWFyY2hfcmVzdWx0X2lkcxgEIAMoCSIhCh9SZWNvcmRTZWFyY2hSZXN1bHRzVmlld1Jlc3BvbnNlIh8KHVN1cHBvcnRzUmVtb3RlSW5kZXhpbmdSZXF1ZXN0IkIKHlN1cHBvcnRzUmVtb3RlSW5kZXhpbmdSZXNwb25zZRIgChhzdXBwb3J0c19yZW1vdGVfaW5kZXhpbmcYASABKAgiUAoXR2V0TW9kZWxTdGF0dXNlc1JlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBIl4KGEdldE1vZGVsU3RhdHVzZXNSZXNwb25zZRJCChJtb2RlbF9zdGF0dXNfaW5mb3MYASADKAsyJi5leGEuY29kZWl1bV9jb21tb25fcGIuTW9kZWxTdGF0dXNJbmZvIhYKFEdldE1vZGVsSW5mb3NSZXF1ZXN0Ik4KFUdldE1vZGVsSW5mb3NSZXNwb25zZRI1Cgttb2RlbF9pbmZvcxgBIAMoCzIgLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Nb2RlbEluZm8ipgEKEFN1YnNjcmliZVJlcXVlc3QSGQoRZmlyZWJhc2VfaWRfdG9rZW4YASABKAkSEgoKbmV3c2xldHRlchgCIAEoCBIaChJkaXNhYmxlZF90ZWxlbWV0cnkYAyABKAgSFgoOaW5ib3VuZF9zb3VyY2UYBCABKAkSFAoMc2lnbnVwX3N0YWdlGAUgASgJEhkKEXJlZ2lzdHJhdGlvbl9jb2RlGAYgASgJIhMKEVN1YnNjcmliZVJlc3BvbnNlIjQKF0dldFN1YnNjcmlwdGlvbnNSZXF1ZXN0EhkKEWZpcmViYXNlX2lkX3Rva2VuGAEgASgJIogBChhHZXRTdWJzY3JpcHRpb25zUmVzcG9uc2USDgoGZXhpc3RzGAEgASgIEhIKCm5ld3NsZXR0ZXIYAiABKAgSGgoSZGlzYWJsZWRfdGVsZW1ldHJ5GAMgASgIEhYKDmluYm91bmRfc291cmNlGAQgASgJEhQKDHNpZ251cF9zdGFnZRgFIAEoCSIlChRWYWxpZGF0ZUVtYWlsUmVxdWVzdBINCgVlbWFpbBgBIAEoCSImChVWYWxpZGF0ZUVtYWlsUmVzcG9uc2USDQoFdmFsaWQYASABKAgiPAofVmFsaWRhdGVSZWdpc3RyYXRpb25Db2RlUmVxdWVzdBIZChFyZWdpc3RyYXRpb25fY29kZRgBIAEoCSIxCiBWYWxpZGF0ZVJlZ2lzdHJhdGlvbkNvZGVSZXNwb25zZRINCgV2YWxpZBgBIAEoCCI6ChNKb2luV2FpdGxpc3RSZXF1ZXN0EhQKDGZlYXR1cmVfbmFtZRgBIAEoCRINCgVlbWFpbBgCIAEoCSImChRKb2luV2FpdGxpc3RSZXNwb25zZRIOCgZyZXN1bHQYASABKAkiswEKEkNvbnRhY3RGb3JtUmVxdWVzdBIMCgRuYW1lGAEgASgJEg0KBWVtYWlsGAIgASgJEhQKDG9yZ2FuaXphdGlvbhgDIAEoCRIRCglqb2JfdGl0bGUYBCABKAkSFAoMcGhvbmVfbnVtYmVyGAUgASgJEg8KB2RldGFpbHMYBiABKAkSIQoZaG93X2RpZF95b3VfaGVhcl9hYm91dF91cxgHIAEoCRINCgVzZWF0cxgIIAEoCSIVChNDb250YWN0Rm9ybVJlc3BvbnNlIicKFlN1YnNjcmliZVRvQmxvZ1JlcXVlc3QSDQoFZW1haWwYASABKAkiGQoXU3Vic2NyaWJlVG9CbG9nUmVzcG9uc2UiLQocVW5zdWJzY3JpYmVGcm9tRW1haWxzUmVxdWVzdBINCgVlbWFpbBgBIAEoCSIfCh1VbnN1YnNjcmliZUZyb21FbWFpbHNSZXNwb25zZSJOChhTZW5kUmVmZXJyYWxFbWFpbFJlcXVlc3QSEgoKYXV0aF90b2tlbhgBIAEoCRINCgVlbWFpbBgCIAEoCRIPCgdkZXRhaWxzGAMgASgJIhsKGVNlbmRSZWZlcnJhbEVtYWlsUmVzcG9uc2UiJwoLUGluZ1JlcXVlc3QSGAoQd29ya19kdXJhdGlvbl9tcxgBIAEoBCIiCgxQaW5nUmVzcG9uc2USEgoKbGF0ZW5jeV9tcxgBIAEoBCIPCg1XaG9BbUlSZXF1ZXN0Ih4KDEhlYWRlclZhbHVlcxIOCgZ2YWx1ZXMYASADKAkisAEKDldob0FtSVJlc3BvbnNlEgwKBGxkYXAYASABKAkSPwoHaGVhZGVycxgCIAMoCzIuLmV4YS5hcGlfc2VydmVyX3BiLldob0FtSVJlc3BvbnNlLkhlYWRlcnNFbnRyeRpPCgxIZWFkZXJzRW50cnkSCwoDa2V5GAEgASgJEi4KBXZhbHVlGAIgASgLMh8uZXhhLmFwaV9zZXJ2ZXJfcGIuSGVhZGVyVmFsdWVzOgI4ASIgCh5HZXRVbmxlYXNoQ29udGV4dEZpZWxkc1JlcXVlc3QibAofR2V0VW5sZWFzaENvbnRleHRGaWVsZHNSZXNwb25zZRISCgpsb2FkX3Njb3JlGAEgASgDEg8KB2NvdW50cnkYAiABKAkSEQoJY29udGluZW50GAMgASgJEhEKCXRpbWVfem9uZRgEIAEoCSIaChhHZXRFeHRlbnNpb25TdGF0c1JlcXVlc3QiZQoZR2V0RXh0ZW5zaW9uU3RhdHNSZXNwb25zZRIZChF2c19jb2RlX2Rvd25sb2FkcxgBIAEoAxIaChJqZXRicmFpbl9kb3dubG9hZHMYAiABKAMSEQoJdmltX3N0YXJzGAMgASgDImkKH1JlZ2lzdGVySHlicmlkRGVwbG95bWVudFJlcXVlc3QSDwoHdmVyc2lvbhgBIAEoCRIPCgd0ZWFtX2lkGAIgASgJEhAKCGJhc2VfdXJsGAMgASgJEhIKCmF1dGhfdG9rZW4YBCABKAkiIgogUmVnaXN0ZXJIeWJyaWREZXBsb3ltZW50UmVzcG9uc2UiawolQ3JlYXRlSHlicmlkRGVwbG95bWVudEludGVybmFsUmVxdWVzdBIPCgd2ZXJzaW9uGAEgASgJEg8KB3RlYW1faWQYAiABKAkSEAoIYmFzZV91cmwYAyABKAkSDgoGc2VjcmV0GAQgASgJIigKJkNyZWF0ZUh5YnJpZERlcGxveW1lbnRJbnRlcm5hbFJlc3BvbnNlIkgKJVJlbW92ZUh5YnJpZERlcGxveW1lbnRJbnRlcm5hbFJlcXVlc3QSDwoHdGVhbV9pZBgBIAEoCRIOCgZzZWNyZXQYAiABKAkiKAomUmVtb3ZlSHlicmlkRGVwbG95bWVudEludGVybmFsUmVzcG9uc2UiNQojR2V0SHlicmlkRGVwbG95bWVudHNJbnRlcm5hbFJlcXVlc3QSDgoGc2VjcmV0GAEgASgJIl0KEEh5YnJpZERlcGxveW1lbnQSDwoHdGVhbV9pZBgBIAEoCRIVCg1zaGFyZWRfc2VjcmV0GAIgASgJEhAKCGJhc2VfdXJsGAMgASgJEg8KB3ZlcnNpb24YBCABKAkiYAokR2V0SHlicmlkRGVwbG95bWVudHNJbnRlcm5hbFJlc3BvbnNlEjgKC2RlcGxveW1lbnRzGAEgAygLMiMuZXhhLmFwaV9zZXJ2ZXJfcGIuSHlicmlkRGVwbG95bWVudCJJCiJDaGVja0h5YnJpZERlcGxveW1lbnRTdGF0dXNSZXF1ZXN0EhIKCmF1dGhfdG9rZW4YASABKAkSDwoHdGVhbV9pZBgCIAEoCSJvCiNDaGVja0h5YnJpZERlcGxveW1lbnRTdGF0dXNSZXNwb25zZRI5CgZzdGF0dXMYASABKA4yKS5leGEuYXBpX3NlcnZlcl9wYi5IeWJyaWREZXBsb3ltZW50U3RhdHVzEg0KBWVycm9yGAIgASgJIqoCChtMb2dDb21wbGV0aW9uc0h5YnJpZFJlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBElcKHWNvbXBsZXRpb25zX3dpdGhfbGF0ZW5jeV9pbmZvGAIgAygLMjAuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkNvbXBsZXRpb25XaXRoTGF0ZW5jeUluZm8SPgoPcHJvdmlkZXJfc291cmNlGAMgASgOMiUuZXhhLmNvZGVpdW1fY29tbW9uX3BiLlByb3ZpZGVyU291cmNlEhEKCXJlcG9fbmFtZRgEIAEoCRIVCg1yZWxhdGl2ZV9wYXRoGAUgASgJEhEKCW1vZGVsX3RhZxgGIAEoCSIeChxMb2dDb21wbGV0aW9uc0h5YnJpZFJlc3BvbnNlIpsBChhMb2dGZWVkYmFja0h5YnJpZFJlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEhUKDWNvbXBsZXRpb25faWQYAiABKAkSMQoIZmVlZGJhY2sYAyABKA4yHy5leGEuYXBpX3NlcnZlcl9wYi5GZWVkYmFja1R5cGUiGwoZTG9nRmVlZGJhY2tIeWJyaWRSZXNwb25zZSL0AQoUTG9nQ2hhdEh5YnJpZFJlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEjAKCG1lc3NhZ2VzGAIgAygLMh4uZXhhLmNoYXRfcGIuQ2hhdE1lc3NhZ2VQcm9tcHQSFwoPY29udmVyc2F0aW9uX2lkGAMgASgJEhQKDGFjdGl2ZV9yZXBvcxgEIAMoCRIuCgxjaGF0X21lc3NhZ2UYBSABKAsyGC5leGEuY2hhdF9wYi5DaGF0TWVzc2FnZRIUCgxtZXNzYWdlX3RleHQYBiABKAkiFwoVTG9nQ2hhdEh5YnJpZFJlc3BvbnNlIkkKEEdldFN0YXR1c1JlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBIkIKEUdldFN0YXR1c1Jlc3BvbnNlEi0KBnN0YXR1cxgBIAEoCzIdLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5TdGF0dXMidgodR2V0Q2FzY2FkZU1vZGVsQ29uZmlnc1JlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEhMKBmZpbHRlchgCIAEoCEgAiAEBQgkKB19maWx0ZXIirQIKHkdldENhc2NhZGVNb2RlbENvbmZpZ3NSZXNwb25zZRJGChRjbGllbnRfbW9kZWxfY29uZmlncxgBIAMoCzIoLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5DbGllbnRNb2RlbENvbmZpZxJCChJjbGllbnRfbW9kZWxfc29ydHMYAiADKAsyJi5leGEuY29kZWl1bV9jb21tb25fcGIuQ2xpZW50TW9kZWxTb3J0El0KHWRlZmF1bHRfb3ZlcnJpZGVfbW9kZWxfY29uZmlnGAMgASgLMjEuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkRlZmF1bHRPdmVycmlkZU1vZGVsQ29uZmlnSACIAQFCIAoeX2RlZmF1bHRfb3ZlcnJpZGVfbW9kZWxfY29uZmlnIlYKHUdldENvbW1hbmRNb2RlbENvbmZpZ3NSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYASJoCh5HZXRDb21tYW5kTW9kZWxDb25maWdzUmVzcG9uc2USRgoUY2xpZW50X21vZGVsX2NvbmZpZ3MYASADKAsyKC5leGEuY29kZWl1bV9jb21tb25fcGIuQ2xpZW50TW9kZWxDb25maWciVQocR2V0TWNwU2VydmVyVGVtcGxhdGVzUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAEiXAodR2V0TWNwU2VydmVyVGVtcGxhdGVzUmVzcG9uc2USOwoJdGVtcGxhdGVzGAEgAygLMiguZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1jcFNlcnZlclRlbXBsYXRlIooBCg5RdWVyeVBhcmFtZXRlchJFCgpwYXJhbWV0ZXJzGAEgAygLMjEuZXhhLmFwaV9zZXJ2ZXJfcGIuUXVlcnlQYXJhbWV0ZXIuUGFyYW1ldGVyc0VudHJ5GjEKD1BhcmFtZXRlcnNFbnRyeRILCgNrZXkYASABKAkSDQoFdmFsdWUYAiABKAk6AjgBIngKC1F1ZXJ5UmVzdWx0EjoKBnJlY29yZBgBIAMoCzIqLmV4YS5hcGlfc2VydmVyX3BiLlF1ZXJ5UmVzdWx0LlJlY29yZEVudHJ5Gi0KC1JlY29yZEVudHJ5EgsKA2tleRgBIAEoCRINCgV2YWx1ZRgCIAEoCToCOAEiogEKF1J1bkNvZGVBbGlnbm1lbnRSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARIUCgxmaWxlX2NvbnRlbnQYAiABKAkSDgoGb2Zmc2V0GAMgASgFEioKBXJ1bGVzGAQgAygLMhsuZXhhLmNvZGVpdW1fY29tbW9uX3BiLlJ1bGUiVAoYUnVuQ29kZUFsaWdubWVudFJlc3BvbnNlEjgKCnZpb2xhdGlvbnMYASADKAsyJC5leGEuY29kZWl1bV9jb21tb25fcGIuUnVsZVZpb2xhdGlvbiKWAQocR2VuZXJhdGVTeW50aGV0aWNSdWxlUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESFAoMY29tbWVudF9ib2R5GAIgASgJEhQKDGZpbGVfY29udGVudBgDIAEoCRITCgtsaW5lX251bWJlchgEIAEoBSJKCh1HZW5lcmF0ZVN5bnRoZXRpY1J1bGVSZXNwb25zZRIpCgRydWxlGAEgASgLMhsuZXhhLmNvZGVpdW1fY29tbW9uX3BiLlJ1bGUiUwoSRmlsZUV4dGVuc2lvblN0YXRzEhEKCWV4dGVuc2lvbhgBIAEoCRITCgtsaW5lc19hZGRlZBgCIAEoBRIVCg1saW5lc19kZWxldGVkGAMgASgFIo8BCglHaXRDb21taXQSLQoJdGltZXN0YW1wGAEgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcBJDChRmaWxlX2V4dGVuc2lvbl9zdGF0cxgCIAMoCzIlLmV4YS5hcGlfc2VydmVyX3BiLkZpbGVFeHRlbnNpb25TdGF0cxIOCgZjb21taXQYAyABKAkimAEKGVJlY29yZEdpdFRlbGVtZXRyeVJlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEjEKC2dpdF9jb21taXRzGAIgAygLMhwuZXhhLmFwaV9zZXJ2ZXJfcGIuR2l0Q29tbWl0EhEKCXJlcG9fbmFtZRgDIAEoCSIcChpSZWNvcmRHaXRUZWxlbWV0cnlSZXNwb25zZSJ5ChlSZWNvcmRQcm9maWxpbmdEYXRhSGVhZGVyEjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARITCgthcHBsaWNhdGlvbhgCIAEoCRIQCghyZXNvdXJjZRgDIAEoCSInChdSZWNvcmRQcm9maWxpbmdEYXRhRGF0YRIMCgRkYXRhGAEgASgMIqEBChpSZWNvcmRQcm9maWxpbmdEYXRhUmVxdWVzdBI+CgZoZWFkZXIYASABKAsyLC5leGEuYXBpX3NlcnZlcl9wYi5SZWNvcmRQcm9maWxpbmdEYXRhSGVhZGVySAASOgoEZGF0YRgCIAEoCzIqLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZFByb2ZpbGluZ0RhdGFEYXRhSABCBwoFY2h1bmsiHQobUmVjb3JkUHJvZmlsaW5nRGF0YVJlc3BvbnNlIsgBChtSZWNvcmRSZWFkVXJsQ29udGVudFJlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEgsKA3VybBgCIAEoCRI+Cgx3ZWJfZG9jdW1lbnQYAyABKAsyKC5leGEuY29kZWl1bV9jb21tb25fcGIuS25vd2xlZGdlQmFzZUl0ZW0SEgoKbGF0ZW5jeV9tcxgEIAEoDRIRCglpc19jYWNoZWQYBSABKAgiHgocUmVjb3JkUmVhZFVybENvbnRlbnRSZXNwb25zZSJRChpHZXREZXBsb3ltZW50Q29uZmlnUmVxdWVzdBIzCgNrZXkYASABKA4yJi5leGEuYXBpX3NlcnZlcl9wYi5EZXBsb3ltZW50Q29uZmlnS2V5Ir8BChtHZXREZXBsb3ltZW50Q29uZmlnUmVzcG9uc2USDQoFdmFsdWUYASABKAkSLgoKY3JlYXRlZF9hdBgCIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXASMwoPbGFzdF91cGRhdGVkX2F0GAMgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcBIXCg9sYXN0X3VwZGF0ZWRfYnkYBCABKAkSEwoLZGVzY3JpcHRpb24YBSABKAkidAodVXBzZXJ0RGVwbG95bWVudENvbmZpZ1JlcXVlc3QSMwoDa2V5GAEgASgOMiYuZXhhLmFwaV9zZXJ2ZXJfcGIuRGVwbG95bWVudENvbmZpZ0tleRINCgV2YWx1ZRgCIAEoCRIPCgdhcGlfa2V5GAMgASgJIiAKHlVwc2VydERlcGxveW1lbnRDb25maWdSZXNwb25zZSIoChdHZXRVc2VyQWxsb3dsaXN0UmVxdWVzdBINCgVlbWFpbBgBIAEoCSJtChhHZXRVc2VyQWxsb3dsaXN0UmVzcG9uc2USDQoFZW1haWwYASABKAkSEgoKY3JlYXRlZF9ieRgCIAEoCRIuCgpjcmVhdGVkX2F0GAMgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcCI7ChZJbnNlcnRBbGxvd2xpc3RSZXF1ZXN0Eg0KBWVtYWlsGAEgASgJEhIKCmNyZWF0ZWRfYnkYAiABKAkiGQoXSW5zZXJ0QWxsb3dsaXN0UmVzcG9uc2UiOAoWRGVsZXRlQWxsb3dsaXN0UmVxdWVzdBINCgVlbWFpbBgBIAEoCRIPCgdhcGlfa2V5GAIgASgJIhkKF0RlbGV0ZUFsbG93bGlzdFJlc3BvbnNlIhUKE0dldEFsbG93bGlzdFJlcXVlc3QiVgoUR2V0QWxsb3dsaXN0UmVzcG9uc2USPgoJYWxsb3dsaXN0GAEgAygLMisuZXhhLmFwaV9zZXJ2ZXJfcGIuR2V0VXNlckFsbG93bGlzdFJlc3BvbnNlIv0BChlSZWNvcmRDYXNjYWRlVXNhZ2VSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARIVCg10cmFqZWN0b3J5X2lkGAIgASgJEhIKCnN0ZXBfaW5kZXgYAyABKAUSGwoTcHJvbXB0X2NyZWRpdHNfdXNlZBgEIAEoBRIZChFmbG93X2NyZWRpdHNfdXNlZBgFIAEoBRJGCgxwbGFubmVyX21vZGUYBiABKA4yMC5leGEuY29kZWl1bV9jb21tb25fcGIuQ29udmVyc2F0aW9uYWxQbGFubmVyTW9kZSJlChpSZWNvcmRDYXNjYWRlVXNhZ2VSZXNwb25zZRI2Cgt1c2VyX3N0YXR1cxgCIAEoCzIhLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Vc2VyU3RhdHVzSgQIARACUglwbGFuX2luZm8i2AIKGkdldFdlYlNlYXJjaFJlc3VsdHNSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARINCgVxdWVyeRgCIAEoCRIrCgVtb2RlbBgHIAEoDjIcLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Nb2RlbBJEChpjdXN0b21fbW9kZWxfaW5mb19vdmVycmlkZRgIIAEoCzIgLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Nb2RlbEluZm8SDQoFbGltaXQYAyABKA0SDgoGZG9tYWluGAQgASgJEkwKEnRoaXJkX3BhcnR5X2NvbmZpZxgFIAEoCzIwLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5UaGlyZFBhcnR5V2ViU2VhcmNoQ29uZmlnEhQKDGltYWdlX3NlYXJjaBgGIAEoCCKBAQobR2V0V2ViU2VhcmNoUmVzdWx0c1Jlc3BvbnNlEjkKB3Jlc3VsdHMYASADKAsyKC5leGEuY29kZWl1bV9jb21tb25fcGIuS25vd2xlZGdlQmFzZUl0ZW0SFgoOd2ViX3NlYXJjaF91cmwYAiABKAkSDwoHc3VtbWFyeRgDIAEoCSJRChhHZXRXZWJEb2NzT3B0aW9uc1JlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBIlIKGUdldFdlYkRvY3NPcHRpb25zUmVzcG9uc2USNQoHb3B0aW9ucxgBIAMoCzIkLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5XZWJEb2NzT3B0aW9uIjMKG0dldFdlYlNlYXJjaFJlZGlyZWN0UmVxdWVzdBIUCgxvcmlnaW5hbF91cmwYASABKAkiNAocR2V0V2ViU2VhcmNoUmVkaXJlY3RSZXNwb25zZRIUCgxyZWRpcmVjdF91cmwYASABKAki9wEKEk9pZGNQcm92aWRlckNvbmZpZxIRCgljbGllbnRfaWQYASABKAkSFQoNY2xpZW50X3NlY3JldBgCIAEoCRISCgppc3N1ZXJfdXJsGAMgASgJEhQKDHJlZGlyZWN0X3VybBgEIAEoCRIuCgpjcmVhdGVkX2F0GAUgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcBIzCg9sYXN0X3VwZGF0ZWRfYXQYBiABKAsyGi5nb29nbGUucHJvdG9idWYuVGltZXN0YW1wEhcKD2xhc3RfdXBkYXRlZF9ieRgHIAEoCRIPCgd0ZWFtX2lkGAggASgJIngKG1JlZ2lzdGVyT2lkY1Byb3ZpZGVyUmVxdWVzdBIPCgdhcGlfa2V5GAEgASgJEjUKBmNvbmZpZxgCIAEoCzIlLmV4YS5hcGlfc2VydmVyX3BiLk9pZGNQcm92aWRlckNvbmZpZxIRCgl0ZWFtX25hbWUYAyABKAkiHgocUmVnaXN0ZXJPaWRjUHJvdmlkZXJSZXNwb25zZSJBChtHZXRUZWFtT2lkY1Byb3ZpZGVyc1JlcXVlc3QSDwoHYXBpX2tleRgBIAEoCRIRCgl0ZWFtX25hbWUYAiABKAkiWAocR2V0VGVhbU9pZGNQcm92aWRlcnNSZXNwb25zZRI4Cglwcm92aWRlcnMYASADKAsyJS5leGEuYXBpX3NlcnZlcl9wYi5PaWRjUHJvdmlkZXJDb25maWciLQoaR2V0QWxsT2lkY1Byb3ZpZGVyc1JlcXVlc3QSDwoHYXBpX2tleRgBIAEoCSJXChtHZXRBbGxPaWRjUHJvdmlkZXJzUmVzcG9uc2USOAoJcHJvdmlkZXJzGAEgAygLMiUuZXhhLmFwaV9zZXJ2ZXJfcGIuT2lkY1Byb3ZpZGVyQ29uZmlnIj8KGURlbGV0ZU9pZGNQcm92aWRlclJlcXVlc3QSDwoHYXBpX2tleRgBIAEoCRIRCgljbGllbnRfaWQYAiABKAkiHAoaRGVsZXRlT2lkY1Byb3ZpZGVyUmVzcG9uc2UiMwoeR2V0T2lkY0F1dGhvcml6YXRpb25VcmxSZXF1ZXN0EhEKCWNsaWVudF9pZBgBIAEoCSJCCh9HZXRPaWRjQXV0aG9yaXphdGlvblVybFJlc3BvbnNlEhAKCGF1dGhfdXJsGAEgASgJEg0KBXN0YXRlGAIgASgJIkkKF0V4Y2hhbmdlT2lkY0NvZGVSZXF1ZXN0EgwKBGNvZGUYASABKAkSDQoFc3RhdGUYAiABKAkSEQoJY2xpZW50X2lkGAMgASgJIlkKGEV4Y2hhbmdlT2lkY0NvZGVSZXNwb25zZRIUCgxhY2Nlc3NfdG9rZW4YASABKAkSEAoIaWRfdG9rZW4YAiABKAkSFQoNcmVmcmVzaF90b2tlbhgDIAEoCSJDChdSZWZyZXNoT2lkY1Rva2VuUmVxdWVzdBIRCgljbGllbnRfaWQYASABKAkSFQoNcmVmcmVzaF90b2tlbhgCIAEoCSJZChhSZWZyZXNoT2lkY1Rva2VuUmVzcG9uc2USFAoMYWNjZXNzX3Rva2VuGAEgASgJEhAKCGlkX3Rva2VuGAIgASgJEhUKDXJlZnJlc2hfdG9rZW4YAyABKAkiXQokR2V0VGVhbU9yZ2FuaXphdGlvbmFsQ29udHJvbHNSZXF1ZXN0EjUKCG1ldGFkYXRhGAIgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYASJBCitHZXRUZWFtT3JnYW5pemF0aW9uYWxDb250cm9sc0ZvclNpdGVSZXF1ZXN0EhIKCmF1dGhfdG9rZW4YASABKAkibAolR2V0VGVhbU9yZ2FuaXphdGlvbmFsQ29udHJvbHNSZXNwb25zZRJDCghjb250cm9scxgBIAEoCzIxLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5UZWFtT3JnYW5pemF0aW9uYWxDb250cm9scyJzCixHZXRUZWFtT3JnYW5pemF0aW9uYWxDb250cm9sc0ZvclNpdGVSZXNwb25zZRJDCghjb250cm9scxgBIAEoCzIxLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5UZWFtT3JnYW5pemF0aW9uYWxDb250cm9scyKlAQonVXBzZXJ0VGVhbU9yZ2FuaXphdGlvbmFsQ29udHJvbHNSZXF1ZXN0EkMKCGNvbnRyb2xzGAEgASgLMjEuZXhhLmNvZGVpdW1fY29tbW9uX3BiLlRlYW1Pcmdhbml6YXRpb25hbENvbnRyb2xzEjUKCG1ldGFkYXRhGAIgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYASIqCihVcHNlcnRUZWFtT3JnYW5pemF0aW9uYWxDb250cm9sc1Jlc3BvbnNlIokBCi5VcHNlcnRUZWFtT3JnYW5pemF0aW9uYWxDb250cm9sc0ZvclNpdGVSZXF1ZXN0EkMKCGNvbnRyb2xzGAEgASgLMjEuZXhhLmNvZGVpdW1fY29tbW9uX3BiLlRlYW1Pcmdhbml6YXRpb25hbENvbnRyb2xzEhIKCmF1dGhfdG9rZW4YAiABKAkiMQovVXBzZXJ0VGVhbU9yZ2FuaXphdGlvbmFsQ29udHJvbHNGb3JTaXRlUmVzcG9uc2UiYAonRGVsZXRlVGVhbU9yZ2FuaXphdGlvbmFsQ29udHJvbHNSZXF1ZXN0EjUKCG1ldGFkYXRhGAIgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYASIqCihEZWxldGVUZWFtT3JnYW5pemF0aW9uYWxDb250cm9sc1Jlc3BvbnNlImQKIEFwcGx5VHJhamVjdG9yeUhldXJpc3RpY3NSZXF1ZXN0EhIKCmhldXJpc3RpY3MYASADKAkSLAoKdHJhamVjdG9yeRgCIAEoCzIYLmdlbWluaV9jb2Rlci5UcmFqZWN0b3J5IkEKIUFwcGx5VHJhamVjdG9yeUhldXJpc3RpY3NSZXNwb25zZRIcChR0cmlnZ2VyZWRfaGV1cmlzdGljcxgBIAMoCSKRAwoiQ3JlYXRlVHJhamVjdG9yeVNoYXJlU3RyZWFtUmVxdWVzdBJQCgdpbml0aWFsGAEgASgLMj0uZXhhLmFwaV9zZXJ2ZXJfcGIuQ3JlYXRlVHJhamVjdG9yeVNoYXJlU3RyZWFtUmVxdWVzdC5Jbml0aWFsSAASTAoFY2h1bmsYAiABKAsyOy5leGEuYXBpX3NlcnZlcl9wYi5DcmVhdGVUcmFqZWN0b3J5U2hhcmVTdHJlYW1SZXF1ZXN0LkNodW5rSAAapwEKB0luaXRpYWwSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEjoKDHNoYXJlX3N0YXR1cxgCIAEoDjIkLmV4YS5jb3J0ZXhfcGIuVHJhamVjdG9yeVNoYXJlU3RhdHVzEhUKDXRyYWplY3RvcnlfaWQYAyABKAkSEgoKbnVtX2NodW5rcxgEIAEoBRoWCgVDaHVuaxINCgVjaHVuaxgBIAEoCUIJCgdyZXF1ZXN0IkQKI0NyZWF0ZVRyYWplY3RvcnlTaGFyZVN0cmVhbVJlc3BvbnNlEgsKA3VybBgBIAEoCRIQCghzaGFyZV9pZBgCIAEoCSJmChtGZXRjaFRyYWplY3RvcnlTaGFyZVJlcXVlc3QSEAoIc2hhcmVfaWQYASABKAkSNQoIbWV0YWRhdGEYAiABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBIvEBChxGZXRjaFRyYWplY3RvcnlTaGFyZVJlc3BvbnNlEiwKCnRyYWplY3RvcnkYASABKAsyGC5nZW1pbmlfY29kZXIuVHJhamVjdG9yeRI/CgdzdW1tYXJ5GAIgASgLMi4uZXhhLmpldHNraV9jb3J0ZXhfcGIuQ2FzY2FkZVRyYWplY3RvcnlTdW1tYXJ5EhEKCXVzZXJfbmFtZRgDIAEoCRIgChh1c2VyX3Byb2ZpbGVfcGljdHVyZV91cmwYBCABKAkSLQoJc2hhcmVkX2F0GAUgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcCJBChxEZWxldGVUcmFqZWN0b3J5U2hhcmVSZXF1ZXN0EhAKCHNoYXJlX2lkGAEgASgJEg8KB2FwaV9rZXkYAiABKAkiMAodRGVsZXRlVHJhamVjdG9yeVNoYXJlUmVzcG9uc2USDwoHc3VjY2VzcxgBIAEoCCLlAQoPVHJhamVjdG9yeVNoYXJlEhAKCHNoYXJlX2lkGAEgASgJEhUKDXRyYWplY3RvcnlfaWQYAiABKAkSLAoKdHJhamVjdG9yeRgDIAEoCzIYLmdlbWluaV9jb2Rlci5UcmFqZWN0b3J5Ej8KB3N1bW1hcnkYBCABKAsyLi5leGEuamV0c2tpX2NvcnRleF9wYi5DYXNjYWRlVHJhamVjdG9yeVN1bW1hcnkSOgoMc2hhcmVfc3RhdHVzGAUgASgOMiQuZXhhLmNvcnRleF9wYi5UcmFqZWN0b3J5U2hhcmVTdGF0dXMiNAohRmV0Y2hUcmFqZWN0b3J5U2hhcmVCeVVzZXJSZXF1ZXN0Eg8KB2FwaV9rZXkYASABKAkijQEKIkZldGNoVHJhamVjdG9yeVNoYXJlQnlVc2VyUmVzcG9uc2USEQoJdXNlcl9uYW1lGAEgASgJEiAKGHVzZXJfcHJvZmlsZV9waWN0dXJlX3VybBgCIAEoCRIyCgZzaGFyZXMYAyADKAsyIi5leGEuYXBpX3NlcnZlcl9wYi5UcmFqZWN0b3J5U2hhcmUiPwojSXNDb252ZXJzYXRpb25TaGFyaW5nQmxvY2tlZFJlcXVlc3QSEgoKYXV0aF90b2tlbhgCIAEoCUoECAEQAiI3CiRJc0NvbnZlcnNhdGlvblNoYXJpbmdCbG9ja2VkUmVzcG9uc2USDwoHYmxvY2tlZBgBIAEoCCJbCiJHZXREZWZhdWx0V29ya2Zsb3dUZW1wbGF0ZXNSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYASJVCiNHZXREZWZhdWx0V29ya2Zsb3dUZW1wbGF0ZXNSZXNwb25zZRIuCgl3b3JrZmxvd3MYASADKAsyGy5leGEuY29ydGV4X3BiLldvcmtmbG93U3BlYyqdAQoRTVF1ZXJ5U2NvcmVTdGF0dXMSJAogTV9RVUVSWV9TQ09SRV9TVEFUVVNfVU5TUEVDSUZJRUQQABIbChdNX1FVRVJZX1NDT1JFX1NUQVRVU19PSxABEh4KGk1fUVVFUllfU0NPUkVfU1RBVFVTX0VSUk9SEAISJQohTV9RVUVSWV9TQ09SRV9TVEFUVVNfRUFSTFlfUkVUVVJOEAMqiQEKFEVtYmVkZGluZ1JldHJ5UG9saWN5EiYKIkVNQkVERElOR19SRVRSWV9QT0xJQ1lfVU5TUEVDSUZJRUQQABIfChtFTUJFRERJTkdfUkVUUllfUE9MSUNZX05PTkUQARIoCiRFTUJFRERJTkdfUkVUUllfUE9MSUNZX0hJR0hfUFJJT1JJVFkQAirjBAoWQ2hhdE1lc3NhZ2VSZXF1ZXN0VHlwZRIpCiVDSEFUX01FU1NBR0VfUkVRVUVTVF9UWVBFX1VOU1BFQ0lGSUVEEAASJQohQ0hBVF9NRVNTQUdFX1JFUVVFU1RfVFlQRV9HRU5FUkFMEAESKwonQ0hBVF9NRVNTQUdFX1JFUVVFU1RfVFlQRV9DT05URVhUX0NIRUNLEAISIgoeQ0hBVF9NRVNTQUdFX1JFUVVFU1RfVFlQRV9QTEFOEAMSJQohQ0hBVF9NRVNTQUdFX1JFUVVFU1RfVFlQRV9DT01NQU5EEAQSJQohQ0hBVF9NRVNTQUdFX1JFUVVFU1RfVFlQRV9DQVNDQURFEAUSIgoeQ0hBVF9NRVNTQUdFX1JFUVVFU1RfVFlQRV9FVkFMEAYSMAosQ0hBVF9NRVNTQUdFX1JFUVVFU1RfVFlQRV9BTlRJR1JBVklUWV9SRVZJRVcQBxIkCiBDSEFUX01FU1NBR0VfUkVRVUVTVF9UWVBFX01RVUVSWRAIEiwKKENIQVRfTUVTU0FHRV9SRVFVRVNUX1RZUEVfQ09NTUlUX01FU1NBR0UQCRIoCiRDSEFUX01FU1NBR0VfUkVRVUVTVF9UWVBFX0NIRUNLUE9JTlQQChIoCiRDSEFUX01FU1NBR0VfUkVRVUVTVF9UWVBFX0ZBU1RfQVBQTFkQCxIuCipDSEFUX01FU1NBR0VfUkVRVUVTVF9UWVBFX0FHRU5UX01PTklUT1JJTkcQDBIqCiZDSEFUX01FU1NBR0VfUkVRVUVTVF9UWVBFX0NVU1RPTV9BR0VOVBANKowBChZIeWJyaWREZXBsb3ltZW50U3RhdHVzEigKJEhZQlJJRF9ERVBMT1lNRU5UX1NUQVRVU19VTlNQRUNJRklFRBAAEiQKIEhZQlJJRF9ERVBMT1lNRU5UX1NUQVRVU19IRUFMVEhZEAESIgoeSFlCUklEX0RFUExPWU1FTlRfU1RBVFVTX0VSUk9SEAIqYQoMRmVlZGJhY2tUeXBlEh0KGUZFRURCQUNLX1RZUEVfVU5TUEVDSUZJRUQQABIYChRGRUVEQkFDS19UWVBFX0FDQ0VQVBABEhgKFEZFRURCQUNLX1RZUEVfUkVKRUNUEAIq4gEKEUZlZWRiYWNrRXh0cmFJbmZvEiMKH0ZFRURCQUNLX0VYVFJBX0lORk9fVU5TUEVDSUZJRUQQABIqCiZGRUVEQkFDS19FWFRSQV9JTkZPX1RZUEVEX0FTX1NVR0dFU1RFRBABEigKJEZFRURCQUNLX0VYVFJBX0lORk9fRE9DVU1FTlRfQ0hBTkdFRBACEiYKIkZFRURCQUNLX0VYVFJBX0lORk9fUEFSVElBTF9BQ0NFUFQQAxIqCiZGRUVEQkFDS19FWFRSQV9JTkZPX0lOVEVOVElPTkFMX1JFSkVDVBAEKpcBChNEZXBsb3ltZW50Q29uZmlnS2V5EiUKIURFUExPWU1FTlRfQ09ORklHX0tFWV9VTlNQRUNJRklFRBAAEi0KKURFUExPWU1FTlRfQ09ORklHX0tFWV9FTkFCTEVfRU1BSUxfU0lHTlVQEAESKgomREVQTE9ZTUVOVF9DT05GSUdfS0VZX1NBTUxfR1JPVVBfUkVHRVgQAjKBAQoURXZhbEFwaVNlcnZlclNlcnZpY2USaQoOR2V0Q2hhdE1lc3NhZ2USKC5leGEuYXBpX3NlcnZlcl9wYi5HZXRDaGF0TWVzc2FnZVJlcXVlc3QaKS5leGEuYXBpX3NlcnZlcl9wYi5HZXRDaGF0TWVzc2FnZVJlc3BvbnNlIgAwATKZbwoQQXBpU2VydmVyU2VydmljZRKoAQojR2V0U3RyZWFtaW5nRXh0ZXJuYWxDaGF0Q29tcGxldGlvbnMSPS5leGEuYXBpX3NlcnZlcl9wYi5HZXRTdHJlYW1pbmdFeHRlcm5hbENoYXRDb21wbGV0aW9uc1JlcXVlc3QaPi5leGEuYXBpX3NlcnZlcl9wYi5HZXRTdHJlYW1pbmdFeHRlcm5hbENoYXRDb21wbGV0aW9uc1Jlc3BvbnNlIgAwARJkCg1HZXRFbWJlZGRpbmdzEicuZXhhLmFwaV9zZXJ2ZXJfcGIuR2V0RW1iZWRkaW5nc1JlcXVlc3QaKC5leGEuYXBpX3NlcnZlcl9wYi5HZXRFbWJlZGRpbmdzUmVzcG9uc2UiABJpCg5HZXRDaGF0TWVzc2FnZRIoLmV4YS5hcGlfc2VydmVyX3BiLkdldENoYXRNZXNzYWdlUmVxdWVzdBopLmV4YS5hcGlfc2VydmVyX3BiLkdldENoYXRNZXNzYWdlUmVzcG9uc2UiADABEqUBCiJHZXRTdHJlYW1pbmdNb2RlbEFQSVRleHRDb21wbGV0aW9uEjwuZXhhLmFwaV9zZXJ2ZXJfcGIuR2V0U3RyZWFtaW5nTW9kZWxBUElUZXh0Q29tcGxldGlvblJlcXVlc3QaPS5leGEuYXBpX3NlcnZlcl9wYi5HZXRTdHJlYW1pbmdNb2RlbEFQSVRleHRDb21wbGV0aW9uUmVzcG9uc2UiADABEpQBCh1HZXRUZWFtT3JnYW5pemF0aW9uYWxDb250cm9scxI3LmV4YS5hcGlfc2VydmVyX3BiLkdldFRlYW1Pcmdhbml6YXRpb25hbENvbnRyb2xzUmVxdWVzdBo4LmV4YS5hcGlfc2VydmVyX3BiLkdldFRlYW1Pcmdhbml6YXRpb25hbENvbnRyb2xzUmVzcG9uc2UiABKpAQokR2V0VGVhbU9yZ2FuaXphdGlvbmFsQ29udHJvbHNGb3JTaXRlEj4uZXhhLmFwaV9zZXJ2ZXJfcGIuR2V0VGVhbU9yZ2FuaXphdGlvbmFsQ29udHJvbHNGb3JTaXRlUmVxdWVzdBo/LmV4YS5hcGlfc2VydmVyX3BiLkdldFRlYW1Pcmdhbml6YXRpb25hbENvbnRyb2xzRm9yU2l0ZVJlc3BvbnNlIgASnQEKIFVwc2VydFRlYW1Pcmdhbml6YXRpb25hbENvbnRyb2xzEjouZXhhLmFwaV9zZXJ2ZXJfcGIuVXBzZXJ0VGVhbU9yZ2FuaXphdGlvbmFsQ29udHJvbHNSZXF1ZXN0GjsuZXhhLmFwaV9zZXJ2ZXJfcGIuVXBzZXJ0VGVhbU9yZ2FuaXphdGlvbmFsQ29udHJvbHNSZXNwb25zZSIAErIBCidVcHNlcnRUZWFtT3JnYW5pemF0aW9uYWxDb250cm9sc0ZvclNpdGUSQS5leGEuYXBpX3NlcnZlcl9wYi5VcHNlcnRUZWFtT3JnYW5pemF0aW9uYWxDb250cm9sc0ZvclNpdGVSZXF1ZXN0GkIuZXhhLmFwaV9zZXJ2ZXJfcGIuVXBzZXJ0VGVhbU9yZ2FuaXphdGlvbmFsQ29udHJvbHNGb3JTaXRlUmVzcG9uc2UiABKdAQogRGVsZXRlVGVhbU9yZ2FuaXphdGlvbmFsQ29udHJvbHMSOi5leGEuYXBpX3NlcnZlcl9wYi5EZWxldGVUZWFtT3JnYW5pemF0aW9uYWxDb250cm9sc1JlcXVlc3QaOy5leGEuYXBpX3NlcnZlcl9wYi5EZWxldGVUZWFtT3JnYW5pemF0aW9uYWxDb250cm9sc1Jlc3BvbnNlIgASWAoJR2V0TVF1ZXJ5EiMuZXhhLmFwaV9zZXJ2ZXJfcGIuR2V0TVF1ZXJ5UmVxdWVzdBokLmV4YS5hcGlfc2VydmVyX3BiLkdldE1RdWVyeVJlc3BvbnNlIgASagoPUHJvdmlkZUZlZWRiYWNrEikuZXhhLmFwaV9zZXJ2ZXJfcGIuUHJvdmlkZUZlZWRiYWNrUmVxdWVzdBoqLmV4YS5hcGlfc2VydmVyX3BiLlByb3ZpZGVGZWVkYmFja1Jlc3BvbnNlIgAScAoRVXBsb2FkRXJyb3JUcmFjZXMSKy5leGEuYXBpX3NlcnZlcl9wYi5VcGxvYWRFcnJvclRyYWNlc1JlcXVlc3QaLC5leGEuYXBpX3NlcnZlcl9wYi5VcGxvYWRFcnJvclRyYWNlc1Jlc3BvbnNlIgASdgoTUmVjb3JkT3Bwb3J0dW5pdGllcxItLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZE9wcG9ydHVuaXRpZXNSZXF1ZXN0Gi4uZXhhLmFwaV9zZXJ2ZXJfcGIuUmVjb3JkT3Bwb3J0dW5pdGllc1Jlc3BvbnNlIgAShQEKGFJlY29yZENvZGVUcmFja2VyVXBkYXRlcxIyLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZENvZGVUcmFja2VyVXBkYXRlc1JlcXVlc3QaMy5leGEuYXBpX3NlcnZlcl9wYi5SZWNvcmRDb2RlVHJhY2tlclVwZGF0ZXNSZXNwb25zZSIAEoIBChdSZWNvcmRDb21wbGV0aW9uRXhhbXBsZRIxLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZENvbXBsZXRpb25FeGFtcGxlUmVxdWVzdBoyLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZENvbXBsZXRpb25FeGFtcGxlUmVzcG9uc2UiABJ8ChVHZXRDb21wbGV0aW9uRXhhbXBsZXMSLy5leGEuYXBpX3NlcnZlcl9wYi5HZXRDb21wbGV0aW9uRXhhbXBsZXNSZXF1ZXN0GjAuZXhhLmFwaV9zZXJ2ZXJfcGIuR2V0Q29tcGxldGlvbkV4YW1wbGVzUmVzcG9uc2UiABJuChFSZWNvcmRDb21wbGV0aW9ucxIqLmV4YS5hbmFseXRpY3NfcGIuUmVjb3JkQ29tcGxldGlvbnNSZXF1ZXN0GisuZXhhLmFuYWx5dGljc19wYi5SZWNvcmRDb21wbGV0aW9uc1Jlc3BvbnNlIgASeQoUUmVjb3JkQXN5bmNUZWxlbWV0cnkSLi5leGEuYXBpX3NlcnZlcl9wYi5SZWNvcmRBc3luY1RlbGVtZXRyeVJlcXVlc3QaLy5leGEuYXBpX3NlcnZlcl9wYi5SZWNvcmRBc3luY1RlbGVtZXRyeVJlc3BvbnNlIgASWwoKUmVjb3JkQ2hhdBIkLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZENoYXRSZXF1ZXN0GiUuZXhhLmFwaV9zZXJ2ZXJfcGIuUmVjb3JkQ2hhdFJlc3BvbnNlIgAScwoSUmVjb3JkQ2hhdEZlZWRiYWNrEiwuZXhhLmFwaV9zZXJ2ZXJfcGIuUmVjb3JkQ2hhdEZlZWRiYWNrUmVxdWVzdBotLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZENoYXRGZWVkYmFja1Jlc3BvbnNlIgASfwoWUmVjb3JkQ2hhdFBhbmVsU2Vzc2lvbhIwLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZENoYXRQYW5lbFNlc3Npb25SZXF1ZXN0GjEuZXhhLmFwaV9zZXJ2ZXJfcGIuUmVjb3JkQ2hhdFBhbmVsU2Vzc2lvblJlc3BvbnNlIgASeQoUUmVjb3JkQ29udGV4dFJlZnJlc2gSLi5leGEuYXBpX3NlcnZlcl9wYi5SZWNvcmRDb250ZXh0UmVmcmVzaFJlcXVlc3QaLy5leGEuYXBpX3NlcnZlcl9wYi5SZWNvcmRDb250ZXh0UmVmcmVzaFJlc3BvbnNlIgASegoVUmVjb3JkQ29udGV4dFRvUHJvbXB0Ei4uZXhhLmFuYWx5dGljc19wYi5SZWNvcmRDb250ZXh0VG9Qcm9tcHRSZXF1ZXN0Gi8uZXhhLmFuYWx5dGljc19wYi5SZWNvcmRDb250ZXh0VG9Qcm9tcHRSZXNwb25zZSIAEl4KC1JlY29yZEV2ZW50EiUuZXhhLmFwaV9zZXJ2ZXJfcGIuUmVjb3JkRXZlbnRSZXF1ZXN0GiYuZXhhLmFwaV9zZXJ2ZXJfcGIuUmVjb3JkRXZlbnRSZXNwb25zZSIAEmEKDFJlY29yZFNlYXJjaBImLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZFNlYXJjaFJlcXVlc3QaJy5leGEuYXBpX3NlcnZlcl9wYi5SZWNvcmRTZWFyY2hSZXNwb25zZSIAEnYKE1JlY29yZFNlYXJjaFJlc3VsdHMSLS5leGEuYXBpX3NlcnZlcl9wYi5SZWNvcmRTZWFyY2hSZXN1bHRzUmVxdWVzdBouLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZFNlYXJjaFJlc3VsdHNSZXNwb25zZSIAEnYKE1JlY29yZFNlYXJjaERvY09wZW4SLS5leGEuYXBpX3NlcnZlcl9wYi5SZWNvcmRTZWFyY2hEb2NPcGVuUmVxdWVzdBouLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZFNlYXJjaERvY09wZW5SZXNwb25zZSIAEoIBChdSZWNvcmRTZWFyY2hSZXN1bHRzVmlldxIxLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZFNlYXJjaFJlc3VsdHNWaWV3UmVxdWVzdBoyLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZFNlYXJjaFJlc3VsdHNWaWV3UmVzcG9uc2UiABJnCg5SZWNvcmREZWJvdW5jZRIoLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZERlYm91bmNlUmVxdWVzdBopLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZERlYm91bmNlUmVzcG9uc2UiABJ2ChNSZWNvcmRQaW5uZWRDb250ZXh0Ei0uZXhhLmFwaV9zZXJ2ZXJfcGIuUmVjb3JkUGlubmVkQ29udGV4dFJlcXVlc3QaLi5leGEuYXBpX3NlcnZlcl9wYi5SZWNvcmRQaW5uZWRDb250ZXh0UmVzcG9uc2UiABJxChJSZWNvcmRDb21tYW5kVXNhZ2USKy5leGEuYW5hbHl0aWNzX3BiLlJlY29yZENvbW1hbmRVc2FnZVJlcXVlc3QaLC5leGEuYW5hbHl0aWNzX3BiLlJlY29yZENvbW1hbmRVc2FnZVJlc3BvbnNlIgASfwoWUmVjb3JkQ2hhdE1vZGVsTm9kZVJ1bhIwLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZENoYXRNb2RlbE5vZGVSdW5SZXF1ZXN0GjEuZXhhLmFwaV9zZXJ2ZXJfcGIuUmVjb3JkQ2hhdE1vZGVsTm9kZVJ1blJlc3BvbnNlIgASYQoMUmVjb3JkTVF1ZXJ5EiYuZXhhLmFwaV9zZXJ2ZXJfcGIuUmVjb3JkTVF1ZXJ5UmVxdWVzdBonLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZE1RdWVyeVJlc3BvbnNlIgASbQoQUmVjb3JkQ29ydGV4U3RlcBIqLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZENvcnRleFN0ZXBSZXF1ZXN0GisuZXhhLmFwaV9zZXJ2ZXJfcGIuUmVjb3JkQ29ydGV4U3RlcFJlc3BvbnNlIgASlAEKHVJlY29yZENvbW1pdE1lc3NhZ2VHZW5lcmF0aW9uEjcuZXhhLmFwaV9zZXJ2ZXJfcGIuUmVjb3JkQ29tbWl0TWVzc2FnZUdlbmVyYXRpb25SZXF1ZXN0GjguZXhhLmFwaV9zZXJ2ZXJfcGIuUmVjb3JkQ29tbWl0TWVzc2FnZUdlbmVyYXRpb25SZXNwb25zZSIAEoIBChdSZWNvcmRDb21taXRNZXNzYWdlU2F2ZRIxLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZENvbW1pdE1lc3NhZ2VTYXZlUmVxdWVzdBoyLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZENvbW1pdE1lc3NhZ2VTYXZlUmVzcG9uc2UiABJzChJSZWNvcmRHaXRUZWxlbWV0cnkSLC5leGEuYXBpX3NlcnZlcl9wYi5SZWNvcmRHaXRUZWxlbWV0cnlSZXF1ZXN0Gi0uZXhhLmFwaV9zZXJ2ZXJfcGIuUmVjb3JkR2l0VGVsZW1ldHJ5UmVzcG9uc2UiABJ4ChNSZWNvcmRQcm9maWxpbmdEYXRhEi0uZXhhLmFwaV9zZXJ2ZXJfcGIuUmVjb3JkUHJvZmlsaW5nRGF0YVJlcXVlc3QaLi5leGEuYXBpX3NlcnZlcl9wYi5SZWNvcmRQcm9maWxpbmdEYXRhUmVzcG9uc2UiACgBEnkKFFJlY29yZFJlYWRVcmxDb250ZW50Ei4uZXhhLmFwaV9zZXJ2ZXJfcGIuUmVjb3JkUmVhZFVybENvbnRlbnRSZXF1ZXN0Gi8uZXhhLmFwaV9zZXJ2ZXJfcGIuUmVjb3JkUmVhZFVybENvbnRlbnRSZXNwb25zZSIAEnYKE1JlY29yZE5ld0NvcnRleFBsYW4SLS5leGEuYXBpX3NlcnZlcl9wYi5SZWNvcmROZXdDb3J0ZXhQbGFuUmVxdWVzdBouLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZE5ld0NvcnRleFBsYW5SZXNwb25zZSIAEn8KFlJlY29yZENvcnRleENvZGluZ1BsYW4SMC5leGEuYXBpX3NlcnZlcl9wYi5SZWNvcmRDb3J0ZXhDb2RpbmdQbGFuUmVxdWVzdBoxLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZENvcnRleENvZGluZ1BsYW5SZXNwb25zZSIAEn8KFlJlY29yZENvcnRleENvZGluZ1N0ZXASMC5leGEuYXBpX3NlcnZlcl9wYi5SZWNvcmRDb3J0ZXhDb2RpbmdTdGVwUmVxdWVzdBoxLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZENvcnRleENvZGluZ1N0ZXBSZXNwb25zZSIAEpcBCh5SZWNvcmRDb3J0ZXhDb2RpbmdTdGVwRmVlZGJhY2sSOC5leGEuYXBpX3NlcnZlcl9wYi5SZWNvcmRDb3J0ZXhDb2RpbmdTdGVwRmVlZGJhY2tSZXF1ZXN0GjkuZXhhLmFwaV9zZXJ2ZXJfcGIuUmVjb3JkQ29ydGV4Q29kaW5nU3RlcEZlZWRiYWNrUmVzcG9uc2UiABJ5ChRSZWNvcmRDb3J0ZXhGZWVkYmFjaxIuLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZENvcnRleEZlZWRiYWNrUmVxdWVzdBovLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZENvcnRleEZlZWRiYWNrUmVzcG9uc2UiABJwChFSZWNvcmRDb3J0ZXhFcnJvchIrLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZENvcnRleEVycm9yUmVxdWVzdBosLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZENvcnRleEVycm9yUmVzcG9uc2UiABJ9ChZSZWNvcmRDb3J0ZXhUcmFqZWN0b3J5Ei8uZXhhLmFuYWx5dGljc19wYi5SZWNvcmRDb3J0ZXhUcmFqZWN0b3J5UmVxdWVzdBowLmV4YS5hbmFseXRpY3NfcGIuUmVjb3JkQ29ydGV4VHJhamVjdG9yeVJlc3BvbnNlIgASiQEKGlJlY29yZENvcnRleFRyYWplY3RvcnlTdGVwEjMuZXhhLmFuYWx5dGljc19wYi5SZWNvcmRDb3J0ZXhUcmFqZWN0b3J5U3RlcFJlcXVlc3QaNC5leGEuYW5hbHl0aWNzX3BiLlJlY29yZENvcnRleFRyYWplY3RvcnlTdGVwUmVzcG9uc2UiABKUAQodUmVjb3JkQ29ydGV4R2VuZXJhdG9yTWV0YWRhdGESNy5leGEuYXBpX3NlcnZlcl9wYi5SZWNvcmRDb3J0ZXhHZW5lcmF0b3JNZXRhZGF0YVJlcXVlc3QaOC5leGEuYXBpX3NlcnZlcl9wYi5SZWNvcmRDb3J0ZXhHZW5lcmF0b3JNZXRhZGF0YVJlc3BvbnNlIgASlAEKHVJlY29yZENvcnRleEV4ZWN1dGlvbk1ldGFkYXRhEjcuZXhhLmFwaV9zZXJ2ZXJfcGIuUmVjb3JkQ29ydGV4RXhlY3V0aW9uTWV0YWRhdGFSZXF1ZXN0GjguZXhhLmFwaV9zZXJ2ZXJfcGIuUmVjb3JkQ29ydGV4RXhlY3V0aW9uTWV0YWRhdGFSZXNwb25zZSIAEpQBCh1SZWNvcmRTdGF0ZUluaXRpYWxpemF0aW9uRGF0YRI3LmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZFN0YXRlSW5pdGlhbGl6YXRpb25EYXRhUmVxdWVzdBo4LmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZFN0YXRlSW5pdGlhbGl6YXRpb25EYXRhUmVzcG9uc2UiABKOAQobR2V0RGVmYXVsdFdvcmtmbG93VGVtcGxhdGVzEjUuZXhhLmFwaV9zZXJ2ZXJfcGIuR2V0RGVmYXVsdFdvcmtmbG93VGVtcGxhdGVzUmVxdWVzdBo2LmV4YS5hcGlfc2VydmVyX3BiLkdldERlZmF1bHRXb3JrZmxvd1RlbXBsYXRlc1Jlc3BvbnNlIgAScQoSQmF0Y2hSZWNvcmRQcm9tcHRzEisuZXhhLmFuYWx5dGljc19wYi5CYXRjaFJlY29yZFByb21wdHNSZXF1ZXN0GiwuZXhhLmFuYWx5dGljc19wYi5CYXRjaFJlY29yZFByb21wdHNSZXNwb25zZSIAEn0KFkJhdGNoUmVjb3JkQ29tcGxldGlvbnMSLy5leGEuYW5hbHl0aWNzX3BiLkJhdGNoUmVjb3JkQ29tcGxldGlvbnNSZXF1ZXN0GjAuZXhhLmFuYWx5dGljc19wYi5CYXRjaFJlY29yZENvbXBsZXRpb25zUmVzcG9uc2UiABKXAQoeQmF0Y2hSZWNvcmRVc2VyTGFzdFVwZGF0ZVRpbWVzEjguZXhhLmFwaV9zZXJ2ZXJfcGIuQmF0Y2hSZWNvcmRVc2VyTGFzdFVwZGF0ZVRpbWVzUmVxdWVzdBo5LmV4YS5hcGlfc2VydmVyX3BiLkJhdGNoUmVjb3JkVXNlckxhc3RVcGRhdGVUaW1lc1Jlc3BvbnNlIgASlAEKHUJhdGNoUmVjb3JkQ2hhdFJlcXVlc3RSZWNvcmRzEjcuZXhhLmFwaV9zZXJ2ZXJfcGIuQmF0Y2hSZWNvcmRDaGF0UmVxdWVzdFJlY29yZHNSZXF1ZXN0GjguZXhhLmFwaV9zZXJ2ZXJfcGIuQmF0Y2hSZWNvcmRDaGF0UmVxdWVzdFJlY29yZHNSZXNwb25zZSIAEkkKBFBpbmcSHi5leGEuYXBpX3NlcnZlcl9wYi5QaW5nUmVxdWVzdBofLmV4YS5hcGlfc2VydmVyX3BiLlBpbmdSZXNwb25zZSIAEk8KBldob0FtSRIgLmV4YS5hcGlfc2VydmVyX3BiLldob0FtSVJlcXVlc3QaIS5leGEuYXBpX3NlcnZlcl9wYi5XaG9BbUlSZXNwb25zZSIAElgKCVN1YnNjcmliZRIjLmV4YS5hcGlfc2VydmVyX3BiLlN1YnNjcmliZVJlcXVlc3QaJC5leGEuYXBpX3NlcnZlcl9wYi5TdWJzY3JpYmVSZXNwb25zZSIAEmQKDVZhbGlkYXRlRW1haWwSJy5leGEuYXBpX3NlcnZlcl9wYi5WYWxpZGF0ZUVtYWlsUmVxdWVzdBooLmV4YS5hcGlfc2VydmVyX3BiLlZhbGlkYXRlRW1haWxSZXNwb25zZSIAEoUBChhWYWxpZGF0ZVJlZ2lzdHJhdGlvbkNvZGUSMi5leGEuYXBpX3NlcnZlcl9wYi5WYWxpZGF0ZVJlZ2lzdHJhdGlvbkNvZGVSZXF1ZXN0GjMuZXhhLmFwaV9zZXJ2ZXJfcGIuVmFsaWRhdGVSZWdpc3RyYXRpb25Db2RlUmVzcG9uc2UiABJhCgxKb2luV2FpdGxpc3QSJi5leGEuYXBpX3NlcnZlcl9wYi5Kb2luV2FpdGxpc3RSZXF1ZXN0GicuZXhhLmFwaV9zZXJ2ZXJfcGIuSm9pbldhaXRsaXN0UmVzcG9uc2UiABJeCgtDb250YWN0Rm9ybRIlLmV4YS5hcGlfc2VydmVyX3BiLkNvbnRhY3RGb3JtUmVxdWVzdBomLmV4YS5hcGlfc2VydmVyX3BiLkNvbnRhY3RGb3JtUmVzcG9uc2UiABJwChFHZXRFeHRlbnNpb25TdGF0cxIrLmV4YS5hcGlfc2VydmVyX3BiLkdldEV4dGVuc2lvblN0YXRzUmVxdWVzdBosLmV4YS5hcGlfc2VydmVyX3BiLkdldEV4dGVuc2lvblN0YXRzUmVzcG9uc2UiABJqCg9TdWJzY3JpYmVUb0Jsb2cSKS5leGEuYXBpX3NlcnZlcl9wYi5TdWJzY3JpYmVUb0Jsb2dSZXF1ZXN0GiouZXhhLmFwaV9zZXJ2ZXJfcGIuU3Vic2NyaWJlVG9CbG9nUmVzcG9uc2UiABJ8ChVVbnN1YnNjcmliZUZyb21FbWFpbHMSLy5leGEuYXBpX3NlcnZlcl9wYi5VbnN1YnNjcmliZUZyb21FbWFpbHNSZXF1ZXN0GjAuZXhhLmFwaV9zZXJ2ZXJfcGIuVW5zdWJzY3JpYmVGcm9tRW1haWxzUmVzcG9uc2UiABJwChFTZW5kUmVmZXJyYWxFbWFpbBIrLmV4YS5hcGlfc2VydmVyX3BiLlNlbmRSZWZlcnJhbEVtYWlsUmVxdWVzdBosLmV4YS5hcGlfc2VydmVyX3BiLlNlbmRSZWZlcnJhbEVtYWlsUmVzcG9uc2UiABJtChBSdW5Db2RlQWxpZ25tZW50EiouZXhhLmFwaV9zZXJ2ZXJfcGIuUnVuQ29kZUFsaWdubWVudFJlcXVlc3QaKy5leGEuYXBpX3NlcnZlcl9wYi5SdW5Db2RlQWxpZ25tZW50UmVzcG9uc2UiABJ8ChVHZW5lcmF0ZVN5bnRoZXRpY1J1bGUSLy5leGEuYXBpX3NlcnZlcl9wYi5HZW5lcmF0ZVN5bnRoZXRpY1J1bGVSZXF1ZXN0GjAuZXhhLmFwaV9zZXJ2ZXJfcGIuR2VuZXJhdGVTeW50aGV0aWNSdWxlUmVzcG9uc2UiABJtChBHZXRVc2VyQWxsb3dsaXN0EiouZXhhLmFwaV9zZXJ2ZXJfcGIuR2V0VXNlckFsbG93bGlzdFJlcXVlc3QaKy5leGEuYXBpX3NlcnZlcl9wYi5HZXRVc2VyQWxsb3dsaXN0UmVzcG9uc2UiABJqCg9JbnNlcnRBbGxvd2xpc3QSKS5leGEuYXBpX3NlcnZlcl9wYi5JbnNlcnRBbGxvd2xpc3RSZXF1ZXN0GiouZXhhLmFwaV9zZXJ2ZXJfcGIuSW5zZXJ0QWxsb3dsaXN0UmVzcG9uc2UiABJqCg9EZWxldGVBbGxvd2xpc3QSKS5leGEuYXBpX3NlcnZlcl9wYi5EZWxldGVBbGxvd2xpc3RSZXF1ZXN0GiouZXhhLmFwaV9zZXJ2ZXJfcGIuRGVsZXRlQWxsb3dsaXN0UmVzcG9uc2UiABJhCgxHZXRBbGxvd2xpc3QSJi5leGEuYXBpX3NlcnZlcl9wYi5HZXRBbGxvd2xpc3RSZXF1ZXN0GicuZXhhLmFwaV9zZXJ2ZXJfcGIuR2V0QWxsb3dsaXN0UmVzcG9uc2UiABKFAQoYUmVnaXN0ZXJIeWJyaWREZXBsb3ltZW50EjIuZXhhLmFwaV9zZXJ2ZXJfcGIuUmVnaXN0ZXJIeWJyaWREZXBsb3ltZW50UmVxdWVzdBozLmV4YS5hcGlfc2VydmVyX3BiLlJlZ2lzdGVySHlicmlkRGVwbG95bWVudFJlc3BvbnNlIgASlwEKHkNyZWF0ZUh5YnJpZERlcGxveW1lbnRJbnRlcm5hbBI4LmV4YS5hcGlfc2VydmVyX3BiLkNyZWF0ZUh5YnJpZERlcGxveW1lbnRJbnRlcm5hbFJlcXVlc3QaOS5leGEuYXBpX3NlcnZlcl9wYi5DcmVhdGVIeWJyaWREZXBsb3ltZW50SW50ZXJuYWxSZXNwb25zZSIAEpcBCh5SZW1vdmVIeWJyaWREZXBsb3ltZW50SW50ZXJuYWwSOC5leGEuYXBpX3NlcnZlcl9wYi5SZW1vdmVIeWJyaWREZXBsb3ltZW50SW50ZXJuYWxSZXF1ZXN0GjkuZXhhLmFwaV9zZXJ2ZXJfcGIuUmVtb3ZlSHlicmlkRGVwbG95bWVudEludGVybmFsUmVzcG9uc2UiABKRAQocR2V0SHlicmlkRGVwbG95bWVudHNJbnRlcm5hbBI2LmV4YS5hcGlfc2VydmVyX3BiLkdldEh5YnJpZERlcGxveW1lbnRzSW50ZXJuYWxSZXF1ZXN0GjcuZXhhLmFwaV9zZXJ2ZXJfcGIuR2V0SHlicmlkRGVwbG95bWVudHNJbnRlcm5hbFJlc3BvbnNlIgASjgEKG0NoZWNrSHlicmlkRGVwbG95bWVudFN0YXR1cxI1LmV4YS5hcGlfc2VydmVyX3BiLkNoZWNrSHlicmlkRGVwbG95bWVudFN0YXR1c1JlcXVlc3QaNi5leGEuYXBpX3NlcnZlcl9wYi5DaGVja0h5YnJpZERlcGxveW1lbnRTdGF0dXNSZXNwb25zZSIAEnkKFExvZ0NvbXBsZXRpb25zSHlicmlkEi4uZXhhLmFwaV9zZXJ2ZXJfcGIuTG9nQ29tcGxldGlvbnNIeWJyaWRSZXF1ZXN0Gi8uZXhhLmFwaV9zZXJ2ZXJfcGIuTG9nQ29tcGxldGlvbnNIeWJyaWRSZXNwb25zZSIAEnAKEUxvZ0ZlZWRiYWNrSHlicmlkEisuZXhhLmFwaV9zZXJ2ZXJfcGIuTG9nRmVlZGJhY2tIeWJyaWRSZXF1ZXN0GiwuZXhhLmFwaV9zZXJ2ZXJfcGIuTG9nRmVlZGJhY2tIeWJyaWRSZXNwb25zZSIAEmQKDUxvZ0NoYXRIeWJyaWQSJy5leGEuYXBpX3NlcnZlcl9wYi5Mb2dDaGF0SHlicmlkUmVxdWVzdBooLmV4YS5hcGlfc2VydmVyX3BiLkxvZ0NoYXRIeWJyaWRSZXNwb25zZSIAElgKCUdldFN0YXR1cxIjLmV4YS5hcGlfc2VydmVyX3BiLkdldFN0YXR1c1JlcXVlc3QaJC5leGEuYXBpX3NlcnZlcl9wYi5HZXRTdGF0dXNSZXNwb25zZSIAEn8KFkdldENhc2NhZGVNb2RlbENvbmZpZ3MSMC5leGEuYXBpX3NlcnZlcl9wYi5HZXRDYXNjYWRlTW9kZWxDb25maWdzUmVxdWVzdBoxLmV4YS5hcGlfc2VydmVyX3BiLkdldENhc2NhZGVNb2RlbENvbmZpZ3NSZXNwb25zZSIAEoIBChZHZXRDb21tYW5kTW9kZWxDb25maWdzEjAuZXhhLmFwaV9zZXJ2ZXJfcGIuR2V0Q29tbWFuZE1vZGVsQ29uZmlnc1JlcXVlc3QaMS5leGEuYXBpX3NlcnZlcl9wYi5HZXRDb21tYW5kTW9kZWxDb25maWdzUmVzcG9uc2UiA4gCARJ8ChVHZXRNY3BTZXJ2ZXJUZW1wbGF0ZXMSLy5leGEuYXBpX3NlcnZlcl9wYi5HZXRNY3BTZXJ2ZXJUZW1wbGF0ZXNSZXF1ZXN0GjAuZXhhLmFwaV9zZXJ2ZXJfcGIuR2V0TWNwU2VydmVyVGVtcGxhdGVzUmVzcG9uc2UiABKCAQoXR2V0VW5sZWFzaENvbnRleHRGaWVsZHMSMS5leGEuYXBpX3NlcnZlcl9wYi5HZXRVbmxlYXNoQ29udGV4dEZpZWxkc1JlcXVlc3QaMi5leGEuYXBpX3NlcnZlcl9wYi5HZXRVbmxlYXNoQ29udGV4dEZpZWxkc1Jlc3BvbnNlIgASnQEKIFJlY29yZFRyYWplY3RvcnlTZWdtZW50QW5hbHl0aWNzEjouZXhhLmFwaV9zZXJ2ZXJfcGIuUmVjb3JkVHJhamVjdG9yeVNlZ21lbnRBbmFseXRpY3NSZXF1ZXN0GjsuZXhhLmFwaV9zZXJ2ZXJfcGIuUmVjb3JkVHJhamVjdG9yeVNlZ21lbnRBbmFseXRpY3NSZXNwb25zZSIAEpQBCh1SZWNvcmRGdWxsVHJhamVjdG9yeUFuYWx5dGljcxI3LmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZEZ1bGxUcmFqZWN0b3J5QW5hbHl0aWNzUmVxdWVzdBo4LmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZEZ1bGxUcmFqZWN0b3J5QW5hbHl0aWNzUmVzcG9uc2UiABKUAQodUmVjb3JkVHJhamVjdG9yeVNlZ21lbnRFdmVudHMSNy5leGEuYXBpX3NlcnZlcl9wYi5SZWNvcmRUcmFqZWN0b3J5U2VnbWVudEV2ZW50c1JlcXVlc3QaOC5leGEuYXBpX3NlcnZlcl9wYi5SZWNvcmRUcmFqZWN0b3J5U2VnbWVudEV2ZW50c1Jlc3BvbnNlIgASfwoWU3VwcG9ydHNSZW1vdGVJbmRleGluZxIwLmV4YS5hcGlfc2VydmVyX3BiLlN1cHBvcnRzUmVtb3RlSW5kZXhpbmdSZXF1ZXN0GjEuZXhhLmFwaV9zZXJ2ZXJfcGIuU3VwcG9ydHNSZW1vdGVJbmRleGluZ1Jlc3BvbnNlIgASbQoQR2V0TW9kZWxTdGF0dXNlcxIqLmV4YS5hcGlfc2VydmVyX3BiLkdldE1vZGVsU3RhdHVzZXNSZXF1ZXN0GisuZXhhLmFwaV9zZXJ2ZXJfcGIuR2V0TW9kZWxTdGF0dXNlc1Jlc3BvbnNlIgASZAoNR2V0TW9kZWxJbmZvcxInLmV4YS5hcGlfc2VydmVyX3BiLkdldE1vZGVsSW5mb3NSZXF1ZXN0GiguZXhhLmFwaV9zZXJ2ZXJfcGIuR2V0TW9kZWxJbmZvc1Jlc3BvbnNlIgASdgoTR2V0RGVwbG95bWVudENvbmZpZxItLmV4YS5hcGlfc2VydmVyX3BiLkdldERlcGxveW1lbnRDb25maWdSZXF1ZXN0Gi4uZXhhLmFwaV9zZXJ2ZXJfcGIuR2V0RGVwbG95bWVudENvbmZpZ1Jlc3BvbnNlIgASfwoWVXBzZXJ0RGVwbG95bWVudENvbmZpZxIwLmV4YS5hcGlfc2VydmVyX3BiLlVwc2VydERlcGxveW1lbnRDb25maWdSZXF1ZXN0GjEuZXhhLmFwaV9zZXJ2ZXJfcGIuVXBzZXJ0RGVwbG95bWVudENvbmZpZ1Jlc3BvbnNlIgAScwoSUmVjb3JkQ2FzY2FkZVVzYWdlEiwuZXhhLmFwaV9zZXJ2ZXJfcGIuUmVjb3JkQ2FzY2FkZVVzYWdlUmVxdWVzdBotLmV4YS5hcGlfc2VydmVyX3BiLlJlY29yZENhc2NhZGVVc2FnZVJlc3BvbnNlIgASiAEKGUFwcGx5VHJhamVjdG9yeUhldXJpc3RpY3MSMy5leGEuYXBpX3NlcnZlcl9wYi5BcHBseVRyYWplY3RvcnlIZXVyaXN0aWNzUmVxdWVzdBo0LmV4YS5hcGlfc2VydmVyX3BiLkFwcGx5VHJhamVjdG9yeUhldXJpc3RpY3NSZXNwb25zZSIAEnYKE0dldFdlYlNlYXJjaFJlc3VsdHMSLS5leGEuYXBpX3NlcnZlcl9wYi5HZXRXZWJTZWFyY2hSZXN1bHRzUmVxdWVzdBouLmV4YS5hcGlfc2VydmVyX3BiLkdldFdlYlNlYXJjaFJlc3VsdHNSZXNwb25zZSIAEnAKEUdldFdlYkRvY3NPcHRpb25zEisuZXhhLmFwaV9zZXJ2ZXJfcGIuR2V0V2ViRG9jc09wdGlvbnNSZXF1ZXN0GiwuZXhhLmFwaV9zZXJ2ZXJfcGIuR2V0V2ViRG9jc09wdGlvbnNSZXNwb25zZSIAEnkKFEdldFdlYlNlYXJjaFJlZGlyZWN0Ei4uZXhhLmFwaV9zZXJ2ZXJfcGIuR2V0V2ViU2VhcmNoUmVkaXJlY3RSZXF1ZXN0Gi8uZXhhLmFwaV9zZXJ2ZXJfcGIuR2V0V2ViU2VhcmNoUmVkaXJlY3RSZXNwb25zZSIAEm0KEEdldFRyYW5zY3JpcHRpb24SKi5leGEuYXBpX3NlcnZlcl9wYi5HZXRUcmFuc2NyaXB0aW9uUmVxdWVzdBorLmV4YS5hcGlfc2VydmVyX3BiLkdldFRyYW5zY3JpcHRpb25SZXNwb25zZSIAEnMKEkdldEltYWdlR2VuZXJhdGlvbhIsLmV4YS5hcGlfc2VydmVyX3BiLkdldEltYWdlR2VuZXJhdGlvblJlcXVlc3QaLS5leGEuYXBpX3NlcnZlcl9wYi5HZXRJbWFnZUdlbmVyYXRpb25SZXNwb25zZSIAEnkKFFJlZ2lzdGVyT2lkY1Byb3ZpZGVyEi4uZXhhLmFwaV9zZXJ2ZXJfcGIuUmVnaXN0ZXJPaWRjUHJvdmlkZXJSZXF1ZXN0Gi8uZXhhLmFwaV9zZXJ2ZXJfcGIuUmVnaXN0ZXJPaWRjUHJvdmlkZXJSZXNwb25zZSIAEnkKFEdldFRlYW1PaWRjUHJvdmlkZXJzEi4uZXhhLmFwaV9zZXJ2ZXJfcGIuR2V0VGVhbU9pZGNQcm92aWRlcnNSZXF1ZXN0Gi8uZXhhLmFwaV9zZXJ2ZXJfcGIuR2V0VGVhbU9pZGNQcm92aWRlcnNSZXNwb25zZSIAEnYKE0dldEFsbE9pZGNQcm92aWRlcnMSLS5leGEuYXBpX3NlcnZlcl9wYi5HZXRBbGxPaWRjUHJvdmlkZXJzUmVxdWVzdBouLmV4YS5hcGlfc2VydmVyX3BiLkdldEFsbE9pZGNQcm92aWRlcnNSZXNwb25zZSIAEnMKEkRlbGV0ZU9pZGNQcm92aWRlchIsLmV4YS5hcGlfc2VydmVyX3BiLkRlbGV0ZU9pZGNQcm92aWRlclJlcXVlc3QaLS5leGEuYXBpX3NlcnZlcl9wYi5EZWxldGVPaWRjUHJvdmlkZXJSZXNwb25zZSIAEoIBChdHZXRPaWRjQXV0aG9yaXphdGlvblVybBIxLmV4YS5hcGlfc2VydmVyX3BiLkdldE9pZGNBdXRob3JpemF0aW9uVXJsUmVxdWVzdBoyLmV4YS5hcGlfc2VydmVyX3BiLkdldE9pZGNBdXRob3JpemF0aW9uVXJsUmVzcG9uc2UiABJtChBFeGNoYW5nZU9pZGNDb2RlEiouZXhhLmFwaV9zZXJ2ZXJfcGIuRXhjaGFuZ2VPaWRjQ29kZVJlcXVlc3QaKy5leGEuYXBpX3NlcnZlcl9wYi5FeGNoYW5nZU9pZGNDb2RlUmVzcG9uc2UiABJtChBSZWZyZXNoT2lkY1Rva2VuEiouZXhhLmFwaV9zZXJ2ZXJfcGIuUmVmcmVzaE9pZGNUb2tlblJlcXVlc3QaKy5leGEuYXBpX3NlcnZlcl9wYi5SZWZyZXNoT2lkY1Rva2VuUmVzcG9uc2UiABKQAQobQ3JlYXRlVHJhamVjdG9yeVNoYXJlU3RyZWFtEjUuZXhhLmFwaV9zZXJ2ZXJfcGIuQ3JlYXRlVHJhamVjdG9yeVNoYXJlU3RyZWFtUmVxdWVzdBo2LmV4YS5hcGlfc2VydmVyX3BiLkNyZWF0ZVRyYWplY3RvcnlTaGFyZVN0cmVhbVJlc3BvbnNlIgAoARJ5ChRGZXRjaFRyYWplY3RvcnlTaGFyZRIuLmV4YS5hcGlfc2VydmVyX3BiLkZldGNoVHJhamVjdG9yeVNoYXJlUmVxdWVzdBovLmV4YS5hcGlfc2VydmVyX3BiLkZldGNoVHJhamVjdG9yeVNoYXJlUmVzcG9uc2UiABJ8ChVEZWxldGVUcmFqZWN0b3J5U2hhcmUSLy5leGEuYXBpX3NlcnZlcl9wYi5EZWxldGVUcmFqZWN0b3J5U2hhcmVSZXF1ZXN0GjAuZXhhLmFwaV9zZXJ2ZXJfcGIuRGVsZXRlVHJhamVjdG9yeVNoYXJlUmVzcG9uc2UiABKLAQoaRmV0Y2hUcmFqZWN0b3J5U2hhcmVCeVVzZXISNC5leGEuYXBpX3NlcnZlcl9wYi5GZXRjaFRyYWplY3RvcnlTaGFyZUJ5VXNlclJlcXVlc3QaNS5leGEuYXBpX3NlcnZlcl9wYi5GZXRjaFRyYWplY3RvcnlTaGFyZUJ5VXNlclJlc3BvbnNlIgASagoPR2V0Q2FzY2FkZU51eGVzEikuZXhhLmFwaV9zZXJ2ZXJfcGIuR2V0Q2FzY2FkZU51eGVzUmVxdWVzdBoqLmV4YS5hcGlfc2VydmVyX3BiLkdldENhc2NhZGVOdXhlc1Jlc3BvbnNlIgASkQEKHElzQ29udmVyc2F0aW9uU2hhcmluZ0Jsb2NrZWQSNi5leGEuYXBpX3NlcnZlcl9wYi5Jc0NvbnZlcnNhdGlvblNoYXJpbmdCbG9ja2VkUmVxdWVzdBo3LmV4YS5hcGlfc2VydmVyX3BiLklzQ29udmVyc2F0aW9uU2hhcmluZ0Jsb2NrZWRSZXNwb25zZSIAEmYKDVN0cmVhbWluZ1Rlc3QSJy5leGEuYXBpX3NlcnZlcl9wYi5TdHJlYW1pbmdUZXN0UmVxdWVzdBooLmV4YS5hcGlfc2VydmVyX3BiLlN0cmVhbWluZ1Rlc3RSZXNwb25zZSIAMAFCGPICFU9QRU5fVE9fT1BBUVVFX0hZQlJJRGIGcHJvdG8z",
    [
      file_google_internal_cloud_code_v1internal_credits,
      file_google_protobuf_timestamp,
      geminiCoderTrajectoryPb.file_third_party_gemini_coder_proto_trajectory,
      file_third_party_jetski_analytics_pb_analytics,
      file_third_party_jetski_chat_pb_chat,
      codeiumCommonPb.file_third_party_jetski_codeium_common_pb_codeium_common,
      file_third_party_jetski_context_module_pb_context_module,
      cortexPb.file_third_party_jetski_cortex_pb_cortex,
      file_third_party_jetski_cortex_pb_custom_extensions,
      jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
      file_third_party_jetski_prompt_pb_prompt,
    ]
  );
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 0);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 1);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 2);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 3);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 4);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 5);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 6);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 7);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 8);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 9);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 10);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 11);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 12);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 13);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 14);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 15);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 16);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 17);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 18);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 19);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 20);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 21);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 22);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 23);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 24);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 25);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 26);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 27);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 28);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 29);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 30);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 31);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 32);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 33);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 34);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 35);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 36);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 37);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 38);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 39);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 40);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 41);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 42);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 43);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 44);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 45);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 46);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 47);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 48);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 49);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 50);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 51);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 52);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 53);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 54);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 55);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 56);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 57);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 58);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 59);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 60);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 61);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 62);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 63);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 64);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 65);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 66);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 67);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 68);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 69);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 70);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 71);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 72);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 73);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 74);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 75);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 76);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 77);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 78);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 79);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 80);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 81);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 82);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 83);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 84);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 85);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 86);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 87);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 88);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 89);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 90);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 91);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 92);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 93);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 94);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 95);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 96);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 97);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 98);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 99);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 100);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 101);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 102);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 103);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 104);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 105);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 106);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 107);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 108);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 109);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 110);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 111);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 112);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 113);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 114);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 115);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 116);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 117);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 118);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 119);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 120);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 121);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 122);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 123);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 124);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 125);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 126);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 127);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 128);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 129);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 130);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 131);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 132);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 133);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 134);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 135);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 136);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 137);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 138);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 139);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 140);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 141);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 142);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 143);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 144);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 145);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 146);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 147);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 148);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 149);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 150);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 151);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 152);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 153);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 154);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 155);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 156);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 157);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 158);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 159);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 160);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 161);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 162);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 163);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 164);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 165);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 166);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 167);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 168);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 169);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 170);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 171);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 172);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 173);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 174);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 175);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 176);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 177);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 178);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 179);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 180);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 181);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 182);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 183);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 184);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 185);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 186);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 187);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 188);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 189);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 190);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 191);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 192);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 193);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 194);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 195);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 196);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 197);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 198);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 199);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 200);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 201);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 202);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 203);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 204);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 205);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 206);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 207);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 208);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 209);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 210);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 211);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 212);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 213);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 214);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 215);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 216);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 217);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 218);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 219);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 220);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 221);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 222);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 223);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 223, 0);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 223, 1);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 224);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 225);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 226);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 227);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 228);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 229);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 230);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 231);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 232);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 233);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 234);
  messageDesc(file_third_party_jetski_api_server_pb_api_server, 235);
  enumDesc(file_third_party_jetski_api_server_pb_api_server, 0);
  enumDesc(file_third_party_jetski_api_server_pb_api_server, 1);
  enumDesc(file_third_party_jetski_api_server_pb_api_server, 2);
  enumDesc(file_third_party_jetski_api_server_pb_api_server, 3);
  enumDesc(file_third_party_jetski_api_server_pb_api_server, 4);
  enumDesc(file_third_party_jetski_api_server_pb_api_server, 5);
  enumDesc(file_third_party_jetski_api_server_pb_api_server, 6);
  file_google_internal_cloud_code_v1internal_jetski_service = fileDesc(
    "Cjpnb29nbGUvaW50ZXJuYWwvY2xvdWQvY29kZS92MWludGVybmFsL2pldHNraV9zZXJ2aWNlLnByb3RvEiVnb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsIicKJVByb3Zpc2lvbkNvbnZlcnNhdGlvbkJ1bmRsZURpclJlcXVlc3QiRQomUHJvdmlzaW9uQ29udmVyc2F0aW9uQnVuZGxlRGlyUmVzcG9uc2USGwoKYnVuZGxlX2RpchgBIAEoCUIHoKDwmAHnByIbChlHZXRCdW5kbGVXcml0ZU1pbnRSZXF1ZXN0IpwBChpHZXRCdW5kbGVXcml0ZU1pbnRSZXNwb25zZRIbCgpidW5kbGVfZGlyGAEgASgJQgegoPCYAecHEiIKEWJ1bmRsZV93cml0ZV9taW50GAIgASgMQgegoPCYAecHEj0KEG1pbnRfZXhwaXJ5X3RpbWUYAyABKAsyGi5nb29nbGUucHJvdG9idWYuVGltZXN0YW1wQgegoPCYAecHImoKFlNldFVzZXJTZXR0aW5nc1JlcXVlc3QSUAoNdXNlcl9zZXR0aW5ncxgBIAEoCzIzLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuVXNlclNldHRpbmdzQgTiQQEBImUKF1NldFVzZXJTZXR0aW5nc1Jlc3BvbnNlEkoKDXVzZXJfc2V0dGluZ3MYASABKAsyMy5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLlVzZXJTZXR0aW5ncyKeAgoMVXNlclNldHRpbmdzEh8KEXRlbGVtZXRyeV9lbmFibGVkGAEgASgIQgTiQQEBEjEKI3VzZXJfZGF0YV9jb2xsZWN0aW9uX2ZvcmNlX2Rpc2FibGVkGAIgASgIQgTiQQEBEiYKGG1hcmtldGluZ19lbWFpbHNfZW5hYmxlZBgDIAEoCEIE4kEBARIxChdjb25zdW1lcl90ZXJtc19hY2NlcHRlZBgEIAEoCEIL4kEBAaCg8JgB7F1IAIgBARIsChJnY3BfdGVybXNfYWNjZXB0ZWQYBSABKAhCC+JBAQGgoPCYAexdSAGIAQFCGgoYX2NvbnN1bWVyX3Rlcm1zX2FjY2VwdGVkQhUKE19nY3BfdGVybXNfYWNjZXB0ZWQiNAoURmV0Y2hVc2VySW5mb1JlcXVlc3QSHAoHcHJvamVjdBgBIAEoCUIL4kEBAaCg8JgB1wgiuwEKFUZldGNoVXNlckluZm9SZXNwb25zZRJKCg11c2VyX3NldHRpbmdzGAYgASgLMjMuZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5Vc2VyU2V0dGluZ3MSGgoJdXNlcl90YWdzGAcgAygJQgegoPCYAecHEhwKC3JlZ2lvbl9jb2RlGAggASgJQgegoPCYAaQNSgQIARACSgQIAhADSgQIAxAESgQIBBAFSgQIBRAGIl4KFUdldEFnZW50UGx1Z2luUmVxdWVzdBJFCgRuYW1lGAEgASgJQjfiQQEC+kEpCidjbG91ZGNvZGUtcGEuZ29vZ2xlYXBpcy5jb20vQWdlbnRQbHVnaW6goPCYAecHImkKF0xpc3RBZ2VudFBsdWdpbnNSZXF1ZXN0EhsKBmZpbHRlchgBIAEoCUIL4kEBAaCg8JgB7Q4SFwoJcGFnZV9zaXplGAIgASgFQgTiQQEBEhgKCnBhZ2VfdG9rZW4YAyABKAlCBOJBAQEifgoYTGlzdEFnZW50UGx1Z2luc1Jlc3BvbnNlEkkKDWFnZW50X3BsdWdpbnMYASADKAsyMi5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLkFnZW50UGx1Z2luEhcKD25leHRfcGFnZV90b2tlbhgCIAEoCSJzCiFMaXN0QnVpbGRXaXRoR29vZ2xlUGx1Z2luc1JlcXVlc3QSGwoGZmlsdGVyGAEgASgJQgviQQEBoKDwmAHtDhIXCglwYWdlX3NpemUYAiABKAVCBOJBAQESGAoKcGFnZV90b2tlbhgDIAEoCUIE4kEBASKeAQoiTGlzdEJ1aWxkV2l0aEdvb2dsZVBsdWdpbnNSZXNwb25zZRJfChlidWlsZF93aXRoX2dvb2dsZV9wbHVnaW5zGAEgAygLMjwuZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5CdWlsZFdpdGhHb29nbGVQbHVnaW4SFwoPbmV4dF9wYWdlX3Rva2VuGAIgASgJImkKF0xpc3RDYXNjYWRlTnV4ZXNSZXF1ZXN0EhsKBmZpbHRlchgBIAEoCUIL4kEBAaCg8JgB7Q4SFwoJcGFnZV9zaXplGAIgASgFQgTiQQEBEhgKCnBhZ2VfdG9rZW4YAyABKAlCBOJBAQEifQoYTGlzdENhc2NhZGVOdXhlc1Jlc3BvbnNlEkgKDWNhc2NhZGVfbnV4ZXMYASADKAsyMS5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLkNhc2NhZGVOdXgSFwoPbmV4dF9wYWdlX3Rva2VuGAIgASgJIk4KGUxpc3RXZWJEb2NzT3B0aW9uc1JlcXVlc3QSFwoJcGFnZV9zaXplGAEgASgFQgTiQQEBEhgKCnBhZ2VfdG9rZW4YAiABKAlCBOJBAQEihQEKGkxpc3RXZWJEb2NzT3B0aW9uc1Jlc3BvbnNlEk4KEHdlYl9kb2NzX29wdGlvbnMYASADKAsyNC5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLldlYkRvY3NPcHRpb24SFwoPbmV4dF9wYWdlX3Rva2VuGAIgASgJIi8KEVJld3JpdGVVcmlSZXF1ZXN0EhoKDG9yaWdpbmFsX3VyaRgBIAEoCUIE4kEBAiIzChJSZXdyaXRlVXJpUmVzcG9uc2USHQoMcmVkaXJlY3RfdXJpGAEgASgJQgegoPCYAecHIpsBCg1XZWJEb2NzT3B0aW9uEhYKBWxhYmVsGAEgASgJQgegoPCYAecHEhIKCGRvY3NfdXJpGAIgASgJSAASHAoSZG9jc19zZWFyY2hfZG9tYWluGAMgASgJSAASGQoIc3lub255bXMYBCADKAlCB6Cg8JgB5wcSHAoLaXNfZmVhdHVyZWQYBSABKAhCB6Cg8JgB5wdCBwoFdmFsdWUilwEKEVdlYlNlYXJjaFJlZGlyZWN0Eh4KDXNlYXJjaF9kb21haW4YASABKAlCB6Cg8JgB5wcSHwoOcmVkaXJlY3RfcGF0aHMYAiADKAlCB6Cg8JgB5wcSIgoRbGxtc19mdWxsX3R4dF91cmkYAyABKAlCB6Cg8JgB5wcSHQoMbGxtc190eHRfdXJpGAQgASgJQgegoPCYAecHIpAFCgtBZ2VudFBsdWdpbhIZCgRuYW1lGAEgASgJQgviQQEIoKDwmAHnBxIgCgN1aWQYAiABKAlCE+JBAQOgoPCYAecH4ozP1wgCCAESFQoEbGluaxgDIAEoCUIHoKDwmAHnBxIcCgtkZXNjcmlwdGlvbhgEIAEoCUIHoKDwmAHnBxJOCgVsb2NhbBgJIAEoCzI9Lmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuQWdlbnRQbHVnaW5Mb2NhbENvbmZpZ0gAElAKBnJlbW90ZRgKIAEoCzI+Lmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuQWdlbnRQbHVnaW5SZW1vdGVDb25maWdIABIjChJpbnN0YWxsYXRpb25fY291bnQYBiABKANCB6Cg8JgB5wcSHAoLdHJ1c3RfbGV2ZWwYByABKAlCB6Cg8JgB5wcSFwoGcmVhZG1lGAggASgJQgegoPCYAecHElUKDG9hdXRoX2NvbmZpZxgLIAEoCzI9Lmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuQWdlbnRQbHVnaW5PQXV0aENvbmZpZ0gBEiAKD2FsbG93ZWRfb3JpZ2lucxgMIAMoCUIHoKDwmAHnBxIZCghsb2dvX3VyaRgNIAEoCUIHoKDwmAHnBzpk6kFhCidjbG91ZGNvZGUtcGEuZ29vZ2xlYXBpcy5jb20vQWdlbnRQbHVnaW4SG2FnZW50UGx1Z2lucy97YWdlbnRfcGx1Z2lufSoMYWdlbnRQbHVnaW5zMgthZ2VudFBsdWdpbkIPCg1jb25maWd1cmF0aW9uQgYKBGF1dGgiowMKFkFnZW50UGx1Z2luT0F1dGhDb25maWcSGgoJY2xpZW50X2lkGAEgASgJQgegoPCYAecHEhcKBnNjb3BlcxgCIAMoCUIHoKDwmAHnBxIeCg1hdXRob3JpemVfdXJsGAMgASgJQgegoPCYAecHEhoKCXRva2VuX3VybBgEIAEoCUIHoKDwmAHnBxIdCgxyZWRpcmVjdF91cmkYBSABKAlCB6Cg8JgB5wcSHgoNY2xpZW50X3NlY3JldBgGIAEoCUIHoKDwmAHnBxIbCgpyZXZva2VfdXJsGAcgASgJQgegoPCYAecHEhwKC2luc3RhbGxfdXJsGAggASgJQgegoPCYAecHEmsKC2F1dGhfcGFyYW1zGAkgAygLMk0uZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5BZ2VudFBsdWdpbk9BdXRoQ29uZmlnLkF1dGhQYXJhbXNFbnRyeUIHoKDwmAHnBxoxCg9BdXRoUGFyYW1zRW50cnkSCwoDa2V5GAEgASgJEg0KBXZhbHVlGAIgASgJOgI4ASI0Cg1HU3RhdGljU291cmNlEhUKBGxpbmsYASABKAlCB6Cg8JgB5wdKBAgCEANSBnNoYTI1NiIsCg1Hb29nbGUzU291cmNlEhsKCmRlcG90X3BhdGgYASABKAlCB6Cg8JgB7A4i2AQKFUJ1aWxkV2l0aEdvb2dsZVBsdWdpbhJCCgZwbHVnaW4YASABKAsyMi5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLkFnZW50UGx1Z2luEkcKB2dzdGF0aWMYAyABKAsyNC5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLkdTdGF0aWNTb3VyY2VIABJHCgdnb29nbGUzGAUgASgLMjQuZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5Hb29nbGUzU291cmNlSAASbAoMdmVyc2lvbl9zaGFzGAQgAygLMk0uZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5CdWlsZFdpdGhHb29nbGVQbHVnaW4uVmVyc2lvblNoYXNFbnRyeUIHoKDwmAHnBxJkCgp2aXNpYmlsaXR5GAYgASgOMkcuZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5CdWlsZFdpdGhHb29nbGVQbHVnaW4uVmlzaWJpbGl0eUIHoKDwmAHnBxoyChBWZXJzaW9uU2hhc0VudHJ5EgsKA2tleRgBIAEoCRINCgV2YWx1ZRgCIAEoCToCOAEiSQoKVmlzaWJpbGl0eRIaChZWSVNJQklMSVRZX1VOU1BFQ0lGSUVEEAASCgoGUFVCTElDEAESEwoPR09PR0xFX0lOVEVSTkFMEAJCCAoGc291cmNlSgQIAhADUgZzaGEyNTYi7AEKFkFnZW50UGx1Z2luTG9jYWxDb25maWcSZgoIY29tbWFuZHMYASADKAsySy5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLkFnZW50UGx1Z2luTG9jYWxDb25maWcuQ29tbWFuZHNFbnRyeUIHoKDwmAHnBxpqCg1Db21tYW5kc0VudHJ5EgsKA2tleRgBIAEoCRJICgV2YWx1ZRgCIAEoCzI5Lmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuQWdlbnRQbHVnaW5Db21tYW5kOgI4ASKKAQoXQWdlbnRQbHVnaW5SZW1vdGVDb25maWcSXwoPcmVtb3RlX3RlbXBsYXRlGAIgASgLMkYuZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5BZ2VudFBsdWdpblJlbW90ZUNvbmZpZ1RlbXBsYXRlSgQIARACUghjb21tYW5kcyKCAgofQWdlbnRQbHVnaW5SZW1vdGVDb25maWdUZW1wbGF0ZRIbCgpzZXJ2ZXJfdXJsGAEgASgJQgegoPCYAecHEm0KB2hlYWRlcnMYAiADKAsyUy5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLkFnZW50UGx1Z2luUmVtb3RlQ29uZmlnVGVtcGxhdGUuSGVhZGVyc0VudHJ5QgegoPCYAecHEiMKEmF1dGhfcHJvdmlkZXJfdHlwZRgDIAEoCUIHoKDwmAHnBxouCgxIZWFkZXJzRW50cnkSCwoDa2V5GAEgASgJEg0KBXZhbHVlGAIgASgJOgI4ASLHAQoSQWdlbnRQbHVnaW5Db21tYW5kElsKEGNvbW1hbmRfdGVtcGxhdGUYASABKAsyQS5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLkFnZW50UGx1Z2luQ29tbWFuZFRlbXBsYXRlElQKCXZhcmlhYmxlcxgCIAMoCzJBLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuQWdlbnRQbHVnaW5Db21tYW5kVmFyaWFibGUi2wEKGkFnZW50UGx1Z2luQ29tbWFuZFRlbXBsYXRlEhgKB2NvbW1hbmQYASABKAlCB6Cg8JgB5wcSFQoEYXJncxgCIAMoCUIHoKDwmAHnBxJgCgNlbnYYAyADKAsySi5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLkFnZW50UGx1Z2luQ29tbWFuZFRlbXBsYXRlLkVudkVudHJ5QgegoPCYAecHGioKCEVudkVudHJ5EgsKA2tleRgBIAEoCRINCgV2YWx1ZRgCIAEoCToCOAEigAEKGkFnZW50UGx1Z2luQ29tbWFuZFZhcmlhYmxlEhUKBG5hbWUYASABKAlCB6Cg8JgB5wcSFgoFdGl0bGUYAiABKAlCB6Cg8JgB5wcSHAoLZGVzY3JpcHRpb24YAyABKAlCB6Cg8JgB5wcSFQoEbGluaxgEIAEoCUIHoKDwmAHnByKrCAoKQ2FzY2FkZU51eBILCgN1aWQYASABKAUSVAoIbG9jYXRpb24YAiABKA4yOS5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLkNhc2NhZGVOdXhMb2NhdGlvbkIHoKDwmAHnBxJJCgd0cmlnZ2VyGAMgASgOMjguZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5DYXNjYWRlTnV4VHJpZ2dlchIXCg9hbmFseXRpY3NfZXZlbnQYBCABKAkSFgoObGVhcm5fbW9yZV91cmkYByABKAkSEAoIcHJpb3JpdHkYCCABKAUSQwoEaWNvbhgKIAEoDjI1Lmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuQ2FzY2FkZU51eEljb24SHQoVcmVxdWlyZXNfaWRsZV9jYXNjYWRlGAsgASgIEhYKBXRpdGxlGAwgASgJQgegoPCYAecHEhoKBGJvZHkYDSABKAlCB6Cg8JgB5wdIAIgBARIfCglpbWFnZV91cmwYDiABKAlCB6Cg8JgB5wdIAYgBARIfCgl2aWRlb191cmwYDyABKAlCB6Cg8JgB5wdIAogBARJFCgZmaWx0ZXIYECABKAsyMC5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLk51eEZpbHRlckgDiAEBElkKFmF2YWlsYWJsZV9pbnRlcmFjdGlvbnMYESADKA4yOS5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLk5VWEludGVyYWN0aW9uVHlwZRIjChZsZWFybl9tb3JlX2J1dHRvbl90ZXh0GBIgASgJSASIAQESHQoQcHJpbWFyeV9jdGFfdGV4dBgTIAEoCUgFiAEBEh4KCGZpbGVfdXJsGBQgASgJQgegoPCYAecHSAaIAQESIgoMZmlsZV9jb250ZW50GBUgASgJQgegoPCYAecHSAeIAQESJQoPZzFfcmVkaXJlY3RfdXJsGBYgASgJQgegoPCYAc4ISAiIAQESQgoHc2Vzc2lvbhgXIAEoDjIxLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuTnV4U2Vzc2lvbkIHCgVfYm9keUIMCgpfaW1hZ2VfdXJsQgwKCl92aWRlb191cmxCCQoHX2ZpbHRlckIZChdfbGVhcm5fbW9yZV9idXR0b25fdGV4dEITChFfcHJpbWFyeV9jdGFfdGV4dEILCglfZmlsZV91cmxCDwoNX2ZpbGVfY29udGVudEISChBfZzFfcmVkaXJlY3RfdXJsSgQIBRAGSgQIBhAHUgltYWluX3RleHRSFG9uX2hvdmVyX2V4cGxhbmF0aW9uIpkBChBOdXhWZXJzaW9uRmlsdGVyEiEKC21pbl92ZXJzaW9uGAEgASgJQgegoPCYAecHSACIAQESIQoLbWF4X3ZlcnNpb24YAiABKAlCB6Cg8JgB5wdIAYgBARIfCg5leGFjdF92ZXJzaW9ucxgDIAMoCUIHoKDwmAHnB0IOCgxfbWluX3ZlcnNpb25CDgoMX21heF92ZXJzaW9uIqsDCglOdXhGaWx0ZXISQQoHY2xpZW50cxgBIAMoDjIwLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuTnV4Q2xpZW50ElQKDnZlcnNpb25fZmlsdGVyGAIgASgLMjcuZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5OdXhWZXJzaW9uRmlsdGVySACIAQESGwoKc3ViY2xpZW50cxgDIAMoCUIHoKDwmAHnBxIbCgp1c2VyX3RpZXJzGAQgAygJQgegoPCYAecHEioKGXJlcXVpcmVkX2V4cGVyaW1lbnRfZmxhZ3MYBSADKAlCB6Cg8JgB5wcSJQoPZXhwaXJhdGlvbl9kYXRlGAYgASgJQgegoPCYAecHSAGIAQESMQobcmVxdWlyZWRfZzFfaW50ZXJ2ZW50aW9uX2lkGAcgASgJQgegoPCYAecHSAKIAQFCEQoPX3ZlcnNpb25fZmlsdGVyQhIKEF9leHBpcmF0aW9uX2RhdGVCHgocX3JlcXVpcmVkX2cxX2ludGVydmVudGlvbl9pZCLUAQoLSW50ZXJhY3Rpb24SUAoPbnV4X2ludGVyYWN0aW9uGAEgASgLMjUuZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5OVVhJbnRlcmFjdGlvbkgAEl8KF2cxX3JlZmVycmFsX2ludGVyYWN0aW9uGAIgASgLMjwuZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5HMVJlZmVycmFsSW50ZXJhY3Rpb25IAEISChBpbnRlcmFjdGlvbl9kYXRhIoEBCg5OVVhJbnRlcmFjdGlvbhIUCgZudXhfaWQYASABKAVCBOJBAQISWQoQaW50ZXJhY3Rpb25fdHlwZRgCIAEoDjI5Lmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuTlVYSW50ZXJhY3Rpb25UeXBlQgTiQQECIsoBChVHMVJlZmVycmFsSW50ZXJhY3Rpb24STwoHc3VyZmFjZRgBIAEoDjI4Lmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuRzFSZWZlcnJhbFN1cmZhY2VCBOJBAQISYAoQaW50ZXJhY3Rpb25fdHlwZRgCIAEoDjJALmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuRzFSZWZlcnJhbEludGVyYWN0aW9uVHlwZUIE4kEBAiJrChpSZWdpc3RlckludGVyYWN0aW9uUmVxdWVzdBJNCgtpbnRlcmFjdGlvbhgBIAEoCzIyLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuSW50ZXJhY3Rpb25CBOJBAQIiLgobUmVnaXN0ZXJJbnRlcmFjdGlvblJlc3BvbnNlEg8KB21lc3NhZ2UYASABKAkifwoOVGFiQ2hhdFJlcXVlc3QSLAoHcHJvamVjdBgBIAEoCUIb4kEBAqCg8JgBzAjC9ozcBAoaCFJFU09VUkNFEj8KB3JlcXVlc3QYAiABKAsyKC5leGEuYXBpX3NlcnZlcl9wYi5HZXRDaGF0TWVzc2FnZVJlcXVlc3RCBOJBAQIiTgoPVGFiQ2hhdFJlc3BvbnNlEjsKCHJlc3BvbnNlGAEgASgLMikuZXhhLmFwaV9zZXJ2ZXJfcGIuR2V0Q2hhdE1lc3NhZ2VSZXNwb25zZSI5ChdDaGVja1VybERlbnlsaXN0UmVxdWVzdBIeCgN1cmwYASABKAlCEeJBAQKgoPCYAaxN2Le3mQEDIi0KGENoZWNrVXJsRGVueWxpc3RSZXNwb25zZRIRCglpc19kZW5pZWQYASABKAgiOgoYQ2hlY2tVcmxBbnRpdmlydXNSZXF1ZXN0Eh4KA3VybBgBIAEoCUIR4kEBAqCg8JgBrE3Yt7eZAQMiPQoZQ2hlY2tVcmxBbnRpdmlydXNSZXNwb25zZRIQCghpc19jbGVhbhgBIAEoCBIOCgZyZWFzb24YAiABKAkiVAoQR2V0SGVhbHRoUmVxdWVzdBJACgRuYW1lGAEgASgJQjLiQQEC+kEkCiJjbG91ZGNvZGUtcGEuZ29vZ2xlYXBpcy5jb20vSGVhbHRooKDwmAHnByJkCgZIZWFsdGgSGQoEbmFtZRgBIAEoCUIL4kEBCKCg8JgB5wc6P+pBPAoiY2xvdWRjb2RlLXBhLmdvb2dsZWFwaXMuY29tL0hlYWx0aBIGaGVhbHRoKgZoZWFsdGgyBmhlYWx0aCKFAgogUmVjb3JkVHJhamVjdG9yeUFuYWx5dGljc1JlcXVlc3QSMQoKdHJhamVjdG9yeRgFIAEoCzIXLmdvb2dsZS5wcm90b2J1Zi5TdHJ1Y3RCBOJBAQISHgoQc3RhcnRfc3RlcF9pbmRleBgCIAEoBUIE4kEBAhIsCh5zdGFydF9nZW5lcmF0b3JfbWV0YWRhdGFfaW5kZXgYAyABKAVCBOJBAQISLwoIbWV0YWRhdGEYBiABKAsyFy5nb29nbGUucHJvdG9idWYuU3RydWN0QgTiQQECEiMKFW1lbmRlbF9leHBlcmltZW50X2lkcxgHIAMoBUIE4kEBAUoECAEQAkoECAQQBSIjCiFSZWNvcmRUcmFqZWN0b3J5QW5hbHl0aWNzUmVzcG9uc2UicwoaV3JpdGVUcmFqZWN0b3J5QUNMc1JlcXVlc3QSGwoNdHJhamVjdG9yeV9pZBgBIAEoCUIE4kEBAhIjChBhdHRyaWJ1dGVkX293bmVyGAIgASgJQgTiQQEBSACIAQFCEwoRX2F0dHJpYnV0ZWRfb3duZXIiHQobV3JpdGVUcmFqZWN0b3J5QUNMc1Jlc3BvbnNlIksKHEZldGNoRnJvbVRyYXdsZXJDYWNoZVJlcXVlc3QSEQoDdXJsGAEgASgJQgTiQQECEhgKCmxpdmVfZmV0Y2gYAiABKAhCBOJBAQEiOQodRmV0Y2hGcm9tVHJhd2xlckNhY2hlUmVzcG9uc2USGAoHY29udGVudBgBIAEoCUIHoKDwmAHnByJuChpCYXR0bGVNb2RlT3ZlcnJpZGVzUmVxdWVzdBIXCgltb2RlbF9pZHMYASADKAlCBOJBAQISHAoOYXV0b190cmlnZ2VyZWQYAiABKAhCBOJBAQISGQoLdHJpZ2dlcl90YWcYAyABKAlCBOJBAQEiyAEKG0JhdHRsZU1vZGVPdmVycmlkZXNSZXNwb25zZRIXCg9zaG91bGRfb3ZlcnJpZGUYASABKAgSGgoSb3ZlcnJpZGVfbW9kZWxfaWRzGAIgAygJElMKFm92ZXJyaWRlX21vZGVsX2RldGFpbHMYAyADKAsyMy5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLk1vZGVsRGV0YWlscxIfChdvdmVycmlkZV90cmFqZWN0b3J5X2lkcxgEIAMoCSKdAQocQmF0dGxlTW9kZUF1dG9UcmlnZ2VyUmVxdWVzdBJICh5sYXN0X2F1dG9fdHJpZ2dlcl9yZXF1ZXN0X3RpbWUYASABKAsyGi5nb29nbGUucHJvdG9idWYuVGltZXN0YW1wQgTiQQEBEhYKCG1vZGVsX2lkGAIgASgJQgTiQQECEhsKBnByb21wdBgDIAEoCUIL4kEBAaCg8JgB7A4iYgodQmF0dGxlTW9kZUF1dG9UcmlnZ2VyUmVzcG9uc2USFwoPdGFyZ2V0X2JhdHRsZV9uGAEgASgFEhMKC3RyaWdnZXJfdGFnGAIgASgJEhMKC2Jhbm5lcl90ZXh0GAMgASgJIn8KH1VwbG9hZFBlcmZvcm1hbmNlUHJvZmlsZVJlcXVlc3QSXAoTcGVyZm9ybWFuY2VfcHJvZmlsZRgBIAEoCzI5Lmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuUGVyZm9ybWFuY2VQcm9maWxlQgTiQQECIiIKIFVwbG9hZFBlcmZvcm1hbmNlUHJvZmlsZVJlc3BvbnNlIqEEChJQZXJmb3JtYW5jZVByb2ZpbGUSIgoNcHJvZmlsZV9ieXRlcxgBIAEoDEIL4kEBAqCg8JgB8RUSWgoMcHJvZmlsZV90eXBlGAIgASgOMj4uZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5QZXJmb3JtYW5jZVByb2ZpbGUuVHlwZUIE4kEBAhJlCg5jYXB0dXJlX3JlYXNvbhgDIAEoDjJHLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuUGVyZm9ybWFuY2VQcm9maWxlLkNhcHR1cmVSZWFzb25CBOJBAQESKAoOY2xpZW50X3ZlcnNpb24YBCABKAlCC+JBAQGgoPCYAfEVSACIAQESKAoOdXB0aW1lX3NlY29uZHMYBSABKANCC+JBAQGgoPCYAfEVSAGIAQEiPAoEVHlwZRIUChBUWVBFX1VOU1BFQ0lGSUVEEAASBwoDQ1BVEAESCAoESEVBUBACEgsKB1RIUkVBRFMQAyJsCg1DYXB0dXJlUmVhc29uEh4KGkNBUFRVUkVfUkVBU09OX1VOU1BFQ0lGSUVEEAASGwoXQ0FQVFVSRV9SRUFTT05fUEVSSU9ESUMQARIeChpDQVBUVVJFX1JFQVNPTl9ISUdIX01FTU9SWRACQhEKD19jbGllbnRfdmVyc2lvbkIRCg9fdXB0aW1lX3NlY29uZHMqigUKEkNhc2NhZGVOdXhMb2NhdGlvbhIkCiBDQVNDQURFX05VWF9MT0NBVElPTl9VTlNQRUNJRklFRBAAEiYKIkNBU0NBREVfTlVYX0xPQ0FUSU9OX0NBU0NBREVfSU5QVVQQARInCiNDQVNDQURFX05VWF9MT0NBVElPTl9NT0RFTF9TRUxFQ1RPUhACEiIKHkNBU0NBREVfTlVYX0xPQ0FUSU9OX1JVTEVTX1RBQhAEEiQKIENBU0NBREVfTlVYX0xPQ0FUSU9OX1JFVkVSVF9TVEVQEAYSIgoeQ0FTQ0FERV9OVVhfTE9DQVRJT05fUExBTl9NT0RFEAcSKAokQ0FTQ0FERV9OVVhfTE9DQVRJT05fV1JJVEVfQ0hBVF9NT0RFEAgSIAocQ0FTQ0FERV9OVVhfTE9DQVRJT05fVE9PTEJBUhAJEiwKKENBU0NBREVfTlVYX0xPQ0FUSU9OX01BTkFHRVJfQk9UVE9NX0xFRlQQChIyCi5DQVNDQURFX05VWF9MT0NBVElPTl9BUlRJRkFDVF9WSUVXX0JPVFRPTV9MRUZUEAsSKgomQ0FTQ0FERV9OVVhfTE9DQVRJT05fQ0hBVF9QQU5FTF9CQU5ORVIQDBInCiNDQVNDQURFX05VWF9MT0NBVElPTl9BTFdBWVNfTU9VTlRFRBANEiMKH0NBU0NBREVfTlVYX0xPQ0FUSU9OX1VJX1BMVUdJTlMQDhIlCiFDQVNDQURFX05VWF9MT0NBVElPTl9URVJNSU5BTF9UQUIQDxI0CjBDQVNDQURFX05VWF9MT0NBVElPTl9TRVJWSUNFX0FOTk9VTkNFTUVOVF9CQU5ORVIQECIECAMQAyIECAUQBSpfCgpOdXhTZXNzaW9uEhsKF05VWF9TRVNTSU9OX1VOU1BFQ0lGSUVEEAASGQoVTlVYX1NFU1NJT05fRklSU1RfUlVOEAESGQoVTlVYX1NFU1NJT05fUkVUVVJOSU5HEAIqegoOQ2FzY2FkZU51eEljb24SIAocQ0FTQ0FERV9OVVhfSUNPTl9VTlNQRUNJRklFRBAAEh8KG0NBU0NBREVfTlVYX0lDT05fV0VCX1NFQVJDSBABEiUKIUNBU0NBREVfTlVYX0lDT05fV0lORFNVUkZfQlJPV1NFUhACKu4GChFDYXNjYWRlTnV4VHJpZ2dlchIjCh9DQVNDQURFX05VWF9UUklHR0VSX1VOU1BFQ0lGSUVEEAASKgomQ0FTQ0FERV9OVVhfVFJJR0dFUl9QUk9EVUNFRF9DT0RFX0RJRkYQARIoCiRDQVNDQURFX05VWF9UUklHR0VSX09QRU5fQlJPV1NFUl9VUkwQAxIiCh5DQVNDQURFX05VWF9UUklHR0VSX1dFQl9TRUFSQ0gQBBI3CjNDQVNDQURFX05VWF9UUklHR0VSX01BTkFHRVJfUE9TVE9OQk9BUkRJTkdfQ09NUExFVEUQBRIwCixDQVNDQURFX05VWF9UUklHR0VSX01BTkFHRVJfQVJUSUZBQ1RfQ1JFQVRFRBAGEi8KK0NBU0NBREVfTlVYX1RSSUdHRVJfTUFOQUdFUl9BUlRJRkFDVF9PUEVORUQQBxIrCidDQVNDQURFX05VWF9UUklHR0VSX01BTkFHRVJfRklMRV9PUEVORUQQCBI2CjJDQVNDQURFX05VWF9UUklHR0VSX01BTkFHRVJfQ09OVkVSU0FUSU9OX0FWQUlMQUJMRRAKEi8KK0NBU0NBREVfTlVYX1RSSUdHRVJfTUFOQUdFUl9QUk9KRUNUX0NSRUFURUQQCxI9CjlDQVNDQURFX05VWF9UUklHR0VSX01BTkFHRVJfUFJPSkVDVF9FTlZJUk9OTUVOVF9TRUxFQ1RJT04QDBI7CjdDQVNDQURFX05VWF9UUklHR0VSX01BTkFHRVJfQ1JFQVRFX0ZJUlNUX1BST0pFQ1RfRElBTE9HEA0SOAo0Q0FTQ0FERV9OVVhfVFJJR0dFUl9NQU5BR0VSX1BMVUdJTlNfREFTSEJPQVJEX09QRU5FRBAOEi8KK0NBU0NBREVfTlVYX1RSSUdHRVJfUkVNT1RFX0NPTlRST0xfRUxJR0lCTEUQDxIuCipDQVNDQURFX05VWF9UUklHR0VSX1BFUk1JU1NJT05TX1YyX0VOQUJMRUQQEBIuCipDQVNDQURFX05VWF9UUklHR0VSX1JFTU9URV9BR0VOVFNfRUxJR0lCTEUQERI1CjFDQVNDQURFX05VWF9UUklHR0VSX1JFTU9URV9DT05UUk9MX1BBR0VfQVZBSUxBQkxFEBIiBAgCEAIiBAgJEAkqWgoJTnV4Q2xpZW50EhoKFk5VWF9DTElFTlRfVU5TUEVDSUZJRUQQABIVChFOVVhfQ0xJRU5UX0pFVFNLSRABEhoKFk5VWF9DTElFTlRfQU5USUdSQVZJVFkQAiqmAQoSTlVYSW50ZXJhY3Rpb25UeXBlEiQKIE5VWF9JTlRFUkFDVElPTl9UWVBFX1VOU1BFQ0lGSUVEEAASIgoeTlVYX0lOVEVSQUNUSU9OX1RZUEVfRElTTUlTU0VEEAESIQodTlVYX0lOVEVSQUNUSU9OX1RZUEVfQUNDRVBURUQQAhIjCh9OVVhfSU5URVJBQ1RJT05fVFlQRV9JTVBSRVNTSU9OEAMqaAoRRzFSZWZlcnJhbFN1cmZhY2USIwofRzFfUkVGRVJSQUxfU1VSRkFDRV9VTlNQRUNJRklFRBAAEi4KKkcxX1JFRkVSUkFMX1NVUkZBQ0VfU0VUVElOR1NfSU5WSVRFX0JVVFRPThABKqEBChlHMVJlZmVycmFsSW50ZXJhY3Rpb25UeXBlEiwKKEcxX1JFRkVSUkFMX0lOVEVSQUNUSU9OX1RZUEVfVU5TUEVDSUZJRUQQABIrCidHMV9SRUZFUlJBTF9JTlRFUkFDVElPTl9UWVBFX0lNUFJFU1NJT04QARIpCiVHMV9SRUZFUlJBTF9JTlRFUkFDVElPTl9UWVBFX0FDQ0VQVEVEEAIysyYKDUpldHNraVNlcnZpY2US1wEKEExpc3RBZ2VudFBsdWdpbnMSPi5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLkxpc3RBZ2VudFBsdWdpbnNSZXF1ZXN0Gj8uZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5MaXN0QWdlbnRQbHVnaW5zUmVzcG9uc2UiQkEAAAAAAAAkQILT5JMCGhIYL3YxaW50ZXJuYWwvYWdlbnRQbHVnaW5zuJ/flwQBqrvJ6QQNOgtTS0lQX1ZQQ19TQxL/AQoaTGlzdEJ1aWxkV2l0aEdvb2dsZVBsdWdpbnMSSC5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLkxpc3RCdWlsZFdpdGhHb29nbGVQbHVnaW5zUmVxdWVzdBpJLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuTGlzdEJ1aWxkV2l0aEdvb2dsZVBsdWdpbnNSZXNwb25zZSJMQQAAAAAAACRAgtPkkwIkEiIvdjFpbnRlcm5hbC9idWlsZFdpdGhHb29nbGVQbHVnaW5zuJ/flwQBqrvJ6QQNOgtTS0lQX1ZQQ19TQxLWAQoOR2V0QWdlbnRQbHVnaW4SPC5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLkdldEFnZW50UGx1Z2luUmVxdWVzdBoyLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuQWdlbnRQbHVnaW4iUkEAAAAAAAAkQNpBBG5hbWWC0+STAiMSIS92MWludGVybmFsL3tuYW1lPWFnZW50UGx1Z2lucy8qfbif35cEAaq7yekEDToLU0tJUF9WUENfU0MS1wEKEExpc3RDYXNjYWRlTnV4ZXMSPi5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLkxpc3RDYXNjYWRlTnV4ZXNSZXF1ZXN0Gj8uZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5MaXN0Q2FzY2FkZU51eGVzUmVzcG9uc2UiQkEAAAAAAAAkQILT5JMCGhIYL3YxaW50ZXJuYWwvY2FzY2FkZU51eGVzuJ/flwQBqrvJ6QQNOgtTS0lQX1ZQQ19TQxLiAQoSTGlzdFdlYkRvY3NPcHRpb25zEkAuZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5MaXN0V2ViRG9jc09wdGlvbnNSZXF1ZXN0GkEuZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5MaXN0V2ViRG9jc09wdGlvbnNSZXNwb25zZSJHQQAAAAAAACRA2kEAgtPkkwIcEhovdjFpbnRlcm5hbC93ZWJEb2NzT3B0aW9uc7if35cEAaq7yekEDToLU0tJUF9WUENfU0MS1QEKClJld3JpdGVVcmkSOC5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLlJld3JpdGVVcmlSZXF1ZXN0GjkuZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5SZXdyaXRlVXJpUmVzcG9uc2UiUkEAAAAAAAAkQNpBDG9yaWdpbmFsX3VyaYLT5JMCGyIWL3YxaW50ZXJuYWw6cmV3cml0ZVVyaToBKrif35cEAaq7yekEDToLU0tJUF9WUENfU0MS0gEKDUZldGNoVXNlckluZm8SOy5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLkZldGNoVXNlckluZm9SZXF1ZXN0GjwuZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5GZXRjaFVzZXJJbmZvUmVzcG9uc2UiRkEAAAAAAAAkQILT5JMCHiIZL3YxaW50ZXJuYWw6ZmV0Y2hVc2VySW5mbzoBKrif35cEAaq7yekEDToLU0tJUF9WUENfU0MS6gEKD1NldFVzZXJTZXR0aW5ncxI9Lmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuU2V0VXNlclNldHRpbmdzUmVxdWVzdBo+Lmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuU2V0VXNlclNldHRpbmdzUmVzcG9uc2UiWEEAAAAAAAAkQNpBDXVzZXJfc2V0dGluZ3OC0+STAiAiGy92MWludGVybmFsOnNldFVzZXJTZXR0aW5nczoBKrif35cEAqq7yekEDToLU0tJUF9WUENfU0MSvAEKB1RhYkNoYXQSNS5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLlRhYkNoYXRSZXF1ZXN0GjYuZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5UYWJDaGF0UmVzcG9uc2UiQEEAAAAAAAAkQILT5JMCGCITL3YxaW50ZXJuYWw6dGFiQ2hhdDoBKrif35cEA6q7yekEDToLU0tJUF9WUENfU0MwARLkAQoQQ2hlY2tVcmxEZW55bGlzdBI+Lmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuQ2hlY2tVcmxEZW55bGlzdFJlcXVlc3QaPy5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLkNoZWNrVXJsRGVueWxpc3RSZXNwb25zZSJPQQAAAAAAACRA2kEDdXJsgtPkkwIhIhwvdjFpbnRlcm5hbDpjaGVja1VybERlbnlsaXN0OgEquJ/flwQBqrvJ6QQNOgtTS0lQX1ZQQ19TQxLoAQoRQ2hlY2tVcmxBbnRpdmlydXMSPy5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLkNoZWNrVXJsQW50aXZpcnVzUmVxdWVzdBpALmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuQ2hlY2tVcmxBbnRpdmlydXNSZXNwb25zZSJQQQAAAAAAAC5A2kEDdXJsgtPkkwIiIh0vdjFpbnRlcm5hbDpjaGVja1VybEFudGl2aXJ1czoBKrif35cEAaq7yekEDToLU0tJUF9WUENfU0MSvwEKCUdldEhlYWx0aBI3Lmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuR2V0SGVhbHRoUmVxdWVzdBotLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuSGVhbHRoIkpBAAAAAAAAJEDaQQRuYW1lgtPkkwIbEhkvdjFpbnRlcm5hbC97bmFtZT1oZWFsdGh9uJ/flwQBqrvJ6QQNOgtTS0lQX1ZQQ19TQxKCAgoZUmVjb3JkVHJhamVjdG9yeUFuYWx5dGljcxJHLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuUmVjb3JkVHJhamVjdG9yeUFuYWx5dGljc1JlcXVlc3QaSC5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLlJlY29yZFRyYWplY3RvcnlBbmFseXRpY3NSZXNwb25zZSJSQQAAAAAAACRAgtPkkwIqIiUvdjFpbnRlcm5hbDpyZWNvcmRUcmFqZWN0b3J5QW5hbHl0aWNzOgEquJ/flwQCqrvJ6QQNOgtTS0lQX1ZQQ19TQxLqAQoTV3JpdGVUcmFqZWN0b3J5QUNMcxJBLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuV3JpdGVUcmFqZWN0b3J5QUNMc1JlcXVlc3QaQi5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLldyaXRlVHJhamVjdG9yeUFDTHNSZXNwb25zZSJMQQAAAAAAACRAgtPkkwIkIh8vdjFpbnRlcm5hbDp3cml0ZVRyYWplY3RvcnlBY2xzOgEquJ/flwQCqrvJ6QQNOgtTS0lQX1ZQQ19TQxL4AQoVRmV0Y2hGcm9tVHJhd2xlckNhY2hlEkMuZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5GZXRjaEZyb21UcmF3bGVyQ2FjaGVSZXF1ZXN0GkQuZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5GZXRjaEZyb21UcmF3bGVyQ2FjaGVSZXNwb25zZSJUQQAAAAAAACRA2kEDdXJsgtPkkwImIiEvdjFpbnRlcm5hbDpmZXRjaEZyb21UcmF3bGVyQ2FjaGU6ASq4n9+XBAGqu8npBA06C1NLSVBfVlBDX1NDEuoBChNSZWdpc3RlckludGVyYWN0aW9uEkEuZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5SZWdpc3RlckludGVyYWN0aW9uUmVxdWVzdBpCLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuUmVnaXN0ZXJJbnRlcmFjdGlvblJlc3BvbnNlIkxBAAAAAAAAJECC0+STAiQiHy92MWludGVybmFsOnJlZ2lzdGVySW50ZXJhY3Rpb246ASq4n9+XBAKqu8npBA06C1NLSVBfVlBDX1NDEuoBChNCYXR0bGVNb2RlT3ZlcnJpZGVzEkEuZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5CYXR0bGVNb2RlT3ZlcnJpZGVzUmVxdWVzdBpCLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuQmF0dGxlTW9kZU92ZXJyaWRlc1Jlc3BvbnNlIkxBAAAAAAAAJECC0+STAiQiHy92MWludGVybmFsOmJhdHRsZU1vZGVPdmVycmlkZXM6ASq4n9+XBAGqu8npBA06C1NLSVBfVlBDX1NDEvIBChVCYXR0bGVNb2RlQXV0b1RyaWdnZXISQy5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLkJhdHRsZU1vZGVBdXRvVHJpZ2dlclJlcXVlc3QaRC5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLkJhdHRsZU1vZGVBdXRvVHJpZ2dlclJlc3BvbnNlIk5BAAAAAAAAJECC0+STAiYiIS92MWludGVybmFsOmJhdHRsZU1vZGVBdXRvVHJpZ2dlcjoBKrif35cEAaq7yekEDToLU0tJUF9WUENfU0MSggIKGFVwbG9hZFBlcmZvcm1hbmNlUHJvZmlsZRJGLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuVXBsb2FkUGVyZm9ybWFuY2VQcm9maWxlUmVxdWVzdBpHLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuVXBsb2FkUGVyZm9ybWFuY2VQcm9maWxlUmVzcG9uc2UiVUEAAAAAAAA+QFABaAGC0+STAikiJC92MWludGVybmFsOnVwbG9hZFBlcmZvcm1hbmNlUHJvZmlsZToBKrif35cEAqq7yekEDToLU0tJUF9WUENfU0MSlgIKHlByb3Zpc2lvbkNvbnZlcnNhdGlvbkJ1bmRsZURpchJMLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuUHJvdmlzaW9uQ29udmVyc2F0aW9uQnVuZGxlRGlyUmVxdWVzdBpNLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuUHJvdmlzaW9uQ29udmVyc2F0aW9uQnVuZGxlRGlyUmVzcG9uc2UiV0EAAAAAAAA+QILT5JMCLyIqL3YxaW50ZXJuYWw6cHJvdmlzaW9uQ29udmVyc2F0aW9uQnVuZGxlRGlyOgEquJ/flwQCqrvJ6QQNOgtTS0lQX1ZQQ19TQxLmAQoSR2V0QnVuZGxlV3JpdGVNaW50EkAuZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5HZXRCdW5kbGVXcml0ZU1pbnRSZXF1ZXN0GkEuZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5HZXRCdW5kbGVXcml0ZU1pbnRSZXNwb25zZSJLQQAAAAAAAD5AgtPkkwIjIh4vdjFpbnRlcm5hbDpnZXRCdW5kbGVXcml0ZU1pbnQ6ASq4n9+XBAKqu8npBA06C1NLSVBfVlBDX1NDQoYBCiljb20uZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbEISSmV0c2tpU2VydmljZVByb3RvUAGK1dvSDz8KInBhY2thZ2U6Z29vZ2xlL2ludGVybmFsL2Nsb3VkL2NvZGUKGXBhY2thZ2U6Z29vZ2xlL2djYS9haWNvZGViBnByb3RvMw",
    [
      file_apps_framework_data_service_annotations,
      file_google_api_annotations,
      file_google_api_client,
      file_google_api_field_behavior,
      file_google_api_field_info,
      file_google_api_inclusion,
      file_google_api_policy,
      file_google_api_resource,
      file_google_internal_cloud_code_v1internal_model_configs,
      file_google_protobuf_struct,
      file_google_protobuf_timestamp,
      file_storage_datapol_annotations_proto_semantic_annotations,
      file_third_party_jetski_api_server_pb_api_server,
    ]
  );
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 0);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 1);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 2);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 3);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 4);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 5);
  UserSettingsSchema2 = messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 6);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 7);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 8);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 9);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 10);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 11);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 12);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 13);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 14);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 15);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 16);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 17);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 18);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 19);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 20);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 21);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 22);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 23);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 24);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 25);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 26);
  enumDesc(file_google_internal_cloud_code_v1internal_jetski_service, 26, 0);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 27);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 28);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 29);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 30);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 31);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 32);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 33);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 34);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 35);
  InteractionSchema = messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 36);
  NUXInteractionSchema = messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 37);
  G1ReferralInteractionSchema = messageDesc(
    file_google_internal_cloud_code_v1internal_jetski_service,
    38
  );
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 39);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 40);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 41);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 42);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 43);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 44);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 45);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 46);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 47);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 48);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 49);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 50);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 51);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 52);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 53);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 54);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 55);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 56);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 57);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 58);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 59);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 60);
  messageDesc(file_google_internal_cloud_code_v1internal_jetski_service, 61);
  enumDesc(file_google_internal_cloud_code_v1internal_jetski_service, 61, 0);
  enumDesc(file_google_internal_cloud_code_v1internal_jetski_service, 61, 1);
  enumDesc(file_google_internal_cloud_code_v1internal_jetski_service, 0);
  enumDesc(file_google_internal_cloud_code_v1internal_jetski_service, 1);
  enumDesc(file_google_internal_cloud_code_v1internal_jetski_service, 2);
  enumDesc(file_google_internal_cloud_code_v1internal_jetski_service, 3);
  enumDesc(file_google_internal_cloud_code_v1internal_jetski_service, 4);
  enumDesc(file_google_internal_cloud_code_v1internal_jetski_service, 5);
  enumDesc(file_google_internal_cloud_code_v1internal_jetski_service, 6);
  enumDesc(file_google_internal_cloud_code_v1internal_jetski_service, 7);
  file_google_internal_cloud_code_v1internal_quota_summary = fileDesc(
    "Cjlnb29nbGUvaW50ZXJuYWwvY2xvdWQvY29kZS92MWludGVybmFsL3F1b3RhX3N1bW1hcnkucHJvdG8SJWdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwiTwofUmV0cmlldmVVc2VyUXVvdGFTdW1tYXJ5UmVxdWVzdBIsCgdwcm9qZWN0GAEgASgJQhviQQECoKDwmAHMCML2jNwEChoIUkVTT1VSQ0UimAIKElF1b3RhU3VtbWFyeUJ1Y2tldBIaCglidWNrZXRfaWQYASABKAlCB6Cg8JgB5wcSHQoMZGlzcGxheV9uYW1lGAIgASgJQgegoPCYAecHEhwKC2Rlc2NyaXB0aW9uGAcgASgJQgegoPCYAecHEhcKBndpbmRvdxgDIAEoCUIHoKDwmAHnBxIcChJyZW1haW5pbmdfZnJhY3Rpb24YBCABKAJIABIaChByZW1haW5pbmdfYW1vdW50GAUgASgDSAASGQoIZGlzYWJsZWQYCCABKAhCB6Cg8JgB5wcSLgoKcmVzZXRfdGltZRgGIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXBCCwoJcmVtYWluaW5nIpwBChFRdW90YVN1bW1hcnlHcm91cBIdCgxkaXNwbGF5X25hbWUYAiABKAlCB6Cg8JgB5wcSHAoLZGVzY3JpcHRpb24YAyABKAlCB6Cg8JgB5wcSSgoHYnVja2V0cxgBIAMoCzI5Lmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuUXVvdGFTdW1tYXJ5QnVja2V0ItEBCiBSZXRyaWV2ZVVzZXJRdW90YVN1bW1hcnlSZXNwb25zZRJOCgdidWNrZXRzGAEgAygLMjkuZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5RdW90YVN1bW1hcnlCdWNrZXRCAhgBEkgKBmdyb3VwcxgCIAMoCzI4Lmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuUXVvdGFTdW1tYXJ5R3JvdXASEwoLZGVzY3JpcHRpb24YAyABKAlCQAopY29tLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWxCEVF1b3RhU3VtbWFyeVByb3RvUAFiBnByb3RvMw",
    [
      file_google_api_field_behavior,
      file_google_api_policy,
      file_google_protobuf_timestamp,
      file_storage_datapol_annotations_proto_semantic_annotations,
    ]
  );
  messageDesc(file_google_internal_cloud_code_v1internal_quota_summary, 0);
  messageDesc(file_google_internal_cloud_code_v1internal_quota_summary, 1);
  messageDesc(file_google_internal_cloud_code_v1internal_quota_summary, 2);
  messageDesc(file_google_internal_cloud_code_v1internal_quota_summary, 3);
  file_third_party_jetski_cascade_plugins_pb_cascade_plugins = fileDesc(
    "Cjt0aGlyZF9wYXJ0eS9qZXRza2kvY2FzY2FkZV9wbHVnaW5zX3BiL2Nhc2NhZGVfcGx1Z2lucy5wcm90bxIWZXhhLmNhc2NhZGVfcGx1Z2luc19wYiLhAwoVQ2FzY2FkZVBsdWdpblRlbXBsYXRlEg0KBXRpdGxlGAEgASgJEgoKAmlkGAIgASgJEgwKBGxpbmsYAyABKAkSEwoLZGVzY3JpcHRpb24YBCABKAkSUQoIY29tbWFuZHMYBSADKAsyOy5leGEuY2FzY2FkZV9wbHVnaW5zX3BiLkNhc2NhZGVQbHVnaW5UZW1wbGF0ZS5Db21tYW5kc0VudHJ5QgIYARJBCgVsb2NhbBgJIAEoCzIwLmV4YS5jYXNjYWRlX3BsdWdpbnNfcGIuQ2FzY2FkZVBsdWdpbkxvY2FsQ29uZmlnSAASQwoGcmVtb3RlGAogASgLMjEuZXhhLmNhc2NhZGVfcGx1Z2luc19wYi5DYXNjYWRlUGx1Z2luUmVtb3RlQ29uZmlnSAASGgoSaW5zdGFsbGF0aW9uX2NvdW50GAYgASgDEhMKC3RydXN0X2xldmVsGAcgASgJEg4KBnJlYWRtZRgIIAEoCRpdCg1Db21tYW5kc0VudHJ5EgsKA2tleRgBIAEoCRI7CgV2YWx1ZRgCIAEoCzIsLmV4YS5jYXNjYWRlX3BsdWdpbnNfcGIuQ2FzY2FkZVBsdWdpbkNvbW1hbmQ6AjgBQg8KDWNvbmZpZ3VyYXRpb24iywEKGENhc2NhZGVQbHVnaW5Mb2NhbENvbmZpZxJQCghjb21tYW5kcxgFIAMoCzI+LmV4YS5jYXNjYWRlX3BsdWdpbnNfcGIuQ2FzY2FkZVBsdWdpbkxvY2FsQ29uZmlnLkNvbW1hbmRzRW50cnkaXQoNQ29tbWFuZHNFbnRyeRILCgNrZXkYASABKAkSOwoFdmFsdWUYAiABKAsyLC5leGEuY2FzY2FkZV9wbHVnaW5zX3BiLkNhc2NhZGVQbHVnaW5Db21tYW5kOgI4ASKnAQoUQ2FzY2FkZVBsdWdpbkNvbW1hbmQSRgoIdGVtcGxhdGUYASABKAsyNC5leGEuY2FzY2FkZV9wbHVnaW5zX3BiLkNhc2NhZGVQbHVnaW5Db21tYW5kVGVtcGxhdGUSRwoJdmFyaWFibGVzGAIgAygLMjQuZXhhLmNhc2NhZGVfcGx1Z2luc19wYi5DYXNjYWRlUGx1Z2luQ29tbWFuZFZhcmlhYmxlIrUBChxDYXNjYWRlUGx1Z2luQ29tbWFuZFRlbXBsYXRlEg8KB2NvbW1hbmQYASABKAkSDAoEYXJncxgCIAMoCRJKCgNlbnYYAyADKAsyPS5leGEuY2FzY2FkZV9wbHVnaW5zX3BiLkNhc2NhZGVQbHVnaW5Db21tYW5kVGVtcGxhdGUuRW52RW50cnkaKgoIRW52RW50cnkSCwoDa2V5GAEgASgJEg0KBXZhbHVlGAIgASgJOgI4ASJeChxDYXNjYWRlUGx1Z2luQ29tbWFuZFZhcmlhYmxlEgwKBG5hbWUYASABKAkSDQoFdGl0bGUYAiABKAkSEwoLZGVzY3JpcHRpb24YAyABKAkSDAoEbGluaxgEIAEoCSJoChlDYXNjYWRlUGx1Z2luUmVtb3RlQ29uZmlnEksKCHRlbXBsYXRlGAEgASgLMjkuZXhhLmNhc2NhZGVfcGx1Z2luc19wYi5DYXNjYWRlUGx1Z2luUmVtb3RlQ29uZmlnVGVtcGxhdGUi3AEKIUNhc2NhZGVQbHVnaW5SZW1vdGVDb25maWdUZW1wbGF0ZRISCgpzZXJ2ZXJfdXJsGAEgASgJElcKB2hlYWRlcnMYAiADKAsyRi5leGEuY2FzY2FkZV9wbHVnaW5zX3BiLkNhc2NhZGVQbHVnaW5SZW1vdGVDb25maWdUZW1wbGF0ZS5IZWFkZXJzRW50cnkSGgoSYXV0aF9wcm92aWRlcl90eXBlGAMgASgJGi4KDEhlYWRlcnNFbnRyeRILCgNrZXkYASABKAkSDQoFdmFsdWUYAiABKAk6AjgBIpIBCiFHZXRBdmFpbGFibGVDYXNjYWRlUGx1Z2luc1JlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEgoKAm9zGAIgASgJEhkKDHNlYXJjaF9xdWVyeRgDIAEoCUgAiAEBQg8KDV9zZWFyY2hfcXVlcnkiZAoiR2V0QXZhaWxhYmxlQ2FzY2FkZVBsdWdpbnNSZXNwb25zZRI+CgdwbHVnaW5zGAEgAygLMi0uZXhhLmNhc2NhZGVfcGx1Z2luc19wYi5DYXNjYWRlUGx1Z2luVGVtcGxhdGUiZwobSW5zdGFsbENhc2NhZGVQbHVnaW5SZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARIRCglwbHVnaW5faWQYAiABKAkiOgocSW5zdGFsbENhc2NhZGVQbHVnaW5SZXNwb25zZRIaChJpbnN0YWxsYXRpb25fY291bnQYASABKAMicwobR2V0Q2FzY2FkZVBsdWdpbkJ5SWRSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARIKCgJvcxgCIAEoCRIRCglwbHVnaW5faWQYAyABKAkiXQocR2V0Q2FzY2FkZVBsdWdpbkJ5SWRSZXNwb25zZRI9CgZwbHVnaW4YASABKAsyLS5leGEuY2FzY2FkZV9wbHVnaW5zX3BiLkNhc2NhZGVQbHVnaW5UZW1wbGF0ZTK7AwoVQ2FzY2FkZVBsdWdpbnNTZXJ2aWNlEpUBChpHZXRBdmFpbGFibGVDYXNjYWRlUGx1Z2lucxI5LmV4YS5jYXNjYWRlX3BsdWdpbnNfcGIuR2V0QXZhaWxhYmxlQ2FzY2FkZVBsdWdpbnNSZXF1ZXN0GjouZXhhLmNhc2NhZGVfcGx1Z2luc19wYi5HZXRBdmFpbGFibGVDYXNjYWRlUGx1Z2luc1Jlc3BvbnNlIgASgwEKFEluc3RhbGxDYXNjYWRlUGx1Z2luEjMuZXhhLmNhc2NhZGVfcGx1Z2luc19wYi5JbnN0YWxsQ2FzY2FkZVBsdWdpblJlcXVlc3QaNC5leGEuY2FzY2FkZV9wbHVnaW5zX3BiLkluc3RhbGxDYXNjYWRlUGx1Z2luUmVzcG9uc2UiABKDAQoUR2V0Q2FzY2FkZVBsdWdpbkJ5SWQSMy5leGEuY2FzY2FkZV9wbHVnaW5zX3BiLkdldENhc2NhZGVQbHVnaW5CeUlkUmVxdWVzdBo0LmV4YS5jYXNjYWRlX3BsdWdpbnNfcGIuR2V0Q2FzY2FkZVBsdWdpbkJ5SWRSZXNwb25zZSIAQhjyAhVPUEVOX1RPX09QQVFVRV9IWUJSSURiBnByb3RvMw",
    [codeiumCommonPb.file_third_party_jetski_codeium_common_pb_codeium_common]
  );
  messageDesc(file_third_party_jetski_cascade_plugins_pb_cascade_plugins, 0);
  messageDesc(file_third_party_jetski_cascade_plugins_pb_cascade_plugins, 1);
  messageDesc(file_third_party_jetski_cascade_plugins_pb_cascade_plugins, 2);
  messageDesc(file_third_party_jetski_cascade_plugins_pb_cascade_plugins, 3);
  messageDesc(file_third_party_jetski_cascade_plugins_pb_cascade_plugins, 4);
  messageDesc(file_third_party_jetski_cascade_plugins_pb_cascade_plugins, 5);
  CascadePluginRemoteConfigTemplateSchema = messageDesc(
    file_third_party_jetski_cascade_plugins_pb_cascade_plugins,
    6
  );
  messageDesc(file_third_party_jetski_cascade_plugins_pb_cascade_plugins, 7);
  messageDesc(file_third_party_jetski_cascade_plugins_pb_cascade_plugins, 8);
  messageDesc(file_third_party_jetski_cascade_plugins_pb_cascade_plugins, 9);
  messageDesc(file_third_party_jetski_cascade_plugins_pb_cascade_plugins, 10);
  messageDesc(file_third_party_jetski_cascade_plugins_pb_cascade_plugins, 11);
  messageDesc(file_third_party_jetski_cascade_plugins_pb_cascade_plugins, 12);
  file_third_party_jetski_code_edit_code_edit_pb_code_edit = fileDesc(
    "Cjl0aGlyZF9wYXJ0eS9qZXRza2kvY29kZV9lZGl0L2NvZGVfZWRpdF9wYi9jb2RlX2VkaXQucHJvdG8SGmV4YS5jb2RlX2VkaXQuY29kZV9lZGl0X3BiIp8BChNSZWxldmFudENvZGVDb250ZXh0EkEKEWNvZGVfY29udGV4dF9pdGVtGAEgASgLMiYuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkNvZGVDb250ZXh0SXRlbRJFChByZWxldmFuY2VfcmVhc29uGAMgASgOMisuZXhhLmNvZGVfZWRpdC5jb2RlX2VkaXRfcGIuUmVsZXZhbmNlUmVhc29uIk0KD0ludGVudFJlbGV2YW5jZRIOCgZpbnRlbnQYASABKAkSFwoPcmVsZXZhbmNlX3Njb3JlGAIgASgCEhEKCXJhdGlvbmFsZRgDIAEoCSLEAwoVQ29kZUNvbnRleHRJdGVtQ2hhbmdlEjkKCXN0YXJ0X2NjaRgBIAEoCzImLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Db2RlQ29udGV4dEl0ZW0SNwoHZW5kX2NjaRgCIAEoCzImLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Db2RlQ29udGV4dEl0ZW0STwoWcmVsZXZhbnRfY29kZV9jb250ZXh0cxgDIAMoCzIvLmV4YS5jb2RlX2VkaXQuY29kZV9lZGl0X3BiLlJlbGV2YW50Q29kZUNvbnRleHQSZQoTZGVzY3JpcHRpb25fYnlfdHlwZRgEIAMoCzJILmV4YS5jb2RlX2VkaXQuY29kZV9lZGl0X3BiLkNvZGVDb250ZXh0SXRlbUNoYW5nZS5EZXNjcmlwdGlvbkJ5VHlwZUVudHJ5EkUKEGludGVudF9yZWxldmFuY2UYBSADKAsyKy5leGEuY29kZV9lZGl0LmNvZGVfZWRpdF9wYi5JbnRlbnRSZWxldmFuY2UaOAoWRGVzY3JpcHRpb25CeVR5cGVFbnRyeRILCgNrZXkYASABKAkSDQoFdmFsdWUYAiABKAk6AjgBIqYDCgpGaWxlQ2hhbmdlEi0KIXN0YXJ0X2ZpbGVfcGF0aF9taWdyYXRlX21lX3RvX3VyaRgBIAEoCUICGAESFgoOc3RhcnRfZmlsZV91cmkYCiABKAkSGwoTc3RhcnRfZmlsZV9yZWxfcGF0aBgIIAEoCRIrCh9lbmRfZmlsZV9wYXRoX21pZ3JhdGVfbWVfdG9fdXJpGAIgASgJQgIYARIUCgxlbmRfZmlsZV91cmkYCyABKAkSGQoRZW5kX2ZpbGVfcmVsX3BhdGgYCSABKAkSGAoQb2xkX2ZpbGVfY29udGVudBgDIAEoCRIYChBuZXdfZmlsZV9jb250ZW50GAQgASgJElQKGWNvZGVfY29udGV4dF9pdGVtX2NoYW5nZXMYBiADKAsyMS5leGEuY29kZV9lZGl0LmNvZGVfZWRpdF9wYi5Db2RlQ29udGV4dEl0ZW1DaGFuZ2USTAocdW5jaGFuZ2VkX2NvZGVfY29udGV4dF9pdGVtcxgHIAMoCzImLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Db2RlQ29udGV4dEl0ZW0icQoGSW50ZW50Eg4KBmludGVudBgBIAEoCRI7CgtpbnRlbnRfdHlwZRgCIAEoDjImLmV4YS5jb2RlX2VkaXQuY29kZV9lZGl0X3BiLkludGVudFR5cGUSGgoSaW5jbHVkZV90ZXN0X2ZpbGVzGAMgASgIIvwDChVDb2RlQ2hhbmdlV2l0aENvbnRleHQSNgoKcmVwb3NpdG9yeRgBIAEoCzIiLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5HaXRSZXBvSW5mbxI8CgxmaWxlX2NoYW5nZXMYAiADKAsyJi5leGEuY29kZV9lZGl0LmNvZGVfZWRpdF9wYi5GaWxlQ2hhbmdlEkEKEXRlc3RfZmlsZV9jaGFuZ2VzGAkgAygLMiYuZXhhLmNvZGVfZWRpdC5jb2RlX2VkaXRfcGIuRmlsZUNoYW5nZRIOCgZpbnRlbnQYAyABKAkSOwoKZ2l0X2NvbW1pdBgEIAEoCzIlLmV4YS5jb2RlX2VkaXQuY29kZV9lZGl0X3BiLkdpdENvbW1pdEgAEi0KC2luZGV4X3N0YXRzGAUgASgLMhguZXhhLmluZGV4X3BiLkluZGV4U3RhdHMSPgoOdW5yZWxhdGVkX2NjaXMYBiADKAsyJi5leGEuY29kZWl1bV9jb21tb25fcGIuQ29kZUNvbnRleHRJdGVtEj0KEXN5bnRoZXRpY19pbnRlbnRzGAggAygLMiIuZXhhLmNvZGVfZWRpdC5jb2RlX2VkaXRfcGIuSW50ZW50QhkKF2NvZGVfY2hhbmdlX2RhdGFfc291cmNlSgQIBxAIUg5pbnRlbnRfYnlfdHlwZSI8CglHaXRDb21taXQSEwoLY29tbWl0X2hhc2gYASABKAkSGgoScGFyZW50X2NvbW1pdF9oYXNoGAIgASgJIpYBChlDb21taXRUb0ZpbGVDaGFuZ2VSZXF1ZXN0EhEKCXJlcG9fcm9vdBgBIAEoCRI2CgpyZXBvc2l0b3J5GAIgASgLMiIuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkdpdFJlcG9JbmZvEh4KFnVucmVsYXRlZF9jY2lfbXVsdGlwbGUYAyABKAUSDgoGZGJfZGlyGAQgASgJIigKDEdpdEZpbGVQYXRjaBIMCgRmcm9tGAEgASgJEgoKAnRvGAIgASgJIuUBChpDb21taXRUb0ZpbGVDaGFuZ2VSZXNwb25zZRI8CgxmaWxlX2NoYW5nZXMYASADKAsyJi5leGEuY29kZV9lZGl0LmNvZGVfZWRpdF9wYi5GaWxlQ2hhbmdlEhoKEnBhcmVudF9jb21taXRfaGFzaBgCIAEoCRItCgtpbmRleF9zdGF0cxgDIAEoCzIYLmV4YS5pbmRleF9wYi5JbmRleFN0YXRzEj4KDnVucmVsYXRlZF9jY2lzGAQgAygLMiYuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkNvZGVDb250ZXh0SXRlbSL/AQoVQ29kZVJldHJpZXZhbEV2YWxUYXNrEjYKCnJlcG9zaXRvcnkYASABKAsyIi5leGEuY29kZWl1bV9jb21tb25fcGIuR2l0UmVwb0luZm8SOgoLY29tbWl0X2luZm8YBSABKAsyJS5leGEuY29kZV9lZGl0LmNvZGVfZWRpdF9wYi5HaXRDb21taXQSDQoFcXVlcnkYAiABKAkSTQoUdGFyZ2V0X2NvZGVfY29udGV4dHMYAyADKAsyLy5leGEuY29kZV9lZGl0LmNvZGVfZWRpdF9wYi5SZWxldmFudENvZGVDb250ZXh0EhQKDHN1YmRpcmVjdG9yeRgEIAEoCSKpAgoTQ29kZVJldHJpZXZhbFJlc3VsdBI2CgpyZXBvc2l0b3J5GAEgASgLMiIuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkdpdFJlcG9JbmZvEhYKDnJldHJpZXZlcl9uYW1lGAMgASgJEkEKDnJldHJpZXZlcl9pbmZvGAQgASgLMikuZXhhLmNvZGVfZWRpdC5jb2RlX2VkaXRfcGIuUmV0cmlldmVySW5mbxJgChtjb2RlX2NvbnRleHRfd2l0aF9tZXRhZGF0YXMYBSADKAsyOy5leGEuY29udGV4dF9tb2R1bGVfcGIuQ29kZUNvbnRleHRJdGVtV2l0aFJldHJpZXZhbE1ldGFkYXRhSgQIAhADUhdyZXRyaWV2ZWRfY29kZV9jb250ZXh0cyJ1ChdSZXRyaWV2ZXJDbGFzc2lmaWNhdGlvbhIXCg9yZWxldmFuY2Vfc2NvcmUYASABKAISQQoOcmV0cmlldmVyX2luZm8YAiABKAsyKS5leGEuY29kZV9lZGl0LmNvZGVfZWRpdF9wYi5SZXRyaWV2ZXJJbmZvIsoBCiFDb2RlQ29udGV4dEl0ZW1XaXRoQ2xhc3NpZmljYXRpb24SSgoRY29kZV9jb250ZXh0X2l0ZW0YASABKAsyLy5leGEuY29kZV9lZGl0LmNvZGVfZWRpdF9wYi5SZWxldmFudENvZGVDb250ZXh0EhAKCHJlbGV2YW50GAIgASgIEkcKCnByZWRpY3Rpb24YAyABKAsyMy5leGEuY29kZV9lZGl0LmNvZGVfZWRpdF9wYi5SZXRyaWV2ZXJDbGFzc2lmaWNhdGlvbiJcCg1SZXRyaWV2ZXJJbmZvEjcKBHR5cGUYASABKA4yKS5leGEuY29kZV9lZGl0LmNvZGVfZWRpdF9wYi5SZXRyaWV2ZXJUeXBlEhIKCm1vZGVsX25hbWUYAiABKAkilgIKEFJldHJpZXZhbE1ldHJpY3MSQQoOcmV0cmlldmVyX2luZm8YASABKAsyKS5leGEuY29kZV9lZGl0LmNvZGVfZWRpdF9wYi5SZXRyaWV2ZXJJbmZvEhcKD3ByZWNpc2lvbl9zY29yZRgCIAEoAhIUCgxyZWNhbGxfc2NvcmUYAyABKAISFgoOYWNjdXJhY3lfc2NvcmUYBCABKAISLQolbGFiZWxfcmFua2luZ19hdmVyYWdlX3ByZWNpc2lvbl9zY29yZRgFIAEoAhIVCg1yb2NfYXVjX3Njb3JlGAYgASgCEh8KF2F2ZXJhZ2VfcHJlY2lzaW9uX3Njb3JlGAcgASgCEhEKCXRocmVzaG9sZBgIIAEoAiLpAQoXQ29kZVJldHJpZXZhbEV2YWxSZXN1bHQSNgoKcmVwb3NpdG9yeRgBIAEoCzIiLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5HaXRSZXBvSW5mbxJXChBjbGFzc2lmaWVkX2l0ZW1zGAIgAygLMj0uZXhhLmNvZGVfZWRpdC5jb2RlX2VkaXRfcGIuQ29kZUNvbnRleHRJdGVtV2l0aENsYXNzaWZpY2F0aW9uEj0KB21ldHJpY3MYAyABKAsyLC5leGEuY29kZV9lZGl0LmNvZGVfZWRpdF9wYi5SZXRyaWV2YWxNZXRyaWNzIlQKEUluc3RydWN0aW9uV2l0aElkEgoKAmlkGAEgASgFEgwKBGZpbGUYAiABKAkSEAoIZnVuY3Rpb24YAyABKAkSEwoLaW5zdHJ1Y3Rpb24YBCABKAkiXAoVSW5zdHJ1Y3Rpb25XaXRoSWRMaXN0EkMKDGluc3RydWN0aW9ucxgBIAMoCzItLmV4YS5jb2RlX2VkaXQuY29kZV9lZGl0X3BiLkluc3RydWN0aW9uV2l0aElkKu8BCg9SZWxldmFuY2VSZWFzb24SIAocUkVMRVZBTkNFX1JFQVNPTl9VTlNQRUNJRklFRBAAEiQKIFJFTEVWQU5DRV9SRUFTT05fU0FNRV9DT01NSVRfT0xEEAESJAogUkVMRVZBTkNFX1JFQVNPTl9TQU1FX0NPTU1JVF9ORVcQAhIkCiBSRUxFVkFOQ0VfUkVBU09OX1JFRl9JTl9ERUxFVElPThADEiUKIVJFTEVWQU5DRV9SRUFTT05fUkVGX0lOX0lOU0VSVElPThAEEiEKHVJFTEVWQU5DRV9SRUFTT05fTk9UX1JFTEVWQU5UEGMqfgoPRGVzY3JpcHRpb25UeXBlEiAKHERFU0NSSVBUSU9OX1RZUEVfVU5TUEVDSUZJRUQQABIhCh1ERVNDUklQVElPTl9UWVBFX0VESVRfQ09NTUFORBABEiYKIkRFU0NSSVBUSU9OX1RZUEVfSU5TRVJUSU9OX0NPTU1BTkQQAirOAQoKSW50ZW50VHlwZRIbChdJTlRFTlRfVFlQRV9VTlNQRUNJRklFRBAAEhsKF0lOVEVOVF9UWVBFX0NPTU1JVF9HT0FMEAESGwoXSU5URU5UX1RZUEVfRElGRl9TRUFSQ0gQAhIcChhJTlRFTlRfVFlQRV9DTEVBTl9DT01NSVQQAxIkCiBJTlRFTlRfVFlQRV9DQ0lfU0lHTkFUVVJFX1NFQVJDSBAEEiUKIUlOVEVOVF9UWVBFX0NDSV9SQVdfU09VUkNFX1NFQVJDSBAFKsEDCg1SZXRyaWV2ZXJUeXBlEh4KGlJFVFJJRVZFUl9UWVBFX1VOU1BFQ0lGSUVEEAASJwojUkVUUklFVkVSX1RZUEVfQ09OVEVYVF9NT0RVTEVfTE9DQUwQARIoCiRSRVRSSUVWRVJfVFlQRV9DT05URVhUX01PRFVMRV9TRUFSQ0gQAhIZChVSRVRSSUVWRVJfVFlQRV9TRUFSQ0gQAxIgChxSRVRSSUVWRVJfVFlQRV9NUVVFUllfT1BFTkFJEAQSIQodUkVUUklFVkVSX1RZUEVfTVFVRVJZX0NPREVJVU0QBRI2CjJSRVRSSUVWRVJfVFlQRV9DT05URVhUX01PRFVMRV9TRUFSQ0hfTVFVRVJZX1NDT1JFUhAGEh8KG1JFVFJJRVZFUl9UWVBFX0NPTU1JVF9HUkFQSBAHEh8KG1JFVFJJRVZFUl9UWVBFX01PUlBIX05PUk1BTBAIEiEKHVJFVFJJRVZFUl9UWVBFX01PUlBIX0FEVkFOQ0VEEAkSIQodUkVUUklFVkVSX1RZUEVfR1JBUEhfQ0xVU1RFUlMQChIdChlSRVRSSUVWRVJfVFlQRV9PUEVOU0VBUkNIEAtCGPICFU9QRU5fVE9fT1BBUVVFX0hZQlJJRGIGcHJvdG8z",
    [
      codeiumCommonPb.file_third_party_jetski_codeium_common_pb_codeium_common,
      file_third_party_jetski_context_module_pb_context_module,
      file_third_party_jetski_index_pb_index,
    ]
  );
  messageDesc(file_third_party_jetski_code_edit_code_edit_pb_code_edit, 0);
  messageDesc(file_third_party_jetski_code_edit_code_edit_pb_code_edit, 1);
  messageDesc(file_third_party_jetski_code_edit_code_edit_pb_code_edit, 2);
  messageDesc(file_third_party_jetski_code_edit_code_edit_pb_code_edit, 3);
  messageDesc(file_third_party_jetski_code_edit_code_edit_pb_code_edit, 4);
  messageDesc(file_third_party_jetski_code_edit_code_edit_pb_code_edit, 5);
  messageDesc(file_third_party_jetski_code_edit_code_edit_pb_code_edit, 6);
  messageDesc(file_third_party_jetski_code_edit_code_edit_pb_code_edit, 7);
  messageDesc(file_third_party_jetski_code_edit_code_edit_pb_code_edit, 8);
  messageDesc(file_third_party_jetski_code_edit_code_edit_pb_code_edit, 9);
  messageDesc(file_third_party_jetski_code_edit_code_edit_pb_code_edit, 10);
  messageDesc(file_third_party_jetski_code_edit_code_edit_pb_code_edit, 11);
  messageDesc(file_third_party_jetski_code_edit_code_edit_pb_code_edit, 12);
  messageDesc(file_third_party_jetski_code_edit_code_edit_pb_code_edit, 13);
  messageDesc(file_third_party_jetski_code_edit_code_edit_pb_code_edit, 14);
  messageDesc(file_third_party_jetski_code_edit_code_edit_pb_code_edit, 15);
  messageDesc(file_third_party_jetski_code_edit_code_edit_pb_code_edit, 16);
  messageDesc(file_third_party_jetski_code_edit_code_edit_pb_code_edit, 17);
  messageDesc(file_third_party_jetski_code_edit_code_edit_pb_code_edit, 18);
  enumDesc(file_third_party_jetski_code_edit_code_edit_pb_code_edit, 0);
  enumDesc(file_third_party_jetski_code_edit_code_edit_pb_code_edit, 1);
  enumDesc(file_third_party_jetski_code_edit_code_edit_pb_code_edit, 2);
  enumDesc(file_third_party_jetski_code_edit_code_edit_pb_code_edit, 3);
  file_third_party_jetski_project_pb_project = fileDesc(
    "Cit0aGlyZF9wYXJ0eS9qZXRza2kvcHJvamVjdF9wYi9wcm9qZWN0LnByb3RvEg5leGEucHJvamVjdF9wYiLAAQoIUmVzb3VyY2USFAoKZm9sZGVyX3VyaRgBIAEoCUgAEioKB2dvb2dsZTMYAiABKAsyFy5leGEucHJvamVjdF9wYi5Hb29nbGUzSAASLwoKZ2l0X2ZvbGRlchgDIAEoCzIZLmV4YS5wcm9qZWN0X3BiLkdpdEZvbGRlckgAEjkKD3JlbW90ZV9yZXNvdXJjZRgEIAEoCzIeLmV4YS5wcm9qZWN0X3BiLlJlbW90ZVJlc291cmNlSABCBgoEdHlwZSKfAQoHR29vZ2xlMxIzCglmb3JrX3R5cGUYASABKA4yIC5leGEucHJvamVjdF9wYi5Hb29nbGUzLkZvcmtUeXBlIl8KCEZvcmtUeXBlEhkKFUZPUktfVFlQRV9VTlNQRUNJRklFRBAAEhMKD0ZPUktfVFlQRV9QSVBFUhABEhAKDEZPUktfVFlQRV9KShACEhEKDUZPUktfVFlQRV9GSUcQAyKKAQoJR2l0Rm9sZGVyEhIKCmZvbGRlcl91cmkYASABKAkSFgoOZGVmYXVsdF9icmFuY2gYAiABKAkSFwoLYWxsb3dfd3JpdGUYAyABKAhCAhgBSgQIBBAIUghpY29uX3VybFIMZGlzcGxheV9uYW1lUg1yZXNvdXJjZV90eXBlUgtyZXNvdXJjZV9pZCKoAQoOUmVtb3RlUmVzb3VyY2USDAoEdHlwZRgBIAEoCRITCgtyZXNvdXJjZV9pZBgCIAEoCRIUCgxkaXNwbGF5X25hbWUYAyABKAkSEAoIaWNvbl91cmwYBCABKAkSCwoDdXJsGAUgASgJEhcKCmlzX3ByaXZhdGUYBiABKAhIAIgBARIWCg5kZWZhdWx0X2JyYW5jaBgHIAEoCUINCgtfaXNfcHJpdmF0ZSIeCg9Db252ZXJzYXRpb25JZHMSCwoDaWRzGAEgAygJIkYKE1Byb2plY3RDb252ZXJzYXRpb24SFwoPY29udmVyc2F0aW9uX2lkGAEgASgJEhYKDmVudmlyb25tZW50X2lkGAIgASgJIlIKFFByb2plY3RDb252ZXJzYXRpb25zEjoKDWNvbnZlcnNhdGlvbnMYASADKAsyIy5leGEucHJvamVjdF9wYi5Qcm9qZWN0Q29udmVyc2F0aW9uIjgKCVJlc291cmNlcxIrCglyZXNvdXJjZXMYASADKAsyGC5leGEucHJvamVjdF9wYi5SZXNvdXJjZSJVCgtFbnZpcm9ubWVudBIKCgJpZBgBIAEoCRIMCgRuYW1lGAIgASgJEiwKCXJlc291cmNlcxgDIAEoCzIZLmV4YS5wcm9qZWN0X3BiLlJlc291cmNlcyJBCgxFbnZpcm9ubWVudHMSMQoMZW52aXJvbm1lbnRzGAEgAygLMhsuZXhhLnByb2plY3RfcGIuRW52aXJvbm1lbnQidwoQUGVybWlzc2lvbkdyYW50cxJIChFwZXJtaXNzaW9uX2dyYW50cxgCIAEoCzItLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5QZXJtaXNzaW9uR3JhbnRzQ29uZmlnEhMKC3YyX21pZ3JhdGVkGAMgASgISgQIARACIsMBChZTZWN1cml0eVBsdWdpblNldHRpbmdzEjcKA2NsaRgBIAEoCzIqLmV4YS5wcm9qZWN0X3BiLlNlY3VyaXR5UGx1Z2luU2V0dGluZ3MuQ2xpEj0KBnZldHRlZBgCIAEoCzItLmV4YS5wcm9qZWN0X3BiLlNlY3VyaXR5UGx1Z2luU2V0dGluZ3MuVmV0dGVkGhYKA0NsaRIPCgdlbmFibGVkGAEgASgIGhkKBlZldHRlZBIPCgdlbmFibGVkGAEgASgIIr4FCg9Qcm9qZWN0U2V0dGluZ3MSRQoSZmlsZV9hY2Nlc3NfcG9saWN5GAEgASgOMikuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkFnZW50U2V0dGluZ1BvbGljeRJCCg9pbnRlcm5ldF9wb2xpY3kYAiABKA4yKS5leGEuY29kZWl1bV9jb21tb25fcGIuQWdlbnRTZXR0aW5nUG9saWN5EhkKDHNhbmRib3hfbW9kZRgDIAEoCEgAiAEBElIKFWF1dG9fZXhlY3V0aW9uX3BvbGljeRgEIAEoDjIzLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5DYXNjYWRlQ29tbWFuZHNBdXRvRXhlY3V0aW9uEkcKFGFydGlmYWN0X3Jldmlld19tb2RlGAUgASgOMikuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkFydGlmYWN0UmV2aWV3TW9kZRImChplbmFibGVfcGVybWlzc2lvbmVkX2dpdGh1YhgGIAEoCEICGAESHwoSc2hlbGxfc2V0dXBfc2NyaXB0GAcgASgJSAGIAQESRwoRcGVybWlzc2lvbl9wcmVzZXQYCCABKA4yLC5leGEuY29kZWl1bV9jb21tb25fcGIuQWdlbnRQZXJtaXNzaW9uUHJlc2V0Ek4KEHNlY3VyaXR5X3BsdWdpbnMYCSADKAsyNC5leGEucHJvamVjdF9wYi5Qcm9qZWN0U2V0dGluZ3MuU2VjdXJpdHlQbHVnaW5zRW50cnkaXgoUU2VjdXJpdHlQbHVnaW5zRW50cnkSCwoDa2V5GAEgASgJEjUKBXZhbHVlGAIgASgLMiYuZXhhLnByb2plY3RfcGIuU2VjdXJpdHlQbHVnaW5TZXR0aW5nczoCOAFCDwoNX3NhbmRib3hfbW9kZUIVChNfc2hlbGxfc2V0dXBfc2NyaXB0IogFCgdQcm9qZWN0EgoKAmlkGAEgASgJEgwKBG5hbWUYAiABKAkSRwoVcHJvamVjdF9jb252ZXJzYXRpb25zGAggASgLMiQuZXhhLnByb2plY3RfcGIuUHJvamVjdENvbnZlcnNhdGlvbnNCAhgBEjQKEXByb2plY3RfcmVzb3VyY2VzGAYgASgLMhkuZXhhLnByb2plY3RfcGIuUmVzb3VyY2VzEjIKDGVudmlyb25tZW50cxgHIAEoCzIcLmV4YS5wcm9qZWN0X3BiLkVudmlyb25tZW50cxI7ChFwZXJtaXNzaW9uX2dyYW50cxgJIAEoCzIgLmV4YS5wcm9qZWN0X3BiLlBlcm1pc3Npb25HcmFudHMSMQoIc2V0dGluZ3MYCiABKAsyHy5leGEucHJvamVjdF9wYi5Qcm9qZWN0U2V0dGluZ3MSMgoKdXBkYXRlZF9hdBgLIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXBCAhgBEh4KEWlzX3dvcmtzcGFjZV9vbmx5GAwgASgISACIAQESFQoIYXJjaGl2ZWQYDSABKAhIAYgBARIxCgxiYWNrZW5kX3R5cGUYDiABKA4yGy5leGEucHJvamVjdF9wYi5CYWNrZW5kVHlwZRI2Cgtjb29yZGluYXRvchgPIAEoCzIhLmV4YS5wcm9qZWN0X3BiLkNvb3JkaW5hdG9yQ29uZmlnEjUKB3NpZGVjYXIYECABKAsyJC5leGEucHJvamVjdF9wYi5TaWRlY2FyUHJvamVjdENvbmZpZ0IUChJfaXNfd29ya3NwYWNlX29ubHlCCwoJX2FyY2hpdmVkSgQIAxAESgQIBBAFSgQIBRAGIjMKFFNpZGVjYXJQcm9qZWN0Q29uZmlnEhsKCnNpZGVjYXJfaWQYASABKAlCB6Cg8JgB7A4iZgoRQ29vcmRpbmF0b3JDb25maWcSFQoEZ29hbBgBIAEoCUIHoKDwmAHsDhIMCgRpY29uGAIgASgJEg0KBWNvbG9yGAMgASgJEh0KDGluc3RydWN0aW9ucxgEIAEoCUIHoKDwmAHsDiqiAQoKRm9sZGVyVHlwZRIbChdGT0xERVJfVFlQRV9VTlNQRUNJRklFRBAAEh0KGUZPTERFUl9UWVBFX05PUk1BTF9GT0xERVIQARIaChZGT0xERVJfVFlQRV9HSVRfRk9MREVSEAISHgoaRk9MREVSX1RZUEVfR09PR0xFM19GT0xERVIQAxIcChhGT0xERVJfVFlQRV9OT05fRVhJU1RFTlQQBCqHAQoLQmFja2VuZFR5cGUSHAoYQkFDS0VORF9UWVBFX1VOU1BFQ0lGSUVEEAASFgoSQkFDS0VORF9UWVBFX0xPQ0FMEAESHgoaQkFDS0VORF9UWVBFX1JFTU9URV9BSUNPREUQAhIiCh5CQUNLRU5EX1RZUEVfUkVNT1RFX0VOVEVSUFJJU0UQA2IGcHJvdG8z",
    [
      file_google_protobuf_timestamp,
      file_storage_datapol_annotations_proto_semantic_annotations,
      codeiumCommonPb.file_third_party_jetski_codeium_common_pb_codeium_common,
    ]
  );
  ResourceSchema = messageDesc(file_third_party_jetski_project_pb_project, 0);
  messageDesc(file_third_party_jetski_project_pb_project, 1);
  enumDesc(file_third_party_jetski_project_pb_project, 1, 0);
  GitFolderSchema = messageDesc(file_third_party_jetski_project_pb_project, 2);
  messageDesc(file_third_party_jetski_project_pb_project, 3);
  messageDesc(file_third_party_jetski_project_pb_project, 4);
  messageDesc(file_third_party_jetski_project_pb_project, 5);
  messageDesc(file_third_party_jetski_project_pb_project, 6);
  ResourcesSchema = messageDesc(file_third_party_jetski_project_pb_project, 7);
  EnvironmentSchema = messageDesc(file_third_party_jetski_project_pb_project, 8);
  messageDesc(file_third_party_jetski_project_pb_project, 9);
  PermissionGrantsSchema = messageDesc(file_third_party_jetski_project_pb_project, 10);
  SecurityPluginSettingsSchema = messageDesc(file_third_party_jetski_project_pb_project, 11);
  messageDesc(file_third_party_jetski_project_pb_project, 11, 0);
  messageDesc(file_third_party_jetski_project_pb_project, 11, 1);
  ProjectSettingsSchema = messageDesc(file_third_party_jetski_project_pb_project, 12);
  ProjectSchema = messageDesc(file_third_party_jetski_project_pb_project, 13);
  messageDesc(file_third_party_jetski_project_pb_project, 14);
  messageDesc(file_third_party_jetski_project_pb_project, 15);
  enumDesc(file_third_party_jetski_project_pb_project, 0);
  enumDesc(file_third_party_jetski_project_pb_project, 1);
  file_third_party_jetski_vcs_pb_vcs = fileDesc(
    "CiN0aGlyZF9wYXJ0eS9qZXRza2kvdmNzX3BiL3Zjcy5wcm90bxIKZXhhLnZjc19wYiLrAgoNVmNzRmlsZUNoYW5nZRILCgN1cmkYASABKAkSNgoJb3BlcmF0aW9uGAIgASgOMiMuZXhhLnZjc19wYi5WY3NGaWxlQ2hhbmdlLk9wZXJhdGlvbhIZCgxvcmlnaW5hbF91cmkYAyABKAlIAIgBARIZCgxjb250ZW50X2hhc2gYBCABKAlIAYgBARInCgVzdGF0cxgFIAEoCzIYLmV4YS52Y3NfcGIuVmNzRGlmZlN0YXRzIpMBCglPcGVyYXRpb24SFQoRT1BFUkFUSU9OX1VOS05PV04QABITCg9PUEVSQVRJT05fQURERUQQARIWChJPUEVSQVRJT05fTU9ESUZJRUQQAhIVChFPUEVSQVRJT05fREVMRVRFRBADEhUKEU9QRVJBVElPTl9SRU5BTUVEEAQSFAoQT1BFUkFUSU9OX0NPUElFRBAFQg8KDV9vcmlnaW5hbF91cmlCDwoNX2NvbnRlbnRfaGFzaCI0CgxWY3NEaWZmU3RhdHMSEQoJYWRkaXRpb25zGAEgASgFEhEKCWRlbGV0aW9ucxgCIAEoBSK5AQoPVmNzQ29uZmxpY3RGaWxlEhAKBHBhdGgYASABKAlCAhgBEi8KBXlvdXJzGAIgASgLMiAuZXhhLnZjc19wYi5WY3NDb25mbGljdEZpbGUuU2lkZRIwCgZ0aGVpcnMYAyABKAsyIC5leGEudmNzX3BiLlZjc0NvbmZsaWN0RmlsZS5TaWRlEgsKA3VyaRgEIAEoCRokCgRTaWRlEhIKBWxhYmVsGAIgASgJSACIAQFCCAoGX2xhYmVsIpICChBWY3NDb25mbGljdFN0YXRlEhMKC2luX2NvbmZsaWN0GAEgASgIEjkKCW9wZXJhdGlvbhgCIAEoDjImLmV4YS52Y3NfcGIuVmNzQ29uZmxpY3RTdGF0ZS5PcGVyYXRpb24SLgoJY29uZmxpY3RzGAMgAygLMhsuZXhhLnZjc19wYi5WY3NDb25mbGljdEZpbGUifgoJT3BlcmF0aW9uEhUKEU9QRVJBVElPTl9VTktOT1dOEAASEwoPT1BFUkFUSU9OX01FUkdFEAESFAoQT1BFUkFUSU9OX1JFQkFTRRACEhkKFU9QRVJBVElPTl9DSEVSUllfUElDSxADEhQKEE9QRVJBVElPTl9FVk9MVkUQBCLzBwoJVmNzQ29tbWl0EgoKAmlkGAEgASgJEhYKCWNoYW5nZV9pZBgCIAEoCUgAiAEBEhIKCnBhcmVudF9pZHMYAyADKAkSLAoGYXV0aG9yGAQgASgLMhwuZXhhLnZjc19wYi5WY3NDb21taXQuQXV0aG9yEhQKDHRpbWVzdGFtcF9tcxgFIAEoAxIuCgdtZXNzYWdlGAYgASgLMh0uZXhhLnZjc19wYi5WY3NDb21taXQuTWVzc2FnZRIsCgZzdGF0dXMYByABKAsyHC5leGEudmNzX3BiLlZjc0NvbW1pdC5TdGF0dXMSKAoEcmVmcxgIIAEoCzIaLmV4YS52Y3NfcGIuVmNzQ29tbWl0LlJlZnMSNwoJZXZvbHV0aW9uGAkgASgLMh8uZXhhLnZjc19wYi5WY3NDb21taXQuRXZvbHV0aW9uSAGIAQESMwoHbGluZWFnZRgKIAEoCzIdLmV4YS52Y3NfcGIuVmNzQ29tbWl0LkxpbmVhZ2VIAogBARpQCgZBdXRob3ISDAoEbmFtZRgBIAEoCRISCgVlbWFpbBgCIAEoCUgAiAEBEhEKBGxkYXAYAyABKAlIAYgBAUIICgZfZW1haWxCBwoFX2xkYXAaLwoHTWVzc2FnZRIPCgdzdWJqZWN0GAEgASgJEhMKC2Rlc2NyaXB0aW9uGAIgASgJGrkBCgZTdGF0dXMSEQoJaXNfYWN0aXZlGAEgASgIEhQKDGlzX3N1Ym1pdHRlZBgCIAEoCBIQCghpc19kcmFmdBgDIAEoCBIWCglpc19zZWNyZXQYBCABKAhIAIgBARIVCghpc19lbXB0eRgFIAEoCEgBiAEBEhkKDGhhc19jb25mbGljdBgGIAEoCEgCiAEBQgwKCl9pc19zZWNyZXRCCwoJX2lzX2VtcHR5Qg8KDV9oYXNfY29uZmxpY3QaUQoEUmVmcxIQCghicmFuY2hlcxgBIAMoCRIRCglib29rbWFya3MYAiADKAkSDAoEdGFncxgDIAMoCRIWCg53b3JraW5nX2NvcGllcxgEIAMoCRpzCglFdm9sdXRpb24SEwoLaXNfb2Jzb2xldGUYASABKAgSEwoLaXNfb3JwaGFuZWQYAiABKAgSFAoMaXNfZGl2ZXJnZW50GAMgASgIEhIKCnN1Y2Nlc3NvcnMYBCADKAkSEgoKcHJlY3Vyc29ycxgFIAMoCRpFCgdMaW5lYWdlEhAKCGlzX3RydW5rGAEgASgIEhgKC3RydW5rX29yZGVyGAIgASgDSACIAQFCDgoMX3RydW5rX29yZGVyQgwKCl9jaGFuZ2VfaWRCDAoKX2V2b2x1dGlvbkIKCghfbGluZWFnZSLRBwoRVmNzV29ya3NwYWNlU3RhdGUSJQoIdmNzX3R5cGUYASABKA4yEy5leGEudmNzX3BiLlZjc1R5cGUSGAoLY3VycmVudF9yZWYYAiABKAlIAIgBARIdChBhY3RpdmVfY29tbWl0X2lkGAMgASgJSAGIAQESJgoHY29tbWl0cxgEIAMoCzIVLmV4YS52Y3NfcGIuVmNzQ29tbWl0EjwKGXdvcmtpbmdfZGlyZWN0b3J5X2NoYW5nZXMYBSADKAsyGS5leGEudmNzX3BiLlZjc0ZpbGVDaGFuZ2USOQoOY29uZmxpY3Rfc3RhdGUYBiABKAsyHC5leGEudmNzX3BiLlZjc0NvbmZsaWN0U3RhdGVIAogBARI5Chd3b3JraW5nX2RpcmVjdG9yeV9zdGF0cxgRIAEoCzIYLmV4YS52Y3NfcGIuVmNzRGlmZlN0YXRzEi4KDHN0YWdlZF9zdGF0cxgSIAEoCzIYLmV4YS52Y3NfcGIuVmNzRGlmZlN0YXRzEi4KDGJyYW5jaF9zdGF0cxgTIAEoCzIYLmV4YS52Y3NfcGIuVmNzRGlmZlN0YXRzEjEKDnN0YWdlZF9jaGFuZ2VzGAcgAygLMhkuZXhhLnZjc19wYi5WY3NGaWxlQ2hhbmdlEjEKDmJyYW5jaF9jaGFuZ2VzGAggAygLMhkuZXhhLnZjc19wYi5WY3NGaWxlQ2hhbmdlEiEKFG1lcmdlX2Jhc2VfY29tbWl0X2lkGAkgASgJSAOIAQESGgoNdGFyZ2V0X2JyYW5jaBgKIAEoCUgEiAEBEhwKD3Vwc3RyZWFtX2JyYW5jaBgNIAEoCUgFiAEBEhoKDWNvbW1pdHNfYWhlYWQYDiABKAVIBogBARIbCg5jb21taXRzX2JlaGluZBgPIAEoBUgHiAEBEhwKD2hhc19wdXNoX3JlbW90ZRgQIAEoCEgIiAEBEhYKCXJlcG9fcGF0aBgLIAEoCUgJiAEBEjAKCXN1Yl9yZXBvcxgMIAMoCzIdLmV4YS52Y3NfcGIuVmNzV29ya3NwYWNlU3RhdGVCDgoMX2N1cnJlbnRfcmVmQhMKEV9hY3RpdmVfY29tbWl0X2lkQhEKD19jb25mbGljdF9zdGF0ZUIXChVfbWVyZ2VfYmFzZV9jb21taXRfaWRCEAoOX3RhcmdldF9icmFuY2hCEgoQX3Vwc3RyZWFtX2JyYW5jaEIQCg5fY29tbWl0c19haGVhZEIRCg9fY29tbWl0c19iZWhpbmRCEgoQX2hhc19wdXNoX3JlbW90ZUIMCgpfcmVwb19wYXRoIkAKCkpKV29ya3RyZWUSHwoXYmFzZV9jb21taXRfZGVzY3JpcHRpb24YAiABKAkSCwoDdXJpGAMgASgJSgQIARACKpkBCgdWY3NUeXBlEhgKFFZDU19UWVBFX1VOU1BFQ0lGSUVEEAASEgoOVkNTX1RZUEVfUElQRVIQARIQCgxWQ1NfVFlQRV9GSUcQAhIPCgtWQ1NfVFlQRV9KShADEhAKDFZDU19UWVBFX0dJVBAEEhUKEVZDU19UWVBFX0dPQl9SRVBPEAUSFAoQVkNTX1RZUEVfR09CX0NPRxAGYgZwcm90bzM"
  );
  messageDesc(file_third_party_jetski_vcs_pb_vcs, 0);
  enumDesc(file_third_party_jetski_vcs_pb_vcs, 0, 0);
  messageDesc(file_third_party_jetski_vcs_pb_vcs, 1);
  messageDesc(file_third_party_jetski_vcs_pb_vcs, 2);
  messageDesc(file_third_party_jetski_vcs_pb_vcs, 2, 0);
  messageDesc(file_third_party_jetski_vcs_pb_vcs, 3);
  enumDesc(file_third_party_jetski_vcs_pb_vcs, 3, 0);
  messageDesc(file_third_party_jetski_vcs_pb_vcs, 4);
  messageDesc(file_third_party_jetski_vcs_pb_vcs, 4, 0);
  messageDesc(file_third_party_jetski_vcs_pb_vcs, 4, 1);
  messageDesc(file_third_party_jetski_vcs_pb_vcs, 4, 2);
  messageDesc(file_third_party_jetski_vcs_pb_vcs, 4, 3);
  messageDesc(file_third_party_jetski_vcs_pb_vcs, 4, 4);
  messageDesc(file_third_party_jetski_vcs_pb_vcs, 4, 5);
  VcsWorkspaceStateSchema = messageDesc(file_third_party_jetski_vcs_pb_vcs, 5);
  messageDesc(file_third_party_jetski_vcs_pb_vcs, 6);
  enumDesc(file_third_party_jetski_vcs_pb_vcs, 0);
  file_third_party_jetski_jetbox_state_pb_jetbox_state = fileDesc(
    "CjV0aGlyZF9wYXJ0eS9qZXRza2kvamV0Ym94X3N0YXRlX3BiL2pldGJveF9zdGF0ZS5wcm90bxIPamV0Ym94X3N0YXRlX3BiIlcKE1Bvc3RPbmJvYXJkaW5nU3RhdGUSQAoPY29tcGxldGVkX3N0ZXBzGAEgAygOMicuamV0Ym94X3N0YXRlX3BiLlBvc3RPbmJvYXJkaW5nU3RlcFR5cGUi0iMKDFVzZXJTZXR0aW5ncxJSChVhdXRvX2V4ZWN1dGlvbl9wb2xpY3kYASABKA4yMy5leGEuY29kZWl1bV9jb21tb25fcGIuQ2FzY2FkZUNvbW1hbmRzQXV0b0V4ZWN1dGlvbhJHChRhcnRpZmFjdF9yZXZpZXdfbW9kZRgCIAEoDjIpLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5BcnRpZmFjdFJldmlld01vZGUSNwomYWxsb3dfYWdlbnRfYWNjZXNzX25vbl93b3Jrc3BhY2VfZmlsZXMYAyABKAhCAhgBSACIAQESHAoQYWxsb3dlZF9jb21tYW5kcxgEIAMoCUICGAESGwoPZGVuaWVkX2NvbW1hbmRzGAUgAygJQgIYARI+Cg1wbGFubmluZ19tb2RlGAYgASgOMiMuZXhhLmNvZGVpdW1fY29tbW9uX3BiLlBsYW5uaW5nTW9kZUICGAESJAoTc2VjdXJlX21vZGVfZW5hYmxlZBgHIAEoCEICGAFIAYgBARI1CiRhbGxvd19jYXNjYWRlX2FjY2Vzc19naXRpZ25vcmVfZmlsZXMYCCABKAhCAhgBSAKIAQESJAoXZW5hYmxlX3Rlcm1pbmFsX3NhbmRib3gYCSABKAhIA4gBARIrCh5kaXNhYmxlX2RlZmF1bHRfY3VzdG9taXphdGlvbnMYCiABKAhIBIgBARJPChhnbG9iYWxfcGVybWlzc2lvbl9ncmFudHMYCyABKAsyLS5leGEuY29kZWl1bV9jb21tb25fcGIuUGVybWlzc2lvbkdyYW50c0NvbmZpZxJBChFhZ2VudF9lbnZpcm9ubWVudBgMIAEoDjIhLmpldGJveF9zdGF0ZV9wYi5BZ2VudEVudmlyb25tZW50SAWIAQESIwoSdmVyYm9zZV9hZ2VudF9jaGF0GA0gASgIQgIYAUgGiAEBEiIKFXNhbmRib3hfYWxsb3dfbmV0d29yaxgOIAEoCEgHiAEBElgKIG5vbl93b3Jrc3BhY2VfZmlsZV9hY2Nlc3NfcG9saWN5GBEgASgOMikuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkFnZW50U2V0dGluZ1BvbGljeUgIiAEBEk4KFmludGVybmV0X2FjY2Vzc19wb2xpY3kYEiABKA4yKS5leGEuY29kZWl1bV9jb21tb25fcGIuQWdlbnRTZXR0aW5nUG9saWN5SAmIAQESMwoiYWxsb3dfYWdlbnRfYWNjZXNzX2dpdGlnbm9yZV9maWxlcxgTIAEoCEICGAFICogBARIuCgp0aGVtZV9tb2RlGBQgASgOMhouamV0Ym94X3N0YXRlX3BiLlRoZW1lTW9kZRJDChhjdXN0b21fdGhlbWVfc2VlZHNfbGlnaHQYFSABKAsyIS5qZXRib3hfc3RhdGVfcGIuQ3VzdG9tVGhlbWVTZWVkcxJCChdjdXN0b21fdGhlbWVfc2VlZHNfZGFyaxgWIAEoCzIhLmpldGJveF9zdGF0ZV9wYi5DdXN0b21UaGVtZVNlZWRzElQKG2Jyb3dzZXJfanNfZXhlY3V0aW9uX3BvbGljeRgXIAEoDjIvLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Ccm93c2VySnNFeGVjdXRpb25Qb2xpY3kSIgoVbWF4X2Nsb25lZF93b3Jrc3BhY2VzGBggASgFSAuIAQESJQoYbWF4X2Nsb25lc19wZXJfd29ya3NwYWNlGBkgASgFSAyIAQESIgoVZGlzYWJsZV9lYWdlcl9jbG9uaW5nGBogASgISA2IAQESFwoKZ2NwX3JlZ2lvbhgbIAEoCUgOiAEBEiMKFnJlbW90ZV9jb250cm9sX2VuYWJsZWQYHCABKAhID4gBARIbCg51c2VfYWlfY3JlZGl0cxgdIAEoCEgQiAEBEh8KDmFjdGl2ZV9wcm9maWxlGB4gASgJQgIYAUgRiAEBEkMKEmNvbnZlcnNhdGlvbl93aWR0aBgfIAEoDjIiLmpldGJveF9zdGF0ZV9wYi5Db252ZXJzYXRpb25XaWR0aEgSiAEBEiQKF3JlbW90ZV9jb250cm9sX2hvc3RuYW1lGCEgASgJSBOIAQESKAobY2xpX3JlbW90ZV9jb250cm9sX2hvc3RuYW1lGCogASgJSBSIAQESVQogcXVldWVkX21lc3NhZ2VfZGVsaXZlcnlfc3RyYXRlZ3kYIiABKA4yJi5leGEuY29ydGV4X3BiLk1lc3NhZ2VEZWxpdmVyeVN0cmF0ZWd5SBWIAQESQQoNZ29vZ2xlX2NvbmZpZxgjIAEoCzIlLmpldGJveF9zdGF0ZV9wYi5Hb29nbGVTcGVjaWZpY0NvbmZpZ0gWiAEBEiIKFWVuYWJsZV9idXNpbmVzc19sb2dpbhgkIAEoCEgXiAEBEjQKJ2VuYWJsZV9ub3RpZmljYXRpb25zX2Zvcl9zcGVjaWFsX2V2ZW50cxglIAEoCEgYiAEBEi8KHmVuYWJsZV9wZXJzb25hbF9jdXN0b21pemF0aW9ucxgmIAEoCEICGAFIGYgBARIfChJzaGVsbF9zZXR1cF9zY3JpcHQYJyABKAlIGogBARItCiBlbmFibGVfc291bmRzX2Zvcl9zcGVjaWFsX2V2ZW50cxgoIAEoCEgbiAEBEkcKEXBlcm1pc3Npb25fcHJlc2V0GCkgASgOMiwuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkFnZW50UGVybWlzc2lvblByZXNldBIXCgplbmFibGVfYWRjGCsgASgISByIAQESKgodcGVybWlzc2lvbl9ncmFudHNfdjJfbWlncmF0ZWQYLCABKAhIHYgBARIsCh9zYW5kYm94X2VuYWJsZWRfYXRfdjJfbWlncmF0aW9uGC0gASgISB6IAQESIAoTdmVydGV4X3NlcnZpY2VfdGllchguIAEoCUgfiAEBEkYKDXNhbmRib3hfcHJveHkYLyABKAsyKi5qZXRib3hfc3RhdGVfcGIuVXNlclNldHRpbmdzLlNhbmRib3hQcm94eUggiAEBEkMKEnRlcm1pbmFsX3BsYWNlbWVudBgwIAEoDjIiLmpldGJveF9zdGF0ZV9wYi5UZXJtaW5hbFBsYWNlbWVudEghiAEBEh8KEmFnZW50X3NvdW5kX3ZvbHVtZRgxIAEoBUgiiAEBEhcKCnZvaWNlX25hbWUYMiABKAlII4gBARIZCgx2b2ljZV92b2x1bWUYMyABKAVIJIgBARIiChV2b2ljZV9pbnB1dF9kZXZpY2VfaWQYNCABKAlIJYgBARJEChJjdXN0b21fa2V5YmluZGluZ3MYNSABKAsyKC5qZXRib3hfc3RhdGVfcGIuQ3VzdG9tS2V5YmluZGluZ3NDb25maWcSJwoadmVyYm9zZV9jb252ZXJzYXRpb25fc3RlcHMYNiABKAhIJogBARIYCgt2b2ljZV9zcGVlZBg3IAEoAUgniAEBEiwKH2NvbnRleHRfdXNhZ2VfaW5kaWNhdG9yX2VuYWJsZWQYOSABKAhIKIgBARI7Cg5hcnRpZmFjdF93aWR0aBg6IAEoDjIeLmpldGJveF9zdGF0ZV9wYi5BcnRpZmFjdFdpZHRoSCmIAQESNQoIY29udHJhc3QYOyABKA4yHi5qZXRib3hfc3RhdGVfcGIuQ29udHJhc3RMZXZlbEgqiAEBEhYKCWZvbnRfc2l6ZRg8IAEoBUgriAEBEikKHGN1c3RvbV9jb250ZXh0X21lbnVzX2VuYWJsZWQYPSABKAhILIgBARIfChJzY3JlZW5fcmVhZGVyX21vZGUYPiABKAhILYgBARI9ChJvcmNoZXN0cmF0b3JfbW9kZWwYPyABKA4yHC5leGEuY29kZWl1bV9jb21tb25fcGIuTW9kZWxILogBARJGChtvcmNoZXN0cmF0b3JfZXhlY3V0b3JfbW9kZWwYQCABKA4yHC5leGEuY29kZWl1bV9jb21tb25fcGIuTW9kZWxIL4gBARr0AQoMU2FuZGJveFByb3h5EkIKBGh0dHAYASABKAsyLy5qZXRib3hfc3RhdGVfcGIuVXNlclNldHRpbmdzLlNhbmRib3hQcm94eS5IdHRwSACIAQEalgEKBEh0dHASFAoHYWRkcmVzcxgBIAEoCUgAiAEBEhYKCWNlcnRfZmlsZRgCIAEoCUgBiAEBEhUKCHVzZXJuYW1lGAMgASgJSAKIAQESFQoIcGFzc3dvcmQYBCABKAlIA4gBAUIKCghfYWRkcmVzc0IMCgpfY2VydF9maWxlQgsKCV91c2VybmFtZUILCglfcGFzc3dvcmRCBwoFX2h0dHBCKQonX2FsbG93X2FnZW50X2FjY2Vzc19ub25fd29ya3NwYWNlX2ZpbGVzQhYKFF9zZWN1cmVfbW9kZV9lbmFibGVkQicKJV9hbGxvd19jYXNjYWRlX2FjY2Vzc19naXRpZ25vcmVfZmlsZXNCGgoYX2VuYWJsZV90ZXJtaW5hbF9zYW5kYm94QiEKH19kaXNhYmxlX2RlZmF1bHRfY3VzdG9taXphdGlvbnNCFAoSX2FnZW50X2Vudmlyb25tZW50QhUKE192ZXJib3NlX2FnZW50X2NoYXRCGAoWX3NhbmRib3hfYWxsb3dfbmV0d29ya0IjCiFfbm9uX3dvcmtzcGFjZV9maWxlX2FjY2Vzc19wb2xpY3lCGQoXX2ludGVybmV0X2FjY2Vzc19wb2xpY3lCJQojX2FsbG93X2FnZW50X2FjY2Vzc19naXRpZ25vcmVfZmlsZXNCGAoWX21heF9jbG9uZWRfd29ya3NwYWNlc0IbChlfbWF4X2Nsb25lc19wZXJfd29ya3NwYWNlQhgKFl9kaXNhYmxlX2VhZ2VyX2Nsb25pbmdCDQoLX2djcF9yZWdpb25CGQoXX3JlbW90ZV9jb250cm9sX2VuYWJsZWRCEQoPX3VzZV9haV9jcmVkaXRzQhEKD19hY3RpdmVfcHJvZmlsZUIVChNfY29udmVyc2F0aW9uX3dpZHRoQhoKGF9yZW1vdGVfY29udHJvbF9ob3N0bmFtZUIeChxfY2xpX3JlbW90ZV9jb250cm9sX2hvc3RuYW1lQiMKIV9xdWV1ZWRfbWVzc2FnZV9kZWxpdmVyeV9zdHJhdGVneUIQCg5fZ29vZ2xlX2NvbmZpZ0IYChZfZW5hYmxlX2J1c2luZXNzX2xvZ2luQioKKF9lbmFibGVfbm90aWZpY2F0aW9uc19mb3Jfc3BlY2lhbF9ldmVudHNCIQofX2VuYWJsZV9wZXJzb25hbF9jdXN0b21pemF0aW9uc0IVChNfc2hlbGxfc2V0dXBfc2NyaXB0QiMKIV9lbmFibGVfc291bmRzX2Zvcl9zcGVjaWFsX2V2ZW50c0INCgtfZW5hYmxlX2FkY0IgCh5fcGVybWlzc2lvbl9ncmFudHNfdjJfbWlncmF0ZWRCIgogX3NhbmRib3hfZW5hYmxlZF9hdF92Ml9taWdyYXRpb25CFgoUX3ZlcnRleF9zZXJ2aWNlX3RpZXJCEAoOX3NhbmRib3hfcHJveHlCFQoTX3Rlcm1pbmFsX3BsYWNlbWVudEIVChNfYWdlbnRfc291bmRfdm9sdW1lQg0KC192b2ljZV9uYW1lQg8KDV92b2ljZV92b2x1bWVCGAoWX3ZvaWNlX2lucHV0X2RldmljZV9pZEIdChtfdmVyYm9zZV9jb252ZXJzYXRpb25fc3RlcHNCDgoMX3ZvaWNlX3NwZWVkQiIKIF9jb250ZXh0X3VzYWdlX2luZGljYXRvcl9lbmFibGVkQhEKD19hcnRpZmFjdF93aWR0aEILCglfY29udHJhc3RCDAoKX2ZvbnRfc2l6ZUIfCh1fY3VzdG9tX2NvbnRleHRfbWVudXNfZW5hYmxlZEIVChNfc2NyZWVuX3JlYWRlcl9tb2RlQhUKE19vcmNoZXN0cmF0b3JfbW9kZWxCHgocX29yY2hlc3RyYXRvcl9leGVjdXRvcl9tb2RlbEoECA8QEEoECBAQEUoECCAQISK2AQoQQ3VzdG9tS2V5YmluZGluZxIQCgNtb2QYASABKAhIAIgBARIRCgRjdHJsGAIgASgISAGIAQESEAoDYWx0GAMgASgISAKIAQESEgoFc2hpZnQYBCABKAhIA4gBARIQCgNrZXkYBSABKAlIBIgBARIRCgRjb2RlGAYgASgJSAWIAQFCBgoEX21vZEIHCgVfY3RybEIGCgRfYWx0QggKBl9zaGlmdEIGCgRfa2V5QgcKBV9jb2RlIksKFEN1c3RvbUtleWJpbmRpbmdMaXN0EjMKCGJpbmRpbmdzGAEgAygLMiEuamV0Ym94X3N0YXRlX3BiLkN1c3RvbUtleWJpbmRpbmciwwEKG1BsYXRmb3JtS2V5YmluZGluZ092ZXJyaWRlcxJMCghjb21tYW5kcxgBIAMoCzI6LmpldGJveF9zdGF0ZV9wYi5QbGF0Zm9ybUtleWJpbmRpbmdPdmVycmlkZXMuQ29tbWFuZHNFbnRyeRpWCg1Db21tYW5kc0VudHJ5EgsKA2tleRgBIAEoCRI0CgV2YWx1ZRgCIAEoCzIlLmpldGJveF9zdGF0ZV9wYi5DdXN0b21LZXliaW5kaW5nTGlzdDoCOAEi0AEKF0N1c3RvbUtleWJpbmRpbmdzQ29uZmlnEjkKA21hYxgBIAEoCzIsLmpldGJveF9zdGF0ZV9wYi5QbGF0Zm9ybUtleWJpbmRpbmdPdmVycmlkZXMSPQoHd2luZG93cxgCIAEoCzIsLmpldGJveF9zdGF0ZV9wYi5QbGF0Zm9ybUtleWJpbmRpbmdPdmVycmlkZXMSOwoFbGludXgYAyABKAsyLC5qZXRib3hfc3RhdGVfcGIuUGxhdGZvcm1LZXliaW5kaW5nT3ZlcnJpZGVzImgKFFNpZGViYXJXb3Jrc3BhY2VJbmZvEhkKDGlzX2NvbGxhcHNlZBgBIAEoCEgAiAEBEhYKCWlzX2hpZGRlbhgCIAEoCEgBiAEBQg8KDV9pc19jb2xsYXBzZWRCDAoKX2lzX2hpZGRlbiK5AQoSQ3VzdG9tTW9kZWxzQ29uZmlnEkwKDWN1c3RvbV9tb2RlbHMYASADKAsyNS5qZXRib3hfc3RhdGVfcGIuQ3VzdG9tTW9kZWxzQ29uZmlnLkN1c3RvbU1vZGVsc0VudHJ5GlUKEUN1c3RvbU1vZGVsc0VudHJ5EgsKA2tleRgBIAEoCRIvCgV2YWx1ZRgCIAEoCzIgLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Nb2RlbEluZm86AjgBIqQCChBDdXN0b21UaGVtZVNlZWRzEhcKCmJhY2tncm91bmQYASABKAlIAIgBARIUCgdwcmltYXJ5GAIgASgJSAGIAQESIAoTZm9yZWdyb3VuZF9vdmVycmlkZRgDIAEoCUgCiAEBEigKG3ByaW1hcnlfZm9yZWdyb3VuZF9vdmVycmlkZRgEIAEoCUgDiAEBEiUKGGNvZGVfZm9yZWdyb3VuZF9vdmVycmlkZRgFIAEoCUgEiAEBQg0KC19iYWNrZ3JvdW5kQgoKCF9wcmltYXJ5QhYKFF9mb3JlZ3JvdW5kX292ZXJyaWRlQh4KHF9wcmltYXJ5X2ZvcmVncm91bmRfb3ZlcnJpZGVCGwoZX2NvZGVfZm9yZWdyb3VuZF9vdmVycmlkZSJkChJDb2dXb3Jrc3BhY2VDb25maWcSFgoJcmVwb19uYW1lGAEgASgJSACIAQESGAoLYnJhbmNoX25hbWUYAiABKAlIAYgBAUIMCgpfcmVwb19uYW1lQg4KDF9icmFuY2hfbmFtZSKYAgoUR29vZ2xlU3BlY2lmaWNDb25maWcSNQoTbWFnaWNfd29ya3NwYWNlX3ZjcxgBIAEoDjITLmV4YS52Y3NfcGIuVmNzVHlwZUgAiAEBEkwKGm1hZ2ljX3dvcmtzcGFjZV9jb2dfY29uZmlnGAIgASgLMiMuamV0Ym94X3N0YXRlX3BiLkNvZ1dvcmtzcGFjZUNvbmZpZ0gBiAEBEiYKGXN5bmNfampfd29ya3NwYWNlX3RvX2hlYWQYAyABKAhIAogBAUIWChRfbWFnaWNfd29ya3NwYWNlX3Zjc0IdChtfbWFnaWNfd29ya3NwYWNlX2NvZ19jb25maWdCHAoaX3N5bmNfampfd29ya3NwYWNlX3RvX2hlYWQinAEKFkdvb2dsZVNwZWNpZmljU2V0dGluZ3MSIwoXZ29vZ2xlM19wcm9qZWN0X2NyZWF0ZWQYASABKAhCAhgBEj0KG2RlZmF1bHRfbWFnaWNfd29ya3NwYWNlX3ZjcxgCIAEoDjITLmV4YS52Y3NfcGIuVmNzVHlwZUgAiAEBQh4KHF9kZWZhdWx0X21hZ2ljX3dvcmtzcGFjZV92Y3MiGwoLU2Vlbk51eFVpZHMSDAoEdWlkcxgBIAMoBSKaDAoOSmV0Ym94QXBwU3RhdGUSPQoPcG9zdF9vbmJvYXJkaW5nGAEgASgLMiQuamV0Ym94X3N0YXRlX3BiLlBvc3RPbmJvYXJkaW5nU3RhdGUSLwoJc2Vlbl9udXhzGAIgASgLMhwuamV0Ym94X3N0YXRlX3BiLlNlZW5OdXhVaWRzEiMKG3NpZGViYXJfd29ya3NwYWNlc19taWdyYXRlZBgDIAEoCBJACg9nb29nbGVfc2V0dGluZ3MYBCABKAsyJy5qZXRib3hfc3RhdGVfcGIuR29vZ2xlU3BlY2lmaWNTZXR0aW5ncxJJChphZ2VudF9vbmJvYXJkaW5nX2NvbXBsZXRlZBgFIAEoDjIlLmpldGJveF9zdGF0ZV9wYi5BZ2VudE9uYm9hcmRpbmdTdGF0ZRJSChJzaWRlYmFyX3dvcmtzcGFjZXMYBiADKAsyNi5qZXRib3hfc3RhdGVfcGIuSmV0Ym94QXBwU3RhdGUuU2lkZWJhcldvcmtzcGFjZXNFbnRyeRI/ChlsYXN0X3NlbGVjdGVkX2FnZW50X21vZGVsGAogASgOMhwuZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1vZGVsEkEKFGN1c3RvbV9tb2RlbHNfY29uZmlnGAsgASgLMiMuamV0Ym94X3N0YXRlX3BiLkN1c3RvbU1vZGVsc0NvbmZpZxI8ChFhZ2VudF9lbnZpcm9ubWVudBgNIAEoDjIhLmpldGJveF9zdGF0ZV9wYi5BZ2VudEVudmlyb25tZW50EiEKFHVzZXJfY29uZmlnX21pZ3JhdGVkGA4gASgISACIAQESRgocbWlncmF0ZV9jb252b3NfaW50b19wcm9qZWN0cxgQIAEoDjIgLmpldGJveF9zdGF0ZV9wYi5NaWdyYXRpb25TdGF0dXMSHgoRaW5zdGFsbGF0aW9uX3V1aWQYESABKAlIAYgBARJDChltaWdyYXRlX2ludGVybmFsX3Byb2plY3RzGBIgASgOMiAuamV0Ym94X3N0YXRlX3BiLk1pZ3JhdGlvblN0YXR1cxJRChxtaWdyYXRlX3JldHJvYWN0aXZlX3Byb2plY3RzGBMgASgOMisuamV0Ym94X3N0YXRlX3BiLlJldHJvYWN0aXZlTWlncmF0aW9uU3RhdHVzEjAKI29wdGVkX291dF9iZXN0X29mX25fYXV0b190cmlnZ2VyX2F0GBQgASgDSAKIAQESQwoKbWlncmF0aW9ucxgVIAMoCzIvLmpldGJveF9zdGF0ZV9wYi5KZXRib3hBcHBTdGF0ZS5NaWdyYXRpb25zRW50cnkSXQoYbWlncmF0aW9uX2ZhaWx1cmVfY291bnRzGBYgAygLMjsuamV0Ym94X3N0YXRlX3BiLkpldGJveEFwcFN0YXRlLk1pZ3JhdGlvbkZhaWx1cmVDb3VudHNFbnRyeRIyCgxwcm9kdWN0X3NraW4YFyABKA4yHC5qZXRib3hfc3RhdGVfcGIuUHJvZHVjdFNraW4aXwoWU2lkZWJhcldvcmtzcGFjZXNFbnRyeRILCgNrZXkYASABKAkSNAoFdmFsdWUYAiABKAsyJS5qZXRib3hfc3RhdGVfcGIuU2lkZWJhcldvcmtzcGFjZUluZm86AjgBGlMKD01pZ3JhdGlvbnNFbnRyeRILCgNrZXkYASABKAUSLwoFdmFsdWUYAiABKA4yIC5qZXRib3hfc3RhdGVfcGIuTWlncmF0aW9uU3RhdHVzOgI4ARo9ChtNaWdyYXRpb25GYWlsdXJlQ291bnRzRW50cnkSCwoDa2V5GAEgASgFEg0KBXZhbHVlGAIgASgFOgI4AUIXChVfdXNlcl9jb25maWdfbWlncmF0ZWRCFAoSX2luc3RhbGxhdGlvbl91dWlkQiYKJF9vcHRlZF9vdXRfYmVzdF9vZl9uX2F1dG9fdHJpZ2dlcl9hdEoECAcQCEoECAgQCUoECAkQCkoECAwQDUoECA8QEFISdmVyYm9zZV9hZ2VudF9jaGF0UiVtaWdyYXRlX2V4aXN0aW5nX2NvbnZvc19pbnRvX3Byb2plY3RzItUGCgVTdGF0ZRI9Cg9wb3N0X29uYm9hcmRpbmcYASABKAsyJC5qZXRib3hfc3RhdGVfcGIuUG9zdE9uYm9hcmRpbmdTdGF0ZRI0Cg11c2VyX3NldHRpbmdzGAIgASgLMh0uamV0Ym94X3N0YXRlX3BiLlVzZXJTZXR0aW5ncxJJChJzaWRlYmFyX3dvcmtzcGFjZXMYAyADKAsyLS5qZXRib3hfc3RhdGVfcGIuU3RhdGUuU2lkZWJhcldvcmtzcGFjZXNFbnRyeRI/ChlsYXN0X3NlbGVjdGVkX2FnZW50X21vZGVsGAQgASgOMhwuZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1vZGVsEkEKFGN1c3RvbV9tb2RlbHNfY29uZmlnGAUgASgLMiMuamV0Ym94X3N0YXRlX3BiLkN1c3RvbU1vZGVsc0NvbmZpZxIVCg1zZWVuX251eF91aWRzGAYgAygNEi4KCnRoZW1lX21vZGUYByABKA4yGi5qZXRib3hfc3RhdGVfcGIuVGhlbWVNb2RlEjQKDXByb2plY3Rfc3RvcmUYCiABKAsyGS5qZXRib3hfc3RhdGVfcGIuUHJvamVjdHNCAhgBEiMKG3NpZGViYXJfd29ya3NwYWNlc19taWdyYXRlZBgLIAEoCBJDChhjdXN0b21fdGhlbWVfc2VlZHNfbGlnaHQYDSABKAsyIS5qZXRib3hfc3RhdGVfcGIuQ3VzdG9tVGhlbWVTZWVkcxJCChdjdXN0b21fdGhlbWVfc2VlZHNfZGFyaxgOIAEoCzIhLmpldGJveF9zdGF0ZV9wYi5DdXN0b21UaGVtZVNlZWRzEh8KF2dvb2dsZTNfcHJvamVjdF9jcmVhdGVkGA8gASgIEkkKGmFnZW50X29uYm9hcmRpbmdfY29tcGxldGVkGBAgASgOMiUuamV0Ym94X3N0YXRlX3BiLkFnZW50T25ib2FyZGluZ1N0YXRlGl8KFlNpZGViYXJXb3Jrc3BhY2VzRW50cnkSCwoDa2V5GAEgASgJEjQKBXZhbHVlGAIgASgLMiUuamV0Ym94X3N0YXRlX3BiLlNpZGViYXJXb3Jrc3BhY2VJbmZvOgI4AUoECAgQCUoECAkQCkoECAwQDSI1CghQcm9qZWN0cxIpCghwcm9qZWN0cxgBIAMoCzIXLmV4YS5wcm9qZWN0X3BiLlByb2plY3QiVAoTV29ya3NwYWNlVHJ1c3RTdGF0ZRI9ChJ0cnVzdGVkX3dvcmtzcGFjZXMYASADKAsyIS5qZXRib3hfc3RhdGVfcGIuVHJ1c3RlZFdvcmtzcGFjZSI6ChBUcnVzdGVkV29ya3NwYWNlEgwKBHBhdGgYASABKAlKBAgCEANSEmdyYW50ZWRfYXRfdW5peF9tcyr8AQoWUG9zdE9uYm9hcmRpbmdTdGVwVHlwZRIpCiVQT1NUX09OQk9BUkRJTkdfU1RFUF9UWVBFX1VOU1BFQ0lGSUVEEAASLQopUE9TVF9PTkJPQVJESU5HX1NURVBfVFlQRV9NQU5BR0VSX1dFTENPTUUQARIoCiRQT1NUX09OQk9BUkRJTkdfU1RFUF9UWVBFX1VTQUdFX01PREUQAhIxCi1QT1NUX09OQk9BUkRJTkdfU1RFUF9UWVBFX0FHRU5UX0NPTkZJR1VSQVRJT04QAxIrCidQT1NUX09OQk9BUkRJTkdfU1RFUF9UWVBFX0FERF9XT1JLU1BBQ0UQBCrlAQoQQWdlbnRFbnZpcm9ubWVudBIhCh1BR0VOVF9FTlZJUk9OTUVOVF9VTlNQRUNJRklFRBAAEhsKF0FHRU5UX0VOVklST05NRU5UX0xPQ0FMEAESKQolQUdFTlRfRU5WSVJPTk1FTlRfQkFDS0dST1VORF9XT1JLVFJFRRACEi8KK0FHRU5UX0VOVklST05NRU5UX0JBQ0tHUk9VTkRfQ0lUQ19XT1JLU1BBQ0UQAxI1CjFBR0VOVF9FTlZJUk9OTUVOVF9CQUNLR1JPVU5EX0NJVENfV09SS1NQQUNFX0NMT05FEAQqagoJVGhlbWVNb2RlEhoKFlRIRU1FX01PREVfVU5TUEVDSUZJRUQQABITCg9USEVNRV9NT0RFX0RBUksQARIUChBUSEVNRV9NT0RFX0xJR0hUEAISFgoSVEhFTUVfTU9ERV9JTkhFUklUEAMqsAEKEUNvbnZlcnNhdGlvbldpZHRoEiIKHkNPTlZFUlNBVElPTl9XSURUSF9VTlNQRUNJRklFRBAAEh4KGkNPTlZFUlNBVElPTl9XSURUSF9ERUZBVUxUEAESHQoZQ09OVkVSU0FUSU9OX1dJRFRIX05BUlJPVxACEhsKF0NPTlZFUlNBVElPTl9XSURUSF9XSURFEAMSGwoXQ09OVkVSU0FUSU9OX1dJRFRIX0ZJTEwQBCp9ChFUZXJtaW5hbFBsYWNlbWVudBIiCh5URVJNSU5BTF9QTEFDRU1FTlRfVU5TUEVDSUZJRUQQABIfChtURVJNSU5BTF9QTEFDRU1FTlRfQVVYX1BBTkUQARIjCh9URVJNSU5BTF9QTEFDRU1FTlRfQk9UVE9NX1BBTkVMEAIqfQoNQXJ0aWZhY3RXaWR0aBIeChpBUlRJRkFDVF9XSURUSF9VTlNQRUNJRklFRBAAEhoKFkFSVElGQUNUX1dJRFRIX0RFRkFVTFQQARIXChNBUlRJRkFDVF9XSURUSF9XSURFEAISFwoTQVJUSUZBQ1RfV0lEVEhfRklMTBADKmYKDUNvbnRyYXN0TGV2ZWwSHgoaQ09OVFJBU1RfTEVWRUxfVU5TUEVDSUZJRUQQABIaChZDT05UUkFTVF9MRVZFTF9ERUZBVUxUEAESGQoVQ09OVFJBU1RfTEVWRUxfU1RST05HEAIqiwEKFEFnZW50T25ib2FyZGluZ1N0YXRlEiYKIkFHRU5UX09OQk9BUkRJTkdfU1RBVEVfVU5TUEVDSUZJRUQQABIlCiFBR0VOVF9PTkJPQVJESU5HX1NUQVRFX0lOQ09NUExFVEUQARIkCiBBR0VOVF9PTkJPQVJESU5HX1NUQVRFX0NPTVBMRVRFRBACKmcKC1Byb2R1Y3RTa2luEhwKGFBST0RVQ1RfU0tJTl9VTlNQRUNJRklFRBAAEhoKFlBST0RVQ1RfU0tJTl9ERVZFTE9QRVIQARIeChpQUk9EVUNUX1NLSU5fTk9OX1RFQ0hOSUNBTBACKvgDCgtNaWdyYXRpb25JRBIcChhNSUdSQVRJT05fSURfVU5TUEVDSUZJRUQQABIrCidNSUdSQVRJT05fSURfU0lERUNBUl9VU0VSX0NPTkZJR19CWVBBU1MQARIsCihNSUdSQVRJT05fSURfUE9QVUxBVEVfUFJPSkVDVF9VUERBVEVEX0FUEAISKgomTUlHUkFUSU9OX0lEX1NBTklUWV9DSEVDS19QUk9KRUNUX1VSSVMQAxIiCh5NSUdSQVRJT05fSURfUExVR0lOX0VOQUJMRU1FTlQQBBIsCihNSUdSQVRJT05fSURfQlVJTFRJTl9TSURFQ0FSU19UT19QTFVHSU5TEAUSJQohTUlHUkFUSU9OX0lEX1BFUk1JU1NJT05fR1JBTlRTX1YyEAYSKwonTUlHUkFUSU9OX0lEX0xJTl9CVUlMVElOX1RPX01BUktFVFBMQUNFEAcSIwofTUlHUkFUSU9OX0lEX0FET1BUX0JXR19JTlNUQUxMUxAIEiYKIk1JR1JBVElPTl9JRF9HRFJJVkVfQlVJTFRJTl9QTFVHSU4QCRIlCiFNSUdSQVRJT05fSURfU1BMSVRfU0NJRU5DRV9QTFVHSU4QChIqCiZNSUdSQVRJT05fSURfUkVTRVRfTUFHSUNfV09SS1NQQUNFX1ZDUxALKo4BCg9NaWdyYXRpb25TdGF0dXMSIAocTUlHUkFUSU9OX1NUQVRVU19VTlNQRUNJRklFRBAAEhwKGE1JR1JBVElPTl9TVEFUVVNfU1RBUlRFRBABEh4KGk1JR1JBVElPTl9TVEFUVVNfQ09NUExFVEVEEAISGwoXTUlHUkFUSU9OX1NUQVRVU19GQUlMRUQQAyrcAQoaUmV0cm9hY3RpdmVNaWdyYXRpb25TdGF0dXMSLAooUkVUUk9BQ1RJVkVfTUlHUkFUSU9OX1NUQVRVU19VTlNQRUNJRklFRBAAEigKJFJFVFJPQUNUSVZFX01JR1JBVElPTl9TVEFUVVNfU1RBUlRFRBABEi4KKlJFVFJPQUNUSVZFX01JR1JBVElPTl9TVEFUVVNfQ09NUExFVEVEX1JBThACEjYKMlJFVFJPQUNUSVZFX01JR1JBVElPTl9TVEFUVVNfQ09NUExFVEVEX1VOTkVDRVNTQVJZEANCLFoqZ29vZ2xlMy90aGlyZF9wYXJ0eS9qZXRza2kvamV0Ym94X3N0YXRlX3BiYgZwcm90bzM",
    [
      codeiumCommonPb.file_third_party_jetski_codeium_common_pb_codeium_common,
      cortexPb.file_third_party_jetski_cortex_pb_cortex,
      file_third_party_jetski_project_pb_project,
      file_third_party_jetski_vcs_pb_vcs,
    ]
  );
  PostOnboardingStateSchema = messageDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 0);
  UserSettingsSchema = messageDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 1);
  messageDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 1, 0);
  messageDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 1, 0, 0);
  CustomKeybindingSchema = messageDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 2);
  CustomKeybindingListSchema = messageDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 3);
  PlatformKeybindingOverridesSchema = messageDesc(
    file_third_party_jetski_jetbox_state_pb_jetbox_state,
    4
  );
  CustomKeybindingsConfigSchema = messageDesc(
    file_third_party_jetski_jetbox_state_pb_jetbox_state,
    5
  );
  messageDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 6);
  messageDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 7);
  CustomThemeSeedsSchema = messageDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 8);
  CogWorkspaceConfigSchema = messageDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 9);
  GoogleSpecificConfigSchema = messageDesc(
    file_third_party_jetski_jetbox_state_pb_jetbox_state,
    10
  );
  messageDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 11);
  SeenNuxUidsSchema = messageDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 12);
  JetboxAppStateSchema = messageDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 13);
  messageDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 14);
  messageDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 15);
  messageDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 16);
  messageDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 17);
  enumDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 0);
  enumDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 1);
  enumDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 2);
  enumDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 3);
  enumDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 4);
  enumDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 5);
  enumDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 6);
  enumDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 7);
  enumDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 8);
  enumDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 9);
  enumDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 10);
  enumDesc(file_third_party_jetski_jetbox_state_pb_jetbox_state, 11);
  file_third_party_jetski_config_pb_config = fileDesc(
    "Cil0aGlyZF9wYXJ0eS9qZXRza2kvY29uZmlnX3BiL2NvbmZpZy5wcm90bxINZXhhLmNvbmZpZ19wYiLEBAoKVXNlckNvbmZpZxI5CghzaWRlY2FycxgBIAMoCzInLmV4YS5jb25maWdfcGIuVXNlckNvbmZpZy5TaWRlY2Fyc0VudHJ5EjQKDXVzZXJfc2V0dGluZ3MYAiABKAsyHS5qZXRib3hfc3RhdGVfcGIuVXNlclNldHRpbmdzEjcKB3BsdWdpbnMYAyADKAsyJi5leGEuY29uZmlnX3BiLlVzZXJDb25maWcuUGx1Z2luc0VudHJ5EkoKE2NvbnZlcnNhdGlvbl9ncm91cHMYBCABKAsyKC5leGEuY29uZmlnX3BiLkNvbnZlcnNhdGlvbkdyb3VwUmVnaXN0cnlIAIgBARI1CgZza2lsbHMYBSADKAsyJS5leGEuY29uZmlnX3BiLlVzZXJDb25maWcuU2tpbGxzRW50cnkaUQoNU2lkZWNhcnNFbnRyeRILCgNrZXkYASABKAkSLwoFdmFsdWUYAiABKAsyIC5leGEuY29ydGV4X3BiLlNpZGVjYXJVc2VyQ29uZmlnOgI4ARpPCgxQbHVnaW5zRW50cnkSCwoDa2V5GAEgASgJEi4KBXZhbHVlGAIgASgLMh8uZXhhLmNvbmZpZ19wYi5QbHVnaW5Vc2VyQ29uZmlnOgI4ARpNCgtTa2lsbHNFbnRyeRILCgNrZXkYASABKAkSLQoFdmFsdWUYAiABKAsyHi5leGEuY29uZmlnX3BiLlNraWxsVXNlckNvbmZpZzoCOAFCFgoUX2NvbnZlcnNhdGlvbl9ncm91cHMiuAEKGUNvbnZlcnNhdGlvbkdyb3VwUmVnaXN0cnkSRAoGZ3JvdXBzGAEgAygLMjQuZXhhLmNvbmZpZ19wYi5Db252ZXJzYXRpb25Hcm91cFJlZ2lzdHJ5Lkdyb3Vwc0VudHJ5GlUKC0dyb3Vwc0VudHJ5EgsKA2tleRgBIAEoCRI1CgV2YWx1ZRgCIAEoCzImLmV4YS5jb25maWdfcGIuQ29udmVyc2F0aW9uR3JvdXBDb25maWc6AjgBIscBChdDb252ZXJzYXRpb25Hcm91cENvbmZpZxIRCgRuYW1lGAEgASgJSACIAQESFwoKc29ydF9vcmRlchgCIAEoBUgBiAEBEkAKCXNvcnRfbW9kZRgDIAEoDjIoLmV4YS5jb25maWdfcGIuQ29udmVyc2F0aW9uR3JvdXBTb3J0TW9kZUgCiAEBEhgKEGNvbnZlcnNhdGlvbl9pZHMYBCADKAlCBwoFX25hbWVCDQoLX3NvcnRfb3JkZXJCDAoKX3NvcnRfbW9kZSKmAQoWUGx1Z2luQnVuZGxlVXNlckNvbmZpZxJUChBleGNsdWRlZF9wbHVnaW5zGAEgAygLMjouZXhhLmNvbmZpZ19wYi5QbHVnaW5CdW5kbGVVc2VyQ29uZmlnLkV4Y2x1ZGVkUGx1Z2luc0VudHJ5GjYKFEV4Y2x1ZGVkUGx1Z2luc0VudHJ5EgsKA2tleRgBIAEoCRINCgV2YWx1ZRgCIAEoCDoCOAEiWwoRSW5zdGFsbFByb3ZlbmFuY2USNQoMaW5zdGFsbGVkX2F0GAEgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcEgAiAEBQg8KDV9pbnN0YWxsZWRfYXQi2QMKEFBsdWdpblVzZXJDb25maWcSFAoHZW5hYmxlZBgBIAEoCEgAiAEBEj4KDmluc3RhbGxlZF9mcm9tGAIgASgLMiEuZXhhLmNvcnRleF9wYi5NYXJrZXRwbGFjZUluc3RhbGxIAYgBARI1CgNtY3AYAyADKAsyKC5leGEuY29uZmlnX3BiLlBsdWdpblVzZXJDb25maWcuTWNwRW50cnkSOgoGYnVuZGxlGAQgASgLMiUuZXhhLmNvbmZpZ19wYi5QbHVnaW5CdW5kbGVVc2VyQ29uZmlnSAKIAQESGAoLaW5zdGFsbF9kaXIYBSABKAlIA4gBARJBChJpbnN0YWxsX3Byb3ZlbmFuY2UYBiABKAsyIC5leGEuY29uZmlnX3BiLkluc3RhbGxQcm92ZW5hbmNlSASIAQEaTgoITWNwRW50cnkSCwoDa2V5GAEgASgJEjEKBXZhbHVlGAIgASgLMiIuZXhhLmNvbmZpZ19wYi5QbHVnaW5NY3BVc2VyQ29uZmlnOgI4AUIKCghfZW5hYmxlZEIRCg9faW5zdGFsbGVkX2Zyb21CCQoHX2J1bmRsZUIOCgxfaW5zdGFsbF9kaXJCFQoTX2luc3RhbGxfcHJvdmVuYW5jZSKNAQoTUGx1Z2luTWNwVXNlckNvbmZpZxJECgl2YXJpYWJsZXMYASADKAsyMS5leGEuY29uZmlnX3BiLlBsdWdpbk1jcFVzZXJDb25maWcuVmFyaWFibGVzRW50cnkaMAoOVmFyaWFibGVzRW50cnkSCwoDa2V5GAEgASgJEg0KBXZhbHVlGAIgASgJOgI4ASJkCg9Ta2lsbFVzZXJDb25maWcSPgoOaW5zdGFsbGVkX2Zyb20YASABKAsyIS5leGEuY29ydGV4X3BiLk1hcmtldHBsYWNlSW5zdGFsbEgAiAEBQhEKD19pbnN0YWxsZWRfZnJvbSqDAgoZQ29udmVyc2F0aW9uR3JvdXBTb3J0TW9kZRIsCihDT05WRVJTQVRJT05fR1JPVVBfU09SVF9NT0RFX1VOU1BFQ0lGSUVEEAASJwojQ09OVkVSU0FUSU9OX0dST1VQX1NPUlRfTU9ERV9DVVNUT00QARItCilDT05WRVJTQVRJT05fR1JPVVBfU09SVF9NT0RFX0xBU1RfVVBEQVRFRBACEi0KKUNPTlZFUlNBVElPTl9HUk9VUF9TT1JUX01PREVfREFURV9DUkVBVEVEEAMSMQotQ09OVkVSU0FUSU9OX0dST1VQX1NPUlRfTU9ERV9MQVNUX1VTRVJfUFJPTVBUEARCIgoeY29tLmV4YWZ1bmN0aW9uLmNvZGVpdW0uY29uZmlnUAFiBnByb3RvMw",
    [
      file_google_protobuf_timestamp,
      cortexPb.file_third_party_jetski_cortex_pb_cortex,
      file_third_party_jetski_jetbox_state_pb_jetbox_state,
    ]
  );
  UserConfigSchema = messageDesc(file_third_party_jetski_config_pb_config, 0);
  ConversationGroupRegistrySchema = messageDesc(file_third_party_jetski_config_pb_config, 1);
  ConversationGroupConfigSchema = messageDesc(file_third_party_jetski_config_pb_config, 2);
  messageDesc(file_third_party_jetski_config_pb_config, 3);
  messageDesc(file_third_party_jetski_config_pb_config, 4);
  PluginUserConfigSchema = messageDesc(file_third_party_jetski_config_pb_config, 5);
  PluginMcpUserConfigSchema = messageDesc(file_third_party_jetski_config_pb_config, 6);
  messageDesc(file_third_party_jetski_config_pb_config, 7);
  enumDesc(file_third_party_jetski_config_pb_config, 0);
  file_third_party_jetski_host_bridge_pb_host_bridge = fileDesc(
    "CjN0aGlyZF9wYXJ0eS9qZXRza2kvaG9zdF9icmlkZ2VfcGIvaG9zdF9icmlkZ2UucHJvdG8SEmV4YS5ob3N0X2JyaWRnZV9wYiIYChZHZXRVcGRhdGVTdGF0dXNSZXF1ZXN0IksKF0dldFVwZGF0ZVN0YXR1c1Jlc3BvbnNlEjAKBnN0YXR1cxgBIAEoCzIgLmV4YS5ob3N0X2JyaWRnZV9wYi5VcGRhdGVTdGF0dXMiWQoMVXBkYXRlU3RhdHVzEhcKD2N1cnJlbnRfdmVyc2lvbhgBIAEoCRIWCg5sYXRlc3RfdmVyc2lvbhgCIAEoCRIYChB1cGRhdGVfYXZhaWxhYmxlGAMgASgIIhQKEkFwcGx5VXBkYXRlUmVxdWVzdCInChNBcHBseVVwZGF0ZVJlc3BvbnNlEhAKCGFjY2VwdGVkGAEgASgIIhYKFEdldE9BdXRoVG9rZW5SZXF1ZXN0Ik8KFUdldE9BdXRoVG9rZW5SZXNwb25zZRI2Cgp0b2tlbl9pbmZvGAEgASgLMiIuZXhhLmhvc3RfYnJpZGdlX3BiLk9BdXRoVG9rZW5JbmZvIpEBCg5PQXV0aFRva2VuSW5mbxIUCgxhY2Nlc3NfdG9rZW4YASABKAkSEgoKdG9rZW5fdHlwZRgCIAEoCRIVCg1yZWZyZXNoX3Rva2VuGAMgASgJEioKBmV4cGlyeRgEIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXASEgoKaXNfZ2NwX3RvcxgGIAEoCDLFAgoRSG9zdEJyaWRnZVNlcnZpY2USagoPR2V0VXBkYXRlU3RhdHVzEiouZXhhLmhvc3RfYnJpZGdlX3BiLkdldFVwZGF0ZVN0YXR1c1JlcXVlc3QaKy5leGEuaG9zdF9icmlkZ2VfcGIuR2V0VXBkYXRlU3RhdHVzUmVzcG9uc2USXgoLQXBwbHlVcGRhdGUSJi5leGEuaG9zdF9icmlkZ2VfcGIuQXBwbHlVcGRhdGVSZXF1ZXN0GicuZXhhLmhvc3RfYnJpZGdlX3BiLkFwcGx5VXBkYXRlUmVzcG9uc2USZAoNR2V0T0F1dGhUb2tlbhIoLmV4YS5ob3N0X2JyaWRnZV9wYi5HZXRPQXV0aFRva2VuUmVxdWVzdBopLmV4YS5ob3N0X2JyaWRnZV9wYi5HZXRPQXV0aFRva2VuUmVzcG9uc2VCGPICFU9QRU5fVE9fT1BBUVVFX0hZQlJJRGIGcHJvdG8z",
    [file_google_protobuf_timestamp]
  );
  messageDesc(file_third_party_jetski_host_bridge_pb_host_bridge, 0);
  messageDesc(file_third_party_jetski_host_bridge_pb_host_bridge, 1);
  messageDesc(file_third_party_jetski_host_bridge_pb_host_bridge, 2);
  messageDesc(file_third_party_jetski_host_bridge_pb_host_bridge, 3);
  messageDesc(file_third_party_jetski_host_bridge_pb_host_bridge, 4);
  messageDesc(file_third_party_jetski_host_bridge_pb_host_bridge, 5);
  messageDesc(file_third_party_jetski_host_bridge_pb_host_bridge, 6);
  messageDesc(file_third_party_jetski_host_bridge_pb_host_bridge, 7);
  file_third_party_jetski_plugin_context_pb_plugin_context = fileDesc(
    "Cjl0aGlyZF9wYXJ0eS9qZXRza2kvcGx1Z2luX2NvbnRleHRfcGIvcGx1Z2luX2NvbnRleHQucHJvdG8SFWV4YS5wbHVnaW5fY29udGV4dF9wYiI4CgxQcm9iZVJlcXVlc3QSEwoLbWluX3ZlcnNpb24YASABKAUSEwoLbWF4X3ZlcnNpb24YAiABKAUiiAEKDVByb2JlUmVzcG9uc2USGAoQY29udHJhY3RfdmVyc2lvbhgBIAEoBRIyCgZzdGF0dXMYAiABKA4yIi5leGEucGx1Z2luX2NvbnRleHRfcGIuUHJvYmVTdGF0dXMSFgoOc3RhdHVzX21lc3NhZ2UYAyABKAkSEQoJdXNlcl9oZWxwGAQgASgJIlIKDUNhbmRpZGF0ZUl0ZW0SCwoDdXJpGAEgASgJEhAKCGljb25fdXJpGAIgASgJEg0KBWxhYmVsGAMgASgJEhMKC2Rlc2NyaXB0aW9uGAQgASgJIsMBChlDb250ZXh0UHJvdmlkZXJEZWZpbml0aW9uEg8KB3RyaWdnZXIYASABKAkSDQoFbGFiZWwYAiABKAkSEAoIaWNvbl91cmkYAyABKAkSDwoHY29tbWFuZBgEIAMoCRIYCgtkZWJvdW5jZV9tcxgFIAEoBUgAiAEBEg8KB29wdGlvbnMYBiADKAkSFAoMdXJpX3BhdHRlcm5zGAcgAygJEhIKCnBlcnNpc3RlbnQYCCABKAhCDgoMX2RlYm91bmNlX21zIusBChpBbnRpZ3Jhdml0eVBsdWdpbkV4dGVuc2lvbhJiChFjb250ZXh0X3Byb3ZpZGVycxgBIAMoCzJHLmV4YS5wbHVnaW5fY29udGV4dF9wYi5BbnRpZ3Jhdml0eVBsdWdpbkV4dGVuc2lvbi5Db250ZXh0UHJvdmlkZXJzRW50cnkaaQoVQ29udGV4dFByb3ZpZGVyc0VudHJ5EgsKA2tleRgBIAEoCRI/CgV2YWx1ZRgCIAEoCzIwLmV4YS5wbHVnaW5fY29udGV4dF9wYi5Db250ZXh0UHJvdmlkZXJEZWZpbml0aW9uOgI4ASIyCg1TZWFyY2hSZXF1ZXN0Eg0KBXF1ZXJ5GAEgASgJEhIKCnBhZ2VfdG9rZW4YAiABKAki8AEKDlNlYXJjaFJlc3BvbnNlEgoKAm9rGAEgASgIEhUKDWVycm9yX21lc3NhZ2UYAiABKAkSMwoFaXRlbXMYAyADKAsyJC5leGEucGx1Z2luX2NvbnRleHRfcGIuQ2FuZGlkYXRlSXRlbRIZChFjYWNoZV90dGxfc2Vjb25kcxgEIAEoBRIXCg9uZXh0X3BhZ2VfdG9rZW4YBSABKAkSPwoMZmFpbHVyZV9raW5kGAYgASgOMikuZXhhLnBsdWdpbl9jb250ZXh0X3BiLkNvbnRleHRGYWlsdXJlS2luZBIRCgl1c2VyX2hlbHAYByABKAkiIAoRUmVzb2x2ZVVyaVJlcXVlc3QSCwoDdXJpGAEgASgJIr8BChJSZXNvbHZlVXJpUmVzcG9uc2USCgoCb2sYASABKAgSFQoNZXJyb3JfbWVzc2FnZRgCIAEoCRIyCgRpdGVtGAMgASgLMiQuZXhhLnBsdWdpbl9jb250ZXh0X3BiLkNhbmRpZGF0ZUl0ZW0SPwoMZmFpbHVyZV9raW5kGAQgASgOMikuZXhhLnBsdWdpbl9jb250ZXh0X3BiLkNvbnRleHRGYWlsdXJlS2luZBIRCgl1c2VyX2hlbHAYBSABKAkqUQoPQ29udHJhY3RWZXJzaW9uEiAKHENPTlRSQUNUX1ZFUlNJT05fVU5TUEVDSUZJRUQQABIcChhDT05UUkFDVF9WRVJTSU9OX0NVUlJFTlQQASrRAQoLUHJvYmVTdGF0dXMSHAoYUFJPQkVfU1RBVFVTX1VOU1BFQ0lGSUVEEAASEwoPUFJPQkVfU1RBVFVTX09LEAESIAocUFJPQkVfU1RBVFVTX1VOQVVUSEVOVElDQVRFRBACEiwKKFBST0JFX1NUQVRVU19BUFBMSUNBVElPTl9WRVJTSU9OX1RPT19MT1cQAxInCiNQUk9CRV9TVEFUVVNfUExVR0lOX1ZFUlNJT05fVE9PX0xPVxAEEhYKElBST0JFX1NUQVRVU19FUlJPUhAFKrEBChJDb250ZXh0RmFpbHVyZUtpbmQSJAogQ09OVEVYVF9GQUlMVVJFX0tJTkRfVU5TUEVDSUZJRUQQABIoCiRDT05URVhUX0ZBSUxVUkVfS0lORF9VTkFVVEhFTlRJQ0FURUQQARIlCiFDT05URVhUX0ZBSUxVUkVfS0lORF9SQVRFX0xJTUlURUQQAhIkCiBDT05URVhUX0ZBSUxVUkVfS0lORF9VTkFWQUlMQUJMRRADMqYCChZDb250ZXh0UHJvdmlkZXJTZXJ2aWNlElIKBVByb2JlEiMuZXhhLnBsdWdpbl9jb250ZXh0X3BiLlByb2JlUmVxdWVzdBokLmV4YS5wbHVnaW5fY29udGV4dF9wYi5Qcm9iZVJlc3BvbnNlElUKBlNlYXJjaBIkLmV4YS5wbHVnaW5fY29udGV4dF9wYi5TZWFyY2hSZXF1ZXN0GiUuZXhhLnBsdWdpbl9jb250ZXh0X3BiLlNlYXJjaFJlc3BvbnNlEmEKClJlc29sdmVVcmkSKC5leGEucGx1Z2luX2NvbnRleHRfcGIuUmVzb2x2ZVVyaVJlcXVlc3QaKS5leGEucGx1Z2luX2NvbnRleHRfcGIuUmVzb2x2ZVVyaVJlc3BvbnNlQi5aLGdvb2dsZTMvdGhpcmRfcGFydHkvamV0c2tpL3BsdWdpbl9jb250ZXh0X3BiYgZwcm90bzM"
  );
  messageDesc(file_third_party_jetski_plugin_context_pb_plugin_context, 0);
  messageDesc(file_third_party_jetski_plugin_context_pb_plugin_context, 1);
  messageDesc(file_third_party_jetski_plugin_context_pb_plugin_context, 2);
  messageDesc(file_third_party_jetski_plugin_context_pb_plugin_context, 3);
  messageDesc(file_third_party_jetski_plugin_context_pb_plugin_context, 4);
  messageDesc(file_third_party_jetski_plugin_context_pb_plugin_context, 5);
  messageDesc(file_third_party_jetski_plugin_context_pb_plugin_context, 6);
  messageDesc(file_third_party_jetski_plugin_context_pb_plugin_context, 7);
  messageDesc(file_third_party_jetski_plugin_context_pb_plugin_context, 8);
  enumDesc(file_third_party_jetski_plugin_context_pb_plugin_context, 0);
  enumDesc(file_third_party_jetski_plugin_context_pb_plugin_context, 1);
  enumDesc(file_third_party_jetski_plugin_context_pb_plugin_context, 2);
  file_third_party_jetski_reactive_component_pb_reactive_component = fileDesc(
    "CkF0aGlyZF9wYXJ0eS9qZXRza2kvcmVhY3RpdmVfY29tcG9uZW50X3BiL3JlYWN0aXZlX2NvbXBvbmVudC5wcm90bxIZZXhhLnJlYWN0aXZlX2NvbXBvbmVudF9wYiJbChxTdHJlYW1SZWFjdGl2ZVVwZGF0ZXNSZXF1ZXN0EhgKEHByb3RvY29sX3ZlcnNpb24YASABKA0SCgoCaWQYAiABKAkSFQoNc3Vic2NyaWJlcl9pZBgDIAEoCSJmCh1TdHJlYW1SZWFjdGl2ZVVwZGF0ZXNSZXNwb25zZRIPCgd2ZXJzaW9uGAEgASgEEjQKBGRpZmYYAiABKAsyJi5leGEucmVhY3RpdmVfY29tcG9uZW50X3BiLk1lc3NhZ2VEaWZmIqEBCglUZXN0UHJvdG8SDwoHY291bnRlchgBIAEoBRIOCgZ2YWx1ZXMYAiADKAUSNAoGbmVzdGVkGAMgASgLMiQuZXhhLnJlYWN0aXZlX2NvbXBvbmVudF9wYi5UZXN0UHJvdG8SPQoPbmVzdGVkX3JlcGVhdGVkGAQgAygLMiQuZXhhLnJlYWN0aXZlX2NvbXBvbmVudF9wYi5UZXN0UHJvdG8iSAoLTWVzc2FnZURpZmYSOQoLZmllbGRfZGlmZnMYASADKAsyJC5leGEucmVhY3RpdmVfY29tcG9uZW50X3BiLkZpZWxkRGlmZiL9AQoJRmllbGREaWZmEhQKDGZpZWxkX251bWJlchgBIAEoDRJDCg91cGRhdGVfc2luZ3VsYXIYAiABKAsyKC5leGEucmVhY3RpdmVfY29tcG9uZW50X3BiLlNpbmd1bGFyVmFsdWVIABJCCg91cGRhdGVfcmVwZWF0ZWQYAyABKAsyJy5leGEucmVhY3RpdmVfY29tcG9uZW50X3BiLlJlcGVhdGVkRGlmZkgAEjgKCnVwZGF0ZV9tYXAYBCABKAsyIi5leGEucmVhY3RpdmVfY29tcG9uZW50X3BiLk1hcERpZmZIABIPCgVjbGVhchgFIAEoCEgAQgYKBGRpZmYiewoMUmVwZWF0ZWREaWZmEhIKCm5ld19sZW5ndGgYASABKA0SPwoNdXBkYXRlX3ZhbHVlcxgCIAMoCzIoLmV4YS5yZWFjdGl2ZV9jb21wb25lbnRfcGIuU2luZ3VsYXJWYWx1ZRIWCg51cGRhdGVfaW5kaWNlcxgDIAMoDSJHCgdNYXBEaWZmEjwKDW1hcF9rZXlfZGlmZnMYASADKAsyJS5leGEucmVhY3RpdmVfY29tcG9uZW50X3BiLk1hcEtleURpZmYipQEKCk1hcEtleURpZmYSOQoHbWFwX2tleRgBIAEoCzIoLmV4YS5yZWFjdGl2ZV9jb21wb25lbnRfcGIuU2luZ3VsYXJWYWx1ZRJDCg91cGRhdGVfc2luZ3VsYXIYAiABKAsyKC5leGEucmVhY3RpdmVfY29tcG9uZW50X3BiLlNpbmd1bGFyVmFsdWVIABIPCgVjbGVhchgDIAEoCEgAQgYKBGRpZmYi1wMKDVNpbmd1bGFyVmFsdWUSFgoMZG91YmxlX3ZhbHVlGAEgASgBSAASFQoLZmxvYXRfdmFsdWUYAiABKAJIABIVCgtpbnQzMl92YWx1ZRgDIAEoBUgAEhUKC2ludDY0X3ZhbHVlGAQgASgDSAASFgoMdWludDMyX3ZhbHVlGAUgASgNSAASFgoMdWludDY0X3ZhbHVlGAYgASgESAASFgoMc2ludDMyX3ZhbHVlGAcgASgRSAASFgoMc2ludDY0X3ZhbHVlGAggASgSSAASFwoNZml4ZWQzMl92YWx1ZRgJIAEoB0gAEhcKDWZpeGVkNjRfdmFsdWUYCiABKAZIABIYCg5zZml4ZWQzMl92YWx1ZRgLIAEoD0gAEhgKDnNmaXhlZDY0X3ZhbHVlGAwgASgQSAASFAoKYm9vbF92YWx1ZRgNIAEoCEgAEhQKCmVudW1fdmFsdWUYDiABKA1IABIWCgxzdHJpbmdfdmFsdWUYDyABKAlIABIVCgtieXRlc192YWx1ZRgQIAEoDEgAEj8KDW1lc3NhZ2VfdmFsdWUYESABKAsyJi5leGEucmVhY3RpdmVfY29tcG9uZW50X3BiLk1lc3NhZ2VEaWZmSABCBwoFdmFsdWUiiAYKDVRlc3REaWZmUHJvdG8SHQoVc2luZ3VsYXJfc2NhbGFyX3ZhbHVlGAEgASgBEkQKFnNpbmd1bGFyX21lc3NhZ2VfdmFsdWUYAiABKAsyJC5leGEucmVhY3RpdmVfY29tcG9uZW50X3BiLlRlc3RQcm90bxIiChVvcHRpb25hbF9zY2FsYXJfdmFsdWUYCiABKAFIAYgBARIdChVyZXBlYXRlZF9zY2FsYXJfdmFsdWUYAyADKAESRAoWcmVwZWF0ZWRfbWVzc2FnZV92YWx1ZRgEIAMoCzIkLmV4YS5yZWFjdGl2ZV9jb21wb25lbnRfcGIuVGVzdFByb3RvElYKEG1hcF9zY2FsYXJfdmFsdWUYBSADKAsyPC5leGEucmVhY3RpdmVfY29tcG9uZW50X3BiLlRlc3REaWZmUHJvdG8uTWFwU2NhbGFyVmFsdWVFbnRyeRJYChFtYXBfbWVzc2FnZV92YWx1ZRgGIAMoCzI9LmV4YS5yZWFjdGl2ZV9jb21wb25lbnRfcGIuVGVzdERpZmZQcm90by5NYXBNZXNzYWdlVmFsdWVFbnRyeRIcChJvbmVvZl9zY2FsYXJfdmFsdWUYByABKAFIABJDChNvbmVvZl9tZXNzYWdlX3ZhbHVlGAggASgLMiQuZXhhLnJlYWN0aXZlX2NvbXBvbmVudF9wYi5UZXN0UHJvdG9IABI3CgplbnVtX3ZhbHVlGAkgASgOMiMuZXhhLnJlYWN0aXZlX2NvbXBvbmVudF9wYi5UZXN0RW51bRo1ChNNYXBTY2FsYXJWYWx1ZUVudHJ5EgsKA2tleRgBIAEoBRINCgV2YWx1ZRgCIAEoAToCOAEaXAoUTWFwTWVzc2FnZVZhbHVlRW50cnkSCwoDa2V5GAEgASgJEjMKBXZhbHVlGAIgASgLMiQuZXhhLnJlYWN0aXZlX2NvbXBvbmVudF9wYi5UZXN0UHJvdG86AjgBQgwKCm9uZW9mX3Rlc3RCGAoWX29wdGlvbmFsX3NjYWxhcl92YWx1ZSpLCghUZXN0RW51bRIZChVURVNUX0VOVU1fVU5TUEVDSUZJRUQQABIRCg1URVNUX0VOVU1fT05FEAESEQoNVEVTVF9FTlVNX1RXTxACQj0KIWNvbS5leGFmdW5jdGlvbi5yZWFjdGl2ZWNvbXBvbmVudFAB8gIVT1BFTl9UT19PUEFRVUVfSFlCUklEYgZwcm90bzM"
  );
  messageDesc(file_third_party_jetski_reactive_component_pb_reactive_component, 0);
  messageDesc(file_third_party_jetski_reactive_component_pb_reactive_component, 1);
  messageDesc(file_third_party_jetski_reactive_component_pb_reactive_component, 2);
  messageDesc(file_third_party_jetski_reactive_component_pb_reactive_component, 3);
  messageDesc(file_third_party_jetski_reactive_component_pb_reactive_component, 4);
  messageDesc(file_third_party_jetski_reactive_component_pb_reactive_component, 5);
  messageDesc(file_third_party_jetski_reactive_component_pb_reactive_component, 6);
  messageDesc(file_third_party_jetski_reactive_component_pb_reactive_component, 7);
  messageDesc(file_third_party_jetski_reactive_component_pb_reactive_component, 8);
  messageDesc(file_third_party_jetski_reactive_component_pb_reactive_component, 9);
  enumDesc(file_third_party_jetski_reactive_component_pb_reactive_component, 0);
  file_third_party_jetski_remote_agent_proxy_pb_remote_agent_proxy = fileDesc(
    "CkF0aGlyZF9wYXJ0eS9qZXRza2kvcmVtb3RlX2FnZW50X3Byb3h5X3BiL3JlbW90ZV9hZ2VudF9wcm94eS5wcm90bxIZZXhhLnJlbW90ZV9hZ2VudF9wcm94eV9wYiKLAgoLRW52aXJvbm1lbnQSRwoHY2Fwc3VsZRgBIAEoCzI0LmV4YS5yZW1vdGVfYWdlbnRfcHJveHlfcGIuRW52aXJvbm1lbnQuQ2Fwc3VsZUNvbmZpZ0gAEkMKA2FjZRgDIAEoCzIwLmV4YS5yZW1vdGVfYWdlbnRfcHJveHlfcGIuRW52aXJvbm1lbnQuQWNlQ29uZmlnQgIYAUgAEiMKEmV4ZWN1dGlvbl9pZGVudGl0eRgCIAEoCUIHoKDwmAHMCBosCg1DYXBzdWxlQ29uZmlnEhsKCmNhcHN1bGVfaWQYASABKAlCB6Cg8JgBzAgaDwoJQWNlQ29uZmlnOgIYAUIKCghwcm92aWRlciL9AwoPRW52aXJvbm1lbnRJbmZvEkUKB2NhcHN1bGUYASABKAsyMi5leGEucmVtb3RlX2FnZW50X3Byb3h5X3BiLkVudmlyb25tZW50SW5mby5DYXBzdWxlSAASQQoDYWNlGAMgASgLMi4uZXhhLnJlbW90ZV9hZ2VudF9wcm94eV9wYi5FbnZpcm9ubWVudEluZm8uQWNlQgIYAUgAEhIKCmlzX2RlZmF1bHQYAiABKAgSXQoQY29ubmVjdGlvbl9zdGF0ZRgEIAEoDjI6LmV4YS5yZW1vdGVfYWdlbnRfcHJveHlfcGIuRW52aXJvbm1lbnRJbmZvLkNvbm5lY3Rpb25TdGF0ZUIHoKDwmAHnBxpyCgdDYXBzdWxlEhsKCmNhcHN1bGVfaWQYASABKAlCB6Cg8JgBzAgSFQoEdGFncxgCIAMoCUIHoKDwmAH8XRIzCg9leHBpcmF0aW9uX3RpbWUYAyABKAsyGi5nb29nbGUucHJvdG9idWYuVGltZXN0YW1wGgkKA0FjZToCGAEiYgoPQ29ubmVjdGlvblN0YXRlEiAKHENPTk5FQ1RJT05fU1RBVEVfVU5TUEVDSUZJRUQQABIMCghTVEFSVElORxABEg0KCUNPTk5FQ1RFRBACEhAKDERJU0NPTk5FQ1RFRBADQgoKCHByb3ZpZGVyIpECCg9Db25maWdPdmVycmlkZXMSKwoFbW9kZWwYASABKA4yHC5leGEuY29kZWl1bV9jb21tb25fcGIuTW9kZWwSOAoKbW9kZWxfdGllchgCIAEoDjIkLmV4YS5yZW1vdGVfYWdlbnRfcHJveHlfcGIuTW9kZWxUaWVyEhsKCmF1dG9ub21vdXMYAyABKAhCB6Cg8JgB5wcSUAoRcGVybWlzc2lvbl9wcmVzZXQYBCABKA4yLC5leGEuY29kZWl1bV9jb21tb25fcGIuQWdlbnRQZXJtaXNzaW9uUHJlc2V0QgegoPCYAecHEigKF2ZpbmlzaF90b29sX3NjaGVtYV9qc29uGAUgASgJQgegoPCYAecHIpMCCglGaWVsZFNwZWMSFQoEbmFtZRgBIAEoCUIHoKDwmAHnBxIdCgxkaXNwbGF5X25hbWUYAiABKAlCB6Cg8JgB5wcSHAoLZGVzY3JpcHRpb24YAyABKAlCB6Cg8JgB5wcSHAoLaXNfcmVxdWlyZWQYBCABKAhCB6Cg8JgB5wcSHAoLaXNfcmVwZWF0ZWQYBSABKAhCB6Cg8JgB5wcSHAoLcGxhY2Vob2xkZXIYBiABKAlCB6Cg8JgB5wcSHwoOYWxsb3dlZF92YWx1ZXMYByADKAlCB6Cg8JgB5wcSHAoLaXNfY2VsX29ubHkYCCABKAhCB6Cg8JgB5wcSGQoIY2VsX3R5cGUYCSABKAlCB6Cg8JgB5wciswIKDVRyaWdnZXJPcHRpb24SEwoCaWQYASABKAlCB6Cg8JgB5wcSHQoMZGlzcGxheV9uYW1lGAIgASgJQgegoPCYAecHEhwKC2Rlc2NyaXB0aW9uGAMgASgJQgegoPCYAecHEjwKCGNhdGVnb3J5GAQgASgOMiouZXhhLnJlbW90ZV9hZ2VudF9wcm94eV9wYi5UcmlnZ2VyQ2F0ZWdvcnkSNAoGZmllbGRzGAUgAygLMiQuZXhhLnJlbW90ZV9hZ2VudF9wcm94eV9wYi5GaWVsZFNwZWMSJwoWb2F1dGhfY29uc2VudF9yZXF1aXJlZBgGIAEoCEIHoKDwmAG4FxIzChNvYXV0aF9hdXRob3JpemVfdXJpGAcgASgJQhagoPCYAZQKovj4mAEDCM4I2Le3mQEDIiYKC0ZpZWxkVmFsdWVzEhcKBnZhbHVlcxgBIAMoCUIHoKDwmAHsDiKbBgoNUmVtb3RlVHJpZ2dlchIbCgp0cmlnZ2VyX2lkGAEgASgJQgegoPCYAcwIEj8KBXN0YXRlGAMgASgOMicuZXhhLnJlbW90ZV9hZ2VudF9wcm94eV9wYi5UcmlnZ2VyU3RhdGVCB6Cg8JgB5wcSHQoMZGlzcGxheV9uYW1lGAQgASgJQgegoPCYAewOEhcKBnByb21wdBgFIAEoCUIHoKDwmAHsDhIfCg53b3Jrc3BhY2VfdXJpcxgGIAMoCUIHoKDwmAHMCBI7CgtlbnZpcm9ubWVudBgHIAEoCzImLmV4YS5yZW1vdGVfYWdlbnRfcHJveHlfcGIuRW52aXJvbm1lbnQSRAoQY29uZmlnX292ZXJyaWRlcxgIIAEoCzIqLmV4YS5yZW1vdGVfYWdlbnRfcHJveHlfcGIuQ29uZmlnT3ZlcnJpZGVzEi8KC2NyZWF0ZV90aW1lGAkgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcBIvCgt1cGRhdGVfdGltZRgKIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXASGgoJb3B0aW9uX2lkGAsgASgJQgegoPCYAecHEk0KBmZpZWxkcxgMIAMoCzI0LmV4YS5yZW1vdGVfYWdlbnRfcHJveHlfcGIuUmVtb3RlVHJpZ2dlci5GaWVsZHNFbnRyeUIHoKDwmAHnBxIYCgdzdW1tYXJ5GA0gASgJQgegoPCYAewOEj4KGmNyZWRlbnRpYWxfZXhwaXJhdGlvbl90aW1lGA4gASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcBIbCgpwcm9qZWN0X2lkGA8gASgJQgegoPCYAfwREh8KDmludGVyYWN0aW9uX2lkGBAgASgJQgegoPCYAfwRGlUKC0ZpZWxkc0VudHJ5EgsKA2tleRgBIAEoCRI1CgV2YWx1ZRgCIAEoCzImLmV4YS5yZW1vdGVfYWdlbnRfcHJveHlfcGIuRmllbGRWYWx1ZXM6AjgBSgQIAhADUg50cmlnZ2VyX3NvdXJjZSJnChRSZXNvdXJjZVByb3ZpZGVySW5mbxIVCgR0eXBlGAEgASgJQgegoPCYAecHEh0KDGRpc3BsYXlfbmFtZRgCIAEoCUIHoKDwmAHnBxIZCghpY29uX3VybBgDIAEoCUIHoKDwmAHnByL0AQoQUGx1Z2luQ29ubmVjdGlvbhIeCg1jb25uZWN0aW9uX2lkGAEgASgJQgegoPCYAecHEkkKBXN0YXRlGAIgASgOMjEuZXhhLnJlbW90ZV9hZ2VudF9wcm94eV9wYi5QbHVnaW5Db25uZWN0aW9uLlN0YXRlQgegoPCYAecHEh8KDmdyYW50ZWRfc2NvcGVzGAMgAygJQgegoPCYAecHEhgKB2FjY291bnQYBCABKAlCB6Cg8JgB0ggiOgoFU3RhdGUSFQoRU1RBVEVfVU5TUEVDSUZJRUQQABINCglDT05ORUNURUQQARILCgdFWFBJUkVEEAIi+AIKClBsdWdpbkluZm8SGgoJcGx1Z2luX2lkGAEgASgJQgegoPCYAcwIEh0KDGRpc3BsYXlfbmFtZRgCIAEoCUIHoKDwmAHnBxIYCgd2ZXJzaW9uGAMgASgJQgegoPCYAecHEhwKC2Rlc2NyaXB0aW9uGAQgASgJQgegoPCYAecHEhkKCGxvZ29fdXJpGAUgASgJQgegoPCYAecHEh4KDWF1dGhfcmVxdWlyZWQYBiABKAhCB6Cg8JgB5wcSQAoLY29ubmVjdGlvbnMYByADKAsyKy5leGEucmVtb3RlX2FnZW50X3Byb3h5X3BiLlBsdWdpbkNvbm5lY3Rpb24SHgoNYXV0aG9yaXplX3VyaRgIIAEoCUIHoKDwmAHnBxIfCg5jcmVkZW50aWFsX2tleRgJIAEoCUIHoKDwmAHnBxIcCgtjb25uZWN0X3VyaRgKIAEoCUIHoKDwmAHnBxIbCgpidW5kbGVfdXJpGAsgASgJQgegoPCYAecHIkIKEVNhbmRib3hIdHRwSGVhZGVyEhUKBG5hbWUYASABKAlCB6Cg8JgB7A4SFgoFdmFsdWUYAiABKAlCB6Cg8JgB7A4qbAoJTW9kZWxUaWVyEhoKFk1PREVMX1RJRVJfVU5TUEVDSUZJRUQQABIZChVNT0RFTF9USUVSX0ZMQVNIX0xJVEUQARIUChBNT0RFTF9USUVSX0ZMQVNIEAISEgoOTU9ERUxfVElFUl9QUk8QAypqCg9UcmlnZ2VyQ2F0ZWdvcnkSIAocVFJJR0dFUl9DQVRFR09SWV9VTlNQRUNJRklFRBAAEhkKFVRSSUdHRVJfQ0FURUdPUllfVElNRRABEhoKFlRSSUdHRVJfQ0FURUdPUllfRVZFTlQQAiqyAQoMVHJpZ2dlclN0YXRlEh0KGVRSSUdHRVJfU1RBVEVfVU5TUEVDSUZJRUQQABIYChRUUklHR0VSX1NUQVRFX0FDVElWRRABEhgKFFRSSUdHRVJfU1RBVEVfUEFVU0VEEAISGQoVVFJJR0dFUl9TVEFURV9FWFBJUkVEEAMSGwoXVFJJR0dFUl9TVEFURV9DT01QTEVURUQQBBIXChNUUklHR0VSX1NUQVRFX0VSUk9SEAVCSQooY29tLmV4YWZ1bmN0aW9uLmNvZGVpdW0ucmVtb3RlYWdlbnRwcm94eUIbUmVtb3RlQWdlbnRQcm94eVNoYXJlZFByb3RvUAFiBnByb3RvMw",
    [
      file_google_protobuf_timestamp,
      file_storage_datapol_annotations_proto_semantic_annotations,
      codeiumCommonPb.file_third_party_jetski_codeium_common_pb_codeium_common,
    ]
  );
  EnvironmentSchema2 = messageDesc(
    file_third_party_jetski_remote_agent_proxy_pb_remote_agent_proxy,
    0
  );
  Environment_CapsuleConfigSchema = messageDesc(
    file_third_party_jetski_remote_agent_proxy_pb_remote_agent_proxy,
    0,
    0
  );
  messageDesc(file_third_party_jetski_remote_agent_proxy_pb_remote_agent_proxy, 0, 1);
  messageDesc(file_third_party_jetski_remote_agent_proxy_pb_remote_agent_proxy, 1);
  messageDesc(file_third_party_jetski_remote_agent_proxy_pb_remote_agent_proxy, 1, 0);
  messageDesc(file_third_party_jetski_remote_agent_proxy_pb_remote_agent_proxy, 1, 1);
  enumDesc(file_third_party_jetski_remote_agent_proxy_pb_remote_agent_proxy, 1, 0);
  ConfigOverridesSchema = messageDesc(
    file_third_party_jetski_remote_agent_proxy_pb_remote_agent_proxy,
    2
  );
  messageDesc(file_third_party_jetski_remote_agent_proxy_pb_remote_agent_proxy, 3);
  TriggerOptionSchema = messageDesc(
    file_third_party_jetski_remote_agent_proxy_pb_remote_agent_proxy,
    4
  );
  FieldValuesSchema = messageDesc(
    file_third_party_jetski_remote_agent_proxy_pb_remote_agent_proxy,
    5
  );
  RemoteTriggerSchema = messageDesc(
    file_third_party_jetski_remote_agent_proxy_pb_remote_agent_proxy,
    6
  );
  messageDesc(file_third_party_jetski_remote_agent_proxy_pb_remote_agent_proxy, 7);
  messageDesc(file_third_party_jetski_remote_agent_proxy_pb_remote_agent_proxy, 8);
  enumDesc(file_third_party_jetski_remote_agent_proxy_pb_remote_agent_proxy, 8, 0);
  messageDesc(file_third_party_jetski_remote_agent_proxy_pb_remote_agent_proxy, 9);
  messageDesc(file_third_party_jetski_remote_agent_proxy_pb_remote_agent_proxy, 10);
  enumDesc(file_third_party_jetski_remote_agent_proxy_pb_remote_agent_proxy, 0);
  enumDesc(file_third_party_jetski_remote_agent_proxy_pb_remote_agent_proxy, 1);
  enumDesc(file_third_party_jetski_remote_agent_proxy_pb_remote_agent_proxy, 2);
  file_third_party_jetski_language_server_pb_language_server = fileDesc(
    "Cjt0aGlyZF9wYXJ0eS9qZXRza2kvbGFuZ3VhZ2Vfc2VydmVyX3BiL2xhbmd1YWdlX3NlcnZlci5wcm90bxIWZXhhLmxhbmd1YWdlX3NlcnZlcl9wYiIYChZHZXRDYXBhYmlsaXRpZXNSZXF1ZXN0IkMKF0dldENhcGFiaWxpdGllc1Jlc3BvbnNlEigKIHN1cHBvcnRzX2hvb2tfcmVzdWx0X3Byb3RvX2J5dGVzGAEgASgIIh8KHUdldFNlcnZlckNvbmZpZ3VyYXRpb25SZXF1ZXN0Il4KHkdldFNlcnZlckNvbmZpZ3VyYXRpb25SZXNwb25zZRI8CgZjb25maWcYASABKAsyLC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkxhbmd1YWdlU2VydmVyQ29uZmlnIr8DChRMYW5ndWFnZVNlcnZlckNvbmZpZxI3CghzaWRlY2FycxgBIAEoCzIlLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2lkZWNhckNvbmZpZxIQCghkZXZfbW9kZRgCIAEoCBIdChVpc19nb29nbGVfZW52aXJvbm1lbnQYAyABKAgSEgoKc3RhbmRhbG9uZRgEIAEoCBIRCglpc19qZXRza2kYBSABKAgSFAoMd29ya3NwYWNlX2lkGAYgASgJEhQKDGFwcF9kYXRhX2RpchgHIAEoCRIXCg9ydW5uaW5nX2luX3hib3gYCCABKAgSGAoQcnVubmluZ19pbl9hY3RvchgJIAEoCBIYChB1c2VfbG9jYWxfY2hyb21lGAogASgIEhcKD2FudGlncmF2aXR5X2h1YhgLIAEoCBIiChptYXhfbnVtX3RyYWNrZWRfd29ya3NwYWNlcxgMIAEoBRIWCg5zdWJjbGllbnRfdHlwZRgNIAEoCRISCgpjb25maWdfZGlyGA4gASgJEh4KEXNhbmRib3hfYXZhaWxhYmxlGA8gASgISACIAQFCFAoSX3NhbmRib3hfYXZhaWxhYmxlIqYBCg1TaWRlY2FyQ29uZmlnEg8KB2VuYWJsZWQYASABKAgSEQoJYWxsb3dfYWxsGAIgASgIEhoKEmJ5cGFzc191c2VyX2NvbmZpZxgDIAEoCBIgChRieXBhc3NfcHJvamVjdF9jaGVjaxgEIAEoCEICGAESGgoOaW5oZXJpdF9nbG9iYWwYBSABKAhCAhgBEhcKD2Rpc2FibGVfc2FuZGJveBgGIAEoCCIxChhHZXRMb2FkQ29kZUFzc2lzdFJlcXVlc3QSFQoNZm9yY2VfcmVmcmVzaBgBIAEoCCJsChlHZXRMb2FkQ29kZUFzc2lzdFJlc3BvbnNlEk8KCHJlc3BvbnNlGAEgASgLMj0uZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5Mb2FkQ29kZUFzc2lzdFJlc3BvbnNlIjIKGUdldEF2YWlsYWJsZU1vZGVsc1JlcXVlc3QSFQoNZm9yY2VfcmVmcmVzaBgBIAEoCCJzChpHZXRBdmFpbGFibGVNb2RlbHNSZXNwb25zZRJVCghyZXNwb25zZRgBIAEoCzJDLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuRmV0Y2hBdmFpbGFibGVNb2RlbHNSZXNwb25zZSKRAQofUmV0cmlldmVVc2VyUXVvdGFTdW1tYXJ5UmVxdWVzdBJXCgdyZXF1ZXN0GAEgASgLMkYuZ29vZ2xlLmludGVybmFsLmNsb3VkLmNvZGUudjFpbnRlcm5hbC5SZXRyaWV2ZVVzZXJRdW90YVN1bW1hcnlSZXF1ZXN0EhUKDWZvcmNlX3JlZnJlc2gYAiABKAgifQogUmV0cmlldmVVc2VyUXVvdGFTdW1tYXJ5UmVzcG9uc2USWQoIcmVzcG9uc2UYASABKAsyRy5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLlJldHJpZXZlVXNlclF1b3RhU3VtbWFyeVJlc3BvbnNlIqAICh1IYW5kbGVTdHJlYW1pbmdDb21tYW5kUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESMQoIZG9jdW1lbnQYAiABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuRG9jdW1lbnQSPAoOZWRpdG9yX29wdGlvbnMYAyABKAsyJC5leGEuY29kZWl1bV9jb21tb25fcGIuRWRpdG9yT3B0aW9ucxI4ChJyZXF1ZXN0ZWRfbW9kZWxfaWQYBCABKA4yHC5leGEuY29kZWl1bV9jb21tb25fcGIuTW9kZWwSHAoUc2VsZWN0aW9uX3N0YXJ0X2xpbmUYBiABKAQSGgoSc2VsZWN0aW9uX2VuZF9saW5lGAcgASgEEhQKDGNvbW1hbmRfdGV4dBgIIAEoCRJDCg5yZXF1ZXN0X3NvdXJjZRgJIAEoDjIrLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Db21tYW5kUmVxdWVzdFNvdXJjZRI8Cg9tZW50aW9uZWRfc2NvcGUYCiABKAsyIy5leGEuY29kZWl1bV9jb21tb25fcGIuQ29udGV4dFNjb3BlEjwKDmFjdGlvbl9wb2ludGVyGAsgASgLMiQuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkFjdGlvblBvaW50ZXISHAoUcGFyZW50X2NvbXBsZXRpb25faWQYDCABKAkSLwoJZGlmZl90eXBlGA0gASgOMhwuZXhhLmRpZmZfYWN0aW9uX3BiLkRpZmZUeXBlEjoKC2RpYWdub3N0aWNzGA4gAygLMiUuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkNvZGVEaWFnbm9zdGljEl0KH3N1cGVyY29tcGxldGVfdHJpZ2dlcl9jb25kaXRpb24YDyABKA4yNC5leGEuY29kZWl1bV9jb21tb25fcGIuU3VwZXJjb21wbGV0ZVRyaWdnZXJDb25kaXRpb24SSQoVdGVybWluYWxfY29tbWFuZF9kYXRhGBAgASgLMiouZXhhLmNvZGVpdW1fY29tbW9uX3BiLlRlcm1pbmFsQ29tbWFuZERhdGESRgoRZXhwZXJpbWVudF9jb25maWcYBSABKAsyJy5leGEuY29kZWl1bV9jb21tb25fcGIuRXhwZXJpbWVudENvbmZpZ0ICGAESJQodaWdub3JlX3N1cGVyY29tcGxldGVfZGVib3VuY2UYESABKAgSFwoPY2xpcGJvYXJkX2VudHJ5GBIgASgJEk8KGGludGVsbGlzZW5zZV9zdWdnZXN0aW9ucxgTIAMoCzItLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5JbnRlbGxpc2Vuc2VTdWdnZXN0aW9uIpAGCh5IYW5kbGVTdHJlYW1pbmdDb21tYW5kUmVzcG9uc2USFQoNY29tcGxldGlvbl9pZBgBIAEoCRIRCglwcm9tcHRfaWQYAiABKAkSLQoEZGlmZhgDIAEoCzIfLmV4YS5kaWZmX2FjdGlvbl9wYi5VbmlmaWVkRGlmZhI5CgxsYXRlbmN5X2luZm8YBCABKAsyIy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkxhdGVuY3lJbmZvEhwKFHNlbGVjdGlvbl9zdGFydF9saW5lGAUgASgEEhoKEnNlbGVjdGlvbl9lbmRfbGluZRgGIAEoBBINCgVzY29yZRgHIAEoARI5Cg5jaGFyYWN0ZXJfZGlmZhgIIAEoCzIhLmV4YS5kaWZmX2FjdGlvbl9wYi5DaGFyYWN0ZXJEaWZmEjEKCmNvbWJvX2RpZmYYCSABKAsyHS5leGEuZGlmZl9hY3Rpb25fcGIuQ29tYm9EaWZmEkcKDWZpbHRlcl9yZWFzb24YCiABKAsyMC5leGEuY29kZWl1bV9jb21tb25fcGIuU3VwZXJDb21wbGV0ZUZpbHRlclJlYXNvbhJDCg1qdW1wX3Bvc2l0aW9uGA4gASgLMicuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkRvY3VtZW50UG9zaXRpb25IAIgBARI5CgxyZXF1ZXN0X2luZm8YDCABKAsyIy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlcXVlc3RJbmZvEjYKC3N0b3BfcmVhc29uGA0gASgOMiEuZXhhLmNvZGVpdW1fY29tbW9uX3BiLlN0b3BSZWFzb24SLAoKdHJhamVjdG9yeRgPIAEoCzIYLmdlbWluaV9jb2Rlci5UcmFqZWN0b3J5EhAKCHJhd190ZXh0GBAgASgJEhAKCHRyYWNlX2lkGBEgASgJEiUKFGNsb3Nlc3RfY2hhbmdlZF9saW5lGAsgASgEQgIYAUgBiAEBQhAKDl9qdW1wX3Bvc2l0aW9uQhcKFV9jbG9zZXN0X2NoYW5nZWRfbGluZSIkCg9NdWx0aWxpbmVDb25maWcSEQoJdGhyZXNob2xkGAEgASgCIpsFChVHZXRDb21wbGV0aW9uc1JlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEjEKCGRvY3VtZW50GAIgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLkRvY3VtZW50EjwKDmVkaXRvcl9vcHRpb25zGAMgASgLMiQuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkVkaXRvck9wdGlvbnMSOAoPb3RoZXJfZG9jdW1lbnRzGAUgAygLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLkRvY3VtZW50EkMKEm1vY2tfcmVzcG9uc2VfZGF0YRgGIAEoCzInLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Nb2NrUmVzcG9uc2VEYXRhEhUKDWRpc2FibGVfY2FjaGUYCCABKAgSPAoMb3JhY2xlX2l0ZW1zGAkgAygLMiYuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkNvZGVDb250ZXh0SXRlbRISCgptb2RlbF9uYW1lGAogASgJEjgKEnJlcXVlc3RlZF9tb2RlbF9pZBgMIAEoDjIcLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Nb2RlbBJBChBtdWx0aWxpbmVfY29uZmlnGA0gASgLMicuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5NdWx0aWxpbmVDb25maWcSRgoRZXhwZXJpbWVudF9jb25maWcYByABKAsyJy5leGEuY29kZWl1bV9jb21tb25fcGIuRXhwZXJpbWVudENvbmZpZ0ICGAFKBAgEEAVKBAgLEAxSEWFwaV9zZXJ2ZXJfcGFyYW1zUg5zdXBlcl9jb21wbGV0ZSKnAwoWR2V0Q29tcGxldGlvbnNSZXNwb25zZRIsCgVzdGF0ZRgBIAEoCzIdLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU3RhdGUSQAoQY29tcGxldGlvbl9pdGVtcxgCIAMoCzImLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQ29tcGxldGlvbkl0ZW0SSQoZZmlsdGVyZWRfY29tcGxldGlvbl9pdGVtcxgHIAMoCzImLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQ29tcGxldGlvbkl0ZW0SOQoMcmVxdWVzdF9pbmZvGAMgASgLMiMuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZXF1ZXN0SW5mbxI5CgxsYXRlbmN5X2luZm8YBCABKAsyIy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkxhdGVuY3lJbmZvEhEKCW1vZGVsX3RhZxgFIAEoCRIRCglwcm9tcHRfaWQYBiABKAkSNgoLY29kZV9yYW5nZXMYCCADKAsyIS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNvZGVSYW5nZSL2BAogUHJvdmlkZUNvbXBsZXRpb25GZWVkYmFja1JlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEhMKC2lzX2FjY2VwdGVkGAIgASgIEhkKEWZlZWRiYWNrX2RlbGF5X21zGAMgASgDEhUKDWNvbXBsZXRpb25faWQYBCABKAkSEQoJcHJvbXB0X2lkGAUgASgJEjkKDGxhdGVuY3lfaW5mbxgGIAEoCzIjLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuTGF0ZW5jeUluZm8SNQoGc291cmNlGAcgASgOMiUuZXhhLmNvZGVpdW1fY29tbW9uX3BiLlByb3ZpZGVyU291cmNlEjEKCGRvY3VtZW50GAggASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLkRvY3VtZW50EhkKEXZpZXdfY29sdW1uc19vcGVuGAogASgEEh0KFWlzX2ludGVudGlvbmFsX3JlamVjdBgLIAEoCBISCgppc19wYXJ0aWFsGAwgASgIEiMKG21pZHN0cmVhbV9hdXRvY29tcGxldGVfdGV4dBgNIAEoCRIgChhoYXNfYWN0aXZlX3ZpbV9leHRlbnNpb24YDiABKAgSEAoIdHJhY2VfaWQYDyABKAkSFgoOYWNjZXB0ZWRfbGluZXMYECABKAMSFQoNcmVtb3ZlZF9saW5lcxgRIAEoAxJGChFleHBlcmltZW50X2NvbmZpZxgJIAEoCzInLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5FeHBlcmltZW50Q29uZmlnQgIYASIjCiFQcm92aWRlQ29tcGxldGlvbkZlZWRiYWNrUmVzcG9uc2Ui0wEKEEhlYXJ0YmVhdFJlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEkAKFXByZXZpb3VzX2Vycm9yX3RyYWNlcxgCIAMoCzIhLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5FcnJvclRyYWNlEkYKEWV4cGVyaW1lbnRfY29uZmlnGAMgASgLMicuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkV4cGVyaW1lbnRDb25maWdCAhgBIlEKEUhlYXJ0YmVhdFJlc3BvbnNlEjwKGGxhc3RfZXh0ZW5zaW9uX2hlYXJ0YmVhdBgBIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXAiHQobR2V0UmVtb3RlQ29udHJvbEluZm9SZXF1ZXN0Il4KHEdldFJlbW90ZUNvbnRyb2xJbmZvUmVzcG9uc2USDwoHZW5hYmxlZBgBIAEoCBITCgtpbnN0YW5jZV9pZBgCIAEoCRIYChBjb21wYW5pb25fb3JpZ2luGAMgASgJImUKH1JlY29ubmVjdEV4dGVuc2lvblNlcnZlclJlcXVlc3QSHQoVZXh0ZW5zaW9uX3NlcnZlcl9wb3J0GAEgASgFEiMKG2V4dGVuc2lvbl9zZXJ2ZXJfY3NyZl90b2tlbhgCIAEoCSIiCiBSZWNvbm5lY3RFeHRlbnNpb25TZXJ2ZXJSZXNwb25zZSIlChZTZXRDbG91ZENvZGVVUkxSZXF1ZXN0EgsKA3VybBgBIAEoCSIZChdTZXRDbG91ZENvZGVVUkxSZXNwb25zZSJJChBHZXRTdGF0dXNSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYASJCChFHZXRTdGF0dXNSZXNwb25zZRItCgZzdGF0dXMYASABKAsyHS5leGEuY29kZWl1bV9jb21tb25fcGIuU3RhdHVzInYKHUdldENhc2NhZGVNb2RlbENvbmZpZ3NSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARITCgZmaWx0ZXIYAiABKAhIAIgBAUIJCgdfZmlsdGVyIq0CCh5HZXRDYXNjYWRlTW9kZWxDb25maWdzUmVzcG9uc2USRgoUY2xpZW50X21vZGVsX2NvbmZpZ3MYASADKAsyKC5leGEuY29kZWl1bV9jb21tb25fcGIuQ2xpZW50TW9kZWxDb25maWcSQgoSY2xpZW50X21vZGVsX3NvcnRzGAIgAygLMiYuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkNsaWVudE1vZGVsU29ydBJdCh1kZWZhdWx0X292ZXJyaWRlX21vZGVsX2NvbmZpZxgDIAEoCzIxLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5EZWZhdWx0T3ZlcnJpZGVNb2RlbENvbmZpZ0gAiAEBQiAKHl9kZWZhdWx0X292ZXJyaWRlX21vZGVsX2NvbmZpZyLpAQoaVGVhbU9yZ2FuaXphdGlvbmFsQ29udHJvbHMSDwoHdGVhbV9pZBgBIAEoCRIcChRjYXNjYWRlX21vZGVsX2xhYmVscxgCIAMoCRIcChRjb21tYW5kX21vZGVsX2xhYmVscxgDIAMoCRIuCgpjcmVhdGVkX2F0GAQgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcBIuCgp1cGRhdGVkX2F0GAUgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcBIeChZleHRlbnNpb25fbW9kZWxfbGFiZWxzGAYgAygJIl0KJEdldFRlYW1Pcmdhbml6YXRpb25hbENvbnRyb2xzUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAEibAolR2V0VGVhbU9yZ2FuaXphdGlvbmFsQ29udHJvbHNSZXNwb25zZRJDCghjb250cm9scxgBIAEoCzIxLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5UZWFtT3JnYW5pemF0aW9uYWxDb250cm9scyJVChxHZXRNY3BTZXJ2ZXJUZW1wbGF0ZXNSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYASJcCh1HZXRNY3BTZXJ2ZXJUZW1wbGF0ZXNSZXNwb25zZRI7Cgl0ZW1wbGF0ZXMYASADKAsyKC5leGEuY29kZWl1bV9jb21tb25fcGIuTWNwU2VydmVyVGVtcGxhdGUiVgodR2V0Q29tbWFuZE1vZGVsQ29uZmlnc1JlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBImgKHkdldENvbW1hbmRNb2RlbENvbmZpZ3NSZXNwb25zZRJGChRjbGllbnRfbW9kZWxfY29uZmlncxgBIAMoCzIoLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5DbGllbnRNb2RlbENvbmZpZyJ4ChJSZWNvcmRFdmVudFJlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEisKBWV2ZW50GAIgASgLMhwuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkV2ZW50IhUKE1JlY29yZEV2ZW50UmVzcG9uc2UiYQoUQ2FuY2VsUmVxdWVzdFJlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEhIKCnJlcXVlc3RfaWQYAiABKAQiFwoVQ2FuY2VsUmVxdWVzdFJlc3BvbnNlIqMBChhFZGl0Q29uZmlndXJhdGlvblJlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBElAKGGNvbXBsZXRpb25fY29uZmlndXJhdGlvbhgCIAEoCzIuLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Db21wbGV0aW9uQ29uZmlndXJhdGlvbiJtChlFZGl0Q29uZmlndXJhdGlvblJlc3BvbnNlElAKGGNvbXBsZXRpb25fY29uZmlndXJhdGlvbhgBIAEoCzIuLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Db21wbGV0aW9uQ29uZmlndXJhdGlvbiJkChdHZXRUcmFuc2NyaXB0aW9uUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESEgoKYXVkaW9fZGF0YRgCIAEoDCI0ChhHZXRUcmFuc2NyaXB0aW9uUmVzcG9uc2USGAoQdHJhbnNjcmliZWRfdGV4dBgBIAEoCSIYChZSZWdpc3RlckdkbVVzZXJSZXF1ZXN0IlgKF1JlZ2lzdGVyR2RtVXNlclJlc3BvbnNlEg8KB2NyZWF0ZWQYASABKAgSDAoEbmFtZRgCIAEoCRINCgVlbWFpbBgDIAEoCRIPCgdhcGlfa2V5GAQgASgJIjAKFE1pZ3JhdGVBcGlLZXlSZXF1ZXN0EhgKB2FwaV9rZXkYASABKAlSB2FwaV9rZXkiPQoVTWlncmF0ZUFwaUtleVJlc3BvbnNlEiQKDXNlc3Npb25fdG9rZW4YASABKAlSDXNlc3Npb25fdG9rZW4iHwodV2VsbFN1cHBvcnRlZExhbmd1YWdlc1JlcXVlc3QiVAoeV2VsbFN1cHBvcnRlZExhbmd1YWdlc1Jlc3BvbnNlEjIKCWxhbmd1YWdlcxgBIAMoDjIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5MYW5ndWFnZSJmChpSZWNvcmRTZWFyY2hEb2NPcGVuUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESEQoJcmVzdWx0X2lkGAIgASgJIh0KG1JlY29yZFNlYXJjaERvY09wZW5SZXNwb25zZSKmAQoeUmVjb3JkU2VhcmNoUmVzdWx0c1ZpZXdSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARIZChFjbHVzdGVyX3NlYXJjaF9pZBgCIAEoCRIXCg9leGFjdF9zZWFyY2hfaWQYAyABKAkSGQoRc2VhcmNoX3Jlc3VsdF9pZHMYBCADKAkiIQofUmVjb3JkU2VhcmNoUmVzdWx0c1ZpZXdSZXNwb25zZSIUChJDb250ZXh0SW5mb1JlcXVlc3QiTAoTQ29udGV4dEluZm9SZXNwb25zZRIZChFhY3RpdmVfd29ya3NwYWNlcxgBIAMoCRIaChJpZ25vcmVkX3dvcmtzcGFjZXMYAiADKAki+QMKIVJlZnJlc2hDb250ZXh0Rm9ySWRlQWN0aW9uUmVxdWVzdBI1CghtZXRhZGF0YRgIIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESOAoPYWN0aXZlX2RvY3VtZW50GAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLkRvY3VtZW50EjUKKW9wZW5fZG9jdW1lbnRfZmlsZXBhdGhzX21pZ3JhdGVfbWVfdG9fdXJpGAIgAygJQgIYARIaChJvcGVuX2RvY3VtZW50X3VyaXMYBiADKAkSOAoPb3RoZXJfZG9jdW1lbnRzGAUgAygLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLkRvY3VtZW50Ei0KIXdvcmtzcGFjZV9wYXRoc19taWdyYXRlX21lX3RvX3VyaRgDIAMoCUICGAESFgoOd29ya3NwYWNlX3VyaXMYByADKAkSEAoIYmxvY2tpbmcYBCABKAgSRgoRZXhwZXJpbWVudF9jb25maWcYCSABKAsyJy5leGEuY29kZWl1bV9jb21tb25fcGIuRXhwZXJpbWVudENvbmZpZ0ICGAESNQoKaWRlX2FjdGlvbhgKIAEoDjIhLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuSWRlQWN0aW9uIiQKIlJlZnJlc2hDb250ZXh0Rm9ySWRlQWN0aW9uUmVzcG9uc2Ui1gEKGVJlY29yZENoYXRGZWVkYmFja1JlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEhIKCm1lc3NhZ2VfaWQYAiABKAkSLwoIZmVlZGJhY2sYAyABKA4yHS5leGEuY2hhdF9wYi5DaGF0RmVlZGJhY2tUeXBlEg4KBnJlYXNvbhgEIAEoCRItCgl0aW1lc3RhbXAYBSABKAsyGi5nb29nbGUucHJvdG9idWYuVGltZXN0YW1wIhwKGlJlY29yZENoYXRGZWVkYmFja1Jlc3BvbnNlIr4BCh1SZWNvcmRDaGF0UGFuZWxTZXNzaW9uUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESMwoPc3RhcnRfdGltZXN0YW1wGAIgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcBIxCg1lbmRfdGltZXN0YW1wGAMgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcCIgCh5SZWNvcmRDaGF0UGFuZWxTZXNzaW9uUmVzcG9uc2Ui0gEKHkdldFVzZXJBbmFseXRpY3NTdW1tYXJ5UmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESEQoJdGltZV96b25lGAIgASgJEjMKD3N0YXJ0X3RpbWVzdGFtcBgDIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXASMQoNZW5kX3RpbWVzdGFtcBgEIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXAi0AIKH0dldFVzZXJBbmFseXRpY3NTdW1tYXJ5UmVzcG9uc2USSgoVY29tcGxldGlvbl9zdGF0aXN0aWNzGAEgASgLMisuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkNvbXBsZXRpb25TdGF0aXN0aWNzEkgKEmNvbXBsZXRpb25zX2J5X2RheRgCIAMoCzIsLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Db21wbGV0aW9uQnlEYXRlRW50cnkSUQoXY29tcGxldGlvbnNfYnlfbGFuZ3VhZ2UYAyADKAsyMC5leGEuY29kZWl1bV9jb21tb25fcGIuQ29tcGxldGlvbkJ5TGFuZ3VhZ2VFbnRyeRJECg5jaGF0c19ieV9tb2RlbBgEIAMoCzIsLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5DaGF0U3RhdHNCeU1vZGVsRW50cnkiTQoUR2V0VXNlclN0YXR1c1JlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBIoMBChVHZXRVc2VyU3RhdHVzUmVzcG9uc2USNgoLdXNlcl9zdGF0dXMYASABKAsyIS5leGEuY29kZWl1bV9jb21tb25fcGIuVXNlclN0YXR1cxIyCglwbGFuX2luZm8YAiABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuUGxhbkluZm8iKAoVR2V0UHJvZmlsZURhdGFSZXF1ZXN0Eg8KB2FwaV9rZXkYASABKAkiNQoWR2V0UHJvZmlsZURhdGFSZXNwb25zZRIbChNwcm9maWxlX3BpY3R1cmVfdXJsGAEgASgJIiYKE0dldENoYW5nZWxvZ1JlcXVlc3QSDwoHdmVyc2lvbhgBIAEoCSIkChRHZXRDaGFuZ2Vsb2dSZXNwb25zZRIMCgRwYXRoGAEgASgJIg0KC0V4aXRSZXF1ZXN0Ig4KDEV4aXRSZXNwb25zZSIQCg5SZXN0YXJ0UmVxdWVzdCIRCg9SZXN0YXJ0UmVzcG9uc2UiTQoFU3RhdGUSMwoFc3RhdGUYASABKA4yJC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNvZGVpdW1TdGF0ZRIPCgdtZXNzYWdlGAIgASgJIvIBCgtSZXF1ZXN0SW5mbxIRCglwcm9tcHRfaWQYASABKAkSRgoTY29tcGxldGlvbnNfcmVxdWVzdBgEIAEoCzIpLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Db21wbGV0aW9uc1JlcXVlc3QSKQohdHlwaW5nX2FzX3N1Z2dlc3RlZF9wcm9tcHRfc3VmZml4GAUgASgJEj4KD2NvbXBsZXRpb25fdHlwZRgGIAEoDjIlLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Db21wbGV0aW9uVHlwZUoECAIQA0oECAMQBFIGcHJvbXB0UglsaW5lX3R5cGUi3wEKC0xhdGVuY3lJbmZvEhkKEWNsaWVudF9sYXRlbmN5X21zGAEgASgEEhkKEXByb21wdF9sYXRlbmN5X21zGAIgASgEEkkKFnByb21wdF9zdGFnZV9sYXRlbmNpZXMYAyADKAsyKS5leGEuY29kZWl1bV9jb21tb25fcGIuUHJvbXB0U3RhZ2VMYXRlbmN5EhsKE2RlYm91bmNlX2xhdGVuY3lfbXMYBCABKAQSFgoOcnBjX2xhdGVuY3lfbXMYBSABKAQSGgoSbmV0d29ya19sYXRlbmN5X21zGAYgASgEIjMKBlN1ZmZpeBIMCgR0ZXh0GAEgASgJEhsKE2RlbHRhX2N1cnNvcl9vZmZzZXQYAiABKAMihgEKDkNvbXBsZXRpb25QYXJ0EgwKBHRleHQYASABKAkSDgoGb2Zmc2V0GAIgASgEEjgKBHR5cGUYAyABKA4yKi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNvbXBsZXRpb25QYXJ0VHlwZRIOCgZwcmVmaXgYBCABKAkSDAoEbGluZRgFIAEoBCLkAgoOQ29tcGxldGlvbkl0ZW0SNQoKY29tcGxldGlvbhgBIAEoCzIhLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Db21wbGV0aW9uEi4KBnN1ZmZpeBgFIAEoCzIeLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU3VmZml4EisKBXJhbmdlGAIgASgLMhwuZXhhLmNvZGVpdW1fY29tbW9uX3BiLlJhbmdlEjcKBnNvdXJjZRgDIAEoDjInLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Db21wbGV0aW9uU291cmNlEkAKEGNvbXBsZXRpb25fcGFydHMYCCADKAsyJi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNvbXBsZXRpb25QYXJ0SgQIBBAFSgQIBhAHSgQIBxAIUgpsYXRlbmN5X21zUhJuZXR3b3JrX2xhdGVuY3lfbXNSEWNsaWVudF9sYXRlbmN5X21zInEKGkFkZFRyYWNrZWRXb3Jrc3BhY2VSZXF1ZXN0EhEKCXdvcmtzcGFjZRgBIAEoCRIaChJkb19ub3Rfd2F0Y2hfZmlsZXMYAiABKAgSIAoUaXNfcGFzc2l2ZV93b3Jrc3BhY2UYAyABKAhCAhgBOgIYASIhChtBZGRUcmFja2VkV29ya3NwYWNlUmVzcG9uc2U6AhgBIlgKHVJlbW92ZVRyYWNrZWRXb3Jrc3BhY2VSZXF1ZXN0EhEKCXdvcmtzcGFjZRgBIAEoCRIgChRpc19wYXNzaXZlX3dvcmtzcGFjZRgCIAEoCEICGAE6AhgBIiQKHlJlbW92ZVRyYWNrZWRXb3Jrc3BhY2VSZXNwb25zZToCGAEiHgocR2V0V29ya3NwYWNlRWRpdFN0YXRlUmVxdWVzdCKFAQoSV29ya3NwYWNlRWRpdFN0YXRlEhEKCXJlcG9fcm9vdBgBIAEoCRIVCg1udW1fYWRkaXRpb25zGAIgASgEEhUKDW51bV9kZWxldGlvbnMYAyABKAQSLgoFZWRpdHMYBCADKAsyHy5leGEuY29ydGV4X3BiLkFjdGlvblJlc3VsdEVkaXQiZAodR2V0V29ya3NwYWNlRWRpdFN0YXRlUmVzcG9uc2USQwoPd29ya3NwYWNlX2VkaXRzGAEgAygLMiouZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Xb3Jrc3BhY2VFZGl0U3RhdGUiTAoKQnJhbmNoSW5mbxIMCgRuYW1lGAEgASgJEhkKEWlzX2N1cnJlbnRfYnJhbmNoGAIgASgIEhUKDXdvcmt0cmVlX3BhdGgYAyABKAki6wEKCFJlcG9JbmZvEgwKBG5hbWUYASABKAkSFQoJcmVwb19wYXRoGAIgASgJQgIYARI0CghicmFuY2hlcxgDIAMoCzIiLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQnJhbmNoSW5mbxIwCghzY21fdHlwZRgEIAEoDjIeLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5TY21UeXBlEhAKCHJlcG9fdXJpGAUgASgJEhYKDmFiZnNfd29ya3NwYWNlGAYgASgIEhMKC2dpdGh1Yl9yZXBvGAcgASgJEhMKC2hlYWRfY29tbWl0GAggASgJIl8KE0dldFJlcG9JbmZvc1JlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEhEKCXJlcG9fdXJpcxgCIAMoCSJHChRHZXRSZXBvSW5mb3NSZXNwb25zZRIvCgVyZXBvcxgBIAMoCzIgLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVwb0luZm8iHgoYR2V0V29ya3NwYWNlSW5mb3NSZXF1ZXN0OgIYASI8Cg1Xb3Jrc3BhY2VJbmZvEhUKDXdvcmtzcGFjZV91cmkYASABKAkSFAoMZ2l0X3Jvb3RfdXJpGAIgASgJIqQBChlHZXRXb3Jrc3BhY2VJbmZvc1Jlc3BvbnNlEhUKDWhvbWVfZGlyX3BhdGgYASABKAkSPgoPd29ya3NwYWNlX2luZm9zGAIgAygLMiUuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Xb3Jrc3BhY2VJbmZvEhQKDGhvbWVfZGlyX3VyaRgDIAEoCRIWCg5nZW1pbmlfZGlyX3VyaRgEIAEoCToCGAEiGQoXR2V0TG9jYWxVc2VySW5mb1JlcXVlc3QiWAoYR2V0TG9jYWxVc2VySW5mb1Jlc3BvbnNlEhAKCHVzZXJuYW1lGAEgASgJEhQKDGhvbWVfZGlyX3VyaRgCIAEoCRIUCgxtYWNoaW5lX3R5cGUYAyABKAkiNgocU2V0V29ya2luZ0RpcmVjdG9yaWVzUmVxdWVzdBIWCg5kaXJlY3RvcnlfdXJpcxgBIAMoCSIfCh1TZXRXb3JraW5nRGlyZWN0b3JpZXNSZXNwb25zZSIeChxHZXRXb3JraW5nRGlyZWN0b3JpZXNSZXF1ZXN0ImEKHUdldFdvcmtpbmdEaXJlY3Rvcmllc1Jlc3BvbnNlEkAKC2RpcmVjdG9yaWVzGAEgAygLMisuZXhhLmNvZGVpdW1fY29tbW9uX3BiLldvcmtpbmdEaXJlY3RvcnlJbmZvIikKFUdldEpKV29ya3RyZWVzUmVxdWVzdBIQCghyZXBvX3VyaRgBIAEoCSJDChZHZXRKSldvcmt0cmVlc1Jlc3BvbnNlEikKCXdvcmt0cmVlcxgBIAMoCzIWLmV4YS52Y3NfcGIuSkpXb3JrdHJlZSKNAwoVQ3JlYXRlV29ya3RyZWVSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARIVCglyZXBvX3BhdGgYAiABKAlCAhgBEhAKCHJlcG9fdXJpGAkgASgJEhgKEGJhc2VfYnJhbmNoX25hbWUYAyABKAkSMgoJcGxhbl9pbmZvGAQgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLlBsYW5JbmZvEjUKBWl0ZW1zGAUgAygLMiYuZXhhLmNvZGVpdW1fY29tbW9uX3BiLlRleHRPclNjb3BlSXRlbRI0CgZpbWFnZXMYBiADKAsyIC5leGEuY29kZWl1bV9jb21tb25fcGIuSW1hZ2VEYXRhQgIYARIrCgVtZWRpYRgHIAMoCzIcLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZWRpYRIaCg13b3JrdHJlZV9uYW1lGAggASgJSACIAQFCEAoOX3dvcmt0cmVlX25hbWUiSQoWQ3JlYXRlV29ya3RyZWVSZXNwb25zZRIYChB3b3JrdHJlZV9kaXJfdXJpGAEgASgJEhUKDXdvcmt0cmVlX25hbWUYAiABKAkiQwoVRGVsZXRlV29ya3RyZWVSZXF1ZXN0EhgKEHdvcmt0cmVlX2Rpcl91cmkYASABKAkSEAoIcmVwb191cmkYAiABKAkiQAoWRGVsZXRlV29ya3RyZWVSZXNwb25zZRIPCgdzdWNjZXNzGAEgASgIEhUKDWVycm9yX21lc3NhZ2UYAiABKAkiuAEKF0NoZWNrb3V0V29ya3RyZWVSZXF1ZXN0EhgKEHdvcmt0cmVlX2Rpcl91cmkYASABKAkSHAoUdGFyZ2V0X3dvcmtzcGFjZV91cmkYAiABKAkSJgoeZGVsZXRlX3dvcmt0cmVlX2FmdGVyX2NoZWNrb3V0GAMgASgIEj0KDm1lcmdlX3N0cmF0ZWd5GAQgASgOMiUuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5NZXJnZVN0cmF0ZWd5IpABChhDaGVja291dFdvcmt0cmVlUmVzcG9uc2USDwoHc3VjY2VzcxgBIAEoCBIVCg1lcnJvcl9tZXNzYWdlGAIgASgJEjgKB3N1bW1hcnkYAyABKAsyJy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNoZWNrb3V0U3VtbWFyeRISCgpkaWZmX3BhdGNoGAQgASgJIk4KD0NoZWNrb3V0U3VtbWFyeRIVCg1maWxlc19jaGFuZ2VkGAEgASgFEhEKCWFkZGl0aW9ucxgCIAEoBRIRCglkZWxldGlvbnMYAyABKAUiUAoWR2V0V29ya3RyZWVEaWZmUmVxdWVzdBIYChB3b3JrdHJlZV9kaXJfdXJpGAEgASgJEhwKFHRhcmdldF93b3Jrc3BhY2VfdXJpGAIgASgJImcKF0dldFdvcmt0cmVlRGlmZlJlc3BvbnNlEhIKCmRpZmZfcGF0Y2gYASABKAkSOAoHc3VtbWFyeRgCIAEoCzInLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQ2hlY2tvdXRTdW1tYXJ5IlcKHEdldEJhdHRsZVdvcmt0cmVlRGlmZlJlcXVlc3QSGQoRYXJtX3dvcmtzcGFjZV91cmkYASABKAkSHAoUcGFyZW50X3dvcmtzcGFjZV91cmkYAiABKAkiUAodR2V0QmF0dGxlV29ya3RyZWVEaWZmUmVzcG9uc2USLwoMZmlsZV9jaGFuZ2VzGAEgAygLMhkuZXhhLnZjc19wYi5WY3NGaWxlQ2hhbmdlIs0CChpDcmVhdGVDaXRjV29ya3NwYWNlUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESNQoFaXRlbXMYAiADKAsyJi5leGEuY29kZWl1bV9jb21tb25fcGIuVGV4dE9yU2NvcGVJdGVtEisKBW1lZGlhGAMgAygLMhwuZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1lZGlhEh8KF2Nsb25lX2N1cnJlbnRfd29ya3NwYWNlGAQgASgIEhwKFHNvdXJjZV93b3Jrc3BhY2VfdXJpGAUgASgJEiUKCHZjc190eXBlGAYgASgOMhMuZXhhLnZjc19wYi5WY3NUeXBlEhsKDndvcmtzcGFjZV9uYW1lGAcgASgJSACIAQFCEQoPX3dvcmtzcGFjZV9uYW1lIlAKG0NyZWF0ZUNpdGNXb3Jrc3BhY2VSZXNwb25zZRIZChF3b3Jrc3BhY2VfZGlyX3VyaRgBIAEoCRIWCg53b3Jrc3BhY2VfbmFtZRgCIAEoCSKcAQocR2VuZXJhdGVDb21taXRNZXNzYWdlUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESMgoJcGxhbl9pbmZvGAIgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLlBsYW5JbmZvEhEKCXJlcG9fcm9vdBgDIAEoCSKyAQoRQ29tbWl0TWVzc2FnZURhdGESEQoJcmVwb19yb290GAEgASgJEh4KFmNvbW1pdF9tZXNzYWdlX3N1bW1hcnkYAiABKAkSIgoaY29tbWl0X21lc3NhZ2VfZGVzY3JpcHRpb24YAyABKAkSKwofY2hhbmdlZF9maWxlc19taWdyYXRlX21lX3RvX3VyaRgEIAMoCUICGAESGQoRY2hhbmdlZF9maWxlX3VyaXMYBSADKAkieQodR2VuZXJhdGVDb21taXRNZXNzYWdlUmVzcG9uc2USQQoOY29tbWl0X21lc3NhZ2UYAiABKAsyKS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNvbW1pdE1lc3NhZ2VEYXRhSgQIARACUg9jb21taXRfbWVzc2FnZXMiqQIKHlJlY29yZENvbW1pdE1lc3NhZ2VTYXZlUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESEQoJcmVwb19yb290GAIgASgJEhMKC2JyYW5jaF9uYW1lGAMgASgJEhMKC2NvbW1pdF9oYXNoGAQgASgJEhYKDmNvbW1pdF9tZXNzYWdlGAUgASgJEjQKEGNvbW1pdF90aW1lc3RhbXAYBiABKAsyGi5nb29nbGUucHJvdG9idWYuVGltZXN0YW1wEhoKEnBhcmVudF9jb21taXRfaGFzaBgHIAEoCRITCgthdXRob3JfbmFtZRgIIAEoCRIUCgxhdXRob3JfZW1haWwYCSABKAkiIQofUmVjb3JkQ29tbWl0TWVzc2FnZVNhdmVSZXNwb25zZSJrChpVcGRhdGVQUkZvcldvcmt0cmVlUmVxdWVzdBIYChB3b3JrdHJlZV9mc19wYXRoGAEgASgJEhYKDmNvbW1pdF9tZXNzYWdlGAIgASgJEg0KBXRpdGxlGAMgASgJEgwKBGJvZHkYBCABKAkiLQobVXBkYXRlUFJGb3JXb3JrdHJlZVJlc3BvbnNlEg4KBnByX3VybBgBIAEoCSIYChZHZXRVc2VyU2V0dGluZ3NSZXF1ZXN0IlUKF0dldFVzZXJTZXR0aW5nc1Jlc3BvbnNlEjoKDXVzZXJfc2V0dGluZ3MYASABKAsyIy5leGEuY29kZWl1bV9jb21tb25fcGIuVXNlclNldHRpbmdzIlQKFlNldFVzZXJTZXR0aW5nc1JlcXVlc3QSOgoNdXNlcl9zZXR0aW5ncxgBIAEoCzIjLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Vc2VyU2V0dGluZ3MiVQoXU2V0VXNlclNldHRpbmdzUmVzcG9uc2USOgoNdXNlcl9zZXR0aW5ncxgBIAEoCzIjLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Vc2VyU2V0dGluZ3MiFgoURmV0Y2hVc2VySW5mb1JlcXVlc3QiYwoVRmV0Y2hVc2VySW5mb1Jlc3BvbnNlEkoKDXVzZXJfc2V0dGluZ3MYASABKAsyMy5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLlVzZXJTZXR0aW5ncyJgChJTZXRVc2VySW5mb1JlcXVlc3QSSgoNdXNlcl9zZXR0aW5ncxgBIAEoCzIzLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuVXNlclNldHRpbmdzImEKE1NldFVzZXJJbmZvUmVzcG9uc2USSgoNdXNlcl9zZXR0aW5ncxgBIAEoCzIzLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuVXNlclNldHRpbmdzIhwKGkdldERlYnVnRGlhZ25vc3RpY3NSZXF1ZXN0InQKG0dldERlYnVnRGlhZ25vc3RpY3NSZXNwb25zZRJVChtsYW5ndWFnZV9zZXJ2ZXJfZGlhZ25vc3RpY3MYASABKAsyMC5leGEuY29kZWl1bV9jb21tb25fcGIuTGFuZ3VhZ2VTZXJ2ZXJEaWFnbm9zdGljcyKRAgoJQ29kZVJhbmdlEjEKBnNvdXJjZRgBIAEoDjIhLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Db2RlU291cmNlEhQKDHN0YXJ0X29mZnNldBgCIAEoBBISCgplbmRfb2Zmc2V0GAMgASgEEhAKCG1vZGlmaWVkGAQgASgIEhUKDWNvbXBsZXRpb25faWQYBSABKAkSPgoPY29tcGxldGlvbl90eXBlGAYgASgOMiUuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkNvbXBsZXRpb25UeXBlEj4KD3Byb3ZpZGVyX3NvdXJjZRgHIAEoDjIlLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Qcm92aWRlclNvdXJjZSLmAQoQQ29kZVRyYWNrZXJTdGF0ZRIrCh9hYnNvbHV0ZV9wYXRoX21pZ3JhdGVfbWVfdG9fdXJpGAEgASgJQgIYARIUCgxhYnNvbHV0ZV91cmkYBiABKAkSDAoEdGV4dBgCIAEoCRIxCgZyYW5nZXMYAyADKAsyIS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNvZGVSYW5nZRIOCgZjb21taXQYBCABKAkSJwobcmVwb19yb290X21pZ3JhdGVfbWVfdG9fdXJpGAUgASgJQgIYARIVCg1yZXBvX3Jvb3RfdXJpGAcgASgJIt8CCiNHZXRNYXRjaGluZ0NvbnRleHRTY29wZUl0ZW1zUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESPgoNYWxsb3dlZF90eXBlcxgCIAMoDjInLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Db250ZXh0U2NvcGVUeXBlEkUKFWFsbG93ZWRfY29udGV4dF90eXBlcxgHIAMoDjImLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Db2RlQ29udGV4dFR5cGUSDQoFcXVlcnkYAyABKAkSEwoLZnV6enlfbWF0Y2gYBCABKAgSEQoJbWF4X2l0ZW1zGAUgASgFEhgKEGNhc2VfaW5zZW5zaXRpdmUYBiABKAgSEwoLcmVwb19maWx0ZXIYCCABKAkSFAoMY2FuY2VsX3Rva2VuGAkgASgEIl4KJEdldE1hdGNoaW5nQ29udGV4dFNjb3BlSXRlbXNSZXNwb25zZRI2CgVpdGVtcxgBIAMoCzInLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Db250ZXh0U2NvcGVJdGVtIh8KHVNldHVwVW5pdmVyc2l0eVNhbmRib3hSZXF1ZXN0IjgKHlNldHVwVW5pdmVyc2l0eVNhbmRib3hSZXNwb25zZRIWCg5iYXNlX2RpcmVjdG9yeRgBIAEoCSJeChFVbmlmaWVkRGlmZkNoYW5nZRIMCgR0ZXh0GAEgASgJEjsKBHR5cGUYAiABKA4yLS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlVuaWZpZWREaWZmQ2hhbmdlVHlwZSJJCgtVbmlmaWVkRGlmZhI6CgdjaGFuZ2VzGAEgAygLMikuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5VbmlmaWVkRGlmZkNoYW5nZSKAAgoJQ29kZVRoZW1lEhIKCmJhY2tncm91bmQYASABKAkSDAoEdGV4dBgCIAEoCRISCgp3aGl0ZXNwYWNlGAMgASgJEg0KBW90aGVyGAQgASgJEg8KB2xpdGVyYWwYBSABKAkSFgoObGl0ZXJhbF9zdHJpbmcYBiABKAkSDgoGbnVtYmVyGAcgASgJEhAKCG9wZXJhdG9yGAggASgJEhMKC3B1bmN0dWF0aW9uGAkgASgJEg8KB2dlbmVyaWMYCiABKAkSDAoEbmFtZRgLIAEoCRIPCgdrZXl3b3JkGAwgASgJEg8KB2NvbW1lbnQYDSABKAkSDQoFZXJyb3IYDiABKAkibgoTT25ib2FyZGluZ0l0ZW1TdGF0ZRJACgthY3Rpb25fdHlwZRgBIAEoDjIrLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5PbmJvYXJkaW5nQWN0aW9uVHlwZRIRCgljb21wbGV0ZWQYAiABKAg6AhgBImYKD09uYm9hcmRpbmdTdGF0ZRITCgtoYXNfc2tpcHBlZBgBIAEoCBI6CgVpdGVtcxgCIAMoCzIrLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuT25ib2FyZGluZ0l0ZW1TdGF0ZToCGAEiMwoWUmVzZXRPbmJvYXJkaW5nUmVxdWVzdBIVCg1jbGVhcl9oaXN0b3J5GAEgASgIOgIYASIdChdSZXNldE9uYm9hcmRpbmdSZXNwb25zZToCGAEiGwoVU2tpcE9uYm9hcmRpbmdSZXF1ZXN0OgIYASIcChZTa2lwT25ib2FyZGluZ1Jlc3BvbnNlOgIYASJFCh1HZXRVc2VyVHJhamVjdG9yeURlYnVnUmVxdWVzdBIkChhpbmNsdWRlX2FsbF90cmFqZWN0b3JpZXMYASABKAhCAhgBItYBCh5HZXRVc2VyVHJhamVjdG9yeURlYnVnUmVzcG9uc2USOgoIbWFpbmxpbmUYASADKAsyKC5leGEuamV0c2tpX2NvcnRleF9wYi5JbXBsaWNpdFRyYWplY3RvcnkSKgoIZ3JhbnVsYXIYAiABKAsyGC5nZW1pbmlfY29kZXIuVHJhamVjdG9yeRJMCg1zdXBlcmNvbXBsZXRlGAMgASgLMjUuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TdXBlcmNvbXBsZXRlUHJvbXB0VHJhamVjdG9yeSJlCh1TdXBlcmNvbXBsZXRlUHJvbXB0VHJhamVjdG9yeRIsCgp0cmFqZWN0b3J5GAEgASgLMhguZ2VtaW5pX2NvZGVyLlRyYWplY3RvcnkSFgoOaW5jbHVkZWRfc3RlcHMYAiADKAUiJgokR2V0VXNlclRyYWplY3RvcnlEZXNjcmlwdGlvbnNSZXF1ZXN0ImsKJUdldFVzZXJUcmFqZWN0b3J5RGVzY3JpcHRpb25zUmVzcG9uc2USQgoMdHJhamVjdG9yaWVzGAEgAygLMiwuZXhhLmNvcnRleF9wYi5JbXBsaWNpdFRyYWplY3RvcnlEZXNjcmlwdGlvbiKmAQolRm9yY2VCYWNrZ3JvdW5kUmVzZWFyY2hSZWZyZXNoUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESHgoWbWFpbmxpbmVfdHJhamVjdG9yeV9pZBgCIAEoCRIQCghibG9ja2luZxgDIAEoCBIUCgxmdWxsX3JlZnJlc2gYBCABKAgiKAomRm9yY2VCYWNrZ3JvdW5kUmVzZWFyY2hSZWZyZXNoUmVzcG9uc2UizwEKIlJlcGxheUdyb3VuZFRydXRoVHJhamVjdG9yeVJlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEigKDHJlcGxheV9zdGVwcxgCIAMoCzISLmdlbWluaV9jb2Rlci5TdGVwEhIKCmNhc2NhZGVfaWQYAyABKAkSNAoOY2FzY2FkZV9jb25maWcYBCABKAsyHC5leGEuY29ydGV4X3BiLkNhc2NhZGVDb25maWciUwojUmVwbGF5R3JvdW5kVHJ1dGhUcmFqZWN0b3J5UmVzcG9uc2USLAoKdHJhamVjdG9yeRgBIAEoCzIYLmdlbWluaV9jb2Rlci5UcmFqZWN0b3J5IpMBCiJJbml0aWFsaXplQ2FzY2FkZVBhbmVsU3RhdGVSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARI2Cgt1c2VyX3N0YXR1cxgCIAEoCzIhLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Vc2VyU3RhdHVzIiUKI0luaXRpYWxpemVDYXNjYWRlUGFuZWxTdGF0ZVJlc3BvbnNlIjkKHkdldENvbnZlcnNhdGlvbk1ldGFkYXRhUmVxdWVzdBIXCg9jb252ZXJzYXRpb25faWQYASABKAkihgEKH0dldENvbnZlcnNhdGlvbk1ldGFkYXRhUmVzcG9uc2USOQoIbWV0YWRhdGEYASABKAsyJy5leGEuY29ydGV4X3BiLkNvcnRleFRyYWplY3RvcnlNZXRhZGF0YRIRCgludW1fc3RlcHMYAiABKA0SFQoNdHJhamVjdG9yeV9pZBgDIAEoCSIvChlXYXJtVXBBZ2VudFByb2Nlc3NSZXF1ZXN0EhIKCmNhc2NhZGVfaWQYASABKAkiHAoaV2FybVVwQWdlbnRQcm9jZXNzUmVzcG9uc2UiQgoYV2FybVVwRW52aXJvbm1lbnRSZXF1ZXN0EhIKCmNhc2NhZGVfaWQYASABKAkSEgoKcHJvamVjdF9pZBgCIAEoCSIbChlXYXJtVXBFbnZpcm9ubWVudFJlc3BvbnNlIsMBChdGZXRjaFNhbmRib3hQb3J0UmVxdWVzdBIXCg9jb252ZXJzYXRpb25faWQYASABKAkSDAoEcG9ydBgCIAEoBRIOCgZtZXRob2QYAyABKAkSDAoEcGF0aBgEIAEoCRI9CgdoZWFkZXJzGAUgAygLMiwuZXhhLnJlbW90ZV9hZ2VudF9wcm94eV9wYi5TYW5kYm94SHR0cEhlYWRlchIMCgRib2R5GAYgASgMEhYKDnVzZXJfaW5pdGlhdGVkGAcgASgIIo8BChhGZXRjaFNhbmRib3hQb3J0UmVzcG9uc2USEwoLc3RhdHVzX2NvZGUYASABKAUSPQoHaGVhZGVycxgCIAMoCzIsLmV4YS5yZW1vdGVfYWdlbnRfcHJveHlfcGIuU2FuZGJveEh0dHBIZWFkZXISDAoEYm9keRgDIAEoDBIRCgl0cnVuY2F0ZWQYBCABKAgiaAoSR2V0VHVybkRpZmZSZXF1ZXN0EhcKD2NvbnZlcnNhdGlvbl9pZBgBIAEoCRISCgpzdGVwX2luZGV4GAIgASgNEhIKCnN0YXRzX29ubHkYAyABKAgSEQoJZmlsZV91cmlzGAQgAygJIoQBCgxGaWxlRGlmZkRhdGESEQoJYWRkaXRpb25zGAEgASgFEhEKCWRlbGV0aW9ucxgCIAEoBRIZChFvcmlnaW5hbF9jb250ZW50cxgDIAEoCRIZChFtb2RpZmllZF9jb250ZW50cxgEIAEoCRIYChBpc19hcnRpZmFjdF9maWxlGAUgASgIIuMCChNHZXRUdXJuRGlmZlJlc3BvbnNlEk4KCmZpbGVfZGlmZnMYASADKAsyOi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFR1cm5EaWZmUmVzcG9uc2UuRmlsZURpZmZzRW50cnkSFwoPdG90YWxfYWRkaXRpb25zGAIgASgFEhcKD3RvdGFsX2RlbGV0aW9ucxgDIAEoBRI2Cgp1c2VyX2lucHV0GAQgASgLMiIuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwVXNlcklucHV0EhgKEHR1cm5fc3RhcnRfaW5kZXgYBSABKAUSIAoYdHVybl9lbmRfaW5kZXhfZXhjbHVzaXZlGAYgASgFGlYKDkZpbGVEaWZmc0VudHJ5EgsKA2tleRgBIAEoCRIzCgV2YWx1ZRgCIAEoCzIkLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRmlsZURpZmZEYXRhOgI4ASJLCh1HZXRUcmFqZWN0b3J5RmlsZURpZmZzUmVxdWVzdBIXCg9jb252ZXJzYXRpb25faWQYASABKAkSEQoJZmlsZV91cmlzGAIgAygJImwKHkdldFRyYWplY3RvcnlGaWxlRGlmZnNSZXNwb25zZRIwCgVkaWZmcxgBIAMoCzIhLmV4YS5jb3J0ZXhfcGIuVHJhamVjdG9yeUZpbGVEaWZmEhgKEHVuYXZhaWxhYmxlX3VyaXMYAiADKAkiQgoYR2V0Q29kZUFjdGlvbkRpZmZSZXF1ZXN0EhIKCmNhc2NhZGVfaWQYASABKAkSEgoKc3RlcF9pbmRleBgCIAEoBSJIChlHZXRDb2RlQWN0aW9uRGlmZlJlc3BvbnNlEisKBGRpZmYYASABKAsyHS5leGEuZGlmZl9hY3Rpb25fcGIuRGlmZkJsb2NrIl0KEk5ld0Vudmlyb25tZW50QXJncxIMCgRuYW1lGAEgASgJEhYKDmVudmlyb25tZW50X2lkGAIgASgJEiEKGXN5bmNfampfd29ya3NwYWNlX3RvX2hlYWQYAyABKAgiGwoZRGVmYXVsdFByb2plY3RFbnZpcm9ubWVudCL4AQoYUHJvamVjdEVudmlyb25tZW50Q29uZmlnEhIKCnByb2plY3RfaWQYASABKAkSGAoOZW52aXJvbm1lbnRfaWQYAiABKAlIABJKChRuZXdfZW52aXJvbm1lbnRfYXJncxgDIAEoCzIqLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuTmV3RW52aXJvbm1lbnRBcmdzSAASWAobZGVmYXVsdF9wcm9qZWN0X2Vudmlyb25tZW50GAQgASgLMjEuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5EZWZhdWx0UHJvamVjdEVudmlyb25tZW50SABCCAoGdGFyZ2V0IlkKFlByb2plY3RFbnZpcm9ubWVudEluZm8SFgoOZW52aXJvbm1lbnRfaWQYASABKAkSFgoOd29ya3NwYWNlX3VyaXMYAiADKAkSDwoHd2FybmluZxgDIAEoCSIrChtMb2FkU2hhcmVkVHJhamVjdG9yeVJlcXVlc3QSDAoEcGF0aBgBIAEoCSIyChxMb2FkU2hhcmVkVHJhamVjdG9yeVJlc3BvbnNlEhIKCmNhc2NhZGVfaWQYASABKAkihQ4KE1N0YXJ0Q2FzY2FkZVJlcXVlc3QSUgoaYmFzZV90cmFqZWN0b3J5X2lkZW50aWZpZXIYAyABKAsyLi5leGEuamV0c2tpX2NvcnRleF9wYi5CYXNlVHJhamVjdG9yeUlkZW50aWZpZXISNgoPc291cmNlX21ldGFkYXRhGA0gASgLMh0uZXhhLmNvcnRleF9wYi5Tb3VyY2VNZXRhZGF0YRI1CgZzb3VyY2UYBCABKA4yJS5leGEuY29ydGV4X3BiLkNvcnRleFRyYWplY3RvcnlTb3VyY2USPAoPdHJhamVjdG9yeV90eXBlGAUgASgOMiMuZXhhLmNvcnRleF9wYi5Db3J0ZXhUcmFqZWN0b3J5VHlwZRI5ChFhZ2VudF9zY3JpcHRfaXRlbRgGIAEoCzIeLmV4YS5jb3J0ZXhfcGIuQWdlbnRTY3JpcHRJdGVtEjUKD3JlcXVlc3RlZF9tb2RlbBgOIAEoDjIcLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Nb2RlbBIXCgpjYXNjYWRlX2lkGAcgASgJSACIAQESFgoOd29ya3NwYWNlX3VyaXMYCCADKAkSHwoXb3ZlcnJpZGVfd29ya3NwYWNlX3VyaXMYCSADKAkSHgoWcGFyZW50X2NvbnZlcnNhdGlvbl9pZBgMIAEoCRI+ChNzdWJhZ2VudF9kZXNjcmlwdG9yGBUgASgLMiEuZXhhLmNvcnRleF9wYi5TdWJhZ2VudERlc2NyaXB0b3ISZQoWY2l0Y193b3Jrc3BhY2VfZGV0YWlscxgKIAMoCzJFLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU3RhcnRDYXNjYWRlUmVxdWVzdC5DaXRjV29ya3NwYWNlRGV0YWlsc0VudHJ5EjkKEWN1c3RvbV9hZ2VudF9zcGVjGAsgASgLMh4uZXhhLmNvcnRleF9wYi5DdXN0b21BZ2VudFNwZWMSTAoScHJvamVjdF9lbnZfY29uZmlnGBEgASgLMjAuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Qcm9qZWN0RW52aXJvbm1lbnRDb25maWcSDAoEdGFncxgSIAMoCRIfCg5hY3RpdmVfcHJvZmlsZRgTIAEoCUICGAFIAYgBARIXCgphZ2VudF9wYXRoGBQgASgJSAKIAQESSwoWcmVtb3RlX2NvbnRyb2xfZGV0YWlscxgWIAEoCzIrLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5SZW1vdGVDb250cm9sRGV0YWlscxIsCgdiYWNrZW5kGBggASgOMhsuZXhhLnByb2plY3RfcGIuQmFja2VuZFR5cGUSTwoNY2xvdWRfb3B0aW9ucxgXIAEoCzI4LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU3RhcnRDYXNjYWRlUmVxdWVzdC5DbG91ZE9wdGlvbnMSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEkYKEWV4cGVyaW1lbnRfY29uZmlnGAIgASgLMicuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkV4cGVyaW1lbnRDb25maWdCAhgBGk0KFENpdGNXb3Jrc3BhY2VEZXRhaWxzEhAKCHVzZXJuYW1lGAEgASgJEhIKCmNpdGNfYWxpYXMYAiABKAkSDwoHY2l0Y19pZBgDIAEoAxp9ChlDaXRjV29ya3NwYWNlRGV0YWlsc0VudHJ5EgsKA2tleRgBIAEoCRJPCgV2YWx1ZRgCIAEoCzJALmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU3RhcnRDYXNjYWRlUmVxdWVzdC5DaXRjV29ya3NwYWNlRGV0YWlsczoCOAEaugIKDENsb3VkT3B0aW9ucxJiChBlbnZpcm9ubWVudF90eXBlGAEgASgOMkguZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TdGFydENhc2NhZGVSZXF1ZXN0LkNsb3VkT3B0aW9ucy5FbnZpcm9ubWVudFR5cGUSEgoKY2Fwc3VsZV9pZBgCIAEoCRIaChJleGVjdXRpb25faWRlbnRpdHkYAyABKAkSJQoZZm9yY2VfdGhpcmRfcGFydHlfcm91dGluZxgEIAEoCEICGAEibwoPRW52aXJvbm1lbnRUeXBlEiAKHEVOVklST05NRU5UX1RZUEVfVU5TUEVDSUZJRUQQABIcChhFTlZJUk9OTUVOVF9UWVBFX0NBUFNVTEUQARIcChRFTlZJUk9OTUVOVF9UWVBFX0FDRRACGgIIAUINCgtfY2FzY2FkZV9pZEIRCg9fYWN0aXZlX3Byb2ZpbGVCDQoLX2FnZW50X3BhdGhKBAgPEBBKBAgQEBEidAoUU3RhcnRDYXNjYWRlUmVzcG9uc2USEgoKY2FzY2FkZV9pZBgBIAEoCRJIChBwcm9qZWN0X2Vudl9pbmZvGAIgASgLMi4uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Qcm9qZWN0RW52aXJvbm1lbnRJbmZvInkKFFNsYXNoQ29tbWFuZEFyZ3VtZW50EgwKBG5hbWUYASABKAkSEwoLZGVzY3JpcHRpb24YAiABKAkSEAoIcmVxdWlyZWQYAyABKAgSGgoNZGVmYXVsdF92YWx1ZRgEIAEoCUgAiAEBQhAKDl9kZWZhdWx0X3ZhbHVlIrQBChZTbGFzaENvbW1hbmREZWZpbml0aW9uEjUKBGluZm8YASABKAsyJy5leGEuY29kZWl1bV9jb21tb25fcGIuU2xhc2hDb21tYW5kSW5mbxINCgV0aXRsZRgCIAEoCRITCgtkZXNjcmlwdGlvbhgDIAEoCRI/Cglhcmd1bWVudHMYBCADKAsyLC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNsYXNoQ29tbWFuZEFyZ3VtZW50IpYDChdHZXRTbGFzaENvbW1hbmRzUmVxdWVzdBI0Cg5jYXNjYWRlX2NvbmZpZxgBIAEoCzIcLmV4YS5jb3J0ZXhfcGIuQ2FzY2FkZUNvbmZpZxISCgpjYXNjYWRlX2lkGAIgASgJEhYKDndvcmtzcGFjZV91cmlzGAMgAygJEh8KDmFjdGl2ZV9wcm9maWxlGAQgASgJQgIYAUgAiAEBEiAKD2VuYWJsZV9wZXJzb25hbBgFIAEoCEICGAFIAYgBARI5ChFjdXN0b21fYWdlbnRfc3BlYxgGIAEoCzIeLmV4YS5jb3J0ZXhfcGIuQ3VzdG9tQWdlbnRTcGVjEj0KFXNlbGVjdGVkX2FnZW50X3NjcmlwdBgHIAEoCzIeLmV4YS5jb3J0ZXhfcGIuQWdlbnRTY3JpcHRJdGVtEhIKCnByb2plY3RfaWQYCCABKAkSIQoZZ2xvYmFsX2N1c3RvbWl6YXRpb25fZGlycxgJIAMoCUIRCg9fYWN0aXZlX3Byb2ZpbGVCEgoQX2VuYWJsZV9wZXJzb25hbCJcChhHZXRTbGFzaENvbW1hbmRzUmVzcG9uc2USQAoIY29tbWFuZHMYASADKAsyLi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNsYXNoQ29tbWFuZERlZmluaXRpb24icwoeU2V0T3JWZXJpZnlTdGF0aWNDb25maWdSZXF1ZXN0EhIKCmNhc2NhZGVfaWQYASABKAkSOQoRY3VzdG9tX2FnZW50X3NwZWMYAiABKAsyHi5leGEuY29ydGV4X3BiLkN1c3RvbUFnZW50U3BlYzoCGAEiJQofU2V0T3JWZXJpZnlTdGF0aWNDb25maWdSZXNwb25zZToCGAEi5wEKG0dldENhc2NhZGVUcmFqZWN0b3J5UmVxdWVzdBISCgpjYXNjYWRlX2lkGAEgASgJEkgKCXZlcmJvc2l0eRgCIAEoDjIxLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQ2xpZW50VHJhamVjdG9yeVZlcmJvc2l0eUICGAESTQoUdHJhamVjdG9yeV92ZXJib3NpdHkYAyABKA4yLy5leGEuamV0c2tpX2NvcnRleF9wYi5DbGllbnRUcmFqZWN0b3J5VmVyYm9zaXR5EhsKE2Rpc2FibGVfcmVoeWRyYXRpb24YBCABKAgi4QEKHEdldENhc2NhZGVUcmFqZWN0b3J5UmVzcG9uc2USLAoKdHJhamVjdG9yeRgBIAEoCzIYLmdlbWluaV9jb2Rlci5UcmFqZWN0b3J5Ei8KBnN0YXR1cxgCIAEoDjIfLmV4YS5jb3J0ZXhfcGIuQ2FzY2FkZVJ1blN0YXR1cxIXCg9udW1fdG90YWxfc3RlcHMYAyABKA0SJAocbnVtX3RvdGFsX2dlbmVyYXRvcl9tZXRhZGF0YRgEIAEoDRIjChtudW1fdG90YWxfZXhlY3V0b3JfbWV0YWRhdGEYBSABKA0iMQobR2V0QXJ0aWZhY3RTbmFwc2hvdHNSZXF1ZXN0EhIKCmNhc2NhZGVfaWQYASABKAkiWwocR2V0QXJ0aWZhY3RTbmFwc2hvdHNSZXNwb25zZRI7ChJhcnRpZmFjdF9zbmFwc2hvdHMYASADKAsyHy5leGEuY29ydGV4X3BiLkFydGlmYWN0U25hcHNob3QiMQoYR2V0VXNlclRyYWplY3RvcnlSZXF1ZXN0EhUKDXRyYWplY3RvcnlfaWQYASABKAkiSQoZR2V0VXNlclRyYWplY3RvcnlSZXNwb25zZRIsCgp0cmFqZWN0b3J5GAEgASgLMhguZ2VtaW5pX2NvZGVyLlRyYWplY3RvcnkigQIKIEdldENhc2NhZGVUcmFqZWN0b3J5U3RlcHNSZXF1ZXN0EhIKCmNhc2NhZGVfaWQYASABKAkSEwoLc3RlcF9vZmZzZXQYAiABKA0SSAoJdmVyYm9zaXR5GAMgASgOMjEuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5DbGllbnRUcmFqZWN0b3J5VmVyYm9zaXR5QgIYARJNChR0cmFqZWN0b3J5X3ZlcmJvc2l0eRgEIAEoDjIvLmV4YS5qZXRza2lfY29ydGV4X3BiLkNsaWVudFRyYWplY3RvcnlWZXJib3NpdHkSGwoTZGlzYWJsZV9yZWh5ZHJhdGlvbhgFIAEoCCJGCiFHZXRDYXNjYWRlVHJhamVjdG9yeVN0ZXBzUmVzcG9uc2USIQoFc3RlcHMYASADKAsyEi5nZW1pbmlfY29kZXIuU3RlcCKUAQoZR2V0VHJhamVjdG9yeVR1cm5zUmVxdWVzdBISCgpjYXNjYWRlX2lkGAEgASgJEhQKDHN0ZXBfaW5kaWNlcxgCIAMoDRJNChR0cmFqZWN0b3J5X3ZlcmJvc2l0eRgDIAEoDjIvLmV4YS5qZXRza2lfY29ydGV4X3BiLkNsaWVudFRyYWplY3RvcnlWZXJib3NpdHkiTgoaR2V0VHJhamVjdG9yeVR1cm5zUmVzcG9uc2USMAoFdHVybnMYASADKAsyIS5leGEuamV0c2tpX2NvcnRleF9wYi5UdXJuU3VtbWFyeSJHCglTdGVwUmFuZ2USGAoQc3RhcnRfc3RlcF9pbmRleBgBIAEoBRIgChhlbmRfc3RlcF9pbmRleF9leGNsdXNpdmUYAiABKAUiYAoXR2V0Q2hhcHRlclRpdGxlc1JlcXVlc3QSEgoKY2FzY2FkZV9pZBgBIAEoCRIxCgZyYW5nZXMYAiADKAsyIS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlN0ZXBSYW5nZSJXChhHZXRDaGFwdGVyVGl0bGVzUmVzcG9uc2USOwoIY2hhcHRlcnMYASADKAsyKS5leGEuamV0c2tpX2NvcnRleF9wYi5Db252ZXJzYXRpb25DaGFwdGVyIn8KLEdldENhc2NhZGVUcmFqZWN0b3J5R2VuZXJhdG9yTWV0YWRhdGFSZXF1ZXN0EhIKCmNhc2NhZGVfaWQYASABKAkSIQoZZ2VuZXJhdG9yX21ldGFkYXRhX29mZnNldBgCIAEoDRIYChBpbmNsdWRlX21lc3NhZ2VzGAMgASgIIncKLUdldENhc2NhZGVUcmFqZWN0b3J5R2VuZXJhdG9yTWV0YWRhdGFSZXNwb25zZRJGChJnZW5lcmF0b3JfbWV0YWRhdGEYASADKAsyKi5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBHZW5lcmF0b3JNZXRhZGF0YSJkCixHZXRDYXNjYWRlVHJhamVjdG9yeUV4ZWN1dG9yTWV0YWRhdGFzUmVxdWVzdBISCgpjYXNjYWRlX2lkGAEgASgJEiAKGGV4ZWN1dG9yX21ldGFkYXRhX29mZnNldBgCIAEoDSJrCi1HZXRDYXNjYWRlVHJhamVjdG9yeUV4ZWN1dG9yTWV0YWRhdGFzUmVzcG9uc2USOgoRZXhlY3V0b3JfbWV0YWRhdGEYASADKAsyHy5leGEuY29ydGV4X3BiLkV4ZWN1dG9yTWV0YWRhdGEiQwogR2V0QWxsQ2FzY2FkZVRyYWplY3Rvcmllc1JlcXVlc3QSHwoXZXhjbHVkZV9zdWJ0cmFqZWN0b3JpZXMYASABKAgigQIKIUdldEFsbENhc2NhZGVUcmFqZWN0b3JpZXNSZXNwb25zZRJwChR0cmFqZWN0b3J5X3N1bW1hcmllcxgBIAMoCzJSLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0QWxsQ2FzY2FkZVRyYWplY3Rvcmllc1Jlc3BvbnNlLlRyYWplY3RvcnlTdW1tYXJpZXNFbnRyeRpqChhUcmFqZWN0b3J5U3VtbWFyaWVzRW50cnkSCwoDa2V5GAEgASgJEj0KBXZhbHVlGAIgASgLMi4uZXhhLmpldHNraV9jb3J0ZXhfcGIuQ2FzY2FkZVRyYWplY3RvcnlTdW1tYXJ5OgI4ASKBAQoeQ2FuY2VsQ2FzY2FkZUludm9jYXRpb25SZXF1ZXN0EhIKCmNhc2NhZGVfaWQYASABKAkSHQoVa2lsbF9iYWNrZ3JvdW5kX3Rhc2tzGAIgASgIEhoKDW5vdGlmeV9wYXJlbnQYAyABKAhIAIgBAUIQCg5fbm90aWZ5X3BhcmVudCIhCh9DYW5jZWxDYXNjYWRlSW52b2NhdGlvblJlc3BvbnNlIjYKG0ZvcmNlU3RvcENhc2NhZGVUcmVlUmVxdWVzdBIXCg9jb252ZXJzYXRpb25faWQYASABKAkiQAocRm9yY2VTdG9wQ2FzY2FkZVRyZWVSZXNwb25zZRIgChhzdG9wcGVkX2NvbnZlcnNhdGlvbl9pZHMYASADKAkiRQoZQ2FuY2VsQ2FzY2FkZVN0ZXBzUmVxdWVzdBISCgpjYXNjYWRlX2lkGAEgASgJEhQKDHN0ZXBfaW5kaWNlcxgCIAMoDSIcChpDYW5jZWxDYXNjYWRlU3RlcHNSZXNwb25zZSJZChxTZW5kU3RlcHNUb0JhY2tncm91bmRSZXF1ZXN0EhsKD2NvbnZlcnNhdGlvbl9pZBgBIAEoCUICGAESGAoMc3RlcF9pbmRpY2VzGAIgAygNQgIYAToCGAEiIwodU2VuZFN0ZXBzVG9CYWNrZ3JvdW5kUmVzcG9uc2U6AhgBIlAKGlNraXBCcm93c2VyU3ViYWdlbnRSZXF1ZXN0EhYKCmNhc2NhZGVfaWQYASABKAlCAhgBEhYKCnN0ZXBfaW5kZXgYAiABKAVCAhgBOgIYASIhChtTa2lwQnJvd3NlclN1YmFnZW50UmVzcG9uc2U6AhgBIoEBCgtFZGl0b3JTdGF0ZRI4Cg9hY3RpdmVfZG9jdW1lbnQYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuRG9jdW1lbnQSOAoPb3RoZXJfZG9jdW1lbnRzGAIgAygLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLkRvY3VtZW50ItoLCh1TZW5kVXNlckNhc2NhZGVNZXNzYWdlUmVxdWVzdBI1CghtZXRhZGF0YRgDIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESEgoKY2FzY2FkZV9pZBgBIAEoCRI1CgVpdGVtcxgCIAMoCzImLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5UZXh0T3JTY29wZUl0ZW0SNAoGaW1hZ2VzGAYgAygLMiAuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkltYWdlRGF0YUICGAESQQoRYXJ0aWZhY3RfY29tbWVudHMYCiADKAsyJi5leGEuY29kZWl1bV9jb21tb25fcGIuQXJ0aWZhY3RDb21tZW50EkIKEmZpbGVfZGlmZl9jb21tZW50cxgMIAMoCzImLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5GaWxlRGlmZkNvbW1lbnQSOQoNZmlsZV9jb21tZW50cxgNIAMoCzIiLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5GaWxlQ29tbWVudBIrCgVtZWRpYRgOIAMoCzIcLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZWRpYRI0Cg5jYXNjYWRlX2NvbmZpZxgFIAEoCzIcLmV4YS5jb3J0ZXhfcGIuQ2FzY2FkZUNvbmZpZxI5ChFjdXN0b21fYWdlbnRfc3BlYxgTIAEoCzIeLmV4YS5jb3J0ZXhfcGIuQ3VzdG9tQWdlbnRTcGVjEh8KDmFjdGl2ZV9wcm9maWxlGBcgASgJQgIYAUgAiAEBEjcKDXVzZXJfaWRlbnRpdHkYGCABKAsyGy5leGEuY29ydGV4X3BiLlVzZXJJZGVudGl0eUgBiAEBEkYKEWV4cGVyaW1lbnRfY29uZmlnGAQgASgLMicuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkV4cGVyaW1lbnRDb25maWdCAhgBEhAKCGJsb2NraW5nGAggASgIEiwKEGFkZGl0aW9uYWxfc3RlcHMYCSADKAsyEi5nZW1pbmlfY29kZXIuU3RlcBJRCgtjbGllbnRfdHlwZRgLIAEoDjI8LmV4YS5jaGF0X2NsaWVudF9zZXJ2ZXJfcGIuQ2hhdENsaWVudFJlcXVlc3RTdHJlYW1DbGllbnRUeXBlEhcKD3Byb3BhZ2F0ZV9lcnJvchgQIAEoCBJCChBwbGFubmVyX3Jlc3BvbnNlGBEgASgLMiguZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwUGxhbm5lclJlc3BvbnNlEiAKGGNvbnRpbnVlX2FmdGVyX2luamVjdGlvbhgUIAEoCBJCCg5tZXNzYWdlX29yaWdpbhgSIAEoDjIqLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQWdlbnRNZXNzYWdlT3JpZ2luEgwKBHRhZ3MYFSADKAkSQQoRZGVsaXZlcnlfc3RyYXRlZ3kYFiABKA4yJi5leGEuY29ydGV4X3BiLk1lc3NhZ2VEZWxpdmVyeVN0cmF0ZWd5Ej4KDGVkaXRvcl9zdGF0ZRgZIAEoCzIjLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRWRpdG9yU3RhdGVIAogBARI6ChFjdXN0b21fZXh0ZW5zaW9ucxgbIAEoCzIfLmV4YS5jb3J0ZXhfcGIuQ3VzdG9tRXh0ZW5zaW9ucxJLChZyZW1vdGVfY29udHJvbF9kZXRhaWxzGBogASgLMisuZXhhLmNvZGVpdW1fY29tbW9uX3BiLlJlbW90ZUNvbnRyb2xEZXRhaWxzEh0KEHNlbmRlcl93aW5kb3dfaWQYHCABKAlIA4gBARIZChFjbGllbnRfbWVzc2FnZV9pZBgdIAEoCUIRCg9fYWN0aXZlX3Byb2ZpbGVCEAoOX3VzZXJfaWRlbnRpdHlCDwoNX2VkaXRvcl9zdGF0ZUITChFfc2VuZGVyX3dpbmRvd19pZEoECAcQCEoECA8QECImCh5TZW5kVXNlckNhc2NhZGVNZXNzYWdlUmVzcG9uc2VKBAgBEAIisgEKIkRldGVjdEJhdHRsZU1vZGVBdXRvVHJpZ2dlclJlcXVlc3QSEgoKY2FzY2FkZV9pZBgBIAEoCRIrCgVtb2RlbBgCIAEoDjIcLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Nb2RlbBJLCgx1c2VyX21lc3NhZ2UYAyABKAsyNS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNlbmRVc2VyQ2FzY2FkZU1lc3NhZ2VSZXF1ZXN0ImgKI0RldGVjdEJhdHRsZU1vZGVBdXRvVHJpZ2dlclJlc3BvbnNlEhcKD3RhcmdldF9iYXR0bGVfbhgCIAEoBRITCgt0cmlnZ2VyX3RhZxgDIAEoCRITCgtiYW5uZXJfdGV4dBgEIAEoCSKSBAoWU3RhcnRCYXR0bGVNb2RlUmVxdWVzdBJHCghyZXF1ZXN0cxgLIAMoCzI1LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2VuZFVzZXJDYXNjYWRlTWVzc2FnZVJlcXVlc3QSEQoJbnVtX2ZvcmtzGAIgASgFEiwKBm1vZGVscxgDIAMoDjIcLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Nb2RlbBIfChJmb3JrX2F0X3N0ZXBfaW5kZXgYBCABKAVIAIgBARIWCg5hdXRvX3RyaWdnZXJlZBgFIAEoCBI1Cg1hZ2VudF9zY3JpcHRzGAYgAygLMh4uZXhhLmNvcnRleF9wYi5BZ2VudFNjcmlwdEl0ZW0SEwoLYWdlbnRfcGF0aHMYCSADKAkSIQoZY2hpbGRyZW5fY29udmVyc2F0aW9uX2lkcxgHIAMoCRITCgt0cmlnZ2VyX3RhZxgIIAEoCRI0Cg5jbG9uZV9zdHJhdGVneRgKIAEoCzIcLmV4YS5jb3J0ZXhfcGIuQ2xvbmVTdHJhdGVneRIYChBjb250cmliX3ZhcmlhbnRzGAwgAygJEkoKB3JlcXVlc3QYASABKAsyNS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNlbmRVc2VyQ2FzY2FkZU1lc3NhZ2VSZXF1ZXN0QgIYAUIVChNfZm9ya19hdF9zdGVwX2luZGV4IlYKF1N0YXJ0QmF0dGxlTW9kZVJlc3BvbnNlEiEKGWNoaWxkcmVuX2NvbnZlcnNhdGlvbl9pZHMYASADKAkSGAoQc3RhcnRfc3RlcF9pbmRleBgCIAEoBSIbChlHZXRDb250cmliVmFyaWFudHNSZXF1ZXN0Ii4KGkdldENvbnRyaWJWYXJpYW50c1Jlc3BvbnNlEhAKCHZhcmlhbnRzGAEgAygJIuEBChRFbmRCYXR0bGVNb2RlUmVxdWVzdBIeChZ3aW5uZXJfY29udmVyc2F0aW9uX2lkGAEgASgJEj0KDm1lcmdlX3N0cmF0ZWd5GAIgASgOMiUuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5NZXJnZVN0cmF0ZWd5Ei4KCGVuZF90eXBlGAMgASgOMhwuZXhhLmNvcnRleF9wYi5CYXR0bGVFbmRUeXBlEh4KFnNvdXJjZV9jb252ZXJzYXRpb25faWQYBCABKAkSGgoSZm9yY2Vfc3RvcF9ydW5uaW5nGAUgASgIIm8KEkVuZEJhdHRsZU1vZGVFcnJvchJCCgplcnJvcl90eXBlGAEgASgOMi4uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5FbmRCYXR0bGVNb2RlRXJyb3JUeXBlEhUKDWVycm9yX21lc3NhZ2UYAiABKAkipQEKFUVuZEJhdHRsZU1vZGVSZXNwb25zZRIcChRtYWluX2NvbnZlcnNhdGlvbl9pZBgBIAEoCRI5CgVlcnJvchgCIAEoCzIqLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRW5kQmF0dGxlTW9kZUVycm9yEjMKDXdpbm5pbmdfbW9kZWwYAyABKA4yHC5leGEuY29kZWl1bV9jb21tb25fcGIuTW9kZWwiYwodRWxpbWluYXRlQmF0dGxlTW9kZUFybVJlcXVlc3QSHgoWc291cmNlX2NvbnZlcnNhdGlvbl9pZBgBIAEoCRIiChplbGltaW5hdGVkX2NvbnZlcnNhdGlvbl9pZBgCIAEoCSJZCh5FbGltaW5hdGVCYXR0bGVNb2RlQXJtUmVzcG9uc2USNwoQYmF0dGxlX21vZGVfaW5mbxgBIAEoCzIdLmV4YS5jb3J0ZXhfcGIuQmF0dGxlTW9kZUluZm8iNgobU2lnbmFsRXhlY3V0YWJsZUlkbGVSZXF1ZXN0EhcKD2NvbnZlcnNhdGlvbl9pZBgBIAEoCSIeChxTaWduYWxFeGVjdXRhYmxlSWRsZVJlc3BvbnNlIrABCiNXYWl0Rm9yQ29udmVyc2F0aW9uRnVsbHlJZGxlUmVxdWVzdBIXCg9jb252ZXJzYXRpb25faWQYASABKAkSIgoaaW5hY3Rpdml0eV90aW1lb3V0X3NlY29uZHMYAiABKAUSKgoec3RhYmlsaXphdGlvbl9kdXJhdGlvbl9zZWNvbmRzGAMgASgFQgIYARIgChhyZXR1cm5fb25fZXhlY3V0b3JfZXJyb3IYBCABKAgiOQokV2FpdEZvckNvbnZlcnNhdGlvbkZ1bGx5SWRsZVJlc3BvbnNlEhEKCXRpbWVkX291dBgBIAEoCCKfAQocU2VuZEFsbFF1ZXVlZE1lc3NhZ2VzUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESEgoKY2FzY2FkZV9pZBgCIAEoCRI0Cg5jYXNjYWRlX2NvbmZpZxgDIAEoCzIcLmV4YS5jb3J0ZXhfcGIuQ2FzY2FkZUNvbmZpZyIfCh1TZW5kQWxsUXVldWVkTWVzc2FnZXNSZXNwb25zZSJKCiBEZWxldGVRdWV1ZWRVc2VySW5wdXRTdGVwUmVxdWVzdBISCgpjYXNjYWRlX2lkGAEgASgJEhIKCnN0ZXBfaW5kZXgYAiABKAUiIwohRGVsZXRlUXVldWVkVXNlcklucHV0U3RlcFJlc3BvbnNlIkkKGlNhdmVNZWRpYUFzQXJ0aWZhY3RSZXF1ZXN0EisKBW1lZGlhGAEgASgLMhwuZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1lZGlhIioKG1NhdmVNZWRpYUFzQXJ0aWZhY3RSZXNwb25zZRILCgN1cmkYASABKAkiKQoaRGVsZXRlTWVkaWFBcnRpZmFjdFJlcXVlc3QSCwoDdXJpGAEgASgJIkUKG0RlbGV0ZU1lZGlhQXJ0aWZhY3RSZXNwb25zZRIPCgdzdWNjZXNzGAEgASgIEhUKDWVycm9yX21lc3NhZ2UYAiABKAkisgIKGlJldmVydFRvQ2FzY2FkZVN0ZXBSZXF1ZXN0EjUKCG1ldGFkYXRhGAMgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARISCgpjYXNjYWRlX2lkGAEgASgJEhIKCnN0ZXBfaW5kZXgYAiABKAUSRgoRZXhwZXJpbWVudF9jb25maWcYBCABKAsyJy5leGEuY29kZWl1bV9jb21tb25fcGIuRXhwZXJpbWVudENvbmZpZ0ICGAESNQoPb3ZlcnJpZGVfY29uZmlnGAUgASgLMhwuZXhhLmNvcnRleF9wYi5DYXNjYWRlQ29uZmlnEhkKEWNvbnZlcnNhdGlvbl9vbmx5GAYgASgIEhsKE3N1cHByZXNzX2Vycm9yX3N0ZXAYByABKAgiTgobUmV2ZXJ0VG9DYXNjYWRlU3RlcFJlc3BvbnNlEi8KCG1ldGFkYXRhGAEgASgLMh0uZXhhLmNvcnRleF9wYi5SZXZlcnRNZXRhZGF0YSKbAQoVQ29kZUVkaXRSZXZlcnRQcmV2aWV3EhAKCGZpbGVfdXJpGAEgASgJEi0KBGRpZmYYAiABKAsyHy5leGEuZGlmZl9hY3Rpb25fcGIuVW5pZmllZERpZmYSQQoLYWN0aW9uX3R5cGUYAyABKA4yLC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNvZGVSZXZlcnRBY3Rpb25UeXBlIq8BChdHZXRSZXZlcnRQcmV2aWV3UmVxdWVzdBISCgpjYXNjYWRlX2lkGAEgASgJEhIKCnN0ZXBfaW5kZXgYAiABKAUSNQoIbWV0YWRhdGEYAyABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEjUKD292ZXJyaWRlX2NvbmZpZxgEIAEoCzIcLmV4YS5jb3J0ZXhfcGIuQ2FzY2FkZUNvbmZpZyJlChhHZXRSZXZlcnRQcmV2aWV3UmVzcG9uc2USSQoSY29kZV9lZGl0X3ByZXZpZXdzGAEgAygLMi0uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Db2RlRWRpdFJldmVydFByZXZpZXciegodUmVjb3JkVXNlclN0ZXBTbmFwc2hvdFJlcXVlc3QSEgoKY2FzY2FkZV9pZBgBIAEoCRISCgpzdGVwX2luZGV4GAIgASgFEjEKCHNuYXBzaG90GAMgASgLMh8uZXhhLmNvcnRleF9wYi5Vc2VyU3RlcFNuYXBzaG90IiAKHlJlY29yZFVzZXJTdGVwU25hcHNob3RSZXNwb25zZSJ1CiNIYW5kbGVDYXNjYWRlVXNlckludGVyYWN0aW9uUmVxdWVzdBISCgpjYXNjYWRlX2lkGAEgASgJEjoKC2ludGVyYWN0aW9uGAIgASgLMiUuZXhhLmNvcnRleF9wYi5DYXNjYWRlVXNlckludGVyYWN0aW9uIiYKJEhhbmRsZUNhc2NhZGVVc2VySW50ZXJhY3Rpb25SZXNwb25zZSLvAQohQWNrbm93bGVkZ2VDYXNjYWRlQ29kZUVkaXRSZXF1ZXN0EjUKCG1ldGFkYXRhGAQgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARISCgpjYXNjYWRlX2lkGAEgASgJEhQKDGFic29sdXRlX3VyaRgCIAMoCRIQCghjb250ZW50cxgFIAMoCRIOCgZhY2NlcHQYAyABKAhKBAgGEAdKBAgHEAhKBAgIEAlSFWFja25vd2xlZGdlbWVudF9zY29wZVIQd3JpdHRlbl9mZWVkYmFja1IMc3RlcF9pbmRpY2VzIiQKIkFja25vd2xlZGdlQ2FzY2FkZUNvZGVFZGl0UmVzcG9uc2UiiQEKHkNvZGVBY2tub3dsZWRnZW1lbnRSZXF1ZXN0SW5mbxIQCgh1cmlfcGF0aBgBIAEoCRIUCgxzdGVwX2luZGljZXMYAiADKA0SHgoWcHJlX2NvZGVfYWN0aW9uc19zdGF0ZRgDIAEoCRIfChdwb3N0X2NvZGVfYWN0aW9uc19zdGF0ZRgEIAEoCSK1AgogQWNrbm93bGVkZ2VDb2RlQWN0aW9uU3RlcFJlcXVlc3QSEgoKY2FzY2FkZV9pZBgBIAEoCRIOCgZhY2NlcHQYAyABKAgSGAoQd3JpdHRlbl9mZWVkYmFjaxgEIAEoCRJGChVhY2tub3dsZWRnZW1lbnRfc2NvcGUYBSABKA4yJy5leGEuY29ydGV4X3BiLkNvZGVBY2tub3dsZWRnZW1lbnRTY29wZRJiCiJjb2RlX2Fja25vd2xlZGdlbWVudF9yZXF1ZXN0X2luZm9zGAcgAygLMjYuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Db2RlQWNrbm93bGVkZ2VtZW50UmVxdWVzdEluZm9KBAgCEANKBAgGEAdSDHN0ZXBfaW5kaWNlc1INYWJzb2x1dGVfdXJpcyIjCiFBY2tub3dsZWRnZUNvZGVBY3Rpb25TdGVwUmVzcG9uc2UiNAoeR2V0Q29kZVZhbGlkYXRpb25TdGF0ZXNSZXF1ZXN0EhIKCmNhc2NhZGVfaWQYASABKAkiWgofR2V0Q29kZVZhbGlkYXRpb25TdGF0ZXNSZXNwb25zZRI3CgZzdGF0ZXMYASADKAsyJy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlZhbGlkYXRpb25TdGF0ZSJ7Cg9WYWxpZGF0aW9uU3RhdGUSCwoDdXJpGAEgASgJEh8KF2xhc3RfYWNrbm93bGVkZ2VkX3N0YXRlGAIgASgJEhUKDWN1cnJlbnRfc3RhdGUYAyABKAkSIwobbGFzdF9zdGF0ZV9maWxlX25vbmV4aXN0ZW50GAQgASgIIjQKHkRlbGV0ZUNhc2NhZGVUcmFqZWN0b3J5UmVxdWVzdBISCgpjYXNjYWRlX2lkGAEgASgJIiEKH0RlbGV0ZUNhc2NhZGVUcmFqZWN0b3J5UmVzcG9uc2UiOAoeUmVzb2x2ZU91dHN0YW5kaW5nU3RlcHNSZXF1ZXN0EhIKCmNhc2NhZGVfaWQYASABKAk6AhgBIiUKH1Jlc29sdmVPdXRzdGFuZGluZ1N0ZXBzUmVzcG9uc2U6AhgBIiQKIlN0cmVhbVRlcm1pbmFsU2hlbGxDb21tYW5kUmVzcG9uc2UiUQoYR2V0V2ViRG9jc09wdGlvbnNSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYASJSChlHZXRXZWJEb2NzT3B0aW9uc1Jlc3BvbnNlEjUKB29wdGlvbnMYASADKAsyJC5leGEuY29kZWl1bV9jb21tb25fcGIuV2ViRG9jc09wdGlvbiJhChtVcGRhdGVEZXZFeHBlcmltZW50c1JlcXVlc3QSQgoRZXhwZXJpbWVudF9jb25maWcYASABKAsyJy5leGEuY29kZWl1bV9jb21tb25fcGIuRXhwZXJpbWVudENvbmZpZyIeChxVcGRhdGVEZXZFeHBlcmltZW50c1Jlc3BvbnNlIl8KGVNldEJhc2VFeHBlcmltZW50c1JlcXVlc3QSQgoRZXhwZXJpbWVudF9jb25maWcYASABKAsyJy5leGEuY29kZWl1bV9jb21tb25fcGIuRXhwZXJpbWVudENvbmZpZyIcChpTZXRCYXNlRXhwZXJpbWVudHNSZXNwb25zZSKqAQodU2V0TWVuZGVsRmxhZ092ZXJyaWRlc1JlcXVlc3QSVwoJb3ZlcnJpZGVzGAEgAygLMkQuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TZXRNZW5kZWxGbGFnT3ZlcnJpZGVzUmVxdWVzdC5PdmVycmlkZXNFbnRyeRowCg5PdmVycmlkZXNFbnRyeRILCgNrZXkYASABKAkSDQoFdmFsdWUYAiABKAg6AjgBIiAKHlNldE1lbmRlbEZsYWdPdmVycmlkZXNSZXNwb25zZSIiCiBHZXRDYXNjYWRlTW9kZWxDb25maWdEYXRhUmVxdWVzdCIbChlHZXRDYXNjYWRlTWVtb3JpZXNSZXF1ZXN0IksKGkdldENhc2NhZGVNZW1vcmllc1Jlc3BvbnNlEi0KCG1lbW9yaWVzGAEgAygLMhsuZXhhLmNvcnRleF9wYi5Db3J0ZXhNZW1vcnkiUAoXR2V0TW9kZWxTdGF0dXNlc1JlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBIl4KGEdldE1vZGVsU3RhdHVzZXNSZXNwb25zZRJCChJtb2RlbF9zdGF0dXNfaW5mb3MYASADKAsyJi5leGEuY29kZWl1bV9jb21tb25fcGIuTW9kZWxTdGF0dXNJbmZvIi8KGkRlbGV0ZUNhc2NhZGVNZW1vcnlSZXF1ZXN0EhEKCW1lbW9yeV9pZBgBIAEoCSIdChtEZWxldGVDYXNjYWRlTWVtb3J5UmVzcG9uc2UiXQoaVXBkYXRlQ2FzY2FkZU1lbW9yeVJlcXVlc3QSEQoJbWVtb3J5X2lkGAEgASgJEg0KBXRpdGxlGAIgASgJEg8KB2NvbnRlbnQYAyABKAkSDAoEdGFncxgEIAMoCSIdChtVcGRhdGVDYXNjYWRlTWVtb3J5UmVzcG9uc2UiGAoWR2V0VXNlck1lbW9yaWVzUmVxdWVzdCJIChdHZXRVc2VyTWVtb3JpZXNSZXNwb25zZRItCghtZW1vcmllcxgBIAMoCzIbLmV4YS5jb3J0ZXhfcGIuQ29ydGV4TWVtb3J5IlMKGkdldENvbnZlcnNhdGlvblRhZ3NSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYASLpAQobR2V0Q29udmVyc2F0aW9uVGFnc1Jlc3BvbnNlEmQKEWNvbnZlcnNhdGlvbl90YWdzGAEgAygLMkkuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRDb252ZXJzYXRpb25UYWdzUmVzcG9uc2UuQ29udmVyc2F0aW9uVGFnc0VudHJ5GmQKFUNvbnZlcnNhdGlvblRhZ3NFbnRyeRILCgNrZXkYASABKAkSOgoFdmFsdWUYAiABKAsyKy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNvbnZlcnNhdGlvblRhZ0xpc3Q6AjgBIiMKE0NvbnZlcnNhdGlvblRhZ0xpc3QSDAoEdGFncxgBIAMoCSJ4Ch1VcGRhdGVDb252ZXJzYXRpb25UYWdzUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESEgoKY2FzY2FkZV9pZBgCIAEoCRIMCgR0YWdzGAMgAygJIiAKHlVwZGF0ZUNvbnZlcnNhdGlvblRhZ3NSZXNwb25zZSKyAQokVXBkYXRlQ29udmVyc2F0aW9uQW5ub3RhdGlvbnNSZXF1ZXN0EhYKCmNhc2NhZGVfaWQYASABKAlCAhgBEkIKC2Fubm90YXRpb25zGAIgASgLMi0uZXhhLmpldHNraV9jb3J0ZXhfcGIuQ29udmVyc2F0aW9uQW5ub3RhdGlvbnMSGQoRbWVyZ2VfYW5ub3RhdGlvbnMYAyABKAgSEwoLY2FzY2FkZV9pZHMYBCADKAkiJwolVXBkYXRlQ29udmVyc2F0aW9uQW5ub3RhdGlvbnNSZXNwb25zZSJVChhSZWZyZXNoTWNwU2VydmVyc1JlcXVlc3QSDwoHc2hhbGxvdxgBIAEoCBIYCgtzZXJ2ZXJfbmFtZRgCIAEoCUgAiAEBQg4KDF9zZXJ2ZXJfbmFtZSIbChlSZWZyZXNoTWNwU2VydmVyc1Jlc3BvbnNlIj4KFlRvZ2dsZU1jcFNlcnZlclJlcXVlc3QSEwoLc2VydmVyX25hbWUYASABKAkSDwoHZW5hYmxlZBgCIAEoCCIZChdUb2dnbGVNY3BTZXJ2ZXJSZXNwb25zZSIbChlHZXRNY3BTZXJ2ZXJTdGF0ZXNSZXF1ZXN0Il8KGkdldE1jcFNlcnZlclN0YXRlc1Jlc3BvbnNlEi0KBnN0YXRlcxgBIAMoCzIdLmV4YS5jb3J0ZXhfcGIuTWNwU2VydmVyU3RhdGUSEgoKaXNfbG9hZGluZxgCIAEoCCIjCiFTdWJzY3JpYmVUb01jcFNlcnZlclN0YXRlc1JlcXVlc3QiZwoiU3Vic2NyaWJlVG9NY3BTZXJ2ZXJTdGF0ZXNSZXNwb25zZRItCgZzdGF0ZXMYASADKAsyHS5leGEuY29ydGV4X3BiLk1jcFNlcnZlclN0YXRlEhIKCmlzX2xvYWRpbmcYAiABKAgiSgoXQ29tcGxldGVNY3BPQXV0aFJlcXVlc3QSEwoLc2VydmVyX25hbWUYASABKAkSGgoSYXV0aG9yaXphdGlvbl9jb2RlGAIgASgJIhoKGENvbXBsZXRlTWNwT0F1dGhSZXNwb25zZSJBChlEaXNjb25uZWN0TWNwT0F1dGhSZXF1ZXN0EhMKC3NlcnZlcl9uYW1lGAEgASgJEg8KB2FjY291bnQYAiABKAkiHAoaRGlzY29ubmVjdE1jcE9BdXRoUmVzcG9uc2UibQoaU3RhcnRNY3BPQXV0aFNpZ25JblJlcXVlc3QSEwoLc2VydmVyX25hbWUYASABKAkSOgoEbW9kZRgCIAEoDjIsLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUGx1Z2luQXV0aFNpZ25Jbk1vZGUiawobU3RhcnRNY3BPQXV0aFNpZ25JblJlc3BvbnNlEhAKCGF1dGhfdXJsGAEgASgJEjoKBG1vZGUYAiABKA4yLC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlBsdWdpbkF1dGhTaWduSW5Nb2RlIpoBChZHZXRBbGxXb3JrZmxvd3NSZXF1ZXN0EhYKDndvcmtzcGFjZV91cmlzGAEgAygJEh8KDmFjdGl2ZV9wcm9maWxlGAIgASgJQgIYAUgAiAEBEiAKD2VuYWJsZV9wZXJzb25hbBgDIAEoCEICGAFIAYgBAUIRCg9fYWN0aXZlX3Byb2ZpbGVCEgoQX2VuYWJsZV9wZXJzb25hbCJPChdHZXRBbGxXb3JrZmxvd3NSZXNwb25zZRIuCgl3b3JrZmxvd3MYAiADKAsyGy5leGEuY29ydGV4X3BiLldvcmtmbG93U3BlY0oECAEQAiIhCh9HZXRBbGxDdXN0b21BZ2VudENvbmZpZ3NSZXF1ZXN0IrEBCiBHZXRBbGxDdXN0b21BZ2VudENvbmZpZ3NSZXNwb25zZRJbCgpjb25maWdfbWFwGAEgAygLMkcuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRBbGxDdXN0b21BZ2VudENvbmZpZ3NSZXNwb25zZS5Db25maWdNYXBFbnRyeRowCg5Db25maWdNYXBFbnRyeRILCgNrZXkYASABKAkSDQoFdmFsdWUYAiABKAk6AjgBIo0BCiVDb3B5QnVpbHRpbldvcmtmbG93VG9Xb3Jrc3BhY2VSZXF1ZXN0Ei0KCHdvcmtmbG93GAEgASgLMhsuZXhhLmNvcnRleF9wYi5Xb3JrZmxvd1NwZWMSNQoIbWV0YWRhdGEYAiABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBIlcKJkNvcHlCdWlsdGluV29ya2Zsb3dUb1dvcmtzcGFjZVJlc3BvbnNlEi0KCHdvcmtmbG93GAEgASgLMhsuZXhhLmNvcnRleF9wYi5Xb3JrZmxvd1NwZWMilgEKEkdldEFsbFJ1bGVzUmVxdWVzdBIWCg53b3Jrc3BhY2VfdXJpcxgBIAMoCRIfCg5hY3RpdmVfcHJvZmlsZRgCIAEoCUICGAFIAIgBARIgCg9lbmFibGVfcGVyc29uYWwYAyABKAhCAhgBSAGIAQFCEQoPX2FjdGl2ZV9wcm9maWxlQhIKEF9lbmFibGVfcGVyc29uYWwiSgoTR2V0QWxsUnVsZXNSZXNwb25zZRItCghtZW1vcmllcxgCIAMoCzIbLmV4YS5jb3J0ZXhfcGIuQ29ydGV4TWVtb3J5SgQIARACIjcKHUdldEN1c3RvbWl6YXRpb25TdGF0ZXNSZXF1ZXN0EhYKDndvcmtzcGFjZV91cmlzGAEgAygJImkKHkdldEN1c3RvbWl6YXRpb25TdGF0ZXNSZXNwb25zZRJHCgZzdGF0ZXMYASADKAsyNy5leGEuY29ydGV4X3BiLkxvYWRlZEN1c3RvbWl6YXRpb25zLkxvYWRlZEN1c3RvbWl6YXRpb24i7gEKE0dldEFsbFNraWxsc1JlcXVlc3QSFgoOd29ya3NwYWNlX3VyaXMYASADKAkSHwoOYWN0aXZlX3Byb2ZpbGUYAiABKAlCAhgBSACIAQESIAoPZW5hYmxlX3BlcnNvbmFsGAMgASgIQgIYAUgBiAEBEh0KEGluY2x1ZGVfc2hhZG93ZWQYBCABKAhIAogBARIhChlnbG9iYWxfY3VzdG9taXphdGlvbl9kaXJzGAUgAygJQhEKD19hY3RpdmVfcHJvZmlsZUISChBfZW5hYmxlX3BlcnNvbmFsQhMKEV9pbmNsdWRlX3NoYWRvd2VkIkMKFEdldEFsbFNraWxsc1Jlc3BvbnNlEisKBnNraWxscxgBIAMoCzIbLmV4YS5jb3J0ZXhfcGIuV29ya2Zsb3dTcGVjIjQKHkdldFNraWxsTWFya2V0cGxhY2VMaW5rUmVxdWVzdBISCgpza2lsbF9wYXRoGAEgASgJIjoKH0dldFNraWxsTWFya2V0cGxhY2VMaW5rUmVzcG9uc2USFwoPbWFya2V0cGxhY2VfdXJsGAEgASgJIk4KG1NjYW5Ta2lsbHNDb25maWdGaWxlUmVxdWVzdBIYChBjb25maWdfZmlsZV9wYXRoGAEgASgJEhUKDXdvcmtzcGFjZV91cmkYAiABKAkiSwocU2NhblNraWxsc0NvbmZpZ0ZpbGVSZXNwb25zZRIrCgZza2lsbHMYASADKAsyGy5leGEuY29ydGV4X3BiLldvcmtmbG93U3BlYyJhChdMaXN0TWNwUmVzb3VyY2VzUmVxdWVzdBIYCgtzZXJ2ZXJfbmFtZRgBIAEoCUgAiAEBEhIKBXF1ZXJ5GAIgASgJSAGIAQFCDgoMX3NlcnZlcl9uYW1lQggKBl9xdWVyeSJVChhMaXN0TWNwUmVzb3VyY2VzUmVzcG9uc2USOQoJcmVzb3VyY2VzGAEgAygLMiYuZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1jcFJlc291cmNlSXRlbSIXChVMaXN0TWNwUHJvbXB0c1JlcXVlc3QiRwoWTGlzdE1jcFByb21wdHNSZXNwb25zZRItCgdwcm9tcHRzGAEgAygLMhwuZXhhLmNvcnRleF9wYi5NY3BQcm9tcHRTcGVjIrkBChNHZXRNY3BQcm9tcHRSZXF1ZXN0EhMKC3NlcnZlcl9uYW1lGAEgASgJEgwKBG5hbWUYAiABKAkSTQoJYXJndW1lbnRzGAMgAygLMjouZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRNY3BQcm9tcHRSZXF1ZXN0LkFyZ3VtZW50c0VudHJ5GjAKDkFyZ3VtZW50c0VudHJ5EgsKA2tleRgBIAEoCRINCgV2YWx1ZRgCIAEoCToCOAEiZgoUR2V0TWNwUHJvbXB0UmVzcG9uc2USEwoLZGVzY3JpcHRpb24YASABKAkSOQoIbWVzc2FnZXMYAiADKAsyJy5leGEuY29kZWl1bV9jb21tb25fcGIuTWNwUHJvbXB0TWVzc2FnZSI8ChhHZXRNY3BBcHBSZXNvdXJjZVJlcXVlc3QSEwoLc2VydmVyX25hbWUYASABKAkSCwoDdXJpGAIgASgJIk8KGUdldE1jcEFwcFJlc291cmNlUmVzcG9uc2USDAoEaHRtbBgBIAEoCRIRCgltaW1lX3R5cGUYAiABKAkSEQoJbWV0YV9qc29uGAMgASgJImkKE0xhdW5jaE1jcEFwcFJlcXVlc3QSEwoLc2VydmVyX25hbWUYASABKAkSEQoJdG9vbF9uYW1lGAIgASgJEhYKDmFyZ3VtZW50c19qc29uGAMgASgJEhIKCmNhc2NhZGVfaWQYBCABKAkiNQoUTGF1bmNoTWNwQXBwUmVzcG9uc2USHQoVY2FsbF90b29sX3Jlc3VsdF9qc29uGAEgASgJIoUBChVDYWxsTWNwQXBwVG9vbFJlcXVlc3QSEwoLc2VydmVyX25hbWUYASABKAkSEQoJdG9vbF9uYW1lGAIgASgJEhYKDmFyZ3VtZW50c19qc29uGAMgASgJEhIKCmNhc2NhZGVfaWQYBCABKAkSGAoQYXBwX3Jlc291cmNlX3VyaRgFIAEoCSI3ChZDYWxsTWNwQXBwVG9vbFJlc3BvbnNlEh0KFWNhbGxfdG9vbF9yZXN1bHRfanNvbhgBIAEoCSI/CilVcGRhdGVFbnRlcnByaXNlRXhwZXJpbWVudHNGcm9tVXJsUmVxdWVzdBISCgpwb3J0YWxfdXJsGAEgASgJIpgBCipVcGRhdGVFbnRlcnByaXNlRXhwZXJpbWVudHNGcm9tVXJsUmVzcG9uc2USDwoHc3VjY2VzcxgBIAEoCBIVCg1lcnJvcl9tZXNzYWdlGAIgASgJEkIKEWV4cGVyaW1lbnRfY29uZmlnGAMgASgLMicuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkV4cGVyaW1lbnRDb25maWciLgoXSW1wb3J0RnJvbUN1cnNvclJlcXVlc3QSEwoLc291cmNlX3BhdGgYASABKAkiYAoYSW1wb3J0RnJvbUN1cnNvclJlc3BvbnNlEhQKDGNvcGllZF9maWxlcxgBIAMoCRIXCg9kdXBsaWNhdGVfZmlsZXMYAiADKAkSFQoNcHJvYmxlbV9maWxlcxgDIAMoCSKMAQoeQ3JlYXRlQ3VzdG9taXphdGlvbkZpbGVSZXF1ZXN0EkAKCWZpbGVfdHlwZRgBIAEoDjItLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQ3VzdG9taXphdGlvbkZpbGVUeXBlEhEKCWZpbGVfbmFtZRgCIAEoCRIVCg13b3Jrc3BhY2VfdXJpGAMgASgJIjQKH0NyZWF0ZUN1c3RvbWl6YXRpb25GaWxlUmVzcG9uc2USEQoJZmlsZV9wYXRoGAEgASgJIkQKHFNlbmRBY3Rpb25Ub0NoYXRQYW5lbFJlcXVlc3QSEwoLYWN0aW9uX3R5cGUYASABKAkSDwoHcGF5bG9hZBgCIAMoDCIfCh1TZW5kQWN0aW9uVG9DaGF0UGFuZWxSZXNwb25zZSKHAQoVUmVjb3JkVXNlckdyZXBSZXF1ZXN0Eg0KBXF1ZXJ5GAEgASgJEjAKB3Jlc3VsdHMYAiADKAsyHy5leGEuY29ydGV4X3BiLkdyZXBTZWFyY2hSZXN1bHQSLQoJdGltZXN0YW1wGAMgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcCIYChZSZWNvcmRVc2VyR3JlcFJlc3BvbnNlItQBChVHZXRVbmxlYXNoRGF0YVJlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBElEKCnByb3BlcnRpZXMYAiADKAsyPS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFVubGVhc2hEYXRhUmVxdWVzdC5Qcm9wZXJ0aWVzRW50cnkaMQoPUHJvcGVydGllc0VudHJ5EgsKA2tleRgBIAEoCRINCgV2YWx1ZRgCIAEoCToCOAEilAEKFkdldFVubGVhc2hEYXRhUmVzcG9uc2USNgoHY29udGV4dBgBIAEoCzIlLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5VbmxlYXNoQ29udGV4dBJCChFleHBlcmltZW50X2NvbmZpZxgCIAEoCzInLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5FeHBlcmltZW50Q29uZmlnIhcKFUdldE1lbmRlbEZsYWdzUmVxdWVzdCKSAQoWR2V0TWVuZGVsRmxhZ3NSZXNwb25zZRJCChFleHBlcmltZW50X2NvbmZpZxgBIAEoCzInLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5FeHBlcmltZW50Q29uZmlnEh4KEXdlYnJ0Y19tZXNoX3JlYWR5GAIgASgISACIAQFCFAoSX3dlYnJ0Y19tZXNoX3JlYWR5IhwKGlNob3VsZEVuYWJsZVVubGVhc2hSZXF1ZXN0IjQKG1Nob3VsZEVuYWJsZVVubGVhc2hSZXNwb25zZRIVCg1zaG91bGRfZW5hYmxlGAEgASgIIoMBChxHZXRQYXRjaEFuZENvZGVDaGFuZ2VSZXF1ZXN0Eg4KBmludGVudBgBIAEoCRJAChRiYXNlX3N0YXRlX3JlcG9faW5mbxgCIAEoCzIiLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5HaXRSZXBvSW5mbxIRCglyZXBvX3BhdGgYAyABKAkiigEKHUdldFBhdGNoQW5kQ29kZUNoYW5nZVJlc3BvbnNlEhQKDHBhdGNoX3N0cmluZxgBIAEoCRJTChhjb2RlX2NoYW5nZV93aXRoX2NvbnRleHQYAiABKAsyMS5leGEuY29kZV9lZGl0LmNvZGVfZWRpdF9wYi5Db2RlQ2hhbmdlV2l0aENvbnRleHQibwoiQ29udmVydFRyYWplY3RvcnlUb01hcmtkb3duUmVxdWVzdBIwCgp0cmFqZWN0b3J5GAEgASgLMhguZ2VtaW5pX2NvZGVyLlRyYWplY3RvcnlCAhgBEhcKD2NvbnZlcnNhdGlvbl9pZBgCIAEoCSI3CiNDb252ZXJ0VHJhamVjdG9yeVRvTWFya2Rvd25SZXNwb25zZRIQCghtYXJrZG93bhgBIAEoCSIrChVMb2FkVHJhamVjdG9yeVJlcXVlc3QSEgoKY2FzY2FkZV9pZBgBIAEoCSIYChZMb2FkVHJhamVjdG9yeVJlc3BvbnNlInUKG0ltcG9ydFByb2plY3RGcm9tVXJsUmVxdWVzdBIPCgdibG9iX2lkGAEgASgJEhEKCXNpZ25hdHVyZRgCIAEoCRIfCg5nY3BfZ3JvdXBfbmFtZRgDIAEoCUICGAFIAIgBAUIRCg9fZ2NwX2dyb3VwX25hbWUilgEKHEltcG9ydFByb2plY3RGcm9tVXJsUmVzcG9uc2USFAoMcHJvamVjdF9uYW1lGAEgASgJEhgKEHByb2plY3Rfcm9vdF91cmkYAiABKAkSJgoec2hvdWxkX2Rvd25sb2FkX2ZpcmViYXNlX3NraWxsGAMgASgIEh4KFmxhdGVzdF9jb252ZXJzYXRpb25faWQYBCABKAkiqwEKHENyZWF0ZVRyYWplY3RvcnlTaGFyZVJlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEjoKDHNoYXJlX3N0YXR1cxgDIAEoDjIkLmV4YS5jb3J0ZXhfcGIuVHJhamVjdG9yeVNoYXJlU3RhdHVzEhIKCmNhc2NhZGVfaWQYBCABKAlKBAgCEAMiLAodQ3JlYXRlVHJhamVjdG9yeVNoYXJlUmVzcG9uc2USCwoDdXJsGAEgASgJIpIBCiFHZXRBdmFpbGFibGVDYXNjYWRlUGx1Z2luc1JlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEgoKAm9zGAIgASgJEhkKDHNlYXJjaF9xdWVyeRgDIAEoCUgAiAEBQg8KDV9zZWFyY2hfcXVlcnkiZAoiR2V0QXZhaWxhYmxlQ2FzY2FkZVBsdWdpbnNSZXNwb25zZRI+CgdwbHVnaW5zGAEgAygLMi0uZXhhLmNhc2NhZGVfcGx1Z2luc19wYi5DYXNjYWRlUGx1Z2luVGVtcGxhdGUiZwobSW5zdGFsbENhc2NhZGVQbHVnaW5SZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARIRCglwbHVnaW5faWQYAiABKAkiOgocSW5zdGFsbENhc2NhZGVQbHVnaW5SZXNwb25zZRIaChJpbnN0YWxsYXRpb25fY291bnQYASABKAMicwobR2V0Q2FzY2FkZVBsdWdpbkJ5SWRSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARIKCgJvcxgCIAEoCRIRCglwbHVnaW5faWQYAyABKAkiXQocR2V0Q2FzY2FkZVBsdWdpbkJ5SWRSZXNwb25zZRI9CgZwbHVnaW4YASABKAsyLS5leGEuY2FzY2FkZV9wbHVnaW5zX3BiLkNhc2NhZGVQbHVnaW5UZW1wbGF0ZSK0AQoSUmVjb3JkTGludHNSZXF1ZXN0EjkKEGN1cnJlbnRfbGFuZ3VhZ2UYASABKA4yHy5leGEuY29kZWl1bV9jb21tb25fcGIuTGFuZ3VhZ2USNAoFbGludHMYAiADKAsyJS5leGEuY29kZWl1bV9jb21tb25fcGIuQ29kZURpYWdub3N0aWMSLQoJdGltZXN0YW1wGAMgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcCIVChNSZWNvcmRMaW50c1Jlc3BvbnNlImkKDlN0YXRVcmlSZXF1ZXN0EgsKA3VyaRgBIAEoCRIXCg9jb252ZXJzYXRpb25faWQYAiABKAkSFgoOdXNlcl9pbml0aWF0ZWQYAyABKAgSGQoRbWF4X2NvbnRlbnRfYnl0ZXMYBCABKAMivAEKD1N0YXRVcmlSZXNwb25zZRIzCglmaWxlX3R5cGUYASABKA4yIC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkZpbGVUeXBlEiwKCG1vZF90aW1lGAIgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcBIWCg5ub3JtYWxpemVkX3VyaRgDIAEoCRIMCgRzaXplGAQgASgDEhQKB2NvbnRlbnQYBSABKAxIAIgBAUIKCghfY29udGVudCJvCg9SZWFkRmlsZVJlcXVlc3QSCwoDdXJpGAEgASgJEhcKD2NvbnZlcnNhdGlvbl9pZBgCIAEoCRIWCg51c2VyX2luaXRpYXRlZBgDIAEoCBITCgZvZmZzZXQYBCABKANIAIgBAUIJCgdfb2Zmc2V0ImkKEFJlYWRGaWxlUmVzcG9uc2USDwoHY29udGVudBgBIAEoDBIxCghsYW5ndWFnZRgCIAEoDjIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5MYW5ndWFnZRIRCgl0cnVuY2F0ZWQYAyABKAgiNAoeQ2hlY2tEZXZUb29sc0FjdGl2ZVBvcnRSZXF1ZXN0EhIKCmNhc2NhZGVfaWQYASABKAkiMQofQ2hlY2tEZXZUb29sc0FjdGl2ZVBvcnRSZXNwb25zZRIOCgZleGlzdHMYASABKAgiQwoQV3JpdGVGaWxlUmVxdWVzdBILCgN1cmkYASABKAkSDwoHY29udGVudBgCIAEoDBIRCglvdmVyd3JpdGUYAyABKAgiEwoRV3JpdGVGaWxlUmVzcG9uc2Ui2AEKGENyZWF0ZURlYnVnQnVuZGxlUmVxdWVzdBJVCgtleHRyYV9maWxlcxgBIAMoCzJALmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQ3JlYXRlRGVidWdCdW5kbGVSZXF1ZXN0LkV4dHJhRmlsZXNFbnRyeRIVCg1pbmNsdWRlX3ZvaWNlGAIgASgIEhsKE2luY2x1ZGVfdm9pY2VfYXVkaW8YAyABKAgaMQoPRXh0cmFGaWxlc0VudHJ5EgsKA2tleRgBIAEoCRINCgV2YWx1ZRgCIAEoDDoCOAEiLwoZQ3JlYXRlRGVidWdCdW5kbGVSZXNwb25zZRISCgpidW5kbGVfdXJpGAEgASgJIm8KFFVwbG9hZFRvRHJpdmVSZXF1ZXN0EhIKCGZpbGVfdXJpGAEgASgJSAASOQoLaW5saW5lX2ZpbGUYAiABKAsyIi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLklubGluZUZpbGVIAEIICgZzb3VyY2UiKwoKSW5saW5lRmlsZRIMCgRuYW1lGAEgASgJEg8KB2NvbnRlbnQYAiABKAwiLgoVVXBsb2FkVG9Ecml2ZVJlc3BvbnNlEhUKDXdlYl92aWV3X2xpbmsYASABKAkiTgoOUmVhZERpclJlcXVlc3QSCwoDdXJpGAEgASgJEhcKD2NvbnZlcnNhdGlvbl9pZBgCIAEoCRIWCg51c2VyX2luaXRpYXRlZBgDIAEoCCJQCgxSZWFkRGlyRW50cnkSCwoDdXJpGAEgASgJEjMKCWZpbGVfdHlwZRgCIAEoDjIgLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRmlsZVR5cGUiSAoPUmVhZERpclJlc3BvbnNlEjUKB2VudHJpZXMYASADKAsyJC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlYWREaXJFbnRyeSIrChxEZWxldGVGaWxlT3JEaXJlY3RvcnlSZXF1ZXN0EgsKA3VyaRgBIAEoCSIfCh1EZWxldGVGaWxlT3JEaXJlY3RvcnlSZXNwb25zZSIlChZDcmVhdGVEaXJlY3RvcnlSZXF1ZXN0EgsKA3VyaRgBIAEoCSIZChdDcmVhdGVEaXJlY3RvcnlSZXNwb25zZSJKChVXYXRjaERpcmVjdG9yeVJlcXVlc3QSDAoEdXJpcxgDIAMoCRIXCg9jb252ZXJzYXRpb25faWQYBCABKAlKBAgBEAJKBAgCEAMiNAoWV2F0Y2hEaXJlY3RvcnlSZXNwb25zZRILCgN1cmkYASADKAkSDQoFcmVhZHkYAiABKAgifwohU2V0QnJvd3Nlck9wZW5Db252ZXJzYXRpb25SZXF1ZXN0EhIKCmNhc2NhZGVfaWQYASABKAkSNwoKZXhwaXJlc19hdBgCIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXBCAhgBSACIAQFCDQoLX2V4cGlyZXNfYXQiJAoiU2V0QnJvd3Nlck9wZW5Db252ZXJzYXRpb25SZXNwb25zZSIjCiFHZXRCcm93c2VyT3BlbkNvbnZlcnNhdGlvblJlcXVlc3QiTAoiR2V0QnJvd3Nlck9wZW5Db252ZXJzYXRpb25SZXNwb25zZRIXCgpjYXNjYWRlX2lkGAEgASgJSACIAQFCDQoLX2Nhc2NhZGVfaWQi3wEKJ1JlY29yZEludGVyYWN0aXZlQ2FzY2FkZUZlZWRiYWNrUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESEgoKY2FzY2FkZV9pZBgCIAEoCRISCgpzdGVwX2luZGV4GAMgASgFEhMKC2NodW5rX2luZGV4GAQgASgFEkAKFGFja25vd2xlZGdlbWVudF90eXBlGAUgASgOMiIuZXhhLmNvcnRleF9wYi5BY2tub3dsZWRnZW1lbnRUeXBlIioKKFJlY29yZEludGVyYWN0aXZlQ2FzY2FkZUZlZWRiYWNrUmVzcG9uc2UiTwoWR2V0Q2FzY2FkZU51eGVzUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAEiUQoXR2V0Q2FzY2FkZU51eGVzUmVzcG9uc2USNgoFbnV4ZXMYASADKAsyJy5leGEuY29kZWl1bV9jb21tb25fcGIuQ2FzY2FkZU5VWENvbmZpZyJlChpSZWdpc3RlckludGVyYWN0aW9uUmVxdWVzdBJHCgtpbnRlcmFjdGlvbhgBIAEoCzIyLmdvb2dsZS5pbnRlcm5hbC5jbG91ZC5jb2RlLnYxaW50ZXJuYWwuSW50ZXJhY3Rpb24iLgobUmVnaXN0ZXJJbnRlcmFjdGlvblJlc3BvbnNlEg8KB21lc3NhZ2UYASABKAkiWQogR2V0U3RhdGljRXhwZXJpbWVudFN0YXR1c1JlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBIlYKIUdldFN0YXRpY0V4cGVyaW1lbnRTdGF0dXNSZXNwb25zZRIxCgZzdGF0dXMYASADKAsyIS5leGEuY2hhdF9wYi5DaGF0RXhwZXJpbWVudFN0YXR1cyL7AgoOQW5hbHl0aWNzRXZlbnQSEgoKZXZlbnRfbmFtZRgBIAEoCRJACgVleHRyYRgCIAMoCzIxLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQW5hbHl0aWNzRXZlbnQuRXh0cmFFbnRyeRJMCgtleHBlcmltZW50cxgDIAMoCzI3LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQW5hbHl0aWNzRXZlbnQuRXhwZXJpbWVudHNFbnRyeRJGChNydW50aW1lX2Vudmlyb25tZW50GAQgASgLMikuZXhhLmNvZGVpdW1fY29tbW9uX3BiLlJ1bnRpbWVFbnZpcm9ubWVudBIbChNjbGllbnRfdGltZXN0YW1wX21zGAUgASgDGiwKCkV4dHJhRW50cnkSCwoDa2V5GAEgASgJEg0KBXZhbHVlGAIgASgJOgI4ARoyChBFeHBlcmltZW50c0VudHJ5EgsKA2tleRgBIAEoCRINCgV2YWx1ZRgCIAEoCDoCOAEikwQKG1JlY29yZEFuYWx5dGljc0V2ZW50UmVxdWVzdBISCgpldmVudF9uYW1lGAEgASgJEjUKCG1ldGFkYXRhGAIgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYARJNCgVleHRyYRgDIAMoCzI+LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVjb3JkQW5hbHl0aWNzRXZlbnRSZXF1ZXN0LkV4dHJhRW50cnkSWQoLZXhwZXJpbWVudHMYBCADKAsyRC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlY29yZEFuYWx5dGljc0V2ZW50UmVxdWVzdC5FeHBlcmltZW50c0VudHJ5EkYKE3J1bnRpbWVfZW52aXJvbm1lbnQYBSABKAsyKS5leGEuY29kZWl1bV9jb21tb25fcGIuUnVudGltZUVudmlyb25tZW50EjYKBmV2ZW50cxgGIAMoCzImLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQW5hbHl0aWNzRXZlbnQSHQoVZW5hYmxlZF9sYWJzX2ZlYXR1cmVzGAcgAygJGiwKCkV4dHJhRW50cnkSCwoDa2V5GAEgASgJEg0KBXZhbHVlGAIgASgJOgI4ARoyChBFeHBlcmltZW50c0VudHJ5EgsKA2tleRgBIAEoCRINCgV2YWx1ZRgCIAEoCDoCOAEiHgocUmVjb3JkQW5hbHl0aWNzRXZlbnRSZXNwb25zZSJvChJSZWNvcmRFcnJvclJlcXVlc3QSNgoLZXJyb3JfdHJhY2UYASABKAsyIS5leGEuY29kZWl1bV9jb21tb25fcGIuRXJyb3JUcmFjZRIhChlzaG91bGRfdXBsb2FkX2ltbWVkaWF0ZWx5GAIgASgIIhUKE1JlY29yZEVycm9yUmVzcG9uc2UiywIKHlJlY29yZE9ic2VydmFiaWxpdHlEYXRhUmVxdWVzdBIQCghkYXRhdHlwZRgBIAEoCRJQCgVleHRyYRgCIAMoCzJBLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVjb3JkT2JzZXJ2YWJpbGl0eURhdGFSZXF1ZXN0LkV4dHJhRW50cnkSYQoOc2Vuc2l0aXZlX2RhdGEYAyADKAsySS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlY29yZE9ic2VydmFiaWxpdHlEYXRhUmVxdWVzdC5TZW5zaXRpdmVEYXRhRW50cnkaLAoKRXh0cmFFbnRyeRILCgNrZXkYASABKAkSDQoFdmFsdWUYAiABKAk6AjgBGjQKElNlbnNpdGl2ZURhdGFFbnRyeRILCgNrZXkYASABKAkSDQoFdmFsdWUYAiABKAk6AjgBIiEKH1JlY29yZE9ic2VydmFiaWxpdHlEYXRhUmVzcG9uc2UiUQoYR2V0VGVybXNPZlNlcnZpY2VSZXF1ZXN0EjUKCG1ldGFkYXRhGAEgASgLMh8uZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1ldGFkYXRhQgIYASJLChlHZXRUZXJtc09mU2VydmljZVJlc3BvbnNlEh0KFXRlcm1zX29mX3NlcnZpY2VfdGV4dBgBIAEoCRIPCgd2ZXJzaW9uGAIgASgJImUKG0FjY2VwdFRlcm1zT2ZTZXJ2aWNlUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESDwoHdmVyc2lvbhgCIAEoCSIeChxBY2NlcHRUZXJtc09mU2VydmljZVJlc3BvbnNlImsKGUR1bXBGbGlnaHRSZWNvcmRlclJlcXVlc3QSNQoIbWV0YWRhdGEYASABKAsyHy5leGEuY29kZWl1bV9jb21tb25fcGIuTWV0YWRhdGFCAhgBEhcKD3RyYWNlX2ZpbGVfcGF0aBgCIAEoCSIcChpEdW1wRmxpZ2h0UmVjb3JkZXJSZXNwb25zZSKXAQoQRHVtcFBwcm9mUmVxdWVzdBI1CghtZXRhZGF0YRgBIAEoCzIfLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZXRhZGF0YUICGAESFgoOaGVhcF9maWxlX3BhdGgYAiABKAkSGwoTZ29yb3V0aW5lX2ZpbGVfcGF0aBgDIAEoCRIXCg9tdXRleF9maWxlX3BhdGgYBCABKAkiEwoRRHVtcFBwcm9mUmVzcG9uc2UiugEKDk9BdXRoVG9rZW5JbmZvEhQKDGFjY2Vzc190b2tlbhgBIAEoCRISCgp0b2tlbl90eXBlGAIgASgJEhUKDXJlZnJlc2hfdG9rZW4YAyABKAkSKgoGZXhwaXJ5GAQgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcBISCgppc19nY3BfdG9zGAYgASgIEiEKFWVuYWJsZV9idXNpbmVzc19sb2dpbhgHIAEoCEICGAFKBAgFEAYiVwoZU2F2ZU9BdXRoVG9rZW5JbmZvUmVxdWVzdBI6Cgp0b2tlbl9pbmZvGAEgASgLMiYuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5PQXV0aFRva2VuSW5mbyIcChpTYXZlT0F1dGhUb2tlbkluZm9SZXNwb25zZSIdChtSZW1vdmVPQXV0aFRva2VuSW5mb1JlcXVlc3QiHgocUmVtb3ZlT0F1dGhUb2tlbkluZm9SZXNwb25zZSJZCh1Mb2FkUmVwbGF5Q29udmVyc2F0aW9uUmVxdWVzdBIWCg53b3Jrc3BhY2VfbmFtZRgBIAEoCRIMCgR1c2VyGAIgASgJEhIKCmNhc2NhZGVfaWQYAyABKAkiIAoeTG9hZFJlcGxheUNvbnZlcnNhdGlvblJlc3BvbnNlIhIKEExpc3RQYWdlc1JlcXVlc3QiTgoRTGlzdFBhZ2VzUmVzcG9uc2USOQoFcGFnZXMYASADKAsyKi5leGEuY29kZWl1bV9jb21tb25fcGIuQnJvd3NlclBhZ2VNZXRhZGF0YSJCCixCcm93c2VyVmFsaWRhdGVDYXNjYWRlT3JDYW5jZWxPdmVybGF5UmVxdWVzdBISCgpjYXNjYWRlX2lkGAEgASgJIi8KLUJyb3dzZXJWYWxpZGF0ZUNhc2NhZGVPckNhbmNlbE92ZXJsYXlSZXNwb25zZSIzCh1TbWFydEZvY3VzQ29udmVyc2F0aW9uUmVxdWVzdBISCgpjYXNjYWRlX2lkGAEgASgJIiAKHlNtYXJ0Rm9jdXNDb252ZXJzYXRpb25SZXNwb25zZSIdCg5PcGVuVXJsUmVxdWVzdBILCgN1cmwYASABKAkiEQoPT3BlblVybFJlc3BvbnNlIicKFEZvY3VzVXNlclBhZ2VSZXF1ZXN0Eg8KB3BhZ2VfaWQYASABKAkiFwoVRm9jdXNVc2VyUGFnZVJlc3BvbnNlIkcKHEFkZFRvQnJvd3NlcldoaXRlbGlzdFJlcXVlc3QSFAoIaG9zdG5hbWUYASABKAlCAhgBEhEKCWhvc3RuYW1lcxgCIAMoCSIfCh1BZGRUb0Jyb3dzZXJXaGl0ZWxpc3RSZXNwb25zZSIsChlDYXB0dXJlQ29uc29sZUxvZ3NSZXF1ZXN0Eg8KB3BhZ2VfaWQYASABKAkiXgoaQ2FwdHVyZUNvbnNvbGVMb2dzUmVzcG9uc2USQAoMY29uc29sZV9sb2dzGAEgASgLMiouZXhhLmNvZGVpdW1fY29tbW9uX3BiLkNvbnNvbGVMb2dTY29wZUl0ZW0iRAobU3RhcnRTY3JlZW5SZWNvcmRpbmdSZXF1ZXN0EhIKCmNhc2NhZGVfaWQYASABKAkSEQoJb25ib2FyZGVkGAIgASgIIh4KHFN0YXJ0U2NyZWVuUmVjb3JkaW5nUmVzcG9uc2UiVgoaU2F2ZVNjcmVlblJlY29yZGluZ1JlcXVlc3QSEgoKdmlkZW9fZGF0YRgBIAEoDBIQCghmaWxlbmFtZRgCIAEoCRISCgpjYXNjYWRlX2lkGAMgASgJIjAKG1NhdmVTY3JlZW5SZWNvcmRpbmdSZXNwb25zZRIRCglmaWxlX3BhdGgYASABKAkiJAoiR2V0QnJvd3NlcldoaXRlbGlzdEZpbGVQYXRoUmVxdWVzdCIzCiNHZXRCcm93c2VyV2hpdGVsaXN0RmlsZVBhdGhSZXNwb25zZRIMCgRwYXRoGAEgASgJIiUKI0dldEFsbEJyb3dzZXJXaGl0ZWxpc3RlZFVybHNSZXF1ZXN0IkAKJEdldEFsbEJyb3dzZXJXaGl0ZWxpc3RlZFVybHNSZXNwb25zZRIYChB3aGl0ZWxpc3RlZF91cmxzGAEgAygJIisKGENhcHR1cmVTY3JlZW5zaG90UmVxdWVzdBIPCgdwYWdlX2lkGAEgASgJIo0BChlDYXB0dXJlU2NyZWVuc2hvdFJlc3BvbnNlEjgKCnNjcmVlbnNob3QYAiABKAsyIC5leGEuY29kZWl1bV9jb21tb25fcGIuSW1hZ2VEYXRhQgIYARI2ChBtZWRpYV9zY3JlZW5zaG90GAMgASgLMhwuZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1lZGlhIkAKF1NtYXJ0T3BlbkJyb3dzZXJSZXF1ZXN0EgsKA3VybBgBIAEoCRIYCgxpc19vbmJvYXJkZWQYAiABKAhCAhgBIhoKGFNtYXJ0T3BlbkJyb3dzZXJSZXNwb25zZSIZChdTaW11bGF0ZVNlZ0ZhdWx0UmVxdWVzdCIaChhTaW11bGF0ZVNlZ0ZhdWx0UmVzcG9uc2UiMgocSGFuZGxlU2NyZWVuUmVjb3JkaW5nUmVxdWVzdBISCgpjYXNjYWRlX2lkGAEgASgJIjMKHUhhbmRsZVNjcmVlblJlY29yZGluZ1Jlc3BvbnNlEhIKCnZpZGVvX2RhdGEYASABKAwiXwoKUGF0Y2hTdGF0cxIZChFudW1fZmlsZXNfY2hhbmdlZBgBIAEoBRIaChJudW1fbGluZV9hZGRpdGlvbnMYAiABKAUSGgoSbnVtX2xpbmVfZGVsZXRpb25zGAMgASgFIl0KGkdldFJldmlzaW9uQXJ0aWZhY3RSZXF1ZXN0EhUKDXJlcG9fcGF0aF91cmkYASABKAkSGAoLYmFzZV9jb21taXQYAiABKAlIAIgBAUIOCgxfYmFzZV9jb21taXQiXwobR2V0UmV2aXNpb25BcnRpZmFjdFJlc3BvbnNlEjEKBXN0YXRzGAEgASgLMiIuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5QYXRjaFN0YXRzEg0KBXBhdGNoGAIgASgJIlYKF0dldE1vZGVsUmVzcG9uc2VSZXF1ZXN0Eg4KBnByb21wdBgBIAEoCRIrCgVtb2RlbBgCIAEoDjIcLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5Nb2RlbCIsChhHZXRNb2RlbFJlc3BvbnNlUmVzcG9uc2USEAoIcmVzcG9uc2UYASABKAkiZAoWR2V0QWdlbnRTY3JpcHRzUmVxdWVzdBIWCg53b3Jrc3BhY2VfdXJpcxgBIAMoCRIfCg5hY3RpdmVfcHJvZmlsZRgCIAEoCUICGAFIAIgBAUIRCg9fYWN0aXZlX3Byb2ZpbGUilQEKF0dldEFnZW50U2NyaXB0c1Jlc3BvbnNlEjkKDWFnZW50X3NjcmlwdHMYASADKAsyHi5leGEuY29ydGV4X3BiLkFnZW50U2NyaXB0SXRlbUICGAESPwoUYWdlbnRfY3VzdG9taXphdGlvbnMYAiADKAsyIS5leGEuY29ydGV4X3BiLkFnZW50Q3VzdG9taXphdGlvbiKcAQohU2F2ZUFnZW50U2NyaXB0Q29tbWFuZFNwZWNSZXF1ZXN0EgwKBG5hbWUYASABKAkSGQoRc2F2ZV90b193b3Jrc3BhY2UYAiABKAgSEQoJb3ZlcndyaXRlGAMgASgIEjsKDGNvbW1hbmRfc3BlYxgEIAEoCzIlLmV4YS5jb3J0ZXhfcGIuQWdlbnRTY3JpcHRDb21tYW5kU3BlYyJrCiJTYXZlQWdlbnRTY3JpcHRDb21tYW5kU3BlY1Jlc3BvbnNlEg8KB2NyZWF0ZWQYASABKAgSNAoMYWdlbnRfc2NyaXB0GAIgASgLMh4uZXhhLmNvcnRleF9wYi5BZ2VudFNjcmlwdEl0ZW0idwojTGlzdEN1c3RvbWl6YXRpb25QYXRoc0J5RmlsZVJlcXVlc3QSPQoEdHlwZRgBIAEoDjIvLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5SZWZyZXNoQ3VzdG9taXphdGlvblR5cGUSEQoJaXNfZ2xvYmFsGAIgASgIIuwBCiRMaXN0Q3VzdG9taXphdGlvblBhdGhzQnlGaWxlUmVzcG9uc2USYQoLcGF0aHNfZmlsZXMYASADKAsyTC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkxpc3RDdXN0b21pemF0aW9uUGF0aHNCeUZpbGVSZXNwb25zZS5QYXRoc0ZpbGVzRW50cnkaYQoPUGF0aHNGaWxlc0VudHJ5EgsKA2tleRgBIAEoCRI9CgV2YWx1ZRgCIAEoCzIuLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQ3VzdG9taXphdGlvblBhdGhzTGlzdDoCOAEiJwoWQ3VzdG9taXphdGlvblBhdGhzTGlzdBINCgVwYXRocxgBIAMoCSKPAQojVXBkYXRlQ3VzdG9taXphdGlvblBhdGhzRmlsZVJlcXVlc3QSEQoJZmlsZV9wYXRoGAEgASgJEg0KBXBhdGhzGAIgAygJEkYKCW9wZXJhdGlvbhgDIAEoDjIzLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQ3VzdG9taXphdGlvblBhdGhzT3BlcmF0aW9uIiYKJFVwZGF0ZUN1c3RvbWl6YXRpb25QYXRoc0ZpbGVSZXNwb25zZSLhAQoaVXBkYXRlQ3VzdG9taXphdGlvblJlcXVlc3QSDAoEcGF0aBgBIAEoCRJGCglvcGVyYXRpb24YAiABKA4yMy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkN1c3RvbWl6YXRpb25QYXRoc09wZXJhdGlvbhIvCgVhZ2VudBgDIAEoCzIeLmV4YS5jb3J0ZXhfcGIuQWdlbnRTY3JpcHRJdGVtSAASKwoGcGx1Z2luGAQgASgLMhkuZXhhLmNvcnRleF9wYi5QbHVnaW5JdGVtSABCDwoNY3VzdG9taXphdGlvbiIdChtVcGRhdGVDdXN0b21pemF0aW9uUmVzcG9uc2UiYgoUR2V0QWxsUGx1Z2luc1JlcXVlc3QSFgoOd29ya3NwYWNlX3VyaXMYASADKAkSHwoOYWN0aXZlX3Byb2ZpbGUYAiABKAlCAhgBSACIAQFCEQoPX2FjdGl2ZV9wcm9maWxlIlEKDVBsdWdpblNpZGVjYXISEgoKc2lkZWNhcl9pZBgBIAEoCRIsCgZjb25maWcYAiABKAsyHC5leGEuY29ydGV4X3BiLlNpZGVjYXJDb25maWci9gcKBlBsdWdpbhIMCgRuYW1lGAEgASgJEgwKBHBhdGgYAiABKAkSEQoJaXNfZ2xvYmFsGAMgASgIEisKBnNraWxscxgEIAMoCzIbLmV4YS5jb3J0ZXhfcGIuV29ya2Zsb3dTcGVjEjEKBmFnZW50cxgFIAMoCzIhLmV4YS5jb3J0ZXhfcGIuQWdlbnRDdXN0b21pemF0aW9uEjEKC21jcF9zZXJ2ZXJzGAYgAygLMhwuZXhhLmNvcnRleF9wYi5NY3BTZXJ2ZXJTcGVjEioKBXJ1bGVzGAcgAygLMhsuZXhhLmNvcnRleF9wYi5Db3J0ZXhNZW1vcnkSEgoKaG9va3NfanNvbhgIIAEoCRIqCgl3b3JrZmxvd3MYGiADKAsyFy5leGEuY29ydGV4X3BiLkZsb3dTcGVjEhAKCGRpc2FibGVkGAkgASgIEhMKC2Rlc2NyaXB0aW9uGAogASgJEg4KBnJlYWRtZRgLIAEoCRIMCgRsb2dvGAwgASgJEjcKCHNpZGVjYXJzGA0gAygLMiUuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5QbHVnaW5TaWRlY2FyEjkKDmluc3RhbGxlZF9mcm9tGA4gASgLMiEuZXhhLmNvcnRleF9wYi5NYXJrZXRwbGFjZUluc3RhbGwSNAoLdXNlcl9jb25maWcYDyABKAsyHy5leGEuY29uZmlnX3BiLlBsdWdpblVzZXJDb25maWcSDwoHdmVyc2lvbhgQIAEoCRIZChFzdWdnZXN0ZWRfcHJvbXB0cxgRIAMoCRIUCgxkaXNwbGF5X25hbWUYEiABKAkSEgoKaXNfYnVpbHRpbhgTIAEoCBIWCg5mb3JjZV9kaXNhYmxlZBgUIAEoCBIXCg9kaXNhYmxlZF9yZWFzb24YFSABKAkSFQoNYXV0aF9yZXF1aXJlZBgWIAEoCBIVCg1hdXRob3JpemVfdXJpGBcgASgJEhgKEGlzX2F1dGhlbnRpY2F0ZWQYGCABKAgSNwoIYWNjb3VudHMYGSADKAsyJS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlBsdWdpbkFjY291bnQSLgoGdGhlbWVzGBsgAygLMh4uZXhhLmNvcnRleF9wYi5QbHVnaW5UaGVtZUl0ZW0SKwoGYXV0aG9yGBwgASgLMhsuZXhhLmNvcnRleF9wYi5QbHVnaW5BdXRob3ISEAoIaG9tZXBhZ2UYHSABKAkSEgoKcmVwb3NpdG9yeRgeIAEoCRITCgtjb25uZWN0X3VyaRgfIAEoCRIWCg5idW5kbGVfbWVtYmVycxggIAMoCRIXCg9ydW50aW1lX3ZlcnNpb24YISABKAkiOgoNUGx1Z2luQWNjb3VudBIPCgdhY2NvdW50GAEgASgJEhgKEGlzX2F1dGhlbnRpY2F0ZWQYAiABKAgiSAoVR2V0QWxsUGx1Z2luc1Jlc3BvbnNlEi8KB3BsdWdpbnMYASADKAsyHi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlBsdWdpbiIzChlTdWJzY3JpYmVUb1BsdWdpbnNSZXF1ZXN0EhYKDndvcmtzcGFjZV91cmlzGAEgAygJIk0KGlN1YnNjcmliZVRvUGx1Z2luc1Jlc3BvbnNlEi8KB3BsdWdpbnMYASADKAsyHi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlBsdWdpbiIlChBHZXRQbHVnaW5SZXF1ZXN0EhEKCXBsdWdpbl9pZBgBIAEoCSJDChFHZXRQbHVnaW5SZXNwb25zZRIuCgZwbHVnaW4YASABKAsyHi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlBsdWdpbiJbChtSZXNvbHZlQ29tbWFuZFBsdWdpblJlcXVlc3QSEgoKY2FzY2FkZV9pZBgBIAEoCRIUCgxjb21tYW5kX2xpbmUYAiABKAkSEgoKc2hlbGxfbmFtZRgDIAEoCSJQChxSZXNvbHZlQ29tbWFuZFBsdWdpblJlc3BvbnNlEjAKBnBsdWdpbhgBIAEoCzIgLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5QbHVnaW5SZWYiIgogR2V0QnVpbGRXaXRoR29vZ2xlUGx1Z2luc1JlcXVlc3QicgohR2V0QnVpbGRXaXRoR29vZ2xlUGx1Z2luc1Jlc3BvbnNlEk0KB3BsdWdpbnMYASADKAsyPC5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLkJ1aWxkV2l0aEdvb2dsZVBsdWdpbiI5CiREb3dubG9hZEJ1aWxkV2l0aEdvb2dsZVBsdWdpblJlcXVlc3QSEQoJcGx1Z2luX2lkGAEgASgJIkkKJURvd25sb2FkQnVpbGRXaXRoR29vZ2xlUGx1Z2luUmVzcG9uc2USDwoHc3VjY2VzcxgBIAEoCBIPCgdtZXNzYWdlGAIgASgJIigKE0RlbGV0ZVBsdWdpblJlcXVlc3QSEQoJcGx1Z2luX2lkGAEgASgJIjgKFERlbGV0ZVBsdWdpblJlc3BvbnNlEg8KB3N1Y2Nlc3MYASABKAgSDwoHbWVzc2FnZRgCIAEoCSLWAwoSUGx1Z2luQXV0aFByb3ZpZGVyEg4KBnBsdWdpbhgBIAEoCRIQCghwcm92aWRlchgCIAEoCRIMCgR0eXBlGAMgASgJEg8KB2RvbWFpbnMYBCADKAkSDgoGc2NvcGVzGAUgAygJEhMKC3N0b3JhZ2Vfa2V5GAYgASgJEhEKCWNvbm5lY3RlZBgHIAEoCBIQCghpZGVudGl0eRgIIAEoCRISCgpuZWVkc19hdXRoGAkgASgIEhkKEW5lZWRzX2F1dGhfcmVhc29uGAogASgJEjsKCGFjY291bnRzGAsgAygLMikuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5QbHVnaW5BdXRoQWNjb3VudBIXCg9zaWduX2luX3BlbmRpbmcYDCABKAgSDAoEY2xpcxgNIAMoCRIaChJsYXN0X3NpZ25faW5fZXJyb3IYDiABKAkSEAoIb3B0aW9uYWwYDyABKAgSEwoLZGVzY3JpcHRpb24YECABKAkSGgoSc2V0dXBfaW5zdHJ1Y3Rpb25zGBEgASgJEhEKCXNldHVwX3VybBgSIAEoCRIWCg5rZXB0X29uX3NlcnZlchgTIAEoCBIYChByZW1vdGVfcGx1Z2luX2lkGBQgASgJIpoBChFQbHVnaW5BdXRoQWNjb3VudBISCgphY2NvdW50X2lkGAEgASgJEg0KBWFsaWFzGAIgASgJEhAKCGlkZW50aXR5GAMgASgJEhIKCm5lZWRzX2F1dGgYBCABKAgSGQoRbmVlZHNfYXV0aF9yZWFzb24YBSABKAkSEgoKaXNfZGVmYXVsdBgGIAEoCBINCgVsYWJlbBgHIAEoCSJOCh5MaXN0UGx1Z2luQXV0aFByb3ZpZGVyc1JlcXVlc3QSDgoGcGx1Z2luGAEgASgJEhwKFHN5bmNfcmVtb3RlX3NpZ25faW5zGAIgASgIImAKH0xpc3RQbHVnaW5BdXRoUHJvdmlkZXJzUmVzcG9uc2USPQoJcHJvdmlkZXJzGAEgAygLMiouZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5QbHVnaW5BdXRoUHJvdmlkZXIifAofU2lnbkluUGx1Z2luQXV0aFByb3ZpZGVyUmVxdWVzdBIOCgZwbHVnaW4YASABKAkSEAoIcHJvdmlkZXIYAiABKAkSDgoGc2VjcmV0GAMgASgJEhIKCmFjY291bnRfaWQYBCABKAkSEwoLYWRkX2FjY291bnQYBSABKAgiSQogU2lnbkluUGx1Z2luQXV0aFByb3ZpZGVyUmVzcG9uc2USEQoJY29ubmVjdGVkGAEgASgIEhIKCmFjY291bnRfaWQYAiABKAkiWAogU2lnbk91dFBsdWdpbkF1dGhQcm92aWRlclJlcXVlc3QSDgoGcGx1Z2luGAEgASgJEhAKCHByb3ZpZGVyGAIgASgJEhIKCmFjY291bnRfaWQYAyABKAkiIwohU2lnbk91dFBsdWdpbkF1dGhQcm92aWRlclJlc3BvbnNlIloKIlNldERlZmF1bHRQbHVnaW5BdXRoQWNjb3VudFJlcXVlc3QSDgoGcGx1Z2luGAEgASgJEhAKCHByb3ZpZGVyGAIgASgJEhIKCmFjY291bnRfaWQYAyABKAkiJQojU2V0RGVmYXVsdFBsdWdpbkF1dGhBY2NvdW50UmVzcG9uc2UiZwogU2V0UGx1Z2luQXV0aEFjY291bnRMYWJlbFJlcXVlc3QSDgoGcGx1Z2luGAEgASgJEhAKCHByb3ZpZGVyGAIgASgJEhIKCmFjY291bnRfaWQYAyABKAkSDQoFbGFiZWwYBCABKAkiIwohU2V0UGx1Z2luQXV0aEFjY291bnRMYWJlbFJlc3BvbnNlIqUBChxTdGFydFBsdWdpbkF1dGhTaWduSW5SZXF1ZXN0Eg4KBnBsdWdpbhgBIAEoCRIQCghwcm92aWRlchgCIAEoCRISCgphY2NvdW50X2lkGAMgASgJEhMKC2FkZF9hY2NvdW50GAQgASgIEjoKBG1vZGUYBSABKA4yLC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlBsdWdpbkF1dGhTaWduSW5Nb2RlIoEBCh1TdGFydFBsdWdpbkF1dGhTaWduSW5SZXNwb25zZRIQCghhdXRoX3VybBgBIAEoCRISCgphY2NvdW50X2lkGAIgASgJEjoKBG1vZGUYAyABKA4yLC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlBsdWdpbkF1dGhTaWduSW5Nb2RlIiYKEkRlbGV0ZVNraWxsUmVxdWVzdBIQCghza2lsbF9pZBgBIAEoCSI3ChNEZWxldGVTa2lsbFJlc3BvbnNlEg8KB3N1Y2Nlc3MYASABKAgSDwoHbWVzc2FnZRgCIAEoCSIjCg1Hb29nbGUzU291cmNlEhIKCmRlcG90X3BhdGgYASABKAkiLAoNQXJjaGl2ZVNvdXJjZRILCgN1cmwYASABKAkSDgoGc2hhMjU2GAIgASgJIpEBCg9TeW50aGV0aWNTb3VyY2USDAoEbmFtZRgBIAEoCRIUCgxkaXNwbGF5X25hbWUYAiABKAkSEwoLZGVzY3JpcHRpb24YAyABKAkSDAoEbG9nbxgEIAEoCRIPCgd2ZXJzaW9uGAUgASgJEhIKCnJlcG9zaXRvcnkYBiABKAkSEgoKbWVtYmVyX2lkcxgHIAMoCSLRAQoTQ3VzdG9taXphdGlvblNvdXJjZRI4Cgdnb29nbGUzGAEgASgLMiUuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Hb29nbGUzU291cmNlSAASOAoHYXJjaGl2ZRgCIAEoCzIlLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQXJjaGl2ZVNvdXJjZUgAEjwKCXN5bnRoZXRpYxgDIAEoCzInLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU3ludGhldGljU291cmNlSABCCAoGc291cmNlIg0KC1BsdWdpbkZhY2V0IgwKClNraWxsRmFjZXQilAQKGE1hcmtldHBsYWNlQ3VzdG9taXphdGlvbhITCgttYXJrZXRwbGFjZRgBIAEoCRIKCgJpZBgCIAEoCRIUCgxkaXNwbGF5X25hbWUYAyABKAkSEwoLZGVzY3JpcHRpb24YBCABKAkSOwoGc291cmNlGAUgASgLMisuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5DdXN0b21pemF0aW9uU291cmNlEjUKBnBsdWdpbhgGIAEoCzIjLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUGx1Z2luRmFjZXRIABIzCgVza2lsbBgIIAEoCzIiLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2tpbGxGYWNldEgAEgwKBGxvZ28YByABKAkSDwoHdmVyc2lvbhgJIAEoCRIrCgZhdXRob3IYCiABKAsyGy5leGEuY29ydGV4X3BiLlBsdWdpbkF1dGhvchIQCghob21lcGFnZRgLIAEoCRISCgpyZXBvc2l0b3J5GAwgASgJEhoKDWluc3RhbGxfY291bnQYDSABKANIAYgBARIzCg9maXJzdF9zZWVuX3RpbWUYDiABKAsyGi5nb29nbGUucHJvdG9idWYuVGltZXN0YW1wEhcKCnVzZXJfY291bnQYDyABKANIAogBAUIGCgRraW5kQhAKDl9pbnN0YWxsX2NvdW50Qg0KC191c2VyX2NvdW50Ir8BChFNYXJrZXRwbGFjZUJ1bmRsZRITCgttYXJrZXRwbGFjZRgBIAEoCRIKCgJpZBgCIAEoCRIUCgxkaXNwbGF5X25hbWUYAyABKAkSEwoLZGVzY3JpcHRpb24YBCABKAkSDAoEbG9nbxgFIAEoCRIXCgpyZXBvc2l0b3J5GAYgASgJSACIAQESEgoKbWVtYmVyX2lkcxgHIAMoCRIUCgxtZW1iZXJfY291bnQYCCABKAVCDQoLX3JlcG9zaXRvcnkiKwocR2V0TWFya2V0cGxhY2VCdW5kbGVzUmVxdWVzdBILCgNpZHMYASADKAkipQEKHUdldE1hcmtldHBsYWNlQnVuZGxlc1Jlc3BvbnNlEjoKB2J1bmRsZXMYASADKAsyKS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLk1hcmtldHBsYWNlQnVuZGxlEkgKDmN1c3RvbWl6YXRpb25zGAIgAygLMjAuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5NYXJrZXRwbGFjZUN1c3RvbWl6YXRpb24ihgEKGFNlYXJjaE1hcmtldHBsYWNlUmVxdWVzdBINCgVxdWVyeRgBIAEoCRIQCghncm91cF9pZBgCIAEoCRISCgpwYWdlX3Rva2VuGAMgASgJEjUKBHNvcnQYBCABKA4yJy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLk1hcmtldHBsYWNlU29ydCJxCgtSZXN1bHRHcm91cBIKCgJpZBgBIAEoCRIUCgxkaXNwbGF5X25hbWUYAiABKAkSEwoLZGVzY3JpcHRpb24YAyABKAkSEgoKbWVtYmVyX2lkcxgEIAMoCRIXCg9uZXh0X3BhZ2VfdG9rZW4YBSABKAkiYgoQUGx1Z2luU2hlbGZRdWVyeRISCgpjYXRlZ29yaWVzGAEgAygJEg4KBmZpbHRlchgCIAEoCRIMCgRzb3J0GAMgASgJEhwKFGluY2x1ZGVfZXhwZXJpbWVudGFsGAQgASgIIs8BChRQbHVnaW5Qcm9tb3Rpb25TaGVsZhIKCgJpZBgBIAEoCRIUCgxkaXNwbGF5X25hbWUYAiABKAkSEwoLZGVzY3JpcHRpb24YAyABKAkSGgoScGx1Z2luX2RlcG90X3BhdGhzGAQgAygJEhAKCHBvc2l0aW9uGAUgASgFEhkKEWN1c3RvbWl6YXRpb25faWRzGAYgAygJEjcKBXF1ZXJ5GAcgASgLMiguZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5QbHVnaW5TaGVsZlF1ZXJ5IlEKEFBsdWdpblByb21vdGlvbnMSPQoHc2hlbHZlcxgBIAMoCzIsLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUGx1Z2luUHJvbW90aW9uU2hlbGYiLAoUQnVuZGxlUHJvbW90aW9uU2hlbGYSFAoMYnVuZGxlX3BhdGhzGAEgAygJIlEKEEJ1bmRsZVByb21vdGlvbnMSPQoHc2hlbHZlcxgBIAMoCzIsLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQnVuZGxlUHJvbW90aW9uU2hlbGYiWwoRQmFubmVkUGx1Z2luRW50cnkSEwoLbWFya2V0cGxhY2UYASABKAkSCgoCaWQYAiABKAkSDgoGcmVhc29uGAMgASgJEhUKDXZlcnNpb25fcmVnZXgYBCABKAkiWwoWUGx1Z2luS2lsbFN3aXRjaENvbmZpZxJBCg5iYW5uZWRfcGx1Z2lucxgBIAMoCzIpLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQmFubmVkUGx1Z2luRW50cnkimgEKGUN1c3RvbWl6YXRpb25GZWF0dXJlZENhcmQSCgoCaWQYASABKAkSDwoHZXllYnJvdxgCIAEoCRIUCgxkaXNwbGF5X25hbWUYAyABKAkSEwoLZGVzY3JpcHRpb24YBCABKAkSGgoScGx1Z2luX2RlcG90X3BhdGhzGAUgAygJEhkKEWN1c3RvbWl6YXRpb25faWRzGAYgAygJImQKIEN1c3RvbWl6YXRpb25zRmVhdHVyZWRQcm9tb3Rpb25zEkAKBWNhcmRzGAEgAygLMjEuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5DdXN0b21pemF0aW9uRmVhdHVyZWRDYXJkImoKDEZlYXR1cmVkQ2FyZBIKCgJpZBgBIAEoCRIPCgdleWVicm93GAIgASgJEhQKDGRpc3BsYXlfbmFtZRgDIAEoCRITCgtkZXNjcmlwdGlvbhgEIAEoCRISCgptZW1iZXJfaWRzGAUgAygJIh8KHUdldE1hcmtldHBsYWNlRmVhdHVyZWRSZXF1ZXN0IqIBCh5HZXRNYXJrZXRwbGFjZUZlYXR1cmVkUmVzcG9uc2USNgoIZmVhdHVyZWQYASADKAsyJC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkZlYXR1cmVkQ2FyZBJICg5jdXN0b21pemF0aW9ucxgCIAMoCzIwLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuTWFya2V0cGxhY2VDdXN0b21pemF0aW9uIlYKG09uYm9hcmRpbmdQZXJzb25hU3VnZ2VzdGlvbhINCgVsYWJlbBgBIAEoCRIYChBjdXN0b21pemF0aW9uX2lkGAIgASgJEg4KBnByb21wdBgDIAEoCSLAAQoRT25ib2FyZGluZ1BlcnNvbmESCgoCaWQYASABKAkSFAoMZGlzcGxheV9uYW1lGAIgASgJEhMKC2Rlc2NyaXB0aW9uGAMgASgJEioKBHNraW4YBCABKA4yHC5qZXRib3hfc3RhdGVfcGIuUHJvZHVjdFNraW4SSAoLc3VnZ2VzdGlvbnMYBSADKAsyMy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLk9uYm9hcmRpbmdQZXJzb25hU3VnZ2VzdGlvbiKkAQoXT25ib2FyZGluZ0N1c3RvbVBlcnNvbmESEwoLZGVzY3JpcHRpb24YASABKAkSKgoEc2tpbhgCIAEoDjIcLmpldGJveF9zdGF0ZV9wYi5Qcm9kdWN0U2tpbhJICgtzdWdnZXN0aW9ucxgDIAMoCzIzLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuT25ib2FyZGluZ1BlcnNvbmFTdWdnZXN0aW9uIqABChhPbmJvYXJkaW5nUGVyc29uYXNDb25maWcSOwoIcGVyc29uYXMYASADKAsyKS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLk9uYm9hcmRpbmdQZXJzb25hEkcKDmN1c3RvbV9wZXJzb25hGAIgASgLMi8uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5PbmJvYXJkaW5nQ3VzdG9tUGVyc29uYSIeChxHZXRPbmJvYXJkaW5nUGVyc29uYXNSZXF1ZXN0Iu8BCh1HZXRPbmJvYXJkaW5nUGVyc29uYXNSZXNwb25zZRI7CghwZXJzb25hcxgBIAMoCzIpLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuT25ib2FyZGluZ1BlcnNvbmESRwoOY3VzdG9tX3BlcnNvbmEYAiABKAsyLy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLk9uYm9hcmRpbmdDdXN0b21QZXJzb25hEkgKDmN1c3RvbWl6YXRpb25zGAMgAygLMjAuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5NYXJrZXRwbGFjZUN1c3RvbWl6YXRpb24iswEKGVNlYXJjaE1hcmtldHBsYWNlUmVzcG9uc2USSAoOY3VzdG9taXphdGlvbnMYASADKAsyMC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLk1hcmtldHBsYWNlQ3VzdG9taXphdGlvbhIXCg9uZXh0X3BhZ2VfdG9rZW4YAiABKAkSMwoGZ3JvdXBzGAMgAygLMiMuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZXN1bHRHcm91cCJJCiJHZXRNYXJrZXRwbGFjZUN1c3RvbWl6YXRpb25SZXF1ZXN0EgoKAmlkGAEgASgJEhcKD2luY2x1ZGVfcHJldmlldxgCIAEoCCLiAQojR2V0TWFya2V0cGxhY2VDdXN0b21pemF0aW9uUmVzcG9uc2USRwoNY3VzdG9taXphdGlvbhgBIAEoCzIwLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuTWFya2V0cGxhY2VDdXN0b21pemF0aW9uEjAKBnBsdWdpbhgCIAEoCzIeLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUGx1Z2luSAASNQoFc2tpbGwYAyABKAsyJC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNraWxsUHJldmlld0gAQgkKB3ByZXZpZXciIAoMU2tpbGxQcmV2aWV3EhAKCHNraWxsX21kGAEgASgJIk8KG0luc3RhbGxDdXN0b21pemF0aW9uUmVxdWVzdBIKCgJpZBgCIAEoCRIRCglidW5kbGVfaWQYAyABKAlKBAgBEAJSC21hcmtldHBsYWNlInIKHEluc3RhbGxDdXN0b21pemF0aW9uUmVzcG9uc2USDwoHc3VjY2VzcxgBIAEoCBIPCgdtZXNzYWdlGAIgASgJEhMKC2luc3RhbGxfZGlyGAMgASgJEhsKE21lbWJlcl9pbnN0YWxsX2RpcnMYBCADKAkiVwoaSW5jbHVkZUJ1bmRsZU1lbWJlclJlcXVlc3QSGAoQYnVuZGxlX3BsdWdpbl9pZBgBIAEoCRIfChdtZW1iZXJfY3VzdG9taXphdGlvbl9pZBgCIAEoCSJUChtJbmNsdWRlQnVuZGxlTWVtYmVyUmVzcG9uc2USDwoHc3VjY2VzcxgBIAEoCBIPCgdtZXNzYWdlGAIgASgJEhMKC2luc3RhbGxfZGlyGAMgASgJIpcBChNHZXRUb2tlbkJhc2VSZXF1ZXN0EjQKDmNhc2NhZGVfY29uZmlnGAEgASgLMhwuZXhhLmNvcnRleF9wYi5DYXNjYWRlQ29uZmlnEhYKDndvcmtzcGFjZV91cmlzGAIgAygJEh8KDmFjdGl2ZV9wcm9maWxlGAMgASgJQgIYAUgAiAEBQhEKD19hY3RpdmVfcHJvZmlsZSLjAgoUR2V0VG9rZW5CYXNlUmVzcG9uc2USPwoYY3VzdG9taXphdGlvbl90b2tlbl9iYXNlGAMgASgLMh0uZXhhLmNvcnRleF9wYi5Ub2tlbkJyZWFrZG93bhIYChByZW1haW5pbmdfYnVkZ2V0GAQgASgFEhwKFGN1c3RvbWl6YXRpb25fYnVkZ2V0GAUgASgFEkkKInRydW5jYXRlZF9jdXN0b21pemF0aW9uX3Rva2VuX2Jhc2UYBiABKAsyHS5leGEuY29ydGV4X3BiLlRva2VuQnJlYWtkb3duEhQKDHJ1bGVzX2J1ZGdldBgHIAEoBRIeChZyZW1haW5pbmdfcnVsZXNfYnVkZ2V0GAggASgFEjUKCnRva2VuX2Jhc2UYASABKAsyHS5leGEuY29ydGV4X3BiLlRva2VuQnJlYWtkb3duQgIYARIaCg5tYXhfdG9rZW5fYmFzZRgCIAEoBUICGAEiVwoRUnVuQ29tbWFuZFJlcXVlc3QSDwoHY29tbWFuZBgBIAEoCRIMCgRhcmdzGAIgAygJEgsKA2N3ZBgDIAEoCRISCgp0aW1lb3V0X21zGAQgASgDOgIYASJeChJSdW5Db21tYW5kUmVzcG9uc2USDgoGc3Rkb3V0GAEgASgJEg4KBnN0ZGVychgCIAEoCRIRCglleGl0X2NvZGUYAyABKAUSEQoJdGltZWRfb3V0GAQgASgIOgIYASJICiJWYWxpZGF0ZVRlcm1pbmFsU2V0dXBTY3JpcHRSZXF1ZXN0EhUKDXNldHVwX2NvbW1hbmQYASABKAkSCwoDY3dkGAIgASgJIkgKI1ZhbGlkYXRlVGVybWluYWxTZXR1cFNjcmlwdFJlc3BvbnNlEhEKCWV4aXRfY29kZRgBIAEoBRIOCgZvdXRwdXQYAiABKAwiqAEKF0pldGJveFdyaXRlU3RhdGVSZXF1ZXN0EikKBXN0YXRlGAEgASgLMhYuamV0Ym94X3N0YXRlX3BiLlN0YXRlQgIYARIyCglhcHBfc3RhdGUYAiABKAsyHy5qZXRib3hfc3RhdGVfcGIuSmV0Ym94QXBwU3RhdGUSLgoLdXNlcl9jb25maWcYAyABKAsyGS5leGEuY29uZmlnX3BiLlVzZXJDb25maWciGgoYSmV0Ym94V3JpdGVTdGF0ZVJlc3BvbnNlIh8KHUpldGJveFN1YnNjcmliZVRvU3RhdGVSZXF1ZXN0Iq8BCh5KZXRib3hTdWJzY3JpYmVUb1N0YXRlUmVzcG9uc2USKQoFc3RhdGUYASABKAsyFi5qZXRib3hfc3RhdGVfcGIuU3RhdGVCAhgBEjIKCWFwcF9zdGF0ZRgCIAEoCzIfLmpldGJveF9zdGF0ZV9wYi5KZXRib3hBcHBTdGF0ZRIuCgt1c2VyX2NvbmZpZxgDIAEoCzIZLmV4YS5jb25maWdfcGIuVXNlckNvbmZpZyIbChlKZXRib3hSZWFkQXBwU3RhdGVSZXF1ZXN0IhwKGkpldGJveFJlYWRBcHBTdGF0ZVJlc3BvbnNlIh0KG0pldGJveFJlYWRVc2VyQ29uZmlnUmVxdWVzdCIeChxKZXRib3hSZWFkVXNlckNvbmZpZ1Jlc3BvbnNlInAKGUpldGJveFdyaXRlU3VtbWFyeVJlcXVlc3QSEgoKY2FzY2FkZV9pZBgBIAEoCRI/CgdzdW1tYXJ5GAIgASgLMi4uZXhhLmpldHNraV9jb3J0ZXhfcGIuQ2FzY2FkZVRyYWplY3RvcnlTdW1tYXJ5IhwKGkpldGJveFdyaXRlU3VtbWFyeVJlc3BvbnNlIjAKGkpldGJveERlbGV0ZVN1bW1hcnlSZXF1ZXN0EhIKCmNhc2NhZGVfaWQYASABKAkiHQobSmV0Ym94RGVsZXRlU3VtbWFyeVJlc3BvbnNlIl4KIUpldGJveFN1YnNjcmliZVRvU3VtbWFyaWVzUmVxdWVzdBIsCgdiYWNrZW5kGAIgASgOMhsuZXhhLnByb2plY3RfcGIuQmFja2VuZFR5cGVKBAgBEAJSBWNsb3VkIu8BCiJKZXRib3hTdWJzY3JpYmVUb1N1bW1hcmllc1Jlc3BvbnNlElgKB3VwZGF0ZXMYASADKAsyRy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkpldGJveFN1YnNjcmliZVRvU3VtbWFyaWVzUmVzcG9uc2UuVXBkYXRlc0VudHJ5Eg8KB2RlbGV0ZXMYAiADKAkaXgoMVXBkYXRlc0VudHJ5EgsKA2tleRgBIAEoCRI9CgV2YWx1ZRgCIAEoCzIuLmV4YS5qZXRza2lfY29ydGV4X3BiLkNhc2NhZGVUcmFqZWN0b3J5U3VtbWFyeToCOAEiigEKC0djZXJ0U3RhdHVzEg0KBXZhbGlkGAEgASgIEg0KBWVycm9yGAIgASgJEi4KCmV4cGlyZXNfYXQYAyABKAsyGi5nb29nbGUucHJvdG9idWYuVGltZXN0YW1wEi0KCWlzc3VlZF9hdBgEIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXAiKwoLT0F1dGhTdGF0dXMSDQoFdmFsaWQYASABKAgSDQoFZXJyb3IYAiABKAkiJAoiSmV0Ym94U3Vic2NyaWJlVG9HY2VydFN0YXRlUmVxdWVzdCJgCiNKZXRib3hTdWJzY3JpYmVUb0djZXJ0U3RhdGVSZXNwb25zZRI5CgxnY2VydF9zdGF0dXMYASABKAsyIy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdjZXJ0U3RhdHVzIiQKIkpldGJveFN1YnNjcmliZVRvT0F1dGhTdGF0ZVJlcXVlc3QiYAojSmV0Ym94U3Vic2NyaWJlVG9PQXV0aFN0YXRlUmVzcG9uc2USOQoMb2F1dGhfc3RhdHVzGAEgASgLMiMuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5PQXV0aFN0YXR1cyKbAQoSU2VhcmNoRmlsZXNSZXF1ZXN0Eg0KBXF1ZXJ5GAEgASgJEhUKDXdvcmtzcGFjZV91cmkYAiABKAkSEwoLbWF4X3Jlc3VsdHMYAyABKAUSGwoTaW5jbHVkZV9kaXJlY3RvcmllcxgEIAEoCBIUCgxjYW5jZWxfdG9rZW4YBSABKAQSFwoPY29udmVyc2F0aW9uX2lkGAYgASgJIkwKE1NlYXJjaEZpbGVzUmVzcG9uc2USNQoHcmVzdWx0cxgBIAMoCzIkLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5QYXRoU2NvcGVJdGVtIuYCChFTZWFyY2hDb2RlUmVxdWVzdBINCgVxdWVyeRgBIAEoCRIVCg13b3Jrc3BhY2VfdXJpGAIgASgJEhMKC21heF9yZXN1bHRzGAMgASgFEhUKDWxpbmVzX2NvbnRleHQYBCABKAUSFAoMY2FuY2VsX3Rva2VuGAUgASgEEhAKCGlzX3JlZ2V4GAYgASgIEkEKEGNhc2Vfc2Vuc2l0aXZpdHkYByABKA4yJy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNhc2VTZW5zaXRpdml0eRISCgp3aG9sZV93b3JkGAggASgIEhQKDHRhcmdldF9wYXRocxgJIAMoCRIVCg1pbmNsdWRlX2dsb2JzGAogAygJEhUKDWV4Y2x1ZGVfZ2xvYnMYCyADKAkSEwoLbWF4X2NvbHVtbnMYDSABKAUSFAoMZmlsZV9wYXR0ZXJuGA4gASgJEhEKCXJhd19xdWVyeRgPIAEoCCJPChJTZWFyY2hDb2RlUmVzcG9uc2USOQoHcmVzdWx0cxgBIAMoCzIoLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2VhcmNoQ29kZVJlc3VsdCJUChhTdHJlYW1TZWFyY2hDb2RlUmVzcG9uc2USOAoGcmVzdWx0GAEgASgLMiguZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TZWFyY2hDb2RlUmVzdWx0IugCChBTZWFyY2hDb2RlUmVzdWx0EhQKDGFic29sdXRlX3VyaRgBIAEoCRJ0CiB3b3Jrc3BhY2VfdXJpc190b19yZWxhdGl2ZV9wYXRocxgCIAMoCzJKLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2VhcmNoQ29kZVJlc3VsdC5Xb3Jrc3BhY2VVcmlzVG9SZWxhdGl2ZVBhdGhzRW50cnkSEwoLbGluZV9udW1iZXIYAyABKAUSDwoHc25pcHBldBgEIAEoCRIXCg9tYXRjaF9zdGFydF9jb2wYBSABKAUSFQoNbWF0Y2hfZW5kX2NvbBgGIAEoBRIWCg5jb250ZXh0X2JlZm9yZRgHIAMoCRIVCg1jb250ZXh0X2FmdGVyGAggAygJGkMKIVdvcmtzcGFjZVVyaXNUb1JlbGF0aXZlUGF0aHNFbnRyeRILCgNrZXkYASABKAkSDQoFdmFsdWUYAiABKAk6AjgBIlMKGlNlYXJjaENvbnZlcnNhdGlvbnNGaWx0ZXJzEhUKDWFyY2hpdmVkX29ubHkYASABKAgSHgoWaW5jbHVkZV9zaWRlX3F1ZXN0aW9ucxgCIAEoCCJ/ChpTZWFyY2hDb252ZXJzYXRpb25zUmVxdWVzdBINCgVxdWVyeRgBIAEoCRINCgVsaW1pdBgCIAEoBRJDCgdmaWx0ZXJzGAMgASgLMjIuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TZWFyY2hDb252ZXJzYXRpb25zRmlsdGVycyJGChBTdHJpbmdNYXRjaFJhbmdlEhQKDHN0YXJ0X29mZnNldBgBIAEoBRIcChRlbmRfb2Zmc2V0X2V4Y2x1c2l2ZRgCIAEoBSKOBAoYQ29udmVyc2F0aW9uU2VhcmNoUmVzdWx0EhIKCmNhc2NhZGVfaWQYASABKAkSDQoFdGl0bGUYAiABKAkSFgoOd29ya3NwYWNlX25hbWUYAyABKAkSDwoHc25pcHBldBgEIAEoCRI2ChJsYXN0X21vZGlmaWVkX3RpbWUYBSABKAsyGi5nb29nbGUucHJvdG9idWYuVGltZXN0YW1wEhcKD25lZWRzX2F0dGVudGlvbhgGIAEoCBJEChJ0aXRsZV9tYXRjaF9yYW5nZXMYByADKAsyKC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlN0cmluZ01hdGNoUmFuZ2USRgoUc25pcHBldF9tYXRjaF9yYW5nZXMYCCADKAsyKC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlN0cmluZ01hdGNoUmFuZ2USOQoMbWF0Y2hfc291cmNlGAkgASgOMiMuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5NYXRjaFNvdXJjZRIQCghhcmNoaXZlZBgKIAEoCBIfChJtYXRjaGVkX3N0ZXBfaW5kZXgYCyABKAVIAIgBARIlChhzaWRlX3F1ZXN0aW9uX2Nhc2NhZGVfaWQYDCABKAlIAYgBAUIVChNfbWF0Y2hlZF9zdGVwX2luZGV4QhsKGV9zaWRlX3F1ZXN0aW9uX2Nhc2NhZGVfaWQiiAEKG1NlYXJjaENvbnZlcnNhdGlvbnNSZXNwb25zZRJBCgdyZXN1bHRzGAEgAygLMjAuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Db252ZXJzYXRpb25TZWFyY2hSZXN1bHQSEwoLaW5kZXhfc3RhbGUYAiABKAgSEQoJZGlza19mdWxsGAMgASgIIkcKIkdlbmVyYXRlU2tpbGxJbnN0YWxsYXRpb25DTFJlcXVlc3QSEwoLc2tpbGxfcGF0aHMYASADKAkSDAoEbGRhcBgCIAEoCSJICiNHZW5lcmF0ZVNraWxsSW5zdGFsbGF0aW9uQ0xSZXNwb25zZRIRCgljbF9udW1iZXIYASABKAMSDgoGY2xfdXJsGAIgASgJImMKJlNlYXJjaE1hcmtldHBsYWNlQ3VzdG9taXphdGlvbnNSZXF1ZXN0Eg0KBXF1ZXJ5GAEgASgJEhEKCXBhZ2Vfc2l6ZRgCIAEoBRIXCg9leHRlbnNpb25fdHlwZXMYAyADKAkibAonU2VhcmNoTWFya2V0cGxhY2VDdXN0b21pemF0aW9uc1Jlc3BvbnNlEi8KCmV4dGVuc2lvbnMYASADKAsyGy5leGEuY29ydGV4X3BiLldvcmtmbG93U3BlYxIQCghoYXNfbW9yZRgCIAEoCCI2ChtHZXRBZ2VudFRlYW1NZXRhZGF0YVJlcXVlc3QSFwoPcHJvamVjdF9kaXJfdXJpGAEgASgJIrwBCg1BZ2VudEluc3RhbmNlEgwKBG5hbWUYASABKAkSFQoNbG9nX2ZpbGVfcGF0aBgCIAEoCRIcChRsYXRlc3RfdHJhamVjdG9yeV9pZBgDIAEoCRIZChFsYXRlc3RfY2FzY2FkZV9pZBgEIAEoCRI4ChRsYXN0X3N0ZXBfdXBkYXRlZF9hdBgFIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXASEwoLZGVzY3JpcHRpb24YBiABKAkiSAoNQWdlbnRUZWFtVGFzaxIKCgJpZBgBIAEoCRIUCgxpc19jb21wbGV0ZWQYAiABKAgSFQoNdGFza19maWxlX3VyaRgDIAEoCSKLAQocR2V0QWdlbnRUZWFtTWV0YWRhdGFSZXNwb25zZRI1CgZhZ2VudHMYASADKAsyJS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkFnZW50SW5zdGFuY2USNAoFdGFza3MYAiADKAsyJS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkFnZW50VGVhbVRhc2siXgoeR2V0Q29kZUZyZXF1ZW5jeUZvclJlcG9SZXF1ZXN0EhAKCHJlcG9fdXJpGAEgASgJEg4KBmJyYW5jaBgCIAEoCRIaChJtaW51dGVzX3Blcl9idWNrZXQYAyABKAUiwgEKE0NvZGVGcmVxdWVuY3lSZWNvcmQSEwoLbnVtX2NvbW1pdHMYASABKAUSEwoLbGluZXNfYWRkZWQYAiABKAUSFQoNbGluZXNfZGVsZXRlZBgDIAEoBRI1ChFyZWNvcmRfc3RhcnRfdGltZRgEIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXASMwoPcmVjb3JkX2VuZF90aW1lGAUgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcCJmCh9HZXRDb2RlRnJlcXVlbmN5Rm9yUmVwb1Jlc3BvbnNlEkMKDmNvZGVfZnJlcXVlbmN5GAEgAygLMisuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Db2RlRnJlcXVlbmN5UmVjb3JkIrMDChdGb3JrQ29udmVyc2F0aW9uUmVxdWVzdBIZChFzb3VyY2VfY2FzY2FkZV9pZBgBIAEoCRIaChJmb3JrX2F0X3N0ZXBfaW5kZXgYAiABKAUSQQoVdGFyZ2V0X2Zvcmtfd29ya3NwYWNlGAMgASgOMiIuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Gb3JrVGFyZ2V0Eh0KFXNvdXJjZV93b3Jrc3BhY2VfdXJpcxgEIAMoCRI1CgVpdGVtcxgFIAMoCzImLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5UZXh0T3JTY29wZUl0ZW0SKwoFbWVkaWEYBiADKAsyHC5leGEuY29kZWl1bV9jb21tb25fcGIuTWVkaWESPQoVYWdlbnRfc2NyaXB0X292ZXJyaWRlGAcgASgLMh4uZXhhLmNvcnRleF9wYi5BZ2VudFNjcmlwdEl0ZW0SSQoOcmVmZXJlbmNlX3R5cGUYCCABKA4yLC5leGEuY29ydGV4X3BiLkNvcnRleFRyYWplY3RvcnlSZWZlcmVuY2VUeXBlSACIAQFCEQoPX3JlZmVyZW5jZV90eXBlIs0BChhGb3JrQ29udmVyc2F0aW9uUmVzcG9uc2USFgoObmV3X2Nhc2NhZGVfaWQYASABKAkSGQoRbmV3X3dvcmtzcGFjZV91cmkYAiABKAkSGgoSbmV3X3dvcmtzcGFjZV9uYW1lGAMgASgJEhwKFGZvcmtlZF9hdF9zdGVwX2luZGV4GAQgASgFEhYKDm5ld19wcm9qZWN0X2lkGAUgASgJEhoKEm5ld19lbnZpcm9ubWVudF9pZBgGIAEoCRIQCgh3YXJuaW5ncxgHIAMoCSK2AQoXU2VuZEFnZW50TWVzc2FnZVJlcXVlc3QSDwoHY29udGVudBgBIAEoCRIRCglyZWNpcGllbnQYAiABKAkSEQoJc2VuZGVyX2lkGAMgASgJEjYKD3NvdXJjZV9tZXRhZGF0YRgEIAEoCzIdLmV4YS5jb3J0ZXhfcGIuU291cmNlTWV0YWRhdGESGgoNZGlzcGxheV90aXRsZRgFIAEoCUgAiAEBQhAKDl9kaXNwbGF5X3RpdGxlIhoKGFNlbmRBZ2VudE1lc3NhZ2VSZXNwb25zZSJCChlEZWxldGVBZ2VudE1lc3NhZ2VSZXF1ZXN0EhIKCm1lc3NhZ2VfaWQYASABKAkSEQoJcmVjaXBpZW50GAIgASgJIhwKGkRlbGV0ZUFnZW50TWVzc2FnZVJlc3BvbnNlInMKGVJlY29yZFNpZGVjYXJFdmVudFJlcXVlc3QSEgoKc2lkZWNhcl9pZBgBIAEoCRIzCgdwYXlsb2FkGAIgASgLMiIuZXhhLmNvcnRleF9wYi5TaWRlY2FyRXZlbnRQYXlsb2FkEg0KBWVycm9yGAMgASgJIhwKGlJlY29yZFNpZGVjYXJFdmVudFJlc3BvbnNlIhQKEkdldFNpZGVjYXJzUmVxdWVzdCJJChNHZXRTaWRlY2Fyc1Jlc3BvbnNlEjIKCHNpZGVjYXJzGAEgAygLMiAuZXhhLmNvcnRleF9wYi5TaWRlY2FyU3RhdHVzSW5mbyIcChpTdWJzY3JpYmVUb1NpZGVjYXJzUmVxdWVzdCJRChtTdWJzY3JpYmVUb1NpZGVjYXJzUmVzcG9uc2USMgoIc2lkZWNhcnMYASADKAsyIC5leGEuY29ydGV4X3BiLlNpZGVjYXJTdGF0dXNJbmZvIi0KF0dldFNpZGVjYXJFdmVudHNSZXF1ZXN0EhIKCnNpZGVjYXJfaWQYASABKAkiRwoYR2V0U2lkZWNhckV2ZW50c1Jlc3BvbnNlEisKBmV2ZW50cxgBIAMoCzIbLmV4YS5jb3J0ZXhfcGIuU2lkZWNhckV2ZW50IlUKFUdldFNpZGVjYXJMb2dzUmVxdWVzdBISCgpzaWRlY2FyX2lkGAEgASgJEhIKCnRhaWxfbGluZXMYAiABKAUSFAoMbG9nX2ZpbGVuYW1lGAMgASgJIiYKFkdldFNpZGVjYXJMb2dzUmVzcG9uc2USDAoEbG9ncxgBIAEoCSIwChpMaXN0U2lkZWNhckxvZ0ZpbGVzUmVxdWVzdBISCgpzaWRlY2FyX2lkGAEgASgJIjQKG0xpc3RTaWRlY2FyTG9nRmlsZXNSZXNwb25zZRIVCg1sb2dfZmlsZW5hbWVzGAEgAygJItMCChRNYW5hZ2VTaWRlY2FyUmVxdWVzdBISCgpzaWRlY2FyX2lkGAEgASgJEjUKBmFjdGlvbhgCIAEoDjIlLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2lkZWNhckFjdGlvbhIsCgZjb25maWcYAyABKAsyHC5leGEuY29ydGV4X3BiLlNpZGVjYXJDb25maWcSFgoKcHJvamVjdF9pZBgEIAEoCUICGAESGAoMYWxsX3Byb2plY3RzGAUgASgIQgIYARJZCg9hcmd1bWVudF92YWx1ZXMYBiADKAsyQC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLk1hbmFnZVNpZGVjYXJSZXF1ZXN0LkFyZ3VtZW50VmFsdWVzRW50cnkaNQoTQXJndW1lbnRWYWx1ZXNFbnRyeRILCgNrZXkYASABKAkSDQoFdmFsdWUYAiABKAk6AjgBIsoBChtSZXNvbHZlU2lkZWNhckNvbmZpZ1JlcXVlc3QSEgoKc2lkZWNhcl9pZBgBIAEoCRJgCg9hcmd1bWVudF92YWx1ZXMYAiADKAsyRy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlc29sdmVTaWRlY2FyQ29uZmlnUmVxdWVzdC5Bcmd1bWVudFZhbHVlc0VudHJ5GjUKE0FyZ3VtZW50VmFsdWVzRW50cnkSCwoDa2V5GAEgASgJEg0KBXZhbHVlGAIgASgJOgI4ASJVChxSZXNvbHZlU2lkZWNhckNvbmZpZ1Jlc3BvbnNlEjUKD3Jlc29sdmVkX2NvbmZpZxgBIAEoCzIcLmV4YS5jb3J0ZXhfcGIuU2lkZWNhckNvbmZpZyIXChVNYW5hZ2VTaWRlY2FyUmVzcG9uc2UiSQoZTGlzdFRyaWdnZXJPcHRpb25zUmVxdWVzdBIsCgdiYWNrZW5kGAEgASgOMhsuZXhhLnByb2plY3RfcGIuQmFja2VuZFR5cGUiVwoaTGlzdFRyaWdnZXJPcHRpb25zUmVzcG9uc2USOQoHb3B0aW9ucxgBIAMoCzIoLmV4YS5yZW1vdGVfYWdlbnRfcHJveHlfcGIuVHJpZ2dlck9wdGlvbiJqChNMaXN0VHJpZ2dlcnNSZXF1ZXN0EiwKB2JhY2tlbmQYASABKA4yGy5leGEucHJvamVjdF9wYi5CYWNrZW5kVHlwZRIRCglwYWdlX3NpemUYAiABKAUSEgoKcGFnZV90b2tlbhgDIAEoCSJrChRMaXN0VHJpZ2dlcnNSZXNwb25zZRI6Cgh0cmlnZ2VycxgBIAMoCzIoLmV4YS5yZW1vdGVfYWdlbnRfcHJveHlfcGIuUmVtb3RlVHJpZ2dlchIXCg9uZXh0X3BhZ2VfdG9rZW4YAiABKAkifwoUQ3JlYXRlVHJpZ2dlclJlcXVlc3QSLAoHYmFja2VuZBgBIAEoDjIbLmV4YS5wcm9qZWN0X3BiLkJhY2tlbmRUeXBlEjkKB3RyaWdnZXIYAiABKAsyKC5leGEucmVtb3RlX2FnZW50X3Byb3h5X3BiLlJlbW90ZVRyaWdnZXIiUgoVQ3JlYXRlVHJpZ2dlclJlc3BvbnNlEjkKB3RyaWdnZXIYASABKAsyKC5leGEucmVtb3RlX2FnZW50X3Byb3h5X3BiLlJlbW90ZVRyaWdnZXIilAEKFFVwZGF0ZVRyaWdnZXJSZXF1ZXN0EiwKB2JhY2tlbmQYASABKA4yGy5leGEucHJvamVjdF9wYi5CYWNrZW5kVHlwZRI5Cgd0cmlnZ2VyGAIgASgLMiguZXhhLnJlbW90ZV9hZ2VudF9wcm94eV9wYi5SZW1vdGVUcmlnZ2VyEhMKC3VwZGF0ZV9tYXNrGAMgAygJIlIKFVVwZGF0ZVRyaWdnZXJSZXNwb25zZRI5Cgd0cmlnZ2VyGAEgASgLMiguZXhhLnJlbW90ZV9hZ2VudF9wcm94eV9wYi5SZW1vdGVUcmlnZ2VyIlgKFERlbGV0ZVRyaWdnZXJSZXF1ZXN0EiwKB2JhY2tlbmQYASABKA4yGy5leGEucHJvamVjdF9wYi5CYWNrZW5kVHlwZRISCgp0cmlnZ2VyX2lkGAIgASgJIhcKFURlbGV0ZVRyaWdnZXJSZXNwb25zZSJVChFSdW5UcmlnZ2VyUmVxdWVzdBIsCgdiYWNrZW5kGAEgASgOMhsuZXhhLnByb2plY3RfcGIuQmFja2VuZFR5cGUSEgoKdHJpZ2dlcl9pZBgCIAEoCSIUChJSdW5UcmlnZ2VyUmVzcG9uc2UiRwoXTGlzdEVudmlyb25tZW50c1JlcXVlc3QSLAoHYmFja2VuZBgBIAEoDjIbLmV4YS5wcm9qZWN0X3BiLkJhY2tlbmRUeXBlIlwKGExpc3RFbnZpcm9ubWVudHNSZXNwb25zZRJACgxlbnZpcm9ubWVudHMYASADKAsyKi5leGEucmVtb3RlX2FnZW50X3Byb3h5X3BiLkVudmlyb25tZW50SW5mbyJIChhEZWxldGVBbGxVc2VyRGF0YVJlcXVlc3QSLAoHYmFja2VuZBgBIAEoDjIbLmV4YS5wcm9qZWN0X3BiLkJhY2tlbmRUeXBlIhsKGURlbGV0ZUFsbFVzZXJEYXRhUmVzcG9uc2UiUAogR2V0VXNlckRhdGFEZWxldGlvblN0YXR1c1JlcXVlc3QSLAoHYmFja2VuZBgBIAEoDjIbLmV4YS5wcm9qZWN0X3BiLkJhY2tlbmRUeXBlIroBCiFHZXRVc2VyRGF0YURlbGV0aW9uU3RhdHVzUmVzcG9uc2USTgoFc3RhdGUYASABKA4yPy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFVzZXJEYXRhRGVsZXRpb25TdGF0dXNSZXNwb25zZS5TdGF0ZSJFCgVTdGF0ZRIVChFTVEFURV9VTlNQRUNJRklFRBAAEg4KClNUQVRFX05PTkUQARIVChFTVEFURV9JTl9QUk9HUkVTUxACIvkBCh5TdGFydEF1ZGlvVHJhbnNjcmlwdGlvblJlcXVlc3QSEQoJbWltZV90eXBlGAEgASgJEg0KBW1vZGVsGAIgASgJEhcKD3ByZV9jdXJzb3JfdGV4dBgDIAEoCRIYChBwb3N0X2N1cnNvcl90ZXh0GAQgASgJEhIKCmNhc2NhZGVfaWQYBSABKAkSEgoKY29udGludW91cxgGIAEoCBJCCgdjb250ZXh0GAcgAygLMjEuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5BdWRpb1RyYW5zY3JpcHRpb25Db250ZXh0EhYKDmxhbmd1YWdlX2NvZGVzGAggAygJIjkKGUF1ZGlvVHJhbnNjcmlwdGlvbkNvbnRleHQSDgoGdGFyZ2V0GAEgASgJEgwKBHRleHQYAiABKAki7wEKIFN0cmVhbUF1ZGlvVHJhbnNjcmlwdGlvblJlc3BvbnNlEjkKBXJlYWR5GAEgASgLMiguZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5BdWRpb1N0cmVhbVJlYWR5SAASRAoNdHJhbnNjcmlwdGlvbhgCIAEoCzIrLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuVHJhbnNjcmlwdGlvblVwZGF0ZUgAEj8KCGNvbXBsZXRlGAMgASgLMisuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5BdWRpb1N0cmVhbUNvbXBsZXRlSABCCQoHbWVzc2FnZSImChBBdWRpb1N0cmVhbVJlYWR5EhIKCnNlc3Npb25faWQYASABKAkiNQoTVHJhbnNjcmlwdGlvblVwZGF0ZRIMCgR0ZXh0GAEgASgJEhAKCGlzX2ZpbmFsGAIgASgIIhUKE0F1ZGlvU3RyZWFtQ29tcGxldGUiUgoVU2VuZEF1ZGlvQ2h1bmtSZXF1ZXN0EhIKCnNlc3Npb25faWQYASABKAkSDAoEZGF0YRgCIAEoDBIXCg9zZXF1ZW5jZV9udW1iZXIYAyABKA0iGAoWU2VuZEF1ZGlvQ2h1bmtSZXNwb25zZSJoChZFbmRBdWRpb1Nlc3Npb25SZXF1ZXN0EhIKCnNlc3Npb25faWQYASABKAkSIQoUbGFzdF9zZXF1ZW5jZV9udW1iZXIYAiABKA1IAIgBAUIXChVfbGFzdF9zZXF1ZW5jZV9udW1iZXIiGQoXRW5kQXVkaW9TZXNzaW9uUmVzcG9uc2UiKgoVU3RhcnROYXJyYXRpb25SZXF1ZXN0EhEKCXVzZXJfdGV4dBgBIAEoCSLaAQoXU3RyZWFtTmFycmF0aW9uUmVzcG9uc2USNwoFcmVhZHkYASABKAsyJi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLk5hcnJhdGlvblJlYWR5SAASPAoFYXVkaW8YAiABKAsyKy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLk5hcnJhdGlvbkF1ZGlvQ2h1bmtIABI9Cghjb21wbGV0ZRgDIAEoCzIpLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuTmFycmF0aW9uQ29tcGxldGVIAEIJCgdtZXNzYWdlIiQKDk5hcnJhdGlvblJlYWR5EhIKCnNlc3Npb25faWQYASABKAkiNgoTTmFycmF0aW9uQXVkaW9DaHVuaxIMCgRkYXRhGAEgASgMEhEKCW1pbWVfdHlwZRgCIAEoCSITChFOYXJyYXRpb25Db21wbGV0ZSJhChhTZW5kTmFycmF0aW9uVHVyblJlcXVlc3QSEgoKc2Vzc2lvbl9pZBgBIAEoCRIMCgR0ZXh0GAIgASgJEgwKBHJvbGUYAyABKAkSFQoNdHVybl9jb21wbGV0ZRgEIAEoCCIbChlTZW5kTmFycmF0aW9uVHVyblJlc3BvbnNlIikKE0VuZE5hcnJhdGlvblJlcXVlc3QSEgoKc2Vzc2lvbl9pZBgBIAEoCSIWChRFbmROYXJyYXRpb25SZXNwb25zZSJnChlHZXRJbnB1dENvbXBsZXRpb25SZXF1ZXN0EhUKDWNvbXBsZXRpb25faWQYASABKAkSEgoKY2FzY2FkZV9pZBgEIAEoCRIPCgdjb250ZW50GAIgASgJEg4KBmN1cnNvchgDIAEoBSJyChpHZXRJbnB1dENvbXBsZXRpb25SZXNwb25zZRIVCg1jb21wbGV0aW9uX2lkGAEgASgJEhQKDHN0YXJ0X29mZnNldBgCIAEoBRISCgplbmRfb2Zmc2V0GAMgASgFEhMKC3JlcGxhY2VtZW50GAQgASgJIqYBCiJTZW5kSW5wdXRDb21wbGV0aW9uRmVlZGJhY2tSZXF1ZXN0EhUKDWNvbXBsZXRpb25faWQYASABKAkSPAoIZmVlZGJhY2sYAiABKA4yKi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNvbXBsZXRpb25GZWVkYmFjaxITCgtkdXJhdGlvbl9tcxgDIAEoAxIWCg5vdXRwdXRfdGV4dF9pZBgEIAEoCSIlCiNTZW5kSW5wdXRDb21wbGV0aW9uRmVlZGJhY2tSZXNwb25zZSIeChhHZXRLbm93bGVkZ2VJdGVtc1JlcXVlc3Q6AhgBIoUBCg1Lbm93bGVkZ2VJdGVtEhAKCGRpcl9uYW1lGAEgASgJEg8KB2Rpcl91cmkYAiABKAkSFAoMbWV0YWRhdGFfdXJpGAMgASgJEhkKEW1ldGFkYXRhX2NvbnRlbnRzGAQgASgJEhwKFGFydGlmYWN0X3NvdXJjZV91cmlzGAUgAygJOgIYASJVChlHZXRLbm93bGVkZ2VJdGVtc1Jlc3BvbnNlEjQKBWl0ZW1zGAEgAygLMiUuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Lbm93bGVkZ2VJdGVtOgIYASKbAQoUQ3JlYXRlUHJvamVjdFJlcXVlc3QSKAoHcHJvamVjdBgBIAEoCzIXLmV4YS5wcm9qZWN0X3BiLlByb2plY3QSLAoHYmFja2VuZBgCIAEoDjIbLmV4YS5wcm9qZWN0X3BiLkJhY2tlbmRUeXBlEisKBWZpbGVzGAMgAygLMhwuZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1lZGlhIhcKFUNyZWF0ZVByb2plY3RSZXNwb25zZSJlChNDb2dXb3Jrc3BhY2VPcHRpb25zEhYKCXJlcG9fbmFtZRgBIAEoCUgAiAEBEhgKC2JyYW5jaF9uYW1lGAIgASgJSAGIAQFCDAoKX3JlcG9fbmFtZUIOCgxfYnJhbmNoX25hbWUiowIKGUNyZWF0ZU1hZ2ljUHJvamVjdFJlcXVlc3QSNQoFaXRlbXMYASADKAsyJi5leGEuY29kZWl1bV9jb21tb25fcGIuVGV4dE9yU2NvcGVJdGVtEisKBW1lZGlhGAIgAygLMhwuZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1lZGlhEhIKCnByb2plY3RfaWQYAyABKAkSKgoIdmNzX3R5cGUYBCABKA4yEy5leGEudmNzX3BiLlZjc1R5cGVIAIgBARJFCgtjb2dfb3B0aW9ucxgFIAEoCzIrLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQ29nV29ya3NwYWNlT3B0aW9uc0gBiAEBQgsKCV92Y3NfdHlwZUIOCgxfY29nX29wdGlvbnMiMAoaQ3JlYXRlTWFnaWNQcm9qZWN0UmVzcG9uc2USEgoKcHJvamVjdF9pZBgBIAEoCSIeChxHZXRQZXJtaXNzaW9uU2V0dGluZ3NSZXF1ZXN0IvoBCh1HZXRQZXJtaXNzaW9uU2V0dGluZ3NSZXNwb25zZRJDCg1nbG9iYWxfcHJlc2V0GAEgASgOMiwuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkFnZW50UGVybWlzc2lvblByZXNldBJOChtnbG9iYWxfYXJ0aWZhY3RfcmV2aWV3X21vZGUYAiABKA4yKS5leGEuY29kZWl1bV9jb21tb25fcGIuQXJ0aWZhY3RSZXZpZXdNb2RlEkQKDWdsb2JhbF9ncmFudHMYAyABKAsyLS5leGEuY29kZWl1bV9jb21tb25fcGIuUGVybWlzc2lvbkdyYW50c0NvbmZpZyLnAQofVXBkYXRlUGVybWlzc2lvblNldHRpbmdzUmVxdWVzdBI8CgZwcmVzZXQYASABKA4yLC5leGEuY29kZWl1bV9jb21tb25fcGIuQWdlbnRQZXJtaXNzaW9uUHJlc2V0EkcKFGFydGlmYWN0X3Jldmlld19tb2RlGAIgASgOMikuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkFydGlmYWN0UmV2aWV3TW9kZRI9CgZncmFudHMYAyABKAsyLS5leGEuY29kZWl1bV9jb21tb25fcGIuUGVybWlzc2lvbkdyYW50c0NvbmZpZyIiCiBVcGRhdGVQZXJtaXNzaW9uU2V0dGluZ3NSZXNwb25zZSJ9ChRVcGRhdGVQcm9qZWN0UmVxdWVzdBIoCgdwcm9qZWN0GAEgASgLMhcuZXhhLnByb2plY3RfcGIuUHJvamVjdBIrCgVmaWxlcxgCIAMoCzIcLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NZWRpYRIOCgZyZW5hbWUYAyABKAgiFwoVVXBkYXRlUHJvamVjdFJlc3BvbnNlIkwKHExpc3RSZXNvdXJjZVByb3ZpZGVyc1JlcXVlc3QSLAoHYmFja2VuZBgBIAEoDjIbLmV4YS5wcm9qZWN0X3BiLkJhY2tlbmRUeXBlImMKHUxpc3RSZXNvdXJjZVByb3ZpZGVyc1Jlc3BvbnNlEkIKCXByb3ZpZGVycxgBIAMoCzIvLmV4YS5yZW1vdGVfYWdlbnRfcHJveHlfcGIuUmVzb3VyY2VQcm92aWRlckluZm8iWwodTGlzdEF2YWlsYWJsZVJlc291cmNlc1JlcXVlc3QSLAoHYmFja2VuZBgBIAEoDjIbLmV4YS5wcm9qZWN0X3BiLkJhY2tlbmRUeXBlEgwKBHR5cGUYAiABKAkiiAEKHkxpc3RBdmFpbGFibGVSZXNvdXJjZXNSZXNwb25zZRIxCglyZXNvdXJjZXMYASADKAsyHi5leGEucHJvamVjdF9wYi5SZW1vdGVSZXNvdXJjZRIaChJvYXV0aF9hY2Nlc3NfdG9rZW4YAiABKAkSFwoPb2F1dGhfY2xpZW50X2lkGAMgASgJInYKGExpc3RSZW1vdGVQbHVnaW5zUmVxdWVzdBIsCgdiYWNrZW5kGAEgASgOMhsuZXhhLnByb2plY3RfcGIuQmFja2VuZFR5cGUSGgoNcmV0dXJuX3RvX2FwcBgCIAEoCUgAiAEBQhAKDl9yZXR1cm5fdG9fYXBwIlMKGUxpc3RSZW1vdGVQbHVnaW5zUmVzcG9uc2USNgoHcGx1Z2lucxgBIAMoCzIlLmV4YS5yZW1vdGVfYWdlbnRfcHJveHlfcGIuUGx1Z2luSW5mbyJxCh1EaXNjb25uZWN0UmVtb3RlUGx1Z2luUmVxdWVzdBIsCgdiYWNrZW5kGAEgASgOMhsuZXhhLnByb2plY3RfcGIuQmFja2VuZFR5cGUSEQoJcGx1Z2luX2lkGAIgASgJEg8KB2FjY291bnQYAyABKAkiIAoeRGlzY29ubmVjdFJlbW90ZVBsdWdpblJlc3BvbnNlIiIKFERlbGV0ZVByb2plY3RSZXF1ZXN0EgoKAmlkGAEgASgJIhcKFURlbGV0ZVByb2plY3RSZXNwb25zZSJLChtQcm9qZWN0VXBkYXRlc1N0cmVhbVJlcXVlc3QSLAoHYmFja2VuZBgBIAEoDjIbLmV4YS5wcm9qZWN0X3BiLkJhY2tlbmRUeXBlIoMBChxQcm9qZWN0VXBkYXRlc1N0cmVhbVJlc3BvbnNlEjsKDHByb2plY3RfbGlzdBgBIAEoCzIjLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUHJvamVjdExpc3RIABIcChJwcm9qZWN0X3VwZGF0ZWRfaWQYAiABKAlIAEIICgZ1cGRhdGUiIgoLUHJvamVjdExpc3QSEwoLcHJvamVjdF9pZHMYASADKAkiIAoSUmVhZFByb2plY3RSZXF1ZXN0EgoKAmlkGAEgASgJInEKE1JlYWRQcm9qZWN0UmVzcG9uc2USKAoHcHJvamVjdBgBIAEoCzIXLmV4YS5wcm9qZWN0X3BiLlByb2plY3QSGQoRbm90X2ZvdW5kX29uX2Rpc2sYAiABKAgSFQoNZXJyb3JfbWVzc2FnZRgDIAEoCSIiChNSZWFkUHJvamVjdHNSZXF1ZXN0EgsKA2lkcxgBIAMoCSL7AQoUUmVhZFByb2plY3RzUmVzcG9uc2USKQoIcHJvamVjdHMYASADKAsyFy5leGEucHJvamVjdF9wYi5Qcm9qZWN0EhUKDW5vdF9mb3VuZF9pZHMYAiADKAkSEgoKZmFpbGVkX2lkcxgDIAMoCRJXCg5lcnJvcl9tZXNzYWdlcxgEIAMoCzI/LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVhZFByb2plY3RzUmVzcG9uc2UuRXJyb3JNZXNzYWdlc0VudHJ5GjQKEkVycm9yTWVzc2FnZXNFbnRyeRILCgNrZXkYASABKAkSDQoFdmFsdWUYAiABKAk6AjgBIkMKE0xpc3RQcm9qZWN0c1JlcXVlc3QSLAoHYmFja2VuZBgBIAEoDjIbLmV4YS5wcm9qZWN0X3BiLkJhY2tlbmRUeXBlIisKFExpc3RQcm9qZWN0c1Jlc3BvbnNlEhMKC3Byb2plY3RfaWRzGAEgAygJIpwBCh5HZW5lcmF0ZUVudmlyb25tZW50TmFtZVJlcXVlc3QSNQoFaXRlbXMYASADKAsyJi5leGEuY29kZWl1bV9jb21tb25fcGIuVGV4dE9yU2NvcGVJdGVtEisKBW1lZGlhGAIgAygLMhwuZXhhLmNvZGVpdW1fY29tbW9uX3BiLk1lZGlhEhYKDmV4aXN0aW5nX25hbWVzGAMgAygJIi8KH0dlbmVyYXRlRW52aXJvbm1lbnROYW1lUmVzcG9uc2USDAoEbmFtZRgBIAEoCSJmCh5BZGRFbnZpcm9ubWVudFRvUHJvamVjdFJlcXVlc3QSEgoKcHJvamVjdF9pZBgBIAEoCRIwCgtlbnZpcm9ubWVudBgCIAEoCzIbLmV4YS5wcm9qZWN0X3BiLkVudmlyb25tZW50IiEKH0FkZEVudmlyb25tZW50VG9Qcm9qZWN0UmVzcG9uc2UiWwoRRm9sZGVyVHJ1c3RTdGF0dXMSEgoKZm9sZGVyX3VyaRgBIAEoCRIMCgRwYXRoGAIgASgJEg8KB3RydXN0ZWQYAyABKAgSEwoLdHJ1c3RlZF92aWEYBCADKAkihwEKElByb2plY3RUcnVzdFN0YXR1cxIaChJpc19wcm9qZWN0X3RydXN0ZWQYASABKAgSGQoRaGFzX2Jsb2NrZWRfaXRlbXMYAiABKAgSOgoHZm9sZGVycxgDIAMoCzIpLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRm9sZGVyVHJ1c3RTdGF0dXMiMgocR2V0UHJvamVjdFRydXN0U3RhdHVzUmVxdWVzdBISCgpwcm9qZWN0X2lkGAEgASgJIlsKHUdldFByb2plY3RUcnVzdFN0YXR1c1Jlc3BvbnNlEjoKBnN0YXR1cxgBIAEoCzIqLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUHJvamVjdFRydXN0U3RhdHVzIk4KGFNldFdvcmtzcGFjZVRydXN0UmVxdWVzdBINCgVwYXRocxgBIAMoCRIPCgd0cnVzdGVkGAIgASgIEhIKCnByb2plY3RfaWQYAyABKAkiVwoZU2V0V29ya3NwYWNlVHJ1c3RSZXNwb25zZRI6CgZzdGF0dXMYASABKAsyKi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlByb2plY3RUcnVzdFN0YXR1cyIWChRHZXRBdXRoU3RhdHVzUmVxdWVzdCJRCgxUb3NFcnJvckluZm8SEwoHbWVzc2FnZRgBIAEoCUICGAESEgoKYXBwZWFsX3VybBgCIAEoCRIYChBhcHBlYWxfbGlua190ZXh0GAMgASgJIj4KDkluZWxpZ2libGVJbmZvEhIKBnJlYXNvbhgBIAEoCUICGAESGAoQdmVyaWZpY2F0aW9uX3VybBgCIAEoCSIwChRWZXJpZmljYXRpb25SZXF1aXJlZBIYChB2ZXJpZmljYXRpb25fdXJsGAEgASgJIigKFEhlYWRsZXNzQXV0aFJlcXVpcmVkEhAKCGF1dGhfdXJsGAEgASgJIiIKDEdlbmVyYWxFcnJvchISCgZyZWFzb24YASABKAlCAhgBIhsKE1Byb2plY3RSZXF1aXJlZEluZm9KBAgBEAIiwgcKCkF1dGhSZXN1bHQSFgoOaGFzX3ZhbGlkX2F1dGgYASABKAgSEgoKdWlfbWVzc2FnZRgCIAEoCRISCgppc19nY3BfdG9zGAogASgIEhIKCnByb2plY3RfaWQYCyABKAkSEAoIbG9jYXRpb24YDCABKAkSPAoKaW5lbGlnaWJsZRgDIAEoCzImLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuSW5lbGlnaWJsZUluZm9IABJNChV2ZXJpZmljYXRpb25fcmVxdWlyZWQYBCABKAsyLC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlZlcmlmaWNhdGlvblJlcXVpcmVkSAASPQoNdG9zX3Zpb2xhdGlvbhgFIAEoCzIkLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuVG9zRXJyb3JJbmZvSAASPQoNZ2VuZXJhbF9lcnJvchgGIAEoCzIkLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2VuZXJhbEVycm9ySAASRwoQcHJvamVjdF9yZXF1aXJlZBgHIAEoCzIrLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUHJvamVjdFJlcXVpcmVkSW5mb0gAEk4KFmhlYWRsZXNzX2F1dGhfcmVxdWlyZWQYCSABKAsyLC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkhlYWRsZXNzQXV0aFJlcXVpcmVkSAASRwoQbGljZW5zZV9yZXF1aXJlZBgNIAEoCzIrLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuTGljZW5zZVJlcXVpcmVkSW5mb0gAEhYKDmdyYW50ZWRfc2NvcGVzGAggAygJEhQKDHdpZl9wcm92aWRlchgOIAEoCRI+CglhdXRoX21vZGUYDyABKA4yKy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkF1dGhSZXN1bHQuQXV0aE1vZGUi3wEKCEF1dGhNb2RlEhkKFUFVVEhfTU9ERV9VTlNQRUNJRklFRBAAEh8KG0FVVEhfTU9ERV9QRVJTT05BTF9DT05TVU1FUhABEioKJkFVVEhfTU9ERV9CVVNJTkVTU19MSUNFTlNFRF9FTlRFUlBSSVNFEAISKwonQVVUSF9NT0RFX0JVU0lORVNTX0FHRU5UX1BMQVRGT1JNX1BBWUdPEAMSHAoYQVVUSF9NT0RFX0dFTUlOSV9BUElfS0VZEAQSIAocQVVUSF9NT0RFX0VOVEVSUFJJU0VfR0FURVdBWRAFQhEKD2ZhaWx1cmVfZGV0YWlscyJQChVHZXRBdXRoU3RhdHVzUmVzcG9uc2USNwoLYXV0aF9yZXN1bHQYASABKAsyIi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkF1dGhSZXN1bHQiTAoXTG9naW5XaXRoQnJvd3NlclJlcXVlc3QSEgoKaXNfZ2NwX3RvcxgBIAEoCBIZChFhZGRpdGlvbmFsX3Njb3BlcxgCIAMoCToCGAEiVwoYTG9naW5XaXRoQnJvd3NlclJlc3BvbnNlEjcKC2F1dGhfcmVzdWx0GAEgASgLMiIuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5BdXRoUmVzdWx0OgIYASJDCgxXaWZMb2dpbkluZm8SFQoNcHJvdmlkZXJfbmFtZRgBIAEoCRISCgVlbWFpbBgCIAEoCUgAiAEBQggKBl9lbWFpbCKyAQoMTG9naW5SZXF1ZXN0EhIKCmlzX2djcF90b3MYASABKAgSGQoRYWRkaXRpb25hbF9zY29wZXMYAiADKAkSHQoVZW5hYmxlX2J1c2luZXNzX2xvZ2luGAMgASgIEkEKDndpZl9sb2dpbl9pbmZvGAQgASgLMiQuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5XaWZMb2dpbkluZm9IAIgBAUIRCg9fd2lmX2xvZ2luX2luZm8iSAoNTG9naW5SZXNwb25zZRI3CgthdXRoX3Jlc3VsdBgBIAEoCzIiLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQXV0aFJlc3VsdCITChFBdXRoTG9nb3V0UmVxdWVzdCIUChJBdXRoTG9nb3V0UmVzcG9uc2UiGAoWR2V0TG9naW5TZXNzaW9uUmVxdWVzdCJzChdHZXRMb2dpblNlc3Npb25SZXNwb25zZRIOCgZhY3RpdmUYASABKAgSEAoIYXV0aF91cmwYAiABKAkSNgoEbW9kZRgDIAEoDjIoLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuTG9naW5TZXNzaW9uTW9kZSIUChJDYW5jZWxMb2dpblJlcXVlc3QiFQoTQ2FuY2VsTG9naW5SZXNwb25zZSI0ChxTd2l0Y2hMb2dpblRvQXV0aENvZGVSZXF1ZXN0EhQKDG9wZW5fYnJvd3NlchgBIAEoCCJ5Ch1Td2l0Y2hMb2dpblRvQXV0aENvZGVSZXNwb25zZRIOCgZhY3RpdmUYASABKAgSEAoIYXV0aF91cmwYAiABKAkSNgoEbW9kZRgDIAEoDjIoLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuTG9naW5TZXNzaW9uTW9kZSIqChpTdWJtaXRMb2dpbkF1dGhDb2RlUmVxdWVzdBIMCgRjb2RlGAEgASgJIkQKG1N1Ym1pdExvZ2luQXV0aENvZGVSZXNwb25zZRIQCghhY2NlcHRlZBgBIAEoCBITCgtyZXRyeV9lcnJvchgCIAEoCSIVChNIYXNBdXRoVG9rZW5SZXF1ZXN0InkKFEhhc0F1dGhUb2tlblJlc3BvbnNlEhEKCWhhc190b2tlbhgBIAEoCBISCgppc19nY3BfdG9zGAIgASgIEhIKCnByb2plY3RfaWQYAyABKAkSEAoIbG9jYXRpb24YBCABKAkSFAoMd2lmX3Byb3ZpZGVyGAUgASgJIh8KHUdldEh1Yk9BdXRoQWNjZXNzVG9rZW5SZXF1ZXN0ImIKHkdldEh1Yk9BdXRoQWNjZXNzVG9rZW5SZXNwb25zZRIUCgxhY2Nlc3NfdG9rZW4YASABKAkSKgoGZXhwaXJ5GAIgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcCIqChRSZXNvbHZlRm9sZGVyUmVxdWVzdBISCgpmb2xkZXJfdXJpGAEgASgJInEKFVJlc29sdmVGb2xkZXJSZXNwb25zZRIxCg1yZXNvdXJjZV90eXBlGAEgASgOMhouZXhhLnByb2plY3RfcGIuRm9sZGVyVHlwZRIlCgh2Y3NfdHlwZRgCIAEoDjITLmV4YS52Y3NfcGIuVmNzVHlwZSJDChZDbG9uZUdpdEh1YlJlcG9SZXF1ZXN0EhEKCXJlcG9fc2x1ZxgBIAEoCRIWCg5wYXJlbnRfZGlyX3VyaRgCIAEoCSItChdDbG9uZUdpdEh1YlJlcG9SZXNwb25zZRISCgpmb2xkZXJfdXJpGAEgASgJIkQKFlZhbGlkYXRlUHJvamVjdFJlcXVlc3QSEgoKcHJvamVjdF9pZBgCIAEoCRIQCghsb2NhdGlvbhgDIAEoCUoECAEQAiJSChdWYWxpZGF0ZVByb2plY3RSZXNwb25zZRI3CgthdXRoX3Jlc3VsdBgBIAEoCzIiLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQXV0aFJlc3VsdCItChdHZXRHcmFudGVkU2NvcGVzUmVxdWVzdBISCgppc19nY3BfdG9zGAEgASgIIioKGEdldEdyYW50ZWRTY29wZXNSZXNwb25zZRIOCgZzY29wZXMYASADKAkiVwohUmVzb2x2ZVdvcmtzcGFjZVVybFByZXZpZXdSZXF1ZXN0Eg0KA3VybBgBIAEoCUgAEhUKC2RvY3VtZW50X2lkGAIgASgJSABCDAoKaWRlbnRpZmllciJ5CiJSZXNvbHZlV29ya3NwYWNlVXJsUHJldmlld1Jlc3BvbnNlEg0KBXRpdGxlGAEgASgJEkQKDXJlc291cmNlX3R5cGUYAiABKA4yLS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLldvcmtzcGFjZVJlc291cmNlVHlwZSI7ChdTZWFyY2hEcml2ZUZpbGVzUmVxdWVzdBINCgVxdWVyeRgBIAEoCRIRCglwYWdlX3NpemUYAiABKAUilgEKD0RyaXZlRmlsZVJlc3VsdBIPCgdmaWxlX2lkGAEgASgJEgwKBG5hbWUYAiABKAkSCwoDdXJsGAMgASgJEhEKCW1pbWVfdHlwZRgEIAEoCRJECg1yZXNvdXJjZV90eXBlGAUgASgOMi0uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Xb3Jrc3BhY2VSZXNvdXJjZVR5cGUiUgoYU2VhcmNoRHJpdmVGaWxlc1Jlc3BvbnNlEjYKBWZpbGVzGAEgAygLMicuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Ecml2ZUZpbGVSZXN1bHQiYQoaR2V0Q2hhbmdlbGlzdFN0YXR1c1JlcXVlc3QSEgoKY2xfbnVtYmVycxgBIAMoAxIXCg9pbmNsdWRlX2NvbnRlbnQYAiABKAgSFgoOaW5jbHVkZV9jaGVja3MYAyABKAgihgEKE0NoYW5nZWxpc3RDaGVja0l0ZW0SDQoFbGFiZWwYASABKAkSOwoFc3RhdGUYAiABKA4yLC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNoYW5nZWxpc3RDaGVja1N0YXRlEg8KB3N1bW1hcnkYAyABKAkSEgoKdGFyZ2V0X3VybBgEIAEoCSLbAQoQQ2hhbmdlbGlzdENoZWNrcxIVCg1ydW5uaW5nX2NvdW50GAEgASgFEhYKDmJsb2NraW5nX2NvdW50GAIgASgFEhgKEGFjdGlvbmFibGVfY291bnQYAyABKAUSFAoMcGFzc2VkX2NvdW50GAQgASgFEhUKDWlzX3N1Ym1pdHRpbmcYBSABKAgSOgoFaXRlbXMYBiADKAsyKy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNoYW5nZWxpc3RDaGVja0l0ZW0SFQoNYXdhaXRpbmdfcnVucxgHIAEoCCKkAgoQQ2hhbmdlbGlzdFN0YXR1cxIRCgljbF9udW1iZXIYASABKAMSDQoFdGl0bGUYAiABKAkSQwoMcmV2aWV3X3N0YXRlGAMgASgOMi0uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5DaGFuZ2VsaXN0UmV2aWV3U3RhdGUSEwoLbGd0bXNfY291bnQYBCABKAUSIAoYdW5yZXNvbHZlZF9jb21tZW50X2NvdW50GAUgASgFEhMKC2Rlc2NyaXB0aW9uGAYgASgJEh0KFWhhc19taXNzaW5nX2FwcHJvdmFscxgIIAEoCBI4CgZjaGVja3MYCSABKAsyKC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNoYW5nZWxpc3RDaGVja3NKBAgHEAgiWQobR2V0Q2hhbmdlbGlzdFN0YXR1c1Jlc3BvbnNlEjoKCHN0YXR1c2VzGAEgAygLMiguZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5DaGFuZ2VsaXN0U3RhdHVzIjUKDkdlcnJpdENoYW5nZUlkEgwKBGhvc3QYASABKAkSFQoNY2hhbmdlX251bWJlchgCIAEoAyKWAgoSR2Vycml0Q2hhbmdlU3RhdHVzEgwKBGhvc3QYASABKAkSFQoNY2hhbmdlX251bWJlchgCIAEoAxINCgV0aXRsZRgDIAEoCRJFCgxyZXZpZXdfc3RhdGUYBCABKA4yLy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdlcnJpdENoYW5nZVJldmlld1N0YXRlEhkKEWNvZGVfcmV2aWV3X3Njb3JlGAUgASgFEiAKGHVucmVzb2x2ZWRfY29tbWVudF9jb3VudBgGIAEoBRITCgtkZXNjcmlwdGlvbhgHIAEoCRIPCgdwcm9qZWN0GAggASgJEg4KBmJyYW5jaBgJIAEoCRISCgpvd25lcl9uYW1lGAogASgJInAKHEdldEdlcnJpdENoYW5nZVN0YXR1c1JlcXVlc3QSNwoHY2hhbmdlcxgBIAMoCzImLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2Vycml0Q2hhbmdlSWQSFwoPaW5jbHVkZV9jb250ZW50GAIgASgIIl0KHUdldEdlcnJpdENoYW5nZVN0YXR1c1Jlc3BvbnNlEjwKCHN0YXR1c2VzGAEgAygLMiouZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXJyaXRDaGFuZ2VTdGF0dXMiTwoUR29vZ2xlQ2hhdExpbmtUYXJnZXQSEAoIc3BhY2VfaWQYASABKAkSEQoJdGhyZWFkX2lkGAIgASgJEhIKCm1lc3NhZ2VfaWQYAyABKAkioAMKEkdvb2dsZUNoYXRMaW5rSW5mbxIQCghzcGFjZV9pZBgBIAEoCRIRCgl0aHJlYWRfaWQYAiABKAkSEgoKbWVzc2FnZV9pZBgDIAEoCRI9CglsaW5rX2tpbmQYBCABKA4yKi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdvb2dsZUNoYXRMaW5rS2luZBI/CgpzcGFjZV90eXBlGAUgASgOMisuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Hb29nbGVDaGF0U3BhY2VUeXBlEhQKDGRpc3BsYXlfbmFtZRgGIAEoCRIUCgxtZW1iZXJfY291bnQYByABKAUSEwoLZGVzY3JpcHRpb24YCCABKAkSGgoSc2luZ2xlX3VzZXJfYm90X2RtGAkgASgIEhMKC3NlbmRlcl9uYW1lGAogASgJEi8KC2NyZWF0ZV90aW1lGAsgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcBIUCgxtZXNzYWdlX3RleHQYDCABKAkSGAoQYXR0YWNobWVudF9uYW1lcxgNIAMoCSJ2ChxHZXRHb29nbGVDaGF0TGlua0luZm9SZXF1ZXN0Ej0KB3RhcmdldHMYASADKAsyLC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdvb2dsZUNoYXRMaW5rVGFyZ2V0EhcKD2luY2x1ZGVfY29udGVudBgCIAEoCCJaCh1HZXRHb29nbGVDaGF0TGlua0luZm9SZXNwb25zZRI5CgVpbmZvcxgBIAMoCzIqLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR29vZ2xlQ2hhdExpbmtJbmZvIjgKHkdldFdvcmtzcGFjZUNoYW5nZWxpc3RzUmVxdWVzdBIWCg53b3Jrc3BhY2VfdXJpcxgBIAMoCSJsChRXb3Jrc3BhY2VDaGFuZ2VsaXN0cxIVCg13b3Jrc3BhY2VfdXJpGAEgASgJEj0KC2NoYW5nZWxpc3RzGAIgAygLMiguZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5DaGFuZ2VsaXN0U3RhdHVzImMKH0dldFdvcmtzcGFjZUNoYW5nZWxpc3RzUmVzcG9uc2USQAoKd29ya3NwYWNlcxgBIAMoCzIsLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuV29ya3NwYWNlQ2hhbmdlbGlzdHMiUQoUR2l0SHViUHVsbFJlcXVlc3RSZWYSDAoEaG9zdBgBIAEoCRINCgVvd25lchgCIAEoCRIMCgRyZXBvGAMgASgJEg4KBm51bWJlchgEIAEoBSLWAQoWR2l0SHViUHVsbFJlcXVlc3RFcnJvchJACgRjb2RlGAEgASgOMjIuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HaXRIdWJQdWxsUmVxdWVzdEVycm9yQ29kZRIPCgdtZXNzYWdlGAIgASgJEhsKE3JldHJ5X2FmdGVyX3NlY29uZHMYAyABKAUSOAoGcmVtZWR5GAQgASgOMiguZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HaXRIdWJBdXRoUmVtZWR5EhIKCmFjdGlvbl91cmwYBSABKAkiwAIKF0dpdEh1YlB1bGxSZXF1ZXN0U3RhdHVzEjkKA3JlZhgBIAEoCzIsLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2l0SHViUHVsbFJlcXVlc3RSZWYSCwoDdXJsGAIgASgJEg0KBXRpdGxlGAMgASgJEj0KBXN0YXRlGAQgASgOMi4uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HaXRIdWJQdWxsUmVxdWVzdFN0YXRlEhQKDGF1dGhvcl9sb2dpbhgFIAEoCRIVCg1oZWFkX3JlZl9uYW1lGAYgASgJEhUKDWJhc2VfcmVmX25hbWUYByABKAkSDAoEYm9keRgIIAEoCRI9CgVlcnJvchgJIAEoCzIuLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2l0SHViUHVsbFJlcXVlc3RFcnJvciJjChxHZXRHaXRIdWJQdWxsUmVxdWVzdHNSZXF1ZXN0EkMKDXB1bGxfcmVxdWVzdHMYASADKAsyLC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdpdEh1YlB1bGxSZXF1ZXN0UmVmImIKHUdldEdpdEh1YlB1bGxSZXF1ZXN0c1Jlc3BvbnNlEkEKCHN0YXR1c2VzGAEgAygLMi8uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HaXRIdWJQdWxsUmVxdWVzdFN0YXR1cyIZChdHZXRTdGFuZGFsb25lRGlyUmVxdWVzdCIyChhHZXRTdGFuZGFsb25lRGlyUmVzcG9uc2USFgoOc3RhbmRhbG9uZV9kaXIYASABKAkiHQobR2V0RGVmYXVsdFByb2plY3REaXJSZXF1ZXN0Ij8KHEdldERlZmF1bHRQcm9qZWN0RGlyUmVzcG9uc2USHwoXZGVmYXVsdF9wcm9qZWN0X2Rpcl91cmkYASABKAkiMQohQ3JlYXRlU2NyYXRjaFByb2plY3RGb2xkZXJSZXF1ZXN0EgwKBG5hbWUYASABKAkiZAoiQ3JlYXRlU2NyYXRjaFByb2plY3RGb2xkZXJSZXNwb25zZRISCgpmb2xkZXJfdXJpGAEgASgJEhMKC2lzX2dpdF9yZXBvGAIgASgIEhUKDWVycm9yX21lc3NhZ2UYAyABKAkiWAoWU2V0dXBKZXRza2lDaGF0UmVxdWVzdBIUCgxkaXNwbGF5X25hbWUYASABKAkSEgoKYXZhdGFyX3VybBgCIAEoCRIUCgx2ZXJzaW9uX2luZm8YAyABKAkidAoXU2V0dXBKZXRza2lDaGF0UmVzcG9uc2USNQoFc3RhdGUYASABKA4yJi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNldHVwQ2hhdFN0YXRlEg8KB21lc3NhZ2UYAiABKAkSEQoJb2F1dGhfdXJsGAMgASgJIk8KHUdldFZlcnNpb25Db250cm9sU3RhdGVSZXF1ZXN0EhsKDndvcmtzcGFjZV9wYXRoGAEgASgJSACIAQFCEQoPX3dvcmtzcGFjZV9wYXRoIk4KHkdldFZlcnNpb25Db250cm9sU3RhdGVSZXNwb25zZRIsCgVzdGF0ZRgBIAEoCzIdLmV4YS52Y3NfcGIuVmNzV29ya3NwYWNlU3RhdGUiewoVQ3JlYXRlVGVybWluYWxSZXF1ZXN0EhUKDXdvcmtzcGFjZV91cmkYASABKAkSFwoPY29udmVyc2F0aW9uX2lkGAIgASgJEhIKCnByb2plY3RfaWQYAyABKAkSHgoWc3BsaXRfZnJvbV90ZXJtaW5hbF9pZBgEIAEoCSJQChZDcmVhdGVUZXJtaW5hbFJlc3BvbnNlEjYKCHRlcm1pbmFsGAEgASgLMiQuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5UZXJtaW5hbEluZm8iKgoMVGVybWluYWxTaXplEgwKBGNvbHMYASABKAUSDAoEcm93cxgCIAEoBSIyChtTdHJlYW1UZXJtaW5hbE91dHB1dFJlcXVlc3QSEwoLdGVybWluYWxfaWQYASABKAkihQEKHFN0cmVhbVRlcm1pbmFsT3V0cHV0UmVzcG9uc2USEAoGb3V0cHV0GAEgASgMSAASEwoJZXhpdF9jb2RlGAIgASgFSAASDwoFdGl0bGUYAyABKAlIABINCgNjd2QYBCABKAlIABIVCg1pc19zY3JvbGxiYWNrGAUgASgIQgcKBWV2ZW50IrEBChhTZW5kVGVybWluYWxJbnB1dFJlcXVlc3QSEwoLdGVybWluYWxfaWQYASABKAkSDwoFaW5wdXQYAiABKAxIABI2CgZyZXNpemUYAyABKAsyJC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlRlcm1pbmFsU2l6ZUgAEhcKD2lucHV0X3N0cmVhbV9pZBgEIAEoCRIUCgxpbnB1dF9vZmZzZXQYBSABKANCCAoGYWN0aW9uIjEKGVNlbmRUZXJtaW5hbElucHV0UmVzcG9uc2USFAoMYWNrZWRfb2Zmc2V0GAEgASgDIjoKFENsb3NlVGVybWluYWxSZXF1ZXN0EhMKC3Rlcm1pbmFsX2lkGAEgASgJEg0KBWZvcmNlGAIgASgIIhcKFUNsb3NlVGVybWluYWxSZXNwb25zZSJaChRMaXN0VGVybWluYWxzUmVxdWVzdBIXCg9jb252ZXJzYXRpb25faWQYASABKAkSEgoKcHJvamVjdF9pZBgCIAEoCRIVCg13b3Jrc3BhY2VfdXJpGAMgASgJIlAKFUxpc3RUZXJtaW5hbHNSZXNwb25zZRI3Cgl0ZXJtaW5hbHMYASADKAsyJC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlRlcm1pbmFsSW5mbyLYAQoMVGVybWluYWxJbmZvEhMKC3Rlcm1pbmFsX2lkGAEgASgJEgsKA3BpZBgCIAEoBRINCgV0aXRsZRgDIAEoCRIXCg9jb252ZXJzYXRpb25faWQYBCABKAkSEgoKcHJvamVjdF9pZBgFIAEoCRILCgNjd2QYBiABKAkSFgoOc3BsaXRfZ3JvdXBfaWQYByABKAkSFQoNd29ya3NwYWNlX3VyaRgIIAEoCRIuCgpjcmVhdGVkX2F0GAkgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcCJbChVSdW5uaW5nQmFja2dyb3VuZFRhc2sSFwoPY29udmVyc2F0aW9uX2lkGAEgASgJEikKBHRhc2sYAiABKAsyGy5leGEuY29ydGV4X3BiLlRhc2tTbmFwc2hvdCIcChpMaXN0QmFja2dyb3VuZFRhc2tzUmVxdWVzdCJbChtMaXN0QmFja2dyb3VuZFRhc2tzUmVzcG9uc2USPAoFdGFza3MYASADKAsyLS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJ1bm5pbmdCYWNrZ3JvdW5kVGFzayJRCh9XYXRjaFZlcnNpb25Db250cm9sU3RhdGVSZXF1ZXN0EhUKDXdvcmtzcGFjZV91cmkYASABKAkSFwoPY29udmVyc2F0aW9uX2lkGAIgASgJIlAKIFdhdGNoVmVyc2lvbkNvbnRyb2xTdGF0ZVJlc3BvbnNlEiwKBXN0YXRlGAEgASgLMh0uZXhhLnZjc19wYi5WY3NXb3Jrc3BhY2VTdGF0ZSJ8CiNHZXRWZXJzaW9uQ29udHJvbEZpbGVDb250ZW50UmVxdWVzdBILCgN1cmkYASABKAkSEwoJY29tbWl0X2lkGAIgASgJSAASEAoGc3RhZ2VkGAMgASgISAASFwoPY29udmVyc2F0aW9uX2lkGAQgASgJQggKBnNvdXJjZSI3CiRHZXRWZXJzaW9uQ29udHJvbEZpbGVDb250ZW50UmVzcG9uc2USDwoHY29udGVudBgBIAEoDCJDChdHZXRDb21taXREZXRhaWxzUmVxdWVzdBIVCg13b3Jrc3BhY2VfdXJpGAEgASgJEhEKCWNvbW1pdF9pZBgCIAEoCSKQAQoYR2V0Q29tbWl0RGV0YWlsc1Jlc3BvbnNlEjAKDWNoYW5nZWRfZmlsZXMYASADKAsyGS5leGEudmNzX3BiLlZjc0ZpbGVDaGFuZ2USGQoRcGFyZW50X2NvbW1pdF9pZHMYAiADKAkSJwoFc3RhdHMYAyABKAsyGC5leGEudmNzX3BiLlZjc0RpZmZTdGF0cyJ1ChVDaGVja291dENvbW1pdFJlcXVlc3QSFQoNd29ya3NwYWNlX3VyaRgBIAEoCRIRCgljb21taXRfaWQYAiABKAkSMgoEbW9kZRgDIAEoDjIkLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQ2hlY2tvdXRNb2RlIhgKFkNoZWNrb3V0Q29tbWl0UmVzcG9uc2UiQAoZRGlzY2FyZEZpbGVDaGFuZ2VzUmVxdWVzdBIVCg13b3Jrc3BhY2VfdXJpGAEgASgJEgwKBHVyaXMYAiADKAkiHAoaRGlzY2FyZEZpbGVDaGFuZ2VzUmVzcG9uc2UiJwoORmlnU3luY1JlcXVlc3QSFQoNd29ya3NwYWNlX3VyaRgBIAEoCSIRCg9GaWdTeW5jUmVzcG9uc2UiOgoQRmlnQ29tbWl0UmVxdWVzdBIVCg13b3Jrc3BhY2VfdXJpGAEgASgJEg8KB21lc3NhZ2UYAiABKAkiOQoRRmlnQ29tbWl0UmVzcG9uc2USFgoJY29tbWl0X2lkGAEgASgJSACIAQFCDAoKX2NvbW1pdF9pZCJKCg9GaWdBbWVuZFJlcXVlc3QSFQoNd29ya3NwYWNlX3VyaRgBIAEoCRIUCgdtZXNzYWdlGAIgASgJSACIAQFCCgoIX21lc3NhZ2UiOAoQRmlnQW1lbmRSZXNwb25zZRIWCgljb21taXRfaWQYASABKAlIAIgBAUIMCgpfY29tbWl0X2lkIk8KEEZpZ1VwbG9hZFJlcXVlc3QSFQoNd29ya3NwYWNlX3VyaRgBIAEoCRIWCgljb21taXRfaWQYAiABKAlIAIgBAUIMCgpfY29tbWl0X2lkIicKEUZpZ1VwbG9hZFJlc3BvbnNlEhIKCmNsX251bWJlcnMYASADKAkiJgoNSmpTeW5jUmVxdWVzdBIVCg13b3Jrc3BhY2VfdXJpGAEgASgJIhAKDkpqU3luY1Jlc3BvbnNlIjkKD0pqQ29tbWl0UmVxdWVzdBIVCg13b3Jrc3BhY2VfdXJpGAEgASgJEg8KB21lc3NhZ2UYAiABKAkiOAoQSmpDb21taXRSZXNwb25zZRIWCgljb21taXRfaWQYASABKAlIAIgBAUIMCgpfY29tbWl0X2lkIkoKD0pqU3F1YXNoUmVxdWVzdBIVCg13b3Jrc3BhY2VfdXJpGAEgASgJEhQKB21lc3NhZ2UYAiABKAlIAIgBAUIKCghfbWVzc2FnZSI4ChBKalNxdWFzaFJlc3BvbnNlEhYKCWNvbW1pdF9pZBgBIAEoCUgAiAEBQgwKCl9jb21taXRfaWQiSAoPSmpVcGxvYWRSZXF1ZXN0EhUKDXdvcmtzcGFjZV91cmkYASABKAkSEwoGcmV2c2V0GAIgASgJSACIAQFCCQoHX3JldnNldCImChBKalVwbG9hZFJlc3BvbnNlEhIKCmNsX251bWJlcnMYASADKAkiPAoQSmpBYmFuZG9uUmVxdWVzdBIVCg13b3Jrc3BhY2VfdXJpGAEgASgJEhEKCWNvbW1pdF9pZBgCIAEoCSITChFKakFiYW5kb25SZXNwb25zZSJtCg5Db2dTeW5jUmVxdWVzdBIVCg13b3Jrc3BhY2VfdXJpGAEgASgJEhYKCXJlcG9fcGF0aBgCIAEoCUgAiAEBEhMKBnRhcmdldBgDIAEoCUgBiAEBQgwKCl9yZXBvX3BhdGhCCQoHX3RhcmdldCIRCg9Db2dTeW5jUmVzcG9uc2UiYAoQQ29nQ29tbWl0UmVxdWVzdBIVCg13b3Jrc3BhY2VfdXJpGAEgASgJEg8KB21lc3NhZ2UYAiABKAkSFgoJcmVwb19wYXRoGAMgASgJSACIAQFCDAoKX3JlcG9fcGF0aCI5ChFDb2dDb21taXRSZXNwb25zZRIWCgljb21taXRfaWQYASABKAlIAIgBAUIMCgpfY29tbWl0X2lkImIKEENvZ1VwbG9hZFJlcXVlc3QSFQoNd29ya3NwYWNlX3VyaRgBIAEoCRIWCglyZXBvX3BhdGgYAiABKAlIAIgBARIRCgljb21taXRfaWQYAyABKAlCDAoKX3JlcG9fcGF0aCI5ChFDb2dVcGxvYWRSZXNwb25zZRIWCgljbF9udW1iZXIYASABKAlIAIgBAUIMCgpfY2xfbnVtYmVyIq8BChBDb2dTcXVhc2hSZXF1ZXN0EhUKDXdvcmtzcGFjZV91cmkYASABKAkSFgoJcmVwb19wYXRoGAIgASgJSACIAQESEQoJY29tbWl0X2lkGAMgASgJEhYKDmNvbW1pdF9tZXNzYWdlGAQgASgJEjMKBG1vZGUYBSABKA4yJS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNvZ1NxdWFzaE1vZGVCDAoKX3JlcG9fcGF0aCITChFDb2dTcXVhc2hSZXNwb25zZSJuCg9SZXBvU3luY1JlcXVlc3QSFQoNd29ya3NwYWNlX3VyaRgBIAEoCRIWCglyZXBvX3BhdGgYAiABKAlIAIgBARITCgZ0YXJnZXQYAyABKAlIAYgBAUIMCgpfcmVwb19wYXRoQgkKB190YXJnZXQiEgoQUmVwb1N5bmNSZXNwb25zZSJOChFSZXBvQ29tbWl0UmVxdWVzdBIVCg13b3Jrc3BhY2VfdXJpGAEgASgJEg8KB21lc3NhZ2UYAiABKAkSEQoJcmVwb19wYXRoGAMgASgJIjoKElJlcG9Db21taXRSZXNwb25zZRIWCgljb21taXRfaWQYASABKAlIAIgBAUIMCgpfY29tbWl0X2lkIl4KEFJlcG9BbWVuZFJlcXVlc3QSFQoNd29ya3NwYWNlX3VyaRgBIAEoCRIUCgdtZXNzYWdlGAIgASgJSACIAQESEQoJcmVwb19wYXRoGAMgASgJQgoKCF9tZXNzYWdlIjkKEVJlcG9BbWVuZFJlc3BvbnNlEhYKCWNvbW1pdF9pZBgBIAEoCUgAiAEBQgwKCl9jb21taXRfaWQiYwoRUmVwb1VwbG9hZFJlcXVlc3QSFQoNd29ya3NwYWNlX3VyaRgBIAEoCRIRCglyZXBvX3BhdGgYAiABKAkSFgoJY29tbWl0X2lkGAMgASgJSACIAQFCDAoKX2NvbW1pdF9pZCI6ChJSZXBvVXBsb2FkUmVzcG9uc2USFgoJY2hhbmdlX2lkGAEgASgJSACIAQFCDAoKX2NoYW5nZV9pZCIxChNMaXN0UHJvZmlsZXNSZXF1ZXN0EhYKDndvcmtzcGFjZV91cmlzGAEgAygJOgIYASKEAQoLUHJvZmlsZUl0ZW0SDAoEbmFtZRgBIAEoCRITCgtkZXNjcmlwdGlvbhgCIAEoCRIMCgRwYXRoGAMgASgJEiwKBmNvbmZpZxgEIAEoCzIcLmV4YS5jb3J0ZXhfcGIuUHJvZmlsZUNvbmZpZxISCgppc19kZWZhdWx0GAUgASgIOgIYASJRChRMaXN0UHJvZmlsZXNSZXNwb25zZRI1Cghwcm9maWxlcxgBIAMoCzIjLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUHJvZmlsZUl0ZW06AhgBIk8KD0dpdFN0YWdlUmVxdWVzdBIVCg13b3Jrc3BhY2VfdXJpGAEgASgJEgwKBHVyaXMYAiADKAkSFwoPY29udmVyc2F0aW9uX2lkGAMgASgJIhIKEEdpdFN0YWdlUmVzcG9uc2UiUQoRR2l0VW5zdGFnZVJlcXVlc3QSFQoNd29ya3NwYWNlX3VyaRgBIAEoCRIMCgR1cmlzGAIgAygJEhcKD2NvbnZlcnNhdGlvbl9pZBgDIAEoCSIUChJHaXRVbnN0YWdlUmVzcG9uc2UiYgoQR2l0Q29tbWl0UmVxdWVzdBIVCg13b3Jrc3BhY2VfdXJpGAEgASgJEg8KB21lc3NhZ2UYAiABKAkSDQoFYW1lbmQYAyABKAgSFwoPY29udmVyc2F0aW9uX2lkGAQgASgJIjkKEUdpdENvbW1pdFJlc3BvbnNlEhYKCWNvbW1pdF9pZBgBIAEoCUgAiAEBQgwKCl9jb21taXRfaWQiaAoRR2l0RGlzY2FyZFJlcXVlc3QSFQoNd29ya3NwYWNlX3VyaRgBIAEoCRIMCgR1cmlzGAIgAygJEhUKDXVuc3RhZ2VkX29ubHkYAyABKAgSFwoPY29udmVyc2F0aW9uX2lkGAQgASgJIhQKEkdpdERpc2NhcmRSZXNwb25zZSJACg5HaXRQdXNoUmVxdWVzdBIVCg13b3Jrc3BhY2VfdXJpGAEgASgJEhcKD2NvbnZlcnNhdGlvbl9pZBgCIAEoCSJgCg9HaXRQdXNoUmVzcG9uc2USEgoKcmV2aWV3X3VybBgBIAEoCRITCgtyZW1vdGVfa2luZBgCIAEoCRIRCgl0cmFuc3BvcnQYAyABKAkSEQoJcHVzaF9tb2RlGAQgASgJIhsKGUZldGNoQWRtaW5Db250cm9sc1JlcXVlc3Qi2hAKGkZldGNoQWRtaW5Db250cm9sc1Jlc3BvbnNlEiEKGWFkbWluX2NvbnRyb2xzX2FwcGxpY2FibGUYASABKAgSWAoOYWdlbnRfY29udHJvbHMYAiABKAsyQC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkZldGNoQWRtaW5Db250cm9sc1Jlc3BvbnNlLkFnZW50Q29udHJvbHMSXAoQYnJvd3Nlcl9jb250cm9scxgDIAEoCzJCLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRmV0Y2hBZG1pbkNvbnRyb2xzUmVzcG9uc2UuQnJvd3NlckNvbnRyb2xzElQKDG1jcF9jb250cm9scxgEIAEoCzI+LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRmV0Y2hBZG1pbkNvbnRyb2xzUmVzcG9uc2UuTWNwQ29udHJvbHMSXAoQZmVhdHVyZV9jb250cm9scxgFIAEoCzJCLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRmV0Y2hBZG1pbkNvbnRyb2xzUmVzcG9uc2UuRmVhdHVyZUNvbnRyb2xzEloKD3BsdWdpbl9jb250cm9scxgGIAEoCzJBLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRmV0Y2hBZG1pbkNvbnRyb2xzUmVzcG9uc2UuUGx1Z2luQ29udHJvbHMalgYKDUFnZW50Q29udHJvbHMSHAoUc2FuZGJveF9tb2RlX2VuYWJsZWQYASABKAgSfwokb3V0c2lkZV93b3Jrc3BhY2VfZmlsZV9hY2Nlc3NfcG9saWN5GAIgASgOMlEuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5GZXRjaEFkbWluQ29udHJvbHNSZXNwb25zZS5BZ2VudENvbnRyb2xzLkZpbGVBY2Nlc3NQb2xpY3kSkwEKJnRlcm1pbmFsX2NvbW1hbmRfYXV0b19leGVjdXRpb25fcG9saWN5GAMgASgOMmMuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5GZXRjaEFkbWluQ29udHJvbHNSZXNwb25zZS5BZ2VudENvbnRyb2xzLlRlcm1pbmFsQ29tbWFuZEF1dG9FeGVjdXRpb25Qb2xpY3kSIAoYcGVybWlzc2lvbl9wcmVzZXRfbG9ja2VkGAQgASgIIpsBChBGaWxlQWNjZXNzUG9saWN5EiIKHkZJTEVfQUNDRVNTX1BPTElDWV9VTlNQRUNJRklFRBAAEhsKF0ZJTEVfQUNDRVNTX1BPTElDWV9ERU5ZEAESIQodRklMRV9BQ0NFU1NfUE9MSUNZX0FMV0FZU19BU0sQAhIjCh9GSUxFX0FDQ0VTU19QT0xJQ1lfTk9UX0VORk9SQ0VEEAMijwIKIlRlcm1pbmFsQ29tbWFuZEF1dG9FeGVjdXRpb25Qb2xpY3kSNgoyVEVSTUlOQUxfQ09NTUFORF9BVVRPX0VYRUNVVElPTl9QT0xJQ1lfVU5TUEVDSUZJRUQQABI5CjVURVJNSU5BTF9DT01NQU5EX0FVVE9fRVhFQ1VUSU9OX1BPTElDWV9SRVFVSVJFX1JFVklFVxABEj0KOVRFUk1JTkFMX0NPTU1BTkRfQVVUT19FWEVDVVRJT05fUE9MSUNZX1BST0NFRURfSU5fU0FOREJPWBACEjcKM1RFUk1JTkFMX0NPTU1BTkRfQVVUT19FWEVDVVRJT05fUE9MSUNZX05PVF9FTkZPUkNFRBADGr0BCg9Ccm93c2VyQ29udHJvbHMSFwoPYnJvd3Nlcl9lbmFibGVkGAEgASgIEnEKG2phdmFzY3JpcHRfZXhlY3V0aW9uX3BvbGljeRgCIAEoDjJMLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRmV0Y2hBZG1pbkNvbnRyb2xzUmVzcG9uc2UuSmF2YXNjcmlwdEV4ZWN1dGlvblBvbGljeRIeChZhY3R1YXRpb25fYWxsb3dlZF91cmxzGAMgAygJGlIKC01jcENvbnRyb2xzEhMKC21jcF9lbmFibGVkGAEgASgIEi4KDW1jcF9hbGxvd2xpc3QYAiABKAsyFy5nb29nbGUucHJvdG9idWYuU3RydWN0GoYCCg9GZWF0dXJlQ29udHJvbHMScgoTbXVsdGlhZ2VudF9jb250cm9scxgBIAEoCzJVLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRmV0Y2hBZG1pbkNvbnRyb2xzUmVzcG9uc2UuRmVhdHVyZUNvbnRyb2xzLk11bHRpYWdlbnRDb250cm9scxIeChZyZW1vdGVfY29udHJvbF9lbmFibGVkGAIgASgIGl8KEk11bHRpYWdlbnRDb250cm9scxIeChZib29zdF9jb21tYW5kX2Rpc2FibGVkGAEgASgIEikKIXRlYW13b3JrX3ByZXZpZXdfY29tbWFuZF9kaXNhYmxlZBgCIAEoCBpICg5QbHVnaW5Db250cm9scxIYChBwbHVnaW5zX2Rpc2FibGVkGAEgASgIEhwKFG1hcmtldHBsYWNlX2Rpc2FibGVkGAIgASgIItABChlKYXZhc2NyaXB0RXhlY3V0aW9uUG9saWN5EisKJ0pBVkFTQ1JJUFRfRVhFQ1VUSU9OX1BPTElDWV9VTlNQRUNJRklFRBAAEigKJEpBVkFTQ1JJUFRfRVhFQ1VUSU9OX1BPTElDWV9ESVNBQkxFRBABEi4KKkpBVkFTQ1JJUFRfRVhFQ1VUSU9OX1BPTElDWV9SRVFVRVNUX1JFVklFVxACEiwKKEpBVkFTQ1JJUFRfRVhFQ1VUSU9OX1BPTElDWV9OT1RfRU5GT1JDRUQQAyI5ChNMaXN0R29iUmVwb3NSZXF1ZXN0Eg0KBXF1ZXJ5GAEgASgJEhMKC21heF9yZXN1bHRzGAIgASgFIiUKFExpc3RHb2JSZXBvc1Jlc3BvbnNlEg0KBXJlcG9zGAEgAygJIhUKE0xpc3RMaWNlbnNlc1JlcXVlc3QibgoUTGlzdExpY2Vuc2VzUmVzcG9uc2USMQoIbGljZW5zZXMYASADKAsyHy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkxpY2Vuc2USIwoXZGF0YV9zaGFyaW5nX2Rpc2NsYWltZXIYAiABKAlCAhgBIl0KB0xpY2Vuc2USEQoJdXNlcl90aWVyGAEgASgJEhkKEXRpZXJfZGlzcGxheV9uYW1lGAIgASgJEhIKCnByb2plY3RfaWQYAyABKAkSEAoIbG9jYXRpb24YBCABKAkiagoUU2VsZWN0TGljZW5zZVJlcXVlc3QSEQoJdXNlcl90aWVyGAEgASgJEhIKCnByb2plY3RfaWQYAiABKAkSEAoIbG9jYXRpb24YAyABKAkSGQoRdGllcl9kaXNwbGF5X25hbWUYBCABKAkiUAoVU2VsZWN0TGljZW5zZVJlc3BvbnNlEjcKC2F1dGhfcmVzdWx0GAEgASgLMiIuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5BdXRoUmVzdWx0IkAKGFNlbGZBc3NpZ25MaWNlbnNlUmVxdWVzdBISCgpwcm9qZWN0X2lkGAEgASgJEhAKCGxvY2F0aW9uGAIgASgJIpsBChlTZWxmQXNzaWduTGljZW5zZVJlc3BvbnNlEjAKB2xpY2Vuc2UYASABKAsyHy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkxpY2Vuc2USEAoIYXNzaWduZWQYAiABKAgSFQoNZXJyb3JfbWVzc2FnZRgDIAEoCRIjChdkYXRhX3NoYXJpbmdfZGlzY2xhaW1lchgEIAEoCUICGAEiFQoTTGljZW5zZVJlcXVpcmVkSW5mbyI2CgpHY3BQcm9qZWN0EhIKCnByb2plY3RfaWQYASABKAkSFAoMZGlzcGxheV9uYW1lGAIgASgJImcKGFNlYXJjaEdjcFByb2plY3RzUmVxdWVzdBINCgVxdWVyeRgBIAEoCRIRCglwYWdlX3NpemUYAiABKAUSEgoKcGFnZV90b2tlbhgDIAEoCRIVCg1mb3JjZV9yZWZyZXNoGAQgASgIImoKGVNlYXJjaEdjcFByb2plY3RzUmVzcG9uc2USNAoIcHJvamVjdHMYASADKAsyIi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdjcFByb2plY3QSFwoPbmV4dF9wYWdlX3Rva2VuGAIgASgJIkEKD0dldEhvdmVyUmVxdWVzdBIQCghmaWxlX3VyaRgBIAEoCRIMCgRsaW5lGAIgASgFEg4KBmNvbHVtbhgDIAEoBSJgChBHZXRIb3ZlclJlc3BvbnNlEhAKCGNvbnRlbnRzGAEgASgJEjAKBXJhbmdlGAIgASgLMhwuZXhhLmNvZGVpdW1fY29tbW9uX3BiLlJhbmdlSACIAQFCCAoGX3JhbmdlIl0KC0xzcExvY2F0aW9uEgsKA3VyaRgBIAEoCRIrCgVyYW5nZRgCIAEoCzIcLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5SYW5nZRIUCgxsaW5lX3ByZXZpZXcYAyABKAkiRgoUR2V0RGVmaW5pdGlvblJlcXVlc3QSEAoIZmlsZV91cmkYASABKAkSDAoEbGluZRgCIAEoBRIOCgZjb2x1bW4YAyABKAUiTwoVR2V0RGVmaW5pdGlvblJlc3BvbnNlEjYKCWxvY2F0aW9ucxgBIAMoCzIjLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuTHNwTG9jYXRpb24igAEKFEdldFJlZmVyZW5jZXNSZXF1ZXN0EhAKCGZpbGVfdXJpGAEgASgJEgwKBGxpbmUYAiABKAUSDgoGY29sdW1uGAMgASgFEiAKE2luY2x1ZGVfZGVjbGFyYXRpb24YBCABKAhIAIgBAUIWChRfaW5jbHVkZV9kZWNsYXJhdGlvbiJiChVHZXRSZWZlcmVuY2VzUmVzcG9uc2USNgoJbG9jYXRpb25zGAEgAygLMiMuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Mc3BMb2NhdGlvbhIRCgl0cnVuY2F0ZWQYAiABKAgiFAoSQXBwbHlVcGRhdGVSZXF1ZXN0IiwKE0FwcGx5VXBkYXRlUmVzcG9uc2USFQoNbm90aWZpZWRfaG9zdBgBIAEoCCIYChZHZXRVcGRhdGVTdGF0dXNSZXF1ZXN0IksKF0dldFVwZGF0ZVN0YXR1c1Jlc3BvbnNlEjAKBnN0YXR1cxgBIAEoCzIgLmV4YS5ob3N0X2JyaWRnZV9wYi5VcGRhdGVTdGF0dXMi7gIKD0NvbnRleHRQcm92aWRlchIKCgJpZBgBIAEoCRIPCgd0cmlnZ2VyGAIgASgJEg0KBWxhYmVsGAMgASgJEhAKCGljb25fdXJpGAQgASgJEhMKC2Rlc2NyaXB0aW9uGAUgASgJEhMKC2RlYm91bmNlX21zGAYgASgFEhsKE3N1cHBvcnRzX211bHRpX3dvcmQYByABKAgSFAoMdXJpX3BhdHRlcm5zGAggAygJEhAKCGRpc2FibGVkGAkgASgIEhMKC3BsdWdpbl9uYW1lGAogASgJEjIKBnN0YXR1cxgLIAEoDjIiLmV4YS5wbHVnaW5fY29udGV4dF9wYi5Qcm9iZVN0YXR1cxIWCg5zdGF0dXNfbWVzc2FnZRgMIAEoCRISCgpwbHVnaW5fZGlyGA0gASgJEhwKFHBsdWdpbl9hdXRoX3Byb3ZpZGVyGA4gASgJEhsKE3BsdWdpbl9kaXNwbGF5X25hbWUYDyABKAkiHQobTGlzdENvbnRleHRQcm92aWRlcnNSZXF1ZXN0IloKHExpc3RDb250ZXh0UHJvdmlkZXJzUmVzcG9uc2USOgoJcHJvdmlkZXJzGAEgAygLMicuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Db250ZXh0UHJvdmlkZXIiUAoLQ29udGV4dEl0ZW0SCwoDdXJpGAEgASgJEhAKCGljb25fdXJpGAIgASgJEg0KBWxhYmVsGAMgASgJEhMKC2Rlc2NyaXB0aW9uGAQgASgJIk4KFFNlYXJjaENvbnRleHRSZXF1ZXN0EhMKC3Byb3ZpZGVyX2lkGAEgASgJEg0KBXF1ZXJ5GAIgASgJEhIKCnBhZ2VfdG9rZW4YAyABKAki7wEKFVNlYXJjaENvbnRleHRSZXNwb25zZRIKCgJvaxgBIAEoCBIOCgZyZWFzb24YAiABKAkSMgoFaXRlbXMYAyADKAsyIy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNvbnRleHRJdGVtEhkKEWNhY2hlX3R0bF9zZWNvbmRzGAQgASgFEhcKD25leHRfcGFnZV90b2tlbhgFIAEoCRI/CgxmYWlsdXJlX2tpbmQYBiABKA4yKS5leGEucGx1Z2luX2NvbnRleHRfcGIuQ29udGV4dEZhaWx1cmVLaW5kEhEKCXVzZXJfaGVscBgHIAEoCSI8ChhSZXNvbHZlQ29udGV4dFVyaVJlcXVlc3QSEwoLcHJvdmlkZXJfaWQYASABKAkSCwoDdXJpGAIgASgJIr4BChlSZXNvbHZlQ29udGV4dFVyaVJlc3BvbnNlEgoKAm9rGAEgASgIEg4KBnJlYXNvbhgCIAEoCRIxCgRpdGVtGAMgASgLMiMuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Db250ZXh0SXRlbRI/CgxmYWlsdXJlX2tpbmQYBCABKA4yKS5leGEucGx1Z2luX2NvbnRleHRfcGIuQ29udGV4dEZhaWx1cmVLaW5kEhEKCXVzZXJfaGVscBgFIAEoCSKeAQoXQWdlbnRCcm93c2VyV2lyZVJlcXVlc3QSEgoKcmVxdWVzdF9pZBgBIAEoCRISCgpjYXNjYWRlX2lkGAIgASgJEhwKFHJvb3RfY29udmVyc2F0aW9uX2lkGAMgASgJEg4KBmFjdGlvbhgEIAEoCRITCgtwYXJhbXNfanNvbhgFIAEoCRIYChB0YXJnZXRfd2luZG93X2lkGAYgASgJIp0BChhBZ2VudEJyb3dzZXJXaXJlUmVzcG9uc2USEgoKcmVxdWVzdF9pZBgBIAEoCRIKCgJvaxgCIAEoCBITCgtyZXN1bHRfanNvbhgDIAEoCRINCgVlcnJvchgEIAEoCRISCgplcnJvcl9jb2RlGAUgASgJEhEKCXdpbmRvd19pZBgGIAEoCRIWCg5zY3JlZW5zaG90X3BuZxgHIAEoDCKUAgomU3Vic2NyaWJlVG9BZ2VudEJyb3dzZXJSZXF1ZXN0c1JlcXVlc3QSEQoJd2luZG93X2lkGAEgASgJEg8KB3N1cmZhY2UYAiABKAkSHQoVb3Blbl9jb252ZXJzYXRpb25faWRzGAMgAygJEh8KF3N1cHBvcnRzX2lzb2xhdGVkX3dvcmxkGAQgASgIEisKHmRpc3BsYXllZF9yb290X2NvbnZlcnNhdGlvbl9pZBgFIAEoCUgAiAEBEhwKFGJhY2tlbmRfaW5zdHJ1Y3Rpb25zGAYgASgJEhgKEHN1cHBvcnRzX3NjcmlwdHMYByABKAhCIQofX2Rpc3BsYXllZF9yb290X2NvbnZlcnNhdGlvbl9pZCJrCidTdWJzY3JpYmVUb0FnZW50QnJvd3NlclJlcXVlc3RzUmVzcG9uc2USQAoHcmVxdWVzdBgBIAEoCzIvLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQWdlbnRCcm93c2VyV2lyZVJlcXVlc3QiZwohRnVsZmlsbEFnZW50QnJvd3NlclJlcXVlc3RSZXF1ZXN0EkIKCHJlc3BvbnNlGAEgASgLMjAuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5BZ2VudEJyb3dzZXJXaXJlUmVzcG9uc2UiJAoiRnVsZmlsbEFnZW50QnJvd3NlclJlcXVlc3RSZXNwb25zZSKdAQolVXBkYXRlQWdlbnRCcm93c2VyU3Vic2NyaXB0aW9uUmVxdWVzdBIRCgl3aW5kb3dfaWQYASABKAkSJgoeZGlzcGxheWVkX3Jvb3RfY29udmVyc2F0aW9uX2lkGAIgASgJEh8KF3N1cHBvcnRzX2lzb2xhdGVkX3dvcmxkGAMgASgIEhgKEHN1cHBvcnRzX3NjcmlwdHMYBCABKAgiKAomVXBkYXRlQWdlbnRCcm93c2VyU3Vic2NyaXB0aW9uUmVzcG9uc2UiZAoUVm9pY2VUb29sRGVjbGFyYXRpb24SDAoEbmFtZRgBIAEoCRITCgtkZXNjcmlwdGlvbhgCIAEoCRIXCg9wYXJhbWV0ZXJzX2pzb24YAyABKAkSEAoIYmVoYXZpb3IYBCABKAkiNAoTVm9pY2VQcm9tcHRUZW1wbGF0ZRIMCgRuYW1lGAEgASgJEg8KB2NvbnRlbnQYAiABKAki+QIKEVZvaWNlQ29udGV4dEVudHJ5EgwKBHJvbGUYASABKAkSDAoEa2luZBgCIAEoCRIMCgR0ZXh0GAMgASgJEhUKDWludm9jYXRpb25faWQYBCABKAkSFQoNZGVsaXZlcnlfbW9kZRgFIAEoCRItCgl0aW1lc3RhbXAYBiABKAsyGi5nb29nbGUucHJvdG9idWYuVGltZXN0YW1wEhIKCmxhdGVuY3lfbXMYByABKAMSFAoMc3RlcF9pbmRpY2VzGAggAygNEiwKCGVuZGVkX2F0GAkgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcBIUCgxzcG9rZW5fY2hhcnMYCiABKAUSDwoHY3V0X29mZhgLIAEoCBIQCghhc3JfdGV4dBgMIAEoCRIZChF0YWxrZXJfaGVhcmRfdGV4dBgNIAEoCRIZChF0cmFuc2NyaXB0X3NvdXJjZRgOIAEoCRIWCg5pbnRlcmFjdGlvbl9pZBgPIAEoCSLUAQoPVm9pY2VEZWJ1Z0V2ZW50EhIKCmV2ZW50X25hbWUYASABKAkSLQoJdGltZXN0YW1wGAIgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcBJLCgphdHRyaWJ1dGVzGAMgAygLMjcuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Wb2ljZURlYnVnRXZlbnQuQXR0cmlidXRlc0VudHJ5GjEKD0F0dHJpYnV0ZXNFbnRyeRILCgNrZXkYASABKAkSDQoFdmFsdWUYAiABKAk6AjgBIt8BChJWb2ljZVBsYXliYWNrU3RhdHMSEwoLZHVyYXRpb25fbXMYASABKAMSFAoMbWljX2F1ZGlvX21zGAIgASgDEhcKD3RhbGtlcl9hdWRpb19tcxgDIAEoAxISCgp1c2VyX3R1cm5zGAQgASgFEhQKDHRhbGtlcl90dXJucxgFIAEoBRIQCghoYW5kb2ZmcxgGIAEoBRIRCgliYXJnZV9pbnMYByABKAUSEgoKcmVjb25uZWN0cxgIIAEoBRIOCgZlcnJvcnMYCSABKAUSEgoKZW5kX3JlYXNvbhgKIAEoCSKeBQoUVm9pY2VDb250ZXh0U25hcHNob3QSEgoKc2Vzc2lvbl9pZBgBIAEoCRIWCg5pbnRlcmFjdGlvbl9pZBgCIAEoCRIRCglyZWNpcGVfaWQYAyABKAkSEgoKdmFyaWFudF9pZBgEIAEoCRISCgp2b2ljZV9uYW1lGAUgASgJEhIKCmFjdG9yX25hbWUYBiABKAkSEwoLc2FtcGxlX3JhdGUYByABKAUSLgoKc3RhcnRlZF9hdBgIIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXASLgoKdXBkYXRlZF9hdBgJIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXASGgoSc3lzdGVtX2luc3RydWN0aW9uGAogASgJEkcKEXRvb2xfZGVjbGFyYXRpb25zGAsgAygLMiwuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Wb2ljZVRvb2xEZWNsYXJhdGlvbhJFChBwcm9tcHRfdGVtcGxhdGVzGAwgAygLMisuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Wb2ljZVByb21wdFRlbXBsYXRlEjoKB2VudHJpZXMYDSADKAsyKS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlZvaWNlQ29udGV4dEVudHJ5EjcKBmV2ZW50cxgOIAMoCzInLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuVm9pY2VEZWJ1Z0V2ZW50EkIKDnBsYXliYWNrX3N0YXRzGA8gASgLMiouZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Wb2ljZVBsYXliYWNrU3RhdHMSEgoKY2FzY2FkZV9pZBgRIAEoCRIXCg9kcm9wcGVkX2VudHJpZXMYEiABKAVKBAgQEBEiLgoYR2V0Vm9pY2VDYWxsRGVidWdSZXF1ZXN0EhIKCmNhc2NhZGVfaWQYASABKAkiWwoZR2V0Vm9pY2VDYWxsRGVidWdSZXNwb25zZRI+CghzZXNzaW9ucxgBIAMoCzIsLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuVm9pY2VDb250ZXh0U25hcHNob3QqwwEKCUlkZUFjdGlvbhIaChZJREVfQUNUSU9OX1VOU1BFQ0lGSUVEEAASEwoPSURFX0FDVElPTl9TQVZFEAESIAocSURFX0FDVElPTl9TRUxFQ1RJT05fQ0hBTkdFRBACEiUKIUlERV9BQ1RJT05fVklTSUJMRV9SQU5HRVNfQ0hBTkdFRBADEiQKIElERV9BQ1RJT05fQUNUSVZFX0VESVRPUl9DSEFOR0VEEAQSFgoSSURFX0FDVElPTl9TVEFSVFVQEAUqtgEKDENvZGVpdW1TdGF0ZRIdChlDT0RFSVVNX1NUQVRFX1VOU1BFQ0lGSUVEEAASGgoWQ09ERUlVTV9TVEFURV9JTkFDVElWRRABEhwKGENPREVJVU1fU1RBVEVfUFJPQ0VTU0lORxACEhkKFUNPREVJVU1fU1RBVEVfU1VDQ0VTUxADEhkKFUNPREVJVU1fU1RBVEVfV0FSTklORxAEEhcKE0NPREVJVU1fU1RBVEVfRVJST1IQBSqhAQoSQ29tcGxldGlvblBhcnRUeXBlEiQKIENPTVBMRVRJT05fUEFSVF9UWVBFX1VOU1BFQ0lGSUVEEAASHwobQ09NUExFVElPTl9QQVJUX1RZUEVfSU5MSU5FEAESHgoaQ09NUExFVElPTl9QQVJUX1RZUEVfQkxPQ0sQAhIkCiBDT01QTEVUSU9OX1BBUlRfVFlQRV9JTkxJTkVfTUFTSxADKmwKB1Zjc1R5cGUSGAoUVkNTX1RZUEVfVU5TUEVDSUZJRUQQABISCg5WQ1NfVFlQRV9QSVBFUhABEhAKDFZDU19UWVBFX0ZJRxACEg8KC1ZDU19UWVBFX0pKEAMSEAoMVkNTX1RZUEVfR0lUEAQqswEKFVVuaWZpZWREaWZmQ2hhbmdlVHlwZRIoCiRVTklGSUVEX0RJRkZfQ0hBTkdFX1RZUEVfVU5TUEVDSUZJRUQQABIjCh9VTklGSUVEX0RJRkZfQ0hBTkdFX1RZUEVfSU5TRVJUEAESIwofVU5JRklFRF9ESUZGX0NIQU5HRV9UWVBFX0RFTEVURRACEiYKIlVOSUZJRURfRElGRl9DSEFOR0VfVFlQRV9VTkNIQU5HRUQQAyq9AQoPRWRpdG9yVGhlbWVUeXBlEiEKHUVESVRPUl9USEVNRV9UWVBFX1VOU1BFQ0lGSUVEEAASGwoXRURJVE9SX1RIRU1FX1RZUEVfTElHSFQQARIaChZFRElUT1JfVEhFTUVfVFlQRV9EQVJLEAISIwofRURJVE9SX1RIRU1FX1RZUEVfSElHSF9DT05UUkFTVBADEikKJUVESVRPUl9USEVNRV9UWVBFX0hJR0hfQ09OVFJBU1RfTElHSFQQBCrCAQoZQ2xpZW50VHJhamVjdG9yeVZlcmJvc2l0eRIrCidDTElFTlRfVFJBSkVDVE9SWV9WRVJCT1NJVFlfVU5TUEVDSUZJRUQQABIpCiFDTElFTlRfVFJBSkVDVE9SWV9WRVJCT1NJVFlfREVCVUcQARoCCAESJwojQ0xJRU5UX1RSQUpFQ1RPUllfVkVSQk9TSVRZX1BST0RfVUkQAhIkCiBDTElFTlRfVFJBSkVDVE9SWV9WRVJCT1NJVFlfRlVMTBADKqQBChJBZ2VudE1lc3NhZ2VPcmlnaW4SJAogQUdFTlRfTUVTU0FHRV9PUklHSU5fVU5TUEVDSUZJRUQQABIcChhBR0VOVF9NRVNTQUdFX09SSUdJTl9JREUQARInCiNBR0VOVF9NRVNTQUdFX09SSUdJTl9TREtfRVhFQ1VUQUJMRRACEiEKHUFHRU5UX01FU1NBR0VfT1JJR0lOX1NVQkFHRU5UEAMqsQEKDU1lcmdlU3RyYXRlZ3kSHgoaTUVSR0VfU1RSQVRFR1lfVU5TUEVDSUZJRUQQABIcChhNRVJHRV9TVFJBVEVHWV9PVkVSV1JJVEUQARIdChlNRVJHRV9TVFJBVEVHWV9TQUZFX01FUkdFEAISJwojTUVSR0VfU1RSQVRFR1lfTUVSR0VfV0lUSF9DT05GTElDVFMQAxIaChZNRVJHRV9TVFJBVEVHWV9ESVNDQVJEEAQqmwMKFkVuZEJhdHRsZU1vZGVFcnJvclR5cGUSKgomRU5EX0JBVFRMRV9NT0RFX0VSUk9SX1RZUEVfVU5TUEVDSUZJRUQQABIxCi1FTkRfQkFUVExFX01PREVfRVJST1JfVFlQRV9UUkFKRUNUT1JZX1JVTk5JTkcQARIwCixFTkRfQkFUVExFX01PREVfRVJST1JfVFlQRV9NRVJHRV9CQUNLX0ZBSUxFRBACEiQKIEVORF9CQVRUTEVfTU9ERV9FUlJPUl9UWVBFX09USEVSEAMSMAosRU5EX0JBVFRMRV9NT0RFX0VSUk9SX1RZUEVfU1VCQUdFTlRTX1JVTk5JTkcQBBI3CjNFTkRfQkFUVExFX01PREVfRVJST1JfVFlQRV9CQUNLR1JPVU5EX1RBU0tTX1JVTk5JTkcQBRIxCi1FTkRfQkFUVExFX01PREVfRVJST1JfVFlQRV9BTFJFQURZX0VMSU1JTkFURUQQBhIsCihFTkRfQkFUVExFX01PREVfRVJST1JfVFlQRV9BTFJFQURZX0VOREVEEAcqqwEKFENvZGVSZXZlcnRBY3Rpb25UeXBlEicKI0NPREVfUkVWRVJUX0FDVElPTl9UWVBFX1VOU1BFQ0lGSUVEEAASIgoeQ09ERV9SRVZFUlRfQUNUSU9OX1RZUEVfTU9ESUZZEAESIgoeQ09ERV9SRVZFUlRfQUNUSU9OX1RZUEVfQ1JFQVRFEAISIgoeQ09ERV9SRVZFUlRfQUNUSU9OX1RZUEVfREVMRVRFEAMqigQKFUN1c3RvbWl6YXRpb25GaWxlVHlwZRInCiNDVVNUT01JWkFUSU9OX0ZJTEVfVFlQRV9VTlNQRUNJRklFRBAAEiEKHUNVU1RPTUlaQVRJT05fRklMRV9UWVBFX1JVTEVTEAESJQohQ1VTVE9NSVpBVElPTl9GSUxFX1RZUEVfV09SS0ZMT1dTEAISLAooQ1VTVE9NSVpBVElPTl9GSUxFX1RZUEVfR0xPQkFMX1dPUktGTE9XUxADEiIKHkNVU1RPTUlaQVRJT05fRklMRV9UWVBFX1NLSUxMUxAEEikKJUNVU1RPTUlaQVRJT05fRklMRV9UWVBFX0dMT0JBTF9TS0lMTFMQBRIhCh1DVVNUT01JWkFUSU9OX0ZJTEVfVFlQRV9BR0VOVBAGEigKJENVU1RPTUlaQVRJT05fRklMRV9UWVBFX0dMT0JBTF9BR0VOVBAHEiIKHkNVU1RPTUlaQVRJT05fRklMRV9UWVBFX1BMVUdJThAIEikKJUNVU1RPTUlaQVRJT05fRklMRV9UWVBFX0dMT0JBTF9QTFVHSU4QCRIhCh1DVVNUT01JWkFUSU9OX0ZJTEVfVFlQRV9IT09LUxAKEh8KG0NVU1RPTUlaQVRJT05fRklMRV9UWVBFX01DUBALEiEKHUNVU1RPTUlaQVRJT05fRklMRV9UWVBFX0ZMT1dTEAwqaQoIRmlsZVR5cGUSGQoVRklMRV9UWVBFX1VOU1BFQ0lGSUVEEAASEgoORklMRV9UWVBFX0ZJTEUQARIXChNGSUxFX1RZUEVfRElSRUNUT1JZEAISFQoRRklMRV9UWVBFX1NZTUxJTksQAyrEAQobQ3VzdG9taXphdGlvblBhdGhzT3BlcmF0aW9uEi0KKUNVU1RPTUlaQVRJT05fUEFUSFNfT1BFUkFUSU9OX1VOU1BFQ0lGSUVEEAASJQohQ1VTVE9NSVpBVElPTl9QQVRIU19PUEVSQVRJT05fQUREEAESKAokQ1VTVE9NSVpBVElPTl9QQVRIU19PUEVSQVRJT05fUkVNT1ZFEAISJQohQ1VTVE9NSVpBVElPTl9QQVRIU19PUEVSQVRJT05fU0VUEAMqiwEKFFBsdWdpbkF1dGhTaWduSW5Nb2RlEigKJFBMVUdJTl9BVVRIX1NJR05fSU5fTU9ERV9VTlNQRUNJRklFRBAAEiUKIVBMVUdJTl9BVVRIX1NJR05fSU5fTU9ERV9SRURJUkVDVBABEiIKHlBMVUdJTl9BVVRIX1NJR05fSU5fTU9ERV9QQVNURRACKpABCg9NYXJrZXRwbGFjZVNvcnQSIAocTUFSS0VUUExBQ0VfU09SVF9VTlNQRUNJRklFRBAAEiMKH01BUktFVFBMQUNFX1NPUlRfTU9TVF9JTlNUQUxMRUQQARIZChVNQVJLRVRQTEFDRV9TT1JUX05BTUUQAhIbChdNQVJLRVRQTEFDRV9TT1JUX05FV0VTVBADKoEBCg9DYXNlU2Vuc2l0aXZpdHkSIAocQ0FTRV9TRU5TSVRJVklUWV9VTlNQRUNJRklFRBAAEhkKFUNBU0VfU0VOU0lUSVZJVFlfQVVUTxABEhgKFENBU0VfU0VOU0lUSVZJVFlfWUVTEAISFwoTQ0FTRV9TRU5TSVRJVklUWV9OTxADKo4BCgtNYXRjaFNvdXJjZRIcChhNQVRDSF9TT1VSQ0VfVU5TUEVDSUZJRUQQABIWChJNQVRDSF9TT1VSQ0VfVElUTEUQARIVChFNQVRDSF9TT1VSQ0VfVVNFUhACEhYKEk1BVENIX1NPVVJDRV9BR0VOVBADEhoKFk1BVENIX1NPVVJDRV9XT1JLU1BBQ0UQBCqJAQoKRm9ya1RhcmdldBIbChdGT1JLX1RBUkdFVF9VTlNQRUNJRklFRBAAEiEKHUZPUktfVEFSR0VUX0NVUlJFTlRfV09SS1NQQUNFEAESHAoYRk9SS19UQVJHRVRfTkVXX1dPUktUUkVFEAISHQoZRk9SS19UQVJHRVRfTkVXX1dPUktTUEFDRRADKtwCCg1TaWRlY2FyQWN0aW9uEh4KGlNJREVDQVJfQUNUSU9OX1VOU1BFQ0lGSUVEEAASGgoWU0lERUNBUl9BQ1RJT05fRElTQUJMRRABEhkKFVNJREVDQVJfQUNUSU9OX0VOQUJMRRACEhkKFVNJREVDQVJfQUNUSU9OX0RFTEVURRADEhoKFlNJREVDQVJfQUNUSU9OX1JFU1RBUlQQBBIZChVTSURFQ0FSX0FDVElPTl9DUkVBVEUQBRIiChpTSURFQ0FSX0FDVElPTl9TRVRfUFJPSkVDVBAGGgIIARIZChVTSURFQ0FSX0FDVElPTl9VUERBVEUQBxInCh9TSURFQ0FSX0FDVElPTl9TRVRfQUxMX1BST0pFQ1RTEAgaAggBEh4KGlNJREVDQVJfQUNUSU9OX1VQREFURV9BUkdTEAkSGgoWU0lERUNBUl9BQ1RJT05fUlVOX05PVxAKKp0BChJDb21wbGV0aW9uRmVlZGJhY2sSIwofQ09NUExFVElPTl9GRUVEQkFDS19VTlNQRUNJRklFRBAAEiAKHENPTVBMRVRJT05fRkVFREJBQ0tfQUNDRVBURUQQARIgChxDT01QTEVUSU9OX0ZFRURCQUNLX1JFSkVDVEVEEAISHgoaQ09NUExFVElPTl9GRUVEQkFDS19ISURERU4QAyp5ChBMb2dpblNlc3Npb25Nb2RlEiIKHkxPR0lOX1NFU1NJT05fTU9ERV9VTlNQRUNJRklFRBAAEh8KG0xPR0lOX1NFU1NJT05fTU9ERV9MT09QQkFDSxABEiAKHExPR0lOX1NFU1NJT05fTU9ERV9BVVRIX0NPREUQAirNAQoVV29ya3NwYWNlUmVzb3VyY2VUeXBlEicKI1dPUktTUEFDRV9SRVNPVVJDRV9UWVBFX1VOU1BFQ0lGSUVEEAASIAocV09SS1NQQUNFX1JFU09VUkNFX1RZUEVfRE9DUxABEiIKHldPUktTUEFDRV9SRVNPVVJDRV9UWVBFX1NIRUVUUxACEiIKHldPUktTUEFDRV9SRVNPVVJDRV9UWVBFX1NMSURFUxADEiEKHVdPUktTUEFDRV9SRVNPVVJDRV9UWVBFX0RSSVZFEAQq1QEKFUNoYW5nZWxpc3RSZXZpZXdTdGF0ZRInCiNDSEFOR0VMSVNUX1JFVklFV19TVEFURV9VTlNQRUNJRklFRBAAEiMKH0NIQU5HRUxJU1RfUkVWSUVXX1NUQVRFX1BFTkRJTkcQARIlCiFDSEFOR0VMSVNUX1JFVklFV19TVEFURV9JTl9SRVZJRVcQAhIgChxDSEFOR0VMSVNUX1JFVklFV19TVEFURV9MR1RNEAMSJQohQ0hBTkdFTElTVF9SRVZJRVdfU1RBVEVfU1VCTUlUVEVEEAQqrgEKFENoYW5nZWxpc3RDaGVja1N0YXRlEiYKIkNIQU5HRUxJU1RfQ0hFQ0tfU1RBVEVfVU5TUEVDSUZJRUQQABIiCh5DSEFOR0VMSVNUX0NIRUNLX1NUQVRFX1JVTk5JTkcQARIjCh9DSEFOR0VMSVNUX0NIRUNLX1NUQVRFX0JMT0NLSU5HEAISJQohQ0hBTkdFTElTVF9DSEVDS19TVEFURV9BQ1RJT05BQkxFEAMqkQIKF0dlcnJpdENoYW5nZVJldmlld1N0YXRlEioKJkdFUlJJVF9DSEFOR0VfUkVWSUVXX1NUQVRFX1VOU1BFQ0lGSUVEEAASJgoiR0VSUklUX0NIQU5HRV9SRVZJRVdfU1RBVEVfUEVORElORxABEigKJEdFUlJJVF9DSEFOR0VfUkVWSUVXX1NUQVRFX0lOX1JFVklFVxACEicKI0dFUlJJVF9DSEFOR0VfUkVWSUVXX1NUQVRFX0FQUFJPVkVEEAMSJQohR0VSUklUX0NIQU5HRV9SRVZJRVdfU1RBVEVfTUVSR0VEEAQSKAokR0VSUklUX0NIQU5HRV9SRVZJRVdfU1RBVEVfQUJBTkRPTkVEEAUqsQEKE0dvb2dsZUNoYXRTcGFjZVR5cGUSJgoiR09PR0xFX0NIQVRfU1BBQ0VfVFlQRV9VTlNQRUNJRklFRBAAEiAKHEdPT0dMRV9DSEFUX1NQQUNFX1RZUEVfU1BBQ0UQARIlCiFHT09HTEVfQ0hBVF9TUEFDRV9UWVBFX0dST1VQX0NIQVQQAhIpCiVHT09HTEVfQ0hBVF9TUEFDRV9UWVBFX0RJUkVDVF9NRVNTQUdFEAMqoQEKEkdvb2dsZUNoYXRMaW5rS2luZBIlCiFHT09HTEVfQ0hBVF9MSU5LX0tJTkRfVU5TUEVDSUZJRUQQABIfChtHT09HTEVfQ0hBVF9MSU5LX0tJTkRfU1BBQ0UQARIgChxHT09HTEVfQ0hBVF9MSU5LX0tJTkRfVEhSRUFEEAISIQodR09PR0xFX0NIQVRfTElOS19LSU5EX01FU1NBR0UQAyrYAQoWR2l0SHViUHVsbFJlcXVlc3RTdGF0ZRIpCiVHSVRIVUJfUFVMTF9SRVFVRVNUX1NUQVRFX1VOU1BFQ0lGSUVEEAASIgoeR0lUSFVCX1BVTExfUkVRVUVTVF9TVEFURV9PUEVOEAESIwofR0lUSFVCX1BVTExfUkVRVUVTVF9TVEFURV9EUkFGVBACEiQKIEdJVEhVQl9QVUxMX1JFUVVFU1RfU1RBVEVfTUVSR0VEEAMSJAogR0lUSFVCX1BVTExfUkVRVUVTVF9TVEFURV9DTE9TRUQQBCqkAwoaR2l0SHViUHVsbFJlcXVlc3RFcnJvckNvZGUSLgoqR0lUSFVCX1BVTExfUkVRVUVTVF9FUlJPUl9DT0RFX1VOU1BFQ0lGSUVEEAASMAosR0lUSFVCX1BVTExfUkVRVUVTVF9FUlJPUl9DT0RFX05PVF9TSUdORURfSU4QARI1CjFHSVRIVUJfUFVMTF9SRVFVRVNUX0VSUk9SX0NPREVfQ09SUF9BVVRIX1JFUVVJUkVEEAISLAooR0lUSFVCX1BVTExfUkVRVUVTVF9FUlJPUl9DT0RFX05PVF9GT1VORBADEi8KK0dJVEhVQl9QVUxMX1JFUVVFU1RfRVJST1JfQ09ERV9SQVRFX0xJTUlURUQQBBIzCi9HSVRIVUJfUFVMTF9SRVFVRVNUX0VSUk9SX0NPREVfSE9TVF9OT1RfQUxMT1dFRBAFEi4KKkdJVEhVQl9QVUxMX1JFUVVFU1RfRVJST1JfQ09ERV9VTlNVUFBPUlRFRBAGEikKJUdJVEhVQl9QVUxMX1JFUVVFU1RfRVJST1JfQ09ERV9GQUlMRUQQByrhAQoQR2l0SHViQXV0aFJlbWVkeRIiCh5HSVRIVUJfQVVUSF9SRU1FRFlfVU5TUEVDSUZJRUQQABIoCiRHSVRIVUJfQVVUSF9SRU1FRFlfUlVOX0dIX0FVVEhfTE9HSU4QARIjCh9HSVRIVUJfQVVUSF9SRU1FRFlfRklYX0dIX1RPS0VOEAISLAooR0lUSFVCX0FVVEhfUkVNRURZX0NPTk5FQ1RfR0lUSFVCX1BMVUdJThADEiwKKEdJVEhVQl9BVVRIX1JFTUVEWV9HUkFOVF9BUFBfUkVQT19BQ0NFU1MQBCrAAwoOU2V0dXBDaGF0U3RhdGUSIAocU0VUVVBfQ0hBVF9TVEFURV9VTlNQRUNJRklFRBAAEisKJ1NFVFVQX0NIQVRfU1RBVEVfQ1JFQVRJTkdfQ0xPVURfUFJPSkVDVBABEikKJVNFVFVQX0NIQVRfU1RBVEVfQ09ORklHVVJJTkdfQ0hBVF9CT1QQAhInCiNTRVRVUF9DSEFUX1NUQVRFX0lOU1RBTExJTkdfVE9fQ0hBVBADEiYKIlNFVFVQX0NIQVRfU1RBVEVfQ1JFQVRJTkdfRE1fU1BBQ0UQBBItCilTRVRVUF9DSEFUX1NUQVRFX0NPTkZJR1VSSU5HX0NIQVRfU0VDVElPThAFEi0KKVNFVFVQX0NIQVRfU1RBVEVfTU9WSU5HX1RPX0FHRU5UU19TRUNUSU9OEAYSJQohU0VUVVBfQ0hBVF9TVEFURV9DUkVBVElOR19TSURFQ0FSEAcSHgoaU0VUVVBfQ0hBVF9TVEFURV9DT01QTEVURUQQCBIiCh5TRVRVUF9DSEFUX1NUQVRFX0FVVEhfUkVRVUlSRUQQCRIaChZTRVRVUF9DSEFUX1NUQVRFX0VSUk9SEAoqTgoMQ2hlY2tvdXRNb2RlEh0KGUNIRUNLT1VUX01PREVfVU5TUEVDSUZJRUQQABIfChtDSEVDS09VVF9NT0RFX0VESVRfSU5fUExBQ0UQASp5Cg1Db2dTcXVhc2hNb2RlEh8KG0NPR19TUVVBU0hfTU9ERV9VTlNQRUNJRklFRBAAEhkKFUNPR19TUVVBU0hfTU9ERV9QUlVORRABEiwKKENPR19TUVVBU0hfTU9ERV9QUlVORV9BTkRfQUJBTkRPTl9DSEFOR0UQAjK8+wIKFUxhbmd1YWdlU2VydmVyU2VydmljZRKSAQoZUHJvdmlkZUNvbXBsZXRpb25GZWVkYmFjaxI4LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUHJvdmlkZUNvbXBsZXRpb25GZWVkYmFja1JlcXVlc3QaOS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlByb3ZpZGVDb21wbGV0aW9uRmVlZGJhY2tSZXNwb25zZSIAEmIKCUhlYXJ0YmVhdBIoLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuSGVhcnRiZWF0UmVxdWVzdBopLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuSGVhcnRiZWF0UmVzcG9uc2UiABKDAQoUR2V0UmVtb3RlQ29udHJvbEluZm8SMy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFJlbW90ZUNvbnRyb2xJbmZvUmVxdWVzdBo0LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0UmVtb3RlQ29udHJvbEluZm9SZXNwb25zZSIAEmIKCUdldFN0YXR1cxIoLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0U3RhdHVzUmVxdWVzdBopLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0U3RhdHVzUmVzcG9uc2UiABKJAQoWR2V0Q29tbWFuZE1vZGVsQ29uZmlncxI1LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0Q29tbWFuZE1vZGVsQ29uZmlnc1JlcXVlc3QaNi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldENvbW1hbmRNb2RlbENvbmZpZ3NSZXNwb25zZSIAEokBChZHZXRDYXNjYWRlTW9kZWxDb25maWdzEjUuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRDYXNjYWRlTW9kZWxDb25maWdzUmVxdWVzdBo2LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0Q2FzY2FkZU1vZGVsQ29uZmlnc1Jlc3BvbnNlIgASdwoQR2V0U3RhbmRhbG9uZURpchIvLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0U3RhbmRhbG9uZURpclJlcXVlc3QaMC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFN0YW5kYWxvbmVEaXJSZXNwb25zZSIAEmgKC1JlY29yZEV2ZW50EiouZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZWNvcmRFdmVudFJlcXVlc3QaKy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlY29yZEV2ZW50UmVzcG9uc2UiABJ9ChJSZWNvcmRTaWRlY2FyRXZlbnQSMS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlY29yZFNpZGVjYXJFdmVudFJlcXVlc3QaMi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlY29yZFNpZGVjYXJFdmVudFJlc3BvbnNlIgASaAoLR2V0U2lkZWNhcnMSKi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFNpZGVjYXJzUmVxdWVzdBorLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0U2lkZWNhcnNSZXNwb25zZSIAEoIBChNTdWJzY3JpYmVUb1NpZGVjYXJzEjIuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TdWJzY3JpYmVUb1NpZGVjYXJzUmVxdWVzdBozLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU3Vic2NyaWJlVG9TaWRlY2Fyc1Jlc3BvbnNlIgAwARJ3ChBHZXRTaWRlY2FyRXZlbnRzEi8uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRTaWRlY2FyRXZlbnRzUmVxdWVzdBowLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0U2lkZWNhckV2ZW50c1Jlc3BvbnNlIgAScwoOR2V0U2lkZWNhckxvZ3MSLS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFNpZGVjYXJMb2dzUmVxdWVzdBouLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0U2lkZWNhckxvZ3NSZXNwb25zZSIAMAESgAEKE0xpc3RTaWRlY2FyTG9nRmlsZXMSMi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkxpc3RTaWRlY2FyTG9nRmlsZXNSZXF1ZXN0GjMuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5MaXN0U2lkZWNhckxvZ0ZpbGVzUmVzcG9uc2UiABJuCg1NYW5hZ2VTaWRlY2FyEiwuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5NYW5hZ2VTaWRlY2FyUmVxdWVzdBotLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuTWFuYWdlU2lkZWNhclJlc3BvbnNlIgASgwEKFFJlc29sdmVTaWRlY2FyQ29uZmlnEjMuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZXNvbHZlU2lkZWNhckNvbmZpZ1JlcXVlc3QaNC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlc29sdmVTaWRlY2FyQ29uZmlnUmVzcG9uc2UiABJ9ChJMaXN0VHJpZ2dlck9wdGlvbnMSMS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkxpc3RUcmlnZ2VyT3B0aW9uc1JlcXVlc3QaMi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkxpc3RUcmlnZ2VyT3B0aW9uc1Jlc3BvbnNlIgASawoMTGlzdFRyaWdnZXJzEisuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5MaXN0VHJpZ2dlcnNSZXF1ZXN0GiwuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5MaXN0VHJpZ2dlcnNSZXNwb25zZSIAEm4KDUNyZWF0ZVRyaWdnZXISLC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNyZWF0ZVRyaWdnZXJSZXF1ZXN0Gi0uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5DcmVhdGVUcmlnZ2VyUmVzcG9uc2UiABJuCg1VcGRhdGVUcmlnZ2VyEiwuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5VcGRhdGVUcmlnZ2VyUmVxdWVzdBotLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuVXBkYXRlVHJpZ2dlclJlc3BvbnNlIgASbgoNRGVsZXRlVHJpZ2dlchIsLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRGVsZXRlVHJpZ2dlclJlcXVlc3QaLS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkRlbGV0ZVRyaWdnZXJSZXNwb25zZSIAEmUKClJ1blRyaWdnZXISKS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJ1blRyaWdnZXJSZXF1ZXN0GiouZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SdW5UcmlnZ2VyUmVzcG9uc2UiABJ3ChBMaXN0RW52aXJvbm1lbnRzEi8uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5MaXN0RW52aXJvbm1lbnRzUmVxdWVzdBowLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuTGlzdEVudmlyb25tZW50c1Jlc3BvbnNlIgASegoRRGVsZXRlQWxsVXNlckRhdGESMC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkRlbGV0ZUFsbFVzZXJEYXRhUmVxdWVzdBoxLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRGVsZXRlQWxsVXNlckRhdGFSZXNwb25zZSIAEpIBChlHZXRVc2VyRGF0YURlbGV0aW9uU3RhdHVzEjguZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRVc2VyRGF0YURlbGV0aW9uU3RhdHVzUmVxdWVzdBo5LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0VXNlckRhdGFEZWxldGlvblN0YXR1c1Jlc3BvbnNlIgASdAoPUmVnaXN0ZXJHZG1Vc2VyEi4uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZWdpc3RlckdkbVVzZXJSZXF1ZXN0Gi8uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZWdpc3RlckdkbVVzZXJSZXNwb25zZSIAEm4KDU1pZ3JhdGVBcGlLZXkSLC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLk1pZ3JhdGVBcGlLZXlSZXF1ZXN0Gi0uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5NaWdyYXRlQXBpS2V5UmVzcG9uc2UiABKJAQoWV2VsbFN1cHBvcnRlZExhbmd1YWdlcxI1LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuV2VsbFN1cHBvcnRlZExhbmd1YWdlc1JlcXVlc3QaNi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLldlbGxTdXBwb3J0ZWRMYW5ndWFnZXNSZXNwb25zZSIAEoABChNSZWNvcmRTZWFyY2hEb2NPcGVuEjIuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZWNvcmRTZWFyY2hEb2NPcGVuUmVxdWVzdBozLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVjb3JkU2VhcmNoRG9jT3BlblJlc3BvbnNlIgASjAEKF1JlY29yZFNlYXJjaFJlc3VsdHNWaWV3EjYuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZWNvcmRTZWFyY2hSZXN1bHRzVmlld1JlcXVlc3QaNy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlY29yZFNlYXJjaFJlc3VsdHNWaWV3UmVzcG9uc2UiABKLAQoWSGFuZGxlU3RyZWFtaW5nQ29tbWFuZBI1LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuSGFuZGxlU3RyZWFtaW5nQ29tbWFuZFJlcXVlc3QaNi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkhhbmRsZVN0cmVhbWluZ0NvbW1hbmRSZXNwb25zZSIAMAEShgEKFUdldE1jcFNlcnZlclRlbXBsYXRlcxI0LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0TWNwU2VydmVyVGVtcGxhdGVzUmVxdWVzdBo1LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0TWNwU2VydmVyVGVtcGxhdGVzUmVzcG9uc2UiABKDAQoTQWRkVHJhY2tlZFdvcmtzcGFjZRIyLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQWRkVHJhY2tlZFdvcmtzcGFjZVJlcXVlc3QaMy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkFkZFRyYWNrZWRXb3Jrc3BhY2VSZXNwb25zZSIDiAIBEowBChZSZW1vdmVUcmFja2VkV29ya3NwYWNlEjUuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZW1vdmVUcmFja2VkV29ya3NwYWNlUmVxdWVzdBo2LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVtb3ZlVHJhY2tlZFdvcmtzcGFjZVJlc3BvbnNlIgOIAgESiQEKFlNtYXJ0Rm9jdXNDb252ZXJzYXRpb24SNS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNtYXJ0Rm9jdXNDb252ZXJzYXRpb25SZXF1ZXN0GjYuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TbWFydEZvY3VzQ29udmVyc2F0aW9uUmVzcG9uc2UiABJcCgdTdGF0VXJpEiYuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TdGF0VXJpUmVxdWVzdBonLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU3RhdFVyaVJlc3BvbnNlIgASXwoIUmVhZEZpbGUSJy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlYWRGaWxlUmVxdWVzdBooLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVhZEZpbGVSZXNwb25zZSIAEowBChdDaGVja0RldlRvb2xzQWN0aXZlUG9ydBI2LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQ2hlY2tEZXZUb29sc0FjdGl2ZVBvcnRSZXF1ZXN0GjcuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5DaGVja0RldlRvb2xzQWN0aXZlUG9ydFJlc3BvbnNlIgASYgoJV3JpdGVGaWxlEiguZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Xcml0ZUZpbGVSZXF1ZXN0GikuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Xcml0ZUZpbGVSZXNwb25zZSIAEnoKEUNyZWF0ZURlYnVnQnVuZGxlEjAuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5DcmVhdGVEZWJ1Z0J1bmRsZVJlcXVlc3QaMS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNyZWF0ZURlYnVnQnVuZGxlUmVzcG9uc2UiABJuCg1VcGxvYWRUb0RyaXZlEiwuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5VcGxvYWRUb0RyaXZlUmVxdWVzdBotLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuVXBsb2FkVG9Ecml2ZVJlc3BvbnNlIgASXAoHUmVhZERpchImLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVhZERpclJlcXVlc3QaJy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlYWREaXJSZXNwb25zZSIAEoYBChVEZWxldGVGaWxlT3JEaXJlY3RvcnkSNC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkRlbGV0ZUZpbGVPckRpcmVjdG9yeVJlcXVlc3QaNS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkRlbGV0ZUZpbGVPckRpcmVjdG9yeVJlc3BvbnNlIgASdAoPQ3JlYXRlRGlyZWN0b3J5Ei4uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5DcmVhdGVEaXJlY3RvcnlSZXF1ZXN0Gi8uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5DcmVhdGVEaXJlY3RvcnlSZXNwb25zZSIAEnMKDldhdGNoRGlyZWN0b3J5Ei0uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5XYXRjaERpcmVjdG9yeVJlcXVlc3QaLi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLldhdGNoRGlyZWN0b3J5UmVzcG9uc2UiADABEn0KEUdldEtub3dsZWRnZUl0ZW1zEjAuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRLbm93bGVkZ2VJdGVtc1JlcXVlc3QaMS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldEtub3dsZWRnZUl0ZW1zUmVzcG9uc2UiA4gCARKVAQoaU2V0QnJvd3Nlck9wZW5Db252ZXJzYXRpb24SOS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNldEJyb3dzZXJPcGVuQ29udmVyc2F0aW9uUmVxdWVzdBo6LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2V0QnJvd3Nlck9wZW5Db252ZXJzYXRpb25SZXNwb25zZSIAEpUBChpHZXRCcm93c2VyT3BlbkNvbnZlcnNhdGlvbhI5LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0QnJvd3Nlck9wZW5Db252ZXJzYXRpb25SZXF1ZXN0GjouZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRCcm93c2VyT3BlbkNvbnZlcnNhdGlvblJlc3BvbnNlIgASlQEKGlJlZnJlc2hDb250ZXh0Rm9ySWRlQWN0aW9uEjkuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZWZyZXNoQ29udGV4dEZvcklkZUFjdGlvblJlcXVlc3QaOi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlZnJlc2hDb250ZXh0Rm9ySWRlQWN0aW9uUmVzcG9uc2UiABKbAQocR2V0TWF0Y2hpbmdDb250ZXh0U2NvcGVJdGVtcxI7LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0TWF0Y2hpbmdDb250ZXh0U2NvcGVJdGVtc1JlcXVlc3QaPC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldE1hdGNoaW5nQ29udGV4dFNjb3BlSXRlbXNSZXNwb25zZSIAEn0KElJlY29yZENoYXRGZWVkYmFjaxIxLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVjb3JkQ2hhdEZlZWRiYWNrUmVxdWVzdBoyLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVjb3JkQ2hhdEZlZWRiYWNrUmVzcG9uc2UiABKJAQoWUmVjb3JkQ2hhdFBhbmVsU2Vzc2lvbhI1LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVjb3JkQ2hhdFBhbmVsU2Vzc2lvblJlcXVlc3QaNi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlY29yZENoYXRQYW5lbFNlc3Npb25SZXNwb25zZSIAEoMBChNTaG91bGRFbmFibGVVbmxlYXNoEjIuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TaG91bGRFbmFibGVVbmxlYXNoUmVxdWVzdBozLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2hvdWxkRW5hYmxlVW5sZWFzaFJlc3BvbnNlIgOIAgEShgEKFUdldFdvcmtzcGFjZUVkaXRTdGF0ZRI0LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0V29ya3NwYWNlRWRpdFN0YXRlUmVxdWVzdBo1LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0V29ya3NwYWNlRWRpdFN0YXRlUmVzcG9uc2UiABJrCgxHZXRSZXBvSW5mb3MSKy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFJlcG9JbmZvc1JlcXVlc3QaLC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFJlcG9JbmZvc1Jlc3BvbnNlIgASawoMTGlzdEdvYlJlcG9zEisuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5MaXN0R29iUmVwb3NSZXF1ZXN0GiwuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5MaXN0R29iUmVwb3NSZXNwb25zZSIAEn0KEUdldFdvcmtzcGFjZUluZm9zEjAuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRXb3Jrc3BhY2VJbmZvc1JlcXVlc3QaMS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFdvcmtzcGFjZUluZm9zUmVzcG9uc2UiA4gCARJ3ChBHZXRMb2NhbFVzZXJJbmZvEi8uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRMb2NhbFVzZXJJbmZvUmVxdWVzdBowLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0TG9jYWxVc2VySW5mb1Jlc3BvbnNlIgASlQEKGlJlc29sdmVXb3Jrc3BhY2VVcmxQcmV2aWV3EjkuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZXNvbHZlV29ya3NwYWNlVXJsUHJldmlld1JlcXVlc3QaOi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlc29sdmVXb3Jrc3BhY2VVcmxQcmV2aWV3UmVzcG9uc2UiABJ3ChBTZWFyY2hEcml2ZUZpbGVzEi8uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TZWFyY2hEcml2ZUZpbGVzUmVxdWVzdBowLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2VhcmNoRHJpdmVGaWxlc1Jlc3BvbnNlIgASgwEKFExpc3RDb250ZXh0UHJvdmlkZXJzEjMuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5MaXN0Q29udGV4dFByb3ZpZGVyc1JlcXVlc3QaNC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkxpc3RDb250ZXh0UHJvdmlkZXJzUmVzcG9uc2UiABJuCg1TZWFyY2hDb250ZXh0EiwuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TZWFyY2hDb250ZXh0UmVxdWVzdBotLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2VhcmNoQ29udGV4dFJlc3BvbnNlIgASegoRUmVzb2x2ZUNvbnRleHRVcmkSMC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlc29sdmVDb250ZXh0VXJpUmVxdWVzdBoxLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVzb2x2ZUNvbnRleHRVcmlSZXNwb25zZSIAEoABChNHZXRDaGFuZ2VsaXN0U3RhdHVzEjIuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRDaGFuZ2VsaXN0U3RhdHVzUmVxdWVzdBozLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0Q2hhbmdlbGlzdFN0YXR1c1Jlc3BvbnNlIgAShgEKFUdldEdlcnJpdENoYW5nZVN0YXR1cxI0LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0R2Vycml0Q2hhbmdlU3RhdHVzUmVxdWVzdBo1LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0R2Vycml0Q2hhbmdlU3RhdHVzUmVzcG9uc2UiABKGAQoVR2V0R29vZ2xlQ2hhdExpbmtJbmZvEjQuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRHb29nbGVDaGF0TGlua0luZm9SZXF1ZXN0GjUuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRHb29nbGVDaGF0TGlua0luZm9SZXNwb25zZSIAEowBChdHZXRXb3Jrc3BhY2VDaGFuZ2VsaXN0cxI2LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0V29ya3NwYWNlQ2hhbmdlbGlzdHNSZXF1ZXN0GjcuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRXb3Jrc3BhY2VDaGFuZ2VsaXN0c1Jlc3BvbnNlIgAShgEKFUdldEdpdEh1YlB1bGxSZXF1ZXN0cxI0LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0R2l0SHViUHVsbFJlcXVlc3RzUmVxdWVzdBo1LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0R2l0SHViUHVsbFJlcXVlc3RzUmVzcG9uc2UiABJxCg5DcmVhdGVXb3JrdHJlZRItLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQ3JlYXRlV29ya3RyZWVSZXF1ZXN0Gi4uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5DcmVhdGVXb3JrdHJlZVJlc3BvbnNlIgAScQoORGVsZXRlV29ya3RyZWUSLS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkRlbGV0ZVdvcmt0cmVlUmVxdWVzdBouLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRGVsZXRlV29ya3RyZWVSZXNwb25zZSIAEncKEENoZWNrb3V0V29ya3RyZWUSLy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNoZWNrb3V0V29ya3RyZWVSZXF1ZXN0GjAuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5DaGVja291dFdvcmt0cmVlUmVzcG9uc2UiABJ0Cg9HZXRXb3JrdHJlZURpZmYSLi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFdvcmt0cmVlRGlmZlJlcXVlc3QaLy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFdvcmt0cmVlRGlmZlJlc3BvbnNlIgAShgEKFUdldEJhdHRsZVdvcmt0cmVlRGlmZhI0LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0QmF0dGxlV29ya3RyZWVEaWZmUmVxdWVzdBo1LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0QmF0dGxlV29ya3RyZWVEaWZmUmVzcG9uc2UiABKAAQoTQ3JlYXRlQ2l0Y1dvcmtzcGFjZRIyLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQ3JlYXRlQ2l0Y1dvcmtzcGFjZVJlcXVlc3QaMy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNyZWF0ZUNpdGNXb3Jrc3BhY2VSZXNwb25zZSIAEoYBChVTZXRXb3JraW5nRGlyZWN0b3JpZXMSNC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNldFdvcmtpbmdEaXJlY3Rvcmllc1JlcXVlc3QaNS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNldFdvcmtpbmdEaXJlY3Rvcmllc1Jlc3BvbnNlIgAShgEKFUdldFdvcmtpbmdEaXJlY3RvcmllcxI0LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0V29ya2luZ0RpcmVjdG9yaWVzUmVxdWVzdBo1LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0V29ya2luZ0RpcmVjdG9yaWVzUmVzcG9uc2UiABJxCg5HZXRKSldvcmt0cmVlcxItLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0SkpXb3JrdHJlZXNSZXF1ZXN0Gi4uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRKSldvcmt0cmVlc1Jlc3BvbnNlIgASgAEKE0dldFJldmlzaW9uQXJ0aWZhY3QSMi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFJldmlzaW9uQXJ0aWZhY3RSZXF1ZXN0GjMuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRSZXZpc2lvbkFydGlmYWN0UmVzcG9uc2UiABKJAQoWR2V0VmVyc2lvbkNvbnRyb2xTdGF0ZRI1LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0VmVyc2lvbkNvbnRyb2xTdGF0ZVJlcXVlc3QaNi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFZlcnNpb25Db250cm9sU3RhdGVSZXNwb25zZSIAEpEBChhXYXRjaFZlcnNpb25Db250cm9sU3RhdGUSNy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLldhdGNoVmVyc2lvbkNvbnRyb2xTdGF0ZVJlcXVlc3QaOC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLldhdGNoVmVyc2lvbkNvbnRyb2xTdGF0ZVJlc3BvbnNlIgAwARKbAQocR2V0VmVyc2lvbkNvbnRyb2xGaWxlQ29udGVudBI7LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0VmVyc2lvbkNvbnRyb2xGaWxlQ29udGVudFJlcXVlc3QaPC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFZlcnNpb25Db250cm9sRmlsZUNvbnRlbnRSZXNwb25zZSIAEncKEEdldENvbW1pdERldGFpbHMSLy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldENvbW1pdERldGFpbHNSZXF1ZXN0GjAuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRDb21taXREZXRhaWxzUmVzcG9uc2UiABJxCg5DaGVja291dENvbW1pdBItLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQ2hlY2tvdXRDb21taXRSZXF1ZXN0Gi4uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5DaGVja291dENvbW1pdFJlc3BvbnNlIgASfQoSRGlzY2FyZEZpbGVDaGFuZ2VzEjEuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5EaXNjYXJkRmlsZUNoYW5nZXNSZXF1ZXN0GjIuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5EaXNjYXJkRmlsZUNoYW5nZXNSZXNwb25zZSIAElwKB0ZpZ1N5bmMSJi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkZpZ1N5bmNSZXF1ZXN0GicuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5GaWdTeW5jUmVzcG9uc2UiABJiCglGaWdDb21taXQSKC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkZpZ0NvbW1pdFJlcXVlc3QaKS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkZpZ0NvbW1pdFJlc3BvbnNlIgASXwoIRmlnQW1lbmQSJy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkZpZ0FtZW5kUmVxdWVzdBooLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRmlnQW1lbmRSZXNwb25zZSIAEmIKCUZpZ1VwbG9hZBIoLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRmlnVXBsb2FkUmVxdWVzdBopLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRmlnVXBsb2FkUmVzcG9uc2UiABJZCgZKalN5bmMSJS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkpqU3luY1JlcXVlc3QaJi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkpqU3luY1Jlc3BvbnNlIgASXwoISmpDb21taXQSJy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkpqQ29tbWl0UmVxdWVzdBooLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuSmpDb21taXRSZXNwb25zZSIAEl8KCEpqU3F1YXNoEicuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5KalNxdWFzaFJlcXVlc3QaKC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkpqU3F1YXNoUmVzcG9uc2UiABJfCghKalVwbG9hZBInLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuSmpVcGxvYWRSZXF1ZXN0GiguZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5KalVwbG9hZFJlc3BvbnNlIgASYgoJSmpBYmFuZG9uEiguZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5KakFiYW5kb25SZXF1ZXN0GikuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5KakFiYW5kb25SZXNwb25zZSIAElwKB0NvZ1N5bmMSJi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNvZ1N5bmNSZXF1ZXN0GicuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Db2dTeW5jUmVzcG9uc2UiABJiCglDb2dDb21taXQSKC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNvZ0NvbW1pdFJlcXVlc3QaKS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNvZ0NvbW1pdFJlc3BvbnNlIgASYgoJQ29nVXBsb2FkEiguZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Db2dVcGxvYWRSZXF1ZXN0GikuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Db2dVcGxvYWRSZXNwb25zZSIAEmIKCUNvZ1NxdWFzaBIoLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQ29nU3F1YXNoUmVxdWVzdBopLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQ29nU3F1YXNoUmVzcG9uc2UiABJfCghSZXBvU3luYxInLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVwb1N5bmNSZXF1ZXN0GiguZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZXBvU3luY1Jlc3BvbnNlIgASZQoKUmVwb0NvbW1pdBIpLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVwb0NvbW1pdFJlcXVlc3QaKi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlcG9Db21taXRSZXNwb25zZSIAEmIKCVJlcG9BbWVuZBIoLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVwb0FtZW5kUmVxdWVzdBopLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVwb0FtZW5kUmVzcG9uc2UiABJlCgpSZXBvVXBsb2FkEikuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZXBvVXBsb2FkUmVxdWVzdBoqLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVwb1VwbG9hZFJlc3BvbnNlIgASXwoIR2l0U3RhZ2USJy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdpdFN0YWdlUmVxdWVzdBooLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2l0U3RhZ2VSZXNwb25zZSIAEmUKCkdpdFVuc3RhZ2USKS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdpdFVuc3RhZ2VSZXF1ZXN0GiouZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HaXRVbnN0YWdlUmVzcG9uc2UiABJiCglHaXRDb21taXQSKC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdpdENvbW1pdFJlcXVlc3QaKS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdpdENvbW1pdFJlc3BvbnNlIgASZQoKR2l0RGlzY2FyZBIpLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2l0RGlzY2FyZFJlcXVlc3QaKi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdpdERpc2NhcmRSZXNwb25zZSIAElwKB0dpdFB1c2gSJi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdpdFB1c2hSZXF1ZXN0GicuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HaXRQdXNoUmVzcG9uc2UiABKGAQoVR2VuZXJhdGVDb21taXRNZXNzYWdlEjQuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZW5lcmF0ZUNvbW1pdE1lc3NhZ2VSZXF1ZXN0GjUuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZW5lcmF0ZUNvbW1pdE1lc3NhZ2VSZXNwb25zZSIAEowBChdSZWNvcmRDb21taXRNZXNzYWdlU2F2ZRI2LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVjb3JkQ29tbWl0TWVzc2FnZVNhdmVSZXF1ZXN0GjcuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZWNvcmRDb21taXRNZXNzYWdlU2F2ZVJlc3BvbnNlIgASgAEKE1VwZGF0ZVBSRm9yV29ya3RyZWUSMi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlVwZGF0ZVBSRm9yV29ya3RyZWVSZXF1ZXN0GjMuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5VcGRhdGVQUkZvcldvcmt0cmVlUmVzcG9uc2UiABKJAQoVU2VuZEFjdGlvblRvQ2hhdFBhbmVsEjQuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TZW5kQWN0aW9uVG9DaGF0UGFuZWxSZXF1ZXN0GjUuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TZW5kQWN0aW9uVG9DaGF0UGFuZWxSZXNwb25zZSIDiAIBEnQKD0dldFVzZXJTZXR0aW5ncxIuLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0VXNlclNldHRpbmdzUmVxdWVzdBovLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0VXNlclNldHRpbmdzUmVzcG9uc2UiABJ0Cg9TZXRVc2VyU2V0dGluZ3MSLi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNldFVzZXJTZXR0aW5nc1JlcXVlc3QaLy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNldFVzZXJTZXR0aW5nc1Jlc3BvbnNlIgASbgoNRmV0Y2hVc2VySW5mbxIsLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRmV0Y2hVc2VySW5mb1JlcXVlc3QaLS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkZldGNoVXNlckluZm9SZXNwb25zZSIAEmgKC1NldFVzZXJJbmZvEiouZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TZXRVc2VySW5mb1JlcXVlc3QaKy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNldFVzZXJJbmZvUmVzcG9uc2UiABKAAQoTR2V0RGVidWdEaWFnbm9zdGljcxIyLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0RGVidWdEaWFnbm9zdGljc1JlcXVlc3QaMy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldERlYnVnRGlhZ25vc3RpY3NSZXNwb25zZSIAEn0KEkR1bXBGbGlnaHRSZWNvcmRlchIxLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRHVtcEZsaWdodFJlY29yZGVyUmVxdWVzdBoyLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRHVtcEZsaWdodFJlY29yZGVyUmVzcG9uc2UiABJiCglEdW1wUHByb2YSKC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkR1bXBQcHJvZlJlcXVlc3QaKS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkR1bXBQcHJvZlJlc3BvbnNlIgASjAEKF0dldFVzZXJBbmFseXRpY3NTdW1tYXJ5EjYuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRVc2VyQW5hbHl0aWNzU3VtbWFyeVJlcXVlc3QaNy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFVzZXJBbmFseXRpY3NTdW1tYXJ5UmVzcG9uc2UiABJuCg1HZXRVc2VyU3RhdHVzEiwuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRVc2VyU3RhdHVzUmVxdWVzdBotLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0VXNlclN0YXR1c1Jlc3BvbnNlIgAScQoOR2V0UHJvZmlsZURhdGESLS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFByb2ZpbGVEYXRhUmVxdWVzdBouLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0UHJvZmlsZURhdGFSZXNwb25zZSIAEmsKDEdldENoYW5nZWxvZxIrLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0Q2hhbmdlbG9nUmVxdWVzdBosLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0Q2hhbmdlbG9nUmVzcG9uc2UiABKJAQoWU2V0dXBVbml2ZXJzaXR5U2FuZGJveBI1LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2V0dXBVbml2ZXJzaXR5U2FuZGJveFJlcXVlc3QaNi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNldHVwVW5pdmVyc2l0eVNhbmRib3hSZXNwb25zZSIAElMKBEV4aXQSIy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkV4aXRSZXF1ZXN0GiQuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5FeGl0UmVzcG9uc2UiABJcCgdSZXN0YXJ0EiYuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZXN0YXJ0UmVxdWVzdBonLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVzdGFydFJlc3BvbnNlIgASdwoPUmVzZXRPbmJvYXJkaW5nEi4uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZXNldE9uYm9hcmRpbmdSZXF1ZXN0Gi8uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZXNldE9uYm9hcmRpbmdSZXNwb25zZSIDiAIBEnQKDlNraXBPbmJvYXJkaW5nEi0uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Ta2lwT25ib2FyZGluZ1JlcXVlc3QaLi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNraXBPbmJvYXJkaW5nUmVzcG9uc2UiA4gCARJ9ChFHZXRUZXJtc09mU2VydmljZRIwLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0VGVybXNPZlNlcnZpY2VSZXF1ZXN0GjEuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRUZXJtc09mU2VydmljZVJlc3BvbnNlIgOIAgEShgEKFEFjY2VwdFRlcm1zT2ZTZXJ2aWNlEjMuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5BY2NlcHRUZXJtc09mU2VydmljZVJlcXVlc3QaNC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkFjY2VwdFRlcm1zT2ZTZXJ2aWNlUmVzcG9uc2UiA4gCARJrCgxMaXN0TGljZW5zZXMSKy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkxpc3RMaWNlbnNlc1JlcXVlc3QaLC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkxpc3RMaWNlbnNlc1Jlc3BvbnNlIgASbgoNU2VsZWN0TGljZW5zZRIsLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2VsZWN0TGljZW5zZVJlcXVlc3QaLS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNlbGVjdExpY2Vuc2VSZXNwb25zZSIAEnoKEVNlbGZBc3NpZ25MaWNlbnNlEjAuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TZWxmQXNzaWduTGljZW5zZVJlcXVlc3QaMS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNlbGZBc3NpZ25MaWNlbnNlUmVzcG9uc2UiABJ6ChFTZWFyY2hHY3BQcm9qZWN0cxIwLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2VhcmNoR2NwUHJvamVjdHNSZXF1ZXN0GjEuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TZWFyY2hHY3BQcm9qZWN0c1Jlc3BvbnNlIgASiQEKFkdldFVzZXJUcmFqZWN0b3J5RGVidWcSNS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFVzZXJUcmFqZWN0b3J5RGVidWdSZXF1ZXN0GjYuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRVc2VyVHJhamVjdG9yeURlYnVnUmVzcG9uc2UiABKeAQodR2V0VXNlclRyYWplY3RvcnlEZXNjcmlwdGlvbnMSPC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFVzZXJUcmFqZWN0b3J5RGVzY3JpcHRpb25zUmVxdWVzdBo9LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0VXNlclRyYWplY3RvcnlEZXNjcmlwdGlvbnNSZXNwb25zZSIAEp8BCiNTdHJlYW1Vc2VyVHJhamVjdG9yeVJlYWN0aXZlVXBkYXRlcxI3LmV4YS5yZWFjdGl2ZV9jb21wb25lbnRfcGIuU3RyZWFtUmVhY3RpdmVVcGRhdGVzUmVxdWVzdBo4LmV4YS5yZWFjdGl2ZV9jb21wb25lbnRfcGIuU3RyZWFtUmVhY3RpdmVVcGRhdGVzUmVzcG9uc2UiA4gCATABEn0KEkdldENhc2NhZGVNZW1vcmllcxIxLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0Q2FzY2FkZU1lbW9yaWVzUmVxdWVzdBoyLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0Q2FzY2FkZU1lbW9yaWVzUmVzcG9uc2UiABKAAQoTRGVsZXRlQ2FzY2FkZU1lbW9yeRIyLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRGVsZXRlQ2FzY2FkZU1lbW9yeVJlcXVlc3QaMy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkRlbGV0ZUNhc2NhZGVNZW1vcnlSZXNwb25zZSIAEoABChNVcGRhdGVDYXNjYWRlTWVtb3J5EjIuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5VcGRhdGVDYXNjYWRlTWVtb3J5UmVxdWVzdBozLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuVXBkYXRlQ2FzY2FkZU1lbW9yeVJlc3BvbnNlIgASdAoPR2V0VXNlck1lbW9yaWVzEi4uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRVc2VyTWVtb3JpZXNSZXF1ZXN0Gi8uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRVc2VyTWVtb3JpZXNSZXNwb25zZSIAEp4BCh1VcGRhdGVDb252ZXJzYXRpb25Bbm5vdGF0aW9ucxI8LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuVXBkYXRlQ29udmVyc2F0aW9uQW5ub3RhdGlvbnNSZXF1ZXN0Gj0uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5VcGRhdGVDb252ZXJzYXRpb25Bbm5vdGF0aW9uc1Jlc3BvbnNlIgASawoMU3RhcnRDYXNjYWRlEisuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TdGFydENhc2NhZGVSZXF1ZXN0GiwuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TdGFydENhc2NhZGVSZXNwb25zZSIAEoMBChRMb2FkU2hhcmVkVHJhamVjdG9yeRIzLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuTG9hZFNoYXJlZFRyYWplY3RvcnlSZXF1ZXN0GjQuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Mb2FkU2hhcmVkVHJhamVjdG9yeVJlc3BvbnNlIgASdwoQR2V0U2xhc2hDb21tYW5kcxIvLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0U2xhc2hDb21tYW5kc1JlcXVlc3QaMC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFNsYXNoQ29tbWFuZHNSZXNwb25zZSIAEnQKD1N0YXJ0QmF0dGxlTW9kZRIuLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU3RhcnRCYXR0bGVNb2RlUmVxdWVzdBovLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU3RhcnRCYXR0bGVNb2RlUmVzcG9uc2UiABJ9ChJHZXRDb250cmliVmFyaWFudHMSMS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldENvbnRyaWJWYXJpYW50c1JlcXVlc3QaMi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldENvbnRyaWJWYXJpYW50c1Jlc3BvbnNlIgASbgoNRW5kQmF0dGxlTW9kZRIsLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRW5kQmF0dGxlTW9kZVJlcXVlc3QaLS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkVuZEJhdHRsZU1vZGVSZXNwb25zZSIAEokBChZFbGltaW5hdGVCYXR0bGVNb2RlQXJtEjUuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5FbGltaW5hdGVCYXR0bGVNb2RlQXJtUmVxdWVzdBo2LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRWxpbWluYXRlQmF0dGxlTW9kZUFybVJlc3BvbnNlIgASjwEKF1NldE9yVmVyaWZ5U3RhdGljQ29uZmlnEjYuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TZXRPclZlcmlmeVN0YXRpY0NvbmZpZ1JlcXVlc3QaNy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNldE9yVmVyaWZ5U3RhdGljQ29uZmlnUmVzcG9uc2UiA4gCARJ3ChBGb3JrQ29udmVyc2F0aW9uEi8uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Gb3JrQ29udmVyc2F0aW9uUmVxdWVzdBowLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRm9ya0NvbnZlcnNhdGlvblJlc3BvbnNlIgASjAEKF0NhbmNlbENhc2NhZGVJbnZvY2F0aW9uEjYuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5DYW5jZWxDYXNjYWRlSW52b2NhdGlvblJlcXVlc3QaNy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNhbmNlbENhc2NhZGVJbnZvY2F0aW9uUmVzcG9uc2UiABKDAQoURm9yY2VTdG9wQ2FzY2FkZVRyZWUSMy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkZvcmNlU3RvcENhc2NhZGVUcmVlUmVxdWVzdBo0LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRm9yY2VTdG9wQ2FzY2FkZVRyZWVSZXNwb25zZSIAEn0KEkNhbmNlbENhc2NhZGVTdGVwcxIxLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQ2FuY2VsQ2FzY2FkZVN0ZXBzUmVxdWVzdBoyLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQ2FuY2VsQ2FzY2FkZVN0ZXBzUmVzcG9uc2UiABKJAQoVU2VuZFN0ZXBzVG9CYWNrZ3JvdW5kEjQuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TZW5kU3RlcHNUb0JhY2tncm91bmRSZXF1ZXN0GjUuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TZW5kU3RlcHNUb0JhY2tncm91bmRSZXNwb25zZSIDiAIBEoMBChNTa2lwQnJvd3NlclN1YmFnZW50EjIuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Ta2lwQnJvd3NlclN1YmFnZW50UmVxdWVzdBozLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2tpcEJyb3dzZXJTdWJhZ2VudFJlc3BvbnNlIgOIAgEShgEKGUdldENhc2NhZGVNb2RlbENvbmZpZ0RhdGESOC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldENhc2NhZGVNb2RlbENvbmZpZ0RhdGFSZXF1ZXN0Gi0uZXhhLmNvZGVpdW1fY29tbW9uX3BiLkNhc2NhZGVNb2RlbENvbmZpZ0RhdGEiABKJAQoWU2VuZFVzZXJDYXNjYWRlTWVzc2FnZRI1LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2VuZFVzZXJDYXNjYWRlTWVzc2FnZVJlcXVlc3QaNi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNlbmRVc2VyQ2FzY2FkZU1lc3NhZ2VSZXNwb25zZSIAEpgBChtEZXRlY3RCYXR0bGVNb2RlQXV0b1RyaWdnZXISOi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkRldGVjdEJhdHRsZU1vZGVBdXRvVHJpZ2dlclJlcXVlc3QaOy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkRldGVjdEJhdHRsZU1vZGVBdXRvVHJpZ2dlclJlc3BvbnNlIgASgwEKFFNpZ25hbEV4ZWN1dGFibGVJZGxlEjMuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TaWduYWxFeGVjdXRhYmxlSWRsZVJlcXVlc3QaNC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNpZ25hbEV4ZWN1dGFibGVJZGxlUmVzcG9uc2UiABKbAQocV2FpdEZvckNvbnZlcnNhdGlvbkZ1bGx5SWRsZRI7LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuV2FpdEZvckNvbnZlcnNhdGlvbkZ1bGx5SWRsZVJlcXVlc3QaPC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLldhaXRGb3JDb252ZXJzYXRpb25GdWxseUlkbGVSZXNwb25zZSIAEokBChVTZW5kQWxsUXVldWVkTWVzc2FnZXMSNC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNlbmRBbGxRdWV1ZWRNZXNzYWdlc1JlcXVlc3QaNS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNlbmRBbGxRdWV1ZWRNZXNzYWdlc1Jlc3BvbnNlIgOIAgESlQEKGURlbGV0ZVF1ZXVlZFVzZXJJbnB1dFN0ZXASOC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkRlbGV0ZVF1ZXVlZFVzZXJJbnB1dFN0ZXBSZXF1ZXN0GjkuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5EZWxldGVRdWV1ZWRVc2VySW5wdXRTdGVwUmVzcG9uc2UiA4gCARKAAQoTUmV2ZXJ0VG9DYXNjYWRlU3RlcBIyLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmV2ZXJ0VG9DYXNjYWRlU3RlcFJlcXVlc3QaMy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJldmVydFRvQ2FzY2FkZVN0ZXBSZXNwb25zZSIAEncKEEdldFJldmVydFByZXZpZXcSLy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFJldmVydFByZXZpZXdSZXF1ZXN0GjAuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRSZXZlcnRQcmV2aWV3UmVzcG9uc2UiABKJAQoWUmVjb3JkVXNlclN0ZXBTbmFwc2hvdBI1LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVjb3JkVXNlclN0ZXBTbmFwc2hvdFJlcXVlc3QaNi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlY29yZFVzZXJTdGVwU25hcHNob3RSZXNwb25zZSIAEpIBChlHZXRBbGxDYXNjYWRlVHJhamVjdG9yaWVzEjguZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRBbGxDYXNjYWRlVHJhamVjdG9yaWVzUmVxdWVzdBo5LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0QWxsQ2FzY2FkZVRyYWplY3Rvcmllc1Jlc3BvbnNlIgASmwEKHEhhbmRsZUNhc2NhZGVVc2VySW50ZXJhY3Rpb24SOy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkhhbmRsZUNhc2NhZGVVc2VySW50ZXJhY3Rpb25SZXF1ZXN0GjwuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5IYW5kbGVDYXNjYWRlVXNlckludGVyYWN0aW9uUmVzcG9uc2UiABKVAQoaQWNrbm93bGVkZ2VDYXNjYWRlQ29kZUVkaXQSOS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkFja25vd2xlZGdlQ2FzY2FkZUNvZGVFZGl0UmVxdWVzdBo6LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQWNrbm93bGVkZ2VDYXNjYWRlQ29kZUVkaXRSZXNwb25zZSIAEpIBChlBY2tub3dsZWRnZUNvZGVBY3Rpb25TdGVwEjguZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5BY2tub3dsZWRnZUNvZGVBY3Rpb25TdGVwUmVxdWVzdBo5LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQWNrbm93bGVkZ2VDb2RlQWN0aW9uU3RlcFJlc3BvbnNlIgASjAEKF0dldENvZGVWYWxpZGF0aW9uU3RhdGVzEjYuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRDb2RlVmFsaWRhdGlvblN0YXRlc1JlcXVlc3QaNy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldENvZGVWYWxpZGF0aW9uU3RhdGVzUmVzcG9uc2UiABKMAQoXRGVsZXRlQ2FzY2FkZVRyYWplY3RvcnkSNi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkRlbGV0ZUNhc2NhZGVUcmFqZWN0b3J5UmVxdWVzdBo3LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRGVsZXRlQ2FzY2FkZVRyYWplY3RvcnlSZXNwb25zZSIAEowBChdHZXRDb252ZXJzYXRpb25NZXRhZGF0YRI2LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0Q29udmVyc2F0aW9uTWV0YWRhdGFSZXF1ZXN0GjcuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRDb252ZXJzYXRpb25NZXRhZGF0YVJlc3BvbnNlIgASfQoSV2FybVVwQWdlbnRQcm9jZXNzEjEuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5XYXJtVXBBZ2VudFByb2Nlc3NSZXF1ZXN0GjIuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5XYXJtVXBBZ2VudFByb2Nlc3NSZXNwb25zZSIAEnoKEVdhcm1VcEVudmlyb25tZW50EjAuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5XYXJtVXBFbnZpcm9ubWVudFJlcXVlc3QaMS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLldhcm1VcEVudmlyb25tZW50UmVzcG9uc2UiABJ3ChBGZXRjaFNhbmRib3hQb3J0Ei8uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5GZXRjaFNhbmRib3hQb3J0UmVxdWVzdBowLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRmV0Y2hTYW5kYm94UG9ydFJlc3BvbnNlIgASegoRR2V0Vm9pY2VDYWxsRGVidWcSMC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFZvaWNlQ2FsbERlYnVnUmVxdWVzdBoxLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0Vm9pY2VDYWxsRGVidWdSZXNwb25zZSIAEmgKC0dldFR1cm5EaWZmEiouZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRUdXJuRGlmZlJlcXVlc3QaKy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFR1cm5EaWZmUmVzcG9uc2UiABKJAQoWR2V0VHJhamVjdG9yeUZpbGVEaWZmcxI1LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0VHJhamVjdG9yeUZpbGVEaWZmc1JlcXVlc3QaNi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFRyYWplY3RvcnlGaWxlRGlmZnNSZXNwb25zZSIAEnoKEUdldENvZGVBY3Rpb25EaWZmEjAuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRDb2RlQWN0aW9uRGlmZlJlcXVlc3QaMS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldENvZGVBY3Rpb25EaWZmUmVzcG9uc2UiABKbAQobSW5pdGlhbGl6ZUNhc2NhZGVQYW5lbFN0YXRlEjouZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Jbml0aWFsaXplQ2FzY2FkZVBhbmVsU3RhdGVSZXF1ZXN0GjsuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Jbml0aWFsaXplQ2FzY2FkZVBhbmVsU3RhdGVSZXNwb25zZSIDiAIBEp0BCiFTdHJlYW1DYXNjYWRlUGFuZWxSZWFjdGl2ZVVwZGF0ZXMSNy5leGEucmVhY3RpdmVfY29tcG9uZW50X3BiLlN0cmVhbVJlYWN0aXZlVXBkYXRlc1JlcXVlc3QaOC5leGEucmVhY3RpdmVfY29tcG9uZW50X3BiLlN0cmVhbVJlYWN0aXZlVXBkYXRlc1Jlc3BvbnNlIgOIAgEwARKYAQocU3RyZWFtQ2FzY2FkZVJlYWN0aXZlVXBkYXRlcxI3LmV4YS5yZWFjdGl2ZV9jb21wb25lbnRfcGIuU3RyZWFtUmVhY3RpdmVVcGRhdGVzUmVxdWVzdBo4LmV4YS5yZWFjdGl2ZV9jb21wb25lbnRfcGIuU3RyZWFtUmVhY3RpdmVVcGRhdGVzUmVzcG9uc2UiA4gCATABEqEBCiVTdHJlYW1DYXNjYWRlU3VtbWFyaWVzUmVhY3RpdmVVcGRhdGVzEjcuZXhhLnJlYWN0aXZlX2NvbXBvbmVudF9wYi5TdHJlYW1SZWFjdGl2ZVVwZGF0ZXNSZXF1ZXN0GjguZXhhLnJlYWN0aXZlX2NvbXBvbmVudF9wYi5TdHJlYW1SZWFjdGl2ZVVwZGF0ZXNSZXNwb25zZSIDiAIBMAESigEKF1N0cmVhbUFnZW50U3RhdGVVcGRhdGVzEjQuZXhhLmpldHNraV9jb3J0ZXhfcGIuU3RyZWFtQWdlbnRTdGF0ZVVwZGF0ZXNSZXF1ZXN0GjUuZXhhLmpldHNraV9jb3J0ZXhfcGIuU3RyZWFtQWdlbnRTdGF0ZVVwZGF0ZXNSZXNwb25zZSIAMAEShgEKG1JlcXVlc3RBZ2VudFN0YXRlUGFnZVVwZGF0ZRIxLmV4YS5qZXRza2lfY29ydGV4X3BiLkFnZW50U3RhdGVQYWdlVXBkYXRlUmVxdWVzdBoyLmV4YS5qZXRza2lfY29ydGV4X3BiLkFnZW50U3RhdGVQYWdlVXBkYXRlUmVzcG9uc2UiABKhAQoeRm9yY2VCYWNrZ3JvdW5kUmVzZWFyY2hSZWZyZXNoEj0uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Gb3JjZUJhY2tncm91bmRSZXNlYXJjaFJlZnJlc2hSZXF1ZXN0Gj4uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Gb3JjZUJhY2tncm91bmRSZXNlYXJjaFJlZnJlc2hSZXNwb25zZSIAEo8BChdSZXNvbHZlT3V0c3RhbmRpbmdTdGVwcxI2LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVzb2x2ZU91dHN0YW5kaW5nU3RlcHNSZXF1ZXN0GjcuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZXNvbHZlT3V0c3RhbmRpbmdTdGVwc1Jlc3BvbnNlIgOIAgESegoRUmVmcmVzaE1jcFNlcnZlcnMSMC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlZnJlc2hNY3BTZXJ2ZXJzUmVxdWVzdBoxLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVmcmVzaE1jcFNlcnZlcnNSZXNwb25zZSIAEnQKD1RvZ2dsZU1jcFNlcnZlchIuLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuVG9nZ2xlTWNwU2VydmVyUmVxdWVzdBovLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuVG9nZ2xlTWNwU2VydmVyUmVzcG9uc2UiABJ9ChJHZXRNY3BTZXJ2ZXJTdGF0ZXMSMS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldE1jcFNlcnZlclN0YXRlc1JlcXVlc3QaMi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldE1jcFNlcnZlclN0YXRlc1Jlc3BvbnNlIgASlwEKGlN1YnNjcmliZVRvTWNwU2VydmVyU3RhdGVzEjkuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TdWJzY3JpYmVUb01jcFNlcnZlclN0YXRlc1JlcXVlc3QaOi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlN1YnNjcmliZVRvTWNwU2VydmVyU3RhdGVzUmVzcG9uc2UiADABEncKEENvbXBsZXRlTWNwT0F1dGgSLy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNvbXBsZXRlTWNwT0F1dGhSZXF1ZXN0GjAuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Db21wbGV0ZU1jcE9BdXRoUmVzcG9uc2UiABJ9ChJEaXNjb25uZWN0TWNwT0F1dGgSMS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkRpc2Nvbm5lY3RNY3BPQXV0aFJlcXVlc3QaMi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkRpc2Nvbm5lY3RNY3BPQXV0aFJlc3BvbnNlIgASgAEKE1N0YXJ0TWNwT0F1dGhTaWduSW4SMi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlN0YXJ0TWNwT0F1dGhTaWduSW5SZXF1ZXN0GjMuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TdGFydE1jcE9BdXRoU2lnbkluUmVzcG9uc2UiABKUAQoaU3RyZWFtVGVybWluYWxTaGVsbENvbW1hbmQSNi5leGEuY29kZWl1bV9jb21tb25fcGIuVGVybWluYWxTaGVsbENvbW1hbmRTdHJlYW1DaHVuaxo6LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU3RyZWFtVGVybWluYWxTaGVsbENvbW1hbmRSZXNwb25zZSIAKAEScQoOQ3JlYXRlVGVybWluYWwSLS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNyZWF0ZVRlcm1pbmFsUmVxdWVzdBouLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQ3JlYXRlVGVybWluYWxSZXNwb25zZSIAEoUBChRTdHJlYW1UZXJtaW5hbE91dHB1dBIzLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU3RyZWFtVGVybWluYWxPdXRwdXRSZXF1ZXN0GjQuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TdHJlYW1UZXJtaW5hbE91dHB1dFJlc3BvbnNlIgAwARJ6ChFTZW5kVGVybWluYWxJbnB1dBIwLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2VuZFRlcm1pbmFsSW5wdXRSZXF1ZXN0GjEuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TZW5kVGVybWluYWxJbnB1dFJlc3BvbnNlIgASbgoNQ2xvc2VUZXJtaW5hbBIsLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQ2xvc2VUZXJtaW5hbFJlcXVlc3QaLS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNsb3NlVGVybWluYWxSZXNwb25zZSIAEm4KDUxpc3RUZXJtaW5hbHMSLC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkxpc3RUZXJtaW5hbHNSZXF1ZXN0Gi0uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5MaXN0VGVybWluYWxzUmVzcG9uc2UiABKAAQoTTGlzdEJhY2tncm91bmRUYXNrcxIyLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuTGlzdEJhY2tncm91bmRUYXNrc1JlcXVlc3QaMy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkxpc3RCYWNrZ3JvdW5kVGFza3NSZXNwb25zZSIAEncKEEdldE1vZGVsUmVzcG9uc2USLy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldE1vZGVsUmVzcG9uc2VSZXF1ZXN0GjAuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRNb2RlbFJlc3BvbnNlUmVzcG9uc2UiABKAAQoTU2F2ZU1lZGlhQXNBcnRpZmFjdBIyLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2F2ZU1lZGlhQXNBcnRpZmFjdFJlcXVlc3QaMy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNhdmVNZWRpYUFzQXJ0aWZhY3RSZXNwb25zZSIAEoABChNEZWxldGVNZWRpYUFydGlmYWN0EjIuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5EZWxldGVNZWRpYUFydGlmYWN0UmVxdWVzdBozLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRGVsZXRlTWVkaWFBcnRpZmFjdFJlc3BvbnNlIgASegoRR2V0V2ViRG9jc09wdGlvbnMSMC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFdlYkRvY3NPcHRpb25zUmVxdWVzdBoxLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0V2ViRG9jc09wdGlvbnNSZXNwb25zZSIAEoYBChRVcGRhdGVEZXZFeHBlcmltZW50cxIzLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuVXBkYXRlRGV2RXhwZXJpbWVudHNSZXF1ZXN0GjQuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5VcGRhdGVEZXZFeHBlcmltZW50c1Jlc3BvbnNlIgOIAgESgAEKElNldEJhc2VFeHBlcmltZW50cxIxLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2V0QmFzZUV4cGVyaW1lbnRzUmVxdWVzdBoyLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2V0QmFzZUV4cGVyaW1lbnRzUmVzcG9uc2UiA4gCARJ0Cg5HZXRVbmxlYXNoRGF0YRItLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0VW5sZWFzaERhdGFSZXF1ZXN0Gi4uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRVbmxlYXNoRGF0YVJlc3BvbnNlIgOIAgEScQoOR2V0TWVuZGVsRmxhZ3MSLS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldE1lbmRlbEZsYWdzUmVxdWVzdBouLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0TWVuZGVsRmxhZ3NSZXNwb25zZSIAEokBChZTZXRNZW5kZWxGbGFnT3ZlcnJpZGVzEjUuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TZXRNZW5kZWxGbGFnT3ZlcnJpZGVzUmVxdWVzdBo2LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2V0TWVuZGVsRmxhZ092ZXJyaWRlc1Jlc3BvbnNlIgASdwoQR2V0TW9kZWxTdGF0dXNlcxIvLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0TW9kZWxTdGF0dXNlc1JlcXVlc3QaMC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldE1vZGVsU3RhdHVzZXNSZXNwb25zZSIAEnQKD0dldEFsbFdvcmtmbG93cxIuLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0QWxsV29ya2Zsb3dzUmVxdWVzdBovLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0QWxsV29ya2Zsb3dzUmVzcG9uc2UiABKPAQoYR2V0QWxsQ3VzdG9tQWdlbnRDb25maWdzEjcuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRBbGxDdXN0b21BZ2VudENvbmZpZ3NSZXF1ZXN0GjguZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRBbGxDdXN0b21BZ2VudENvbmZpZ3NSZXNwb25zZSIAEqEBCh5Db3B5QnVpbHRpbldvcmtmbG93VG9Xb3Jrc3BhY2USPS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNvcHlCdWlsdGluV29ya2Zsb3dUb1dvcmtzcGFjZVJlcXVlc3QaPi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNvcHlCdWlsdGluV29ya2Zsb3dUb1dvcmtzcGFjZVJlc3BvbnNlIgASaAoLR2V0QWxsUnVsZXMSKi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldEFsbFJ1bGVzUmVxdWVzdBorLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0QWxsUnVsZXNSZXNwb25zZSIAEmsKDEdldEFsbFNraWxscxIrLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0QWxsU2tpbGxzUmVxdWVzdBosLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0QWxsU2tpbGxzUmVzcG9uc2UiABKJAQoWR2V0Q3VzdG9taXphdGlvblN0YXRlcxI1LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0Q3VzdG9taXphdGlvblN0YXRlc1JlcXVlc3QaNi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldEN1c3RvbWl6YXRpb25TdGF0ZXNSZXNwb25zZSIAEowBChdHZXRTa2lsbE1hcmtldHBsYWNlTGluaxI2LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0U2tpbGxNYXJrZXRwbGFjZUxpbmtSZXF1ZXN0GjcuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRTa2lsbE1hcmtldHBsYWNlTGlua1Jlc3BvbnNlIgASmAEKG0dlbmVyYXRlU2tpbGxJbnN0YWxsYXRpb25DTBI6LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2VuZXJhdGVTa2lsbEluc3RhbGxhdGlvbkNMUmVxdWVzdBo7LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2VuZXJhdGVTa2lsbEluc3RhbGxhdGlvbkNMUmVzcG9uc2UiABKkAQofU2VhcmNoTWFya2V0cGxhY2VDdXN0b21pemF0aW9ucxI+LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2VhcmNoTWFya2V0cGxhY2VDdXN0b21pemF0aW9uc1JlcXVlc3QaPy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNlYXJjaE1hcmtldHBsYWNlQ3VzdG9taXphdGlvbnNSZXNwb25zZSIAEoMBChRTY2FuU2tpbGxzQ29uZmlnRmlsZRIzLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2NhblNraWxsc0NvbmZpZ0ZpbGVSZXF1ZXN0GjQuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TY2FuU2tpbGxzQ29uZmlnRmlsZVJlc3BvbnNlIgASdwoQTGlzdE1jcFJlc291cmNlcxIvLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuTGlzdE1jcFJlc291cmNlc1JlcXVlc3QaMC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkxpc3RNY3BSZXNvdXJjZXNSZXNwb25zZSIAEnEKDkxpc3RNY3BQcm9tcHRzEi0uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5MaXN0TWNwUHJvbXB0c1JlcXVlc3QaLi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkxpc3RNY3BQcm9tcHRzUmVzcG9uc2UiABJrCgxHZXRNY3BQcm9tcHQSKy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldE1jcFByb21wdFJlcXVlc3QaLC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldE1jcFByb21wdFJlc3BvbnNlIgASegoRR2V0TWNwQXBwUmVzb3VyY2USMC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldE1jcEFwcFJlc291cmNlUmVxdWVzdBoxLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0TWNwQXBwUmVzb3VyY2VSZXNwb25zZSIAEmsKDExhdW5jaE1jcEFwcBIrLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuTGF1bmNoTWNwQXBwUmVxdWVzdBosLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuTGF1bmNoTWNwQXBwUmVzcG9uc2UiABJxCg5DYWxsTWNwQXBwVG9vbBItLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQ2FsbE1jcEFwcFRvb2xSZXF1ZXN0Gi4uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5DYWxsTWNwQXBwVG9vbFJlc3BvbnNlIgASsAEKIlVwZGF0ZUVudGVycHJpc2VFeHBlcmltZW50c0Zyb21VcmwSQS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlVwZGF0ZUVudGVycHJpc2VFeHBlcmltZW50c0Zyb21VcmxSZXF1ZXN0GkIuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5VcGRhdGVFbnRlcnByaXNlRXhwZXJpbWVudHNGcm9tVXJsUmVzcG9uc2UiA4gCARJ3ChBJbXBvcnRGcm9tQ3Vyc29yEi8uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5JbXBvcnRGcm9tQ3Vyc29yUmVxdWVzdBowLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuSW1wb3J0RnJvbUN1cnNvclJlc3BvbnNlIgASjAEKF0NyZWF0ZUN1c3RvbWl6YXRpb25GaWxlEjYuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5DcmVhdGVDdXN0b21pemF0aW9uRmlsZVJlcXVlc3QaNy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNyZWF0ZUN1c3RvbWl6YXRpb25GaWxlUmVzcG9uc2UiABKbAQocTGlzdEN1c3RvbWl6YXRpb25QYXRoc0J5RmlsZRI7LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuTGlzdEN1c3RvbWl6YXRpb25QYXRoc0J5RmlsZVJlcXVlc3QaPC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkxpc3RDdXN0b21pemF0aW9uUGF0aHNCeUZpbGVSZXNwb25zZSIAEpsBChxVcGRhdGVDdXN0b21pemF0aW9uUGF0aHNGaWxlEjsuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5VcGRhdGVDdXN0b21pemF0aW9uUGF0aHNGaWxlUmVxdWVzdBo8LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuVXBkYXRlQ3VzdG9taXphdGlvblBhdGhzRmlsZVJlc3BvbnNlIgASngEKHUdldFRlYW1Pcmdhbml6YXRpb25hbENvbnRyb2xzEjwuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRUZWFtT3JnYW5pemF0aW9uYWxDb250cm9sc1JlcXVlc3QaPS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFRlYW1Pcmdhbml6YXRpb25hbENvbnRyb2xzUmVzcG9uc2UiABJxCg5SZWNvcmRVc2VyR3JlcBItLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVjb3JkVXNlckdyZXBSZXF1ZXN0Gi4uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZWNvcmRVc2VyR3JlcFJlc3BvbnNlIgAShgEKFUNyZWF0ZVRyYWplY3RvcnlTaGFyZRI0LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQ3JlYXRlVHJhamVjdG9yeVNoYXJlUmVxdWVzdBo1LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQ3JlYXRlVHJhamVjdG9yeVNoYXJlUmVzcG9uc2UiABKDAQoUR2V0Q2FzY2FkZVRyYWplY3RvcnkSMy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldENhc2NhZGVUcmFqZWN0b3J5UmVxdWVzdBo0LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0Q2FzY2FkZVRyYWplY3RvcnlSZXNwb25zZSIAEoMBChRHZXRBcnRpZmFjdFNuYXBzaG90cxIzLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0QXJ0aWZhY3RTbmFwc2hvdHNSZXF1ZXN0GjQuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRBcnRpZmFjdFNuYXBzaG90c1Jlc3BvbnNlIgASegoRR2V0VXNlclRyYWplY3RvcnkSMC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFVzZXJUcmFqZWN0b3J5UmVxdWVzdBoxLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0VXNlclRyYWplY3RvcnlSZXNwb25zZSIAEpIBChlHZXRDYXNjYWRlVHJhamVjdG9yeVN0ZXBzEjguZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRDYXNjYWRlVHJhamVjdG9yeVN0ZXBzUmVxdWVzdBo5LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0Q2FzY2FkZVRyYWplY3RvcnlTdGVwc1Jlc3BvbnNlIgASfQoSR2V0VHJhamVjdG9yeVR1cm5zEjEuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRUcmFqZWN0b3J5VHVybnNSZXF1ZXN0GjIuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRUcmFqZWN0b3J5VHVybnNSZXNwb25zZSIAEncKEEdldENoYXB0ZXJUaXRsZXMSLy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldENoYXB0ZXJUaXRsZXNSZXF1ZXN0GjAuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRDaGFwdGVyVGl0bGVzUmVzcG9uc2UiABK2AQolR2V0Q2FzY2FkZVRyYWplY3RvcnlHZW5lcmF0b3JNZXRhZGF0YRJELmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0Q2FzY2FkZVRyYWplY3RvcnlHZW5lcmF0b3JNZXRhZGF0YVJlcXVlc3QaRS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldENhc2NhZGVUcmFqZWN0b3J5R2VuZXJhdG9yTWV0YWRhdGFSZXNwb25zZSIAErYBCiVHZXRDYXNjYWRlVHJhamVjdG9yeUV4ZWN1dG9yTWV0YWRhdGFzEkQuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRDYXNjYWRlVHJhamVjdG9yeUV4ZWN1dG9yTWV0YWRhdGFzUmVxdWVzdBpFLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0Q2FzY2FkZVRyYWplY3RvcnlFeGVjdXRvck1ldGFkYXRhc1Jlc3BvbnNlIgAShgEKFUdldFBhdGNoQW5kQ29kZUNoYW5nZRI0LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0UGF0Y2hBbmRDb2RlQ2hhbmdlUmVxdWVzdBo1LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0UGF0Y2hBbmRDb2RlQ2hhbmdlUmVzcG9uc2UiABKYAQobQ29udmVydFRyYWplY3RvcnlUb01hcmtkb3duEjouZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Db252ZXJ0VHJhamVjdG9yeVRvTWFya2Rvd25SZXF1ZXN0GjsuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Db252ZXJ0VHJhamVjdG9yeVRvTWFya2Rvd25SZXNwb25zZSIAEnEKDkxvYWRUcmFqZWN0b3J5Ei0uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Mb2FkVHJhamVjdG9yeVJlcXVlc3QaLi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkxvYWRUcmFqZWN0b3J5UmVzcG9uc2UiABKDAQoUSW1wb3J0UHJvamVjdEZyb21VcmwSMy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkltcG9ydFByb2plY3RGcm9tVXJsUmVxdWVzdBo0LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuSW1wb3J0UHJvamVjdEZyb21VcmxSZXNwb25zZSIAEpUBChpHZXRBdmFpbGFibGVDYXNjYWRlUGx1Z2lucxI5LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0QXZhaWxhYmxlQ2FzY2FkZVBsdWdpbnNSZXF1ZXN0GjouZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRBdmFpbGFibGVDYXNjYWRlUGx1Z2luc1Jlc3BvbnNlIgASgwEKFEluc3RhbGxDYXNjYWRlUGx1Z2luEjMuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5JbnN0YWxsQ2FzY2FkZVBsdWdpblJlcXVlc3QaNC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkluc3RhbGxDYXNjYWRlUGx1Z2luUmVzcG9uc2UiABKDAQoUR2V0Q2FzY2FkZVBsdWdpbkJ5SWQSMy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldENhc2NhZGVQbHVnaW5CeUlkUmVxdWVzdBo0LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0Q2FzY2FkZVBsdWdpbkJ5SWRSZXNwb25zZSIAEm4KDUdldEFsbFBsdWdpbnMSLC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldEFsbFBsdWdpbnNSZXF1ZXN0Gi0uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRBbGxQbHVnaW5zUmVzcG9uc2UiABJ/ChJTdWJzY3JpYmVUb1BsdWdpbnMSMS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlN1YnNjcmliZVRvUGx1Z2luc1JlcXVlc3QaMi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlN1YnNjcmliZVRvUGx1Z2luc1Jlc3BvbnNlIgAwARJiCglHZXRQbHVnaW4SKC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFBsdWdpblJlcXVlc3QaKS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFBsdWdpblJlc3BvbnNlIgASgwEKFFJlc29sdmVDb21tYW5kUGx1Z2luEjMuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZXNvbHZlQ29tbWFuZFBsdWdpblJlcXVlc3QaNC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlc29sdmVDb21tYW5kUGx1Z2luUmVzcG9uc2UiABKMAQoXTGlzdFBsdWdpbkF1dGhQcm92aWRlcnMSNi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkxpc3RQbHVnaW5BdXRoUHJvdmlkZXJzUmVxdWVzdBo3LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuTGlzdFBsdWdpbkF1dGhQcm92aWRlcnNSZXNwb25zZSIAEo8BChhTaWduSW5QbHVnaW5BdXRoUHJvdmlkZXISNy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNpZ25JblBsdWdpbkF1dGhQcm92aWRlclJlcXVlc3QaOC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNpZ25JblBsdWdpbkF1dGhQcm92aWRlclJlc3BvbnNlIgASkgEKGVNpZ25PdXRQbHVnaW5BdXRoUHJvdmlkZXISOC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNpZ25PdXRQbHVnaW5BdXRoUHJvdmlkZXJSZXF1ZXN0GjkuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TaWduT3V0UGx1Z2luQXV0aFByb3ZpZGVyUmVzcG9uc2UiABKGAQoVU3RhcnRQbHVnaW5BdXRoU2lnbkluEjQuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TdGFydFBsdWdpbkF1dGhTaWduSW5SZXF1ZXN0GjUuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TdGFydFBsdWdpbkF1dGhTaWduSW5SZXNwb25zZSIAEpgBChtTZXREZWZhdWx0UGx1Z2luQXV0aEFjY291bnQSOi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNldERlZmF1bHRQbHVnaW5BdXRoQWNjb3VudFJlcXVlc3QaOy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNldERlZmF1bHRQbHVnaW5BdXRoQWNjb3VudFJlc3BvbnNlIgASkgEKGVNldFBsdWdpbkF1dGhBY2NvdW50TGFiZWwSOC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNldFBsdWdpbkF1dGhBY2NvdW50TGFiZWxSZXF1ZXN0GjkuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TZXRQbHVnaW5BdXRoQWNjb3VudExhYmVsUmVzcG9uc2UiABKSAQoZR2V0QnVpbGRXaXRoR29vZ2xlUGx1Z2lucxI4LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0QnVpbGRXaXRoR29vZ2xlUGx1Z2luc1JlcXVlc3QaOS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldEJ1aWxkV2l0aEdvb2dsZVBsdWdpbnNSZXNwb25zZSIAEp4BCh1Eb3dubG9hZEJ1aWxkV2l0aEdvb2dsZVBsdWdpbhI8LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRG93bmxvYWRCdWlsZFdpdGhHb29nbGVQbHVnaW5SZXF1ZXN0Gj0uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Eb3dubG9hZEJ1aWxkV2l0aEdvb2dsZVBsdWdpblJlc3BvbnNlIgASawoMRGVsZXRlUGx1Z2luEisuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5EZWxldGVQbHVnaW5SZXF1ZXN0GiwuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5EZWxldGVQbHVnaW5SZXNwb25zZSIAEmgKC0RlbGV0ZVNraWxsEiouZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5EZWxldGVTa2lsbFJlcXVlc3QaKy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkRlbGV0ZVNraWxsUmVzcG9uc2UiABJ6ChFTZWFyY2hNYXJrZXRwbGFjZRIwLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2VhcmNoTWFya2V0cGxhY2VSZXF1ZXN0GjEuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TZWFyY2hNYXJrZXRwbGFjZVJlc3BvbnNlIgASmAEKG0dldE1hcmtldHBsYWNlQ3VzdG9taXphdGlvbhI6LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0TWFya2V0cGxhY2VDdXN0b21pemF0aW9uUmVxdWVzdBo7LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0TWFya2V0cGxhY2VDdXN0b21pemF0aW9uUmVzcG9uc2UiABKGAQoVR2V0TWFya2V0cGxhY2VCdW5kbGVzEjQuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRNYXJrZXRwbGFjZUJ1bmRsZXNSZXF1ZXN0GjUuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRNYXJrZXRwbGFjZUJ1bmRsZXNSZXNwb25zZSIAEokBChZHZXRNYXJrZXRwbGFjZUZlYXR1cmVkEjUuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRNYXJrZXRwbGFjZUZlYXR1cmVkUmVxdWVzdBo2LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0TWFya2V0cGxhY2VGZWF0dXJlZFJlc3BvbnNlIgAShgEKFUdldE9uYm9hcmRpbmdQZXJzb25hcxI0LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0T25ib2FyZGluZ1BlcnNvbmFzUmVxdWVzdBo1LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0T25ib2FyZGluZ1BlcnNvbmFzUmVzcG9uc2UiABKDAQoUSW5zdGFsbEN1c3RvbWl6YXRpb24SMy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkluc3RhbGxDdXN0b21pemF0aW9uUmVxdWVzdBo0LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuSW5zdGFsbEN1c3RvbWl6YXRpb25SZXNwb25zZSIAEoABChNJbmNsdWRlQnVuZGxlTWVtYmVyEjIuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5JbmNsdWRlQnVuZGxlTWVtYmVyUmVxdWVzdBozLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuSW5jbHVkZUJ1bmRsZU1lbWJlclJlc3BvbnNlIgASgAEKE1VwZGF0ZUN1c3RvbWl6YXRpb24SMi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlVwZGF0ZUN1c3RvbWl6YXRpb25SZXF1ZXN0GjMuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5VcGRhdGVDdXN0b21pemF0aW9uUmVzcG9uc2UiABJ0Cg9HZXRBZ2VudFNjcmlwdHMSLi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldEFnZW50U2NyaXB0c1JlcXVlc3QaLy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldEFnZW50U2NyaXB0c1Jlc3BvbnNlIgASbgoMTGlzdFByb2ZpbGVzEisuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5MaXN0UHJvZmlsZXNSZXF1ZXN0GiwuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5MaXN0UHJvZmlsZXNSZXNwb25zZSIDiAIBEpgBChpTYXZlQWdlbnRTY3JpcHRDb21tYW5kU3BlYxI5LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2F2ZUFnZW50U2NyaXB0Q29tbWFuZFNwZWNSZXF1ZXN0GjouZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TYXZlQWdlbnRTY3JpcHRDb21tYW5kU3BlY1Jlc3BvbnNlIgOIAgESaAoLUmVjb3JkTGludHMSKi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlY29yZExpbnRzUmVxdWVzdBorLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVjb3JkTGludHNSZXNwb25zZSIAEpsBChtSZXBsYXlHcm91bmRUcnV0aFRyYWplY3RvcnkSOi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlcGxheUdyb3VuZFRydXRoVHJhamVjdG9yeVJlcXVlc3QaOy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlcGxheUdyb3VuZFRydXRoVHJhamVjdG9yeVJlc3BvbnNlIgOIAgESiQEKFkxvYWRSZXBsYXlDb252ZXJzYXRpb24SNS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkxvYWRSZXBsYXlDb252ZXJzYXRpb25SZXF1ZXN0GjYuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Mb2FkUmVwbGF5Q29udmVyc2F0aW9uUmVzcG9uc2UiABKnAQogUmVjb3JkSW50ZXJhY3RpdmVDYXNjYWRlRmVlZGJhY2sSPy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlY29yZEludGVyYWN0aXZlQ2FzY2FkZUZlZWRiYWNrUmVxdWVzdBpALmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVjb3JkSW50ZXJhY3RpdmVDYXNjYWRlRmVlZGJhY2tSZXNwb25zZSIAEnQKD0dldENhc2NhZGVOdXhlcxIuLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0Q2FzY2FkZU51eGVzUmVxdWVzdBovLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0Q2FzY2FkZU51eGVzUmVzcG9uc2UiABKAAQoTUmVnaXN0ZXJJbnRlcmFjdGlvbhIyLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVnaXN0ZXJJbnRlcmFjdGlvblJlcXVlc3QaMy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlZ2lzdGVySW50ZXJhY3Rpb25SZXNwb25zZSIAEncKEEdldFRyYW5zY3JpcHRpb24SLy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFRyYW5zY3JpcHRpb25SZXF1ZXN0GjAuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRUcmFuc2NyaXB0aW9uUmVzcG9uc2UiABKQAQoYU3RyZWFtQXVkaW9UcmFuc2NyaXB0aW9uEjYuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TdGFydEF1ZGlvVHJhbnNjcmlwdGlvblJlcXVlc3QaOC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlN0cmVhbUF1ZGlvVHJhbnNjcmlwdGlvblJlc3BvbnNlIgAwARJxCg5TZW5kQXVkaW9DaHVuaxItLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2VuZEF1ZGlvQ2h1bmtSZXF1ZXN0Gi4uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TZW5kQXVkaW9DaHVua1Jlc3BvbnNlIgASdAoPRW5kQXVkaW9TZXNzaW9uEi4uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5FbmRBdWRpb1Nlc3Npb25SZXF1ZXN0Gi8uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5FbmRBdWRpb1Nlc3Npb25SZXNwb25zZSIAEnQKDlN0YXJ0TmFycmF0aW9uEi0uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TdGFydE5hcnJhdGlvblJlcXVlc3QaLy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlN0cmVhbU5hcnJhdGlvblJlc3BvbnNlIgAwARJ6ChFTZW5kTmFycmF0aW9uVHVybhIwLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2VuZE5hcnJhdGlvblR1cm5SZXF1ZXN0GjEuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TZW5kTmFycmF0aW9uVHVyblJlc3BvbnNlIgASawoMRW5kTmFycmF0aW9uEisuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5FbmROYXJyYXRpb25SZXF1ZXN0GiwuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5FbmROYXJyYXRpb25SZXNwb25zZSIAEn0KEkdldElucHV0Q29tcGxldGlvbhIxLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0SW5wdXRDb21wbGV0aW9uUmVxdWVzdBoyLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0SW5wdXRDb21wbGV0aW9uUmVzcG9uc2UiABKYAQobU2VuZElucHV0Q29tcGxldGlvbkZlZWRiYWNrEjouZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TZW5kSW5wdXRDb21wbGV0aW9uRmVlZGJhY2tSZXF1ZXN0GjsuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TZW5kSW5wdXRDb21wbGV0aW9uRmVlZGJhY2tSZXNwb25zZSIAEpUBChlHZXRTdGF0aWNFeHBlcmltZW50U3RhdHVzEjguZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRTdGF0aWNFeHBlcmltZW50U3RhdHVzUmVxdWVzdBo5LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0U3RhdGljRXhwZXJpbWVudFN0YXR1c1Jlc3BvbnNlIgOIAgESgwEKFFJlY29yZEFuYWx5dGljc0V2ZW50EjMuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZWNvcmRBbmFseXRpY3NFdmVudFJlcXVlc3QaNC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlY29yZEFuYWx5dGljc0V2ZW50UmVzcG9uc2UiABJoCgtSZWNvcmRFcnJvchIqLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUmVjb3JkRXJyb3JSZXF1ZXN0GisuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZWNvcmRFcnJvclJlc3BvbnNlIgASjAEKF1JlY29yZE9ic2VydmFiaWxpdHlEYXRhEjYuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZWNvcmRPYnNlcnZhYmlsaXR5RGF0YVJlcXVlc3QaNy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlY29yZE9ic2VydmFiaWxpdHlEYXRhUmVzcG9uc2UiABJiCglMaXN0UGFnZXMSKC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkxpc3RQYWdlc1JlcXVlc3QaKS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkxpc3RQYWdlc1Jlc3BvbnNlIgAStgEKJUJyb3dzZXJWYWxpZGF0ZUNhc2NhZGVPckNhbmNlbE92ZXJsYXkSRC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkJyb3dzZXJWYWxpZGF0ZUNhc2NhZGVPckNhbmNlbE92ZXJsYXlSZXF1ZXN0GkUuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Ccm93c2VyVmFsaWRhdGVDYXNjYWRlT3JDYW5jZWxPdmVybGF5UmVzcG9uc2UiABJcCgdPcGVuVXJsEiYuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5PcGVuVXJsUmVxdWVzdBonLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuT3BlblVybFJlc3BvbnNlIgASbgoNRm9jdXNVc2VyUGFnZRIsLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRm9jdXNVc2VyUGFnZVJlcXVlc3QaLS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkZvY3VzVXNlclBhZ2VSZXNwb25zZSIAEoYBChVBZGRUb0Jyb3dzZXJXaGl0ZWxpc3QSNC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkFkZFRvQnJvd3NlcldoaXRlbGlzdFJlcXVlc3QaNS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkFkZFRvQnJvd3NlcldoaXRlbGlzdFJlc3BvbnNlIgASfQoSQ2FwdHVyZUNvbnNvbGVMb2dzEjEuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5DYXB0dXJlQ29uc29sZUxvZ3NSZXF1ZXN0GjIuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5DYXB0dXJlQ29uc29sZUxvZ3NSZXNwb25zZSIAEoYBChRTdGFydFNjcmVlblJlY29yZGluZxIzLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU3RhcnRTY3JlZW5SZWNvcmRpbmdSZXF1ZXN0GjQuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TdGFydFNjcmVlblJlY29yZGluZ1Jlc3BvbnNlIgOIAgESgwEKE1NhdmVTY3JlZW5SZWNvcmRpbmcSMi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNhdmVTY3JlZW5SZWNvcmRpbmdSZXF1ZXN0GjMuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TYXZlU2NyZWVuUmVjb3JkaW5nUmVzcG9uc2UiA4gCARKYAQobR2V0QnJvd3NlcldoaXRlbGlzdEZpbGVQYXRoEjouZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRCcm93c2VyV2hpdGVsaXN0RmlsZVBhdGhSZXF1ZXN0GjsuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRCcm93c2VyV2hpdGVsaXN0RmlsZVBhdGhSZXNwb25zZSIAEoYBChVIYW5kbGVTY3JlZW5SZWNvcmRpbmcSNC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkhhbmRsZVNjcmVlblJlY29yZGluZ1JlcXVlc3QaNS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkhhbmRsZVNjcmVlblJlY29yZGluZ1Jlc3BvbnNlIgASmwEKHEdldEFsbEJyb3dzZXJXaGl0ZWxpc3RlZFVybHMSOy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldEFsbEJyb3dzZXJXaGl0ZWxpc3RlZFVybHNSZXF1ZXN0GjwuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRBbGxCcm93c2VyV2hpdGVsaXN0ZWRVcmxzUmVzcG9uc2UiABJ6ChFDYXB0dXJlU2NyZWVuc2hvdBIwLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQ2FwdHVyZVNjcmVlbnNob3RSZXF1ZXN0GjEuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5DYXB0dXJlU2NyZWVuc2hvdFJlc3BvbnNlIgASdwoQU21hcnRPcGVuQnJvd3NlchIvLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU21hcnRPcGVuQnJvd3NlclJlcXVlc3QaMC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNtYXJ0T3BlbkJyb3dzZXJSZXNwb25zZSIAEncKEFNpbXVsYXRlU2VnRmF1bHQSLy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNpbXVsYXRlU2VnRmF1bHRSZXF1ZXN0GjAuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TaW11bGF0ZVNlZ0ZhdWx0UmVzcG9uc2UiABKPAQoYUmVjb25uZWN0RXh0ZW5zaW9uU2VydmVyEjcuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZWNvbm5lY3RFeHRlbnNpb25TZXJ2ZXJSZXF1ZXN0GjguZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZWNvbm5lY3RFeHRlbnNpb25TZXJ2ZXJSZXNwb25zZSIAEnQKD1NldENsb3VkQ29kZVVSTBIuLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2V0Q2xvdWRDb2RlVVJMUmVxdWVzdBovLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2V0Q2xvdWRDb2RlVVJMUmVzcG9uc2UiABJrCgxHZXRUb2tlbkJhc2USKy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFRva2VuQmFzZVJlcXVlc3QaLC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFRva2VuQmFzZVJlc3BvbnNlIgASaAoKUnVuQ29tbWFuZBIpLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuUnVuQ29tbWFuZFJlcXVlc3QaKi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJ1bkNvbW1hbmRSZXNwb25zZSIDiAIBEpgBChtWYWxpZGF0ZVRlcm1pbmFsU2V0dXBTY3JpcHQSOi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlZhbGlkYXRlVGVybWluYWxTZXR1cFNjcmlwdFJlcXVlc3QaOy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlZhbGlkYXRlVGVybWluYWxTZXR1cFNjcmlwdFJlc3BvbnNlIgASdwoQSmV0Ym94V3JpdGVTdGF0ZRIvLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuSmV0Ym94V3JpdGVTdGF0ZVJlcXVlc3QaMC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkpldGJveFdyaXRlU3RhdGVSZXNwb25zZSIAEosBChZKZXRib3hTdWJzY3JpYmVUb1N0YXRlEjUuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5KZXRib3hTdWJzY3JpYmVUb1N0YXRlUmVxdWVzdBo2LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuSmV0Ym94U3Vic2NyaWJlVG9TdGF0ZVJlc3BvbnNlIgAwARJ9ChJKZXRib3hSZWFkQXBwU3RhdGUSMS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkpldGJveFJlYWRBcHBTdGF0ZVJlcXVlc3QaMi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkpldGJveFJlYWRBcHBTdGF0ZVJlc3BvbnNlIgASgwEKFEpldGJveFJlYWRVc2VyQ29uZmlnEjMuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5KZXRib3hSZWFkVXNlckNvbmZpZ1JlcXVlc3QaNC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkpldGJveFJlYWRVc2VyQ29uZmlnUmVzcG9uc2UiABJ9ChJKZXRib3hXcml0ZVN1bW1hcnkSMS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkpldGJveFdyaXRlU3VtbWFyeVJlcXVlc3QaMi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkpldGJveFdyaXRlU3VtbWFyeVJlc3BvbnNlIgASgAEKE0pldGJveERlbGV0ZVN1bW1hcnkSMi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkpldGJveERlbGV0ZVN1bW1hcnlSZXF1ZXN0GjMuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5KZXRib3hEZWxldGVTdW1tYXJ5UmVzcG9uc2UiABKXAQoaSmV0Ym94U3Vic2NyaWJlVG9TdW1tYXJpZXMSOS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkpldGJveFN1YnNjcmliZVRvU3VtbWFyaWVzUmVxdWVzdBo6LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuSmV0Ym94U3Vic2NyaWJlVG9TdW1tYXJpZXNSZXNwb25zZSIAMAESmgEKG0pldGJveFN1YnNjcmliZVRvR2NlcnRTdGF0ZRI6LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuSmV0Ym94U3Vic2NyaWJlVG9HY2VydFN0YXRlUmVxdWVzdBo7LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuSmV0Ym94U3Vic2NyaWJlVG9HY2VydFN0YXRlUmVzcG9uc2UiADABEpoBChtKZXRib3hTdWJzY3JpYmVUb09BdXRoU3RhdGUSOi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkpldGJveFN1YnNjcmliZVRvT0F1dGhTdGF0ZVJlcXVlc3QaOy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkpldGJveFN1YnNjcmliZVRvT0F1dGhTdGF0ZVJlc3BvbnNlIgAwARJoCgtTZWFyY2hGaWxlcxIqLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2VhcmNoRmlsZXNSZXF1ZXN0GisuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TZWFyY2hGaWxlc1Jlc3BvbnNlIgASZQoKU2VhcmNoQ29kZRIpLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2VhcmNoQ29kZVJlcXVlc3QaKi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNlYXJjaENvZGVSZXNwb25zZSIAEnMKEFN0cmVhbVNlYXJjaENvZGUSKS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNlYXJjaENvZGVSZXF1ZXN0GjAuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TdHJlYW1TZWFyY2hDb2RlUmVzcG9uc2UiADABEoABChNTZWFyY2hDb252ZXJzYXRpb25zEjIuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TZWFyY2hDb252ZXJzYXRpb25zUmVxdWVzdBozLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2VhcmNoQ29udmVyc2F0aW9uc1Jlc3BvbnNlIgASgwEKFEdldEFnZW50VGVhbU1ldGFkYXRhEjMuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRBZ2VudFRlYW1NZXRhZGF0YVJlcXVlc3QaNC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldEFnZW50VGVhbU1ldGFkYXRhUmVzcG9uc2UiABKMAQoXR2V0Q29kZUZyZXF1ZW5jeUZvclJlcG8SNi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldENvZGVGcmVxdWVuY3lGb3JSZXBvUmVxdWVzdBo3LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0Q29kZUZyZXF1ZW5jeUZvclJlcG9SZXNwb25zZSIAEncKEFNlbmRBZ2VudE1lc3NhZ2USLy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNlbmRBZ2VudE1lc3NhZ2VSZXF1ZXN0GjAuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TZW5kQWdlbnRNZXNzYWdlUmVzcG9uc2UiABJ9ChJEZWxldGVBZ2VudE1lc3NhZ2USMS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkRlbGV0ZUFnZW50TWVzc2FnZVJlcXVlc3QaMi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkRlbGV0ZUFnZW50TWVzc2FnZVJlc3BvbnNlIgASegoRR2V0TG9hZENvZGVBc3Npc3QSMC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldExvYWRDb2RlQXNzaXN0UmVxdWVzdBoxLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0TG9hZENvZGVBc3Npc3RSZXNwb25zZSIAEn0KEkdldEF2YWlsYWJsZU1vZGVscxIxLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0QXZhaWxhYmxlTW9kZWxzUmVxdWVzdBoyLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0QXZhaWxhYmxlTW9kZWxzUmVzcG9uc2UiABKPAQoYUmV0cmlldmVVc2VyUXVvdGFTdW1tYXJ5EjcuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZXRyaWV2ZVVzZXJRdW90YVN1bW1hcnlSZXF1ZXN0GjguZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZXRyaWV2ZVVzZXJRdW90YVN1bW1hcnlSZXNwb25zZSIAEm4KDUNyZWF0ZVByb2plY3QSLC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNyZWF0ZVByb2plY3RSZXF1ZXN0Gi0uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5DcmVhdGVQcm9qZWN0UmVzcG9uc2UiABJ9ChJDcmVhdGVNYWdpY1Byb2plY3QSMS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNyZWF0ZU1hZ2ljUHJvamVjdFJlcXVlc3QaMi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNyZWF0ZU1hZ2ljUHJvamVjdFJlc3BvbnNlIgAShgEKFUdldFBlcm1pc3Npb25TZXR0aW5ncxI0LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0UGVybWlzc2lvblNldHRpbmdzUmVxdWVzdBo1LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0UGVybWlzc2lvblNldHRpbmdzUmVzcG9uc2UiABKPAQoYVXBkYXRlUGVybWlzc2lvblNldHRpbmdzEjcuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5VcGRhdGVQZXJtaXNzaW9uU2V0dGluZ3NSZXF1ZXN0GjguZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5VcGRhdGVQZXJtaXNzaW9uU2V0dGluZ3NSZXNwb25zZSIAEm4KDVVwZGF0ZVByb2plY3QSLC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlVwZGF0ZVByb2plY3RSZXF1ZXN0Gi0uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5VcGRhdGVQcm9qZWN0UmVzcG9uc2UiABJuCg1EZWxldGVQcm9qZWN0EiwuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5EZWxldGVQcm9qZWN0UmVxdWVzdBotLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRGVsZXRlUHJvamVjdFJlc3BvbnNlIgASjAEKF0dlbmVyYXRlRW52aXJvbm1lbnROYW1lEjYuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZW5lcmF0ZUVudmlyb25tZW50TmFtZVJlcXVlc3QaNy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdlbmVyYXRlRW52aXJvbm1lbnROYW1lUmVzcG9uc2UiABKMAQoXQWRkRW52aXJvbm1lbnRUb1Byb2plY3QSNi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkFkZEVudmlyb25tZW50VG9Qcm9qZWN0UmVxdWVzdBo3LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQWRkRW52aXJvbm1lbnRUb1Byb2plY3RSZXNwb25zZSIAEoYBChVHZXRQcm9qZWN0VHJ1c3RTdGF0dXMSNC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFByb2plY3RUcnVzdFN0YXR1c1JlcXVlc3QaNS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFByb2plY3RUcnVzdFN0YXR1c1Jlc3BvbnNlIgASegoRU2V0V29ya3NwYWNlVHJ1c3QSMC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlNldFdvcmtzcGFjZVRydXN0UmVxdWVzdBoxLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU2V0V29ya3NwYWNlVHJ1c3RSZXNwb25zZSIAEm4KDVJlc29sdmVGb2xkZXISLC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlc29sdmVGb2xkZXJSZXF1ZXN0Gi0uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZXNvbHZlRm9sZGVyUmVzcG9uc2UiABJ0Cg9DbG9uZUdpdEh1YlJlcG8SLi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNsb25lR2l0SHViUmVwb1JlcXVlc3QaLy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkNsb25lR2l0SHViUmVwb1Jlc3BvbnNlIgAShQEKFFByb2plY3RVcGRhdGVzU3RyZWFtEjMuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Qcm9qZWN0VXBkYXRlc1N0cmVhbVJlcXVlc3QaNC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlByb2plY3RVcGRhdGVzU3RyZWFtUmVzcG9uc2UiADABEmgKC1JlYWRQcm9qZWN0EiouZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5SZWFkUHJvamVjdFJlcXVlc3QaKy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlYWRQcm9qZWN0UmVzcG9uc2UiABJrCgxSZWFkUHJvamVjdHMSKy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlYWRQcm9qZWN0c1JlcXVlc3QaLC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlJlYWRQcm9qZWN0c1Jlc3BvbnNlIgASawoMTGlzdFByb2plY3RzEisuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5MaXN0UHJvamVjdHNSZXF1ZXN0GiwuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5MaXN0UHJvamVjdHNSZXNwb25zZSIAEoYBChVMaXN0UmVzb3VyY2VQcm92aWRlcnMSNC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkxpc3RSZXNvdXJjZVByb3ZpZGVyc1JlcXVlc3QaNS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkxpc3RSZXNvdXJjZVByb3ZpZGVyc1Jlc3BvbnNlIgASiQEKFkxpc3RBdmFpbGFibGVSZXNvdXJjZXMSNS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkxpc3RBdmFpbGFibGVSZXNvdXJjZXNSZXF1ZXN0GjYuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5MaXN0QXZhaWxhYmxlUmVzb3VyY2VzUmVzcG9uc2UiABJ6ChFMaXN0UmVtb3RlUGx1Z2lucxIwLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuTGlzdFJlbW90ZVBsdWdpbnNSZXF1ZXN0GjEuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5MaXN0UmVtb3RlUGx1Z2luc1Jlc3BvbnNlIgASiQEKFkRpc2Nvbm5lY3RSZW1vdGVQbHVnaW4SNS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkRpc2Nvbm5lY3RSZW1vdGVQbHVnaW5SZXF1ZXN0GjYuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5EaXNjb25uZWN0UmVtb3RlUGx1Z2luUmVzcG9uc2UiABKDAQoUR2V0RGVmYXVsdFByb2plY3REaXISMy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldERlZmF1bHRQcm9qZWN0RGlyUmVxdWVzdBo0LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0RGVmYXVsdFByb2plY3REaXJSZXNwb25zZSIAEm4KDUdldEF1dGhTdGF0dXMSLC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldEF1dGhTdGF0dXNSZXF1ZXN0Gi0uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRBdXRoU3RhdHVzUmVzcG9uc2UiABJ6ChBMb2dpbldpdGhCcm93c2VyEi8uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5Mb2dpbldpdGhCcm93c2VyUmVxdWVzdBowLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuTG9naW5XaXRoQnJvd3NlclJlc3BvbnNlIgOIAgESVgoFTG9naW4SJC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkxvZ2luUmVxdWVzdBolLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuTG9naW5SZXNwb25zZSIAEnQKD0dldExvZ2luU2Vzc2lvbhIuLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0TG9naW5TZXNzaW9uUmVxdWVzdBovLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0TG9naW5TZXNzaW9uUmVzcG9uc2UiABJoCgtDYW5jZWxMb2dpbhIqLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQ2FuY2VsTG9naW5SZXF1ZXN0GisuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5DYW5jZWxMb2dpblJlc3BvbnNlIgAShgEKFVN3aXRjaExvZ2luVG9BdXRoQ29kZRI0LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU3dpdGNoTG9naW5Ub0F1dGhDb2RlUmVxdWVzdBo1LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU3dpdGNoTG9naW5Ub0F1dGhDb2RlUmVzcG9uc2UiABKAAQoTU3VibWl0TG9naW5BdXRoQ29kZRIyLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuU3VibWl0TG9naW5BdXRoQ29kZVJlcXVlc3QaMy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlN1Ym1pdExvZ2luQXV0aENvZGVSZXNwb25zZSIAEmUKCkF1dGhMb2dvdXQSKS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkF1dGhMb2dvdXRSZXF1ZXN0GiouZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5BdXRoTG9nb3V0UmVzcG9uc2UiABJrCgxIYXNBdXRoVG9rZW4SKy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkhhc0F1dGhUb2tlblJlcXVlc3QaLC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkhhc0F1dGhUb2tlblJlc3BvbnNlIgASiQEKFkdldEh1Yk9BdXRoQWNjZXNzVG9rZW4SNS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldEh1Yk9BdXRoQWNjZXNzVG9rZW5SZXF1ZXN0GjYuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRIdWJPQXV0aEFjY2Vzc1Rva2VuUmVzcG9uc2UiABJ0Cg9WYWxpZGF0ZVByb2plY3QSLi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlZhbGlkYXRlUHJvamVjdFJlcXVlc3QaLy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlZhbGlkYXRlUHJvamVjdFJlc3BvbnNlIgASdwoQR2V0R3JhbnRlZFNjb3BlcxIvLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0R3JhbnRlZFNjb3Blc1JlcXVlc3QaMC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldEdyYW50ZWRTY29wZXNSZXNwb25zZSIAEpUBChpDcmVhdGVTY3JhdGNoUHJvamVjdEZvbGRlchI5LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuQ3JlYXRlU2NyYXRjaFByb2plY3RGb2xkZXJSZXF1ZXN0GjouZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5DcmVhdGVTY3JhdGNoUHJvamVjdEZvbGRlclJlc3BvbnNlIgASdgoPU2V0dXBKZXRza2lDaGF0Ei4uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TZXR1cEpldHNraUNoYXRSZXF1ZXN0Gi8uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TZXR1cEpldHNraUNoYXRSZXNwb25zZSIAMAESiQEKFkdldFNlcnZlckNvbmZpZ3VyYXRpb24SNS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFNlcnZlckNvbmZpZ3VyYXRpb25SZXF1ZXN0GjYuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRTZXJ2ZXJDb25maWd1cmF0aW9uUmVzcG9uc2UiABJ0Cg9HZXRDYXBhYmlsaXRpZXMSLi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldENhcGFiaWxpdGllc1JlcXVlc3QaLy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldENhcGFiaWxpdGllc1Jlc3BvbnNlIgASfQoSRmV0Y2hBZG1pbkNvbnRyb2xzEjEuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5GZXRjaEFkbWluQ29udHJvbHNSZXF1ZXN0GjIuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5GZXRjaEFkbWluQ29udHJvbHNSZXNwb25zZSIAEl8KCEdldEhvdmVyEicuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXRIb3ZlclJlcXVlc3QaKC5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldEhvdmVyUmVzcG9uc2UiABJuCg1HZXREZWZpbml0aW9uEiwuZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5HZXREZWZpbml0aW9uUmVxdWVzdBotLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0RGVmaW5pdGlvblJlc3BvbnNlIgASbgoNR2V0UmVmZXJlbmNlcxIsLmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuR2V0UmVmZXJlbmNlc1JlcXVlc3QaLS5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFJlZmVyZW5jZXNSZXNwb25zZSIAEmgKC0FwcGx5VXBkYXRlEiouZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5BcHBseVVwZGF0ZVJlcXVlc3QaKy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkFwcGx5VXBkYXRlUmVzcG9uc2UiABJ0Cg9HZXRVcGRhdGVTdGF0dXMSLi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFVwZGF0ZVN0YXR1c1JlcXVlc3QaLy5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLkdldFVwZGF0ZVN0YXR1c1Jlc3BvbnNlIgASpgEKH1N1YnNjcmliZVRvQWdlbnRCcm93c2VyUmVxdWVzdHMSPi5leGEubGFuZ3VhZ2Vfc2VydmVyX3BiLlN1YnNjcmliZVRvQWdlbnRCcm93c2VyUmVxdWVzdHNSZXF1ZXN0Gj8uZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5TdWJzY3JpYmVUb0FnZW50QnJvd3NlclJlcXVlc3RzUmVzcG9uc2UiADABEpUBChpGdWxmaWxsQWdlbnRCcm93c2VyUmVxdWVzdBI5LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuRnVsZmlsbEFnZW50QnJvd3NlclJlcXVlc3RSZXF1ZXN0GjouZXhhLmxhbmd1YWdlX3NlcnZlcl9wYi5GdWxmaWxsQWdlbnRCcm93c2VyUmVxdWVzdFJlc3BvbnNlIgASoQEKHlVwZGF0ZUFnZW50QnJvd3NlclN1YnNjcmlwdGlvbhI9LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuVXBkYXRlQWdlbnRCcm93c2VyU3Vic2NyaXB0aW9uUmVxdWVzdBo+LmV4YS5sYW5ndWFnZV9zZXJ2ZXJfcGIuVXBkYXRlQWdlbnRCcm93c2VyU3Vic2NyaXB0aW9uUmVzcG9uc2UiAEJACiFjb20uZ29vZ2xlLmpldHNraS5sYW5ndWFnZV9zZXJ2ZXJQAfICFU9QRU5fVE9fT1BBUVVFX0hZQlJJRKADAWIGcHJvdG8z",
    [
      file_google_internal_cloud_code_v1internal_jetski_service,
      file_google_internal_cloud_code_v1internal_model_configs,
      file_google_internal_cloud_code_v1internal_onboarding,
      file_google_internal_cloud_code_v1internal_quota_summary,
      file_google_protobuf_struct,
      file_google_protobuf_timestamp,
      geminiCoderTrajectoryPb.file_third_party_gemini_coder_proto_trajectory,
      file_third_party_jetski_cascade_plugins_pb_cascade_plugins,
      file_third_party_jetski_chat_client_server_pb_chat_client_server,
      file_third_party_jetski_chat_pb_chat,
      file_third_party_jetski_code_edit_code_edit_pb_code_edit,
      codeiumCommonPb.file_third_party_jetski_codeium_common_pb_codeium_common,
      file_third_party_jetski_config_pb_config,
      cortexPb.file_third_party_jetski_cortex_pb_cortex,
      file_third_party_jetski_cortex_pb_custom_extensions,
      file_third_party_jetski_diff_action_pb_diff_action,
      file_third_party_jetski_host_bridge_pb_host_bridge,
      file_third_party_jetski_jetbox_state_pb_jetbox_state,
      jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
      file_third_party_jetski_plugin_context_pb_plugin_context,
      file_third_party_jetski_project_pb_project,
      file_third_party_jetski_reactive_component_pb_reactive_component,
      file_third_party_jetski_remote_agent_proxy_pb_remote_agent_proxy,
      file_third_party_jetski_vcs_pb_vcs,
    ]
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 0);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 1);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 2);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 3);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 4);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 5);
  GetLoadCodeAssistRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    6
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 7);
  GetAvailableModelsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    8
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 9);
  RetrieveUserQuotaSummaryRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    10
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 11);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 12);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 13);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 14);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 15);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 16);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 17);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 18);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 19);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 20);
  GetRemoteControlInfoRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    21
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 22);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 23);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 24);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 25);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 26);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 27);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 28);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 29);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 30);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 31);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 32);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 33);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 34);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 35);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 36);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 37);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 38);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 39);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 40);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 41);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 42);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 43);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 44);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 45);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 46);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 47);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 48);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 49);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 50);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 51);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 52);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 53);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 54);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 55);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 56);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 57);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 58);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 59);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 60);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 61);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 62);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 63);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 64);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 65);
  GetUserStatusRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    66
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 67);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 68);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 69);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 70);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 71);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 72);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 73);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 74);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 75);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 76);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 77);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 78);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 79);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 80);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 81);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 82);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 83);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 84);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 85);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 86);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 87);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 88);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 89);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 90);
  GetRepoInfosRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    91
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 92);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 93);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 94);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 95);
  GetLocalUserInfoRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    96
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 97);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 98);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 99);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 100);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 101);
  GetJJWorktreesRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    102
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 103);
  CreateWorktreeRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    104
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 105);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 106);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 107);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 108);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 109);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 110);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 111);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 112);
  GetBattleWorktreeDiffRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    113
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 114);
  CreateCitcWorkspaceRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    115
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 116);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 117);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 118);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 119);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 120);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 121);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 122);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 123);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 124);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 125);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 126);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 127);
  FetchUserInfoRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    128
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 129);
  SetUserInfoRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    130
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 131);
  GetDebugDiagnosticsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    132
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 133);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 134);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 135);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 136);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 137);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 138);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 139);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 140);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 141);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 142);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 143);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 144);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 145);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 146);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 147);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 148);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 149);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 150);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 151);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 152);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 153);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 154);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 155);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 156);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 157);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 158);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 159);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 160);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 161);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 162);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 163);
  WarmUpEnvironmentRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    164
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 165);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 166);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 167);
  GetTurnDiffRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    168
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 169);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 170);
  GetTrajectoryFileDiffsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    171
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 172);
  GetCodeActionDiffRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    173
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 174);
  NewEnvironmentArgsSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    175
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 176);
  ProjectEnvironmentConfigSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    177
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 178);
  LoadSharedTrajectoryRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    179
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 180);
  StartCascadeRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    181
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 181, 0);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 181, 1);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 181, 1, 0);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 182);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 183);
  SlashCommandDefinitionSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    184
  );
  GetSlashCommandsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    185
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 186);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 187);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 188);
  GetCascadeTrajectoryRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    189
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 190);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 191);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 192);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 193);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 194);
  GetCascadeTrajectoryStepsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    195
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 196);
  GetTrajectoryTurnsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    197
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 198);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 199);
  GetChapterTitlesRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    200
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 201);
  GetCascadeTrajectoryGeneratorMetadataRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    202
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 203);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 204);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 205);
  GetAllCascadeTrajectoriesRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    206
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 207);
  CancelCascadeInvocationRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    208
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 209);
  ForceStopCascadeTreeRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    210
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 211);
  CancelCascadeStepsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    212
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 213);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 214);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 215);
  SkipBrowserSubagentRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    216
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 217);
  EditorStateSchema = messageDesc(file_third_party_jetski_language_server_pb_language_server, 218);
  SendUserCascadeMessageRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    219
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 220);
  DetectBattleModeAutoTriggerRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    221
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 222);
  StartBattleModeRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    223
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 224);
  GetContribVariantsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    225
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 226);
  EndBattleModeRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    227
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 228);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 229);
  EliminateBattleModeArmRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    230
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 231);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 232);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 233);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 234);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 235);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 236);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 237);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 238);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 239);
  SaveMediaAsArtifactRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    240
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 241);
  DeleteMediaArtifactRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    242
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 243);
  RevertToCascadeStepRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    244
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 245);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 246);
  GetRevertPreviewRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    247
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 248);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 249);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 250);
  HandleCascadeUserInteractionRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    251
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 252);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 253);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 254);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 255);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 256);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 257);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 258);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 259);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 260);
  DeleteCascadeTrajectoryRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    261
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 262);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 263);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 264);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 265);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 266);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 267);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 268);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 269);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 270);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 271);
  SetMendelFlagOverridesRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    272
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 273);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 274);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 275);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 276);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 277);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 278);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 279);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 280);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 281);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 282);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 283);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 284);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 285);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 286);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 287);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 288);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 289);
  UpdateConversationAnnotationsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    290
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 291);
  RefreshMcpServersRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    292
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 293);
  ToggleMcpServerRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    294
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 295);
  GetMcpServerStatesRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    296
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 297);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 298);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 299);
  CompleteMcpOAuthRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    300
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 301);
  DisconnectMcpOAuthRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    302
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 303);
  StartMcpOAuthSignInRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    304
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 305);
  GetAllWorkflowsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    306
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 307);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 308);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 309);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 310);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 311);
  GetAllRulesRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    312
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 313);
  GetCustomizationStatesRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    314
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 315);
  GetAllSkillsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    316
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 317);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 318);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 319);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 320);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 321);
  ListMcpResourcesRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    322
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 323);
  ListMcpPromptsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    324
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 325);
  GetMcpPromptRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    326
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 327);
  GetMcpAppResourceRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    328
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 329);
  LaunchMcpAppRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    330
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 331);
  CallMcpAppToolRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    332
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 333);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 334);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 335);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 336);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 337);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 338);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 339);
  SendActionToChatPanelRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    340
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 341);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 342);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 343);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 344);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 345);
  GetMendelFlagsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    346
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 347);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 348);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 349);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 350);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 351);
  ConvertTrajectoryToMarkdownRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    352
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 353);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 354);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 355);
  ImportProjectFromUrlRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    356
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 357);
  CreateTrajectoryShareRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    358
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 359);
  GetAvailableCascadePluginsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    360
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 361);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 362);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 363);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 364);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 365);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 366);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 367);
  StatUriRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    368
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 369);
  ReadFileRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    370
  );
  ReadFileResponseSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    371
  );
  CheckDevToolsActivePortRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    372
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 373);
  WriteFileRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    374
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 375);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 376);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 377);
  UploadToDriveRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    378
  );
  InlineFileSchema = messageDesc(file_third_party_jetski_language_server_pb_language_server, 379);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 380);
  ReadDirRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    381
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 382);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 383);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 384);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 385);
  CreateDirectoryRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    386
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 387);
  WatchDirectoryRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    388
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 389);
  SetBrowserOpenConversationRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    390
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 391);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 392);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 393);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 394);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 395);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 396);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 397);
  RegisterInteractionRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    398
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 399);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 400);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 401);
  AnalyticsEventSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    402
  );
  RecordAnalyticsEventRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    403
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 404);
  RecordErrorRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    405
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 406);
  RecordObservabilityDataRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    407
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 408);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 409);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 410);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 411);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 412);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 413);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 414);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 415);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 416);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 417);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 418);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 419);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 420);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 421);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 422);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 423);
  ListPagesRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    424
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 425);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 426);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 427);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 428);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 429);
  OpenUrlRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    430
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 431);
  FocusUserPageRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    432
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 433);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 434);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 435);
  CaptureConsoleLogsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    436
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 437);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 438);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 439);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 440);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 441);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 442);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 443);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 444);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 445);
  CaptureScreenshotRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    446
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 447);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 448);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 449);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 450);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 451);
  HandleScreenRecordingRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    452
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 453);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 454);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 455);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 456);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 457);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 458);
  GetAgentScriptsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    459
  );
  GetAgentScriptsResponseSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    460
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 461);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 462);
  ListCustomizationPathsByFileRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    463
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 464);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 465);
  UpdateCustomizationPathsFileRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    466
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 467);
  UpdateCustomizationRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    468
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 469);
  GetAllPluginsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    470
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 471);
  PluginSchema = messageDesc(file_third_party_jetski_language_server_pb_language_server, 472);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 473);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 474);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 475);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 476);
  GetPluginRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    477
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 478);
  ResolveCommandPluginRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    479
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 480);
  GetBuildWithGooglePluginsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    481
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 482);
  DownloadBuildWithGooglePluginRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    483
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 484);
  DeletePluginRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    485
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 486);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 487);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 488);
  ListPluginAuthProvidersRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    489
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 490);
  SignInPluginAuthProviderRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    491
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 492);
  SignOutPluginAuthProviderRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    493
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 494);
  SetDefaultPluginAuthAccountRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    495
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 496);
  SetPluginAuthAccountLabelRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    497
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 498);
  StartPluginAuthSignInRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    499
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 500);
  DeleteSkillRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    501
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 502);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 503);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 504);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 505);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 506);
  PluginFacetSchema = messageDesc(file_third_party_jetski_language_server_pb_language_server, 507);
  SkillFacetSchema = messageDesc(file_third_party_jetski_language_server_pb_language_server, 508);
  MarketplaceCustomizationSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    509
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 510);
  GetMarketplaceBundlesRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    511
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 512);
  SearchMarketplaceRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    513
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 514);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 515);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 516);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 517);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 518);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 519);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 520);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 521);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 522);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 523);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 524);
  GetMarketplaceFeaturedRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    525
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 526);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 527);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 528);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 529);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 530);
  GetOnboardingPersonasRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    531
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 532);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 533);
  GetMarketplaceCustomizationRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    534
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 535);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 536);
  InstallCustomizationRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    537
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 538);
  IncludeBundleMemberRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    539
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 540);
  GetTokenBaseRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    541
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 542);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 543);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 544);
  ValidateTerminalSetupScriptRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    545
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 546);
  JetboxWriteStateRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    547
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 548);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 549);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 550);
  JetboxReadAppStateRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    551
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 552);
  JetboxReadUserConfigRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    553
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 554);
  JetboxWriteSummaryRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    555
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 556);
  JetboxDeleteSummaryRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    557
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 558);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 559);
  JetboxSubscribeToSummariesResponseSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    560
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 561);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 562);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 563);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 564);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 565);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 566);
  SearchFilesRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    567
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 568);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 569);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 570);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 571);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 572);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 573);
  SearchConversationsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    574
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 575);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 576);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 577);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 578);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 579);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 580);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 581);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 582);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 583);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 584);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 585);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 586);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 587);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 588);
  ForkConversationRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    589
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 590);
  SendAgentMessageRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    591
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 592);
  DeleteAgentMessageRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    593
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 594);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 595);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 596);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 597);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 598);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 599);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 600);
  GetSidecarEventsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    601
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 602);
  GetSidecarLogsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    603
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 604);
  ListSidecarLogFilesRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    605
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 606);
  ManageSidecarRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    607
  );
  ResolveSidecarConfigRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    608
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 609);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 610);
  ListTriggerOptionsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    611
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 612);
  ListTriggersRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    613
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 614);
  CreateTriggerRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    615
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 616);
  UpdateTriggerRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    617
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 618);
  DeleteTriggerRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    619
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 620);
  RunTriggerRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    621
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 622);
  ListEnvironmentsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    623
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 624);
  DeleteAllUserDataRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    625
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 626);
  GetUserDataDeletionStatusRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    627
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 628);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 628, 0);
  StartAudioTranscriptionRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    629
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 630);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 631);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 632);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 633);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 634);
  SendAudioChunkRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    635
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 636);
  EndAudioSessionRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    637
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 638);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 639);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 640);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 641);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 642);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 643);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 644);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 645);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 646);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 647);
  GetInputCompletionRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    648
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 649);
  SendInputCompletionFeedbackRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    650
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 651);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 652);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 653);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 654);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 655);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 656);
  CogWorkspaceOptionsSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    657
  );
  CreateMagicProjectRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    658
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 659);
  GetPermissionSettingsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    660
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 661);
  UpdatePermissionSettingsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    662
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 663);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 664);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 665);
  ListResourceProvidersRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    666
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 667);
  ListAvailableResourcesRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    668
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 669);
  ListRemotePluginsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    670
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 671);
  DisconnectRemotePluginRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    672
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 673);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 674);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 675);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 676);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 677);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 678);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 679);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 680);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 681);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 682);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 683);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 684);
  GenerateEnvironmentNameRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    685
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 686);
  AddEnvironmentToProjectRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    687
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 688);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 689);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 690);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 691);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 692);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 693);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 694);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 695);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 696);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 697);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 698);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 699);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 700);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 701);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 702);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 702, 0);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 703);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 704);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 705);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 706);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 707);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 708);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 709);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 710);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 711);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 712);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 713);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 714);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 715);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 716);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 717);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 718);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 719);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 720);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 721);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 722);
  ResolveFolderRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    723
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 724);
  CloneGitHubRepoRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    725
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 726);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 727);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 728);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 729);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 730);
  ResolveWorkspaceUrlPreviewRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    731
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 732);
  SearchDriveFilesRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    733
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 734);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 735);
  GetChangelistStatusRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    736
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 737);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 738);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 739);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 740);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 741);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 742);
  GetGerritChangeStatusRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    743
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 744);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 745);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 746);
  GetGoogleChatLinkInfoRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    747
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 748);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 749);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 750);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 751);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 752);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 753);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 754);
  GetGitHubPullRequestsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    755
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 756);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 757);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 758);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 759);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 760);
  CreateScratchProjectFolderRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    761
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 762);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 763);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 764);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 765);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 766);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 767);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 768);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 769);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 770);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 771);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 772);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 773);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 774);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 775);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 776);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 777);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 778);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 779);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 780);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 781);
  WatchVersionControlStateRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    782
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 783);
  GetVersionControlFileContentRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    784
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 785);
  GetCommitDetailsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    786
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 787);
  CheckoutCommitRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    788
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 789);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 790);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 791);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 792);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 793);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 794);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 795);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 796);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 797);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 798);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 799);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 800);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 801);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 802);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 803);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 804);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 805);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 806);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 807);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 808);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 809);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 810);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 811);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 812);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 813);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 814);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 815);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 816);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 817);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 818);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 819);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 820);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 821);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 822);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 823);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 824);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 825);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 826);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 827);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 828);
  GitStageRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    829
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 830);
  GitUnstageRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    831
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 832);
  GitCommitRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    833
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 834);
  GitDiscardRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    835
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 836);
  GitPushRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    837
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 838);
  FetchAdminControlsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    839
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 840);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 840, 0);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 840, 0, 0);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 840, 0, 1);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 840, 1);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 840, 2);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 840, 3);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 840, 3, 0);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 840, 4);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 840, 0);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 841);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 842);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 843);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 844);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 845);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 846);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 847);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 848);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 849);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 850);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 851);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 852);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 853);
  GetHoverRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    854
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 855);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 856);
  GetDefinitionRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    857
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 858);
  GetReferencesRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    859
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 860);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 861);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 862);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 863);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 864);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 865);
  ListContextProvidersRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    866
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 867);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 868);
  SearchContextRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    869
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 870);
  ResolveContextUriRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    871
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 872);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 873);
  AgentBrowserWireResponseSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    874
  );
  SubscribeToAgentBrowserRequestsRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    875
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 876);
  FulfillAgentBrowserRequestRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    877
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 878);
  UpdateAgentBrowserSubscriptionRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    879
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 880);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 881);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 882);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 883);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 884);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 885);
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 886);
  GetVoiceCallDebugRequestSchema = messageDesc(
    file_third_party_jetski_language_server_pb_language_server,
    887
  );
  messageDesc(file_third_party_jetski_language_server_pb_language_server, 888);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 0);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 1);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 2);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 3);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 4);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 5);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 6);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 7);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 8);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 9);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 10);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 11);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 12);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 13);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 14);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 15);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 16);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 17);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 18);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 19);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 20);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 21);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 22);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 23);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 24);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 25);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 26);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 27);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 28);
  GitHubPullRequestErrorCode = {
    GITHUB_PULL_REQUEST_ERROR_CODE_UNSPECIFIED: 0,
    GITHUB_PULL_REQUEST_ERROR_CODE_NOT_SIGNED_IN: 1,
    GITHUB_PULL_REQUEST_ERROR_CODE_CORP_AUTH_REQUIRED: 2,
    GITHUB_PULL_REQUEST_ERROR_CODE_NOT_FOUND: 3,
    GITHUB_PULL_REQUEST_ERROR_CODE_RATE_LIMITED: 4,
    GITHUB_PULL_REQUEST_ERROR_CODE_HOST_NOT_ALLOWED: 5,
    GITHUB_PULL_REQUEST_ERROR_CODE_UNSUPPORTED: 6,
    GITHUB_PULL_REQUEST_ERROR_CODE_FAILED: 7,
    0: "GITHUB_PULL_REQUEST_ERROR_CODE_UNSPECIFIED",
    1: "GITHUB_PULL_REQUEST_ERROR_CODE_NOT_SIGNED_IN",
    2: "GITHUB_PULL_REQUEST_ERROR_CODE_CORP_AUTH_REQUIRED",
    3: "GITHUB_PULL_REQUEST_ERROR_CODE_NOT_FOUND",
    4: "GITHUB_PULL_REQUEST_ERROR_CODE_RATE_LIMITED",
    5: "GITHUB_PULL_REQUEST_ERROR_CODE_HOST_NOT_ALLOWED",
    6: "GITHUB_PULL_REQUEST_ERROR_CODE_UNSUPPORTED",
    7: "GITHUB_PULL_REQUEST_ERROR_CODE_FAILED",
  };
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 29);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 30);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 31);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 32);
  enumDesc(file_third_party_jetski_language_server_pb_language_server, 33);
  LanguageServerService = file_third_party_jetski_language_server_pb_language_server.services[0];
  CONTROL_CHARS_REGEX = /[\x00-\x1f\x7f]/;
  INVALID_EXTENSION_CHARS_REGEX = /[/\\*?#:;\s\x00-\x1f\x7f]/;
  INVALID_FILENAME_CHARS_REGEX = /[/\\*\x00-\x1f\x7f]/;
  URI_SCHEME_REGEX = /^[a-z][a-z0-9+.-]+$/;
  URI_SCHEME_PREFIX_REGEX = /^([A-Za-z][A-Za-z0-9+.-]+):(?!:)/;
  HANDLER_ID_REGEX = /^[a-z0-9][a-z0-9._-]*$/;
  PLUGIN_HANDLER_SEGMENT_REGEX = /^[A-Za-z0-9._~-]+$/;
  NATIVE_HANDLER_ID_REGEX = /^[A-Za-z0-9][A-Za-z0-9._!-]*$/;
  Ii = (id) => id;
  asProjectId = (projectId) => projectId;
  asWorkspaceUri = (uri) => uri;
  asWorkspaceUri2 = (uri) => uri;
  ABFS_LABEL_SUFFIX_REGEX = /\(ABFS(?:-[^)]+)?\)$/;
  runtimeHosts = {
    Electron: buildRuntimeHostTree("electron", {
      GeminiApp: {
        suffix: "gemini-app",
      },
      AndroidDesktop: {
        suffix: "android-desktop",
      },
    }),
    Web: buildRuntimeHostTree("web", {
      Desktop: {
        suffix: "desktop",
        variants: {
          RemoteControl: {
            suffix: "remote-control",
            variants: {
              Pwa: {
                suffix: "pwa",
              },
            },
          },
          RemoteAgents: {
            suffix: "remote-agents",
            variants: {
              Pwa: {
                suffix: "pwa",
              },
            },
          },
          Pwa: {
            suffix: "pwa",
          },
        },
      },
      Mobile: {
        suffix: "mobile",
        variants: {
          RemoteControl: {
            suffix: "remote-control",
            variants: {
              Pwa: {
                suffix: "pwa",
              },
            },
          },
          RemoteAgents: {
            suffix: "remote-agents",
            variants: {
              Pwa: {
                suffix: "pwa",
              },
            },
          },
          Pwa: {
            suffix: "pwa",
          },
        },
      },
    }),
    Extension: buildRuntimeHostTree("extension", {
      Cider: {
        suffix: "cider",
      },
      VsCode: {
        suffix: "vs-code",
      },
      AgyIde: {
        suffix: "antigravity-ide",
      },
      VisualStudio: {
        suffix: "visual-studio",
      },
      Eclipse: {
        suffix: "eclipse",
      },
    }),
  };
  set4 = new Set(collectNestedStrings(runtimeHosts));
  CONTRAST_SURFACE_PRESETS = {
    [1]: {
      darkPct: "5%",
      darkAlpha: 0.05,
      lightPct: "7.5%",
      lightAlpha: 0.075,
      mutedPct: "2.5%",
      secondaryDarkPct: "12%",
      secondaryLightPct: "6%",
      cardDarkPct: "5%",
    },
    [2]: {
      darkPct: "10%",
      darkAlpha: 0.1,
      lightPct: "12%",
      lightAlpha: 0.12,
      mutedPct: "4%",
      secondaryDarkPct: "14%",
      secondaryLightPct: "8%",
      cardDarkPct: "6.5%",
    },
  };
  CONVERSATION_MAX_WIDTHS = {
    [1]: "48rem",
    [2]: "40rem",
    [3]: "60rem",
    [4]: "100%",
  };
  ArtifactWidth = {
    DEFAULT: 1,
    WIDE: 2,
    FILL: 3,
    1: "DEFAULT",
    2: "WIDE",
    3: "FILL",
  };
  ARTIFACT_MAX_WIDTH_MAP = {
    [1]: "56rem",
    [2]: "80rem",
    [3]: "none",
  };
  OnboardingRole = {
    DEVELOPER: 1,
    NON_TECHNICAL: 2,
    1: "DEVELOPER",
    2: "NON_TECHNICAL",
  };
  options3 = [12, 14, 16];
  HOST_SETTINGS_SCREENS = ["Projects", "Agents", "Environments"];
  OnboardingScreen = {
    WELCOME: 0,
    THEME: 1,
    AUTH: 2,
    SUMMARY: 3,
    FINISHED: 4,
    SETTING_UP: 5,
    USAGE_MODE: 6,
    TERMS: 7,
    BUILD_WITH_GOOGLE: 8,
    CAPABILITIES: 9,
    ROLE_SELECTION: 10,
    0: "WELCOME",
    1: "THEME",
    2: "AUTH",
    3: "SUMMARY",
    4: "FINISHED",
    5: "SETTING_UP",
    6: "USAGE_MODE",
    7: "TERMS",
    8: "BUILD_WITH_GOOGLE",
    9: "CAPABILITIES",
    10: "ROLE_SELECTION",
  };
  joinClassNames = (...classNames) => classNames.filter(Boolean).join(" ");
  map = new Map();
  DARK_SEMANTIC_COLORS = {
    error: "#de5555",
    warning: "#f3c949",
    link: "#6a9fcb",
    success: "#7aae66",
    code: "#d7ba7d",
  };
  DARK_CHART_COLORS = "#60a5fa #fbbf24 #34d399 #c084fc #fb7185 #38bdf8".split(" ");
  LIGHT_SEMANTIC_COLORS = {
    error: "#f05151",
    warning: "#ac830b",
    link: "#3e8ed1",
    success: "#58983f",
    code: "#a31515",
  };
  LIGHT_CHART_COLORS = "#1d4ed8 #b45309 #15803d #7e22ce #be123c #0369a1".split(" ");
  ATOM_ONE_LIGHT_THEME = {
    themeName: "Atom One Light",
    uiTheme: "vs",
    colors: {
      "activityBar.background": "#FAFAFA",
      "activityBar.foreground": "#121417",
      "editorInlayHint.background": "#F5F5F5",
      "editorInlayHint.foreground": "#AFB2BB",
      "notebook.cellEditorBackground": "#F5F5F5",
      "activityBarBadge.background": "#526FFF",
      "activityBarBadge.foreground": "#FFFFFF",
      "button.background": "#5871EF",
      "button.foreground": "#FFFFFF",
      "button.hoverBackground": "#6B83ED",
      "diffEditor.insertedTextBackground": "#66e87b38",
      "diffEditor.removedTextBackground": "#f5918240",
      "diffEditor.insertedLineBackground": "#66e87b1f",
      "diffEditor.removedLineBackground": "#f5918233",
      "dropdown.background": "#FFFFFF",
      "dropdown.border": "#DBDBDC",
      "editorIndentGuide.activeBackground": "#626772",
      "editor.background": "#FAFAFA",
      "editor.foreground": "#383A42",
      "editor.lineHighlightBackground": "#383A420C",
      "editor.selectionBackground": "#E5E5E6",
      "editorCursor.foreground": "#526FFF",
      "editor.findMatchHighlightBackground": "#526FFF33",
      "editorGroup.background": "#EAEAEB",
      "editorGroup.dropBackground": "#383A4233",
      "editorGroup.border": "#DBDBDC",
      "editorGroupHeader.tabsBackground": "#EAEAEB",
      "editorIndentGuide.background": "#383A4233",
      "editorLineNumber.foreground": "#9D9D9F",
      "editorLineNumber.activeForeground": "#383A42",
      "editorWhitespace.foreground": "#383A4233",
      "editorRuler.foreground": "#383A4233",
      "editorHoverWidget.background": "#EAEAEB",
      "editorHoverWidget.border": "#DBDBDC",
      "editorSuggestWidget.background": "#EAEAEB",
      "editorSuggestWidget.border": "#DBDBDC",
      "editorSuggestWidget.selectedBackground": "#FFFFFF",
      "editorWidget.background": "#EAEAEB",
      "editorWidget.border": "#E5E5E6",
      "input.background": "#FFFFFF",
      "input.border": "#DBDBDC",
      focusBorder: "#526FFF",
      "keybindingLabel.background": "#DBDBDC",
      "list.activeSelectionBackground": "#DBDBDC",
      "list.activeSelectionForeground": "#232324",
      "list.focusBackground": "#DBDBDC",
      "list.hoverBackground": "#DBDBDC66",
      "list.highlightForeground": "#121417",
      "list.inactiveSelectionBackground": "#DBDBDC",
      "list.inactiveSelectionForeground": "#232324",
      "notification.background": "#333333",
      "pickerGroup.border": "#526FFF",
      "scrollbarSlider.background": "#4E566680",
      "scrollbarSlider.activeBackground": "#747D9180",
      "scrollbarSlider.hoverBackground": "#5A637580",
      "sideBar.background": "#EAEAEB",
      "sideBarSectionHeader.background": "#FAFAFA",
      "statusBar.background": "#EAEAEB",
      "statusBar.foreground": "#424243",
      "statusBarItem.hoverBackground": "#DBDBDC",
      "statusBar.noFolderBackground": "#EAEAEB",
      "tab.activeBackground": "#FAFAFA",
      "tab.activeForeground": "#121417",
      "tab.border": "#DBDBDC",
      "tab.inactiveBackground": "#EAEAEB",
      "textLink.foreground": "#526FFF",
      "titleBar.activeBackground": "#EAEAEB",
      "titleBar.activeForeground": "#424243",
      "titleBar.inactiveBackground": "#EAEAEB",
      "titleBar.inactiveForeground": "#424243",
      "statusBar.debuggingForeground": "#FFFFFF",
      "extensionButton.prominentBackground": "#3BBA54",
      "extensionButton.prominentHoverBackground": "#4CC263",
      "badge.background": "#526FFF",
      "badge.foreground": "#FFFFFF",
      "peekView.border": "#526FFF",
      "peekViewResult.background": "#EAEAEB",
      "peekViewResult.selectionBackground": "#DBDBDC",
      "peekViewTitle.background": "#FFFFFF",
      "peekViewEditor.background": "#FFFFFF",
      "quickInput.background": "#EAEAEB",
      "quickInputList.focusBackground": "#DBDBDC",
      "quickInputList.focusForeground": "#232324",
      "banner.background": "#999A9A",
      "banner.foreground": "#232324",
    },
    tokenColors: [],
  };
  ATOM_ONE_DARK_THEME = {
    themeName: "Atom One Dark",
    uiTheme: "vs-dark",
    colors: {
      "activityBar.background": "#333842",
      "activityBar.foreground": "#D7DAE0",
      "editorInlayHint.background": "#2C313A",
      "editorInlayHint.foreground": "#636e83",
      "notebook.cellEditorBackground": "#2C313A",
      "activityBarBadge.background": "#528BFF",
      "activityBarBadge.foreground": "#D7DAE0",
      "button.background": "#4D78CC",
      "button.foreground": "#FFFFFF",
      "button.hoverBackground": "#6087CF",
      "diffEditor.insertedTextBackground": "#1e86383c",
      "diffEditor.removedTextBackground": "#ff000034",
      "diffEditor.insertedLineBackground": "#1e863829",
      "diffEditor.removedLineBackground": "#ff00001f",
      "dropdown.background": "#353b45",
      "dropdown.border": "#181A1F",
      "editorIndentGuide.activeBackground": "#626772",
      "editor.background": "#282C34",
      "editor.foreground": "#ABB2BF",
      "editor.lineHighlightBackground": "#99BBFF0A",
      "editor.selectionBackground": "#3E4451",
      "editorCursor.foreground": "#528BFF",
      "editor.findMatchHighlightBackground": "#528BFF3D",
      "editorGroup.background": "#21252B",
      "editorGroup.dropBackground": "#528BFF3D",
      "editorGroup.border": "#181A1F",
      "editorGroupHeader.tabsBackground": "#21252B",
      "editorIndentGuide.background": "#ABB2BF26",
      "editorLineNumber.foreground": "#636D83",
      "editorLineNumber.activeForeground": "#ABB2BF",
      "editorWhitespace.foreground": "#ABB2BF26",
      "editorRuler.foreground": "#ABB2BF26",
      "editorHoverWidget.background": "#21252B",
      "editorHoverWidget.border": "#181A1F",
      "editorSuggestWidget.background": "#21252B",
      "editorSuggestWidget.border": "#181A1F",
      "editorSuggestWidget.selectedBackground": "#2C313A",
      "editorWidget.background": "#21252B",
      "editorWidget.border": "#3A3F4B",
      "input.background": "#1B1D23",
      "input.border": "#181A1F",
      focusBorder: "#528BFF",
      "keybindingLabel.background": "#3E4451",
      "list.activeSelectionBackground": "#2C313A",
      "list.activeSelectionForeground": "#D7DAE0",
      "list.focusBackground": "#2C313A",
      "list.hoverBackground": "#2C313A66",
      "list.highlightForeground": "#D7DAE0",
      "list.inactiveSelectionBackground": "#2C313A",
      "list.inactiveSelectionForeground": "#D7DAE0",
      "notification.background": "#21252B",
      "pickerGroup.border": "#528BFF",
      "scrollbarSlider.background": "#4E566680",
      "scrollbarSlider.activeBackground": "#747D9180",
      "scrollbarSlider.hoverBackground": "#5A637580",
      "sideBar.background": "#21252B",
      "sideBarSectionHeader.background": "#333842",
      "statusBar.background": "#21252B",
      "statusBar.foreground": "#9DA5B4",
      "statusBarItem.hoverBackground": "#2C313A",
      "statusBar.noFolderBackground": "#21252B",
      "tab.activeBackground": "#282C34",
      "tab.activeForeground": "#D7DAE0",
      "tab.border": "#181A1F",
      "tab.inactiveBackground": "#21252B",
      "textLink.foreground": "#528BFF",
      "titleBar.activeBackground": "#21252B",
      "titleBar.activeForeground": "#9DA5B4",
      "titleBar.inactiveBackground": "#21252B",
      "titleBar.inactiveForeground": "#9DA5B4",
      "statusBar.debuggingForeground": "#FFFFFF",
      "extensionButton.prominentBackground": "#2BA143",
      "extensionButton.prominentHoverBackground": "#37AF4E",
      "badge.background": "#528BFF",
      "badge.foreground": "#D7DAE0",
      "peekView.border": "#528BFF",
      "peekViewResult.background": "#21252B",
      "peekViewResult.selectionBackground": "#2C313A",
      "peekViewTitle.background": "#1B1D23",
      "peekViewEditor.background": "#1B1D23",
      "quickInput.background": "#21252B",
      "quickInputList.focusBackground": "#2C313A",
      "quickInputList.focusForeground": "#D7DAE0",
      "banner.background": "#2C313A",
      "banner.foreground": "#D7DAE0",
    },
    tokenColors: [],
  };
  extUri2 = new (class {
    constructor(JSC$6100__ignorePathCasing) {
      this.JSC$6100__ignorePathCasing = JSC$6100__ignorePathCasing;
    }
    compare(uriA, uriB, ignoreFragment = false) {
      if (uriA === uriB) {
        uriB = 0;
      } else {
        uriA = this.getComparisonKey(uriA, ignoreFragment);
        uriB = this.getComparisonKey(uriB, ignoreFragment);
        uriB = uriA < uriB ? -1 : uriA > uriB ? 1 : 0;
      }
      return uriB;
    }
    isEqual(uriA, uriB, ignoreFragment = false) {
      return uriA === uriB
        ? true
        : uriA && uriB
          ? this.getComparisonKey(uriA, ignoreFragment) ===
            this.getComparisonKey(uriB, ignoreFragment)
          : false;
    }
    getComparisonKey(uri, ignoreFragment = false) {
      return uri
        .with({
          path: this.JSC$6100__ignorePathCasing(uri) ? uri.path.toLowerCase() : undefined,
          fragment: ignoreFragment ? null : undefined,
        })
        .toString();
    }
    isEqualOrParent(base, parentCandidate, ignoreFragment = false) {
      if (base.scheme === parentCandidate.scheme) {
        if (base.scheme === "file")
          return (
            isEqualOrParent(
              uriToFsPath2(base),
              uriToFsPath2(parentCandidate),
              this.JSC$6100__ignorePathCasing(base)
            ) &&
            base.query === parentCandidate.query &&
            (ignoreFragment || base.fragment === parentCandidate.fragment)
          );
        if (extUriIsEqualAuthority(base.authority, parentCandidate.authority))
          return (
            isEqualOrParent(
              base.path,
              parentCandidate.path,
              this.JSC$6100__ignorePathCasing(base),
              "/"
            ) &&
            base.query === parentCandidate.query &&
            (ignoreFragment || base.fragment === parentCandidate.fragment)
          );
      }
      return false;
    }
    basenameOrAuthority(uri) {
      return extUriBasename(uri) || uri.authority;
    }
    basename(uri) {
      return posix2.basename(uri.path);
    }
    extname(uri) {
      return posix2.extname(uri.path);
    }
    dirname(uri) {
      if (uri.path.length === 0) return uri;
      if (uri.scheme === "file") var path = createFileUri(pathDirname(uriToFsPath2(uri))).path;
      else {
        path = posix2.dirname(uri.path);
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
        uri.scheme === "file"
          ? createFileUri(pathNormalize(uriToFsPath2(uri))).path
          : posix2.normalize(uri.path);
      return uri.with({
        path: path,
      });
    }
    relativePath(from, to) {
      if (from.scheme === to.scheme && extUriIsEqualAuthority(from.authority, to.authority)) {
        if (from.scheme === "file") {
          var path = pathRelative(uriToFsPath2(from), uriToFsPath2(to));
          return isWindowsPlatform ? path.replace(/[\\/]/g, posix2.sep) : path;
        }
        path = from.path || "/";
        to = to.path || "/";
        if (this.JSC$6100__ignorePathCasing(from)) {
          from = 0;
          for (
            let minLength = Math.min(path.length, to.length);
            from < minLength &&
            (path.charCodeAt(from) === to.charCodeAt(from) ||
              path.charAt(from).toLowerCase() === to.charAt(from).toLowerCase());
            from++
          );
          path = to.substr(0, from) + path.substr(from);
        }
        return posix2.relative(path, to);
      }
    }
    resolvePath(base, path) {
      if (base.scheme === "file") {
        path = createFileUri(pathResolve(uriToFsPath2(base), path));
        return base.with({
          authority: path.authority,
          path: path.path,
        });
      }
      if (path.indexOf("/") === -1) {
        path = path.replace(/[\\/]/g, posix2.sep);
      }
      if (/^[a-zA-Z]:(\/|$)/.test(path)) {
        path = "/" + path;
      }
      return base.with({
        path: posix2.resolve(base.path, path),
      });
    }
    isAbsolutePath(uri) {
      return !!uri.path && uri.path[0] === "/";
    }
    isEqualAuthority(authorityA, authorityB) {
      return (
        authorityA === authorityB ||
        (authorityA !== undefined &&
          authorityB !== undefined &&
          authorityA.length === authorityB.length &&
          compareSubstringIgnoreCase(authorityA, authorityB) === 0)
      );
    }
    hasTrailingPathSeparator(uri, sep = pathSep) {
      if (uri.scheme === "file") {
        uri = uriToFsPath2(uri);
        return uri.length > getRoot(uri).length && uri[uri.length - 1] === sep;
      }
      sep = uri.path;
      return (
        sep.length > 1 &&
        sep.charCodeAt(sep.length - 1) === 47 &&
        !/^[a-zA-Z]:(\/$|\\$)/.test(uri.fsPath)
      );
    }
    removeTrailingPathSeparator(uri, sep = pathSep) {
      return extUriHasTrailingPathSeparator(uri, sep)
        ? uri.with({
            path: uri.path.substr(0, uri.path.length - 1),
          })
        : uri;
    }
    addTrailingPathSeparator(uri, sep = pathSep) {
      if (uri.scheme === "file") {
        var isRoot = uriToFsPath2(uri);
        isRoot =
          isRoot !== undefined &&
          isRoot.length === getRoot(isRoot).length &&
          isRoot[isRoot.length - 1] === sep;
      } else {
        sep = "/";
        isRoot = uri.path;
        isRoot = isRoot.length === 1 && isRoot.charCodeAt(isRoot.length - 1) === 47;
      }
      return isRoot || extUriHasTrailingPathSeparator(uri, sep)
        ? uri
        : uri.with({
            path: uri.path + "/",
          });
    }
  })(() => false);
  extUri2.isEqual.bind(extUri2);
  extUri2.isEqualOrParent.bind(extUri2);
  extUri2.getComparisonKey.bind(extUri2);
  extUri2.basenameOrAuthority.bind(extUri2);
  extUriBasename = extUri2.basename.bind(extUri2);
  extUri2.extname.bind(extUri2);
  extUri2.dirname.bind(extUri2);
  extUri2.normalizePath.bind(extUri2);
  extUriRelativePath = extUri2.relativePath.bind(extUri2);
  extUri2.resolvePath.bind(extUri2);
  extUri2.isAbsolutePath.bind(extUri2);
  extUriIsEqualAuthority = extUri2.isEqualAuthority.bind(extUri2);
  extUriHasTrailingPathSeparator = extUri2.hasTrailingPathSeparator.bind(extUri2);
  extUri2.removeTrailingPathSeparator.bind(extUri2);
  extUri2.addTrailingPathSeparator.bind(extUri2);
  MendelFlagOverrideSync = class {
    constructor(send) {
      this.send = send;
      this.desired = {};
      this.appliedKey = serializeFlagOverridesKey({});
      this.dirty = false;
    }
    set(overrides) {
      var desired = {};
      for (let [key, rawValue] of Object.entries(overrides)) {
        overrides = key;
        let value = rawValue;
        if (typeof value === "boolean") {
          desired[overrides] = value;
        }
      }
      this.desired = desired;
      return this.flush();
    }
    retry() {
      return this.flush();
    }
    flush() {
      return this.flushing
        ? ((this.dirty = true), this.flushing)
        : serializeFlagOverridesKey(this.desired) === this.appliedKey
          ? Promise.resolve()
          : (this.flushing = flushMendelFlagOverrides(this));
    }
  };
  MendelExperimentProvider = class {
    constructor(lsClient) {
      this.lsClient = lsClient;
      this.experimentEnabledProviders = new Map();
      this.experimentStringProviders = new Map();
      this.pollTimer = null;
      this.loaded = false;
      this.stateProvider = new ObservableState({});
      this.flagOverrideSync = new MendelFlagOverrideSync(async (overrides) => {
        await this.lsClient.setMendelFlagOverrides(
          create(SetMendelFlagOverridesRequestSchema, {
            overrides: overrides,
          })
        );
      });
      this.initPromise = fetchMendelExperiments(this);
      startMendelPollTimer(this);
    }
    get onDidChange() {
      return this.stateProvider.onDidChange;
    }
    isLoaded() {
      return this.loaded;
    }
    get experiments() {
      return this.stateProvider.getState();
    }
    dispose() {
      clearMendelPollTimer(this);
      this.stateProvider.dispose();
      for (let enabledProvider of this.experimentEnabledProviders.values())
        enabledProvider.dispose();
      for (let stringProvider of this.experimentStringProviders.values()) stringProvider.dispose();
      this.experimentEnabledProviders.clear();
      this.experimentStringProviders.clear();
      if (__S.gj === this) {
        __S.gj = null;
      }
    }
  };
  __S.gj = null;
  VARIANT_DIMENSIONS = ["userCohort", "host"];
  hasReadExtensionVariant = false;
  HOST_VERSION_REGEX = /^[A-Za-z0-9._-]{1,64}$/;
  hasReadHostVersion = false;
  WEB_ROUTE_PREFIX_REGEX = /^(\/jetski-devs)?\/web\/[^/]+/;
  REMOTE_PATH_PREFIX_REGEX = /^((?:\/u\/\d+)?\/remote)(?=\/|$)/;
  cachedParentBaseUrlParam = null;
  hasReadParentBaseUrlParam = false;
  hasResolvedParentBaseUrl = false;
  set3 = new Set();
  KEY_CODE_CHAR_MAP = {
    comma: ",",
    period: ".",
    slash: "/",
    semicolon: ";",
    quote: "'",
    bracketleft: "[",
    bracketright: "]",
    backslash: "\\",
    minus: "-",
    equal: "=",
    backquote: "`",
  };
  SHIFTED_KEY_MAP = {
    "!": "1",
    "@": "2",
    "#": "3",
    $: "4",
    "%": "5",
    "^": "6",
    "&": "7",
    "*": "8",
    "(": "9",
    ")": "0",
    _: "-",
    "+": "=",
    "{": "[",
    "}": "]",
    "|": "\\",
    ":": ";",
    '"': "'",
    "<": ",",
    ">": ".",
    "?": "/",
    "~": "`",
  };
  KEY_DISPLAY_SYMBOLS = {
    Enter: "\u21b5",
    Backspace: "\u232b",
    Delete: "\u2326",
    Escape: "Esc",
    Space: "\u2423",
    " ": "\u2423",
    "\u00a0": "\u2423",
    Tab: "\u21e5",
    ArrowUp: "\u2191",
    ArrowDown: "\u2193",
    ArrowLeft: "\u2190",
    ArrowRight: "\u2192",
    Backquote: "`",
    Semicolon: ";",
    Slash: "/",
    Period: ".",
    Comma: ",",
    Minus: "-",
    Equal: "=",
    BracketLeft: "[",
    BracketRight: "]",
    Backslash: "\\",
    Quote: "'",
    Digit0: "0",
    Digit1: "1",
    Digit2: "2",
    Digit3: "3",
    Digit4: "4",
    Digit5: "5",
    Digit6: "6",
    Digit7: "7",
    Digit8: "8",
    Digit9: "9",
  };
  COMMAND_IDS = {
    ACCEPT_AGENT_STEP: "acceptAgentStep",
    REJECT_AGENT_STEP: "rejectAgentStep",
    TOGGLE_MODEL_SELECTOR: "toggleModelSelector",
    START_VOICE_RECORDING: "startVoiceRecording",
    STOP_VOICE_RECORDING: "stopVoiceRecording",
    TOGGLE_VOICE_RECORDING: "toggleVoiceRecording",
    TOGGLE_VOICE_MUTE: "toggleVoiceMute",
    TOGGLE_VOICE_AGENT_MUTE: "toggleVoiceAgentMute",
    TOGGLE_BOTTOM_PANE: "toggleBottomPane",
    TOGGLE_FILE_WORD_WRAP: "toggleFileWordWrap",
    TOGGLE_PROJECT_SELECTOR: "toggleProjectSelector",
    TOGGLE_ENVIRONMENT_SELECTOR: "toggleEnvironmentSelector",
    TOGGLE_AUX_PANE: "toggleAuxPane",
    TOGGLE_MAXIMIZE_AUX_PANE: "toggleMaximizeAuxPane",
    TOGGLE_OVERVIEW_PANEL: "toggleOverviewPanel",
    OPEN_NEW_CONVERSATION: "openNewConversation",
    OPEN_NEW_WINDOW: "openNewWindow",
    CLOSE_TAB: "closeTab",
    OPEN_SETTINGS: "settings.open",
    CREATE_SPLIT_TERMINAL: "createSplitTerminal",
    SPLIT_CONVOVERTICAL: "splitConvoVertical",
    SPLIT_CONVOHORIZONTAL: "splitConvoHorizontal",
    EQUALIZE_SPLIT_PANES: "equalizeSplitPanes",
    OPEN_NEW_TERMINAL_TAB: "openNewTerminalTab",
    OPEN_NEW_AUX_TAB: "openNewAuxTab",
    REOPEN_CLOSED_AUX_TAB: "reopenClosedAuxTab",
    OPEN_COMMAND_PALETTE: "openCommandPalette",
    OPEN_COMMAND_PALETTE_WITH_PREFIX: "openCommandPaletteWithPrefix",
    OPEN_CONVO_PICKER: "openConvoPicker",
    OPEN_CONVO_PICKER_V2: "openConvoPickerV2",
    OPEN_WORKSPACE_SELECTOR: "openWorkspaceSelector",
    OPEN_IN_CIDER: "openInCider",
    MENTION_SELECTION: "mentionSelection",
    INSERT_MENTION_SELECTION: "insertMentionSelection",
    INSERT_QUOTE_SELECTION: "insertQuoteSelection",
    INSERT_SIDE_QUESTION_SELECTION: "insertSideQuestionSelection",
    INSERT_CODE_SEARCH_SELECTION: "insertCodeSearchSelection",
    ARTIFACT_START_COMMENT: "artifactStartComment",
    FOCUS_INPUT: "focusInput",
    ZOOM_IN: "zoomIn",
    ZOOM_OUT: "zoomOut",
    ZOOM_RESET: "zoomReset",
    FIND_IN_PANE: "findInPane",
    GO_BACK: "goBack",
    GO_FORWARD: "goForward",
    CODE_SEARCH: "codeSearch",
    OPEN_SCHEDULED_TASKS: "openScheduledTasks",
    SELECT_NEXT_CONVERSATION: "conversation.selectNext",
    SELECT_PREVIOUS_CONVERSATION: "conversation.selectPrevious",
    SELECT_SIDEBAR_ITEM_1: "sidebar.selectItem1",
    SELECT_SIDEBAR_ITEM_2: "sidebar.selectItem2",
    SELECT_SIDEBAR_ITEM_3: "sidebar.selectItem3",
    SELECT_SIDEBAR_ITEM_4: "sidebar.selectItem4",
    SELECT_SIDEBAR_ITEM_5: "sidebar.selectItem5",
    SELECT_SIDEBAR_ITEM_6: "sidebar.selectItem6",
    SELECT_SIDEBAR_ITEM_7: "sidebar.selectItem7",
    SELECT_SIDEBAR_ITEM_8: "sidebar.selectItem8",
    SELECT_SIDEBAR_ITEM_9: "sidebar.selectItem9",
    MOVE_CONVERSATION_UP: "conversation.moveUp",
    MOVE_CONVERSATION_DOWN: "conversation.moveDown",
    OPEN_SHORTCUTS_OVERLAY: "openShortcutsOverlay",
    SEND_SELECTION_TO_AGENT: "terminal.sendSelectionToAgent",
    REFRESH_GCERT: "refreshGcert",
    TOGGLE_SIDEBAR: "sidebar.toggleSidebar",
    FEEDBACK: "sidebar.feedback",
    COPY_MARKDOWN: "conversationView.copyConversationMarkdown",
    ARCHIVE_CONVERSATION: "conversationView.archiveConversation",
    PIN_CONVERSATION: "conversationView.pinConversation",
    UNPIN_CONVERSATION: "conversationView.unpinConversation",
    FIND_IN_CONVERSATION: "conversationView.findInConversation",
    MARK_ALL_AS_READ: "conversations.markAllAsRead",
    MARK_CONVERSATION_AS_READ: "conversationView.markAsRead",
    MARK_CONVERSATION_AS_UNREAD: "conversationView.markAsUnread",
    RENAME_CONVERSATION: "conversationView.renameConversation",
    MOVE_TO_NEW_GROUP: "conversationView.moveToNewGroup",
    REMOVE_CONVERSATION_FROM_GROUP: "conversationView.removeFromGroup",
    OPEN_TRAJECTORY_DEBUG_VIEW: "conversationView.openTrajectoryDebugView",
    COPY_CONVERSATION_ID: "conversationView.copyConversationId",
    COPY_TRAJECTORY_ID: "conversationView.copyTrajectoryId",
    JUMP_TO_PREVIOUS_TURN: "conversationView.jumpToPreviousTurn",
    JUMP_TO_NEXT_TURN: "conversationView.jumpToNextTurn",
    DOWNLOAD_DIAGNOSTICS: "downloadDiagnostics",
    TOGGLE_THEME: "toggleTheme",
    CONNECT_SSH_HOST: "sshRemote.connectToHost",
    STOP_SSH_SERVER: "sshRemote.stopServer",
    SWITCH_TO_THIS_COMPUTER: "sshRemote.switchToThisComputer",
    SELECT_PREVIOUS_AUX_TAB: "auxPane.selectPreviousTab",
    SELECT_NEXT_AUX_TAB: "auxPane.selectNextTab",
    COLLAPSE_ALL_SIDEBAR_FOLDERS: "sidebar.collapseAllFolders",
    EXPAND_ALL_SIDEBAR_FOLDERS: "sidebar.expandAllFolders",
    SELECT_ALL_IN_VIEW: "selectAllInView",
    TERMINAL_SELECT_ALL: "terminalSelectAll",
    CANCEL_INVOCATION: "cancelInvocation",
    SUBMIT_PROMPT: "submitPrompt",
  };
  SIDEBAR_SELECT_ITEM_COMMANDS =
    "sidebar.selectItem1 sidebar.selectItem2 sidebar.selectItem3 sidebar.selectItem4 sidebar.selectItem5 sidebar.selectItem6 sidebar.selectItem7 sidebar.selectItem8 sidebar.selectItem9".split(
      " "
    );
  BASE_COMMAND_METADATA = Object.fromEntries(
    Object.entries({
      acceptAgentStep: {
        label: "Accept Step",
      },
      rejectAgentStep: {
        label: "Reject Step",
      },
      toggleModelSelector: {
        label: "Toggle Model Selector",
        icon: "auto_awesome",
      },
      startVoiceRecording: {
        label: "Start Voice Recording",
        icon: "mic",
      },
      stopVoiceRecording: {
        label: "Stop Voice Recording",
        icon: "mic_off",
      },
      toggleVoiceRecording: {
        label: "Toggle Voice Recording",
        icon: "mic",
      },
      toggleVoiceMute: {
        label: "Mute Voice Mic",
        icon: "mic_off",
      },
      toggleVoiceAgentMute: {
        label: "Mute Voice Speaker",
        icon: "volume_off",
      },
      toggleBottomPane: {
        label: "Toggle Terminal",
        icon: "terminal",
      },
      toggleFileWordWrap: {
        label: "Toggle Word Wrap",
        icon: "subdirectory_arrow_left",
      },
      toggleProjectSelector: {
        label: "Toggle Project Selector",
        icon: "folder",
      },
      toggleEnvironmentSelector: {
        label: "Toggle Environment Selector",
        icon: "computer",
      },
      toggleAuxPane: {
        label: "Toggle Side Panel",
        icon: "dock_to_left",
      },
      toggleMaximizeAuxPane: {
        label: "Toggle Maximize Side Panel",
        icon: "fullscreen",
      },
      toggleOverviewPanel: {
        label: "Toggle Overview Panel",
        icon: "article",
      },
      openNewConversation: {
        label: "New Conversation",
        icon: "chat_add_on",
      },
      openNewWindow: {
        label: "New Window",
        icon: "open_in_new",
      },
      closeTab: {
        label: "Close Tab",
        icon: "close",
      },
      ["settings.open"]: {
        label: "Open Settings",
        icon: "settings",
      },
      createSplitTerminal: {
        label: "Split Terminal",
        icon: "splitscreen_vertical_add",
      },
      splitConvoVertical: {
        label: "Split Conversation Vertically",
        icon: "splitscreen",
      },
      splitConvoHorizontal: {
        label: "Split Conversation Horizontally",
        icon: "splitscreen",
      },
      equalizeSplitPanes: {
        label: "Equalize Split Panes",
        icon: "splitscreen",
      },
      openNewTerminalTab: {
        label: "New Terminal Tab",
        icon: "add",
      },
      openNewAuxTab: {
        label: "New Tab",
        icon: "add",
      },
      reopenClosedAuxTab: {
        label: "Reopen Closed Tab",
        icon: "restore_page",
      },
      openCommandPalette: {
        label: "File Picker",
        icon: "search",
      },
      openCommandPaletteWithPrefix: {
        label: "Open Command Palette",
        icon: "manage_search",
      },
      openConvoPicker: {
        label: "Open Conversation Picker",
        icon: "chat",
      },
      openConvoPickerV2: {
        label: "Search Conversations",
        icon: "chat",
      },
      openWorkspaceSelector: {
        label: "Open Workspace Selector",
        icon: "atr",
      },
      openInCider: {
        label: "Open in Cider",
      },
      mentionSelection: {
        label: "Add to Chat",
        icon: "ads_click",
        accelerator: "CmdOrCtrl+L",
      },
      insertMentionSelection: {
        label: "Add to Chat",
      },
      insertQuoteSelection: {
        label: "Quote Selection",
        icon: "format_quote",
      },
      insertSideQuestionSelection: {
        label: "Side Question Selection",
        icon: "chat_add_on",
      },
      insertCodeSearchSelection: {
        label: "Open in Code Search",
      },
      artifactStartComment: {
        label: "Comment on Selection",
        icon: "comment",
      },
      focusInput: {
        label: "Focus Input",
        icon: "edit",
      },
      zoomIn: {
        label: "Zoom In",
        icon: "zoom_in",
      },
      zoomOut: {
        label: "Zoom Out",
        icon: "zoom_out",
      },
      zoomReset: {
        label: "Reset Zoom",
        icon: "zoom_out_map",
      },
      findInPane: {
        label: "Find in Pane",
        icon: "search",
        accelerator: "CmdOrCtrl+F",
      },
      goBack: {
        label: "Go Back",
        icon: "arrow_back",
        accelerator: "CmdOrCtrl+[",
      },
      goForward: {
        label: "Go Forward",
        icon: "arrow_forward",
        accelerator: "CmdOrCtrl+]",
      },
      codeSearch: {
        label: "Code Search",
        icon: "code",
      },
      openScheduledTasks: {
        label: "Automations",
        icon: "schedule",
      },
      ["conversation.selectNext"]: {
        label: "Select Next Conversation",
      },
      ["conversation.selectPrevious"]: {
        label: "Select Previous Conversation",
      },
      ["sidebar.selectItem1"]: {
        label: "Select Sidebar Item 1",
        hideFromCommandPalette: true,
      },
      ["sidebar.selectItem2"]: {
        label: "Select Sidebar Item 2",
        hideFromCommandPalette: true,
      },
      ["sidebar.selectItem3"]: {
        label: "Select Sidebar Item 3",
        hideFromCommandPalette: true,
      },
      ["sidebar.selectItem4"]: {
        label: "Select Sidebar Item 4",
        hideFromCommandPalette: true,
      },
      ["sidebar.selectItem5"]: {
        label: "Select Sidebar Item 5",
        hideFromCommandPalette: true,
      },
      ["sidebar.selectItem6"]: {
        label: "Select Sidebar Item 6",
        hideFromCommandPalette: true,
      },
      ["sidebar.selectItem7"]: {
        label: "Select Sidebar Item 7",
        hideFromCommandPalette: true,
      },
      ["sidebar.selectItem8"]: {
        label: "Select Sidebar Item 8",
        hideFromCommandPalette: true,
      },
      ["sidebar.selectItem9"]: {
        label: "Select Sidebar Item 9",
        hideFromCommandPalette: true,
      },
      ["conversation.moveUp"]: {
        label: "Move Conversation Up",
      },
      ["conversation.moveDown"]: {
        label: "Move Conversation Down",
      },
      openShortcutsOverlay: {
        label: "Open Keyboard Shortcuts",
        icon: "keyboard_command_key",
      },
      ["terminal.sendSelectionToAgent"]: {
        label: "Terminal: Add to Chat",
        icon: "send",
      },
      refreshGcert: {
        label: "Refresh gcert Credentials",
        icon: "shield_lock",
      },
      ["sidebar.toggleSidebar"]: {
        label: "Toggle Sidebar",
        icon: "dock_to_right",
      },
      ["sidebar.feedback"]: {
        label: "Provide Feedback",
        icon: "feedback",
      },
      ["conversationView.copyConversationMarkdown"]: {
        label: "Copy Conversation Markdown",
        icon: "content_copy",
      },
      ["conversationView.archiveConversation"]: {
        label: "Archive This Conversation",
        icon: "archive",
      },
      ["conversationView.pinConversation"]: {
        label: "Pin This Conversation",
        icon: "keep",
      },
      ["conversationView.unpinConversation"]: {
        label: "Unpin This Conversation",
        icon: "keep_off",
      },
      ["conversationView.findInConversation"]: {
        label: "Find in Conversation",
        icon: "search",
      },
      ["conversationView.jumpToPreviousTurn"]: {
        label: "Jump to Previous Prompt",
        icon: "arrow_upward",
      },
      ["conversationView.jumpToNextTurn"]: {
        label: "Jump to Next Prompt",
        icon: "arrow_downward",
      },
      ["conversations.markAllAsRead"]: {
        label: "Mark All as Read",
        icon: "mark_chat_read",
      },
      ["conversationView.markAsRead"]: {
        label: "Mark This Conversation as Read",
        icon: "mark_chat_read",
      },
      ["conversationView.markAsUnread"]: {
        label: "Mark This Conversation as Unread",
        icon: "mark_chat_unread",
      },
      ["conversationView.renameConversation"]: {
        label: "Rename This Conversation",
        icon: "edit",
      },
      ["conversationView.moveToNewGroup"]: {
        label: "Move to New Group",
        icon: "create_new_folder",
      },
      ["conversationView.removeFromGroup"]: {
        label: "Remove from Group",
        icon: "folder_off",
      },
      ["conversationView.openTrajectoryDebugView"]: {
        label: "Open Trajectory Debug View",
        icon: "bug_report",
      },
      ["conversationView.copyConversationId"]: {
        label: "Copy Conversation ID",
        icon: "content_copy",
      },
      ["conversationView.copyTrajectoryId"]: {
        label: "Copy Trajectory ID",
        icon: "content_copy",
      },
      downloadDiagnostics: {
        label: "Download Diagnostics",
        icon: "download",
      },
      toggleTheme: {
        label: "Toggle Between Light/Dark Themes",
        icon: "dark_mode",
      },
      ["sshRemote.connectToHost"]: {
        label: "Connect to SSH Host\u2026",
        icon: "terminal",
      },
      ["sshRemote.stopServer"]: {
        label: "Stop SSH Server\u2026",
        icon: "stop_circle",
      },
      ["sshRemote.switchToThisComputer"]: {
        label: "Switch to This Computer",
        icon: "computer",
      },
      ["auxPane.selectPreviousTab"]: {
        label: "Previous Side Panel Tab",
      },
      ["auxPane.selectNextTab"]: {
        label: "Next Side Panel Tab",
      },
      ["sidebar.collapseAllFolders"]: {
        label: "Collapse All Folders",
        icon: "unfold_less",
      },
      ["sidebar.expandAllFolders"]: {
        label: "Expand All Folders",
        icon: "unfold_more",
      },
      selectAllInView: {
        label: "Select All",
      },
      terminalSelectAll: {
        label: "Select All",
      },
      cancelInvocation: {
        label: "Cancel Generation",
      },
      submitPrompt: {
        label: "Submit Prompt (Alternate to Enter)",
        icon: "send",
      },
    }).map(([id, metadata]) => [
      id,
      {
        id: id,
        ...metadata,
      },
    ])
  );
  set6 = new Set(Object.values(COMMAND_IDS));
  KEYBINDING_ID_ALIASES = {
    ["conversationView.unpinConversation"]: "conversationView.pinConversation",
    insertQuoteSelection: "insertMentionSelection",
    mentionSelection: "insertMentionSelection",
  };
  KeybindingManager = class {
    constructor(
      config,
      env,
      baseMetadata = BASE_COMMAND_METADATA,
      variantKeybindings = [],
      userKeybindings = {},
      updateUserOverrides
    ) {
      this.config = config;
      this.env = env;
      this.baseMetadata = baseMetadata;
      this.variantKeybindings = variantKeybindings;
      this.updateUserOverrides = updateUserOverrides;
      if (!config && !env) throw Error("Invalid arguments");
      env = sanitizeCustomKeybindings(userKeybindings);
      config = {};
      for (let [commandId, bindingEntry] of Object.entries(env)) {
        baseMetadata = bindingEntry;
        variantKeybindings = commandId;
        if (!(!baseMetadata || variantKeybindings in KEYBINDING_ID_ALIASES))
          config[variantKeybindings] = baseMetadata;
      }
      for (let [aliasId, aliasEntry] of Object.entries(env)) {
        env = aliasEntry;
        baseMetadata = KEYBINDING_ID_ALIASES[aliasId];
        if (!(!env || !baseMetadata || baseMetadata in config)) config[baseMetadata] = env;
      }
      env = {};
      for (let [resolvedId, resolvedEntry] of Object.entries(config)) {
        config = resolvedEntry;
        baseMetadata = resolvedId;
        if (config && !matchesDefaultKeybindings(this, baseMetadata, config.bindings))
          env[baseMetadata] = config;
      }
      this.userOverrides = env;
    }
    getDefault(commandId) {
      var metadata = this.baseMetadata[commandId];
      if (metadata) {
        var keybindingConfig = this.config.keybindings?.[commandId];
        if (!keybindingConfig) return metadata;
        keybindingConfig = resolveFeatureConfig(
          keybindingConfig,
          this.variantKeybindings
            .map((variantKeybinding) => variantKeybinding[commandId])
            .filter((item) => item !== undefined),
          this.env
        );
        if (keybindingConfig !== null) {
          keybindingConfig = normalizeKeybindings(keybindingConfig);
          return {
            ...metadata,
            keybindings: keybindingConfig.length > 0 ? keybindingConfig : undefined,
          };
        }
      }
    }
    get(commandId) {
      var defaultEntry = this.getDefault(commandId);
      if (defaultEntry) {
        var aliasId = KEYBINDING_ID_ALIASES[commandId];
        commandId =
          this.userOverrides[commandId] ?? (aliasId ? this.userOverrides[aliasId] : undefined);
        if (!commandId) return defaultEntry;
        var defaultBinding = normalizeKeybindings(defaultEntry.keybindings)[0];
        commandId = defaultBinding
          ? commandId.bindings.map((binding2) => {
              var { binding: binding, ...rest } = defaultBinding;
              return {
                ...rest,
                ...binding2,
              };
            })
          : commandId.bindings;
        return {
          ...defaultEntry,
          keybindings: commandId.length > 0 ? commandId : undefined,
        };
      }
    }
    getLabel(commandId) {
      commandId = normalizeKeybindings(this.get(commandId)?.keybindings);
      if (commandId.length !== 0)
        return commandId.map((item) => formatKeybinding(item.binding, this.env.os));
    }
    getAccelerator(commandId) {
      var entry = this.get(commandId);
      if (entry) {
        if (!this.isCustomized(commandId) && entry.accelerator) return entry.accelerator;
        if ((commandId = normalizeKeybindings(entry.keybindings)[0])) {
          entry = commandId.binding;
          commandId = [];
          if (entry.mod) {
            commandId.push("CmdOrCtrl");
          } else {
            if (entry.ctrl) {
              commandId.push("Ctrl");
            }
          }
          if (entry.alt) {
            commandId.push("Alt");
          }
          if (entry.shift) {
            commandId.push("Shift");
          }
          let keyLabel = (entry = entry.key ?? entry.code ?? "");
          if (entry.length === 1) {
            keyLabel = entry.toUpperCase();
          } else {
            keyLabel =
              {
                ArrowUp: "Up",
                ArrowDown: "Down",
                ArrowLeft: "Left",
                ArrowRight: "Right",
                Escape: "Esc",
                Plus: "+",
                Space: "Space",
              }[entry] ?? entry;
          }
          commandId.push(keyLabel);
          commandId = commandId.join("+");
        } else commandId = undefined;
        return commandId;
      }
    }
    isCustomized(commandId) {
      var aliasId = KEYBINDING_ID_ALIASES[commandId];
      return (
        this.userOverrides[commandId] !== undefined ||
        (aliasId !== undefined && this.userOverrides[aliasId] !== undefined)
      );
    }
    saveBindings(customKeybindings) {
      this.updateUserOverrides?.((overrides) => {
        overrides = {
          ...overrides,
        };
        var sanitized = sanitizeCustomKeybindings(customKeybindings);
        for (let [rawId, entry] of Object.entries(sanitized)) {
          sanitized = entry;
          var canonicalId = rawId;
          canonicalId = KEYBINDING_ID_ALIASES[canonicalId] ?? canonicalId;
          for (let aliasId of getKeybindingIdAliases(canonicalId)) delete overrides[aliasId];
          if (!sanitized || matchesDefaultKeybindings(this, canonicalId, sanitized.bindings)) {
            delete overrides[canonicalId];
          } else {
            overrides[canonicalId] = sanitized;
          }
        }
        return overrides;
      });
    }
    resetBinding(commandId) {
      commandId = KEYBINDING_ID_ALIASES[commandId] ?? commandId;
      var idsToReset = [commandId, ...getKeybindingIdAliases(commandId)];
      this.updateUserOverrides?.((prevOverrides) => {
        if (!idsToReset.some((item) => item in prevOverrides)) return prevOverrides;
        var nextOverrides = {
          ...prevOverrides,
        };
        for (let targetId of idsToReset) delete nextOverrides[targetId];
        return nextOverrides;
      });
    }
    resetAllBindings() {
      this.updateUserOverrides?.((overrides) =>
        Object.keys(overrides).length === 0 ? overrides : {}
      );
    }
  };
  DEFAULT_SCREEN_VISIBILITY_CONFIG = {
    feature: {
      visible: true,
    },
  };
  SettingsVisibilityManager = class {
    constructor(config, env, variantSettings = [], screenConfig = {}, variantScreens = []) {
      this.config = config;
      this.env = env;
      this.variantSettings = variantSettings;
      this.screenConfig = screenConfig;
      this.variantScreens = variantScreens;
    }
    isVisible(settingId) {
      var settingConfig = this.config[settingId];
      return settingConfig
        ? resolveFeatureConfig(
            settingConfig,
            this.variantSettings
              .map((variantSetting) => variantSetting[settingId])
              .filter((item) => item !== undefined),
            this.env
          )?.visible === true
        : false;
    }
    isScreenVisible(screenId) {
      return (
        resolveFeatureConfig(
          this.screenConfig[screenId] ?? DEFAULT_SCREEN_VISIBILITY_CONFIG,
          this.variantScreens
            .map((variantScreen) => variantScreen[screenId])
            .filter((item) => item !== undefined),
          this.env
        )?.visible === true
      );
    }
  };
  FeatureManager = class {
    constructor(config, runtimeEnvironment = {}, options = {}) {
      this.getCache = new Map();
      this.baselineCache = new Map();
      var defaultEnvironment = {
        host: runtimeHosts.Web.Desktop.Value,
        viewportWidthCohort: "desktop",
      };
      this.runtimeEnvironment = {
        ...defaultEnvironment,
        ...runtimeEnvironment,
      };
      this.baselineRuntimeEnvironment = options.baselineRuntimeEnvironment
        ? {
            ...defaultEnvironment,
            ...options.baselineRuntimeEnvironment,
          }
        : this.runtimeEnvironment;
      this.config = flattenSkinConfig(config);
      this.skins = Object.values(config.skins ?? {});
      this.skinFeatureNames = new Set(
        this.skins.flatMap((skin) => Object.keys(flattenSkinConfig(skin.skin)))
      );
      this.featureNames = [
        ...new Set([...Object.keys(this.config), ...this.skinFeatureNames]),
      ].sort();
      runtimeEnvironment = getMatchingVariants(config.variants, this.runtimeEnvironment);
      this.variantFeatures = extractVariantFeatures(runtimeEnvironment);
      this.baselineVariantFeatures =
        this.baselineRuntimeEnvironment === this.runtimeEnvironment
          ? this.variantFeatures
          : extractVariantFeatures(
              getMatchingVariants(config.variants, this.baselineRuntimeEnvironment)
            );
      this.skin = resolveMatchingSkinConfig(this.skins, this.runtimeEnvironment);
      this.baselineSkin =
        this.baselineRuntimeEnvironment === this.runtimeEnvironment
          ? this.skin
          : resolveMatchingSkinConfig(this.skins, this.baselineRuntimeEnvironment);
      defaultEnvironment = this.get("keybindings");
      defaultEnvironment = !(
        !defaultEnvironment?.enabled || !defaultEnvironment?.customizationEnabled
      );
      this.keybindings = new KeybindingManager(
        config,
        this.runtimeEnvironment,
        BASE_COMMAND_METADATA,
        runtimeEnvironment.map((item) => item.keybindings).filter((item) => item !== undefined),
        defaultEnvironment ? options.userKeybindings : undefined,
        defaultEnvironment ? options.updateUserKeybindings : undefined
      );
      this.settings = new SettingsVisibilityManager(
        config.settings ?? {},
        this.runtimeEnvironment,
        runtimeEnvironment.map((item) => item.settings).filter((item) => item !== undefined),
        config.settingsScreens ?? {},
        runtimeEnvironment.map((item) => item.settingsScreens).filter((item) => item !== undefined)
      );
      this.labs = config.labs;
    }
    get(featureName) {
      var feature = this.getCache.get(featureName);
      if (feature !== undefined) return feature;
      feature = resolveManagerFeature(
        this,
        featureName,
        this.runtimeEnvironment,
        this.variantFeatures,
        this.skin
      );
      this.getCache.set(featureName, feature);
      return feature;
    }
    getBaseline(featureName) {
      var baselineFeature = this.baselineCache.get(featureName);
      if (baselineFeature !== undefined) return baselineFeature;
      baselineFeature = resolveManagerFeature(
        this,
        featureName,
        this.baselineRuntimeEnvironment,
        this.baselineVariantFeatures,
        this.baselineSkin
      );
      this.baselineCache.set(featureName, baselineFeature);
      return baselineFeature;
    }
    getGatingCustomFlags(featureName) {
      var customFlags = [],
        addCustomFlag = (customFlag) => {
          if (customFlag && !customFlags.includes(customFlag)) {
            customFlags.push(customFlag);
          }
        },
        collectFlags = (featureConfig) => {
          for (let rule of [
            ...(featureConfig?.applyFirst ?? []),
            ...(featureConfig?.applyAll ?? []),
            ...(featureConfig?.important ?? []),
          ])
            addCustomFlag(rule.runtimeGating?.customFlag);
        };
      collectFlags(this.config[featureName]);
      for (let skinEntry of this.skins) {
        let skinFeatureConfig = flattenSkinConfig(skinEntry.skin)[featureName];
        if (skinFeatureConfig) {
          collectFlags(skinFeatureConfig);
          addCustomFlag(skinEntry.when?.customFlag);
        }
      }
      return customFlags;
    }
  };
  runtimeEnvironment = {
    host: undefined,
    viewportWidthCohort: undefined,
    userCohort: undefined,
    os: undefined,
  };
  FeatureManagerContext = React.createContext({
    get: () => null,
    getBaseline: () => null,
    getGatingCustomFlags: () => [],
    featureNames: [],
    runtimeEnvironment: runtimeEnvironment,
    baselineRuntimeEnvironment: runtimeEnvironment,
    keybindings: {
      get: () => {},
      getDefault: () => {},
      getLabel: () => {},
      getAccelerator: () => {},
      isCustomized: () => false,
      saveBindings: () => {},
      resetBinding: () => {},
      resetAllBindings: () => {},
    },
    settings: {
      isVisible: () => true,
      isScreenVisible: () => true,
    },
  });
  noopSettingsAction = () => {};
  noopSettingsFeature = {
    useOpenSettings: () => noopSettingsAction,
    useCloseSettings: () => noopSettingsAction,
  };
  DEFAULT_FEATURE_ENV_OVERRIDE = {
    enabled: false,
  };
  CommandPaletteFeature = class {
    constructor() {
      this.providers = [];
      this.openContext = {};
      this.openListeners = new Set();
    }
    registerProvider(newProvider) {
      this.providers.push(newProvider);
      return {
        dispose: () => {
          this.providers = this.providers.filter((provider) => provider !== newProvider);
        },
      };
    }
    open(openContext = {}) {
      this.openContext = openContext;
      for (let listener of this.openListeners) listener(openContext);
    }
  };
  DEFAULT_FLAG_OVERRIDES = {};
  useLatestRef4 = (current) => {
    var ref = React.useRef(current);
    ref.current = current;
    return ref;
  };
  set5 = new Set();
  DEFAULT_PROJECT_4K_MODE_COPY = {
    project4k: {
      title: "Project 4K",
      description: "Project 4K interface without developer tooling.",
    },
    default: {
      title: "Default",
      description: "The full developer experience.",
    },
  };
}
