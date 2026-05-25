import Image from "next/image";

import { SiteShell } from "@/components/site-shell";
import { aboutContent } from "@/data/content";

const aboutImages = {
  hero: "/Grass Background.jpg",
  story:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuD5SQcLiDSZn_5CHpssZ9ZZRxefpVhQZPBsdxkuopDIx3e_jAQdpqVMoiLbmYUdhXZhFd12OQubUs7jEOG-aKXxPmooDJpxIuGj-mEN6aX2EMF7KjNMMd5Keu0Ih9lIbOiqNjR3FfaCZmInTdo09sgdsW4hxZJmz6IjOZVklSk6ZvGa8Qwle8bLUZiy1pAXfNQgHp9kjZXkAQQYS_kCARP6fq1BPfQh-xakMl3nqdzWoZfJdySvhUz1j-4E_IpCsTEdkZF6VOG9SQ8J",
  mission:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBWcXaADUcr5ggp02vskzr_rNMi75NIWOatCQaqWdejtcc-Ol-Xdo1ko-uxoFWH7fg88gG1UnwlL9qMlQy0Sg7FYNrYCQzV9_jw61n2LSt0tGGI0UBIjBG6e70TGnfLts8Ds16ZzA6bx57lZAR_z46IZ8AXFfnAqBW3VJfQwmBViUGbIQYuNWJC4TSSwnszgL9Ze85BRCJ8MJRszlPNM08sYcxYM4p42zsJy4YVijs3jf3DZORX68motyHHVubnA3PoHLFA0fkxM0oO",
  teamLead:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCYIxT6I2I941Knk9mD3fPhD-qG_8vQmGCyQ01is2wODlzWjm-UHfY0jMnfRQlcQBSq-wlZcnAuPn9tYgvoZQPdfoo8t4xTeap6xvKZM1VdbiQ3C7XT-T4xg4I-5iO3-be7CbuyaRXuP-YDkoIti3z1638kxANEp0WqsNDY3Z5QVFBoZrKvzGqbya-E3R0adPfLfveGnfix_AgFKIUrRcvMbHhlW7GWw8Cu47mjREFsEGjS1Yb3ZtP1T6uPRL9y-l6JQli6hiP-TI-8",
  teamA:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAkTAHWsqFIKobUxlUcx9MyN-A89x4Gvi0152BYUOPk3h1Rx-IoBWzj3pjg7b4kSIQIBR44XXCvpGei0UJUEz7Dg_InRg5o-FnRukAXkV4gXtMdpich2IgaiMK-dr6Zr6ROrZ7ZntqcJZy--6Ic10FKxK7br98jQmi_ODQEI6dNNN2h-Hh0HUQRNhWGp64_OF-PKzo5qv0shJHGB-AQYaRnUJ9Y_hg6VcqSkW2zEG_WMaXPTtKmvLDq6hgGC-44K_6iiQ4xHv4AkOV_",
  teamB:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBVpTz7jxQYjzgO7HYAmcdIOGr1GE65rcv7YCfOVmumuacsW2WEz4iVndo8nSDhwa1gADpXt2QnuOA0ClaEcRgJ0B_pABNNhSCCqKW10irR_rSrM_R6sBM0QMX3NehUtPIS5ma0z3NCh5yaj5z64GWLdiuJ_t8t-dB6HLfJereaud1spYk25jatUYoJ9TkXyoEXJTcToy94PWjqXPRWz3uVOvEcksvoP-_Xq2uCRvjZhnPRuYP2xo9UW0u7CyMii61d4U1z08MQpWRB",
  teamC:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuA6vI4Q0FaW-wezEM9fKOgmwDCiG9lcmAPH1CNSzkTq8xylqirfQN6U9yG8NrNxGFhiGhTD_B8msmGQW6UYD1pJR3W6XKVpHL7OB2G4YYem8mBcAIn4bS0yKuM5Y0QQtLhIxJub-iHIcjpZjqDe8V-pbRT0tsXijqRE-j2SETLqfU_aai8mc-6mV4H2i1OiEK4Pgv6XD5N9-NgggD0FOXhdBVSUddx3XglJBoiUBgqoEokVWzPNhDPZpk_nkInA21pcJRVQn4voW5Py",
};

const leadershipCards = [
  {
    name: "Leadership Profile A",
    role: "Operations Leadership",
    image: aboutImages.teamLead,
  },
  {
    name: "Leadership Profile B",
    role: "Quality & Food Safety",
    image: aboutImages.teamA,
  },
  {
    name: "Leadership Profile C",
    role: "Supply Chain",
    image: aboutImages.teamB,
  },
  {
    name: "Leadership Profile D",
    role: "Sustainability",
    image: aboutImages.teamC,
  },
];

export default function AboutPage() {
  return (
    <SiteShell currentPath="/about">
      <section className="relative min-h-[620px] overflow-hidden bg-[var(--color-surface-container-low)]">
        <Image
          src={aboutImages.hero}
          alt="Beklac highlands landscape"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />

        <div className="relative mx-auto flex w-full max-w-7xl px-6 py-24 md:py-28">
          <div className="max-w-3xl rounded-[2rem] bg-white/70 p-8 md:p-12">
            <p className="font-label text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-secondary)]">
              About Beklac Dairy
            </p>
            <h1 className="mt-4 font-headline text-5xl font-extrabold leading-[1.05] tracking-tight text-[var(--color-primary)] md:text-7xl">
              {aboutContent.heroTitle}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--color-on-surface-variant)]">
              {aboutContent.heroSubtitle}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-surface)] py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 md:grid-cols-12 md:items-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl md:col-span-7">
            <Image
              src={aboutImages.story}
              alt="Beklac dairy process"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 58vw"
            />
          </div>

          <div className="md:col-span-5">
            <h2 className="font-headline text-4xl font-bold text-[var(--color-primary)]">
              Our Story
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-[var(--color-on-surface-variant)]">
              {aboutContent.story}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[var(--color-surface-container-low)] p-4">
                <p className="font-headline text-3xl font-extrabold text-[var(--color-secondary)]">
                  100%
                </p>
                <p className="text-xs font-label uppercase tracking-widest text-[var(--color-on-surface-variant)]">
                  Quality Focused
                </p>
              </div>
              <div className="rounded-2xl bg-[var(--color-surface-container-low)] p-4">
                <p className="font-headline text-3xl font-extrabold text-[var(--color-secondary)]">
                  Daily
                </p>
                <p className="text-xs font-label uppercase tracking-widest text-[var(--color-on-surface-variant)]">
                  Fresh Processing
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-surface-container-low)] py-20">
        <div className="mx-auto w-full max-w-7xl px-6">
          <h2 className="text-center font-headline text-4xl font-extrabold text-[var(--color-primary)] md:text-5xl">
            What Drives Us
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {aboutContent.values.map((value) => (
              <article
                key={value.title}
                className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-[var(--color-outline-variant)]/20"
              >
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

      <section className="py-20">
        <div className="mx-auto w-full max-w-7xl px-6">
          <div className="grid overflow-hidden rounded-[2.2rem] bg-[var(--color-primary)] shadow-2xl md:grid-cols-5">
            <div className="p-10 text-white md:col-span-3 md:p-14">
              <p className="font-label text-xs font-semibold uppercase tracking-[0.18em] text-blue-100">
                Mission & Vision
              </p>
              <h2 className="mt-4 font-headline text-4xl font-extrabold md:text-5xl">
                Our Mission
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-blue-100">
                {aboutContent.missionPoints[0]}
              </p>
              <ul className="mt-6 space-y-2 text-sm leading-relaxed text-blue-100">
                {aboutContent.missionPoints.slice(1).map((point) => (
                  <li key={point}>• {point}</li>
                ))}
              </ul>
              <p className="mt-8 rounded-2xl bg-white/10 p-5 text-sm leading-relaxed text-white">
                {aboutContent.story}
              </p>
            </div>

            <div className="relative min-h-[300px] md:col-span-2 md:min-h-full">
              <Image
                src={aboutImages.mission}
                alt="Beklac leadership portrait"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-surface)] py-20">
        <div className="mx-auto w-full max-w-7xl px-6">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-headline text-4xl font-extrabold text-[var(--color-primary)]">
              Leadership & Teams
            </h2>
            <span className="rounded-full bg-amber-100 px-4 py-2 text-xs font-label font-semibold uppercase tracking-wider text-amber-900">
              Copy review: profile names from design mock
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-4">
            {leadershipCards.map((card, index) => (
              <article
                key={card.name}
                className={`group relative overflow-hidden rounded-[2rem] bg-[var(--color-surface-container-low)] ${
                  index === 0
                    ? "md:col-span-2 md:row-span-2 md:min-h-[540px]"
                    : "min-h-[260px]"
                }`}
              >
                <Image
                  src={card.image}
                  alt={card.name}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                  sizes={
                    index === 0
                      ? "(max-width: 768px) 100vw, 50vw"
                      : "(max-width: 768px) 100vw, 25vw"
                  }
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent p-6 text-white">
                  <p className="font-headline text-lg font-bold">{card.name}</p>
                  <p className="text-sm text-white/85">{card.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
