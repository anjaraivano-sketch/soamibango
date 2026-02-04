import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { ingredients } from '@/lib/data';

export default function IngredientsSection() {
  return (
    <section className="py-16 md:py-24 bg-section-cream">
      <div className="container mx-auto px-4">
        <SectionHeading
          accent="🇲🇬 Madagascar"
          title="Ingrédients Malgaches Exceptionnels"
          subtitle="Les trésors botaniques de Madagascar au service de vos cheveux"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {ingredients.map((ingredient, index) => (
            <motion.div
              key={ingredient.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card rounded-2xl p-4 text-center hover-shadow-pink border border-border/50 group"
            >
              <div className="aspect-square rounded-full overflow-hidden mb-4 mx-auto w-20 md:w-24 border-4 border-primary/10 group-hover:border-primary/30 transition-colors">
                <img
                  src={ingredient.image}
                  alt={ingredient.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-heading font-semibold text-sm md:text-base mb-2">
                {ingredient.name}
              </h3>
              <p className="text-muted-foreground text-xs line-clamp-3">
                {ingredient.benefits}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
