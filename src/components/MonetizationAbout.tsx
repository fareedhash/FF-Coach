import React, { useState } from "react";
import { AdContainer } from "./AdContainer";
import { HelpCircle, ChevronDown, Award, Globe, ShieldCheck, Heart, Terminal, BookOpen } from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
}

const FAQS: FaqItem[] = [
  {
    q: "What is the absolute best trigger Fire Button Size in Free Fire?",
    a: "Escorts consensus points toward a size between 40% and 53%. While smaller sizes (40%-45%) unlock superior screen coordinate dragging space for Rotation Drag, larger sizes (50%-55%) prevent missed touches during chaotic close-range combat. Adjust based on your thumb size."
  },
  {
    q: "Can I get penalized or banned for tweaking my phone's DPI?",
    a: "Absolutely not. DPI (dots per inch) or Minimum Width is a built-in hardware rendering standard in Android & iOS Developer options. It modifies display density, not the internal game directory files. No local variables are being spoofed."
  },
  {
    q: "Does high sensitivity increase weapon recoil dispersion?",
    a: "Yes, it can. High sensitivity allows speedy dragging, but overshooting triggers faster weapon climb, making bullets spray. We recommend combining high General sensitivity with slightly lowered scope/red dot sensitivities (85-92) to lock target centers cleanly."
  },
  {
    q: "What finger layout should a beginner start with?",
    a: "Always master the basic 2-finger layout with a high-efficiency button cluster first. Once your reaction times plateau, transition to a 3-Finger layout by shifting the Gloo Wall / Jump commands to the top-left index area. This provides the fastest agility spikes."
  }
];

export const MonetizationAbout: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section id="about" className="scroll-mt-20 py-12 border-t border-zinc-900">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LIZARDS ARTICLE: FAQs & general info (8 columns) */}
        <div className="lg:col-span-8 space-y-8">
          <div>
            <span className="text-xs font-bold tracking-[0.25em] text-primary uppercase font-mono">FAQ &amp; ADVICE</span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-1">
              General <span className="text-primary">Combat Strategy</span> &amp; FAQ
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2">
              Deepen your theoretical mastery. Read down below on how to maintain your equipment, configure settings, and stay on top of the esports competitive meta.
            </p>
          </div>

          {/* FAQS PANEL Accordion */}
          <div className="space-y-3">
            {FAQS.map((faq, idx) => (
              <div 
                key={idx}
                className="bg-zinc-950/40 border border-zinc-900 rounded-xl overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  id={`btn-faq-toggle-${idx}`}
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full text-left p-4 flex justify-between items-center bg-zinc-950/70 hover:bg-zinc-900/40 hover:text-white transition-all text-sm font-semibold text-zinc-200 cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <HelpCircle size={15} className="text-primary" />
                    {faq.q}
                  </span>
                  <ChevronDown 
                    size={16} 
                    className={`text-zinc-500 transition-transform duration-300 ${openFaq === idx ? "rotate-180 text-primary" : ""}`} 
                  />
                </button>
                
                {openFaq === idx && (
                  <div className="p-4 bg-zinc-950/90 text-xs text-zinc-400 leading-relaxed border-t border-zinc-900 font-sans">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* ESPORTS FAIRPLAY PLEDGE */}
          <div className="bg-gradient-to-br from-zinc-950 via-zinc-900/50 to-zinc-950 border border-zinc-900 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3 text-zinc-950 text-5xl font-mono opacity-5 uppercase select-none pointer-events-none">
              HONOR
            </div>
            
            <div className="flex gap-4 items-start">
              <div className="bg-primary/10 text-primary border border-primary/20 rounded-xl p-2.5 shrink-0 animate-pulse">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h4 className="font-display font-extrabold text-primary text-sm tracking-tight">Standard Esports Honorable Play Pledge</h4>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed font-sans">
                  We are vehemently against any illegal game manipulations, speed hacks, or aim bots. Improving your coordinates through HUD training, DPI calibration, and muscle memory rotation drills is the only real path to becoming a legendary Grandmaster player. Respect the game and play clean!
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SIDEBAR: Google AdSense Placeholder (4 columns) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="space-y-2">
            <span className="text-[10px] font-mono font-bold tracking-widest text-primary uppercase block ml-1">
              SUPPORT LOBBY
            </span>
            <AdContainer type="sidebar" id="sidebar-adsense-space" />
          </div>

          <div className="bg-zinc-950/60 border border-zinc-900 rounded-2xl p-5 space-y-4">
            <h4 className="font-display font-extrabold text-white text-xs uppercase tracking-wider flex items-center gap-1.5 border-b border-zinc-900 pb-2">
              <Terminal size={14} className="text-primary" /> Cybernetic Workspace
            </h4>

            <div className="space-y-3 font-mono text-[11px] text-zinc-550">
              <div className="flex justify-between">
                <span>CLIENT VERSION:</span>
                <span className="text-zinc-400 font-bold">1.4.2-STABLE</span>
              </div>
              <div className="flex justify-between">
                <span>ENGINE ARCH:</span>
                <span className="text-zinc-400 font-bold">REACT SINGLE_VIEW</span>
              </div>
              <div className="flex justify-between">
                <span>STYLE SYSTEM:</span>
                <span className="text-primary font-bold">TAILWIND v4</span>
              </div>
              <div className="flex justify-between">
                <span>META SECTOR:</span>
                <span className="text-green-500 font-bold uppercase">READY</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
