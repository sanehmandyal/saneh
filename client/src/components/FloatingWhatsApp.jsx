import { FaWhatsapp } from "react-icons/fa6";
import portfolioData from "../data/portfolioData";

export default function FloatingWhatsApp() {
  const { personal } = portfolioData;
  if (!personal.whatsapp) return null;

  return (
    <aside aria-label="WhatsApp quick contact" className="fixed bottom-6 right-6 z-40">
      <a
        href={personal.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Saneh Mandyal on WhatsApp"
        className="group flex items-center gap-2.5 rounded-xl bg-[#25D366] px-4 py-3 text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#20ba5a] hover:shadow-emerald-500/20 focus:outline-none focus:ring-4 focus:ring-emerald-400/50"
      >
        <FaWhatsapp className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden text-sm font-semibold sm:inline pr-1">Chat on WhatsApp</span>
      </a>
    </aside>
  );
}
