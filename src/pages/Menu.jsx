import React from "react";
import Seo from "../components/Seo";
import PageHeader from "../components/PageHeader";
import { site, weeklySpecials, happyHour } from "../data/site";
import { menuSections, rawNotice, menuDisclaimer, printedMenuImages } from "../data/menu";
import { menuSchema } from "../lib/schema";

function MenuSection({ section }) {
    return (
        <section id={section.id} aria-labelledby={`${section.id}-heading`} className="mb-10 break-inside-avoid-column">
            <h2 id={`${section.id}-heading`} className="border-b-2 border-gold pb-2 text-2xl font-semibold text-brick">
                {section.title}
            </h2>
            {section.intro ? <p className="mt-3 text-ink/70">{section.intro}</p> : null}

            {section.items.length > 0 ? (
                <ul className="mt-2 divide-y divide-ink/10">
                    {section.items.map((item) => (
                        <li key={item.name} className="py-3">
                            <div className="flex items-baseline justify-between gap-4">
                                <h3 className="font-sans text-lg font-semibold normal-case tracking-normal">
                                    {item.name}
                                    {item.raw ? <span aria-label="see notice below">*</span> : null}
                                </h3>
                                {item.price != null ? (
                                    <span className="shrink-0 font-display text-lg tracking-wide">${item.price}</span>
                                ) : null}
                            </div>
                            {item.description ? <p className="mt-0.5 text-ink/70">{item.description}</p> : null}
                        </li>
                    ))}
                </ul>
            ) : null}

            {section.notes ? (
                <dl className="mt-4 space-y-3 rounded-lg bg-cream p-4">
                    {section.notes.map((note) => (
                        <div key={note.label}>
                            <dt className="font-semibold">{note.label}</dt>
                            <dd className="text-ink/75">{note.text}</dd>
                        </div>
                    ))}
                </dl>
            ) : null}
        </section>
    );
}

export default function Menu() {
    return (
        <>
            <Seo
                title="Menu | JJ Goodwin's Restaurant & Sports Pub, Center Barnstead NH"
                description="See the full JJ Goodwin's menu with prices: wings, appetizers, 8 oz burgers, steak tips, fish & chips, pizza, kids meals and desserts, plus weekly specials and happy hour."
                path="/menu"
                jsonLd={menuSchema()}
            />

            <PageHeader eyebrow="Eat & drink" title="Our Menu">
                <p>Pub favorites made to order. Dine in, or get it delivered with DoorDash.</p>
                <div className="mt-6 flex flex-wrap gap-3">
                    <a href={site.links.doordash} target="_blank" rel="noopener noreferrer" className="btn-gold">
                        Order Online
                    </a>
                    <a href={site.phone.href} className="btn-outline">
                        Call {site.phone.display}
                    </a>
                </div>
            </PageHeader>

            {/* Jump links */}
            <nav aria-label="Menu sections" className="sticky top-[73px] z-30 border-b border-ink/10 bg-cream/95 backdrop-blur sm:top-[81px]">
                <div className="wrap flex gap-2 overflow-x-auto py-3">
                    {menuSections.map((section) => (
                        <a
                            key={section.id}
                            href={`#${section.id}`}
                            className="shrink-0 rounded-full border border-ink/20 bg-paper px-4 py-1.5 font-display text-sm uppercase tracking-wider hover:border-ink hover:bg-ink hover:text-cream"
                        >
                            {section.title}
                        </a>
                    ))}
                    <a
                        href="#specials"
                        className="shrink-0 rounded-full border border-gold-dark bg-gold/20 px-4 py-1.5 font-display text-sm uppercase tracking-wider hover:bg-gold"
                    >
                        Specials
                    </a>
                </div>
            </nav>

            <div className="wrap py-12">
                <div className="rounded-2xl border border-ink/10 bg-paper p-6 shadow-sm sm:p-10">
                    <div className="gap-12 lg:columns-2">
                        {menuSections.map((section) => (
                            <MenuSection key={section.id} section={section} />
                        ))}
                    </div>

                    <p className="mt-10 border-t border-ink/10 pt-6 text-sm leading-relaxed text-ink/70">{rawNotice}</p>
                    <p className="mt-2 text-sm text-ink/70">{menuDisclaimer}</p>
                </div>

                {/* Specials */}
                <section id="specials" aria-labelledby="specials-heading" className="on-dark mt-10 rounded-2xl bg-ink p-6 text-cream sm:p-10">
                    <h2 id="specials-heading" className="text-2xl font-semibold text-gold">
                        Weekly Specials & Happy Hour
                    </h2>
                    <dl className="mt-5 grid gap-x-10 gap-y-4 sm:grid-cols-2">
                        {weeklySpecials.map((special) => (
                            <div key={special.when} className="border-b border-line pb-3">
                                <dt className="font-display uppercase tracking-wider text-gold-light">{special.when}</dt>
                                <dd className="text-lg">{special.items.join(" · ")}</dd>
                            </div>
                        ))}
                        <div className="border-b border-line pb-3">
                            <dt className="font-display uppercase tracking-wider text-gold-light">
                                Happy Hour · {happyHour.days} · {happyHour.time}
                            </dt>
                            <dd className="text-lg">{happyHour.deals.join(" · ")}</dd>
                        </div>
                    </dl>
                    <p className="mt-4 text-sm text-cream/60">Closed Mondays. Specials subject to availability.</p>
                </section>

                {/* Printed menu */}
                <details className="mt-10 rounded-2xl border border-ink/10 bg-paper p-6">
                    <summary className="cursor-pointer font-display text-lg uppercase tracking-wider">
                        See the printed menu
                    </summary>
                    <div className="mt-6 grid gap-6 sm:grid-cols-2">
                        {printedMenuImages.map((image) => (
                            <img
                                key={image.src}
                                src={image.src}
                                alt={image.alt}
                                loading="lazy"
                                width="540"
                                height="700"
                                className="h-auto w-full rounded-lg border border-ink/10"
                            />
                        ))}
                    </div>
                </details>
            </div>
        </>
    );
}
