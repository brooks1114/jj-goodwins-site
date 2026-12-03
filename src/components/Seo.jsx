// Sets everything search engines and link previews read for a page: the title,
// description, preview picture, and (optionally) structured data.
import React from "react";
import { Helmet } from "react-helmet-async";
import { site } from "../data/site";

export default function Seo({ title, description, path, jsonLd, noindex = false, verification }) {
    const url = `${site.url}${path}`;
    const image = `${site.url}/assets/share.jpg`;

    return (
        <Helmet>
            <title>{title}</title>
            <meta name="description" content={description} />
            {noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={url} />}

            {/* Preview shown when the page is shared on Facebook, texts, etc. */}
            <meta property="og:type" content="website" />
            <meta property="og:site_name" content={site.name} />
            <meta property="og:locale" content="en_US" />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={url} />
            <meta property="og:image" content={image} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta property="og:image:alt" content="The outdoor deck at JJ Goodwin's Restaurant & Sports Pub" />
            <meta name="twitter:card" content="summary_large_image" />

            {verification ? <meta name="google-site-verification" content={verification} /> : null}
            {jsonLd ? <script type="application/ld+json">{JSON.stringify(jsonLd)}</script> : null}
        </Helmet>
    );
}
