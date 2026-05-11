'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    toast.success('Welcome to the inner circle!');
  };

  return (
    <section className="relative py-24 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1566206091558-7f218b696731?w=1920&h=600&fit=crop"
        alt="Newsletter"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-[#080808]/85" />

      <motion.div
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-2xl mx-auto text-center px-4">
        <p className="text-[10px] tracking-[0.4em] uppercase text-[#C9A84C] mb-4">Exclusive Access</p>
        <h2 className="text-4xl md:text-5xl text-[#FAF7F2] mb-4" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }}>
          Join the Inner Circle
        </h2>
        <p className="text-sm text-[#8A8A8A] mb-8 leading-relaxed">
          Be the first to know about new arrivals, exclusive drops, and member-only offers.
        </p>

        {subscribed ? (
          <div className="py-4 px-8 border border-[#C9A84C]/30 rounded">
            <p className="text-[#C9A84C]">✓ You&apos;re now part of the Velvra inner circle.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-3 max-w-md mx-auto">
            <input
              type="email" value={email} onChange={e => setEmail(e.target.value)} required
              placeholder="Your email address"
              className="flex-1 bg-[#0D0D0D] border border-[#2A2A2A] px-4 py-3 text-sm text-[#FAF7F2] placeholder-[#3A3A3A] outline-none focus:border-[#C9A84C] rounded transition-colors"
            />
            <button type="submit"
              className="px-6 py-3 bg-[#C9A84C] text-[#080808] text-xs tracking-widest uppercase font-semibold hover:bg-[#DFC078] transition-colors rounded flex-shrink-0">
              Subscribe
            </button>
          </form>
        )}
        <p className="text-[10px] text-[#3A3A3A] mt-4">By subscribing you agree to our Privacy Policy. Unsubscribe anytime.</p>
      </motion.div>
    </section>
  );
}
