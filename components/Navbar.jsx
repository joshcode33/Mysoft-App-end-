"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { contactFromSettings } from "@/lib/contact";
import { useState } from "react";
import img from "@/public/mysoft.jpeg";

const solutions = [
  {
    name: "Probs",
    href: "/solutions/probs",
    description: "Gestion intelligente des réclamations",
  },
  {
    name: "Mysoft Academia",
    href: "/solutions/academia",
    description: "Formation et montée en compétences",
  },
];

const mainLinks = [
  { name: "Services", href: "/services" },
  { name: "Réalisations", href: "/projects" },
  { name: "À propos", href: "/about" },
  { name: "Blog", href: "/blog" },
];

const mobileLinks = [...mainLinks, { name: "Équipe", href: "/team" }];

function LanguageSwitch({ mobile = false }) {
  return (
    <div className={`join rounded-xl border border-base-300 bg-base-100 p-1 ${mobile ? "w-fit" : ""}`} aria-label="Langue du site">
      <button type="button" className="btn btn-primary btn-xs join-item rounded-lg" aria-current="true">FR</button>
      <button type="button" className="btn btn-ghost btn-xs join-item rounded-lg" disabled title="Version anglaise bientôt disponible">EN</button>
    </div>
  );
}

function SocialIcons({ mobile = false }) {
  // WhatsApp et Instagram viennent des « Paramètres du site » ; valeurs actuelles par défaut.
  const contact = contactFromSettings(useQuery(api.settings.getPublic));
  const InstagramTag = contact.instagramUrl ? "a" : "button";
  const instagramProps = contact.instagramUrl
    ? { href: contact.instagramUrl, target: "_blank", rel: "noopener noreferrer", "aria-label": "Instagram Mysoft" }
    : { type: "button", disabled: true, "aria-label": "Instagram — lien officiel à venir", title: "Lien Instagram à ajouter dans l'administration" };
  const size = mobile ? "h-10 w-10" : "h-9 w-9";

  return (
    <div className="flex items-center gap-1" aria-label="Réseaux sociaux">
      <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Contacter Mysoft sur WhatsApp" className={`btn btn-ghost btn-circle ${size}`}>
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.33 4.96L2 22l5.28-1.39a9.88 9.88 0 0 0 4.76 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.17h-.01a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.13.82.84-3.05-.2-.32a8.22 8.22 0 1 1 6.98 3.87Zm4.5-6.16c-.25-.13-1.47-.72-1.7-.8-.23-.08-.4-.13-.57.13-.17.25-.65.8-.8.97-.15.17-.3.19-.55.06-.25-.13-1.05-.39-2-1.25-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.39.11-.51.11-.11.25-.3.38-.44.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.57-1.36-.78-1.86-.2-.49-.41-.42-.57-.43h-.48c-.17 0-.44.06-.67.32-.23.25-.88.86-.88 2.1s.9 2.43 1.03 2.6c.13.17 1.76 2.68 4.26 3.76.6.26 1.07.42 1.43.54.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.11-.23-.17-.48-.3Z" /></svg>
      </a>
      <InstagramTag {...instagramProps} className={`btn btn-ghost btn-circle ${size}`}>
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.4" cy="6.7" r="1" fill="currentColor" stroke="none" /></svg>
      </InstagramTag>
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);

  const isActive = (href) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setSolutionsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-base-200/70 bg-base-100/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          onClick={closeMobileMenu}
          className="group flex items-center"
        >
          <span className="flex items-center gap-1 text-2xl font-black tracking-tight text-base-content transition-transform duration-200 group-hover:scale-[1.02]">
           <Image className="h-7 w-7 rounded-full" src={img} alt="" priority />MYSOFT <span className="text-primary">.</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 lg:flex">
          {/* Solutions dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setSolutionsOpen(!solutionsOpen)}
              aria-expanded={solutionsOpen}
              aria-haspopup="menu"
              className={`flex items-center gap-1 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                pathname.startsWith("/solutions")
                  ? "bg-base-200 text-base-content"
                  : "text-base-content/70 hover:bg-base-200 hover:text-base-content"
              }`}
            >
              Solutions

              <svg
                className={`h-4 w-4 transition-transform duration-200 ${
                  solutionsOpen ? "rotate-180" : ""
                }`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {solutionsOpen && (
              <div role="menu" className="absolute left-0 top-full mt-3 w-80 overflow-hidden rounded-2xl border border-base-200 bg-base-100 p-2 shadow-2xl">
                <Link
                  href="/solutions"
                  onClick={() => setSolutionsOpen(false)}
                  className="block rounded-xl p-3 transition hover:bg-base-200"
                >
                  <p className="font-semibold text-base-content">
                    Toutes nos solutions
                  </p>

                  <p className="mt-1 text-sm text-base-content/60">
                    Découvrez l’ensemble de notre offre.
                  </p>
                </Link>

                <div className="my-1 border-t border-base-200" />

                {solutions.map((solution) => (
                  <Link
                    key={solution.href}
                    href={solution.href}
                    onClick={() => setSolutionsOpen(false)}
                    className={`block rounded-xl p-3 transition ${
                      isActive(solution.href)
                        ? "bg-base-200"
                        : "hover:bg-base-200"
                    }`}
                  >
                    <p className="font-semibold text-base-content">
                      {solution.name}
                    </p>

                    <p className="mt-1 text-sm text-base-content/60">
                      {solution.description}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Main links */}
          {mainLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                isActive(link.href)
                  ? "bg-base-200 text-base-content"
                  : "text-base-content/70 hover:bg-base-200 hover:text-base-content"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-2 lg:flex">
          <LanguageSwitch />
          <SocialIcons />
          <Link
            href="/contact"
            className="btn btn-primary rounded-xl px-5 font-semibold shadow-sm"
          >
            Nous contacter
          </Link>
        </div>

        {/* Mobile button */}
        <button
          type="button"
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
          className="btn btn-ghost btn-circle lg:hidden"
        >
          {mobileOpen ? (
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M6 6l12 12" />
              <path d="M18 6 6 18" />
            </svg>
          ) : (
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 6h16" />
              <path d="M4 12h16" />
              <path d="M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-base-200 bg-base-100 lg:hidden">
          <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
            <nav className="flex flex-col gap-1">
              {/* Solutions */}
              <button
                type="button"
                onClick={() => setSolutionsOpen(!solutionsOpen)}
                aria-expanded={solutionsOpen}
                className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left font-medium transition ${
                  pathname.startsWith("/solutions")
                    ? "bg-base-200 text-base-content"
                    : "text-base-content/70 hover:bg-base-200 hover:text-base-content"
                }`}
              >
                <span>Solutions</span>

                <svg
                  className={`h-4 w-4 transition-transform ${
                    solutionsOpen ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {solutionsOpen && (
                <div className="ml-3 border-l border-base-300 pl-3">
                  <Link
                    href="/solutions"
                    onClick={closeMobileMenu}
                    className="block rounded-xl px-4 py-3 text-sm font-medium hover:bg-base-200"
                  >
                    Toutes nos solutions
                  </Link>

                  {solutions.map((solution) => (
                    <Link
                      key={solution.href}
                      href={solution.href}
                      onClick={closeMobileMenu}
                      className="block rounded-xl px-4 py-3 text-sm hover:bg-base-200"
                    >
                      <span className="font-medium">{solution.name}</span>

                      <span className="mt-1 block text-xs text-base-content/50">
                        {solution.description}
                      </span>
                    </Link>
                  ))}
                </div>
              )}

              {/* Main mobile links */}
              {mobileLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className={`rounded-xl px-4 py-3 font-medium transition ${
                    isActive(link.href)
                      ? "bg-base-200 text-base-content"
                      : "text-base-content/70 hover:bg-base-200 hover:text-base-content"
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              <div className="my-3 border-t border-base-200" />

              <div className="flex items-center justify-between px-4 py-2">
                <LanguageSwitch mobile />
                <SocialIcons mobile />
              </div>

              <Link
                href="/contact"
                onClick={closeMobileMenu}
                className="btn btn-primary w-full rounded-xl font-semibold"
              >
                Nous contacter
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
