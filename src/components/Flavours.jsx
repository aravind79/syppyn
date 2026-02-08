import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

// Import local product images
import passionFruitImg from '../assets/passion-fruit.png';
import lycheeImg from '../assets/lychee.png';
import guavaImg from '../assets/guava.png';
import orangeImg from '../assets/orange.png';
import grapeImg from '../assets/grape.png';

const products = [
    { id: 1, name: 'Passion Fruit', color: 'from-orange-400 to-yellow-300', img: passionFruitImg, price: '₹XX', desc: 'Tropical burst of tangy passion fruit.' },
    { id: 2, name: 'Lychee', color: 'from-pink-300 to-rose-200', img: lycheeImg, price: '₹XX', desc: 'Sweet, floral notes of premium lychee.' },
    { id: 3, name: 'Guava', color: 'from-pink-500 to-rose-400', img: guavaImg, price: '₹XX', desc: 'Rich, creamy pink guava goodness.' },
    { id: 4, name: 'Orange', color: 'from-orange-500 to-amber-400', img: orangeImg, price: '₹XX', desc: 'Zesty, vitamin-C packed oranges.' },
    { id: 5, name: 'Grape', color: 'from-purple-600 to-indigo-500', img: grapeImg, price: '₹XX', desc: 'Deep, luxurious sweetness of black grapes.' },
];

const ProductPopup = ({ product, onClose }) => {
    if (!product) return null;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-3xl overflow-hidden max-w-4xl w-full flex flex-col md:flex-row shadow-2xl relative"
                onClick={e => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 bg-black/10 hover:bg-black/20 rounded-full transition-colors z-10"
                >
                    <X size={24} />
                </button>

                <div className={`md:w-1/2 p-8 flex items-center justify-center bg-gradient-to-br ${product.color} bg-opacity-20`}>
                    {/* Background decorative elements */}
                    <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                    <img src={product.img} alt={product.name} className="h-64 md:h-80 object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500" />
                </div>

                <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center text-left">
                    <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{product.name}</h3>
                    <p className="text-lg text-brand-primary font-semibold mb-6">200 ml Bottle</p>

                    <p className="text-gray-600 mb-6 leading-relaxed">
                        {product.desc} Experience the true essence of {product.name.toLowerCase()} in every sip.
                        Cold-pressed to retain all natural vitamins and minerals.
                    </p>

                    <div className="space-y-4 mb-8">
                        <div className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-sm">✓</span>
                            <span className="text-gray-700">No Added Sugar</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-sm">✓</span>
                            <span className="text-gray-700">100% Preservative Free</span>
                        </div>
                    </div>

                    <a
                        href={`https://wa.me/1234567890?text=Hi, I want to order SYPPYN ${product.name}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-brand-primary text-white py-4 px-8 rounded-xl font-bold hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-3 transform hover:-translate-y-1"
                    >
                        <FaWhatsapp size={24} /> Order Now on WhatsApp
                    </a>
                </div>
            </motion.div>
        </motion.div>
    );
};

const Flavours = () => {
    const [selectedProduct, setSelectedProduct] = useState(null);

    return (
        <section id="flavours" className="py-24 bg-gray-50 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-brand-primary mb-4">Our Premium Flavours</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">Explore our range of handcrafted juices, made with love and the finest ingredients nature has to offer.</p>
                </div>

                <div className="flex overflow-x-auto pb-8 snap-x snap-mandatory md:flex-wrap md:justify-center gap-6 md:gap-8 px-4 md:px-0 -mx-4 md:mx-0 scrollbar-hide">
                    {products.map((product) => (
                        <motion.div
                            key={product.id}
                            whileHover={{ y: -10 }}
                            className="flex-shrink-0 snap-center group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer w-[85vw] sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] max-w-[18rem]"
                            onClick={() => setSelectedProduct(product)}
                        >
                            <div className="w-full relative bg-gray-50 aspect-[3/4]">
                                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors z-10 pointer-events-none"></div>
                                <img src={product.img} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                <div className="absolute bottom-4 right-4 bg-white/30 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-20">
                                    <span className="text-white text-xs font-bold px-2">Quick View</span>
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="flex justify-between items-center mb-2">
                                    <h3 className="text-2xl font-bold text-gray-800">{product.name}</h3>
                                    <span className="text-sm font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">200ml</span>
                                </div>
                                <p className="text-gray-600 mb-6 text-sm">{product.desc}</p>
                                <button
                                    className="block w-full text-center bg-brand-primary text-white py-3 rounded-xl font-medium hover:bg-opacity-90 transition-colors flex items-center justify-center gap-2"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        window.open(`https://wa.me/1234567890?text=Hi, I want to order SYPPYN ${product.name}`, '_blank');
                                    }}
                                >
                                    <FaWhatsapp /> Order on WhatsApp
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selectedProduct && (
                    <ProductPopup product={selectedProduct} onClose={() => setSelectedProduct(null)} />
                )}
            </AnimatePresence>
        </section>
    );
};

export default Flavours;
