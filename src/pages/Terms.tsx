export default function Terms() {
    return (
        <div className="py-12 px-4 max-w-4xl mx-auto min-h-[calc(100vh-73px)] w-full overflow-x-hidden">
            <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
            <div className="prose prose-invert max-w-none text-gray-300 space-y-6">
                <p>Last updated: {new Date().toLocaleDateString('en-GB')}</p>

                <h2 className="text-2xl font-bold text-white mt-8 mb-4">1. Agreement to Terms</h2>
                <p>By accessing or using Dean's Detailing Service (DDS), you agree to be bound by these Terms of Service. If you do not agree with all of these Terms, then you are expressly prohibited from using the Site and our services.</p>

                <h2 className="text-2xl font-bold text-white mt-8 mb-4">2. Service Provision</h2>
                <ul className="list-disc pl-5 space-y-2">
                    <li>We require access to the vehicle and a safe working environment.</li>
                    <li>While our vans are fully equipped with water and power, we may occasionally request access to utilities in extreme circumstances.</li>
                    <li>Please remove all personal belongings from the vehicle prior to our arrival. We are not responsible for lost items.</li>
                </ul>

                <h2 className="text-2xl font-bold text-white mt-8 mb-4">3. Pricing and Payment</h2>
                <p>All prices are subject to change. The pricing provided on the website is a guide. Vehicles that are heavily soiled (e.g., extensive pet hair, mold, biohazards) may incur additional charges, which will be discussed before work commences.</p>

                <h2 className="text-2xl font-bold text-white mt-8 mb-4">4. Cancellations</h2>
                <p>We kindly request at least 48 hours notice for cancellations. Late cancellations may incur a fee.</p>

                <h2 className="text-2xl font-bold text-white mt-8 mb-4">5. Liability and Insurance</h2>
                <p>We are fully insured. However, we are not liable for pre-existing damage, loose interior trim, or mechanical faults that become apparent during or after the cleaning process.</p>
            </div>
        </div>
    );
}
