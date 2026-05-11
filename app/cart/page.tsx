'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Trash2, Plus, Minus, Tag, Check, ArrowLeft, ShoppingBag, Heart } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';
import { formatPrice } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function CartPage() {
  const { items, removeItem, updateQuantity, applyPromo, removePromo, promoCode, promoDiscount, subtotal, shipping, total, itemCount } = useCart();
  const { toggle } = useWishlist();
  const [promoInput, setPromoInput] = useState('');
  const [promoMsg, setPromoMsg] = useState<{ text: string; success: boolean } | null>(null);

  const handlePromo = () => {
    const result = applyPromo(promoInput, subtotal);
    setPromoMsg({ text: result.message, success: result.success });
    if (result.success) setPromoInput('');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#080808] pt-40 flex flex-col items-center justify-center gap-6 text-center px-4">
        <ShoppingBag size={64} className="text-[#2A2A2A]" />
        <h1 className="text-3xl text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>Your Bag is Empty</h1>
        <p className="text-[#8A8A8A] text-sm max-w-sm">Looks like you haven&apos;t added anything yet. Start exploring our curated luxury collection.</p>
        <Link href="/shop" className="px-8 py-3.5 bg-[#C9A84C] text-[#080808] text-xs tracking-widest uppercase font-semibold hover:bg-[#DFC078] transition-all">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808] pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-10">
          <Link href="/shop" className="flex items-center gap-2 text-xs text-[#8A8A8A] hover:text-[#C9A84C] transition-colors">
            <ArrowLeft size={14} />Continue Shopping
          </Link>
          <span className="text-[#2A2A2A]">|</span>
          <h1 className="text-2xl text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>Shopping Bag ({itemCount} items)</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10">
          {/* Items */}
          <div className="space-y-4">
            {items.map((item, idx) => (
              <motion.div key={`${item.productId}-${item.color}-${item.size}`}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}
                className="flex gap-5 p-5 bg-[#0D0D0D] border border-[#1A1A1A] rounded">
                <Link href={`/products/${item.slug}`} className="w-20 h-28 relative rounded overflow-hidden flex-shrink-0 bg-[#111]">
                  <Image src={item.image} alt={item.productName} fill className="object-cover" sizes="80px" />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[10px] text-[#8A8A8A] uppercase tracking-wider mb-0.5">{item.brand}</p>
                      <Link href={`/products/${item.slug}`} className="text-sm text-[#FAF7F2] hover:text-[#C9A84C] transition-colors line-clamp-2">{item.productName}</Link>
                      <p className="text-xs text-[#8A8A8A] mt-1">{item.color} · Size {item.size}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm font-medium text-[#FAF7F2]">{formatPrice(item.unitPrice * item.quantity)}</p>
                      {item.quantity > 1 && <p className="text-xs text-[#8A8A8A]">{formatPrice(item.unitPrice)} each</p>}
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border border-[#2A2A2A] rounded">
                      <button onClick={() => updateQuantity(item.productId, item.color, item.size, item.quantity - 1)}
                        disabled={item.quantity <= 1} className="p-2 text-[#8A8A8A] hover:text-[#FAF7F2] disabled:opacity-30">
                        <Minus size={12} />
                      </button>
                      <span className="w-8 text-center text-sm text-[#FAF7F2]">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.productId, item.color, item.size, item.quantity + 1)}
                        className="p-2 text-[#8A8A8A] hover:text-[#FAF7F2]">
                        <Plus size={12} />
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <button onClick={() => { toggle(item.productId); toast.success('Moved to wishlist'); }}
                        className="flex items-center gap-1.5 text-xs text-[#8A8A8A] hover:text-[#C9A84C] transition-colors">
                        <Heart size={13} />Save
                      </button>
                      <button onClick={() => removeItem(item.productId, item.color, item.size)}
                        className="flex items-center gap-1.5 text-xs text-[#8A8A8A] hover:text-[#C1121F] transition-colors">
                        <Trash2 size={13} />Remove
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Order Summary — sticky */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="bg-[#0D0D0D] border border-[#1A1A1A] rounded p-6 space-y-4">
              <h2 className="text-sm tracking-widest uppercase text-[#FAF7F2]">Order Summary</h2>

              {/* Promo */}
              {!promoCode ? (
                <div>
                  <div className="flex gap-2">
                    <div className="flex-1 flex items-center gap-2 border border-[#2A2A2A] rounded px-3 py-2">
                      <Tag size={14} className="text-[#8A8A8A]" />
                      <input value={promoInput} onChange={e => { setPromoInput(e.target.value.toUpperCase()); setPromoMsg(null); }}
                        onKeyDown={e => e.key === 'Enter' && handlePromo()}
                        placeholder="Promo code" className="flex-1 bg-transparent text-xs text-[#FAF7F2] placeholder-[#3A3A3A] outline-none" />
                    </div>
                    <button onClick={handlePromo} className="px-3 py-2 border border-[#C9A84C] text-xs text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#080808] transition-all rounded">Apply</button>
                  </div>
                  {promoMsg && <p className={`text-xs mt-2 ${promoMsg.success ? 'text-[#2D6A4F]' : 'text-[#C1121F]'}`}>{promoMsg.text}</p>}
                  <p className="text-[10px] text-[#3A3A3A] mt-1.5">Try: VELVRA10, EID20, FREESHIP</p>
                </div>
              ) : (
                <div className="flex items-center justify-between bg-[#C9A84C]/10 border border-[#C9A84C]/30 rounded px-3 py-2">
                  <div className="flex items-center gap-2"><Check size={13} className="text-[#C9A84C]" /><span className="text-xs text-[#C9A84C]">{promoCode} applied</span></div>
                  <button onClick={removePromo} className="text-[#8A8A8A] hover:text-[#FAF7F2] text-xs">×</button>
                </div>
              )}

              {/* Totals */}
              <div className="space-y-2 pt-2 border-t border-[#1A1A1A]">
                <div className="flex justify-between text-xs text-[#8A8A8A]"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                {promoDiscount > 0 && <div className="flex justify-between text-xs text-[#2D6A4F]"><span>Discount ({promoCode})</span><span>-{formatPrice(promoDiscount)}</span></div>}
                <div className="flex justify-between text-xs text-[#8A8A8A]"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
                {shipping > 0 && <p className="text-[10px] text-[#8A8A8A]">Add PKR {(5000 - subtotal).toLocaleString()} more for free shipping</p>}
                <div className="flex justify-between text-sm font-medium pt-3 border-t border-[#1A1A1A] text-[#FAF7F2]">
                  <span>Total</span><span className="text-[#C9A84C]">{formatPrice(total)}</span>
                </div>
              </div>

              <Link href="/checkout"
                className="block w-full py-4 bg-[#C9A84C] text-[#080808] text-xs tracking-widest uppercase text-center font-semibold hover:bg-[#DFC078] transition-colors rounded">
                Proceed to Checkout
              </Link>

              {/* Payment icons */}
              <div className="flex flex-wrap gap-2 pt-2 border-t border-[#1A1A1A]">
                {['Cash on Delivery', 'EasyPaisa', 'JazzCash', 'Bank Transfer'].map(p => (
                  <span key={p} className="text-[10px] text-[#8A8A8A] border border-[#2A2A2A] px-2 py-0.5 rounded">{p}</span>
                ))}
              </div>
              <div className="flex justify-center gap-4 text-[10px] text-[#8A8A8A]">
                <span>🔒 Secure</span><span>🔄 Easy Returns</span><span>💵 COD</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
