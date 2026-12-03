import React from "react";
import { site } from "../data/site";

export default function MapEmbed({ className = "" }) {
    return (
        <iframe
            title={`Map showing ${site.shortName} at ${site.address.street}`}
            src={site.links.mapEmbed}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            className={`h-80 w-full rounded-xl border-0 lg:h-full lg:min-h-[22rem] ${className}`}
        />
    );
}
