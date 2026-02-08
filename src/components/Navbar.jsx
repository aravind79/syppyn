import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import logo from '../assets/logo.png';

const Navbar = ({ toggleMenu, isMenuOpen }) => (
    <nav className="fixed w-full z-50 transition-all duration-300 bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
                <div className="flex-shrink-0 flex items-center gap-2">
                    <img src={logo} alt="SYPPYN Logo" className="h-16 w-auto" />
                </div>
                <div className="hidden md:block">
                    <div className="ml-10 flex items-baseline space-x-8">
                        <a href="#home" className="text-gray-800 hover:text-brand-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">Home</a>
                        <a href="#flavours" className="text-gray-800 hover:text-brand-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">Flavours</a>
                        <a href="#about" className="text-gray-800 hover:text-brand-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">About</a>
                        <a href="#contact" className="text-gray-800 hover:text-brand-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">Contact</a>
                    </div>
                </div>
                <div className="hidden md:block">
                    <a
                        href="https://wa.me/1234567890"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-brand-primary text-white px-6 py-2 rounded-full font-medium hover:bg-opacity-90 transition-all flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                    >
                        <FaWhatsapp className="text-xl" /> Order on WhatsApp
                    </a>
                </div>
                <div className="-mr-2 flex md:hidden">
                    <button
                        onClick={toggleMenu}
                        type="button"
                        className="inline-flex items-center justify-center p-2 rounded-md text-gray-800 hover:text-brand-primary focus:outline-none"
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>
        </div>
        <AnimatePresence>
            {isMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="md:hidden bg-white/90 backdrop-blur-md border-b border-gray-200 overflow-hidden"
                >
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <a href="#home" onClick={toggleMenu} className="text-gray-800 hover:text-brand-primary block px-3 py-2 rounded-md text-base font-medium">Home</a>
                        <a href="#flavours" onClick={toggleMenu} className="text-gray-800 hover:text-brand-primary block px-3 py-2 rounded-md text-base font-medium">Flavours</a>
                        <a href="#about" onClick={toggleMenu} className="text-gray-800 hover:text-brand-primary block px-3 py-2 rounded-md text-base font-medium">About</a>
                        <a href="#contact" onClick={toggleMenu} className="text-gray-800 hover:text-brand-primary block px-3 py-2 rounded-md text-base font-medium">Contact</a>
                        <a
                            href="https://wa.me/1234567890"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-green-500 text-white px-6 py-3 rounded-md font-medium hover:bg-green-600 transition-all flex items-center justify-center gap-2 mt-4"
                        >
                            <FaWhatsapp className="text-xl" /> Order on WhatsApp
                        </a>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    </nav>
);

export default Navbar;
