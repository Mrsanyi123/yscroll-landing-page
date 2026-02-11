import Navigation from './components/Navigation';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
    return (
        <div className="min-h-screen bg-white">
            <Navigation />
            <Hero />
            <HowItWorks />
            <Features />
            <Pricing />
            <Reviews />
            <FAQ />
            <Footer />
        </div>
    );
}

export default App;
