import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const closeMenu = () => setIsOpen(false);

    return (
        <>
            <nav className="fixed w-full z-50 glass-panel !rounded-none border-t-0 border-x-0 !border-white/10 px-4 py-4 bg-dds-dark/80 backdrop-blur-xl">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <Link to="/" className="text-2xl font-bold text-white flex items-center gap-2" onClick={closeMenu}>
                        <span className="text-dds-blue">DDS</span> Detailing
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/" className={`transition-colors ${location.pathname === '/' ? 'text-white font-semibold' : 'text-gray-400 hover:text-white'}`}>Home</Link>
                        <Link to="/services" className={`transition-colors ${location.pathname === '/services' ? 'text-white font-semibold' : 'text-gray-400 hover:text-white'}`}>Services</Link>
                        <Link to="/about" className={`transition-colors ${location.pathname === '/about' ? 'text-white font-semibold' : 'text-gray-400 hover:text-white'}`}>About Us</Link>
                        <Link to="/book" className="btn-primary py-2 px-5 shadow-none hover:scale-105 transition-transform">Book Now</Link>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors focus:outline-none"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Navigation Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.2 }}
                        className="fixed top-[73px] inset-x-0 bg-dds-dark/95 backdrop-blur-3xl border-b border-white/10 z-40 md:hidden shadow-2xl"
                    >
                        <div className="flex flex-col px-4 py-6 space-y-4">
                            <Link to="/" onClick={closeMenu} className={`block px-4 py-3 rounded-xl transition-colors ${location.pathname === '/' ? 'bg-white/10 text-white font-semibold' : 'text-gray-300 hover:bg-white/5'}`}>Home</Link>
                            <Link to="/services" onClick={closeMenu} className={`block px-4 py-3 rounded-xl transition-colors ${location.pathname === '/services' ? 'bg-white/10 text-white font-semibold' : 'text-gray-300 hover:bg-white/5'}`}>Services</Link>
                            <Link to="/about" onClick={closeMenu} className={`block px-4 py-3 rounded-xl transition-colors ${location.pathname === '/about' ? 'bg-white/10 text-white font-semibold' : 'text-gray-300 hover:bg-white/5'}`}>About Us</Link>
                            <div className="pt-4 pb-2 border-t border-white/10">
                                <Link to="/book" onClick={closeMenu} className="w-full btn-primary py-4 justify-center text-lg font-bold shadow-dds-blue/20">Book a Valet</Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
