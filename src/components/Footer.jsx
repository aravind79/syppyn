import React from 'react';
import logo from '../assets/logo.png';

const Footer = () => (
    <footer className="bg-black text-white py-12 text-center border-t border-gray-900 flex flex-col items-center justify-center gap-6">
        <img src={logo} alt="SYPPYN Logo" className="h-24 w-auto opacity-80" />
        <p className="text-gray-500 text-sm">© {new Date().getFullYear()} SYPPYN. All rights reserved. Taste of Nature.</p>
    </footer>
);

export default Footer;
