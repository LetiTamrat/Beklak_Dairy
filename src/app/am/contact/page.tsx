"use client";

import { useState } from "react";
import Image from "next/image";

import { SiteShell } from "@/components/site-shell";
import { amharicContent } from "@/data/amharic-content";

const contactContent = amharicContent.contactContent;

const contactImages = {
  hero: "/SVG-01.svg",
};

export default function AmharicContactPage() {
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
        error instanceof Error ? error.message : contactContent.errorFallback,
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SiteShell currentPath="/am/contact" locale="am">
      <section className="relative pb-0 pt-28 md:pt-40">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 md:grid-cols-2 md:items-center">
          <div>
            <h1 className="font-headline text-5xl font-extrabold leading-[1.12] tracking-normal text-[var(--color-primary)] md:text-7xl">
              {contactContent.heroTitle}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--color-on-surface-variant)]">
              {contactContent.heroSubtitle}
            </p>
          </div>

          <div
            className="relative flex items-end justify-center"
            style={{ height: "620px" }}>
            <Image
              src={contactImages.hero}
              alt="Contact illustration"
              fill
              className="object-contain object-bottom"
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
              {contactContent.formTitle}
            </h2>
            <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
              {submitStatus === "success" && (
                <div className="rounded-xl bg-green-50 p-4 text-sm text-green-800">
                  {contactContent.successMessage}
                </div>
              )}

              {submitStatus === "error" && (
                <div className="rounded-xl bg-red-50 p-4 text-sm text-red-800">
                  {errorMessage}
                </div>
              )}

              <div className="grid gap-5 md:grid-cols-2">
                <label className="space-y-2 text-sm">
                  <span className="font-label font-medium text-[var(--color-on-surface-variant)]">
                    {contactContent.fields.fullName}
                  </span>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={contactContent.fields.fullNamePlaceholder}
                    required
                    disabled={isLoading}
                    className="w-full rounded-xl border border-[var(--color-outline-variant)]/40 bg-[var(--color-surface-container-low)] px-4 py-3 outline-none transition focus:border-[var(--color-primary)] disabled:opacity-50"
                  />
                </label>
                <label className="space-y-2 text-sm">
                  <span className="font-label font-medium text-[var(--color-on-surface-variant)]">
                    {contactContent.fields.email}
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
                  {contactContent.fields.subject}
                </span>
                <div className="relative">
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    disabled={isLoading}
                    className="w-full appearance-none rounded-xl border border-[var(--color-outline-variant)]/40 bg-[var(--color-surface-container-low)] px-4 py-3 pr-12 text-[var(--color-on-surface)] outline-none transition focus:border-[var(--color-primary)] focus:ring-4 focus:ring-[var(--color-primary)]/10 disabled:opacity-50">
                    {contactContent.subjects.map((subject) => (
                      <option key={subject.value} value={subject.value}>
                        {subject.label}
                      </option>
                    ))}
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
                  {contactContent.fields.message}
                </span>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  placeholder={contactContent.fields.messagePlaceholder}
                  required
                  disabled={isLoading}
                  className="w-full rounded-xl border border-[var(--color-outline-variant)]/40 bg-[var(--color-surface-container-low)] px-4 py-3 outline-none transition focus:border-[var(--color-primary)] disabled:opacity-50"
                />
              </label>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full rounded-full bg-[var(--color-primary)] px-6 py-3.5 font-headline text-sm font-bold uppercase tracking-wide text-white transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-50">
                {isLoading
                  ? contactContent.fields.sending
                  : contactContent.fields.send}
              </button>
            </form>
          </section>

          <aside className="flex h-full flex-col gap-8 md:col-span-5">
            <article className="flex flex-1 flex-col justify-center rounded-[2rem] bg-[var(--color-surface-container-low)] p-7">
              <h3 className="font-headline text-2xl font-bold text-[var(--color-primary)]">
                {contactContent.officeTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-on-surface-variant)]">
                {contactContent.officeHint}
              </p>

              <div className="mt-6 space-y-3 rounded-2xl bg-white p-4 text-sm text-[var(--color-on-surface-variant)]">
                <p>
                  {contactContent.emailLabel}:{" "}
                  <strong>{contactContent.email}</strong>
                </p>
                <p>
                  {contactContent.phoneLabel}:{" "}
                  <strong>{contactContent.phone}</strong>
                </p>
              </div>
            </article>

            <article className="flex flex-1 flex-col justify-center rounded-[2rem] bg-[var(--color-primary)] p-7 text-center text-white shadow-lg">
              <h3 className="font-headline text-3xl font-bold">
                {contactContent.followTitle}
              </h3>
              <p className="mt-6 font-headline text-2xl font-bold text-white/90">
                {contactContent.comingSoon}
              </p>
            </article>
          </aside>
        </div>
      </section>

      <section className="relative overflow-hidden py-16 md:py-20">
        <Image
          src="/Grass Background.jpg"
          alt="Grass background panorama"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[var(--color-primary)]/70 mix-blend-multiply" />
        <div className="relative mx-auto w-full max-w-7xl px-6">
          <h2 className="text-center font-headline text-4xl font-extrabold text-white">
            {contactContent.whyTitle}
          </h2>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {contactContent.cards.map((card) => (
              <article key={card.title} className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="font-headline text-2xl font-bold text-[var(--color-primary)]">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-on-surface-variant)]">
                  {card.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
