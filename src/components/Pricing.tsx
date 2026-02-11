import { useEffect, useRef, useState } from 'react';
import { Package, Star, Check } from 'lucide-react';

function Pricing() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <div ref={sectionRef} id="pricing" className="bg-white py-20 md:py-32">
            <div className="max-w-[1400px] mx-auto px-8 md:px-16">
                <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <div className="inline-block bg-gray-100 text-gray-600 px-5 py-2 rounded-full text-sm font-medium mb-6">
                        Pricing
                    </div>
                    <h2 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                        Simple Plans, Clear Value
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    <div
                        className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    >
                        <div className="bg-white border-2 border-gray-200 rounded-3xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 h-full">
                            <div className="flex items-center gap-3 mb-6">
                                <Package className="w-6 h-6 text-gray-900" />
                                <h3 className="text-2xl font-bold text-gray-900">Starter</h3>
                            </div>

                            <div className="mb-6">
                                <div className="flex items-baseline gap-2">
                                    <span className="text-5xl font-bold text-gray-900">$999</span>
                                    <span className="text-gray-600 text-xl">One Time</span>
                                </div>
                            </div>

                            <p className="text-gray-600 mb-8">
                                Perfect for solo founders and early-stage projects.
                            </p>

                            <button className="w-full bg-gray-900 hover:bg-gray-800 text-white py-4 rounded-full text-lg font-medium transition-all duration-300 hover:scale-105 mb-8">
                                Get Started
                            </button>

                            <div className="space-y-4">
                                {[
                                    '1 connected account',
                                    'Real-time dashboard access',
                                    'Basic reporting',
                                    'Email support',
                                    'Up to 2 team members',
                                ].map((feature) => (
                                    <div key={feature} className="flex items-center gap-3">
                                        <Check className="w-5 h-5 text-gray-400 flex-shrink-0" />
                                        <span className="text-gray-600">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div
                        className={`transition-all duration-1000 delay-150 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    >
                        <div className="relative bg-white border-4 border-[#5B9FED] rounded-3xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 h-full">
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#5B9FED] text-white px-6 py-2 rounded-full text-sm font-medium">
                                Best Deal
                            </div>

                            <div className="flex items-center gap-3 mb-6 mt-4">
                                <Star className="w-6 h-6 text-[#5B9FED]" fill="#5B9FED" />
                                <h3 className="text-2xl font-bold text-gray-900">Growth</h3>
                            </div>

                            <div className="mb-6">
                                <div className="flex items-baseline gap-2">
                                    <span className="text-5xl font-bold text-gray-900">$25</span>
                                </div>
                            </div>

                            <p className="text-gray-600 mb-8">
                                Ideal for growing teams who need deeper insights.
                            </p>

                            <button className="w-full bg-[#5B9FED] hover:bg-[#4A8EDB] text-white py-4 rounded-full text-lg font-medium transition-all duration-300 hover:scale-105 mb-8">
                                Get Started
                            </button>

                            <div className="space-y-4">
                                {[
                                    'Up to 5 connected accounts',
                                    'Advanced analytics',
                                    'Automated reports',
                                    'Priority email support',
                                    'Up to 10 team members',
                                ].map((feature) => (
                                    <div key={feature} className="flex items-center gap-3">
                                        <Check className="w-5 h-5 text-[#5B9FED] flex-shrink-0" />
                                        <span className="text-gray-600">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Pricing;
