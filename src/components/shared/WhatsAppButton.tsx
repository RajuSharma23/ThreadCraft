import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface WhatsAppButtonProps {
  phoneNumber?: string;
  message?: string;
}

export function WhatsAppButton({
  phoneNumber = '15551234567',
  message = 'Hi! I am interested in your custom T-shirt printing services.',
}: WhatsAppButtonProps) {
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50"
      aria-label="Chat on WhatsApp"
    >
      <Button variant="whatsapp" size="lg" className="rounded-full shadow-xl">
        <MessageCircle className="w-6 h-6" />
        <span className="hidden sm:inline">Chat with us</span>
      </Button>
    </a>
  );
}
