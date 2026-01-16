import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Cart from '@/components/Cart';
import FloatingCTA from '@/components/FloatingCTA';
import { useLanguage } from '@/context/LanguageContext';

const privacyContent = {
  en: {
    title: 'Privacy Policy',
    lastUpdated: 'Last updated: January 12, 2025',
    intro: `At Maiyeh's Village Harvest, we are committed to protecting your privacy and personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website and services.`,
    sections: [
      {
        title: '1. Information We Collect',
        content: `We collect information that you provide directly to us, including:

Personal Information:
• Name and contact information (phone number, email address)
• Delivery address
• Order history and preferences
• WhatsApp communication history related to orders
• Payment information (for processed transactions)

Automatically Collected Information:
• Device and browser information
• IP address and location data
• Website usage patterns and preferences
• Cookies and similar tracking technologies`,
      },
      {
        title: '2. How We Use Your Information',
        content: `We use the information we collect to:

• Process and fulfill your orders
• Communicate with you about orders, products, and services
• Send order confirmations and delivery updates via WhatsApp or SMS
• Provide customer support and respond to inquiries
• Improve our products, services, and website
• Send promotional offers and newsletters (with your consent)
• Comply with legal obligations
• Prevent fraud and ensure security`,
      },
      {
        title: '3. Information Sharing',
        content: `We may share your information with:

Service Providers:
• Delivery partners for order fulfillment
• Payment processors for transaction processing
• Communication platforms (WhatsApp) for order updates

We do NOT sell, rent, or trade your personal information to third parties for marketing purposes.

We may disclose information when required by law or to protect our rights and the safety of our customers.`,
      },
      {
        title: '4. Data Security',
        content: `We implement appropriate security measures to protect your personal information:

• Secure communication channels for order processing
• Limited access to personal data on a need-to-know basis
• Regular security assessments and updates
• Secure storage of payment information

However, no method of transmission over the internet is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.`,
      },
      {
        title: '5. Your Rights',
        content: `You have the right to:

• Access the personal information we hold about you
• Request correction of inaccurate information
• Request deletion of your personal information
• Opt-out of marketing communications
• Withdraw consent for data processing

To exercise these rights, contact us at lindamaiyeh@gmail.com or +237 654 228 898.`,
      },
      {
        title: '6. Cookies and Tracking',
        content: `Our website may use cookies to:

• Remember your preferences and settings
• Analyze website traffic and usage patterns
• Improve user experience

You can control cookie settings through your browser preferences. Disabling cookies may affect some website functionality.`,
      },
      {
        title: '7. Third-Party Links',
        content: `Our website may contain links to third-party websites (such as WhatsApp for ordering). We are not responsible for the privacy practices of these external sites. We encourage you to review their privacy policies.`,
      },
      {
        title: '8. Children\'s Privacy',
        content: `Our services are not directed to children under 18. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately.`,
      },
      {
        title: '9. Data Retention',
        content: `We retain your personal information for as long as necessary to:

• Fulfill the purposes outlined in this policy
• Comply with legal obligations
• Resolve disputes and enforce agreements

Order history may be retained for business and legal purposes.`,
      },
      {
        title: '10. Changes to This Policy',
        content: `We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated revision date. Continued use of our services after changes constitutes acceptance of the updated policy.`,
      },
      {
        title: '11. Contact Us',
        content: `For questions or concerns about this Privacy Policy or our data practices, please contact us:

Phone: +237 654 228 898
Email: lindamaiyeh@gmail.com
WhatsApp: +237 654 228 898

Maiyeh's Village Harvest
Cameroon`,
      },
    ],
  },
  fr: {
    title: 'Politique de Confidentialité',
    lastUpdated: 'Dernière mise à jour: 12 Janvier 2025',
    intro: `Chez Maiyeh's Village Harvest, nous nous engageons à protéger votre vie privée et vos informations personnelles. Cette Politique de Confidentialité explique comment nous collectons, utilisons, divulguons et protégeons vos informations lorsque vous utilisez notre site web et nos services.`,
    sections: [
      {
        title: '1. Informations que Nous Collectons',
        content: `Nous collectons les informations que vous nous fournissez directement, notamment:

Informations Personnelles:
• Nom et coordonnées (numéro de téléphone, adresse email)
• Adresse de livraison
• Historique et préférences de commande
• Historique des communications WhatsApp liées aux commandes
• Informations de paiement (pour les transactions traitées)

Informations Collectées Automatiquement:
• Informations sur l'appareil et le navigateur
• Adresse IP et données de localisation
• Habitudes et préférences d'utilisation du site
• Cookies et technologies de suivi similaires`,
      },
      {
        title: '2. Comment Nous Utilisons Vos Informations',
        content: `Nous utilisons les informations collectées pour:

• Traiter et exécuter vos commandes
• Communiquer avec vous concernant les commandes, produits et services
• Envoyer des confirmations de commande et mises à jour de livraison via WhatsApp ou SMS
• Fournir un support client et répondre aux demandes
• Améliorer nos produits, services et site web
• Envoyer des offres promotionnelles et newsletters (avec votre consentement)
• Respecter les obligations légales
• Prévenir la fraude et assurer la sécurité`,
      },
      {
        title: '3. Partage d\'Informations',
        content: `Nous pouvons partager vos informations avec:

Prestataires de Services:
• Partenaires de livraison pour l'exécution des commandes
• Processeurs de paiement pour le traitement des transactions
• Plateformes de communication (WhatsApp) pour les mises à jour de commande

Nous NE vendons, louons ou n'échangeons PAS vos informations personnelles à des tiers à des fins marketing.

Nous pouvons divulguer des informations lorsque la loi l'exige ou pour protéger nos droits et la sécurité de nos clients.`,
      },
      {
        title: '4. Sécurité des Données',
        content: `Nous mettons en œuvre des mesures de sécurité appropriées pour protéger vos informations personnelles:

• Canaux de communication sécurisés pour le traitement des commandes
• Accès limité aux données personnelles selon le besoin
• Évaluations et mises à jour régulières de la sécurité
• Stockage sécurisé des informations de paiement

Cependant, aucune méthode de transmission sur Internet n'est 100% sécurisée. Bien que nous nous efforcions de protéger vos informations, nous ne pouvons garantir une sécurité absolue.`,
      },
      {
        title: '5. Vos Droits',
        content: `Vous avez le droit de:

• Accéder aux informations personnelles que nous détenons sur vous
• Demander la correction d'informations inexactes
• Demander la suppression de vos informations personnelles
• Vous désabonner des communications marketing
• Retirer votre consentement au traitement des données

Pour exercer ces droits, contactez-nous à lindamaiyeh@gmail.com ou +237 654 228 898.`,
      },
      {
        title: '6. Cookies et Suivi',
        content: `Notre site web peut utiliser des cookies pour:

• Mémoriser vos préférences et paramètres
• Analyser le trafic et les habitudes d'utilisation du site
• Améliorer l'expérience utilisateur

Vous pouvez contrôler les paramètres des cookies via les préférences de votre navigateur. La désactivation des cookies peut affecter certaines fonctionnalités du site.`,
      },
      {
        title: '7. Liens vers des Tiers',
        content: `Notre site web peut contenir des liens vers des sites web tiers (comme WhatsApp pour les commandes). Nous ne sommes pas responsables des pratiques de confidentialité de ces sites externes. Nous vous encourageons à consulter leurs politiques de confidentialité.`,
      },
      {
        title: '8. Confidentialité des Enfants',
        content: `Nos services ne sont pas destinés aux enfants de moins de 18 ans. Nous ne collectons pas sciemment d'informations personnelles auprès des enfants. Si vous pensez que nous avons collecté des informations d'un enfant, veuillez nous contacter immédiatement.`,
      },
      {
        title: '9. Conservation des Données',
        content: `Nous conservons vos informations personnelles aussi longtemps que nécessaire pour:

• Remplir les objectifs décrits dans cette politique
• Respecter les obligations légales
• Résoudre les litiges et faire respecter les accords

L'historique des commandes peut être conservé à des fins commerciales et légales.`,
      },
      {
        title: '10. Modifications de Cette Politique',
        content: `Nous pouvons mettre à jour cette Politique de Confidentialité de temps en temps. Les modifications seront publiées sur cette page avec une date de révision mise à jour. L'utilisation continue de nos services après les modifications constitue l'acceptation de la politique mise à jour.`,
      },
      {
        title: '11. Contactez-Nous',
        content: `Pour toute question ou préoccupation concernant cette Politique de Confidentialité ou nos pratiques en matière de données, veuillez nous contacter:

Téléphone: +237 654 228 898
Email: lindamaiyeh@gmail.com
WhatsApp: +237 654 228 898

Maiyeh's Village Harvest
Cameroun`,
      },
    ],
  },
};

const Privacy = () => {
  const { language } = useLanguage();
  const content = privacyContent[language];

  return (
    <>
      <title>
        {language === 'en'
          ? "Privacy Policy - Maiyeh's Village Harvest"
          : "Politique de Confidentialité - Maiyeh's Village Harvest"}
      </title>
      <meta
        name="description"
        content={
          language === 'en'
            ? "Learn how Maiyeh's Village Harvest collects, uses, and protects your personal information. Your privacy is our priority."
            : "Découvrez comment Maiyeh's Village Harvest collecte, utilise et protège vos informations personnelles. Votre vie privée est notre priorité."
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
              <p className="text-muted-foreground leading-relaxed mb-8">
                {content.intro}
              </p>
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

export default Privacy;
