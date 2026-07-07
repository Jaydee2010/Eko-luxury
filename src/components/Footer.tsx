import { Facebook, Twitter, Instagram, Linkedin, ArrowUp, Compass } from "lucide-react";
import { getGeneralWhatsAppUrl } from "../utils";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const servicesLinks = [
    { name: "Luxury Car Rentals", href: "#services" },
    { name: "Airport Transfers", href: "#services" },
    { name: "Chauffeur Services", href: "#services" },
    { name: "Corporate Car Hire", href: "#services" },
    { name: "Service Apartments", href: "#services" },
  ];

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Our Fleet", href: "#fleet" },
    { name: "Serviced Apartments", href: "#apartments" },
    { name: "Booking Center", href: "#booking-section" },
    { name: "Testimonials", href: "#testimonials" },
  ];

  return (
    <footer className="bg-[#0B0B0B] border-t border-gray-900 pt-20 pb-8 text-gray-400 relative overflow-hidden">
      
      {/* Scroll to Top Button inside footer */}
      <div className="absolute top-0 right-1/2 transform translate-x-1/2 -translate-y-1/2">
        <button
          onClick={handleScrollToTop}
          className="p-3.5 rounded-full bg-[#151515] hover:bg-[#D4AF37] text-white hover:text-black border border-gray-800 hover:border-[#D4AF37] transition-all duration-300 shadow-2xl focus:outline-none cursor-pointer"
          aria-label="Scroll to Top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-gray-900">
          
          {/* Column 1: Brand & About (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold tracking-wider text-white">
                EKO LUXURY
              </span>
              <span className="text-[10px] tracking-[0.25em] text-[#D4AF37] uppercase font-sans font-medium">
                Rides & Service Apartments
              </span>
            </div>
            <p className="text-xs sm:text-sm text-gray-400 font-sans font-light leading-relaxed">
              Nigeria's benchmark for elite transportation and premium accommodation. Offering executive-class G-Wagons, S-Class sedans, and high-end residential suites, all supported by round-the-clock administrative logistics in Ikeja, Lagos.
            </p>
            {/* Social icons */}
            <div className="flex items-center space-x-3.5">
              <a href="#" className="p-2 rounded bg-[#151515] hover:bg-[#D4AF37] text-white hover:text-black border border-gray-800 transition-colors duration-300" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded bg-[#151515] hover:bg-[#D4AF37] text-white hover:text-black border border-gray-800 transition-colors duration-300" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded bg-[#151515] hover:bg-[#D4AF37] text-white hover:text-black border border-gray-800 transition-colors duration-300" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded bg-[#151515] hover:bg-[#D4AF37] text-white hover:text-black border border-gray-800 transition-colors duration-300" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-6 lg:pl-4">
            <h4 className="font-serif font-semibold text-white uppercase tracking-wider text-sm border-l-2 border-[#D4AF37] pl-3">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-xs sm:text-sm text-gray-400 hover:text-[#D4AF37] transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="font-serif font-semibold text-white uppercase tracking-wider text-sm border-l-2 border-[#D4AF37] pl-3">
              Our Services
            </h4>
            <ul className="space-y-3">
              {servicesLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-xs sm:text-sm text-gray-400 hover:text-[#D4AF37] transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Location (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="font-serif font-semibold text-white uppercase tracking-wider text-sm border-l-2 border-[#D4AF37] pl-3">
              Headquarters
            </h4>
            <div className="space-y-4 text-xs sm:text-sm font-sans font-light leading-relaxed">
              <p className="text-gray-400">
                📍 254 Agege Motor Road, Poatson House, By Airport Exit, National Bus Stop, Ikeja, Lagos, Nigeria.
              </p>
              <p className="text-gray-400">
                📞 <a href="tel:+2348107837959" className="text-[#D4AF37] hover:underline font-medium">+234 810 783 7959</a>
              </p>
              <p className="text-gray-400">
                🕒 <span className="text-[#D4AF37] font-medium">Open 24 Hours / 7 Days</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] sm:text-xs">
          <p className="text-gray-500 font-sans text-center sm:text-left mb-4 sm:mb-0">
            © 2026 Eko Luxury Rides & Service Apartments Limited. All Rights Reserved.
          </p>
          <div className="flex space-x-6 text-gray-500 font-sans font-light">
            <a href="#" className="hover:text-[#D4AF37] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors">Terms of Service</a>
            <a href={getGeneralWhatsAppUrl()} target="_blank" rel="noreferrer" className="hover:text-[#D4AF37] transition-colors">Support Desk</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
