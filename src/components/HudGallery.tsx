import React, { useState } from "react";
import { HUD_LAYOUTS } from "../data";
import { HudLayout } from "../types";
import { Smartphone, Layout, Minimize2, Check, Star, Info } from "lucide-react";

export const HudGallery: React.FC = () => {
  const [selectedHudId, setSelectedHudId] = useState<string>("3-finger-rusher");

  const activeHud = HUD_LAYOUTS.find(h => h.id === selectedHudId) || HUD_LAYOUTS[0];

  return (
    <section id="hud-layouts" className="scroll-mt-20 py-12 border-t border-zinc-900 animate-fade-in">
      <div className="mb-10 text-center">
        <span className="text-xs font-bold tracking-[0.25em] text-primary uppercase">OPTIMAL CONTROL LAYOUTS</span>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1.5 tracking-tight">
          Best HUD <span className="text-primary">Layouts Gallery</span>
        </h2>
        <p className="text-zinc-400 mt-2 max-w-2xl mx-auto text-sm sm:text-base">
          Stop mistapping or colliding thumbs under combat stress. Select and copy standard esports-level layout configurations calibrated for different styles.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* TAB LIST & SPECIFICATIONS: 5 columns */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            {HUD_LAYOUTS.map(hud => (
              <button
                key={hud.id}
                id={`btn-hud-tab-${hud.id}`}
                onClick={() => setSelectedHudId(hud.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all relative overflow-hidden flex items-start gap-4 cursor-pointer ${
                  selectedHudId === hud.id
                    ? "bg-primary/10 border-primary shadow-lg shadow-primary/5"
                    : "bg-zinc-950/50 border-zinc-900 hover:border-zinc-800 text-zinc-400"
                }`}
              >
                {selectedHudId === hud.id && (
                  <div className="absolute top-0 right-0 h-4 w-4 bg-primary rounded-bl flex items-center justify-center text-white">
                    <Check size={10} className="stroke-[3]" />
                  </div>
                )}
                
                <div className={`mt-0.5 rounded-lg p-2 shrink-0 ${selectedHudId === hud.id ? "bg-primary/20 text-primary" : "bg-zinc-900 text-zinc-600"}`}>
                  <Smartphone size={20} />
                </div>

                <div>
                  <h4 className="font-display font-extrabold text-sm text-white">{hud.title}</h4>
                  <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-primary block mt-0.5">
                    {hud.id === '3-finger-rusher' ? '3 FINGERS' : hud.id === '4-finger-competitive' ? '4 FINGERS' : '2 FINGERS'}
                  </span>
                  <p className="text-xs text-zinc-400 mt-2 leading-relaxed line-clamp-2">
                    {hud.description}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* ACTIVE INTERACTIVE SPECIFICATION DISPLAY */}
          <div className="bg-zinc-950/80 border border-zinc-900 rounded-xl p-5 font-mono text-xs text-zinc-400 flex-1 flex flex-col justify-between mt-4">
            <div>
              <div className="flex justify-between items-center border-b border-zinc-900 pb-3 mb-4">
                <span className="font-bold text-zinc-300">BUTTON MEASUREMENTS</span>
                <span className="text-[10px] text-zinc-500 font-bold uppercase">Pixel Calibration</span>
              </div>

              <div className="space-y-2.5">
                <div className="flex justify-between border-b border-zinc-900/40 pb-2">
                  <span className="text-zinc-500">Fire Indicator Size:</span>
                  <span className="text-white font-bold">{activeHud.layoutSpecs.fireButtonSize}</span>
                </div>
                <div className="flex justify-between border-b border-zinc-900/40 pb-2">
                  <span className="text-zinc-500">Fire Button Center:</span>
                  <span className="text-white font-semibold">{activeHud.layoutSpecs.fireButtonPosition}</span>
                </div>
                <div className="flex justify-between border-b border-zinc-900/40 pb-2">
                  <span className="text-zinc-500">Gloo Wall Coordinate:</span>
                  <span className="text-white font-semibold">{activeHud.layoutSpecs.glooWallPosition}</span>
                </div>
                <div className="flex justify-between border-b border-zinc-900/40 pb-2">
                  <span className="text-zinc-500">Crouch Placement:</span>
                  <span className="text-white font-semibold">{activeHud.layoutSpecs.crouchButtonPosition}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Always Left Fire Trigger:</span>
                  <span className="text-primary font-bold uppercase">{activeHud.layoutSpecs.leftFireButton}</span>
                </div>
              </div>

              <div className="mt-5 space-y-1">
                <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold">PRIMARY ATTRIBUTES</span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeHud.primaryAttributes.map(attr => (
                    <span key={attr} className="bg-zinc-900 border border-zinc-805 text-zinc-350 rounded px-2 py-0.5 text-[10px] font-semibold flex items-center gap-1 font-sans">
                      <Star size={8} className="text-primary animate-pulse" />
                      {attr}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-zinc-900/60 flex gap-2">
              <Info size={14} className="text-primary shrink-0 mt-0.5" />
              <p className="text-[10px] text-zinc-500 leading-normal font-sans">
                {activeHud.visualGuide}
              </p>
            </div>
          </div>
        </div>

        {/* PHONE MOCKUP PREVIEW COLLATERAL: 7 columns */}
        <div className="lg:col-span-7 bg-zinc-950/40 border border-zinc-900 rounded-2xl p-6 flex flex-col justify-between min-h-[400px]">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-display font-extrabold text-primary text-sm tracking-tight flex items-center gap-2">
                <Layout size={16} /> Landscape HUD Overlay Simulator
              </h4>
              <span className="text-[10px] font-mono text-zinc-500 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
                SCALE: 16:9 SCREEN RATIO
              </span>
            </div>
            
            <p className="text-xs text-zinc-400 mb-6 font-sans">
              Visually matching button locations mapped inside standard touch chassis. Turn your device horizontally and align triggers to match.
            </p>
          </div>

          {/* SMARTPHONE CANVAS MOCKUP */}
          <div className="relative aspect-video max-w-lg mx-auto w-full bg-zinc-950 border-[6px] border-zinc-800 rounded-[28px] overflow-hidden shadow-2xl flex items-center justify-center p-2">
            {/* Notch */}
            <div className="absolute top-1/2 -left-1 transform -translate-y-1/2 w-2 h-10 bg-zinc-800 rounded-r-md z-10" />
            
            {/* Mock Game Battlefield Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#18181b_1px,transparent_1px),linear-gradient(to_bottom,#18181b_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] opacity-30 pointer-events-none" />
            <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-zinc-950/70 pointer-events-none" />

            {/* Left Hand Indicator Shadow */}
            <div className="absolute left-3 top-3 bg-zinc-900/20 border border-dashed border-zinc-800/60 rounded px-2 py-1 text-[9px] font-mono text-zinc-600 pointer-events-none">
              LEFT THUMB ZONE
            </div>

            {/* Right Hand Indicator Shadow */}
            <div className="absolute right-3 top-3 bg-zinc-900/20 border border-dashed border-zinc-800/60 rounded px-2 py-1 text-[9px] font-mono text-zinc-600 pointer-events-none">
              RIGHT THUMB ZONE
            </div>

            {/* Simulated Joystick */}
            <div className="absolute left-[15%] bottom-[15%] h-14 w-14 rounded-full border border-dashed border-zinc-700/60 bg-zinc-950/30 flex items-center justify-center pointer-events-none">
              <div className="h-6 w-6 rounded-full bg-zinc-800 border border-zinc-700" />
            </div>

            {/* DYNAMIC HUD BUTTONS SIMULATED */}
            
            {/* 1. RIGHT FIRE BUTTON */}
            <div 
              className="absolute bg-primary/20 border-2 border-primary rounded-full flex flex-col items-center justify-center text-white cursor-help transition-all duration-500 ease-out shadow-neon z-20 pointer-events-none animate-pulse"
              style={{
                width: activeHud.id === "2-finger-speed" ? "48px" : "38px",
                height: activeHud.id === "2-finger-speed" ? "48px" : "38px",
                right: activeHud.id === "4-finger-competitive" ? "20%" : "12%",
                bottom: activeHud.id === "2-finger-speed" ? "14%" : "18%"
              }}
            >
              <span className="font-sans font-bold text-[8px] sm:text-[9px]">FIRE</span>
              <span className="text-[7px] font-mono text-zinc-400 font-bold leading-none">{activeHud.layoutSpecs.fireButtonSize.replace(" to ", "-")}</span>
            </div>

            {/* 2. GLOO WALL TRIGGER */}
            <div 
              className="absolute bg-blue-500/20 border-2 border-blue-500 rounded-xl flex flex-col items-center justify-center text-blue-300 cursor-help transition-all duration-500 ease-out z-20 pointer-events-none"
              style={{
                width: activeHud.id === "2-finger-speed" ? "40px" : "44px",
                height: activeHud.id === "2-finger-speed" ? "40px" : "44px",
                left: activeHud.id === "3-finger-rusher" ? "8%" : activeHud.id === "4-finger-competitive" ? "12%" : "8%",
                top: activeHud.id === "3-finger-rusher" ? "8%" : activeHud.id === "4-finger-competitive" ? "30%" : "auto",
                bottom: activeHud.id === "2-finger-speed" ? "14%" : "auto"
              }}
            >
              <Smartphone size={10} className="mb-0.5 text-blue-400" />
              <span className="font-sans font-black text-[7px] leading-none">GLOO</span>
            </div>

            {/* 3. CROUCH BUTTON */}
            <div 
              className="absolute bg-amber-500/20 border border-amber-500 rounded-full flex items-center justify-center text-amber-200 cursor-help transition-all duration-500 ease-out z-20 pointer-events-none"
              style={{
                width: "30px",
                height: "30px",
                right: activeHud.id === "4-finger-competitive" ? "8%" : "23%",
                top: activeHud.id === "4-finger-competitive" ? "10%" : "auto",
                bottom: "10%"
              }}
            >
              <span className="font-sans font-extrabold text-[8px]">SIT</span>
            </div>

            {/* 4. JUMP TRIGGER */}
            <div 
              className="absolute bg-purple-500/20 border border-purple-500 rounded-lg flex items-center justify-center text-purple-200 cursor-help transition-all duration-500 ease-out z-20 pointer-events-none"
              style={{
                width: "32px",
                height: "32px",
                right: activeHud.id === "3-finger-rusher" ? "6%" : "6%",
                top: activeHud.id === "3-finger-rusher" ? "12%" : activeHud.id === "4-finger-competitive" ? "52%" : "38%"
              }}
            >
              <span className="font-sans font-bold text-[8px]">JUMP</span>
            </div>

            {/* 5. WEAPON QUICK SWITCH TRIGGER (Only present on 3 & 4 finger usually) */}
            {(activeHud.id !== "2-finger-speed") && (
              <div 
                className="absolute bg-sky-500/10 border border-sky-400 rounded px-2.5 py-1 flex items-center justify-center text-sky-200 cursor-help transition-all duration-500 ease-out z-10 pointer-events-none"
                style={{
                  top: "12%",
                  left: activeHud.id === "4-finger-competitive" ? "42%" : "44%",
                  transform: "translateX(-50%)"
                }}
              >
                <span className="font-sans font-bold text-[7px] tracking-wide">QUICK SWITCH</span>
              </div>
            )}

            {/* 6. LEFT FIRE BUTTON */}
            {activeHud.layoutSpecs.leftFireButton.toLowerCase().includes("on") && (
              <div 
                className="absolute bg-primary/15 border border-dashed border-primary rounded-full flex items-center justify-center text-white cursor-help transition-all duration-500 ease-out z-20 pointer-events-none"
                style={{
                  width: "32px",
                  height: "32px",
                  top: "12%",
                  left: "14%"
                }}
              >
                <span className="font-sans font-black text-[7px]">L-FIRE</span>
              </div>
            )}

            {/* Player feedback coordinate text */}
            <div className="absolute bottom-2 text-center text-[7px] text-zinc-500 font-mono tracking-widest leading-none pointer-events-none">
              INTELLIGENT SEAMLESS INTERACTION SCHEMATIC
            </div>
          </div>

          <div className="mt-4 text-center">
            <span className="text-[10px] text-zinc-500 italic block">
              💡 Drag sliders/triggers on your actual device layout to match these exact percentages relative to your edge guides.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
