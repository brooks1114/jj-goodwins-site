// Business details used all over the site (pages, footer, and the information
// search engines read). Change something here and it changes everywhere.

export const site = {
    name: "JJ Goodwin's Restaurant & Sports Pub",
    shortName: "JJ Goodwin's",
    tagline: "Good food. Cold drinks. Great company.",
    since: 1995,
    url: "https://www.jjgoodwinsrestaurant.com",
    phone: { display: "(603) 269-0059", href: "tel:+16032690059" },
    // Public email address (also printed on the private events pricing PDF).
    // info@jjgoodwinsrestaurant.com is meant to replace this once its
    // forwarding works; change it here and it changes on every page.
    email: "goodwinsjj@gmail.com",
    address: {
        street: "769 Suncook Valley Rd",
        city: "Center Barnstead",
        state: "NH",
        zip: "03225",
    },
    links: {
        facebook: "https://www.facebook.com/jjgoodwinsrestaurantandsportspub/",
        instagram: "https://www.instagram.com/jjgoodwinsrestaurant",
        doordash:
            "https://www.doordash.com/store/jj-goodwins-restaurant-&-sports-pub-center-barnstead-35360245/77320366/",
        directions:
            "https://www.google.com/maps/dir/?api=1&destination=769+Suncook+Valley+Rd%2C+Center+Barnstead%2C+NH+03225",
        mapEmbed:
            "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2929.7584125898537!2d-71.2841777235556!3d43.39174747111768!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e22e7f2a9e0bb3%3A0x80b3431825d4eaca!2s769%20Suncook%20Valley%20Rd%2C%20Center%20Barnstead%2C%20NH%2003225!5e0!3m2!1sen!2sus!4v1721419853207!5m2!1sen!2sus",
    },
};

// ---------------------------------------------------------------------------
// HOURS. Times use the 24-hour clock ("16:00" is 4 PM). For a closed day use
// `closed: true`. The list must stay in this order, Sunday first.
// ---------------------------------------------------------------------------
export const hoursLabel = "Winter Hours";

export const hours = [
    { day: "Sunday", open: "11:30", close: "21:00" },
    { day: "Monday", closed: true },
    { day: "Tuesday", open: "16:00", close: "22:00" },
    { day: "Wednesday", open: "16:00", close: "22:00" },
    { day: "Thursday", open: "16:00", close: "22:00" },
    { day: "Friday", open: "16:00", close: "23:00" },
    { day: "Saturday", open: "11:30", close: "23:00" },
];

// ---------------------------------------------------------------------------
// WEEKLY SPECIALS & EVENTS (from the first page of the printed menu)
// ---------------------------------------------------------------------------
export const weeklySpecials = [
    { when: "Tuesday", items: ["$10 Classic Cheeseburger"] },
    { when: "Wednesday", items: ["75¢ Wings", "Music Bingo"] },
    { when: "Thursday", items: ["Buy one pizza, get one half off", "Trivia"] },
    { when: "Thursday · Ladies Night", items: ["Half off cocktails", "Half off first appetizer"] },
    { when: "Every other Saturday", items: ["Karaoke"] },
];

export const happyHour = {
    days: "Tuesday – Friday",
    time: "4 – 5:30 PM",
    deals: ["$2 off drafts", "$2 off mixed drinks", "Small pizza & pitcher of beer $20"],
};

export const specialsNote = "Specials subject to availability.";
