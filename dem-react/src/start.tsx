// Starts the app. Loaded by main.tsx as its own (hashed) chunk.

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App";
import { loadBoot } from "./lib/boot";
import { applyCssVars } from "./theme/cssVars";
import "./theme/glass.css";
import "./theme/hierarchy.css";
import "./theme/hierarchy-horizontal.css";
import "./theme/hierarchy-canvas.css";
import "./theme/hierarchy-levels.css";
import "./theme/shell.css";
import "./theme/rail-motion.css";
import "./theme/rail.css";
import "./theme/dashboard.css";
import "./theme/alerts.css";
import "./theme/drawer.css";
import "./theme/motion.css";

applyCssVars();

loadBoot().then(() => {
	createRoot(document.getElementById("root")!).render(
		<StrictMode>
			<App />
		</StrictMode>,
	);
});
