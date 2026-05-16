#!/usr/bin/env python3
"""
Generate Hidden Free AI Tools Spreadsheet for noCode Human Tool Recommender.

Ranks tools from least known (most surprising) to more known.
"""

from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
from datetime import datetime

# Data: name, category, description, why_surprising, free_details, known_percent (lower = more hidden), link, best_for, notes
tools = [
    # Extremely obscure / high surprise
    {
        "name": "Fabric",
        "category": "CLI / Content",
        "description": "Daniel Miessler's open-source CLI tool for prompt chaining. Extract wisdom, summarize in specific styles, rewrite, create flashcards from any text/transcript.",
        "why_surprising": "Most creators have never heard of it. Turns any article or YouTube transcript into structured output in seconds via simple CLI commands.",
        "free_details": "Completely free, open source. Run locally or via cloud.",
        "known_percent": 8,
        "link": "https://github.com/danielmiessler/fabric",
        "best_for": "X threads, research synthesis, content repurposing",
        "notes": "One of the highest leverage low-profile tools for power users."
    },
    {
        "name": "Aider",
        "category": "Coding / CLI",
        "description": "Terminal-based AI coding agent. Edit entire codebases with natural language. Pairs with any model (including free/local).",
        "why_surprising": "Many serious indie devs use it daily but it almost never gets mentioned in 'best AI tools' lists for creators. Insanely powerful for real shipping.",
        "free_details": "100% free + open source. Use with free models or API keys.",
        "known_percent": 12,
        "link": "https://github.com/paul-gauthier/aider",
        "best_for": "Vibe coding, shipping small apps fast",
        "notes": "Best paired with strong free models like DeepSeek or Qwen."
    },
    {
        "name": "Kimi.ai (Moonshot)",
        "category": "LLM Chat",
        "description": "Chinese LLM with massive context windows (often 200k+), excellent reasoning and coding, and extremely generous free usage.",
        "why_surprising": "In Western creator circles it's barely known, yet many power users say it beats Claude on long context and costs almost nothing.",
        "free_details": "Very generous free tier, sometimes near-unlimited for daily use.",
        "known_percent": 15,
        "link": "https://kimi.ai",
        "best_for": "Long research, analyzing codebases, big documents",
        "notes": "One of the best 'sleeper' models in 2026."
    },
    {
        "name": "Qwen (Alibaba)",
        "category": "LLM Chat + Coding",
        "description": "Family of strong open-weight models. Qwen2.5 and Qwen2.5-Coder are frequently called underrated GOATs for coding and reasoning.",
        "why_surprising": "Western media ignores them. On many benchmarks they punch at or above GPT-4o/Claude 3.5 level with excellent free access.",
        "free_details": "Strong free chat on official site + generous API + easy to run locally via Ollama.",
        "known_percent": 18,
        "link": "https://qwen.ai",
        "best_for": "Coding, long context work, local running",
        "notes": "Qwen2.5-Coder is especially slept on."
    },
    {
        "name": "Goblin Tools",
        "category": "Productivity",
        "description": "Magic ToDo, Formalizer, Brain Dump, Time Estimator, etc. Breaks overwhelming tasks into micro-steps with AI.",
        "why_surprising": "Tiny indie tool built for neurodivergent people. Creators who discover it become obsessed because it removes executive dysfunction from content planning.",
        "free_details": "Free on web. Small one-time fee for mobile apps.",
        "known_percent": 22,
        "link": "https://goblin.tools",
        "best_for": "Planning YouTube series, X thread outlines, app features",
        "notes": "Stupidly useful. One of the highest 'why doesn't everyone know this' reactions."
    },
    {
        "name": "Krea AI",
        "category": "Image / Design",
        "description": "Real-time AI image generation and editing. The canvas updates live as you type or paint. Also has enhancers and upscalers.",
        "why_surprising": "The real-time feedback loop feels like magic compared to traditional 'type prompt → wait' tools. Still not mainstream among casual creators.",
        "free_details": "Browser version has usable free credits and slow queue.",
        "known_percent": 28,
        "link": "https://krea.ai",
        "best_for": "Thumbnails, concept art, rapid visual iteration",
        "notes": "Best for designers who want to explore fast."
    },
    {
        "name": "Recraft AI",
        "category": "Vector / Design",
        "description": "One of the best AI tools for generating consistent vectors, icons, illustrations, and brand assets with strict style and color control.",
        "why_surprising": "Most people don't know you can get production-ready SVG brand assets for free daily. Huge for consistent social assets and landing pages.",
        "free_details": "Generous daily free credits (25-30 images).",
        "known_percent": 25,
        "link": "https://recraft.ai",
        "best_for": "Thumbnails, icons, infographics, brand visuals",
        "notes": "Better vector output than most mainstream options."
    },
    {
        "name": "Humata",
        "category": "Research / PDF",
        "description": "Specialized AI for long PDFs and research papers. Ask questions with direct citations back to the source.",
        "why_surprising": "Way better than throwing papers into ChatGPT. The citation feature dramatically reduces hallucinations on technical material.",
        "free_details": "Free tier ~60 pages/month.",
        "known_percent": 20,
        "link": "https://humata.ai",
        "best_for": "Researching competitors, academic papers, long reports",
        "notes": "Great companion to NotebookLM."
    },
    {
        "name": "Continue.dev",
        "category": "Coding",
        "description": "Open-source VS Code / JetBrains extension that turns your IDE into an AI autopilot. Connect any model (local or API).",
        "why_surprising": "The open-source Cursor. Many serious builders have switched to it for full control and zero vendor lock-in, but it gets almost no mainstream attention.",
        "free_details": "100% free + open source. Use with free/local models.",
        "known_percent": 30,
        "link": "https://continue.dev",
        "best_for": "Vibe coding in your actual editor",
        "notes": "Best 'free Cursor' experience in 2026."
    },
    {
        "name": "Codeium",
        "category": "Coding",
        "description": "Completely free AI coding autocomplete + chat that works in every major IDE. No credit card, no usage caps for most users.",
        "why_surprising": "Still flies under the radar for many indie makers even though it's genuinely unlimited for autocomplete on the free plan.",
        "free_details": "Unlimited autocomplete + chat on free tier.",
        "known_percent": 35,
        "link": "https://codeium.com",
        "best_for": "Daily coding without paying Copilot tax",
        "notes": "The best truly free coding assistant for most people."
    },
    {
        "name": "DeepSeek Coder",
        "category": "LLM / Coding",
        "description": "Extremely strong open model specialized in coding. Often beats bigger names on coding benchmarks. Excellent free chat + API.",
        "why_surprising": "Most creators default to Claude/Cursor and never try DeepSeek. It's one of the best 'free' coding experiences available.",
        "free_details": "Unlimited chat on web + generous free API tokens.",
        "known_percent": 32,
        "link": "https://deepseek.com",
        "best_for": "Serious coding work on a budget",
        "notes": "Run it locally via Ollama for unlimited use."
    },
    {
        "name": "Google NotebookLM",
        "category": "Research / Audio",
        "description": "Upload anything (PDFs, links, notes, transcripts) and get expert synthesis + the famous 'Audio Overview' two-host podcast discussions.",
        "why_surprising": "Even in 2026, people who discover the Audio Overview feature have their minds blown. Still not as universally known as it should be among creators.",
        "free_details": "Very generous free tier (multiple notebooks, daily audio generations).",
        "known_percent": 42,
        "link": "https://notebooklm.google.com",
        "best_for": "Turning research into content, learning fast, podcast-style summaries",
        "notes": "Highest 'wow' factor tool on this list for most people."
    },
    {
        "name": "n8n (self-hosted)",
        "category": "Automation",
        "description": "Open-source Zapier/Make alternative with excellent AI agent nodes. Build unlimited custom workflows and agents.",
        "why_surprising": "Indie hackers who self-host it save hundreds per month and build things Zapier can't touch. Almost unknown to non-technical creators.",
        "free_details": "Completely free + unlimited when self-hosted (easy on Railway/Fly.io).",
        "known_percent": 38,
        "link": "https://n8n.io",
        "best_for": "Content pipelines, lead automation, custom agents",
        "notes": "The real power move for serious automation."
    },
    {
        "name": "Invideo AI",
        "category": "Video",
        "description": "Text-to-full video with stock footage, voiceover, and edits. Or give natural language instructions to edit existing video.",
        "why_surprising": "One of the more usable 'AI does the whole video' tools with a real free tier. Many creators don't know it exists.",
        "free_details": "~10 minutes/week free (watermarked).",
        "known_percent": 40,
        "link": "https://invideo.io",
        "best_for": "Quick YouTube/TikTok style videos from scripts",
        "notes": "Good for volume content when polished with human touch."
    },
    {
        "name": "Udio",
        "category": "Audio / Music",
        "description": "Generate high-quality, royalty-free songs and cinematic tracks from text prompts in seconds.",
        "why_surprising": "Suno gets all the hype. Udio is frequently preferred by musicians and video creators for quality, but far less talked about.",
        "free_details": "Usable free tier with daily credits.",
        "known_percent": 45,
        "link": "https://udio.com",
        "best_for": "Background music, short video audio, creative experiments",
        "notes": "Often beats Suno on musicality according to creators."
    },
    {
        "name": "Leonardo.ai",
        "category": "Image",
        "description": "Strong creative control, custom models, sketch-to-image, motion, and consistent characters with decent free daily tokens.",
        "why_surprising": "Many people only know Midjourney. Leonardo has better workflow tools for consistent assets and is more generous on free.",
        "free_details": "~150 daily tokens on free (commercial use often allowed).",
        "known_percent": 48,
        "link": "https://leonardo.ai",
        "best_for": "Game assets, consistent characters, marketing visuals",
        "notes": "Great free alternative when Midjourney credits run out."
    },
    {
        "name": "DeepL Write",
        "category": "Writing",
        "description": "AI writing assistant focused on style, tone, and natural phrasing (not just grammar). Excellent alternatives and rewrites.",
        "why_surprising": "Most people use Grammarly or just ask ChatGPT. DeepL Write is dramatically better at making AI text sound like a thoughtful human.",
        "free_details": "Very generous free tier.",
        "known_percent": 35,
        "link": "https://deepl.com/write",
        "best_for": "Polishing X threads, scripts, newsletters",
        "notes": "One of the best 'make it sound human' tools."
    },
    {
        "name": "Ollama + Open WebUI",
        "category": "Local LLMs",
        "description": "Run powerful open models (Qwen, Llama, DeepSeek, Flux, etc.) completely locally and privately with a ChatGPT-like interface.",
        "why_surprising": "The full local AI stack is still unknown to the majority of creators even in 2026. Once set up, it's unlimited and private.",
        "free_details": "100% free forever (needs decent GPU or can run on CPU slower).",
        "known_percent": 40,
        "link": "https://ollama.com + https://openwebui.com",
        "best_for": "Unlimited private AI, sensitive projects, local image gen",
        "notes": "The ultimate 'escape subscriptions' setup."
    },
    {
        "name": "Pika Labs",
        "category": "Video",
        "description": "Fun, stylized, physics-aware AI video generation with a very active creative community.",
        "why_surprising": "Kling and Runway get more press. Pika has a unique playful style and very usable free tier that many creators sleep on.",
        "free_details": "Daily free credits + community features.",
        "known_percent": 50,
        "link": "https://pika.art",
        "best_for": "Creative short-form video, experiments, stylized clips",
        "notes": "Great for standing out with weird/fun visuals."
    },
    {
        "name": "Consensus",
        "category": "Research",
        "description": "AI search engine for scientific papers. Shows actual scientific consensus with evidence.",
        "why_surprising": "If you ever need to back up claims with real research (especially health, science, productivity claims), this is the tool. Almost unknown outside academia.",
        "free_details": "Excellent free tier.",
        "known_percent": 25,
        "link": "https://consensus.app",
        "best_for": "Evidence-based content, fact-checking claims",
        "notes": "Huge credibility booster for creators who cite sources."
    },
]

# Create workbook
wb = Workbook()
ws = wb.active
ws.title = "Hidden Free AI Tools 2026"

# Styles
header_font = Font(bold=True, color="FFFFFF", size=11)
header_fill = PatternFill(start_color="111111", end_color="111111", fill_type="solid")
alt_fill = PatternFill(start_color="1a1a1a", end_color="1a1a1a", fill_type="solid")
thin_border = Border(
    left=Side(style='thin', color='333333'),
    right=Side(style='thin', color='333333'),
    top=Side(style='thin', color='333333'),
    bottom=Side(style='thin', color='333333')
)
wrap_alignment = Alignment(wrap_text=True, vertical='top')

# Title
ws.merge_cells('A1:I1')
ws['A1'] = "Hidden Free AI Tools — Ranked by Obscurity (Least Known First) | Generated for noCode Human Tool Recommender | " + datetime.now().strftime("%Y-%m-%d")
ws['A1'].font = Font(bold=True, size=14, color="F59E0B")
ws['A1'].alignment = Alignment(horizontal='left')

# Headers
headers = ["Rank", "Tool", "Category", "% Known (Est.)", "Description", "Why It's Surprising / Hidden Gem", "Free Tier Details (2026)", "Best For (Vibe Coders)", "Link"]
for col, header in enumerate(headers, 1):
    cell = ws.cell(row=3, column=col, value=header)
    cell.font = header_font
    cell.fill = header_fill
    cell.alignment = Alignment(horizontal='center', vertical='center', wrap_text=True)
    cell.border = thin_border

# Sort by known_percent ascending (least known first)
tools_sorted = sorted(tools, key=lambda x: x["known_percent"])

# Data rows
for idx, tool in enumerate(tools_sorted, 1):
    row = idx + 3
    fill = alt_fill if idx % 2 == 0 else None

    data = [
        idx,
        tool["name"],
        tool["category"],
        f"{tool['known_percent']}%",
        tool["description"],
        tool["why_surprising"],
        tool["free_details"],
        tool["best_for"],
        tool["link"],
    ]

    for col, value in enumerate(data, 1):
        cell = ws.cell(row=row, column=col, value=value)
        cell.border = thin_border
        cell.alignment = wrap_alignment
        if fill:
            cell.fill = fill

        # Highlight low known % in amber
        if col == 4 and tool["known_percent"] <= 25:
            cell.font = Font(bold=True, color="F59E0B")

# Column widths
widths = [6, 22, 18, 14, 55, 65, 35, 35, 35]
for i, width in enumerate(widths, 1):
    ws.column_dimensions[get_column_letter(i)].width = width

# Row heights for readability
for row in range(4, 4 + len(tools)):
    ws.row_dimensions[row].height = 65

ws.row_dimensions[3].height = 30

# Add a second sheet with summary stats
ws2 = wb.create_sheet("Summary & Strategy")
ws2['A1'] = "Hidden Tools Strategy for noCode Human"
ws2['A1'].font = Font(bold=True, size=14, color="F59E0B")

summary_text = [
    "",
    "Core Insight: The current AI Tool Recommender is too mainstream (ChatGPT, Claude, Cursor, etc.).",
    "Creators who are already deep in AI tools are bored by recommendations they already know.",
    "",
    "New Value Proposition:",
    "→ 'Discover the best FREE AI tools you've never heard of that actually give you an edge.'",
    "",
    "Top 8 Most Surprising / Highest Share Potential (lowest % known):",
]

for i, t in enumerate(tools_sorted[:8], 1):
    summary_text.append(f"  {i}. {t['name']} ({t['known_percent']}% known) — {t['category']}")

summary_text += [
    "",
    "Launch Angle Ideas:",
    "• 'I tested 20 hidden free AI tools so you don't have to'",
    "• 'These 5 free tools are better than the big ones for X content (and nobody talks about them)'",
    "• 'The AI tools power users actually use in 2026 (that aren't ChatGPT)'",
    "",
    "This list will be used to rebuild the recommender with real surprise value.",
]

for i, line in enumerate(summary_text, 3):
    ws2.cell(row=i, column=1, value=line)

ws2.column_dimensions['A'].width = 100

# Save
output_path = "/Users/witchaudio/Developer/Grok-Projects/tool-recommender/research/Hidden-Free-AI-Tools-2026-Obscurity-Ranked.xlsx"
wb.save(output_path)
print(f"Spreadsheet created: {output_path}")
print(f"Total tools: {len(tools_sorted)}")
print(f"Least known tool: {tools_sorted[0]['name']} ({tools_sorted[0]['known_percent']}%)")