"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

import { SiteShell } from "@/components/site-shell";
import { homeContent } from "@/data/content";

const homeImages = {
  highlands:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDUqPLz6sRZVUCCOS0nWA2nb_WHXQXnVyZ8CVmW2nNaSFgTuzjr6cz997HUos0miQorCc_BBBUSLTXyUEaNDIllp-O0RYjhLfyXoetHc53UoRbBhmiVjsmMSzj4oceX12i510bHvJV_3ddnG9keXqkKQrJr_0eAU0QctIG_t91YToA8BhuBzSP_lyJz24dE3T7fZJnFAm1Oc0_FA0z68o_swoE3hpt6WrekG9gBU5UH-5yW0GnhyPPD7w3u5-Q7EDf9hYENu50np-b0",

  cheeseDisplay:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCw02i4bAG4L2wsLg_x0u1b76tcBHatVk-6U8ARBwiTLSjK8CA1W7ELBaXIH5McPECDSQaFlmSJ7upiLDy5zztJ_lrQz7Vv31LUzIf8QGl2ojic_-CWre3wVTBsyDd8lVm09VqSfOB2O_QNBI_wAyfmsGKA4UmB2bcGdWp3FHw2177Y1y1SSjjI0uzOkbPOeplHLj_mKmj6gzKILVT-4nTzvF9g08zQSpi5H-2r3XDYBLIeZRDYyFokFZBP0GZKDpWCci6sPJWlt2E4",

  yoghurtBowl:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBg60Z_D6HRHPU9Vh4luHNs72EVzEtWW1Mk_ib9BXIpamojJi7KxH1aMBgEtEmGwDFMhQ1xR2TVt8jVVPk36mi8fzeT10ko0OWgQzrf0vZCUY_fgqFph3CO3oFwe349dv42_KSuFOUUn4c2TEyID8KCa352d3Lc4ptG2tQjLLckoDgAT77JYIUmSx0mTjH0fATRPB6e2qhVepORE2kQ0xrkMm4BR3aEASi1iy3Ul9I99WKeRPNBYUHHMltfunZQIlZKQrM3VxDqRKcH",

  kebsLogo:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBxziL95quEk-fSuFRJ4Uu4ONHlqXyCXEEc9rUomfFIb_52ajI6iTDM8-qVOE9UJpa9ffuocjy6SeU4pPzMTLMWn-wty8ZTgqaKcaB0tLzqKyIiwkI_22zNE4ch4_AnhZb6j0EWyvZD85R5gU_oWHSslLGl3lHGefXkxO6ciI_bAn2OuHbQpqTvDyNUn2ilgok3m3dRUz9RlhOlXuYTmNzDjYT2bM7imnq6KCIgRgT5Yd5JVRxHoP8AzpeD8Y6_saYmNeTxLQJK32xS",
};

const heroImages = [
  { src: "/image3.jpg", alt: "Beklac Dairy farm landscape" },
  { src: "/image8.jpg", alt: "Beklac Dairy livestock and pasture" },
  { src: "/image7.jpg", alt: "Beklac Dairy product showcase" },
  { src: "/image1.jpg", alt: "Beklac Dairy dairy processing scene" },
  { src: "/image4.jpg", alt: "Beklac Dairy fresh dairy display" },
  { src: "/image6.jpg", alt: "Beklac Dairy branded dairy imagery" },
];

const trustCards = [
  { title: "Strict Hygiene" },
  { title: "Quality Testing" },
  { title: "Food Safety" },
  { title: "Reliable Distribution" },
];

const credentialPartners = [
  { src: "/logoo1.png", alt: "Quality certification logo 1" },
  { src: "/logoo2.jpg", alt: "Quality certification logo 2" },
  { src: "/logoo3.png", alt: "Quality certification logo 3" },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1">
      <path
        d="M4 10h10m0 0-4-4m4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HomePage() {
  const [activeHeroImageIndex, setActiveHeroImageIndex] = useState(0);
  const [isHeroReady, setIsHeroReady] = useState(false);

  // Show each hero slide for the same professional duration (10s)
  const heroDisplayDurationMs = 10000;

  const heroSlideDurationMs = 900;
  const heroTransitionTimeoutRef = useRef<number | null>(null);
  const heroCycleTimeoutRef = useRef<number | null>(null);

  const clearHeroTimeout = (timeoutRef: { current: number | null }) => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const startHeroTransition = useCallback((nextIndex: number) => {
    clearHeroTimeout(heroTransitionTimeoutRef);
    setActiveHeroImageIndex(nextIndex);
  }, []);

  // Delay the hero loop slightly so the page paint + LCP image can finish first
  useEffect(() => {
    const loadHeroTimeout = window.setTimeout(() => {
      setIsHeroReady(true);
    }, 200);

    return () => {
      window.clearTimeout(loadHeroTimeout);
      clearHeroTimeout(heroTransitionTimeoutRef);
      clearHeroTimeout(heroCycleTimeoutRef);
    };
  }, []);

  // Cycle through the hero images in a loop using the same slide timing as the original hero.
  useEffect(() => {
    if (!isHeroReady) {
      return;
    }

    clearHeroTimeout(heroCycleTimeoutRef);
    heroCycleTimeoutRef.current = window.setTimeout(() => {
      startHeroTransition((activeHeroImageIndex + 1) % heroImages.length);
      heroCycleTimeoutRef.current = null;
    }, heroDisplayDurationMs);

    return () => clearHeroTimeout(heroCycleTimeoutRef);
  }, [
    activeHeroImageIndex,
    heroDisplayDurationMs,
    isHeroReady,
    startHeroTransition,
  ]);

  return (
    <SiteShell currentPath="/">
      {/* ─── HERO SECTION ─────────────────────────────────────────── */}
      <section className="relative min-h-[100vh] overflow-hidden">
        {/* ── BACKGROUND LAYER (z-0) ── */}
        <div
          className="absolute inset-0 z-0 bg-[var(--color-surface)]"
          style={{
            backgroundImage: `url(${heroImages[0].src})`,
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}>
          {heroImages.map((img, index) => {
            const diff = index - activeHeroImageIndex;
            let translateX = "100%";
            if (diff === 0) translateX = "0%";
            else if (diff < 0) translateX = "-100%";

            return (
              <Image
                key={img.src}
                src={img.src}
                alt={img.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover object-center"
                style={{
                  transform: `translateX(${translateX})`,
                  transition: `transform ${heroSlideDurationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                  zIndex: index === activeHeroImageIndex ? 2 : 1,
                }}
              />
            );
          })}
        </div>

        {/* ── HERO CONTENT (z-20 — always above background + overlay) ── */}
        <div className="relative z-20 mx-auto flex min-h-[100vh] max-w-7xl items-center px-6 py-24">
          <div className="max-w-3xl">
            {/* TITLE */}
            <h1 className="mt-7 font-headline text-5xl font-black leading-[0.95] tracking-[-0.035em] text-white sm:text-5xl md:text-6xl lg:text-7xl">
              {homeContent.heroTitle}
            </h1>

            {/* SUBTITLE */}
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">
              {homeContent.heroSubtitle}
            </p>

            {/* BUTTONS */}
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="/products"
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-7 py-4 font-headline text-sm font-bold uppercase tracking-wide text-white shadow-2xl shadow-blue-950/30 transition-all duration-300 hover:bg-[var(--color-primary-container)]">
                <span>Explore Products</span>
                <ArrowIcon />
              </a>

              <a
                href="/about"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 font-headline text-sm font-bold uppercase tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20">
                <span>Our Story</span>
                <ArrowIcon />
              </a>
            </div>
          </div>
        </div>

        {/* ── SCROLL INDICATOR (z-20) ── */}
        <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-white/85">
          <span className="text-xs font-semibold uppercase tracking-[0.22em]">
            Scroll
          </span>
          <div className="flex h-12 w-7 items-start justify-center rounded-full border border-white/60 pt-2">
            <span className="h-2 w-2 animate-bounce rounded-full bg-white" />
          </div>
        </div>
      </section>

      {/* ─── ABOUT SECTION ────────────────────────────────────────── */}
      <section className="bg-[var(--color-surface-container-low)] py-24">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-2 md:items-stretch">
          {/* IMAGE */}
          <div className="relative h-full w-full min-h-[400px]">
            <div className="relative h-full w-full overflow-hidden rounded-[2.5rem] shadow-2xl">
              <Image
                src={homeImages.highlands}
                alt="Beklac Dairy sourcing farms"
                fill
                className="object-cover object-center scale-[1.12]"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* INSET CORNER CARD */}
            <div className="absolute bottom-0 right-0 rounded-tl-[120px] rounded-br-[2.5rem] bg-[var(--color-secondary)] pb-6 pt-12 pl-12 pr-6 shadow-[-8px_-8px_16px_rgba(0,0,0,0.15)]">
              <div className="flex flex-col">
                <p className="text-xs font-semibold text-white/90">
                  Daily Production
                </p>
                <h3 className="mt-1 text-4xl font-black text-white tracking-tight">
                  100<span className="text-3xl">%</span>
                </h3>
                <p className="mt-1 text-xs font-medium text-white/90">
                  Fresh Quality Milk
                </p>
              </div>
            </div>
          </div>

          {/* CONTENT */}
          <div>
            <h2 className="font-headline text-4xl font-extrabold leading-tight text-[var(--color-primary)] md:text-5xl">
              {homeContent.aboutTitle}
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-[var(--color-on-surface-variant)]">
              {homeContent.aboutBody}
            </p>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {homeContent.pillars.map((pillar) => (
                <article
                  key={pillar.title}
                  className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-[var(--color-outline-variant)]/20 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <h3 className="font-headline text-lg font-bold text-[var(--color-primary)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-on-surface-variant)]">
                    {pillar.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── PRODUCTS SECTION ─────────────────────────────────────── */}
      <section className="relative overflow-hidden py-28">
        <div className="absolute inset-0">
          <Image
            src="/bg.png"
            alt="Nutritious cultured products background"
            fill
            className="object-cover object-center"
            aria-hidden
            sizes="100vw"
          />
        </div>

        <div
          className="hidden md:block pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to left, rgba(255,255,255,1) 0%, rgba(255,255,255,0.98) 18%, rgba(255,255,255,0.92) 34%, rgba(255,255,255,0.72) 52%, rgba(255,255,255,0.28) 72%, rgba(255,255,255,0) 100%)",
          }}
        />

        {/* Mobile-friendly gradient/background for stacked layout */}
        <div className="absolute inset-y-0 right-0 w-1/2 md:hidden pointer-events-none bg-gradient-to-l from-white to-transparent" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-2 md:items-start">
            {/* LEFT: PRODUCT IMAGE */}
            <div className="relative mx-auto flex h-full min-h-[620px] w-full max-w-[380px] items-start justify-center self-start justify-self-center -mt-4 md:-mt-8 md:max-w-[380px]">
              <div className="absolute inset-0 -z-10 rounded-full bg-green-50/50 blur-3xl scale-125 mix-blend-multiply" />
              <Image
                src="/Cup PNG.png"
                alt="Nutritious Cultured Products"
                fill
                className="object-contain object-center scale-[1.18] drop-shadow-2xl animate-float"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* RIGHT: PRODUCT DETAILS */}
            <div className="flex flex-col bg-white/95 md:bg-transparent rounded-[1.5rem] md:rounded-[2.5rem] px-4 py-6 md:px-8 md:py-10">
              <h2 className="mt-2 font-headline text-4xl font-extrabold leading-tight text-[var(--color-primary)] md:text-5xl">
                Nutritious Cultured Products
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--color-on-surface-variant)]">
                Crafted with care from the finest milk, our cultured yogurt
                products are rich in probiotics and essential nutrients. Each
                serving delivers natural goodness and authentic taste that our
                customers have come to love and trust.
              </p>

              <div className="mt-8">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="mt-2 flex h-2 w-2 shrink-0 rounded-full bg-[var(--color-secondary)]" />
                    <p className="text-[var(--color-on-surface-variant)] leading-relaxed">
                      <strong className="font-headline text-[var(--color-primary)]">
                        Rich in Probiotics:
                      </strong>{" "}
                      Live cultures support digestive health and wellness.
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-2 flex h-2 w-2 shrink-0 rounded-full bg-[var(--color-secondary)]" />
                    <p className="text-[var(--color-on-surface-variant)] leading-relaxed">
                      <strong className="font-headline text-[var(--color-primary)]">
                        100% Fresh Milk:
                      </strong>{" "}
                      Made from quality certified local sources.
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-2 flex h-2 w-2 shrink-0 rounded-full bg-[var(--color-secondary)]" />
                    <p className="text-[var(--color-on-surface-variant)] leading-relaxed">
                      <strong className="font-headline text-[var(--color-primary)]">
                        Certified Quality:
                      </strong>{" "}
                      Rigorously tested for safety and consistency.
                    </p>
                  </li>
                </ul>
              </div>

              <div className="mt-10 flex">
                <a
                  href="/products"
                  className="group inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-8 py-4 font-headline text-sm font-bold uppercase tracking-wide text-white shadow-xl shadow-blue-900/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--color-primary-container)]">
                  <span>More healthy products coming...</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1">
                    <path
                      d="M4 10h10m0 0-4-4m4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── QUALITY CREDENTIALS SECTION ─────────────────────────── */}
      <section className="bg-[var(--color-surface-container-low)] py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mt-4 font-headline text-3xl font-extrabold leading-tight text-[var(--color-primary)] md:text-5xl">
              Certified Quality You Can Trust
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-[var(--color-on-surface-variant)]">
              Our commitment to excellence is verified by leading industry
              authorities. We strictly adhere to international safety and
              quality standards to bring you pure, premium dairy products every
              single day.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {credentialPartners.map((partner) => (
              <div
                key={partner.src}
                className="flex min-h-[180px] items-center justify-center rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-[var(--color-outline-variant)]/15 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="relative h-24 w-full max-w-[220px]">
                  <Image
                    src={partner.src}
                    alt={partner.alt}
                    fill
                    className="object-contain"
                    sizes="220px"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY CUSTOMERS TRUST BEKLAC ──────────────────────────── */}
      <section className="relative overflow-hidden py-20">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="/Grass Background.jpg"
            alt="Grass background"
            fill
            className="object-cover object-center"
            aria-hidden
          />
          <div className="absolute inset-0 bg-black/45" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 text-white">
          <h2 className="text-center font-headline text-2xl font-extrabold md:text-5xl">
            Why Customers Trust Beklac
          </h2>

          <p className="mx-auto mt-4 max-w-4xl text-center text-lg text-white/90">
            From sourcing and testing to packaging and delivery, our quality
            standards are built into every product line.
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {trustCards.map((card) => (
              <div
                key={card.title}
                className="flex min-h-[110px] items-center justify-center rounded-2xl bg-[var(--color-surface-container-low)] px-4 py-6 text-center shadow-sm">
                <div className="flex flex-col items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
                    ✓
                  </div>
                  <h3 className="font-headline text-sm font-extrabold text-[var(--color-primary)]">
                    {card.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
