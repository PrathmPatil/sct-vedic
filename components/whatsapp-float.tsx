import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("नमस्कार राम सर, मला शेतीसाठी मार्गदर्शन हवे आहे.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Ram Sir on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-lg shadow-black/20 transition-transform hover:scale-105"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="hidden text-sm font-semibold sm:inline">Ask Ram Sir</span>
      <span className="absolute -right-1 -top-1 flex h-3.5 w-3.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-300 opacity-75" />
        <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-gold-400" />
      </span>
    </a>
  );
}
