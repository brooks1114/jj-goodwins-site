// THE MENU, typed out from the printed menu pages (public/assets/menu-2.jpg to
// menu-4.jpg). The Menu page and the menu information given to search engines
// are both built from this list.
//
// To change a price, edit the number. To add a dish, copy a line and edit it.
//   name         what it is called
//   price        number, no dollar sign (leave it out for "ask your server")
//   description  optional small print under the name
//   raw: true    adds the * for the raw/undercooked notice at the bottom

export const menuSections = [
    {
        id: "appetizers",
        title: "Appetizers",
        items: [
            {
                name: "Wings",
                price: 15,
                raw: true,
                description:
                    "Dry rubs: Garlic Jalapeño, Kick'n Chix, Chili Lime Tajín, Cajun, Salt & Vinegar. Sauces: Buffalo, BBQ, Garlic Parmesan, Teriyaki.",
            },
            {
                name: "App Sampler",
                price: 20,
                raw: true,
                description: "Mozzarella sticks, pork dumplings, wings and potato skins.",
            },
            { name: "Potato Skins", price: 14, description: "Four skins topped with scallions." },
            { name: "Mozzarella Sticks", price: 14, description: "Original or Buffalo." },
            { name: "Fried Pork Dumplings", price: 14, raw: true, description: "With Szechuan sauce." },
            { name: "Bang Bang Shrimp", price: 15, raw: true, description: "Crispy shrimp in creamy, sweet and spicy sauce." },
            { name: "Loaded Nachos", price: 17, raw: true, description: "Chicken +$4; beef +$5; pulled pork +$4." },
            {
                name: "Queso Bacon Cheesy Tots",
                price: 15,
                raw: true,
                description: "Crispy tots with queso or beer cheese, bacon & scallions.",
            },
            { name: "Quesadilla", price: 14, raw: true, description: "Buffalo/BBQ chicken or pulled pork +$2; veggies +$1.50." },
            { name: "Shrimp Cocktail", price: 14, raw: true },
            { name: "Fried Pickle Spears", price: 12, description: "With chipotle ranch." },
            { name: "Chicken Tenders", price: 14, raw: true },
            { name: "Cheese Curds", price: 12 },
            { name: "Pretzel Nuggets", price: 12, description: "With beer cheese." },
            { name: "Spinach Artichoke Dip", price: 15, description: "With tortilla chips." },
            { name: "Veggie Egg Rolls", price: 10, description: "Three veggie egg rolls." },
        ],
    },
    {
        id: "soups-salads",
        title: "Soups & Salads",
        items: [
            { name: "Clam Chowder", price: 8, raw: true },
            { name: "French Onion Soup", price: 7 },
            { name: "Caesar Salad", price: 12 },
            { name: "House Garden Salad", price: 13 },
            { name: "Side House or Caesar", price: 6 },
        ],
        notes: [
            { label: "Salad add-ons", text: "Chicken* +$5 • Salmon* +$5 • Shrimp* +$6 • Steak Tips* +$8" },
            {
                label: "Dressings",
                text: "Ranch, Blue Cheese, Honey Mustard, Thousand Island, Creamy Italian, Caesar, Balsamic Vinaigrette.",
            },
        ],
    },
    {
        id: "burgers-sandwiches",
        title: "Burgers & Sandwiches",
        intro: "All burgers are 8 oz. Served with fries and a pickle. Cheese: American, Cheddar, Provolone or Swiss.",
        items: [
            { name: "Classic Cheeseburger", price: 18, raw: true },
            { name: "Mushroom Swiss Burger", price: 20, raw: true },
            { name: "Bacon Cheeseburger", price: 21, raw: true },
            { name: "Blue Cheese Burger", price: 20, raw: true },
            {
                name: "Volcano Burger",
                price: 21,
                raw: true,
                description: "Melted cheddar, crispy bacon, crunchy onion rings and BBQ sauce.",
            },
            { name: "Bacon Cheeseburger Club", price: 22, raw: true },
            { name: "Pulled Pork Sandwich", price: 17, raw: true },
            { name: "Philly Cheesesteak", price: 18, raw: true, description: "Mushrooms or peppers +$2." },
            { name: "Crispy Chicken Sandwich", price: 14, raw: true },
            { name: "Fried Haddock Sandwich", price: 18, raw: true },
            { name: "Classic Reuben", price: 18, raw: true },
        ],
    },
    {
        id: "entrees",
        title: "Entrées",
        items: [
            { name: "Chicken Tender Basket", price: 16, raw: true, description: "With fries." },
            {
                name: "House-Marinated Steak Tips (9 oz)",
                price: 22,
                raw: true,
                description: "Served with broccoli and rice or baked potato.",
            },
            { name: "Fish & Chips", price: 24, raw: true },
            { name: "Hand-Breaded Chicken Parmesan", price: 19, raw: true, description: "With linguine and garlic bread." },
            {
                name: "Salmon Dinner (6 oz)",
                price: 22,
                raw: true,
                description: "With baked potato or rice pilaf and broccoli; side substitutions available.",
            },
        ],
    },
    {
        id: "sides",
        title: "Sides",
        items: [],
        notes: [
            { label: "Included sides", text: "Fries, hand-cut onion rings, rice pilaf, broccoli, baked potato." },
            { label: "Upgraded sides", text: "Sweet potato fries +$3; loaded baked potato +$3." },
        ],
    },
    {
        id: "kids",
        title: "Kids Menu",
        items: [
            { name: "Chicken Fingers", price: 10, raw: true },
            { name: "Cheeseburger", price: 10, raw: true },
            { name: "Grilled Cheese", price: 6 },
            { name: "Spaghetti & Meatball", price: 8, raw: true },
        ],
    },
    {
        id: "pizza",
        title: "Pizzas",
        items: [
            { name: "10-inch Bar Cheese Pizza", price: 13 },
            { name: "16-inch Cheese Pizza", price: 18 },
            { name: "Meat Lovers", price: 26, raw: true, description: "Pepperoni, sausage, ham, meatball." },
            { name: "Veggie Lovers", price: 24, description: "Peppers, onions, mushrooms, tomato, broccoli, black olives." },
            { name: "Margherita", price: 24, description: "Fresh mozzarella, ricotta, tomato, basil." },
            { name: "Supreme", price: 24, raw: true, description: "Pepperoni, sausage, mushroom, pepper, onion, black olives." },
            { name: "Big Mac", price: 24, raw: true, description: "Hamburger, lettuce, tomato, pickle, onion, cheese, Big Mac sauce." },
            { name: "Reuben", price: 23, raw: true, description: "Thousand Island, slow-cooked corned beef, sauerkraut." },
            {
                name: "Hawaiian Alfredo Pizza",
                price: 24,
                raw: true,
                description: "Alfredo sauce, mozzarella, ham, pineapple, red pepper flakes.",
            },
        ],
        notes: [
            {
                label: "Standard toppings",
                text: "Bar +$1.50 each / Large +$2.50 each. Pepperoni, sausage, ham, meatball, hamburger, grilled or fried chicken, bacon, onion, pepper, mushroom, black olives, garlic, broccoli, pineapple.",
            },
            { label: "Fresh mozzarella or ricotta", text: "Bar +$3 / Large +$4." },
            { label: "Pizza details", text: "House-made marinara. Gluten-free crust +$3." },
        ],
    },
    {
        id: "desserts",
        title: "Desserts",
        items: [
            { name: "Giant Chocolate Chip Cookie", price: 10, description: "With vanilla ice cream and whipped cream." },
            {
                name: "Chocolate Glazed Lava Cake",
                price: 10,
                description: "Vanilla ice cream and whipped cream available at no charge.",
            },
        ],
    },
];

export const rawNotice =
    "Items marked with an asterisk* may be raw or undercooked; poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness, especially if you have certain medical conditions. Please state all allergies for all members of your party prior to ordering.";

export const menuDisclaimer = "Menu items and prices are subject to change.";

// Pictures of the printed menu, shown at the bottom of the Menu page.
export const printedMenuImages = [
    { src: "/assets/menu-1.jpg", alt: "Printed menu page 1: hours, weekly specials and happy hour" },
    { src: "/assets/menu-2.jpg", alt: "Printed menu page 2: appetizers, soups and salads" },
    { src: "/assets/menu-3.jpg", alt: "Printed menu page 3: burgers, sandwiches, entrées, sides and kids menu" },
    { src: "/assets/menu-4.jpg", alt: "Printed menu page 4: pizzas and desserts" },
];
