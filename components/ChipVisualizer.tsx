import React, { useState, useEffect } from 'react';
import { StageId } from '../types';
import { 
  Thermometer, Disc, Layers, ScanLine, Scissors, 
  Syringe, Grid, Box, Target, Zap, Waves, Wind, Droplets
} from 'lucide-react';

interface VisualizerProps {
  stageId: StageId;
}

const ChipVisualizer: React.FC<VisualizerProps> = ({ stageId }) => {
  const [animationStep, setAnimationStep] = useState(0);
  const [isLithoActive, setIsLithoActive] = useState(false);
  const [isDepositionActive, setIsDepositionActive] = useState(false);

  useEffect(() => {
    setAnimationStep(0);
    setIsLithoActive(false);
    setIsDepositionActive(false);
    const timer = setTimeout(() => setAnimationStep(1), 100);
    return () => clearTimeout(timer);
  }, [stageId]);

  const renderContent = () => {
    switch (stageId) {
      case StageId.PURIFICATION:
        return (
          <div className="flex flex-col items-center justify-center h-full space-y-8">
            <div className="flex gap-4">
              <div className="p-4 bg-amber-900/30 rounded-lg border border-amber-600 flex flex-col items-center">
                 <div className="text-2xl mb-2">⏳</div>
                 <div className="text-[10px] text-amber-200 uppercase">Quartz Sand</div>
              </div>
              <div className="flex items-center text-amber-500 animate-pulse">➔</div>
              <div className={`p-4 bg-blue-900/30 rounded-lg border border-blue-400 flex flex-col items-center transition-all duration-1000 ${animationStep > 0 ? 'scale-110 shadow-[0_0_20px_#60a5fa]' : ''}`}>
                 <div className="text-2xl mb-2">💎</div>
                 <div className="text-[10px] text-blue-200 uppercase">99.999999999% Si</div>
              </div>
            </div>
            <div className="relative w-64 h-24 bg-slate-800 rounded-xl overflow-hidden border border-slate-700">
               <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-transparent"></div>
               <div className="absolute top-1/2 -translate-y-1/2 left-4 text-xs font-mono text-amber-500">电弧炉提纯中...</div>
               <div className={`absolute bottom-0 h-1 bg-blue-400 transition-all duration-[2000ms] ${animationStep > 0 ? 'w-full' : 'w-0'}`}></div>
            </div>
          </div>
        );

      case StageId.INGOT_GROWTH:
        return (
          <div className="flex flex-col items-center justify-center h-full">
            <div className="relative w-40 h-72 bg-slate-800 border-4 border-slate-700 rounded-t-3xl overflow-hidden shadow-2xl">
               {/* Molten Pool */}
               <div className="absolute bottom-0 w-full h-1/4 bg-gradient-to-t from-orange-700 to-orange-500 blur-sm">
                  <div className="w-full h-full bg-orange-400/30 animate-pulse"></div>
               </div>
               
               {/* Seed & Ingot */}
               <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center transition-all duration-[4000ms] ease-linear ${animationStep > 0 ? 'translate-y-[-40%]' : 'translate-y-[60%]'}`}>
                  {/* Seed Crystal */}
                  <div className="w-4 h-8 bg-blue-300 rounded-t-sm shadow-[0_0_10px_cyan]"></div>
                  {/* Growing Ingot */}
                  <div className="w-24 h-64 bg-gradient-to-r from-gray-500 via-gray-300 to-gray-500 rounded-b-xl border-x border-gray-400 relative">
                     <div className="absolute inset-0 bg-white/10 animate-[pulse_3s_infinite]"></div>
                  </div>
               </div>
            </div>
            <div className="mt-4 text-orange-400 font-bold animate-pulse">直拉法 (CZ Method) - 1420°C</div>
          </div>
        );

      case StageId.WAFER_PROCESSING:
        return (
          <div className="flex flex-col items-center justify-center h-full relative">
            {/* CMP Polishing Head */}
            <div className={`w-32 h-12 bg-slate-700 border-b-4 border-gray-500 rounded-t-lg transition-all duration-500 ${animationStep > 0 ? 'translate-y-16 animate-[spin_2s_linear_infinite]' : ''}`}>
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-8 bg-slate-600"></div>
            </div>
            
            {/* Wafer */}
            <div className={`mt-20 w-48 h-48 rounded-full bg-gradient-to-br from-gray-300 to-gray-500 border-2 border-white shadow-xl flex items-center justify-center transition-all duration-1000 ${animationStep > 0 ? 'scale-100' : 'scale-0 opacity-0'}`}>
               {/* Reflection effect */}
               <div className="w-full h-full rounded-full bg-white/20 blur-xl animate-pulse"></div>
               <span className="absolute text-[10px] font-bold text-gray-700 tracking-[0.2em]">POLISHED MIRROR</span>
            </div>
            
            <div className="absolute bottom-10 flex gap-4 text-xs">
               <span className="px-2 py-1 bg-blue-900 rounded border border-blue-500">1. 线锯切割</span>
               <span className={`px-2 py-1 bg-cyan-900 rounded border border-cyan-500 transition-opacity duration-1000 ${animationStep > 0 ? 'opacity-100' : 'opacity-0'}`}>2. CMP 抛光</span>
            </div>
          </div>
        );

      case StageId.DEPOSITION:
        return (
          <div className="flex flex-col items-center justify-center h-full relative overflow-hidden">
             {/* Chamber Frame */}
             <div className="absolute inset-x-10 top-10 bottom-24 border-2 border-slate-700 rounded-3xl bg-slate-900/40 backdrop-blur-sm z-0">
               {/* Reflection */}
               <div className="absolute top-0 left-1/4 w-1/2 h-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12"></div>
             </div>

             {/* Gas Nozzles (Top) */}
             <div className="absolute top-14 flex gap-8 z-10">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className="w-4 h-6 bg-slate-600 rounded-t-sm"></div>
                    {/* Gas Particles */}
                    {isDepositionActive && (
                      <div className="flex flex-col items-center">
                         {[...Array(12)].map((_, j) => (
                           <div 
                             key={j} 
                             className="w-1.5 h-1.5 bg-purple-400 rounded-full blur-[1px] absolute animate-[fall_2s_linear_infinite]"
                             style={{ 
                               top: '24px',
                               animationDelay: `${j * 0.2 + i * 0.5}s`,
                               opacity: 0 
                             }}
                           ></div>
                         ))}
                      </div>
                    )}
                  </div>
                ))}
             </div>

             {/* Heated Pedestal & Wafer (Bottom) */}
             <div className="absolute bottom-28 w-56 h-32 flex flex-col items-center z-10">
                {/* Wafer */}
                <div className="relative w-48 h-8 flex items-end">
                   {/* Substrate */}
                   <div className="absolute inset-x-0 bottom-0 h-4 bg-gray-600 rounded-t-sm border-t border-gray-500"></div>
                   {/* Growing Film */}
                   <div 
                      className={`absolute inset-x-0 bottom-4 bg-gradient-to-t from-purple-600 to-purple-400 transition-all duration-[5s] ease-out rounded-t-sm shadow-[0_-2px_10px_rgba(168,85,247,0.4)]`}
                      style={{ height: isDepositionActive ? '16px' : '0px', opacity: isDepositionActive ? 1 : 0 }}
                   ></div>
                </div>
                {/* Heater */}
                <div className="w-56 h-10 bg-slate-800 border-t-2 border-orange-500/50 rounded-b-xl relative shadow-[0_10px_20px_rgba(0,0,0,0.5)]">
                   <div className={`absolute inset-0 bg-orange-600/20 blur-md transition-opacity duration-1000 ${isDepositionActive ? 'opacity-100 animate-pulse' : 'opacity-0'}`}></div>
                </div>
             </div>

             {/* Controls */}
             <div className="absolute bottom-6 z-40">
                <button 
                 onClick={() => {
                   setIsDepositionActive(false);
                   setTimeout(() => setIsDepositionActive(true), 50);
                 }}
                 className={`px-8 py-2 rounded-full font-bold flex items-center gap-2 transition-all shadow-lg ${isDepositionActive ? 'bg-purple-900 text-purple-400' : 'bg-purple-600 hover:bg-purple-500 text-white'}`}
                >
                  <Wind size={18} className={isDepositionActive ? "animate-spin" : ""} />
                  {isDepositionActive ? '反应室工作开启...' : '启动沉积 (CVD)'}
                </button>
             </div>

             <style>{`
               @keyframes fall {
                 0% { transform: translateY(0) scale(1); opacity: 0.8; }
                 80% { opacity: 0.6; }
                 100% { transform: translateY(120px) scale(0.5); opacity: 0; }
               }
             `}</style>
          </div>
        );

      case StageId.PHOTOLITHOGRAPHY:
        return (
          <div className="flex flex-col items-center justify-center h-full relative overflow-hidden">
            {/* 1. EUV Scanner Structure */}
            <div className="absolute top-4 w-48 h-20 bg-slate-800 border-2 border-indigo-500/50 rounded-xl z-20 flex flex-col items-center justify-center">
               <div className="text-[10px] text-indigo-400 font-mono mb-2">EUV LIGHT SOURCE (13.5nm)</div>
               <div className={`w-12 h-1.5 bg-indigo-500 shadow-[0_0_15px_#6366f1] rounded-full transition-opacity ${isLithoActive ? 'opacity-100 animate-pulse' : 'opacity-20'}`}></div>
            </div>

            {/* 2. Mask/Reticle */}
            <div className="absolute top-28 w-40 h-4 bg-black border border-slate-600 z-20 overflow-hidden">
               <div className={`w-full h-full bg-[repeating-linear-gradient(90deg,transparent,transparent_10px,rgba(255,255,255,0.1)_10px,rgba(255,255,255,0.1)_12px)] ${isLithoActive ? 'animate-[translate-x_2s_linear_infinite]' : ''}`}></div>
            </div>
            <div className="absolute top-32 text-[8px] text-slate-500">PHOTO MASK</div>

            {/* 3. Projection Lens (Pyramid) */}
            <div className="absolute top-36 w-0 h-0 border-l-[60px] border-l-transparent border-r-[60px] border-r-transparent border-t-[80px] border-t-indigo-900/40 z-10"></div>

            {/* 4. Wafer Stage & Scanning Beam */}
            <div className="absolute bottom-16 w-64 h-32 bg-slate-900 rounded-lg border-2 border-slate-700 shadow-2xl z-20 overflow-hidden">
               {/* Wafer */}
               <div className="absolute inset-4 rounded-full bg-pink-500/80 overflow-hidden">
                  {/* Exposed Pattern Reveal */}
                  <div 
                    className="absolute inset-0 bg-indigo-950/80 transition-all duration-[3s] linear"
                    style={{ clipPath: isLithoActive ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)' }}
                  >
                     <div className="w-full h-full opacity-40 bg-[url('https://www.transparenttextures.com/patterns/circuit-board.png')]"></div>
                  </div>
               </div>

               {/* Scanning Laser Line */}
               <div 
                  className={`absolute top-0 bottom-0 w-1 bg-indigo-400 shadow-[0_0_10px_white] z-30 transition-all duration-[3s] linear ${isLithoActive ? 'translate-x-[256px]' : 'translate-x-0'}`}
                  style={{ opacity: isLithoActive ? 1 : 0 }}
               ></div>
            </div>

            {/* Controls */}
            <div className="absolute bottom-4 z-40">
               <button 
                onClick={() => {
                  setIsLithoActive(false);
                  setTimeout(() => setIsLithoActive(true), 50);
                }}
                className={`px-8 py-2 rounded-full font-bold flex items-center gap-2 transition-all shadow-lg ${isLithoActive ? 'bg-indigo-900 text-indigo-400' : 'bg-indigo-600 hover:bg-indigo-500 text-white'}`}
               >
                 <ScanLine size={18} className={isLithoActive ? "animate-spin" : ""} />
                 {isLithoActive ? '扫描曝光中...' : '启动光刻机'}
               </button>
            </div>
          </div>
        );

      case StageId.ETCHING:
        return (
          <div className="flex flex-col items-center justify-center h-full">
            <div className="w-64 h-40 bg-slate-800 rounded-xl border-2 border-red-500/30 overflow-hidden relative">
               {/* Plasma Cloud */}
               <div className={`absolute inset-0 bg-red-500/20 mix-blend-screen transition-opacity duration-500 ${animationStep > 0 ? 'opacity-100' : 'opacity-0'}`}>
                  {[...Array(20)].map((_, i) => (
                    <div key={i} className="absolute w-1 h-1 bg-red-400 rounded-full animate-ping" style={{top: `${Math.random()*100}%`, left: `${Math.random()*100}%`, animationDelay: `${i*0.1}s`}}></div>
                  ))}
               </div>
               
               {/* Wafer Surface Cross-section */}
               <div className="absolute bottom-0 w-full h-12 bg-gray-700 flex justify-center items-end gap-2 px-4">
                  {[...Array(8)].map((_, i) => (
                    <div 
                      key={i} 
                      className="w-4 bg-gray-800 transition-all duration-[2000ms] ease-out" 
                      style={{ height: animationStep > 0 ? '100%' : '0%' }}
                    ></div>
                  ))}
               </div>
            </div>
            <div className="mt-4 text-red-400 font-mono text-xs">PLASMA DRY ETCHING...</div>
          </div>
        );

      case StageId.ION_IMPLANTATION:
        return (
          <div className="flex flex-col items-center justify-center h-full relative">
            <div className="w-64 h-32 bg-slate-900 border border-green-500/50 rounded-lg flex flex-col items-center justify-center overflow-hidden">
               {/* Ion Beam */}
               <div className="flex gap-4">
                  {[...Array(3)].map((_, i) => (
                    <div 
                      key={i} 
                      className={`w-1 bg-green-400 shadow-[0_0_10px_#4ade80] transition-all duration-[1000ms] ${animationStep > 0 ? 'h-32 translate-y-0' : 'h-0 -translate-y-32'}`}
                      style={{ transitionDelay: `${i*200}ms` }}
                    ></div>
                  ))}
               </div>
               {/* Lattice Flash */}
               <div className={`absolute inset-0 bg-white transition-opacity duration-300 ${animationStep > 0 ? 'opacity-5 animate-pulse' : 'opacity-0'}`}></div>
            </div>
            <div className="mt-4 text-green-400 text-sm flex gap-4">
               <span className="animate-pulse">掺杂注入</span>
               <span className={`transition-opacity duration-1000 ${animationStep > 0 ? 'opacity-100' : 'opacity-0'}`}>退火激活</span>
            </div>
          </div>
        );

      case StageId.METALLIZATION:
        return (
          <div className="flex flex-col items-center justify-center h-full">
            <div className="relative w-64 h-48 bg-slate-900 border border-slate-700 rounded-xl overflow-hidden p-4">
               {/* Multilayer Circuit Visual */}
               <div className="space-y-4">
                  {[...Array(3)].map((_, layer) => (
                    <div 
                      key={layer}
                      className={`h-4 bg-yellow-600/20 border border-yellow-500/30 rounded flex items-center justify-around transition-all duration-1000`}
                      style={{ 
                        width: animationStep > 0 ? '100%' : '0%',
                        transitionDelay: `${layer * 500}ms`
                      }}
                    >
                       {[...Array(4)].map((_, i) => <div key={i} className="w-2 h-1 bg-yellow-500"></div>)}
                    </div>
                  ))}
               </div>
               {/* Vertical Connectors (Vias) */}
               <div className={`absolute inset-0 flex justify-around items-center transition-opacity duration-1000 delay-[1500ms] ${animationStep > 0 ? 'opacity-100' : 'opacity-0'}`}>
                  {[...Array(5)].map((_, i) => <div key={i} className="w-0.5 h-full bg-yellow-400/50"></div>)}
               </div>
            </div>
            <p className="mt-4 text-yellow-500 text-xs">Dual Damascene (双大马士革工艺)</p>
          </div>
        );

      case StageId.DICING_TEST:
        return (
          <div className="flex flex-col items-center justify-center h-full">
            <div className="relative w-48 h-48 bg-slate-800 border-2 border-slate-700 rounded-lg flex items-center justify-center">
               <Grid className="text-slate-600 w-40 h-40" />
               
               {/* Laser Cutting Line */}
               <div className={`absolute left-0 right-0 h-0.5 bg-cyan-400 shadow-[0_0_10px_cyan] transition-all duration-1000 ${animationStep > 0 ? 'translate-y-20' : '-translate-y-20'}`}></div>
               <div className={`absolute top-0 bottom-0 w-0.5 bg-cyan-400 shadow-[0_0_10px_cyan] transition-all duration-1000 delay-500 ${animationStep > 0 ? 'translate-x-20' : '-translate-x-20'}`}></div>

               {/* Testing Probe */}
               <div className={`absolute -top-10 left-1/2 -translate-x-1/2 transition-all duration-500 delay-1000 ${animationStep > 0 ? 'translate-y-12' : ''}`}>
                  <Target className="text-red-500" />
               </div>
            </div>
            <div className="mt-4 text-cyan-400">CP 测试 & 激光划片</div>
          </div>
        );

      case StageId.PACKAGING:
        return (
          <div className="flex flex-col items-center justify-center h-full space-y-4">
             <div className="relative w-32 h-32 bg-black rounded-lg border-2 border-slate-600 flex items-center justify-center shadow-2xl">
                {/* Internal Die */}
                <div className="w-16 h-16 bg-blue-600 rounded flex items-center justify-center">
                   <span className="text-[10px] text-white font-bold">A18 Bionic</span>
                </div>
                
                {/* Wire Bonding */}
                {[...Array(12)].map((_, i) => (
                  <div 
                    key={i}
                    className={`absolute w-8 h-px bg-yellow-500 origin-left transition-all duration-500`}
                    style={{ 
                      top: '50%', 
                      left: '50%',
                      transform: `rotate(${i * 30}deg) translateX(32px)`,
                      opacity: animationStep > 0 ? 1 : 0,
                      transitionDelay: `${i * 100}ms`
                    }}
                  ></div>
                ))}

                {/* Encapsulation Lid */}
                <div className={`absolute inset-0 bg-slate-800 rounded-lg border border-slate-400 transition-all duration-1000 delay-[1500ms] flex flex-col items-center justify-center ${animationStep > 0 ? 'scale-100 opacity-95' : 'scale-150 opacity-0'}`}>
                   <div className="text-white font-bold text-xs">CHIP FINISHED</div>
                   <div className="mt-2 flex gap-1">
                      <Zap size={10} className="text-yellow-500" />
                      <div className="text-[8px] text-green-400">PASSED</div>
                   </div>
                </div>
             </div>
             <p className="text-slate-400 text-sm">引线键合 & 塑封成型</p>
          </div>
        );

      default:
        return <div>Select a stage</div>;
    }
  };

  return (
    <div className="w-full h-full bg-slate-900/50 rounded-xl overflow-hidden relative shadow-inner border border-slate-700/50">
      {renderContent()}
    </div>
  );
};

export default ChipVisualizer;