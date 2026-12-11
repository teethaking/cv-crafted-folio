interface Tile {
  src: string;
  alt: string;
  position: string;
}

const ROW_1: Tile[] = [
  { src: "/keygate-cover.jpg", alt: "Keygate — capability-based access control for Stellar", position: "object-center" },
  { src: "/og-grantstream.png", alt: "GrantStream — on-chain grant milestone disbursement", position: "object-left" },
  { src: "/ezocha-cover.jpg", alt: "Ezocha Farm Services website", position: "object-center" },
  { src: "/og-bountyhex.png", alt: "BountyHex — trustless open-source bounties on Stellar", position: "object-left" },
  { src: "/vortex-logo.jpg", alt: "Vortex WhatsApp bot", position: "object-center" },
  { src: "/og-qie-merchantpay.png", alt: "QIE MerchantPay — merchant POS for QIE crypto payments", position: "object-left" },
];

const ROW_2: Tile[] = [
  { src: "/og-hydra-pay.png", alt: "Hydra Pay — programmable capital waterfalls on Drips Network v2", position: "object-left" },
  { src: "/vortex-logo.jpg", alt: "Vortex AI assistant", position: "object-top" },
  { src: "/og-paystream.png", alt: "PayStream — TypeScript payments project", position: "object-left" },
  { src: "/keygate-cover.jpg", alt: "Guarded CCTP bridge", position: "object-right" },
  { src: "/og-grantstream.png", alt: "GrantStream on GitHub", position: "object-right" },
  { src: "/ezocha-cover.jpg", alt: "Ezocha Farm gallery", position: "object-bottom" },
];

function MarqueeRow({
  tiles,
  direction,
  duration,
}: {
  tiles: Tile[];
  direction: "left" | "right";
  duration: string;
}) {
  // Two identical halves; the keyframes translate by -50% for a seamless loop.
  return (
    <div className="group overflow-hidden">
      <div
        className={`flex w-max group-hover:[animation-play-state:paused] ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
        style={{ animationDuration: duration, willChange: "transform" }}
      >
        {[0, 1].map((half) => (
          <div key={half} className="flex gap-3 pr-3" aria-hidden={half === 1}>
            {tiles.map((tile, i) => (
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
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section
      className="overflow-hidden bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40"
      aria-hidden="true"
    >
      <div className="flex flex-col gap-3">
        <MarqueeRow tiles={ROW_1} direction="left" duration="46s" />
        <MarqueeRow tiles={ROW_2} direction="right" duration="54s" />
      </div>
    </section>
  );
}
