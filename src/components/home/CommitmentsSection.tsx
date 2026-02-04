import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { Leaf, Ban, Sparkles, Recycle, Heart } from 'lucide-react';

const commitments = [
  { icon: Ban, text: 'Sans parabènes' },
  { icon: Ban, text: 'Sans sulfates' },
  { icon: Ban, text: 'Sans silicones' },
  { icon: Heart, text: 'Cruelty-free' },
  { icon: Recycle, text: 'Emballages recyclables' },
  { icon: Sparkles, text: 'Commerce équitable' },
];

export default function CommitmentsSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-primary via-primary to-primary-dark text-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-60 h-60 bg-secondary rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block text-secondary font-script text-xl md:text-2xl mb-2">
            🌿 Nos engagements
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Beauté Responsable
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Nous nous engageons pour des produits éthiques, naturels et respectueux de l'environnement
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {commitments.map((commitment, index) => (
            <motion.div
              key={commitment.text}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-5 py-3"
            >
              <commitment.icon className="w-5 h-5 text-secondary" />
              <span className="font-medium">{commitment.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
