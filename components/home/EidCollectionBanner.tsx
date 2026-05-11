'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import CountdownTimer from './CountdownTimer';

export default function EidCollectionBanner() {
  const eidDate = new Date('2025-03-30T00:00:00');

  return (
    <section className="relative h-[60vh] min-h-[400px] overflow-hidden flex items-center justify-center">
      <img
        src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=1920&h=800&fit=crop&q=85"
        alt="Eid Collection"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/60 via-[#080808]/50 to-[#080808]/80" />

      <motion.div
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-4">
        <p className="text-[10px] tracking-[0.4em] uppercase text-[#C9A84C] mb-4">Limited Time</p>
        <h2 className="text-4xl md:text-6xl text-[#FAF7F2] mb-3" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }}>
          Eid Collection 2024
        </h2>
        <p className="text-sm text-[#8A8A8A] mb-8 max-w-md mx-auto">Celebrate in unparalleled style with our exclusive Eid festive collection</p>

        <div className="flex justify-center mb-8">
          <CountdownTimer targetDate={eidDate} />
        </div>

        <Link href="/shop?occasion=Eid+Collection"
          className="inline-flex items-center gap-2 px-10 py-4 bg-[#C9A84C] text-[#080808] text-xs tracking-widest uppercase font-semibold hover:bg-[#DFC078] transition-all duration-300">
          Shop the Collection
        </Link>
      </motion.div>
    </section>
  );
}
