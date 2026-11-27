"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HeroMotion({ children, ...props }) {
  const root = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl
          // Méta, repères, liste des disciplines
          .fromTo(
            ".hero-fade",
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 },
            0.2
          )
          // Titre : balayage gauche → droite, comme un coup de ciseaux
          .fromTo(
            ".hero-line",
            { clipPath: "inset(-15% 100% -15% 0%)", y: 28 },
            {
              clipPath: "inset(-30% -10% -200% -10%)",
              y: 0,
              duration: 1.3,
              stagger: 0.14,
              ease: "power3.inOut",
            },
            0.1
          )
          // Le sourire se dessine, puis le point arrive
          .fromTo(
            ".hero-arc",
            { clipPath: "inset(-60% 100% -60% 0%)" },
            {
              clipPath: "inset(-60% -10% -60% -10%)",
              duration: 1.1,
              ease: "power2.inOut",
            },
            1.05
          )
          .fromTo(
            ".hero-dot",
            { opacity: 0, scale: 0 },
            { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(3)" },
            ">-0.25"
          )
          .fromTo(
            ".hero-sign",
            { opacity: 0, y: 8 },
            { opacity: 1, y: 0, duration: 0.8 },
            "<0.15"
          )
          // Texte, CTA, couture
          .fromTo(
            ".hero-fade-late",
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.9, stagger: 0.1 },
            1.0
          )
          // Index des réalisations
          .fromTo(
            ".hero-index",
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
            1.4
          );

        // Dérive très légère du motif zellige
        gsap.to("[data-hero-parallax]", {
          y: 80,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      },
      root
    );

    return () => mm.revert();
  }, []);

  return (
    <section ref={root} {...props}>
      {children}
    </section>
  );
}