import { useState } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import FeaturedCreations from './components/sections/FeaturedCreations';
import Services from './components/sections/Services';
import About from './components/sections/About';
import ContactSections from './components/sections/ContactSections';
import MediaDialog from './components/creations/MediaDialog';
import VideoPortfolio from './components/sections/VideoPortfolio';
import PhotoPortfolio from './components/sections/PhotoPortfolio';
import FloatingWhatsApp from './components/layout/FloatingWhatsApp';
import BackToTop from './components/layout/BackToTop';
import VideoModal from './components/videos/VideoModal';

export default function App() {
  const [selectedCreation, setSelectedCreation] = useState(null);
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navbar />
    <main id="main" tabIndex={-1}>
      <Hero onPreview={setSelectedCreation} />
      <FeaturedCreations onPreview={setSelectedCreation} />
      <VideoPortfolio />
      <PhotoPortfolio />
      <Services />
      <About />
      <ContactSections />
    </main>
    <Footer />
    <FloatingWhatsApp />
    <BackToTop />
    <MediaDialog creation={selectedCreation?.type === 'video' ? null : selectedCreation} onClose={() => setSelectedCreation(null)} />
    <VideoModal video={selectedCreation?.type === 'video' ? selectedCreation : null} onClose={() => setSelectedCreation(null)} />
  </>;
}
