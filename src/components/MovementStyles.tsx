import React from "react";
import { MOVEMENT_STYLES } from "../data";
import { ArrowRight, Star, Zap, Eye, Award, CheckCircle } from "lucide-react";

export const MovementStyles: React.FC = () => {
  return (
    <section id="movement" className="scroll-mt-20 py-12 border-t border-zinc-900">
      <div className="mb-10 text-center">
        <span className="text-xs font-bold tracking-[0.25em] text-primary uppercase font-mono">advanced acrobatics</span>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1.5 tracking-tight">
          Movement Styles &amp; <span className="text-primary">Pro Techniques</span>
        </h2>
        <p className="text-zinc-400 mt-2 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
          Aim is only half the battle. Higher ranks value evasion, hitbox breaking, and timing offsets. Master these advanced movement drills.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {MOVEMENT_STYLES.map((style, idx) => (
          <div 
            key={style.id}
            id={`movement-card-${style.id}`}
            className="flex flex-col justify-between bg-zinc-950/70 border border-zinc-900 rounded-2xl p-6 relative overflow-hidden transition-all hover:border-primary/20 hover:shadow-neon"
          >
            {/* Index Counter */}
            <div className="absolute right-6 top-6 text-4xl font-display font-extrabold text-zinc-900 select-none">
              0{idx + 1}
            </div>

            <div className="relative z-10">
              <span className={`text-[10px] font-mono font-bold tracking-wider px-2 py-0.5 rounded border uppercase inline-block ${
                style.difficulty === "Advanced" 
                  ? "bg-red-500/10 text-red-400 border-red-500/20" 
                  : style.difficulty === "Intermediate"
                    ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                    : "bg-green-500/10 text-green-400 border-green-500/20"
              }`}>
                {style.difficulty}
              </span>

              <h3 className="font-display font-extrabold text-white text-lg mt-3 tracking-tight">
                {style.title}
              </h3>

              <p className="text-xs text-zinc-400 leading-relaxed mt-2.5">
                {style.description}
              </p>

              {/* Core Mechanics */}
              <div className="my-5 border-t border-zinc-900 pt-4">
                <span className="text-[10px] font-mono font-bold text-zinc-500 block uppercase tracking-wider mb-1">
                  CORE PHYSICS
                </span>
                <p className="text-xs text-zinc-300 italic font-mono bg-zinc-900 border border-zinc-800 p-2.5 rounded-lg leading-relaxed">
                  "{style.mechanics}"
                </p>
              </div>

              {/* Steps */}
              <div className="space-y-2 mb-6">
                <span className="text-[10px] font-mono font-bold text-zinc-500 block uppercase tracking-wider">
                  DRILL COMBOS
                </span>
                {style.execution.map((step, i) => (
                  <div key={i} className="flex gap-2 text-xs items-start">
                     <ArrowRight size={12} className="text-primary shrink-0 mt-0.5" />
                    <span className="text-zinc-300 leading-snug">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tactical Advantage badges */}
            <div className="border-t border-zinc-900 pt-4 mt-auto">
              <span className="text-[10px] font-mono font-bold text-zinc-500 block uppercase tracking-wider mb-2">
                COMBAT ADVANTAGES
              </span>
              <div className="space-y-1.5">
                {style.advantages.map((adv, i) => (
                  <div key={i} className="flex gap-1.5 items-center text-[11px] text-zinc-500">
                    <CheckCircle size={10} className="text-green-500" />
                    <span className="truncate">{adv}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
