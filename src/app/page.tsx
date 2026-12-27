"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Mail,
  MapPin,
  ArrowUpRight,
  Phone,
  Trophy,
  ExternalLink,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { RetroGrid } from "@/components/ui/retro-grid";
import { KineticText } from "@/components/ui/kinetic-text";
import { Marquee } from "@/components/ui/marquee";
import {
  ChevronMark,
  FlowerAsterisk,
  Globe,
  StarSmiley,
} from "@/components/ui/deco-icons";
import { BuyMeCoffee } from "@/components/ui/buy-me-coffee";

type Project = {
  title: string;
  description: string;
  tags: string[];
  year: string;
  subtitle: string;
  image: string;
  imageFit?: "cover" | "contain";
  badge?: string;
  link?: string;
  github?: string;
  repos?: { href: string; label: string }[];
};

const projects: Project[] = [
  {
    title: "Predicta",
    description:
      "Live traffic map for Antananarivo. A React map streams current congestion, and each road is colored by the speed of the vehicles on it. A Java API on one AWS Lambda decodes Mapbox vector tiles into road-level GeoJSON on the fly, and the service stores no traffic history. A key-gated API gives developers direct access to the traffic data.",
    tags: ["Next.js", "React", "Spring Boot", "AWS Lambda", "Mapbox"],
    year: "2026",
    subtitle: "Traffic platform / Yuta Corp",
    image: "/projects/predicta.png",
    link: "https://predicta-ui.vercel.app/",
    repos: [
      { href: "https://github.com/yuta-corp/predicta-ui", label: "Frontend" },
      { href: "https://github.com/Tiavina-Andriamamivony/predictaapi", label: "Traffic API" },
    ],
  },
  {
    title: "LAZA",
    description:
      "Anonymous whistleblowing platform for corruption reports in Madagascar. A four-step form collects facts and evidence, reports pass a moderation review before publication, and verified reports appear in a public feed as shareable cards. The browser hashes the national ID with a one-time server salt and computes a SHA-256 hash for every evidence file. The server recomputes each hash and rejects mismatches. The stack is Next.js 16, Prisma 7, PostgreSQL and Web Crypto.",
    tags: ["Next.js 16", "Prisma 7", "PostgreSQL", "Web Crypto", "TypeScript"],
    year: "2026",
    subtitle: "Civic platform / Yuta Corp",
    image: "/projects/laza.png",
    link: "https://laza-eosin.vercel.app/",
    github: "https://github.com/yuta-corp/LAZA",
  },
  {
    title: "Mindra",
    description:
      "AI tutor from Yuta Corp. Learners set the level, language, tone and pace, and the platform pairs the tutor with a marketplace of verified human mentors. The learning profile is a deterministic score over 60 items across 8 dimensions, not a model guess. Answers render through OpenUI, retrieval runs on pgvector, conversations are encrypted at rest with AES-256-GCM, and each AI call is metered per day. The stack is Next.js 16, Prisma 7 and Clerk.",
    tags: ["Next.js 16", "Prisma 7", "Clerk", "pgvector", "OpenUI"],
    year: "2026",
    subtitle: "AI tutor / Yuta Corp",
    image: "/projects/mindra.png",
    link: "https://mindra-khaki.vercel.app/",
  },
  {
    title: "Tech Gate",
    description:
      "French-language coding course platform in the shape of W3Schools. It serves 17 courses, 2,943 lessons and 4,219 runnable examples from a versioned JSON catalogue, with no database reads on the course path. A CodeMirror editor runs examples with live preview, and accounts store progress, favourites and profile data. The stack is Next.js 16, Prisma 7, Better Auth with Google and GitHub sign-in, and Neon.",
    tags: ["Next.js 16", "Prisma 7", "Better Auth", "Neon", "CodeMirror"],
    year: "2026",
    subtitle: "Learning platform / Yuta Corp",
    image: "/projects/tech-gate.png",
    link: "https://tech-gate-mu.vercel.app/",
  },
  {
    title: "Lou",
    description:
      "Governance layer for AI coding agents. The CLI turns a ticket into a gated sequence: understand, plan, human approval, test design, failing tests, implementation, review, second approval and pull request. Each agent role has its own permissions. A policy engine returns allow, deny or ask human with fail-closed defaults, and every run writes a JSONL audit log. The repository has 749 tests, uses the MIT licence and is developed by its own orchestrator. Run 80 opened PR #91.",
    tags: ["TypeScript", "CLI", "Agentic AI", "TDD", "JSONL"],
    year: "2026",
    subtitle: "Open source / MIT",
    image: "/projects/lou.png",
    imageFit: "contain",
    github: "https://github.com/Tiavina-Andriamamivony/lou-agents-orchestrator",
  },
  {
    title: "Jarvis",
    description:
      "Voice control for the coding agents already installed on your machine: Claude Code, OpenCode, Gemini CLI and Codex CLI. Local voice activity detection decides when a sentence ends, streaming speech stops on barge-in, and a permission panel never answers on the human's behalf. Capture and credentials stay local. Speech-to-text and speech synthesis use ElevenLabs only while you speak. It runs on Python 3.11 with 291 tests, strict mypy and the MIT licence.",
    tags: ["Python", "Voice", "Agentic AI", "ElevenLabs", "CLI"],
    year: "2026",
    subtitle: "Open source / MIT",
    image: "/projects/jarvis.png",
    imageFit: "contain",
    github: "https://github.com/Tiavina-Andriamamivony/jarvis",
  },
  {
    title: "AI Slaves",
    description:
      "Internal AI platform for Yuta Corp. One supervisor coordinates specialist agents over a shared company context, so teams stop paying for separate AI subscriptions. PostgreSQL with Prisma stores runs and messages, and NVIDIA NIM serves the model layer. The basic chat milestone is the current branch.",
    tags: ["Next.js 16", "Prisma", "NVIDIA NIM", "TypeScript"],
    year: "2026",
    subtitle: "Internal AI platform / Yuta Corp",
    image: "/projects/ai-slaves.png",
    link: "https://ai-slaves.vercel.app/",
    github: "https://github.com/yuta-corp/ai-slaves",
  },
  {
    title: "UnFaked",
    description:
      "Misinformation detection for images and claims. The app runs on-device image analysis with TensorFlow and COCO to flag manipulated media, and calls the Google Fact Check API for live claim verification. The full flow from image capture to verdict shipped during one hackathon. UnFaked took 2nd place at DevFest Hackathon 2025.",
    tags: ["Next.js", "TensorFlow", "Computer Vision", "Fact Check API"],
    year: "2025",
    subtitle: "Hackathon project",
    image: "/projects/unfaked.png",
    badge: "2nd place, DevFest 2025",
    link: "https://un-faked-preprod.vercel.app/",
    github: "https://github.com/Tiavina-Andriamamivony/UnFaked",
  },
];

const ticker = [
  "Java",
  "Spring Boot",
  "PostgreSQL",
  "TypeScript",
  "Next.js",
  "React",
  "Python",
  "Docker",
  "AWS",
  "Prisma",
  "Test-driven development",
  "Continuous integration",
  "Claude Code",
  "OpenCode",
  "Codex",
  "Gemini CLI",
  "pgvector",
  "OpenUI",
];

const capabilities = [
  {
    label: "Backend APIs",
    body: "Java and Spring Boot services, REST contracts, PostgreSQL schemas and migrations.",
  },
  {
    label: "Web applications",
    body: "React and Next.js interfaces in TypeScript, from data-heavy dashboards to public products.",
  },
  {
    label: "AI systems",
    body: "Retrieval on pgvector, OpenUI answer rendering, voice layers and coding agents under tests and review.",
  },
  {
    label: "Delivery",
    body: "Test-driven development, continuous integration, Docker, AWS and git workflows that hold in production.",
  },
];

const workflowSteps = [
  {
    head: "Plan before edits",
    body: "I give the planner the ticket and the repository. It reads the relevant files and proposes a plan. No code changes until I approve.",
  },
  {
    head: "Tests before implementation",
    body: "A test designer writes the acceptance cases. A test writer commits them as failing tests before any implementation exists.",
  },
  {
    head: "Bounded implementation",
    body: "The developer agent implements one step at a time inside a Git worktree. Commands stay inside the workspace root. A run stops after 256 steps, 5 iterations on one task or 2 stalled attempts.",
  },
  {
    head: "Policy and review",
    body: "The policy engine checks every command and returns allow, deny or ask human. Destructive patterns such as force pushes or mass deletes are denied by default. A reviewer agent reads the diff and returns approved or changes.",
  },
  {
    head: "Audit and merge",
    body: "Lou writes each run to a JSONL log with 16 event types. I read the final diff, approve the pull request, and the branch merges after continuous integration passes.",
  },
];

const workflowEvidence = [
  {
    label: "Mindra repository",
    body: "The AGENTS.md file is 1,133 lines long. The repository runs 10 subagents with separate tool permissions and 21 workflow skills. Its CI command checks formatting, runs ESLint with zero warnings, runs a NASA Power of Ten lint pass, type checks, runs tests with an 80% coverage floor, builds the app and runs a strict audit.",
  },
  {
    label: "Tolotanana repository",
    body: "A ticket becomes a branch and a pair of test-first commits, then a pull request with Closes #. GitHub Actions starts a PostgreSQL 18 service and runs type checking, lint, format check, tests and build. Branches flow from feature to dev, then preprod, then prod.",
  },
  {
    label: "Lou run log",
    body: "A real run, lou run 80, opened PR #91 on 4 December 2026. Its audit log in .lou/runs holds 176 events from that single ticket.",
  },
];

const skills = {
  Languages: ["Java", "TypeScript", "JavaScript", "SQL", "Python"],
  Backend: ["Spring Boot", "Node.js", "Express.js", "REST APIs", "OpenAPI"],
  Frontend: ["React", "Next.js", "Tailwind CSS", "shadcn/ui"],
  Data: ["PostgreSQL", "JPA / Hibernate", "Flyway", "Prisma", "pgvector"],
  Delivery: ["TDD", "CI/CD", "Docker", "AWS", "Linux", "Git"],
  "AI and vision": ["TensorFlow", "Computer vision", "Ollama", "ElevenLabs"],
  "AI coding": ["Claude Code", "OpenCode", "Codex", "Gemini CLI", "Freebuff"],
};

type Experience = {
  role: string;
  company: string;
  period: string;
  stack: string;
  link?: string;
  notes: { head: string; body: string }[];
};

const experience: Experience[] = [
  {
    role: "Founder and software engineer",
    company: "Yuta Corp",
    link: "https://yuta-corp-mg.vercel.app/",
    period: "2026 to present",
    stack: "Next.js / React Native / Spring Boot / PostgreSQL / AWS",
    notes: [
      {
        head: "The studio",
        body: "I founded Yuta Corp to build and operate products I own. The studio ships web and mobile apps in React, Next.js and React Native, with Spring Boot services on AWS. Predicta and LAZA are the current products.",
      },
      {
        head: "Revenue",
        body: "Client work funds product development. Predicta includes a key-gated traffic API for developers. Contract projects cover the studio costs while the products find customers.",
      },
    ],
  },
  {
    role: "Backend developer, apprenticeship",
    company: "Numer Madagascar",
    link: "https://www.numer.tech/",
    period: "September 2025 to April 2026",
    stack: "Java / Spring Boot / PostgreSQL / AWS / Docker",
    notes: [
      {
        head: "Payment reconciliation",
        body: "The payment platform runs a daily job that reconciles mobile money transactions against tuition records. A failed job lost that day's data permanently. I built an idempotent recovery endpoint that reruns the verification pipeline for any chosen date with atomic upserts, and removed the manual workaround the team used before.",
      },
      {
        head: "Tuition verification",
        body: "I moved tuition payment verification from the institution's information system to the payment platform. I generated a typed client from the contract-first specification, wrote a mapping layer between the two systems, and triggered verification when a payment lands so the student's fee status follows the real payment state.",
      },
      {
        head: "Shipping practice",
        body: "The codebase ran on test-driven development with coverage targets, a continuous integration pipeline, Docker and structured code review. Services had one responsibility each, errors were handled at the boundary, and production errors went to a real-time monitoring platform.",
      },
    ],
  },
  {
    role: "Full-stack developer, consultant",
    company: "MA-ERI Consulting",
    link: "https://ma-eri.vercel.app/",
    period: "March 2025 to present",
    stack: "Next.js / Resend / Make / Vercel",
    notes: [
      {
        head: "Company site and lead workflow",
        body: "I built and deployed the company website with Google indexing, and connected Resend to automate quotation requests.",
      },
      {
        head: "Internal tools",
        body: "I built an admin invoicing module that tracks 69 client accounts and a cold-prospecting automation in Make.",
      },
    ],
  },
];

const achievements = [
  {
    title: "Best team in Madagascar",
    event: "picoCTF 2026, Carnegie Mellon University Africa",
    href: "/madagascar-best-team.pdf",
    featured: true,
  },
  {
    title: "2nd place, DevFest Hackathon 2025",
    event: "UnFaked, misinformation detection, Google Developer Group",
  },
  {
    title: "2nd place, HEI Hackathon",
    event: "Skill AI, AI learning platform, solo build",
  },
];

const education = [
  {
    school: "HEI Madagascar",
    detail: "Licence 3, Software Ecosystem",
    years: "2025 to 2027",
    current: true,
    sub: "Graduating June 2027",
  },
  {
    school: "HEI Madagascar",
    detail: "Licence 2, Software Ecosystem",
    years: "2024 to 2025",
  },
  {
    school: "HEI Madagascar",
    detail: "Licence 1, Computer Science",
    years: "2023 to 2024",
  },
];

const books = [
  { title: "Inferno", author: "Dan Brown", cover: "/books/inferno.jpg" },
  { title: "Anges et démons", author: "Dan Brown", cover: "/books/anges-et-demons.jpg" },
  { title: "La proie des ombres", author: "John Connolly", cover: "/books/la-proie-des-ombres.jpg" },
  { title: "L'Ange noir", author: "John Connolly", cover: "/books/lange-noir.jpg" },
  { title: "Sous l'emprise des ombres", author: "John Connolly", cover: "/books/sous-lemprise-des-ombres.jpg" },
];

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Agentic", href: "#agentic" },
  { label: "Workflow", href: "#workflow" },
  { label: "Beyond", href: "#beyond" },
  { label: "Résumé", href: "/tiavina_resume.pdf" },
];

const agenticProducts: {
  name: string;
  tag: string;
  body: string;
  metric: string;
  href: string;
  link?: string;
}[] = [
  {
    name: "Lou",
    tag: "Open source orchestrator",
    body: "Five agent roles with separate permissions, a policy engine that defaults to deny or ask human, and a JSONL audit log for every run. The repository has 749 tests and develops itself: run 80 opened PR #91.",
    metric: "749 tests / MIT licence",
    href: "https://github.com/Tiavina-Andriamamivony/lou-agents-orchestrator",
  },
  {
    name: "Jarvis",
    tag: "Voice layer for coding agents",
    body: "One voice interface for Claude Code, OpenCode, Gemini CLI and Codex CLI. Local voice activity detection, streaming speech with barge-in, and a permission panel that never answers on the human's behalf.",
    metric: "291 tests / strict mypy",
    href: "https://github.com/Tiavina-Andriamamivony/jarvis",
  },
  {
    name: "AI Slaves",
    tag: "Internal agent platform",
    body: "A supervisor coordinates specialist agents over one shared company context. PostgreSQL with Prisma stores runs and messages, and NVIDIA NIM serves the model layer.",
    metric: "Active internal build",
    link: "https://ai-slaves.vercel.app/",
    href: "https://github.com/yuta-corp/ai-slaves",
  },
];

const agenticStats = [
  { value: "10", label: "subagents with restricted tools in the Mindra repository" },
  { value: "21", label: "workflow skills installed for agent tasks" },
  { value: "256", label: "maximum steps in one Lou run" },
  { value: "80%", label: "minimum test coverage in Mindra continuous integration" },
];

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", closeOnDesktop);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", closeOnDesktop);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <nav className="nav-glass fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2.5">
            <ChevronMark className="h-4 w-auto text-accent" />
            <span className="font-mono text-xs font-medium tracking-widest">T.ANDRIAMAMIVONY</span>
          </a>

          <div className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="nav-link font-mono text-[11px] uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface/60 text-foreground transition-colors hover:border-accent/40 hover:text-accent md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <div id="mobile-menu" className="border-b border-border bg-background shadow-lg md:hidden">
            <div className="mx-auto max-w-6xl px-6 py-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="nav-link block border-b border-border/60 py-3.5 font-mono text-sm uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground last:border-b-0"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="hero-vignette dotgrid relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24">
        <RetroGrid
          className="!absolute inset-0 z-0 [mask-image:linear-gradient(to_top,black_10%,transparent_75%)]"
          angle={72}
          cellSize={52}
          opacity={0.5}
          darkLineColor="#8f240d"
          lightLineColor="#8f240d"
        />

        <div className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center">
          <div className="animate-fade-up mb-8 flex items-center gap-3 rounded-full border border-border bg-surface/60 px-4 py-1.5 backdrop-blur" style={{ animationDelay: "0s" }}>
            <Image src="/tava.png" alt="Tiavintsoa Andriamamivony" width={28} height={28} className="h-7 w-7 rounded-full object-cover" priority />
            <span className="font-mono text-xs tracking-wide text-muted-foreground">
              Antananarivo, Madagascar / available for work
            </span>
          </div>

          <div className="animate-fade-up mb-8" style={{ animationDelay: "0.08s" }}>
            <Image
              src="/titi.png"
              alt="Tiavintsoa Andriamamivony"
              width={200}
              height={200}
              className="mx-auto h-44 w-44 rounded-2xl object-cover shadow-lg ring-2 ring-accent/10 sm:h-52 sm:w-52"
              priority
            />
          </div>

          <p className="animate-fade-up mono-label mb-6" style={{ animationDelay: "0.1s" }}>
            Backend engineer / full-stack / AI integration
          </p>

          <KineticText
            as="h1"
            text="Tiavintsoa"
            className="animate-fade-up justify-center text-6xl font-display font-medium leading-[0.92] tracking-tight sm:text-8xl"
            style={{ animationDelay: "0.18s" }}
          />
          <h1 className="animate-fade-up -mt-1 font-serif text-[2.7rem] italic leading-none text-muted-foreground sm:text-8xl" style={{ animationDelay: "0.24s" }}>
            Andriamamivony
          </h1>

          <p className="animate-fade-up mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground" style={{ animationDelay: "0.4s" }}>
            I build production software from database to interface in Java, TypeScript and Next.js. I run coding agents every day with tests, policy and review gates, and I build the tools that keep each run auditable.
          </p>

          <div className="animate-fade-up mt-8 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "0.5s" }}>
            <a href="/madagascar-best-team.pdf" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 rounded-md border border-accent/40 bg-accent-soft px-4 py-1.5 font-mono text-xs text-accent transition-colors hover:bg-accent/15">
              <Trophy className="h-3.5 w-3.5" />
              Best team in Madagascar, picoCTF 2026
              <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <span className="inline-flex items-center gap-2 rounded-md border border-border bg-surface/60 px-4 py-1.5 font-mono text-xs text-muted-foreground">
              <Trophy className="h-3.5 w-3.5" />
              2nd place at two hackathons
            </span>
          </div>

          <div className="animate-fade-up mt-9 flex items-center gap-4" style={{ animationDelay: "0.6s" }}>
            <a href="mailto:tiavina.andriamamivony.pro@gmail.com" className="inline-flex h-11 items-center gap-2 rounded-md bg-accent px-6 text-sm font-medium text-background transition-transform hover:scale-[1.03]">
              <Mail className="h-4 w-4" />
              Get in touch
            </a>
            <a href="#work" className="inline-flex h-11 items-center gap-2 rounded-md border border-border px-6 text-sm font-medium transition-colors hover:border-accent/40 hover:text-accent">
              See the work
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <a href="#work" className="absolute bottom-8 z-10 animate-bounce text-muted-foreground/60" aria-label="Scroll to selected work">
          <ChevronDown className="h-5 w-5" />
        </a>
      </section>

      {/* Ticker */}
      <div className="relative border-y border-border bg-surface/50 py-4">
        <Marquee className="[--duration:42s]" pauseOnHover>
          {ticker.map((t) => (
            <span key={t} className="mx-4 flex items-center gap-4 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              {t} <span className="text-accent/60">/</span>
            </span>
          ))}
        </Marquee>
      </div>

      {/* Intro + location, brick red */}
      <section id="about" className="section-red relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 py-24 lg:grid-cols-[1.4fr_0.9fr] lg:py-32">
          <div>
            <p className="mono-label mb-6">§ 01 / About</p>
            <h2 className="mb-8 font-serif text-5xl leading-[1.02] tracking-tight sm:text-6xl">
              Hi, I&apos;m <span className="italic">Tiavina</span>.
            </h2>
            <div className="max-w-2xl space-y-5 text-base leading-[1.8] text-muted-foreground">
              <p>
                I&apos;m a software engineer from Antananarivo. I studied computer science at HEI and started{" "}
                <a
                  href="https://yuta-corp-mg.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline decoration-current/40 underline-offset-4 transition-colors hover:decoration-current"
                >
                  Yuta Corp
                </a>{" "}
                to ship products from the first commit to production.
              </p>
              <p>
                Most of my work is backend systems: Java and Spring Boot services, PostgreSQL schemas, payment pipelines and APIs that reconcile money correctly. I also build the interfaces around them in React and Next.js, because a backend only matters when people can act on it.
              </p>
              <p>
                Most of my current output ships through AI coding agents. I set the limits around them: tests first, typed contracts, review gates and audit logs. I use that workflow on every project below, and Lou and Jarvis automate parts of it.
              </p>
            </div>
          </div>

          <div>
            <p className="script -rotate-2 text-3xl">what i do</p>
            <ul className="mt-6 divide-y divide-border border-t border-border">
              {capabilities.map((item, i) => (
                <li key={item.label} className="grid grid-cols-[2rem_1fr] gap-3 py-5">
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl">{item.label}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Location */}
        <div id="location" className="border-t border-border">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-[1fr_auto_1fr]">
            <div>
              <p className="script rotate-[-2deg] text-3xl">location</p>
              <h3 className="mt-2 font-serif text-4xl leading-tight">Antananarivo, Madagascar</h3>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
                UTC+3. I work with teams across Europe, Africa and the Americas, and I overlap with European mornings.
              </p>
            </div>

            <div className="flex justify-center py-4">
              <figure className="tilt relative w-48 rotate-[-5deg] bg-[#ebedef] p-2.5 pb-10 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.55)] sm:w-56">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src="/titi.png"
                    alt="Tiavintsoa Andriamamivony in Antananarivo"
                    fill
                    sizes="224px"
                    className="object-cover object-[50%_18%]"
                  />
                </div>
                <figcaption className="script absolute bottom-2 left-0 right-0 text-center text-xl text-accent">
                  Antananarivo, 2026
                </figcaption>
              </figure>
            </div>

            <div className="lg:text-right">
              <p className="script rotate-2 text-3xl">work</p>
              <h3 className="mt-2 font-serif text-4xl leading-tight">Open to roles and contracts</h3>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground lg:ml-auto">
                Available for full-time engineering roles and selected contract projects. I work on backend systems, full-stack products and AI tooling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Selected work */}
      <section id="work" className="mx-auto max-w-6xl px-6 pb-24 pt-24 lg:pt-32">
        <div className="mb-6 flex items-end justify-between gap-6">
          <div className="flex items-end gap-5">
            <div className="flex items-center gap-3 text-accent">
              <FlowerAsterisk className="h-8 w-8" />
              <Globe className="h-8 w-8" />
              <StarSmiley className="h-8 w-8" />
            </div>
            <p className="mono-label hidden pb-2 sm:block">§ 02 / Selected work</p>
          </div>
          <p className="font-mono text-xs text-muted-foreground">
            {String(projects.length).padStart(2, "0")} projects, 2025 to 2026
          </p>
        </div>

        <h2 className="font-serif text-6xl font-medium leading-[0.95] tracking-tight sm:text-8xl">
          Selected <span className="italic text-accent">work</span>
        </h2>

        <div className="mt-8 flex flex-wrap items-center gap-x-2 border-y border-border py-4 font-mono text-[11px] uppercase tracking-widest text-muted-foreground sm:gap-x-3">
          {projects.map((project, i) => (
            <span key={project.title} className="flex items-center gap-2 sm:gap-3">
              {String(i + 1).padStart(2, "0")}
              {i < projects.length - 1 && <span className="text-accent/50">/</span>}
            </span>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <article
              key={project.title}
              className="project-card group flex flex-col overflow-hidden rounded-xl border border-border bg-surface"
            >
              <div
                className={`relative aspect-[16/10] overflow-hidden ${
                  project.imageFit === "contain" ? "bg-[#161616]" : "bg-muted"
                }`}
              >
                <Image
                  src={project.image}
                  alt={`${project.title} interface`}
                  fill
                  sizes="(max-width: 640px) 100vw, 560px"
                  className={
                    project.imageFit === "contain"
                      ? "object-contain"
                      : "object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  }
                />
                {project.badge ? (
                  <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-md border border-accent/40 bg-background/85 px-2.5 py-1 font-mono text-[11px] text-accent backdrop-blur">
                    <Trophy className="h-3 w-3" />
                    {project.badge}
                  </span>
                ) : null}
                <span className="absolute right-4 top-4 rounded-md bg-background/80 px-2.5 py-1 font-mono text-[11px] text-muted-foreground backdrop-blur">
                  {project.year}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-baseline gap-3">
                  <span className="font-mono text-xs text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif text-3xl leading-none tracking-tight">{project.title}</h3>
                </div>
                <p className="mb-4 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  {project.subtitle}
                </p>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">{project.description}</p>

                <div className="mb-6 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag-pill">{tag}</span>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-4">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-foreground transition-colors hover:text-accent"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live site
                    </a>
                  )}
                  {(project.repos ??
                    (project.github
                      ? [{ href: project.github, label: "GitHub" }]
                      : [])
                  ).map((repo) => (
                    <a
                      key={repo.href}
                      href={repo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-muted-foreground transition-colors hover:text-accent"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      {repo.label}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Agentic development */}
      <section id="agentic" className="section-red border-t border-border/20">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
          <p className="mono-label mb-6">§ 03 / Agentic development</p>
          <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
            <h2 className="font-serif text-4xl leading-[1.05] tracking-tight sm:text-6xl">
              Coding agents do the typing. <span className="italic">Tests, policy and review</span> decide what ships.
            </h2>
            <p className="text-sm leading-[1.8] text-muted-foreground">
              I use Claude Code, OpenCode, Codex and Gemini CLI every day. Over the past year I built the tools I needed to make that work safe: a policy layer for agent runs, a voice layer for the terminal, and a custom agent setup for each codebase. Agents move fast, and every change still passes review, tests and a run log.
            </p>
          </div>

          <div className="mt-16 grid border-l border-t border-border md:grid-cols-3">
            {agenticProducts.map((product, i) => (
              <article
                key={product.name}
                className="flex flex-col border-b border-r border-border p-6 lg:p-7"
              >
                <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  {String(i + 1).padStart(2, "0")} / {product.tag}
                </span>
                <h3 className="mt-3 font-serif text-3xl">{product.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{product.body}</p>
                <p className="mt-5 font-mono text-[11px] uppercase tracking-widest">{product.metric}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                  {product.link && (
                    <a
                      href={product.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest underline decoration-current/40 underline-offset-4 transition-colors hover:decoration-current"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                      Live site
                    </a>
                  )}
                  <a
                    href={product.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest underline decoration-current/40 underline-offset-4 transition-colors hover:decoration-current"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    Repository
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 grid gap-8 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {agenticStats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-5xl font-semibold leading-none">{stat.value}</p>
                <p className="mt-2 max-w-[15rem] text-xs leading-relaxed text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily workflow */}
      <section id="workflow" className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div>
              <p className="mono-label mb-6">§ 04 / Daily workflow</p>
              <h2 className="font-serif text-4xl leading-[1.05] tracking-tight sm:text-6xl">
                How I use AI on a <span className="italic text-accent">normal working day</span>
              </h2>
            </div>
            <div>
              <p className="script -rotate-2 text-3xl text-accent">daily workflow</p>
              <p className="mt-3 max-w-lg text-sm leading-[1.8] text-muted-foreground">
                Every feature starts as a ticket and a failing test. Agents handle the fast parts, while policy checks, human approvals and a run log keep the result reviewable. I use the same loop in every repository I own.
              </p>
            </div>
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="mono-label mb-6">The loop</p>
              <ol className="border-t border-border">
                {workflowSteps.map((step, i) => (
                  <li key={step.head} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-border py-6">
                    <span className="font-display text-3xl font-semibold leading-none text-accent/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl">{step.head}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <p className="mono-label mb-6">What the repositories contain</p>
              <div className="space-y-4">
                {workflowEvidence.map((item) => (
                  <div key={item.label} className="rounded-xl border border-border bg-surface p-6">
                    <h3 className="font-mono text-[11px] uppercase tracking-widest text-accent">{item.label}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience, toolkit, recognition, education */}
      <section id="experience" className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:py-28">
          <div className="mb-14 flex items-end justify-between gap-6 border-b border-border pb-6">
            <div>
              <p className="mono-label mb-3">§ 05 / Experience</p>
              <h2 className="font-serif text-4xl leading-none tracking-tight sm:text-5xl">
                Where I&apos;ve <span className="italic text-accent">worked</span>
              </h2>
            </div>
            <p className="script hidden -rotate-2 text-2xl text-accent sm:block">since 2025</p>
          </div>

          <div className="space-y-14">
            {experience.map((exp) => (
              <div key={exp.company} className="grid gap-6 md:grid-cols-[1fr_2fr]">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-accent">{exp.period}</p>
                  <h3 className="mt-2 font-serif text-2xl leading-tight">{exp.role}</h3>
                  {exp.link ? (
                    <a
                      href={exp.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/company mt-1 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-accent"
                    >
                      {exp.company}
                      <ArrowUpRight className="h-3 w-3 transition-transform group-hover/company:-translate-y-0.5 group-hover/company:translate-x-0.5" />
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-muted-foreground">{exp.company}</p>
                  )}
                  <p className="mt-3 font-mono text-[11px] leading-relaxed text-muted-foreground/80">{exp.stack}</p>
                </div>
                <div className="space-y-5 border-l border-border pl-6">
                  {exp.notes.map((note) => (
                    <div key={note.head}>
                      <p className="mb-1 text-sm font-medium">{note.head}</p>
                      <p className="text-sm leading-relaxed text-muted-foreground">{note.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Toolkit */}
        <div className="border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <p className="mono-label mb-8">Toolkit</p>
            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category} className="border-t border-border pt-4">
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-accent/80">{category}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {items.map((skill) => (
                      <span key={skill} className="tag-pill">{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recognition */}
        <div className="border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <p className="mono-label mb-8">Recognition</p>
            <div className="space-y-3">
              {achievements.map((a) =>
                a.featured ? (
                  <a
                    key={a.title}
                    href={a.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-xl border border-accent/40 bg-accent-soft p-6 transition-colors hover:bg-accent/15"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent text-background">
                        <Trophy className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-serif text-xl">{a.title}</p>
                        <p className="mt-0.5 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                          {a.event}
                        </p>
                      </div>
                    </div>
                    <span className="hidden shrink-0 items-center gap-1 font-mono text-[11px] uppercase tracking-widest text-accent sm:inline-flex">
                      Certificate <ExternalLink className="h-3.5 w-3.5" />
                    </span>
                  </a>
                ) : (
                  <div key={a.title} className="flex items-center gap-4 rounded-xl border border-border bg-surface p-5">
                    <Trophy className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">{a.title}</p>
                      <p className="mt-0.5 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                        {a.event}
                      </p>
                    </div>
                  </div>
                )
              )}
            </div>

            <div className="mt-16">
              <p className="mono-label mb-6">Education</p>
              <div className="grid gap-4 sm:grid-cols-3">
                {education.map((e) => (
                  <div key={e.detail} className="rounded-xl border border-border bg-surface p-5">
                    <div className="mb-2 flex items-center gap-2">
                      <p className="font-serif text-xl">{e.school}</p>
                      {e.current && (
                        <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-accent">
                          Now
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{e.detail}</p>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-muted-foreground/80">
                      {e.years}
                    </p>
                    {e.sub && <p className="mt-2 text-xs text-muted-foreground/80">{e.sub}</p>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Beyond */}
      <section id="beyond" className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:py-28">
          <p className="mono-label mb-6">§ 06 / Beyond the terminal</p>
          <h2 className="max-w-2xl font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl">
            What I do when I&apos;m <span className="italic text-accent">not shipping</span>
          </h2>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-border bg-surface p-8">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-accent">Competitive basketball</p>
              <h3 className="mb-4 font-serif text-3xl">DBC, Division 2</h3>
              <p className="text-sm leading-[1.85] text-muted-foreground">
                Three sessions a week, about ten hours split between the weight room and on-court drills. I play Division 2 with DBC. Team practices are where I learned to show up on time, communicate under pressure and finish my part of the work.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-8">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-accent">Languages and graduate school</p>
              <h3 className="mb-4 font-serif text-3xl">Preparing for MIT</h3>
              <p className="text-sm leading-[1.85] text-muted-foreground">
                I study English and Latin every day. My Duolingo English streak is 115 days. I am building the profile for a master&apos;s application to MIT.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-8 lg:col-span-2">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-accent">Reading and chess</p>
                  <h3 className="font-serif text-3xl">Books on my shelf</h3>
                </div>
                <p className="script -rotate-2 text-2xl text-accent">and chess</p>
              </div>
              <p className="mb-8 mt-4 max-w-2xl text-sm leading-[1.85] text-muted-foreground">
                I read a lot, mostly thrillers, and I play chess. These are the books on my shelf right now.
              </p>
              <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
                {books.map((book) => (
                  <figure key={book.title} className="group">
                    <div className="relative aspect-[2/3] overflow-hidden rounded-md border border-border bg-muted shadow-[0_14px_30px_-18px_rgba(27,26,24,0.65)] transition-transform duration-300 group-hover:-translate-y-1">
                      <Image
                        src={book.cover}
                        alt={`${book.title} by ${book.author}`}
                        fill
                        sizes="(max-width: 640px) 45vw, 200px"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="mt-3">
                      <p className="font-serif text-lg leading-tight">{book.title}</p>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{book.author}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
              <div className="mt-8 border-t border-border pt-5">
                <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  Films I return to: Hereditary, Midsommar
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact + footer */}
      <footer id="contact" className="section-red">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:py-28">
          <p className="mono-label mb-6">§ 07 / Contact</p>
          <div className="grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
            <div>
              <h2 className="font-serif text-6xl leading-[0.95] tracking-tight sm:text-8xl">
                Let&apos;s work <span className="italic">together</span>.
              </h2>
              <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground">
                I am available for full-time engineering roles and selected contract projects. Send a short description of the role or product, and I will reply with a concrete answer on fit and timing.
              </p>
            </div>
            <div className="lg:text-right">
              <p className="script -rotate-3 text-4xl">Tiavina</p>
              <a
                href="mailto:tiavina.andriamamivony.pro@gmail.com"
                className="mt-5 inline-flex h-12 items-center gap-2 rounded-md bg-background px-6 text-sm font-medium text-accent transition-transform hover:scale-[1.03]"
              >
                <Mail className="h-4 w-4" />
                tiavina.andriamamivony.pro@gmail.com
              </a>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-center gap-6">
            <BuyMeCoffee
              href="#support"
              tone="light"
              actionLabel="Ways to support"
            />
            <section
              id="support"
              tabIndex={-1}
              className="w-full max-w-[420px] scroll-mt-24 rounded-[18px] bg-[#ebedef] p-5 text-[#1b1a18]"
            >
              <strong className="font-serif text-xl font-medium">
                Good work grows through people.
              </strong>
              <p className="mt-2 mb-0 text-sm leading-normal text-[#5a5852]">
                Share useful feedback, contribute an improvement, or tell
                someone who would find my work helpful. This page opens support
                information; it does not take a payment.
              </p>
            </section>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" /> Antananarivo, Madagascar
            </span>
            <a href="tel:+261326419754" className="flex items-center gap-1.5 transition-colors hover:text-foreground">
              <Phone className="h-3.5 w-3.5" /> +261 32 64 197 54
            </a>
            <a
              href="/tiavina_resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              Résumé <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        <div className="rule-ticks" />

        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            © {new Date().getFullYear()} Tiavintsoa Andriamamivony
          </p>
          <div className="flex items-center gap-5">
            <a
              href="mailto:tiavina.andriamamivony.pro@gmail.com"
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/Tiavina-Andriamamivony"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="GitHub"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/tiavintsoa-ulrich-andriamamivony-624673366/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href="https://tiavina-andria.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            >
              tiavina-andria.vercel.app
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
