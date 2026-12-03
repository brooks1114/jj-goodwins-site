import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { site } from "../data/site";
import { navLinks } from "./Navbar";
import { HoursTable } from "./Hours";

export function SocialLinks({ className = "" }) {
    const iconClass = "flex h-11 w-11 items-center justify-center rounded-full border border-current transition hover:text-gold";
    return (
        <div className={`flex gap-3 ${className}`}>
            <a href={site.links.facebook} target="_blank" rel="noopener noreferrer" aria-label={`${site.shortName} on Facebook`} className={iconClass}>
                <FaFacebook aria-hidden="true" className="h-5 w-5" />
            </a>
            <a href={site.links.instagram} target="_blank" rel="noopener noreferrer" aria-label={`${site.shortName} on Instagram`} className={iconClass}>
                <FaInstagram aria-hidden="true" className="h-5 w-5" />
            </a>
        </div>
    );
}

export default function Footer() {
    const { address } = site;
    return (
        // Extra bottom padding on phones leaves room for the action bar.
        <footer className="on-dark border-t border-line bg-ink pb-24 pt-14 text-cream md:pb-10">
            <div className="wrap grid gap-10 md:grid-cols-2 lg:grid-cols-[1fr_1.3fr_1.5fr_0.7fr]">
                <div>
                    <img
                        src="/assets/logo-badge.webp"
                        alt={site.name}
                        width="480"
                        height="238"
                        loading="lazy"
                        className="h-16 w-auto rounded-md bg-white p-1"
                    />
                    <p className="mt-4 text-cream/75">
                        {site.tagline} Serving {address.city} since {site.since}.
                    </p>
                    <SocialLinks className="mt-5 text-cream/80" />
                </div>

                <div>
                    <p className="eyebrow mb-3">Visit</p>
                    <address className="not-italic leading-relaxed text-cream/85">
                        {address.street}
                        <br />
                        {address.city}, {address.state} {address.zip}
                    </address>
                    <p className="mt-3">
                        <a href={site.links.directions} target="_blank" rel="noopener noreferrer" className="text-link hover:text-gold">
                            Get directions
                        </a>
                    </p>
                    <p className="mt-3">
                        <a href={site.phone.href} className="text-link hover:text-gold">
                            {site.phone.display}
                        </a>
                    </p>
                    <p className="mt-3">
                        <a href={`mailto:${site.email}`} className="text-link break-all hover:text-gold lg:text-sm xl:text-base">
                            {site.email}
                        </a>
                    </p>
                </div>

                <div>
                    <HoursTable dark />
                </div>

                <div>
                    <p className="eyebrow mb-3">Explore</p>
                    <ul className="space-y-2 text-cream/85">
                        {navLinks.map((link) => (
                            <li key={link.to}>
                                <Link to={link.to} className="hover:text-gold">
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <a href={site.links.doordash} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                                Order on DoorDash
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="wrap mt-10 border-t border-line pt-6 text-sm text-cream/60">
                © {new Date().getFullYear()} {site.name}
            </div>
        </footer>
    );
}
