import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUp } from "lucide-react";
import { navLinks } from "@/data/navigation";
import { services } from "@/data/services";
import { site } from "@/data/site";

function ColumnTitle({ children }) {
  return (
    <h2 className="relative border-t border-stone/45 pt-5 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-stone">
      <span
        aria-hidden="true"
        className="absolute left-0 top-[-1px] block h-[2px] w-10 bg-neon"
      />
      {children}
    </h2>
  );
}

const linkClass =
  "group relative inline-block py-1.5 text-sm leading-snug text-stone transition-colors duration-300 hover:text-ivory";

function Underline() {
  return (
    <span
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0.5 h-px origin-left scale-x-0 bg-neon transition-transform duration-500 group-hover:scale-x-100"
    />
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const hasContact = Boolean(site.email || site.whatsapp);

  return (
    <footer className="relative bg-graphite">
      <div className="container-site pb-8 pt-20 md:pt-28">
        <div className="grid gap-y-16 lg:grid-cols-12 lg:gap-x-10">
          {/* Marque */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              aria-label="WebLiss Solutions, accueil"
              className="inline-block"
            >
              <Image
                src="/brand/webliss-logo-dark.png"
                alt="WebLiss Solutions"
                width={1516}
                height={761}
                className="h-20 w-auto md:h-24"
              />
            </Link>

            <p className="mt-10 max-w-xs text-xl font-extrabold leading-tight tracking-tight md:text-2xl">
              Le digital, taillé pour les{" "}
              <span className="text-green">gentlemen</span>
              <span aria-hidden="true" className="text-neon">
                .
              </span>
              <span className="sr-only">.</span>
            </p>

            <p className="mt-6 max-w-sm text-sm leading-relaxed text-stone md:text-base">
              Agence digitale basée au Maroc. Sites web, identités visuelles et
              expériences digitales pour les entreprises à forte identité.
            </p>

            <Link
              href="/contact"
              className="group relative mt-8 inline-flex items-center gap-2 py-2 text-sm font-medium tracking-wide"
            >
              Demander un audit gratuit
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px bg-stone/50"
              />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-neon transition-transform duration-500 group-hover:scale-x-100"
              />
            </Link>
          </div>

          {/* Colonnes */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            <nav aria-label="Pied de page : navigation">
              <ColumnTitle>Navigation</ColumnTitle>
              <ul className="mt-5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                      <Underline />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Pied de page : services">
              <ColumnTitle>Services</ColumnTitle>
              <ul className="mt-5">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link href={service.href} className={linkClass}>
                      {service.name}
                      <Underline />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="col-span-2 sm:col-span-1">
              <ColumnTitle>Contact</ColumnTitle>
              <ul className="mt-5">
                {site.email && (
                  <li>
                    <a
                      href={`mailto:${site.email}`}
                      className={`${linkClass} break-all`}
                    >
                      {site.email}
                      <Underline />
                    </a>
                  </li>
                )}
                {site.whatsapp && (
                  <li>
                    <a
                      href={`https://wa.me/${site.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      WhatsApp
                      <Underline />
                    </a>
                  </li>
                )}
                {!hasContact && (
                  <li>
                    <Link href="/contact" className={linkClass}>
                      Page contact
                      <Underline />
                    </Link>
                  </li>
                )}
                <li className="py-1.5 text-sm text-stone">{site.location}</li>
              </ul>

              {site.socials.length > 0 && (
                <ul
                  aria-label="Réseaux sociaux"
                  className="mt-6 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[0.68rem] uppercase tracking-[0.16em]"
                >
                  {site.socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative inline-block py-1.5 text-stone transition-colors duration-300 hover:text-ivory"
                      >
                        {s.label}
                        <Underline />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* Couture + barre finale */}
        <div
          aria-hidden="true"
          className="mt-20 border-t border-dashed border-stone/40 md:mt-28"
        />
        <div className="flex flex-col gap-4 pt-6 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-stone sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}
            <span className="hidden sm:inline"> · Tous droits réservés</span>
          </p>
          <a
            href="#"
            aria-label="Retour en haut de la page"
            className="group inline-flex w-fit items-center gap-3 py-2 transition-colors duration-300 hover:text-ivory"
          >
            Retour en haut
            <span className="flex h-9 w-9 items-center justify-center border border-stone/45 transition-colors duration-300 group-hover:border-neon group-hover:text-neon">
              <ArrowUp size={16} aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}