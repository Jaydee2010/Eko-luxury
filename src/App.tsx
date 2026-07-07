import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import ServiceApartmentsPage from "./components/ServiceApartmentsPage";
import FloatingButtons from "./components/FloatingButtons";
import Footer from "./components/Footer";

export default function App() {
  const [currentView, setCurrentView] = useState("home");

  // Synchronize state with URL hash for bookmarking and browser history support
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#service-apartments")) {
        setCurrentView("service-apartments");
      } else {
        setCurrentView("home");
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    // Check hash on cold boot
    handleHashChange();

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Update both view state and address bar hash elegantly
  const handleViewChange = (view: string) => {
    setCurrentView(view);
    if (view === "home") {
      window.location.hash = "#home";
    } else if (view === "service-apartments") {
      window.location.hash = "#service-apartments";
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0B0B0B] text-white selection:bg-[#D4AF37] selection:text-black overflow-hidden font-sans antialiased">
      {/* Dynamic Luxury Ambient Glow (Top Right, Middle Left, Bottom Right) */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-[#D4AF37]/3 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-[35%] left-0 w-[40vw] h-[40vw] bg-[#D4AF37]/2 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] right-0 w-[45vw] h-[45vw] bg-[#D4AF37]/3 rounded-full blur-[130px] pointer-events-none z-0" />

      {/* Persistent Navigation */}
      <Navbar currentView={currentView} onViewChange={handleViewChange} />

      {/* Main Pages Router */}
      <main className="relative z-10">
        {currentView === "home" && (
          <HomePage onViewChange={handleViewChange} />
        )}
        {currentView === "service-apartments" && (
          <ServiceApartmentsPage onViewChange={handleViewChange} />
        )}
      </main>

      {/* Floating 24/7 Action Nodes */}
      <FloatingButtons />

      {/* Luxury Footer */}
      <Footer />
    </div>
  );
}
