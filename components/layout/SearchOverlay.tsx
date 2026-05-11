'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight, Clock } from 'lucide-react';
import { useUI } from '@/lib/store';
import { useSearch } from '@/hooks/useProducts';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { formatPrice, debounce } from '@/lib/utils';

const trending = ['Eid Collection', 'Lawn Suits', 'Formal Dresses', "Men's Kurta", 'Abayas', 'Bridal Wear'];

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useUI();
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [recentSearches, setRecentSearches] = useLocalStorage<string[]>('velvra_recent_searches', []);
  const inputRef = useRef<HTMLInputElement>(null);
  const { products, categories, brands } = useSearch(debouncedQuery);

  const debouncedSet = debounce((v: unknown) => setDebouncedQuery(v as string), 300);

  useEffect(() => {
    if (searchOpen) { setTimeout(() => inputRef.current?.focus(), 100); }
    else { setQuery(''); setDebouncedQuery(''); }
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setSearchOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setSearchOpen]);

  const handleQuery = (v: string) => { setQuery(v); debouncedSet(v); };

  const handleSearch = (q: string) => {
    if (!q.trim()) return;
    setRecentSearches(prev => [q, ...prev.filter(s => s !== q)].slice(0, 5));
    setSearchOpen(false);
    window.location.href = `/shop?q=${encodeURIComponent(q)}`;
  };

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#080808]/98 backdrop-blur-xl flex flex-col">
          {/* Header */}
          <div className="border-b border-[#1A1A1A] px-4 md:px-8 py-6">
            <div className="max-w-3xl mx-auto relative">
              <Search size={20} className="absolute left-0 top-1/2 -translate-y-1/2 text-[#C9A84C]" />
              <input
                ref={inputRef}
                value={query}
                onChange={e => handleQuery(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSearch(query)}
                placeholder="Search for styles, brands, categories..."
                className="w-full bg-transparent border-none outline-none pl-8 pr-10 text-lg text-[#FAF7F2] placeholder-[#3A3A3A]"
                style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.5rem' }}
              />
              {query && (
                <button onClick={() => { setQuery(''); setDebouncedQuery(''); }} className="absolute right-10 top-1/2 -translate-y-1/2 text-[#8A8A8A] hover:text-[#FAF7F2]"><X size={16} /></button>
              )}
              <button onClick={() => setSearchOpen(false)} className="absolute right-0 top-1/2 -translate-y-1/2 text-[#8A8A8A] hover:text-[#FAF7F2]"><X size={20} /></button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-4 md:px-8 py-8">
            <div className="max-w-3xl mx-auto">
              {!debouncedQuery ? (
                <div className="space-y-8">
                  {/* Trending */}
                  <div>
                    <h3 className="text-[10px] tracking-[0.2em] uppercase text-[#C9A84C] mb-4">Trending Searches</h3>
                    <div className="flex flex-wrap gap-2">
                      {trending.map(t => (
                        <button key={t} onClick={() => handleSearch(t)}
                          className="px-4 py-2 border border-[#2A2A2A] rounded-full text-sm text-[#8A8A8A] hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all">
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                  {/* Recent */}
                  {recentSearches.length > 0 && (
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-[10px] tracking-[0.2em] uppercase text-[#C9A84C]">Recent Searches</h3>
                        <button onClick={() => setRecentSearches([])} className="text-xs text-[#8A8A8A] hover:text-[#FAF7F2]">Clear all</button>
                      </div>
                      <div className="space-y-2">
                        {recentSearches.map(s => (
                          <button key={s} onClick={() => handleSearch(s)}
                            className="w-full flex items-center gap-3 py-2 text-sm text-[#8A8A8A] hover:text-[#FAF7F2] text-left transition-colors">
                            <Clock size={14} className="text-[#3A3A3A]" />{s}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-8">
                  {categories.length > 0 && (
                    <div>
                      <h3 className="text-[10px] tracking-[0.2em] uppercase text-[#C9A84C] mb-3">Categories</h3>
                      <div className="flex gap-2 flex-wrap">
                        {categories.map(c => (
                          <Link key={c} href={`/shop/${c.toLowerCase()}`} onClick={() => setSearchOpen(false)}
                            className="px-3 py-1.5 border border-[#2A2A2A] rounded text-sm text-[#8A8A8A] hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all">
                            {c}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                  {products.length > 0 ? (
                    <div>
                      <h3 className="text-[10px] tracking-[0.2em] uppercase text-[#C9A84C] mb-4">Products</h3>
                      <div className="space-y-3">
                        {products.map(p => (
                          <Link key={p.id} href={`/products/${p.slug}`} onClick={() => { handleSearch(query); setSearchOpen(false); }}
                            className="flex items-center gap-4 p-3 rounded hover:bg-[#111] transition-colors group">
                            <div className="w-12 h-16 relative rounded overflow-hidden flex-shrink-0">
                              <Image src={p.variants[0]?.images[0] || ''} alt={p.name} fill className="object-cover" sizes="48px" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-[10px] text-[#8A8A8A] uppercase tracking-wider">{p.brand}</p>
                              <p className="text-sm text-[#FAF7F2] truncate">{p.name}</p>
                              <p className="text-sm text-[#C9A84C]">{formatPrice(p.basePrice)}</p>
                            </div>
                            <ArrowRight size={14} className="text-[#3A3A3A] group-hover:text-[#C9A84C] transition-colors" />
                          </Link>
                        ))}
                      </div>
                      <button onClick={() => handleSearch(query)}
                        className="mt-4 w-full py-3 border border-[#C9A84C] text-sm text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#080808] transition-all rounded tracking-wider">
                        View all results for &ldquo;{query}&rdquo; →
                      </button>
                    </div>
                  ) : (
                    <p className="text-[#8A8A8A] text-sm">No results found for &ldquo;{debouncedQuery}&rdquo;. Try a different search term.</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
