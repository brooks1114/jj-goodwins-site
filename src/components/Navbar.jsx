import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaPhoneAlt } from "react-icons/fa";
import { site } from "../data/site";

// The links in the top navigation bar, in order.
export const navLinks = [
    { to: "/menu", label: "Menu" },
    { to: "/private-events", label: "Private Events" },
    { to: "/about", label: "About" },
    { to: "/employment-application", label: "Jobs" },
    { to: "/contact", label: "Contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const linkClass = ({ isActive }) =>
        `font-display uppercase tracking-widest transition ${
            isActive ? "text-gold" : "text-cream hover:text-gold"
        }`;

    return (
        <header className="sticky top-0 z-50 border-b border-line bg-ink/95 backdrop-blur">
            <div className="wrap flex items-center justify-between gap-4 py-3">
                <Link to="/" aria-label={`${site.shortName} home`} onClick={() => setIsOpen(false)}>
                    <img
                        src="/assets/logo-badge.webp"
                        alt={site.name}
                        width="480"
                        height="238"
                        className="h-12 w-auto rounded-md bg-white p-1 sm:h-14"
                    />
                </Link>

                <nav aria-label="Main navigation" className="hidden items-center gap-7 text-sm lg:flex">
                    {navLinks.map((link) => (
                        <NavLink key={link.to} to={link.to} className={linkClass}>
                            {link.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="flex items-center gap-4">
                    <a
                        href={site.phone.href}
                        className="hidden items-center gap-2 font-display tracking-wider text-cream hover:text-gold sm:flex"
                    >
                        <FaPhoneAlt aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
                        {site.phone.display}
                    </a>
                    <a
                        href={site.links.doordash}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-gold hidden px-4 py-2 text-sm md:inline-flex"
                    >
                        Order Online
                    </a>
                    <button
                        type="button"
                        className="rounded-md p-2 text-cream lg:hidden"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label={isOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isOpen}
                        aria-controls="mobile-nav"
                    >
                        <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                            />
                        </svg>
                    </button>
                </div>
            </div>

            <nav
                id="mobile-nav"
                aria-label="Main navigation"
                className={`${isOpen ? "block" : "hidden"} border-t border-line bg-ink lg:hidden`}
            >
                <div className="wrap flex flex-col py-2">
                    <NavLink to="/" end className={(s) => `${linkClass(s)} py-3 text-lg`} onClick={() => setIsOpen(false)}>
                        Home
                    </NavLink>
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            className={(s) => `${linkClass(s)} border-t border-line py-3 text-lg`}
                            onClick={() => setIsOpen(false)}
                        >
                            {link.label}
                        </NavLink>
                    ))}
                </div>
            </nav>
        </header>
    );
}
