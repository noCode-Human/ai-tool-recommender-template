# Quiz + Tool Database Spec (v1)

Locked decisions from Rachel (2026-05):
- Multiple choice quiz
- Curated + hand-maintained tool database (no LLM for recommendations in v1)
- Email capture only after results
- 8–12 tools to start
- Share card: nice visual for X with text: "For my [use case] I am using [tools]. Find out your tool stack here: nocodehuman.ai"

---

## Proposed Quiz (4 questions)

Keep it short and high-signal. Every question maps to tool attributes.

### Q1: What are you trying to build or do right now?
Options:
- iOS or Mac app
- Web app or landing page
- Content (YouTube, threads, newsletters, repurposing)
- Automation / workflows (research, data, repetitive tasks)
- Design or visuals (images, UI, thumbnails, video)
- Research + decision making
- Video or audio creation
- Something else (custom input)

### Q2: What's most important to you?
Options (pick one):
- Speed — I want to ship as fast as possible
- Quality / Taste — The output has to feel like me
- Cost — I want great results for free or cheap
- Control — I want to stay in the loop and review everything

### Q3: How experienced are you with AI tools?
Options:
- Just getting started
- Using a few tools regularly (Claude, ChatGPT, etc.)
- Power user — I test new tools weekly
- Builder who ships real things with AI

### Q4: Biggest current frustration?
Options:
- Wasting time trying tools that don't fit my workflow
- AI output feels generic or low-quality
- Too many options, hard to choose
- Tools are either too expensive or too limited

---

## Tool Database Structure (v1)

Each tool entry should have:

```ts
{
  id: string
  name: string
  category: string[]          // matches Q1 answers
  bestFor: string[]           // matches Q2 priorities
  experienceLevel: string[]   // matches Q3
  painPointsAddressed: string[] // matches Q4
  pricing: string             // "Free", "Free tier", "$20/mo", "$4.99 one-time", etc.
  vibeNote: string            // 1 sentence for vibe coders ("Great for humans who want to stay in control")
  link: string
  isNoCodeHumanTool?: boolean // for Tap Tally and future tools
}
```

---

## Proposed Initial Tools (aim for 10)

1. **Tap Tally** (noCode Human)
   - iOS click counter
   - Best for: iOS/Mac app, simple personal tools
   - Pricing: Free (3 counters) / $4.99 one-time
   - Vibe note: Simple, human-made, one problem solved perfectly

2. **Claude (Anthropic)**
   - Writing, coding, reasoning, analysis
   - Best for: Quality/taste, control
   - Pricing: Free tier + Pro

3. **Cursor**
   - AI code editor (VS Code fork)
   - Best for: Web/iOS apps, builders who ship code
   - Pricing: Free tier + Pro

4. **v0 by Vercel**
   - Generate UI components + full apps from prompts
   - Best for: Web apps, landing pages, design
   - Pricing: Free tier + paid

5. **Lovable**
   - Build full web apps with AI (no traditional coding)
   - Best for: Speed, non-coders
   - Pricing: Free tier + paid

6. **Grok (xAI)**
   - Reasoning, real-time info, coding, image gen
   - Best for: Research, speed, fun vibe coding
   - Pricing: Free with limits + SuperGrok

7. **Perplexity**
   - AI search + research with sources
   - Best for: Research + decision making
   - Pricing: Free + Pro

8. **Flux (via Fal.ai or Black Forest Labs)**
   - Best open image generation right now
   - Best for: Design, thumbnails, visuals
   - Pricing: Free tiers available + paid

9. **ElevenLabs**
   - Voice cloning + high quality TTS + sound effects
   - Best for: Video/audio creation, content
   - Pricing: Free tier + paid

10. **Vercel + Next.js + AI SDK**
    - The actual stack for shipping production web apps
    - Best for: Web apps when you want to own the result
    - Pricing: Free to start

11. **Replit Agent** (or similar agentic coding)
    - Full project in browser from prompt
    - Best for: Speed, quick prototypes

12. **Notion AI** or **Arcade / other micro tools**

We can trim to 9–10 after Rachel reviews.

---

## Recommendation Logic (simple, maintainable)

- Score each tool based on how many quiz answers it matches.
- Always return **top 3** recommendations.
- Sort by match score + a small "vibe bonus" for tools that match "human in control" (Q2 Control or Q4 generic output).
- If user is "Just getting started" → bias toward easier tools (Lovable, Perplexity, Tap Tally).
- If user picks "Control" or "Quality/Taste" → bias toward Claude, Cursor, v0, human-made tools.
- Always include at least one noCode Human tool when relevant (Tap Tally for personal counters, future ones for their use case).

---

## Results Page Requirements

- Show the user's answers summary (small)
- 3 tool cards:
  - Tool name + logo placeholder
  - "Why this fits you" (1–2 sentences personalized)
  - Pricing + key link
  - "Use this for..." tags
- "Not happy with these?" → "Retake quiz" button
- After results: Email capture section
  - "Want these saved + early access to new noCode Human tools?"
  - Email input + "Save my recommendations" (for now just logs or fake success)
- Share section:
  - Big beautiful preview of the X card
  - "Download image" or "Copy share text"
  - Pre-filled tweet button with suggested text

---

## Share Card Spec

Visual style:
- Clean, human, noCode Human branding (reference the live site)
- Dark or light elegant mode
- "For my [use case from Q1] I am using [Tool1, Tool2, Tool3]"
- "Find your stack → nocodehuman.ai/tool-recommender"
- @rachelnocode
- Small "Built with noCode Human" badge

Implementation options for prototype:
- Option A (fast): Beautiful HTML results section + "Download as image" using html-to-image or dom-to-image
- Option B: Use Vercel OG Image route (more pro, dynamic)
- Option C: Simple "Copy text + screenshot this beautiful results page"

Recommendation for v1 prototype: Start with Option A + make the results page itself screenshot-friendly and gorgeous.

---

## Next

Rachel to review:
- Quiz questions (any changes?)
- Tool list (remove any? add any? priorities?)
- Then we scaffold Next.js + start building the quiz flow.

This keeps everything hand-curated and true to your taste.