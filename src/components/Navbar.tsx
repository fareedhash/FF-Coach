import React, { useState, useEffect } from "react";
import { Terminal, Menu, X, Shield, Swords, Sliders, Smartphone, Crosshair, Users, Info, Palette } from "lucide-react";

interface NavbarProps {
  activeSection: string;
  setActiveSection: (sec: string) => void;
  currentTheme: string;
  onThemeChange: (theme: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  activeSection, 
  setActiveSection, 
  currentTheme, 
  onThemeChange 
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll to style navbar slightly differently once we scroll down
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "hero", label: "Home", icon: Swords },
    { id: "sensitivity-tool", label: "Sensitivity", icon: Sliders },
    { id: "mechanics", label: "Mechanics", icon: Terminal },
    { id: "hud-layouts", label: "HUD", icon: Smartphone },
    { id: "character-builds", label: "Builds", icon: Users },
    { id: "about", label: "FAQ", icon: Info },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    
    // Smooth scroll directly to the section anchor
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled 
          ? "bg-zinc-950/90 backdrop-blur-md border-zinc-900 py-3 shadow-lg shadow-black/40" 
          : "bg-transparent border-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          
          {/* Futuristic Gamer Branding */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavClick("hero")}>
            <div className="rounded-lg bg-primary p-1.5 shadow-neon">
              <Swords size={18} className="text-white" />
            </div>
            <span className="font-display font-extrabold tracking-widest text-primary hidden sm:block">
              FF <span className="text-white">COACH</span>
            </span>
          </div>

          {/* Desktop Links with smooth anchor highlights */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeSection === link.id
                      ? "text-white bg-zinc-900 border border-zinc-800"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <Icon size={12} className={activeSection === link.id ? "text-primary" : "text-zinc-500"} />
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* Theme selector + CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            {/* Elegant Theme Bubbles */}
            <div className="flex items-center gap-2 bg-zinc-900/60 border border-zinc-800 rounded-xl px-2.5 py-1.5">
              <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-zinc-500 flex items-center gap-1">
                <Palette size={10} className="text-primary" /> Theme:
              </span>
              <div className="flex gap-1.5">
                {[
                  { name: "crimson", class: "bg-[#ff003c]", label: "Crimson Overdrive" },
                  { name: "cyan", class: "bg-[#00f0ff]", label: "Cyan Cyber" },
                  { name: "purple", class: "bg-[#a855f7]", label: "Cosmic Violet" },
                  { name: "green", class: "bg-[#22c55e]", label: "Toxic Emerald" },
                  { name: "gold", class: "bg-[#eab308]", label: "Desert Gold" },
                ].map((t) => (
                  <button
                    key={t.name}
                    type="button"
                    title={t.label}
                    onClick={() => onThemeChange(t.name)}
                    className={`h-3 w-3 sm:h-3.5 sm:w-3.5 rounded-full transition-all cursor-pointer ${t.class} ${
                      currentTheme === t.name 
                        ? "ring-2 ring-offset-2 ring-offset-zinc-950 ring-white scale-110" 
                        : "opacity-60 hover:opacity-100 hover:scale-105"
                    }`}
                  />
                ))}
              </div>
            </div>

            <a
              href="#sensitivity-tool"
              className="px-4 py-2 rounded-lg bg-primary hover:bg-primary/80 text-white font-display font-extrabold text-xs tracking-wider uppercase transition-all shadow-md hover:shadow-neon cursor-pointer"
            >
              Start Calibration
            </a>
          </div>

          {/* Mobile hamburger menu */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Links overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-zinc-950 border-b border-zinc-900 px-4 py-4 space-y-3 animate-fade-in">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <button
                key={link.id}
                id={`nav-link-mobile-${link.id}`}
                onClick={() => handleNavClick(link.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center gap-3 ${
                  activeSection === link.id
                    ? "bg-primary/10 text-white border border-primary/40"
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100"
                }`}
              >
                <Icon size={14} className={activeSection === link.id ? "text-primary" : "text-zinc-500"} />
                {link.label}
              </button>
            );
          })}
          
          {/* Mobile Theme selector */}
          <div className="bg-zinc-900/60 border border-zinc-900 rounded-xl p-3 flex flex-col gap-2">
            <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-zinc-400 flex items-center gap-1.5">
              <Palette size={12} className="text-primary" /> SELECT COLOR THEME
            </span>
            <div className="flex justify-between items-center bg-zinc-950 p-2 rounded-lg border border-zinc-805">
              {[
                { name: "crimson", class: "bg-[#ff003c]", label: "Crimson" },
                { name: "cyan", class: "bg-[#00f0ff]", label: "Cyan" },
                { name: "purple", class: "bg-[#a855f7]", label: "Purple" },
                { name: "green", class: "bg-[#22c55e]", label: "Green" },
                { name: "gold", class: "bg-[#eab308]", label: "Gold" },
              ].map((t) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => onThemeChange(t.name)}
                  className="flex flex-col items-center gap-1 cursor-pointer"
                >
                  <span className={`h-6 w-6 rounded-full transition-all ${t.class} ${
                    currentTheme === t.name 
                      ? "ring-2 ring-offset-2 ring-offset-zinc-950 ring-white scale-110" 
                      : "opacity-60"
                  }`} />
                  <span className={`text-[8px] font-bold ${currentTheme === t.name ? "text-white" : "text-zinc-500"}`}>{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => handleNavClick("sensitivity-tool")}
              className="w-full py-3 h-11 bg-primary rounded-xl text-white font-display font-bold text-center text-xs tracking-wider uppercase shadow-neon"
            >
              Start calibration tool
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
