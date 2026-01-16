import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, Leaf } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Newsletter = () => {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: language === 'en' ? 'Thank you!' : 'Merci!',
      description:
        language === 'en'
          ? 'You have been subscribed to our newsletter.'
          : 'Vous êtes maintenant abonné à notre newsletter.',
    });
    setEmail('');
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 via-secondary/30 to-accent/20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
            <Leaf className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {language === 'en'
              ? 'Stay Connected with the Village'
              : 'Restez Connecté au Village'}
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
            {language === 'en'
              ? 'Get exclusive offers, new product alerts, and traditional recipes delivered to your inbox.'
              : 'Recevez des offres exclusives, des alertes sur les nouveaux produits et des recettes traditionnelles dans votre boîte mail.'}
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={language === 'en' ? 'Enter your email' : 'Entrez votre email'}
              required
              className="flex-1 h-12 px-4 rounded-xl border-border focus:border-primary"
            />
            <Button type="submit" size="lg" className="h-12 px-6 rounded-xl gap-2">
              <Send className="w-4 h-4" />
              {language === 'en' ? 'Subscribe' : "S'abonner"}
            </Button>
          </form>
          <p className="text-muted-foreground text-sm mt-4">
            {language === 'en'
              ? 'No spam, just village goodness. Unsubscribe anytime.'
              : 'Pas de spam, juste des bonnes choses du village. Désabonnez-vous à tout moment.'}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
