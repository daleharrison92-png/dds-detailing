import { Check, ShieldCheck, Clock, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const packages = [
    {
        name: 'Bronze Valet',
        price: '40',
        monthlyPrice: '36',
        monthlyDiscount: '10% Off',
        popular: false,
        color: 'from-amber-700 to-amber-900',
        accentColor: 'text-amber-500',
        duration: 'Approx 1.5 - 2 Hours',
        features: [
            'Snow Foam Pre-Wash', 'Safe 2-Bucket Wash & Wax', 'Wheel Faces & Tyres Cleaned', 'High Pressure Rinse',
            'Full Microfibre Hand Dry', 'Inside Dust & Vacuumed', 'Exterior Windows Cleaned',
            'Premium Air Freshener', 'Dashboard Vacuumed', 'Inside Dash Shine Dressing',
            'Boot & Seats Vacuumed', 'Door Shuts Wiped Clean', 'Interior Windows Polished'
        ]
    },
    {
        name: 'Silver Valet',
        price: '70',
        monthlyPrice: '56',
        monthlyDiscount: '20% Off',
        popular: true,
        color: 'from-slate-400 to-slate-600',
        accentColor: 'text-slate-300',
        duration: 'Approx 2.5 - 3.5 Hours',
        features: [
            'Everything in Bronze, plus:',
            'After Shine applied to Exterior', 'Exterior Trims Dressed', 'Centre Console & Storage Cleaned',
            'Door Cards Deep Cleaned', 'Full Exterior Body & Wheel Shine', 'Luxury Interior Fragrance applied'
        ]
    },
    {
        name: 'Gold Valet',
        price: '100',
        monthlyPrice: '80',
        monthlyDiscount: '20% Off',
        popular: false,
        color: 'from-yellow-500 to-yellow-600',
        accentColor: 'text-yellow-400',
        duration: 'Approx 4 - 5 Hours',
        features: [
            'Everything in Silver, plus:',
            'Engine Bay Deep Clean & Shine', 'Autoglym Intensive Clean Shampoo', 'Treat Carpets & Fabric Seats (Stain Removal)'
        ]
    }
];

export default function Services() {
    return (
        <div className="py-12 md:py-16 min-h-[calc(100vh-73px)] relative w-full overflow-x-hidden">
            <div className="max-w-7xl mx-auto px-4 relative z-10 w-full">

                {/* Header Section */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-dds-accent font-semibold mb-6"
                    >
                        <Sparkles size={16} /> Transparent Pricing
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-bold mb-6"
                    >
                        Valeting Price List
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-300 leading-relaxed"
                    >
                        Choose the perfect package for your vehicle. We offer premium mobile detailing with top-tier chemicals and state of the art equipment.
                    </motion.p>
                </div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 lg:px-8">
                    {packages.map((pkg, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.15 }}
                            className={`glass-panel relative flex flex-col p-8 transition-all duration-300 hover:-translate-y-2 ${pkg.popular ? 'border-dds-blue/50 scale-105 shadow-2xl shadow-dds-blue/20 bg-white/10' : 'border-white/10 bg-white/5'}`}
                        >
                            {pkg.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-dds-blue to-dds-accent text-white px-6 py-1.5 rounded-full text-sm font-bold tracking-wider shadow-lg">
                                    MOST POPULAR
                                </div>
                            )}

                            <div className={`w-full py-4 rounded-xl mb-6 bg-gradient-to-r ${pkg.color} text-center shadow-inner`}>
                                <h3 className="text-2xl font-bold text-white tracking-wide">{pkg.name}</h3>
                            </div>

                            <div className="flex items-center gap-2 text-gray-400 text-sm mb-6 justify-center">
                                <Clock size={16} /> {pkg.duration}
                            </div>

                            <div className="mb-8">
                                <div className="flex items-end justify-center gap-2 mb-4">
                                    <span className="text-5xl font-bold tracking-tight">£{pkg.price}</span>
                                    <span className="text-gray-400 font-medium mb-1">/ one-off</span>
                                </div>

                                {/* Monthly Plan Widget */}
                                <div className="p-4 rounded-xl bg-black/40 border border-white/5 flex flex-col items-center justify-center relative overflow-hidden group">
                                    <div className={`absolute top-0 w-full h-1 bg-gradient-to-r ${pkg.color} opacity-50 group-hover:opacity-100 transition-opacity`}></div>
                                    <div className="flex justify-between items-center w-full mb-1">
                                        <span className="font-semibold text-gray-200">Monthly Plan</span>
                                        <span className={`text-sm font-black ${pkg.accentColor} bg-white/10 px-2 py-0.5 rounded`}>{pkg.monthlyDiscount}</span>
                                    </div>
                                    <div className="w-full flex items-baseline gap-1">
                                        <div className="text-3xl font-bold">£{pkg.monthlyPrice}</div>
                                        <div className="text-gray-400">/ mo</div>
                                    </div>
                                    <div className="text-xs text-gray-500 mt-2 w-full text-left">Based on Full Price 1st visit</div>
                                </div>
                            </div>

                            <ul className="space-y-4 mb-8 flex-grow">
                                {pkg.features.map((feature, j) => (
                                    <li key={j} className="flex items-start gap-3 opacity-90 hover:opacity-100 transition-opacity">
                                        <Check size={20} className={`${feature.includes('Everything in') ? pkg.accentColor : 'text-dds-accent'} shrink-0 mt-0.5`} />
                                        <span className={feature.includes('Everything in') ? 'font-bold text-white' : 'text-gray-300 leading-snug'}>
                                            {feature}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            <a href="/book" className={`w-full text-center py-4 rounded-xl font-bold transition-all mt-auto ${pkg.popular ? 'bg-dds-blue hover:bg-blue-600 text-white shadow-lg shadow-dds-blue/20 hover:shadow-dds-blue/40' : 'bg-white/10 hover:bg-white/20 text-white border border-white/10 hover:border-white/30'}`}>
                                Select {pkg.name}
                            </a>
                        </motion.div>
                    ))}
                </div>

                {/* Extras & Upgrades Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:px-8"
                >
                    {/* A La Carte Extras */}
                    <div className="glass-panel p-8 md:p-10 bg-white/5 border border-white/10">
                        <div className="flex items-center gap-3 mb-8">
                            <ShieldCheck className="text-dds-accent" size={28} />
                            <h3 className="text-3xl font-bold">A La Carte Extras</h3>
                        </div>
                        <p className="text-gray-400 mb-8">Customize your valet with our specialized add-ons. Price varies based on vehicle size and condition.</p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 mb-8">
                            <ul className="space-y-4 text-gray-300 font-medium">
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-dds-accent"></div> Machine Polish</li>
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-dds-accent"></div> Headlining Cleaned</li>
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-dds-accent"></div> Engine Bay Cleaned</li>
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-dds-accent"></div> Seats Shampooed</li>
                            </ul>
                            <ul className="space-y-4 text-gray-300 font-medium">
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-dds-accent"></div> Carpet Shampoo</li>
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-dds-accent"></div> Ceramic Coating</li>
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-dds-accent"></div> Tar & Glue Removal</li>
                            </ul>
                        </div>

                        <div className="p-5 bg-dds-blue/10 border border-dds-blue/20 rounded-xl inline-flex flex-col sm:flex-row gap-2 items-start sm:items-center">
                            <span className="font-bold text-dds-accent whitespace-nowrap">Price Varies</span>
                            <span className="text-gray-300">— Please discuss upon booking for a Quote</span>
                        </div>
                    </div>

                    {/* Premium Upgrades */}
                    <div className="flex flex-col gap-6 justify-center">

                        <div className="glass-panel p-8 bg-gradient-to-br from-yellow-900/40 to-black border border-yellow-600/30 hover:border-yellow-500/50 transition-colors group cursor-pointer">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h4 className="text-2xl font-bold text-yellow-500 mb-2 group-hover:text-yellow-400 transition-colors">Gold Valet <br className="hidden sm:block lg:hidden" />+ Leather Conditioned</h4>
                                    <p className="text-gray-400 max-w-sm">The ultimate interior rejuvenation. Full gold package combined with premium leather feed and treatment.</p>
                                </div>
                                <div className="text-4xl font-black text-white ml-4">£120</div>
                            </div>
                        </div>

                        <div className="glass-panel p-8 bg-gradient-to-br from-yellow-900/40 to-black border border-yellow-600/30 hover:border-yellow-500/50 transition-colors group cursor-pointer">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h4 className="text-2xl font-bold text-yellow-500 mb-2 group-hover:text-yellow-400 transition-colors">Gold Valet <br className="hidden sm:block lg:hidden" />+ Exterior Hand Polish</h4>
                                    <p className="text-gray-400 max-w-sm">Unrivaled exterior gloss. Full gold package followed by an intensive, high-gloss exterior hand polish.</p>
                                </div>
                                <div className="text-4xl font-black text-white ml-4">£160</div>
                            </div>
                        </div>

                    </div>
                </motion.div>
            </div>
        </div>
    );
}
