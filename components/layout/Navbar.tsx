'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, ShoppingBag, User, Menu, X, ChevronDown } from 'lucide-react';
import { useUI } from '@/lib/store';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';

const megaMenuData = {
  Women: {
    clothing: ['Dresses', 'Tops & Blouses', 'Kurtas', 'Shalwar Kameez', 'Abayas', 'Skirts', 'Trousers', 'Jeans', 'Outerwear', 'Formal Wear'],
    occasions: ['Casual', 'Party Wear', 'Formal', 'Bridal', 'Eid Collection', 'Wedding Guest'],
    brands: ['Khaadi', 'Sana Safinaz', 'Maria B', 'Gul Ahmed', 'Sapphire'],
  },
  Men: {
    clothing: ['Shirts & Kurtas', 'Trousers & Chinos', 'Shalwar Kameez', 'Suits & Blazers', 'Casual Wear', 'Formal Wear', 'Activewear'],
    occasions: ['Casual', 'Formal', 'Eid Collection', 'Wedding', 'Office'],
    brands: ['Khaadi', 'Alkaram', 'Generation', 'Sapphire', 'Gul Ahmed'],
  },
  Kids: {
    clothing: ['Girls (0-14)', 'Boys (0-14)', 'Baby (0-2)', 'School Uniforms'],
    occasions: ['Casual', 'Formal', 'Eid Collection', 'School'],
    brands: ['Khaadi', 'H&M', 'Zara', 'Alkaram', 'Limelight'],
  },
  Accessories: {
    clothing: ['Bags & Purses', 'Shoes & Heels', 'Scarves & Dupatta', 'Jewelry', 'Sunglasses', 'Watches', 'Belts'],
    occasions: ['Casual', 'Formal', 'Bridal', 'Party'],
    brands: ['Zara', 'Maria B', 'Sana Safinaz', 'Sapphire', 'Generation'],
  },
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [megaMenu, setMegaMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const { setCartOpen, setSearchOpen } = useUI();
  const { itemCount } = useCart();
  const { count: wishCount } = useWishlist();
  const { user } = useAuth();
  const megaRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMouseEnter = (cat: string) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setMegaMenu(cat);
  };
  const handleMouseLeave = () => {
    timerRef.current = setTimeout(() => setMegaMenu(null), 150);
  };

  return (
    <>
      <header className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-500',
        scrolled ? 'bg-[#080808]/95 backdrop-blur-xl border-b border-[#C9A84C]/10 shadow-2xl' : 'bg-transparent'
      )} style={{ top: 'var(--announcement-height, 0)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <span className="text-2xl md:text-3xl text-[#C9A84C] tracking-widest" style={{ fontFamily: 'Cormorant Garamond, serif', letterSpacing: '0.25em' }}>
                VELVRA
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1" onMouseLeave={handleMouseLeave}>
              {Object.keys(megaMenuData).map(cat => (
                <div key={cat} onMouseEnter={() => handleMouseEnter(cat)}>
                  <Link href={`/shop/${cat.toLowerCase()}`}
                    className={cn('flex items-center gap-1 px-4 py-2 text-xs tracking-widest uppercase transition-colors duration-200',
                      megaMenu === cat ? 'text-[#C9A84C]' : 'text-[#FAF7F2] hover:text-[#C9A84C]'
                    )}>
                    {cat}
                    <ChevronDown size={12} className={cn('transition-transform', megaMenu === cat ? 'rotate-180' : '')} />
                  </Link>
                </div>
              ))}
              <Link href="/sale" className="flex items-center gap-1 px-4 py-2 text-xs tracking-widest uppercase text-[#C1121F] hover:text-red-400 transition-colors font-medium">
                Sale <span className="bg-[#C1121F] text-white text-[10px] px-1.5 py-0.5 rounded-full ml-1">SALE</span>
              </Link>
              <Link href="/shop/new-arrivals" className="flex items-center gap-1 px-4 py-2 text-xs tracking-widest uppercase text-[#C9A84C] hover:text-[#DFC078] transition-colors font-medium">
                New In <span className="bg-[#C9A84C] text-[#080808] text-[10px] px-1.5 py-0.5 rounded-full ml-1">NEW</span>
              </Link>
            </nav>

            {/* Icons */}
            <div className="flex items-center gap-1 md:gap-2">
              <button onClick={() => setSearchOpen(true)} className="p-2 text-[#FAF7F2] hover:text-[#C9A84C] transition-colors" aria-label="Search">
                <Search size={20} />
              </button>
              <Link href="/wishlist" className="relative p-2 text-[#FAF7F2] hover:text-[#C9A84C] transition-colors" aria-label="Wishlist">
                <Heart size={20} />
                {wishCount > 0 && <span className="absolute -top-0.5 -right-0.5 bg-[#C9A84C] text-[#080808] text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">{wishCount}</span>}
              </Link>
              <Link href={user ? '/account/dashboard' : '/account/login'} className="p-2 text-[#FAF7F2] hover:text-[#C9A84C] transition-colors" aria-label="Account">
                <User size={20} />
              </Link>
              <button onClick={() => setCartOpen(true)} className="relative p-2 text-[#FAF7F2] hover:text-[#C9A84C] transition-colors" aria-label="Cart">
                <ShoppingBag size={20} />
                {itemCount > 0 && (
                  <motion.span key={itemCount} initial={{ scale: 1.5 }} animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 bg-[#C9A84C] text-[#080808] text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {itemCount}
                  </motion.span>
                )}
              </button>
              <button className="md:hidden p-2 text-[#FAF7F2]" onClick={() => setMobileOpen(true)} aria-label="Menu">
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>

        {/* Mega Menu */}
        <AnimatePresence>
          {megaMenu && megaMenuData[megaMenu as keyof typeof megaMenuData] && (
            <motion.div ref={megaRef} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 right-0 bg-[#0D0D0D] border-t border-[#C9A84C]/10 shadow-2xl"
              onMouseEnter={() => { if (timerRef.current) clearTimeout(timerRef.current); }}
              onMouseLeave={handleMouseLeave}>
              <div className="max-w-7xl mx-auto px-8 py-8 grid grid-cols-4 gap-8">
                {/* Clothing */}
                <div>
                  <h4 className="text-[10px] tracking-[0.2em] uppercase text-[#C9A84C] mb-4">Clothing</h4>
                  <ul className="space-y-2">
                    {megaMenuData[megaMenu as keyof typeof megaMenuData].clothing.map(item => (
                      <li key={item}><Link href={`/shop/${megaMenu.toLowerCase()}?category=${encodeURIComponent(item)}`}
                        onClick={() => setMegaMenu(null)}
                        className="text-sm text-[#8A8A8A] hover:text-[#FAF7F2] transition-colors">{item}</Link></li>
                    ))}
                  </ul>
                </div>
                {/* Occasions */}
                <div>
                  <h4 className="text-[10px] tracking-[0.2em] uppercase text-[#C9A84C] mb-4">By Occasion</h4>
                  <ul className="space-y-2">
                    {megaMenuData[megaMenu as keyof typeof megaMenuData].occasions.map(item => (
                      <li key={item}><Link href={`/shop/${megaMenu.toLowerCase()}?occasion=${encodeURIComponent(item)}`}
                        onClick={() => setMegaMenu(null)}
                        className="text-sm text-[#8A8A8A] hover:text-[#FAF7F2] transition-colors">{item}</Link></li>
                    ))}
                  </ul>
                </div>
                {/* Featured */}
                <div>
                  <h4 className="text-[10px] tracking-[0.2em] uppercase text-[#C9A84C] mb-4">Featured</h4>
                  <div className="space-y-3">
                    <Link href={`/shop/${megaMenu.toLowerCase()}/new-arrivals`} onClick={() => setMegaMenu(null)}
                      className="block relative h-28 overflow-hidden rounded group">
                      <img src={`https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop`} alt="New Arrivals" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-black/50 flex items-end p-3">
                        <div>
                          <p className="text-[10px] text-[#C9A84C] tracking-widest uppercase">New Arrivals</p>
                          <p className="text-xs text-white">Shop now →</p>
                        </div>
                      </div>
                    </Link>
                    <Link href="/sale" onClick={() => setMegaMenu(null)}
                      className="block bg-[#C1121F]/10 border border-[#C1121F]/30 rounded p-3 hover:bg-[#C1121F]/20 transition-colors">
                      <p className="text-[10px] text-[#C1121F] tracking-widest uppercase">Sale</p>
                      <p className="text-xs text-white">Up to 70% off</p>
                    </Link>
                  </div>
                </div>
                {/* Brands */}
                <div>
                  <h4 className="text-[10px] tracking-[0.2em] uppercase text-[#C9A84C] mb-4">Top Brands</h4>
                  <ul className="space-y-2">
                    {megaMenuData[megaMenu as keyof typeof megaMenuData].brands.map(brand => (
                      <li key={brand}><Link href={`/brands/${brand.toLowerCase().replace(/\s+/g, '-')}`}
                        onClick={() => setMegaMenu(null)}
                        className="text-sm text-[#8A8A8A] hover:text-[#C9A84C] transition-colors">{brand}</Link></li>
                    ))}
                  </ul>
                  <Link href="/brands" onClick={() => setMegaMenu(null)}
                    className="mt-4 inline-block text-xs text-[#C9A84C] hover:underline tracking-wider uppercase">
                    View All Brands →
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#080808]">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between px-6 py-5 border-b border-[#2A2A2A]">
                <span className="text-2xl text-[#C9A84C]" style={{ fontFamily: 'Cormorant Garamond, serif', letterSpacing: '0.25em' }}>VELVRA</span>
                <button onClick={() => setMobileOpen(false)} className="text-[#FAF7F2]"><X size={24} /></button>
              </div>
              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-1">
                {[...Object.keys(megaMenuData), 'Sale', 'New Arrivals'].map(cat => (
                  <div key={cat}>
                    <button onClick={() => setMobileExpanded(mobileExpanded === cat ? null : cat)}
                      className="w-full flex items-center justify-between py-4 text-sm tracking-widest uppercase border-b border-[#1A1A1A] text-[#FAF7F2]">
                      <span>{cat}</span>
                      <ChevronDown size={14} className={cn('transition-transform', mobileExpanded === cat ? 'rotate-180' : '')} />
                    </button>
                    <AnimatePresence>
                      {mobileExpanded === cat && megaMenuData[cat as keyof typeof megaMenuData] && (
                        <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                          <div className="py-3 pl-4 space-y-2">
                            {megaMenuData[cat as keyof typeof megaMenuData].clothing.map(item => (
                              <Link key={item} href={`/shop/${cat.toLowerCase()}?category=${encodeURIComponent(item)}`}
                                onClick={() => setMobileOpen(false)}
                                className="block py-1.5 text-sm text-[#8A8A8A] hover:text-[#C9A84C]">{item}</Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
              <div className="px-6 py-6 border-t border-[#2A2A2A] grid grid-cols-3 gap-4">
                <Link href="/account/login" onClick={() => setMobileOpen(false)} className="flex flex-col items-center gap-1 text-[#8A8A8A] hover:text-[#C9A84C]"><User size={20} /><span className="text-xs">Account</span></Link>
                <Link href="/wishlist" onClick={() => setMobileOpen(false)} className="flex flex-col items-center gap-1 text-[#8A8A8A] hover:text-[#C9A84C]"><Heart size={20} /><span className="text-xs">Wishlist</span></Link>
                <button onClick={() => { setMobileOpen(false); setCartOpen(true); }} className="flex flex-col items-center gap-1 text-[#8A8A8A] hover:text-[#C9A84C]"><ShoppingBag size={20} /><span className="text-xs">Bag ({itemCount})</span></button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
