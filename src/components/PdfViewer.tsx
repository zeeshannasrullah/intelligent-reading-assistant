"use client";

import { useEffect, useRef, useState } from "react";
import { AlertTriangle, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";

interface PdfViewerProps {
  fileData: ArrayBuffer;
  initialPage?: number;
  onPageChange?: (page: number, total: number) => void;
  onWordClick: (word: string, sentence: string, rect: DOMRect) => void;
  onSentenceSelect: (text: string, rect: DOMRect) => void;
}

export function PdfViewer({
  fileData,
  initialPage = 1,
  onPageChange,
  onWordClick,
  onSentenceSelect,
}: PdfViewerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const textLayerRef = useRef<HTMLDivElement | null>(null);
  const [pdfDoc, setPdfDoc] = useState<any>(null);
  const [pageNumber, setPageNumber] = useState(initialPage);
  const [numPages, setNumPages] = useState(1);
  const [scale, setScale] = useState(1.25);
  const [isScannedWarning, setIsScannedWarning] = useState(false);
  const [pageText, setPageText] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function loadPdf() {
      try {
        setError(null);
        const pdfjsLib = await import("pdfjs-dist");
        pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

        const loadingTask = pdfjsLib.getDocument({ data: fileData.slice(0) });
        const doc = await loadingTask.promise;
        if (cancelled) return;

        setPdfDoc(doc);
        setNumPages(doc.numPages);
        onPageChange?.(1, doc.numPages);

        // Scanned-PDF detection across first up to 3 pages
        const checkPages = Math.min(3, doc.numPages);
        let totalChars = 0;
        for (let i = 1; i <= checkPages; i++) {
          const p = await doc.getPage(i);
          const tc = await p.getTextContent();
          const str = tc.items.map((it: any) => it.str || "").join(" ").trim();
          totalChars += str.length;
        }
        if (!cancelled) {
          setIsScannedWarning(totalChars / checkPages < 30);
        }
      } catch (err) {
        console.error(err);
        if (!cancelled) {
          setError("Could not load this PDF file. Please try another digital PDF.");
        }
      }
    }
    loadPdf();
    return () => {
      cancelled = true;
    };
  }, [fileData]);

  useEffect(() => {
    let cancelled = false;
    async function renderPage() {
      if (!pdfDoc || !canvasRef.current || !textLayerRef.current) return;

      const page = await pdfDoc.getPage(pageNumber);
      if (cancelled) return;

      const viewport = page.getViewport({ scale });
      const canvas = canvasRef.current;
      const context = canvas.getContext("2d");
      if (!context) return;

      const outputScale = window.devicePixelRatio || 1;
      canvas.width = Math.floor(viewport.width * outputScale);
      canvas.height = Math.floor(viewport.height * outputScale);
      canvas.style.width = `${Math.floor(viewport.width)}px`;
      canvas.style.height = `${Math.floor(viewport.height)}px`;

      const transform =
        outputScale !== 1 ? [outputScale, 0, 0, outputScale, 0, 0] : undefined;

      await page.render({
        canvasContext: context,
        transform,
        viewport,
      }).promise;

      if (cancelled) return;

      const textLayerDiv = textLayerRef.current;
      textLayerDiv.innerHTML = "";
      textLayerDiv.style.width = `${Math.floor(viewport.width)}px`;
      textLayerDiv.style.height = `${Math.floor(viewport.height)}px`;

      const textContent = await page.getTextContent();
      if (cancelled) return;

      const fullText = textContent.items
        .map((item: any) => item.str || "")
        .join(" ")
        .replace(/\s+/g, " ");
      setPageText(fullText);

      const pdfjsLib = await import("pdfjs-dist");
      const textLayer = new pdfjsLib.TextLayer({
        textContentSource: textContent,
        container: textLayerDiv,
        viewport,
      });
      await textLayer.render();
    }

    renderPage();
    return () => {
      cancelled = true;
    };
  }, [pdfDoc, pageNumber, scale]);

  const handleTextLayerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const sel = window.getSelection();
    if (sel && !sel.isCollapsed && sel.toString().trim().split(/\s+/).length >= 2) {
      return;
    }

    const range = document.caretRangeFromPoint
      ? document.caretRangeFromPoint(e.clientX, e.clientY)
      : null;

    if (!range || !range.startContainer.textContent) return;

    const text = range.startContainer.textContent;
    const offset = range.startOffset;

    let start = offset;
    let end = offset;
    while (start > 0 && /[a-zA-Z'-]/.test(text[start - 1])) start--;
    while (end < text.length && /[a-zA-Z'-]/.test(text[end])) end++;

    const clickedWord = text.slice(start, end).replace(/^[^a-zA-Z]+|[^a-zA-Z]+$/g, "");
    if (!clickedWord) return;

    const wordRange = document.createRange();
    wordRange.setStart(range.startContainer, start);
    wordRange.setEnd(range.startContainer, end);
    const rect = wordRange.getBoundingClientRect();

    const idx = pageText.toLowerCase().indexOf(clickedWord.toLowerCase());
    const snippet =
      idx >= 0
        ? pageText.slice(Math.max(0, idx - 120), Math.min(pageText.length, idx + 160))
        : text;

    onWordClick(clickedWord, snippet, rect);
  };

  const handleMouseUp = () => {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed) return;
    const selected = sel.toString().trim();
    if (selected.split(/\s+/).length >= 2 && selected.length >= 8) {
      const rect = sel.getRangeAt(0).getBoundingClientRect();
      onSentenceSelect(selected, rect);
    }
  };

  if (error) {
    return (
      <div className="mx-auto max-w-2xl rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
        {error}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center">
      {isScannedWarning && (
        <div className="mb-4 flex max-w-2xl items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div>
            <strong>Scanned PDF Detected:</strong> This document appears to be
            image-based without a selectable text layer. Scanned-document OCR is
            planned for Phase 2—for now, try a digital text-selectable PDF or
            paste text.
          </div>
        </div>
      )}

      <div className="mb-4 flex flex-wrap items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-sm shadow-sm">
        <button
          onClick={() => {
            const next = Math.max(1, pageNumber - 1);
            setPageNumber(next);
            onPageChange?.(next, numPages);
          }}
          disabled={pageNumber <= 1}
          className="rounded-full p-1 text-zinc-600 hover:bg-zinc-100 disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="px-2 text-xs font-medium text-zinc-700">
          Page {pageNumber} of {numPages}
        </span>
        <button
          onClick={() => {
            const next = Math.min(numPages, pageNumber + 1);
            setPageNumber(next);
            onPageChange?.(next, numPages);
          }}
          disabled={pageNumber >= numPages}
          className="rounded-full p-1 text-zinc-600 hover:bg-zinc-100 disabled:opacity-40"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
        <div className="h-4 w-px bg-zinc-200" />
        <button
          onClick={() => setScale((s) => Math.max(0.75, +(s - 0.15).toFixed(2)))}
          className="rounded-full p-1 text-zinc-600 hover:bg-zinc-100"
          title="Zoom out"
        >
          <ZoomOut className="h-4 w-4" />
        </button>
        <span className="text-xs font-medium text-zinc-600">
          {Math.round(scale * 100)}%
        </span>
        <button
          onClick={() => setScale((s) => Math.min(2.2, +(s + 0.15).toFixed(2)))}
          className="rounded-full p-1 text-zinc-600 hover:bg-zinc-100"
          title="Zoom in"
        >
          <ZoomIn className="h-4 w-4" />
        </button>
      </div>

      <div className="w-full overflow-x-auto pb-8">
        <div className="pdf-page-wrapper w-fit">
          <canvas ref={canvasRef} />
          <div
            ref={textLayerRef}
            onClick={handleTextLayerClick}
            onMouseUp={handleMouseUp}
            className="pdf-text-layer"
          />
        </div>
      </div>
    </div>
  );
}
