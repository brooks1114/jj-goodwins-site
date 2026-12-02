import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
// Daily Specials, Happy Hour and Gallery are hidden for now (out of date).
// To restore one: uncomment its import and route below, remove its redirect,
// uncomment its link in Navbar.jsx, and move it from "redirects" to "pages"
// in scripts/prerender.mjs.
// import DailySpecials from "./pages/DailySpecials";
// import HappyHour from "./pages/HappyHour";
import About from "./pages/About";
// import Gallery from "./pages/Gallery"; // Hidden for now (see note above).
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import EmploymentApplication from "./pages/EmploymentApplication";

// Opts in to the newer react-router behaviour (keeps the browser console quiet).
export const routerFuture = { v7_startTransition: true, v7_relativeSplatPath: true };

// Adding a page? Also add its address to the "pages" list in
// scripts/prerender.mjs so it is published as a real page and listed in the
// sitemap.
export default function App() {
    return (
        <div className="min-h-screen">
            <Navbar />
            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/menu" element={<Menu />} />
                    {/* <Route path="/daily-specials" element={<DailySpecials />} /> */}
                    {/* <Route path="/happy-hour" element={<HappyHour />} /> */}
                    <Route path="/daily-specials" element={<Navigate to="/menu" replace />} />
                    <Route path="/happy-hour" element={<Navigate to="/menu" replace />} />
                    <Route path="/about" element={<About />} />
                    {/* <Route path="/gallery" element={<Gallery />} /> */}
                    <Route path="/gallery" element={<Navigate to="/" replace />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/employment-application" element={<EmploymentApplication />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
        </div>
    );
}
