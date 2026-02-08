import React from 'react';
import { motion } from 'framer-motion';

const features = [
    { title: "100% Fruit Taste", icon: "🍃" },
    { title: "Freshly Packed", icon: "❄️" },
    { title: "Hygienic Bottling", icon: "🧴" },
    { title: "No Artificial Colors", icon: "🚫" },
];

const BrandPromise = () => (
    <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {features.map((feature, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex flex-col items-center text-center p-6 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors"
                    >
                        <span className="text-4xl mb-4">{feature.icon}</span>
                        <h3 className="text-lg font-semibold text-gray-800">{feature.title}</h3>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
);

export default BrandPromise;
