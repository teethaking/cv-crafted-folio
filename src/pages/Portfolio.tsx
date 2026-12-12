import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import profileImage from "@/assets/profile.jpg";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Code2,
  Cpu,
  Database,
  Download,
  ExternalLink,
  FileText,
  Github,
  Globe2,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Printer,
  Rocket,
  ShieldCheck,
  Wallet,
  X,
  Zap,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Content — every fact here is from the verified CV (job-hunt/cv-draft) */
/* ------------------------------------------------------------------ */

const navItems = [
  { id: "home", label: "Home" },
  { id: "motion", label: "Motion" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "demo", label: "Live Demo" },
  { id: "cv", label: "CV" },
  { id: "contact", label: "Contact" },
];

const stats = [
  { value: 12, label: "Projects shipped", suffix: "+" },
  { value: 33, label: "Issues resolved", suffix: "" },
  { value: 5, label: "Contracts live on testnet", suffix: "" },
  { value: 8, label: "Wallets in the demo", suffix: "" },
];

const skillClusters = [
  {
    icon: Code2,
    title: "Languages",
    skills: ["Rust", "TypeScript", "JavaScript", "Node.js"],
  },
  {
    icon: ShieldCheck,
    title: "Blockchain",
    skills: ["Stellar", "Soroban", "Stellar SDK", "USDC / SAC", "Circle CCTP"],
  },
  {
    icon: Cpu,
    title: "Web & Tools",
    skills: ["React", "Next.js", "HTML / CSS", "Tailwind CSS", "Vercel", "Netlify", "Serverless functions"],
  },
];

const experience = [
  {
    period: "2026 — Present",
    role: "Lead Developer — keygate-stellar",
    org: "TeethakingBuilds (GitHub org, admin)",
    points: [
      "Capability-based access-control toolkit for Soroban, built solo. Five contracts: core capability registry, policy engine (daily/monthly limits, allowlists, approval thresholds), latching circuit breaker, m-of-n multisig relay, and payments contract. Spending rules are enforced on-chain, in the same call as the transfer.",
      "v0.1.0 live on Stellar Testnet — a policy-routed 1 USDC payment proven live on-chain with the policy enforced.",
      "Built the live demo with wallet connect for 8 wallets (Varial, xBull, Albedo, Rabet, Lobstr, Hana, HOT Wallet, Klever), with policy-routed and direct SAC payment paths.",
      "Wrote the TypeScript SDK (186 tests), decision server, and demo (38 web tests); fixed a production wallet-compat bug (global is not defined, PR #24).",
      "Applying for the Stellar Community Fund Build Award (Open Track) for keygate-stellar.",
    ],
  },
  {
    period: "Nov 2026 — Present",
    role: "Maintainer — Neziahtech/streampay",
    org: "Streaming payments on Soroban",
    points: [
      "Write access; the repo has no branch protection, so merges are direct.",
      "Reviewed 18 open PRs in a single batch, merging the clean ones and leaving blocker comments with reasons on the rest.",
      "Merged 10 of 13 open PRs in the Nov 30 sweep, including #719 (closing #80) and 9 dependency bumps; merged #749 (Dec 1).",
      "Triage and assignment, check-first (never replacing an existing assignee); reviewed first-time contributors' PRs and approved CI runs so they could be judged.",
    ],
  },
  {
    period: "2026",
    role: "Open-Source Contributor — Drips Stellar Wave 11",
    org: "Stellar ecosystem",
    points: [
      "Resolved 33 issues in Drips Stellar Wave 11 (ended Nov 25, 2026) across Stellar ecosystem repos, including streampay, sorolens, Quay, Concord, and Xelma.",
      "Sorolens: PR #926 merged, closing issue #567.",
    ],
  },
];

type Project = {
  title: string;
  type: string;
  description: string;
  tech: string[];
  links: { label: string; href: string }[];
  status: string;
  image?: string;
};

const projects: Project[] = [
  {
    title: "keygate-stellar",
    type: "Flagship · Soroban access control",
    description:
      "Capability-based access control for Soroban. Five contracts live on Stellar Testnet (v0.1.0), TypeScript SDK, and a live demo with 8-wallet connect. Spending rules enforced on-chain, in the same call as the transfer.",
    tech: ["Rust", "Soroban", "TypeScript", "Stellar SDK"],
    links: [
      { label: "Live demo", href: "https://keygate-stellar.vercel.app" },
      { label: "Contracts", href: "https://github.com/TeethakingBuilds/keygate-contracts" },
      { label: "Client / SDK", href: "https://github.com/TeethakingBuilds/keygate-client" },
      { label: "Server", href: "https://github.com/TeethakingBuilds/keygate-server" },
    ],
    status: "LIVE ON TESTNET",
    image: "/keygate-cover.jpg",
  },
  {
    title: "Ezocha Farm Services",
    type: "Live business site",
    description:
      "Built and deployed a business site for an agribusiness — gallery of 119 real photos, video sections, partner pages — plus a password-protected admin panel (Vercel serverless functions) so the owner can edit content from a phone.",
    tech: ["Next.js", "Vercel", "Serverless"],
    links: [{ label: "Visit site", href: "https://ezocha-farm-website.vercel.app" }],
    status: "ONLINE",
    image: "/ezocha-cover.jpg",
  },
  {
    title: "Vortex",
    type: "WhatsApp AI bot",
    description:
      "My own WhatsApp AI bot (Baileys 7, Node 20) deployed on Railway. AI assistant Riri, stickers, downloads, text-to-speech, view-once saver, group tools and games — with the login kept on a Railway volume so it stays linked.",
    tech: ["Node.js", "Baileys", "Railway"],
    links: [{ label: "Repo on GitHub", href: "https://github.com/teethaking/Vortex-WhatsApp-AI-Bot" }],
    status: "RUNNING",
    image: "/vortex-logo.jpg",
  },
  {
    title: "GrantStream",
    type: "Stellar · Grant disbursement",
    description:
      "On-chain grant milestone disbursement protocol. Funders lock grant funds and release them automatically as grantees hit verifiable milestones — no trust required.",
    tech: ["Stellar", "Soroban"],
    links: [{ label: "Repo on GitHub", href: "https://github.com/TeethakingBuilds/GrantStream" }],
    status: "OPEN SOURCE",
    image: "/grantstream-cover.png",
  },
  {
    title: "BountyHex",
    type: "Stellar · Bounty protocol",
    description:
      "Trustless, automated open-source bounty protocol built on the Stellar network using Soroban smart contracts.",
    tech: ["Stellar", "Soroban", "JavaScript"],
    links: [{ label: "Repo on GitHub", href: "https://github.com/TeethakingBuilds/BountyHex" }],
    status: "OPEN SOURCE",
    image: "/bountyhex-cover.png",
  },
  {
    title: "QIE MerchantPay",
    type: "Fintech · Merchant POS",
    description:
      "Mobile-first POS app for merchants to accept QIE crypto payments with QR checkout and ~3s finality. Live on QIE mainnet, built for QIE Hackathon 2026.",
    tech: ["JavaScript", "QIE", "Payments"],
    links: [{ label: "Repo on GitHub", href: "https://github.com/teethaking/QIE-MerchantPay" }],
    status: "LIVE ON MAINNET",
    image: "/qie-merchantpay-cover.png",
  },
];

const moreWork = [
  {
    name: "PayStream",
    description: "TypeScript payments project.",
    href: "https://github.com/teethaking/PayStream",
  },
  {
    name: "Hydra Pay",
    description: "Programmable capital waterfalls on Drips Network v2.",
    href: "https://github.com/teethaking/hydra-pay",
  },
  {
    name: "Stellar FundRail",
    description: "Open-source Stellar project.",
    href: "https://github.com/teethaking/stellar-fundrail",
  },
  {
    name: "Provance Nodes",
    description: "AI agents for the Provance canvas.",
    href: "https://github.com/teethaking/provance-nodes",
  },
  {
    name: "Open Source",
    description: "Streampay maintainer; 33 issues resolved in Drips Stellar Wave 11.",
    href: "https://github.com/teethaking",
  },
];

/* ------------------------------------------------------------------ */
/* Motion helpers                                                      */
/* ------------------------------------------------------------------ */

const Reveal = ({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${visible ? "reveal-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
};

const useCountUp = (target: number, active: boolean, duration = 1600) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);

  return value;
};

const Stat = ({ value, label, suffix }: { value: number; label: string; suffix: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const current = useCountUp(value, active);

  return (
    <div ref={ref} className="metric-card">
      <div className="text-2xl font-black text-cyan-200 md:text-3xl">
        {current.toLocaleString()}
        {suffix}
      </div>
      <div className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400">{label}</div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const shellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.2, 0.4, 0.7] },
    );

    navItems.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = shellRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    shellRef.current?.style.setProperty("--cursor-x", `${x * 100}%`);
    shellRef.current?.style.setProperty("--cursor-y", `${y * 100}%`);
    shellRef.current?.style.setProperty("--tilt-x", `${(0.5 - y) * 18}deg`);
    shellRef.current?.style.setProperty("--tilt-y", `${(x - 0.5) * 22}deg`);
    shellRef.current?.style.setProperty("--bot-x", `${(x - 0.5) * 34}px`);
    shellRef.current?.style.setProperty("--bot-y", `${(y - 0.5) * 24}px`);
  };

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveSection(id);
    setMenuOpen(false);
  };

  const activeLabel = navItems.find((item) => item.id === activeSection)?.label ?? "Home";

  return (
    <div ref={shellRef} className="sci-shell" onPointerMove={handlePointerMove}>
      <div className="sci-noise" />
      <div className="sci-grid" />
      <div className="cursor-orb" />

      <nav className="command-nav">
        <button className="brand-chip" onClick={() => jumpTo("home")} aria-label="Go to top">
          <Zap className="h-5 w-5" />
          <span>Tee Agbaji</span>
        </button>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => jumpTo(item.id)}
              className={`nav-node ${activeSection === item.id ? "nav-node-active" : ""}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="hidden items-center gap-2 xl:flex">
          <span className="status-dot" />
          <span className="text-xs uppercase tracking-[0.32em] text-cyan-100/70">
            Open to work
          </span>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="border border-cyan-300/20 text-cyan-100 lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="mobile-command-menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </nav>

      {menuOpen && (
        <div id="mobile-command-menu" className="mobile-command">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => jumpTo(item.id)}
              className={`mobile-node ${activeSection === item.id ? "mobile-node-active" : ""}`}
            >
              {item.label}
            </button>
          ))}
          <div className="px-4 py-2 text-xs uppercase tracking-[0.28em] text-emerald-300/80">
            ● {activeLabel} — open to work
          </div>
        </div>
      )}

      <main>
        {/* ------------------------------ Hero ------------------------------ */}
        <section id="home" className="section-panel hero-panel">
          <video className="hero-video" src="/motion.mp4" autoPlay muted loop playsInline aria-hidden="true" />
          <div className="hero-veil" aria-hidden="true" />
          <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-8">
              <Badge className="border-emerald-300/30 bg-emerald-300/10 px-4 py-2 text-emerald-100 hover:bg-emerald-300/15">
                <span className="status-dot mr-2" />
                Open to remote work — full-time or contract
              </Badge>

              <div className="space-y-5">
                <h1 className="max-w-4xl text-5xl font-black uppercase leading-[0.92] tracking-[-0.06em] text-white md:text-7xl xl:text-8xl">
                  Tobechukwu Agbaji
                  <span className="block text-cyan-glow">Rust · TypeScript · Soroban</span>
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
                  Blockchain developer focused on Stellar and Soroban. Lead developer of{" "}
                  <strong className="text-cyan-100">keygate-stellar</strong> — capability-based
                  access control with five contracts live on Stellar Testnet — and a maintainer on{" "}
                  <strong className="text-cyan-100">Neziahtech/streampay</strong>.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <button className="sci-button" onClick={() => jumpTo("demo")}>
                  Try the live demo <ArrowRight className="ml-2 h-4 w-4" />
                </button>
                <button className="sci-button-outline" onClick={() => jumpTo("cv")}>
                  View my CV <FileText className="ml-2 h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {stats.map((stat) => (
                  <Stat key={stat.label} value={stat.value} label={stat.label} suffix={stat.suffix} />
                ))}
              </div>
            </div>

            <div className="bot-stage" aria-label="Profile photo of Tobechukwu Agbaji">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="bot-card">
                <div className="bot-visor">
                  <img src={profileImage} alt="Tobechukwu Agbaji" />
                  <div className="scanline" />
                </div>
                <div className="bot-readout">
                  <span>Kaduna, Nigeria</span>
                  <strong>Remote · Worldwide</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------ Motion ------------------------------ */}
        <section id="motion" className="section-panel">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <SectionHeader
                eyebrow="Motion"
                title="Never sits still."
                description="A loop that keeps moving — the same energy I bring to the work. Sound off, on repeat."
              />
            </Reveal>
            <Reveal>
              <div className="motion-frame">
                <video src="/motion.mp4" autoPlay muted loop playsInline controls={false} className="motion-video" />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ------------------------------ About ------------------------------ */}
        <section id="about" className="section-panel">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <SectionHeader
                eyebrow="About"
                title="Builder first, maintainer second."
                description="I'm Tobechukwu Emmanuel Agbaji, a blockchain developer based in Kaduna, Nigeria, working remotely. I build on Stellar and Soroban — smart contracts, SDKs, and the demo apps that prove they work."
              />
            </Reveal>

            <div className="grid gap-5 md:grid-cols-3">
              <Reveal delay={0}>
                <HoloCard>
                  <Rocket className="h-9 w-9 text-cyan-200" />
                  <h3 className="mt-6 text-2xl font-bold text-white">What I build</h3>
                  <p className="mt-3 text-slate-400">
                    Guardrails for Stellar payments: on-chain spending rules, policy-routed
                    transfers, and the SDKs and demos that make them usable.
                  </p>
                </HoloCard>
              </Reveal>
              <Reveal delay={120}>
                <HoloCard>
                  <Briefcase className="h-9 w-9 text-cyan-200" />
                  <h3 className="mt-6 text-2xl font-bold text-white">How I work</h3>
                  <p className="mt-3 text-slate-400">
                    Contributor and maintainer across the Stellar ecosystem — I review, triage,
                    and merge community work, and I ship my own contracts to testnet.
                  </p>
                </HoloCard>
              </Reveal>
              <Reveal delay={240}>
                <HoloCard>
                  <Zap className="h-9 w-9 text-cyan-200" />
                  <h3 className="mt-6 text-2xl font-bold text-white">Right now</h3>
                  <p className="mt-3 text-slate-400">
                    Applying for the Stellar Community Fund Build Award for keygate-stellar, and
                    looking for paid remote work — full-time or contract.
                  </p>
                </HoloCard>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ------------------------------ Skills ------------------------------ */}
        <section id="skills" className="section-panel">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <SectionHeader
                eyebrow="Skills"
                title="The stack I ship with."
                description="Rust and TypeScript on Stellar and Soroban, with the web stack around them to prove the contracts work."
              />
            </Reveal>
            <div className="grid gap-5 md:grid-cols-3">
              {skillClusters.map((cluster, i) => (
                <Reveal key={cluster.title} delay={i * 120}>
                  <HoloCard>
                    <cluster.icon className="h-8 w-8 text-cyan-200" />
                    <h3 className="mt-5 text-xl font-bold text-white">{cluster.title}</h3>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {cluster.skills.map((skill) => (
                        <Badge key={skill} className="holo-badge">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </HoloCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------ Experience ------------------------------ */}
        <section id="experience" className="section-panel">
          <div className="mx-auto max-w-5xl">
            <Reveal>
              <SectionHeader
                eyebrow="Experience"
                title="Where the work happened."
                description="Lead developer, maintainer, and contributor — in that order, and all in the Stellar ecosystem."
              />
            </Reveal>
            <div className="timeline">
              {experience.map((job) => (
                <Reveal key={job.role}>
                  <div className="timeline-item">
                    <span>{job.period}</span>
                    <h3 className="mt-2 text-2xl font-black text-white">{job.role}</h3>
                    <p className="mt-1 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300/80">
                      {job.org}
                    </p>
                    <ul className="mt-4 space-y-2 text-slate-300">
                      {job.points.map((point) => (
                        <li key={point.slice(0, 32)} className="leading-7">
                          — {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------ Projects ------------------------------ */}
        <section id="projects" className="section-panel">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <SectionHeader
                eyebrow="Selected projects"
                title="Things that are live, not just listed."
                description="Every project below is deployed or running — open the demo, the site, or the repo and check."
              />
            </Reveal>

            <div className="grid gap-5 lg:grid-cols-3">
              {projects.map((project, index) => (
                <Reveal key={project.title} delay={index * 120}>
                  <div className="project-card flex h-full flex-col overflow-hidden">
                    {project.image && (
                      <img
                        src={project.image}
                        alt={`${project.title} logo`}
                        className="h-52 w-full bg-black object-contain"
                      />
                    )}
                    <div className="flex h-full flex-col p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="text-xs uppercase tracking-[0.35em] text-cyan-300/80">
                            0{index + 1} / {project.type}
                          </div>
                          <h3 className="mt-3 text-2xl font-black text-white">{project.title}</h3>
                        </div>
                        <Badge className="shrink-0 border-emerald-300/30 bg-emerald-300/10 text-emerald-100">
                          {project.status}
                        </Badge>
                      </div>
                      <p className="mt-5 flex-1 text-slate-400">{project.description}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <Badge key={tech} className="holo-badge">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      <div className="mt-6 flex flex-col gap-3">
                        {project.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="sci-link w-full"
                          >
                            {link.label} <ArrowUpRight className="ml-2 h-4 w-4" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={150}>
              <div className="mt-10">
                <div className="text-xs uppercase tracking-[0.35em] text-cyan-300/80">
                  More work
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {moreWork.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-card block p-5"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-black text-white">{item.name}</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-cyan-300/80" />
                      </div>
                      <p className="mt-2 text-sm text-slate-400">{item.description}</p>
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ------------------------------ Live demo ------------------------------ */}
        <section id="demo" className="section-panel">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <SectionHeader
                eyebrow="Live demo"
                title="Don't take my word for it — try it."
                description="This is the real keygate-stellar demo, running live inside this page. Connect a Stellar testnet wallet and run a policy-routed payment — the spending rules are enforced on-chain, in the same call as the transfer."
              />
            </Reveal>

            <Reveal>
              <div className="demo-frame">
                <div className="demo-bar">
                  <span className="demo-dot" />
                  <span className="demo-dot" />
                  <span className="demo-dot" />
                  <span className="demo-url">keygate-stellar.vercel.app — live</span>
                  <a
                    href="https://keygate-stellar.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="demo-open"
                  >
                    Open full screen <ExternalLink className="ml-1 inline h-3.5 w-3.5" />
                  </a>
                </div>
                <iframe
                  title="Live keygate-stellar demo"
                  src="https://keygate-stellar.vercel.app"
                  loading="lazy"
                  className="demo-iframe"
                />
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {[
                  {
                    icon: Wallet,
                    title: "Connect a wallet",
                    body: "The demo connects 8 Stellar wallets — Varial, xBull, Albedo, Rabet, Lobstr, Hana, HOT Wallet, and Klever.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Policy-routed payment",
                    body: "Send a payment through a policy: daily/monthly limits, allowlists, and approval thresholds, all enforced on-chain.",
                  },
                  {
                    icon: Globe2,
                    title: "Proven on testnet",
                    body: "v0.1.0 is live on Stellar Testnet — a policy-routed 1 USDC payment has already been proven on-chain.",
                  },
                ].map((item) => (
                  <HoloCard key={item.title}>
                    <item.icon className="h-8 w-8 text-cyan-200" />
                    <h3 className="mt-5 text-xl font-bold text-white">{item.title}</h3>
                    <p className="mt-3 text-slate-400">{item.body}</p>
                  </HoloCard>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ------------------------------ Education ------------------------------ */}
        <section id="education" className="section-panel">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <SectionHeader
                eyebrow="Education"
                title="Trained, and still training."
                description="Formal software engineering education, with the degree in progress alongside the work."
              />
            </Reveal>
            <div className="grid gap-5 md:grid-cols-2">
              <Reveal>
                <HoloCard>
                  <GraduationCap className="h-8 w-8 text-cyan-200" />
                  <h3 className="mt-5 text-xl font-bold text-white">
                    NIIT Diploma in Software Engineering
                  </h3>
                  <p className="mt-2 text-slate-400">National Institute of Information Technology</p>
                </HoloCard>
              </Reveal>
              <Reveal delay={120}>
                <HoloCard>
                  <GraduationCap className="h-8 w-8 text-cyan-200" />
                  <h3 className="mt-5 text-xl font-bold text-white">BSc Software Engineering</h3>
                  <p className="mt-2 text-slate-400">In progress</p>
                </HoloCard>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ------------------------------ CV ------------------------------ */}
        <section id="cv" className="section-panel">
          <div className="mx-auto max-w-4xl">
            <Reveal>
              <SectionHeader
                eyebrow="Curriculum vitae"
                title="The full CV, on the page."
                description="Everything a recruiter needs, in one place. Print it or save it as a PDF — the printout is a clean one-column document."
              />
            </Reveal>

            <Reveal>
              <div className="no-print mb-6 flex flex-col gap-3 sm:flex-row">
                <button className="sci-button" onClick={() => window.print()}>
                  <Printer className="mr-2 h-4 w-4" /> Print / Save as PDF
                </button>
                <a href="mailto:teeagbaji@gmail.com?subject=Hiring%20—%20Tobechukwu%20Agbaji" className="sci-button-outline">
                  <Mail className="mr-2 h-4 w-4" /> Email me about a role
                </a>
              </div>
            </Reveal>

            <Reveal>
              <article className="cv-doc">
                <header>
                  <h1>Tobechukwu Emmanuel Agbaji</h1>
                  <p className="cv-role">Rust / TypeScript / Soroban Developer — Remote</p>
                  <p className="cv-contact">
                    Kaduna, Nigeria · Available for remote work immediately
                    <br />
                    teeagbaji@gmail.com · +234 702 662 8044 · github.com/teethaking ·
                    linkedin.com/in/tobechukwu-agbaji-b259a7345
                  </p>
                </header>

                <section>
                  <h2>Summary</h2>
                  <p>
                    Blockchain developer focused on Stellar and Soroban, with production smart
                    contracts live on testnet and a track record as both a contributor and a
                    maintainer across the Stellar ecosystem. Lead developer of keygate-stellar, a
                    capability-based access-control toolkit for Soroban (five contracts, live demo,
                    TypeScript SDK). In Drips Stellar Wave 11, resolved 33 issues
                    across Stellar repos, and now serves as a maintainer on Neziahtech/streampay,
                    reviewing and merging community PRs. Looking for paid remote work — full-time
                    or contract.
                  </p>
                </section>

                <section>
                  <h2>Skills</h2>
                  <p>
                    <strong>Languages:</strong> Rust, TypeScript, JavaScript, Node.js
                    <br />
                    <strong>Blockchain:</strong> Stellar, Soroban smart contracts, Stellar SDK,
                    USDC / SAC, Circle CCTP
                    <br />
                    <strong>Web:</strong> React, Next.js, HTML/CSS, Tailwind CSS, Vercel, Netlify,
                    serverless functions
                  </p>
                </section>

                <section>
                  <h2>Experience</h2>
                  <h3>Lead Developer — keygate-stellar, TeethakingBuilds (GitHub org)</h3>
                  <p className="cv-period">2026 — Present</p>
                  <ul>
                    <li>
                      Designed and shipped five Soroban contracts — core capability registry, policy
                      engine (daily/monthly limits, allowlists, approval thresholds), latching
                      circuit breaker, m-of-n multisig relay, and payments contract. Spending rules
                      are enforced on-chain, in the same call as the transfer.
                    </li>
                    <li>
                      v0.1.0 live on Stellar Testnet; a policy-routed 1 USDC payment proven live
                      on-chain with the policy enforced.
                    </li>
                    <li>
                      Built the live demo (keygate-stellar.vercel.app) with wallet connect for 8
                      wallets (Varial, xBull, Albedo, Rabet, Lobstr, Hana, HOT Wallet, Klever),
                      policy-routed and direct SAC payment paths.
                    </li>
                    <li>
                      Wrote the TypeScript SDK (186 tests), decision server, and demo (38 web
                      tests); fixed a production wallet-compat bug (global is not defined, PR #24).
                    </li>
                    <li>
                      Applying for the Stellar Community Fund Build Award (Open Track) for
                      keygate-stellar.
                    </li>
                  </ul>

                  <h3>Maintainer — Neziahtech/streampay</h3>
                  <p className="cv-period">Nov 2026 — Present</p>
                  <ul>
                    <li>
                      Reviewed 18 open PRs in a single batch, merging the clean ones and leaving
                      blocker comments with reasons on the rest.
                    </li>
                    <li>
                      Merged 10 of 13 open PRs in the Nov 30 sweep, including #719 (closing #80)
                      and 9 dependency bumps; merged #749 (Dec 1).
                    </li>
                    <li>
                      Triage and assignment: assigned contributors to issues check-first (never
                      replacing an existing assignee); reviewed first-time contributors&apos; PRs
                      and approved CI runs so they could be judged.
                    </li>
                  </ul>

                  <h3>Open-Source Contributor — Drips Stellar Wave 11</h3>
                  <p className="cv-period">2026</p>
                  <ul>
                    <li>
                      Resolved 33 issues in Drips Stellar Wave 11 (ended Nov 25, 2026) across
                      Stellar ecosystem repos, including streampay, sorolens, Quay, Concord, and
                      Xelma.
                    </li>
                    <li>Sorolens: PR #926 merged, closing issue #567.</li>
                  </ul>
                </section>

                <section>
                  <h2>Selected Projects</h2>
                  <ul>
                    <li>
                      <strong>keygate-stellar</strong> — Capability-based access control for
                      Soroban. Five contracts live on Stellar Testnet (v0.1.0), TypeScript SDK, live
                      demo. Demo: keygate-stellar.vercel.app
                    </li>
                    <li>
                      <strong>Ezocha Farm Services website</strong> — Built and deployed a business
                      site for an agribusiness (gallery of 119 real photos, video sections, partner
                      pages), plus a password-protected admin panel (Vercel serverless functions) so
                      the owner can edit content from a phone. Live at
                      ezocha-farm-website.vercel.app.
                    </li>
                    <li>
                      <strong>Vortex</strong> — WhatsApp AI bot (Baileys 7, Node 20)
                      deployed on Railway; AI assistant Riri, stickers, downloads, view-once
                      saver and group tools.
                    </li>
                  </ul>
                </section>

                <section>
                  <h2>Education</h2>
                  <ul>
                    <li>NIIT Diploma in Software Engineering</li>
                    <li>BSc Software Engineering (in progress)</li>
                  </ul>
                </section>

                <section>
                  <h2>Open Source</h2>
                  <p>
                    All work above is public at github.com/teethaking and
                    github.com/TeethakingBuilds.
                  </p>
                </section>
              </article>
            </Reveal>
          </div>
        </section>

        {/* ------------------------------ Contact ------------------------------ */}
        <section id="contact" className="section-panel pb-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <SectionHeader
                eyebrow="Contact"
                title="Let's talk about the role."
                description="The fastest way to reach me is email or WhatsApp. I reply quickly — and the CV above is ready to go with any application."
              />
            </Reveal>

            <div className="grid gap-5 lg:grid-cols-[1fr_0.85fr]">
              <Reveal>
                <HoloCard>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <ContactLink icon={Mail} label="Email" value="teeagbaji@gmail.com" href="mailto:teeagbaji@gmail.com" />
                    <ContactLink icon={Phone} label="Phone / WhatsApp" value="+234 702 662 8044" href="tel:+2347026628044" />
                    <ContactLink icon={MapPin} label="Base" value="Kaduna, Nigeria — remote" />
                    <ContactLink
                      icon={Linkedin}
                      label="LinkedIn"
                      value="Tobechukwu Agbaji"
                      href="https://www.linkedin.com/in/tobechukwu-agbaji-b259a7345"
                    />
                    <ContactLink icon={Github} label="GitHub" value="github.com/teethaking" href="https://github.com/teethaking" />
                    <ContactLink
                      icon={MessageCircle}
                      label="WhatsApp"
                      value="Chat on WhatsApp"
                      href="https://wa.me/2347026628044"
                    />
                  </div>
                </HoloCard>
              </Reveal>
              <Reveal delay={120}>
                <HoloCard>
                  <Zap className="h-8 w-8 text-cyan-200" />
                  <h3 className="mt-5 text-2xl font-black text-white">Available for remote work</h3>
                  <p className="mt-3 text-slate-400">
                    Full-time remote roles and freelance / contract work — especially Rust,
                    TypeScript, and Stellar / Soroban.
                  </p>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a href="mailto:teeagbaji@gmail.com" className="sci-button">
                      Email me <Mail className="ml-2 h-4 w-4" />
                    </a>
                    <a
                      href="https://github.com/teethaking"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sci-button-outline"
                    >
                      GitHub <Github className="ml-2 h-4 w-4" />
                    </a>
                  </div>
                </HoloCard>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-cyan-300/10 px-5 py-10 text-center">
        <p className="text-sm text-slate-400">
          Tobechukwu Agbaji — Kaduna, Nigeria · Remote ·{" "}
          <a href="mailto:teeagbaji@gmail.com" className="text-cyan-200 hover:underline">
            teeagbaji@gmail.com
          </a>
        </p>
        <p className="mt-3 text-xs italic text-slate-500">
          Yes, I like Jujutsu Kaisen — but the code ships on time.
        </p>
        <button
          onClick={() => jumpTo("cv")}
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-cyan-100 transition-colors hover:bg-cyan-300/20"
        >
          <Download className="h-3.5 w-3.5" /> View the CV — print or save as PDF
        </button>
      </footer>
    </div>
  );
};

const SectionHeader = ({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) => (
  <div className="mb-10 max-w-3xl">
    <div className="mb-3 text-xs font-bold uppercase tracking-[0.42em] text-cyan-300">{eyebrow}</div>
    <h2 className="text-4xl font-black leading-tight tracking-[-0.04em] text-white md:text-6xl">{title}</h2>
    <p className="mt-5 text-lg leading-8 text-slate-400">{description}</p>
  </div>
);

const HoloCard = ({ children }: { children: React.ReactNode }) => (
  <div className="holo-card h-full">
    <div className="p-6">{children}</div>
  </div>
);

const ContactLink = ({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  href?: string;
}) => {
  const content = (
    <div className="contact-tile">
      <Icon className="h-5 w-5 shrink-0 text-cyan-200" />
      <div className="min-w-0">
        <div className="text-xs uppercase tracking-[0.28em] text-slate-500">{label}</div>
        <div className="mt-1 truncate text-sm font-semibold text-slate-100">{value}</div>
      </div>
    </div>
  );

  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
      {content}
    </a>
  ) : (
    content
  );
};

export default Portfolio;
