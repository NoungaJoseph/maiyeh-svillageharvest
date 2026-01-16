import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import logo from '@/assets/logo.png';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-village-green-dark text-primary-foreground">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <img src={logo} alt="Maiyeh's Village Harvest" className="h-16 w-auto mb-4" />
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              {t.footer.description}
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="https://wa.me/237654228898"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">{t.footer.quickLinks}</h4>
            <nav className="flex flex-col gap-3">
              <Link to="/products" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                {t.nav.products}
              </Link>
              <Link to="/about" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                {t.nav.about}
              </Link>
              <Link to="/wholesale" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                {t.nav.wholesale}
              </Link>
              <Link to="/blog" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                {t.nav.blog}
              </Link>
              <Link to="/faq" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                {t.nav.faq}
              </Link>
            </nav>
          </div>

          {/* Delivery */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">{t.footer.delivery.title}</h4>
            <div className="flex flex-col gap-3 text-sm text-primary-foreground/80">
              <span>✓ {t.footer.delivery.local}</span>
              <span>✓ {t.footer.delivery.cityDelivery}</span>
              <span>✓ {t.footer.delivery.intercity}</span>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">{t.footer.contact}</h4>
            <div className="flex flex-col gap-4">
              <a
                href="tel:+237654228898"
                className="flex items-center gap-3 text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
              >
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+237 654 228 898</span>
              </a>
              <a
                href="mailto:lindamaiyeh@gmail.com"
                className="flex items-center gap-3 text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
              >
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>lindamaiyeh@gmail.com</span>
              </a>
              <div className="flex items-start gap-3 text-primary-foreground/80 text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>Cameroon - Nationwide Delivery</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
            <p>{t.footer.copyright}</p>
            <div className="flex gap-6">
              <Link to="/terms" className="hover:text-primary-foreground transition-colors">
                Terms & Conditions
              </Link>
              <Link to="/privacy" className="hover:text-primary-foreground transition-colors">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
