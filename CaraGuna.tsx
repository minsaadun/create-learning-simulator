import React from 'react';
import { ArrowRight, Lightbulb, Copy, Sparkles, FlaskConical, HeartHandshake } from 'lucide-react';

interface CaraGunaProps {
  onContinueToDemo: () => void;
}

export const CaraGuna: React.FC<CaraGunaProps> = ({ onContinueToDemo }) => {
  const steps = [
    {
      step: '1',
      title: 'PILIH IDEA',
      emoji: '💡',
      icon: Lightbulb,
      color: 'from-amber-500/10 to-amber-500/5 text-amber-600 border-amber-200',
      tagBg: 'bg-amber-100 text-amber-800',
      description: 'Tentukan konsep yang anda mahu pelajar fahami.',
      example: 'Contoh: Litar Elektrik',
    },
    {
      step: '2',
      title: 'COPY PROMPT',
      emoji: '📋',
      icon: Copy,
      color: 'from-blue-500/10 to-blue-500/5 text-blue-600 border-blue-200',
      tagBg: 'bg-blue-100 text-blue-800',
      description: 'Gunakan prompt yang telah disediakan.',
      example: 'Salin dengan 1 klik butang',
    },
    {
      step: '3',
      title: 'PASTE DI GEMINI CANVAS',
      emoji: '✨',
      icon: Sparkles,
      color: 'from-indigo-500/10 to-indigo-500/5 text-indigo-600 border-indigo-200',
      tagBg: 'bg-indigo-100 text-indigo-800',
      description: 'Paste prompt dan minta Gemini membina simulator.',
      example: 'Gemini jana kod visual',
    },
    {
      step: '4',
      title: 'CUBA & BAIKI',
      emoji: '🧪',
      icon: FlaskConical,
      color: 'from-emerald-500/10 to-emerald-500/5 text-emerald-600 border-emerald-200',
      tagBg: 'bg-emerald-100 text-emerald-800',
      description: 'Test simulator dan beri arahan tambahan jika perlu.',
      example: 'Ask Gemini untuk edit',
    },
  ];

  return (
    <section id="cara-guna" className="py-16 sm:py-24 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-indigo-600 mb-2 block">
            PANDUAN RINGKAS
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Hanya 4 Langkah
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Aliran kerja mudah yang boleh dikuasai dalam masa beberapa minit.
          </p>
        </div>

        {/* 4 Large Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {steps.map((item) => (
            <div
              key={item.step}
              id={`langkah-card-${item.step}`}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative group"
            >
              <div>
                {/* Step badge */}
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-black tracking-wider uppercase px-3 py-1 rounded-full bg-slate-100 text-slate-700">
                    LANGKAH {item.step}
                  </span>
                  <span className="text-3xl">{item.emoji}</span>
                </div>

                {/* Card Title */}
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4">
                  “{item.description}”
                </p>
              </div>

              {/* Example badge */}
              <div className="pt-4 border-t border-slate-100">
                <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-lg ${item.tagBg}`}>
                  {item.example}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Reassurance Message Box */}
        <div className="max-w-3xl mx-auto bg-gradient-to-r from-indigo-50 via-sky-50 to-emerald-50 rounded-3xl p-6 sm:p-8 border border-indigo-100/80 shadow-xs text-center">
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xs text-indigo-600">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <p className="text-base sm:text-lg font-bold text-slate-800 leading-snug">
            Tak perlu hasil yang sempurna pada cubaan pertama.
          </p>
          <p className="text-sm sm:text-base text-slate-600 mt-2 font-medium">
            Kita boleh minta Gemini baiki sedikit demi sedikit melalui prompt susulan.
          </p>

          <div className="mt-6">
            <button
              id="langkah-lanjut-btn"
              onClick={onContinueToDemo}
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm sm:text-base rounded-xl transition-all shadow-sm cursor-pointer"
            >
              <span>Jom Cuba Satu Simulator Sekarang</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
