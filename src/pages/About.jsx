import React from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import PageHeader from "../components/PageHeader";
import { SocialLinks } from "../components/Footer";
import { site, happyHour } from "../data/site";
import { photos } from "../data/photos";
import { PhotoCard } from "../components/Photo";

const features = [
    { title: "Every big game", text: "Sports packages including NFL football, on TVs all around the upstairs bar." },
    { title: "Live music & karaoke", text: "Bands downstairs and karaoke every other Saturday." },
    { title: "Trivia & music bingo", text: "Music Bingo on Wednesdays and Trivia on Thursdays." },
    { title: "Pool, darts & jukebox", text: "Pool tables and a loaded jukebox downstairs, dartboards upstairs." },
    { title: "Happy hour", text: `${happyHour.days}, ${happyHour.time}. ${happyHour.deals.slice(0, 2).join(" and ")}.` },
    { title: "Family friendly", text: "A kids menu, room for big tables, and free popcorn while you wait." },
];

export default function About() {
    return (
        <>
            <Seo
                title="About JJ Goodwin's | Restaurant & Sports Pub in Center Barnstead, NH"
                description="Learn about JJ Goodwin's, a family-friendly restaurant and sports pub in Center Barnstead, NH, revitalized in 2025 with a new bar, outdoor deck, live music, pool, darts and every big game."
                path="/about"
            />

            <PageHeader eyebrow={`Since ${site.since}`} title="About JJ Goodwin's">
                <p>A Center Barnstead gathering place for great food, cold drinks and good company.</p>
            </PageHeader>

            <div className="wrap grid gap-12 py-14 lg:grid-cols-5">
                <div className="space-y-5 text-lg leading-relaxed text-ink/85 lg:col-span-3">
                    <p>
                        JJ Goodwin's, a beloved cornerstone of Center Barnstead, NH, was proudly revitalized in the
                        summer of 2025 under new ownership, bringing back its iconic name and vibrant spirit. Housed in
                        a charming two-story building at {site.address.street}, our family-friendly restaurant and
                        sports pub offers something for everyone.
                    </p>
                    <p>
                        <strong className="text-ink">Upstairs</strong> is wide open: our newly renovated bar, TVs
                        everywhere, dartboards, and plenty of seating for large parties. It opens onto our outdoor deck for a meal
                        in the fresh air, and it's where we host{" "}
                        <Link to="/private-events" className="text-link">
                            private events
                        </Link>
                        .
                    </p>
                    <p>
                        <strong className="text-ink">Downstairs</strong> is the traditional pub: lively evenings with
                        live music, a jukebox loaded with your favorites, pool tables, and complimentary popcorn to
                        keep the good times rolling.
                    </p>
                    <p>
                        Our bartenders mix new specialty drinks every week, the kitchen turns out pub classics made to
                        order, and there's a special nearly every night we're open. Whether you're here for a family
                        dinner, a night out with friends, or to cheer on your team, come visit us and experience the
                        warmth and energy of our reimagined pub!
                    </p>
                    <div className="flex flex-wrap gap-3 pt-2">
                        <Link to="/menu" className="btn-dark">
                            See the Menu
                        </Link>
                        <Link to="/contact" className="btn-outline-dark">
                            Hours & Directions
                        </Link>
                    </div>
                </div>

                <div className="lg:col-span-2">
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                        <PhotoCard photo={photos.upstairsBar} shape="aspect-[3/2]" sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw" />
                        <PhotoCard photo={photos.deck} shape="aspect-[3/2]" sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw" />
                    </div>
                    <div className="mt-6">
                        <p className="eyebrow mb-3">Follow along</p>
                        <SocialLinks className="text-ink" />
                    </div>
                </div>
            </div>

            <section className="on-dark bg-ink py-16 text-cream" aria-labelledby="features-heading">
                <div className="wrap">
                    <p className="eyebrow mb-3">What you'll find</p>
                    <h2 id="features-heading" className="heading">
                        More Than a Meal
                    </h2>
                    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {features.map((feature) => (
                            <div key={feature.title} className="card-dark">
                                <h3 className="text-lg font-semibold text-gold">{feature.title}</h3>
                                <p className="mt-2 leading-relaxed text-cream/80">{feature.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
