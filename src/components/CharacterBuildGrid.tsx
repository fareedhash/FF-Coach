import React, { useState } from "react";
import { CHARACTER_COMBINATIONS } from "../data";
import { CharacterCombination } from "../types";
import { Shield, Sparkles, Crosshair, Users, ArrowUpRight, Zap, Target, Sliders } from "lucide-react";

export const CharacterBuildGrid: React.FC = () => {
  const [activeBuildId, setActiveBuildId] = useState<string>("aggressive-rusher");

  const getBuildIcon = (id: string, className: string = "text-white") => {
    switch (id) {
      case "aggressive-rusher": return <Zap className={className} size={20} />;
      case "rank-push-survival": return <Shield className={className} size={20} />;
      case "sniper-precision": return <Crosshair className={className} size={20} />;
      default: return <Sparkles className={className} size={20} />;
    }
  };

  const activeBuild = CHARACTER_COMBINATIONS.find(c => c.id === activeBuildId) || CHARACTER_COMBINATIONS[0];

  return (
    <section id="character-builds" className="scroll-mt-20 py-12 border-t border-zinc-900 animate-fade-in">
      <div className="mb-10 text-center">
        <span className="text-xs font-bold tracking-[0.25em] text-primary uppercase font-mono">esports combinations</span>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1.5 tracking-tight">
          Best Character <span className="text-primary">Combinations</span>
        </h2>
        <p className="text-zinc-400 mt-2 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
          Free Fire allows binding 1 Active ability and 3 Passive perks together. Use these meta-approved combinations used by professional teams.
        </p>
      </div>

      {/* Build Selection Header */}
      <div className="flex flex-col sm:flex-row justify-center gap-3 mb-10">
        {CHARACTER_COMBINATIONS.map(build => (
          <button
            key={build.id}
            id={`btn-build-tab-${build.id}`}
            onClick={() => setActiveBuildId(build.id)}
            className={`px-5 py-4 rounded-xl border text-left flex items-center gap-4 transition-all duration-300 cursor-pointer ${
              activeBuildId === build.id
                ? "bg-primary/10 border-primary shadow-lg text-white"
                : "bg-zinc-950/40 border-zinc-900 hover:border-zinc-800 text-zinc-400"
            }`}
          >
            <div className={`p-2.5 rounded-lg shrink-0 ${activeBuildId === build.id ? "bg-primary/20 text-primary" : "bg-zinc-900 text-zinc-500"}`}>
              {getBuildIcon(build.id, activeBuildId === build.id ? "text-primary" : "text-zinc-500")}
            </div>
            <div>
              <p className="text-[10px] font-mono font-bold tracking-widest text-primary uppercase">{build.role}</p>
              <h4 className="font-display font-extrabold text-sm text-zinc-100">{build.title}</h4>
            </div>
          </button>
        ))}
      </div>

      {/* BUILD DISPLAY GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* ACTIVE HERO SLOT: 5 columns */}
        <div className="lg:col-span-4 bg-zinc-950/60 border border-zinc-900 rounded-3xl p-6 relative overflow-hidden backdrop-blur shadow-xl">
          <div className="absolute top-0 right-0 py-1.5 px-3 bg-gradient-to-l from-primary/40 to-transparent border-bl text-[9px] font-mono font-bold tracking-wider text-white uppercase">
            ACTIVE LEAD
          </div>

          <div className="mb-6">
            <span className="text-[10px] font-mono font-bold text-zinc-500 block uppercase tracking-wider mb-1">
              COMMAND PERK (ACTIVE)
            </span>
            <div className="flex items-center gap-3">
              <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${activeBuild.activeSkill.avatarPlaceholderColor} flex items-center justify-center font-display font-black text-white text-lg shadow-lg`}>
                {activeBuild.activeSkill.name[0]}
              </div>
              <div>
                <h3 className="font-display font-extrabold text-xl text-white tracking-tight">{activeBuild.activeSkill.name}</h3>
                <span className="text-xs text-primary font-black tracking-wide uppercase font-mono">{activeBuild.activeSkill.skillName}</span>
              </div>
            </div>
          </div>

          <div className="bg-zinc-900/60 border border-zinc-850 rounded-xl p-4 mb-4">
            <p className="text-xs text-zinc-300 leading-relaxed font-sans">
              " {activeBuild.activeSkill.description} "
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <span className="text-[10px] font-mono font-bold text-zinc-500 block uppercase tracking-wider mb-1">
                COMBAT TAGLINE
              </span>
              <p className="text-xs text-zinc-400 font-semibold italic">
                "{activeBuild.tagline}"
              </p>
            </div>

            <div className="border-t border-zinc-900 pt-4">
              <span className="text-[10px] font-mono font-bold text-zinc-500 block uppercase tracking-wider mb-2">
                STRATEGIC EXECUTION
              </span>
              <p className="text-xs text-zinc-450 leading-relaxed font-sans">
                {activeBuild.strategy}
              </p>
            </div>
          </div>
        </div>

        {/* PASSIVE HERO SLOTS: 8 columns */}
        <div className="lg:col-span-8 space-y-4">
          <span className="text-xs font-mono font-bold text-zinc-500 block uppercase tracking-wider ml-1">
            PERK CHAIN (3 PASSIVE SLOTS)
          </span>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {activeBuild.passiveSkills.map((perk, index) => (
              <div 
                key={perk.name}
                id={`passive-slot-${perk.name.toLowerCase().replace(/ /g, "-")}`}
                className="bg-zinc-900/30 border border-zinc-900/80 hover:border-primary/20 rounded-2xl p-5 flex flex-col justify-between transition-all self-stretch min-h-[220px]"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className={`h-10 w-10 rounded-lg bg-gradient-to-br ${perk.avatarPlaceholderColor} flex items-center justify-center font-display font-black text-white text-md shadow-md`}>
                      {perk.name[0]}
                    </div>
                    <span className="text-[8px] font-mono font-bold tracking-widest text-primary uppercase bg-primary/10 border border-primary/20 rounded-full px-2 py-0.5">
                      SLOT 0{index + 1}
                    </span>
                  </div>

                  <h4 className="font-display font-extrabold text-sm text-white tracking-tight">{perk.name}</h4>
                  <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest block mb-3.5">
                    {perk.skillName}
                  </span>

                  <p className="text-xs text-zinc-400 leading-relaxed font-sans font-normal">
                    {perk.description}
                  </p>
                </div>

                <div className="border-t border-zinc-900/60 pt-3 mt-4 text-[10px] font-mono text-zinc-500 flex justify-between items-center">
                  <span>PERK RECOIL RESET</span>
                  <span className="text-green-500 bg-green-500/10 px-1.5 py-0.5 rounded text-[8px] font-bold">PASSIVE</span>
                </div>
              </div>
            ))}
          </div>
          
          {/* Fun competitive note banner */}
          <div className="bg-zinc-950 border border-dashed border-zinc-900 hover:border-primary/35 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 transition-colors">
            <div className="flex gap-3 items-start text-center sm:text-left">
              <div className="bg-primary/10 p-2 rounded-lg text-primary shrink-0 mx-auto sm:mx-0">
                <Users size={16} />
              </div>
              <div>
                <span className="font-display font-extrabold text-sm text-white block">Custom Guild Synergy Customizer</span>
                <p className="text-xs text-zinc-500 mt-1 max-w-lg leading-relaxed">
                  When playing inside full premade teams, ask your support member to slide their passive slot to include <span className="text-primary font-semibold">Olivia (Healing Perk)</span> to supply supplementary health when revives trigger.
                </p>
              </div>
            </div>
            
            <a 
              href="#sensitivity-tool"
              className="text-xs font-mono font-bold text-white bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 rounded-lg px-4 py-2 shrink-0 flex items-center gap-1 hover:text-primary transition-colors"
            >
              Tune Senses
              <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
