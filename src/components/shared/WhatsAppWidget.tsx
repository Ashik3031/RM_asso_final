import { COMPANY } from "@/data/company";

export function WhatsAppWidget() {
  return (
    <a
      href={`${COMPANY.whatsappHref}?text=${encodeURIComponent(
        "Hello RichMan Associate, I would like to book a consultation regarding UAE business services."
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with RichMan Associate on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full border border-[#C3A052]/55 bg-[#19051F] text-[#C3A052] shadow-[0_8px_28px_rgba(25,5,31,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4B66F] hover:bg-[#260A32] hover:text-[#D4B66F]"
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
      </svg>
    </a>
  );
}
