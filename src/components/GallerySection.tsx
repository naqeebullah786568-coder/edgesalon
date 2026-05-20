import { useState, useRef, useEffect } from 'react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';
import { Images, Eye, MoveHorizontal } from 'lucide-react';

export default function GallerySection() {
  const [activeTab, setActiveTab] = useState<'all' | 'hairstyle' | 'before_after' | 'environment'>('all');
  const [activeBeforeAfterIndex, setActiveBeforeAfterIndex] = useState<number>(0);
  
  // Custom slider state
  const [sliderPosition, setSliderPosition] = useState<number>(50); // percentage (0-100)
  const sliderContainerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef<boolean>(false);

  const tabs: { id: 'all' | 'hairstyle' | 'before_after' | 'environment'; label: string }[] = [
    { id: 'all', label: 'All Portfolio' },
    { id: 'hairstyle', label: 'Hairstyles' },
    { id: 'before_after', label: 'Before / After' },
    { id: 'environment', label: 'Salon Environment' },
  ];

  const filteredItems = activeTab === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeTab);

  const beforeAfterItems = GALLERY_ITEMS.filter(item => item.category === 'before_after');

  // Slider dragging logic
  const handleMove = (clientX: number) => {
    if (!sliderContainerRef.current) return;
    const rect = sliderContainerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging.current) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const handleStopDragging = () => {
    isDragging.current = false;
  };

  useEffect(() => {
    const handleUp = () => handleStopDragging();
    window.addEventListener('mouseup', handleUp);
    window.addEventListener('touchend', handleUp);

    return () => {
      window.removeEventListener('mouseup', handleUp);
      window.removeEventListener('touchend', handleUp);
    };
  }, []);

  return (
    <section id="gallery" className="w-full bg-white py-16 sm:py-24 border-t border-gray-100 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="flex flex-col md:flex-row md:items-end justify-between items-start mb-12 gap-6">
          <div className="space-y-3">
            <p className="text-xs font-mono tracking-wider text-gray-400 uppercase">STYLE GALLERY</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-950 font-sans">
              Our Crafted Transformations
            </h2>
            <p className="text-sm sm:text-base text-gray-500 max-w-xl">
              Real hairstyles, sharp trim lines, and comfortable salon environments captured directly in-house without synthetic filters.
            </p>
          </div>
          
          <div className="flex items-center gap-2 text-xs font-mono text-gray-500 bg-gray-50 border border-gray-100 px-4 py-2.5 rounded-xl">
            <Images className="w-4 h-4 text-emerald-600 animate-pulse" />
            <span>Mouse/Touch Slider Available</span>
          </div>
        </div>

        {/* Before / After Highlight Component (High Craftsmanship) */}
        {beforeAfterItems.length > 0 && (
          <div className="mb-16 bg-gray-50 border border-gray-100 rounded-3xl p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Slider Controller (Left 7 Cols) */}
              <div className="lg:col-span-7 flex flex-col items-center">
                <div 
                  ref={sliderContainerRef}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    isDragging.current = true;
                    handleMove(e.clientX);
                  }}
                  onTouchStart={(e) => {
                    isDragging.current = true;
                    handleMove(e.touches[0].clientX);
                  }}
                  onMouseMove={(e) => {
                    if (isDragging.current) handleMove(e.clientX);
                  }}
                  onTouchMove={(e) => {
                    if (isDragging.current) handleMove(e.touches[0].clientX);
                  }}
                  className="relative w-full aspect-square max-w-lg rounded-2xl overflow-hidden cursor-ew-resize border border-gray-200 shadow-lg select-none"
                >
                  {/* Before Image (Background layer) */}
                  <img
                    src={beforeAfterItems[activeBeforeAfterIndex].beforeImageUrl}
                    alt="Before cut"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute top-4 left-4 bg-gray-950/80 text-white text-[10px] font-mono tracking-widest uppercase px-2.5 py-1 rounded-md z-10 shadow">
                    Before
                  </div>

                  {/* After Image (Slider Overlay Layer) */}
                  <div 
                    className="absolute inset-y-0 right-0 overflow-hidden"
                    style={{ left: `${sliderPosition}%` }}
                  >
                    <img
                      src={beforeAfterItems[activeBeforeAfterIndex].afterImageUrl}
                      alt="After cut"
                      referrerPolicy="no-referrer"
                      className="absolute inset-y-0 right-0 w-full h-full object-cover max-w-none select-none pointer-events-none"
                      style={{ width: sliderContainerRef.current ? sliderContainerRef.current.offsetWidth : 480 }}
                    />
                  </div>
                  <div className="absolute top-4 right-4 bg-amber-600/90 text-white text-[10px] font-mono tracking-widest uppercase px-2.5 py-1 rounded-md z-10 shadow">
                    After
                  </div>

                  {/* Drag Handle Divider */}
                  <div 
                    className="absolute inset-y-0 w-1 bg-white cursor-ew-resize z-25 flex items-center justify-center"
                    style={{ left: `${sliderPosition}%` }}
                  >
                    <div className="w-8 h-8 rounded-full bg-white shadow-md border border-gray-200/50 flex items-center justify-center -translate-x-[1px] select-none text-gray-950">
                      <MoveHorizontal className="w-4 h-4" />
                    </div>
                  </div>
                </div>
                
                <p className="text-[11px] text-gray-400 font-mono mt-4">
                  Drag the central handle left & right to see hair structure changes
                </p>
              </div>

              {/* Slider Texts & Pickers (Right 5 Cols) */}
              <div className="lg:col-span-5 space-y-6 text-left">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-amber-600 bg-amber-50 px-2.5 py-1 rounded">Interactive Slider</span>
                  <h3 className="text-2xl font-black text-gray-950 font-sans tracking-tight">
                    {beforeAfterItems[activeBeforeAfterIndex].title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {beforeAfterItems[activeBeforeAfterIndex].description}
                  </p>
                </div>

                {/* Before After Switch Buttons */}
                <div className="space-y-3">
                  <span className="block text-xs font-bold text-gray-950 font-sans">Compare Other Transformations:</span>
                  <div className="space-y-2">
                    {beforeAfterItems.map((item, idx) => {
                      const isActive = activeBeforeAfterIndex === idx;
                      return (
                        <button
                          key={item.id}
                          id={`before-after-selector-btn-${item.id}`}
                          onClick={() => {
                            setActiveBeforeAfterIndex(idx);
                            setSliderPosition(50); // reset position
                          }}
                          className={`w-full text-left p-3.5 rounded-xl border transition-all text-xs flex items-center justify-between cursor-pointer ${
                            isActive
                              ? 'border-gray-950 bg-gray-950 text-white font-bold'
                              : 'border-gray-100 bg-white hover:border-gray-200 text-gray-700'
                          }`}
                        >
                          <span>{item.title}</span>
                          <Eye className={`w-3.5 h-3.5 ${isActive ? 'text-amber-400' : 'text-gray-400'}`} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Regular Gallery Grid with filters */}
        <div className="space-y-8">
          {/* Tab control */}
          <div className="flex flex-wrap gap-2 pb-3 border-b border-gray-100">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`gallery-tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-gray-100 text-gray-950 font-bold'
                      : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Grid list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredItems.map((item) => {
              return (
                <div
                  key={item.id}
                  id={`gallery-card-${item.id}`}
                  className="group bg-white rounded-2xl border border-gray-100/80 overflow-hidden hover:border-gray-200 shadow-xs hover:shadow-md transition-shadow"
                >
                  <div className="relative aspect-square overflow-hidden bg-gray-50">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <p className="text-white text-xs leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                  
                  <div className="p-4 text-left">
                    <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest block mb-1">
                      {item.category === 'hairstyle' ? 'Lifestyle haircut' : item.category === 'before_after' ? 'Before & After' : 'Environments'}
                    </span>
                    <h4 className="text-sm font-bold text-gray-950 font-sans tracking-tight line-clamp-1">
                      {item.title}
                    </h4>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
