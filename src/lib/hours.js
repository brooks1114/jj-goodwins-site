// Helpers for showing opening hours. The restaurant's clock (Eastern time) is
// used no matter where the visitor is.
import { hours } from "../data/site";

const TIME_ZONE = "America/New_York";
const SHORT_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function toMinutes(time) {
    const [h, m] = time.split(":").map(Number);
    return h * 60 + m;
}

// "16:00" -> "4 PM", "11:30" -> "11:30 AM"
export function formatTime(time) {
    const [h, m] = time.split(":").map(Number);
    const hour = h % 12 === 0 ? 12 : h % 12;
    const minutes = m === 0 ? "" : `:${String(m).padStart(2, "0")}`;
    return `${hour}${minutes} ${h < 12 ? "AM" : "PM"}`;
}

export function formatRange(entry) {
    return entry.closed ? "Closed" : `${formatTime(entry.open)} – ${formatTime(entry.close)}`;
}

function restaurantNow(date) {
    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: TIME_ZONE,
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
    }).formatToParts(date);
    const get = (type) => parts.find((p) => p.type === type).value;
    return {
        dayIndex: SHORT_DAYS.indexOf(get("weekday")),
        minutes: Number(get("hour")) * 60 + Number(get("minute")),
    };
}

// Returns { dayIndex, isOpen, text } for the given moment, e.g.
// "Open now · until 10 PM" or "Closed now · opens Tuesday at 4 PM".
export function getOpenStatus(date = new Date()) {
    const { dayIndex, minutes } = restaurantNow(date);
    const today = hours[dayIndex];

    if (!today.closed && minutes >= toMinutes(today.open) && minutes < toMinutes(today.close)) {
        return { dayIndex, isOpen: true, text: `Open now · until ${formatTime(today.close)}` };
    }

    if (!today.closed && minutes < toMinutes(today.open)) {
        return { dayIndex, isOpen: false, text: `Closed now · opens today at ${formatTime(today.open)}` };
    }

    for (let offset = 1; offset <= 7; offset += 1) {
        const next = hours[(dayIndex + offset) % 7];
        if (!next.closed) {
            const dayName = offset === 1 ? "tomorrow" : next.day;
            return { dayIndex, isOpen: false, text: `Closed now · opens ${dayName} at ${formatTime(next.open)}` };
        }
    }

    return { dayIndex, isOpen: false, text: "Closed" };
}
