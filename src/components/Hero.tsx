import { Play, MessageSquare, ArrowRight } from "lucide-react";
import { getGeneralWhatsAppUrl } from "../utils";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with elegant vignette overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/eko_hero_cinematic_1783422951019.jpg"
          alt="Eko Luxury Cinematic Fleet & Villa"
          className="w-full h-full object-cover scale-105 animate-subtle-zoom"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/60 to-[#0B0B0B]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/80 via-transparent to-[#0B0B0B]/40" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-12 md:pt-20">
        {/* Decorative Luxury Gold Banner Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-panel-light border border-[#D4AF37]/30 mb-6 animate-fade-in-down">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse"></span>
          <span className="text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-[#D4AF37]">
            The Pinnacle of Premium Service
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-semibold tracking-tight leading-[1.1] text-white mb-6">
          Luxury Car Rentals & <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#F3D062] to-[#D4AF37]">
            Premium Service Apartments
          </span> <br className="hidden sm:inline" />
          in Lagos
        </h1>

        {/* Subheading */}
        <p className="max-w-3xl mx-auto text-base sm:text-lg md:text-xl text-gray-300 font-sans font-light leading-relaxed mb-10">
          Experience first-class transportation and comfortable serviced apartments designed for business travelers, tourists, families, and executives. Available 24/7 with professional service and fast response.
        </p>

        {/* Buttons Group */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <a
            href="#fleet"
            className="w-full sm:w-auto px-8 py-4 rounded bg-[#D4AF37] hover:bg-[#b58d27] text-black font-semibold text-xs uppercase tracking-widest shadow-xl shadow-[#D4AF37]/20 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center space-x-2"
          >
            <span>Rent a Car</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#apartments"
            className="w-full sm:w-auto px-8 py-4 rounded glass-panel hover:bg-[#D4AF37]/10 text-white hover:text-[#D4AF37] border border-white/20 hover:border-[#D4AF37] font-semibold text-xs uppercase tracking-widest transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center space-x-2"
          >
            <span>Book an Apartment</span>
          </a>

          <a
            href={getGeneralWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded bg-[#25D366] hover:bg-[#20ba5a] text-white font-semibold text-xs uppercase tracking-widest transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center space-x-2 shadow-lg shadow-[#25D366]/20"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-2 text-gray-400 hover:text-[#D4AF37] transition-colors duration-300 cursor-pointer">
        <a href="#about" className="flex flex-col items-center">
          <span className="text-[10px] uppercase tracking-[0.25em] font-sans font-light">Explore More</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-[#D4AF37] to-transparent mt-2 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
