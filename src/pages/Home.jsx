import React from "react";
import { Link } from "react-router-dom";
import { FaBeer, FaTv, FaUmbrellaBeach, FaMusic, FaGlassCheers, FaMapMarkerAlt, FaPhoneAlt, FaClock } from "react-icons/fa";
import Seo from "../components/Seo";
import { HoursTable, OpenStatus } from "../components/Hours";
import MapEmbed from "../components/MapEmbed";
import FacebookFeed from "../components/FacebookFeed";
import { site, weeklySpecials, happyHour, specialsNote, hoursLabel } from "../data/site";
import { eventRoom } from "../data/events";
import { photos } from "../data/photos";
import { PhotoCard } from "../components/Photo";
import { restaurantSchema } from "../lib/schema";

// The three "what's here" cards on the home page.
const spaces = [
    {
        icon: FaTv,
        title: "Upstairs",
        text: "A wide-open room with a full bar, TVs everywhere you look for the big game, a lounge with leather sofas, dartboards, and plenty of seating for large parties.",
    },
    {
        icon: FaMusic,
        title: "Downstairs",
        text: "The classic pub: pool tables, a loaded jukebox, live music, karaoke nights and free popcorn.",
    },
    {
        icon: FaUmbrellaBeach,
        title: "The Deck",
        text: "Step outside for a meal or a cold one in the fresh air on our outdoor deck when the weather's right.",
    },
];

export default function Home() {
    const { address } = site;

    return (
        <>
            <Seo
                title="JJ Goodwin's Restaurant & Sports Pub | Center Barnstead, NH"
                description="Burgers, wings, pizza and cold drinks at JJ Goodwin's, Center Barnstead's neighborhood restaurant and sports pub since 1995. Two bars, an outdoor deck, trivia, karaoke and every big game."
                path="/"
                jsonLd={restaurantSchema()}
                verification="EnCJElGtG6cVkR-THdw_M4aTZh8Y9scmTlWWMM7V89E"
            />

            {/* Hero */}
            <section className="on-dark relative isolate overflow-hidden bg-ink text-cream">
                <img
                    src="/assets/deck-1536.webp"
                    srcSet="/assets/deck-800.webp 860w, /assets/deck-1536.webp 1536w"
                    sizes="100vw"
                    alt="The outdoor deck at JJ Goodwin's, with umbrella tables overlooking the pines"
                    width="1536"
                    height="1300"
                    fetchpriority="high"
                    className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_45%]"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/75 to-ink/40" />

                <div className="wrap flex min-h-[min(78vh,40rem)] flex-col justify-end pb-14 pt-32 sm:min-h-[min(72vh,44rem)] sm:pb-20">
                    <p className="eyebrow mb-4">
                        {address.city}, {address.state} · Since {site.since}
                    </p>
                    <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
                        Good food. Cold drinks. <span className="text-gold">Great company.</span>
                    </h1>
                    <p className="mt-5 max-w-2xl text-lg text-cream/85 sm:text-xl">
                        Your neighborhood restaurant and sports pub on Suncook Valley Road. Two floors, two bars, an
                        outdoor deck, and every big game on TV.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-4">
                        <Link to="/menu" className="btn-gold">
                            View Menu
                        </Link>
                        <a href={site.links.doordash} target="_blank" rel="noopener noreferrer" className="btn-outline">
                            Order Online
                        </a>
                        <OpenStatus />
                    </div>
                </div>
            </section>

            {/* Quick facts */}
            <section className="on-dark border-t border-line bg-pine text-cream" aria-label="Location, phone and hours">
                <div className="wrap grid gap-6 py-8 sm:grid-cols-3">
                    <a href={site.links.directions} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4">
                        <FaMapMarkerAlt aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-gold" />
                        <span>
                            <span className="block font-display uppercase tracking-wider group-hover:text-gold">Find us</span>
                            <span className="text-cream/75">
                                {address.street}, {address.city}, {address.state}
                            </span>
                        </span>
                    </a>
                    <a href={site.phone.href} className="group flex items-start gap-4">
                        <FaPhoneAlt aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-gold" />
                        <span>
                            <span className="block font-display uppercase tracking-wider group-hover:text-gold">Call us</span>
                            <span className="text-cream/75">{site.phone.display}</span>
                        </span>
                    </a>
                    <a href="#visit" className="group flex items-start gap-4">
                        <FaClock aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-gold" />
                        <span>
                            <span className="block font-display uppercase tracking-wider group-hover:text-gold">{hoursLabel}</span>
                            <span className="text-cream/75">Tue–Sun · Closed Mondays</span>
                        </span>
                    </a>
                </div>
            </section>

            {/* Weekly specials */}
            <section className="py-16 sm:py-20" aria-labelledby="specials-heading">
                <div className="wrap">
                    <p className="eyebrow mb-3">Every week at JJ's</p>
                    <h2 id="specials-heading" className="heading">
                        Weekly Specials & Events
                    </h2>

                    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {weeklySpecials.map((special) => (
                            <div key={special.when} className="card">
                                <h3 className="text-lg font-semibold text-brick">{special.when}</h3>
                                <ul className="mt-2 space-y-1 text-lg">
                                    {special.items.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}

                        <div className="on-dark rounded-xl bg-ink p-6 text-cream shadow-sm">
                            <h3 className="flex items-center gap-2 text-lg font-semibold text-gold">
                                <FaBeer aria-hidden="true" /> Happy Hour
                            </h3>
                            <p className="mt-1 font-display uppercase tracking-wider text-cream/80">
                                {happyHour.days} · {happyHour.time}
                            </p>
                            <ul className="mt-2 space-y-1 text-lg">
                                {happyHour.deals.map((deal) => (
                                    <li key={deal}>{deal}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <p className="mt-5 text-sm text-ink/60">{specialsNote}</p>
                </div>
            </section>

            {/* The space */}
            <section className="on-dark bg-ink py-16 text-cream sm:py-20" aria-labelledby="space-heading">
                <div className="wrap">
                    <p className="eyebrow mb-3">Room for everyone</p>
                    <h2 id="space-heading" className="heading">
                        Two Floors, Two Bars & a Deck
                    </h2>
                    <div className="mt-8 grid gap-6 lg:grid-cols-2">
                        <div className="grid grid-cols-2 content-start gap-4">
                            <PhotoCard
                                photo={photos.upstairsBar}
                                dark
                                shape="aspect-[3/2]"
                                sizes="(min-width: 1024px) 50vw, 100vw"
                                className="col-span-2"
                            />
                            <PhotoCard photo={photos.upstairsLounge} dark sizes="(min-width: 1024px) 25vw, 50vw" />
                            <PhotoCard photo={photos.deck} dark sizes="(min-width: 1024px) 25vw, 50vw" />
                        </div>
                        <div className="grid content-start gap-4">
                            {spaces.map(({ icon: Icon, title, text }) => (
                                <div key={title} className="card-dark flex gap-5">
                                    <Icon aria-hidden="true" className="mt-1 h-8 w-8 shrink-0 text-gold" />
                                    <div>
                                        <h3 className="text-xl font-semibold">{title}</h3>
                                        <p className="mt-2 leading-relaxed text-cream/80">{text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="mt-8">
                        <Link to="/about" className="btn-outline">
                            More about JJ's
                        </Link>
                    </div>
                </div>
            </section>

            {/* Private events */}
            <section className="bg-gold py-14 text-ink" aria-labelledby="events-heading">
                <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                    <div className="flex items-start gap-5">
                        <FaGlassCheers aria-hidden="true" className="mt-1 hidden h-10 w-10 shrink-0 sm:block" />
                        <div>
                            <h2 id="events-heading" className="text-3xl font-semibold leading-tight">
                                Host Your Party at JJ's
                            </h2>
                            <p className="mt-2 max-w-xl text-lg">
                                Birthdays, team banquets, showers and company gatherings for up to {eventRoom.capacity}{" "}
                                guests, with your own private bar and bartender.
                            </p>
                        </div>
                    </div>
                    <Link to="/private-events" className="btn-dark shrink-0">
                        Private Events
                    </Link>
                </div>
            </section>

            {/* Facebook */}
            <section className="py-16 sm:py-20" aria-labelledby="news-heading">
                <div className="wrap grid items-start gap-10 lg:grid-cols-2">
                    <div>
                        <p className="eyebrow mb-3">What's happening</p>
                        <h2 id="news-heading" className="heading">
                            The Latest from JJ's
                        </h2>
                        <p className="mt-4 max-w-md text-lg leading-relaxed text-ink/80">
                            Dinner specials, live music, game-day plans and last-minute changes all go up on our
                            Facebook page first. Follow along so you never miss a thing.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-3">
                            <a href={site.links.facebook} target="_blank" rel="noopener noreferrer" className="btn-dark">
                                Follow on Facebook
                            </a>
                            <a href={site.links.instagram} target="_blank" rel="noopener noreferrer" className="btn-outline-dark">
                                Instagram
                            </a>
                        </div>
                    </div>
                    <FacebookFeed />
                </div>
            </section>

            {/* Visit */}
            <section id="visit" className="border-t border-ink/10 bg-paper py-16 sm:py-20" aria-labelledby="visit-heading">
                <div className="wrap grid gap-10 lg:grid-cols-2">
                    <div>
                        <p className="eyebrow mb-3">Come on by</p>
                        <h2 id="visit-heading" className="heading">
                            Visit Us
                        </h2>
                        <address className="mt-4 text-lg not-italic leading-relaxed">
                            {address.street}
                            <br />
                            {address.city}, {address.state} {address.zip}
                        </address>
                        <div className="mt-5 flex flex-wrap gap-3">
                            <a href={site.links.directions} target="_blank" rel="noopener noreferrer" className="btn-dark">
                                Get Directions
                            </a>
                            <a href={site.phone.href} className="btn-outline-dark">
                                Call {site.phone.display}
                            </a>
                        </div>
                        <div className="mt-8 max-w-md">
                            <HoursTable />
                        </div>
                    </div>
                    <MapEmbed />
                </div>
            </section>
        </>
    );
}
