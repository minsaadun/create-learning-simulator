import React from 'react';
import { ArrowDown, GraduationCap, Code2, ArrowRight } from 'lucide-react';

interface HeroProps {
  onStartClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartClick }) => {
  return (
    <section id="hero" className="relative pt-12 pb-16 sm:pt-20 sm:pb-24 overflow-hidden">
      {/* Background soft ambient decoration */}
      <div className="absolute inset-0 -z-10 flex items-center justify-center opacity-40 pointer-events-none">
        <div className="w-[500px] h-[500px] bg-indigo-200/50 rounded-full blur-3xl -translate-y-12"></div>
        <div className="w-[400px] h-[400px] bg-sky-200/40 rounded-full blur-3xl translate-x-32 translate-y-12"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-6 sm:mb-8">
          <span 
            id="badge-guru"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/80 shadow-2xs"
          >
            <GraduationCap className="w-4 h-4 text-indigo-600" />
            UNTUK GURU & PENSYARAH
          </span>
          <span 
            id="badge-no-coding"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-2xs"
          >
            <Code2 className="w-4 h-4 text-emerald-600" />
            NO CODING REQUIRED
          </span>
        </div>

        {/* Big Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6">
          CIPTA SIMULATOR <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-700 to-indigo-900">
            DENGAN AI
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-2xl text-slate-600 font-medium max-w-2xl mx-auto mb-10 leading-relaxed">
          “Tak perlu coding. Beritahu Gemini apa yang anda mahu bina.”
        </p>

        {/* Main CTA Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button
            id="hero-mula-cipta-btn"
            onClick={onStartClick}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white text-lg font-bold rounded-2xl shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transition-all transform hover:-translate-y-0.5 cursor-pointer"
          >
            <span>MULA CIPTA</span>
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </button>
        </div>

        {/* Visual Flow Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl shadow-slate-200/40 max-w-4xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-2 items-center justify-items-center">
            
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center p-3 sm:p-4 rounded-2xl bg-slate-50 w-full">
              <span className="text-3xl sm:text-4xl mb-2">💡</span>
              <span className="text-sm sm:text-base font-extrabold text-slate-900 tracking-wide">IDEA</span>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center p-3 sm:p-4 rounded-2xl bg-slate-50 w-full">
              <span className="text-3xl sm:text-4xl mb-2">💬</span>
              <span className="text-sm sm:text-base font-extrabold text-slate-900 tracking-wide">PROMPT</span>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center p-3 sm:p-4 rounded-2xl bg-indigo-50 border border-indigo-100 w-full">
              <span className="text-3xl sm:text-4xl mb-2">✨</span>
              <span className="text-sm sm:text-base font-extrabold text-indigo-900 tracking-wide">GEMINI</span>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col items-center text-center p-3 sm:p-4 rounded-2xl bg-emerald-50 border border-emerald-100 w-full">
              <span className="text-3xl sm:text-4xl mb-2">🖥️</span>
              <span className="text-sm sm:text-base font-extrabold text-emerald-900 tracking-wide">SIMULATOR</span>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-center gap-2 text-slate-600 font-medium text-sm sm:text-base">
            <span>✨</span>
            <p>“Anda beri idea. Gemini bantu membinanya.”</p>
          </div>
        </div>

      </div>
    </section>
  );
};
