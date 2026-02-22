import { motion } from 'framer-motion';
import { ShieldCheck, Truck, Droplets, Award, Star, History, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
    return (
        <div className="py-12 md:py-16 px-4 max-w-7xl mx-auto min-h-[calc(100vh-73px)] relative z-10 w-full overflow-x-hidden">

            {/* Header Area */}
            <div className="text-center max-w-4xl mx-auto mb-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-dds-accent font-semibold mb-6"
                >
                    <Award size={16} /> Premium Valeting Standard
                </motion.div>
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-4xl md:text-6xl font-bold mb-6"
                >
                    About DDS Detailing
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl text-gray-400 leading-relaxed"
                >
                    Dedicated to perfection. We are a specialized mobile valeting and detailing unit operating exclusively across Hertfordshire, Bedfordshire, and Buckinghamshire.
                </motion.p>
            </div>

            {/* Main Content Split */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-24">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="space-y-8"
                >
                    <div>
                        <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
                            <History className="text-dds-accent" /> Our Commitment to Quality
                        </h2>
                        <div className="space-y-4 text-gray-300 leading-relaxed text-lg">
                            <p>
                                At Dean's Detailing Service (DDS), we believe that every vehicle—whether it's an everyday commuter or a weekend sports car—deserves to look its absolute best. We don't just "wash cars"; we rejuvenate them, protect their value, and restore their showroom shine.
                            </p>
                            <p>
                                Our entire business model is built around <strong className="text-white">convenience without compromise</strong>. We saw a gap in the market for a truly professional, fully-equipped mobile unit that could deliver high-end detailing studio results on a customer's driveway or workplace car park.
                            </p>
                        </div>
                    </div>

                    <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                        <h3 className="text-xl font-bold mb-3">Why are we different?</h3>
                        <p className="text-gray-400 mb-4">
                            Unlike standard hand car washes, we use safe 2-bucket wash methods, fresh microfibre towels for every vehicle to prevent swirl marks, and specific PH-neutral chemicals designed not to strip your vehicles clear coat.
                        </p>
                        <Link to="/book" className="text-dds-accent font-semibold hover:text-white transition-colors flex items-center gap-1 group">
                            Experience the difference today <span className="group-hover:translate-x-1 transition-transform">→</span>
                        </Link>
                    </div>

                    <div className="pt-4 flex items-center gap-4">
                        <div className="flex gap-1 bg-white/5 py-2 px-3 rounded-lg border border-white/10">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <Star key={i} size={20} className="text-yellow-500 fill-yellow-500 drop-shadow-sm" />
                            ))}
                        </div>
                        <div>
                            <p className="font-bold text-lg text-white">Top Rated Local Service</p>
                            <p className="text-gray-400 text-sm">Trusted by hundreds of car enthusiasts.</p>
                        </div>
                    </div>
                </motion.div>

                {/* Feature Grid */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                >
                    {[
                        {
                            icon: ShieldCheck,
                            title: "Fully Insured",
                            desc: "Accredited, certified, and carrying comprehensive public liability insurance, giving you complete peace of mind while we work on your pride and joy."
                        },
                        {
                            icon: Truck,
                            title: "Professionally Fitted Van",
                            desc: "Our custom-outfitted van carries its own pure water supply and generator. We do not need to plug into your house or use your hose, allowing us to work anywhere."
                        },
                        {
                            icon: Droplets,
                            title: "High Quality Products",
                            desc: "We exclusively partner with industry-leading brands like Autoglym. Premium snow foams, waxes, and shampoos ensure a safe, high-gloss finish."
                        },
                        {
                            icon: Wrench,
                            title: "State of the Art Equipment",
                            desc: "From precise machine polishers to high-pressure extraction vacuums for deep carpet cleaning, we utilize professional tools to tackle any detailing job."
                        }
                    ].map((feature, idx) => (
                        <div key={idx} className="glass-panel p-8 hover:bg-white/10 transition-colors group">
                            <div className="w-14 h-14 rounded-xl bg-dds-blue/20 text-dds-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <feature.icon size={28} />
                            </div>
                            <h3 className="font-bold text-xl mb-3 text-white">{feature.title}</h3>
                            <p className="text-sm text-gray-400 leading-relaxed font-medium">
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
