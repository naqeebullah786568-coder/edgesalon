import { useState } from 'react';
import { DEALS } from '../data';
import { DealOffer } from '../types';
import { Copy, Gift, Sparkles, Scissors, CalendarCheck2, Check } from 'lucide-react';

interface OffersSectionProps {
  onApplyDealAndBook: (deal: DealOffer) => void;
}

export default function OffersSection({ onApplyDealAndBook }: OffersSectionProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code).then(() => {
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2000);
    });
  };

  return (
    <section id="offers" className="w-full bg-white py-16 sm:py-24 border-t border-gray-100 text-left animate-fadeIn">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="space-y-3 mb-12 text-center max-w-xl mx-auto">
          <p className="text-xs font-mono tracking-wider text-gray-400 uppercase">OFFERS & PACKAGES</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-950 font-sans">
            Exclusive Packages & Coupons
          </h2>
          <p className="text-sm text-gray-500">
            Maximise value by taking advantage of our curated combo treatments and seasonal, hot-shave coupons. Click any voucher code to copy or apply it instantly to your next style ticket!
          </p>
        </div>

        {/* Dual layout: Packages vs Loose Coupons */}
        <div className="space-y-16">
          
          {/* Section 1: Dynamic Combo Packages */}
          <div className="space-y-8">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-amber-50 text-amber-900 border border-amber-200/50">
                <Gift className="w-4 h-4" />
              </span>
              <h3 className="text-xl font-bold text-gray-950 font-sans">Deluxe Grooming Bundles</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {DEALS.filter(d => d.isPackage).map((deal) => {
                return (
                  <div
                    key={deal.code}
                    id={`package-card-${deal.code}`}
                    className="bg-gray-50/50 border border-gray-100/80 rounded-3xl p-6 sm:p-8 flex flex-col justify-between hover:border-amber-200 transition-all shadow-xs relative"
                  >
                    <span className="absolute top-6 right-6 inline-flex items-center gap-1 px-3 py-1 bg-amber-600 text-white text-[9px] font-mono font-bold rounded-lg uppercase tracking-widest leading-none">
                      <Sparkles className="w-2.5 h-2.5" />
                      <span>Best Value Pack</span>
                    </span>

                    <div className="space-y-4">
                      {/* Deal title & Price */}
                      <div className="space-y-1">
                        <h4 className="text-lg font-black text-gray-950 font-sans leading-none">{deal.title}</h4>
                        <p className="text-xs text-amber-800 font-semibold font-mono">CODE: {deal.code}</p>
                      </div>

                      <p className="text-xs text-gray-600 leading-relaxed">
                        {deal.description}
                      </p>

                      {/* Included services layout */}
                      <div className="space-y-1.5 pt-3 border-t border-gray-200/60 text-left">
                        <span className="block text-[10px] uppercase font-mono tracking-wider text-gray-400">Included Services</span>
                        <div className="space-y-1">
                          {deal.includedServices?.map((item, idx) => (
                            <div key={idx} className="flex gap-2 items-center text-xs text-gray-700">
                              <Scissors className="w-3 h-3 text-amber-600 flex-shrink-0" />
                              <span className="font-medium">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Price & CTA row */}
                    <div className="pt-6 mt-6 border-t border-gray-200/60 flex items-center justify-between gap-4 flex-wrap">
                      <div>
                        <span className="block text-[10px] uppercase font-mono tracking-wider text-gray-400">Package Special Price</span>
                        <span className="text-2xl font-mono font-bold text-gray-950">${deal.packagePrice}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleCopyCode(deal.code)}
                          className="p-3 bg-white hover:bg-gray-100 border border-gray-250 rounded-xl text-gray-600 hover:text-gray-900 transition-colors cursor-pointer"
                          title="Copy Promo Code"
                        >
                          {copiedCode === deal.code ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                        </button>
                        
                        <button
                          id={`apply-deal-btn-${deal.code}`}
                          onClick={() => onApplyDealAndBook(deal)}
                          className="flex items-center gap-2 px-5 py-3 bg-gray-950 text-white font-medium text-xs rounded-xl hover:bg-gray-800 transition-colors cursor-pointer"
                        >
                          <CalendarCheck2 className="w-3.5 h-3.5" />
                          <span>Apply & Book Package</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 2: Promotional Code Vouchers */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-gray-50 text-gray-800 border border-gray-200/50">
                <Sparkles className="w-4 h-4" />
              </span>
              <h3 className="text-xl font-bold text-gray-950 font-sans">Active Voucher Coupons</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {DEALS.filter(d => !d.isPackage).map((deal) => {
                const isCopied = copiedCode === deal.code;
                return (
                  <div
                    key={deal.code}
                    id={`coupon-card-${deal.code}`}
                    className="bg-white border border-gray-100 p-6 rounded-2xl hover:border-gray-200 transition-all flex justify-between items-center gap-6"
                  >
                    <div className="space-y-2 flex-1">
                      <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-mono font-bold uppercase tracking-wider">
                        <span>Save {deal.discountPercent}%</span>
                      </div>
                      <h4 className="text-base font-bold text-gray-950 font-sans tracking-tight">{deal.title}</h4>
                      <p className="text-xs text-gray-500 leading-relaxed max-w-sm">{deal.description}</p>
                      <span className="block text-[9px] font-mono text-gray-400 uppercase tracking-widest">Expires {deal.expiryDate}</span>
                    </div>

                    {/* Code copy action box */}
                    <div className="flex flex-col items-center gap-2">
                      <button
                        onClick={() => handleCopyCode(deal.code)}
                        className={`px-4 py-3 border-2 rounded-xl text-center cursor-pointer transition-all w-28 ${
                          isCopied
                            ? 'border-emerald-600 bg-emerald-50 text-emerald-700 font-bold'
                            : 'border-dashed border-gray-200 hover:border-gray-400 bg-gray-50/20 hover:bg-gray-50'
                        }`}
                      >
                        <span className="block text-[10px] font-mono uppercase text-gray-400 font-normal mb-0.5">VOUCHER CODE</span>
                        <span className="block font-sans text-xs font-bold tracking-wider">{deal.code}</span>
                      </button>
                      {isCopied && <span className="text-[10px] text-emerald-600 font-semibold font-mono animate-pulse">Copied!</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
