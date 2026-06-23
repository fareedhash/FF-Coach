import React, { useState, useEffect } from "react";
import { POPULAR_DEVICES, calculateSensitivities } from "../data";
import { SensitivitySettings, PresetDevice } from "../types";
import { 
  Sliders, 
  Smartphone, 
  Cpu, 
  Check, 
  Copy, 
  RefreshCw, 
  Zap, 
  Target,
  Eye,
  Info
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const SensitivityGenerator: React.FC = () => {
  // Form State
  const [selectedBrand, setSelectedBrand] = useState<string>("Apple");
  const [deviceOption, setDeviceOption] = useState<string>("preset"); // 'preset' or 'custom'
  const [selectedDevice, setSelectedDevice] = useState<string>(POPULAR_DEVICES[0].model);
  const [customModel, setCustomModel] = useState<string>("");
  const [customDpi, setCustomDpi] = useState<number>(390);
  const [playstylePreference, setPlaystylePreference] = useState<"precision" | "speed">("speed");
  const [sensScale, setSensScale] = useState<100 | 200>(100);
  
  // Calculation Outcome
  const [generatedSens, setGeneratedSens] = useState<SensitivitySettings | null>(null);
  const [copiedSetting, setCopiedSetting] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [deviceMetadata, setDeviceMetadata] = useState<{
    dpiRecommended: number;
    dpiDefault: number;
    screenSize: string;
  } | null>(null);

  // Brands extracted uniquely
  const brands = Array.from(new Set(POPULAR_DEVICES.map(d => d.brand)));

  // Filtered devices based on brand
  const filteredDevices = POPULAR_DEVICES.filter(d => d.brand === selectedBrand);

  // Handle Preset selection change
  useEffect(() => {
    if (deviceOption === "preset") {
      const match = POPULAR_DEVICES.find(d => d.model === selectedDevice);
      if (match) {
        setCustomDpi(match.dpiDefault);
      }
    }
  }, [selectedDevice, deviceOption]);

  // Initial Calculation
  useEffect(() => {
    handleGenerate();
  }, []);

  const handleGenerate = () => {
    setIsGenerating(true);
    
    // Fake nice simulation
    setTimeout(() => {
      let finalModelName = "";
      let finalDpi = customDpi;
      
      if (deviceOption === "preset") {
        const match = POPULAR_DEVICES.find(d => d.model === selectedDevice);
        if (match) {
          finalModelName = match.model;
          finalDpi = match.dpiDefault;
          setDeviceMetadata({
            dpiDefault: match.dpiDefault,
            dpiRecommended: match.dpiRecommended,
            screenSize: match.screenSize
          });
        }
      } else {
        finalModelName = customModel || "Generic Gaming Client";
        // Simple heuristics for custom DPI recommendations
        const recommendedDpi = finalDpi > 480 ? finalDpi : Math.round(finalDpi * 1.15);
        setDeviceMetadata({
          dpiDefault: finalDpi,
          dpiRecommended: recommendedDpi,
          screenSize: "Generic Display (6.4\")"
        });
      }

      const results = calculateSensitivities(finalModelName, finalDpi, playstylePreference);
      setGeneratedSens(results);
      setIsGenerating(false);
    }, 600);
  };

  const getScaledSens = (value: number) => {
    return sensScale === 200 ? Math.min(200, Math.round(value * 2)) : value;
  };

  const copyToClipboard = (type: string, settings: SensitivitySettings) => {
    const textToCopy = `[Free Fire Pro Sensitivity settings for ${deviceOption === "preset" ? selectedDevice : customModel || "Custom Device"}]
Scale Limit: 0 - ${sensScale}
General: ${getScaledSens(settings.general)}
Red Dot: ${getScaledSens(settings.redDot)}
2x Scope: ${getScaledSens(settings.scope2x)}
4x Scope: ${getScaledSens(settings.scope4x)}
Sniper Scope: ${getScaledSens(settings.sniper)}
Free Look: ${getScaledSens(settings.freeLook)}
Recommended DPI: ${deviceMetadata?.dpiRecommended || "Default"}
Generated via Free Fire Gaming Guide`;

    navigator.clipboard.writeText(textToCopy);
    setCopiedSetting(type);
    setTimeout(() => setCopiedSetting(null), 2500);
  };

  return (
    <section id="sensitivity-tool" className="scroll-mt-20 py-12">
      <div className="mb-10 text-center">
        <span className="text-xs font-bold tracking-[0.25em] text-primary uppercase font-mono">
          CALIBRATION ENGINE
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1.5 tracking-tight">
          Interactive <span className="text-primary">Sensitivity Generator</span>
        </h2>
        <p className="text-zinc-400 mt-3 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed animate-fade-in">
          Unlock maximum auto-aim locking potential. Input your device properties below, and our customized esports algoritm will generate optimal sensitivity variables.
        </p>
      </div>

      <div id="calculator-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* INPUT PANEL - 5 columns */}
        <div className="lg:col-span-5 bg-zinc-950/70 border border-zinc-900 rounded-2xl p-6 shadow-xl relative backdrop-blur-md">
          <div className="absolute top-0 left-6 h-[2px] w-24 bg-primary" />
          
          <h3 className="text-lg font-display font-bold text-white mb-6 flex items-center gap-2">
            <Sliders size={18} className="text-primary" />
            Device Configuration
          </h3>

          <div className="space-y-5">
            {/* Device Source Type */}
            <div>
              <label id="lbl-device-option" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                Device Input Method
              </label>
              <div className="grid grid-cols-2 gap-2 bg-zinc-900 p-1 rounded-lg">
                <button
                  type="button"
                  id="btn-option-preset"
                  onClick={() => setDeviceOption("preset")}
                  className={`py-2 text-xs font-bold rounded-md transition-all cursor-pointer ${
                    deviceOption === "preset"
                      ? "bg-zinc-800 text-white border border-zinc-700/60 shadow-md"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  Popular Presets
                </button>
                <button
                  type="button"
                  id="btn-option-custom"
                  onClick={() => setDeviceOption("custom")}
                  className={`py-2 text-xs font-bold rounded-md transition-all cursor-pointer ${
                    deviceOption === "custom"
                      ? "bg-zinc-800 text-white border border-zinc-700/60 shadow-md"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  Custom Tweak
                </button>
              </div>
            </div>

            {/* If Preset Selected */}
            {deviceOption === "preset" ? (
              <div className="space-y-4">
                {/* Brand Selection */}
                <div>
                  <label id="lbl-brand" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                    Select Brand
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {brands.map(brand => (
                      <button
                        key={brand}
                        id={`btn-brand-${brand}`}
                        onClick={() => {
                          setSelectedBrand(brand);
                          const matchingDevs = POPULAR_DEVICES.filter(d => d.brand === brand);
                          if (matchingDevs.length > 0) {
                            setSelectedDevice(matchingDevs[0].model);
                          }
                        }}
                        className={`px-3 py-1.5 rounded text-xs font-bold transition-all border cursor-pointer ${
                          selectedBrand === brand
                            ? "bg-primary/10 text-primary border-primary/40"
                            : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:border-zinc-700 hover:text-zinc-200"
                        }`}
                      >
                        {brand}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Model Dropdown */}
                <div>
                  <label id="lbl-model" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                    Device Model
                  </label>
                  <select
                    id="select-device-model"
                    value={selectedDevice}
                    onChange={(e) => setSelectedDevice(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 text-zinc-200 rounded-lg p-2.5 text-sm font-semibold focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary cursor-pointer"
                  >
                    {filteredDevices.map(d => (
                      <option key={d.model} value={d.model}>
                        {d.model} ({d.screenSize})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ) : (
              /* Custom device values */
              <div className="space-y-4">
                <div>
                  <label id="lbl-custom-model" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                    Enter Device Name
                  </label>
                  <input
                    type="text"
                    id="input-custom-model"
                    placeholder="e.g. Realme GT Neo 5, OnePlus 11"
                    value={customModel}
                    onChange={(e) => setCustomModel(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 text-zinc-200 placeholder-zinc-650 rounded-lg p-2.5 text-sm font-semibold focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label id="lbl-custom-dpi" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                      Current Screen DPI / Width
                    </label>
                    <span className="text-xs font-mono font-bold text-primary bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
                      {customDpi} DPI
                    </span>
                  </div>
                  <input
                    type="range"
                    id="range-custom-dpi"
                    min="320"
                    max="600"
                    step="5"
                    value={customDpi}
                    onChange={(e) => setCustomDpi(Number(e.target.value))}
                    className="w-full h-1 bg-zinc-805 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-[10px] text-zinc-600 font-mono mt-1">
                    <span>320 (Standard)</span>
                    <span>480 (Mid high)</span>
                    <span>600 (Extreme speed)</span>
                  </div>
                </div>
              </div>
            )}

            {/* Playstyle preference toggle */}
            <div>
              <label id="lbl-playstyle" className="block text-xs font-semibold text-primary uppercase tracking-wider mb-3 flex items-center gap-1.5 font-mono">
                <Zap size={12} /> Playstyle Tuning Mode
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  id="btn-playstyle-precision"
                  onClick={() => setPlaystylePreference("precision")}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all cursor-pointer ${
                    playstylePreference === "precision"
                      ? "bg-primary/10 border-primary text-white"
                      : "bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:border-zinc-700/60"
                  }`}
                >
                  <Target size={18} className={`mb-1.5 ${playstylePreference === "precision" ? "text-primary" : "text-zinc-500"}`} />
                  <span className="font-bold text-xs font-display">Precision Mode</span>
                  <span className="text-[9px] text-zinc-500 mt-0.5 leading-tight">Fewer headshot oversights. Great for Snipers.</span>
                </button>

                <button
                  type="button"
                  id="btn-playstyle-speed"
                  onClick={() => setPlaystylePreference("speed")}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all cursor-pointer ${
                    playstylePreference === "speed"
                      ? "bg-primary/10 border-primary text-white"
                      : "bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:border-zinc-700/60"
                  }`}
                >
                  <Zap size={18} className={`mb-1.5 ${playstylePreference === "speed" ? "text-primary" : "text-zinc-500"}`} />
                  <span className="font-bold text-xs font-display">Extreme Speed</span>
                  <span className="text-[9px] text-zinc-500 mt-0.5 leading-tight">High drag ratios. Best for SMGs & Shotguns.</span>
                </button>
              </div>
            </div>

            {/* Sensitivity Tuning Range Selection */}
            <div>
              <label id="lbl-sens-scale" className="block text-xs font-semibold text-primary uppercase tracking-wider mb-3 flex items-center gap-1.5 font-mono">
                <Sliders size={12} /> Sensitivity scale limit
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  id="btn-scale-100"
                  onClick={() => setSensScale(100)}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all cursor-pointer ${
                    sensScale === 100
                      ? "bg-primary/10 border-primary text-white font-bold"
                      : "bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:border-zinc-700/60"
                  }`}
                >
                  <span className="font-extrabold text-sm text-primary mb-0.5">0 - 100</span>
                  <span className="font-bold text-xs text-zinc-300 font-display">Standard Mode</span>
                  <span className="text-[9px] text-zinc-550 mt-0.5 leading-snug">Default Free Fire core limit.</span>
                </button>

                <button
                  type="button"
                  id="btn-scale-200"
                  onClick={() => setSensScale(200)}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all cursor-pointer ${
                    sensScale === 200
                      ? "bg-primary/10 border-primary text-white font-bold"
                      : "bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:border-zinc-700/60"
                  }`}
                >
                  <span className="font-extrabold text-sm text-primary mb-0.5">0 - 200</span>
                  <span className="font-bold text-xs text-zinc-300 font-display">Overdrive Mode</span>
                  <span className="text-[9px] text-zinc-550 mt-0.5 leading-snug">Extended 2x speed calibration.</span>
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="button"
              id="btn-generate"
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full bg-primary hover:bg-primary/85 text-white font-display font-extrabold rounded-xl py-3.5 mt-2 flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg hover:shadow-neon"
            >
              <RefreshCw size={16} className={isGenerating ? "animate-spin" : ""} />
              {isGenerating ? "CALIBRATING VALUES..." : "GENERATE ESC SENSITIVITY"}
            </button>
          </div>
        </div>

        {/* OUTPUT PORTAL - 7 columns */}
        <div className="lg:col-span-7 bg-zinc-900/40 border border-zinc-900 rounded-2xl p-6 relative flex flex-col justify-between self-stretch">
          <div className="absolute top-0 right-6 h-[2px] w-24 bg-zinc-800" />
          
          <AnimatePresence mode="wait">
            {generatedSens && (
              <motion.div
                key={isGenerating ? "loading" : "results"}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 flex-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-zinc-800/80 pb-4 mb-5">
                    <div>
                      <span className="text-[10px] uppercase font-mono font-semibold tracking-wider text-green-400 bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded">
                        COMPUTED PRO STANDARD
                      </span>
                      <h4 className="font-display font-bold text-white text-base sm:text-lg mt-1">
                        Settings loaded for {deviceOption === "preset" ? selectedDevice : customModel || "Custom Client"}
                      </h4>
                    </div>

                    <button
                      type="button"
                      id="btn-copy-sensitivities"
                      onClick={() => copyToClipboard("all", generatedSens)}
                      className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-750 text-xs font-bold text-zinc-200 border border-zinc-700 flex items-center gap-1.5 transition-all w-full sm:w-auto justify-center cursor-pointer"
                    >
                      {copiedSetting === "all" ? (
                        <>
                          <Check size={13} className="text-green-400" />
                          <span className="text-green-400 font-display">Settings Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} />
                          <span className="font-display">Copy Settings</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Sensitivity grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
                    {[
                      { label: "General", val: getScaledSens(generatedSens.general), desc: "Sights rotate speed", icon: Cpu },
                      { label: "Red Dot", val: getScaledSens(generatedSens.redDot), desc: "Recoil stabilization", icon: Target },
                      { label: "2x Scope", val: getScaledSens(generatedSens.scope2x), desc: "Mid scope tracking", icon: Eye },
                      { label: "4x Scope", val: getScaledSens(generatedSens.scope4x), desc: "High frame combat", icon: Sliders },
                      { label: "Sniper", val: getScaledSens(generatedSens.sniper), desc: "Precise headlock", icon: Target },
                      { label: "Free Look", val: getScaledSens(generatedSens.freeLook), desc: "360 circle awareness", icon: Eye },
                    ].map((item, index) => (
                      <div 
                        key={item.label}
                        className="bg-zinc-900/60 border border-zinc-900 hover:border-primary/20 rounded-xl p-3.5 flex flex-col justify-between transition-all"
                      >
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs text-zinc-400 font-bold tracking-tight">{item.label}</span>
                          <item.icon size={12} className="text-zinc-600" />
                        </div>
                        <div className="my-2 flex items-baseline gap-1.5">
                          <span className="text-3xl font-display font-extrabold text-white tracking-tight">
                            {item.val}
                          </span>
                          <span className="text-[10px] text-primary font-bold font-mono">/ {sensScale}</span>
                        </div>
                        {/* Custom visual mini-progress bar */}
                        <div className="w-full bg-zinc-950 rounded-full h-1.5 mb-2 overflow-hidden">
                          <div 
                            className="bg-gradient-to-r from-primary to-rose-450 h-1.5 rounded-full transition-all duration-500"
                            style={{ width: `${(item.val / sensScale) * 100}%` }}
                          />
                        </div>
                        <span className="text-[10px] text-zinc-500 leading-tight block">{item.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Simulated Game Settings Screen UI Mockup */}
                <div className="bg-zinc-950/90 rounded-xl border border-zinc-900/80 p-4 font-mono text-[11px] text-zinc-400 relative overflow-hidden">
                  <div className="flex items-center justify-between border-b border-zinc-850 pb-2 mb-3">
                    <span className="font-bold text-[10px] text-zinc-500 tracking-wider">GAME SETTINGS PREVIEW MOCK</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                  </div>
                  
                  <div className="space-y-2.5">
                    {[
                      { name: "General", val: getScaledSens(generatedSens.general) },
                      { name: "Red Dot", val: getScaledSens(generatedSens.redDot) },
                      { name: "2X Scope", val: getScaledSens(generatedSens.scope2x) },
                      { name: "4X Scope", val: getScaledSens(generatedSens.scope4x) },
                      { name: "Sniper Scope", val: getScaledSens(generatedSens.sniper) },
                      { name: "Free Look", val: getScaledSens(generatedSens.freeLook) }
                    ].map(mock => {
                      const mockPercentage = (mock.val / sensScale) * 100;
                      return (
                        <div key={mock.name} className="flex items-center justify-between">
                          <span className="w-24 text-zinc-300 font-medium">{mock.name}</span>
                          <div className="flex-1 mx-3 h-2 bg-zinc-900 border border-zinc-800 rounded relative">
                            <div 
                              className="absolute top-0 left-0 bottom-0 bg-primary"
                              style={{ width: `${mockPercentage}%` }}
                            />
                            <div 
                              className="absolute h-3.5 w-1.5 bg-white border border-zinc-800 rounded -mt-[3px] shadow transition-all duration-300"
                              style={{ left: `calc(${mockPercentage}% - 3px)` }}
                            />
                          </div>
                          <span className="w-6 text-right font-bold text-white">{mock.val}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Recommended Tweaks Guide */}
                {deviceMetadata && (
                  <div className="mt-4 bg-zinc-900/50 rounded-xl border border-zinc-800/40 p-4 flex gap-3 h-fit items-start">
                    <Info size={18} className="text-primary shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <span className="font-bold text-white block mb-0.5">Recommended Hardware Tweak</span>
                      <p className="text-zinc-500 leading-relaxed font-sans">
                        To lock maximum headshots, go to your phone's Developer Options and calibrate your <span className="text-primary font-semibold">Minimum Width (DPI)</span> from {deviceMetadata.dpiDefault} to <span className="text-white font-bold">{deviceMetadata.dpiRecommended}</span>. This increases screen touch coordinate density.
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
