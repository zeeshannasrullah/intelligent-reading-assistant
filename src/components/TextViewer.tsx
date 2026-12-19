"use client";

import React from "react";
import { ThemeMode } from "@/types/reader";

interface TextViewerProps {
  content: string;
  theme: ThemeMode;
  fontSize: number;
  onWordClick: (word: string, sentence: string, rect: DOMRect) => void;
  onSentenceSelect: (text: string, rect: DOMRect) => void;
}

const THEME_CLASSES: Record<ThemeMode, string> = {
  light: "bg-white text-[#18181B] border-zinc-200",
  sepia: "bg-[#F5EFE6] text-[#2C221E] border-[#E6DAC8]",
  dark: "bg-[#111318] text-[#E4E4E7] border-zinc-800",
};

function extractSentenceForParagraph(paragraph: string, targetWord: string): string {
  const sentences = paragraph.match(/[^.!?]+[.!?]+/g) || [paragraph];
  const found = sentences.find((s) =>
    s.toLowerCase().includes(targetWord.toLowerCase())
  );
  return (found || paragraph).trim();
}

export function TextViewer({
  content,
  theme,
  fontSize,
  onWordClick,
  onSentenceSelect,
}: TextViewerProps) {
  const paragraphs = content
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const handleMouseUp = () => {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) return;
    const text = selection.toString().trim();
    if (text.split(/\s+/).length >= 2 && text.length >= 8) {
      const range = selection.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      onSentenceSelect(text, rect);
    }
  };

  return (
    <article
      onMouseUp={handleMouseUp}
      style={{ fontSize: `${fontSize}px` }}
      className={`mx-auto max-w-3xl rounded-2xl border p-6 sm:p-10 shadow-sm transition-colors font-serif leading-[1.8] ${THEME_CLASSES[theme]}`}
    >
      {paragraphs.map((para, pIdx) => {
        const tokens = para.split(/(\s+)/);
        return (
          <p key={pIdx} className="mb-6 last:mb-0">
            {tokens.map((token, tIdx) => {
              if (/^\s+$/.test(token)) {
                return <React.Fragment key={tIdx}>{token}</React.Fragment>;
              }
              const clean = token.replace(/^[^a-zA-Z]+|[^a-zA-Z]+$/g, "");
              if (!clean) {
                return <React.Fragment key={tIdx}>{token}</React.Fragment>;
              }
              return (
                <span
                  key={tIdx}
                  onClick={(e) => {
                    const sel = window.getSelection();
                    if (sel && !sel.isCollapsed && sel.toString().trim().length > 0) {
                      return;
                    }
                    e.stopPropagation();
                    const rect = (e.target as HTMLElement).getBoundingClientRect();
                    const sentence = extractSentenceForParagraph(para, clean);
                    onWordClick(clean, sentence, rect);
                  }}
                  className="cursor-pointer rounded px-0.5 transition-colors hover:bg-indigo-500/15"
                >
                  {token}
                </span>
              );
            })}
          </p>
        );
      })}
    </article>
  );
}
