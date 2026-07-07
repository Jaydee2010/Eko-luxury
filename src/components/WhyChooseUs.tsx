import { whyChooseUs } from "../data";
import { Clock, Zap, ShieldCheck, User, Sparkles, Coins, Heart, Award } from "lucide-react";

export default function WhyChooseUs() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Clock": return <Clock className="w-6 h-6 text-[#D4AF37]" />;
      case "Zap": return <Zap className="w-6 h-6 text-[#D4AF37]" />;
      case "ShieldCheck": return <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />;
      case "User": return <User className="w-6 h-6 text-[#D4AF37]" />;
      case "Sparkles": return <Sparkles className="w-6 h-6 text-[#D4AF37]" />;
      case "Coins": return <Coins className="w-6 h-6 text-[#D4AF37]" />;
      case "Heart": return <Heart className="w-6 h-6 text-[#D4AF37]" />;
      case "Award": return <Award className="w-6 h-6 text-[#D4AF37]" />;
      default: return <Sparkles className="w-6 h-6 text-[#D4AF37]" />;
    }
  };

  return (
    <section className="py-24 bg-[#0B0B0B] border-t border-gray-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] font-sans font-medium text-[#D4AF37]">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold text-white">
            Uncompromising Standards
          </h2>
          <div className="w-20 h-[2px] bg-[#D4AF37] mx-auto" />
          <p className="text-gray-400 font-sans font-light text-sm sm:text-base">
            We merge luxury rentals and first-class lodgings with outstanding customer support and continuous availability.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseUs.map((benefit, idx) => (
            <div
              key={idx}
              className="p-6 rounded bg-[#151515] border border-gray-800 hover:border-[#D4AF37]/30 transition-all duration-300 group"
            >
              <div className="p-3 bg-black rounded w-fit mb-4 group-hover:bg-[#D4AF37]/10 transition-colors duration-300">
                {getIcon(benefit.icon)}
              </div>
              <h3 className="text-lg font-serif font-bold text-white mb-2 group-hover:text-[#D4AF37] transition-colors duration-300">
                {benefit.title}
              </h3>
              <p className="text-xs text-gray-400 font-sans leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
