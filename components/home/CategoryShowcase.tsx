'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const categories = [
  { label: "Women's Collection", href: '/shop/women', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=1000&fit=crop', span: 'row-span-2' },
  { label: "Men's Collection", href: '/shop/men', image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&h=400&fit=crop', span: '' },
  { label: 'New Arrivals', href: '/shop/new-arrivals', image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=400&fit=crop', span: '' },
  { label: 'Accessories', href: '/shop/accessories', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=400&fit=crop', span: '' },
  { label: 'Sale Up to 70%', href: '/sale', image: 'https://images.unsplash.com/photo-1551803091-e20673f15770?w=600&h=400&fit=crop', span: '' },
];

export default function CategoryShowcase() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="text-center mb-12">
        <p className="text-[10px] tracking-[0.3em] uppercase text-[#C9A84C] mb-3">Explore</p>
        <h2 className="text-4xl md:text-5xl text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>Shop by Category</h2>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4" style={{ gridTemplateRows: 'auto auto' }}>
        {/* Large left item */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="row-span-2 col-span-1 relative overflow-hidden group cursor-pointer min-h-[400px] md:min-h-[500px]">
          <Link href={categories[0].href}>
            <img src={categories[0].image} alt={categories[0].label} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 absolute inset-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-xl text-[#FAF7F2] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>{categories[0].label}</h3>
              <span className="flex items-center gap-1 text-xs text-[#C9A84C] tracking-wider group-hover:gap-3 transition-all">
                Explore <ArrowRight size={12} />
              </span>
            </div>
          </Link>
        </motion.div>

        {/* Right 4 items */}
        {categories.slice(1).map((cat, i) => (
          <motion.div key={cat.label}
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            transition={{ duration: 0.5, delay: (i + 1) * 0.1 }}
            className="relative overflow-hidden group cursor-pointer min-h-[180px] md:min-h-[220px]">
            <Link href={cat.href}>
              <img src={cat.image} alt={cat.label} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 absolute inset-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/80 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-sm md:text-base text-[#FAF7F2] mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>{cat.label}</h3>
                <span className="flex items-center gap-1 text-xs text-[#C9A84C] tracking-wider opacity-0 group-hover:opacity-100 transition-all">
                  Explore <ArrowRight size={10} />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
