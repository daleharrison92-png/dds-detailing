import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-black border-t border-white/10 py-12 mt-auto">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                    <h3 className="text-xl font-bold mb-4">DDS Detailing Service</h3>
                    <p className="text-gray-400">Professional car care, coming to your driveway across Herts, Beds, and Bucks.</p>
                </div>
                <div>
                    <h4 className="font-semibold mb-4 text-white">Quick Links</h4>
                    <ul className="space-y-2">
                        <li><Link to="/services" className="text-gray-400 hover:text-dds-accent">Services</Link></li>
                        <li><Link to="/about" className="text-gray-400 hover:text-dds-accent">About Us</Link></li>
                        <li><Link to="/book" className="text-gray-400 hover:text-dds-accent">Book a Valet</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-semibold mb-4 text-white">Legal</h4>
                    <ul className="space-y-2">
                        <li><Link to="/privacy" className="text-gray-400 hover:text-dds-accent">Privacy Policy</Link></li>
                        <li><Link to="/terms" className="text-gray-400 hover:text-dds-accent">Terms of Service</Link></li>
                    </ul>
                </div>
            </div>
            <div className="text-center text-gray-600 mt-12 pt-8 border-t border-white/10 text-sm">
                &copy; {new Date().getFullYear()} DDS Detailing Service. All rights reserved. <br />
                Made by <a href="https://zylix.ai" className="hover:text-dds-accent transition-colors" target="_blank" rel="noopener noreferrer">Zylix</a>
            </div>
        </footer>
    );
}
