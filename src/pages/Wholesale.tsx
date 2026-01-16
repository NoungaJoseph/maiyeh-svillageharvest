import { useState } from 'react';
import { Building2, CheckCircle, MessageCircle, Phone, Mail, Send } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Cart from '@/components/Cart';
import FloatingCTA from '@/components/FloatingCTA';
import { useLanguage } from '@/context/LanguageContext';
import { toast } from 'sonner';

const Wholesale = () => {
  const { language, t } = useLanguage();
  const [formData, setFormData] = useState({
    businessName: '',
    contactName: '',
    phone: '',
    email: '',
    businessType: '',
    message: '',
  });

  const businessTypes = language === 'en'
    ? ['Restaurant', 'Reseller', 'Market Vendor', 'Supermarket', 'Hotel', 'Other']
    : ['Restaurant', 'Revendeur', 'Vendeur de Marché', 'Supermarché', 'Hôtel', 'Autre'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = encodeURIComponent(
      `${language === 'en' ? 'Wholesale Inquiry' : 'Demande de Gros'}\n\n` +
      `${language === 'en' ? 'Business' : 'Entreprise'}: ${formData.businessName}\n` +
      `${language === 'en' ? 'Contact' : 'Contact'}: ${formData.contactName}\n` +
      `${language === 'en' ? 'Phone' : 'Tél'}: ${formData.phone}\n` +
      `Email: ${formData.email}\n` +
      `${language === 'en' ? 'Type' : 'Type'}: ${formData.businessType}\n\n` +
      `${formData.message}`
    );
    window.open(`https://wa.me/237654228898?text=${message}`, '_blank');
    toast.success(language === 'en' ? 'Opening WhatsApp...' : 'Ouverture de WhatsApp...');
  };

  return (
    <>
      <title>
        {language === 'en'
          ? "Wholesale Orders - Maiyeh's Village Harvest"
          : "Commandes en Gros - Maiyeh's Village Harvest"}
      </title>
      <meta
        name="description"
        content={
          language === 'en'
            ? 'Wholesale village food supplier in Cameroon. Bulk pricing for restaurants, resellers, and market vendors. Dry ndolé, groundnuts, spices and more.'
            : "Fournisseur de produits alimentaires du village en gros au Cameroun. Prix de gros pour restaurants, revendeurs et vendeurs de marché."
        }
      />

      <Header />
      <main className="min-h-screen bg-background">
        {/* Hero */}
        <section className="bg-primary py-16 md:py-24">
          <div className="container-custom text-center text-primary-foreground">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-foreground/10 rounded-full mb-6">
              <Building2 className="w-4 h-4" />
              <span className="text-sm font-medium">
                {language === 'en' ? 'For Businesses' : 'Pour les Entreprises'}
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">
              {t.wholesale.title}
            </h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              {t.wholesale.subtitle}
            </p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Benefits */}
              <div>
                <h2 className="text-2xl font-serif font-bold mb-8">
                  {language === 'en' ? 'Why Partner With Us?' : 'Pourquoi Nous Choisir?'}
                </h2>

                <div className="space-y-4 mb-8">
                  {t.wholesale.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3 p-4 bg-secondary rounded-xl">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>

                {/* Bulk Pricing Example */}
                <div className="p-6 bg-primary/5 border border-primary/20 rounded-2xl">
                  <h3 className="font-serif text-xl font-semibold mb-4">
                    {language === 'en' ? 'Sample Bulk Pricing' : 'Exemple de Prix de Gros'}
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span>Village Groundnuts (50kg)</span>
                      <span className="font-bold text-primary">140,000 FCFA</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Dry Ndolé (5kg bundle)</span>
                      <span className="font-bold text-primary">55,000 FCFA</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Village Beans (50kg)</span>
                      <span className="font-bold text-primary">80,000 FCFA</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Corn/Maize (50kg)</span>
                      <span className="font-bold text-primary">60,000 FCFA</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-4">
                    {language === 'en'
                      ? '* Prices may vary. Contact us for current rates.'
                      : '* Les prix peuvent varier. Contactez-nous pour les tarifs actuels.'}
                  </p>
                </div>

                {/* Quick Contact */}
                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                  <a
                    href="https://wa.me/237654228898?text=Hello!%20I%20want%20to%20inquire%20about%20wholesale%20orders."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-[#25D366] text-white font-medium rounded-xl hover:bg-[#20BA5C] transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp
                  </a>
                  <a
                    href="tel:+237654228898"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground font-medium rounded-xl hover:bg-village-green-light transition-colors"
                  >
                    <Phone className="w-5 h-5" />
                    {language === 'en' ? 'Call Now' : 'Appeler'}
                  </a>
                </div>
              </div>

              {/* Wholesale Form */}
              <div>
                <h2 className="text-2xl font-serif font-bold mb-8">
                  {t.wholesale.cta}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        {language === 'en' ? 'Business Name' : "Nom de l'Entreprise"}
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.businessName}
                        onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                        className="w-full px-4 py-3 bg-secondary rounded-xl border-0 focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        {language === 'en' ? 'Contact Name' : 'Nom du Contact'}
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.contactName}
                        onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                        className="w-full px-4 py-3 bg-secondary rounded-xl border-0 focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        {language === 'en' ? 'Phone Number' : 'Numéro de Téléphone'}
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 bg-secondary rounded-xl border-0 focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Email</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 bg-secondary rounded-xl border-0 focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {language === 'en' ? 'Business Type' : "Type d'Entreprise"}
                    </label>
                    <select
                      required
                      value={formData.businessType}
                      onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                      className="w-full px-4 py-3 bg-secondary rounded-xl border-0 focus:ring-2 focus:ring-primary"
                    >
                      <option value="">{language === 'en' ? 'Select...' : 'Sélectionner...'}</option>
                      {businessTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {language === 'en' ? 'What products are you interested in?' : 'Quels produits vous intéressent?'}
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={language === 'en' 
                        ? 'e.g., 50kg groundnuts, 10kg dry ndolé, 20kg village beans...'
                        : 'ex: 50kg arachides, 10kg ndolé sec, 20kg haricots du village...'}
                      className="w-full px-4 py-3 bg-secondary rounded-xl border-0 focus:ring-2 focus:ring-primary resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-village-green-light transition-colors"
                  >
                    <Send className="w-5 h-5" />
                    {language === 'en' ? 'Submit Wholesale Request' : 'Soumettre la Demande'}
                  </button>
                </form>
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

export default Wholesale;
