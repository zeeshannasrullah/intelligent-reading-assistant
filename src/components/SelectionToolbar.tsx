"use client";

import { useEffect } from "react";
import {
  useFloating,
  offset,
  flip,
  shift,
  autoUpdate,
} from "@floating-ui/react";
import {
  Highlighter,
  Languages,
  Lightbulb,
  Sparkles,
  Volume2,
} from "lucide-react";
import { SentenceActionType } from "@/types/reader";

interface SelectionToolbarProps {
  anchorRect: DOMRect | null;
  onAction: (action: SentenceActionType) => void;
  onListen: () => void;
  onHighlight: () => void;
}

export function SelectionToolbar({
  anchorRect,
  onAction,
  onListen,
  onHighlight,
}: SelectionToolbarProps) {
  const { refs, floatingStyles } = useFloating({
    placement: "top",
    middleware: [offset(10), flip({ padding: 10 }), shift({ padding: 10 })],
    whileElementsMounted: autoUpdate,
  });

  useEffect(() => {
    if (!anchorRect) return;
    refs.setReference({
      getBoundingClientRect: () => anchorRect,
    });
  }, [anchorRect, refs]);

  if (!anchorRect) return null;

  return (
    <div
      ref={refs.setFloating}
      style={floatingStyles}
      className="z-50 flex flex-wrap items-center gap-1 rounded-full border border-zinc-200 bg-zinc-900 px-2 py-1 text-xs font-medium text-white shadow-xl"
    >
      <button
        onClick={() => onAction("translate")}
        className="flex items-center gap-1 rounded-full px-2.5 py-1 hover:bg-zinc-800"
      >
        <Languages className="h-3.5 w-3.5 text-indigo-300" />
        Translate
      </button>
      <button
        onClick={() => onAction("simplify")}
        className="flex items-center gap-1 rounded-full px-2.5 py-1 hover:bg-zinc-800"
      >
        <Sparkles className="h-3.5 w-3.5 text-amber-300" />
        Simplify
      </button>
      <button
        onClick={() => onAction("explain")}
        className="flex items-center gap-1 rounded-full px-2.5 py-1 hover:bg-zinc-800"
      >
        <Lightbulb className="h-3.5 w-3.5 text-emerald-300" />
        Explain
      </button>
      <div className="h-3.5 w-px bg-zinc-700" />
      <button
        onClick={onListen}
        className="flex items-center gap-1 rounded-full px-2 py-1 hover:bg-zinc-800"
        title="Listen to selection"
      >
        <Volume2 className="h-3.5 w-3.5" />
      </button>
      <button
        onClick={onHighlight}
        className="flex items-center gap-1 rounded-full px-2 py-1 hover:bg-zinc-800"
        title="Highlight selection"
      >
        <Highlighter className="h-3.5 w-3.5 text-yellow-300" />
      </button>
    </div>
  );
}
