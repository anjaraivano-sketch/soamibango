import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import ProductCard from '@/components/ui/ProductCard';
import SectionHeading from '@/components/ui/SectionHeading';
import { products } from '@/lib/data';

export default function ProductsPage() {

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/5 py-12 md:py-20">
        <div className="container mx-auto px-4">
          <SectionHeading
            accent="🌿 Nos soins"
            title="Nos Produits"
            subtitle="Des formules naturelles pour stimuler la repousse et révéler la beauté de vos cheveux"
          />
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <span className="text-muted-foreground">
              {products.length} produit{products.length > 1 ? 's' : ''}
            </span>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
