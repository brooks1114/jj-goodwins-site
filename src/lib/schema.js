// "Structured data": a machine-readable description of the business and its
// menu that Google and other search engines read (visitors never see it).
// Everything is built from the files in src/data, so there is nothing to
// update here when hours, prices or the phone number change.
import { site, hours } from "../data/site";
import { menuSections } from "../data/menu";

export function restaurantSchema() {
    return {
        "@context": "https://schema.org",
        "@type": ["Restaurant", "BarOrPub"],
        "@id": `${site.url}/#restaurant`,
        name: site.name,
        url: `${site.url}/`,
        image: [`${site.url}/assets/share.jpg`, `${site.url}/assets/upstairs-bar-1200.webp`, `${site.url}/assets/upstairs-lounge-1200.webp`],
        logo: `${site.url}/assets/logo-badge.png`,
        telephone: "+1-603-269-0059",
        email: site.email,
        priceRange: "$$",
        servesCuisine: ["American", "Pub food", "Pizza", "Burgers"],
        foundingDate: String(site.since),
        address: {
            "@type": "PostalAddress",
            streetAddress: site.address.street,
            addressLocality: site.address.city,
            addressRegion: site.address.state,
            postalCode: site.address.zip,
            addressCountry: "US",
        },
        openingHoursSpecification: hours
            .filter((entry) => !entry.closed)
            .map((entry) => ({
                "@type": "OpeningHoursSpecification",
                dayOfWeek: `https://schema.org/${entry.day}`,
                opens: entry.open,
                closes: entry.close,
            })),
        menu: `${site.url}/menu`,
        hasMenu: { "@id": `${site.url}/menu#menu` },
        sameAs: [site.links.facebook, site.links.instagram],
    };
}

export function menuSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "Menu",
        "@id": `${site.url}/menu#menu`,
        name: `${site.shortName} Menu`,
        url: `${site.url}/menu`,
        hasMenuSection: menuSections
            .filter((section) => section.items.length > 0)
            .map((section) => ({
                "@type": "MenuSection",
                name: section.title,
                hasMenuItem: section.items.map((item) => ({
                    "@type": "MenuItem",
                    name: item.name,
                    ...(item.description ? { description: item.description } : {}),
                    ...(item.price != null
                        ? { offers: { "@type": "Offer", price: item.price.toFixed(2), priceCurrency: "USD" } }
                        : {}),
                })),
            })),
    };
}
