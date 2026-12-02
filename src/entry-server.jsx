// Build-time entry point: turns one page into HTML text. Used only by
// scripts/prerender.mjs during `npm run build`; it never runs in the browser.
import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider } from "react-helmet-async";
import App, { routerFuture } from "./App";

export function render(url) {
    const helmetContext = {};
    const html = renderToString(
        <React.StrictMode>
            <HelmetProvider context={helmetContext}>
                <StaticRouter location={url} future={routerFuture}>
                    <App />
                </StaticRouter>
            </HelmetProvider>
        </React.StrictMode>
    );
    return { html, helmet: helmetContext.helmet };
}
