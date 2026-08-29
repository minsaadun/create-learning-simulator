/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CaraGuna } from './components/CaraGuna';
import { DemoTrainer } from './components/DemoTrainer';
import { SelepasGenerate } from './components/SelepasGenerate';
import { GiliranAnda } from './components/GiliranAnda';
import { IdeaCepat } from './components/IdeaCepat';
import { Penutup } from './components/Penutup';
import { ToastContainer } from './components/Toast';
import { ToastMessage, CategoryIdea } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Selected idea to pass down to GiliranAnda form
  const [customSubjek, setCustomSubjek] = useState<string>('Sains');
  const [customTopik, setCustomTopik] = useState<string>('Fotosintesis');
  const [customAktiviti, setCustomAktiviti] = useState<string>(
    'Mengubah cahaya dan air untuk melihat kesannya kepada tumbuhan.'
  );

  // Safe clipboard copy function
  const handleCopyPrompt = (text: string, title?: string) => {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        () => showToast(title || 'Prompt telah disalin ke papan keratan!'),
        () => fallbackCopy(text, title)
      );
    } else {
      fallbackCopy(text, title);
    }
  };

  const fallbackCopy = (text: string, title?: string) => {
    try {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      document.execCommand('copy');
      textArea.remove();
      showToast(title || 'Prompt telah disalin ke papan keratan!');
    } catch {
      showToast('Sila pilih dan salin teks secara manual.');
    }
  };

  const showToast = (text: string) => {
    const id = Date.now().toString();
    const newToast: ToastMessage = { id, text, type: 'success' };
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectIdea = (idea: CategoryIdea) => {
    setCustomSubjek(idea.subjek);
    setCustomTopik(idea.topik);
    setCustomAktiviti(idea.aktiviti);
    showToast(`Idea "${idea.name}" dimuatkan ke bahagian Cuba Sendiri!`);
    scrollTo('giliran-anda');
  };

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'cara-guna', 'demo-trainer', 'selepas-generate', 'giliran-anda', 'idea-cepat', 'penutup'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            // Map sub-sections to main nav keys if needed
            if (sectionId === 'selepas-generate') {
              setActiveSection('demo-trainer');
            } else if (sectionId === 'idea-cepat') {
              setActiveSection('giliran-anda');
            } else {
              setActiveSection(sectionId);
            }
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-800">
      {/* Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Main Content */}
      <main className="flex-1">
        {/* Bahagian 1: Hero */}
        <Hero onStartClick={() => scrollTo('cara-guna')} />

        {/* Bahagian 2: Cara Guna */}
        <CaraGuna onContinueToDemo={() => scrollTo('demo-trainer')} />

        {/* Bahagian 3: Demo Trainer (Ask Gemini) */}
        <DemoTrainer 
          onCopyPrompt={handleCopyPrompt} 
          onProceedToReview={() => scrollTo('selepas-generate')}
        />

        {/* Bahagian 4: Selepas Gemini Generate */}
        <SelepasGenerate 
          onCopyPrompt={handleCopyPrompt} 
          onProceedToNext={() => scrollTo('giliran-anda')}
        />

        {/* Bahagian 5: Giliran Anda (Cuba Sendiri) */}
        <GiliranAnda
          onCopyPrompt={handleCopyPrompt}
          initialSubjek={customSubjek}
          initialTopik={customTopik}
          initialAktiviti={customAktiviti}
        />

        {/* Bahagian 6: Idea Cepat */}
        <IdeaCepat onSelectIdea={handleSelectIdea} />

        {/* Bahagian 7: Penutup */}
        <Penutup onRestart={() => scrollTo('hero')} />
      </main>

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
