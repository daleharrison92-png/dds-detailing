import { motion } from 'framer-motion';
import { ShieldCheck, Clock, MapPin } from 'lucide-react';

export default function Booking() {
    return (
        <div className="py-12 md:py-16 min-h-[calc(100vh-73px)] flex items-center justify-center px-4 relative z-10 w-full overflow-x-hidden">

            <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">

                {/* Information Sidebar */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:col-span-2 space-y-8"
                >
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">Book Your Valet</h1>
                        <p className="text-gray-400 text-lg">Secure your slot today. We travel directly to your location across our service area.</p>
                    </div>

                    <div className="space-y-6">
                        <div className="flex gap-4 items-start">
                            <div className="p-3 rounded-lg bg-dds-blue/20 text-dds-accent shrink-0">
                                <ShieldCheck size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-white mb-1">No Upfront Payment</h3>
                                <p className="text-sm text-gray-400">Fill out this request form and we will call you to confirm your exact date and time. Payment is taken upon completion of the job.</p>
                            </div>
                        </div>

                        <div className="flex gap-4 items-start">
                            <div className="p-3 rounded-lg bg-dds-blue/20 text-dds-accent shrink-0">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-white mb-1">Service Area</h3>
                                <p className="text-sm text-gray-400">Exclusively serving Hertfordshire, Bedfordshire, and Buckinghamshire. Out-of-area requests may incur a travel fee.</p>
                            </div>
                        </div>

                        <div className="flex gap-4 items-start">
                            <div className="p-3 rounded-lg bg-dds-blue/20 text-dds-accent shrink-0">
                                <Clock size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-white mb-1">Working Hours</h3>
                                <p className="text-sm text-gray-400">Monday - Saturday: 8am - 6pm<br />Sunday: Closed</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* The Lead Form */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="lg:col-span-3 glass-panel p-8 md:p-10 w-full relative"
                >
                    <form className="space-y-6">

                        <div className="pb-4 border-b border-white/10">
                            <h2 className="text-xl font-bold mb-1">Contact Details</h2>
                            <p className="text-xs text-gray-400">How should we reach you to confirm your slot?</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">First Name <span className="text-red-500">*</span></label>
                                <input type="text" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-dds-blue focus:ring-1 focus:ring-dds-blue transition-colors placeholder-gray-600" placeholder="John" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Last Name <span className="text-red-500">*</span></label>
                                <input type="text" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-dds-blue focus:ring-1 focus:ring-dds-blue transition-colors placeholder-gray-600" placeholder="Doe" required />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Email Address <span className="text-red-500">*</span></label>
                                <input type="email" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-dds-blue focus:ring-1 focus:ring-dds-blue transition-colors placeholder-gray-600" placeholder="john@example.com" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number <span className="text-red-500">*</span></label>
                                <input type="tel" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-dds-blue focus:ring-1 focus:ring-dds-blue transition-colors placeholder-gray-600" placeholder="07123 456789" required />
                            </div>
                        </div>

                        <div className="pb-4 pt-4 border-b border-white/10">
                            <h2 className="text-xl font-bold mb-1">Vehicle Details</h2>
                            <p className="text-xs text-gray-400">What are we detailing today?</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Postcode (Location) <span className="text-red-500">*</span></label>
                                <input type="text" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-dds-blue focus:ring-1 focus:ring-dds-blue transition-colors placeholder-gray-600" placeholder="e.g. WD17 1AB" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Vehicle Make & Model <span className="text-red-500">*</span></label>
                                <input type="text" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-dds-blue focus:ring-1 focus:ring-dds-blue transition-colors placeholder-gray-600" placeholder="e.g. Range Rover Sport" required />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Select Service Package <span className="text-red-500">*</span></label>
                            <select className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-dds-blue focus:ring-1 focus:ring-dds-blue transition-colors appearance-none" required defaultValue="">
                                <option value="" disabled>Please select an option...</option>
                                <option value="needs-advice">I'm not sure, I need advice / Quote</option>
                                <option value="bronze">Bronze Valet (£40)</option>
                                <option value="silver">Silver Valet (£70)</option>
                                <option value="gold">Gold Valet (£100)</option>
                                <option value="gold-leather">Gold + Leather Conditioned (£120)</option>
                                <option value="gold-polish">Gold + Exterior Hand Polish (£160)</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Any additional notes or extras required?</label>
                            <textarea rows={4} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-dds-blue focus:ring-1 focus:ring-dds-blue transition-colors resize-none placeholder-gray-600" placeholder="e.g. Need pet hair removal, tar removal, specific time request..."></textarea>
                        </div>

                        <div className="pt-4">
                            <button type="button" className="w-full btn-primary py-4 text-lg font-bold shadow-xl shadow-dds-blue/20 hover:scale-[1.01] transition-transform">
                                Submit Booking Request
                            </button>
                        </div>

                        <p className="text-xs text-center text-gray-500 mt-4">
                            By submitting this form, you agree to our Privacy Policy. We will not share your details with third parties.
                        </p>
                    </form>
                </motion.div>
            </div>
        </div>
    );
}
