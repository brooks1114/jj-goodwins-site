import React from "react";

// Shows one entry from src/data/photos.js. The browser picks the small or
// large file by itself. `sizes` tells it roughly how wide the photo is shown.
export default function Photo({ photo, sizes = "(min-width: 768px) 33vw, 100vw", className = "" }) {
    const largest = photo.sources[photo.sources.length - 1];
    return (
        <img
            src={`/assets/${largest[0]}`}
            srcSet={photo.sources.map(([file, width]) => `/assets/${file} ${width}w`).join(", ")}
            sizes={sizes}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            loading="lazy"
            className={className}
        />
    );
}

// A photo with a small caption bar underneath. `dark` is for dark backgrounds.
export function PhotoCard({ photo, sizes, dark = false, shape = "aspect-[4/3]", className = "" }) {
    return (
        <figure className={`overflow-hidden rounded-xl border shadow-sm ${dark ? "border-line bg-pine" : "border-ink/10 bg-paper"} ${className}`}>
            <Photo photo={photo} sizes={sizes} className={`${shape} w-full object-cover`} />
            <figcaption className={`px-4 py-2.5 font-display text-sm uppercase tracking-wider ${dark ? "text-cream/85" : "text-ink/80"}`}>
                {photo.caption}
            </figcaption>
        </figure>
    );
}
