// Dark banner at the top of every inner page.
import React from "react";

export default function PageHeader({ eyebrow, title, children }) {
    return (
        <div className="on-dark bg-ink text-cream">
            <div className="wrap py-12 sm:py-16">
                {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
                <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">{title}</h1>
                {children ? <div className="mt-4 max-w-2xl text-lg text-cream/80">{children}</div> : null}
            </div>
        </div>
    );
}
