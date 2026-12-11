import { FadeIn } from "./primitives";

const SERVICES = [
  {
    number: "01",
    name: "Backend & APIs",
    description:
      "Robust server-side systems in Rust and TypeScript: payment services, decision engines, and APIs built to stay up under real load.",
  },
  {
    number: "02",
    name: "Soroban Smart Contracts",
    description:
      "Capability-based access control, policy engines, multisig and guarded payments on Stellar — designed, tested, and proven live on testnet.",
  },
  {
    number: "03",
    name: "WhatsApp Bots & Automation",
    description:
      "Bots that run communities: group management, AI assistants, downloads and moderation, deployed and hosted for customers.",
  },
  {
    number: "04",
    name: "Web Apps",
    description:
      "Clean, modern, conversion-focused websites and dashboards with attention to layout, typography, and user experience.",
  },
  {
    number: "05",
    name: "Open Source",
    description:
      "Maintaining and contributing to Stellar ecosystem projects — reviewing PRs, fixing CI, and shipping in the open.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="rounded-t-[40px] bg-white px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="mb-16 text-center font-black uppercase leading-none tracking-tight text-[#0C0C0C] sm:mb-20 md:mb-28"
          style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
        >
          Services
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-5xl">
        {SERVICES.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.1} y={30}>
            <div
              className="flex items-start gap-6 py-8 sm:gap-10 sm:py-10 md:gap-14 md:py-12"
              style={{
                borderTop: "1px solid rgba(12, 12, 12, 0.15)",
                borderBottom:
                  i === SERVICES.length - 1
                    ? "1px solid rgba(12, 12, 12, 0.15)"
                    : undefined,
              }}
            >
              <span
                className="font-black leading-none text-[#0C0C0C]"
                style={{ fontSize: "clamp(3rem, 10vw, 140px)" }}
              >
                {service.number}
              </span>
              <div className="flex flex-col gap-3 pt-2 sm:pt-4">
                <h3
                  className="font-medium uppercase leading-tight text-[#0C0C0C]"
                  style={{ fontSize: "clamp(1rem, 2.2vw, 2.1rem)" }}
                >
                  {service.name}
                </h3>
                <p
                  className="max-w-2xl font-light leading-relaxed text-[#0C0C0C] opacity-60"
                  style={{ fontSize: "clamp(0.85rem, 1.6vw, 1.25rem)" }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
