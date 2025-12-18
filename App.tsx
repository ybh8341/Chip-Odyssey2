import React, { useState } from 'react';
import { CHIP_STAGES } from './constants';
import ChipVisualizer from './components/ChipVisualizer';
import AITutor from './components/AITutor';
import { ChevronRight, ChevronLeft, Cpu, Menu, Info } from 'lucide-react';

const App: React.FC = () => {
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(true);

  const currentStage = CHIP_STAGES[currentStageIndex];

  const handleNext = () => {
    if (currentStageIndex < CHIP_STAGES.length - 1) {
      setCurrentStageIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStageIndex > 0) {
      setCurrentStageIndex(prev => prev - 1);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col overflow-hidden font-sans">
      {/* Navbar */}
      <header className="h-16 border-b border-slate-700 flex items-center justify-between px-4 md:px-8 bg-slate-900/90 backdrop-blur z-20 sticky top-0">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-cyan-600 rounded-lg shadow-[0_0_15px_rgba(8,145,178,0.5)]">
            <Cpu className="text-white" size={24} />
          </div>
          <h1 className="text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
            芯程之旅 <span className="text-xs md:text-sm text-slate-400 font-normal hidden sm:inline">| 一颗沙子的逆袭</span>
          </h1>
        </div>
        
        <div className="flex items-center gap-4">
           {/* Desktop Progress Indicators */}
           <div className="hidden md:flex gap-1">
              {CHIP_STAGES.map((stage, idx) => (
                <div 
                  key={stage.id} 
                  className={`h-2 w-8 rounded-full transition-all duration-300 ${idx === currentStageIndex ? stage.color : idx < currentStageIndex ? 'bg-slate-500' : 'bg-slate-800'}`}
                  title={stage.title}
                />
              ))}
           </div>
           <button onClick={() => setShowInfoModal(true)} className="p-2 text-slate-400 hover:text-white">
             <Info size={20} />
           </button>
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="flex-1 flex flex-col md:flex-row h-[calc(100vh-64px)] overflow-hidden">
        
        {/* Left Panel: Navigation & Visualization (60%) */}
        <section className="flex-1 flex flex-col relative border-r border-slate-800 bg-slate-900">
            
            {/* Top Navigation Bar for Stages */}
            <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800">
               <button 
                onClick={handlePrev} 
                disabled={currentStageIndex === 0}
                className="p-2 rounded-full hover:bg-slate-800 disabled:opacity-30 transition-colors"
               >
                 <ChevronLeft size={32} />
               </button>
               
               <div className="text-center animate-fadeIn">
                 <div className="text-xs text-cyan-500 font-bold uppercase tracking-wider mb-1">STEP {currentStageIndex + 1} / {CHIP_STAGES.length}</div>
                 <h2 className="text-xl font-bold text-white">{currentStage.title}</h2>
               </div>

               <button 
                onClick={handleNext} 
                disabled={currentStageIndex === CHIP_STAGES.length - 1}
                className="p-2 rounded-full hover:bg-slate-800 disabled:opacity-30 transition-colors"
               >
                 <ChevronRight size={32} />
               </button>
            </div>

            {/* Visualization Container */}
            <div className="flex-1 p-4 md:p-8 relative">
               <div className="w-full h-full bg-black/20 rounded-2xl border border-slate-700/50 backdrop-blur-sm p-1 shadow-2xl relative">
                  {/* Decorative corner markers */}
                  <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-500 rounded-tl-lg"></div>
                  <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyan-500 rounded-tr-lg"></div>
                  <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyan-500 rounded-bl-lg"></div>
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-500 rounded-br-lg"></div>
                  
                  <ChipVisualizer stageId={currentStage.id} />
               </div>
            </div>

            {/* Description Text */}
            <div className="h-auto p-6 bg-slate-900 border-t border-slate-800 z-10">
               <h3 className="text-lg font-bold text-cyan-400 mb-2">{currentStage.shortDesc}</h3>
               <p className="text-slate-300 leading-relaxed text-sm md:text-base">{currentStage.longDesc}</p>
            </div>
        </section>

        {/* Right Panel: AI Tutor & Gamification (40%) */}
        <section className="h-[40vh] md:h-full md:w-[400px] lg:w-[450px] bg-slate-950 p-4 border-t md:border-t-0 md:border-l border-slate-800 flex flex-col shadow-[0_0_50px_rgba(0,0,0,0.5)] z-20">
           <AITutor currentStage={currentStage} />
        </section>

      </main>

      {/* Info Modal */}
      {showInfoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
           <div className="bg-slate-800 rounded-2xl p-6 md:p-8 max-w-lg w-full border border-slate-600 shadow-2xl relative">
              <button 
                onClick={() => setShowInfoModal(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white"
              >
                ✕
              </button>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                👋 欢迎来到芯片微观世界！
              </h2>
              <p className="text-slate-300 mb-4 leading-relaxed">
                你有没有想过，手机里那颗指甲盖大小的芯片是怎么做出来的？这简直是人类最精密的魔法！
              </p>
              <ul className="space-y-3 mb-6 text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="bg-cyan-900 text-cyan-300 p-1 rounded">👀</span> 
                  <span><strong>左侧：</strong> 是互动演示区，点击按钮看看会发生什么。</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="bg-purple-900 text-purple-300 p-1 rounded">🤖</span> 
                  <span><strong>右侧：</strong> 有一位 AI 科学家随时待命，你可以问它任何问题，或者接受它的挑战！</span>
                </li>
              </ul>
              <div className="bg-yellow-900/30 border border-yellow-700/50 p-3 rounded text-xs text-yellow-200 mb-6">
                 提示：请确保已配置 API KEY 才能使用 AI 功能。
              </div>
              <button 
                onClick={() => setShowInfoModal(false)}
                className="w-full py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-xl text-white font-bold shadow-lg transition-all transform hover:scale-[1.02]"
              >
                开始探索旅程 🚀
              </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default App;
