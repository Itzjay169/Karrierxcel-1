import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/content";
import { buildWhatsAppUrl } from "@/lib/validation";

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    {
      name: "Website Visitor",
      mobile: "9337845485",
      service: "General Career Counselling",
      brief: "Hi KarrierXcel, I visited your website and would like to know more.",
    },
    SITE_CONFIG.contact.whatsappDigits,
  ).replace(
    encodeURIComponent("Mobile: +91 9337845485\n"),
    "",
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Us — Chat with KarrierXcel"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-[#15803d] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-950/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#166534] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803d]"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
