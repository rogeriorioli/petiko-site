/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar, Hero, Services, FeaturedProducts, Testimonials, Contact, Footer, FloatingWhatsApp, InstagramFeed } from './components/Layout';

export default function App() {
  return (
    <div className="min-h-screen selection:bg-pet-pink selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <FeaturedProducts />
        <Testimonials />
        <InstagramFeed />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
