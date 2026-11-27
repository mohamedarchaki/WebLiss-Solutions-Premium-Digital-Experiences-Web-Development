"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ServicesMotion({ children, ...props }) {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Bloc d'introduction
      const head = el.querySelectorAll("[data-svc-head]");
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

      // Chaque service : le filet se trace, puis le contenu monte
      el.querySelectorAll("[data-svc-row]").forEach((row) => {
        const lines = row.querySelectorAll("[data-row-line]");
        const content = row.querySelectorAll("[data-row-content]");

        gsap
          .timeline({
            scrollTrigger: { trigger: row, start: "top 90%", once: true },
          })
          .fromTo(
            lines,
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