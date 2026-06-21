import Image from "next/image";

import { SiteShell } from "@/components/site-shell";
import { aboutContent } from "@/data/content";

const aboutImages = {
  hero: "/image3.jpg",
  story:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuD5SQcLiDSZn_5CHpssZ9ZZRxefpVhQZPBsdxkuopDIx3e_jAQdpqVMoiLbmYUdhXZhFd12OQubUs7jEOG-aKXxPmooDJpxIuGj-mEN6aX2EMF7KjNMMd5Keu0Ih9lIbOiqNjR3FfaCZmInTdo09sgdsW4hxZJmz6IjOZVklSk6ZvGa8Qwle8bLUZiy1pAXfNQgHp9kjZXkAQQYS_kCARP6fq1BPfQh-xakMl3nqdzWoZfJdySvhUz1j-4E_IpCsTEdkZF6VOG9SQ8J",
  mission: "/about3.png",
  ceo: "",
  teamLead:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCYIxT6I2I941Knk9mD3fPhD-qG_8vQmGCyQ01is2wODlzWjm-UHfY0jMnfRQlcQBSq-wlZcnAuPn9tYgvoZQPdfoo8t4xTeap6xvKZM1VdbiQ3C7XT-T4xg4I-5iO3-be7CbuyaRXuP-YDkoIti3z1638kxANEp0WqsNDY3Z5QVFBoZrKvzGqbya-E3R0adPfLfveGnfix_AgFKIUrRcvMbHhlW7GWw8Cu47mjREFsEGjS1Yb3ZtP1T6uPRL9y-l6JQli6hiP-TI-8",
  teamA:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAkTAHWsqFIKobUxlUcx9MyN-A89x4Gvi0152BYUOPk3h1Rx-IoBWzj3pjg7b4kSIQIBR44XXCvpGei0UJUEz7Dg_InRg5o-FnRukAXkV4gXtMdpich2IgaiMK-dr6Zr6ROrZ7ZntqcJZy--6Ic10FKxK7br98jQmi_ODQEI6dNNN2h-Hh0HUQRNhWGp64_OF-PKzo5qv0shJHGB-AQYaRnUJ9Y_hg6VcqSkW2zEG_WMaXPTtKmvLDq6hgGC-44K_6iiQ4xHv4AkOV_",
  teamB:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBVpTz7jxQYjzgO7HYAmcdIOGr1GE65rcv7YCfOVmumuacsW2WEz4iVndo8nSDhwa1gADpXt2QnuOA0ClaEcRgJ0B_pABNNhSCCqKW10irR_rSrM_R6sBM0QMX3NehUtPIS5ma0z3NCh5yaj5z64GWLdiuJ_t8t-dB6HLfJereaud1spYk25jatUYoJ9TkXyoEXJTcToy94PWjqXPRWz3uVOvEcksvoP-_Xq2uCRvjZhnPRuYP2xo9UW0u7CyMii61d4U1z08MQpWRB",
  teamC:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuA6vI4Q0FaW-wezEM9fKOgmwDCiG9lcmAPH1CNSzkTq8xylqirfQN6U9yG8NrNxGFhiGhTD_B8msmGQW6UYD1pJR3W6XKVpHL7OB2G4YYem8mBcAIn4bS0yKuM5Y0QQtLhIxJub-iHIcjpZjqDe8V-pbRT0tsXijqRE-j2SETLqfU_aai8mc-6mV4H2i1OiEK4Pgv6XD5N9-NgggD0FOXhdBVSUddx3XglJBoiUBgqoEokVWzPNhDPZpk_nkInA21pcJRVQn4voW5Py",
};

const credentialPartners = [
  { src: "/logoo1.png", alt: "Certification logo 1" },
  { src: "/logoo2.jpg", alt: "Certification logo 2" },
  { src: "/logoo3.png", alt: "Certification logo 3" },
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
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative mx-auto flex w-full max-w-7xl items-center px-6 min-h-[620px]">
          <div className="max-w-3xl">
            <h1 className="font-headline text-5xl font-extrabold leading-[1.05] tracking-tight text-white md:text-7xl">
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

          <div className="flex h-full flex-col justify-between md:col-span-5 py-2">
            <div>
              <h2 className="font-headline text-4xl font-extrabold leading-tight text-[var(--color-primary)] md:text-5xl">
                Our Story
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
                  Quality Focused
                </p>
              </div>
              <div className="rounded-2xl bg-[var(--color-surface-container-low)] p-5">
                <p className="font-headline text-3xl font-extrabold text-[var(--color-secondary)]">
                  Daily
                </p>
                <p className="mt-1 text-xs font-label uppercase tracking-widest text-[var(--color-on-surface-variant)]">
                  Fresh Processing
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-surface-container-low)] py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="relative min-h-[430px] overflow-hidden rounded-[2rem] bg-[var(--color-primary)] shadow-2xl">
              {aboutImages.ceo ? (
                <Image
                  src={aboutImages.ceo}
                  alt={`${aboutContent.ceoMessage.name}, ${aboutContent.ceoMessage.role}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              ) : (
                <div className="flex min-h-[430px] items-center justify-center bg-[var(--color-primary)] px-8 text-center">
                  <div>
                    <p className="font-headline text-8xl font-extrabold leading-none text-white/95">
                      TZ
                    </p>
                    <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[var(--color-secondary-container)]" />
                  </div>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-black/45 p-6 text-white backdrop-blur-sm">
                <p className="font-headline text-2xl font-bold">
                  {aboutContent.ceoMessage.name}
                </p>
                <p className="mt-1 text-sm uppercase tracking-widest text-white/80">
                  {aboutContent.ceoMessage.role}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="mt-3 font-headline text-4xl font-extrabold leading-tight text-[var(--color-primary)] md:text-5xl">
              A Message from Our CEO
            </h2>
            <div className="mt-7 space-y-5 text-base leading-relaxed text-[var(--color-on-surface-variant)] md:text-lg">
              {aboutContent.ceoMessage.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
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
            What Drives Us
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

      {/* QUALITY CREDENTIALS SECTION */}
      <section className="bg-[var(--color-surface-container-low)] py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mt-4 font-headline text-3xl font-extrabold leading-tight text-[var(--color-primary)] md:text-5xl">
              Certified Quality You Can Trust
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-[var(--color-on-surface-variant)]">
              Our commitment to excellence is verified by leading industry
              authorities. We strictly adhere to international safety and
              quality standards to bring you pure, premium dairy products every
              single day.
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
                {aboutContent.story}
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
