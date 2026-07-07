export interface Vehicle {
  id: string;
  name: string;
  category: "Executive Sedans" | "SUVs" | "Luxury Vans" | "Wedding Cars";
  image: string;
  price: string;
  features: string[];
}

export interface Apartment {
  id: string;
  name: string;
  type: string;
  image: string;
  price: string;
  bedrooms: number;
  bathrooms: number;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
}

export const services: Service[] = [
  {
    id: "luxury-car-rentals",
    title: "Luxury Car Rentals",
    description: "Unmatched mobility with premium class models. Choose daily, weekly, or monthly luxury rental plans designed around your schedule.",
    iconName: "Car",
    features: ["Daily Rentals", "Weekly Rentals", "Monthly Rentals", "Premium Fleet Options"]
  },
  {
    id: "airport-transfers",
    title: "Airport Transfers",
    description: "Punctual, seamless, and completely stress-free pickup and drop-off services at Murtala Muhammed International Airport (MMIA).",
    iconName: "PlaneTakeoff",
    features: ["Flight Tracking", "Meet & Greet Service", "Luggage Assistance", "24/7 Availability"]
  },
  {
    id: "chauffeur-services",
    title: "Chauffeur Services",
    description: "Sit back and relax. Professional, vetted, and highly experienced drivers tailored for executives, weddings, VIP events, and corporate roadshows.",
    iconName: "UserCheck",
    features: ["Discreet Professional Drivers", "Bilingual Chauffeurs", "Route Optimization", "VIP Treatment"]
  },
  {
    id: "corporate-car-hire",
    title: "Corporate Car Hire",
    description: "Bespoke transport networks for corporate organizations, business executives, and visiting international delegations.",
    iconName: "Briefcase",
    features: ["Corporate Billing Plans", "Dedicated Account Managers", "Multi-Vehicle Coordination", "Executive Sedans & SUVs"]
  },
  {
    id: "service-apartments",
    title: "Service Apartments",
    description: "Luxury, fully furnished, and secured serviced apartments in premium Lagos locations for corporate travelers and tourists.",
    iconName: "Home",
    features: ["Daily / Weekly / Monthly Stay", "Business Trip Accommodations", "Vacation Stays", "24/7 Security & Power"]
  }
];

export const fleet: Vehicle[] = [
  {
    id: "merc-s-class",
    name: "Mercedes-Benz S-Class",
    category: "Executive Sedans",
    image: "/src/assets/images/eko_luxury_fleet_1783422967593.jpg", // Pre-generated black sedan
    price: "From ₦250,000 / Day",
    features: ["Chauffeur Driven", "Rear-Seat Executive Pack", "Panoramic Sunroof", "Ambient Lighting"]
  },
  {
    id: "bmw-7-series",
    name: "BMW 7 Series",
    category: "Executive Sedans",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=1200",
    price: "From ₦240,000 / Day",
    features: ["Interactive Infotainment", "Premium Sound System", "Whisper-Quiet Cabin", "Climate Control"]
  },
  {
    id: "range-rover-auto",
    name: "Range Rover Autobiography",
    category: "SUVs",
    image: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&q=80&w=1200",
    price: "From ₦350,000 / Day",
    features: ["All-Terrain Capability", "Commanding View", "Heated/Cooled Seats", "Extra-Legroom Cabin"]
  },
  {
    id: "merc-g-wagon",
    name: "Mercedes-Benz G-Wagon G63",
    category: "SUVs",
    image: "/src/assets/images/eko_hero_cinematic_1783422951019.jpg", // Pre-generated G-Wagon asset
    price: "From ₦400,000 / Day",
    features: ["AMG V8 Biturbo", "Iconic Brutalist Aesthetic", "High-Security Build", "Prestige Road Presence"]
  },
  {
    id: "merc-sprinter-exec",
    name: "Mercedes-Benz Sprinter VIP",
    category: "Luxury Vans",
    image: "https://images.unsplash.com/photo-1532581291347-9c39cf10a73c?auto=format&fit=crop&q=80&w=1200",
    price: "From ₦300,000 / Day",
    features: ["9 Executive Captain Chairs", "Smart TV & Wi-Fi", "Private partition", "Mini Bar Setup"]
  },
  {
    id: "rolls-royce-ghost",
    name: "Rolls-Royce Ghost",
    category: "Wedding Cars",
    image: "https://images.unsplash.com/photo-1632245889029-e406faaa34cd?auto=format&fit=crop&q=80&w=1200",
    price: "From ₦1,200,000 / Day",
    features: ["Starlight Headliner", "Coach Doors", "Unmatched Opulence", "The Ultimate Statement"]
  }
];

export const apartments: Apartment[] = [
  {
    id: "royal-exec-suite",
    name: "Royal Executive Suite",
    type: "1-Bedroom Luxury Serviced Apartment",
    image: "/src/assets/images/eko_apartment_luxury_1783422983094.jpg", // Pre-generated apartment interior
    price: "From ₦120,000 / Night",
    bedrooms: 1,
    bathrooms: 1,
    features: ["Spacious Bedroom", "Modern Kitchen", "Air Conditioning", "High-Speed Wi-Fi", "Smart TV", "24/7 Electricity", "Security", "Free Parking"]
  },
  {
    id: "golden-horizon-penthouse",
    name: "Golden Horizon Penthouse",
    type: "3-Bedroom Serviced Duplex",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1200",
    price: "From ₦250,000 / Night",
    bedrooms: 3,
    bathrooms: 3,
    features: ["Spacious Bedrooms", "Modern Kitchen", "Air Conditioning", "High-Speed Wi-Fi", "Smart TV", "24/7 Electricity", "Security", "Free Parking", "Private Balcony", "Lounge Area"]
  },
  {
    id: "signature-club-duplex",
    name: "Signature Club Duplex",
    type: "2-Bedroom Executive Apartment",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1200",
    price: "From ₦180,000 / Night",
    bedrooms: 2,
    bathrooms: 2,
    features: ["Spacious Bedrooms", "Modern Kitchen", "Air Conditioning", "High-Speed Wi-Fi", "Smart TV", "24/7 Electricity", "Security", "Free Parking", "Dedicated Work Desk"]
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "rev-1",
    name: "IUMA STUDIES",
    role: "Verified Corporate client",
    rating: 5,
    text: "I like their fast response and very good service. Their cars are cozy and reliable. Keep up the good work."
  },
  {
    id: "rev-2",
    name: "Mikel Oseni",
    role: "Executive Traveler",
    rating: 5,
    text: "I love their fast response, excellent service, and respect for clients. Very experienced in all areas."
  },
  {
    id: "rev-3",
    name: "Joseph Ezeala",
    role: "International Guest",
    rating: 5,
    text: "Fantastic stay! The apartment was spotless, the staff were lovely, and the luxury ride service was seamless. Everything went perfectly."
  }
];

export const whyChooseUs = [
  {
    title: "Open 24 Hours",
    description: "Our dedicated support team and drivers are available around the clock to assist you.",
    icon: "Clock"
  },
  {
    title: "Fast Response",
    description: "Get instant assistance and seamless booking validations in minutes on WhatsApp or Phone.",
    icon: "Zap"
  },
  {
    title: "Reliable Luxury Vehicles",
    description: "Every car in our fleet is perfectly maintained, spotless, and fully air-conditioned.",
    icon: "ShieldCheck"
  },
  {
    title: "Professional Drivers",
    description: "Vetted, discreet, and highly experienced chauffeurs who prioritize your safety.",
    icon: "User"
  },
  {
    title: "Luxury Experience",
    description: "High-end brand quality, personalized schedules, and unparalleled comfort.",
    icon: "Sparkles"
  },
  {
    title: "Affordable Prices",
    description: "Unbeatable luxury premium service pricing across premium Lagos offerings.",
    icon: "Coins"
  },
  {
    title: "Safe Travel",
    description: "Secure logistics, sanitized vehicles, and monitored tracks for your absolute safety.",
    icon: "Heart"
  },
  {
    title: "Excellent Customer Service",
    description: "Dedicated hospitality from booking to checkout and trip completion.",
    icon: "Award"
  }
];
