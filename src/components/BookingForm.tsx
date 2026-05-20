import React, { useState, useEffect } from 'react';
import { SERVICES, STAFF, DEALS } from '../data';
import { Service, Staff, Appointment } from '../types';
import { Calendar as CalendarIcon, Clock, User, Phone, Mail, FileText, CheckCircle, Tag, Trash2, ShieldAlert } from 'lucide-react';

interface BookingFormProps {
  preSelectedService: Service | null;
  onClearPreSelected: () => void;
}

export default function BookingForm({ preSelectedService, onClearPreSelected }: BookingFormProps) {
  // Wizard states
  const [step, setStep] = useState<number>(1);
  const [selectedService, setSelectedService] = useState<string>('');
  const [selectedStaff, setSelectedStaff] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>(''); // YYYY-MM-DD
  const [selectedTime, setSelectedTime] = useState<string>('');
  
  // Client info
  const [clientName, setClientName] = useState<string>('');
  const [clientPhone, setClientPhone] = useState<string>('');
  const [clientEmail, setClientEmail] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  
  // Pricing states
  const [promoCode, setPromoCode] = useState<string>('');
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; percent: number } | null>(null);
  const [promoError, setPromoError] = useState<string>('');

  // Active user bookings stored in local storage
  const [myBookings, setMyBookings] = useState<Appointment[]>([]);
  const [lastBookedAppointment, setLastBookedAppointment] = useState<Appointment | null>(null);

  // Synchronize pre Selected service from state
  useEffect(() => {
    if (preSelectedService) {
      setSelectedService(preSelectedService.id);
      setStep(1); // Ensure they start on the form
    }
  }, [preSelectedService]);

  // Load bookings on mount
  useEffect(() => {
    const saved = localStorage.getItem('vance_salon_bookings');
    if (saved) {
      try {
        setMyBookings(JSON.parse(saved));
      } catch (err) {
        console.error("Error reading saved bookings", err);
      }
    }
  }, []);

  // Helper date generation (Next 10 days starting from today: 2026-05-20)
  const generateDates = () => {
    const dates = [];
    const baseDate = new Date('2026-05-20T06:15:24Z'); // Synchronized with user local metadata
    
    for (let i = 0; i < 10; i++) {
      const d = new Date(baseDate);
      d.setDate(baseDate.getDate() + i);
      
      const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
      const dayNum = d.getDate();
      const monthName = d.toLocaleDateString('en-US', { month: 'short' });
      const fullDateStr = d.toISOString().split('T')[0];
      const isMonday = d.getDay() === 1; // Shop closed on Monday based on data.ts
      
      dates.push({
        dayName,
        dayNum,
        monthName,
        fullDateStr,
        isClosed: isMonday
      });
    }
    return dates;
  };

  const datesList = generateDates();

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM',
    '05:00 PM', '06:00 PM', '07:00 PM'
  ];

  const handleApplyPromo = () => {
    setPromoError('');
    const cleanedCode = promoCode.trim().toUpperCase();
    if (!cleanedCode) return;

    const findPromo = DEALS.find(d => d.code === cleanedCode);
    if (findPromo) {
      setAppliedPromo({
        code: findPromo.code,
        percent: findPromo.discountPercent
      });
      setPromoError('');
    } else {
      setAppliedPromo(null);
      setPromoError('Invalid promo code. Please verify and try again.');
    }
  };

  const activeServiceObj = SERVICES.find(s => s.id === selectedService);
  const activeStaffObj = STAFF.find(s => s.id === selectedStaff);

  const calculatePriceBreakdown = () => {
    if (!activeServiceObj) return { base: 0, discount: 0, total: 0 };
    
    let base = activeServiceObj.price;
    let discount = 0;

    // Check if the service is covered under any package deals
    if (appliedPromo) {
      // Find relative coupon
      const packageDeal = DEALS.find(d => d.code === appliedPromo.code);
      if (packageDeal && packageDeal.isPackage && packageDeal.packagePrice) {
        // Double check whether the coupon specifically applies a bundle flat rate or generic %
        discount = base - packageDeal.packagePrice;
      } else {
        discount = Math.round(base * (appliedPromo.percent / 100));
      }
    }

    const total = base - discount;
    return { base, discount, total };
  };

  const pricing = calculatePriceBreakdown();

  const handleCreateAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeServiceObj || !activeStaffObj || !selectedDate || !selectedTime || !clientName || !clientPhone || !clientEmail) {
      alert('Please fill out all remaining fields before finalizing.');
      return;
    }

    const newAppointment: Appointment = {
      id: `apt-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      serviceId: activeServiceObj.id,
      serviceName: activeServiceObj.name,
      price: activeServiceObj.price,
      staffId: activeStaffObj.id,
      staffName: activeStaffObj.name,
      date: selectedDate,
      time: selectedTime,
      clientName,
      clientPhone,
      clientEmail,
      discountCode: appliedPromo?.code || undefined,
      finalPrice: pricing.total,
      status: 'confirmed',
      notes,
      createdAt: new Date().toISOString()
    };

    // Update List
    const updatedList = [newAppointment, ...myBookings];
    setMyBookings(updatedList);
    localStorage.setItem('vance_salon_bookings', JSON.stringify(updatedList));
    setLastBookedAppointment(newAppointment);

    // Switch to success status
    setStep(4);
    // Refresh preSelected to default
    onClearPreSelected();
  };

  const handleCancelAppointment = (id: string) => {
    const updated = myBookings.map(apt => {
      if (apt.id === id) {
        return { ...apt, status: 'cancelled' as const };
      }
      return apt;
    });
    setMyBookings(updated);
    localStorage.setItem('vance_salon_bookings', JSON.stringify(updated));
  };

  const handleClearForm = () => {
    setSelectedService('');
    setSelectedStaff('');
    setSelectedDate('');
    setSelectedTime('');
    setClientName('');
    setClientPhone('');
    setClientEmail('');
    setNotes('');
    setPromoCode('');
    setAppliedPromo(null);
    setLastBookedAppointment(null);
    setStep(1);
  };

  return (
    <section id="book" className="w-full bg-white py-16 sm:py-24 border-t border-gray-100 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="space-y-4 mb-12 text-center max-w-xl mx-auto">
          <p className="text-xs font-mono tracking-wider text-gray-400 uppercase">EASY SCHEDULER</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-950 font-sans">
            Book Your Custom Session
          </h2>
          <p className="text-sm text-gray-500">
            Secure your style reservation in real-time. No initial payments needed. You will pay directly at the register after your comprehensive makeover session.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Booking Wizard (Left 7 Columns) */}
          <div className="lg:col-span-8 bg-white border border-gray-100 rounded-3xl p-6 sm:p-10 shadow-sm">
            
            {/* Step Indicators */}
            {step < 4 && (
              <div className="flex justify-between items-center mb-10 pb-6 border-b border-gray-100">
                <div className="flex gap-2 items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= 1 ? 'bg-gray-950 text-white' : 'bg-gray-100 text-gray-400'}`}>1</div>
                  <span className={`text-xs font-medium hidden sm:inline ${step === 1 ? 'text-gray-950 font-bold' : 'text-gray-400'}`}>Service & Barber</span>
                </div>
                <div className="h-px bg-gray-200 w-12"></div>
                <div className="flex gap-2 items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= 2 ? 'bg-gray-950 text-white' : 'bg-gray-100 text-gray-400'}`}>2</div>
                  <span className={`text-xs font-medium hidden sm:inline ${step === 2 ? 'text-gray-950 font-bold' : 'text-gray-400'}`}>Date & Time</span>
                </div>
                <div className="h-px bg-gray-200 w-12"></div>
                <div className="flex gap-2 items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= 3 ? 'bg-gray-950 text-white' : 'bg-gray-100 text-gray-400'}`}>3</div>
                  <span className={`text-xs font-medium hidden sm:inline ${step === 3 ? 'text-gray-950 font-bold' : 'text-gray-400'}`}>Contact & Save</span>
                </div>
              </div>
            )}

            {/* STEP 1: Select Service & Stylist */}
            {step === 1 && (
              <div className="space-y-8 animate-fadeIn">
                <div className="space-y-3">
                  <label className="block text-sm font-bold text-gray-950 font-sans">1. Select Desired Service</label>
                  <p className="text-xs text-gray-500 mb-2">Select from our precision grooming catalogue. Pricing is fixed and inclusive of wash.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {SERVICES.map((serv) => (
                      <button
                        key={serv.id}
                        id={`wizard-select-service-${serv.id}`}
                        onClick={() => setSelectedService(serv.id)}
                        className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
                          selectedService === serv.id
                            ? 'border-gray-950 ring-2 ring-gray-950 bg-gray-50/20'
                            : 'border-gray-100 hover:border-gray-200'
                        }`}
                      >
                        <div className="flex justify-between items-start mb-1">
                          <span className="text-sm font-bold text-gray-950 font-sans tracking-tight">{serv.name}</span>
                          <span className="text-xs font-mono font-bold text-gray-900">${serv.price}</span>
                        </div>
                        <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">{serv.description}</p>
                        <span className="inline-block text-[10px] font-mono text-gray-400 mt-2">⏱ {serv.durationMin} minutes</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-gray-100">
                  <label className="block text-sm font-bold text-gray-950 font-sans">2. Select Your Barber / Stylist</label>
                  <p className="text-xs text-gray-500 mb-2">Our specialists are certified and masterfully trained. Select "Any Stylist Available" for the absolute fastest session slot.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <button
                      id="wizard-select-staff-any"
                      onClick={() => setSelectedStaff('any')}
                      className={`p-4 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between h-36 ${
                        selectedStaff === 'any'
                          ? 'border-gray-950 ring-2 ring-gray-950 bg-gray-50/20'
                          : 'border-gray-100 hover:border-gray-200'
                      }`}
                    >
                      <div className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center text-lg font-bold">
                        👥
                      </div>
                      <div>
                        <span className="block text-sm font-bold text-gray-950 font-sans">Any Available Stylist</span>
                        <span className="block text-[10px] text-gray-500 font-mono mt-0.5">Quickest appointment dispatch</span>
                      </div>
                    </button>

                    {STAFF.map((st) => (
                      <button
                        key={st.id}
                        id={`wizard-select-staff-${st.id}`}
                        onClick={() => setSelectedStaff(st.id)}
                        className={`p-4 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between h-36 ${
                          selectedStaff === st.id
                            ? 'border-gray-950 ring-2 ring-gray-950 bg-gray-50/20'
                            : 'border-gray-100 hover:border-gray-200'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100 border border-gray-100">
                            <img
                              src={st.imageUrl}
                              alt={st.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <span className="text-[10px] text-amber-600 font-bold bg-amber-50 px-1.5 py-0.5 rounded-md">★ {st.rating}</span>
                        </div>
                        <div>
                          <span className="block text-sm font-bold text-gray-950 font-sans line-clamp-1">{st.name}</span>
                          <span className="block text-[10px] text-gray-500 font-mono line-clamp-1">{st.role}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end pt-6">
                  <button
                    id="wizard-step1-next-btn"
                    disabled={!selectedService || !selectedStaff}
                    onClick={() => setStep(2)}
                    className="px-6 py-3.5 bg-gray-950 text-white font-medium text-sm rounded-xl tracking-tight transition-all active:scale-[0.98] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                  >
                    Continue to Date & Time →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Select Date & Time Slot */}
            {step === 2 && (
              <div className="space-y-8 animate-fadeIn">
                <div className="space-y-4">
                  <label className="block text-sm font-bold text-gray-950 font-sans mb-1">Select Appointment Date</label>
                  
                  {/* Compact Bespoke Calendar Matrix */}
                  <div className="grid grid-cols-5 gap-3">
                    {datesList.map((dt) => {
                      const isSelected = selectedDate === dt.fullDateStr;
                      return (
                        <button
                          key={dt.fullDateStr}
                          id={`wizard-select-date-${dt.fullDateStr}`}
                          disabled={dt.isClosed}
                          onClick={() => {
                            setSelectedDate(dt.fullDateStr);
                            setSelectedTime(''); // Reset selected slot to enforce strict choices
                          }}
                          className={`p-3 rounded-2xl flex flex-col items-center justify-center border transition-all cursor-pointer relative ${
                            dt.isClosed
                              ? 'bg-gray-50 border-gray-100 opacity-30 cursor-not-allowed'
                              : isSelected
                              ? 'border-gray-950 ring-2 ring-gray-950 bg-gray-50/20'
                              : 'border-gray-100 hover:border-gray-200'
                          }`}
                        >
                          <span className="text-[10px] font-mono uppercase tracking-tight text-gray-400">{dt.dayName}</span>
                          <span className="text-lg font-bold text-gray-950 mt-1 font-sans">{dt.dayNum}</span>
                          <span className="text-[9px] font-mono uppercase tracking-tight text-gray-500 mt-1">{dt.monthName}</span>
                          {dt.isClosed && (
                            <span className="absolute text-[8px] font-mono text-rose-700 bg-rose-50 px-1 rounded bottom-1">Closed</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {selectedDate && (
                  <div className="space-y-4 pt-6 border-t border-gray-100">
                    <label className="block text-sm font-bold text-gray-950 font-sans mb-1">Select Available Time Slot</label>
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                      {timeSlots.map((slot) => {
                        const isSelectedSlot = selectedTime === slot;
                        return (
                          <button
                            key={slot}
                            id={`wizard-select-time-${slot.replace(' ', '-')}`}
                            onClick={() => setSelectedTime(slot)}
                            className={`py-3 rounded-xl text-center text-xs font-mono font-medium border transition-all cursor-pointer ${
                              isSelectedSlot
                                ? 'bg-gray-950 text-white border-gray-950 font-bold shadow-sm'
                                : 'bg-white text-gray-800 border-gray-100 hover:border-gray-200'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="flex justify-between pt-6 border-t border-gray-100">
                  <button
                    id="wizard-step2-back-btn"
                    onClick={() => setStep(1)}
                    className="px-5 py-3 border border-gray-200 text-gray-700 font-medium text-sm rounded-xl hover:bg-gray-50 cursor-pointer"
                  >
                    ← Back
                  </button>
                  <button
                    id="wizard-step2-next-btn"
                    disabled={!selectedDate || !selectedTime}
                    onClick={() => setStep(3)}
                    className="px-6 py-3.5 bg-gray-950 text-white font-medium text-sm rounded-xl tracking-tight transition-all active:scale-[0.98] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                  >
                    Continue to Details →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Contact details & Discount application */}
            {step === 3 && (
              <form onSubmit={handleCreateAppointment} className="space-y-6 animate-fadeIn">
                <div className="space-y-4">
                  <label className="block text-sm font-bold text-gray-950 font-sans">Enter Contact Information</label>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div className="space-y-1 text-left">
                      <span className="text-xs font-semibold text-gray-700">Full Name *</span>
                      <div className="relative">
                        <User className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                        <input
                          type="text"
                          required
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="e.g. John Doe"
                          className="w-full bg-white border border-gray-200 rounded-xl py-3.5 pl-10 pr-4 text-xs font-sans text-gray-900 focus:border-gray-900 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    {/* Phone Number */}
                    <div className="space-y-1 text-left">
                      <span className="text-xs font-semibold text-gray-700">Phone Number *</span>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                        <input
                          type="tel"
                          required
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          placeholder="e.g. 0333 7865680"
                          className="w-full bg-white border border-gray-200 rounded-xl py-3.5 pl-10 pr-4 text-xs font-sans text-gray-900 focus:border-gray-900 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-1 text-left">
                    <span className="text-xs font-semibold text-gray-700">Email Address *</span>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                      <input
                        type="email"
                        required
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        placeholder="e.g. johndoe@example.com"
                        className="w-full bg-white border border-gray-200 rounded-xl py-3.5 pl-10 pr-4 text-xs font-sans text-gray-900 focus:border-gray-900 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="space-y-1 text-left">
                    <span className="text-xs font-semibold text-gray-700">Special Notes or Requests (Optional)</span>
                    <div className="relative">
                      <FileText className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                      <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="e.g. 'Highly prefer scissor texturing' or styling requests..."
                        rows={3}
                        className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-10 pr-4 text-xs font-sans text-gray-900 focus:border-gray-900 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Promo application block */}
                <div className="pt-6 border-t border-gray-100 text-left">
                  <span className="block text-xs font-bold text-gray-950 font-sans mb-2">Have a Promotional Code?</span>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-3.5" />
                      <input
                        type="text"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        placeholder="e.g. WELCOME15"
                        className="w-full bg-white border border-gray-200 rounded-xl py-2.5 pl-9 pr-4 text-xs font-sans tracking-wide font-medium uppercase focus:border-gray-950 focus:outline-none uppercase"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      className="px-4 py-2 bg-gray-100 text-gray-900 hover:bg-gray-200 font-semibold text-xs rounded-xl cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                  {appliedPromo && (
                    <p className="text-xs text-emerald-700 font-medium mt-1.5 flex items-center gap-1">
                      ✓ Promo Applied: {appliedPromo.code} ({appliedPromo.percent}% discount)
                    </p>
                  )}
                  {promoError && (
                    <p className="text-xs text-rose-600 font-medium mt-1.5">{promoError}</p>
                  )}
                </div>

                <div className="flex justify-between pt-6 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-5 py-3 border border-gray-200 text-gray-700 font-medium text-sm rounded-xl hover:bg-gray-50 cursor-pointer"
                  >
                    ← Back
                  </button>
                  <button
                    type="submit"
                    id="finalize-booking-btn"
                    className="px-6 py-3.5 bg-gray-950 text-white font-bold text-sm rounded-xl tracking-tight transition-all active:scale-[0.98] cursor-pointer shadow-lg hover:shadow-xl"
                  >
                    Schedule Style Session
                  </button>
                </div>
              </form>
            )}

            {/* STEP 4: Success Receipts */}
            {step === 4 && lastBookedAppointment && (
              <div className="space-y-6 text-center py-6 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center text-3xl mx-auto shadow-sm">
                  <CheckCircle className="w-10 h-10" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-2xl font-extrabold tracking-tight text-gray-950 font-sans">Style Booking Confirmed!</h3>
                  <p className="text-sm text-gray-600 max-w-md mx-auto">
                    Thank you, <span className="font-bold text-gray-900">{lastBookedAppointment.clientName}</span>, your slot is locked in. We've recorded the appointment details below.
                  </p>
                </div>

                {/* Print receipt card */}
                <div className="bg-gray-50 border border-gray-100/80 rounded-2xl p-6 text-left max-w-md mx-auto space-y-4">
                  <div className="flex justify-between border-b border-gray-200 pb-3">
                    <span className="text-xs text-gray-500 font-mono">APPOINTMENT ID</span>
                    <span className="text-xs font-semibold text-gray-900 font-mono">{lastBookedAppointment.id}</span>
                  </div>

                  <div className="space-y-1.5">
                    <span className="block text-[10px] uppercase font-mono tracking-wider text-gray-400">Styling Package</span>
                    <span className="block text-sm font-bold text-gray-950 font-sans">{lastBookedAppointment.serviceName}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pb-3 border-b border-gray-200">
                    <div className="space-y-1">
                      <span className="block text-[10px] uppercase font-mono tracking-wider text-gray-400">Date & Clock</span>
                      <span className="block text-xs font-semibold text-gray-900 font-sans">{lastBookedAppointment.date} @ {lastBookedAppointment.time}</span>
                    </div>

                    <div className="space-y-1">
                      <span className="block text-[10px] uppercase font-mono tracking-wider text-gray-400">Master Groomer</span>
                      <span className="block text-xs font-semibold text-gray-900 font-sans">{lastBookedAppointment.staffName === 'any' ? 'Any Available Expert' : lastBookedAppointment.staffName}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center bg-white p-3.5 rounded-xl border border-gray-100">
                    <div>
                      <span className="block text-[10px] uppercase font-mono tracking-wider text-gray-400">Amount Due at Counter</span>
                      {lastBookedAppointment.discountCode && (
                        <span className="inline-block text-[9px] text-emerald-700 bg-emerald-50 px-1 rounded mt-0.5">Applied {lastBookedAppointment.discountCode}</span>
                      )}
                    </div>
                    <span className="text-xl font-mono font-bold text-gray-950">${lastBookedAppointment.finalPrice}</span>
                  </div>
                </div>

                <div className="flex justify-center gap-4 pt-4">
                  <button
                    onClick={handleClearForm}
                    className="px-6 py-3 bg-gray-950 hover:bg-gray-800 text-white text-xs font-semibold rounded-xl cursor-pointer"
                  >
                    Schedule Another Session
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Pricing Summary Sidepanel / Loyalty Checklist (Right 4 Columns) */}
          <div className="lg:col-span-4 space-y-8 text-left">
            
            {/* Realtime Pricing Checklist */}
            {step < 4 && (
              <div className="bg-gray-50 border border-gray-100/80 rounded-3xl p-6 space-y-6">
                <h3 className="text-base font-extrabold text-gray-950 font-sans">Selected Summary</h3>
                
                {activeServiceObj ? (
                  <div className="space-y-4">
                    {/* Selected Service Detail */}
                    <div className="flex justify-between text-xs pb-3 border-b border-gray-200/80">
                      <div className="space-y-0.5">
                        <span className="block font-semibold text-gray-900">{activeServiceObj.name}</span>
                        <span className="block text-gray-500 font-mono">⏱ {activeServiceObj.durationMin} min duration</span>
                      </div>
                      <span className="font-mono font-semibold text-gray-950">${activeServiceObj.price}</span>
                    </div>

                    {/* Stylist Summary */}
                    <div className="flex justify-between items-center text-xs pb-3 border-b border-gray-200/80">
                      <span className="text-gray-500">Stylist</span>
                      <span className="font-semibold text-gray-900">
                        {selectedStaff === 'any' ? 'Any Expert ' : activeStaffObj ? activeStaffObj.name : 'Not chosen yet'}
                      </span>
                    </div>

                    {/* Date Time Summary */}
                    <div className="flex justify-between items-center text-xs pb-3 border-b border-gray-200/80">
                      <span className="text-gray-500">Date / Time</span>
                      <span className="font-semibold text-gray-900">
                        {selectedDate && selectedTime ? `${selectedDate} / ${selectedTime}` : 'Not chosen yet'}
                      </span>
                    </div>

                    {/* Pricing Breakdown */}
                    <div className="space-y-2 pt-2 text-xs">
                      <div className="flex justify-between text-gray-500">
                        <span>Original Fee</span>
                        <span className="font-mono">${pricing.base}</span>
                      </div>
                      {pricing.discount > 0 && (
                        <div className="flex justify-between text-emerald-700">
                          <span>Promo Discount</span>
                          <span className="font-mono">-${pricing.discount}</span>
                        </div>
                      )}
                      
                      <div className="flex justify-between items-center text-base font-bold text-gray-950 pt-2 border-t border-gray-200">
                        <span>Grand Total</span>
                        <span className="font-mono">${pricing.total}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <span className="block text-3xl mb-2">💈</span>
                    <p className="text-xs text-gray-500">Select a service to track pricing and checkout summary details.</p>
                  </div>
                )}
              </div>
            )}

            {/* Loyalty Tracker / Local storage appointments lists */}
            <div className="bg-white border border-gray-100 rounded-3xl p-6">
              <h3 className="text-base font-extrabold text-gray-950 font-sans mb-4">My Appointments ({myBookings.length})</h3>
              
              {myBookings.length > 0 ? (
                <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
                  {myBookings.map((apt) => {
                    const isCancelled = apt.status === 'cancelled';
                    return (
                      <div key={apt.id} className={`p-4 rounded-2xl border text-xs text-left relative space-y-2 ${isCancelled ? 'bg-gray-50 border-gray-100 opacity-60' : 'bg-white border-gray-100'}`}>
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="block font-bold text-gray-950 font-sans line-clamp-1">{apt.serviceName}</span>
                            <span className="block text-[10px] text-gray-500 font-mono">{apt.date} @ {apt.time}</span>
                          </div>
                          
                          <span className={`text-[8px] font-mono tracking-widest uppercase px-1.5 py-0.5 rounded ${isCancelled ? 'bg-rose-50 text-rose-700 border border-rose-100' : 'bg-emerald-50 text-emerald-700 border border-emerald-100'}`}>
                            {apt.status}
                          </span>
                        </div>

                        <div className="flex justify-between items-center pt-2 border-t border-gray-50 text-[10px]">
                          <span className="text-gray-500">Stylist: <span className="text-gray-800 font-semibold">{apt.staffName === 'any' ? 'Any Available' : apt.staffName}</span></span>
                          <span className="text-gray-950 font-bold font-mono">${apt.finalPrice}</span>
                        </div>

                        {!isCancelled && (
                          <button
                            id={`cancel-apt-btn-${apt.id}`}
                            onClick={() => handleCancelAppointment(apt.id)}
                            className="w-full mt-2 py-1.5 border border-rose-100 hover:border-rose-200 text-rose-700 font-semibold rounded-lg flex items-center justify-center gap-1 cursor-pointer hover:bg-rose-50/20 text-[10px]"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Cancel Appointment</span>
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-6 bg-gray-50/50 rounded-2xl border border-dashed border-gray-200">
                  <span className="block text-xl mb-2">📋</span>
                  <p className="text-[11px] text-gray-500">You don't have any booked appointments yet.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
