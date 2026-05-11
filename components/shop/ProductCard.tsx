'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, Eye, ShoppingBag, Star } from 'lucide-react';
import { Product } from '@/types';
import { useWishlist } from '@/hooks/useWishlist';
import { useCart } from '@/hooks/useCart';
import { formatPrice, getDiscountPercent, isNewProduct } from '@/lib/utils';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const [addingToCart, setAddingToCart] = useState(false);
  const { toggle, isWishlisted } = useWishlist();
  const { addItem } = useCart();
  const wishlisted = isWishlisted(product.id);

  const primaryImage = product.variants[0]?.images[0] || '';
  const hoverImage = product.variants[0]?.images[1] || primaryImage;
  const discountPct = product.compareAtPrice ? getDiscountPercent(product.compareAtPrice, product.basePrice) : 0;
  const isNew = isNewProduct(product.createdAt);
  const totalStock = product.variants.reduce((s, v) => s + v.sizes.reduce((ss, sz) => ss + sz.stock, 0), 0);
  const isLowStock = totalStock > 0 && totalStock < 5;
  const isSoldOut = totalStock === 0;

  const handleQuickAdd = async (e: React.MouseEvent) => {
    e.preventDefault();
    const variant = product.variants[0];
    const size = variant?.sizes.find(s => s.stock > 0);
    if (!variant || !size) { toast.error('Out of stock'); return; }
    setAddingToCart(true);
    await new Promise(r => setTimeout(r, 600));
    addItem({
      productId: product.id,
      productName: product.name,
      brand: product.brand,
      image: variant.images[0],
      color: variant.colorName,
      colorHex: variant.colorHex,
      size: size.size,
      quantity: 1,
      unitPrice: product.basePrice,
      compareAtPrice: product.compareAtPrice,
      slug: product.slug,
    });
    setAddingToCart(false);
  };

  return (
    <motion.div
      className="product-card group relative"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <Link href={`/products/${product.slug}`}>
        {/* Image Container */}
        <div className="relative overflow-hidden bg-[#111] aspect-[3/4]">
          {/* Primary image */}
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={cn('object-cover product-card-img transition-opacity duration-500', hovered && hoverImage !== primaryImage ? 'opacity-0' : 'opacity-100')}
          />
          {/* Hover image */}
          {hoverImage !== primaryImage && (
            <Image
              src={hoverImage}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className={cn('object-cover product-card-img transition-opacity duration-500 absolute inset-0', hovered ? 'opacity-100' : 'opacity-0')}
            />
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {discountPct > 0 && (
              <span className="bg-[#C1121F] text-white text-[10px] px-2 py-0.5 rounded-full font-medium tracking-wider">{discountPct}% OFF</span>
            )}
            {isNew && !discountPct && (
              <span className="bg-[#C9A84C] text-[#080808] text-[10px] px-2 py-0.5 rounded-full font-medium tracking-wider">NEW</span>
            )}
          </div>
          {isLowStock && (
            <span className="absolute top-3 right-12 bg-[#080808]/80 text-[#C9A84C] text-[10px] px-2 py-0.5 rounded-full border border-[#C9A84C]/30">LOW STOCK</span>
          )}
          {isSoldOut && (
            <div className="absolute inset-0 bg-[#080808]/60 flex items-center justify-center">
              <span className="text-xs tracking-widest uppercase text-[#8A8A8A] border border-[#8A8A8A] px-4 py-1.5">Sold Out</span>
            </div>
          )}

          {/* Wishlist */}
          <motion.button
            onClick={e => { e.preventDefault(); toggle(product.id); }}
            whileTap={{ scale: 1.3 }}
            className={cn('absolute top-3 right-3 p-2 rounded-full transition-all duration-200',
              wishlisted ? 'bg-[#C9A84C]/20 text-[#C9A84C]' : 'bg-[#080808]/60 text-[#FAF7F2] opacity-0 group-hover:opacity-100'
            )}>
            <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
          </motion.button>

          {/* Hover Actions */}
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={hovered ? { y: 0, opacity: 1 } : { y: 10, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-0 left-0 right-0 flex gap-1 p-3">
            {onQuickView && (
              <button onClick={e => { e.preventDefault(); onQuickView(product); }}
                className="flex-1 py-2.5 bg-[#080808]/90 text-[#FAF7F2] text-[10px] tracking-widest uppercase flex items-center justify-center gap-1.5 hover:bg-[#1A1A1A] transition-colors rounded">
                <Eye size={12} />Quick View
              </button>
            )}
            {!isSoldOut && (
              <button onClick={handleQuickAdd}
                className={cn('flex-1 py-2.5 text-[10px] tracking-widest uppercase flex items-center justify-center gap-1.5 rounded transition-all',
                  addingToCart ? 'bg-[#2D6A4F] text-white' : 'bg-[#C9A84C] text-[#080808] hover:bg-[#DFC078]'
                )}>
                <ShoppingBag size={12} />
                {addingToCart ? 'Added!' : 'Quick Add'}
              </button>
            )}
          </motion.div>
        </div>

        {/* Info */}
        <div className="pt-3 px-1">
          <p className="text-[10px] text-[#8A8A8A] uppercase tracking-widest mb-0.5">{product.brand}</p>
          <h3 className="text-sm text-[#FAF7F2] line-clamp-2 leading-snug group-hover:text-[#C9A84C] transition-colors mb-1.5">{product.name}</h3>

          {/* Color Swatches */}
          {product.variants.length > 1 && (
            <div className="flex items-center gap-1 mb-2">
              {product.variants.slice(0, 5).map(v => (
                <div key={v.colorName} title={v.colorName}
                  className="w-3 h-3 rounded-full border border-[#2A2A2A]"
                  style={{ backgroundColor: v.colorHex }} />
              ))}
              {product.variants.length > 5 && <span className="text-[10px] text-[#8A8A8A]">+{product.variants.length - 5}</span>}
            </div>
          )}

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-[#FAF7F2]">{formatPrice(product.basePrice)}</span>
            {product.compareAtPrice && (
              <span className="text-xs text-[#8A8A8A] line-through">{formatPrice(product.compareAtPrice)}</span>
            )}
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1 mt-1">
            <Star size={11} fill="#C9A84C" className="text-[#C9A84C]" />
            <span className="text-[10px] text-[#8A8A8A]">{product.rating.toFixed(1)} ({product.reviewCount})</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
