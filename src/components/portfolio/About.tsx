import { Blocks, Braces, Moon, Sparkles } from "lucide-react";
import { AnimatedText, ContactButton, FadeIn } from "./primitives";

const ABOUT_TEXT =
  "I'm a Rust and TypeScript developer from Kaduna, Nigeria. I build payment infrastructure and developer tools — from capability-based access control on Stellar to WhatsApp automation used by real communities. I resolved 33 issues in Drips Stellar Wave 11 and maintain open-source projects in the open. Let's build something incredible together!";

function CornerIcon({
  Icon,
  className,
  delay,
  x,
}: {
  Icon: typeof Moon;
  className: string;
  delay: number;
  x: number;
}) {
  return (
    <div className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      <FadeIn delay={delay} x={x} y={0} duration={0.9}>
        <div className="animate-float">
          <Icon
            className="h-auto w-full text-[#D7E2EA]/15"
            strokeWidth={0.8}
          />
        </div>
      </FadeIn>
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen flex-col items-center justify-center px-5 py-20 sm:px-8 md:px-10"
    >
      <CornerIcon
        Icon={Moon}
        delay={0.1}
        x={-80}
        className="left-[1%] top-[4%] w-[120px] sm:left-[2%] sm:w-[160px] md:left-[4%] md:w-[210px]"
      />
      <CornerIcon
        Icon={Braces}
        delay={0.25}
        x={-80}
        className="bottom-[8%] left-[3%] w-[100px] sm:left-[6%] sm:w-[140px] md:left-[10%] md:w-[180px]"
      />
      <CornerIcon
        Icon={Blocks}
        delay={0.15}
        x={80}
        className="right-[1%] top-[4%] w-[120px] sm:right-[2%] sm:w-[160px] md:right-[4%] md:w-[210px]"
      />
      <CornerIcon
        Icon={Sparkles}
        delay={0.3}
        x={80}
        className="bottom-[8%] right-[3%] w-[130px] sm:right-[6%] sm:w-[170px] md:right-[10%] md:w-[220px]"
      />

      <div className="flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading text-center font-black uppercase leading-none tracking-tight"
              style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
            >
              About me
            </h2>
          </FadeIn>
          <AnimatedText
            text={ABOUT_TEXT}
            className="max-w-[560px] text-center font-medium leading-relaxed text-[#D7E2EA]"
            style={{ fontSize: "clamp(1rem, 2vw, 1.35rem)" }}
          />
        </div>
        <FadeIn delay={0.2} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}
