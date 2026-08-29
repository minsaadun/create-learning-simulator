import React, { useState } from 'react';
import { Check, Copy, CheckSquare, Square, ThumbsUp, Sparkles, MessageSquare, ArrowRight } from 'lucide-react';
import { REFINEMENT_PROMPTS } from '../data/workshopData';

interface SelepasGenerateProps {
  onCopyPrompt: (text: string, title?: string) => void;
  onProceedToNext: () => void;
}

export const SelepasGenerate: React.FC<SelepasGenerateProps> = ({ onCopyPrompt, onProceedToNext }) => {
  const [triedSimulator, setTriedSimulator] = useState(false);
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);

  const [checklist, setChecklist] = useState({
    arahan: false,
    button: false,
    interaksi: false,
    feedback: false,
  });

  const toggleCheck = (key: keyof typeof checklist) => {
    setChecklist((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCopyRefinement = (id: string, text: string, title: string) => {
    onCopyPrompt(text, `Prompt ${title}`);
    setCopiedPromptId(id);
    setTimeout(() => {
      setCopiedPromptId(null);
    }, 2500);
  };

  const checkedCount = Object.values(checklist).filter(Boolean).length;

  return (
    <section id="selepas-generate" className="py-16 sm:py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-indigo-600 mb-2 block">
            BAHAGIAN 4 • SEMAKAN SIMULATOR
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Dah Siap Generate?
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Lakukan 3 perkara ringkas ini untuk memastikan simulator anda mantap.
          </p>
        </div>

        <div className="space-y-8">
          
          {/* 1. CUBA */}
          <div 
            id="review-step-1"
            className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-extrabold text-xl shrink-0">
                1
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-1">
                  CUBA
                </h3>
                <p className="text-slate-600 text-base sm:text-lg">
                  “Klik dan cuba semua fungsi simulator.”
                </p>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Cuba tekan butang, gerakkan komponen, dan uji aliran interaksi pelajar.
                </p>
              </div>
            </div>

            <button
              id="btn-saya-dah-cuba"
              onClick={() => setTriedSimulator(!triedSimulator)}
              className={`px-6 py-3.5 rounded-2xl font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap self-start md:self-center ${
                triedSimulator
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300'
              }`}
            >
              {triedSimulator ? (
                <>
                  <Check className="w-5 h-5" />
                  <span>✓ Saya Dah Cuba</span>
                </>
              ) : (
                <>
                  <ThumbsUp className="w-5 h-5 text-slate-500" />
                  <span>Saya Dah Cuba</span>
                </>
              )}
            </button>
          </div>

          {/* 2. SEMAK */}
          <div 
            id="review-step-2"
            className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center font-extrabold text-xl shrink-0">
                2
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    SEMAK
                  </h3>
                  <span className="text-xs font-bold px-3 py-1 bg-slate-100 rounded-full text-slate-700">
                    {checkedCount} / 4 Selesai
                  </span>
                </div>
                <p className="text-slate-600 text-sm sm:text-base mt-1">
                  Tandakan kriteria kualiti simulator anda:
                </p>
              </div>
            </div>

            {/* Checklist Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <button
                type="button"
                onClick={() => toggleCheck('arahan')}
                id="check-arahan"
                className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                  checklist.arahan
                    ? 'bg-indigo-50/80 border-indigo-300 text-indigo-950 font-bold'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {checklist.arahan ? (
                  <CheckSquare className="w-6 h-6 text-indigo-600 shrink-0" />
                ) : (
                  <Square className="w-6 h-6 text-slate-400 shrink-0" />
                )}
                <span className="text-sm sm:text-base">Arahan mudah difahami</span>
              </button>

              <button
                type="button"
                onClick={() => toggleCheck('button')}
                id="check-button"
                className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                  checklist.button
                    ? 'bg-indigo-50/80 border-indigo-300 text-indigo-950 font-bold'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {checklist.button ? (
                  <CheckSquare className="w-6 h-6 text-indigo-600 shrink-0" />
                ) : (
                  <Square className="w-6 h-6 text-slate-400 shrink-0" />
                )}
                <span className="text-sm sm:text-base">Semua button berfungsi</span>
              </button>

              <button
                type="button"
                onClick={() => toggleCheck('interaksi')}
                id="check-interaksi"
                className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                  checklist.interaksi
                    ? 'bg-indigo-50/80 border-indigo-300 text-indigo-950 font-bold'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {checklist.interaksi ? (
                  <CheckSquare className="w-6 h-6 text-indigo-600 shrink-0" />
                ) : (
                  <Square className="w-6 h-6 text-slate-400 shrink-0" />
                )}
                <span className="text-sm sm:text-base">Pelajar boleh berinteraksi</span>
              </button>

              <button
                type="button"
                onClick={() => toggleCheck('feedback')}
                id="check-feedback"
                className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                  checklist.feedback
                    ? 'bg-indigo-50/80 border-indigo-300 text-indigo-950 font-bold'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {checklist.feedback ? (
                  <CheckSquare className="w-6 h-6 text-indigo-600 shrink-0" />
                ) : (
                  <Square className="w-6 h-6 text-slate-400 shrink-0" />
                )}
                <span className="text-sm sm:text-base">Ada feedback kepada pelajar</span>
              </button>

            </div>

            {checkedCount === 4 && (
              <div className="mt-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-sm font-semibold text-center animate-in fade-in">
                🎉 Hebat! Simulator anda memenuhi semua 4 kriteria kualiti pembelajaran!
              </div>
            )}
          </div>

          {/* 3. BAIKI */}
          <div 
            id="review-step-3"
            className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center font-extrabold text-xl shrink-0">
                3
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  BAIKI
                </h3>
                <div className="mt-2 space-y-1">
                  <p className="text-slate-800 font-bold text-base sm:text-lg">
                    “Jika ada yang kurang, jangan edit coding.”
                  </p>
                  <p className="text-indigo-600 font-extrabold text-base sm:text-lg flex items-center gap-2">
                    <MessageSquare className="w-5 h-5" />
                    “Cakap sahaja kepada Gemini.”
                  </p>
                </div>
              </div>
            </div>

            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
              PILIH PROMPT SUSULAN DI BAWAH JIKA PERLU:
            </div>

            {/* 4 Refinement Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {REFINEMENT_PROMPTS.map((item) => {
                const isCopied = copiedPromptId === item.id;
                return (
                  <div
                    key={item.id}
                    id={`refinement-card-${item.id}`}
                    className="p-5 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-indigo-200 hover:shadow-xs transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xl">{item.icon}</span>
                        <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                          {item.title}
                        </h4>
                      </div>

                      <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-700 font-mono leading-relaxed mb-4">
                        “{item.prompt}”
                      </div>
                    </div>

                    <button
                      id={`copy-refinement-${item.id}`}
                      onClick={() => handleCopyRefinement(item.id, item.prompt, item.title)}
                      className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        isCopied
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-900 hover:bg-slate-800 text-white shadow-2xs'
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>✓ DISALIN</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>COPY</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

        {/* CTA to Giliran Anda */}
        <div className="mt-12 text-center">
          <button
            id="proceed-to-cuba-sendiri-btn"
            onClick={onProceedToNext}
            className="inline-flex items-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-base sm:text-lg rounded-2xl shadow-lg shadow-indigo-200 transition-all transform hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Sekarang Giliran Anda Membina Simulator Sendiri</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
};
