import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import SectionHeading from '@/components/ui/SectionHeading';
import { teamMembers, ingredients } from '@/lib/data';
import { Heart, Target, Leaf, Users, Award, CheckCircle } from 'lucide-react';

const values = [
  {
    icon: Target,
    title: 'Efficacité',
    description: 'Des résultats mesurables et prouvés sur la repousse des cheveux',
  },
  {
    icon: Leaf,
    title: 'Naturalité',
    description: 'Formules 100% naturelles sans produits chimiques agressifs',
  },
  {
    icon: Heart,
    title: 'Respect',
    description: 'Produits conçus pour les cheveux texturés avec amour et expertise',
  },
  {
    icon: Users,
    title: 'Communauté',
    description: 'Soutien à l\'économie locale malgache et commerce équitable',
  },
];

export default function OurStoryPage() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-primary via-primary to-primary-dark text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-secondary rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-accent rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="inline-block text-secondary font-script text-2xl mb-4">
              Notre Histoire
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Soa Mi'Bango
            </h1>
            <p className="text-xl md:text-2xl text-white/80">
              "Soa Mi'Bango" signifie "Elle est belle" en malgache. 
              Notre mission : révéler la beauté naturelle de chaque femme à travers 
              des cheveux forts et sains.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-script text-xl">Notre naissance</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mt-2 mb-6">
                L'Histoire de Soamibango
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Soamibango est née de la passion d'une femme malgache pour les trésors 
                  botaniques de son île natale. Après des années de recherche sur les 
                  remèdes traditionnels utilisés par nos grand-mères, nous avons créé 
                  une gamme de soins capillaires qui allie sagesse ancestrale et 
                  innovation moderne.
                </p>
                <p>
                  Confrontée elle-même à des problèmes de chute de cheveux, notre 
                  fondatrice a redécouvert les bienfaits exceptionnels de l'huile de 
                  ricin de Madagascar, du moringa et du ylang-ylang. Ces ingrédients, 
                  utilisés depuis des générations, ont transformé sa routine capillaire 
                  et redonné vie à ses cheveux.
                </p>
                <p>
                  Aujourd'hui, Soamibango c'est plus de 2000 clientes satisfaites 
                  à travers Madagascar et dans le monde, toutes unies par un même 
                  objectif : des cheveux plus forts, plus sains, et plus beaux.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1595959183082-7b570b7e1dfa?w=800&h=1000&fit=crop"
                  alt="Femme aux beaux cheveux afro"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-secondary text-secondary-foreground rounded-2xl p-4 shadow-lg">
                <div className="text-3xl font-bold">2020</div>
                <div className="text-sm">Année de création</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 md:py-24 bg-section-cream">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-script text-xl">Notre mission</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mt-2 mb-6">
                Redonner Confiance par de Beaux Cheveux
              </h2>
              <div className="space-y-4 text-muted-foreground text-lg">
                <p>
                  Notre mission est triple : <strong>lutter contre la chute de cheveux</strong>, 
                  <strong> stimuler la repousse naturelle</strong>, et 
                  <strong> promouvoir les trésors botaniques de Madagascar</strong>.
                </p>
                <p>
                  Nous croyons que chaque femme mérite des cheveux en pleine santé. 
                  C'est pourquoi nous formulons des produits efficaces, accessibles, 
                  et respectueux de la nature et des cheveux texturés.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <SectionHeading
            accent="💎 Nos valeurs"
            title="Ce en Quoi Nous Croyons"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 text-center border border-border/50 hover-shadow-pink"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-lg mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24 bg-section-cream">
        <div className="container mx-auto px-4">
          <SectionHeading
            accent="👩‍🔬 L'équipe"
            title="Les Visages de Soamibango"
            subtitle="Une équipe passionnée dédiée à la beauté de vos cheveux"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl overflow-hidden border border-border/50 hover-shadow-pink"
              >
                <div className="aspect-square">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-heading font-bold">{member.name}</h3>
                  <p className="text-primary text-sm mb-2">{member.role}</p>
                  <p className="text-muted-foreground text-sm line-clamp-3">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <SectionHeading
            accent="✅ Qualité"
            title="Nos Certifications"
            subtitle="Des standards de qualité élevés pour votre sécurité"
          />

          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            {[
              'Produits naturels',
              'Sans parabènes',
              'Sans sulfates',
              'Cruelty-free',
              'Fabriqué à Madagascar',
              'Commerce équitable',
            ].map((cert, i) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-2 bg-nature/10 text-nature px-4 py-2 rounded-full"
              >
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">{cert}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
