import { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageCircle } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Cart from '@/components/Cart';
import FloatingCTA from '@/components/FloatingCTA';
import { useLanguage } from '@/context/LanguageContext';
import { toast } from 'sonner';

const Contact = () => {
  const { language, t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      language === 'en'
        ? `Contact from ${formData.name}`
        : `Message de ${formData.name}`
    );
    const body = encodeURIComponent(
      `${formData.message}\n\nFrom: ${formData.name}\nEmail: ${formData.email}`
    );
    window.open(`mailto:lindamaiyeh@gmail.com?subject=${subject}&body=${body}`, '_blank');
    toast.success(language === 'en' ? 'Opening email client...' : 'Ouverture du client email...');
  };

  const handleWhatsAppContact = () => {
    const message = encodeURIComponent(
      language === 'en'
        ? 'Hello! I would like to inquire about your products.'
        : 'Bonjour! Je souhaite me renseigner sur vos produits.'
    );
    window.open(`https://wa.me/237654228898?text=${message}`, '_blank');
  };

  return (
    <>
      <title>
        {language === 'en'
          ? "Contact Us - Maiyeh's Village Harvest"
          : "Contactez-Nous - Maiyeh's Village Harvest"}
      </title>
      <meta
        name="description"
        content={
          language === 'en'
            ? 'Contact Maiyeh\'s Village Harvest for orders, inquiries, or wholesale requests. Phone: 654228898, Email: lindamaiyeh@gmail.com'
            : "Contactez Maiyeh's Village Harvest pour vos commandes, questions ou demandes de gros. Tél: 654228898, Email: lindamaiyeh@gmail.com"
        }
      />

      <Header />
      <main className="min-h-screen bg-background">
        {/* Hero */}
        <section className="bg-primary py-16 md:py-24">
          <div className="container-custom text-center text-primary-foreground">
            <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">
              {t.contact.title}
            </h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              {t.contact.subtitle}
            </p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-custom">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div>
                <h2 className="text-2xl font-serif font-bold mb-8">
                  {language === 'en' ? 'Get In Touch' : 'Prenez Contact'}
                </h2>

                <div className="space-y-6">
                  <a
                    href="tel:+237654228898"
                    className="flex items-start gap-4 p-4 bg-secondary rounded-xl hover:bg-secondary/80 transition-colors"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{t.contact.phone}</h3>
                      <p className="text-muted-foreground">+237 654 228 898</p>
                    </div>
                  </a>

                  <a
                    href="mailto:lindamaiyeh@gmail.com"
                    className="flex items-start gap-4 p-4 bg-secondary rounded-xl hover:bg-secondary/80 transition-colors"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{t.contact.email}</h3>
                      <p className="text-muted-foreground">lindamaiyeh@gmail.com</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 p-4 bg-secondary rounded-xl">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{t.contact.address}</h3>
                      <p className="text-muted-foreground">
                        Cameroon - {language === 'en' ? 'Nationwide Service' : 'Service National'}
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleWhatsAppContact}
                  className="w-full flex items-center justify-center gap-2 mt-8 px-6 py-4 bg-[#25D366] text-white font-semibold rounded-xl hover:bg-[#20BA5C] transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  {language === 'en' ? 'Chat on WhatsApp' : 'Discuter sur WhatsApp'}
                </button>
              </div>

              {/* Contact Form */}
              <div>
                <h2 className="text-2xl font-serif font-bold mb-8">
                  {language === 'en' ? 'Send Us a Message' : 'Envoyez-nous un Message'}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      {t.contact.form.name}
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-secondary rounded-xl border-0 focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      {t.contact.form.email}
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-secondary rounded-xl border-0 focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      {t.contact.form.message}
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 bg-secondary rounded-xl border-0 focus:ring-2 focus:ring-primary resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-village-green-light transition-colors"
                  >
                    <Send className="w-5 h-5" />
                    {t.contact.form.submit}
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

export default Contact;
