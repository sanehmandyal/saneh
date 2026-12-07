import { FaWhatsapp } from "react-icons/fa6";
import portfolioData from "../data/portfolioData";

export default function FloatingWhatsApp() {
  const { personal } = portfolioData;
  if (!personal.whatsapp) return null;

  return (
    <aside aria-label="WhatsApp quick contact" className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      <a
        href={personal.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Saneh Mandyal on WhatsApp"
        className="flex items-center gap-2 rounded-lg border border-emerald-700/20 bg-[#15803d] px-3.5 py-2.5 text-white shadow-md transition-colors duration-150 hover:bg-[#166534] focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-bg"
      >
        <FaWhatsapp className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden text-sm font-medium sm:inline">WhatsApp</span>
      </a>
    </aside>
  );
}
