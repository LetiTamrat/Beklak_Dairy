import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { companyProfile, contactContent, navLinks } from "@/data/content";

type SiteShellProps = {
  currentPath: string;
  children: ReactNode;
};

function isActivePath(currentPath: string, href: string) {
  if (href === "/") {
    return currentPath === "/";
  }

  return currentPath.startsWith(href);
}

export function SiteShell({ currentPath, children }: SiteShellProps) {
  return (
    <div className="min-h-screen bg-[var(--color-surface)] text-[var(--color-on-surface)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[var(--color-primary)] focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/40 bg-white/75 backdrop-blur-xl">
        <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-5 md:h-28 md:px-6">
          <Link
            href="/"
            className="inline-flex items-center rounded-xl p-1 transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]/40"
          >
            <Image
              src="/Beklak Logo-14.png"
              alt={`${companyProfile.name} logo`}
              width={368}
              height={112}
              className="h-16 w-auto object-contain md:h-24"
              sizes="(max-width: 768px) 210px, 315px"
            />
            <span className="sr-only">{companyProfile.name}</span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
            {navLinks.map((link) => {
              const active = isActivePath(currentPath, link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-headline text-sm font-semibold tracking-tight transition ${
                    active
                      ? "border-b-2 border-[var(--color-primary)] pb-1 text-[var(--color-primary)]"
                      : "text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            className="rounded-full bg-[var(--color-primary)] px-5 py-2.5 font-headline text-sm font-bold text-white shadow-lg shadow-blue-900/20 transition hover:scale-[1.02]"
          >
            Order Now
          </button>
        </div>

        <nav
          className="border-t border-white/60 px-4 py-2 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            {navLinks.map((link) => {
              const active = isActivePath(currentPath, link.href);

              return (
                <Link
                  key={`mobile-${link.href}`}
                  href={link.href}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? "bg-[var(--color-primary)] text-white"
                      : "bg-[var(--color-surface-container-low)] text-[var(--color-on-surface-variant)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </nav>
      </header>

      <main id="main-content" className="pt-[130px] md:pt-28">
        {children}
      </main>

      <footer className="mt-16 border-t border-slate-200 bg-slate-50/70">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-12 md:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/Beklak Logo-14.png"
                alt={`${companyProfile.name} logo`}
                width={340}
                height={104}
                className="h-20 w-auto object-contain"
                sizes="263px"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-on-surface-variant)]">
              {companyProfile.summary}
            </p>
          </div>

          <div>
            <h4 className="font-headline text-sm font-bold uppercase tracking-wider text-[var(--color-primary)]">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-[var(--color-on-surface-variant)]">
              {navLinks.map((link) => (
                <li key={`footer-${link.href}`}>
                  <Link href={link.href} className="transition hover:text-[var(--color-secondary)]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-headline text-sm font-bold uppercase tracking-wider text-[var(--color-primary)]">
              Why Beklac
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-[var(--color-on-surface-variant)]">
              <li>Strict hygiene and testing</li>
              <li>Reliable production quality</li>
              <li>Local farmer partnerships</li>
              <li>Sustainable growth mindset</li>
            </ul>
          </div>

          <div>
            <h4 className="font-headline text-sm font-bold uppercase tracking-wider text-[var(--color-primary)]">
              Contact
            </h4>
            <address className="mt-4 not-italic text-sm leading-7 text-[var(--color-on-surface-variant)]">
              {contactContent.officeHint}
              <br />
              {contactContent.email}
              <br />
              {contactContent.phone}
            </address>
          </div>
        </div>

        <div className="border-t border-slate-200 py-5 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} {companyProfile.name}. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
