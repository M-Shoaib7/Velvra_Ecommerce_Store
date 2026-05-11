'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const lookbooks = [
  { title: 'The Formal Edit', items: 24, href: '/shop/women?occasion=Formal', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&h=800&fit=crop' },
  { title: 'Casual Luxe', items: 18, href: '/shop/women?occasion=Casual', image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&h=800&fit=crop' },
  { title: 'Eid Festive', items: 31, href: '/shop?occasion=Eid+Collection', image: 'https://images.unsplash.com/photo-1551803091-e20673f15770?w=600&h=800&fit=crop' },
];

export default function LookbookSection() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-12">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#C9A84C] mb-2">Editorial</p>
          <h2 className="text-3xl md:text-4xl text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>Style Inspiration</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {lookbooks.map((lb, i) => (
            <motion.div key={lb.title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative overflow-hidden group cursor-pointer aspect-[3/4]">
              <Link href={lb.href}>
                <img src={lb.image} alt={lb.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 absolute inset-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-xs text-[#C9A84C] tracking-wider mb-1">{lb.items} pieces</p>
                  <h3 className="text-xl text-[#FAF7F2] mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>{lb.title}</h3>
                  <span className="flex items-center gap-2 text-xs text-[#FAF7F2] tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                    Get the Look <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
