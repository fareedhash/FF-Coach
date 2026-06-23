import React, { useState } from "react";
import { DRAG_SHOT_STYLES, GLOO_WALL_TECHNIQUES } from "../data";
import { DragStyle, GlooWallTechnique } from "../types";
import { 
  Zap, 
  RotateCw, 
  ArrowUp, 
  Shield, 
  ShieldAlert, 
  ZapOff, 
  BookOpen, 
  Award, 
  CheckCircle2,
  Lock
} from "lucide-react";

// Helper function to map string icon key to Lucide Icon component
const renderIcon = (name: string, className: string = "text-white") => {
  switch (name) {
    case "Zap": return <Zap className={className} size={20} />;
    case "RotateCw": return <RotateCw className={className} size={20} />;
    case "ArrowUp": return <ArrowUp className={className} size={20} />;
    case "ShieldAlert": return <ShieldAlert className={className} size={20} />;
    case "Shield": return <Shield className={className} size={20} />;
    case "ZapOff": return <ZapOff className={className} size={20} />;
    default: return <BookOpen className={className} size={20} />;
  }
};

export const MechanicsSect: React.FC = () => {
  const [activeDragId, setActiveDragId] = useState<string>(DRAG_SHOT_STYLES[0].id);
  const [activeGlooId, setActiveGlooId] = useState<string>(GLOO_WALL_TECHNIQUES[0].id);

  const selectedDrag = DRAG_SHOT_STYLES.find(d => d.id === activeDragId) || DRAG_SHOT_STYLES[0];
  const selectedGloo = GLOO_WALL_TECHNIQUES.find(g => g.id === activeGlooId) || GLOO_WALL_TECHNIQUES[0];

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case "Advanced": return "bg-red-500/10 text-red-400 border-red-500/20";
      case "Intermediate": return "bg-amber-500/10 text-amber-400 border-amber-500/20";
      default: return "bg-green-500/10 text-green-400 border-green-500/20";
    }
  };

  return (
    <section id="mechanics" className="scroll-mt-20 py-12 border-t border-zinc-900">
      <div className="mb-12 text-center">
        <span className="text-xs font-bold tracking-[0.25em] text-primary uppercase font-mono">combat mechanics</span>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1.5 tracking-tight">
          Pro Drag Shots <span className="text-primary">&amp; Defenses</span>
        </h2>
        <p className="text-zinc-400 mt-2 max-w-2xl mx-auto text-sm sm:text-base">
          Master the recoil loops and shelter physics that define Free Fire's high-tier esport tournament plays. Let's analyze how to execute them step-by-step.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* DRAG SHOTS GUIDE */}
        <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="rounded-lg bg-primary/10 p-2 border border-primary/20">
                <Zap size={20} className="text-primary" />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-white text-lg tracking-tight">
                  Famous Drag Shot Styles
                </h3>
                <p className="text-xs text-zinc-500">Essential trigger physical finger patterns</p>
              </div>
            </div>

            {/* Drag selection tabs */}
            <div className="grid grid-cols-3 gap-2 mb-6">
              {DRAG_SHOT_STYLES.map(style => (
                <button
                  key={style.id}
                  id={`btn-drag-${style.id}`}
                  onClick={() => setActiveDragId(style.id)}
                  className={`py-3 px-2 rounded-xl text-xs font-bold border transition-all flex flex-col items-center text-center gap-1.5 cursor-pointer ${
                    activeDragId === style.id
                      ? "bg-primary/10 text-white border-primary"
                      : "bg-zinc-900/40 text-zinc-400 border-zinc-800/80 hover:border-zinc-700/60"
                  }`}
                >
                  {renderIcon(style.iconName, activeDragId === style.id ? "text-primary" : "text-zinc-500")}
                  <span className="truncate max-w-full font-display">{style.name.split(" (")[0]}</span>
                </button>
              ))}
            </div>

            {/* Drag detail dashboard card */}
            <div className="bg-zinc-950/90 rounded-xl p-5 border border-zinc-900 flex flex-col justify-between min-h-[420px]">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                <div className="md:col-span-7 space-y-4">
                  <div className="flex justify-between items-center bg-zinc-900/40 border border-zinc-850/85 p-2.5 rounded-lg">
                    <span className="text-xs font-bold text-white tracking-tight">
                      {selectedDrag.name}
                    </span>
                    <span className={`text-[9px] font-bold font-mono px-2 py-0.5 rounded border leading-none ${getDifficultyColor(selectedDrag.difficulty)}`}>
                      {selectedDrag.difficulty}
                    </span>
                  </div>
                  
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans text-[11px] sm:text-xs">
                    {selectedDrag.description}
                  </p>

                  {/* Steps */}
                  <div className="space-y-2.5">
                    <span className="text-[10px] font-bold font-mono tracking-wider text-zinc-500 block uppercase">
                      EXECUTION STEP BY STEP
                    </span>
                    {selectedDrag.controls.map((step, i) => (
                      <div key={i} className="flex gap-2 text-xs items-start">
                        <span className="h-4.5 w-4.5 rounded-full bg-zinc-900 border border-zinc-805 text-primary font-mono font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                          {i + 1}
                        </span>
                        <p className="text-zinc-300 leading-relaxed font-sans text-[11px] sm:text-xs">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right side illustration */}
                <div className="md:col-span-5 w-full">
                  <div className="relative rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 p-1 group">
                    <img 
                      src="/src/assets/images/ff_drag_shot_visual_1782223265616.jpg" 
                      alt="Rotation Drag Path Finger Tracking Diagram"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto aspect-[4/3] object-cover rounded-lg group-hover:scale-102 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                    <span className="absolute bottom-2 left-2 text-[8px] font-mono font-bold tracking-widest text-[#00f0ff] uppercase bg-black/85 px-1.5 py-0.5 rounded">
                      GESTURE SCHEMATIC
                    </span>
                  </div>
                  <p className="text-[10px] font-sans text-zinc-500 italic mt-2.5 leading-snug">
                    🎯 Trace curvature paths to bypass body aim-assist loops and snap straight onto the head profile.
                  </p>
                </div>
              </div>

              {/* Pro Tip Box */}
              <div className="mt-4 border-t border-zinc-900/80 pt-4">
                <div className="bg-amber-500/5 rounded-lg border border-amber-500/10 p-3 flex gap-2.5 items-start">
                  <Award size={16} className="text-amber-500 shrink-0 mt-0.5 animate-pulse" />
                  <div className="text-[11px]">
                    <span className="font-bold text-amber-400 block mb-0.5">COACH PRO-TIP</span>
                    <p className="text-zinc-400 leading-normal">{selectedDrag.proTip}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* GLOO WALLS GUIDE */}
        <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="rounded-lg bg-primary/10 p-2 border border-primary/20">
                <Shield size={20} className="text-primary" />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-white text-lg tracking-tight">
                  Gloo Wall Shield Techniques
                </h3>
                <p className="text-xs text-zinc-500">Defensive shield speed & coverage</p>
              </div>
            </div>

            {/* Gloo selection tabs */}
            <div className="grid grid-cols-3 gap-2 mb-6">
              {GLOO_WALL_TECHNIQUES.map(style => (
                <button
                  key={style.id}
                  id={`btn-gloo-${style.id}`}
                  onClick={() => setActiveGlooId(style.id)}
                  className={`py-3 px-2 rounded-xl text-xs font-bold border transition-all flex flex-col items-center text-center gap-1.5 cursor-pointer ${
                    activeGlooId === style.id
                      ? "bg-primary/10 text-white border-primary"
                      : "bg-zinc-900/40 text-zinc-400 border-zinc-800/80 hover:border-zinc-700/60"
                  }`}
                >
                  {renderIcon(style.iconName, activeGlooId === style.id ? "text-primary" : "text-zinc-500")}
                  <span className="truncate max-w-full font-display">{style.name.split(" ")[0]}</span>
                </button>
              ))}
            </div>

            {/* Gloo detail dashboard card */}
            <div className="bg-zinc-950/90 rounded-xl p-5 border border-zinc-900 flex flex-col justify-between min-h-[420px]">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                <div className="md:col-span-7 space-y-4">
                  <div className="flex justify-between items-center bg-zinc-900/40 border border-zinc-850/85 p-2.5 rounded-lg">
                    <span className="text-xs font-bold text-white tracking-tight">
                      {selectedGloo.name}
                    </span>
                    <span className={`text-[9px] font-bold font-mono px-2 py-0.5 rounded-sm border ${getDifficultyColor(selectedGloo.difficulty)}`}>
                      {selectedGloo.difficulty}
                    </span>
                  </div>
                  
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans text-[11px] sm:text-xs">
                    {selectedGloo.description}
                  </p>

                  {/* Steps */}
                  <div className="space-y-2.5">
                    <span className="text-[10px] font-bold font-mono tracking-wider text-zinc-500 block uppercase">
                      DEPLOYMENT DRILL METHOD
                    </span>
                    {selectedGloo.executionSteps.map((step, i) => (
                      <div key={i} className="flex gap-2 text-xs items-start">
                        <CheckCircle2 size={14} className="text-primary shrink-0 mt-0.5" />
                        <p className="text-zinc-300 leading-relaxed font-sans text-[11px] sm:text-xs">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right side illustration */}
                <div className="md:col-span-5 w-full">
                  <div className="relative rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 p-1 group">
                    <img 
                      src="/src/assets/images/ff_gloo_wall_visual_1782223285421.jpg" 
                      alt="Gloo Wall Tactical Physical Defense Shield Diagram"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto aspect-[4/3] object-cover rounded-lg group-hover:scale-102 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                    <span className="absolute bottom-2 left-2 text-[8px] font-mono font-bold tracking-widest text-[#00f0ff] uppercase bg-black/85 px-1.5 py-0.5 rounded">
                      DEPLOYMENT GRID
                    </span>
                  </div>
                  <p className="text-[10px] font-sans text-zinc-500 italic mt-2.5 leading-snug">
                    🛡️ Drops element in a sit-down posture to spawn it closer to your hitbox and reduce open angle vulnerabilities.
                  </p>
                </div>
              </div>

              {/* Pro Tip Box */}
              <div className="mt-4 border-t border-zinc-900/80 pt-4">
                <div className="bg-amber-500/5 rounded-lg border border-amber-500/10 p-3 flex gap-2.5 items-start">
                  <Award size={16} className="text-amber-500 shrink-0 mt-0.5 animate-pulse" />
                  <div className="text-[11px]">
                    <span className="font-bold text-amber-400 block mb-0.5">TACTICAL PRO-TIP</span>
                    <p className="text-zinc-400 leading-normal">{selectedGloo.proTip}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
