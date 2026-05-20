import { Calendar, ShieldCheck, Sparkles, Award, ArrowRight } from 'lucide-react';

interface HomeProps {
  onBookNow: () => void;
  onExploreServices: () => void;
  onViewOffers: () => void;
}

export default function Home({ onBookNow, onExploreServices, onViewOffers }: HomeProps) {
  return (
    <section id="home" className="w-full bg-white relative overflow-hidden pt-6 pb-16 sm:pb-24">
      {/* Hero Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/60 text-amber-800 text-xs font-mono font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>THE ULTIMATE GROOMING EXPERIENCÈ</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-950 font-sans leading-none">
              Where True Craft<br />
              <span className="text-gray-500 font-light italic">Meets Sharp Style.</span>
            </h1>
            
            <p className="text-base sm:text-lg text-gray-600 font-sans leading-relaxed max-w-xl">
              Step into Vance & Co.—a high-end salon and barbershop tailored for those who value detail. 
              We blend vintage hot-shave craftsmanship with state-of-the-art contemporary texturing.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                id="hero-book-now-btn"
                onClick={onBookNow}
                className="flex items-center justify-center gap-2 px-7 py-4 bg-gray-950 hover:bg-gray-800 text-white font-medium text-base rounded-2xl tracking-tight shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Appointment</span>
              </button>
              
              <button
                id="hero-explore-services-btn"
                onClick={onExploreServices}
                className="flex items-center justify-center gap-2 px-7 py-4 bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-950 font-medium text-base rounded-2xl tracking-tight transition-all active:scale-[0.98] cursor-pointer"
              >
                <span>View All Services</span>
                <ArrowRight className="w-4 h-4 text-gray-400" />
              </button>
            </div>

            {/* Quick value props */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-100">
              <div className="flex gap-2.5 items-center">
                <div className="p-1.5 rounded-lg bg-gray-50 text-gray-900 border border-gray-100">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-gray-950">100% Organic</span>
                  <span className="block text-[10px] text-gray-500 font-mono">Luxury products</span>
                </div>
              </div>
              
              <div className="flex gap-2.5 items-center">
                <div className="p-1.5 rounded-lg bg-gray-50 text-gray-900 border border-gray-100">
                  <Award className="w-4 h-4 text-amber-600" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-gray-950">Master Artists</span>
                  <span className="block text-[10px] text-gray-500 font-mono">Certified experts</span>
                </div>
              </div>

              <div className="flex gap-2.5 items-center">
                <div className="p-1.5 rounded-lg bg-gray-50 text-gray-900 border border-gray-100">
                  <Calendar className="w-4 h-4 text-rose-600" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-gray-950">Fast Scheduler</span>
                  <span className="block text-[10px] text-gray-500 font-mono">Immediate booking</span>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Right Media */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative w-full aspect-[4/3] max-w-lg md:max-w-xl rounded-3xl overflow-hidden shadow-2xl border-4 border-white transform lg:rotate-2 hover:rotate-0 transition-transform duration-500">
              <img
                src="/src/assets/images/salon_hero_interior_1779257768135.png"
                alt="Luxury Vance & Co. Salon Interior View"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/60 via-transparent to-transparent flex items-end p-6">
                <div className="text-left text-white">
                  <p className="text-xs font-mono tracking-widest text-amber-400 uppercase">Salon Environment</p>
                  <h3 className="text-xl font-bold font-sans">Vance & Co. Luxury Lounge</h3>
                  <p className="text-xs text-gray-200 mt-1">A hygienic, spacious zone formatted with premium leather stations and artisanal coffee.</p>
                </div>
              </div>
            </div>
            
            {/* Quick floating review asset */}
            <div className="absolute -bottom-5 -left-2 bg-white p-4 rounded-2xl shadow-xl border border-gray-100/80 flex items-center gap-3 animate-bounce-slow">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=80&h=80"
                  alt="Customer avatar"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-left">
                <p className="text-xs font-semibold text-gray-900">"The sharpest skin-fade I've ever had."</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-[10px] font-mono text-gray-500">James L. (Google Review)</span>
                  <span className="text-amber-500 text-xs">★★★★★</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Highlighted Services Section (Home Page Requirement) */}
        <div className="mt-24 pt-12 border-t border-gray-100">
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
            <p className="text-xs font-mono tracking-wider text-gray-500 uppercase">SERVICE EXCELLENCE</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-950 font-sans">
              Our Highlighted Specialties
            </h2>
            <p className="text-sm text-gray-600">
              Explore our core areas of premium expertise. Every service guarantees a comprehensive luxury wash, bespoke counseling, and clean neck blade sweep.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service Highlight 1: Haircutting */}
            <div className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-md transition-all group hover:-translate-y-1 relative text-left">
              <span className="absolute top-6 right-6 text-3xl font-mono text-gray-100 group-hover:text-gray-200 transition-colors font-bold select-none">01</span>
              <div className="w-12 h-12 rounded-xl bg-gray-900 text-white flex items-center justify-center font-bold mb-6">
                ✂️
              </div>
              <h3 className="text-xl font-bold text-gray-950 mb-2 font-sans">Signature Haircuts</h3>
              <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                From precision pompadours to artistic skin fades and longer texturized modern scissor styles. Customized according to bone structures and crown flows.
              </p>
              <button
                onClick={onExploreServices}
                className="text-sm font-semibold text-gray-950 hover:text-gray-700 flex items-center gap-1 cursor-pointer"
              >
                <span>View haircuts & pricing</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Service Highlight 2: Beard sculpt */}
            <div className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-md transition-all group hover:-translate-y-1 relative text-left">
              <span className="absolute top-6 right-6 text-3xl font-mono text-gray-100 group-hover:text-gray-200 transition-colors font-bold select-none">02</span>
              <div className="w-12 h-12 rounded-xl bg-gray-900 text-white flex items-center justify-center font-bold mb-6">
                🪱
              </div>
              <h3 className="text-xl font-bold text-gray-950 mb-2 font-sans">Beard Detailing</h3>
              <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                Artisanal straight razor lining, length fading, hot lather massage, organic oil applications, and beard volume styling to form the ultimate custom box or tapered beard profile.
              </p>
              <button
                onClick={onExploreServices}
                className="text-sm font-semibold text-gray-950 hover:text-gray-700 flex items-center gap-1 cursor-pointer"
              >
                <span>View beard menu</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Service Highlight 3: Combo Deals */}
            <div className="bg-white p-8 rounded-2xl border border-amber-200/50 bg-amber-50/20 shadow-sm hover:shadow-md transition-all group hover:-translate-y-1 relative text-left">
              <span className="absolute top-6 right-6 text-2xl font-bold text-amber-600 font-mono px-2 py-0.5 rounded-md bg-amber-100/50">SAVE</span>
              <div className="w-12 h-12 rounded-xl bg-amber-600 text-white flex items-center justify-center font-bold mb-6">
                🎁
              </div>
              <h3 className="text-xl font-bold text-gray-950 mb-2 font-sans">Offers & Combo Packs</h3>
              <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                Enjoy luxury bundle packages—combining top haircuts, beard sculpting, and facial pore-deep treatment at major discount savings. Highly recommended for complete premium rebuilds.
              </p>
              <button
                onClick={onViewOffers}
                className="text-sm font-semibold text-amber-800 hover:text-amber-900 flex items-center gap-1 cursor-pointer"
              >
                <span>Explore packages & deals</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-amber-600" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
