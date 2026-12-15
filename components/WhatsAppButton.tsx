import { WHATSAPP_URL, whatsappSocial } from "./socialLinks";

export default function WhatsAppButton() {
  return (
    <a
      aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center rounded-full bg-[#25D366] p-3.5 text-white shadow-2xl transition-transform hover:scale-110"
      href={WHATSAPP_URL}
      rel="noopener noreferrer"
      target="_blank"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-[26px] w-[26px] fill-current"
        aria-hidden="true"
      >
        <path d={whatsappSocial.path} />
      </svg>
    </a>
  );
}
