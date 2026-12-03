// PRIVATE EVENTS, typed out from the Private Event Room Pricing Guide
// (public/assets/private-events-pricing.pdf). Shown on the Private Events page.
// If prices change here, the PDF needs replacing too (same file name).
import { site } from "./site";

export const pricingGuidePdf = "/assets/private-events-pricing.pdf";

export const eventRoom = {
    capacity: 40,
    included: "Private bar & bartender included",
    taxNote: "All pricing is subject to 8.5% NH Meals & Rooms Tax and 20% gratuity.",
};

export const eventContact = {
    name: "Danni",
    phone: { display: "(603) 730-2848", href: "tel:+16037302848" },
    // Same address as the rest of the site (set in site.js).
    email: site.email,
};

export const foodPackages = [
    { name: "Bronze", perPerson: 35, flat: 1400, includes: "Salad • Entrée • Dessert" },
    { name: "Silver", perPerson: 45, flat: 1800, includes: "2 Appetizers • Entrée • Dessert" },
    { name: "Gold", perPerson: 55, flat: 2200, includes: "Premium Entrées • 2 Appetizers • Dessert • Coffee/Tea" },
];

export const barPackages = [
    { name: "Silver with Alcohol", perPerson: 60, flat: 2400, includes: "Food package + 2 drink tickets" },
    { name: "Gold with Alcohol", perPerson: 75, flat: 3000, includes: "Food package + 3-hour open bar (beer, wine, well)" },
    { name: "Platinum", perPerson: 90, flat: 3600, includes: "Food package + 3-hour open bar (premium liquor & cocktails)" },
];

export const extraBarHour = "Extra bar hour: +$10–$15 per guest.";

export const minimumSpend = [
    { when: "Weekdays & Sundays", amount: 1500 },
    { when: "Fridays & Saturdays", amount: 2000 },
];

export const minimumSpendNote = "If the minimum is not met, the difference will be charged as a room fee.";
