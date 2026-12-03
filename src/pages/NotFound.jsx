import React from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";

export default function NotFound() {
    return (
        <>
            <Seo
                title="Page Not Found | JJ Goodwin's"
                description="Sorry, that page doesn't exist."
                path="/404"
                noindex
            />
            <div className="on-dark flex min-h-[60vh] flex-col items-center justify-center bg-ink px-5 py-20 text-center text-cream">
                <p className="eyebrow mb-3">404</p>
                <h1 className="text-4xl font-semibold sm:text-5xl">Page Not Found</h1>
                <p className="mt-4 text-lg text-cream/80">Sorry, the page you're looking for doesn't exist.</p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Link to="/" className="btn-gold">
                        Back to Home
                    </Link>
                    <Link to="/menu" className="btn-outline">
                        See the Menu
                    </Link>
                </div>
            </div>
        </>
    );
}
