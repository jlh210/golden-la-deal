import { useEffect, useId, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { submitLead } from "@/lib/leads.functions";
import { CONSULTATION_LABEL } from "@/lib/consultation";

const CALENDLY_URL = "https://calendly.com/penthouseadvisors/30min";

// Same public Turnstile key as LeadForm. When unset, no widget renders and the
// server skips verification, so the form keeps working.
const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined;
const TURNSTILE_SCRIPT_ID = "cf-turnstile-script";

type TurnstileApi = {
  render: (
    el: HTMLElement,
    opts: {
      sitekey: string;
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
      theme?: "auto" | "light" | "dark";
    },
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
};

function turnstileApi() {
  return (window as unknown as { turnstile?: TurnstileApi }).turnstile;
}

/**
 * Chip label shown to the visitor, and the "Service Needed" value written to
 * the leads sheet. Values reuse the existing serviceTopics wording so sheet
 * filters and lead alerts keep matching.
 */
const CHOICES = [
  { label: "Selling a restaurant", value: "Selling my restaurant" },
  { label: "Buying a restaurant", value: "Buying a restaurant" },
  { label: "Alcohol licensing", value: "Alcohol licensing (Type 41 / 47)" },
  { label: "A lease question", value: "Lease assignment / rent abatement" },
  { label: "Health permits", value: "Health Dept permitting / plan check" },
  { label: "Restaurant advisory", value: "Restaurant advisory" },
];

type Choice = (typeof CHOICES)[number];

export function HomeIntake({
  source = "Homepage quick intake",
  preset,
}: {
  /** Written to the sheet's Source column. Must contain "quick intake". */
  source?: string;
  /** Start on the details step with this topic already chosen. */
  preset?: Choice;
} = {}) {
  const [step, setStep] = useState<1 | 2 | 3>(preset ? 2 : 1);
  const [choice, setChoice] = useState<Choice | null>(preset ?? null);
  const fieldId = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailed, setEmailed] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const turnstileRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetId = useRef<string | null>(null);

  const send = useServerFn(submitLead);

  useEffect(() => {
    if (step !== 2 || !TURNSTILE_SITE_KEY) return;
    let cancelled = false;

    function mount() {
      const api = turnstileApi();
      if (cancelled || !api || !turnstileRef.current || turnstileWidgetId.current) return;
      turnstileWidgetId.current = api.render(turnstileRef.current, {
        sitekey: TURNSTILE_SITE_KEY as string,
        theme: "light",
        callback: (token) => setTurnstileToken(token),
        "expired-callback": () => setTurnstileToken(null),
        "error-callback": () => setTurnstileToken(null),
      });
    }

    const existing = document.getElementById(TURNSTILE_SCRIPT_ID) as HTMLScriptElement | null;
    if (turnstileApi()) {
      mount();
    } else if (existing) {
      existing.addEventListener("load", mount);
    } else {
      const s = document.createElement("script");
      s.id = TURNSTILE_SCRIPT_ID;
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.async = true;
      s.defer = true;
      s.addEventListener("load", mount);
      document.head.appendChild(s);
    }

    return () => {
      cancelled = true;
      const api = turnstileApi();
      if (api && turnstileWidgetId.current) api.remove(turnstileWidgetId.current);
      turnstileWidgetId.current = null;
      setTurnstileToken(null);
    };
  }, [step]);

  function resetTurnstile() {
    const api = turnstileApi();
    if (api && turnstileWidgetId.current) api.reset(turnstileWidgetId.current);
    setTurnstileToken(null);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!choice || loading) return;
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();
    if (cleanName.length < 2) return setError("Please add your name.");
    if (cleanPhone.replace(/\D/g, "").length < 10)
      return setError("Please add a 10-digit mobile number.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail))
      return setError("Please add a valid email.");
    if (TURNSTILE_SITE_KEY && !turnstileToken)
      return setError("Please wait for the security check to finish, then try again.");

    setError("");
    setLoading(true);
    try {
      const response = await send({
        data: {
          source,
          serviceNeeded: choice.value,
          turnstileToken: turnstileToken ?? undefined,
          fields: {
            name: cleanName,
            phone: cleanPhone,
            email: cleanEmail,
            // The quick form does not ask for a role; say so rather than guess.
            role: "Not specified",
            serviceNeeded: choice.value,
            website,
          },
        },
      });
      if (!response.ok) {
        setError("Security check failed. Please try again, or call us.");
        resetTurnstile();
        return;
      }
      setEmailed("confirmationSent" in response && response.confirmationSent === true);
      setStep(3);
    } catch (err) {
      console.error(err);
      setError("Something went wrong sending your details. Please call us.");
      resetTurnstile();
    } finally {
      setLoading(false);
    }
  }

  const firstName = name.trim().split(" ")[0] || "there";
  const bookingUrl =
    step === 3
      ? `${CALENDLY_URL}?name=${encodeURIComponent(name.trim())}&email=${encodeURIComponent(email.trim())}`
      : CALENDLY_URL;

  return (
    <div className="ph-intake">
      <div className="ph-intake-bars" aria-hidden="true">
        <span data-on="true" />
        <span data-on={step > 1 ? "true" : "false"} />
      </div>

      {step === 1 && (
        <div>
          <h2 className="ph-intake-title">What do you need help with?</h2>
          <div className="ph-chips">
            {CHOICES.map((c) => (
              <button
                key={c.value}
                type="button"
                onClick={() => {
                  setChoice(c);
                  setError("");
                  setStep(2);
                }}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="ph-intake-paid">
            <p>Want real answers today?</p>
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              {CONSULTATION_LABEL}
            </a>
          </div>
        </div>
      )}

      {step === 2 && choice && (
        <form onSubmit={onSubmit} noValidate>
          <p className="ph-intake-small">Asking about</p>
          <div className="ph-intake-row">
            <h2 className="ph-intake-title">{choice.label}</h2>
            <button type="button" className="ph-intake-change" onClick={() => setStep(1)}>
              Change
            </button>
          </div>
          {/* Honeypot: clipped to 1px rather than display:none, same as LeadForm. */}
          <div
            className="absolute h-px w-px overflow-hidden whitespace-nowrap p-0 m-0 border-0"
            style={{ clip: "rect(0,0,0,0)" }}
            aria-hidden="true"
          >
            <label htmlFor={`${fieldId}-website`}>Leave this field blank</label>
            <input
              type="text"
              id={`${fieldId}-website`}
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>
          <label className="ph-field">
            Name
            <input
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <div className="ph-field-pair">
            <label className="ph-field">
              Mobile number
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                placeholder="310-555-0123"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </label>
            <label className="ph-field">
              Email
              <input
                type="email"
                name="email"
                autoComplete="email"
                inputMode="email"
                placeholder="you@restaurant.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
          </div>
          {TURNSTILE_SITE_KEY && <div ref={turnstileRef} className="mt-3 flex justify-center" />}
          <p className="ph-intake-error" role="alert">
            {error}
          </p>
          <button type="submit" className="ph-intake-submit" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
              </>
            ) : (
              "Get the link"
            )}
          </button>
          <p className="ph-intake-alt">
            Or get answers today:{" "}
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              30-minute consultation, $35
            </a>
          </p>
          <p className="ph-intake-consent">
            By submitting, you agree to be contacted by Penthouse Advisors.
          </p>
        </form>
      )}

      {step === 3 && choice && (
        <div role="status">
          <h2 className="ph-intake-title">Got it, {firstName}.</h2>
          <p className="ph-intake-confirm">
            We have your question about <strong>{choice.label.toLowerCase()}</strong> and will call{" "}
            {phone.trim()} the same day.
            {emailed && <> We also emailed your booking link to {email.trim()}.</>}
          </p>
          <a className="ph-intake-book" href={bookingUrl} target="_blank" rel="noopener noreferrer">
            Book a 30-minute consultation, $35
          </a>
        </div>
      )}
    </div>
  );
}
