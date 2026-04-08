import Image from "next/image";

import { SiteShell } from "@/components/site-shell";
import { contactContent } from "@/data/content";

const contactImages = {
  hero:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCbjBtIufUuprmOuxz5gnXixfdOUKiD0XulMur7HatIRmWKx6o6MWx299HKC9c7mficoQg_nyJwRpGKlnALAKIl2CR0fb6hZ7zWRrPJqtEDOxm0GKaksSnQpOGpW8B29igeuLLUJbcITOci78moEcNIotOZaIxd7gmQNZRlb2I_IuRvROvEz4gulGZzY7ptYbfvto9r0QthbiXFZlaLA37dSJGpBe570b652ooyfq3Czlr9zt2vfvY-RHP4Ay8Dd8QiozjeuhD76fnz",
  map:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDmPibhHKE2_A4tRxSZTJ7U0WOHklNpw4BiCy5CIvGLv_LivM-gKB_ioDZJf4epIKTUcaDHJ-IifbkSTRzgNYviD-GTzExHI7T1xebUTg11OIa31-FTRHpQNJpLiagFL_5LEK2TQmCckgsxJufelYKnhC4Pvpq833ZiQkETkyjGVtL0udaxKqvKrpuq2p7Df2Bl3JEmqMUP4N9pLnfn5VsbW_7HuO7NaOYNNg1cP2D451v7-FovvGXeaX0KeDFXPRNQLYAR9F8moV5B",
};

export default function ContactPage() {
  return (
    <SiteShell currentPath="/contact">
      <section className="relative overflow-hidden pb-16 pt-8 md:pb-20">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 md:grid-cols-2 md:items-center">
          <div>
            <span className="inline-flex rounded-full bg-[var(--color-secondary-container)]/40 px-4 py-2 font-label text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-secondary)]">
              Contact Beklac
            </span>
            <h1 className="mt-4 font-headline text-5xl font-extrabold leading-[1.06] text-[var(--color-primary)] md:text-7xl">
              {contactContent.heroTitle}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--color-on-surface-variant)]">
              {contactContent.heroSubtitle}
            </p>
          </div>

          <div className="relative min-h-[380px] overflow-hidden rounded-[2rem] shadow-2xl md:min-h-[460px]">
            <Image src={contactImages.hero} alt="Beklac contact hero landscape" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" priority />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 pb-8">
        <div className="grid gap-8 md:grid-cols-12">
          <section className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-[var(--color-outline-variant)]/20 md:col-span-7 md:p-10">
            <h2 className="font-headline text-3xl font-extrabold text-[var(--color-primary)]">Send a Message</h2>
            <form className="mt-7 space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <label className="space-y-2 text-sm">
                  <span className="font-label font-medium text-[var(--color-on-surface-variant)]">Full Name</span>
                  <input
                    type="text"
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-[var(--color-outline-variant)]/40 bg-[var(--color-surface-container-low)] px-4 py-3 outline-none transition focus:border-[var(--color-primary)]"
                  />
                </label>
                <label className="space-y-2 text-sm">
                  <span className="font-label font-medium text-[var(--color-on-surface-variant)]">Email Address</span>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[var(--color-outline-variant)]/40 bg-[var(--color-surface-container-low)] px-4 py-3 outline-none transition focus:border-[var(--color-primary)]"
                  />
                </label>
              </div>

              <label className="space-y-2 text-sm">
                <span className="font-label font-medium text-[var(--color-on-surface-variant)]">Subject</span>
                <div className="relative">
                  <select
                    defaultValue="Product inquiry"
                    className="w-full appearance-none rounded-xl border border-[var(--color-outline-variant)]/40 bg-[var(--color-surface-container-low)] px-4 py-3 pr-12 text-[var(--color-on-surface)] outline-none transition focus:border-[var(--color-primary)] focus:ring-4 focus:ring-[var(--color-primary)]/10"
                  >
                    <option value="Product inquiry">Product inquiry</option>
                    <option value="Distribution partnership">Distribution partnership</option>
                    <option value="Community/CSR collaboration">Community/CSR collaboration</option>
                    <option value="General question">General question</option>
                  </select>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-primary)]"
                  >
                    <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </label>

              <label className="space-y-2 text-sm">
                <span className="font-label font-medium text-[var(--color-on-surface-variant)]">Message</span>
                <textarea
                  rows={6}
                  placeholder="Tell us how we can help"
                  className="w-full rounded-xl border border-[var(--color-outline-variant)]/40 bg-[var(--color-surface-container-low)] px-4 py-3 outline-none transition focus:border-[var(--color-primary)]"
                />
              </label>

              <button
                type="submit"
                className="w-full rounded-full bg-[var(--color-primary)] px-6 py-3.5 font-headline text-sm font-bold uppercase tracking-wide text-white transition hover:scale-[1.01]"
              >
                Send Message
              </button>
            </form>
          </section>

          <aside className="space-y-7 md:col-span-5">
            <article className="rounded-[2rem] bg-[var(--color-surface-container-low)] p-7">
              <h3 className="font-headline text-2xl font-bold text-[var(--color-primary)]">Our Office Region</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-on-surface-variant)]">{contactContent.officeHint}</p>

              <div className="mt-6 space-y-3 rounded-2xl bg-white p-4 text-sm text-[var(--color-on-surface-variant)]">
                <p>
                  Email: <strong>{contactContent.email}</strong>
                </p>
                <p>
                  Phone: <strong>{contactContent.phone}</strong>
                </p>
              </div>

              <p className="mt-4 rounded-xl bg-amber-100 px-4 py-3 text-xs font-label font-semibold uppercase tracking-wide text-amber-900">
                Contact details are placeholders pending final approved directory.
              </p>
            </article>

            <article className="rounded-[2rem] bg-[var(--color-primary)] p-7 text-white">
              <h3 className="font-headline text-2xl font-bold">Follow Beklac Updates</h3>
              <p className="mt-3 text-sm text-blue-100">
                Website content recommends linking social channels for news and announcements.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm">
                {[
                  "Facebook (placeholder)",
                  "X / Twitter (placeholder)",
                  "LinkedIn (placeholder)",
                ].map((item) => (
                  <span key={item} className="rounded-full border border-white/30 px-4 py-2">
                    {item}
                  </span>
                ))}
              </div>
            </article>

            <article className="relative min-h-[250px] overflow-hidden rounded-[2rem] shadow-sm">
              <Image src={contactImages.map} alt="Map style placeholder" fill className="object-cover" sizes="(max-width: 768px) 100vw, 35vw" />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/55 to-transparent p-5 text-white">
                <p className="text-sm">Map area shown for visual parity; final pin and map embed can be wired once location details are confirmed.</p>
              </div>
            </article>
          </aside>
        </div>
      </section>

      <section className="bg-[var(--color-surface-container-low)] py-16">
        <div className="mx-auto w-full max-w-7xl px-6">
          <h2 className="text-center font-headline text-4xl font-extrabold text-[var(--color-primary)]">Why Reach Out to Beklac?</h2>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            <article className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="font-headline text-2xl font-bold text-[var(--color-primary)]">Dedicated Support</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-on-surface-variant)]">
                Get direct responses to questions about products and distribution.
              </p>
            </article>
            <article className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="font-headline text-2xl font-bold text-[var(--color-primary)]">Reliable Logistics</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-on-surface-variant)]">
                Discuss supply needs and delivery expectations with the operations team.
              </p>
            </article>
            <article className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="font-headline text-2xl font-bold text-[var(--color-primary)]">Quality Commitment</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-on-surface-variant)]">
                Share feedback and help us keep quality, safety, and consistency at the highest level.
              </p>
            </article>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
