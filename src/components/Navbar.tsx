import React, { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { getGeneralWhatsAppUrl } from "../utils";

interface NavbarProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

export default function Navbar({ currentView, onViewChange }: NavbarProps) {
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
    { name: "Rent a Car", view: "home", href: "#home" },
    { name: "Short Service Apartments", view: "service-apartments", href: "#service-apartments" },
    { name: "About Us", view: "home", isAnchor: true, href: "#about" },
    { name: "Contact", view: "home", isAnchor: true, href: "#contact" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, link: typeof navLinks[0]) => {
    e.preventDefault();
    setIsOpen(false);

    if (link.isAnchor) {
      if (currentView !== "home") {
        // Change view to home, and after a brief render delay, scroll to section
        onViewChange("home");
        setTimeout(() => {
          const element = document.getElementById(link.href.substring(1));
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
          }
        }, 150);
      } else {
        const element = document.getElementById(link.href.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
    } else {
      onViewChange(link.view);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "glass-nav py-4 shadow-xl"
          : "bg-[#0B0B0B]/90 backdrop-blur-md border-b border-gray-900 lg:bg-transparent lg:backdrop-blur-none lg:border-none py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => {
              onViewChange("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex flex-col items-start group focus:outline-none text-left cursor-pointer"
          >
            <span className="font-serif text-lg sm:text-2xl font-bold tracking-wider text-white group-hover:text-[#D4AF37] transition-colors duration-300">
              EKO LUXURY
            </span>
            <span className="text-[9px] sm:text-[10px] tracking-[0.25em] text-[#D4AF37] uppercase font-sans font-medium">
              Rides & Apartments
            </span>
          </button>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navLinks.map((link) => {
              // Active class checking
              const isActive = link.isAnchor
                ? currentView === "home" && window.location.hash === link.href
                : currentView === link.view;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`font-sans text-[12px] font-semibold tracking-widest transition-colors duration-300 uppercase ${
                    isActive ? "text-[#D4AF37]" : "text-gray-300 hover:text-[#D4AF37]"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>

          {/* Contact / CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:+2348107837959"
              className="flex items-center space-x-2 text-gray-300 hover:text-[#D4AF37] transition-colors duration-300 text-xs font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>+234 810 783 7959</span>
            </a>
            <button
              onClick={() => {
                onViewChange("home");
                setTimeout(() => {
                  const element = document.getElementById("booking-section");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }, 100);
              }}
              className="px-5 py-2.5 rounded bg-gradient-to-r from-[#D4AF37] to-[#F3D062] hover:from-[#b58d27] hover:to-[#D4AF37] text-black font-semibold text-xs uppercase tracking-widest shadow-lg shadow-[#D4AF37]/10 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
            >
              Book Now
            </button>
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
          {navLinks.map((link) => {
            const isActive = link.isAnchor
              ? currentView === "home" && window.location.hash === link.href
              : currentView === link.view;

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link)}
                className={`font-sans text-xs font-semibold tracking-widest transition-colors duration-300 uppercase py-2 border-b border-gray-800/60 block ${
                  isActive ? "text-[#D4AF37] border-b border-[#D4AF37]" : "text-gray-300 hover:text-[#D4AF37]"
                }`}
              >
                {link.name}
              </a>
            );
          })}
          <a
            href="tel:+2348107837959"
            className="flex items-center space-x-3 text-gray-300 hover:text-[#D4AF37] text-xs font-medium py-2"
          >
            <Phone className="w-4 h-4 text-[#D4AF37]" />
            <span>+234 810 783 7959</span>
          </a>
          <button
            onClick={() => {
              setIsOpen(false);
              onViewChange("home");
              setTimeout(() => {
                const element = document.getElementById("booking-section");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                }
              }, 150);
            }}
            className="w-full text-center py-3 rounded bg-gradient-to-r from-[#D4AF37] to-[#F3D062] text-black font-semibold text-xs uppercase tracking-widest shadow-lg transition-all duration-300 cursor-pointer"
          >
            Book Now
          </button>
        </div>
      </div>
    </nav>
  );
}

