import { useState } from 'react';
import { SERVICES } from '../data';
import { Service } from '../types';
import { Clock, Check, Scissors, Brush, Sparkles, Star } from 'lucide-react';

interface ServicesProps {
  onSelectServiceAndBook: (service: Service) => void;
}

export default function Services({ onSelectServiceAndBook }: ServicesProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'hair' | 'beard' | 'facial' | 'styling'>('all');

  const tabs: { id: 'all' | 'hair' | 'beard' | 'facial' | 'styling'; label: string; icon: string }[] = [
    { id: 'all', label: 'All Services', icon: '💈' },
    { id: 'hair', label: 'Haircuts & Fades', icon: '✂️' },
    { id: 'beard', label: 'Beard & Razors', icon: '🧔' },
    { id: 'facial', label: 'Facials & Care', icon: '🧖' },
    { id: 'styling', label: 'Styling & Design', icon: '✨' },
  ];

  const filteredServices = activeTab === 'all'
    ? SERVICES
    : SERVICES.filter(service => service.category === activeTab);

  const getCategoryTheme = (category: string) => {
    switch(category) {
      case 'hair': return 'bg-blue-50 text-blue-800 border-blue-200/60';
      case 'beard': return 'bg-amber-50 text-amber-800 border-amber-200/60';
      case 'facial': return 'bg-emerald-50 text-emerald-800 border-emerald-200/60';
      default: return 'bg-purple-50 text-purple-800 border-purple-200/60';
    }
  };

  return (
    <section id="services" className="w-full bg-white py-16 sm:py-24 border-t border-gray-100/60 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Head Intro */}
        <div className="flex flex-col md:flex-row md:items-end justify-between items-start mb-12 gap-6">
          <div className="space-y-3">
            <p className="text-xs font-mono tracking-wider text-gray-400 uppercase">OUR MENU</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-950 font-sans">
              Services & Precision Pricing
            </h2>
            <p className="text-sm sm:text-base text-gray-500 max-w-xl">
              We charge transparent flat fees with absolutely zero hidden surcharges. Enjoy specialized products, complimentary washes, and warm neck-conditioning shaves.
            </p>
          </div>
          
          {/* Quick trust banner */}
          <div className="flex gap-4 p-4 border border-gray-100 rounded-2xl bg-gray-50/50">
            <div className="text-emerald-600 font-sans text-xl font-bold flex items-center justify-center bg-white border border-gray-100 w-12 h-12 rounded-xl">
              ✓
            </div>
            <div>
              <span className="block text-xs font-bold text-gray-900">Wash & Shave Included</span>
              <span className="block text-[10px] text-gray-500 font-mono">Complimentary with every cut</span>
            </div>
          </div>
        </div>

        {/* Tab Selection Filter */}
        <div className="flex flex-wrap gap-2 pb-4 mb-10 border-b border-gray-100 overflow-x-auto scrollbar-none">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`services-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-gray-950 text-white shadow-md shadow-gray-950/10'
                    : 'bg-gray-100 hover:bg-gray-200/80 text-gray-700'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Services Multi-grid container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => {
            return (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                className={`bg-white p-6 rounded-2xl border transition-all flex flex-col justify-between ${
                  service.popular
                    ? 'border-gray-950 ring-1 ring-gray-950 bg-gray-50/10 relative shadow-sm'
                    : 'border-gray-100/80 hover:border-gray-200'
                }`}
              >
                {/* Popular Marker */}
                {service.popular && (
                  <span className="absolute -top-3 left-6 inline-flex items-center gap-1 px-3 py-1 bg-gray-950 text-white text-[10px] font-mono font-bold rounded-full uppercase tracking-widest shadow-sm">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    <span>Popular Selection</span>
                  </span>
                )}

                <div>
                  {/* Category & Duration Row */}
                  <div className="flex justify-between items-center mb-4">
                    <span className={`text-[10px] uppercase font-mono tracking-wider px-2 py-0.5 rounded border ${getCategoryTheme(service.category)}`}>
                      {service.category === 'hair' ? 'Hair Cut' : service.category === 'beard' ? 'Beard Groom' : service.category === 'facial' ? 'Facial' : 'Styling'}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-gray-500 font-mono">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{service.durationMin} mins</span>
                    </div>
                  </div>

                  {/* Title & Price */}
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <h3 className="text-base font-bold text-gray-950 font-sans tracking-tight">
                      {service.name}
                    </h3>
                    <span className="text-lg font-mono font-bold text-gray-950">
                      ${service.price}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Select / Book CTA */}
                <button
                  id={`select-service-btn-${service.id}`}
                  onClick={() => onSelectServiceAndBook(service)}
                  className={`w-full py-3 rounded-xl text-xs font-semibold tracking-tight transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 ${
                    service.popular
                      ? 'bg-gray-950 text-white hover:bg-gray-800'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Select & Book Now</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Custom Combo Offer Reminder Card */}
        <div className="mt-16 bg-amber-50/40 border border-amber-200/50 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex gap-4 items-start">
            <div className="p-3 bg-amber-100 text-amber-900 rounded-xl">
              ✨
            </div>
            <div className="space-y-1">
              <h4 className="text-base font-bold text-gray-950 font-sans">Looking for the ultimate transformational value?</h4>
              <p className="text-sm text-gray-600 max-w-xl">
                Check out our bundled luxury packages! Save up to 25% to 30% by combining pre-arranged signature haircuts, beard sculpted detailing, and skincare sessions.
              </p>
            </div>
          </div>
          <a
            href="#offers"
            className="px-6 py-3 bg-white border border-amber-200 hover:bg-amber-50 hover:border-amber-300 text-amber-950 font-semibold text-xs rounded-xl transition-all whitespace-nowrap cursor-pointer shadow-sm"
          >
            Explore Combo Packages →
          </a>
        </div>
      </div>
    </section>
  );
}
