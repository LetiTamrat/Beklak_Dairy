import Image from "next/image";

import { SiteShell } from "@/components/site-shell";
import { homeContent, productsContent } from "@/data/content";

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

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const qualityMarks = [
  "Strict Hygiene",
  "Quality Testing",
  "Food Safety",
  "Reliable Distribution",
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
  return (
    <SiteShell currentPath="/">
      {/* HERO SECTION */}
      <section className="relative min-h-[92vh] overflow-hidden">
        {/* VIDEO BACKGROUND */}
        <div className="absolute inset-0">
          <video
            src="/video/cow-video.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/hero-poster.jpg"
            aria-hidden="true"
            className="h-full w-full scale-[1.03] object-cover"></video>

          {/* OVERLAYS */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/10" />

          <div className="absolute inset-0 bg-gradient-to-t from-amber-950/30 via-transparent to-transparent" />

          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 20% 20%, rgba(255,248,220,0.18) 0%, rgba(255,248,220,0.08) 28%, rgba(0,0,0,0) 60%)",
            }}
          />
        </div>

        {/* HERO CONTENT */}
        <div className="relative mx-auto flex min-h-[92vh] max-w-7xl items-center px-6 py-24">
          <div className="max-w-3xl">
            {/* TAG */}
            <span className="inline-flex items-center rounded-full border border-amber-200/40 bg-white/10 px-5 py-2.5 font-label text-xs font-semibold uppercase tracking-[0.18em] text-amber-100 shadow-lg backdrop-blur-md">
              {homeContent.heroTag}
            </span>

            {/* TITLE */}
            <h1 className="mt-7 font-headline text-4xl font-black leading-[0.95] tracking-[-0.035em] text-white sm:text-5xl md:text-6xl lg:text-7xl">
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

            {/* TRUST ITEMS */}
            <div className="mt-10 flex flex-wrap gap-5 text-sm text-white/85">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-green-400" />
                <span>Fresh Local Milk</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-green-400" />
                <span>Quality Certified</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-green-400" />
                <span>Reliable Distribution</span>
              </div>
            </div>
          </div>
        </div>

        {/* SCROLL INDICATOR */}
        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:flex">
          <div className="flex flex-col items-center gap-2 text-white/70">
            <span className="text-xs uppercase tracking-[0.25em]">Scroll</span>

            <div className="flex h-10 w-6 justify-center rounded-full border border-white/30">
              <div className="mt-2 h-2 w-2 animate-bounce rounded-full bg-white/80" />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="bg-[var(--color-surface-container-low)] py-24">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-2 md:items-center">
          {/* IMAGE */}
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-2xl">
              <Image
                src="/Grass Background.jpg"
                alt="Beklac Dairy sourcing farms"
                fill
                className="object-cover"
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

      {/* PRODUCTS SECTION */}
      <section className="bg-[var(--color-surface)] py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="font-headline text-4xl font-extrabold text-[var(--color-primary)] md:text-5xl">
                What We Produce
              </h2>

              <p className="mt-3 text-lg text-[var(--color-on-surface-variant)]">
                Fresh milk, butter, cream, yogurt, and other milk-based
                products.
              </p>
            </div>

            <a
              href="/products"
              className="font-headline text-sm font-bold uppercase tracking-wide text-[var(--color-primary)] transition hover:text-[var(--color-secondary)]">
              View All Products
            </a>
          </div>

          <div className="grid auto-rows-[minmax(220px,auto)] gap-6 md:grid-cols-4">
            {/* LARGE CARD */}
            <article className="group relative flex flex-col justify-end overflow-hidden rounded-[2rem] md:col-span-2 md:row-span-2">
              <Image
                src={homeImages.cheeseDisplay}
                alt="Beklac dairy products"
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent transition-opacity duration-300 group-hover:opacity-90" />

              <div className="relative z-10 p-8 text-white">
                <p className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300 drop-shadow-sm">
                  Signature Quality
                </p>

                <h3 className="mt-2 font-headline text-3xl font-bold drop-shadow-md">
                  Crafted Dairy Range
                </h3>

                <p className="mt-3 max-w-sm text-sm text-white/90 drop-shadow-sm">
                  {productsContent.heroSubtitle}
                </p>

                <div className="mt-4 flex gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1 bg-emerald-400/20 text-emerald-200 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm border border-emerald-300/30">
                    Fresh
                  </span>
                  <span className="inline-flex items-center gap-1 bg-emerald-400/20 text-emerald-200 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm border border-emerald-300/30">
                    Certified
                  </span>
                </div>
              </div>
            </article>

            {/* YOGHURT CARD */}
            <article className="group relative overflow-hidden rounded-[2rem] md:col-span-2">
              {/* Background gradient for the PNG to pop nicely against */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#c8e6c9] to-[#7fb285]" />
              <Image
                src="/Cup PNG.png"
                alt="Nutritious Cultured Products"
                fill
                className="object-cover object-center mix-blend-multiply transition duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-secondary)]/90 via-transparent to-transparent p-7 text-white flex flex-col justify-end">
                <h3 className="font-headline text-2xl font-bold drop-shadow-md">
                  Nutritious Cultured Products
                </h3>
                <div className="mt-3 flex gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1 bg-white/20 text-white px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm border border-white/30">
                    Probiotic
                  </span>
                  <span className="inline-flex items-center gap-1 bg-white/20 text-white px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm border border-white/30">
                    Nutritious
                  </span>
                </div>
              </div>
            </article>

            {/* SMALL CARDS */}
            <article className="group relative overflow-hidden rounded-[2rem] transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=800&auto=format&fit=crop"
                alt="Fresh Cream Splash"
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-7 transition-opacity duration-300 group-hover:opacity-90">
                <h3 className="font-headline text-2xl font-bold text-white drop-shadow-md">
                  Cream
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-white/90 drop-shadow-sm">
                  Rich cream for everyday use and food service applications.
                </p>

                <span className="mt-3 inline-flex items-center gap-1 bg-white/20 text-white px-3 py-1 rounded-full text-xs font-semibold w-fit">
                  Premium
                </span>
              </div>
            </article>

            <article className="group relative overflow-hidden rounded-[2rem] transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1589301773099-055a40bb06bb?auto=format&fit=crop&q=80&w=800"
                alt="Butter block"
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-7 transition-opacity duration-300 group-hover:opacity-90">
                <h3 className="font-headline text-2xl font-bold text-white drop-shadow-md">
                  Butter
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-white/90 drop-shadow-sm">
                  Cream-based butter crafted for consistency and dependable
                  flavor.
                </p>

                <span className="mt-3 inline-flex items-center gap-1 bg-white/20 text-white px-3 py-1 rounded-full text-xs font-semibold w-fit">
                  Artisanal
                </span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* WHY CUSTOMERS TRUST BEKLAC */}
      <section className="bg-[var(--color-surface-container-low)] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center font-headline text-2xl font-extrabold text-[var(--color-primary)] md:text-5xl">
            Why Customers Trust Beklac
          </h2>
          <p className="mx-auto mt-4 max-w-4xl text-center text-lg text-[var(--color-on-surface-variant)]">
            From sourcing and testing to packaging and delivery, our quality
            standards are built into every product line.
          </p>

          <div className="mt-12 rounded-[2rem] bg-white p-8 shadow-sm">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
              {qualityMarks.map((mark) => (
                <div
                  key={mark}
                  className="rounded-2xl bg-[var(--color-surface-container-low)] px-6 py-6 text-center hover:shadow-md transition duration-300 hover:-translate-y-1">
                  <div className="flex justify-center mb-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-lg">
                      ✓
                    </div>
                  </div>
                  <h3 className="font-headline font-extrabold text-[var(--color-primary)] text-sm leading-snug">
                    {mark}
                  </h3>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <Image
              src="/Beklak Logo-14.png"
              alt="Beklac certification logo"
              width={60}
              height={60}
              className="rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* NEWSLETTER SECTION */}
      <section className="bg-[var(--color-surface)] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-[2rem] bg-[var(--color-primary)] p-10 text-white md:p-16">
            <span className="inline-block font-label text-xs font-semibold uppercase tracking-[0.18em] text-blue-100">
              Beklac Updates
            </span>
            <h2 className="mt-4 font-headline text-4xl font-extrabold md:text-5xl">
              Stay informed on product updates and distribution news.
            </h2>
            <p className="mt-6 text-lg text-blue-100">
              Subscribe for dairy updates, announcements, and practical insights
              from the Beklac production team.
            </p>

            <div className="mt-8 flex flex-col gap-3 md:flex-row md:items-center">
              <input
                type="email"
                placeholder="you@example.com"
                className="flex-1 rounded-full border-2 border-white/20 bg-white/10 px-6 py-3 placeholder-white/60 text-white outline-none transition focus:border-white focus:bg-white/20"
              />
              <button className="rounded-full bg-white px-8 py-3 font-headline text-sm font-bold uppercase tracking-wide text-[var(--color-primary)] transition hover:bg-gray-100">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
