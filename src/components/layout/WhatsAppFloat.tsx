import { MessageCircle } from "lucide-react";
import { site } from "@/data/site";

export default function WhatsAppFloat() {
  return (
    <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi Ishpreet, I would like to discuss a project.")}`} target="_blank" rel="noopener noreferrer" aria-label="Chat with Ishpreet on WhatsApp" className="whatsapp-float group fixed bottom-5 right-5 z-[70] flex h-14 w-14 items-center justify-center rounded-full bg-[#128C7E] text-white shadow-[0_8px_30px_rgba(0,0,0,.25)] transition duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-[#0e766a] sm:bottom-7 sm:right-7">
      <MessageCircle size={25} strokeWidth={2.2} />
      <span className="pointer-events-none absolute right-[calc(100%+12px)] whitespace-nowrap rounded-full bg-ink px-4 py-2 text-xs font-bold text-paper opacity-0 shadow-lg transition group-hover:opacity-100">Chat on WhatsApp</span>
    </a>
  );
}
