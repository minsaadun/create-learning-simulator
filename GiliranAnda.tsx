import React, { useState, useEffect } from 'react';
import { Sparkles, Copy, Check, ExternalLink, RefreshCw, Wand2 } from 'lucide-react';

interface GiliranAndaProps {
  onCopyPrompt: (text: string, title?: string) => void;
  initialSubjek?: string;
  initialTopik?: string;
  initialAktiviti?: string;
}

export const GiliranAnda: React.FC<GiliranAndaProps> = ({
  onCopyPrompt,
  initialSubjek = '',
  initialTopik = '',
  initialAktiviti = '',
}) => {
  const [subjek, setSubjek] = useState(initialSubjek || 'Sains');
  const [topik, setTopik] = useState(initialTopik || 'Fotosintesis');
  const [aktiviti, setAktiviti] = useState(
    initialAktiviti || 'Mengubah cahaya dan air untuk melihat kesannya kepada tumbuhan.'
  );

  const [generatedPrompt, setGeneratedPrompt] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [showPromptBox, setShowPromptBox] = useState(true);

  // Update fields when initial props change (e.g. user selected from Quick Ideas)
  useEffect(() => {
    if (initialSubjek) setSubjek(initialSubjek);
    if (initialTopik) setTopik(initialTopik);
    if (initialAktiviti) setAktiviti(initialAktiviti);
    if (initialSubjek || initialTopik || initialAktiviti) {
      buildPrompt(initialSubjek || subjek, initialTopik || topik, initialAktiviti || aktiviti);
    }
  }, [initialSubjek, initialTopik, initialAktiviti]);

  const generatePromptTemplate = (subj: string, top: string, akt: string) => {
    const s = subj.trim() || '[SUBJEK]';
    const t = top.trim() || '[TOPIK]';
    const a = akt.trim() || '[AKTIVITI]';

    return `Bina satu simulator pembelajaran interaktif untuk subjek ${s} berkaitan topik ${t}.

Simulator ini digunakan oleh pelajar untuk membantu mereka memahami topik tersebut melalui aktiviti interaktif.

Dalam simulator, pelajar perlu ${a}

Gunakan reka bentuk yang mudah, menarik dan mesra pelajar.

Pastikan terdapat arahan yang jelas, interaksi yang mudah digunakan dan maklum balas kepada pelajar selepas mereka melakukan sesuatu tindakan.

Hasilkan simulator yang boleh digunakan terus dalam Gemini Canvas.`;
  };

  const buildPrompt = (s = subjek, t = topik, a = aktiviti) => {
    const promptText = generatePromptTemplate(s, t, a);
    setGeneratedPrompt(promptText);
    setShowPromptBox(true);
  };

  useEffect(() => {
    // Generate initial prompt on mount
    buildPrompt();
  }, []);

  const handleGenerateClick = (e: React.FormEvent) => {
    e.preventDefault();
    buildPrompt();
  };

  const handleCopy = () => {
    const textToCopy = generatedPrompt || generatePromptTemplate(subjek, topik, aktiviti);
    onCopyPrompt(textToCopy, `Prompt Simulator ${subjek} - ${topik}`);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 3500);
  };

  const handleReset = () => {
    setSubjek('Sains');
    setTopik('Fotosintesis');
    setAktiviti('Mengubah cahaya dan air untuk melihat kesannya kepada tumbuhan.');
    buildPrompt('Sains', 'Fotosintesis', 'Mengubah cahaya dan air untuk melihat kesannya kepada tumbuhan.');
  };

  return (
    <section 
      id="giliran-anda" 
      className="py-16 sm:py-24 bg-gradient-to-b from-indigo-900 via-indigo-950 to-slate-900 text-white relative overflow-hidden"
    >
      {/* Decorative background lights */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-indigo-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-sky-500 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 text-xs font-bold uppercase tracking-wider mb-3">
            <Wand2 className="w-3.5 h-3.5 text-indigo-300" />
            BAHAGIAN 5 • CUBA SENDIRI
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Sekarang Giliran Anda 🚀
          </h2>
          <p className="mt-3 text-lg sm:text-xl text-indigo-100/90 font-medium">
            “Cipta simulator untuk kelas anda sendiri.”
          </p>
        </div>

        {/* The Simple Form */}
        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl mb-8">
          
          <form onSubmit={handleGenerateClick} className="space-y-6">
            
            {/* Soalan 1 */}
            <div>
              <label 
                htmlFor="input-subjek"
                className="block text-sm sm:text-base font-bold text-indigo-100 mb-2"
              >
                1. Apa subjek anda?
              </label>
              <input
                id="input-subjek"
                type="text"
                value={subjek}
                onChange={(e) => setSubjek(e.target.value)}
                placeholder="Contoh: Sains"
                className="w-full px-4 py-3.5 rounded-xl bg-white/90 focus:bg-white text-slate-900 placeholder-slate-400 text-base font-medium border border-white/30 focus:outline-none focus:ring-4 focus:ring-indigo-400/50 transition-all"
                required
              />
            </div>

            {/* Soalan 2 */}
            <div>
              <label 
                htmlFor="input-topik"
                className="block text-sm sm:text-base font-bold text-indigo-100 mb-2"
              >
                2. Apa topik yang ingin diajar?
              </label>
              <input
                id="input-topik"
                type="text"
                value={topik}
                onChange={(e) => setTopik(e.target.value)}
                placeholder="Contoh: Fotosintesis"
                className="w-full px-4 py-3.5 rounded-xl bg-white/90 focus:bg-white text-slate-900 placeholder-slate-400 text-base font-medium border border-white/30 focus:outline-none focus:ring-4 focus:ring-indigo-400/50 transition-all"
                required
              />
            </div>

            {/* Soalan 3 */}
            <div>
              <label 
                htmlFor="input-aktiviti"
                className="block text-sm sm:text-base font-bold text-indigo-100 mb-2"
              >
                3. Apa yang anda mahu pelajar lakukan?
              </label>
              <textarea
                id="input-aktiviti"
                rows={3}
                value={aktiviti}
                onChange={(e) => setAktiviti(e.target.value)}
                placeholder="Contoh: Mengubah cahaya dan air untuk melihat kesannya kepada tumbuhan."
                className="w-full px-4 py-3.5 rounded-xl bg-white/90 focus:bg-white text-slate-900 placeholder-slate-400 text-base font-medium border border-white/30 focus:outline-none focus:ring-4 focus:ring-indigo-400/50 transition-all resize-none"
                required
              />
            </div>

            {/* Button Bina Prompt */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <button
                id="btn-bina-prompt-saya"
                type="submit"
                className="w-full sm:flex-1 py-4 px-6 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-lg rounded-2xl shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer transform hover:-translate-y-0.5"
              >
                <Sparkles className="w-5 h-5 text-slate-950" />
                <span>✨ BINA PROMPT SAYA</span>
              </button>

              <button
                type="button"
                id="btn-reset-form"
                onClick={handleReset}
                title="Isi semula contoh asal"
                className="w-full sm:w-auto px-4 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-indigo-200 font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Isi Contoh Asal</span>
              </button>
            </div>

          </form>

        </div>

        {/* Output Box */}
        {showPromptBox && (
          <div 
            id="prompt-output-container"
            className="bg-white rounded-3xl p-6 sm:p-8 text-slate-900 shadow-2xl border border-white/20 animate-in fade-in"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="text-xl">📋</span>
                <span className="font-extrabold text-slate-900 text-base sm:text-lg">
                  PROMPT SIAP UNTUK GEMINI CANVAS
                </span>
              </div>
              <span className="text-xs font-semibold px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full w-fit">
                Dijana Secara Automatik
              </span>
            </div>

            {/* Prompt Content */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6 text-slate-800 text-sm sm:text-base leading-relaxed font-mono whitespace-pre-line select-all mb-6">
              {generatedPrompt || generatePromptTemplate(subjek, topik, aktiviti)}
            </div>

            {/* Copy Button & Gemini CTA */}
            <div className="space-y-3">
              <button
                id="btn-copy-prompt-saya"
                onClick={handleCopy}
                className={`w-full py-4 px-6 rounded-2xl font-black text-base sm:text-lg flex items-center justify-center gap-3 transition-all cursor-pointer shadow-md ${
                  copied
                    ? 'bg-emerald-600 text-white shadow-emerald-200'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200 hover:shadow-indigo-300 transform hover:-translate-y-0.5'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-6 h-6" />
                    <span>✓ SIAP! PASTE DI GEMINI CANVAS</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-6 h-6" />
                    <span>📋 COPY PROMPT SAYA</span>
                  </>
                )}
              </button>

              <div className="flex items-center justify-center pt-2">
                <a
                  href="https://gemini.google.com"
                  target="_blank"
                  rel="noreferrer"
                  id="btn-link-gemini-canvas-direct"
                  className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-bold text-sm sm:text-base hover:underline"
                >
                  <span>Buka Gemini Canvas di tab baru</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};
