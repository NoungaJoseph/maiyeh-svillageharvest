import { MessageCircle, Phone } from 'lucide-react';

const FloatingCTA = () => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      <a
        href="tel:+237654228898"
        className="w-14 h-14 flex items-center justify-center bg-primary text-primary-foreground rounded-full shadow-elevated hover:bg-village-green-light transition-all hover:scale-110"
        aria-label="Call us"
      >
        <Phone className="w-6 h-6" />
      </a>
      <a
        href="https://wa.me/237654228898?text=Hello!%20I%20want%20to%20order%20from%20Maiyeh's%20Village%20Harvest"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 flex items-center justify-center bg-[#25D366] text-white rounded-full shadow-elevated hover:bg-[#20BA5C] transition-all hover:scale-110"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
};

export default FloatingCTA;
