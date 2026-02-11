import { useEffect, useRef, useState } from 'react';
import { Star } from 'lucide-react';

function Reviews() {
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

    const reviews = [
        {
            author: 'Sarah Johnson',
            role: 'Founder, Tech Startup',
            image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
            content: 'YScroll completely transformed how I manage my time. I went from 4 hours of scrolling to just 30 minutes a day.',
            rating: 5,
        },
        {
            author: 'Michael Chen',
            role: 'Product Manager',
            image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400',
            content: 'The daily limit feature is a game-changer. Productivity increased by 40% within the first month.',
            rating: 5,
        },
        {
            author: 'Emily Rodriguez',
            role: 'Designer & Entrepreneur',
            image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
            content: 'Finally, an app that understands the real problem. YScroll gives me back hours every week.',
            rating: 5,
        },
        {
            author: 'David Park',
            role: 'Software Engineer',
            image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400',
            content: 'The gentle notifications keep me accountable without being annoying. Highly recommend!',
            rating: 5,
        },
    ];

    return (
        <div ref={sectionRef} id="reviews" className="bg-gradient-to-br from-gray-50 to-white py-20 md:py-32">
            <div className="max-w-[1400px] mx-auto px-8 md:px-16">
                <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <div className="inline-block bg-white border border-gray-200 text-gray-600 px-5 py-2 rounded-full text-sm font-medium mb-6">
                        Testimonials
                    </div>
                    <h2 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                        Loved by thousands<br />
                        of focused builders
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {reviews.map((review, index) => (
                        <div
                            key={review.author}
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            style={{ transitionDelay: `${index * 100}ms` }}
                        >
                            <div className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 h-full">
                                <div className="flex gap-1 mb-4">
                                    {Array.from({ length: review.rating }).map((_, i) => (
                                        <Star key={i} className="w-5 h-5 text-yellow-400" fill="#FBBF24" />
                                    ))}
                                </div>

                                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                                    "{review.content}"
                                </p>

                                <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                                    <img
                                        src={review.image}
                                        alt={review.author}
                                        className="w-12 h-12 rounded-full object-cover"
                                    />
                                    <div>
                                        <h4 className="font-bold text-gray-900">{review.author}</h4>
                                        <p className="text-gray-500 text-sm">{review.role}</p>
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

export default Reviews;
