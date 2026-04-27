import { MessageCircle } from "lucide-react";

const FloatingWhatsApp = () => (
  <a
    href="https://wa.me/918667662606?text=Hello!%20I%20am%20interested%20to%20join"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat on WhatsApp"
    className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-gold-gradient text-accent-foreground shadow-glow animate-glow-pulse hover:scale-110 transition-bounce"
  >
    <MessageCircle className="h-6 w-6" />
  </a>
);

export default FloatingWhatsApp;
