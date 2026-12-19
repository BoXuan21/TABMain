import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);

// Tell the intro (index.html) that the page is rendered and the curtain may lift.
requestAnimationFrame(() => window.__tabReady?.());
