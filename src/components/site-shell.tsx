"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import type { FormEvent, ReactNode } from "react";

import {
  companyProfile,
  contactContent,
  navLinks,
  newsletterContent,
} from "@/data/content";
import { amharicContent } from "@/data/amharic-content";

type Locale = "en" | "am";

type SiteShellProps = {
  currentPath: string;
  children: ReactNode;
  forceDarkNavText?: boolean;
  locale?: Locale;
};

function isActivePath(currentPath: string, href: string) {
  if (href === "/" || href === "/am") {
    return currentPath === href;
  }

  return currentPath.startsWith(href);
}

function getEnglishRoutePath(currentPath: string) {
  if (currentPath === "/am") {
    return "/";
  }

  if (currentPath.startsWith("/am/")) {
    return currentPath.slice(3);
  }

  return currentPath;
}

function getLanguageHref(currentPath: string, locale: Locale) {
  const englishRoutePath = getEnglishRoutePath(currentPath);

  if (locale === "am") {
    return englishRoutePath;
  }

  return englishRoutePath === "/" ? "/am" : `/am${englishRoutePath}`;
}

const englishShellContent = {
  skipToContent: "Skip to main content",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  orderNow: "Order Now",
  languageLabel: "አማ",
  quickLinks: "QUICK LINKS",
  contact: "CONTACT",
  rights: "All rights reserved.",
};

function MobileMenu({
  navLinks,
  currentPath,
  headerActive,
  forceDarkNavText,
  orderHref,
  orderLabel,
  languageHref,
  languageLabel,
  openMenuLabel,
  closeMenuLabel,
}: {
  navLinks: { href: string; label: string }[];
  currentPath: string;
  headerActive: boolean;
  forceDarkNavText: boolean;
  orderHref: string;
  orderLabel: string;
  languageHref: string;
  languageLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((s) => !s)}
        aria-expanded={open}
        aria-label={open ? closeMenuLabel : openMenuLabel}
        className="inline-flex items-center justify-center rounded-lg p-2 hover:bg-black/10 lg:hidden">
        <svg
          className={`h-6 w-6 transition-colors duration-200 ${
            // If the menu is open, we generally want a dark icon. If not, base it on scroll state.
            open || headerActive || forceDarkNavText
              ? "text-[var(--color-on-surface)]"
              : "text-white"
          }`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor">
          {open ? (
            <path
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 7h16M4 12h16M4 17h16"
            />
          )}
        </svg>
      </button>

      <div
        className={`absolute top-full left-0 right-0 z-50 lg:hidden ${open ? "block" : "hidden"}`}>
        <div className="bg-white/95 backdrop-blur-md border-t border-white/60 px-4 py-4">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const active = isActivePath(currentPath, link.href);

              const mobileLinkClasses = forceDarkNavText
                ? active
                  ? "text-black bg-white/0 pl-3"
                  : "text-black hover:text-black hover:bg-white/5"
                : active
                  ? "text-[var(--color-primary)] bg-white/0 border-l-4 border-[var(--color-primary)] pl-3"
                  : "text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] hover:bg-white/5";

              return (
                <Link
                  key={`mobile-${link.href}`}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block px-4 py-3 font-headline text-sm font-semibold transition-colors duration-200 ${mobileLinkClasses}`}>
                  {link.label}
                </Link>
              );
            })}

            <Link
              href={languageHref}
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex w-full items-center justify-center rounded-full border border-[var(--color-primary)]/30 bg-white px-4 py-3 font-headline text-sm font-bold text-[var(--color-primary)]">
              {languageLabel}
            </Link>

            <Link
              href={orderHref}
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-[var(--color-primary)] px-4 py-3 font-headline text-sm font-bold text-white">
              {orderLabel}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

function NewsletterSignup({
  copy,
}: {
  copy: {
    title: string;
    body: string;
    placeholder?: string;
    button?: string;
    success?: string;
  };
}) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setEmail("");
  };

  return (
    <div className="space-y-4 md:pt-8">
      <h4 className="font-headline text-base font-bold tracking-wide text-[var(--color-primary)]">
        {copy.title}
      </h4>
      <p className="max-w-sm text-[11px] font-light leading-relaxed text-black">
        {copy.body}
      </p>

      <form className="space-y-3" onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="newsletter-email">
          {copy.placeholder || "Email Address"}
        </label>
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setSubmitted(false);
          }}
          placeholder={copy.placeholder || "Email Address"}
          required
          className="w-full rounded-xl border border-[var(--color-outline-variant)]/45 bg-white px-4 py-3 text-sm text-[var(--color-on-surface)] outline-none transition placeholder:text-[var(--color-on-surface-variant)]/65 focus:border-[var(--color-primary)] focus:ring-4 focus:ring-[var(--color-primary)]/10"
        />
        <button
          type="submit"
          className="w-full rounded-full bg-[var(--color-primary)] px-5 py-3 font-headline text-xs font-bold uppercase tracking-wide text-white shadow-lg shadow-blue-900/15 transition hover:-translate-y-0.5 hover:bg-[var(--color-primary-container)]">
          {copy.button || "Subscribe"}
        </button>
        {submitted && (
          <p className="text-[11px] font-medium leading-relaxed text-[var(--color-secondary)]">
            {copy.success || "Thank you for subscribing."}
          </p>
        )}
      </form>
    </div>
  );
}

export default function SiteShell({
  currentPath,
  children,
  forceDarkNavText = false,
  locale = "en",
}: SiteShellProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const isAmharic = locale === "am";
  const shellContent = isAmharic ? amharicContent.shell : englishShellContent;
  const profile = isAmharic ? amharicContent.companyProfile : companyProfile;
  const contact = isAmharic ? amharicContent.contactContent : contactContent;
  const newsletter = isAmharic
    ? amharicContent.newsletterContent
    : newsletterContent;
  const localizedNavLinks = isAmharic ? amharicContent.navLinks : navLinks;
  const homeHref = isAmharic ? "/am" : "/";
  const orderHref = isAmharic ? "/am/contact" : "/contact";
  const languageHref = getLanguageHref(currentPath, locale);
  const englishRoutePath = getEnglishRoutePath(currentPath);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const headerActive = isScrolled || englishRoutePath === "/contact";
  const navTextDark = headerActive || forceDarkNavText;

  return (
    <div
      className={`min-h-screen bg-[var(--color-surface)] text-[var(--color-on-surface)] ${
        isAmharic ? "font-amharic" : ""
      }`}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[var(--color-primary)] focus:px-4 focus:py-2 focus:text-white">
        {shellContent.skipToContent}
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${headerActive ? "border-b border-[var(--color-outline-variant)]/20 bg-white/90 backdrop-blur-xl shadow-sm" : "bg-transparent"}`}>
        <div className="mx-auto flex h-16 w-full max-w-[90rem] items-center justify-between px-5 md:h-24 md:px-8 lg:px-12">
          <Link
            href={homeHref}
            className="inline-flex items-center rounded-xl p-1 transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]/40">
            <Image
              src="/Beklak Logo-14.png"
              alt={`${profile.name} logo`}
              width={300}
              height={90}
              className="h-14 w-auto object-contain md:h-20"
              sizes="(max-width: 768px) 180px, 260px"
            />
            <span className="sr-only">{profile.name}</span>
          </Link>

          {/* Right side: nav + actions */}
          <div className="flex items-center gap-4 md:gap-8 lg:gap-12">
            <nav
              className="hidden items-center gap-4 lg:flex xl:gap-6"
              aria-label="Primary navigation">
              {localizedNavLinks.map((link) => {
                const active = isActivePath(currentPath, link.href);

                const secondVideo = forceDarkNavText;

                const activeClasses = secondVideo
                  ? "text-black border-b-2 border-black pb-1"
                  : headerActive
                    ? "text-black border-b-2 border-black pb-1"
                    : navTextDark
                      ? "text-[var(--color-on-surface)] border-b-2 border-white pb-1"
                      : "text-white border-b-2 border-white pb-1";

                const inactiveClasses = secondVideo
                  ? "text-black hover:text-black hover:border-b-2 hover:border-black hover:pb-1"
                  : headerActive
                    ? "text-black hover:text-black hover:border-b-2 hover:border-black hover:pb-1"
                    : navTextDark
                      ? "text-[var(--color-on-surface)] hover:text-[var(--color-primary)] hover:border-b-2 hover:border-white hover:pb-1"
                      : "text-white/80 hover:text-white hover:border-b-2 hover:border-white hover:pb-1";

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`font-headline text-sm font-semibold tracking-tight px-2 py-1 transition-colors duration-200 ${
                      active ? activeClasses : inactiveClasses
                    }`}>
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <Link
              href={languageHref}
              className={`hidden rounded-full border px-4 py-2.5 font-headline text-sm font-bold shadow-sm transition hover:scale-[1.02] lg:inline-flex ${
                headerActive
                  ? "border-[var(--color-primary)]/25 bg-white text-[var(--color-primary)]"
                  : "border-white/30 bg-white/10 text-white backdrop-blur-md hover:bg-white/20"
              }`}>
              {shellContent.languageLabel}
            </Link>

            <Link
              href={orderHref}
              className={`hidden rounded-full px-5 py-2.5 font-headline text-sm font-bold shadow-lg transition hover:scale-[1.02] lg:inline-flex ${
                headerActive
                  ? "bg-[var(--color-primary)] text-white shadow-blue-900/20"
                  : "bg-white text-[var(--color-primary)] shadow-black/10 hover:bg-white/90"
              }`}>
              {shellContent.orderNow}
            </Link>

            {/* Mobile hamburger */}
            <MobileMenu
              navLinks={localizedNavLinks}
              currentPath={currentPath}
              headerActive={headerActive}
              forceDarkNavText={forceDarkNavText}
              orderHref={orderHref}
              orderLabel={shellContent.orderNow}
              languageHref={languageHref}
              languageLabel={shellContent.languageLabel}
              openMenuLabel={shellContent.openMenu}
              closeMenuLabel={shellContent.closeMenu}
            />
          </div>
        </div>
      </header>

      <main id="main-content">{children}</main>

      {/* --- UPDATED CREATIVE GRASS FOOTER --- */}
      <footer className="relative mt-16 overflow-hidden bg-[#fbfaf6] pt-24 text-[#333333]">
        <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-12 px-6 pb-56 md:grid-cols-[1.05fr_0.72fr_0.78fr_1.15fr] md:items-start">
          {/* Column 1: Logo & Summary */}
          <div className="max-w-[230px] space-y-6">
            <Link href={homeHref} className="inline-flex items-start">
              <Image
                src="/Beklak Logo-14.png"
                alt={`${profile.name} logo`}
                width={260}
                height={80}
                className="h-20 w-auto object-contain drop-shadow-sm mt-6 md:h-20"
                sizes="220px"
              />
            </Link>
            <div className="flex gap-4 items-start">
              <p className="text-xs font-light leading-relaxed text-black">
                {profile.summary}
              </p>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4 md:pt-8">
            <h4 className="font-headline text-base font-bold tracking-wide text-[var(--color-primary)]">
              {shellContent.quickLinks}
            </h4>
            <ul className="space-y-3 text-[11px] font-light text-black">
              {localizedNavLinks.map((link) => (
                <li key={`footer-${link.href}`}>
                  <Link
                    href={link.href}
                    className="transition duration-200 hover:underline underline-offset-4">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 md:pt-8">
            <h4 className="font-headline text-base font-bold tracking-wide text-[var(--color-primary)]">
              {shellContent.contact}
            </h4>
            <div className="space-y-3 text-[11px] font-light leading-relaxed text-black">
              <p>
                {contact.officeHint ||
                  "Tulefa, in the green highlands where Oromia and Amhara meet."}
              </p>
              <p>{contact.email}</p>
              <p>{contact.phone}</p>
            </div>
          </div>

          <NewsletterSignup copy={newsletter} />
        </div>

        {/* --- The Grass Layer --- */}
        <div className="pointer-events-none absolute bottom-0 left-0 z-20 h-56 w-full">
          {/* Use Next.js Image for optimization; container provides height for `fill`. */}
          <Image
            src="/Asset 1@3x.png"
            alt="Green grass field"
            fill
            className="object-cover object-bottom drop-shadow-[0_-5px_15px_rgba(0,0,0,0.1)]"
            aria-hidden
            priority
            sizes="100vw"
            quality={90}
          />
        </div>

        {/* Copyright overlay on the grass */}
        <div className="absolute bottom-6 left-0 z-40 flex w-full items-center justify-center gap-4">
          <span className="text-xs font-medium text-[#efe6d8] drop-shadow-md">
            &copy; {new Date().getFullYear()} {profile.name}.{" "}
            {shellContent.rights}
          </span>
        </div>
      </footer>
    </div>
  );
}

// Also provide a named export so imports like `import { SiteShell } from "@/components/site-shell"` work
export { SiteShell };
