import { Button } from '../ui/button';
import { Phone, MessageCircle } from 'lucide-react';
import { formatPhoneForTel, formatPhoneForWhatsApp, isValidPhone } from '../../utils/phoneLinks';

interface WorkerContactActionsProps {
  phone: string;
}

export default function WorkerContactActions({ phone }: WorkerContactActionsProps) {
  const isValid = isValidPhone(phone);
  const telLink = formatPhoneForTel(phone);
  const whatsappLink = formatPhoneForWhatsApp(phone);

  if (!isValid) {
    return (
      <div className="space-y-3">
        <p className="text-sm text-muted-foreground text-center">
          Contact information not available
        </p>
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" size="lg" disabled className="h-14 gap-2">
            <Phone className="h-5 w-5" />
            Call
          </Button>
          <Button variant="outline" size="lg" disabled className="h-14 gap-2">
            <MessageCircle className="h-5 w-5" />
            WhatsApp
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      <Button
        variant="outline"
        size="lg"
        className="h-14 gap-2"
        asChild
      >
        <a href={telLink}>
          <Phone className="h-5 w-5" />
          Call
        </a>
      </Button>
      <Button
        variant="outline"
        size="lg"
        className="h-14 gap-2"
        asChild
      >
        <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
          <MessageCircle className="h-5 w-5" />
          WhatsApp
        </a>
      </Button>
    </div>
  );
}
