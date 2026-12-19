"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileText,
  Languages,
  Sparkles,
  Volume2,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { WordPopover } from "@/components/WordPopover";
import { lookupFallbackWord } from "@/data/dictionaryFallback";
import { WordLookupResult } from "@/types/reader";

const DEMO_PARAGRAPH =
  "Rapid urbanization has created adverse thermal impacts across modern cities. To mitigate these nocturnal heatwaves, planners rely on empirical research and unprecedented civic resilience.";

const HIGHLIGHTED_DEMO_WORDS = new Set([
  "urbanization",
  "adverse",
  "mitigate",
  "nocturnal",
  "empirical",
  "unprecedented",
  "resilience",
]);

export default function HomePage() {
  const [anchorRect, setAnchorRect] = useState<DOMRect | null>(null);
  const [lookupResult, setLookupResult] = useState<WordLookupResult | null>(null);
  const [savedWords, setSavedWords] = useState<string[]>([]);

  const handleDemoWordClick = (word: string, rect: DOMRect) => {
    const res = lookupFallbackWord(word, DEMO_PARAGRAPH, "ur");
    setAnchorRect(rect);
    setLookupResult(res);
  };

  const speak = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    window.speechSynthesis.speak(utter);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-900">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
                <Sparkles className="h-3.5 w-3.5" />
                Built for Students, IELTS/CSS Aspirants & Researchers
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
                Read any English PDF without leaving the page.
              </h1>

              <p className="mt-4 text-lg leading-relaxed text-zinc-600">
                Click any unfamiliar word for instant contextual meaning,{" "}
                <strong className="font-semibold text-zinc-900">
                  Urdu &amp; multilingual translation
                </strong>
                , and pronunciation. Highlight complex sentences to simplify
                them into plain English—and save words straight to flashcards.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/reader"
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                >
                  Open Reading Workspace
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-50"
                >
                  View Student Pricing (PKR &amp; USD)
                </Link>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-zinc-500">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Digital PDF &amp; TXT
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Urdu + Roman Urdu
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Free to try — no signup needed
                </span>
              </div>
            </div>

            {/* Interactive Live Demo Card */}
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-lg ring-1 ring-black/5">
              <div className="mb-3 flex items-center justify-between border-b border-zinc-100 pb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                  Live Interactive Demo · Click any highlighted word
                </span>
                <span className="rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-600">
                  EN → اردو
                </span>
              </div>

              <p className="font-serif text-lg leading-[1.9] text-zinc-800">
                {DEMO_PARAGRAPH.split(/(\s+)/).map((tok, i) => {
                  if (/^\s+$/.test(tok)) return <React.Fragment key={i}>{tok}</React.Fragment>;
                  const clean = tok.replace(/^[^a-zA-Z]+|[^a-zA-Z]+$/g, "");
                  const isHighlighted = HIGHLIGHTED_DEMO_WORDS.has(
                    clean.toLowerCase()
                  );
                  return (
                    <span
                      key={i}
                      onClick={(e) =>
                        handleDemoWordClick(
                          clean,
                          (e.target as HTMLElement).getBoundingClientRect()
                        )
                      }
                      className={`cursor-pointer rounded px-0.5 transition-colors ${
                        isHighlighted
                          ? "bg-indigo-50 text-indigo-900 underline decoration-indigo-300 decoration-dotted underline-offset-4 hover:bg-indigo-100"
                          : "hover:bg-zinc-100"
                      }`}
                    >
                      {tok}
                    </span>
                  );
                })}
              </p>

              <p className="mt-4 text-xs text-zinc-400">
                Tip: Try clicking{" "}
                <span className="font-medium text-zinc-600">mitigate</span>,{" "}
                <span className="font-medium text-zinc-600">nocturnal</span>, or{" "}
                <span className="font-medium text-zinc-600">resilience</span>.
              </p>
            </div>
          </div>
        </section>

        {/* Value Props */}
        <section className="border-t border-zinc-200/80 bg-white py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-zinc-200 p-6">
                <FileText className="h-6 w-6 text-indigo-600" />
                <h3 className="mt-4 text-base font-semibold">
                  Layout-Preserving PDF Reader
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Unlike apps that flatten books into plain text, ReadFlow keeps
                  diagrams, columns, and academic formatting intact while making
                  every word clickable.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-200 p-6">
                <Languages className="h-6 w-6 text-indigo-600" />
                <h3 className="mt-4 text-base font-semibold">
                  Context-Aware + CEFR Simplification
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Get the exact meaning for the sentence you are reading, Urdu
                  script + Roman Urdu, and one-click plain-English rewrites for
                  dense academic paragraphs.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-200 p-6">
                <div className="flex items-center gap-2 text-indigo-600">
                  <BookOpen className="h-6 w-6" />
                  <Volume2 className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold">
                  Vocabulary Notebook &amp; Flashcards
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Every saved word keeps its original source sentence and
                  pronunciation so you actually remember what you read for exams
                  and research.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <WordPopover
        anchorRect={anchorRect}
        loading={false}
        result={lookupResult}
        isSaved={
          !!lookupResult && savedWords.includes(lookupResult.word.toLowerCase())
        }
        onSpeak={speak}
        onSave={() => {
          if (lookupResult) {
            setSavedWords((prev) => [...prev, lookupResult.word.toLowerCase()]);
          }
        }}
        onMoreDetails={() => {}}
        onClose={() => setAnchorRect(null)}
      />
    </div>
  );
}
