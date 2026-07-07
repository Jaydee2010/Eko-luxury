import { useState } from "react";
import { fleet, Vehicle } from "../data";
import { getVehicleBookingWhatsAppUrl } from "../utils";
import { Car, Check, Calendar } from "lucide-react";

export default function Fleet() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Executive Sedans", "SUVs", "Luxury Vans", "Wedding Cars"];

  const filteredFleet = selectedCategory === "All"
    ? fleet
    : fleet.filter(vehicle => vehicle.category === selectedCategory);

  return (
    <section id="fleet" className="py-24 bg-[#0B0B0B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] font-sans font-medium text-[#D4AF37]">
            Our Fleet
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold text-white">
            Prestige Vehicle Collection
          </h2>
          <div className="w-20 h-[2px] bg-[#D4AF37] mx-auto" />
          <p className="text-gray-400 font-sans font-light text-sm sm:text-base">
            Sleek designs, pristine cleanliness, and dynamic power. Choose your ideal ride for airport transfers, business trips, or high-profile events.
          </p>
        </div>

        {/* Categories Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded text-xs uppercase tracking-widest font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/10"
                  : "bg-[#151515] text-gray-400 hover:text-white border border-gray-800"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Vehicles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFleet.map((vehicle: Vehicle) => (
            <div
              key={vehicle.id}
              className="flex flex-col bg-[#151515] rounded overflow-hidden border border-gray-800 hover:border-[#D4AF37]/40 transition-all duration-300 group"
            >
              {/* Image with overlay tag */}
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-950">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                {/* Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#151515]/80 via-transparent to-black/30" />
                {/* Category Badge */}
                <span className="absolute top-4 left-4 px-3 py-1 bg-black/80 text-[#D4AF37] border border-[#D4AF37]/30 rounded text-[10px] uppercase font-semibold tracking-widest">
                  {vehicle.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-serif font-bold text-white mb-2 group-hover:text-[#D4AF37] transition-colors duration-300">
                    {vehicle.name}
                  </h3>
                  {/* Price */}
                  <p className="text-[#D4AF37] text-sm font-sans font-semibold tracking-wider mb-4">
                    {vehicle.price}
                  </p>
                  
                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    {vehicle.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-center space-x-2 text-xs text-gray-400">
                        <Check className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Booking Button */}
                <a
                  href={getVehicleBookingWhatsAppUrl(vehicle.name, vehicle.category)}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 rounded text-center bg-transparent group-hover:bg-[#D4AF37] text-[#D4AF37] group-hover:text-black border border-[#D4AF37]/40 group-hover:border-[#D4AF37] font-semibold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center space-x-2"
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
  );
}
