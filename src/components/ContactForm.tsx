"use client";

import { Send } from "lucide-react";
import { FormEvent, useState } from "react";

type FormState = "idle" | "sending" | "sent" | "not-configured" | "error";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    if (!endpoint) {
      setState("not-configured");
      return;
    }

    setState("sending");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: formData
      });

      if (!response.ok) {
        throw new Error("Unable to send message");
      }

      form.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-lg border border-white/10 bg-white/[0.035] p-5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-white">
          Name
          <input
            required
            name="name"
            autoComplete="name"
            className="h-12 rounded-md border border-white/10 bg-black/25 px-4 text-base text-white outline-none transition placeholder:text-mist/35 focus:border-aqua"
            placeholder="Your name"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-white">
          Email
          <input
            required
            name="email"
            type="email"
            autoComplete="email"
            className="h-12 rounded-md border border-white/10 bg-black/25 px-4 text-base text-white outline-none transition placeholder:text-mist/35 focus:border-aqua"
            placeholder="you@example.com"
          />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-semibold text-white">
        Subject
        <input
          required
          name="subject"
          className="h-12 rounded-md border border-white/10 bg-black/25 px-4 text-base text-white outline-none transition placeholder:text-mist/35 focus:border-aqua"
          placeholder="Project, speaking invitation, collaboration..."
        />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-white">
        Message
        <textarea
          required
          name="message"
          rows={5}
          className="resize-none rounded-md border border-white/10 bg-black/25 px-4 py-3 text-base text-white outline-none transition placeholder:text-mist/35 focus:border-aqua"
          placeholder="Tell me what you are thinking about."
        />
      </label>
      <button
        type="submit"
        disabled={state === "sending"}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-white px-5 text-sm font-bold text-ink transition hover:bg-aqua disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aqua"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {state === "sending" ? "Sending..." : "Send Message"}
      </button>
      <p className="min-h-6 text-sm text-mist/60" role="status" aria-live="polite">
        {state === "sent" ? "Message sent. Thank you for reaching out." : null}
        {state === "not-configured"
          ? "The form is ready, but a production contact endpoint has not been connected yet."
          : null}
        {state === "error" ? "Something went wrong. Please try again once the contact endpoint is available." : null}
      </p>
    </form>
  );
}
