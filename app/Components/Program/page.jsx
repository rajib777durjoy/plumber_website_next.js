import React from 'react';

const Program = () => {
    return (
        <div id='membership' className="bg-gray-100 py-12 px-4 md:px-10">

            {/* CONTAINER */}
            <div className="w-full mx-auto bg-white shadow-xl rounded-2xl p-6 md:p-10">

                {/* TITLE */}
                <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-4">
                    Patriot’s Program
                </h1>

                {/* DESCRIPTION */}
                <p className="text-gray-600 text-center mb-8 leading-relaxed max-w-3xl mx-auto">
                    Welcome to USA’s membership program! Build a strong relationship with a locally owned family business.
                    Enjoy peace of mind knowing your home is protected from unexpected leaks and water damage.
                    When plumbing issues arise, you can trust that we already understand your system.
                </p>

                {/* BENEFITS SECTION */}
                <div className="bg-blue-50 p-6 rounded-xl mb-8">
                    <h2 className="text-xl md:text-2xl font-semibold text-blue-700 mb-4">
                        Program Benefits
                    </h2>

                    <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start gap-2">
                            ✅ Priority scheduling & exclusive member discounts
                        </li>
                        <li className="flex items-start gap-2">
                            ✅ Annual 65-point full home plumbing inspection
                        </li>
                        <li className="flex items-start gap-2">
                            ✅ 10% off all services (up to membership cost)
                        </li>
                        <li className="flex items-start gap-2">
                            ✅ Annual water heater flush
                        </li>
                        <li className="flex items-start gap-2">
                            ✅ Complimentary water sample testing
                        </li>
                    </ul>
                </div>

                {/* CTA SECTION */}
                <div className="text-center">
                    <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                        Call today to join our Patriot Program!
                    </h3>

                    <p className="text-sm text-gray-500 mb-4">
                        *Some restrictions may apply
                    </p>

                    <a
                        href="https://wa.me/19108805473"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold transition"
                    >
                        💬 Chat on WhatsApp
                    </a>
                </div>

            </div>
        </div>
    );
};

export default Program;