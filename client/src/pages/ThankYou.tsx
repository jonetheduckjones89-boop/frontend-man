export default function ThankYou() {
    return (
        <div className="min-h-screen bg-[#FDFCF8] flex items-center justify-center p-6 font-sans text-stone-900">
            <div className="w-full max-w-2xl text-center space-y-8">
                <div className="space-y-4">
                    <h1 className="text-5xl md:text-6xl font-heading font-light tracking-tight text-stone-900">
                        Thank you.
                    </h1>

                    <p className="text-xl text-stone-600 max-w-lg mx-auto leading-relaxed font-light">
                        Your request has been received.
                    </p>

                    <p className="text-lg text-stone-500 max-w-md mx-auto leading-relaxed">
                        Our team will review your information and reach out shortly to schedule your demo.
                    </p>
                </div>

                <div className="pt-8">
                    <p className="text-sm text-stone-400">
                        OREN works with a limited number of organizations.
                    </p>
                </div>
            </div>
        </div>
    );
}
