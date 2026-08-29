import React from 'react';
import { ArrowDown, Sparkles, ExternalLink, RotateCcw } from 'lucide-react';

interface PenutupProps {
  onRestart: () => void;
}

export const Penutup: React.FC<PenutupProps> = ({ onRestart }) => {
  return (
    <section id="penutup" className="py-20 sm:py-28 bg-slate-900 text-white relative overflow-hidden border-t border-slate-800">
      
      {/* Background glow */}
      <div className="absolute inset-0 -z-10 flex items-center justify-center opacity-30 pointer-events-none">
        <div className="w-[600px] h-[600px] bg-indigo-500 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Core Manifesto Visual */}
        <div className="space-y-6 mb-12 sm:mb-16">
          <div className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-300">
            ANDA TIDAK PERLU <br />
            <span className="text-white">MENJADI PROGRAMMER.</span>
          </div>

          <div className="flex justify-center text-indigo-400">
            <ArrowDown className="w-8 h-8 sm:w-10 sm:h-10 animate-bounce" />
          </div>

          <div className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-indigo-300">
            ANDA HANYA PERLU <br />
            <span className="text-emerald-400">TAHU APA YANG PELAJAR</span> <br />
            <span className="text-white">PERLU BELAJAR.</span>
          </div>
        </div>

        {/* Minimal Flow Chain */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-4 px-6 py-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-sm sm:text-lg font-extrabold tracking-wide mb-16">
          <span className="text-amber-300">IDEA</span>
          <span className="text-slate-400">→</span>
          <span className="text-sky-300">PROMPT</span>
          <span className="text-slate-400">→</span>
          <span className="text-indigo-300">GEMINI</span>
          <span className="text-slate-400">→</span>
          <span className="text-emerald-300">SIMULATOR</span>
        </div>

        {/* Congratulations Box */}
        <div className="max-w-xl mx-auto bg-gradient-to-br from-indigo-800/80 to-slate-800/80 border border-indigo-500/30 rounded-3xl p-8 sm:p-10 shadow-2xl backdrop-blur-lg mb-10">
          <div className="text-4xl sm:text-5xl mb-3">🎉</div>
          
          <h3 className="text-xl sm:text-2xl font-bold text-slate-200 mb-2">
            Tahniah!
          </h3>
          
          <p className="text-sm sm:text-base text-slate-400 font-medium mb-4">
            Anda baru sahaja menjadi
          </p>

          <div className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400 uppercase">
            AI SIMULATOR CREATOR
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://gemini.google.com"
            target="_blank"
            rel="noreferrer"
            id="penutup-buka-gemini-btn"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-base rounded-2xl shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
          >
            <Sparkles className="w-5 h-5" />
            <span>Terus ke Gemini Canvas</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          <button
            id="penutup-ulang-latihan-btn"
            onClick={onRestart}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 bg-white/10 hover:bg-white/20 text-white font-bold text-base rounded-2xl border border-white/20 transition-all cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Ulang Dari Mula</span>
          </button>
        </div>

        {/* Footer info */}
        <div className="mt-16 pt-8 border-t border-slate-800 text-xs sm:text-sm text-slate-500">
          Modul Latihan Bengkel AI untuk Guru & Pensyarah • Dikuasakan oleh Gemini Canvas
        </div>

      </div>
    </section>
  );
};
