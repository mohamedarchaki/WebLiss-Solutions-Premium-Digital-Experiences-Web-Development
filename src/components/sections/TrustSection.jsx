import TrustMotion from "@/components/animations/TrustMotion";

const statement = [
  {
    text: "Un bon site, comme un bon costume, se joue au millimètre. Chez WebLiss, chaque projet est taillé",
  },
  { text: "sur mesure,", accent: true },
  { text: "pour une seule entreprise" },
];

const words = statement.flatMap((part) =>
  part.text
    .split(" ")
    .filter(Boolean)
    .map((word) => ({ word, accent: Boolean(part.accent) }))
);

const principles = [
  {
    title: "Précision",
    text: "Chaque marge, chaque alignement et chaque transition est décidé. Rien n'est laissé au hasard.",
  },
  {
    title: "Savoir-faire",
    text: "Une identité et un site pensés pour votre activité, avec le soin d'un travail fait main.",
  },
  {
    title: "Détail",
    text: "Typographie, espacements, micro-interactions : c'est là que se joue la qualité perçue.",
  },
  {
    title: "Suivi personnel",
    text: "Chaque projet est suivi de près, de la première discussion jusqu'à la livraison.",
  },
];

// Graduations : petits traits tous les 12 px, grands tous les 60 px
const tapeStyle = {
  backgroundImage:
    "repeating-linear-gradient(to right, rgb(138 141 136 / 0.55) 0 1px, transparent 1px 12px), repeating-linear-gradient(to right, rgb(138 141 136 / 0.9) 0 1px, transparent 1px 60px)",
  backgroundSize: "100% 5px, 100% 11px",
  backgroundRepeat: "no-repeat",
};

function Rule({ position = "top", accent = true }) {
  return (
    <span
      aria-hidden="true"
      data-row-line
      className={`absolute inset-x-0 block h-px bg-stone/45 ${
        position === "top" ? "top-0" : "bottom-0"
      }`}
    >
      {accent && (
        <span className="absolute left-0 top-[-0.5px] block h-[2px] w-10 bg-neon" />
      )}
    </span>
  );
}

export default function TrustSection() {
  return (
    <TrustMotion
      id="philosophie"
      aria-labelledby="trust-title"
      className="relative py-28 md:py-44"
    >
      <div className="container-site">
        {/* Mètre de couturier */}
        <div aria-hidden="true" className="mb-14 md:mb-24">
          <div
            data-trust-tape
            className="relative h-3 border-t border-stone/60"
            style={tapeStyle}
          >
            <span className="absolute left-0 top-[-1px] block h-3 w-[2px] bg-neon" />
          </div>
        </div>

        <div className="grid gap-y-10 md:grid-cols-12 md:gap-x-10">
          {/* Étiquette fixe sur desktop */}
          <div className="md:col-span-3">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-stone md:sticky md:top-32">
              <span className="text-neon">02</span>
              <span
                aria-hidden="true"
                className="mx-3 inline-block h-px w-8 bg-stone/60 align-middle"
              />
              Philosophie
            </p>
          </div>

          <div className="md:col-span-9">
            {/* Manifeste */}
            <h2
              id="trust-title"
              data-trust-statement
              className="max-w-[22ch] text-pretty text-[clamp(1.9rem,4.6vw,4rem)] leading-[1.1] tracking-[-0.03em] sm:max-w-none xl:max-w-[26ch]"
            >
              {words.map(({ word, accent }, i) => (
                <span key={i}>
                  {accent ? (
                    <span className="text-green">{word}</span>
                  ) : (
                    <span data-trust-word>{word}</span>
                  )}{" "}
                </span>
              ))}
              <span aria-hidden="true" className="text-neon">
                .
              </span>
              <span className="sr-only">.</span>
            </h2>

            {/* Principes */}
            <ul aria-label="Nos principes" className="mt-20 md:mt-32">
              {principles.map((item, i) => (
                <li
                  key={item.title}
                  data-trust-row
                  className="relative py-9 md:py-12"
                >
                  <Rule />
                  {i === principles.length - 1 && (
                    <Rule position="bottom" accent={false} />
                  )}

                  <div className="grid gap-4 md:grid-cols-9 md:items-baseline md:gap-10">
                    <div
                      data-row-content
                      className="flex items-baseline gap-4 md:col-span-5"
                    >
                      <span className="w-6 shrink-0 font-mono text-xs text-neon">
                        0{i + 1}
                      </span>
                      <h3 className="text-2xl tracking-tight md:text-4xl">
                        {item.title}
                      </h3>
                    </div>
                    <p
                      data-row-content
                      className="max-w-sm pl-10 text-sm leading-relaxed text-stone md:col-span-4 md:pl-0 md:text-base"
                    >
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </TrustMotion>
  );
}