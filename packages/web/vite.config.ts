import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import path from "path";
import runableAnalyticsPlugin from "./vite/__plugins/runable-analytics-plugin";
import honoDevPlugin from "./vite/__plugins/hono-dev-plugin";
import assetOptimizerPlugin from "./vite/__plugins/asset-optimizer-plugin";
import ports from "../../__ports.cjs";

const root = path.resolve(__dirname, "../..");

// Holds the platform analytics script (runable.js) until the visitor accepts
// analytics in the consent banner. The script stays in the page, but browsers
// do not run a text/plain script; enableAnalytics() in studio.tsx runs it.
function analyticsConsentGatePlugin(): Plugin {
  return {
    name: "analytics-consent-gate",
    enforce: "post",
    transformIndexHtml(html) {
      return html.replace(
        /<script([^>]*)src="\/runable\.js"([^>]*)><\/script>/,
        (_match, before: string, after: string) =>
          `<script${before}src="/runable.js"${after} type="text/plain" data-consent="analytics"></script>`,
      );
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, root, "");
  Object.assign(process.env, env);

  return {
    // All env files live at the repo root — keep Vite's own env loading there too,
    // so packages/web/.env* files can never shadow the root .env.
    envDir: root,
    plugins: [
      honoDevPlugin(),
      react(),
      runableAnalyticsPlugin(),
      tailwind(),
      assetOptimizerPlugin(),
      analyticsConsentGatePlugin(),
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src/web"),
      },
    },
    server: {
      port: ports.website,
      strictPort: true,
      allowedHosts: true,
      hmr: { overlay: false },
      cors: false,
    },
  };
});
