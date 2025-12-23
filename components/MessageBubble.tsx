
import React from 'react';
import { Message } from '../types';

export const MessageBubble: React.FC<{ message: Message }> = ({ message }) => {
  const isModel = message.role === 'model';
  
  return (
    <div className={`flex ${isModel ? 'justify-start' : 'justify-end'} mb-6 group`}>
      <div className={`max-w-[85%] p-6 rounded-sm shadow-sm relative ${
        isModel 
          ? 'bg-white border-l-4 border-[#C0392B] text-[#1A252F]' 
          : 'bg-[#F3F1ED] border-r-4 border-[#1A252F] text-[#1A252F]'
      }`}>
        {isModel && (
          <div className="absolute -top-4 left-0 font-title italic text-xs text-[#C0392B] bg-[#FDFBF7] px-2 border border-[#C0392B]">
            Correction Académique
          </div>
        )}
        <div className="prose prose-sm prose-slate max-w-none prose-headings:font-title prose-headings:text-[#1A252F] leading-relaxed whitespace-pre-wrap">
          {message.text}
        </div>
        <div className="mt-4 text-[10px] opacity-40 text-right font-mono">
          {new Date(message.timestamp).toLocaleTimeString()}
        </div>
      </div>
    </div>
  );
};
