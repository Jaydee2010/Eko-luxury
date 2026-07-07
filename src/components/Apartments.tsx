import { apartments, Apartment } from "../data";
import { getApartmentBookingWhatsAppUrl } from "../utils";
import { Home, BedDouble, Bath, Wifi, Shield, Tv, Sparkles, Check } from "lucide-react";

export default function Apartments() {
  // Map icons for display badges
  const getFeatureIcon = (feature: string) => {
    const text = feature.toLowerCase();
    if (text.includes("wi-fi") || text.includes("wifi")) return <Wifi className="w-3.5 h-3.5" />;
    if (text.includes("security")) return <Shield className="w-3.5 h-3.5" />;
    if (text.includes("smart tv") || text.includes("tv")) return <Tv className="w-3.5 h-3.5" />;
    return <Sparkles className="w-3.5 h-3.5" />;
  };

  return (
    <section id="apartments" className="py-24 bg-[#0F0F0F] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] font-sans font-medium text-[#D4AF37]">
            Accommodation
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold text-white">
            Premium Serviced Apartments
          </h2>
          <div className="w-20 h-[2px] bg-[#D4AF37] mx-auto" />
          <p className="text-gray-400 font-sans font-light text-sm sm:text-base">
            Refined spaces, modern kitchenettes, high-speed connectivity, and absolute tranquility. Enjoy 24/7 power, reliable water supply, and top-tier security.
          </p>
        </div>

        {/* Apartments Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {apartments.map((apt: Apartment) => (
            <div
              key={apt.id}
              className="flex flex-col bg-[#151515] rounded overflow-hidden border border-gray-800 hover:border-[#D4AF37]/40 transition-all duration-300 group"
            >
              {/* Image with luxury price badge */}
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-950">
                <img
                  src={apt.image}
                  alt={apt.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#151515]/90 via-transparent to-black/30" />
                
                {/* Price Badge */}
                <span className="absolute bottom-4 left-4 px-3 py-1 bg-[#D4AF37] text-black rounded text-xs font-semibold tracking-wider">
                  {apt.price}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-medium">
                    {apt.type}
                  </span>
                  <h3 className="text-2xl font-serif font-semibold text-white mt-1 mb-4 group-hover:text-[#D4AF37] transition-colors duration-300">
                    {apt.name}
                  </h3>

                  {/* Bed & Bath highlights */}
                  <div className="flex items-center space-x-4 mb-6 text-xs text-gray-300 border-b border-gray-800 pb-4">
                    <div className="flex items-center space-x-1">
                      <BedDouble className="w-4 h-4 text-[#D4AF37]" />
                      <span>{apt.bedrooms} {apt.bedrooms > 1 ? "Bedrooms" : "Bedroom"}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Bath className="w-4 h-4 text-[#D4AF37]" />
                      <span>{apt.bathrooms} {apt.bathrooms > 1 ? "Bathrooms" : "Bathroom"}</span>
                    </div>
                  </div>

                  {/* Features / Amenities */}
                  <h4 className="text-[11px] font-sans uppercase tracking-[0.15em] text-[#D4AF37] font-medium mb-3">
                    Premium Amenities Included:
                  </h4>
                  <div className="grid grid-cols-2 gap-2 mb-8">
                    {apt.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-center space-x-1.5 text-xs text-gray-400">
                        <Check className="w-3 h-3 text-[#D4AF37]" />
                        <span className="truncate">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Book Apartment Button */}
                <a
                  href={getApartmentBookingWhatsAppUrl(apt.name, apt.type)}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3.5 rounded text-center bg-gradient-to-r from-[#D4AF37] to-[#F3D062] text-black font-semibold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-[#D4AF37]/5"
                >
                  <Home className="w-4 h-4" />
                  <span>Book via WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
