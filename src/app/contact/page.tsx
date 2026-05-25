"use client";

import { useState } from "react";
import Image from "next/image";

import { SiteShell } from "@/components/site-shell";
import { contactContent } from "@/data/content";

const contactImages = {
  hero: "/Car-Branding.png",
};

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Product inquiry",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to send message");
      }

      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        subject: "Product inquiry",
        message: "",
      });
    } catch (error) {
      setSubmitStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "An error occurred",
      );
    } finally {
      setIsLoading(false);
    }
  };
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

          <div className="relative min-h-[340px] overflow-hidden rounded-[2rem] shadow-2xl md:min-h-[420px]">
            <Image
              src={contactImages.hero}
              alt="Beklac contact hero landscape"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 pb-8">
        <div className="grid gap-8 md:grid-cols-12">
          <section className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-[var(--color-outline-variant)]/20 md:col-span-7 md:p-10">
            <h2 className="font-headline text-3xl font-extrabold text-[var(--color-primary)]">
              Send a Message
            </h2>
            <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
              {submitStatus === "success" && (
                <div className="rounded-xl bg-green-50 p-4 text-sm text-green-800">
                  ✓ Message sent successfully! We'll get back to you soon.
                </div>
              )}

              {submitStatus === "error" && (
                <div className="rounded-xl bg-red-50 p-4 text-sm text-red-800">
                  ✗ {errorMessage}
                </div>
              )}

              <div className="grid gap-5 md:grid-cols-2">
                <label className="space-y-2 text-sm">
                  <span className="font-label font-medium text-[var(--color-on-surface-variant)]">
                    Full Name
                  </span>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                    disabled={isLoading}
                    className="w-full rounded-xl border border-[var(--color-outline-variant)]/40 bg-[var(--color-surface-container-low)] px-4 py-3 outline-none transition focus:border-[var(--color-primary)] disabled:opacity-50"
                  />
                </label>
                <label className="space-y-2 text-sm">
                  <span className="font-label font-medium text-[var(--color-on-surface-variant)]">
                    Email Address
                  </span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    disabled={isLoading}
                    className="w-full rounded-xl border border-[var(--color-outline-variant)]/40 bg-[var(--color-surface-container-low)] px-4 py-3 outline-none transition focus:border-[var(--color-primary)] disabled:opacity-50"
                  />
                </label>
              </div>

              <label className="space-y-2 text-sm">
                <span className="font-label font-medium text-[var(--color-on-surface-variant)]">
                  Subject
                </span>
                <div className="relative">
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    disabled={isLoading}
                    className="w-full appearance-none rounded-xl border border-[var(--color-outline-variant)]/40 bg-[var(--color-surface-container-low)] px-4 py-3 pr-12 text-[var(--color-on-surface)] outline-none transition focus:border-[var(--color-primary)] focus:ring-4 focus:ring-[var(--color-primary)]/10 disabled:opacity-50">
                    <option value="Product inquiry">Product inquiry</option>
                    <option value="Distribution partnership">
                      Distribution partnership
                    </option>
                    <option value="Community/CSR collaboration">
                      Community/CSR collaboration
                    </option>
                    <option value="General question">General question</option>
                  </select>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-primary)]">
                    <path
                      d="M5 7.5L10 12.5L15 7.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </label>

              <label className="space-y-2 text-sm">
                <span className="font-label font-medium text-[var(--color-on-surface-variant)]">
                  Message
                </span>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  placeholder="Tell us how we can help"
                  required
                  disabled={isLoading}
                  className="w-full rounded-xl border border-[var(--color-outline-variant)]/40 bg-[var(--color-surface-container-low)] px-4 py-3 outline-none transition focus:border-[var(--color-primary)] disabled:opacity-50"
                />
              </label>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full rounded-full bg-[var(--color-primary)] px-6 py-3.5 font-headline text-sm font-bold uppercase tracking-wide text-white transition hover:scale-[1.01] disabled:opacity-50 disabled:cursor-not-allowed">
                {isLoading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </section>

          <aside className="space-y-7 md:col-span-5">
            <article className="rounded-[2rem] bg-[var(--color-surface-container-low)] p-7">
              <h3 className="font-headline text-2xl font-bold text-[var(--color-primary)]">
                Our Office Region
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-on-surface-variant)]">
                {contactContent.officeHint}
              </p>

              <div className="mt-6 space-y-3 rounded-2xl bg-white p-4 text-sm text-[var(--color-on-surface-variant)]">
                <p>
                  Email: <strong>{contactContent.email}</strong>
                </p>
                <p>
                  Phone: <strong>{contactContent.phone}</strong>
                </p>
              </div>

              <p className="mt-4 rounded-xl bg-amber-100 px-4 py-3 text-xs font-label font-semibold uppercase tracking-wide text-amber-900">
                Contact details are placeholders pending final approved
                directory.
              </p>
            </article>

            <article className="rounded-[2rem] bg-[var(--color-primary)] p-7 text-white">
              <h3 className="font-headline text-2xl font-bold">
                Follow Beklac Updates
              </h3>
              <p className="mt-3 text-sm text-blue-100">
                Website content recommends linking social channels for news and
                announcements.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm">
                {[
                  "Facebook (placeholder)",
                  "X / Twitter (placeholder)",
                  "LinkedIn (placeholder)",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/30 px-4 py-2">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          </aside>
        </div>
      </section>

      <section className="bg-[var(--color-surface-container-low)] py-16">
        <div className="mx-auto w-full max-w-7xl px-6">
          <h2 className="text-center font-headline text-4xl font-extrabold text-[var(--color-primary)]">
            Why Reach Out to Beklac?
          </h2>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            <article className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="font-headline text-2xl font-bold text-[var(--color-primary)]">
                Dedicated Support
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-on-surface-variant)]">
                Get direct responses to questions about products and
                distribution.
              </p>
            </article>
            <article className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="font-headline text-2xl font-bold text-[var(--color-primary)]">
                Reliable Logistics
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-on-surface-variant)]">
                Discuss supply needs and delivery expectations with the
                operations team.
              </p>
            </article>
            <article className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="font-headline text-2xl font-bold text-[var(--color-primary)]">
                Quality Commitment
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-on-surface-variant)]">
                Share feedback and help us keep quality, safety, and consistency
                at the highest level.
              </p>
            </article>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
