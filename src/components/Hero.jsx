import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import heroBanner from '../assets/banner.png';

const Hero = () => (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
            <img src={heroBanner} alt="SYPPYN Fresh Juices" className="w-full h-full object-cover object-top" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]"
            >
                Taste of Nature <br />in Every Sip
            </motion.h1>
            <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-lg md:text-xl text-gray-100 mb-10 max-w-2xl mx-auto drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] font-medium"
            >
                Crafted from 100% real fruits. No artificial preservatives. Just pure bottled freshness delivered to your door.
            </motion.p>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-6 justify-center"
            >
                <a
                    href="https://wa.me/1234567890"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-brand-primary text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-brand-primary transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-3 transform hover:-translate-y-1"
                >
                    <FaWhatsapp size={24} /> Order on WhatsApp
                </a>
                <a
                    href="#flavours"
                    className="bg-white/20 backdrop-blur-md text-white border-2 border-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-brand-primary transition-all shadow-xl flex items-center justify-center transform hover:-translate-y-1"
                >
                    Explore Flavours
                </a>
            </motion.div>
        </div>
    </section>
);

export default Hero;
