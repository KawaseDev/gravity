import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = path.resolve(import.meta.dirname, '..');
const WEB_DIST = process.env.PREVIEW_DIST
  ? path.resolve(process.env.PREVIEW_DIST)
  : path.join(ROOT, 'app', 'dist');
const PORT = Number(process.env.PREVIEW_PORT || 4174);
const HOST = '127.0.0.1';
const CSRF_TOKEN = 'preview-mock-csrf-token';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.mp3': 'audio/mpeg',
  '.woff2': 'font/woff2',
  '.wasm': 'application/wasm',
};

function isoMinutesAgo(mins) {
  return new Date(Date.now() - mins * 60_000).toISOString();
}

// ---------------------------------------------------------------------------
// gRPC-Web JSON (`application/grpc-web+json`) & Connect JSON framing helpers
// ---------------------------------------------------------------------------
function encodeEnvelope(payloadBuf, flags = 0x00) {
  const frame = Buffer.alloc(5 + payloadBuf.length);
  frame[0] = flags;
  frame.writeUInt32BE(payloadBuf.length, 1);
  payloadBuf.copy(frame, 5);
  return frame;
}

function encodeJsonFrame(obj) {
  return encodeEnvelope(Buffer.from(JSON.stringify(obj), 'utf8'), 0x00);
}

const GRPC_WEB_OK_TRAILER = encodeEnvelope(Buffer.from('grpc-status: 0\r\n', 'utf8'), 0x80);
const GRPC_WEB_UNIMPLEMENTED_TRAILER = encodeEnvelope(
  Buffer.from('grpc-status: 12\r\ngrpc-message: preview mock unimplemented\r\n', 'utf8'),
  0x80
);

function sendUnimplemented(req, res) {
  if (isGrpcWebRequest(req)) {
    res.writeHead(200, {
      'Content-Type': 'application/grpc-web+json',
      'Content-Length': GRPC_WEB_UNIMPLEMENTED_TRAILER.length,
      'Cache-Control': 'no-store',
    });
    res.end(GRPC_WEB_UNIMPLEMENTED_TRAILER);
    return;
  }
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ code: 'unimplemented', message: 'preview mock unimplemented' }));
}

function isGrpcWebRequest(req) {
  const ct = (req.headers['content-type'] || '').toLowerCase();
  return ct.includes('grpc-web');
}

function parseRpcRequestBody(rawBuf, contentType = '') {
  if (!rawBuf || rawBuf.length === 0) return {};
  const ct = contentType.toLowerCase();
  if ((ct.includes('grpc-web') || ct.includes('connect+json')) && rawBuf.length >= 5) {
    const len = rawBuf.readUInt32BE(1);
    const jsonSlice = rawBuf.subarray(5, 5 + len).toString('utf8').trim();
    if (!jsonSlice) return {};
    try {
      return JSON.parse(jsonSlice);
    } catch {
      return {};
    }
  }
  const text = rawBuf.toString('utf8').trim();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    return {};
  }
}

function sendUnaryJson(req, res, obj) {
  if (isGrpcWebRequest(req)) {
    const body = Buffer.concat([encodeJsonFrame(obj), GRPC_WEB_OK_TRAILER]);
    res.writeHead(200, {
      'Content-Type': 'application/grpc-web+json',
      'Content-Length': body.length,
      'Cache-Control': 'no-store',
    });
    res.end(body);
    return;
  }
  const body = Buffer.from(JSON.stringify(obj), 'utf8');
  res.writeHead(200, {
    'Content-Type': 'application/json',
    'Content-Length': body.length,
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function startRpcStream(req, res) {
  const grpcWeb = isGrpcWebRequest(req);
  if (req.socket) req.socket.setNoDelay(true);
  res.writeHead(200, {
    'Content-Type': grpcWeb ? 'application/grpc-web+json' : 'application/connect+json',
    'Cache-Control': 'no-store',
    Connection: 'keep-alive',
  });
  res.flushHeaders();
  return {
    send(msg) {
      if (!res.writableEnded && !res.destroyed) {
        res.write(encodeJsonFrame(msg));
      }
    },
    end(endObj = {}) {
      if (!res.writableEnded && !res.destroyed) {
        res.write(
          grpcWeb
            ? GRPC_WEB_OK_TRAILER
            : encodeEnvelope(Buffer.from(JSON.stringify(endObj), 'utf8'), 0x02)
        );
        res.end();
      }
    },
  };
}

// ---------------------------------------------------------------------------
// Fake Data Store (Projects, Conversations, Trajectory Steps, Diffs, Files)
// ---------------------------------------------------------------------------
const PROJECTS = [
  {
    id: 'proj-nebula-api',
    name: 'nebula-api',
    updatedAt: isoMinutesAgo(3),
    projectResources: {
      resources: [{ folderUri: 'file:///C:/Users/alex/projects/nebula-api' }],
    },
    environments: {
      environments: [
        {
          id: 'env-local-nebula',
          name: 'Local',
          resources: {
            resources: [{ folderUri: 'file:///C:/Users/alex/projects/nebula-api' }],
          },
        },
      ],
    },
    projectConversations: {
      conversations: [
        { conversationId: 'conv-rate-limiter', environmentId: 'env-local-nebula' },
        { conversationId: 'conv-pg-migration', environmentId: 'env-local-nebula' },
      ],
    },
  },
  {
    id: 'proj-aurora-web',
    name: 'aurora-web',
    updatedAt: isoMinutesAgo(48),
    projectResources: {
      resources: [{ folderUri: 'file:///C:/Users/alex/projects/aurora-web' }],
    },
    environments: {
      environments: [
        {
          id: 'env-local-aurora',
          name: 'Local',
          resources: {
            resources: [{ folderUri: 'file:///C:/Users/alex/projects/aurora-web' }],
          },
        },
      ],
    },
    projectConversations: {
      conversations: [
        { conversationId: 'conv-webgl-shader', environmentId: 'env-local-aurora' },
        { conversationId: 'conv-design-tokens', environmentId: 'env-local-aurora' },
      ],
    },
  },
  {
    id: 'proj-rust-kv',
    name: 'rust-kv-engine',
    updatedAt: isoMinutesAgo(190),
    projectResources: {
      resources: [{ folderUri: 'file:///C:/Users/alex/projects/rust-kv-engine' }],
    },
    environments: {
      environments: [
        {
          id: 'env-local-rust-kv',
          name: 'Local',
          resources: {
            resources: [{ folderUri: 'file:///C:/Users/alex/projects/rust-kv-engine' }],
          },
        },
      ],
    },
    projectConversations: {
      conversations: [
        { conversationId: 'conv-wal-compaction', environmentId: 'env-local-rust-kv' },
      ],
    },
  },
];

const RATE_LIMITER_BEFORE = `import type { Redis } from "ioredis";

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAtMs: number;
}

export async function checkRateLimit(
  redis: Redis,
  key: string,
  limit: number,
  windowMs: number
): Promise<RateLimitResult> {
  const now = Date.now();
  const windowStart = now - windowMs;
  // BUG: non-atomic ZREMRANGEBYSCORE + ZCARD + ZADD races under burst concurrency
  await redis.zremrangebyscore(key, 0, windowStart);
  const count = await redis.zcard(key);
  if (count >= limit) {
    return { allowed: false, remaining: 0, resetAtMs: now + windowMs };
  }
  await redis.zadd(key, now, \`\${now}-\${Math.random()}\`);
  await redis.pexpire(key, windowMs);
  return { allowed: true, remaining: limit - count - 1, resetAtMs: now + windowMs };
}
`;

const RATE_LIMITER_AFTER = `import type { Redis } from "ioredis";
import crypto from "node:crypto";

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAtMs: number;
}

const SLIDING_WINDOW_LUA = \`
local key = KEYS[1]
local now = tonumber(ARGV[1])
local window_ms = tonumber(ARGV[2])
local limit = tonumber(ARGV[3])
local member = ARGV[4]

redis.call("ZREMRANGEBYSCORE", key, 0, now - window_ms)
local current = redis.call("ZCARD", key)
if current >= limit then
  local oldest = redis.call("ZRANGE", key, 0, 0, "WITHSCORES")
  local reset_at = (oldest[2] and (tonumber(oldest[2]) + window_ms)) or (now + window_ms)
  return { 0, 0, reset_at }
end

redis.call("ZADD", key, now, member)
redis.call("PEXPIRE", key, window_ms)
return { 1, limit - current - 1, now + window_ms }
\`;

export async function checkRateLimit(
  redis: Redis,
  key: string,
  limit: number,
  windowMs: number
): Promise<RateLimitResult> {
  const now = Date.now();
  const member = \`\${now}-\${crypto.randomUUID()}\`;
  const [allowed, remaining, resetAtMs] = (await redis.eval(
    SLIDING_WINDOW_LUA,
    1,
    key,
    String(now),
    String(windowMs),
    String(limit),
    member
  )) as [number, number, number];

  return {
    allowed: allowed === 1,
    remaining,
    resetAtMs,
  };
}
`;

const CONVERSATIONS = new Map([
  [
    'conv-rate-limiter',
    {
      id: 'conv-rate-limiter',
      trajectoryId: 'traj-rate-limiter',
      projectId: 'proj-nebula-api',
      workspaceUri: 'file:///C:/Users/alex/projects/nebula-api',
      branchName: 'fix/atomic-rate-limiter',
      summary: 'Fix sliding-window rate limiter race condition under burst traffic',
      createdAt: isoMinutesAgo(18),
      updatedAt: isoMinutesAgo(3),
      status: 'CASCADE_RUN_STATUS_IDLE',
      fileDiffs: [
        {
          uri: 'file:///C:/Users/alex/projects/nebula-api/src/middleware/rateLimiter.ts',
          originalContent: RATE_LIMITER_BEFORE,
          modifiedContent: RATE_LIMITER_AFTER,
          hasModelEdited: true,
          firstTouchedStepIndex: 3,
          lastTouchedStepIndex: 3,
          lastModifiedAt: isoMinutesAgo(5),
        },
      ],
      turns: [
        { index: 0, startStepIndex: 0, startTime: isoMinutesAgo(18) },
        { index: 1, startStepIndex: 6, startTime: isoMinutesAgo(4) },
      ],
      steps: [
        {
          type: 'CORTEX_STEP_TYPE_USER_INPUT',
          status: 'CORTEX_STEP_STATUS_DONE',
          metadata: { createdAt: isoMinutesAgo(18), completedAt: isoMinutesAgo(18) },
          userInput: {
            userResponse:
              'Our API gateway rate limiter is letting ~140 requests/min through when the limit is 100/min during traffic spikes. Can you inspect `src/middleware/rateLimiter.ts`, fix the race condition, and run the concurrency test suite?',
            items: [
              {
                text: 'Our API gateway rate limiter is letting ~140 requests/min through when the limit is 100/min during traffic spikes. Can you inspect `src/middleware/rateLimiter.ts`, fix the race condition, and run the concurrency test suite?',
              },
            ],
          },
        },
        {
          type: 'CORTEX_STEP_TYPE_PLANNER_RESPONSE',
          status: 'CORTEX_STEP_STATUS_DONE',
          metadata: {
            createdAt: isoMinutesAgo(17),
            completedAt: isoMinutesAgo(17),
            generatorModel: 'MODEL_GOOGLE_GEMINI_2_5_PRO',
          },
          plannerResponse: {
            thinking:
              'A rate limiter allowing 140 req/min on a 100/min cap under burst concurrency strongly points to a check-then-act (TOCTOU) race across separate Redis round trips (e.g., ZREMRANGEBYSCORE -> ZCARD -> ZADD). Let me inspect `src/middleware/rateLimiter.ts` first.',
            thinkingDuration: '2.4s',
            response: '',
            toolCalls: [
              {
                id: 'tc-view-1',
                name: 'view_file',
                argumentsJson: JSON.stringify({
                  AbsolutePath: 'C:/Users/alex/projects/nebula-api/src/middleware/rateLimiter.ts',
                }),
              },
            ],
          },
        },
        {
          type: 'CORTEX_STEP_TYPE_VIEW_FILE',
          status: 'CORTEX_STEP_STATUS_DONE',
          metadata: {
            createdAt: isoMinutesAgo(17),
            completedAt: isoMinutesAgo(17),
            toolSummary: 'Viewed src/middleware/rateLimiter.ts',
          },
          viewFile: {
            absolutePathUri: 'file:///C:/Users/alex/projects/nebula-api/src/middleware/rateLimiter.ts',
            startLine: 1,
            endLine: 26,
            numLines: 26,
            content: RATE_LIMITER_BEFORE,
          },
        },
        {
          type: 'CORTEX_STEP_TYPE_CODE_ACTION',
          status: 'CORTEX_STEP_STATUS_DONE',
          metadata: {
            createdAt: isoMinutesAgo(16),
            completedAt: isoMinutesAgo(16),
            toolSummary: 'Replaced non-atomic Redis calls with atomic Lua sliding window',
          },
          codeAction: {
            description: 'Move prune + count + ZADD + PEXPIRE into a single atomic Redis Lua script and compute exact reset timestamp from oldest entry.',
            diffStats: { additions: 33, deletions: 8 },
            actionSpec: {
              createFile: {
                overwrite: true,
                path: {
                  absoluteUri: 'file:///C:/Users/alex/projects/nebula-api/src/middleware/rateLimiter.ts',
                },
              },
            },
            actionResult: {
              edit: {
                absoluteUri: 'file:///C:/Users/alex/projects/nebula-api/src/middleware/rateLimiter.ts',
                originalContent: RATE_LIMITER_BEFORE,
              },
            },
          },
        },
        {
          type: 'CORTEX_STEP_TYPE_RUN_COMMAND',
          status: 'CORTEX_STEP_STATUS_DONE',
          metadata: {
            createdAt: isoMinutesAgo(15),
            completedAt: isoMinutesAgo(15),
            toolSummary: 'Run rate limiter burst concurrency tests',
          },
          runCommand: {
            commandLine: 'npm test -- rateLimiter.test.ts',
            cwd: 'C:\\Users\\alex\\projects\\nebula-api',
            exitCode: 0,
            combinedOutput: {
              full:
                ' RUN  v3.1.2 C:/Users/alex/projects/nebula-api\n\n' +
                ' ✓ src/middleware/__tests__/rateLimiter.test.ts (6 tests) 184ms\n' +
                '   ✓ allows requests up to configured window limit (12ms)\n' +
                '   ✓ blocks 101st request with accurate Retry-After reset timestamp (18ms)\n' +
                '   ✓ enforces exact cap under 250 parallel burst promises (100 allowed, 150 blocked) (112ms)\n' +
                '   ✓ recovers capacity immediately after oldest entry expires (21ms)\n' +
                '   ✓ isolates keys per tenant and route prefix (11ms)\n' +
                '   ✓ avoids member collisions within same millisecond via UUID (10ms)\n\n' +
                ' Test Files  1 passed (1)\n' +
                '      Tests  6 passed (6)\n' +
                '   Duration  642ms\n',
            },
          },
        },
        {
          type: 'CORTEX_STEP_TYPE_PLANNER_RESPONSE',
          status: 'CORTEX_STEP_STATUS_DONE',
          metadata: {
            createdAt: isoMinutesAgo(14),
            completedAt: isoMinutesAgo(14),
            generatorModel: 'MODEL_GOOGLE_GEMINI_2_5_PRO',
          },
          plannerResponse: {
            thinking: 'All 6 tests including the 250-way concurrent burst test passed cleanly. Summarizing root cause, fix, and verification.',
            thinkingDuration: '1.1s',
            response:
              '### Root Cause\n\n' +
              'In `src/middleware/rateLimiter.ts`, `checkRateLimit` issued three separate Redis round trips (`ZREMRANGEBYSCORE` → `ZCARD` → `ZADD`). Under concurrent bursts, dozens of requests read `count < 100` before any of them executed `ZADD`, letting ~40 extra requests slip through.\n\n' +
              '### What Changed\n\n' +
              '- Consolidated prune, count check, `ZADD`, and `PEXPIRE` into a single **atomic Redis Lua script** (`SLIDING_WINDOW_LUA`), which Redis executes serially without interleaving.\n' +
              '- Replaced `Math.random()` member suffixes with `crypto.randomUUID()` so simultaneous requests in the same millisecond never overwrite each other in the sorted set.\n' +
              '- Computed `resetAtMs` from the oldest member still inside the window (`ZRANGE key 0 0 WITHSCORES`) instead of blindly adding a full `windowMs`.\n\n' +
              '### Verification\n\n' +
              'Ran `npm test -- rateLimiter.test.ts` — **6 / 6 passed**, including the 250-way parallel burst test (**100 allowed, 150 rejected**, 0 overshoot).',
          },
        },
        {
          type: 'CORTEX_STEP_TYPE_USER_INPUT',
          status: 'CORTEX_STEP_STATUS_DONE',
          metadata: { createdAt: isoMinutesAgo(4), completedAt: isoMinutesAgo(4) },
          userInput: {
            userResponse: 'Nice! What is the latency & Redis memory impact compared to the old version?',
            items: [
              {
                text: 'Nice! What is the latency & Redis memory impact compared to the old version?',
              },
            ],
          },
        },
        {
          type: 'CORTEX_STEP_TYPE_PLANNER_RESPONSE',
          status: 'CORTEX_STEP_STATUS_DONE',
          metadata: {
            createdAt: isoMinutesAgo(3),
            completedAt: isoMinutesAgo(3),
            generatorModel: 'MODEL_GOOGLE_GEMINI_2_5_PRO',
          },
          plannerResponse: {
            thinking: 'Break down RTT reduction, EVALSHA caching in ioredis, and sorted-set memory footprint cleanly in a markdown table.',
            thinkingDuration: '0.9s',
            response:
              'Moving to the Lua script actually **reduces** p99 latency because it collapses 4 sequential network round trips into 1:\n\n' +
              '| Metric | Previous (4 commands) | Atomic Lua (`EVAL` / `EVALSHA`) |\n' +
              '|---|---|---|\n' +
              '| Redis RTTs per allowed request | 4 (`ZREMRANGEBYSCORE`, `ZCARD`, `ZADD`, `PEXPIRE`) | **1** |\n' +
              '| Burst overshoot (250 concurrent) | +38–44 reqs above cap | **0** |\n' +
              '| Memory per active key (100 limit) | ~7.4 KB | ~8.2 KB (+8 bytes/entry for UUID vs `Math.random()`) |\n' +
              '| Reset header accuracy | Coarse (`now + windowMs`) | Exact (`oldestScore + windowMs`) |\n\n' +
              'Tip: If you register the script with `redis.defineCommand("slidingRateLimit", { numberOfKeys: 1, lua: SLIDING_WINDOW_LUA })`, `ioredis` automatically uses `EVALSHA` after the first call so the Lua source is not resent on every request.\n\n' +
              '```ts\n' +
              'redis.defineCommand("slidingRateLimit", {\n' +
              '  numberOfKeys: 1,\n' +
              '  lua: SLIDING_WINDOW_LUA,\n' +
              '});\n' +
              '```',
          },
        },
      ],
    },
  ],
  [
    'conv-webgl-shader',
    {
      id: 'conv-webgl-shader',
      trajectoryId: 'traj-webgl-shader',
      projectId: 'proj-aurora-web',
      workspaceUri: 'file:///C:/Users/alex/projects/aurora-web',
      branchName: 'feat/hdr-bloom',
      summary: 'Debug WebGL bloom pass color banding on HDR displays',
      createdAt: isoMinutesAgo(62),
      updatedAt: isoMinutesAgo(48),
      status: 'CASCADE_RUN_STATUS_IDLE',
      fileDiffs: [],
      turns: [{ index: 0, startStepIndex: 0, startTime: isoMinutesAgo(62) }],
      steps: [
        {
          type: 'CORTEX_STEP_TYPE_USER_INPUT',
          status: 'CORTEX_STEP_STATUS_DONE',
          metadata: { createdAt: isoMinutesAgo(62), completedAt: isoMinutesAgo(62) },
          userInput: {
            userResponse: 'Why does the bloom mip chain show visible stair-step banding on dark gradients?',
            items: [{ text: 'Why does the bloom mip chain show visible stair-step banding on dark gradients?' }],
          },
        },
        {
          type: 'CORTEX_STEP_TYPE_PLANNER_RESPONSE',
          status: 'CORTEX_STEP_STATUS_DONE',
          metadata: { createdAt: isoMinutesAgo(60), completedAt: isoMinutesAgo(60), generatorModel: 'MODEL_GOOGLE_GEMINI_2_5_PRO' },
          plannerResponse: {
            thinking: 'Dark-gradient banding in WebGL bloom passes almost always happens when intermediate FBO textures use RGBA8 instead of RGBA16F + missing triangular dithering before final 8-bit swapchain output.',
            thinkingDuration: '1.3s',
            response:
              'Two issues compound to create the banding:\n\n' +
              '1. **8-bit intermediate render targets:** Your downsample/upsample mip chain allocates `gl.RGBA8` instead of `gl.RGBA16F` (with `EXT_color_buffer_float`). Repeated Gaussian taps quantize low-luminance tails below `1/255`.\n' +
              '2. **No final output dither:** Add a 1-LSB triangular noise dither in the final ACES tonemapping fragment shader:\n\n' +
              '```glsl\n' +
              'vec3 ditherTriangular(vec2 fragCoord) {\n' +
              '  float r = fract(sin(dot(fragCoord, vec2(12.9898, 78.233))) * 43758.5453);\n' +
              '  return vec3((r - 0.5) / 255.0);\n' +
              '}\n' +
              '```',
          },
        },
      ],
    },
  ],
  [
    'conv-pg-migration',
    {
      id: 'conv-pg-migration',
      trajectoryId: 'traj-pg-migration',
      projectId: 'proj-nebula-api',
      workspaceUri: 'file:///C:/Users/alex/projects/nebula-api',
      branchName: 'main',
      summary: 'Zero-downtime Postgres composite index migration for orders',
      createdAt: isoMinutesAgo(130),
      updatedAt: isoMinutesAgo(118),
      status: 'CASCADE_RUN_STATUS_IDLE',
      fileDiffs: [],
      turns: [{ index: 0, startStepIndex: 0, startTime: isoMinutesAgo(130) }],
      steps: [
        {
          type: 'CORTEX_STEP_TYPE_USER_INPUT',
          status: 'CORTEX_STEP_STATUS_DONE',
          metadata: { createdAt: isoMinutesAgo(130), completedAt: isoMinutesAgo(130) },
          userInput: {
            userResponse: 'Draft a safe migration to index `(tenant_id, created_at DESC)` on our 45M-row `orders` table without locking writes.',
            items: [{ text: 'Draft a safe migration to index `(tenant_id, created_at DESC)` on our 45M-row `orders` table without locking writes.' }],
          },
        },
        {
          type: 'CORTEX_STEP_TYPE_PLANNER_RESPONSE',
          status: 'CORTEX_STEP_STATUS_DONE',
          metadata: { createdAt: isoMinutesAgo(128), completedAt: isoMinutesAgo(128), generatorModel: 'MODEL_GOOGLE_GEMINI_2_5_PRO' },
          plannerResponse: {
            thinking: 'CREATE INDEX CONCURRENTLY cannot run inside an explicit transaction block, and we should cap lock_timeout so we never queue behind long-running queries.',
            thinkingDuration: '0.8s',
            response:
              'Run `CREATE INDEX CONCURRENTLY` **outside** a transaction block (`-- migrate:no-transaction`), with `statement_timeout = 0` and a defensive `lock_timeout`:\n\n' +
              '```sql\n' +
              'SET lock_timeout = \'5s\';\n' +
              'SET statement_timeout = \'0\';\n\n' +
              'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_orders_tenant_created_desc\n' +
              '  ON public.orders (tenant_id, created_at DESC)\n' +
              '  WHERE deleted_at IS NULL;\n' +
              '```\n\n' +
              'After creation, verify `indisvalid = true` in `pg_index` before dropping the legacy single-column index.',
          },
        },
      ],
    },
  ],
  [
    'conv-design-tokens',
    {
      id: 'conv-design-tokens',
      trajectoryId: 'traj-design-tokens',
      projectId: 'proj-aurora-web',
      workspaceUri: 'file:///C:/Users/alex/projects/aurora-web',
      branchName: 'ui/theme-tokens',
      summary: 'Migrate dashboard cards to CSS color-mix theme tokens',
      createdAt: isoMinutesAgo(260),
      updatedAt: isoMinutesAgo(245),
      status: 'CASCADE_RUN_STATUS_IDLE',
      fileDiffs: [],
      turns: [{ index: 0, startStepIndex: 0, startTime: isoMinutesAgo(260) }],
      steps: [
        {
          type: 'CORTEX_STEP_TYPE_USER_INPUT',
          status: 'CORTEX_STEP_STATUS_DONE',
          metadata: { createdAt: isoMinutesAgo(260), completedAt: isoMinutesAgo(260) },
          userInput: {
            userResponse: 'Convert our hardcoded slate hex colors in Card.tsx to use `--card`, `--border`, and `color-mix()` hover surfaces.',
            items: [{ text: 'Convert our hardcoded slate hex colors in Card.tsx to use `--card`, `--border`, and `color-mix()` hover surfaces.' }],
          },
        },
        {
          type: 'CORTEX_STEP_TYPE_PLANNER_RESPONSE',
          status: 'CORTEX_STEP_STATUS_DONE',
          metadata: { createdAt: isoMinutesAgo(258), completedAt: isoMinutesAgo(258), generatorModel: 'MODEL_GOOGLE_GEMINI_2_5_FLASH' },
          plannerResponse: {
            thinking: 'Replace hex classes with semantic CSS variable utilities matching light and dark themes.',
            thinkingDuration: '0.6s',
            response: 'Updated `Card.tsx` to use `bg-card border-border hover:bg-muted/70` with automatic dark/light adaptation and zero hardcoded hex values.',
          },
        },
      ],
    },
  ],
  [
    'conv-wal-compaction',
    {
      id: 'conv-wal-compaction',
      trajectoryId: 'traj-wal-compaction',
      projectId: 'proj-rust-kv',
      workspaceUri: 'file:///C:/Users/alex/projects/rust-kv-engine',
      branchName: 'fix/wal-crc',
      summary: 'Fix CRC32C mismatch during WAL segment compaction',
      createdAt: isoMinutesAgo(410),
      updatedAt: isoMinutesAgo(390),
      status: 'CASCADE_RUN_STATUS_IDLE',
      fileDiffs: [],
      turns: [{ index: 0, startStepIndex: 0, startTime: isoMinutesAgo(410) }],
      steps: [
        {
          type: 'CORTEX_STEP_TYPE_USER_INPUT',
          status: 'CORTEX_STEP_STATUS_DONE',
          metadata: { createdAt: isoMinutesAgo(410), completedAt: isoMinutesAgo(410) },
          userInput: {
            userResponse: 'Compacted WAL segments fail CRC32C verification on restart whenever a batch crosses the 32KB block boundary.',
            items: [{ text: 'Compacted WAL segments fail CRC32C verification on restart whenever a batch crosses the 32KB block boundary.' }],
          },
        },
        {
          type: 'CORTEX_STEP_TYPE_PLANNER_RESPONSE',
          status: 'CORTEX_STEP_STATUS_DONE',
          metadata: { createdAt: isoMinutesAgo(405), completedAt: isoMinutesAgo(405), generatorModel: 'MODEL_GOOGLE_GEMINI_2_5_PRO' },
          plannerResponse: {
            thinking: 'Fragmented WAL records need the record-type byte hashed before the fragment payload on both FIRST and MIDDLE/LAST chunks.',
            thinkingDuration: '1.5s',
            response: 'Found it: `WalWriter::write_fragment` hashed the full uncompressed batch length instead of the per-fragment slice length when splitting across a 32 KiB block boundary. Updated `src/wal/writer.rs` and added a fuzz test covering 31–65 KiB payloads.',
          },
        },
      ],
    },
  ],
]);

// Live subscriber tracking for real-time fake chat replies
const summarySubscribers = new Set();
const agentStateSubscribers = new Map(); // convId -> Set<stream>
const stateSubscribers = new Set();

let currentAppState = {
  agentOnboardingCompleted: 'AGENT_ONBOARDING_STATE_COMPLETED',
  lastSelectedAgentModel: 'MODEL_GOOGLE_GEMINI_2_5_PRO',
  migrateConvosIntoProjects: 'MIGRATION_STATUS_COMPLETED',
  installationUuid: 'preview-mock-install-uuid',
  seenNuxs: { uids: [] },
};

let currentUserSettings = {
  themeMode: 'THEME_MODE_DARK',
  planningMode: 1,
  verboseConversationSteps: true,
  contextUsageIndicatorEnabled: true,
};

function buildSummary(conv) {
  const lastStepIdx = Math.max(0, conv.steps.length - 1);
  return {
    summary: conv.summary,
    stepCount: conv.steps.length,
    createdTime: conv.createdAt,
    lastModifiedTime: conv.updatedAt,
    lastUserInputTime: conv.updatedAt,
    lastUserInputStepIndex: conv.turns[conv.turns.length - 1]?.startStepIndex ?? 0,
    trajectoryId: conv.trajectoryId,
    status: conv.status,
    source: 'CORTEX_TRAJECTORY_SOURCE_JETBOX',
    trajectoryType: 'CORTEX_TRAJECTORY_TYPE_CASCADE',
    notFullyIdle: conv.status === 'CASCADE_RUN_STATUS_RUNNING',
    workspaces: conv.workspaceUri
      ? [{ workspaceFolderAbsoluteUri: conv.workspaceUri, gitRootAbsoluteUri: conv.workspaceUri, branchName: conv.branchName || 'main' }]
      : [],
    annotations: {
      title: conv.summary,
    },
  };
}

function buildAgentStateUpdate(conv) {
  const indices = conv.steps.map((_, i) => i);
  return {
    update: {
      conversationId: conv.id,
      trajectoryId: conv.trajectoryId,
      status: conv.status,
      executableStatus: conv.status,
      executorLoopStatus: conv.status,
      fullyIdle: conv.status !== 'CASCADE_RUN_STATUS_RUNNING',
      turnsUpdate: {
        turns: conv.turns,
        totalLength: conv.turns.length,
      },
      contextWindowUsage: {
        usedTokens: 28450 + conv.steps.length * 420,
        maxTokens: 1000000,
      },
      trajectoryFileDiffsUpdate:
        conv.fileDiffs.length > 0
          ? {
              indices: conv.fileDiffs.map((_, i) => i),
              trajectoryFileDiffs: conv.fileDiffs,
              totalLength: conv.fileDiffs.length,
            }
          : undefined,
      mainTrajectoryUpdate: {
        trajectoryType: 'CORTEX_TRAJECTORY_TYPE_CASCADE',
        status: conv.status,
        fullyIdle: conv.status !== 'CASCADE_RUN_STATUS_RUNNING',
        stepsUpdate: {
          indices,
          steps: conv.steps,
          totalLength: conv.steps.length,
          pageBounds: { startIndex: 0, endIndexExclusive: conv.steps.length },
        },
      },
    },
  };
}

function broadcastConversationUpdate(conv) {
  const summaryMsg = { updates: { [conv.id]: buildSummary(conv) } };
  for (const s of summarySubscribers) s.send(summaryMsg);

  const subs = agentStateSubscribers.get(conv.id);
  if (subs) {
    const stateMsg = buildAgentStateUpdate(conv);
    for (const s of subs) s.send(stateMsg);
  }
}

const CLIENT_MODEL_CONFIGS = [
  {
    label: 'Gemini 2.5 Pro (Preview Mock)',
    modelOrAlias: { model: 'MODEL_GOOGLE_GEMINI_2_5_PRO' },
    supportsImages: true,
    isRecommended: true,
    description: 'Deep reasoning model for complex architecture, debugging, and code generation.',
    quotaInfo: { remainingFraction: 0.84, resetTime: new Date(Date.now() + 4 * 3600_000).toISOString() },
  },
  {
    label: 'Gemini 2.5 Flash (Preview Mock)',
    modelOrAlias: { model: 'MODEL_GOOGLE_GEMINI_2_5_FLASH' },
    supportsImages: true,
    isRecommended: false,
    description: 'Fast low-latency model for quick edits, explanations, and iteration.',
    quotaInfo: { remainingFraction: 0.96, resetTime: new Date(Date.now() + 4 * 3600_000).toISOString() },
  },
  {
    label: 'Gemini 2.5 Flash Thinking (Preview Mock)',
    modelOrAlias: { model: 'MODEL_GOOGLE_GEMINI_2_5_FLASH_THINKING' },
    supportsImages: true,
    isRecommended: false,
    description: 'Fast reasoning with step-by-step thought traces.',
    quotaInfo: { remainingFraction: 0.91, resetTime: new Date(Date.now() + 4 * 3600_000).toISOString() },
  },
];

const MODEL_CONFIG_DATA = {
  clientModelConfigs: CLIENT_MODEL_CONFIGS,
  clientModelSorts: [
    {
      name: 'Recommended',
      groups: [
        {
          groupName: 'Gemini',
          modelLabels: CLIENT_MODEL_CONFIGS.map((m) => m.label),
        },
      ],
    },
  ],
  defaultOverrideModelConfig: {
    modelOrAlias: { model: 'MODEL_GOOGLE_GEMINI_2_5_PRO' },
  },
};

const USER_STATUS_RESPONSE = {
  userStatus: {
    pro: true,
    name: 'Alex Rivera',
    email: 'alex@nebula-labs.dev',
    hasUsedAntigravity: true,
    acceptedLatestTermsOfService: true,
    cascadeModelConfigData: MODEL_CONFIG_DATA,
    planInfo: {
      planName: 'Antigravity Pro (Local Preview)',
      cascadeWebSearchEnabled: true,
      cascadeCanAutoRunCommands: true,
      canGenerateCommitMessages: true,
      knowledgeBaseEnabled: true,
      browserEnabled: true,
      canShareConversations: true,
      canAllowCascadeInBackground: true,
    },
    planStatus: {
      availablePromptCredits: 4200,
      usedPromptCredits: 800,
      availableFlowCredits: 1850,
      usedFlowCredits: 150,
    },
    userTier: {
      id: 'pro-preview',
      name: 'Antigravity Pro',
      description: 'Local restored frontend preview with mock RPC backend',
    },
  },
};

function generateFakeReply(userText) {
  const trimmed = (userText || '').trim();
  return (
    `Got it — running inside the **restored Antigravity v2.34.0 local preview**.\n\n` +
    `You asked:\n> ${trimmed.replace(/\n/g, '\n> ')}\n\n` +
    `Here is a live mock response streamed over \`StreamAgentStateUpdates\` (` +
    `\`application/grpc-web+json\`) from \`scripts/preview-server.mjs\`:\n\n` +
    `- **UI bundle:** Compiled from restored \`web/src/main/*.tsx\` (0 AST diffs across 3,128,169 AST nodes)\n` +
    `- **Styles:** Exact verbatim \`compiled_tailwind.css\` + \`jetbox.css\`\n` +
    `- **Interactive chat:** Your message was appended to the trajectory and streamed back live!`
  );
}

// ---------------------------------------------------------------------------
// ConnectRPC Router
// ---------------------------------------------------------------------------
function handleRpc(methodName, reqBody, req, res) {
  console.log(`[RPC] ${methodName} (${req.headers['content-type'] || 'none'})`);

  switch (methodName) {
    // --- Auth & User ---
    case 'HasAuthToken':
      return sendUnaryJson(req, res, { hasToken: true });
    case 'GetAuthStatus':
      return sendUnaryJson(req, res, {
        authResult: {
          hasValidAuth: true,
          isGcpTos: false,
          projectId: 'nebula-preview-prod',
          location: 'us-central1',
          grantedScopes: ['openid', 'email', 'profile'],
        },
      });
    case 'GetUserStatus':
      return sendUnaryJson(req, res, USER_STATUS_RESPONSE);
    case 'GetLocalUserInfo':
      return sendUnaryJson(req, res, {
        username: 'alex',
        homeDirUri: 'file:///C:/Users/alex',
        machineType: 'windows',
      });
    case 'GetServerConfiguration':
      return sendUnaryJson(req, res, {
        config: {
          devMode: false,
          isGoogleEnvironment: false,
          standalone: true,
          isJetski: true,
          antigravityHub: true,
          appDataDir: 'antigravity',
          subclientType: 'desktop',
          sandboxAvailable: true,
          maxNumTrackedWorkspaces: 20,
        },
      });
    case 'GetCascadeModelConfigs':
    case 'GetCommandModelConfigs':
      return sendUnaryJson(req, res, MODEL_CONFIG_DATA);
    case 'GetStatus':
    case 'Heartbeat':
      return sendUnaryJson(req, res, {});

    // --- State & Flags ---
    case 'JetboxSubscribeToState': {
      const stream = startRpcStream(req, res);
      stateSubscribers.add(stream);
      stream.send({
        appState: currentAppState,
        userConfig: {
          userSettings: currentUserSettings,
          sidecars: {},
          plugins: {},
          skills: {},
        },
      });
      res.on('close', () => stateSubscribers.delete(stream));
      return;
    }
    case 'JetboxWriteState': {
      if (reqBody?.appState) currentAppState = { ...currentAppState, ...reqBody.appState };
      if (reqBody?.userConfig?.userSettings) {
        currentUserSettings = { ...currentUserSettings, ...reqBody.userConfig.userSettings };
      }
      for (const s of stateSubscribers) {
        s.send({
          appState: currentAppState,
          userConfig: { userSettings: currentUserSettings },
        });
      }
      return sendUnaryJson(req, res, {});
    }
    case 'GetMendelFlags':
    case 'GetExperiments':
    case 'GetFeatureFlags':
    case 'SetMendelFlagOverrides':
      return sendUnaryJson(req, res, { experiments: {}, flags: {} });

    // --- Projects & Workspaces ---
    case 'ListProjects':
      return sendUnaryJson(req, res, { projectIds: PROJECTS.map((p) => p.id) });
    case 'ReadProjects': {
      const ids = reqBody?.ids || PROJECTS.map((p) => p.id);
      const found = PROJECTS.filter((p) => ids.includes(p.id));
      const foundIds = new Set(found.map((p) => p.id));
      return sendUnaryJson(req, res, {
        projects: found,
        notFoundIds: ids.filter((id) => !foundIds.has(id)),
        failedIds: [],
        errorMessages: {},
      });
    }
    case 'ReadProject': {
      const proj = PROJECTS.find((p) => p.id === reqBody?.id) || PROJECTS[0];
      return sendUnaryJson(req, res, { project: proj });
    }
    case 'ResolveFolder':
      return sendUnaryJson(req, res, { resourceType: 4, vcsType: 1 });
    case 'ProjectUpdatesStream': {
      const stream = startRpcStream(req, res);
      stream.send({ projectList: { projectIds: PROJECTS.map((p) => p.id) } });
      res.on('close', () => {});
      return;
    }
    case 'GetWorkspaceInfos':
      return sendUnaryJson(req, res, {
        workspaceInfos: PROJECTS.map((p) => ({
          workspaceUri: p.projectResources.resources[0].folderUri,
          gitRootUri: p.projectResources.resources[0].folderUri,
        })),
      });
    case 'GetRepoInfos':
      return sendUnaryJson(req, res, {
        repoInfos: [
          {
            workspaceUri: 'file:///C:/Users/alex/projects/nebula-api',
            currentRef: 'fix/atomic-rate-limiter',
            targetBranch: 'main',
            mergeBaseCommitId: '8a4f2c1',
          },
        ],
      });

    // --- Conversations & Streaming Chat ---
    case 'GetAllCascadeTrajectories': {
      const trajectorySummaries = {};
      for (const [id, conv] of CONVERSATIONS.entries()) {
        trajectorySummaries[id] = buildSummary(conv);
      }
      return sendUnaryJson(req, res, { trajectorySummaries });
    }
    case 'JetboxSubscribeToSummaries': {
      const stream = startRpcStream(req, res);
      if (!reqBody?.backend || reqBody.backend === 0 || reqBody.backend === 1) {
        summarySubscribers.add(stream);
        const updates = {};
        for (const [id, conv] of CONVERSATIONS.entries()) {
          updates[id] = buildSummary(conv);
        }
        stream.send({ updates, deletes: [] });
        res.on('close', () => summarySubscribers.delete(stream));
      } else {
        stream.send({ updates: {}, deletes: [] });
        res.on('close', () => {});
      }
      return;
    }
    case 'StreamAgentStateUpdates': {
      const convId = reqBody?.conversationId;
      const stream = startRpcStream(req, res);
      if (convId) {
        if (!agentStateSubscribers.has(convId)) agentStateSubscribers.set(convId, new Set());
        agentStateSubscribers.get(convId).add(stream);
        const conv = CONVERSATIONS.get(convId);
        if (conv) {
          stream.send(buildAgentStateUpdate(conv));
        }
        res.on('close', () => {
          agentStateSubscribers.get(convId)?.delete(stream);
        });
      } else {
        res.on('close', () => {});
      }
      return;
    }
    case 'CancelCascadeInvocation':
    case 'ForceStopCascadeTree': {
      const conv = CONVERSATIONS.get(reqBody?.cascadeId);
      if (conv) {
        conv.status = 'CASCADE_RUN_STATUS_IDLE';
        broadcastConversationUpdate(conv);
      }
      return sendUnaryJson(req, res, {});
    }
    case 'StartCascade': {
      const id = `conv-${crypto.randomUUID().slice(0, 8)}`;
      const proj = PROJECTS[0];
      const conv = {
        id,
        trajectoryId: `traj-${id}`,
        projectId: proj.id,
        workspaceUri: proj.projectResources.resources[0].folderUri,
        branchName: 'main',
        summary: 'New Conversation',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: 'CASCADE_RUN_STATUS_IDLE',
        fileDiffs: [],
        turns: [],
        steps: [],
      };
      CONVERSATIONS.set(id, conv);
      proj.projectConversations.conversations.unshift({
        conversationId: id,
        environmentId: proj.environments.environments[0].id,
      });
      broadcastConversationUpdate(conv);
      return sendUnaryJson(req, res, { cascadeId: id });
    }
    case 'SendUserCascadeMessage': {
      const convId = reqBody?.cascadeId;
      const conv = CONVERSATIONS.get(convId);
      if (conv) {
        const items = reqBody?.items || [];
        const text =
          items
            .map((it) => it?.text || '')
            .filter(Boolean)
            .join('\n') || 'Hello!';
        const now = new Date().toISOString();
        const userStepIdx = conv.steps.length;
        if (conv.steps.length === 0) {
          conv.summary = text.slice(0, 64);
        }
        conv.turns.push({ index: conv.turns.length, startStepIndex: userStepIdx, startTime: now });
        conv.steps.push({
          type: 'CORTEX_STEP_TYPE_USER_INPUT',
          status: 'CORTEX_STEP_STATUS_DONE',
          metadata: { createdAt: now, completedAt: now },
          userInput: { userResponse: text, items: [{ text }] },
        });
        conv.status = 'CASCADE_RUN_STATUS_RUNNING';
        conv.updatedAt = now;
        const replyStepIdx = conv.steps.length;
        conv.steps.push({
          type: 'CORTEX_STEP_TYPE_PLANNER_RESPONSE',
          status: 'CORTEX_STEP_STATUS_GENERATING',
          metadata: { createdAt: now, generatorModel: 'MODEL_GOOGLE_GEMINI_2_5_PRO' },
          plannerResponse: {
            thinking: 'Analyzing message inside local Antigravity preview server...',
            response: '',
          },
        });
        broadcastConversationUpdate(conv);

        setTimeout(() => {
          const doneAt = new Date().toISOString();
          conv.steps[replyStepIdx] = {
            type: 'CORTEX_STEP_TYPE_PLANNER_RESPONSE',
            status: 'CORTEX_STEP_STATUS_DONE',
            metadata: { createdAt: now, completedAt: doneAt, generatorModel: 'MODEL_GOOGLE_GEMINI_2_5_PRO' },
            plannerResponse: {
              thinking: `Parsed user prompt ("${text.slice(0, 60)}") and prepared a live mock reply over gRPC-Web streaming.`,
              thinkingDuration: '0.6s',
              response: generateFakeReply(text),
            },
          };
          conv.status = 'CASCADE_RUN_STATUS_IDLE';
          conv.updatedAt = doneAt;
          broadcastConversationUpdate(conv);
        }, 650);
      }
      return sendUnaryJson(req, res, {});
    }
    case 'UpdateConversationAnnotations': {
      const conv = CONVERSATIONS.get(reqBody?.cascadeId);
      if (conv && reqBody?.annotations?.title) {
        conv.summary = reqBody.annotations.title;
        broadcastConversationUpdate(conv);
      }
      return sendUnaryJson(req, res, {});
    }
    case 'DeleteCascadeTrajectory': {
      if (reqBody?.cascadeId) {
        CONVERSATIONS.delete(reqBody.cascadeId);
        for (const s of summarySubscribers) {
          s.send({ updates: {}, deletes: [reqBody.cascadeId] });
        }
      }
      return sendUnaryJson(req, res, {});
    }

    // --- Sidecars / Plugins / Skills / Triggers / Misc Streams ---
    case 'SubscribeToPlugins':
    case 'SubscribeToMcpServerStates':
    case 'SubscribeToSidecars':
      return sendUnimplemented(req, res);
    case 'WatchDirectory':
    case 'StreamCascadeReactiveUpdates':
    case 'StreamTerminalShellCommand': {
      const stream = startRpcStream(req, res);
      stream.send({});
      res.on('close', () => {});
      return;
    }
    case 'GetSidecars':
    case 'ListAgentPlugins':
    case 'ListBuildWithGooglePlugins':
    case 'ListTriggers':
    case 'ListLicenses':
    case 'GetSlashCommands':
    case 'GetAvailableCascadePlugins':
      return sendUnaryJson(req, res, {});
    case 'ReadDir':
      return sendUnaryJson(req, res, {
        entries: [
          { name: 'src', isDirectory: true },
          { name: 'package.json', isDirectory: false },
          { name: 'tsconfig.json', isDirectory: false },
          { name: 'README.md', isDirectory: false },
        ],
      });
    default: {
      const ct = (req.headers['content-type'] || '').toLowerCase();
      if (ct.includes('connect+json')) {
        const stream = startRpcStream(req, res);
        stream.send({});
        stream.end({});
        return;
      }
      return sendUnaryJson(req, res, {});
    }
  }
}

// ---------------------------------------------------------------------------
// HTTP Server (Static restored web/dist + gRPC-Web / ConnectRPC mock endpoints)
// ---------------------------------------------------------------------------
const server = http.createServer((req, res) => {
  const url = new URL(req.url || '/', `http://${HOST}:${PORT}`);
  const pathname = decodeURIComponent(url.pathname);

  // ConnectRPC / gRPC-Web POST endpoint: /<pkg.ServiceName>/<MethodName>
  if (req.method === 'POST' && /^\/[a-zA-Z0-9_.]+\/[A-Z][a-zA-Z0-9_]+$/.test(pathname)) {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => {
      const rawBuf = Buffer.concat(chunks);
      const body = parseRpcRequestBody(rawBuf, req.headers['content-type'] || '');
      const methodName = pathname.split('/').pop();
      try {
        handleRpc(methodName, body, req, res);
      } catch (err) {
        console.error(`[RPC ERROR] ${methodName}:`, err);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ code: 'internal', message: String(err) }));
      }
    });
    return;
  }

  // Auth exchange stub
  if (req.method === 'POST' && pathname === '/auth') {
    return sendUnaryJson(req, res, { ok: true, csrfToken: CSRF_TOKEN });
  }

  // Serve static files from web/dist/
  let relPath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  let filePath = path.join(WEB_DIST, relPath);

  // SPA fallback to index.html for client-side routes (e.g. /conversations/conv-rate-limiter)
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(WEB_DIST, 'index.html');
  }

  // Prevent directory traversal outside WEB_DIST
  const resolved = path.resolve(filePath);
  if (!resolved.startsWith(WEB_DIST)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  const ext = path.extname(resolved).toLowerCase();
  if (ext === '.html') {
    let html = fs.readFileSync(resolved, 'utf8');
    // Inject __APP_CONFIG__ in memory only (web/dist/index.html on disk stays untouched & SHA-256 verified!)
    const appConfig = {
      csrfToken: CSRF_TOKEN,
      productName: 'antigravity',
      appVersion: '2.34.0',
      releaseChannel: 'stable',
      devMode: false,
      isRemoteControl: false,
      isRemoteAgents: false,
      isByoa: false,
    };
    const bootScript =
      `<script>\n` +
      `      window.__APP_CONFIG__ = ${JSON.stringify(appConfig)};\n` +
      `      try { localStorage.setItem("agy_session_csrf_token", ${JSON.stringify(CSRF_TOKEN)}); } catch {}\n` +
      `    </script>\n  </head>`;
    html = html.replace('</head>', bootScript);
    const buf = Buffer.from(html, 'utf8');
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Length': buf.length,
      'Cache-Control': 'no-store',
    });
    res.end(buf);
    return;
  }

  const buf = fs.readFileSync(resolved);
  res.writeHead(200, {
    'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
    'Content-Length': buf.length,
    'Cache-Control': 'no-cache',
  });
  res.end(buf);
});

server.listen(PORT, HOST, () => {
  console.log(`Antigravity v2.34.0 restored frontend preview listening at http://${HOST}:${PORT}/`);
  console.log(`Serving verified build from: ${WEB_DIST}`);
  console.log(`Preloaded fake projects: ${PROJECTS.length}, fake conversations: ${CONVERSATIONS.size}`);
});
