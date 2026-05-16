import React, { useState, useMemo, useEffect, useRef } from 'react';
import { getTopRecommendations, type Tool, tools as quizTools } from '../data/tools';
import { Download, RefreshCw, ArrowRight, Check, Search, ExternalLink, Copy, X } from 'lucide-react';
import * as htmlToImage from 'html-to-image';

// ============================================
// ANIMATED MACHINE / SPACE BACKGROUND
// "Inside the core" — constellations + data streams + neural net feel
// ============================================
function MachineBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrame: number;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Richer ASCII set for machine + space + neural aesthetic
    const chars = '01><\\/|+-*.:;{}[]~^@#%=αβγδ';
    const charArray = chars.split('');

    // Main particles (glyphs + stars)
    const particles: Array<{
      x: number; y: number; size: number; char: string;
      opacity: number; twinkle: number; driftX: number; driftY: number;
    }> = [];

    const particleCount = Math.min(125, Math.floor((window.innerWidth * window.innerHeight) / 7800));

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.15 + 0.6,
        char: charArray[Math.floor(Math.random() * charArray.length)],
        opacity: Math.random() * 0.055 + 0.022,
        twinkle: Math.random() * Math.PI * 2,
        driftX: (Math.random() - 0.5) * 0.065,
        driftY: (Math.random() - 0.5) * 0.048,
      });
    }

    // Data stream columns (vertical scrolling machine logs)
    const streams: Array<{ x: number; speed: number; chars: string[]; offset: number }> = [];
    const streamCount = Math.max(2, Math.floor(window.innerWidth / 620));

    for (let i = 0; i < streamCount; i++) {
      const streamChars = Array.from({ length: 18 }, () => charArray[Math.floor(Math.random() * charArray.length)]);
      streams.push({
        x: 80 + i * (canvas.width / streamCount) + (Math.random() - 0.5) * 60,
        speed: 0.18 + Math.random() * 0.09,
        chars: streamChars,
        offset: Math.random() * 200,
      });
    }

    const drawGrid = (t: number) => {
      ctx.strokeStyle = 'rgba(195, 178, 142, 0.032)';
      ctx.lineWidth = 1;
      const gridSize = 68;
      const offset = (t * 0.011) % gridSize;

      for (let x = -gridSize; x < canvas.width + gridSize; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x + offset * 0.28, 0);
        ctx.lineTo(x + offset * 0.28, canvas.height);
        ctx.stroke();
      }
      for (let y = -gridSize; y < canvas.height + gridSize; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y + offset * 0.18);
        ctx.lineTo(canvas.width, y + offset * 0.18);
        ctx.stroke();
      }
    };

    const draw = () => {
      time += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Deep space + machine core gradient
      const grad = ctx.createRadialGradient(
        canvas.width * 0.58, canvas.height * 0.32, 60,
        canvas.width * 0.48, canvas.height * 0.62, Math.max(canvas.width, canvas.height) * 0.95
      );
      grad.addColorStop(0, 'rgba(14, 11, 20, 0.0)');
      grad.addColorStop(0.55, 'rgba(7, 6, 10, 0.0)');
      grad.addColorStop(1, 'rgba(2, 2, 3, 0.38)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      drawGrid(time);

      // === 1. Neural net / Constellation lines (very faint) ===
      ctx.strokeStyle = 'rgba(200, 185, 145, 0.028)';
      ctx.lineWidth = 0.6;

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = dx * dx + dy * dy;

          // Connect particles that are reasonably close (constellation / neural web)
          if (dist > 800 && dist < 18500) {
            const alpha = (1 - dist / 18500) * 0.7;
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;

      // === 2. Main ASCII glyphs + stars ===
      ctx.font = '10.5px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.x += p.driftX;
        p.y += p.driftY + Math.sin(time * 0.0028 + i) * 0.016;

        if (p.x < -25) p.x = canvas.width + 25;
        if (p.x > canvas.width + 25) p.x = -25;
        if (p.y < -25) p.y = canvas.height + 25;
        if (p.y > canvas.height + 25) p.y = -25;

        const tw = Math.sin(time * 0.026 + p.twinkle) * 0.5 + 0.5;
        const finalOpacity = p.opacity * (0.55 + tw * 0.85);

        // Warm amber accents + cool machine tones
        if (i % 5 === 0) {
          ctx.fillStyle = `rgba(248, 188, 122, ${finalOpacity * 0.85})`;
        } else {
          ctx.fillStyle = `rgba(205, 192, 158, ${finalOpacity})`;
        }

        ctx.save();
        ctx.globalAlpha = finalOpacity;
        ctx.fillText(p.char, p.x, p.y);
        ctx.restore();

        // Rare bright data pulse
        if (Math.sin(time * 0.0065 + i * 2.1) > 0.987) {
          ctx.fillStyle = 'rgba(255, 235, 190, 0.22)';
          ctx.fillText(p.char, p.x, p.y);
        }
      }

      // === 3. Vertical Data Streams (subtle machine logs) ===
      ctx.font = '9.5px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
      ctx.fillStyle = 'rgba(195, 182, 148, 0.065)';

      for (let s = 0; s < streams.length; s++) {
        const stream = streams[s];
        stream.offset += stream.speed;

        for (let k = 0; k < stream.chars.length; k++) {
          const y = ((stream.offset + k * 18) % (canvas.height + 180)) - 60;
          const xJitter = Math.sin(time * 0.004 + s + k) * 0.8;

          ctx.globalAlpha = 0.045 + Math.sin(time * 0.01 + k) * 0.015;
          ctx.fillText(stream.chars[k], stream.x + xJitter, y);
        }
      }
      ctx.globalAlpha = 1;

      // === 4. Faint CRT-style horizontal scan lines ===
      ctx.strokeStyle = 'rgba(175, 168, 148, 0.018)';
      ctx.lineWidth = 1;
      const scanY = ((time * 0.75) % (canvas.height * 1.55)) - canvas.height * 0.28;
      ctx.beginPath();
      ctx.moveTo(0, scanY);
      ctx.lineTo(canvas.width, scanY + 210);
      ctx.stroke();

      // Occasional stronger data beam
      if (Math.sin(time * 0.003) > 0.96) {
        ctx.strokeStyle = 'rgba(200, 185, 140, 0.035)';
        ctx.beginPath();
        ctx.moveTo(0, scanY * 0.6 + 40);
        ctx.lineTo(canvas.width, scanY * 0.6 + 260);
        ctx.stroke();
      }

      animationFrame = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ mixBlendMode: 'screen', opacity: 0.92 }}
    />
  );
}

type Answers = {
  q1: string;
  q2: string;
  q3: string;
  q4: string;
};

const questions = [
  {
    id: 'q1',
    question: "What are you trying to build or do right now?",
    options: [
      "iOS / Mac app",
      "Web app or landing page",
      "X / Content creation (threads, video, repurposing)",
      "Research + decision making",
      "Design / visuals",
      "Automation / workflows",
      "Audio / voice / video production",
    ],
  },
  {
    id: 'q2',
    question: "What's most important to you?",
    options: [
      "Speed — I want to ship as fast as possible",
      "Quality / Taste — The output has to feel like me",
      "Cost — I want great results for free or cheap",
      "Control — I want to stay in the loop and review everything",
    ],
  },
  {
    id: 'q3',
    question: "How experienced are you with AI tools?",
    options: [
      "Just getting started",
      "Using a few tools regularly",
      "Power user — I test new tools weekly",
      "Builder who ships real things with AI",
    ],
  },
  {
    id: 'q4',
    question: "Biggest frustration right now?",
    options: [
      "Too many options — I waste time choosing",
      "Tools are too expensive",
      "Tools are too limited",
      "AI output feels generic or low-quality",
    ],
  },
];

export default function ToolRecommender() {
  // === TABBING ===
  const [activeTab, setActiveTab] = useState<'quiz' | 'directory'>('quiz');

  // === QUIZ STATE ===
  const [step, setStep] = useState<'start' | 'quiz' | 'results'>('start');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Answers>({ q1: '', q2: '', q3: '', q4: '' });
  const [recommendations, setRecommendations] = useState<Tool[]>([]);
  const [email, setEmail] = useState('');
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [showShareCard, setShowShareCard] = useState(false);

  // === DIRECTORY STATE ===
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortMode, setSortMode] = useState<'obscurity' | 'name' | 'category'>('obscurity');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const progress = ((currentQuestion + (step === 'results' ? 4 : 0)) / 4) * 100;

  // === DIRECTORY DATA & FILTERING ===
  // For now we use the same high-quality curated list. Easy to expand later.
  const allDirectoryTools = quizTools;

  const categories = useMemo(() => {
    const cats = new Set<string>();
    allDirectoryTools.forEach(t => t.tags.forEach(tag => {
      if (['cli', 'content', 'writing', 'translation', 'productivity'].includes(tag)) cats.add('Content & Writing');
      if (['coding', 'ide', 'autocomplete'].includes(tag)) cats.add('Coding');
      if (['image', 'design', 'upscaling'].includes(tag)) cats.add('Images & Design');
      if (['research', 'documents', 'rag', 'comparison'].includes(tag)) cats.add('Research & Learning');
      if (['agents', 'automation', 'workflows'].includes(tag)) cats.add('Agents & Automation');
      if (['local', 'open_source', 'self_hosted'].includes(tag)) cats.add('Local & Private');
      if (['hosted_free'].includes(tag)) cats.add('Hosted Free Tools');
      if (['productivity', 'diagrams'].includes(tag)) cats.add('Productivity & Diagrams');
    }));
    return ['All', ...Array.from(cats).sort()];
  }, []);

  const filteredDirectoryTools = useMemo(() => {
    let result = [...allDirectoryTools];

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(t =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.vibeNote.toLowerCase().includes(q) ||
        t.freeDetails.toLowerCase().includes(q)
      );
    }

    // Category filter (map tags to categories)
    if (selectedCategory !== 'All') {
      result = result.filter(t => {
        const tagStr = t.tags.join(' ').toLowerCase();
        if (selectedCategory === 'Content & Writing') return tagStr.includes('content') || tagStr.includes('writing') || tagStr.includes('cli') || tagStr.includes('translation') || tagStr.includes('productivity');
        if (selectedCategory === 'Coding') return tagStr.includes('coding') || tagStr.includes('ide');
        if (selectedCategory === 'Images & Design') return tagStr.includes('image') || tagStr.includes('design');
        if (selectedCategory === 'Research & Learning') return tagStr.includes('research') || tagStr.includes('documents') || tagStr.includes('rag') || tagStr.includes('comparison');
        if (selectedCategory === 'Agents & Automation') return tagStr.includes('agents') || tagStr.includes('automation') || tagStr.includes('workflows');
        if (selectedCategory === 'Local & Private') return tagStr.includes('local') || tagStr.includes('open_source') || tagStr.includes('self_hosted');
        if (selectedCategory === 'Hosted Free Tools') return tagStr.includes('hosted_free');
        if (selectedCategory === 'Productivity & Diagrams') return tagStr.includes('productivity') || tagStr.includes('diagrams');
        return true;
      });
    }

    // Sort
    if (sortMode === 'obscurity') {
      result.sort((a, b) => a.obscurity - b.obscurity);
    } else if (sortMode === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortMode === 'category') {
      result.sort((a, b) => (a.tags[0] || '').localeCompare(b.tags[0] || ''));
    }

    return result;
  }, [searchQuery, selectedCategory, sortMode, allDirectoryTools]);

  const copyLink = async (tool: Tool) => {
    try {
      await navigator.clipboard.writeText(tool.link);
      setCopiedId(tool.id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Fallback
      window.open(tool.link, '_blank');
    }
  };

  const handleAnswer = (questionId: string, value: string) => {
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Finished quiz — compute results
      const recs = getTopRecommendations(newAnswers, 3);
      setRecommendations(recs);
      setStep('results');
    }
  };

  const reset = () => {
    setStep('start');
    setCurrentQuestion(0);
    setAnswers({ q1: '', q2: '', q3: '', q4: '' });
    setRecommendations([]);
    setEmail('');
    setEmailSubmitted(false);
  };

  // Go back one question (keep previous answers so user can change their mind)
  const handleGoBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      // We intentionally keep the answers — user can change the previous choice
    }
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    // Prototype: just mark as submitted
    // Later: connect to Convex / Resend / Beehiiv
    setEmailSubmitted(true);
  };

  const getUseCaseLabel = () => {
    if (!answers.q1) return "building something";
    return answers.q1.toLowerCase().replace("x / ", "");
  };

  const getToolNames = () => {
    return recommendations.map(t => t.name).join(", ");
  };

  // Compact free tier description for results cards (keeps bottoms aligned)
  const shortenFreeDetails = (details: string): string => {
    if (!details) return "Free to use";
    const d = details.toLowerCase();
    if (d.includes("100% free") || d.includes("completely free") || d.includes("permanent free")) {
      return "100% free, no limits on core use";
    }
    if (d.includes("free tier") || d.includes("free plan")) {
      return "Generous free tier with paid upgrades";
    }
    if (d.includes("daily") && d.includes("token")) {
      return "Daily free tokens that renew";
    }
    if (d.includes("open source") && d.includes("local")) {
      return "Fully open source, runs locally";
    }
    if (d.includes("open source")) {
      return "Open source, free forever";
    }
    // Fallback: first sentence or truncate
    const firstSentence = details.split(/[.!?]/)[0];
    return firstSentence.length > 68 ? firstSentence.slice(0, 65) + "..." : firstSentence;
  };

  const shareText = `For my ${getUseCaseLabel()} I am using ${getToolNames()}. Find out your tool stack here: nocodehuman.ai/tool-recommender`;

  const exportShareCard = async () => {
    const card = document.getElementById('share-card');
    if (!card) return;

    setIsExporting(true);
    try {
      const dataUrl = await htmlToImage.toPng(card, {
        quality: 0.95,
        backgroundColor: '#0a0a0a',
        pixelRatio: 2,
      });

      const link = document.createElement('a');
      link.download = 'my-ai-tool-stack.png';
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Export failed', err);
      alert('Could not export image. You can screenshot the card instead.');
    }
    setIsExporting(false);
  };

  // Helper to switch to directory and reset quiz if needed
  const goToDirectory = () => {
    setActiveTab('directory');
    // If they were in the middle of quiz, we leave it — they can come back
  };

  const goToQuiz = () => {
    setActiveTab('quiz');
  };

  // === RENDER ===
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white relative overflow-x-hidden">
      {/* Animated machine / deep space ASCII background */}
      <MachineBackground />

      {/* Subtle machine viewport vignette */}
      <div className="fixed inset-0 z-10 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_58%,rgba(0,0,0,0.42)_93%)]" />

      {/* === TOP NAV / TABS — System terminal feel */}
      <div className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0a0a]/90 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="text-amber-400 font-semibold tracking-[-0.5px] flex items-center gap-2">
              <span>noCode Human</span>
              <span className="text-[10px] font-mono text-amber-400/60">v1.4</span>
            </div>
            <div className="text-[10px] px-2 py-px rounded bg-white/5 text-white/40 font-mono tracking-[1px] border border-white/10">CORE</div>
          </div>

          <div className="flex items-center bg-black/40 rounded-full p-1 border border-white/10 shadow-inner">
            <button
              onClick={goToQuiz}
              className={`px-6 py-1.5 rounded-full text-sm font-medium transition-all ${activeTab === 'quiz' 
                ? 'bg-white text-black shadow' 
                : 'text-white/60 hover:text-white hover:bg-white/5'}`}
            >
              QUIZ
            </button>
            <button
              onClick={goToDirectory}
              className={`px-6 py-1.5 rounded-full text-sm font-medium transition-all ${activeTab === 'directory' 
                ? 'bg-white text-black shadow' 
                : 'text-white/60 hover:text-white hover:bg-white/5'}`}
            >
              DIRECTORY
            </button>
          </div>

          <div className="hidden md:flex items-center gap-2 text-[10px] text-white/35 font-mono tracking-[1px]">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            CORE — STABLE
          </div>
        </div>
      </div>

      {/* === QUIZ TAB === */}
      {activeTab === 'quiz' && (
        <>
          {/* START SCREEN (inside Quiz tab) */}
          {step === 'start' && (
            <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-6 pt-8 relative z-20">
              <div className="max-w-2xl text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 text-xs tracking-[2px] mb-8 border border-white/10">
                  noCode Human
                </div>

                <h1 className="text-6xl md:text-7xl font-semibold tracking-tighter leading-none mb-6">
                  Stop guessing.<br />Find the right<br />AI tools for you.
                </h1>

                <p className="text-xl text-white/70 max-w-md mx-auto mb-10">
                  60-second quiz. Curated recommendations.<br />No sponsored bullshit.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    onClick={() => setStep('quiz')}
                    className="group inline-flex items-center justify-center gap-3 bg-white text-black px-8 py-4 rounded-2xl text-lg font-medium hover:bg-white/90 transition-all active:scale-[0.985]"
                  >
                    Start the quiz
                    <ArrowRight className="group-hover:translate-x-0.5 transition" size={20} />
                  </button>
                  <button
                    onClick={goToDirectory}
                    className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl text-lg font-medium border border-white/20 hover:bg-white/5 transition-all"
                  >
                    Browse the directory
                  </button>
                </div>

                <p className="text-xs text-white/40 mt-8">
                  Built for vibe coders who actually ship
                </p>
              </div>
            </div>
          )}

          {/* QUIZ SCREEN */}
          {step === 'quiz' && (
            <div className="min-h-[calc(100vh-4rem)] text-white px-6 py-12 relative z-20">
              <div className="max-w-2xl mx-auto">
                <div className="mb-10">
                  <div className="flex justify-between text-xs text-white/50 mb-2 tracking-widest">
                    <div>QUESTION {currentQuestion + 1} OF 4</div>
                    <div>{Math.round(progress)}%</div>
                  </div>
                  <div className="h-px bg-white/10 w-full">
                    <div className="h-px bg-white transition-all" style={{ width: `${progress}%` }} />
                  </div>
                </div>

                <h2 className="text-4xl font-semibold tracking-tighter mb-10 leading-tight">
                  {questions[currentQuestion].question}
                </h2>

                <div className="space-y-3">
                  {questions[currentQuestion].options.map((option) => {
                    const selected = answers[questions[currentQuestion].id as keyof Answers];
                    return (
                      <button
                        key={option}
                        onClick={() => handleAnswer(questions[currentQuestion].id, option)}
                        className={`w-full text-left px-6 py-5 rounded-2xl border transition-all flex items-center justify-between group
                          ${selected === option 
                            ? 'bg-white/10 border-white/60' 
                            : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/30'
                          }`}
                      >
                        <span className="text-lg">{option}</span>
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition
                          ${selected === option ? 'border-white bg-white' : 'border-white/30 group-hover:border-white/60'}`}>
                          {selected === option && <Check size={12} className="text-black" />}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-8 flex items-center gap-4">
                  {currentQuestion > 0 && (
                    <button 
                      onClick={handleGoBack} 
                      className="text-sm text-white/60 hover:text-white flex items-center gap-2 transition"
                    >
                      ← Back
                    </button>
                  )}
                  <button 
                    onClick={reset} 
                    className="text-sm text-white/50 hover:text-white/70 flex items-center gap-2"
                  >
                    <RefreshCw size={14} /> Start over
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* RESULTS SCREEN */}
          {step === 'results' && (
            <div className="min-h-[calc(100vh-4rem)] text-white px-6 py-12 relative z-20">
              <div className="max-w-4xl mx-auto">
                <div className="flex items-center justify-between mb-10">
                  <div>
                    <div className="text-xs tracking-[3px] text-white/50 mb-1">YOUR RECOMMENDATIONS</div>
                    <div className="text-3xl font-semibold tracking-tight">Here’s what actually fits you</div>
                  </div>
                  <button 
                    onClick={reset}
                    className="flex items-center gap-2 text-sm px-5 py-2 rounded-xl border border-white/10 hover:bg-white/5 transition"
                  >
                    <RefreshCw size={16} /> Retake quiz
                  </button>
                </div>

                {/* Tool Cards */}
                <div className="grid md:grid-cols-3 gap-4 mb-12">
                  {recommendations.map((tool) => (
                    <div key={tool.id} className="bg-[#0f0f0f] border border-white/15 rounded-3xl p-6 flex flex-col shadow-2xl shadow-black/50 ring-1 ring-white/5 relative before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/15 before:to-transparent">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="text-2xl font-semibold tracking-tight">{tool.name}</div>
                          {tool.isNoCodeHuman && (
                            <div className="text-[10px] px-2 py-px rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">noCode Human</div>
                          )}
                        </div>
                        
                        <p className="text-white/80 leading-snug mb-5 text-[15px]">{tool.description}</p>

                        <div className="text-xs uppercase tracking-widest text-white/50 mb-1.5">WHY THIS FITS YOU</div>
                        <p className="text-sm text-white/90 leading-relaxed">{tool.vibeNote}</p>
                      </div>

                      <div className="mt-auto pt-5 border-t border-white/10 flex items-center gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="text-[10px] uppercase tracking-[1.5px] text-white/50 mb-0.5">FREE</div>
                          <div className="text-sm text-white/90 leading-snug line-clamp-2">
                            {shortenFreeDetails(tool.freeDetails)}
                          </div>
                        </div>
                        <a
                          href={tool.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white text-black hover:bg-white/90 active:scale-[0.96] transition"
                          aria-label={`Open ${tool.name}`}
                        >
                          <ArrowRight size={20} strokeWidth={2.75} />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Email Capture */}
                {!emailSubmitted ? (
                  <div className="bg-[#111] border border-white/10 rounded-3xl p-8 mb-12">
                    <div className="max-w-md">
                      <div className="font-semibold text-xl tracking-tight mb-2">Want these saved?</div>
                      <p className="text-white/70 mb-6">Get the results in your inbox + early access to new noCode Human tools.</p>
                      
                      <form onSubmit={handleEmailSubmit} className="flex gap-3">
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@domain.com"
                          className="flex-1 bg-black border border-white/20 focus:border-white/40 rounded-2xl px-5 py-3 text-white placeholder:text-white/40 outline-none"
                          required
                        />
                        <button 
                          type="submit"
                          className="px-8 rounded-2xl bg-white text-black font-medium whitespace-nowrap hover:bg-white/90 transition"
                        >
                          Save my stack
                        </button>
                      </form>
                    </div>
                  </div>
                ) : (
                  <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-3xl p-8 mb-12 text-emerald-400">
                    <div className="flex items-center gap-3">
                      <Check className="text-emerald-400" />
                      <div>
                        <div className="font-medium">Saved. Check your email shortly.</div>
                        <div className="text-sm text-emerald-400/70">We'll only message you when something genuinely good drops.</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Share Card — Centered + Animated for maximum shareability */}
                <div className="mb-6 flex flex-col items-center">
                  <div className="text-center mb-4">
                    <div className="text-xs tracking-[2px] text-white/50 mb-1">SHARE YOUR STACK</div>
                    <div className="text-lg font-medium tracking-tight">Post this on X</div>
                  </div>

                  {/* The actual shareable card */}
                  <div 
                    id="share-card"
                    className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-9 md:p-10 max-w-[620px] w-full relative overflow-hidden shadow-2xl share-card-enter"
                  >
                    <div className="text-amber-400 text-xs tracking-[3px] mb-3">noCode Human</div>
                    
                    <div className="text-[26px] md:text-[30px] leading-tight font-semibold tracking-tighter mb-8 text-balance">
                      For my {getUseCaseLabel()}<br />I am using {getToolNames()}.
                    </div>

                    <div className="text-white/60 text-sm mb-8">
                      Find out your tool stack → <span className="text-white/90">nocodehuman.ai/tool-recommender</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-white/50">
                      <div className="h-px flex-1 bg-white/10" />
                      BUILT FOR PEOPLE WHO ACTUALLY SHIP
                      <div className="h-px flex-1 bg-white/10" />
                    </div>
                  </div>

                  <button
                    onClick={exportShareCard}
                    disabled={isExporting}
                    className="mt-4 inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl border border-white/15 hover:bg-white/5 text-sm font-medium disabled:opacity-50 transition active:scale-[0.985]"
                  >
                    <Download size={16} />
                    {isExporting ? 'Creating your image...' : 'Download image for X'}
                  </button>

                  <p className="text-center text-xs text-white/40 mt-3">
                    Looks great on X • Attach the PNG to your post
                  </p>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* === DIRECTORY TAB === */}
      {activeTab === 'directory' && (
        <div className="max-w-6xl mx-auto px-6 py-10 relative z-20">
          {/* Directory Header */}
          <div className="mb-8">
            <div className="flex items-end justify-between mb-3">
              <div>
                <div className="text-xs tracking-[3px] text-white/50 mb-1">CURATED • NO SPONSORED BULLSHIT</div>
                <h1 className="text-4xl font-semibold tracking-tighter">Free AI Tools Directory</h1>
              </div>
              <div className="text-sm text-white/50 hidden md:block">
                {filteredDirectoryTools.length} tools • vetted for vibe coders
              </div>
            </div>
            <p className="text-white/70 max-w-2xl">
              The best genuinely free (or strong free-tier) AI tools that actually move the needle. 
              We cut through the noise so you don't have to.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tools, use cases, or vibes..."
                className="w-full bg-[#111] border border-white/10 focus:border-white/30 rounded-2xl pl-11 pr-4 py-3 text-sm placeholder:text-white/40 outline-none"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white">
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Sort */}
            <select 
              value={sortMode} 
              onChange={(e) => setSortMode(e.target.value as any)}
              className="bg-[#111] border border-white/10 rounded-2xl px-4 py-3 text-sm outline-none cursor-pointer"
            >
              <option value="obscurity">Most Hidden First</option>
              <option value="name">A → Z</option>
              <option value="category">By Category</option>
            </select>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm border transition-all ${
                  selectedCategory === cat 
                    ? 'bg-white text-black border-white' 
                    : 'bg-white/5 border-white/10 hover:bg-white/10 text-white/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Results count */}
          <div className="text-xs text-white/50 mb-4 px-1">
            Showing {filteredDirectoryTools.length} of {allDirectoryTools.length} tools
            {selectedCategory !== 'All' && ` in ${selectedCategory}`}
          </div>

          {/* Directory Grid */}
          {filteredDirectoryTools.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 pb-20">
              {filteredDirectoryTools.map((tool) => (
                <div key={tool.id} className="bg-[#0f0f0f] border border-white/15 rounded-3xl p-6 flex flex-col group shadow-2xl shadow-black/50 ring-1 ring-white/5 relative before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/15 before:to-transparent">
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="text-xl font-semibold tracking-tight leading-tight">{tool.name}</div>
                      <div className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/50 border border-white/10 shrink-0 mt-1">
                        {tool.obscurity}%
                      </div>
                    </div>

                    <p className="text-white/80 text-[15px] leading-snug mb-4">{tool.description}</p>

                    <div className="text-xs uppercase tracking-widest text-white/50 mb-1.5">FREE DETAILS</div>
                    <p className="text-sm text-white/90 mb-4">{tool.freeDetails}</p>

                    <div className="text-xs uppercase tracking-widest text-white/50 mb-1.5">WHY IT SLAPS</div>
                    <p className="text-sm text-white/80 leading-relaxed">{tool.vibeNote}</p>
                  </div>

                  <div className="mt-6 pt-6 border-t border-white/10 flex items-center gap-2">
                    <a 
                      href={tool.link} 
                      target="_blank" 
                      className="flex-1 inline-flex items-center justify-center gap-2 text-sm px-5 py-2.5 rounded-2xl bg-white text-black font-medium hover:bg-white/90 active:scale-[0.985] transition"
                    >
                      Open tool <ExternalLink size={15} />
                    </a>
                    <button 
                      onClick={() => copyLink(tool)}
                      className="px-4 py-2.5 rounded-2xl border border-white/10 hover:bg-white/5 text-white/80 hover:text-white transition"
                      title="Copy link"
                    >
                      {copiedId === tool.id ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 border border-white/10 rounded-3xl bg-[#111]">
              <div className="text-white/50 mb-2">No tools match your filters</div>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }} 
                className="text-sm text-white/70 hover:text-white underline"
              >
                Clear all filters
              </button>
            </div>
          )}

          {/* Footer note */}
          <div className="mt-8 text-center text-xs text-white/40">
            This list is hand-curated. We test every tool. Want us to add one? DM @rachelnocode on X.
          </div>
        </div>
      )}
    </div>
  );
}

