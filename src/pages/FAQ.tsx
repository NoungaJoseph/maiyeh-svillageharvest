import { ChevronDown } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Cart from '@/components/Cart';
import FloatingCTA from '@/components/FloatingCTA';
import { useLanguage } from '@/context/LanguageContext';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = {
  en: [
    {
      question: 'How do I place an order?',
      answer: 'You can place an order via WhatsApp, phone call, or by adding items to your cart and submitting through our website. We\'ll confirm your order and arrange delivery or pickup.',
    },
    {
      question: 'What areas do you deliver to?',
      answer: 'We deliver nationwide across Cameroon! We offer local pickup, same-day delivery within cities, and intercity delivery to all major regions including Douala, Yaoundé, Bafoussam, Bamenda, Buea, and more.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept Mobile Money (MTN MoMo, Orange Money), bank transfers, and cash on delivery for local orders. For wholesale orders, we can arrange flexible payment terms.',
    },
    {
      question: 'How long does delivery take?',
      answer: 'Local delivery within the same city is usually same-day or next-day. Intercity delivery typically takes 1-3 days depending on the destination.',
    },
    {
      question: 'Are your products organic?',
      answer: 'Yes! All our products are sourced from village farmers who use traditional, chemical-free farming methods. We prioritize natural, organic produce.',
    },
    {
      question: 'Do you offer wholesale pricing?',
      answer: 'Absolutely! We offer special bulk pricing for restaurants, resellers, and market vendors. Contact us via WhatsApp or visit our Wholesale page for more information.',
    },
    {
      question: 'How should I store dry products?',
      answer: 'Store dry products in a cool, dry place away from direct sunlight. Keep them in airtight containers after opening to maintain freshness.',
    },
    {
      question: 'Can I return products?',
      answer: 'If you receive damaged or incorrect products, please contact us immediately. We\'ll arrange a replacement or refund.',
    },
  ],
  fr: [
    {
      question: 'Comment passer une commande?',
      answer: 'Vous pouvez passer une commande via WhatsApp, par téléphone, ou en ajoutant des articles à votre panier sur notre site. Nous confirmerons votre commande et organiserons la livraison ou le retrait.',
    },
    {
      question: 'Dans quelles zones livrez-vous?',
      answer: 'Nous livrons dans tout le Cameroun! Nous offrons le retrait local, la livraison le jour même dans les villes, et la livraison interurbaine vers toutes les grandes régions: Douala, Yaoundé, Bafoussam, Bamenda, Buea et plus.',
    },
    {
      question: 'Quels moyens de paiement acceptez-vous?',
      answer: 'Nous acceptons Mobile Money (MTN MoMo, Orange Money), les virements bancaires et le paiement à la livraison pour les commandes locales. Pour les commandes en gros, nous pouvons proposer des conditions de paiement flexibles.',
    },
    {
      question: 'Combien de temps prend la livraison?',
      answer: 'La livraison locale dans la même ville est généralement le jour même ou le lendemain. La livraison interurbaine prend généralement 1 à 3 jours selon la destination.',
    },
    {
      question: 'Vos produits sont-ils biologiques?',
      answer: 'Oui! Tous nos produits proviennent d\'agriculteurs villageois qui utilisent des méthodes agricoles traditionnelles sans produits chimiques. Nous privilégions les produits naturels et biologiques.',
    },
    {
      question: 'Proposez-vous des prix de gros?',
      answer: 'Absolument! Nous offrons des prix de gros spéciaux pour les restaurants, revendeurs et vendeurs de marché. Contactez-nous via WhatsApp ou visitez notre page Grossiste pour plus d\'informations.',
    },
    {
      question: 'Comment dois-je conserver les produits secs?',
      answer: 'Conservez les produits secs dans un endroit frais et sec, à l\'abri de la lumière directe du soleil. Gardez-les dans des contenants hermétiques après ouverture pour maintenir la fraîcheur.',
    },
    {
      question: 'Puis-je retourner des produits?',
      answer: 'Si vous recevez des produits endommagés ou incorrects, veuillez nous contacter immédiatement. Nous organiserons un remplacement ou un remboursement.',
    },
  ],
};

const FAQ = () => {
  const { language } = useLanguage();
  const currentFaqs = faqs[language];

  return (
    <>
      <title>
        {language === 'en'
          ? "FAQ - Maiyeh's Village Harvest"
          : "FAQ - Maiyeh's Village Harvest"}
      </title>
      <meta
        name="description"
        content={
          language === 'en'
            ? 'Frequently asked questions about Maiyeh\'s Village Harvest. Learn about ordering, delivery, payment, and our products.'
            : "Questions fréquemment posées sur Maiyeh's Village Harvest. En savoir plus sur les commandes, la livraison, le paiement et nos produits."
        }
      />

      <Header />
      <main className="min-h-screen bg-background">
        {/* Hero */}
        <section className="bg-primary py-16 md:py-24">
          <div className="container-custom text-center text-primary-foreground">
            <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">
              {language === 'en' ? 'Frequently Asked Questions' : 'Questions Fréquentes'}
            </h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              {language === 'en'
                ? 'Find answers to common questions about our products and services.'
                : 'Trouvez des réponses aux questions courantes sur nos produits et services.'}
            </p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-custom max-w-3xl">
            <Accordion type="single" collapsible className="space-y-4">
              {currentFaqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-card rounded-xl px-6 border border-border"
                >
                  <AccordionTrigger className="text-left font-medium py-5 hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            {/* Contact CTA */}
            <div className="mt-12 p-8 bg-primary/5 rounded-2xl text-center">
              <h3 className="font-serif text-xl font-semibold mb-2">
                {language === 'en' ? 'Still have questions?' : 'Encore des questions?'}
              </h3>
              <p className="text-muted-foreground mb-6">
                {language === 'en'
                  ? "We're here to help! Contact us anytime."
                  : 'Nous sommes là pour vous aider! Contactez-nous à tout moment.'}
              </p>
              <a
                href="https://wa.me/237654228898"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white font-semibold rounded-xl hover:bg-[#20BA5C] transition-colors"
              >
                {language === 'en' ? 'Chat on WhatsApp' : 'Discuter sur WhatsApp'}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingCTA />
      <Cart />
    </>
  );
};

export default FAQ;
