import React from "react";
import { SiWhatsapp } from "react-icons/si";
import { whatsappUrl } from "../../content/navigation";

/**
 * Floating click-to-chat button, bottom right on every page. Renders nothing
 * until WHATSAPP_NUMBER is set in content/navigation.ts. Ink on WhatsApp green
 * (10.6:1) rather than white (2:1), matching the site's other filled buttons.
 * The label slides out on hover and keyboard focus.
 */
export function WhatsAppButton() {
  const href = whatsappUrl();
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
      className="ds-rise group fixed right-4 bottom-4 z-40 inline-flex h-14 items-center rounded-full bg-[#25D366] px-4 text-ink-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_2px_6px_rgba(11,17,26,0.18),0_12px_32px_-10px_rgba(37,211,102,0.7)] transition-[transform,box-shadow] duration-300 ease-brand [animation-delay:1.2s] hover:-translate-y-0.5 sm:right-6 sm:bottom-6 print:hidden"
    >
      <SiWhatsapp aria-hidden className="size-6 shrink-0" />
      <span className="max-w-0 overflow-hidden text-[0.9375rem] font-semibold whitespace-nowrap transition-[max-width,margin] duration-300 ease-brand group-hover:ml-2.5 group-hover:max-w-[10rem] group-focus-visible:ml-2.5 group-focus-visible:max-w-[10rem]">
        Chat on WhatsApp
      </span>
    </a>
  );
}
