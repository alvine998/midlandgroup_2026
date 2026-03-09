import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import VisionMission from '../components/VisionMission';
import Projects from '../components/Projects';
import News from '../components/News';
import Footer from '../components/Footer';

export default function Home() {
    return (
        <div className="min-h-screen">
            <Navigation />
            <Hero />
            <VisionMission />
            <Projects />
            <News />
            <Footer />
        </div>
    );
}
