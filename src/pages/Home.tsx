import { motion } from 'framer-motion';
import { ShieldCheck, Car, Droplets, MapPin, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <div className="relative min-h-[calc(100vh-73px)] flex flex-col items-center justify-center py-8 lg:py-12 px-4 overflow-hidden w-full max-w-[100vw]">
            {/* Background with deep blue gradient (Particles handle the motion now) */}
            <div className="absolute inset-0 bg-gradient-to-br from-dds-dark/80 via-[#081225]/80 to-dds-blue/10 z-0"></div>

            {/* Premium glow effects */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-dds-blue/10 rounded-full blur-[120px] z-0"></div>

            <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* Left Column - Copy & Trust Signals */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-left"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-dds-accent text-sm font-medium mb-6">
                        <ShieldCheck size={16} /> Fully Insured & Accredited
                    </div>

                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                        Perfection is in <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-dds-blue to-dds-accent">the details.</span>
                    </h1>

                    <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-lg leading-relaxed">
                        Professional mobile valeting brought directly to your driveway. We combine state-of-the-art equipment with premium products for an unmatched finish.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 mb-10">
                        <Link to="/book" className="btn-primary text-lg px-8 py-4 shadow-dds-blue/20">Book a Valet</Link>
                        <Link to="/services" className="btn-secondary text-lg px-8 py-4 bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 backdrop-blur-sm">View Pricing</Link>
                    </div>

                    {/* Social Proof & Features clustered tightly */}
                    <div className="space-y-6 pt-6 border-t border-white/10">
                        <div className="flex items-center gap-4">
                            <div className="flex gap-1">
                                {[1, 2, 3, 4, 5].map((i) => (
                                    <Star key={i} size={20} className="text-yellow-500 fill-yellow-500 drop-shadow-sm" />
                                ))}
                            </div>
                            <div className="text-sm">
                                <div className="font-bold text-white">5-Star Rated Service</div>
                                <div className="text-gray-400">By 100+ local clients</div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-white/5 text-dds-accent"><Car size={20} /></div>
                                <span className="text-sm text-gray-300">Fitted Van</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-white/5 text-dds-accent"><Droplets size={20} /></div>
                                <span className="text-sm text-gray-300">Premium Chems</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-white/5 text-dds-accent"><MapPin size={20} /></div>
                                <span className="text-sm text-gray-300">Herts, Beds, Bucks</span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Right Column - Prominent Lead Capture */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative lg:ml-auto w-full max-w-lg"
                >
                    <div className="glass-panel p-8 relative overflow-hidden bg-white/5 border-white/10 backdrop-blur-2xl shadow-2xl">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-dds-blue/30 rounded-bl-full blur-3xl"></div>

                        <div className="text-center mb-6">
                            <h3 className="text-2xl font-bold mb-2">Request a Booking</h3>
                            <p className="text-gray-400 text-sm">Fill out the form below to secure your slot. No payment required today.</p>
                        </div>

                        <form className="space-y-4 relative z-10">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-medium text-gray-400 mb-1">First Name</label>
                                    <input type="text" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-dds-blue focus:ring-1 focus:ring-dds-blue transition-colors" placeholder="John" />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-gray-400 mb-1">Phone Number</label>
                                    <input type="tel" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-dds-blue focus:ring-1 focus:ring-dds-blue transition-colors" placeholder="07123 456789" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-gray-400 mb-1">Postcode / Location</label>
                                <input type="text" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-dds-blue focus:ring-1 focus:ring-dds-blue transition-colors" placeholder="e.g. WD17" />
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-gray-400 mb-1">Vehicle Make & Model</label>
                                <input type="text" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-dds-blue focus:ring-1 focus:ring-dds-blue transition-colors" placeholder="e.g. BMW M3" />
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-gray-400 mb-1">Select Package</label>
                                <select className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-dds-blue focus:ring-1 focus:ring-dds-blue transition-colors appearance-none">
                                    <option value="needs-advice">I need advice / Quote</option>
                                    <option value="bronze">Bronze Valet (£40)</option>
                                    <option value="silver">Silver Valet (£70)</option>
                                    <option value="gold">Gold Valet (£100)</option>
                                </select>
                            </div>

                            <button type="button" className="w-full btn-primary py-4 mt-4 text-lg font-bold shadow-xl shadow-dds-blue/10">
                                Secure Your Date
                            </button>
                            <p className="text-xs text-center text-gray-500 mt-3 flex items-center justify-center gap-1">
                                <ShieldCheck size={12} /> Your data is secure.
                            </p>
                        </form>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
