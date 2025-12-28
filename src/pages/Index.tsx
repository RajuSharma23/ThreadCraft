import { Layout } from '@/components/layout/Layout';
import { HeroSection } from '@/components/home/HeroSection';
import { ServicesPreview } from '@/components/home/ServicesPreview';
import { ProductPreview } from '@/components/home/ProductPreview';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { CallToAction } from '@/components/home/CallToAction';

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <ServicesPreview />
      <ProductPreview />
      <WhyChooseUs />
      <CallToAction />
    </Layout>
  );
};

export default Index;
