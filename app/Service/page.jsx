'use client'
import React from 'react';
import { motion } from 'framer-motion';

const serviceData = [
    {
        id: 1,
        service_name: 'Water Heaters',
        image: '/water_heater_image.png',
        questions: 'Looking for water heater installation or repair?',
        description:
            'USA Plumbing has you covered. We install leading brands for both residential and commercial needs, backed by strong warranties. Our experienced team is ready to handle projects of any size with professionalism and care.',
    },
    {
        id: 2,
        service_name: 'Plumbing & Drains',
        image: '/plumbing_drains_image.png',
        questions: 'Looking for Plumbing & Drains repair?',
        description:
            'USA Plumbing has you covered. We service all types of drains—from floor drains and downspouts to storm drains and sewers—ensuring your plumbing system runs smoothly and efficiently.',
    },
    {
        id: 3,
        service_name: 'Gas Services',
        image: '/gas_service_image.jpg',
        questions: 'Looking for gas installation or repair?',
        description:
            "Whether it's an outdoor grill or a fire pit, USA Plumbing has you covered. We are fully licensed and insured for both residential and commercial projects, providing safe, reliable, and professional service every time.",
    },
    {
        id: 4,
        service_name: 'Water Filtration',
        image: '/water_filtration_image.jpg',
        questions: 'Looking for Water Filtration repair?',
        description:
            "Upgrade your home's water with a whole-house filtration system. Eliminate harmful contaminants and enjoy pure, safe water every day. Join our Patriot Membership Program and get free water testing to keep your system performing at its best.",
    },
];

const Service = () => {
    return (
        <div id='services' className="w-full min-h-screen bg-gray-900 text-white py-16 px-4 md:px-16">
            {/* Header Section */}
            <motion.div
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-12"
            >
                <h1 className="text-5xl font-extrabold mb-4">Our Services</h1>
                <p className="mx-auto w-full md:w-3/5 text-gray-300 text-lg">
                    As a full-scale commercial and residential plumbing company, USA Plumbing is well-suited for projects of all sizes. We are locally owned, licensed, and insured. When you work with our team, you can trust that we will get the job done right the first time.
                </p>
            </motion.div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2  xl:grid-cols-4 gap-8">
                {serviceData.map((service) => (
                    <motion.div
                        key={service.id}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-gray-800 rounded-2xl p-6 flex flex-col items-center text-center shadow-lg hover:shadow-2xl"
                    >
                        <div className="w-32 h-32 mb-4">
                            <img
                                src={service?.image}
                                alt={service?.service_name}
                                className="w-full h-full object-cover rounded-full border-4 border-indigo-500"
                            />
                        </div>
                        <h2 className="text-2xl font-bold mb-2">{service?.service_name}</h2>
                        <span className="text-indigo-400 font-semibold mb-3">{service?.questions}</span>
                        <p className="text-gray-300 text-sm md:text-base">{service?.description}</p>
                    </motion.div>
                ))}
            </div>
            <div className="lg:w-[20%] mt-12">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-indigo-600 w-full text-white font-semibold px-8 py-3 rounded-lg shadow-lg hover:bg-indigo-500 transition-colors duration-300"
                >
                    Explore More Services
                </motion.button>
            </div>
        </div>
    );
};

export default Service;