import Image from "next/image";

import { SiteShell } from "@/components/site-shell";
import { productsContent } from "@/data/content";

const productsImages = {
  hero: "/image5.jpg",
  featuredCheese:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCrkd44vUVvWfcgd5Cx1FL1A0GK8vYksX3430BQWzXVVhCZOeKNSJZ4z3z0RLGy2DFSTdbFTA6I0xz2cWVh7NPvw7h7SY9ViCSkliUDfpa3kvcMpi5L_nFTka_pH01W2UEBo8PX4QwPepSgMWXnjZZVaNDakFpsoykRz28LfiHaWlzULWTZY7wi6yG58oCLMC1Nc6PM3vwcLxwLFyIQMefsl9OzYYM7lQSAV8PEAVapWL6jrO5XWJ_ad2hCyo4cEhILAXXb2D3cI1p0",
  butter: "/Cup PNG.png",
  cows: "https://lh3.googleusercontent.com/aida-public/AB6AXuB9PSNEdrNnm6kB_l3o-s4G3Sgt7Wh3RUKEedHo2mSMiIP_qnWBZYTXeupLiUrDjyHBNTp9_1PWssmvOuEwGLY0cp-bqkTCeC-9PQqSDv8cWltEM10wd3Vo_Al19c2aJfqsLhaF7DNTy8mrOgzpO3ee1Nyiq0w86ksbk2-i0ItvtZ8gGaQ_BRGMvwOCmCwKO0H9TaIjSWExPLnmWbICHGvd4O5vNCjJ5ape_GUywCqXTA-YCy8JEQepk4ZaNZelfX1JLqxzGUe7iO5o",
};

export default function ProductsPage() {
  return (
    <SiteShell currentPath="/products">
      {/* HERO SECTION */}
      <section className="relative min-h-[100vh] overflow-hidden">
        <Image
          src={productsImages.hero}
          alt="Beklac dairy cattle landscape"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-black/30" />

        {/* HERO CONTENT */}
        <div className="relative mx-auto flex min-h-[100vh] w-full max-w-7xl items-end px-6 pb-16 pt-24 md:pb-24 md:pt-32">
          <div className="max-w-3xl rounded-[2rem] p-8 md:p-12">
            <h1 className="font-headline text-5xl font-extrabold leading-[1.04] tracking-tight text-white md:text-7xl">
              {productsContent.heroTitle}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">
              {productsContent.heroSubtitle}
            </p>
          </div>
        </div>
      </section>

      {/* SINGLE PRODUCT DISPLAY - MATCHING HOMEPAGE */}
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
          <div className="mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-2 md:items-center">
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
                    <div className="mt-2 flex h-2 w-2 shrink-0 rounded-full bg-[var(--color-secondary)]"></div>
                    <p className="text-[var(--color-on-surface-variant)] leading-relaxed">
                      <strong className="font-headline text-[var(--color-primary)]">
                        Rich in Probiotics:
                      </strong>{" "}
                      Live cultures support digestive health and wellness.
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-2 flex h-2 w-2 shrink-0 rounded-full bg-[var(--color-secondary)]"></div>
                    <p className="text-[var(--color-on-surface-variant)] leading-relaxed">
                      <strong className="font-headline text-[var(--color-primary)]">
                        100% Fresh Milk:
                      </strong>{" "}
                      Made from quality certified local sources.
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-2 flex h-2 w-2 shrink-0 rounded-full bg-[var(--color-secondary)]"></div>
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
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-8 py-4 font-headline text-sm font-bold uppercase tracking-wide text-white shadow-xl shadow-blue-900/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--color-primary-container)]">
                  <span>Contact Sales for Orders</span>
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

      {/* PROCESS SECTION */}
      <section className="bg-white py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <h2 className="mt-3 font-headline text-4xl font-extrabold leading-tight text-[var(--color-primary)] md:text-5xl">
              Our Process
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-[var(--color-on-surface-variant)]">
              {productsContent.process.body}
            </p>
          </div>

          <ol className="grid gap-4 sm:grid-cols-2">
            {productsContent.process.steps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-xl border border-[var(--color-outline-variant)]/35 bg-[var(--color-surface-container-lowest)] p-6 shadow-sm">
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] font-headline text-sm font-extrabold text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-headline text-2xl font-bold text-[var(--color-primary)]">
                    {step.title}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[var(--color-on-surface-variant)]">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* WHY CHOOSE SECTION */}
      <section className="bg-[var(--color-surface-container-low)] py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 md:grid-cols-2 items-stretch">
          <div className="relative overflow-hidden rounded-[2rem] shadow-xl min-h-[400px] w-full h-full">
            <Image
              src={productsImages.cows}
              alt="Pasture-fed cattle"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className="flex flex-col flex-grow">
            <h2 className="font-headline text-4xl font-extrabold leading-tight text-[var(--color-primary)] md:text-5xl">
              Why Choose Beklac Products?
            </h2>
            <ul className="mt-8 flex flex-col justify-between flex-grow gap-5">
              <li className="rounded-2xl bg-white p-6 text-base leading-relaxed text-[var(--color-on-surface-variant)] shadow-sm border border-[var(--color-primary)]/5 h-full">
                Rigorous hygiene and quality standards from milk collection
                through processing.
              </li>
              <li className="rounded-2xl bg-white p-6 text-base leading-relaxed text-[var(--color-on-surface-variant)] shadow-sm border border-[var(--color-primary)]/5 h-full">
                Reliable freshness, taste, and consistency for households and
                business customers.
              </li>
              <li className="rounded-2xl bg-white p-6 text-base leading-relaxed text-[var(--color-on-surface-variant)] shadow-sm border border-[var(--color-primary)]/5 h-full">
                Local sourcing partnerships that strengthen farming communities
                and long-term supply resilience.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-16">
        <div className="rounded-[2.2rem] bg-[var(--color-primary)] p-10 text-center text-white md:p-14">
          <h2 className="font-headline text-4xl font-extrabold">
            Need Product Details for Your Business?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-blue-100">
            Connect with the Beklac team for product availability, distribution
            support, and partnership conversations.
          </p>
          <a
            href="/contact"
            className="mt-7 inline-flex rounded-full bg-white px-7 py-3.5 font-headline text-sm font-bold uppercase tracking-wide text-[var(--color-primary)] transition hover:scale-[1.02]">
            Contact Sales
          </a>
        </div>
      </section>
    </SiteShell>
  );
}
