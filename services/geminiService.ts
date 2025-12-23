
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION, Message } from "../types";

export const getGeminiResponse = async (
  messages: Message[], 
  context?: string, 
  specialPrompt?: string
) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  
  const history = messages.slice(0, -1).map(m => ({
    role: m.role === 'user' ? 'user' : 'model',
    parts: [{ text: m.text }]
  }));

  const currentMessage = messages[messages.length - 1].text;
  const fullPrompt = specialPrompt 
    ? `${specialPrompt}\n\n${currentMessage}` 
    : context 
      ? `Utilise ces cours comme contexte : ${context}\n\nQuestion de l'élève : ${currentMessage}`
      : currentMessage;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: [
      ...history.map(h => ({ role: h.role, parts: h.parts })),
      { role: 'user', parts: [{ text: fullPrompt }] }
    ],
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });

  return response.text || "Je n'ai pas pu générer de réponse. Veuillez réessayer.";
};
