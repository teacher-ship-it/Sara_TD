
import React from 'react';
import { CHAPTERS, BOOK_TITLE } from '../constants';

interface SidebarProps {
  onChapterSelect: (chapterTitle: string) => void;
  activeChapter: string;
}

const Sidebar: React.FC<SidebarProps> = ({ onChapterSelect, activeChapter }) => {
  const parts = [
    { num: 1, title: "Fondamentaux" },
    { num: 2, title: "L'Argumentation" },
    { num: 3, title: "L'Analyse Littéraire" },
    { num: 4, title: "Examen" }
  ];

  return (
    <div className="w-80 bg-white border-r border-slate-200 h-screen flex flex-col hidden md:flex">
      <div className="p-6 border-b border-slate-100 bg-emerald-600 text-white">
        <h1 className="text-xl font-bold leading-tight academic-font">
          {BOOK_TITLE}
        </h1>
        <p className="text-xs opacity-80 mt-1">Plateforme d'Apprentissage Expert</p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {parts.map((part) => (
          <div key={part.num} className="space-y-2">
            <h3 className="text-xs font-bold text-emerald-700 uppercase tracking-widest px-2">
              Partie {part.num} : {part.title}
            </h3>
            <div className="space-y-1">
              {CHAPTERS.filter(c => c.part === part.num).map((chap) => (
                <button
                  key={chap.id}
                  onClick={() => onChapterSelect(chap.title)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-start gap-3 ${
                    activeChapter === chap.title 
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-100 font-medium' 
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span className="mt-0.5 text-[10px] font-bold bg-slate-100 text-slate-400 px-1.5 py-0.5 rounded">
                    Ch.{chap.id}
                  </span>
                  <span>{chap.title}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-slate-100 bg-slate-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
            <i className="fas fa-graduation-cap"></i>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-700">Sarah Charraire Fraoua</p>
            <p className="text-[10px] text-slate-500">Doctorante en SIC</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
