export const CONTACT_EMAIL = "agkbuilds@gmail.com";
export const LESSONS_NEED = "One-on-one AI lessons";
/** Window event that picks the form's dropdown choice; its detail is the choice. */
export const NEED_EVENT = "agk:need";

const businessNeeds = [LESSONS_NEED, "Free consultation", "AI tools or automation", "Website"];

export function detailsHint(need: string) {
  return businessNeeds.includes(need)
    ? "What you run or want to start, and what you want help with."
    : "Device make and model, what it is doing, and when it started.";
}

export type QuoteRequest = {
  name: string;
  email: string;
  device: string;
  details: string;
  reach: string;
};

export function quoteSubject({ device, name }: QuoteRequest) {
  return `Quote request: ${device} (${name.trim()})`;
}

export function quoteBody({ name, email, device, details, reach }: QuoteRequest) {
  const lines = [
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    `Needs: ${device}`,
  ];
  if (reach.trim()) lines.push(`Best way to reach me: ${reach.trim()}`);
  lines.push("", "What is going on:", details.trim().replace(/\r?\n/g, "\r\n"));
  return lines.join("\r\n");
}

/** A link that opens the visitor's email app with the request filled in. */
export function quoteMailto(request: QuoteRequest) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(quoteSubject(request))}&body=${encodeURIComponent(quoteBody(request))}`;
}
