import { Heart, MapPin, Quote } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import farmerMamaAgnes from '@/assets/farmers/farmer-mama-agnes.jpg';
import farmerPapaJohn from '@/assets/farmers/farmer-papa-john.jpg';
import cooperativeWomen from '@/assets/farmers/cooperative-women.jpg';
import farmerCouple from '@/assets/farmers/farmer-couple.jpg';

interface Farmer {
  id: string;
  image: string;
  name: { en: string; fr: string };
  role: { en: string; fr: string };
  location: { en: string; fr: string };
  story: { en: string; fr: string };
  specialty: { en: string; fr: string };
  quote?: { en: string; fr: string };
}

const farmers: Farmer[] = [
  {
    id: 'mama-agnes',
    image: farmerMamaAgnes,
    name: { en: 'Mama Agnes Nkeng', fr: 'Mama Agnès Nkeng' },
    role: { en: 'Lead Farmer', fr: 'Agricultrice Principale' },
    location: { en: 'Bafut, Northwest Region', fr: 'Bafut, Région du Nord-Ouest' },
    story: {
      en: 'Mama Agnes has been farming for over 30 years, passing down traditional techniques from her grandmother. Her organic vegetables are known throughout the region for their exceptional quality.',
      fr: "Mama Agnès cultive depuis plus de 30 ans, transmettant les techniques traditionnelles de sa grand-mère. Ses légumes biologiques sont réputés dans toute la région pour leur qualité exceptionnelle."
    },
    specialty: { en: 'Dry Ndolé & Green Vegetables', fr: 'Ndolé Sec & Légumes Verts' },
    quote: {
      en: 'When you eat our vegetables, you taste the love and care we put into every harvest.',
      fr: "Quand vous mangez nos légumes, vous goûtez l'amour et le soin que nous mettons dans chaque récolte."
    }
  },
  {
    id: 'papa-john',
    image: farmerPapaJohn,
    name: { en: 'Papa John Foncha', fr: 'Papa Jean Foncha' },
    role: { en: 'Groundnut Specialist', fr: 'Spécialiste des Arachides' },
    location: { en: 'Dschang, West Region', fr: 'Dschang, Région de l\'Ouest' },
    story: {
      en: 'Papa John inherited his groundnut farm from his father. His family has been cultivating the finest groundnuts in the highlands for three generations, using only natural methods.',
      fr: "Papa Jean a hérité de sa ferme d'arachides de son père. Sa famille cultive les meilleures arachides des hautes terres depuis trois générations, en utilisant uniquement des méthodes naturelles."
    },
    specialty: { en: 'Premium Village Groundnuts', fr: 'Arachides Premium du Village' },
    quote: {
      en: 'Good groundnuts need patience, good soil, and respect for the land.',
      fr: "Les bonnes arachides nécessitent de la patience, une bonne terre et le respect de la nature."
    }
  },
  {
    id: 'cooperative-women',
    image: cooperativeWomen,
    name: { en: 'Bansoa Women\'s Cooperative', fr: 'Coopérative des Femmes de Bansoa' },
    role: { en: 'Community Cooperative', fr: 'Coopérative Communautaire' },
    location: { en: 'Bansoa, West Region', fr: 'Bansoa, Région de l\'Ouest' },
    story: {
      en: 'This vibrant group of 25 women work together to process and dry traditional vegetables. Their cooperative has helped dozens of families achieve financial independence while preserving ancestral food traditions.',
      fr: "Ce groupe dynamique de 25 femmes travaille ensemble pour transformer et sécher les légumes traditionnels. Leur coopérative a aidé des dizaines de familles à atteindre l'indépendance financière tout en préservant les traditions alimentaires ancestrales."
    },
    specialty: { en: 'Dry Okro & Village Spices', fr: 'Gombo Sec & Épices du Village' }
  },
  {
    id: 'farmer-couple',
    image: farmerCouple,
    name: { en: 'The Tabi Family', fr: 'La Famille Tabi' },
    role: { en: 'Family Farmers', fr: 'Agriculteurs Familiaux' },
    location: { en: 'Bafoussam, West Region', fr: 'Bafoussam, Région de l\'Ouest' },
    story: {
      en: 'Martin and Grace Tabi run their family farm together, growing corn and beans using sustainable practices. Their children are learning the trade, ensuring these traditions continue for generations.',
      fr: "Martin et Grâce Tabi gèrent ensemble leur ferme familiale, cultivant du maïs et des haricots selon des pratiques durables. Leurs enfants apprennent le métier, assurant la continuité de ces traditions pour les générations futures."
    },
    specialty: { en: 'Village Corn & Beans', fr: 'Maïs & Haricots du Village' },
    quote: {
      en: 'Farming is not just work, it\'s our heritage and our gift to the community.',
      fr: "L'agriculture n'est pas seulement un travail, c'est notre patrimoine et notre don à la communauté."
    }
  }
];

const MeetTheFarmers = () => {
  const { language } = useLanguage();

  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 text-primary font-medium mb-4">
            <Heart className="w-4 h-4 fill-primary" />
            {language === 'en' ? 'The Hands Behind Our Harvest' : 'Les Mains Derrière Notre Récolte'}
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            {language === 'en' ? 'Meet Our Farmers' : 'Rencontrez Nos Agriculteurs'}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === 'en'
              ? 'Behind every product is a dedicated farmer or cooperative using generations of knowledge to bring you the finest village produce.'
              : "Derrière chaque produit se trouve un agriculteur dévoué ou une coopérative utilisant des générations de connaissances pour vous apporter les meilleurs produits du village."}
          </p>
        </div>

        {/* Farmers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {farmers.map((farmer) => (
            <div
              key={farmer.id}
              className="bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex flex-col sm:flex-row">
                {/* Image */}
                <div className="sm:w-2/5 aspect-square sm:aspect-auto">
                  <img
                    src={farmer.image}
                    alt={farmer.name[language]}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="sm:w-3/5 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-primary font-medium mb-2">
                      <MapPin className="w-3 h-3" />
                      {farmer.location[language]}
                    </div>
                    <h3 className="text-xl font-serif font-bold text-foreground mb-1">
                      {farmer.name[language]}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">{farmer.role[language]}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                      {farmer.story[language]}
                    </p>
                    <div className="inline-flex items-center px-3 py-1 bg-primary/10 rounded-full text-xs font-medium text-primary">
                      {farmer.specialty[language]}
                    </div>
                  </div>

                  {farmer.quote && (
                    <div className="mt-4 pt-4 border-t border-border">
                      <div className="flex items-start gap-2">
                        <Quote className="w-4 h-4 text-primary/50 flex-shrink-0 mt-0.5" />
                        <p className="text-sm italic text-muted-foreground">
                          "{farmer.quote[language]}"
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            {language === 'en'
              ? 'By choosing our products, you directly support these farming communities.'
              : 'En choisissant nos produits, vous soutenez directement ces communautés agricoles.'}
          </p>
          <a
            href="/products"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-primary/90 transition-colors"
          >
            {language === 'en' ? 'Shop Village Products' : 'Acheter les Produits du Village'}
          </a>
        </div>
      </div>
    </section>
  );
};

export default MeetTheFarmers;
