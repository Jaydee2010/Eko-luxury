import { testimonials } from "../data";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[#0F0F0F] border-t border-gray-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] font-sans font-medium text-[#D4AF37]">
            Guest Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold text-white">
            What Our Clients Say
          </h2>
          <div className="w-20 h-[2px] bg-[#D4AF37] mx-auto" />
          <p className="text-gray-400 font-sans font-light text-sm sm:text-base">
            Read real feedback from corporate clients, international travelers, and wedding partners who chose Eko Luxury.
          </p>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((review) => (
            <div
              key={review.id}
              className="p-8 rounded bg-[#151515] border border-gray-800 hover:border-[#D4AF37]/30 transition-all duration-300 relative group flex flex-col justify-between"
            >
              <div>
                {/* Gold Quote Icon in top right */}
                <Quote className="absolute top-6 right-6 w-8 h-8 text-gray-800 group-hover:text-[#D4AF37]/10 transition-colors duration-300" />
                
                {/* Stars */}
                <div className="flex items-center space-x-1 mb-6">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-gray-300 font-sans font-light text-sm leading-relaxed mb-6 italic">
                  "{review.text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="border-t border-gray-800 pt-4 mt-6 flex items-center justify-between">
                <div>
                  <h4 className="font-serif font-bold text-white group-hover:text-[#D4AF37] transition-colors duration-300 text-base">
                    {review.name}
                  </h4>
                  <p className="text-[11px] font-sans text-gray-500 uppercase tracking-wider mt-0.5">
                    {review.role}
                  </p>
                </div>
                {/* Small Badge */}
                <span className="text-[10px] uppercase font-sans tracking-widest text-[#D4AF37] bg-[#D4AF37]/5 px-2 py-0.5 rounded border border-[#D4AF37]/10">
                  Verified
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
