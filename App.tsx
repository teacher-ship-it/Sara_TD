
import React, { useState, useEffect, useRef } from 'react';
import { AppMode, Message, CITATIONS_DB, EXAM_PROMPT_INTRO } from './types';
import { getGeminiResponse } from './services/geminiService';
import { extractTextFromPdf } from './services/pdfService';
import { Button } from './components/Button';
import { MessageBubble } from './components/MessageBubble';
import { MethodologyModal } from './components/MethodologyModal';
import { CitationQuiz } from './components/CitationQuiz';
import { 
  Library, 
  BookOpen, 
  Timer, 
  Send, 
  FileText, 
  GraduationCap, 
  Home, 
  BookMarked,
  Printer,
  ChevronLeft,
  ChevronRight,
  Upload
} from 'lucide-react';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.CHAT);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Bienvenue, candidat. Je suis votre tuteur pour l'épreuve de français du DAEU A. Comment puis-je vous aider aujourd'hui ? Vous pouvez me soumettre un texte pour correction ou me poser des questions sur la méthodologie.", timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [context, setContext] = useState<string>('');
  const [isMethodologyOpen, setIsMethodologyOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [examTimeLeft, setExamTimeLeft] = useState(14400); // 4 hours in seconds
  const [isExamRunning, setIsExamRunning] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    let timer: number;
    if (isExamRunning && examTimeLeft > 0) {
      timer = window.setInterval(() => {
        setExamTimeLeft(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isExamRunning, examTimeLeft]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage: Message = { role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await getGeminiResponse([...messages, userMessage], context);
      setMessages(prev => [...prev, { role: 'model', text: response, timestamp: Date.now() }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Désolé, une erreur technique est survenue.", timestamp: Date.now() }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const text = await extractTextFromPdf(file);
        setContext(prev => prev + "\n" + text);
        setMessages(prev => [...prev, { role: 'model', text: `J'ai bien analysé votre document "${file.name}". Je l'utiliserai désormais comme base théorique pour mes réponses.`, timestamp: Date.now() }]);
      } catch (error) {
        alert("Erreur lors de l'analyse du PDF.");
      }
    }
  };

  const startExam = async () => {
    setMode(AppMode.EXAM);
    setIsExamRunning(true);
    setIsTyping(true);
    setExamTimeLeft(14400);

    try {
      const response = await getGeminiResponse([], "", EXAM_PROMPT_INTRO);
      setMessages([{ role: 'model', text: response, timestamp: Date.now() }]);
    } catch (error) {
      alert("Erreur lors de la génération du sujet.");
    } finally {
      setIsTyping(false);
    }
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h}h ${m}m ${s}s`;
  };

  return (
    <div className="flex h-screen bg-[#FDFBF7] overflow-hidden">
      {/* Sidebar */}
      <aside className={`bg-[#1A252F] text-[#FDFBF7] transition-all duration-300 flex flex-col ${isSidebarOpen ? 'w-80' : 'w-0'}`}>
        <div className="p-6 border-b border-white/10 flex flex-col items-center">
          <GraduationCap className="w-12 h-12 mb-4 text-[#C0392B]" />
          <h1 className="text-xl font-title text-center">Tuteur Académique DAEU A</h1>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto scrollbar-paper">
          <button 
            onClick={() => setMode(AppMode.CHAT)}
            className={`w-full flex items-center gap-3 p-3 rounded-sm transition-colors ${mode === AppMode.CHAT ? 'bg-[#C0392B] text-white' : 'hover:bg-white/5'}`}
          >
            <Home className="w-5 h-5" /> Bureau d'Étude
          </button>
          <button 
            onClick={startExam}
            className={`w-full flex items-center gap-3 p-3 rounded-sm transition-colors ${mode === AppMode.EXAM ? 'bg-[#C0392B] text-white' : 'hover:bg-white/5'}`}
          >
            <Timer className="w-5 h-5" /> Examen Blanc
          </button>
          <button 
            onClick={() => setMode(AppMode.QUIZ)}
            className={`w-full flex items-center gap-3 p-3 rounded-sm transition-colors ${mode === AppMode.QUIZ ? 'bg-[#C0392B] text-white' : 'hover:bg-white/5'}`}
          >
            <BookMarked className="w-5 h-5" /> Quiz Citations
          </button>
          <div className="pt-4 mt-4 border-t border-white/10">
            <p className="px-3 mb-3 text-[10px] uppercase tracking-widest text-white/40">Bibliothèque de l'élève</p>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="w-full flex items-center gap-3 p-3 rounded-sm hover:bg-white/5 transition-colors text-sm"
            >
              <Upload className="w-5 h-5" /> Charger un cours (PDF)
            </button>
            <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept=".pdf" className="hidden" />
          </div>
          <div className="pt-4">
             <button 
              onClick={() => setIsMethodologyOpen(true)}
              className="w-full flex items-center gap-3 p-3 rounded-sm hover:bg-white/5 transition-colors text-sm text-[#C0392B]"
            >
              <FileText className="w-5 h-5" /> Guide Méthodologique
            </button>
          </div>
        </nav>

        <div className="p-4 border-t border-white/10 text-[10px] text-white/30 text-center">
          © 2024 Professeur de Français DAEU <br/> Excellence & Rigueur
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative bg-[#FDFBF7]">
        {/* Toggle Sidebar Button */}
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 bg-[#1A252F] text-white p-1 rounded-full shadow-lg border border-white/10 no-print"
        >
          {isSidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>

        {/* Header */}
        <header className="h-16 bg-white border-b border-[#D1CEC7] px-8 flex items-center justify-between no-print shadow-sm">
          <div className="flex items-center gap-3">
            <BookOpen className="text-[#C0392B]" />
            <h2 className="font-title text-xl text-[#1A252F]">
              {mode === AppMode.CHAT && "Salle de Travail Dirigé"}
              {mode === AppMode.EXAM && "Amphithéâtre d'Examen"}
              {mode === AppMode.QUIZ && "Entraînement aux Citations"}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            {mode === AppMode.EXAM && (
              <div className="flex items-center gap-2 px-4 py-1.5 bg-[#C0392B]/10 rounded-sm border border-[#C0392B]">
                <Timer className="w-4 h-4 text-[#C0392B]" />
                <span className="font-mono text-[#C0392B] font-bold">{formatTime(examTimeLeft)}</span>
              </div>
            )}
            <button onClick={() => window.print()} className="p-2 hover:bg-slate-100 rounded-sm text-slate-500 transition-colors">
              <Printer className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 scrollbar-paper bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]">
          <div className="max-w-4xl mx-auto">
            {mode === AppMode.QUIZ ? (
              <CitationQuiz />
            ) : (
              <div className="space-y-4">
                {messages.map((m, idx) => (
                  <MessageBubble key={idx} message={m} />
                ))}
                {isTyping && (
                  <div className="flex justify-start mb-6">
                    <div className="bg-white p-6 rounded-sm border-l-4 border-[#C0392B] animate-pulse italic text-slate-400">
                      Le professeur rédige sa correction...
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>
        </div>

        {/* Input Bar */}
        {mode !== AppMode.QUIZ && (
          <div className="p-6 bg-white border-t border-[#D1CEC7] no-print">
            <div className="max-w-4xl mx-auto flex gap-4">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                placeholder={mode === AppMode.EXAM ? "Saisissez votre copie d'examen ici..." : "Posez une question ou soumettez un texte..."}
                className="flex-1 p-4 bg-[#FDFBF7] border border-[#D1CEC7] rounded-sm focus:outline-none focus:ring-2 focus:ring-[#C0392B]/20 resize-none h-24 font-serif"
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="bg-[#1A252F] text-white px-6 rounded-sm hover:bg-[#2C3E50] transition-colors disabled:opacity-50"
              >
                <Send className="w-6 h-6" />
              </button>
            </div>
            <p className="max-w-4xl mx-auto mt-2 text-[10px] text-slate-400 text-center italic">
              « Le style, c'est l'homme même. » — Buffon
            </p>
          </div>
        )}
      </main>

      <MethodologyModal isOpen={isMethodologyOpen} onClose={() => setIsMethodologyOpen(false)} />
    </div>
  );
};

export default App;
