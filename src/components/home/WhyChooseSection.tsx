import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { Leaf, Sparkles, MapPin, Heart } from 'lucide-react';

const features = [
  {
    icon: Leaf,
    title: '100% Naturel',
    description: 'Formules sans produits chimiques agressifs, parabènes ni sulfates',
    color: 'bg-nature/10 text-nature',
  },
  {
    icon: Sparkles,
    title: 'Efficacité Prouvée',
    description: 'Spécialement conçu pour la repousse et la croissance des cheveux',
    color: 'bg-secondary/10 text-secondary',
  },
  {
    icon: MapPin,
    title: 'Made in Madagascar',
    description: 'Ingrédients locaux de qualité premium : ricin, moringa, ylang-ylang',
    color: 'bg-primary/10 text-primary',
  },
  {
    icon: Heart,
    title: 'Cheveux Texturés',
    description: 'Adapté aux cheveux afro, crépus, bouclés et ondulés',
    color: 'bg-accent/10 text-accent-foreground',
  },
];

export default function WhyChooseSection() {
  return (
    <section className="py-16 md:py-24 bg-section-cream">
      <div className="container mx-auto px-4">
        <SectionHeading
          accent="✨ Nos valeurs"
          title="Pourquoi Choisir Soamibango ?"
          subtitle="Des produits naturels et efficaces, fabriqués avec amour à Madagascar"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card rounded-2xl p-6 text-center hover-shadow-pink border border-border/50"
            >
              <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="font-heading font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
