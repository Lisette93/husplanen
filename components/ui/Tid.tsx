import { cn } from "@/lib/cn";

/** "2–3 timmar" → "ca 2–3 tim", "En dag" → "ca en dag". Står det redan "ca" läggs inget till. */
export function formateraTid(tidsuppskattning: string): string {
  const kort = tidsuppskattning
    .trim()
    .replace(/^ca\.?\s+/i, "")
    .replace(/\btimm(ar|e)\b/gi, "tim");
  return `ca ${kort.charAt(0).toLocaleLowerCase("sv-SE")}${kort.slice(1)}`;
}

/**
 * Uppskattad tid med en liten klocka framför. Klockan bär namnet
 * "Uppskattad tid" för skärmläsare, så att "ca 1–2 tim" inte läses lösryckt.
 */
export function Tid({ tid, className }: { tid: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 whitespace-nowrap", className)}>
      <svg
        role="img"
        aria-label="Uppskattad tid"
        viewBox="0 0 16 16"
        className="h-[1em] w-[1em] shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="8" cy="8" r="6.25" />
        <path d="M8 4.75V8l2.25 1.5" />
      </svg>
      {formateraTid(tid)}
    </span>
  );
}
