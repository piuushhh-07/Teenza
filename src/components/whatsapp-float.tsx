import { MessageCircle } from "lucide-react";
import { site, whatsappHref } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href={whatsappHref("Hello TINKAAZ, I have a business enquiry.")}
      target="_blank"
      rel="noreferrer"
      aria-label={`Chat with TINKAAZ on WhatsApp at ${site.phone}`}
    >
      <MessageCircle size={22} strokeWidth={2} aria-hidden="true" />
      <span>Chat with us</span>
    </a>
  );
}
