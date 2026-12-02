import React, { useState, useEffect } from "react";

// Announcement shown once per browser session on the home page. It closes by
// itself after a few seconds.
export default function DoorDashPopup() {
    const [isVisible, setIsVisible] = useState(false);
    const [seconds, setSeconds] = useState(5);

    useEffect(() => {
        if (!sessionStorage.getItem("doorDashPopupShown")) {
            setIsVisible(true);
            sessionStorage.setItem("doorDashPopupShown", "true");
        }
    }, []);

    useEffect(() => {
        if (!isVisible) return undefined;
        if (seconds === 0) {
            setIsVisible(false);
            return undefined;
        }
        const timer = setTimeout(() => setSeconds((prev) => prev - 1), 1000);
        return () => clearTimeout(timer);
    }, [isVisible, seconds]);

    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60]">
            <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full text-center relative">
                <button
                    onClick={() => setIsVisible(false)}
                    className="absolute top-2 right-2 text-gray-600 hover:text-gray-800"
                    aria-label="Close pop-up"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M6 18L18 6M6 6l12 12"
                        />
                    </svg>
                </button>
                <h2 className="text-2xl font-bold text-gray-800 mb-4 font-serif">Exciting News!</h2>
                <p className="text-gray-600 mb-4 font-serif">
                    We’re thrilled to announce our new partnership with DoorDash! Order your
                    favorite meals from JJ Goodwins for convenient delivery.
                </p>
                <a
                    href="https://www.doordash.com/store/jj-goodwins-restaurant-&-sports-pub-center-barnstead-35360245/77320366/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition font-serif"
                >
                    Order Now on DoorDash
                </a>
                <p className="mt-4 text-sm text-gray-500 font-serif">
                    This pop-up will close in {seconds} second{seconds !== 1 ? "s" : ""}.
                </p>
            </div>
        </div>
    );
}
