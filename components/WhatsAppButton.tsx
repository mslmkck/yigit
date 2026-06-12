import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/905XXXXXXXXX"
      aria-label="WhatsApp ile iletişime geç"
      className="fixed bottom-5 right-5 z-40 inline-flex size-14 animate-pulse-soft items-center justify-center rounded-full bg-green text-white shadow-2xl shadow-green/30 transition hover:scale-105"
    >
      <MessageCircle size={26} />
    </a>
  );
}
