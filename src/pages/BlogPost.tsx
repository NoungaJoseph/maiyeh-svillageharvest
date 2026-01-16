import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Share2 } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Cart from '@/components/Cart';
import FloatingCTA from '@/components/FloatingCTA';
import { useLanguage } from '@/context/LanguageContext';
import { blogPostsData } from '@/data/blogPosts';

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useLanguage();
  
  const post = blogPostsData.find(p => p.slug === slug);
  
  if (!post) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">
              {language === 'en' ? 'Post Not Found' : 'Article Non Trouvé'}
            </h1>
            <Link to="/blog" className="text-primary hover:underline">
              {language === 'en' ? 'Back to Blog' : 'Retour au Blog'}
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const content = post.content[language];

  return (
    <>
      <title>{content.title} - Maiyeh's Village Harvest</title>
      <meta name="description" content={content.excerpt} />

      <Header />
      <main className="min-h-screen bg-background">
        {/* Hero */}
        <section className="bg-primary py-16 md:py-24">
          <div className="container-custom text-primary-foreground">
            <Link 
              to="/blog" 
              className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {language === 'en' ? 'Back to Blog' : 'Retour au Blog'}
            </Link>
            <div className="max-w-3xl">
              <span className="inline-block px-3 py-1 bg-primary-foreground/10 rounded-full text-sm mb-4">
                {content.category}
              </span>
              <h1 className="text-3xl md:text-5xl font-serif font-bold mb-6">
                {content.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-primary-foreground/80">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {content.date}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {content.readTime}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto">
              <article className="bg-card rounded-2xl p-8 md:p-12 shadow-soft">
                {/* Introduction */}
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  {content.intro}
                </p>

                {/* Sections */}
                {content.sections.map((section, index) => (
                  <div key={index} className="mb-8">
                    <h2 className="text-2xl font-serif font-bold text-foreground mb-4">
                      {section.title}
                    </h2>
                    <div className="text-muted-foreground leading-relaxed whitespace-pre-line">
                      {section.content}
                    </div>
                  </div>
                ))}

                {/* Recipe Section (if applicable) */}
                {content.recipe && (
                  <div className="mt-10 p-6 bg-secondary rounded-xl">
                    <h2 className="text-2xl font-serif font-bold text-foreground mb-4">
                      {language === 'en' ? 'Recipe' : 'Recette'}: {content.recipe.name}
                    </h2>
                    
                    <div className="mb-6">
                      <h3 className="font-semibold text-foreground mb-2">
                        {language === 'en' ? 'Ingredients:' : 'Ingrédients:'}
                      </h3>
                      <ul className="list-disc list-inside text-muted-foreground space-y-1">
                        {content.recipe.ingredients.map((ing, i) => (
                          <li key={i}>{ing}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-semibold text-foreground mb-2">
                        {language === 'en' ? 'Instructions:' : 'Instructions:'}
                      </h3>
                      <ol className="list-decimal list-inside text-muted-foreground space-y-2">
                        {content.recipe.instructions.map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  </div>
                )}

                {/* Conclusion */}
                {content.conclusion && (
                  <div className="mt-8 p-6 border-l-4 border-primary bg-primary/5 rounded-r-lg">
                    <p className="text-foreground italic">{content.conclusion}</p>
                  </div>
                )}

                {/* Share */}
                <div className="mt-10 pt-6 border-t border-border flex items-center justify-between">
                  <span className="text-muted-foreground">
                    {language === 'en' ? 'Share this article:' : 'Partager cet article:'}
                  </span>
                  <button 
                    onClick={() => {
                      if (navigator.share) {
                        navigator.share({
                          title: content.title,
                          url: window.location.href,
                        });
                      }
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                    {language === 'en' ? 'Share' : 'Partager'}
                  </button>
                </div>
              </article>

              {/* CTA */}
              <div className="mt-8 text-center">
                <p className="text-muted-foreground mb-4">
                  {language === 'en' 
                    ? 'Ready to try these authentic village products?' 
                    : 'Prêt à essayer ces produits authentiques du village?'}
                </p>
                <Link 
                  to="/products" 
                  className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
                >
                  {language === 'en' ? 'Shop Now' : 'Acheter Maintenant'}
                </Link>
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

export default BlogPost;
