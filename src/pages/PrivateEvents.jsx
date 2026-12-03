import React from "react";
import { FaUsers, FaCocktail, FaUtensils, FaPhoneAlt, FaEnvelope, FaFilePdf } from "react-icons/fa";
import Seo from "../components/Seo";
import PageHeader from "../components/PageHeader";
import { site } from "../data/site";
import { photos } from "../data/photos";
import { PhotoCard } from "../components/Photo";
import {
    eventRoom,
    eventContact,
    foodPackages,
    barPackages,
    extraBarHour,
    minimumSpend,
    minimumSpendNote,
    pricingGuidePdf,
} from "../data/events";

const dollars = (amount) => `$${amount.toLocaleString("en-US")}`;

function PackageTable({ caption, packages }) {
    return (
        <>
        {/* Phones: one card per package (a wide table would not fit) */}
        <ul className="space-y-4 sm:hidden" aria-label={caption}>
            {packages.map((pkg) => (
                <li key={pkg.name} className="card">
                    <h3 className="text-lg font-semibold text-brick">{pkg.name}</h3>
                    <p className="mt-1 text-ink/80">{pkg.includes}</p>
                    <dl className="mt-4 flex gap-10">
                        <div>
                            <dt className="text-sm text-ink/60">Per person</dt>
                            <dd className="font-display text-2xl">{dollars(pkg.perPerson)}</dd>
                        </div>
                        <div>
                            <dt className="text-sm text-ink/60">Up to {eventRoom.capacity} guests</dt>
                            <dd className="font-display text-2xl">{dollars(pkg.flat)}</dd>
                        </div>
                    </dl>
                </li>
            ))}
        </ul>

        {/* Larger screens: a table */}
        <div className="hidden overflow-x-auto rounded-xl border border-ink/10 bg-paper shadow-sm sm:block">
            <table className="w-full text-left">
                <caption className="sr-only">{caption}</caption>
                <thead className="bg-ink font-display text-sm uppercase tracking-wider text-cream">
                    <tr>
                        <th scope="col" className="px-5 py-3 font-normal">Package</th>
                        <th scope="col" className="px-5 py-3 font-normal">Includes</th>
                        <th scope="col" className="px-5 py-3 text-right font-normal">Per person</th>
                        <th scope="col" className="px-5 py-3 text-right font-normal">Up to {eventRoom.capacity} guests</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-ink/10">
                    {packages.map((pkg) => (
                        <tr key={pkg.name}>
                            <th scope="row" className="px-5 py-4 font-display text-lg uppercase tracking-wide text-brick">
                                {pkg.name}
                            </th>
                            <td className="px-5 py-4 text-ink/80">{pkg.includes}</td>
                            <td className="px-5 py-4 text-right font-display text-lg">{dollars(pkg.perPerson)}</td>
                            <td className="px-5 py-4 text-right font-display text-lg">{dollars(pkg.flat)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        </>
    );
}

const gallery = [
    photos.eventTables,
    photos.eventBar,
    photos.eventRoom,
    photos.buffetEntrees,
    photos.buffetAppetizers,
    photos.upstairsLounge,
];

export default function PrivateEvents() {
    const highlights = [
        { icon: FaUsers, title: `Up to ${eventRoom.capacity} guests`, text: "Birthdays, showers, team banquets, reunions and company gatherings." },
        { icon: FaCocktail, title: "Private bar & bartender", text: "Included with every event. Add drink tickets or an open bar." },
        { icon: FaUtensils, title: `From ${dollars(foodPackages[0].perPerson)} per person`, text: "Three food packages, from salad-entrée-dessert to premium entrées." },
    ];

    return (
        <>
            <Seo
                title="Private Events & Function Room | JJ Goodwin's, Center Barnstead NH"
                description="Book a private party at JJ Goodwin's in Center Barnstead, NH. Event room for up to 40 guests with a private bar and bartender. Food packages from $35 per person; open bar options."
                path="/private-events"
            />

            <PageHeader eyebrow="Parties & gatherings" title="Private Events">
                <p>
                    Celebrate upstairs at JJ's. Our event room seats up to {eventRoom.capacity} guests and comes with
                    your own private bar and bartender.
                </p>
                <div className="mt-6">
                    <a href={eventContact.phone.href} className="btn-gold">
                        <FaPhoneAlt aria-hidden="true" className="h-4 w-4" /> Call {eventContact.name}: {eventContact.phone.display}
                    </a>
                </div>
            </PageHeader>

            <div className="wrap py-14">
                <div className="grid gap-5 md:grid-cols-3">
                    {highlights.map(({ icon: Icon, title, text }) => (
                        <div key={title} className="card">
                            <Icon aria-hidden="true" className="h-7 w-7 text-gold-dark" />
                            <h2 className="mt-3 text-xl font-semibold">{title}</h2>
                            <p className="mt-1 text-ink/75">{text}</p>
                        </div>
                    ))}
                </div>

                <section className="mt-14" aria-labelledby="space-heading">
                    <p className="eyebrow mb-2">Upstairs at JJ's</p>
                    <h2 id="space-heading" className="heading">
                        See the Space
                    </h2>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {gallery.map((photo) => (
                            <PhotoCard key={photo.caption} photo={photo} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                        ))}
                    </div>
                </section>

                <section className="mt-14" aria-labelledby="food-heading">
                    <p className="eyebrow mb-2">Room included</p>
                    <h2 id="food-heading" className="heading">
                        Food Packages
                    </h2>
                    <div className="mt-6">
                        <PackageTable caption="Food-only event packages" packages={foodPackages} />
                    </div>
                </section>

                <section className="mt-14" aria-labelledby="bar-heading">
                    <p className="eyebrow mb-2">Room included</p>
                    <h2 id="bar-heading" className="heading">
                        Food + Bar Packages
                    </h2>
                    <div className="mt-6">
                        <PackageTable caption="Food and alcohol event packages" packages={barPackages} />
                    </div>
                    <p className="mt-3 text-ink/75">{extraBarHour}</p>
                </section>

                <section className="mt-14 grid gap-6 md:grid-cols-2" aria-labelledby="details-heading">
                    <div className="card">
                        <h2 id="details-heading" className="text-xl font-semibold">
                            Minimum Spend
                        </h2>
                        <ul className="mt-3 divide-y divide-ink/10">
                            {minimumSpend.map((row) => (
                                <li key={row.when} className="flex justify-between gap-4 py-2 text-lg">
                                    <span>{row.when}</span>
                                    <span className="font-display">{dollars(row.amount)}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-3 text-ink/75">{minimumSpendNote}</p>
                    </div>
                    <div className="card">
                        <h2 className="text-xl font-semibold">Good to Know</h2>
                        <p className="mt-3 text-ink/80">{eventRoom.taxNote}</p>
                        <p className="mt-3 text-ink/80">
                            The "up to {eventRoom.capacity} guests" price is a flat rate for the whole event. Pricing
                            and packages are subject to change; {eventContact.name} will confirm the details when you
                            book.
                        </p>
                    </div>
                </section>

                <section className="on-dark mt-14 rounded-2xl bg-ink p-8 text-center text-cream sm:p-12" aria-labelledby="book-heading">
                    <h2 id="book-heading" className="heading">
                        Ready to Book?
                    </h2>
                    <p className="mx-auto mt-3 max-w-xl text-lg text-cream/80">
                        Call {eventContact.name}
                        {eventContact.email ? " or send us an email" : ""} to check your date and plan the details.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                        <a href={eventContact.phone.href} className="btn-gold">
                            <FaPhoneAlt aria-hidden="true" className="h-4 w-4" /> {eventContact.phone.display}
                        </a>
                        {eventContact.email ? (
                            <a href={`mailto:${eventContact.email}`} className="btn-outline normal-case tracking-normal">
                                <FaEnvelope aria-hidden="true" className="h-4 w-4" /> {eventContact.email}
                            </a>
                        ) : null}
                    </div>
                    <p className="mt-6">
                        <a href={pricingGuidePdf} target="_blank" rel="noopener noreferrer" className="text-link hover:text-gold">
                            <FaFilePdf aria-hidden="true" className="mr-2 inline h-4 w-4" />
                            Printable pricing guide (PDF)
                        </a>
                    </p>
                    <p className="mt-4 text-sm text-cream/60">
                        {site.address.street}, {site.address.city}, {site.address.state}
                    </p>
                </section>
            </div>
        </>
    );
}
