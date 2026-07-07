import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { getGeneralWhatsAppUrl } from "../utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Fleet", href: "#fleet" },
    { name: "Apartments", href: "#apartments" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "glass-nav py-4 shadow-xl"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex flex-col items-start group">
            <span className="font-serif text-lg sm:text-2xl font-bold tracking-wider text-white group-hover:text-[#D4AF37] transition-colors duration-300">
              EKO LUXURY
            </span>
            <span className="text-[9px] sm:text-[10px] tracking-[0.25em] text-[#D4AF37] uppercase font-sans font-medium">
              Rides & Apartments
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-sans text-[13px] font-medium tracking-wider text-gray-300 hover:text-[#D4AF37] transition-colors duration-300 uppercase"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Contact / CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:+2348107837959"
              className="flex items-center space-x-2 text-gray-300 hover:text-[#D4AF37] transition-colors duration-300 text-sm font-medium"
            >
              <Phone className="w-4 h-4 text-[#D4AF37]" />
              <span>+234 810 783 7959</span>
            </a>
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 rounded bg-gradient-to-r from-[#D4AF37] to-[#F3D062] hover:from-[#b58d27] hover:to-[#D4AF37] text-black font-semibold text-xs uppercase tracking-widest shadow-lg shadow-[#D4AF37]/10 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Book Now
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-[#D4AF37] focus:outline-none p-2"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`lg:hidden fixed inset-y-0 right-0 max-w-xs w-full glass-panel z-50 p-6 shadow-2xl transition-transform duration-300 transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex flex-col">
            <span className="font-serif text-xl font-bold tracking-wider text-white">
              EKO LUXURY
            </span>
            <span className="text-[10px] tracking-widest text-[#D4AF37] uppercase">
              Rides & Apartments
            </span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-300 hover:text-[#D4AF37] p-2"
            aria-label="Close Menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex flex-col space-y-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="font-sans text-sm font-semibold tracking-widest text-gray-300 hover:text-[#D4AF37] transition-colors duration-300 uppercase py-2 border-b border-gray-800"
            >
              {link.name}
            </a>
          ))}
          <a
            href="tel:+2348107837959"
            className="flex items-center space-x-3 text-gray-300 hover:text-[#D4AF37] text-sm font-medium py-2"
          >
            <Phone className="w-5 h-5 text-[#D4AF37]" />
            <span>+234 810 783 7959</span>
          </a>
          <a
            href={getGeneralWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            onClick={() => setIsOpen(false)}
            className="w-full text-center py-3 rounded bg-gradient-to-r from-[#D4AF37] to-[#F3D062] text-black font-semibold text-xs uppercase tracking-widest shadow-lg transition-colors duration-300 block"
          >
            Book via WhatsApp
          </a>
        </div>
      </div>
    </nav>
  );
}
