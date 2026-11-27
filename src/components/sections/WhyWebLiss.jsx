import Link from "next/link";
import { ArrowRight } from "lucide-react";
import WhyMotion from "@/components/animations/WhyMotion";

const reasons = [
  {
    title: "Une communication directe",
    text: "Des échanges simples et clairs, du premier rendez-vous jusqu'à la livraison.",
  },
  {
    title: "Une identité cohérente partout",
    text: "Logo, site web et réseaux sociaux parlent le même langage visuel. Votre image reste reconnaissable à chaque point de contact.",
  },
  {
    title: "Pensé pour les métiers à forte identité",
    text: "Barbiers, tailleurs, horlogers, restaurateurs : nous travaillons pour les activités où l'image fait toute la différence.",
  },
  {
    title: "La qualité avant la quantité",
    text: "Nous privilégions peu de projets, bien faits, pour consacrer à chacun le temps qu'il mérite.",
  },
];

// Alternance gauche / droite : une diagonale de lecture, pas une grille
const positions = [
  "md:col-start-1",
  "md:col-start-6",
  "md:col-start-1",
  "md:col-start-6",
];

export default function WhyWebLiss() {
  return (
    <WhyMotion
      id="pourquoi-webliss"
      aria-labelledby="why-title"
      className="relative bg-ivory py-28 text-black md:py-44 [&_a:focus-visible]:outline-black"
    >
      <div className="container-site">
        {/* En-tête */}
        <header className="grid gap-y-8 md:grid-cols-12 md:gap-x-10">
          <p
            data-why-head
            className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-black/70 md:col-span-3 md:pt-4"
          >
            <span className="font-medium text-green">05</span>
            <span
              aria-hidden="true"
              className="mx-3 inline-block h-px w-8 bg-black/40 align-middle"
            />
            Pourquoi WebLiss
          </p>

          <h2
            id="why-title"
            data-why-head
            className="text-[clamp(2.25rem,6vw,5.5rem)] leading-[1.02] tracking-[-0.035em] md:col-span-9"
          >
            Pourquoi choisir
            <br />
            <span className="text-green">WebLiss</span>
            <span aria-hidden="true" className="text-green">
              .
            </span>
            <span className="sr-only">.</span>
          </h2>
        </header>

        {/* Quatre raisons, en escalier */}
        <ul
          aria-label="Ce qui distingue WebLiss"
          className="mt-20 grid gap-y-16 md:mt-32 md:grid-cols-12 md:gap-x-10 md:gap-y-24"
        >
          {reasons.map((item, i) => (
            <li
              key={item.title}
              data-why-row
              className={`relative pt-6 md:col-span-7 ${positions[i]}`}
            >
              <span
                aria-hidden="true"
                data-row-line
                className="absolute inset-x-0 top-0 block h-px bg-black/40"
              >
                <span className="absolute left-0 top-[-0.5px] block h-[2px] w-10 bg-green" />
              </span>

              <p
                data-row-content
                className="font-mono text-xs font-medium text-black"
              >
                0{i + 1}
                <span className="text-black/50"> / 0{reasons.length}</span>
              </p>

              <h3
                data-row-content
                className="mt-6 text-[clamp(1.6rem,3vw,2.5rem)] leading-[1.08] tracking-[-0.025em]"
              >
                {item.title}
              </h3>

              <p
                data-row-content
                className="mt-4 max-w-md text-base leading-relaxed text-black/70"
              >
                {item.text}
              </p>
            </li>
          ))}
        </ul>

        {/* Lien */}
        <div className="mt-24 md:mt-32">
          <Link
            href="/about"
            className="group relative inline-flex items-center gap-3 py-2 text-base font-medium tracking-wide"
          >
            Découvrir l&apos;agence
            <ArrowRight
              size={18}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-black/40" />
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-green transition-transform duration-500 group-hover:scale-x-100"
            />
          </Link>
        </div>
      </div>
    </WhyMotion>
  );
}