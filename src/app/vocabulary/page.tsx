"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  RotateCcw,
  Search,
  Trash2,
  Volume2,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { loadVocabulary, saveVocabulary } from "@/lib/storage";
import { VocabularyItem } from "@/types/reader";

export default function VocabularyPage() {
  const [items, setItems] = useState<VocabularyItem[]>([]);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [flashcardMode, setFlashcardMode] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setItems(loadVocabulary());
  }, []);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchesQuery =
        !query ||
        item.word.toLowerCase().includes(query.toLowerCase()) ||
        item.contextualMeaning.toLowerCase().includes(query.toLowerCase());
      const matchesStatus =
        statusFilter === "all" || item.masteryStatus === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [items, query, statusFilter]);

  const speak = (word: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(word);
    utter.lang = "en-US";
    window.speechSynthesis.speak(utter);
  };

  const updateStatus = (
    id: string,
    status: VocabularyItem["masteryStatus"]
  ) => {
    const next = items.map((i) =>
      i.id === id ? { ...i, masteryStatus: status } : i
    );
    setItems(next);
    saveVocabulary(next);
  };

  const deleteItem = (id: string) => {
    const next = items.filter((i) => i.id !== id);
    setItems(next);
    saveVocabulary(next);
  };

  const currentCard = filtered[cardIndex];

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-900">
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Vocabulary Notebook
            </h1>
            <p className="mt-1 text-sm text-zinc-600">
              Words saved from your documents with their original sentence
              context.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {filtered.length > 0 && (
              <button
                onClick={() => {
                  setFlashcardMode(!flashcardMode);
                  setCardIndex(0);
                  setFlipped(false);
                }}
                className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                {flashcardMode ? "Back to List" : "Practice Flashcards"}
              </button>
            )}
          </div>
        </div>

        {items.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-zinc-300 bg-white p-12 text-center">
            <BookOpen className="mx-auto h-10 w-10 text-zinc-400" />
            <h2 className="mt-3 text-base font-semibold">
              Your Vocabulary Notebook is empty
            </h2>
            <p className="mt-1 text-sm text-zinc-500">
              Open a document in the Reading Workspace, click any word, and
              press &ldquo;Save Word&rdquo;.
            </p>
            <Link
              href="/reader"
              className="mt-5 inline-flex items-center rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Go to Reading Workspace
            </Link>
          </div>
        ) : flashcardMode && currentCard ? (
          <div className="mx-auto mt-10 max-w-xl">
            <div className="mb-3 flex items-center justify-between text-xs text-zinc-500">
              <span>
                Card {cardIndex + 1} of {filtered.length}
              </span>
              <span>{currentCard.documentTitle}</span>
            </div>

            <div
              onClick={() => setFlipped(!flipped)}
              className="cursor-pointer rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-lg transition hover:border-indigo-200"
            >
              <div className="flex items-center justify-center gap-2">
                <h2 className="text-3xl font-bold capitalize">
                  {currentCard.word}
                </h2>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    speak(currentCard.word);
                  }}
                  className="rounded-full p-2 text-zinc-500 hover:bg-zinc-100"
                >
                  <Volume2 className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-1 text-sm text-zinc-500">
                {currentCard.pos} · {currentCard.ipa}
              </p>

              <p className="mt-6 rounded-xl bg-zinc-50 p-4 font-serif text-base italic text-zinc-700">
                &ldquo;{currentCard.contextSentence}&rdquo;
              </p>

              {flipped ? (
                <div className="mt-6 space-y-3 border-t border-zinc-100 pt-6">
                  <p className="text-base text-zinc-800">
                    {currentCard.contextualMeaning}
                  </p>
                  <p
                    dir="auto"
                    className="font-urdu text-xl font-semibold text-indigo-700"
                  >
                    {currentCard.nativeTranslation}
                  </p>
                </div>
              ) : (
                <p className="mt-6 text-xs font-medium text-indigo-600">
                  Click card to reveal meaning &amp; translation
                </p>
              )}
            </div>

            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                onClick={() => {
                  updateStatus(currentCard.id, "learning");
                  setFlipped(false);
                  setCardIndex((i) => (i + 1) % filtered.length);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
              >
                <RotateCcw className="h-4 w-4 text-amber-500" />
                Review Again
              </button>
              <button
                onClick={() => {
                  updateStatus(currentCard.id, "mastered");
                  setFlipped(false);
                  setCardIndex((i) => (i + 1) % filtered.length);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                <CheckCircle2 className="h-4 w-4" />
                Mark Mastered
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search saved words or meanings..."
                  className="w-full rounded-xl border border-zinc-200 bg-white py-2 pl-9 pr-3 text-sm focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm"
              >
                <option value="all">All Statuses</option>
                <option value="new">New</option>
                <option value="learning">Learning</option>
                <option value="mastered">Mastered</option>
              </select>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-semibold capitalize">
                          {item.word}
                        </h3>
                        <button
                          onClick={() => speak(item.word)}
                          className="rounded p-1 text-zinc-400 hover:bg-zinc-100 hover:text-indigo-600"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-xs text-zinc-500">
                        {item.pos} · {item.ipa}
                      </p>
                    </div>

                    <button
                      onClick={() => deleteItem(item.id)}
                      className="rounded p-1 text-zinc-400 hover:text-red-600"
                      title="Delete word"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="mt-3 text-sm text-zinc-700">
                    {item.contextualMeaning}
                  </p>
                  <p
                    dir="auto"
                    className="font-urdu mt-2 text-base font-semibold text-indigo-700"
                  >
                    {item.nativeTranslation}
                  </p>

                  <p className="mt-3 rounded-lg bg-zinc-50 p-2.5 text-xs italic text-zinc-600">
                    &ldquo;{item.contextSentence}&rdquo;
                  </p>

                  <div className="mt-3 flex items-center justify-between text-xs text-zinc-400">
                    <span className="truncate max-w-[200px]">
                      {item.documentTitle}
                    </span>
                    <span className="rounded-full bg-zinc-100 px-2 py-0.5 font-medium capitalize text-zinc-700">
                      {item.masteryStatus}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
