import Image from "next/image";

import { SiteShell } from "@/components/site-shell";
import { amharicContent } from "@/data/amharic-content";

const newsContent = amharicContent.newsContent;
const [featuredPost] = newsContent.posts;

export default function AmharicNewsPage() {
  return (
    <SiteShell currentPath="/am/news" locale="am">
      <section className="relative min-h-[620px] overflow-hidden">
        <Image
          src={featuredPost.image}
          alt="Beklac Dairy production launch"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-black/35" />

        <div className="relative mx-auto flex min-h-[620px] w-full max-w-7xl items-end px-6 pb-16 pt-28 md:pb-20 md:pt-36">
          <div className="max-w-4xl">
            <h1 className="mt-4 font-headline text-5xl font-extrabold leading-[1.12] tracking-normal text-white md:text-7xl">
              {newsContent.heroTitle}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90">
              {newsContent.heroSubtitle}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-surface-container-low)] py-20">
        <div className="mx-auto w-full max-w-7xl px-6">
          <div className="mb-10 max-w-3xl">
            <h2 className="font-headline text-4xl font-extrabold leading-tight text-[var(--color-primary)] md:text-5xl">
              {newsContent.sectionTitle}
            </h2>
          </div>

          <aside className="rounded-[2rem] bg-[var(--color-primary)] p-7 text-white shadow-lg md:p-9">
            <div className="grid gap-6 lg:grid-cols-[0.65fr_1fr] lg:items-start">
              <div>
                <h2 className="font-headline text-3xl font-extrabold leading-tight md:text-4xl">
                  {newsContent.updatesTitle}
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-blue-100">
                  {featuredPost.excerpt}
                </p>
              </div>

              <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {newsContent.updateTopics.map((topic) => (
                  <li
                    key={topic}
                    className="border-b border-white/20 pb-3 text-sm leading-relaxed text-blue-100">
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="mt-8">
            <article
              id="first-production"
              className="flex flex-col rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-[var(--color-outline-variant)]/20 md:p-12">
              <div className="grid gap-7 md:grid-cols-[7rem_1fr] md:items-start">
                <div className="w-fit border-l-4 border-[var(--color-secondary)] bg-[var(--color-surface-container-low)] px-5 py-4 text-[var(--color-primary)] md:w-full">
                  <time
                    dateTime={featuredPost.dateTime}
                    className="flex flex-col font-headline leading-none">
                    <span className="text-sm font-bold uppercase tracking-[0.18em]">
                      {featuredPost.dateParts.month}
                    </span>
                    <span className="mt-2 text-5xl font-extrabold">
                      {featuredPost.dateParts.day}
                    </span>
                    <span className="mt-2 text-sm font-bold">
                      {featuredPost.dateParts.year}
                    </span>
                  </time>
                </div>

                <div>
                  <h2 className="font-headline text-3xl font-extrabold leading-tight text-[var(--color-primary)] md:text-5xl">
                    {featuredPost.title}
                  </h2>

                  <p className="mt-8 text-lg leading-relaxed text-[var(--color-on-surface-variant)]">
                    {featuredPost.content}
                  </p>
                </div>
              </div>

              <div className="mt-auto pt-8">
                <div className="border-t border-[var(--color-outline-variant)]/30 pt-6">
                  <p className="font-label text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-on-surface-variant)]">
                    {newsContent.rolloutLabel}
                  </p>
                  <p className="mt-3 font-headline text-2xl font-bold leading-tight text-[var(--color-primary)]">
                    {newsContent.rolloutText}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
