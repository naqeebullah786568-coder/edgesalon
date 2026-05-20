import { useState } from 'react';
import { Scissors, Menu, X, Phone, CalendarRange } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Navbar({ activeSection, setActiveSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'book', label: 'Book Appointment' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'offers', label: 'Offers & Packages' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setIsOpen(false);
    // Smoothly scroll to the top of the viewport for the newly active separate screen
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-gray-100/80 transition-shadow hover:shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-3 cursor-pointer group"
              id="nav-logo-btn"
            >
              <div className="p-2.5 rounded-xl bg-gray-900 text-white transition-transform duration-300 group-hover:rotate-12">
                <Scissors className="w-5 h-5" />
              </div>
              <div className="text-left">
                <span className="block text-lg font-bold tracking-tight text-gray-950 font-sans">
                  VANCE & CO.
                </span>
                <span className="block text-[10px] font-mono tracking-widest text-gray-500 uppercase">
                  Salon & Barber
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                    isActive
                      ? 'text-gray-950 bg-gray-100 font-semibold'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50/50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+923337865680"
              className="flex items-center gap-2 text-sm font-mono text-gray-600 hover:text-gray-950 transition-colors"
              title="Call Salon"
            >
              <Phone className="w-4 h-4 text-emerald-600 animate-pulse" />
              <span>+92 333 7865680</span>
            </a>
            <button
              id="nav-book-cta-btn"
              onClick={() => handleNavClick('book')}
              className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 hover:bg-gray-800 text-white font-medium text-sm rounded-xl tracking-tight transition-all active:scale-[0.98] shadow-sm cursor-pointer"
            >
              <CalendarRange className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex items-center md:hidden">
            <button
              id="mobile-nav-toggle-btn"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl text-gray-600 hover:text-gray-950 hover:bg-gray-100 transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-b border-gray-100 bg-white px-4 pt-2 pb-6 space-y-2 animate-fadeIn">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-item-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-gray-950 bg-gray-100 font-semibold border-l-4 border-gray-950'
                    : 'text-gray-600 hover:text-gray-950 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-4 pb-2 border-t border-gray-100 mt-4 space-y-4">
            <a
              href="tel:+923337865680"
              className="flex items-center gap-3 px-4 py-2 font-mono text-gray-700 hover:text-gray-950"
            >
              <Phone className="w-5 h-5 text-emerald-600" />
              <span>+92 333 7865680</span>
            </a>
            <div className="px-4">
              <button
                id="mobile-nav-book-cta-btn"
                onClick={() => handleNavClick('book')}
                className="w-full flex items-center justify-center gap-2 py-3 bg-gray-900 text-white font-medium rounded-xl hover:bg-gray-800 transition-colors cursor-pointer"
              >
                <CalendarRange className="w-4 h-4" />
                <span>Book Appointment</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
