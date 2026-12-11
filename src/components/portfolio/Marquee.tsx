import { useEffect, useRef, useState } from "react";

interface Tile {
  src: string;
  alt: string;
  position: string;
}

const COVERS: Tile[] = [
  { src: "/keygate-cover.jpg", alt: "Keygate — capability-based access control for Stellar", position: "object-center" },
  { src: "/ezocha-cover.jpg", alt: "Ezocha Farm Services website", position: "object-center" },
  { src: "/vortex-logo.jpg", alt: "Vortex WhatsApp bot", position: "object-center" },
  { src: "/keygate-cover.jpg", alt: "Keygate demo", position: "object-left" },
  { src: "/ezocha-cover.jpg", alt: "Ezocha Farm gallery", position: "object-top" },
  { src: "/vortex-logo.jpg", alt: "Vortex logo", position: "object-top" },
  { src: "/keygate-cover.jpg", alt: "Keygate contracts", position: "object-right" },
  { src: "/ezocha-cover.jpg", alt: "Ezocha Farm produce", position: "object-bottom" },
  { src: "/vortex-logo.jpg", alt: "Vortex automation", position: "object-bottom" },
  { src: "/keygate-cover.jpg", alt: "Guarded CCTP bridge", position: "object-[25%_center]" },
  { src: "/ezocha-cover.jpg", alt: "Ezocha Farm services", position: "object-[75%_center]" },
];

const ROW_1 = COVERS.slice(0, 11);
const ROW_2 = [...COVERS.slice(3), ...COVERS.slice(0, 2)].slice(0, 10);

function MarqueeRow({
  tiles,
  translateX,
}: {
  tiles: Tile[];
  translateX: number;
}) {
  const tripled = [...tiles, ...tiles, ...tiles];
  // Pre-shift by one tile set (420px tile + 12px gap) so the scroll-driven
  // translation never exposes an empty edge.
  const baseShift = tiles.length * 432;
  return (
    <div
      className="flex gap-3"
      style={{
        transform: `translateX(${translateX}px)`,
        marginLeft: `-${baseShift}px`,
        willChange: "transform",
      }}
    >
      {tripled.map((tile, i) => (
        <img
          key={i}
          src={tile.src}
          alt={tile.alt}
          loading="lazy"
          draggable={false}
          className={`h-[270px] w-[420px] shrink-0 rounded-2xl object-cover ${tile.position}`}
        />
      ))}
    </div>
  );
}

export default function Marquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const section = sectionRef.current;
        if (!section) return;
        const sectionTop = section.offsetTop;
        setOffset(
          (window.scrollY - sectionTop + window.innerHeight) * 0.3,
        );
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40"
      aria-hidden="true"
    >
      <div className="flex flex-col gap-3">
        <MarqueeRow tiles={ROW_1} translateX={offset - 200} />
        <MarqueeRow tiles={ROW_2} translateX={-(offset - 200)} />
      </div>
    </section>
  );
}
