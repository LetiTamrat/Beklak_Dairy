import Image from "next/image";

import { SiteShell } from "@/components/site-shell";
import { amharicContent } from "@/data/amharic-content";

const productsContent = amharicContent.productsContent;

const productsImages = {
  hero: "/image5.jpg",
  cows: "https://lh3.googleusercontent.com/aida-public/AB6AXuB9PSNEdrNnm6kB_l3o-s4G3Sgt7Wh3RUKEedHo2mSMiIP_qnWBZYTXeupLiUrDjyHBNTp9_1PWssmvOuEwGLY0cp-bqkTCeC-9PQqSDv8cWltEM10wd3Vo_Al19c2aJfqsLhaF7DNTy8mrOgzpO3ee1Nyiq0w86ksbk2-i0ItvtZ8gGaQ_BRGMvwOCmCwKO0H9TaIjSWExPLnmWbICHGvd4O5vNCjJ5ape_GUywCqXTA-YCy8JEQepk4ZaNZelfX1JLqxzGUe7iO5o",
};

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

export default function AmharicProductsPage() {
  return (
    <SiteShell currentPath="/am/products" locale="am">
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

        <div className="relative mx-auto flex min-h-[100vh] w-full max-w-7xl items-end px-6 pb-16 pt-24 md:pb-24 md:pt-32">
          <div className="max-w-3xl rounded-[2rem] p-8 md:p-12">
            <h1 className="font-headline text-5xl font-extrabold leading-[1.12] tracking-normal text-white md:text-7xl">
              {productsContent.heroTitle}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">
              {productsContent.heroSubtitle}
            </p>
          </div>
        </div>
      </section>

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
          className="hidden pointer-events-none absolute inset-0 md:block"
          style={{
            background:
              "linear-gradient(to left, rgba(255,255,255,1) 0%, rgba(255,255,255,0.98) 18%, rgba(255,255,255,0.92) 34%, rgba(255,255,255,0.72) 52%, rgba(255,255,255,0.28) 72%, rgba(255,255,255,0) 100%)",
          }}
        />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-white to-transparent md:hidden" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-2 md:items-center">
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

            <div className="flex flex-col rounded-[1.5rem] bg-white/95 px-4 py-6 md:rounded-[2.5rem] md:bg-transparent md:px-8 md:py-10">
              <h2 className="mt-2 font-headline text-4xl font-extrabold leading-tight text-[var(--color-primary)] md:text-5xl">
                {productsContent.featured.title}
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--color-on-surface-variant)]">
                {productsContent.featured.body}
              </p>

              <div className="mt-8">
                <ul className="space-y-4">
                  {productsContent.featured.bullets.map((bullet) => (
                    <li key={bullet.title} className="flex items-start gap-3">
                      <div className="mt-2 flex h-2 w-2 shrink-0 rounded-full bg-[var(--color-secondary)]" />
                      <p className="leading-relaxed text-[var(--color-on-surface-variant)]">
                        <strong className="font-headline text-[var(--color-primary)]">
                          {bullet.title}
                        </strong>{" "}
                        {bullet.body}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 flex">
                <a
                  href="/am/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-8 py-4 font-headline text-sm font-bold uppercase tracking-wide text-white shadow-xl shadow-blue-900/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--color-primary-container)]">
                  <span>{productsContent.featured.cta}</span>
                  <ArrowIcon />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <h2 className="mt-3 font-headline text-4xl font-extrabold leading-tight text-[var(--color-primary)] md:text-5xl">
              {productsContent.process.title}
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

      <section className="bg-[var(--color-surface-container-low)] py-20">
        <div className="mx-auto grid w-full max-w-7xl items-stretch gap-12 px-6 md:grid-cols-2">
          <div className="relative h-full min-h-[400px] w-full overflow-hidden rounded-[2rem] shadow-xl">
            <Image
              src={productsImages.cows}
              alt="Pasture-fed cattle"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className="flex flex-grow flex-col">
            <h2 className="font-headline text-4xl font-extrabold leading-tight text-[var(--color-primary)] md:text-5xl">
              {productsContent.why.title}
            </h2>
            <ul className="mt-8 flex flex-grow flex-col justify-between gap-5">
              {productsContent.why.reasons.map((reason) => (
                <li
                  key={reason}
                  className="h-full rounded-2xl border border-[var(--color-primary)]/5 bg-white p-6 text-base leading-relaxed text-[var(--color-on-surface-variant)] shadow-sm">
                  {reason}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-16">
        <div className="rounded-[2.2rem] bg-[var(--color-primary)] p-10 text-center text-white md:p-14">
          <h2 className="font-headline text-4xl font-extrabold">
            {productsContent.cta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-blue-100">
            {productsContent.cta.body}
          </p>
          <a
            href="/am/contact"
            className="mt-7 inline-flex rounded-full bg-white px-7 py-3.5 font-headline text-sm font-bold uppercase tracking-wide text-[var(--color-primary)] transition hover:scale-[1.02]">
            {productsContent.cta.button}
          </a>
        </div>
      </section>
    </SiteShell>
  );
}
