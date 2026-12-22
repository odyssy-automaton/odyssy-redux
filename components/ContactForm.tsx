"use client";
import { useState } from "react";
import { SITE } from "@/lib/site";

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error);
      setState("sent");
    } catch (err) {
      const reason = err instanceof Error && err.message && !(err instanceof TypeError) ? err.message : "";
      setError(reason || `Your message didn't send. Try again, or email ${SITE.email}.`);
      setState("idle");
    }
  }

  if (state === "sent") {
    return (
      <div className="form-sent" role="status">
        <h3>Message sent</h3>
        <p>Thanks for writing. We&rsquo;ll reply to the address you gave us.</p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <label>
        Your email
        <input type="email" name="email" required maxLength={254} autoComplete="email" />
      </label>
      <label>
        Message
        <textarea name="message" required minLength={6} maxLength={5000} rows={5} />
      </label>
      <label className="trap" aria-hidden="true">
        Leave this empty
        <input type="text" name="company" tabIndex={-1} autoComplete="off" />
      </label>
      <p className="form-error" role="alert">{error}</p>
      <button type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
