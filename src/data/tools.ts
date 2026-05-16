// src/data/tools.ts
// Curated 25 high-surprise, truly free (or strong free tier) AI tools
// Optimized for vibe coders, X content creators, and small app builders.
// All tools have real free access and meaningful surprise value.

export type Tool = {
  id: string;
  name: string;
  description: string;
  freeDetails: string;
  link: string;
  tags: string[];
  vibeNote: string;
  obscurity: number; // lower = more hidden/surprising
};

export const tools: Tool[] = [
  {
    id: "fabric",
    name: "Fabric",
    description: "Open-source CLI for powerful prompt chaining. Turn any article, transcript, or note into X threads, wisdom extracts, summaries, flashcards, etc.",
    freeDetails: "100% free, open source, runs locally or in cloud.",
    link: "https://github.com/danielmiessler/fabric",
    tags: ["cli", "content", "research", "writing", "local", "power_user"],
    vibeNote: "The most slept-on tool for serious content creators. Most people have never heard of it.",
    obscurity: 8
  },
  {
    id: "aider",
    name: "Aider",
    description: "Terminal-based AI coding agent that edits real codebases conversationally. Works great with local models like Qwen or DeepSeek.",
    freeDetails: "Completely free and open source.",
    link: "https://github.com/paul-gauthier/aider",
    tags: ["coding", "cli", "local", "shipping", "power_user"],
    vibeNote: "Many serious indie builders have switched to this instead of Cursor.",
    obscurity: 12
  },
  {
    id: "pinokio",
    name: "Pinokio",
    description: "One-click browser-like installer and launcher for hundreds of local AI tools, models, and UIs. Makes the entire local ecosystem accessible.",
    freeDetails: "100% free and open source.",
    link: "https://pinokio.computer",
    tags: ["local", "discovery", "one_click", "beginner_friendly"],
    vibeNote: "The best 'how do I even start with local AI?' tool in 2026.",
    obscurity: 15
  },
  {
    id: "comfyui",
    name: "ComfyUI",
    description: "Node-based interface for local Flux, SD3, video models, ControlNet, LoRAs, and complex pipelines. Maximum control and quality.",
    freeDetails: "Free, open source, unlimited local runs.",
    link: "https://github.com/comfyanonymous/ComfyUI",
    tags: ["image", "video", "local", "advanced", "power_user"],
    vibeNote: "The professional local generation tool. Once you learn nodes, nothing else comes close.",
    obscurity: 18
  },
  {
    id: "qwen-chat",
    name: "Qwen Chat",
    description: "Free multilingual chat, coding help, long context work, and testing Alibaba Qwen models.",
    freeDetails: "Free hosted chat. Regional availability and rate limits can change.",
    link: "https://chat.qwen.ai/",
    tags: ["hosted_free"],
    vibeNote: "Strong free tier that most people under-use.",
    obscurity: 18
  },
  {
    id: "open-interpreter",
    name: "Open Interpreter",
    description: "Let a local LLM control your computer (code, browser, files, terminal) with your approval. Natural language computer use.",
    freeDetails: "Free and open source. Best with local models.",
    link: "https://openinterpreter.com",
    tags: ["agents", "local", "automation", "power_user"],
    vibeNote: "Feels like having a personal AI employee that can actually do things on your machine.",
    obscurity: 20
  },
  {
    id: "fooocus",
    name: "Fooocus",
    description: "Simplified, high-quality local image generation (Flux/SD). Excellent results with almost no prompting skill required.",
    freeDetails: "Free, open source, local.",
    link: "https://github.com/lllyasviel/Fooocus",
    tags: ["image", "local", "beginner_friendly"],
    vibeNote: "The easiest way to get great local image results without learning ComfyUI.",
    obscurity: 22
  },
  {
    id: "janai",
    name: "Jan.ai",
    description: "Beautiful, ChatGPT-like desktop app for running local LLMs privately. Clean interface with model management.",
    freeDetails: "Free and open source.",
    link: "https://jan.ai",
    tags: ["local", "chat", "desktop", "beginner_friendly"],
    vibeNote: "The most approachable way to run strong local models on your own machine.",
    obscurity: 22
  },
  {
    id: "duckai",
    name: "Duck.ai",
    description: "Private, no-login AI chat with multiple hosted models when you do not want an account trail.",
    freeDetails: "Permanent free access. Free models differ from paid DuckDuckGo subscription models; daily limits apply.",
    link: "https://duck.ai/",
    tags: ["hosted_free"],
    vibeNote: "Strong free tier that most people under-use.",
    obscurity: 22
  },
  {
    id: "anythingllm",
    name: "AnythingLLM",
    description: "Desktop + self-hosted tool to turn your documents, PDFs, and notes into a private RAG chatbot + agent workspace.",
    freeDetails: "Free desktop app + self-hostable.",
    link: "https://anythingllm.com",
    tags: ["rag", "documents", "local", "agents"],
    vibeNote: "One of the best ways to have a private second brain from your own files.",
    obscurity: 25
  },
  {
    id: "deepseek-chat",
    name: "DeepSeek Chat",
    description: "Free reasoning, coding, math, and general chat with DeepSeek models.",
    freeDetails: "Free hosted chat. Requires account; service availability can fluctuate.",
    link: "https://chat.deepseek.com/",
    tags: ["hosted_free"],
    vibeNote: "Strong free tier that most people under-use.",
    obscurity: 25
  },
  {
    id: "consensus",
    name: "Consensus",
    description: "Evidence-based answers from research papers, especially science and health topics.",
    freeDetails: "Permanent free tier. Deep reviews, snapshots, and Pro messages are capped monthly.",
    link: "https://consensus.app/",
    tags: ["hosted_free"],
    vibeNote: "Strong free tier that most people under-use.",
    obscurity: 28
  },
  {
    id: "continuedev",
    name: "Continue.dev",
    description: "Open-source AI coding assistant for VS Code and JetBrains. Full Cursor-like power with any model (including local) and zero vendor lock-in.",
    freeDetails: "100% free and open source.",
    link: "https://continue.dev",
    tags: ["coding", "ide", "local", "open_source"],
    vibeNote: "The best free alternative to Cursor for people who want control.",
    obscurity: 30
  },
  {
    id: "upscayl",
    name: "Upscayl",
    description: "Free, local AI image upscaler. Turns low-res concepts, thumbnails, or assets into crisp, high-resolution versions.",
    freeDetails: "100% free, open source, local.",
    link: "https://upscayl.org",
    tags: ["image", "local", "upscaling"],
    vibeNote: "Simple but incredibly useful for anyone working with visuals.",
    obscurity: 30
  },
  {
    id: "researchrabbit",
    name: "ResearchRabbit",
    description: "Literature mapping, finding related papers, and visualizing research networks.",
    freeDetails: "Free tier. Best paired with Zotero for saved paper collections.",
    link: "https://www.researchrabbit.ai/",
    tags: ["hosted_free"],
    vibeNote: "Strong free tier that most people under-use.",
    obscurity: 30
  },
  {
    id: "flowise",
    name: "Flowise",
    description: "Visual, drag-and-drop builder for AI agents, RAG pipelines, and LLM workflows. Easy to self-host.",
    freeDetails: "Free and open source. Self-hostable.",
    link: "https://flowiseai.com",
    tags: ["agents", "visual", "no_code", "local"],
    vibeNote: "Great middle ground between no-code and real control for building agents.",
    obscurity: 32
  },
  {
    id: "elicit",
    name: "Elicit",
    description: "Academic paper search, paper summaries, citation trails, and early literature review work.",
    freeDetails: "Permanent free plan. Basic plan has limits on reports and extraction columns.",
    link: "https://elicit.com/",
    tags: ["hosted_free"],
    vibeNote: "Strong free tier that most people under-use.",
    obscurity: 32
  },
  {
    id: "codeium",
    name: "Codeium",
    description: "Fast, high-quality AI autocomplete + chat that works in every major IDE with very generous free usage.",
    freeDetails: "Unlimited autocomplete and chat on free tier for most users.",
    link: "https://codeium.com",
    tags: ["coding", "autocomplete", "free"],
    vibeNote: "Still underrated by many makers even though it is genuinely excellent.",
    obscurity: 35
  },
  {
    id: "huggingchat",
    name: "HuggingChat",
    description: "Trying open models in a simple chat UI without building a local setup.",
    freeDetails: "Free hosted chat. Model availability and rate limits can change.",
    link: "https://huggingface.co/chat/",
    tags: ["hosted_free"],
    vibeNote: "Strong free tier that most people under-use.",
    obscurity: 35
  },
  {
    id: "deepl-write",
    name: "DeepL Write",
    description: "Rewrite sentences, improve clarity, and polish multilingual writing without full content generation.",
    freeDetails: "Free web writing tool. Pro raises limits and adds enterprise controls.",
    link: "https://www.deepl.com/write",
    tags: ["hosted_free"],
    vibeNote: "Strong free tier that most people under-use.",
    obscurity: 35
  },
  {
    id: "n8n-(self-hosted)",
    name: "n8n (self-hosted)",
    description: "Open-source Zapier/Make alternative with excellent AI agent nodes, webhooks, scheduling, and complex branching logic.",
    freeDetails: "Completely free and unlimited when self-hosted.",
    link: "https://n8n.io",
    tags: ["automation", "agents", "workflows", "local"],
    vibeNote: "The real power move for serious automation without paying per task.",
    obscurity: 38
  },
  {
    id: "google-ai-studio",
    name: "Google AI Studio",
    description: "Testing Gemini prompts, prototypes, multimodal inputs, and free-tier API experiments.",
    freeDetails: "Free tier / no-cost usage. Rate limits apply; free-tier data handling differs from paid API use.",
    link: "https://aistudio.google.com/",
    tags: ["hosted_free"],
    vibeNote: "Strong free tier that most people under-use.",
    obscurity: 38
  },
  {
    id: "notebooklm",
    name: "NotebookLM",
    description: "Turn PDFs, docs, sites, and notes into summaries, study guides, briefs, and audio overviews.",
    freeDetails: "Permanent free product. Paid Google AI tiers raise limits and unlock premium features.",
    link: "https://notebooklm.google.com/",
    tags: ["hosted_free"],
    vibeNote: "Strong free tier that most people under-use.",
    obscurity: 42
  },
  {
    id: "leonardoai",
    name: "Leonardo.ai",
    description: "Free daily image generation, style exploration, game assets, and concept art.",
    freeDetails: "Free plan with daily tokens. Premium models, private generations, and higher limits are paid.",
    link: "https://leonardo.ai/",
    tags: ["hosted_free"],
    vibeNote: "Strong free tier that most people under-use.",
    obscurity: 48
  },
  // === Additional high-quality free tools for the Directory (not in quiz recommendations yet) ===
  {
    id: "languagetool",
    name: "LanguageTool",
    description: "Open-source grammar, spelling, and style checker that works in browsers, Google Docs, and desktop apps.",
    freeDetails: "Strong free tier. Premium unlocks more languages and deeper checks.",
    link: "https://languagetool.org/",
    tags: ["hosted_free", "writing"],
    vibeNote: "The best free grammar tool that actually respects your voice.",
    obscurity: 40
  },
  {
    id: "phind",
    name: "Phind",
    description: "AI search engine built specifically for developers and technical questions. Better than Google for code.",
    freeDetails: "Generous free tier with fast answers and source links.",
    link: "https://phind.com",
    tags: ["hosted_free", "coding", "research"],
    vibeNote: "Many indie hackers use this daily instead of ChatGPT for technical work.",
    obscurity: 32
  },
  {
    id: "perplexity",
    name: "Perplexity",
    description: "Fast, cited answers with real sources. Excellent for research without the hallucination tax.",
    freeDetails: "Good free tier. Pro unlocks better models and higher limits.",
    link: "https://www.perplexity.ai/",
    tags: ["hosted_free", "research"],
    vibeNote: "The default research starting point for a lot of serious creators.",
    obscurity: 35
  },
  {
    id: "mistral-lechat",
    name: "Mistral Le Chat",
    description: "Clean, fast chat from one of Europe's strongest open-weight model labs. No account required for basic use.",
    freeDetails: "Permanent free access with strong rate limits.",
    link: "https://chat.mistral.ai/",
    tags: ["hosted_free"],
    vibeNote: "Underrated in the West. Excellent for long, thoughtful responses.",
    obscurity: 38
  },
  {
    id: "ollama",
    name: "Ollama",
    description: "Run powerful LLMs (Llama, Qwen, DeepSeek, Phi, etc.) locally on your machine with a single command.",
    freeDetails: "100% free and open source. Your hardware is the limit.",
    link: "https://ollama.com",
    tags: ["local", "cli", "power_user"],
    vibeNote: "The foundation of the entire local AI movement. Install once, run anything.",
    obscurity: 28
  },
  {
    id: "open-webui",
    name: "Open WebUI",
    description: "Beautiful ChatGPT-like web interface for your local Ollama models. Self-hostable, multi-user ready.",
    freeDetails: "Completely free and open source. Docker one-liner install.",
    link: "https://openwebui.com",
    tags: ["local", "chat", "self_hosted"],
    vibeNote: "Turns your local models into a private ChatGPT that you fully control.",
    obscurity: 30
  },
  // === Expanded Directory additions (high-value, still relatively under-the-radar) ===
  {
    id: "kimi",
    name: "Kimi.ai",
    description: "Chinese LLM with massive context (200k+ tokens), excellent reasoning, and one of the most generous free tiers in 2026.",
    freeDetails: "Very generous free tier — often feels near-unlimited for daily use.",
    link: "https://kimi.ai",
    tags: ["hosted_free", "research", "coding"],
    vibeNote: "Power users quietly switched to this for long documents and codebases. Still slept on in the West.",
    obscurity: 15
  },
  {
    id: "goblin-tools",
    name: "Goblin Tools",
    description: "Tiny magical suite that breaks overwhelming tasks into micro-steps (Magic ToDo, Formalizer, Brain Dump, Time Estimator).",
    freeDetails: "Free on web. One-time purchase for excellent mobile apps.",
    link: "https://goblin.tools",
    tags: ["hosted_free", "productivity"],
    vibeNote: "Built for neurodivergent brains. Once you discover it you use it every single day.",
    obscurity: 22
  },
  {
    id: "ideogram",
    name: "Ideogram",
    description: "Best-in-class AI image generator for text in images, posters, logos, and clean typography.",
    freeDetails: "Strong free tier with daily credits that renew. Paid for faster queues and more.",
    link: "https://ideogram.ai",
    tags: ["hosted_free", "image", "design"],
    vibeNote: "Still the king for anything with readable text. Way ahead of Midjourney/DALL·E on typography.",
    obscurity: 28
  },
  {
    id: "poe",
    name: "Poe",
    description: "One interface to chat with dozens of models (Claude, GPT, Gemini, Llama, DeepSeek, etc.) side by side.",
    freeDetails: "Daily free points. Enough for serious daily use if you rotate models.",
    link: "https://poe.com",
    tags: ["hosted_free", "comparison", "chat"],
    vibeNote: "The fastest way to test which model is best for your specific prompt without switching tabs.",
    obscurity: 32
  },
  {
    id: "lmarena",
    name: "LMArena",
    description: "Live blind comparison arena for LLMs. Vote on which model is better in real time.",
    freeDetails: "Completely free public research tool.",
    link: "https://lmarena.ai",
    tags: ["hosted_free", "research", "comparison"],
    vibeNote: "The most honest leaderboard in AI. No marketing, just crowd votes.",
    obscurity: 35
  },
  {
    id: "huggingface-spaces",
    name: "Hugging Face Spaces",
    description: "Thousands of free, runnable AI demos and apps hosted by the community (image, audio, agents, etc.).",
    freeDetails: "Free CPU / GPU tiers for public Spaces. Many stay usable without payment.",
    link: "https://huggingface.co/spaces",
    tags: ["hosted_free", "discovery", "local"],
    vibeNote: "The best place to discover weird, wonderful, and cutting-edge free AI experiments.",
    obscurity: 30
  },
  {
    id: "craiyon",
    name: "Craiyon",
    description: "Completely free AI image generation (no signup required for basic use). Surprisingly capable.",
    freeDetails: "Free with ads and slower queue. No login needed for quick experiments.",
    link: "https://craiyon.com",
    tags: ["hosted_free", "image"],
    vibeNote: "When you just need 9 quick variations and don't want to burn tokens or log in.",
    obscurity: 38
  },
  {
    id: "napkin",
    name: "Napkin AI",
    description: "Turn plain notes, text, or bullet points into beautiful diagrams, flowcharts, and visual explanations.",
    freeDetails: "Generous free plan. Paid removes limits and adds team features.",
    link: "https://napkin.ai",
    tags: ["hosted_free", "productivity", "design"],
    vibeNote: "Magic for turning messy research or meeting notes into client-ready visuals in seconds.",
    obscurity: 33
  },
  {
    id: "deepl-translator",
    name: "DeepL Translator",
    description: "The highest-quality machine translation available, especially for nuanced or professional writing.",
    freeDetails: "Very generous free web translator. Pro unlocks document upload and higher limits.",
    link: "https://www.deepl.com/translator",
    tags: ["hosted_free", "writing", "translation"],
    vibeNote: "Still beats everything else for non-English native speakers who want to sound natural.",
    obscurity: 35
  },
  {
    id: "invokeai",
    name: "InvokeAI",
    description: "Polished, beginner-friendly local Stable Diffusion / Flux interface with great outpainting and workflows.",
    freeDetails: "100% free and open source. Local install.",
    link: "https://invoke-ai.github.io/InvokeAI/",
    tags: ["image", "local", "beginner_friendly"],
    vibeNote: "The nicest local image UI if ComfyUI nodes feel too intimidating.",
    obscurity: 32
  },
  {
    id: "semantic-scholar",
    name: "Semantic Scholar",
    description: "Best free academic search engine with AI-powered paper summaries, citations, and TLDRs.",
    freeDetails: "Completely free, no login required for core features.",
    link: "https://www.semanticscholar.org",
    tags: ["hosted_free", "research"],
    vibeNote: "The research tool academics actually use. Far better than Google Scholar for discovery.",
    obscurity: 38
  },
  {
    id: "andi",
    name: "Andi",
    description: "Conversational AI search that feels like talking to a smart, well-read friend. Minimal tracking.",
    freeDetails: "Free web app with solid daily usage.",
    link: "https://andi.com",
    tags: ["hosted_free", "research", "chat"],
    vibeNote: "A calmer, more thoughtful alternative to Perplexity if you want less noise.",
    obscurity: 40
  },
];

// Scoring function — maps the 4 quiz answers to tool tags
export function scoreTool(tool: Tool, answers: Record<string, string>): number {
  let score = 0;
  const q1 = answers.q1 || "";
  const q2 = answers.q2 || "";
  const q3 = answers.q3 || "";
  const q4 = answers.q4 || "";

  // Q1 - Use case matching
  if (q1.includes("Content") || q1.includes("X /")) {
    if (tool.tags.some(t => ["content", "writing", "research", "cli"].includes(t))) score += 3.5;
  }
  if (q1.includes("Web app") || q1.includes("iOS") || q1.includes("Mac")) {
    if (tool.tags.some(t => ["coding", "local", "agents"].includes(t))) score += 3;
  }
  if (q1.includes("Research")) {
    if (tool.tags.some(t => ["research", "documents", "rag"].includes(t))) score += 4;
  }
  if (q1.includes("Design") || q1.includes("visual")) {
    if (tool.tags.some(t => ["image", "design"].includes(t))) score += 3.5;
  }
  if (q1.includes("Automation")) {
    if (tool.tags.some(t => ["automation", "agents", "workflows"].includes(t))) score += 4;
  }
  if (q1.includes("Audio") || q1.includes("Video")) {
    if (tool.tags.some(t => ["audio", "video", "local"].includes(t))) score += 3;
  }

  // Q2 - Priority
  if (q2.includes("Speed")) {
    if (tool.tags.includes("beginner_friendly") || tool.tags.includes("one_click")) score += 2;
  }
  if (q2.includes("Quality") || q2.includes("Taste")) {
    if (tool.tags.includes("power_user") || tool.tags.includes("advanced")) score += 2.5;
  }
  if (q2.includes("Cost")) {
    if (tool.obscurity < 30) score += 2; // obscure tools are often more generous
  }
  if (q2.includes("Control")) {
    if (tool.tags.includes("local") || tool.tags.includes("open_source") || tool.tags.includes("cli")) score += 3;
  }

  // Bonus for very hidden tools when user is experienced
  if (q3.includes("Builder who ships") || q3.includes("Power user")) {
    if (tool.obscurity < 25) score += 2;
  }

  // Penalty for very known tools when user is frustrated with "too many options"
  if (q4.includes("Too many options") && tool.obscurity > 40) {
    score -= 1.5;
  }

  return Math.max(0, score);
}

export function getTopRecommendations(answers: Record<string, string>, count = 3): Tool[] {
  const scored = tools
    .map(tool => ({ tool, score: scoreTool(tool, answers) }))
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, count).map(s => s.tool);
}
