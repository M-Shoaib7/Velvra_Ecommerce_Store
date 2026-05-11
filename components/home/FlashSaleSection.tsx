'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useSaleProducts } from '@/hooks/useProducts';
import ProductCard from '@/components/shop/ProductCard';
import CountdownTimer from './CountdownTimer';

export default function FlashSaleSection() {
  const saleProducts = useSaleProducts().slice(0, 4);
  const saleEnd = new Date(Date.now() + 48 * 60 * 60 * 1000);

  return (
    <section className="py-20 bg-[#0D0505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 rounded-full bg-[#C1121F] animate-pulse" />
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#C1121F]">Limited Time Only</p>
            </div>
            <h2 className="text-3xl md:text-4xl text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>
              Flash Sale — Ends In
            </h2>
          </motion.div>
          <CountdownTimer targetDate={saleEnd} />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {saleProducts.map(product => <ProductCard key={product.id} product={product} />)}
        </div>

        <div className="mt-10 text-center">
          <Link href="/sale"
            className="inline-flex items-center gap-2 px-8 py-3 bg-[#C1121F] text-white text-xs tracking-widest uppercase hover:bg-red-700 transition-all">
            Shop All Sale <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
