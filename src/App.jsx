import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ShopByConcern from './components/ShopByConcern';
import About from './components/About';
import MissionVision from './components/MissionVision';
import Products from './components/Products';
import WhyChooseUs from './components/WhyChooseUs';
import Philosophy from './components/Philosophy';
import LaunchCountdown from './components/LaunchCountdown';
import PreBooking from './components/PreBooking';
import Contact from './components/Contact';
import CustomerReviews from './components/CustomerReviews';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {
  return (
    <div className="min-h-screen bg-cream text-forest-dark">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Products />
        <ShopByConcern />
        <MissionVision />
        <WhyChooseUs />
        <Philosophy />
        <LaunchCountdown />
        <PreBooking />
        <Contact />
        <CustomerReviews />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
