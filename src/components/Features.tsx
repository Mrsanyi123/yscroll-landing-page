import { useEffect, useRef, useState } from 'react';

function Features() {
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

    const features = [
        {
            title: 'Daily Limit',
            description: 'Monitor your finances live with clear, intuitive dashboards.',
        },
        {
            title: 'Automated Reports',
            description: 'Generate summaries instantly—no manual work needed.',
        },
        {
            title: 'Smart Budgeting',
            description: 'Plan and adjust with AI-powered budget suggestions.',
        },
        {
            title: 'Secure Syncing',
            description: 'Link accounts safely with real-time data syncing.',
        },
        {
            title: 'Growth Score',
            description: 'View key metrics and trends at a glance.',
        },
    ];

    return (
        <div ref={sectionRef} className="bg-white py-20 md:py-32">
            <div className="max-w-[1400px] mx-auto px-8 md:px-16">
                <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <div className="inline-block bg-gray-100 text-gray-600 px-5 py-2 rounded-full text-sm font-medium mb-6">
                        Features
                    </div>
                    <h2 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                        Streamline Finances with<br />
                        Smart Features
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8 mb-12">
                    {features.slice(0, 3).map((feature, index) => (
                        <div
                            key={feature.title}
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            style={{ transitionDelay: `${index * 150}ms` }}
                        >
                            <div className="bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group h-full">
                                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-600 mb-8">
                                    {feature.description}
                                </p>
                                <div className="bg-black rounded-3xl p-6 aspect-[3/4] flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-500">
                                    <div className="w-full h-full bg-gray-900 rounded-2xl flex flex-col items-center justify-center">
                                        <div className="text-white text-xs mb-4">Daily Limit</div>
                                        <div className="relative w-32 h-32">
                                            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                                                <circle
                                                    cx="50"
                                                    cy="50"
                                                    r="40"
                                                    stroke="#1F2937"
                                                    strokeWidth="4"
                                                    fill="none"
                                                />
                                                <circle
                                                    cx="50"
                                                    cy="50"
                                                    r="40"
                                                    stroke="#22C55E"
                                                    strokeWidth="6"
                                                    fill="none"
                                                    strokeDasharray="251.2"
                                                    strokeDashoffset="200"
                                                    strokeLinecap="round"
                                                    className="animate-pulse"
                                                />
                                            </svg>
                                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                                <div className="text-green-500 text-3xl font-bold">|</div>
                                                <div className="text-white text-2xl font-bold">0.30</div>
                                                <div className="text-gray-500 text-xs">min</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {features.slice(3).map((feature, index) => (
                        <div
                            key={feature.title}
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            style={{ transitionDelay: `${(index + 3) * 150}ms` }}
                        >
                            <div className="bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group h-full">
                                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-600 mb-8">
                                    {feature.description}
                                </p>
                                <div className="bg-black rounded-3xl p-6 aspect-[16/10] flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-500">
                                    <div className="w-full h-full bg-gray-900 rounded-2xl flex flex-col items-center justify-center">
                                        <div className="text-white text-xs mb-4">Daily Limit</div>
                                        <div className="relative w-32 h-32">
                                            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                                                <circle
                                                    cx="50"
                                                    cy="50"
                                                    r="40"
                                                    stroke="#1F2937"
                                                    strokeWidth="4"
                                                    fill="none"
                                                />
                                                <circle
                                                    cx="50"
                                                    cy="50"
                                                    r="40"
                                                    stroke="#22C55E"
                                                    strokeWidth="6"
                                                    fill="none"
                                                    strokeDasharray="251.2"
                                                    strokeDashoffset="200"
                                                    strokeLinecap="round"
                                                    className="animate-pulse"
                                                />
                                            </svg>
                                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                                <div className="text-green-500 text-3xl font-bold">|</div>
                                                <div className="text-white text-2xl font-bold">0.30</div>
                                                <div className="text-gray-500 text-xs">min</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Features;
