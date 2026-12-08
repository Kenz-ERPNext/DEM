// Dev: `DEM_SITE=oasis yarn dev` serves http://localhost:8081/dem/ and proxies the Frappe
// API to the local bench. Build: `dem.js` + `dem.css` in dem/public/app, loaded by
// dem/www/dem.html.

import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vitest/config";

const BENCH = process.env.DEM_BENCH_URL || "http://127.0.0.1:8000";
const SITE = process.env.DEM_SITE;

export default defineConfig(({ command }) => ({
	plugins: [react()],
	base: command === "build" ? "/assets/dem/app/" : "/",
	resolve: {
		alias: { "@": path.resolve(__dirname, "src") },
	},
	server: {
		port: 8081,
		proxy: {
			"^/(api|assets|files|private)": {
				target: BENCH,
				headers: SITE ? { Host: SITE } : undefined,
			},
		},
	},
	build: {
		outDir: "../dem/public/app",
		emptyOutDir: true,
		cssCodeSplit: false,
		rollupOptions: {
			input: path.resolve(__dirname, "src/main.tsx"),
			output: {
				entryFileNames: "dem.js",
				chunkFileNames: "chunks/[name]-[hash].js",
				// Keep Vite's preload helper out of dem.js: chunks would import "../dem.js", a
				// second copy of the entry next to the "dem.js?v=..." the page loads.
				manualChunks: (id) => (id.includes("vite/preload-helper") ? "preload" : undefined),
				assetFileNames: (asset) =>
					asset.names?.some((name) => name.endsWith(".css"))
						? "dem.css"
						: "assets/[name]-[hash][extname]",
			},
		},
	},
	test: {
		environment: "jsdom",
	},
}));
