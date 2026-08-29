import React, { useState } from 'react';
import { Lightbulb, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { QUICK_IDEA_CATEGORIES } from '../data/workshopData';
import { CategoryIdea } from '../types';

interface IdeaCepatProps {
  onSelectIdea: (idea: CategoryIdea) => void;
}

export const IdeaCepat: React.FC<IdeaCepatProps> = ({ onSelectIdea }) => {
  const [selectedCatId, setSelectedCatId] = useState<string>('sains');
  const [appliedIdeaId, setAppliedIdeaId] = useState<string | null>(null);

  const activeCategory = QUICK_IDEA_CATEGORIES.find((c) => c.id === selectedCatId) || QUICK_IDEA_CATEGORIES[0];

  const handleApply = (idea: CategoryIdea) => {
    setAppliedIdeaId(idea.id);
    onSelectIdea(idea);
    setTimeout(() => {
      setAppliedIdeaId(null);
    }, 2000);
  };

  return (
    <section id="idea-cepat" className="py-16 sm:py-24 bg-white border-t border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
            BAHAGIAN 6 • BANK INSPIRASI
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Tak Tahu Nak Bina Apa?
          </h2>
          <p className="mt-3 text-lg sm:text-xl text-slate-600 font-medium">
            “Klik bidang anda untuk dapatkan idea.”
          </p>
        </div>

        {/* Category Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {QUICK_IDEA_CATEGORIES.map((cat) => {
            const isSelected = cat.id === selectedCatId;
            return (
              <button
                key={cat.id}
                id={`btn-kategori-${cat.id}`}
                onClick={() => setSelectedCatId(cat.id)}
                className={`px-5 py-3 rounded-2xl font-bold text-sm sm:text-base transition-all flex items-center gap-2 cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 scale-105'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900'
                }`}
              >
                <span className="text-lg">{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Exactly 3 Ideas Display */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {activeCategory.ideas.map((idea, index) => {
            const isApplied = appliedIdeaId === idea.id;
            return (
              <div
                key={idea.id}
                id={`idea-card-${idea.id}`}
                className="bg-slate-50 hover:bg-white rounded-3xl p-6 border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center">
                      0{index + 1}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-slate-200 text-slate-700">
                      {activeCategory.label}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                    {idea.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    <span className="font-semibold text-slate-700">Aktiviti:</span> {idea.aktiviti}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/80">
                  <button
                    id={`btn-guna-idea-${idea.id}`}
                    onClick={() => handleApply(idea)}
                    className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      isApplied
                        ? 'bg-emerald-600 text-white'
                        : 'bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white'
                    }`}
                  >
                    {isApplied ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Idea Dimuatkan!</span>
                      </>
                    ) : (
                      <>
                        <span>Gunakan Idea Ini</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
