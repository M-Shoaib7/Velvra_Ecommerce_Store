'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { brands } from '@/data/brands';

export default function BrandsSection() {
  return (
    <section className="py-20 border-y border-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-12">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#C9A84C] mb-2">Curated Selection</p>
          <h2 className="text-3xl md:text-4xl text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>Featured Brands</h2>
        </motion.div>

        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {brands.map((brand, i) => (
            <motion.div key={brand.id}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}>
              <Link href={`/brands/${brand.slug}`}
                className="flex flex-col items-center justify-center p-4 border border-[#1A1A1A] hover:border-[#C9A84C] rounded group transition-all duration-300 aspect-square">
                <span className="text-sm text-[#8A8A8A] group-hover:text-[#C9A84C] transition-colors text-center font-medium tracking-wider">
                  {brand.name}
                </span>
                <span className="text-[10px] text-[#3A3A3A] group-hover:text-[#8A8A8A] mt-1 transition-colors tracking-widest uppercase">
                  Est. {brand.founded}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/brands" className="text-xs tracking-widest uppercase text-[#C9A84C] hover:underline">
            View All Brands →
          </Link>
        </div>
      </div>
    </section>
  );
}
