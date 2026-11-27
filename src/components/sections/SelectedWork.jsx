import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SelectedWorkMotion from "@/components/animations/SelectedWorkMotion";
import ProjectCard from "@/components/ui/ProjectCard";
import { projects } from "@/data/projects";

const layouts = ["left", "right", "narrow"];

export default function SelectedWork() {
  return (
    <SelectedWorkMotion
      id="work"
      aria-labelledby="work-title"
      className="relative py-28 md:py-44"
    >
      <div className="container-site">
        {/* En-tête */}
        <header
          data-work-header
          className="grid gap-y-8 md:grid-cols-12 md:gap-x-10"
        >
          <p
            data-work-head
            className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-stone md:col-span-3 md:pt-4"
          >
            <span className="text-neon">03</span>
            <span
              aria-hidden="true"
              className="mx-3 inline-block h-px w-8 bg-stone/60 align-middle"
            />
            Réalisations
          </p>

          <div className="md:col-span-9">
            <h2
              id="work-title"
              data-work-head
              className="text-[clamp(2.25rem,6vw,5.5rem)] leading-[1.02] tracking-[-0.035em]"
            >
              Réalisations
              <br />
              <span className="text-green">sélectionnées</span>
              <span aria-hidden="true" className="text-neon">
                .
              </span>
            </h2>
            <p
              data-work-head
              className="mt-8 max-w-md text-base text-stone md:text-lg"
            >
              Trois projets, trois secteurs, une même exigence du détail.
            </p>
          </div>
        </header>

        {/* Projets */}
        <div className="mt-20 flex flex-col gap-28 md:mt-32 md:gap-40">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={i}
              total={projects.length}
              layout={layouts[i % layouts.length]}
            />
          ))}
        </div>

        {/* Lien vers toutes les réalisations */}
        <div className="relative mt-28 border-t border-stone/45 pt-8 md:mt-40">
          <span
            aria-hidden="true"
            className="absolute left-0 top-[-1px] block h-[2px] w-10 bg-neon"
          />
          <Link
            href="/work"
            className="group inline-flex items-center gap-3 text-lg font-extrabold tracking-tight transition-colors duration-300 hover:text-neon md:text-2xl"
          >
            Voir toutes les réalisations
            <ArrowRight
              size={22}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </SelectedWorkMotion>
  );
}