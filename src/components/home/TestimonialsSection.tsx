import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '@/lib/data';

export default function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          accent="💬 Témoignages"
          title="Résultats Visibles"
          subtitle="Découvrez les transformations de nos clientes satisfaites. Résultats visibles en 4 à 8 semaines."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card rounded-2xl p-6 border border-border/50 hover-shadow-pink relative"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-primary/10" />
              
              {/* Avatar & Info */}
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-primary/20"
                />
                <div>
                  <h4 className="font-heading font-semibold">
                    {testimonial.name}, {testimonial.age} ans
                  </h4>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${
                          i < testimonial.rating
                            ? 'fill-secondary text-secondary'
                            : 'text-muted'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Quote */}
              <p className="text-muted-foreground text-sm mb-4 line-clamp-4">
                "{testimonial.text}"
              </p>

              {/* Result Badge */}
              <div className="inline-block bg-nature/10 text-nature text-xs font-medium px-3 py-1 rounded-full">
                ✓ {testimonial.result}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-secondary/10 rounded-full px-6 py-3">
            <div className="flex -space-x-2">
              {testimonials.slice(0, 3).map((t) => (
                <img
                  key={t.id}
                  src={t.image}
                  alt=""
                  className="w-8 h-8 rounded-full border-2 border-white"
                />
              ))}
            </div>
            <span className="text-sm font-medium">
              Rejoignez +2000 clientes satisfaites
            </span>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-secondary text-secondary" />
              <span className="font-bold">4.9/5</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
