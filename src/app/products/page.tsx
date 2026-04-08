import Image from "next/image";

import { SiteShell } from "@/components/site-shell";
import { productsContent } from "@/data/content";

const productsImages = {
  hero:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDP1DrId2UlaHcyYVLKYXQe16lmg-cOBw6jUam8w6hP6zXgZ03oi-CLApoZvJV1XsZmmlW0NcgyeS01QDPj0pdiyKVjwYHFYTS-F65jtG675wAU3gRTkRc90hMOpUMReVSX1c-IWYRLpjGwEXPAl7rST3U1Ib548eRsK4e7_TTWj5-S2j6Aqz8NA5JKHV8_ck0PT5nyIpiWt8aM4KwTGOCxxegvb-MWfm3jk13cIh9pCxrU12yoWCdDV14_dSUTHc3maA-_YL6QYpM0",
  featuredCheese:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCrkd44vUVvWfcgd5Cx1FL1A0GK8vYksX3430BQWzXVVhCZOeKNSJZ4z3z0RLGy2DFSTdbFTA6I0xz2cWVh7NPvw7h7SY9ViCSkliUDfpa3kvcMpi5L_nFTka_pH01W2UEBo8PX4QwPepSgMWXnjZZVaNDakFpsoykRz28LfiHaWlzULWTZY7wi6yG58oCLMC1Nc6PM3vwcLxwLFyIQMefsl9OzYYM7lQSAV8PEAVapWL6jrO5XWJ_ad2hCyo4cEhILAXXb2D3cI1p0",
  butter:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAMH1Ryab5BAdFVivPJyjOMbcuUM1r670xm5BrtXuTKEqlS7JWhz0DeiEYeWhBLfkfglQKB7oGm8yiCiEzOlaSmN0n3KoA8pxbducVr6w1M1pLp0QQV3I8lKNkhG9higVO_0AiftnJ-b9n6oXnBYNy8L7_fx4GcA-4AdmJvMhlYlxChwGz3jiFF5wUlsoywvqqfMM1jn4DS8JX_ZnYl-oxkQgPFuzP7sZ_DsPWBWrwg0weiv6CLSY6OyUAYCvtLH5dyh1b232zNO67x",
  cows:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuB9PSNEdrNnm6kB_l3o-s4G3Sgt7Wh3RUKEedHo2mSMiIP_qnWBZYTXeupLiUrDjyHBNTp9_1PWssmvOuEwGLY0cp-bqkTCeC-9PQqSDv8cWltEM10wd3Vo_Al19c2aJfqsLhaF7DNTy8mrOgzpO3ee1Nyiq0w86ksbk2-i0ItvtZ8gGaQ_BRGMvwOCmCwKO0H9TaIjSWExPLnmWbICHGvd4O5vNCjJ5ape_GUywCqXTA-YCy8JEQepk4ZaNZelfX1JLqxzGUe7iO5o",
};

export default function ProductsPage() {
  return (
    <SiteShell currentPath="/products">
      <section className="relative overflow-hidden">
        <div className="relative min-h-[580px]">
          <Image src={productsImages.hero} alt="Beklac highland dairy farm" fill className="object-cover" sizes="100vw" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-surface)] via-[var(--color-surface)]/65 to-transparent" />

          <div className="relative mx-auto w-full max-w-7xl px-6 py-20 md:py-28">
            <span className="inline-flex rounded-full bg-[var(--color-secondary-container)] px-4 py-2 font-label text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-secondary)]">
              Product Portfolio
            </span>
            <h1 className="mt-5 max-w-3xl font-headline text-5xl font-extrabold leading-[1.04] tracking-tight text-[var(--color-primary)] md:text-7xl">
              {productsContent.heroTitle}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-on-surface-variant)]">
              {productsContent.heroSubtitle}
            </p>
          </div>
        </div>
      </section>

      <section className="sticky top-[130px] z-40 border-y border-[var(--color-outline-variant)]/25 bg-[var(--color-surface)]/90 py-4 backdrop-blur-md md:top-20">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-6">
          <div className="flex flex-wrap gap-2">
            {productsContent.categories.map((category, index) => (
              <button
                key={category}
                type="button"
                className={`rounded-full px-5 py-2 text-xs font-label font-semibold uppercase tracking-wide transition ${
                  index === 0
                    ? "bg-[var(--color-primary)] text-white"
                    : "bg-[var(--color-surface-container-low)] text-[var(--color-on-surface-variant)] hover:bg-[var(--color-surface-container-high)]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <label className="flex min-w-[220px] items-center gap-2 rounded-full border border-[var(--color-outline-variant)]/40 bg-[var(--color-surface-container-low)] px-4 py-2 text-sm text-[var(--color-on-surface-variant)]">
            <span aria-hidden>🔍</span>
            <input
              type="text"
              placeholder="Find your product"
              className="w-full bg-transparent text-sm outline-none"
              aria-label="Find your product"
            />
          </label>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-14">
        <div className="grid gap-7 md:grid-cols-3">
          <article className="group relative overflow-hidden rounded-[2rem] md:col-span-2 md:min-h-[420px]">
            <Image
              src={productsImages.featuredCheese}
              alt="Beklac dairy range showcase"
              fill
              className="object-cover transition duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 66vw"
            />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/20 to-transparent p-8 text-white">
              <span className="font-label text-xs font-semibold uppercase tracking-[0.18em] text-green-200">Featured</span>
              <h2 className="mt-2 font-headline text-3xl font-bold">Milk-Based Product Excellence</h2>
              <p className="mt-2 max-w-lg text-sm text-white/90">
                Reliable quality standards across fresh milk, cultured products, cream, and butter lines.
              </p>
            </div>
          </article>

          {productsContent.products.slice(1, 3).map((item) => (
            <article
              key={item.name}
              className="group flex flex-col rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-[var(--color-outline-variant)]/25"
            >
              <div className="relative mb-5 aspect-square overflow-hidden rounded-2xl bg-[var(--color-surface-container-low)]">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-contain p-5 transition duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 30vw"
                />
              </div>
              <h3 className="font-headline text-2xl font-bold text-[var(--color-primary)]">{item.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-on-surface-variant)]">{item.description}</p>
            </article>
          ))}

          {productsContent.products
            .filter((item) => item.name !== "Yogurt" && item.name !== "Cream")
            .map((item) => (
              <article
                key={item.name}
                className="group flex flex-col rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-[var(--color-outline-variant)]/25"
              >
                <div className="relative mb-5 aspect-square overflow-hidden rounded-2xl bg-[var(--color-surface-container-low)]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className={`transition duration-500 group-hover:scale-105 ${
                      item.name === "Fresh Milk" ? "object-cover" : "object-contain p-5"
                    }`}
                    sizes="(max-width: 768px) 100vw, 30vw"
                  />
                </div>
                <h3 className="font-headline text-2xl font-bold text-[var(--color-primary)]">{item.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-on-surface-variant)]">{item.description}</p>
              </article>
            ))}

          <article className="grid gap-6 rounded-[2rem] bg-[var(--color-secondary-container)] p-8 md:col-span-2 md:grid-cols-2 md:items-center">
            <div>
              <p className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-secondary)]">
                Fallback copy section
              </p>
              <h3 className="mt-3 font-headline text-3xl font-extrabold text-[var(--color-primary)]">
                Salted Farmhouse Butter Spotlight
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-on-surface-variant)]">
                This campaign-style feature block mirrors the design reference and should be reviewed against final approved product copy.
              </p>
            </div>
            <div className="relative aspect-square overflow-hidden rounded-2xl">
              <Image src={productsImages.butter} alt="Butter block" fill className="object-contain" sizes="(max-width: 768px) 100vw, 30vw" />
            </div>
          </article>
        </div>
      </section>

      <section className="bg-[var(--color-surface-container-low)] py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 md:grid-cols-2 md:items-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-xl">
            <Image src={productsImages.cows} alt="Pasture-fed cattle" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
          </div>

          <div>
            <h2 className="font-headline text-4xl font-extrabold text-[var(--color-primary)]">Why Choose Beklac Products?</h2>
            <ul className="mt-7 space-y-5">
              <li className="rounded-2xl bg-white p-5 text-sm leading-relaxed text-[var(--color-on-surface-variant)] shadow-sm">
                Rigorous hygiene and quality standards from milk collection through processing.
              </li>
              <li className="rounded-2xl bg-white p-5 text-sm leading-relaxed text-[var(--color-on-surface-variant)] shadow-sm">
                Reliable freshness, taste, and consistency for households and business customers.
              </li>
              <li className="rounded-2xl bg-white p-5 text-sm leading-relaxed text-[var(--color-on-surface-variant)] shadow-sm">
                Local sourcing partnerships that strengthen farming communities and long-term supply resilience.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-16">
        <div className="rounded-[2.2rem] bg-[var(--color-primary)] p-10 text-center text-white md:p-14">
          <h2 className="font-headline text-4xl font-extrabold">Need Product Details for Your Business?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-blue-100">
            Connect with the Beklac team for product availability, distribution support, and partnership conversations.
          </p>
          <a
            href="/contact"
            className="mt-7 inline-flex rounded-full bg-white px-7 py-3.5 font-headline text-sm font-bold uppercase tracking-wide text-[var(--color-primary)] transition hover:scale-[1.02]"
          >
            Contact Sales
          </a>
        </div>
      </section>
    </SiteShell>
  );
}
