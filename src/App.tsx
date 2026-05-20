import { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Services from './components/Services';
import BookingForm from './components/BookingForm';
import GallerySection from './components/GallerySection';
import OffersSection from './components/OffersSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import { Service, DealOffer } from './types';
import { SERVICES } from './data';
import { Scissors, ShieldCheck, Mail, MapPin, Phone } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [preSelectedService, setPreSelectedService] = useState<Service | null>(null);

  const handleSelectServiceAndBook = (service: Service) => {
    setPreSelectedService(service);
    setActiveSection('book');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApplyDealAndBook = (deal: DealOffer) => {
    // Determine target service related to package
    const matchingService = SERVICES.find(s => s.name === deal.includedServices?.[0]) || SERVICES[0];
    setPreSelectedService(matchingService);
    setActiveSection('book');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearPreSelected = () => {
    setPreSelectedService(null);
  };

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'home':
        return (
          <Home
            onBookNow={() => {
              setActiveSection('book');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onExploreServices={() => {
              setActiveSection('services');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onViewOffers={() => {
              setActiveSection('offers');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        );
      case 'services':
        return <Services onSelectServiceAndBook={handleSelectServiceAndBook} />;
      case 'book':
        return (
          <BookingForm 
            preSelectedService={preSelectedService} 
            onClearPreSelected={handleClearPreSelected}
          />
        );
      case 'gallery':
        return <GallerySection />;
      case 'offers':
        return <OffersSection onApplyDealAndBook={handleApplyDealAndBook} />;
      case 'about':
        return <AboutSection />;
      case 'contact':
        return <ContactSection />;
      default:
        return null;
    }
  };

  return (
    <div id="salon-app-root" className="min-h-screen bg-white text-gray-900 flex flex-col font-sans selection:bg-gray-950 selection:text-white">
      {/* Dynamic Header */}
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Primary Section Render Block */}
      <main className="flex-grow animate-fadeIn">
        {renderActiveSection()}
      </main>

      {/* Aesthetic High-Contrast Footer */}
      <footer className="bg-gray-50 border-t border-gray-150 py-16 text-left selection:bg-amber-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            
            {/* Branded Identity info */}
            <div className="space-y-4">
              <button
                onClick={() => {
                  setActiveSection('home');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex items-center gap-3 cursor-pointer group text-left font-sans"
              >
                <div className="p-2 rounded-xl bg-gray-950 text-white transition-all group-hover:bg-amber-600">
                  <Scissors className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-md font-bold tracking-tight text-gray-950">VANCE & CO.</span>
                  <span className="block text-[9px] font-mono tracking-widest text-gray-400 uppercase">Salon & Barber Shop</span>
                </div>
              </button>
              <p className="text-xs text-gray-500 leading-relaxed font-sans">
                Preserving vintage straight razor precision while engineering cutting-edge modern texturised quiffs, fades, and skin health regimens.
              </p>
            </div>

            {/* Quick sections anchors */}
            <div className="space-y-4">
              <h4 className="text-xs font-mono uppercase tracking-widest text-gray-400">Quick Links</h4>
              <ul className="space-y-2.5 text-xs text-gray-600 font-sans">
                <li>
                  <button onClick={() => { setActiveSection('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-gray-950 cursor-pointer text-left">
                    Services Catalog
                  </button>
                </li>
                <li>
                  <button onClick={() => { setActiveSection('book'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-gray-950 cursor-pointer text-left">
                    Appointment Scheduler
                  </button>
                </li>
                <li>
                  <button onClick={() => { setActiveSection('gallery'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-gray-950 cursor-pointer text-left">
                    Transformation Gallery
                  </button>
                </li>
                <li>
                  <button onClick={() => { setActiveSection('offers'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-gray-950 cursor-pointer text-left">
                    Combo Deals & Offers
                  </button>
                </li>
              </ul>
            </div>

            {/* Direct Contacts brief */}
            <div className="space-y-4">
              <h4 className="text-xs font-mono uppercase tracking-widest text-gray-400">Location Contacts</h4>
              <ul className="space-y-3 text-xs text-gray-600 font-sans">
                <li className="flex gap-2 items-start">
                  <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                  <span>Airport Road, Quetta, Pakistan</span>
                </li>
                <li className="flex gap-2 items-center">
                  <Phone className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <span>+92 333 7865680</span>
                </li>
                <li className="flex gap-2 items-center">
                  <Mail className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <span>support@vancesalon.com</span>
                </li>
              </ul>
            </div>

            {/* Safe Seal block */}
            <div className="space-y-4 bg-white p-5 rounded-2xl border border-gray-150">
              <div className="flex gap-2.5 items-center text-emerald-700">
                <ShieldCheck className="w-5 h-5" />
                <span className="text-xs font-bold text-gray-950 font-sans">Grooming Security</span>
              </div>
              <p className="text-[11px] text-gray-500 leading-relaxed font-sans">
                No advanced pre-shave payments required. Zero processing fees. Settle everything at the register upon makeover completion.
              </p>
            </div>

          </div>

          <div className="mt-12 pt-6 border-t border-gray-200/60 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-gray-400 font-mono">
            <span>© 2026 Vance & Co. Salon & Barber Shop. All rights reserved.</span>
            <div className="flex gap-4">
              <span>Hygienic standard certified</span>
              <span>•</span>
              <span>Terms of Booking</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
