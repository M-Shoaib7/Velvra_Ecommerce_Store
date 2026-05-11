'use client';
import { use, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Grid2x2, LayoutGrid, List } from 'lucide-react';
import { useState } from 'react';
import { useProducts } from '@/hooks/useProducts';
import ProductCard from '@/components/shop/ProductCard';
import FilterSidebar from '@/components/shop/FilterSidebar';
import { cn } from '@/lib/utils';

const SORT_OPTIONS = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Most Popular', value: 'popular' },
  { label: 'Top Rated', value: 'rating' },
  { label: 'Discount %', value: 'discount' },
];

const CATEGORY_META: Record<string, { title: string; description: string }> = {
  women: { title: "Women's Collection", description: "Discover our curated women's fashion — from everyday elegance to festive luxury." },
  men: { title: "Men's Collection", description: "Sharp, sophisticated menswear for every occasion." },
  kids: { title: "Kids' Fashion", description: "Adorable, comfortable clothing for the little ones." },
  accessories: { title: "Accessories", description: "Complete your look with our premium accessories collection." },
  sale: { title: "Sale", description: "Up to 70% off on selected styles. Shop now before they're gone." },
  'new-arrivals': { title: "New Arrivals", description: "The freshest additions to our curated collection." },
};

export default function ShopPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug } = use(params);
  const category = slug?.[0] || 'all';
  const meta = CATEGORY_META[category] || { title: 'All Products', description: 'Explore our full collection of luxury fashion.' };

  const initialFilters = useMemo(() => {
    if (!category || category === 'all') return {};
    if (category === 'new-arrivals') return {};
    if (category === 'sale') return { discount: '10' };
    return { categories: [category.charAt(0).toUpperCase() + category.slice(1)] };
  }, [category]);

  const { products, total, filters, sort, setSort, updateFilter, resetFilters, activeFilterCount, hasMore, loadMore } = useProducts(initialFilters);
  const [viewMode, setViewMode] = useState<'4col' | '2col' | 'list'>('4col');

  return (
    <div className="min-h-screen bg-[#080808] pt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-[#8A8A8A] mb-8">
          <Link href="/" className="hover:text-[#C9A84C] transition-colors">Home</Link>
          <span>/</span>
          <span className="text-[#FAF7F2]">{meta.title}</span>
        </nav>

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl text-[#FAF7F2] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>{meta.title}</h1>
          <p className="text-sm text-[#8A8A8A]">{meta.description}</p>
        </div>

        <div className="flex gap-10">
          {/* Sidebar — desktop */}
          <div className="hidden lg:block">
            <FilterSidebar filters={filters} updateFilter={updateFilter} resetFilters={resetFilters} activeFilterCount={activeFilterCount} totalProducts={total} />
          </div>

          {/* Main */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#1A1A1A]">
              <p className="text-xs text-[#8A8A8A]">{total.toLocaleString()} Products</p>
              <div className="flex items-center gap-3">
                <select value={sort} onChange={e => setSort(e.target.value)}
                  className="bg-[#0D0D0D] border border-[#2A2A2A] text-xs text-[#FAF7F2] px-3 py-2 outline-none focus:border-[#C9A84C] rounded">
                  {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
                <div className="hidden md:flex items-center gap-1 border border-[#2A2A2A] rounded p-1">
                  {[{ icon: LayoutGrid, mode: '4col' as const }, { icon: Grid2x2, mode: '2col' as const }, { icon: List, mode: 'list' as const }].map(({ icon: Icon, mode }) => (
                    <button key={mode} onClick={() => setViewMode(mode)}
                      className={cn('p-1.5 rounded transition-colors', viewMode === mode ? 'bg-[#C9A84C] text-[#080808]' : 'text-[#8A8A8A] hover:text-[#FAF7F2]')}>
                      <Icon size={14} />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Active filters */}
            {activeFilterCount > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {filters.brands.map(b => (
                  <span key={b} className="flex items-center gap-1.5 px-2.5 py-1 bg-[#C9A84C]/10 border border-[#C9A84C]/30 rounded-full text-xs text-[#C9A84C]">
                    {b}
                    <button onClick={() => updateFilter('brands', filters.brands.filter(x => x !== b))} className="hover:text-white">×</button>
                  </span>
                ))}
                {filters.sizes.map(s => (
                  <span key={s} className="flex items-center gap-1.5 px-2.5 py-1 bg-[#C9A84C]/10 border border-[#C9A84C]/30 rounded-full text-xs text-[#C9A84C]">
                    Size: {s}
                    <button onClick={() => updateFilter('sizes', filters.sizes.filter(x => x !== s))} className="hover:text-white">×</button>
                  </span>
                ))}
              </div>
            )}

            {/* Grid */}
            {products.length === 0 ? (
              <div className="text-center py-24">
                <p className="text-[#8A8A8A] text-sm mb-4">No products match your filters.</p>
                <button onClick={resetFilters} className="text-xs text-[#C9A84C] border border-[#C9A84C]/30 px-6 py-2.5 hover:bg-[#C9A84C] hover:text-[#080808] transition-all">
                  Clear Filters
                </button>
              </div>
            ) : (
              <>
                <motion.div layout
                  className={cn('grid gap-4 md:gap-5',
                    viewMode === '4col' ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4' :
                    viewMode === '2col' ? 'grid-cols-2' :
                    'grid-cols-1')}>
                  {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </motion.div>
                {hasMore && (
                  <div className="mt-12 text-center">
                    <button onClick={loadMore}
                      className="px-10 py-3.5 border border-[#C9A84C]/50 text-xs tracking-widest uppercase text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#080808] transition-all duration-300">
                      Load More
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
