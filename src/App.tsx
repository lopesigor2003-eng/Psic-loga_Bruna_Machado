/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import ContactAndLocation from './components/ContactAndLocation';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-warm-cream font-sans text-charcoal-green antialiased selection:bg-rose-pastel/30">
      {/* Top Fixed Header with navigation links */}
      <Header />

      {/* Main semantic structural divisions */}
      <main id="main-content">
        {/* Intro section */}
        <Hero />

        {/* Biography / about section */}
        <About />

        {/* Professional photos and environment gallery */}
        <Gallery />

        {/* Catalog of specialized services */}
        <Services />

        {/* Spontaneous social evidence / customer feedback */}
        <Testimonials />

        {/* Channels of communication and physical location details */}
        <ContactAndLocation />
      </main>

      {/* Site footer including metadata, social, and policies */}
      <Footer />
    </div>
  );
}
