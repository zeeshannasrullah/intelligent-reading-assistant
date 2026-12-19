import { NextRequest, NextResponse } from "next/server";
import { CEFRLevel, NativeLanguage, SentenceActionResult, SentenceActionType } from "@/types/reader";

const LANG_LABEL: Record<NativeLanguage, string> = {
  ur: "Urdu",
  ar: "Arabic",
  hi: "Hindi",
  es: "Spanish",
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const text = String(body.text || "").trim();
    const action = (body.action || "simplify") as SentenceActionType;
    const nativeLanguage = (body.nativeLanguage || "ur") as NativeLanguage;
    const cefrLevel = (body.cefrLevel || "B1") as CEFRLevel;

    if (!text) {
      return NextResponse.json({ error: "Selected text is required" }, { status: 400 });
    }

    const openAiKey = process.env.OPENAI_API_KEY;
    const geminiKey = process.env.GEMINI_API_KEY;

    const systemPrompt = `You are an intelligent reading assistant helping a ${cefrLevel} English learner whose native language is ${LANG_LABEL[nativeLanguage]}.
Action requested: "${action}".
- If "translate": provide a natural, idiomatic translation in ${LANG_LABEL[nativeLanguage]} (not word-for-word) in "nativeTranslation", and a 1-sentence core meaning in simple English in "resultText".
- If "simplify": rewrite the passage in clear, plain ${cefrLevel} English without losing technical accuracy in "resultText", and add a 1-line "keyTakeaway".
- If "explain": break down difficult phrases, idioms, or grammar in simple terms in "resultText", plus a short "keyTakeaway".
Return ONLY valid JSON: { "resultText": "...", "nativeTranslation": "...", "keyTakeaway": "..." }`;

    if (openAiKey) {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openAiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          temperature: 0.3,
          response_format: { type: "json_object" },
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: `Passage:\n"${text}"` },
          ],
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const content = data?.choices?.[0]?.message?.content;
        if (content) {
          const parsed = JSON.parse(content);
          const result: SentenceActionResult = {
            action,
            originalText: text,
            resultText: parsed.resultText || "",
            nativeTranslation: parsed.nativeTranslation || undefined,
            keyTakeaway: parsed.keyTakeaway || undefined,
            cefrLevel,
            source: "ai",
          };
          return NextResponse.json(result);
        }
      }
    }

    if (geminiKey) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `${systemPrompt}\n\nPassage:\n"${text}"` }] }],
            generationConfig: {
              temperature: 0.3,
              responseMimeType: "application/json",
            },
          }),
        }
      );

      if (res.ok) {
        const data = await res.json();
        const content = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (content) {
          const parsed = JSON.parse(content);
          const result: SentenceActionResult = {
            action,
            originalText: text,
            resultText: parsed.resultText || "",
            nativeTranslation: parsed.nativeTranslation || undefined,
            keyTakeaway: parsed.keyTakeaway || undefined,
            cefrLevel,
            source: "ai",
          };
          return NextResponse.json(result);
        }
      }
    }

    // Graceful built-in fallback when no API key is configured yet
    const fallbackResult: SentenceActionResult = {
      action,
      originalText: text,
      resultText:
        action === "simplify"
          ? `Plain English (${cefrLevel} preview): This passage explains that ${text.slice(0, 140)}${text.length > 140 ? "..." : ""} (Add OPENAI_API_KEY or GEMINI_API_KEY in Vercel Environment Variables for full live AI rewriting.)`
          : action === "explain"
          ? `Key idea: Break this sentence into its main subject and action. Focus on connecting words like "however", "whereas", or "therefore" to see how the author's argument shifts. (Configure an AI key in Vercel for full paragraph-level explanations.)`
          : `English summary: ${text.slice(0, 160)}${text.length > 160 ? "..." : ""}`,
      nativeTranslation:
        action === "translate"
          ? nativeLanguage === "ur"
            ? "لائیو جملہ ترجمہ دیکھنے کے لیے Vercel میں OPENAI_API_KEY یا GEMINI_API_KEY شامل کریں۔"
            : "Configure OPENAI_API_KEY or GEMINI_API_KEY in Vercel for live sentence translation."
          : undefined,
      keyTakeaway: "Tip: You can click any individual word in this passage for instant dictionary + Urdu lookup.",
      cefrLevel,
      source: "fallback",
    };

    return NextResponse.json(fallbackResult);
  } catch (error) {
    console.error("Simplify API error:", error);
    return NextResponse.json(
      { error: "Unable to process selected passage." },
      { status: 500 }
    );
  }
}
