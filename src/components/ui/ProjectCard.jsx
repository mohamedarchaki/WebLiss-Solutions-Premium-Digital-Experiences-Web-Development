import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const layouts = {
  left: {
    figure: "lg:col-span-8",
    info: "lg:col-span-4 lg:col-start-9",
  },
  right: {
    figure: "lg:col-span-8 lg:col-start-5 lg:row-start-1",
    info: "lg:col-span-4 lg:col-start-1 lg:row-start-1",
  },
  narrow: {
    figure: "lg:col-span-7 lg:col-start-2",
    info: "lg:col-span-3 lg:col-start-10",
  },
};

export default function ProjectCard({ project, index, total, layout = "left" }) {
  const l = layouts[layout];
  const n = String(index + 1).padStart(2, "0");
  const t = String(total).padStart(2, "0");
  const href = `/work/${project.slug}`;

  return (
    <article
      data-work-item
      className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-10"
    >
      {/* Image */}
      <div className={l.figure}>
        <Link
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          className="group block"
        >
          <div
            data-work-frame
            className="relative aspect-[4/3] overflow-hidden border border-stone/40 bg-graphite transition-colors duration-500 group-hover:border-neon/70 md:aspect-[16/10]"
          >
            <div data-work-media className="absolute inset-0">
              <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 66vw, 100vw"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between p-6 md:p-10">
                    <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-stone">
                      Capture à venir
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[clamp(5rem,16vw,12rem)] font-extrabold leading-none tracking-tighter text-ivory/[0.06]"
                    >
                      {n}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Link>
      </div>

      {/* Informations */}
      <div data-work-info className={`${l.info} lg:self-end`}>
        <div
          data-work-reveal
          className="relative flex items-center justify-between border-t border-stone/45 pt-5 font-mono text-xs"
        >
          <span
            aria-hidden="true"
            className="absolute left-0 top-[-1px] block h-[2px] w-10 bg-neon"
          />
          <p>
            <span className="text-neon">{n}</span>
            <span className="text-stone"> / {t}</span>
          </p>
          <p className="uppercase tracking-[0.16em] text-stone">
            {project.sector}
          </p>
        </div>

        <h3
          data-work-reveal
          className="mt-8 text-[clamp(1.9rem,3.2vw,3rem)] leading-[1.05] tracking-[-0.03em]"
        >
          {project.name}
        </h3>

        <p
          data-work-reveal
          className="mt-4 max-w-sm text-sm leading-relaxed text-stone md:text-base"
        >
          {project.description}
        </p>

        {project.services?.length > 0 && (
          <ul
            data-work-reveal
            aria-label="Services réalisés"
            className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-stone"
          >
            {project.services.map((s) => (
              <li key={s} className="flex items-center gap-2">
                <span aria-hidden="true" className="text-neon">+</span>
                {s}
              </li>
            ))}
          </ul>
        )}

        <Link
          data-work-reveal
          href={href}
          aria-label={`Voir le projet ${project.name}`}
          className="group relative mt-8 inline-flex items-center gap-2 py-2 text-sm font-medium tracking-wide"
        >
          Voir le projet
          <ArrowUpRight
            size={16}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-stone/50" />
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-neon transition-transform duration-500 group-hover:scale-x-100"
          />
        </Link>
      </div>
    </article>
  );
}