import { Sparkles, Clock, TrendingUp } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

function HowItWorks() {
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
            icon: Sparkles,
            title: 'Enable Permissions',
            description: 'YScroll will use this permissions to detect shorts and track your activity and also block the screen.',
            number: '01',
        },
        {
            icon: Clock,
            title: 'Track in Real-Time',
            description: 'View all your financial data live on one clean dashboard.',
            number: '02',
        },
        {
            icon: TrendingUp,
            title: 'Grow Smarter, Faster',
            description: 'Use insights and reports to guide better business decisions.',
            number: '03',
        },
    ];

    return (
        <div ref={sectionRef} className="max-w-[1400px] mx-auto px-8 md:px-16 py-20 md:py-32">
            <div className="grid md:grid-cols-2 gap-16 items-start">
                <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                    <div className="inline-block bg-gray-100 text-gray-600 px-5 py-2 rounded-full text-sm font-medium mb-8">
                        How It Works
                    </div>
                    <h2 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                        From setup to<br />
                        insight—just three<br />
                        simple steps.
                    </h2>
                </div>

                <div className="space-y-6">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <div
                                key={feature.title}
                                className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
                                style={{ transitionDelay: `${index * 150}ms` }}
                            >
                                <div className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="w-14 h-14 bg-[#5B9FED] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                            <Icon className="w-7 h-7 text-white" />
                                        </div>
                                        <div className="text-gray-300 text-xl font-bold">{feature.number}</div>
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600 text-base leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export default HowItWorks;
