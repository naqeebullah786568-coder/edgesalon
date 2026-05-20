import { ABOUT_STORY, STAFF } from '../data';
import { Star, Award, Sparkles, HeartHandshake, ShieldCheck } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="w-full bg-white py-16 sm:py-24 border-t border-gray-100 text-left animate-fadeIn">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Column 1: Story Texts (Left 7 Columns) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-mono tracking-wider text-gray-400 uppercase">OUR ORIGIN</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-950 font-sans">
                {ABOUT_STORY.title}
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl font-sans">
              {ABOUT_STORY.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Metrics Counts Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-gray-100">
              {ABOUT_STORY.stats.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <span className="block text-3xl font-bold tracking-tight text-gray-950 font-mono leading-none">
                    {stat.value}
                  </span>
                  <span className="block text-xs text-gray-500 font-sans tracking-tight">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Core Philosophy Qualities Cards (Right 5 Columns) */}
          <div className="lg:col-span-5 bg-gray-50/50 border border-gray-100 p-6 sm:p-8 rounded-3xl space-y-6">
            <h3 className="text-base font-extrabold text-gray-950 font-sans mb-2">Our Core Guarantees</h3>
            
            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <div className="p-2.5 rounded-xl bg-white border border-gray-100 text-amber-600 shadow-xs">
                  <Award className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="block text-sm font-bold text-gray-950">Ultra-Premium Tools Only</span>
                  <span className="block text-xs text-gray-500 leading-relaxed">
                    We use premium straight razors, sterilised gold clippers, and customized scissor setups to guarantee surgical lining cuts.
                  </span>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-2.5 rounded-xl bg-white border border-gray-100 text-emerald-600 shadow-xs">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="block text-sm font-bold text-gray-950">Hypoallergenic & Organic</span>
                  <span className="block text-xs text-gray-500 leading-relaxed">
                    Every soap, beard wax, face exfoliator, and styling mud we apply is organic, color-safe, and sulfate-free.
                  </span>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-2.5 rounded-xl bg-white border border-gray-100 text-rose-600 shadow-xs">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="block text-sm font-bold text-gray-950">100% Client Satisfaction</span>
                  <span className="block text-xs text-gray-500 leading-relaxed">
                    If you notice even a single strand uneven or are unsatisfied with your pomade balance, book a correction within 48h completely free.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Master Stylists Team Section (About Requirement) */}
        <div className="mt-20 pt-16 border-t border-gray-100/60">
          <div className="text-center space-y-3 mb-12 max-w-xl mx-auto">
            <p className="text-xs font-mono tracking-wider text-gray-400 uppercase">THE CRAFTSMEN</p>
            <h3 className="text-2xl sm:text-3xl font-black text-gray-950 font-sans tracking-tight">Meet Our Master Stylists</h3>
            <p className="text-sm text-gray-500">
              Each of our specialists has completed thousands of professional trims. Find your matching specialist and lock in a bespoke service today.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {STAFF.map((barber) => {
              return (
                <div
                  key={barber.id}
                  id={`staff-card-${barber.id}`}
                  className="bg-white rounded-2xl border border-gray-100/80 p-5 hover:border-gray-200 hover:shadow-md transition-all flex flex-col items-center text-center space-y-4"
                >
                  <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-950/10 shadow-xs bg-gray-50 relative">
                    <img
                      src={barber.imageUrl}
                      alt={barber.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-center gap-1.5">
                      <h4 className="text-base font-bold text-gray-950 font-sans tracking-tight leading-none">{barber.name}</h4>
                      <div className="flex items-center gap-0.5 text-xs text-amber-500 font-semibold font-mono bg-amber-50 px-1 py-0.5 rounded">
                        <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                        <span>{barber.rating}</span>
                      </div>
                    </div>
                    <span className="block text-xs font-mono text-gray-500 uppercase tracking-widest leading-none">{barber.role}</span>
                  </div>

                  <p className="text-xs text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-xl max-w-xs font-sans">
                    <strong>Specialization:</strong> {barber.specialty}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
