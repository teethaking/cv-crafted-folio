import { Github, Linkedin, Mail, MapPin, Phone, Printer } from "lucide-react";
import { ContactButton, FadeIn } from "./primitives";

const CV_POINTS = [
  {
    label: "Education",
    value:
      "NIIT Diploma in Software Engineering · BSc Software Engineering (in progress)",
  },
  {
    label: "Open Source",
    value:
      "Drips Stellar Wave 11 — 6,750 points across 33 resolved issues; maintainer on Neziahtech/streampay",
  },
  {
    label: "Building",
    value:
      "keygate-stellar — capability-based access control for Soroban, five contracts live on testnet, guarded CCTP bridge proven end to end",
  },
  {
    label: "Stack",
    value: "Rust · TypeScript · Soroban / Stellar · Node.js · React",
  },
];

const CONTACT_LINKS = [
  {
    Icon: Mail,
    label: "teeagbaji@gmail.com",
    href: "mailto:teeagbaji@gmail.com",
  },
  {
    Icon: Phone,
    label: "+234 702 662 8044",
    href: "https://wa.me/2347026628044",
  },
  {
    Icon: Github,
    label: "github.com/teethaking",
    href: "https://github.com/teethaking",
  },
  {
    Icon: Linkedin,
    label: "linkedin.com/in/tobechukwu-agbaji",
    href: "https://www.linkedin.com/in/tobechukwu-agbaji-b259a7345/",
  },
  { Icon: MapPin, label: "Kaduna, Nigeria", href: undefined },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-[#0C0C0C] px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20"
          style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
        >
          Contact
        </h2>
      </FadeIn>

      <div className="mx-auto grid max-w-5xl gap-14 md:grid-cols-2 md:gap-20">
        {/* CV summary */}
        <FadeIn delay={0.1} y={30}>
          <div>
            <h3 className="mb-8 text-sm font-medium uppercase tracking-widest text-[#D7E2EA]/60">
              Tobechukwu Emmanuel Agbaji — CV summary
            </h3>
            <dl className="flex flex-col">
              {CV_POINTS.map((point) => (
                <div
                  key={point.label}
                  className="py-5"
                  style={{ borderTop: "1px solid rgba(215, 226, 234, 0.15)" }}
                >
                  <dt className="mb-1 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/50">
                    {point.label}
                  </dt>
                  <dd className="font-light leading-relaxed text-[#D7E2EA]">
                    {point.value}
                  </dd>
                </div>
              ))}
            </dl>
            <button
              type="button"
              onClick={() => window.print()}
              className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10"
            >
              <Printer className="h-4 w-4" />
              Print / Save CV
            </button>
          </div>
        </FadeIn>

        {/* Contact details */}
        <FadeIn delay={0.2} y={30}>
          <div className="flex flex-col items-start gap-10">
            <p
              className="font-light leading-relaxed text-[#D7E2EA]"
              style={{ fontSize: "clamp(1rem, 2vw, 1.35rem)" }}
            >
              Open to remote roles and contract work — backend, Soroban, and
              automation. The fastest way to reach me is email or WhatsApp.
            </p>
            <ul className="flex flex-col gap-5">
              {CONTACT_LINKS.map(({ Icon, label, href }) => (
                <li key={label} className="flex items-center gap-4">
                  <Icon className="h-5 w-5 shrink-0 text-[#D7E2EA]/60" />
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="font-light tracking-wide text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70"
                    >
                      {label}
                    </a>
                  ) : (
                    <span className="font-light tracking-wide text-[#D7E2EA]">
                      {label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <ContactButton />
          </div>
        </FadeIn>
      </div>

      <p className="mt-24 text-center text-xs font-light uppercase tracking-widest text-[#D7E2EA]/40">
        © {new Date().getFullYear()} Tobechukwu Agbaji — Kaduna, Nigeria
      </p>
    </section>
  );
}
