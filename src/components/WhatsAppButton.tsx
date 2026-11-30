import { FunctionComponent } from "react";

const WHATSAPP_URL = "https://wa.me/+8801749827904";

const WhatsAppButton: FunctionComponent = () => {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp (+8801749827904)"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex items-center justify-center rounded-2xl focus:outline-none"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-2xl bg-[#25D366]/40 animate-ping"
      />
      <span className="whatsapp-neon-blink relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border border-solid border-[#25D366]/70 bg-[#1c1f21] transition-transform hover:scale-110">
        <img
          src="/whatsapp-icon.png"
          alt="WhatsApp"
          className="w-full h-full object-cover block"
        />
      </span>
    </a>
  );
};

export default WhatsAppButton;

