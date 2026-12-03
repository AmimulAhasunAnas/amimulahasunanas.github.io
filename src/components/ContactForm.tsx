import { useState, type FormEvent } from "react";
import { Send, CheckCircle2, AlertTriangle } from "lucide-react";
import { PERSONAL_INFO } from "../constants";

/* Working contact form on static hosting: posts to FormSubmit's AJAX
   endpoint, which relays to the owner's inbox. No account or API key in
   the page; a honeypot field absorbs simple bots. The first submission
   triggers a one-time activation email to the owner. */

const ENDPOINT = `https://formsubmit.co/ajax/${PERSONAL_INFO.email}`;

type State = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (String(data.get("_honey") ?? "") !== "") {
      setState("sent");
      return;
    }
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !email || !message) {
      setState("error");
      setError("Fill in your name, email, and a message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setState("error");
      setError("That email address does not look valid.");
      return;
    }
    setState("sending");
    setError("");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio contact from ${name}`,
          _template: "table",
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
      form.reset();
    } catch {
      setState("error");
      setError("The message could not be sent. Email me directly instead — the address is below.");
    }
  }

  if (state === "sent") {
    return (
      <div className="vesper-row" role="status">
        <p className="flex items-center gap-2.5 font-display text-2xl font-medium text-fg">
          <CheckCircle2 className="h-6 w-6 text-ok" aria-hidden />
          Message sent.
        </p>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-fg-2">
          It lands in my inbox directly. I read everything that comes through here.
        </p>
        <button type="button" className="btn-outline mt-5" onClick={() => setState("idle")}>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="micro-labels mb-2 block">[ Your name ]</label>
          <input id="cf-name" name="name" type="text" autoComplete="name" required className="field" placeholder="Jane Rahman" />
        </div>
        <div>
          <label htmlFor="cf-email" className="micro-labels mb-2 block">[ Your email ]</label>
          <input id="cf-email" name="email" type="email" autoComplete="email" required className="field" placeholder="jane@company.com" />
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="cf-message" className="micro-labels mb-2 block">[ Message ]</label>
        <textarea
          id="cf-message"
          name="message"
          required
          rows={5}
          className="field resize-y"
          placeholder="We are standing up a SOC and need Splunk detection content…"
        />
      </div>
      {/* Honeypot: hidden from people, filled by simple bots */}
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      {state === "error" ? (
        <p role="alert" className="mt-4 flex items-start gap-2 text-sm text-accent">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          {error}
        </p>
      ) : null}
      <button type="submit" className="btn-primary mt-6" disabled={state === "sending"}>
        <Send className="h-4 w-4" aria-hidden />
        {state === "sending" ? "Sending…" : "Send request"}
      </button>
    </form>
  );
}
