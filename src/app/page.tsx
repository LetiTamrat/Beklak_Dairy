import Image from "next/image";

import { SiteShell } from "@/components/site-shell";
import { homeContent, productsContent } from "@/data/content";

const homeImages = {
  milkSplash:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuARiXLCY1MF6g067lSM_at76fnOgr7BUEH-_jplin-dyssvW7TpsgSpODFGlYElX3MkeVZAj7jslaEjmWkogVIGsABo4XKeicWXnb4Zif27mfFCx5k8UbmWQBfAw7oFNiNthjV9xSpHM_A4HNEuvL3qXFnZZraX-4JX5Q7Ix_M7AmHCzhyJtK4eUhpBtczBNWazQjbVptJ9UaD5mcUwpm07ldvCzAdwhQpmFz_bffVSu-5YUP-xg1hVSGxNut8uo_efcVbl2zhvqVef",
  yoghurtBottle:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBQM1xO-gmXU5Z94uXvh26upiFaPaZx-evv_j01kYJzIdyrmUocnS2nsDeFNSq-2i0eYHbeflGG7Ter8hE-p-OTko6TSpwaXS6xWgz3EYEuvzaAjzDIVNV7CyXDLlOKwpci6d5tQxO0o2uxs-sFAe3fW93I0YcwgSytpVN1c5PG5U4m4pkHk1-Tx0v1SWRha7WkIUnMF6ImKReIS7vVhW4XuDKL6meVYIyPqimlMXGNNDt9nzwLnb0RJpKpoPjYxZT7isu70vA6j6Ts",
  cheeseWheel:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAbIukDvzJ_256h7cvX-TCyN5YshBhbJLbvK1Hhti_DjskywORuzj_hKs7xRsnEZhZkbovXnQBr0zn3jRMvZkIhJd2vbTsNnIZHlNf5W_Uo0sxQEM0inAMtLamgGStVrQzTRDpdkS8Jcuuwy_gvhFHkfT8FECZ50DjDfZJnv4fvbe4KXZEcp0mdG5rxjFgCd32NA98ADGLxlQwRSiwFsNe7btZbuOULxhzoMcVHEEWQOL2nwRZVnvVxWG5JaZpfgfmi70DF7vE9UJyD",
  highlands:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDUqPLz6sRZVUCCOS0nWA2nb_WHXQXnVyZ8CVmW2nNaSFgTuzjr6cz997HUos0miQorCc_BBBUSLTXyUEaNDIllp-O0RYjhLfyXoetHc53UoRbBhmiVjsmMSzj4oceX12i510bHvJV_3ddnG9keXqkKQrJr_0eAU0QctIG_t91YToA8BhuBzSP_lyJz24dE3T7fZJnFAm1Oc0_FA0z68o_swoE3hpt6WrekG9gBU5UH-5yW0GnhyPPD7w3u5-Q7EDf9hYENu50np-b0",
  cheeseDisplay:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCw02i4bAG4L2wsLg_x0u1b76tcBHatVk-6U8ARBwiTLSjK8CA1W7ELBaXIH5McPECDSQaFlmSJ7upiLDy5zztJ_lrQz7Vv31LUzIf8QGl2ojic_-CWre3wVTBsyDd8lVm09VqSfOB2O_QNBI_wAyfmsGKA4UmB2bcGdWp3FHw2177Y1y1SSjjI0uzOkbPOeplHLj_mKmj6gzKILVT-4nTzvF9g08zQSpi5H-2r3XDYBLIeZRDYyFokFZBP0GZKDpWCci6sPJWlt2E4",
  yoghurtBowl:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBg60Z_D6HRHPU9Vh4luHNs72EVzEtWW1Mk_ib9BXIpamojJi7KxH1aMBgEtEmGwDFMhQ1xR2TVt8jVVPk36mi8fzeT10ko0OWgQzrf0vZCUY_fgqFph3CO3oFwe349dv42_KSuFOUUn4c2TEyID8KCa352d3Lc4ptG2tQjLLckoDgAT77JYIUmSx0mTjH0fATRPB6e2qhVepORE2kQ0xrkMm4BR3aEASi1iy3Ul9I99WKeRPNBYUHHMltfunZQIlZKQrM3VxDqRKcH",
  kebsLogo:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBxziL95quEk-fSuFRJ4Uu4ONHlqXyCXEEc9rUomfFIb_52ajI6iTDM8-qVOE9UJpa9ffuocjy6SeU4pPzMTLMWn-wty8ZTgqaKcaB0tLzqKyIiwkI_22zNE4ch4_AnhZb6j0EWyvZD85R5gU_oWHSslLGl3lHGefXkxO6ciI_bAn2OuHbQpqTvDyNUn2ilgok3m3dRUz9RlhOlXuYTmNzDjYT2bM7imnq6KCIgRgT5Yd5JVRxHoP8AzpeD8Y6_saYmNeTxLQJK32xS",
};

const qualityMarks = ["Strict Hygiene", "Quality Testing", "Food Safety", "Reliable Distribution"];

export default function HomePage() {
  return (
    <SiteShell currentPath="/">
      <section className="relative overflow-hidden bg-[var(--color-surface)] py-14 md:py-24">
        <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-20">
          <Image
            src={homeImages.milkSplash}
            alt="Decorative milk splash texture"
            fill
            className="object-contain"
            sizes="50vw"
            priority
          />
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:items-center">
          <div className="space-y-7">
            <span className="inline-flex items-center rounded-full bg-[var(--color-secondary-container)] px-4 py-2 font-label text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-secondary)]">
              {homeContent.heroTag}
            </span>

            <h1 className="font-headline text-5xl font-extrabold leading-[1.05] tracking-tight text-[var(--color-primary)] md:text-7xl">
              {homeContent.heroTitle}
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-[var(--color-on-surface-variant)]">
              {homeContent.heroSubtitle}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="/products"
                className="rounded-full bg-[var(--color-primary)] px-7 py-3.5 font-headline text-sm font-bold uppercase tracking-wide text-white shadow-xl shadow-blue-900/25 transition hover:scale-[1.02]"
              >
                Explore Products
              </a>
              <a
                href="/about"
                className="rounded-full bg-white px-7 py-3.5 font-headline text-sm font-bold uppercase tracking-wide text-[var(--color-primary)] ring-1 ring-[var(--color-outline-variant)]/60 transition hover:bg-[var(--color-surface-container-low)]"
              >
                Our Story
              </a>
            </div>
          </div>

          <div className="relative min-h-[430px] md:min-h-[520px]">
            <div className="absolute -right-2 -top-4 h-56 w-56 rounded-full bg-[var(--color-secondary-container)]/50 blur-3xl" />

            <div className="absolute right-10 top-5 h-80 w-64 rotate-2 transition duration-500 hover:rotate-6">
              <Image
                src={homeImages.yoghurtBottle}
                alt="Beklac yogurt bottle"
                fill
                className="object-contain drop-shadow-2xl"
                sizes="(max-width: 1024px) 50vw, 320px"
                priority
              />
            </div>

            <div className="absolute -bottom-2 left-4 h-72 w-72 -rotate-3 transition duration-500 hover:-rotate-6">
              <Image
                src={homeImages.cheeseWheel}
                alt="Beklac cheese wheels"
                fill
                className="object-contain drop-shadow-2xl"
                sizes="(max-width: 1024px) 55vw, 360px"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-surface-container-low)] py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 md:grid-cols-2 md:items-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl">
            <div className="organic-shape absolute inset-0 bg-[var(--color-secondary)]/10" />
            <Image
              src={homeImages.highlands}
              alt="Highlands landscape where Beklac sources milk"
              fill
              className="relative z-10 object-cover"
              sizes="(max-width: 768px) 100vw, 45vw"
            />
          </div>

          <div>
            <h2 className="font-headline text-4xl font-extrabold leading-tight text-[var(--color-primary)] md:text-5xl">
              {homeContent.aboutTitle}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-[var(--color-on-surface-variant)]">
              {homeContent.aboutBody}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {homeContent.pillars.map((pillar) => (
                <article
                  key={pillar.title}
                  className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-[var(--color-outline-variant)]/25"
                >
                  <h3 className="font-headline text-lg font-bold text-[var(--color-primary)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-on-surface-variant)]">
                    {pillar.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-surface)] py-20">
        <div className="mx-auto w-full max-w-7xl px-6">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="font-headline text-4xl font-extrabold text-[var(--color-primary)] md:text-5xl">
                What We Produce
              </h2>
              <p className="mt-2 text-[var(--color-on-surface-variant)]">
                Fresh milk, butter, cream, yogurt, and other milk-based products.
              </p>
            </div>
            <a
              href="/products"
              className="font-headline text-sm font-bold uppercase tracking-wide text-[var(--color-primary)] hover:text-[var(--color-secondary)]"
            >
              View All Products
            </a>
          </div>

          <div className="grid gap-6 md:grid-cols-4 md:grid-rows-[320px_260px]">
            <article className="group relative overflow-hidden rounded-[2rem] md:col-span-2 md:row-span-2">
              <Image
                src={homeImages.cheeseDisplay}
                alt="Artisanal cheese assortment"
                fill
                className="object-cover transition duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent p-7 text-white">
                <p className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-emerald-200">
                  Signature Quality
                </p>
                <h3 className="mt-2 font-headline text-3xl font-bold">Crafted Dairy Range</h3>
                <p className="mt-2 max-w-sm text-sm text-white/85">
                  {productsContent.heroSubtitle}
                </p>
              </div>
            </article>

            <article className="group relative overflow-hidden rounded-[2rem] md:col-span-2">
              <Image
                src={homeImages.yoghurtBowl}
                alt="Creamy yogurt bowls"
                fill
                className="object-cover transition duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 45vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-secondary)]/85 to-transparent p-7 text-white">
                <h3 className="font-headline text-2xl font-bold">Nutritious Cultured Products</h3>
              </div>
            </article>

            <article className="rounded-[2rem] bg-[var(--color-surface-container-low)] p-6">
              <h3 className="font-headline text-2xl font-bold text-[var(--color-primary)]">Cream</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-on-surface-variant)]">
                Rich cream for everyday use and food service applications.
              </p>
            </article>

            <article className="rounded-[2rem] bg-[var(--color-surface-container)] p-6">
              <h3 className="font-headline text-2xl font-bold text-[var(--color-primary)]">Butter</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-on-surface-variant)]">
                Cream-based butter crafted for consistency and dependable flavor.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-surface-container-highest)] py-20">
        <div className="mx-auto w-full max-w-7xl px-6 text-center">
          <h2 className="font-headline text-4xl font-extrabold text-[var(--color-primary)]">
            Why Customers Trust Beklac
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-[var(--color-on-surface-variant)]">
            From sourcing and testing to packaging and delivery, our quality standards are built into every product line.
          </p>

          <div className="mt-10 grid gap-4 rounded-[2rem] bg-white p-8 shadow-sm md:grid-cols-4">
            {qualityMarks.map((item) => (
              <div key={item} className="rounded-2xl bg-[var(--color-surface-container-low)] p-5">
                <p className="font-headline text-lg font-bold text-[var(--color-primary)]">{item}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <div className="relative h-16 w-40 opacity-65 transition hover:opacity-100">
              <Image src={homeImages.kebsLogo} alt="Quality assurance partner logo" fill className="object-contain" sizes="160px" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mb-14 mt-16 w-full max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-[2.4rem] bg-[linear-gradient(135deg,var(--color-primary),var(--color-primary-container))] p-10 text-white md:p-14">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
          <div className="relative max-w-2xl">
            <p className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-blue-100">
              Beklac Updates
            </p>
            <h2 className="mt-3 font-headline text-3xl font-extrabold md:text-4xl">
              Stay informed on product updates and distribution news.
            </h2>
            <p className="mt-4 text-blue-100">
              Subscribe for dairy updates, announcements, and practical insights from the Beklac production team.
            </p>

            <form className="mt-7 flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-full border border-white/30 bg-white/15 px-5 py-3 text-sm text-white placeholder:text-blue-100/80 focus:border-white focus:outline-none sm:flex-1"
              />
              <button
                type="submit"
                className="rounded-full bg-white px-6 py-3 font-headline text-sm font-bold uppercase tracking-wide text-[var(--color-primary)] transition hover:scale-[1.02]"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
