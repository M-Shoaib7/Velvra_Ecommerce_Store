'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { brands } from '@/data/brands';
import products from '@/data/products';

export default function BrandsPage() {
  return (
    <div className="min-h-screen bg-[#080808] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#C9A84C] mb-2">Curated Selection</p>
          <h1 className="text-4xl text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>All Brands</h1>
          <p className="text-sm text-[#8A8A8A] mt-2">{brands.length} premium brands, all authenticated</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {brands.map((brand, i) => {
            const productCount = products.filter(p => p.brand === brand.name).length;
            return (
              <motion.div key={brand.id}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}>
                <Link href={`/brands/${brand.slug}`}
                  className="flex items-center justify-between p-6 bg-[#0D0D0D] border border-[#1A1A1A] rounded hover:border-[#C9A84C]/40 transition-all group">
                  <div>
                    <h2 className="text-lg text-[#FAF7F2] group-hover:text-[#C9A84C] transition-colors" style={{ fontFamily: 'Playfair Display, serif' }}>{brand.name}</h2>
                    <p className="text-xs text-[#8A8A8A] mt-1">Est. {brand.founded} · {productCount} products</p>
                    <div className="flex gap-1 flex-wrap mt-2">
                      {brand.categories.map(c => (
                        <span key={c} className="text-[10px] text-[#3A3A3A] border border-[#2A2A2A] px-2 py-0.5 rounded-full">{c}</span>
                      ))}
                    </div>
                  </div>
                  <ArrowRight size={18} className="text-[#3A3A3A] group-hover:text-[#C9A84C] transition-colors flex-shrink-0" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
