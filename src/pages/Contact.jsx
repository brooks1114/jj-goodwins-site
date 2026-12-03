import React from "react";
import { Link } from "react-router-dom";
import { FaPhoneAlt, FaMapMarkerAlt, FaGlassCheers, FaBriefcase } from "react-icons/fa";
import Seo from "../components/Seo";
import PageHeader from "../components/PageHeader";
import { HoursTable, OpenStatus } from "../components/Hours";
import MapEmbed from "../components/MapEmbed";
import { SocialLinks } from "../components/Footer";
import { site } from "../data/site";
import { eventContact } from "../data/events";

export default function Contact() {
    const { address } = site;

    return (
        <>
            <Seo
                title="Contact, Hours & Directions | JJ Goodwin's, Center Barnstead NH"
                description="Call JJ Goodwin's at (603) 269-0059 or visit us at 769 Suncook Valley Rd, Center Barnstead, NH. See our hours, get directions, or ask about private events."
                path="/contact"
            />

            <PageHeader eyebrow="Get in touch" title="Contact & Hours">
                <p>Questions about the menu, tonight's specials or a big group? Give us a call or stop in.</p>
                <div className="mt-5">
                    <OpenStatus />
                </div>
            </PageHeader>

            <div className="wrap py-14">
                <div className="grid gap-5 md:grid-cols-2">
                    <div className="card">
                        <FaPhoneAlt aria-hidden="true" className="h-6 w-6 text-gold-dark" />
                        <h2 className="mt-3 text-xl font-semibold">Call Us</h2>
                        <p className="mt-1 text-ink/75">The fastest way to reach us during open hours.</p>
                        <a href={site.phone.href} className="btn-dark mt-4">
                            {site.phone.display}
                        </a>
                        <p className="mt-4 text-ink/75">
                            Or email{" "}
                            <a href={`mailto:${site.email}`} className="text-link inline-block break-all">
                                {site.email}
                            </a>
                        </p>
                    </div>

                    <div className="card">
                        <FaMapMarkerAlt aria-hidden="true" className="h-6 w-6 text-gold-dark" />
                        <h2 className="mt-3 text-xl font-semibold">Visit Us</h2>
                        <address className="mt-1 not-italic text-ink/75">
                            {address.street}, {address.city}, {address.state} {address.zip}
                        </address>
                        <a href={site.links.directions} target="_blank" rel="noopener noreferrer" className="btn-dark mt-4">
                            Get Directions
                        </a>
                    </div>

                    <div className="card">
                        <FaGlassCheers aria-hidden="true" className="h-6 w-6 text-gold-dark" />
                        <h2 className="mt-3 text-xl font-semibold">Private Events</h2>
                        <p className="mt-1 text-ink/75">
                            Planning a party? Call {eventContact.name} at{" "}
                            <a href={eventContact.phone.href} className="text-link">
                                {eventContact.phone.display}
                            </a>{" "}
                            or email{" "}
                            <a href={`mailto:${eventContact.email}`} className="text-link inline-block break-all">
                                {eventContact.email}
                            </a>
                            .
                        </p>
                        <Link to="/private-events" className="btn-outline-dark mt-4">
                            Packages & Pricing
                        </Link>
                    </div>

                    <div className="card">
                        <FaBriefcase aria-hidden="true" className="h-6 w-6 text-gold-dark" />
                        <h2 className="mt-3 text-xl font-semibold">Work With Us</h2>
                        <p className="mt-1 text-ink/75">We're always happy to meet friendly, reliable people.</p>
                        <Link to="/employment-application" className="btn-outline-dark mt-4">
                            Job Application
                        </Link>
                    </div>
                </div>

                <div className="mt-14 grid gap-10 lg:grid-cols-2">
                    <div>
                        <h2 className="heading mb-5">Hours</h2>
                        <HoursTable />
                        <div className="mt-8">
                            <p className="eyebrow mb-3">Follow along</p>
                            <SocialLinks className="text-ink" />
                        </div>
                    </div>
                    <MapEmbed />
                </div>
            </div>
        </>
    );
}
