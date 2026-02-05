import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import { products } from '@/lib/data';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function ProductRangeSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  // Filtrer les produits pour exclure la brosse (id: 9) et le bonnet (id: 8)
  const displayProducts = products.filter(p => p.id !== '9' && p.id !== '8');

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? displayProducts.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === displayProducts.length - 1 ? 0 : prevIndex + 1
    );
  };

  const currentProduct = displayProducts[currentIndex];

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          accent="🌿 Notre gamme"
          title="Notre Gamme de Produits"
          subtitle="Des soins complets pour chaque étape de votre routine capillaire anti-chute"
        />

        <div className="relative">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center"
          >
            {/* Image */}
            <div className="relative h-80 md:h-[500px] rounded-3xl overflow-hidden">
              <img
                src={currentProduct.image}
                alt={currentProduct.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>

            {/* Contenu */}
            <div className="space-y-6">
              <div>
                <p className="text-primary font-semibold text-base mb-2">{currentProduct.tagline}</p>
                <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4 line-clamp-3">
                  {currentProduct.name}
                </h2>
                <p className="text-muted-foreground text-base md:text-lg line-clamp-4">
                  {currentProduct.description}
                </p>
              </div>

              {/* Caractéristiques */}
              <div className="space-y-3 text-base">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Prix</span>
                  <span className="font-heading font-bold text-primary text-2xl">{currentProduct.priceEur}€</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Volume</span>
                  <span className="font-semibold">{currentProduct.volume}</span>
                </div>
              </div>

              {/* Bouton */}
              <Link
                to={`/produits/${currentProduct.slug}`}
                className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold hover:opacity-90 transition"
              >
                Voir le produit
              </Link>
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-12">
            <button
              onClick={goToPrevious}
              className="p-3 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition"
              aria-label="Produit précédent"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Indicateurs */}
            <div className="flex gap-2">
              {displayProducts.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition ${
                    index === currentIndex ? 'bg-primary w-8' : 'bg-primary/30 w-2'
                  }`}
                  aria-label={`Aller au produit ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={goToNext}
              className="p-3 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition"
              aria-label="Produit suivant"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Compteur */}
          <p className="text-center text-muted-foreground text-base mt-4">
            {currentIndex + 1} / {displayProducts.length}
          </p>
        </div>
      </div>
    </section>
  );
}
