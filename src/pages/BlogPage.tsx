import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import SectionHeading from '@/components/ui/SectionHeading';
import { blogPosts } from '@/lib/data';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

const categoryColors: Record<string, string> = {
  Repousse: 'bg-primary/10 text-primary',
  Soins: 'bg-secondary/10 text-secondary',
  Routine: 'bg-nature/10 text-nature',
  Ingrédients: 'bg-accent/20 text-accent-foreground',
  Techniques: 'bg-primary/10 text-primary',
  Conseils: 'bg-secondary/10 text-secondary',
  Nutrition: 'bg-nature/10 text-nature',
  DIY: 'bg-accent/20 text-accent-foreground',
};

export default function BlogPage() {
  const featuredPost = blogPosts[0];
  const otherPosts = blogPosts.slice(1);

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/5 py-12 md:py-20">
        <div className="container mx-auto px-4">
          <SectionHeading
            accent="💡 Nos conseils"
            title="Conseils Beauté"
            subtitle="Découvrez nos astuces et secrets pour des cheveux en pleine santé"
          />
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid md:grid-cols-2 gap-8 bg-card rounded-3xl overflow-hidden border border-border/50 hover-shadow-pink"
          >
            <div className="aspect-[4/3] md:aspect-auto">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 md:p-10 flex flex-col justify-center">
              <span className={`inline-block w-fit ${categoryColors[featuredPost.category] || 'bg-muted text-muted-foreground'} text-xs font-medium px-3 py-1 rounded-full mb-4`}>
                {featuredPost.category}
              </span>
              <h2 className="font-heading text-2xl md:text-3xl font-bold mb-4">
                {featuredPost.title}
              </h2>
              <p className="text-muted-foreground mb-6">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {new Date(featuredPost.date).toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {featuredPost.readTime} de lecture
                </span>
              </div>
              <Link
                to={`/conseils/${featuredPost.slug}`}
                className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
              >
                Lire l'article
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.article>
        </div>
      </section>

      {/* All Posts */}
      <section className="py-12 bg-section-cream">
        <div className="container mx-auto px-4">
          <h3 className="font-heading text-2xl font-bold mb-8">Tous les articles</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl overflow-hidden border border-border/50 hover-shadow-pink group"
              >
                <Link to={`/conseils/${post.slug}`}>
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <span className={`inline-block ${categoryColors[post.category] || 'bg-muted text-muted-foreground'} text-xs font-medium px-2 py-1 rounded-full mb-3`}>
                      {post.category}
                    </span>
                    <h4 className="font-heading font-bold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                      {post.title}
                    </h4>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(post.date).toLocaleDateString('fr-FR', {
                          day: 'numeric',
                          month: 'short',
                        })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
