import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ServicesMotion from "@/components/animations/ServicesMotion";
import Button from "@/components/ui/Button";
import { services } from "@/data/services";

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

export default function Services() {
  return (
    <ServicesMotion
      id="services"
      aria-labelledby="services-title"
      className="relative py-28 md:py-44"
    >
      <div className="container-site grid gap-y-16 md:grid-cols-12 md:gap-x-10">
        {/* Bloc fixe à gauche sur desktop */}
        <div className="md:col-span-5">
          <div className="md:sticky md:top-32">
            <p
              data-svc-head
              className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-stone"
            >
              <span className="text-neon">04</span>
              <span
                aria-hidden="true"
                className="mx-3 inline-block h-px w-8 bg-stone/60 align-middle"
              />
              Services
            </p>

            <h2
              id="services-title"
              data-svc-head
              className="mt-8 text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.02] tracking-[-0.035em]"
            >
              Cinq services,
              <br />
              un même niveau{" "}
              <span className="text-green">d&apos;exigence</span>
              <span aria-hidden="true" className="text-neon">
                .
              </span>
              <span className="sr-only">.</span>
            </h2>

            <p
              data-svc-head
              className="mt-8 max-w-sm text-base text-stone md:text-lg"
            >
              De l&apos;identité visuelle au site web, WebLiss prend en charge
              votre présence digitale de bout en bout.
            </p>

            <div data-svc-head className="mt-10">
              <Button href="/contact" variant="secondary">
                Discuter de mon projet
              </Button>
            </div>
          </div>
        </div>

        {/* Liste des services */}
        <ul aria-label="Nos services" className="md:col-span-7">
          {services.map((service, i) => (
            <li key={service.slug} data-svc-row className="relative">
              <Rule />
              {i === services.length - 1 && (
                <Rule position="bottom" accent={false} />
              )}

              <Link
                href={service.href}
                className="group relative flex items-start gap-5 py-9 md:gap-8 md:py-11"
              >
                {/* Filet néon au survol */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-neon transition-transform duration-500 group-hover:scale-x-100"
                />

                <span
                  data-row-content
                  className="w-6 shrink-0 pt-2 font-mono text-xs text-neon md:pt-3"
                >
                  0{i + 1}
                </span>

                <div className="min-w-0 flex-1">
                  <h3
                    data-row-content
                    className="text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.1] tracking-[-0.02em]"
                  >
                    <span className="inline-block transition-transform duration-500 ease-out group-hover:translate-x-3">
                      {service.name}
                    </span>
                  </h3>

                  <p
                    data-row-content
                    className="mt-4 max-w-md text-sm leading-relaxed text-stone md:text-base"
                  >
                    {service.value}
                  </p>

                  <ul
                    data-row-content
                    aria-label="Périmètre"
                    className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-stone"
                  >
                    {service.scope.map((s) => (
                      <li key={s} className="flex items-center gap-2">
                        <span aria-hidden="true" className="text-neon">
                          +
                        </span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                <span
                  data-row-content
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center border border-stone/45 text-stone transition-colors duration-300 group-hover:border-neon group-hover:text-neon"
                >
                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </ServicesMotion>
  );
}