import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ShoppingBag, Check, ChevronLeft, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import Layout from '@/components/layout/Layout';
import { products, formatPrice } from '@/lib/data';
import { useCartStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import ProductCard from '@/components/ui/ProductCard';
import SectionHeading from '@/components/ui/SectionHeading';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const addItem = useCartStore((state) => state.addItem);

  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Produit non trouvé</h1>
          <Link to="/produits" className="text-primary hover:underline">
            Retour aux produits
          </Link>
        </div>
      </Layout>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
      });
    }
    toast.success(`${quantity} x ${product.name} ajouté au panier`);
  };

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <Layout>
      {/* Breadcrumb */}
      <div className="bg-muted/50 py-2">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-muted-foreground hover:text-foreground">
              Accueil
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link to="/produits" className="text-muted-foreground hover:text-foreground">
              Produits
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground font-medium truncate">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product Section */}
      <section className="py-4 md:py-6">
        <div className="container mx-auto px-4">
          <Link
            to="/produits"
            className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground mb-2"
          >
            <ChevronLeft className="w-4 h-4" />
            Retour aux produits
          </Link>

          <div className="grid lg:grid-cols-2 gap-4 lg:gap-6">
            {/* Images */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="aspect-square rounded-3xl overflow-hidden bg-muted mb-2">
                <img
                  src={product.images[selectedImage] || product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {product.images.length > 1 && (
                <div className="flex gap-2">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      title={`Voir l'image ${i + 1}`}
                      className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${
                        selectedImage === i ? 'border-primary' : 'border-transparent'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              {/* Badge */}
              {product.badge && (
                <div className="mb-4">
                  {product.badge === 'bestseller' && (
                    <span className="badge-bestseller text-sm">⭐ Best-seller</span>
                  )}
                  {product.badge === 'new' && (
                    <span className="badge-new text-sm">✨ Nouveau</span>
                  )}
                  {product.badge === 'organic' && (
                    <span className="badge-organic text-sm">🌿 Bio</span>
                  )}
                </div>
              )}

              <h1 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold mb-1">
                {product.name}
              </h1>
              
              <p className="text-primary font-medium text-lg mb-2">{product.tagline}</p>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? 'fill-secondary text-secondary'
                          : 'text-muted'
                      }`}
                    />
                  ))}
                </div>
                <span className="font-medium">{product.rating}</span>
                <span className="text-muted-foreground">({product.reviews} avis)</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-bold text-primary">
                  {formatPrice(product.price)}
                </span>
                <span className="text-muted-foreground">(~{product.priceEur}€)</span>
              </div>

              {/* Description */}
              <p className="text-muted-foreground mb-2">{product.description}</p>

              {/* Volume */}
              <div className="bg-muted/50 rounded-xl p-2 mb-2">
                <span className="text-sm text-muted-foreground">Volume : </span>
                <span className="font-medium">{product.volume}</span>
              </div>

              {/* Add to Cart */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center border border-border rounded-lg">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                <Button
                  size="lg"
                  className="flex-1 h-12 bg-primary hover:bg-primary-dark"
                  onClick={handleAddToCart}
                >
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Ajouter au panier
                </Button>
              </div>

              {/* Benefits */}
              <div className="space-y-2 mb-4">
                <h3 className="font-heading font-semibold">Bienfaits</h3>
                {product.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-nature shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* Ingredients */}
              <div className="mb-4">
                <h3 className="font-heading font-semibold mb-3">Ingrédients clés</h3>
                <div className="flex flex-wrap gap-2">
                  {product.ingredients.map((ingredient, i) => (
                    <span
                      key={i}
                      className="bg-nature/10 text-nature text-sm px-3 py-1 rounded-full"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>

              {/* How to Use */}
              <div className="bg-section-cream rounded-2xl p-3">
                <h3 className="font-heading font-semibold mb-3">Mode d'emploi</h3>
                <p className="text-muted-foreground text-sm">{product.howToUse}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-12 bg-section-cream">
          <div className="container mx-auto px-4">
            <SectionHeading
              title="Produits Complémentaires"
              subtitle="Complétez votre routine avec ces produits"
            />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
}
