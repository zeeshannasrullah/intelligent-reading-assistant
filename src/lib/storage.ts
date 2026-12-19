import {
  CEFRLevel,
  HighlightItem,
  NativeLanguage,
  ReaderDocument,
  ThemeMode,
  VocabularyItem,
} from "@/types/reader";

const KEYS = {
  DOCS: "ira_custom_documents_v1",
  VOCAB: "ira_vocabulary_v1",
  HIGHLIGHTS: "ira_highlights_v1",
  PREFS: "ira_preferences_v1",
};

export interface UserPreferences {
  theme: ThemeMode;
  nativeLanguage: NativeLanguage;
  cefrLevel: CEFRLevel;
  fontSize: number;
}

const DEFAULT_PREFS: UserPreferences = {
  theme: "light",
  nativeLanguage: "ur",
  cefrLevel: "B1",
  fontSize: 18,
};

function isBrowser() {
  return typeof window !== "undefined";
}

export function loadPreferences(): UserPreferences {
  if (!isBrowser()) return DEFAULT_PREFS;
  try {
    const raw = localStorage.getItem(KEYS.PREFS);
    return raw ? { ...DEFAULT_PREFS, ...JSON.parse(raw) } : DEFAULT_PREFS;
  } catch {
    return DEFAULT_PREFS;
  }
}

export function savePreferences(prefs: UserPreferences) {
  if (!isBrowser()) return;
  localStorage.setItem(KEYS.PREFS, JSON.stringify(prefs));
}

export function loadCustomDocuments(): ReaderDocument[] {
  if (!isBrowser()) return [];
  try {
    const raw = localStorage.getItem(KEYS.DOCS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCustomDocuments(docs: ReaderDocument[]) {
  if (!isBrowser()) return;
  localStorage.setItem(KEYS.DOCS, JSON.stringify(docs));
}

export function loadVocabulary(): VocabularyItem[] {
  if (!isBrowser()) return [];
  try {
    const raw = localStorage.getItem(KEYS.VOCAB);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveVocabulary(items: VocabularyItem[]) {
  if (!isBrowser()) return;
  localStorage.setItem(KEYS.VOCAB, JSON.stringify(items));
}

export function loadHighlights(): HighlightItem[] {
  if (!isBrowser()) return [];
  try {
    const raw = localStorage.getItem(KEYS.HIGHLIGHTS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveHighlights(items: HighlightItem[]) {
  if (!isBrowser()) return;
  localStorage.setItem(KEYS.HIGHLIGHTS, JSON.stringify(items));
}
