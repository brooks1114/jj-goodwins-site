// Shows the latest posts from the restaurant's Facebook page, so news and
// specials posted there appear on the site with no extra work.
//
// Facebook's embed needs a fixed width (180 to 500 pixels), so the box is
// measured in the visitor's browser first and the feed is loaded to fit.
import React, { useEffect, useRef, useState } from "react";
import { FaFacebook } from "react-icons/fa";
import { site } from "../data/site";

const HEIGHT = 640;

export default function FacebookFeed() {
    const box = useRef(null);
    const [width, setWidth] = useState(null);

    useEffect(() => {
        if (box.current) {
            setWidth(Math.max(180, Math.min(500, Math.floor(box.current.clientWidth))));
        }
    }, []);

    const src =
        width &&
        "https://www.facebook.com/plugins/page.php?" +
            new URLSearchParams({
                href: site.links.facebook,
                tabs: "timeline",
                width: String(width),
                height: String(HEIGHT),
                small_header: "true",
                hide_cover: "false",
                show_facepile: "false",
                adapt_container_width: "true",
            }).toString();

    return (
        <div ref={box} className="mx-auto w-full max-w-[500px]">
            <div className="overflow-hidden rounded-xl border border-ink/10 bg-paper shadow-sm" style={{ minHeight: HEIGHT }}>
                {src ? (
                    <iframe
                        title={`Latest posts from ${site.shortName} on Facebook`}
                        src={src}
                        width={width}
                        height={HEIGHT}
                        loading="lazy"
                        scrolling="no"
                        allow="encrypted-media; picture-in-picture; web-share"
                        className="mx-auto block border-0"
                    />
                ) : null}
            </div>
            <p className="mt-3 text-center text-sm text-ink/70">
                Posts not showing?{" "}
                <a href={site.links.facebook} target="_blank" rel="noopener noreferrer" className="text-link inline-flex items-center gap-1">
                    <FaFacebook aria-hidden="true" /> See our Facebook page
                </a>
            </p>
        </div>
    );
}
