const PHONE = "310-663-3521";
const PHONE_HREF = "tel:+13106633521";
const EMAIL = "PenthouseAdvisors@gmail.com";
const EMAIL_HREF = "mailto:PenthouseAdvisors@gmail.com";
const HOURS = "8:00am – 7:00pm · Mon–Sun";

/** Contact block placed directly above the hero eyebrow / service kicker. */
export function ContactLines({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <div className={`pa-contact-lines pa-contact-lines-${tone}`}>
      <p>
        <strong>
          <a href={PHONE_HREF}>Call or Text:</a>
        </strong>{" "}
        <strong>
          <a href={PHONE_HREF}>{PHONE}</a>
        </strong>
      </p>
      <p>
        <strong>
          <a href={EMAIL_HREF}>{EMAIL}</a>
        </strong>{" "}
        <strong>
          <a href={PHONE_HREF}>Richard Stein COO · Roschard Paticchio-Stein CEO</a>
        </strong>
      </p>
      <p>
        <strong>{HOURS}</strong>
      </p>
    </div>
  );
}
