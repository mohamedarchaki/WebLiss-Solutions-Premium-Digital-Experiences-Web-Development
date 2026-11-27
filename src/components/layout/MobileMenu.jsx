"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { navLinks, ctaLink } from "@/data/navigation";
import Button from "@/components/ui/Button";

export default function MobileMenu({ open, onClose, pathname }) {
  const panelRef = useRef(null);

  // Bloque le scroll de la page et gère la touche Échap
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div
      id="mobile-menu"
      ref={panelRef}
      inert={!open}
      aria-hidden={!open}
      className={`fixed inset-0 z-40 flex flex-col bg-black pt-20 transition-[opacity,visibility] duration-500 lg:hidden ${
        open ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <nav
        aria-label="Navigation mobile"
        className="container-site flex flex-1 flex-col justify-center"
      >
        <ul className="flex flex-col">
          {navLinks.map((link, i) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <li key={link.href} className="border-b border-stone/15">
                <Link
                  href={link.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-baseline gap-4 py-5 text-4xl font-extrabold tracking-tight transition-colors duration-300 hover:text-neon ${
                    active ? "text-neon" : "text-ivory"
                  }`}
                >
                  <span className="font-mono text-xs font-normal text-stone">
                    0{i + 1}
                  </span>
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="container-site pb-10">
        <Button href={ctaLink.href} onClick={onClose} className="w-full">
          {ctaLink.label}
        </Button>
      </div>
    </div>
  );
}