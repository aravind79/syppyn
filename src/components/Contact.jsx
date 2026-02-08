import React from 'react';
import { Phone, MapPin, Instagram, Mail } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

const Contact = () => (
    <section id="contact" className="py-24 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Ready to Sip the Freshness?</h2>
            <p className="text-gray-300 text-xl mb-12 max-w-2xl mx-auto">Order directly via WhatsApp for quick delivery and personalized service.</p>

            <div className="flex flex-col md:flex-row justify-center gap-8 mb-16">
                <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="bg-green-500 hover:bg-green-600 text-white px-10 py-5 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-xl flex items-center justify-center gap-3">
                    <FaWhatsapp size={28} /> Chat on WhatsApp
                </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-gray-800 pt-16">
                <div className="space-y-8 text-left">
                    <div>
                        <h4 className="text-xl font-bold mb-4 flex items-center gap-2 text-brand-pink"><Phone size={20} /> Contact</h4>
                        <p className="text-gray-400">+91 98765 43210</p>
                        <p className="text-gray-400">support@syppyn.com</p>
                    </div>
                    <div>
                        <h4 className="text-xl font-bold mb-4 flex items-center gap-2 text-brand-pink"><MapPin size={20} /> Location</h4>
                        <p className="text-gray-400">Syppyn Nature Foods</p>
                        <p className="text-gray-400">Kerala, India</p>
                    </div>
                    <div>
                        <h4 className="text-xl font-bold mb-4 flex items-center gap-2 text-brand-pink"><Instagram size={20} /> Follow Us</h4>
                        <div className="flex gap-4">
                            <a href="#" className="p-3 bg-gray-800 rounded-full hover:bg-brand-primary transition-colors"><Instagram /></a>
                            <a href="#" className="p-3 bg-gray-800 rounded-full hover:bg-blue-600 transition-colors"><Mail /></a>
                        </div>
                    </div>
                </div>

                <div className="bg-gray-800/50 p-8 rounded-2xl backdrop-blur-sm border border-gray-700">
                    <h3 className="text-2xl font-bold mb-6 text-white text-left">Distributor Enquiry</h3>
                    <form className="space-y-4">
                        <div>
                            <input type="text" placeholder="Your Name" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-primary transition-colors" />
                        </div>
                        <div>
                            <input type="text" placeholder="Business Name" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-primary transition-colors" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <input type="text" placeholder="City" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-primary transition-colors" />
                            <input type="tel" placeholder="Phone" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-primary transition-colors" />
                        </div>
                        <div>
                            <textarea placeholder="Message" rows="3" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-primary transition-colors"></textarea>
                        </div>
                        <button type="button" className="w-full bg-white text-black font-bold py-3 rounded-lg hover:bg-brand-orange hover:text-white transition-all transform hover:-translate-y-1">
                            Submit Enquiry
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </section>
);

export default Contact;
