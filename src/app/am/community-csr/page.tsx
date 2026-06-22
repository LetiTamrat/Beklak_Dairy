import Image from "next/image";

import { SiteShell } from "@/components/site-shell";
import { amharicContent } from "@/data/amharic-content";

const communityContent = amharicContent.communityContent;

const communityImages = {
  hero: "/image2.jpg",
  farmer:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCL6cZiOIXdIlyhZrBUitq5wsOazpLhSrNOgbhL5DHrcMz3i-Fp4r77bKH74rxmxbvyxNEL9vT9w0OgZmhm-gKg9-FQkhfJH2UU9vOQIalWC3kcVk_a-pCTFu0UbXbg4M6n6IL0oamzPc5-eXGVjwkLnMfD3CFvYDYVUHvNxJoWX511lC-keH7DxRqxUROB5MM2piBGpz6BvQTJhkoPzb5mQwDqKJQzQeAkWdin4EI4lRBFj9XScMsajw6Vp9ixCVVO2-sODC0NPuy_",
};

export default function AmharicCommunityCSRPage() {
  return (
    <SiteShell currentPath="/am/community-csr" locale="am">
      <section className="relative min-h-[100vh] overflow-hidden">
        <Image
          src={communityImages.hero}
          alt="Community and landscape panorama"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative mx-auto flex min-h-[100vh] w-full max-w-7xl items-end px-6 pb-16 pt-24 md:pb-24 md:pt-32">
          <div className="max-w-3xl rounded-[2rem] p-8 md:p-12">
            <h1 className="font-headline text-5xl font-extrabold leading-[1.12] tracking-normal text-white md:text-7xl">
              {communityContent.heroTitle}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-white/90">
              {communityContent.heroSubtitle}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-surface-container-low)] py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <h2 className="font-headline text-4xl font-extrabold text-[var(--color-primary)] md:text-5xl">
              {communityContent.farmerTitle}
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--color-on-surface-variant)]">
              {communityContent.farmerBody}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <article className="rounded-2xl bg-white p-5 shadow-sm">
                <h3 className="font-headline text-2xl font-bold text-[var(--color-primary)]">
                  {communityContent.localNetworkTitle}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-on-surface-variant)]">
                  {communityContent.localNetworkBody}
                </p>
              </article>
              <article className="rounded-2xl bg-white p-5 shadow-sm">
                <h3 className="font-headline text-2xl font-bold text-[var(--color-primary)]">
                  {communityContent.sharedGrowthTitle}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-on-surface-variant)]">
                  {communityContent.sharedGrowthBody}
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
              {communityContent.imageCaption}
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
              {communityContent.environmentKicker}
            </p>
            <h2 className="mt-3 font-headline text-4xl font-extrabold md:text-5xl">
              {communityContent.environmentTitle}
            </h2>
            <p className="mt-5 text-blue-100">
              {communityContent.environmentBody}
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
        </div>
      </section>
    </SiteShell>
  );
}
