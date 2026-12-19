"use client";

import {
  BookMarked,
  Highlighter,
  Loader2,
  Sparkles,
  Trash2,
  Volume2,
  X,
} from "lucide-react";
import {
  HighlightItem,
  SentenceActionResult,
  VocabularyItem,
  WordLookupResult,
} from "@/types/reader";

export type DrawerTab = "details" | "highlights" | "vocabulary";

interface ContextDrawerProps {
  open: boolean;
  activeTab: DrawerTab;
  onTabChange: (tab: DrawerTab) => void;
  onClose: () => void;
  wordResult: WordLookupResult | null;
  sentenceResult: SentenceActionResult | null;
  sentenceLoading: boolean;
  highlights: HighlightItem[];
  docVocabulary: VocabularyItem[];
  onDeleteHighlight: (id: string) => void;
  onSpeak: (text: string) => void;
}

export function ContextDrawer({
  open,
  activeTab,
  onTabChange,
  onClose,
  wordResult,
  sentenceResult,
  sentenceLoading,
  highlights,
  docVocabulary,
  onDeleteHighlight,
  onSpeak,
}: ContextDrawerProps) {
  if (!open) return null;

  return (
    <aside className="fixed inset-y-0 right-0 z-40 flex w-full max-w-md flex-col border-l border-zinc-200 bg-white shadow-2xl sm:w-96">
      <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3">
        <div className="flex items-center gap-1 rounded-lg bg-zinc-100 p-1 text-xs font-medium">
          <button
            onClick={() => onTabChange("details")}
            className={`flex items-center gap-1 rounded-md px-2.5 py-1 transition-colors ${
              activeTab === "details"
                ? "bg-white text-zinc-900 shadow-sm"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
            Details / AI
          </button>
          <button
            onClick={() => onTabChange("highlights")}
            className={`flex items-center gap-1 rounded-md px-2.5 py-1 transition-colors ${
              activeTab === "highlights"
                ? "bg-white text-zinc-900 shadow-sm"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            <Highlighter className="h-3.5 w-3.5 text-amber-500" />
            Highlights ({highlights.length})
          </button>
          <button
            onClick={() => onTabChange("vocabulary")}
            className={`flex items-center gap-1 rounded-md px-2.5 py-1 transition-colors ${
              activeTab === "vocabulary"
                ? "bg-white text-zinc-900 shadow-sm"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            <BookMarked className="h-3.5 w-3.5 text-emerald-600" />
            Vocab ({docVocabulary.length})
          </button>
        </div>

        <button
          onClick={onClose}
          className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
          aria-label="Close drawer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === "details" && (
          <div className="space-y-5">
            {sentenceLoading && (
              <div className="flex items-center gap-2 rounded-xl border border-indigo-100 bg-indigo-50/70 p-4 text-sm text-indigo-700">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Analyzing selected passage...</span>
              </div>
            )}

            {sentenceResult && !sentenceLoading && (
              <div className="space-y-3 rounded-xl border border-zinc-200 bg-zinc-50/70 p-4">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-indigo-700">
                    {sentenceResult.action} · {sentenceResult.cefrLevel}
                  </span>
                  <button
                    onClick={() => onSpeak(sentenceResult.resultText)}
                    className="rounded-md p-1 text-zinc-500 hover:bg-zinc-200/70"
                    title="Listen"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>

                <p className="text-xs italic text-zinc-500 line-clamp-3">
                  &ldquo;{sentenceResult.originalText}&rdquo;
                </p>

                {sentenceResult.nativeTranslation && (
                  <div className="rounded-lg border border-zinc-200 bg-white p-3">
                    <p
                      dir="auto"
                      className="font-urdu text-base font-medium leading-loose text-zinc-900"
                    >
                      {sentenceResult.nativeTranslation}
                    </p>
                  </div>
                )}

                {sentenceResult.resultText && (
                  <p className="text-sm leading-relaxed text-zinc-800">
                    {sentenceResult.resultText}
                  </p>
                )}

                {sentenceResult.keyTakeaway && (
                  <div className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900">
                    <strong>Key Takeaway:</strong> {sentenceResult.keyTakeaway}
                  </div>
                )}
              </div>
            )}

            {wordResult && (
              <div className="space-y-3 rounded-xl border border-zinc-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold capitalize text-zinc-900">
                      {wordResult.word}
                    </h3>
                    <p className="text-xs text-zinc-500">
                      {wordResult.pos} · {wordResult.ipa}
                    </p>
                  </div>
                  <button
                    onClick={() => onSpeak(wordResult.word)}
                    className="rounded-lg border border-zinc-200 p-2 text-zinc-600 hover:bg-zinc-50"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Contextual Meaning
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-800">
                    {wordResult.contextualMeaning}
                  </p>
                </div>

                <div className="rounded-lg bg-zinc-50 p-3">
                  <p
                    dir="auto"
                    className="font-urdu text-base font-semibold leading-loose text-zinc-900"
                  >
                    {wordResult.nativeTranslation}
                  </p>
                  {wordResult.romanTranslation && (
                    <p className="text-xs italic text-zinc-500">
                      {wordResult.romanTranslation}
                    </p>
                  )}
                </div>

                {wordResult.synonyms.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Synonyms
                    </h4>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {wordResult.synonyms.map((syn) => (
                        <span
                          key={syn}
                          className="rounded-md bg-zinc-100 px-2 py-0.5 text-xs text-zinc-700"
                        >
                          {syn}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {wordResult.exampleSentence && (
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Example
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                      {wordResult.exampleSentence}
                    </p>
                  </div>
                )}
              </div>
            )}

            {!sentenceLoading && !sentenceResult && !wordResult && (
              <div className="rounded-xl border border-dashed border-zinc-200 p-6 text-center text-sm text-zinc-500">
                Click any word or highlight a sentence in the document to see
                detailed meanings, Urdu translations, and plain-English
                simplifications here.
              </div>
            )}
          </div>
        )}

        {activeTab === "highlights" && (
          <div className="space-y-3">
            {highlights.length === 0 ? (
              <p className="py-8 text-center text-sm text-zinc-500">
                No highlights yet. Select a sentence in the document and click
                the highlight icon.
              </p>
            ) : (
              highlights.map((h) => (
                <div
                  key={h.id}
                  className="rounded-xl border border-zinc-200 bg-amber-50/40 p-3 text-sm"
                >
                  <div className="mb-1 flex items-center justify-between text-xs text-zinc-500">
                    <span>Page {h.pageNumber}</span>
                    <button
                      onClick={() => onDeleteHighlight(h.id)}
                      className="text-zinc-400 hover:text-red-600"
                      title="Delete highlight"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="leading-relaxed text-zinc-800">{h.text}</p>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === "vocabulary" && (
          <div className="space-y-3">
            {docVocabulary.length === 0 ? (
              <p className="py-8 text-center text-sm text-zinc-500">
                No words saved from this document yet. Click any unfamiliar word
                and press &ldquo;Save Word&rdquo;.
              </p>
            ) : (
              docVocabulary.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-zinc-200 p-3 text-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold capitalize text-zinc-900">
                      {item.word}
                    </span>
                    <span className="text-xs text-zinc-400">
                      Page {item.pageNumber}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-600">
                    {item.contextualMeaning}
                  </p>
                  <p
                    dir="auto"
                    className="font-urdu mt-1 text-sm font-medium text-indigo-700"
                  >
                    {item.nativeTranslation}
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
