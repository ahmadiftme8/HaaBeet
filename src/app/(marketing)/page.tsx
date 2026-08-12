import { BrandImageSection } from '@/components/layout/BrandImageSection';
import { HabitsWidgetsSection } from '@/components/layout/HabitsWidgetsSection';
import { ProductsSection } from '@/components/layout/ProductsSection';
import { ReviewsSection } from '@/components/layout/ReviewsSection';
import { Hero } from '@/components/layout/Hero';
import { WidgetsSection } from '@/components/layout/WidgetsSection';

export default function Home() {
  return (
    <main>
      <Hero />

      <BrandImageSection />

      <WidgetsSection />

      <HabitsWidgetsSection />

      <ReviewsSection />

      <ProductsSection />
    </main>
  );
}
