'use client';
import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocalStorage } from '@/hooks/useLocalStorage';

const messages = [
  'Free shipping on orders above PKR 5,000',
  'New Collection: Eid 2024 — Shop Now',
  'Easy 30-day returns | Cash on Delivery available',
  '500+ Premium Brands | Authentic Products Guaranteed',
];

export default function AnnouncementBar() {
  const [dismissed, setDismissed] = useLocalStorage('velvra_announcement_dismissed', false);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setCurrent(c => (c + 1) % messages.length), 4000);
    return () => clearInterval(interval);
  }, []);

  if (dismissed) return null;

  return (
    <div className="relative bg-[#080808] border-b border-[#C9A84C]/20 z-50">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-center">
        <div className="h-5 overflow-hidden flex-1 text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={current}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="text-xs tracking-widest uppercase text-[#C9A84C] font-light"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {messages[current]}
            </motion.p>
          </AnimatePresence>
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="ml-4 text-[#8A8A8A] hover:text-[#C9A84C] transition-colors flex-shrink-0"
          aria-label="Dismiss"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
