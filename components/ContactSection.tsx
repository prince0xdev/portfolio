"use client";

import { useState } from "react";
import { Tilt } from "@/components/three-d/Tilt";
import { EMAIL } from "@/data/links";
import type { Messages } from "@/data/messages";

type Status = "idle" | "loading" | "success" | "error";

const field =
  "mt-2 w-full rounded-xl border border-transparent bg-white px-4 py-3 text-base text-foreground focus:border-foreground focus:outline-none disabled:opacity-60";

export default function ContactSection({ text }: { text: Messages["contact"] }) {
  const [status, setStatus] = useState<Status>("idle");
  const loading = status === "loading";

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="bg-[#ffb02e]">
      <Tilt className="relative overflow-hidden">
      <div aria-hidden="true" className="motif" />
      <div className="relative page-width grid items-center gap-10 pt-24 pb-36 md:pt-32 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="text-4xl leading-none font-semibold tracking-[-0.04em] text-balance md:text-7xl md:leading-[0.95]">
            {text.title}
          </h2>
          <p className="mt-6 text-lg font-medium">{text.intro}</p>
          <a href={`mailto:${EMAIL}`} className="mt-1 inline-block text-lg break-all underline decoration-2 underline-offset-4 hover:no-underline">
            {EMAIL}
          </a>
        </div>

        <form onSubmit={submit} className="grid gap-5 rounded-3xl bg-[#ffdf9f] p-5 md:p-8 lg:col-span-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-medium">
              {text.name}
              <input name="name" autoComplete="name" required maxLength={100} disabled={loading} className={field} />
            </label>
            <label className="text-sm font-medium">
              {text.email}
              <input name="email" type="email" autoComplete="email" required maxLength={200} disabled={loading} className={field} />
            </label>
          </div>
          <label className="text-sm font-medium">
            {text.message}
            <textarea name="message" required rows={5} maxLength={5000} disabled={loading} className={field} />
          </label>
          {/* Hidden from people; bots fill it in. */}
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <button disabled={loading} className="w-fit rounded-xl bg-foreground px-7 py-3.5 font-medium text-background transition-opacity hover:opacity-85 disabled:opacity-60">
            {loading ? text.sending : text.send}
          </button>
          <p role="status" className="min-h-6 font-medium">
            {status === "success" && text.success}
            {status === "error" && text.error}
          </p>
        </form>
      </div>
      </Tilt>
    </section>
  );
}
