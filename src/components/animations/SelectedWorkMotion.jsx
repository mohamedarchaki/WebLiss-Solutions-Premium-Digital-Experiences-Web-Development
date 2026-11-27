"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SelectedWorkMotion({ children, ...props }) {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    // Révélations (tous écrans, mouvement autorisé)
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const header = el.querySelector("[data-work-header]");
      if (header) {
        gsap.fromTo(
          header.querySelectorAll("[data-work-head]"),
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.1,
            scrollTrigger: { trigger: header, start: "top 88%", once: true },
          }
        );
      }

      el.querySelectorAll("[data-work-item]").forEach((item) => {
        const frame = item.querySelector("[data-work-frame]");
        const media = item.querySelector("[data-work-media]");
        const reveals = item.querySelectorAll("[data-work-reveal]");

        // Image : rideau de haut en bas + léger zoom arrière
        if (frame && media) {
          gsap.fromTo(
            frame,
            { clipPath: "inset(0% 0% 100% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.3,
              ease: "power3.inOut",
              clearProps: "clipPath",
              scrollTrigger: { trigger: item, start: "top 82%", once: true },
            }
          );
          gsap.fromTo(
            media,
            { scale: 1.22 },
            {
              scale: 1.1,
              duration: 1.6,
              ease: "power3.out",
              scrollTrigger: { trigger: item, start: "top 82%", once: true },
            }
          );
        }

        // Texte : une seule montée, décalée
        gsap.fromTo(
          reveals,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.08,
            delay: 0.25,
            scrollTrigger: { trigger: item, start: "top 70%", once: true },
          }
        );
      });
    });

    // Parallaxe discret : desktop et tablette larges seulement
    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        el.querySelectorAll("[data-work-item]").forEach((item) => {
          const frame = item.querySelector("[data-work-frame]");
          const media = item.querySelector("[data-work-media]");
          if (!frame || !media) return;

          gsap.fromTo(
            media,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: frame,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });
      }
    );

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