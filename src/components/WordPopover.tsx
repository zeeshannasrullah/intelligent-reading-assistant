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
  Bookmark,
  Check,
  ChevronRight,
  Loader2,
  Volume2,
  X,
} from "lucide-react";
import { WordLookupResult } from "@/types/reader";

interface WordPopoverProps {
  anchorRect: DOMRect | null;
  loading: boolean;
  result: WordLookupResult | null;
  isSaved: boolean;
  onSpeak: (word: string) => void;
  onSave: () => void;
  onMoreDetails: () => void;
  onClose: () => void;
}

export function WordPopover({
  anchorRect,
  loading,
  result,
  isSaved,
  onSpeak,
  onSave,
  onMoreDetails,
  onClose,
}: WordPopoverProps) {
  const { refs, floatingStyles } = useFloating({
    placement: "bottom-start",
    middleware: [offset(10), flip({ padding: 12 }), shift({ padding: 12 })],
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
      className="z-50 w-80 max-w-[92vw] rounded-xl border border-zinc-200 bg-white p-4 text-zinc-900 shadow-xl ring-1 ring-black/5"
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        {loading ? (
          <div className="flex items-center gap-2 text-sm text-zinc-500">
            <Loader2 className="h-4 w-4 animate-spin text-indigo-600" />
            <span>Looking up meaning...</span>
          </div>
        ) : result ? (
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-semibold capitalize text-zinc-900">
                {result.word}
              </h3>
              <span className="rounded-md bg-indigo-50 px-1.5 py-0.5 text-[11px] font-medium text-indigo-700">
                {result.pos}
              </span>
              <button
                onClick={() => onSpeak(result.word)}
                title="Pronounce word"
                className="rounded-md p-1 text-zinc-500 hover:bg-zinc-100 hover:text-indigo-600"
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </div>
            <p className="text-xs text-zinc-500">{result.ipa}</p>
          </div>
        ) : null}

        <button
          onClick={onClose}
          aria-label="Close popup"
          className="rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {!loading && result && (
        <div className="space-y-2.5 text-sm">
          <p className="leading-relaxed text-zinc-700">
            {result.contextualMeaning}
          </p>

          <div className="rounded-lg bg-zinc-50 px-3 py-2 border border-zinc-100">
            <p
              dir="auto"
              className="font-urdu text-base font-semibold leading-loose text-zinc-900"
            >
              {result.nativeTranslation}
            </p>
            {result.romanTranslation && (
              <p className="text-xs italic text-zinc-500 mt-0.5">
                {result.romanTranslation}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between pt-1">
            <button
              onClick={onSave}
              disabled={isSaved}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                isSaved
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-indigo-600 text-white hover:bg-indigo-700"
              }`}
            >
              {isSaved ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Saved
                </>
              ) : (
                <>
                  <Bookmark className="h-3.5 w-3.5" />
                  Save Word
                </>
              )}
            </button>

            <button
              onClick={onMoreDetails}
              className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-800"
            >
              More Details
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
