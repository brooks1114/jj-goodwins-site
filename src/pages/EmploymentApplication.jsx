import React from "react";
import { FaDownload } from "react-icons/fa";
import Seo from "../components/Seo";
import PageHeader from "../components/PageHeader";
import { site } from "../data/site";

export default function EmploymentApplication() {
    return (
        <>
            <Seo
                title="Jobs & Employment Application | JJ Goodwin's, Center Barnstead NH"
                description="Join the team at JJ Goodwin's Restaurant & Sports Pub in Center Barnstead, NH. Download the employment application, fill it out, and bring it in."
                path="/employment-application"
            />

            <PageHeader eyebrow="Join the team" title="Work at JJ Goodwin's">
                <p>We're always happy to meet friendly, reliable people who'd like to join us.</p>
            </PageHeader>

            <div className="wrap py-14">
                <div className="grid gap-10 lg:grid-cols-5">
                    <div className="lg:col-span-2">
                        <h2 className="heading">How to Apply</h2>
                        <ol className="mt-5 space-y-4 text-lg text-ink/85">
                            <li className="flex gap-4">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink font-display text-cream">1</span>
                                Download and print the application.
                            </li>
                            <li className="flex gap-4">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink font-display text-cream">2</span>
                                Fill it out as completely as you can.
                            </li>
                            <li className="flex gap-4">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink font-display text-cream">3</span>
                                <span>
                                    Bring it in during business hours, at {site.address.street}. Have a resume? Bring
                                    that along too.
                                </span>
                            </li>
                        </ol>
                        <a href="/assets/application.pdf" download className="btn-gold mt-8">
                            <FaDownload aria-hidden="true" className="h-4 w-4" /> Download Application (PDF)
                        </a>
                        <p className="mt-6 text-ink/70">
                            Prints best on standard letter-size paper (8.5" x 11"). Questions about current openings?
                            Call{" "}
                            <a href={site.phone.href} className="text-link">
                                {site.phone.display}
                            </a>{" "}
                            or stop by.
                        </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:col-span-3">
                        <img
                            src="/assets/application-front.jpg"
                            alt="JJ Goodwin's employment application, front page"
                            loading="lazy"
                            width="800"
                            height="1100"
                            className="h-auto w-full rounded-lg border border-ink/10 shadow-sm"
                        />
                        <img
                            src="/assets/application-back.jpg"
                            alt="JJ Goodwin's employment application, back page"
                            loading="lazy"
                            width="800"
                            height="1100"
                            className="h-auto w-full rounded-lg border border-ink/10 shadow-sm"
                        />
                    </div>
                </div>
            </div>
        </>
    );
}
