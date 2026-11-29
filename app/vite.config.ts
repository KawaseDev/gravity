import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, transformWithEsbuild, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));

const STANDALONE_TS_BUNDLES: Array<[string, string]> = [
  ['src/bundles/page_agent_bundle.ts', 'page_agent_bundle.js'],
  ['src/bundles/page_facade_bundle.ts', 'page_facade_bundle.js'],
  ['src/bundles/workers/shiki_worker.ts', 'workers/shiki_worker.js'],
];

function standaloneTsBundlesPlugin(): Plugin {
  const rootDir = ROOT_DIR;
  return {
    name: 'standalone-ts-bundles',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const cleanUrl = (req.url || '').split('?')[0].replace(/^\/+/, '');
        const match = STANDALONE_TS_BUNDLES.find(([, outRel]) => outRel === cleanUrl);
        if (!match) return next();
        try {
          const srcPath = path.join(rootDir, match[0]);
          const code = fs.readFileSync(srcPath, 'utf8');
          const result = await transformWithEsbuild(code, srcPath, {
            loader: 'ts',
            target: 'es2022',
            minify: false,
          });
          res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
          res.end(result.code);
        } catch (err) {
          next(err as Error);
        }
      });
    },
    async closeBundle() {
      const outDir = path.join(rootDir, 'dist');
      for (const [srcRel, outRel] of STANDALONE_TS_BUNDLES) {
        const srcPath = path.join(rootDir, srcRel);
        const dstPath = path.join(outDir, outRel);
        const code = fs.readFileSync(srcPath, 'utf8');
        const result = await transformWithEsbuild(code, srcPath, {
          loader: 'ts',
          target: 'es2022',
          minify: true,
        });
        fs.mkdirSync(path.dirname(dstPath), { recursive: true });
        fs.writeFileSync(dstPath, result.code, 'utf8');
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), standaloneTsBundlesPlugin()],
  build: {
    outDir: 'dist',
    target: 'es2022',
    sourcemap: false,
    chunkSizeWarningLimit: 20000,
  },
  server: {
    host: '127.0.0.1',
    port: 5173,
    proxy: {
      '^/[a-zA-Z0-9_.]+/[A-Z][a-zA-Z0-9_]+$': 'http://127.0.0.1:4173',
      '/auth': 'http://127.0.0.1:4173',
    },
  },
});
