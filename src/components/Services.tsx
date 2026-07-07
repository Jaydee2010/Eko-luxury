import { Car, Plane, Users, Briefcase, Home, Check } from "lucide-react";

export default function Services() {
  const serviceCards = [
    {
      title: "Luxury Car Rentals",
      desc: "An elite collection of modern, fully air-conditioned vehicles including high-end executive sedans, spacious luxury SUVs, and exotic wedding options.",
      icon: <Car className="w-8 h-8 text-[#D4AF37]" />,
      tags: ["Daily Rentals", "Weekly Rentals", "Monthly Rentals", "Luxury Cars", "Executive Sedans", "SUVs"]
    },
    {
      title: "Airport Transfers",
      desc: "Worry-free pickup and drop-off at Murtala Muhammed International Airport (MMIA). Our chauffeurs track your flight in real-time to ensure absolute punctuality.",
      icon: <Plane className="w-8 h-8 text-[#D4AF37]" />,
      tags: ["Real-time Tracking", "Meet & Greet", "MMIA Airport Pickup", "Drop-off Services", "24/7 Service"]
    },
    {
      title: "Chauffeur Services",
      desc: "Travel safely with our professional, certified, and vetted drivers. Highly trained for luxury transit, weddings, executive delegations, and high-security details.",
      icon: <Users className="w-8 h-8 text-[#D4AF37]" />,
      tags: ["Vetted Drivers", "Wedding Escorts", "VIP Transports", "Corporate Events", "Discreet & Reliable"]
    },
    {
      title: "Corporate Car Hire",
      desc: "Strategic corporate logistical solutions. Secure premium, multi-vehicle fleets for executives, visiting investors, and commercial summits with simple corporate billing.",
      icon: <Briefcase className="w-8 h-8 text-[#D4AF37]" />,
      tags: ["Business Trips", "Diplomatic Support", "Daily Board Transport", "Monthly Corporate Leases"]
    },
    {
      title: "Service Apartments",
      desc: "Stunning, fully furnished luxury flats and suites located in highly secure premium neighborhoods. Engineered with continuous power and super-fast Wi-Fi.",
      icon: <Home className="w-8 h-8 text-[#D4AF37]" />,
      tags: ["Daily Stay", "Weekly Stay", "Monthly Stay", "Business Travel", "Vacation Lodging", "Full Kitchens"]
    }
  ];

  return (
    <section id="services" className="py-24 bg-[#0F0F0F] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] font-sans font-medium text-[#D4AF37]">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold text-white">
            Premium Services Tailored for You
          </h2>
          <div className="w-20 h-[2px] bg-[#D4AF37] mx-auto" />
          <p className="text-gray-400 font-sans font-light text-sm sm:text-base">
            Whether navigating the vibrant business roads of Lagos or looking for a tranquil haven to call home during your stay, we offer end-to-end bespoke solutions.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceCards.map((service, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between p-8 rounded bg-[#151515] border border-gray-800 hover:border-[#D4AF37]/30 transition-all duration-300 transform hover:-translate-y-1 relative overflow-hidden group"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-transparent to-transparent group-hover:via-[#D4AF37] transition-all duration-500" />
              
              <div>
                <div className="p-4 bg-[#0B0B0B] rounded w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-semibold text-white mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-400 font-sans font-light text-xs sm:text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>
              </div>

              {/* Tags/Features Sub-Grid */}
              <div className="border-t border-gray-800 pt-6 mt-6">
                <h4 className="text-[11px] font-sans uppercase tracking-[0.15em] text-[#D4AF37] font-medium mb-3">
                  Key Deliverables:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-2.5 py-1 text-[10px] sm:text-xs bg-[#0B0B0B] text-gray-300 border border-gray-800 rounded flex items-center space-x-1"
                    >
                      <Check className="w-3 h-3 text-[#D4AF37]" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Quick Booking Call to Action */}
        <div className="mt-16 text-center">
          <p className="text-gray-400 text-sm font-sans mb-4">
            Need a custom package combined with both luxury rides and suites?
          </p>
          <a
            href="#booking-section"
            className="inline-flex items-center space-x-2 text-[#D4AF37] hover:text-white transition-colors duration-300 text-sm font-semibold tracking-widest uppercase border-b border-[#D4AF37] pb-1 hover:border-white"
          >
            <span>Proceed to Booking System</span>
            <span>&rarr;</span>
          </a>
        </div>

      </div>
    </section>
  );
}
