import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ContactButton, FadeIn, Magnet } from "./primitives";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  /* Scroll parallax: text scrolls away faster, the head stays and grows. */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.1]);
  const headY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const headScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);

  /* Cursor tilt: a few degrees toward the pointer, spring-smoothed so it
     lags gently instead of snapping. */
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 55, damping: 16, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 55, damping: 16, mass: 0.6 });
  const rotateY = useTransform(smoothX, [-1, 1], [-7, 7]);
  const rotateX = useTransform(smoothY, [-1, 1], [5, -5]);

  const onMouseMove = (e: React.MouseEvent) => {
    pointerX.set((e.clientX / window.innerWidth) * 2 - 1);
    pointerY.set((e.clientY / window.innerHeight) * 2 - 1);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={onMouseMove}
      className="relative flex h-screen flex-col"
      style={{ overflowX: "clip" }}
    >
      {/* Navbar + heading (parallax layer) */}
      <motion.div style={{ y: textY, opacity: textOpacity }}>
        <FadeIn delay={0} y={-20} as="header">
          <nav className="flex items-center justify-between px-6 pt-6 md:px-10 md:pt-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </FadeIn>

        <div className="overflow-hidden">
          <FadeIn delay={0.15} y={40}>
            <h1 className="hero-heading mt-6 w-full whitespace-nowrap text-center text-[14vw] font-black uppercase leading-none tracking-tight sm:mt-4 sm:text-[15vw] md:-mt-5 md:text-[16vw] lg:text-[17.5vw]">
              Hi, i&rsquo;m tee
            </h1>
          </FadeIn>
        </div>
      </motion.div>

      {/* 3D head — transparent cutout, floats over the headline */}
      <div className="absolute left-1/2 top-1/2 z-10 w-[260px] -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:w-[340px] sm:translate-y-0 md:w-[420px] lg:w-[500px]">
        <motion.div
          style={{ y: headY, scale: headScale, transformOrigin: "50% 100%" }}
        >
          <FadeIn delay={0.6} y={30}>
            <Magnet
              padding={150}
              strength={3}
              activeTransition="transform 0.3s ease-out"
              inactiveTransition="transform 0.6s ease-in-out"
            >
              <motion.div
                animate={{ y: [0, -9, 0] }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <motion.div
                  style={{ rotateX, rotateY, transformPerspective: 900 }}
                >
                  <img
                    src="/tee-3d-head.webp"
                    alt="3D character portrait of Tobechukwu Agbaji"
                    className="w-full select-none"
                    draggable={false}
                  />
                </motion.div>
              </motion.div>
            </Magnet>
          </FadeIn>
        </motion.div>
      </div>

      {/* Bottom bar (parallax layer) */}
      <motion.div
        className="mt-auto flex items-end justify-between px-6 pb-7 sm:pb-8 md:px-10 md:pb-10"
        style={{ y: textY, opacity: textOpacity }}
      >
        <FadeIn delay={0.35} y={20}>
          <p
            className="max-w-[160px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: "clamp(0.75rem, 1.4vw, 1.5rem)" }}
          >
            a software developer crafting striking and unforgettable products
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </motion.div>
    </section>
  );
}
