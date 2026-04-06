"use client";

import { useState, useEffect } from "react";

const NAV_ITEMS = ["work", "research", "about", "contact"];

const PROJECTS = [
  {
    id: "flexa",
    tag: "Founder · 2025–present",
    name: "Flexa",
    tagline: "Crowdsourced robotics training data — iPhone + Apple Watch as sensors",
    description:
      "Building the data layer for robot manipulation. Flexa lets anyone capture manipulation demonstrations with hardware they already own (iPhone + Watch) and exports natively to LeRobot/HuggingFace format. Targeting physical AI labs that need diverse, high-quality training data at scale.",
    stack: ["Next.js", "Fly.io", "LeRobot", "CoreMotion", "Firebase"],
    links: [{ label: "GitHub", href: "https://github.com/ChristianNyamekye" }],
    highlight: true,
  },
  {
    id: "garb",
    tag: "Research · 2024–2025",
    name: "GARB",
    tagline: "Gaze-Aware Reading Aid for the Browser — ACM ETRA '26",
    description:
      "Chrome extension that uses Tobii eye-tracking to highlight the line you're reading, suppress distractions, and surface comprehension supports in real time. Published at ACM ETRA 2026. Designed a full service architecture with planned IRB user study measuring reading speed + comprehension.",
    stack: ["Chrome Extensions", "TypeScript", "Tobii SDK", "Node.js", "WebSockets"],
    links: [
      { label: "ACM Paper", href: "#" },
      { label: "GitHub", href: "https://github.com/ChristianNyamekye" },
    ],
    highlight: true,
  },
  {
    id: "spot",
    tag: "Systems · 2024",
    name: "Spot Voice Control",
    tagline: "Voice-commanded Boston Dynamics robot via Jetson + custom NLP pipeline",
    description:
      "End-to-end voice pipeline on Jetson Orin: VAD → Whisper ASR → intent parser → Boston Dynamics SDK dispatch. Built custom command grammar, latency optimization for sub-500ms end-to-end response, and safety envelope enforcement to prevent dangerous maneuvers.",
    stack: ["Jetson Orin", "Python", "Whisper", "BD SDK", "CUDA"],
    links: [],
    highlight: false,
  },
  {
    id: "echecai",
    tag: "Product · 2023",
    name: "EchecsAI",
    tagline: "Real-time Stockfish analysis overlay for chess.com and lichess",
    description:
      "Chess extension that streams Stockfish engine analysis with natural-language explanations of each move. Solved Vercel cold-start latency by migrating compute to GCP Cloud Functions. Active users during development gave feedback that improved move explanation quality.",
    stack: ["Chrome Extensions", "Stockfish", "GCP Functions", "TypeScript"],
    links: [{ label: "GitHub", href: "https://github.com/ChristianNyamekye" }],
    highlight: false,
  },
];

const SKILLS = [
  { category: "Systems", items: ["C/C++", "Embedded", "CUDA", "Jetson", "Boston Dynamics SDK"] },
  { category: "Full-Stack", items: ["TypeScript", "React/Next.js", "Node.js", "Firebase", "Fly.io"] },
  { category: "ML/AI", items: ["Whisper", "Stockfish", "LeRobot", "Inference pipelines", "CoreML"] },
  { category: "Hardware", items: ["EE circuits", "Sensors", "Tobii eye-tracking", "Apple Watch sensors"] },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState("work");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    NAV_ITEMS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText("christian.k.nyamekye.26@dartmouth.edu");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative z-10 min-h-screen">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 border-b border-[#1e1e1e] bg-[#0a0a0a]/80 backdrop-blur-sm">
        <span className="font-mono text-sm text-[#888888]">
          <span className="text-[#e8e8e8]">christian</span>.nyamekye
        </span>
        <div className="flex gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className={`text-sm font-mono transition-colors ${
                activeSection === item
                  ? "text-[#00ff88]"
                  : "text-[#555555] hover:text-[#888888]"
              }`}
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-40 pb-32 px-8 max-w-4xl mx-auto">
        <div className="mb-4 font-mono text-xs text-[#00ff88] tracking-widest uppercase">
          Dartmouth '26 · EE + CS
        </div>
        <h1 className="text-5xl font-light text-[#e8e8e8] leading-tight mb-6">
          Christian Nyamekye
        </h1>
        <p className="text-xl text-[#888888] max-w-2xl leading-relaxed mb-8">
          I build systems at the intersection of hardware and AI — from gaze-aware
          browser extensions to voice-controlled robots to robotics data platforms.
          Published researcher at{" "}
          <span className="text-[#e8e8e8]">ACM ETRA '26</span>. Co-founder of{" "}
          <span className="text-[#e8e8e8]">Flexa</span>.
        </p>
        <div className="flex gap-4 flex-wrap">
          <a
            href="#work"
            className="px-5 py-2.5 bg-[#00ff88] text-[#0a0a0a] text-sm font-medium rounded hover:bg-[#00dd77] transition-colors"
          >
            View work
          </a>
          <a
            href="https://github.com/ChristianNyamekye"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 border border-[#1e1e1e] text-[#888888] text-sm font-mono rounded hover:border-[#333333] hover:text-[#e8e8e8] transition-colors"
          >
            GitHub ↗
          </a>
          <a
            href="https://linkedin.com/in/christiannyamekye"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 border border-[#1e1e1e] text-[#888888] text-sm font-mono rounded hover:border-[#333333] hover:text-[#e8e8e8] transition-colors"
          >
            LinkedIn ↗
          </a>
        </div>

        {/* Quick stats */}
        <div className="mt-16 grid grid-cols-3 gap-6 max-w-xl">
          {[
            { n: "2026", label: "ACM ETRA paper" },
            { n: "3", label: "shipped products" },
            { n: "2", label: "majors (EE + CS)" },
          ].map((s) => (
            <div key={s.n} className="border border-[#1e1e1e] rounded p-4">
              <div className="text-2xl font-light text-[#00ff88]">{s.n}</div>
              <div className="text-xs text-[#555555] mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Work */}
      <section id="work" className="py-20 px-8 max-w-4xl mx-auto">
        <h2 className="font-mono text-xs text-[#555555] tracking-widest uppercase mb-12">
          // work
        </h2>
        <div className="space-y-8">
          {PROJECTS.map((p) => (
            <div
              key={p.id}
              className={`border rounded-lg p-6 transition-colors hover:border-[#333333] ${
                p.highlight
                  ? "border-[#1e1e1e] bg-[#111111]"
                  : "border-[#1a1a1a]"
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className="font-mono text-xs text-[#555555]">{p.tag}</span>
                  <h3 className="text-lg text-[#e8e8e8] font-medium mt-1">
                    {p.name}
                    {p.highlight && (
                      <span className="ml-2 text-xs font-mono text-[#00ff88] border border-[#00ff8844] rounded px-1.5 py-0.5">
                        featured
                      </span>
                    )}
                  </h3>
                  <p className="text-sm text-[#888888] mt-1">{p.tagline}</p>
                </div>
              </div>
              <p className="text-sm text-[#666666] leading-relaxed mb-4">
                {p.description}
              </p>
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex gap-2 flex-wrap">
                  {p.stack.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs text-[#555555] border border-[#1e1e1e] rounded px-2 py-0.5"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  {p.links.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-[#555555] hover:text-[#00ff88] transition-colors"
                    >
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Research */}
      <section id="research" className="py-20 px-8 max-w-4xl mx-auto">
        <h2 className="font-mono text-xs text-[#555555] tracking-widest uppercase mb-12">
          // research
        </h2>
        <div className="border border-[#1e1e1e] bg-[#111111] rounded-lg p-6">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 border border-[#00ff8844] bg-[#00ff8808] rounded flex items-center justify-center">
              <span className="text-[#00ff88] text-lg">📄</span>
            </div>
            <div>
              <span className="font-mono text-xs text-[#00ff88]">
                ACM ETRA 2026 · Published
              </span>
              <h3 className="text-base text-[#e8e8e8] font-medium mt-1">
                GARB: Gaze-Aware Reading Aid for the Browser
              </h3>
              <p className="text-sm text-[#666666] leading-relaxed mt-2">
                A real-time gaze-aware system built as a Chrome extension using
                Tobii SDK. Tracks eye position to highlight the current reading
                line, suppress peripheral distractions, and surface on-demand
                comprehension supports. Demonstrates that commodity eye-tracking
                hardware can meaningfully improve reading efficiency for
                attention-challenged users — validated through controlled user
                study.
              </p>
              <div className="mt-4 flex gap-4">
                <a
                  href="#"
                  className="text-xs font-mono text-[#555555] hover:text-[#00ff88] transition-colors"
                >
                  ACM Digital Library ↗
                </a>
                <a
                  href="https://github.com/ChristianNyamekye"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-[#555555] hover:text-[#00ff88] transition-colors"
                >
                  Code ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Skills grid */}
        <div className="mt-12 grid grid-cols-2 gap-4">
          {SKILLS.map((s) => (
            <div key={s.category} className="border border-[#1a1a1a] rounded p-4">
              <div className="font-mono text-xs text-[#555555] mb-3">
                {s.category}
              </div>
              <div className="flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs text-[#888888]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-8 max-w-4xl mx-auto">
        <h2 className="font-mono text-xs text-[#555555] tracking-widest uppercase mb-12">
          // about
        </h2>
        <div className="grid grid-cols-3 gap-8">
          <div className="col-span-2 space-y-4 text-[#888888] text-sm leading-relaxed">
            <p>
              I'm a double-major in Electrical Engineering and Computer Science at
              Dartmouth College ('26). I build things that sit at the boundary of
              hardware and software — systems with real sensors, real latency
              constraints, and real users.
            </p>
            <p>
              My background spans embedded systems (C/C++, Jetson, custom circuits),
              full-stack web (Next.js, Firebase, Fly.io), and ML inference pipelines.
              I've built a Chrome extension used in a published study, a voice-controlled
              Boston Dynamics robot, and a robotics data platform targeting physical AI labs.
            </p>
            <p>
              I'm Ghanaian. I care about technology that's genuinely useful globally —
              not just in SF. Flexa is designed to work with hardware people already own.
              GARB was designed to help attention-challenged readers everywhere, not just
              those with expensive assistive hardware setups.
            </p>
            <p>
              I'm moving to San Francisco in July 2026 for a full-time SWE role while
              continuing to build. Always interested in conversations about robotics,
              physical AI, and systems engineering.
            </p>
          </div>
          <div className="space-y-4">
            <div className="border border-[#1a1a1a] rounded p-4">
              <div className="font-mono text-xs text-[#555555] mb-2">education</div>
              <div className="text-sm text-[#888888]">Dartmouth College</div>
              <div className="text-xs text-[#555555]">B.E. EE + B.A. CS · '26</div>
            </div>
            <div className="border border-[#1a1a1a] rounded p-4">
              <div className="font-mono text-xs text-[#555555] mb-2">status</div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#00ff88] rounded-full animate-pulse" />
                <span className="text-sm text-[#888888]">Building Flexa</span>
              </div>
              <div className="text-xs text-[#555555] mt-1">SF SWE · Jul 2026</div>
            </div>
            <div className="border border-[#1a1a1a] rounded p-4">
              <div className="font-mono text-xs text-[#555555] mb-2">location</div>
              <div className="text-sm text-[#888888]">New Hampshire → SF</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-8 max-w-4xl mx-auto">
        <h2 className="font-mono text-xs text-[#555555] tracking-widest uppercase mb-12">
          // contact
        </h2>
        <div className="max-w-xl">
          <p className="text-[#888888] text-sm leading-relaxed mb-8">
            I'm interested in conversations about robotics, physical AI, embedded
            systems, and building companies. If you're at a lab working on
            manipulation data, or a company building robots that interact with the
            physical world — reach out.
          </p>
          <div className="space-y-3">
            <button
              onClick={copyEmail}
              className="flex items-center gap-3 text-sm font-mono text-[#888888] hover:text-[#e8e8e8] transition-colors group"
            >
              <span className="text-[#555555] group-hover:text-[#00ff88] transition-colors">
                →
              </span>
              christian.k.nyamekye.26@dartmouth.edu
              <span className="text-xs text-[#555555]">
                {copied ? "copied!" : "click to copy"}
              </span>
            </button>
            <a
              href="https://linkedin.com/in/christiannyamekye"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm font-mono text-[#888888] hover:text-[#e8e8e8] transition-colors group"
            >
              <span className="text-[#555555] group-hover:text-[#00ff88] transition-colors">
                →
              </span>
              linkedin.com/in/christiannyamekye ↗
            </a>
            <a
              href="https://github.com/ChristianNyamekye"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm font-mono text-[#888888] hover:text-[#e8e8e8] transition-colors group"
            >
              <span className="text-[#555555] group-hover:text-[#00ff88] transition-colors">
                →
              </span>
              github.com/ChristianNyamekye ↗
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-8 border-t border-[#1e1e1e] max-w-4xl mx-auto flex justify-between items-center">
        <span className="font-mono text-xs text-[#333333]">
          christiannyamekye.com
        </span>
        <span className="font-mono text-xs text-[#333333]">
          Dartmouth '26 · EE + CS
        </span>
      </footer>
    </div>
  );
}
