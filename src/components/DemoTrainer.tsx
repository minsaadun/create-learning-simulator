import React, { useState } from 'react';
import { Copy, Check, Sparkles, ExternalLink, ChevronDown, ChevronUp, Zap, ArrowRight } from 'lucide-react';
import { TRAINER_DEMO_PROMPT } from '../data/workshopData';

interface DemoTrainerProps {
  onCopyPrompt: (text: string, title?: string) => void;
  onProceedToReview: () => void;
}

export const DemoTrainer: React.FC<DemoTrainerProps> = ({ onCopyPrompt, onProceedToReview }) => {
  const [isPromptOpen, setIsPromptOpen] = useState(true);
  const [copied, setCopied] = useState(false);
  const [hasCopiedOnce, setHasCopiedOnce] = useState(false);

  const handleCopy = () => {
    onCopyPrompt(TRAINER_DEMO_PROMPT, 'Prompt Litar Elektrik');
    setCopied(true);
    setHasCopiedOnce(true);
    setTimeout(() => {
      setCopied(false);
    }, 3000);
  };

  return (
    <section id="demo-trainer" className="py-16 sm:py-24 bg-white border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200/80 text-xs font-bold uppercase tracking-wider mb-3">
            <Zap className="w-3.5 h-3.5" />
            BAHAGIAN 3 • ASK GEMINI
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Jom Cuba Satu Simulator
          </h2>
          <p className="mt-3 text-lg sm:text-xl text-slate-600 font-medium">
            “Ikut trainer langkah demi langkah.”
          </p>
        </div>

        {/* Demo Example Card */}
        <div className="bg-slate-50 border-2 border-indigo-100 rounded-3xl p-6 sm:p-8 shadow-sm mb-8">
          
          {/* Card Header & Objective */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">💡</span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  SIMULATOR LITAR ELEKTRIK
                </h3>
              </div>
              <p className="text-slate-600 text-sm sm:text-base">
                <span className="font-bold text-slate-800">Objektif:</span> Pelajar dapat memahami bagaimana litar elektrik lengkap berfungsi.
              </p>
            </div>

            {/* Toggle Prompt Button */}
            <button
              id="trainer-lihat-prompt-btn"
              onClick={() => setIsPromptOpen(!isPromptOpen)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 font-bold text-sm rounded-xl transition-all shadow-2xs self-start sm:self-center cursor-pointer"
            >
              <span>{isPromptOpen ? 'SEMBUNYIKAN PROMPT' : 'LIHAT PROMPT'}</span>
              {isPromptOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>

          {/* Prompt Box */}
          {isPromptOpen && (
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  KANDUNGAN PROMPT GEMINI CANVAS
                </span>
                <span className="text-xs text-indigo-600 font-semibold bg-indigo-50 px-2.5 py-1 rounded-md">
                  Sedia Digunakan
                </span>
              </div>

              {/* Text Area / Box */}
              <div className="relative bg-white border border-slate-300/80 rounded-2xl p-5 sm:p-6 shadow-inner text-slate-800 text-sm sm:text-base leading-relaxed font-mono whitespace-pre-line select-all">
                {TRAINER_DEMO_PROMPT}
              </div>

              {/* Large Copy Prompt Button */}
              <div className="pt-2">
                <button
                  id="trainer-copy-prompt-btn"
                  onClick={handleCopy}
                  className={`w-full py-4 px-6 rounded-2xl font-extrabold text-base sm:text-lg flex items-center justify-center gap-3 transition-all cursor-pointer shadow-md ${
                    copied
                      ? 'bg-emerald-600 text-white shadow-emerald-200'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200 hover:shadow-indigo-300 transform hover:-translate-y-0.5'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-6 h-6 animate-scale" />
                      <span>✓ PROMPT DISALIN</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-6 h-6" />
                      <span>📋 COPY PROMPT</span>
                    </>
                  )}
                </button>
              </div>

              {/* Action notice once copied */}
              {hasCopiedOnce && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-in fade-in slide-in-from-top-2">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">✨</span>
                    <div>
                      <p className="font-bold text-emerald-900 text-sm sm:text-base">
                        “Sekarang buka Gemini Canvas dan paste prompt ini.”
                      </p>
                      <p className="text-xs sm:text-sm text-emerald-700">
                        Tekan butang di sebelah untuk terus ke Gemini.
                      </p>
                    </div>
                  </div>

                  <a
                    href="https://gemini.google.com"
                    target="_blank"
                    rel="noreferrer"
                    id="trainer-buka-gemini-link"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm rounded-xl shadow-xs transition-all whitespace-nowrap"
                  >
                    <span>Buka Gemini Canvas</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}

            </div>
          )}

        </div>

        {/* 4-Step Visual Flow below */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6 mb-8">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4 text-center">
            ALIRAN TINDAKAN ANDA
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            
            <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs">
              <span className="inline-block w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 font-extrabold text-xs leading-6 mb-1">1</span>
              <div className="text-sm font-bold text-slate-800">COPY</div>
              <div className="text-xs text-slate-500">Salin prompt</div>
            </div>

            <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs">
              <span className="inline-block w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 font-extrabold text-xs leading-6 mb-1">2</span>
              <div className="text-sm font-bold text-slate-800">BUKA GEMINI</div>
              <div className="text-xs text-slate-500">Buka Canvas</div>
            </div>

            <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs">
              <span className="inline-block w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 font-extrabold text-xs leading-6 mb-1">3</span>
              <div className="text-sm font-bold text-slate-800">PASTE</div>
              <div className="text-xs text-slate-500">Tampal teks</div>
            </div>

            <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs">
              <span className="inline-block w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 font-extrabold text-xs leading-6 mb-1">4</span>
              <div className="text-sm font-bold text-slate-800">GENERATE</div>
              <div className="text-xs text-emerald-600 font-semibold">Lihat simulator</div>
            </div>

          </div>
        </div>

        {/* Section completion link */}
        <div className="text-center">
          <button
            id="proceed-to-review-btn"
            onClick={onProceedToReview}
            className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-bold text-base hover:underline cursor-pointer"
          >
            <span>Dah siap generate di Gemini? Klik untuk semak & baiki</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
