import React, { useEffect, useState } from "react";
import { hours, hoursLabel } from "../data/site";
import { formatRange, getOpenStatus } from "../lib/hours";

// Works out "open now / closed now" in the visitor's browser. It is empty in
// the ready-made HTML (which is built ahead of time) and fills in on load.
function useOpenStatus() {
    const [status, setStatus] = useState(null);
    useEffect(() => {
        setStatus(getOpenStatus());
        const timer = setInterval(() => setStatus(getOpenStatus()), 60000);
        return () => clearInterval(timer);
    }, []);
    return status;
}

// Small pill: green dot + "Open now · until 10 PM"
export function OpenStatus({ className = "" }) {
    const status = useOpenStatus();
    if (!status) return null;
    return (
        <span
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium ${
                status.isOpen ? "border-emerald-400/50 text-emerald-300" : "border-cream/30 text-cream/80"
            } ${className}`}
        >
            <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${status.isOpen ? "bg-emerald-400" : "bg-cream/50"}`}
            />
            {status.text}
        </span>
    );
}

// The full week. `dark` switches colours for dark backgrounds.
export function HoursTable({ dark = false, showLabel = true }) {
    const status = useOpenStatus();
    const rule = dark ? "border-line" : "border-ink/10";

    return (
        <div>
            {showLabel ? (
                <p className={`mb-3 font-display text-sm uppercase tracking-[0.25em] ${dark ? "text-gold" : "text-gold-dark"}`}>
                    {hoursLabel}
                </p>
            ) : null}
            <table className="w-full text-left">
                <caption className="sr-only">{hoursLabel}</caption>
                <tbody>
                    {/* Monday first, as on the printed menu */}
                    {[1, 2, 3, 4, 5, 6, 0].map((index) => {
                        const entry = hours[index];
                        const isToday = status?.dayIndex === index;
                        return (
                            <tr key={entry.day} className={`border-b ${rule} ${isToday ? "font-semibold" : ""}`}>
                                <th scope="row" className="py-2 pr-4 font-normal">
                                    <span className={isToday ? "font-semibold" : ""}>{entry.day}</span>
                                    {isToday ? (
                                        <span className={`ml-2 text-xs uppercase tracking-wider ${dark ? "text-gold" : "text-gold-dark"}`}>
                                            Today
                                        </span>
                                    ) : null}
                                </th>
                                <td className={`whitespace-nowrap py-2 text-right tabular-nums ${entry.closed ? "opacity-60" : ""}`}>
                                    {formatRange(entry)}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
            <p className="mt-3 text-sm opacity-70">Hours may vary on holidays. Call ahead to be sure.</p>
        </div>
    );
}
