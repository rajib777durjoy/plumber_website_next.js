"use client";
import React from "react";
import Marquee from "react-fast-marquee";

const Headline = () => {
    return (
        <div className="bg-blue-600 py-4 overflow-hidden">
            <Marquee speed={90} pauseOnHover gradient={false}>

                <div className="flex items-center gap-12 text-white font-semibold text-lg">

                    <span className="flex items-center gap-2">
                        🚿 Water Heaters
                    </span>

                    <span className="text-white/50">|</span>

                    <span className="flex items-center gap-2">
                        🔧 Plumbing & Drains
                    </span>

                    <span className="text-white/50">|</span>

                    <span className="flex items-center gap-2">
                        🔥 Gas Services
                    </span>

                    <span className="text-white/50">|</span>

                    <span className="flex items-center gap-2">
                        ⭐ Patriot Membership Program
                    </span>

                </div>

            </Marquee>
        </div>
    );
};

export default Headline;