import React, { useState } from "react";
import { ArrowRight, MessageSquare, Key, ShieldCheck, Zap, Calendar, MapPin, User, Mail, Phone, Clock, Award, Star, Quote, ChevronDown, ChevronUp, Check, Wifi, Tv, Coffee, Utensils, Compass, Car, Home } from "lucide-react";
import { apartments, testimonials, apartmentFaqs } from "../data";
import { getApartmentBookingWhatsAppUrl, generateFormWhatsAppUrl } from "../utils";

interface ServiceApartmentsPageProps {
  onViewChange?: (view: string) => void;
}

export default function ServiceApartmentsPage({ onViewChange }: ServiceApartmentsPageProps) {
  const [faqOpenIndex, setFaqOpenIndex] = useState<number | null>(null);

  // Form states
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [apartmentName, setApartmentName] = useState("Royal Executive Suite");
  const [checkInDate, setCheckInDate] = useState("");
  const [checkOutDate, setCheckOutDate] = useState("");
  const [guestCount, setGuestCount] = useState("1");
  const [additionalMessage, setAdditionalMessage] = useState("");

  const toggleFaq = (index: number) => {
    setFaqOpenIndex(faqOpenIndex === index ? null : index);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone || !email) {
      alert("Please fill in all required fields (Name, Phone, and Email).");
      return;
    }

    const bookingUrl = generateFormWhatsAppUrl({
      fullName,
      phone,
      email,
      serviceNeeded: `Service Apartment - ${apartmentName}`,
      pickupLocation: undefined, // Lodging has check-in date
      pickupDate: checkInDate || undefined, // use check-in date
      returnDate: checkOutDate || undefined, // use check-out date
      additionalMessage: `Guests: ${guestCount}. ${additionalMessage}`
    });

    window.open(bookingUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-0">
      
      {/* 1. APARTMENTS HERO */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-24">
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/images/eko_apartment_luxury_1783422983094.jpg"
            alt="Luxury Apartment Interior"
            className="w-full h-full object-cover scale-105"
            referrerPolicy="no-referrer"
          />
          {/* Cover gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/80 to-transparent" />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded bg-[#D4AF37]/10 border border-[#D4AF37]/30 mb-6">
            <Key className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-[10px] sm:text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
              Elite Serviced Residences
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif font-bold tracking-tight text-white mb-6">
            Short-Term <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#F3D062]">
              Serviced Apartments
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-gray-300 font-sans font-light leading-relaxed mb-8">
            Experience fully furnished, highly secured, luxury serviced apartments in premium Lagos locations. Designed to fulfill the high standards of business executives, expats, and elite families.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#residences-grid"
              className="w-full sm:w-auto px-8 py-3.5 rounded bg-[#D4AF37] hover:bg-[#b58d27] text-black font-semibold text-xs uppercase tracking-widest shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer inline-flex items-center justify-center space-x-2"
            >
              <span>Explore Residences</span>
            </a>
            {onViewChange && (
              <button
                onClick={() => {
                  onViewChange("home");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="w-full sm:w-auto px-8 py-3.5 rounded border border-gray-600 hover:border-[#D4AF37] text-gray-300 hover:text-white font-semibold text-xs uppercase tracking-widest transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer inline-flex items-center justify-center space-x-2 bg-black/40"
              >
                <Car className="w-4 h-4 text-[#D4AF37]" />
                <span>Back to Home Page</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 2. APARTMENT RESIDENCES SHOWCASE */}
      <section id="residences-grid" className="py-24 bg-[#0B0B0B] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.3em] font-sans font-medium text-[#D4AF37]">
              The Residence Suite
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-white">
              Bespoke Accommodation Collection
            </h2>
            <div className="w-20 h-[2px] bg-[#D4AF37] mx-auto" />
            <p className="text-gray-400 font-sans font-light text-xs sm:text-sm">
              Discover our carefully curated, double-secured suites outfitted with custom amenities, high-speed Wi-Fi, and 24-hour backup energy.
            </p>
          </div>

          {/* Grid layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {apartments.map((apt) => (
              <div
                key={apt.id}
                className="flex flex-col bg-[#151515] rounded overflow-hidden border border-gray-800 hover:border-[#D4AF37]/30 transition-all duration-300 group"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-950">
                  <img
                    src={apt.image}
                    alt={apt.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151515]/95 via-transparent to-black/15" />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-black/80 text-[#D4AF37] border border-[#D4AF37]/20 rounded text-[9px] uppercase font-bold tracking-widest font-sans">
                    {apt.type}
                  </span>
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-white mb-1 group-hover:text-[#D4AF37] transition-colors duration-300">
                      {apt.name}
                    </h3>
                    <p className="text-[#D4AF37] text-sm font-sans font-semibold tracking-wider uppercase mb-4">
                      {apt.price}
                    </p>

                    {/* Bed/Bath Count */}
                    <div className="flex items-center space-x-4 border-b border-gray-800 pb-4 mb-4 text-xs text-gray-400 font-sans">
                      <span>{apt.bedrooms} Bedrooms</span>
                      <span className="w-1 h-1 bg-[#D4AF37] rounded-full"></span>
                      <span>{apt.bathrooms} Bathrooms</span>
                    </div>

                    <div className="space-y-1.5 mb-6">
                      {apt.features.slice(0, 6).map((feat, idx) => (
                        <div key={idx} className="flex items-center space-x-2 text-xs text-gray-400 font-sans font-light">
                          <Check className="w-3.5 h-3.5 text-[#D4AF37]" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <a
                    href={getApartmentBookingWhatsAppUrl(apt.name, apt.type)}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3 rounded text-center bg-transparent group-hover:bg-[#D4AF37] text-[#D4AF37] group-hover:text-black border border-[#D4AF37]/30 group-hover:border-[#D4AF37] font-semibold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <Key className="w-4 h-4" />
                    <span>Book via WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. PREMIUM STRUCTURAL AMENITIES */}
      <section className="py-24 bg-[#0F0F0F] relative border-t border-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.3em] font-sans font-medium text-[#D4AF37]">
              Uncompromising Lodging Standards
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-white">
              Signature Premium Amenities
            </h2>
            <div className="w-20 h-[2px] bg-[#D4AF37] mx-auto" />
            <p className="text-gray-400 font-sans font-light text-xs sm:text-sm">
              We manage our residences closely to secure smooth, comfortable stays in premium neighborhoods with elite finishes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6 rounded bg-[#151515] border border-gray-800">
              <div className="p-3 bg-black rounded w-fit mb-4 text-[#D4AF37]">
                <Zap className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-white text-base mb-2">24/7 Power Assurance</h4>
              <p className="text-xs text-gray-400 font-sans font-light leading-relaxed">
                Standby silent diesel generators and clean energy battery storage ensure seamless electricity with zero blackouts.
              </p>
            </div>

            <div className="p-6 rounded bg-[#151515] border border-gray-800">
              <div className="p-3 bg-black rounded w-fit mb-4 text-[#D4AF37]">
                <Wifi className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-white text-base mb-2">High-Speed Wi-Fi</h4>
              <p className="text-xs text-gray-400 font-sans font-light leading-relaxed">
                Unlimited high-bandwidth fiber optic network keeps your devices perfectly synchronized for Zoom and streaming.
              </p>
            </div>

            <div className="p-6 rounded bg-[#151515] border border-gray-800">
              <div className="p-3 bg-black rounded w-fit mb-4 text-[#D4AF37]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-white text-base mb-2">Double-Tier Security</h4>
              <p className="text-xs text-gray-400 font-sans font-light leading-relaxed">
                Located in secure gated estates. Outfitted with corporate security desks, armed estate guards, and internal CCTV.
              </p>
            </div>

            <div className="p-6 rounded bg-[#151515] border border-gray-800">
              <div className="p-3 bg-black rounded w-fit mb-4 text-[#D4AF37]">
                <Utensils className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-white text-base mb-2">Fully-Equipped Kitchens</h4>
              <p className="text-xs text-gray-400 font-sans font-light leading-relaxed">
                Modern gas hubs, microwave blocks, full utensils, refrigerators, and water filter dispensers for home dining comfort.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 4. DURATION PACKAGES BREAKDOWN */}
      <section className="py-24 bg-[#0B0B0B] border-t border-gray-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.3em] font-sans font-medium text-[#D4AF37]">
              Tailored Stay Plans
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-white">
              Daily, Weekly, or Monthly Leases
            </h2>
            <div className="w-20 h-[2px] bg-[#D4AF37] mx-auto" />
            <p className="text-gray-400 font-sans font-light text-xs sm:text-sm">
              Whether staying for a brief business meeting, a medical trip, or a multi-month expatriate contract, we structure flexible premium terms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Daily */}
            <div className="p-8 rounded bg-[#151515] border border-gray-800 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-[10px] uppercase font-sans tracking-widest text-[#D4AF37] bg-[#D4AF37]/5 px-2.5 py-1 rounded border border-[#D4AF37]/10">Short Stay</span>
                <h3 className="text-2xl font-serif font-semibold text-white pt-2">Daily Lodging</h3>
                <p className="text-xs text-gray-400 font-sans font-light leading-relaxed">
                  Best for travelers, weekend tourists, or rapid airport stopovers. Housekeeping services are rendered daily at no extra charge.
                </p>
              </div>
              <div className="border-t border-gray-800 pt-4">
                <p className="text-[10px] text-gray-500 uppercase font-sans">Corporate Notice</p>
                <p className="text-xs text-[#D4AF37] font-semibold mt-1">Starting from ₦120,000 / Night</p>
              </div>
            </div>

            {/* Weekly */}
            <div className="p-8 rounded bg-[#151515] border border-gray-800 flex flex-col justify-between space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4AF37]/5 rounded-bl-full border-b border-l border-[#D4AF37]/20 flex items-center justify-center">
                <span className="text-[8px] text-[#D4AF37] uppercase font-bold tracking-widest">Popular</span>
              </div>
              <div className="space-y-4">
                <span className="text-[10px] uppercase font-sans tracking-widest text-[#D4AF37] bg-[#D4AF37]/5 px-2.5 py-1 rounded border border-[#D4AF37]/10">Medium Stay</span>
                <h3 className="text-2xl font-serif font-semibold text-white pt-2">Weekly Residences</h3>
                <p className="text-xs text-gray-400 font-sans font-light leading-relaxed">
                  Excellent for business consultants, medical travelers, or returning families. Offers attractive custom discounts over daily pricing levels.
                </p>
              </div>
              <div className="border-t border-gray-800 pt-4">
                <p className="text-[10px] text-gray-500 uppercase font-sans">Corporate Notice</p>
                <p className="text-xs text-[#D4AF37] font-semibold mt-1">Attractive 10% Discount applied</p>
              </div>
            </div>

            {/* Monthly */}
            <div className="p-8 rounded bg-[#151515] border border-gray-800 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-[10px] uppercase font-sans tracking-widest text-[#D4AF37] bg-[#D4AF37]/5 px-2.5 py-1 rounded border border-[#D4AF37]/10">Extended Stay</span>
                <h3 className="text-2xl font-serif font-semibold text-white pt-2">Monthly Relocations</h3>
                <p className="text-xs text-gray-400 font-sans font-light leading-relaxed">
                  Tailored corporate billing, customized kitchen setups, and private laundry systems for extended multi-month corporate relocations.
                </p>
              </div>
              <div className="border-t border-gray-800 pt-4">
                <p className="text-[10px] text-gray-500 uppercase font-sans">Corporate Notice</p>
                <p className="text-xs text-[#D4AF37] font-semibold mt-1">Up to 20% Discount for Corporations</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 5. LODGING BOOKING FORM */}
      <section className="py-24 bg-[#0F0F0F] border-t border-gray-900 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.3em] font-sans font-medium text-[#D4AF37]">
              Lodge Reservation
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-white">
              Secure Your Luxury Residence
            </h2>
            <div className="w-20 h-[2px] bg-[#D4AF37] mx-auto" />
            <p className="text-gray-400 font-sans font-light text-xs sm:text-sm">
              Complete your reservation coordinates. Our automated desk prepares and redirects you to WhatsApp to finalize deposit payments securely.
            </p>
          </div>

          <div className="p-6 sm:p-10 rounded glass-panel border border-gray-800 shadow-2xl relative">
            <div className="absolute top-0 left-0 w-2 h-full bg-[#D4AF37]" />

            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Full Name */}
                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-widest font-sans font-medium text-[#D4AF37]">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. David Alao"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-[#151515] border border-gray-800 focus:border-[#D4AF37] rounded pl-10 pr-4 py-3 text-xs sm:text-sm text-white focus:outline-none transition-colors duration-300 font-sans"
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-widest font-sans font-medium text-[#D4AF37]">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +234..."
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#151515] border border-gray-800 focus:border-[#D4AF37] rounded pl-10 pr-4 py-3 text-xs sm:text-sm text-white focus:outline-none transition-colors duration-300 font-sans"
                    />
                  </div>
                </div>

                {/* Email Address */}
                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-widest font-sans font-medium text-[#D4AF37]">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      type="email"
                      required
                      placeholder="client@luxury.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#151515] border border-gray-800 focus:border-[#D4AF37] rounded pl-10 pr-4 py-3 text-xs sm:text-sm text-white focus:outline-none transition-colors duration-300 font-sans"
                    />
                  </div>
                </div>

                {/* Apartment Selection */}
                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-widest font-sans font-medium text-[#D4AF37]">
                    Apartment Suite <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={apartmentName}
                    onChange={(e) => setApartmentName(e.target.value)}
                    className="w-full bg-[#151515] border border-gray-800 focus:border-[#D4AF37] rounded px-4 py-3 text-xs sm:text-sm text-white focus:outline-none transition-colors duration-300 font-sans"
                  >
                    <option value="Royal Executive Suite">Royal Executive Suite (1-Bed)</option>
                    <option value="Golden Horizon Penthouse">Golden Horizon Penthouse (3-Bed)</option>
                    <option value="Signature Club Duplex">Signature Club Duplex (2-Bed Duplex)</option>
                  </select>
                </div>
              </div>

              {/* Checkin checkout parameters */}
              <div className="border-t border-gray-800/60 pt-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Check-In Date */}
                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-widest font-sans font-medium text-gray-400">
                      Check-In Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        type="date"
                        value={checkInDate}
                        onChange={(e) => setCheckInDate(e.target.value)}
                        className="w-full bg-[#151515] border border-gray-800 focus:border-[#D4AF37] rounded pl-10 pr-4 py-3 text-xs sm:text-sm text-white focus:outline-none transition-colors duration-300 font-sans"
                      />
                    </div>
                  </div>

                  {/* Check-Out Date */}
                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-widest font-sans font-medium text-gray-400">
                      Check-Out Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        type="date"
                        value={checkOutDate}
                        onChange={(e) => setCheckOutDate(e.target.value)}
                        className="w-full bg-[#151515] border border-gray-800 focus:border-[#D4AF37] rounded pl-10 pr-4 py-3 text-xs sm:text-sm text-white focus:outline-none transition-colors duration-300 font-sans"
                      />
                    </div>
                  </div>

                  {/* Number of Guests */}
                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-widest font-sans font-medium text-gray-400">
                      Guests
                    </label>
                    <select
                      value={guestCount}
                      onChange={(e) => setGuestCount(e.target.value)}
                      className="w-full bg-[#151515] border border-gray-800 focus:border-[#D4AF37] rounded px-4 py-3 text-xs sm:text-sm text-white focus:outline-none transition-colors duration-300 font-sans"
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="5+">5+ Guests</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Special message block */}
              <div className="space-y-2 pt-4 border-t border-gray-800/60">
                <label className="block text-xs uppercase tracking-widest font-sans font-medium text-gray-400">
                  Additional Requests / Corporate Requirements
                </label>
                <textarea
                  rows={3}
                  placeholder="Need private parking, airport pick-up, chef support, or corporate lease configurations?"
                  value={additionalMessage}
                  onChange={(e) => setAdditionalMessage(e.target.value)}
                  className="w-full bg-[#151515] border border-gray-800 focus:border-[#D4AF37] rounded p-4 text-xs sm:text-sm text-white focus:outline-none transition-colors duration-300 font-sans"
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-4 rounded bg-gradient-to-r from-[#D4AF37] to-[#F3D062] hover:from-[#b58d27] hover:to-[#D4AF37] text-black font-semibold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center space-x-2 shadow-xl shadow-[#D4AF37]/10 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>Submit Lodge Enquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>

        </div>
      </section>

      {/* 6. APARTMENT ACCORDION FAQS */}
      <section className="py-24 bg-[#0B0B0B] border-t border-gray-900 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.3em] font-sans font-medium text-[#D4AF37]">
              FAQ Detail
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-white">
              Accommodation FAQS
            </h2>
            <div className="w-20 h-[2px] bg-[#D4AF37] mx-auto" />
          </div>

          <div className="space-y-4">
            {apartmentFaqs.map((faq, index) => {
              const isOpen = faqOpenIndex === index;
              return (
                <div
                  key={index}
                  className="bg-[#151515] border border-gray-800 rounded overflow-hidden hover:border-[#D4AF37]/30 transition-colors duration-300"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full text-left p-6 flex justify-between items-center text-white font-serif font-semibold text-sm sm:text-base focus:outline-none"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#D4AF37] flex-shrink-0 ml-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-500 flex-shrink-0 ml-4" />
                    )}
                  </button>
                  
                  {isOpen && (
                    <div className="p-6 pt-0 border-t border-gray-800/40 text-gray-400 font-sans font-light text-xs sm:text-sm leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

    </div>
  );
}
