// Browser entry point.
import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import "@fontsource-variable/oswald";
import "@fontsource-variable/inter";
import "./index.css";
import App, { routerFuture } from "./App";

const container = document.getElementById("root");

const app = (
    <React.StrictMode>
        <HelmetProvider>
            <BrowserRouter future={routerFuture}>
                <App />
            </BrowserRouter>
        </HelmetProvider>
    </React.StrictMode>
);

// The published site ships each page as ready-made HTML (scripts/prerender.mjs),
// tagged with the address it was made for. When that matches the address being
// visited, React attaches to the existing HTML. Otherwise (the local dev server,
// or the "not found" page being served for some other address) it draws the
// page from scratch.
const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";

if (container.dataset.prerendered === currentPath) {
    hydrateRoot(container, app);
} else {
    container.replaceChildren();
    createRoot(container).render(app);
}
