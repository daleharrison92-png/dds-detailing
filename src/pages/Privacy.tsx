export default function Privacy() {
    return (
        <div className="py-12 px-4 max-w-4xl mx-auto min-h-[calc(100vh-73px)] w-full overflow-x-hidden">
            <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
            <div className="prose prose-invert max-w-none text-gray-300 space-y-6">
                <p>Last updated: {new Date().toLocaleDateString('en-GB')}</p>
                <p>Dean's Detailing Service ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.</p>

                <h2 className="text-2xl font-bold text-white mt-8 mb-4">1. Information We Collect</h2>
                <p>We may collect personal information that you voluntarily provide to us when you express an interest in obtaining information about us or our services, such as:</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Name and Contact Data (including email address, phone number, and postal address).</li>
                    <li>Vehicle Information (make, model, condition).</li>
                </ul>

                <h2 className="text-2xl font-bold text-white mt-8 mb-4">2. How We Use Your Information</h2>
                <p>We use the personal information collected via our website for a variety of business purposes described below:</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li>To fulfill and manage your bookings.</li>
                    <li>To communicate with you regarding your service.</li>
                    <li>To send administrative information to you.</li>
                </ul>

                <h2 className="text-2xl font-bold text-white mt-8 mb-4">3. Data Security</h2>
                <p>We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable.</p>

                <h2 className="text-2xl font-bold text-white mt-8 mb-4">4. Contact Us</h2>
                <p>If you have questions or comments about this Privacy Policy, please contact us.</p>
            </div>
        </div>
    );
}
