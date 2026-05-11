'use client';
import { use, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Check } from 'lucide-react';
import { brands } from '@/data/brands';
import { useProductsByBrand } from '@/hooks/useProducts';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import ProductCard from '@/components/shop/ProductCard';
import toast from 'react-hot-toast';

export default function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const brand = brands.find(b => b.slug === slug);
  const brandProducts = useProductsByBrand(slug);
  const [followedBrands, setFollowedBrands] = useLocalStorage<string[]>('velvra_followed_brands', []);
  const isFollowed = followedBrands.includes(slug);

  const toggleFollow = () => {
    setFollowedBrands(prev => prev.includes(slug) ? prev.filter(b => b !== slug) : [...prev, slug]);
    toast.success(isFollowed ? 'Unfollowed brand' : 'Following brand!');
  };

  if (!brand) return (
    <div className="min-h-screen bg-[#080808] pt-40 flex items-center justify-center">
      <p className="text-[#8A8A8A]">Brand not found.</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#080808]">
      {/* Brand hero */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <img src={`https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=500&fit=crop`} alt={brand.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl text-[#FAF7F2] mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{brand.name}</h1>
            <p className="text-sm text-[#8A8A8A]">Est. {brand.founded} · {brandProducts.length} Products</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Brand info */}
        <div className="flex flex-col md:flex-row gap-8 mb-12 pb-12 border-b border-[#1A1A1A]">
          <div className="flex-1">
            <p className="text-sm text-[#8A8A8A] leading-relaxed">{brand.description}</p>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <div className="flex gap-4 text-center">
              {[
                { label: 'Founded', value: brand.founded },
                { label: 'Products', value: brandProducts.length },
                { label: 'Categories', value: brand.categories.length },
              ].map(({ label, value }) => (
                <div key={label} className="bg-[#0D0D0D] border border-[#1A1A1A] rounded px-5 py-3">
                  <p className="text-xl text-[#C9A84C] font-medium">{value}</p>
                  <p className="text-[10px] text-[#8A8A8A] tracking-widest uppercase mt-0.5">{label}</p>
                </div>
              ))}
            </div>
            <button onClick={toggleFollow}
              className={`flex items-center gap-2 px-5 py-2.5 text-xs tracking-widest uppercase border rounded transition-all ${isFollowed ? 'border-[#C9A84C] bg-[#C9A84C]/10 text-[#C9A84C]' : 'border-[#2A2A2A] text-[#8A8A8A] hover:border-[#C9A84C]'}`}>
              {isFollowed ? <Check size={14} /> : <Heart size={14} />}
              {isFollowed ? 'Following' : 'Follow Brand'}
            </button>
          </div>
        </div>

        {/* Products */}
        <h2 className="text-2xl text-[#FAF7F2] mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>All Products from {brand.name}</h2>
        {brandProducts.length === 0 ? (
          <p className="text-[#8A8A8A] text-sm">No products available for this brand yet.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-5">
            {brandProducts.map(product => <ProductCard key={product.id} product={product} />)}
          </div>
        )}
      </div>
    </div>
  );
}
