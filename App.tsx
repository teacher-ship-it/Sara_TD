
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatInterface from './components/ChatInterface';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [activeChapter, setActiveChapter] = useState('Introduction');
  const [view, setView] = useState<'chat' | 'dashboard'>('chat');

  const handleChapterSelect = (title: string) => {
    setActiveChapter(title);
    setView('chat');
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar 
        onChapterSelect={handleChapterSelect} 
        activeChapter={activeChapter} 
      />
      
      <main className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4">
            <button className="md:hidden text-slate-500">
              <i className="fas fa-bars"></i>
            </button>
            <div className="flex flex-col">
              <h2 className="text-sm font-bold text-slate-800 truncate max-w-[200px] md:max-w-none academic-font">
                {activeChapter}
              </h2>
              <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider">
                Module Actif
              </p>
            </div>
          </div>

          <div className="flex bg-slate-100 p-1 rounded-lg">
            <button
              onClick={() => setView('chat')}
              className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
                view === 'chat' 
                  ? 'bg-white text-emerald-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <i className="fas fa-comments mr-2"></i>
              Cours & Chat
            </button>
            <button
              onClick={() => setView('dashboard')}
              className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
                view === 'dashboard' 
                  ? 'bg-white text-emerald-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <i className="fas fa-chart-line mr-2"></i>
              Progression
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-3">
            <div className="text-right">
              <p className="text-xs font-bold text-slate-700">Utilisateur DAEU</p>
              <p className="text-[10px] text-emerald-500">Niveau : Intermédiaire</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-500">
              <i className="fas fa-user"></i>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-hidden">
          {view === 'chat' ? (
            <ChatInterface initialContext={activeChapter} />
          ) : (
            <Dashboard />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
