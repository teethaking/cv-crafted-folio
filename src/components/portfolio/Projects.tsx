import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FadeIn, LiveProjectButton } from "./primitives";

interface Project {
  number: string;
  category: string;
  name: string;
  href: string;
  images: { src: string; alt: string; position: string }[];
}

const PROJECTS: Project[] = [
  {
    number: "01",
    category: "Stellar / Soroban",
    name: "Keygate",
    href: "https://keygate-stellar.vercel.app",
    images: [
      { src: "/keygate-cover.jpg", alt: "Keygate demo — guarded payments", position: "object-left" },
      { src: "/keygate-cover.jpg", alt: "Keygate policy engine", position: "object-right" },
      { src: "/keygate-cover.jpg", alt: "Keygate — capability-based access control for Stellar", position: "object-center" },
    ],
  },
  {
    number: "02",
    category: "Client Website",
    name: "Ezocha Farm Services",
    href: "https://ezocha-farm-website.vercel.app",
    images: [
      { src: "/ezocha-cover.jpg", alt: "Ezocha Farm greenhouse", position: "object-top" },
      { src: "/ezocha-cover.jpg", alt: "Ezocha Farm produce", position: "object-bottom" },
      { src: "/ezocha-cover.jpg", alt: "Ezocha Farm Services website", position: "object-center" },
    ],
  },
  {
    number: "03",
    category: "Automation / AI",
    name: "Vortex WhatsApp Bot",
    href: "https://github.com/teethaking/Vortex-WhatsApp-AI-Bot",
    images: [
      { src: "/vortex-logo.jpg", alt: "Vortex bot logo", position: "object-top" },
      { src: "/vortex-logo.jpg", alt: "Vortex AI assistant", position: "object-bottom" },
      { src: "/vortex-logo.jpg", alt: "Vortex WhatsApp automation", position: "object-center" },
    ],
  },
  {
    number: "04",
    category: "Stellar / Grants",
    name: "GrantStream",
    href: "https://github.com/TeethakingBuilds/GrantStream",
    images: [
      { src: "/og-grantstream.png", alt: "GrantStream — on-chain grant milestone disbursement protocol", position: "object-left" },
      { src: "/og-grantstream.png", alt: "GrantStream project mark", position: "object-right" },
      { src: "/og-grantstream.png", alt: "GrantStream on GitHub", position: "object-center" },
    ],
  },
  {
    number: "05",
    category: "Stellar / Bounties",
    name: "BountyHex",
    href: "https://github.com/TeethakingBuilds/BountyHex",
    images: [
      { src: "/og-bountyhex.png", alt: "BountyHex — trustless open-source bounty protocol on Stellar", position: "object-left" },
      { src: "/og-bountyhex.png", alt: "BountyHex project mark", position: "object-right" },
      { src: "/og-bountyhex.png", alt: "BountyHex on GitHub", position: "object-center" },
    ],
  },
  {
    number: "06",
    category: "Fintech / POS",
    name: "QIE MerchantPay",
    href: "https://github.com/teethaking/QIE-MerchantPay",
    images: [
      { src: "/og-qie-merchantpay.png", alt: "QIE MerchantPay — mobile-first merchant POS for QIE crypto payments", position: "object-left" },
      { src: "/og-qie-merchantpay.png", alt: "QIE MerchantPay project mark", position: "object-right" },
      { src: "/og-qie-merchantpay.png", alt: "QIE MerchantPay on GitHub — live on QIE mainnet", position: "object-center" },
    ],
  },
];

const MORE_WORK = [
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
    description:
      "Streampay maintainer; 6,750 points and 33 issues resolved in Drips Stellar Wave 11.",
    href: "https://github.com/teethaking",
  },
];

const IMG_RADIUS = "rounded-[40px] sm:rounded-[50px] md:rounded-[60px]";

function ProjectCard({
  project,
  index,
  total,
  progress,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const range: [number, number] = [index / total, 1];
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div className="flex h-[85vh] items-start justify-center">
      <motion.article
        className="sticky w-full rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
        style={{
          top: `calc(6rem + ${index * 28}px)`,
          scale,
          transformOrigin: "top center",
        }}
      >
        {/* Top row */}
        <div className="mb-6 flex flex-wrap items-center gap-4 sm:mb-8 sm:gap-6">
          <span
            className="hero-heading font-black leading-none"
            style={{ fontSize: "clamp(3rem, 10vw, 140px)" }}
          >
            {project.number}
          </span>
          <div className="flex min-w-0 flex-col">
            <span className="text-xs font-light uppercase tracking-widest text-[#D7E2EA]/60 sm:text-sm">
              {project.category}
            </span>
            <h3
              className="font-medium uppercase leading-tight text-[#D7E2EA]"
              style={{ fontSize: "clamp(1.25rem, 3vw, 2.5rem)" }}
            >
              {project.name}
            </h3>
          </div>
          <div className="ml-auto">
            <LiveProjectButton href={project.href} />
          </div>
        </div>

        {/* Image grid */}
        <div className="flex gap-3 sm:gap-4">
          <div className="flex w-[40%] flex-col gap-3 sm:gap-4">
            <img
              src={project.images[0].src}
              alt={project.images[0].alt}
              loading="lazy"
              draggable={false}
              className={`w-full object-cover ${IMG_RADIUS} ${project.images[0].position}`}
              style={{ height: "clamp(130px, 16vw, 230px)" }}
            />
            <img
              src={project.images[1].src}
              alt={project.images[1].alt}
              loading="lazy"
              draggable={false}
              className={`w-full object-cover ${IMG_RADIUS} ${project.images[1].position}`}
              style={{ height: "clamp(160px, 22vw, 340px)" }}
            />
          </div>
          <div className="w-[60%]">
            <img
              src={project.images[2].src}
              alt={project.images[2].alt}
              loading="lazy"
              draggable={false}
              className={`h-full w-full object-cover ${IMG_RADIUS} ${project.images[2].position}`}
            />
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-24 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 md:-mt-14 md:rounded-t-[60px] md:px-10"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28"
          style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
        >
          Project
        </h2>
      </FadeIn>

      <div ref={containerRef} className="mx-auto max-w-6xl">
        {PROJECTS.map((project, i) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={i}
            total={PROJECTS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>

      {/* More work */}
      <div className="mx-auto mt-24 max-w-6xl sm:mt-32">
        <FadeIn delay={0} y={40}>
          <h3
            className="hero-heading mb-10 text-center font-black uppercase leading-none tracking-tight sm:mb-14"
            style={{ fontSize: "clamp(2.25rem, 7vw, 96px)" }}
          >
            More work
          </h3>
        </FadeIn>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MORE_WORK.map((item, i) => (
            <FadeIn key={item.name} delay={i * 0.08} y={24}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-[28px] border border-[#D7E2EA]/20 p-6 transition-colors duration-200 hover:border-[#D7E2EA]/60 hover:bg-white/5 sm:p-7"
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="text-lg font-medium uppercase tracking-wide text-[#D7E2EA]">
                    {item.name}
                  </span>
                  <ArrowUpRight
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#D7E2EA]/50 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#D7E2EA]"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-2 font-light leading-relaxed text-[#D7E2EA]/60">
                  {item.description}
                </span>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
