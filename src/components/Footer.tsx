import { useState } from 'react';

function Footer() {
    const [email, setEmail] = useState('');

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Subscribe:', email);
    };

    return (
        <footer className="bg-gray-50 py-20">
            <div className="max-w-[1400px] mx-auto px-8 md:px-16">
                <div className="grid md:grid-cols-3 gap-16 mb-20">
                    <div>
                        <h3 className="text-gray-500 text-lg mb-4">Contact us at</h3>
                        <a
                            href="mailto:lunera@tech.com"
                            className="text-3xl font-bold text-gray-900 hover:text-[#5B9FED] transition-colors"
                        >
                            lunera@tech.com
                        </a>

                        <form onSubmit={handleSubscribe} className="mt-8">
                            <div className="relative">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="name@email.com"
                                    className="w-full bg-white border border-gray-200 rounded-full px-6 py-4 pr-32 focus:outline-none focus:ring-2 focus:ring-[#5B9FED] transition-all"
                                />
                                <button
                                    type="submit"
                                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#5B9FED] hover:bg-[#4A8EDB] text-white px-6 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105"
                                >
                                    Subscribe
                                </button>
                            </div>
                        </form>
                    </div>

                    <div>
                        <h4 className="text-gray-400 text-lg mb-6">Links</h4>
                        <ul className="space-y-4">
                            {['Features', 'Pricing', 'Reviews', 'FAQ', 'Contact'].map((item) => (
                                <li key={item}>
                                    <a
                                        href={`#${item.toLowerCase()}`}
                                        className="text-gray-600 hover:text-gray-900 transition-colors text-lg"
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-gray-400 text-lg mb-6">More Resources</h4>
                        <ul className="space-y-4">
                            {['FAQ', 'Blog', 'Testimonials', 'Terms', 'Privacy Policy'].map((item) => (
                                <li key={item}>
                                    <a
                                        href={`#${item.toLowerCase().replace(' ', '-')}`}
                                        className="text-gray-600 hover:text-gray-900 transition-colors text-lg"
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-200 pt-8">
                    <p className="text-gray-400 text-sm">Built By Sanyi Diriba</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
