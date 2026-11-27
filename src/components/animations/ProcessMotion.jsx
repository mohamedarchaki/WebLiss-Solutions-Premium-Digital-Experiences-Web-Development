"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ProcessMotion({ children, ...props }) {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // En-tête
      const head = el.querySelectorAll("[data-proc-head]");
      if (head.length) {
        gsap.fromTo(
          head,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.1,
            scrollTrigger: { trigger: head[0], start: "top 88%", once: true },
          }
        );
      }

      // Le fil se dessine avec le scroll
      const list = el.querySelector("[data-proc-list]");
      const progress = el.querySelector("[data-proc-progress]");
      if (list && progress) {
        gsap.fromTo(
          progress,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: list,
              start: "top 60%",
              end: "bottom 60%",
              scrub: true,
            },
          }
        );
      }

      el.querySelectorAll("[data-proc-step]").forEach((step) => {
        const marker = step.querySelector("[data-proc-marker]");
        const line = step.querySelector("[data-row-line]");
        const content = step.querySelectorAll("[data-row-content]");

        // Le repère s'allume au passage du fil, et s'éteint en remontant
        if (marker) {
          gsap.fromTo(
            marker,
            { backgroundColor: "#141414", borderColor: "#8a8d88" },
            {
              backgroundColor: "#12e471",
              borderColor: "#12e471",
              duration: 0.3,
              scrollTrigger: {
                trigger: step,
                start: "top 60%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }

        // Le filet se trace, puis le contenu monte (une seule fois)
        gsap
          .timeline({
            scrollTrigger: { trigger: step, start: "top 85%", once: true },
          })
          .fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 1.1,
              ease: "power3.inOut",
              transformOrigin: "left center",
            }
          )
          .fromTo(
            content,
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
              stagger: 0.08,
            },
            0.25
          );
      });
    });

    let cancelled = false;
    const refresh = () => {
      if (!cancelled) ScrollTrigger.refresh();
    };
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      cancelled = true;
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, []);

  return (
    <section ref={root} {...props}>
      {children}
    </section>
  );
}