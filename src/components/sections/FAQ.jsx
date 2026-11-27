import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FaqMotion from "@/components/animations/FaqMotion";
import { faq } from "@/data/faq";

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

export default function FAQ() {
  return (
    <FaqMotion
      id="faq"
      aria-labelledby="faq-title"
      className="relative py-28 md:py-44"
    >
      <div className="container-site">
        {/* En-tête */}
        <header className="grid gap-y-10 md:grid-cols-12 md:items-end md:gap-x-10">
          <div className="md:col-span-8">
            <p
              data-faq-head
              className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-stone"
            >
              <span className="text-neon">07</span>
              <span
                aria-hidden="true"
                className="mx-3 inline-block h-px w-8 bg-stone/60 align-middle"
              />
              FAQ
            </p>
            <h2
              id="faq-title"
              data-faq-head
              className="mt-8 text-[clamp(2.25rem,6vw,5.5rem)] leading-[1.02] tracking-[-0.035em]"
            >
              Questions
              <br />
              <span className="text-green">fréquentes</span>
              <span aria-hidden="true" className="text-neon">
                .
              </span>
              <span className="sr-only">.</span>
            </h2>
          </div>

          <div data-faq-head className="md:col-span-4 md:pb-3">
            <p className="max-w-xs text-base text-stone">
              Une autre question sur votre projet ?
            </p>
            <Link
              href="/contact"
              className="group relative mt-4 inline-flex items-center gap-2 py-2 text-sm font-medium tracking-wide"
            >
              Écrivez-nous
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-stone/50" />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-neon transition-transform duration-500 group-hover:scale-x-100"
              />
            </Link>
          </div>
        </header>

        {/* Questions */}
        <ul aria-label="Questions fréquentes" className="mt-20 md:mt-28">
          {faq.map((item, i) => (
            <li key={item.question} data-faq-row className="relative">
              <Rule />
              {i === faq.length - 1 && <Rule position="bottom" accent={false} />}

              <details name="faq" open={i === 0} className="group">
                <summary
                  data-row-content
                  className="relative flex cursor-pointer list-none items-start gap-5 py-8 md:gap-8 md:py-10 [&::-webkit-details-marker]:hidden"
                >
                  {/* Filet néon au survol */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -top-px h-px origin-left scale-x-0 bg-neon transition-transform duration-500 group-hover:scale-x-100"
                  />

                  <span className="w-6 shrink-0 pt-1.5 font-mono text-xs text-neon md:pt-2.5">
                    0{i + 1}
                  </span>

                  <h3 className="min-w-0 flex-1 text-[clamp(1.15rem,2.3vw,1.75rem)] leading-[1.25] tracking-[-0.015em]">
                    {item.question}
                  </h3>

                  <span
                    aria-hidden="true"
                    className="relative flex h-11 w-11 shrink-0 items-center justify-center border border-stone/45 text-stone transition-colors duration-300 group-hover:border-neon group-hover:text-neon"
                  >
                    <span className="absolute block h-px w-4 bg-current" />
                    <span className="absolute block h-4 w-px bg-current transition-transform duration-300 group-open:scale-y-0" />
                  </span>
                </summary>

                <div className="faq-answer pb-10 pl-11 pr-0 md:pb-12 md:pl-14 md:pr-20">
                  <p className="max-w-xl text-base leading-relaxed text-stone">
                    {item.answer}
                  </p>
                </div>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </FaqMotion>
  );
}