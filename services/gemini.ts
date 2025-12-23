
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";
import { Message } from "../types";

export class GeminiService {
  private ai: any;
  private modelName = 'gemini-3-pro-preview';

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  }

  async sendMessage(history: Message[], userInput: string): Promise<string> {
    try {
      const formattedHistory = history.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }]
      }));

      const response = await this.ai.models.generateContent({
        model: this.modelName,
        contents: [
          ...formattedHistory,
          { role: 'user', parts: [{ text: userInput }] }
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
          topK: 64,
          topP: 0.95,
        },
      });

      return response.text || "Désolé, je n'ai pas pu générer de réponse.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      if (error instanceof Error && error.message.includes("API key")) {
          return "Erreur : La clé API n'est pas configurée correctement.";
      }
      return "Une erreur est survenue lors de la communication avec le professeur. Veuillez réessayer.";
    }
  }
}

export const geminiService = new GeminiService();
