import ProcessMotion from "@/components/animations/ProcessMotion";
import { steps } from "@/data/process";

const outline = {
  color: "transparent",
  WebkitTextStroke: "1px rgb(138 141 136 / 0.7)",
};

export default function Process() {
  return (
    <ProcessMotion
      id="process"
      aria-labelledby="process-title"
      className="relative py-28 md:py-44"
    >
      <div className="container-site">
        {/* En-tête */}
        <header className="grid gap-y-8 md:grid-cols-12 md:gap-x-10">
          <p
            data-proc-head
            className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-stone md:col-span-3 md:pt-4"
          >
            <span className="text-neon">06</span>
            <span
              aria-hidden="true"
              className="mx-3 inline-block h-px w-8 bg-stone/60 align-middle"
            />
            Process
          </p>

          <div className="md:col-span-9">
            <h2
              id="process-title"
              data-proc-head
              className="text-[clamp(2.25rem,6vw,5.5rem)] leading-[1.02] tracking-[-0.035em]"
            >
              Un processus simple,
              <br />
              en <span className="text-green">cinq étapes</span>
              <span aria-hidden="true" className="text-neon">
                .
              </span>
              <span className="sr-only">.</span>
            </h2>
            <p
              data-proc-head
              className="mt-8 max-w-md text-base text-stone md:text-lg"
            >
              Chaque projet suit le même chemin, clair du premier échange
              jusqu&apos;à la mise en ligne.
            </p>
          </div>
        </header>

        {/* Étapes */}
        <ol
          data-proc-list
          aria-label="Les étapes d'un projet"
          className="relative mt-20 md:mt-32"
        >
          {/* Rail et fil de progression */}
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-[4px] top-0 block w-px bg-stone/35"
          />
          <span
            aria-hidden="true"
            data-proc-progress
            className="absolute bottom-0 left-[3.5px] top-0 block w-[2px] bg-gradient-to-b from-green to-neon"
          />

          {steps.map((step, i) => (
            <li
              key={step.title}
              data-proc-step
              className="relative pb-16 pl-10 last:pb-0 md:pb-24 md:pl-20"
            >
              {/* Repère sur le fil */}
              <span
                aria-hidden="true"
                data-proc-marker
                className="absolute left-0 top-[1.9rem] block h-[9px] w-[9px] border bg-neon border-neon md:top-[3.6rem]"
              />

              {/* Filet horizontal */}
              <span
                aria-hidden="true"
                data-row-line
                className="absolute left-10 right-0 top-0 block h-px bg-stone/45 md:left-20"
              />

              <div className="grid gap-y-3 pt-6 md:grid-cols-12 md:gap-x-10 md:pt-8">
                <p
                  data-row-content
                  aria-hidden="true"
                  className="text-[clamp(3.5rem,9vw,7.5rem)] font-extrabold leading-none tracking-[-0.04em] md:col-span-4"
                  style={outline}
                >
                  0{i + 1}
                </p>

                <div className="md:col-span-8 md:self-center">
                  <p
                    data-row-content
                    className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-stone"
                  >
                    Étape <span className="text-neon">0{i + 1}</span> / 0
                    {steps.length}
                  </p>
                  <h3
                    data-row-content
                    className="mt-4 text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.05] tracking-[-0.03em]"
                  >
                    {step.title}
                  </h3>
                  <p
                    data-row-content
                    className="mt-4 max-w-md text-base leading-relaxed text-stone"
                  >
                    {step.text}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </ProcessMotion>
  );
}