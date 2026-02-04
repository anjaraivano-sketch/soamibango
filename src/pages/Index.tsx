import Layout from '@/components/layout/Layout';
import HeroSection from '@/components/home/HeroSection';
import BestsellersSection from '@/components/home/BestsellersSection';
import WhyChooseSection from '@/components/home/WhyChooseSection';
import ProductRangeSection from '@/components/home/ProductRangeSection';
import IngredientsSection from '@/components/home/IngredientsSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import CommitmentsSection from '@/components/home/CommitmentsSection';
import InstagramSection from '@/components/home/InstagramSection';
import NewsletterSection from '@/components/home/NewsletterSection';

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <BestsellersSection />
      <WhyChooseSection />
      <ProductRangeSection />
      <IngredientsSection />
      <TestimonialsSection />
      <CommitmentsSection />
      <InstagramSection />
      <NewsletterSection />
    </Layout>
  );
};

export default Index;
