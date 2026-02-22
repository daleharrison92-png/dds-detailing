import { motion } from 'framer-motion';
import { ShieldCheck, Truck, Droplets, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Landing() {
    return (
        <div className="min-h-screen flex flex-col relative overflow-hidden">

            {/* Premium glow effects */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-dds-blue/20 rounded-full blur-[120px] z-0 pointer-events-none"></div>

            {/* Minimal Header */}
            <header className="relative z-20 w-full p-4 md:p-6 flex justify-between items-center max-w-7xl mx-auto">
                <div className="text-2xl font-bold text-white flex items-center gap-2">
                    <span className="text-dds-blue">DDS</span> Detailing
                </div>
                <a href="tel:07754336181" className="bg-white/10 hover:bg-white/20 border border-white/10 px-4 py-2 rounded-full text-white font-bold transition-colors text-sm md:text-base backdrop-blur-md">
                    Call 07754 336181
                </a>
            </header>

            <main className="relative z-10 flex-grow max-w-7xl mx-auto px-4 w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center py-8">
                {/* Left Column - High Conversion Copy */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-left order-2 lg:order-1"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dds-blue/20 border border-dds-blue/30 text-dds-accent text-sm font-medium mb-6">
                        <ShieldCheck size={16} /> Fully Insured Mobile Valeting
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                        Premium Car Care, <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-dds-blue to-white">At Your Doorstep.</span>
                    </h1>

                    <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed">
                        Stop waiting at hand car washes. We bring our fully-equipped studio van directly to your home or workplace.
                    </p>

                    <div className="space-y-4 mb-8">
                        <div className="flex items-start gap-3">
                            <CheckCircle2 className="text-dds-accent mt-1 shrink-0" size={20} />
                            <p className="text-gray-300"><strong>Self-Sufficient:</strong> Onboard water and power supply.</p>
                        </div>
                        <div className="flex items-start gap-3">
                            <CheckCircle2 className="text-dds-accent mt-1 shrink-0" size={20} />
                            <p className="text-gray-300"><strong>Safe Washing:</strong> Snow foam and microfibre hand drying standard.</p>
                        </div>
                        <div className="flex items-start gap-3">
                            <CheckCircle2 className="text-dds-accent mt-1 shrink-0" size={20} />
                            <p className="text-gray-300"><strong>Local Service:</strong> Hertfordshire, Bedfordshire & Buckinghamshire.</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
                        <div className="flex flex-col gap-2">
                            <div className="text-dds-accent"><Truck size={24} /></div>
                            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Fitted Van</span>
                        </div>
                        <div className="flex flex-col gap-2">
                            <div className="text-dds-accent"><Droplets size={24} /></div>
                            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Top Chems</span>
                        </div>
                        <div className="flex flex-col gap-2">
                            <div className="text-dds-accent"><ShieldCheck size={24} /></div>
                            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Insured</span>
                        </div>
                    </div>
                </motion.div>

                {/* Right Column - Dedicated Lead Form */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative w-full max-w-md mx-auto order-1 lg:order-2"
                >
                    <div className="glass-panel p-6 md:p-8 relative overflow-hidden backdrop-blur-2xl bg-white/5 border border-white/20 shadow-2xl">
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-dds-blue/30 rounded-full blur-3xl pointer-events-none"></div>

                        <div className="text-center mb-6">
                            <h3 className="text-2xl font-bold mb-1">Claim Your Slot</h3>
                            <p className="text-gray-300 text-sm">Packages starting from just <strong>£40</strong>.</p>
                        </div>

                        <form className="space-y-4 relative z-10">
                            <div>
                                <input type="text" className="w-full bg-black/60 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-dds-blue focus:ring-1 focus:ring-dds-blue transition-colors placeholder:text-gray-500" placeholder="Your Full Name" required />
                            </div>
                            <div>
                                <input type="tel" className="w-full bg-black/60 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-dds-blue focus:ring-1 focus:ring-dds-blue transition-colors placeholder:text-gray-500" placeholder="Your Phone Number" required />
                            </div>
                            <div>
                                <input type="text" className="w-full bg-black/60 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-dds-blue focus:ring-1 focus:ring-dds-blue transition-colors placeholder:text-gray-500" placeholder="Vehicle Make & Model" required />
                            </div>
                            <div>
                                <select className="w-full bg-black/60 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-dds-blue focus:ring-1 focus:ring-dds-blue transition-colors appearance-none" required defaultValue="">
                                    <option value="" disabled>Select Package</option>
                                    <option value="bronze">Bronze Valet (£40)</option>
                                    <option value="silver">Silver Valet (£70)</option>
                                    <option value="gold">Gold Valet (£100)</option>
                                    <option value="advice">I need advice / Quote</option>
                                </select>
                            </div>
                            <button type="button" className="w-full btn-primary py-4 mt-2 text-lg font-bold shadow-xl shadow-dds-blue/20 hover:scale-[1.02] transition-transform">
                                Get Free Quote
                            </button>
                        </form>

                        <p className="text-xs text-center text-gray-400 mt-5">
                            No payment required today. We call to confirm.
                        </p>
                    </div>
                </motion.div>
            </main>

            {/* Minimal Footer */}
            <footer className="relative z-10 text-center py-6 text-gray-500 text-sm border-t border-white/5 mt-auto bg-black/20">
                &copy; {new Date().getFullYear()} DDS Detailing. <Link to="/privacy" className="hover:text-white underline">Privacy</Link>
            </footer>
        </div>
    );
}
