import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/unbounded/wght.css";
import "@fontsource-variable/figtree/wght.css";
import "@fontsource-variable/caveat/wght.css";
import "./index.css";
import App from "./App.jsx";

const root = document.getElementById("root");
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// No site publicado o HTML já vem pronto; no desenvolvimento, não.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
