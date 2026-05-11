'use client';
import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useProductsByCategory } from '@/hooks/useProducts';
import ProductCard from '@/components/shop/ProductCard';

const tabs = ['Women', 'Men', 'Kids', 'Accessories'];

export default function TrendingSection() {
  const [activeTab, setActiveTab] = useState('Women');
  const products = useProductsByCategory(activeTab).slice(0, 4);

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-10">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#C9A84C] mb-2">This Season</p>
          <h2 className="text-3xl md:text-4xl text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>Trending Now</h2>
          <p className="text-sm text-[#8A8A8A] mt-2">What Pakistan is wearing this season</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center gap-1 mb-10">
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 text-xs tracking-widest uppercase transition-all duration-200 ${activeTab === tab
                ? 'bg-[#C9A84C] text-[#080808] font-medium'
                : 'text-[#8A8A8A] hover:text-[#FAF7F2] border border-[#2A2A2A] hover:border-[#C9A84C]/30'}`}>
              {tab}
            </button>
          ))}
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div key={activeTab}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {products.map(product => <ProductCard key={product.id} product={product} />)}
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 text-center">
          <Link href={`/shop/${activeTab.toLowerCase()}`}
            className="inline-flex items-center gap-2 px-8 py-3 border border-[#C9A84C]/50 text-xs text-[#C9A84C] tracking-widest uppercase hover:bg-[#C9A84C] hover:text-[#080808] transition-all duration-300">
            Shop All {activeTab} <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
