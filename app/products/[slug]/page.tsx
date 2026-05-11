'use client';
import { use, useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star, ChevronDown, Share2, Truck, RotateCcw, ShieldCheck, Banknote, ZoomIn } from 'lucide-react';
import { useProduct, useProducts } from '@/hooks/useProducts';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';
import { useRecentlyViewed } from '@/hooks/useOrders';
import ProductCard from '@/components/shop/ProductCard';
import { formatPrice, getDiscountPercent, getStarArray } from '@/lib/utils';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

function useRecentlyViewedProducts(ids: string[]) {
  const { products: allProducts } = useProducts();
  return allProducts.filter(p => ids.includes(p.id)).slice(0, 6);
}

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const data = useProduct(slug);
  const { addItem } = useCart();
  const { toggle, isWishlisted } = useWishlist();
  const { addViewed, viewed } = useRecentlyViewed();
  const recentProducts = useRecentlyViewedProducts(viewed.filter(id => id !== data?.product.id));

  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<string | null>('details');
  const [addingToCart, setAddingToCart] = useState(false);
  const [city, setCity] = useState('');

  const product = data?.product;
  const related = data?.related || [];
  const variant = product?.variants[selectedVariantIdx];

  useEffect(() => {
    if (product) {
      addViewed(product.id);
      setSelectedVariantIdx(0);
      setSelectedSize('');
      setActiveImage(0);
    }
  }, [product, addViewed]);

  if (!product || !variant) {
    return (
      <div className="min-h-screen bg-[#080808] pt-40 flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#8A8A8A] mb-4">Product not found.</p>
          <Link href="/shop" className="text-xs text-[#C9A84C] border border-[#C9A84C]/30 px-6 py-3 hover:bg-[#C9A84C] hover:text-[#080808] transition-all">Browse Shop</Link>
        </div>
      </div>
    );
  }

  const discountPct = product.compareAtPrice ? getDiscountPercent(product.compareAtPrice, product.basePrice) : 0;
  const stars = getStarArray(product.rating);
  const selectedSizeObj = variant.sizes.find(s => s.size === selectedSize);
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = async () => {
    if (!selectedSize) { toast.error('Please select a size'); return; }
    setAddingToCart(true);
    await new Promise(r => setTimeout(r, 700));
    addItem({ productId: product.id, productName: product.name, brand: product.brand, image: variant.images[0], color: variant.colorName, colorHex: variant.colorHex, size: selectedSize, quantity, unitPrice: product.basePrice, compareAtPrice: product.compareAtPrice, slug: product.slug });
    setAddingToCart(false);
  };

  const toggleAccordion = (key: string) => setOpenAccordion(prev => prev === key ? null : key);

  return (
    <div className="min-h-screen bg-[#080808] pt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-[#8A8A8A] mb-8">
          <Link href="/" className="hover:text-[#C9A84C]">Home</Link>
          <span>/</span>
          <Link href={`/shop/${product.category.toLowerCase()}`} className="hover:text-[#C9A84C]">{product.category}</Link>
          <span>/</span>
          <Link href={`/shop/${product.category.toLowerCase()}?category=${encodeURIComponent(product.subCategory)}`} className="hover:text-[#C9A84C]">{product.subCategory}</Link>
          <span>/</span>
          <span className="text-[#FAF7F2] line-clamp-1">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-10 xl:gap-16">
          {/* Image Gallery */}
          <div className="flex gap-4">
            {/* Thumbnails */}
            <div className="hidden md:flex flex-col gap-2 w-16">
              {variant.images.map((img, i) => (
                <button key={i} onClick={() => setActiveImage(i)}
                  className={cn('w-16 h-20 relative overflow-hidden rounded border-2 transition-all', activeImage === i ? 'border-[#C9A84C]' : 'border-[#1A1A1A] hover:border-[#8A8A8A]')}>
                  <Image src={img} alt={`${product.name} ${i + 1}`} fill className="object-cover" sizes="64px" />
                </button>
              ))}
            </div>
            {/* Main image */}
            <div className="flex-1 relative aspect-[4/5] bg-[#111] rounded overflow-hidden group">
              <Image src={variant.images[activeImage] || variant.images[0]} alt={product.name} fill
                className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 1024px) 100vw, 55vw" priority />
              <button className="absolute top-4 right-4 p-2 bg-[#080808]/60 rounded-full text-[#8A8A8A] hover:text-[#FAF7F2] transition-colors">
                <ZoomIn size={18} />
              </button>
              <div className="absolute bottom-4 right-4 bg-[#080808]/60 text-xs text-[#8A8A8A] px-2 py-1 rounded">
                {activeImage + 1}/{variant.images.length}
              </div>
            </div>
          </div>

          {/* Product Info — sticky */}
          <div className="lg:sticky lg:top-28 lg:self-start space-y-6">
            {/* Brand */}
            <div>
              <Link href={`/brands/${product.brand.toLowerCase().replace(/\s+/g, '-')}`}
                className="text-[10px] tracking-[0.3em] uppercase text-[#C9A84C] hover:underline">{product.brand}</Link>
            </div>

            {/* Name */}
            <h1 className="text-2xl md:text-3xl text-[#FAF7F2] leading-snug" style={{ fontFamily: 'Playfair Display, serif' }}>{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex gap-0.5">
                {stars.map((s, i) => (
                  <Star key={i} size={14} className={cn(s === 'full' ? 'text-[#C9A84C] fill-[#C9A84C]' : s === 'half' ? 'text-[#C9A84C]' : 'text-[#2A2A2A]')} />
                ))}
              </div>
              <span className="text-xs text-[#8A8A8A]">{product.rating} · {product.reviewCount} reviews</span>
              <a href="#reviews" className="text-xs text-[#C9A84C] hover:underline">Read Reviews</a>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3">
              <span className="text-2xl font-medium text-[#FAF7F2]">{formatPrice(product.basePrice)}</span>
              {product.compareAtPrice && (
                <>
                  <span className="text-sm text-[#8A8A8A] line-through">{formatPrice(product.compareAtPrice)}</span>
                  <span className="bg-[#C1121F] text-white text-[10px] px-2 py-0.5 rounded-full">{discountPct}% OFF</span>
                </>
              )}
            </div>
            {product.compareAtPrice && (
              <p className="text-xs text-[#2D6A4F]">You save {formatPrice(product.compareAtPrice - product.basePrice)}</p>
            )}
            <p className="text-[10px] text-[#8A8A8A] tracking-wider">Inclusive of all taxes</p>

            {/* Color Selector */}
            <div>
              <p className="text-xs tracking-widest uppercase text-[#8A8A8A] mb-3">Color: <span className="text-[#FAF7F2]">{variant.colorName}</span></p>
              <div className="flex gap-2 flex-wrap">
                {product.variants.map((v, i) => (
                  <button key={v.colorName} title={v.colorName}
                    onClick={() => { setSelectedVariantIdx(i); setActiveImage(0); setSelectedSize(''); }}
                    className={cn('w-8 h-8 rounded-full border-2 transition-all relative', selectedVariantIdx === i ? 'border-[#C9A84C] scale-110' : 'border-[#2A2A2A] hover:border-[#8A8A8A]')}>
                    <span className="absolute inset-0.5 rounded-full" style={{ backgroundColor: v.colorHex }} />
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs tracking-widest uppercase text-[#8A8A8A]">Size: <span className="text-[#FAF7F2]">{selectedSize || 'Select'}</span></p>
                <Link href="/size-guide" className="text-[10px] text-[#C9A84C] hover:underline tracking-wider">Size Guide</Link>
              </div>
              <div className="flex flex-wrap gap-2">
                {variant.sizes.map(s => (
                  <button key={s.size} disabled={s.stock === 0}
                    onClick={() => setSelectedSize(s.size)}
                    className={cn('px-4 py-2 text-xs border rounded transition-all',
                      s.stock === 0 ? 'border-[#1A1A1A] text-[#3A3A3A] line-through cursor-not-allowed' :
                      selectedSize === s.size ? 'border-[#C9A84C] bg-[#C9A84C] text-[#080808]' :
                      'border-[#2A2A2A] text-[#FAF7F2] hover:border-[#C9A84C]')}>
                    {s.size}
                  </button>
                ))}
              </div>
              {selectedSizeObj && selectedSizeObj.stock < 5 && selectedSizeObj.stock > 0 && (
                <p className="text-xs text-[#C9A84C] mt-2">Only {selectedSizeObj.stock} left in this size!</p>
              )}
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-3">
              <p className="text-xs tracking-widest uppercase text-[#8A8A8A]">Qty:</p>
              <div className="flex items-center border border-[#2A2A2A] rounded">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-3 py-2 text-[#8A8A8A] hover:text-[#FAF7F2]">−</button>
                <span className="w-10 text-center text-sm text-[#FAF7F2]">{quantity}</span>
                <button onClick={() => setQuantity(q => Math.min(selectedSizeObj?.stock || 10, q + 1))} className="px-3 py-2 text-[#8A8A8A] hover:text-[#FAF7F2]">+</button>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <motion.button onClick={handleAddToCart} whileTap={{ scale: 0.98 }}
                className={cn('w-full py-4 text-xs tracking-widest uppercase font-semibold transition-all flex items-center justify-center gap-2 rounded',
                  addingToCart ? 'bg-[#2D6A4F] text-white' : 'bg-[#C9A84C] text-[#080808] hover:bg-[#DFC078]')}>
                <ShoppingBag size={16} />
                {addingToCart ? '✓ Added to Bag!' : 'Add to Bag'}
              </motion.button>
              <button onClick={() => toggle(product.id)}
                className={cn('w-full py-4 text-xs tracking-widest uppercase flex items-center justify-center gap-2 border rounded transition-all',
                  wishlisted ? 'border-[#C9A84C] text-[#C9A84C] bg-[#C9A84C]/10' : 'border-[#2A2A2A] text-[#FAF7F2] hover:border-[#C9A84C]')}>
                <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
                {wishlisted ? 'Saved to Wishlist' : 'Add to Wishlist'}
              </button>
              <Link href="/checkout"
                className="block w-full py-4 text-xs tracking-widest uppercase text-center bg-[#1A1A1A] text-[#FAF7F2] hover:bg-[#080808] border border-[#2A2A2A] transition-all rounded">
                Buy Now
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-3 py-4 border-y border-[#1A1A1A]">
              {[
                { icon: Truck, text: 'Free delivery above PKR 5,000' },
                { icon: RotateCcw, text: '30-day easy returns' },
                { icon: Banknote, text: 'Cash on delivery' },
                { icon: ShieldCheck, text: 'Secure payment' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2">
                  <Icon size={14} className="text-[#C9A84C] flex-shrink-0" />
                  <span className="text-[10px] text-[#8A8A8A]">{text}</span>
                </div>
              ))}
            </div>

            {/* Delivery Check */}
            <div>
              <p className="text-xs tracking-widest uppercase text-[#8A8A8A] mb-2">Check Delivery</p>
              <div className="flex gap-2">
                <input value={city} onChange={e => setCity(e.target.value)} placeholder="Enter your city..."
                  className="flex-1 bg-[#0D0D0D] border border-[#2A2A2A] px-3 py-2 text-xs text-[#FAF7F2] placeholder-[#3A3A3A] outline-none focus:border-[#C9A84C] rounded" />
                <button onClick={() => city && toast.success(`Delivered to ${city} in 3-5 days`)}
                  className="px-4 py-2 border border-[#C9A84C] text-xs text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#080808] transition-all rounded">Check</button>
              </div>
            </div>

            {/* Share */}
            <button onClick={() => { navigator.clipboard.writeText(window.location.href); toast.success('Link copied!'); }}
              className="flex items-center gap-2 text-xs text-[#8A8A8A] hover:text-[#C9A84C] transition-colors">
              <Share2 size={14} />Share this product
            </button>

            {/* Accordions */}
            <div className="space-y-1">
              {[
                { key: 'details', title: 'Product Details', content: (
                  <div className="space-y-3 text-xs text-[#8A8A8A] leading-relaxed">
                    <p>{product.description}</p>
                    <div className="grid grid-cols-2 gap-2 mt-3">
                      <div><p className="text-[#FAF7F2] mb-1">Fabric</p><p>{product.attributes.fabric}</p></div>
                      <div><p className="text-[#FAF7F2] mb-1">Origin</p><p>{product.attributes.origin}</p></div>
                      <div><p className="text-[#FAF7F2] mb-1">Fit Type</p><p>{product.attributes.fitType}</p></div>
                      <div><p className="text-[#FAF7F2] mb-1">SKU</p><p style={{ fontFamily: 'JetBrains Mono, monospace' }}>{product.sku}</p></div>
                    </div>
                    <div>
                      <p className="text-[#FAF7F2] mb-1">Care Instructions</p>
                      <ul className="list-disc list-inside space-y-0.5">
                        {product.attributes.careInstructions.map(c => <li key={c}>{c}</li>)}
                      </ul>
                    </div>
                  </div>
                )},
                { key: 'size', title: 'Size & Fit', content: (
                  <div className="text-xs text-[#8A8A8A] space-y-2">
                    {product.attributes.modelHeight && <p>Model wears size {product.attributes.modelSize} | Height: {product.attributes.modelHeight}</p>}
                    <p>Fit: {product.attributes.fitType}</p>
                    <Link href="/size-guide" className="text-[#C9A84C] hover:underline">View full size guide →</Link>
                  </div>
                )},
                { key: 'shipping', title: 'Shipping & Returns', content: (
                  <div className="text-xs text-[#8A8A8A] space-y-2">
                    <p>Standard delivery: 3-5 days (Karachi), 5-7 days (other cities)</p>
                    <p>Express delivery: 1-2 days available</p>
                    <p>Free delivery on orders above PKR 5,000</p>
                    <p>30-day returns on unworn, unwashed items with original tags</p>
                  </div>
                )},
              ].map(({ key, title, content }) => (
                <div key={key} className="border border-[#1A1A1A] rounded overflow-hidden">
                  <button onClick={() => toggleAccordion(key)}
                    className="w-full flex items-center justify-between px-4 py-3 text-xs tracking-widest uppercase text-[#FAF7F2] hover:text-[#C9A84C] transition-colors">
                    <span>{title}</span>
                    <ChevronDown size={14} className={cn('transition-transform text-[#8A8A8A]', openAccordion === key ? 'rotate-180' : '')} />
                  </button>
                  {openAccordion === key && <div className="px-4 pb-4">{content}</div>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-24">
            <h2 className="text-2xl text-[#FAF7F2] mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}

        {/* Recently Viewed */}
        {recentProducts.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl text-[#FAF7F2] mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>Recently Viewed</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {recentProducts.slice(0, 6).map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
