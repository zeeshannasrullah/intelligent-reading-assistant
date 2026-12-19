import { ReaderDocument } from "@/types/reader";

export const SAMPLE_DOCUMENTS: ReaderDocument[] = [
  {
    id: "sample-ielts-urban",
    title: "IELTS Reading: Urban Microclimates & Green Infrastructure",
    category: "IELTS Academic",
    fileType: "sample",
    pageCount: 1,
    lastPage: 1,
    createdAt: "2026-12-01T09:00:00.000Z",
    content: `Rapid urbanization has fundamentally altered the thermal characteristics of modern cities, creating what climatologists term the urban heat island effect. Dense concentrations of asphalt and concrete absorb solar radiation throughout the day and release it slowly after sunset, elevating nocturnal temperatures by several degrees compared with surrounding rural landscapes.

To mitigate these adverse thermal impacts, municipal planners increasingly advocate for green infrastructure, including vertical forests, permeable pavements, and interconnected urban canopies. Empirical studies demonstrate that strategic vegetation not only lowers ambient street-level temperatures through evapotranspiration, but also reduces peak electricity demand for mechanical cooling during extreme summer heatwaves.

However, implementing such interventions in densely populated districts poses formidable logistical and financial constraints. Retrofitting aging drainage systems and securing sustained funding require unprecedented coordination between municipal authorities, private developers, and local communities.`,
  },
  {
    id: "sample-css-governance",
    title: "CSS Essay Prep: Institutional Resilience & Economic Reform",
    category: "CSS / Competitive",
    fileType: "sample",
    pageCount: 1,
    lastPage: 1,
    createdAt: "2026-12-05T10:30:00.000Z",
    content: `Sustainable economic growth rarely hinges on isolated policy announcements; rather, it depends on the predictability and resilience of public institutions. When regulatory frameworks remain transparent and consistent, both domestic entrepreneurs and foreign investors gain the confidence required to commit long-term capital.

Conversely, abrupt fiscal reversals and bureaucratic ambiguity deter productive investment and incentivize short-term speculative behavior. Modernizing tax administration, digitizing public procurement, and strengthening contract enforcement are therefore indispensable prerequisites for macroeconomic stability.

Ultimately, structural reform is not merely a technical exercise in balancing budgets. It demands political consensus, administrative accountability, and a steadfast commitment to equitable human capital development across every region.`,
  },
  {
    id: "sample-cs-abstract",
    title: "Research Paper: Retrieval-Augmented Language Models in Education",
    category: "Academic Paper",
    fileType: "sample",
    pageCount: 1,
    lastPage: 1,
    createdAt: "2026-12-10T14:00:00.000Z",
    content: `Large language models exhibit impressive fluency across diverse linguistic tasks, yet they remain susceptible to factual hallucinations when queried on specialized academic curricula. Retrieval-augmented generation (RAG) addresses this limitation by grounding model outputs in verified source passages retrieved dynamically from a curated corpus.

In educational reading environments, source-grounded explanations offer a dual pedagogical advantage: students receive immediate clarification of unfamiliar terminology while retaining verifiable citations back to the primary textbook. Preliminary evaluations indicate that learners using inline contextual scaffolding demonstrate stronger comprehension retention than peers relying on disconnected search engines.`,
  },
];
