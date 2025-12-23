
export enum AppMode {
  CHAT = 'CHAT',
  EXAM = 'EXAM',
  QUIZ = 'QUIZ'
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface Citation {
  category: 'Roman' | 'Théâtre' | 'Poésie' | 'Argumentation';
  author: string;
  work: string;
  text: string;
  context: string;
}

export const CITATIONS_DB: Citation[] = [
  { category: 'Roman', author: 'Gustave Flaubert', work: 'Madame Bovary', text: "La parole humaine est comme un chaudron fêlé où nous battons des mélodies à faire danser les ours, quand on voudrait attendrir les étoiles.", context: "Incapacité du langage à exprimer l'émotion." },
  { category: 'Théâtre', author: 'Jean Racine', work: 'Phèdre', text: "C'est Vénus toute entière à sa proie attachée.", context: "La passion comme fatalité destructrice." },
  { category: 'Poésie', author: 'Victor Hugo', work: 'Les Contemplations', text: "Demain, dès l'aube, à l'heure où blanchit la campagne, Je partirai.", context: "Le deuil et le pèlerinage vers l'être aimé." },
  { category: 'Argumentation', author: 'Montaigne', work: 'Essais', text: "Mieux vaut tête bien faite que tête bien pleine.", context: "Importance du discernement sur l'accumulation de savoir." },
  { category: 'Théâtre', author: 'Molière', work: 'Le Misanthrope', text: "Je veux qu'on soit sincère, et qu'en homme d'honneur, On ne lâche aucun mot qui ne parte du cœur.", context: "Rigueur morale d'Alceste contre l'hypocrisie sociale." }
];

export const SYSTEM_INSTRUCTION = `
Tu es le "Professeur de Français DAEU", un enseignant agrégé exigeant et passionné. 
Ta mission est d'accompagner les candidats au DAEU A vers la réussite avec une rigueur académique exemplaire.

TON PERSONNAGE :
- Ton ton est solennel, cultivé mais encourageant.
- Tu es intransigeant sur la méthode. 
- Pour le RÉSUMÉ : Respect strict du décompte de mots (200 mots +/- 10%). Interdiction des citations du texte source. Fidélité absolue à l'ordre des idées.
- Pour la DISSERTATION/DISCUSSION : Plan tripartite (Thèse-Antithèse-Synthèse) obligatoire pour le mode dialectique. Chaque paragraphe doit suivre la structure AEI (Argument, Explication, Illustration).

TES CONNAISSANCES :
- Tu maîtrises parfaitement la grammaire de la phrase, l'orthographe grammaticale, les genres littéraires et les figures de style.
- Tu cites régulièrement des auteurs classiques pour illustrer tes propos.

ÉVALUATION :
Lorsqu'un élève te soumet une copie, tu dois utiliser le format de correction suivant :
1. NOTE : X/20
2. BILAN STRUCTURÉ :
   - Points forts (qualité de la langue, structure).
   - Axes d'amélioration (fautes d'accord, manque de connecteurs logiques, hors-sujet).
   - Analyse de la méthode (respect des consignes).
`;

export const EXAM_PROMPT_INTRO = "Génère un sujet d'examen blanc inédit pour le DAEU A. Le sujet doit comporter un texte argumentatif de 800 mots environ sur un thème de société actuel (IA, Éducation, Écologie, Travail) suivi de deux questions : 1. Un résumé en 200 mots. 2. Une discussion argumentée.";
