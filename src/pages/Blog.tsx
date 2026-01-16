import { Link } from 'react-router-dom';
import { Calendar, Clock, ChevronRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Cart from '@/components/Cart';
import FloatingCTA from '@/components/FloatingCTA';
import { useLanguage } from '@/context/LanguageContext';
import { blogPostsData } from '@/data/blogPosts';

const Blog = () => {
  const { language, t } = useLanguage();

  return (
    <>
      <title>
        {language === 'en'
          ? "Blog - Maiyeh's Village Harvest"
          : "Blog - Maiyeh's Village Harvest"}
      </title>
      <meta
        name="description"
        content={
          language === 'en'
            ? 'Read about traditional Cameroonian recipes, health benefits of village foods, cooking guides, and tips for storing dry foods.'
            : "Découvrez les recettes traditionnelles camerounaises, les bienfaits des aliments du village, les guides de cuisine et les conseils de conservation."
        }
      />

      <Header />
      <main className="min-h-screen bg-background">
        {/* Hero Banner */}
        <section className="bg-primary py-16 md:py-24">
          <div className="container-custom text-center text-primary-foreground">
            <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">
              {t.blog.title}
            </h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              {t.blog.subtitle}
            </p>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPostsData.map((post) => {
                const content = post.content[language];
                return (
                  <article
                    key={post.id}
                    className="bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border border-border"
                  >
                    <div className="h-48 bg-gradient-to-br from-primary/20 to-village-green-light/20 flex items-center justify-center">
                      <span className="text-4xl">
                        {post.id === 1 && '🌿'}
                        {post.id === 2 && '🍲'}
                        {post.id === 3 && '📦'}
                        {post.id === 4 && '🥜'}
                        {post.id === 5 && '🌾'}
                      </span>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {content.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {content.readTime}
                        </span>
                      </div>
                      <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full mb-3">
                        {content.category}
                      </span>
                      <h2 className="text-xl font-serif font-bold text-foreground mb-3 line-clamp-2">
                        {content.title}
                      </h2>
                      <p className="text-muted-foreground mb-4 line-clamp-3">
                        {content.excerpt}
                      </p>
                      <Link
                        to={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-2 text-primary font-medium hover:text-village-green-light transition-colors"
                      >
                        {language === 'en' ? 'Read More' : 'Lire Plus'}
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="section-padding bg-secondary">
          <div className="container-custom text-center">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-4">
              {language === 'en'
                ? 'Stay Updated with Village Recipes'
                : 'Restez Informé des Recettes du Village'}
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              {language === 'en'
                ? 'Subscribe to receive traditional recipes, cooking tips, and updates on new products.'
                : 'Abonnez-vous pour recevoir des recettes traditionnelles, des conseils de cuisine et des mises à jour sur les nouveaux produits.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder={language === 'en' ? 'Your email address' : 'Votre adresse email'}
                className="flex-1 px-4 py-3 rounded-lg border border-border bg-background focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                {language === 'en' ? 'Subscribe' : "S'abonner"}
              </button>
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

export default Blog;
