"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function FaqMotion({ children, ...props }) {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const head = el.querySelectorAll("[data-faq-head]");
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

      el.querySelectorAll("[data-faq-row]").forEach((row) => {
        const lines = row.querySelectorAll("[data-row-line]");
        const content = row.querySelectorAll("[data-row-content]");

        gsap
          .timeline({
            scrollTrigger: { trigger: row, start: "top 92%", once: true },
          })
          .fromTo(
            lines,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 1,
              ease: "power3.inOut",
              transformOrigin: "left center",
            }
          )
          .fromTo(
            content,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
            0.2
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