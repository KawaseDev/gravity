// @ts-nocheck
/*
 * Antigravity v2.34.0 — Pre-build ES Module (04_protobuf_xstate_diff)
 * Description: Protobuf schemas, XState, diff engine, shims
 * Top-level functions: 140 | JSX elements: 0 | Exports: 118 | Imports from 2 modules
 */

import {
  scalarZeroValue,
  formatVal,
  areSliceRangesEqual,
  normalizeSliceRange,
  reflect,
  file_third_party_gemini_coder_cider_proto_trajectory_steps,
  codeiumCommonPb,
  file_google_protobuf_any,
  file_google_protobuf_timestamp,
  clone,
  file_google_internal_cloud_code_v1internal_credits,
  protoCamelCase,
  writeField,
  toBinary,
  base64Encode,
  base64Decode,
  readField,
  enumDesc,
  isWrapperDesc,
  create,
  AnySchema,
  file_google_protobuf_descriptor,
  TimestampSchema,
  FieldError,
  extDesc,
  fieldErrorNames,
  StructSchema,
  fromBinary,
  ValueSchema,
  ListValueSchema,
  fileDesc,
  BinaryWriter,
  file_storage_datapol_annotations_proto_semantic_annotations,
  messageDesc,
  BinaryReader,
  checkField,
  protoInt64,
  equalityFn,
  scalarEquals,
  executorMetadataSlice,
} from "./01_closure_runtime_and_contexts";
import {
  cortexPb,
  file_third_party_jetski_diff_action_pb_diff_action,
} from "./03_protobuf_schemas_b";
export let trajectoryFileDiffsSelector;
export let fileDiffUrisSelector;
export let cortexToolsPb;
export let COMMAND_ANALYTICS_EVENT_MAP;
export let uuidGlobalRegex;
export let BRAIN_DIR_PATH_SEGMENTS;
export let artifactSnapshotsSelector;
export let machine;
export let backgroundTasksSelector;
export let INITIAL_AUTH_STATE;
export let analyticsEvents;
export let uiErrorIds;
export let isLinux;
export let context;
export let generateUuid;
export let Emitter3;
export let createActor;
export let Diff;
export let file_third_party_jetski_cortex_pb_custom_extensions;
export let geminiCoderTrajectoryPb;
export let pathNormalize;
export let isWindowsPlatform;
export let pathResolve;
export let metaKey;
export let pathRelative;
export let isWeb;
export let pathDirname;
export let pathExtname;
export let WINDOWS_INVALID_FILE_CHARS;
export let UNIX_INVALID_FILE_CHARS;
export let WINDOWS_FORBIDDEN_NAMES;
export let win322;
export let UriUtils;
export let posix2;
export let UUID_REGEX;
export let platformBasename;
export let pathSep;
export let fallbackFileIconTheme;
export let totalStepsLengthSelector;
export let selector8;
export let backgroundTasksSelector2;
export let accumulatedSectionsSelector;
export let URI;
export let cascadeBusyStatusSelector;
export let jetskiCortexPb;
let file_google_protobuf_type;
let transitionNode;
let globals;
let safeProcess;
let sendTo;
let _rEncodedAsHex;
let setup;
let isWindows;
let sharedAuthErrorActions;
let fromJsonDefaultOptions;
let isMacintosh;
let isNlsElectronRenderer;
let sharedAuthErrorStates;
let Language;
let enterpriseAuthPickerActions;
let setTimeout0IsFaster;
let enterprise;
let isChrome;
let personal;
let vscode;
let AUTH_SUCCESS;
let cwd2;
let tokenInfo;
let weakMap4;
let ErrorInvalidArgType;
let isWin32Process;
let xstateDevTools;
let $$ACTOR_TYPE;
let context2;
let toJsonDefaultOptions;
let getPosixCwd;
let toTransitionConfigArray;
let $globalThis;
let normalize;
let formatTransition;
let isElectronRenderer;
let isAbsolute;
let evaluateGuard;
let vscode2;
let xstateModule;
let join;
let createInvokeId;
let env;
let resolve;
let getDelayedTransitions;
let PathErrorInvalidArgType;
let assign2;
let relative;
let formatInitialTransition;
let isWindows2;
let xstateActions;
let dirname2;
let getCandidates;
let extname2;
let formatRouteTransitions;
let Uri;
let posixCwd;
let weakMap5;
let format2;
let resolveStateValue;
let parse;
let getAllStateNodes;
let toNamespacedPath;
let createMachineSnapshot;
let posixSep;
let isInFinalState;
let _language;
let platformNodeProcess;
let delimiter;
let NULL_EVENT;
let _userAgent;
let file_google_protobuf_compiler_plugin;
let resolveActionsAndContext;
let nlsNodeProcess;
let cwd3;
let file_google_protobuf_go_features;
let toStatePath;
let safeProcess2;
let file_google_protobuf_java_features;
let isStateId;
let isWindowsPath;
let turnRevisionCounter;
let GENERIC_COMMAND_REGEX;
let STATE_DELIMITER;
let getStateNodeByPath;
let win32;
let getPersistedSnapshot;
let pathModule;
let resolveReferencedActor;
let posix;
let XSTATE_ERROR;
let createErrorActorEvent;
let ProcessingStatus;
let cloneMachineSnapshot;
let cancel;
let FILENAME_TO_LANGUAGE;
let spawnChild;
let EXTENSION_TO_LANGUAGE;
let macrostep;
let _schemePattern;
let createInitEvent;
let _singleSlashStart;
let jsonNullClearSymbol;
let isAtomicStateNode;
let _doubleSlashStart;
let jsonUnknownEnumIgnoreSymbol;
let getProperAncestors;
let initialMicrostep;
let _uriRegexp;
let matchesEventDescriptor;
let TASK_STEP_INDEX_REGEX;
let getStateNodes;
let raise;
let stopChild;
let file_google_protobuf_source_context;
let _sep;
let toArray;
let file_google_protobuf_api;
let encodeTable;
let mapValues;
let file_google_protobuf_cpp_features;
let isNonNullish;
let formatTransitions;
let file_google_protobuf_field_mask;
let StateMachine;
function getExtension(message, extensionDesc) {
  assertExtendee(extensionDesc, message);
  message = filterExtensionUnknownFields(message.$unknown, extensionDesc);
  var [reflectMessage, fieldDesc, getValue] = createExtensionContainer(extensionDesc);
  for (let unknownField of message)
    readField(
      reflectMessage,
      new BinaryReader(unknownField.data),
      fieldDesc,
      unknownField.wireType,
      {
        readUnknownFields: true,
      }
    );
  return getValue();
}
function setExtension(message, extensionDesc, value) {
  assertExtendee(extensionDesc, message);
  var $unknown = (message.$unknown ?? []).filter((item) => item.no !== extensionDesc.number),
    [reflectMessage, fieldDesc] = createExtensionContainer(extensionDesc, value);
  value = new BinaryWriter();
  writeField(
    value,
    {
      writeUnknownFields: true,
    },
    reflectMessage,
    fieldDesc
  );
  for (value = new BinaryReader(value.finish()); value.pos < value.len;) {
    let [fieldNo, wireType] = value.tag(),
      data = value.skip(wireType, fieldNo);
    $unknown.push({
      no: fieldNo,
      wireType: wireType,
      data: data,
    });
  }
  message.$unknown = $unknown;
}
function filterExtensionUnknownFields($unknown, extensionDesc) {
  if ($unknown === undefined) return [];
  if (extensionDesc.fieldKind === "enum" || extensionDesc.fieldKind === "scalar") {
    for (let c = $unknown.length - 1; c >= 0; --c)
      if ($unknown[c].no == extensionDesc.number) return [$unknown[c]];
    return [];
  }
  return $unknown.filter((item) => item.no === extensionDesc.number);
}
function createExtensionContainer(extensionDesc, value) {
  var typeName = extensionDesc.typeName,
    fieldDesc = {
      ...extensionDesc,
      kind: "field",
      parent: extensionDesc.extendee,
      localName: typeName,
    },
    messageDesc = {
      ...extensionDesc.extendee,
      fields: [fieldDesc],
      members: [fieldDesc],
      oneofs: [],
    },
    container = create(
      messageDesc,
      value !== undefined
        ? {
            [typeName]: value,
          }
        : undefined
    );
  return [
    reflect(messageDesc, container),
    fieldDesc,
    () => {
      var fieldValue = container[typeName];
      return fieldValue === undefined
        ? ((fieldValue = extensionDesc.message),
          isWrapperDesc(fieldValue)
            ? scalarZeroValue(fieldValue.fields[0].scalar, fieldValue.fields[0].longAsString)
            : create(fieldValue))
        : fieldValue;
    },
  ];
}
function assertExtendee(extensionDesc, message) {
  if (extensionDesc.extendee.typeName != message.$typeName)
    throw Error(
      `extension ${extensionDesc.typeName} can only be applied to message ${extensionDesc.extendee.typeName}`
    );
}
export function anyPack(hello, message, anyMessage) {
  var created = false;
  if (!anyMessage) {
    anyMessage = create(AnySchema);
    created = true;
  }
  anyMessage.value = toBinary(hello, message);
  anyMessage.typeUrl = `type.googleapis.com/${message.$typeName}`;
  return created ? anyMessage : undefined;
}
export function anyUnpack(anyMessage, schemaOrRegistry) {
  if (anyMessage.typeUrl !== "") {
    schemaOrRegistry =
      schemaOrRegistry.kind == "message"
        ? schemaOrRegistry
        : schemaOrRegistry.getMessage(typeUrlToName(anyMessage.typeUrl));
    var isMatch;
    if ((isMatch = schemaOrRegistry))
      if (anyMessage.typeUrl === "") isMatch = false;
      else {
        isMatch =
          typeof schemaOrRegistry == "string" ? schemaOrRegistry : schemaOrRegistry.typeName;
        var typeName = typeUrlToName(anyMessage.typeUrl);
        isMatch = isMatch === typeName;
      }
    if (isMatch) return fromBinary(schemaOrRegistry, anyMessage.value);
  }
}
function typeUrlToName(typeUrl) {
  var typeName = typeUrl.lastIndexOf("/");
  typeName = typeName >= 0 ? typeUrl.substring(typeName + 1) : typeUrl;
  if (!typeName.length) throw Error(`invalid type url: ${typeUrl}`);
  return typeName;
}
export function timestampFromDate(date) {
  return timestampFromMs(date.getTime());
}
export function timestampDate(timestamp) {
  return new Date(timestampMs(timestamp));
}
export function timestampFromMs(ms) {
  var seconds = Math.floor(ms / 1e3);
  return create(TimestampSchema, {
    seconds: protoInt64.parse(seconds),
    nanos: (ms - seconds * 1e3) * 1e6,
  });
}
export function timestampMs(timestamp) {
  return Number(timestamp.seconds) * 1e3 + Math.round(timestamp.nanos / 1e6);
}
export function equals(schema, msgA, msgB, options) {
  return msgA.$typeName != schema.typeName || msgB.$typeName != schema.typeName
    ? false
    : msgA === msgB
      ? true
      : reflectEquals(reflect(schema, msgA), reflect(schema, msgB), options);
}
function reflectEquals(reflectA, reflectB, options) {
  if (reflectA.desc.typeName === "google.protobuf.Any" && options?.unpackAny == 1) {
    a: {
      reflectA = reflectA.message;
      reflectB = reflectB.message;
      if (reflectA.typeUrl !== reflectB.typeUrl) options = false;
      else {
        var fieldOrUnpacked = anyUnpack(reflectA, options.registry),
          unpackedB = anyUnpack(reflectB, options.registry);
        if (fieldOrUnpacked && unpackedB) {
          let message = options.registry.getMessage(fieldOrUnpacked.$typeName);
          if (message) {
            options = equals(message, fieldOrUnpacked, unpackedB, options);
            break a;
          }
        }
        options = scalarEquals(12, reflectA.value, reflectB.value);
      }
    }
    return options;
  }
  for (fieldOrUnpacked of reflectA.fields)
    if (!fieldEquals(fieldOrUnpacked, reflectA, reflectB, options)) return false;
  return !(
    (options?.unknown == 1 && !unknownFieldsEqual(reflectA, reflectB, options.registry)) ||
    (options?.extensions == 1 && !extensionsEqual(reflectA, reflectB, options))
  );
}
function fieldEquals(field, reflectA, reflectB, options) {
  if (!reflectA.isSet(field) && !reflectB.isSet(field)) return true;
  if (!reflectA.isSet(field) || !reflectB.isSet(field)) return false;
  switch (field.fieldKind) {
    case "scalar":
      return scalarEquals(field.scalar, reflectA.get(field), reflectB.get(field));
    case "enum":
      return reflectA.get(field) === reflectB.get(field);
    case "message":
      return reflectEquals(reflectA.get(field), reflectB.get(field), options);
    case "map":
      reflectA = reflectA.get(field);
      reflectB = reflectB.get(field);
      let keys = [];
      for (var valueA of reflectA.keys()) {
        if (!reflectB.has(valueA)) return false;
        keys.push(valueA);
      }
      for (var valueB of reflectB.keys()) if (!reflectA.has(valueB)) return false;
      for (var keyOrList of keys) {
        valueA = reflectA.get(keyOrList);
        valueB = reflectB.get(keyOrList);
        if (valueA !== valueB)
          switch (field.mapKind) {
            case "enum":
              return false;
            case "message":
              if (!reflectEquals(valueA, valueB, options)) return false;
              break;
            case "scalar":
              if (!scalarEquals(field.scalar, valueA, valueB)) return false;
          }
      }
      break;
    case "list":
      keyOrList = reflectA.get(field);
      reflectA = reflectB.get(field);
      if (keyOrList.size != reflectA.size) return false;
      for (reflectB = 0; reflectB < keyOrList.size; reflectB++) {
        valueA = keyOrList.get(reflectB);
        valueB = reflectA.get(reflectB);
        if (valueA !== valueB)
          switch (field.listKind) {
            case "enum":
              return false;
            case "message":
              if (!reflectEquals(valueA, valueB, options)) return false;
              break;
            case "scalar":
              if (!scalarEquals(field.scalar, valueA, valueB)) return false;
          }
      }
  }
  return true;
}
function unknownFieldsEqual(reflectA, reflectB, registry) {
  function getUnknownFields(reflectMsg, registry) {
    var $unknown = reflectMsg.message.$unknown ?? [];
    return registry
      ? $unknown.filter((item) => !registry.getExtensionFor(reflectMsg.desc, item.no))
      : $unknown;
  }
  reflectA = getUnknownFields(reflectA, registry);
  reflectB = getUnknownFields(reflectB, registry);
  if (reflectA.length != reflectB.length) return false;
  for (registry = 0; registry < reflectA.length; registry++) {
    let unknownA = reflectA[registry],
      unknownB = reflectB[registry];
    if (
      unknownA.no != unknownB.no ||
      unknownA.wireType != unknownB.wireType ||
      !scalarEquals(12, unknownA.data, unknownB.data)
    )
      return false;
  }
  return true;
}
function extensionsEqual(reflectA, reflectB, options) {
  function getExtensions(reflectMsg, registry) {
    return (reflectMsg.message.$unknown ?? [])
      .map((item) => registry.getExtensionFor(reflectMsg.desc, item.no))
      .filter((item) => item != undefined)
      .filter((item, index, array) => array.indexOf(item) === index);
  }
  var extensionsA = getExtensions(reflectA, options.registry),
    extensionsB = getExtensions(reflectB, options.registry);
  if (
    extensionsA.length != extensionsB.length ||
    extensionsA.some((item) => !extensionsB.includes(item))
  )
    return false;
  for (let extensionDesc of extensionsA) {
    let [containerA, fieldDesc] = createExtensionContainer(
      extensionDesc,
      getExtension(reflectA.message, extensionDesc)
    );
    [extensionsA] = createExtensionContainer(
      extensionDesc,
      getExtension(reflectB.message, extensionDesc)
    );
    if (!fieldEquals(fieldDesc, containerA, extensionsA, options)) return false;
  }
  return true;
}
export function fromJsonString(ContextScopeItemSchema, jsonString, options) {
  var typeName = ContextScopeItemSchema.typeName;
  try {
    var json = JSON.parse(jsonString);
  } catch (cause) {
    throw Error(
      `cannot decode message ${typeName} from JSON: ${cause instanceof Error ? cause.message : String(cause)}`,
      {
        cause: cause,
      }
    );
  }
  return fromJson(ContextScopeItemSchema, json, options);
}
export function fromJson(schema, json, options) {
  schema = reflect(schema);
  try {
    readMessageFromJson(
      schema,
      json,
      options
        ? {
            ...fromJsonDefaultOptions,
            ...options,
          }
        : fromJsonDefaultOptions
    );
  } catch (cause) {
    json = cause;
    if (
      json instanceof Error &&
      fieldErrorNames.includes(json.name) &&
      "field" in json &&
      typeof json.field == "function"
    )
      throw Error(`cannot decode ${cause.field()} from JSON: ${cause.message}`, {
        cause: cause,
      });
    throw cause;
  }
  return schema.message;
}
function readMessageFromJson(reflectMsg, json, options) {
  if (!tryWktFromJson(reflectMsg, json, options)) {
    if (json == null || Array.isArray(json) || typeof json != "object")
      throw Error(`cannot decode ${reflectMsg.desc} from JSON: ${formatVal(json)}`);
    var map = new Map(),
      map2 = new Map();
    for (var fieldOrKey of reflectMsg.desc.fields)
      map2.set(fieldOrKey.name, fieldOrKey).set(fieldOrKey.jsonName, fieldOrKey);
    for (let [entryKey, entryValue] of Object.entries(json)) {
      fieldOrKey = entryKey;
      json = entryValue;
      var field = map2.get(fieldOrKey);
      if (field) {
        if (field.oneof) {
          if (json === null && field.fieldKind == "scalar") continue;
          fieldOrKey = map.get(field.oneof);
          if (fieldOrKey !== undefined)
            throw new FieldError(
              field.oneof,
              `oneof set multiple times by ${fieldOrKey.name} and ${field.name}`
            );
          map.set(field.oneof, field);
        }
        fieldFromJson(reflectMsg, field, json, options);
      } else {
        field = undefined;
        if (
          fieldOrKey.startsWith("[") &&
          fieldOrKey.endsWith("]") &&
          (field = options.registry?.getExtension(
            fieldOrKey.substring(1, fieldOrKey.length - 1)
          )) &&
          field.extendee.typeName === reflectMsg.desc.typeName
        ) {
          let [extContainer, extFieldDesc, getExtValue] = createExtensionContainer(field);
          fieldFromJson(extContainer, extFieldDesc, json, options);
          setExtension(reflectMsg.message, field, getExtValue());
        }
        if (!field && !options.ignoreUnknownFields)
          throw Error(`cannot decode ${reflectMsg.desc} from JSON: key "${fieldOrKey}" is unknown`);
      }
    }
  }
}
function fieldFromJson(msg, field, json, options) {
  switch (field.fieldKind) {
    case "scalar":
      options = scalarFromJson(field, json, false);
      if (options === jsonNullClearSymbol) msg.clear(field);
      else msg.set(field, options);
      break;
    case "enum":
      options = enumFromJson(field.enum, json, options.ignoreUnknownFields, false);
      if (options === jsonNullClearSymbol) msg.clear(field);
      else if (options !== jsonUnknownEnumIgnoreSymbol) msg.set(field, options);
      break;
    case "message":
      if (json === null && field.message.typeName != "google.protobuf.Value") msg.clear(field);
      else {
        var fieldValue = msg.isSet(field) ? msg.get(field) : reflect(field.message);
        readMessageFromJson(fieldValue, json, options);
        msg.set(field, fieldValue);
      }
      break;
    case "list":
      fieldValue = msg.get(field);
      if (json !== null) {
        msg = fieldValue.field();
        if (!Array.isArray(json))
          throw new FieldError(msg, "expected Array, got " + formatVal(json));
        for (var item of json) {
          if (item === null) throw new FieldError(msg, "list item must not be null");
          switch (msg.listKind) {
            case "message":
              json = reflect(msg.message);
              readMessageFromJson(json, item, options);
              fieldValue.add(json);
              break;
            case "enum":
              json = enumFromJson(msg.enum, item, options.ignoreUnknownFields, true);
              if (json !== jsonUnknownEnumIgnoreSymbol) fieldValue.add(json);
              break;
            case "scalar":
              fieldValue.add(scalarFromJson(msg, item, true));
          }
        }
      }
      break;
    case "map":
      a: {
        item = msg.get(field);
        if (json !== null) {
          msg = item.field();
          if (typeof json != "object" || Array.isArray(json))
            throw new FieldError(msg, "expected object, got " + formatVal(json));
          for (let [mapKey, mapValue] of Object.entries(json)) {
            json = mapKey;
            field = mapValue;
            if (field === null) throw new FieldError(msg, "map value must not be null");
            fieldValue = undefined;
            switch (msg.mapKind) {
              case "message":
                fieldValue = reflect(msg.message);
                readMessageFromJson(fieldValue, field, options);
                break;
              case "enum":
                fieldValue = enumFromJson(msg.enum, field, options.ignoreUnknownFields, true);
                if (fieldValue === jsonUnknownEnumIgnoreSymbol) break a;
                break;
              case "scalar":
                fieldValue = scalarFromJson(msg, field, true);
            }
            json = mapKeyFromJson(msg.mapKey, json);
            item.set(json, fieldValue);
          }
        }
      }
  }
}
function enumFromJson(enumDesc, json, ignoreUnknownFields, nullAsZeroValue) {
  if (json === null)
    return enumDesc.typeName == "google.protobuf.NullValue"
      ? 0
      : nullAsZeroValue
        ? enumDesc.values[0].number
        : jsonNullClearSymbol;
  switch (typeof json) {
    case "number":
      if (Number.isInteger(json)) return json;
      break;
    case "string":
      nullAsZeroValue = enumDesc.values.find((value) => value.name === json);
      if (nullAsZeroValue !== undefined) return nullAsZeroValue.number;
      if (ignoreUnknownFields) return jsonUnknownEnumIgnoreSymbol;
  }
  throw Error(`cannot decode ${enumDesc} from JSON: ${formatVal(json)}`);
}
function scalarFromJson(field, json, nullAsZeroValue) {
  if (json === null)
    return nullAsZeroValue ? scalarZeroValue(field.scalar, false) : jsonNullClearSymbol;
  switch (field.scalar) {
    case 1:
    case 2:
      if (json === "NaN") return NaN;
      if (json === "Infinity") return Number.POSITIVE_INFINITY;
      if (json === "-Infinity") return Number.NEGATIVE_INFINITY;
      if (typeof json == "number") {
        if (Number.isNaN(json)) throw new FieldError(field, "unexpected NaN number");
        if (!Number.isFinite(json)) throw new FieldError(field, "unexpected infinite number");
        break;
      }
      if (
        typeof json == "string" &&
        json !== "" &&
        json.trim().length === json.length &&
        ((field = Number(json)), Number.isFinite(field))
      )
        return field;
      break;
    case 5:
    case 7:
    case 15:
    case 17:
    case 13:
      return numberFromJsonString(json);
    case 12:
      if (typeof json == "string") {
        if (json === "") return new Uint8Array(0);
        try {
          return base64Decode(json);
        } catch (error) {
          throw new FieldError(field, error instanceof Error ? error.message : String(error));
        }
      }
  }
  return json;
}
function mapKeyFromJson(mapKey, key) {
  switch (mapKey) {
    case 8:
      switch (key) {
        case "true":
          return true;
        case "false":
          return false;
      }
      return key;
    case 5:
    case 7:
    case 13:
    case 15:
    case 17:
      return numberFromJsonString(key);
    default:
      return key;
  }
}
function numberFromJsonString(json) {
  if (typeof json == "string") {
    if (json === "" || json.trim().length !== json.length) return json;
    let parsed = Number(json);
    return Number.isNaN(parsed) ? json : parsed;
  }
  return json;
}
function tryWktFromJson(msg, json, options) {
  if (!msg.desc.typeName.startsWith("google.protobuf.")) return false;
  switch (msg.desc.typeName) {
    case "google.protobuf.Any":
      msg = msg.message;
      if (json === null || Array.isArray(json) || typeof json != "object")
        throw Error(
          `cannot decode message ${msg.$typeName} from JSON: expected object but got ${formatVal(json)}`
        );
      if (Object.keys(json).length != 0) {
        var typeUrl = json["@type"];
        if (typeof typeUrl != "string" || typeUrl == "")
          throw Error(`cannot decode message ${msg.$typeName} from JSON: "@type" is empty`);
        var typeName = typeUrl.includes("/")
          ? typeUrl.substring(typeUrl.lastIndexOf("/") + 1)
          : typeUrl;
        if (!typeName.length)
          throw Error(`cannot decode message ${msg.$typeName} from JSON: "@type" is invalid`);
        var message = options.registry?.getMessage(typeName);
        if (!message)
          throw Error(
            `cannot decode message ${msg.$typeName} from JSON: ${typeUrl} is not in the type registry`
          );
        typeUrl = reflect(message);
        if (
          typeName.startsWith("google.protobuf.") &&
          Object.prototype.hasOwnProperty.call(json, "value")
        ) {
          readMessageFromJson(typeUrl, json.value, options);
        } else {
          json = Object.assign({}, json);
          delete json["@type"];
          readMessageFromJson(typeUrl, json, options);
        }
        anyPack(typeUrl.desc, typeUrl.message, msg);
      }
      return true;
    case "google.protobuf.Timestamp":
      options = msg.message;
      if (typeof json !== "string")
        throw Error(`cannot decode message ${options.$typeName} from JSON: ${formatVal(json)}`);
      json = json.match(
        /^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:\.([0-9]{1,9}))?(?:Z|([+-][0-9][0-9]:[0-9][0-9]))$/
      );
      if (!json)
        throw Error(
          `cannot decode message ${options.$typeName} from JSON: invalid RFC 3339 string`
        );
      msg = Date.parse(
        json[1] +
          "-" +
          json[2] +
          "-" +
          json[3] +
          "T" +
          json[4] +
          ":" +
          json[5] +
          ":" +
          json[6] +
          (json[8] ? json[8] : "Z")
      );
      if (Number.isNaN(msg))
        throw Error(
          `cannot decode message ${options.$typeName} from JSON: invalid RFC 3339 string`
        );
      if (msg < Date.parse("0001-01-01T00:00:00Z") || msg > Date.parse("9999-12-31T23:59:59Z"))
        throw Error(
          `cannot decode message ${options.$typeName} from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive`
        );
      options.seconds = protoInt64.parse(msg / 1e3);
      options.nanos = 0;
      if (json[7]) options.nanos = parseInt("1" + json[7] + "0".repeat(9 - json[7].length)) - 1e9;
      return true;
    case "google.protobuf.Duration":
      options = msg.message;
      if (typeof json !== "string")
        throw Error(`cannot decode message ${options.$typeName} from JSON: ${formatVal(json)}`);
      typeName = json.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
      if (typeName === null)
        throw Error(`cannot decode message ${options.$typeName} from JSON: ${formatVal(json)}`);
      msg = Number(typeName[1]);
      if (msg > 315576e6 || msg < -315576e6)
        throw Error(`cannot decode message ${options.$typeName} from JSON: ${formatVal(json)}`);
      options.seconds = protoInt64.parse(msg);
      if (
        typeof typeName[2] === "string" &&
        ((json = typeName[2] + "0".repeat(9 - typeName[2].length)),
        (options.nanos = parseInt(json)),
        msg < 0 || Object.is(msg, -0))
      )
        options.nanos = -options.nanos;
      return true;
    case "google.protobuf.FieldMask":
      fieldMaskFromJson(msg.message, json);
      return true;
    case "google.protobuf.Struct":
      structFromJson(msg.message, json);
      return true;
    case "google.protobuf.Value":
      valueFromJson(msg.message, json);
      return true;
    case "google.protobuf.ListValue":
      listValueFromJson(msg.message, json);
      return true;
    default:
      return isWrapperDesc(msg.desc)
        ? ((options = msg.desc.fields[0]),
          json === null
            ? msg.clear(options)
            : msg.set(options, scalarFromJson(options, json, true)),
          true)
        : false;
  }
}
function fieldMaskFromJson(message, json) {
  if (typeof json !== "string")
    throw Error(`cannot decode message ${message.$typeName} from JSON: ${formatVal(json)}`);
  if (json !== "") {
    message.paths = json.split(",").map(function (item) {
      if (item.includes("_"))
        throw Error(
          `cannot decode message ${message.$typeName} from JSON: path names must be lowerCamelCase`
        );
      item = item.replace(/[A-Z]/g, (upperChar) => "_" + upperChar.toLowerCase());
      return item[0] === "_" ? item.substring(1) : item;
    });
  }
}
function structFromJson(message, json) {
  if (typeof json != "object" || json == null || Array.isArray(json))
    throw Error(`cannot decode message ${message.$typeName} from JSON ${formatVal(json)}`);
  for (let [key, rawValue] of Object.entries(json)) {
    json = key;
    let jsonValue = rawValue,
      valueMsg = create(ValueSchema);
    valueFromJson(valueMsg, jsonValue);
    message.fields[json] = valueMsg;
  }
}
function valueFromJson(message, value) {
  switch (typeof value) {
    case "number":
      message.kind = {
        case: "numberValue",
        value: value,
      };
      break;
    case "string":
      message.kind = {
        case: "stringValue",
        value: value,
      };
      break;
    case "boolean":
      message.kind = {
        case: "boolValue",
        value: value,
      };
      break;
    case "object":
      if (value === null)
        message.kind = {
          case: "nullValue",
          value: 0,
        };
      else if (Array.isArray(value)) {
        var value2 = create(ListValueSchema);
        listValueFromJson(value2, value);
        message.kind = {
          case: "listValue",
          value: value2,
        };
      } else {
        value2 = create(StructSchema);
        structFromJson(value2, value);
        message.kind = {
          case: "structValue",
          value: value2,
        };
      }
      break;
    default:
      throw Error(`cannot decode message ${message.$typeName} from JSON ${formatVal(value)}`);
  }
}
function listValueFromJson(message, json) {
  if (!Array.isArray(json))
    throw Error(`cannot decode message ${message.$typeName} from JSON ${formatVal(json)}`);
  for (let item of json) {
    json = create(ValueSchema);
    valueFromJson(json, item);
    message.values.push(json);
  }
}
export function toJson(schema, message, options) {
  return reflectToJson(
    reflect(schema, message),
    options
      ? {
          ...toJsonDefaultOptions,
          ...options,
        }
      : toJsonDefaultOptions
  );
}
export function toJsonString(ContextScopeItemSchema, message, jsonOptions2) {
  return JSON.stringify(
    toJson(ContextScopeItemSchema, message, jsonOptions2),
    null,
    jsonOptions2?.prettySpaces ?? 0
  );
}
function reflectToJson(msg, options) {
  var json = tryWktToJson(msg, options);
  if (json !== undefined) return json;
  json = {};
  for (var field of msg.sortedFields) {
    if (!msg.isSet(field)) {
      if (field.presence == 3)
        throw Error(`cannot encode ${field} to JSON: required field not set`);
      if (!options.alwaysEmitImplicit || field.presence !== 2) continue;
    }
    var fieldJson = fieldToJson(field, msg.get(field), options);
    if (fieldJson !== undefined) {
      json[options.useProtoFieldName ? field.name : field.jsonName] = fieldJson;
    }
  }
  if (options.registry) {
    field = new Set();
    for (let { no: fieldNumber } of msg.message.$unknown ?? [])
      if (!field.has(fieldNumber)) {
        field.add(fieldNumber);
        fieldJson = options.registry.getExtensionFor(msg.desc, fieldNumber);
        if (!fieldJson) continue;
        var extValue = getExtension(msg.message, fieldJson);
        let [extContainer, extField] = createExtensionContainer(fieldJson, extValue);
        extValue = fieldToJson(extField, extContainer.get(extField), options);
        if (extValue !== undefined) {
          json[fieldJson.jsonName] = extValue;
        }
      }
  }
  return json;
}
function fieldToJson(field, value, options) {
  switch (field.fieldKind) {
    case "scalar":
      return scalarToJson(field, value);
    case "message":
      return reflectToJson(value, options);
    case "enum":
      return enumToJson(field.enum, value, options.enumAsInteger);
    case "list":
      field = value.field();
      let jsonList = [];
      switch (field.listKind) {
        case "scalar":
          for (var scalarItem of value) jsonList.push(scalarToJson(field, scalarItem));
          break;
        case "enum":
          for (var enumItem of value)
            jsonList.push(enumToJson(field.enum, enumItem, options.enumAsInteger));
          break;
        case "message":
          for (let messageItem of value) jsonList.push(reflectToJson(messageItem, options));
      }
      return options.alwaysEmitImplicit || jsonList.length > 0 ? jsonList : undefined;
    case "map":
      scalarItem = value.field();
      enumItem = {};
      switch (scalarItem.mapKind) {
        case "scalar":
          for (let [scalarMapKey, scalarMapVal] of value)
            enumItem[scalarMapKey] = scalarToJson(scalarItem, scalarMapVal);
          break;
        case "message":
          for (let [messageMapKey, messageMapVal] of value)
            enumItem[messageMapKey] = reflectToJson(messageMapVal, options);
          break;
        case "enum":
          for (let [enumMapKey, enumMapVal] of value)
            enumItem[enumMapKey] = enumToJson(scalarItem.enum, enumMapVal, options.enumAsInteger);
      }
      return options.alwaysEmitImplicit || value.size > 0 ? enumItem : undefined;
  }
}
function enumToJson(enumDesc, value, enumAsInteger) {
  if (typeof value != "number")
    throw Error(`cannot encode ${enumDesc} to JSON: expected number, got ${formatVal(value)}`);
  return enumDesc.typeName == "google.protobuf.NullValue"
    ? null
    : enumAsInteger
      ? value
      : (enumDesc.value[value]?.name ?? value);
}
function scalarToJson(field, value) {
  switch (field.scalar) {
    case 5:
    case 15:
    case 17:
    case 7:
    case 13:
      if (typeof value != "number")
        throw Error(`cannot encode ${field} to JSON: ${checkField(field, value)?.message}`);
      return value;
    case 2:
    case 1:
      if (typeof value != "number")
        throw Error(`cannot encode ${field} to JSON: ${checkField(field, value)?.message}`);
      return Number.isNaN(value)
        ? "NaN"
        : value === Number.POSITIVE_INFINITY
          ? "Infinity"
          : value === Number.NEGATIVE_INFINITY
            ? "-Infinity"
            : value;
    case 9:
      if (typeof value != "string")
        throw Error(`cannot encode ${field} to JSON: ${checkField(field, value)?.message}`);
      return value;
    case 8:
      if (typeof value != "boolean")
        throw Error(`cannot encode ${field} to JSON: ${checkField(field, value)?.message}`);
      return value;
    case 4:
    case 6:
    case 3:
    case 16:
    case 18:
      if (typeof value != "bigint" && typeof value != "string")
        throw Error(`cannot encode ${field} to JSON: ${checkField(field, value)?.message}`);
      return value.toString();
    case 12:
      if (value instanceof Uint8Array) return base64Encode(value);
      throw Error(`cannot encode ${field} to JSON: ${checkField(field, value)?.message}`);
  }
}
function tryWktToJson(msg, value) {
  if (msg.desc.typeName.startsWith("google.protobuf."))
    switch (msg.desc.typeName) {
      case "google.protobuf.Any":
        msg = msg.message;
        if (msg.typeUrl === "") var result = {};
        else {
          var registry = value.registry,
            unpacked;
          if (registry && (unpacked = anyUnpack(msg, registry))) {
            result = registry.getMessage(unpacked.$typeName);
          }
          if (!result || !unpacked)
            throw Error(
              `cannot encode message ${msg.$typeName} to JSON: "${msg.typeUrl}" is not in the type registry`
            );
          value = reflectToJson(reflect(result, unpacked), value);
          if (
            result.typeName.startsWith("google.protobuf.") ||
            value === null ||
            Array.isArray(value) ||
            typeof value !== "object"
          )
            value = {
              value: value,
            };
          value["@type"] = msg.typeUrl;
          result = value;
        }
        return result;
      case "google.protobuf.Timestamp":
        value = msg.message;
        result = Number(value.seconds) * 1e3;
        if (
          result < Date.parse("0001-01-01T00:00:00Z") ||
          result > Date.parse("9999-12-31T23:59:59Z")
        )
          throw Error(
            `cannot encode message ${value.$typeName} to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive`
          );
        if (value.nanos < 0)
          throw Error(
            `cannot encode message ${value.$typeName} to JSON: nanos must not be negative`
          );
        if (value.nanos > 999999999)
          throw Error(
            `cannot encode message ${value.$typeName} to JSON: nanos must not be greater than 99999999`
          );
        msg = "Z";
        if (value.nanos > 0) {
          value = (value.nanos + 1e9).toString().substring(1);
          msg =
            value.substring(3) === "000000"
              ? "." + value.substring(0, 3) + "Z"
              : value.substring(6) === "000"
                ? "." + value.substring(0, 6) + "Z"
                : "." + value + "Z";
        }
        return new Date(result).toISOString().replace(".000Z", msg);
      case "google.protobuf.Duration":
        msg = msg.message;
        result = Number(msg.seconds);
        value = msg.nanos;
        if (result > 315576e6 || result < -315576e6)
          throw Error(`cannot encode message ${msg.$typeName} to JSON: value out of range`);
        if ((result > 0 && value < 0) || (result < 0 && value > 0))
          throw Error(
            `cannot encode message ${msg.$typeName} to JSON: nanos sign must match seconds sign`
          );
        msg = msg.seconds.toString();
        if (value !== 0) {
          unpacked = Math.abs(value).toString();
          unpacked = "0".repeat(9 - unpacked.length) + unpacked;
          if (unpacked.substring(3) === "000000") unpacked = unpacked.substring(0, 3);
          else if (unpacked.substring(6) === "000") unpacked = unpacked.substring(0, 6);
          msg += "." + unpacked;
          if (value < 0 && result == 0) msg = "-" + msg;
        }
        return msg + "s";
      case "google.protobuf.FieldMask":
        return fieldMaskToJson(msg.message);
      case "google.protobuf.Struct":
        return structToJson(msg.message);
      case "google.protobuf.Value":
        return valueToJson(msg.message);
      case "google.protobuf.ListValue":
        return msg.message.values.map(valueToJson);
      default:
        if (isWrapperDesc(msg.desc)) {
          result = msg.desc.fields[0];
          return scalarToJson(result, msg.get(result));
        }
    }
}
function fieldMaskToJson(message) {
  return message.paths
    .map((path) => {
      if (path.match(/_[0-9]?_/g) || path.match(/[A-Z]/g))
        throw Error(
          `cannot encode message ${message.$typeName} to JSON: lowerCamelCase of path name "` +
            path +
            '" is irreversible'
        );
      return protoCamelCase(path);
    })
    .join(",");
}
function structToJson(struct) {
  var json = {};
  for (let [key, value] of Object.entries(struct.fields)) json[key] = valueToJson(value);
  return json;
}
function valueToJson(value) {
  switch (value.kind.case) {
    case "nullValue":
      return null;
    case "numberValue":
      if (!Number.isFinite(value.kind.value))
        throw Error(`${value.$typeName} cannot be NaN or Infinity`);
      return value.kind.value;
    case "boolValue":
      return value.kind.value;
    case "stringValue":
      return value.kind.value;
    case "structValue":
      return structToJson(value.kind.value);
    case "listValue":
      return value.kind.value.values.map(valueToJson);
    default:
      throw Error(`${value.$typeName} must have a value`);
  }
}
export function createEmptyTrajectorySlice(overrides) {
  return {
    conversationId: "",
    trajectoryId: "",
    trajectoryType: cortexPb.CortexTrajectoryType.UNSPECIFIED,
    executorMetadataSlice: {
      ...executorMetadataSlice,
    },
    executorMetadatasInSlice: [],
    totalExecutorMetadataLength: 0,
    generatorMetadatasInSlice: [],
    generatorMetadataSlice: {
      ...executorMetadataSlice,
    },
    totalGeneratorMetadataLength: 0,
    stepsSlice: {
      ...executorMetadataSlice,
    },
    stepsInSlice: [],
    totalStepsLength: 0,
    lastStepType: cortexPb.CortexStepType.UNSPECIFIED,
    ...overrides,
  };
}
export function trajectoryToSlice(trajectory) {
  var lastStep = trajectory.steps.at(-1);
  return {
    conversationId: trajectory.cascadeId,
    trajectoryId: trajectory.trajectoryId,
    trajectoryType: trajectory.trajectoryType,
    metadata: trajectory.metadata,
    parentReferences: trajectory.parentReferences,
    battleModeInfos: trajectory.battleModeInfos,
    executorMetadataSlice: executorMetadataSlice,
    executorMetadatasInSlice: trajectory.executorMetadatas,
    totalExecutorMetadataLength: trajectory.executorMetadatas.length,
    generatorMetadatasInSlice: trajectory.generatorMetadata,
    generatorMetadataSlice: executorMetadataSlice,
    totalGeneratorMetadataLength: trajectory.generatorMetadata.length,
    stepsSlice: executorMetadataSlice,
    stepsInSlice: trajectory.steps,
    totalStepsLength: trajectory.steps.length,
    lastStepError:
      lastStep?.error ??
      (lastStep?.step.case === "errorMessage" ? lastStep?.step.value.error : undefined),
    lastStepType: lastStep?.type ?? cortexPb.CortexStepType.UNSPECIFIED,
  };
}
export function sliceContainsLastStep(trajectorySlice) {
  var endIndexExclusive = trajectorySlice.stepsSlice.endIndexExclusive;
  return endIndexExclusive === undefined || endIndexExclusive >= trajectorySlice.totalStepsLength;
}
export function findTurnIndexForStep(turns, stepIndex) {
  for (var low = 0, high = turns.length; low < high;) {
    let mid = (low + high) >> 1;
    if (turns[mid].startStepIndex <= stepIndex) {
      low = mid + 1;
    } else {
      high = mid;
    }
  }
  return low - 1;
}
export function createInitialAgentState(conversationId) {
  return {
    conversationId: conversationId,
    status: cortexPb.CascadeRunStatus.UNSPECIFIED,
    executableStatus: cortexPb.CascadeRunStatus.UNSPECIFIED,
    executorLoopStatus: cortexPb.CascadeRunStatus.UNSPECIFIED,
    artifactSnapshots: [],
    trajectoryFileDiffs: [],
    backgroundCommands: [],
    pendingAgentMessages: [],
    costSummary: undefined,
    fullyIdle: true,
  };
}
function applyIndexedUpdate(
  createDefault,
  existing,
  indices,
  updates,
  existingStartIndex,
  newStartIndex,
  totalLength,
  debugLabel
) {
  var result = Array(totalLength);
  existingStartIndex -= newStartIndex;
  for (var m = 0; m < existing.length; m++) {
    let targetIndex = m + existingStartIndex;
    if (targetIndex >= 0 && targetIndex < totalLength) {
      result[targetIndex] = existing[m];
    }
  }
  for (existingStartIndex = 0; existingStartIndex < indices.length; existingStartIndex++) {
    m = indices[existingStartIndex] - newStartIndex;
    if (m >= 0 && m < totalLength) result[m] = updates[existingStartIndex];
  }
  updates = 0;
  for (newStartIndex = 0; newStartIndex < totalLength; newStartIndex++) {
    if (result[newStartIndex] === undefined) {
      result[newStartIndex] = createDefault();
      updates++;
    }
  }
  if (updates > 0 && debugLabel) {
    console.error(
      `[applyIndexedUpdate] ${debugLabel}: ${updates} hole(s) filled with defaults. existing.length=${existing.length}, newLength=${totalLength}, update indices=[${indices.join(",")}]`
    );
  }
  return result;
}
function unpackGenericStep(codeInstruction) {
  if (
    codeInstruction.case === "generic" &&
    (codeInstruction = codeInstruction.value.result?.payload)
  ) {
    if (weakMap5.has(codeInstruction)) return weakMap5.get(codeInstruction);
    var unpackedStep = anyUnpack(codeInstruction, geminiCoderTrajectoryPb.StepSchema);
    weakMap5.set(codeInstruction, unpackedStep);
    return unpackedStep;
  }
}
function getOptionalField(obj, key) {
  if (obj) return obj[key];
}
function extractBrowserSubagentStep(codeInstruction) {
  var unpackedStep = unpackGenericStep(codeInstruction);
  if (unpackedStep && unpackedStep.step.case === "browserSubagent") return unpackedStep.step.value;
  if (codeInstruction.case === "browserSubagent") return codeInstruction.value;
  unpackedStep = codeInstruction.value.args;
  var result = codeInstruction.value.result;
  codeInstruction = (key) => {
    key = result?.data?.[key];
    return typeof key === "string" ? key : key != null ? String(key) : "";
  };
  var skipped =
    codeInstruction("Skipped") === "true" || getOptionalField(unpackedStep, "Skipped") === "true";
  return create(cortexPb.CortexStepBrowserSubagentSchema, {
    task: getOptionalField(unpackedStep, "Task") || "",
    reusedSubagentId:
      getOptionalField(unpackedStep, "ReusedSubagentId") ||
      getOptionalField(unpackedStep, "ReusedSubagentID") ||
      "",
    recordingName: getOptionalField(unpackedStep, "RecordingName") || "",
    taskName: getOptionalField(unpackedStep, "TaskName") || "",
    taskSummary: getOptionalField(unpackedStep, "TaskSummary") || "",
    recordingPath: codeInstruction("RecordingPath"),
    recordingGenerationStatus: Number(codeInstruction("RecordingGenerationStatus") || 0),
    subagentId: codeInstruction("SubagentId"),
    skipped: skipped,
  });
}
function extractListDirectoryStep(codeInstruction) {
  var unpackedStep = unpackGenericStep(codeInstruction);
  if (unpackedStep && unpackedStep.step.case === "listDirectory") return unpackedStep.step.value;
  if (codeInstruction.case === "listDirectory") return codeInstruction.value;
  unpackedStep = codeInstruction.value.args;
  codeInstruction = codeInstruction.value.result?.result || "[]";
  var results = [];
  try {
    results = codeInstruction.trim().startsWith("[")
      ? JSON.parse(codeInstruction).map((item) =>
          create(cortexPb.ListDirectoryResultSchema, {
            name: item.name || item.Filename || "",
            isDir: !!(item.isDir || item.IsDir || item.is_dir),
            sizeBytes: BigInt(item.sizeBytes || item.SizeBytes || item.size_bytes || 0),
          })
        )
      : codeInstruction
          .split("\n")
          .filter((item) => item.trim())
          .map((item) => {
            item = JSON.parse(item);
            return create(cortexPb.ListDirectoryResultSchema, {
              name: item.name || item.Filename || "",
              isDir: !!(item.isDir || item.IsDir || item.is_dir),
              sizeBytes: BigInt(item.sizeBytes || item.SizeBytes || item.size_bytes || 0),
            });
          });
  } catch (error) {
    console.warn("Failed to parse listDirectory generic results:", error);
  }
  return create(cortexPb.CortexStepListDirectorySchema, {
    directoryPathUri:
      getOptionalField(unpackedStep, "SearchDirectory") ||
      getOptionalField(unpackedStep, "DirectoryPath") ||
      "",
    results: results,
  });
}
function extractCodeSearchStep(codeInstruction) {
  var unpackedStep = unpackGenericStep(codeInstruction);
  if (unpackedStep && unpackedStep.step.case === "codeSearch") return unpackedStep.step.value;
  if (codeInstruction.case === "codeSearch") return codeInstruction.value;
  unpackedStep = codeInstruction.value.args;
  codeInstruction = codeInstruction.value.result?.result || "[]";
  var results = [];
  try {
    let parsed = JSON.parse(codeInstruction);
    if (Array.isArray(parsed)) {
      results = parsed.map((item) =>
        create(cortexPb.CodeSearchResultsSchema, {
          path: item.path || item.Path || "",
          depotPath: item.depotPath || item.depot_path || "",
        })
      );
    }
  } catch (error) {
    console.error("Failed to parse codeSearch results JSON:", error);
  }
  return create(cortexPb.CortexStepCodeSearchSchema, {
    query: getOptionalField(unpackedStep, "Query") || "",
    results: results,
    onlyPaths: getOptionalField(unpackedStep, "OnlyPaths") === "true",
    allowDirs: getOptionalField(unpackedStep, "AllowDirs") === "true",
  });
}
function extractAskQuestionStep(codeInstruction) {
  var questions = unpackGenericStep(codeInstruction);
  if (questions && questions.step.case === "askQuestion") return questions.step.value;
  if (codeInstruction.case === "askQuestion") return codeInstruction.value;
  codeInstruction = codeInstruction.value.args;
  questions =
    getOptionalField(codeInstruction, "questions") ||
    getOptionalField(codeInstruction, "Questions") ||
    getOptionalField(codeInstruction, "Arguments") ||
    getOptionalField(codeInstruction, "ArgumentsJson");
  codeInstruction = null;
  if (questions)
    try {
      if (
        (codeInstruction = typeof questions === "string" ? JSON.parse(questions) : questions) &&
        typeof codeInstruction === "object" &&
        !Array.isArray(codeInstruction) &&
        Array.isArray(codeInstruction.questions)
      ) {
        codeInstruction = codeInstruction.questions;
      }
    } catch (error) {
      console.error("Failed to parse questions JSON:", error);
    }
  questions = [];
  if (Array.isArray(codeInstruction)) {
    questions = codeInstruction.map((options) => {
      var question = options.question || options.Question || "",
        isMultiSelect = !!(
          options.isMultiSelect ||
          options.is_multi_select ||
          options.IsMultiSelect
        );
      options = options.options || options.Options || [];
      options = Array.isArray(options)
        ? options.map((text, index) => {
            if (typeof text === "string")
              return create(cortexPb.AskQuestionOptionSchema, {
                id: (index + 1).toString(),
                text: text,
              });
            text = text || {};
            return create(cortexPb.AskQuestionOptionSchema, {
              id: text.id || text.Id || (index + 1).toString(),
              text: text.text || text.Text || text.id || "",
            });
          })
        : [];
      return create(cortexPb.AskQuestionEntrySchema, {
        question: question,
        options: options,
        isMultiSelect: isMultiSelect,
      });
    });
  }
  return create(cortexPb.CortexStepAskQuestionSchema, {
    questions: questions,
  });
}
export function extractRunCommandStep(step) {
  if (step.step.case === "runCommand") return step.step.value;
  if (step.step.case === "generic") {
    var unpackedStep = unpackGenericStep(step.step);
    if (unpackedStep && unpackedStep.step.case === "runCommand") return unpackedStep.step.value;
    for (let contentBlock of step.step.value.result?.stepRenderInfo?.contentBlocks ?? [])
      if (contentBlock.block.case === "terminal") {
        var value = contentBlock.block.value;
        break;
      }
    unpackedStep = step.metadata?.toolCall?.name === "run_command";
    if (value || unpackedStep || step.taskDetails) {
      var args = step.step.value.args,
        parsedArgs;
      if (step.metadata?.toolCall?.argumentsJson)
        try {
          var getArg = JSON.parse(step.metadata.toolCall.argumentsJson);
          if (getArg && typeof getArg === "object" && !Array.isArray(getArg)) {
            parsedArgs = getArg;
          }
        } catch {}
      getArg = (...keys) => {
        for (let key of keys) {
          if ((keys = getOptionalField(args, key))) return keys;
          keys = parsedArgs?.[key];
          if (typeof keys === "string" && keys) return keys;
        }
      };
      return create(cortexPb.CortexStepRunCommandSchema, {
        commandLine:
          value?.command ||
          getArg("CommandLine", "commandLine", "command") ||
          step.taskDetails?.description ||
          "",
        cwd: value?.cwd || getArg("Cwd", "cwd") || "",
        shellName: getArg("ShellName", "shellName") || "",
        exitCode: value?.exitCode,
      });
    }
  }
}
function extractTypedStepValue(codeInstruction, totalResults) {
  switch (totalResults) {
    case "runCommand":
      var actionSpec = unpackGenericStep(codeInstruction);
      return actionSpec && actionSpec.step.case === "runCommand"
        ? actionSpec.step.value
        : codeInstruction.case === "runCommand"
          ? codeInstruction.value
          : create(cortexPb.CortexStepRunCommandSchema);
    case "codeAction":
      if (
        (actionSpec = unpackGenericStep(codeInstruction)) &&
        actionSpec.step.case === "codeAction"
      )
        codeInstruction = actionSpec.step.value;
      else if (codeInstruction.case === "codeAction") codeInstruction = codeInstruction.value;
      else {
        actionSpec = codeInstruction.value.args;
        codeInstruction =
          getOptionalField(actionSpec, "Instruction") ||
          getOptionalField(actionSpec, "instruction") ||
          "";
        actionSpec = create(cortexPb.ActionSpecSchema, {
          spec: {
            case: "createFile",
            value: {
              path: {
                absoluteUri:
                  getOptionalField(actionSpec, "TargetFile") ||
                  getOptionalField(actionSpec, "targetFile") ||
                  "",
              },
              overwrite:
                (getOptionalField(actionSpec, "StartLine") ||
                  getOptionalField(actionSpec, "startLine")) !== undefined,
            },
          },
        });
        codeInstruction = create(cortexPb.CortexStepCodeActionSchema, {
          actionSpec: actionSpec,
          codeInstruction: codeInstruction,
        });
      }
      return codeInstruction;
    case "mcpTool":
      if ((actionSpec = unpackGenericStep(codeInstruction)) && actionSpec.step.case === "mcpTool")
        codeInstruction = actionSpec.step.value;
      else if (codeInstruction.case === "mcpTool") codeInstruction = codeInstruction.value;
      else {
        actionSpec = codeInstruction.value.args;
        codeInstruction = codeInstruction.value.result;
        codeInstruction = create(cortexPb.CortexStepMcpToolSchema, {
          serverName: getOptionalField(actionSpec, "ServerName") || "mcp",
          toolCall: {
            name: getOptionalField(actionSpec, "ToolName") || "",
            argumentsJson:
              getOptionalField(actionSpec, "Arguments") ||
              getOptionalField(actionSpec, "ArgumentsJson") ||
              "{}",
          },
          result: codeInstruction?.result
            ? {
                case: "resultString",
                value: codeInstruction.result,
              }
            : undefined,
          media: codeInstruction?.media || [],
          renderInfo: codeInstruction?.stepRenderInfo,
        });
      }
      return codeInstruction;
    case "generateImage":
      if (
        (actionSpec = unpackGenericStep(codeInstruction)) &&
        actionSpec.step.case === "generateImage"
      )
        codeInstruction = actionSpec.step.value;
      else if (codeInstruction.case === "generateImage") codeInstruction = codeInstruction.value;
      else {
        actionSpec = codeInstruction.value.args;
        codeInstruction = create(cortexPb.CortexStepGenerateImageSchema, {
          prompt: getOptionalField(actionSpec, "Prompt") || "",
          modelName: getOptionalField(actionSpec, "ModelName") || "",
          generatedMedia: codeInstruction.value.result?.media?.[0],
        });
      }
      return codeInstruction;
    case "browserSubagent":
      return extractBrowserSubagentStep(codeInstruction);
    case "openBrowserUrl":
      if (
        (actionSpec = unpackGenericStep(codeInstruction)) &&
        actionSpec.step.case === "openBrowserUrl"
      )
        codeInstruction = actionSpec.step.value;
      else if (codeInstruction.case === "openBrowserUrl") codeInstruction = codeInstruction.value;
      else {
        codeInstruction = codeInstruction.value.args;
        codeInstruction = create(cortexPb.CortexStepOpenBrowserUrlSchema, {
          url:
            getOptionalField(codeInstruction, "Url") ||
            getOptionalField(codeInstruction, "url") ||
            "",
        });
      }
      return codeInstruction;
    case "clickBrowserPixel":
      if (
        (actionSpec = unpackGenericStep(codeInstruction)) &&
        actionSpec.step.case === "clickBrowserPixel"
      )
        codeInstruction = actionSpec.step.value;
      else if (codeInstruction.case === "clickBrowserPixel")
        codeInstruction = codeInstruction.value;
      else {
        actionSpec = codeInstruction.value.args;
        codeInstruction = codeInstruction.value.result?.data?.ScreenshotWithClickFeedbackUri;
        codeInstruction =
          typeof codeInstruction === "string"
            ? codeInstruction
            : codeInstruction != null
              ? String(codeInstruction)
              : undefined;
        codeInstruction = create(cortexPb.CortexStepClickBrowserPixelSchema, {
          pageId:
            getOptionalField(actionSpec, "PageId") || getOptionalField(actionSpec, "page_id") || "",
          x: Number(getOptionalField(actionSpec, "X") || getOptionalField(actionSpec, "x") || 0),
          y: Number(getOptionalField(actionSpec, "Y") || getOptionalField(actionSpec, "y") || 0),
          screenshotWithClickFeedback: codeInstruction
            ? {
                uri: codeInstruction,
              }
            : undefined,
        });
      }
      return codeInstruction;
    case "listDirectory":
      return extractListDirectoryStep(codeInstruction);
    case "viewFile":
      if ((actionSpec = unpackGenericStep(codeInstruction)) && actionSpec.step.case === "viewFile")
        codeInstruction = actionSpec.step.value;
      else if (codeInstruction.case === "viewFile") codeInstruction = codeInstruction.value;
      else {
        codeInstruction = codeInstruction.value.args;
        codeInstruction = create(cortexPb.CortexStepViewFileSchema, {
          absolutePathUri:
            getOptionalField(codeInstruction, "AbsolutePath") ||
            getOptionalField(codeInstruction, "path") ||
            "",
          startLine: Number(
            getOptionalField(codeInstruction, "StartLine") ||
              getOptionalField(codeInstruction, "start_line") ||
              0
          ),
          endLine: Number(
            getOptionalField(codeInstruction, "EndLine") ||
              getOptionalField(codeInstruction, "end_line") ||
              0
          ),
          isSkillFile: getOptionalField(codeInstruction, "IsSkillFile") === "true",
        });
      }
      return codeInstruction;
    case "grepSearch":
      var unpackedStep = unpackGenericStep(codeInstruction);
      if (unpackedStep && unpackedStep.step.case === "grepSearch")
        codeInstruction = unpackedStep.step.value;
      else if (codeInstruction.case === "grepSearch") codeInstruction = codeInstruction.value;
      else {
        unpackedStep = codeInstruction.value.args;
        codeInstruction = codeInstruction.value.result?.result || "[]";
        totalResults = 0;
        try {
          actionSpec = JSON.parse(codeInstruction);
          totalResults = Array.isArray(actionSpec) ? actionSpec.length : 0;
        } catch (error) {
          console.error("Failed to parse grep_search results JSON:", error);
        }
        codeInstruction = create(cortexPb.CortexStepGrepSearchSchema, {
          query: getOptionalField(unpackedStep, "Query") || "",
          totalResults: totalResults,
        });
      }
      return codeInstruction;
    case "find":
      if ((actionSpec = unpackGenericStep(codeInstruction)) && actionSpec.step.case === "find")
        codeInstruction = actionSpec.step.value;
      else if (codeInstruction.case === "find") codeInstruction = codeInstruction.value;
      else {
        actionSpec = codeInstruction.value.args;
        codeInstruction = codeInstruction.value.result?.result || "[]";
        totalResults = 0;
        try {
          unpackedStep = JSON.parse(codeInstruction);
          totalResults = Array.isArray(unpackedStep) ? unpackedStep.length : 0;
        } catch (error) {
          console.error("Failed to parse find results JSON:", error);
        }
        codeInstruction = create(cortexPb.CortexStepFindSchema, {
          pattern: getOptionalField(actionSpec, "Pattern") || "",
          totalResults: totalResults,
          searchDirectory: getOptionalField(actionSpec, "SearchDirectory") || "",
        });
      }
      return codeInstruction;
    case "codeSearch":
      return extractCodeSearchStep(codeInstruction);
    case "askQuestion":
      return extractAskQuestionStep(codeInstruction);
    case "invokeSubagent":
      return (actionSpec = unpackGenericStep(codeInstruction)) &&
        actionSpec.step.case === "invokeSubagent"
        ? actionSpec.step.value
        : codeInstruction.case === "invokeSubagent"
          ? codeInstruction.value
          : create(cortexPb.CortexStepInvokeSubagentSchema);
  }
}
export function getEffectiveStepCase(step) {
  var stepCase = step.step.case;
  if (stepCase === "generic") {
    if (step.step.value?.result?.stepRenderInfo) return "generic";
    let name = step.metadata?.toolCall?.name;
    if (
      name === "replace_file_content" ||
      name === "multi_replace_file_content" ||
      name === "write_to_file"
    )
      return "codeAction";
    if (name === "mcp_tool" || name === "call_mcp_tool") return "mcpTool";
    if (name === "browser_subagent") return "browserSubagent";
    if (name === "open_browser_url") return "openBrowserUrl";
    if (name === "click_browser_pixel") return "clickBrowserPixel";
    if (name === "view_file") return "viewFile";
    if (name === "list_dir") return "listDirectory";
    if (name === "grep_search") return "grepSearch";
    if (name === "find_by_name") return "find";
    if (name === "code_search") return "codeSearch";
    if (name === "ask_question" || name === "default_api:ask_question") return "askQuestion";
    if ((step = unpackGenericStep(step.step)) && step.step.case !== "generic")
      return step.step.case;
  }
  return stepCase;
}
function extractToolActionAndSummary(metadata, toolSummary, args) {
  var toolAction = metadata?.toolAction || toolSummary?.toolAction || args?.toolAction;
  toolSummary = metadata?.toolSummary || toolSummary?.toolSummary || args?.toolSummary;
  if ((!toolAction || !toolSummary) && metadata?.toolCall?.argumentsJson)
    try {
      let parsedArgs = JSON.parse(metadata.toolCall.argumentsJson);
      if (!(toolAction || typeof parsedArgs?.toolAction !== "string")) {
        toolAction = parsedArgs.toolAction;
      }
      if (!(toolSummary || typeof parsedArgs?.toolSummary !== "string")) {
        toolSummary = parsedArgs.toolSummary;
      }
    } catch {}
  return {
    toolAction: toolAction,
    toolSummary: toolSummary,
  };
}
function withToolActionAndSummary(metadata, toolAction, toolSummary) {
  if (
    (!toolAction && !toolSummary) ||
    !(
      (toolAction && metadata?.toolAction !== toolAction) ||
      (toolSummary && metadata?.toolSummary !== toolSummary)
    )
  )
    return metadata;
  metadata = metadata
    ? clone(cortexPb.CortexStepMetadataSchema, metadata)
    : create(cortexPb.CortexStepMetadataSchema);
  if (toolAction && !metadata.toolAction) {
    metadata.toolAction = toolAction;
  }
  if (toolSummary && !metadata.toolSummary) {
    metadata.toolSummary = toolSummary;
  }
  return metadata;
}
export function resolveTypedTrajectoryStep(step) {
  var metadata = weakMap4.get(step);
  if (metadata) return metadata;
  if (step.step.case !== "generic") {
    let { toolAction: toolAction, toolSummary: toolSummary } = extractToolActionAndSummary(
      step.metadata
    );
    metadata = withToolActionAndSummary(step.metadata, toolAction, toolSummary);
    metadata =
      metadata !== step.metadata
        ? {
            ...step,
            metadata: metadata,
          }
        : step;
    weakMap4.set(step, metadata);
    return metadata;
  }
  var value = unpackGenericStep(step.step),
    { toolAction: toolAction, toolSummary: toolSummary } = extractToolActionAndSummary(
      step.metadata,
      value?.metadata,
      step.step.value.args
    );
  metadata = withToolActionAndSummary(step.metadata, toolAction, toolSummary);
  var effectiveStepCase = getEffectiveStepCase(step);
  if (!effectiveStepCase || effectiveStepCase === "generic") {
    metadata =
      metadata !== step.metadata
        ? {
            ...step,
            metadata: metadata,
          }
        : step;
    weakMap4.set(step, metadata);
    return metadata;
  }
  if (value && value.step.case === effectiveStepCase) {
    metadata = {
      ...step,
      metadata: metadata,
      step: value.step,
    };
    weakMap4.set(step, metadata);
    return metadata;
  }
  value = extractTypedStepValue(step.step, effectiveStepCase);
  if (!value) {
    metadata =
      metadata !== step.metadata
        ? {
            ...step,
            metadata: metadata,
          }
        : step;
    weakMap4.set(step, metadata);
    return metadata;
  }
  metadata = {
    ...step,
    metadata: metadata,
    step: {
      case: effectiveStepCase,
      value: value,
    },
  };
  weakMap4.set(step, metadata);
  return metadata;
}
export function isPlannerResponseError(step) {
  return (
    (step.step?.case === "plannerResponse" ||
      step.type === cortexPb.CortexStepType.PLANNER_RESPONSE) &&
    step.status === cortexPb.CortexStepStatus.ERROR
  );
}
function applyTurnsUpdate(turns, turnsUpdate) {
  turns = (turns ?? []).slice(0, turnsUpdate.totalLength);
  for (let {
    index: index,
    startStepIndex: startStepIndex,
    startTime: startTime,
  } of turnsUpdate.turns) {
    if (!(index >= turnsUpdate.totalLength))
      turns[index] = {
        startStepIndex: startStepIndex,
        revision: ++turnRevisionCounter,
        startTimeMs: startTime ? timestampMs(startTime) : undefined,
      };
  }
  return turns;
}
function applyMainTrajectoryUpdate(trajectorySlice, mainTrajectoryUpdate) {
  if (!(
    mainTrajectoryUpdate.stepsUpdate ||
    mainTrajectoryUpdate.generatorMetadatasUpdate ||
    mainTrajectoryUpdate.executorMetadatasUpdate ||
    mainTrajectoryUpdate.trajectoryType !== undefined ||
    mainTrajectoryUpdate.metadata !== undefined ||
    mainTrajectoryUpdate.lastStepError !== undefined ||
    mainTrajectoryUpdate.lastStepType !== trajectorySlice.lastStepType ||
    mainTrajectoryUpdate.parentReferences.length !== 0 ||
    mainTrajectoryUpdate.battleModeInfosUpdate
  ))
    return trajectorySlice;
  var nextSlice = {
    ...trajectorySlice,
  };
  if (mainTrajectoryUpdate.stepsUpdate) {
    var sliceUpdate = mainTrajectoryUpdate.stepsUpdate,
      sliceRange = normalizeSliceRange(sliceUpdate.pageBounds, sliceUpdate.totalLength);
    nextSlice.stepsInSlice = applyIndexedUpdate(
      () => create(geminiCoderTrajectoryPb.StepSchema, {}),
      trajectorySlice.stepsInSlice,
      sliceUpdate.indices,
      sliceUpdate.steps,
      normalizeSliceRange(trajectorySlice.stepsSlice, trajectorySlice.totalStepsLength).startIndex,
      sliceRange.startIndex,
      sliceRange.endIndexExclusive - sliceRange.startIndex,
      "stepsInSlice"
    ).map((item) => {
      if (!item.subtrajectory) {
        let unpackedStep = unpackGenericStep(item.step);
        if (unpackedStep?.subtrajectory)
          return {
            ...item,
            subtrajectory: unpackedStep.subtrajectory,
          };
      }
      return item;
    });
    nextSlice.totalStepsLength = sliceUpdate.totalLength;
    if (
      sliceUpdate.pageBounds &&
      !areSliceRangesEqual(sliceUpdate.pageBounds, nextSlice.stepsSlice)
    ) {
      nextSlice.stepsSlice = sliceUpdate.pageBounds;
    }
  }
  if (mainTrajectoryUpdate.generatorMetadatasUpdate) {
    sliceUpdate = mainTrajectoryUpdate.generatorMetadatasUpdate;
    sliceRange = normalizeSliceRange(sliceUpdate.pageBounds, sliceUpdate.totalLength);
    nextSlice.generatorMetadatasInSlice = applyIndexedUpdate(
      () => create(cortexPb.CortexStepGeneratorMetadataSchema, {}),
      trajectorySlice.generatorMetadatasInSlice,
      sliceUpdate.indices,
      sliceUpdate.generatorMetadatas,
      normalizeSliceRange(
        trajectorySlice.generatorMetadataSlice,
        trajectorySlice.totalGeneratorMetadataLength
      ).startIndex,
      sliceRange.startIndex,
      sliceRange.endIndexExclusive - sliceRange.startIndex,
      "generatorMetadata"
    );
    nextSlice.totalGeneratorMetadataLength = sliceUpdate.totalLength;
    if (
      sliceUpdate.pageBounds &&
      !areSliceRangesEqual(sliceUpdate.pageBounds, nextSlice.generatorMetadataSlice)
    ) {
      nextSlice.generatorMetadataSlice = sliceUpdate.pageBounds;
    }
  }
  if (mainTrajectoryUpdate.executorMetadatasUpdate) {
    sliceUpdate = mainTrajectoryUpdate.executorMetadatasUpdate;
    sliceRange = normalizeSliceRange(sliceUpdate.pageBounds, sliceUpdate.totalLength);
    nextSlice.executorMetadatasInSlice = applyIndexedUpdate(
      () => create(cortexPb.ExecutorMetadataSchema, {}),
      trajectorySlice.executorMetadatasInSlice,
      sliceUpdate.indices,
      sliceUpdate.executorMetadatas,
      normalizeSliceRange(
        trajectorySlice.executorMetadataSlice,
        trajectorySlice.totalExecutorMetadataLength
      ).startIndex,
      sliceRange.startIndex,
      sliceRange.endIndexExclusive - sliceRange.startIndex,
      "executorMetadatas"
    );
    nextSlice.totalExecutorMetadataLength = sliceUpdate.totalLength;
    if (
      sliceUpdate.pageBounds &&
      !areSliceRangesEqual(sliceUpdate.pageBounds, nextSlice.executorMetadataSlice)
    ) {
      nextSlice.executorMetadataSlice = sliceUpdate.pageBounds;
    }
  }
  if (mainTrajectoryUpdate.trajectoryType !== undefined) {
    nextSlice.trajectoryType = mainTrajectoryUpdate.trajectoryType;
  }
  if (mainTrajectoryUpdate.metadata !== undefined) {
    nextSlice.metadata = mainTrajectoryUpdate.metadata;
  }
  if (mainTrajectoryUpdate.lastStepError !== undefined) {
    nextSlice.lastStepError = equals(
      cortexPb.CortexErrorDetailsSchema,
      mainTrajectoryUpdate.lastStepError,
      create(cortexPb.CortexErrorDetailsSchema, {})
    )
      ? undefined
      : mainTrajectoryUpdate.lastStepError;
  }
  nextSlice.lastStepType = mainTrajectoryUpdate.lastStepType;
  if (mainTrajectoryUpdate.parentReferences.length > 0) {
    nextSlice.parentReferences = mainTrajectoryUpdate.parentReferences;
  }
  if (mainTrajectoryUpdate.battleModeInfosUpdate) {
    mainTrajectoryUpdate = mainTrajectoryUpdate.battleModeInfosUpdate;
    nextSlice.battleModeInfos = applyIndexedUpdate(
      () => create(cortexPb.BattleModeInfoSchema, {}),
      trajectorySlice.battleModeInfos ?? [],
      mainTrajectoryUpdate.indices,
      mainTrajectoryUpdate.battleModeInfos,
      0,
      0,
      mainTrajectoryUpdate.totalLength,
      "battleModeInfos"
    );
  }
  return nextSlice;
}
function applyAgentStateUpdate(trajectorySlice, update) {
  var nextState = {
    ...trajectorySlice,
  };
  nextState.conversationId = update.conversationId;
  nextState.status = update.status;
  nextState.executableStatus = update.executableStatus;
  nextState.executorLoopStatus = update.executorLoopStatus;
  nextState.fullyIdle = update.fullyIdle;
  nextState.activeHook = update.activeHook;
  nextState.executionStatus = update.executionStatus;
  nextState.openElsewhere = update.openElsewhere;
  nextState.stepHooks = Object.keys(update.stepHooks).length > 0 ? update.stepHooks : undefined;
  if (update.turnsUpdate) {
    nextState.turns = applyTurnsUpdate(trajectorySlice.turns, update.turnsUpdate);
  }
  if (
    update.compactionInfo?.compactedAtStepIndices !== undefined &&
    update.compactionInfo.compactedAtStepIndices.length > 0
  ) {
    nextState.compactedAtStepIndices = update.compactionInfo.compactedAtStepIndices;
  }
  if (update.creditUsageSummary !== undefined) {
    nextState.creditUsageSummary = update.creditUsageSummary;
  }
  if (update.contextWindowUsage !== undefined) {
    nextState.contextWindowUsage = update.contextWindowUsage;
  }
  if (update.executorMetadata !== undefined) {
    nextState.executorMetadata = update.executorMetadata;
  }
  if (update.artifactSnapshotsUpdate) {
    var fieldUpdate = update.artifactSnapshotsUpdate;
    nextState.artifactSnapshots = applyIndexedUpdate(
      () => create(cortexPb.ArtifactSnapshotSchema, {}),
      trajectorySlice.artifactSnapshots,
      fieldUpdate.indices,
      fieldUpdate.artifactSnapshots,
      0,
      0,
      fieldUpdate.totalLength,
      "artifactSnapshots"
    );
  }
  if (update.trajectoryFileDiffsUpdate) {
    fieldUpdate = update.trajectoryFileDiffsUpdate;
    nextState.trajectoryFileDiffs = applyIndexedUpdate(
      () => create(cortexPb.TrajectoryFileDiffSchema, {}),
      trajectorySlice.trajectoryFileDiffs,
      fieldUpdate.indices,
      fieldUpdate.trajectoryFileDiffs,
      0,
      0,
      fieldUpdate.totalLength,
      "trajectoryFileDiffs"
    );
  }
  if (update.backgroundTasksUpdate) {
    fieldUpdate = update.backgroundTasksUpdate;
    nextState.backgroundTasks = applyIndexedUpdate(
      () => create(jetskiCortexPb.BackgroundTaskSchema, {}),
      trajectorySlice.backgroundTasks ?? [],
      fieldUpdate.indices,
      fieldUpdate.backgroundTasks,
      0,
      0,
      fieldUpdate.totalLength,
      "backgroundTasks"
    );
  }
  if (update.pendingAgentMessagesUpdate) {
    fieldUpdate = update.pendingAgentMessagesUpdate;
    nextState.pendingAgentMessages = applyIndexedUpdate(
      () => create(cortexPb.AgentMessageSchema, {}),
      trajectorySlice.pendingAgentMessages,
      fieldUpdate.indices,
      fieldUpdate.pendingAgentMessages,
      0,
      0,
      fieldUpdate.totalLength,
      "pendingAgentMessages"
    );
  }
  if (update.costSummary !== undefined) {
    nextState.costSummary = update.costSummary;
  }
  if (update.accumulatedSectionsUpdate) {
    nextState.accumulatedSections = update.accumulatedSectionsUpdate.accumulatedSections;
  }
  trajectorySlice =
    trajectorySlice.trajectorySlice ??
    createEmptyTrajectorySlice({
      conversationId: update.conversationId,
      trajectoryId: update.trajectoryId,
    });
  if (
    trajectorySlice.trajectoryId !== update.trajectoryId ||
    trajectorySlice.conversationId !== update.conversationId
  )
    trajectorySlice = {
      ...trajectorySlice,
      trajectoryId: update.trajectoryId,
      conversationId: update.conversationId,
    };
  if (update.mainTrajectoryUpdate) {
    trajectorySlice = applyMainTrajectoryUpdate(trajectorySlice, update.mainTrajectoryUpdate);
  }
  nextState.trajectorySlice = trajectorySlice;
  return nextState;
}
export function addPerfMetricSum(metricName, delta = 1) {
  var metricSums = globalThis;
  if ("__jetboxPerf" in metricSums) {
    metricSums = metricSums.__jetboxPerf.customMetricSums;
    if (typeof metricSums === "object" && metricSums !== null) {
      metricSums[metricName] = (metricSums[metricName] ?? 0) + delta;
    }
  }
}
export function markPerfEvent(eventName) {
  var markFn = globalThis;
  if ("__jetboxPerf" in markFn) {
    markFn = markFn.__jetboxPerf.markEvent;
    if (typeof markFn === "function") {
      markFn(eventName, performance.now());
    }
  }
}
export function withPerfMetric(metricName, fn) {
  return (...args) => {
    var startTime = performance.now();
    try {
      return fn(...args);
    } finally {
      addPerfMetricSum(metricName);
      addPerfMetricSum(`${metricName}.ms`, performance.now() - startTime);
    }
  };
}
export function isNotFoundRpcError(error) {
  a: {
    if (typeof error === "object" && error !== null) {
      if ("code" in error && typeof error.code === "number") {
        var errorCode = error.code;
        break a;
      }
      if (
        "status" in error &&
        typeof error.status === "object" &&
        error.status !== null &&
        "getCode" in error.status &&
        typeof error.status.getCode === "function" &&
        ((errorCode = error.status.getCode()), typeof errorCode === "number")
      )
        break a;
    }
    errorCode = undefined;
  }
  return errorCode === 5
    ? true
    : errorCode === 2 &&
        typeof error === "object" &&
        error !== null &&
        "name" in error &&
        error.name === "ConnectError"
      ? String(("message" in error ? error.message : "") || "")
          .toLowerCase()
          .includes("not found")
      : false;
}
async function consumeAgentStateStream(
  openStream,
  conversationId,
  onStateChange,
  abortController,
  options
) {
  let {
      initialStepsSlice: initialStepsSlice,
      initialGeneratorMetadatasSlice: initialGeneratorMetadatasSlice,
      initialExecutorMetadatasSlice: initialExecutorMetadatasSlice,
      onWillUpdate: onWillUpdate,
      onSubscriberIdChanged: onSubscriberIdChanged,
      trajectoryVerbosity: trajectoryVerbosity,
      onDidUpdate: onDidUpdate,
      onError: onError,
      onAuthError: onAuthError,
      onNotFoundError: onNotFoundError,
      enableLatencyTelemetry: enableLatencyTelemetry,
      waitUntilReady: waitUntilReady,
    } = options ?? {},
    agentState = createInitialAgentState(conversationId),
    initialStepsPageBounds = initialStepsSlice,
    notFoundCount = 0;
  for (; !abortController.signal.aborted;) {
    if (waitUntilReady) {
      let isReady = await waitUntilReady();
      if (abortController.signal.aborted) break;
      if (isReady === false) break;
    }
    let subscriberId = generateUuid();
    onSubscriberIdChanged?.(subscriberId);
    try {
      let request = create(jetskiCortexPb.StreamAgentStateUpdatesRequestSchema, {
          conversationId: conversationId,
          subscriberId: subscriberId,
          initialStepsPageBounds: initialStepsPageBounds,
          initialGeneratorMetadatasPageBounds: initialGeneratorMetadatasSlice,
          initialExecutorMetadatasPageBounds: initialExecutorMetadatasSlice,
          trajectoryVerbosity:
            trajectoryVerbosity ?? jetskiCortexPb.ClientTrajectoryVerbosity.PROD_UI,
          enableLatencyTelemetry: enableLatencyTelemetry,
          disableRehydration: options?.disableRehydration,
        }),
        stream = openStream(request, {
          signal: abortController.signal,
        });
      for await (let response of stream) {
        notFoundCount = 0;
        if (response.update) {
          markPerfEvent("agent_state_update");
          onWillUpdate?.(response.update);
          agentState = applyAgentStateUpdate(agentState, response.update);
          initialStepsPageBounds = agentState.trajectorySlice?.stepsSlice ?? initialStepsSlice;
          onStateChange(agentState);
          onDidUpdate?.(agentState);
        }
      }
    } catch (error) {
      if (abortController.signal.aborted) break;
      let shouldRetry = true;
      if (isNotFoundRpcError(error)) {
        notFoundCount++;
        if (notFoundCount >= 5) {
          try {
            onNotFoundError?.(error, conversationId);
          } catch (error) {}
          onError?.(String(error));
          shouldRetry = false;
        }
      } else {
        if (
          typeof error === "object" &&
          error !== null &&
          "name" in error &&
          error.name === "ConnectError" &&
          "code" in error &&
          error.code === 16
        )
          try {
            await onAuthError?.(error);
          } catch (error) {
            undefined;
            console.warn("[consumeAgentStateStream] onAuthError handler failed");
          }
        console.error("[consumeAgentStateStream] streamAgentStateUpdates error:", error);
        onError?.(String(error));
      }
      if (!shouldRetry) break;
    }
    if (!abortController.signal.aborted) {
      await new Promise((resolve) => setTimeout(resolve, 1e3));
    }
    agentState = createInitialAgentState(conversationId);
  }
}
export function createAgentStateSession(openStream, sendPageUpdate, conversationId, options) {
  var emitter3 = new Emitter3(),
    currentState = createInitialAgentState(conversationId),
    subscriberId = "",
    abortController = new AbortController();
  consumeAgentStateStream(
    openStream,
    conversationId,
    (nextState) => {
      currentState = nextState;
      emitter3.fire(nextState);
    },
    abortController,
    {
      ...options,
      onSubscriberIdChanged: (newSubscriberId) => {
        subscriberId = newSubscriberId;
        options?.onSubscriberIdChanged?.(newSubscriberId);
      },
    }
  ).catch((error) => {
    if (!abortController.signal.aborted) {
      console.error("[createAgentStateSession] unexpected stream rejection:", String(error));
    }
  });
  return {
    getState: () => currentState,
    onDidChange: emitter3.event,
    dispose: () => {
      abortController.abort("disposed");
      emitter3.dispose();
    },
    requestPageUpdate: async (stepPageBounds) =>
      sendPageUpdate(
        create(jetskiCortexPb.AgentStatePageUpdateRequestSchema, {
          conversationId: conversationId,
          subscriberId: subscriberId,
          stepPageBounds: stepPageBounds,
        })
      ),
  };
}
export function resolveLanguageFromPath(filePath) {
  var lastIndex = filePath.lastIndexOf("/");
  filePath = (lastIndex >= 0 ? filePath.substring(lastIndex + 1) : filePath).toLowerCase();
  if (Object.hasOwn(FILENAME_TO_LANGUAGE, filePath)) return FILENAME_TO_LANGUAGE[filePath];
  lastIndex = filePath.lastIndexOf(".");
  if (lastIndex <= 0) return "";
  filePath = filePath.substring(lastIndex + 1);
  return Object.hasOwn(EXTENSION_TO_LANGUAGE, filePath)
    ? EXTENSION_TO_LANGUAGE[filePath]
    : filePath;
}
function _validateUri(uri, strict) {
  if (!uri.scheme && strict)
    throw Error(
      `[UriError]: Scheme is missing: {scheme: "", authority: "${uri.authority}", path: "${uri.path}", query: "${uri.query}", fragment: "${uri.fragment}"}`
    );
  if (uri.scheme && !_schemePattern.test(uri.scheme))
    throw Error("[UriError]: Scheme contains illegal characters.");
  if (uri.path)
    if (uri.authority) {
      if (!_singleSlashStart.test(uri.path))
        throw Error(
          '[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash ("/") character'
        );
    } else if (_doubleSlashStart.test(uri.path))
      throw Error(
        '[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters ("//")'
      );
}
export function parseUri(uriString) {
  return (uriString = _uriRegexp.exec(uriString))
    ? new Uri(
        uriString[2] || "",
        percentDecode(uriString[4] || ""),
        percentDecode(uriString[5] || ""),
        percentDecode(uriString[7] || ""),
        percentDecode(uriString[9] || ""),
        false
      )
    : new Uri("", "", "", "", "");
}
export function createFileUri(path) {
  var authority = "";
  if (isWindows2) {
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
  return new Uri("file", authority, path, "", "");
}
export function uriFrom2(components) {
  components = new Uri(
    components.scheme,
    components.authority,
    components.path,
    components.query,
    components.fragment
  );
  _validateUri(components, true);
  return components;
}
function encodeURIComponentFast(fragment, isPath, isAuthority) {
  var result = undefined,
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
        result += encodeURIComponent(fragment.substring(nativeEncodePos, pos));
        nativeEncodePos = -1;
      }
      if (result !== undefined) {
        result += fragment.charAt(pos);
      }
    } else {
      if (result === undefined) {
        result = fragment.substr(0, pos);
      }
      code = encodeTable[code];
      if (code !== undefined) {
        if (nativeEncodePos !== -1) {
          result += encodeURIComponent(fragment.substring(nativeEncodePos, pos));
          nativeEncodePos = -1;
        }
        result += code;
      } else {
        if (nativeEncodePos === -1) {
          nativeEncodePos = pos;
        }
      }
    }
  }
  if (nativeEncodePos !== -1) {
    result += encodeURIComponent(fragment.substring(nativeEncodePos));
  }
  return result !== undefined ? result : fragment;
}
function encodeURIComponentMinimal(uriComponent) {
  var result = undefined;
  for (let pos = 0; pos < uriComponent.length; pos++) {
    let code = uriComponent.charCodeAt(pos);
    if (code === 35 || code === 63) {
      if (result === undefined) {
        result = uriComponent.substr(0, pos);
      }
      result += encodeTable[code];
    } else {
      if (result !== undefined) {
        result += uriComponent[pos];
      }
    }
  }
  return result !== undefined ? result : uriComponent;
}
function uriToFsPath(uri) {
  uri =
    uri.authority && uri.path.length > 1 && uri.scheme === "file"
      ? `//${uri.authority}${uri.path}`
      : uri.path.charCodeAt(0) === 47 &&
          ((uri.path.charCodeAt(1) >= 65 && uri.path.charCodeAt(1) <= 90) ||
            (uri.path.charCodeAt(1) >= 97 && uri.path.charCodeAt(1) <= 122)) &&
          uri.path.charCodeAt(2) === 58
        ? uri.path[1].toLowerCase() + uri.path.substr(2)
        : uri.path;
  if (isWindows2) {
    uri = uri.replace(/\//g, "\\");
  }
  return uri;
}
function _asFormatted(uri, skipEncoding) {
  var encoder = skipEncoding ? encodeURIComponentMinimal : encodeURIComponentFast,
    result = "",
    { scheme: scheme, authority: authority, path: path, query: query, fragment: fragment } = uri;
  if (scheme) {
    result = result + scheme + ":";
  }
  if (authority || scheme === "file") result += "//";
  if (authority) {
    uri = authority.indexOf("@");
    if (uri !== -1) {
      let userinfo = authority.substr(0, uri);
      authority = authority.substr(uri + 1);
      uri = userinfo.lastIndexOf(":");
      if (uri === -1) {
        result += encoder(userinfo, false, false);
      } else {
        result += encoder(userinfo.substr(0, uri), false, false);
        result = result + ":" + encoder(userinfo.substr(uri + 1), false, true);
      }
      result += "@";
    }
    authority = authority.toLowerCase();
    uri = authority.lastIndexOf(":");
    if (uri === -1) {
      result += encoder(authority, false, true);
    } else {
      result += encoder(authority.substr(0, uri), false, true);
      result += authority.substr(uri);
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
    result += encoder(path, true, false);
  }
  if (query) {
    result = result + "?" + encoder(query, false, false);
  }
  if (fragment) {
    result =
      result + "#" + (skipEncoding ? fragment : encodeURIComponentFast(fragment, false, false));
  }
  return result;
}
function decodeURIComponentGraceful(str) {
  try {
    return decodeURIComponent(str);
  } catch {
    return str.length > 3 ? str.substr(0, 3) + decodeURIComponentGraceful(str.substr(3)) : str;
  }
}
function percentDecode(str) {
  return str.match(_rEncodedAsHex)
    ? str.replace(_rEncodedAsHex, (match) => decodeURIComponentGraceful(match))
    : str;
}
function validatePathString(value, argName) {
  if (typeof value !== "string") throw new ErrorInvalidArgType(argName, "string", value);
}
function normalizePosixString(path, allowAboveRoot) {
  var result = "",
    lastSegmentLength = 0,
    lastSlash = -1,
    dots = 0,
    charCode = 0;
  for (let k = 0; k <= path.length; ++k) {
    if (k < path.length) charCode = path.charCodeAt(k);
    else if (charCode === 47) break;
    else charCode = 47;
    if (charCode === 47) {
      if (lastSlash !== k - 1 && dots !== 1)
        if (dots === 2) {
          if (
            result.length < 2 ||
            lastSegmentLength !== 2 ||
            result.charCodeAt(result.length - 1) !== 46 ||
            result.charCodeAt(result.length - 2) !== 46
          )
            if (result.length > 2) {
              lastSegmentLength = result.lastIndexOf("/");
              if (lastSegmentLength === -1) {
                result = "";
                lastSegmentLength = 0;
              } else {
                result = result.slice(0, lastSegmentLength);
                lastSegmentLength = result.length - 1 - result.lastIndexOf("/");
              }
              lastSlash = k;
              dots = 0;
              continue;
            } else if (result.length !== 0) {
              result = "";
              lastSegmentLength = 0;
              lastSlash = k;
              dots = 0;
              continue;
            }
          if (allowAboveRoot) {
            result += result.length > 0 ? "/.." : "..";
            lastSegmentLength = 2;
          }
        } else {
          result =
            result.length > 0
              ? result + `/${path.slice(lastSlash + 1, k)}`
              : path.slice(lastSlash + 1, k);
          lastSegmentLength = k - lastSlash - 1;
        }
      lastSlash = k;
      dots = 0;
    } else if (charCode === 46 && dots !== -1) ++dots;
    else dots = -1;
  }
  return result;
}
export function tryParseUri(uri) {
  try {
    return parseUri(uri);
  } catch {}
}
export function getUriBasename(uriString, parsedUri) {
  return (parsedUri = parsedUri === undefined ? tryParseUri(uriString) : parsedUri)
    ? UriUtils.basename(parsedUri)
    : (uriString
        .split("#", 1)[0]
        .split("?", 1)[0]
        .replace(/[/\\]+$/, "")
        .split(/[/\\]/)
        .pop() ?? "");
}
export function remoteUriToFileUri(uri) {
  return uri.scheme !== "vscode-remote"
    ? uri
    : uri.with({
        scheme: "file",
        authority: "",
        query: null,
        fragment: null,
      });
}
export function normalizeUri2(uri, options) {
  uri = typeof uri === "string" ? parseUri(uri) : uriFrom2(uri);
  return options?.asObject ? uri : uri.toString();
}
export function tryNormalizeUri(uri) {
  try {
    return normalizeUri2(uri);
  } catch {}
}
function stringifyUriInput(uriInput) {
  return typeof uriInput === "string" ? uriInput : JSON.stringify(uriInput);
}
export function areUrisEqual(uriA, uriB) {
  var normalizedA = tryNormalizeUri(uriA),
    normalizedB = tryNormalizeUri(uriB);
  return normalizedA === undefined || normalizedB === undefined
    ? stringifyUriInput(uriA) === stringifyUriInput(uriB)
    : normalizedA === normalizedB;
}
export function normalizeUriKey(uri) {
  uri = tryNormalizeUri(uri) ?? stringifyUriInput(uri);
  var isRoot = uri === "/" || uri.endsWith(":///");
  return uri.endsWith("/") && !isRoot ? uri.slice(0, -1) : uri;
}
export function toFileUri(uri) {
  var fileUri = (typeof uri === "string" ? parseUri(uri) : uri).with({
    scheme: "file",
    authority: null,
  });
  return typeof uri === "string" ? fileUri.toString() : fileUri;
}
export function pathToFileUriString(filePath) {
  return createFileUri(
    filePath.startsWith("/") ? filePath : filePath.replace(/\\/g, "/")
  ).toString();
}
export function tryToFileUri(uri) {
  try {
    return toFileUri(uri);
  } catch {}
}
export function matchUriAuthority(uri, scheme) {
  scheme = scheme
    ? normalizeUri2(scheme, {
        asObject: true,
      })
    : undefined;
  uri = normalizeUri2(uri, {
    asObject: true,
  });
  var authority = scheme?.authority;
  scheme = scheme?.scheme;
  return uri
    .with({
      scheme: "file",
    })
    .with({
      authority: authority || null,
      scheme: scheme,
    });
}
export function stripUriFragment(uri) {
  return uri.includes("://")
    ? parseUri(uri)
        .with({
          fragment: null,
        })
        .toString()
    : uri.split("#")[0];
}
export function getGenericStepRenderInfo(step) {
  if (step?.step?.case === "generic") return step.step.value.result?.stepRenderInfo;
}
export function extractTitlePartFileUris(stepRenderInfo) {
  var fileUris = [],
    set = new Set();
  for (let titlePart of stepRenderInfo?.titleParts ?? []) {
    let uri;
    if (titlePart.part.case === "file") {
      uri = titlePart.part.value.uri;
    } else {
      if (titlePart.part.case === "fileDiff") {
        uri = titlePart.part.value.uri;
      }
    }
    if (uri && !set.has(uri)) {
      set.add(uri);
      fileUris.push(uri);
    }
  }
  return fileUris;
}
export function hasFileDiffTitlePart(stepRenderInfo) {
  return (
    stepRenderInfo?.titleParts?.some((titlePart) => titlePart.part.case === "fileDiff") ?? false
  );
}
export function isBlankOrGenericCommand(command) {
  return !command || GENERIC_COMMAND_REGEX.test(command.trim());
}
export function getUriBasenameOrRaw(rawUri) {
  if (!rawUri) return "";
  var parsedUri = tryParseUri(rawUri);
  return parsedUri ? UriUtils.basename(parsedUri) : rawUri;
}
export function formatStepRenderTitle(stepRenderInfo) {
  if (!stepRenderInfo) return "";
  if (stepRenderInfo) {
    var parts = [];
    var set = new Set();
    for (let titlePart of stepRenderInfo.titleParts ?? [])
      switch (titlePart.part.case) {
        case "text":
          if (titlePart.part.value) parts.push(titlePart.part.value);
          break;
        case "file":
        case "fileDiff":
          let uri = titlePart.part.value.uri;
          if (uri && !set.has(uri)) {
            set.add(uri);
            parts.push(getUriBasenameOrRaw(uri));
          }
          break;
        case "agent":
          if (titlePart.part.value.title) parts.push(titlePart.part.value.title);
      }
    parts = parts.length > 0 ? parts.join(" ") : (stepRenderInfo.title ?? "");
  } else parts = "";
  return (stepRenderInfo = stepRenderInfo.titlePrefix ?? "") && parts
    ? `${stepRenderInfo} ${parts}`
    : parts || stepRenderInfo;
}
export function getStepFocusTitle(step) {
  if (step.metadata?.toolCall?.name === "update_focus")
    return getGenericStepRenderInfo(step)?.title?.trim() || undefined;
}
export function lowercaseSentenceStart(text) {
  return !text || /^[A-Z]{2}/.test(text) ? text : text.charAt(0).toLowerCase() + text.slice(1);
}
export function selector4(agentState) {
  return agentState?.conversationId;
}
export function selector9(agentState) {
  return agentState?.status;
}
export function isAgentStateRunning(agentState) {
  return agentState?.status === cortexPb.CascadeRunStatus.RUNNING;
}
export function selectIsOpenElsewhere(agentState) {
  return agentState?.openElsewhere === true;
}
export function selectTerminationReason(agentState) {
  return agentState?.executorMetadata?.terminationReason;
}
export function selector5(agentState) {
  return agentState?.trajectorySlice?.totalStepsLength;
}
export function selector2(agentState) {
  return agentState?.trajectorySlice?.trajectoryId;
}
export function selector6(state) {
  return state?.trajectorySlice?.metadata?.agentScript;
}
export function selectTrajectoryProjectId(agentState) {
  return agentState?.trajectorySlice?.metadata?.projectId || undefined;
}
export function selectLastStepError(agentState) {
  return agentState?.trajectorySlice?.lastStepError;
}
export function getScheduledTimerDeadlineMs(backgroundTask) {
  backgroundTask = backgroundTask?.step?.step;
  if (backgroundTask?.case === "generic")
    return (
      (backgroundTask =
        (backgroundTask = backgroundTask.value.result?.payload) &&
        anyUnpack(backgroundTask, cortexToolsPb.ScheduleSchema)?.fireTime) &&
      timestampMs(backgroundTask)
    );
}
function getBackgroundTaskId(taskSnapshot) {
  var stepIndex = taskSnapshot?.stepIndex;
  if (stepIndex !== undefined) return taskSnapshot?.taskId || `step__${stepIndex}`;
}
function parseTaskStepIndex(id) {
  if (id && (id = TASK_STEP_INDEX_REGEX.exec(id))) {
    id = id[1] ?? id[2];
    return id !== undefined ? Number(id) : undefined;
  }
}
export function findBackgroundTaskById(agentState, taskId) {
  if (taskId)
    return agentState?.backgroundTasks?.find(
      (backgroundTask) => getBackgroundTaskId(backgroundTask.taskSnapshot) === taskId
    );
}
export function getCascadeBusyStatus(agentState, hasRunningSubagents) {
  if (agentState) {
    if (agentState.status === cortexPb.CascadeRunStatus.RUNNING) return "RUNNING";
    if (hasRunningSubagents) return "SUBAGENTS_RUNNING";
    if ((agentState?.backgroundTasks?.length ?? 0) > 0) return "BACKGROUND_TASKS_RUNNING";
  }
}
function getTrajectoryFileDiffs(agentState) {
  var fileDiffsSection = agentState?.accumulatedSections?.find(
    (accumulatedSection) => accumulatedSection.key === "file_diffs"
  );
  return fileDiffsSection
    ? fileDiffsSection.items
        .map((item) => {
          item = item.renderInfo?.content;
          return item?.case === "fileDiff" ? item.value : undefined;
        })
        .filter(isNonNullish)
    : agentState?.trajectoryFileDiffs;
}
function isLazyTrajectoryDiff(fileDiff) {
  return (
    fileDiff.firstTouchedStepIndex !== undefined &&
    fileDiff.lastTouchedStepIndex !== undefined &&
    fileDiff.originalContent === "" &&
    fileDiff.modifiedContent === ""
  );
}
function getDiffFetchVersion(agentState) {
  agentState = getTrajectoryFileDiffs(agentState)?.filter(
    (item) => !item.isArtifactFile && !item.isKnowledgeFile
  );
  if (agentState?.some(isLazyTrajectoryDiff)) {
    var maxStepIndex = 0;
    for (let fileDiff of agentState) {
      let lastTouchedStepIndex = fileDiff.lastTouchedStepIndex ?? 0;
      if (lastTouchedStepIndex > maxStepIndex) {
        maxStepIndex = lastTouchedStepIndex;
      }
    }
    return `${agentState.length}:${maxStepIndex}`;
  }
}
export function getStepDisplayTitle(step) {
  if (step.taskDetails?.title) return step.taskDetails.title;
  if (step.metadata?.toolSummary) return step.metadata.toolSummary;
  var renderTitle = formatStepRenderTitle(getGenericStepRenderInfo(step));
  return renderTitle ? renderTitle : (step.metadata?.toolCall?.name ?? "");
}
export function selectCostSummary(agentState) {
  return agentState?.costSummary;
}
function output({ context: context, event: event }) {
  return "output" in event && event.output !== undefined
    ? event.output
    : {
        status: "success",
        tokenInfo: context.tokenInfo,
        scopes: context.grantedScopes,
        project: context.project,
        location: context.location,
      };
}
export function createDeferred() {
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
export function makeDiffBoxKey(groupKey, fileUri) {
  return `${groupKey}:${fileUri}`;
}
export function getDiffGroupLabel(groupKey, diffViewModes) {
  if (groupKey) {
    if (diffViewModes && diffViewModes.length > 0)
      for (let viewMode of diffViewModes)
        for (let group of viewMode.groups)
          if (
            (group.type === "preset" && group.key === groupKey) ||
            (group.type === "commit" && group.commitId === groupKey) ||
            viewMode.id === groupKey
          )
            return group.type === "commit" && group.label ? group.label : viewMode.label;
    switch (groupKey) {
      case "workingDirectory":
      case "battleManifest":
        return "Changes";
      case "agentEdits":
        return "Agent Edits";
      case "staged":
        return "Staged Changes";
      case "branch":
        return "Branch Changes";
      default:
        return groupKey.length >= 7 ? `Commit ${groupKey.slice(0, 7)}` : groupKey;
    }
  }
}
function validateString(value, name) {
  if (typeof value !== "string") throw new PathErrorInvalidArgType(name, "string", value);
}
function isPathSeparator(charCode) {
  return charCode === 47 || charCode === 92;
}
function isPosixPathSeparator(charCode) {
  return charCode === 47;
}
function isWindowsDeviceRoot(charCode) {
  return (charCode >= 65 && charCode <= 90) || (charCode >= 97 && charCode <= 122);
}
function normalizeString(path, allowAboveRoot, separator, isSeparator) {
  var result = "",
    lastSegmentLength = 0,
    lastSlash = -1,
    dots = 0,
    charCode = 0;
  for (let m = 0; m <= path.length; ++m) {
    if (m < path.length) charCode = path.charCodeAt(m);
    else if (isSeparator(charCode)) break;
    else charCode = 47;
    if (isSeparator(charCode)) {
      if (lastSlash !== m - 1 && dots !== 1)
        if (dots === 2) {
          if (
            result.length < 2 ||
            lastSegmentLength !== 2 ||
            result.charCodeAt(result.length - 1) !== 46 ||
            result.charCodeAt(result.length - 2) !== 46
          )
            if (result.length > 2) {
              lastSegmentLength = result.lastIndexOf(separator);
              if (lastSegmentLength === -1) {
                result = "";
                lastSegmentLength = 0;
              } else {
                result = result.slice(0, lastSegmentLength);
                lastSegmentLength = result.length - 1 - result.lastIndexOf(separator);
              }
              lastSlash = m;
              dots = 0;
              continue;
            } else if (result.length !== 0) {
              result = "";
              lastSegmentLength = 0;
              lastSlash = m;
              dots = 0;
              continue;
            }
          if (allowAboveRoot) {
            result += result.length > 0 ? `${separator}..` : "..";
            lastSegmentLength = 2;
          }
        } else {
          result =
            result.length > 0
              ? result + `${separator}${path.slice(lastSlash + 1, m)}`
              : path.slice(lastSlash + 1, m);
          lastSegmentLength = m - lastSlash - 1;
        }
      lastSlash = m;
      dots = 0;
    } else if (charCode === 46 && dots !== -1) ++dots;
    else dots = -1;
  }
  return result;
}
function _format(sep, pathObject) {
  if (pathObject === null || typeof pathObject !== "object")
    throw new PathErrorInvalidArgType("pathObject", "Object", pathObject);
  var dir = pathObject.dir || pathObject.root,
    base;
  if (!(base = pathObject.base)) {
    base = pathObject.ext;
    base = `${pathObject.name || ""}${base ? `${base[0] === "." ? "" : "."}${base}` : ""}`;
  }
  return dir ? (dir === pathObject.root ? `${dir}${base}` : `${dir}${sep}${base}`) : base;
}
export function startsWithIgnoreCase(str, prefix) {
  var length = prefix.length;
  return length <= str.length && compareSubstringIgnoreCase(str, prefix, 0, length) === 0;
}
function compareSubstring(
  strA,
  strB,
  aFrom = 0,
  length = strA.length,
  bFrom = 0,
  bTo = strB.length
) {
  for (; aFrom < length && bFrom < bTo; aFrom++, bFrom++) {
    let codeA = strA.charCodeAt(aFrom),
      codeB = strB.charCodeAt(bFrom);
    if (codeA < codeB) return -1;
    if (codeA > codeB) return 1;
  }
  strA = length - aFrom;
  bFrom = bTo - bFrom;
  return strA < bFrom ? -1 : strA > bFrom ? 1 : 0;
}
export function compareSubstringIgnoreCase(
  strA,
  strB,
  aFrom = 0,
  length = strA.length,
  bFrom = 0,
  bTo = strB.length
) {
  for (; aFrom < length && bFrom < bTo; aFrom++, bFrom++) {
    var codeA = strA.charCodeAt(aFrom);
    let codeB = strB.charCodeAt(bFrom);
    if (codeA === codeB) continue;
    if (codeA >= 128 || codeB >= 128)
      return compareSubstring(strA.toLowerCase(), strB.toLowerCase(), aFrom, length, bFrom, bTo);
    if (codeA >= 97 && codeA <= 122) {
      codeA -= 32;
    }
    if (codeB >= 97 && codeB <= 122) {
      codeB -= 32;
    }
    codeA -= codeB;
    if (codeA !== 0) return codeA;
  }
  strA = length - aFrom;
  bFrom = bTo - bFrom;
  return strA < bFrom ? -1 : strA > bFrom ? 1 : 0;
}
function isExtPathSeparator(charCode) {
  return charCode === 47 || charCode === 92;
}
export function getRoot(path) {
  var sep = posix2.sep;
  if (!path) return "";
  var length = path.length,
    pos = path.charCodeAt(0);
  if (isExtPathSeparator(pos)) {
    if (isExtPathSeparator(path.charCodeAt(1)) && !isExtPathSeparator(path.charCodeAt(2))) {
      let start = (pos = 3);
      for (; pos < length && !isExtPathSeparator(path.charCodeAt(pos)); pos++);
      if (start !== pos && !isExtPathSeparator(path.charCodeAt(pos + 1)))
        for (pos += 1; pos < length; pos++)
          if (isExtPathSeparator(path.charCodeAt(pos)))
            return path.slice(0, pos + 1).replace(/[\\/]/g, sep);
    }
    return sep;
  }
  if (((pos >= 65 && pos <= 90) || (pos >= 97 && pos <= 122)) && path.charCodeAt(1) === 58)
    return isExtPathSeparator(path.charCodeAt(2)) ? path.slice(0, 2) + sep : path.slice(0, 2);
  sep = path.indexOf("://");
  if (sep !== -1)
    for (sep += 3; sep < length; sep++)
      if (isExtPathSeparator(path.charCodeAt(sep))) return path.slice(0, sep + 1);
  return "";
}
export function isEqualOrParent(path, parent, ignoreCase, separator = pathSep) {
  if (path === parent) return true;
  if (!path || !parent || parent.length > path.length) return false;
  if (ignoreCase) {
    if (!startsWithIgnoreCase(path, parent)) return false;
    if (parent.length === path.length) return true;
    ignoreCase = parent.length;
    if (parent.charAt(parent.length - 1) === separator) {
      ignoreCase--;
    }
    return path.charAt(ignoreCase) === separator;
  }
  if (parent.charAt(parent.length - 1) !== separator) {
    parent += separator;
  }
  return path.indexOf(parent) === 0;
}
export function lookupOwnProperty(obj, key) {
  return obj && Object.hasOwn(obj, key) ? obj[key] : undefined;
}
export function resolveFileIconId(uri, iconTheme, isDirectory) {
  if (iconTheme) {
    uri = getUriBasename(uri).toLowerCase();
    if (isDirectory === true)
      return (uri = lookupOwnProperty(iconTheme.folderNames, uri)) ? uri : iconTheme.folder;
    var iconId =
      lookupOwnProperty(iconTheme.fileNames, uri) ??
      lookupOwnProperty(fallbackFileIconTheme.fileNames, uri);
    if (iconId) return iconId;
    if (isDirectory === null && (isDirectory = lookupOwnProperty(iconTheme.folderNames, uri)))
      return isDirectory;
    a: {
      isDirectory = iconTheme.fileExtensions;
      if (uri)
        for (iconId = uri.indexOf("."); iconId !== -1; iconId = uri.indexOf(".", iconId + 1)) {
          var fallbackExtensions = fallbackFileIconTheme.fileExtensions,
            ext = uri.substring(iconId + 1);
          if (
            (fallbackExtensions =
              lookupOwnProperty(isDirectory, ext) ?? lookupOwnProperty(fallbackExtensions, ext))
          ) {
            isDirectory = fallbackExtensions;
            break a;
          }
        }
      isDirectory = undefined;
    }
    if (isDirectory) return isDirectory;
    isDirectory = iconTheme.languageIds;
    fallbackExtensions = uri.lastIndexOf(".");
    if (fallbackExtensions > 0 && fallbackExtensions < uri.length - 1) {
      iconId = fallbackFileIconTheme.languageIds;
      uri = uri.substring(fallbackExtensions + 1);
      uri = lookupOwnProperty(isDirectory, uri) ?? lookupOwnProperty(iconId, uri);
    } else {
      uri = undefined;
    }
    return uri ? uri : iconTheme.file;
  }
}
export function __initModule() {
  cortexPb.WorkflowSpecSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 0);
  cortexPb.FlowSpecSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 1);
  cortexPb.MarketplaceInstallSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    2
  );
  cortexPb.CortexPlanSummaryComponentSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    3
  );
  cortexPb.CodingStepStateSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    4
  );
  cortexPb.CortexPlanStateSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    5
  );
  cortexPb.CortexStepOutlineSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    6
  );
  cortexPb.CortexStepStateSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    7
  );
  cortexPb.CortexResearchStateSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    8
  );
  cortexPb.ResearchDebugInfoSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    9
  );
  cortexPb.CortexWorkflowStateSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    10
  );
  cortexPb.CortexRunStateSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    11
  );
  cortexPb.PlanInputSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 12);
  cortexPb.ActionSpecSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 13);
  cortexPb.ActionSpecCreateFileSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    14
  );
  cortexPb.ActionSpecDeleteFileSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    15
  );
  cortexPb.ActionSpecSedSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 16);
  cortexPb.LineRangeTargetSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    17
  );
  cortexPb.CommandContentTargetSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    18
  );
  cortexPb.ReplacementChunkSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    19
  );
  cortexPb.ActionSpecCommandSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    20
  );
  cortexPb.ActionStateSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 21);
  cortexPb.ActionResultSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 22);
  cortexPb.ActionDebugInfoSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    23
  );
  cortexPb.ActionDebugInfo_DebugInfoEntrySchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    23,
    0
  );
  cortexPb.ActionResultEditSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    24
  );
  cortexPb.RetrievalStatusSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    25
  );
  cortexPb.PlanStateSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 26);
  cortexPb.PlanDebugInfoSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 27);
  cortexPb.CortexPlanConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    28
  );
  cortexPb.CortexConfigSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 29);
  cortexPb.PlanConfigSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 30);
  cortexPb.CortexPlanSummarySchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    31
  );
  cortexPb.WorkspaceInitializationDataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    32
  );
  cortexPb.WorkspaceInitializationDataGitSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    33
  );
  cortexPb.WorkspaceInitializationDataPiperSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    34
  );
  cortexPb.WorkspaceInitializationDataGitOnBorgSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    35
  );
  cortexPb.FileDiffSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 36);
  cortexPb.FileDiffAddSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 37);
  cortexPb.FileDiffRemoveSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    38
  );
  cortexPb.FileDiffModifySchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    39
  );
  cortexPb.StateInitializationDataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    40
  );
  cortexPb.AritfactInitializationDataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    41
  );
  cortexPb.CortexWorkspaceMetadataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    42
  );
  cortexPb.AgentScriptCommandSpecSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    43
  );
  cortexPb.AgentScriptPythonSpecSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    44
  );
  cortexPb.AgentScriptConfigPathSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    45
  );
  cortexPb.AgentCustomizationSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    46
  );
  cortexPb.PluginCustomizationSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    47
  );
  cortexPb.PluginThemeSeedsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    48
  );
  cortexPb.PluginThemeItemSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    49
  );
  cortexPb.PluginAuthorSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 50);
  cortexPb.PluginItemSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 51);
  cortexPb.AgentScriptItemSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    52
  );
  cortexPb.ExecutableScriptSpecSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    53
  );
  cortexPb.ToolSourceMetadataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    54
  );
  cortexPb.SidecarUserConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    55
  );
  cortexPb.SidecarArgumentDefinitionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    56
  );
  cortexPb.SidecarArgumentDefinition_StringArgumentSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    56,
    0
  );
  cortexPb.SidecarArgumentDefinition_WorkspaceArgumentSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    56,
    1
  );
  cortexPb.SidecarAgentPermissionsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    57
  );
  cortexPb.SidecarConfigSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 58);
  cortexPb.SidecarSandboxConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    59
  );
  cortexPb.SidecarUIViewSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 60);
  cortexPb.SidecarUIConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    61
  );
  cortexPb.SidecarStatusInfoSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    62
  );
  cortexPb.SidecarCommandSourceSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    63
  );
  cortexPb.SourceMetadataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    64
  );
  cortexPb.SourceMetadata_ContentKind = {
    UNSPECIFIED: 0,
    CONVERSATION: 1,
    NOTICE: 2,
  };
  cortexPb.SourceMetadata_ContentKind[cortexPb.SourceMetadata_ContentKind.UNSPECIFIED] =
    "UNSPECIFIED";
  cortexPb.SourceMetadata_ContentKind[cortexPb.SourceMetadata_ContentKind.CONVERSATION] =
    "CONVERSATION";
  cortexPb.SourceMetadata_ContentKind[cortexPb.SourceMetadata_ContentKind.NOTICE] = "NOTICE";
  cortexPb.SourceMetadata_ContentKindSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    64,
    0
  );
  cortexPb.SendMessageEventSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    65
  );
  cortexPb.NewConversationEventSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    66
  );
  cortexPb.ConversationMetadataEventSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    67
  );
  cortexPb.SidecarEventPayloadSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    68
  );
  cortexPb.SidecarEventSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 69);
  cortexPb.CortexTrajectoryMetadataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    70
  );
  cortexPb.StringReplacementSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    71
  );
  cortexPb.BattleModeMetadataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    72
  );
  cortexPb.CloneStrategySchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 73);
  cortexPb.BattleModeInfoSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    74
  );
  cortexPb.CortexTrajectoryReferenceSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    75
  );
  cortexPb.ImplicitTrajectoryDescriptionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    76
  );
  cortexPb.InjectedResponseMetadataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    77
  );
  cortexPb.CortexStepGeneratorMetadataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    78
  );
  cortexPb.MessagePromptMetadataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    79
  );
  cortexPb.SectionJudgeCriteriaSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    80
  );
  cortexPb.PromptSectionMetadataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    81
  );
  cortexPb.PromptSectionMetadata_PromptSectionSourceType = {
    UNSPECIFIED: 0,
    RAW: 1,
    TEMPLATE: 2,
    INLINE_TEMPLATE: 3,
    TEMPLATE_OVERRIDE: 4,
  };
  cortexPb.PromptSectionMetadata_PromptSectionSourceType[
    cortexPb.PromptSectionMetadata_PromptSectionSourceType.UNSPECIFIED
  ] = "UNSPECIFIED";
  cortexPb.PromptSectionMetadata_PromptSectionSourceType[
    cortexPb.PromptSectionMetadata_PromptSectionSourceType.RAW
  ] = "RAW";
  cortexPb.PromptSectionMetadata_PromptSectionSourceType[
    cortexPb.PromptSectionMetadata_PromptSectionSourceType.TEMPLATE
  ] = "TEMPLATE";
  cortexPb.PromptSectionMetadata_PromptSectionSourceType[
    cortexPb.PromptSectionMetadata_PromptSectionSourceType.INLINE_TEMPLATE
  ] = "INLINE_TEMPLATE";
  cortexPb.PromptSectionMetadata_PromptSectionSourceType[
    cortexPb.PromptSectionMetadata_PromptSectionSourceType.TEMPLATE_OVERRIDE
  ] = "TEMPLATE_OVERRIDE";
  cortexPb.PromptSectionMetadata_PromptSectionSourceTypeSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    81,
    0
  );
  cortexPb.PromptSectionSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 82);
  cortexPb.RetryInfoSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 83);
  cortexPb.ChatModelMetadataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    84
  );
  cortexPb.ContextWindowMetadataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    85
  );
  cortexPb.CacheBreakpointMetadataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    86
  );
  cortexPb.ChatStartMetadataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    87
  );
  cortexPb.CacheRequestOptionsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    88
  );
  cortexPb.SnapshotMetadataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    89
  );
  cortexPb.StatusTransitionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    90
  );
  cortexPb.CortexStepInternalMetadataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    91
  );
  cortexPb.DataAccessMetadataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    92
  );
  cortexPb.CortexStepMetadataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    93
  );
  cortexPb.FileAccessPermissionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    94
  );
  cortexPb.TrajectoryPermissionsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    95
  );
  cortexPb.SourceTrajectoryStepInfoSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    96
  );
  cortexPb.StructuredErrorPartSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    97
  );
  cortexPb.CortexErrorDetailsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    98
  );
  cortexPb.UserStepSnapshotSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    99
  );
  cortexPb.UserStepAnnotationsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    100
  );
  cortexPb.TrajectoryScopeSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    101
  );
  cortexPb.CascadeExecutorConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    102
  );
  cortexPb.CommandAssessorConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    103
  );
  cortexPb.ForcedBrainUpdateConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    104
  );
  cortexPb.DynamicBrainUpdateConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    105
  );
  cortexPb.BrainUpdateStrategySchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    106
  );
  cortexPb.LogArtifactsConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    107
  );
  cortexPb.MessageConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    108
  );
  cortexPb.AgentApiConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    109
  );
  cortexPb.BattleModeConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    110
  );
  cortexPb.CascadeConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    111
  );
  cortexPb.MediaCompressionConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    112
  );
  cortexPb.TrajectoryConversionConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    113
  );
  cortexPb.CascadeConversationalPlannerConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    114
  );
  cortexPb.SectionOverrideConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    115
  );
  cortexPb.MqueryToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    116
  );
  cortexPb.NotifyUserConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    117
  );
  cortexPb.GrepToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    118
  );
  cortexPb.CitationConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    119
  );
  cortexPb.FindToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    120
  );
  cortexPb.CodeSearchToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    121
  );
  cortexPb.GenerateImageToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    122
  );
  cortexPb.InternalSearchToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    123
  );
  cortexPb.ClusterQueryToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    124
  );
  cortexPb.InspectClusterToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    125
  );
  cortexPb.AutoCommandConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    126
  );
  cortexPb.ListDirToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    127
  );
  cortexPb.RunCommandToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    128
  );
  cortexPb.RunCommandToolConfig_SandboxProxySchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    128,
    0
  );
  cortexPb.RunCommandToolConfig_SandboxProxy_HttpSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    128,
    0,
    0
  );
  cortexPb.RunCommandToolConfig_SearchFallbackMode = {
    SEARCH_FALLBACK_UNSPECIFIED: 0,
    SEARCH_FALLBACK_CODE_SEARCH: 1,
    SEARCH_FALLBACK_NONE: 2,
    SEARCH_FALLBACK_FIND_AND_GREP: 3,
  };
  cortexPb.RunCommandToolConfig_SearchFallbackMode[
    cortexPb.RunCommandToolConfig_SearchFallbackMode.SEARCH_FALLBACK_UNSPECIFIED
  ] = "SEARCH_FALLBACK_UNSPECIFIED";
  cortexPb.RunCommandToolConfig_SearchFallbackMode[
    cortexPb.RunCommandToolConfig_SearchFallbackMode.SEARCH_FALLBACK_CODE_SEARCH
  ] = "SEARCH_FALLBACK_CODE_SEARCH";
  cortexPb.RunCommandToolConfig_SearchFallbackMode[
    cortexPb.RunCommandToolConfig_SearchFallbackMode.SEARCH_FALLBACK_NONE
  ] = "SEARCH_FALLBACK_NONE";
  cortexPb.RunCommandToolConfig_SearchFallbackMode[
    cortexPb.RunCommandToolConfig_SearchFallbackMode.SEARCH_FALLBACK_FIND_AND_GREP
  ] = "SEARCH_FALLBACK_FIND_AND_GREP";
  cortexPb.RunCommandToolConfig_SearchFallbackModeSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    128,
    0
  );
  cortexPb.KnowledgeBaseSearchToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    129
  );
  cortexPb.FastApplyFallbackConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    130
  );
  cortexPb.ReplaceContentToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    131
  );
  cortexPb.CodeToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    132
  );
  cortexPb.IntentToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    133
  );
  cortexPb.ViewFileToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    134
  );
  cortexPb.WriteToFileToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    135
  );
  cortexPb.SuggestedResponseConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    136
  );
  cortexPb.SearchWebToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    137
  );
  cortexPb.ReadUrlContentToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    138
  );
  cortexPb.MemoryToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    139
  );
  cortexPb.McpToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    140
  );
  cortexPb.ModelCatalogKeySchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    141
  );
  cortexPb.ModelTierConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    142
  );
  cortexPb.SubagentModelOptionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    143
  );
  cortexPb.SubagentModelOption_NamedModelSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    143,
    0
  );
  cortexPb.SubagentModelOptionsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    144
  );
  cortexPb.InvokeSubagentToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    145
  );
  cortexPb.AutoFixLintsConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    146
  );
  cortexPb.CaptureBrowserScreenshotToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    147
  );
  cortexPb.DOMExtractionConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    148
  );
  cortexPb.BrowserSubagentContextConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    149
  );
  cortexPb.BrowserSubagentContextConfig_ContextType = {
    UNSPECIFIED: 0,
    WITH_MARKDOWN_TRAJECTORY_SUMMARY: 1,
    TASK_ONLY: 2,
  };
  cortexPb.BrowserSubagentContextConfig_ContextType[
    cortexPb.BrowserSubagentContextConfig_ContextType.UNSPECIFIED
  ] = "UNSPECIFIED";
  cortexPb.BrowserSubagentContextConfig_ContextType[
    cortexPb.BrowserSubagentContextConfig_ContextType.WITH_MARKDOWN_TRAJECTORY_SUMMARY
  ] = "WITH_MARKDOWN_TRAJECTORY_SUMMARY";
  cortexPb.BrowserSubagentContextConfig_ContextType[
    cortexPb.BrowserSubagentContextConfig_ContextType.TASK_ONLY
  ] = "TASK_ONLY";
  cortexPb.BrowserSubagentContextConfig_ContextTypeSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    149,
    0
  );
  cortexPb.BrowserSubagentToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    150
  );
  cortexPb.SubagentReminderModeSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    151
  );
  cortexPb.BrowserVerifyScreenshotsModeSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    152
  );
  cortexPb.BrowserVerifyCompletenessModeSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    153
  );
  cortexPb.BrowserCustomReminderModeSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    154
  );
  cortexPb.ClickFeedbackConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    155
  );
  cortexPb.ClickFeedbackConfig_FeedbackType = {
    UNSPECIFIED: 0,
    DOT: 1,
    MOUSE_POINTER: 2,
  };
  cortexPb.ClickFeedbackConfig_FeedbackType[cortexPb.ClickFeedbackConfig_FeedbackType.UNSPECIFIED] =
    "UNSPECIFIED";
  cortexPb.ClickFeedbackConfig_FeedbackType[cortexPb.ClickFeedbackConfig_FeedbackType.DOT] = "DOT";
  cortexPb.ClickFeedbackConfig_FeedbackType[
    cortexPb.ClickFeedbackConfig_FeedbackType.MOUSE_POINTER
  ] = "MOUSE_POINTER";
  cortexPb.ClickFeedbackConfig_FeedbackTypeSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    155,
    0
  );
  cortexPb.ClickBrowserPixelToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    156
  );
  cortexPb.BrowserStateDiffingConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    157
  );
  cortexPb.BrowserGetNetworkRequestToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    158
  );
  cortexPb.LowLevelToolsConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    159
  );
  cortexPb.BrowserWindowSizeSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    160
  );
  cortexPb.BrowserListNetworkRequestsToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    161
  );
  cortexPb.BrowserRecordingConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    162
  );
  cortexPb.ContinuousBrowserRecordingSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    163
  );
  cortexPb.AntigravityBrowserToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    164
  );
  cortexPb.TrajectorySearchToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    165
  );
  cortexPb.EnterpriseToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    166
  );
  cortexPb.ViewCodeItemToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    167
  );
  cortexPb.CommandStatusToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    168
  );
  cortexPb.ReadKnowledgeBaseItemToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    169
  );
  cortexPb.ArgumentOverrideSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    170
  );
  cortexPb.ToolOverrideConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    171
  );
  cortexPb.ToolDescriptionOverrideMapSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    172
  );
  cortexPb.TaskBoundaryToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    173
  );
  cortexPb.FinishToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    174
  );
  cortexPb.WorkspaceAPIToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    175
  );
  cortexPb.NotebookEditToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    176
  );
  cortexPb.SkillSearchToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    177
  );
  cortexPb.AskQuestionToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    178
  );
  cortexPb.ScheduleToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    179
  );
  cortexPb.AskPermissionToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    180
  );
  cortexPb.AskCustomPermissionToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    181
  );
  cortexPb.WaitToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    182
  );
  cortexPb.ListPluginAccountsToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    183
  );
  cortexPb.ToolOutputConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    184
  );
  cortexPb.ToolOutputOverrideSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    185
  );
  cortexPb.AllowAlwaysConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    186
  );
  cortexPb.AllowAlwaysConfig_DangerousSubcommandsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    186,
    0
  );
  cortexPb.PermissionConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    187
  );
  cortexPb.CascadeToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    188
  );
  cortexPb.ModelOutputRetryConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    189
  );
  cortexPb.ModelAPIRetryConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    190
  );
  cortexPb.PlannerRetryConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    191
  );
  cortexPb.CodeAcknowledgementConverterConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    192
  );
  cortexPb.StepStringConverterConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    193
  );
  cortexPb.AgenticModeConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    194
  );
  cortexPb.CustomAgentSystemPromptConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    195
  );
  cortexPb.CustomizationPathSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    196
  );
  cortexPb.SkillSetSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 197);
  cortexPb.SkillsConfigSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 198);
  cortexPb.WorkflowsConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    199
  );
  cortexPb.ProfilesConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    200
  );
  cortexPb.ProfilePathEntrySchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    201
  );
  cortexPb.CustomizationSourceConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    202
  );
  cortexPb.ProfileExcludeConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    203
  );
  cortexPb.ProfileInheritEntrySchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    204
  );
  cortexPb.ProfileConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    205
  );
  cortexPb.AgentDiscoveryConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    206
  );
  cortexPb.McpDiscoveryConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    207
  );
  cortexPb.PluginDiscoveryConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    208
  );
  cortexPb.RulesDiscoveryConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    209
  );
  cortexPb.HooksDiscoveryConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    210
  );
  cortexPb.CustomizationDiscoveryConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    211
  );
  cortexPb.CustomAgentConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    212
  );
  cortexPb.CodingAgentConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    213
  );
  cortexPb.SdkToolOverrideSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    214
  );
  cortexPb.SdkCustomizationConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    215
  );
  cortexPb.FunctionDescriptorSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    216
  );
  cortexPb.FunctionDescriptor_ToolSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    216,
    0
  );
  cortexPb.FunctionDescriptor_HookSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    216,
    1
  );
  cortexPb.FunctionProviderSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    217
  );
  cortexPb.FunctionProvider_Protocol = {
    UNSPECIFIED: 0,
    MCP: 1,
    CLIENT: 2,
  };
  cortexPb.FunctionProvider_Protocol[cortexPb.FunctionProvider_Protocol.UNSPECIFIED] =
    "UNSPECIFIED";
  cortexPb.FunctionProvider_Protocol[cortexPb.FunctionProvider_Protocol.MCP] = "MCP";
  cortexPb.FunctionProvider_Protocol[cortexPb.FunctionProvider_Protocol.CLIENT] = "CLIENT";
  cortexPb.FunctionProvider_ProtocolSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    217,
    0
  );
  cortexPb.NamedItemSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 218);
  cortexPb.PromptSectionItemSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    219
  );
  cortexPb.DeclarativeComponentConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    220
  );
  cortexPb.ComponentResolutionPolicySchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    221
  );
  cortexPb.ComponentResolutionPolicy_ResolutionPolicy = {
    UNSPECIFIED: 0,
    IGNORE: 1,
    ERROR: 2,
  };
  cortexPb.ComponentResolutionPolicy_ResolutionPolicy[
    cortexPb.ComponentResolutionPolicy_ResolutionPolicy.UNSPECIFIED
  ] = "UNSPECIFIED";
  cortexPb.ComponentResolutionPolicy_ResolutionPolicy[
    cortexPb.ComponentResolutionPolicy_ResolutionPolicy.IGNORE
  ] = "IGNORE";
  cortexPb.ComponentResolutionPolicy_ResolutionPolicy[
    cortexPb.ComponentResolutionPolicy_ResolutionPolicy.ERROR
  ] = "ERROR";
  cortexPb.ComponentResolutionPolicy_ResolutionPolicySchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    221,
    0
  );
  cortexPb.DefaultAgentConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    222
  );
  cortexPb.BuiltinAgentConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    223
  );
  cortexPb.ResolvedSkillResourceSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    224
  );
  cortexPb.ResolvedEmbeddedSkillSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    225
  );
  cortexPb.ResolvedFileSkillSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    226
  );
  cortexPb.ResolvedCustomSkillSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    227
  );
  cortexPb.ResolvedSkillSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    228
  );
  cortexPb.ResolvedRuleSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 229);
  cortexPb.ResolvedCommandHookSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    230
  );
  cortexPb.ResolvedPromptHookSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    231
  );
  cortexPb.ResolvedHookActionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    232
  );
  cortexPb.ResolvedToolHookSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    233
  );
  cortexPb.ResolvedCustomSubagentSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    234
  );
  cortexPb.ResolvedSubagentSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    235
  );
  cortexPb.ResolvedCustomizationsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    236
  );
  cortexPb.AgentConfigSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 237);
  cortexPb.CustomAgentSpecSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    238
  );
  cortexPb.CustomPromptSectionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    239
  );
  cortexPb.PromptSectionCustomizationConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    240
  );
  cortexPb.WorkspacePathsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    241
  );
  cortexPb.CustomizationConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    242
  );
  cortexPb.ExperimentsSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 243);
  cortexPb.ExperimentValueSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    244
  );
  cortexPb.PlanExecuteConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    245
  );
  cortexPb.CascadePlannerConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    246
  );
  cortexPb.PolicyGuardianConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    247
  );
  cortexPb.PolicyGuardianConfig_SensitivityTrackingMode = {
    SENSITIVITY_TRACKING_UNSPECIFIED: 0,
    SENSITIVITY_TRACKING_OFF: 1,
    SENSITIVITY_TRACKING_LOG: 2,
    SENSITIVITY_TRACKING_ENFORCE: 3,
  };
  cortexPb.PolicyGuardianConfig_SensitivityTrackingMode[
    cortexPb.PolicyGuardianConfig_SensitivityTrackingMode.SENSITIVITY_TRACKING_UNSPECIFIED
  ] = "SENSITIVITY_TRACKING_UNSPECIFIED";
  cortexPb.PolicyGuardianConfig_SensitivityTrackingMode[
    cortexPb.PolicyGuardianConfig_SensitivityTrackingMode.SENSITIVITY_TRACKING_OFF
  ] = "SENSITIVITY_TRACKING_OFF";
  cortexPb.PolicyGuardianConfig_SensitivityTrackingMode[
    cortexPb.PolicyGuardianConfig_SensitivityTrackingMode.SENSITIVITY_TRACKING_LOG
  ] = "SENSITIVITY_TRACKING_LOG";
  cortexPb.PolicyGuardianConfig_SensitivityTrackingMode[
    cortexPb.PolicyGuardianConfig_SensitivityTrackingMode.SENSITIVITY_TRACKING_ENFORCE
  ] = "SENSITIVITY_TRACKING_ENFORCE";
  cortexPb.PolicyGuardianConfig_SensitivityTrackingModeSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    247,
    0
  );
  cortexPb.PolicyGuardianConfig_FailMode = {
    UNSPECIFIED: 0,
    OPEN: 1,
    CLOSED: 2,
  };
  cortexPb.PolicyGuardianConfig_FailMode[cortexPb.PolicyGuardianConfig_FailMode.UNSPECIFIED] =
    "UNSPECIFIED";
  cortexPb.PolicyGuardianConfig_FailMode[cortexPb.PolicyGuardianConfig_FailMode.OPEN] = "OPEN";
  cortexPb.PolicyGuardianConfig_FailMode[cortexPb.PolicyGuardianConfig_FailMode.CLOSED] = "CLOSED";
  cortexPb.PolicyGuardianConfig_FailModeSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    247,
    1
  );
  cortexPb.PolicyGuardianConfig_ThinkingLevel = {
    UNSPECIFIED: 0,
    LOW: 1,
    MEDIUM: 2,
    HIGH: 3,
    MINIMAL: 4,
    MODEL_DEFAULT: 99,
  };
  cortexPb.PolicyGuardianConfig_ThinkingLevel[
    cortexPb.PolicyGuardianConfig_ThinkingLevel.UNSPECIFIED
  ] = "UNSPECIFIED";
  cortexPb.PolicyGuardianConfig_ThinkingLevel[cortexPb.PolicyGuardianConfig_ThinkingLevel.LOW] =
    "LOW";
  cortexPb.PolicyGuardianConfig_ThinkingLevel[cortexPb.PolicyGuardianConfig_ThinkingLevel.MEDIUM] =
    "MEDIUM";
  cortexPb.PolicyGuardianConfig_ThinkingLevel[cortexPb.PolicyGuardianConfig_ThinkingLevel.HIGH] =
    "HIGH";
  cortexPb.PolicyGuardianConfig_ThinkingLevel[cortexPb.PolicyGuardianConfig_ThinkingLevel.MINIMAL] =
    "MINIMAL";
  cortexPb.PolicyGuardianConfig_ThinkingLevel[
    cortexPb.PolicyGuardianConfig_ThinkingLevel.MODEL_DEFAULT
  ] = "MODEL_DEFAULT";
  cortexPb.PolicyGuardianConfig_ThinkingLevelSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    247,
    2
  );
  cortexPb.DeploymentInteractionPayloadSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    248
  );
  cortexPb.CascadeDeployInteractionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    249
  );
  cortexPb.CascadeRunCommandInteractionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    250
  );
  cortexPb.CascadeOpenBrowserUrlInteractionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    251
  );
  cortexPb.CascadeRunExtensionCodeInteractionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    252
  );
  cortexPb.CascadeExecuteBrowserJavaScriptInteractionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    253
  );
  cortexPb.CascadeCaptureBrowserScreenshotInteractionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    254
  );
  cortexPb.CascadeClickBrowserPixelInteractionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    255
  );
  cortexPb.CascadeTaskResolutionInteractionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    256
  );
  cortexPb.CascadeBrowserActionInteractionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    257
  );
  cortexPb.CascadeOpenBrowserSetupInteractionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    258
  );
  cortexPb.CascadeConfirmBrowserSetupInteractionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    259
  );
  cortexPb.CascadeSendCommandInputInteractionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    260
  );
  cortexPb.ApprovalInteractionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    261
  );
  cortexPb.CascadeReadUrlContentInteractionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    262
  );
  cortexPb.CascadeMcpInteractionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    263
  );
  cortexPb.PermissionResourceSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    264
  );
  cortexPb.PermissionGrantSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    265
  );
  cortexPb.FilePermissionInteractionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    266
  );
  cortexPb.CascadeDeployInteractionSpecSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    267
  );
  cortexPb.CascadeRunCommandInteractionSpecSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    268
  );
  cortexPb.CascadeOpenBrowserUrlInteractionSpecSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    269
  );
  cortexPb.CascadeRunExtensionCodeInteractionSpecSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    270
  );
  cortexPb.CascadeExecuteBrowserJavaScriptInteractionSpecSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    271
  );
  cortexPb.CascadeCaptureBrowserScreenshotInteractionSpecSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    272
  );
  cortexPb.CascadeClickBrowserPixelInteractionSpecSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    273
  );
  cortexPb.CascadeTaskResolutionInteractionSpecSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    274
  );
  cortexPb.CascadeSendCommandInputInteractionSpecSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    275
  );
  cortexPb.ApprovalInteractionSpecSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    276
  );
  cortexPb.CascadeReadUrlContentInteractionSpecSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    277
  );
  cortexPb.CascadeMcpInteractionSpecSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    278
  );
  cortexPb.FilePermissionInteractionSpecSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    279
  );
  cortexPb.FilePermissionInteractionSpec_BlockReason = {
    UNSPECIFIED: 0,
    OUTSIDE_WORKSPACE: 1,
    GITIGNORED: 2,
  };
  cortexPb.FilePermissionInteractionSpec_BlockReason[
    cortexPb.FilePermissionInteractionSpec_BlockReason.UNSPECIFIED
  ] = "UNSPECIFIED";
  cortexPb.FilePermissionInteractionSpec_BlockReason[
    cortexPb.FilePermissionInteractionSpec_BlockReason.OUTSIDE_WORKSPACE
  ] = "OUTSIDE_WORKSPACE";
  cortexPb.FilePermissionInteractionSpec_BlockReason[
    cortexPb.FilePermissionInteractionSpec_BlockReason.GITIGNORED
  ] = "GITIGNORED";
  cortexPb.FilePermissionInteractionSpec_BlockReasonSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    279,
    0
  );
  cortexPb.PermissionInteractionSpecSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    280
  );
  cortexPb.PermissionInteractionSpec_TriggerSourceSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    280,
    0
  );
  cortexPb.PermissionInteractionSpec_TriggerSource_Type = {
    UNSPECIFIED: 0,
    EFFECTIVE_GRANT: 1,
    DEFAULT_GRANT: 2,
    CROSS_PROJECT_ISOLATION: 3,
    SECURE_MODE: 4,
    DEFAULT_FALLBACK: 5,
    FORCE_ASK_HOOK: 6,
  };
  cortexPb.PermissionInteractionSpec_TriggerSource_Type[
    cortexPb.PermissionInteractionSpec_TriggerSource_Type.UNSPECIFIED
  ] = "UNSPECIFIED";
  cortexPb.PermissionInteractionSpec_TriggerSource_Type[
    cortexPb.PermissionInteractionSpec_TriggerSource_Type.EFFECTIVE_GRANT
  ] = "EFFECTIVE_GRANT";
  cortexPb.PermissionInteractionSpec_TriggerSource_Type[
    cortexPb.PermissionInteractionSpec_TriggerSource_Type.DEFAULT_GRANT
  ] = "DEFAULT_GRANT";
  cortexPb.PermissionInteractionSpec_TriggerSource_Type[
    cortexPb.PermissionInteractionSpec_TriggerSource_Type.CROSS_PROJECT_ISOLATION
  ] = "CROSS_PROJECT_ISOLATION";
  cortexPb.PermissionInteractionSpec_TriggerSource_Type[
    cortexPb.PermissionInteractionSpec_TriggerSource_Type.SECURE_MODE
  ] = "SECURE_MODE";
  cortexPb.PermissionInteractionSpec_TriggerSource_Type[
    cortexPb.PermissionInteractionSpec_TriggerSource_Type.DEFAULT_FALLBACK
  ] = "DEFAULT_FALLBACK";
  cortexPb.PermissionInteractionSpec_TriggerSource_Type[
    cortexPb.PermissionInteractionSpec_TriggerSource_Type.FORCE_ASK_HOOK
  ] = "FORCE_ASK_HOOK";
  cortexPb.PermissionInteractionSpec_TriggerSource_TypeSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    280,
    0,
    0
  );
  cortexPb.PermissionInteractionSpec_PersistSuggestionType = {
    UNSPECIFIED: 0,
    SUGGESTED: 1,
    BLOCKED: 2,
  };
  cortexPb.PermissionInteractionSpec_PersistSuggestionType[
    cortexPb.PermissionInteractionSpec_PersistSuggestionType.UNSPECIFIED
  ] = "UNSPECIFIED";
  cortexPb.PermissionInteractionSpec_PersistSuggestionType[
    cortexPb.PermissionInteractionSpec_PersistSuggestionType.SUGGESTED
  ] = "SUGGESTED";
  cortexPb.PermissionInteractionSpec_PersistSuggestionType[
    cortexPb.PermissionInteractionSpec_PersistSuggestionType.BLOCKED
  ] = "BLOCKED";
  cortexPb.PermissionInteractionSpec_PersistSuggestionTypeSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    280,
    0
  );
  cortexPb.PermissionInteractionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    281
  );
  cortexPb.ElicitationInteractionSpecSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    282
  );
  cortexPb.ElicitationInteractionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    283
  );
  cortexPb.AskQuestionOptionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    284
  );
  cortexPb.AskQuestionEntrySchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    285
  );
  cortexPb.CortexStepAskQuestionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    286
  );
  cortexPb.AskQuestionInteractionSpecSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    287
  );
  cortexPb.AskQuestionInteractionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    288
  );
  cortexPb.RequestedInteractionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    289
  );
  cortexPb.CascadeUserInteractionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    290
  );
  cortexPb.CompletedInteractionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    291
  );
  cortexPb.KnowledgeReferenceSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    292
  );
  cortexPb.KnowledgeReferencesSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    293
  );
  cortexPb.CortexStepKIInsertionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    294
  );
  cortexPb.CortexStepDummySchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    295
  );
  cortexPb.CortexStepFinishSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    296
  );
  cortexPb.CortexStepPlanInputSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    297
  );
  cortexPb.UrlArtifactPayloadSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    298
  );
  cortexPb.ArtifactSnapshotSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    299
  );
  cortexPb.SubagentSnapshotSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    300
  );
  cortexPb.TaskSnapshotSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 301);
  cortexPb.CortexStepCheckpointSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    302
  );
  cortexPb.CapturedUserRequestSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    303
  );
  cortexPb.StepCompactionConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    304
  );
  cortexPb.CheckpointConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    305
  );
  cortexPb.CortexStepMquerySchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    306
  );
  cortexPb.ReplacementChunkInfoSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    307
  );
  cortexPb.FastApplyFallbackInfoSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    308
  );
  cortexPb.DiffStatsSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 309);
  cortexPb.CortexStepCodeActionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    310
  );
  cortexPb.CortexStepFileChangeSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    311
  );
  cortexPb.CortexStepMoveSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    312
  );
  cortexPb.CortexStepEphemeralMessageSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    313
  );
  cortexPb.CortexStepConversationHistorySchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    314
  );
  cortexPb.CortexStepKnowledgeArtifactsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    315
  );
  cortexPb.CortexStepDirectoryRulesSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    316
  );
  cortexPb.CortexStepToolSearchSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    317
  );
  cortexPb.CortexStepProposeCodeSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    318
  );
  cortexPb.CortexStepGitCommitSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    319
  );
  cortexPb.GrepSearchResultSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    320
  );
  cortexPb.DiffBasedCommandEvalConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    321
  );
  cortexPb.CortexStepGrepSearchSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    322
  );
  cortexPb.CortexStepFindSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    323
  );
  cortexPb.CortexStepViewFileSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    324
  );
  cortexPb.SkillMetadataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    325
  );
  cortexPb.ListDirectoryResultSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    326
  );
  cortexPb.CortexStepListDirectorySchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    327
  );
  cortexPb.CortexStepDeleteDirectorySchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    328
  );
  cortexPb.CortexStepCompileDiagnosticSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    329
  );
  cortexPb.CortexStepCompileSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    330
  );
  cortexPb.CortexStepCompileAppletSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    331
  );
  cortexPb.CortexStepInstallAppletDependenciesSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    332
  );
  cortexPb.CortexStepInstallAppletPackageSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    333
  );
  cortexPb.AndroidConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    334
  );
  cortexPb.CortexStepSetUpFirebaseSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    335
  );
  cortexPb.SetUpFirebaseAppConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    336
  );
  cortexPb.SetUpCloudSqlAppConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    337
  );
  cortexPb.CortexStepSetUpCloudSqlSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    338
  );
  cortexPb.CortexStepCloudSQLSchemaUpdateSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    339
  );
  cortexPb.CortexStepRPCActionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    340
  );
  cortexPb.NotebookBlobSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 341);
  cortexPb.CortexStepEditNotebookSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    342
  );
  cortexPb.CortexStepEditNotebook_CellSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    342,
    0
  );
  cortexPb.CortexStepEditNotebook_ArgsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    342,
    1
  );
  cortexPb.CortexStepEditNotebook_ModifiedCellSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    342,
    2
  );
  cortexPb.CortexStepEditNotebook_ReplySchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    342,
    3
  );
  cortexPb.CortexStepReadNotebookSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    343
  );
  cortexPb.CortexStepReadNotebook_ArgsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    343,
    0
  );
  cortexPb.CortexStepReadNotebook_ReplySchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    343,
    1
  );
  cortexPb.CortexStepExecuteNotebookSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    344
  );
  cortexPb.CortexStepExecuteNotebook_ArgsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    344,
    0
  );
  cortexPb.CortexStepExecuteNotebook_CellOutputSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    344,
    1
  );
  cortexPb.CortexStepExecuteNotebook_ReplySchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    344,
    2
  );
  cortexPb.CortexStepExecuteNotebook_CellStatus = {
    UNSPECIFIED: 0,
    SUCCESS: 1,
    FAILURE: 2,
  };
  cortexPb.CortexStepExecuteNotebook_CellStatus[
    cortexPb.CortexStepExecuteNotebook_CellStatus.UNSPECIFIED
  ] = "UNSPECIFIED";
  cortexPb.CortexStepExecuteNotebook_CellStatus[
    cortexPb.CortexStepExecuteNotebook_CellStatus.SUCCESS
  ] = "SUCCESS";
  cortexPb.CortexStepExecuteNotebook_CellStatus[
    cortexPb.CortexStepExecuteNotebook_CellStatus.FAILURE
  ] = "FAILURE";
  cortexPb.CortexStepExecuteNotebook_CellStatusSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    344,
    0
  );
  cortexPb.CortexStepExecuteNotebook_ExecutionStatus = {
    UNSPECIFIED: 0,
    SUCCESS: 1,
    FAILURE: 2,
    PARTIAL_SUCCESS: 3,
  };
  cortexPb.CortexStepExecuteNotebook_ExecutionStatus[
    cortexPb.CortexStepExecuteNotebook_ExecutionStatus.UNSPECIFIED
  ] = "UNSPECIFIED";
  cortexPb.CortexStepExecuteNotebook_ExecutionStatus[
    cortexPb.CortexStepExecuteNotebook_ExecutionStatus.SUCCESS
  ] = "SUCCESS";
  cortexPb.CortexStepExecuteNotebook_ExecutionStatus[
    cortexPb.CortexStepExecuteNotebook_ExecutionStatus.FAILURE
  ] = "FAILURE";
  cortexPb.CortexStepExecuteNotebook_ExecutionStatus[
    cortexPb.CortexStepExecuteNotebook_ExecutionStatus.PARTIAL_SUCCESS
  ] = "PARTIAL_SUCCESS";
  cortexPb.CortexStepExecuteNotebook_ExecutionStatusSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    344,
    1
  );
  cortexPb.CortexStepCloudSQLExecuteSQLSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    345
  );
  cortexPb.CortexStepRestartDevServerSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    346
  );
  cortexPb.CortexStepDeployFirebaseSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    347
  );
  cortexPb.CortexStepShellExecSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    348
  );
  cortexPb.CortexStepLintAppletSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    349
  );
  cortexPb.CortexStepWriteBlobSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    350
  );
  cortexPb.CortexTrajectoryToPromptConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    351
  );
  cortexPb.UserIdentitySchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 352);
  cortexPb.CortexStepUserInputSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    353
  );
  cortexPb.ActiveUserStateSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    354
  );
  cortexPb.CortexStepPlannerResponseSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    355
  );
  cortexPb.CortexStepFileBreakdownSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    356
  );
  cortexPb.CortexStepViewCodeItemSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    357
  );
  cortexPb.CortexStepWriteToFileSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    358
  );
  cortexPb.CortexStepSearchKnowledgeBaseSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    359
  );
  cortexPb.CortexStepLookupKnowledgeBaseSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    360
  );
  cortexPb.CortexStepSuggestedResponsesSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    361
  );
  cortexPb.CortexStepErrorMessageSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    362
  );
  cortexPb.RunCommandOutputSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    363
  );
  cortexPb.TrustedCLIControlOutputSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    364
  );
  cortexPb.CortexStepRunCommandSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    365
  );
  cortexPb.CortexStepReadUrlContentSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    366
  );
  cortexPb.CortexStepReadKnowledgeBaseItemSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    367
  );
  cortexPb.CortexStepSendCommandInputSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    368
  );
  cortexPb.CortexStepViewContentChunkSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    369
  );
  cortexPb.CortexStepSearchWebSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    370
  );
  cortexPb.CortexStepReadDeploymentConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    371
  );
  cortexPb.CortexStepDeployWebAppSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    372
  );
  cortexPb.CortexStepCheckDeployStatusSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    373
  );
  cortexPb.CortexStepClipboardSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    374
  );
  cortexPb.AgentConfigResolutionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    375
  );
  cortexPb.ContribVariantMetadataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    376
  );
  cortexPb.LoadedCustomizationsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    377
  );
  cortexPb.LoadedCustomizations_LoadedCustomizationSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    377,
    0
  );
  cortexPb.LoadedCustomizations_LoadedCustomization_Scope = {
    UNSPECIFIED: 0,
    BUILTIN: 1,
    GLOBAL: 2,
    WORKSPACE: 3,
  };
  cortexPb.LoadedCustomizations_LoadedCustomization_Scope[
    cortexPb.LoadedCustomizations_LoadedCustomization_Scope.UNSPECIFIED
  ] = "UNSPECIFIED";
  cortexPb.LoadedCustomizations_LoadedCustomization_Scope[
    cortexPb.LoadedCustomizations_LoadedCustomization_Scope.BUILTIN
  ] = "BUILTIN";
  cortexPb.LoadedCustomizations_LoadedCustomization_Scope[
    cortexPb.LoadedCustomizations_LoadedCustomization_Scope.GLOBAL
  ] = "GLOBAL";
  cortexPb.LoadedCustomizations_LoadedCustomization_Scope[
    cortexPb.LoadedCustomizations_LoadedCustomization_Scope.WORKSPACE
  ] = "WORKSPACE";
  cortexPb.LoadedCustomizations_LoadedCustomization_ScopeSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    377,
    0,
    0
  );
  cortexPb.LoadedCustomizations_LoadedCustomization_Status = {
    UNSPECIFIED: 0,
    ENABLED: 1,
    DISABLED: 2,
    TRUNCATED: 3,
    ERROR: 4,
  };
  cortexPb.LoadedCustomizations_LoadedCustomization_Status[
    cortexPb.LoadedCustomizations_LoadedCustomization_Status.UNSPECIFIED
  ] = "UNSPECIFIED";
  cortexPb.LoadedCustomizations_LoadedCustomization_Status[
    cortexPb.LoadedCustomizations_LoadedCustomization_Status.ENABLED
  ] = "ENABLED";
  cortexPb.LoadedCustomizations_LoadedCustomization_Status[
    cortexPb.LoadedCustomizations_LoadedCustomization_Status.DISABLED
  ] = "DISABLED";
  cortexPb.LoadedCustomizations_LoadedCustomization_Status[
    cortexPb.LoadedCustomizations_LoadedCustomization_Status.TRUNCATED
  ] = "TRUNCATED";
  cortexPb.LoadedCustomizations_LoadedCustomization_Status[
    cortexPb.LoadedCustomizations_LoadedCustomization_Status.ERROR
  ] = "ERROR";
  cortexPb.LoadedCustomizations_LoadedCustomization_StatusSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    377,
    0,
    1
  );
  cortexPb.ExecutorMetadataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    378
  );
  cortexPb.TrajectoryFileDiffSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    379
  );
  cortexPb.BackgroundCommandSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    380
  );
  cortexPb.CortexStepLintDiffSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    381
  );
  cortexPb.BrainEntrySchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 382);
  cortexPb.PlanEntryDeltaSummarySchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    383
  );
  cortexPb.BrainEntryDeltaSummarySchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    384
  );
  cortexPb.BrainEntryDeltaSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    385
  );
  cortexPb.TaskItemSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 386);
  cortexPb.TaskDeltaSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 387);
  cortexPb.TaskEntryDeltaSummarySchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    388
  );
  cortexPb.CortexStepBrainUpdateSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    389
  );
  cortexPb.CortexStepBrowserSubagentSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    390
  );
  cortexPb.KnowledgeConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    391
  );
  cortexPb.CortexStepKnowledgeGenerationSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    392
  );
  cortexPb.CortexStepOpenBrowserUrlSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    393
  );
  cortexPb.CortexStepExecuteBrowserJavaScriptSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    394
  );
  cortexPb.CortexStepReadBrowserPageSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    395
  );
  cortexPb.CortexStepBrowserGetDomSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    396
  );
  cortexPb.CortexStepListBrowserPagesSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    397
  );
  cortexPb.CortexStepCaptureBrowserScreenshotSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    398
  );
  cortexPb.CortexStepClickBrowserPixelSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    399
  );
  cortexPb.CortexStepCaptureBrowserConsoleLogsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    400
  );
  cortexPb.CascadePanelStateSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    401
  );
  cortexPb.CortexStepCommandStatusSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    402
  );
  cortexPb.CortexMemorySchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 403);
  cortexPb.CortexMemoryMetadataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    404
  );
  cortexPb.CortexMemoryTextSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    405
  );
  cortexPb.CortexMemoryScopeSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    406
  );
  cortexPb.CortexMemoryGlobalScopeSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    407
  );
  cortexPb.CortexMemoryLocalScopeSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    408
  );
  cortexPb.CortexMemoryAllScopeSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    409
  );
  cortexPb.CortexMemoryProjectScopeSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    410
  );
  cortexPb.CortexStepMemorySchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    411
  );
  cortexPb.CortexStepRetrieveMemorySchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    412
  );
  cortexPb.MemoryConfigSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 413);
  cortexPb.ViewedFileTrackerConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    414
  );
  cortexPb.CodeStepCreationOptionsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    415
  );
  cortexPb.BrainUpdateStepCreationOptionsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    416
  );
  cortexPb.ViewFileStepCreationOptionsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    417
  );
  cortexPb.UserGrepStepCreationOptionsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    418
  );
  cortexPb.RunCommandStepCreationOptionsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    419
  );
  cortexPb.LintDiffStepCreationOptionsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    420
  );
  cortexPb.BrowserStepCreationOptionsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    421
  );
  cortexPb.SnapshotToStepsOptionsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    422
  );
  cortexPb.SnapshotToStepsOptionsMapSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    423
  );
  cortexPb.CortexStepPostPrReviewSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    424
  );
  cortexPb.McpVariableSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 425);
  cortexPb.McpServerSpecSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    426
  );
  cortexPb.McpTaskOptionsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    427
  );
  cortexPb.McpServerToolConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    428
  );
  cortexPb.McpToolUiMetaSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    429
  );
  cortexPb.McpAppEntrypointSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    430
  );
  cortexPb.McpOAuthConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    431
  );
  cortexPb.McpServerInfoSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    432
  );
  cortexPb.CnsSandboxMountSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    433
  );
  cortexPb.McpHttpServerLaunchSpecSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    434
  );
  cortexPb.StepRenderInfoSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    435
  );
  cortexPb.StepRenderInfo_StepProgressSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    435,
    0
  );
  cortexPb.StepRenderInfo_FileRefSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    435,
    1
  );
  cortexPb.StepRenderInfo_FileDiffRefSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    435,
    2
  );
  cortexPb.StepRenderInfo_TitlePartSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    435,
    3
  );
  cortexPb.StepRenderInfo_MediaRefSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    435,
    4
  );
  cortexPb.StepRenderInfo_TerminalBlockSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    435,
    5
  );
  cortexPb.StepRenderInfo_AgentRefSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    435,
    6
  );
  cortexPb.StepRenderInfo_StepBlockSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    435,
    7
  );
  cortexPb.StepRenderInfo_ContentBlockSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    435,
    8
  );
  cortexPb.StepRenderInfo_BadgeSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    435,
    9
  );
  cortexPb.CortexStepMcpToolSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    436
  );
  cortexPb.McpAppViewSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 437);
  cortexPb.McpResourceSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 438);
  cortexPb.McpPromptSpecSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    439
  );
  cortexPb.CortexStepListResourcesSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    440
  );
  cortexPb.CortexStepReadResourceSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    441
  );
  cortexPb.CortexStepArtifactSummarySchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    442
  );
  cortexPb.CortexStepManagerFeedbackSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    443
  );
  cortexPb.CortexStepToolCallProposalSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    444
  );
  cortexPb.CortexStepToolCallChoiceSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    445
  );
  cortexPb.CortexStepTrajectoryChoiceSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    446
  );
  cortexPb.McpServerStateSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    447
  );
  cortexPb.TrajectoryJudgeConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    448
  );
  cortexPb.CortexStepViewFileOutlineSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    449
  );
  cortexPb.EphemeralMessagesConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    450
  );
  cortexPb.HeuristicPromptSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    451
  );
  cortexPb.RevertMetadataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    452
  );
  cortexPb.TrajectoryPrefixMetadataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    453
  );
  cortexPb.CortexStepFindAllReferencesSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    454
  );
  cortexPb.CortexStepRunExtensionCodeSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    455
  );
  cortexPb.CortexStepProposalFeedbackSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    456
  );
  cortexPb.TrajectoryDescriptionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    457
  );
  cortexPb.CortexStepTrajectorySearchSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    458
  );
  cortexPb.CortexStepReadTerminalSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    459
  );
  cortexPb.TaskResolutionOpenPrSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    460
  );
  cortexPb.TaskResolutionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    461
  );
  cortexPb.CortexStepResolveTaskSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    462
  );
  cortexPb.CodeSearchMatchSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    463
  );
  cortexPb.CodeSearchResultsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    464
  );
  cortexPb.QueryCorrectionSuggestionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    465
  );
  cortexPb.CortexStepCodeSearchSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    466
  );
  cortexPb.CortexStepBrowserInputSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    467
  );
  cortexPb.CortexStepBrowserMoveMouseSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    468
  );
  cortexPb.CortexStepBrowserSelectOptionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    469
  );
  cortexPb.CortexStepBrowserScrollSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    470
  );
  cortexPb.CortexStepBrowserScrollUpSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    471
  );
  cortexPb.CortexStepBrowserScrollDownSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    472
  );
  cortexPb.CortexStepBrowserClickElementSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    473
  );
  cortexPb.CortexStepBrowserListNetworkRequestsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    474
  );
  cortexPb.CortexStepBrowserGetNetworkRequestSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    475
  );
  cortexPb.CortexStepBrowserMouseWheelSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    476
  );
  cortexPb.CortexStepBrowserMouseUpSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    477
  );
  cortexPb.CortexStepBrowserMouseDownSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    478
  );
  cortexPb.CortexStepBrowserRefreshPageSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    479
  );
  cortexPb.CortexStepBrowserPressKeySchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    480
  );
  cortexPb.CortexStepGenerateImageSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    481
  );
  cortexPb.CortexStepBrowserResizeWindowSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    482
  );
  cortexPb.CortexStepBrowserDragPixelToPixelSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    483
  );
  cortexPb.CortexStepTaskBoundarySchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    484
  );
  cortexPb.CortexStepNotifyUserSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    485
  );
  cortexPb.CodeAcknowledgementInfoSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    486
  );
  cortexPb.CortexStepCodeAcknowledgementSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    487
  );
  cortexPb.InternalSearchResultsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    488
  );
  cortexPb.CortexStepInternalSearchSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    489
  );
  cortexPb.ArtifactReviewStateSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    490
  );
  cortexPb.ConversationHistoryConfigSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    491
  );
  cortexPb.CortexStepSystemMessageSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    492
  );
  cortexPb.CortexStepWaitSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    493
  );
  cortexPb.CortexStepAgencyToolCallSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    494
  );
  cortexPb.CortexStepWorkspaceAPISchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    495
  );
  cortexPb.SubagentDescriptorSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    496
  );
  cortexPb.SubagentMetadataSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    497
  );
  cortexPb.SubagentSpecSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 498);
  cortexPb.SubagentResultSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    499
  );
  cortexPb.CortexStepInvokeSubagentSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    500
  );
  cortexPb.GenericStepResultSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    501
  );
  cortexPb.CortexStepGenericSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    502
  );
  cortexPb.MessageRenderDetailsSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    503
  );
  cortexPb.AgentMessageSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 504);
  cortexPb.TopLevelTokenGroupSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    505
  );
  cortexPb.TokenGroupSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 506);
  cortexPb.TokenBreakdownSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    507
  );
  cortexPb.AccumulatedItemRenderInfoSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    508
  );
  cortexPb.AccumulatedItemRenderInfo_TaskViewSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    508,
    0
  );
  cortexPb.AccumulatedItemSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    509
  );
  cortexPb.AccumulatedSectionSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    510
  );
  cortexPb.GoalStateSchema = messageDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 511);
  cortexPb.GoalState_State = {
    UNKNOWN: 0,
    ACTIVE: 1,
    COMPLETED: 2,
    CANCELLED: 3,
  };
  cortexPb.GoalState_State[cortexPb.GoalState_State.UNKNOWN] = "UNKNOWN";
  cortexPb.GoalState_State[cortexPb.GoalState_State.ACTIVE] = "ACTIVE";
  cortexPb.GoalState_State[cortexPb.GoalState_State.COMPLETED] = "COMPLETED";
  cortexPb.GoalState_State[cortexPb.GoalState_State.CANCELLED] = "CANCELLED";
  cortexPb.GoalState_StateSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    511,
    0
  );
  cortexPb.AccumulatedBackgroundTaskSchema = messageDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    512
  );
  cortexPb.DiscoveryCategory = {
    UNSPECIFIED: 0,
    BUILTIN: 1,
    INSTALLED: 2,
    GOOGLE3: 3,
    CONFIG: 4,
    WORKSPACE: 5,
  };
  cortexPb.DiscoveryCategory[cortexPb.DiscoveryCategory.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.DiscoveryCategory[cortexPb.DiscoveryCategory.BUILTIN] = "BUILTIN";
  cortexPb.DiscoveryCategory[cortexPb.DiscoveryCategory.INSTALLED] = "INSTALLED";
  cortexPb.DiscoveryCategory[cortexPb.DiscoveryCategory.GOOGLE3] = "GOOGLE3";
  cortexPb.DiscoveryCategory[cortexPb.DiscoveryCategory.CONFIG] = "CONFIG";
  cortexPb.DiscoveryCategory[cortexPb.DiscoveryCategory.WORKSPACE] = "WORKSPACE";
  cortexPb.DiscoveryCategorySchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 0);
  cortexPb.InteractiveCascadeEditImportance = {
    UNSPECIFIED: 0,
    LOW: 1,
    MEDIUM: 2,
    HIGH: 3,
  };
  cortexPb.InteractiveCascadeEditImportance[cortexPb.InteractiveCascadeEditImportance.UNSPECIFIED] =
    "UNSPECIFIED";
  cortexPb.InteractiveCascadeEditImportance[cortexPb.InteractiveCascadeEditImportance.LOW] = "LOW";
  cortexPb.InteractiveCascadeEditImportance[cortexPb.InteractiveCascadeEditImportance.MEDIUM] =
    "MEDIUM";
  cortexPb.InteractiveCascadeEditImportance[cortexPb.InteractiveCascadeEditImportance.HIGH] =
    "HIGH";
  cortexPb.InteractiveCascadeEditImportanceSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    1
  );
  cortexPb.ActionStatus = {
    UNSPECIFIED: 0,
    ERROR: 1,
    INITIALIZED: 2,
    PREPARING: 3,
    PREPARED: 4,
    APPLYING: 5,
    APPLIED: 6,
    REJECTED: 7,
  };
  cortexPb.ActionStatus[cortexPb.ActionStatus.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.ActionStatus[cortexPb.ActionStatus.ERROR] = "ERROR";
  cortexPb.ActionStatus[cortexPb.ActionStatus.INITIALIZED] = "INITIALIZED";
  cortexPb.ActionStatus[cortexPb.ActionStatus.PREPARING] = "PREPARING";
  cortexPb.ActionStatus[cortexPb.ActionStatus.PREPARED] = "PREPARED";
  cortexPb.ActionStatus[cortexPb.ActionStatus.APPLYING] = "APPLYING";
  cortexPb.ActionStatus[cortexPb.ActionStatus.APPLIED] = "APPLIED";
  cortexPb.ActionStatus[cortexPb.ActionStatus.REJECTED] = "REJECTED";
  cortexPb.ActionStatusSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 2);
  cortexPb.PlanStatus = {
    UNSPECIFIED: 0,
    INITIALIZED: 1,
    PLANNING: 2,
    PLANNED: 3,
    ERROR: 4,
  };
  cortexPb.PlanStatus[cortexPb.PlanStatus.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.PlanStatus[cortexPb.PlanStatus.INITIALIZED] = "INITIALIZED";
  cortexPb.PlanStatus[cortexPb.PlanStatus.PLANNING] = "PLANNING";
  cortexPb.PlanStatus[cortexPb.PlanStatus.PLANNED] = "PLANNED";
  cortexPb.PlanStatus[cortexPb.PlanStatus.ERROR] = "ERROR";
  cortexPb.PlanStatusSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 3);
  cortexPb.CortexRequestSource = {
    UNSPECIFIED: 0,
    CASCADE: 1,
    USER_IMPLICIT: 2,
  };
  cortexPb.CortexRequestSource[cortexPb.CortexRequestSource.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.CortexRequestSource[cortexPb.CortexRequestSource.CASCADE] = "CASCADE";
  cortexPb.CortexRequestSource[cortexPb.CortexRequestSource.USER_IMPLICIT] = "USER_IMPLICIT";
  cortexPb.CortexRequestSourceSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    4
  );
  cortexPb.WorkspaceType = {
    UNSPECIFIED: 0,
    GIT: 1,
    PIPER: 2,
    FIG: 3,
    JJ_PIPER: 4,
    JJ_GIT: 5,
    COG: 6,
    REPO: 7,
  };
  cortexPb.WorkspaceType[cortexPb.WorkspaceType.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.WorkspaceType[cortexPb.WorkspaceType.GIT] = "GIT";
  cortexPb.WorkspaceType[cortexPb.WorkspaceType.PIPER] = "PIPER";
  cortexPb.WorkspaceType[cortexPb.WorkspaceType.FIG] = "FIG";
  cortexPb.WorkspaceType[cortexPb.WorkspaceType.JJ_PIPER] = "JJ_PIPER";
  cortexPb.WorkspaceType[cortexPb.WorkspaceType.JJ_GIT] = "JJ_GIT";
  cortexPb.WorkspaceType[cortexPb.WorkspaceType.COG] = "COG";
  cortexPb.WorkspaceType[cortexPb.WorkspaceType.REPO] = "REPO";
  cortexPb.WorkspaceTypeSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 5);
  cortexPb.SidecarStatus = {
    UNSPECIFIED: 0,
    RUNNING: 1,
    STOPPED: 2,
    ERRORED: 3,
    BACKOFF: 4,
    STARTING: 5,
  };
  cortexPb.SidecarStatus[cortexPb.SidecarStatus.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.SidecarStatus[cortexPb.SidecarStatus.RUNNING] = "RUNNING";
  cortexPb.SidecarStatus[cortexPb.SidecarStatus.STOPPED] = "STOPPED";
  cortexPb.SidecarStatus[cortexPb.SidecarStatus.ERRORED] = "ERRORED";
  cortexPb.SidecarStatus[cortexPb.SidecarStatus.BACKOFF] = "BACKOFF";
  cortexPb.SidecarStatus[cortexPb.SidecarStatus.STARTING] = "STARTING";
  cortexPb.SidecarStatusSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 6);
  cortexPb.SidecarErrorSource = {
    UNSPECIFIED: 0,
    MANAGER: 1,
    PROCESS: 2,
  };
  cortexPb.SidecarErrorSource[cortexPb.SidecarErrorSource.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.SidecarErrorSource[cortexPb.SidecarErrorSource.MANAGER] = "MANAGER";
  cortexPb.SidecarErrorSource[cortexPb.SidecarErrorSource.PROCESS] = "PROCESS";
  cortexPb.SidecarErrorSourceSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    7
  );
  cortexPb.SidecarUIEntrypoint = {
    SIDECAR_UI_ENTRYPOINT_UNSPECIFIED: 0,
    SIDECAR_UI_ENTRYPOINT_AUX_PANE: 1,
    SIDECAR_UI_ENTRYPOINT_FULL_PANE: 2,
    SIDECAR_UI_ENTRYPOINT_SIDEBAR: 3,
  };
  cortexPb.SidecarUIEntrypoint[cortexPb.SidecarUIEntrypoint.SIDECAR_UI_ENTRYPOINT_UNSPECIFIED] =
    "SIDECAR_UI_ENTRYPOINT_UNSPECIFIED";
  cortexPb.SidecarUIEntrypoint[cortexPb.SidecarUIEntrypoint.SIDECAR_UI_ENTRYPOINT_AUX_PANE] =
    "SIDECAR_UI_ENTRYPOINT_AUX_PANE";
  cortexPb.SidecarUIEntrypoint[cortexPb.SidecarUIEntrypoint.SIDECAR_UI_ENTRYPOINT_FULL_PANE] =
    "SIDECAR_UI_ENTRYPOINT_FULL_PANE";
  cortexPb.SidecarUIEntrypoint[cortexPb.SidecarUIEntrypoint.SIDECAR_UI_ENTRYPOINT_SIDEBAR] =
    "SIDECAR_UI_ENTRYPOINT_SIDEBAR";
  cortexPb.SidecarUIEntrypointSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    8
  );
  cortexPb.SidecarUITitleBarStyle = {
    SIDECAR_UI_TITLE_BAR_STYLE_UNSPECIFIED: 0,
    SIDECAR_UI_TITLE_BAR_STYLE_HIDDEN: 1,
  };
  cortexPb.SidecarUITitleBarStyle[
    cortexPb.SidecarUITitleBarStyle.SIDECAR_UI_TITLE_BAR_STYLE_UNSPECIFIED
  ] = "SIDECAR_UI_TITLE_BAR_STYLE_UNSPECIFIED";
  cortexPb.SidecarUITitleBarStyle[
    cortexPb.SidecarUITitleBarStyle.SIDECAR_UI_TITLE_BAR_STYLE_HIDDEN
  ] = "SIDECAR_UI_TITLE_BAR_STYLE_HIDDEN";
  cortexPb.SidecarUITitleBarStyleSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    9
  );
  cortexPb.BattleEndType = {
    UNSPECIFIED: 0,
    WINNER: 1,
    TIE: 2,
    KILL: 3,
    SKIP: 4,
    REFERENCE: 5,
    START_ERROR: 6,
  };
  cortexPb.BattleEndType[cortexPb.BattleEndType.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.BattleEndType[cortexPb.BattleEndType.WINNER] = "WINNER";
  cortexPb.BattleEndType[cortexPb.BattleEndType.TIE] = "TIE";
  cortexPb.BattleEndType[cortexPb.BattleEndType.KILL] = "KILL";
  cortexPb.BattleEndType[cortexPb.BattleEndType.SKIP] = "SKIP";
  cortexPb.BattleEndType[cortexPb.BattleEndType.REFERENCE] = "REFERENCE";
  cortexPb.BattleEndType[cortexPb.BattleEndType.START_ERROR] = "START_ERROR";
  cortexPb.BattleEndTypeSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 10);
  cortexPb.CitcCloneStrategy = {
    UNSPECIFIED: 0,
    RPC: 1,
    VCS_FULL: 2,
  };
  cortexPb.CitcCloneStrategy[cortexPb.CitcCloneStrategy.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.CitcCloneStrategy[cortexPb.CitcCloneStrategy.RPC] = "RPC";
  cortexPb.CitcCloneStrategy[cortexPb.CitcCloneStrategy.VCS_FULL] = "VCS_FULL";
  cortexPb.CitcCloneStrategySchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    11
  );
  cortexPb.GitCloneStrategy = {
    UNSPECIFIED: 0,
    OVERLAY: 1,
    CLONE: 2,
  };
  cortexPb.GitCloneStrategy[cortexPb.GitCloneStrategy.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.GitCloneStrategy[cortexPb.GitCloneStrategy.OVERLAY] = "OVERLAY";
  cortexPb.GitCloneStrategy[cortexPb.GitCloneStrategy.CLONE] = "CLONE";
  cortexPb.GitCloneStrategySchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 12);
  cortexPb.CortexTrajectorySource = {
    UNSPECIFIED: 0,
    CASCADE_CLIENT: 1,
    EXPLAIN_PROBLEM: 2,
    REFACTOR_FUNCTION: 3,
    EVAL: 4,
    EVAL_TASK: 5,
    ASYNC_PRR: 6,
    ASYNC_CF: 7,
    ASYNC_SL: 8,
    ASYNC_PRD: 9,
    ASYNC_CM: 10,
    INTERACTIVE_CASCADE: 12,
    REPLAY: 13,
    SDK: 15,
    CLI: 17,
    JETBOX: 18,
    AGENT_API: 19,
    CIDER: 20,
    GEMINI_APP: 21,
    VSCODE: 22,
    VISUAL_STUDIO: 23,
    SUBAGENT: 16,
  };
  cortexPb.CortexTrajectorySource[cortexPb.CortexTrajectorySource.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.CortexTrajectorySource[cortexPb.CortexTrajectorySource.CASCADE_CLIENT] =
    "CASCADE_CLIENT";
  cortexPb.CortexTrajectorySource[cortexPb.CortexTrajectorySource.EXPLAIN_PROBLEM] =
    "EXPLAIN_PROBLEM";
  cortexPb.CortexTrajectorySource[cortexPb.CortexTrajectorySource.REFACTOR_FUNCTION] =
    "REFACTOR_FUNCTION";
  cortexPb.CortexTrajectorySource[cortexPb.CortexTrajectorySource.EVAL] = "EVAL";
  cortexPb.CortexTrajectorySource[cortexPb.CortexTrajectorySource.EVAL_TASK] = "EVAL_TASK";
  cortexPb.CortexTrajectorySource[cortexPb.CortexTrajectorySource.ASYNC_PRR] = "ASYNC_PRR";
  cortexPb.CortexTrajectorySource[cortexPb.CortexTrajectorySource.ASYNC_CF] = "ASYNC_CF";
  cortexPb.CortexTrajectorySource[cortexPb.CortexTrajectorySource.ASYNC_SL] = "ASYNC_SL";
  cortexPb.CortexTrajectorySource[cortexPb.CortexTrajectorySource.ASYNC_PRD] = "ASYNC_PRD";
  cortexPb.CortexTrajectorySource[cortexPb.CortexTrajectorySource.ASYNC_CM] = "ASYNC_CM";
  cortexPb.CortexTrajectorySource[cortexPb.CortexTrajectorySource.INTERACTIVE_CASCADE] =
    "INTERACTIVE_CASCADE";
  cortexPb.CortexTrajectorySource[cortexPb.CortexTrajectorySource.REPLAY] = "REPLAY";
  cortexPb.CortexTrajectorySource[cortexPb.CortexTrajectorySource.SDK] = "SDK";
  cortexPb.CortexTrajectorySource[cortexPb.CortexTrajectorySource.CLI] = "CLI";
  cortexPb.CortexTrajectorySource[cortexPb.CortexTrajectorySource.JETBOX] = "JETBOX";
  cortexPb.CortexTrajectorySource[cortexPb.CortexTrajectorySource.AGENT_API] = "AGENT_API";
  cortexPb.CortexTrajectorySource[cortexPb.CortexTrajectorySource.CIDER] = "CIDER";
  cortexPb.CortexTrajectorySource[cortexPb.CortexTrajectorySource.GEMINI_APP] = "GEMINI_APP";
  cortexPb.CortexTrajectorySource[cortexPb.CortexTrajectorySource.VSCODE] = "VSCODE";
  cortexPb.CortexTrajectorySource[cortexPb.CortexTrajectorySource.VISUAL_STUDIO] = "VISUAL_STUDIO";
  cortexPb.CortexTrajectorySource[cortexPb.CortexTrajectorySource.SUBAGENT] = "SUBAGENT";
  cortexPb.CortexTrajectorySourceSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    13
  );
  cortexPb.CortexTrajectoryType = {
    UNSPECIFIED: 0,
    USER_MAINLINE: 1,
    USER_GRANULAR: 2,
    SUPERCOMPLETE: 3,
    CASCADE: 4,
    CHECKPOINT: 6,
    APPLIER: 11,
    TOOL_CALL_PROPOSAL: 12,
    TRAJECTORY_CHOICE: 13,
    LLM_JUDGE: 14,
    BRAIN_UPDATE: 16,
    SIDE_QUESTION: 22,
    COMMIT_MESSAGE_GENERATION: 23,
    INTERACTIVE_CASCADE: 17,
    BROWSER: 20,
    KNOWLEDGE_GENERATION: 21,
  };
  cortexPb.CortexTrajectoryType[cortexPb.CortexTrajectoryType.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.CortexTrajectoryType[cortexPb.CortexTrajectoryType.USER_MAINLINE] = "USER_MAINLINE";
  cortexPb.CortexTrajectoryType[cortexPb.CortexTrajectoryType.USER_GRANULAR] = "USER_GRANULAR";
  cortexPb.CortexTrajectoryType[cortexPb.CortexTrajectoryType.SUPERCOMPLETE] = "SUPERCOMPLETE";
  cortexPb.CortexTrajectoryType[cortexPb.CortexTrajectoryType.CASCADE] = "CASCADE";
  cortexPb.CortexTrajectoryType[cortexPb.CortexTrajectoryType.CHECKPOINT] = "CHECKPOINT";
  cortexPb.CortexTrajectoryType[cortexPb.CortexTrajectoryType.APPLIER] = "APPLIER";
  cortexPb.CortexTrajectoryType[cortexPb.CortexTrajectoryType.TOOL_CALL_PROPOSAL] =
    "TOOL_CALL_PROPOSAL";
  cortexPb.CortexTrajectoryType[cortexPb.CortexTrajectoryType.TRAJECTORY_CHOICE] =
    "TRAJECTORY_CHOICE";
  cortexPb.CortexTrajectoryType[cortexPb.CortexTrajectoryType.LLM_JUDGE] = "LLM_JUDGE";
  cortexPb.CortexTrajectoryType[cortexPb.CortexTrajectoryType.BRAIN_UPDATE] = "BRAIN_UPDATE";
  cortexPb.CortexTrajectoryType[cortexPb.CortexTrajectoryType.SIDE_QUESTION] = "SIDE_QUESTION";
  cortexPb.CortexTrajectoryType[cortexPb.CortexTrajectoryType.COMMIT_MESSAGE_GENERATION] =
    "COMMIT_MESSAGE_GENERATION";
  cortexPb.CortexTrajectoryType[cortexPb.CortexTrajectoryType.INTERACTIVE_CASCADE] =
    "INTERACTIVE_CASCADE";
  cortexPb.CortexTrajectoryType[cortexPb.CortexTrajectoryType.BROWSER] = "BROWSER";
  cortexPb.CortexTrajectoryType[cortexPb.CortexTrajectoryType.KNOWLEDGE_GENERATION] =
    "KNOWLEDGE_GENERATION";
  cortexPb.CortexTrajectoryTypeSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    14
  );
  cortexPb.CortexTrajectoryReferenceType = {
    UNSPECIFIED: 0,
    PRUNE: 1,
    FORK: 2,
    BATTLE_MODE: 3,
    THOUGHT_REWRITE: 4,
    BATTLE_MODE_REFERENCE_BACKUP: 5,
    SUBAGENT_FORK: 6,
  };
  cortexPb.CortexTrajectoryReferenceType[cortexPb.CortexTrajectoryReferenceType.UNSPECIFIED] =
    "UNSPECIFIED";
  cortexPb.CortexTrajectoryReferenceType[cortexPb.CortexTrajectoryReferenceType.PRUNE] = "PRUNE";
  cortexPb.CortexTrajectoryReferenceType[cortexPb.CortexTrajectoryReferenceType.FORK] = "FORK";
  cortexPb.CortexTrajectoryReferenceType[cortexPb.CortexTrajectoryReferenceType.BATTLE_MODE] =
    "BATTLE_MODE";
  cortexPb.CortexTrajectoryReferenceType[cortexPb.CortexTrajectoryReferenceType.THOUGHT_REWRITE] =
    "THOUGHT_REWRITE";
  cortexPb.CortexTrajectoryReferenceType[
    cortexPb.CortexTrajectoryReferenceType.BATTLE_MODE_REFERENCE_BACKUP
  ] = "BATTLE_MODE_REFERENCE_BACKUP";
  cortexPb.CortexTrajectoryReferenceType[cortexPb.CortexTrajectoryReferenceType.SUBAGENT_FORK] =
    "SUBAGENT_FORK";
  cortexPb.CortexTrajectoryReferenceTypeSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    15
  );
  cortexPb.SensitivityLevel = {
    UNSPECIFIED: 0,
    STANDARD: 1,
    REDACTED: 2,
    RESTRICTED: 3,
  };
  cortexPb.SensitivityLevel[cortexPb.SensitivityLevel.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.SensitivityLevel[cortexPb.SensitivityLevel.STANDARD] = "STANDARD";
  cortexPb.SensitivityLevel[cortexPb.SensitivityLevel.REDACTED] = "REDACTED";
  cortexPb.SensitivityLevel[cortexPb.SensitivityLevel.RESTRICTED] = "RESTRICTED";
  cortexPb.SensitivityLevelSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 16);
  cortexPb.RetryReason = {
    UNSPECIFIED: 0,
    API_RETRYABLE: 1,
    MODEL_CORRECTABLE: 2,
    NON_RECOVERABLE: 3,
  };
  cortexPb.RetryReason[cortexPb.RetryReason.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.RetryReason[cortexPb.RetryReason.API_RETRYABLE] = "API_RETRYABLE";
  cortexPb.RetryReason[cortexPb.RetryReason.MODEL_CORRECTABLE] = "MODEL_CORRECTABLE";
  cortexPb.RetryReason[cortexPb.RetryReason.NON_RECOVERABLE] = "NON_RECOVERABLE";
  cortexPb.RetryReasonSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 17);
  cortexPb.TruncationReason = {
    UNSPECIFIED: 0,
    PROMPT_CACHE_TTL_EXPIRED: 1,
    MAX_TOKEN_LIMIT: 2,
  };
  cortexPb.TruncationReason[cortexPb.TruncationReason.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.TruncationReason[cortexPb.TruncationReason.PROMPT_CACHE_TTL_EXPIRED] =
    "PROMPT_CACHE_TTL_EXPIRED";
  cortexPb.TruncationReason[cortexPb.TruncationReason.MAX_TOKEN_LIMIT] = "MAX_TOKEN_LIMIT";
  cortexPb.TruncationReasonSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 18);
  cortexPb.CortexStepSource = {
    UNSPECIFIED: 0,
    MODEL: 2,
    USER_IMPLICIT: 3,
    USER_EXPLICIT: 4,
    SYSTEM: 5,
    SYSTEM_SDK: 6,
  };
  cortexPb.CortexStepSource[cortexPb.CortexStepSource.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.CortexStepSource[cortexPb.CortexStepSource.MODEL] = "MODEL";
  cortexPb.CortexStepSource[cortexPb.CortexStepSource.USER_IMPLICIT] = "USER_IMPLICIT";
  cortexPb.CortexStepSource[cortexPb.CortexStepSource.USER_EXPLICIT] = "USER_EXPLICIT";
  cortexPb.CortexStepSource[cortexPb.CortexStepSource.SYSTEM] = "SYSTEM";
  cortexPb.CortexStepSource[cortexPb.CortexStepSource.SYSTEM_SDK] = "SYSTEM_SDK";
  cortexPb.CortexStepSourceSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 19);
  cortexPb.CortexComponentSource = {
    UNSPECIFIED: 0,
    BUILTIN: 1,
    PROVIDER: 2,
    CUSTOMIZATION: 3,
  };
  cortexPb.CortexComponentSource[cortexPb.CortexComponentSource.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.CortexComponentSource[cortexPb.CortexComponentSource.BUILTIN] = "BUILTIN";
  cortexPb.CortexComponentSource[cortexPb.CortexComponentSource.PROVIDER] = "PROVIDER";
  cortexPb.CortexComponentSource[cortexPb.CortexComponentSource.CUSTOMIZATION] = "CUSTOMIZATION";
  cortexPb.CortexComponentSourceSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    20
  );
  cortexPb.CortexStepCreditReason = {
    UNSPECIFIED: 0,
    LINT_FIXING_DISCOUNT: 1,
  };
  cortexPb.CortexStepCreditReason[cortexPb.CortexStepCreditReason.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.CortexStepCreditReason[cortexPb.CortexStepCreditReason.LINT_FIXING_DISCOUNT] =
    "LINT_FIXING_DISCOUNT";
  cortexPb.CortexStepCreditReasonSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    21
  );
  cortexPb.ExecutionAsyncLevel = {
    UNSPECIFIED: 0,
    INVOCATION_BLOCKING: 1,
    EXECUTOR_BLOCKING: 2,
    FULL_ASYNC: 3,
  };
  cortexPb.ExecutionAsyncLevel[cortexPb.ExecutionAsyncLevel.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.ExecutionAsyncLevel[cortexPb.ExecutionAsyncLevel.INVOCATION_BLOCKING] =
    "INVOCATION_BLOCKING";
  cortexPb.ExecutionAsyncLevel[cortexPb.ExecutionAsyncLevel.EXECUTOR_BLOCKING] =
    "EXECUTOR_BLOCKING";
  cortexPb.ExecutionAsyncLevel[cortexPb.ExecutionAsyncLevel.FULL_ASYNC] = "FULL_ASYNC";
  cortexPb.ExecutionAsyncLevelSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    22
  );
  cortexPb.CortexStepStatus = {
    UNSPECIFIED: 0,
    GENERATING: 8,
    QUEUED: 11,
    PENDING: 1,
    RUNNING: 2,
    WAITING: 9,
    DONE: 3,
    INVALID: 4,
    CLEARED: 5,
    CANCELED: 6,
    ERROR: 7,
    INTERRUPTED: 12,
  };
  cortexPb.CortexStepStatus[cortexPb.CortexStepStatus.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.CortexStepStatus[cortexPb.CortexStepStatus.GENERATING] = "GENERATING";
  cortexPb.CortexStepStatus[cortexPb.CortexStepStatus.QUEUED] = "QUEUED";
  cortexPb.CortexStepStatus[cortexPb.CortexStepStatus.PENDING] = "PENDING";
  cortexPb.CortexStepStatus[cortexPb.CortexStepStatus.RUNNING] = "RUNNING";
  cortexPb.CortexStepStatus[cortexPb.CortexStepStatus.WAITING] = "WAITING";
  cortexPb.CortexStepStatus[cortexPb.CortexStepStatus.DONE] = "DONE";
  cortexPb.CortexStepStatus[cortexPb.CortexStepStatus.INVALID] = "INVALID";
  cortexPb.CortexStepStatus[cortexPb.CortexStepStatus.CLEARED] = "CLEARED";
  cortexPb.CortexStepStatus[cortexPb.CortexStepStatus.CANCELED] = "CANCELED";
  cortexPb.CortexStepStatus[cortexPb.CortexStepStatus.ERROR] = "ERROR";
  cortexPb.CortexStepStatus[cortexPb.CortexStepStatus.INTERRUPTED] = "INTERRUPTED";
  cortexPb.CortexStepStatusSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 23);
  cortexPb.CascadeRunStatus = {
    UNSPECIFIED: 0,
    IDLE: 1,
    RUNNING: 2,
    CANCELING: 3,
    BUSY: 4,
  };
  cortexPb.CascadeRunStatus[cortexPb.CascadeRunStatus.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.CascadeRunStatus[cortexPb.CascadeRunStatus.IDLE] = "IDLE";
  cortexPb.CascadeRunStatus[cortexPb.CascadeRunStatus.RUNNING] = "RUNNING";
  cortexPb.CascadeRunStatus[cortexPb.CascadeRunStatus.CANCELING] = "CANCELING";
  cortexPb.CascadeRunStatus[cortexPb.CascadeRunStatus.BUSY] = "BUSY";
  cortexPb.CascadeRunStatusSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 24);
  cortexPb.BrainFilterStrategy = {
    UNSPECIFIED: 0,
    NO_SYSTEM_INJECTED_STEPS: 1,
    NO_MEMORIES: 2,
  };
  cortexPb.BrainFilterStrategy[cortexPb.BrainFilterStrategy.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.BrainFilterStrategy[cortexPb.BrainFilterStrategy.NO_SYSTEM_INJECTED_STEPS] =
    "NO_SYSTEM_INJECTED_STEPS";
  cortexPb.BrainFilterStrategy[cortexPb.BrainFilterStrategy.NO_MEMORIES] = "NO_MEMORIES";
  cortexPb.BrainFilterStrategySchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    25
  );
  cortexPb.SectionOverrideMode = {
    UNSPECIFIED: 0,
    OVERRIDE: 1,
    APPEND: 2,
    PREPEND: 3,
  };
  cortexPb.SectionOverrideMode[cortexPb.SectionOverrideMode.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.SectionOverrideMode[cortexPb.SectionOverrideMode.OVERRIDE] = "OVERRIDE";
  cortexPb.SectionOverrideMode[cortexPb.SectionOverrideMode.APPEND] = "APPEND";
  cortexPb.SectionOverrideMode[cortexPb.SectionOverrideMode.PREPEND] = "PREPEND";
  cortexPb.SectionOverrideModeSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    26
  );
  cortexPb.AgentMode = {
    UNSPECIFIED: 0,
    PLANNING: 1,
    EXECUTION: 2,
    VERIFICATION: 3,
  };
  cortexPb.AgentMode[cortexPb.AgentMode.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.AgentMode[cortexPb.AgentMode.PLANNING] = "PLANNING";
  cortexPb.AgentMode[cortexPb.AgentMode.EXECUTION] = "EXECUTION";
  cortexPb.AgentMode[cortexPb.AgentMode.VERIFICATION] = "VERIFICATION";
  cortexPb.AgentModeSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 27);
  cortexPb.ReplaceToolVariant = {
    UNSPECIFIED: 0,
    REPLACEMENT_CHUNK: 1,
    SEARCH_REPLACE: 2,
    APPLY_PATCH: 3,
    SINGLE_MULTI: 4,
  };
  cortexPb.ReplaceToolVariant[cortexPb.ReplaceToolVariant.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.ReplaceToolVariant[cortexPb.ReplaceToolVariant.REPLACEMENT_CHUNK] = "REPLACEMENT_CHUNK";
  cortexPb.ReplaceToolVariant[cortexPb.ReplaceToolVariant.SEARCH_REPLACE] = "SEARCH_REPLACE";
  cortexPb.ReplaceToolVariant[cortexPb.ReplaceToolVariant.APPLY_PATCH] = "APPLY_PATCH";
  cortexPb.ReplaceToolVariant[cortexPb.ReplaceToolVariant.SINGLE_MULTI] = "SINGLE_MULTI";
  cortexPb.ReplaceToolVariantSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    28
  );
  cortexPb.BrowserSubagentMode = {
    UNSPECIFIED: 0,
    MAIN_AGENT_ONLY: 1,
    SUBAGENT_PRIMARILY: 2,
    BOTH_AGENTS: 3,
    SUBAGENT_ONLY: 4,
  };
  cortexPb.BrowserSubagentMode[cortexPb.BrowserSubagentMode.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.BrowserSubagentMode[cortexPb.BrowserSubagentMode.MAIN_AGENT_ONLY] = "MAIN_AGENT_ONLY";
  cortexPb.BrowserSubagentMode[cortexPb.BrowserSubagentMode.SUBAGENT_PRIMARILY] =
    "SUBAGENT_PRIMARILY";
  cortexPb.BrowserSubagentMode[cortexPb.BrowserSubagentMode.BOTH_AGENTS] = "BOTH_AGENTS";
  cortexPb.BrowserSubagentMode[cortexPb.BrowserSubagentMode.SUBAGENT_ONLY] = "SUBAGENT_ONLY";
  cortexPb.BrowserSubagentModeSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    29
  );
  cortexPb.BrowserToolSetMode = {
    UNSPECIFIED: 0,
    ALL_TOOLS: 1,
    PIXEL_ONLY: 2,
    ALL_INPUT_PIXEL_OUTPUT: 3,
  };
  cortexPb.BrowserToolSetMode[cortexPb.BrowserToolSetMode.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.BrowserToolSetMode[cortexPb.BrowserToolSetMode.ALL_TOOLS] = "ALL_TOOLS";
  cortexPb.BrowserToolSetMode[cortexPb.BrowserToolSetMode.PIXEL_ONLY] = "PIXEL_ONLY";
  cortexPb.BrowserToolSetMode[cortexPb.BrowserToolSetMode.ALL_INPUT_PIXEL_OUTPUT] =
    "ALL_INPUT_PIXEL_OUTPUT";
  cortexPb.BrowserToolSetModeSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    30
  );
  cortexPb.AutoInteractionBehavior = {
    UNSPECIFIED: 0,
    ALLOW_ALL: 1,
    DENY_ALL: 2,
  };
  cortexPb.AutoInteractionBehavior[cortexPb.AutoInteractionBehavior.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.AutoInteractionBehavior[cortexPb.AutoInteractionBehavior.ALLOW_ALL] = "ALLOW_ALL";
  cortexPb.AutoInteractionBehavior[cortexPb.AutoInteractionBehavior.DENY_ALL] = "DENY_ALL";
  cortexPb.AutoInteractionBehaviorSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    31
  );
  cortexPb.AgentSurface = {
    UNSPECIFIED: 0,
    BASELINE: 1,
    CLI: 2,
    HUB: 3,
  };
  cortexPb.AgentSurface[cortexPb.AgentSurface.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.AgentSurface[cortexPb.AgentSurface.BASELINE] = "BASELINE";
  cortexPb.AgentSurface[cortexPb.AgentSurface.CLI] = "CLI";
  cortexPb.AgentSurface[cortexPb.AgentSurface.HUB] = "HUB";
  cortexPb.AgentSurfaceSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 32);
  cortexPb.BrowserActionWaitingReason = {
    UNSPECIFIED: 0,
    PAGE_ACCESS: 1,
    ACTION_PERMISSION: 2,
    PAGE_ACCESS_AND_ACTION_PERMISSION: 3,
  };
  cortexPb.BrowserActionWaitingReason[cortexPb.BrowserActionWaitingReason.UNSPECIFIED] =
    "UNSPECIFIED";
  cortexPb.BrowserActionWaitingReason[cortexPb.BrowserActionWaitingReason.PAGE_ACCESS] =
    "PAGE_ACCESS";
  cortexPb.BrowserActionWaitingReason[cortexPb.BrowserActionWaitingReason.ACTION_PERMISSION] =
    "ACTION_PERMISSION";
  cortexPb.BrowserActionWaitingReason[
    cortexPb.BrowserActionWaitingReason.PAGE_ACCESS_AND_ACTION_PERMISSION
  ] = "PAGE_ACCESS_AND_ACTION_PERMISSION";
  cortexPb.BrowserActionWaitingReasonSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    33
  );
  cortexPb.PermissionScope = {
    UNSPECIFIED: 0,
    ONCE: 1,
    CONVERSATION: 2,
    WORKSPACE: 3,
    GLOBAL: 4,
    PROJECT: 5,
  };
  cortexPb.PermissionScope[cortexPb.PermissionScope.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.PermissionScope[cortexPb.PermissionScope.ONCE] = "ONCE";
  cortexPb.PermissionScope[cortexPb.PermissionScope.CONVERSATION] = "CONVERSATION";
  cortexPb.PermissionScope[cortexPb.PermissionScope.WORKSPACE] = "WORKSPACE";
  cortexPb.PermissionScope[cortexPb.PermissionScope.GLOBAL] = "GLOBAL";
  cortexPb.PermissionScope[cortexPb.PermissionScope.PROJECT] = "PROJECT";
  cortexPb.PermissionScopeSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 34);
  cortexPb.CortexStepType = {
    UNSPECIFIED: 0,
    DUMMY: 1,
    FINISH: 2,
    MQUERY: 4,
    CODE_ACTION: 5,
    GIT_COMMIT: 6,
    GREP_SEARCH: 7,
    VIEW_CODE_ITEM: 13,
    ERROR_MESSAGE: 17,
    RUN_COMMAND: 21,
    FIND: 25,
    SUGGESTED_RESPONSES: 27,
    COMMAND_STATUS: 28,
    READ_URL_CONTENT: 31,
    VIEW_CONTENT_CHUNK: 32,
    SEARCH_WEB: 33,
    MCP_TOOL: 38,
    CLIPBOARD: 45,
    VIEW_FILE_OUTLINE: 47,
    LIST_RESOURCES: 51,
    READ_RESOURCE: 52,
    LINT_DIFF: 53,
    RUN_EXTENSION_CODE: 57,
    TRAJECTORY_SEARCH: 60,
    READ_TERMINAL: 65,
    CODE_SEARCH: 73,
    NOTIFY_USER: 82,
    CODE_ACKNOWLEDGEMENT: 83,
    INTERNAL_SEARCH: 84,
    GENERATE_IMAGE: 91,
    CONVERSATION_HISTORY: 98,
    KNOWLEDGE_ARTIFACTS: 99,
    SEND_COMMAND_INPUT: 100,
    SYSTEM_MESSAGE: 101,
    WAIT: 102,
    KI_INSERTION: 116,
    INVOKE_SUBAGENT: 127,
    GENERIC: 132,
    RPC_ACTION: 136,
    ASK_QUESTION: 138,
    DIRECTORY_RULES: 139,
    TOOL_SEARCH: 140,
    USER_INPUT: 14,
    PLANNER_RESPONSE: 15,
    VIEW_FILE: 8,
    LIST_DIRECTORY: 9,
    CHECKPOINT: 23,
    FILE_CHANGE: 86,
    DELETE_DIRECTORY: 92,
    MOVE: 87,
    EPHEMERAL_MESSAGE: 90,
    COMPILE_APPLET: 93,
    INSTALL_APPLET_DEPENDENCIES: 94,
    INSTALL_APPLET_PACKAGE: 95,
    RESTART_DEV_SERVER: 110,
    SHELL_EXEC: 112,
    LINT_APPLET: 114,
    WRITE_BLOB: 128,
    SET_UP_FIREBASE: 108,
    DEPLOY_FIREBASE: 111,
    SET_UP_CLOUD_SQL: 133,
    CLOUD_SQL_UPDATE_SCHEMA: 135,
    CLOUD_SQL_EXECUTE_SQL: 137,
    AGENCY_TOOL_CALL: 103,
    CIDER_AGENT_DUMMY: 104,
    BUILD_CLEANER: 105,
    EDIT_NOTEBOOK: 126,
    READ_NOTEBOOK: 129,
    EXECUTE_NOTEBOOK: 134,
    PROPOSE_AI_COMMENTS: 130,
    START_CODE_REVIEW: 131,
    BLAZE_BUILD_TARGETS: 106,
    BLAZE_TEST_TARGETS: 107,
    MOMA: 109,
    RETRIEVE_CONTENT: 117,
    CRITIQUE: 118,
    FINDINGS: 119,
    PLAN_INPUT: 3,
    COMPILE: 10,
    PROPOSE_CODE: 24,
    MEMORY: 29,
    RETRIEVE_MEMORY: 34,
    MANAGER_FEEDBACK: 39,
    TOOL_CALL_PROPOSAL: 40,
    TOOL_CALL_CHOICE: 41,
    TRAJECTORY_CHOICE: 42,
    POST_PR_REVIEW: 49,
    FIND_ALL_REFERENCES: 54,
    BRAIN_UPDATE: 55,
    OPEN_BROWSER_URL: 56,
    PROPOSAL_FEEDBACK: 59,
    EXECUTE_BROWSER_JAVASCRIPT: 61,
    LIST_BROWSER_PAGES: 62,
    CAPTURE_BROWSER_SCREENSHOT: 63,
    CLICK_BROWSER_PIXEL: 64,
    CAPTURE_BROWSER_CONSOLE_LOGS: 66,
    READ_BROWSER_PAGE: 67,
    BROWSER_GET_DOM: 68,
    BROWSER_INPUT: 74,
    BROWSER_MOVE_MOUSE: 75,
    BROWSER_SELECT_OPTION: 76,
    BROWSER_SCROLL_UP: 77,
    BROWSER_SCROLL_DOWN: 78,
    BROWSER_CLICK_ELEMENT: 79,
    BROWSER_PRESS_KEY: 80,
    TASK_BOUNDARY: 81,
    BROWSER_SUBAGENT: 85,
    BROWSER_SCROLL: 88,
    KNOWLEDGE_GENERATION: 89,
    BROWSER_RESIZE_WINDOW: 96,
    BROWSER_DRAG_PIXEL_TO_PIXEL: 97,
    BROWSER_MOUSE_WHEEL: 113,
    BROWSER_MOUSE_UP: 120,
    BROWSER_MOUSE_DOWN: 121,
    WORKSPACE_API: 122,
    BROWSER_LIST_NETWORK_REQUESTS: 123,
    BROWSER_GET_NETWORK_REQUEST: 124,
    BROWSER_REFRESH_PAGE: 125,
  };
  cortexPb.CortexStepType[cortexPb.CortexStepType.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.CortexStepType[cortexPb.CortexStepType.DUMMY] = "DUMMY";
  cortexPb.CortexStepType[cortexPb.CortexStepType.FINISH] = "FINISH";
  cortexPb.CortexStepType[cortexPb.CortexStepType.MQUERY] = "MQUERY";
  cortexPb.CortexStepType[cortexPb.CortexStepType.CODE_ACTION] = "CODE_ACTION";
  cortexPb.CortexStepType[cortexPb.CortexStepType.GIT_COMMIT] = "GIT_COMMIT";
  cortexPb.CortexStepType[cortexPb.CortexStepType.GREP_SEARCH] = "GREP_SEARCH";
  cortexPb.CortexStepType[cortexPb.CortexStepType.VIEW_CODE_ITEM] = "VIEW_CODE_ITEM";
  cortexPb.CortexStepType[cortexPb.CortexStepType.ERROR_MESSAGE] = "ERROR_MESSAGE";
  cortexPb.CortexStepType[cortexPb.CortexStepType.RUN_COMMAND] = "RUN_COMMAND";
  cortexPb.CortexStepType[cortexPb.CortexStepType.FIND] = "FIND";
  cortexPb.CortexStepType[cortexPb.CortexStepType.SUGGESTED_RESPONSES] = "SUGGESTED_RESPONSES";
  cortexPb.CortexStepType[cortexPb.CortexStepType.COMMAND_STATUS] = "COMMAND_STATUS";
  cortexPb.CortexStepType[cortexPb.CortexStepType.READ_URL_CONTENT] = "READ_URL_CONTENT";
  cortexPb.CortexStepType[cortexPb.CortexStepType.VIEW_CONTENT_CHUNK] = "VIEW_CONTENT_CHUNK";
  cortexPb.CortexStepType[cortexPb.CortexStepType.SEARCH_WEB] = "SEARCH_WEB";
  cortexPb.CortexStepType[cortexPb.CortexStepType.MCP_TOOL] = "MCP_TOOL";
  cortexPb.CortexStepType[cortexPb.CortexStepType.CLIPBOARD] = "CLIPBOARD";
  cortexPb.CortexStepType[cortexPb.CortexStepType.VIEW_FILE_OUTLINE] = "VIEW_FILE_OUTLINE";
  cortexPb.CortexStepType[cortexPb.CortexStepType.LIST_RESOURCES] = "LIST_RESOURCES";
  cortexPb.CortexStepType[cortexPb.CortexStepType.READ_RESOURCE] = "READ_RESOURCE";
  cortexPb.CortexStepType[cortexPb.CortexStepType.LINT_DIFF] = "LINT_DIFF";
  cortexPb.CortexStepType[cortexPb.CortexStepType.RUN_EXTENSION_CODE] = "RUN_EXTENSION_CODE";
  cortexPb.CortexStepType[cortexPb.CortexStepType.TRAJECTORY_SEARCH] = "TRAJECTORY_SEARCH";
  cortexPb.CortexStepType[cortexPb.CortexStepType.READ_TERMINAL] = "READ_TERMINAL";
  cortexPb.CortexStepType[cortexPb.CortexStepType.CODE_SEARCH] = "CODE_SEARCH";
  cortexPb.CortexStepType[cortexPb.CortexStepType.NOTIFY_USER] = "NOTIFY_USER";
  cortexPb.CortexStepType[cortexPb.CortexStepType.CODE_ACKNOWLEDGEMENT] = "CODE_ACKNOWLEDGEMENT";
  cortexPb.CortexStepType[cortexPb.CortexStepType.INTERNAL_SEARCH] = "INTERNAL_SEARCH";
  cortexPb.CortexStepType[cortexPb.CortexStepType.GENERATE_IMAGE] = "GENERATE_IMAGE";
  cortexPb.CortexStepType[cortexPb.CortexStepType.CONVERSATION_HISTORY] = "CONVERSATION_HISTORY";
  cortexPb.CortexStepType[cortexPb.CortexStepType.KNOWLEDGE_ARTIFACTS] = "KNOWLEDGE_ARTIFACTS";
  cortexPb.CortexStepType[cortexPb.CortexStepType.SEND_COMMAND_INPUT] = "SEND_COMMAND_INPUT";
  cortexPb.CortexStepType[cortexPb.CortexStepType.SYSTEM_MESSAGE] = "SYSTEM_MESSAGE";
  cortexPb.CortexStepType[cortexPb.CortexStepType.WAIT] = "WAIT";
  cortexPb.CortexStepType[cortexPb.CortexStepType.KI_INSERTION] = "KI_INSERTION";
  cortexPb.CortexStepType[cortexPb.CortexStepType.INVOKE_SUBAGENT] = "INVOKE_SUBAGENT";
  cortexPb.CortexStepType[cortexPb.CortexStepType.GENERIC] = "GENERIC";
  cortexPb.CortexStepType[cortexPb.CortexStepType.RPC_ACTION] = "RPC_ACTION";
  cortexPb.CortexStepType[cortexPb.CortexStepType.ASK_QUESTION] = "ASK_QUESTION";
  cortexPb.CortexStepType[cortexPb.CortexStepType.DIRECTORY_RULES] = "DIRECTORY_RULES";
  cortexPb.CortexStepType[cortexPb.CortexStepType.TOOL_SEARCH] = "TOOL_SEARCH";
  cortexPb.CortexStepType[cortexPb.CortexStepType.USER_INPUT] = "USER_INPUT";
  cortexPb.CortexStepType[cortexPb.CortexStepType.PLANNER_RESPONSE] = "PLANNER_RESPONSE";
  cortexPb.CortexStepType[cortexPb.CortexStepType.VIEW_FILE] = "VIEW_FILE";
  cortexPb.CortexStepType[cortexPb.CortexStepType.LIST_DIRECTORY] = "LIST_DIRECTORY";
  cortexPb.CortexStepType[cortexPb.CortexStepType.CHECKPOINT] = "CHECKPOINT";
  cortexPb.CortexStepType[cortexPb.CortexStepType.FILE_CHANGE] = "FILE_CHANGE";
  cortexPb.CortexStepType[cortexPb.CortexStepType.DELETE_DIRECTORY] = "DELETE_DIRECTORY";
  cortexPb.CortexStepType[cortexPb.CortexStepType.MOVE] = "MOVE";
  cortexPb.CortexStepType[cortexPb.CortexStepType.EPHEMERAL_MESSAGE] = "EPHEMERAL_MESSAGE";
  cortexPb.CortexStepType[cortexPb.CortexStepType.COMPILE_APPLET] = "COMPILE_APPLET";
  cortexPb.CortexStepType[cortexPb.CortexStepType.INSTALL_APPLET_DEPENDENCIES] =
    "INSTALL_APPLET_DEPENDENCIES";
  cortexPb.CortexStepType[cortexPb.CortexStepType.INSTALL_APPLET_PACKAGE] =
    "INSTALL_APPLET_PACKAGE";
  cortexPb.CortexStepType[cortexPb.CortexStepType.RESTART_DEV_SERVER] = "RESTART_DEV_SERVER";
  cortexPb.CortexStepType[cortexPb.CortexStepType.SHELL_EXEC] = "SHELL_EXEC";
  cortexPb.CortexStepType[cortexPb.CortexStepType.LINT_APPLET] = "LINT_APPLET";
  cortexPb.CortexStepType[cortexPb.CortexStepType.WRITE_BLOB] = "WRITE_BLOB";
  cortexPb.CortexStepType[cortexPb.CortexStepType.SET_UP_FIREBASE] = "SET_UP_FIREBASE";
  cortexPb.CortexStepType[cortexPb.CortexStepType.DEPLOY_FIREBASE] = "DEPLOY_FIREBASE";
  cortexPb.CortexStepType[cortexPb.CortexStepType.SET_UP_CLOUD_SQL] = "SET_UP_CLOUD_SQL";
  cortexPb.CortexStepType[cortexPb.CortexStepType.CLOUD_SQL_UPDATE_SCHEMA] =
    "CLOUD_SQL_UPDATE_SCHEMA";
  cortexPb.CortexStepType[cortexPb.CortexStepType.CLOUD_SQL_EXECUTE_SQL] = "CLOUD_SQL_EXECUTE_SQL";
  cortexPb.CortexStepType[cortexPb.CortexStepType.AGENCY_TOOL_CALL] = "AGENCY_TOOL_CALL";
  cortexPb.CortexStepType[cortexPb.CortexStepType.CIDER_AGENT_DUMMY] = "CIDER_AGENT_DUMMY";
  cortexPb.CortexStepType[cortexPb.CortexStepType.BUILD_CLEANER] = "BUILD_CLEANER";
  cortexPb.CortexStepType[cortexPb.CortexStepType.EDIT_NOTEBOOK] = "EDIT_NOTEBOOK";
  cortexPb.CortexStepType[cortexPb.CortexStepType.READ_NOTEBOOK] = "READ_NOTEBOOK";
  cortexPb.CortexStepType[cortexPb.CortexStepType.EXECUTE_NOTEBOOK] = "EXECUTE_NOTEBOOK";
  cortexPb.CortexStepType[cortexPb.CortexStepType.PROPOSE_AI_COMMENTS] = "PROPOSE_AI_COMMENTS";
  cortexPb.CortexStepType[cortexPb.CortexStepType.START_CODE_REVIEW] = "START_CODE_REVIEW";
  cortexPb.CortexStepType[cortexPb.CortexStepType.BLAZE_BUILD_TARGETS] = "BLAZE_BUILD_TARGETS";
  cortexPb.CortexStepType[cortexPb.CortexStepType.BLAZE_TEST_TARGETS] = "BLAZE_TEST_TARGETS";
  cortexPb.CortexStepType[cortexPb.CortexStepType.MOMA] = "MOMA";
  cortexPb.CortexStepType[cortexPb.CortexStepType.RETRIEVE_CONTENT] = "RETRIEVE_CONTENT";
  cortexPb.CortexStepType[cortexPb.CortexStepType.CRITIQUE] = "CRITIQUE";
  cortexPb.CortexStepType[cortexPb.CortexStepType.FINDINGS] = "FINDINGS";
  cortexPb.CortexStepType[cortexPb.CortexStepType.PLAN_INPUT] = "PLAN_INPUT";
  cortexPb.CortexStepType[cortexPb.CortexStepType.COMPILE] = "COMPILE";
  cortexPb.CortexStepType[cortexPb.CortexStepType.PROPOSE_CODE] = "PROPOSE_CODE";
  cortexPb.CortexStepType[cortexPb.CortexStepType.MEMORY] = "MEMORY";
  cortexPb.CortexStepType[cortexPb.CortexStepType.RETRIEVE_MEMORY] = "RETRIEVE_MEMORY";
  cortexPb.CortexStepType[cortexPb.CortexStepType.MANAGER_FEEDBACK] = "MANAGER_FEEDBACK";
  cortexPb.CortexStepType[cortexPb.CortexStepType.TOOL_CALL_PROPOSAL] = "TOOL_CALL_PROPOSAL";
  cortexPb.CortexStepType[cortexPb.CortexStepType.TOOL_CALL_CHOICE] = "TOOL_CALL_CHOICE";
  cortexPb.CortexStepType[cortexPb.CortexStepType.TRAJECTORY_CHOICE] = "TRAJECTORY_CHOICE";
  cortexPb.CortexStepType[cortexPb.CortexStepType.POST_PR_REVIEW] = "POST_PR_REVIEW";
  cortexPb.CortexStepType[cortexPb.CortexStepType.FIND_ALL_REFERENCES] = "FIND_ALL_REFERENCES";
  cortexPb.CortexStepType[cortexPb.CortexStepType.BRAIN_UPDATE] = "BRAIN_UPDATE";
  cortexPb.CortexStepType[cortexPb.CortexStepType.OPEN_BROWSER_URL] = "OPEN_BROWSER_URL";
  cortexPb.CortexStepType[cortexPb.CortexStepType.PROPOSAL_FEEDBACK] = "PROPOSAL_FEEDBACK";
  cortexPb.CortexStepType[cortexPb.CortexStepType.EXECUTE_BROWSER_JAVASCRIPT] =
    "EXECUTE_BROWSER_JAVASCRIPT";
  cortexPb.CortexStepType[cortexPb.CortexStepType.LIST_BROWSER_PAGES] = "LIST_BROWSER_PAGES";
  cortexPb.CortexStepType[cortexPb.CortexStepType.CAPTURE_BROWSER_SCREENSHOT] =
    "CAPTURE_BROWSER_SCREENSHOT";
  cortexPb.CortexStepType[cortexPb.CortexStepType.CLICK_BROWSER_PIXEL] = "CLICK_BROWSER_PIXEL";
  cortexPb.CortexStepType[cortexPb.CortexStepType.CAPTURE_BROWSER_CONSOLE_LOGS] =
    "CAPTURE_BROWSER_CONSOLE_LOGS";
  cortexPb.CortexStepType[cortexPb.CortexStepType.READ_BROWSER_PAGE] = "READ_BROWSER_PAGE";
  cortexPb.CortexStepType[cortexPb.CortexStepType.BROWSER_GET_DOM] = "BROWSER_GET_DOM";
  cortexPb.CortexStepType[cortexPb.CortexStepType.BROWSER_INPUT] = "BROWSER_INPUT";
  cortexPb.CortexStepType[cortexPb.CortexStepType.BROWSER_MOVE_MOUSE] = "BROWSER_MOVE_MOUSE";
  cortexPb.CortexStepType[cortexPb.CortexStepType.BROWSER_SELECT_OPTION] = "BROWSER_SELECT_OPTION";
  cortexPb.CortexStepType[cortexPb.CortexStepType.BROWSER_SCROLL_UP] = "BROWSER_SCROLL_UP";
  cortexPb.CortexStepType[cortexPb.CortexStepType.BROWSER_SCROLL_DOWN] = "BROWSER_SCROLL_DOWN";
  cortexPb.CortexStepType[cortexPb.CortexStepType.BROWSER_CLICK_ELEMENT] = "BROWSER_CLICK_ELEMENT";
  cortexPb.CortexStepType[cortexPb.CortexStepType.BROWSER_PRESS_KEY] = "BROWSER_PRESS_KEY";
  cortexPb.CortexStepType[cortexPb.CortexStepType.TASK_BOUNDARY] = "TASK_BOUNDARY";
  cortexPb.CortexStepType[cortexPb.CortexStepType.BROWSER_SUBAGENT] = "BROWSER_SUBAGENT";
  cortexPb.CortexStepType[cortexPb.CortexStepType.BROWSER_SCROLL] = "BROWSER_SCROLL";
  cortexPb.CortexStepType[cortexPb.CortexStepType.KNOWLEDGE_GENERATION] = "KNOWLEDGE_GENERATION";
  cortexPb.CortexStepType[cortexPb.CortexStepType.BROWSER_RESIZE_WINDOW] = "BROWSER_RESIZE_WINDOW";
  cortexPb.CortexStepType[cortexPb.CortexStepType.BROWSER_DRAG_PIXEL_TO_PIXEL] =
    "BROWSER_DRAG_PIXEL_TO_PIXEL";
  cortexPb.CortexStepType[cortexPb.CortexStepType.BROWSER_MOUSE_WHEEL] = "BROWSER_MOUSE_WHEEL";
  cortexPb.CortexStepType[cortexPb.CortexStepType.BROWSER_MOUSE_UP] = "BROWSER_MOUSE_UP";
  cortexPb.CortexStepType[cortexPb.CortexStepType.BROWSER_MOUSE_DOWN] = "BROWSER_MOUSE_DOWN";
  cortexPb.CortexStepType[cortexPb.CortexStepType.WORKSPACE_API] = "WORKSPACE_API";
  cortexPb.CortexStepType[cortexPb.CortexStepType.BROWSER_LIST_NETWORK_REQUESTS] =
    "BROWSER_LIST_NETWORK_REQUESTS";
  cortexPb.CortexStepType[cortexPb.CortexStepType.BROWSER_GET_NETWORK_REQUEST] =
    "BROWSER_GET_NETWORK_REQUEST";
  cortexPb.CortexStepType[cortexPb.CortexStepType.BROWSER_REFRESH_PAGE] = "BROWSER_REFRESH_PAGE";
  cortexPb.CortexStepTypeSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 35);
  cortexPb.CheckpointType = {
    UNSPECIFIED: 0,
  };
  cortexPb.CheckpointType[cortexPb.CheckpointType.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.CheckpointTypeSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 36);
  cortexPb.CheckpointStrategy = {
    UNSPECIFIED: 0,
    SAME_MODEL: 1,
    SINGLE_PROMPT: 2,
    CHECKPOINT_MODEL: 3,
  };
  cortexPb.CheckpointStrategy[cortexPb.CheckpointStrategy.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.CheckpointStrategy[cortexPb.CheckpointStrategy.SAME_MODEL] = "SAME_MODEL";
  cortexPb.CheckpointStrategy[cortexPb.CheckpointStrategy.SINGLE_PROMPT] = "SINGLE_PROMPT";
  cortexPb.CheckpointStrategy[cortexPb.CheckpointStrategy.CHECKPOINT_MODEL] = "CHECKPOINT_MODEL";
  cortexPb.CheckpointStrategySchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    37
  );
  cortexPb.SemanticCodebaseSearchType = {
    UNSPECIFIED: 0,
    MQUERY: 1,
    VECTOR_INDEX: 2,
  };
  cortexPb.SemanticCodebaseSearchType[cortexPb.SemanticCodebaseSearchType.UNSPECIFIED] =
    "UNSPECIFIED";
  cortexPb.SemanticCodebaseSearchType[cortexPb.SemanticCodebaseSearchType.MQUERY] = "MQUERY";
  cortexPb.SemanticCodebaseSearchType[cortexPb.SemanticCodebaseSearchType.VECTOR_INDEX] =
    "VECTOR_INDEX";
  cortexPb.SemanticCodebaseSearchTypeSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    38
  );
  cortexPb.AcknowledgementType = {
    UNSPECIFIED: 0,
    ACCEPT: 1,
    REJECT: 2,
    STALE: 3,
    CLEARED: 4,
  };
  cortexPb.AcknowledgementType[cortexPb.AcknowledgementType.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.AcknowledgementType[cortexPb.AcknowledgementType.ACCEPT] = "ACCEPT";
  cortexPb.AcknowledgementType[cortexPb.AcknowledgementType.REJECT] = "REJECT";
  cortexPb.AcknowledgementType[cortexPb.AcknowledgementType.STALE] = "STALE";
  cortexPb.AcknowledgementType[cortexPb.AcknowledgementType.CLEARED] = "CLEARED";
  cortexPb.AcknowledgementTypeSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    39
  );
  cortexPb.CodeHeuristicFailure = {
    UNSPECIFIED: 0,
    LAZY_COMMENT: 1,
    DELETED_LINES: 2,
  };
  cortexPb.CodeHeuristicFailure[cortexPb.CodeHeuristicFailure.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.CodeHeuristicFailure[cortexPb.CodeHeuristicFailure.LAZY_COMMENT] = "LAZY_COMMENT";
  cortexPb.CodeHeuristicFailure[cortexPb.CodeHeuristicFailure.DELETED_LINES] = "DELETED_LINES";
  cortexPb.CodeHeuristicFailureSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    40
  );
  cortexPb.FileChangeType = {
    UNSPECIFIED: 0,
    CREATE: 1,
    EDIT: 2,
    DELETE: 3,
  };
  cortexPb.FileChangeType[cortexPb.FileChangeType.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.FileChangeType[cortexPb.FileChangeType.CREATE] = "CREATE";
  cortexPb.FileChangeType[cortexPb.FileChangeType.EDIT] = "EDIT";
  cortexPb.FileChangeType[cortexPb.FileChangeType.DELETE] = "DELETE";
  cortexPb.FileChangeTypeSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 41);
  cortexPb.FindResultType = {
    UNSPECIFIED: 0,
    FILE: 1,
    DIRECTORY: 2,
    ANY: 3,
  };
  cortexPb.FindResultType[cortexPb.FindResultType.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.FindResultType[cortexPb.FindResultType.FILE] = "FILE";
  cortexPb.FindResultType[cortexPb.FindResultType.DIRECTORY] = "DIRECTORY";
  cortexPb.FindResultType[cortexPb.FindResultType.ANY] = "ANY";
  cortexPb.FindResultTypeSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 42);
  cortexPb.CortexStepCompileTool = {
    UNSPECIFIED: 0,
    PYLINT: 1,
  };
  cortexPb.CortexStepCompileTool[cortexPb.CortexStepCompileTool.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.CortexStepCompileTool[cortexPb.CortexStepCompileTool.PYLINT] = "PYLINT";
  cortexPb.CortexStepCompileToolSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    43
  );
  cortexPb.FirebasePlatform = {
    UNSPECIFIED: 0,
    WEB: 1,
    ANDROID: 2,
  };
  cortexPb.FirebasePlatform[cortexPb.FirebasePlatform.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.FirebasePlatform[cortexPb.FirebasePlatform.WEB] = "WEB";
  cortexPb.FirebasePlatform[cortexPb.FirebasePlatform.ANDROID] = "ANDROID";
  cortexPb.FirebasePlatformSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 44);
  cortexPb.FirebaseProduct = {
    UNSPECIFIED: 0,
    FIRESTORE: 1,
    AI_LOGIC: 2,
  };
  cortexPb.FirebaseProduct[cortexPb.FirebaseProduct.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.FirebaseProduct[cortexPb.FirebaseProduct.FIRESTORE] = "FIRESTORE";
  cortexPb.FirebaseProduct[cortexPb.FirebaseProduct.AI_LOGIC] = "AI_LOGIC";
  cortexPb.FirebaseProductSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 45);
  cortexPb.SetUpFirebaseErrorCode = {
    ERROR_CODE_OK: 0,
    ERROR_CODE_CANCELLED: 1,
    ERROR_CODE_UNKNOWN: 2,
    ERROR_CODE_INVALID_ARGUMENT: 3,
    ERROR_CODE_DEADLINE_EXCEEDED: 4,
    ERROR_CODE_NOT_FOUND: 5,
    ERROR_CODE_ALREADY_EXISTS: 6,
    ERROR_CODE_PERMISSION_DENIED: 7,
    ERROR_CODE_UNAUTHENTICATED: 16,
    ERROR_CODE_RESOURCE_EXHAUSTED: 8,
    ERROR_CODE_FAILED_PRECONDITION: 9,
    ERROR_CODE_ABORTED: 10,
    ERROR_CODE_OUT_OF_RANGE: 11,
    ERROR_CODE_UNIMPLEMENTED: 12,
    ERROR_CODE_INTERNAL: 13,
    ERROR_CODE_UNAVAILABLE: 14,
    ERROR_CODE_DATA_LOSS: 15,
  };
  cortexPb.SetUpFirebaseErrorCode[cortexPb.SetUpFirebaseErrorCode.ERROR_CODE_OK] = "ERROR_CODE_OK";
  cortexPb.SetUpFirebaseErrorCode[cortexPb.SetUpFirebaseErrorCode.ERROR_CODE_CANCELLED] =
    "ERROR_CODE_CANCELLED";
  cortexPb.SetUpFirebaseErrorCode[cortexPb.SetUpFirebaseErrorCode.ERROR_CODE_UNKNOWN] =
    "ERROR_CODE_UNKNOWN";
  cortexPb.SetUpFirebaseErrorCode[cortexPb.SetUpFirebaseErrorCode.ERROR_CODE_INVALID_ARGUMENT] =
    "ERROR_CODE_INVALID_ARGUMENT";
  cortexPb.SetUpFirebaseErrorCode[cortexPb.SetUpFirebaseErrorCode.ERROR_CODE_DEADLINE_EXCEEDED] =
    "ERROR_CODE_DEADLINE_EXCEEDED";
  cortexPb.SetUpFirebaseErrorCode[cortexPb.SetUpFirebaseErrorCode.ERROR_CODE_NOT_FOUND] =
    "ERROR_CODE_NOT_FOUND";
  cortexPb.SetUpFirebaseErrorCode[cortexPb.SetUpFirebaseErrorCode.ERROR_CODE_ALREADY_EXISTS] =
    "ERROR_CODE_ALREADY_EXISTS";
  cortexPb.SetUpFirebaseErrorCode[cortexPb.SetUpFirebaseErrorCode.ERROR_CODE_PERMISSION_DENIED] =
    "ERROR_CODE_PERMISSION_DENIED";
  cortexPb.SetUpFirebaseErrorCode[cortexPb.SetUpFirebaseErrorCode.ERROR_CODE_UNAUTHENTICATED] =
    "ERROR_CODE_UNAUTHENTICATED";
  cortexPb.SetUpFirebaseErrorCode[cortexPb.SetUpFirebaseErrorCode.ERROR_CODE_RESOURCE_EXHAUSTED] =
    "ERROR_CODE_RESOURCE_EXHAUSTED";
  cortexPb.SetUpFirebaseErrorCode[cortexPb.SetUpFirebaseErrorCode.ERROR_CODE_FAILED_PRECONDITION] =
    "ERROR_CODE_FAILED_PRECONDITION";
  cortexPb.SetUpFirebaseErrorCode[cortexPb.SetUpFirebaseErrorCode.ERROR_CODE_ABORTED] =
    "ERROR_CODE_ABORTED";
  cortexPb.SetUpFirebaseErrorCode[cortexPb.SetUpFirebaseErrorCode.ERROR_CODE_OUT_OF_RANGE] =
    "ERROR_CODE_OUT_OF_RANGE";
  cortexPb.SetUpFirebaseErrorCode[cortexPb.SetUpFirebaseErrorCode.ERROR_CODE_UNIMPLEMENTED] =
    "ERROR_CODE_UNIMPLEMENTED";
  cortexPb.SetUpFirebaseErrorCode[cortexPb.SetUpFirebaseErrorCode.ERROR_CODE_INTERNAL] =
    "ERROR_CODE_INTERNAL";
  cortexPb.SetUpFirebaseErrorCode[cortexPb.SetUpFirebaseErrorCode.ERROR_CODE_UNAVAILABLE] =
    "ERROR_CODE_UNAVAILABLE";
  cortexPb.SetUpFirebaseErrorCode[cortexPb.SetUpFirebaseErrorCode.ERROR_CODE_DATA_LOSS] =
    "ERROR_CODE_DATA_LOSS";
  cortexPb.SetUpFirebaseErrorCodeSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    46
  );
  cortexPb.SetUpFirebaseRequest = {
    UNSPECIFIED: 0,
    FORCE_SHOW_SET_UP_UI: 1,
    PROVISION: 2,
  };
  cortexPb.SetUpFirebaseRequest[cortexPb.SetUpFirebaseRequest.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.SetUpFirebaseRequest[cortexPb.SetUpFirebaseRequest.FORCE_SHOW_SET_UP_UI] =
    "FORCE_SHOW_SET_UP_UI";
  cortexPb.SetUpFirebaseRequest[cortexPb.SetUpFirebaseRequest.PROVISION] = "PROVISION";
  cortexPb.SetUpFirebaseRequestSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    47
  );
  cortexPb.SetUpFirebaseResult = {
    UNSPECIFIED: 0,
    SHOW_SET_UP_UI: 1,
    IMPLEMENT_FIREBASE: 2,
    TOS_ERROR: 3,
    PROVISIONING_ERROR: 4,
  };
  cortexPb.SetUpFirebaseResult[cortexPb.SetUpFirebaseResult.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.SetUpFirebaseResult[cortexPb.SetUpFirebaseResult.SHOW_SET_UP_UI] = "SHOW_SET_UP_UI";
  cortexPb.SetUpFirebaseResult[cortexPb.SetUpFirebaseResult.IMPLEMENT_FIREBASE] =
    "IMPLEMENT_FIREBASE";
  cortexPb.SetUpFirebaseResult[cortexPb.SetUpFirebaseResult.TOS_ERROR] = "TOS_ERROR";
  cortexPb.SetUpFirebaseResult[cortexPb.SetUpFirebaseResult.PROVISIONING_ERROR] =
    "PROVISIONING_ERROR";
  cortexPb.SetUpFirebaseResultSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    48
  );
  cortexPb.SetUpCloudSqlErrorCode = {
    OK: 0,
    CANCELLED: 1,
    UNKNOWN: 2,
    INVALID_ARGUMENT: 3,
    DEADLINE_EXCEEDED: 4,
    NOT_FOUND: 5,
    ALREADY_EXISTS: 6,
    PERMISSION_DENIED: 7,
    UNAUTHENTICATED: 16,
    RESOURCE_EXHAUSTED: 8,
    FAILED_PRECONDITION: 9,
    ABORTED: 10,
    OUT_OF_RANGE: 11,
    UNIMPLEMENTED: 12,
    INTERNAL: 13,
    UNAVAILABLE: 14,
    DATA_LOSS: 15,
  };
  cortexPb.SetUpCloudSqlErrorCode[cortexPb.SetUpCloudSqlErrorCode.OK] = "OK";
  cortexPb.SetUpCloudSqlErrorCode[cortexPb.SetUpCloudSqlErrorCode.CANCELLED] = "CANCELLED";
  cortexPb.SetUpCloudSqlErrorCode[cortexPb.SetUpCloudSqlErrorCode.UNKNOWN] = "UNKNOWN";
  cortexPb.SetUpCloudSqlErrorCode[cortexPb.SetUpCloudSqlErrorCode.INVALID_ARGUMENT] =
    "INVALID_ARGUMENT";
  cortexPb.SetUpCloudSqlErrorCode[cortexPb.SetUpCloudSqlErrorCode.DEADLINE_EXCEEDED] =
    "DEADLINE_EXCEEDED";
  cortexPb.SetUpCloudSqlErrorCode[cortexPb.SetUpCloudSqlErrorCode.NOT_FOUND] = "NOT_FOUND";
  cortexPb.SetUpCloudSqlErrorCode[cortexPb.SetUpCloudSqlErrorCode.ALREADY_EXISTS] =
    "ALREADY_EXISTS";
  cortexPb.SetUpCloudSqlErrorCode[cortexPb.SetUpCloudSqlErrorCode.PERMISSION_DENIED] =
    "PERMISSION_DENIED";
  cortexPb.SetUpCloudSqlErrorCode[cortexPb.SetUpCloudSqlErrorCode.UNAUTHENTICATED] =
    "UNAUTHENTICATED";
  cortexPb.SetUpCloudSqlErrorCode[cortexPb.SetUpCloudSqlErrorCode.RESOURCE_EXHAUSTED] =
    "RESOURCE_EXHAUSTED";
  cortexPb.SetUpCloudSqlErrorCode[cortexPb.SetUpCloudSqlErrorCode.FAILED_PRECONDITION] =
    "FAILED_PRECONDITION";
  cortexPb.SetUpCloudSqlErrorCode[cortexPb.SetUpCloudSqlErrorCode.ABORTED] = "ABORTED";
  cortexPb.SetUpCloudSqlErrorCode[cortexPb.SetUpCloudSqlErrorCode.OUT_OF_RANGE] = "OUT_OF_RANGE";
  cortexPb.SetUpCloudSqlErrorCode[cortexPb.SetUpCloudSqlErrorCode.UNIMPLEMENTED] = "UNIMPLEMENTED";
  cortexPb.SetUpCloudSqlErrorCode[cortexPb.SetUpCloudSqlErrorCode.INTERNAL] = "INTERNAL";
  cortexPb.SetUpCloudSqlErrorCode[cortexPb.SetUpCloudSqlErrorCode.UNAVAILABLE] = "UNAVAILABLE";
  cortexPb.SetUpCloudSqlErrorCode[cortexPb.SetUpCloudSqlErrorCode.DATA_LOSS] = "DATA_LOSS";
  cortexPb.SetUpCloudSqlErrorCodeSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    49
  );
  cortexPb.SetUpCloudSqlResult = {
    UNSPECIFIED: 0,
    IMPLEMENT_CLOUDSQL: 1,
    PROVISIONING_ERROR: 2,
  };
  cortexPb.SetUpCloudSqlResult[cortexPb.SetUpCloudSqlResult.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.SetUpCloudSqlResult[cortexPb.SetUpCloudSqlResult.IMPLEMENT_CLOUDSQL] =
    "IMPLEMENT_CLOUDSQL";
  cortexPb.SetUpCloudSqlResult[cortexPb.SetUpCloudSqlResult.PROVISIONING_ERROR] =
    "PROVISIONING_ERROR";
  cortexPb.SetUpCloudSqlResultSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    50
  );
  cortexPb.CloudSQLUpdateSchemaErrorCode = {
    CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_OK: 0,
    CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_CANCELLED: 1,
    CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_UNKNOWN: 2,
    CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_INVALID_ARGUMENT: 3,
    CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_DEADLINE_EXCEEDED: 4,
    CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_NOT_FOUND: 5,
    CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_ALREADY_EXISTS: 6,
    CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_PERMISSION_DENIED: 7,
    CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_UNAUTHENTICATED: 16,
    CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_RESOURCE_EXHAUSTED: 8,
    CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_FAILED_PRECONDITION: 9,
    CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_ABORTED: 10,
    CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_OUT_OF_RANGE: 11,
    CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_UNIMPLEMENTED: 12,
    CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_INTERNAL: 13,
    CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_UNAVAILABLE: 14,
    CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_DATA_LOSS: 15,
  };
  cortexPb.CloudSQLUpdateSchemaErrorCode[
    cortexPb.CloudSQLUpdateSchemaErrorCode.CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_OK
  ] = "CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_OK";
  cortexPb.CloudSQLUpdateSchemaErrorCode[
    cortexPb.CloudSQLUpdateSchemaErrorCode.CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_CANCELLED
  ] = "CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_CANCELLED";
  cortexPb.CloudSQLUpdateSchemaErrorCode[
    cortexPb.CloudSQLUpdateSchemaErrorCode.CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_UNKNOWN
  ] = "CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_UNKNOWN";
  cortexPb.CloudSQLUpdateSchemaErrorCode[
    cortexPb.CloudSQLUpdateSchemaErrorCode.CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_INVALID_ARGUMENT
  ] = "CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_INVALID_ARGUMENT";
  cortexPb.CloudSQLUpdateSchemaErrorCode[
    cortexPb.CloudSQLUpdateSchemaErrorCode.CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_DEADLINE_EXCEEDED
  ] = "CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_DEADLINE_EXCEEDED";
  cortexPb.CloudSQLUpdateSchemaErrorCode[
    cortexPb.CloudSQLUpdateSchemaErrorCode.CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_NOT_FOUND
  ] = "CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_NOT_FOUND";
  cortexPb.CloudSQLUpdateSchemaErrorCode[
    cortexPb.CloudSQLUpdateSchemaErrorCode.CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_ALREADY_EXISTS
  ] = "CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_ALREADY_EXISTS";
  cortexPb.CloudSQLUpdateSchemaErrorCode[
    cortexPb.CloudSQLUpdateSchemaErrorCode.CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_PERMISSION_DENIED
  ] = "CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_PERMISSION_DENIED";
  cortexPb.CloudSQLUpdateSchemaErrorCode[
    cortexPb.CloudSQLUpdateSchemaErrorCode.CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_UNAUTHENTICATED
  ] = "CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_UNAUTHENTICATED";
  cortexPb.CloudSQLUpdateSchemaErrorCode[
    cortexPb.CloudSQLUpdateSchemaErrorCode.CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_RESOURCE_EXHAUSTED
  ] = "CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_RESOURCE_EXHAUSTED";
  cortexPb.CloudSQLUpdateSchemaErrorCode[
    cortexPb.CloudSQLUpdateSchemaErrorCode.CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_FAILED_PRECONDITION
  ] = "CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_FAILED_PRECONDITION";
  cortexPb.CloudSQLUpdateSchemaErrorCode[
    cortexPb.CloudSQLUpdateSchemaErrorCode.CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_ABORTED
  ] = "CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_ABORTED";
  cortexPb.CloudSQLUpdateSchemaErrorCode[
    cortexPb.CloudSQLUpdateSchemaErrorCode.CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_OUT_OF_RANGE
  ] = "CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_OUT_OF_RANGE";
  cortexPb.CloudSQLUpdateSchemaErrorCode[
    cortexPb.CloudSQLUpdateSchemaErrorCode.CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_UNIMPLEMENTED
  ] = "CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_UNIMPLEMENTED";
  cortexPb.CloudSQLUpdateSchemaErrorCode[
    cortexPb.CloudSQLUpdateSchemaErrorCode.CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_INTERNAL
  ] = "CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_INTERNAL";
  cortexPb.CloudSQLUpdateSchemaErrorCode[
    cortexPb.CloudSQLUpdateSchemaErrorCode.CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_UNAVAILABLE
  ] = "CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_UNAVAILABLE";
  cortexPb.CloudSQLUpdateSchemaErrorCode[
    cortexPb.CloudSQLUpdateSchemaErrorCode.CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_DATA_LOSS
  ] = "CLOUD_SQL_UPDATE_SCHEMA_ERROR_CODE_DATA_LOSS";
  cortexPb.CloudSQLUpdateSchemaErrorCodeSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    51
  );
  cortexPb.CloudSQLUpdateSchemaResult = {
    CLOUD_SQL_UPDATE_SCHEMA_RESULT_UNSPECIFIED: 0,
    CLOUD_SQL_UPDATE_SCHEMA_RESULT_SUCCESS: 1,
    CLOUD_SQL_UPDATE_SCHEMA_RESULT_ERROR: 2,
  };
  cortexPb.CloudSQLUpdateSchemaResult[
    cortexPb.CloudSQLUpdateSchemaResult.CLOUD_SQL_UPDATE_SCHEMA_RESULT_UNSPECIFIED
  ] = "CLOUD_SQL_UPDATE_SCHEMA_RESULT_UNSPECIFIED";
  cortexPb.CloudSQLUpdateSchemaResult[
    cortexPb.CloudSQLUpdateSchemaResult.CLOUD_SQL_UPDATE_SCHEMA_RESULT_SUCCESS
  ] = "CLOUD_SQL_UPDATE_SCHEMA_RESULT_SUCCESS";
  cortexPb.CloudSQLUpdateSchemaResult[
    cortexPb.CloudSQLUpdateSchemaResult.CLOUD_SQL_UPDATE_SCHEMA_RESULT_ERROR
  ] = "CLOUD_SQL_UPDATE_SCHEMA_RESULT_ERROR";
  cortexPb.CloudSQLUpdateSchemaResultSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    52
  );
  cortexPb.EditNotebookOperation = {
    UNSPECIFIED: 0,
    INSERT_AFTER: 1,
    INSERT_BEFORE: 2,
    REPLACE_CELLS: 3,
    DELETE_CELLS: 4,
    OVERWRITE_NOTEBOOK: 5,
  };
  cortexPb.EditNotebookOperation[cortexPb.EditNotebookOperation.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.EditNotebookOperation[cortexPb.EditNotebookOperation.INSERT_AFTER] = "INSERT_AFTER";
  cortexPb.EditNotebookOperation[cortexPb.EditNotebookOperation.INSERT_BEFORE] = "INSERT_BEFORE";
  cortexPb.EditNotebookOperation[cortexPb.EditNotebookOperation.REPLACE_CELLS] = "REPLACE_CELLS";
  cortexPb.EditNotebookOperation[cortexPb.EditNotebookOperation.DELETE_CELLS] = "DELETE_CELLS";
  cortexPb.EditNotebookOperation[cortexPb.EditNotebookOperation.OVERWRITE_NOTEBOOK] =
    "OVERWRITE_NOTEBOOK";
  cortexPb.EditNotebookOperationSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    53
  );
  cortexPb.AutoRunDecision = {
    UNSPECIFIED: 0,
    USER_ALLOW: 1,
    USER_DENY: 2,
    SYSTEM_ALLOW: 3,
    SYSTEM_DENY: 4,
    MODEL_ALLOW: 5,
    MODEL_DENY: 6,
    DEFAULT_ALLOW: 7,
    DEFAULT_DENY: 8,
  };
  cortexPb.AutoRunDecision[cortexPb.AutoRunDecision.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.AutoRunDecision[cortexPb.AutoRunDecision.USER_ALLOW] = "USER_ALLOW";
  cortexPb.AutoRunDecision[cortexPb.AutoRunDecision.USER_DENY] = "USER_DENY";
  cortexPb.AutoRunDecision[cortexPb.AutoRunDecision.SYSTEM_ALLOW] = "SYSTEM_ALLOW";
  cortexPb.AutoRunDecision[cortexPb.AutoRunDecision.SYSTEM_DENY] = "SYSTEM_DENY";
  cortexPb.AutoRunDecision[cortexPb.AutoRunDecision.MODEL_ALLOW] = "MODEL_ALLOW";
  cortexPb.AutoRunDecision[cortexPb.AutoRunDecision.MODEL_DENY] = "MODEL_DENY";
  cortexPb.AutoRunDecision[cortexPb.AutoRunDecision.DEFAULT_ALLOW] = "DEFAULT_ALLOW";
  cortexPb.AutoRunDecision[cortexPb.AutoRunDecision.DEFAULT_DENY] = "DEFAULT_DENY";
  cortexPb.AutoRunDecisionSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 54);
  cortexPb.SearchWebType = {
    UNSPECIFIED: 0,
    WEB: 1,
    IMAGE: 2,
  };
  cortexPb.SearchWebType[cortexPb.SearchWebType.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.SearchWebType[cortexPb.SearchWebType.WEB] = "WEB";
  cortexPb.SearchWebType[cortexPb.SearchWebType.IMAGE] = "IMAGE";
  cortexPb.SearchWebTypeSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 55);
  cortexPb.DeployWebAppFileUploadStatus = {
    UNSPECIFIED: 0,
    PENDING: 1,
    IN_PROGRESS: 2,
    SUCCESS: 3,
    FAILURE: 4,
  };
  cortexPb.DeployWebAppFileUploadStatus[cortexPb.DeployWebAppFileUploadStatus.UNSPECIFIED] =
    "UNSPECIFIED";
  cortexPb.DeployWebAppFileUploadStatus[cortexPb.DeployWebAppFileUploadStatus.PENDING] = "PENDING";
  cortexPb.DeployWebAppFileUploadStatus[cortexPb.DeployWebAppFileUploadStatus.IN_PROGRESS] =
    "IN_PROGRESS";
  cortexPb.DeployWebAppFileUploadStatus[cortexPb.DeployWebAppFileUploadStatus.SUCCESS] = "SUCCESS";
  cortexPb.DeployWebAppFileUploadStatus[cortexPb.DeployWebAppFileUploadStatus.FAILURE] = "FAILURE";
  cortexPb.DeployWebAppFileUploadStatusSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    56
  );
  cortexPb.ExecutorTerminationReason = {
    UNSPECIFIED: 0,
    ERROR: 1,
    USER_CANCELED: 2,
    MAX_INVOCATIONS: 3,
    NO_TOOL_CALL: 4,
    MAX_FORCED_INVOCATIONS: 6,
    EARLY_CONTINUE: 7,
    TERMINAL_STEP_TYPE: 8,
    TERMINAL_CUSTOM_HOOK: 9,
    INJECTED_RESPONSE: 10,
    MAX_TOKEN_BUDGET_EXCEEDED: 11,
    CHAINED: 12,
  };
  cortexPb.ExecutorTerminationReason[cortexPb.ExecutorTerminationReason.UNSPECIFIED] =
    "UNSPECIFIED";
  cortexPb.ExecutorTerminationReason[cortexPb.ExecutorTerminationReason.ERROR] = "ERROR";
  cortexPb.ExecutorTerminationReason[cortexPb.ExecutorTerminationReason.USER_CANCELED] =
    "USER_CANCELED";
  cortexPb.ExecutorTerminationReason[cortexPb.ExecutorTerminationReason.MAX_INVOCATIONS] =
    "MAX_INVOCATIONS";
  cortexPb.ExecutorTerminationReason[cortexPb.ExecutorTerminationReason.NO_TOOL_CALL] =
    "NO_TOOL_CALL";
  cortexPb.ExecutorTerminationReason[cortexPb.ExecutorTerminationReason.MAX_FORCED_INVOCATIONS] =
    "MAX_FORCED_INVOCATIONS";
  cortexPb.ExecutorTerminationReason[cortexPb.ExecutorTerminationReason.EARLY_CONTINUE] =
    "EARLY_CONTINUE";
  cortexPb.ExecutorTerminationReason[cortexPb.ExecutorTerminationReason.TERMINAL_STEP_TYPE] =
    "TERMINAL_STEP_TYPE";
  cortexPb.ExecutorTerminationReason[cortexPb.ExecutorTerminationReason.TERMINAL_CUSTOM_HOOK] =
    "TERMINAL_CUSTOM_HOOK";
  cortexPb.ExecutorTerminationReason[cortexPb.ExecutorTerminationReason.INJECTED_RESPONSE] =
    "INJECTED_RESPONSE";
  cortexPb.ExecutorTerminationReason[cortexPb.ExecutorTerminationReason.MAX_TOKEN_BUDGET_EXCEEDED] =
    "MAX_TOKEN_BUDGET_EXCEEDED";
  cortexPb.ExecutorTerminationReason[cortexPb.ExecutorTerminationReason.CHAINED] = "CHAINED";
  cortexPb.ExecutorTerminationReasonSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    57
  );
  cortexPb.LintDiffType = {
    UNSPECIFIED: 0,
    DELETE: 1,
    INSERT: 2,
    UNCHANGED: 3,
  };
  cortexPb.LintDiffType[cortexPb.LintDiffType.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.LintDiffType[cortexPb.LintDiffType.DELETE] = "DELETE";
  cortexPb.LintDiffType[cortexPb.LintDiffType.INSERT] = "INSERT";
  cortexPb.LintDiffType[cortexPb.LintDiffType.UNCHANGED] = "UNCHANGED";
  cortexPb.LintDiffTypeSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 58);
  cortexPb.BrainEntryType = {
    UNSPECIFIED: 0,
    PLAN: 1,
    TASK: 2,
  };
  cortexPb.BrainEntryType[cortexPb.BrainEntryType.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.BrainEntryType[cortexPb.BrainEntryType.PLAN] = "PLAN";
  cortexPb.BrainEntryType[cortexPb.BrainEntryType.TASK] = "TASK";
  cortexPb.BrainEntryTypeSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 59);
  cortexPb.TaskStatus = {
    UNSPECIFIED: 0,
    TODO: 1,
    IN_PROGRESS: 2,
    DONE: 3,
  };
  cortexPb.TaskStatus[cortexPb.TaskStatus.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.TaskStatus[cortexPb.TaskStatus.TODO] = "TODO";
  cortexPb.TaskStatus[cortexPb.TaskStatus.IN_PROGRESS] = "IN_PROGRESS";
  cortexPb.TaskStatus[cortexPb.TaskStatus.DONE] = "DONE";
  cortexPb.TaskStatusSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 60);
  cortexPb.TaskDeltaType = {
    UNSPECIFIED: 0,
    ADD: 1,
    PRUNE: 2,
    DELETE: 3,
    UPDATE: 4,
    MOVE: 5,
  };
  cortexPb.TaskDeltaType[cortexPb.TaskDeltaType.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.TaskDeltaType[cortexPb.TaskDeltaType.ADD] = "ADD";
  cortexPb.TaskDeltaType[cortexPb.TaskDeltaType.PRUNE] = "PRUNE";
  cortexPb.TaskDeltaType[cortexPb.TaskDeltaType.DELETE] = "DELETE";
  cortexPb.TaskDeltaType[cortexPb.TaskDeltaType.UPDATE] = "UPDATE";
  cortexPb.TaskDeltaType[cortexPb.TaskDeltaType.MOVE] = "MOVE";
  cortexPb.TaskDeltaTypeSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 61);
  cortexPb.BrainUpdateTrigger = {
    UNSPECIFIED: 0,
    SYSTEM_FORCED: 1,
    USER_REQUESTED: 2,
    USER_NEW_INFO: 3,
    RESEARCH_NEW_INFO: 4,
  };
  cortexPb.BrainUpdateTrigger[cortexPb.BrainUpdateTrigger.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.BrainUpdateTrigger[cortexPb.BrainUpdateTrigger.SYSTEM_FORCED] = "SYSTEM_FORCED";
  cortexPb.BrainUpdateTrigger[cortexPb.BrainUpdateTrigger.USER_REQUESTED] = "USER_REQUESTED";
  cortexPb.BrainUpdateTrigger[cortexPb.BrainUpdateTrigger.USER_NEW_INFO] = "USER_NEW_INFO";
  cortexPb.BrainUpdateTrigger[cortexPb.BrainUpdateTrigger.RESEARCH_NEW_INFO] = "RESEARCH_NEW_INFO";
  cortexPb.BrainUpdateTriggerSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    62
  );
  cortexPb.RecordingGenerationStatus = {
    UNSPECIFIED: 0,
    GENERATING: 1,
    ERROR: 2,
    COMPLETED: 3,
  };
  cortexPb.RecordingGenerationStatus[cortexPb.RecordingGenerationStatus.UNSPECIFIED] =
    "UNSPECIFIED";
  cortexPb.RecordingGenerationStatus[cortexPb.RecordingGenerationStatus.GENERATING] = "GENERATING";
  cortexPb.RecordingGenerationStatus[cortexPb.RecordingGenerationStatus.ERROR] = "ERROR";
  cortexPb.RecordingGenerationStatus[cortexPb.RecordingGenerationStatus.COMPLETED] = "COMPLETED";
  cortexPb.RecordingGenerationStatusSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    63
  );
  cortexPb.CommandOutputPriority = {
    UNSPECIFIED: 0,
    TOP: 1,
    BOTTOM: 2,
    SPLIT: 3,
  };
  cortexPb.CommandOutputPriority[cortexPb.CommandOutputPriority.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.CommandOutputPriority[cortexPb.CommandOutputPriority.TOP] = "TOP";
  cortexPb.CommandOutputPriority[cortexPb.CommandOutputPriority.BOTTOM] = "BOTTOM";
  cortexPb.CommandOutputPriority[cortexPb.CommandOutputPriority.SPLIT] = "SPLIT";
  cortexPb.CommandOutputPrioritySchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    64
  );
  cortexPb.CortexMemorySource = {
    UNSPECIFIED: 0,
    USER: 1,
    CASCADE: 2,
  };
  cortexPb.CortexMemorySource[cortexPb.CortexMemorySource.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.CortexMemorySource[cortexPb.CortexMemorySource.USER] = "USER";
  cortexPb.CortexMemorySource[cortexPb.CortexMemorySource.CASCADE] = "CASCADE";
  cortexPb.CortexMemorySourceSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    65
  );
  cortexPb.CortexMemoryTrigger = {
    UNSPECIFIED: 0,
    ALWAYS_ON: 1,
    MODEL_DECISION: 2,
    MANUAL: 3,
    GLOB: 4,
  };
  cortexPb.CortexMemoryTrigger[cortexPb.CortexMemoryTrigger.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.CortexMemoryTrigger[cortexPb.CortexMemoryTrigger.ALWAYS_ON] = "ALWAYS_ON";
  cortexPb.CortexMemoryTrigger[cortexPb.CortexMemoryTrigger.MODEL_DECISION] = "MODEL_DECISION";
  cortexPb.CortexMemoryTrigger[cortexPb.CortexMemoryTrigger.MANUAL] = "MANUAL";
  cortexPb.CortexMemoryTrigger[cortexPb.CortexMemoryTrigger.GLOB] = "GLOB";
  cortexPb.CortexMemoryTriggerSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    66
  );
  cortexPb.MemoryActionType = {
    UNSPECIFIED: 0,
    CREATE: 1,
    UPDATE: 2,
    DELETE: 3,
  };
  cortexPb.MemoryActionType[cortexPb.MemoryActionType.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.MemoryActionType[cortexPb.MemoryActionType.CREATE] = "CREATE";
  cortexPb.MemoryActionType[cortexPb.MemoryActionType.UPDATE] = "UPDATE";
  cortexPb.MemoryActionType[cortexPb.MemoryActionType.DELETE] = "DELETE";
  cortexPb.MemoryActionTypeSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 67);
  cortexPb.McpAuthProviderType = {
    UNSPECIFIED: 0,
    GOOGLE_CREDENTIALS: 1,
  };
  cortexPb.McpAuthProviderType[cortexPb.McpAuthProviderType.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.McpAuthProviderType[cortexPb.McpAuthProviderType.GOOGLE_CREDENTIALS] =
    "GOOGLE_CREDENTIALS";
  cortexPb.McpAuthProviderTypeSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    68
  );
  cortexPb.McpToolBackgroundMode = {
    UNSPECIFIED: 0,
    OFF: 1,
    ALWAYS: 2,
  };
  cortexPb.McpToolBackgroundMode[cortexPb.McpToolBackgroundMode.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.McpToolBackgroundMode[cortexPb.McpToolBackgroundMode.OFF] = "OFF";
  cortexPb.McpToolBackgroundMode[cortexPb.McpToolBackgroundMode.ALWAYS] = "ALWAYS";
  cortexPb.McpToolBackgroundModeSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    69
  );
  cortexPb.McpAppEntrypointType = {
    UNSPECIFIED: 0,
    AUX_PANE: 1,
    GLOBAL: 2,
    FILE: 3,
  };
  cortexPb.McpAppEntrypointType[cortexPb.McpAppEntrypointType.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.McpAppEntrypointType[cortexPb.McpAppEntrypointType.AUX_PANE] = "AUX_PANE";
  cortexPb.McpAppEntrypointType[cortexPb.McpAppEntrypointType.GLOBAL] = "GLOBAL";
  cortexPb.McpAppEntrypointType[cortexPb.McpAppEntrypointType.FILE] = "FILE";
  cortexPb.McpAppEntrypointTypeSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    70
  );
  cortexPb.CortexStepManagerFeedbackStatus = {
    UNSPECIFIED: 0,
    APPROVED: 1,
    DENIED: 2,
    ERROR: 3,
  };
  cortexPb.CortexStepManagerFeedbackStatus[cortexPb.CortexStepManagerFeedbackStatus.UNSPECIFIED] =
    "UNSPECIFIED";
  cortexPb.CortexStepManagerFeedbackStatus[cortexPb.CortexStepManagerFeedbackStatus.APPROVED] =
    "APPROVED";
  cortexPb.CortexStepManagerFeedbackStatus[cortexPb.CortexStepManagerFeedbackStatus.DENIED] =
    "DENIED";
  cortexPb.CortexStepManagerFeedbackStatus[cortexPb.CortexStepManagerFeedbackStatus.ERROR] =
    "ERROR";
  cortexPb.CortexStepManagerFeedbackStatusSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    71
  );
  cortexPb.McpServerStatus = {
    UNSPECIFIED: 0,
    PENDING: 1,
    READY: 2,
    ERROR: 3,
    DISABLED_BY_ADMIN: 4,
  };
  cortexPb.McpServerStatus[cortexPb.McpServerStatus.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.McpServerStatus[cortexPb.McpServerStatus.PENDING] = "PENDING";
  cortexPb.McpServerStatus[cortexPb.McpServerStatus.READY] = "READY";
  cortexPb.McpServerStatus[cortexPb.McpServerStatus.ERROR] = "ERROR";
  cortexPb.McpServerStatus[cortexPb.McpServerStatus.DISABLED_BY_ADMIN] = "DISABLED_BY_ADMIN";
  cortexPb.McpServerStatusSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 72);
  cortexPb.EphemeralMessagePersistenceLevel = {
    UNSPECIFIED: 0,
    ALL: 1,
    LATEST_ONLY: 2,
  };
  cortexPb.EphemeralMessagePersistenceLevel[cortexPb.EphemeralMessagePersistenceLevel.UNSPECIFIED] =
    "UNSPECIFIED";
  cortexPb.EphemeralMessagePersistenceLevel[cortexPb.EphemeralMessagePersistenceLevel.ALL] = "ALL";
  cortexPb.EphemeralMessagePersistenceLevel[cortexPb.EphemeralMessagePersistenceLevel.LATEST_ONLY] =
    "LATEST_ONLY";
  cortexPb.EphemeralMessagePersistenceLevelSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    73
  );
  cortexPb.BrowserEphemeralOption = {
    UNSPECIFIED: 0,
    SCREENSHOT: 1,
    DOM: 2,
  };
  cortexPb.BrowserEphemeralOption[cortexPb.BrowserEphemeralOption.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.BrowserEphemeralOption[cortexPb.BrowserEphemeralOption.SCREENSHOT] = "SCREENSHOT";
  cortexPb.BrowserEphemeralOption[cortexPb.BrowserEphemeralOption.DOM] = "DOM";
  cortexPb.BrowserEphemeralOptionSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    74
  );
  cortexPb.TrajectoryShareStatus = {
    UNSPECIFIED: 0,
    TEAM: 1,
  };
  cortexPb.TrajectoryShareStatus[cortexPb.TrajectoryShareStatus.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.TrajectoryShareStatus[cortexPb.TrajectoryShareStatus.TEAM] = "TEAM";
  cortexPb.TrajectoryShareStatusSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    75
  );
  cortexPb.RunExtensionCodeAutoRunDecision = {
    UNSPECIFIED: 0,
    ALLOWED: 1,
    DENIED: 2,
    MODEL_ALLOWED: 3,
    MODEL_DENIED: 4,
  };
  cortexPb.RunExtensionCodeAutoRunDecision[cortexPb.RunExtensionCodeAutoRunDecision.UNSPECIFIED] =
    "UNSPECIFIED";
  cortexPb.RunExtensionCodeAutoRunDecision[cortexPb.RunExtensionCodeAutoRunDecision.ALLOWED] =
    "ALLOWED";
  cortexPb.RunExtensionCodeAutoRunDecision[cortexPb.RunExtensionCodeAutoRunDecision.DENIED] =
    "DENIED";
  cortexPb.RunExtensionCodeAutoRunDecision[cortexPb.RunExtensionCodeAutoRunDecision.MODEL_ALLOWED] =
    "MODEL_ALLOWED";
  cortexPb.RunExtensionCodeAutoRunDecision[cortexPb.RunExtensionCodeAutoRunDecision.MODEL_DENIED] =
    "MODEL_DENIED";
  cortexPb.RunExtensionCodeAutoRunDecisionSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    76
  );
  cortexPb.TrajectorySearchIdType = {
    UNSPECIFIED: 0,
    CASCADE_ID: 1,
    MAINLINE: 2,
  };
  cortexPb.TrajectorySearchIdType[cortexPb.TrajectorySearchIdType.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.TrajectorySearchIdType[cortexPb.TrajectorySearchIdType.CASCADE_ID] = "CASCADE_ID";
  cortexPb.TrajectorySearchIdType[cortexPb.TrajectorySearchIdType.MAINLINE] = "MAINLINE";
  cortexPb.TrajectorySearchIdTypeSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    77
  );
  cortexPb.CodeAcknowledgementScope = {
    UNSPECIFIED: 0,
    FILE: 1,
    ALL: 2,
    HUNK: 3,
  };
  cortexPb.CodeAcknowledgementScope[cortexPb.CodeAcknowledgementScope.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.CodeAcknowledgementScope[cortexPb.CodeAcknowledgementScope.FILE] = "FILE";
  cortexPb.CodeAcknowledgementScope[cortexPb.CodeAcknowledgementScope.ALL] = "ALL";
  cortexPb.CodeAcknowledgementScope[cortexPb.CodeAcknowledgementScope.HUNK] = "HUNK";
  cortexPb.CodeAcknowledgementScopeSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    78
  );
  cortexPb.ArtifactReviewStatus = {
    UNSPECIFIED: 0,
    PENDING_REVIEW: 1,
    REVIEWED: 2,
    MODIFIED: 3,
  };
  cortexPb.ArtifactReviewStatus[cortexPb.ArtifactReviewStatus.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.ArtifactReviewStatus[cortexPb.ArtifactReviewStatus.PENDING_REVIEW] = "PENDING_REVIEW";
  cortexPb.ArtifactReviewStatus[cortexPb.ArtifactReviewStatus.REVIEWED] = "REVIEWED";
  cortexPb.ArtifactReviewStatus[cortexPb.ArtifactReviewStatus.MODIFIED] = "MODIFIED";
  cortexPb.ArtifactReviewStatusSchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    79
  );
  cortexPb.ModelTier = {
    UNSPECIFIED: 0,
    INHERIT: 1,
    FLASH_LITE: 2,
    FLASH: 3,
    PRO: 4,
  };
  cortexPb.ModelTier[cortexPb.ModelTier.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.ModelTier[cortexPb.ModelTier.INHERIT] = "INHERIT";
  cortexPb.ModelTier[cortexPb.ModelTier.FLASH_LITE] = "FLASH_LITE";
  cortexPb.ModelTier[cortexPb.ModelTier.FLASH] = "FLASH";
  cortexPb.ModelTier[cortexPb.ModelTier.PRO] = "PRO";
  cortexPb.ModelTierSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 80);
  cortexPb.SubagentState = {
    UNSPECIFIED: 0,
    ALIVE: 1,
    KILLED: 2,
  };
  cortexPb.SubagentState[cortexPb.SubagentState.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.SubagentState[cortexPb.SubagentState.ALIVE] = "ALIVE";
  cortexPb.SubagentState[cortexPb.SubagentState.KILLED] = "KILLED";
  cortexPb.SubagentStateSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 81);
  cortexPb.MessagePriority = {
    UNSPECIFIED: 0,
    LOW: 1,
    NORMAL: 2,
    HIGH: 3,
  };
  cortexPb.MessagePriority[cortexPb.MessagePriority.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.MessagePriority[cortexPb.MessagePriority.LOW] = "LOW";
  cortexPb.MessagePriority[cortexPb.MessagePriority.NORMAL] = "NORMAL";
  cortexPb.MessagePriority[cortexPb.MessagePriority.HIGH] = "HIGH";
  cortexPb.MessagePrioritySchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 82);
  cortexPb.MessageDeliveryStrategy = {
    UNSPECIFIED: 0,
    NEXT_INVOCATION: 1,
    WHEN_IDLE: 2,
  };
  cortexPb.MessageDeliveryStrategy[cortexPb.MessageDeliveryStrategy.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.MessageDeliveryStrategy[cortexPb.MessageDeliveryStrategy.NEXT_INVOCATION] =
    "NEXT_INVOCATION";
  cortexPb.MessageDeliveryStrategy[cortexPb.MessageDeliveryStrategy.WHEN_IDLE] = "WHEN_IDLE";
  cortexPb.MessageDeliveryStrategySchema = enumDesc(
    cortexPb.file_third_party_jetski_cortex_pb_cortex,
    83
  );
  cortexPb.TokenType = {
    UNSPECIFIED: 0,
    SYSTEM_PROMPT: 1,
    TOOLS: 2,
    RULES: 3,
    MCP_TOOLS: 4,
    SKILLS: 5,
    SUBAGENTS: 6,
    CHAT_MESSAGES: 7,
    WORKFLOWS: 8,
    PLUGINS: 9,
    FLOWS: 10,
  };
  cortexPb.TokenType[cortexPb.TokenType.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.TokenType[cortexPb.TokenType.SYSTEM_PROMPT] = "SYSTEM_PROMPT";
  cortexPb.TokenType[cortexPb.TokenType.TOOLS] = "TOOLS";
  cortexPb.TokenType[cortexPb.TokenType.RULES] = "RULES";
  cortexPb.TokenType[cortexPb.TokenType.MCP_TOOLS] = "MCP_TOOLS";
  cortexPb.TokenType[cortexPb.TokenType.SKILLS] = "SKILLS";
  cortexPb.TokenType[cortexPb.TokenType.SUBAGENTS] = "SUBAGENTS";
  cortexPb.TokenType[cortexPb.TokenType.CHAT_MESSAGES] = "CHAT_MESSAGES";
  cortexPb.TokenType[cortexPb.TokenType.WORKFLOWS] = "WORKFLOWS";
  cortexPb.TokenType[cortexPb.TokenType.PLUGINS] = "PLUGINS";
  cortexPb.TokenType[cortexPb.TokenType.FLOWS] = "FLOWS";
  cortexPb.TokenTypeSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 84);
  cortexPb.TokenSource = {
    UNSPECIFIED: 0,
    SYSTEM: 1,
    USER: 2,
  };
  cortexPb.TokenSource[cortexPb.TokenSource.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.TokenSource[cortexPb.TokenSource.SYSTEM] = "SYSTEM";
  cortexPb.TokenSource[cortexPb.TokenSource.USER] = "USER";
  cortexPb.TokenSourceSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 85);
  cortexPb.RenderLocation = {
    UNSPECIFIED: 0,
    ABOVE_INPUT: 1,
    SIDE_PANEL: 2,
  };
  cortexPb.RenderLocation[cortexPb.RenderLocation.UNSPECIFIED] = "UNSPECIFIED";
  cortexPb.RenderLocation[cortexPb.RenderLocation.ABOVE_INPUT] = "ABOVE_INPUT";
  cortexPb.RenderLocation[cortexPb.RenderLocation.SIDE_PANEL] = "SIDE_PANEL";
  cortexPb.RenderLocationSchema = enumDesc(cortexPb.file_third_party_jetski_cortex_pb_cortex, 86);
  file_third_party_jetski_cortex_pb_custom_extensions = fileDesc(
    "CjR0aGlyZF9wYXJ0eS9qZXRza2kvY29ydGV4X3BiL2N1c3RvbV9leHRlbnNpb25zLnByb3RvEg1leGEuY29ydGV4X3BiIhwKEEN1c3RvbUV4dGVuc2lvbnMqCAhkEICAgIACYghlZGl0aW9uc3DpBw"
  );
  messageDesc(file_third_party_jetski_cortex_pb_custom_extensions, 0);
  geminiCoderTrajectoryPb = {};
  geminiCoderTrajectoryPb.file_third_party_gemini_coder_proto_trajectory = fileDesc(
    "Ci90aGlyZF9wYXJ0eS9nZW1pbmlfY29kZXIvcHJvdG8vdHJhamVjdG9yeS5wcm90bxIMZ2VtaW5pX2NvZGVyIo4BCgxDb252ZXJzYXRpb24SIAoPY29udmVyc2F0aW9uX2lkGAEgASgJQgegoPCYAfwREiwKCnRyYWplY3RvcnkYAiABKAsyGC5nZW1pbmlfY29kZXIuVHJhamVjdG9yeRIuCgVzdGF0ZRgDIAEoCzIfLmdlbWluaV9jb2Rlci5Db252ZXJzYXRpb25TdGF0ZSLCAQoRQ29udmVyc2F0aW9uU3RhdGUSHgoNdHJhamVjdG9yeV9pZBgBIAEoCUIHoKDwmAH8ERItCgZzdGF0dXMYAiABKA4yHS5nZW1pbmlfY29kZXIuRXhlY3V0aW9uU3RhdHVzEigKDHN0YWdlZF9zdGVwcxgDIAMoCzISLmdlbWluaV9jb2Rlci5TdGVwEjQKDmV4ZWN1dGVfY29uZmlnGAQgASgLMhwuZXhhLmNvcnRleF9wYi5DYXNjYWRlQ29uZmlnIrIECgpUcmFqZWN0b3J5Eh4KDXRyYWplY3RvcnlfaWQYASABKAlCB6Cg8JgB/BESGwoKY2FzY2FkZV9pZBgGIAEoCUIHoKDwmAH8ERJFCg90cmFqZWN0b3J5X3R5cGUYBCABKA4yIy5leGEuY29ydGV4X3BiLkNvcnRleFRyYWplY3RvcnlUeXBlQgegoPCYAfAVEiEKBXN0ZXBzGAIgAygLMhIuZ2VtaW5pX2NvZGVyLlN0ZXASQwoRcGFyZW50X3JlZmVyZW5jZXMYBSADKAsyKC5leGEuY29ydGV4X3BiLkNvcnRleFRyYWplY3RvcnlSZWZlcmVuY2USRgoSZ2VuZXJhdG9yX21ldGFkYXRhGAMgAygLMiouZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwR2VuZXJhdG9yTWV0YWRhdGESOwoSZXhlY3V0b3JfbWV0YWRhdGFzGAkgAygLMh8uZXhhLmNvcnRleF9wYi5FeGVjdXRvck1ldGFkYXRhEj4KBnNvdXJjZRgIIAEoDjIlLmV4YS5jb3J0ZXhfcGIuQ29ydGV4VHJhamVjdG9yeVNvdXJjZUIHoKDwmAHwFRI5CghtZXRhZGF0YRgHIAEoCzInLmV4YS5jb3J0ZXhfcGIuQ29ydGV4VHJhamVjdG9yeU1ldGFkYXRhEjgKEWJhdHRsZV9tb2RlX2luZm9zGAogAygLMh0uZXhhLmNvcnRleF9wYi5CYXR0bGVNb2RlSW5mbyKaAgoLVGFza0RldGFpbHMSEwoCaWQYASABKAlCB6Cg8JgB/BESGAoHbG9nX3VyaRgCIAEoCUIHoKDwmAHsDhIZCghwcm9ncmVzcxgDIAEoCUIHoKDwmAHsDhIcCgtkZXNjcmlwdGlvbhgEIAEoCUIHoKDwmAHsDhIaCglpc19kYWVtb24YBiABKAhCB6Cg8JgB8BUSFgoFdGl0bGUYByABKAlCB6Cg8JgB7A4SQwoWbW92ZWRfdG9fYmFja2dyb3VuZF9hdBgIIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXBCB6Cg8JgBtBASKgoXcmVxdWlyZXNfaW5wdXRfYXBwcm92YWwYBSABKAhCCRgBoKDwmAHwFSLQSgoEU3RlcBI0CgR0eXBlGAEgASgOMh0uZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwVHlwZUIHoKDwmAHwFRI4CgZzdGF0dXMYBCABKA4yHy5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBTdGF0dXNCB6Cg8JgB8BUSMwoIbWV0YWRhdGEYBSABKAsyIS5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBNZXRhZGF0YRIwCgVlcnJvchgfIAEoCzIhLmV4YS5jb3J0ZXhfcGIuQ29ydGV4RXJyb3JEZXRhaWxzEjoKC3Blcm1pc3Npb25zGIUBIAEoCzIkLmV4YS5jb3J0ZXhfcGIuVHJhamVjdG9yeVBlcm1pc3Npb25zEjAKDHRhc2tfZGV0YWlscxiUASABKAsyGS5nZW1pbmlfY29kZXIuVGFza0RldGFpbHMSOwoRY3VzdG9tX2V4dGVuc2lvbnMYngEgASgLMh8uZXhhLmNvcnRleF9wYi5DdXN0b21FeHRlbnNpb25zEkIKFXJlcXVlc3RlZF9pbnRlcmFjdGlvbhg4IAEoCzIjLmV4YS5jb3J0ZXhfcGIuUmVxdWVzdGVkSW50ZXJhY3Rpb24SRAoWY29tcGxldGVkX2ludGVyYWN0aW9ucxiTASADKAsyIy5leGEuY29ydGV4X3BiLkNvbXBsZXRlZEludGVyYWN0aW9uEjQKB2dlbmVyaWMYjAEgASgLMiAuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwR2VuZXJpY0gAEjEKBmZpbmlzaBgMIAEoCzIfLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcEZpbmlzaEgAEjoKC2NvZGVfYWN0aW9uGAogASgLMiMuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwQ29kZUFjdGlvbkgAEjgKCmdpdF9jb21taXQYCyABKAsyIi5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBHaXRDb21taXRIABI6CgtncmVwX3NlYXJjaBgNIAEoCzIjLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcEdyZXBTZWFyY2hIABI+Cg1lcnJvcl9tZXNzYWdlGBggASgLMiUuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwRXJyb3JNZXNzYWdlSAASOgoLcnVuX2NvbW1hbmQYHCABKAsyIy5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBSdW5Db21tYW5kSAASLQoEZmluZBgiIAEoCzIdLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcEZpbmRIABJKChNzdWdnZXN0ZWRfcmVzcG9uc2VzGCQgASgLMisuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwU3VnZ2VzdGVkUmVzcG9uc2VzSAASQAoOY29tbWFuZF9zdGF0dXMYJSABKAsyJi5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBDb21tYW5kU3RhdHVzSAASQwoQcmVhZF91cmxfY29udGVudBgoIAEoCzInLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcFJlYWRVcmxDb250ZW50SAASOAoKc2VhcmNoX3dlYhgqIAEoCzIiLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcFNlYXJjaFdlYkgAEjQKCG1jcF90b29sGC8gASgLMiAuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwTWNwVG9vbEgAEjcKCWNsaXBib2FyZBg3IAEoCzIiLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcENsaXBib2FyZEgAEkAKDmxpc3RfcmVzb3VyY2VzGD4gASgLMiYuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwTGlzdFJlc291cmNlc0gAEj4KDXJlYWRfcmVzb3VyY2UYPyABKAsyJS5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBSZWFkUmVzb3VyY2VIABI2CglsaW50X2RpZmYYQCABKAsyIS5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBMaW50RGlmZkgAEjoKC2NvZGVfc2VhcmNoGFUgASgLMiMuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwQ29kZVNlYXJjaEgAEkwKFGNvZGVfYWNrbm93bGVkZ2VtZW50GF8gASgLMiwuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwQ29kZUFja25vd2xlZGdlbWVudEgAEkIKD2ludGVybmFsX3NlYXJjaBhgIAEoCzInLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcEludGVybmFsU2VhcmNoSAASQAoOZ2VuZXJhdGVfaW1hZ2UYaCABKAsyJi5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBHZW5lcmF0ZUltYWdlSAASTAoUY29udmVyc2F0aW9uX2hpc3RvcnkYbyABKAsyLC5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBDb252ZXJzYXRpb25IaXN0b3J5SAASSgoTa25vd2xlZGdlX2FydGlmYWN0cxhwIAEoCzIrLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcEtub3dsZWRnZUFydGlmYWN0c0gAEkcKEnNlbmRfY29tbWFuZF9pbnB1dBhxIAEoCzIpLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcFNlbmRDb21tYW5kSW5wdXRIABJACg5zeXN0ZW1fbWVzc2FnZRhyIAEoCzImLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcFN5c3RlbU1lc3NhZ2VIABItCgR3YWl0GHMgASgLMh0uZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwV2FpdEgAEj0KDGtpX2luc2VydGlvbhiBASABKAsyJC5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBLSUluc2VydGlvbkgAEkMKD2ludm9rZV9zdWJhZ2VudBiPASABKAsyJy5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBJbnZva2VTdWJhZ2VudEgAEjkKCnJwY19hY3Rpb24YmAEgASgLMiIuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwUlBDQWN0aW9uSAASPQoMYXNrX3F1ZXN0aW9uGJoBIAEoCzIkLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcEFza1F1ZXN0aW9uSAASQwoPZGlyZWN0b3J5X3J1bGVzGJwBIAEoCzInLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcERpcmVjdG9yeVJ1bGVzSAASOwoLdG9vbF9zZWFyY2gYnQEgASgLMiMuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwVG9vbFNlYXJjaEgAEkUKEGV4ZWN1dGVfbm90ZWJvb2sYlgEgASgLMiguZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwRXhlY3V0ZU5vdGVib29rSAASPwoNcmVhZF9ub3RlYm9vaxiQASABKAsyJS5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBSZWFkTm90ZWJvb2tIABI/Cg1lZGl0X25vdGVib29rGI0BIAEoCzIlLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcEVkaXROb3RlYm9va0gAEkAKDmNvbXBpbGVfYXBwbGV0GGogASgLMiYuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwQ29tcGlsZUFwcGxldEgAElkKG2luc3RhbGxfYXBwbGV0X2RlcGVuZGVuY2llcxhrIAEoCzIyLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcEluc3RhbGxBcHBsZXREZXBlbmRlbmNpZXNIABJPChZpbnN0YWxsX2FwcGxldF9wYWNrYWdlGGwgASgLMi0uZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwSW5zdGFsbEFwcGxldFBhY2thZ2VIABJHChJyZXN0YXJ0X2Rldl9zZXJ2ZXIYeyABKAsyKS5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBSZXN0YXJ0RGV2U2VydmVySAASOgoLbGludF9hcHBsZXQYfiABKAsyIy5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBMaW50QXBwbGV0SAASOAoKc2hlbGxfZXhlYxh/IAEoCzIiLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcFNoZWxsRXhlY0gAEjkKCndyaXRlX2Jsb2IYjgEgASgLMiIuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwV3JpdGVCbG9iSAASQQoPc2V0X3VwX2ZpcmViYXNlGHkgASgLMiYuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwU2V0VXBGaXJlYmFzZUgAEkIKD2RlcGxveV9maXJlYmFzZRh8IAEoCzInLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcERlcGxveUZpcmViYXNlSAASQgoPc2V0X3VwX2Nsb3Vkc3FsGJUBIAEoCzImLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcFNldFVwQ2xvdWRTcWxIABJQChZjbG91ZHNxbF91cGRhdGVfc2NoZW1hGJcBIAEoCzItLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcENsb3VkU1FMU2NoZW1hVXBkYXRlSAASTAoUY2xvdWRzcWxfZXhlY3V0ZV9zcWwYmQEgASgLMisuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwQ2xvdWRTUUxFeGVjdXRlU1FMSAASQwoQYWdlbmN5X3Rvb2xfY2FsbBh0IAEoCzInLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcEFnZW5jeVRvb2xDYWxsSAASTQoRY2lkZXJfYWdlbnRfZHVtbXkYdSABKAsyMC5kZXZ0b29scy5jaWRlci5hZ2VudC50cmFqZWN0b3J5X3N0ZXBzLkR1bW15U3RlcEgAElwKE3Byb3Bvc2VfYWlfY29tbWVudHMYkQEgASgLMjwuZGV2dG9vbHMuY2lkZXIuYWdlbnQudHJhamVjdG9yeV9zdGVwcy5Qcm9wb3NlQUlDb21tZW50c1N0ZXBIABJYChFzdGFydF9jb2RlX3JldmlldxiSASABKAsyOi5kZXZ0b29scy5jaWRlci5hZ2VudC50cmFqZWN0b3J5X3N0ZXBzLlN0YXJ0Q29kZVJldmlld1N0ZXBIABJQCg1idWlsZF9jbGVhbmVyGHYgASgLMjcuZGV2dG9vbHMuY2lkZXIuYWdlbnQudHJhamVjdG9yeV9zdGVwcy5CdWlsZENsZWFuZXJTdGVwSAASVgoTYmxhemVfYnVpbGRfdGFyZ2V0cxh3IAEoCzI3LmRldnRvb2xzLmNpZGVyLmFnZW50LnRyYWplY3Rvcnlfc3RlcHMuQnVpbGRUYXJnZXRzU3RlcEgAElQKEmJsYXplX3Rlc3RfdGFyZ2V0cxh4IAEoCzI2LmRldnRvb2xzLmNpZGVyLmFnZW50LnRyYWplY3Rvcnlfc3RlcHMuVGVzdFRhcmdldHNTdGVwSAASPwoEbW9tYRh6IAEoCzIvLmRldnRvb2xzLmNpZGVyLmFnZW50LnRyYWplY3Rvcnlfc3RlcHMuTW9tYVN0ZXBIABJXChByZXRyaWV2ZV9jb250ZW50GIIBIAEoCzI6LmRldnRvb2xzLmNpZGVyLmFnZW50LnRyYWplY3Rvcnlfc3RlcHMuUmV0cmlldmVDb250ZW50U3RlcEgAEkgKCGNyaXRpcXVlGIMBIAEoCzIzLmRldnRvb2xzLmNpZGVyLmFnZW50LnRyYWplY3Rvcnlfc3RlcHMuQ3JpdGlxdWVTdGVwSAASSAoIZmluZGluZ3MYhAEgASgLMjMuZGV2dG9vbHMuY2lkZXIuYWdlbnQudHJhamVjdG9yeV9zdGVwcy5GaW5kaW5nc1N0ZXBIABI4Cgp1c2VyX2lucHV0GBMgASgLMiIuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwVXNlcklucHV0SAASRAoQcGxhbm5lcl9yZXNwb25zZRgUIAEoCzIoLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcFBsYW5uZXJSZXNwb25zZUgAEjYKCXZpZXdfZmlsZRgOIAEoCzIhLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcFZpZXdGaWxlSAASQAoObGlzdF9kaXJlY3RvcnkYDyABKAsyJi5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBMaXN0RGlyZWN0b3J5SAASRAoQZGVsZXRlX2RpcmVjdG9yeRhpIAEoCzIoLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcERlbGV0ZURpcmVjdG9yeUgAEjkKCmNoZWNrcG9pbnQYHiABKAsyIy5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBDaGVja3BvaW50SAASOgoLZmlsZV9jaGFuZ2UYYiABKAsyIy5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBGaWxlQ2hhbmdlSAASLQoEbW92ZRhkIAEoCzIdLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcE1vdmVIABIvCgVkdW1teRgHIAEoCzIeLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcER1bW15SAASNQoGbXF1ZXJ5GAkgASgLMh8uZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwTXF1ZXJ5QgIYAUgAEjcKB2NvbXBpbGUYECABKAsyIC5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBDb21waWxlQgIYAUgAEkMKDnZpZXdfY29kZV9pdGVtGBYgASgLMiUuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwVmlld0NvZGVJdGVtQgIYAUgAEksKEnZpZXdfY29udGVudF9jaHVuaxgpIAEoCzIpLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcFZpZXdDb250ZW50Q2h1bmtCAhgBSAASSQoRdmlld19maWxlX291dGxpbmUYOiABKAsyKC5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBWaWV3RmlsZU91dGxpbmVCAhgBSAASSgoRdHJhamVjdG9yeV9zZWFyY2gYSCABKAsyKS5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBUcmFqZWN0b3J5U2VhcmNoQgIYAUgAEkIKDXRhc2tfYm91bmRhcnkYXSABKAsyJS5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBUYXNrQm91bmRhcnlCAhgBSAASPgoLbm90aWZ5X3VzZXIYXiABKAsyIy5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBOb3RpZnlVc2VyQgIYAUgAEkoKEWVwaGVtZXJhbF9tZXNzYWdlGGcgASgLMikuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwRXBoZW1lcmFsTWVzc2FnZUICGAFIABJDCg13b3Jrc3BhY2VfYXBpGIgBIAEoCzIlLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcFdvcmtzcGFjZUFQSUICGAFIABI8CgpwbGFuX2lucHV0GAggASgLMiIuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwUGxhbklucHV0QgIYAUgAEkQKDmZpbGVfYnJlYWtkb3duGBUgASgLMiYuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwRmlsZUJyZWFrZG93bkICGAFIABJBCg13cml0ZV90b19maWxlGBcgASgLMiQuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwV3JpdGVUb0ZpbGVCAhgBSAASQAoMcHJvcG9zZV9jb2RlGCAgASgLMiQuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwUHJvcG9zZUNvZGVCAhgBSAASUQoVc2VhcmNoX2tub3dsZWRnZV9iYXNlGCMgASgLMiwuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwU2VhcmNoS25vd2xlZGdlQmFzZUICGAFIABJRChVsb29rdXBfa25vd2xlZGdlX2Jhc2UYJyABKAsyLC5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBMb29rdXBLbm93bGVkZ2VCYXNlQgIYAUgAEkgKEG1hbmFnZXJfZmVlZGJhY2sYMCABKAsyKC5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBNYW5hZ2VyRmVlZGJhY2tCAhgBSAASSwoSdG9vbF9jYWxsX3Byb3Bvc2FsGDEgASgLMikuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwVG9vbENhbGxQcm9wb3NhbEICGAFIABJHChB0b29sX2NhbGxfY2hvaWNlGDIgASgLMicuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwVG9vbENhbGxDaG9pY2VCAhgBSAASSgoRdHJhamVjdG9yeV9jaG9pY2UYNCABKAsyKS5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBUcmFqZWN0b3J5Q2hvaWNlQgIYAUgAEk0KE2NoZWNrX2RlcGxveV9zdGF0dXMYOyABKAsyKi5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBDaGVja0RlcGxveVN0YXR1c0ICGAFIABJDCg5wb3N0X3ByX3Jldmlldxg8IAEoCzIlLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcFBvc3RQclJldmlld0ICGAFIABJNChNmaW5kX2FsbF9yZWZlcmVuY2VzGEEgASgLMiouZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwRmluZEFsbFJlZmVyZW5jZXNCAhgBSAASQAoMYnJhaW5fdXBkYXRlGEIgASgLMiQuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwQnJhaW5VcGRhdGVCAhgBSAASQgoNcmVhZF90ZXJtaW5hbBhNIAEoCzIlLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcFJlYWRUZXJtaW5hbEICGAFIABJLChJydW5fZXh0ZW5zaW9uX2NvZGUYRCABKAsyKS5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBSdW5FeHRlbnNpb25Db2RlQgIYAUgAEkoKEXByb3Bvc2FsX2ZlZWRiYWNrGEcgASgLMikuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwUHJvcG9zYWxGZWVkYmFja0ICGAFIABJGCg9yZXRyaWV2ZV9tZW1vcnkYKyABKAsyJy5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBSZXRyaWV2ZU1lbW9yeUICGAFIABI1CgZtZW1vcnkYJiABKAsyHy5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBNZW1vcnlCAhgBSAASRwoQb3Blbl9icm93c2VyX3VybBhDIAEoCzInLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcE9wZW5Ccm93c2VyVXJsQgIYAUgAElsKGmV4ZWN1dGVfYnJvd3Nlcl9qYXZhc2NyaXB0GEkgASgLMjEuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwRXhlY3V0ZUJyb3dzZXJKYXZhU2NyaXB0QgIYAUgAEksKEmxpc3RfYnJvd3Nlcl9wYWdlcxhKIAEoCzIpLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcExpc3RCcm93c2VyUGFnZXNCAhgBSAASWwoaY2FwdHVyZV9icm93c2VyX3NjcmVlbnNob3QYSyABKAsyMS5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBDYXB0dXJlQnJvd3NlclNjcmVlbnNob3RCAhgBSAASTQoTY2xpY2tfYnJvd3Nlcl9waXhlbBhMIAEoCzIqLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcENsaWNrQnJvd3NlclBpeGVsQgIYAUgAEl4KHGNhcHR1cmVfYnJvd3Nlcl9jb25zb2xlX2xvZ3MYTiABKAsyMi5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBDYXB0dXJlQnJvd3NlckNvbnNvbGVMb2dzQgIYAUgAEkkKEXJlYWRfYnJvd3Nlcl9wYWdlGE8gASgLMiguZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwUmVhZEJyb3dzZXJQYWdlQgIYAUgAEkUKD2Jyb3dzZXJfZ2V0X2RvbRhQIAEoCzImLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcEJyb3dzZXJHZXREb21CAhgBSAASQgoNYnJvd3Nlcl9pbnB1dBhWIAEoCzIlLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcEJyb3dzZXJJbnB1dEICGAFIABJLChJicm93c2VyX21vdmVfbW91c2UYVyABKAsyKS5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBCcm93c2VyTW92ZU1vdXNlQgIYAUgAElEKFWJyb3dzZXJfc2VsZWN0X29wdGlvbhhYIAEoCzIsLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcEJyb3dzZXJTZWxlY3RPcHRpb25CAhgBSAASSQoRYnJvd3Nlcl9zY3JvbGxfdXAYWSABKAsyKC5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBCcm93c2VyU2Nyb2xsVXBCAhgBSAASTQoTYnJvd3Nlcl9zY3JvbGxfZG93bhhaIAEoCzIqLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcEJyb3dzZXJTY3JvbGxEb3duQgIYAUgAElEKFWJyb3dzZXJfY2xpY2tfZWxlbWVudBhbIAEoCzIsLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcEJyb3dzZXJDbGlja0VsZW1lbnRCAhgBSAASYQodYnJvd3Nlcl9saXN0X25ldHdvcmtfcmVxdWVzdHMYiQEgASgLMjMuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwQnJvd3Nlckxpc3ROZXR3b3JrUmVxdWVzdHNCAhgBSAASXQobYnJvd3Nlcl9nZXRfbmV0d29ya19yZXF1ZXN0GIoBIAEoCzIxLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcEJyb3dzZXJHZXROZXR3b3JrUmVxdWVzdEICGAFIABJJChFicm93c2VyX3ByZXNzX2tleRhcIAEoCzIoLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcEJyb3dzZXJQcmVzc0tleUICGAFIABJIChBicm93c2VyX3N1YmFnZW50GGEgASgLMiguZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwQnJvd3NlclN1YmFnZW50QgIYAUgAElAKFGtub3dsZWRnZV9nZW5lcmF0aW9uGGYgASgLMiwuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwS25vd2xlZGdlR2VuZXJhdGlvbkICGAFIABJECg5icm93c2VyX3Njcm9sbBhlIAEoCzImLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcEJyb3dzZXJTY3JvbGxCAhgBSAASUQoVYnJvd3Nlcl9yZXNpemVfd2luZG93GG0gASgLMiwuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwQnJvd3NlclJlc2l6ZVdpbmRvd0ICGAFIABJbChticm93c2VyX2RyYWdfcGl4ZWxfdG9fcGl4ZWwYbiABKAsyMC5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBCcm93c2VyRHJhZ1BpeGVsVG9QaXhlbEICGAFIABJNChNicm93c2VyX21vdXNlX3doZWVsGH0gASgLMiouZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwQnJvd3Nlck1vdXNlV2hlZWxCAhgBSAASSAoQYnJvd3Nlcl9tb3VzZV91cBiGASABKAsyJy5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBCcm93c2VyTW91c2VVcEICGAFIABJMChJicm93c2VyX21vdXNlX2Rvd24YhwEgASgLMikuZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwQnJvd3Nlck1vdXNlRG93bkICGAFIABJQChRicm93c2VyX3JlZnJlc2hfcGFnZRiLASABKAsyKy5leGEuY29ydGV4X3BiLkNvcnRleFN0ZXBCcm93c2VyUmVmcmVzaFBhZ2VCAhgBSAASNQoLYXR0YWNobWVudHMYmwEgAygLMhQuZ29vZ2xlLnByb3RvYnVmLkFueUIJGAGgoPCYAewOEkAKEHVzZXJfYW5ub3RhdGlvbnMYRSABKAsyIi5leGEuY29ydGV4X3BiLlVzZXJTdGVwQW5ub3RhdGlvbnNCAhgBEjMKDXN1YnRyYWplY3RvcnkYBiABKAsyGC5nZW1pbmlfY29kZXIuVHJhamVjdG9yeUICGAESKQoMZ2VuZXJpY19zdGVwGJ8BIAEoCzISLmdlbWluaV9jb2Rlci5TdGVwQgYKBHN0ZXBKBAgCEANKBAgDEARKBAgREBJKBAgSEBNKBAgZEBpKBAgaEBtKBAgbEBxKBAgdEB5KBAghECJKBAg1EDZKBAg2EDdKBAg5EDpKBAgsEC1KBAgtEC5KBAguEC9KBAgzEDRKBAg9ED5KBAhGEEdKBAhREFJKBAhSEFNKBAhTEFRKBAhUEFVKBgiAARCBASqMAQoPRXhlY3V0aW9uU3RhdHVzEiAKHEVYRUNVVElPTl9TVEFUVVNfVU5TUEVDSUZJRUQQABIZChVFWEVDVVRJT05fU1RBVFVTX0lETEUQARIcChhFWEVDVVRJT05fU1RBVFVTX1JVTk5JTkcQAhIeChpFWEVDVVRJT05fU1RBVFVTX0NBTkNFTElORxADQj4KFmNvbS5nb29nbGUuZ2VtaW5pY29kZXJQAfICFU9QRU5fVE9fT1BBUVVFX0hZQlJJRNLvgJACBmxhdGVzdGIGcHJvdG8z",
    [
      file_third_party_gemini_coder_cider_proto_trajectory_steps,
      file_google_protobuf_any,
      file_google_protobuf_timestamp,
      file_storage_datapol_annotations_proto_semantic_annotations,
      cortexPb.file_third_party_jetski_cortex_pb_cortex,
      file_third_party_jetski_cortex_pb_custom_extensions,
    ]
  );
  geminiCoderTrajectoryPb.ConversationSchema = messageDesc(
    geminiCoderTrajectoryPb.file_third_party_gemini_coder_proto_trajectory,
    0
  );
  geminiCoderTrajectoryPb.ConversationStateSchema = messageDesc(
    geminiCoderTrajectoryPb.file_third_party_gemini_coder_proto_trajectory,
    1
  );
  geminiCoderTrajectoryPb.TrajectorySchema = messageDesc(
    geminiCoderTrajectoryPb.file_third_party_gemini_coder_proto_trajectory,
    2
  );
  geminiCoderTrajectoryPb.TaskDetailsSchema = messageDesc(
    geminiCoderTrajectoryPb.file_third_party_gemini_coder_proto_trajectory,
    3
  );
  geminiCoderTrajectoryPb.StepSchema = messageDesc(
    geminiCoderTrajectoryPb.file_third_party_gemini_coder_proto_trajectory,
    4
  );
  geminiCoderTrajectoryPb.ExecutionStatus = {
    UNSPECIFIED: 0,
    IDLE: 1,
    RUNNING: 2,
    CANCELING: 3,
  };
  geminiCoderTrajectoryPb.ExecutionStatus[geminiCoderTrajectoryPb.ExecutionStatus.UNSPECIFIED] =
    "UNSPECIFIED";
  geminiCoderTrajectoryPb.ExecutionStatus[geminiCoderTrajectoryPb.ExecutionStatus.IDLE] = "IDLE";
  geminiCoderTrajectoryPb.ExecutionStatus[geminiCoderTrajectoryPb.ExecutionStatus.RUNNING] =
    "RUNNING";
  geminiCoderTrajectoryPb.ExecutionStatus[geminiCoderTrajectoryPb.ExecutionStatus.CANCELING] =
    "CANCELING";
  geminiCoderTrajectoryPb.ExecutionStatusSchema = enumDesc(
    geminiCoderTrajectoryPb.file_third_party_gemini_coder_proto_trajectory,
    0
  );
  file_google_protobuf_source_context = fileDesc(
    "CiRnb29nbGUvcHJvdG9idWYvc291cmNlX2NvbnRleHQucHJvdG8SD2dvb2dsZS5wcm90b2J1ZiIiCg1Tb3VyY2VDb250ZXh0EhEKCWZpbGVfbmFtZRgBIAEoCUKKAQoTY29tLmdvb2dsZS5wcm90b2J1ZkISU291cmNlQ29udGV4dFByb3RvUAFaNmdvb2dsZS5nb2xhbmcub3JnL3Byb3RvYnVmL3R5cGVzL2tub3duL3NvdXJjZWNvbnRleHRwYqICA0dQQqoCHkdvb2dsZS5Qcm90b2J1Zi5XZWxsS25vd25UeXBlc2IGcHJvdG8z"
  );
  messageDesc(file_google_protobuf_source_context, 0);
  file_google_protobuf_type = fileDesc(
    "Chpnb29nbGUvcHJvdG9idWYvdHlwZS5wcm90bxIPZ29vZ2xlLnByb3RvYnVmIugBCgRUeXBlEgwKBG5hbWUYASABKAkSJgoGZmllbGRzGAIgAygLMhYuZ29vZ2xlLnByb3RvYnVmLkZpZWxkEg4KBm9uZW9mcxgDIAMoCRIoCgdvcHRpb25zGAQgAygLMhcuZ29vZ2xlLnByb3RvYnVmLk9wdGlvbhI2Cg5zb3VyY2VfY29udGV4dBgFIAEoCzIeLmdvb2dsZS5wcm90b2J1Zi5Tb3VyY2VDb250ZXh0EicKBnN5bnRheBgGIAEoDjIXLmdvb2dsZS5wcm90b2J1Zi5TeW50YXgSDwoHZWRpdGlvbhgHIAEoCSLVBQoFRmllbGQSKQoEa2luZBgBIAEoDjIbLmdvb2dsZS5wcm90b2J1Zi5GaWVsZC5LaW5kEjcKC2NhcmRpbmFsaXR5GAIgASgOMiIuZ29vZ2xlLnByb3RvYnVmLkZpZWxkLkNhcmRpbmFsaXR5Eg4KBm51bWJlchgDIAEoBRIMCgRuYW1lGAQgASgJEhAKCHR5cGVfdXJsGAYgASgJEhMKC29uZW9mX2luZGV4GAcgASgFEg4KBnBhY2tlZBgIIAEoCBIoCgdvcHRpb25zGAkgAygLMhcuZ29vZ2xlLnByb3RvYnVmLk9wdGlvbhIRCglqc29uX25hbWUYCiABKAkSFQoNZGVmYXVsdF92YWx1ZRgLIAEoCSLIAgoES2luZBIQCgxUWVBFX1VOS05PV04QABIPCgtUWVBFX0RPVUJMRRABEg4KClRZUEVfRkxPQVQQAhIOCgpUWVBFX0lOVDY0EAMSDwoLVFlQRV9VSU5UNjQQBBIOCgpUWVBFX0lOVDMyEAUSEAoMVFlQRV9GSVhFRDY0EAYSEAoMVFlQRV9GSVhFRDMyEAcSDQoJVFlQRV9CT09MEAgSDwoLVFlQRV9TVFJJTkcQCRIOCgpUWVBFX0dST1VQEAoSEAoMVFlQRV9NRVNTQUdFEAsSDgoKVFlQRV9CWVRFUxAMEg8KC1RZUEVfVUlOVDMyEA0SDQoJVFlQRV9FTlVNEA4SEQoNVFlQRV9TRklYRUQzMhAPEhEKDVRZUEVfU0ZJWEVENjQQEBIPCgtUWVBFX1NJTlQzMhAREg8KC1RZUEVfU0lOVDY0EBIidAoLQ2FyZGluYWxpdHkSFwoTQ0FSRElOQUxJVFlfVU5LTk9XThAAEhgKFENBUkRJTkFMSVRZX09QVElPTkFMEAESGAoUQ0FSRElOQUxJVFlfUkVRVUlSRUQQAhIYChRDQVJESU5BTElUWV9SRVBFQVRFRBADIt8BCgRFbnVtEgwKBG5hbWUYASABKAkSLQoJZW51bXZhbHVlGAIgAygLMhouZ29vZ2xlLnByb3RvYnVmLkVudW1WYWx1ZRIoCgdvcHRpb25zGAMgAygLMhcuZ29vZ2xlLnByb3RvYnVmLk9wdGlvbhI2Cg5zb3VyY2VfY29udGV4dBgEIAEoCzIeLmdvb2dsZS5wcm90b2J1Zi5Tb3VyY2VDb250ZXh0EicKBnN5bnRheBgFIAEoDjIXLmdvb2dsZS5wcm90b2J1Zi5TeW50YXgSDwoHZWRpdGlvbhgGIAEoCSJTCglFbnVtVmFsdWUSDAoEbmFtZRgBIAEoCRIOCgZudW1iZXIYAiABKAUSKAoHb3B0aW9ucxgDIAMoCzIXLmdvb2dsZS5wcm90b2J1Zi5PcHRpb24iOwoGT3B0aW9uEgwKBG5hbWUYASABKAkSIwoFdmFsdWUYAiABKAsyFC5nb29nbGUucHJvdG9idWYuQW55KkMKBlN5bnRheBIRCg1TWU5UQVhfUFJPVE8yEAASEQoNU1lOVEFYX1BST1RPMxABEhMKD1NZTlRBWF9FRElUSU9OUxACQnsKE2NvbS5nb29nbGUucHJvdG9idWZCCVR5cGVQcm90b1ABWi1nb29nbGUuZ29sYW5nLm9yZy9wcm90b2J1Zi90eXBlcy9rbm93bi90eXBlcGL4AQGiAgNHUEKqAh5Hb29nbGUuUHJvdG9idWYuV2VsbEtub3duVHlwZXNiBnByb3RvMw",
    [file_google_protobuf_any, file_google_protobuf_source_context]
  );
  messageDesc(file_google_protobuf_type, 0);
  messageDesc(file_google_protobuf_type, 1);
  enumDesc(file_google_protobuf_type, 1, 0);
  enumDesc(file_google_protobuf_type, 1, 1);
  messageDesc(file_google_protobuf_type, 2);
  messageDesc(file_google_protobuf_type, 3);
  messageDesc(file_google_protobuf_type, 4);
  enumDesc(file_google_protobuf_type, 0);
  file_google_protobuf_api = fileDesc(
    "Chlnb29nbGUvcHJvdG9idWYvYXBpLnByb3RvEg9nb29nbGUucHJvdG9idWYikgIKA0FwaRIMCgRuYW1lGAEgASgJEigKB21ldGhvZHMYAiADKAsyFy5nb29nbGUucHJvdG9idWYuTWV0aG9kEigKB29wdGlvbnMYAyADKAsyFy5nb29nbGUucHJvdG9idWYuT3B0aW9uEg8KB3ZlcnNpb24YBCABKAkSNgoOc291cmNlX2NvbnRleHQYBSABKAsyHi5nb29nbGUucHJvdG9idWYuU291cmNlQ29udGV4dBImCgZtaXhpbnMYBiADKAsyFi5nb29nbGUucHJvdG9idWYuTWl4aW4SJwoGc3ludGF4GAcgASgOMhcuZ29vZ2xlLnByb3RvYnVmLlN5bnRheBIPCgdlZGl0aW9uGAggASgJIu4BCgZNZXRob2QSDAoEbmFtZRgBIAEoCRIYChByZXF1ZXN0X3R5cGVfdXJsGAIgASgJEhkKEXJlcXVlc3Rfc3RyZWFtaW5nGAMgASgIEhkKEXJlc3BvbnNlX3R5cGVfdXJsGAQgASgJEhoKEnJlc3BvbnNlX3N0cmVhbWluZxgFIAEoCBIoCgdvcHRpb25zGAYgAygLMhcuZ29vZ2xlLnByb3RvYnVmLk9wdGlvbhIrCgZzeW50YXgYByABKA4yFy5nb29nbGUucHJvdG9idWYuU3ludGF4QgIYARITCgdlZGl0aW9uGAggASgJQgIYASIjCgVNaXhpbhIMCgRuYW1lGAEgASgJEgwKBHJvb3QYAiABKAlCdgoTY29tLmdvb2dsZS5wcm90b2J1ZkIIQXBpUHJvdG9QAVosZ29vZ2xlLmdvbGFuZy5vcmcvcHJvdG9idWYvdHlwZXMva25vd24vYXBpcGKiAgNHUEKqAh5Hb29nbGUuUHJvdG9idWYuV2VsbEtub3duVHlwZXNiBnByb3RvMw",
    [file_google_protobuf_source_context, file_google_protobuf_type]
  );
  messageDesc(file_google_protobuf_api, 0);
  messageDesc(file_google_protobuf_api, 1);
  messageDesc(file_google_protobuf_api, 2);
  file_google_protobuf_compiler_plugin = fileDesc(
    "CiVnb29nbGUvcHJvdG9idWYvY29tcGlsZXIvcGx1Z2luLnByb3RvEhhnb29nbGUucHJvdG9idWYuY29tcGlsZXIiRgoHVmVyc2lvbhINCgVtYWpvchgBIAEoBRINCgVtaW5vchgCIAEoBRINCgVwYXRjaBgDIAEoBRIOCgZzdWZmaXgYBCABKAkigQIKFENvZGVHZW5lcmF0b3JSZXF1ZXN0EhgKEGZpbGVfdG9fZ2VuZXJhdGUYASADKAkSEQoJcGFyYW1ldGVyGAIgASgJEjgKCnByb3RvX2ZpbGUYDyADKAsyJC5nb29nbGUucHJvdG9idWYuRmlsZURlc2NyaXB0b3JQcm90bxJFChdzb3VyY2VfZmlsZV9kZXNjcmlwdG9ycxgRIAMoCzIkLmdvb2dsZS5wcm90b2J1Zi5GaWxlRGVzY3JpcHRvclByb3RvEjsKEGNvbXBpbGVyX3ZlcnNpb24YAyABKAsyIS5nb29nbGUucHJvdG9idWYuY29tcGlsZXIuVmVyc2lvbiKSAwoVQ29kZUdlbmVyYXRvclJlc3BvbnNlEg0KBWVycm9yGAEgASgJEhoKEnN1cHBvcnRlZF9mZWF0dXJlcxgCIAEoBBIXCg9taW5pbXVtX2VkaXRpb24YAyABKAUSFwoPbWF4aW11bV9lZGl0aW9uGAQgASgFEkIKBGZpbGUYDyADKAsyNC5nb29nbGUucHJvdG9idWYuY29tcGlsZXIuQ29kZUdlbmVyYXRvclJlc3BvbnNlLkZpbGUafwoERmlsZRIMCgRuYW1lGAEgASgJEhcKD2luc2VydGlvbl9wb2ludBgCIAEoCRIPCgdjb250ZW50GA8gASgJEj8KE2dlbmVyYXRlZF9jb2RlX2luZm8YECABKAsyIi5nb29nbGUucHJvdG9idWYuR2VuZXJhdGVkQ29kZUluZm8iVwoHRmVhdHVyZRIQCgxGRUFUVVJFX05PTkUQABIbChdGRUFUVVJFX1BST1RPM19PUFRJT05BTBABEh0KGUZFQVRVUkVfU1VQUE9SVFNfRURJVElPTlMQAkJyChxjb20uZ29vZ2xlLnByb3RvYnVmLmNvbXBpbGVyQgxQbHVnaW5Qcm90b3NaKWdvb2dsZS5nb2xhbmcub3JnL3Byb3RvYnVmL3R5cGVzL3BsdWdpbnBiqgIYR29vZ2xlLlByb3RvYnVmLkNvbXBpbGVy",
    [file_google_protobuf_descriptor]
  );
  messageDesc(file_google_protobuf_compiler_plugin, 0);
  messageDesc(file_google_protobuf_compiler_plugin, 1);
  messageDesc(file_google_protobuf_compiler_plugin, 2);
  messageDesc(file_google_protobuf_compiler_plugin, 2, 0);
  enumDesc(file_google_protobuf_compiler_plugin, 2, 0);
  file_google_protobuf_cpp_features = fileDesc(
    "CiJnb29nbGUvcHJvdG9idWYvY3BwX2ZlYXR1cmVzLnByb3RvEgJwYiL8AwoLQ3BwRmVhdHVyZXMS+wEKEmxlZ2FjeV9jbG9zZWRfZW51bRgBIAEoCELeAYgBAZgBBJgBAaIBCRIEdHJ1ZRiEB6IBChIFZmFsc2UY5weyAbgBCOgHEOgHGq8BVGhlIGxlZ2FjeSBjbG9zZWQgZW51bSBiZWhhdmlvciBpbiBDKysgaXMgZGVwcmVjYXRlZCBhbmQgaXMgc2NoZWR1bGVkIHRvIGJlIHJlbW92ZWQgaW4gZWRpdGlvbiAyMDI1LiAgU2VlIGh0dHA6Ly9wcm90b2J1Zi5kZXYvcHJvZ3JhbW1pbmctZ3VpZGVzL2VudW0vI2NwcCBmb3IgbW9yZSBpbmZvcm1hdGlvbhJaCgtzdHJpbmdfdHlwZRgCIAEoDjIaLnBiLkNwcEZlYXR1cmVzLlN0cmluZ1R5cGVCKYgBAZgBBJgBAaIBCxIGU1RSSU5HGIQHogEJEgRWSUVXGOkHsgEDCOgHEkwKGmVudW1fbmFtZV91c2VzX3N0cmluZ192aWV3GAMgASgIQiiIAQGYAQaYAQGiAQoSBWZhbHNlGIQHogEJEgR0cnVlGOkHsgEDCOkHIkUKClN0cmluZ1R5cGUSFwoTU1RSSU5HX1RZUEVfVU5LTk9XThAAEggKBFZJRVcQARIICgRDT1JEEAISCgoGU1RSSU5HEAM6PwoDY3BwEhsuZ29vZ2xlLnByb3RvYnVmLkZlYXR1cmVTZXQY6AcgASgLMg8ucGIuQ3BwRmVhdHVyZXNSA2NwcA",
    [file_google_protobuf_descriptor]
  );
  messageDesc(file_google_protobuf_cpp_features, 0);
  enumDesc(file_google_protobuf_cpp_features, 0, 0);
  extDesc(file_google_protobuf_cpp_features, 0);
  file_google_protobuf_field_mask = fileDesc(
    "CiBnb29nbGUvcHJvdG9idWYvZmllbGRfbWFzay5wcm90bxIPZ29vZ2xlLnByb3RvYnVmIhoKCUZpZWxkTWFzaxINCgVwYXRocxgBIAMoCUKFAQoTY29tLmdvb2dsZS5wcm90b2J1ZkIORmllbGRNYXNrUHJvdG9QAVoyZ29vZ2xlLmdvbGFuZy5vcmcvcHJvdG9idWYvdHlwZXMva25vd24vZmllbGRtYXNrcGL4AQGiAgNHUEKqAh5Hb29nbGUuUHJvdG9idWYuV2VsbEtub3duVHlwZXNiBnByb3RvMw"
  );
  messageDesc(file_google_protobuf_field_mask, 0);
  file_google_protobuf_go_features = fileDesc(
    "CiFnb29nbGUvcHJvdG9idWYvZ29fZmVhdHVyZXMucHJvdG8SAnBiIvcECgpHb0ZlYXR1cmVzEqUBChpsZWdhY3lfdW5tYXJzaGFsX2pzb25fZW51bRgBIAEoCEKAAYgBAZgBBpgBAaIBCRIEdHJ1ZRiEB6IBChIFZmFsc2UY5weyAVsI6AcQ6AcaU1RoZSBsZWdhY3kgVW5tYXJzaGFsSlNPTiBBUEkgaXMgZGVwcmVjYXRlZCBhbmQgd2lsbCBiZSByZW1vdmVkIGluIGEgZnV0dXJlIGVkaXRpb24uEmoKCWFwaV9sZXZlbBgCIAEoDjIXLnBiLkdvRmVhdHVyZXMuQVBJTGV2ZWxCPogBAZgBA5gBAaIBGhIVQVBJX0xFVkVMX1VOU1BFQ0lGSUVEGIQHogEPEgpBUElfT1BBUVVFGOkHsgEDCOgHEmsKEXN0cmlwX2VudW1fcHJlZml4GAMgASgOMh4ucGIuR29GZWF0dXJlcy5TdHJpcEVudW1QcmVmaXhCMIgBAZgBBpgBB5gBAaIBGxIWU1RSSVBfRU5VTV9QUkVGSVhfS0VFUBiEB7IBAwjpByJTCghBUElMZXZlbBIZChVBUElfTEVWRUxfVU5TUEVDSUZJRUQQABIMCghBUElfT1BFThABEg4KCkFQSV9IWUJSSUQQAhIOCgpBUElfT1BBUVVFEAMikgEKD1N0cmlwRW51bVByZWZpeBIhCh1TVFJJUF9FTlVNX1BSRUZJWF9VTlNQRUNJRklFRBAAEhoKFlNUUklQX0VOVU1fUFJFRklYX0tFRVAQARIjCh9TVFJJUF9FTlVNX1BSRUZJWF9HRU5FUkFURV9CT1RIEAISGwoXU1RSSVBfRU5VTV9QUkVGSVhfU1RSSVAQAzo8CgJnbxIbLmdvb2dsZS5wcm90b2J1Zi5GZWF0dXJlU2V0GOoHIAEoCzIOLnBiLkdvRmVhdHVyZXNSAmdvQi9aLWdvb2dsZS5nb2xhbmcub3JnL3Byb3RvYnVmL3R5cGVzL2dvZmVhdHVyZXNwYg",
    [file_google_protobuf_descriptor]
  );
  messageDesc(file_google_protobuf_go_features, 0);
  enumDesc(file_google_protobuf_go_features, 0, 0);
  enumDesc(file_google_protobuf_go_features, 0, 1);
  extDesc(file_google_protobuf_go_features, 0);
  file_google_protobuf_java_features = fileDesc(
    "CiNnb29nbGUvcHJvdG9idWYvamF2YV9mZWF0dXJlcy5wcm90bxICcGIigwgKDEphdmFGZWF0dXJlcxL+AQoSbGVnYWN5X2Nsb3NlZF9lbnVtGAEgASgIQuEBiAEBmAEEmAEBogEJEgR0cnVlGIQHogEKEgVmYWxzZRjnB7IBuwEI6AcQ6AcasgFUaGUgbGVnYWN5IGNsb3NlZCBlbnVtIGJlaGF2aW9yIGluIEphdmEgaXMgZGVwcmVjYXRlZCBhbmQgaXMgc2NoZWR1bGVkIHRvIGJlIHJlbW92ZWQgaW4gZWRpdGlvbiAyMDI1LiAgU2VlIGh0dHA6Ly9wcm90b2J1Zi5kZXYvcHJvZ3JhbW1pbmctZ3VpZGVzL2VudW0vI2phdmEgZm9yIG1vcmUgaW5mb3JtYXRpb24uEp8CCg91dGY4X3ZhbGlkYXRpb24YAiABKA4yHy5wYi5KYXZhRmVhdHVyZXMuVXRmOFZhbGlkYXRpb25C5AGIAQGYAQSYAQGiAQwSB0RFRkFVTFQYhAeyAcgBCOgHEOkHGr8BVGhlIEphdmEtc3BlY2lmaWMgdXRmOCB2YWxpZGF0aW9uIGZlYXR1cmUgaXMgZGVwcmVjYXRlZCBhbmQgaXMgc2NoZWR1bGVkIHRvIGJlIHJlbW92ZWQgaW4gZWRpdGlvbiAyMDI1LiAgVXRmOCB2YWxpZGF0aW9uIGJlaGF2aW9yIHNob3VsZCB1c2UgdGhlIGdsb2JhbCBjcm9zcy1sYW5ndWFnZSB1dGY4X3ZhbGlkYXRpb24gZmVhdHVyZS4SMAoKbGFyZ2VfZW51bRgDIAEoCEIciAEBmAEGmAEBogEKEgVmYWxzZRiEB7IBAwjpBxJRCh91c2Vfb2xkX291dGVyX2NsYXNzbmFtZV9kZWZhdWx0GAQgASgIQiiIAQGYAQGiAQkSBHRydWUYhAeiAQoSBWZhbHNlGOkHsgEGCOkHIOkHEn8KEm5lc3RfaW5fZmlsZV9jbGFzcxgFIAEoDjI3LnBiLkphdmFGZWF0dXJlcy5OZXN0SW5GaWxlQ2xhc3NGZWF0dXJlLk5lc3RJbkZpbGVDbGFzc0IqiAEBmAEDmAEGmAEIogELEgZMRUdBQ1kYhAeiAQcSAk5PGOkHsgEDCOkHGnwKFk5lc3RJbkZpbGVDbGFzc0ZlYXR1cmUiWAoPTmVzdEluRmlsZUNsYXNzEh4KGk5FU1RfSU5fRklMRV9DTEFTU19VTktOT1dOEAASBgoCTk8QARIHCgNZRVMQAhIUCgZMRUdBQ1kQAxoIIgYI6Qcg6QdKCAgBEICAgIACIkYKDlV0ZjhWYWxpZGF0aW9uEhsKF1VURjhfVkFMSURBVElPTl9VTktOT1dOEAASCwoHREVGQVVMVBABEgoKBlZFUklGWRACSgQIBhAHOkIKBGphdmESGy5nb29nbGUucHJvdG9idWYuRmVhdHVyZVNldBjpByABKAsyEC5wYi5KYXZhRmVhdHVyZXNSBGphdmFCKAoTY29tLmdvb2dsZS5wcm90b2J1ZkIRSmF2YUZlYXR1cmVzUHJvdG8",
    [file_google_protobuf_descriptor]
  );
  messageDesc(file_google_protobuf_java_features, 0);
  messageDesc(file_google_protobuf_java_features, 0, 0);
  enumDesc(file_google_protobuf_java_features, 0, 0, 0);
  enumDesc(file_google_protobuf_java_features, 0, 0);
  extDesc(file_google_protobuf_java_features, 0);
  fromJsonDefaultOptions = {
    ignoreUnknownFields: false,
  };
  jsonUnknownEnumIgnoreSymbol = Symbol();
  jsonNullClearSymbol = Symbol();
  toJsonDefaultOptions = {
    alwaysEmitImplicit: false,
    enumAsInteger: false,
    useProtoFieldName: false,
  };
  jetskiCortexPb = {};
  jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex = fileDesc(
    "Cjd0aGlyZF9wYXJ0eS9qZXRza2kvamV0c2tpX2NvcnRleF9wYi9qZXRza2lfY29ydGV4LnByb3RvEhRleGEuamV0c2tpX2NvcnRleF9wYiJmCg5CYWNrZ3JvdW5kVGFzaxIyCg10YXNrX3NuYXBzaG90GAEgASgLMhsuZXhhLmNvcnRleF9wYi5UYXNrU25hcHNob3QSIAoEc3RlcBgCIAEoCzISLmdlbWluaV9jb2Rlci5TdGVwIvoICgxDYXNjYWRlU3RhdGUSEgoKY2FzY2FkZV9pZBgBIAEoCRIvCgZzdGF0dXMYAyABKA4yHy5leGEuY29ydGV4X3BiLkNhc2NhZGVSdW5TdGF0dXMSOgoRZXhlY3V0YWJsZV9zdGF0dXMYByABKA4yHy5leGEuY29ydGV4X3BiLkNhc2NhZGVSdW5TdGF0dXMSPQoUZXhlY3V0b3JfbG9vcF9zdGF0dXMYCCABKA4yHy5leGEuY29ydGV4X3BiLkNhc2NhZGVSdW5TdGF0dXMSOgoRZXhlY3V0b3JfbWV0YWRhdGEYBCABKAsyHy5leGEuY29ydGV4X3BiLkV4ZWN1dG9yTWV0YWRhdGESOwoSYXJ0aWZhY3Rfc25hcHNob3RzGAYgAygLMh8uZXhhLmNvcnRleF9wYi5BcnRpZmFjdFNuYXBzaG90EkAKFXRyYWplY3RvcnlfZmlsZV9kaWZmcxgJIAMoCzIhLmV4YS5jb3J0ZXhfcGIuVHJhamVjdG9yeUZpbGVEaWZmEj4KEGJhY2tncm91bmRfdGFza3MYDSADKAsyJC5leGEuamV0c2tpX2NvcnRleF9wYi5CYWNrZ3JvdW5kVGFzaxISCgpmdWxseV9pZGxlGA4gASgIEkYKFGNyZWRpdF91c2FnZV9zdW1tYXJ5GAwgASgLMiguZXhhLmpldHNraV9jb3J0ZXhfcGIuQ3JlZGl0VXNhZ2VTdW1tYXJ5EkYKFGNvbnRleHRfd2luZG93X3VzYWdlGBQgASgLMiguZXhhLmpldHNraV9jb3J0ZXhfcGIuQ29udGV4dFdpbmRvd1VzYWdlEjsKFnBlbmRpbmdfYWdlbnRfbWVzc2FnZXMYDyADKAsyGy5leGEuY29ydGV4X3BiLkFnZW50TWVzc2FnZRI/ChRhY2N1bXVsYXRlZF9zZWN0aW9ucxgQIAMoCzIhLmV4YS5jb3J0ZXhfcGIuQWNjdW11bGF0ZWRTZWN0aW9uEjUKC2FjdGl2ZV9ob29rGBEgASgLMiAuZXhhLmpldHNraV9jb3J0ZXhfcGIuSG9va1N0YXR1cxJFCgpzdGVwX2hvb2tzGBIgAygLMjEuZXhhLmpldHNraV9jb3J0ZXhfcGIuQ2FzY2FkZVN0YXRlLlN0ZXBIb29rc0VudHJ5Ej8KEGV4ZWN1dGlvbl9zdGF0dXMYEyABKAsyJS5leGEuamV0c2tpX2NvcnRleF9wYi5FeGVjdXRpb25TdGF0dXMSMAoKdHJhamVjdG9yeRgCIAEoCzIYLmdlbWluaV9jb2Rlci5UcmFqZWN0b3J5QgIYARpSCg5TdGVwSG9va3NFbnRyeRILCgNrZXkYASABKAUSLwoFdmFsdWUYAiABKAsyIC5leGEuamV0c2tpX2NvcnRleF9wYi5Ib29rU3RhdHVzOgI4AUoECAUQBkoECAoQC0oECAsQDFIMcXVldWVkX3N0ZXBzUhNiYWNrZ3JvdW5kX2NvbW1hbmRzUhNoYXNfYWN0aXZlX2NoaWxkcmVuIoYOChBBZ2VudFN0YXRlVXBkYXRlEhcKD2NvbnZlcnNhdGlvbl9pZBgBIAEoCRIVCg10cmFqZWN0b3J5X2lkGAIgASgJEi8KBnN0YXR1cxgDIAEoDjIfLmV4YS5jb3J0ZXhfcGIuQ2FzY2FkZVJ1blN0YXR1cxI6ChFleGVjdXRhYmxlX3N0YXR1cxgEIAEoDjIfLmV4YS5jb3J0ZXhfcGIuQ2FzY2FkZVJ1blN0YXR1cxI9ChRleGVjdXRvcl9sb29wX3N0YXR1cxgFIAEoDjIfLmV4YS5jb3J0ZXhfcGIuQ2FzY2FkZVJ1blN0YXR1cxI6ChFleGVjdXRvcl9tZXRhZGF0YRgGIAEoCzIfLmV4YS5jb3J0ZXhfcGIuRXhlY3V0b3JNZXRhZGF0YRJGChZtYWluX3RyYWplY3RvcnlfdXBkYXRlGAcgASgLMiYuZXhhLmpldHNraV9jb3J0ZXhfcGIuVHJhamVjdG9yeVVwZGF0ZRJjChVzdWJ0cmFqZWN0b3J5X3VwZGF0ZXMYCCADKAsyQC5leGEuamV0c2tpX2NvcnRleF9wYi5BZ2VudFN0YXRlVXBkYXRlLlN1YnRyYWplY3RvcnlVcGRhdGVzRW50cnlCAhgBElAKGWFydGlmYWN0X3NuYXBzaG90c191cGRhdGUYCiABKAsyLS5leGEuamV0c2tpX2NvcnRleF9wYi5BcnRpZmFjdFNuYXBzaG90c1VwZGF0ZRJVChx0cmFqZWN0b3J5X2ZpbGVfZGlmZnNfdXBkYXRlGAsgASgLMi8uZXhhLmpldHNraV9jb3J0ZXhfcGIuVHJhamVjdG9yeUZpbGVEaWZmc1VwZGF0ZRJMChdiYWNrZ3JvdW5kX3Rhc2tzX3VwZGF0ZRgRIAEoCzIrLmV4YS5qZXRza2lfY29ydGV4X3BiLkJhY2tncm91bmRUYXNrc1VwZGF0ZRJGChRjcmVkaXRfdXNhZ2Vfc3VtbWFyeRgPIAEoCzIoLmV4YS5qZXRza2lfY29ydGV4X3BiLkNyZWRpdFVzYWdlU3VtbWFyeRJDCgxjb3N0X3N1bW1hcnkYECABKAsyLS5leGEuamV0c2tpX2NvcnRleF9wYi5Db252ZXJzYXRpb25Db3N0U3VtbWFyeRISCgpmdWxseV9pZGxlGBIgASgIEj0KD2NvbXBhY3Rpb25faW5mbxgTIAEoCzIkLmV4YS5qZXRza2lfY29ydGV4X3BiLkNvbXBhY3Rpb25JbmZvElcKHXBlbmRpbmdfYWdlbnRfbWVzc2FnZXNfdXBkYXRlGBQgASgLMjAuZXhhLmpldHNraV9jb3J0ZXhfcGIuUGVuZGluZ0FnZW50TWVzc2FnZXNVcGRhdGUSEQoJYm9va21hcmtzGBUgAygJElQKG2FjY3VtdWxhdGVkX3NlY3Rpb25zX3VwZGF0ZRgWIAEoCzIvLmV4YS5qZXRza2lfY29ydGV4X3BiLkFjY3VtdWxhdGVkU2VjdGlvbnNVcGRhdGUSNQoLYWN0aXZlX2hvb2sYFyABKAsyIC5leGEuamV0c2tpX2NvcnRleF9wYi5Ib29rU3RhdHVzEkkKCnN0ZXBfaG9va3MYGCADKAsyNS5leGEuamV0c2tpX2NvcnRleF9wYi5BZ2VudFN0YXRlVXBkYXRlLlN0ZXBIb29rc0VudHJ5Ej8KEGV4ZWN1dGlvbl9zdGF0dXMYGSABKAsyJS5leGEuamV0c2tpX2NvcnRleF9wYi5FeGVjdXRpb25TdGF0dXMSFgoOb3Blbl9lbHNld2hlcmUYGiABKAgSNwoMdHVybnNfdXBkYXRlGBsgASgLMiEuZXhhLmpldHNraV9jb3J0ZXhfcGIuVHVybnNVcGRhdGUSRgoUY29udGV4dF93aW5kb3dfdXNhZ2UYHCABKAsyKC5leGEuamV0c2tpX2NvcnRleF9wYi5Db250ZXh0V2luZG93VXNhZ2UaYwoZU3VidHJhamVjdG9yeVVwZGF0ZXNFbnRyeRILCgNrZXkYASABKAkSNQoFdmFsdWUYAiABKAsyJi5leGEuamV0c2tpX2NvcnRleF9wYi5UcmFqZWN0b3J5VXBkYXRlOgI4ARpSCg5TdGVwSG9va3NFbnRyeRILCgNrZXkYASABKAUSLwoFdmFsdWUYAiABKAsyIC5leGEuamV0c2tpX2NvcnRleF9wYi5Ib29rU3RhdHVzOgI4AUoECAkQCkoECAwQDUoECA0QDkoECA4QD1ITcXVldWVkX3N0ZXBzX3VwZGF0ZVIaYmFja2dyb3VuZF9jb21tYW5kc191cGRhdGVSIXN0ZXBfc2NvcGVkX3N1YnRyYWplY3RvcnlfdXBkYXRlc1ITaGFzX2FjdGl2ZV9jaGlsZHJlbiJcChlBY2N1bXVsYXRlZFNlY3Rpb25zVXBkYXRlEj8KFGFjY3VtdWxhdGVkX3NlY3Rpb25zGAEgAygLMiEuZXhhLmNvcnRleF9wYi5BY2N1bXVsYXRlZFNlY3Rpb24iMwoOQ29tcGFjdGlvbkluZm8SIQoZY29tcGFjdGVkX2F0X3N0ZXBfaW5kaWNlcxgBIAMoBSKCAQoKSG9va1N0YXR1cxIxCglob29rX3R5cGUYASABKA4yHi5leGEuamV0c2tpX2NvcnRleF9wYi5Ib29rVHlwZRIRCglob29rX25hbWUYAiABKAkSLgoKc3RhcnRlZF9hdBgDIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXAieAoPRXhlY3V0aW9uU3RhdHVzEhgKDmluaXRpYWxpemF0aW9uGAEgASgJSAASQQoNbW9kZWxfcmVxdWVzdBgCIAEoCzIoLmV4YS5qZXRza2lfY29ydGV4X3BiLk1vZGVsUmVxdWVzdFN0YXR1c0gAQggKBnN0YXR1cyJpChJNb2RlbFJlcXVlc3RTdGF0dXMSDwoHYXR0ZW1wdBgBIAEoBRIUCgxtYXhfYXR0ZW1wdHMYAiABKAUSLAoIcmV0cnlfYXQYAyABKAsyGi5nb29nbGUucHJvdG9idWYuVGltZXN0YW1wIroBChBNb2RlbFByaWNpbmdJbmZvEiYKHmlucHV0X3ByaWNlX3Blcl9taWxsaW9uX3Rva2VucxgBIAEoAhInCh9vdXRwdXRfcHJpY2VfcGVyX21pbGxpb25fdG9rZW5zGAIgASgCEisKI2NhY2hlX3JlYWRfcHJpY2VfcGVyX21pbGxpb25fdG9rZW5zGAMgASgCEhIKCm1vZGVsX25hbWUYBCABKAkSFAoMaXNfZXN0aW1hdGVkGAUgASgIIjoKDENvc3RDYXRlZ29yeRIOCgZ0b2tlbnMYASABKAMSGgoSZXN0aW1hdGVkX2Nvc3RfdXNkGAIgASgCIvgEChJDb3N0RGlzcGxheVNlY3Rpb24SMQoFaW5wdXQYASABKAsyIi5leGEuamV0c2tpX2NvcnRleF9wYi5Db3N0Q2F0ZWdvcnkSNgoKY2FjaGVfcmVhZBgCIAEoCzIiLmV4YS5qZXRza2lfY29ydGV4X3BiLkNvc3RDYXRlZ29yeRIyCgZvdXRwdXQYAyABKAsyIi5leGEuamV0c2tpX2NvcnRleF9wYi5Db3N0Q2F0ZWdvcnkSNAoIdGhpbmtpbmcYBCABKAsyIi5leGEuamV0c2tpX2NvcnRleF9wYi5Db3N0Q2F0ZWdvcnkSNAoIcmVzcG9uc2UYBSABKAsyIi5leGEuamV0c2tpX2NvcnRleF9wYi5Db3N0Q2F0ZWdvcnkSGAoQZ2VuZXJhdGlvbl9jb3VudBgIIAEoBRIaChJlc3RpbWF0ZWRfY29zdF91c2QYCSABKAISNwoHcHJpY2luZxgKIAEoCzImLmV4YS5qZXRza2lfY29ydGV4X3BiLk1vZGVsUHJpY2luZ0luZm8SNQoFdG9vbHMYBiABKAsyIi5leGEuamV0c2tpX2NvcnRleF9wYi5Db3N0Q2F0ZWdvcnlCAhgBElcKDnRvb2xfYnJlYWtkb3duGAcgAygLMjsuZXhhLmpldHNraV9jb3J0ZXhfcGIuQ29zdERpc3BsYXlTZWN0aW9uLlRvb2xCcmVha2Rvd25FbnRyeUICGAEaWAoSVG9vbEJyZWFrZG93bkVudHJ5EgsKA2tleRgBIAEoCRIxCgV2YWx1ZRgCIAEoCzIiLmV4YS5qZXRza2lfY29ydGV4X3BiLkNvc3RDYXRlZ29yeToCOAEiyQEKD1R1cm5Db3N0U3VtbWFyeRI2CgR0dXJuGAEgASgLMiguZXhhLmpldHNraV9jb3J0ZXhfcGIuQ29zdERpc3BsYXlTZWN0aW9uEjoKCHN1YmFnZW50GAIgASgLMiguZXhhLmpldHNraV9jb3J0ZXhfcGIuQ29zdERpc3BsYXlTZWN0aW9uEkIKEGN1bXVsYXRpdmVfdG90YWwYAyABKAsyKC5leGEuamV0c2tpX2NvcnRleF9wYi5Db3N0RGlzcGxheVNlY3Rpb24i8QMKF0NvbnZlcnNhdGlvbkNvc3RTdW1tYXJ5ElAKCnR1cm5fY29zdHMYASADKAsyPC5leGEuamV0c2tpX2NvcnRleF9wYi5Db252ZXJzYXRpb25Db3N0U3VtbWFyeS5UdXJuQ29zdHNFbnRyeRI0CgV0b3RhbBgCIAEoCzIlLmV4YS5qZXRza2lfY29ydGV4X3BiLlR1cm5Db3N0U3VtbWFyeRJYCg5zdWJhZ2VudF9jb3N0cxgEIAMoCzJALmV4YS5qZXRza2lfY29ydGV4X3BiLkNvbnZlcnNhdGlvbkNvc3RTdW1tYXJ5LlN1YmFnZW50Q29zdHNFbnRyeRI7CgdwcmljaW5nGAMgASgLMiYuZXhhLmpldHNraV9jb3J0ZXhfcGIuTW9kZWxQcmljaW5nSW5mb0ICGAEaVwoOVHVybkNvc3RzRW50cnkSCwoDa2V5GAEgASgJEjQKBXZhbHVlGAIgASgLMiUuZXhhLmpldHNraV9jb3J0ZXhfcGIuVHVybkNvc3RTdW1tYXJ5OgI4ARpeChJTdWJhZ2VudENvc3RzRW50cnkSCwoDa2V5GAEgASgJEjcKBXZhbHVlGAIgASgLMiguZXhhLmpldHNraV9jb3J0ZXhfcGIuQ29zdERpc3BsYXlTZWN0aW9uOgI4ASKAAgoUQ29zdEFjY3VtdWxhdG9yU3RhdGUSTAoKZXhlY3V0aW9ucxgBIAMoCzI4LmV4YS5qZXRza2lfY29ydGV4X3BiLkNvc3RBY2N1bXVsYXRvclN0YXRlLkV4ZWN1dGlvbkNvc3QSOwoJcm9sbGVkX3VwGAIgASgLMiguZXhhLmpldHNraV9jb3J0ZXhfcGIuQ29zdERpc3BsYXlTZWN0aW9uGl0KDUV4ZWN1dGlvbkNvc3QSFAoMZXhlY3V0aW9uX2lkGAEgASgJEjYKBGNvc3QYAiABKAsyKC5leGEuamV0c2tpX2NvcnRleF9wYi5Db3N0RGlzcGxheVNlY3Rpb24iwwYKEFRyYWplY3RvcnlVcGRhdGUSNwoMc3RlcHNfdXBkYXRlGAEgASgLMiEuZXhhLmpldHNraV9jb3J0ZXhfcGIuU3RlcHNVcGRhdGUSUgoaZ2VuZXJhdG9yX21ldGFkYXRhc191cGRhdGUYAiABKAsyLi5leGEuamV0c2tpX2NvcnRleF9wYi5HZW5lcmF0b3JNZXRhZGF0YXNVcGRhdGUSUAoZZXhlY3V0b3JfbWV0YWRhdGFzX3VwZGF0ZRgDIAEoCzItLmV4YS5qZXRza2lfY29ydGV4X3BiLkV4ZWN1dG9yTWV0YWRhdGFzVXBkYXRlEkEKD3RyYWplY3RvcnlfdHlwZRgEIAEoDjIjLmV4YS5jb3J0ZXhfcGIuQ29ydGV4VHJhamVjdG9yeVR5cGVIAIgBARI5CghtZXRhZGF0YRgFIAEoCzInLmV4YS5jb3J0ZXhfcGIuQ29ydGV4VHJhamVjdG9yeU1ldGFkYXRhEi8KBnN0YXR1cxgGIAEoDjIfLmV4YS5jb3J0ZXhfcGIuQ2FzY2FkZVJ1blN0YXR1cxI6Cg9sYXN0X3N0ZXBfZXJyb3IYByABKAsyIS5leGEuY29ydGV4X3BiLkNvcnRleEVycm9yRGV0YWlscxI1Cg5sYXN0X3N0ZXBfdHlwZRgIIAEoDjIdLmV4YS5jb3J0ZXhfcGIuQ29ydGV4U3RlcFR5cGUSTgoNd2FpdGluZ19zdGVwcxgJIAMoCzIzLmV4YS5qZXRza2lfY29ydGV4X3BiLkNvcnRleFRyYWplY3RvcnlTdGVwV2l0aEluZGV4QgIYARIXCgpmdWxseV9pZGxlGAogASgISAGIAQESDgoGa2lsbGVkGAsgASgIEkMKEXBhcmVudF9yZWZlcmVuY2VzGAwgAygLMiguZXhhLmNvcnRleF9wYi5Db3J0ZXhUcmFqZWN0b3J5UmVmZXJlbmNlEk0KGGJhdHRsZV9tb2RlX2luZm9zX3VwZGF0ZRgNIAEoCzIrLmV4YS5qZXRza2lfY29ydGV4X3BiLkJhdHRsZU1vZGVJbmZvc1VwZGF0ZUISChBfdHJhamVjdG9yeV90eXBlQg0KC19mdWxseV9pZGxlIokBCgtTdGVwc1VwZGF0ZRIPCgdpbmRpY2VzGAEgAygNEiEKBXN0ZXBzGAIgAygLMhIuZ2VtaW5pX2NvZGVyLlN0ZXASFAoMdG90YWxfbGVuZ3RoGAMgASgNEjAKC3BhZ2VfYm91bmRzGAQgASgLMhsuZXhhLmpldHNraV9jb3J0ZXhfcGIuU2xpY2UifQoLVHVybnNVcGRhdGUSLwoFdHVybnMYBCADKAsyIC5leGEuamV0c2tpX2NvcnRleF9wYi5UdXJuSGVhZGVyEhQKDHRvdGFsX2xlbmd0aBgCIAEoDUoECAEQAkoECAMQBFIHaW5kaWNlc1ISc3RhcnRfc3RlcF9pbmRpY2VzImUKClR1cm5IZWFkZXISDQoFaW5kZXgYASABKA0SGAoQc3RhcnRfc3RlcF9pbmRleBgCIAEoDRIuCgpzdGFydF90aW1lGAMgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcCJpCgtUdXJuU3VtbWFyeRIYChBzdGFydF9zdGVwX2luZGV4GAEgASgNEiYKCmZpcnN0X3N0ZXAYAiABKAsyEi5nZW1pbmlfY29kZXIuU3RlcBIYChByZXNwb25zZV9wcmV2aWV3GAMgASgJIrwBChhHZW5lcmF0b3JNZXRhZGF0YXNVcGRhdGUSDwoHaW5kaWNlcxgBIAMoDRJHChNnZW5lcmF0b3JfbWV0YWRhdGFzGAIgAygLMiouZXhhLmNvcnRleF9wYi5Db3J0ZXhTdGVwR2VuZXJhdG9yTWV0YWRhdGESFAoMdG90YWxfbGVuZ3RoGAMgASgNEjAKC3BhZ2VfYm91bmRzGAQgASgLMhsuZXhhLmpldHNraV9jb3J0ZXhfcGIuU2xpY2UirwEKF0V4ZWN1dG9yTWV0YWRhdGFzVXBkYXRlEg8KB2luZGljZXMYASADKA0SOwoSZXhlY3V0b3JfbWV0YWRhdGFzGAIgAygLMh8uZXhhLmNvcnRleF9wYi5FeGVjdXRvck1ldGFkYXRhEhQKDHRvdGFsX2xlbmd0aBgDIAEoDRIwCgtwYWdlX2JvdW5kcxgEIAEoCzIbLmV4YS5qZXRza2lfY29ydGV4X3BiLlNsaWNlIngKFUJhdHRsZU1vZGVJbmZvc1VwZGF0ZRIPCgdpbmRpY2VzGAEgAygNEjgKEWJhdHRsZV9tb2RlX2luZm9zGAIgAygLMh0uZXhhLmNvcnRleF9wYi5CYXR0bGVNb2RlSW5mbxIUCgx0b3RhbF9sZW5ndGgYAyABKA0ifQoXQXJ0aWZhY3RTbmFwc2hvdHNVcGRhdGUSDwoHaW5kaWNlcxgBIAMoDRI7ChJhcnRpZmFjdF9zbmFwc2hvdHMYAiADKAsyHy5leGEuY29ydGV4X3BiLkFydGlmYWN0U25hcHNob3QSFAoMdG90YWxfbGVuZ3RoGAMgASgNIoQBChlUcmFqZWN0b3J5RmlsZURpZmZzVXBkYXRlEg8KB2luZGljZXMYASADKA0SQAoVdHJhamVjdG9yeV9maWxlX2RpZmZzGAIgAygLMiEuZXhhLmNvcnRleF9wYi5UcmFqZWN0b3J5RmlsZURpZmYSFAoMdG90YWxfbGVuZ3RoGAMgASgNIn4KFUJhY2tncm91bmRUYXNrc1VwZGF0ZRIPCgdpbmRpY2VzGAEgAygNEj4KEGJhY2tncm91bmRfdGFza3MYAiADKAsyJC5leGEuamV0c2tpX2NvcnRleF9wYi5CYWNrZ3JvdW5kVGFzaxIUCgx0b3RhbF9sZW5ndGgYAyABKA0igAEKGlBlbmRpbmdBZ2VudE1lc3NhZ2VzVXBkYXRlEg8KB2luZGljZXMYASADKA0SOwoWcGVuZGluZ19hZ2VudF9tZXNzYWdlcxgCIAMoCzIbLmV4YS5jb3J0ZXhfcGIuQWdlbnRNZXNzYWdlEhQKDHRvdGFsX2xlbmd0aBgDIAEoDSKFAQoPQ29uc3VtZWRDcmVkaXRzEj8KB2NyZWRpdHMYASADKAsyLi5nb29nbGUuaW50ZXJuYWwuY2xvdWQuY29kZS52MWludGVybmFsLkNyZWRpdHMSGAoQZmlyc3Rfc3RlcF9pbmRleBgCIAEoDRIXCg9sYXN0X3N0ZXBfaW5kZXgYAyABKA0i5wEKEkNvbnRleHRXaW5kb3dVc2FnZRIgChhnZW5lcmF0b3JfbWV0YWRhdGFfaW5kZXgYASABKA0SFwoPbGFzdF9zdGVwX2luZGV4GAIgASgNEh0KFWVzdGltYXRlZF90b2tlbnNfdXNlZBgDIAEoBRIaChJtYXhfY29udGV4dF90b2tlbnMYBCABKAUSNwoMdG9rZW5fZ3JvdXBzGAUgAygLMiEuZXhhLmNvcnRleF9wYi5Ub3BMZXZlbFRva2VuR3JvdXASIgoaZXN0aW1hdGVkX2FmdGVyX2NvbXBhY3Rpb24YBiABKAgiVQoSQ3JlZGl0VXNhZ2VTdW1tYXJ5Ej8KEGNvbnN1bWVkX2NyZWRpdHMYASADKAsyJS5leGEuamV0c2tpX2NvcnRleF9wYi5Db25zdW1lZENyZWRpdHMi/wEKEkltcGxpY2l0VHJhamVjdG9yeRIsCgp0cmFqZWN0b3J5GAEgASgLMhguZ2VtaW5pX2NvZGVyLlRyYWplY3RvcnkSOAoQdHJhamVjdG9yeV9zY29wZRgFIAEoCzIeLmV4YS5jb3J0ZXhfcGIuVHJhamVjdG9yeVNjb3BlSgQIAhADSgQIAxAESgQIBBAFSgQIBhAHSgQIBxAIUhNiYWNrZ3JvdW5kX3Jlc2VhcmNoUiRtYWlubGluZV9zdGVwX2NvdW50X2F0X2xhc3RfcmVzZWFyY2hSDXdvcmtzcGFjZV91cmlSDGdpdF9yb290X3VyaVILYnJhbmNoX25hbWUi+AEKGEJhc2VUcmFqZWN0b3J5SWRlbnRpZmllchIUCgpjYXNjYWRlX2lkGAEgASgJSAASLgoKdHJhamVjdG9yeRgEIAEoCzIYLmdlbWluaV9jb2Rlci5UcmFqZWN0b3J5SAASPQoJZm9ya19mcm9tGAUgASgLMiguZXhhLmpldHNraV9jb3J0ZXhfcGIuRm9ya0Zyb21JZGVudGlmaWVySAASKgocaW1wbGljaXRfdHJhamVjdG9yeV9maWxlX3VyaRgCIAEoCUICGAFIABIdCg9sYXN0X2FjdGl2ZV9kb2MYAyABKAhCAhgBSABCDAoKaWRlbnRpZmllciKCAQoSRm9ya0Zyb21JZGVudGlmaWVyEhIKCmNhc2NhZGVfaWQYASABKAkSEgoKc3RlcF9pbmRleBgCIAEoBRJECg5yZWZlcmVuY2VfdHlwZRgDIAEoDjIsLmV4YS5jb3J0ZXhfcGIuQ29ydGV4VHJhamVjdG9yeVJlZmVyZW5jZVR5cGUiVQodQ29ydGV4VHJhamVjdG9yeVN0ZXBXaXRoSW5kZXgSIAoEc3RlcBgBIAEoCzISLmdlbWluaV9jb2Rlci5TdGVwEhIKCnN0ZXBfaW5kZXgYAiABKA0ikAkKF0NvbnZlcnNhdGlvbkFubm90YXRpb25zEhIKBXRpdGxlGAEgASgJSACIAQESDAoEdGFncxgDIAMoCRIVCghhcmNoaXZlZBgEIAEoCEgBiAEBEj0KGWFyY2hpdmFsX3N0YXR1c190aW1lc3RhbXAYBSABKAsyGi5nb29nbGUucHJvdG9idWYuVGltZXN0YW1wEhQKB3N0YXJyZWQYBiABKAhIAogBARI3ChNsYXN0X3VzZXJfdmlld190aW1lGAcgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcBIdChBtYXJrZWRfYXNfdW5yZWFkGAggASgISAOIAQESGQoIZ3JvdXBfaWQYCSABKAlCAhgBSASIAQESHAoLZ3JvdXBfaW5kZXgYCiABKAVCAhgBSAWIAQESIgoRZ3JvdXBfZGVzY3JpcHRpb24YCyABKAlCAhgBSAaIAQESEwoGcGlubmVkGAwgASgISAeIAQESCwoDY2xzGA0gAygDEh8KDmFjdGl2ZV9wcm9maWxlGA4gASgJQgIYAUgIiAEBEiIKFWNvbnZlcnNhdGlvbl9ncm91cF9pZBgPIAEoCUgJiAEBEj8KEXNlbnNpdGl2aXR5X2xldmVsGBAgASgOMh8uZXhhLmNvcnRleF9wYi5TZW5zaXRpdml0eUxldmVsSAqIAQESIQoZc2lkZV9xdWVzdGlvbl9jYXNjYWRlX2lkcxgRIAMoCRJjChRzaWRlX3F1ZXN0aW9uX3RpdGxlcxgSIAMoCzJFLmV4YS5qZXRza2lfY29ydGV4X3BiLkNvbnZlcnNhdGlvbkFubm90YXRpb25zLlNpZGVRdWVzdGlvblRpdGxlc0VudHJ5EkwKEXBlcm1pc3Npb25fcHJlc2V0GBMgASgOMiwuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkFnZW50UGVybWlzc2lvblByZXNldEgLiAEBEj4KC2Nvb3JkaW5hdG9yGBQgASgLMikuZXhhLmpldHNraV9jb3J0ZXhfcGIuQ29vcmRpbmF0b3JTZXR0aW5ncxIZCgxwbGFuX2V4ZWN1dGUYFSABKAhIDIgBARI4CgxjbGlfc2V0dGluZ3MYFiABKAsyIi5leGEuY29kZWl1bV9jb21tb25fcGIuQ2xpU2V0dGluZ3MaOQoXU2lkZVF1ZXN0aW9uVGl0bGVzRW50cnkSCwoDa2V5GAEgASgJEg0KBXZhbHVlGAIgASgJOgI4AUIICgZfdGl0bGVCCwoJX2FyY2hpdmVkQgoKCF9zdGFycmVkQhMKEV9tYXJrZWRfYXNfdW5yZWFkQgsKCV9ncm91cF9pZEIOCgxfZ3JvdXBfaW5kZXhCFAoSX2dyb3VwX2Rlc2NyaXB0aW9uQgkKB19waW5uZWRCEQoPX2FjdGl2ZV9wcm9maWxlQhgKFl9jb252ZXJzYXRpb25fZ3JvdXBfaWRCFAoSX3NlbnNpdGl2aXR5X2xldmVsQhQKEl9wZXJtaXNzaW9uX3ByZXNldEIPCg1fcGxhbl9leGVjdXRlSgQIAhADIn4KE0Nvb3JkaW5hdG9yU2V0dGluZ3MSDAoEaWNvbhgBIAEoCRINCgVjb2xvchgCIAEoCRIMCgRnb2FsGAMgASgJEjwKCXJlc291cmNlcxgEIAMoCzIpLmV4YS5qZXRza2lfY29ydGV4X3BiLkNvb3JkaW5hdG9yUmVzb3VyY2UiOAoTQ29vcmRpbmF0b3JSZXNvdXJjZRIMCgR0eXBlGAEgASgJEhMKC3Jlc291cmNlX2lkGAIgASgJIjwKClZvaWNlQ2hhdHMSLgoFY2hhdHMYASADKAsyHy5leGEuamV0c2tpX2NvcnRleF9wYi5Wb2ljZUNoYXQi4QEKCVZvaWNlQ2hhdBIuCgpzdGFydGVkX2F0GAEgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcBIuCgpzdG9wcGVkX2F0GAIgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcBIyCgVsaW5lcxgDIAMoCzIjLmV4YS5qZXRza2lfY29ydGV4X3BiLlZvaWNlQ2hhdExpbmUSDwoHc3VtbWFyeRgEIAEoCRIWCg5zdW1tYXJ5X3BvaW50cxgFIAMoCRIXCg9zdW1tYXJ5X3BlbmRpbmcYBiABKAgi+gEKDVZvaWNlQ2hhdExpbmUSNgoEcm9sZRgBIAEoDjIoLmV4YS5qZXRza2lfY29ydGV4X3BiLlZvaWNlQ2hhdExpbmUuUm9sZRIMCgR0ZXh0GAIgASgJEigKBHRpbWUYAyABKAsyGi5nb29nbGUucHJvdG9idWYuVGltZXN0YW1wEhkKDHNwb2tlbl9jaGFycxgEIAEoBUgAiAEBIk0KBFJvbGUSFAoQUk9MRV9VTlNQRUNJRklFRBAAEg0KCVJPTEVfVVNFUhABEg4KClJPTEVfVk9JQ0UQAhIQCgxST0xFX0hBTkRPRkYQA0IPCg1fc3Bva2VuX2NoYXJzIlMKFENvbnZlcnNhdGlvbkNoYXB0ZXJzEjsKCGNoYXB0ZXJzGAEgAygLMikuZXhhLmpldHNraV9jb3J0ZXhfcGIuQ29udmVyc2F0aW9uQ2hhcHRlciKSAQoTQ29udmVyc2F0aW9uQ2hhcHRlchIYChBzdGFydF9zdGVwX2luZGV4GAEgASgFEiAKGGVuZF9zdGVwX2luZGV4X2V4Y2x1c2l2ZRgCIAEoBRINCgV0aXRsZRgDIAEoCRIwCgxnZW5lcmF0ZWRfYXQYBCABKAsyGi5nb29nbGUucHJvdG9idWYuVGltZXN0YW1wIuAKChhDYXNjYWRlVHJhamVjdG9yeVN1bW1hcnkSDwoHc3VtbWFyeRgBIAEoCRISCgpzdGVwX2NvdW50GAIgASgNEjYKEmxhc3RfbW9kaWZpZWRfdGltZRgDIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXASFQoNdHJhamVjdG9yeV9pZBgEIAEoCRIvCgZzdGF0dXMYBSABKA4yHy5leGEuY29ydGV4X3BiLkNhc2NhZGVSdW5TdGF0dXMSMAoMY3JlYXRlZF90aW1lGAcgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcBJKCg13YWl0aW5nX3N0ZXBzGAggAygLMjMuZXhhLmpldHNraV9jb3J0ZXhfcGIuQ29ydGV4VHJhamVjdG9yeVN0ZXBXaXRoSW5kZXgSOgoKd29ya3NwYWNlcxgJIAMoCzImLmV4YS5jb3J0ZXhfcGIuQ29ydGV4V29ya3NwYWNlTWV0YWRhdGESOAoUbGFzdF91c2VyX2lucHV0X3RpbWUYCiABKAsyGi5nb29nbGUucHJvdG9idWYuVGltZXN0YW1wEicKGmxhc3RfdXNlcl9pbnB1dF9zdGVwX2luZGV4GBAgASgNSACIAQESWAoXbGF0ZXN0X25vdGlmeV91c2VyX3N0ZXAYDCABKAsyMy5leGEuamV0c2tpX2NvcnRleF9wYi5Db3J0ZXhUcmFqZWN0b3J5U3RlcFdpdGhJbmRleEICGAESWgoZbGF0ZXN0X3Rhc2tfYm91bmRhcnlfc3RlcBgOIAEoCzIzLmV4YS5qZXRza2lfY29ydGV4X3BiLkNvcnRleFRyYWplY3RvcnlTdGVwV2l0aEluZGV4QgIYARJCCgthbm5vdGF0aW9ucxgPIAEoCzItLmV4YS5qZXRza2lfY29ydGV4X3BiLkNvbnZlcnNhdGlvbkFubm90YXRpb25zEkQKE3RyYWplY3RvcnlfbWV0YWRhdGEYESABKAsyJy5leGEuY29ydGV4X3BiLkNvcnRleFRyYWplY3RvcnlNZXRhZGF0YRIfChNoYXNfYWN0aXZlX2NoaWxkcmVuGBIgASgIQgIYARI3ChBiYXR0bGVfbW9kZV9pbmZvGBMgASgLMh0uZXhhLmNvcnRleF9wYi5CYXR0bGVNb2RlSW5mbxI1CgZzb3VyY2UYFCABKA4yJS5leGEuY29ydGV4X3BiLkNvcnRleFRyYWplY3RvcnlTb3VyY2USFgoObm90X2Z1bGx5X2lkbGUYFSABKAgSPAoPdHJhamVjdG9yeV90eXBlGBYgASgOMiMuZXhhLmNvcnRleF9wYi5Db3J0ZXhUcmFqZWN0b3J5VHlwZRITCgZraWxsZWQYFyABKAhIAYgBARIjChtmb3JrX3BhcmVudF9jb252ZXJzYXRpb25faWQYGCABKAkSEwoLaW50ZXJydXB0ZWQYGSABKAgSFAoMaGFzX2FjdGl2aXR5GBogASgIEg0KBWNsb3VkGBsgASgIElQKImxhdGVzdF9leGVjdXRvcl90ZXJtaW5hdGlvbl9yZWFzb24YHCABKA4yKC5leGEuY29ydGV4X3BiLkV4ZWN1dG9yVGVybWluYXRpb25SZWFzb24SHQoVYmFja2dyb3VuZF90YXNrX2NvdW50GB0gASgNEh0KFWhhc19ydW5uaW5nX3N1YmFnZW50cxgeIAEoCBIXCg9jb2RlX3Jldmlld19pZHMYHyADKAlCHQobX2xhc3RfdXNlcl9pbnB1dF9zdGVwX2luZGV4QgkKB19raWxsZWRKBAgGEAdKBAgLEAxKBAgNEA4i0gEKGkNhc2NhZGVUcmFqZWN0b3J5U3VtbWFyaWVzElIKCXN1bW1hcmllcxgBIAMoCzI/LmV4YS5qZXRza2lfY29ydGV4X3BiLkNhc2NhZGVUcmFqZWN0b3J5U3VtbWFyaWVzLlN1bW1hcmllc0VudHJ5GmAKDlN1bW1hcmllc0VudHJ5EgsKA2tleRgBIAEoCRI9CgV2YWx1ZRgCIAEoCzIuLmV4YS5qZXRza2lfY29ydGV4X3BiLkNhc2NhZGVUcmFqZWN0b3J5U3VtbWFyeToCOAEiegoQQ29ydGV4U3RlcFVwZGF0ZRISCgpzdGVwX2luZGV4GAEgASgNEiIKBHN0ZXAYAiABKAsyEi5nZW1pbmlfY29kZXIuU3RlcEgAQggKBnVwZGF0ZUoECAMQBEoECAQQBVIGc3RhdHVzUhB1c2VyX2Fubm90YXRpb25zIlYKBVNsaWNlEhMKC3N0YXJ0X2luZGV4GAEgASgFEiAKE2VuZF9pbmRleF9leGNsdXNpdmUYAiABKAVIAIgBAUIWChRfZW5kX2luZGV4X2V4Y2x1c2l2ZSK5AwoeU3RyZWFtQWdlbnRTdGF0ZVVwZGF0ZXNSZXF1ZXN0EhcKD2NvbnZlcnNhdGlvbl9pZBgBIAEoCRIVCg1zdWJzY3JpYmVyX2lkGAIgASgJEj4KGWluaXRpYWxfc3RlcHNfcGFnZV9ib3VuZHMYAyABKAsyGy5leGEuamV0c2tpX2NvcnRleF9wYi5TbGljZRJNChR0cmFqZWN0b3J5X3ZlcmJvc2l0eRgEIAEoDjIvLmV4YS5qZXRza2lfY29ydGV4X3BiLkNsaWVudFRyYWplY3RvcnlWZXJib3NpdHkSTAonaW5pdGlhbF9nZW5lcmF0b3JfbWV0YWRhdGFzX3BhZ2VfYm91bmRzGAUgASgLMhsuZXhhLmpldHNraV9jb3J0ZXhfcGIuU2xpY2USSwomaW5pdGlhbF9leGVjdXRvcl9tZXRhZGF0YXNfcGFnZV9ib3VuZHMYBiABKAsyGy5leGEuamV0c2tpX2NvcnRleF9wYi5TbGljZRIbChNkaXNhYmxlX3JlaHlkcmF0aW9uGAcgASgIEiAKGGVuYWJsZV9sYXRlbmN5X3RlbGVtZXRyeRgIIAEoCCJZCh9TdHJlYW1BZ2VudFN0YXRlVXBkYXRlc1Jlc3BvbnNlEjYKBnVwZGF0ZRgBIAEoCzImLmV4YS5qZXRza2lfY29ydGV4X3BiLkFnZW50U3RhdGVVcGRhdGUijwIKG0FnZW50U3RhdGVQYWdlVXBkYXRlUmVxdWVzdBIXCg9jb252ZXJzYXRpb25faWQYASABKAkSFQoNc3Vic2NyaWJlcl9pZBgCIAEoCRI1ChBzdGVwX3BhZ2VfYm91bmRzGAMgASgLMhsuZXhhLmpldHNraV9jb3J0ZXhfcGIuU2xpY2USRAofZ2VuZXJhdG9yX21ldGFkYXRhc19wYWdlX2JvdW5kcxgEIAEoCzIbLmV4YS5qZXRza2lfY29ydGV4X3BiLlNsaWNlEkMKHmV4ZWN1dG9yX21ldGFkYXRhc19wYWdlX2JvdW5kcxgFIAEoCzIbLmV4YS5qZXRza2lfY29ydGV4X3BiLlNsaWNlIh4KHEFnZW50U3RhdGVQYWdlVXBkYXRlUmVzcG9uc2UqrwEKCEhvb2tUeXBlEhkKFUhPT0tfVFlQRV9VTlNQRUNJRklFRBAAEhwKGEhPT0tfVFlQRV9QUkVfSU5WT0NBVElPThABEh0KGUhPT0tfVFlQRV9QT1NUX0lOVk9DQVRJT04QAhISCg5IT09LX1RZUEVfU1RPUBADEhoKFkhPT0tfVFlQRV9QUkVfVE9PTF9VU0UQBBIbChdIT09LX1RZUEVfUE9TVF9UT09MX1VTRRAFKsIBChlDbGllbnRUcmFqZWN0b3J5VmVyYm9zaXR5EisKJ0NMSUVOVF9UUkFKRUNUT1JZX1ZFUkJPU0lUWV9VTlNQRUNJRklFRBAAEikKIUNMSUVOVF9UUkFKRUNUT1JZX1ZFUkJPU0lUWV9ERUJVRxABGgIIARInCiNDTElFTlRfVFJBSkVDVE9SWV9WRVJCT1NJVFlfUFJPRF9VSRACEiQKIENMSUVOVF9UUkFKRUNUT1JZX1ZFUkJPU0lUWV9GVUxMEANCKAokY29tLmV4YWZ1bmN0aW9uLmNvZGVpdW0uamV0c2tpY29ydGV4UAFiBnByb3RvMw",
    [
      file_google_internal_cloud_code_v1internal_credits,
      file_google_protobuf_timestamp,
      geminiCoderTrajectoryPb.file_third_party_gemini_coder_proto_trajectory,
      codeiumCommonPb.file_third_party_jetski_codeium_common_pb_codeium_common,
      cortexPb.file_third_party_jetski_cortex_pb_cortex,
    ]
  );
  jetskiCortexPb.BackgroundTaskSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    0
  );
  jetskiCortexPb.CascadeStateSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    1
  );
  jetskiCortexPb.AgentStateUpdateSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    2
  );
  jetskiCortexPb.AccumulatedSectionsUpdateSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    3
  );
  jetskiCortexPb.CompactionInfoSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    4
  );
  jetskiCortexPb.HookStatusSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    5
  );
  jetskiCortexPb.ExecutionStatusSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    6
  );
  jetskiCortexPb.ModelRequestStatusSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    7
  );
  jetskiCortexPb.ModelPricingInfoSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    8
  );
  jetskiCortexPb.CostCategorySchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    9
  );
  jetskiCortexPb.CostDisplaySectionSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    10
  );
  jetskiCortexPb.TurnCostSummarySchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    11
  );
  jetskiCortexPb.ConversationCostSummarySchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    12
  );
  jetskiCortexPb.CostAccumulatorStateSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    13
  );
  jetskiCortexPb.CostAccumulatorState_ExecutionCostSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    13,
    0
  );
  jetskiCortexPb.TrajectoryUpdateSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    14
  );
  jetskiCortexPb.StepsUpdateSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    15
  );
  jetskiCortexPb.TurnsUpdateSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    16
  );
  jetskiCortexPb.TurnHeaderSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    17
  );
  jetskiCortexPb.TurnSummarySchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    18
  );
  jetskiCortexPb.GeneratorMetadatasUpdateSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    19
  );
  jetskiCortexPb.ExecutorMetadatasUpdateSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    20
  );
  jetskiCortexPb.BattleModeInfosUpdateSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    21
  );
  jetskiCortexPb.ArtifactSnapshotsUpdateSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    22
  );
  jetskiCortexPb.TrajectoryFileDiffsUpdateSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    23
  );
  jetskiCortexPb.BackgroundTasksUpdateSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    24
  );
  jetskiCortexPb.PendingAgentMessagesUpdateSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    25
  );
  jetskiCortexPb.ConsumedCreditsSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    26
  );
  jetskiCortexPb.ContextWindowUsageSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    27
  );
  jetskiCortexPb.CreditUsageSummarySchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    28
  );
  jetskiCortexPb.ImplicitTrajectorySchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    29
  );
  jetskiCortexPb.BaseTrajectoryIdentifierSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    30
  );
  jetskiCortexPb.ForkFromIdentifierSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    31
  );
  jetskiCortexPb.CortexTrajectoryStepWithIndexSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    32
  );
  jetskiCortexPb.ConversationAnnotationsSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    33
  );
  jetskiCortexPb.CoordinatorSettingsSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    34
  );
  jetskiCortexPb.CoordinatorResourceSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    35
  );
  jetskiCortexPb.VoiceChatsSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    36
  );
  jetskiCortexPb.VoiceChatSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    37
  );
  jetskiCortexPb.VoiceChatLineSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    38
  );
  jetskiCortexPb.VoiceChatLine_Role = {
    UNSPECIFIED: 0,
    USER: 1,
    VOICE: 2,
    HANDOFF: 3,
  };
  jetskiCortexPb.VoiceChatLine_Role[jetskiCortexPb.VoiceChatLine_Role.UNSPECIFIED] = "UNSPECIFIED";
  jetskiCortexPb.VoiceChatLine_Role[jetskiCortexPb.VoiceChatLine_Role.USER] = "USER";
  jetskiCortexPb.VoiceChatLine_Role[jetskiCortexPb.VoiceChatLine_Role.VOICE] = "VOICE";
  jetskiCortexPb.VoiceChatLine_Role[jetskiCortexPb.VoiceChatLine_Role.HANDOFF] = "HANDOFF";
  jetskiCortexPb.VoiceChatLine_RoleSchema = enumDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    38,
    0
  );
  jetskiCortexPb.ConversationChaptersSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    39
  );
  jetskiCortexPb.ConversationChapterSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    40
  );
  jetskiCortexPb.CascadeTrajectorySummarySchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    41
  );
  jetskiCortexPb.CascadeTrajectorySummariesSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    42
  );
  jetskiCortexPb.CortexStepUpdateSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    43
  );
  jetskiCortexPb.SliceSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    44
  );
  jetskiCortexPb.StreamAgentStateUpdatesRequestSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    45
  );
  jetskiCortexPb.StreamAgentStateUpdatesResponseSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    46
  );
  jetskiCortexPb.AgentStatePageUpdateRequestSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    47
  );
  jetskiCortexPb.AgentStatePageUpdateResponseSchema = messageDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    48
  );
  jetskiCortexPb.HookType = {
    UNSPECIFIED: 0,
    PRE_INVOCATION: 1,
    POST_INVOCATION: 2,
    STOP: 3,
    PRE_TOOL_USE: 4,
    POST_TOOL_USE: 5,
  };
  jetskiCortexPb.HookType[jetskiCortexPb.HookType.UNSPECIFIED] = "UNSPECIFIED";
  jetskiCortexPb.HookType[jetskiCortexPb.HookType.PRE_INVOCATION] = "PRE_INVOCATION";
  jetskiCortexPb.HookType[jetskiCortexPb.HookType.POST_INVOCATION] = "POST_INVOCATION";
  jetskiCortexPb.HookType[jetskiCortexPb.HookType.STOP] = "STOP";
  jetskiCortexPb.HookType[jetskiCortexPb.HookType.PRE_TOOL_USE] = "PRE_TOOL_USE";
  jetskiCortexPb.HookType[jetskiCortexPb.HookType.POST_TOOL_USE] = "POST_TOOL_USE";
  jetskiCortexPb.HookTypeSchema = enumDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    0
  );
  jetskiCortexPb.ClientTrajectoryVerbosity = {
    UNSPECIFIED: 0,
    DEBUG: 1,
    PROD_UI: 2,
    FULL: 3,
  };
  jetskiCortexPb.ClientTrajectoryVerbosity[jetskiCortexPb.ClientTrajectoryVerbosity.UNSPECIFIED] =
    "UNSPECIFIED";
  jetskiCortexPb.ClientTrajectoryVerbosity[jetskiCortexPb.ClientTrajectoryVerbosity.DEBUG] =
    "DEBUG";
  jetskiCortexPb.ClientTrajectoryVerbosity[jetskiCortexPb.ClientTrajectoryVerbosity.PROD_UI] =
    "PROD_UI";
  jetskiCortexPb.ClientTrajectoryVerbosity[jetskiCortexPb.ClientTrajectoryVerbosity.FULL] = "FULL";
  jetskiCortexPb.ClientTrajectoryVerbositySchema = enumDesc(
    jetskiCortexPb.file_third_party_jetski_jetski_cortex_pb_jetski_cortex,
    1
  );
  weakMap5 = new WeakMap();
  weakMap4 = new WeakMap();
  turnRevisionCounter = 0;
  UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  generateUuid = (function () {
    if (typeof crypto === "object" && typeof crypto.randomUUID === "function")
      return crypto.randomUUID.bind(crypto);
    var uint8Array = new Uint8Array(16),
      byteToHex = [];
    for (let c = 0; c < 256; c++) byteToHex.push(c.toString(16).padStart(2, "0"));
    return function () {
      crypto.getRandomValues(uint8Array);
      uint8Array[6] = (uint8Array[6] & 15) | 64;
      uint8Array[8] = (uint8Array[8] & 63) | 128;
      var index = 0;
      var uuid = byteToHex[uint8Array[index++]];
      uuid += byteToHex[uint8Array[index++]];
      uuid += byteToHex[uint8Array[index++]];
      uuid += byteToHex[uint8Array[index++]];
      uuid = uuid + "-" + byteToHex[uint8Array[index++]];
      uuid += byteToHex[uint8Array[index++]];
      uuid = uuid + "-" + byteToHex[uint8Array[index++]];
      uuid += byteToHex[uint8Array[index++]];
      uuid = uuid + "-" + byteToHex[uint8Array[index++]];
      uuid += byteToHex[uint8Array[index++]];
      uuid = uuid + "-" + byteToHex[uint8Array[index++]];
      uuid += byteToHex[uint8Array[index++]];
      uuid += byteToHex[uint8Array[index++]];
      uuid += byteToHex[uint8Array[index++]];
      uuid += byteToHex[uint8Array[index++]];
      return (uuid += byteToHex[uint8Array[index++]]);
    };
  })();
  Emitter3 = class {
    constructor() {
      this._listeners = new Set();
    }
    get event() {
      if (!this.JSC$5866__event) {
        this.JSC$5866__event = (listener, thisArgs) => {
          var boundListener = thisArgs ? listener.bind(thisArgs) : listener;
          this._listeners.add(boundListener);
          return {
            dispose: () => {
              this._listeners.delete(boundListener);
            },
          };
        };
      }
      return this.JSC$5866__event;
    }
    fire(event) {
      for (let listener of this._listeners)
        try {
          listener(event);
        } catch (error) {
          console.error("Error in event listener:", error);
        }
    }
    dispose() {
      this._listeners.clear();
    }
  };
  FILENAME_TO_LANGUAGE = {
    build: "python",
    "build.bazel": "python",
    workspace: "python",
    "workspace.bazel": "python",
    "module.bazel": "python",
    ".bazelrc": "bash",
    ".luacheckrc": "lua",
    ".rprofile": "r",
    ".renviron": "bash",
    namespace: "r",
    "lean-toolchain": "lean",
    _coqproject: "coq",
    _rocqproject: "rocq",
    root: "isabelle",
    owners: "yaml",
    "android.bp": "gn",
  };
  EXTENSION_TO_LANGUAGE = {
    py: "python",
    pyi: "python",
    bzl: "python",
    bazel: "python",
    scl: "python",
    star: "python",
    sky: "python",
    sh: "bash",
    zsh: "bash",
    bazelrc: "bash",
    cc: "cpp",
    cppm: "cpp",
    cxx: "cpp",
    cu: "cpp",
    cuh: "cpp",
    h: "cpp",
    hpp: "cpp",
    hh: "cpp",
    hxx: "cpp",
    kt: "kotlin",
    kts: "kotlin",
    proto: "protobuf",
    textproto: "protobuf",
    txtpb: "protobuf",
    pbtxt: "protobuf",
    pbtext: "protobuf",
    sqlx: "sql",
    pls: "plsql",
    pck: "plsql",
    pkb: "plsql",
    pks: "plsql",
    plb: "plsql",
    rs: "rust",
    f: "fortran",
    "for": "fortran",
    f77: "fortran",
    f90: "fortran",
    f95: "fortran",
    f03: "fortran",
    f08: "fortran",
    f18: "fortran",
    ftn: "fortran",
    fpp: "fortran",
    vb: "visual-basic",
    vba: "visual-basic",
    vbs: "vbnet",
    bas: "basic",
    m: "objectivec",
    mm: "objectivec",
    js: "javascript",
    mjs: "javascript",
    cjs: "javascript",
    ts: "typescript",
    mts: "typescript",
    cts: "typescript",
    ps1: "powershell",
    psm1: "powershell",
    psd1: "powershell",
    rb: "ruby",
    cs: "csharp",
    fs: "fsharp",
    fsx: "fsharp",
    fsi: "fsharp",
    ml: "ocaml",
    mli: "ocaml",
    clj: "clojure",
    cljs: "clojure",
    cljc: "clojure",
    edn: "clojure",
    pl: "perl",
    pm: "perl",
    jl: "julia",
    r: "r",
    rmd: "rmd",
    rmarkdown: "rmd",
    rprofile: "r",
    renviron: "bash",
    luau: "lua",
    cr: "crystal",
    sol: "solidity",
    yml: "yaml",
    md: "markdown",
    tex: "latex",
    ltx: "latex",
    sty: "latex",
    erl: "erlang",
    hrl: "erlang",
    sc: "scala",
    sbt: "scala",
    ex: "elixir",
    exs: "elixir",
    hs: "haskell",
    lhs: "haskell",
    v: "verilog",
    vh: "verilog",
    sv: "systemverilog",
    svh: "systemverilog",
    vhd: "vhdl",
    cl: "opencl",
    ocl: "opencl",
    x: "dslx",
    fir: "firrtl",
    thy: "isabelle",
    lagda: "agda",
    "agda-lib": "agda",
    idr: "idris",
    lidr: "idris",
    ipkg: "idris",
    pro: "prolog",
    plt: "prolog",
    pas: "pascal",
    pp: "pascal",
    dpr: "pascal",
    lpr: "pascal",
    asm: "nasm",
    s: "nasm",
    libsonnet: "jsonnet",
    jinja2: "jinja",
    j2: "jinja",
    gni: "gn",
    bp: "gn",
    rkt: "racket",
    rktl: "racket",
    rktd: "racket",
    scrbl: "racket",
    lsp: "lisp",
    asd: "lisp",
    el: "lisp",
    scm: "scheme",
    ss: "scheme",
    sld: "scheme",
    sig: "sml",
    fun: "sml",
    zon: "zig",
    bf: "brainfuck",
    cob: "cobol",
    cbl: "cobol",
    ccp: "cobol",
    cpy: "cobol",
    adb: "ada",
    ads: "ada",
    ab4: "abap",
    asddls: "abap",
    tk: "tcl",
    mlx: "matlab",
    fth: "forth",
    "4th": "forth",
    prg: "foxpro",
    fxp: "foxpro",
    dyalog: "apl",
    st: "smalltalk",
  };
  isWindows2 = false;
  if (typeof process === "object") {
    isWindows2 = process.platform === "win32";
  } else {
    if (typeof navigator === "object") {
      isWindows2 = navigator.userAgent.indexOf("Windows") >= 0;
    }
  }
  _schemePattern = /^\w[\w\d+.-]*$/;
  _singleSlashStart = /^\//;
  _doubleSlashStart = /^\/\//;
  _uriRegexp = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/;
  URI = class {
    constructor(path, authority, pathValue, query, fragment, strict = false) {
      if (typeof path === "object") {
        this.scheme = path.scheme || "";
        this.authority = path.authority || "";
        this.path = path.path || "";
        this.query = path.query || "";
        this.fragment = path.fragment || "";
      } else {
        this.scheme = path || strict ? path : "file";
        this.authority = authority || "";
        path = pathValue || "";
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
        _validateUri(this, strict);
      }
    }
    get fsPath() {
      return uriToFsPath(this);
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
        : new Uri(scheme, authority, path, query, fragment);
    }
    toString(skipEncoding = false) {
      return _asFormatted(this, skipEncoding);
    }
    toJSON() {
      return this;
    }
  };
  _sep = isWindows2 ? 1 : undefined;
  Uri = class UriImpl extends URI {
    constructor() {
      super(...arguments);
      this.JSC$5878__fsPath = this.JSC$5878__formatted = null;
    }
    get fsPath() {
      if (!this.JSC$5878__fsPath) {
        this.JSC$5878__fsPath = uriToFsPath(this);
      }
      return this.JSC$5878__fsPath;
    }
    toString(skipEncoding = false) {
      if (skipEncoding) return _asFormatted(this, true);
      if (!this.JSC$5878__formatted) {
        this.JSC$5878__formatted = _asFormatted(this, false);
      }
      return this.JSC$5878__formatted;
    }
    toJSON() {
      var json = {
        $mid: 1,
      };
      if (this.JSC$5878__fsPath) {
        json.fsPath = this.JSC$5878__fsPath;
        json._sep = _sep;
      }
      if (this.JSC$5878__formatted) {
        json.external = this.JSC$5878__formatted;
      }
      if (this.path) {
        json.path = this.path;
      }
      if (this.scheme) {
        json.scheme = this.scheme;
      }
      if (this.authority) {
        json.authority = this.authority;
      }
      if (this.query) {
        json.query = this.query;
      }
      if (this.fragment) {
        json.fragment = this.fragment;
      }
      return json;
    }
  };
  encodeTable = {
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
  _rEncodedAsHex = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
  isWindows = false;
  isMacintosh = false;
  _language = "en";
  _userAgent = undefined;
  globals = globalThis;
  nlsNodeProcess = undefined;
  if (typeof globals.vscode !== "undefined" && typeof globals.vscode.process !== "undefined") {
    nlsNodeProcess = globals.vscode.process;
  } else {
    if (typeof process !== "undefined" && typeof process?.versions?.node === "string") {
      nlsNodeProcess = process;
    }
  }
  isNlsElectronRenderer =
    typeof nlsNodeProcess?.versions?.electron === "string" && nlsNodeProcess?.type === "renderer";
  if (typeof nlsNodeProcess === "object") {
    isWindows = nlsNodeProcess.platform === "win32";
    isMacintosh = nlsNodeProcess.platform === "darwin";
    _language = "en";
    let VSCODE_NLS_CONFIG = nlsNodeProcess.env.VSCODE_NLS_CONFIG;
    if (VSCODE_NLS_CONFIG)
      try {
        _language = JSON.parse(VSCODE_NLS_CONFIG).resolvedLanguage || "en";
      } catch (error) {}
  } else if (typeof navigator !== "object" || isNlsElectronRenderer)
    console.error("Unable to resolve platform.");
  else {
    _userAgent = navigator.userAgent;
    isWindows = _userAgent.indexOf("Windows") >= 0;
    isMacintosh = _userAgent.indexOf("Macintosh") >= 0;
    if (!(_userAgent.indexOf("Macintosh") >= 0 || _userAgent.indexOf("iPad") >= 0))
      _userAgent.indexOf("iPhone");
    _userAgent.indexOf("Linux");
    _userAgent.indexOf("CrOS");
    _userAgent?.indexOf("Mobi");
    _language = globalThis._VSCODE_NLS_LANGUAGE || "en";
    navigator.language.toLowerCase();
  }
  (function (languageNs) {
    languageNs.value = function () {
      return _language;
    };
    languageNs.isDefaultVariant = function () {
      return _language.length === 2
        ? _language === "en"
        : _language.length >= 3
          ? _language[0] === "e" && _language[1] === "n" && _language[2] === "-"
          : false;
    };
    languageNs.isDefault = function () {
      return _language === "en";
    };
  })((Language ||= {}));
  setTimeout0IsFaster = typeof globals.postMessage === "function" && !globals.importScripts;
  (() => {
    if (setTimeout0IsFaster) {
      let pendingCallbacks = [];
      globals.addEventListener("message", (event) => {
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
        globals.postMessage(
          {
            vscodeScheduleAsyncWork: id,
          },
          "*"
        );
      };
    }
    return (callback) => setTimeout(callback);
  })();
  isChrome = !!(_userAgent && _userAgent.indexOf("Chrome") >= 0);
  if (_userAgent) {
    _userAgent.indexOf("Firefox");
  }
  if (!isChrome && _userAgent) {
    _userAgent.indexOf("Safari");
  }
  if (_userAgent) {
    _userAgent.indexOf("Edg/");
  }
  if (_userAgent) {
    _userAgent.indexOf("Android");
  }
  if (_userAgent) {
    _userAgent.indexOf("Electron");
  }
  vscode = globalThis.vscode;
  if (typeof vscode !== "undefined" && typeof vscode.process !== "undefined") {
    let vscodeProcess = vscode.process;
    safeProcess2 = {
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
    safeProcess2 =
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
              return isWindows ? "win32" : isMacintosh ? "darwin" : "linux";
            },
            get arch() {},
            get env() {
              return {};
            },
            cwd() {
              return "/";
            },
          };
  cwd2 = safeProcess2.cwd;
  ErrorInvalidArgType = class InvalidArgTypeError extends Error {
    constructor(name, expected, actual) {
      if (typeof expected === "string" && expected.indexOf("not ") === 0) {
        var determiner = "must not be";
        expected = expected.replace(/^not /, "");
      } else determiner = "must be";
      var argKind = name.indexOf(".") !== -1 ? "property" : "argument";
      super(
        `The "${name}" ${argKind} ${determiner} of type ${expected}. Received type ${typeof actual}`
      );
      this.code = "ERR_INVALID_ARG_TYPE";
      Object.setPrototypeOf(this, InvalidArgTypeError.prototype);
    }
  };
  isWin32Process = safeProcess2.platform === "win32";
  getPosixCwd = (() => {
    if (isWin32Process) {
      let backslashRegex = /\\/g;
      return () => {
        var cwd = cwd2().replace(backslashRegex, "/");
        return cwd.slice(cwd.indexOf("/"));
      };
    }
    return () => cwd2();
  })();
  win32 = {
    resolve(...paths) {
      var resolvedPath = "",
        resolvedAbsolute = false;
      for (let d = paths.length - 1; d >= 0 && !resolvedAbsolute; d--) {
        let path = paths[d];
        validatePathString(path, `paths[${d}]`);
        if (path.length !== 0) {
          resolvedPath = `${path}/${resolvedPath}`;
          resolvedAbsolute = path.charCodeAt(0) === 47;
        }
      }
      if (!resolvedAbsolute) {
        paths = getPosixCwd();
        resolvedPath = `${paths}/${resolvedPath}`;
        resolvedAbsolute = paths.charCodeAt(0) === 47;
      }
      resolvedPath = normalizePosixString(resolvedPath, !resolvedAbsolute);
      return resolvedAbsolute ? `/${resolvedPath}` : resolvedPath.length > 0 ? resolvedPath : ".";
    },
    normalize(path) {
      validatePathString(path, "path");
      if (path.length === 0) return ".";
      var isAbsolute = path.charCodeAt(0) === 47,
        trailingSeparator = path.charCodeAt(path.length - 1) === 47;
      path = normalizePosixString(path, !isAbsolute);
      if (path.length === 0) return isAbsolute ? "/" : trailingSeparator ? "./" : ".";
      if (trailingSeparator) {
        path += "/";
      }
      return isAbsolute ? `/${path}` : path;
    },
    isAbsolute(path) {
      validatePathString(path, "path");
      return path.length > 0 && path.charCodeAt(0) === 47;
    },
    join(...paths) {
      if (paths.length === 0) return ".";
      var segments = [];
      for (let c = 0; c < paths.length; ++c) {
        let path = paths[c];
        validatePathString(path, "path");
        if (path.length > 0) {
          segments.push(path);
        }
      }
      return segments.length === 0 ? "." : win32.normalize(segments.join("/"));
    },
    relative(from, to) {
      validatePathString(from, "from");
      validatePathString(to, "to");
      if (from === to) return "";
      from = win32.resolve(from);
      to = win32.resolve(to);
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
      validatePathString(path, "path");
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
        validatePathString(suffix, "suffix");
      }
      validatePathString(path, "path");
      var start = 0,
        end = -1,
        matchedSlash = true,
        g;
      if (suffix !== undefined && suffix.length > 0 && suffix.length <= path.length) {
        if (suffix === path) return "";
        let extIdx = suffix.length - 1,
          firstNonSlashEnd = -1;
        for (g = path.length - 1; g >= 0; --g) {
          let charCode = path.charCodeAt(g);
          if (charCode === 47) {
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
              if (charCode === suffix.charCodeAt(extIdx)) {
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
      validatePathString(path, "path");
      var startDot = -1,
        startPart = 0,
        end = -1,
        matchedSlash = true,
        preDotState = 0;
      for (let h = path.length - 1; h >= 0; --h) {
        let currentChar = path[h];
        if (currentChar === "/") {
          if (!matchedSlash) {
            startPart = h + 1;
            break;
          }
        } else {
          if (end === -1) {
            matchedSlash = false;
            end = h + 1;
          }
          if (currentChar === ".") {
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
    format: function (sep, pathObject) {
      if (pathObject === null || typeof pathObject !== "object")
        throw new ErrorInvalidArgType("pathObject", "Object", pathObject);
      var dir = pathObject.dir || pathObject.root,
        base;
      if (!(base = pathObject.base)) {
        base = pathObject.ext;
        base = `${pathObject.name || ""}${base ? `${base[0] === "." ? "" : "."}${base}` : ""}`;
      }
      return dir ? (dir === pathObject.root ? `${dir}${base}` : `${dir}${sep}${base}`) : base;
    }.bind(null, "/"),
    parse(path) {
      validatePathString(path, "path");
      var result = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: "",
      };
      if (path.length === 0) return result;
      var isAbsolute = path.charCodeAt(0) === 47;
      if (isAbsolute) {
        result.root = "/";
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
        let charCode = path.charCodeAt(l);
        if (charCode === 47) {
          if (!matchedSlash) {
            startPart = l + 1;
            break;
          }
        } else {
          if (end === -1) {
            matchedSlash = false;
            end = l + 1;
          }
          if (charCode === 46) {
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
          result.base = result.name = path.slice(start, end);
        } else {
          result.name = path.slice(start, startDot);
          result.base = path.slice(start, end);
          result.ext = path.slice(startDot, end);
        }
      }
      if (startPart > 0) {
        result.dir = path.slice(0, startPart - 1);
      } else {
        if (isAbsolute) {
          result.dir = "/";
        }
      }
      return result;
    },
    sep: "/",
    delimiter: ":",
    win32: null,
    posix: null,
  };
  win32.win32 = win32.win32 = win32;
  win32.posix = win32.posix = win32;
  normalize = win32.normalize;
  isAbsolute = win32.isAbsolute;
  join = win32.join;
  resolve = win32.resolve;
  relative = win32.relative;
  dirname2 = win32.dirname;
  extname2 = win32.extname;
  format2 = win32.format;
  parse = win32.parse;
  toNamespacedPath = win32.toNamespacedPath;
  posixSep = win32.sep;
  delimiter = win32.delimiter;
  pathModule = {};
  pathModule.basename = win32.basename;
  pathModule.delimiter = delimiter;
  pathModule.dirname = dirname2;
  pathModule.extname = extname2;
  pathModule.format = format2;
  pathModule.isAbsolute = isAbsolute;
  pathModule.join = join;
  pathModule.normalize = normalize;
  pathModule.parse = parse;
  pathModule.posix = win32;
  pathModule.relative = relative;
  pathModule.resolve = resolve;
  pathModule.sep = posixSep;
  pathModule.toNamespacedPath = toNamespacedPath;
  posix = pathModule.posix || pathModule;
  (function (uriUtilsNs) {
    uriUtilsNs.joinPath = function (uri, ...pathSegments) {
      return uri.with({
        path: posix.join(uri.path, ...pathSegments),
      });
    };
    uriUtilsNs.resolvePath = function (uri, ...path) {
      var basePath = uri.path,
        slashAdded = false;
      if (basePath[0] !== "/") {
        basePath = "/" + basePath;
        slashAdded = true;
      }
      path = posix.resolve(basePath, ...path);
      if (slashAdded && path[0] === "/" && !uri.authority) {
        path = path.substring(1);
      }
      return uri.with({
        path: path,
      });
    };
    uriUtilsNs.dirname = function (uri) {
      if (uri.path.length === 0 || uri.path === "/") return uri;
      var path = posix.dirname(uri.path);
      if (path.length === 1 && path.charCodeAt(0) === 46) {
        path = "";
      }
      return uri.with({
        path: path,
      });
    };
    uriUtilsNs.basename = function (uri) {
      return posix.basename(uri.path);
    };
    uriUtilsNs.extname = function (uri) {
      return posix.extname(uri.path);
    };
  })((UriUtils ||= {}));
  GENERIC_COMMAND_REGEX =
    /^(running|run|execute|executing)?\s*(a\s*)?(shell\s*|bash\s*|terminal\s*)?command(s)?$/i;
  cortexToolsPb = {};
  cortexToolsPb.file_third_party_jetski_cortex_core_tools_pb_tools = fileDesc(
    "CjN0aGlyZF9wYXJ0eS9qZXRza2kvY29ydGV4L2NvcmUvdG9vbHNfcGIvdG9vbHMucHJvdG8SFWV4YS5jb3J0ZXguY29yZS50b29scyKIAQoIUmVhZEZpbGUSFgoOZmlsZV9udW1fbGluZXMYASABKA0SFgoOZmlsZV9udW1fYnl0ZXMYAiABKA0SDAoEcGF0aBgDIAEoCRISCgpzdGFydF9saW5lGAQgASgFEhAKCGVuZF9saW5lGAUgASgFEhgKEGxpbmVfcmFuZ2VfYnl0ZXMYBiABKA0iigMKCEZpbGVFZGl0EjIKBGtpbmQYASABKA4yJC5leGEuY29ydGV4LmNvcmUudG9vbHMuRmlsZUVkaXQuS2luZBIMCgRwYXRoGAIgASgJEisKBGRpZmYYAyABKAsyHS5leGEuZGlmZl9hY3Rpb25fcGIuRGlmZkJsb2NrEiwKCmRpZmZfc3RhdHMYBCABKAsyGC5leGEuY29ydGV4X3BiLkRpZmZTdGF0cxJCChFhcnRpZmFjdF9tZXRhZGF0YRgFIAEoCzInLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5BcnRpZmFjdE1ldGFkYXRhEhgKEGlzX2FydGlmYWN0X2ZpbGUYBiABKAgSQAoUYWNrbm93bGVkZ2VtZW50X3R5cGUYByABKA4yIi5leGEuY29ydGV4X3BiLkFja25vd2xlZGdlbWVudFR5cGUiQQoES2luZBIUChBLSU5EX1VOU1BFQ0lGSUVEEAASCgoGQ1JFQVRFEAESDQoJT1ZFUldSSVRFEAISCAoERURJVBADIs0BCg1HZW5lcmF0ZUltYWdlEg4KBnByb21wdBgBIAEoCRITCgtpbWFnZV9wYXRocxgCIAMoCRIUCgxhc3BlY3RfcmF0aW8YAyABKAkSEQoJaW1hZ2VfdXJpGAQgASgJEhcKD2ltYWdlX251bV9ieXRlcxgFIAEoDRISCgptb2RlbF9uYW1lGAYgASgJEi0KC3JldHJ5X2luZm9zGAcgAygLMhguZXhhLmNvcnRleF9wYi5SZXRyeUluZm8SEgoKaW1hZ2VfbmFtZRgIIAEoCSJJCgtTZW5kTWVzc2FnZRIRCglyZWNpcGllbnQYASABKAkSFgoOcmVjaXBpZW50X25hbWUYAiABKAkSDwoHbWVzc2FnZRgDIAEoCSLWAQoPTWFuYWdlU3ViYWdlbnRzEg4KBmFjdGlvbhgBIAEoCRIYChBjb252ZXJzYXRpb25faWRzGAIgAygJEkcKCXN1YmFnZW50cxgDIAMoCzI0LmV4YS5jb3J0ZXguY29yZS50b29scy5NYW5hZ2VTdWJhZ2VudHMuU3ViYWdlbnRTdGF0ZRpQCg1TdWJhZ2VudFN0YXRlEhcKD2NvbnZlcnNhdGlvbl9pZBgBIAEoCRIXCgpzdGVwX2luZGV4GAIgASgFSACIAQFCDQoLX3N0ZXBfaW5kZXgi9gIKClJ1bkNvbW1hbmQSEQoJZXhpdF9jb2RlGAEgASgFEhEKCXRpbWVkX291dBgCIAEoCBJJCg9zYW5kYm94X2RldGFpbHMYAyABKAsyMC5leGEuY29ydGV4LmNvcmUudG9vbHMuUnVuQ29tbWFuZC5TYW5kYm94RGV0YWlscxIWCg5pc190cnVzdGVkX2NsaRgEIAEoCBISCgpzaGVsbF9uYW1lGAUgASgJEhQKDGNvbW1hbmRfbGluZRgGIAEoCRILCgNjd2QYByABKAkSGQoRZXhpdF9jb2RlX3Vua25vd24YCCABKAgSSwobdHJ1c3RlZF9jbGlfY29udHJvbF9vdXRwdXRzGAkgAygLMiYuZXhhLmNvcnRleF9wYi5UcnVzdGVkQ0xJQ29udHJvbE91dHB1dBpACg5TYW5kYm94RGV0YWlscxIWCg5yYW5faW5fc2FuZGJveBgBIAEoCBIWCg5zYW5kYm94X2Vycm9ycxgCIAEoCSKHAQoOSW52b2tlU3ViYWdlbnQSLgoJc3ViYWdlbnRzGAEgAygLMhsuZXhhLmNvcnRleF9wYi5TdWJhZ2VudFNwZWMSLgoHcmVzdWx0cxgCIAMoCzIdLmV4YS5jb3J0ZXhfcGIuU3ViYWdlbnRSZXN1bHQSFQoJdGFza19tb2RlGAMgASgIQgIYASKJAQoORGVmaW5lU3ViYWdlbnQSDAoEbmFtZRgBIAEoCRITCgtkZXNjcmlwdGlvbhgEIAEoCRIwCgxhZ2VudF9jb25maWcYBSABKAsyGi5leGEuY29ydGV4X3BiLkFnZW50Q29uZmlnSgQIAhADSgQIAxAEUgp0b29sX25hbWVzUgphZ2VudF9wYXRoIj0KCk1hbmFnZVRhc2sSDgoGYWN0aW9uGAEgASgJEhAKCHRhc2tfaWRzGAIgAygJEg0KBWlucHV0GAMgASgJIoIBCghTY2hlZHVsZRIMCgRtb2RlGAEgASgJEg8KB291dGNvbWUYAiABKAkSEgoKaXRlcmF0aW9ucxgDIAEoAxIUCgxjYW5jZWxsZWRfYnkYBCABKAkSLQoJZmlyZV90aW1lGAUgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcCLKAQoJU2VhcmNoV2ViEg0KBXF1ZXJ5GAEgASgJEg4KBmRvbWFpbhgCIAEoCRI/Cg13ZWJfZG9jdW1lbnRzGAMgAygLMiguZXhhLmNvZGVpdW1fY29tbW9uX3BiLktub3dsZWRnZUJhc2VJdGVtEg8KB3N1bW1hcnkYBCABKAkSTAoSdGhpcmRfcGFydHlfY29uZmlnGAUgASgLMjAuZXhhLmNvZGVpdW1fY29tbW9uX3BiLlRoaXJkUGFydHlXZWJTZWFyY2hDb25maWciUgoKTW9tYVNlYXJjaBINCgVxdWVyeRgBIAEoCRI1CgdyZXN1bHRzGAIgAygLMiQuZXhhLmNvcnRleF9wYi5JbnRlcm5hbFNlYXJjaFJlc3VsdHMiOwoGRmluaXNoEhYKDmFyZ3VtZW50c19qc29uGAEgASgJEhkKEWhhc19yZXN1bHRfc2NoZW1hGAIgASgIIkEKC0Fza1F1ZXN0aW9uEjIKCXF1ZXN0aW9ucxgBIAMoCzIfLmV4YS5jb3J0ZXhfcGIuQXNrUXVlc3Rpb25FbnRyeSJTCg1MaXN0UmVzb3VyY2VzEhMKC3NlcnZlcl9uYW1lGAEgASgJEi0KCXJlc291cmNlcxgCIAMoCzIaLmV4YS5jb3J0ZXhfcGIuTWNwUmVzb3VyY2UibQoMUmVhZFJlc291cmNlEhMKC3NlcnZlcl9uYW1lGAEgASgJEgsKA3VyaRgCIAEoCRI7Cghjb250ZW50cxgDIAMoCzIpLmV4YS5jb2RlaXVtX2NvbW1vbl9wYi5NY3BSZXNvdXJjZUNvbnRlbnQigAIKB01jcFRvb2wSEwoLc2VydmVyX25hbWUYASABKAkSNgoJdG9vbF9jYWxsGAIgASgLMiMuZXhhLmNvZGVpdW1fY29tbW9uX3BiLkNoYXRUb29sQ2FsbBIXCg1yZXN1bHRfc3RyaW5nGAMgASgJSAASFAoKcmVzdWx0X3VyaRgEIAEoCUgAEhgKEHByb2dyZXNzX21lc3NhZ2UYBSABKAkSEAoIcHJvZ3Jlc3MYBiABKAESFgoOcHJvZ3Jlc3NfdG90YWwYByABKAESKwoIYXBwX3ZpZXcYCCABKAsyGS5leGEuY29ydGV4X3BiLk1jcEFwcFZpZXdCCAoGcmVzdWx0YgZwcm90bzM",
    [
      file_google_protobuf_timestamp,
      codeiumCommonPb.file_third_party_jetski_codeium_common_pb_codeium_common,
      cortexPb.file_third_party_jetski_cortex_pb_cortex,
      file_third_party_jetski_diff_action_pb_diff_action,
    ]
  );
  cortexToolsPb.ReadFileSchema = messageDesc(
    cortexToolsPb.file_third_party_jetski_cortex_core_tools_pb_tools,
    0
  );
  cortexToolsPb.FileEditSchema = messageDesc(
    cortexToolsPb.file_third_party_jetski_cortex_core_tools_pb_tools,
    1
  );
  cortexToolsPb.FileEdit_Kind = {
    KIND_UNSPECIFIED: 0,
    CREATE: 1,
    OVERWRITE: 2,
    EDIT: 3,
  };
  cortexToolsPb.FileEdit_Kind[cortexToolsPb.FileEdit_Kind.KIND_UNSPECIFIED] = "KIND_UNSPECIFIED";
  cortexToolsPb.FileEdit_Kind[cortexToolsPb.FileEdit_Kind.CREATE] = "CREATE";
  cortexToolsPb.FileEdit_Kind[cortexToolsPb.FileEdit_Kind.OVERWRITE] = "OVERWRITE";
  cortexToolsPb.FileEdit_Kind[cortexToolsPb.FileEdit_Kind.EDIT] = "EDIT";
  cortexToolsPb.FileEdit_KindSchema = enumDesc(
    cortexToolsPb.file_third_party_jetski_cortex_core_tools_pb_tools,
    1,
    0
  );
  cortexToolsPb.GenerateImageSchema = messageDesc(
    cortexToolsPb.file_third_party_jetski_cortex_core_tools_pb_tools,
    2
  );
  cortexToolsPb.SendMessageSchema = messageDesc(
    cortexToolsPb.file_third_party_jetski_cortex_core_tools_pb_tools,
    3
  );
  cortexToolsPb.ManageSubagentsSchema = messageDesc(
    cortexToolsPb.file_third_party_jetski_cortex_core_tools_pb_tools,
    4
  );
  cortexToolsPb.ManageSubagents_SubagentStateSchema = messageDesc(
    cortexToolsPb.file_third_party_jetski_cortex_core_tools_pb_tools,
    4,
    0
  );
  cortexToolsPb.RunCommandSchema = messageDesc(
    cortexToolsPb.file_third_party_jetski_cortex_core_tools_pb_tools,
    5
  );
  cortexToolsPb.RunCommand_SandboxDetailsSchema = messageDesc(
    cortexToolsPb.file_third_party_jetski_cortex_core_tools_pb_tools,
    5,
    0
  );
  cortexToolsPb.InvokeSubagentSchema = messageDesc(
    cortexToolsPb.file_third_party_jetski_cortex_core_tools_pb_tools,
    6
  );
  cortexToolsPb.DefineSubagentSchema = messageDesc(
    cortexToolsPb.file_third_party_jetski_cortex_core_tools_pb_tools,
    7
  );
  cortexToolsPb.ManageTaskSchema = messageDesc(
    cortexToolsPb.file_third_party_jetski_cortex_core_tools_pb_tools,
    8
  );
  cortexToolsPb.ScheduleSchema = messageDesc(
    cortexToolsPb.file_third_party_jetski_cortex_core_tools_pb_tools,
    9
  );
  cortexToolsPb.SearchWebSchema = messageDesc(
    cortexToolsPb.file_third_party_jetski_cortex_core_tools_pb_tools,
    10
  );
  cortexToolsPb.MomaSearchSchema = messageDesc(
    cortexToolsPb.file_third_party_jetski_cortex_core_tools_pb_tools,
    11
  );
  cortexToolsPb.FinishSchema = messageDesc(
    cortexToolsPb.file_third_party_jetski_cortex_core_tools_pb_tools,
    12
  );
  cortexToolsPb.AskQuestionSchema = messageDesc(
    cortexToolsPb.file_third_party_jetski_cortex_core_tools_pb_tools,
    13
  );
  cortexToolsPb.ListResourcesSchema = messageDesc(
    cortexToolsPb.file_third_party_jetski_cortex_core_tools_pb_tools,
    14
  );
  cortexToolsPb.ReadResourceSchema = messageDesc(
    cortexToolsPb.file_third_party_jetski_cortex_core_tools_pb_tools,
    15
  );
  cortexToolsPb.McpToolSchema = messageDesc(
    cortexToolsPb.file_third_party_jetski_cortex_core_tools_pb_tools,
    16
  );
  totalStepsLengthSelector = {
    selector: selector5,
  };
  artifactSnapshotsSelector = {
    selector: (agentState) => agentState?.artifactSnapshots,
  };
  selector8 = (agentState) => agentState !== undefined && agentState.artifactSnapshots.length > 0;
  backgroundTasksSelector2 = {
    selector: function (agentState) {
      return agentState?.backgroundTasks ?? [];
    },
    equalityFn: equalityFn,
  };
  accumulatedSectionsSelector = {
    selector: function (agentState) {
      return agentState?.accumulatedSections ?? [];
    },
    equalityFn: equalityFn,
  };
  TASK_STEP_INDEX_REGEX = /^(?:.*\/)?task-(\d+)$|^step__(\d+)$/;
  backgroundTasksSelector = {
    selector: function (agentState) {
      var map = new Map();
      for (var backgroundTask of agentState?.backgroundTasks ?? []) {
        var taskSnapshot = backgroundTask.taskSnapshot,
          taskId = getBackgroundTaskId(taskSnapshot);
        if (taskId !== undefined) {
          map.set(taskId, {
            taskId: taskId,
            description:
              taskSnapshot?.description || taskSnapshot?.toolSummary || "Background Task",
            summary: taskSnapshot?.toolSummary || undefined,
            iconName: "progress_activity",
            isRunning: true,
            stepIndex: taskSnapshot?.stepIndex,
            deadlineMs: getScheduledTimerDeadlineMs(backgroundTask),
          });
        }
      }
      backgroundTask = [...map.values()].sort(
        (taskA, taskB) => (taskB.stepIndex ?? 0) - (taskA.stepIndex ?? 0)
      );
      taskSnapshot = (agentState?.accumulatedSections ?? []).find(
        (item) => item.key === "background_tasks"
      );
      agentState = [];
      for (let sectionItem of taskSnapshot?.items ?? []) {
        taskSnapshot = sectionItem.renderInfo;
        if (!taskSnapshot || map.has(sectionItem.id)) continue;
        taskId = taskSnapshot.content;
        taskId = taskId?.case === "taskView" ? taskId.value : undefined;
        agentState.push({
          taskId: sectionItem.id,
          description: taskId?.header || taskSnapshot.label || "Background Task",
          summary: taskSnapshot.label || undefined,
          iconName: taskSnapshot.icon || "check_circle",
          isRunning: false,
          stepIndex: parseTaskStepIndex(sectionItem.id),
          logUri: taskId?.logUri,
        });
      }
      return [...backgroundTask, ...agentState];
    },
    equalityFn: equalityFn,
  };
  cascadeBusyStatusSelector = {
    selector: getCascadeBusyStatus,
  };
  isNonNullish = (value) => value !== null && value !== undefined;
  trajectoryFileDiffsSelector = {
    selector: function (agentState, workspaceUri) {
      var trajectoryFileDiffs = getTrajectoryFileDiffs(agentState);
      if (trajectoryFileDiffs) {
        var fetchVersion = getDiffFetchVersion(agentState),
          diffsByUri = {};
        for (let fileDiff of trajectoryFileDiffs)
          if (
            !fileDiff.isArtifactFile &&
            !fileDiff.isKnowledgeFile &&
            (isLazyTrajectoryDiff(fileDiff)
              ? !fileDiff.isNoop
              : fileDiff.originalContent !== fileDiff.modifiedContent)
          )
            try {
              let matchedUri = matchUriAuthority(fileDiff.uri, workspaceUri),
                language = resolveLanguageFromPath(matchedUri.path);
              if (agentState && fetchVersion !== undefined && isLazyTrajectoryDiff(fileDiff)) {
                let diffKey = {
                  conversationId: agentState.conversationId,
                  fetchVersion: fetchVersion,
                  uri: fileDiff.uri,
                };
                diffsByUri[matchedUri.toString()] = {
                  language: language,
                  contentSpec: {
                    original: {
                      type: "trajectory",
                      key: {
                        ...diffKey,
                        side: "original",
                      },
                    },
                    modified: {
                      type: "trajectory",
                      key: {
                        ...diffKey,
                        side: "modified",
                      },
                    },
                  },
                };
              } else
                diffsByUri[matchedUri.toString()] = {
                  originalContents: fileDiff.originalContent,
                  modifiedContents: fileDiff.modifiedContent,
                  language: language,
                };
            } catch (error) {
              console.error("Failed to match URI authority:", fileDiff.uri, workspaceUri, error);
            }
        return diffsByUri;
      }
    },
    equalityFn: equalityFn,
  };
  fileDiffUrisSelector = {
    selector: function (agentState, workspaceUri) {
      return (agentState = getTrajectoryFileDiffs(agentState))
        ? agentState
            .map((item) => {
              try {
                return matchUriAuthority(item.uri, workspaceUri).toString();
              } catch (error) {
                console.error("Failed to match URI authority:", item.uri, workspaceUri, error);
                return null;
              }
            })
            .filter((item) => item !== null)
        : [];
    },
    equalityFn: equalityFn,
  };
  analyticsEvents = {
    CONVERSATION_NEW: "conversation_new",
    SIDE_QUESTION_CASCADE_CREATED: "side_question_cascade_created",
    SIDE_QUESTION_MESSAGE_FINISHED: "side_question_message_finished",
    SIDE_QUESTION_DELETED: "side_question_deleted",
    COMMIT_MESSAGE_GENERATION_FINISHED: "commit_message_generation_finished",
    SIDECARS_OPEN: "sidecars_open",
    RUNNING_STOP: "running_stop",
    SIDECAR_NEW: "sidecar_new",
    SIDECAR_TOGGLE_ENABLED: "sidecar_toggle_enabled",
    SIDECAR_RESTART: "sidecar_restart",
    SIDECAR_RUN_NOW: "sidecar_run_now",
    SIDECAR_DELETE: "sidecar_delete",
    SIDECAR_MANAGE_PERMISSIONS: "sidecar_manage_permissions",
    SIDECAR_UNTRUSTED_TOOLTIP_WARNING_SHOWN: "sidecar_untrusted_tooltip_warning_shown",
    PLUGIN_NEW: "plugin_new",
    MCP_SERVER_FIX_WITH_AGENT: "mcp_server_fix_with_agent",
    CUSTOMIZATION_INSTALL_CLICK: "customization_install_click",
    CUSTOMIZATION_UNINSTALL_CLICK: "customization_uninstall_click",
    CUSTOMIZATION_DETAIL_OPEN: "customization_detail_open",
    CUSTOMIZATION_DETAIL_LOAD_OUTCOME: "customization_detail_load_outcome",
    BUNDLE_DETAIL_LOAD_OUTCOME: "bundle_detail_load_outcome",
    MARKETPLACE_CATALOG_LOAD_OUTCOME: "marketplace_catalog_load_outcome",
    CUSTOMIZATION_SHARE: "customization_share",
    CUSTOMIZATION_SHOW_MORE: "customization_show_more",
    PLUGIN_PERMISSIONS_REVIEW: "plugin_permissions_review",
    PLUGIN_CARD_AUTO_RESUME: "plugin_card_auto_resume",
    CUSTOMIZATIONS_TAB_TOGGLE: "customizations_tab_toggle",
    MARKETPLACE_CATEGORY_FILTER: "marketplace_category_filter",
    CUSTOMIZATIONS_SEARCH: "customizations_search",
    COMMAND_CENTER_OPEN: "command_center_open",
    SETTINGS_OPEN: "settings_open",
    SETTINGS_SCOPE_ROUTED: "settings_scope_routed",
    SETTING_OVERRIDE_OPEN: "setting_override_open",
    SETTINGS_ERROR_CARD_SHOWN: "settings_error_card_shown",
    SETTINGS_ERROR_CARD_COPY: "settings_error_card_copy",
    GENERAL_SETTINGS_PAGE_VIEW: "general_settings_page_view",
    SHORTCUTS_OPEN: "shortcuts_open",
    SHORTCUT_CUSTOMIZE: "shortcut_customize",
    FEEDBACK_OPEN: "feedback_open",
    SIDEBAR_TOGGLE: "sidebar_toggle",
    SIDEBAR_PEEK: "sidebar_peek",
    AUX_PANE_TOGGLE: "aux_pane_toggle",
    PANE_RESIZE: "pane_resize",
    DOCKED_TOUCH_LAYOUT_SHOWN: "docked_touch_layout_shown",
    TERMINAL_TOGGLE: "terminal_toggle",
    STEP_ACCEPT: "step_accept",
    STEP_REJECT: "step_reject",
    MODEL_SELECTOR_TOGGLE: "model_selector_toggle",
    CODE_SEARCH_OPEN: "code_search_open",
    VCS_ACTION_RAN: "vcs_action_ran",
    VCS_ACTION_FAILED: "vcs_action_failed",
    VCS_UI_RESOLVED: "vcs_ui_resolved",
    FILE_PICKER_OPEN: "file_picker_open",
    COMMAND_PALETTE_OPEN: "command_palette_open",
    COMMAND_PALETTE_EXECUTE: "command_palette_execute",
    CONVERSATION_PICKER_OPEN: "conversation_picker_open",
    CONVERSATION_SEARCH_SELECT: "conversation_search_select",
    CONVERSATION_SEARCH_ABANDON: "conversation_search_abandon",
    CONVERSATION_SEARCH_INDEX_READY: "conversation_search_index_ready",
    UNIFIED_SEARCH_SELECT: "unified_search_select",
    UNIFIED_SEARCH_ABANDON: "unified_search_abandon",
    INPUT_FOCUS: "input_focus",
    VOICE_RECORDING_TOGGLE: "voice_recording_toggle",
    VOICE_CALL_START: "voice_call_start",
    VOICE_CALL_READY: "voice_call_ready",
    VOICE_CALL_FAILED: "voice_call_failed",
    VOICE_MIC_SILENT_WARNING: "voice_mic_silent_warning",
    CONVO_SPLIT: "convo_split",
    ONBOARDING_ACTION: "onboarding_action",
    ONBOARDING_SKIP: "onboarding_skip",
    ONBOARDING_COMPLETE: "onboarding_complete",
    ONBOARDING_PERSONAS_SKIPPED: "onboarding_personas_skipped",
    PERSONA_SUGGESTION_SELECTED: "persona_suggestion_selected",
    POST_ONBOARDING_TERMS_SHOWN: "post_onboarding_terms_shown",
    POST_ONBOARDING_TERMS_ACCEPTED: "post_onboarding_terms_accepted",
    POST_ONBOARDING_WELCOME_SHOWN: "post_onboarding_welcome_shown",
    POST_ONBOARDING_WELCOME_DISMISSED: "post_onboarding_welcome_dismissed",
    CLOUD_RESOURCE_DISCLOSURE_SHOWN: "cloud_resource_disclosure_shown",
    CLOUD_RESOURCE_DISCLOSURE_DISMISSED: "cloud_resource_disclosure_dismissed",
    MODEL_CHANGED: "model_changed",
    SLASH_COMMAND_TRIGGER: "slash_command_trigger",
    MENTION_TRIGGER: "mention_trigger",
    FILE_DROP_UNHANDLED: "file_drop_unhandled",
    WORKSPACE_URL_RESOLVED: "workspace_url_resolved",
    SELECTION_MENTION_INSERT: "selection_mention_insert",
    SELECTION_QUOTE_INSERT: "selection_quote_insert",
    SELECTION_SIDE_QUESTION_INSERT: "selection_side_question_insert",
    MESSAGE_SEND: "message_send",
    HISTORY_ITEM_FOCUS: "history_item_focus",
    HISTORY_ITEM_RESTORE: "history_item_restore",
    HISTORY_ITEM_ARCHIVE: "history_item_archive",
    CONVERSATION_GROUP_CREATE: "conversation_group_create",
    CONVERSATION_GROUP_RENAME: "conversation_group_rename",
    CONVERSATION_GROUP_DELETE: "conversation_group_delete",
    CONVERSATION_GROUP_MOVE: "conversation_group_move",
    CONVERSATION_GROUP_REORDER: "conversation_group_reorder",
    CONVERSATION_PIN: "conversation_pin",
    CONVERSATION_UNPIN: "conversation_unpin",
    CONVERSATION_PIN_REORDER: "conversation_pin_reorder",
    PROJECT_SELECT_EXISTING: "project_select_existing",
    PROJECT_SELECT_SCRATCH: "project_select_scratch",
    PROJECT_ADD_FOLDER_CLICK: "project_add_folder_click",
    PROJECT_FOLDER_ADDED: "project_folder_added",
    PROJECT_FOLDER_REMOVED: "project_folder_removed",
    PROJECT_ARCHIVE_CLICK: "project_archive_click",
    PROJECT_DELETE_CLICK: "project_delete_click",
    PROJECT_DELETE_CONFIRM: "project_delete_confirm",
    PROJECT_DELETE_CANCEL: "project_delete_cancel",
    PROJECT_V5_MIGRATION_MODAL_OPENED: "project_v5_migration_modal_opened",
    PROJECT_V5_MIGRATION_ONBOARDING_LINK_CLICK: "project_v5_migration_onboarding_link_click",
    PROJECT_V5_MIGRATION_ONBOARDING_DISMISS: "project_v5_migration_onboarding_dismiss",
    SKILLS_SEARCH: "skills_search",
    SELECT_AUX_PANE_TAB: "select_aux_pane_tab",
    SELECT_FILE_EXPLORER_TAB: "select_file_explorer_tab",
    OPEN_AUX_PANE_TAB: "open_aux_pane_tab",
    CLOSE_AUX_PANE_TAB: "close_aux_pane_tab",
    PIN_AUX_PANE_TAB: "pin_aux_pane_tab",
    UNPIN_AUX_PANE_TAB: "unpin_aux_pane_tab",
    OVERVIEW_PANEL_TOGGLE: "overview_panel_toggle",
    OVERVIEW_SECTION_TOGGLE: "overview_section_toggle",
    VIEW_SUBAGENT: "view_subagent",
    VIEW_SUBAGENT_FROM_CHAT: "view_subagent_from_chat",
    VIEW_SUBAGENT_FROM_PANEL: "view_subagent_from_panel",
    VIEW_BACKGROUND_TASK: "view_background_task",
    VIEW_ACCUMULATED_SECTION_FROM_PANEL: "view_accumulated_section_from_panel",
    RUNNING_ITEMS_PANEL_TOGGLE: "running_items_panel_toggle",
    RUNNING_ITEMS_CARD_OPEN: "running_items_card_open",
    CONVERSATION_NAVIGATOR_JUMP: "conversation_navigator_jump",
    CONVERSATION_NAVIGATOR_CARD_VIEW: "conversation_navigator_card_view",
    CONTEXT_USAGE_INDICATOR_OPEN: "context_usage_indicator_open",
    DIFF_SEARCH_TOGGLE: "diff_search_toggle",
    VIEW_CHANGED_FILE: "view_changed_file",
    DIFF_SINGLE_FILE_EXPAND: "diff_single_file_expand_diff_click",
    DIFF_SINGLE_FILE_COLLAPSE: "diff_single_file_collapse_diff_click",
    UPDATE_ANNOTATIONS_ERROR: "update_annotations_error",
    UPDATE_ANNOTATIONS_CONVERSATION_NOT_FOUND: "update_annotations_conversation_not_found",
    SIDEBAR_LOAD: "sidebar_load",
    TRAJECTORY_SUMMARY_LOAD: "trajectory_summary_load",
    PROJECT_LIST_LOAD: "project_list_load",
    SIDEBAR_CONVERSATIONS: "sidebar_conversations",
    ORPHANED_PROJECT_CONVERSATIONS: "orphaned_project_conversations",
    SIDEBAR_GROUP_BY_CHANGE: "sidebar_group_by_change",
    SIDEBAR_GROUP_BY_STATE: "sidebar_group_by_state",
    BEST_OF_N_RECOMMENDATION_BANNER: "battle_mode_banner_recommendation",
    BATTLE_PARENT_RESOLUTION: "battle_mode_parent_resolution",
    BATTLE_WINNER_SURVEY: "battle_mode_winner_survey",
    AGENT_EMBED_LOAD: "agent_embed_load",
    AGENT_EMBED_INTERACTION: "agent_embed_interaction",
    TERMINAL_CREATED: "terminal_created",
    TERMINAL_CLOSED: "terminal_closed",
    TERMINAL_PROCESS_EXITED: "terminal_process_exited",
    TERMINAL_TYPING_LATENCY: "terminal_typing_latency",
    TERMINAL_SELECTION_SENT_TO_AGENT: "terminal_selection_sent_to_agent",
    TERMINAL_KEYBINDING_TOGGLE: "terminal_keybinding_toggle",
    TERMINAL_SCOPE_CHANGED: "terminal_scope_changed",
    WORKTREE_SELECTOR_TOGGLE: "worktree_selector_toggle",
    WORKFLOW_DEPRECATION_BANNER: "workflow_deprecation_banner",
    PROJECT_BRANCH_PICKER_OPEN: "project_branch_picker_open",
    PROJECT_BRANCH_CHANGED: "project_branch_changed",
    PROJECT_BRANCH_SAVED: "project_branch_saved",
    CONFIGURE_BRANCHES_OPEN: "configure_branches_open",
    BROWSER_URL_VISIT: "browser_url_visit",
    BROWSER_LOAD_ERROR: "browser_load_error",
    BROWSER_CRASH: "browser_crash",
    BROWSER_ERROR_RETRY_CLICK: "browser_error_retry_click",
    BROWSER_CAA_BANNER_SHOWN: "browser_caa_banner_shown",
    BROWSER_CAA_REMEDIATE_CLICK: "browser_caa_remediate_click",
    BROWSER_COMMENT_SUBMIT: "browser_comment_submit",
    BROWSER_CONTEXT_MENU_ACTION: "browser_context_menu_action",
    PDF_VIEWER_OPEN: "pdf_viewer_open",
    PDF_VIEWER_RENDER_SUCCESS: "pdf_viewer_render_success",
    PDF_VIEWER_LOAD_ERROR: "pdf_viewer_load_error",
    PDF_VIEWER_INTERACTION: "pdf_viewer_interaction",
    LABS_FEATURE_TOGGLE: "labs_feature_toggle",
    MANUAL_UPDATE_BUTTON: "manual_update_button",
    AUTH_LOGIN_SPINNER_SHOWN: "auth_login_spinner_shown",
    AUTH_LOGIN_STILL_WAITING: "auth_login_still_waiting",
    AUTH_LOGIN_SETTLED: "auth_login_settled",
    AUTH_STARTUP_RESULT: "auth_startup_result",
    AUTH_BOUNCED: "auth_bounced",
    BROWSER_TOOLBAR_INSERT_PAGE_MENTION: "BROWSER_TOOLBAR_INSERT_PAGE_MENTION",
    CASCADE_CHANGES_ACCEPT_ALL: "CASCADE_CHANGES_ACCEPT_ALL",
    CASCADE_CHANGES_REJECT_ALL: "CASCADE_CHANGES_REJECT_ALL",
    CASCADE_CLICK_EVENT: "CASCADE_CLICK_EVENT",
    CASCADE_CUSTOM_MODEL_EVENT: "CASCADE_CUSTOM_MODEL_EVENT",
    CASCADE_CUSTOMIZATIONS_TAB_CHANGE: "CASCADE_CUSTOMIZATIONS_TAB_CHANGE",
    CASCADE_IMPRESSION_EVENT: "CASCADE_IMPRESSION_EVENT",
    CASCADE_MESSAGE_SENT: "CASCADE_MESSAGE_SENT",
    PROMPT_LATENCY: "prompt_latency",
    CASCADE_NEW_GLOBAL_RULE_CLICKED: "CASCADE_NEW_GLOBAL_RULE_CLICKED",
    CASCADE_NEW_GLOBAL_WORKFLOW_CLICKED: "CASCADE_NEW_GLOBAL_WORKFLOW_CLICKED",
    CASCADE_NEW_RULE_CLICKED: "CASCADE_NEW_RULE_CLICKED",
    CASCADE_NEW_WORKFLOW_CLICKED: "CASCADE_NEW_WORKFLOW_CLICKED",
    CASCADE_PLUGIN_PANEL_OPENED: "CASCADE_PLUGIN_PANEL_OPENED",
    CASCADE_RULE_OPEN: "CASCADE_RULE_OPEN",
    CASCADE_RULE_REFRESH_CLICKED: "CASCADE_RULE_REFRESH_CLICKED",
    CASCADE_WEB_TOOLS_OPEN_CHUNK_MARKDOWN: "CASCADE_WEB_TOOLS_OPEN_CHUNK_MARKDOWN",
    CASCADE_WEB_TOOLS_OPEN_READ_URL_MARKDOWN: "CASCADE_WEB_TOOLS_OPEN_READ_URL_MARKDOWN",
    CASCADE_WORKFLOW_OPEN: "CASCADE_WORKFLOW_OPEN",
    CASCADE_WORKFLOW_REFRESH_CLICKED: "CASCADE_WORKFLOW_REFRESH_CLICKED",
    WEBSOCKET_HTTP_FALLBACK: "websocket_http_fallback",
    WEBSOCKET_SLOW_INITIAL_OPEN: "websocket_slow_initial_open",
    DECORATOR_HOVER_OPENED: "decorator_hover_opened",
    GITHUB_CONNECT_CLICKED: "github_connect_clicked",
    GITHUB_CONNECT_SUCCEEDED: "github_connect_succeeded",
    SSH_SESSION_CONNECT: "ssh_session_connect",
  };
  uiErrorIds = {
    PROJECT_LIST_FETCH_FAILED: "project_list_fetch_failed",
    PROJECT_READ_FAILED: "project_read_failed",
    PROJECT_CREATE_FAILED: "project_create_failed",
    PROJECT_DELETE_FAILED: "project_delete_failed",
    PROJECT_RENAME_FAILED: "project_rename_failed",
    PROJECT_SETTINGS_SAVE_FAILED: "project_settings_save_failed",
    PROJECT_PERMISSIONS_SAVE_FAILED: "project_permissions_save_failed",
    PROJECT_BRANCH_SAVE_FAILED: "project_branch_save_failed",
    PROJECT_BRANCH_FETCH_FAILED: "project_branch_fetch_failed",
    PROJECT_GOOGLE3_CONFIG_SAVE_FAILED: "project_google3_config_save_failed",
    PROJECT_URI_PARSE_FAILED: "project_uri_parse_failed",
    PROJECT_SECURITY_PRESET_UPDATE_FAILED: "project_security_preset_update_failed",
    PROJECT_CREATE_ENV_FAILED: "project_create_env_failed",
    PROJECT_ARCHIVE_ENV_FAILED: "project_archive_env_failed",
    PROJECT_FORM_SAVE_FAILED: "project_form_save_failed",
    IMPORT_EXTERNAL_PROJECT_FAILED: "import_external_project_failed",
    WORKTREE_CREATE_FAILED: "worktree_create_failed",
    WORKTREE_FETCH_FAILED: "worktree_fetch_failed",
    WORKTREE_SELECTOR_MISSING_MAIN_WORKSPACE_URI: "worktree_selector_missing_main_workspace_uri",
    CITC_CLONE_WORKSPACE_CREATE_FAILED: "citc_clone_workspace_create_failed",
    ABFS_WORKSPACE_CREATE_FAILED: "abfs_workspace_create_failed",
    ABFS_WORKSPACE_REMOVE_FAILED: "abfs_workspace_remove_failed",
    ABFS_WORKSPACE_REMOUNT_FAILED: "abfs_workspace_remount_failed",
    ABFS_WORKSPACE_DELETE_FAILED: "abfs_workspace_delete_failed",
    ABFS_WORKSPACE_COPY_ERROR_FAILED: "abfs_workspace_copy_error_failed",
    ENVIRONMENT_NAME_GENERATE_FAILED: "environment_name_generate_failed",
    DIRECTORY_READ_FAILED: "directory_read_failed",
    DIRECTORY_CREATE_FAILED: "directory_create_failed",
    BREADCRUMBS_FILE_STAT_FAILED: "breadcrumbs_file_stat_failed",
    COMMAND_PALETTE_FILE_SEARCH_FAILED: "command_palette_file_search_failed",
    FILE_TREE_FILTER_FAILED: "file_tree_filter_failed",
    SSH_REMOTE_STATE_FETCH_FAILED: "ssh_remote_state_fetch_failed",
    SSH_REMOTE_LIST_HOSTS_FAILED: "ssh_remote_list_hosts_failed",
    SSH_REMOTE_CONNECT_REJECTED: "ssh_remote_connect_rejected",
    SSH_REMOTE_STOP_SERVER_FAILED: "ssh_remote_stop_server_failed",
    SSH_REMOTE_OPEN_LOCAL_WINDOW_FAILED: "ssh_remote_open_local_window_failed",
    SSH_REMOTE_CHOOSE_CONFIG_FILE_FAILED: "ssh_remote_choose_config_file_failed",
    SSH_REMOTE_FORGET_RECENT_HOST_FAILED: "ssh_remote_forget_recent_host_failed",
    CONVERSATION_START_FAILED: "conversation_start_failed",
    CONVERSATION_START_CONFIRMATION_TIMED_OUT: "conversation_start_confirmation_timed_out",
    CONVERSATION_DELETE_FAILED: "conversation_delete_failed",
    CONVERSATION_RENAME_FAILED: "conversation_rename_failed",
    CONVERSATION_STOP_FAILED: "conversation_stop_failed",
    SEND_MESSAGE_FAILED: "send_message_failed",
    QUEUED_MESSAGE_SEND_FAILED: "queued_message_send_failed",
    QUEUED_MESSAGE_DELETE_FAILED: "queued_message_delete_failed",
    QUEUED_MESSAGE_EDIT_FAILED: "queued_message_edit_failed",
    CONVERSATION_UPDATE_ANNOTATIONS_FAILED: "conversation_update_annotations_failed",
    CONVERSATION_UPDATE_ANNOTATIONS_NOT_FOUND: "conversation_update_annotations_not_found",
    CONVERSATION_SHARE_FAILED: "conversation_share_failed",
    CONVERSATION_SHARE_COPY_FAILED: "conversation_share_copy_failed",
    CONVERSATION_FORK_FAILED: "conversation_fork_failed",
    CONVERSATION_REVERT_FAILED: "conversation_revert_failed",
    REVERT_MEDIA_RESTORE_FAILED: "revert_media_restore_failed",
    REVERT_INPUT_RESTORE_SKIPPED: "revert_input_restore_skipped",
    CONVERSATION_SEARCH_FAILED: "conversation_search_failed",
    CONVERSATION_GROUP_REGISTRY_WRITE_FAILED: "conversation_group_registry_write_failed",
    CONVERSATION_GROUP_MEMBERSHIP_WRITE_FAILED: "conversation_group_membership_write_failed",
    TRAJECTORY_NOT_FOUND: "trajectory_not_found",
    CONVERSATION_NAVIGATOR_TURN_LOAD_FAILED: "conversation_navigator_turn_load_failed",
    REVERT_CLOSE_DIFF_ZONES_FAILED: "revert_close_diff_zones_failed",
    CONCIERGE_CONVERSATION_OPEN_FAILED: "concierge_conversation_open_failed",
    COS_CANVAS_WATCH_FAILED: "cos_canvas_watch_failed",
    MCP_SERVER_INSTALL_FAILED: "mcp_server_install_failed",
    MCP_SERVER_TOGGLE_FAILED: "mcp_server_toggle_failed",
    MCP_SERVER_DELETE_FAILED: "mcp_server_delete_failed",
    MCP_SERVER_RESTART_FAILED: "mcp_server_restart_failed",
    MCP_SERVER_TOOL_TOGGLE_FAILED: "mcp_server_tool_toggle_failed",
    MCP_SERVER_AUTH_FAILED: "mcp_server_auth_failed",
    MCP_SERVER_DISCONNECT_FAILED: "mcp_server_disconnect_failed",
    MCP_SERVER_CONFIG_SAVE_FAILED: "mcp_server_config_save_failed",
    MCP_PROMPTS_FETCH_FAILED: "mcp_prompts_fetch_failed",
    MCP_RESOURCES_FETCH_FAILED: "mcp_resources_fetch_failed",
    MCP_SERVERS_FETCH_FAILED: "mcp_servers_fetch_failed",
    MCP_APP_LAUNCH_FAILED: "mcp_app_launch_failed",
    MCP_APP_RESOURCE_FETCH_FAILED: "mcp_app_resource_fetch_failed",
    MCP_APP_FRAME_MOUNT_FAILED: "mcp_app_frame_mount_failed",
    SKILLS_FETCH_FAILED: "skills_fetch_failed",
    SKILLS_SCAN_CONFIG_FAILED: "skills_scan_config_failed",
    SKILL_DOWNLOAD_FAILED: "skill_download_failed",
    SKILL_DELETE_FAILED: "skill_delete_failed",
    WORKFLOWS_FETCH_FAILED: "workflows_fetch_failed",
    RULES_FETCH_FAILED: "rules_fetch_failed",
    SLASH_COMMANDS_FETCH_FAILED: "slash_commands_fetch_failed",
    AGENTS_FETCH_FAILED: "agents_fetch_failed",
    AGENT_TOGGLE_FAILED: "agent_toggle_failed",
    AGENT_DELETE_FAILED: "agent_delete_failed",
    PLUGIN_INSTALL_FAILED: "plugin_install_failed",
    PLUGIN_TOGGLE_FAILED: "plugin_toggle_failed",
    PLUGIN_DELETE_FAILED: "plugin_delete_failed",
    PLUGIN_BUNDLE_MEMBER_INCLUDE_FAILED: "plugin_bundle_member_include_failed",
    PLUGINS_FETCH_FAILED: "plugins_fetch_failed",
    PLUGIN_OPEN_PAGE_FAILED: "plugin_open_page_failed",
    PLUGIN_CARD_AUTO_RESUME_FAILED: "plugin_card_auto_resume_failed",
    MARKETPLACE_SEARCH_FAILED: "marketplace_search_failed",
    MARKETPLACE_DETAIL_FETCH_FAILED: "marketplace_detail_fetch_failed",
    MARKETPLACE_BUNDLES_FETCH_FAILED: "marketplace_bundles_fetch_failed",
    MARKETPLACE_FEATURED_FETCH_FAILED: "marketplace_featured_fetch_failed",
    ONBOARDING_PERSONAS_FETCH_FAILED: "onboarding_personas_fetch_failed",
    SIDECAR_SAVE_FAILED: "sidecar_save_failed",
    SIDECAR_RESTART_FAILED: "sidecar_restart_failed",
    SIDECAR_RUN_NOW_FAILED: "sidecar_run_now_failed",
    SIDECAR_CREATE_FAILED: "sidecar_create_failed",
    SIDECAR_DELETE_FAILED: "sidecar_delete_failed",
    SIDECAR_TOGGLE_FAILED: "sidecar_toggle_failed",
    SIDECAR_RENEW_CREDENTIALS_FAILED: "sidecar_renew_credentials_failed",
    SIDECAR_GET_EVENTS_FAILED: "sidecar_get_events_failed",
    EXTENSION_IFRAME_LOAD_FAILED: "extension_iframe_load_failed",
    JETSKI_CHAT_SETUP_FAILED: "jetski_chat_setup_failed",
    AUTH_STATUS_VALIDATION_FAILED: "auth_status_validation_failed",
    AUTH_LOGOUT_FAILED: "auth_logout_failed",
    AUTH_CANCEL_LOGIN_FAILED: "auth_cancel_login_failed",
    AUTH_BROADCAST_FAILED: "auth_broadcast_failed",
    GCP_PROJECT_SEARCH_FAILED: "gcp_project_search_failed",
    FOCUS_AGENT_PANEL_FAILED: "focus_agent_panel_failed",
    USER_QUOTA_FETCH_FAILED: "user_quota_fetch_failed",
    USER_SETTINGS_FETCH_FAILED: "user_settings_fetch_failed",
    USER_SETTINGS_UPDATE_FAILED: "user_settings_update_failed",
    USER_DATA_DELETION_FAILED: "user_data_deletion_failed",
    USER_DATA_DELETION_STATUS_CHECK_FAILED: "user_data_deletion_status_check_failed",
    CREDITS_FETCH_FAILED: "credits_fetch_failed",
    BATTLE_MODE_START_FAILED: "battle_mode_start_failed",
    BATTLE_MODE_END_FAILED: "battle_mode_end_failed",
    BATTLE_MODE_ELIMINATE_ARM_FAILED: "battle_mode_eliminate_arm_failed",
    BATTLE_MODE_DIFF_LOAD_FAILED: "battle_mode_diff_load_failed",
    BATTLE_HARNESSES_FETCH_FAILED: "battle_harnesses_fetch_failed",
    TERMINAL_CREATE_FAILED: "terminal_create_failed",
    TERMINAL_RESTORE_FAILED: "terminal_restore_failed",
    TERMINAL_DELETE_FAILED: "terminal_delete_failed",
    TERMINAL_PROCESS_EXIT_ERROR: "terminal_process_exit_error",
    TERMINAL_SNAPSHOT_FAILED: "terminal_snapshot_failed",
    TERMINAL_INPUT_FAILED: "terminal_input_failed",
    TERMINAL_RESIZE_FAILED: "terminal_resize_failed",
    TERMINAL_STREAM_LOST: "terminal_stream_lost",
    TERMINAL_INPUT_DROPPED: "terminal_input_dropped",
    BUILTIN_BROWSER_LIVENESS_PROBE_FAILED: "builtin_browser_liveness_probe_failed",
    BUILTIN_BROWSER_SCREENSHOT_CAPTURE_FAILED: "builtin_browser_screenshot_capture_failed",
    BUILTIN_BROWSER_SITE_DATA_LIST_FAILED: "builtin_browser_site_data_list_failed",
    BUILTIN_BROWSER_SITE_DATA_CLEAR_FAILED: "builtin_browser_site_data_clear_failed",
    AGENT_WINDOW_ERROR_BOUNDARY_CAUGHT: "agent_window_error_boundary_caught",
    AGENT_WINDOW_CRASH: "agent_window_crash",
    AGENT_WINDOW_UNHANDLED_REJECTION: "agent_window_unhandled_rejection",
    CONVERSATION_GROUP_DESERIALIZE_FAILED: "conversation_group_deserialize_failed",
    VCS_STATE_INVALID: "vcs_state_invalid",
    VCS_ACTION_FAILED: "vcs_action_failed",
    IDE_OPEN_FILE_FAILED: "ide_open_file_failed",
    IDE_OPEN_ARTIFACT_FAILED: "ide_open_artifact_failed",
    UPLOAD_HTML_ARTIFACT_TO_DRIVE_FAILED: "upload_html_artifact_to_drive_failed",
    ARTIFACT_EXPORT_FAILED: "artifact_export_failed",
    HTML_FRAME_MOUNT_FAILED: "html_frame_mount_failed",
    IDE_ADD_AGENT_EDIT_FAILED: "ide_add_agent_edit_failed",
    IDE_OPEN_DIFF_FAILED: "ide_open_diff_failed",
    IDE_RESOLVE_AGENT_EDITS_FAILED: "ide_resolve_agent_edits_failed",
    RPC_TIMEOUT: "rpc_timeout",
    URL_PARSE_FAILED: "url_parse_failed",
    UPDATE_STATUS_CHECK_FAILED: "update_status_check_failed",
    ROUTING_ERROR: "routing_error",
    STANDALONE_DIR_FETCH_FAILED: "standalone_dir_fetch_failed",
    HOOK_EXECUTION_FAILED: "hook_execution_failed",
    VALIDATION_CHECK_FAILED: "validation_check_failed",
    AGENT_EMBED_FETCH_FAILED: "agent_embed_fetch_failed",
    READ_FILE_REVALIDATION_FAILED: "read_file_revalidation_failed",
    GET_CODE_ACTION_DIFF_FAILED: "get_code_action_diff_failed",
    FILE_TOKENIZATION_FAILED: "file_tokenization_failed",
    SIDE_QUESTION_CLEANUP_FAILED: "side_question_cleanup_failed",
    SIDE_QUESTION_DELETE_FAILED: "side_question_delete_failed",
    DRIVE_URL_RESOLVE_FAILED: "drive_url_resolve_failed",
    DRIVE_PICKER_OPEN_FAILED: "drive_picker_open_failed",
    FETCH_ASYNC_DATA_FAILED: "fetch_async_data_failed",
    REVEAL_IN_FILE_MANAGER_FAILED: "reveal_in_file_manager_failed",
    NUX_INTERACTION_REGISTER_FAILED: "nux_interaction_register_failed",
    G1_REFERRAL_INTERACTION_REGISTER_FAILED: "g1_referral_interaction_register_failed",
    ARTIFACT_IMAGE_CROP_FAILED: "artifact_image_crop_failed",
    ARTIFACT_DOWNLOAD_FAILED: "artifact_download_failed",
    SYMBOL_HOVER_FAILED: "symbol_hover_failed",
    MIC_STREAM_ACQUIRE_FAILED: "mic_stream_acquire_failed",
    VOICE_CHATS_FETCH_FAILED: "voice_chats_fetch_failed",
    DRAG_PAYLOAD_EXTRACT_FAILED: "drag_payload_extract_failed",
    TURN_DIFF_FETCH_FAILED: "turn_diff_fetch_failed",
    MENTION_QUERY_FAILED: "mention_query_failed",
    FEEDBACK_SUBMIT_FAILED: "feedback_submit_failed",
    CONTEXT_MENU_PASTE_FAILED: "context_menu_paste_failed",
    LIST_CLIPBOARD_COPY_FAILED: "list_clipboard_copy_failed",
    LIST_CLIPBOARD_PASTE_FAILED: "list_clipboard_paste_failed",
    COMPUTER_PERMISSION_SETTINGS_OPEN_FAILED: "computer_permission_settings_open_failed",
    COMPUTER_APP_RELAUNCH_FAILED: "computer_app_relaunch_failed",
    INPUT_DRAFTS_PERSIST_FAILED: "input_drafts_persist_failed",
    AUX_PANE_PERSIST_FAILED: "aux_pane_persist_failed",
    COMMENTS_PERSIST_FAILED: "comments_persist_failed",
    RESOURCE_SELECTOR_PERSIST_FAILED: "resource_selector_persist_failed",
    DEBUG_BUNDLE_DOWNLOAD_FAILED: "debug_bundle_download_failed",
    DEBUG_BUNDLE_COPY_EMAIL_FAILED: "debug_bundle_copy_email_failed",
    DEBUG_BUNDLE_COPY_PATH_FAILED: "debug_bundle_copy_path_failed",
    WEBSOCKET_FRAME_PARSE_FAILED: "websocket_frame_parse_failed",
    WEBSOCKET_LIVENESS_PROBE_FAILED: "websocket_liveness_probe_failed",
    RUNNING_ITEMS_LIST_FAILED: "running_items_list_failed",
    RUNNING_ITEMS_STOP_FAILED: "running_items_stop_failed",
  };
  COMMAND_ANALYTICS_EVENT_MAP = {
    openNewConversation: analyticsEvents.CONVERSATION_NEW,
    "settings.open": analyticsEvents.SETTINGS_OPEN,
    openShortcutsOverlay: analyticsEvents.SHORTCUTS_OPEN,
    "sidebar.toggleSidebar": analyticsEvents.SIDEBAR_TOGGLE,
    toggleAuxPane: analyticsEvents.AUX_PANE_TOGGLE,
    toggleBottomPane: analyticsEvents.TERMINAL_TOGGLE,
    acceptAgentStep: analyticsEvents.STEP_ACCEPT,
    rejectAgentStep: analyticsEvents.STEP_REJECT,
    toggleModelSelector: analyticsEvents.MODEL_SELECTOR_TOGGLE,
    codeSearch: analyticsEvents.CODE_SEARCH_OPEN,
    openCommandPalette: analyticsEvents.FILE_PICKER_OPEN,
    openCommandPaletteWithPrefix: analyticsEvents.COMMAND_PALETTE_OPEN,
    openConvoPicker: analyticsEvents.CONVERSATION_PICKER_OPEN,
    focusInput: analyticsEvents.INPUT_FOCUS,
    insertMentionSelection: analyticsEvents.SELECTION_MENTION_INSERT,
    insertQuoteSelection: analyticsEvents.SELECTION_QUOTE_INSERT,
    insertSideQuestionSelection: analyticsEvents.SELECTION_SIDE_QUESTION_INSERT,
    insertCodeSearchSelection: analyticsEvents.CODE_SEARCH_OPEN,
    toggleVoiceRecording: analyticsEvents.VOICE_RECORDING_TOGGLE,
    startVoiceRecording: analyticsEvents.VOICE_RECORDING_TOGGLE,
    stopVoiceRecording: analyticsEvents.VOICE_RECORDING_TOGGLE,
    splitConvoVertical: analyticsEvents.CONVO_SPLIT,
    splitConvoHorizontal: analyticsEvents.CONVO_SPLIT,
  };
  uuidGlobalRegex = /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/g;
  BRAIN_DIR_PATH_SEGMENTS = ["brain"];
  context2 = {
    project: "",
    location: "",
    showProjectError: false,
    errorMessage: "",
    ineligibleMessage: "",
    verificationUrl: "",
    appealUrl: "",
    appealLinkText: "",
    isGcpTos: false,
    tokenInfo: null,
    grantedScopes: [],
    forceProjectPicker: false,
    forceLicensePicker: false,
    licenses: undefined,
    selectedLicense: undefined,
    authMode: undefined,
    authSuccessCount: 0,
  };
  ({ tokenInfo: tokenInfo, ...context } = context2);
  INITIAL_AUTH_STATE = {
    state: "uninitialized",
    context: context,
  };
  xstateDevTools = function () {
    function getGlobal() {
      if (typeof globalThis !== "undefined") return globalThis;
      if (typeof self !== "undefined") return self;
      if (typeof window !== "undefined") return window;
      if (typeof global !== "undefined") return global;
    }
    function getDevTools() {
      var globalObj = getGlobal();
      if (globalObj.__xstate__) return globalObj.__xstate__;
    }
    var devToolsApi = {
      devToolsAdapter: (service) => {
        if (typeof window !== "undefined") {
          var devTools = getDevTools();
          if (devTools) {
            devTools.register(service);
          }
        }
      },
    };
    devToolsApi.getGlobal = getGlobal;
    devToolsApi.registerService = function (service) {
      if (typeof window !== "undefined") {
        var devTools = getDevTools();
        if (devTools) {
          devTools.register(service);
        }
      }
    };
    return devToolsApi;
  }.call(undefined);
  xstateModule = function (devToolsAdapter) {
    function createDoneStateEvent(id, output) {
      return {
        type: `xstate.done.state.${id}`,
        output: output,
      };
    }
    function createErrorActorEvent(actorId, error) {
      return {
        type: `xstate.error.actor.${actorId}`,
        error: error,
        actorId: actorId,
      };
    }
    function createInitEvent(input) {
      return {
        type: "xstate.init",
        input: input,
      };
    }
    function reportUnhandledError(error) {
      setTimeout(() => {
        throw error;
      });
    }
    function matchesState(testStateValue, stateValue) {
      var resolvedTestValue = toStateValue(testStateValue),
        resolvedStateValue = toStateValue(stateValue);
      return typeof resolvedStateValue === "string"
        ? typeof resolvedTestValue === "string"
          ? resolvedStateValue === resolvedTestValue
          : false
        : typeof resolvedTestValue === "string"
          ? resolvedTestValue in resolvedStateValue
          : Object.keys(resolvedTestValue).every((item) =>
              item in resolvedStateValue
                ? matchesState(resolvedTestValue[item], resolvedStateValue[item])
                : false
            );
    }
    function toStatePath(statePath) {
      if (Array.isArray(statePath)) return statePath;
      var segments = [],
        currentSegment = "";
      for (let tb = 0; tb < statePath.length; tb++) {
        switch (statePath.charCodeAt(tb)) {
          case 92:
            currentSegment += statePath[tb + 1];
            tb++;
            continue;
          case 46:
            segments.push(currentSegment);
            currentSegment = "";
            continue;
        }
        currentSegment += statePath[tb];
      }
      segments.push(currentSegment);
      return segments;
    }
    function toStateValue(stateValue) {
      if (isMachineSnapshot(stateValue)) return stateValue.value;
      if (typeof stateValue !== "string") return stateValue;
      stateValue = toStatePath(stateValue);
      return pathToStateValue(stateValue);
    }
    function pathToStateValue(statePath) {
      if (statePath.length === 1) return statePath[0];
      var stateValue = {},
        currentNode = stateValue;
      for (let tb = 0; tb < statePath.length - 1; tb++)
        if (tb === statePath.length - 2) currentNode[statePath[tb]] = statePath[tb + 1];
        else {
          let parentNode = currentNode;
          currentNode = {};
          parentNode[statePath[tb]] = currentNode;
        }
      return stateValue;
    }
    function toArrayStrict(value) {
      return Array.isArray(value) ? value : [value];
    }
    function toArray(value) {
      return value === undefined ? [] : toArrayStrict(value);
    }
    function resolveOutput(output, context, event, actorRef) {
      return typeof output === "function"
        ? output({
            context: context,
            event: event,
            self: actorRef,
          })
        : output;
    }
    function toTransitionConfigArray(transitionConfig) {
      return toArrayStrict(transitionConfig).map((target) =>
        typeof target === "undefined" || typeof target === "string"
          ? {
              target: target,
            }
          : target
      );
    }
    function normalizeTarget(target) {
      if (target !== undefined && target !== "") return toArray(target);
    }
    function toObserver(nextHandlerOrObserver, errorHandler, completionHandler) {
      var isObserver = typeof nextHandlerOrObserver === "object",
        observer = isObserver ? nextHandlerOrObserver : undefined;
      return {
        next: (isObserver ? nextHandlerOrObserver.next : nextHandlerOrObserver)?.bind(observer),
        error: (isObserver ? nextHandlerOrObserver.error : errorHandler)?.bind(observer),
        complete: (isObserver ? nextHandlerOrObserver.complete : completionHandler)?.bind(observer),
      };
    }
    function resolveReferencedActor(machine, actorSrc) {
      var match = actorSrc.match(/^xstate\.invoke\.(\d+)\.(.*)/);
      if (!match) return machine.implementations.actors[actorSrc];
      var [, invokeIndex, stateId] = match;
      machine = machine.getStateNodeById(stateId).config.invoke;
      return (Array.isArray(machine) ? machine[invokeIndex] : machine).src;
    }
    function matchesEventDescriptor(eventType, item) {
      if (item === eventType || item === "*") return true;
      if (!item.endsWith(".*")) return false;
      item = item.split(".");
      eventType = eventType.split(".");
      for (let kb = 0; kb < item.length; kb++) {
        let descriptorPart = item[kb],
          eventPart = eventType[kb];
        if (descriptorPart === "*") return kb === item.length - 1;
        if (descriptorPart !== eventPart) return false;
      }
      return true;
    }
    function createSystem(rootActor, options) {
      var map = new Map(),
        map2 = new Map(),
        weakMap = new WeakMap(),
        set = new Set(),
        timeoutMap = {},
        { clock: clock, logger: logger } = options,
        scheduler = {
          schedule: (source, target, event, delay, id = Math.random().toString(36).slice(2)) => {
            var scheduledEvent = {
                source: source,
                target: target,
                event: event,
                delay: delay,
                id: id,
                startedAt: Date.now(),
              },
              scheduledEventId = `${source.sessionId}.${id}`;
            system._snapshot._scheduledEvents[scheduledEventId] = scheduledEvent;
            delay = clock.setTimeout(() => {
              delete timeoutMap[scheduledEventId];
              delete system._snapshot._scheduledEvents[scheduledEventId];
              system._relay(source, target, event);
            }, delay);
            timeoutMap[scheduledEventId] = delay;
          },
          cancel: (source, id) => {
            source = `${source.sessionId}.${id}`;
            id = timeoutMap[source];
            delete timeoutMap[source];
            delete system._snapshot._scheduledEvents[source];
            if (id !== undefined) {
              clock.clearTimeout(id);
            }
          },
          cancelAll: (actorRef) => {
            for (let scheduledEventId in system._snapshot._scheduledEvents) {
              let scheduledEvent = system._snapshot._scheduledEvents[scheduledEventId];
              if (scheduledEvent.source === actorRef) {
                scheduler.cancel(actorRef, scheduledEvent.id);
              }
            }
          },
        },
        system = {
          _snapshot: {
            _scheduledEvents: (options?.snapshot && options.snapshot.scheduler) ?? {},
          },
          _bookId: () => `x:${sessionIdCounter++}`,
          _register: (sessionId, actorRef) => {
            map.set(sessionId, actorRef);
            return sessionId;
          },
          _unregister: (actorRef) => {
            map.delete(actorRef.sessionId);
            var systemId = weakMap.get(actorRef);
            if (systemId !== undefined) {
              map2.delete(systemId);
              weakMap.delete(actorRef);
            }
          },
          get: (systemId) => map2.get(systemId),
          getAll: () => Object.fromEntries(map2.entries()),
          _set: (systemId, actorRef) => {
            var existingActor = map2.get(systemId);
            if (existingActor && existingActor !== actorRef)
              throw Error(`Actor with system ID '${systemId}' already exists.`);
            map2.set(systemId, actorRef);
            weakMap.set(actorRef, systemId);
          },
          inspect: (observer) => {
            var wrappedObserver = toObserver(observer);
            set.add(wrappedObserver);
            return {
              unsubscribe() {
                set.delete(wrappedObserver);
              },
            };
          },
          _sendInspectionEvent: (event) => {
            if (set.size) {
              var inspectionEvent = {
                ...event,
                rootId: rootActor.sessionId,
              };
              set.forEach((item) => item.next?.(inspectionEvent));
            }
          },
          _relay: (sourceRef, actorRef, event) => {
            system._sendInspectionEvent({
              type: "@xstate.event",
              sourceRef: sourceRef,
              actorRef: actorRef,
              event: event,
            });
            actorRef._send(event);
          },
          scheduler: scheduler,
          getSnapshot: () => ({
            _scheduledEvents: {
              ...system._snapshot._scheduledEvents,
            },
          }),
          start: () => {
            var _scheduledEvents = system._snapshot._scheduledEvents;
            system._snapshot._scheduledEvents = {};
            for (let scheduledEventId in _scheduledEvents) {
              let {
                source: source,
                target: target,
                event: event,
                delay: delay,
                id: id,
              } = _scheduledEvents[scheduledEventId];
              scheduler.schedule(source, target, event, delay, id);
            }
          },
          _clock: clock,
          _logger: logger,
        };
      return system;
    }
    function of(logic, ...[options]) {
      return new Actor(logic, options);
    }
    function resolve(sendId2, snapshot, actionArgs, params, { sendId: sendId }) {
      sendId2 = typeof sendId === "function" ? sendId(actionArgs, params) : sendId;
      return [
        snapshot,
        {
          sendId: sendId2,
        },
        undefined,
      ];
    }
    function execute(actorScope, params) {
      actorScope.defer(() => {
        actorScope.system.scheduler.cancel(actorScope.self, params.sendId);
      });
    }
    function cancel(sendId) {
      function cancelAction() {}
      cancelAction.type = "xstate.cancel";
      cancelAction.sendId = sendId;
      cancelAction.resolve = resolve;
      cancelAction.execute = execute;
      return cancelAction;
    }
    function resolve2(
      actorScope,
      snapshot,
      actionArgs,
      params,
      { id: id, systemId: systemId, src: src, input: input2, syncSnapshot: syncSnapshot }
    ) {
      params = typeof src === "string" ? resolveReferencedActor(snapshot.machine, src) : src;
      var id2 = typeof id === "function" ? id(actionArgs) : id,
        input = undefined;
      if (params) {
        input =
          typeof input2 === "function"
            ? input2({
                context: snapshot.context,
                event: actionArgs.event,
                self: actorScope.self,
              })
            : input2;
        var actorRef = of(params, {
          id: id2,
          src: src,
          parent: actorScope.self,
          syncSnapshot: syncSnapshot,
          systemId: systemId,
          input: input,
        });
      }
      return [
        cloneMachineSnapshot(snapshot, {
          children: {
            ...snapshot.children,
            [id2]: actorRef,
          },
        }),
        {
          id: id,
          systemId: systemId,
          actorRef: actorRef,
          src: src,
          input: input,
        },
        undefined,
      ];
    }
    function execute2(actorScope, { actorRef: actorRef }) {
      if (actorRef) {
        actorScope.defer(() => {
          if (actorRef._processingStatus !== ProcessingStatus.Stopped) {
            actorRef.start();
          }
        });
      }
    }
    function spawnChild(
      ...[src, { id: id, systemId: systemId, input: input, syncSnapshot = false } = {}]
    ) {
      function spawnChildAction() {}
      spawnChildAction.type = "xstate.spawnChild";
      spawnChildAction.id = id;
      spawnChildAction.systemId = systemId;
      spawnChildAction.src = src;
      spawnChildAction.input = input;
      spawnChildAction.syncSnapshot = syncSnapshot;
      spawnChildAction.resolve = resolve2;
      spawnChildAction.execute = execute2;
      return spawnChildAction;
    }
    function resolve3(actorScope, snapshot, children, params, { actorRef: actorRef }) {
      actorScope = typeof actorRef === "function" ? actorRef(children, params) : actorRef;
      actorScope = typeof actorScope === "string" ? snapshot.children[actorScope] : actorScope;
      children = snapshot.children;
      if (actorScope) {
        children = {
          ...children,
        };
        delete children[actorScope.id];
      }
      return [
        cloneMachineSnapshot(snapshot, {
          children: children,
        }),
        actorScope,
        undefined,
      ];
    }
    function unregisterActorTree(actorScope, actorRef) {
      var snapshot = actorRef.getSnapshot();
      if (snapshot && "children" in snapshot)
        for (let childActor of Object.values(snapshot.children))
          unregisterActorTree(actorScope, childActor);
      actorScope.system._unregister(actorRef);
    }
    function execute3(actorScope, actorRef) {
      if (actorRef) {
        unregisterActorTree(actorScope, actorRef);
        if (actorRef._processingStatus !== ProcessingStatus.Running) {
          actorScope.stopChild(actorRef);
        } else {
          actorScope.defer(() => {
            actorScope.stopChild(actorRef);
          });
        }
      }
    }
    function stopChild(actorRef) {
      function stopChildAction() {}
      stopChildAction.type = "xstate.stopChild";
      stopChildAction.actorRef = actorRef;
      stopChildAction.resolve = resolve3;
      stopChildAction.execute = execute3;
      return stopChildAction;
    }
    function check(snapshot, guardArgs, { stateValue: stateValue }) {
      if (typeof stateValue === "string" && stateValue[0] === "#") {
        let stateNodeById = snapshot.machine.getStateNodeById(stateValue);
        return snapshot._nodes.some((_node) => _node === stateNodeById);
      }
      return snapshot.matches(stateValue);
    }
    function check2(snapshot, { context: context, event: event }, { guards: guards }) {
      return !evaluateGuard(guards[0], context, event, snapshot);
    }
    function check3(snapshot, { context: context, event: event }, { guards: guards }) {
      return guards.every((item) => evaluateGuard(item, context, event, snapshot));
    }
    function check4(snapshot, { context: context, event: event }, { guards: guards }) {
      return guards.some((item) => evaluateGuard(item, context, event, snapshot));
    }
    function evaluateGuard(guard, context, event, snapshot) {
      var { machine: machine } = snapshot,
        isInline = typeof guard === "function";
      machine = isInline
        ? guard
        : machine.implementations.guards[typeof guard === "string" ? guard : guard.type];
      if (!isInline && !machine)
        throw Error(
          `Guard '${typeof guard === "string" ? guard : guard.type}' is not implemented.'.`
        );
      if (typeof machine !== "function") return evaluateGuard(machine, context, event, snapshot);
      var guardArgs = {
        context: context,
        event: event,
      };
      guard =
        isInline || typeof guard === "string"
          ? undefined
          : "params" in guard
            ? typeof guard.params === "function"
              ? guard.params({
                  context: context,
                  event: event,
                })
              : guard.params
            : undefined;
      return "check" in machine
        ? machine.check(snapshot, guardArgs, machine)
        : machine(guardArgs, guard);
    }
    function isAtomicStateNode(stateNode) {
      return stateNode.type === "atomic" || stateNode.type === "final";
    }
    function getChildStateNodes(stateNode) {
      return Object.values(stateNode.states).filter((item) => item.type !== "history");
    }
    function getProperAncestors(stateNode, toStateNode) {
      var ancestors = [];
      if (toStateNode === stateNode) return ancestors;
      for (stateNode = stateNode.parent; stateNode && stateNode !== toStateNode;) {
        ancestors.push(stateNode);
        stateNode = stateNode.parent;
      }
      return ancestors;
    }
    function getAllStateNodes(stateNodes) {
      var set = new Set(stateNodes);
      stateNodes = getAdjList(set);
      for (var stateNode of set)
        if (!(
          stateNode.type !== "compound" ||
          (stateNodes.get(stateNode) && stateNodes.get(stateNode).length)
        ))
          getInitialStateNodesWithAncestors(stateNode).forEach((item) => set.add(item));
        else if (stateNode.type === "parallel")
          for (let childNode of getChildStateNodes(stateNode))
            if (childNode.type !== "history" && !set.has(childNode)) {
              let initialNodes = getInitialStateNodesWithAncestors(childNode);
              for (let initialNode of initialNodes) set.add(initialNode);
            }
      for (let activeNode of set)
        for (stateNode = activeNode.parent; stateNode;) {
          set.add(stateNode);
          stateNode = stateNode.parent;
        }
      return set;
    }
    function adjListToStateValue(stateNode, adjList) {
      var childNodes = adjList.get(stateNode);
      if (!childNodes) return {};
      if (stateNode.type === "compound")
        if ((stateNode = childNodes[0])) {
          if (isAtomicStateNode(stateNode)) return stateNode.key;
        } else return {};
      stateNode = {};
      for (let childNode of childNodes)
        stateNode[childNode.key] = adjListToStateValue(childNode, adjList);
      return stateNode;
    }
    function getAdjList(stateNodes) {
      var map = new Map();
      for (let stateNode of stateNodes) {
        if (!map.has(stateNode)) map.set(stateNode, []);
        if (stateNode.parent) {
          if (!map.has(stateNode.parent)) map.set(stateNode.parent, []);
          map.get(stateNode.parent).push(stateNode);
        }
      }
      return map;
    }
    function getStateValue(rootNode, stateNodes) {
      stateNodes = getAllStateNodes(stateNodes);
      return adjListToStateValue(rootNode, getAdjList(stateNodes));
    }
    function isInFinalState(stateNodes, stateNode) {
      return stateNode.type === "compound"
        ? getChildStateNodes(stateNode).some(
            (item) => item.type === "final" && stateNodes.has(item)
          )
        : stateNode.type === "parallel"
          ? getChildStateNodes(stateNode).every((item) => isInFinalState(stateNodes, item))
          : stateNode.type === "final";
    }
    function formatTransition(source, eventType, item) {
      var targetConfig = normalizeTarget(item.target),
        reenter = item.reenter ?? false,
        target = resolveTarget(source, targetConfig),
        transition = {
          ...item,
          actions: toArray(item.actions),
          guard: item.guard,
          target: target,
          source: source,
          reenter: reenter,
          eventType: eventType,
          toJSON: () => ({
            ...transition,
            source: `#${source.id}`,
            target: target ? target.map((item) => `#${item.id}`) : undefined,
          }),
        };
      return transition;
    }
    function resolveTarget(source, targets) {
      if (targets !== undefined)
        return targets.map((item) => {
          if (typeof item !== "string") return item;
          if (item[0] === "#") return source.machine.getStateNodeById(item);
          var isRelative = item[0] === ".";
          if (isRelative && !source.parent) return getStateNodeByPath(source, item.slice(1));
          isRelative = isRelative ? source.key + item : item;
          if (source.parent)
            try {
              return getStateNodeByPath(source.parent, isRelative);
            } catch (error) {
              throw Error(
                `Invalid transition definition for state node '${source.id}':\n${error.message}`
              );
            }
          else
            throw Error(
              `Invalid target: "${item}" is not a valid target from the root node. Did you mean ".${item}"?`
            );
        });
    }
    function resolveHistoryDefault(historyNode) {
      var target = normalizeTarget(historyNode.config.target);
      return target
        ? {
            target: target.map((item) =>
              typeof item === "string" ? getStateNodeByPath(historyNode.parent, item) : item
            ),
          }
        : historyNode.parent.initial;
    }
    function isHistoryNode(stateNode) {
      return stateNode.type === "history";
    }
    function getInitialStateNodesWithAncestors(stateNode) {
      var initialNodes = getInitialStateNodes(stateNode);
      for (let initialNode of initialNodes)
        for (let ancestor of getProperAncestors(initialNode, stateNode)) initialNodes.add(ancestor);
      return initialNodes;
    }
    function getInitialStateNodes(stateNode) {
      function collectInitialNodes(currentNode) {
        if (!set.has(currentNode)) {
          set.add(currentNode);
          if (currentNode.type === "compound") collectInitialNodes(currentNode.initial.target[0]);
          else if (currentNode.type === "parallel")
            for (let childNode of getChildStateNodes(currentNode)) collectInitialNodes(childNode);
        }
      }
      var set = new Set();
      collectInitialNodes(stateNode);
      return set;
    }
    function getChildStateNode(stateNode, stateKey) {
      if (stateKey[0] === "#") return stateNode.machine.getStateNodeById(stateKey);
      if (!stateNode.states)
        throw Error(
          `Unable to retrieve child state '${stateKey}' from '${stateNode.id}'; no child states exist.`
        );
      var childNode = stateNode.states[stateKey];
      if (!childNode) throw Error(`Child state '${stateKey}' does not exist on '${stateNode.id}'`);
      return childNode;
    }
    function getStateNodeByPath(parent, statePath) {
      if (typeof statePath === "string" && statePath[0] === "#")
        try {
          return parent.machine.getStateNodeById(statePath);
        } catch {}
      for (statePath = toStatePath(statePath).slice(); statePath.length;) {
        let segment = statePath.shift();
        if (!segment.length) break;
        parent = getChildStateNode(parent, segment);
      }
      return parent;
    }
    function getStateNodes(stateNode, stateValue) {
      if (typeof stateValue === "string") {
        var childStateOrKeys = stateNode.states[stateValue];
        if (!childStateOrKeys)
          throw Error(`State '${stateValue}' does not exist on '${stateNode.id}'`);
        return [stateNode, childStateOrKeys];
      }
      childStateOrKeys = Object.keys(stateValue);
      var childStateNodes = childStateOrKeys
        .map((item) => getChildStateNode(stateNode, item))
        .filter(Boolean);
      return [stateNode.machine.root, stateNode].concat(
        childStateNodes,
        childStateOrKeys.reduce((acc, item) => {
          var childNode = getChildStateNode(stateNode, item);
          if (!childNode) return acc;
          item = getStateNodes(childNode, stateValue[item]);
          return acc.concat(item);
        }, [])
      );
    }
    function transitionNode(stateNode, stateValue, snapshot, event) {
      if (typeof stateValue === "string") {
        stateNode =
          (stateValue = getChildStateNode(stateNode, stateValue).next(snapshot, event)) &&
          stateValue.length
            ? stateValue
            : stateNode.next(snapshot, event);
        return stateNode;
      }
      if (Object.keys(stateValue).length === 1) {
        var keysOrTransitions = Object.keys(stateValue),
          stateKeyOrNode = getChildStateNode(stateNode, keysOrTransitions[0]);
        stateNode =
          (stateValue = transitionNode(
            stateKeyOrNode,
            stateValue[keysOrTransitions[0]],
            snapshot,
            event
          )) && stateValue.length
            ? stateValue
            : stateNode.next(snapshot, event);
        return stateNode;
      }
      keysOrTransitions = [];
      for (stateKeyOrNode of Object.keys(stateValue)) {
        var subStateValue = stateValue[stateKeyOrNode];
        if (!subStateValue) continue;
        let childStateNode = getChildStateNode(stateNode, stateKeyOrNode);
        if ((subStateValue = transitionNode(childStateNode, subStateValue, snapshot, event))) {
          keysOrTransitions.push(...subStateValue);
        }
      }
      stateNode = keysOrTransitions.length ? keysOrTransitions : stateNode.next(snapshot, event);
      return stateNode;
    }
    function getHistoryNodes(stateNode) {
      return Object.keys(stateNode.states)
        .map((item) => stateNode.states[item])
        .filter((item) => item.type === "history");
    }
    function isDescendant(childStateNode, ancestorStateNode) {
      for (; childStateNode.parent && childStateNode.parent !== ancestorStateNode;)
        childStateNode = childStateNode.parent;
      return childStateNode.parent === ancestorStateNode;
    }
    function removeConflictingTransitions(enabledTransitions, stateNodeSet, historyValue) {
      var set = new Set();
      for (let candidateTransition of enabledTransitions) {
        enabledTransitions = false;
        let set2 = new Set();
        for (let filteredTransition of set) {
          a: {
            var exitSet1 = computeExitSet([candidateTransition], stateNodeSet, historyValue);
            var exitSet2 = computeExitSet([filteredTransition], stateNodeSet, historyValue);
            exitSet1 = new Set(exitSet1);
            exitSet2 = new Set(exitSet2);
            for (let exitedNode of exitSet1)
              if (exitSet2.has(exitedNode)) {
                exitSet2 = true;
                break a;
              }
            for (let otherExitedNode of exitSet2)
              if (exitSet1.has(otherExitedNode)) {
                exitSet2 = true;
                break a;
              }
            exitSet2 = false;
          }
          if (exitSet2)
            if (isDescendant(candidateTransition.source, filteredTransition.source))
              set2.add(filteredTransition);
            else {
              enabledTransitions = true;
              break;
            }
        }
        if (!enabledTransitions) {
          for (let preemptedTransition of set2) set.delete(preemptedTransition);
          set.add(candidateTransition);
        }
      }
      return Array.from(set);
    }
    function findLCCA(stateNodes) {
      var [firstNode, ...restNodes] = stateNodes;
      for (let ancestor of getProperAncestors(firstNode, undefined))
        if (restNodes.every((item) => isDescendant(item, ancestor))) return ancestor;
    }
    function getEffectiveTargetStates(transition, historyValue) {
      if (!transition.target) return [];
      var set = new Set();
      for (let targetNode of transition.target)
        if (isHistoryNode(targetNode)) {
          if (historyValue[targetNode.id])
            for (let historyTarget of historyValue[targetNode.id]) set.add(historyTarget);
          else
            for (let defaultTarget of getEffectiveTargetStates(
              resolveHistoryDefault(targetNode),
              historyValue
            ))
              set.add(defaultTarget);
        } else set.add(targetNode);
      return [...set];
    }
    function getTransitionDomain(transition, historyValue) {
      if ((historyValue = getEffectiveTargetStates(transition, historyValue))) {
        if (
          !transition.reenter &&
          historyValue.every(
            (item) => item === transition.source || isDescendant(item, transition.source)
          )
        )
          return transition.source;
        if ((historyValue = findLCCA(historyValue.concat(transition.source)))) return historyValue;
        if (!transition.reenter) return transition.source.machine.root;
      }
    }
    function computeExitSet(transitions, stateNodeSet, historyValue) {
      var set = new Set();
      for (let transition of transitions)
        if (transition.target?.length) {
          transitions = getTransitionDomain(transition, historyValue);
          if (transition.reenter && transition.source === transitions) {
            set.add(transitions);
          }
          for (let activeNode of stateNodeSet) {
            if (isDescendant(activeNode, transitions)) set.add(activeNode);
          }
        }
      return [...set];
    }
    function areNodesEqual(_nodes, nextNodeSet) {
      if (_nodes.length !== nextNodeSet.size) return false;
      for (let stateNode of _nodes) if (!nextNodeSet.has(stateNode)) return false;
      return true;
    }
    function microstep(transitions, snapshot, actorScope, event, _nodes, internalQueue) {
      var actions = [];
      if (!transitions.length) return [snapshot, actions];
      var actionExecutor = actorScope.actionExecutor;
      actorScope.actionExecutor = (action) => {
        actions.push(action);
        actionExecutor(action);
      };
      try {
        let set = new Set(snapshot._nodes),
          historyValue = snapshot.historyValue,
          filteredTransitions = removeConflictingTransitions(transitions, set, historyValue);
        transitions = snapshot;
        if (!_nodes) {
          [transitions, historyValue] = exitStates(
            transitions,
            event,
            actorScope,
            filteredTransitions,
            set,
            historyValue,
            internalQueue,
            actorScope.actionExecutor
          );
        }
        transitions = resolveActionsAndContext(
          transitions,
          event,
          actorScope,
          filteredTransitions.flatMap((item) => item.actions),
          internalQueue,
          undefined
        );
        transitions = enterStates(
          transitions,
          event,
          actorScope,
          filteredTransitions,
          set,
          internalQueue,
          historyValue,
          _nodes
        );
        _nodes = [...set];
        if (transitions.status === "done") {
          transitions = resolveActionsAndContext(
            transitions,
            event,
            actorScope,
            _nodes.sort((nodeA, nodeB) => nodeB.order - nodeA.order).flatMap((item) => item.exit),
            internalQueue,
            undefined
          );
        }
        try {
          return historyValue === snapshot.historyValue && areNodesEqual(snapshot._nodes, set)
            ? [transitions, actions]
            : [
                cloneMachineSnapshot(transitions, {
                  _nodes: _nodes,
                  historyValue: historyValue,
                }),
                actions,
              ];
        } catch (error) {
          throw error;
        }
      } finally {
        actorScope.actionExecutor = actionExecutor;
      }
    }
    function resolveRootOutput(snapshot, event, actorScope, root, historyValue) {
      if (root.output !== undefined) {
        event = createDoneStateEvent(
          historyValue.id,
          historyValue.output !== undefined && historyValue.parent
            ? resolveOutput(historyValue.output, snapshot.context, event, actorScope.self)
            : undefined
        );
        return resolveOutput(root.output, snapshot.context, event, actorScope.self);
      }
    }
    function enterStates(
      snapshot,
      event,
      actorScope,
      transitions,
      stateNodeSet,
      internalQueue,
      historyValue,
      _nodes
    ) {
      var nextSnapshot = snapshot,
        statesToEnter = new Set(),
        set = new Set();
      computeEntrySet(transitions, historyValue, set, statesToEnter);
      if (_nodes) {
        set.add(snapshot.machine.root);
      }
      snapshot = new Set();
      for (let stateNode of [...statesToEnter].sort((nodeA, nodeB) => nodeA.order - nodeB.order)) {
        stateNodeSet.add(stateNode);
        statesToEnter = [];
        statesToEnter.push(...stateNode.entry);
        for (let invokeConfig of stateNode.invoke)
          statesToEnter.push(
            spawnChild(invokeConfig.src, {
              ...invokeConfig,
              syncSnapshot: !!invokeConfig.onSnapshot,
            })
          );
        if (set.has(stateNode)) {
          transitions = stateNode.initial.actions;
          statesToEnter.push(...transitions);
        }
        nextSnapshot = resolveActionsAndContext(
          nextSnapshot,
          event,
          actorScope,
          statesToEnter,
          internalQueue,
          stateNode.invoke.map((item) => item.id)
        );
        if (stateNode.type === "final") {
          statesToEnter = stateNode.parent;
          historyValue =
            (transitions =
              statesToEnter?.type === "parallel" ? statesToEnter : statesToEnter?.parent) ||
            stateNode;
          for (
            statesToEnter?.type === "compound" &&
            internalQueue.push(
              createDoneStateEvent(
                statesToEnter.id,
                stateNode.output !== undefined
                  ? resolveOutput(stateNode.output, nextSnapshot.context, event, actorScope.self)
                  : undefined
              )
            );
            transitions?.type === "parallel" &&
            !snapshot.has(transitions) &&
            isInFinalState(stateNodeSet, transitions);
          ) {
            snapshot.add(transitions);
            internalQueue.push(createDoneStateEvent(transitions.id));
            historyValue = transitions;
            transitions = transitions.parent;
          }
          if (!transitions) {
            nextSnapshot = cloneMachineSnapshot(nextSnapshot, {
              status: "done",
              output: resolveRootOutput(
                nextSnapshot,
                event,
                actorScope,
                nextSnapshot.machine.root,
                historyValue
              ),
            });
          }
        }
      }
      return nextSnapshot;
    }
    function computeEntrySet(transitions, historyValue, statesForDefaultEntry, statesToEnter) {
      for (let transition of transitions) {
        transitions = getTransitionDomain(transition, historyValue);
        for (let targetNode of transition.target || []) {
          if (!(
            isHistoryNode(targetNode) ||
            (transition.source === targetNode &&
              transition.source === transitions &&
              !transition.reenter)
          )) {
            statesToEnter.add(targetNode);
            statesForDefaultEntry.add(targetNode);
          }
          addDescendantStatesToEnter(
            targetNode,
            historyValue,
            statesForDefaultEntry,
            statesToEnter
          );
        }
        var effectiveTargets = getEffectiveTargetStates(transition, historyValue);
        for (let effectiveTarget of effectiveTargets) {
          effectiveTargets = getProperAncestors(effectiveTarget, transitions);
          if (transitions?.type === "parallel") effectiveTargets.push(transitions);
          addAncestorStatesToEnter(
            statesToEnter,
            historyValue,
            statesForDefaultEntry,
            effectiveTargets,
            !transition.source.parent && transition.reenter ? undefined : transitions
          );
        }
      }
    }
    function addDescendantStatesToEnter(
      stateNode,
      historyValue,
      statesForDefaultEntry,
      statesToEnter
    ) {
      if (isHistoryNode(stateNode)) {
        if (historyValue[stateNode.id]) {
          var historyTargets = historyValue[stateNode.id];
          for (var targetOrHistoryNode of historyTargets) {
            statesToEnter.add(targetOrHistoryNode);
            addDescendantStatesToEnter(
              targetOrHistoryNode,
              historyValue,
              statesForDefaultEntry,
              statesToEnter
            );
          }
          for (let historyNode of historyTargets)
            addProperAncestorsToEnter(
              historyNode,
              stateNode.parent,
              statesToEnter,
              historyValue,
              statesForDefaultEntry
            );
        } else {
          targetOrHistoryNode = resolveHistoryDefault(stateNode);
          for (historyTargets of targetOrHistoryNode.target) {
            statesToEnter.add(historyTargets);
            if (targetOrHistoryNode === stateNode.parent?.initial)
              statesForDefaultEntry.add(stateNode.parent);
            addDescendantStatesToEnter(
              historyTargets,
              historyValue,
              statesForDefaultEntry,
              statesToEnter
            );
          }
          for (let defaultTarget of targetOrHistoryNode.target)
            addProperAncestorsToEnter(
              defaultTarget,
              stateNode.parent,
              statesToEnter,
              historyValue,
              statesForDefaultEntry
            );
        }
      } else if (stateNode.type === "compound") {
        [targetOrHistoryNode] = stateNode.initial.target;
        if (!isHistoryNode(targetOrHistoryNode)) {
          statesToEnter.add(targetOrHistoryNode);
          statesForDefaultEntry.add(targetOrHistoryNode);
        }
        addDescendantStatesToEnter(
          targetOrHistoryNode,
          historyValue,
          statesForDefaultEntry,
          statesToEnter
        );
        addProperAncestorsToEnter(
          targetOrHistoryNode,
          stateNode,
          statesToEnter,
          historyValue,
          statesForDefaultEntry
        );
      } else if (stateNode.type === "parallel")
        for (let regionNode of getChildStateNodes(stateNode).filter(
          (item) => !isHistoryNode(item)
        )) {
          if (![...statesToEnter].some((item) => isDescendant(item, regionNode))) {
            if (!isHistoryNode(regionNode)) {
              statesToEnter.add(regionNode);
              statesForDefaultEntry.add(regionNode);
            }
            addDescendantStatesToEnter(
              regionNode,
              historyValue,
              statesForDefaultEntry,
              statesToEnter
            );
          }
        }
    }
    function addAncestorStatesToEnter(
      statesToEnter,
      historyValue,
      statesForDefaultEntry,
      ancestors,
      reentryDomain
    ) {
      for (let ancestor of ancestors) {
        if (!(reentryDomain && !isDescendant(ancestor, reentryDomain))) statesToEnter.add(ancestor);
        if (ancestor.type === "parallel")
          for (let regionNode of getChildStateNodes(ancestor).filter(
            (item) => !isHistoryNode(item)
          )) {
            if (![...statesToEnter].some((item) => isDescendant(item, regionNode))) {
              statesToEnter.add(regionNode);
              addDescendantStatesToEnter(
                regionNode,
                historyValue,
                statesForDefaultEntry,
                statesToEnter
              );
            }
          }
      }
    }
    function addProperAncestorsToEnter(
      stateNode,
      parent,
      statesToEnter,
      historyValue,
      statesForDefaultEntry
    ) {
      addAncestorStatesToEnter(
        statesToEnter,
        historyValue,
        statesForDefaultEntry,
        getProperAncestors(stateNode, parent)
      );
    }
    function exitStates(
      snapshot,
      event,
      actorScope,
      transitions,
      stateNodeSet,
      historyValue,
      internalQueue
    ) {
      transitions = computeExitSet(transitions, stateNodeSet, historyValue);
      transitions.sort((nodeA, nodeB) => nodeB.order - nodeA.order);
      var nextHistoryValue;
      for (let exitingNode of transitions)
        for (let historyNode of getHistoryNodes(exitingNode)) {
          let historyPredicate;
          historyPredicate =
            historyNode.history === "deep"
              ? (candidateNode) =>
                  isAtomicStateNode(candidateNode) && isDescendant(candidateNode, exitingNode)
              : (childCandidate) => childCandidate.parent === exitingNode;
          nextHistoryValue ??= {
            ...historyValue,
          };
          nextHistoryValue[historyNode.id] = Array.from(stateNodeSet).filter(historyPredicate);
        }
      for (let exitedState of transitions) {
        snapshot = resolveActionsAndContext(
          snapshot,
          event,
          actorScope,
          [...exitedState.exit, ...exitedState.invoke.map((item) => stopChild(item.id))],
          internalQueue,
          undefined
        );
        stateNodeSet.delete(exitedState);
      }
      return [snapshot, nextHistoryValue || historyValue];
    }
    function resolveActionsAndContextImpl(
      snapshot,
      event,
      actorScope,
      params,
      actionQueueContext,
      deferredActions
    ) {
      var { machine: machine } = snapshot;
      for (let action of params) {
        params = typeof action === "function";
        if (params) var exec = action;
        else {
          exec = machine;
          var info = typeof action === "string" ? action : action.type;
          exec = exec.implementations.actions[info];
        }
        info = {
          context: snapshot.context,
          event: event,
          self: actorScope.self,
          system: actorScope.system,
        };
        params =
          params || typeof action === "string"
            ? undefined
            : "params" in action
              ? typeof action.params === "function"
                ? action.params({
                    context: snapshot.context,
                    event: event,
                  })
                : action.params
              : undefined;
        if (!(exec && "resolve" in exec)) {
          actorScope.actionExecutor({
            type:
              typeof action === "string"
                ? action
                : typeof action === "object"
                  ? action.type
                  : action.name || "(anonymous)",
            info: info,
            params: params,
            exec: exec,
          });
          continue;
        }
        let [nextSnapshot, params2, childActions] = exec.resolve(
          actorScope,
          snapshot,
          info,
          params,
          exec,
          actionQueueContext
        );
        snapshot = nextSnapshot;
        if ("retryResolve" in exec) {
          deferredActions?.push([exec, params2]);
        }
        if ("execute" in exec) {
          actorScope.actionExecutor({
            type: exec.type,
            info: info,
            params: params2,
            exec: exec.execute.bind(null, actorScope, params2),
          });
        }
        if (childActions) {
          snapshot = resolveActionsAndContextImpl(
            snapshot,
            event,
            actorScope,
            childActions,
            actionQueueContext,
            deferredActions
          );
        }
      }
      return snapshot;
    }
    function resolveActionsAndContext(
      snapshot,
      event,
      actorScope,
      actions,
      internalQueue,
      deferredActorIds
    ) {
      var deferredActions = deferredActorIds ? [] : undefined,
        nextSnapshot = resolveActionsAndContextImpl(
          snapshot,
          event,
          actorScope,
          actions,
          {
            internalQueue: internalQueue,
            deferredActorIds: deferredActorIds,
          },
          deferredActions
        );
      deferredActions?.forEach(([deferredAction, deferredParams]) => {
        deferredAction.retryResolve(actorScope, nextSnapshot, deferredParams);
      });
      return nextSnapshot;
    }
    function stopAllChildren(snapshot, event, actorScope) {
      return resolveActionsAndContext(
        snapshot,
        event,
        actorScope,
        Object.values(snapshot.children).map((item) => stopChild(item)),
        [],
        undefined
      );
    }
    function selectEventlessTransitions(snapshot, event) {
      var set = new Set(),
        atomicNodes = snapshot._nodes.filter(isAtomicStateNode);
      for (let atomicNode of atomicNodes)
        a: for (let stateNode of [atomicNode].concat(getProperAncestors(atomicNode, undefined)))
          if (stateNode.always)
            for (let transition of stateNode.always)
              if (
                transition.guard === undefined ||
                evaluateGuard(transition.guard, snapshot.context, event, snapshot)
              ) {
                set.add(transition);
                break a;
              }
      return removeConflictingTransitions(
        Array.from(set),
        new Set(snapshot._nodes),
        snapshot.historyValue
      );
    }
    function isMachineSnapshot(value) {
      return !!value && typeof value === "object" && "machine" in value && "value" in value;
    }
    function createMachineSnapshot(snapshotConfig, machine) {
      return {
        status: snapshotConfig.status,
        output: snapshotConfig.output,
        error: snapshotConfig.error,
        machine: machine,
        context: snapshotConfig.context,
        _nodes: snapshotConfig._nodes,
        value: getStateValue(machine.root, snapshotConfig._nodes),
        tags: new Set(snapshotConfig._nodes.flatMap((_node) => _node.tags)),
        children: snapshotConfig.children,
        historyValue: snapshotConfig.historyValue || {},
        matches: matches,
        hasTag: hasTag,
        can: can,
        getMeta: getMeta,
        toJSON: toJSON,
      };
    }
    function cloneMachineSnapshot(snapshot, modifiers = {}) {
      return createMachineSnapshot(
        {
          ...snapshot,
          ...modifiers,
        },
        snapshot.machine
      );
    }
    function serializeHistoryValue(historyValue) {
      if (typeof historyValue !== "object" || historyValue === null) return {};
      var persistedHistory = {};
      for (let historyKey in historyValue) {
        let historyNodes = historyValue[historyKey];
        if (Array.isArray(historyNodes)) {
          persistedHistory[historyKey] = historyNodes.map((item) => ({
            id: item.id,
          }));
        }
      }
      return persistedHistory;
    }
    function serializeContext(context) {
      var clonedContext;
      for (let key in context) {
        let propValue = context[key];
        if (propValue && typeof propValue === "object")
          if ("sessionId" in propValue && "send" in propValue && "ref" in propValue) {
            clonedContext ??= Array.isArray(context)
              ? context.slice()
              : {
                  ...context,
                };
            clonedContext[key] = {
              xstate$$type: 1,
              id: propValue.id,
            };
          } else {
            let serializedValue = serializeContext(propValue);
            if (serializedValue !== propValue) {
              clonedContext ??= Array.isArray(context)
                ? context.slice()
                : {
                    ...context,
                  };
              clonedContext[key] = serializedValue;
            }
          }
      }
      return clonedContext ?? context;
    }
    function resolve4(
      actorScope,
      snapshot,
      delay2,
      params,
      { event: event, id: id, delay: delay },
      { internalQueue: internalQueue }
    ) {
      actorScope = snapshot.machine.implementations.delays;
      if (typeof event === "string")
        throw Error(
          `Only event objects may be used with raise; use raise({ type: "${event}" }) instead`
        );
      event = typeof event === "function" ? event(delay2, params) : event;
      if (typeof delay === "string") {
        delay = actorScope && actorScope[delay];
        delay2 = typeof delay === "function" ? delay(delay2, params) : delay;
      } else {
        delay2 = typeof delay === "function" ? delay(delay2, params) : delay;
      }
      if (typeof delay2 !== "number") {
        internalQueue.push(event);
      }
      return [
        snapshot,
        {
          event: event,
          id: id,
          delay: delay2,
        },
        undefined,
      ];
    }
    function execute4(actorScope, params) {
      var { event: event, delay: delay, id: id } = params;
      if (typeof delay === "number") {
        actorScope.defer(() => {
          var actorRef = actorScope.self;
          actorScope.system.scheduler.schedule(actorRef, actorRef, event, delay, id);
        });
      }
    }
    function raise(event, options) {
      function raiseAction() {}
      raiseAction.type = "xstate.raise";
      raiseAction.event = event;
      raiseAction.id = options?.id;
      raiseAction.delay = options?.delay;
      raiseAction.resolve = resolve4;
      raiseAction.execute = execute4;
      return raiseAction;
    }
    var xstateExports = {};
    class Mailbox {
      constructor(_process) {
        this._process = _process;
        this._active = false;
        this._last = this._current = null;
      }
      start() {
        this._active = true;
        this.flush();
      }
      clear() {
        if (this._current) {
          this._current.next = null;
          this._last = this._current;
        }
      }
      enqueue(value) {
        value = {
          value: value,
          next: null,
        };
        if (this._current) {
          this._last = this._last.next = value;
        } else {
          this._last = this._current = value;
          if (this._active) {
            this.flush();
          }
        }
      }
      flush() {
        for (; this._current;) {
          let _current = this._current;
          this._process(_current.value);
          this._current = _current.next;
        }
        this._last = null;
      }
    }
    var symbolObservable = (typeof Symbol === "function" && Symbol.observable) || "@@observable",
      sessionIdCounter = 0,
      ProcessingStatus = (function (statusEnum) {
        statusEnum[(statusEnum.NotStarted = 0)] = "NotStarted";
        statusEnum[(statusEnum.Running = 1)] = "Running";
        statusEnum[(statusEnum.Stopped = 2)] = "Stopped";
        return statusEnum;
      })({}),
      defaultOptions = {
        clock: {
          setTimeout: (callback, delay) => setTimeout(callback, delay),
          clearTimeout: (timerId) => clearTimeout(timerId),
        },
        logger: console.log.bind(console),
        devTools: false,
      };
    class Actor {
      constructor(logic, actorOptions) {
        this.logic = logic;
        this.id = this.options = this.clock = this._snapshot = undefined;
        this.mailbox = new Mailbox(this._process.bind(this));
        this.observers = new Set();
        this.eventListeners = new Map();
        this.logger = undefined;
        this._processingStatus = ProcessingStatus.NotStarted;
        this.src =
          this._doneEvent =
          this.system =
          this.sessionId =
          this.systemId =
          this._actorScope =
          this.ref =
          this._syncSnapshot =
          this._parent =
            undefined;
        this._deferred = [];
        var options = {
            ...defaultOptions,
            ...actorOptions,
          },
          {
            clock: clock,
            logger: logger,
            parent: parent,
            syncSnapshot: syncSnapshot,
            id: id,
            systemId: systemId,
            inspect: inspect,
          } = options;
        this.system = parent
          ? parent.system
          : createSystem(this, {
              clock: clock,
              logger: logger,
            });
        if (inspect && !parent) {
          this.system.inspect(toObserver(inspect));
        }
        this.sessionId = this.system._bookId();
        this.id = id ?? this.sessionId;
        this.logger = actorOptions?.logger ?? this.system._logger;
        this.clock = actorOptions?.clock ?? this.system._clock;
        this._parent = parent;
        this._syncSnapshot = syncSnapshot;
        this.options = options;
        this.src = options.src ?? logic;
        this.ref = this;
        this._actorScope = {
          self: this,
          id: this.id,
          sessionId: this.sessionId,
          logger: this.logger,
          defer: (callback) => {
            this._deferred.push(callback);
          },
          system: this.system,
          stopChild: (childActor) => {
            if (childActor._parent !== this)
              throw Error(
                `Cannot stop child actor ${childActor.id} of ${this.id} because it is not a child`
              );
            childActor._stop();
          },
          emit: (emittedEvent) => {
            var typeListeners = this.eventListeners.get(emittedEvent.type),
              wildcardListeners = this.eventListeners.get("*");
            if (typeListeners || wildcardListeners) {
              typeListeners = [
                ...(typeListeners ? typeListeners.values() : []),
                ...(wildcardListeners ? wildcardListeners.values() : []),
              ];
              for (let listener of typeListeners)
                try {
                  listener(emittedEvent);
                } catch (error) {
                  reportUnhandledError(error);
                }
            }
          },
          actionExecutor: (actionToExecute) => {
            var runAction = () => {
              this._actorScope.system._sendInspectionEvent({
                type: "@xstate.action",
                actorRef: this,
                action: {
                  type: actionToExecute.type,
                  params: actionToExecute.params,
                },
              });
              if (actionToExecute.exec) {
                actionToExecute.exec(actionToExecute.info, actionToExecute.params);
              }
            };
            if (this._processingStatus === ProcessingStatus.Running) {
              runAction();
            } else {
              this._deferred.push(runAction);
            }
          },
        };
        this.send = this.send.bind(this);
        this.system._sendInspectionEvent({
          type: "@xstate.actor",
          actorRef: this,
        });
        if (systemId) {
          this.systemId = systemId;
          this.system._set(systemId, this);
        }
        this._initState(actorOptions?.snapshot ?? actorOptions?.state);
        if (systemId && this._snapshot.status !== "active") {
          this.system._unregister(this);
        }
      }
      _initState(persistedState) {
        try {
          this._snapshot = persistedState
            ? this.logic.restoreSnapshot
              ? this.logic.restoreSnapshot(persistedState, this._actorScope)
              : persistedState
            : this.logic.getInitialSnapshot(this._actorScope, this.options?.input);
        } catch (error) {
          this._snapshot = {
            status: "error",
            output: undefined,
            error: error,
          };
        }
      }
      update(snapshot, event) {
        this._snapshot = snapshot;
        for (var actorId; (actorId = this._deferred.shift());)
          try {
            actorId();
          } catch (error) {
            this._deferred.length = 0;
            this._snapshot = {
              ...snapshot,
              status: "error",
              error: error,
            };
          }
        switch (this._snapshot.status) {
          case "active":
            for (var output of this.observers)
              try {
                output.next?.(snapshot);
              } catch (error) {
                reportUnhandledError(error);
              }
            break;
          case "done":
            for (let observer of this.observers)
              try {
                observer.next?.(snapshot);
              } catch (error) {
                reportUnhandledError(error);
              }
            this._stopProcedure();
            this._complete();
            actorId = this.id;
            output = this._snapshot.output;
            this._doneEvent = actorId = {
              type: `xstate.done.actor.${actorId}`,
              output: output,
              actorId: actorId,
            };
            if (this._parent) this.system._relay(this, this._parent, this._doneEvent);
            break;
          case "error":
            this._error(this._snapshot.error);
        }
        this.system._sendInspectionEvent({
          type: "@xstate.snapshot",
          actorRef: this,
          event: event,
          snapshot: snapshot,
        });
      }
      subscribe(observerOrNext, errorHandler, completeHandler) {
        var observer = toObserver(observerOrNext, errorHandler, completeHandler);
        if (this._processingStatus !== ProcessingStatus.Stopped) this.observers.add(observer);
        else
          switch (this._snapshot.status) {
            case "done":
              try {
                observer.complete?.();
              } catch (error) {
                reportUnhandledError(error);
              }
              break;
            case "error":
              observerOrNext = this._snapshot.error;
              if (observer.error)
                try {
                  observer.error(observerOrNext);
                } catch (error) {
                  reportUnhandledError(error);
                }
              else reportUnhandledError(observerOrNext);
          }
        return {
          unsubscribe: () => {
            this.observers.delete(observer);
          },
        };
      }
      on(eventType, handler) {
        var listeners = this.eventListeners.get(eventType);
        if (!listeners) {
          listeners = new Set();
          this.eventListeners.set(eventType, listeners);
        }
        var boundHandler = handler.bind(undefined);
        listeners.add(boundHandler);
        return {
          unsubscribe: () => {
            listeners.delete(boundHandler);
          },
        };
      }
      start() {
        if (this._processingStatus === ProcessingStatus.Running) return this;
        if (this._syncSnapshot) {
          this.subscribe({
            next: (snapshot) => {
              if (snapshot.status === "active") {
                this.system._relay(this, this._parent, {
                  type: `xstate.snapshot.${this.id}`,
                  snapshot: snapshot,
                });
              }
            },
            error: () => {},
          });
        }
        this.system._register(this.sessionId, this);
        if (this.systemId) {
          this.system._set(this.systemId, this);
        }
        this._processingStatus = ProcessingStatus.Running;
        var event = createInitEvent(this.options.input);
        this.system._sendInspectionEvent({
          type: "@xstate.event",
          sourceRef: this._parent,
          actorRef: this,
          event: event,
        });
        switch (this._snapshot.status) {
          case "done":
            this.update(this._snapshot, event);
            return this;
          case "error":
            this._error(this._snapshot.error);
            return this;
        }
        if (!this._parent) {
          this.system.start();
        }
        if (this.logic.start)
          try {
            this.logic.start(this._snapshot, this._actorScope);
          } catch (error) {
            this._snapshot = {
              ...this._snapshot,
              status: "error",
              error: error,
            };
            this._error(error);
            return this;
          }
        this.update(this._snapshot, event);
        if (this.options.devTools) {
          this.attachDevTools();
        }
        this.mailbox.start();
        return this;
      }
      _process(err) {
        try {
          var nextSnapshot = this.logic.transition(this._snapshot, err, this._actorScope);
        } catch (err) {
          var caughtError = {
            err: err,
          };
        }
        if (caughtError) {
          ({ err: err } = caughtError);
          this._snapshot = {
            ...this._snapshot,
            status: "error",
            error: err,
          };
          this._error(err);
        } else {
          this.update(nextSnapshot, err);
          if (err.type === "xstate.stop") {
            this._stopProcedure();
            this._complete();
          }
        }
      }
      _stop() {
        if (this._processingStatus === ProcessingStatus.Stopped) return this;
        this.mailbox.clear();
        if (this._processingStatus === ProcessingStatus.NotStarted) {
          this._processingStatus = ProcessingStatus.Stopped;
          return this;
        }
        this.mailbox.enqueue({
          type: "xstate.stop",
        });
        return this;
      }
      stop() {
        if (this._parent) throw Error("A non-root actor cannot be stopped directly.");
        return this._stop();
      }
      _complete() {
        for (let observer of this.observers)
          try {
            observer.complete?.();
          } catch (error) {
            reportUnhandledError(error);
          }
        this.observers.clear();
        this.eventListeners.clear();
      }
      _reportError(err) {
        if (this.observers.size) {
          var hasUnhandledError = false;
          for (let observer of this.observers) {
            let error = observer.error;
            hasUnhandledError ||= !error;
            try {
              error?.(err);
            } catch (error) {
              reportUnhandledError(error);
            }
          }
          this.observers.clear();
          this.eventListeners.clear();
          if (hasUnhandledError) {
            reportUnhandledError(err);
          }
        } else {
          if (!this._parent) reportUnhandledError(err);
          this.eventListeners.clear();
        }
      }
      _error(error) {
        this._stopProcedure();
        this._reportError(error);
        if (this._parent) {
          this.system._relay(this, this._parent, createErrorActorEvent(this.id, error));
        }
      }
      _stopProcedure() {
        if (this._processingStatus !== ProcessingStatus.Running) return this;
        this.system.scheduler.cancelAll(this);
        this.mailbox.clear();
        this.mailbox = new Mailbox(this._process.bind(this));
        this._processingStatus = ProcessingStatus.Stopped;
        this.system._unregister(this);
        return this;
      }
      _send(event) {
        if (this._processingStatus !== ProcessingStatus.Stopped) {
          this.mailbox.enqueue(event);
        }
      }
      send(event) {
        this.system._relay(undefined, this, event);
      }
      attachDevTools() {
        var { devTools: devTools } = this.options;
        if (devTools) {
          (typeof devTools === "function" ? devTools : devToolsAdapter)(this);
        }
      }
      toJSON() {
        return {
          xstate$$type: 1,
          id: this.id,
        };
      }
      getPersistedSnapshot(options) {
        return this.logic.getPersistedSnapshot(this._snapshot, options);
      }
      [symbolObservable]() {
        return this;
      }
      getSnapshot() {
        return this._snapshot;
      }
    }
    var matches = function (stateValue) {
        return matchesState(stateValue, this.value);
      },
      hasTag = function (tag) {
        return this.tags.has(tag);
      },
      can = function (event) {
        event = this.machine.getTransitionData(this, event);
        return (
          !!event?.length && event.some((item) => item.target !== undefined || item.actions.length)
        );
      },
      toJSON = function () {
        var {
          _nodes: _nodes,
          tags: tags,
          machine: machine,
          getMeta: getMeta,
          toJSON: toJSON,
          can: canFn,
          hasTag: hasTag,
          matches: matches,
          ...serializableProps
        } = this;
        return {
          ...serializableProps,
          tags: Array.from(tags),
        };
      },
      getMeta = function () {
        return this._nodes.reduce((acc, _node) => {
          if (_node.meta !== undefined) {
            acc[_node.id] = _node.meta;
          }
          return acc;
        }, {});
      };
    xstateExports.$$ACTOR_TYPE = 1;
    xstateExports.Actor = Actor;
    xstateExports.toTransitionConfigArray = toTransitionConfigArray;
    xstateExports.formatTransition = formatTransition;
    xstateExports.evaluateGuard = evaluateGuard;
    xstateExports.createInvokeId = function (stateNodeId, index) {
      return `${index}.${stateNodeId}`;
    };
    xstateExports.getDelayedTransitions = function (stateNode) {
      var after = stateNode.config.after;
      if (!after) return [];
      var createDelayedEvent = (delay) => {
        var delayedEvent = stateNode.id;
        delayedEvent = {
          type: `xstate.after.${delay}.${delayedEvent}`,
        };
        var type = delayedEvent.type;
        stateNode.entry.push(
          raise(delayedEvent, {
            id: type,
            delay: delay,
          })
        );
        stateNode.exit.push(cancel(type));
        return type;
      };
      return Object.keys(after)
        .flatMap((item) => {
          var target = after[item];
          target =
            typeof target === "string"
              ? {
                  target: target,
                }
              : target;
          var delay = Number.isNaN(+item) ? item : +item,
            event = createDelayedEvent(delay);
          return toArray(target).map((item) => ({
            ...item,
            event: event,
            delay: delay,
          }));
        })
        .map((item) => {
          var { delay: delay } = item;
          return {
            ...formatTransition(stateNode, item.event, item),
            delay: delay,
          };
        });
    };
    xstateExports.formatInitialTransition = function (source, initialConfig) {
      var resolvedTarget =
        typeof initialConfig === "string"
          ? source.states[initialConfig]
          : initialConfig
            ? source.states[initialConfig.target]
            : undefined;
      if (!resolvedTarget && initialConfig)
        throw Error(
          `Initial state node "${initialConfig}" not found on parent state node #${source.id}`
        );
      var transition = {
        source: source,
        actions:
          initialConfig && typeof initialConfig !== "string" ? toArray(initialConfig.actions) : [],
        eventType: null,
        reenter: false,
        target: resolvedTarget ? [resolvedTarget] : [],
        toJSON: () => ({
          ...transition,
          source: `#${source.id}`,
          target: resolvedTarget ? [`#${resolvedTarget.id}`] : [],
        }),
      };
      return transition;
    };
    xstateExports.getCandidates = function (stateNode, receivedEventType) {
      return (
        stateNode.transitions.get(receivedEventType) ||
        [...stateNode.transitions.keys()]
          .filter((item) => matchesEventDescriptor(receivedEventType, item))
          .sort((descriptorA, descriptorB) => descriptorB.length - descriptorA.length)
          .flatMap((item) => stateNode.transitions.get(item))
      );
    };
    xstateExports.formatRouteTransitions = function (stateNode) {
      var routeTransitions = [],
        collectRouteTransitions = (states) => {
          Object.values(states).forEach((item) => {
            if (item.config.route && item.config.id) {
              let id = item.config.id,
                guard = item.config.route.guard,
                routeConfig = {
                  ...item.config.route,
                  guard: (guardArgs, guardParams) =>
                    guardArgs.event.to !== `#${id}`
                      ? false
                      : guard
                        ? typeof guard === "function"
                          ? guard(guardArgs, guardParams)
                          : true
                        : true,
                  target: `#${id}`,
                };
              routeTransitions.push(formatTransition(stateNode, "xstate.route", routeConfig));
            }
            if (item.states) {
              collectRouteTransitions(item.states);
            }
          });
        };
      collectRouteTransitions(stateNode.states);
      if (routeTransitions.length > 0) {
        stateNode.transitions.set("xstate.route", routeTransitions);
      }
    };
    xstateExports.resolveStateValue = function (rootNode, stateValue) {
      stateValue = getAllStateNodes(getStateNodes(rootNode, stateValue));
      return getStateValue(rootNode, [...stateValue]);
    };
    xstateExports.getAllStateNodes = getAllStateNodes;
    xstateExports.createMachineSnapshot = createMachineSnapshot;
    xstateExports.isInFinalState = isInFinalState;
    xstateExports.NULL_EVENT = "";
    xstateExports.transitionNode = transitionNode;
    xstateExports.resolveActionsAndContext = resolveActionsAndContext;
    xstateExports.toStatePath = toStatePath;
    xstateExports.isStateId = (stateIdOrPath) => stateIdOrPath[0] === "#";
    xstateExports.STATE_DELIMITER = ".";
    xstateExports.getStateNodeByPath = getStateNodeByPath;
    xstateExports.getPersistedSnapshot = function (children2, options) {
      var {
        _nodes: _nodes,
        tags: tags,
        machine: machine,
        children: children,
        context: context,
        can: canFn,
        hasTag: hasTag,
        matches: matches,
        getMeta: getMeta,
        toJSON: toJSON,
        ...persistedFields
      } = children2;
      children2 = {};
      for (let childId in children) {
        let childActor = children[childId];
        children2[childId] = {
          snapshot: childActor.getPersistedSnapshot(options),
          src: childActor.src,
          systemId: childActor.systemId,
          syncSnapshot: childActor._syncSnapshot,
        };
      }
      return {
        ...persistedFields,
        context: serializeContext(context),
        children: children2,
        historyValue: serializeHistoryValue(persistedFields.historyValue),
      };
    };
    xstateExports.resolveReferencedActor = resolveReferencedActor;
    xstateExports.XSTATE_ERROR = "xstate.error";
    xstateExports.XSTATE_STOP = "xstate.stop";
    xstateExports.createErrorActorEvent = createErrorActorEvent;
    xstateExports.ProcessingStatus = ProcessingStatus;
    xstateExports.cloneMachineSnapshot = cloneMachineSnapshot;
    xstateExports.cancel = cancel;
    xstateExports.spawnChild = spawnChild;
    xstateExports.createActor = of;
    xstateExports.macrostep = function (initialSnapshot, event, actorScope, internalQueue) {
      function recordMicrostep(microstepResult, event, _transitions) {
        actorScope.system._sendInspectionEvent({
          type: "@xstate.microstep",
          actorRef: actorScope.self,
          event: event,
          snapshot: microstepResult[0],
          _transitions: _transitions,
        });
        microsteps.push(microstepResult);
      }
      var snapshot = initialSnapshot,
        microsteps = [];
      if (event.type === "xstate.stop") {
        snapshot = cloneMachineSnapshot(stopAllChildren(snapshot, event, actorScope), {
          status: "stopped",
        });
        recordMicrostep([snapshot, []], event, []);
        return {
          snapshot: snapshot,
          microsteps: microsteps,
        };
      }
      if (event.type !== "xstate.init") {
        var currentEvent = event;
        let isActorError = currentEvent.type.startsWith("xstate.error.actor");
        var transitions = snapshot.machine.getTransitionData(snapshot, currentEvent);
        if (isActorError && !transitions.length) {
          snapshot = cloneMachineSnapshot(initialSnapshot, {
            status: "error",
            error: currentEvent.error,
          });
          recordMicrostep([snapshot, []], currentEvent, []);
          return {
            snapshot: snapshot,
            microsteps: microsteps,
          };
        }
        initialSnapshot = microstep(
          transitions,
          initialSnapshot,
          actorScope,
          event,
          false,
          internalQueue
        );
        snapshot = initialSnapshot[0];
        recordMicrostep(initialSnapshot, currentEvent, transitions);
      }
      for (transitions = true; snapshot.status === "active";) {
        initialSnapshot = transitions ? selectEventlessTransitions(snapshot, event) : [];
        transitions = initialSnapshot.length ? snapshot : undefined;
        if (!initialSnapshot.length) {
          if (!internalQueue.length) break;
          event = internalQueue.shift();
          initialSnapshot = snapshot.machine.getTransitionData(snapshot, event);
        }
        currentEvent = microstep(
          initialSnapshot,
          snapshot,
          actorScope,
          event,
          false,
          internalQueue
        );
        snapshot = currentEvent[0];
        transitions = snapshot !== transitions;
        recordMicrostep(currentEvent, event, initialSnapshot);
      }
      if (snapshot.status !== "active") {
        stopAllChildren(snapshot, event, actorScope);
      }
      return {
        snapshot: snapshot,
        microsteps: microsteps,
      };
    };
    xstateExports.createInitEvent = createInitEvent;
    xstateExports.isAtomicStateNode = isAtomicStateNode;
    xstateExports.getProperAncestors = getProperAncestors;
    xstateExports.interpret = of;
    xstateExports.initialMicrostep = function (source, snapshot, actorScope, event, internalQueue) {
      return microstep(
        [
          {
            target: [...getInitialStateNodes(source)],
            source: source,
            reenter: true,
            actions: [],
            eventType: null,
            toJSON: null,
          },
        ],
        snapshot,
        actorScope,
        event,
        true,
        internalQueue
      );
    };
    xstateExports.and = function (guards) {
      function andGuard() {
        return false;
      }
      andGuard.check = check3;
      andGuard.guards = guards;
      return andGuard;
    };
    xstateExports.stateIn = function (stateValue) {
      function stateInGuard() {
        return false;
      }
      stateInGuard.check = check;
      stateInGuard.stateValue = stateValue;
      return stateInGuard;
    };
    xstateExports.isMachineSnapshot = isMachineSnapshot;
    xstateExports.matchesEventDescriptor = matchesEventDescriptor;
    xstateExports.not = function (guard) {
      function notGuard() {
        return false;
      }
      notGuard.check = check2;
      notGuard.guards = [guard];
      return notGuard;
    };
    xstateExports.or = function (guards) {
      function orGuard() {
        return false;
      }
      orGuard.check = check4;
      orGuard.guards = guards;
      return orGuard;
    };
    xstateExports.getStateNodes = getStateNodes;
    xstateExports.getAllOwnEventDescriptors = function (snapshot) {
      return [...new Set([...snapshot._nodes.flatMap((_node) => _node.ownEvents)])];
    };
    xstateExports.raise = raise;
    xstateExports.stopChild = stopChild;
    xstateExports.toArray = toArray;
    xstateExports.matchesState = matchesState;
    xstateExports.pathToStateValue = pathToStateValue;
    xstateExports.toObserver = toObserver;
    xstateExports.stop = stopChild;
    xstateExports.mapValues = function (obj, iteratee) {
      var result = {},
        keys = Object.keys(obj);
      for (let jc = 0; jc < keys.length; jc++) {
        let key = keys[jc];
        result[key] = iteratee(obj[key], key, obj, jc);
      }
      return result;
    };
    xstateExports.formatTransitions = function (stateNode) {
      var map = new Map();
      if (stateNode.config.on)
        for (let eventType of Object.keys(stateNode.config.on)) {
          if (eventType === "")
            throw Error(
              'Null events ("") cannot be specified as a transition key. Use `always: { ... }` instead.'
            );
          var transitions = stateNode.config.on[eventType];
          map.set(
            eventType,
            toTransitionConfigArray(transitions).map((item) =>
              formatTransition(stateNode, eventType, item)
            )
          );
        }
      if (stateNode.config.onDone) {
        let doneEventType = `xstate.done.state.${stateNode.id}`;
        map.set(
          doneEventType,
          toTransitionConfigArray(stateNode.config.onDone).map((item) =>
            formatTransition(stateNode, doneEventType, item)
          )
        );
      }
      for (let invokeConfig of stateNode.invoke) {
        if (invokeConfig.onDone) {
          let onDoneEventType = `xstate.done.actor.${invokeConfig.id}`;
          map.set(
            onDoneEventType,
            toTransitionConfigArray(invokeConfig.onDone).map((item) =>
              formatTransition(stateNode, onDoneEventType, item)
            )
          );
        }
        if (invokeConfig.onError) {
          let onErrorEventType = `xstate.error.actor.${invokeConfig.id}`;
          map.set(
            onErrorEventType,
            toTransitionConfigArray(invokeConfig.onError).map((item) =>
              formatTransition(stateNode, onErrorEventType, item)
            )
          );
        }
        if (invokeConfig.onSnapshot) {
          let onSnapshotEventType = `xstate.snapshot.${invokeConfig.id}`;
          map.set(
            onSnapshotEventType,
            toTransitionConfigArray(invokeConfig.onSnapshot).map((item) =>
              formatTransition(stateNode, onSnapshotEventType, item)
            )
          );
        }
      }
      for (let delayedTransition of stateNode.after) {
        transitions = map.get(delayedTransition.eventType);
        if (!transitions) {
          transitions = [];
          map.set(delayedTransition.eventType, transitions);
        }
        transitions.push(delayedTransition);
      }
      return map;
    };
    return xstateExports;
  }.call(undefined, xstateDevTools.devToolsAdapter);
  $$ACTOR_TYPE = xstateModule.$$ACTOR_TYPE;
  toTransitionConfigArray = xstateModule.toTransitionConfigArray;
  formatTransition = xstateModule.formatTransition;
  evaluateGuard = xstateModule.evaluateGuard;
  createInvokeId = xstateModule.createInvokeId;
  getDelayedTransitions = xstateModule.getDelayedTransitions;
  formatInitialTransition = xstateModule.formatInitialTransition;
  getCandidates = xstateModule.getCandidates;
  formatRouteTransitions = xstateModule.formatRouteTransitions;
  resolveStateValue = xstateModule.resolveStateValue;
  getAllStateNodes = xstateModule.getAllStateNodes;
  createMachineSnapshot = xstateModule.createMachineSnapshot;
  isInFinalState = xstateModule.isInFinalState;
  NULL_EVENT = xstateModule.NULL_EVENT;
  transitionNode = xstateModule.transitionNode;
  resolveActionsAndContext = xstateModule.resolveActionsAndContext;
  toStatePath = xstateModule.toStatePath;
  isStateId = xstateModule.isStateId;
  STATE_DELIMITER = xstateModule.STATE_DELIMITER;
  getStateNodeByPath = xstateModule.getStateNodeByPath;
  getPersistedSnapshot = xstateModule.getPersistedSnapshot;
  resolveReferencedActor = xstateModule.resolveReferencedActor;
  XSTATE_ERROR = xstateModule.XSTATE_ERROR;
  createErrorActorEvent = xstateModule.createErrorActorEvent;
  ProcessingStatus = xstateModule.ProcessingStatus;
  cloneMachineSnapshot = xstateModule.cloneMachineSnapshot;
  cancel = xstateModule.cancel;
  spawnChild = xstateModule.spawnChild;
  createActor = xstateModule.createActor;
  macrostep = xstateModule.macrostep;
  createInitEvent = xstateModule.createInitEvent;
  isAtomicStateNode = xstateModule.isAtomicStateNode;
  getProperAncestors = xstateModule.getProperAncestors;
  initialMicrostep = xstateModule.initialMicrostep;
  matchesEventDescriptor = xstateModule.matchesEventDescriptor;
  getStateNodes = xstateModule.getStateNodes;
  raise = xstateModule.raise;
  stopChild = xstateModule.stopChild;
  toArray = xstateModule.toArray;
  mapValues = xstateModule.mapValues;
  formatTransitions = xstateModule.formatTransitions;
  (function (xstateStop, createActor) {
    function fromTransition(config, initialContext) {
      return {
        config: config,
        transition: (snapshot, event, actorScope) => ({
          ...snapshot,
          context: config(snapshot.context, event, actorScope),
        }),
        getInitialSnapshot: (actorScope, input) => ({
          status: "active",
          output: undefined,
          error: undefined,
          context:
            typeof initialContext === "function"
              ? initialContext({
                  input: input,
                })
              : initialContext,
        }),
        getPersistedSnapshot: (snapshot) => snapshot,
        restoreSnapshot: (snapshot) => snapshot,
      };
    }
    var actors = {},
      weakMap = new WeakMap(),
      weakMap2 = new WeakMap(),
      emptyLogic = fromTransition(() => {}, undefined);
    actors.createEmptyActor = function () {
      return createActor(emptyLogic);
    };
    actors.fromCallback = function (config) {
      return {
        config: config,
        start: (snapshot, actorScope) => {
          var { self: actorRef, system: system, emit: emit } = actorScope,
            callbackState = {
              receivers: undefined,
              dispose: undefined,
            };
          weakMap.set(actorRef, callbackState);
          callbackState.dispose = config({
            input: snapshot.input,
            system: system,
            self: actorRef,
            sendBack: (event) => {
              if (actorRef.getSnapshot().status !== "stopped" && actorRef._parent) {
                system._relay(actorRef, actorRef._parent, event);
              }
            },
            receive: (listener) => {
              callbackState.receivers ?? (callbackState.receivers = new Set());
              callbackState.receivers.add(listener);
            },
            emit: emit,
          });
        },
        transition: (snapshot, event, actorScope) => {
          var callbackState = weakMap.get(actorScope.self);
          if (event.type === xstateStop) {
            snapshot = {
              ...snapshot,
              status: "stopped",
              error: undefined,
            };
            weakMap.delete(actorScope.self);
            callbackState.receivers?.clear();
            callbackState.dispose?.();
            return snapshot;
          }
          callbackState.receivers?.forEach((receiver) => receiver(event));
          return snapshot;
        },
        getInitialSnapshot: (actorScope, input) => ({
          status: "active",
          output: undefined,
          error: undefined,
          input: input,
        }),
        getPersistedSnapshot: (snapshot) => snapshot,
        restoreSnapshot: (snapshot) => snapshot,
      };
    };
    actors.fromEventObservable = function (config) {
      return {
        config: config,
        transition: (snapshot, event) => {
          if (snapshot.status !== "active") return snapshot;
          switch (event.type) {
            case "xstate.observable.error":
              return {
                ...snapshot,
                status: "error",
                error: event.data,
                input: undefined,
                _subscription: undefined,
              };
            case "xstate.observable.complete":
              return {
                ...snapshot,
                status: "done",
                input: undefined,
                _subscription: undefined,
              };
            case xstateStop:
              snapshot._subscription.unsubscribe();
              return {
                ...snapshot,
                status: "stopped",
                input: undefined,
                _subscription: undefined,
              };
            default:
              return snapshot;
          }
        },
        getInitialSnapshot: (actorScope, input) => ({
          status: "active",
          output: undefined,
          error: undefined,
          context: undefined,
          input: input,
          _subscription: undefined,
        }),
        start: (snapshot, { self: actorRef, system: system, emit: emit }) => {
          if (snapshot.status !== "done") {
            snapshot._subscription = config({
              input: snapshot.input,
              system: system,
              self: actorRef,
              emit: emit,
            }).subscribe({
              next: (event) => {
                if (actorRef._parent) {
                  system._relay(actorRef, actorRef._parent, event);
                }
              },
              error: (data) => {
                system._relay(actorRef, actorRef, {
                  type: "xstate.observable.error",
                  data: data,
                });
              },
              complete: () => {
                system._relay(actorRef, actorRef, {
                  type: "xstate.observable.complete",
                });
              },
            });
          }
        },
        getPersistedSnapshot: ({ _subscription: _subscription, ...persistedSnapshot }) =>
          persistedSnapshot,
        restoreSnapshot: (snapshot) => ({
          ...snapshot,
          _subscription: undefined,
        }),
      };
    };
    actors.fromObservable = function (config) {
      return {
        config: config,
        transition: (snapshot, event) => {
          if (snapshot.status !== "active") return snapshot;
          switch (event.type) {
            case "xstate.observable.next":
              return {
                ...snapshot,
                context: event.data,
              };
            case "xstate.observable.error":
              return {
                ...snapshot,
                status: "error",
                error: event.data,
                input: undefined,
                _subscription: undefined,
              };
            case "xstate.observable.complete":
              return {
                ...snapshot,
                status: "done",
                input: undefined,
                _subscription: undefined,
              };
            case xstateStop:
              snapshot._subscription.unsubscribe();
              return {
                ...snapshot,
                status: "stopped",
                input: undefined,
                _subscription: undefined,
              };
            default:
              return snapshot;
          }
        },
        getInitialSnapshot: (actorScope, input) => ({
          status: "active",
          output: undefined,
          error: undefined,
          context: undefined,
          input: input,
          _subscription: undefined,
        }),
        start: (snapshot, { self: actorRef, system: system, emit: emit }) => {
          if (snapshot.status !== "done") {
            snapshot._subscription = config({
              input: snapshot.input,
              system: system,
              self: actorRef,
              emit: emit,
            }).subscribe({
              next: (data) => {
                system._relay(actorRef, actorRef, {
                  type: "xstate.observable.next",
                  data: data,
                });
              },
              error: (data) => {
                system._relay(actorRef, actorRef, {
                  type: "xstate.observable.error",
                  data: data,
                });
              },
              complete: () => {
                system._relay(actorRef, actorRef, {
                  type: "xstate.observable.complete",
                });
              },
            });
          }
        },
        getPersistedSnapshot: ({ _subscription: _subscription, ...persistedSnapshot }) =>
          persistedSnapshot,
        restoreSnapshot: (snapshot) => ({
          ...snapshot,
          _subscription: undefined,
        }),
      };
    };
    actors.fromPromise = function (config) {
      return {
        config: config,
        transition: (snapshot, output, actorScope) => {
          if (snapshot.status !== "active") return snapshot;
          switch (output.type) {
            case "xstate.promise.resolve":
              output = output.data;
              return {
                ...snapshot,
                status: "done",
                output: output,
                input: undefined,
              };
            case "xstate.promise.reject":
              return {
                ...snapshot,
                status: "error",
                error: output.data,
                input: undefined,
              };
            case xstateStop:
              weakMap2.get(actorScope.self)?.abort();
              weakMap2.delete(actorScope.self);
              return {
                ...snapshot,
                status: "stopped",
                input: undefined,
              };
            default:
              return snapshot;
          }
        },
        start: (snapshot, { self: actorRef, system: system, emit: emit }) => {
          if (snapshot.status === "active") {
            var abortController = new AbortController();
            weakMap2.set(actorRef, abortController);
            Promise.resolve(
              config({
                input: snapshot.input,
                system: system,
                self: actorRef,
                signal: abortController.signal,
                emit: emit,
              })
            ).then(
              (data) => {
                if (actorRef.getSnapshot().status === "active") {
                  weakMap2.delete(actorRef);
                  system._relay(actorRef, actorRef, {
                    type: "xstate.promise.resolve",
                    data: data,
                  });
                }
              },
              (data) => {
                if (actorRef.getSnapshot().status === "active") {
                  weakMap2.delete(actorRef);
                  system._relay(actorRef, actorRef, {
                    type: "xstate.promise.reject",
                    data: data,
                  });
                }
              }
            );
          }
        },
        getInitialSnapshot: (actorScope, input) => ({
          status: "active",
          output: undefined,
          error: undefined,
          input: input,
        }),
        getPersistedSnapshot: (snapshot) => snapshot,
        restoreSnapshot: (snapshot) => snapshot,
      };
    };
    actors.fromTransition = fromTransition;
    return actors;
  }).call(undefined, xstateModule.XSTATE_STOP, createActor);
  assign2 = function (ProcessingStatus, resolveReferencedActor, createActor, cloneMachineSnapshot) {
    function createSpawner(
      actorScope,
      { machine: machine, context: context },
      event,
      spawnedChildren
    ) {
      var spawn = (src, options) => {
        if (typeof src === "string") {
          let actorLogic = resolveReferencedActor(machine, src);
          if (!actorLogic)
            throw Error(`Actor logic '${src}' not implemented in machine '${machine.id}'`);
          src = createActor(actorLogic, {
            id: options?.id,
            parent: actorScope.self,
            syncSnapshot: options?.syncSnapshot,
            input:
              typeof options?.input === "function"
                ? options.input({
                    context: context,
                    event: event,
                    self: actorScope.self,
                  })
                : options?.input,
            src: src,
            systemId: options?.systemId,
          });
          return (spawnedChildren[src.id] = src);
        }
        return createActor(src, {
          id: options?.id,
          parent: actorScope.self,
          syncSnapshot: options?.syncSnapshot,
          input: options?.input,
          src: src,
          systemId: options?.systemId,
        });
      };
      return (src, options) => {
        var actorRef = spawn(src, options);
        spawnedChildren[actorRef.id] = actorRef;
        actorScope.defer(() => {
          if (actorRef._processingStatus !== ProcessingStatus.Stopped) {
            actorRef.start();
          }
        });
        return actorRef;
      };
    }
    function resolve(actorScope, snapshot, actionArgs, context, { assignment: assignment }) {
      if (!snapshot.context)
        throw Error(
          "Cannot assign to undefined `context`. Ensure that `context` is defined in the machine config."
        );
      var spawnedChildren = {};
      actorScope = {
        context: snapshot.context,
        event: actionArgs.event,
        spawn: createSpawner(actorScope, snapshot, actionArgs.event, spawnedChildren),
        self: actorScope.self,
        system: actorScope.system,
      };
      actionArgs = {};
      if (typeof assignment === "function") actionArgs = assignment(actorScope, context);
      else
        for (let key of Object.keys(assignment)) {
          let assignmentValue = assignment[key];
          actionArgs[key] =
            typeof assignmentValue === "function"
              ? assignmentValue(actorScope, context)
              : assignmentValue;
        }
      context = Object.assign({}, snapshot.context, actionArgs);
      return [
        cloneMachineSnapshot(snapshot, {
          context: context,
          children: Object.keys(spawnedChildren).length
            ? {
                ...snapshot.children,
                ...spawnedChildren,
              }
            : snapshot.children,
        }),
        undefined,
        undefined,
      ];
    }
    return {
      assign: function (assignment) {
        function assignAction() {}
        assignAction.type = "xstate.assign";
        assignAction.assignment = assignment;
        assignAction.resolve = resolve;
        return assignAction;
      },
    };
  }.call(
    undefined,
    ProcessingStatus,
    resolveReferencedActor,
    createActor,
    cloneMachineSnapshot
  ).assign;
  StateMachine = function (
    stateDelimiter,
    mapValues,
    toArray,
    formatTransitions,
    toTransitionConfigArray,
    formatTransition,
    nullEvent,
    evaluateGuard,
    createInvokeId,
    getDelayedTransitions,
    formatInitialTransition,
    getCandidates,
    formatRouteTransitions,
    resolveStateValue,
    getAllStateNodes,
    getStateNodes,
    createMachineSnapshot,
    isInFinalState,
    of,
    transitionNode,
    resolveActionsAndContext,
    createInitEvent,
    initialMicrostep,
    toStatePath,
    isStateId,
    getStateNodeByPath,
    getPersistedSnapshot,
    resolveReferencedActor,
    createActor,
    actorType,
    assign
  ) {
    function memo(obj, key, fn) {
      var cache = weakMap.get(obj);
      if (cache) {
        if (!(key in cache)) {
          cache[key] = fn();
        }
      } else {
        cache = {
          [key]: fn(),
        };
        weakMap.set(obj, cache);
      }
      return cache[key];
    }
    var stateMachineModule = {},
      weakMap = new WeakMap(),
      emptyStates = {},
      formatAction = (type) =>
        typeof type === "string"
          ? {
              type: type,
            }
          : typeof type === "function"
            ? "resolve" in type
              ? {
                  type: type.type,
                }
              : {
                  type: type.name,
                }
            : type;
    class StateNode {
      constructor(config, options) {
        this.config = config;
        this.output =
          this.meta =
          this.machine =
          this.parent =
          this.exit =
          this.entry =
          this.history =
          this.states =
          this.path =
          this.type =
          this.id =
          this.key =
            undefined;
        this.order = -1;
        this.description = undefined;
        this.tags = [];
        this.always = this.transitions = undefined;
        this.parent = options._parent;
        this.key = options._key;
        this.machine = options._machine;
        this.path = this.parent ? this.parent.path.concat(this.key) : [];
        this.id = this.config.id || [this.machine.id, ...this.path].join(stateDelimiter);
        this.type =
          this.config.type ||
          (this.config.states && Object.keys(this.config.states).length
            ? "compound"
            : this.config.history
              ? "history"
              : "atomic");
        this.description = this.config.description;
        this.order = this.machine.idMap.size;
        this.machine.idMap.set(this.id, this);
        this.states = this.config.states
          ? mapValues(
              this.config.states,
              (stateConfig, _key) =>
                new StateNode(stateConfig, {
                  _parent: this,
                  _key: _key,
                  _machine: this.machine,
                })
            )
          : emptyStates;
        if (this.type === "compound" && !this.config.initial)
          throw Error(
            `No initial state specified for compound state node "#${this.id}". Try adding { initial: "${Object.keys(this.states)[0]}" } to the state config.`
          );
        this.history = this.config.history === true ? "shallow" : this.config.history || false;
        this.entry = toArray(this.config.entry).slice();
        this.exit = toArray(this.config.exit).slice();
        this.meta = this.config.meta;
        this.output = this.type !== "final" && this.parent ? undefined : this.config.output;
        this.tags = toArray(config.tags).slice();
      }
      _initialize() {
        this.transitions = formatTransitions(this);
        if (this.config.always) {
          this.always = toTransitionConfigArray(this.config.always).map((item) =>
            formatTransition(this, nullEvent, item)
          );
        }
        Object.keys(this.states).forEach((item) => {
          this.states[item]._initialize();
        });
      }
      get definition() {
        return {
          id: this.id,
          key: this.key,
          version: this.machine.version,
          type: this.type,
          initial: this.initial
            ? {
                target: this.initial.target,
                source: this,
                actions: this.initial.actions.map(formatAction),
                eventType: null,
                reenter: false,
                toJSON: () => ({
                  target: this.initial.target.map((item) => `#${item.id}`),
                  source: `#${this.id}`,
                  actions: this.initial.actions.map(formatAction),
                  eventType: null,
                }),
              }
            : undefined,
          history: this.history,
          states: mapValues(this.states, (stateNode) => stateNode.definition),
          on: this.on,
          transitions: [...this.transitions.values()].flat().map((item) => ({
            ...item,
            actions: item.actions.map(formatAction),
          })),
          entry: this.entry.map(formatAction),
          exit: this.exit.map(formatAction),
          meta: this.meta,
          order: this.order || -1,
          output: this.output,
          invoke: this.invoke,
          description: this.description,
          tags: this.tags,
        };
      }
      toJSON() {
        return this.definition;
      }
      get invoke() {
        return memo(this, "invoke", () =>
          toArray(this.config.invoke).map((item, index) => {
            var { src: src2, systemId: systemId } = item,
              id = item.id ?? createInvokeId(this.id, index),
              src =
                typeof src2 === "string" ? src2 : `xstate.invoke.${createInvokeId(this.id, index)}`;
            return {
              ...item,
              src: src,
              id: id,
              systemId: systemId,
              toJSON() {
                var { onDone: onDone, onError: onError, ...rest } = item;
                return {
                  ...rest,
                  type: "xstate.invoke",
                  src: src,
                  id: id,
                };
              },
            };
          })
        );
      }
      get on() {
        return memo(this, "on", () =>
          [...this.transitions]
            .flatMap(([eventType, transitions]) => transitions.map((item) => [eventType, item]))
            .reduce((acc, [eventType, transition]) => {
              acc[eventType] = acc[eventType] || [];
              acc[eventType].push(transition);
              return acc;
            }, {})
        );
      }
      get after() {
        return memo(this, "delayedTransitions", () => getDelayedTransitions(this));
      }
      get initial() {
        return memo(this, "initial", () => formatInitialTransition(this, this.config.initial));
      }
      next(snapshot, event) {
        var type = event.type,
          actions = [],
          guard = memo(this, `candidates-${type}`, () => getCandidates(this, type));
        for (let candidate of guard) {
          ({ guard: guard } = candidate);
          let context = snapshot.context,
            guardPassed = false;
          try {
            guardPassed = !guard || evaluateGuard(guard, context, event, snapshot);
          } catch (error) {
            snapshot =
              typeof guard === "string"
                ? guard
                : typeof guard === "object"
                  ? guard.type
                  : undefined;
            throw Error(
              `Unable to evaluate guard ${snapshot ? `'${snapshot}' ` : ""}in transition for event '${type}' in state node '${this.id}':\n${error.message}`
            );
          }
          if (guardPassed) {
            actions.push(...candidate.actions);
            var selectedTransition = candidate;
            break;
          }
        }
        return selectedTransition ? [selectedTransition] : undefined;
      }
      get events() {
        return memo(this, "events", () => {
          var { states: states } = this,
            set = new Set(this.ownEvents);
          if (states)
            for (let stateKey of Object.keys(states)) {
              let stateNode = states[stateKey];
              if (stateNode.states) for (let eventType of stateNode.events) set.add(`${eventType}`);
            }
          return Array.from(set);
        });
      }
      get ownEvents() {
        var events = Object.keys(Object.fromEntries(this.transitions));
        events = new Set(
          events.filter((item) =>
            this.transitions
              .get(item)
              .some((item) => !(!item.target && !item.actions.length && !item.reenter))
          )
        );
        return Array.from(events);
      }
    }
    class StateMachine {
      constructor(config, options) {
        this.config = config;
        this.implementations = this.schemas = this.version = undefined;
        this.__xstatenode = true;
        this.idMap = new Map();
        this.events = this.states = this.id = this.root = undefined;
        this.id = config.id || "(machine)";
        this.implementations = {
          actors: options?.actors ?? {},
          actions: options?.actions ?? {},
          delays: options?.delays ?? {},
          guards: options?.guards ?? {},
        };
        this.version = this.config.version;
        this.schemas = this.config.schemas;
        this.transition = this.transition.bind(this);
        this.getInitialSnapshot = this.getInitialSnapshot.bind(this);
        this.getPersistedSnapshot = this.getPersistedSnapshot.bind(this);
        this.restoreSnapshot = this.restoreSnapshot.bind(this);
        this.start = this.start.bind(this);
        this.root = new StateNode(config, {
          _key: this.id,
          _machine: this,
        });
        this.root._initialize();
        formatRouteTransitions(this.root);
        this.states = this.root.states;
        this.events = this.root.events;
      }
      provide(implementations) {
        var {
          actions: actions,
          guards: guards,
          actors: actors,
          delays: delays,
        } = this.implementations;
        return new StateMachine(this.config, {
          actions: {
            ...actions,
            ...implementations.actions,
          },
          guards: {
            ...guards,
            ...implementations.guards,
          },
          actors: {
            ...actors,
            ...implementations.actors,
          },
          delays: {
            ...delays,
            ...implementations.delays,
          },
        });
      }
      resolveState(stateConfig) {
        var stateNodes = resolveStateValue(this.root, stateConfig.value);
        stateNodes = getAllStateNodes(getStateNodes(this.root, stateNodes));
        return createMachineSnapshot(
          {
            _nodes: [...stateNodes],
            context: stateConfig.context || {},
            children: {},
            status: isInFinalState(stateNodes, this.root) ? "done" : stateConfig.status || "active",
            output: stateConfig.output,
            error: stateConfig.error,
            historyValue: stateConfig.historyValue,
          },
          this
        );
      }
      transition(snapshot, event, actorScope) {
        return of(snapshot, event, actorScope, []).snapshot;
      }
      microstep(snapshot, event, actorScope) {
        return of(snapshot, event, actorScope, []).microsteps.map(
          ([microstepSnapshot]) => microstepSnapshot
        );
      }
      getTransitionData(snapshot, event) {
        return transitionNode(this.root, snapshot.value, snapshot, event) || [];
      }
      _getPreInitialState(actorScope, initEvent, internalQueue) {
        var { context: context } = this.config,
          preInitialState = createMachineSnapshot(
            {
              context: typeof context !== "function" && context ? context : {},
              _nodes: [this.root],
              children: {},
              status: "active",
            },
            this
          );
        return typeof context === "function"
          ? resolveActionsAndContext(
              preInitialState,
              initEvent,
              actorScope,
              [
                assign(({ spawn: spawn, event: event, self: actorRef }) =>
                  context({
                    spawn: spawn,
                    input: event.input,
                    self: actorRef,
                  })
                ),
              ],
              internalQueue,
              undefined
            )
          : preInitialState;
      }
      getInitialSnapshot(snapshot, input) {
        input = createInitEvent(input);
        var internalQueue = [],
          initialState = this._getPreInitialState(snapshot, input, internalQueue);
        [initialState] = initialMicrostep(this.root, initialState, snapshot, input, internalQueue);
        ({ snapshot: snapshot } = of(initialState, input, snapshot, internalQueue));
        return snapshot;
      }
      start(snapshot) {
        Object.values(snapshot.children).forEach((item) => {
          if (item.getSnapshot().status === "active") {
            item.start();
          }
        });
      }
      getStateNodeById(id) {
        var statePath = toStatePath(id);
        id = statePath.slice(1);
        statePath = isStateId(statePath[0]) ? statePath[0].slice(1) : statePath[0];
        var stateNode = this.idMap.get(statePath);
        if (!stateNode)
          throw Error(`Child state node '#${statePath}' does not exist on machine '${this.id}'`);
        return getStateNodeByPath(stateNode, id);
      }
      get definition() {
        return this.root.definition;
      }
      toJSON() {
        return this.definition;
      }
      getPersistedSnapshot(snapshot, options) {
        return getPersistedSnapshot(snapshot, options);
      }
      restoreSnapshot(persistedSnapshot, actorScope) {
        function restoreActorRefs(obj, childrenMap) {
          if (!set.has(obj)) {
            set.add(obj);
            for (let key in obj) {
              let value = obj[key];
              if (value && typeof value === "object") {
                if ("xstate$$type" in value && value.xstate$$type === actorType) {
                  obj[key] = childrenMap[value.id];
                } else {
                  restoreActorRefs(value, childrenMap);
                }
              }
            }
          }
        }
        var children2 = {},
          children = persistedSnapshot.children;
        Object.keys(children).forEach((id) => {
          var child = children[id],
            snapshot = child.snapshot,
            src = child.src,
            actorLogic = typeof src === "string" ? resolveReferencedActor(this, src) : src;
          if (actorLogic) {
            child = createActor(actorLogic, {
              id: id,
              parent: actorScope.self,
              syncSnapshot: child.syncSnapshot,
              snapshot: snapshot,
              src: src,
              systemId: child.systemId,
            });
            children2[id] = child;
          }
        });
        var historyValue = (function (rootNode, rawHistoryValue) {
          if (!rawHistoryValue || typeof rawHistoryValue !== "object") return {};
          var result = {};
          for (let key in rawHistoryValue) {
            var historyNodes = rawHistoryValue[key];
            for (let node of historyNodes) {
              a: if (node instanceof StateNode) var resolvedNode = node;
              else {
                try {
                  resolvedNode = rootNode.machine.getStateNodeById(node.id);
                  break a;
                } catch {}
                resolvedNode = undefined;
              }
              historyNodes = resolvedNode;
              if (!historyNodes) continue;
              let historyKey;
              result[(historyKey = key)] ?? (result[historyKey] = []);
              result[key].push(historyNodes);
            }
          }
          return result;
        })(this.root, persistedSnapshot.historyValue);
        persistedSnapshot = createMachineSnapshot(
          {
            ...persistedSnapshot,
            children: children2,
            _nodes: Array.from(getAllStateNodes(getStateNodes(this.root, persistedSnapshot.value))),
            historyValue: historyValue,
          },
          this
        );
        var set = new Set();
        restoreActorRefs(persistedSnapshot.context, children2);
        return persistedSnapshot;
      }
    }
    stateMachineModule.StateMachine = StateMachine;
    stateMachineModule.StateNode = StateNode;
    return stateMachineModule;
  }.call(
    undefined,
    STATE_DELIMITER,
    mapValues,
    toArray,
    formatTransitions,
    toTransitionConfigArray,
    formatTransition,
    NULL_EVENT,
    evaluateGuard,
    createInvokeId,
    getDelayedTransitions,
    formatInitialTransition,
    getCandidates,
    formatRouteTransitions,
    resolveStateValue,
    getAllStateNodes,
    getStateNodes,
    createMachineSnapshot,
    isInFinalState,
    macrostep,
    transitionNode,
    resolveActionsAndContext,
    createInitEvent,
    initialMicrostep,
    toStatePath,
    isStateId,
    getStateNodeByPath,
    getPersistedSnapshot,
    resolveReferencedActor,
    createActor,
    $$ACTOR_TYPE,
    assign2
  ).StateMachine;
  xstateActions = function (
    xstateError,
    createErrorActorEvent,
    evaluateGuard,
    cancel,
    raise,
    spawnChild,
    stopChild,
    assign
  ) {
    function resolve(event2, snapshot, actionArgs, params, { event: event }) {
      event2 = typeof event === "function" ? event(actionArgs, params) : event;
      return [
        snapshot,
        {
          event: event2,
        },
        undefined,
      ];
    }
    function execute(actorScope, { event: event }) {
      actorScope.defer(() => actorScope.emit(event));
    }
    function emit(event) {
      function emitAction() {}
      emitAction.type = "xstate.emit";
      emitAction.event = event;
      emitAction.resolve = resolve;
      emitAction.execute = execute;
      return emitAction;
    }
    function resolve2(
      to2,
      snapshot,
      actionArgs,
      params,
      { to: to, event: event, id: id, delay: delay },
      extra
    ) {
      var delays = snapshot.machine.implementations.delays;
      if (typeof event === "string")
        throw Error(
          `Only event objects may be used with sendTo; use sendTo({ type: "${event}" }) instead`
        );
      event = typeof event === "function" ? event(actionArgs, params) : event;
      if (typeof delay === "string") {
        delay = delays && delays[delay];
        delay = typeof delay === "function" ? delay(actionArgs, params) : delay;
      } else {
        delay = typeof delay === "function" ? delay(actionArgs, params) : delay;
      }
      actionArgs = typeof to === "function" ? to(actionArgs, params) : to;
      if (typeof actionArgs === "string") {
        to2 =
          actionArgs === SpecialTargets.Parent
            ? to2.self._parent
            : actionArgs === SpecialTargets.Internal
              ? to2.self
              : actionArgs.startsWith("#_")
                ? snapshot.children[actionArgs.slice(2)]
                : extra.deferredActorIds?.includes(actionArgs)
                  ? actionArgs
                  : snapshot.children[actionArgs];
        if (!to2)
          throw Error(
            `Unable to send event to actor '${actionArgs}' from machine '${snapshot.machine.id}'.`
          );
      } else to2 = actionArgs || to2.self;
      return [
        snapshot,
        {
          to: to2,
          targetId: typeof actionArgs === "string" ? actionArgs : undefined,
          event: event,
          id: id,
          delay: delay,
        },
        undefined,
      ];
    }
    function retryResolve(actorScope, snapshot, params) {
      if (typeof params.to === "string") {
        params.to = snapshot.children[params.to];
      }
    }
    function execute2(actorScope, params) {
      actorScope.defer(() => {
        var { to: to, event: event, delay: delay, id: id } = params;
        if (typeof delay === "number") {
          actorScope.system.scheduler.schedule(actorScope.self, to, event, delay, id);
        } else {
          actorScope.system._relay(
            actorScope.self,
            to,
            event.type === xstateError
              ? createErrorActorEvent(actorScope.self.id, event.data)
              : event
          );
        }
      });
    }
    function sendTo(to, event, options) {
      function sendToAction() {}
      sendToAction.type = "xstate.sendTo";
      sendToAction.to = to;
      sendToAction.event = event;
      sendToAction.id = options?.id;
      sendToAction.delay = options?.delay;
      sendToAction.resolve = resolve2;
      sendToAction.retryResolve = retryResolve;
      sendToAction.execute = execute2;
      return sendToAction;
    }
    function sendParent(event, options) {
      return sendTo(SpecialTargets.Parent, event, options);
    }
    function resolve3(actorScope, snapshot, actionArgs, params, { collect: collect }) {
      var actionsQueue = [],
        enqueue = function (action) {
          actionsQueue.push(action);
        };
      enqueue.assign = (...args) => {
        actionsQueue.push(assign(...args));
      };
      enqueue.cancel = (...args) => {
        actionsQueue.push(cancel(...args));
      };
      enqueue.raise = (...args) => {
        actionsQueue.push(raise(...args));
      };
      enqueue.sendTo = (...args) => {
        actionsQueue.push(sendTo(...args));
      };
      enqueue.sendParent = (...args) => {
        actionsQueue.push(sendParent(...args));
      };
      enqueue.spawnChild = (...args) => {
        actionsQueue.push(spawnChild(...args));
      };
      enqueue.stopChild = (...args) => {
        actionsQueue.push(stopChild(...args));
      };
      enqueue.emit = (...args) => {
        actionsQueue.push(emit(...args));
      };
      collect(
        {
          context: actionArgs.context,
          event: actionArgs.event,
          enqueue: enqueue,
          check: (guard) => evaluateGuard(guard, snapshot.context, actionArgs.event, snapshot),
          self: actorScope.self,
          system: actorScope.system,
        },
        params
      );
      return [snapshot, undefined, actionsQueue];
    }
    function resolve4(actorScope, snapshot, actionArgs, params, { value: value, label: label }) {
      return [
        snapshot,
        {
          value: typeof value === "function" ? value(actionArgs, params) : value,
          label: label,
        },
        undefined,
      ];
    }
    function of({ logger: logger }, { value: value, label: label }) {
      if (label) {
        logger(label, value);
      } else {
        logger(value);
      }
    }
    var actions = {},
      SpecialTargets = (function (specialTargets) {
        specialTargets.Parent = "#_parent";
        specialTargets.Internal = "#_internal";
        return specialTargets;
      })({});
    actions.SpecialTargets = SpecialTargets;
    actions.emit = emit;
    actions.sendParent = sendParent;
    actions.enqueueActions = function (collect) {
      function enqueueActionsAction() {}
      enqueueActionsAction.type = "xstate.enqueueActions";
      enqueueActionsAction.collect = collect;
      enqueueActionsAction.resolve = resolve3;
      return enqueueActionsAction;
    };
    actions.forwardTo = function (target, options) {
      return sendTo(target, ({ event: event }) => event, options);
    };
    actions.log = function (
      value = ({ context: context, event: event }) => ({
        context: context,
        event: event,
      }),
      label
    ) {
      function logAction() {}
      logAction.type = "xstate.log";
      logAction.value = value;
      logAction.label = label;
      logAction.resolve = resolve4;
      logAction.execute = of;
      return logAction;
    };
    actions.sendTo = sendTo;
    return actions;
  }.call(
    undefined,
    XSTATE_ERROR,
    createErrorActorEvent,
    evaluateGuard,
    cancel,
    raise,
    spawnChild,
    stopChild,
    assign2
  );
  sendTo = xstateActions.sendTo;
  setup = function (
    matchesEventDescriptor,
    toArray,
    createActor,
    raise,
    cancel,
    stopChild,
    spawnChild,
    macrostep,
    createInitEvent,
    initialMicrostep,
    isAtomicStateNode,
    getProperAncestors,
    StateMachine,
    assign,
    sendTo,
    log,
    enqueueActions,
    emit
  ) {
    function of(config, implementations) {
      return new StateMachine(config, implementations);
    }
    function createActorScope(actorLogic) {
      actorLogic = createActor(actorLogic);
      return {
        self: actorLogic,
        defer: () => {},
        id: "",
        logger: () => {},
        sessionId: "",
        stopChild: () => {},
        system: actorLogic.system,
        emit: () => {},
        actionExecutor: () => {},
      };
    }
    function setup({
      schemas: schemas,
      actors: actors,
      actions: actions,
      guards: guards,
      delays: delays,
    }) {
      return {
        assign: assign,
        sendTo: sendTo,
        raise: raise,
        log: log,
        cancel: cancel,
        stopChild: stopChild,
        enqueueActions: enqueueActions,
        emit: emit,
        spawnChild: spawnChild,
        createStateConfig: (config) => config,
        createAction: (action) => action,
        createMachine: (config) =>
          of(
            {
              ...config,
              schemas: schemas,
            },
            {
              actors: actors,
              actions: actions,
              guards: guards,
              delays: delays,
            }
          ),
        extend: (implementations) =>
          setup({
            schemas: schemas,
            actors: actors,
            actions: {
              ...actions,
              ...implementations.actions,
            },
            guards: {
              ...guards,
              ...implementations.guards,
            },
            delays: {
              ...delays,
              ...implementations.delays,
            },
          }),
      };
    }
    var xstate = {};
    class SimulatedClock {
      constructor() {
        this.timeouts = new Map();
        this._id = this._now = 0;
        this._flushingInvalidated = this._flushing = false;
      }
      now() {
        return this._now;
      }
      getId() {
        return this._id++;
      }
      setTimeout(fn, timeout) {
        this._flushingInvalidated = this._flushing;
        var id = this.getId();
        this.timeouts.set(id, {
          start: this.now(),
          timeout: timeout,
          fn: fn,
        });
        return id;
      }
      clearTimeout(id) {
        this._flushingInvalidated = this._flushing;
        this.timeouts.delete(id);
      }
      set(_now) {
        if (this._now > _now) throw Error("Unable to travel back in time");
        this._now = _now;
        this.flushTimeouts();
      }
      flushTimeouts() {
        if (this._flushing) this._flushingInvalidated = true;
        else {
          this._flushing = true;
          var sortedTimeouts = [...this.timeouts].sort(([, timeoutA], [, timeoutB]) => {
            timeoutA = timeoutA.start + timeoutA.timeout;
            return timeoutB.start + timeoutB.timeout > timeoutA ? -1 : 1;
          });
          for (let [id, entry] of sortedTimeouts) {
            if (this._flushingInvalidated) {
              this._flushing = this._flushingInvalidated = false;
              this.flushTimeouts();
              return;
            }
            if (this.now() - entry.start >= entry.timeout) {
              this.timeouts.delete(id);
              entry.fn.call(null);
            }
          }
          this._flushing = false;
        }
      }
      increment(_now) {
        this._now += _now;
        this.flushTimeouts();
      }
    }
    var defaultWaitForOptions = {
      timeout: Infinity,
    };
    xstate.SimulatedClock = SimulatedClock;
    xstate.assertEvent = function (event, type) {
      type = toArray(type);
      if (!type.some((item) => matchesEventDescriptor(event.type, item))) {
        type =
          type.length === 1
            ? `type matching "${type[0]}"`
            : `one of types matching "${type.join('", "')}"`;
        throw Error(`Expected event ${JSON.stringify(event)} to have ${type}`);
      }
    };
    xstate.createMachine = of;
    xstate.getInitialMicrosteps = function (machine, ...[input]) {
      var microsteps = createActorScope(machine);
      input = createInitEvent(input);
      var internalQueue = [],
        preInitialState = machine._getPreInitialState(microsteps, input, internalQueue);
      machine = initialMicrostep(machine.root, preInitialState, microsteps, input, internalQueue);
      ({ microsteps: microsteps } = macrostep(machine[0], input, microsteps, internalQueue));
      return [machine, ...microsteps];
    };
    xstate.getInitialSnapshot = function (actorLogic, ...[input]) {
      var actorScope = createActorScope(actorLogic);
      return actorLogic.getInitialSnapshot(actorScope, input);
    };
    xstate.getMicrosteps = function (actorLogic, microsteps, event) {
      actorLogic = createActorScope(actorLogic);
      ({ microsteps: microsteps } = macrostep(microsteps, event, actorLogic, []));
      return microsteps;
    };
    xstate.getNextSnapshot = function (actorLogic, _snapshot, event) {
      var actorScope = createActorScope(actorLogic);
      actorScope.self._snapshot = _snapshot;
      return actorLogic.transition(_snapshot, event, actorScope);
    };
    xstate.getNextTransitions = function (snapshot) {
      var transitions = [];
      snapshot = snapshot._nodes.filter(isAtomicStateNode);
      var set = new Set();
      for (let stateNode of snapshot)
        for (let ancestorNode of [stateNode].concat(getProperAncestors(stateNode, undefined)))
          if (!set.has(ancestorNode.id)) {
            set.add(ancestorNode.id);
            for (let [, eventTransitions] of ancestorNode.transitions)
              transitions.push(...eventTransitions);
            if (ancestorNode.always) {
              transitions.push(...ancestorNode.always);
            }
          }
      return transitions;
    };
    xstate.initialTransition = function (actorLogic, ...[input]) {
      var actions = [],
        actorScope = createActorScope(actorLogic);
      actorScope.actionExecutor = (action) => {
        actions.push(action);
      };
      return [actorLogic.getInitialSnapshot(actorScope, input), actions];
    };
    xstate.setup = setup;
    xstate.toPromise = function (actorRef) {
      return new Promise((resolve, error) => {
        actorRef.subscribe({
          complete: () => {
            resolve(actorRef.getSnapshot().output);
          },
          error: error,
        });
      });
    };
    xstate.transition = function (actorLogic, snapshot, event) {
      var actions = [],
        actorScope = createActorScope(actorLogic);
      actorScope.actionExecutor = (action) => {
        actions.push(action);
      };
      return [actorLogic.transition(snapshot, event, actorScope), actions];
    };
    xstate.waitFor = function (actorRef, predicate, options) {
      var resolvedOptions = {
        ...defaultWaitForOptions,
        ...options,
      };
      return new Promise((resolve, reject) => {
        function next(snapshot) {
          if (predicate(snapshot)) {
            cleanup();
            resolve(snapshot);
          }
        }
        var { signal: signal } = resolvedOptions;
        if (signal?.aborted) reject(signal.reason);
        else {
          var done = false,
            timeoutId =
              resolvedOptions.timeout === Infinity
                ? undefined
                : setTimeout(() => {
                    cleanup();
                    reject(Error(`Timeout of ${resolvedOptions.timeout} ms exceeded`));
                  }, resolvedOptions.timeout),
            cleanup = () => {
              clearTimeout(timeoutId);
              done = true;
              subscription?.unsubscribe();
              if (onAbort) {
                signal.removeEventListener("abort", onAbort);
              }
            };
          next(actorRef.getSnapshot());
          if (!done) {
            if (signal) {
              var onAbort = () => {
                cleanup();
                reject(signal.reason);
              };
              signal.addEventListener("abort", onAbort);
            }
            var subscription = actorRef.subscribe({
              next: next,
              error: (error) => {
                cleanup();
                reject(error);
              },
              complete: () => {
                cleanup();
                reject(Error("Actor terminated without satisfying predicate"));
              },
            });
            if (done) {
              subscription.unsubscribe();
            }
          }
        }
      });
    };
    return xstate;
  }.call(
    undefined,
    matchesEventDescriptor,
    toArray,
    createActor,
    raise,
    cancel,
    stopChild,
    spawnChild,
    macrostep,
    createInitEvent,
    initialMicrostep,
    isAtomicStateNode,
    getProperAncestors,
    StateMachine,
    assign2,
    sendTo,
    xstateActions.log,
    xstateActions.enqueueActions,
    xstateActions.emit
  ).setup;
  sharedAuthErrorActions = {
    setIneligible: assign2({
      ineligibleMessage: ({ event: event }) =>
        event && event.type === "SET_INELIGIBLE" ? (event.message ?? "") : "",
      verificationUrl: ({ event: event }) =>
        event && event.type === "SET_INELIGIBLE" ? (event.verificationUrl ?? "") : "",
      appealUrl: ({ event: event }) =>
        event && event.type === "SET_INELIGIBLE" ? (event.appealUrl ?? "") : "",
      appealLinkText: ({ event: event }) =>
        event && event.type === "SET_INELIGIBLE" ? (event.appealLinkText ?? "") : "",
    }),
    setError: assign2({
      errorMessage: ({ event: event }) =>
        event && event.type === "SET_ERROR" ? (event.message ?? "") : "",
    }),
  };
  sharedAuthErrorStates = {
    routing: {
      always: [
        {
          target: "loginError",
          guard: ({ context: context }) =>
            context.errorMessage !== "" || context.ineligibleMessage !== "",
        },
        {
          target: "validatingLogin",
        },
      ],
    },
    loginError: {
      on: {
        RETRY: {
          target: "failure",
        },
        SIGN_OUT: {
          target: "failure",
        },
      },
    },
    failure: {
      type: "final",
      output: () => ({
        status: "failure",
      }),
    },
  };
  enterpriseAuthPickerActions = {
    setProjectPickerState: assign2({
      project: ({ context: context, event: event }) =>
        event && event.type === "SHOW_PROJECT_PICKER"
          ? (event.initialProject ?? context.project)
          : context.project,
      showProjectError: ({ event: event }) =>
        event && event.type === "SHOW_PROJECT_PICKER" ? (event.showProjectError ?? false) : false,
      forceLicensePicker: false,
    }),
    submitProject: assign2({
      project: ({ event: event }) =>
        event && event.type === "SUBMIT_PROJECT" ? (event.project ?? "") : "",
      location: ({ event: event }) =>
        event && event.type === "SUBMIT_PROJECT" ? (event.location ?? "") : "",
      showProjectError: false,
    }),
    setProjectError: assign2({
      showProjectError: true,
    }),
    setLicensePickerState: assign2({
      licenses: ({ context: context, event: event }) =>
        event && event.type === "SHOW_LICENSE_PICKER"
          ? (event.licenses ?? context.licenses ?? [])
          : [],
      forceProjectPicker: false,
    }),
    submitLicense: assign2({
      project: ({ event: event }) =>
        event && event.type === "SUBMIT_LICENSE" ? event.project : "",
      location: ({ event: event }) =>
        event && event.type === "SUBMIT_LICENSE" ? event.location : "",
      forceLicensePicker: false,
    }),
  };
  enterprise = setup({
    types: {
      input: {},
      context: {},
      events: {},
      output: {},
    },
    actions: {
      ...sharedAuthErrorActions,
      ...enterpriseAuthPickerActions,
    },
    guards: {
      hasProject: ({ event: event }) =>
        event && event.type === "SUBMIT_PROJECT" ? (event.project ?? "").trim().length > 0 : false,
      hasContextLicenses: ({ context: context }) => (context.licenses ?? []).length > 0,
      hasContextProject: ({ context: context }) => (context.project ?? "").trim().length > 0,
    },
  }).createMachine({
    id: "enterpriseAuthenticating",
    initial: "routing",
    context: ({ input: input }) => ({
      ...context2,
      project: input.project ?? "",
      location: input.location ?? "",
      isGcpTos: true,
      errorMessage: input.errorMessage ?? "",
      ineligibleMessage: input.ineligibleMessage ?? "",
      verificationUrl: input.verificationUrl ?? "",
      appealUrl: input.appealUrl ?? "",
      appealLinkText: input.appealLinkText ?? "",
      showProjectError: input.showProjectError ?? false,
      forceProjectPicker: input.forceProjectPicker ?? false,
      forceLicensePicker: input.forceLicensePicker ?? false,
      licenses: input.licenses,
    }),
    output: output,
    on: {
      SHOW_PROJECT_PICKER: {
        target: ".projectPicker",
        actions: "setProjectPickerState",
      },
      SHOW_LICENSE_PICKER: {
        target: ".licensePicker",
        actions: "setLicensePickerState",
      },
      SET_INELIGIBLE: {
        target: ".loginError",
        actions: "setIneligible",
      },
      SET_ERROR: {
        target: ".loginError",
        actions: "setError",
      },
      AUTH_SUCCESS: {
        target: ".success",
        actions: [
          assign2({
            tokenInfo: ({ event: event }) =>
              event && event.type === "AUTH_SUCCESS" ? event.tokenInfo : null,
            grantedScopes: ({ event: event }) =>
              event && event.type === "AUTH_SUCCESS" ? (event.scopes ?? []) : [],
            project: ({ context: context, event: event }) =>
              event && event.type === "AUTH_SUCCESS" && event.project
                ? event.project
                : context.project,
            location: ({ context: context, event: event }) =>
              event && event.type === "AUTH_SUCCESS" && event.location
                ? event.location
                : context.location,
          }),
        ],
      },
    },
    states: {
      ...sharedAuthErrorStates,
      routing: {
        always: [
          {
            target: "loginError",
            guard: ({ context: context }) =>
              context.errorMessage !== "" || context.ineligibleMessage !== "",
          },
          {
            target: "projectPicker",
            guard: ({ context: context }) => context.forceProjectPicker ?? false,
          },
          {
            target: "licensePicker",
            guard: ({ context: context }) => context.forceLicensePicker ?? false,
          },
          {
            target: "validatingLogin",
          },
        ],
      },
      validatingLogin: {
        on: {
          AUTH_SUCCESS: {
            target: "success",
            actions: [
              assign2({
                tokenInfo: ({ event: event }) =>
                  event && event.type === "AUTH_SUCCESS" ? event.tokenInfo : null,
                grantedScopes: ({ event: event }) =>
                  event && event.type === "AUTH_SUCCESS" ? (event.scopes ?? []) : [],
                project: ({ context: context, event: event }) =>
                  event && event.type === "AUTH_SUCCESS" && event.project
                    ? event.project
                    : context.project,
                location: ({ context: context, event: event }) =>
                  event && event.type === "AUTH_SUCCESS" && event.location
                    ? event.location
                    : context.location,
              }),
            ],
          },
          NO_AUTH_TOKEN: {
            target: "failure",
          },
          PROJECT_INVALID: {
            target: "projectPicker",
            actions: "setProjectError",
          },
          RETRY: [
            {
              target: "projectPicker",
              guard: "hasContextProject",
            },
            {
              target: "failure",
            },
          ],
          NAVIGATE_PREVIOUS_AUTH_SCREEN: [
            {
              target: "projectPicker",
              guard: "hasContextProject",
            },
            {
              target: "failure",
            },
          ],
          SIGN_OUT: {
            target: "failure",
          },
        },
      },
      projectPicker: {
        on: {
          SUBMIT_PROJECT: {
            target: "validatingLogin",
            guard: "hasProject",
            actions: "submitProject",
          },
          RETRY: {
            target: "failure",
          },
          NAVIGATE_PREVIOUS_AUTH_SCREEN: {
            target: "failure",
          },
        },
      },
      licensePicker: {
        on: {
          SUBMIT_LICENSE: {
            target: "validatingLogin",
            actions: "submitLicense",
          },
          RETRY: {
            target: "failure",
          },
          NAVIGATE_PREVIOUS_AUTH_SCREEN: [
            {
              target: "projectPicker",
              guard: "hasContextProject",
            },
            {
              target: "failure",
            },
          ],
        },
      },
      success: {
        type: "final",
        output: ({ context: context }) => ({
          status: "success",
          tokenInfo: context.tokenInfo,
          scopes: context.grantedScopes,
          project: context.project,
          location: context.location,
        }),
      },
    },
  });
  personal = setup({
    types: {
      input: {},
      context: {},
      events: {},
      output: {},
    },
    actions: {
      ...sharedAuthErrorActions,
    },
  }).createMachine({
    id: "personalAuthenticating",
    initial: "routing",
    context: ({ input: input }) => ({
      ...context2,
      errorMessage: input?.errorMessage ?? "",
      ineligibleMessage: input?.ineligibleMessage ?? "",
      verificationUrl: input?.verificationUrl ?? "",
      appealUrl: input?.appealUrl ?? "",
      appealLinkText: input?.appealLinkText ?? "",
    }),
    output: output,
    on: {
      SET_INELIGIBLE: {
        target: ".loginError",
        actions: "setIneligible",
      },
      SET_ERROR: {
        target: ".loginError",
        actions: "setError",
      },
    },
    states: {
      ...sharedAuthErrorStates,
      validatingLogin: {
        on: {
          AUTH_SUCCESS: {
            target: "success",
            actions: [
              assign2({
                tokenInfo: ({ event: event }) =>
                  event && event.type === "AUTH_SUCCESS" ? event.tokenInfo : null,
                grantedScopes: ({ event: event }) =>
                  event && event.type === "AUTH_SUCCESS" ? (event.scopes ?? []) : [],
              }),
            ],
          },
          NO_AUTH_TOKEN: {
            target: "failure",
          },
          RETRY: {
            target: "failure",
          },
          SIGN_OUT: {
            target: "failure",
          },
        },
      },
      success: {
        type: "final",
        output: ({ context: context }) => ({
          status: "success",
          tokenInfo: context.tokenInfo,
          scopes: context.grantedScopes,
        }),
      },
    },
  });
  AUTH_SUCCESS = {
    target: "signedIn",
    actions: assign2(({ context: context, event: event }) =>
      event.type !== "AUTH_SUCCESS"
        ? {}
        : {
            tokenInfo: event.tokenInfo ?? null,
            isGcpTos: event.isGcpTos ?? context.isGcpTos,
            project: event.project ?? context.project,
            location: event.location ?? context.location,
            grantedScopes: event.scopes ?? context.grantedScopes,
            authMode: event.authMode ?? context.authMode,
            selectedLicense: event.selectedLicense,
            authSuccessCount: (context.authSuccessCount ?? 0) + 1,
            showProjectError: false,
            errorMessage: "",
            ineligibleMessage: "",
            verificationUrl: "",
            appealUrl: "",
            appealLinkText: "",
            forceProjectPicker: false,
            forceLicensePicker: false,
          }
    ),
  };
  machine = setup({
    types: {
      context: {},
      events: {},
    },
    actors: {
      enterprise: enterprise,
      personal: personal,
    },
    actions: {
      clearContext: assign2({
        project: "",
        location: "",
        showProjectError: false,
        errorMessage: "",
        ineligibleMessage: "",
        verificationUrl: "",
        appealUrl: "",
        appealLinkText: "",
        tokenInfo: null,
        grantedScopes: [],
        isGcpTos: false,
        forceProjectPicker: false,
        forceLicensePicker: false,
        licenses: undefined,
        selectedLicense: undefined,
      }),
      forwardToActor: sendTo("authenticatingActor", ({ event: event }) => event),
    },
    guards: {
      hasToken: ({ event: event }) => (event.type === "INITIALIZE" ? event.hasToken : false),
      isGcpTos: ({ context: context }) => context.isGcpTos,
    },
  }).createMachine({
    id: "auth",
    initial: "uninitialized",
    context: context2,
    states: {
      uninitialized: {
        on: {
          INITIALIZE: [
            {
              target: "authenticating",
              guard: "hasToken",
              actions: assign2({
                isGcpTos: ({ event: event }) =>
                  event.type === "INITIALIZE" ? (event.isGcpTos ?? false) : false,
                project: ({ event: event }) =>
                  event.type === "INITIALIZE" ? (event.project ?? "") : "",
                location: ({ event: event }) =>
                  event.type === "INITIALIZE" ? (event.location ?? "") : "",
              }),
            },
            {
              target: "signedOut",
            },
          ],
          SIGN_OUT: {
            target: "signedOut",
          },
          AUTH_SUCCESS: AUTH_SUCCESS,
          SET_ERROR: {
            target: "signedOut",
            actions: assign2({
              errorMessage: ({ event: event }) => (event.type === "SET_ERROR" ? event.message : ""),
            }),
          },
        },
      },
      signedOut: {
        entry: "clearContext",
        on: {
          SIGN_IN: {
            target: "authenticating",
            actions: assign2({
              isGcpTos: false,
              project: "",
              location: "",
              errorMessage: "",
              ineligibleMessage: "",
              verificationUrl: "",
              appealUrl: "",
              appealLinkText: "",
            }),
          },
          GCP_SIGN_IN: {
            target: "authenticating",
            actions: assign2({
              isGcpTos: true,
              project: "",
              location: "",
              errorMessage: "",
              ineligibleMessage: "",
              verificationUrl: "",
              appealUrl: "",
              appealLinkText: "",
            }),
          },
          SIGN_OUT: {
            target: "signedOut",
          },
          AUTH_SUCCESS: AUTH_SUCCESS,
        },
      },
      authenticating: {
        initial: "routing",
        states: {
          routing: {
            always: [
              {
                target: "enterprise",
                guard: "isGcpTos",
              },
              {
                target: "personal",
              },
            ],
          },
          enterprise: {
            invoke: {
              id: "authenticatingActor",
              src: "enterprise",
              input: ({ context: context }) => ({
                project: context.project,
                location: context.location,
                errorMessage: context.errorMessage,
                ineligibleMessage: context.ineligibleMessage,
                verificationUrl: context.verificationUrl,
                appealUrl: context.appealUrl,
                appealLinkText: context.appealLinkText,
                showProjectError: context.showProjectError,
                forceProjectPicker: context.forceProjectPicker,
                forceLicensePicker: context.forceLicensePicker,
                licenses: context.licenses,
              }),
              onDone: [
                {
                  target: "#auth.signedIn",
                  guard: ({ event: event }) => event.output && event.output.status === "success",
                  actions: assign2({
                    tokenInfo: ({ event: event }) =>
                      event.output.status === "success" ? event.output.tokenInfo : null,
                    grantedScopes: ({ event: event }) =>
                      event.output.status === "success" ? (event.output.scopes ?? []) : [],
                    project: ({ event: event }) =>
                      event.output.status === "success" ? (event.output.project ?? "") : "",
                    location: ({ event: event }) =>
                      event.output.status === "success" ? (event.output.location ?? "") : "",
                  }),
                },
                {
                  target: "#auth.signedOut",
                },
              ],
            },
          },
          personal: {
            invoke: {
              id: "authenticatingActor",
              src: "personal",
              input: ({ context: context }) => ({
                errorMessage: context.errorMessage,
                ineligibleMessage: context.ineligibleMessage,
                verificationUrl: context.verificationUrl,
                appealUrl: context.appealUrl,
                appealLinkText: context.appealLinkText,
              }),
              onDone: [
                {
                  target: "#auth.signedIn",
                  guard: ({ event: event }) => event.output && event.output.status === "success",
                  actions: assign2({
                    tokenInfo: ({ event: event }) =>
                      event.output.status === "success" ? event.output.tokenInfo : null,
                    grantedScopes: ({ event: event }) =>
                      event.output.status === "success" ? (event.output.scopes ?? []) : [],
                    project: "",
                    location: "",
                  }),
                },
                {
                  target: "#auth.signedOut",
                },
              ],
            },
          },
        },
        on: {
          SIGN_OUT: {
            target: "#auth.signedOut",
          },
          AUTH_SUCCESS: AUTH_SUCCESS,
          NO_AUTH_TOKEN: {
            actions: "forwardToActor",
          },
          SUBMIT_PROJECT: {
            actions: "forwardToActor",
          },
          RETRY: {
            actions: "forwardToActor",
          },
          NAVIGATE_PREVIOUS_AUTH_SCREEN: {
            actions: "forwardToActor",
          },
          RE_SIGN_IN: {
            actions: "forwardToActor",
          },
          SHOW_PROJECT_PICKER: {
            actions: "forwardToActor",
          },
          PROJECT_INVALID: {
            actions: "forwardToActor",
          },
          SET_INELIGIBLE: {
            actions: "forwardToActor",
          },
          SET_ERROR: {
            actions: "forwardToActor",
          },
          SHOW_LICENSE_PICKER: {
            actions: "forwardToActor",
          },
          SUBMIT_LICENSE: {
            actions: "forwardToActor",
          },
        },
      },
      signedIn: {
        on: {
          AUTH_SUCCESS: {
            actions: assign2(({ context: context, event: event }) =>
              event.type !== "AUTH_SUCCESS"
                ? {}
                : {
                    tokenInfo: event.tokenInfo,
                    isGcpTos: event.isGcpTos ?? context.isGcpTos,
                    grantedScopes: event.scopes ?? [],
                    project: event.project ?? "",
                    location: event.location ?? "",
                    authMode: event.authMode ?? context.authMode,
                    selectedLicense: event.selectedLicense,
                    authSuccessCount: (context.authSuccessCount ?? 0) + 1,
                  }
            ),
          },
          SIGN_OUT: {
            target: "signedOut",
            actions: "clearContext",
          },
          RE_SIGN_IN: {
            target: "authenticating",
          },
          SHOW_PROJECT_PICKER: {
            target: "authenticating",
            actions: assign2({
              forceProjectPicker: true,
              forceLicensePicker: false,
            }),
          },
          SHOW_LICENSE_PICKER: {
            target: "authenticating",
            actions: assign2({
              forceLicensePicker: true,
              forceProjectPicker: false,
              project: "",
              location: "",
              selectedLicense: undefined,
              licenses: ({ context: context, event: event }) =>
                event.type === "SHOW_LICENSE_PICKER"
                  ? (event.licenses ?? context.licenses ?? [])
                  : (context.licenses ?? []),
            }),
          },
          SET_INELIGIBLE: {
            target: "authenticating",
            actions: assign2({
              ineligibleMessage: ({ event: event }) =>
                event.type === "SET_INELIGIBLE" ? event.message : "",
              verificationUrl: ({ event: event }) =>
                event.type === "SET_INELIGIBLE" ? (event.verificationUrl ?? "") : "",
              appealUrl: ({ event: event }) =>
                event.type === "SET_INELIGIBLE" ? (event.appealUrl ?? "") : "",
              appealLinkText: ({ event: event }) =>
                event.type === "SET_INELIGIBLE" ? (event.appealLinkText ?? "") : "",
            }),
          },
          SET_ERROR: {
            target: "authenticating",
            actions: assign2({
              errorMessage: ({ event: event }) => (event.type === "SET_ERROR" ? event.message : ""),
            }),
          },
        },
      },
    },
  });
  /*
  Software License Agreement (BSD License)
  Copyright (c) 2009-2015, Kevin Decker <kpdecker@gmail.com>
  All rights reserved.
  Redistribution and use of this software in source and binary forms, with or without modification,
  are permitted provided that the following conditions are met:
  * Redistributions of source code must retain the above
  copyright notice, this list of conditions and the
  following disclaimer.
  * Redistributions in binary form must reproduce the above
  copyright notice, this list of conditions and the
  following disclaimer in the documentation and/or other
  materials provided with the distribution.
  * Neither the name of Kevin Decker nor the names of its
  contributors may be used to endorse or promote products
  derived from this software without specific prior
  written permission.
  THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR
  IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND
  FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR
  CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
  DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
  DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER
  IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT
  OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE
  */
  (function () {
    (function (root, factory) {
      root = root || self;
      factory((root.Diff = {}));
    })(this, function (hc) {
      function Diff() {}
      function buildValues(differ, components, newTokens, oldTokens, useLongestToken) {
        for (
          var componentPos = 0, length = components.length, newPos = 0, oldPos = 0;
          componentPos < length;
          componentPos++
        ) {
          var component = components[componentPos];
          if (component.removed) {
            component.value = differ.join(oldTokens.slice(oldPos, oldPos + component.count));
            oldPos += component.count;
            if (componentPos && components[componentPos - 1].added) {
              component = components[componentPos - 1];
              components[componentPos - 1] = components[componentPos];
              components[componentPos] = component;
            }
          } else {
            if (!component.added && useLongestToken) {
              var tokens = newTokens.slice(newPos, newPos + component.count);
              tokens = tokens.map(function (item, index) {
                index = oldTokens[oldPos + index];
                return index.length > item.length ? index : item;
              });
              component.value = differ.join(tokens);
            } else component.value = differ.join(newTokens.slice(newPos, newPos + component.count));
            newPos += component.count;
            if (!component.added) {
              oldPos += component.count;
            }
          }
        }
        newTokens = components[length - 1];
        if (
          length > 1 &&
          typeof newTokens.value === "string" &&
          (newTokens.added || newTokens.removed) &&
          differ.equals("", newTokens.value)
        ) {
          components[length - 2].value += newTokens.value;
          components.pop();
        }
        return components;
      }
      function generateOptions(callback, defaults) {
        if (typeof callback === "function") defaults.callback = callback;
        else if (callback)
          for (var key in callback) {
            if (callback.hasOwnProperty(key)) defaults[key] = callback[key];
          }
        return defaults;
      }
      function diffLines(oldStr, newStr, options) {
        return diff.diff(oldStr, newStr, options);
      }
      function getTypeof(obj) {
        getTypeof =
          typeof Symbol === "function" && typeof Symbol.iterator === "symbol"
            ? function (value) {
                return typeof value;
              }
            : function (value) {
                return value &&
                  typeof Symbol === "function" &&
                  value.constructor === Symbol &&
                  value !== Symbol.prototype
                  ? "symbol"
                  : typeof value;
              };
        return getTypeof(obj);
      }
      function toConsumableArray(arr) {
        var converted = Array.isArray(arr) ? arrayLikeToArray(arr) : undefined;
        if (!converted) {
          converted =
            typeof Symbol !== "undefined" && Symbol.iterator in Object(arr)
              ? Array.from(arr)
              : undefined;
        }
        if (!converted)
          a: {
            if (arr) {
              if (typeof arr === "string") {
                converted = arrayLikeToArray(arr, undefined);
                break a;
              }
              converted = Object.prototype.toString.call(arr).slice(8, -1);
              if (converted === "Object" && arr.constructor) {
                converted = arr.constructor.name;
              }
              if (converted === "Map" || converted === "Set") {
                converted = Array.from(arr);
                break a;
              }
              if (
                converted === "Arguments" ||
                /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(converted)
              ) {
                converted = arrayLikeToArray(arr, undefined);
                break a;
              }
            }
            converted = undefined;
          }
        if (!(arr = converted))
          throw new TypeError(
            "Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."
          );
        return arr;
      }
      function arrayLikeToArray(arr, len) {
        if (len == null || len > arr.length) len = arr.length;
        for (var oa = 0, arrCopy = Array(len); oa < len; oa++) arrCopy[oa] = arr[oa];
        return arrCopy;
      }
      function canonicalize(obj, stack, replacementStack, replacer, key) {
        stack = stack || [];
        replacementStack = replacementStack || [];
        if (replacer) {
          obj = replacer(key, obj);
        }
        var Cb;
        for (Cb = 0; Cb < stack.length; Cb += 1) if (stack[Cb] === obj) return replacementStack[Cb];
        if ("[object Array]" === objectToString.call(obj)) {
          stack.push(obj);
          var canonicalObj = Array(obj.length);
          replacementStack.push(canonicalObj);
          for (Cb = 0; Cb < obj.length; Cb += 1)
            canonicalObj[Cb] = canonicalize(obj[Cb], stack, replacementStack, replacer, key);
          stack.pop();
          replacementStack.pop();
          return canonicalObj;
        }
        if (obj && obj.toJSON) {
          obj = obj.toJSON();
        }
        if (getTypeof(obj) === "object" && obj !== null) {
          stack.push(obj);
          canonicalObj = {};
          replacementStack.push(canonicalObj);
          key = [];
          for (var propKey in obj) {
            if (obj.hasOwnProperty(propKey)) key.push(propKey);
          }
          key.sort();
          for (Cb = 0; Cb < key.length; Cb += 1) {
            propKey = key[Cb];
            canonicalObj[propKey] = canonicalize(
              obj[propKey],
              stack,
              replacementStack,
              replacer,
              propKey
            );
          }
          stack.pop();
          replacementStack.pop();
        } else canonicalObj = obj;
        return canonicalObj;
      }
      function parsePatch(uniDiff) {
        function parseIndex() {
          var patch = {};
          for (list.push(patch); Hb < lines.length;) {
            var line = lines[Hb];
            if (/^(\-\-\-|\+\+\+|@@)\s/.test(line)) break;
            if ((line = /^(?:Index:|diff(?: -r \w+)+)\s+(.+?)\s*$/.exec(line)))
              patch.index = line[1];
            Hb++;
          }
          parseFileHeader(patch);
          parseFileHeader(patch);
          for (
            patch.hunks = [];
            Hb < lines.length && ((line = lines[Hb]), !/^(Index:|diff|\-\-\-|\+\+\+)\s/.test(line));
          )
            if (/^@@/.test(line)) {
              line = patch.hunks;
              var push = line.push;
              var hunkStartLine = Hb;
              var chunkHeader = lines[Hb++].split(/@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/);
              var hunk = {
                oldStart: +chunkHeader[1],
                oldLines: typeof chunkHeader[2] === "undefined" ? 1 : +chunkHeader[2],
                newStart: +chunkHeader[3],
                newLines: typeof chunkHeader[4] === "undefined" ? 1 : +chunkHeader[4],
                lines: [],
                linedelimiters: [],
              };
              if (hunk.oldLines === 0) {
                hunk.oldStart += 1;
              }
              if (hunk.newLines === 0) {
                hunk.newStart += 1;
              }
              for (
                var addCount = 0, removeCount = 0;
                Hb < lines.length &&
                !(
                  lines[Hb].indexOf("--- ") === 0 &&
                  Hb + 2 < lines.length &&
                  lines[Hb + 1].indexOf("+++ ") === 0 &&
                  lines[Hb + 2].indexOf("@@") === 0
                );
                Hb++
              ) {
                chunkHeader = lines[Hb].length == 0 && Hb != lines.length - 1 ? " " : lines[Hb][0];
                if (
                  chunkHeader === "+" ||
                  chunkHeader === "-" ||
                  chunkHeader === " " ||
                  chunkHeader === "\\"
                ) {
                  hunk.lines.push(lines[Hb]);
                  hunk.linedelimiters.push(delimiters[Hb] || "\n");
                  if (chunkHeader === "+") addCount++;
                  else if (chunkHeader === "-") removeCount++;
                  else if (chunkHeader === " ") {
                    addCount++;
                    removeCount++;
                  }
                } else break;
              }
              if (!(addCount || hunk.newLines !== 1)) {
                hunk.newLines = 0;
              }
              if (!(removeCount || hunk.oldLines !== 1)) {
                hunk.oldLines = 0;
              }
              if (options.strict) {
                if (addCount !== hunk.newLines)
                  throw Error(
                    "Added line count did not match for hunk at line " + (hunkStartLine + 1)
                  );
                if (removeCount !== hunk.oldLines)
                  throw Error(
                    "Removed line count did not match for hunk at line " + (hunkStartLine + 1)
                  );
              }
              hunkStartLine = hunk;
              push.call(line, hunkStartLine);
            } else {
              if (line && options.strict)
                throw Error("Unknown line " + (Hb + 1) + " " + JSON.stringify(line));
              Hb++;
            }
        }
        function parseFileHeader(patchEntry) {
          var fileHeader = /^(---|\+\+\+)\s+(.*)$/.exec(lines[Hb]);
          if (fileHeader) {
            var prefix = fileHeader[1] === "---" ? "old" : "new";
            fileHeader = fileHeader[2].split("\t", 2);
            var fileName = fileHeader[0].replace(/\\\\/g, "\\");
            if (/^".*"$/.test(fileName)) {
              fileName = fileName.substr(1, fileName.length - 2);
            }
            patchEntry[prefix + "FileName"] = fileName;
            patchEntry[prefix + "Header"] = (fileHeader[1] || "").trim();
            Hb++;
          }
        }
        for (
          var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {},
            lines = uniDiff.split(/\r\n|[\n\v\f\r\x85]/),
            delimiters = uniDiff.match(/\r\n|[\n\v\f\r\x85]/g) || [],
            list = [],
            Hb = 0;
          Hb < lines.length;
        )
          parseIndex();
        return list;
      }
      function distanceIterator(start, minLine, maxLine) {
        var wantForward = true,
          backwardExhausted = false,
          forwardExhausted = false,
          offset = 1;
        return function nextDistance() {
          if (wantForward && !forwardExhausted) {
            if (backwardExhausted) {
              offset++;
            } else {
              wantForward = false;
            }
            if (start + offset <= maxLine) return offset;
            forwardExhausted = true;
          }
          if (!backwardExhausted) {
            if (!forwardExhausted) {
              wantForward = true;
            }
            if (minLine <= start - offset) return -offset++;
            backwardExhausted = true;
            return nextDistance();
          }
        };
      }
      function applyPatch(source, uniDiff) {
        function hunkFits(patchHunk, linePos) {
          for (var Pf = 0; Pf < patchHunk.lines.length; Pf++) {
            var line = patchHunk.lines[Pf],
              operation = line.length > 0 ? line[0] : " ";
            line = line.length > 0 ? line.substr(1) : line;
            if (operation === " " || operation === "-") {
              if (
                !compareLine(linePos + 1, lines[linePos], operation, line) &&
                (errors++, errors > fuzzFactor)
              )
                return false;
              linePos++;
            }
          }
          return true;
        }
        var options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
        if (typeof uniDiff === "string") {
          uniDiff = parsePatch(uniDiff);
        }
        if (Array.isArray(uniDiff)) {
          if (uniDiff.length > 1) throw Error("applyPatch only works with a single input.");
          uniDiff = uniDiff[0];
        }
        var lines = source.split(/\r\n|[\n\v\f\r\x85]/),
          delimiters = source.match(/\r\n|[\n\v\f\r\x85]/g) || [],
          hunks = uniDiff.hunks,
          compareLine =
            options.compareLine ||
            function (lineNumber, line, operation, patchContent) {
              return line === patchContent;
            },
          errors = 0,
          fuzzFactor = options.fuzzFactor || 0,
          minLine = 0;
        options = 0;
        for (var removeEOFNL, addEOFNL, hunkIndex = 0; hunkIndex < hunks.length; hunkIndex++) {
          var hunk = hunks[hunkIndex],
            maxLine = lines.length - hunk.oldLines,
            pos = 0,
            toPos = options + hunk.oldStart - 1;
          for (
            minLine = distanceIterator(toPos, minLine, maxLine);
            pos !== undefined;
            pos = minLine()
          )
            if (hunkFits(hunk, toPos + pos)) {
              hunk.offset = options += pos;
              break;
            }
          if (pos === undefined) return false;
          minLine = hunk.offset + hunk.oldStart + hunk.oldLines;
        }
        for (hunkIndex = options = 0; hunkIndex < hunks.length; hunkIndex++)
          for (
            hunk = hunks[hunkIndex],
              pos = hunk.oldStart + hunk.offset + options - 1,
              options += hunk.newLines - hunk.oldLines,
              toPos = 0;
            toPos < hunk.lines.length;
            toPos++
          ) {
            maxLine = hunk.lines[toPos];
            minLine = maxLine.length > 0 ? maxLine[0] : " ";
            maxLine = maxLine.length > 0 ? maxLine.substr(1) : maxLine;
            var delimiter = hunk.linedelimiters[toPos];
            if (minLine === " ") {
              pos++;
            } else {
              if (minLine === "-") {
                lines.splice(pos, 1);
                delimiters.splice(pos, 1);
              } else {
                if (minLine === "+") {
                  lines.splice(pos, 0, maxLine);
                  delimiters.splice(pos, 0, delimiter);
                  pos++;
                } else {
                  if (minLine === "\\") {
                    minLine = hunk.lines[toPos - 1] ? hunk.lines[toPos - 1][0] : null;
                    if (minLine === "+") {
                      removeEOFNL = true;
                    } else {
                      if (minLine === "-") {
                        addEOFNL = true;
                      }
                    }
                  }
                }
              }
            }
          }
        if (removeEOFNL)
          for (; !lines[lines.length - 1];) {
            lines.pop();
            delimiters.pop();
          }
        else if (addEOFNL) {
          lines.push("");
          delimiters.push("\n");
        }
        for (hunks = 0; hunks < lines.length - 1; hunks++) lines[hunks] += delimiters[hunks];
        return lines.join("");
      }
      function structuredPatch(
        oldFileName,
        newFileName,
        oldStr,
        newStr,
        oldHeader,
        newHeader,
        options
      ) {
        function contextLines(lines) {
          return lines.map(function (item) {
            return " " + item;
          });
        }
        options ||= {};
        if (typeof options.context === "undefined") {
          options.context = 4;
        }
        var diffResult = diffLines(oldStr, newStr, options);
        diffResult.push({
          value: "",
          lines: [],
        });
        for (
          var hunks = [],
            oldStart = 0,
            newStart = 0,
            lines2 = [],
            oldLine = 1,
            newLine = 1,
            stepChange = function (changeIndex) {
              var current = diffResult[changeIndex],
                lines = current.lines || current.value.replace(/\n$/, "").split("\n");
              current.lines = lines;
              if (current.added || current.removed) {
                var curRange;
                if (!oldStart) {
                  changeIndex = diffResult[changeIndex - 1];
                  oldStart = oldLine;
                  newStart = newLine;
                  if (changeIndex) {
                    lines2 =
                      options.context > 0
                        ? contextLines(changeIndex.lines.slice(-options.context))
                        : [];
                    oldStart -= lines2.length;
                    newStart -= lines2.length;
                  }
                }
                (curRange = lines2).push.apply(
                  curRange,
                  toConsumableArray(
                    lines.map(function (item) {
                      return (current.added ? "+" : "-") + item;
                    })
                  )
                );
                if (current.added) {
                  newLine += lines.length;
                } else {
                  oldLine += lines.length;
                }
              } else {
                if (oldStart)
                  if (lines.length <= options.context * 2 && changeIndex < diffResult.length - 2) {
                    var curLines;
                    (curLines = lines2).push.apply(
                      curLines,
                      toConsumableArray(contextLines(lines))
                    );
                  } else {
                    var newLinesRef;
                    curRange = Math.min(lines.length, options.context);
                    (newLinesRef = lines2).push.apply(
                      newLinesRef,
                      toConsumableArray(contextLines(lines.slice(0, curRange)))
                    );
                    curRange = {
                      oldStart: oldStart,
                      oldLines: oldLine - oldStart + curRange,
                      newStart: newStart,
                      newLines: newLine - newStart + curRange,
                      lines: lines2,
                    };
                    if (changeIndex >= diffResult.length - 2 && lines.length <= options.context) {
                      changeIndex = /\n$/.test(oldStr);
                      newLinesRef = /\n$/.test(newStr);
                      curLines = lines.length == 0 && lines2.length > curRange.oldLines;
                      if (!changeIndex && curLines && oldStr.length > 0) {
                        lines2.splice(curRange.oldLines, 0, "\\ No newline at end of file");
                      }
                      if (!((changeIndex || curLines) && newLinesRef)) {
                        lines2.push("\\ No newline at end of file");
                      }
                    }
                    hunks.push(curRange);
                    newStart = oldStart = 0;
                    lines2 = [];
                  }
                oldLine += lines.length;
                newLine += lines.length;
              }
            },
            changeIndex = 0;
          changeIndex < diffResult.length;
          changeIndex++
        )
          stepChange(changeIndex);
        return {
          oldFileName: oldFileName,
          newFileName: newFileName,
          oldHeader: oldHeader,
          newHeader: newHeader,
          hunks: hunks,
        };
      }
      function createTwoFilesPatch(
        oldFileName,
        newFileName,
        oldStr,
        newStr,
        oldHeader,
        newHeader,
        options
      ) {
        oldFileName = structuredPatch(
          oldFileName,
          newFileName,
          oldStr,
          newStr,
          oldHeader,
          newHeader,
          options
        );
        newFileName = [];
        if (oldFileName.oldFileName == oldFileName.newFileName) {
          newFileName.push("Index: " + oldFileName.oldFileName);
        }
        newFileName.push("===================================================================");
        newFileName.push(
          "--- " +
            oldFileName.oldFileName +
            (typeof oldFileName.oldHeader === "undefined" ? "" : "\t" + oldFileName.oldHeader)
        );
        newFileName.push(
          "+++ " +
            oldFileName.newFileName +
            (typeof oldFileName.newHeader === "undefined" ? "" : "\t" + oldFileName.newHeader)
        );
        for (oldStr = 0; oldStr < oldFileName.hunks.length; oldStr++) {
          newStr = oldFileName.hunks[oldStr];
          if (newStr.oldLines === 0) --newStr.oldStart;
          if (newStr.newLines === 0) --newStr.newStart;
          newFileName.push(
            "@@ -" +
              newStr.oldStart +
              "," +
              newStr.oldLines +
              " +" +
              newStr.newStart +
              "," +
              newStr.newLines +
              " @@"
          );
          newFileName.push.apply(newFileName, newStr.lines);
        }
        return newFileName.join("\n") + "\n";
      }
      function arrayStartsWith(array, start) {
        if (start.length > array.length) return false;
        for (var oa = 0; oa < start.length; oa++) if (start[oa] !== array[oa]) return false;
        return true;
      }
      function loadPatch(param, baseStr) {
        if (typeof param === "string") {
          if (/^@@/m.test(param) || /^Index:/m.test(param)) return parsePatch(param)[0];
          if (!baseStr) throw Error("Must provide a base reference or pass in a patch");
          return structuredPatch(undefined, undefined, baseStr, param);
        }
        return param;
      }
      function selectField(indexObj, mine, theirs) {
        if (mine === theirs) return mine;
        indexObj.conflict = true;
        return {
          mine: mine,
          theirs: theirs,
        };
      }
      function cloneHunk(hunk, offset) {
        return {
          oldStart: hunk.oldStart,
          oldLines: hunk.oldLines,
          newStart: hunk.newStart + offset,
          newLines: hunk.newLines,
          lines: hunk.lines,
        };
      }
      function of(hunk, remove, other, swapped) {
        remove = collectChange(remove);
        for (
          var changes = [], merged = [], removeIndex = 0, otherHasChange = false, conflict = false;
          removeIndex < remove.length && other.index < other.lines.length;
        ) {
          var otherLine = other.lines[other.index],
            removeLine = remove[removeIndex];
          if (removeLine[0] === "+") break;
          otherHasChange = otherHasChange || otherLine[0] !== " ";
          merged.push(removeLine);
          removeIndex++;
          if (otherLine[0] === "+")
            for (conflict = true; otherLine[0] === "+";) {
              changes.push(otherLine);
              otherLine = other.lines[++other.index];
            }
          if (removeLine.substr(1) === otherLine.substr(1)) {
            changes.push(otherLine);
            other.index++;
          } else {
            conflict = true;
          }
        }
        if ((remove[removeIndex] || "")[0] === "+" && otherHasChange) {
          conflict = true;
        }
        if (conflict) other = changes;
        else {
          for (; removeIndex < remove.length;) merged.push(remove[removeIndex++]);
          other = {
            merged: merged,
            changes: changes,
          };
        }
        if (other.merged) {
          var lines;
          (lines = hunk.lines).push.apply(lines, toConsumableArray(other.merged));
        } else pushConflict(hunk, swapped ? other : remove, swapped ? remove : other);
      }
      function pushConflict(hunk, mine, theirs) {
        hunk.conflict = true;
        hunk.lines.push({
          conflict: true,
          mine: mine,
          theirs: theirs,
        });
      }
      function advancePrefix(hunk, iter, target) {
        for (; iter.offset < target.offset && iter.index < iter.lines.length;) {
          var line = iter.lines[iter.index++];
          hunk.lines.push(line);
          iter.offset++;
        }
      }
      function copyRemaining(hunk, iter) {
        for (; iter.index < iter.lines.length;) {
          var line = iter.lines[iter.index++];
          hunk.lines.push(line);
        }
      }
      function collectChange(iter) {
        for (var ret = [], operation = iter.lines[iter.index][0]; iter.index < iter.lines.length;) {
          var line = iter.lines[iter.index];
          if (operation === "-" && line[0] === "+") {
            operation = "+";
          }
          if (operation === line[0]) {
            ret.push(line);
            iter.index++;
          } else break;
        }
        return ret;
      }
      function allRemoved(lines) {
        return lines.reduce(function (acc, item) {
          return acc && item[0] === "-";
        }, true);
      }
      function skipContextLines(iter, lines, index) {
        for (var Ga = 0; Ga < index; Ga++) {
          var line = lines[lines.length - index + Ga].substr(1);
          if (iter.lines[iter.index + Ga] !== " " + line) return false;
        }
        iter.index += index;
        return true;
      }
      function calcLineCount(lines) {
        var oldLines = 0,
          newLines = 0;
        lines.forEach(function (item) {
          if (typeof item !== "string") {
            var mineCount = calcLineCount(item.mine);
            item = calcLineCount(item.theirs);
            if (oldLines !== undefined) {
              oldLines =
                mineCount.oldLines === item.oldLines ? oldLines + mineCount.oldLines : undefined;
            }
            if (newLines !== undefined) {
              newLines =
                mineCount.newLines === item.newLines ? newLines + mineCount.newLines : undefined;
            }
          } else {
            if (!(newLines === undefined || (item[0] !== "+" && item[0] !== " "))) newLines++;
            if (!(oldLines === undefined || (item[0] !== "-" && item[0] !== " "))) oldLines++;
          }
        });
        return {
          oldLines: oldLines,
          newLines: newLines,
        };
      }
      Diff.prototype = {
        diff: function (oldString, newString) {
          function done(value) {
            return callback
              ? (setTimeout(function () {
                  callback(undefined, value);
                }, 0),
                true)
              : value;
          }
          function execEditLength() {
            for (
              var diagonalPath = -1 * editLength;
              diagonalPath <= editLength;
              diagonalPath += 2
            ) {
              var addPath = bestPath[diagonalPath - 1];
              var removePath = bestPath[diagonalPath + 1],
                oldPos = (removePath ? removePath.newPos : 0) - diagonalPath;
              if (addPath) {
                bestPath[diagonalPath - 1] = undefined;
              }
              var canAdd = addPath && addPath.newPos + 1 < length;
              oldPos = removePath && 0 <= oldPos && oldPos < length2;
              if (canAdd || oldPos) {
                if (!canAdd || (oldPos && addPath.newPos < removePath.newPos)) {
                  addPath = {
                    newPos: removePath.newPos,
                    components: removePath.components.slice(0),
                  };
                  diffInstance.pushComponent(addPath.components, undefined, true);
                } else {
                  addPath.newPos++;
                  diffInstance.pushComponent(addPath.components, true, undefined);
                }
                oldPos = diffInstance.extractCommon(addPath, newString, oldString, diagonalPath);
                if (addPath.newPos + 1 >= length && oldPos + 1 >= length2)
                  return done(
                    buildValues(
                      diffInstance,
                      addPath.components,
                      newString,
                      oldString,
                      diffInstance.useLongestToken
                    )
                  );
                bestPath[diagonalPath] = addPath;
              } else bestPath[diagonalPath] = undefined;
            }
            editLength++;
          }
          var options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {},
            callback = options.callback;
          if (typeof options === "function") {
            callback = options;
            options = {};
          }
          this.options = options;
          var diffInstance = this;
          oldString = this.castInput(oldString);
          newString = this.castInput(newString);
          oldString = this.removeEmpty(this.tokenize(oldString));
          newString = this.removeEmpty(this.tokenize(newString));
          var length = newString.length,
            length2 = oldString.length,
            editLength = 1,
            maxEditLength = length + length2,
            bestPath = [
              {
                newPos: -1,
                components: [],
              },
            ];
          options = this.extractCommon(bestPath[0], newString, oldString, 0);
          if (bestPath[0].newPos + 1 >= length && options + 1 >= length2)
            return done([
              {
                value: this.join(newString),
                count: newString.length,
              },
            ]);
          if (callback)
            (function execAsync() {
              setTimeout(function () {
                if (editLength > maxEditLength) return callback();
                if (!execEditLength()) {
                  execAsync();
                }
              }, 0);
            })();
          else
            for (; editLength <= maxEditLength;) if ((options = execEditLength())) return options;
        },
        pushComponent: function (components, added, removed) {
          var last = components[components.length - 1];
          if (last && last.added === added && last.removed === removed) {
            components[components.length - 1] = {
              count: last.count + 1,
              added: added,
              removed: removed,
            };
          } else {
            components.push({
              count: 1,
              added: added,
              removed: removed,
            });
          }
        },
        extractCommon: function (basePath, newString, oldString, diagonalPath) {
          var length = newString.length,
            length2 = oldString.length,
            newPos = basePath.newPos;
          diagonalPath = newPos - diagonalPath;
          for (
            var count = 0;
            newPos + 1 < length &&
            diagonalPath + 1 < length2 &&
            this.equals(newString[newPos + 1], oldString[diagonalPath + 1]);
          ) {
            newPos++;
            diagonalPath++;
            count++;
          }
          if (count) {
            basePath.components.push({
              count: count,
            });
          }
          basePath.newPos = newPos;
          return diagonalPath;
        },
        equals: function (left, right) {
          return this.options.comparator
            ? this.options.comparator(left, right)
            : left === right ||
                (this.options.ignoreCase && left.toLowerCase() === right.toLowerCase());
        },
        removeEmpty: function (array) {
          for (var ret = [], oa = 0; oa < array.length; oa++) {
            if (array[oa]) ret.push(array[oa]);
          }
          return ret;
        },
        castInput: function (value) {
          return value;
        },
        tokenize: function (value) {
          return value.split("");
        },
        join: function (chars) {
          return chars.join("");
        },
      };
      var diff2 = new Diff(),
        extendedWordChars = /^[A-Za-z\xC0-\u02C6\u02C8-\u02D7\u02DE-\u02FF\u1E00-\u1EFF]+$/,
        reWhitespace = /\S/,
        diff3 = new Diff();
      diff3.equals = function (left, right) {
        if (this.options.ignoreCase) {
          left = left.toLowerCase();
          right = right.toLowerCase();
        }
        return (
          left === right ||
          (this.options.ignoreWhitespace && !reWhitespace.test(left) && !reWhitespace.test(right))
        );
      };
      diff3.tokenize = function (value) {
        value = value.split(/([^\S\r\n]+|[()[\]{}'"\r\n]|\b)/);
        for (var aa = 0; aa < value.length - 1; aa++) {
          if (
            !value[aa + 1] &&
            value[aa + 2] &&
            extendedWordChars.test(value[aa]) &&
            extendedWordChars.test(value[aa + 2])
          ) {
            value[aa] += value[aa + 2];
            value.splice(aa + 1, 2);
            aa--;
          }
        }
        return value;
      };
      var diff = new Diff();
      diff.tokenize = function (value) {
        var retLines = [];
        value = value.split(/(\n|\r\n)/);
        if (!value[value.length - 1]) {
          value.pop();
        }
        for (var lineIndex = 0; lineIndex < value.length; lineIndex++) {
          var line = value[lineIndex];
          if (lineIndex % 2 && !this.options.newlineIsToken) {
            retLines[retLines.length - 1] += line;
          } else {
            if (this.options.ignoreWhitespace) {
              line = line.trim();
            }
            retLines.push(line);
          }
        }
        return retLines;
      };
      var diff4 = new Diff();
      diff4.tokenize = function (value) {
        return value.split(/(\S.+?[.!?])(?=\s+|$)/);
      };
      var diff5 = new Diff();
      diff5.tokenize = function (value) {
        return value.split(/([{}:;,]|\s+)/);
      };
      var objectToString = Object.prototype.toString,
        diff6 = new Diff();
      diff6.useLongestToken = true;
      diff6.tokenize = diff.tokenize;
      diff6.castInput = function (value) {
        var stringifyReplacer = this.options,
          undefinedReplacement = stringifyReplacer.undefinedReplacement;
        stringifyReplacer = stringifyReplacer.stringifyReplacer;
        stringifyReplacer =
          stringifyReplacer === undefined
            ? function (key, val) {
                return typeof val === "undefined" ? undefinedReplacement : val;
              }
            : stringifyReplacer;
        return typeof value === "string"
          ? value
          : JSON.stringify(
              canonicalize(value, null, null, stringifyReplacer),
              stringifyReplacer,
              "  "
            );
      };
      diff6.equals = function (left, right) {
        return Diff.prototype.equals.call(
          diff6,
          left.replace(/,([\r\n])/g, "$1"),
          right.replace(/,([\r\n])/g, "$1")
        );
      };
      var diff7 = new Diff();
      diff7.tokenize = function (value) {
        return value.slice();
      };
      diff7.join = diff7.removeEmpty = function (value) {
        return value;
      };
      hc.Diff = Diff;
      hc.applyPatch = applyPatch;
      hc.applyPatches = function (uniDiff, options) {
        function processIndex() {
          var index = uniDiff[Ga++];
          if (!index) return options.complete();
          options.loadFile(index, function (loadError, data) {
            if (loadError) return options.complete(loadError);
            loadError = applyPatch(data, index, options);
            options.patched(index, loadError, function (patchError) {
              if (patchError) return options.complete(patchError);
              processIndex();
            });
          });
        }
        if (typeof uniDiff === "string") {
          uniDiff = parsePatch(uniDiff);
        }
        var Ga = 0;
        processIndex();
      };
      hc.canonicalize = canonicalize;
      hc.convertChangesToDMP = function (changes) {
        for (var ret = [], change, operation, Z = 0; Z < changes.length; Z++) {
          change = changes[Z];
          operation = change.added ? 1 : change.removed ? -1 : 0;
          ret.push([operation, change.value]);
        }
        return ret;
      };
      hc.convertChangesToXML = function (changes) {
        for (var ret = [], oa = 0; oa < changes.length; oa++) {
          var change = changes[oa];
          if (change.added) {
            ret.push("<ins>");
          } else {
            if (change.removed) {
              ret.push("<del>");
            }
          }
          var retRef = ret,
            push = retRef.push;
          var escaped = change.value.replace(/&/g, "&amp;");
          escaped = escaped.replace(/</g, "&lt;");
          escaped = escaped.replace(/>/g, "&gt;");
          escaped = escaped.replace(/"/g, "&quot;");
          push.call(retRef, escaped);
          if (change.added) {
            ret.push("</ins>");
          } else {
            if (change.removed) {
              ret.push("</del>");
            }
          }
        }
        return ret.join("");
      };
      hc.createPatch = function (fileName, oldStr, newStr, oldHeader, newHeader, options) {
        return createTwoFilesPatch(
          fileName,
          fileName,
          oldStr,
          newStr,
          oldHeader,
          newHeader,
          options
        );
      };
      hc.createTwoFilesPatch = createTwoFilesPatch;
      hc.diffArrays = function (oldArr, newArr, callback) {
        return diff7.diff(oldArr, newArr, callback);
      };
      hc.diffChars = function (oldStr, newStr, options) {
        return diff2.diff(oldStr, newStr, options);
      };
      hc.diffCss = function (oldStr, newStr, callback) {
        return diff5.diff(oldStr, newStr, callback);
      };
      hc.diffJson = function (oldObj, newObj, options) {
        return diff6.diff(oldObj, newObj, options);
      };
      hc.diffLines = diffLines;
      hc.diffSentences = function (oldStr, newStr, callback) {
        return diff4.diff(oldStr, newStr, callback);
      };
      hc.diffTrimmedLines = function (oldStr, newStr, callback) {
        callback = generateOptions(callback, {
          ignoreWhitespace: true,
        });
        return diff.diff(oldStr, newStr, callback);
      };
      hc.diffWords = function (oldStr, newStr, options) {
        options = generateOptions(options, {
          ignoreWhitespace: true,
        });
        return diff3.diff(oldStr, newStr, options);
      };
      hc.diffWordsWithSpace = function (oldStr, newStr, options) {
        return diff3.diff(oldStr, newStr, options);
      };
      hc.merge = function (mine, theirs, base) {
        mine = loadPatch(mine, base);
        theirs = loadPatch(theirs, base);
        base = {};
        if (mine.index || theirs.index) base.index = mine.index || theirs.index;
        if (mine.newFileName || theirs.newFileName) {
          if (mine.newFileName && mine.newFileName !== mine.oldFileName) {
            if (theirs.newFileName && theirs.newFileName !== theirs.oldFileName) {
              base.oldFileName = selectField(base, mine.oldFileName, theirs.oldFileName);
              base.newFileName = selectField(base, mine.newFileName, theirs.newFileName);
              base.oldHeader = selectField(base, mine.oldHeader, theirs.oldHeader);
              base.newHeader = selectField(base, mine.newHeader, theirs.newHeader);
            } else {
              base.oldFileName = mine.oldFileName;
              base.newFileName = mine.newFileName;
              base.oldHeader = mine.oldHeader;
              base.newHeader = mine.newHeader;
            }
          } else {
            base.oldFileName = theirs.oldFileName || mine.oldFileName;
            base.newFileName = theirs.newFileName || mine.newFileName;
            base.oldHeader = theirs.oldHeader || mine.oldHeader;
            base.newHeader = theirs.newHeader || mine.newHeader;
          }
        }
        base.hunks = [];
        for (
          var mineIndex = 0, theirsIndex = 0, mineOffset = 0, theirsOffset = 0;
          mineIndex < mine.hunks.length || theirsIndex < theirs.hunks.length;
        ) {
          var newLines = mine.hunks[mineIndex] || {
              oldStart: Infinity,
            },
            lines = theirs.hunks[theirsIndex] || {
              oldStart: Infinity,
            };
          if (
            newLines.oldStart < lines.oldStart &&
            newLines.oldStart + newLines.oldLines < lines.oldStart
          ) {
            base.hunks.push(cloneHunk(newLines, mineOffset));
            mineIndex++;
            theirsOffset += newLines.newLines - newLines.oldLines;
          } else if (
            lines.oldStart < newLines.oldStart &&
            lines.oldStart + lines.oldLines < newLines.oldStart
          ) {
            base.hunks.push(cloneHunk(lines, theirsOffset));
            theirsIndex++;
            mineOffset += lines.newLines - lines.oldLines;
          } else {
            var mergedHunk = {
                oldStart: Math.min(newLines.oldStart, lines.oldStart),
                oldLines: 0,
                newStart: Math.min(newLines.newStart + mineOffset, lines.oldStart + theirsOffset),
                newLines: 0,
                lines: [],
              },
              hunk = mergedHunk,
              oldLines = newLines.oldStart,
              lines2 = newLines.lines;
            newLines = lines.oldStart;
            lines = lines.lines;
            oldLines = {
              offset: oldLines,
              lines: lines2,
              index: 0,
            };
            newLines = {
              offset: newLines,
              lines: lines,
              index: 0,
            };
            advancePrefix(hunk, oldLines, newLines);
            for (
              advancePrefix(hunk, newLines, oldLines);
              oldLines.index < oldLines.lines.length && newLines.index < newLines.lines.length;
            ) {
              lines = oldLines.lines[oldLines.index];
              lines2 = newLines.lines[newLines.index];
              if (
                (lines[0] !== "-" && lines[0] !== "+") ||
                (lines2[0] !== "-" && lines2[0] !== "+")
              ) {
                if (lines[0] === "+" && lines2[0] === " ") {
                  var lines3;
                  (lines3 = hunk.lines).push.apply(
                    lines3,
                    toConsumableArray(collectChange(oldLines))
                  );
                } else if (lines2[0] === "+" && lines[0] === " ") {
                  var lines4;
                  (lines4 = hunk.lines).push.apply(
                    lines4,
                    toConsumableArray(collectChange(newLines))
                  );
                } else if (lines[0] === "-" && lines2[0] === " ") of(hunk, oldLines, newLines);
                else if (lines2[0] === "-" && lines[0] === " ") of(hunk, newLines, oldLines, true);
                else if (lines === lines2) {
                  hunk.lines.push(lines);
                  oldLines.index++;
                  newLines.index++;
                } else pushConflict(hunk, collectChange(oldLines), collectChange(newLines));
              } else
                a: {
                  lines = undefined;
                  var theirsLines,
                    mineLines = (theirsLines = undefined);
                  lines2 = hunk;
                  var mineIter = oldLines,
                    theirsIter = newLines,
                    mineChange = collectChange(mineIter),
                    theirsChange = collectChange(theirsIter);
                  if (allRemoved(mineChange) && allRemoved(theirsChange)) {
                    if (
                      arrayStartsWith(mineChange, theirsChange) &&
                      skipContextLines(
                        theirsIter,
                        mineChange,
                        mineChange.length - theirsChange.length
                      )
                    ) {
                      (mineLines = lines2.lines).push.apply(
                        mineLines,
                        toConsumableArray(mineChange)
                      );
                      break a;
                    }
                    if (
                      arrayStartsWith(theirsChange, mineChange) &&
                      skipContextLines(
                        mineIter,
                        theirsChange,
                        theirsChange.length - mineChange.length
                      )
                    ) {
                      (theirsLines = lines2.lines).push.apply(
                        theirsLines,
                        toConsumableArray(theirsChange)
                      );
                      break a;
                    }
                  } else {
                    theirsLines =
                      mineChange.length !== theirsChange.length
                        ? false
                        : arrayStartsWith(mineChange, theirsChange);
                    if (theirsLines) {
                      (lines = lines2.lines).push.apply(lines, toConsumableArray(mineChange));
                      break a;
                    }
                  }
                  pushConflict(lines2, mineChange, theirsChange);
                }
            }
            copyRemaining(hunk, oldLines);
            copyRemaining(hunk, newLines);
            newLines = calcLineCount(hunk.lines);
            oldLines = newLines.oldLines;
            newLines = newLines.newLines;
            if (oldLines !== undefined) {
              hunk.oldLines = oldLines;
            } else {
              delete hunk.oldLines;
            }
            if (newLines !== undefined) {
              hunk.newLines = newLines;
            } else {
              delete hunk.newLines;
            }
            theirsIndex++;
            mineIndex++;
            base.hunks.push(mergedHunk);
          }
        }
        return base;
      };
      hc.parsePatch = parsePatch;
      hc.structuredPatch = structuredPatch;
      Object.defineProperty(hc, "__esModule", {
        value: true,
      });
    });
  }).call(globalThis); /*
                       google3 shim file. */
  Diff = globalThis.Diff;
  isWindowsPlatform = false;
  metaKey = false;
  isLinux = false;
  isWeb = false;
  $globalThis = globalThis;
  platformNodeProcess = undefined;
  if (
    typeof $globalThis.vscode !== "undefined" &&
    typeof $globalThis.vscode.process !== "undefined"
  ) {
    platformNodeProcess = $globalThis.vscode.process;
  } else {
    if (typeof process !== "undefined" && typeof process?.versions?.node === "string") {
      platformNodeProcess = process;
    }
  }
  isElectronRenderer =
    typeof platformNodeProcess?.versions?.electron === "string" &&
    platformNodeProcess?.type === "renderer";
  if (typeof platformNodeProcess === "object") {
    isWindowsPlatform = platformNodeProcess.platform === "win32";
    metaKey = platformNodeProcess.platform === "darwin";
    isLinux = platformNodeProcess.platform === "linux";
  } else if (typeof navigator !== "object" || isElectronRenderer)
    console.error("Unable to resolve platform.");
  else {
    let userAgent = navigator.userAgent;
    isWindowsPlatform = userAgent.indexOf("Windows") >= 0;
    metaKey = userAgent.indexOf("Macintosh") >= 0;
    isLinux = userAgent.indexOf("Linux") >= 0;
    isWeb = true;
  }
  vscode2 = globalThis.vscode;
  if (typeof vscode2 !== "undefined" && typeof vscode2.process !== "undefined") {
    let vscodeProcess = vscode2.process;
    safeProcess = {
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
    safeProcess =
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
              return isWindowsPlatform ? "win32" : metaKey ? "darwin" : "linux";
            },
            get arch() {},
            get env() {
              return {};
            },
            cwd() {
              return "/";
            },
          };
  cwd3 = safeProcess.cwd;
  env = safeProcess.env;
  PathErrorInvalidArgType = class InvalidArgTypeError extends Error {
    constructor(argName, expected, actual) {
      if (typeof expected === "string" && expected.indexOf("not ") === 0) {
        var determiner = "must not be";
        expected = expected.replace(/^not /, "");
      } else determiner = "must be";
      var argType = argName.indexOf(".") !== -1 ? "property" : "argument";
      super(
        `The "${argName}" ${argType} ${determiner} of type ${expected}. Received type ${typeof actual}`
      );
      this.code = "ERR_INVALID_ARG_TYPE";
    }
  };
  isWindowsPath = safeProcess.platform === "win32";
  win322 = {
    resolve(...args) {
      var resolvedDevice = "",
        resolvedTail = "",
        resolvedAbsolute = false;
      for (let g = args.length - 1; g >= -1; g--) {
        let path;
        if (g >= 0) {
          path = args[g];
          validateString(path, `paths[${g}]`);
          if (path.length === 0) continue;
        } else if (resolvedDevice.length === 0) path = cwd3();
        else {
          path = env[`=${resolvedDevice}`] || cwd3();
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
          if (isPathSeparator(code)) {
            rootEnd = 1;
            isAbsolute = true;
          }
        } else if (isPathSeparator(code)) {
          isAbsolute = true;
          if (isPathSeparator(path.charCodeAt(1))) {
            let last = (code = 2);
            for (; code < length && !isPathSeparator(path.charCodeAt(code));) code++;
            if (code < length && code !== last) {
              let firstPart = path.slice(last, code);
              for (last = code; code < length && isPathSeparator(path.charCodeAt(code));) code++;
              if (code < length && code !== last) {
                for (last = code; code < length && !isPathSeparator(path.charCodeAt(code));) code++;
                if (code === length || code !== last) {
                  device = `\\\\${firstPart}\\${path.slice(last, code)}`;
                  rootEnd = code;
                }
              }
            }
          } else rootEnd = 1;
        } else if (isWindowsDeviceRoot(code) && path.charCodeAt(1) === 58) {
          device = path.slice(0, 2);
          rootEnd = 2;
          if (length > 2 && isPathSeparator(path.charCodeAt(2))) {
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
      resolvedTail = normalizeString(resolvedTail, !resolvedAbsolute, "\\", isPathSeparator);
      return resolvedAbsolute
        ? `${resolvedDevice}\\${resolvedTail}`
        : `${resolvedDevice}${resolvedTail}` || ".";
    },
    normalize(path) {
      validateString(path, "path");
      var length = path.length;
      if (length === 0) return ".";
      var rootEnd = 0,
        isAbsolute = false,
        code = path.charCodeAt(0);
      if (length === 1) return code === 47 ? "\\" : path;
      if (isPathSeparator(code)) {
        isAbsolute = true;
        if (isPathSeparator(path.charCodeAt(1))) {
          let last = (code = 2);
          for (; code < length && !isPathSeparator(path.charCodeAt(code));) code++;
          if (code < length && code !== last) {
            let firstPart = path.slice(last, code);
            for (last = code; code < length && isPathSeparator(path.charCodeAt(code));) code++;
            if (code < length && code !== last) {
              for (last = code; code < length && !isPathSeparator(path.charCodeAt(code));) code++;
              if (code === length) return `\\\\${firstPart}\\${path.slice(last)}\\`;
              if (code !== last) {
                var device = `\\\\${firstPart}\\${path.slice(last, code)}`;
                rootEnd = code;
              }
            }
          }
        } else rootEnd = 1;
      } else if (isWindowsDeviceRoot(code) && path.charCodeAt(1) === 58) {
        device = path.slice(0, 2);
        rootEnd = 2;
        if (length > 2 && isPathSeparator(path.charCodeAt(2))) {
          isAbsolute = true;
          rootEnd = 3;
        }
      }
      rootEnd =
        rootEnd < length
          ? normalizeString(path.slice(rootEnd), !isAbsolute, "\\", isPathSeparator)
          : "";
      if (!(rootEnd.length !== 0 || isAbsolute)) {
        rootEnd = ".";
      }
      if (rootEnd.length > 0 && isPathSeparator(path.charCodeAt(length - 1))) {
        rootEnd += "\\";
      }
      if (!isAbsolute && device === undefined && path.includes(":")) {
        if (
          rootEnd.length >= 2 &&
          isWindowsDeviceRoot(rootEnd.charCodeAt(0)) &&
          rootEnd.charCodeAt(1) === 58
        )
          return `.\\${rootEnd}`;
        code = path.indexOf(":");
        do
          if (code === length - 1 || isPathSeparator(path.charCodeAt(code + 1)))
            return `.\\${rootEnd}`;
        while ((code = path.indexOf(":", code + 1)) !== -1);
      }
      return device === undefined
        ? isAbsolute
          ? `\\${rootEnd}`
          : rootEnd
        : isAbsolute
          ? `${device}\\${rootEnd}`
          : `${device}${rootEnd}`;
    },
    isAbsolute(path) {
      validateString(path, "path");
      var length = path.length;
      if (length === 0) return false;
      var code = path.charCodeAt(0);
      return (
        isPathSeparator(code) ||
        (length > 2 &&
          isWindowsDeviceRoot(code) &&
          path.charCodeAt(1) === 58 &&
          isPathSeparator(path.charCodeAt(2)))
      );
    },
    join(...args) {
      if (args.length === 0) return ".";
      var joined, firstPart;
      for (var d = 0; d < args.length; ++d) {
        var arg = args[d];
        validateString(arg, "path");
        if (arg.length > 0) {
          joined = joined === undefined ? (firstPart = arg) : joined + `\\${arg}`;
        }
      }
      if (joined === undefined) return ".";
      args = true;
      d = 0;
      if (typeof firstPart === "string" && isPathSeparator(firstPart.charCodeAt(0))) {
        ++d;
        arg = firstPart.length;
        if (arg > 1 && isPathSeparator(firstPart.charCodeAt(1))) {
          ++d;
          if (arg > 2) {
            if (isPathSeparator(firstPart.charCodeAt(2))) {
              ++d;
            } else {
              args = false;
            }
          }
        }
      }
      if (args) {
        for (; d < joined.length && isPathSeparator(joined.charCodeAt(d));) d++;
        if (d >= 2) {
          joined = `\\${joined.slice(d)}`;
        }
      }
      return win322.normalize(joined);
    },
    relative(from, to) {
      validateString(from, "from");
      validateString(to, "to");
      if (from === to) return "";
      var fromOrig = win322.resolve(from),
        toOrig = win322.resolve(to);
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
      var resolvedPath = win322.resolve(path);
      if (resolvedPath.length <= 2) return path;
      if (resolvedPath.charCodeAt(0) === 92) {
        if (
          resolvedPath.charCodeAt(1) === 92 &&
          ((path = resolvedPath.charCodeAt(2)), path !== 63 && path !== 46)
        )
          return `\\\\?\\UNC\\${resolvedPath.slice(2)}`;
      } else if (
        isWindowsDeviceRoot(resolvedPath.charCodeAt(0)) &&
        resolvedPath.charCodeAt(1) === 58 &&
        resolvedPath.charCodeAt(2) === 92
      )
        return `\\\\?\\${resolvedPath}`;
      return resolvedPath;
    },
    dirname(path) {
      validateString(path, "path");
      var len = path.length;
      if (len === 0) return ".";
      var rootEnd = -1,
        offset = 0,
        code = path.charCodeAt(0);
      if (len === 1) return isPathSeparator(code) ? path : ".";
      if (isPathSeparator(code)) {
        rootEnd = offset = 1;
        if (isPathSeparator(path.charCodeAt(1))) {
          for (
            var matchedSlash = (code = 2);
            code < len && !isPathSeparator(path.charCodeAt(code));
          )
            code++;
          if (code < len && code !== matchedSlash) {
            for (matchedSlash = code; code < len && isPathSeparator(path.charCodeAt(code));) code++;
            if (code < len && code !== matchedSlash) {
              for (matchedSlash = code; code < len && !isPathSeparator(path.charCodeAt(code));)
                code++;
              if (code === len) return path;
              if (code !== matchedSlash) {
                rootEnd = offset = code + 1;
              }
            }
          }
        }
      } else if (isWindowsDeviceRoot(code) && path.charCodeAt(1) === 58)
        offset = rootEnd = len > 2 && isPathSeparator(path.charCodeAt(2)) ? 3 : 2;
      code = -1;
      matchedSlash = true;
      for (--len; len >= offset; --len)
        if (isPathSeparator(path.charCodeAt(len))) {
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
        validateString(suffix, "suffix");
      }
      validateString(path, "path");
      var start = 0,
        end = -1,
        matchedSlash = true,
        g;
      if (
        path.length >= 2 &&
        isWindowsDeviceRoot(path.charCodeAt(0)) &&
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
          if (isPathSeparator(code)) {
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
        if (isPathSeparator(path.charCodeAt(g))) {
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
      validateString(path, "path");
      var start = 0,
        startDot = -1,
        startPart = 0,
        end = -1,
        matchedSlash = true,
        preDotState = 0;
      if (
        path.length >= 2 &&
        path.charCodeAt(1) === 58 &&
        isWindowsDeviceRoot(path.charCodeAt(0))
      ) {
        start = startPart = 2;
      }
      for (let k = path.length - 1; k >= start; --k) {
        let code = path.charCodeAt(k);
        if (isPathSeparator(code)) {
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
    format: _format.bind(null, "\\"),
    parse(dir) {
      validateString(dir, "path");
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
        if (isPathSeparator(code)) {
          ret.root = ret.dir = dir;
          return ret;
        }
        ret.base = ret.name = dir;
        return ret;
      }
      if (isPathSeparator(code)) {
        rootEnd = 1;
        if (isPathSeparator(dir.charCodeAt(1))) {
          for (var startPart = (code = 2); code < len && !isPathSeparator(dir.charCodeAt(code));)
            code++;
          if (code < len && code !== startPart) {
            for (startPart = code; code < len && isPathSeparator(dir.charCodeAt(code));) code++;
            if (code < len && code !== startPart) {
              for (startPart = code; code < len && !isPathSeparator(dir.charCodeAt(code));) code++;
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
      } else if (isWindowsDeviceRoot(code) && dir.charCodeAt(1) === 58) {
        if (len <= 2) {
          ret.root = ret.dir = dir;
          return ret;
        }
        rootEnd = 2;
        if (isPathSeparator(dir.charCodeAt(2))) {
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
        if (isPathSeparator(code)) {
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
  posixCwd = (() => {
    if (isWindowsPath) {
      let backslashRegex = /\\/g;
      return () => {
        var posixPath = cwd3().replace(backslashRegex, "/");
        return posixPath.slice(posixPath.indexOf("/"));
      };
    }
    return () => cwd3();
  })();
  posix2 = {
    resolve(...args) {
      var resolvedPath = "",
        resolvedAbsolute = false;
      for (let d = args.length - 1; d >= 0 && !resolvedAbsolute; d--) {
        let path = args[d];
        validateString(path, `paths[${d}]`);
        if (path.length !== 0) {
          resolvedPath = `${path}/${resolvedPath}`;
          resolvedAbsolute = path.charCodeAt(0) === 47;
        }
      }
      if (!resolvedAbsolute) {
        args = posixCwd();
        resolvedPath = `${args}/${resolvedPath}`;
        resolvedAbsolute = args.charCodeAt(0) === 47;
      }
      resolvedPath = normalizeString(resolvedPath, !resolvedAbsolute, "/", isPosixPathSeparator);
      return resolvedAbsolute ? `/${resolvedPath}` : resolvedPath.length > 0 ? resolvedPath : ".";
    },
    normalize(path) {
      validateString(path, "path");
      if (path.length === 0) return ".";
      var isAbsolute = path.charCodeAt(0) === 47,
        trailingSeparator = path.charCodeAt(path.length - 1) === 47;
      path = normalizeString(path, !isAbsolute, "/", isPosixPathSeparator);
      if (path.length === 0) return isAbsolute ? "/" : trailingSeparator ? "./" : ".";
      if (trailingSeparator) {
        path += "/";
      }
      return isAbsolute ? `/${path}` : path;
    },
    isAbsolute(path) {
      validateString(path, "path");
      return path.length > 0 && path.charCodeAt(0) === 47;
    },
    join(...args) {
      if (args.length === 0) return ".";
      var segments = [];
      for (let c = 0; c < args.length; ++c) {
        let arg = args[c];
        validateString(arg, "path");
        if (arg.length > 0) {
          segments.push(arg);
        }
      }
      return segments.length === 0 ? "." : posix2.normalize(segments.join("/"));
    },
    relative(from, to) {
      validateString(from, "from");
      validateString(to, "to");
      if (from === to) return "";
      from = posix2.resolve(from);
      to = posix2.resolve(to);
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
      validateString(path, "path");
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
        validateString(suffix, "suffix");
      }
      validateString(path, "path");
      var start = 0,
        end = -1,
        matchedSlash = true,
        g;
      if (suffix !== undefined && suffix.length > 0 && suffix.length <= path.length) {
        if (suffix === path) return "";
        let suffixIdx = suffix.length - 1,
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
            if (suffixIdx >= 0) {
              if (code === suffix.charCodeAt(suffixIdx)) {
                if (--suffixIdx === -1) end = g;
              } else {
                suffixIdx = -1;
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
      validateString(path, "path");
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
    format: _format.bind(null, "/"),
    parse(path) {
      validateString(path, "path");
      var parsed = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: "",
      };
      if (path.length === 0) return parsed;
      var isAbsolute = path.charCodeAt(0) === 47;
      if (isAbsolute) {
        parsed.root = "/";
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
          parsed.base = parsed.name = path.slice(start, end);
        } else {
          parsed.name = path.slice(start, startDot);
          parsed.base = path.slice(start, end);
          parsed.ext = path.slice(startDot, end);
        }
      }
      if (startPart > 0) {
        parsed.dir = path.slice(0, startPart - 1);
      } else {
        if (isAbsolute) {
          parsed.dir = "/";
        }
      }
      return parsed;
    },
    sep: "/",
    delimiter: ":",
    win32: null,
    posix: null,
  };
  posix2.win32 = win322.win32 = win322;
  posix2.posix = win322.posix = posix2;
  pathNormalize = isWindowsPath ? win322.normalize : posix2.normalize;
  pathResolve = isWindowsPath ? win322.resolve : posix2.resolve;
  pathRelative = isWindowsPath ? win322.relative : posix2.relative;
  pathDirname = isWindowsPath ? win322.dirname : posix2.dirname;
  platformBasename = isWindowsPath ? win322.basename : posix2.basename;
  pathExtname = isWindowsPath ? win322.extname : posix2.extname;
  pathSep = isWindowsPath ? win322.sep : posix2.sep;
  WINDOWS_INVALID_FILE_CHARS = /[\\/:*?"<>|]/g;
  UNIX_INVALID_FILE_CHARS = /[/]/g;
  WINDOWS_FORBIDDEN_NAMES = /^(con|prn|aux|clock\$|nul|lpt[0-9]|com[0-9])(\.(.*?))?$/i;
  fallbackFileIconTheme = {};
}
