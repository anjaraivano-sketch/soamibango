import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ShoppingBag } from 'lucide-react';
import { Product, formatPrice } from '@/lib/data';
import { useCartStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    toast.success('Produit ajouté au panier', {
      description: product.name,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <Link
        to={`/produits/${product.slug}`}
        className="product-card block group"
      >
        {/* Image */}
        <div className="relative aspect-[4/5] overflow-hidden bg-muted">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          
          {/* Badge */}
          {product.badge && (
            <div className="absolute top-3 left-3">
              {product.badge === 'bestseller' && (
                <span className="badge-bestseller">⭐ Best-seller</span>
              )}
              {product.badge === 'new' && (
                <span className="badge-new">✨ Nouveau</span>
              )}
              {product.badge === 'organic' && (
                <span className="badge-organic">🌿 Bio</span>
              )}
            </div>
          )}

          {/* Quick Add Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileHover={{ opacity: 1, y: 0 }}
            className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <Button
              onClick={handleAddToCart}
              className="w-full bg-primary hover:bg-primary-dark shadow-pink"
            >
              <ShoppingBag className="w-4 h-4 mr-2" />
              Ajouter au panier
            </Button>
          </motion.div>
        </div>

        {/* Info */}
        <div className="p-4 bg-white/20 backdrop-blur-md rounded-lg border border-white/30">
          <h3 className="font-heading font-semibold text-sm md:text-base line-clamp-2 mb-1 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          
          <p className="text-xs text-muted-foreground mb-2 line-clamp-1">
            {product.tagline}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${
                    i < Math.floor(product.rating)
                      ? 'fill-secondary text-secondary'
                      : 'text-muted'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">
              ({product.reviews})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-primary">
              {formatPrice(product.price)}
            </span>
            <span className="text-xs text-muted-foreground">
              (~{product.priceEur}€)
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
