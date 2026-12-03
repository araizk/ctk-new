import ComparisonPage, {
  type ComparisonData,
} from "@/app/components/sections/ComparisonPage";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/rag-vs-fine-tuning");

const data: ComparisonData = {
  path: "/rag-vs-fine-tuning",
  heroTitle: "RAG vs Fine-Tuning",
  intro:
    "Two ways to adapt a language model to your business, what each one changes, and how to choose. CodetoKloud builds RAG assistants and LLM applications and helps teams decide when fine-tuning is worth it.",
  heroImage: "/services/service-visuals/rag-pipeline.svg",
  capsuleQuestion: "RAG vs fine-tuning: what's the difference?",
  capsuleAnswer:
    "Retrieval-augmented generation (RAG) and fine-tuning both adapt a language model to your needs, but they change different things. RAG leaves the model unchanged and retrieves relevant passages from your documents at question time, so answers can reflect current data and cite sources. Fine-tuning trains the model on examples, changing its weights so it follows a style, format, or narrow task more consistently. For most business knowledge use cases, start with RAG and good prompting. CodetoKloud builds both and uses evaluations to decide.",
  tableHeaders: ["Factor", "RAG (retrieval-augmented generation)", "Fine-tuning"],
  tableRows: [
    [
      "What it changes",
      "The input. Relevant passages are retrieved and added to the prompt, and the model's weights stay the same.",
      "The model. Training on examples updates its weights, or a small set of adapter weights, to shift how it behaves.",
    ],
    [
      "Data freshness",
      "As current as the index. Updating a document only requires re-indexing it, so answers can reflect changes quickly.",
      "Fixed at training time. New facts require a new training run, and the model may still mix old and new information.",
    ],
    [
      "Factual grounding and citations",
      "Answers are grounded in retrieved text and can link to the exact sources used, which makes them easier to verify.",
      "No built-in source tracking. The model draws on patterns from training and cannot reliably say where a fact came from.",
    ],
    [
      "Data required",
      "Your existing documents, cleaned and split into chunks, plus metadata for permissions. No labeled examples are needed to start.",
      "A curated set of high-quality input and output examples that show the exact behavior you want, plus held-out examples for testing.",
    ],
    [
      "Cost profile",
      "Embedding and vector database costs, plus more input tokens per request because retrieved context is added to each prompt.",
      "Data preparation and training runs up front. Fine-tuned models may be priced differently or need dedicated hosting, though a tuned smaller model can lower per-request cost.",
    ],
    [
      "Maintenance",
      "Keep the index in sync with sources, tune chunking and ranking, and monitor retrieval quality over time.",
      "Retrain when requirements, training data, or the base model change, and rerun evaluations after every training run.",
    ],
    [
      "Latency",
      "Adds a retrieval step and longer prompts, which increases response time somewhat.",
      "No retrieval step. A fine-tuned smaller model can respond faster than a larger general-purpose model.",
    ],
    [
      "Access control",
      "Retrieval can filter by user permissions, so people only get answers from documents they are allowed to see.",
      "Anything in the training data is available to every user of the model and cannot be filtered per user afterward.",
    ],
    [
      "Best fit",
      "Knowledge assistants, support answers, policy and contract questions, and any case where facts change or answers need citations.",
      "Consistent tone or format, structured output, classification, domain-specific phrasing, or a smaller model handling a narrow task well.",
    ],
  ],
  recommendation: [
    {
      title: "Start with RAG and prompting if",
      body: "your goal is accurate answers from company knowledge that changes, you need citations, or different users should see different documents. Clear prompts, clean data, and solid retrieval solve most business knowledge problems without training a model.",
    },
    {
      title: "Add fine-tuning if",
      body: "your evaluations show a consistent gap that prompting cannot close, such as output format, tone, or a narrow task like classification, or you want a smaller, faster model to match a larger one on a specific job. Fine-tuning shapes behavior, not knowledge.",
    },
    {
      title: "Combine them if",
      body: "you need both current facts and consistent behavior. A common pattern fine-tunes a model to follow your output format and use retrieved context well, while RAG supplies the facts. Measure each change against the same evaluation set.",
    },
  ],
  heroButtonText: "Talk to an AI engineer",
  heroImageAlt: "RAG pipeline from documents to vector index, retrieval, and a cited LLM answer, with a fine-tuning branch that adapts the model",
  recommendationNote:
    "Not sure which approach fits your use case? CodetoKloud evaluates the options on your real data, then builds and runs the one that works.",
  faq: [
    {
      question: "Is RAG better than fine-tuning?",
      answer:
        "Neither is better in general, because they solve different problems. RAG is usually the better first choice for answering questions from business documents: it keeps answers current, supports citations, and respects access permissions. Fine-tuning is better for changing how a model behaves, such as its format, tone, or accuracy on a narrow task. Many teams start with RAG and add fine-tuning only when evaluations show a specific need.",
    },
    {
      question: "Can fine-tuning teach a model new facts?",
      answer:
        "It can, but it is an unreliable way to add knowledge. A fine-tuned model may recall facts inconsistently, blend them with what it learned before, or state them confidently when wrong, and it cannot cite where a fact came from. Facts also go stale until you retrain. For knowledge that changes or needs verification, retrieval is the more dependable approach, with fine-tuning reserved for behavior.",
    },
    {
      question: "Can you use RAG and fine-tuning together?",
      answer:
        "Yes. A common combination fine-tunes a model so it reliably follows your answer format, tone, or domain conventions, then uses RAG to supply current facts and citations at question time. The two address different weaknesses. Add each piece only when an evaluation shows it improves results, because combining them also combines their maintenance work: an index to keep current and a model to retrain.",
    },
    {
      question: "Do I still need RAG if the model has a large context window?",
      answer:
        "Often, yes. A long context window lets you include more text in one request, which works well for a small, stable document set. For larger or changing collections, retrieval keeps prompts smaller, lowers per-request cost and latency, and lets you filter documents by user permissions. Some teams combine the two: retrieve a focused set of documents, then use the larger window to include them in full.",
    },
    {
      question: "How much data do you need to fine-tune a model?",
      answer:
        "There is no fixed number, because it depends on the task and the model. Quality and coverage matter most: examples should show exactly the output you want and include the edge cases you care about. Start with a small, carefully reviewed set, measure the result against held-out evaluation examples, and add more where the model still falls short. Noisy or inconsistent examples can make results worse.",
    },
    {
      question: "Why does my RAG chatbot give wrong answers?",
      answer:
        "Most RAG errors start in retrieval, not in the model. Common causes are chunks that lose context when documents are split, outdated or duplicate sources, search that misses exact terms like product codes, and passing too few or too many passages to the model. Fixes include better chunking, hybrid keyword and vector search, reranking, metadata filters, and an evaluation set that scores retrieval and answers separately.",
    },
    {
      question: "What is a vector database in RAG?",
      answer:
        "A vector database stores embeddings, which are numeric representations of text, and finds the stored items closest in meaning to a query. In a RAG system it holds embedded chunks of your documents so the application can retrieve relevant passages for each question. Options include dedicated vector databases and vector search features added to existing databases, such as PostgreSQL with the pgvector extension.",
    },
  ],
  crossLinks: [
    { name: "Generative AI & LLM Apps", href: "/generative-ai-development" },
    { name: "AI Automation & Development", href: "/ai" },
    { name: "LLMOps & AI Infrastructure", href: "/llmops" },
    { name: "What Is an AI Agent?", href: "/what-is-an-ai-agent" },
    { name: "Example: AI sales proposals with vector search", href: "/case-studies#ai-sales-proposals" },
  ],
};

export default function Page() {
  return <ComparisonPage data={data} />;
}
