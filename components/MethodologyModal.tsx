
import React from 'react';
import { Button } from './Button';
import { X, BookOpen, Scroll, PenTool } from 'lucide-react';

export const MethodologyModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-[#FDFBF7] w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-sm shadow-2xl border border-[#1A252F]">
        <div className="sticky top-0 bg-[#FDFBF7] border-b border-slate-200 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-title text-[#1A252F]">Méthodologie Officielle DAEU A</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors"><X className="w-5 h-5" /></button>
        </div>
        
        <div className="p-8 space-y-8">
          <section>
            <div className="flex items-center gap-3 mb-3">
              <Scroll className="text-[#C0392B]" />
              <h3 className="font-title text-xl">L'Épreuve de Résumé</h3>
            </div>
            <ul className="list-disc list-inside space-y-2 text-slate-700">
              <li>Condensation au quart (± 10%) : environ <span className="font-bold">200 mots</span>.</li>
              <li>Respect strict du <span className="font-bold">système d'énonciation</span> de l'auteur.</li>
              <li>Interdiction formelle de citer le texte original.</li>
              <li>Fidélité absolue à l'ordre des arguments.</li>
            </ul>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-3">
              <PenTool className="text-[#C0392B]" />
              <h3 className="font-title text-xl">La Discussion Argumentée</h3>
            </div>
            <ul className="list-disc list-inside space-y-2 text-slate-700">
              <li>Analyse approfondie de la thèse de l'auteur.</li>
              <li>Structure <span className="font-bold">AEI</span> : Argument, Explication, Illustration.</li>
              <li>Utilisation obligatoire de <span className="font-bold">connecteurs logiques</span>.</li>
              <li>Plan dialectique (Thèse / Antithèse / Synthèse) vivement recommandé.</li>
            </ul>
          </section>

          <section className="bg-[#1A252F] text-[#FDFBF7] p-6 rounded-sm">
            <div className="flex items-center gap-3 mb-3">
              <BookOpen className="text-[#C0392B]" />
              <h3 className="font-title text-xl text-white">Barème de Notation</h3>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="p-3 border border-white/20">Compréhension : 5 pts</div>
              <div className="p-3 border border-white/20">Méthode : 5 pts</div>
              <div className="p-3 border border-white/20">Réflexion : 5 pts</div>
              <div className="p-3 border border-white/20">Expression : 5 pts</div>
            </div>
          </section>
        </div>

        <div className="p-6 border-t border-slate-200 text-center">
          <Button variant="primary" onClick={onClose}>J'ai compris</Button>
        </div>
      </div>
    </div>
  );
};
