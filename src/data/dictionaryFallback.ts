import { WordLookupResult, NativeLanguage } from "@/types/reader";

interface DictEntry {
  lemma: string;
  pos: string;
  ipa: string;
  contextualMeaning: string;
  translations: Record<NativeLanguage, { native: string; roman?: string }>;
  synonyms: string[];
  exampleSentence: string;
}

const BUILTIN_DICTIONARY: Record<string, DictEntry> = {
  urbanization: {
    lemma: "urbanization",
    pos: "noun",
    ipa: "/ˌɜː.bə.naɪˈzeɪ.ʃən/",
    contextualMeaning: "The process by which more people move from rural areas to live and work in cities.",
    translations: {
      ur: { native: "شہری آبادی میں اضافہ / شہری کاری", roman: "shehri abaadi mein izafa" },
      ar: { native: "التحضر" },
      hi: { native: "शहरीकरण" },
      es: { native: "urbanización" },
    },
    synonyms: ["city growth", "metropolitan expansion"],
    exampleSentence: "Rapid urbanization has increased demand for public transport.",
  },
  nocturnal: {
    lemma: "nocturnal",
    pos: "adjective",
    ipa: "/nɒkˈtɜː.nəl/",
    contextualMeaning: "Happening or active during the night.",
    translations: {
      ur: { native: "رات کے وقت / شبینہ", roman: "raat ke waqt / shabeena" },
      ar: { native: "ليلي" },
      hi: { native: "रात्रिचर / रात का" },
      es: { native: "nocturno" },
    },
    synonyms: ["nighttime", "nightly"],
    exampleSentence: "Nocturnal temperatures remained unusually high.",
  },
  mitigate: {
    lemma: "mitigate",
    pos: "verb",
    ipa: "/ˈmɪt.ɪ.ɡeɪt/",
    contextualMeaning: "To make something harmful, unpleasant, or severe less intense.",
    translations: {
      ur: { native: "شدت کم کرنا / تخفیف کرنا", roman: "shiddat kam karna" },
      ar: { native: "يخفف من حدة" },
      hi: { native: "कम करना / घटाना" },
      es: { native: "mitigar" },
    },
    synonyms: ["alleviate", "reduce", "lessen"],
    exampleSentence: "Planting trees helps mitigate extreme urban heat.",
  },
  adverse: {
    lemma: "adverse",
    pos: "adjective",
    ipa: "/ˈæd.vɜːs/",
    contextualMeaning: "Harmful, unfavorable, or working against desired results.",
    translations: {
      ur: { native: "نقصان دہ / ناموافق", roman: "nuqsan deh / namuwafiq" },
      ar: { native: "سلبي / ضار" },
      hi: { native: "प्रतिकूल / हानिकारक" },
      es: { native: "adverso" },
    },
    synonyms: ["harmful", "unfavorable", "detrimental"],
    exampleSentence: "The medication had no adverse side effects.",
  },
  empirical: {
    lemma: "empirical",
    pos: "adjective",
    ipa: "/ɪmˈpɪr.ɪ.kəl/",
    contextualMeaning: "Based on real observation, data, or experiments rather than pure theory.",
    translations: {
      ur: { native: "تجرباتی / مشاہداتی", roman: "tajurbati / mushahdati" },
      ar: { native: "تجريبي" },
      hi: { native: "अनुभवजन्य / प्रयोगात्मक" },
      es: { native: "empírico" },
    },
    synonyms: ["experimental", "observed", "evidence-based"],
    exampleSentence: "Empirical evidence supports the new teaching method.",
  },
  ambient: {
    lemma: "ambient",
    pos: "adjective",
    ipa: "/ˈæm.bi.ənt/",
    contextualMeaning: "Relating to the immediate surrounding environment or air.",
    translations: {
      ur: { native: "ماحولیاتی / اردگرد کا", roman: "ird-gird ka / maholiyati" },
      ar: { native: "محيط" },
      hi: { native: "परिवेशी / आसपास का" },
      es: { native: "ambiental" },
    },
    synonyms: ["surrounding", "environmental"],
    exampleSentence: "Trees help cool the ambient street temperature.",
  },
  formidable: {
    lemma: "formidable",
    pos: "adjective",
    ipa: "/fɔːˈmɪd.ə.bəl/",
    contextualMeaning: "Very large, difficult, or intimidating to overcome.",
    translations: {
      ur: { native: "مشکل ترین / زبردست", roman: "mushkil tareen / zabardast" },
      ar: { native: "هائل / صعب" },
      hi: { native: "दुर्जेय / कठिन" },
      es: { native: "formidable / arduo" },
    },
    synonyms: ["daunting", "challenging", "intense"],
    exampleSentence: "Rebuilding the network is a formidable engineering task.",
  },
  unprecedented: {
    lemma: "unprecedented",
    pos: "adjective",
    ipa: "/ʌnˈpres.ɪ.den.tɪd/",
    contextualMeaning: "Never having happened or existed in the past.",
    translations: {
      ur: { native: "بے مثال / جو پہلے کبھی نہ ہوا ہو", roman: "be-misal" },
      ar: { native: "غير مسبوق" },
      hi: { native: "अभूतपूर्व" },
      es: { native: "sin precedentes" },
    },
    synonyms: ["unparalleled", "novel", "extraordinary"],
    exampleSentence: "The region experienced unprecedented cooperation.",
  },
  resilience: {
    lemma: "resilience",
    pos: "noun",
    ipa: "/rɪˈzɪl.i.əns/",
    contextualMeaning: "The capacity of a system or person to recover quickly from difficulties or shocks.",
    translations: {
      ur: { native: "لچک / مضبوطی اور بحالی کی صلاحیت", roman: "lachak / bahali ki salahiyat" },
      ar: { native: "المرونة / الصمود" },
      hi: { native: "लचीलापन / सहनशक्ति" },
      es: { native: "resiliencia" },
    },
    synonyms: ["toughness", "adaptability", "durability"],
    exampleSentence: "Strong institutions build economic resilience.",
  },
  indispensable: {
    lemma: "indispensable",
    pos: "adjective",
    ipa: "/ˌɪn.dɪˈspen.sə.bəl/",
    contextualMeaning: "Absolutely necessary; impossible to do without.",
    translations: {
      ur: { native: "ناگزیر / بے حد ضروری", roman: "na-guzeer / behad zaroori" },
      ar: { native: "لا غنى عنه" },
      hi: { native: "अपरिहार्य / अति आवश्यक" },
      es: { native: "indispensable" },
    },
    synonyms: ["essential", "vital", "crucial"],
    exampleSentence: "Clean water is indispensable for public health.",
  },
  ambiguity: {
    lemma: "ambiguity",
    pos: "noun",
    ipa: "/ˌæm.bɪˈɡjuː.ə.ti/",
    contextualMeaning: "Unclearness or having more than one possible interpretation.",
    translations: {
      ur: { native: "ابہام / غیر واضح ہونا", roman: "ibhaam / ghair wazeh hona" },
      ar: { native: "غموض" },
      hi: { native: "अस्पष्टता" },
      es: { native: "ambigüedad" },
    },
    synonyms: ["uncertainty", "vagueness"],
    exampleSentence: "Clear laws remove ambiguity for investors.",
  },
  susceptible: {
    lemma: "susceptible",
    pos: "adjective",
    ipa: "/səˈsep.tə.bəl/",
    contextualMeaning: "Likely to be influenced, harmed, or affected by something.",
    translations: {
      ur: { native: "حساس / آسانی سے متاثر ہونے والا", roman: "asaani se mutasir hone wala" },
      ar: { native: "عرضة لـ / حساس" },
      hi: { native: "संवेदनशील / असुरक्षित" },
      es: { native: "susceptible" },
    },
    synonyms: ["vulnerable", "prone", "sensitive"],
    exampleSentence: "Models without grounding are susceptible to errors.",
  },
  hallucinations: {
    lemma: "hallucination",
    pos: "noun",
    ipa: "/həˌluː.sɪˈneɪ.ʃən/",
    contextualMeaning: "In AI, confident-sounding statements generated by a model that are factually false.",
    translations: {
      ur: { native: "غلط بیانی / من گھڑت معلومات", roman: "ghalat bayani / man-gharat maloomat" },
      ar: { native: "هلوسة (معلومات مختلقة)" },
      hi: { native: "भ्रामक / मनगढ़ंत जानकारी" },
      es: { native: "alucinación" },
    },
    synonyms: ["fabrication", "falsehood"],
    exampleSentence: "Citations help reduce AI hallucinations.",
  },
  pedagogical: {
    lemma: "pedagogical",
    pos: "adjective",
    ipa: "/ˌped.əˈɡɒdʒ.ɪ.kəl/",
    contextualMeaning: "Relating to teaching methods and educational effectiveness.",
    translations: {
      ur: { native: "تدریسی / تعلیم و تربیت سے متعلق", roman: "tadreesi / taleemi" },
      ar: { native: "تربوي / تعليمي" },
      hi: { native: "शैक्षणिक / शिक्षण संबंधी" },
      es: { native: "pedagógico" },
    },
    synonyms: ["educational", "instructional"],
    exampleSentence: "Visual examples offer strong pedagogical value.",
  },
  scaffolding: {
    lemma: "scaffolding",
    pos: "noun",
    ipa: "/ˈskæf.əl.dɪŋ/",
    contextualMeaning: "Temporary learning support that helps students understand harder material step by step.",
    translations: {
      ur: { native: "تعلیمی سہارا / مرحلہ وار مدد", roman: "taleemi sahara" },
      ar: { native: "دعم تعليمي متدرج" },
      hi: { native: "शैक्षणिक सहारा" },
      es: { native: "andamiaje educativo" },
    },
    synonyms: ["guidance", "learning support"],
    exampleSentence: "Inline definitions provide effective reading scaffolding.",
  },
};

export function lookupFallbackWord(
  rawWord: string,
  contextSentence: string,
  nativeLanguage: NativeLanguage
): WordLookupResult {
  const clean = rawWord.toLowerCase().replace(/^[^a-zA-Z]+|[^a-zA-Z]+$/g, "");
  const entry = BUILTIN_DICTIONARY[clean];

  if (entry) {
    const tr = entry.translations[nativeLanguage] || entry.translations.ur;
    return {
      word: clean,
      lemma: entry.lemma,
      pos: entry.pos,
      ipa: entry.ipa,
      contextualMeaning: entry.contextualMeaning,
      nativeTranslation: tr.native,
      romanTranslation: tr.roman,
      synonyms: entry.synonyms,
      exampleSentence: entry.exampleSentence,
      source: "dictionary",
    };
  }

  return {
    word: clean || rawWord,
    lemma: clean || rawWord,
    pos: "term",
    ipa: `/${clean || "word"}/`,
    contextualMeaning: `Contextual meaning for "${clean || rawWord}" in: "${contextSentence.slice(0, 90)}${contextSentence.length > 90 ? "..." : ""}". Add OPENAI_API_KEY or GEMINI_API_KEY in Vercel for live AI definitions of any word.`,
    nativeTranslation:
      nativeLanguage === "ur"
        ? "سیاق و سباق کے مطابق معنی (لائیو AI کلید شامل کریں)"
        : "Contextual translation (configure AI key for live lookup)",
    romanTranslation:
      nativeLanguage === "ur" ? "siyaq-o-sabaq ke mutabiq maani" : undefined,
    synonyms: [],
    exampleSentence: contextSentence,
    source: "dictionary",
  };
}
