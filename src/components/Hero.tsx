import { useEffect, useState } from 'react';

function Hero() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <div className="min-h-screen bg-white pt-32 md:pt-40">
            <div className="max-w-[1400px] mx-auto px-8 md:px-16">
                <div className="grid md:grid-cols-2 gap-8 items-start mb-12">
                    <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        <h1 className="text-5xl md:text-7xl font-bold leading-tight text-gray-900 mb-8">
                            Stop Endless Scrolling,<br />
                            take control of your time
                        </h1>
                    </div>

                    <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} flex flex-col items-end`}>
                        <p className="text-gray-500 text-lg md:text-xl mb-8 text-right max-w-md">
                            yscroll helps you limit endless scrolling, stay focused, and get more work done.
                        </p>
                        <button className="bg-[#5B9FED] hover:bg-[#4A8EDB] text-white px-8 py-4 rounded-full text-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg">
                            Get App
                        </button>
                    </div>
                </div>

                <div className="relative mt-20">
                    <div className="bg-gradient-to-b from-gray-50 to-gray-100 rounded-3xl pt-20 pb-0 px-8 md:px-20 relative overflow-hidden">
                        <div className="absolute top-8 left-8 animate-float">
                            <div className="bg-black text-white px-6 py-3 rounded-full text-sm font-medium shadow-lg">
                                Smarter tools for investing
                            </div>
                        </div>

                        <div className="absolute top-12 right-8 animate-float-delayed">
                            <div className="bg-black text-white px-6 py-3 rounded-full text-sm font-medium shadow-lg">
                                Grow wealth with ease
                            </div>
                        </div>

                        <div className="relative flex items-end justify-center gap-4 md:gap-8">
                            <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'} relative z-10 transform hover:scale-105 transition-transform duration-500`}>
                                <div className="bg-black rounded-[40px] p-4 shadow-2xl w-[240px] md:w-[280px] h-[480px] md:h-[560px] flex items-center justify-center border-8 border-gray-800">
                                    <div className="w-full h-full bg-gray-900 rounded-3xl flex flex-col items-center justify-center p-6">
                                        <div className="text-white text-xl font-medium mb-8">Enable Permissions</div>
                                        <div className="text-gray-400 text-sm text-center mb-8 px-4">
                                            Yscroll needs screen recording permissions
                                        </div>
                                        <div className="relative w-32 h-32 mb-8">
                                            <svg className="w-full h-full" viewBox="0 0 100 100">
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
                                                    strokeWidth="4"
                                                    fill="none"
                                                    strokeDasharray="251.2"
                                                    strokeDashoffset="125.6"
                                                    strokeLinecap="round"
                                                    className="animate-progress"
                                                />
                                            </svg>
                                            <div className="absolute inset-0 flex items-center justify-center text-white text-2xl font-bold">
                                                2/2
                                            </div>
                                        </div>
                                        <div className="space-y-3 w-full">
                                            <div className="flex items-center gap-3 bg-gray-800 rounded-lg p-3">
                                                <div className="text-green-500">✓</div>
                                                <div className="text-white text-sm">Accessibility Service</div>
                                            </div>
                                            <div className="flex items-center gap-3 bg-gray-800 rounded-lg p-3">
                                                <div className="text-green-500">✓</div>
                                                <div className="text-white text-sm">Screen Recording</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'} relative z-20 transform hover:scale-105 transition-transform duration-500`}>
                                <div className="bg-black rounded-[40px] p-4 shadow-2xl w-[260px] md:w-[300px] h-[520px] md:h-[600px] flex items-center justify-center border-8 border-gray-800">
                                    <div className="w-full h-full bg-gray-900 rounded-3xl flex flex-col items-center justify-center p-6">
                                        <div className="text-white text-3xl font-bold mb-4">Time's Up!</div>
                                        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-8 animate-bounce">
                                            <div className="text-4xl">⏱️</div>
                                        </div>
                                        <div className="text-gray-400 text-center mb-8 px-4">
                                            You've reached your Daily Limit of scrolling for 30 Minutes
                                        </div>
                                        <button className="bg-white text-gray-900 px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors">
                                            Go Back To Home
                                        </button>
                                        <div className="text-gray-600 text-xs mt-6">
                                            Go back to being productive 🔥
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className={`transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'} relative z-10 transform hover:scale-105 transition-transform duration-500`}>
                                <div className="bg-black rounded-[40px] p-4 shadow-2xl w-[240px] md:w-[280px] h-[480px] md:h-[560px] flex items-center justify-center border-8 border-gray-800">
                                    <div className="w-full h-full bg-gray-900 rounded-3xl flex flex-col items-center justify-center p-6">
                                        <div className="text-white text-sm mb-4">Daily Limit</div>
                                        <div className="relative w-48 h-48 mb-4">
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
                                                />
                                            </svg>
                                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                                <div className="text-green-500 text-6xl font-bold mb-2">|</div>
                                                <div className="text-white text-4xl font-bold">0.30</div>
                                                <div className="text-gray-500 text-sm">min</div>
                                            </div>
                                        </div>
                                        <div className="text-gray-600 text-xs">0 <span className="mx-20">30</span></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Hero;
