import HeroSection from '@/components/home/HeroSection';
import MarqueeStrip from '@/components/home/MarqueeStrip';
import CategoryShowcase from '@/components/home/CategoryShowcase';
import NewArrivalsSection from '@/components/home/NewArrivalsSection';
import BrandsSection from '@/components/home/BrandsSection';
import TrendingSection from '@/components/home/TrendingSection';
import EidCollectionBanner from '@/components/home/EidCollectionBanner';
import FlashSaleSection from '@/components/home/FlashSaleSection';
import LookbookSection from '@/components/home/LookbookSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import NewsletterSection from '@/components/home/NewsletterSection';

export default function Home() {
  return (
    <div className="bg-[#080808]">
      <HeroSection />
      <MarqueeStrip />
      <CategoryShowcase />
      <NewArrivalsSection />
      <BrandsSection />
      <TrendingSection />
      <EidCollectionBanner />
      <FlashSaleSection />
      <LookbookSection />
      <TestimonialsSection />
      <NewsletterSection />
    </div>
  );
}
