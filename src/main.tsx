import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/tokens.css";
import "./styles/global.css";
import { CONTENT } from "./content";
import Page from "./components/Page";

for (const [k, v] of Object.entries(CONTENT.vars)) document.documentElement.style.setProperty(k, v);
createRoot(document.getElementById("root")!).render(<StrictMode><Page /></StrictMode>);
