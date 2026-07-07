import { useState, FormEvent } from "react";
import { generateFormWhatsAppUrl } from "../utils";
import { Send, Calendar, MapPin, User, Mail, Phone, ArrowRight } from "lucide-react";

export default function BookingForm() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [serviceNeeded, setServiceNeeded] = useState("Luxury Car Rental");
  
  // Car booking specifics
  const [pickupLocation, setPickupLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  
  // Apartment booking specifics
  const [apartmentCheckIn, setApartmentCheckIn] = useState("");
  const [apartmentCheckOut, setApartmentCheckOut] = useState("");
  
  // Message
  const [additionalMessage, setAdditionalMessage] = useState("");

  const showCarFields = serviceNeeded === "Luxury Car Rental" || 
                        serviceNeeded === "Both (Luxury Car & Apartment)" || 
                        serviceNeeded === "Airport Transfer" || 
                        serviceNeeded === "Chauffeur Service";

  const showApartmentFields = serviceNeeded === "Service Apartment Stay" || 
                              serviceNeeded === "Both (Luxury Car & Apartment)";

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone || !email || !serviceNeeded) {
      alert("Please fill in all required fields (Name, Phone, Email, and Service Needed).");
      return;
    }

    const bookingUrl = generateFormWhatsAppUrl({
      fullName,
      phone,
      email,
      serviceNeeded,
      pickupLocation: showCarFields ? pickupLocation : undefined,
      pickupDate: showCarFields ? pickupDate : undefined,
      returnDate: showCarFields ? returnDate : undefined,
      apartmentCheckIn: showApartmentFields ? apartmentCheckIn : undefined,
      apartmentCheckOut: showApartmentFields ? apartmentCheckOut : undefined,
      additionalMessage: additionalMessage || undefined
    });

    window.open(bookingUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="booking-section" className="py-24 bg-[#0B0B0B] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] font-sans font-medium text-[#D4AF37]">
            Reservations
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-white">
            Book Your Prestige Experience
          </h2>
          <div className="w-20 h-[2px] bg-[#D4AF37] mx-auto" />
          <p className="text-gray-400 font-sans font-light text-xs sm:text-sm">
            Fill in your preferred coordinates, and we will automatically format your request to chat with our Reservation Desk directly on WhatsApp.
          </p>
        </div>

        {/* Dynamic Form Card */}
        <div className="p-6 sm:p-10 rounded glass-panel border border-gray-800 shadow-2xl relative overflow-hidden">
          {/* Subtle gold decoration */}
          <div className="absolute top-0 left-0 w-2 h-full bg-[#D4AF37]" />
          
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Core Client Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-widest font-sans font-medium text-[#D4AF37]">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    required
                    placeholder="Enter your first and last name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-[#151515] border border-gray-800 focus:border-[#D4AF37] rounded pl-10 pr-4 py-3 text-sm text-white focus:outline-none transition-colors duration-300 font-sans"
                  />
                </div>
              </div>

              {/* Phone Number */}
              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-widest font-sans font-medium text-[#D4AF37]">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +234 810 783 7959"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#151515] border border-gray-800 focus:border-[#D4AF37] rounded pl-10 pr-4 py-3 text-sm text-white focus:outline-none transition-colors duration-300 font-sans"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-widest font-sans font-medium text-[#D4AF37]">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="email"
                    required
                    placeholder="e.g. client@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#151515] border border-gray-800 focus:border-[#D4AF37] rounded pl-10 pr-4 py-3 text-sm text-white focus:outline-none transition-colors duration-300 font-sans"
                  />
                </div>
              </div>

              {/* Service Selection */}
              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-widest font-sans font-medium text-[#D4AF37]">
                  Service Needed <span className="text-red-500">*</span>
                </label>
                <select
                  value={serviceNeeded}
                  onChange={(e) => setServiceNeeded(e.target.value)}
                  className="w-full bg-[#151515] border border-gray-800 focus:border-[#D4AF37] rounded px-4 py-3 text-sm text-white focus:outline-none transition-colors duration-300 font-sans"
                >
                  <option value="Luxury Car Rental">Luxury Car Rental</option>
                  <option value="Service Apartment Stay">Service Apartment Stay</option>
                  <option value="Both (Luxury Car & Apartment)">Both (Luxury Car & Apartment)</option>
                  <option value="Airport Transfer">Airport Transfer</option>
                  <option value="Chauffeur Service">Chauffeur Service</option>
                </select>
              </div>
            </div>

            {/* Dynamic Transit/Car Fields */}
            {showCarFields && (
              <div className="border-t border-gray-800 pt-6 space-y-4">
                <h4 className="font-serif font-semibold text-white text-lg">
                  Transportation Requirements
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Pickup Location */}
                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-widest font-sans font-medium text-gray-400">
                      Pickup Location
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        type="text"
                        placeholder="e.g. Airport, Ikeja hotel, etc."
                        value={pickupLocation}
                        onChange={(e) => setPickupLocation(e.target.value)}
                        className="w-full bg-[#151515] border border-gray-800 focus:border-[#D4AF37] rounded pl-10 pr-4 py-3 text-sm text-white focus:outline-none transition-colors duration-300 font-sans"
                      />
                    </div>
                  </div>

                  {/* Pickup Date */}
                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-widest font-sans font-medium text-gray-400">
                      Pickup Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        type="date"
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        className="w-full bg-[#151515] border border-gray-800 focus:border-[#D4AF37] rounded pl-10 pr-4 py-3 text-sm text-white focus:outline-none transition-colors duration-300 font-sans"
                      />
                    </div>
                  </div>

                  {/* Return Date */}
                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-widest font-sans font-medium text-gray-400">
                      Return Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        type="date"
                        value={returnDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        className="w-full bg-[#151515] border border-gray-800 focus:border-[#D4AF37] rounded pl-10 pr-4 py-3 text-sm text-white focus:outline-none transition-colors duration-300 font-sans"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Dynamic Apartment Fields */}
            {showApartmentFields && (
              <div className="border-t border-gray-800 pt-6 space-y-4">
                <h4 className="font-serif font-semibold text-white text-lg">
                  Apartment Lodging Requirements
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Check-in Date */}
                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-widest font-sans font-medium text-gray-400">
                      Apartment Check-In Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        type="date"
                        value={apartmentCheckIn}
                        onChange={(e) => setApartmentCheckIn(e.target.value)}
                        className="w-full bg-[#151515] border border-gray-800 focus:border-[#D4AF37] rounded pl-10 pr-4 py-3 text-sm text-white focus:outline-none transition-colors duration-300 font-sans"
                      />
                    </div>
                  </div>

                  {/* Check-out Date */}
                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-widest font-sans font-medium text-gray-400">
                      Apartment Check-Out Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        type="date"
                        value={apartmentCheckOut}
                        onChange={(e) => setApartmentCheckOut(e.target.value)}
                        className="w-full bg-[#151515] border border-gray-800 focus:border-[#D4AF37] rounded pl-10 pr-4 py-3 text-sm text-white focus:outline-none transition-colors duration-300 font-sans"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Additional Message */}
            <div className="border-t border-gray-800 pt-6 space-y-2">
              <label className="block text-xs uppercase tracking-widest font-sans font-medium text-gray-400">
                Additional Message / Special Request
              </label>
              <textarea
                rows={4}
                placeholder="Share any special preferences (e.g., favorite car model, airport flight number, preferred check-in hours, extra single beds, family occupants, security details needed)"
                value={additionalMessage}
                onChange={(e) => setAdditionalMessage(e.target.value)}
                className="w-full bg-[#151515] border border-gray-800 focus:border-[#D4AF37] rounded p-4 text-sm text-white focus:outline-none transition-colors duration-300 font-sans"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full py-4 rounded bg-gradient-to-r from-[#D4AF37] to-[#F3D062] hover:from-[#b58d27] hover:to-[#D4AF37] text-black font-semibold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center space-x-2.5 shadow-xl shadow-[#D4AF37]/10"
              >
                <Send className="w-4 h-4" />
                <span>Submit and Format for WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-center text-[10px] sm:text-xs text-gray-500 font-sans mt-3">
                No upfront credit card required. Clicking submit formats your details and opens your WhatsApp app to establish immediate direct confirmation with our agent.
              </p>
            </div>
          </form>
        </div>

      </div>
    </section>
  );
}
