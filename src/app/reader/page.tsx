"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  FileText,
  Moon,
  PanelRightOpen,
  Plus,
  Sun,
  Upload,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { TextViewer } from "@/components/TextViewer";
import { PdfViewer } from "@/components/PdfViewer";
import { WordPopover } from "@/components/WordPopover";
import { SelectionToolbar } from "@/components/SelectionToolbar";
import { ContextDrawer, DrawerTab } from "@/components/ContextDrawer";
import { SAMPLE_DOCUMENTS } from "@/data/sampleDocuments";
import {
  loadCustomDocuments,
  loadHighlights,
  loadPreferences,
  loadVocabulary,
  saveCustomDocuments,
  saveHighlights,
  savePreferences,
  saveVocabulary,
} from "@/lib/storage";
import {
  CEFRLevel,
  HighlightItem,
  NativeLanguage,
  ReaderDocument,
  SentenceActionResult,
  SentenceActionType,
  ThemeMode,
  VocabularyItem,
  WordLookupResult,
} from "@/types/reader";

export default function ReaderWorkspacePage() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [documents, setDocuments] = useState<ReaderDocument[]>(SAMPLE_DOCUMENTS);
  const [activeDocId, setActiveDocId] = useState<string>(SAMPLE_DOCUMENTS[0].id);
  const [pdfBuffers, setPdfBuffers] = useState<Record<string, ArrayBuffer>>({});

  const [theme, setTheme] = useState<ThemeMode>("light");
  const [nativeLanguage, setNativeLanguage] = useState<NativeLanguage>("ur");
  const [cefrLevel, setCefrLevel] = useState<CEFRLevel>("B1");
  const [fontSize, setFontSize] = useState<number>(18);

  const [wordAnchor, setWordAnchor] = useState<DOMRect | null>(null);
  const [wordLoading, setWordLoading] = useState(false);
  const [wordResult, setWordResult] = useState<WordLookupResult | null>(null);
  const [wordContextSentence, setWordContextSentence] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [selectionAnchor, setSelectionAnchor] = useState<DOMRect | null>(null);
  const [selectedText, setSelectedText] = useState("");
  const [sentenceLoading, setSentenceLoading] = useState(false);
  const [sentenceResult, setSentenceResult] =
    useState<SentenceActionResult | null>(null);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<DrawerTab>("details");

  const [vocabulary, setVocabulary] = useState<VocabularyItem[]>([]);
  const [highlights, setHighlights] = useState<HighlightItem[]>([]);

  useEffect(() => {
    const prefs = loadPreferences();
    setTheme(prefs.theme);
    setNativeLanguage(prefs.nativeLanguage);
    setCefrLevel(prefs.cefrLevel);
    setFontSize(prefs.fontSize);

    const customDocs = loadCustomDocuments();
    if (customDocs.length > 0) {
      setDocuments([...customDocs, ...SAMPLE_DOCUMENTS]);
    }
    setVocabulary(loadVocabulary());
    setHighlights(loadHighlights());
  }, []);

  useEffect(() => {
    savePreferences({ theme, nativeLanguage, cefrLevel, fontSize });
  }, [theme, nativeLanguage, cefrLevel, fontSize]);

  const activeDoc = useMemo(
    () => documents.find((d) => d.id === activeDocId) || documents[0],
    [documents, activeDocId]
  );

  const docHighlights = useMemo(
    () => highlights.filter((h) => h.documentId === activeDoc.id),
    [highlights, activeDoc.id]
  );

  const docVocabulary = useMemo(
    () => vocabulary.filter((v) => v.documentId === activeDoc.id),
    [vocabulary, activeDoc.id]
  );

  const speak = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    window.speechSynthesis.speak(utter);
  };

  const handleWordClick = async (
    word: string,
    sentence: string,
    rect: DOMRect
  ) => {
    setSelectionAnchor(null);
    setWordAnchor(rect);
    setWordLoading(true);
    setWordContextSentence(sentence);

    try {
      const res = await fetch("/api/lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          word,
          contextSentence: sentence,
          nativeLanguage,
          cefrLevel,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as WordLookupResult;
        setWordResult(data);
      }
    } finally {
      setWordLoading(false);
    }
  };

  const handleSentenceSelect = (text: string, rect: DOMRect) => {
    setWordAnchor(null);
    setSelectedText(text);
    setSelectionAnchor(rect);
  };

  const handleSentenceAction = async (action: SentenceActionType) => {
    if (!selectedText) return;
    setSelectionAnchor(null);
    setDrawerOpen(true);
    setDrawerTab("details");
    setSentenceLoading(true);

    try {
      const res = await fetch("/api/simplify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: selectedText,
          action,
          nativeLanguage,
          cefrLevel,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as SentenceActionResult;
        setSentenceResult(data);
      }
    } finally {
      setSentenceLoading(false);
    }
  };

  const handleSaveWord = () => {
    if (!wordResult) return;
    const exists = vocabulary.some(
      (v) =>
        v.word.toLowerCase() === wordResult.word.toLowerCase() &&
        v.documentId === activeDoc.id
    );
    if (exists) return;

    const item: VocabularyItem = {
      id: crypto.randomUUID(),
      documentId: activeDoc.id,
      documentTitle: activeDoc.title,
      pageNumber: currentPage,
      word: wordResult.word,
      lemma: wordResult.lemma,
      pos: wordResult.pos,
      ipa: wordResult.ipa,
      contextSentence: wordContextSentence || wordResult.exampleSentence,
      contextualMeaning: wordResult.contextualMeaning,
      nativeTranslation: wordResult.nativeTranslation,
      romanTranslation: wordResult.romanTranslation,
      masteryStatus: "new",
      createdAt: new Date().toISOString(),
    };
    const next = [item, ...vocabulary];
    setVocabulary(next);
    saveVocabulary(next);
  };

  const handleHighlightSelection = () => {
    if (!selectedText) return;
    const item: HighlightItem = {
      id: crypto.randomUUID(),
      documentId: activeDoc.id,
      pageNumber: currentPage,
      text: selectedText,
      color: "yellow",
      createdAt: new Date().toISOString(),
    };
    const next = [item, ...highlights];
    setHighlights(next);
    saveHighlights(next);
    setSelectionAnchor(null);
    setDrawerOpen(true);
    setDrawerTab("highlights");
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const ext = file.name.split(".").pop()?.toLowerCase();
    const id = `upload-${Date.now()}`;

    if (ext === "txt") {
      const text = await file.text();
      const newDoc: ReaderDocument = {
        id,
        title: file.name.replace(/\.txt$/i, ""),
        category: "Uploaded TXT",
        fileType: "txt",
        content: text,
        pageCount: 1,
        lastPage: 1,
        createdAt: new Date().toISOString(),
      };
      const updatedCustom = [newDoc, ...loadCustomDocuments()];
      saveCustomDocuments(updatedCustom);
      setDocuments([newDoc, ...documents]);
      setActiveDocId(id);
    } else if (ext === "pdf") {
      const buffer = await file.arrayBuffer();
      const newDoc: ReaderDocument = {
        id,
        title: file.name.replace(/\.pdf$/i, ""),
        category: "Uploaded PDF",
        fileType: "pdf",
        pageCount: 1,
        lastPage: 1,
        createdAt: new Date().toISOString(),
      };
      setPdfBuffers((prev) => ({ ...prev, [id]: buffer }));
      setDocuments([newDoc, ...documents]);
      setActiveDocId(id);
      setCurrentPage(1);
    }

    e.target.value = "";
  };

  const workspaceBg =
    theme === "dark"
      ? "bg-[#0B0D11]"
      : theme === "sepia"
      ? "bg-[#EDE4D3]"
      : "bg-[#F4F4F5]";

  return (
    <div className={`min-h-screen ${workspaceBg} transition-colors`}>
      <Navbar />

      {/* Workspace Toolbar */}
      <div className="border-b border-zinc-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={activeDoc.id}
              onChange={(e) => {
                setActiveDocId(e.target.value);
                setWordAnchor(null);
                setSelectionAnchor(null);
              }}
              className="max-w-[240px] rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-sm font-medium text-zinc-800 sm:max-w-xs"
            >
              {documents.map((doc) => (
                <option key={doc.id} value={doc.id}>
                  {doc.title}
                </option>
              ))}
            </select>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.txt"
              onChange={handleFileUpload}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              <Upload className="h-3.5 w-3.5" />
              Upload PDF / TXT
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Native Language */}
            <select
              value={nativeLanguage}
              onChange={(e) =>
                setNativeLanguage(e.target.value as NativeLanguage)
              }
              className="rounded-lg border border-zinc-200 bg-white px-2 py-1.5 text-xs font-medium text-zinc-700"
              title="Translation language"
            >
              <option value="ur">Urdu (اردو)</option>
              <option value="ar">Arabic (العربية)</option>
              <option value="hi">Hindi (हिन्दी)</option>
              <option value="es">Spanish (Español)</option>
            </select>

            {/* CEFR Level */}
            <select
              value={cefrLevel}
              onChange={(e) => setCefrLevel(e.target.value as CEFRLevel)}
              className="rounded-lg border border-zinc-200 bg-white px-2 py-1.5 text-xs font-medium text-zinc-700"
              title="Simplification level"
            >
              <option value="A2">Level: A2 (Basic)</option>
              <option value="B1">Level: B1 (Intermediate)</option>
              <option value="B2">Level: B2 (Upper-Int)</option>
              <option value="C1">Level: C1 (Advanced)</option>
            </select>

            {/* Theme Switcher */}
            <div className="flex items-center rounded-lg border border-zinc-200 bg-zinc-50 p-0.5">
              <button
                onClick={() => setTheme("light")}
                className={`rounded-md p-1.5 ${
                  theme === "light" ? "bg-white shadow-sm" : "text-zinc-500"
                }`}
                title="Light theme"
              >
                <Sun className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => setTheme("sepia")}
                className={`rounded-md px-2 py-1 text-[11px] font-medium ${
                  theme === "sepia"
                    ? "bg-[#F5EFE6] text-[#2C221E] shadow-sm"
                    : "text-zinc-500"
                }`}
                title="Sepia theme"
              >
                Sepia
              </button>
              <button
                onClick={() => setTheme("dark")}
                className={`rounded-md p-1.5 ${
                  theme === "dark" ? "bg-zinc-900 text-white shadow-sm" : "text-zinc-500"
                }`}
                title="Dark theme"
              >
                <Moon className="h-3.5 w-3.5" />
              </button>
            </div>

            {activeDoc.fileType !== "pdf" && (
              <div className="flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2 py-1 text-xs">
                <button
                  onClick={() => setFontSize((f) => Math.max(14, f - 2))}
                  className="px-1 font-semibold text-zinc-600 hover:text-zinc-900"
                >
                  A-
                </button>
                <span className="text-zinc-400">{fontSize}</span>
                <button
                  onClick={() => setFontSize((f) => Math.min(26, f + 2))}
                  className="px-1 font-semibold text-zinc-600 hover:text-zinc-900"
                >
                  A+
                </button>
              </div>
            )}

            <button
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
            >
              <PanelRightOpen className="h-3.5 w-3.5 text-indigo-600" />
              Assistant &amp; Notes
            </button>
          </div>
        </div>
      </div>

      {/* Main Reading Area */}
      <main
        className="mx-auto max-w-6xl px-4 py-8 sm:px-6"
        onClick={() => {
          setWordAnchor(null);
        }}
      >
        {activeDoc.fileType === "pdf" && pdfBuffers[activeDoc.id] ? (
          <PdfViewer
            fileData={pdfBuffers[activeDoc.id]}
            onPageChange={(page) => setCurrentPage(page)}
            onWordClick={handleWordClick}
            onSentenceSelect={handleSentenceSelect}
          />
        ) : activeDoc.fileType === "pdf" ? (
          <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center">
            <FileText className="mx-auto h-10 w-10 text-zinc-400" />
            <h2 className="mt-3 text-base font-semibold text-zinc-900">
              Re-select PDF file to open
            </h2>
            <p className="mt-1 text-sm text-zinc-500">
              Local PDFs stay private in your browser session. Click below to
              open a PDF.
            </p>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" />
              Choose PDF
            </button>
          </div>
        ) : (
          <TextViewer
            content={activeDoc.content || ""}
            theme={theme}
            fontSize={fontSize}
            onWordClick={handleWordClick}
            onSentenceSelect={handleSentenceSelect}
          />
        )}
      </main>

      <WordPopover
        anchorRect={wordAnchor}
        loading={wordLoading}
        result={wordResult}
        isSaved={
          !!wordResult &&
          vocabulary.some(
            (v) =>
              v.word.toLowerCase() === wordResult.word.toLowerCase() &&
              v.documentId === activeDoc.id
          )
        }
        onSpeak={speak}
        onSave={handleSaveWord}
        onMoreDetails={() => {
          setWordAnchor(null);
          setDrawerOpen(true);
          setDrawerTab("details");
        }}
        onClose={() => setWordAnchor(null)}
      />

      <SelectionToolbar
        anchorRect={selectionAnchor}
        onAction={handleSentenceAction}
        onListen={() => speak(selectedText)}
        onHighlight={handleHighlightSelection}
      />

      <ContextDrawer
        open={drawerOpen}
        activeTab={drawerTab}
        onTabChange={setDrawerTab}
        onClose={() => setDrawerOpen(false)}
        wordResult={wordResult}
        sentenceResult={sentenceResult}
        sentenceLoading={sentenceLoading}
        highlights={docHighlights}
        docVocabulary={docVocabulary}
        onDeleteHighlight={(id) => {
          const next = highlights.filter((h) => h.id !== id);
          setHighlights(next);
          saveHighlights(next);
        }}
        onSpeak={speak}
      />
    </div>
  );
}
