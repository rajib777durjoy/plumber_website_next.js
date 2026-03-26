'use client'
import React from 'react';
import { motion } from "framer-motion";

const Contact = () => {
    return (
        <div id='contact'>
            {/* HERO (same structure, improved style) */}
            <div
                className="hero min-h-screen relative"
                style={{
                    backgroundImage: "url(/Plumber_ContractPage_Image.jpg)",
                }}
            >
                {/* Better overlay */}
                <div className="hero-overlay bg-black/30"></div>

                {/* FORM SECTION */}
                <motion.div  // ✅ added
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative z-10 w-full md:px-4 "
                >
                    <motion.div // ✅ added
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.6 }}
                        className="w-full md:w-[70%] mx-auto bg-transparent backdrop-blur-md p-4 rounded-md md:p-10 lg:rounded-2xl shadow-2xl"
                    >

                        {/* Title */}
                        <motion.h2 // ✅ added
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-3xl font-bold mb-2 text-center text-gray-300"
                        >
                            Contract Form
                        </motion.h2>

                        <motion.p // ✅ added
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="text-center text-gray-400 mb-6 text-sm"
                        >
                            Fill out the form and we`ll contact you shortly
                        </motion.p>

                        {/* FORM */}
                        <form className="space-y-4 w-full md:w-[60%] mx-auto">

                            <motion.input
                                whileFocus={{ scale: 1.03 }}
                                type="text"
                                placeholder="Customer Name"
                                className="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                            />

                            <motion.input
                                whileFocus={{ scale: 1.03 }}
                                type="text"
                                placeholder="Location"
                                className="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                            />

                            <motion.input
                                whileFocus={{ scale: 1.03 }}
                                type="email"
                                placeholder="Email"
                                className="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                            />

                            <motion.textarea
                                whileFocus={{ scale: 1.02 }}
                                placeholder="Work Details"
                                className="textarea textarea-bordered w-full h-28 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                            ></motion.textarea>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="btn btn-primary w-full mt-2 hover:scale-[1.02] transition duration-200"
                            >
                                Submit Request
                            </motion.button>
                        </form>

                        {/* CONTACT NUMBER */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="mt-6 text-center border-t pt-4"
                        >
                            <p className="text-gray-300 text-sm">Or call directly</p>
                            <div className="text-lg font-bold text-blue-400 space-y-2">

                                {/* NC Number */}
                                <div>
                                    <a
                                        href="tel:+19108805473"
                                        className="hover:underline block"
                                    >
                                        📞 NC (910) 880-5473
                                    </a>

                                    <a
                                        href="https://wa.me/19108805473"
                                        target="_blank"
                                        className="text-green-400 text-sm hover:underline"
                                    >
                                        💬 WhatsApp
                                    </a>
                                </div>

                                {/* SC Number */}
                                <div>
                                    <a
                                        href="tel:+18432418054"
                                        className="hover:underline block"
                                    >
                                        📞 SC (843) 241-8054
                                    </a>

                                    <a
                                        href="https://wa.me/18432418054"
                                        target="_blank"
                                        className="text-green-400 text-sm hover:underline"
                                    >
                                        💬 WhatsApp
                                    </a>
                                </div>

                            </div>
                        </motion.div>

                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
};

export default Contact;