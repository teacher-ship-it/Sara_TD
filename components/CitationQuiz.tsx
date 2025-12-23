
import React, { useState } from 'react';
import { CITATIONS_DB, Citation } from '../types';
import { Button } from './Button';
import { CheckCircle2, XCircle, Award } from 'lucide-react';

export const CitationQuiz: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentCitation = CITATIONS_DB[currentIdx];
  const progress = ((currentIdx + (quizFinished ? 1 : 0)) / CITATIONS_DB.length) * 100;

  const handleNext = (correct: boolean) => {
    if (correct) setScore(s => s + 1);
    setShowAnswer(true);
  };

  const goToNext = () => {
    if (currentIdx < CITATIONS_DB.length - 1) {
      setCurrentIdx(i => i + 1);
      setShowAnswer(false);
    } else {
      setQuizFinished(true);
    }
  };

  if (quizFinished) {
    return (
      <div className="p-8 text-center bg-white border border-[#D1CEC7] rounded-sm">
        <Award className="w-16 h-16 mx-auto mb-4 text-[#C0392B]" />
        <h3 className="text-2xl font-title mb-2">Bilan de l'Entraînement</h3>
        <p className="mb-6">Vous avez maîtrisé {score} citations sur {CITATIONS_DB.length}.</p>
        <Button onClick={() => { setQuizFinished(false); setCurrentIdx(0); setScore(0); setShowAnswer(false); }}>Recommencer</Button>
      </div>
    );
  }

  return (
    <div className="p-8 bg-white border border-[#D1CEC7] rounded-sm shadow-inner">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Progression</span>
          <span className="text-xs font-bold">{Math.round(progress)}%</span>
        </div>
        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-[#C0392B] transition-all duration-500" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <div className="mb-8 italic text-lg leading-relaxed border-l-2 border-slate-200 pl-4 py-2">
        « {currentCitation.text} »
      </div>

      {!showAnswer ? (
        <div className="space-y-4">
          <p className="text-sm font-bold text-slate-500 mb-4 italic">Pouvez-vous identifier l'auteur et l'œuvre ?</p>
          <div className="flex gap-4">
            <Button variant="outline" className="w-full" onClick={() => handleNext(false)}>Voir la réponse</Button>
          </div>
        </div>
      ) : (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="p-4 bg-[#FDFBF7] border border-[#D1CEC7]">
            <p className="font-title text-[#C0392B] text-xl">{currentCitation.author}</p>
            <p className="text-slate-600 mb-2 italic">{currentCitation.work}</p>
            <p className="text-sm text-slate-500"><span className="font-bold">Contexte:</span> {currentCitation.context}</p>
          </div>
          <div className="flex gap-2">
             <Button variant="primary" className="flex-1" onClick={goToNext}>Continuer</Button>
          </div>
        </div>
      )}
    </div>
  );
};
