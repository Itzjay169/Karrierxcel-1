import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/content";
import { buildWhatsAppUrl } from "@/lib/validation";

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    {
      name: "Website Visitor",
      mobile: "8596907823",
      service: "Multiple Services / Not Sure",
      brief: "Hi KarrierXcel, I visited your website and would like to know more about your services.",
    },
    SITE_CONFIG.contact.whatsappDigits,
  ).replace(
    encodeURIComponent("Mobile: +91 8596907823\n"),
    "",
  );

  return (
    <div className="fixed bottom-5 right-5 z-30">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[#15803d]/35 motion-safe:animate-ping"
      />
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Us — Chat with KarrierXcel"
        className="btn-press relative inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#15803d] px-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-950/25 hover:bg-[#166534] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803d] sm:px-4"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </div>
  );
}
