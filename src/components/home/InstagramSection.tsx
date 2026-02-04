import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { Instagram } from 'lucide-react';

const instagramPosts = [
  'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1595959183082-7b570b7e1dfa?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1560869713-7d0a29430803?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop',
];

export default function InstagramSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          accent="📸 Instagram"
          title="Rejoignez la Communauté"
          subtitle="#SoaMiBango #HairRegrowth • Partagez votre transformation"
        />

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-4">
          {instagramPosts.map((image, index) => (
            <motion.a
              key={index}
              href="https://instagram.com/soamibango"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="relative aspect-square rounded-xl overflow-hidden group"
            >
              <img
                src={image}
                alt="Post Instagram Soamibango"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/60 transition-colors flex items-center justify-center">
                <Instagram className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <a
            href="https://instagram.com/soamibango"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
          >
            <Instagram className="w-5 h-5" />
            Suivez-nous sur Instagram
          </a>
        </motion.div>
      </div>
    </section>
  );
}
