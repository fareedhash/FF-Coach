import React, { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { SensitivityGenerator } from "./components/SensitivityGenerator";
import { MechanicsSect } from "./components/MechanicsSect";
import { HudGallery } from "./components/HudGallery";
import { MovementStyles } from "./components/MovementStyles";
import { CharacterBuildGrid } from "./components/CharacterBuildGrid";
import { MonetizationAbout } from "./components/MonetizationAbout";
import { AdContainer } from "./components/AdContainer";
import { 
  Shield, 
  Swords, 
  ChevronRight, 
  Award, 
  TrendingUp, 
  CheckCircle2, 
  Cpu, 
  Play,
  Flame,
  ArrowDown
} from "lucide-react";

export default function App() {
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [theme, setTheme] = useState<string>("crimson");

  // Keep state hydrated from local storage
  useEffect(() => {
    const savedTheme = localStorage.getItem("ff-coach-theme");
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
    localStorage.setItem("ff-coach-theme", newTheme);
  };

  // ScrollSpy to keep sticky nav links updated in real-time
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "hero",
        "sensitivity-tool",
        "mechanics",
        "hud-layouts",
        "character-builds",
        "about"
      ];
      
      const scrollPos = window.scrollY + 200; // Offset for navbar height

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleHeroCta = () => {
    // Jump straight to the interactive sensitivity tool
    const toolEl = document.getElementById("sensitivity-tool");
    if (toolEl) {
      toolEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="ff-coach-root" className={`theme-${theme} min-h-screen bg-[#050507] text-[#f1f1f3] font-sans overflow-x-hidden selection:bg-primary selection:text-white transition-all duration-300 relative`}>
      
      {/* Dynamic Colorful Esports Ambient Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {/* Background base tone elevation */}
        <div className="absolute inset-0 bg-[#040406] transition-colors duration-500" />
        
        {/* Dynamic Colorful Mesh Circle 1 (Primary Color Theme) */}
        <div className="absolute top-1/4 -left-20 w-[450px] md:w-[650px] h-[450px] md:h-[650px] rounded-full bg-[var(--theme-color)] opacity-[0.09] blur-[100px] md:blur-[140px] animate-float-slow transition-all duration-700" />

        {/* Dynamic Colorful Mesh Circle 2 (Secondary Complementary Color Theme) */}
        <div className="absolute top-[60%] -right-20 w-[500px] md:w-[700px] h-[500px] md:h-[700px] rounded-full bg-[var(--theme-secondary)] opacity-[0.09] blur-[110px] md:blur-[150px] animate-float-reverse transition-all duration-700" />

        {/* Dynamic Colorful Mesh Circle 3 (Center Flare) */}
        <div className="absolute top-[10%] left-1/3 w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-[var(--theme-color)] opacity-[0.06] blur-[80px] md:blur-[120px] animate-float-mid transition-all duration-700" />

        {/* Diagonal Dynamic Laser Beam Accent Line */}
        <div className="absolute -top-1/2 left-[15%] w-[1px] h-[200%] bg-gradient-to-b from-transparent via-[var(--theme-color)] to-transparent opacity-[0.14] rotate-12" />
        <div className="absolute -top-1/2 right-[25%] w-[1px] h-[200%] bg-gradient-to-b from-transparent via-[var(--theme-secondary)] to-transparent opacity-[0.09] rotate-12" />

        {/* Radial Ambient Center Darkening and Vignette overlay to keep text ultra readable */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#040406_90%)] opacity-85" />
      </div>

      {/* Sticky Premium Navbar */}
      <Navbar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
        currentTheme={theme} 
        onThemeChange={handleThemeChange} 
      />

      {/* Hero Welcome Segment */}
      <section 
        id="hero" 
        className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden border-b border-zinc-900/40"
      >
        {/* Futuristic Grid Overlay Background */}
        <div className="absolute inset-0 bg-transparent bg-[linear-gradient(to_right,#141419_1px,transparent_1px),linear-gradient(to_bottom,#141419_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-70 pointer-events-none" />
        
        {/* Subtle Cyberpunk Neon Accent Blob Glow */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-gradient-to-r from-primary/15 to-transparent blur-3xl opacity-60 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column - Content */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              {/* Tagline Badge */}
              <div className="inline-flex items-center gap-1.5 bg-primary/10 border border-primary/30 rounded-full px-4 py-1.5 mb-6 text-xs font-bold text-primary uppercase tracking-widest hover:bg-primary/20 transition-all cursor-crosshair">
                <Flame size={12} className="animate-bounce" />
                Meta Standard Guide Series
              </div>

              {/* Heading */}
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-none">
                The Ultimate Guide <br />
                To <span className="text-primary bg-clip-text text-neon">Free Fire Mastery</span>
              </h1>

              <p className="mt-6 text-zinc-400 max-w-2xl text-sm sm:text-base leading-relaxed font-sans">
                Calibrate your touch sensitivity, learn advanced drag-shot rotation patterns, configure pro HUD buttons, and construct indestructible character skill builds to claim your Grandmaster badge. 
              </p>

              {/* Action Callouts */}
              <div className="mt-8 flex flex-col sm:flex-row w-full sm:w-auto items-center gap-4">
                <button
                  onClick={handleHeroCta}
                  id="btn-hero-calibrate"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-primary hover:bg-primary/90 text-white font-display font-extrabold text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg hover:shadow-neon"
                >
                  <Cpu size={16} />
                  Open Sensitivity Generator
                </button>
                <a
                  href="#mechanics"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-display font-bold text-sm border border-zinc-800 hover:border-zinc-700/80 flex items-center justify-center gap-2 transition-all"
                >
                  Read Drag Mechanics
                  <ChevronRight size={14} className="text-primary" />
                </a>
              </div>
            </div>

            {/* Right Column - Premium Generated Banner Visual */}
            <div className="lg:col-span-5 relative w-full flex justify-center">
              <div className="relative rounded-2xl overflow-hidden border border-zinc-850/80 shadow-2xl bg-zinc-950 p-2 border-neon max-w-md lg:max-w-full">
                <div className="relative rounded-xl overflow-hidden aspect-video border border-zinc-900 group">
                  <img
                    src="/src/assets/images/ff_coach_hero_banner_1782223242641.jpg"
                    alt="Free Fire Elite Esports Coaching Banner"
                    referrerPolicy="no-referrer"
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                </div>
                {/* Visual badge */}
                <div className="absolute -bottom-2 -right-2 bg-primary border-4 border-[#050507] text-white font-display font-black text-[10px] sm:text-xs uppercase tracking-widest px-4 py-2 rounded-xl shadow-lg shadow-neon">
                  LIVE COACH v2.0
                </div>
              </div>
            </div>
          </div>

          {/* Feature highlights summary */}
          <div className="mt-16 pt-10 border-t border-zinc-900/50 max-w-7xl grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
            {[
              { label: "Optimal Sensitivity", desc: "For all touch devices", icon: Award },
              { label: "Drag Tutorials", desc: "Step-by-step methods", icon: Swords },
              { label: "HUD Gallery", desc: "Standard esports maps", icon: Cpu },
              { label: "Meta Combos", desc: "Maximum skill synergies", icon: TrendingUp }
            ].map(feat => (
              <div key={feat.label} className="bg-zinc-950/40 border border-zinc-900/60 p-4 rounded-xl hover:border-zinc-800 transition-colors">
                <feat.icon size={16} className="text-primary mb-2" />
                <h5 className="font-display font-black text-xs text-zinc-200 uppercase tracking-wider">{feat.label}</h5>
                <p className="text-[10px] text-zinc-500 mt-1">{feat.desc}</p>
              </div>
            ))}
          </div>

          {/* Bounce Indicator */}
          <div className="mt-12 hidden md:flex flex-col items-center gap-1.5 text-zinc-650 animate-pulse text-[10px] font-mono tracking-widest uppercase">
            <span>Scroll to calibrate</span>
            <ArrowDown size={12} className="text-zinc-600" />
          </div>
        </div>
      </section>

      {/* Main content grid containing elements */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 pb-24 relative z-10">
        
        {/* DYNAMIC SENSITIVITY CALIBRATOR */}
        <SensitivityGenerator />

        {/* DRAG & GLOO WALL PHYSICAL PATTERNS */}
        <MechanicsSect />

        {/* ADVERTISEMENT INTERSTITIAL ROW */}
        <div className="py-4">
          <AdContainer type="banner" id="banner-middle-adsense-space" />
        </div>

        {/* BEST HUD LAYOUTS PANEL */}
        <HudGallery />

        {/* MOVEMENT SKILLS */}
        <MovementStyles />

        {/* BEST CHARACTER SKILLS COMBO GRID */}
        <CharacterBuildGrid />

        {/* STRATEGY FAQS & MONETIZATION SIDEBAR */}
        <MonetizationAbout />

      </main>

      {/* Footer Details */}
      <footer className="bg-zinc-950 border-t border-zinc-900 py-12 relative z-10 font-mono text-[11px] text-zinc-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-zinc-900 pb-8 mb-8">
            <div className="flex items-center gap-2">
              <div className="rounded-md bg-primary p-1 shadow-neon">
                <Swords size={14} className="text-white" />
              </div>
              <span className="font-display font-extrabold text-white text-xs tracking-widest uppercase">
                FF <span className="text-primary">COACH</span>
              </span>
            </div>
            
            <p className="text-center md:text-right max-w-md leading-relaxed text-zinc-600">
              This website is an independent community gaming tutorial created solely for player instructional purposes. Free Fire is a trademark of Garena International.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
            <p>© 2026 Free Fire Coaching Guide. Calibrate, Master, and Dominate.</p>
            <div className="flex gap-4">
              <a href="#sensitivity-tool" className="hover:text-white transition-colors">Sensitivity Tool</a>
              <a href="#mechanics" className="hover:text-white transition-colors">Drag Techniques</a>
              <a href="#hud-layouts" className="hover:text-white transition-colors">HUDs</a>
              <a href="#about" className="hover:text-white transition-colors">FAQ Support</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
