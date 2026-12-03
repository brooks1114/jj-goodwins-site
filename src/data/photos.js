// PHOTOS used around the site. Each photo is saved in public/assets in two
// sizes so phones download the small one. `sources` lists [file name, width].
// `alt` is the description read aloud by screen readers and seen by Google.
// The full-size originals are kept in the source-photos/ folder (not published).

export const photos = {
    deck: {
        sources: [["deck-800.webp", 860], ["deck-1536.webp", 1536]],
        width: 1536,
        height: 1300,
        alt: "Umbrella tables on the outdoor deck at JJ Goodwin's",
        caption: "The deck",
    },
    upstairsBar: {
        sources: [["upstairs-bar-640.webp", 640], ["upstairs-bar-1200.webp", 1200]],
        width: 1200,
        height: 800,
        alt: "The upstairs bar at JJ Goodwin's, with stools along a wood bar top and TVs above",
        caption: "The upstairs bar",
    },
    upstairsLounge: {
        sources: [["upstairs-lounge-640.webp", 640], ["upstairs-lounge-1200.webp", 1200]],
        width: 1200,
        height: 900,
        alt: "Leather sofas and armchairs around a coffee table under a wall-mounted TV in the upstairs lounge",
        caption: "The lounge",
    },
    eventTables: {
        sources: [["event-tables-640.webp", 640], ["event-tables-1200.webp", 1200]],
        width: 1200,
        height: 900,
        alt: "Long tables set with tablecloths and flowers for a private party upstairs at JJ Goodwin's",
        caption: "Set for a party",
    },
    eventBar: {
        sources: [["event-bar-640.webp", 640], ["event-bar-1200.webp", 1200]],
        width: 1200,
        height: 900,
        alt: "The upstairs bar decorated with balloons for a private event",
        caption: "Your own bar & bartender",
    },
    eventRoom: {
        sources: [["event-room-640.webp", 640], ["event-room-960.webp", 960]],
        width: 960,
        height: 720,
        alt: "A buffet table and seating set up by the windows for a private event",
        caption: "Room for a buffet",
    },
    buffetEntrees: {
        sources: [["buffet-entrees-640.webp", 640], ["buffet-entrees-1200.webp", 1200]],
        width: 1200,
        height: 900,
        alt: "Buffet trays of sliced beef, chicken with mushrooms, mashed potatoes and broccoli",
        caption: "Dinner buffet",
    },
    buffetAppetizers: {
        sources: [["buffet-appetizers-640.webp", 640], ["buffet-appetizers-1200.webp", 1200]],
        width: 1200,
        height: 900,
        alt: "Buffet trays of loaded nachos and potato skins",
        caption: "Appetizers",
    },
};
