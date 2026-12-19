import { NextRequest, NextResponse } from "next/server";
import { lookupFallbackWord } from "@/data/dictionaryFallback";
import { CEFRLevel, NativeLanguage, WordLookupResult } from "@/types/reader";

const LANG_NAMES: Record<NativeLanguage, string> = {
  ur: "Urdu (include both Urdu script and brief Roman Urdu)",
  ar: "Arabic",
  hi: "Hindi",
  es: "Spanish",
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const word = String(body.word || "").trim();
    const contextSentence = String(body.contextSentence || "").trim();
    const nativeLanguage = (body.nativeLanguage || "ur") as NativeLanguage;
    const cefrLevel = (body.cefrLevel || "B1") as CEFRLevel;

    if (!word) {
      return NextResponse.json({ error: "Word is required" }, { status: 400 });
    }

    const openAiKey = process.env.OPENAI_API_KEY;
    const geminiKey = process.env.GEMINI_API_KEY;

    const systemPrompt = `You are a concise reading comprehension assistant for a ${cefrLevel}-level English learner whose native language is ${LANG_NAMES[nativeLanguage] || "Urdu"}.
Return ONLY valid JSON with these exact keys:
{
  "word": "cleaned clicked word",
  "lemma": "base dictionary form",
  "pos": "part of speech",
  "ipa": "IPA pronunciation",
  "contextualMeaning": "1 clear, simple sentence explaining the word in THIS specific context",
  "nativeTranslation": "natural translation in target native language",
  "romanTranslation": "Romanized pronunciation if Urdu/Hindi, else empty string",
  "synonyms": ["up to 3 short synonyms"],
  "exampleSentence": "1 short natural example sentence"
}`;

    const userPrompt = `Word: "${word}"\nContext sentence: "${contextSentence}"`;

    if (openAiKey) {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openAiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          temperature: 0.2,
          response_format: { type: "json_object" },
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const content = data?.choices?.[0]?.message?.content;
        if (content) {
          const parsed = JSON.parse(content) as Omit<WordLookupResult, "source">;
          return NextResponse.json({ ...parsed, source: "ai" });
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
            contents: [{ parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }] }],
            generationConfig: {
              temperature: 0.2,
              responseMimeType: "application/json",
            },
          }),
        }
      );

      if (res.ok) {
        const data = await res.json();
        const content = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (content) {
          const parsed = JSON.parse(content) as Omit<WordLookupResult, "source">;
          return NextResponse.json({ ...parsed, source: "ai" });
        }
      }
    }

    const fallback = lookupFallbackWord(word, contextSentence, nativeLanguage);
    return NextResponse.json(fallback);
  } catch (error) {
    console.error("Lookup API error:", error);
    return NextResponse.json(
      { error: "Unable to look up word right now." },
      { status: 500 }
    );
  }
}
