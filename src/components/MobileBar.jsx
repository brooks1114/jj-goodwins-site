// Phone-only bar pinned to the bottom of the screen with the four things
// visitors most often want: call, directions, the menu, and ordering.
import React from "react";
import { Link } from "react-router-dom";
import { FaPhoneAlt, FaMapMarkerAlt, FaUtensils, FaShoppingBag } from "react-icons/fa";
import { site } from "../data/site";

const itemClass =
    "flex flex-col items-center justify-center gap-1 py-2.5 font-display text-xs uppercase tracking-wider text-cream active:bg-pine";

export default function MobileBar() {
    return (
        <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-line bg-ink md:hidden">
            <a href={site.phone.href} className={itemClass}>
                <FaPhoneAlt aria-hidden="true" className="h-5 w-5 text-gold" />
                Call
            </a>
            <a href={site.links.directions} target="_blank" rel="noopener noreferrer" className={itemClass}>
                <FaMapMarkerAlt aria-hidden="true" className="h-5 w-5 text-gold" />
                Directions
            </a>
            <Link to="/menu" className={itemClass}>
                <FaUtensils aria-hidden="true" className="h-5 w-5 text-gold" />
                Menu
            </Link>
            <a href={site.links.doordash} target="_blank" rel="noopener noreferrer" className={itemClass}>
                <FaShoppingBag aria-hidden="true" className="h-5 w-5 text-gold" />
                Order
            </a>
        </nav>
    );
}
