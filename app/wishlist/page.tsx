'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';
import { useWishlist } from '@/hooks/useWishlist';
import { useCart } from '@/hooks/useCart';
import products from '@/data/products';
import ProductCard from '@/components/shop/ProductCard';
import toast from 'react-hot-toast';

export default function WishlistPage() {
  const { items, clear } = useWishlist();
  const { addItem } = useCart();

  const wishlisted = products.filter(p => items.includes(p.id));

  const moveAllToCart = () => {
    wishlisted.forEach(p => {
      const variant = p.variants[0];
      const size = variant?.sizes.find(s => s.stock > 0);
      if (variant && size) {
        addItem({ productId: p.id, productName: p.name, brand: p.brand, image: variant.images[0], color: variant.colorName, colorHex: variant.colorHex, size: size.size, quantity: 1, unitPrice: p.basePrice, compareAtPrice: p.compareAtPrice, slug: p.slug });
      }
    });
    toast.success('All items moved to bag!');
  };

  return (
    <div className="min-h-screen bg-[#080808] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
          <div>
            <h1 className="text-3xl text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>Your Wishlist</h1>
            <p className="text-sm text-[#8A8A8A] mt-1">{wishlisted.length} saved item{wishlisted.length !== 1 ? 's' : ''}</p>
          </div>
          {wishlisted.length > 0 && (
            <div className="flex gap-3">
              <button onClick={moveAllToCart}
                className="flex items-center gap-2 px-5 py-2.5 bg-[#C9A84C] text-[#080808] text-xs tracking-widest uppercase font-semibold hover:bg-[#DFC078] transition-colors rounded">
                <ShoppingBag size={14} /> Move All to Bag
              </button>
              <button onClick={clear} className="px-5 py-2.5 border border-[#2A2A2A] text-xs text-[#8A8A8A] hover:border-[#C1121F]/40 hover:text-[#C1121F] transition-colors rounded">
                Clear Wishlist
              </button>
            </div>
          )}
        </div>

        {wishlisted.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-5 text-center">
            <Heart size={64} className="text-[#2A2A2A]" />
            <div>
              <h2 className="text-xl text-[#FAF7F2] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>Your wishlist is empty</h2>
              <p className="text-sm text-[#8A8A8A]">Save items you love for later</p>
            </div>
            <Link href="/shop" className="px-8 py-3 bg-[#C9A84C] text-[#080808] text-xs tracking-widest uppercase font-semibold hover:bg-[#DFC078] transition-all rounded">
              Start Exploring
            </Link>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-5">
            {wishlisted.map(product => <ProductCard key={product.id} product={product} />)}
          </motion.div>
        )}

        {/* You might also like */}
        {wishlisted.length > 0 && (
          <section className="mt-20">
            <h2 className="text-2xl text-[#FAF7F2] mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>You Might Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {products.filter(p => !items.includes(p.id)).slice(0, 6).map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
