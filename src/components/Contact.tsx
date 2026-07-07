import { MapPin, Phone, Clock, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#0F0F0F] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] font-sans font-medium text-[#D4AF37]">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold text-white">
            Contact Our Executive Desk
          </h2>
          <div className="w-20 h-[2px] bg-[#D4AF37] mx-auto" />
          <p className="text-gray-400 font-sans font-light text-sm sm:text-base">
            Located conveniently beside the international airport exit in Ikeja, our offices and showrooms are accessible 24 hours a day.
          </p>
        </div>

        {/* Contact Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left: Contact Details Card (lg:col-span-5) */}
          <div className="lg:col-span-5 bg-[#151515] p-8 rounded border border-gray-800 hover:border-[#D4AF37]/20 transition-all duration-300 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-serif font-semibold text-white">
                Eko Luxury Rides & Service Apartments Limited
              </h3>
              <p className="text-xs text-gray-400 font-sans leading-relaxed">
                Reach out to us at any time. Our logistics coordinators and apartment managers operate on a continuous 24-hour shift schedule to ensure professional, immediate assistance.
              </p>
            </div>

            {/* Coordinates list */}
            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-black rounded text-[#D4AF37] border border-[#D4AF37]/10 flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-white text-sm uppercase tracking-wider">Office Address</h4>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed font-sans">
                    254 Agege Motor Road, Poatson House, By Airport Exit, National Bus Stop, Ikeja, Lagos 102214, Nigeria.
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-black rounded text-[#D4AF37] border border-[#D4AF37]/10 flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-white text-sm uppercase tracking-wider">Phone Number</h4>
                  <a href="tel:+2348107837959" className="text-xs text-[#D4AF37] hover:text-white mt-1 block font-sans font-medium transition-colors">
                    +234 810 783 7959
                  </a>
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-black rounded text-[#D4AF37] border border-[#D4AF37]/10 flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-white text-sm uppercase tracking-wider">Business Hours</h4>
                  <p className="text-xs text-gray-400 mt-1 font-sans">
                    Open 24 Hours / 7 Days a week
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-black rounded text-[#D4AF37] border border-[#D4AF37]/10 flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-white text-sm uppercase tracking-wider">Corporate Email</h4>
                  <a href="mailto:info@ekoluxuryrides.com" className="text-xs text-gray-400 hover:text-[#D4AF37] mt-1 block font-sans transition-colors">
                    info@ekoluxuryrides.com
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Note */}
            <div className="border-t border-gray-800 pt-6 mt-6">
              <span className="text-[10px] uppercase font-sans tracking-[0.2em] text-[#D4AF37]">
                Airport Proximity Benefit
              </span>
              <p className="text-[11px] text-gray-500 mt-1 font-sans">
                Our main office is strategically situated at the airport exit, allowing us to greet you immediately upon landing.
              </p>
            </div>
          </div>

          {/* Right: Interactive Maps Iframe (lg:col-span-7) */}
          <div className="lg:col-span-7 rounded overflow-hidden border border-gray-800 bg-[#151515] relative min-h-[400px]">
            {/* Embedded map pointing to the address in Lagos */}
            <iframe
              title="Eko Luxury Office Location Map"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              src="https://maps.google.com/maps?q=254%20Agege%20Motor%20Road,%20Poatson%20House,%20Ikeja,%20Lagos,%20Nigeria&t=&z=16&ie=UTF8&iwloc=&output=embed"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale invert contrast-[1.1]"
            ></iframe>
          </div>

        </div>

      </div>
    </section>
  );
}
