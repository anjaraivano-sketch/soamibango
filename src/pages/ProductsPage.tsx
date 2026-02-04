import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import ProductCard from '@/components/ui/ProductCard';
import SectionHeading from '@/components/ui/SectionHeading';
import { products, categories, concerns, hairTypes } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Filter, X } from 'lucide-react';

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const selectedCategories = searchParams.getAll('categorie');
  const selectedConcerns = searchParams.getAll('probleme');
  const selectedHairTypes = searchParams.getAll('type');

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
        return false;
      }
      if (selectedConcerns.length > 0 && !product.concern.some((c) => selectedConcerns.includes(c))) {
        return false;
      }
      if (selectedHairTypes.length > 0 && !product.hairType.some((h) => selectedHairTypes.includes(h))) {
        return false;
      }
      return true;
    });
  }, [selectedCategories, selectedConcerns, selectedHairTypes]);

  const toggleFilter = (type: string, value: string) => {
    const current = searchParams.getAll(type);
    const newParams = new URLSearchParams(searchParams);
    newParams.delete(type);
    
    if (current.includes(value)) {
      current.filter((v) => v !== value).forEach((v) => newParams.append(type, v));
    } else {
      [...current, value].forEach((v) => newParams.append(type, v));
    }
    
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  const hasFilters = selectedCategories.length > 0 || selectedConcerns.length > 0 || selectedHairTypes.length > 0;

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h4 className="font-heading font-semibold mb-3">Catégories</h4>
        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category.id} className="flex items-center gap-2">
              <Checkbox
                id={`cat-${category.id}`}
                checked={selectedCategories.includes(category.id)}
                onCheckedChange={() => toggleFilter('categorie', category.id)}
              />
              <Label htmlFor={`cat-${category.id}`} className="text-sm cursor-pointer">
                {category.icon} {category.name}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Concerns */}
      <div>
        <h4 className="font-heading font-semibold mb-3">Problématique</h4>
        <div className="space-y-2">
          {concerns.map((concern) => (
            <div key={concern.id} className="flex items-center gap-2">
              <Checkbox
                id={`concern-${concern.id}`}
                checked={selectedConcerns.includes(concern.id)}
                onCheckedChange={() => toggleFilter('probleme', concern.id)}
              />
              <Label htmlFor={`concern-${concern.id}`} className="text-sm cursor-pointer">
                {concern.name}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Hair Types */}
      <div>
        <h4 className="font-heading font-semibold mb-3">Type de cheveux</h4>
        <div className="space-y-2">
          {hairTypes.map((type) => (
            <div key={type.id} className="flex items-center gap-2">
              <Checkbox
                id={`type-${type.id}`}
                checked={selectedHairTypes.includes(type.id)}
                onCheckedChange={() => toggleFilter('type', type.id)}
              />
              <Label htmlFor={`type-${type.id}`} className="text-sm cursor-pointer">
                {type.name}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {hasFilters && (
        <Button variant="outline" onClick={clearFilters} className="w-full">
          <X className="w-4 h-4 mr-2" />
          Effacer les filtres
        </Button>
      )}
    </div>
  );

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
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Desktop Filters */}
            <aside className="hidden lg:block w-64 shrink-0">
              <div className="sticky top-24 bg-card rounded-2xl p-6 border border-border">
                <h3 className="font-heading font-bold text-lg mb-4">Filtres</h3>
                <FilterContent />
              </div>
            </aside>

            {/* Products */}
            <div className="flex-1">
              {/* Mobile Filter Button */}
              <div className="flex items-center justify-between mb-6 lg:hidden">
                <span className="text-muted-foreground">
                  {filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''}
                </span>
                <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filtres
                      {hasFilters && (
                        <span className="ml-2 w-5 h-5 bg-primary text-primary-foreground rounded-full text-xs flex items-center justify-center">
                          {selectedCategories.length + selectedConcerns.length + selectedHairTypes.length}
                        </span>
                      )}
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left">
                    <SheetHeader>
                      <SheetTitle>Filtres</SheetTitle>
                    </SheetHeader>
                    <div className="mt-6">
                      <FilterContent />
                    </div>
                  </SheetContent>
                </Sheet>
              </div>

              {/* Results count - Desktop */}
              <div className="hidden lg:flex items-center justify-between mb-6">
                <span className="text-muted-foreground">
                  {filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''}
                </span>
              </div>

              {/* Product Grid */}
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                  {filteredProducts.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                  ))}
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-16"
                >
                  <p className="text-muted-foreground text-lg mb-4">
                    Aucun produit ne correspond à vos critères
                  </p>
                  <Button variant="outline" onClick={clearFilters}>
                    Effacer les filtres
                  </Button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
