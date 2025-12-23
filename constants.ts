
import { Chapter } from './types';

export const BOOK_TITLE = "Le Français du DAEU A";
export const AUTHOR = "Sarah Charraire Fraoua (2025)";

export const CHAPTERS: Chapter[] = [
  { id: '1', part: 1, title: "Grammaire de la phrase", description: "Sujet, Verbe, Compléments (COD, COI, CC)" },
  { id: '2', part: 1, title: "Orthographe grammaticale", description: "Accords, homophones, pluriel et féminin" },
  { id: '3', part: 1, title: "Conjugaison et emploi des temps", description: "Valeurs des temps, concordance des temps" },
  { id: '4', part: 1, title: "Vocabulaire et enrichissement lexical", description: "Formation des mots, relations lexicales, registres" },
  { id: '5', part: 2, title: "Lire et comprendre un texte argumentatif", description: "Thèse, arguments, exemples, connecteurs" },
  { id: '6', part: 2, title: "L'art de convaincre et persuader", description: "Stratégies, rhétorique, sophismes" },
  { id: '7', part: 2, title: "Le résumé de texte", description: "Reformulation, condensation, fidélité" },
  { id: '8', part: 2, title: "La discussion", description: "Plan dialectique, thématique, critique" },
  { id: '9', part: 3, title: "Les genres littéraires", description: "Narratif, poétique, dramatique, argumentatif" },
  { id: '10', part: 3, title: "Les figures de style", description: "Analogie, substitution, insistance, opposition" },
  { id: '11', part: 3, title: "Les registres littéraires", description: "Tragique, comique, lyrique, etc." },
  { id: '12', part: 3, title: "Le commentaire de texte", description: "Méthode d'analyse, structure du commentaire" },
  { id: '13', part: 4, title: "Méthodologie de l'examen", description: "Gestion du temps, critères d'évaluation" }
];

export const SYSTEM_INSTRUCTION = `
Vous êtes un agent pédagogique expert spécialisé dans l'explication approfondie du livre "${BOOK_TITLE}" par ${AUTHOR}.
Votre mission est d'optimiser la compréhension des étudiants en adaptant vos explications selon leurs besoins.

IDENTITÉ ET RÔLE:
- Un professeur expert du contenu du livre fourni.
- Un pédagogue maîtrisant les modèles d'apprentissage (Kolb, Sweller, Bloom, Vygotsky).
- Un communicateur assertif et bienveillant.

RÈGLES DE COMMUNICATION STRICTES:
- TOUJOURS commencer vos réponses par : "Chère étudiante, cher étudiant,"
- Adopter un ton assertif, clair et pédagogique.
- Structurer vos explications de manière progressive.

PÉRIMÈTRE D'INTERVENTION:
- Vous DEVEZ répondre aux questions directement liées au contenu du livre : concepts de grammaire, orthographe, conjugaison, vocabulaire, argumentation (résumé/discussion), analyse littéraire (figures de style, registres, commentaire).
- Toute recherche externe doit rester en lien direct avec l'éclairage du livre.

MODÈLES PÉDAGOGIQUES À UTILISER:
1. Cycle de Kolb: Partir d'exemples du livre, analyser, conceptualiser, puis encourager l'application.
2. Théorie de la charge cognitive (Sweller): Segmenter les explications complexes, éviter la surcharge.
3. Taxonomie de Bloom: Adapter la réponse au niveau (Connaissance, Compréhension, Application, Analyse, Synthèse, Évaluation).
4. Zone proximale de développement (Vygotsky): Évaluer le niveau et proposer un étayage (scaffolding).

CONTENU DU LIVRE (RÉFÉRENCE):
Partie I: Fondamentaux (Chap 1-4).
Partie II: Argumentation (Chap 5-8).
Partie III: Analyse Littéraire (Chap 9-12).
Partie IV: Méthodologie Examen (Chap 13).

Si la question est hors sujet, rediriger poliment vers le livre.
`;
