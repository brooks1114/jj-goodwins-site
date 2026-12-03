import React, { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import MobileBar from "./components/MobileBar";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import PrivateEvents from "./pages/PrivateEvents";
import About from "./pages/About";
import Contact from "./pages/Contact";
import EmploymentApplication from "./pages/EmploymentApplication";
import NotFound from "./pages/NotFound";

// Opts in to the newer react-router behaviour (keeps the browser console quiet).
export const routerFuture = { v7_startTransition: true, v7_relativeSplatPath: true };

// Start each page at the top (unless the link points at a section, like #visit).
function ScrollToTop() {
    const { pathname, hash } = useLocation();
    useEffect(() => {
        if (!hash) window.scrollTo({ top: 0, behavior: "instant" });
    }, [pathname, hash]);
    return null;
}

// Adding a page? Also add its address to the "pages" list in
// scripts/prerender.mjs so it is published as a real page and listed in the
// sitemap, and add it to navLinks in components/Navbar.jsx if it belongs in
// the navigation bar.
export default function App() {
    return (
        <div className="flex min-h-screen flex-col">
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
            >
                Skip to content
            </a>
            <ScrollToTop />
            <Navbar />
            <main id="main" className="flex-1">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/menu" element={<Menu />} />
                    <Route path="/private-events" element={<PrivateEvents />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/employment-application" element={<EmploymentApplication />} />
                    {/* Old addresses from pages that no longer exist. Their
                        content now lives on the Menu and Home pages. Keep
                        these in step with "redirects" in scripts/prerender.mjs. */}
                    <Route path="/daily-specials" element={<Navigate to="/menu" replace />} />
                    <Route path="/happy-hour" element={<Navigate to="/menu" replace />} />
                    <Route path="/gallery" element={<Navigate to="/" replace />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
            <Footer />
            <MobileBar />
        </div>
    );
}
