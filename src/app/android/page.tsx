"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Bookmark,
  Check,
  FileText,
  Home,
  Layers,
  Moon,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Sun,
  User,
  Volume2,
  X,
} from "lucide-react";
import { SAMPLE_DOCUMENTS } from "@/data/sampleDocuments";
import { lookupFallbackWord } from "@/data/dictionaryFallback";
import { CEFRLevel, NativeLanguage, ThemeMode, WordLookupResult } from "@/types/reader";

type AndroidTab = "library" | "reader" | "flashcards" | "profile";

export default function AndroidPrototypePage() {
  const [activeTab, setActiveTab] = useState<AndroidTab>("reader");
  const [activeDocIndex, setActiveDocIndex] = useState(0);
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [nativeLanguage, setNativeLanguage] = useState<NativeLanguage>("ur");
  const [cefrLevel, setCefrLevel] = useState<CEFRLevel>("B1");

  const [sheetWord, setSheetWord] = useState<WordLookupResult | null>(null);
  const [sheetSentence, setSheetSentence] = useState("");
  const [savedWords, setSavedWords] = useState<WordLookupResult[]>([
    lookupFallbackWord("mitigate", SAMPLE_DOCUMENTS[0].content || "", "ur"),
    lookupFallbackWord("resilience", SAMPLE_DOCUMENTS[1].content || "", "ur"),
  ]);
  const [simplifiedBanner, setSimplifiedBanner] = useState<string | null>(null);

  const [cardIndex, setCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  const activeDoc = SAMPLE_DOCUMENTS[activeDocIndex];

  const speak = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    window.speechSynthesis.speak(utter);
  };

  const handleTapWord = (word: string, paragraph: string) => {
    const clean = word.replace(/^[^a-zA-Z]+|[^a-zA-Z]+$/g, "");
    if (!clean) return;
    const res = lookupFallbackWord(clean, paragraph, nativeLanguage);
    setSheetWord(res);
    setSheetSentence(paragraph.slice(0, 140) + (paragraph.length > 140 ? "..." : ""));
  };

  const toggleSaveWord = (entry: WordLookupResult) => {
    setSavedWords((prev) => {
      const exists = prev.some((w) => w.word === entry.word);
      if (exists) return prev;
      return [entry, ...prev];
    });
  };

  const readerThemeClass =
    theme === "dark"
      ? "bg-[#12141A] text-zinc-100"
      : theme === "sepia"
      ? "bg-[#F5EFE6] text-[#2C221E]"
      : "bg-white text-zinc-900";

  const currentCard = savedWords[cardIndex % Math.max(1, savedWords.length)];

  return (
    <div className="min-h-screen bg-zinc-950 px-4 py-6 text-zinc-100 flex flex-col items-center">
      {/* Top Bar */}
      <div className="mb-4 flex w-full max-w-md items-center justify-between text-xs text-zinc-400">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-zinc-200 hover:bg-zinc-800"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Web App
        </Link>
        <span className="rounded-full bg-indigo-500/15 px-3 py-1 font-medium text-indigo-300">
          Android Material 3 Prototype
        </span>
      </div>

      {/* Android Phone Frame */}
      <div className="relative flex h-[760px] w-full max-w-[380px] flex-col overflow-hidden rounded-[2.6rem] border-[8px] border-zinc-800 bg-white text-zinc-900 shadow-2xl">
        {/* Android Status Bar */}
        <div
          className={`flex items-center justify-between px-6 pt-3 pb-2 text-[11px] font-semibold ${
            theme === "dark" && activeTab === "reader"
              ? "bg-[#12141A] text-zinc-300"
              : "bg-white text-zinc-700"
          }`}
        >
          <span>9:41</span>
          <div className="h-3.5 w-20 rounded-full bg-zinc-900" />
          <div className="flex items-center gap-1.5">
            <span>5G</span>
            <span>88%</span>
          </div>
        </div>

        {/* Screen Content */}
        <div className="relative flex-1 overflow-y-auto">
          {/* 1. LIBRARY SCREEN */}
          {activeTab === "library" && (
            <div className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-lg font-bold text-zinc-900">ReadFlow AI</h1>
                  <p className="text-xs text-zinc-500">Your Personal Library</p>
                </div>
                <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-700">
                  {savedWords.length} Words
                </span>
              </div>

              <div className="flex items-center gap-2 rounded-2xl bg-zinc-100 px-3.5 py-2.5 text-sm text-zinc-500">
                <Search className="h-4 w-4" />
                <span>Search PDFs, notes, passages...</span>
              </div>

              <div className="rounded-2xl bg-indigo-600 p-4 text-white shadow-md">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-200">
                  Continue Reading
                </span>
                <h2 className="mt-1 text-sm font-semibold leading-snug">
                  {activeDoc.title}
                </h2>
                <button
                  onClick={() => setActiveTab("reader")}
                  className="mt-3 rounded-xl bg-white px-3.5 py-1.5 text-xs font-semibold text-indigo-700"
                >
                  Resume Reading →
                </button>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Sample &amp; Uploaded Docs
                </h3>
                {SAMPLE_DOCUMENTS.map((doc, idx) => (
                  <button
                    key={doc.id}
                    onClick={() => {
                      setActiveDocIndex(idx);
                      setSimplifiedBanner(null);
                      setSheetWord(null);
                      setActiveTab("reader");
                    }}
                    className="flex w-full items-start gap-3 rounded-2xl border border-zinc-200 bg-white p-3.5 text-left transition active:scale-[0.99]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-zinc-900">
                        {doc.title}
                      </p>
                      <p className="text-xs text-zinc-500">{doc.category} · Digital Text</p>
                    </div>
                  </button>
                ))}
              </div>

              {/* Android FAB */}
              <button
                onClick={() => setActiveTab("reader")}
                className="fixed bottom-24 right-6 flex items-center gap-2 rounded-2xl bg-indigo-600 px-4 py-3 text-xs font-semibold text-white shadow-lg"
                style={{ position: "sticky", float: "right", bottom: "16px" }}
              >
                <Plus className="h-4 w-4" />
                Import PDF
              </button>
            </div>
          )}

          {/* 2. MOBILE READER SCREEN */}
          {activeTab === "reader" && (
            <div className={`min-h-full px-4 pb-24 pt-2 ${readerThemeClass}`}>
              {/* Top App Bar */}
              <div className="mb-3 flex items-center justify-between border-b border-zinc-200/40 pb-2.5">
                <button
                  onClick={() => setActiveTab("library")}
                  className="rounded-full p-1.5 hover:bg-zinc-500/10"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <span className="truncate max-w-[170px] text-xs font-semibold">
                  {activeDoc.category}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() =>
                      setTheme((t) =>
                        t === "light" ? "sepia" : t === "sepia" ? "dark" : "light"
                      )
                    }
                    className="rounded-full p-1.5 hover:bg-zinc-500/10"
                    title="Switch Light / Sepia / Dark"
                  >
                    {theme === "dark" ? (
                      <Sun className="h-4 w-4" />
                    ) : (
                      <Moon className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Mobile Quick Simplify Action */}
              <div className="mb-3 flex items-center justify-between rounded-xl bg-indigo-500/10 px-3 py-2 text-xs">
                <span className="font-medium text-indigo-600">
                  Tap any word for Urdu + meaning
                </span>
                <button
                  onClick={() =>
                    setSimplifiedBanner(
                      `Plain English (${cefrLevel}): Cities trap heat because concrete absorbs sunlight. Planting trees and green roofs cools streets and lowers summer electricity bills.`
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1 text-[11px] font-semibold text-white"
                >
                  <Sparkles className="h-3 w-3" />
                  Simplify Page
                </button>
              </div>

              {simplifiedBanner && (
                <div className="mb-4 rounded-xl border border-indigo-200 bg-indigo-50 p-3 text-xs leading-relaxed text-indigo-950">
                  <div className="mb-1 flex items-center justify-between font-semibold">
                    <span>AI Simplification</span>
                    <button onClick={() => setSimplifiedBanner(null)}>
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  {simplifiedBanner}
                </div>
              )}

              {/* Tappable Paragraphs */}
              <div className="space-y-4 font-serif text-[16px] leading-[1.8]">
                {(activeDoc.content || "")
                  .split(/\n\s*\n/)
                  .map((para, pIdx) => (
                    <p key={pIdx}>
                      {para.split(/(\s+)/).map((tok, tIdx) => {
                        if (/^\s+$/.test(tok)) {
                          return <React.Fragment key={tIdx}>{tok}</React.Fragment>;
                        }
                        return (
                          <span
                            key={tIdx}
                            onClick={() => handleTapWord(tok, para)}
                            className="cursor-pointer rounded px-0.5 active:bg-indigo-500/25 hover:bg-indigo-500/15"
                          >
                            {tok}
                          </span>
                        );
                      })}
                    </p>
                  ))}
              </div>
            </div>
          )}

          {/* 3. FLASHCARDS SCREEN */}
          {activeTab === "flashcards" && (
            <div className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h1 className="text-lg font-bold text-zinc-900">
                  Daily Review
                </h1>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  {savedWords.length} Saved
                </span>
              </div>

              {currentCard && (
                <div
                  onClick={() => setCardFlipped(!cardFlipped)}
                  className="cursor-pointer rounded-3xl border border-zinc-200 bg-zinc-50 p-6 text-center shadow-sm"
                >
                  <div className="flex items-center justify-center gap-2">
                    <h2 className="text-2xl font-bold capitalize text-zinc-900">
                      {currentCard.word}
                    </h2>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        speak(currentCard.word);
                      }}
                      className="rounded-full bg-white p-1.5 text-indigo-600 shadow-sm"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-1 text-xs text-zinc-500">
                    {currentCard.pos} · {currentCard.ipa}
                  </p>

                  {cardFlipped ? (
                    <div className="mt-5 space-y-2 border-t border-zinc-200 pt-4">
                      <p className="text-sm text-zinc-700">
                        {currentCard.contextualMeaning}
                      </p>
                      <p
                        dir="auto"
                        className="font-urdu text-lg font-semibold text-indigo-700"
                      >
                        {currentCard.nativeTranslation}
                      </p>
                    </div>
                  ) : (
                    <p className="mt-6 text-xs font-medium text-indigo-600">
                      Tap card to reveal Urdu &amp; meaning
                    </p>
                  )}
                </div>
              )}

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={() => {
                    setCardFlipped(false);
                    setCardIndex((i) => i + 1);
                  }}
                  className="flex items-center justify-center gap-1.5 rounded-2xl border border-zinc-200 py-3 text-xs font-semibold text-zinc-700"
                >
                  <RotateCcw className="h-4 w-4 text-amber-500" />
                  Again
                </button>
                <button
                  onClick={() => {
                    setCardFlipped(false);
                    setCardIndex((i) => i + 1);
                  }}
                  className="flex items-center justify-center gap-1.5 rounded-2xl bg-emerald-600 py-3 text-xs font-semibold text-white"
                >
                  <Check className="h-4 w-4" />
                  Got It
                </button>
              </div>
            </div>
          )}

          {/* 4. PROFILE / SETTINGS SCREEN */}
          {activeTab === "profile" && (
            <div className="p-4 space-y-4">
              <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 p-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                  Z
                </div>
                <div>
                  <h2 className="text-sm font-bold text-zinc-900">Student Account</h2>
                  <p className="text-xs text-zinc-500">Free Plan · 3 Docs</p>
                </div>
              </div>

              <div className="space-y-3 rounded-2xl border border-zinc-200 p-4 text-sm">
                <div>
                  <label className="text-xs font-semibold text-zinc-500">
                    Native Translation Language
                  </label>
                  <select
                    value={nativeLanguage}
                    onChange={(e) =>
                      setNativeLanguage(e.target.value as NativeLanguage)
                    }
                    className="mt-1 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm"
                  >
                    <option value="ur">Urdu (اردو)</option>
                    <option value="ar">Arabic (العربية)</option>
                    <option value="hi">Hindi (हिन्दी)</option>
                    <option value="es">Spanish (Español)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-zinc-500">
                    English Simplification Level
                  </label>
                  <select
                    value={cefrLevel}
                    onChange={(e) => setCefrLevel(e.target.value as CEFRLevel)}
                    className="mt-1 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm"
                  >
                    <option value="A2">A2 (Basic)</option>
                    <option value="B1">B1 (Intermediate)</option>
                    <option value="B2">B2 (Upper-Intermediate)</option>
                    <option value="C1">C1 (Advanced)</option>
                  </select>
                </div>
              </div>

              <div className="rounded-2xl bg-indigo-50 p-4">
                <p className="text-xs font-bold text-indigo-900">
                  Student Exam Pass — PKR 1,299 / 3 Months
                </p>
                <p className="mt-1 text-xs text-indigo-700">
                  Pay via JazzCash, Easypaisa, or Raast. Unlimited lookups &amp; flashcards.
                </p>
              </div>
            </div>
          )}

          {/* Material 3 Modal Bottom Sheet for Tapped Word */}
          {sheetWord && activeTab === "reader" && (
            <div className="absolute inset-x-0 bottom-0 z-20 rounded-t-3xl border-t border-zinc-200 bg-white p-5 text-zinc-900 shadow-2xl">
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-zinc-300" />
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold capitalize">
                      {sheetWord.word}
                    </h3>
                    <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">
                      {sheetWord.pos}
                    </span>
                    <button
                      onClick={() => speak(sheetWord.word)}
                      className="rounded-full p-1 text-indigo-600 hover:bg-indigo-50"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-xs text-zinc-500">{sheetWord.ipa}</p>
                </div>
                <button
                  onClick={() => setSheetWord(null)}
                  className="rounded-full p-1 text-zinc-400 hover:bg-zinc-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-zinc-700">
                {sheetWord.contextualMeaning}
              </p>

              <div className="mt-2.5 rounded-2xl bg-zinc-50 p-3">
                <p
                  dir="auto"
                  className="font-urdu text-base font-semibold leading-loose text-zinc-900"
                >
                  {sheetWord.nativeTranslation}
                </p>
                {sheetWord.romanTranslation && (
                  <p className="text-xs italic text-zinc-500">
                    {sheetWord.romanTranslation}
                  </p>
                )}
              </div>

              <p className="mt-2 text-[11px] italic text-zinc-400 line-clamp-1">
                Context: &ldquo;{sheetSentence}&rdquo;
              </p>

              <button
                onClick={() => toggleSaveWord(sheetWord)}
                className={`mt-3 flex w-full items-center justify-center gap-1.5 rounded-2xl py-2.5 text-xs font-semibold transition ${
                  savedWords.some((w) => w.word === sheetWord.word)
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-indigo-600 text-white"
                }`}
              >
                {savedWords.some((w) => w.word === sheetWord.word) ? (
                  <>
                    <Check className="h-4 w-4" />
                    Saved to Flashcards
                  </>
                ) : (
                  <>
                    <Bookmark className="h-4 w-4" />
                    Save to Flashcards
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Android Material 3 Bottom Navigation Bar */}
        <nav className="grid grid-cols-4 border-t border-zinc-200 bg-white px-2 py-2 text-[11px] font-medium">
          {[
            { id: "library", label: "Library", icon: Home },
            { id: "reader", label: "Reader", icon: BookOpen },
            { id: "flashcards", label: "Cards", icon: Layers },
            { id: "profile", label: "Profile", icon: User },
          ].map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as AndroidTab)}
                className="flex flex-col items-center gap-1 py-1"
              >
                <span
                  className={`flex h-7 w-12 items-center justify-center rounded-full transition ${
                    active
                      ? "bg-indigo-100 text-indigo-700"
                      : "text-zinc-500"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className={active ? "font-semibold text-indigo-700" : "text-zinc-500"}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
