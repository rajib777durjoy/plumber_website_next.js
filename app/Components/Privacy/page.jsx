'use client'
import React from 'react';

const Privacy_policyPage = () => {
    return (
        <div className="bg-gray-100 py-12 px-4">

            <div className="w-full mx-auto bg-white shadow-lg rounded-2xl p-6 md:p-10">

                {/* TITLE */}
                <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-gray-800">
                    Privacy Policy
                </h1>

                {/* SECTION */}
                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-3 text-blue-600 border-l-4 border-blue-500 pl-3">
                        THE INFORMATION WE COLLECT:
                    </h2>

                    <p className="text-gray-600 mb-3">
                        This notice applies to all information collected or submitted on our website via email or any forms you voluntarily fill out.
                    </p>

                    <ul className="list-disc list-inside text-gray-600 space-y-1">
                        <li>Name</li>
                        <li>Address</li>
                        <li>Email address</li>
                        <li>Phone number(s)</li>
                        <li>Questions to assess your service needs</li>
                        <li>Comments and/or opinions about USA Plumbing II Inc.</li>
                    </ul>
                </section>

                {/* SECTION */}
                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-3 text-blue-600 border-l-4 border-blue-500 pl-3">
                        THE WAY WE USE INFORMATION:
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                        We use the information you provide about yourself to respond to your email contact or online form submissions. We do not share your information with outside parties. If you express interest in our services, you may receive updates, offers, and newsletters. You can unsubscribe at any time. We never use your personal information in ways unrelated to those described here.
                    </p>
                </section>

                {/* SECTION */}
                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-3 text-blue-600 border-l-4 border-blue-500 pl-3">
                        WEBSITE ANALYTICS PRIVACY POLICY
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                        This website uses analytics tools such as Google Analytics to understand how visitors use the site. These tools use cookies to collect anonymous data and generate reports on website activity. Your IP address is not linked to any personally identifiable information. You can disable cookies in your browser settings, but some features may not work properly.
                    </p>
                </section>

                {/* SECTION */}
                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-3 text-blue-600 border-l-4 border-blue-500 pl-3">
                        USE OF COOKIES AND SESSIONS
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                        Cookies and sessions are used to personalize your experience. These help us track your inputs and provide customized results. You can delete cookies anytime, and session data is not stored permanently.
                    </p>
                </section>

                {/* SECTION */}
                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-3 text-blue-600 border-l-4 border-blue-500 pl-3">
                        OUR COMMITMENT TO DATA SECURITY
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                        We use appropriate physical, electronic, and managerial procedures to safeguard your information and prevent unauthorized access.
                    </p>
                </section>

                {/* SECTION */}
                <section>
                    <h2 className="text-xl font-semibold mb-3 text-blue-600 border-l-4 border-blue-500 pl-3">
                        NOTIFICATION OF CHANGES
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                        If we update our policies, changes will be posted on this page along with the effective date. This ensures transparency about how your data is handled.
                    </p>
                </section>

            </div>
        </div>
    );
};

export default Privacy_policyPage;