"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function TrustMotion({ children, ...props }) {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. Le mètre se déroule une seule fois
      const tape = el.querySelector("[data-trust-tape]");
      if (tape) {
        gsap.fromTo(
          tape,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.4,
            ease: "power3.inOut",
            transformOrigin: "left center",
            scrollTrigger: { trigger: tape, start: "top 92%", once: true },
          }
        );
      }

      // 2. Lecture guidée : Stone → Ivory, toujours lisible
      const words = el.querySelectorAll("[data-trust-word]");
      const statement = el.querySelector("[data-trust-statement]");
      if (words.length && statement) {
        gsap.fromTo(
          words,
          { color: "#8a8d88" },
          {
            color: "#f2efe8",
            ease: "none",
            duration: 0.4,
            stagger: 0.1,
            scrollTrigger: {
              trigger: statement,
              start: "top 80%",
              end: "bottom 50%",
              scrub: 0.4,
            },
          }
        );
      }

      // 3. Chaque principe : le filet se trace, puis le contenu monte
      el.querySelectorAll("[data-trust-row]").forEach((row) => {
        const lines = row.querySelectorAll("[data-row-line]");
        const content = row.querySelectorAll("[data-row-content]");

        gsap
          .timeline({
            scrollTrigger: { trigger: row, start: "top 88%", once: true },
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

    // Recalcule les positions une fois polices et images chargées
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