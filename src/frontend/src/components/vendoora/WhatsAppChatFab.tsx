import { MessageCircle, Calculator } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface WhatsAppChatFabProps {
  onCalculatorClick: () => void;
}

export default function WhatsAppChatFab({ onCalculatorClick }: WhatsAppChatFabProps) {
  const handleWhatsAppClick = () => {
    const phoneNumber = '919876543210';
    const message = encodeURIComponent('Hi! I need help with event planning on VENDOORA.');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <TooltipProvider>
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-40">
        {/* Budget Calculator FAB - Small, Top, Holographic Silver */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              onClick={onCalculatorClick}
              size="icon"
              className="h-12 w-12 rounded-full shadow-lg hover:shadow-xl transition-all glow-holographic bg-holographicSilver/20 hover:bg-holographicSilver/30 backdrop-blur-md border border-holographicSilver/40"
            >
              <Calculator className="h-5 w-5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="left">
            <p>Budget Calculator</p>
          </TooltipContent>
        </Tooltip>

        {/* WhatsApp FAB - Large, Bottom, Neon Green with Pulsing Halo */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              onClick={handleWhatsAppClick}
              size="lg"
              className="h-16 w-16 rounded-full shadow-lg hover:shadow-xl transition-all glow-neon-green bg-neonGreen hover:bg-neonGreen/90 text-white"
            >
              <MessageCircle className="h-7 w-7" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="left">
            <p>Chat with us on WhatsApp</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}
