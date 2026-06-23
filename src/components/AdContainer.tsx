import React from "react";
import { Info, HelpCircle } from "lucide-react";

interface AdContainerProps {
  type: "sidebar" | "banner";
  className?: string;
  id?: string;
}

export const AdContainer: React.FC<AdContainerProps> = ({ type, className = "", id }) => {
  return (
    <div
      id={id || `ad-space-${type}`}
      className={`relative overflow-hidden rounded-xl border border-dashed border-zinc-800 bg-zinc-950/40 p-4 font-mono text-xs transition-colors duration-200 hover:border-primary/35 ${
        type === "sidebar"
          ? "h-[300px] flex flex-col justify-between items-center text-center"
          : "w-full py-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left"
      } ${className}`}
    >
      {/* Cybersecurity pattern indicator */}
      <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-zinc-800 via-primary/40 to-zinc-800" />
      <div className="absolute -right-8 -bottom-8 h-16 w-16 rounded-full bg-primary/5 blur-xl pointer-events-none" />

      {type === "sidebar" ? (
        <>
          <div className="flex w-full items-center justify-between text-zinc-500">
            <span className="text-[10px] tracking-widest text-primary font-bold">ADVERTISING</span>
            <Info size={14} className="hover:text-zinc-300 cursor-help" title="Replace this markup with your Google AdSense code." />
          </div>
          
          <div className="my-auto flex flex-col items-center">
            <div className="mb-2 rounded-lg bg-zinc-900 px-3 py-1.5 font-bold border border-zinc-800 text-zinc-400">
              300 x 250
            </div>
            <p className="max-w-[180px] text-[11px] leading-relaxed text-zinc-500">
              Replace this node with your AdSense iframe or script.
            </p>
          </div>

          <p className="text-[9px] text-zinc-600 uppercase tracking-tight">
            Ready for Google AdSense
          </p>
        </>
      ) : (
        <>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="rounded-sm bg-zinc-900 border border-zinc-800 px-2 py-0.5 text-[10px] font-bold text-primary tracking-wider">
                BANNER AD
              </span>
              <span className="text-zinc-400 font-semibold text-[13px]">Monetization Placeholder (728 x 90)</span>
            </div>
            <p className="text-[11px] text-zinc-500 max-w-xl">
              This space is optimized for responsive leaderboard advertisements. Copy-paste your script block within this component to begin scaling revenue.
            </p>
          </div>

          <div className="flex items-center gap-3 self-center shrink-0">
            <div className="hidden md:block rounded bg-zinc-900 border border-zinc-800 px-3 py-2 text-center text-[10px]">
              <div className="text-zinc-500">FORMAT</div>
              <div className="font-bold text-zinc-300">RESPONSIVE</div>
            </div>
            <a 
              href="#about"
              className="rounded border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 hover:text-white transition-colors px-3 py-1.5 text-[11px] text-zinc-300 flex items-center gap-1.5"
            >
              <HelpCircle size={12} />
              Setup Guide
            </a>
          </div>
        </>
      )}
    </div>
  );
};
