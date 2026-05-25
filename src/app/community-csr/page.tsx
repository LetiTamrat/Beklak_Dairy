import Image from "next/image";

import { SiteShell } from "@/components/site-shell";
import { communityContent } from "@/data/content";

const communityImages = {
  hero: "/Grass Background.jpg",
  farmer:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCL6cZiOIXdIlyhZrBUitq5wsOazpLhSrNOgbhL5DHrcMz3i-Fp4r77bKH74rxmxbvyxNEL9vT9w0OgZmhm-gKg9-FQkhfJH2UU9vOQIalWC3kcVk_a-pCTFu0UbXbg4M6n6IL0oamzPc5-eXGVjwkLnMfD3CFvYDYVUHvNxJoWX511lC-keH7DxRqxUROB5MM2piBGpz6BvQTJhkoPzb5mQwDqKJQzQeAkWdin4EI4lRBFj9XScMsajw6Vp9ixCVVO2-sODC0NPuy_",
  children:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDEhTFzN3p2aAL78vM05bxBR27l7oFIx8xlwhXc415TqbVjUH-xn2DhoIg1CEEgyR7admpxv70W5hQEp-6JdM5okSWNwykKJkBZD9tadippuKNW9f71LrDuD3khB5shpzAdh_Hr6zRBidQy8yvCmz7JN8v3I3bVBI4-55eKf-K8An-JAqqlEF9Z8CY5rXqDTg5lOv3_8L6ax1-9-Vi_EO_vMV_aK5869BpYvCTNkRYUrVXY12pczgFq7Ris9JaivAoFLVAEMqD-UQ_7",
  nema: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBxrW8UtSopRwLM9G2jfDSTTMHtZTMtZbv5aXCCnZzFKZ-PEueBg1Vv_8MhYL9VUPDElanQ45zytdgXROcISFd4Ndf0kKPPJL9rzIzUQJUYAzmF97GL06t3blTkasX4xsKjBdz3oKr1sypo8CBztuMAoIKUTk2_d2AqgKi-GVPqphFNs8C-MmaARelRtIgD8SnwnlR-JQbGk_WY5vh6GygnkYR6iQJbsnVU56b9ALch4XHyIiGRpKh0E33KM3Enhmf53NmulR5lTHg",
};

export default function CommunityCSRPage() {
  return (
    <SiteShell currentPath="/community-csr">
      <section className="relative min-h-[620px] overflow-hidden">
        <Image
          src={communityImages.hero}
          alt="Community and landscape panorama"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-surface)] via-[var(--color-surface)]/75 to-transparent" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-24 md:py-28">
          <div className="glass-panel max-w-3xl rounded-[2rem] p-8 md:p-12">
            <span className="font-label text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-secondary)]">
              Community & CSR
            </span>
            <h1 className="mt-4 font-headline text-5xl font-extrabold leading-[1.05] text-[var(--color-primary)] md:text-7xl">
              {communityContent.heroTitle}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[var(--color-on-surface-variant)]">
              {communityContent.heroSubtitle}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-surface-container-low)] py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <h2 className="font-headline text-4xl font-extrabold text-[var(--color-primary)] md:text-5xl">
              Farmer Partnerships That Build Long-Term Trust
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--color-on-surface-variant)]">
              We do more than buy milk. Beklac builds dependable supplier
              relationships and supports local producers with consistent
              engagement and fair collaboration.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <article className="rounded-2xl bg-white p-5 shadow-sm">
                <h3 className="font-headline text-2xl font-bold text-[var(--color-primary)]">
                  Local Network
                </h3>
                <p className="mt-2 text-sm text-[var(--color-on-surface-variant)]">
                  Working closely with local milk suppliers in nearby dairy
                  communities.
                </p>
              </article>
              <article className="rounded-2xl bg-white p-5 shadow-sm">
                <h3 className="font-headline text-2xl font-bold text-[var(--color-primary)]">
                  Shared Growth
                </h3>
                <p className="mt-2 text-sm text-[var(--color-on-surface-variant)]">
                  Strengthening livelihoods through stable sourcing
                  relationships.
                </p>
              </article>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] shadow-2xl md:col-span-5 md:min-h-[420px]">
            <Image
              src={communityImages.farmer}
              alt="Local dairy farmer portrait"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
            <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-white/90 p-4 text-sm text-[var(--color-on-surface-variant)] backdrop-blur-sm">
              Strong supplier partnerships are central to Beklac quality
              promise.
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[var(--color-primary)] py-20 text-white">
        <div className="pointer-events-none absolute inset-0 opacity-15">
          <div className="h-full w-full bg-[radial-gradient(circle_at_top,white_0%,transparent_60%)]" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-green-200">
              Environmental Responsibility
            </p>
            <h2 className="mt-3 font-headline text-4xl font-extrabold md:text-5xl">
              Operational Discipline with Sustainable Intent
            </h2>
            <p className="mt-5 text-blue-100">
              Beklac designs processing operations for efficiency, reliability,
              and long-term environmental responsibility.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {communityContent.pillars.map((pillar) => (
              <article
                key={pillar.title}
                className="rounded-[2rem] border border-white/20 bg-white/10 p-6 backdrop-blur-md">
                <h3 className="font-headline text-2xl font-bold">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-blue-100">
                  {pillar.body}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <div className="flex items-center gap-6 rounded-full border border-white/20 bg-black/20 px-8 py-4">
              <div className="relative h-14 w-24 opacity-80">
                <Image
                  src={communityImages.nema}
                  alt="NEMA inspired certification mark"
                  fill
                  className="object-contain"
                  sizes="96px"
                />
              </div>
              <div className="h-8 w-px bg-white/20" />
              <p className="text-sm text-blue-100">
                Environmental compliance references in design mock, pending
                final policy copy.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-surface)] py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-14 px-6 md:grid-cols-2 md:items-center">
          <div className="relative overflow-hidden rounded-[2rem] shadow-xl md:min-h-[420px]">
            <Image
              src={communityImages.children}
              alt="Community wellbeing program visual"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 45vw"
            />
          </div>

          <div>
            <p className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-tertiary)]">
              Community Wellbeing
            </p>
            <h2 className="mt-3 font-headline text-4xl font-extrabold text-[var(--color-primary)] md:text-5xl">
              Nutrition, Access, and Community Impact
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-[var(--color-on-surface-variant)]">
              By delivering safe and nutritious dairy products consistently,
              Beklac contributes to healthier households while creating stable
              value across the local dairy economy.
            </p>
            <p className="mt-5 rounded-2xl bg-[var(--color-surface-container-low)] p-5 text-sm text-[var(--color-on-surface-variant)]">
              Some campaign labels and program names in the visual design were
              mock content and should be finalized during copy review.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="rounded-[2.2rem] bg-[var(--color-surface-container-low)] p-10 text-center md:p-14">
          <h2 className="font-headline text-4xl font-extrabold text-[var(--color-primary)]">
            Work with Beklac on Community Initiatives
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[var(--color-on-surface-variant)]">
            Reach out for partnership conversations related to supply-chain
            collaboration, responsible production, and local impact programs.
          </p>
          <a
            href="/contact"
            className="mt-7 inline-flex rounded-full bg-[var(--color-primary)] px-7 py-3.5 font-headline text-sm font-bold uppercase tracking-wide text-white transition hover:scale-[1.02]">
            Contact Community Team
          </a>
        </div>
      </section>
    </SiteShell>
  );
}
