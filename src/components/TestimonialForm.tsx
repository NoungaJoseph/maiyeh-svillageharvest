import { useState } from 'react';
import { Star, Send, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { toast } from '@/hooks/use-toast';

const TestimonialForm = () => {
  const { language } = useLanguage();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    message: '',
  });

  const content = {
    en: {
      title: 'Share Your Experience',
      subtitle: 'We\'d love to hear from you! Tell us about your experience with Maiyeh\'s Village Harvest.',
      name: 'Your Name',
      location: 'Your City/Town',
      rating: 'Your Rating',
      message: 'Your Review',
      messagePlaceholder: 'Tell us about your experience with our products...',
      submit: 'Submit Review',
      successTitle: 'Thank You!',
      successMessage: 'Your review has been submitted successfully. We appreciate your feedback!',
      submitAnother: 'Submit Another Review',
      required: 'This field is required',
      ratingRequired: 'Please select a rating',
    },
    fr: {
      title: 'Partagez Votre Expérience',
      subtitle: 'Nous aimerions avoir de vos nouvelles! Parlez-nous de votre expérience avec Maiyeh\'s Village Harvest.',
      name: 'Votre Nom',
      location: 'Votre Ville',
      rating: 'Votre Note',
      message: 'Votre Avis',
      messagePlaceholder: 'Parlez-nous de votre expérience avec nos produits...',
      submit: 'Soumettre l\'Avis',
      successTitle: 'Merci!',
      successMessage: 'Votre avis a été soumis avec succès. Nous apprécions vos commentaires!',
      submitAnother: 'Soumettre un Autre Avis',
      required: 'Ce champ est obligatoire',
      ratingRequired: 'Veuillez sélectionner une note',
    },
  };

  const t = content[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.location.trim() || !formData.message.trim()) {
      toast({
        title: language === 'en' ? 'Error' : 'Erreur',
        description: t.required,
        variant: 'destructive',
      });
      return;
    }

    if (rating === 0) {
      toast({
        title: language === 'en' ? 'Error' : 'Erreur',
        description: t.ratingRequired,
        variant: 'destructive',
      });
      return;
    }

    // In a real app, this would send to a backend
    // For now, we'll just show success
    setIsSubmitted(true);
    
    // Optional: Send via WhatsApp
    const message = `New Review from ${formData.name} (${formData.location})\n\nRating: ${'⭐'.repeat(rating)}\n\nReview: ${formData.message}`;
    console.log('Review submitted:', message);
  };

  const resetForm = () => {
    setIsSubmitted(false);
    setRating(0);
    setFormData({ name: '', location: '', message: '' });
  };

  if (isSubmitted) {
    return (
      <div className="bg-card rounded-2xl p-8 md:p-12 text-center shadow-soft">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-2xl font-serif font-bold mb-4">{t.successTitle}</h3>
        <p className="text-muted-foreground mb-6">{t.successMessage}</p>
        <button
          onClick={resetForm}
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
        >
          {t.submitAnother}
        </button>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-2xl p-8 md:p-12 shadow-soft">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-serif font-bold mb-2">{t.title}</h3>
        <p className="text-muted-foreground">{t.subtitle}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">{t.name} *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 bg-secondary rounded-lg border-0 focus:ring-2 focus:ring-primary"
              maxLength={100}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">{t.location} *</label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-4 py-3 bg-secondary rounded-lg border-0 focus:ring-2 focus:ring-primary"
              maxLength={100}
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">{t.rating} *</label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                className="p-1 transition-transform hover:scale-110"
              >
                <Star
                  className={`w-8 h-8 transition-colors ${
                    star <= (hoveredRating || rating)
                      ? 'fill-harvest-gold text-harvest-gold'
                      : 'text-muted-foreground'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">{t.message} *</label>
          <textarea
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder={t.messagePlaceholder}
            rows={4}
            className="w-full px-4 py-3 bg-secondary rounded-lg border-0 focus:ring-2 focus:ring-primary resize-none"
            maxLength={500}
            required
          />
          <p className="text-xs text-muted-foreground mt-1">
            {formData.message.length}/500
          </p>
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 px-6 rounded-lg font-medium hover:bg-primary/90 transition-colors"
        >
          <Send className="w-4 h-4" />
          {t.submit}
        </button>
      </form>
    </div>
  );
};

export default TestimonialForm;
