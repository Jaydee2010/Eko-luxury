import { MessageSquare, Phone } from "lucide-react";
import { getGeneralWhatsAppUrl } from "../utils";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-3.5 items-end pointer-events-none">
      
      {/* Call Floating Button */}
      <a
        href="tel:+2348107837959"
        className="pointer-events-auto w-12 h-12 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3D062] hover:scale-110 active:scale-95 text-black flex items-center justify-center shadow-2xl transition-all duration-300 group relative"
        title="Call Eko Luxury Rides"
      >
        <Phone className="w-5 h-5 fill-current" />
        
        {/* Tooltip */}
        <span className="absolute right-14 bg-black/90 border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] uppercase tracking-widest font-semibold px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
          Call +234 810 783 7959
        </span>
      </a>

      {/* WhatsApp Floating Button */}
      <a
        href={getGeneralWhatsAppUrl()}
        target="_blank"
        rel="noreferrer"
        className="pointer-events-auto w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20ba5a] hover:scale-110 active:scale-95 text-white flex items-center justify-center shadow-2xl transition-all duration-300 group relative"
        title="Chat on WhatsApp"
      >
        {/* Animated outer ring for attention */}
        <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping -z-10" />
        
        <MessageSquare className="w-6 h-6 fill-current" />

        {/* Tooltip */}
        <span className="absolute right-16 bg-black/90 border border-emerald-500/20 text-emerald-400 text-[10px] uppercase tracking-widest font-semibold px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
          WhatsApp Chat (24/7)
        </span>
      </a>

    </div>
  );
}
