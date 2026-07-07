import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Fleet from "./components/Fleet";
import Apartments from "./components/Apartments";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import BookingForm from "./components/BookingForm";
import Contact from "./components/Contact";
import FloatingButtons from "./components/FloatingButtons";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#0B0B0B] text-white selection:bg-[#D4AF37] selection:text-black overflow-hidden font-sans antialiased">
      {/* Dynamic Luxury Ambient Glow (Top Right & Middle Left) */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-[#D4AF37]/3 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-[35%] left-0 w-[40vw] h-[40vw] bg-[#D4AF37]/2 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] right-0 w-[45vw] h-[45vw] bg-[#D4AF37]/3 rounded-full blur-[130px] pointer-events-none z-0" />

      {/* Persistent Navigation */}
      <Navbar />

      {/* Main Sections */}
      <main className="relative z-10">
        {/* Cinematic Hero */}
        <Hero />

        {/* Brand Focus / About Us */}
        <About />

        {/* Service Portfolios */}
        <Services />

        {/* Fleet Showcase */}
        <Fleet />

        {/* Serviced Apartments */}
        <Apartments />

        {/* Why Choose Eko Luxury */}
        <WhyChooseUs />

        {/* Client Reviews */}
        <Testimonials />

        {/* Dynamic Booking System */}
        <BookingForm />

        {/* Contact coordinates & Google Map */}
        <Contact />
      </main>

      {/* Floating 24/7 Action Nodes */}
      <FloatingButtons />

      {/* Luxury Footer */}
      <Footer />
    </div>
  );
}

