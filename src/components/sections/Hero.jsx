import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import HeroMotion from "@/components/animations/HeroMotion";
import { projects } from "@/data/projects";

const patternMask =
  "radial-gradient(ellipse 70% 90% at 88% 15%, black, transparent 72%)";

const disciplines = [
  "Identité visuelle",
  "Design web",
  "Développement",
  "Social media",
];

// Repères de coupe autour du titre
const corner =
  "hero-fade pointer-events-none absolute hidden h-3 w-3 border-stone/60 md:block";

export default function Hero() {
  return (
    <HeroMotion
      id="hero"
      aria-labelledby="hero-title"
      className="relative flex min-h-svh flex-col overflow-hidden pt-20"
    >
      <noscript>
        <style>{`.hero-line,.hero-arc{clip-path:none!important}.hero-fade,.hero-fade-late,.hero-index,.hero-sign{opacity:1!important}.hero-dot{opacity:1!important;transform:none!important}`}</style>
      </noscript>

      {/* Motif zellige : tessellation d'étoiles à 8 branches, très discret */}
      <div
        aria-hidden="true"
        data-hero-parallax
        className="absolute inset-x-0 -top-24 bottom-0"
        style={{ maskImage: patternMask, WebkitMaskImage: patternMask }}
      >
        <svg className="h-full w-full">
          <defs>
            <pattern
              id="hero-zellige"
              width="72"
              height="72"
              patternUnits="userSpaceOnUse"
            >
              <g fill="none" stroke="#8a8d88" strokeOpacity="0.1">
                <rect x="10.5" y="10.5" width="51" height="51" />
                <rect
                  x="10.5"
                  y="10.5"
                  width="51"
                  height="51"
                  transform="rotate(45 36 36)"
                />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-zellige)" />
        </svg>
      </div>

      <div className="container-site relative z-10 flex flex-1 flex-col justify-between gap-12 pb-10 pt-8 md:pt-12">
        {/* Métadonnées */}
        <div className="hero-fade flex items-center justify-between font-mono text-[0.7rem] uppercase tracking-[0.18em] text-stone">
          <p className="flex items-center gap-3">
            <span className="text-neon">01</span>
            <span aria-hidden="true" className="h-px w-8 bg-stone/50" />
            Agence digitale
          </p>
          <p>Marrakech, Maroc</p>
        </div>

        {/* Titre : la pièce principale */}
        <div className="relative pb-8 md:pb-16 xl:pb-24">
          <span aria-hidden="true" className={`${corner} -left-3 -top-3 border-l border-t`} />
          <span aria-hidden="true" className={`${corner} -right-3 -top-3 border-r border-t`} />
          <span aria-hidden="true" className={`${corner} -bottom-3 -left-3 border-b border-l`} />
          <span aria-hidden="true" className={`${corner} -bottom-3 -right-3 border-b border-r`} />

          <ul
            aria-label="Disciplines"
            className="hero-fade absolute right-0 top-1 hidden font-mono text-[0.7rem] uppercase tracking-[0.18em] text-stone xl:block"
          >
            {disciplines.map((d) => (
              <li key={d} className="flex items-center gap-3 py-1">
                <span aria-hidden="true" className="text-neon">+</span>
                {d}
              </li>
            ))}
          </ul>

          <h1
            id="hero-title"
            className="text-[clamp(2.5rem,min(11.5vw,15svh),9rem)] leading-[0.95] tracking-[-0.035em]"
          >
            <span className="hero-line block w-fit text-stone">
              Le digital,
            </span>
            <span className="hero-line block w-fit">taillé pour</span>
            <span className="hero-line block w-fit">
              les{" "}
              <span className="relative inline-block text-green">
                gentlemen
                {/* Le sourire de la marque, sous le mot */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 30"
                  preserveAspectRatio="none"
                  className="hero-arc pointer-events-none absolute left-[3%] top-full mt-[0.12em] h-[0.3em] w-[96%] overflow-visible"
                >
                  <defs>
                    <linearGradient
                      id="hero-smile"
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="0"
                    >
                      <stop offset="0" stopColor="#04a63a" />
                      <stop offset="1" stopColor="#12e471" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M1 7 C28 30 68 30 99 1"
                    fill="none"
                    stroke="url(#hero-smile)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    className="[stroke-width:2px] md:[stroke-width:3px]"
                  />
                </svg>
                <span
                  aria-hidden="true"
                  className="hero-sign pointer-events-none absolute right-0 top-full mt-[0.4em] hidden whitespace-nowrap font-script text-[2rem] font-normal leading-none tracking-normal text-ivory md:block"
                >
                  sur mesure
                </span>
              </span>
              {/* Le point final, c'est le point de la marque */}
              <span
                aria-hidden="true"
                className="hero-dot ml-[0.05em] inline-block h-[0.14em] w-[0.14em] rounded-full bg-neon align-baseline"
              />
              <span className="sr-only">.</span>
            </span>
          </h1>
        </div>

        {/* Ligne de couture + texte + CTA */}
        <div>
          <div
            aria-hidden="true"
            className="hero-fade-late mb-8 border-t border-dashed border-stone/30"
          />
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <p className="hero-fade-late max-w-md text-base text-stone md:col-span-6 md:text-lg xl:col-span-5">
              Sites web, identités visuelles et expériences digitales pour les
              barbiers, tailleurs, horlogers, restaurants et marques à forte
              identité.
            </p>

            <div className="hero-fade-late flex flex-wrap items-center gap-x-8 gap-y-4 md:col-span-6 md:justify-end xl:col-span-5 xl:col-start-8">
              <Link
                href="/contact"
                className="group flex w-full items-stretch bg-neon text-black transition-colors duration-300 hover:bg-ivory sm:inline-flex sm:w-auto"
              >
                <span className="flex-1 px-6 py-4 text-sm font-medium tracking-wide">
                  Demander un audit gratuit
                </span>
                <span className="flex w-14 items-center justify-center border-l border-black/20">
                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </Link>

              <Link
                href="/work"
                className="group relative inline-flex w-fit py-2 text-sm font-medium tracking-wide text-ivory"
              >
                Voir les réalisations
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-stone/50" />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-neon transition-transform duration-500 group-hover:scale-x-100"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Index des réalisations */}
      <div className="container-site relative z-10">
        <div className="relative border-t border-stone/20">
          <p
            id="hero-work-label"
            className="hero-index absolute -top-[0.6rem] left-0 bg-black pr-3 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-stone"
          >
            Réalisations sélectionnées
          </p>

          <ul aria-labelledby="hero-work-label" className="grid md:grid-cols-3">
            {projects.map((p, i) => (
              <li
                key={p.slug}
                className={`hero-index border-stone/15 ${
                  i > 0 ? "border-t md:border-l md:border-t-0 md:pl-8" : ""
                }`}
              >
                <Link
                  href="/work"
                  className="group flex items-center justify-between gap-4 py-6"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-stone">
                      0{i + 1}
                    </span>
                    <span>
                      <span className="block text-base font-extrabold tracking-tight transition-colors duration-300 group-hover:text-neon md:text-lg">
                        {p.name}
                      </span>
                      <span className="mt-1 block font-mono text-[0.68rem] uppercase tracking-[0.16em] text-stone">
                        {p.sector}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-stone transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-neon"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </HeroMotion>
  );
}