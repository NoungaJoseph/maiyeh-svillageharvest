import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Cart from '@/components/Cart';
import FloatingCTA from '@/components/FloatingCTA';
import { useLanguage } from '@/context/LanguageContext';

const termsContent = {
  en: {
    title: 'Terms & Conditions',
    lastUpdated: 'Last updated: January 12, 2025',
    sections: [
      {
        title: '1. Acceptance of Terms',
        content: `By accessing and using the Maiyeh's Village Harvest website and services, you accept and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our services.

These terms apply to all visitors, users, and customers who access or use our website and ordering services.`,
      },
      {
        title: '2. Products and Pricing',
        content: `All products displayed on our website are subject to availability. Prices are listed in Central African CFA Franc (FCFA) and may be subject to change without prior notice.

Product images are for illustration purposes only. Actual products may vary slightly in appearance due to their natural, village-sourced origin.

We reserve the right to limit quantities, discontinue products, or refuse orders at our discretion.`,
      },
      {
        title: '3. Orders and Payment',
        content: `Orders can be placed through WhatsApp, phone, or email. All orders are subject to acceptance and product availability.

Payment methods include:
• Cash on delivery (for local orders)
• Mobile Money (MTN Mobile Money, Orange Money)
• Bank transfer (for wholesale orders)

Orders are confirmed once we receive your order details and confirm availability. A confirmation message will be sent via WhatsApp or the contact method you provided.`,
      },
      {
        title: '4. Delivery',
        content: `We offer three delivery options:
• Local Pickup: Free pickup from our designated locations
• Local Delivery: Same-day or next-day delivery within the city
• Intercity Delivery: Delivery to other cities across Cameroon

Delivery times are estimates and may vary based on location, product availability, and external factors. We will communicate any delays promptly.

Delivery fees vary based on location and order size. Wholesale orders may qualify for free or discounted delivery.`,
      },
      {
        title: '5. Returns and Refunds',
        content: `Due to the perishable nature of our products, we have specific return policies:

• Quality Issues: If you receive damaged or poor-quality products, contact us within 24 hours with photos for a replacement or refund.
• Wrong Orders: If you receive incorrect items, we will arrange for exchange or refund at no extra cost.
• Change of Mind: Returns for change of mind are not accepted for food products.

Refunds will be processed within 3-5 business days through the original payment method or as agreed.`,
      },
      {
        title: '6. Wholesale Terms',
        content: `Wholesale pricing is available for:
• Restaurants and food businesses
• Resellers and market vendors
• Bulk buyers (minimum order quantities apply)

Wholesale accounts require registration and approval. Special payment terms may be negotiated for regular wholesale customers.`,
      },
      {
        title: '7. Intellectual Property',
        content: `All content on this website, including text, images, logos, and design, is the property of Maiyeh's Village Harvest and is protected by copyright laws.

You may not reproduce, distribute, or use our content without prior written permission.`,
      },
      {
        title: '8. Limitation of Liability',
        content: `Maiyeh's Village Harvest shall not be liable for any indirect, incidental, or consequential damages arising from the use of our products or services.

Our liability is limited to the value of the products purchased. We are not responsible for delays or failures caused by circumstances beyond our control.`,
      },
      {
        title: '9. Privacy',
        content: `Your privacy is important to us. Please review our Privacy Policy to understand how we collect, use, and protect your personal information.`,
      },
      {
        title: '10. Changes to Terms',
        content: `We reserve the right to modify these Terms and Conditions at any time. Changes will be effective immediately upon posting on our website. Continued use of our services after changes constitutes acceptance of the new terms.`,
      },
      {
        title: '11. Contact Us',
        content: `For questions about these Terms and Conditions, please contact us:

Phone: +237 654 228 898
Email: lindamaiyeh@gmail.com
WhatsApp: +237 654 228 898`,
      },
    ],
  },
  fr: {
    title: 'Conditions Générales',
    lastUpdated: 'Dernière mise à jour: 12 Janvier 2025',
    sections: [
      {
        title: '1. Acceptation des Conditions',
        content: `En accédant et en utilisant le site web et les services de Maiyeh's Village Harvest, vous acceptez et convenez d'être lié par ces Conditions Générales. Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser nos services.

Ces conditions s'appliquent à tous les visiteurs, utilisateurs et clients qui accèdent ou utilisent notre site web et nos services de commande.`,
      },
      {
        title: '2. Produits et Prix',
        content: `Tous les produits affichés sur notre site web sont soumis à disponibilité. Les prix sont indiqués en Franc CFA d'Afrique Centrale (FCFA) et peuvent être modifiés sans préavis.

Les images des produits sont à titre illustratif uniquement. Les produits réels peuvent varier légèrement en apparence en raison de leur origine naturelle du village.

Nous nous réservons le droit de limiter les quantités, d'interrompre des produits ou de refuser des commandes à notre discrétion.`,
      },
      {
        title: '3. Commandes et Paiement',
        content: `Les commandes peuvent être passées via WhatsApp, téléphone ou email. Toutes les commandes sont soumises à acceptation et à la disponibilité des produits.

Les méthodes de paiement incluent:
• Paiement à la livraison (pour les commandes locales)
• Mobile Money (MTN Mobile Money, Orange Money)
• Virement bancaire (pour les commandes en gros)

Les commandes sont confirmées une fois que nous recevons vos détails de commande et confirmons la disponibilité. Un message de confirmation sera envoyé via WhatsApp ou le mode de contact que vous avez fourni.`,
      },
      {
        title: '4. Livraison',
        content: `Nous proposons trois options de livraison:
• Retrait Local: Retrait gratuit dans nos points désignés
• Livraison Locale: Livraison le jour même ou le lendemain dans la ville
• Livraison Interurbaine: Livraison vers d'autres villes à travers le Cameroun

Les délais de livraison sont des estimations et peuvent varier en fonction de l'emplacement, de la disponibilité des produits et de facteurs externes. Nous communiquerons rapidement tout retard.

Les frais de livraison varient selon l'emplacement et la taille de la commande. Les commandes en gros peuvent bénéficier d'une livraison gratuite ou à prix réduit.`,
      },
      {
        title: '5. Retours et Remboursements',
        content: `En raison de la nature périssable de nos produits, nous avons des politiques de retour spécifiques:

• Problèmes de Qualité: Si vous recevez des produits endommagés ou de mauvaise qualité, contactez-nous dans les 24 heures avec des photos pour un remplacement ou un remboursement.
• Commandes Erronées: Si vous recevez des articles incorrects, nous organiserons un échange ou un remboursement sans frais supplémentaires.
• Changement d'Avis: Les retours pour changement d'avis ne sont pas acceptés pour les produits alimentaires.

Les remboursements seront traités dans les 3 à 5 jours ouvrables par le mode de paiement d'origine ou selon accord.`,
      },
      {
        title: '6. Conditions Grossistes',
        content: `Les prix grossistes sont disponibles pour:
• Restaurants et entreprises alimentaires
• Revendeurs et vendeurs de marché
• Acheteurs en gros (quantités minimales de commande applicables)

Les comptes grossistes nécessitent une inscription et une approbation. Des conditions de paiement spéciales peuvent être négociées pour les clients grossistes réguliers.`,
      },
      {
        title: '7. Propriété Intellectuelle',
        content: `Tout le contenu de ce site web, y compris le texte, les images, les logos et le design, est la propriété de Maiyeh's Village Harvest et est protégé par les lois sur le droit d'auteur.

Vous ne pouvez pas reproduire, distribuer ou utiliser notre contenu sans autorisation écrite préalable.`,
      },
      {
        title: '8. Limitation de Responsabilité',
        content: `Maiyeh's Village Harvest ne sera pas responsable des dommages indirects, accessoires ou consécutifs découlant de l'utilisation de nos produits ou services.

Notre responsabilité est limitée à la valeur des produits achetés. Nous ne sommes pas responsables des retards ou des défaillances causés par des circonstances indépendantes de notre volonté.`,
      },
      {
        title: '9. Confidentialité',
        content: `Votre vie privée est importante pour nous. Veuillez consulter notre Politique de Confidentialité pour comprendre comment nous collectons, utilisons et protégeons vos informations personnelles.`,
      },
      {
        title: '10. Modifications des Conditions',
        content: `Nous nous réservons le droit de modifier ces Conditions Générales à tout moment. Les modifications seront effectives immédiatement après leur publication sur notre site web. L'utilisation continue de nos services après les modifications constitue l'acceptation des nouvelles conditions.`,
      },
      {
        title: '11. Contactez-Nous',
        content: `Pour toute question concernant ces Conditions Générales, veuillez nous contacter:

Téléphone: +237 654 228 898
Email: lindamaiyeh@gmail.com
WhatsApp: +237 654 228 898`,
      },
    ],
  },
};

const Terms = () => {
  const { language } = useLanguage();
  const content = termsContent[language];

  return (
    <>
      <title>
        {language === 'en'
          ? "Terms & Conditions - Maiyeh's Village Harvest"
          : "Conditions Générales - Maiyeh's Village Harvest"}
      </title>
      <meta
        name="description"
        content={
          language === 'en'
            ? "Read the Terms and Conditions for Maiyeh's Village Harvest. Learn about our ordering, delivery, and refund policies."
            : "Lisez les Conditions Générales de Maiyeh's Village Harvest. Découvrez nos politiques de commande, livraison et remboursement."
        }
      />

      <Header />
      <main className="min-h-screen bg-background">
        {/* Hero */}
        <section className="bg-primary py-16 md:py-20">
          <div className="container-custom text-center text-primary-foreground">
            <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">
              {content.title}
            </h1>
            <p className="text-primary-foreground/80">{content.lastUpdated}</p>
          </div>
        </section>

        {/* Content */}
        <section className="section-padding">
          <div className="container-custom max-w-4xl">
            <div className="bg-card rounded-2xl p-8 md:p-12 shadow-soft">
              <div className="prose prose-lg max-w-none">
                {content.sections.map((section, index) => (
                  <div key={index} className="mb-8 last:mb-0">
                    <h2 className="text-xl font-serif font-bold text-foreground mb-4">
                      {section.title}
                    </h2>
                    <div className="text-muted-foreground whitespace-pre-line leading-relaxed">
                      {section.content}
                    </div>
                  </div>
                ))}
              </div>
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

export default Terms;
