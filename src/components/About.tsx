import { Shield, Sparkles, Clock, Heart, Award, CheckCircle2 } from "lucide-react";

export default function About() {
  const highlights = [
    {
      title: "Comfort",
      desc: "Plush, well-appointed interiors in both our premium fleet and serviced suites.",
      icon: <Sparkles className="w-6 h-6 text-[#D4AF37]" />,
    },
    {
      title: "Luxury",
      desc: "An elite experience customized to represent your standards of prestige.",
      icon: <Award className="w-6 h-6 text-[#D4AF37]" />,
    },
    {
      title: "Safety",
      desc: "Fully tracked logistics, verified expert drivers, and secured residential estates.",
      icon: <Shield className="w-6 h-6 text-[#D4AF37]" />,
    },
    {
      title: "Professionalism",
      desc: "Exceptional hospitality from our administrative support team to our chauffeur staff.",
      icon: <CheckCircle2 className="w-6 h-6 text-[#D4AF37]" />,
    },
    {
      title: "Fast Response",
      desc: "Instant booking verification and round-the-clock client support desk.",
      icon: <Clock className="w-6 h-6 text-[#D4AF37]" />,
    },
    {
      title: "Customer Satisfaction",
      desc: "We prioritize your travel comfort above all else, keeping client relations exceptional.",
      icon: <Heart className="w-6 h-6 text-[#D4AF37]" />,
    },
  ];

  return (
    <section id="about" className="py-24 bg-[#0B0B0B] border-t border-gray-900 relative overflow-hidden">
      {/* Subtle decorative background gradients */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-white/3 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Headline & Text */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs uppercase tracking-[0.3em] font-sans font-medium text-[#D4AF37]">
              Welcome to Eko Luxury
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold tracking-tight leading-tight text-white">
              We Define Premium Mobility & Luxury Living in Lagos
            </h2>
            <div className="w-20 h-[2px] bg-[#D4AF37]" />
            <p className="text-gray-300 font-sans font-light leading-relaxed">
              Eko Luxury Rides & Service Apartments Limited offers executive class car rentals and high-end, fully furnished serviced apartments. Strategically structured to support corporate leaders, tourists, families, and diplomats, we fuse uncompromised safety, extreme comfort, and exceptional customer satisfaction into one cohesive experience.
            </p>
            <p className="text-gray-400 font-sans font-light leading-relaxed text-sm">
              Headquartered beside the Lagos airport exit in Ikeja, our around-the-clock service guarantees that whether you land in the middle of the night or require VIP logistics at dawn, a luxury vehicle or pristine penthouse stands ready for you.
            </p>

            {/* Affordable Premium Badge */}
            <div className="p-4 rounded border border-dashed border-[#D4AF37]/30 bg-[#D4AF37]/5 flex items-start space-x-3 mt-8">
              <span className="text-xl">⭐</span>
              <div>
                <h4 className="font-serif font-medium text-[#D4AF37] text-sm">Affordable Premium Service</h4>
                <p className="text-xs text-gray-400 mt-1">We maintain the highest global hospitality standards while offering competitive local pricing designed for extended luxury stays and rentals.</p>
              </div>
            </div>
          </div>

          {/* Right: Core Pillars Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded glass-panel hover:border-[#D4AF37]/40 transition-all duration-300 transform hover:-translate-y-1 group"
              >
                <div className="p-3 bg-white/5 rounded w-fit mb-4 group-hover:bg-[#D4AF37]/10 transition-colors duration-300">
                  {item.icon}
                </div>
                <h3 className="text-lg font-serif font-semibold text-white mb-2 group-hover:text-[#D4AF37] transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-400 font-sans leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
