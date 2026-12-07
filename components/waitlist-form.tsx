"use client";

import { useId, useState, type FormEvent } from "react";
import { Icon } from "./icons";
import { cn } from "./ui";

type Status = "idle" | "sending" | "joined" | "already" | "invalid" | "error";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, "");
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

/**
 * Turns what the visitor typed into an email or a phone number in international format.
 * Indian mobile numbers typed without +91 get it added, so the same number is never
 * saved twice in two different shapes.
 */
export function parseContact(raw: string): { contact: string; contact_type: "email" | "phone" } | null {
  const value = raw.trim();
  if (!value) return null;

  if (value.includes("@")) {
    const email = value.toLowerCase();
    const ok = email.length <= 254 && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
    return ok ? { contact: email, contact_type: "email" } : null;
  }

  let phone = value.replace(/[\s\-().]/g, "");
  if (!/^\+?\d+$/.test(phone)) return null;
  if (/^[6-9]\d{9}$/.test(phone)) phone = `+91${phone}`;
  else if (/^0[6-9]\d{9}$/.test(phone)) phone = `+91${phone.slice(1)}`;
  else if (/^91[6-9]\d{9}$/.test(phone)) phone = `+${phone}`;
  return /^\+?\d{10,15}$/.test(phone) ? { contact: phone, contact_type: "phone" } : null;
}

const messages: Record<Exclude<Status, "idle" | "sending" | "joined">, string> = {
  invalid: "Please enter a valid email address or WhatsApp number.",
  already: "You're already on the waitlist — we'll be in touch soon.",
  error: "Something went wrong. Please try again in a moment.",
};

export function WaitlistForm({ className, buttonLabel = "Join waitlist" }: { className?: string; buttonLabel?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const inputId = useId();
  const messageId = useId();

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = new FormData(event.currentTarget);

    // Bots fill in every field; people never see this one.
    if (form.get("company")) {
      setStatus("joined");
      return;
    }

    const parsed = parseContact(String(form.get("contact") ?? ""));
    if (!parsed) {
      setStatus("invalid");
      return;
    }
    if (!SUPABASE_URL || !SUPABASE_KEY) {
      console.error("Waitlist is not configured: set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/website_waitlist`, {
        method: "POST",
        headers: {
          apikey: SUPABASE_KEY,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(parsed),
      });
      if (res.ok) setStatus("joined");
      else if (res.status === 409) setStatus("already");
      else if (res.status === 400) setStatus("invalid");
      else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "joined") {
    return (
      <div
        role="status"
        className={cn(
          "flex items-center gap-3 rounded-[1.75rem] border border-success-100 bg-success-50 px-5 py-4 text-left",
          className,
        )}
      >
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-success-600 text-white">
          <Icon name="check" size={20} strokeWidth={2.6} />
        </span>
        <div>
          <p className="font-bold text-ink">You&apos;re on the list!</p>
          <p className="text-sm text-muted">We&apos;ll send you the download link as soon as your spot is ready.</p>
        </div>
      </div>
    );
  }

  const message = status === "idle" || status === "sending" ? null : messages[status];
  const isError = status === "invalid" || status === "error";

  return (
    <form onSubmit={onSubmit} noValidate className={cn("w-full", className)}>
      <div
        className={cn(
          "flex items-center gap-1.5 rounded-full border bg-surface p-1.5 pl-5 transition-[border-color,box-shadow] focus-within:outline-4 focus-within:outline-brand-100",
          isError ? "border-danger-600/60" : "border-line focus-within:border-brand-300",
        )}
      >
        <label htmlFor={inputId} className="sr-only">
          Email or WhatsApp number
        </label>
        <Icon name="mail" size={18} className="hidden shrink-0 text-subtle sm:block" />
        <input
          id={inputId}
          name="contact"
          type="text"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          required
          maxLength={254}
          placeholder="Email or WhatsApp number"
          aria-invalid={isError || undefined}
          aria-describedby={messageId}
          onChange={() => {
            if (status !== "idle" && status !== "sending") setStatus("idle");
          }}
          className="h-11 min-w-0 flex-1 bg-transparent text-[0.9375rem] text-ink outline-none placeholder:text-subtle focus-visible:outline-none"
        />
        <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-linear-to-b from-[#353b48] to-ink px-5 text-sm font-semibold text-white transition-transform active:scale-[0.98] disabled:cursor-wait disabled:opacity-80"
        >
          {status === "sending" ? (
            "Joining…"
          ) : (
            <>
              <span className="sm:hidden">Join</span>
              <span className="hidden sm:inline">{buttonLabel}</span>
            </>
          )}
          <Icon name="arrowRight" size={16} strokeWidth={2.4} className="hidden sm:block" />
        </button>
      </div>
      <p
        id={messageId}
        aria-live="polite"
        className={cn("mt-3 min-h-5 px-5 text-sm", isError ? "text-danger-600" : "text-success-700")}
      >
        {message}
      </p>
    </form>
  );
}
