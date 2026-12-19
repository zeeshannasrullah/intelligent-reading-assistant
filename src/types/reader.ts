export type ThemeMode = "light" | "sepia" | "dark";
export type CEFRLevel = "A2" | "B1" | "B2" | "C1";
export type NativeLanguage = "ur" | "ar" | "hi" | "es";

export interface WordLookupResult {
  word: string;
  lemma: string;
  pos: string;
  ipa: string;
  contextualMeaning: string;
  nativeTranslation: string;
  romanTranslation?: string;
  synonyms: string[];
  exampleSentence: string;
  source: "cache" | "dictionary" | "ai";
}

export type SentenceActionType = "translate" | "simplify" | "explain";

export interface SentenceActionResult {
  action: SentenceActionType;
  originalText: string;
  resultText: string;
  nativeTranslation?: string;
  keyTakeaway?: string;
  cefrLevel: CEFRLevel;
  source: "ai" | "fallback";
}

export interface ReaderDocument {
  id: string;
  title: string;
  category: string;
  fileType: "sample" | "txt" | "pdf";
  content?: string; // For sample & txt docs
  pageCount: number;
  lastPage: number;
  createdAt: string;
}

export interface HighlightItem {
  id: string;
  documentId: string;
  pageNumber: number;
  text: string;
  color: "yellow" | "mint" | "lavender";
  note?: string;
  createdAt: string;
}

export interface VocabularyItem {
  id: string;
  documentId: string;
  documentTitle: string;
  pageNumber: number;
  word: string;
  lemma: string;
  pos: string;
  ipa: string;
  contextSentence: string;
  contextualMeaning: string;
  nativeTranslation: string;
  romanTranslation?: string;
  masteryStatus: "new" | "learning" | "mastered";
  createdAt: string;
}
