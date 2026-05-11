'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useSaleProducts } from '@/hooks/useProducts';
import ProductCard from '@/components/shop/ProductCard';
import CountdownTimer from '@/components/home/CountdownTimer';

const CATS = ['All', 'Women', 'Men', 'Kids', 'Accessories'];

export default function SalePage() {
  const allSale = useSaleProducts();
  const [cat, setCat] = useState('All');
  const filtered = cat === 'All' ? allSale : allSale.filter(p => p.category === cat);
  const saleEnd = new Date(Date.now() + 48 * 60 * 60 * 1000);

  return (
    <div className="min-h-screen bg-[#080808] pt-0">
      {/* Hero Banner */}
      <section className="relative h-72 md:h-96 overflow-hidden flex items-center justify-center">
        <img src="https://images.unsplash.com/photo-1551803091-e20673f15770?w=1920&h=600&fit=crop" alt="Sale" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#080808]/70" />
        <div className="relative z-10 text-center px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-block bg-[#C1121F] text-white text-xs tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">Final Sale</div>
            <h1 className="text-5xl md:text-7xl text-[#FAF7F2] mb-2" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }}>
              Up to <span className="text-[#C9A84C]">70% Off</span>
            </h1>
            <p className="text-sm text-[#8A8A8A] mb-6">Limited time. While stocks last.</p>
            <CountdownTimer targetDate={saleEnd} />
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category filters */}
        <div className="flex gap-2 flex-wrap mb-8">
          {CATS.map(c => (
            <button key={c} onClick={() => setCat(c)}
              className={`px-5 py-2 text-xs tracking-widest uppercase border rounded-full transition-all ${cat === c ? 'bg-[#C1121F] text-white border-[#C1121F]' : 'border-[#2A2A2A] text-[#8A8A8A] hover:border-[#C1121F]/40 hover:text-[#C1121F]'}`}>
              {c}
            </button>
          ))}
          <span className="ml-auto text-xs text-[#8A8A8A] self-center">{filtered.length} products</span>
        </div>

        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          {filtered.map(product => <ProductCard key={product.id} product={product} />)}
        </motion.div>
      </div>
    </div>
  );
}
