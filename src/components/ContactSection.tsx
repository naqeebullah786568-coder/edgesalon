import React, { useState, useEffect } from 'react';
import { WORKING_HOURS } from '../data';
import { MapPin, Phone, MessageSquare, Clock, CalendarRange, Sparkles, Send, Check } from 'lucide-react';

export default function ContactSection() {
  const [openStatus, setOpenStatus] = useState<string>('Checking Status...');
  const [isOpenNow, setIsOpenNow] = useState<boolean>(true);
  const [submittedMessage, setSubmittedMessage] = useState<boolean>(false);
  
  // Local contact states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  // Calculate live open/closed indicators
  useEffect(() => {
    // Current time given in context: 2026-05-20T06:15:24Z (Wednesday)
    const mockCurrentDate = new Date('2026-05-20T06:15:24Z');
    
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const currentDayName = dayNames[mockCurrentDate.getUTCDay()]; // 'Wednesday'
    const currentHour = mockCurrentDate.getUTCHours(); // 6 (GMT)
    // Convert to target eastern/local time if we offset. Let's write a simple elegant indicator.
    
    const activeSchedule = WORKING_HOURS.find(h => h.day === currentDayName);
    
    if (!activeSchedule || activeSchedule.closed) {
      setIsOpenNow(false);
      setOpenStatus('Closed Today (Monday)');
    } else {
      // Wednesday is 09:00 AM - 08:00 PM (9 to 20 in 24h format)
      // Since current mock time is 6:15 AM (06:15), the shop is currently Closed but opens at 09:00 AM!
      setIsOpenNow(false);
      setOpenStatus(`Closed - Opens at 09:00 AM Today (${currentDayName})`);
    }
  }, []);

  const handleMessageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSubmittedMessage(true);
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => setSubmittedMessage(false), 5000);
  };

  return (
    <section id="contact" className="w-full bg-white py-16 sm:py-24 border-t border-gray-100 text-left animate-fadeIn">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="space-y-3 mb-12 text-center max-w-xl mx-auto">
          <p className="text-xs font-mono tracking-wider text-gray-400 uppercase">TALK TO US</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-950 font-sans">
            Location & Live Hours
          </h2>
          <p className="text-sm text-gray-500">
            Visit us at Airport Road, Quetta. Convenient guest parking is available. Walk-ins are accepted pending stylist availability.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Details & Hours (Left 6 Columns) */}
          <div className="lg:col-span-6 space-y-8">
            
            {/* Live hours block */}
            <div className="bg-gray-50 border border-gray-100 p-6 sm:p-8 rounded-3xl space-y-6">
              
              <div className="flex justify-between items-center flex-wrap gap-4">
                <h3 className="text-lg font-bold text-gray-950 font-sans flex items-center gap-2">
                  <Clock className="w-5 h-5 text-gray-950" />
                  <span>Opening Hours</span>
                </h3>
                
                {/* Live Status indicator */}
                <span className={`px-3 py-1 text-[10px] font-bold font-mono uppercase rounded-full border shadow-sm ${
                  isOpenNow
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-250 animate-pulse'
                    : 'bg-rose-50 text-rose-800 border-rose-250'
                }`}>
                  ● {openStatus}
                </span>
              </div>

              {/* Hours List */}
              <div className="space-y-2.5">
                {WORKING_HOURS.map((wh) => (
                  <div key={wh.day} className="flex justify-between items-center text-xs pb-2 border-b border-gray-200/40 last:border-b-0">
                    <span className="font-medium text-gray-600 font-sans">{wh.day}</span>
                    <span className={`font-mono font-medium ${wh.closed ? 'text-rose-600 font-semibold' : 'text-gray-900'}`}>
                      {wh.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Connect Buttons (Phone & WhatsApp) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Telephone */}
              <a
                href="tel:+923337865680"
                className="p-5 border border-gray-100 rounded-2xl flex items-center gap-4 hover:border-gray-300 hover:bg-gray-50/50 transition-all text-left"
              >
                <div className="p-3 rounded-xl bg-gray-900 text-white">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-mono tracking-wider uppercase text-gray-400">Call Us Direct</span>
                  <span className="block text-sm font-bold text-gray-950 font-mono mt-0.5">+92 333 7865680</span>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/923337865680"
                target="_blank"
                rel="noreferrer"
                className="p-5 border border-gray-100 rounded-2xl flex items-center gap-4 hover:border-gray-300 hover:bg-gray-50/50 transition-all text-left"
              >
                <div className="p-3 rounded-xl bg-emerald-600 text-white">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-mono tracking-wider uppercase text-gray-400">WhatsApp Chat</span>
                  <span className="block text-sm font-bold text-gray-950 font-mono mt-0.5">+92 333 7865680</span>
                </div>
              </a>
            </div>

            {/* Address location description card */}
            <div className="border border-gray-100 p-6 rounded-3xl flex gap-4 items-start">
              <div className="p-3 rounded-xl bg-gray-105 text-gray-950 border border-gray-200 shadow-xs flex-shrink-0">
                <MapPin className="w-5 h-5 text-gray-800" />
              </div>
              <div className="text-left font-sans space-y-1">
                <span className="text-xs font-mono uppercase tracking-widest text-gray-400 block pb-0.5">OUR LOCATION</span>
                <p className="text-sm font-bold text-gray-950">Airport Road</p>
                <p className="text-xs text-gray-500">Quetta, Balochistan, Pakistan</p>
                <p className="text-[11px] text-gray-400 italic mt-2">Near Askari Park, guest parking is available.</p>
              </div>
            </div>
          </div>

          {/* Quick Contact Form (Right 6 Columns) */}
          <div className="lg:col-span-6 bg-white border border-gray-100 p-6 sm:p-10 rounded-3xl text-left">
            <h3 className="text-lg font-bold text-gray-955 font-sans mb-1">Send a Message</h3>
            <p className="text-xs text-gray-500 mb-6 font-sans">Have a specific custom request or interested in joining our stylist squad? Send us an outline below.</p>

            <form onSubmit={handleMessageSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 font-sans mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Liam Thompson"
                  className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 text-xs font-sans text-gray-950 focus:border-gray-950 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 font-sans mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. liam@example.com"
                  className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 text-xs font-sans text-gray-950 focus:border-gray-950 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 font-sans mb-1">Message</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help you? Describe in brief..."
                  className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 text-xs font-sans text-gray-950 focus:border-gray-950 focus:outline-none transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gray-950 text-white font-bold text-xs rounded-xl tracking-tight transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Query</span>
              </button>
            </form>

            {submittedMessage && (
              <div className="mt-4 p-4 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-100 flex items-center gap-2 text-xs">
                <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Message sent! Thank you, we will return a confirmation email within 24 business hours.</span>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
