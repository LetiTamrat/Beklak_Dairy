import Image from "next/image";

import { SiteShell } from "@/components/site-shell";
import { amharicContent } from "@/data/amharic-content";

const aboutContent = amharicContent.aboutContent;

const aboutImages = {
  hero: "/image3.jpg",
  story:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuD5SQcLiDSZn_5CHpssZ9ZZRxefpVhQZPBsdxkuopDIx3e_jAQdpqVMoiLbmYUdhXZhFd12OQubUs7jEOG-aKXxPmooDJpxIuGj-mEN6aX2EMF7KjNMMd5Keu0Ih9lIbOiqNjR3FfaCZmInTdo09sgdsW4hxZJmz6IjOZVklSk6ZvGa8Qwle8bLUZiy1pAXfNQgHp9kjZXkAQQYS_kCARP6fq1BPfQh-xakMl3nqdzWoZfJdySvhUz1j-4E_IpCsTEdkZF6VOG9SQ8J",
  mission: "/about3.png",
};

const credentialPartners = [
  { src: "/logoo1.png", alt: "Certification logo 1" },
  { src: "/logoo2.jpg", alt: "Certification logo 2" },
  { src: "/logoo3.png", alt: "Certification logo 3" },
];

export default function AmharicAboutPage() {
  return (
    <SiteShell currentPath="/am/about" locale="am">
      <section className="relative min-h-[620px] overflow-hidden bg-[var(--color-surface-container-low)]">
        <Image
          src={aboutImages.hero}
          alt="Beklac highlands landscape"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative mx-auto flex min-h-[620px] w-full max-w-7xl items-center px-6">
          <div className="max-w-3xl">
            <h1 className="font-headline text-5xl font-extrabold leading-[1.12] tracking-normal text-white md:text-7xl">
              {aboutContent.heroTitle}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90">
              {aboutContent.heroSubtitle}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-surface)] py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 md:grid-cols-12 md:items-stretch">
          <div className="relative h-full w-full min-h-[400px] overflow-hidden rounded-[2rem] shadow-2xl md:col-span-7">
            <Image
              src={aboutImages.story}
              alt="Beklac dairy process"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 58vw"
            />
          </div>

          <div className="flex h-full flex-col justify-between py-2 md:col-span-5">
            <div>
              <h2 className="font-headline text-4xl font-extrabold leading-tight text-[var(--color-primary)] md:text-5xl">
                {aboutContent.labels.story}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-[var(--color-on-surface-variant)]">
                {aboutContent.story}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[var(--color-surface-container-low)] p-5">
                <p className="font-headline text-3xl font-extrabold text-[var(--color-secondary)]">
                  100%
                </p>
                <p className="mt-1 text-xs font-label uppercase tracking-widest text-[var(--color-on-surface-variant)]">
                  {aboutContent.labels.qualityFocused}
                </p>
              </div>
              <div className="rounded-2xl bg-[var(--color-surface-container-low)] p-5">
                <p className="font-headline text-3xl font-extrabold text-[var(--color-secondary)]">
                  እለታዊ
                </p>
                <p className="mt-1 text-xs font-label uppercase tracking-widest text-[var(--color-on-surface-variant)]">
                  {aboutContent.labels.freshProcessing}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-surface-container-low)] py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <h2 className="font-headline text-4xl font-extrabold leading-tight text-[var(--color-primary)] md:text-5xl">
              {aboutContent.labels.ceoMessage}
            </h2>
            <div className="mt-6 border-l-4 border-[var(--color-secondary)] pl-5">
              <p className="font-headline text-2xl font-bold text-[var(--color-primary)]">
                {aboutContent.ceoMessage.name}
              </p>
              <p className="mt-2 font-label text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-on-surface-variant)]">
                {aboutContent.ceoMessage.role}
              </p>
            </div>
          </div>

          <div className="space-y-5 text-base leading-relaxed text-[var(--color-on-surface-variant)] md:text-lg">
            {aboutContent.ceoMessage.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20">
        <Image
          src="/Grass Background.jpg"
          alt="Grass background"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative mx-auto w-full max-w-7xl px-6">
          <h2 className="text-center font-headline text-4xl font-extrabold leading-tight text-white md:text-5xl">
            {aboutContent.labels.drivesUs}
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {aboutContent.values.map((value) => (
              <article
                key={value.title}
                className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-[var(--color-outline-variant)]/20">
                <h3 className="font-headline text-2xl font-bold text-[var(--color-primary)]">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-on-surface-variant)]">
                  {value.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-surface-container-low)] py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mt-4 font-headline text-3xl font-extrabold leading-tight text-[var(--color-primary)] md:text-5xl">
              {aboutContent.labels.certifiedQuality}
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-[var(--color-on-surface-variant)]">
              {aboutContent.credentialsBody}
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

      <section className="py-20">
        <div className="mx-auto w-full max-w-7xl px-6">
          <div className="grid overflow-hidden rounded-[2.2rem] bg-[var(--color-primary)] shadow-2xl md:grid-cols-5">
            <div className="p-10 text-white md:col-span-3 md:p-14">
              <h2 className="font-headline text-4xl font-extrabold md:text-5xl">
                {aboutContent.labels.mission}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-blue-100">
                {aboutContent.missionPoints[0]}
              </p>
              <ul className="mt-6 list-disc space-y-2 pl-5 text-sm leading-relaxed text-blue-100">
                {aboutContent.missionPoints.slice(1).map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>

            <div className="relative min-h-[300px] md:col-span-2 md:min-h-full">
              <Image
                src={aboutImages.mission}
                alt="Beklac leadership portrait"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
              <div className="absolute inset-x-0 bottom-0 bg-[var(--color-primary)]/80 p-5 text-sm leading-relaxed text-white backdrop-blur-sm md:m-4 md:rounded-xl">
                {aboutContent.missionStory}
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
