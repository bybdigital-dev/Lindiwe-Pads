import { SiWhatsapp } from "react-icons/si";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/27793834112"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-primary rounded-full flex items-center justify-center shadow-lg hover-elevate active-elevate-2 transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      aria-label="Chat on WhatsApp"
      data-testid="button-whatsapp-float"
    >
      <SiWhatsapp className="w-7 h-7 text-primary-foreground" />
    </a>
  );
}
