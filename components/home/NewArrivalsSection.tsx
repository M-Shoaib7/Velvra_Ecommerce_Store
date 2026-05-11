'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useNewArrivals } from '@/hooks/useProducts';
import ProductCard from '@/components/shop/ProductCard';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

export default function NewArrivalsSection() {
  const products = useNewArrivals();
  const [emblaRef] = useEmblaCarousel({ loop: true, align: 'start', slidesToScroll: 1 }, [Autoplay({ delay: 4000, stopOnInteraction: true })]);

  return (
    <section className="py-20 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#C9A84C] mb-2">Fresh Picks</p>
            <h2 className="text-3xl md:text-4xl text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>Just Arrived</h2>
            <p className="text-sm text-[#8A8A8A] mt-2">The latest additions to our curated collection</p>
          </motion.div>
          <Link href="/shop/new-arrivals" className="hidden md:flex items-center gap-2 text-xs text-[#C9A84C] tracking-wider uppercase hover:gap-4 transition-all">
            View All <ArrowRight size={14} />
          </Link>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-4">
            {products.map(product => (
              <div key={product.id} className="flex-none w-[calc(50%-8px)] md:w-[calc(25%-12px)] lg:w-[calc(20%-13px)]">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link href="/shop/new-arrivals" className="inline-flex items-center gap-2 text-xs text-[#C9A84C] tracking-wider uppercase border border-[#C9A84C]/30 px-6 py-3 hover:bg-[#C9A84C] hover:text-[#080808] transition-all">
            View All New Arrivals <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
