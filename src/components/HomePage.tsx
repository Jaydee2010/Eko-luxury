import React, { useState } from "react";
import { ArrowRight, MessageSquare, Car, ShieldCheck, Zap, Calendar, MapPin, User, Mail, Phone, Clock, Award, Star, Quote, ChevronDown, ChevronUp, Check, Key, Eye, Home } from "lucide-react";
import { fleet, testimonials, whyChooseUs, Service, carFaqs } from "../data";
import { getGeneralWhatsAppUrl, getVehicleBookingWhatsAppUrl, generateFormWhatsAppUrl } from "../utils";

interface HomePageProps {
  onViewChange: (view: string) => void;
}

export default function HomePage({ onViewChange }: HomePageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [faqOpenIndex, setFaqOpenIndex] = useState<number | null>(null);

  // Form states
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [serviceNeeded, setServiceNeeded] = useState("Luxury Car Rental");
  const [pickupLocation, setPickupLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [additionalMessage, setAdditionalMessage] = useState("");

  const categories = ["All", "Executive Sedans", "SUVs", "Luxury Vans", "Wedding Cars"];

  const filteredFleet = selectedCategory === "All"
    ? fleet
    : fleet.filter(vehicle => vehicle.category === selectedCategory);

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
      serviceNeeded,
      pickupLocation: pickupLocation || undefined,
      pickupDate: pickupDate || undefined,
      returnDate: returnDate || undefined,
      additionalMessage: additionalMessage || undefined
    });

    window.open(bookingUrl, "_blank", "noopener,noreferrer");
  };

  // WhatsApp click handler for Hero Section with prefilled message
  const handleHeroWhatsAppClick = () => {
    const message = "Hello Eko Luxury Rides & Service Apartments. I would like to enquire about your luxury car rental services.";
    window.open(`https://wa.me/2348107837959?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-0">
      
      {/* 1. CINEMATIC HERO SECTION */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/images/eko_hero_cinematic_1783422951019.jpg"
            alt="Eko Luxury Cinematic Fleet"
            className="w-full h-full object-cover scale-105"
            referrerPolicy="no-referrer"
          />
          {/* Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/70 to-[#0B0B0B]/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/90 via-transparent to-[#0B0B0B]/50" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-16 md:pt-24">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-panel-light border border-[#D4AF37]/30 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse"></span>
            <span className="text-[10px] sm:text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Elite Transportation Division
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold tracking-tight leading-[1.1] text-white mb-6">
            Luxury Car Rentals <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#F3D062] to-[#D4AF37]">
              in Lagos
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-sm sm:text-base md:text-lg text-gray-300 font-sans font-light leading-relaxed mb-10">
            Experience premium vehicles for business trips, airport transfers, weddings, corporate events, and personal travel. Reliable service, luxury comfort, and professional customer care available 24/7.
          </p>

          <div className="flex flex-col items-center gap-4 w-full">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full max-w-2xl mx-auto">
              <a
                href="#fleet"
                className="w-full sm:w-1/2 px-8 py-4 rounded bg-[#D4AF37] hover:bg-[#b58d27] text-black font-semibold text-xs uppercase tracking-widest shadow-xl shadow-[#D4AF37]/20 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Car className="w-4 h-4" />
                <span>Rent a Car</span>
              </a>

              <button
                onClick={() => {
                  onViewChange("service-apartments");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="w-full sm:w-1/2 px-8 py-4 rounded border border-[#D4AF37] hover:bg-[#D4AF37] text-[#D4AF37] hover:text-black font-semibold text-xs uppercase tracking-widest transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center space-x-2 cursor-pointer bg-black/40"
              >
                <Home className="w-4 h-4" />
                <span>Short Service Apartment</span>
              </button>
            </div>

            <button
              onClick={handleHeroWhatsAppClick}
              className="mt-2 inline-flex items-center space-x-2 text-[#25D366] hover:text-[#20ba5a] text-xs font-semibold uppercase tracking-wider transition-colors duration-300 cursor-pointer bg-[#25D366]/10 px-6 py-2 rounded-full border border-[#25D366]/20 hover:bg-[#25D366]/20"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-current" />
              <span>Chat on WhatsApp</span>
            </button>
          </div>
        </div>

      </section>

      {/* 2. ABOUT THE CAR RENTAL DIVISION */}
      <section id="about" className="py-24 bg-[#0B0B0B] border-t border-gray-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Visual Column */}
            <div className="lg:col-span-6 relative">
              <div className="aspect-[4/3] rounded overflow-hidden border border-gray-800 shadow-2xl relative group">
                <img
                  src="/src/assets/images/eko_luxury_fleet_1783422967593.jpg"
                  alt="Executive S-Class Sedan"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">Flagship Executive Sedan</span>
                  <h4 className="text-white font-serif text-xl font-bold mt-1">Mercedes-Benz S-Class Chauffeur Edition</h4>
                </div>
              </div>
              
              {/* Abs Floating badge */}
              <div className="absolute -bottom-6 -right-6 bg-[#151515] border border-[#D4AF37]/30 p-6 rounded shadow-2xl hidden sm:block max-w-[200px]">
                <p className="text-[#D4AF37] font-serif text-3xl font-bold">100%</p>
                <p className="text-gray-400 text-xs font-sans mt-1">Punctuality & Airport Pick-Up Integrity Record</p>
              </div>
            </div>

            {/* Description Column */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-[0.3em] font-sans font-medium text-[#D4AF37]">
                First-Class Logistics
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-white leading-tight">
                Premium Fleet & Professional Chauffeurs Tailored for Your Prestige
              </h2>
              <div className="w-20 h-[2px] bg-[#D4AF37]" />
              <p className="text-gray-300 font-sans font-light leading-relaxed text-sm sm:text-base">
                Eko Luxury Rides represents the absolute pinnacle of premium mobility in Lagos. We provide corporate delegates, international business tourists, VIP couples, and sovereign dignitaries with an uncompromising collection of Mercedes-Benz, BMW, Range Rover, and Rolls-Royce vehicles.
              </p>
              <p className="text-gray-400 font-sans font-light leading-relaxed text-xs sm:text-sm">
                Strategically located near the Lagos International Airport exit, our team operates continuously 24/7. Whether you require a swift luxury airport transport, high-end bridal luxury, structured weekly executive leasing, or a highly armed secure roadshow escort, our bespoke team processes your request in minutes.
              </p>

              {/* Bullet Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
                <div className="flex items-center space-x-2 text-xs text-gray-300">
                  <Check className="w-4 h-4 text-[#D4AF37]" />
                  <span>24/7 Dispatch Desk</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-gray-300">
                  <Check className="w-4 h-4 text-[#D4AF37]" />
                  <span>Vetted Professional Drivers</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-gray-300">
                  <Check className="w-4 h-4 text-[#D4AF37]" />
                  <span>spotless, Sanitized Cabin</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-gray-300">
                  <Check className="w-4 h-4 text-[#D4AF37]" />
                  <span>Full Executive Protection Details</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. FEATURED FLEET GALLERY */}
      <section id="fleet" className="py-24 bg-[#0F0F0F] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <span className="text-xs uppercase tracking-[0.3em] font-sans font-medium text-[#D4AF37]">
              The Fleet Showcase
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-white">
              Sovereign Road Presence
            </h2>
            <div className="w-20 h-[2px] bg-[#D4AF37] mx-auto" />
            <p className="text-gray-400 font-sans font-light text-xs sm:text-sm">
              Discover pristine models prepared for daily rentals, corporate partnerships, weddings, and executive roadshows.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 rounded text-[11px] uppercase tracking-wider font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/15"
                    : "bg-[#151515] text-gray-400 hover:text-white border border-gray-800"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Vehicles Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredFleet.map((vehicle) => (
              <div
                key={vehicle.id}
                className="flex flex-col bg-[#151515] rounded overflow-hidden border border-gray-800 hover:border-[#D4AF37]/40 transition-all duration-300 group"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-950">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151515]/90 via-transparent to-black/20" />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-black/80 text-[#D4AF37] border border-[#D4AF37]/20 rounded text-[9px] uppercase font-semibold tracking-widest font-sans">
                    {vehicle.category}
                  </span>
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-white mb-1 group-hover:text-[#D4AF37] transition-colors duration-300">
                      {vehicle.name}
                    </h3>
                    <p className="text-[#D4AF37] text-xs font-sans font-semibold tracking-widest uppercase mb-4">
                      {vehicle.price}
                    </p>
                    <div className="space-y-2 mb-6">
                      {vehicle.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center space-x-2 text-xs text-gray-400 font-sans font-light">
                          <Check className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <a
                    href={getVehicleBookingWhatsAppUrl(vehicle.name, vehicle.category)}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3 rounded text-center bg-transparent group-hover:bg-[#D4AF37] text-[#D4AF37] group-hover:text-black border border-[#D4AF37]/30 group-hover:border-[#D4AF37] font-semibold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <Car className="w-4 h-4" />
                    <span>Book via WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. CAR RENTAL SERVICES SECTION */}
      <section className="py-24 bg-[#0B0B0B] border-t border-gray-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.3em] font-sans font-medium text-[#D4AF37]">
              Prestige Mobility Offerings
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-white">
              Bespoke Transit Solutions
            </h2>
            <div className="w-20 h-[2px] bg-[#D4AF37] mx-auto" />
            <p className="text-gray-400 font-sans font-light text-xs sm:text-sm">
              We specialize in elite transit structures, ensuring comfort and punctual reliability at all levels of corporate and luxury life in Lagos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Service 1: Airport Transfers */}
            <div className="p-8 rounded bg-[#151515] border border-gray-800 hover:border-[#D4AF37]/20 transition-all duration-300 group">
              <span className="text-[#D4AF37] text-xs font-sans uppercase tracking-widest font-semibold block mb-2">01 / Logistics</span>
              <h3 className="text-2xl font-serif font-bold text-white mb-3">Premium Airport Transfers</h3>
              <p className="text-gray-400 text-xs sm:text-sm font-sans font-light leading-relaxed mb-6">
                Avoid airport arrival anxiety at Murtala Muhammed International Airport (MMIA). Our expert drivers coordinate based on real-time flight telemetry. We offer dedicated meet-and-greet support right past the customs gate, immediate luggage handling, and direct transit in premium air-conditioned luxury to your destination.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2.5 py-1 text-[10px] bg-black text-[#D4AF37] rounded font-sans border border-gray-800">Flight Telemetry Tracking</span>
                <span className="px-2.5 py-1 text-[10px] bg-black text-[#D4AF37] rounded font-sans border border-gray-800">Arrival Terminal Meet & Greet</span>
                <span className="px-2.5 py-1 text-[10px] bg-black text-[#D4AF37] rounded font-sans border border-gray-800">Luggage Support</span>
              </div>
            </div>

            {/* Service 2: Chauffeur Services */}
            <div className="p-8 rounded bg-[#151515] border border-gray-800 hover:border-[#D4AF37]/20 transition-all duration-300 group">
              <span className="text-[#D4AF37] text-xs font-sans uppercase tracking-widest font-semibold block mb-2">02 / Hospitality</span>
              <h3 className="text-2xl font-serif font-bold text-white mb-3">First-Class Chauffeur Services</h3>
              <p className="text-gray-400 text-xs sm:text-sm font-sans font-light leading-relaxed mb-6">
                Our chauffeurs are highly qualified, vetted, and polished professionals trained to handle demanding executive itineraries. Prioritizing client privacy, safety, and comfort, they maintain seamless routing through Lagos' premium corridors. Perfect for business summits, executive transit, and high-security details.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2.5 py-1 text-[10px] bg-black text-[#D4AF37] rounded font-sans border border-gray-800">Highly Vetted Chauffeurs</span>
                <span className="px-2.5 py-1 text-[10px] bg-black text-[#D4AF37] rounded font-sans border border-gray-800">Executive Protocol Trained</span>
                <span className="px-2.5 py-1 text-[10px] bg-black text-[#D4AF37] rounded font-sans border border-gray-800">Route-Optimization Focus</span>
              </div>
            </div>

            {/* Service 3: Corporate Car Hire */}
            <div className="p-8 rounded bg-[#151515] border border-gray-800 hover:border-[#D4AF37]/20 transition-all duration-300 group">
              <span className="text-[#D4AF37] text-xs font-sans uppercase tracking-widest font-semibold block mb-2">03 / Corporate</span>
              <h3 className="text-2xl font-serif font-bold text-white mb-3">Executive Corporate Rentals</h3>
              <p className="text-gray-400 text-xs sm:text-sm font-sans font-light leading-relaxed mb-6">
                Keep your foreign investors, directors, and executives mobile with a synchronized fleet of high-end sedans and SUVs. We offer corporate rental arrangements with dedicated account managers, simple monthly billing structures, and priority vehicle replacements.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2.5 py-1 text-[10px] bg-black text-[#D4AF37] rounded font-sans border border-gray-800">Dedicated Account Support</span>
                <span className="px-2.5 py-1 text-[10px] bg-black text-[#D4AF37] rounded font-sans border border-gray-800">Flexible Monthly Leases</span>
                <span className="px-2.5 py-1 text-[10px] bg-black text-[#D4AF37] rounded font-sans border border-gray-800">Multi-Vehicle Billing Plans</span>
              </div>
            </div>

            {/* Service 4: Wedding Cars */}
            <div className="p-8 rounded bg-[#151515] border border-gray-800 hover:border-[#D4AF37]/20 transition-all duration-300 group">
              <span className="text-[#D4AF37] text-xs font-sans uppercase tracking-widest font-semibold block mb-2">04 / Celebration</span>
              <h3 className="text-2xl font-serif font-bold text-white mb-3">Luxury Wedding Cars</h3>
              <p className="text-gray-400 text-xs sm:text-sm font-sans font-light leading-relaxed mb-6">
                Make your special day completely unforgettable. We offer majestic luxury vehicles, like the Rolls-Royce Ghost or the classic Mercedes-Benz G-Wagon, designed to add elite cinematic class to your luxury wedding transit and stunning photo backdrops.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2.5 py-1 text-[10px] bg-black text-[#D4AF37] rounded font-sans border border-gray-800">Rolls-Royce & G-Wagons</span>
                <span className="px-2.5 py-1 text-[10px] bg-black text-[#D4AF37] rounded font-sans border border-gray-800">Polished Wedding Escort</span>
                <span className="px-2.5 py-1 text-[10px] bg-black text-[#D4AF37] rounded font-sans border border-gray-800">Custom Ribbons & Decor Setup</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 5. WHY CHOOSE US (ICON CARDS) */}
      <section className="py-24 bg-[#0F0F0F] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.3em] font-sans font-medium text-[#D4AF37]">
              The Eko Difference
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-white">
              Unrivaled Standards of Prestige
            </h2>
            <div className="w-20 h-[2px] bg-[#D4AF37] mx-auto" />
            <p className="text-gray-400 font-sans font-light text-xs sm:text-sm">
              We focus on absolute premium satisfaction, providing continuous availability and security across Lagos.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded bg-[#151515] border border-gray-800 hover:border-[#D4AF37]/30 transition-all duration-300">
              <div className="p-3 bg-black rounded w-fit mb-4 text-[#D4AF37]">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif font-bold text-white mb-2">Open 24 Hours</h3>
              <p className="text-xs text-gray-400 leading-relaxed font-sans font-light">
                Our support team, chauffeurs, and logistics dispatch center are fully active 24/7 to satisfy emergency demands.
              </p>
            </div>

            <div className="p-6 rounded bg-[#151515] border border-gray-800 hover:border-[#D4AF37]/30 transition-all duration-300">
              <div className="p-3 bg-black rounded w-fit mb-4 text-[#D4AF37]">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif font-bold text-white mb-2">Fast Response</h3>
              <p className="text-xs text-gray-400 leading-relaxed font-sans font-light">
                No delayed threads. Experience lightning-fast reservation support directly on WhatsApp within single-digit minutes.
              </p>
            </div>

            <div className="p-6 rounded bg-[#151515] border border-gray-800 hover:border-[#D4AF37]/30 transition-all duration-300">
              <div className="p-3 bg-black rounded w-fit mb-4 text-[#D4AF37]">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif font-bold text-white mb-2">Elite Fleet</h3>
              <p className="text-xs text-gray-400 leading-relaxed font-sans font-light">
                Every vehicle represents pristine class. From cold air conditioners to leather cabin packs, all are perfectly maintained.
              </p>
            </div>

            <div className="p-6 rounded bg-[#151515] border border-gray-800 hover:border-[#D4AF37]/30 transition-all duration-300">
              <div className="p-3 bg-black rounded w-fit mb-4 text-[#D4AF37]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif font-bold text-white mb-2">Absolute Safety</h3>
              <p className="text-xs text-gray-400 leading-relaxed font-sans font-light">
                Vetted drivers, satellite-tracked vehicle modules, and double-gated apartment perimeters keep you safe.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 7. CUSTOMER TESTIMONIALS */}
      <section className="py-24 bg-[#0F0F0F] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.3em] font-sans font-medium text-[#D4AF37]">
              Client Feedback
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-white">
              Sovereign Loyalty Reviews
            </h2>
            <div className="w-20 h-[2px] bg-[#D4AF37] mx-auto" />
            <p className="text-gray-400 font-sans font-light text-xs sm:text-sm">
              We serve international diplomats, multi-national agencies, and top luxury tourists in Nigeria.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((review) => (
              <div
                key={review.id}
                className="p-8 rounded bg-[#151515] border border-gray-800 hover:border-[#D4AF37]/20 transition-all duration-300 relative flex flex-col justify-between"
              >
                <div>
                  <Quote className="absolute top-6 right-6 w-8 h-8 text-gray-800 opacity-20" />
                  <div className="flex items-center space-x-1 mb-6">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                  </div>
                  <p className="text-gray-300 font-sans font-light text-xs sm:text-sm leading-relaxed mb-6 italic">
                    "{review.text}"
                  </p>
                </div>

                <div className="border-t border-gray-800 pt-4 mt-4 flex items-center justify-between">
                  <div>
                    <h4 className="font-serif font-bold text-white text-sm sm:text-base">
                      {review.name}
                    </h4>
                    <p className="text-[10px] font-sans text-gray-500 uppercase tracking-widest mt-0.5">
                      {review.role}
                    </p>
                  </div>
                  <span className="text-[9px] uppercase font-sans tracking-widest text-[#D4AF37] bg-[#D4AF37]/5 px-2 py-0.5 rounded border border-[#D4AF37]/10">
                    Verified
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 8. CAR RENTAL ACCORDION FAQS */}
      <section className="py-24 bg-[#0B0B0B] border-t border-gray-900 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.3em] font-sans font-medium text-[#D4AF37]">
              FAQ Center
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-white">
              Frequently Asked Questions
            </h2>
            <div className="w-20 h-[2px] bg-[#D4AF37] mx-auto" />
            <p className="text-gray-400 font-sans font-light text-xs sm:text-sm">
              Everything you need to know about reserving our premium luxury car rental services.
            </p>
          </div>

          {/* Accordion List */}
          <div className="space-y-4">
            {carFaqs.map((faq, index) => {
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

      {/* 9. RENTAL RESERVATION SYSTEM (FORM) */}
      <section id="booking-section" className="py-24 bg-[#0F0F0F] border-t border-gray-900 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.3em] font-sans font-medium text-[#D4AF37]">
              Instant Rental Desk
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-white">
              Reserve Your Premium Ride
            </h2>
            <div className="w-20 h-[2px] bg-[#D4AF37] mx-auto" />
            <p className="text-gray-400 font-sans font-light text-xs sm:text-sm">
              Provide your travel coordinates. Our reservation system automatically formats and redirects you to WhatsApp for direct luxury confirmation.
            </p>
          </div>

          <div className="p-6 sm:p-10 rounded glass-panel border border-gray-800 shadow-2xl relative overflow-hidden">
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
                      placeholder="e.g. John Doe"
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
                      placeholder="e.g. +234 810 783 7959"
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
                      placeholder="e.g. client@luxury.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#151515] border border-gray-800 focus:border-[#D4AF37] rounded pl-10 pr-4 py-3 text-xs sm:text-sm text-white focus:outline-none transition-colors duration-300 font-sans"
                    />
                  </div>
                </div>

                {/* Service Selection */}
                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-widest font-sans font-medium text-[#D4AF37]">
                    Rental Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={serviceNeeded}
                    onChange={(e) => setServiceNeeded(e.target.value)}
                    className="w-full bg-[#151515] border border-gray-800 focus:border-[#D4AF37] rounded px-4 py-3 text-xs sm:text-sm text-white focus:outline-none transition-colors duration-300 font-sans"
                  >
                    <option value="Luxury Car Rental">Luxury Car Rental</option>
                    <option value="Airport Transfer">Airport Transfer</option>
                    <option value="Chauffeur Service">Chauffeur Service</option>
                    <option value="Corporate Car Hire">Corporate Car Hire</option>
                    <option value="Wedding Cars">Wedding Cars</option>
                  </select>
                </div>
              </div>

              {/* Transit Parameters */}
              <div className="border-t border-gray-800/60 pt-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Pickup Location */}
                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-widest font-sans font-medium text-gray-400">
                      Pickup Location
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        type="text"
                        placeholder="e.g. MMIA Terminal 1, Ikeja"
                        value={pickupLocation}
                        onChange={(e) => setPickupLocation(e.target.value)}
                        className="w-full bg-[#151515] border border-gray-800 focus:border-[#D4AF37] rounded pl-10 pr-4 py-3 text-xs sm:text-sm text-white focus:outline-none transition-colors duration-300 font-sans"
                      />
                    </div>
                  </div>

                  {/* Pickup Date */}
                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-widest font-sans font-medium text-gray-400">
                      Pickup Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        type="date"
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        className="w-full bg-[#151515] border border-gray-800 focus:border-[#D4AF37] rounded pl-10 pr-4 py-3 text-xs sm:text-sm text-white focus:outline-none transition-colors duration-300 font-sans"
                      />
                    </div>
                  </div>

                  {/* Return Date */}
                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-widest font-sans font-medium text-gray-400">
                      Return Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        type="date"
                        value={returnDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        className="w-full bg-[#151515] border border-gray-800 focus:border-[#D4AF37] rounded pl-10 pr-4 py-3 text-xs sm:text-sm text-white focus:outline-none transition-colors duration-300 font-sans"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Special message block */}
              <div className="space-y-2 pt-4 border-t border-gray-800/60">
                <label className="block text-xs uppercase tracking-widest font-sans font-medium text-gray-400">
                  Additional Message / Preferred Vehicle Model
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g. I prefer the S-Class. Need armed escorts or standard airport terminal meet-and-greet support."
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
                  <span>Submit Rental Enquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>

        </div>
      </section>

      {/* 10. CONTACT INFO & MAP SECTION */}
      <section id="contact" className="py-24 bg-[#0B0B0B] border-t border-gray-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left coordinates */}
            <div className="lg:col-span-5 bg-[#151515] p-8 rounded border border-gray-800 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <h3 className="font-serif text-2xl font-bold text-white">Eko Luxury Headquarters</h3>
                <p className="text-xs text-gray-400 font-sans leading-relaxed font-light">
                  Our corporate reservation office is situated right by the Ikeja international airport bypass exit, offering seamless meet-ups immediately upon your arrival.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-black rounded text-[#D4AF37] border border-[#D4AF37]/10 flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-white text-sm">Office Address</h4>
                    <p className="text-xs text-gray-400 mt-1 leading-relaxed font-sans font-light">
                      254 Agege Motor Road, Poatson House, By Airport Exit, National Bus Stop, Ikeja, Lagos 102214, Nigeria.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-black rounded text-[#D4AF37] border border-[#D4AF37]/10 flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-white text-sm">Direct Phone</h4>
                    <a href="tel:+2348107837959" className="text-xs text-[#D4AF37] hover:text-white font-sans mt-1 block">
                      +234 810 783 7959
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-black rounded text-[#D4AF37] border border-[#D4AF37]/10 flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-white text-sm">Business Hours</h4>
                    <p className="text-xs text-gray-400 mt-1 font-sans font-light">
                      Open 24 Hours / 7 Days a Week
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-800 pt-6">
                <span className="text-[10px] uppercase font-sans tracking-[0.2em] text-[#D4AF37]">Corporate Notice</span>
                <p className="text-[11px] text-gray-500 font-sans mt-1">
                  Vehicles can be reserved with as little as 2 hours advanced warning for airport collections.
                </p>
              </div>
            </div>

            {/* Map Frame */}
            <div className="lg:col-span-7 rounded overflow-hidden border border-gray-800 bg-[#151515] min-h-[350px]">
              <iframe
                title="Eko Luxury Location Map"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "350px" }}
                src="https://maps.google.com/maps?q=254%20Agege%20Motor%20Road,%20Poatson%20House,%20Ikeja,%20Lagos,%20Nigeria&t=&z=16&ie=UTF8&iwloc=&output=embed"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale invert contrast-[1.1]"
              ></iframe>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
