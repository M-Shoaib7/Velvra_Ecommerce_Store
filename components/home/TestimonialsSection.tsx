'use client';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  { name: 'Ayesha Siddiqui', city: 'Karachi', rating: 5, review: 'Velvra has completely transformed my online shopping experience. The curation is impeccable and the quality exceeds expectations every single time.', product: 'Silk Kurta with Palazzo' },
  { name: 'Fatima Khan', city: 'Lahore', rating: 5, review: 'I bought my Eid outfit from Velvra and received so many compliments. Fast delivery, beautiful packaging, and authentic products guaranteed.', product: 'Eid Festive Sharara Set' },
  { name: 'Hassan Ali', city: 'Islamabad', rating: 4, review: 'Outstanding selection of menswear. The sherwani I ordered for my wedding was absolutely perfect. Will definitely be a repeat customer.', product: 'Velvet Sherwani' },
  { name: 'Sara Ahmed', city: 'Faisalabad', rating: 5, review: 'The quality of everything I\'ve ordered has been exceptional. Velvra truly delivers on its promise of luxury fashion at your doorstep.', product: 'Bridal Lehenga Choli' },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-12">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#C9A84C] mb-2">Reviews</p>
          <h2 className="text-3xl md:text-4xl text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>What Our Customers Say</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((t, i) => (
            <motion.div key={t.name}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#0D0D0D] border border-[#1A1A1A] rounded p-6 hover:border-[#C9A84C]/30 transition-colors">
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} size={12} className={j < t.rating ? 'text-[#C9A84C] fill-[#C9A84C]' : 'text-[#2A2A2A]'} />
                ))}
              </div>
              <p className="text-sm text-[#8A8A8A] leading-relaxed mb-4 italic">&ldquo;{t.review}&rdquo;</p>
              <div className="border-t border-[#1A1A1A] pt-4">
                <p className="text-sm text-[#FAF7F2] font-medium">{t.name}</p>
                <p className="text-xs text-[#8A8A8A]">{t.city}</p>
                <p className="text-[10px] text-[#C9A84C] mt-1 tracking-wider">Purchased: {t.product}</p>
                <span className="inline-block mt-1 text-[10px] bg-[#2D6A4F]/20 text-[#2D6A4F] px-2 py-0.5 rounded-full">✓ Verified Purchase</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
